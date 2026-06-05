import React from 'react';

export default function BottomPanel({
  currentStep,
  setCurrentStep,
  onReset,
  activeScenario
}) {
  const steps = [
    { label: 'Parked', range: [1, 2] },
    { label: 'Approach', range: [3] },
    { label: 'OBD Access', range: [4, 5] },
    { label: 'CAN Injection', range: [6] },
    { label: 'Escalation', range: [7] },
    { label: 'Detection', range: [8] },
    { label: 'Analysis', range: [9] },
    { label: 'Response', range: [10] },
    { label: 'User Alert', range: [11] },
    { label: 'Resolution', range: [12, 15] }
  ];

  const handleNext = () => {
    if (currentStep < 15) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isTimelineStepActive = (stepItem) => {
    const [start, end] = stepItem.range;
    if (end) {
      return currentStep >= start && currentStep <= end;
    }
    return currentStep === start;
  };

  const isTimelineStepCompleted = (stepItem) => {
    const [start, end] = stepItem.range;
    const finalVal = end || start;
    return currentStep > finalVal;
  };

  return (
    <footer className="presenter-bar">
      <div className="presenter-upper">
        <div className="presenter-nav">
          <button
            className="btn"
            onClick={handlePrev}
            disabled={currentStep === 1}
          >
            ← Previous Step
          </button>
          <button
            className="btn btn-primary"
            onClick={handleNext}
            disabled={currentStep === 15}
          >
            Next Step →
          </button>
        </div>

        <div className="step-indicator">
          <span className="step-indicator-text">
            Step {currentStep} of 15
          </span>
        </div>

        <button className="btn btn-danger" onClick={onReset}>
          🔄 Reset Scenario
        </button>
      </div>

      <div className="attack-timeline">
        {steps.map((st, idx) => {
          const isActive = isTimelineStepActive(st);
          const isCompleted = isTimelineStepCompleted(st);
          return (
            <div
              key={idx}
              className={`timeline-step ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
            >
              <div className="timeline-dot"></div>
              <span className="timeline-label">{st.label}</span>
            </div>
          );
        })}
      </div>
    </footer>
  );
}
