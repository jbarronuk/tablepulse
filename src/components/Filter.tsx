
type DBStructure = {
    id: string
    display_name: string
}
type Props = {
    filterData: DBStructure[],
    filterTable: string,
    onChange: (value: string) => void
}
const Filter = ({filterData, filterTable, onChange}: Props) => {

    if (!filterTable) return;
    if (filterTable && filterData.length === 0) return <p>No {filterTable} yet</p>

    return (
        <select name="filter" onChange={(e) => {onChange(e.target.value)}}>
            <option value="">All {filterTable}</option>
            { filterData.map(data => (
                <option key={data.id} value={data.id}>{data.display_name}</option>
            )) }
        </select>
    )
}

export default Filter