import mongoose from 'mongoose'
import { Recipe } from '../db/models/recipe.js'
import { User } from '../db/models/user.js'

export class RecipeAuthorError extends Error {}

export async function createRecipe(
  userId,
  { title, ingredients, tags, imageUrl },
) {
  const recipe = new Recipe({
    title,
    author: userId,
    ingredients,
    tags,
    imageUrl,
  })
  return await recipe.save()
}

async function listRecipes(
  query = {},
  { sortBy = 'createdAt', sortOrder = 'descending' } = {},
) {
  const mongoSortOrder =
    sortOrder === 'ascending' || sortOrder === 'asc' ? 1 : -1
  return await Recipe.find(query).sort({ [sortBy]: mongoSortOrder })
}

export async function listAllRecipes(options) {
  return await listRecipes({}, options)
}

export async function listRecipesByAuthor(authorIdentifier, options) {
  if (mongoose.isValidObjectId(authorIdentifier)) {
    return await listRecipes({ author: authorIdentifier }, options)
  }

  const user = await User.findOne({ username: authorIdentifier })
  if (!user) return []
  return await listRecipes({ author: user._id }, options)
}

export async function listRecipesByTag(tags, options) {
  return await listRecipes({ tags }, options)
}

export async function getRecipeById(recipeId) {
  return await Recipe.findById(recipeId)
}

export async function updateRecipeById(
  userId,
  recipeId,
  { title, ingredients, tags, imageUrl },
) {
  return await Recipe.findOneAndUpdate(
    { _id: recipeId, author: userId },
    { $set: { title, ingredients, tags, imageUrl } },
    { new: true },
  )
}

export async function deleteRecipeById(userId, recipeId) {
  return await Recipe.deleteOne({ _id: recipeId, author: userId })
}

export async function likeRecipeById(recipeId) {
  return await Recipe.findByIdAndUpdate(
    recipeId,
    { $inc: { likes: 1 } },
    { new: true },
  )
}
