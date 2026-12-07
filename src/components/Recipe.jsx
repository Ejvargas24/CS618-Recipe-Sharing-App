import PropTypes from 'prop-types'
import { User } from './User.jsx'
export function Recipe({ title, contents, author: userId, image }) {
  return (
    <article>
      <h3>{title}</h3>
      <div>{contents}</div>
      {userId && (
        <em>
          <br />
          <img alt='' src={image} />
          Written by <User id={userId} />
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
}
