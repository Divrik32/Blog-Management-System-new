import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  authStart,
  authSuccess,
  authFail,
} from "../redux/authSlice";

import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";

import { Input } from "@/components/ui/input";
import { Mail, Lock, AlertCircle, CheckCircle2 } from "lucide-react";

const AzulejoCorner = ({ style = {} }) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    style={{ width: 52, height: 52, position: "absolute", color: "#c9a96e", ...style }}
  >
    <path d="M0 0 L80 0 L80 10 Q40 10 40 40 Q40 70 10 70 L0 70 Z" fill="currentColor" opacity="0.18" />
    <circle cx="40" cy="40" r="14" stroke="currentColor" strokeWidth="1.2" opacity="0.35" />
    <circle cx="40" cy="40" r="7"  stroke="currentColor" strokeWidth="0.8" opacity="0.25" />
    <path d="M40 26 L40 54 M26 40 L54 40" stroke="currentColor" strokeWidth="0.8" opacity="0.2" />
    <path d="M30 30 L50 50 M50 30 L30 50" stroke="currentColor" strokeWidth="0.6" opacity="0.15" />
  </svg>
);

const FloralDivider = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "4px 0" }}>
    <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, transparent, #c9a96e, transparent)", opacity: 0.6 }} />
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2 C12 2 14 7 19 7 C14 7 19 12 19 12 C19 12 14 12 12 17 C10 12 5 12 5 12 C5 12 10 7 5 7 C10 7 12 2 12 2Z" fill="#c9a96e" opacity="0.75" />
    </svg>
    <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, transparent, #c9a96e, transparent)", opacity: 0.6 }} />
  </div>
);

