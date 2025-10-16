import React, { useState, useEffect } from "react";
import "./App.css"; 

function App() {
  
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  
  useEffect(() => {
    document.body.className = theme; 
    localStorage.setItem("theme", theme); 
  }, [theme]);

  
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="App">
      <h1>{theme === "light" ? "Light Mode" : "Dark Mode"}</h1>
      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  );
}

export default App;
