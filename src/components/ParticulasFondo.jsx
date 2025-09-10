// Componente de partículas animadas para fondo llamativo
import { Particles } from "@tsparticles/react";

export default function ParticulasFondo() {
  return (
    <Particles
      id="tsparticles"
      updateOnPropsChange={true}
      options={{
        fullScreen: { enable: false },
        background: {
          color: 'transparent',
        },
        fpsLimit: 60,
        interactivity: {
          events: {
            onHover: { enable: true, mode: 'repulse' },
            resize: true,
          },
          modes: {
            repulse: { distance: 120, duration: 0.4 },
          },
        },
        particles: {
          color: { value: ['#00C6FF', '#0072FF', '#fff', '#FF61A6'] },
          links: {
            color: '#fff',
            distance: 120,
            enable: true,
            opacity: 0.35,
            width: 2,
          },
          collisions: { enable: false },
          move: {
            direction: 'none',
            enable: true,
            outModes: { default: 'bounce' },
            random: true,
            speed: 1.5,
            straight: false,
          },
          number: { density: { enable: true, area: 800 }, value: 80 },
          opacity: { value: 0.85 },
          shape: { type: 'circle' },
          size: { value: { min: 4, max: 12 } },
        },
        detectRetina: true,
      }}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
