import React from 'react';
import { ScrollContainer } from './components/layout/ScrollContainer';
import { LumaLatchCanvas } from './components/canvas/LumaLatchCanvas';
import { TelemetryOverlay } from './components/hud/TelemetryOverlay';

export default function App() {
  return (
    <ScrollContainer>
      {({ velocity, progress }) => (
        <>
          {/* Layer 1: Fixed Background Scotopic Viewport Frame */}
          <LumaLatchCanvas currentVelocity={velocity} />
          
          {/* Layer 2: Monospace Interactive Lab Hud Overlays */}
          <TelemetryOverlay scrollVelocity={velocity} currentProgress={progress} />
          
          {/* Layer 3: Invisible Scroll Height Scaffolding Container */}
          <div style={{ position: 'relative', zIndex: 5, pointerEvents: 'none' }}>
            {/* Scroll indicators or structural anchor pins go here */}
          </div>
        </>
      )}
    </ScrollContainer>
  );
}