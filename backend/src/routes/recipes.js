import {
  listAllRecipes,
  listRecipesByAuthor,
  listRecipesByTag,
  getRecipeById,
  updateRecipeById,
  deleteRecipeById,
  createRecipe,
  likeRecipeById,
  RecipeAuthorError,
} from '../services/recipes.js'
import { requireAuth } from '../middleware/jwt.js'

export function recipeRoutes(app) {
  app.get('/api/v1/recipes', async (req, res) => {
    const { author, tags, sortBy, sortOrder } = req.query
    let recipes
    if (author) {
      recipes = await listRecipesByAuthor(author, { sortBy, sortOrder })
    } else if (tags) {
      recipes = await listRecipesByTag(tags.split(','), { sortBy, sortOrder })
    } else {
      recipes = await listAllRecipes({ sortBy, sortOrder })
    }
    res.json(recipes)
  })

  app.get('/api/v1/recipes/:id', async (req, res) => {
    const recipe = await getRecipeById(req.params.id)
    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' })
    }
    res.json(recipe)
  })

  app.post('/api/v1/recipes', requireAuth, async (req, res, next) => {
    try {
      const newRecipe = await createRecipe(req.auth.userId, req.body)

      // Emit socket event to all connected clients
      const io = app.get('io')
      io.emit('recipe:created', {
        _id: newRecipe._id,
        title: newRecipe.title,
        author: newRecipe.author,
        imageUrl: newRecipe.imageUrl,
        createdAt: newRecipe.createdAt,
        creatorId: req.auth.userId,
      })

      res.status(201).json(newRecipe)
    } catch (error) {
      if (error instanceof RecipeAuthorError) {
        return res.status(400).json({ error: error.message })
      }
      next(error)
    }
  })

  app.patch('/api/v1/recipes/:id', requireAuth, async (req, res) => {
    const updatedRecipe = await updateRecipeById(
      req.auth.userId,
      req.params.id,
      req.body,
    )
    if (!updatedRecipe) {
      return res.status(404).json({ error: 'Recipe not found' })
    }
    res.json(updatedRecipe)
  })

  app.delete('/api/v1/recipes/:id', requireAuth, async (req, res) => {
    const result = await deleteRecipeById(req.auth.userId, req.params.id)
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Recipe not found' })
    }
    res.json({ message: 'Recipe deleted successfully' })
  })

  app.patch('/api/v1/recipes/:id/like', async (req, res) => {
    const recipe = await likeRecipeById(req.params.id)
    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' })
    }
    res.json(recipe)
  })
}
