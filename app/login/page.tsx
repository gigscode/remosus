import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { LoginForm } from './login-form'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; mode?: string }>
}) {
  const params = await searchParams

  if (params.mode !== 'reset-password') {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError && authError.name !== 'AuthSessionMissingError') {
      throw new Error('Could not verify the Supabase session.', { cause: authError })
    }

    if (user) redirect('/app')
  }

  return (
    <LoginForm
      confirmationError={params.error === 'confirmation'}
      initialMode={
        params.mode === 'sign-up'
          ? 'sign-up'
          : params.mode === 'reset-password'
            ? 'reset-password'
            : 'sign-in'
      }
    />
  )
}
