export interface ICameraPath {
  x: number;
  y: number;
  z: number;
  fov: number;
}

export interface IViewportState {
  id: string;
  scroll_range: [number, number];
  camera_path: ICameraPath;
  hud_telemetry_label: string;
}

export interface IMotionArchitecture {
  project_metadata: {
    system_id: string;
    aesthetic_protocol: string;
    scotopic_target_wavelength: string;
    base_chroma_hex: string;
  };
  kinetic_scroll_engine: {
    driver: string;
    damping: number;
    elasticity: number;
  };
  interface_choreography: {
    viewport_states: IViewportState[];
  };
}