import mongoose, { model } from "mongoose"

const MessageSchema = new mongoose.Schema({
  userEmail: {type: String, required: true},
  userName: String,
  message: {type: String, required: true},
  status: {type: String, enum: ['new', 'read', 'replied'], default: 'new'},
  adminReply: String,
  repliedAt: Date,
  repliedBy: String,
}, {
  timestamps: true,
})

export const Message = mongoose.models.Message || model('Message', MessageSchema)

