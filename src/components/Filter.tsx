import type { Row } from "../hooks/useFilterData"

type Props = {
    filterData: Row[],
    filterTable: string,
    value: string,
    onChange: (value: string) => void
}
const Filter = ({filterData, filterTable, value, onChange}: Props) => {

    if (!filterTable) return null;
    if (filterData.length === 0) return <p>No {filterTable} yet</p>

    return (
        <select value={value} name="filter" onChange={e => onChange(e.target.value)}>
            <option value="">All {filterTable}</option>
            { filterData.map(data => (
                <option key={data.id} value={data.id}>{data.display_name}</option>
            )) }
        </select>
    )
}

export default Filter