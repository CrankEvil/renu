// App.jsx
import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Trail } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

import renu from './assets/renu.jpg';
import renu1 from './assets/renu1.jpg';
import renu2 from './assets/renu2.jpg';
import renu3 from './assets/renu3.jpg';
import renu4 from './assets/renu4.jpg';
import renu5 from './assets/renu5.jpg';
import renu6 from './assets/renu6.jpg';
import renu7 from './assets/renu7.jpg';
import renuVid from './assets/renu.mp4';
import renuVid1 from './assets/renu1.mp4';
import musicFile from './assets/music.mp3';

const allPhotos = [renu, renu1, renu2, renu3, renu4, renu5, renu6, renu7];

const photoCaptions = [
  "Every photo of you tells a story worth keeping forever.",
  "Your smile is the most beautiful thing I have ever seen.",
  "You have always been my favourite person in every room.",
  "A moment I will treasure for the rest of my life.",
  "Some memories are so precious they live in the heart forever.",
  "You make ordinary moments feel absolutely magical.",
  "My sister, my treasure, my pride.",
  "Forever cherished, forever loved — Happy Birthday Renu.",
];

const constellationTraits = [
  "Kindness","Strength","Courage","Dreams","Happiness",
  "Hope","Success","Confidence","Family","Love",
];

const heartMessages = [
  "You are so deeply appreciated.",
  "You are stronger than you know.",
  "You are loved more than words can say.",
  "You are someone truly special.",
  "You deserve every happiness in this world.",
  "You deserve the most beautiful memories.",
  "You are a blessing to everyone who knows you.",
  "You inspire me every single day.",
  "Your smile lights up every room you walk into.",
  "You are completely extraordinary.",
  "You make everything in life better.",
  "There is no one else like you in this entire world.",
];

const wishTreeLeaves = [
  "May your dreams soar higher than the stars above.",
  "May every sunrise bring you renewed hope and joy.",
  "May your heart always overflow with happiness.",
  "May success follow you in everything you pursue.",
  "May you find beauty and wonder in every single moment.",
  "May your courage never waver, not even for a second.",
  "May love surround you from every direction, always.",
  "May happiness be your most faithful companion.",
  "May your kindness return to you a thousandfold.",
  "May every challenge only make you stronger.",
  "May your smile never fade from this world.",
  "May beautiful adventures await you at every turn.",
  "May your family always be your greatest strength.",
  "May wisdom guide every step you take forward.",
  "May peace fill your heart completely and always.",
  "May creativity flow through everything you touch.",
  "May this seventeenth year be your most magical yet.",
];

const seventeenReasons = [
  { title: "Kindest Heart", desc: "Your kindness touches everyone who meets you." },
  { title: "Beautiful Smile", desc: "Your smile brightens even the darkest day." },
  { title: "Strongest Spirit", desc: "Your strength never stops inspiring everyone around you." },
  { title: "Most Caring Soul", desc: "You always put others before yourself, always." },
  { title: "Best Sister Ever", desc: "You are truly the best sister anyone could ask for." },
  { title: "Unconditional Support", desc: "You support everyone without any conditions at all." },
  { title: "Fearless Dream Chaser", desc: "You never give up on your dreams, no matter what." },
  { title: "Bravest Heart", desc: "Your bravery and courage know absolutely no bounds." },
  { title: "Creative Soul", desc: "Your creativity brings magic into everything around you." },
  { title: "Most Loyal Friend", desc: "Your loyalty is unwavering and so deeply rare." },
  { title: "Gentle Spirit", desc: "Your gentleness has the power to heal wounded hearts." },
  { title: "Wise Beyond Years", desc: "Your wisdom is far beyond what your years suggest." },
  { title: "Pure Joyful Energy", desc: "You radiate the most genuine happiness wherever you go." },
  { title: "Patient Heart", desc: "Your patience is one of your most rare and beautiful gifts." },
  { title: "Natural Inspiration", desc: "You inspire everyone around you without even trying." },
  { title: "Compassionate Soul", desc: "Your compassion makes this world a far better place." },
  { title: "Resilient Fighter", desc: "You rise back stronger every single time life tests you." },
];

const awards = [
  { title: "Best Sister in the World", icon: "👑", desc: "No award could ever be more deserved." },
  { title: "Golden Smile Award", icon: "✨", desc: "For a smile that lights up every room." },
  { title: "Kindest Heart Award", icon: "💖", desc: "For a heart that loves without limits." },
  { title: "Fearless Dream Chaser", icon: "🌟", desc: "For never giving up on what matters." },
  { title: "Family's Greatest Treasure", icon: "💎", desc: "For being the gem of our family." },
  { title: "Happiness Creator Award", icon: "🎨", desc: "For painting joy into every moment." },
];

const secretGifts = [
  { emoji: "💌", content: "You are honestly the most amazing person I have ever known. Never forget that." },
  { emoji: "🌠", content: "May every single wish your heart has ever made come true this year and always." },
  { emoji: "🤝", content: "I am so incredibly proud to call you my little sister. Always and forever." },
  { emoji: "🌌", content: "You deserve the entire universe and everything beautiful in it — truly." },
];

const candleWishes = [
  "Health","Love","Dreams","Success","Peace",
  "Adventure","Memories","Kindness","Strength","Joy",
  "Family","Friendship","Courage","Freedom","Laughter",
  "Surprises","Perfect Year",
];

const timelineEvents = [
  { year: "Birth", icon: "👶", title: "You Arrived", desc: "And from that moment, our family was never the same — only better." },
  { year: "Childhood", icon: "🌸", title: "Little Wonder", desc: "Every single day with you was an adventure I never wanted to end." },
  { year: "Growing Up", icon: "📚", title: "The Learner", desc: "Watching you discover the world was one of the greatest gifts of my life." },
  { year: "Today", icon: "⭐", title: "17 & Shining", desc: "And here you are — seventeen and more brilliant than ever before." },
  { year: "Tomorrow", icon: "🚀", title: "The Future", desc: "The whole universe is waiting for everything you are going to become." },
];

const brotherLetter = `My Dearest Sister Renu,

As I sit down to write this letter, a thousand memories come rushing back to me — memories of laughter, of shared secrets, of growing up together, and of a bond that no words could ever truly capture.

From the very moment you came into this world, you brought something irreplaceable into our family. Your smile, your laughter, your presence — everything about you has been a gift I have thanked God for every single day. Growing up with you was never just about sharing a home. It was about sharing a life filled with joy, chaos, love, and memories I would not trade for anything in this world.

I remember how we used to argue over the silliest things and then laugh about it five minutes later. I remember how you would look up to me, and how that simple thing made me want to be someone worthy of your admiration. But here is what you may not know — I have always looked up to you too. Your courage, your heart, your ability to find joy in the smallest of moments — those things have shaped me in ways I cannot even begin to explain.

Watching you grow into the person you are today has been one of the greatest privileges of my life. You are not just my sister — you are one of the best people I have ever known. Your strength amazes me. Your compassion humbles me. Your determination to be the best version of yourself fills me with a pride that no words are big enough to hold.

I want you to know that on your seventeenth birthday, you are not just another year older. You are a year wiser, a year stronger, and a year more wonderful. The road ahead of you is going to be extraordinary — and I know that with everything inside me, because I know you.

So here is what I wish for you — success that genuinely fulfils you, love that never wavers, adventures that take your breath away, health that carries you through everything, and happiness that stays with you not just today but every single day of your life.

Thank you for being my sister. Thank you for every memory, every laugh, every argument, every lesson, and every moment of love. Thank you for being exactly who you are — perfectly, beautifully, wonderfully you.

Happy 17th Birthday, Renu.
The world is better because you are in it.

With all my love, always and forever,
Your Brother ❤️`;

// ─── THREE.JS ─────────────────────────────────────────────────────────────────

function FloatingParticles({ count = 100, color = '#ffd700', size = 0.015, speed = 0.5 }) {
  const mesh = useRef();
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) p[i] = (Math.random() - 0.5) * 18;
    return p;
  }, [count]);

  useFrame((s) => {
    if (!mesh.current) return;
    mesh.current.rotation.y = s.clock.elapsedTime * 0.015 * speed;
    mesh.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.008 * speed) * 0.08;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={size} color={color} transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function GalaxyParticles() {
  const points = useRef();
  const count = 3000;
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = Math.random() * 8 + 1;
      const a = Math.random() * Math.PI * 2 + ((i % 3) / 3) * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * r + (Math.random() - 0.5) * 1.4;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.5;
      pos[i * 3 + 2] = Math.sin(a) * r + (Math.random() - 0.5) * 1.4;
      const m = r / 9;
      col[i * 3] = 1; col[i * 3 + 1] = 0.7 + m * 0.3; col[i * 3 + 2] = 0.3 + m * 0.7;
    }
    return [pos, col];
  }, []);

  useFrame((s) => { if (points.current) points.current.rotation.y = s.clock.elapsedTime * 0.035; });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.015} vertexColors transparent opacity={0.85} sizeAttenuation />
    </points>
  );
}

function ShootingStar() {
  const ref = useRef();
  const [active, setActive] = useState(false);
  useFrame(() => {
    if (!active && Math.random() < 0.002) {
      setActive(true);
      setTimeout(() => setActive(false), 2000);
    }
    if (ref.current && active) {
      ref.current.position.x -= 0.14;
      ref.current.position.y -= 0.07;
    } else if (ref.current) {
      ref.current.position.set((Math.random() - 0.5) * 20, Math.random() * 5 + 5, -5);
    }
  });
  if (!active) return null;
  return (
    <Trail width={0.08} length={8} color="#ffd700" attenuation={(t) => t * t}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </Trail>
  );
}

