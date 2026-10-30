import mongoose, { Schema } from 'mongoose'

const recipeSchema = new Schema(
  {
    title: { type: String, required: true },
    author: { type: Schema.Types.ObjectId, ref: 'user', required: false },
    ingredients: { type: String, required: false },
    tags: [{ type: String }],
    imageUrl: { type: String, trim: true },
  },
  { timestamps: true },
)

export const Recipe = mongoose.model('recipe', recipeSchema)
