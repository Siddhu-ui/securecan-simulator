import React from 'react';

export default function VehicleTwin({
  activeScenario,
  currentStep,
  selectedComponent,
  setSelectedComponent,
  activeTab
}) {
  // Determine highlight classes for each component based on active scenario and step
  const getComponentStatus = (compId) => {
    if (activeTab === 'health') {
      if (compId === 'battery') return 'warning'; // 72% health
      if (compId === 'sensor') return 'warning'; // 14/15 online
      return 'secure';
    }

    // OBD Attack (Scenario 2)
    if (activeScenario === 2) {
      if (compId === 'obd' && currentStep >= 2) return currentStep >= 4 ? 'secure' : 'threat';
      if (compId === 'bcm' && currentStep >= 3) return currentStep >= 4 ? 'secure' : 'threat';
    }

    // CAN Injection (Scenario 3)
    if (activeScenario === 3) {
      if (compId === 'bcm' && currentStep >= 2) return currentStep >= 4 ? 'secure' : 'threat';
      if (compId === 'abs' && currentStep >= 3) return currentStep >= 4 ? 'secure' : 'threat';
    }

    // ECU Replacement (Scenario 4)
    if (activeScenario === 4) {
      if (compId === 'abs') {
        if (currentStep === 2) return 'removed';
        if (currentStep >= 3) return currentStep >= 4 ? 'secure' : 'threat';
      }
    }

    // Service Scam (Scenario 5)
    if (activeScenario === 5) {
      if (compId === 'abs' && currentStep >= 3) return 'secure';
    }

    // Battery Failure (Scenario 6)
    if (activeScenario === 6) {
      if (compId === 'battery') {
        if (currentStep === 2) return 'warning';
        if (currentStep >= 3) return currentStep >= 4 ? 'secure' : 'threat';
      }
    }

    // Sensor Failure (Scenario 7)
    if (activeScenario === 7) {
      if (compId === 'sensor' && currentStep >= 2) return currentStep >= 4 ? 'secure' : 'threat';
    }

    // Physical Tampering (Scenario 8)
    if (activeScenario === 8) {
      if (compId === 'bcm' && currentStep >= 2) return currentStep >= 4 ? 'secure' : 'threat';
    }

    // Default: normal
    return '';
  };

  const handleComponentClick = (compId) => {
    setSelectedComponent(compId === selectedComponent ? null : compId);
  };

  // Render animated CAN packet flows
  const renderCanPackets = () => {
    if (activeTab === 'health') return null;

    // OBD Attack (Scenario 2) - Flow from OBD to BCM
    if (activeScenario === 2 && currentStep >= 2 && currentStep <= 5) {
      const isSecure = currentStep >= 4;
      return (
        <circle r="4" className={`can-packet ${isSecure ? 'secure' : 'threat'}`}>
          <animateMotion
            dur="1.5s"
            repeatCount="indefinite"
            path="M 120,240 Q 240,240 360,200"
          />
        </circle>
      );
    }

    // CAN Injection (Scenario 3) - Packets moving across whole network
    if (activeScenario === 3 && currentStep >= 2 && currentStep <= 5) {
      const isSecure = currentStep >= 4;
      return (
        <>
          <circle r="4" className={`can-packet ${isSecure ? 'secure' : 'threat'}`}>
            <animateMotion
              dur="2s"
              repeatCount="indefinite"
              path="M 360,200 L 580,140"
            />
          </circle>
          <circle r="4" className={`can-packet ${isSecure ? 'secure' : 'threat'}`}>
            <animateMotion
              dur="1.5s"
              repeatCount="indefinite"
              path="M 360,200 L 260,200"
            />
          </circle>
        </>
      );
    }

    return null;
  };

  return (
    <div className="twin-view-container">
      <svg className="vehicle-svg" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Futuristic Grid / Ground Lines */}
        <path d="M 50,320 L 750,320" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        <path d="M 50,350 L 750,350" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
        <path d="M 100,320 L 50,380" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        <path d="M 400,320 L 400,380" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
        <path d="M 700,320 L 750,380" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />

        {/* --- Vehicle Chassis Outline (Blue-tinted futuristic frame) --- */}
        <path
          className={`vehicle-outline ${activeScenario ? 'active' : ''}`}
          d="M 130,260 
             L 100,240 
             L 110,180 
             C 120,150 160,110 240,90 
             C 320,70 540,70 580,95 
             L 690,140 
             L 730,170 
             C 750,195 750,225 730,245 
             L 700,260 
             Z"
        />

        {/* Wheels (Visual only, but interactive as components) */}
        <g className="wheels">
          {/* Rear Wheel Left */}
          <circle cx="200" cy="260" r="45" fill="#0f0f18" stroke="rgba(255,255,255,0.2)" strokeWidth="3" />
          <circle cx="200" cy="260" r="25" fill="#1b1b29" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <line x1="200" y1="215" x2="200" y2="305" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
          <line x1="155" y1="260" x2="245" y2="260" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />

          {/* Front Wheel Left */}
          <circle cx="600" cy="260" r="45" fill="#0f0f18" stroke="rgba(255,255,255,0.2)" strokeWidth="3" />
          <circle cx="600" cy="260" r="25" fill="#1b1b29" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <line x1="600" y1="215" x2="600" y2="305" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
          <line x1="555" y1="260" x2="645" y2="260" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
        </g>

        {/* --- Interactive CAN Bus Lines --- */}
        <path className={`can-bus-line ${activeScenario ? 'active' : ''}`} d="M 120,240 H 260 L 360,200 L 580,140" />
        <path className="can-bus-line" d="M 260,200 L 200,260" />
        <path className="can-bus-line" d="M 580,140 L 600,260" />

        {/* --- Interactive Component Nodes --- */}
        
        {/* OBD Port */}
        <g
          className={`vehicle-component ${getComponentStatus('obd')} ${selectedComponent === 'obd' ? 'selected' : ''}`}
          onClick={() => handleComponentClick('obd')}
        >
          <rect className="comp-glow" x="100" y="220" width="40" height="40" rx="8" />
          <text x="120" y="245" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">OBD</text>
        </g>

        {/* Engine */}
        <g
          className={`vehicle-component ${getComponentStatus('engine')} ${selectedComponent === 'engine' ? 'selected' : ''}`}
          onClick={() => handleComponentClick('engine')}
        >
          <rect className="comp-glow" x="630" y="150" width="70" height="50" rx="8" />
          <text x="665" y="180" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">ENGINE</text>
        </g>

        {/* Battery */}
        <g
          className={`vehicle-component ${getComponentStatus('battery')} ${selectedComponent === 'battery' ? 'selected' : ''}`}
          onClick={() => handleComponentClick('battery')}
        >
          <rect className="comp-glow" x="300" y="240" width="160" height="30" rx="6" />
          <text x="380" y="260" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">BATTERY PACK</text>
        </g>

        {/* ABS ECU */}
        <g
          className={`vehicle-component ${getComponentStatus('abs')} ${selectedComponent === 'abs' ? 'selected' : ''}`}
          onClick={() => handleComponentClick('abs')}
        >
          <rect className="comp-glow" x="530" y="115" width="60" height="40" rx="8" />
          <text x="560" y="140" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">ABS ECU</text>
        </g>

        {/* BCM (Body Control Module) */}
        <g
          className={`vehicle-component ${getComponentStatus('bcm')} ${selectedComponent === 'bcm' ? 'selected' : ''}`}
          onClick={() => handleComponentClick('bcm')}
        >
          <rect className="comp-glow" x="330" y="170" width="60" height="45" rx="8" />
          <text x="360" y="197" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">BCM</text>
        </g>

        {/* Sensors */}
        <g
          className={`vehicle-component ${getComponentStatus('sensor')} ${selectedComponent === 'sensor' ? 'selected' : ''}`}
          onClick={() => handleComponentClick('sensor')}
        >
          <rect className="comp-glow" x="230" y="180" width="60" height="35" rx="8" />
          <text x="260" y="202" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">SENSORS</text>
        </g>

        {/* Render animated CAN packet flows */}
        {renderCanPackets()}
      </svg>
    </div>
  );
}
