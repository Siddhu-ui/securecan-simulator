import React from 'react';

export default function SimulationController({ scenes, currentScene, simulationState, onStart, onReset }) {
  const currentSceneData = scenes.find((s) => s.id === currentScene);

  return (
    <div className="sim-controller">
      <div className="scene-indicator">
        {scenes.map((scene) => (
          <span
            key={scene.id}
            className={
              'scene-dot' +
              (scene.id === currentScene ? ' active' : '') +
              (scene.id < currentScene ? ' completed' : '')
            }
            title={scene.name}
          />
        ))}
      </div>

      <span className="scene-label">
        {currentSceneData ? currentSceneData.name : ''}
      </span>

      <button className="btn btn-danger btn-small" onClick={onReset}>
        🔄 Reset
      </button>
    </div>
  );
}
