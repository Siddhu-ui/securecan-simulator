import React from 'react';

export default function WelcomeScreen({ onStart }) {
  return (
    <div className="welcome-screen">
      {/* Floating shield emoji */}
      <div className="welcome-shield">🛡️</div>

      {/* Title with gradient CAN */}
      <h1 className="welcome-title">
        Secure<span>CAN</span>
      </h1>

      {/* Description */}
      <p className="welcome-desc">
        Interactive Vehicle Cybersecurity Simulator
      </p>
      <p className="welcome-desc" style={{ opacity: 0.75, maxWidth: 540 }}>
        Experience how SecureCAN protects vehicles from cyber threats, detects
        anomalies, and ensures data privacy — all in real time.
      </p>

      {/* Start button */}
      <button className="start-btn" onClick={onStart}>
        Start Simulation <span>→</span>
      </button>

      {/* Feature tags */}
      <div
        style={{
          display: 'flex',
          gap: '12px',
          marginTop: '28px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        {['🔒 Cyber Defense', '🔍 Anomaly Detection', '🔐 Privacy First'].map(
          (tag) => (
            <span
              key={tag}
              style={{
                padding: '6px 16px',
                borderRadius: '999px',
                fontSize: '0.8rem',
                background: 'rgba(0, 255, 136, 0.08)',
                border: '1px solid rgba(0, 255, 136, 0.18)',
                color: 'rgba(255, 255, 255, 0.7)',
                letterSpacing: '0.03em',
              }}
            >
              {tag}
            </span>
          ),
        )}
      </div>
    </div>
  );
}
