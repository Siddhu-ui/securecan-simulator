import React from 'react';

function StatCard({ label, value, colorClass, icon, subtitle }) {
  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">{label}</span>
        {icon && <span className="card-icon">{icon}</span>}
      </div>
      <div className={`card-value ${colorClass || ''}`}>{value}</div>
      {subtitle && <div className="card-subtitle">{subtitle}</div>}
    </div>
  );
}

function NetworkViz({ nodes, children }) {
  return (
    <div className="network-viz">
      {nodes.map((node, i) => (
        <React.Fragment key={i}>
          {i > 0 && (
            <div className={`connection-line ${node.connectionClass || ''}`}>
              {node.packets &&
                node.packets.map((p, pi) => (
                  <div
                    className={`packet ${p.className || ''}`}
                    key={pi}
                    style={p.style}
                  />
                ))}
            </div>
          )}
          <div className={`node-icon ${node.className || ''}`}>{node.icon}</div>
        </React.Fragment>
      ))}
      {children}
    </div>
  );
}

function renderScene1Left(key) {
  return (
    <div className="scene-content" key={key}>
      <div className="stats-row">
        <StatCard label="Speed" value="72 km/h" colorClass="blue" icon="🏎️" />
        <StatCard label="RPM" value="2,400" colorClass="blue" icon="⚙️" />
      </div>
      <div className="alert-banner info">
        ℹ️ Limited visibility into vehicle systems
      </div>
    </div>
  );
}

function renderScene1Right(key) {
  return (
    <div className="scene-content" key={key}>
      <div className="stats-row">
        <StatCard label="Speed" value="72 km/h" colorClass="blue" icon="🏎️" />
        <StatCard label="RPM" value="2,400" colorClass="blue" icon="⚙️" />
        <StatCard
          label="Vehicle Health"
          value="98%"
          colorClass="green"
          icon="💚"
        />
      </div>
      <div className="stats-row two-col">
        <StatCard
          label="ECU Network Status"
          value="Verified"
          colorClass="green"
          icon="✅"
        />
        <StatCard
          label="Security Status"
          value="No Threats"
          colorClass="green"
          icon="🛡️"
        />
      </div>
      <div className="alert-banner secure">🟢 Full system telemetry active</div>
    </div>
  );
}

function renderScene2Left(key, scenePhase) {
  return (
    <div className="scene-content" key={key}>
      <NetworkViz
        nodes={[
          { icon: '🦹', className: 'attacker' },
          {
            icon: '🚗',
            className: 'vehicle',
            connectionClass: 'threat',
            packets: [{ className: 'threat' }],
          },
        ]}
      />
      {(scenePhase === 'action' || scenePhase === 'result') && (
        <div className="alert-banner threat" key={`alert-${key}`}>
          ⚠️ Access Granted — No warning generated
        </div>
      )}
    </div>
  );
}

function renderScene2Right(key, scenePhase) {
  return (
    <div className="scene-content" key={key}>
      <NetworkViz
        nodes={[
          { icon: '🦹', className: 'attacker' },
          {
            icon: '🛡️',
            className: 'securecan',
            connectionClass: 'blocked',
          },
          {
            icon: '🚗',
            className: 'vehicle',
            connectionClass: 'active',
          },
        ]}
      />
      {(scenePhase === 'action' || scenePhase === 'result') && (
        <div className="alert-banner secure" key={`alert-${key}`}>
          🛡️ Unauthorized Device Blocked
        </div>
      )}
      {scenePhase === 'result' && (
        <div className="shield-icon" key={`shield-${key}`}>
          🛡️
        </div>
      )}
    </div>
  );
}

function renderScene3Left(key) {
  return (
    <div className="scene-content" key={key}>
      <NetworkViz
        nodes={[
          { icon: '💀', className: 'attacker' },
          {
            icon: '🚗',
            className: 'vehicle',
            connectionClass: 'threat',
            packets: [
              { className: 'threat', style: { animationDelay: '0s' } },
              { className: 'threat', style: { animationDelay: '0.3s' } },
              { className: 'threat', style: { animationDelay: '0.6s' } },
            ],
          },
        ]}
      />
      <StatCard
        label="CAN Messages"
        value="COMPROMISED"
        colorClass="red"
        icon="📡"
      />
      <div className="alert-banner threat">
        ⚠️ Attack not detected — Fake CAN messages accepted
      </div>
    </div>
  );
}

