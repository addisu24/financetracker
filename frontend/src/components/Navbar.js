import React from 'react';

const Navbar = ({ username, logout }) => {
  return (
    <nav className="navbar">
      <h2>Finance Tracker</h2>
      <div>
        <span>{username}</span>
        <button onClick={logout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;