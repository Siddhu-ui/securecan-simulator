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

  const componentSpecs = {
    obd: { name: 'OBD-II Interface', spec: 'ISO 15031-5 compliant physical network tap.' },
    engine: { name: 'Powertrain Inverter', spec: 'High-voltage motor driver ECU.' },
    battery: { name: 'Energy Management', spec: 'BMS cell-balancer controller.' },
    abs: { name: 'Stability ECU', spec: 'Dynamic traction/anti-lock logic unit.' },
    bcm: { name: 'Body Control Module', spec: 'Central cabin lighting & locking network.' },
    sensor: { name: 'Sensor Array', spec: '15 redundancy monitoring lines.' }
  };

  const selectedSpec = selectedComponent ? componentSpecs[selectedComponent] : null;

  return (
    <aside className="info-panel">
      {selectedSpec ? (
        <div className="flex flex-col gap-md">
          <div className="flex justify-between items-center">
            <span className="panel-section-title">Component Spec</span>
            <button className="btn btn-danger btn-small" onClick={() => setSelectedComponent(null)}>✕</button>
          </div>
          <div className="card">
            <div className="card-title">{selectedSpec.name}</div>
            <p className="text-xs text-secondary mt-sm">{selectedSpec.spec}</p>
          </div>
        </div>
      ) : activeTab === 'health' ? (
        <div className="flex flex-col gap-md">
          <div className="panel-section-title">Telemetry Summary</div>
          <div className="card">
            <div className="card-title">CAN Node Status</div>
            <p className="text-xs text-secondary">All 7 primary ECUs validated and active.</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-md">
          <div className="panel-section-title">Active Telemetry</div>
          <div className="card">
            <div className="card-title">Telemetry Stream</div>
            <p className="text-xs text-secondary">
              {currentStep === 15
                ? 'Scenario Complete. Security report generated.'
                : `Receiving CAN traffic logs. Vehicle telemetry stable.`}
            </p>
          </div>
        </div>
      )}
    </aside>
  );
}
