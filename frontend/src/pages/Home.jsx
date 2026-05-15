import { Link, useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Home Page</h1>

      {!user ? (
        <div>
          <Link to="/login">
            <button>Login</button>
          </Link>

          <br />
          <br />

          <Link to="/signup">
            <button>Signup</button>
          </Link>
        </div>
      ) : (
        <div>
          <h3>Welcome {user.name}</h3>

          <p>Role: {user.role}</p>

          <button onClick={handleLogout}>Logout</button>

          <br />
          <br />

          {user.role === "admin" && (
            <button onClick={() => navigate("/admin")}>
              Go To Admin Dashboard
            </button>
          )}

          {user.role === "exhibitor" && (
            <button onClick={() => navigate("/exhibitor")}>
              Go To Exhibitor Dashboard
            </button>
          )}

          {user.role === "attendee" && (
            <button onClick={() => navigate("/attendee")}>
              Go To Attendee Dashboard
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default Home;