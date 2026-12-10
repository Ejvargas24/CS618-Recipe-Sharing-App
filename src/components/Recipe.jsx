import PropTypes from 'prop-types'
import { User } from './User.jsx'
import { Link } from 'react-router-dom'
import slug from 'slug'

export function Recipe({
  title,
  contents,
  author,
  id,
  image,
  likes = 0,
  fullRecipe = false,
}) {
  return (
    <article>
      {fullRecipe ? (
        <h3>{title}</h3>
      ) : (
        <Link to={`/recipe/${id}/${slug(title)}`}>
          <h3>{title}</h3>
        </Link>
      )}
      {!fullRecipe && <p>Likes: {likes}</p>}
      {fullRecipe && <div>{contents}</div>}
      {author && (
        <em>
          {fullRecipe && <br />}
          <img alt='' src={image} />
          Written by <User {...author} />
        </em>
      )}
    </article>
  )
}

Recipe.propTypes = {
  title: PropTypes.string.isRequired,
  contents: PropTypes.string,
  image: PropTypes.string,
  author: PropTypes.shape(User.propTypes),
  id: PropTypes.string.isRequired,
  likes: PropTypes.number,
  fullRecipe: PropTypes.bool,
}
