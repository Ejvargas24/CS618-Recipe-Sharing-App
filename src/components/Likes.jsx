import PropTypes from 'prop-types'
import { useEffect, useState } from 'react'
import { useMutation } from '@apollo/client/react/index.js'
import { useAuth } from '../contexts/AuthContext.jsx'
import { RECIPE_LIKES } from '../api/graphql/recipes.js'

export function Likes({ recipeId, initialLikes = 0 }) {
  const [token] = useAuth()
  const [likes, setLikes] = useState(initialLikes)
  const [incrementLikes, { loading, error }] = useMutation(RECIPE_LIKES, {
    context: {
      headers: {
        Authorization: token ? `Bearer ${token}` : '',
      },
    },
    onCompleted: (data) => {
      setLikes(data.recipeLikes.likes)
    },
  })

  useEffect(() => {
    setLikes(initialLikes)
  }, [initialLikes])

  const handleClick = () => {
    if (!token || loading) return
    incrementLikes({ variables: { id: recipeId } })
  }

  return (
    <div>
      <button type='button' onClick={handleClick} disabled={!token || loading}>
        {loading ? 'Saving...' : 'Like'}
      </button>
      <p>Likes: {likes}</p>
      {!token && <p>Log in to like this recipe.</p>}
      {error && <p role='alert'>{error.message}</p>}
    </div>
  )
}

Likes.propTypes = {
  recipeId: PropTypes.string.isRequired,
  initialLikes: PropTypes.number,
}
