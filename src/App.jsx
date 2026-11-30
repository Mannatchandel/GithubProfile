
import "./App.css";
import React, { useState } from "react";

const App = () => {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function searchUser(e) {
    e.preventDefault();

    setError("");
    setUser(null);
    
    if (!username.trim()) {
      setError("Please enter a GitHub username");
      return;
    }

    try {
      setLoading(true);

      const url = `https://api.github.com/users/${encodeURIComponent(username)}`;

      const res = await fetch(url);

      if (!res.ok) {
        throw new Error("User not found");
      }

      const data = await res.json();
      setUser(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>GitHub Profile Viewer</h1>

      <form onSubmit={searchUser}>
        <input
          type="search"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      <div className="profile">
        {user && (
          <div className="profile-data">
            <img src={user.avatar_url} alt="GitHub Profile" />

            <h2>{user.login}</h2>
            <h3>{user.name}</h3>

            <p>Followers: {user.followers}</p>
            <p>Following: {user.following}</p>
            <p>Public Repositories: {user.public_repos}</p>

            <a href={user.html_url} target="_blank" rel="noreferrer">
              View GitHub Profile
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
