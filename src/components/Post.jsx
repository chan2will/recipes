import PropTypes from 'prop-types'
import { User } from './User.jsx'
export function Post({ title, contents, author: userId }) {
  return (
    <article>
      <h2>{title}</h2>
      {contents && <p>{contents}</p>}
      <p>
        <strong>Author:</strong> <User id={userId} />
      </p>
    </article>
  )
}
Post.propTypes = {
  title: PropTypes.string.isRequired,
  contents: PropTypes.string,
  author: PropTypes.string.isRequired,
}
