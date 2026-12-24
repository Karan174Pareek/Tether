import { useEffect, useState } from 'react'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

export function useAuth() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [authError, setAuthError] = useState(null)

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false)
      return undefined
    }

    let mounted = true
    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!mounted) return
        if (error) setAuthError(error.message)
        setSession(data?.session || null)
        setLoading(false)
      })
      .catch((err) => {
        if (!mounted) return
        setAuthError(err?.message || 'Could not restore session.')
        setLoading(false)
      })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return
      setSession(nextSession || null)
      setLoading(false)
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  const signUp = async ({ email, password, displayName }) => {
    if (!supabase) throw new Error('Supabase is not configured yet.')
    setAuthError(null)
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          display_name: displayName.trim(),
        },
      },
    })
    if (error) throw error
    return data
  }

  const signIn = async ({ email, password }) => {
    if (!supabase) throw new Error('Supabase is not configured yet.')
    setAuthError(null)
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })
    if (error) throw error
    return data
  }

  const signOut = async () => {
    if (!supabase) return
    setAuthError(null)
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }

  const changePassword = async (newPassword) => {
    if (!supabase) throw new Error('Supabase is not configured yet.')
    if (!newPassword || newPassword.length < 6) {
      throw new Error('New password must be at least 6 characters.')
    }
    const { error } = await supabase.auth.updateUser({ password: newPassword })
    if (error) throw error
  }

  return {
    session,
    user: session?.user || null,
    loading,
    authError,
    isSupabaseConfigured,
    signUp,
    signIn,
    signOut,
    changePassword,
  }
}
