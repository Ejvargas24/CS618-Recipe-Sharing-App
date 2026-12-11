import { GraphQLError } from 'graphql'
import { createUser, loginUser } from '../services/users.js'
import { createRecipe, recipeLikes } from '../services/recipes.js'
export const mutationSchema = `#graphql
type Mutation {
signupUser(username: String!, password: String!): User
loginUser(username: String!, password: String!): String
createRecipe(title: String!, contents: String, tags:[String]): Recipe
recipeLikes(id: ID!): Recipe
}
`
export const mutationResolver = {
  Mutation: {
    signupUser: async (parent, { username, password }) => {
      return await createUser({ username, password })
    },
    loginUser: async (parent, { username, password }) => {
      return await loginUser({ username, password })
    },
    createRecipe: async (parent, { title, contents, tags }, { auth, io }) => {
      if (!auth) {
        throw new GraphQLError(
          'You need to be authenticated to perform this action.',
          {
            extensions: {
              code: 'UNAUTHORIZED',
            },
          },
        )
      }
      const recipe = await createRecipe(auth.sub, { title, contents, tags })
      io.emit('recipeAdded', recipe)
      return recipe
    },
    recipeLikes: async (parent, { id }, { auth }) => {
      if (!auth) {
        throw new GraphQLError(
          'You need to be authenticated to perform this action.',
          {
            extensions: {
              code: 'UNAUTHORIZED',
            },
          },
        )
      }
      const recipe = await recipeLikes(id)
      if (!recipe) {
        throw new GraphQLError('Recipe not found.', {
          extensions: { code: 'NOT_FOUND' },
        })
      }
      return recipe
    },
  },
}
