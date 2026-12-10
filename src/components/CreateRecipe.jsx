import { useState } from 'react'
//import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../contexts/AuthContext.jsx'

//import { createRecipeOld } from '../api/recipes.js'

import { Link } from 'react-router-dom'
import slug from 'slug'

import { useMutation as useGraphQLMutation } from '@apollo/client/react/index.js'
import {
  CREATE_RECIPE,
  GET_RECIPES,
  GET_RECIPES_BY_AUTHOR,
} from '../api/graphql/recipes.js'

export function CreateRecipe() {
  const [title, setTitle] = useState('')
  const [contents, setContents] = useState('')
  const [image, setImage] = useState('')

  const [token] = useAuth()
  const [createRecipe, { loading, data }] = useGraphQLMutation(CREATE_RECIPE, {
    variables: { title, contents },
    context: { headers: { Authorization: `Bearer ${token}` } },
    refetchQueries: [GET_RECIPES, GET_RECIPES_BY_AUTHOR],
  })

  /*const queryClient = useQueryClient()

  const createRecipeMutation = useMutation({
    mutationFn: () => createRecipeOld(token, { title, contents, image }),
    onSuccess: () => queryClient.invalidateQueries(['recipes']), //this is added so it automatically refreshes the post section
  }) */

  const handleSubmit = (e) => {
    e.preventDefault()
    createRecipe()
    //createRecipeMutation.mutate()
  }
  if (!token) return <div>Please log in to create new recipes.</div>

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor='create-title'>Title: </label>
        <input
          type='text'
          name='create-title'
          id='create-title'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <br />
      <textarea
        value={contents}
        onChange={(e) => setContents(e.target.value)}
      />
      <br />
      <label htmlFor='create-image'> URL Image: </label>
      <textarea value={image} onChange={(e) => setImage(e.target.value)} />
      <br />
      <input
        type='submit'
        value={loading ? 'Creating....' : 'Create'}
        disabled={!title || loading}
      />
      {data?.createRecipe ? (
        <>
          <br />
          Recipe{' '}
          <Link
            to={`/recipes/${data.createRecipe.id}/${slug(
              data.createRecipe.title,
            )}`}
          >
            {data.createRecipe.title}
          </Link>{' '}
          created successfully!
        </>
      ) : null}
    </form>
  )
}
