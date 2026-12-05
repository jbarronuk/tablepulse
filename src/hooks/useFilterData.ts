import { useEffect, useState } from "react"
import { supabase } from '../lib/supabase'

export function useFilterData(filterTable: string) {
    
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)
    const [filterData, setFilterData] = useState<Array[]>([])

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
                const { data: filterData, error } = await supabase
                    .from(filterTable)
                    .select('id, display_name');

                setFilterData(filterData)

            } catch (err) {
                console.error('useDailyCounts:', err)
                if (!cancelled) setError(toMessage(err))
            } finally {
                if (!cancelled) setLoading(false)
            }
        }
        load()
        return () => { console.log("error") }
    }, [])

    return { filterData, error }
}