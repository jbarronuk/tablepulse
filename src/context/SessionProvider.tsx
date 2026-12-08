import { useEffect, useState, type ReactNode } from "react";
import { SessionContext } from "./sessionContext";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

function SessionProvider({ children }: { children: ReactNode}) {
    const [session, setSession] = useState<Session | null>(null)
    const [loading, setLoading] = useState(true)
    
    useEffect(() => {
        supabase.auth.getSession()
            .then(({ data }) => setSession(data.session))
            .finally(() => setLoading(false))

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session)
        })

        return () => subscription.unsubscribe()
    }, [])

    async function signIn(email: string, password: string) {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        return error
    }

    async function signOut() {
        const { error } = await supabase.auth.signOut()
        return error
    }

    return (
        <SessionContext.Provider value={{ session, loading, signIn, signOut }}>
            { children }
        </SessionContext.Provider>
    )    
}

export default SessionProvider