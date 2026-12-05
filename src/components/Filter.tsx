
type DBStructure = {
    id: string
    display_name: string
}
type Props = {
    filterData: DBStructure[],
    currentFilter: string,
    onChange: (value: string) => void
}
const Filter = ({filterData, currentFilter, onChange}: Props) => {

    if (filterData.length === 0) return <p>No users yet</p>

    return (
        <select name="filter" onChange={(e) => {onChange(e.target.value)}}>
            <option value="">All users</option>
            { filterData.map(data => (
                <option key={data.id} value={data.id}>{data.display_name}</option>
            )) }
        </select>
    )
}

export default Filter