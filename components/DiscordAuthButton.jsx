
'use client'

import { signInWithDiscord, signOut } from '@/app/actions/auth'
import { Button } from '@/components/ui/button'

export function DiscordAuthButton({ user }) {
  if (user) {
    return (
      <div className="flex items-center gap-4">
        <div className="text-sm font-medium text-slate-700">
          hi, {user.user_metadata.full_name || user.email}
        </div>
        <Button 
          onClick={() => signOut()}
          variant="outline"
          size="sm"
          className="border-slate-300 hover:bg-slate-100"
        >
          Sign Out
        </Button>
      </div>
    )
  }

  return (
    <Button 
      onClick={() => signInWithDiscord()}
      className="bg-[#5865F2] hover:bg-[#4752C4] text-white font-medium"
      size="sm"
    >
      Login with Discord
    </Button>
  )
}
