import PropTypes from 'prop-types'
import { User } from './User.jsx'
import { Link } from 'react-router-dom'
import slug from 'slug'

export function Recipe({
  title,
  contents,
  author,
  _id,
  image,
  fullRecipe = false,
}) {
  return (
    <article>
      {fullRecipe ? (
        <h3>{title}</h3>
      ) : (
        <Link to={`/recipe/${_id}/${slug(title)}`}>
          <h3>{title}</h3>
        </Link>
      )}
      {fullRecipe && <div>{contents}</div>}
      {author && (
        <em>
          {fullRecipe && <br />}
          <div>{contents}</div>
          <img alt='' src={image} />
          Written by <User id={author} />
        </em>
      )}
    </article>
  )
}

Recipe.propTypes = {
  title: PropTypes.string.isRequired,
  contents: PropTypes.string,
  image: PropTypes.string,
  author: PropTypes.string,
  _id: PropTypes.string.isRequired,
  fullRecipe: PropTypes.bool,
}
