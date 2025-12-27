import { NextResponse } from "next/server"
import { mongooseConnect } from "@/lib/mongoose"
import { Category } from "@/models/Category"
import { isAdminRequest } from "@/app/api/auth/[...nextauth]/route"

export async function GET() {
  await mongooseConnect()
  await isAdminRequest()
  const categories = await Category.find()
    .populate("parent")
    .sort({ createdAt: 1 })
  return NextResponse.json(categories)
}

export async function POST(request) {
  await mongooseConnect()
  await isAdminRequest()
  const { name, parentCategory, properties } = await request.json()

  if (!name || !name.trim()) {
    return NextResponse.json(
      { error: "Name is required" },
      { status: 400 }
    )
  }

  const processedProperties = (properties || []).map(prop => ({
    name: prop.name,
    values: typeof prop.values === 'string' 
      ? prop.values.split(',').map(v => v.trim()).filter(v => v)
      : (Array.isArray(prop.values) ? prop.values : [])
  }))

  const category = await Category.create({ 
    name: name.trim(), 
    parent: parentCategory || null,
    properties: processedProperties
  })
  return NextResponse.json(category)
}

export async function PUT(request) {
  await mongooseConnect()
  await isAdminRequest()
  const { _id, name, parentCategory, properties } = await request.json()

  if (!_id) {
    return NextResponse.json(
      { error: "Category id is required" },
      { status: 400 }
    )
    
  }

  const processedProperties = (properties || []).map(prop => ({
    name: prop.name,
    values: typeof prop.values === 'string' 
      ? prop.values.split(',').map(v => v.trim()).filter(v => v)
      : (Array.isArray(prop.values) ? prop.values : [])
  }))

  await Category.updateOne(
    { _id },
    {
      name: name?.trim(),
      parent: parentCategory || null,
      properties: processedProperties,
    }
  )

  return NextResponse.json(true)
}

export async function DELETE(request) {
  await mongooseConnect()
  await isAdminRequest()
  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")

  if (!id) {
    return NextResponse.json(
      { error: "Category id is required" },
      { status: 400 }
    )
  }

  await Category.deleteOne({ _id: id })
  return NextResponse.json(true)
}