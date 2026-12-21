import { z } from 'zod'

import { authClient } from '@/shared/auth'
import { env } from '@/shared/config'

const signUpSchema = z.object({
  name: z.string().min(1),
  email: z.email(),
  password: z.string().min(8),
})

export type SignUpData = z.infer<typeof signUpSchema>

export const signUp = async (data: SignUpData) => {
  const result = await authClient.signUp.email({
    name: data.name,
    email: data.email,
    password: data.password,
    callbackURL: `${env.VITE_APP_URL}/dashboard`,
  })

  // Better Auth returns errors instead of throwing them
  if (result.error) {
    throw new Error(result.error.message ?? 'Sign-up failed')
  }

  return result
}
