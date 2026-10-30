import { initDatabase } from './db/init.js'
import { Recipe } from './db/models/recipe.js'
await initDatabase()

const recipe = new Recipe({
  title: 'Hello Chandler anther 1',
  author: 'Black',
  ingredients: 'another recipe',
  tags: ['hello', 'mongoose'],
})

const createdRecipe = await recipe.save()
await Recipe.findByIdAndUpdate(createdRecipe._id, {
  $set: { title: 'Hello twice, Chandler' },
})
await recipe.save()
const recipes = await Recipe.find()
console.log(recipes)
