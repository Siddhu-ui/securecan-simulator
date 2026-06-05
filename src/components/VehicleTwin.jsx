import React from 'react';

export default function VehicleTwin({
  withSecureCan,
  activeScenario,
  currentStep,
  selectedComponent,
  setSelectedComponent,
  activeTab
}) {
  // Determine highlight classes for each component based on 15 steps
  const getComponentStatus = (compId) => {
    if (activeTab === 'health') {
      if (compId === 'battery') return 'warning'; // 72%
      if (compId === 'sensor') return 'warning'; // 14/15 online
      return 'secure';
    }

    // Scenario 1: Vehicle Theft
    if (activeScenario === 1) {
      if (compId === 'bcm') {
        if (currentStep === 4) return 'warning';
        if (currentStep >= 5 && currentStep <= 6) return 'threat';
        if (currentStep >= 7) return withSecureCan ? 'secure' : 'threat';
      }
    }

    // Scenario 2: OBD Attack
    if (activeScenario === 2) {
      if (compId === 'obd') {
        if (currentStep >= 2 && currentStep <= 5) return 'warning';
        if (currentStep >= 6) return withSecureCan ? 'secure' : 'threat';
      }
      if (compId === 'bcm') {
        if (currentStep >= 6) return withSecureCan ? 'secure' : 'threat';
      }
    }

    // Scenario 3: ECU Replacement (ABS)
    if (activeScenario === 3) {
      if (compId === 'abs') {
        if (currentStep === 3) return 'removed';
        if (currentStep === 4) return 'warning';
        if (currentStep >= 5) return withSecureCan ? (currentStep >= 8 ? 'secure' : 'warning') : 'threat';
      }
    }

    // Scenario 4: Service Scam (ABS)
    if (activeScenario === 4) {
      if (compId === 'abs') {
        if (currentStep >= 2 && currentStep <= 6) return 'warning';
        if (currentStep >= 7) return withSecureCan ? 'secure' : 'warning';
      }
    }

    // Scenario 5: Battery Failure
    if (activeScenario === 5) {
      if (compId === 'battery') {
        if (currentStep === 2) return 'secure';
        if (currentStep >= 3 && currentStep <= 5) return 'warning';
        if (currentStep >= 6) return withSecureCan ? 'secure' : 'threat';
      }
    }

    return '';
  };

  const handleComponentClick = (compId) => {
    if (setSelectedComponent) {
      setSelectedComponent(compId);
    }
  };

  // Calculate Threat Severity for WITHOUT SecureCAN (0% to 100%)
  const getThreatSeverity = () => {
    if (currentStep <= 2) return 0;
    if (currentStep >= 7) return 100;
    const map = { 3: 25, 4: 50, 5: 75, 6: 90 };
    return map[currentStep] || 0;
  };

  // Calculate Protection Status for WITH SecureCAN
  const getProtectionStatus = () => {
    if (currentStep <= 2) return 'Protected';
    if (currentStep >= 3 && currentStep <= 5) return 'Monitoring';
    if (currentStep >= 6 && currentStep <= 7) return 'Investigating';
    if (currentStep >= 8 && currentStep <= 11) return 'Blocking';
    return 'Secured';
  };

  const threatSeverity = getThreatSeverity();
  const protectionStatus = getProtectionStatus();
  const isShaking = activeScenario === 1 && currentStep === 5;

  return (
    <div className={`twin-vehicle-card ${withSecureCan ? 'with' : 'without'}`}>
      <div className="twin-card-header">
        {withSecureCan ? (
          <>
            <span className="twin-card-title secure">Vehicle WITH SecureCAN</span>
            <span className={`protection-badge ${protectionStatus.toLowerCase()}`}>
              {protectionStatus}
            </span>
          </>
        ) : (
          <>
            <span className="twin-card-title threat">Vehicle WITHOUT SecureCAN</span>
            <div className="meter-container">
              <span className="meter-label">Threat Severity: {threatSeverity}%</span>
              <div className="threat-meter-bar">
                <div className="threat-meter-fill" style={{ width: `${threatSeverity}%` }}></div>
              </div>
            </div>
          </>
        )}
      </div>

      <svg
        className={`vehicle-svg ${isShaking ? 'shake' : ''}`}
        viewBox="0 0 800 350"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Grid lines */}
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
          <circle cx="180" cy="240" r="40" fill="#0b0b12" stroke="rgba(255,255,255,0.12)" strokeWidth="2.5" />
          <circle cx="180" cy="240" r="20" fill="#151522" stroke="rgba(255,255,255,0.06)" />
          {activeScenario === 1 && currentStep >= 10 && withSecureCan && (
            <text x="180" y="246" textAnchor="middle" fill="#00e676" fontSize="18" fontWeight="bold">🔒</text>
          )}

          {/* Front Wheel */}
          <circle cx="590" cy="240" r="40" fill="#0b0b12" stroke="rgba(255,255,255,0.12)" strokeWidth="2.5" />
          <circle cx="590" cy="240" r="20" fill="#151522" stroke="rgba(255,255,255,0.06)" />
          {activeScenario === 1 && currentStep >= 10 && withSecureCan && (
            <text x="590" y="246" textAnchor="middle" fill="#00e676" fontSize="18" fontWeight="bold">🔒</text>
          )}
        </g>

        {/* CAN Bus Network Lines */}
        <path
          className={`can-bus-line ${
            activeScenario ? (withSecureCan && currentStep >= 8 ? 'secure' : 'threat') : 'active'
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

        {/* 1. Vehicle Theft - Thief figure and replay waves */}
        {activeScenario === 1 && currentStep >= 3 && currentStep <= 8 && (
          <g>
            <text x="50" y="120" fontSize="32">🦹</text>
            <text x="60" y="145" fill="#ff1744" fontSize="10" fontWeight="bold">Thief</text>
            {currentStep >= 4 && (
              <g>
                <circle cx="90" cy="110" r="10" fill="none" stroke="#ff1744" strokeWidth="1.5">
                  <animate attributeName="r" values="10;40" dur="1.5s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0" dur="1.5s" repeatCount="indefinite" />
                </circle>
              </g>
            )}
          </g>
        )}

        {/* 2. OBD Attack - Attacker plugged laptop */}
        {activeScenario === 2 && currentStep >= 2 && currentStep <= 10 && (
          <g>
            {/* Cable */}
            <path d="M 50,180 L 110,215" stroke="#ff1744" strokeWidth="1.5" strokeDasharray="3,3" />
            {/* Laptop */}
            <rect x="15" y="140" width="50" height="32" rx="3" fill="#12121e" stroke="#ff1744" strokeWidth="2" />
            <line x1="10" y1="172" x2="70" y2="172" stroke="#ff1744" strokeWidth="3" />
            <text x="40" y="160" fill="#ff1744" fontSize="15" textAnchor="middle">🦹</text>

            {/* Injected packets flow */}
            {currentStep >= 5 && (
              <circle r="4" fill={withSecureCan && currentStep >= 8 ? '#00e676' : '#ff1744'}>
                <animateMotion
                  dur="1s"
                  repeatCount="indefinite"
                  path="M 50,180 L 110,215"
                />
              </circle>
            )}
          </g>
        )}

        {/* 3. ECU Replacement - ECU removed or showing disconnect */}
        {activeScenario === 3 && currentStep === 3 && (
          <g>
            <text x="550" y="90" fill="#ff1744" fontSize="18" fontWeight="bold">✂️ Disconnected</text>
          </g>
        )}

        {/* 4. Service Scam - Mechanic bubble */}
        {activeScenario === 4 && currentStep >= 2 && currentStep <= 6 && (
          <g>
            <rect x="440" y="20" width="180" height="40" rx="8" className="overlay-bubble warning" />
            <text x="530" y="44" className="overlay-text text-yellow" textAnchor="middle">🔧 "ECU swap required: $1500"</text>
          </g>
        )}

        {/* 5. Battery Degradation status overlay */}
        {activeScenario === 5 && currentStep >= 6 && !withSecureCan && (
          <g>
            <circle cx="650" cy="150" r="30" fill="rgba(255, 23, 68, 0.15)" stroke="#ff1744" strokeWidth="2" />
            <text x="650" y="155" textAnchor="middle" fill="#ff1744" fontSize="18" fontWeight="bold">❌</text>
            <text x="650" y="195" textAnchor="middle" fill="#ff1744" fontSize="10" fontWeight="bold">NO START</text>
          </g>
        )}

        {/* RESPONSE OVERLAYS (WITH SECURECAN SIDE ONLY) */}
        {withSecureCan && (
          <g>
            {/* Green Shield overlay for protection states */}
            {((activeScenario === 1 || activeScenario === 2 || activeScenario === 3) && currentStep >= 8) && (
              <g>
                <circle cx="350" cy="170" r="30" fill="rgba(0, 230, 118, 0.12)" stroke="#00e676" strokeWidth="2" />
                <text x="350" y="178" textAnchor="middle" fill="#00e676" fontSize="22">🛡️</text>
              </g>
            )}

            {/* Battery Warning recommendation */}
            {activeScenario === 5 && currentStep >= 10 && (
              <g>
                <rect x="290" y="170" width="160" height="35" rx="6" className="overlay-bubble warning" />
                <text x="370" y="192" fill="#ffab00" fontSize="10" fontWeight="bold" textAnchor="middle">⚠️ Replace Battery soon</text>
              </g>
            )}

            {/* Service Scam matched ledger verification */}
            {activeScenario === 4 && currentStep >= 11 && (
              <g>
                <rect x="420" y="20" width="220" height="40" rx="8" className="overlay-bubble secure" />
                <text x="530" y="44" fill="#00e676" fontSize="11" fontWeight="bold" textAnchor="middle">✅ ECU signatures match cloud history</text>
              </g>
            )}
          </g>
        )}

        {/* RESPONSE OVERLAYS (WITHOUT SECURECAN SIDE ONLY) */}
        {!withSecureCan && (
          <g>
            {/* Attack Success alerts */}
            {((activeScenario === 1 || activeScenario === 2) && currentStep >= 7) && (
              <g>
                <rect x="300" y="145" width="160" height="40" rx="8" className="overlay-bubble threat" />
                <text x="380" y="169" fill="#ff1744" fontSize="11" fontWeight="bold" textAnchor="middle">🔓 Hack Succeeded</text>
              </g>
            )}

            {/* ECU Replacement unaware */}
            {activeScenario === 3 && currentStep >= 7 && (
              <g>
                <rect x="460" y="30" width="180" height="35" rx="8" className="overlay-bubble warning" />
                <text x="550" y="52" fill="#ffab00" fontSize="10" fontWeight="bold" textAnchor="middle">⚠️ Unknown Part Active</text>
              </g>
            )}
          </g>
        )}
      </svg>
    </div>
  );
}
