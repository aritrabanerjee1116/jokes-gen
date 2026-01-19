import React, { useEffect, useState } from "react";
import { getRandomJoke } from "../api/api";

const Home = () => {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchJoke = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await getRandomJoke();
      setJoke(res.data);
    } catch (err) {
      setError("Failed to fetch joke. Try again!");
      setJoke(null);
    } finally {
      setLoading(false);
    }
  };

 
  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="container">
      <div className="jokeBox">
        <h1>Random Joke Generator 😂</h1>

        {loading && <p className="loadingText">Loading joke...</p>}

        {error && <p className="errorText">{error}</p>}

        {!loading && !error && joke && (
          <div className="jokeContent">
            <h3>{joke.setup}</h3>
            <p>{joke.punchline}</p>
          </div>
        )}

        <button onClick={fetchJoke} disabled={loading}>
          {loading ? "Fetching..." : "Get New Joke"}
        </button>
      </div>
    </div>
  );
};

export default Home;
