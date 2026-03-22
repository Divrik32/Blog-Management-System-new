import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Sparkles, BookOpen, X } from "lucide-react";

/* ─── Floating petal / spark particle ─── */
const Particle = ({ delay, x, y, size, color }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{ width: size, height: size, background: color, left: "50%", top: "50%" }}
    initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
    animate={{ x, y, opacity: 0, scale: 0, rotate: Math.random() * 360 }}
    transition={{ duration: 1.4, delay, ease: "easeOut" }}
  />
);

/* ─── Ornate SVG stamp / seal ─── */
const SpanishSeal = () => (
  <svg width="120" height="120" viewBox="0 0 120 120" className="absolute inset-0 m-auto opacity-10 pointer-events-none">
    <circle cx="60" cy="60" r="55" fill="none" stroke="#92400e" strokeWidth="1.5" strokeDasharray="6 4" />
    <circle cx="60" cy="60" r="46" fill="none" stroke="#b45309" strokeWidth="0.8" />
    {[...Array(16)].map((_, i) => {
      const angle = (i * 360) / 16;
      const rad = (angle * Math.PI) / 180;
      const x1 = 60 + 48 * Math.cos(rad);
      const y1 = 60 + 48 * Math.sin(rad);
      const x2 = 60 + 42 * Math.cos(rad);
      const y2 = 60 + 42 * Math.sin(rad);
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#92400e" strokeWidth="1" />;
    })}
    <circle cx="60" cy="60" r="8" fill="none" stroke="#b45309" strokeWidth="1" />
  </svg>
);

/* ─── Tile pattern (matches parent) ─── */
const TilePattern = () => (
  <svg className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="azulejo-modal" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
        <rect x="0" y="0" width="40" height="40" fill="none" stroke="#7c2d12" strokeWidth="0.6" />
        <circle cx="20" cy="20" r="4" fill="none" stroke="#7c2d12" strokeWidth="0.6" />
        <line x1="20" y1="4" x2="20" y2="16" stroke="#7c2d12" strokeWidth="0.4" />
        <line x1="20" y1="24" x2="20" y2="36" stroke="#7c2d12" strokeWidth="0.4" />
        <line x1="4" y1="20" x2="16" y2="20" stroke="#7c2d12" strokeWidth="0.4" />
        <line x1="24" y1="20" x2="36" y2="20" stroke="#7c2d12" strokeWidth="0.4" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#azulejo-modal)" />
  </svg>
);

/* ─── Corner ornament ─── */
const Corner = ({ className }) => (
  <svg width="36" height="36" viewBox="0 0 36 36" className={`absolute ${className} opacity-50`} fill="none">
    <path d="M3 33 L3 6 Q3 3 6 3 L33 3" stroke="#b45309" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="3" cy="3" r="2.5" fill="#b45309" />
    <circle cx="15" cy="9" r="1.2" fill="#b45309" opacity="0.5" />
  </svg>
);

