import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function BlogsByTagName() {
  const { tag } = useParams(); 
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const getPosts = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/posts/tag/${tag}`
        );

        const sorted = res.data.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );

        setPosts(sorted);
      } catch (err) {
        console.log(err);
      }
    };

    getPosts();
  }, [tag]);

  const shortContent = (text) => {
    if (!text) return "";
    const w = text.split(" ");
    if (w.length <= 14) return text;
    return w.slice(0, 14).join(" ") + " read more...";
  };

  const latest = posts[0];
  const second = posts[1];
  const third = posts[2];

  const fourth = posts[3];
  const fifth = posts[4];
  const sixth = posts[5];
  const seventh = posts[6];

  const sliderPosts = posts.slice(7);

  const next = () => {
    if (slide + 3 < sliderPosts.length) setSlide(slide + 1);
  };

  const prev = () => {
    if (slide > 0) setSlide(slide - 1);
  };

  //  clean navigation
  const goToBlogDetails = (blogId) => {
    navigate(`/blog/${blogId}`);
  };

  //  empty state
  if (posts.length === 0) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-xl font-semibold">No posts found for "{tag}"</h2>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto mt-6 mb-16">
          {/* TOP BAR */}
  <div className="flex justify-between items-center mb-4">
    <h2 className="text-2xl font-bold">Tag: {tag}</h2>

<button
  onClick={() => navigate("/home")}
  style={{
    display: "inline-flex", alignItems: "center", gap: "10px",
    padding: "8px 20px 8px 14px",
    background: "linear-gradient(135deg, rgba(139,58,28,0.22), rgba(201,169,110,0.06))",
    border: "1px solid rgba(201,169,110,0.3)",
    borderRadius: "2px",
    cursor: "pointer",
    fontFamily: "'Cinzel', serif",
    fontSize: "11px",
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "#c9a96e",
    transition: "all 0.25s",
  }}
>
  <span style={{
    width: "22px", height: "22px",
    border: "1px solid rgba(201,169,110,0.35)",
    borderRadius: "50%",
    display: "flex", alignItems: "center", justifyContent: "center",
  }}>
    <ArrowLeft size={11} strokeWidth={2} />
  </span>
  Back to Home
</button>
  </div>
      {/* TAG TITLE */}
      <h2 className="text-2xl font-bold mb-4">Tag: {tag}</h2>

      {/* TOP 3 */}
      <div className="grid grid-cols-2 gap-4">
        {latest && (
          <div
            className="border cursor-pointer"
            onClick={() => goToBlogDetails(latest._id)}
          >
            <img
              src={`http://localhost:5000/uploads/posts/${latest.image}`}
              className="w-full h-64 object-cover"
            />
            <div className="p-3">
              <h3 className="text-xl font-bold">{latest.title}</h3>
              <p className="text-sm text-gray-500">
                {latest.author?.name}
              </p>
              <p className="text-sm mt-2">
                {shortContent(latest.content)}
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-4">
          {[second, third].map(
            (post, i) =>
              post && (
                <div
                  key={i}
                  className="flex border cursor-pointer"
                  onClick={() => goToBlogDetails(post._id)}
                >
                  <img
                    src={`http://localhost:5000/uploads/posts/${post.image}`}
                    className="w-40 h-28 object-cover"
                  />
                  <div className="p-2">
                    <h3 className="font-bold">{post.title}</h3>
                    <p className="text-sm text-gray-500">
                      {post.author?.name}
                    </p>
                  </div>
                </div>
              )
          )}
        </div>
      </div>

      {/* 4 GRID */}
      <div className="mt-8 px-16 grid grid-cols-2">
        <div className="pr-4 border-r space-y-6">
          {[fourth, sixth].map(
            (p, i) =>
              p && (
                <div
                  key={i}
                  className="border cursor-pointer"
                  onClick={() => goToBlogDetails(p._id)}
                >
                  <img
                    src={`http://localhost:5000/uploads/posts/${p.image}`}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-2">
                    <h3 className="font-bold text-lg">{p.title}</h3>
                    <p className="text-sm text-gray-500">
                      {p.author?.name}
                    </p>
                  </div>
                </div>
              )
          )}
        </div>

        <div className="pl-4 space-y-6">
          {[fifth, seventh].map(
            (p, i) =>
              p && (
                <div
                  key={i}
                  className="border cursor-pointer"
                  onClick={() => goToBlogDetails(p._id)}
                >
                  <img
                    src={`http://localhost:5000/uploads/posts/${p.image}`}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-2">
                    <h3 className="font-bold text-lg">{p.title}</h3>
                    <p className="text-sm text-gray-500">
                      {p.author?.name}
                    </p>
                  </div>
                </div>
              )
          )}
        </div>
      </div>

      {/* SLIDER */}
      <div className="mt-10 relative px-16 overflow-hidden">
        <motion.div
          className="flex gap-4"
          animate={{ x: `-${slide * 33.333}%` }}
          transition={{ type: "tween", duration: 0.35 }}
        >
          {sliderPosts.map((p) => (
            <div
              key={p._id}
              className="w-1/3 shrink-0 border cursor-pointer"
              onClick={() => goToBlogDetails(p._id)}
            >
              <img
                src={`http://localhost:5000/uploads/posts/${p.image}`}
                className="w-full h-40 object-cover"
              />
              <div className="p-2">
                <h3 className="font-bold">{p.title}</h3>
                <p className="text-sm text-gray-500">
                  {p.author?.name}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* LEFT */}
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white border px-3 py-1 z-10"
        >
          {"<"}
        </button>

        {/* RIGHT */}
        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white border px-3 py-1 z-10"
        >
          {">"}
        </button>
      </div>
    </div>
  );
}