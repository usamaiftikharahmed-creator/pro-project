import { useNavigate } from "react-router-dom";

function ExhibitorDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Exhibitor Dashboard</h1>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default ExhibitorDashboard;