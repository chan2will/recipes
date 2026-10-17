import PropTypes from 'prop-types'
export function Post({ title, contents, author }) {
  return (
    <article>
      <h2>{title}</h2>
      {contents && <p>{contents}</p>}
      <p>
        <strong>Author:</strong> {author}
      </p>
    </article>
  )
}
Post.propTypes = {
  title: PropTypes.string.isRequired,
  contents: PropTypes.string,
  author: PropTypes.string.isRequired,
}
