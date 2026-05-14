import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();

        // Display first 5 users only
        setUsers(data.slice(0, 5));
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Loading message
  if (loading) {
    return (
      <div style={styles.center}>
        <h2 style={styles.loading}>Loading users...</h2>
      </div>
    );
  }

  // Error message
  if (error) {
    return (
      <div style={styles.center}>
        <h2 style={styles.error}>Failed to fetch users.</h2>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>SIMPLE USER DIRECTORY</h1>

      {/* Vertical Layout */}
      <div style={styles.cardContainer}>
        {users.map((user) => (
          <div key={user.id} style={styles.card}>
            <h2 style={styles.name}>{user.name}</h2>

            <p style={styles.text}>
              <span style={styles.label}>Email:</span> {user.email}
            </p>

            <p style={styles.text}>
              <span style={styles.label}>Company:</span>{" "}
              {user.company.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to bottom right, #fbcfe8, #bfdbfe)",
    padding: "40px",
    fontFamily: "'Segoe UI', sans-serif",
  },

  title: {
    textAlign: "center",
    color: "#354bd9",
    marginBottom: "35px",
    fontSize: "40px",
    fontWeight: "bold",
    letterSpacing: "2px",
  },

  // Pababa / vertical cards
  cardContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    maxWidth: "700px",
    margin: "0 auto",
  },

  card: {
    backgroundColor: "#ffffff",
    padding: "25px",
    borderRadius: "18px",

    // Changed outline style
    border: "3px solid #ec4899",

    // Blue + pink shadow
    boxShadow: "0 6px 15px rgba(59,130,246,0.25)",

    transition: "0.3s ease",
  },

  name: {
    color: "#2563eb",
    marginBottom: "15px",
    fontSize: "24px",
  },

  text: {
    fontSize: "16px",
    color: "#374151",
    marginBottom: "10px",
  },

  label: {
    fontWeight: "bold",
    color: "#db2777",
  },

  center: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to bottom right, #fbcfe8, #bfdbfe)",
    fontFamily: "'Segoe UI', sans-serif",
  },

  loading: {
    color: "#2563eb",
    fontSize: "30px",
  },

  error: {
    color: "#db2777",
    fontSize: "30px",
  },
};

export default App;