import { NextResponse } from 'next/server'
import { Message } from "@/models/Message"
import { mongooseConnect } from "@/lib/mongoose"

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

    const messageDoc = await Message.create({
      userEmail,
      userName,
      message,
      status: 'new'
    })

    return NextResponse.json(messageDoc, { status: 201 })
  } catch (error) {
    console.error('Error creating message:', error)
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    )
  }
}

