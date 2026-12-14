'use client'

import { ShaderGradient, ShaderGradientCanvas } from '@shadergradient/react'

/* The hero's light, from shadergradient.co: a slow 3D plane in Detent's blue and rose, sinking into a deep violet,
   with film grain. Loaded only on this page, after first paint. */
export default function HeroGradient({ still = false }: { still?: boolean }) {
  return (
    <ShaderGradientCanvas style={{ position: 'absolute', inset: 0 }} pixelDensity={1} fov={45} pointerEvents="none">
      <ShaderGradient
        type="plane"
        animate={still ? 'off' : 'on'}
        uSpeed={0.22}
        uStrength={3.6}
        uDensity={1.3}
        uFrequency={5.5}
        uAmplitude={1}
        positionX={-1.4}
        positionY={0}
        positionZ={0}
        rotationX={0}
        rotationY={10}
        rotationZ={50}
        color1="#3d5cff"
        color2="#ff5c8a"
        color3="#160a33"
        reflection={0.1}
        brightness={1.15}
        cAzimuthAngle={180}
        cPolarAngle={90}
        cDistance={3.6}
        cameraZoom={1}
        lightType="3d"
        envPreset="city"
        grain="on"
      />
    </ShaderGradientCanvas>
  )
}
