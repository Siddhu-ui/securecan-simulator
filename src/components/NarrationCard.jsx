import React, { useState, useEffect } from 'react';

export default function NarrationCard({ sceneNumber, text, presentationMode }) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    setVisible(true);
    setFading(false);

    const delay = presentationMode ? 6000 : 4000;

    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, delay - 600);

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, delay);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [sceneNumber, text, presentationMode]);

  if (!visible || !text) return null;

  return (
    <div
      className="narration-card"
      style={{
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.6s ease-out',
      }}
    >
      <div className="scene-number" style={{ color: '#3b82f6' }}>
        🎬 SCENE {sceneNumber}
      </div>
      <div className="narration-text">{text}</div>
    </div>
  );
}
