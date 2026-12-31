"use client"

import { SessionProvider as NextAuthSessionProvider } from "next-auth/react"
import { createContext, useContext, type ReactNode } from "react"

const SignInAvailability = createContext(false)

export function useSignInAvailable() {
  return useContext(SignInAvailability)
}

interface SessionProviderProps {
  children: ReactNode
  signInAvailable: boolean
}

export function SessionProvider({ children, signInAvailable }: SessionProviderProps) {
  return (
    <SignInAvailability.Provider value={signInAvailable}>
      <NextAuthSessionProvider session={signInAvailable ? undefined : null}>{children}</NextAuthSessionProvider>
    </SignInAvailability.Provider>
  )
}
