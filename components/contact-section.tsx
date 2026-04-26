"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, OrbitControls } from "@react-three/drei"
import { useRef } from "react"

function WireframeToothModel() {
  const groupRef = useRef<any>(null)

  useFrame((_state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.45
      groupRef.current.rotation.x = Math.sin(Date.now() * 0.0015) * 0.08
    }
  })

  return (
    <Float speed={1.1} rotationIntensity={0.32} floatIntensity={0.45}>
      <group ref={groupRef} scale={1.6}>
        <mesh position={[0, 0.52, 0]}>
          <sphereGeometry args={[0.78, 24, 24]} />
          <meshBasicMaterial color="#00f3ff" wireframe transparent opacity={0.7} />
        </mesh>
        <mesh position={[-0.28, -0.34, 0]} rotation={[0.2, 0.02, -0.18]}>
          <coneGeometry args={[0.3, 1.15, 16]} />
          <meshBasicMaterial color="#00f3ff" wireframe transparent opacity={0.7} />
        </mesh>
        <mesh position={[0.28, -0.34, 0]} rotation={[0.2, -0.02, 0.18]}>
          <coneGeometry args={[0.3, 1.15, 16]} />
          <meshBasicMaterial color="#00f3ff" wireframe transparent opacity={0.7} />
        </mesh>
      </group>
    </Float>
  )
}

export function ContactSection() {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#102136_0%,#03050b_100%)] px-4 py-20 text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <div className="h-[40rem] w-[40rem] rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 grid max-w-6xl gap-12 lg:grid-cols-2 items-center">
        {/* Animated Container Box with Image */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative flex justify-center"
        >
          {/* Container Box Animation */}
          <motion.div
            animate={{ 
              boxShadow: ["0px 0px 0px rgba(34,211,238,0)", "0px 0px 50px rgba(34,211,238,0.5)", "0px 0px 0px rgba(34,211,238,0)"],
              borderColor: ["rgba(34,211,238,0.2)", "rgba(34,211,238,0.9)", "rgba(34,211,238,0.2)"]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="relative overflow-hidden rounded-[2.5rem] border bg-white/5 p-8 backdrop-blur-xl"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-transparent to-blue-500/10 opacity-50" />
            <motion.div
               animate={{ y: [0, -15, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="relative z-10 flex h-[350px] w-[350px] items-center justify-center sm:h-[450px] sm:w-[450px]"
            >
              <Canvas camera={{ position: [0, 0.2, 4.5], fov: 40 }} className="drop-shadow-[0_0_25px_rgba(34,211,238,0.6)]">
                <WireframeToothModel />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
              </Canvas>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Content Box */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex flex-col space-y-6 rounded-[2rem] border border-cyan-100/20 bg-white/10 p-10 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
        >
          <div>
            <p className="text-sm tracking-[0.2em] text-cyan-400">CONNECT WITH US</p>
            <h2 className="mt-2 text-4xl font-bold text-white md:text-5xl">Book Your Cinematic Consultation</h2>
          </div>
          <p className="text-lg text-cyan-100/80">
            Experience the future of dental care. Get in touch with our specialist team for a transparent and precise smile transformation.
          </p>
          
          <div className="pt-4">
            <Button
              asChild
              size="lg"
              className="group relative overflow-hidden rounded-full bg-cyan-400 px-8 py-6 text-lg font-semibold text-slate-900 transition-all hover:scale-105 hover:bg-cyan-300 hover:shadow-[0_0_40px_rgba(34,211,238,0.6)]"
            >
              <a href="https://wa.me/918606050126" target="_blank" rel="noopener noreferrer">
                <span className="relative z-10 flex items-center gap-2">
                  Contact Us on WhatsApp
                  <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

