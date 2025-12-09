"use client";

import { motion } from "framer-motion";
import { Mail, ArrowRight, Instagram, Twitter, Facebook, Loader2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1500);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black text-amber-100 selection:bg-amber-500 selection:text-black">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 0.1 }}
           transition={{ duration: 2 }}
           className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500 rounded-full blur-[128px]"
        />
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 0.05 }}
           transition={{ duration: 2, delay: 1 }}
           className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-amber-700 rounded-full blur-[128px]"
        />
        {/* Grain overlay (css pattern) */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>

      <main className="relative z-10 w-full max-w-4xl px-6 flex flex-col items-center text-center gap-8">
        
        {/* Logo Area */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative flex flex-col items-center gap-4"
        >
            <div className="text-xs tracking-[0.4em] font-sans font-medium uppercase text-amber-500/80">
                Premium Eyewear
            </div>
            <div className="relative w-48 h-16 md:w-64 md:h-20">
              <Image 
                src="/otticamart-logo.svg" 
                alt="OtticaMart Logo" 
                fill 
                className="object-contain dark:invert"
                priority
              />
            </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="space-y-6 max-w-xl mx-auto mt-2"
        >
          <div className="flex flex-col gap-3">
             <motion.div 
               className="flex items-center justify-center gap-1 text-amber-500 font-medium tracking-widest uppercase text-2xl"
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.5 }}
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
            <h1 className="text-4xl md:text-6xl font-serif font-bold bg-gradient-to-br from-amber-100 via-amber-200 to-amber-600 bg-clip-text text-transparent pb-2">
              Vision Redefined.
            </h1>
            <p className="text-lg text-amber-100/70 leading-relaxed font-sans max-w-lg mx-auto">
              Discover a curated collection of luxury sunglasses that blend timeless style with modern craftsmanship. 
              The future of eyewear is almost here.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="w-full max-w-sm mx-auto flex flex-col gap-3 pt-4">
             <div className="relative group">
                <div className="absolute -inset-0.5 bg-amber-500 rounded-full opacity-30 group-hover:opacity-100 blur transition duration-200"></div>
                <div className="relative flex items-center bg-zinc-950 rounded-full border border-amber-900/40 p-1.5 focus-within:border-amber-500/50 transition-colors">
                    <Mail className="absolute left-4 w-5 h-5 text-amber-500/50" />
                    <input 
                        type="email" 
                        placeholder="Join the waitlist" 
                        className="w-full bg-transparent pl-12 pr-4 py-3 text-amber-100 placeholder:text-amber-100/30 focus:outline-none font-sans"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={status === "loading" || status === "success"}
                    />
                    <button 
                        type="submit"
                        disabled={status === "loading" || status === "success"}
                        className="flex items-center justify-center p-3 rounded-full bg-amber-600 hover:bg-amber-500 text-black transition-all hover:scale-105 active:scale-95 disabled:hover:scale-100 disabled:opacity-50"
                    >
                        {status === "loading" ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : status === "success" ? (
                             <ArrowRight className="w-5 h-5" /> 
                        ) : (
                            <ArrowRight className="w-5 h-5" />
                        )}
                    </button>
                </div>
            </div>
            {status === "success" && (
                <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-emerald-400 text-sm font-medium"
                >
                    You're on the list. Stay tuned.
                </motion.p>
            )}
          </form>
        </motion.div>
        
        {/* Footer / Socials */}
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1, delay: 0.6 }}
           className="mt-8 flex gap-6"
        >
             {[
                 { icon: Instagram, href: "https://www.instagram.com/otticamart?utm_source=qr&igsh=MXNjc3p6YncyaWdldQ==" },
                 { icon: Twitter, href: "#" },
                 { icon: Facebook, href: "#" }
             ].map((Item, idx) => (
                 <Link 
                    key={idx} 
                    href={Item.href}
                    className="p-3 rounded-full bg-zinc-900/50 border border-amber-900/20 text-amber-500/60 hover:text-amber-400 hover:border-amber-500/50 hover:bg-zinc-900 transition-all duration-300"
                 >
                    <Item.icon className="w-5 h-5" />
                 </Link>
             ))}
        </motion.div>

        <motion.div 
            className="absolute bottom-6 text-[10px] md:text-xs text-amber-900/40 font-sans tracking-[0.2em] w-full text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
        >
            © {new Date().getFullYear()} OTTICAMART. ALL RIGHTS RESERVED.
        </motion.div>

      </main>
    </div>
  );
}
