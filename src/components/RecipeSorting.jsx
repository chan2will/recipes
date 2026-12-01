import PropTypes from 'prop-types'

const fieldLabels = {
  createdAt: 'Date Created',
  updatedAt: 'Date Updated',
  likes: 'Likes',
}

export function RecipeSorting({
  fields = [],
  value,
  onChange,
  orderValue,
  onOrderChange,
}) {
  return (
    <div className='recipe-sorting'>
      <div className='recipe-sorting__control'>
        <label htmlFor='sortBy'>Sort by</label>
        <select
          name='sortBy'
          id='sortBy'
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          {fields.map((field) => (
            <option key={field} value={field}>
              {fieldLabels[field] || field}
            </option>
          ))}
        </select>
      </div>
      <div className='recipe-sorting__control'>
        <label htmlFor='sortOrder'>Sort order</label>
        <select
          name='sortOrder'
          id='sortOrder'
          value={orderValue}
          onChange={(e) => onOrderChange(e.target.value)}
        >
          <option value='asc'>Ascending</option>
          <option value='desc'>Descending</option>
        </select>
      </div>
    </div>
  )
}
RecipeSorting.propTypes = {
  fields: PropTypes.arrayOf(PropTypes.string).isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  orderValue: PropTypes.string.isRequired,
  onOrderChange: PropTypes.func.isRequired,
}
