import React from 'react';
import './App.css';

function KapiResponse({ message }) {
  if (!message) return null;

  return (
    <div className="kapi-response">
      <div className="chat-bubble">
        <p>{message}</p>
      </div>
    </div>
  );
}

export default KapiResponse;