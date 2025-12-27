import mongoose from "mongoose"

export async function mongooseConnect() {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    throw new Error('Invalid/Missing environment variable: "MONGODB_URI"')
  }

  if (mongoose.connection.readyState === 1) {
    return Promise.resolve(mongoose.connection)
  }

  return mongoose.connect(uri)
}