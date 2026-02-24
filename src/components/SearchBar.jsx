function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search facility..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{ padding: "8px", marginBottom: "20px", width: "300px" }}
    />
  );
}

export default SearchBar;