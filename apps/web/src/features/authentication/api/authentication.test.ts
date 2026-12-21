import { beforeEach, describe, expect, it, vi } from 'vitest'

import { authClient } from '@/shared/auth'

import { signIn } from './sign-in'
import { signUp } from './sign-up'

vi.mock('@/shared/config', () => ({ env: { VITE_APP_URL: 'http://localhost:3000' } }))
vi.mock('@/shared/auth', () => ({ authClient: { signIn: { email: vi.fn() }, signUp: { email: vi.fn() } } }))

describe('Authentication - Email', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('throws the message returned for a wrong password, so the form can show it', async () => {
    vi.mocked(authClient.signIn.email).mockResolvedValue({
      data: null,
      error: { message: 'Invalid email or password', status: 401, statusText: 'Unauthorized' },
    })

    await expect(signIn({ email: 'user@example.test', password: 'wrong-password' })).rejects.toThrow(
      'Invalid email or password',
    )
  })

  it('throws the message returned when the email is already registered', async () => {
    vi.mocked(authClient.signUp.email).mockResolvedValue({
      data: null,
      error: { message: 'User already exists', status: 422, statusText: 'Unprocessable Entity' },
    })

    await expect(
      signUp({ name: 'Test User', email: 'user@example.test', password: 'test-user-password' }),
    ).rejects.toThrow('User already exists')
  })
})
