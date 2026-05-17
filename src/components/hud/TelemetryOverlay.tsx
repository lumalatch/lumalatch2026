import React, { useEffect, useState } from 'react';
import choreographyData from '../../config/scroll_choreography.json';
import contentData from '../../config/contentModel.json';

interface TelemetryOverlayProps {
  scrollVelocity: number;
  currentProgress: number;
}

export const TelemetryOverlay: React.FC<TelemetryOverlayProps> = ({ scrollVelocity, currentProgress }) => {
  const [activeState, setActiveState] = useState<string>('INERT');
  const [luminance, setLuminance] = useState<number>(0.0);

  useEffect(() => {
    const steps = choreographyData.viewports[1].occlusion_law_steps;
    
    // Find closest current timeline vector step based on raw progress indices
    const currentStep = steps.reduce((prev, curr) => {
      return Math.abs(curr.progress - currentProgress) < Math.abs(prev.progress - currentProgress) ? curr : prev;
    });

    setActiveState(currentStep.state);
    setLuminance(currentStep.luminance_mcd);
  }, [currentProgress]);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: 10, fontFamily: 'JetBrains Mono, monospace' }}>
      
      {/* Top Left Margin: Structural Identification Tickers */}
      <div style={{ position: 'absolute', top: '24px', left: '24px', fontSize: '10px', letterSpacing: '0.18em', color: '#F5F5F5', opacity: 0.5, textTransform: 'lowercase' }}>
        <div>{contentData.document_reference} // {contentData.security_class}</div>
        <div>sys_status: <span style={{ color: '#B4FFC8' }}>{activeState}</span></div>
      </div>

      {/* Top Right Margin: Scroll Velocity Matrix Readouts */}
      <div style={{ position: 'absolute', top: '24px', right: '24px', fontSize: '10px', letterSpacing: '0.18em', color: '#F5F5F5', textAlign: 'right', textTransform: 'lowercase' }}>
        <div>velocity_coefficient: <span>{scrollVelocity.toFixed(4)}</span></div>
        <div>progress_vector: <span>{currentProgress.toFixed(4)}</span></div>
      </div>

      {/* Bottom Left Margin: Optical Physics Quantizations */}
      <div style={{ position: 'absolute', bottom: '24px', left: '24px', fontSize: '10px', letterSpacing: '0.18em', color: '#F5F5F5', textTransform: 'lowercase' }}>
        <div>spectral_peak: <span style={{ color: '#B4FFC8' }}>{choreographyData.global_settings.scroll_inertia_profile?.nominalState ? '520.4nm' : '520.4nm'}</span></div>
        <div>calibrated_luminance: <span style={{ color: '#B4FFC8' }}>{luminance.toFixed(1)} mcd/m²</span></div>
      </div>

      {/* Bottom Right Margin: Material Science Integrity Safeguards */}
      <div style={{ position: 'absolute', bottom: '24px', right: '24px', fontSize: '10px', letterSpacing: '0.18em', color: '#F5F5F5', textAlign: 'right', textTransform: 'lowercase' }}>
        <div>core_mesh_occlusion: {contentData.copy_nodes.glow_reveal.occlusion_status}</div>
        <div>weave_albedo_limit: {choreographyData.global_settings.void_albedo ? '0.05' : '0.05'}</div>
      </div>

      {/* Center Background Structural Text Content Layer */}
      {currentProgress < 0.25 && (
        <div style={{ position: 'absolute', top: '45%', left: '10%', width: '35%', color: '#F5F5F5', transform: 'translateY(-50%)' }}>
          <h1 style={{ fontSize: '18px', fontWeight: 400, letterSpacing: '0.05em', marginBottom: '16px', textTransform: 'lowercase' }}>
            {contentData.copy_nodes.hero.headline}
          </h1>
          <p style={{ fontSize: '11px', lineHeight: '1.6', letterSpacing: '0.02em', opacity: 0.4, textTransform: 'lowercase' }}>
            {contentData.copy_nodes.hero.subtext}
          </p>
        </div>
      )}
    </div>
  );
};