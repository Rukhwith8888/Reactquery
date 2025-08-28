import React from "react";
import Posts from "./components/Posts";

function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <h1> React Query Example</h1>
      <p>Fetching and Caching API posts using React Query</p>
      <Posts />
    </div>
  );
}

export default App;
