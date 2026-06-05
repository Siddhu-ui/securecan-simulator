import React from 'react';

const healthItems = [
  { label: 'Vehicle Health Score', value: '98%', emoji: '🚗', color: 'green', percent: 98 },
  { label: 'Engine Health', value: '95%', emoji: '⚙️', color: 'green', percent: 95 },
  { label: 'Battery Health', value: '72%', emoji: '🔋', color: 'yellow', percent: 72 },
  { label: 'Brake Status', value: 'Optimal', emoji: '🛑', color: 'green', percent: 100 },
  { label: 'Sensor Status', value: '14/15 Online', emoji: '📡', color: 'yellow', percent: 93 },
  { label: 'ECU Status', value: 'All Verified', emoji: '✅', color: 'green', percent: 100 },
  { label: 'Next Service', value: '2,400 km', emoji: '🔧', color: 'blue', percent: 76 },
  { label: 'Tire Pressure', value: '34 PSI', emoji: '🛞', color: 'green', percent: 85 },
];

const attacks = [
  { name: 'Unauthorized Access', emoji: '🔓' },
  { name: 'Replay Attack', emoji: '🔄' },
  { name: 'CAN Injection', emoji: '💉' },
  { name: 'ECU Flash Attempt', emoji: '💾' },
  { name: 'OBD Bypass', emoji: '🔌' },
  { name: 'Physical Tampering', emoji: '🔧' },
];

export default function BottomPanel({
  bottomTab,
  setBottomTab,
  eventLog,
  currentScene,
  scenePhase,
  onTriggerAttack,
  activeAttack,
}) {
  return (
    <div className="bottom-panel">
      <div className="bottom-panel-tabs">
        <button
          className={`bottom-tab ${bottomTab === 'health' ? 'active' : ''}`}
          onClick={() => setBottomTab('health')}
        >
          🏥 Health Center
        </button>
        <button
          className={`bottom-tab ${bottomTab === 'attacks' ? 'active' : ''}`}
          onClick={() => setBottomTab('attacks')}
        >
          ⚔️ Attack Center
        </button>
        <button
          className={`bottom-tab ${bottomTab === 'log' ? 'active' : ''}`}
          onClick={() => setBottomTab('log')}
        >
          📋 Event Log
        </button>
      </div>

      {bottomTab === 'health' && (
        <div className="health-center">
          {healthItems.map((item) => (
            <div className="health-item" key={item.label}>
              <div className="health-item-header">
                <span className="health-item-label">{item.label}</span>
                <span>{item.emoji}</span>
              </div>
              <div className={`health-item-value ${item.color}`}>{item.value}</div>
              <div className="progress-bar">
                <div
                  className={`progress-fill ${item.color}`}
                  style={{ width: `${item.percent}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {bottomTab === 'attacks' && (
        <div className="attack-center">
          <div className="attack-grid">
            {attacks.map((atk) => (
              <button
                key={atk.name}
                className={`attack-btn ${activeAttack === atk.name ? 'active' : ''}`}
                onClick={() => onTriggerAttack(atk.name)}
                disabled={!!activeAttack}
              >
                <span className="attack-btn-icon">{atk.emoji}</span>
                <span className="attack-btn-label">{atk.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {bottomTab === 'log' && (
        <div className="event-log">
          {eventLog.length === 0 ? (
            <div style={{ color: '#555', fontStyle: 'italic', textAlign: 'center', padding: '2rem' }}>
              No events recorded yet
            </div>
          ) : (
            eventLog.map((entry) => (
              <div key={entry.id} className={`log-entry ${entry.type}`}>
                <span className="log-timestamp">[{entry.timestamp}]</span>
                <span>
                  {entry.type === 'threat'
                    ? '🔴'
                    : entry.type === 'secure'
                    ? '🟢'
                    : entry.type === 'warning'
                    ? '🟡'
                    : '🔵'}{' '}
                  {entry.message}
                </span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
