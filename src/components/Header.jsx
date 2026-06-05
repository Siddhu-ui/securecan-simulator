import React from 'react';

export default function Header({
  presentationMode,
  onTogglePresentation,
  simulationState,
  threatsBlocked,
}) {
  const isActive = simulationState === 'running' || simulationState === 'paused';
  const hasThreats = threatsBlocked > 0;
  const dotIsRed = simulationState === 'running' && hasThreats;

  const statusText =
    simulationState === 'running'
      ? 'Simulation Active'
      : simulationState === 'paused'
      ? 'Simulation Paused'
      : simulationState === 'finished'
      ? 'Simulation Complete'
      : 'System Online';

  return (
    <header className="header">
      {/* ---- Brand / Logo ---- */}
      <div className="header-brand">
        <div className="header-logo">SC</div>
        <div>
          <div className="header-title">
            Secure<span>CAN</span>
          </div>
          <div className="header-subtitle">VEHICLE CYBERSECURITY SIMULATOR</div>
        </div>
      </div>

      {/* ---- Controls ---- */}
      <div className="header-controls">
        {/* Status indicator */}
        <div className="header-status">
          <span
            className={`status-dot${dotIsRed ? ' red' : ''}${
              isActive ? ' pulse' : ''
            }`}
          />
          <span>{statusText}</span>
        </div>

        {/* Threats blocked counter */}
        {hasThreats && (
          <div className="threat-counter">
            🛡️ <strong>{threatsBlocked}</strong> Threat{threatsBlocked !== 1 ? 's' : ''} Blocked
          </div>
        )}

        {/* Presentation‑mode toggle */}
        <div className="toggle-container">
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={presentationMode}
              onChange={onTogglePresentation}
            />
            <span className="slider" />
          </label>
          <span className="toggle-label">
            {presentationMode ? '🎬 Presentation' : '⚙️ Standard'}
          </span>
        </div>
      </div>
    </header>
  );
}
