import React from 'react';

export const KinematicsScrollPathFallback = () => {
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
      {/* 100mm Forensic Camera Lens Grid Matrix */}
      <div style={{
        position: 'absolute',
        width: '120%',
        height: '120%',
        backgroundImage: `
          linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        backgroundPosition: 'center',
        transform: 'perspective(500px) rotateX(60deg) scale(1.5)',
        opacity: 0.7,
        zIndex: 1
      }} />

      {/* 520.4nm Spline Track Vector Geometry */}
      <svg 
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          zIndex: 2,
          pointerEvents: 'none'
        }}
        viewBox="0 0 1920 1080"
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Core Non-Linear Flight Path */}
        <path 
          d="M-100,540 C400,200 800,880 1300,400 C1600,100 1800,900 2100,540" 
          stroke="#B4FFC8" 
          strokeWidth="1.5"
          strokeDasharray="4 12"
          opacity="0.85"
        />
        
        {/* Compressed Tangent Intersection Lines */}
        <line x1="610" y1="200" x2="610" y2="880" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        <line x1="1240" y1="200" x2="1240" y2="880" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />

        {/* Camera Target Focal Point Node */}
        <circle cx="985" cy="512" r="6" fill="#B4FFC8" />
        <circle cx="985" cy="512" r="18" stroke="#B4FFC8" strokeWidth="1" opacity="0.3" />
      </svg>

      {/* Absolute Perimeter Calibration Readouts */}
      <div style={{
        position: 'absolute',
        top: '40px',
        left: '40px',
        color: '#F5F5F5',
        fontSize: '10px',
        letterSpacing: '0.18em',
        zIndex: 3,
        opacity: 0.4
      }}>
        <div>REF_TARGET: PATH_TRACK_01</div>
        <div>LENS_PROV: 100MM_MACRO_FORENSIC</div>
      </div>

      <div style={{
        position: 'absolute',
        bottom: '40px',
        right: '40px',
        color: '#B4FFC8',
        fontSize: '10px',
        letterSpacing: '0.18em',
        zIndex: 3,
        textAlign: 'right'
      }}>
        <div>M12_BARREL_DISTORTION: <span style={{color: '#F5F5F5'}}>0.035</span></div>
        <div>CAM_FOV_CLAMP: <span style={{color: '#F5F5F5'}}>45 DEG</span></div>
      </div>

      {/* Focal Plane Measurement Bounds */}
      <div style={{
        position: 'absolute',
        width: '300px',
        height: '1px',
        backgroundColor: 'rgba(180, 255, 200, 0.4)',
        top: '512px',
        left: '835px',
        zIndex: 3
      }}>
        <div style={{
          position: 'absolute',
          top: '-15px',
          left: '0',
          fontSize: '9px',
          color: '#B4FFC8',
          letterSpacing: '0.1em'
        }}>
          FOCAL_PLANE_DEPTH: 0.1mm
        </div>
      </div>
    </div>
  );
};