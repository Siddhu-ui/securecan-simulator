import React from 'react';

export default function ComparisonScreen({ activeScenario, onReset }) {
  const comparisonData = {
    1: { // Vehicle Theft
      without: [
        '🔓 Door locks bypassed instantly via replay signal',
        '🔑 Unauthorized duplicate key commands accepted',
        '🤫 No warning generated or user notification',
        '🚗 Vehicle stolen within 45 seconds (100% loss)'
      ],
      with: [
        '🔐 Cryptographic signature verification challenged',
        '❌ Replayed duplicate key signal rejected',
        '🚨 User alerted via app alert notification',
        '🛡️ Vehicle ignition locked down (0% loss)'
      ]
    },
    2: { // OBD Attack
      without: [
        '🔓 Full gateway access granted to laptop tool',
        '🔍 Hacker scans internal vehicle command buses',
        '💾 Remote diagnostic flashing bypassed',
        '💀 Vehicle control systems fully compromised'
      ],
      with: [
        '🔑 Cryptographic handshake requested at port',
        '❌ Non-signed external connections dropped',
        '📝 Threat source and ID logged on secure firewall',
        '🛡️ Internal network isolated and secured'
      ]
    },
    3: { // ECU Replacement
      without: [
        '🔓 Counterfeit ABS ECU connected successfully',
        '👾 Malware code active on stability controllers',
        '🤫 Safety sensors bypassed silently',
        '🚨 Driver unaware of braking hazard'
      ],
      with: [
        '⚡ Secure boot hardware verification executed',
        '❌ Fingerprint mismatch flagged instantly',
        '🔒 Compromised ABS module fully isolated',
        '🛡️ Ignition disabled to prevent unsafe start'
      ]
    },
    4: { // Service Scam
      without: [
        '🔧 Mechanic falsely claims ECU replacement',
        '🤷 No hardware signature ledger is available',
        '📈 Fraudulent diagnostics accepted blindly',
        '💸 Driver billed $1,500 for fake parts'
      ],
      with: [
        '💾 Digital twin fetches cryptographic history',
        '🔍 Component signature matches original ledger',
        '❌ False claim detected and exposed',
        '🛡️ Genuine original part verified successfully'
      ]
    },
    5: { // Battery Failure
      without: [
        '📉 Silent cell capacity degradation occurs',
        '💀 Sudden battery shutdown on busy road',
        '🚗 Stranded and requiring emergency tow',
        '💸 Unexpected replacement and recovery fees'
      ],
      with: [
        '📊 Continuous impedance telemetry analyzed',
        '📈 Capacity degradation curve calculated',
        ' Proactive alert: "Replace in 180 days"',
        '🛡️ Scheduled replacement prevents failure'
      ]
    }
  };

  const data = comparisonData[activeScenario] || comparisonData[2];

  return (
    <div className="comparison-container">
      <div className="comparison-card without">
        <div className="comparison-title threat">Without SecureCAN</div>
        <div className="flex flex-col gap-md mt-md">
          {data.without.map((item, idx) => (
            <div key={idx} className="comparison-item text-secondary">
              <span className="comparison-icon">🔴</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="comparison-card with">
        <div className="comparison-title secure">With SecureCAN</div>
        <div className="flex flex-col gap-md mt-md">
          {data.with.map((item, idx) => (
            <div key={idx} className="comparison-item text-green">
              <span className="comparison-icon">🟢</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