/* ─── Main Export ─── */
export default function PublishSuccessOverlay({ show, onClose }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (show) {
      const colors = ["#f59e0b", "#dc2626", "#b45309", "#ef4444", "#fbbf24", "#92400e"];
      const newParticles = Array.from({ length: 24 }, (_, i) => {
        const angle = (i / 24) * 2 * Math.PI;
        const distance = 80 + Math.random() * 80;
        return {
          id: i,
          delay: Math.random() * 0.4,
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance,
          size: 4 + Math.random() * 8,
          color: colors[Math.floor(Math.random() * colors.length)],
        };
      });
      setParticles(newParticles);

      // Auto-close after 5s
      const timer = setTimeout(onClose, 5000);
      return () => clearTimeout(timer);
    }
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        /* ── Backdrop ── */
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ backdropFilter: "blur(6px)", background: "rgba(28,10,2,0.55)" }}
          onClick={onClose}
        >
          {/* ── Modal card ── */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0, rotateZ: -4 }}
            animate={{ scale: 1, opacity: 1, rotateZ: 0 }}
            exit={{ scale: 0.7, opacity: 0, rotateZ: 4 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm overflow-hidden rounded-2xl shadow-2xl"
            style={{
              background: "linear-gradient(155deg, #fffbf5 0%, #fef3e2 55%, #fde8c8 100%)",
              border: "1.5px solid #c2855a",
              fontFamily: "'Georgia', serif",
            }}
          >
            {/* Top stripe */}
            <div
              className="h-2.5 w-full"
              style={{
                background:
                  "repeating-linear-gradient(90deg, #92400e 0px, #92400e 10px, #b45309 10px, #b45309 20px, #dc2626 20px, #dc2626 30px, #f59e0b 30px, #f59e0b 40px)",
              }}
            />

            {/* Tile overlay */}
            <TilePattern />

            {/* Corner ornaments */}
            <Corner className="top-4 left-4" />
            <Corner className="top-4 right-4 scale-x-[-1]" />
            <Corner className="bottom-4 left-4 scale-y-[-1]" />
            <Corner className="bottom-4 right-4 scale-[-1]" />

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 z-10 text-amber-800 opacity-50 hover:opacity-100 transition-opacity"
            >
              <X size={16} />
            </button>

            <div className="relative px-8 py-10 flex flex-col items-center text-center gap-5">

              {/* Icon burst */}
              <div className="relative flex items-center justify-center w-20 h-20">
                <SpanishSeal />

                {/* Burst ring */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  initial={{ scale: 0.5, opacity: 0.8 }}
                  animate={{ scale: 2.2, opacity: 0 }}
                  transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                  style={{ background: "radial-gradient(circle, #f59e0b55, transparent)" }}
                />

                {/* Particles */}
                {particles.map((p) => (
                  <Particle key={p.id} {...p} />
                ))}

                {/* Main icon circle */}
                <motion.div
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 18, delay: 0.1 }}
                  className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center shadow-lg"
                  style={{ background: "linear-gradient(135deg, #92400e, #b91c1c)" }}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.35, type: "spring", stiffness: 500 }}
                  >
                    <CheckCircle2 size={30} className="text-amber-100" />
                  </motion.div>
                </motion.div>
              </div>

              {/* Divider */}
              <motion.div
                className="flex items-center gap-2 w-full justify-center"
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <div className="h-px flex-1 max-w-[50px]" style={{ background: "linear-gradient(90deg, transparent, #b45309)" }} />
                <Sparkles size={14} className="text-amber-600" />
                <div className="h-px flex-1 max-w-[50px]" style={{ background: "linear-gradient(90deg, #b45309, transparent)" }} />
              </motion.div>

              {/* Heading */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.5 }}
                className="space-y-1"
              >
                <p
                  className="text-xs font-semibold tracking-[0.25em] uppercase"
                  style={{ color: "#a16207" }}
                >
                  ¡Publicado con éxito!
                </p>
                <h2
                  className="text-2xl font-bold leading-snug"
                  style={{ color: "#7c2d12", letterSpacing: "0.03em" }}
                >
                  Your Story Lives!
                </h2>
              </motion.div>

              {/* Body text */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
                className="text-sm leading-relaxed max-w-[220px]"
                style={{ color: "#78350f" }}
              >
                Your blog has been woven into the tapestry of stories — the world may now read what only your heart knew.
              </motion.p>

              {/* CTA row */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 }}
                className="flex items-center gap-3 w-full pt-1"
              >
                <button
                  onClick={onClose}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold tracking-widest uppercase text-white shadow-md transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.97] flex items-center justify-center gap-2"
                  style={{
                    background: "linear-gradient(135deg, #92400e 0%, #b91c1c 100%)",
                    fontFamily: "'Georgia', serif",
                    letterSpacing: "0.15em",
                  }}
                >
                  <BookOpen size={14} />
                  Write More
                </button>
              </motion.div>

              {/* Footer stamp */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.75 }}
                className="text-[10px] tracking-[0.3em] uppercase"
                style={{ color: "#c2855a" }}
              >
                ✦ &nbsp; Hecho con pasión &nbsp; ✦
              </motion.p>

              {/* Progress bar — auto-close timer */}
              <motion.div
                className="absolute bottom-2.5 left-8 right-8 h-0.5 rounded-full overflow-hidden"
                style={{ background: "#e7d0b8" }}
              >
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: "linear-gradient(90deg, #b45309, #dc2626)" }}
                  initial={{ width: "100%" }}
                  animate={{ width: "0%" }}
                  transition={{ duration: 5, ease: "linear" }}
                />
              </motion.div>
            </div>

            {/* Bottom stripe */}
            <div
              className="h-2.5 w-full"
              style={{
                background:
                  "repeating-linear-gradient(90deg, #f59e0b 0px, #f59e0b 10px, #dc2626 10px, #dc2626 20px, #b45309 20px, #b45309 30px, #92400e 30px, #92400e 40px)",
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}