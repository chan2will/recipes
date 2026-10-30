import mongoose from 'mongoose'
import { describe, expect, test, beforeEach } from '@jest/globals'
import {
  createRecipe,
  listAllRecipes,
  listRecipesByAuthor,
  listRecipesByTag,
  getRecipeById,
  updateRecipeById,
  deleteRecipeById,
} from '../services/recipes.js'
import { Recipe } from '../db/models/recipe.js'
import { User } from '../db/models/user.js'

const sampleRecipes = [
  { title: 'title 1', username: 'author 1', tags: ['tag1'] },
  { title: 'title 2', username: 'author 2', tags: ['tag2'] },
  { title: 'title 3', username: 'author 3', tags: ['tag3'] },
]

let createdSampleRecipes = []
beforeEach(async () => {
  await Recipe.deleteMany({})
  await User.deleteMany({})
  createdSampleRecipes = []
  for (const [index, sampleRecipe] of sampleRecipes.entries()) {
    const user = await new User({
      username: sampleRecipe.username,
      email: `${index}@example.com`,
      password: 'password',
    }).save()
    const createdRecipe = new Recipe({
      title: sampleRecipe.title,
      author: user._id,
      ingredients: `ingredients ${index + 1}`,
      tags: sampleRecipe.tags,
    })
    createdSampleRecipes.push(await createdRecipe.save())
  }
})

describe('list recipes', () => {
  test('should return all recipes', async () => {
    const recipes = await listAllRecipes()
    expect(recipes.length).toEqual(createdSampleRecipes.length)
  })
  test('should list all recipes by author', async () => {
    const recipes = await listRecipesByAuthor(createdSampleRecipes[0].author)
    expect(recipes.length).toBe(1)
  })
  test('should list all recipes by author username', async () => {
    const recipes = await listRecipesByAuthor(sampleRecipes[0].username)
    expect(recipes.length).toBe(1)
  })
  test('should list recipes by tag', async () => {
    const recipes = await listRecipesByTag('tag1')
    expect(recipes.length).toBe(1)
  })
})

describe('creating recipes', () => {
  test('with all params should succeed', async () => {
    const recipe = {
      title: 'title test',
      ingredients: 'ingredients test',
      tags: ['mongoose', 'mongodb'],
    }
    const author = createdSampleRecipes[0].author
    const createdRecipe = await createRecipe(author, recipe)
    expect(createdRecipe._id).toBeInstanceOf(mongoose.Types.ObjectId)
    expect(createdRecipe.author.toString()).toBe(author.toString())
    expect(createdRecipe.ingredients).toBe(recipe.ingredients)
  })
  test('uses the authenticated author instead of a supplied author', async () => {
    const author = createdSampleRecipes[0].author
    const createdRecipe = await createRecipe(author, {
      title: 'title test',
      author: createdSampleRecipes[1].author,
      ingredients: 'ingredients test',
    })
    expect(createdRecipe.author.toString()).toBe(author.toString())
  })
  test('without title should fail', async () => {
    await expect(
      createRecipe(createdSampleRecipes[0].author, {
        ingredients: 'ingredients test',
      }),
    ).rejects.toThrow('title')
  })
  test('with minimal parameters should succeed', async () => {
    const createdRecipe = await createRecipe(createdSampleRecipes[0].author, {
      title: 'minimal recipe',
    })
    expect(createdRecipe._id).toBeInstanceOf(mongoose.Types.ObjectId)
    expect(createdRecipe.tags).toEqual([])
    expect(createdRecipe.ingredients).toBeUndefined()
  })
  test('saves an image URL', async () => {
    const imageUrl = 'https://example.com/recipe.jpg'
    const createdRecipe = await createRecipe(createdSampleRecipes[0].author, {
      title: 'recipe with image',
      imageUrl,
    })
    expect(createdRecipe.imageUrl).toBe(imageUrl)
  })
})

describe('get recipes by id', () => {
  test('should get recipe by id', async () => {
    const recipe = await getRecipeById(createdSampleRecipes[0]._id)
    expect(recipe.toObject()).toEqual(createdSampleRecipes[0].toObject())
  })
})

describe('updating recipes', () => {
  test('should update recipe property', async () => {
    const originalAuthor = createdSampleRecipes[0].author
    const updatedTitle = 'Test update title'
    const updatedIngredients = 'Updated ingredients'
    await updateRecipeById(originalAuthor, createdSampleRecipes[0]._id, {
      title: updatedTitle,
      ingredients: updatedIngredients,
    })
    const updatedRecipe = await Recipe.findById(createdSampleRecipes[0]._id)
    expect(updatedRecipe).not.toBeNull()
    expect(updatedRecipe.author.toString()).toBe(originalAuthor.toString())
    expect(updatedRecipe.title).toBe(updatedTitle)
    expect(updatedRecipe.ingredients).toBe(updatedIngredients)
    expect(updatedRecipe.tags).toEqual(createdSampleRecipes[0].tags)
  })

  test('should not update a recipe owned by another user', async () => {
    const result = await updateRecipeById(
      createdSampleRecipes[1].author,
      createdSampleRecipes[0]._id,
      { title: 'Unauthorized update' },
    )
    expect(result).toBeNull()
  })
})

describe('deleting recipes', () => {
  test('should remove recipe', async () => {
    const result = await deleteRecipeById(
      createdSampleRecipes[0].author,
      createdSampleRecipes[0]._id,
    )
    expect(result.deletedCount).toEqual(1)
    const deletedRecipe = await Recipe.findById(createdSampleRecipes[0]._id)
    expect(deletedRecipe).toEqual(null)
  })

  test('should not remove a recipe owned by another user', async () => {
    const result = await deleteRecipeById(
      createdSampleRecipes[1].author,
      createdSampleRecipes[0]._id,
    )
    expect(result.deletedCount).toEqual(0)
    expect(await Recipe.findById(createdSampleRecipes[0]._id)).not.toBeNull()
  })
})
