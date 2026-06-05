import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import VehicleTwin from './components/VehicleTwin';
import InfoPanel from './components/InfoPanel';
import BottomPanel from './components/BottomPanel';
import WelcomeScreen from './components/WelcomeScreen';

const SCENARIOS = [
  { id: 1, name: 'Vehicle Theft', icon: '🚗' },
  { id: 2, name: 'OBD Attack', icon: '🔌' },
  { id: 3, name: 'CAN Injection', icon: '💉' },
  { id: 4, name: 'ECU Replacement', icon: '💾' },
  { id: 5, name: 'Service Scam', icon: '🔧' },
  { id: 6, name: 'Battery Failure', icon: '🔋' },
  { id: 7, name: 'Sensor Failure', icon: '🚨' },
  { id: 8, name: 'Physical Tampering', icon: '🛠️' }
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
            </section>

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
