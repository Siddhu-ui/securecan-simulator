import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import VehicleTwin from './components/VehicleTwin';
import InfoPanel from './components/InfoPanel';
import BottomPanel from './components/BottomPanel';
import WelcomeScreen from './components/WelcomeScreen';
import ComparisonScreen from './components/ComparisonScreen';

const SCENARIOS = [
  { id: 1, name: 'Vehicle Theft', icon: '🚗' },
  { id: 2, name: 'OBD Attack', icon: '🔌' },
  { id: 3, name: 'ECU Replacement', icon: '💾' },
  { id: 4, name: 'Service Scam', icon: '🔧' },
  { id: 5, name: 'Battery Failure', icon: '🔋' }
];

export default function App() {
  const [welcomeScreen, setWelcomeScreen] = useState(true);
  const [activeScenario, setActiveScenario] = useState(2); // Start on OBD Attack (Scenario 2) as default
  const [currentStep, setCurrentStep] = useState(1);
  const [presentationMode, setPresentationMode] = useState(false);
  const [activeTab, setActiveTab] = useState('twin'); // 'twin' or 'health'
  const [selectedComponent, setSelectedComponent] = useState(null);

  const handleResetScenario = () => {
    setCurrentStep(1);
    setSelectedComponent(null);
  };

  const handleTogglePresentation = () => {
    setPresentationMode(!presentationMode);
  };

  const handleStartPresentation = () => {
    setWelcomeScreen(false);
  };

  const handleScenarioChange = (id) => {
    setActiveScenario(id);
    setCurrentStep(1);
    setSelectedComponent(null);
  };

  // Storyboard narratives for all 5 scenarios x 15 steps
  const getNarrative = (scId, step) => {
    const narratives = {
      1: { // Vehicle Theft
        1: { phase: 'Normal State', desc: 'Vehicle is parked normally with BCM active and doors locked.' },
        2: { phase: 'Idle State', desc: 'Owner leaves the vehicle. Remote entry transceiver goes into low-power monitoring.' },
        3: { phase: 'Threat Appears', desc: 'A thief approaches the car carrying a signal relay amplifier.' },
        4: { phase: 'Access Attempt', desc: 'Thief attempts passive entry by replaying key fob signals from the house.' },
        5: { phase: 'Access Attempt', desc: 'Replayed RF packets trigger passive keyless entry systems.' },
        6: { phase: 'System Impact', desc: 'Door unlock messages are transmitted along the vehicle internal bus.' },
        7: { phase: 'Without SecureCAN Consequences', desc: 'Without SecureCAN: Key challenge bypassed. Doors unlock and motor is enabled. Thief drives away.' },
        8: { phase: 'SecureCAN Detection', desc: 'With SecureCAN: BCM monitors key handshake latency and detects anomaly.' },
        9: { phase: 'SecureCAN Analysis', desc: 'SecureCAN issues a cryptographic signature challenge to verify key origin.' },
        10: { phase: 'SecureCAN Response', desc: 'Challenge fails. SecureCAN locks down ignition loops and ignores relay command.' },
        11: { phase: 'User Alert', desc: 'App alert sent: "Passive entry challenge failed. Theft attempt mitigated."' },
        12: { phase: 'Resolution', desc: 'Vehicle remains locked and immobilized. Alarm triggers.' },
        13: { phase: 'System Verification', desc: 'Immobilizer integrity check verified. Lockout active.' },
        14: { phase: 'Security Report', desc: 'Cryptographic report generated: RF relay spoof blocked.' },
        15: { phase: 'Final Comparison', desc: 'Review the side-by-side comparison of the theft attempt outcome.' }
      },
      2: { // OBD Attack
        1: { phase: 'Normal State', desc: 'Vehicle network healthy. OBD-II port is idle.' },
        2: { phase: 'Threat Appears', desc: 'Attacker plugs a hardware diagnostic scanner directly into the OBD port.' },
        3: { phase: 'Access Attempt', desc: 'Connection established. Scanner queries internal network configuration.' },
        4: { phase: 'Access Attempt', desc: 'Diagnostics scan begins searching for addressable ECU modules.' },
        5: { phase: 'Access Attempt', desc: 'Scanner begins generating malicious CAN write commands.' },
        6: { phase: 'System Impact', desc: 'Commands are broadcast to the BCM and Powertrain lines.' },
        7: { phase: 'Without SecureCAN Consequences', desc: 'Without SecureCAN: Write commands are executed. Gateway access is granted with no warning.' },
        8: { phase: 'SecureCAN Detection', desc: 'With SecureCAN: Cryptographic gateway flags unsigned OBD write requests.' },
        9: { phase: 'SecureCAN Analysis', desc: 'Signature analysis confirms external tool lacks valid cryptographic token.' },
        10: { phase: 'SecureCAN Response', desc: 'SecureCAN blocks OBD write commands immediately and closes connection.' },
        11: { phase: 'User Alert', desc: 'Dashboard warning: "Unauthorized diagnostic tool blocked at OBD port."' },
        12: { phase: 'Resolution', desc: 'OBD port session terminated. Hacking tools isolated.' },
        13: { phase: 'System Verification', desc: 'Internal networks scanned and verified clean.' },
        14: { phase: 'Security Report', desc: 'Threat log recorded: Unsigned gateway bypass attempt mitigated.' },
        15: { phase: 'Final Comparison', desc: 'Review the side-by-side comparison of the OBD hack outcome.' }
      },
      3: { // ECU Replacement
        1: { phase: 'Normal State', desc: 'ABS ECU healthy and cryptographically signed.' },
        2: { phase: 'Idle State', desc: 'Vehicle enters service workshop for routine maintenance.' },
        3: { phase: 'Threat Appears', desc: 'ABS ECU is disconnected and removed from the braking loop.' },
        4: { phase: 'Access Attempt', desc: 'A non-verified, modified or counterfeit ABS ECU is installed.' },
        5: { phase: 'Access Attempt', desc: 'Vehicle ignition is restarted, boot sequence begins.' },
        6: { phase: 'System Impact', desc: 'The new ECU starts broadcasting on the vehicle network.' },
        7: { phase: 'Without SecureCAN Consequences', desc: 'Without SecureCAN: Counterfeit ECU accepted. Vehicle starts normally, driver unaware of risk.' },
        8: { phase: 'SecureCAN Detection', desc: 'With SecureCAN: Startup sequence checks component cryptographic signatures.' },
        9: { phase: 'SecureCAN Analysis', desc: 'ECU fingerprint mismatch detected. Module fails cryptographic verification.' },
        10: { phase: 'SecureCAN Response', desc: 'SecureCAN isolates ABS ECU and blocks engine start.' },
        11: { phase: 'User Alert', desc: 'Owner notified: "ABS ECU Integrity violation. Vehicle locked to protect safety."' },
        12: { phase: 'Resolution', desc: 'ECU isolated, fallback braking profile engaged.' },
        13: { phase: 'System Verification', desc: 'Firmware validation ledger scanned. Discrepancy logged.' },
        14: { phase: 'Security Report', desc: 'Integrity report generated: Counterfeit module isolated.' },
        15: { phase: 'Final Comparison', desc: 'Review the side-by-side comparison of the ECU replacement outcome.' }
      },
      4: { // Service Scam
        1: { phase: 'Normal State', desc: 'Vehicle enters service center. All components verified.' },
        2: { phase: 'Idle State', desc: 'Mechanic inspects vehicle and claims ABS ECU requires replacement.' },
        3: { phase: 'Threat Appears', desc: 'Mechanic generates service request claiming ECU replacement was completed.' },
        4: { phase: 'Access Attempt', desc: 'Mechanic demands payment of $1,500 for the new ABS ECU.' },
        5: { phase: 'Access Attempt', desc: 'Service completed, vehicle returned to owner.' },
        6: { phase: 'System Impact', desc: 'Mechanic claims a brand new module is now active in the car.' },
        7: { phase: 'Without SecureCAN Consequences', desc: 'Without SecureCAN: Owner cannot verify claim. Must pay bill blindly.' },
        8: { phase: 'SecureCAN Detection', desc: 'With SecureCAN: Owner accesses digital twin ledger history via app.' },
        9: { phase: 'SecureCAN Analysis', desc: 'System queries ABS ECU fingerprint and compares with pre-service baseline.' },
        10: { phase: 'SecureCAN Response', desc: 'SecureCAN verifies signatures match exactly. ECU was never swapped.' },
        11: { phase: 'User Alert', desc: 'App notifies user: "No ECU replacement detected. Part signatures match original."' },
        12: { phase: 'Resolution', desc: 'Service scam exposed. Owner avoids billing fraud.' },
        13: { phase: 'System Verification', desc: 'All part numbers and histories validated against cloud baseline.' },
        14: { phase: 'Security Report', desc: 'Maintenance verification record created: Signature history clean.' },
        15: { phase: 'Final Comparison', desc: 'Review the side-by-side comparison of the service scam outcome.' }
      },
      5: { // Battery Failure
        1: { phase: 'Normal State', desc: 'Main battery pack at 100% health. Cells operating normally.' },
        2: { phase: 'Idle State', desc: 'Battery capacity drops slightly to 95% over months.' },
        3: { phase: 'System Impact', desc: 'Battery health drops to 90%. Voltage imbalances begin.' },
        4: { phase: 'System Impact', desc: 'Battery capacity drops to 85% as specific cells degrade.' },
        5: { phase: 'System Impact', desc: 'Battery capacity reaches 80%. Cell resistance increases.' },
        6: { phase: 'System Impact', desc: 'Significant cell capacity degradation occurs.' },
        7: { phase: 'Without SecureCAN Consequences', desc: 'Without SecureCAN: No dashboard warning. Sudden battery failure on road.' },
        8: { phase: 'SecureCAN Detection', desc: 'With SecureCAN: System monitors cell telemetry trend logs continually.' },
        9: { phase: 'SecureCAN Analysis', desc: 'Degradation model flags capacity decline matching premature failure curves.' },
        10: { phase: 'SecureCAN Response', desc: 'SecureCAN generates predictive service alert.' },
        11: { phase: 'User Alert', desc: 'Mobile warning: "Battery capacity low. Replacement recommended within 180 days."' },
        12: { phase: 'Resolution', desc: 'Driver schedules replacement before sudden failure occurs.' },
        13: { phase: 'System Verification', desc: 'Predictive health trends saved to maintenance log.' },
        14: { phase: 'Security Report', desc: 'Battery health report logged: Proactive service alert active.' },
        15: { phase: 'Final Comparison', desc: 'Review the side-by-side comparison of the battery monitoring outcome.' }
      }
    };

    return narratives[scId]?.[step] || { phase: 'Step Info', desc: 'Telemetry streaming.' };
  };

  const activeNarrative = getNarrative(activeScenario, currentStep);

  // Calculate Threat Severity for WITHOUT SecureCAN (0% to 100%)
  const getThreatSeverity = () => {
    if (currentStep <= 2) return 0;
    if (currentStep >= 7) return 100;
    // Step 3 to 6 goes 25%, 50%, 75%, 90%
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

  return (
    <div className={`app-container ${presentationMode ? 'presentation-mode' : ''}`}>
      {welcomeScreen ? (
        <WelcomeScreen onStart={handleStartPresentation} />
      ) : (
        <>
          <Header
            presentationMode={presentationMode}
            onTogglePresentation={handleTogglePresentation}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
          
          <main className="main-layout">
            <Sidebar
              activeScenario={activeScenario}
              setActiveScenario={handleScenarioChange}
              scenarios={SCENARIOS}
              currentStep={currentStep}
            />

            <section className="center-display">
              {/* Mission Control Panel */}
              <div className="mission-control">
                <div className="mission-header">
                  <span className="mission-step">Step {currentStep} of 15</span>
                  <span className="mission-phase">{activeNarrative.phase}</span>
                </div>
                <div className="mission-desc">"{activeNarrative.desc}"</div>
              </div>

              {currentStep === 15 ? (
                <ComparisonScreen
                  activeScenario={activeScenario}
                  onReset={handleResetScenario}
                />
              ) : (
                <div className="twin-view-container">
                  <VehicleTwin
                    withSecureCan={false}
                    activeScenario={activeScenario}
                    currentStep={currentStep}
                    selectedComponent={selectedComponent}
                    setSelectedComponent={setSelectedComponent}
                    activeTab={activeTab}
                  />
                  <VehicleTwin
                    withSecureCan={true}
                    activeScenario={activeScenario}
                    currentStep={currentStep}
                    selectedComponent={selectedComponent}
                    setSelectedComponent={setSelectedComponent}
                    activeTab={activeTab}
                  />
                </div>
              )}
            </section>

            {/* Left vehicle threat meter level */}
            <div style={{ display: 'none' }}>
              {/* Pass values so they are accessible to subcomponents if needed, or styled in index.css */}
            </div>

            <InfoPanel
              activeScenario={activeScenario}
              currentStep={currentStep}
              selectedComponent={selectedComponent}
              setSelectedComponent={setSelectedComponent}
              scenarios={SCENARIOS}
              activeTab={activeTab}
            />
          </main>

          <BottomPanel
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            onReset={handleResetScenario}
            activeScenario={activeScenario}
          />
        </>
      )}
    </div>
  );
}