function AuroraBorealis() {
  const ref = useRef();
  const geo = useMemo(() => new THREE.PlaneGeometry(30, 8, 64, 16), []);
  useFrame((s) => {
    if (!ref.current) return;
    const pos = ref.current.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      pos.setZ(i,
        Math.sin(pos.getX(i) * 0.5 + s.clock.elapsedTime * 0.3) *
        Math.cos(pos.getY(i) * 0.3 + s.clock.elapsedTime * 0.2) * 1.4
      );
    }
    pos.needsUpdate = true;
  });
  return (
    <mesh ref={ref} position={[0, 6, -10]} geometry={geo}>
      <meshBasicMaterial
        color="#00ff88" transparent opacity={0.08}
        side={THREE.DoubleSide} blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function CosmicScene({ children }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      style={{
        position: 'fixed', top: 0, left: 0,
        width: '100%', height: '100%',
        zIndex: 0, pointerEvents: 'none',
      }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#ffd700" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff6b9d" />
      <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
      <Stars radius={50} depth={30} count={1000} factor={2} saturation={1} fade speed={0.5} />
      <FloatingParticles />
      <ShootingStar />
      <ShootingStar />
      {children}
    </Canvas>
  );
}

// ─── REUSABLE UI ──────────────────────────────────────────────────────────────

function SectionTitle({ title, subtitle }) {
  return (
    <motion.div
      className="relative z-30 w-full max-w-4xl mx-auto mb-10 pointer-events-none flex justify-center"
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div
        className="rounded-2xl border border-white/20 backdrop-blur-xl shadow-2xl px-8 py-7 text-center w-full"
        style={{
          background: 'rgba(0,0,0,0.65)',
          borderColor: 'rgba(255,255,255,0.15)',
        }}
      >
        <h2
          className="text-white font-bold tracking-wide"
          style={{
            fontSize: 'clamp(1.6rem, 4vw, 2.6rem)',
            lineHeight: 1.3,
            textShadow: '0 2px 20px rgba(255,215,0,0.3)',
          }}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className="mt-4 text-white/80 font-light"
            style={{
              fontSize: 'clamp(0.95rem, 1.8vw, 1.2rem)',
              lineHeight: 1.6,
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
}

function TextCard({ children, className = '' }) {
  return (
    <div
      className={`rounded-2xl backdrop-blur-lg border shadow-2xl px-7 py-6 max-w-2xl w-full ${className}`}
      style={{
        background: 'rgba(0,0,0,0.65)',
        borderColor: 'rgba(255,255,255,0.15)',
      }}
    >
      {children}
    </div>
  );
}

function CTAButton({ children, onClick, delay = 0, variant = 'primary' }) {
  const variants = {
    primary: 'linear-gradient(90deg, #eab308, #ec4899, #a855f7)',
    green: 'linear-gradient(90deg, #22c55e, #10b981, #14b8a6)',
    blue: 'linear-gradient(90deg, #3b82f6, #6366f1, #a855f7)',
    red: 'linear-gradient(90deg, #ef4444, #ec4899, #f43f5e)',
  };
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="relative z-30 pointer-events-auto px-10 md:px-12 py-4 rounded-full text-white font-bold tracking-wide focus:outline-none"
      style={{
        background: variants[variant] || variants.primary,
        fontSize: 'clamp(0.95rem, 1.6vw, 1.15rem)',
        boxShadow: '0 8px 30px rgba(236,72,153,0.35)',
        border: '1px solid rgba(255,255,255,0.15)',
      }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ scale: 1.05, y: -3 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
}

// ─── AMBIENT EFFECTS ──────────────────────────────────────────────────────────

function Butterfly({ delay = 0 }) {
  const sx = useMemo(() => Math.random() * 300, []);
  const sy = useMemo(() => Math.random() * 400 + 100, []);
  return (
    <motion.div className="fixed pointer-events-none z-20"
      initial={{ x: sx, y: sy, opacity: 0 }}
      animate={{
        x: [sx, sx + 80, sx - 30, sx + 110, sx],
        y: [sy, sy - 60, sy - 130, sy - 80, sy - 180],
        opacity: [0, 0.8, 0.8, 0.8, 0],
      }}
      transition={{ duration: 13, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      <span className="text-2xl">🦋</span>
    </motion.div>
  );
}

function RosePetal({ delay = 0 }) {
  const sx = useMemo(() => Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 900), []);
  return (
    <motion.div className="fixed pointer-events-none z-20"
      initial={{ x: sx, y: -20, opacity: 0 }}
      animate={{
        y: typeof window !== 'undefined' ? window.innerHeight + 20 : 900,
        x: sx + Math.sin(Math.random() * 10) * 60,
        opacity: [0, 0.7, 0.7, 0],
        rotate: 360,
      }}
      transition={{ duration: 9 + Math.random() * 5, delay, repeat: Infinity, ease: 'linear' }}
    >
      <span className="text-sm">🌹</span>
    </motion.div>
  );
}

function Sparkle({ delay = 0 }) {
  const left = useMemo(() => Math.random() * 100 + '%', []);
  const top  = useMemo(() => Math.random() * 100 + '%', []);
  return (
    <motion.div className="fixed pointer-events-none z-20" style={{ left, top }}
      animate={{ scale: [0, 1.2, 0], opacity: [0, 1, 0] }}
      transition={{ duration: 2, delay, repeat: Infinity, repeatDelay: Math.random() * 3 }}
    >
      <span className="text-yellow-300 text-sm">✨</span>
    </motion.div>
  );
}

function GoldenParticle({ delay = 0 }) {
  const left = useMemo(() => Math.random() * 100 + '%', []);
  return (
    <motion.div className="fixed pointer-events-none z-20" style={{ left }}
      initial={{ y: '100vh', opacity: 0 }}
      animate={{ y: '-10vh', opacity: [0, 0.8, 0.8, 0] }}
      transition={{ duration: 7 + Math.random() * 4, delay, repeat: Infinity, ease: 'linear' }}
    >
      <div style={{ width: 4, height: 4, background: '#facc15', borderRadius: '50%' }} />
    </motion.div>
  );
}

function Firefly({ delay = 0 }) {
  const left = useMemo(() => Math.random() * 100 + '%', []);
  const top  = useMemo(() => Math.random() * 100 + '%', []);
  return (
    <motion.div className="fixed pointer-events-none z-20" style={{ left, top }}
      animate={{
        x: [0, 22, -14, 28, 0],
        y: [0, -22, 14, -9, 0],
        opacity: [0.2, 0.9, 0.3, 0.8, 0.2],
      }}
      transition={{ duration: 5 + Math.random() * 3, delay, repeat: Infinity }}
    >
      <div style={{ width: 6, height: 6, background: '#fde047', borderRadius: '50%', boxShadow: '0 0 8px #fde047' }} />
    </motion.div>
  );
}

function FloatingLantern({ delay = 0 }) {
  const left = useMemo(() => 10 + Math.random() * 80 + '%', []);
  return (
    <motion.div className="fixed pointer-events-none z-20" style={{ left }}
      initial={{ y: '110vh', opacity: 0 }}
      animate={{ y: '-10vh', opacity: [0, 0.65, 0.65, 0] }}
      transition={{ duration: 16 + Math.random() * 10, delay, repeat: Infinity, ease: 'linear' }}
    >
      <span className="text-2xl">🏮</span>
    </motion.div>
  );
}

function Confetti({ count = 35 }) {
  const colors = ['#ff6b9d', '#ffd700', '#ff1493', '#00ff88', '#87ceeb', '#ff69b4'];
  const items = useMemo(() =>
    Array.from({ length: count }).map((_, i) => ({
      left: Math.random() * 100,
      color: colors[i % colors.length],
      w: Math.random() * 5 + 3,
      h: Math.random() * 8 + 4,
      dur: 4 + Math.random() * 3,
      delay: Math.random() * 2,
      dx: (Math.random() - 0.5) * 140,
      rot: 360 * (Math.random() > 0.5 ? 1 : -1) * 3,
    })), [count]);

  return (
    <>
      {items.map((it, i) => (
        <motion.div key={i} className="fixed pointer-events-none z-40"
          style={{
            left: it.left + '%',
            backgroundColor: it.color,
            width: it.w,
            height: it.h,
            borderRadius: 1,
          }}
          initial={{ y: -20, opacity: 1, x: 0, rotate: 0 }}
          animate={{ y: '110vh', rotate: it.rot, x: it.dx, opacity: [1, 1, 0] }}
          transition={{ duration: it.dur, delay: it.delay, repeat: Infinity, ease: 'linear' }}
        />
      ))}
    </>
  );
}

function Firework({ x, y, delay = 0 }) {
  const colors = ['#ff6b9d', '#ffd700', '#ff1493', '#00ff88', '#87ceeb'];
  const particles = useMemo(() =>
    Array.from({ length: 10 }).map((_, i) => {
      const angle = (i / 10) * Math.PI * 2;
      const dist  = 40 + Math.random() * 25;
      return { angle, dist, color: colors[i % colors.length], rd: Math.random() * 2 };
    }), []);

  return (
    <>
      {particles.map((p, i) => (
        <motion.div key={i} className="fixed pointer-events-none z-40"
          style={{ left: x, top: y, width: 4, height: 4, borderRadius: '50%', backgroundColor: p.color }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            x: Math.cos(p.angle) * p.dist,
            y: Math.sin(p.angle) * p.dist,
            scale: [0, 1.3, 0],
            opacity: [0, 1, 0],
          }}
          transition={{ duration: 1.3, delay, repeat: Infinity, repeatDelay: 3 + p.rd }}
        />
      ))}
    </>
  );
}

function MouseTrail() {
  const [trail, setTrail] = useState([]);
  useEffect(() => {
    const h = (e) => setTrail(p => [...p.slice(-10), { x: e.clientX, y: e.clientY, id: Date.now() }]);
    window.addEventListener('mousemove', h);
    return () => window.removeEventListener('mousemove', h);
  }, []);
  return (
    <>
      {trail.map((p) => (
        <motion.div key={p.id} className="fixed pointer-events-none z-50"
          style={{ left: p.x, top: p.y }}
          initial={{ scale: 1, opacity: 0.7 }}
          animate={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div style={{
            width: 8, height: 8, borderRadius: '50%',
            transform: 'translate(-4px,-4px)',
            background: 'radial-gradient(circle,#ffd700,#ff6b9d)',
            boxShadow: '0 0 4px #ffd700',
          }} />
        </motion.div>
      ))}
    </>
  );
}

function BackgroundEffects() {
  return (
    <>
      <MouseTrail />
      {Array.from({ length: 3 }).map((_, i) => <Butterfly key={`b${i}`} delay={i * 3} />)}
      {Array.from({ length: 5 }).map((_, i) => <RosePetal key={`r${i}`} delay={i * 2} />)}
      {Array.from({ length: 8 }).map((_, i) => <Sparkle key={`s${i}`} delay={i * 0.7} />)}
      {Array.from({ length: 10 }).map((_, i) => <GoldenParticle key={`g${i}`} delay={i * 1} />)}
      {Array.from({ length: 6 }).map((_, i) => <Firefly key={`f${i}`} delay={i * 0.8} />)}
    </>
  );
}

// ─── WORLD WRAPPER ────────────────────────────────────────────────────────────

function PageWorld({ children, bg, scroll = false }) {
  return (
    <motion.div
      className="fixed inset-0 z-10"
      style={{
        overflow: scroll ? 'auto' : 'hidden',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
        display: 'flex',
        flexDirection: 'column',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <style>{`div::-webkit-scrollbar { display: none; }`}</style>
      <CosmicScene>{bg}</CosmicScene>
      {scroll ? (
        <div
          className="relative z-20 w-full flex flex-col items-center px-4 pt-10 pb-32"
          style={{ minHeight: '100vh' }}
        >
          {children}
        </div>
      ) : (
        <div
          className="relative z-20 flex flex-col items-center justify-center gap-8 px-6 text-center mx-auto w-full"
          style={{ minHeight: '100vh', maxWidth: '900px' }}
        >
          {children}
        </div>
      )}
      <BackgroundEffects />
    </motion.div>
  );
}

// ─── PHOTO FRAME ──────────────────────────────────────────────────────────────

function PhotoFrame({ src, caption, onClick }) {
  return (
    <motion.div
      className="relative cursor-pointer group pointer-events-auto"
      whileHover={{ scale: 1.03, y: -4 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
    >
      <div
        className="p-1.5 rounded-2xl shadow-xl"
        style={{
          background: 'linear-gradient(135deg, rgba(250,204,21,0.25), rgba(244,114,182,0.1), rgba(168,85,247,0.25))',
          border: '1px solid rgba(250,204,21,0.2)',
        }}
      >
        <div className="relative overflow-hidden rounded-xl">
          <img
            src={src} alt={caption}
            className="w-full h-48 md:h-56 object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.75), transparent)' }}
          />
          <div className="absolute bottom-0 left-0 right-0 p-3 text-center">
            <p className="text-white/90 text-xs md:text-sm italic leading-snug">{caption}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── VIDEO PLAYER ─────────────────────────────────────────────────────────────

function VideoPlayer({ src, title, onEnd }) {
  const ref = useRef();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      ref.current?.play().then(() => setPlaying(true)).catch(() => {});
    }, 1000);
    return () => clearTimeout(t);
  }, []);

  const toggle = () => {
    if (!ref.current) return;
    if (ref.current.paused) { ref.current.play(); setPlaying(true); }
    else { ref.current.pause(); setPlaying(false); }
  };

  return (
    <motion.div className="relative w-full max-w-2xl mx-auto"
      initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}
    >
      <div
        className="p-2 rounded-2xl shadow-2xl"
        style={{
          background: 'linear-gradient(135deg, rgba(234,179,8,0.2), rgba(236,72,153,0.1), rgba(147,51,234,0.2))',
          border: '1px solid rgba(250,204,21,0.25)',
        }}
      >
        <div className="relative rounded-xl overflow-hidden bg-black">
          <video ref={ref} src={src}
            className="w-full rounded-xl max-h-[56vh] object-contain"
            playsInline
            onEnded={() => { setPlaying(false); onEnd?.(); }}
            onClick={toggle}
          />
          {!playing && (
            <div
              className="absolute inset-0 flex items-center justify-center cursor-pointer rounded-xl"
              style={{ background: 'rgba(0,0,0,0.4)' }}
              onClick={toggle}
            >
              <motion.div
                className="flex items-center justify-center"
                style={{
                  width: 64, height: 64, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.2)',
                  backdropFilter: 'blur(4px)',
                  border: '2px solid rgba(255,255,255,0.35)',
                }}
                animate={{ scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 2 }}
              >
                <span className="text-white text-3xl ml-1">▶</span>
              </motion.div>
            </div>
          )}
        </div>
      </div>
      {title && <p className="text-center text-yellow-200/60 mt-3 text-sm italic">{title}</p>}
    </motion.div>
  );
}

// ─── MUSIC CONTROLLER — TOP RIGHT ─────────────────────────────────────────────

function MusicController({ audioRef, isPlaying, setIsPlaying, volume, setVolume }) {
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const upd = () => { setProgress(a.currentTime); setDuration(a.duration || 0); };
    a.addEventListener('timeupdate', upd);
    a.addEventListener('loadedmetadata', () => setDuration(a.duration));
    return () => a.removeEventListener('timeupdate', upd);
  }, [audioRef]);

  const fmt = (t) =>
    isNaN(t) ? '0:00' : `${Math.floor(t / 60)}:${Math.floor(t % 60).toString().padStart(2, '0')}`;

  const toggle = () => {
    if (!audioRef.current) return;
    if (isPlaying) { audioRef.current.pause(); setIsPlaying(false); }
    else { audioRef.current.play().catch(() => {}); setIsPlaying(true); }
  };

  return (
    <motion.div
      className="fixed top-3 right-3 z-50 pointer-events-auto"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.7 }}
    >
      <div className="flex flex-col items-end gap-2">
        <div
          className="flex items-center gap-2 rounded-2xl px-3 py-2 shadow-2xl"
          style={{
            background: 'rgba(0,0,0,0.75)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          {isPlaying && (
            <div
              className="animate-pulse"
              style={{
                width: 6, height: 6, borderRadius: '50%',
                background: '#f472b6', boxShadow: '0 0 8px rgba(244,114,182,0.6)',
              }}
            />
          )}
          <button
            type="button" onClick={toggle}
            className="flex items-center justify-center text-white text-sm active:scale-90 transition-transform shadow-lg"
            style={{
              width: 32, height: 32, borderRadius: '50%',
              background: 'linear-gradient(90deg, #ec4899, #eab308)',
            }}
          >
            {isPlaying ? '⏸' : '▶'}
          </button>
          <button type="button" onClick={() => setExpanded(e => !e)}
            className="text-white/40 hover:text-white/70 transition-colors px-1"
            style={{ fontSize: 11 }}
          >
            {expanded ? '▲' : '▼'}
          </button>
          <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10 }}>🎵</span>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              className="rounded-2xl px-4 py-3 shadow-2xl flex flex-col gap-2.5"
              style={{
                background: 'rgba(0,0,0,0.8)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.1)',
                minWidth: 210,
              }}
              initial={{ opacity: 0, scale: 0.85, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex flex-col gap-1">
                <div
                  className="w-full cursor-pointer overflow-hidden"
                  style={{ height: 4, background: 'rgba(255,255,255,0.15)', borderRadius: 999 }}
                  onClick={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    if (audioRef.current) audioRef.current.currentTime = ((e.clientX - r.left) / r.width) * duration;
                  }}
                >
                  <div
                    className="h-full transition-all"
                    style={{
                      width: `${duration ? (progress / duration) * 100 : 0}%`,
                      background: 'linear-gradient(90deg, #ec4899, #facc15)',
                      borderRadius: 999,
                    }}
                  />
                </div>
                <div className="flex justify-between" style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)' }}>
                  <span>{fmt(progress)}</span>
                  <span>{fmt(duration)}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: 12 }}>🔊</span>
                <input type="range" min="0" max="1" step="0.01" value={volume}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    setVolume(v);
                    if (audioRef.current) audioRef.current.volume = v;
                  }}
                  className="flex-1 accent-yellow-400 cursor-pointer"
                  style={{ height: 4 }}
                />
                <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 9 }}>{Math.round(volume * 100)}%</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ─── LOADING ──────────────────────────────────────────────────────────────────

