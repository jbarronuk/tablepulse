import { useState } from "react"
import SimpleBarChart from "../components/BarChart"
import { useDailyCounts } from "../hooks/useDailyCounts"
import { useFilterData } from "../hooks/useFilterData"
import Filter from "../components/Filter"

type Props = {
    table: string
    label: string
    filterTable: string
    filterColumn: string
}

function TablePage({ table, label, filterTable, filterColumn }: Props) {
    const [filterValue, setFilterValue] = useState<string>('')

    const { data, error } = useDailyCounts(table, 30, filterColumn, filterValue)
    const { filterData, error: userError } = useFilterData(filterTable)

    if (error) return <p>Couldn't load {label}</p>
    return <>
        <Filter filterData={filterData} currentFilter={filterValue} onChange={setFilterValue} />
        <SimpleBarChart days={data} name={label} />
    </>
}

export default TablePage