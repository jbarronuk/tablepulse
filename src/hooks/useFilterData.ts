import { useEffect, useState } from "react"
import { supabase } from '../lib/supabase'

const toMessage = (err: unknown) =>
    err instanceof Error ? err.message : String(err)

type Row = { id: string; display_name: string }

export function useFilterData(filterTable: string) {
    
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const [filterData, setFilterData] = useState<Row[]>([])

    useEffect(() => {
        if (!filterTable) {
            setFilterData([])
            return
        }

        let cancelled = false
        
        const load = async () => {
            setLoading(true)
            setError(null)

            try {
                const { data: rows, error } = await supabase
                    .from(filterTable)
                    .select('id, display_name');

                if (error) throw error

                if (!cancelled) setFilterData(rows)

            } catch (err) {
                console.error('useFilterData:', err)
                if (!cancelled) setError(toMessage(err))
            } finally {
                if (!cancelled) setLoading(false)
            }
        }
        load()
        return () => { cancelled = true }
    }, [filterTable])

    return { filterData, error, loading }
}