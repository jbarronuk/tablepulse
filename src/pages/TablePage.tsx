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

    const { data, error, loading } = useDailyCounts(table, filterColumn, filterValue)
    const { filterData, error: filterError } = useFilterData(filterTable)

    let chart
    if (error) chart = <p>Couldn't load {label}</p>
    else if (loading && data.length === 0) chart = <p>Loading...</p>
    else chart = <SimpleBarChart days={data} name={label} />

    { filterTable && (
        filterError
            ? <p>Couldn't load filter options</p>
            : <Filter filterData={filterData} filterTable={filterTable} value={filterValue} onChange={setFilterValue} />
    )}
    //<Filter filterData={filterData} filterTable={filterTable} onChange={setFilterValue} />
        

    return chart
}

export default TablePage