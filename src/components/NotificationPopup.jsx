import { useEffect } from 'react'
import PropTypes from 'prop-types'
import './NotificationPopup.css'

export function NotificationPopup({ recipe, onDismiss, onViewRecipe }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss()
    }, 5000)

    return () => clearTimeout(timer)
  }, [onDismiss])

  const handleViewRecipe = () => {
    onDismiss()
    onViewRecipe(recipe._id)
  }

  return (
    <div className='notification-popup'>
      <div className='notification-popup__content'>
        {recipe.imageUrl && (
          <img
            src={recipe.imageUrl}
            alt={recipe.title}
            className='notification-popup__image'
          />
        )}
        <div className='notification-popup__text'>
          <h3 className='notification-popup__title'>New Recipe!</h3>
          <p className='notification-popup__recipe-title'>{recipe.title}</p>
          <p className='notification-popup__author'>by {recipe.author}</p>
          <button
            className='notification-popup__view-link'
            onClick={handleViewRecipe}
          >
            View Recipe →
          </button>
        </div>
        <button
          className='notification-popup__close'
          onClick={onDismiss}
          aria-label='Close notification'
        >
          ✕
        </button>
      </div>
    </div>
  )
}

NotificationPopup.propTypes = {
  recipe: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    imageUrl: PropTypes.string,
    creatorId: PropTypes.string,
  }).isRequired,
  onDismiss: PropTypes.func.isRequired,
  onViewRecipe: PropTypes.func.isRequired,
}