function renderScene3Right(key, threatsBlocked) {
  return (
    <div className="scene-content" key={key}>
      <NetworkViz
        nodes={[
          { icon: '💀', className: 'attacker' },
          {
            icon: '🛡️',
            className: 'securecan',
            connectionClass: 'blocked',
            packets: [
              { className: 'threat', style: { animationDelay: '0s' } },
              { className: 'threat', style: { animationDelay: '0.3s' } },
            ],
          },
          {
            icon: '🚗',
            className: 'vehicle',
            connectionClass: 'active',
          },
        ]}
      />
      <StatCard
        label="CAN Firewall"
        value="ACTIVE"
        colorClass="green"
        icon="🔥"
      />
      <div className="alert-banner secure">🛡️ Illegal CAN Traffic Blocked</div>
      <div className="threat-counter">
        <span className="threat-counter-label">Threats Blocked</span>
        <span className="threat-counter-value">{threatsBlocked}</span>
      </div>
    </div>
  );
}

function renderScene4Left(key) {
  return (
    <div className="scene-content" key={key}>
      <StatCard
        label="ABS ECU Status"
        value="UNKNOWN"
        colorClass="yellow"
        icon="🔌"
        subtitle="No baseline to compare"
      />
      <div className="alert-banner warning">
        ⚠️ Owner unaware of ECU change
      </div>
    </div>
  );
}

function renderScene4Right(key) {
  return (
    <div className="scene-content" key={key}>
      <StatCard
        label="ABS ECU Status"
        value="VIOLATION"
        colorClass="red"
        icon="🚨"
        subtitle="Integrity check failed"
      />
      <div className="alert-banner secure">
        🛡️ ECU Integrity Violation Detected
      </div>
      <div className="detail-text">
        Fingerprint mismatch: Expected <code>0xA3F2</code>, Got{' '}
        <code>0x71B8</code>
      </div>
    </div>
  );
}

function renderScene5Left(key) {
  return (
    <div className="scene-content" key={key}>
      <StatCard
        label="Service Claim"
        value="ECU Replaced?"
        colorClass="yellow"
        icon="🔧"
      />
      <div className="detail-text">
        Mechanic claims: &quot;Your ECU was replaced.&quot;
      </div>
      <div className="alert-banner warning">
        ⚠️ Cannot Verify — No baseline data available
      </div>
    </div>
  );
}

function renderScene5Right(key) {
  return (
    <div className="scene-content" key={key}>
      <StatCard
        label="Service Verification"
        value="No Change Detected"
        colorClass="green"
        icon="✅"
      />
      <div className="alert-banner secure">
        ✅ Verification Complete — No Replacement Detected
      </div>
      <div className="detail-text">ECU Profile Match: 100%</div>
      <div className="progress-bar">
        <div
          className="progress-fill green"
          style={{ width: '100%' }}
        />
      </div>
    </div>
  );
}

function renderScene6Left(key) {
  return (
    <div className="scene-content" key={key}>
      <StatCard
        label="Battery Status"
        value="??%"
        colorClass="yellow"
        icon="🔋"
        subtitle="No monitoring data"
      />
      <div className="progress-bar">
        <div
          className="progress-fill red"
          style={{ width: '30%' }}
        />
      </div>
      <div className="alert-banner threat">
        ⚠️ No warning — Vehicle fails to start
      </div>
    </div>
  );
}

function renderScene6Right(key) {
  return (
    <div className="scene-content" key={key}>
      <StatCard
        label="Battery Health"
        value="72%"
        colorClass="yellow"
        icon="🔋"
        subtitle="Trending downward"
      />
      <div className="progress-bar">
        <div
          className="progress-fill yellow"
          style={{ width: '72%' }}
        />
      </div>
      <div className="alert-banner warning">
        ⚡ Replacement Recommended Within 6 Months
      </div>
      <div className="detail-text timeline">
        📉 6mo ago: 89% → 3mo ago: 81% → Now: 72%
      </div>
    </div>
  );
}

function renderScene7Left(key) {
  return (
    <div className="scene-content" key={key}>
      <StatCard
        label="Wheel Speed Sensor"
        value="OFFLINE"
        colorClass="red"
        icon="🛞"
        subtitle="Detected late during braking"
      />
      <div className="alert-banner warning">
        ⚠️ Driver notices issue later during braking
      </div>
    </div>
  );
}

function renderScene7Right(key) {
  return (
    <div className="scene-content" key={key}>
      <StatCard
        label="Wheel Speed Sensor"
        value="OFFLINE"
        colorClass="red"
        icon="🛞"
        subtitle="Detected immediately"
      />
      <div className="alert-banner threat">
        🚨 Sensor Offline — Immediate Alert
      </div>
      <div className="detail-text">
        Affected: Front-Left Wheel Speed Sensor
      </div>
      <div className="alert-banner secure">
        🛡️ ABS system notified — Safe mode engaged
      </div>
    </div>
  );
}

function renderScene8Left(key) {
  return (
    <div className="scene-content" key={key}>
      <NetworkViz
        nodes={[
          { icon: '📊', className: 'data' },
          {
            icon: '☁️',
            className: 'cloud',
            connectionClass: 'active',
          },
        ]}
      />
      <div className="alert-banner info">
        ℹ️ Limited visibility into data usage
      </div>
      <div className="detail-text">Vehicle data sent to OEM cloud</div>
    </div>
  );
}