const SpanishField = ({ icon: Icon, children }) => (
  <div style={{ position: "relative" }}>
    <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", zIndex: 10, color: "#c9a96e", opacity: 0.75, display: "flex", alignItems: "center" }}>
      <Icon size={15} strokeWidth={1.8} />
    </span>
    {children}
  </div>
);

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error, message } = useSelector((state) => state.auth);

  const [form, setForm] = useState({ email: "", password: "" });

    // home redirect after Successful login 
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        navigate("/home");
      }, 800); // quite delay to show success message
      return () => clearTimeout(timer);
    }
  }, [message, navigate]);

  const changeHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      dispatch(authStart());

      const res = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        credentials: "include",
      });

      const result = await res.json();

      if (res.ok) {
        dispatch(authSuccess(result.message));
      } else {
        dispatch(authFail(result.message));
      }
    } catch (err) {
      dispatch(authFail("Login failed"));
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Lato:wght@300;400;700&display=swap');

        .sp-input {
          background: rgba(255,255,255,0.04) !important;
          border: 1px solid rgba(201,169,110,0.25) !important;
          border-radius: 2px !important;
          color: #f0e6d3 !important;
          font-family: 'Lato', sans-serif !important;
          font-size: 13.5px !important;
          letter-spacing: 0.03em !important;
          padding-left: 2.4rem !important;
          height: 40px !important;
          transition: border-color 0.25s, background 0.25s, box-shadow 0.25s !important;
        }
        .sp-input::placeholder { color: rgba(201,169,110,0.35) !important; }
        .sp-input:focus {
          outline: none !important;
          border-color: rgba(201,169,110,0.7) !important;
          background: rgba(255,255,255,0.07) !important;
          box-shadow: 0 0 0 3px rgba(201,169,110,0.08) !important;
        }

        .sp-btn {
          width: 100%;
          height: 40px;
          background: linear-gradient(135deg, #a0522d 0%, #8b3a1c 40%, #c0612e 100%);
          border: 1px solid rgba(201,169,110,0.4);
          border-radius: 2px;
          color: #fdf5e6;
          font-family: 'Lato', sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          cursor: pointer;
          box-shadow: 0 4px 18px rgba(160,82,45,0.35), inset 0 1px 0 rgba(255,255,255,0.12);
          transition: all 0.25s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .sp-btn:hover:not(:disabled) {
          background: linear-gradient(135deg, #b56030 0%, #9a4020 40%, #d0703a 100%);
          box-shadow: 0 6px 24px rgba(160,82,45,0.5), inset 0 1px 0 rgba(255,255,255,0.15);
          transform: translateY(-1px);
        }
        .sp-btn:active:not(:disabled) { transform: translateY(0); }
        .sp-btn:disabled { opacity: 0.55; cursor: not-allowed; }

        .tile-bg {
          background-color: #0d0804;
          background-image:
            radial-gradient(ellipse 80% 60% at 20% 20%, rgba(139,58,28,0.18) 0%, transparent 60%),
            radial-gradient(ellipse 60% 80% at 80% 80%, rgba(101,67,33,0.15) 0%, transparent 60%),
            url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='rgba(201,169,110,0.04)' stroke-width='0.5'%3E%3Crect x='5' y='5' width='50' height='50' rx='2'/%3E%3Cpath d='M5 30 Q17 17 30 5 Q43 17 55 30 Q43 43 30 55 Q17 43 5 30Z'/%3E%3C/g%3E%3C/svg%3E");
        }

        @keyframes sp-spin { to { transform: rotate(360deg); } }
        .sp-spin { animation: sp-spin 0.9s linear infinite; }
      `}</style>

      <div className="tile-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "0 16px" }}>

        {/* Ambient glow */}
        <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden" }} aria-hidden="true">
          <div style={{ position: "absolute", top: "15%", left: "10%", width: 380, height: 380, background: "radial-gradient(circle, rgba(139,58,28,0.12) 0%, transparent 70%)", filter: "blur(40px)" }} />
          <div style={{ position: "absolute", bottom: "10%", right: "8%", width: 300, height: 300, background: "radial-gradient(circle, rgba(201,169,110,0.07) 0%, transparent 70%)", filter: "blur(50px)" }} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 48, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: "relative", zIndex: 10 }}
        >
          <div style={{
            width: 370,
            borderRadius: 4,
            overflow: "hidden",
            background: "linear-gradient(145deg, #2a1a0e 0%, #1c1108 60%, #2e1d10 100%)",
            border: "1px solid rgba(201,169,110,0.25)",
            boxShadow: "0 0 0 1px rgba(201,169,110,0.1), 0 8px 32px rgba(0,0,0,0.6), 0 32px 80px rgba(0,0,0,0.4), inset 0 1px 0 rgba(201,169,110,0.15)",
          }}>

            {/* Top tile strip */}
            <div style={{ height: 5, background: "linear-gradient(90deg, #8b3a1c, #c9a96e, #a0522d, #c9a96e, #8b3a1c)" }} />

            {/* Corner ornaments */}
            <AzulejoCorner style={{ top: 14, left: 14 }} />
            <AzulejoCorner style={{ top: 14, right: 14, transform: "scaleX(-1)" }} />

            <div style={{ padding: "32px 36px 36px" }}>

              {/* Header */}
              <div style={{ textAlign: "center", marginBottom: 24 }}>
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5, ease: "backOut" }}
                  style={{ marginBottom: 10 }}
                >
                  <svg width="38" height="38" viewBox="0 0 38 38" fill="none" style={{ margin: "0 auto", display: "block" }} aria-hidden="true">
                    {[0,45,90,135,180,225,270,315].map((deg, i) => (
                      <ellipse
                        key={i}
                        cx={19 + 10 * Math.cos((deg * Math.PI) / 180)}
                        cy={19 + 10 * Math.sin((deg * Math.PI) / 180)}
                        rx="5" ry="3"
                        transform={`rotate(${deg} ${19 + 10 * Math.cos((deg * Math.PI) / 180)} ${19 + 10 * Math.sin((deg * Math.PI) / 180)})`}
                        fill="#a0522d" opacity="0.65"
                      />
                    ))}
                    <circle cx="19" cy="19" r="7" fill="#c9a96e" opacity="0.9" />
                    <circle cx="19" cy="19" r="3.5" fill="#8b3a1c" opacity="0.85" />
                  </svg>
                </motion.div>

                <p style={{ fontFamily: "'Lato', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: "0.28em", color: "#c9a96e", opacity: 0.7, textTransform: "uppercase", marginBottom: 4 }}>
                  Bienvenido
                </p>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 600, color: "#f0e6d3", letterSpacing: "0.01em", lineHeight: 1.2, margin: 0 }}>
                  Sign In
                </h2>
                <FloralDivider />
              </div>

              {/* Form */}
              <form onSubmit={submitHandler} style={{ display: "flex", flexDirection: "column", gap: 16 }}>

                <SpanishField icon={Mail}>
                  <Input
                    name="email"
                    placeholder="Email address"
                    onChange={changeHandler}
                    className="sp-input"
                    autoComplete="email"
                  />
                </SpanishField>

                <SpanishField icon={Lock}>
                  <Input
                    name="password"
                    type="password"
                    placeholder="Password"
                    onChange={changeHandler}
                    className="sp-input"
                    autoComplete="current-password"
                  />
                </SpanishField>

                <div style={{ textAlign: "right", marginTop: -6 }}>
                  <Link
                    to="/forgot"
                    style={{ fontFamily: "'Lato', sans-serif", fontSize: 11.5, color: "#c9a96e", opacity: 0.75, textDecoration: "none", letterSpacing: "0.02em" }}
                  >
                    Can't remember password?
                  </Link>
                </div>

                {/* Native submit button — no shadcn wrapper */}
                <motion.div whileTap={{ scale: 0.97 }}>
                  <button type="submit" disabled={loading} className="sp-btn">
                    {loading ? (
                      <>
                        <svg className="sp-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                        </svg>
                        Logging in…
                      </>
                    ) : (
                      "Enter"
                    )}
                  </button>
                </motion.div>

                <AnimatePresence mode="wait">
                  {error && (
                    <motion.div
                      key="err"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{ display: "flex", alignItems: "center", gap: 7, background: "rgba(180,40,30,0.12)", border: "1px solid rgba(180,40,30,0.3)", borderRadius: 2, padding: "8px 12px", fontFamily: "'Lato', sans-serif", fontSize: 12.5, color: "#f08080", letterSpacing: "0.01em" }}
                    >
                      <AlertCircle size={13} strokeWidth={2} style={{ flexShrink: 0 }} />
                      {error}
                    </motion.div>
                  )}
                  {message && (
                    <motion.div
                      key="msg"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{ display: "flex", alignItems: "center", gap: 7, background: "rgba(40,140,80,0.1)", border: "1px solid rgba(40,140,80,0.28)", borderRadius: 2, padding: "8px 12px", fontFamily: "'Lato', sans-serif", fontSize: 12.5, color: "#7ecb97", letterSpacing: "0.01em" }}
                    >
                      <CheckCircle2 size={13} strokeWidth={2} style={{ flexShrink: 0 }} />
                      {message}
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>

              {/* Bottom ornament */}
              <div style={{ marginTop: 28, textAlign: "center" }}>
                <FloralDivider />
                <p style={{ fontFamily: "'Lato', sans-serif", fontSize: 10.5, color: "rgba(201,169,110,0.35)", letterSpacing: "0.18em", textTransform: "uppercase", marginTop: 10 }}>
                  ✦ &nbsp; España &nbsp; ✦
                </p>
              </div>

            </div>

            {/* Bottom tile strip */}
            <div style={{ height: 5, background: "linear-gradient(90deg, #8b3a1c, #c9a96e, #a0522d, #c9a96e, #8b3a1c)" }} />
          </div>
        </motion.div>

      </div>
    </>
  );
};

export default Login;