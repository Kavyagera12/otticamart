"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { Loader2, Star, Zap, ShoppingBag } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import confetti from "canvas-confetti";

const Marquee = ({ text, direction = 1 }: { text: string; direction?: number }) => {
  return (
    <div className="flex overflow-hidden whitespace-nowrap bg-white text-black py-4 border-y border-black/5">
      <motion.div
        className="flex gap-12 text-sm font-medium tracking-[0.2em] uppercase items-center opacity-80"
        animate={{ x: direction * -1000 }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 30,
        }}
      >
        {[...Array(10)].map((_, i) => (
          <span key={i} className="flex items-center gap-12">
            {text} <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default function Home() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  // Mouse Spotlight Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Tilt Card Logic
  const x = useMotionValue(0);
  const yTilt = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(yTilt);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMoveCard = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    yTilt.set(yPct);
  };

  const handleMouseLeaveCard = () => {
    x.set(0);
    yTilt.set(0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setEmail("");
      // Trigger Confetti
      const duration = 5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);
    }, 1500);
  };

  return (
    <div ref={containerRef} className="relative min-h-screen max-h-screen flex flex-col bg-[#FDFCF8] text-neutral-900 overflow-hidden font-sans selection:bg-amber-200 selection:text-black">
      
      {/* Background Texture & Spotlight */}
      <div className="absolute inset-0 bg-grid-black opacity-[0.4] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.5] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none mix-blend-multiply" />
      
      {/* Spotlight Gradient */}
      <motion.div 
        className="pointer-events-none absolute -inset-px opacity-40 mix-blend-soft-light transition-opacity duration-300"
        style={{
          background: useTransform(
            [mouseX, mouseY],
            ([x, y]) => `radial-gradient(600px circle at ${x}px ${y}px, rgba(245, 158, 11, 0.4), transparent 40%)`
          )
        }}
      />

      {/* Shapes (Subtle & Light) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
            animate={{ 
                rotate: 360,
                scale: [1, 1.1, 1],
            }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-amber-200/40 rounded-full blur-[120px]"
        />
        <motion.div 
            animate={{ 
                x: [-30, 30, -30],
                y: [-30, 30, -30],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 -left-32 w-80 h-80 bg-orange-100/60 rounded-full blur-[100px]"
        />
      </div>

      {/* Top Navigation / Header */}
      <header className="fixed top-0 w-full z-50 px-8 py-2 flex justify-between items-center bg-transparent">
         <div className="flex items-center ">
            <div className="relative w-12 h-12 md:w-14 md:h-14">
                <Image 
                    src="/otticamart-logo.svg" 
                    alt="OtticaMart Logo" 
                    fill 
                    className="object-contain invert-0"
                    priority
                />
            </div>
            <div className="relative w-12 h-12 md:w-32 md:h-32 -ml-2">  
            <Image src="/otti.png" alt="OtticaMart Logo" fill className="object-contain invert-0 mt-2" priority />
            </div>
         </div>
         <nav className="flex gap-8 text-sm font-medium tracking-widest text-neutral-600">
             <span className="hover:text-amber-600 cursor-pointer transition-colors uppercase">About Us</span>
         </nav>
      </header>

      <main className="flex-1 flex flex-col justify-center items-center relative z-10 px-6 pt-24 pb-12">
        
        {/* Main Content */}
        <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
                hidden: { opacity: 0 },
                visible: { 
                    opacity: 1,
                    transition: { 
                        staggerChildren: 0.15,
                        delayChildren: 0.2
                    }
                }
            }}
            className="relative text-center w-full max-w-5xl"
        >
             {/* Animated Badge with Magic Border */}
             <motion.div 
               variants={{
                 hidden: { y: 20, opacity: 0 },
                 visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
               }}
               className="relative inline-flex mb-8"
             >
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-300 via-orange-400 to-amber-300 opacity-70 blur-md animate-pulse" />
                <div className="relative inline-flex items-center justify-center gap-2 bg-white px-6 py-2 rounded-full border border-neutral-100/50 text-amber-600 font-bold tracking-[0.2em] uppercase text-xl sm:text-2xl shadow-sm overflow-hidden z-10">
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent w-1/2 skew-x-12 animate-[shimmer_2s_infinite]" />
                    <span className="relative z-10">Coming Soon</span>
                    <span className="flex relative z-10">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{
                            repeat: Infinity,
                            duration: 1.5,
                            delay: i * 0.2,
                            repeatType: "reverse"
                          }}
                        >
                          .
                        </motion.span>
                      ))}
                    </span>
                </div>
             </motion.div>
             
             {/* Heading */}
             <h1 className="text-7xl sm:text-7xl md:text-8xl lg:text-9xl font-serif font-medium leading-[1] tracking-tight text-neutral-900 drop-shadow-lg mt-2 flex flex-col items-center">
                {/* "Timeless" with Moving Gradient Border */}
                <motion.span 
                    variants={{
                        hidden: { y: 40, opacity: 0, rotateX: -20 },
                        visible: { y: 0, opacity: 1, rotateX: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
                    }}
                    className="relative p-[2px] rounded-[2.1rem] group"
                >
                    {/* Feather/Glow Effect Layer */}
                    <motion.div 
                        className="absolute inset-0 bg-gradient-to-r from-orange-500 via-yellow-200 to-orange-500 rounded-[2.1rem] opacity-60 blur-md"
                        animate={{ 
                            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                        }}
                        transition={{ 
                            duration: 3, 
                            repeat: Infinity, 
                            ease: "linear" 
                        }}
                        style={{ backgroundSize: "200% 200%" }}
                    />

                    {/* The Sharp Moving Border Layer */}
                    <motion.div 
                        className="absolute inset-0 bg-gradient-to-r from-orange-500 via-yellow-200 to-orange-500 rounded-lg"
                        animate={{ 
                            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                        }}
                        transition={{ 
                            duration: 3, 
                            repeat: Infinity, 
                            ease: "linear" 
                        }}
                        style={{ backgroundSize: "200% 200%" }}
                    />

                    {/* Inner Content with Static Background */}
                    <div className="relative bg-amber-100 px-8 py-2 pb-6 sm:pb-16 rounded-lg overflow-hidden z-10">
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
                        <span className="relative z-10  font-bold text-black antialiased">Timeless </span>
                    </div>
                </motion.span>
                
                {/* "Vision." */}
                <motion.span 
                    variants={{
                        hidden: { y: 40, opacity: 0, skewY: 2 },
                        visible: { y: 0, opacity: 1, skewY: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
                    }}
                    className="font-bold -mt-8 sm:-mt-20 z-10 italic text-amber-600 relative inline-block"
                >
                    Vision.
                    <motion.svg 
                        className="absolute -bottom-2 md:-bottom-4 left-0 w-full h-3 md:h-6 text-amber-300 -z-10"
                        viewBox="0 0 200 9" 
                        fill="none" 
                        xmlns="http://www.w3.org/2000/svg"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ delay: 1.5, duration: 1.2, ease: "easeInOut" }}
                    >
                        <path d="M2.00021 7.00003C53.3859 2.80277 131.794 -2.97858 197.986 4.38575" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                    </motion.svg>
                </motion.span>
             </h1>

             {/* Subtext */}
             <motion.p 
                variants={{
                    hidden: { y: 20, opacity: 0 },
                    visible: { y: 0, opacity: 1, transition: { duration: 1 } }
                }}
                className="mt-16 text-lg text-neutral-500 max-w-lg mx-auto leading-relaxed font-medium"
             >
                Discover eyewear that defines your style.
                Curated picks, iconic designs.
                Launching soon — your perfect frame awaits.
             </motion.p>
        </motion.div>

        {/* Signup Card */}
        <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            onMouseMove={handleMouseMoveCard}
            onMouseLeave={handleMouseLeaveCard}
            className="w-full max-w-md mt-16 relative perspective-1000"
        >
             <form onSubmit={handleSubmit} className="flex flex-col gap-4 transform-gpu">
                <div className="relative group bg-white p-2 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-neutral-100 flex items-center transition-shadow hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
                    <input 
                        type="email" 
                        placeholder="Your email for exclusive access" 
                        className="flex-1 bg-transparent px-6 py-3 text-neutral-900 placeholder:text-neutral-400 focus:outline-none text-sm font-medium"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={status === "loading" || status === "success"}
                    />
                    <button 
                    type="submit"
                    disabled={status === "loading" || status === "success"}
                    className="bg-neutral-900 hover:bg-neutral-800 text-white p-3 rounded-full transition-all active:scale-95 disabled:opacity-50"
                    >
                        {status === "loading" ? (
                            <Loader2 className="w-5 h-5 animate-spin"/> 
                        ) : (
                            <ShoppingBag className="w-5 h-5" />
                        )}
                    </button>
                </div>
                {status === "success" && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center text-xs font-semibold text-emerald-600 tracking-wide uppercase"
                    >
                        Welcome to the Inner Circle
                    </motion.div>
                )}
            </form>
        </motion.div>

      </main>

      {/* Footer Marquee */}
      <footer className="relative z-10 bg-white/80 backdrop-blur-md">
         <Marquee text="Store will be open soon • Trendy eyewares • Designer Frames" />
      </footer>
    </div>
  );
}
