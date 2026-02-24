import { useState } from "react";
import { facilities } from "./data";
import SearchBar from "./components/SearchBar";
import FacilityCard from "./components/FacilityCard";
import FilterDropdown from "./components/FilterDropdown";

function App() {
  const [search, setSearch] = useState("");
const [filter, setFilter] = useState("All");
const gridStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: "20px",
};
const filteredFacilities = facilities.filter((facility) => {
  const matchesSearch = facility.name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesFilter =
    filter === "All" || facility.type === filter;

  return matchesSearch && matchesFilter;
});
 

return (
  <div style={containerStyle}>
    <h1>Health Facility Finder</h1>

    <div style={{ marginBottom: "20px" }}>
      <SearchBar search={search} setSearch={setSearch} />
      <FilterDropdown filter={filter} setFilter={setFilter} />
    </div>

    {filteredFacilities.length === 0 && (
      <p>No facilities found.</p>
    )}

    <div style={gridStyle}>
      {filteredFacilities.map((facility) => (
        <FacilityCard key={facility.id} facility={facility} />
      ))}
    </div>
  </div>
);
}
const containerStyle = {
  padding: "40px",
  fontFamily: "Arial, sans-serif",
};
export default App;