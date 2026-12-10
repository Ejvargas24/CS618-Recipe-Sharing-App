import PropTypes from 'prop-types'
import { useEffect, useState } from 'react'
import { useAuth } from '../contexts/AuthContext.jsx'
import { incrementRecipeLikes } from '../api/recipes.js'

export function Likes({ recipeId, initialLikes = 0 }) {
  const [token] = useAuth()
  const [likes, setLikes] = useState(initialLikes)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setLikes(initialLikes)
  }, [initialLikes])

  const handleClick = async () => {
    if (!token || saving) return

    setSaving(true)
    setError('')
    try {
      const result = await incrementRecipeLikes(token, recipeId)
      setLikes(result.likes)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <button type='button' onClick={handleClick} disabled={!token || saving}>
        {saving ? 'Saving...' : 'Like'}
      </button>
      <p>Likes: {likes}</p>
      {!token && <p>Log in to like this recipe.</p>}
      {error && <p role='alert'>{error}</p>}
    </div>
  )
}

Likes.propTypes = {
  recipeId: PropTypes.string.isRequired,
  initialLikes: PropTypes.number,
}
