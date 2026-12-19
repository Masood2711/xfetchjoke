import React, { useState } from "react";

function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchJoke = async () => {
    setLoading(true);
    setError(false);
    setJoke(null);

    try {
      const response = await fetch(
        "https://official-joke-api.appspot.com/random_joke"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch joke");
      }

      const data = await response.json();

      if (!data.setup || !data.punchline) {
        throw new Error("Invalid joke response");
      }

      setJoke(data);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="joke-card">
        <h1>Random Joke</h1>

        <p className="description">
          Click the button to fetch a fresh one.
        </p>

        <button onClick={fetchJoke} disabled={loading}>
          {loading ? "Fetching..." : "Fetch joke"}
        </button>

        {error && (
          <div className="error-section">
            <p>Could not fetch a joke. Try again.</p>
            <button onClick={fetchJoke} disabled={loading}>
              Try again
            </button>
          </div>
        )}

        {!joke && !error && !loading && (
          <p className="empty-message">No joke yet.</p>
        )}

        {joke && (
          <div className="joke-content">
            <p>{joke.setup}</p>
            <p>{joke.punchline}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;