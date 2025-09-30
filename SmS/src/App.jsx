import { useEffect, useState } from "react";
import axios from "axios";
import config from "./config";
import SignIn from "./SignIn";

const api = axios.create({
  baseURL: config.apiBaseUrl,
  headers: { "Content-Type": "application/json" },
});

function App() {
  const [vehicles, setVehicles] = useState([]);
  const [newVehicle, setNewVehicle] = useState({
    brand: "",
    model: "",
    year: "",
    color: "",
  });
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    if (user) fetchVehicles();
  }, [user]);

  const fetchVehicles = async () => {
    try {
      const response = await api.get("/vehicles");
      setVehicles(response.data);
    } catch (error) {
      console.error("Fetch error:", error.message);
    }
  };

  const addVehicle = async () => {
    if (!newVehicle.brand || !newVehicle.model) {
      alert("Brand and Model are required!");
      return;
    }
    try {
      await api.post("/vehicles", newVehicle);
      setNewVehicle({ brand: "", model: "", year: "", color: "" });
      fetchVehicles();
    } catch (error) {
      console.error("Add error:", error.message);
    }
  };

  const updateVehicle = async () => {
    if (!editingVehicle.brand || !editingVehicle.model) {
      alert("Brand and Model are required!");
      return;
    }
    try {
      await api.put(`/vehicles/${editingVehicle.id}`, editingVehicle);
      setEditingVehicle(null);
      fetchVehicles();
    } catch (error) {
      console.error("Update error:", error.message);
    }
  };

  const deleteVehicle = async (id) => {
    if (!window.confirm("Are you sure you want to delete this vehicle?")) return;
    try {
      await api.delete(`/vehicles/${id}`);
      fetchVehicles();
    } catch (error) {
      console.error("Delete error:", error.message);
    }
  };

  const handleLogin = (userInfo) => {
    setUser(userInfo);
    localStorage.setItem("user", JSON.stringify(userInfo));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  if (!user) return <SignIn onLogin={handleLogin} />;

  return (
    <div
      className="App"
      style={{
        maxWidth: "700px",
        margin: "0 auto",
        padding: "30px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      {/* User Info */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "30px",
          padding: "10px 20px",
          backgroundColor: "#f5f5f5",
          borderRadius: "10px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        }}
      >
        <img
          src={user.picture}
          alt="profile"
          style={{ width: "60px", borderRadius: "50%", marginRight: "15px" }}
        />
        <span style={{ fontSize: "18px", fontWeight: "600" }}>
          Welcome, {user.name}
        </span>
        <button
          onClick={handleLogout}
          style={{
            marginLeft: "auto",
            padding: "8px 15px",
            backgroundColor: "#ff4d4f",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Sign Out
        </button>
      </div>

      {/* Add Vehicle Form */}
      <div
        className="form"
        style={{
          marginBottom: "30px",
          padding: "20px",
          backgroundColor: "#fafafa",
          borderRadius: "10px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ marginBottom: "15px" }}>Add Vehicle</h2>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input
            type="text"
            placeholder="Brand"
            value={newVehicle.brand}
            onChange={(e) => setNewVehicle({ ...newVehicle, brand: e.target.value })}
          />
          <input
            type="text"
            placeholder="Model"
            value={newVehicle.model}
            onChange={(e) => setNewVehicle({ ...newVehicle, model: e.target.value })}
          />
          <input
            type="number"
            placeholder="Year"
            value={newVehicle.year}
            onChange={(e) => setNewVehicle({ ...newVehicle, year: e.target.value })}
          />
          <input
            type="text"
            placeholder="Color"
            value={newVehicle.color}
            onChange={(e) => setNewVehicle({ ...newVehicle, color: e.target.value })}
          />
          <button
            onClick={addVehicle}
            style={{
              padding: "8px 15px",
              backgroundColor: "#1890ff",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Add
          </button>
        </div>
      </div>

      {/* Edit Vehicle Form */}
      {editingVehicle && (
        <div
          className="form edit-form"
          style={{
            marginBottom: "30px",
            padding: "20px",
            backgroundColor: "#fff7e6",
            borderRadius: "10px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ marginBottom: "15px" }}>Edit Vehicle</h2>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <input
              type="text"
              value={editingVehicle.brand}
              onChange={(e) =>
                setEditingVehicle({ ...editingVehicle, brand: e.target.value })
              }
            />
            <input
              type="text"
              value={editingVehicle.model}
              onChange={(e) =>
                setEditingVehicle({ ...editingVehicle, model: e.target.value })
              }
            />
            <input
              type="number"
              value={editingVehicle.year}
              onChange={(e) =>
                setEditingVehicle({ ...editingVehicle, year: e.target.value })
              }
            />
            <input
              type="text"
              value={editingVehicle.color}
              onChange={(e) =>
                setEditingVehicle({ ...editingVehicle, color: e.target.value })
              }
            />
            <button
              onClick={updateVehicle}
              style={{
                padding: "8px 15px",
                backgroundColor: "#52c41a",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Update
            </button>
            <button
              onClick={() => setEditingVehicle(null)}
              style={{
                padding: "8px 15px",
                backgroundColor: "#d9d9d9",
                color: "#000",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Vehicle List */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {vehicles.map((vehicle) => (
          <li
            key={vehicle.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "12px 20px",
              marginBottom: "10px",
              backgroundColor: "#f0f2f5",
              borderRadius: "8px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            }}
          >
            <span style={{ fontWeight: "500" }}>
              {vehicle.brand} {vehicle.model} ({vehicle.year}) - {vehicle.color}
            </span>
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() => setEditingVehicle(vehicle)}
                style={{
                  padding: "6px 12px",
                  backgroundColor: "#faad14",
                  color: "#fff",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Edit
              </button>
              <button
                onClick={() => deleteVehicle(vehicle.id)}
                style={{
                  padding: "6px 12px",
                  backgroundColor: "#ff4d4f",
                  color: "#fff",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
