import React from 'react';

export default function InfoPanel({
  activeScenario,
  currentStep,
  selectedComponent,
  setSelectedComponent,
  scenarios,
  activeTab
}) {
  const scenario = scenarios.find((s) => s.id === activeScenario);

  // Component details for interactive clicking
  const componentDetails = {
    obd: {
      name: 'OBD-II Port',
      desc: 'On-Board Diagnostics port. Commonly used for vehicle diagnosis, but vulnerable to hardware hacking implants.',
      status: 'Online',
      baud: '500 kbps'
    },
    engine: {
      name: 'Electric Drive Motor / Engine',
      desc: 'Provides main traction power. Controlled by the Powertrain ECU. Subject to torque command injection attacks.',
      status: 'Optimal',
      temp: '64°C'
    },
    battery: {
      name: 'Lithium-ion Battery Pack',
      desc: 'High voltage battery pack. Monitored by BMS (Battery Management System). Vulnerable to cell degradation.',
      status: activeTab === 'health' ? 'Degraded (72%)' : 'Optimal (100%)',
      voltage: '398V'
    },
    abs: {
      name: 'ABS ECU (Braking System)',
      desc: 'Anti-lock Braking System Controller. Ensures vehicle stability. Counterfeit replacement ECUs can override brakes.',
      status: 'Verified',
      hash: '0xA3F2'
    },
    bcm: {
      name: 'Body Control Module (BCM)',
      desc: 'Manages lights, locks, and security access. Vulnerable to key fob replay and CAN override commands.',
      status: 'Secure',
      firmware: 'v4.12.0'
    },
    sensor: {
      name: 'Telemetry Sensors',
      desc: 'Wheel speed, acceleration, and temperature sensors reporting back to vehicle controller.',
      status: activeTab === 'health' ? '14/15 Online' : '15/15 Online',
      signal: '100%'
    }
  };

  const selectedInfo = selectedComponent ? componentDetails[selectedComponent] : null;

  // Render scenario details based on current step
  const renderScenarioStepContent = () => {
    if (!scenario) return <p className="text-secondary">Select a scenario from the sidebar to begin the presentation.</p>;

    // Step 6: Side-by-side comparison screen
    if (currentStep === 6) {
      return (
        <div className="flex flex-col gap-md">
          <div className="panel-section-title">Final Comparison</div>
          <div className="split-comparison">
            <div className="split-side without">
              <div className="split-side-header threat">Without SecureCAN</div>
              <p className="text-xs text-secondary mt-sm">
                {getComparisonText(activeScenario, false)}
              </p>
              <div className="alert-banner threat mt-sm">❌ Vulnerable</div>
            </div>
            <div className="split-side with">
              <div className="split-side-header secure">With SecureCAN</div>
              <p className="text-xs text-secondary mt-sm">
                {getComparisonText(activeScenario, true)}
              </p>
              <div className="alert-banner secure mt-sm">🛡️ Protected</div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-md">
        <div className="panel-section-title">Scenario Progression</div>
        <div className="card">
          <div className="card-title">Current Phase</div>
          <div className="card-value blue">Step {currentStep} <span style={{ fontSize: '12px', fontWeight: 'normal' }}>of 6</span></div>
          <p className="text-sm text-secondary mt-sm">
            {getStepDescription(activeScenario, currentStep)}
          </p>
        </div>

        {/* Dynamic Alerts depending on step */}
        {getStepAlert(activeScenario, currentStep)}
      </div>
    );
  };

  const getStepDescription = (scId, step) => {
    const descMap = {
      1: {
        1: 'Vehicle is in normal running state. Telemetry matches baseline values and no abnormalities are reported.',
        2: 'An anomaly or attack is introduced. In this stage, data is starting to enter the network.',
        3: 'Without SecureCAN, the vehicle accepts the unauthorized commands/problems without warning the owner.',
        4: 'With SecureCAN, authentication validation is requested to verify the origin of commands.',
        5: 'Authentication fails. SecureCAN blocks access and flags the threat in the vehicle log.',
      },
      2: { // OBD Attack
        1: 'Vehicle is operating normally. OBD port is idle and telemetry matches standard operating baselines.',
        2: 'An unauthorized hardware device (e.g. hacking tool) is plugged directly into the physical OBD-II port under the dash.',
        3: 'Without SecureCAN, the diagnostic network grants full access immediately. The owner/system is completely unaware.',
        4: 'With SecureCAN, the system intercepts the hardware connection and immediately requests authentication credentials.',
        5: 'Authentication fails. Access to internal networks is completely blocked, and a critical threat log is broadcast.',
      },
      3: { // CAN Injection
        1: 'Normal activity on the primary CAN Bus line. Standard message traffic is moving between the BCM and ECU.',
        2: 'Malicious spoofed packets are injected onto the CAN bus to command the vehicle to unlock/start.',
        3: 'Without SecureCAN, the vehicle blindly executes the fake command (e.g. door unlocked, brakes disabled). No threat is detected.',
        4: 'With SecureCAN, the CAN firewall verifies the cryptographic signature of every incoming packet in real-time.',
        5: 'SecureCAN firewall drops the signatureless packets instantly, preventing the attack from executing.',
      },
      4: { // ECU Replacement
        1: 'ABS ECU is present and verified with a unique cryptographic fingerprint.',
        2: 'An attacker replaces the original ABS ECU with a counterfeit or modified physical module.',
        3: 'Without SecureCAN, the car accepts the new module. The vehicle starts normally but operates with compromised firmware.',
        4: 'With SecureCAN, during network startup, the system compares the new ECU fingerprint with the secure ledger.',
        5: 'ECU Integrity Mismatch is flagged. SecureCAN isolates the module and restricts vehicle startup.',
      },
      5: { // Service Scam
        1: 'Mechanic claims your vehicle ABS ECU has been replaced during service and demands payment.',
        2: 'Without SecureCAN, there is no verified log or baseline to check, leaving the owner unable to verify the claim.',
        3: 'With SecureCAN, the owner opens the verified maintenance history ledger on their mobile device.',
        4: 'SecureCAN compares the current hardware signature with the previous profile and verifies: "No physical replacement detected".',
        5: 'Scam successfully blocked. SecureCAN proves the mechanic did not replace the ECU.',
      },
      6: { // Battery Failure
        1: 'High-voltage battery is operating at 100% health. Cell voltages are balanced.',
        2: 'Over time, specific battery cells degrade silently, reducing the battery capacity.',
        3: 'Without SecureCAN, the vehicle fails to start unexpectedly on a cold morning, leaving the driver stranded.',
        4: 'With SecureCAN, continuous health monitoring tracks individual cell cycles and builds a degradation curve.',
        5: 'SecureCAN issues a proactive alert: "Battery replacement recommended within 180 days".',
      },
      7: { // Sensor Failure
        1: 'All 15 vehicle telemetry sensors are reporting 100% active signals.',
        2: 'A critical wheel speed sensor goes offline due to road debris damage.',
        3: 'Without SecureCAN, the driver only realizes the fault when the ABS fails to engage during hard braking.',
        4: 'With SecureCAN, the system detects the sensor signal drop instantly and notifies the control unit.',
        5: 'Alert: "Wheel speed sensor offline". SecureCAN activates safe backup limits immediately.',
      },
      8: { // Physical Tampering
        1: 'BCM compartment is secure and monitored.',
        2: 'An intruder physically tampers with the BCM wiring harness.',
        3: 'Without SecureCAN, the vehicle does not flag the hardware modification.',
        4: 'With SecureCAN, physical security loops verify the harness impedance.',
        5: 'SecureCAN alerts owner and logs the physical tampering attempt.',
      }
    };

    return descMap[scId]?.[step] || 'No description available for this step.';
  };

  const getStepAlert = (scId, step) => {
    if (step === 3) {
      return (
        <div className="alert-banner threat">
          <strong>⚠️ VULNERABILITY DETECTED</strong>
          <br />
          No protection active. The action was accepted by the car without notification.
        </div>
      );
    }
    if (step === 5) {
      return (
        <div className="alert-banner secure">
          <strong>🛡️ SECURECAN RESPONSE</strong>
          <br />
          Threat detected and successfully mitigated. Security logs updated.
        </div>
      );
    }
    return null;
  };

  const getComparisonText = (scId, withSecureCan) => {
    const compMap = {
      1: {
        false: 'No alert generated. The vehicle remains vulnerable to key fob replay/relay commands.',
        true: 'SecureCAN blocks the unauthorized commands immediately and logs the signature failure.'
      },
      2: {
        false: 'Attacker gains full diagnostics network access. Can flash arbitrary ECU code.',
        true: 'OBD connection requires cryptographic handshake. Hacking device is blocked.'
      },
      3: {
        false: 'Spoofed engine and braking signals are executed, risking loss of vehicle control.',
        true: 'Cryptographic message verification drops unauthorized frames instantly.'
      },
      4: {
        false: 'Counterfeit ABS ECU accepted. Compromised brake control is hidden from driver.',
        true: 'Secure boot stops the engine from starting when unauthorized hardware is detected.'
      },
      5: {
        false: 'Scam succeeds. Driver cannot verify if parts were actually replaced.',
        true: 'Digital twin validates part fingerprints, proving no ECU swap occurred.'
      },
      6: {
        false: 'Silent degradation leads to unexpected starter battery or main pack failure.',
        true: 'Predictive analytics forecast battery failure months in advance.'
      },
      7: {
        false: 'ABS failure occurs without warning during emergency braking maneuver.',
        true: 'Sensor signal drop is instantly routed to fallback mode to protect the vehicle.'
      },
      8: {
        false: 'Intruder modifies BCM without triggering alarm. Car can be hotwired.',
        true: 'Physical tamper circuit disables starting sequence and notifies owner.'
      }
    };
    return compMap[scId]?.[withSecureCan] || '';
  };

  return (
    <aside className="info-panel">
      {selectedComponent ? (
        <div className="flex flex-col gap-md">
          <div className="flex justify-between items-center">
            <div className="panel-section-title">Component Inspector</div>
            <button className="btn btn-danger btn-small" onClick={() => setSelectedComponent(null)}>Close</button>
          </div>
          <div className="card">
            <div className="card-title">{selectedInfo.name}</div>
            <p className="text-sm text-secondary mt-sm">{selectedInfo.desc}</p>
            <div className="mt-md flex flex-col gap-xs">
              <div className="text-xs text-muted">Status: <span className="text-green">{selectedInfo.status}</span></div>
              {selectedInfo.baud && <div className="text-xs text-muted">Baud Rate: <span className="text-blue">{selectedInfo.baud}</span></div>}
              {selectedInfo.temp && <div className="text-xs text-muted">Temperature: <span className="text-blue">{selectedInfo.temp}</span></div>}
              {selectedInfo.voltage && <div className="text-xs text-muted">Voltage: <span className="text-blue">{selectedInfo.voltage}</span></div>}
              {selectedInfo.hash && <div className="text-xs text-muted">Fingerprint: <span className="text-yellow">{selectedInfo.hash}</span></div>}
            </div>
          </div>
        </div>
      ) : activeTab === 'health' ? (
        <div className="flex flex-col gap-md">
          <div className="panel-section-title">Vehicle Health Status</div>
          <div className="card">
            <div className="card-title">Overall Score</div>
            <div className="card-value green">92%</div>
            <div className="progress-bar"><div className="progress-fill green" style={{ width: '92%' }}></div></div>
          </div>
          <div className="card">
            <div className="card-title">Critical Warnings</div>
            <div className="alert-banner warning">
              ⚠️ Battery capacity degraded to 72%. Replacement recommended soon.
            </div>
          </div>
          <div className="card">
            <div className="card-title">ECU Security</div>
            <p className="text-xs text-secondary">All 7 primary ECUs cryptographically signed and verified.</p>
          </div>
        </div>
      ) : (
        renderScenarioStepContent()
      )}
    </aside>
  );
}
