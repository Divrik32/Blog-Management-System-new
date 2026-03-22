import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Feather, Tag, ImagePlus, BookOpen, Send, Flame } from "lucide-react";
import { useParams } from "react-router-dom";

/* ─── Spanish tile SVG pattern (inline, no external dep) ─── */
const TilePattern = () => (
  <svg
    className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <pattern id="azulejo" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
        {/* outer diamond frame */}
        <rect x="0" y="0" width="60" height="60" fill="none" stroke="#7c2d12" strokeWidth="0.8" />
        <rect x="6" y="6" width="48" height="48" fill="none" stroke="#7c2d12" strokeWidth="0.5" />
        {/* inner fleur */}
        <circle cx="30" cy="30" r="6" fill="none" stroke="#7c2d12" strokeWidth="0.8" />
        <line x1="30" y1="6" x2="30" y2="24" stroke="#7c2d12" strokeWidth="0.5" />
        <line x1="30" y1="36" x2="30" y2="54" stroke="#7c2d12" strokeWidth="0.5" />
        <line x1="6" y1="30" x2="24" y2="30" stroke="#7c2d12" strokeWidth="0.5" />
        <line x1="36" y1="30" x2="54" y2="30" stroke="#7c2d12" strokeWidth="0.5" />
        {/* corner petals */}
        <circle cx="6" cy="6" r="3" fill="none" stroke="#7c2d12" strokeWidth="0.5" />
        <circle cx="54" cy="6" r="3" fill="none" stroke="#7c2d12" strokeWidth="0.5" />
        <circle cx="6" cy="54" r="3" fill="none" stroke="#7c2d12" strokeWidth="0.5" />
        <circle cx="54" cy="54" r="3" fill="none" stroke="#7c2d12" strokeWidth="0.5" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#azulejo)" />
  </svg>
);

/* ─── Ornate border corners ─── */
const CornerOrnament = ({ className }) => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 48 48"
    className={`absolute ${className} text-amber-700 opacity-60`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M4 44 L4 8 Q4 4 8 4 L44 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M4 20 Q4 12 12 12 L20 12" stroke="currentColor" strokeWidth="1" fill="none" strokeLinecap="round" />
    <circle cx="4" cy="4" r="3" fill="currentColor" />
    <circle cx="20" cy="12" r="1.5" fill="currentColor" opacity="0.6" />
  </svg>
);

/* ─── Field wrapper with Spanish label style ─── */
const FieldBlock = ({ label, icon: Icon, children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5, delay }}
    className="space-y-1.5"
  >
    <label className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-amber-800 font-serif">
      <Icon size={13} className="text-red-800 opacity-80" />
      {label}
    </label>
    {children}
  </motion.div>
);

export default function EditBlog() {
  const { postId } = useParams();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null);
  const [imageName, setImageName] = useState("");
  const [published, setPublished] = useState(false);
  const [tags, setTags] = useState("");
useEffect(() => {
  const fetchCategories = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/categories");
      const data = await res.json();
      setCategories(data);

      // fallback jodi category na thake
      if (!category && data.length > 0) {
        setCategory(data[0]._id);
      }

    } catch (err) {
      console.error(err);
    }
  };

  fetchCategories();
}, []);

useEffect(() => {
  if (!postId) return;

  fetch(`http://localhost:5000/api/posts/${postId}`)
    .then(res => res.json())
    .then(data => {
  setTitle(data.title);
  setContent(data.content);
  setCategory(data.category?._id || data.category);
  setImageName(data.image || "");

  //  tags string banano
  setTags(data.tags.join(", "));
});
}, [postId]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setImageName(file ? file.name : "");
  };

