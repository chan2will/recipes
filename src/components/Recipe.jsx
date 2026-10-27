import PropTypes from 'prop-types'
import { User } from './User.jsx'
export function Recipe({ title, contents, imageUrl, author: userId }) {
  return (
    <article>
      <h2>{title}</h2>
      {imageUrl && <img src={imageUrl} alt={`${title} recipe`} />}
      {contents && <p>{contents}</p>}
      <p>
        <strong>Author:</strong> <User id={userId} />
      </p>
    </article>
  )
}
Recipe.propTypes = {
  title: PropTypes.string.isRequired,
  contents: PropTypes.string,
  imageUrl: PropTypes.string,
  author: PropTypes.string.isRequired,
}
