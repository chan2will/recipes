import PropTypes from 'prop-types'
import { useState } from 'react'
import { User } from './User.jsx'
import { likeRecipe } from '../api/recipes.js'

export function Recipe({
  _id,
  title,
  ingredients,
  imageUrl,
  author: userId,
  likes: initialLikes = 0,
}) {
  const [likes, setLikes] = useState(initialLikes)
  const [isLoading, setIsLoading] = useState(false)

  const handleLike = async () => {
    setIsLoading(true)
    try {
      const updatedRecipe = await likeRecipe(_id)
      setLikes(updatedRecipe.likes)
    } catch (error) {
      console.error('Failed to like recipe:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <article>
      <h2>{title}</h2>
      {imageUrl && <img src={imageUrl} alt={`${title} recipe`} />}
      {ingredients && <p>{ingredients}</p>}
      <p>
        <strong>Author:</strong> <User id={userId} />
      </p>
      <div>
        <button onClick={handleLike} disabled={isLoading}>
          👍 Like ({likes})
        </button>
      </div>
    </article>
  )
}
Recipe.propTypes = {
  _id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  ingredients: PropTypes.string,
  imageUrl: PropTypes.string,
  author: PropTypes.string.isRequired,
  likes: PropTypes.number,
}
