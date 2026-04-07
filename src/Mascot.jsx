import React, { useState } from 'react';
import './App.css'; // Assuming styles are in App.css

function Mascot({ bloatLevel }) {
  const [isWaving, setIsWaving] = useState(true);

  const handleVideoEnd = () => {
    setIsWaving(false);
  };

return (
    <div className="mascot-container" style={{ transform: `scale(${bloatLevel})`, transition: 'transform 0.5s ease' }}>
        <div className="mascot-bg-glow"></div>
        {isWaving ? (
            <video
                src="/KapiVid.mp4"
                autoPlay
                muted
                playsInline
                onEnded={handleVideoEnd}
                className="mascot-media"
                style={{ mixBlendMode: 'multiply' }}
            />
        ) : (
            <img src="/KapiOpen.png" alt="Kapi the Capybara mascot with a friendly, welcoming expression standing against a glowing background with decorative sparkles" className="mascot-media" />
        )}
        <div className="sparkle s1">✦</div>
        <div className="sparkle s2">✦</div>
    </div>
);
}

export default Mascot;