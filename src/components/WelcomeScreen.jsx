import React from 'react';

export default function WelcomeScreen({ onStart }) {
  return (
    <div className="welcome-overlay">
      <div className="welcome-shield">🛡️</div>
      <h2 className="welcome-title">Secure<span>CAN</span> Digital Twin</h2>
      <p className="welcome-desc">
        Experience a fully interactive, presenter-controlled product simulation.
        Learn how SecureCAN protects vehicle architectures, verifies ECU integrity, 
        and prevents physical OBD/CAN hardware tampering in real-time.
      </p>
      <button className="start-btn" onClick={onStart}>
        Start Presentation →
      </button>
    </div>
  );
}
