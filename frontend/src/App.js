import React, { useState, useEffect } from "react";

export default function App() {
  const [url, setUrl] = useState("");
  const [custom, setCustom] = useState("");
  const [list, setList] = useState([]);
  const [error, setError] = useState("");

  const fetchUrls = async () => {
    const res = await fetch("http://localhost:5000/urls");
    const data = await res.json();
    setList(data);
  };

  const create = async () => {
    setError("");
    const res = await fetch("http://localhost:5000/shorten", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        originalUrl: url,
        customCode: custom
      })
    });

    const data = await res.json();

    if (data.error) {
      setError(data.error);
    } else {
      setUrl("");
      setCustom("");
      fetchUrls();
    }
  };

  const remove = async (id) => {
    await fetch(`http://localhost:5000/urls/${id}`, {
      method: "DELETE"
    });
    fetchUrls();
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>🔗 URL Shortener</h2>

        <input
          placeholder="Enter long URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Custom short code (optional)"
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          style={styles.input}
        />

        <button onClick={create} style={styles.button}>
          Shorten
        </button>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <ul style={styles.list}>
          {list.map((i) => (
            <li key={i._id} style={styles.item}>
              <a
                href={`http://localhost:5000/${i.shortCode}`}
                target="_blank"
                rel="noreferrer"
              >
                {i.shortCode}
              </a>
              <span> ({i.clicks} clicks)</span>
              <button onClick={() => remove(i._id)}>❌</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "#f4f6f8"
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    width: "400px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px"
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    cursor: "pointer"
  },
  list: {
    marginTop: "20px"
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px"
  }
};