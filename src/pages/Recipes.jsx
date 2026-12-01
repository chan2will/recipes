import { CreateRecipe } from '../components/CreateRecipe.jsx'
import { RecipeFilter } from '../components/RecipeFilter.jsx'
import { RecipeTable } from '../components/RecipeTable.jsx'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { getRecipes } from '../api/recipes.js'
import { RecipeSorting } from '../components/RecipeSorting.jsx'
import { Header } from '../components/Header.jsx'
import './Recipes.css'

export function Recipes() {
  const [author, setAuthor] = useState('')
  const [sortBy, setSortBy] = useState('createdAt')
  const [sortOrder, setSortOrder] = useState('desc')
  const recipesQuery = useQuery({
    queryKey: ['recipes', { author, sortBy, sortOrder }],
    queryFn: async () => getRecipes({ author, sortBy, sortOrder }),
  })

  const recipes = recipesQuery.data ?? []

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
    </div>
  )
}
