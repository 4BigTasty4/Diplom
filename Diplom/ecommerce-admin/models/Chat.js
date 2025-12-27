import mongoose, { model } from "mongoose"

const ChatMessageSchema = new mongoose.Schema({
  sender: {type: String, enum: ['user', 'admin'], required: true},
  senderEmail: String,
  senderName: String,
  message: {type: String, required: true},
  read: {type: Boolean, default: false},
}, {
  timestamps: true,
})

const ChatSchema = new mongoose.Schema({
  userEmail: {type: String, required: true},
  userName: String,
  status: {type: String, enum: ['active', 'closed'], default: 'active'},
  messages: [ChatMessageSchema],
  lastMessageAt: Date,
}, {
  timestamps: true,
})

export const Chat = mongoose.models.Chat || model('Chat', ChatSchema)

