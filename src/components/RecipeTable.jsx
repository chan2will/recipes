import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import { User } from './User.jsx'
import './RecipeTable.css'

export function RecipeTable({ recipes = [] }) {
  return (
    <div className='recipe-table-container'>
      <table className='recipe-table'>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Likes</th>
          </tr>
        </thead>
        <tbody>
          {recipes.length === 0 ? (
            <tr>
              <td colSpan='3' className='recipe-table-empty'>
                No recipes found
              </td>
            </tr>
          ) : (
            recipes.map((recipe) => (
              <tr key={recipe._id} className='recipe-table-row'>
                <td className='recipe-table-title'>
                  <Link
                    to={`/recipes/${recipe._id}`}
                    className='recipe-table-title-link'
                  >
                    {recipe.title}
                  </Link>
                </td>
                <td className='recipe-table-author'>
                  <User id={recipe.author} />
                </td>
                <td className='recipe-table-likes'>👍 {recipe.likes ?? 0}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

RecipeTable.propTypes = {
  recipes: PropTypes.arrayOf(
    PropTypes.shape({
      _id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      author: PropTypes.string.isRequired,
      likes: PropTypes.number,
    }),
  ),
}