const handleSubmit = async (e) => {
  e.preventDefault();
const tagsArray = tags
  .split(",")
  .map(t => t.trim())
  .filter(Boolean);

  const formData = new FormData();
  formData.append("title", title);
  formData.append("content", content);
  formData.append("category", category);
formData.append("tags", JSON.stringify(tagsArray));

  if (image) {
    formData.append("postImage", image);
  }

  try {
    const res = await fetch(
      `http://localhost:5000/api/posts/${postId}`,
      {
        method: "PUT",
        body: formData,
        credentials: "include",
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
      }
    );

    const data = await res.json();

    setPublished(true);
    setTimeout(() => setPublished(false), 3000);

  } catch (err) {
    console.error(err);
  }
};

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden"
      style={{
        background: "linear-gradient(145deg, #fdf0e0 0%, #f5e0c8 40%, #ede0d0 100%)",
        fontFamily: "'Georgia', serif",
      }}
    >
      {/* Background tile pattern */}
      <div className="absolute inset-0">
        <TilePattern />
      </div>

      {/* Warm atmospheric blobs */}
      <div className="absolute top-[-80px] left-[-80px] w-72 h-72 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #b45309, transparent)" }} />
      <div className="absolute bottom-[-60px] right-[-60px] w-64 h-64 rounded-full opacity-15 blur-3xl"
        style={{ background: "radial-gradient(circle, #9f1239, transparent)" }} />

      {/* Success flash */}
      <AnimatePresence>
        {published && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-xl text-white text-sm font-semibold tracking-widest uppercase shadow-xl"
            style={{ background: "linear-gradient(90deg, #92400e, #b91c1c)" }}
          >
            ¡Updated successfully! 🌹
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full max-w-2xl relative"
      >
        <div
          className="relative rounded-2xl shadow-2xl overflow-hidden border"
          style={{
            background: "linear-gradient(160deg, #fffbf5 0%, #fef3e2 60%, #fde8c8 100%)",
            borderColor: "#c2855a",
            borderWidth: "1.5px",
          }}
        >
          {/* Corner ornaments */}
          <CornerOrnament className="top-3 left-3" />
          <CornerOrnament className="top-3 right-3 scale-x-[-1]" />
          <CornerOrnament className="bottom-3 left-3 scale-y-[-1]" />
          <CornerOrnament className="bottom-3 right-3 scale-[-1]" />

          {/* Top decorative band — azulejo stripe */}
          <div
            className="h-2 w-full"
            style={{
              background: "repeating-linear-gradient(90deg, #92400e 0px, #92400e 10px, #b45309 10px, #b45309 20px, #dc2626 20px, #dc2626 30px, #f59e0b 30px, #f59e0b 40px)",
            }}
          />

          <div className="px-8 py-8 space-y-7">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center space-y-2 pb-4 relative"
            >
              {/* Decorative flame icon */}
              <div className="flex justify-center mb-2">
                <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-md"
                  style={{ background: "linear-gradient(135deg, #b45309, #dc2626)" }}>
                  <Flame size={20} className="text-amber-100" />
                </div>
              </div>

              <h1
                className="text-4xl font-bold tracking-tight leading-tight"
                style={{
                  fontFamily: "'Georgia', 'Times New Roman', serif",
                  color: "#7c2d12",
                  textShadow: "1px 1px 0px rgba(124,45,18,0.15)",
                  letterSpacing: "0.04em",
                }}
              >
                The Quill's Confession
              </h1>
              <p
                className="text-sm tracking-[0.22em] uppercase"
                style={{ color: "#a16207", fontFamily: "'Georgia', serif" }}
              >
                Drop Your Ideas · Turn Thoughts Into Stories
              </p>

              {/* Ornate divider */}
              <div className="flex items-center gap-3 justify-center pt-2">
                <div className="h-px flex-1 max-w-[60px]" style={{ background: "linear-gradient(90deg, transparent, #b45309)" }} />
                <span className="text-amber-700 text-lg">✦</span>
                <div className="h-px flex-1 max-w-[60px]" style={{ background: "linear-gradient(90deg, #b45309, transparent)" }} />
              </div>
            </motion.div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Blog Title */}
              <FieldBlock label="Blog Title" icon={Feather} delay={0.3}>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter your blog title..."
                  required
                  className="border-0 border-b-2 rounded-none bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 px-0 text-stone-800 placeholder:text-stone-400 text-base"
                  style={{
                    borderBottomColor: "#c2855a",
                    fontFamily: "'Georgia', serif",
                  }}
                  onFocus={(e) => (e.target.style.borderBottomColor = "#dc2626")}
                  onBlur={(e) => (e.target.style.borderBottomColor = "#c2855a")}
                />
                {imageName && !image && (
  <img
    src={`http://localhost:5000/uploads/posts/${imageName}`}
    alt="preview"
    className="mt-2 rounded-lg max-h-40"
  />
)}
              </FieldBlock>

              {/* Category */}
              <FieldBlock label="Select Category" icon={Tag} delay={0.4}>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger
                    className="border-0 border-b-2 rounded-none bg-transparent focus:ring-0 px-0 text-stone-700"
                    style={{ borderBottomColor: "#c2855a", fontFamily: "'Georgia', serif" }}
                  >
                    <SelectValue placeholder="Choose a category..." />
                  </SelectTrigger>
                  <SelectContent
                    className="rounded-xl border shadow-xl"
                    style={{ borderColor: "#c2855a", background: "#fffbf5", fontFamily: "'Georgia', serif" }}
                  >
                    {categories.map((cat) => (
                      <SelectItem
                        key={cat._id}
                        value={cat._id}
                        className="text-stone-700 focus:bg-amber-50 focus:text-red-800"
                      >
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FieldBlock>



              {/* Content */}
              <FieldBlock label="Content" icon={BookOpen} delay={0.5}>
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write your story here..."
                  required
                  className="min-h-[180px] rounded-xl border bg-white/60 text-stone-700 placeholder:text-stone-400 focus-visible:ring-1 resize-none text-[15px] leading-relaxed px-4 py-3"
                  style={{
                    borderColor: "#c2855a",
                    fontFamily: "'Georgia', serif",
                    "--tw-ring-color": "#dc2626",
                  }}
                />
              </FieldBlock>

                            <FieldBlock label="Tags (comma separated)" icon={Tag} delay={0.45}>
  <Input
    value={tags}
    onChange={(e) => setTags(e.target.value)}
    placeholder="USA, China, Politics"
  />
</FieldBlock>

              {/* Image Upload — custom styled */}
              <FieldBlock label="Upload Cover Image" icon={ImagePlus} delay={0.6}>
                <label
                  htmlFor="img-upload"
                  className="flex items-center gap-3 cursor-pointer px-4 py-3 rounded-xl border-dashed border-2 transition-colors duration-200 group"
                  style={{ borderColor: "#c2855a", background: "rgba(254,243,226,0.5)" }}
                >
                  <ImagePlus size={18} className="text-amber-700 group-hover:text-red-700 transition-colors" />
                  <span
                    className="text-sm truncate"
                    style={{
                      color: imageName ? "#7c2d12" : "#a1a1aa",
                      fontFamily: "'Georgia', serif",
                    }}
                  >
                    {imageName || "Click to choose an image..."}
                  </span>
                  <input
                    id="img-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageChange}
                  />
                </label>
              </FieldBlock>

              {/* Submit */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="pt-2"
              >
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 py-3.5 rounded-xl font-semibold tracking-[0.18em] uppercase text-sm text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    background: "linear-gradient(135deg, #92400e 0%, #b91c1c 50%, #92400e 100%)",
                    backgroundSize: "200% 100%",
                    fontFamily: "'Georgia', serif",
                    letterSpacing: "0.2em",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundPosition = "100% 0")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundPosition = "0% 0")}
                >
                  <Send size={16} />
                  Update Blog
                </button>
              </motion.div>
            </form>

            {/* Footer stamp */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="text-center text-xs tracking-widest uppercase"
              style={{ color: "#c2855a", fontFamily: "'Georgia', serif" }}
            >
              ✦ &nbsp; Hecho con pasión &nbsp; ✦
            </motion.p>
          </div>

          {/* Bottom stripe */}
          <div
            className="h-2 w-full"
            style={{
              background: "repeating-linear-gradient(90deg, #f59e0b 0px, #f59e0b 10px, #dc2626 10px, #dc2626 20px, #b45309 20px, #b45309 30px, #92400e 30px, #92400e 40px)",
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}