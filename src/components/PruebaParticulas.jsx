import { Particles } from "@tsparticles/react";

export default function PruebaParticulas() {
  return (
    <div style={{ width: "100vw", height: "100vh", position: "fixed", inset: 0, zIndex: 9999, background: "#111" }}>
      <Particles
        id="tsparticles"
        options={{
          fullScreen: { enable: false },
          particles: {
            color: { value: "#fff" },
            number: { value: 60 },
            size: { value: 6 },
            move: { enable: true, speed: 2 },
            opacity: { value: 0.8 },
            links: { enable: true, color: "#fff", opacity: 0.4 }
          }
        }}
      />
    </div>
  );
}
