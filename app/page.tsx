"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Loader2, Star, Zap, ShoppingBag } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState, useRef } from "react";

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1500);
  };

  return (
    <div ref={containerRef} className="relative min-h-screen max-h-screen flex flex-col bg-[#FDFCF8] text-neutral-900 overflow-hidden font-sans selection:bg-amber-200 selection:text-black">
      
      {/* Background Texture */}
      <div className="absolute inset-0 bg-grid-black opacity-[0.4] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.5] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none mix-blend-multiply" />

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
      <header className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center bg-transparent">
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
            <span className="font-serif text-xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-amber-700 via-orange-600 to-rose-600 bg-clip-text text-transparent">
                OtticaMart
            </span>
         </div>
         <nav className="flex gap-8 text-sm font-medium tracking-widest text-neutral-600">
             <span className="hover:text-amber-600 cursor-pointer transition-colors uppercase">About Us</span>
         </nav>
      </header>

      <main className="flex-1 flex flex-col justify-center items-center relative z-10 px-6 pt-24 pb-12">
        
        {/* Main Content */}
        <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative text-center w-full max-w-5xl"
        >
             {/* Animated Badge */}
             <motion.div 
               className="inline-flex items-center justify-center gap-2 bg-neutral-100 px-6 py-2 rounded-full border border-neutral-200 text-amber-600 font-bold tracking-[0.2em] uppercase text-xl sm:text-2xl mb-8 shadow-sm"
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.2 }}
             >
                <span>Coming Soon</span>
                <span className="flex">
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
             </motion.div>
             
             {/* Heading */}
             <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-serif font-medium leading-[1] tracking-tight text-neutral-900 drop-shadow-lg mt-2">
                <span className="font-bold bg-amber-200 px-8 py-1 pb-6 sm:pb-16 rounded-8">Timeless </span><br className="hidden md:block"/>
                <span className="font-bold italic text-amber-600">Vision.</span>
             </h1>

             {/* Subtext */}
             <motion.p 
                style={{ y }}
                className="mt-16 text-lg text-neutral-500 max-w-lg mx-auto leading-relaxed font-medium"
             >
                The ultimate destination for luxury eyewear. <br />
                Redefining your perspective, one frame at a time.
             </motion.p>
        </motion.div>

        {/* Signup Card */}
        <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="w-full max-w-md mt-16 relative"
        >
             <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
         <Marquee text="GRAND OPENING SOON • NEW ARRIVALS • DESIGNER FRAMES" />
      </footer>
    </div>
  );
}
