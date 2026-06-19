import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <div className="logo">TaskFlow</div>
      <nav className="nav">
        <Link to="/login" className="nav-link">Login</Link>
        <Link to="/register" className="nav-link">Create an Account</Link>
      </nav>
    </header>
  );
}

export default Header;
