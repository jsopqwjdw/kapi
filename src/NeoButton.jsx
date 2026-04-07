import React from 'react';
import './App.css'; // Assuming styles are in App.css

function NeoButton({ onClick, children }) {
  return (
    <button className="neo-button" onClick={onClick}>
      {children}
    </button>
  );
}

export default NeoButton;