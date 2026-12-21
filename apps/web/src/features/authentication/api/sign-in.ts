import { z } from 'zod'

import { authClient } from '@/shared/auth'
import { env } from '@/shared/config'

const signInSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
})

export type SignInData = z.infer<typeof signInSchema>

export const signIn = async (data: SignInData) => {
  const result = await authClient.signIn.email({
    email: data.email,
    password: data.password,
    callbackURL: `${env.VITE_APP_URL}/dashboard`,
  })

  // Better Auth returns errors instead of throwing them
  if (result.error) {
    throw new Error(result.error.message ?? 'Sign-in failed')
  }

  return result
}
