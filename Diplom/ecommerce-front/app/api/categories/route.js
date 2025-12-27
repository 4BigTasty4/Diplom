import { NextResponse } from "next/server"
import { mongooseConnect } from "@/lib/mongoose"
import { Category } from "@/models/Category"

export async function GET() {
  await mongooseConnect()
  const categories = await Category.find()
    .populate("parent")
    .sort({ createdAt: 1 })
  return NextResponse.json(categories)
}

