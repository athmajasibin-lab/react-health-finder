function FacilityCard({ facility }) {
  return (
    <div style={cardStyle}>
      <h3>{facility.name}</h3>
      <p><strong>Type:</strong> {facility.type}</p>
      <p><strong>Location:</strong> {facility.location}</p>
    </div>
  );
}


const cardStyle = {
  border: "1px solid #e0e0e0",
  padding: "20px",
  borderRadius: "12px",
  width: "250px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
  backgroundColor: "#fff",
};
export default FacilityCard;