function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase,    setPhase]    = useState(0);

  useEffect(() => {
    const iv = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(iv); setTimeout(onComplete, 800); return 100; }
        return p + Math.random() * 2.5 + 0.5;
      });
    }, 55);
    return () => clearInterval(iv);
  }, [onComplete]);

  useEffect(() => {
    if (progress > 28) setPhase(1);
    if (progress > 58) setPhase(2);
    if (progress > 88) setPhase(3);
  }, [progress]);

  const phases = ['Gathering stars…','Forming constellations…','Creating magic…','Almost ready…'];

  return (
    <motion.div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center"
      exit={{ opacity: 0 }} transition={{ duration: 1 }}>
      <CosmicScene><GalaxyParticles /><AuroraBorealis /></CosmicScene>
      <div className="relative z-10 flex flex-col items-center gap-7 px-6 text-center">
        <motion.span className="text-5xl"
          animate={{ rotate: [0, 360], scale: [1, 1.15, 1] }}
          transition={{ duration: 3, repeat: Infinity }}>⭐</motion.span>

        <TextCard className="text-center" >
          <h1 className="text-xl md:text-2xl font-bold text-white" style={{ letterSpacing: '0.12em' }}>
            Preparing Renu's Universe…
          </h1>
          <p className="text-white/50 text-sm mt-2 italic">{phases[phase]}</p>
        </TextCard>

        <div style={{ width: 288, height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 999, overflow: 'hidden' }}>
          <motion.div
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, #ec4899, #facc15, #ec4899)',
              borderRadius: 999,
              width: `${Math.min(progress, 100)}%`,
            }}
          />
        </div>
        <span className="text-yellow-400/70 text-lg tracking-widest font-light">
          {Math.min(Math.floor(progress), 100)}%
        </span>
      </div>
    </motion.div>
  );
}

// ─── WORLD 1 — GATEWAY ────────────────────────────────────────────────────────

