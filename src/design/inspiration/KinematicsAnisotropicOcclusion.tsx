import React from 'react';

export const KinematicsAnisotropicOcclusion = () => {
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
      {/* Weave Pattern Interlocking Grid Wireframe */}
      <div style={{
        width: '480px',
        height: '160px',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        transform: 'rotateX(30deg) rotateY(-20deg)'
      }}>
        {/* Blocked Fiber Facets (Matte Charcoal Threads) */}
        {[...Array(4)].map((_, i) => (
          <div key={i} style={{
            borderRight: '1px solid rgba(255, 255, 255, 0.03)',
            backgroundColor: '#111111',
            position: 'relative',
            display: 'flex',
            alignItems: 'flex-end',
            padding: '10px',
            fontSize: '8px',
            color: 'rgba(255,255,255,0.2)',
            letterSpacing: '0.05em'
          }}>
            {/* Caged Light Egress Slits (The "V" shaped gaps where 520.4nm slips out) */}
            <div style={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              width: '4px',
              height: '30px',
              backgroundColor: '#B4FFC8',
              boxShadow: '0 0 4px rgba(180, 255, 200, 0.4)'
            }} />
            THREAD_0{i+1}
          </div>
        ))}
      </div>

      {/* Forensic Isolation Metrics */}
      <div style={{
        position: 'absolute',
        bottom: '40px',
        right: '40px',
        fontSize: '10px',
        letterSpacing: '0.18em',
        textAlign: 'right',
        color: '#F5F5F5',
        opacity: 0.4
      }}>
        <div>SECONDARY_BOUNCE_SUPPRESSION: INSTANTIATED</div>
        <div>INTERNAL_SHADOW_MAPPING: ABSOLUTE #050505 BLACK</div>
      </div>
    </div>
  );
};