import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Header } from '../components/Header.jsx'
import { Recipe } from '../components/Recipe.jsx'
import { getRecipes } from '../api/recipes.js'
import './RecipeDetail.css'

export function RecipeDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const recipesQuery = useQuery({
    queryKey: ['recipes', id],
    queryFn: async () => {
      const allRecipes = await getRecipes()
      const recipe = allRecipes.find((r) => r._id === id)
      if (!recipe) {
        throw new Error('Recipe not found')
      }
      return recipe
    },
  })

  const recipe = recipesQuery.data

  return (
    <div className='recipe-detail-page'>
      <Header />
      <main className='recipe-detail-container'>
        <button
          onClick={() => navigate('/')}
          className='recipe-detail-back-button'
        >
          ← Back to Recipes
        </button>
        {recipesQuery.isLoading && <p>Loading recipe...</p>}
        {recipesQuery.isError && (
          <p role='alert'>
            Could not load recipe: {recipesQuery.error.message}
          </p>
        )}
        {recipe && <Recipe {...recipe} />}
      </main>
    </div>
  )
}
