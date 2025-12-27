import { NextResponse } from 'next/server'
import { Chat } from "@/models/Chat"
import { mongooseConnect } from "@/lib/mongoose"

export async function GET(request) {
  try {
    await mongooseConnect()
    const { searchParams } = new URL(request.url)
    const userEmail = searchParams.get('userEmail')
    
    if (!userEmail) {
      return NextResponse.json(
        { error: 'User email is required' },
        { status: 400 }
      )
    }

    let chat = await Chat.findOne({ userEmail, status: 'active' })
    
    if (!chat) {
      chat = await Chat.create({
        userEmail,
        userName: userEmail.split('@')[0],
        status: 'active',
        messages: []
      })
    }

    return NextResponse.json(chat, { status: 200 })
  } catch (error) {
    console.error('Error fetching chat:', error)
    return NextResponse.json(
      { error: 'Failed to fetch chat' },
      { status: 500 }
    )
  }
}

export async function POST(request) {
  try {
    await mongooseConnect()
    const { userEmail, userName, message } = await request.json()
    
    if (!userEmail || !message) {
      return NextResponse.json(
        { error: 'Email and message are required' },
        { status: 400 }
      )
    }

    let chat = await Chat.findOne({ userEmail, status: 'active' })
    
    if (!chat) {
      chat = await Chat.create({
        userEmail,
        userName: userName || userEmail.split('@')[0],
        status: 'active',
        messages: []
      })
    }

    chat.messages.push({
      sender: 'user',
      senderEmail: userEmail,
      senderName: userName || userEmail.split('@')[0],
      message: message.trim(),
      read: false
    })

    chat.lastMessageAt = new Date()
    await chat.save()

    return NextResponse.json(chat, { status: 200 })
  } catch (error) {
    console.error('Error sending message:', error)
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    )
  }
}