function renderScene8Right(key) {
  return (
    <div className="scene-content" key={key}>
      <NetworkViz
        nodes={[
          { icon: '📊', className: 'data' },
          {
            icon: '📱',
            className: 'phone',
            connectionClass: 'active',
          },
        ]}
      />
      <div className="alert-banner secure">
        🔐 Offline First — User-Owned Data
      </div>
      <div className="detail-text">All data stays on your device</div>
    </div>
  );
}

function renderActiveAttackLeft(activeAttack, key) {
  return (
    <div className="scene-content attack-overlay" key={`attack-left-${key}`}>
      <NetworkViz
        nodes={[
          { icon: '🦹', className: 'attacker' },
          {
            icon: '🚗',
            className: 'vehicle',
            connectionClass: 'threat',
            packets: [
              { className: 'threat', style: { animationDelay: '0s' } },
              { className: 'threat', style: { animationDelay: '0.4s' } },
            ],
          },
        ]}
      />
      <div className="alert-banner threat">
        ⚠️ {activeAttack} — System Compromised
      </div>
    </div>
  );
}

function renderActiveAttackRight(activeAttack, key) {
  return (
    <div className="scene-content attack-overlay" key={`attack-right-${key}`}>
      <NetworkViz
        nodes={[
          { icon: '🦹', className: 'attacker' },
          {
            icon: '🛡️',
            className: 'securecan',
            connectionClass: 'blocked',
          },
          {
            icon: '🚗',
            className: 'vehicle',
            connectionClass: 'active',
          },
        ]}
      />
      <div className="alert-banner secure">
        🛡️ {activeAttack} — Blocked by SecureCAN
      </div>
      <div className="shield-icon">🛡️</div>
    </div>
  );
}

export default function SplitScreen({
  currentScene,
  scenePhase,
  threatsBlocked,
  activeAttack,
  presentationMode,
}) {
  const sceneKey = `scene-${currentScene}-${scenePhase}`;

  const isAttackScene =
    currentScene >= 2 && currentScene <= 4;
  const isUnderAttack =
    (isAttackScene && (scenePhase === 'action' || scenePhase === 'result')) ||
    !!activeAttack;
  const isSecureGlow =
    (isAttackScene && scenePhase === 'result') || false;

  const leftClasses = [
    'vehicle-side',
    'without',
    isUnderAttack ? 'under-attack' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const rightClasses = [
    'vehicle-side',
    'with',
    isSecureGlow ? 'secure-glow' : '',
  ]
    .filter(Boolean)
    .join(' ');

  function renderLeftContent() {
    if (activeAttack) {
      return renderActiveAttackLeft(activeAttack, sceneKey);
    }
    switch (currentScene) {
      case 1:
        return renderScene1Left(sceneKey);
      case 2:
        return renderScene2Left(sceneKey, scenePhase);
      case 3:
        return renderScene3Left(sceneKey);
      case 4:
        return renderScene4Left(sceneKey);
      case 5:
        return renderScene5Left(sceneKey);
      case 6:
        return renderScene6Left(sceneKey);
      case 7:
        return renderScene7Left(sceneKey);
      case 8:
        return renderScene8Left(sceneKey);
      default:
        return renderScene1Left(sceneKey);
    }
  }

  function renderRightContent() {
    if (activeAttack) {
      return renderActiveAttackRight(activeAttack, sceneKey);
    }
    switch (currentScene) {
      case 1:
        return renderScene1Right(sceneKey);
      case 2:
        return renderScene2Right(sceneKey, scenePhase);
      case 3:
        return renderScene3Right(sceneKey, threatsBlocked);
      case 4:
        return renderScene4Right(sceneKey);
      case 5:
        return renderScene5Right(sceneKey);
      case 6:
        return renderScene6Right(sceneKey);
      case 7:
        return renderScene7Right(sceneKey);
      case 8:
        return renderScene8Right(sceneKey);
      default:
        return renderScene1Right(sceneKey);
    }
  }

  return (
    <div className={`split-screen ${presentationMode ? 'presentation' : ''}`}>
      <div className={leftClasses}>
        <div className="side-header">
          <span className="side-title threat">Vehicle Without SecureCAN</span>
          <span className="side-badge vulnerable">UNPROTECTED</span>
        </div>
        {renderLeftContent()}
      </div>

      <div className={rightClasses}>
        <div className="side-header">
          <span className="side-title secure">Vehicle With SecureCAN</span>
          <span className="side-badge protected">PROTECTED</span>
        </div>
        {renderRightContent()}
      </div>
    </div>
  );
}
