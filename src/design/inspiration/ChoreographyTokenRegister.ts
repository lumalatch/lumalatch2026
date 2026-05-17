export interface IMotionToken {
  cubicBezier: string;
  durationSeconds: number;
  breakoutTorqueMultiplier: number;
}

export interface IChoreographyRegister {
  scrollInertiaProfile: {
    nominalState: IMotionToken;
    dynamicLoadingState: IMotionToken;
    catastrophicPeakState: IMotionToken;
  };
  opticalTransitions: {
    chronophotographicSnap: string;
    lensDistortionCurve: string;
  };
}

export const ChoreographyTokenRegister: IChoreographyRegister = {
  scrollInertiaProfile: {
    nominalState: {
      cubicBezier: "cubic-bezier(0.25, 1, 0.5, 1)", // Smooth, linear breakout curves
      durationSeconds: 0.85,
      breakoutTorqueMultiplier: 1.0
    },
    dynamicLoadingState: {
      cubicBezier: "cubic-bezier(0.76, 0, 0.24, 1)", // Sharp industrial resistance curve
      durationSeconds: 1.40,
      breakoutTorqueMultiplier: 3.5
    },
    catastrophicPeakState: {
      cubicBezier: "cubic-bezier(0.88, 0, 0.12, 1)", // Strict, high-mass material deceleration
      durationSeconds: 2.10,
      breakoutTorqueMultiplier: 8.0
    }
  },
  opticalTransitions: {
    chronophotographicSnap: "steps(1, end)", // Discards transitional frames to snap states instantly
    lensDistortionCurve: "cubic-bezier(0.33, 1, 0.68, 1)" // Non-linear macro barrel stretching curve
  }
};