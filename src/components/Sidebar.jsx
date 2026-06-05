import React from 'react';

export default function Sidebar({ activeScenario, setActiveScenario, scenarios, currentStep }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-title">Select Scenario</div>
      <nav className="scenario-list">
        {scenarios.map((sc) => {
          const isActive = activeScenario === sc.id;
          return (
            <button
              key={sc.id}
              className={`scenario-btn ${isActive ? 'active' : ''}`}
              onClick={() => setActiveScenario(sc.id)}
            >
              <span className="scenario-btn-icon">{sc.icon}</span>
              <span className="scenario-btn-label">{sc.name}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
