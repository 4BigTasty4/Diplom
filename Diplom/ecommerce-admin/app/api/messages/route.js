import { NextResponse } from 'next/server'
import { Message } from "@/models/Message"
import { mongooseConnect } from "@/lib/mongoose"
import { isAdminRequest } from "@/app/api/auth/[...nextauth]/route"
import { HTTP_STATUS } from "@/lib/constants"
import { handleApiError } from "@/lib/utils/errors"

export async function GET(request) {
  try {
    await mongooseConnect()
    await isAdminRequest()
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    
    const query = status ? { status } : {}
    const messages = await Message.find(query).sort({ createdAt: -1 })
    
    return NextResponse.json(messages, { status: HTTP_STATUS.OK })
  } catch (error) {
    return handleApiError(error, 'Fetch messages')
  }
}

export async function PUT(request) {
  try {
    await mongooseConnect()
    await isAdminRequest()
    const { _id, status, adminReply, repliedBy } = await request.json()
    
    const updateData = {}
    if (status) updateData.status = status
    if (adminReply) {
      updateData.adminReply = adminReply
      updateData.repliedAt = new Date()
      updateData.status = 'replied'
    }
    if (repliedBy) updateData.repliedBy = repliedBy
    
    await Message.updateOne({ _id }, { $set: updateData })
    
    return NextResponse.json({ success: true }, { status: HTTP_STATUS.OK })
  } catch (error) {
    return handleApiError(error, 'Update message')
  }
}

export async function DELETE(request) {
  try {
    await mongooseConnect()
    await isAdminRequest()
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    await Message.deleteOne({ _id: id })
    
    return NextResponse.json({ success: true }, { status: HTTP_STATUS.OK })
  } catch (error) {
    return handleApiError(error, 'Delete message')
  }
}

