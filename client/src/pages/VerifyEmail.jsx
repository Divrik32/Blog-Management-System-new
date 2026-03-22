import React, { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { authStart, authSuccess, authFail } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, ShieldCheck } from "lucide-react";

const VerifyEmail = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, message } = useSelector((state) => state.auth);

  const [form, setForm] = useState({ email: "", otp: "" });
  const [focused, setFocused] = useState(null);

  const changeHandler = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      dispatch(authStart());
      const res = await fetch("http://localhost:5000/api/users/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await res.json();
      if (res.ok) {
        dispatch(authSuccess(result.message));
        setTimeout(() => navigate("/login"), 1000);
      } else {
        dispatch(authFail(result.message));
      }
    } catch (err) {
      dispatch(authFail("Verify failed"));
    }
  };

  const fields = [
    { name: "email", placeholder: "Email Address", icon: Mail, type: "email" },
    { name: "otp", placeholder: "One-Time Passcode", icon: ShieldCheck, type: "text" },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #2c1810 0%, #5c2d1e 35%, #8b4513 65%, #3d1f0f 100%)",
      fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
      position: "relative",
      overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Cinzel:wght@400;500&display=swap');

        .spanish-input {
          background: rgba(255, 245, 230, 0.07) !important;
          border: none !important;
          border-bottom: 1.5px solid rgba(205, 133, 63, 0.4) !important;
          border-radius: 0 !important;
          color: #f5e6d0 !important;
          font-family: 'Cormorant Garamond', Georgia, serif !important;
          font-size: 1rem !important;
          letter-spacing: 0.03em !important;
          padding-left: 2.4rem !important;
          padding-top: 0.6rem !important;
          padding-bottom: 0.6rem !important;
          box-shadow: none !important;
          transition: border-color 0.3s ease, background 0.3s ease !important;
        }
        .spanish-input::placeholder {
          color: rgba(205, 163, 100, 0.55) !important;
          font-style: italic;
          font-weight: 300;
        }
        .spanish-input:focus {
          border-bottom-color: #cd853f !important;
          background: rgba(255, 245, 230, 0.11) !important;
          outline: none !important;
          box-shadow: none !important;
        }
        .spanish-input:focus-visible {
          outline: none !important;
          box-shadow: none !important;
        }
        .ornament-line {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: rgba(205, 163, 100, 0.5);
          font-size: 0.85rem;
          letter-spacing: 0.15em;
        }
        .ornament-line::before,
        .ornament-line::after {
          content: '';
          flex: 1;
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(205, 133, 63, 0.45), transparent);
        }
        .submit-btn {
          background: linear-gradient(135deg, #8b4513, #cd853f) !important;
          border: none !important;
          color: #fff8f0 !important;
          font-family: 'Cinzel', serif !important;
          font-size: 0.85rem !important;
          letter-spacing: 0.2em !important;
          text-transform: uppercase !important;
          padding: 0.75rem !important;
          border-radius: 2px !important;
          transition: all 0.3s ease !important;
          position: relative;
          overflow: hidden;
        }
        .submit-btn::before {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent);
          transition: left 0.4s ease;
        }
        .submit-btn:hover::before { left: 100%; }
        .submit-btn:hover {
          background: linear-gradient(135deg, #a0522d, #daa520) !important;
          box-shadow: 0 4px 20px rgba(139, 69, 19, 0.5) !important;
        }
        .submit-btn:disabled { opacity: 0.6 !important; cursor: not-allowed !important; }
        .azulejo-pattern {
          position: absolute;
          inset: 0;
          opacity: 0.03;
          background-image:
            repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(205,163,100,1) 39px, rgba(205,163,100,1) 40px),
            repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(205,163,100,1) 39px, rgba(205,163,100,1) 40px);
          background-size: 40px 40px;
        }
      `}</style>

      <div className="azulejo-pattern" />

      {/* Ambient orbs */}
      {[...Array(4)].map((_, i) => (
        <motion.div key={i} style={{
          position: "absolute",
          width: `${70 + i * 35}px`,
          height: `${70 + i * 35}px`,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(${200 + i * 8}, ${100 + i * 12}, 30, 0.1), transparent)`,
          left: `${8 + i * 22}%`,
          top: `${20 + i * 14}%`,
          pointerEvents: "none",
        }}
          animate={{ y: [0, -16, 0], opacity: [0.35, 0.75, 0.35] }}
          transition={{ duration: 4.5 + i * 0.7, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, y: 48, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: "400px", padding: "1rem" }}
      >
        {/* Top flourish */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "0.5rem", color: "rgba(205, 163, 100, 0.7)", fontSize: "1.4rem", letterSpacing: "0.5rem" }}
        >
          ✦ ✦ ✦
        </motion.div>

        <Card style={{
          background: "rgba(20, 10, 5, 0.75)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(205, 133, 63, 0.2)",
          borderRadius: "4px",
          boxShadow: "0 32px 80px rgba(0,0,0,0.7), inset 0 1px 0 rgba(205,163,100,0.1)",
        }}>
          <div style={{ height: "2px", background: "linear-gradient(90deg, transparent, #cd853f, #daa520, #cd853f, transparent)", borderRadius: "4px 4px 0 0" }} />

          <CardContent style={{ padding: "2.5rem 2.5rem 2rem" }}>

            {/* Shield icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              style={{ display: "flex", justifyContent: "center", marginBottom: "1rem" }}
            >
              {/* Ornate ring around icon */}
              <div style={{ position: "relative" }}>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  style={{
                    position: "absolute", inset: "-6px",
                    borderRadius: "50%",
                    border: "1px dashed rgba(205,133,63,0.3)",
                  }}
                />
                <div style={{
                  width: "52px", height: "52px",
                  borderRadius: "50%",
                  background: "rgba(205, 133, 63, 0.1)",
                  border: "1px solid rgba(205, 133, 63, 0.35)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <ShieldCheck size={22} color="#cd853f" />
                </div>
              </div>
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              style={{ textAlign: "center", marginBottom: "0.25rem" }}
            >
              <h2 style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "1.5rem",
                fontWeight: 400,
                letterSpacing: "0.2em",
                color: "#f5e6d0",
                textTransform: "uppercase",
                margin: 0,
              }}>
                Verify Email
              </h2>
              <p style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: "italic",
                fontSize: "0.85rem",
                color: "rgba(205, 163, 100, 0.5)",
                letterSpacing: "0.05em",
                marginTop: "0.3rem",
              }}>
                Enter the code sent to your inbox
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              style={{ margin: "1.25rem 0" }}
            >
              <div className="ornament-line">✦</div>
            </motion.div>

            <form onSubmit={submitHandler} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

              {fields.map((field, i) => (
                <motion.div
                  key={field.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.55 + i * 0.1, duration: 0.4 }}
                  style={{ position: "relative" }}
                >
                  <div style={{
                    position: "absolute",
                    left: "0.6rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 1,
                    color: focused === field.name ? "#cd853f" : "rgba(205, 163, 100, 0.4)",
                    transition: "color 0.3s",
                  }}>
                    <field.icon size={15} />
                  </div>
                  <Input
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    onChange={changeHandler}
                    onFocus={() => setFocused(field.name)}
                    onBlur={() => setFocused(null)}
                    className="spanish-input"
                  />
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.75, duration: 0.4 }}
                style={{ marginTop: "0.25rem" }}
              >
                <Button type="submit" disabled={loading} className="submit-btn" style={{ width: "100%" }}>
                  {loading ? (
                    <span style={{ display: "flex", alignItems: "center", gap: "0.5rem", justifyContent: "center" }}>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        style={{ display: "inline-block", width: "14px", height: "14px", border: "2px solid rgba(255,248,240,0.3)", borderTopColor: "#fff8f0", borderRadius: "50%" }}
                      />
                      Verifying…
                    </span>
                  ) : "Verify"}
                </Button>
              </motion.div>

              <AnimatePresence>
                {error && (
                  <motion.p key="err" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    style={{ color: "#e07b54", fontSize: "0.82rem", fontStyle: "italic", textAlign: "center", fontFamily: "'Cormorant Garamond', Georgia, serif", letterSpacing: "0.02em", margin: 0 }}>
                    {error}
                  </motion.p>
                )}
                {message && (
                  <motion.p key="msg" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    style={{ color: "#8fbe7e", fontSize: "0.82rem", fontStyle: "italic", textAlign: "center", fontFamily: "'Cormorant Garamond', Georgia, serif", letterSpacing: "0.02em", margin: 0 }}>
                    {message}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} style={{ marginTop: "1.5rem" }}>
              <div className="ornament-line" style={{ fontSize: "0.7rem" }}>◆ ◆ ◆</div>
            </motion.div>

          </CardContent>

          <div style={{ height: "2px", background: "linear-gradient(90deg, transparent, #8b4513, #cd853f, #8b4513, transparent)", borderRadius: "0 0 4px 4px" }} />
        </Card>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
          style={{ textAlign: "center", marginTop: "0.75rem", color: "rgba(205, 163, 100, 0.3)", fontSize: "1.2rem", letterSpacing: "0.5rem" }}>
          ✦ ✦ ✦
        </motion.div>
      </motion.div>
    </div>
  );
};

export default VerifyEmail;