function World1({ onNext }) {
  const [tp,       setTp]       = useState(0);
  const [showName, setShowName] = useState(false);
  const [showBtn,  setShowBtn]  = useState(false);

  const texts = [
    "There are billions of stars in this universe.",
    "Billions of stories waiting to be told.",
    "Billions of people walking this earth.",
    "But there is only one Renu.",
  ];

  useEffect(() => {
    const ts = texts.map((_, i) => setTimeout(() => setTp(i + 1), (i + 1) * 2800));
    const t1 = setTimeout(() => setShowName(true), texts.length * 2800 + 1200);
    const t2 = setTimeout(() => setShowBtn(true),  texts.length * 2800 + 3000);
    return () => { ts.forEach(clearTimeout); clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <PageWorld bg={<><GalaxyParticles /><AuroraBorealis /><FloatingParticles color="#ffd700" count={150} /><FloatingParticles color="#ff6b9d" count={80} size={0.01} /></>}>
      <AnimatePresence mode="wait">
        {texts.map((text, i) =>
          tp === i + 1 && !showName ? (
            <motion.div key={text}
              initial={{ opacity: 0, y: 25, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -25, scale: 0.95 }}
              transition={{ duration: 1 }}>
              <TextCard className="text-center">
                <p
                  className="text-white font-bold tracking-wide"
                  style={{
                    fontSize: 'clamp(1.6rem, 4vw, 2.6rem)',
                    lineHeight: 1.4,
                  }}
                >
                  {text}
                </p>
              </TextCard>
            </motion.div>
          ) : null
        )}
      </AnimatePresence>

      {showName && (
        <motion.div className="flex flex-col items-center gap-6"
          initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6 }}>
          <motion.h1
            className="font-black"
            style={{
              fontSize: 'clamp(3.5rem, 9vw, 6rem)',
              background: 'linear-gradient(90deg, #fef08a, #f9a8d4, #fde68a)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
            animate={{
              filter: [
                'drop-shadow(0 0 18px rgba(255,215,0,0.3))',
                'drop-shadow(0 0 45px rgba(255,215,0,0.65))',
                'drop-shadow(0 0 18px rgba(255,215,0,0.3))',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >RENU ❤️</motion.h1>

          <TextCard className="text-center">
            <p
              className="text-white/85 italic"
              style={{
                fontSize: 'clamp(1.05rem, 2vw, 1.3rem)',
                lineHeight: 1.6,
              }}
            >
              A universe made with love — for the most precious sister in the world.
            </p>
          </TextCard>

          <div className="flex gap-3">
            {['✨','🌟','💫','⭐','🌟','✨'].map((s, i) => (
              <motion.span key={i} className="text-xl md:text-2xl"
                animate={{ y: [0,-8,0], opacity:[0.5,1,0.5] }}
                transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}>
                {s}
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}

      {showBtn && <CTAButton onClick={onNext}>ENTER THE UNIVERSE ✨</CTAButton>}
    </PageWorld>
  );
}

// ─── WORLD 2 — STORY ──────────────────────────────────────────────────────────

function World2({ onNext }) {
  const [tp, setTp] = useState(0);
  const texts = [
    "A sister is more than just family.",
    "A sister is your very first best friend.",
    "Someone who supports you unconditionally.",
    "Someone who believes in you, always.",
    "A source of strength in every storm.",
    "And today — we celebrate someone truly irreplaceable.",
  ];

  useEffect(() => {
    const ts = texts.map((_, i) => setTimeout(() => setTp(i + 1), (i + 1) * 2500));
    const tn = setTimeout(onNext, texts.length * 2500 + 2800);
    return () => { ts.forEach(clearTimeout); clearTimeout(tn); };
  }, []);

  return (
    <PageWorld bg={<><FloatingParticles color="#ffd700" count={120} /><AuroraBorealis /></>}>
      <AnimatePresence mode="wait">
        {texts.map((text, i) =>
          tp === i + 1 ? (
            <motion.div key={text}
              initial={{ opacity: 0, y: 30, filter: 'blur(8px)', scale: 0.95 }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
              exit={{ opacity: 0, y: -30, filter: 'blur(8px)', scale: 0.95 }}
              transition={{ duration: 1.1 }}>
              <TextCard className="text-center">
                <p
                  className="text-white font-bold tracking-wide"
                  style={{
                    fontSize: 'clamp(1.6rem, 4vw, 2.6rem)',
                    lineHeight: 1.4,
                  }}
                >
                  {text}
                </p>
              </TextCard>
            </motion.div>
          ) : null
        )}
      </AnimatePresence>
      {tp >= texts.length && (
        <motion.span className="text-6xl" initial={{ scale: 0 }} animate={{ scale: [0, 1.4, 1] }}>💛</motion.span>
      )}
    </PageWorld>
  );
}

// ─── WORLD 3 — GALLERY ───────────────────────────────────────────────────────

function World3({ onNext }) {
  const [cp,      setCp]      = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [sel,     setSel]     = useState(null);

  useEffect(() => {
    if (showAll) return;
    if (cp < allPhotos.length - 1) {
      const t = setTimeout(() => setCp(p => p + 1), 2600);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setShowAll(true), 2600);
      return () => clearTimeout(t);
    }
  }, [cp, showAll]);

  return (
    <PageWorld scroll bg={<><FloatingParticles color="#ffd700" count={90} /><AuroraBorealis /></>}>
      <SectionTitle
        title="✨ The Memory Gallery ✨"
        subtitle="A few of my favourite moments of you, my sister."
      />

      {!showAll ? (
        <div className="flex items-center justify-center w-full" style={{ minHeight: '65vh' }}>
          <AnimatePresence mode="wait">
            <motion.div key={cp} className="w-full max-w-sm mx-auto"
              initial={{ opacity: 0, scale: 0.7, rotateY: -50 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.7, rotateY: 50 }}
              transition={{ duration: 1 }}>
              <PhotoFrame src={allPhotos[cp]} caption={photoCaptions[cp]} />
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl w-full">
            {allPhotos.map((p, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 25, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: i * 0.08 }}>
                <PhotoFrame src={p} caption={photoCaptions[i]} onClick={() => setSel(i)} />
              </motion.div>
            ))}
          </div>
          <div className="mt-10">
            <CTAButton onClick={onNext} delay={0.3}>Continue the Journey ✨</CTAButton>
          </div>
        </>
      )}

      <AnimatePresence>
        {sel !== null && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(12px)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSel(null)}>
            <motion.div className="max-w-lg w-full relative"
              initial={{ scale: 0.7 }} animate={{ scale: 1 }} exit={{ scale: 0.7 }}
              onClick={e => e.stopPropagation()}>
              <div
                className="p-2 rounded-2xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(250,204,21,0.2), rgba(168,85,247,0.2))',
                  border: '1px solid rgba(250,204,21,0.15)',
                }}
              >
                <img src={allPhotos[sel]} alt="" className="w-full rounded-xl max-h-[72vh] object-contain bg-black" />
                <p className="text-center text-white/75 mt-3 text-sm italic px-3 pb-1">{photoCaptions[sel]}</p>
              </div>
              <button
                type="button"
                className="absolute pointer-events-auto flex items-center justify-center transition-all"
                style={{
                  top: -12, right: -12, width: 32, height: 32, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.1)', color: '#fff', fontSize: 14,
                }}
                onClick={() => setSel(null)}
              >✕</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWorld>
  );
}

// ─── WORLD 4 — CONSTELLATION ─────────────────────────────────────────────────

function World4({ onNext }) {
  const [rev,  setRev]  = useState([]);
  const [done, setDone] = useState(false);

  // ✅ FIXED: Better positioning that keeps stars within safe bounds
  const pos = useMemo(() => {
    const cols = 5;
    const rows = 2;
    return constellationTraits.map((_, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      // Distribute stars in a 5x2 grid with safe margins
      const x = 15 + (col * (70 / (cols - 1))); // 15% to 85%
      const y = 25 + (row * 45); // 25% to 70%
      return { x, y };
    });
  }, []);

  const click = (i) => {
    if (rev.includes(i)) return;
    const n = [...rev, i];
    setRev(n);
    if (n.length === constellationTraits.length) setTimeout(() => setDone(true), 1000);
  };

  return (
    <motion.div
      className="fixed inset-0 z-10 flex flex-col items-center"
      style={{ overflow: 'hidden' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <CosmicScene>
        <GalaxyParticles />
        <FloatingParticles color="#87ceeb" count={80} />
      </CosmicScene>

      <div className="relative z-20 w-full h-full flex flex-col items-center pt-6 px-4">
        <SectionTitle
          title="✨ The Renu Constellation ✨"
          subtitle="Tap each star to discover what makes Renu uniquely special."
        />

        <div className="relative w-full flex-1" style={{ minHeight: '60vh', maxWidth: '1000px' }}>
          {/* SVG connecting lines */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 5 }}
            preserveAspectRatio="none"
          >
            {rev.map((si, i) => {
              if (i === 0) return null;
              const pi = rev[i - 1];
              return (
                <motion.line
                  key={i}
                  x1={`${pos[pi].x}%`} y1={`${pos[pi].y}%`}
                  x2={`${pos[si].x}%`} y2={`${pos[si].y}%`}
                  stroke="rgba(255,215,0,0.5)" strokeWidth="1.5"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7 }}
                />
              );
            })}
          </svg>

          {/* Stars */}
          {constellationTraits.map((trait, i) => (
            <div key={i}
              className="absolute pointer-events-auto"
              style={{
                left: `${pos[i].x}%`,
                top: `${pos[i].y}%`,
                transform: 'translate(-50%, -50%)',
                zIndex: 10,
              }}>
              <button
                type="button"
                onClick={() => click(i)}
                className="flex items-center justify-center transition-all duration-300 focus:outline-none"
                style={{
                  width: 48, height: 48, borderRadius: '50%',
                  background: rev.includes(i)
                    ? 'linear-gradient(90deg, #facc15, #f472b6)'
                    : 'rgba(255,255,255,0.1)',
                  border: rev.includes(i)
                    ? '1px solid rgba(250,204,21,0.5)'
                    : '1px solid rgba(255,255,255,0.2)',
                  boxShadow: rev.includes(i) ? '0 0 18px rgba(255,215,0,0.5)' : 'none',
                }}
              >
                <span className="text-lg">{rev.includes(i) ? '⭐' : '✦'}</span>
              </button>

              <AnimatePresence>
                {rev.includes(i) && (
                  <motion.div
                    className="absolute pointer-events-none"
                    style={{
                      top: '110%',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      zIndex: 15,
                    }}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div
                      style={{
                        background: 'rgba(0,0,0,0.75)',
                        backdropFilter: 'blur(4px)',
                        border: '1px solid rgba(250,204,21,0.3)',
                        borderRadius: 999,
                        padding: '4px 12px',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <span style={{ color: '#fef08a', fontSize: 12, fontWeight: 500 }}>{trait}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      {/* Completion overlay */}
      <AnimatePresence>
        {done && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <TextCard className="text-center mb-7" >
              <h3
                className="font-bold text-yellow-300 mb-2"
                style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
              >RENU ⭐</h3>
              <p className="text-white/80 italic" style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)' }}>
                A constellation of extraordinary qualities.
              </p>
            </TextCard>
            <CTAButton onClick={onNext}>Continue ✨</CTAButton>
          </motion.div>
        )}
      </AnimatePresence>

      <BackgroundEffects />
    </motion.div>
  );
}

// ─── WORLD 5 — HEART GARDEN ──────────────────────────────────────────────────

function World5({ onNext }) {
  const [rev, setRev] = useState([]);

  return (
    <PageWorld scroll bg={<><FloatingParticles color="#ff6b9d" count={150} /><AuroraBorealis /></>}>
      <SectionTitle
        title="💖 Heart Garden 💖"
        subtitle="Each heart holds a message written with love for my sister — click to reveal."
      />
      <div className="grid grid-cols-3 md:grid-cols-4 gap-5 max-w-2xl w-full">
        {heartMessages.map((msg, i) => (
          <motion.button type="button" key={i}
            className="flex flex-col items-center gap-2 pointer-events-auto focus:outline-none"
            onClick={() => { if (!rev.includes(i)) setRev(p => [...p, i]); }}
            whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}>
            <motion.span className="text-4xl md:text-5xl"
              animate={{ y: [0,-4,0] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.18 }}>
              {rev.includes(i) ? '💖' : '🤍'}
            </motion.span>
            <AnimatePresence>
              {rev.includes(i) && (
                <motion.div
                  style={{
                    background: 'rgba(0,0,0,0.5)',
                    border: '1px solid rgba(244,114,182,0.2)',
                    borderRadius: 12,
                    padding: '8px 10px',
                  }}
                  initial={{ opacity: 0, scale: 0.8, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}>
                  <p className="text-pink-200 text-center italic" style={{ fontSize: 11, lineHeight: 1.4 }}>{msg}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>
      <div className="mt-10">
        <CTAButton onClick={onNext} delay={0.8}>Continue ✨</CTAButton>
      </div>
    </PageWorld>
  );
}

// ─── WORLD 6 — MEMORY CINEMA ─────────────────────────────────────────────────

function World6({ onNext, setGlobalVolume }) {
  const [intro, setIntro] = useState(true);
  const [ended, setEnded] = useState(false);

  useEffect(() => { const t = setTimeout(() => setIntro(false), 3200); return () => clearTimeout(t); }, []);
  useEffect(() => {
    if (!intro) setGlobalVolume?.(0.1);
    return () => setGlobalVolume?.(0.5);
  }, [intro]);

  return (
    <PageWorld bg={<><FloatingParticles color="#ffd700" count={120} /><AuroraBorealis /></>}>
      <AnimatePresence mode="wait">
        {intro ? (
          <motion.div key="i"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}>
            <TextCard className="text-center">
              <h2
                className="font-bold text-white mb-3"
                style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}
              >🎬 The Memory Cinema 🎬</h2>
              <p
                className="text-white/70 italic"
                style={{ fontSize: 'clamp(1.05rem, 2vw, 1.3rem)' }}
              >"Every memory deserves its own moment."</p>
            </TextCard>
          </motion.div>
        ) : !ended ? (
          <motion.div key="v" className="w-full max-w-2xl"
            initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}>
            <VideoPlayer src={renuVid} title="A moment worth treasuring forever…" onEnd={() => setEnded(true)} />
          </motion.div>
        ) : (
          <motion.div key="p" className="flex flex-col items-center gap-8"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <TextCard className="text-center">
              <p
                className="text-yellow-200 italic font-semibold"
                style={{ fontSize: 'clamp(1.15rem, 2.5vw, 1.5rem)' }}
              >
                "Some memories become treasures you carry forever."
              </p>
            </TextCard>
            <CTAButton onClick={onNext}>Continue ✨</CTAButton>
          </motion.div>
        )}
      </AnimatePresence>
      {Array.from({ length: 5 }).map((_, i) => <FloatingLantern key={i} delay={i * 3} />)}
    </PageWorld>
  );
}

// ─── WORLD 7 — FAMILY THEATER ────────────────────────────────────────────────

function World7({ onNext, setGlobalVolume }) {
  const [intro, setIntro] = useState(true);
  const [ended, setEnded] = useState(false);

  useEffect(() => { const t = setTimeout(() => setIntro(false), 3200); return () => clearTimeout(t); }, []);
  useEffect(() => {
    if (!intro) setGlobalVolume?.(0.1);
    return () => setGlobalVolume?.(0.5);
  }, [intro]);

  return (
    <PageWorld bg={<><FloatingParticles color="#00ff88" count={120} /><AuroraBorealis /></>}>
      <AnimatePresence mode="wait">
        {intro ? (
          <motion.div key="i"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}>
            <TextCard className="text-center">
              <h2
                className="font-bold text-white mb-3"
                style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}
              >🎭 The Family Story Theater 🎭</h2>
              <p
                className="text-white/70 italic"
                style={{ fontSize: 'clamp(1.05rem, 2vw, 1.3rem)' }}
              >"Some moments are too precious to ever forget."</p>
            </TextCard>
          </motion.div>
        ) : !ended ? (
          <motion.div key="v" className="w-full max-w-2xl"
            initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }}>
            <VideoPlayer src={renuVid1} title="Family — the greatest treasure of them all." onEnd={() => setEnded(true)} />
          </motion.div>
        ) : (
          <motion.div key="p" className="flex flex-col items-center gap-8"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <TextCard className="text-center">
              <p
                className="text-pink-200 italic font-semibold"
                style={{ fontSize: 'clamp(1.15rem, 2.5vw, 1.5rem)' }}
              >
                "Thank you for every single beautiful memory."
              </p>
            </TextCard>
            <CTAButton onClick={onNext}>Continue ✨</CTAButton>
          </motion.div>
        )}
      </AnimatePresence>
      {Array.from({ length: 5 }).map((_, i) => <FloatingLantern key={i} delay={i * 2.5} />)}
    </PageWorld>
  );
}

// ─── WORLD 8 — WISH TREE ─────────────────────────────────────────────────────

function World8({ onNext }) {
  const [rev, setRev] = useState([]);

  return (
    <PageWorld scroll bg={<><FloatingParticles color="#00ff88" count={120} /></>}>
      <SectionTitle
        title="🌳 The Wish Tree 🌳"
        subtitle="Touch each leaf to reveal a birthday wish made especially for Renu."
      />
      <motion.span className="text-8xl md:text-9xl mb-4 select-none"
        initial={{ scale: 0 }} animate={{ scale: 1 }}
        transition={{ type: 'spring', duration: 1.6 }}>🌳</motion.span>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-2xl w-full">
        {wishTreeLeaves.map((w, i) => (
          <motion.button
            type="button"
            key={i}
            className="p-4 rounded-xl text-center pointer-events-auto focus:outline-none transition-all flex items-center justify-center"
            style={{
              minHeight: 72,
              background: rev.includes(i)
                ? 'linear-gradient(135deg, rgba(34,197,94,0.18), rgba(16,185,129,0.18))'
                : 'rgba(255,255,255,0.05)',
              border: rev.includes(i)
                ? '1px solid rgba(74,222,128,0.22)'
                : '1px solid rgba(255,255,255,0.08)',
            }}
            onClick={() => { if (!rev.includes(i)) setRev(p => [...p, i]); }}
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}>
            {rev.includes(i) ? (
              <motion.p className="text-green-200 text-xs md:text-sm italic leading-snug"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                🍃 {w}
              </motion.p>
            ) : (
              <motion.span className="text-2xl"
                animate={{ rotate: [0, 8, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}>🍂</motion.span>
            )}
          </motion.button>
        ))}
      </div>
      <div className="mt-10">
        <CTAButton onClick={onNext}>Continue ✨</CTAButton>
      </div>
    </PageWorld>
  );
}

// ─── WORLD 9 — 17 REASONS ────────────────────────────────────────────────────

function World9({ onNext }) {
  const [flipped, setFlipped] = useState([]);

  return (
    <PageWorld scroll bg={<><FloatingParticles color="#ffd700" count={120} /><AuroraBorealis /></>}>
      <SectionTitle
        title="⭐ 17 Reasons Renu is Amazing ⭐"
        subtitle="Click each card to reveal why my sister means the world to me."
      />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-w-4xl w-full">
        {seventeenReasons.map((r, i) => (
          <motion.button type="button" key={i}
            className="pointer-events-auto focus:outline-none"
            style={{ perspective: '900px' }}
            onClick={() => { if (!flipped.includes(i)) setFlipped(p => [...p, i]); }}
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}>
            <motion.div className="relative h-40 w-full"
              animate={{ rotateY: flipped.includes(i) ? 180 : 0 }}
              transition={{ duration: 0.65 }}
              style={{ transformStyle: 'preserve-3d' }}>
              <div
                className="absolute inset-0 rounded-xl flex flex-col items-center justify-center gap-2 p-3 transition-all"
                style={{
                  background: 'rgba(234,179,8,0.1)',
                  border: '1px solid rgba(250,204,21,0.15)',
                  backfaceVisibility: 'hidden',
                }}
              >
                <span className="text-3xl">✨</span>
                <span className="text-white/60 text-sm font-medium">#{i + 1}</span>
              </div>
              <div
                className="absolute inset-0 rounded-xl flex flex-col items-center justify-center gap-1.5 p-3"
                style={{
                  background: 'linear-gradient(135deg, rgba(234,179,8,0.2), rgba(236,72,153,0.2))',
                  border: '1px solid rgba(250,204,21,0.25)',
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
              >
                <span className="text-2xl">⭐</span>
                <h4 className="text-yellow-200 text-xs md:text-sm font-bold text-center leading-tight">{r.title}</h4>
                <p className="text-white/65 text-center italic leading-tight" style={{ fontSize: 10 }}>{r.desc}</p>
              </div>
            </motion.div>
          </motion.button>
        ))}
      </div>
      <div className="mt-10">
        <CTAButton onClick={onNext}>Continue ✨</CTAButton>
      </div>
    </PageWorld>
  );
}

// ─── WORLD 10 — LETTER ───────────────────────────────────────────────────────

function World10({ onNext }) {
  const [doorOpen,   setDoorOpen]   = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const open = useCallback(() => {
    if (doorOpen) return;
    setDoorOpen(true);
    setTimeout(() => setShowLetter(true), 1600);
  }, [doorOpen]);

  useEffect(() => {
    const t = setTimeout(open, 3500);
    return () => clearTimeout(t);
  }, []);

  if (!showLetter) {
    return (
      <PageWorld bg={<FloatingParticles color="#ffd700" count={90} />}>
        <TextCard className="text-center">
          <p
            className="text-white font-bold italic"
            style={{ fontSize: 'clamp(1.3rem, 3vw, 1.8rem)' }}
          >"A letter written from the heart."</p>
        </TextCard>
        <motion.button type="button"
          className="pointer-events-auto focus:outline-none select-none"
          style={{ fontSize: 'clamp(80px, 12vw, 110px)' }}
          animate={doorOpen
            ? { scale:[1,1.15,0], rotateY:[0,90,180], opacity:[1,1,0] }
            : { scale:[1,1.04,1] }}
          transition={doorOpen ? { duration: 1.6 } : { duration: 2, repeat: Infinity }}
          onClick={open}>🚪</motion.button>
        {!doorOpen && (
          <motion.p className="text-white/60 text-base"
            animate={{ opacity:[0.3,0.8,0.3] }} transition={{ duration: 2, repeat: Infinity }}>
            Click the door to open…
          </motion.p>
        )}
      </PageWorld>
    );
  }

  return (
    <PageWorld scroll bg={<FloatingParticles color="#ffd700" count={90} />}>
      <SectionTitle title="💌 A Letter For You 💌" subtitle="From your brother, with every bit of love." />
      <motion.div className="max-w-2xl w-full"
        initial={{ opacity: 0, y: 35, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2 }}>
        <div
          className="p-6 md:p-9 rounded-2xl shadow-2xl"
          style={{
            background: 'linear-gradient(135deg, rgba(120,53,15,0.32), rgba(113,63,18,0.22), rgba(146,64,14,0.28))',
            border: '1px solid rgba(202,138,4,0.18)',
          }}
        >
          <p
            className="whitespace-pre-line font-serif italic"
            style={{
              color: 'rgba(254,243,199,0.9)',
              fontSize: 'clamp(0.9rem, 1.6vw, 1.05rem)',
              lineHeight: 1.85,
            }}
          >
            {brotherLetter}
          </p>
          <div className="flex justify-center mt-7">
            <motion.div
              className="flex items-center justify-center shadow-xl"
              style={{
                width: 48, height: 48, borderRadius: '50%',
                background: 'linear-gradient(135deg, #b91c1c, #7f1d1d)',
                border: '2px solid rgba(220,38,38,0.3)',
              }}
              animate={{ scale:[1,1.06,1] }} transition={{ duration: 3, repeat: Infinity }}>
              <span className="text-xl">❤️</span>
            </motion.div>
          </div>
        </div>
      </motion.div>
      <div className="mt-8">
        <CTAButton onClick={onNext} delay={1.2}>Continue ✨</CTAButton>
      </div>
    </PageWorld>
  );
}

// ─── WORLD 11 — TIMELINE ──────────────────────────────────────────────────────

function World11({ onNext }) {
  const [revealed, setRevealed] = useState([]);

  return (
    <PageWorld scroll bg={<><FloatingParticles color="#a78bfa" count={120} /><AuroraBorealis /></>}>
      <SectionTitle
        title="📖 The Story of Renu 📖"
        subtitle="Every chapter of your life has been more wonderful than the last."
      />
      <div className="relative max-w-2xl w-full">
        <div
          className="absolute top-0 bottom-0"
          style={{
            left: 24,
            width: 2,
            background: 'linear-gradient(to bottom, rgba(250,204,21,0.4), rgba(244,114,182,0.4), rgba(192,132,252,0.4))',
          }}
        />
        <div className="flex flex-col gap-6 pl-16 md:pl-20">
          {timelineEvents.map((ev, i) => (
            <motion.div key={i} className="relative"
              initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}>
              <div
                className="absolute flex items-center justify-center transition-all cursor-pointer z-10"
                style={{
                  left: -40,
                  top: 12,
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: revealed.includes(i) ? 'linear-gradient(135deg,#ffd700,#ff6b9d)' : 'rgba(255,255,255,0.08)',
                  border: revealed.includes(i) ? '2px solid #ffd700' : '2px solid rgba(255,255,255,0.2)',
                  boxShadow: revealed.includes(i) ? '0 0 12px rgba(255,215,0,0.5)' : 'none',
                }}
                onClick={() => { if (!revealed.includes(i)) setRevealed(p => [...p, i]); }}>
                <span className="text-xs">{ev.icon}</span>
              </div>
              <div
                className="p-4 rounded-2xl transition-all duration-500 cursor-pointer"
                style={{
                  background: revealed.includes(i)
                    ? 'linear-gradient(135deg, rgba(234,179,8,0.15), rgba(236,72,153,0.15))'
                    : 'rgba(255,255,255,0.05)',
                  border: revealed.includes(i)
                    ? '1px solid rgba(250,204,21,0.22)'
                    : '1px solid rgba(255,255,255,0.08)',
                }}
                onClick={() => { if (!revealed.includes(i)) setRevealed(p => [...p, i]); }}>
                <span className="text-yellow-400/70 text-xs font-medium tracking-wider uppercase">{ev.year}</span>
                <h3 className="text-white text-lg md:text-xl font-bold mt-0.5">{ev.title}</h3>
                {revealed.includes(i) ? (
                  <motion.p className="text-white/75 text-sm md:text-base mt-1.5 leading-relaxed"
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                    {ev.desc}
                  </motion.p>
                ) : (
                  <p className="text-white/35 text-xs mt-1 italic">Click to reveal…</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="mt-10">
        <CTAButton onClick={onNext}>Continue ✨</CTAButton>
      </div>
    </PageWorld>
  );
}

// ─── WORLD 12 — ACHIEVEMENT HALL ─────────────────────────────────────────────

function World12({ onNext }) {
  const [rev, setRev] = useState([]);

  return (
    <PageWorld scroll bg={<FloatingParticles color="#ffd700" count={140} />}>
      <SectionTitle
        title="🏆 Achievement Hall 🏆"
        subtitle="Every single one of these belongs to Renu — she truly deserves them all."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl w-full">
        {awards.map((a, i) => (
          <motion.button
            type="button"
            key={i}
            className="p-6 rounded-2xl text-center pointer-events-auto focus:outline-none transition-all duration-500"
            style={{
              background: rev.includes(i)
                ? 'linear-gradient(135deg, rgba(234,179,8,0.2), rgba(245,158,11,0.2))'
                : 'rgba(255,255,255,0.05)',
              border: rev.includes(i)
                ? '2px solid rgba(250,204,21,0.3)'
                : '1px solid rgba(255,255,255,0.08)',
              boxShadow: rev.includes(i) ? '0 8px 30px rgba(255,215,0,0.12)' : 'none',
            }}
            onClick={() => { if (!rev.includes(i)) setRev(p => [...p, i]); }}
            whileHover={{ scale: 1.04, y: -5 }} whileTap={{ scale: 0.96 }}
            initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12 }}>
            <motion.span className="text-5xl block mb-3"
              animate={rev.includes(i) ? { scale:[1,1.25,1], rotate:[0,10,-10,0] } : {}}
              transition={{ duration: 0.8 }}>
              {rev.includes(i) ? a.icon : '🎁'}
            </motion.span>
            {rev.includes(i) ? (
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                <h3 className="text-yellow-200 text-base md:text-lg font-bold">{a.title}</h3>
                <p className="text-white/70 text-xs md:text-sm mt-1.5 italic leading-snug">{a.desc}</p>
                <p className="text-white/40 text-xs mt-2">Awarded to Renu ❤️</p>
              </motion.div>
            ) : (
              <p className="text-white/40 text-sm">Click to reveal your award</p>
            )}
          </motion.button>
        ))}
      </div>
      <div className="mt-10">
        <CTAButton onClick={onNext}>Continue ✨</CTAButton>
      </div>
    </PageWorld>
  );
}

// ─── WORLD 13 — SECRET GIFTS ─────────────────────────────────────────────────

function World13({ onNext }) {
  const [opened, setOpened] = useState([]);

  return (
    <PageWorld scroll bg={<><FloatingParticles color="#ff6b9d" count={120} /><FloatingParticles color="#ffd700" count={60} /></>}>
      <SectionTitle
        title="🎁 Secret Gift Boxes 🎁"
        subtitle="Open each gift to reveal a special surprise made just for you."
      />
      <div className="grid grid-cols-2 gap-6 max-w-lg w-full">
        {secretGifts.map((gift, i) => (
          <motion.button type="button" key={i}
            className="pointer-events-auto focus:outline-none flex flex-col items-center"
            onClick={() => { if (!opened.includes(i)) setOpened(p => [...p, i]); }}
            whileTap={{ scale: 0.92 }}
            initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}>
            {opened.includes(i) ? (
              <motion.div
                className="p-5 rounded-2xl shadow-xl w-full flex flex-col items-center justify-center gap-3"
                style={{
                  background: 'linear-gradient(135deg, rgba(236,72,153,0.22), rgba(168,85,247,0.22))',
                  border: '1px solid rgba(244,114,182,0.22)',
                  minHeight: 140,
                }}
                initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', duration: 0.75 }}>
                <span className="text-3xl">{gift.emoji}</span>
                <p className="text-pink-200 text-sm italic text-center leading-relaxed">{gift.content}</p>
              </motion.div>
            ) : (
              <motion.div
                className="flex flex-col items-center gap-3 p-6 rounded-2xl w-full justify-center transition-all"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  minHeight: 140,
                }}
                animate={{ y:[0,-6,0], rotate:[0,2,-2,0] }}
                transition={{ duration: 2.5, repeat: Infinity }}>
                <span className="text-5xl">🎁</span>
                <p className="text-white/45 text-xs">Tap to open</p>
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
      <motion.p className="text-white/40 text-sm mt-4"
        animate={{ opacity:[0.4,0.8,0.4] }} transition={{ duration: 2, repeat: Infinity }}>
        {opened.length}/{secretGifts.length} gifts opened ✨
      </motion.p>
      <div className="mt-7">
        <CTAButton onClick={onNext}>Continue ✨</CTAButton>
      </div>
    </PageWorld>
  );
}

// ─── WORLD 14 — BIRTHDAY PALACE ──────────────────────────────────────────────

function World14({ onNext }) {
  const [showCake,  setShowCake]  = useState(false);
  const [lit,       setLit]       = useState([]);
  const [celebrate, setCelebrate] = useState(false);

  useEffect(() => { const t = setTimeout(() => setShowCake(true), 2000); return () => clearTimeout(t); }, []);
  useEffect(() => { if (lit.length === 17) setTimeout(() => setCelebrate(true), 1000); }, [lit]);

  return (
    <PageWorld scroll bg={<><FloatingParticles color="#ffd700" count={160} /><AuroraBorealis /></>}>
      <SectionTitle
        title="🏰 The Birthday Palace 🏰"
        subtitle="A celebration made with love for Renu's 17th birthday."
      />

      <motion.p
        className="font-bold text-pink-300"
        style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2rem)' }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
        HAPPY BIRTHDAY RENU ❤️
      </motion.p>

      <motion.div
        className="rounded-full overflow-hidden shadow-xl"
        style={{
          width: 96,
          height: 96,
          border: '2px solid rgba(250,204,21,0.4)',
        }}
        initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1, y:[0,-5,0] }}
        transition={{ delay: 0.7, duration: 3, y:{ repeat: Infinity, duration: 3 } }}>
        <img src={renu} alt="" className="w-full h-full object-cover" />
      </motion.div>

      {showCake && (
        <motion.div className="flex flex-col items-center gap-4"
          initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}>
          <TextCard className="text-center">
            <p className="text-white/75 text-sm md:text-base">Light all 17 candles to make her wishes come true! 🕯️</p>
          </TextCard>

          <motion.span className="text-[80px] md:text-[100px] leading-none select-none"
            animate={{ scale:[1,1.02,1] }} transition={{ duration: 2.5, repeat: Infinity }}>🎂</motion.span>

          <div className="grid grid-cols-6 sm:grid-cols-9 gap-2.5 max-w-xs">
            {candleWishes.map((w, i) => (
              <div key={i} className="relative flex flex-col items-center">
                <motion.button type="button"
                  className="text-2xl pointer-events-auto focus:outline-none select-none"
                  onClick={() => { if (!lit.includes(i)) setLit(p => [...p, i]); }}
                  whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.85 }}
                  style={{ filter: lit.includes(i) ? 'drop-shadow(0 0 6px rgba(255,200,0,0.8))' : 'none' }}>
                  {lit.includes(i) ? '🕯️' : '🖤'}
                </motion.button>
                {lit.includes(i) && (
                  <motion.div
                    className="absolute z-30 pointer-events-none"
                    style={{ top: 32 }}
                    initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
                    <div
                      style={{
                        background: 'rgba(0,0,0,0.8)',
                        border: '1px solid rgba(250,204,21,0.22)',
                        borderRadius: 6,
                        padding: '2px 4px',
                      }}
                    >
                      <p className="text-center whitespace-nowrap" style={{ fontSize: 7, color: 'rgba(254,240,138,0.85)' }}>{w}</p>
                    </div>
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          <motion.p className="text-white/45 text-sm md:text-base"
            animate={{ opacity:[0.4,0.9,0.4] }} transition={{ duration: 2, repeat: Infinity }}>
            {lit.length}/17 candles lit ✨
          </motion.p>
        </motion.div>
      )}

      <AnimatePresence>
        {celebrate && (
          <motion.div className="fixed inset-0 z-40 flex flex-col items-center justify-center"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div
              className="absolute inset-0"
              style={{ background: 'rgba(0,0,0,0.72)', backdropFilter: 'blur(4px)' }}
            />
            <Confetti count={60} />
            <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
              <motion.h1
                className="font-black text-yellow-300"
                style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}
                initial={{ scale: 0 }} animate={{ scale:[0,1.25,1] }}
                transition={{ duration: 1.3, type: 'spring' }}>
                🎉 HAPPY BIRTHDAY! 🎉
              </motion.h1>
              <TextCard className="text-center">
                <p
                  className="text-pink-300 font-bold"
                  style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2rem)' }}
                >RENU ❤️</p>
                <p
                  className="text-white/75 mt-2 italic"
                  style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.1rem)' }}
                >
                  All 17 wishes are now alive in the universe for you.
                </p>
              </TextCard>
              <CTAButton onClick={onNext} delay={1.8}>Continue the Celebration ✨</CTAButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {Array.from({ length: 5 }).map((_, i) => <FloatingLantern key={i} delay={i * 2.2} />)}
    </PageWorld>
  );
}

// ─── WORLD 15 — FIREWORKS ────────────────────────────────────────────────────

function World15({ onNext }) {
  const fw = useMemo(() =>
    Array.from({ length: 6 }).map(() => ({
      x: `${14 + Math.random() * 70}%`,
      y: `${8 + Math.random() * 48}%`,
    })), []);

  return (
    <PageWorld bg={<><FloatingParticles color="#ffd700" count={200} speed={1} /><FloatingParticles color="#ff6b9d" count={100} speed={0.8} /></>}>
      {fw.map((p, i) => <Firework key={i} x={p.x} y={p.y} delay={i * 0.55} />)}
      <Confetti count={45} />

      <TextCard className="text-center">
        <motion.h1
          className="font-black"
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            background: 'linear-gradient(90deg, #fef08a, #f9a8d4, #fde68a)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 1, type: 'spring' }}>
          HAPPY BIRTHDAY
        </motion.h1>
        <motion.h2
          className="font-black text-pink-300 mt-2"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
          RENU ❤️
        </motion.h2>
        <motion.p
          className="text-white/75 italic mt-3"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
          You deserve every firework in the sky tonight.
        </motion.p>
      </TextCard>

      <motion.div
        className="rounded-full overflow-hidden shadow-xl"
        style={{ width: 96, height: 96, border: '2px solid rgba(250,204,21,0.4)' }}
        initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5 }}>
        <img src={renu1} alt="" className="w-full h-full object-cover" />
      </motion.div>

      <CTAButton onClick={onNext} delay={2.5}>Continue ✨</CTAButton>
      {Array.from({ length: 8 }).map((_, i) => <FloatingLantern key={i} delay={i * 1.8} />)}
    </PageWorld>
  );
}

// ─── WORLD 16 — DREAM KINGDOM ────────────────────────────────────────────────

function World16({ onNext }) {
  return (
    <PageWorld bg={<><FloatingParticles color="#ffd700" count={120} /><FloatingParticles color="#00ff88" count={80} /><AuroraBorealis /></>}>
      <div className="flex gap-3 text-4xl md:text-5xl">
        {['🏝️','⛰️','🌊','☁️','🌈'].map((e, i) => (
          <motion.span key={i} className="select-none"
            animate={{ y:[0,-12,0] }} transition={{ duration: 3, delay: i * 0.3, repeat: Infinity }}>
            {e}
          </motion.span>
        ))}
      </div>

      <TextCard className="text-center">
        <h2
          className="font-bold text-white mb-3"
          style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)' }}
        >✨ The Dream Kingdom ✨</h2>
        <p
          className="text-yellow-200/90 italic"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.3rem)', lineHeight: 1.7 }}
        >
          "May your future be filled with happiness, success, adventure, health, and memories so beautiful they make your heart sing."
        </p>
      </TextCard>

      <div className="flex flex-wrap justify-center gap-3">
        {['🌟 Happiness','🏆 Success','🗺️ Adventure','💚 Health','📸 Memories','💫 Magic'].map((item, i) => (
          <motion.div
            key={i}
            className="text-white/75 font-medium"
            style={{
              padding: '8px 16px',
              borderRadius: 999,
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              fontSize: 'clamp(0.85rem, 1.4vw, 1rem)',
            }}
            animate={{ y:[0,-5,0] }} transition={{ duration: 2.5, delay: i * 0.3, repeat: Infinity }}>
            {item}
          </motion.div>
        ))}
      </div>

      <CTAButton onClick={onNext} delay={2}>The Grand Finale ✨</CTAButton>
      {Array.from({ length: 6 }).map((_, i) => <FloatingLantern key={i} delay={i * 3} />)}
    </PageWorld>
  );
}

// ─── WORLD 17 — GRAND CELEBRATION ────────────────────────────────────────────

function World17({ onNext }) {
  const [phase, setPhase] = useState(0);
  const v1 = useRef();
  const v2 = useRef();

  useEffect(() => { const t = setTimeout(() => setPhase(1), 2200); return () => clearTimeout(t); }, []);

  return (
    <PageWorld scroll bg={<><FloatingParticles color="#ffd700" count={220} speed={1.1} /><FloatingParticles color="#ff6b9d" count={120} speed={0.8} /></>}>
      <Confetti count={55} />
      <SectionTitle
        title="🎊 HAPPY BIRTHDAY RENU ❤️ 🎊"
        subtitle="Today the entire universe celebrates you, my sister."
      />

      <motion.div
        className="rounded-full overflow-hidden shadow-2xl"
        style={{
          width: 144,
          height: 144,
          border: '4px solid rgba(250,204,21,0.5)',
          boxShadow: '0 8px 30px rgba(250,204,21,0.2)',
        }}
        initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1, y:[0,-6,0] }}
        transition={{ delay: 0.5, duration: 3, y:{ repeat: Infinity, duration: 3 } }}>
        <img src={renu2} alt="" className="w-full h-full object-cover" />
      </motion.div>

      {phase >= 1 && (
        <motion.div className="max-w-3xl w-full"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              className="rounded-2xl overflow-hidden shadow-xl"
              style={{ border: '1px solid rgba(250,204,21,0.18)' }}
            >
              <video ref={v1} src={renuVid} className="w-full max-h-[36vh] object-contain bg-black" muted loop playsInline autoPlay />
            </div>
            <div
              className="rounded-2xl overflow-hidden shadow-xl"
              style={{ border: '1px solid rgba(244,114,182,0.18)' }}
            >
              <video ref={v2} src={renuVid1} className="w-full max-h-[36vh] object-contain bg-black" muted loop playsInline autoPlay />
            </div>
          </div>
        </motion.div>
      )}

      <TextCard className="text-center">
        <p
          className="text-white/90 leading-relaxed"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)' }}
        >
          "You are my sister, my pride, and one of the greatest blessings of my life.
          Thank you for being exactly who you are."
        </p>
      </TextCard>

      <div className="mt-4">
        <CTAButton onClick={onNext} delay={2.5}>The Final Chapter ✨</CTAButton>
      </div>
      {Array.from({ length: 9 }).map((_, i) => <FloatingLantern key={i} delay={i * 1.8} />)}
    </PageWorld>
  );
}

// ─── WORLD 18 — FINAL ENDING ─────────────────────────────────────────────────

function World18({ onReplay }) {
  const [tp,          setTp]          = useState(0);
  const [showMontage, setShowMontage] = useState(false);
  const [showFinal,   setShowFinal]   = useState(false);
  const [cp,          setCp]          = useState(0);
  const [vp,          setVp]          = useState(0);

  const texts = [
    "Among billions of stars in this universe…",
    "Some shine in ways that take your breath away.",
    "Among billions of stories ever written…",
    "Some are too beautiful to ever forget.",
    "Among billions of people on this earth…",
    "There is only one Renu.",
    "My sister. My pride. My favourite person.",
    "Thank you for being exactly who you are.",
    "Happy 17th Birthday, Renu.",
    "May every dream you have ever dreamed find its way to you.",
  ];

  useEffect(() => {
    const ts = texts.map((_, i) => setTimeout(() => setTp(i + 1), (i + 1) * 3000));
    const tm = setTimeout(() => setShowMontage(true), texts.length * 3000 + 1500);
    return () => { ts.forEach(clearTimeout); clearTimeout(tm); };
  }, []);

  useEffect(() => {
    if (!showMontage) return;
    if (cp < allPhotos.length) {
      const t = setTimeout(() => setCp(p => p + 1), 2300);
      return () => clearTimeout(t);
    } else {
      setVp(1);
      const t1 = setTimeout(() => setVp(2), 5800);
      const t2 = setTimeout(() => setShowFinal(true), 11500);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }
  }, [showMontage, cp]);

  if (showFinal) {
    return (
      <PageWorld bg={<><GalaxyParticles /><FloatingParticles color="#ffd700" count={60} speed={0.15} /></>}>
        <motion.h1
          className="font-black"
          style={{
            fontSize: 'clamp(3rem, 8vw, 5rem)',
            background: 'linear-gradient(90deg, #fef08a, #f9a8d4, #fde68a)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 1.8, type: 'spring' }}>
          FOR RENU ❤️
        </motion.h1>

        <TextCard className="text-center">
          <p
            className="text-white/80 tracking-wider font-semibold"
            style={{ fontSize: 'clamp(1.15rem, 2.5vw, 1.5rem)' }}
          >
            FROM YOUR BROTHER, WITH ALL HIS LOVE
          </p>
          <p
            className="text-white/60 italic mt-3"
            style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.1rem)' }}
          >
            "The universe is better because you exist."
          </p>
        </TextCard>

        <motion.span className="text-5xl select-none"
          animate={{ scale:[1,1.25,1], opacity:[0.6,1,0.6] }}
          transition={{ duration: 3, repeat: Infinity }}>⭐</motion.span>

        <CTAButton onClick={onReplay} delay={2.8}>✨ Replay the Universe ✨</CTAButton>

        {Array.from({ length: 5 }).map((_, i) => <Butterfly key={i} delay={i * 1.8} />)}
        {Array.from({ length: 5 }).map((_, i) => <RosePetal key={`rp${i}`} delay={i * 2} />)}
      </PageWorld>
    );
  }

  return (
    <PageWorld bg={<><FloatingParticles color="#ffd700" count={80} speed={0.2} /><AuroraBorealis /></>}>
      {!showMontage ? (
        <AnimatePresence mode="wait">
          {texts.map((text, i) =>
            tp === i + 1 ? (
              <motion.div key={text}
                initial={{ opacity: 0, y: 28, filter: 'blur(8px)', scale: 0.95 }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
                exit={{ opacity: 0, y: -28, filter: 'blur(8px)', scale: 0.95 }}
                transition={{ duration: 1.4 }}>
                <TextCard className="text-center">
                  <p
                    className={`font-bold tracking-wide ${
                      text.includes('Happy') || text.includes('only one') || text.includes('My sister')
                        ? 'text-pink-300'
                        : 'text-white'
                    }`}
                    style={{
                      fontSize: text.includes('Happy') || text.includes('only one') || text.includes('My sister')
                        ? 'clamp(1.7rem, 4vw, 2.6rem)'
                        : 'clamp(1.4rem, 3.2vw, 2.1rem)',
                      lineHeight: 1.4,
                    }}
                  >{text}</p>
                </TextCard>
              </motion.div>
            ) : null
          )}
        </AnimatePresence>
      ) : (
        <div className="w-full flex flex-col items-center gap-6">
          {cp < allPhotos.length && (
            <AnimatePresence mode="wait">
              <motion.div key={cp} className="flex flex-col items-center gap-3"
                initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }} transition={{ duration: 0.9 }}>
                <div
                  className="rounded-2xl overflow-hidden shadow-2xl"
                  style={{
                    width: 256,
                    height: 256,
                    border: '2px solid rgba(250,204,21,0.25)',
                  }}
                >
                  <img src={allPhotos[cp]} alt="" className="w-full h-full object-cover" />
                </div>
                <p className="text-white/65 text-sm italic">{photoCaptions[cp]}</p>
              </motion.div>
            </AnimatePresence>
          )}
          {vp === 1 && (
            <motion.div
              className="rounded-xl overflow-hidden max-w-sm w-full"
              style={{ border: '1px solid rgba(250,204,21,0.18)' }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <video src={renuVid} className="w-full max-h-[42vh] object-contain bg-black" autoPlay muted playsInline />
            </motion.div>
          )}
          {vp === 2 && (
            <motion.div
              className="rounded-xl overflow-hidden max-w-sm w-full"
              style={{ border: '1px solid rgba(244,114,182,0.18)' }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <video src={renuVid1} className="w-full max-h-[42vh] object-contain bg-black" autoPlay muted playsInline />
            </motion.div>
          )}
        </div>
      )}
    </PageWorld>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function App() {
  const [loading,   setLoading]   = useState(true);
  const [world,     setWorld]     = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume,    setVolume]    = useState(0.5);
  const audioRef       = useRef(null);
  const musicStartedRef = useRef(false);

  useEffect(() => {
    audioRef.current = new Audio(musicFile);
    audioRef.current.loop    = true;
    audioRef.current.volume  = volume;
    audioRef.current.preload = 'auto';
    return () => { audioRef.current?.pause(); audioRef.current = null; };
  }, []);

  const startMusic = useCallback(() => {
    if (audioRef.current && !musicStartedRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
        musicStartedRef.current = true;
      }).catch(() => {});
    }
  }, []);

  const setGlobalVolume = useCallback((v) => {
    if (audioRef.current) gsap.to(audioRef.current, { volume: v, duration: 1 });
  }, []);

  const next   = useCallback(() => setWorld(p => p + 1), []);
  const replay = useCallback(() => { setWorld(0); }, []);
  const onLoad = useCallback(() => { setLoading(false); startMusic(); }, [startMusic]);

  useEffect(() => {
    const h = () => {
      if (!musicStartedRef.current) startMusic();
      window.removeEventListener('click', h);
    };
    window.addEventListener('click', h);
    return () => window.removeEventListener('click', h);
  }, [startMusic]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  return (
    <div
      className="relative w-full text-white"
      style={{
        minHeight: '100vh',
        background: '#000',
        overflow: 'hidden',
      }}
    >
      {/* Backgrounds */}
      <div
        className="fixed inset-0 z-0"
        style={{ background: 'linear-gradient(to bottom, #0a0015, #0d0025, #050010)' }}
      />
      <div
        className="fixed inset-0 z-[1] pointer-events-none"
        style={{ background: 'rgba(0,0,0,0.25)' }}
      />
      <div className="fixed inset-0 z-[1] pointer-events-none"
        style={{ background: 'radial-gradient(circle at center, transparent 28%, rgba(0,0,0,0.42) 100%)' }} />

      <AnimatePresence mode="wait">
        {loading               && <LoadingScreen key="load" onComplete={onLoad} />}
        {!loading && world === 0  && <World1  key="w1"  onNext={next} />}
        {!loading && world === 1  && <World2  key="w2"  onNext={next} />}
        {!loading && world === 2  && <World3  key="w3"  onNext={next} />}
        {!loading && world === 3  && <World4  key="w4"  onNext={next} />}
        {!loading && world === 4  && <World5  key="w5"  onNext={next} />}
        {!loading && world === 5  && <World6  key="w6"  onNext={next} setGlobalVolume={setGlobalVolume} />}
        {!loading && world === 6  && <World7  key="w7"  onNext={next} setGlobalVolume={setGlobalVolume} />}
        {!loading && world === 7  && <World8  key="w8"  onNext={next} />}
        {!loading && world === 8  && <World9  key="w9"  onNext={next} />}
        {!loading && world === 9  && <World10 key="w10" onNext={next} />}
        {!loading && world === 10 && <World11 key="w11" onNext={next} />}
        {!loading && world === 11 && <World12 key="w12" onNext={next} />}
        {!loading && world === 12 && <World13 key="w13" onNext={next} />}
        {!loading && world === 13 && <World14 key="w14" onNext={next} />}
        {!loading && world === 14 && <World15 key="w15" onNext={next} />}
        {!loading && world === 15 && <World16 key="w16" onNext={next} />}
        {!loading && world === 16 && <World17 key="w17" onNext={next} />}
        {!loading && world === 17 && <World18 key="w18" onReplay={replay} />}
      </AnimatePresence>

      {/* Music — top right */}
      {!loading && (
        <MusicController
          audioRef={audioRef}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          volume={volume}
          setVolume={setVolume}
        />
      )}

      {/* World counter — top left */}
      {!loading && world > 0 && world < 17 && (
        <div
          className="fixed top-3 left-3 z-50 pointer-events-none"
          style={{
            padding: '4px 10px',
            borderRadius: 999,
            background: 'rgba(0,0,0,0.45)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: 'rgba(255,255,255,0.5)',
            fontSize: 10,
          }}
        >
          ✨ {world + 1} / 18
        </div>
      )}
    </div>
  );
}