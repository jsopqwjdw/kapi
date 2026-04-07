import React, { useState } from 'react';
import './App.css';
import Mascot from './Mascot';
import NeoButton from './NeoButton';
import KapiResponse from './KapiResponse';

function App() {
  const [rant, setRant] = useState("");
  const [bloat, setBloat] = useState(1);
  const [kapiMessage, setKapiMessage] = useState("I'm Kapi. I'm here to listen.");
  const [history, setHistory] = useState([]);

  const handleReleaseRant = () => {
    if (rant.trim()) {
      fetch('/api/rants', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ rant, history }),
      })
      .then(response => response.json())
      .then(data => {
        console.log('Kapi says:', data.support);
        setKapiMessage(data.support);
        setHistory(prevHistory => [
          ...prevHistory,
          { role: "user", parts: [{ text: rant }] },
          { role: "model", parts: [{ text: data.support }] }
        ]);
      })
      .catch(error => {
        console.error('Error sending rant:', error);
        setKapiMessage("Sorry, I'm resting right now.");
      });

      setBloat(prevBloat => prevBloat + 0.2);
      setRant("");
    }
  };

  const handleClear = () => {
    setBloat(1);
    setKapiMessage("I'm Kapi. I'm here to listen.");
    setHistory([]);
  };

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-card">
        
        <Mascot bloatLevel={bloat} />

        <KapiResponse message={kapiMessage} />

        <div className="input-section">
          <textarea 
            placeholder="Rant anything to Kapi..."
            value={rant}
            onChange={(e) => setRant(e.target.value)}
            rows="3"
          />
        </div>

        <div className="button-group">
          <NeoButton onClick={handleReleaseRant}>Release Rant</NeoButton>
          <NeoButton onClick={handleClear}>Clear My Space</NeoButton>
        </div>
        
      </div>
    </div>
  );
}

export default App;