import React from 'react';

export default function BottomPanel({
  currentStep,
  setCurrentStep,
  onReset,
  activeScenario
}) {
  const steps = [1, 2, 3, 4, 5, 6];

  const handleNext = () => {
    if (currentStep < 6) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <footer className="presenter-bar">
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
          disabled={currentStep === 6}
        >
          Next Step →
        </button>
      </div>

      <div className="step-indicator">
        <span className="step-indicator-text">
          Step {currentStep} of 6
        </span>
        <div className="step-indicator-dots">
          {steps.map((s) => (
            <div
              key={s}
              className={`step-dot ${s === currentStep ? 'active' : ''} ${s < currentStep ? 'completed' : ''}`}
            ></div>
          ))}
        </div>
      </div>

      <button className="btn btn-danger" onClick={onReset}>
        🔄 Reset Scenario
      </button>
    </footer>
  );
}
