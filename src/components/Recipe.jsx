import PropTypes from 'prop-types'
import { User } from './User.jsx'
export function Recipe({ title, ingredients, imageUrl, author: userId }) {
  return (
    <article>
      <h2>{title}</h2>
      {imageUrl && <img src={imageUrl} alt={`${title} recipe`} />}
      {ingredients && <p>{ingredients}</p>}
      <p>
        <strong>Author:</strong> <User id={userId} />
      </p>
    </article>
  )
}
Recipe.propTypes = {
  title: PropTypes.string.isRequired,
  ingredients: PropTypes.string,
  imageUrl: PropTypes.string,
  author: PropTypes.string.isRequired,
}
