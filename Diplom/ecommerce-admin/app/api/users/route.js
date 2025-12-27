import { mongooseConnect } from "@/lib/mongoose";
import { User } from "@/models/User";
import { NextResponse } from "next/server";
import { isAdminRequest } from "../auth/[...nextauth]/route";

const adminEmails = ["elis.yolcuev@mail.ru"];

export async function GET() {
  try {
    await isAdminRequest();
    await mongooseConnect();
    
    const users = await User.find(
      { email: { $nin: adminEmails } },
      '-password -verificationToken'
    ).sort({ createdAt: -1 });
    
    return NextResponse.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { error: 'Unauthorized or error fetching users' },
      { status: error.message === 'not an admin' ? 403 : 500 }
    );
  }
}

