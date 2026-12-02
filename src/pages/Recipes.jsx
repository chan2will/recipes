import { CreateRecipe } from '../components/CreateRecipe.jsx'
import { RecipeFilter } from '../components/RecipeFilter.jsx'
import { RecipeTable } from '../components/RecipeTable.jsx'
import { NotificationPopup } from '../components/NotificationPopup.jsx'
import { useQuery } from '@tanstack/react-query'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { jwtDecode } from 'jwt-decode'
import { getRecipes } from '../api/recipes.js'
import { RecipeSorting } from '../components/RecipeSorting.jsx'
import { Header } from '../components/Header.jsx'
import {
  initSocket,
  onRecipeCreated,
  offRecipeCreated,
} from '../services/socketService.js'
import './Recipes.css'

export function Recipes() {
  const navigate = useNavigate()
  const [author, setAuthor] = useState('')
  const [sortBy, setSortBy] = useState('createdAt')
  const [sortOrder, setSortOrder] = useState('desc')
  const [notification, setNotification] = useState(null)

  // Get current user ID from token
  const getCurrentUserId = () => {
    const token = window.localStorage.getItem('token')
    if (!token) return null
    try {
      const decoded = jwtDecode(token)
      return decoded.userId
    } catch (error) {
      console.error('Failed to decode token:', error)
      return null
    }
  }

  const currentUserId = getCurrentUserId()

  const recipesQuery = useQuery({
    queryKey: ['recipes', { author, sortBy, sortOrder }],
    queryFn: async () => getRecipes({ author, sortBy, sortOrder }),
  })

  const recipes = recipesQuery.data ?? []

  useEffect(() => {
    // Initialize socket connection
    initSocket()

    // Listen for new recipes
    const handleRecipeCreated = (recipe) => {
      // Only show notification if current user is NOT the creator
      if (recipe.creatorId !== currentUserId) {
        setNotification(recipe)
      }
    }

    onRecipeCreated(handleRecipeCreated)

    return () => {
      offRecipeCreated(handleRecipeCreated)
    }
  }, [currentUserId])

  const handleDismissNotification = () => {
    setNotification(null)
  }

  const handleViewRecipe = (recipeId) => {
    navigate(`/recipes/${recipeId}`)
  }

  return (
    <div className='recipes-page'>
      <Header />
      <main className='recipes-layout'>
        <aside className='recipes-layout__form'>
          <CreateRecipe />
        </aside>
        <section className='recipes-layout__results' aria-label='Recipe list'>
          <div className='recipes-layout__toolbar'>
            <RecipeFilter
              field='author'
              value={author}
              onChange={(value) => setAuthor(value)}
            />
            <RecipeSorting
              fields={['createdAt', 'updatedAt', 'likes']}
              value={sortBy}
              onChange={(value) => setSortBy(value)}
              orderValue={sortOrder}
              onOrderChange={(value) => setSortOrder(value)}
            />
          </div>
          {recipesQuery.isLoading && <p>Loading recipes...</p>}
          {recipesQuery.isError && <p role='alert'>Could not load recipes.</p>}
          <div className='recipes-layout__list' aria-label='Recipe table'>
            <RecipeTable recipes={recipes} />
          </div>
        </section>
      </main>
      {notification && (
        <NotificationPopup
          recipe={notification}
          onDismiss={handleDismissNotification}
          onViewRecipe={handleViewRecipe}
        />
      )}
    </div>
  )
}
