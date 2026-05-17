import React from 'react';

export const KinematicsLensDistortion = () => {
  return (
    <div style={{
      width: '100%',
      height: '100vh',
      backgroundColor: '#050505',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      fontFamily: 'JetBrains Mono, monospace',
      overflow: 'hidden'
    }}>
      {/* Target Optics Outer Reticle */}
      <div style={{
        position: 'absolute',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        border: '1px solid rgba(255, 255, 255, 0.03)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1
      }}>
        {/* Inner Focal Core Limit Ring */}
        <div style={{
          width: '280px',
          height: '280px',
          borderRadius: '50%',
          border: '1px dashed rgba(180, 255, 200, 0.15)',
          position: 'relative'
        }} />
      </div>

      {/* Optical Distortion Coordinate Graph */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        zIndex: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {/* X-Axis Focal Beam */}
        <div style={{ width: '40%', height: '1px', backgroundColor: 'rgba(255, 255, 255, 0.05)', position: 'absolute' }} />
        {/* Y-Axis Focal Beam */}
        <div style={{ width: '1px', height: '40%', backgroundColor: 'rgba(255, 255, 255, 0.05)', position: 'absolute' }} />
      </div>

      {/* Telemetry Markers Map */}
      <div style={{
        position: 'absolute',
        top: '40px',
        right: '40px',
        fontSize: '10px',
        letterSpacing: '0.18em',
        textAlign: 'right',
        color: '#F5F5F5',
        opacity: 0.4
      }}>
        <div>OPTICAL_POST_COMPOSER // DEVIATION_PASSTHROUGH</div>
        <div>BARREL_MULTIPLIER: <span style={{ color: '#B4FFC8' }}>k = -0.035</span></div>
      </div>

      <div style={{
        position: 'absolute',
        bottom: '40px',
        left: '40px',
        fontSize: '10px',
        letterSpacing: '0.18em',
        color: '#F5F5F5',
        opacity: 0.4
      }}>
        <div>V12_DIORAMA_RADIAL_FRINGE: TRUE</div>
        <div>AXIAL_DEPTH_LIMIT: 0.1mm - 5.0mm</div>
      </div>
    </div>
  );
};