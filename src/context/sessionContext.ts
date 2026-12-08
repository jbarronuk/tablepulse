import type { AuthError, Session } from "@supabase/supabase-js"
import { createContext } from "react"

export type SessionContextValue = {
    session: Session | null
    loading: boolean
    signIn: (email: string, password: string) => Promise<AuthError | null>
    signOut: () => Promise<AuthError | null>
}

export const SessionContext = createContext<SessionContextValue | null>(null)