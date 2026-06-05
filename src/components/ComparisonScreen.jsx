import React from 'react';

const features = [
  'Cyber Attack Detection',
  'OBD Port Protection',
  'CAN Bus Firewall',
  'ECU Verification',
  'Part Theft Detection',
  'Maintenance Monitoring',
  'Service Scam Verification',
  'Privacy Protection',
];

const AnimatedCheck = () => (
  <span className='animated-check'>
    <svg viewBox='0 0 24 24' fill='none' stroke='#00e676' strokeWidth='3' strokeLinecap='round' strokeLinejoin='round'>
      <path className='checkmark-path' d='M4 12 L10 18 L20 6' />
    </svg>
  </span>
);

const AnimatedCross = () => (
  <span className='animated-cross'>
    <svg viewBox='0 0 24 24' fill='none' stroke='#ff1744' strokeWidth='3' strokeLinecap='round' strokeLinejoin='round'>
      <path className='cross-path' d='M6 6 L18 18' />
      <path className='cross-path' d='M18 6 L6 18' />
    </svg>
  </span>
);

export default function ComparisonScreen({ onReset }) {
  return (
    <div className='comparison-screen'>
      <h2>
        The <span>SecureCAN</span> Advantage
      </h2>

      <table className='comparison-table'>
        <thead>
          <tr>
            <th>Feature</th>
            <th>Without SecureCAN</th>
            <th>With SecureCAN</th>
          </tr>
        </thead>
        <tbody>
          {features.map((feature, index) => (
            <tr
              key={feature}
              style={{
                animation: 'fadeInUp 0.5s ease forwards',
                animationDelay: `${index * 0.12}s`,
                opacity: 0,
              }}
            >
              <td>{feature}</td>
              <td>
                <AnimatedCross />
              </td>
              <td>
                <AnimatedCheck />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className='btn btn-primary' onClick={onReset}>
        🔄 Restart Simulation
      </button>

      <p style={{ marginTop: '1.5rem', color: '#888', fontSize: '0.9rem' }}>
        SecureCAN — Because your vehicle deserves better security.
      </p>
    </div>
  );
}
