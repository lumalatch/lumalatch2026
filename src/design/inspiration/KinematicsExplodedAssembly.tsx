import React from 'react';

export const KinematicsExplodedAssembly = () => {
  return (
    <div style={{
      width: '100%',
      height: '100vh',
      backgroundColor: '#050505',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '40px',
      position: 'relative',
      fontFamily: 'JetBrains Mono, monospace',
      color: '#F5F5F5',
      overflow: 'hidden'
    }}>
      {/* Structural Disassembly Axis Marks */}
      <div style={{ position: 'absolute', left: '50%', top: '10%', bottom: '10%', width: '1px', backgroundColor: 'rgba(255,255,255,0.05)', strokeDasharray: '2 4', zIndex: 1 }} />
      
      {/* Macro Telemetry Header Block */}
      <div style={{ fontSize: '10px', letterSpacing: '0.18em', opacity: 0.4, zIndex: 2 }}>
        <div>DECONSTRUCT_TARGET // AXIAL_EGRESS_70_30</div>
        <div>SCALE_01: MACRO_WEAVE_SPLIT</div>
      </div>

      {/* Programmatic Graphic Mock representing the Sheath-to-Core Boundary */}
      <div style={{
        width: '400px',
        height: '240px',
        margin: 'auto',
        border: '1px dashed rgba(180, 255, 200, 0.2)',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2
      }}>
        {/* Layer 01: Opaque Outer Nylon Webbing Shell */}
        <div style={{
          position: 'absolute',
          width: '80%',
          height: '60px',
          backgroundColor: '#111111',
          border: '1px solid rgba(255,255,255,0.1)',
          transform: 'translateY(-40px) skewX(-45deg)',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: '20px',
          fontSize: '9px',
          letterSpacing: '0.1em',
          color: 'rgba(255,255,255,0.4)'
        }}>
          OUTER_SHEATH_ALBEDO_0.05 [MATTE_BLACK]
        </div>

        {/* Layer 02: Caged Volumetric Phosphor Core */}
        <div style={{
          position: 'absolute',
          width: '80%',
          height: '60px',
          border: '1px solid #B4FFC8',
          boxShadow: 'inset 0 0 10px rgba(180,255,200,0.1)',
          transform: 'translateY(40px) skewX(-45deg)',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: '20px',
          fontSize: '9px',
          letterSpacing: '0.1em',
          color: '#B4FFC8'
        }}>
          INTERNAL_CORE_EMISSION [520.4nm_LUM_300]
        </div>
      </div>

      {/* Axis Parameters Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', letterSpacing: '0.18em', zIndex: 2 }}>
        <div>EXPLODED_DELTA_Y: <span style={{ color: '#B4FFC8' }}>80px</span></div>
        <div>M13_STENCIL_WIPE_PLANE: <span style={{ color: '#B4FFC8' }}>45_DEG_SHEAR</span></div>
      </div>
    </div>
  );
};