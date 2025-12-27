import { NextResponse } from 'next/server'
import { Chat } from "@/models/Chat"
import { mongooseConnect } from "@/lib/mongoose"
import { isAdminRequest } from "@/app/api/auth/[...nextauth]/route"
import { HTTP_STATUS } from "@/lib/constants"
import { handleApiError } from "@/lib/utils/errors"

export async function GET(request) {
  try {
    await mongooseConnect()
    await isAdminRequest()
    const { searchParams } = new URL(request.url)
    const chatId = searchParams.get('chatId')
    const status = searchParams.get('status')
    
    if (chatId) {
      const chat = await Chat.findById(chatId)
      if (!chat) {
        return NextResponse.json(
          { error: 'Chat not found' },
          { status: HTTP_STATUS.NOT_FOUND }
        )
      }
      return NextResponse.json(chat, { status: HTTP_STATUS.OK })
    }

    const query = status ? { status } : {}
    const chats = await Chat.find(query)
      .sort({ lastMessageAt: -1, createdAt: -1 })
      .limit(100)
    
    return NextResponse.json(chats, { status: HTTP_STATUS.OK })
  } catch (error) {
    return handleApiError(error, 'Fetch chats')
  }
}

export async function POST(request) {
  try {
    await mongooseConnect()
    await isAdminRequest()
    const { chatId, message, adminEmail } = await request.json()
    
    if (!chatId || !message) {
      return NextResponse.json(
        { error: 'Chat ID and message are required' },
        { status: HTTP_STATUS.BAD_REQUEST }
      )
    }

    const chat = await Chat.findById(chatId)
    if (!chat) {
      return NextResponse.json(
        { error: 'Chat not found' },
        { status: HTTP_STATUS.NOT_FOUND }
      )
    }

    chat.messages.push({
      sender: 'admin',
      senderEmail: adminEmail || 'admin',
      senderName: 'Support',
      message: message.trim(),
      read: false
    })

    chat.lastMessageAt = new Date()
    await chat.save()

    return NextResponse.json(chat, { status: HTTP_STATUS.OK })
  } catch (error) {
    return handleApiError(error, 'Send admin message')
  }
}

export async function PUT(request) {
  try {
    await mongooseConnect()
    await isAdminRequest()
    const { chatId, status, markRead } = await request.json()
    
    if (!chatId) {
      return NextResponse.json(
        { error: 'Chat ID is required' },
        { status: HTTP_STATUS.BAD_REQUEST }
      )
    }

    const updateData = {}
    if (status) updateData.status = status
    if (markRead) {
      await Chat.updateOne(
        { _id: chatId },
        { $set: { 'messages.$[].read': true } }
      )
    }

    if (Object.keys(updateData).length > 0) {
      await Chat.updateOne({ _id: chatId }, { $set: updateData })
    }

    const chat = await Chat.findById(chatId)
    return NextResponse.json(chat, { status: HTTP_STATUS.OK })
  } catch (error) {
    return handleApiError(error, 'Update chat')
  }
}

