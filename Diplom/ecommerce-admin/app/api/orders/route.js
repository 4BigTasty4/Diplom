import { mongooseConnect } from "@/lib/mongoose";
import { Order } from "@/models/Order";
import { NextResponse } from "next/server";

export async function GET() {
  await mongooseConnect();
  const orders = await Order.find().sort({ createdAt: -1 });
  return NextResponse.json(orders);
}
