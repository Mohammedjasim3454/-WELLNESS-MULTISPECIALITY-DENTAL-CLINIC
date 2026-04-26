"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useMemo, useRef, useState } from "react"
import { useTheme } from "next-themes"
import { Canvas, useFrame } from "@react-three/fiber"
import { Environment, Float, OrbitControls, Sparkles } from "@react-three/drei"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"
import Lenis from "lenis"
import type { Group } from "three"
import {
  Baby,
  Bone,
  Braces,
  Brush,
  MessageCircle,
  PhoneCall,
  PlayCircle,
  ShieldPlus,
  Smile,
  SparklesIcon,
  Star,
  Syringe,
  WandSparkles,
} from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const services = [
  { title: "Implant Dentistry", desc: "Premium implant planning and restoration with precision-guided placement.", icon: SparklesIcon },
  { title: "Prosthodontics", desc: "Custom crowns, bridges, and full-mouth reconstruction for lasting function.", icon: Bone },
  { title: "Endodontics", desc: "Microscopic root canal therapy with pain-managed, tissue-conserving protocols.", icon: Syringe },
  { title: "Oral Surgery", desc: "Advanced surgical care with minimally invasive methods and fast recovery support.", icon: ShieldPlus },
  { title: "Orthodontics", desc: "Braces and aligner solutions designed for balanced bite correction and smile harmony.", icon: Braces },
  { title: "Periodontics", desc: "Specialized gum care and regenerative procedures to protect long-term oral health.", icon: Brush },
  { title: "Pedodontics", desc: "Kid-friendly dentistry in a calm environment focused on comfort and confidence.", icon: Baby },
  { title: "Cosmetic Dentistry", desc: "Smile design, whitening, and veneer enhancements with natural aesthetics.", icon: WandSparkles },
]

const doctors = [
  { role: "Chief Dental Surgeon", name: "Dr. Salih Varikkodan (BDS)", extra: "Reg No: 24011" },
  { role: "Orthodontist", name: "Dr. Sangeeth Gordil (MDS)", extra: "" },
  { role: "Endodontist & Conservative Dentist", name: "Dr. Bahul T.T. (MDS)", extra: "" },
  { role: "Oral & Maxillofacial Surgeon", name: "Dr. Jabir Kottammal (MDS)", extra: "" },
  { role: "Pedodontist", name: "Dr. Aswathy T. (MDS)", extra: "" },
]

function ToothModel() {
  const groupRef = useRef<Group>(null)

  useFrame((_state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.45
      groupRef.current.rotation.x = Math.sin(Date.now() * 0.0015) * 0.08
    }
  })

  return (
    <Float speed={1.1} rotationIntensity={0.32} floatIntensity={0.45}>
      <group ref={groupRef} scale={1.45}>
        <mesh castShadow position={[0, 0.52, 0]}>
          <sphereGeometry args={[0.78, 60, 60]} />
          <meshPhysicalMaterial color="#ffffff" transmission={0.3} roughness={0.08} metalness={0.18} clearcoat={1} clearcoatRoughness={0} />
        </mesh>
        <mesh castShadow position={[-0.28, -0.34, 0]} rotation={[0.2, 0.02, -0.18]}>
          <coneGeometry args={[0.3, 1.15, 44]} />
          <meshPhysicalMaterial color="#fbfeff" roughness={0.14} metalness={0.08} clearcoat={1} clearcoatRoughness={0} />
        </mesh>
        <mesh castShadow position={[0.28, -0.34, 0]} rotation={[0.2, -0.02, 0.18]}>
          <coneGeometry args={[0.3, 1.15, 44]} />
          <meshPhysicalMaterial color="#fbfeff" roughness={0.14} metalness={0.08} clearcoat={1} clearcoatRoughness={0} />
        </mesh>
      </group>
    </Float>
  )
}

function ToothCanvas() {
  return (
    <Canvas camera={{ position: [0, 0.18, 4.2], fov: 38 }} shadows>
      <ambientLight intensity={1.15} />
      <directionalLight position={[3, 3, 2]} intensity={1.9} castShadow />
      <Sparkles count={40} size={2.6} speed={0.3} opacity={0.65} color="#87dbff" scale={[6, 4, 6]} />
      <Environment preset="city" />
      <ToothModel />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6} />
    </Canvas>
  )
}

