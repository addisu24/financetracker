// App.js
import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

function App() {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check localStorage for existing user session when app loads
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        console.log("App - Restored user from localStorage:", parsedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error("App - Error parsing stored user:", error);
        localStorage.removeItem("user");
      }
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
      }}>
        Loading...
      </div>
    );
  }

  console.log("App - Current user state:", user);

  return (
    <div>
      {user ? (
        <Dashboard user={user} setUser={setUser} />
      ) : showLogin ? (
        <Login setUser={setUser} setShowLogin={setShowLogin} />
      ) : (
        <Register setUser={setUser} setShowLogin={setShowLogin} />
      )}
    </div>
  );
}

export default App;