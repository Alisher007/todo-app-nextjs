// frontend/apps/web/lib/auth.ts
import { ApiError } from '@frontend/types/api'
import type { AuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { getApiClient } from './api'

function decodeToken(token: string): {
  token_type: string
  exp: number
  iat: number
  jti: string
  user_id: number
} {
  return JSON.parse(atob(token.split('.')[1]))
}

const authOptions: AuthOptions = {
  debug: true,
  session: {
    strategy: 'jwt'
  },
  pages: {
    signIn: '/login'
  },
  callbacks: {
    session: async ({ session, token }) => {
      
      const access = decodeToken(token.access)
      const refresh = decodeToken(token.refresh)

      if (Date.now() / 1000 > access.exp && Date.now() / 1000 > refresh.exp) {
        throw new Error('Refresh token expired')
      }

      session.user = {
        id: access.user_id,
        username: token.username,
      };
      if (token?.access) {
        session.accessToken = token.access;
      }

      if (token?.refresh) {
        session.refreshToken = token.refresh;
      }

      return session
    },
    jwt: async ({ token, user }) => {
      if (user?.username) {
        return { ...token, ...user }
      }

      // Refresh token logic
      const accessDecoded = decodeToken(token.access)
      if (Date.now() / 1000 > accessDecoded.exp) {
        const apiClient = await getApiClient()
        const res = await apiClient.token.tokenRefreshCreate({
          access: token.access,
          refresh: token.refresh,
        })

        token.access = res.access
      }

      return { ...token, ...user }
    }
  },
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        username: {
          label: 'Email',
          type: 'text'
        },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (credentials === undefined) {
          console.log('No credentials provided');
          return null
        }

        try {
          console.log('Attempting login for user:', credentials.username);
          const apiClient = await getApiClient()
          const res = await apiClient.token.tokenCreate({
            username: credentials.username,
            password: credentials.password,
            access: '',
            refresh: ''
          })
          console.log('Login successful, tokens received');

          return {
            id: decodeToken(res.access).user_id,
            username: credentials.username,
            access: res.access,
            refresh: res.refresh
          }
        } catch (error) {
          console.error('Login error:', error);
          if (error instanceof ApiError) {
            console.log('API Error status:', error.status);
            console.log('API Error body:', error.body);
            return null
          }
        }

        return null
      }
    })
  ]
}

export { authOptions }
