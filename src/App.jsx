import { useState, useCallback, useEffect, useRef } from 'react'
import Header from './components/Header'
import WelcomeScreen from './components/WelcomeScreen'
import SimulationController from './components/SimulationController'
import SplitScreen from './components/SplitScreen'
import BottomPanel from './components/BottomPanel'
import ComparisonScreen from './components/ComparisonScreen'
import NarrationCard from './components/NarrationCard'

const SCENES = [
  { id: 1, name: 'Normal Vehicle Operation', duration: 6000 },
  { id: 2, name: 'Unauthorized OBD Access', duration: 7000 },
  { id: 3, name: 'CAN Injection Attack', duration: 7000 },
  { id: 4, name: 'ECU Replacement', duration: 7000 },
  { id: 5, name: 'Service Scam', duration: 7000 },
  { id: 6, name: 'Battery Degradation', duration: 7000 },
  { id: 7, name: 'Sensor Failure', duration: 6000 },
  { id: 8, name: 'Privacy Comparison', duration: 6000 },
  { id: 9, name: 'Final Comparison', duration: 0 },
]

const NARRATIONS = {
  1: 'Scene 1: Comparing baseline vehicle telemetry visibility',
  2: 'Scene 2: An attacker attempts to plug into the OBD-II port',
  3: 'Scene 3: Malicious CAN packets are injected into the network',
  4: 'Scene 4: The ABS ECU is physically swapped with a counterfeit',
  5: 'Scene 5: A mechanic falsely claims an ECU was replaced',
  6: 'Scene 6: Battery health silently degrades over time',
  7: 'Scene 7: A wheel speed sensor goes offline unexpectedly',
  8: 'Scene 8: Comparing how vehicle data is handled and stored',
  9: null,
}

export default function App() {
  const [presentationMode, setPresentationMode] = useState(false)
  const [simulationState, setSimulationState] = useState('idle') // idle | running | paused | finished
  const [currentScene, setCurrentScene] = useState(0)
  const [scenePhase, setScenePhase] = useState('intro') // intro | action | result
  const [threatsBlocked, setThreatsBlocked] = useState(0)
  const [eventLog, setEventLog] = useState([])
  const [activeAttack, setActiveAttack] = useState(null)
  const [bottomTab, setBottomTab] = useState('health')
  const timerRef = useRef(null)
  const phaseTimerRef = useRef(null)

  const speedMultiplier = presentationMode ? 1.5 : 1

  const addLogEntry = useCallback((type, message) => {
    const now = new Date()
    const ts = now.toLocaleTimeString('en-US', { hour12: false })
    setEventLog(prev => [{
      id: Date.now() + Math.random(),
      type,
      message,
      timestamp: ts,
    }, ...prev].slice(0, 50))
  }, [])

  const runScenePhases = useCallback((sceneId) => {
    // Phase 1: intro
    setScenePhase('intro')
    addLogEntry('info', `Scene ${sceneId}: ${SCENES[sceneId - 1].name} — Starting`)

    phaseTimerRef.current = setTimeout(() => {
      setScenePhase('action')
      addLogEntry('warning', `Scene ${sceneId}: Event triggered`)

      phaseTimerRef.current = setTimeout(() => {
        setScenePhase('result')

        // Add scene-specific log entries
        if (sceneId >= 2 && sceneId <= 4) {
          addLogEntry('threat', `Scene ${sceneId}: Attack detected on unprotected vehicle`)
          addLogEntry('secure', `Scene ${sceneId}: SecureCAN blocked the threat`)
          setThreatsBlocked(prev => prev + 1)
        } else if (sceneId === 5) {
          addLogEntry('secure', `Scene ${sceneId}: Service claim verified by SecureCAN`)
        } else if (sceneId === 6) {
          addLogEntry('warning', `Scene ${sceneId}: Battery degradation detected`)
          addLogEntry('secure', `Scene ${sceneId}: Predictive alert issued`)
        } else if (sceneId === 7) {
          addLogEntry('threat', `Scene ${sceneId}: Sensor failure detected`)
          addLogEntry('secure', `Scene ${sceneId}: Immediate alert sent`)
        }
      }, 2000 * speedMultiplier)
    }, 1800 * speedMultiplier)
  }, [addLogEntry, speedMultiplier])

  const advanceScene = useCallback(() => {
    setCurrentScene(prev => {
      const next = prev + 1
      if (next > SCENES.length) {
        setSimulationState('finished')
        addLogEntry('secure', 'Simulation complete — All scenarios demonstrated')
        return prev
      }
      if (next <= 8) {
        runScenePhases(next)
      }
      return next
    })
  }, [addLogEntry, runScenePhases])

  // Auto-advance timer
  useEffect(() => {
    if (simulationState !== 'running' || currentScene === 0) return
    const scene = SCENES[currentScene - 1]
    if (!scene || scene.duration === 0) return

    timerRef.current = setTimeout(() => {
      advanceScene()
    }, scene.duration * speedMultiplier)

    return () => clearTimeout(timerRef.current)
  }, [simulationState, currentScene, advanceScene, speedMultiplier])

  const startSimulation = useCallback(() => {
    setSimulationState('running')
    setCurrentScene(1)
    setThreatsBlocked(0)
    setEventLog([])
    setActiveAttack(null)
    addLogEntry('info', 'SecureCAN Simulation started')
    runScenePhases(1)
  }, [addLogEntry, runScenePhases])

  const resetSimulation = useCallback(() => {
    clearTimeout(timerRef.current)
    clearTimeout(phaseTimerRef.current)
    setSimulationState('idle')
    setCurrentScene(0)
    setScenePhase('intro')
    setThreatsBlocked(0)
    setEventLog([])
    setActiveAttack(null)
  }, [])

  const triggerManualAttack = useCallback((attackType) => {
    if (activeAttack) return
    setActiveAttack(attackType)
    addLogEntry('threat', `Manual attack: ${attackType}`)
    addLogEntry('secure', `SecureCAN: ${attackType} — Blocked & logged`)
    setThreatsBlocked(prev => prev + 1)

    setTimeout(() => {
      setActiveAttack(null)
    }, 4000)
  }, [activeAttack, addLogEntry])

  const narration = NARRATIONS[currentScene] || null

  return (
    <div className={`app-container ${presentationMode ? 'presentation-mode' : ''}`}>
      <Header
        presentationMode={presentationMode}
        onTogglePresentation={() => setPresentationMode(p => !p)}
        simulationState={simulationState}
        threatsBlocked={threatsBlocked}
      />

      {simulationState === 'idle' ? (
        <WelcomeScreen onStart={startSimulation} />
      ) : currentScene === 9 ? (
        <ComparisonScreen onReset={resetSimulation} />
      ) : (
        <>
          <SimulationController
            scenes={SCENES}
            currentScene={currentScene}
            simulationState={simulationState}
            onStart={startSimulation}
            onReset={resetSimulation}
          />
          <SplitScreen
            currentScene={currentScene}
            scenePhase={scenePhase}
            threatsBlocked={threatsBlocked}
            activeAttack={activeAttack}
            presentationMode={presentationMode}
          />
          <BottomPanel
            bottomTab={bottomTab}
            setBottomTab={setBottomTab}
            eventLog={eventLog}
            currentScene={currentScene}
            scenePhase={scenePhase}
            onTriggerAttack={triggerManualAttack}
            activeAttack={activeAttack}
          />
        </>
      )}

      {narration && simulationState === 'running' && (
        <NarrationCard
          key={currentScene}
          sceneNumber={currentScene}
          text={narration}
          presentationMode={presentationMode}
        />
      )}
    </div>
  )
}
