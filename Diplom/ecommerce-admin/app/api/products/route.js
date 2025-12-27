import { NextResponse } from 'next/server'
import { Product } from "@/models/Product"
import { mongooseConnect } from "@/lib/mongoose"
import { isAdminRequest } from "@/app/api/auth/[...nextauth]/route"
import { HTTP_STATUS } from "@/lib/constants"
import { handleApiError } from "@/lib/utils/errors"

export async function GET(request) {
  try {
    await mongooseConnect()
    await isAdminRequest()
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (id) {
      const product = await Product.findOne({ _id: id })
      return NextResponse.json(product, { status: HTTP_STATUS.OK })
    } else {
      const products = await Product.find()
      return NextResponse.json(products, { status: HTTP_STATUS.OK })
    }
  } catch (error) {
    return handleApiError(error, 'Fetch products')
  }
}

export async function POST(request) {
  try {
    await mongooseConnect()
    await isAdminRequest()
    const {title, description, price, images, category, properties} = await request.json()
    const productDoc = await Product.create({
      title,
      description,
      price,
      images,
      category,
      properties: properties || {},
    })
    return NextResponse.json(productDoc, { status: HTTP_STATUS.CREATED })
  } catch (error) {
    return handleApiError(error, 'Create product')
  }
}

export async function PUT(request) {
  try {
    await mongooseConnect()
    await isAdminRequest()
    const {_id, title, description, price, images, category, properties} = await request.json()
    await Product.updateOne({ _id }, {
      title,
      description,
      price,
      images,
      category,
      properties: properties || {},
    })
    return NextResponse.json(true, { status: HTTP_STATUS.OK })
  } catch (error) {
    return handleApiError(error, 'Update product')
  }
}

export async function DELETE(request) {
  try {
    await mongooseConnect()
    await isAdminRequest()
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    await Product.deleteOne({ _id: id })
    return NextResponse.json(true, { status: HTTP_STATUS.OK })
  } catch (error) {
    return handleApiError(error, 'Delete product')
  }
}