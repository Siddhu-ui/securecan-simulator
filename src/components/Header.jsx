import React from 'react';

export default function Header({
  presentationMode,
  onTogglePresentation,
  activeTab,
  setActiveTab
}) {
  return (
    <header className="header">
      <div className="header-brand">
        <div className="header-logo">SC</div>
        <div>
          <h1 className="header-title">Secure<span>CAN</span></h1>
          <div className="header-subtitle">Digital Twin Experience</div>
        </div>
      </div>

      <div className="header-tabs">
        <button
          className={`header-tab ${activeTab === 'twin' ? 'active' : ''}`}
          onClick={() => setActiveTab('twin')}
        >
          🛡️ Digital Twin
        </button>
        <button
          className={`header-tab ${activeTab === 'health' ? 'active' : ''}`}
          onClick={() => setActiveTab('health')}
        >
          🏥 Health Center
        </button>
      </div>

      <div className="header-controls">
        <div className="toggle-container" onClick={onTogglePresentation}>
          <span className="toggle-label">Presentation Mode</span>
          <div className={`toggle-switch ${presentationMode ? 'active' : ''}`}></div>
        </div>
      </div>
    </header>
  );
}
