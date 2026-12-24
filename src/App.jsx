import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { useAuth } from './hooks/useAuth'
import { getPendingInviteCode, readInviteCodeFromUrl, savePendingInviteCode } from './utils/invite'
import { PhoneShell } from './components/PhoneShell'
import { AuthView } from './components/AuthView'
import { DemoApp } from './components/DemoApp'
import { RealApp } from './components/RealApp'

export default function App() {
  const { user, loading, signIn, signUp, signOut, changePassword } = useAuth()
  const [demoMode, setDemoMode] = useState(false)
  const [pendingInviteCode, setPendingInviteCode] = useState(() => {
    const fromUrl = readInviteCodeFromUrl()
    if (fromUrl) {
      savePendingInviteCode(fromUrl)
      return fromUrl
    }
    return getPendingInviteCode()
  })

  useEffect(() => {
    const fromUrl = readInviteCodeFromUrl()
    if (fromUrl) {
      savePendingInviteCode(fromUrl)
      setPendingInviteCode(fromUrl)
    }
  }, [])

  if (demoMode) {
    return <DemoApp onExitDemo={() => setDemoMode(false)} />
  }

  if (loading) {
    return (
      <PhoneShell day={1} onOpenDemo={() => {}} showHeaderControls={false}>
        <div className="flex-1 flex flex-col items-center justify-center gap-3 px-6 text-center">
          <Loader2 className="h-7 w-7 text-[#A3FF12] animate-spin" />
          <p className="text-sm font-bold text-[#F4F6F4]">Restoring session…</p>
        </div>
      </PhoneShell>
    )
  }

  if (!user) {
    return (
      <PhoneShell day={1} onOpenDemo={() => {}} showHeaderControls={false}>
        <AuthView
          pendingInviteCode={pendingInviteCode}
          onSignIn={signIn}
          onSignUp={signUp}
          onTryDemo={() => setDemoMode(true)}
        />
      </PhoneShell>
    )
  }

  return <RealApp user={user} onSignOut={signOut} onChangePassword={changePassword} />
}
