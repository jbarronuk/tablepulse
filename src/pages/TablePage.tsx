import { useState } from "react"
import SimpleBarChart from "../components/BarChart"
import { useDailyCounts } from "../hooks/useDailyCounts"
import { useFilterData } from "../hooks/useFilterData"
import Filter from "../components/Filter"
import ErrorMessage from "../components/ErrorMessage"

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
    if (error) chart = <ErrorMessage message={'Couldn\'t load ${label}'} />
    else if (loading && data.length === 0) chart = <p>Loading...</p>
    else chart = <SimpleBarChart days={data} name={label} />

    return <>
        { filterTable && (
            filterError
                ? <ErrorMessage message={'Couldn\'t load filter options'} />
                : <Filter filterData={filterData} filterTable={filterTable} value={filterValue} onChange={setFilterValue} />
        )}
        <div className="chart-area">{chart}</div>
    </>
}

export default TablePage