function FullTeethHeroAnimation() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <motion.div
        animate={{ scale: [1, 1.06, 1], opacity: [0.4, 0.7, 0.45] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute h-[72%] w-[72%] rounded-full bg-cyan-300/20 blur-3xl"
      />

      <motion.svg
        viewBox="0 0 900 560"
        className="relative h-[88%] w-[92%] drop-shadow-[0_0_50px_rgba(56,189,248,0.45)]"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <defs>
          <linearGradient id="archStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a5f3fc" />
            <stop offset="50%" stopColor="#e0faff" />
            <stop offset="100%" stopColor="#7dd3fc" />
          </linearGradient>
          <linearGradient id="toothSurface" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f8feff" />
            <stop offset="100%" stopColor="#d8f6ff" />
          </linearGradient>
          <radialGradient id="gumTint" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#0c4863" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#031421" stopOpacity="0.82" />
          </radialGradient>
          <filter id="cleanGlow">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse cx="450" cy="280" rx="330" ry="180" fill="url(#gumTint)" opacity="0.9" />
        <path
          d="M145 285 C250 170, 650 170, 755 285"
          fill="none"
          stroke="url(#archStroke)"
          strokeWidth="8"
          opacity="0.95"
          filter="url(#cleanGlow)"
        />
        <path
          d="M155 315 C265 418, 635 418, 745 315"
          fill="none"
          stroke="url(#archStroke)"
          strokeWidth="8"
          opacity="0.9"
          filter="url(#cleanGlow)"
        />

        {Array.from({ length: 12 }).map((_, index) => {
          const width = index === 5 || index === 6 ? 44 : index < 3 || index > 8 ? 30 : 36
          const x = 172 + index * 46
          const topY = 215 + Math.abs(5.5 - index) * 3.4
          return (
            <motion.g key={`upper-${index}`} animate={{ y: [0, -2, 0] }} transition={{ duration: 2.4, delay: index * 0.06, repeat: Infinity }}>
              <rect x={x} y={topY} width={width} height={84} rx="15" fill="url(#toothSurface)" stroke="#d8fbff" strokeWidth="2" />
              <path d={`M${x + width / 2} ${topY + 12} L${x + width / 2} ${topY + 74}`} stroke="#b8edf7" strokeWidth="0.9" opacity="0.55" />
            </motion.g>
          )
        })}

        {Array.from({ length: 12 }).map((_, index) => {
          const width = index === 5 || index === 6 ? 42 : index < 3 || index > 8 ? 28 : 34
          const x = 176 + index * 46
          const topY = 300 - Math.abs(5.5 - index) * 2.8
          return (
            <motion.g key={`lower-${index}`} animate={{ y: [0, 2, 0] }} transition={{ duration: 2.6, delay: index * 0.05, repeat: Infinity }}>
              <rect x={x} y={topY} width={width} height={72} rx="14" fill="url(#toothSurface)" stroke="#d8fbff" strokeWidth="2" />
              <path d={`M${x + width / 2} ${topY + 10} L${x + width / 2} ${topY + 62}`} stroke="#b8edf7" strokeWidth="0.9" opacity="0.5" />
            </motion.g>
          )
        })}

        <motion.rect
          x="120"
          y="120"
          width="660"
          height="320"
          fill="url(#archStroke)"
          opacity="0.11"
          animate={{ x: [120, 780, 120] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.svg>
    </div>
  )
}

function OpenMouthTeethAnimation() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_50%_45%,rgba(127,234,255,0.22),rgba(3,20,32,0.95)_75%)]">
      <motion.div
        animate={{ scale: [1, 1.02, 1], y: [0, -5, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
        className="flex h-full w-full items-center justify-center"
      >
        <motion.svg viewBox="0 0 960 620" className="h-[92%] w-[94%] drop-shadow-[0_0_60px_rgba(96,219,255,0.35)]">
          <defs>
            <linearGradient id="lipGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ff8ca5" />
              <stop offset="100%" stopColor="#cc4f6d" />
            </linearGradient>
            <linearGradient id="gumGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ff9cb3" />
              <stop offset="50%" stopColor="#ffb6c7" />
              <stop offset="100%" stopColor="#ff9cb3" />
            </linearGradient>
            <linearGradient id="toothGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e7f9ff" />
            </linearGradient>
          </defs>

          <ellipse cx="480" cy="300" rx="370" ry="210" fill="url(#lipGrad)" opacity="0.95" />
          <ellipse cx="480" cy="312" rx="300" ry="160" fill="#2d0712" />

          <motion.g animate={{ y: [0, -8, 0] }} transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}>
            <path d="M210 240 C305 170, 655 170, 750 240 C640 290, 320 290, 210 240 Z" fill="url(#gumGrad)" />
            {Array.from({ length: 12 }).map((_, i) => {
              const x = 235 + i * 40
              const w = i === 5 || i === 6 ? 36 : i < 3 || i > 8 ? 28 : 32
              return (
                <rect key={`u-${i}`} x={x} y={245} width={w} height={98} rx={12} fill="url(#toothGrad)" stroke="#d8eff8" strokeWidth="2.2" />
              )
            })}
          </motion.g>

          <motion.g animate={{ y: [0, 12, 0] }} transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}>
            <path d="M220 404 C318 455, 642 455, 740 404 C642 370, 318 370, 220 404 Z" fill="url(#gumGrad)" />
            {Array.from({ length: 12 }).map((_, i) => {
              const x = 238 + i * 40
              const w = i === 5 || i === 6 ? 34 : i < 3 || i > 8 ? 26 : 30
              return (
                <rect key={`l-${i}`} x={x} y={322} width={w} height={88} rx={11} fill="url(#toothGrad)" stroke="#d8eff8" strokeWidth="2.1" />
              )
            })}
          </motion.g>
        </motion.svg>
      </motion.div>

      <motion.div
        animate={{ x: ["-120%", "120%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-100/25 to-transparent blur-sm"
      />
    </div>
  )
}

function NeonToothAnimation() {
  return (
    <div className="relative flex h-44 w-44 items-center justify-center">
      <div className="absolute h-36 w-36 rounded-full bg-cyan-400/20 blur-2xl" />
      <div className="absolute h-28 w-28 rounded-full border border-cyan-200/20" />
      <motion.svg
        viewBox="0 0 200 220"
        className="relative h-full w-full"
        animate={{ y: [0, -7, 0], scale: [1, 1.03, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <defs>
          <linearGradient id="neonStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
          <linearGradient id="mouthFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#08314a" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#02111c" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="toothFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d9fdff" />
            <stop offset="100%" stopColor="#a3f7ff" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <motion.path
          d="M100 16C70 16 45 38 45 70c0 24 12 40 12 60 0 25 16 54 35 54 11 0 15-8 20-22 5 14 9 22 20 22 19 0 35-29 35-54 0-20 12-36 12-60 0-32-25-54-55-54z"
          fill="transparent"
          stroke="url(#neonStroke)"
          strokeWidth="3"
          filter="url(#glow)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />

        <motion.path
          d="M48 112 Q100 156 152 112 Q100 86 48 112z"
          fill="url(#mouthFill)"
          stroke="url(#neonStroke)"
          strokeWidth="2"
          initial={{ opacity: 0.4 }}
          animate={{ opacity: [0.45, 0.8, 0.5] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />

        {Array.from({ length: 8 }).map((_, index) => {
          const x = 64 + index * 9.5
          return (
            <motion.rect
              key={index}
              x={x}
              y={103}
              width={7}
              height={16}
              rx={2}
              fill="url(#toothFill)"
              stroke="#d7fbff"
              strokeWidth="0.8"
              animate={{ opacity: [0.6, 1, 0.7] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: index * 0.08 }}
            />
          )
        })}

        <motion.path
          d="M58 116 Q100 142 142 116"
          fill="none"
          stroke="#b5fbff"
          strokeWidth="1.7"
          strokeLinecap="round"
          animate={{ opacity: [0.3, 0.95, 0.35] }}
          transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.rect
          x={34}
          y={82}
          width={132}
          height={52}
          fill="url(#neonStroke)"
          opacity={0.14}
          animate={{ x: [34, 166, 34] }}
          transition={{ duration: 2.7, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.svg>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute inset-[-10%] rounded-full border border-cyan-300/20"
      />
    </div>
  )
}
export default function WellnessDentalCinematic() {
  const [loading, setLoading] = useState(true)
  const { theme, setTheme, systemTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [cursor, setCursor] = useState({ x: 0, y: 0 })
  const pageRef = useRef<HTMLDivElement>(null)
  const aboutTrackRef = useRef<HTMLDivElement>(null)
  const [particles, setParticles] = useState<any[]>([])

  useEffect(() => {
    setMounted(true)
    setParticles(
      Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        delay: Math.random() * 4,
        duration: 3 + Math.random() * 6,
      }))
    )
  }, [])

  const currentTheme = theme === "system" ? systemTheme : theme
  const isDark = mounted ? currentTheme === "dark" : true

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true })
    const raf = (time: number) => {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  useEffect(() => {
    const move = (e: MouseEvent) => setCursor({ x: e.clientX, y: e.clientY })
    window.addEventListener("mousemove", move)
    return () => window.removeEventListener("mousemove", move)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-copy",
        { y: 70, opacity: 0, filter: "blur(16px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.5, ease: "power3.out", stagger: 0.17 }
      )

      gsap.to(".hero-canvas-wrap", {
        scale: 1.02,
        y: -6,
        scrollTrigger: {
          trigger: ".hero-slide",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })

      if (aboutTrackRef.current) {
        const panels = gsap.utils.toArray(".about-panel")
        gsap.to(panels, {
          xPercent: -100 * (panels.length - 1),
          ease: "none",
          scrollTrigger: {
            trigger: aboutTrackRef.current,
            pin: true,
            scrub: 1,
            start: "top top",
            end: () => `+=${aboutTrackRef.current?.offsetWidth || 0}`,
          },
        })
      }

      gsap.utils.toArray(".fade-section").forEach((el) => {
        gsap.fromTo(
          el as gsap.TweenTarget,
          { opacity: 0, y: 90, filter: "blur(20px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: { trigger: el as Element, start: "top 82%" },
          }
        )
      })
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={pageRef}
      className={`relative overflow-x-hidden ${isDark
        ? "bg-[radial-gradient(circle_at_top,#1c5875_0%,#102136_28%,#080b14_55%,#03050b_100%)] text-white"
        : "bg-[radial-gradient(circle_at_top,#e7f9ff_0%,#d8f1ff_25%,#dce7f6_60%,#f4f8ff_100%)] text-slate-900"
        }`}
    >
      <motion.div
        animate={{ x: cursor.x - 120, y: cursor.y - 120 }}
        transition={{ type: "spring", stiffness: 120, damping: 22 }}
        className="pointer-events-none fixed left-0 top-0 z-50 h-60 w-60 rounded-full bg-cyan-300/20 blur-3xl"
      />

      {loading && (
        <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-6 bg-[#060911]">
          <div className="h-40 w-40 animate-spin rounded-full border border-cyan-200/20 border-t-cyan-300" />
          <p className="text-xl font-semibold tracking-[0.2em] text-cyan-600 dark:text-cyan-100">WELLNESS DENTAL CINEMATIC EXPERIENCE</p>
          <p className="text-sm text-cyan-700/80 dark:text-cyan-100/70">Initializing 3D scene and ambient transitions...</p>
        </div>
      )}

      <header className="fixed left-0 top-0 z-40 w-full border-b border-white/10 bg-white/40 dark:bg-white/10 backdrop-blur-2xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-[2.5px] border-cyan-400 bg-white shadow-[0_0_15px_rgba(34,211,238,0.5)] md:h-20 md:w-20">
              <Image src="/images/wellness-logo.png" alt="Wellness clinic logo" width={80} height={80} className="h-full w-full object-cover scale-110" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide leading-tight">
                WELLNESS <span className="hidden sm:inline">MULTISPECIALITY DENTAL CLINIC</span>
                <span className="sm:hidden"><br />DENTAL CLINIC</span>
              </p>
              <p className="text-xs text-cyan-700/80 dark:text-cyan-100/70">Kottappadi</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="rounded-full border border-cyan-600/20 dark:border-cyan-100/25 bg-white/40 dark:bg-white/10 px-4 py-2 text-xs font-medium tracking-wide transition hover:bg-white/20"
            >
              {isDark ? "Light Mode" : "Dark Mode"}
            </button>
            <Link
              href="tel:8606050126"
              className="hidden items-center gap-2 rounded-full bg-cyan-300/90 px-4 py-2 text-xs font-bold text-slate-900 shadow-[0_0_24px_rgba(34,211,238,0.8)] md:flex"
            >
              <PhoneCall className="h-4 w-4" /> Call: 8606050126
            </Link>
          </div>
        </nav>
      </header>

      <section className="hero-slide relative min-h-screen px-4 pt-32 md:px-8">
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-cyan-100/60 blur-[1px]"
            style={{
              left: particle.left,
              top: particle.top,
              animation: `floatY ${particle.duration}s ease-in-out ${particle.delay}s infinite alternate`,
            }}
          />
        ))}
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <span className="hero-copy inline-block rounded-full border border-cyan-600/20 dark:border-cyan-100/30 bg-white/40 dark:bg-white/10 px-4 py-2 text-xs tracking-[0.24em] backdrop-blur-md">

            </span>
            <h1 className="hero-copy text-4xl font-semibold leading-tight md:text-6xl">
              Premium Dental Care <br />
              <span className="bg-gradient-to-r from-cyan-600 via-cyan-800 to-blue-600 dark:from-cyan-200 dark:via-white dark:to-blue-300 bg-clip-text text-transparent">Reimagined for Your Smile</span>
            </h1>
            <p className="hero-copy max-w-xl text-base text-cyan-800/90 dark:text-cyan-100/85 md:text-lg">
              We care for your smile with advanced dental solutions and expert doctors.
            </p>
            <div className="hero-copy flex flex-wrap items-center gap-4">
              <Link
                href="tel:8606050126"
                className="group flex items-center gap-2 rounded-full border border-cyan-600/30 dark:border-cyan-200/40 bg-white/50 dark:bg-white/15 px-5 py-3 text-sm font-semibold backdrop-blur-xl transition hover:shadow-[0_0_26px_rgba(56,189,248,0.7)]"
              >
                <PhoneCall className="h-4 w-4 animate-pulse text-cyan-200" />
                <span>Call Now: 8606050126</span>
              </Link>
            </div>
            <div className="hero-copy rounded-3xl border border-cyan-600/20 dark:border-white/15 bg-white/40 dark:bg-white/10 p-4 backdrop-blur-2xl md:max-w-xl">
              <p className="text-sm text-cyan-800/90 dark:text-cyan-50/90">
                Opp. Better Press, Valiyavarambu Bypass, Kottappadi, Malappuram
              </p>
            </div>
            <div className="hero-copy flex items-center gap-4 rounded-3xl border border-cyan-600/20 dark:border-cyan-100/25 bg-white/40 dark:bg-white/10 p-4 backdrop-blur-2xl md:max-w-xl">
              <div className="h-16 w-16 overflow-hidden rounded-2xl border border-cyan-600/20 dark:border-cyan-100/25 bg-cyan-200/10">
                <Image src="/images/doctor-cutout.png" alt="Founder Dr. Salih Varikkodan" width={300} height={300} className="h-full w-full object-cover object-top" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-cyan-700/80 dark:text-cyan-100/70">Founder</p>
                <p className="font-semibold">Dr. Salih Varikkodan (BDS)</p>
                <p className="text-sm text-cyan-800/90 dark:text-cyan-100/80">Chief Dental Surgeon • Reg No: 24011</p>
              </div>
            </div>
            <div className="hero-copy flex items-center gap-4 rounded-3xl border border-cyan-600/20 dark:border-cyan-100/25 bg-white/40 dark:bg-white/10 p-4 backdrop-blur-2xl md:max-w-xl">
              <NeonToothAnimation />
              <div>
                <p className="font-semibold">Advanced Smile Tech Visualization</p>
              </div>
            </div>
          </div>

          <div className="hero-canvas-wrap relative h-[430px] overflow-hidden rounded-[2.3rem] border border-cyan-600/20 dark:border-cyan-100/25 bg-[radial-gradient(circle_at_30%_18%,rgba(255,255,255,0.24),rgba(130,215,255,0.12)_34%,rgba(10,40,74,0.72)_100%)] shadow-[0_26px_90px_rgba(34,211,238,0.28),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-3xl transition-transform duration-700 will-change-transform md:h-[590px]">
            <video
              src="/videos/whistle-aligners.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.35),transparent_40%)] mix-blend-overlay" />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent_20%,rgba(255,255,255,0.25)_42%,transparent_58%)] opacity-40 mix-blend-overlay" />
          </div>
        </div>
      </section>

      <section ref={aboutTrackRef} className="relative hidden h-screen overflow-hidden lg:block">
        <div className="flex h-full w-[200vw]">
          <article className="about-panel flex h-full w-screen items-center px-8">
            <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2">
              <div className="fade-section space-y-5">
                <h2 className="text-4xl font-semibold">Cinematic consultation story with doctor-led patient guidance</h2>
                <p className="text-cyan-800/90 dark:text-cyan-100/80">
                  This home-section reel now focuses on real counselling moments: diagnosis explanation, treatment planning, and smile transformation confidence.
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-cyan-600/20 dark:border-cyan-100/20 bg-white/40 dark:bg-white/10 p-4 backdrop-blur-xl">
                    <p className="text-xs text-cyan-700/80 dark:text-cyan-100/70">Scene 01</p>
                    <p className="font-medium">Doctor explains findings with clear digital visual support</p>
                  </div>
                  <div className="rounded-2xl border border-cyan-600/20 dark:border-cyan-100/20 bg-white/40 dark:bg-white/10 p-4 backdrop-blur-xl">
                    <p className="text-xs text-cyan-700/80 dark:text-cyan-100/70">Scene 02</p>
                    <p className="font-medium">Patient counselling with compassionate and transparent care</p>
                  </div>
                </div>
              </div>
              <div className="fade-section relative overflow-hidden rounded-[2rem] border border-cyan-600/20 dark:border-cyan-50/20 bg-white/40 dark:bg-white/10 p-5 backdrop-blur-xl">
                <motion.div
                  animate={{ scale: [1, 1.06, 1], y: [0, -5, 0] }}
                  transition={{ repeat: Number.POSITIVE_INFINITY, duration: 6.2, ease: "easeInOut" }}
                  className="relative overflow-hidden rounded-[1.5rem]"
                >
                  <Image src="/images/doctor-hero.png" alt="Doctor consulting a patient" width={1100} height={700} className="h-[420px] w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent" />
                  <motion.div
                    animate={{ x: ["-110%", "110%"] }}
                    transition={{ duration: 2.8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-100/25 to-transparent blur-sm"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[length:100%_6px] opacity-20" />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-cyan-600/20 dark:border-white/30 bg-black/35 px-3 py-1 text-xs">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-red-400" />
                    Consultation Video
                  </div>
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-cyan-600/20 dark:border-white/25 bg-black/35 px-3 py-1 text-xs">
                    <PlayCircle className="h-4 w-4 text-cyan-600 dark:text-cyan-100" />
                    Doctor consulting a patient
                  </div>
                </motion.div>
              </div>
            </div>
          </article>
          <article className="about-panel flex h-full w-screen items-center px-8">
            <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2">
              <div className="fade-section rounded-[2rem] border border-cyan-600/20 dark:border-cyan-50/20 bg-white/40 dark:bg-white/10 p-5 backdrop-blur-xl">
                <Image src="/images/doctor-cutout.png" alt="Dentist profile visual" width={900} height={1200} className="mx-auto rounded-[1.5rem] object-contain" />
              </div>
              <div className="fade-section space-y-5">
                <h3 className="text-3xl font-semibold">Neon-tech visuals with founder-led clinical trust</h3>
                <p className="text-cyan-800/90 dark:text-cyan-100/80">Dr. Salih and specialist team combine high-end technology, cinematic communication, and compassionate counselling for every patient journey.</p>
                <div className="rounded-2xl border border-cyan-600/20 dark:border-cyan-50/20 bg-white/40 dark:bg-white/10 p-4 backdrop-blur-xl">
                  <p className="text-sm text-cyan-800/90 dark:text-cyan-100/90">This animated sequence now blends consultation storytelling with a futuristic neon smile-tech identity.</p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Mobile Fallback for About Section */}
      <section className="fade-section block px-4 py-16 lg:hidden">
        <div className="space-y-12">
          <div className="space-y-5">
            <h2 className="text-3xl font-semibold leading-tight">Cinematic consultation story with doctor-led patient guidance</h2>
            <p className="text-cyan-800/90 dark:text-cyan-100/80 text-sm">
              This home-section reel now focuses on real counselling moments: diagnosis explanation, treatment planning, and smile transformation confidence.
            </p>
            <div className="relative overflow-hidden rounded-[2rem] border border-cyan-600/20 dark:border-cyan-50/20 bg-white/40 dark:bg-white/10 p-3 backdrop-blur-xl">
              <Image src="/images/doctor-hero.png" alt="Doctor consulting a patient" width={600} height={400} className="h-[250px] w-full rounded-[1.5rem] object-cover" />
            </div>
          </div>
          <div className="space-y-5">
            <h3 className="text-3xl font-semibold leading-tight">Neon-tech visuals with founder-led clinical trust</h3>
            <p className="text-cyan-800/90 dark:text-cyan-100/80 text-sm">
              Dr. Salih and specialist team combine high-end technology, cinematic communication, and compassionate counselling for every patient journey.
            </p>
            <div className="relative overflow-hidden rounded-[2rem] border border-cyan-600/20 dark:border-cyan-50/20 bg-white/40 dark:bg-white/10 p-4 backdrop-blur-xl">
              <Image src="/images/doctor-cutout.png" alt="Dentist profile visual" width={600} height={600} className="mx-auto h-[300px] rounded-[1.5rem] object-contain" />
            </div>
          </div>
        </div>
      </section>

      <section className="fade-section mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="mb-10 text-center">
          <p className="text-sm tracking-[0.2em] text-cyan-700/80 dark:text-cyan-100/70">OUR SERVICES</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Interactive Specialty Care</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <motion.article
              key={service.title}
              whileHover={{ rotateX: 6, rotateY: -8, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 180, damping: 16 }}
              className="group relative rounded-3xl border border-cyan-600/20 dark:border-cyan-100/20 bg-white/40 dark:bg-white/10 p-6 backdrop-blur-2xl"
            >
              <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-300/0 to-cyan-100/0 opacity-0 blur-2xl transition group-hover:opacity-100 group-hover:from-cyan-300/25 group-hover:to-blue-200/20" />
              <service.icon className="mb-4 h-8 w-8 text-cyan-600 dark:text-cyan-100" />
              <h3 className="mb-2 text-xl font-semibold">{service.title}</h3>
              <p className="text-sm text-cyan-800/90 dark:text-cyan-100/80">{service.desc}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="fade-section mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm tracking-[0.2em] text-cyan-700/80 dark:text-cyan-100/70">OUR DOCTORS</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Expert Team You Can Trust</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {doctors.map((doctor) => (
            <motion.article
              key={doctor.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-cyan-600/20 dark:border-cyan-100/20 bg-white/40 dark:bg-white/10 p-6 backdrop-blur-2xl"
            >
              <p className="mb-2 text-xs uppercase tracking-[0.18em] text-cyan-700/80 dark:text-cyan-100/75">{doctor.role}</p>
              <h3 className="text-xl font-semibold">{doctor.name}</h3>
              {doctor.extra && <p className="mt-1 text-sm text-cyan-800/90 dark:text-cyan-100/80">{doctor.extra}</p>}
              <div className="mt-5 flex items-center gap-2 text-cyan-800/90 dark:text-cyan-100/90">
                <SparklesIcon className="h-4 w-4" />
                <span className="text-sm">Consulting with patient-focused treatment planning</span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="fade-section mx-auto max-w-7xl px-4 pb-24 pt-20 md:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-cyan-600/20 dark:border-cyan-100/20 bg-white/40 dark:bg-white/10 p-6 backdrop-blur-2xl">
            <p className="text-sm tracking-[0.2em] text-cyan-700/80 dark:text-cyan-100/70">PATIENT EXPERIENCE</p>
            <h2 className="mt-2 text-3xl font-semibold">Smiles that feel confident and natural</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-cyan-600/20 dark:border-cyan-100/20">
                <Image src="/images/patient-before.jpg" alt="Before transformation" width={700} height={900} className="h-56 w-full object-cover" />
              </div>
              <div className="overflow-hidden rounded-2xl border border-cyan-600/20 dark:border-cyan-100/20">
                <Image src="/images/patient-after.jpg" alt="After transformation" width={900} height={600} className="h-56 w-full object-cover object-center" />
              </div>
            </div>
            <div className="mt-5 rounded-2xl border border-cyan-600/20 dark:border-cyan-100/20 bg-white/40 dark:bg-white/10 p-4">
              <p className="text-sm text-cyan-800/90 dark:text-cyan-100/80">
                “The team made everything comfortable and transparent. Premium care from consultation to follow-up.”
              </p>
              <div className="mt-3 flex gap-1 text-amber-300">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-amber-300 text-amber-300" />
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-cyan-600/20 dark:border-cyan-100/20 bg-white/40 dark:bg-white/10 p-6 backdrop-blur-2xl">
            <p className="text-sm tracking-[0.2em] text-cyan-700/80 dark:text-cyan-100/70">CONTACT</p>
            <h2 className="mt-2 text-3xl font-semibold">Book your consultation today</h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-cyan-600/20 dark:border-cyan-100/20 bg-white/40 dark:bg-white/10 p-4">
                <p className="text-sm text-cyan-700/80 dark:text-cyan-100/75">Address</p>
                <p className="mt-1">Opp. Better Press, Valiyavarambu Bypass, Kottappadi, Malappuram</p>
              </div>
              <div className="rounded-2xl border border-cyan-600/20 dark:border-cyan-100/20 bg-white/40 dark:bg-white/10 p-4">
                <p className="text-sm text-cyan-700/80 dark:text-cyan-100/75">Working Hours</p>
                <p className="mt-1">Mon – Sat: 9:30 AM – 7:30 PM</p>
                <p className="text-cyan-800/90 dark:text-cyan-100/80">Sunday: Pre-booked consultations only</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="tel:8606050126"
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-900 shadow-[0_0_28px_rgba(34,211,238,0.7)]"
                >
                  <PhoneCall className="h-4 w-4 animate-pulse" /> 8606050126
                </Link>
                <Link
                  href="https://wa.me/918606050126"
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-full border border-cyan-600/20 dark:border-cyan-100/30 bg-white/40 dark:bg-white/10 px-5 py-3 text-sm"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-300" /> WhatsApp Chat
                </Link>
                <Link
                  href="https://www.google.com/maps/search/?api=1&query=Opp.+Better+Press,+Valiyavarambu+Bypass,+Kottappadi,+Malappuram"
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-full border border-cyan-600/20 dark:border-cyan-100/30 bg-white/40 dark:bg-white/10 px-5 py-3 text-sm"
                >
                  <Smile className="h-4 w-4" /> View on Map
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2.2 }}
        className="fixed bottom-6 right-6 z-40"
      >
        <Link
          href="https://wa.me/918606050126"
          target="_blank"
          className="flex items-center gap-2 rounded-full border border-cyan-600/20 dark:border-cyan-100/35 bg-emerald-400/90 px-4 py-3 text-sm font-semibold text-slate-900 shadow-[0_0_30px_rgba(74,222,128,0.8)]"
        >
          <MessageCircle className="h-4 w-4" /> Live Chat
        </Link>
      </motion.div>
    </div>


  )
}
