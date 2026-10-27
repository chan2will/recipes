import PropTypes from 'prop-types'
export function RecipeFilter({ field, value, onChange }) {
  return (
    <div className='recipe-filter'>
      <label htmlFor={`filter-${field}`}>Author</label>
      <input
        type='text'
        name={`filter-${field}`}
        id={`filter-${field}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

RecipeFilter.propTypes = {
  field: PropTypes.string.isRequired,
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
}
