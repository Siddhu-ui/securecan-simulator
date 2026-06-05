import React from 'react';

export default function VehicleTwin({
  withSecureCan,
  activeScenario,
  currentStep,
  selectedComponent,
  setSelectedComponent,
  activeTab
}) {
  // Determine highlight classes for each component
  const getComponentStatus = (compId) => {
    if (activeTab === 'health') {
      if (compId === 'battery') return 'warning'; // 72%
      if (compId === 'sensor') return 'warning'; // 14/15 online
      return 'secure';
    }

    // Scenario 1: Vehicle Theft
    if (activeScenario === 1) {
      if (compId === 'bcm' && currentStep >= 2) {
        return withSecureCan ? (currentStep >= 4 ? 'secure' : 'warning') : 'threat';
      }
    }

    // Scenario 2: OBD Attack
    if (activeScenario === 2) {
      if (compId === 'obd' && currentStep >= 2) {
        return withSecureCan ? 'secure' : 'threat';
      }
      if (compId === 'bcm' && currentStep >= 3) {
        return withSecureCan ? 'secure' : 'threat';
      }
    }

    // Scenario 3: CAN Injection
    if (activeScenario === 3) {
      if (compId === 'bcm' && currentStep >= 2) {
        return withSecureCan ? 'secure' : 'threat';
      }
      if (compId === 'abs' && currentStep >= 3) {
        return withSecureCan ? 'secure' : 'threat';
      }
    }

    // Scenario 4: ECU Replacement
    if (activeScenario === 4) {
      if (compId === 'abs') {
        if (currentStep === 2) return 'removed';
        if (currentStep >= 3) {
          return withSecureCan ? (currentStep >= 4 ? 'secure' : 'warning') : 'threat';
        }
      }
    }

    // Scenario 5: Service Scam
    if (activeScenario === 5) {
      if (compId === 'abs') {
        if (currentStep === 2) return 'warning';
        if (currentStep >= 3) return withSecureCan ? 'secure' : 'warning';
      }
    }

    // Scenario 6: Battery Failure
    if (activeScenario === 6) {
      if (compId === 'battery') {
        if (currentStep === 2) return 'warning';
        if (currentStep >= 3) return withSecureCan ? 'secure' : 'threat';
      }
    }

    // Scenario 7: Sensor Failure
    if (activeScenario === 7) {
      if (compId === 'sensor') {
        if (currentStep >= 2) return withSecureCan ? 'secure' : 'threat';
      }
    }

    // Scenario 8: Physical Tampering
    if (activeScenario === 8) {
      if (compId === 'bcm') {
        if (currentStep >= 2) return withSecureCan ? 'secure' : 'threat';
      }
    }

    return '';
  };

  const handleComponentClick = (compId) => {
    if (setSelectedComponent) {
      setSelectedComponent(compId);
    }
  };

  // Determine shake class for physical tampering
  const isShaking = activeScenario === 8 && currentStep === 2;

  return (
    <div className={`twin-vehicle-card ${withSecureCan ? 'with' : 'without'}`}>
      <div className="twin-card-header">
        <span className={`twin-card-title ${withSecureCan ? 'secure' : 'threat'}`}>
          {withSecureCan ? 'Vehicle WITH SecureCAN' : 'Vehicle WITHOUT SecureCAN'}
        </span>
        <span className={`twin-card-badge ${withSecureCan ? 'secure' : 'threat'}`}>
          {withSecureCan ? 'PROTECTED' : 'UNPROTECTED'}
        </span>
      </div>

      <svg
        className={`vehicle-svg ${isShaking ? 'shake' : ''}`}
        viewBox="0 0 800 350"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Ground lines */}
        <path d="M 50,290 L 750,290" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        <path d="M 50,310 L 750,310" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

        {/* Chassis outline */}
        <path
          className="vehicle-outline active"
          d="M 120,240 
             L 90,220 
             L 100,160 
             C 110,130 150,90 230,70 
             C 310,50 530,50 570,75 
             L 680,120 
             L 720,150 
             C 740,175 740,205 720,225 
             L 690,240 
             Z"
        />

        {/* Wheels */}
        <g>
          {/* Rear Wheel */}
          <circle cx="180" cy="240" r="40" fill="#0c0c14" stroke="rgba(255,255,255,0.15)" strokeWidth="2.5" />
          <circle cx="180" cy="240" r="20" fill="#171724" stroke="rgba(255,255,255,0.08)" />
          {/* Wheel lock icon if theft blocked on right side */}
          {activeScenario === 1 && currentStep >= 5 && withSecureCan && (
            <text x="180" y="246" textAnchor="middle" fill="#00e676" fontSize="18" fontWeight="bold">🔒</text>
          )}

          {/* Front Wheel */}
          <circle cx="590" cy="240" r="40" fill="#0c0c14" stroke="rgba(255,255,255,0.15)" strokeWidth="2.5" />
          <circle cx="590" cy="240" r="20" fill="#171724" stroke="rgba(255,255,255,0.08)" />
          {activeScenario === 1 && currentStep >= 5 && withSecureCan && (
            <text x="590" y="246" textAnchor="middle" fill="#00e676" fontSize="18" fontWeight="bold">🔒</text>
          )}
        </g>

        {/* CAN Bus Network Lines */}
        <path
          className={`can-bus-line ${
            activeScenario ? (withSecureCan && currentStep >= 4 ? 'secure' : 'threat') : 'active'
          }`}
          d="M 120,220 H 260 L 360,180 L 580,120"
        />

        {/* OBD Port */}
        <g
          className={`vehicle-component ${getComponentStatus('obd')} ${selectedComponent === 'obd' ? 'selected' : ''}`}
          onClick={() => handleComponentClick('obd')}
        >
          <rect className="comp-glow" x="90" y="200" width="40" height="30" rx="6" />
          <text x="110" y="218" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">OBD</text>
        </g>

        {/* Engine */}
        <g
          className={`vehicle-component ${getComponentStatus('engine')} ${selectedComponent === 'engine' ? 'selected' : ''}`}
          onClick={() => handleComponentClick('engine')}
        >
          <rect className="comp-glow" x="620" y="130" width="70" height="45" rx="6" />
          <text x="655" y="157" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">ENGINE</text>
        </g>

        {/* Battery */}
        <g
          className={`vehicle-component ${getComponentStatus('battery')} ${selectedComponent === 'battery' ? 'selected' : ''}`}
          onClick={() => handleComponentClick('battery')}
        >
          <rect className="comp-glow" x="290" y="220" width="160" height="25" rx="5" />
          <text x="370" y="236" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">BATTERY</text>
        </g>

        {/* ABS ECU */}
        <g
          className={`vehicle-component ${getComponentStatus('abs')} ${selectedComponent === 'abs' ? 'selected' : ''}`}
          onClick={() => handleComponentClick('abs')}
        >
          <rect className="comp-glow" x="520" y="100" width="60" height="35" rx="6" />
          <text x="550" y="122" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">ABS ECU</text>
        </g>

        {/* BCM */}
        <g
          className={`vehicle-component ${getComponentStatus('bcm')} ${selectedComponent === 'bcm' ? 'selected' : ''}`}
          onClick={() => handleComponentClick('bcm')}
        >
          <rect className="comp-glow" x="320" y="150" width="60" height="40" rx="6" />
          <text x="350" y="174" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">BCM</text>
        </g>

        {/* Sensors */}
        <g
          className={`vehicle-component ${getComponentStatus('sensor')} ${selectedComponent === 'sensor' ? 'selected' : ''}`}
          onClick={() => handleComponentClick('sensor')}
        >
          <rect className="comp-glow" x="220" y="160" width="60" height="30" rx="6" />
          <text x="250" y="178" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">SENSORS</text>
        </g>

        {/* SCENARIO OVERLAYS */}

        {/* 1. Vehicle Theft - Key waves */}
        {activeScenario === 1 && currentStep === 2 && (
          <g>
            <circle cx="280" cy="120" r="10" fill="none" stroke="#ff1744" strokeWidth="1.5" className="wave-pulse">
              <animate attributeName="r" values="10;50" dur="1.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;0" dur="1.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="280" cy="120" r="5" fill="#ff1744" />
            <text x="280" y="105" fill="#ff1744" fontSize="11" fontWeight="bold" textAnchor="middle">🔑 Duplicated Key signal</text>
          </g>
        )}

        {/* 2. OBD Attack - Laptop plugged */}
        {activeScenario === 2 && currentStep >= 2 && currentStep <= 5 && (
          <g>
            {/* Connection line */}
            <path d="M 50,180 L 110,215" stroke="#ff1744" strokeWidth="2" strokeDasharray="3,3" />
            {/* Laptop graphic */}
            <rect x="15" y="140" width="50" height="35" rx="3" fill="#1b1b2a" stroke="#ff1744" strokeWidth="2" />
            <line x1="10" y1="175" x2="70" y2="175" stroke="#ff1744" strokeWidth="3" />
            <text x="40" y="162" fill="#ff1744" fontSize="16" textAnchor="middle">🦹</text>

            {/* Packets flow */}
            <circle r="4" fill={withSecureCan && currentStep >= 4 ? '#00e676' : '#ff1744'}>
              <animateMotion
                dur="1s"
                repeatCount="indefinite"
                path="M 50,180 L 110,215"
              />
            </circle>
          </g>
        )}

        {/* 3. CAN Injection - Red packets along line */}
        {activeScenario === 3 && currentStep >= 2 && currentStep <= 5 && (
          <g>
            {/* Packets along line */}
            <circle r="5" fill={withSecureCan && currentStep >= 4 ? '#00e676' : '#ff1744'}>
              <animateMotion dur="1.2s" repeatCount="indefinite" path="M 120,220 H 260" />
            </circle>
            <circle r="5" fill={withSecureCan && currentStep >= 4 ? '#00e676' : '#ff1744'}>
              <animateMotion dur="1.5s" repeatCount="indefinite" path="M 260,220 L 360,180" />
            </circle>
          </g>
        )}

        {/* 5. Service Scam - Mechanic bubble */}
        {activeScenario === 5 && currentStep === 2 && (
          <g>
            <rect x="480" y="20" width="160" height="40" rx="8" className="overlay-bubble threat" />
            <text x="560" y="44" className="overlay-text text-red" textAnchor="middle">🔧 "ECU was replaced: $1500"</text>
          </g>
        )}

        {/* 6. Battery Failure - Fails to start overlay */}
        {activeScenario === 6 && currentStep >= 3 && !withSecureCan && (
          <g>
            <circle cx="650" cy="150" r="30" fill="rgba(255, 23, 68, 0.15)" stroke="#ff1744" strokeWidth="2" />
            <text x="650" y="155" textAnchor="middle" fill="#ff1744" fontSize="18" fontWeight="bold">❌</text>
            <text x="650" y="195" textAnchor="middle" fill="#ff1744" fontSize="10" fontWeight="bold">NO START</text>
          </g>
        )}

        {/* 8. Physical Tampering - Wire disconnected */}
        {activeScenario === 8 && currentStep >= 2 && (
          <g>
            <path d="M 310,170 Q 290,160 270,180" stroke="#ff1744" strokeWidth="2.5" />
            <text x="270" y="155" fill="#ff1744" fontSize="18">⚡</text>
          </g>
        )}

        {/* RESPONSE OVERLAYS (WITH SECURECAN SIDE ONLY) */}
        {withSecureCan && (
          <g>
            {/* Green Shield overlay for protection states */}
            {((activeScenario === 2 || activeScenario === 3 || activeScenario === 8 || activeScenario === 1) && currentStep >= 4) && (
              <g>
                <circle cx="350" cy="170" r="30" fill="rgba(0, 230, 118, 0.15)" stroke="#00e676" strokeWidth="2" />
                <text x="350" y="178" textAnchor="middle" fill="#00e676" fontSize="22">🛡️</text>
              </g>
            )}

            {/* Battery Warning Recommendation */}
            {activeScenario === 6 && currentStep >= 4 && (
              <g>
                <rect x="290" y="170" width="160" height="35" rx="6" className="overlay-bubble warning" />
                <text x="370" y="192" fill="#ffb300" fontSize="10" fontWeight="bold" textAnchor="middle">⚠️ Replace Battery soon</text>
              </g>
            )}

            {/* ECU replacement match ledger verification */}
            {activeScenario === 5 && currentStep >= 3 && (
              <g>
                <rect x="460" y="20" width="180" height="40" rx="8" className="overlay-bubble secure" />
                <text x="550" y="44" fill="#00e676" fontSize="11" fontWeight="bold" textAnchor="middle">✅ Signature Matches ledger</text>
              </g>
            )}
          </g>
        )}

        {/* RESPONSE OVERLAYS (WITHOUT SECURECAN SIDE ONLY) */}
        {!withSecureCan && (
          <g>
            {/* Attack Success alerts */}
            {((activeScenario === 2 || activeScenario === 3 || activeScenario === 1) && currentStep >= 3) && (
              <g>
                <rect x="300" y="145" width="160" height="40" rx="8" className="overlay-bubble threat" />
                <text x="380" y="169" fill="#ff1744" fontSize="11" fontWeight="bold" textAnchor="middle">🔓 Attack Succeeded</text>
              </g>
            )}

            {/* ECU Replacement unaware */}
            {activeScenario === 4 && currentStep >= 3 && (
              <g>
                <rect x="460" y="30" width="180" height="35" rx="8" className="overlay-bubble warning" />
                <text x="550" y="52" fill="#ffb300" fontSize="10" fontWeight="bold" textAnchor="middle">⚠️ Unknown Part Active</text>
              </g>
            )}
          </g>
        )}
      </svg>
    </div>
  );
}
