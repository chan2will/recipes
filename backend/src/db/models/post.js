import mongoose, { Schema } from 'mongoose'

const postSchema = new Schema(
  {
    title: { type: String, required: true },
    author: { type: Schema.Types.ObjectId, ref: 'user', required: false },
    contents: { type: String, required: false },
    tags: [{ type: String }],
  },
  { timestamps: true },
)

export const Post = mongoose.model('post', postSchema)
