import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import slug from 'slug'
import { useApolloClient } from '@apollo/client/react/index.js'
import { GET_RECIPES, GET_RECIPES_BY_AUTHOR } from '../api/graphql/recipes.js'
import { socket } from '../App.jsx'

export function RecipeNotif() {
  const [newRecipe, setNewRecipe] = useState(null)
  const apolloClient = useApolloClient()

  useEffect(() => {
    let dismissTimeout

    const handleRecipeAdded = (recipe) => {
      setNewRecipe(recipe ?? {})
      clearTimeout(dismissTimeout)
      dismissTimeout = setTimeout(() => setNewRecipe(null), 50000)
      apolloClient
        .refetchQueries({
          include: [GET_RECIPES, GET_RECIPES_BY_AUTHOR],
        })
        .catch((error) => {
          console.error('error refreshing recipes after socket update:', error)
        })
    }

    socket.on('recipeAdded', handleRecipeAdded)
    return () => {
      socket.off('recipeAdded', handleRecipeAdded)
      clearTimeout(dismissTimeout)
    }
  }, [apolloClient])

  const recipeId = newRecipe?.id ?? newRecipe?._id

  return (
    newRecipe && (
      <div role='status'>
        New recipe added:{' '}
        {recipeId ? (
          <Link
            to={`/recipe/${recipeId}/${slug(newRecipe.title ?? '')}`}
            style={{ color: 'inherit' }}
          >
            {newRecipe.title ?? 'View recipe'}
          </Link>
        ) : (
          newRecipe.title ?? 'a recipe'
        )}
        <button
          type='button'
          onClick={() => setNewRecipe(null)}
          aria-label='Dismiss new recipe notification'
        >
          Dismiss
        </button>
      </div>
    )
  )
}
