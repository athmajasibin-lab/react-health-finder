function FilterDropdown({ filter, setFilter }) {
  return (
    <select
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
      style={{ padding: "8px", marginLeft: "10px" }}
    >
      <option value="All">All</option>
      <option value="Hospital">Hospital</option>
      <option value="Clinic">Clinic</option>
      <option value="Lab">Lab</option>
    </select>
  );
}

export default FilterDropdown;