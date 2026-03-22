import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { authStart, authSuccess, authFail } from "../redux/authSlice";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { User, Mail, Lock, FileText, ImagePlus, Feather } from "lucide-react";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, message } = useSelector((state) => state.auth);

  const [form, setForm] = useState({ name: "", email: "", password: "", bio: "" });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [focused, setFocused] = useState(null);

  const changeHandler = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitHandler = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", form.name);
    data.append("email", form.email);
    data.append("password", form.password);
    data.append("bio", form.bio);
    if (image) data.append("profilePicture", image);

    try {
      dispatch(authStart());
      const res = await fetch("http://localhost:5000/api/users/register", { method: "POST", body: data });
      const result = await res.json();
      if (res.ok) {
        dispatch(authSuccess(result.message));
        navigate("/verify", { state: { email: form.email } });
      } else {
        dispatch(authFail(result.message));
      }
    } catch (err) {
      dispatch(authFail("Register failed"));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) setImagePreview(URL.createObjectURL(file));
  };

  const fields = [
    { name: "name", placeholder: "Full Name", icon: User, type: "text" },
    { name: "email", placeholder: "Email Address", icon: Mail, type: "email" },
    { name: "password", placeholder: "Password", icon: Lock, type: "password" },
    { name: "bio", placeholder: "Tell us about yourself…", icon: FileText, type: "text" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #2c1810 0%, #5c2d1e 35%, #8b4513 65%, #3d1f0f 100%)",
        fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Google Font Import */}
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
          ring: 0 !important;
        }
        .spanish-input:focus-visible {
          outline: none !important;
          box-shadow: none !important;
          ring: 0 !important;
        }
        .file-zone {
          border: 1.5px dashed rgba(205, 133, 63, 0.35);
          border-radius: 4px;
          background: rgba(255, 245, 230, 0.04);
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .file-zone:hover {
          border-color: rgba(205, 133, 63, 0.7);
          background: rgba(255, 245, 230, 0.08);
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
        .submit-btn:disabled {
          opacity: 0.6 !important;
          cursor: not-allowed !important;
        }
        .tile-bg {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(circle at 20% 20%, rgba(205, 133, 63, 0.06) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(139, 69, 19, 0.08) 0%, transparent 50%);
        }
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

      {/* Atmospheric background layers */}
      <div className="tile-bg" />
      <div className="azulejo-pattern" />

      {/* Floating candle-glow orbs */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: "absolute",
            width: `${60 + i * 40}px`,
            height: `${60 + i * 40}px`,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(${205 + i * 5}, ${100 + i * 10}, ${30 + i * 5}, 0.12), transparent)`,
            left: `${10 + i * 20}%`,
            top: `${15 + i * 15}%`,
            pointerEvents: "none",
          }}
          animate={{ y: [0, -18, 0], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 4 + i * 0.8, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, y: 48, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: "420px", padding: "1rem" }}
      >
        {/* Top ornamental arch */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{
            textAlign: "center",
            marginBottom: "0.5rem",
            color: "rgba(205, 163, 100, 0.7)",
            fontSize: "1.4rem",
            letterSpacing: "0.5rem",
          }}
        >
          ✦ ✦ ✦
        </motion.div>

        <Card
          style={{
            background: "rgba(20, 10, 5, 0.75)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(205, 133, 63, 0.2)",
            borderRadius: "4px",
            boxShadow: "0 32px 80px rgba(0,0,0,0.7), inset 0 1px 0 rgba(205,163,100,0.1)",
            overflow: "visible",
          }}
        >
          {/* Top border accent */}
          <div style={{
            height: "2px",
            background: "linear-gradient(90deg, transparent, #cd853f, #daa520, #cd853f, transparent)",
            borderRadius: "4px 4px 0 0",
          }} />

          <CardContent style={{ padding: "2.5rem 2.5rem 2rem" }}>

            {/* Feather icon */}
            <motion.div
              initial={{ opacity: 0, rotate: -15 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              style={{ display: "flex", justifyContent: "center", marginBottom: "1rem" }}
            >
              <div style={{
                width: "48px", height: "48px",
                borderRadius: "50%",
                background: "rgba(205, 133, 63, 0.12)",
                border: "1px solid rgba(205, 133, 63, 0.3)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Feather size={20} color="#cd853f" />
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
                fontSize: "1.6rem",
                fontWeight: 400,
                letterSpacing: "0.25em",
                color: "#f5e6d0",
                textTransform: "uppercase",
                margin: 0,
              }}>
                Register
              </h2>
              <p style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: "italic",
                fontSize: "0.85rem",
                color: "rgba(205, 163, 100, 0.55)",
                letterSpacing: "0.05em",
                marginTop: "0.3rem",
              }}>
                Create your account
              </p>
            </motion.div>

            {/* Ornament divider */}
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
                  transition={{ delay: 0.5 + i * 0.08, duration: 0.4 }}
                  style={{ position: "relative" }}
                >
                  <div style={{
                    position: "absolute",
                    left: "0.6rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 1,
                    transition: "color 0.3s",
                    color: focused === field.name ? "#cd853f" : "rgba(205, 163, 100, 0.4)",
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

              {/* File upload zone */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.82, duration: 0.4 }}
              >
                <label className="file-zone" style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  padding: "0.65rem 0.75rem",
                  cursor: "pointer",
                }}>
                  {imagePreview ? (
                    <img src={imagePreview} alt="preview" style={{
                      width: "32px", height: "32px", borderRadius: "50%",
                      objectFit: "cover", border: "1px solid rgba(205,133,63,0.5)",
                    }} />
                  ) : (
                    <ImagePlus size={16} color="rgba(205,163,100,0.5)" />
                  )}
                  <span style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontStyle: "italic",
                    fontSize: "0.9rem",
                    color: imagePreview ? "#cd853f" : "rgba(205,163,100,0.5)",
                    letterSpacing: "0.02em",
                  }}>
                    {imagePreview ? image?.name || "Image selected" : "Upload profile picture…"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    style={{ display: "none" }}
                  />
                </label>
              </motion.div>

              {/* Submit */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.4 }}
                style={{ marginTop: "0.25rem" }}
              >
                <Button
                  type="submit"
                  disabled={loading}
                  className="submit-btn"
                  style={{ width: "100%" }}
                >
                  {loading ? (
                    <span style={{ display: "flex", alignItems: "center", gap: "0.5rem", justifyContent: "center" }}>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        style={{ display: "inline-block", width: "14px", height: "14px", border: "2px solid rgba(255,248,240,0.3)", borderTopColor: "#fff8f0", borderRadius: "50%" }}
                      />
                      Registering…
                    </span>
                  ) : (
                    "Create Account"
                  )}
                </Button>
              </motion.div>

              {/* Messages */}
              <AnimatePresence>
                {error && (
                  <motion.p
                    key="err"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    style={{
                      color: "#e07b54",
                      fontSize: "0.82rem",
                      fontStyle: "italic",
                      textAlign: "center",
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      letterSpacing: "0.02em",
                      margin: 0,
                    }}
                  >
                    {error}
                  </motion.p>
                )}
                {message && (
                  <motion.p
                    key="msg"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    style={{
                      color: "#8fbe7e",
                      fontSize: "0.82rem",
                      fontStyle: "italic",
                      textAlign: "center",
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      letterSpacing: "0.02em",
                      margin: 0,
                    }}
                  >
                    {message}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>

                        {/* Login link */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.05, duration: 0.5 }}
              style={{ marginTop: "1.5rem", textAlign: "center" }}
            >
              <button
                className="login-link"
                onClick={() => navigate("/login")}
              >
                Already have an account?{" "}
                <span>Sign In</span>
              </button>
            </motion.div>

            {/* Bottom ornament */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              style={{ marginTop: "1.5rem" }}
            >
              <div className="ornament-line" style={{ fontSize: "0.7rem" }}>◆ ◆ ◆</div>
            </motion.div>

          </CardContent>

          {/* Bottom border accent */}
          <div style={{
            height: "2px",
            background: "linear-gradient(90deg, transparent, #8b4513, #cd853f, #8b4513, transparent)",
            borderRadius: "0 0 4px 4px",
          }} />
        </Card>

        {/* Bottom shadow flourish */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{
            textAlign: "center",
            marginTop: "0.75rem",
            color: "rgba(205, 163, 100, 0.3)",
            fontSize: "1.2rem",
            letterSpacing: "0.5rem",
          }}
        >
          ✦ ✦ ✦
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Register;