import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Share2, MessageCircle, Heart, Feather } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from 'react-hot-toast';

const spanishStyles = {
  tag: {
    fontFamily: "'Cinzel', serif",
    fontSize: 11,
    letterSpacing: "0.1em",
    background: "#f5ece0",
    color: "#9B1C2E",
    border: "1px solid rgba(155,28,46,0.25)",
    borderRadius: 2,
    padding: "5px 14px",
    display: "inline-block",
  },
  divider: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    margin: "20px 0",
  },
  dividerLine: {
    flex: 1,
    height: 1,
    background: "linear-gradient(90deg, transparent, #D4A017, transparent)",
  },
  dividerOrnament: {
    color: "#D4A017",
    fontSize: 16,
    fontFamily: "serif",
    userSelect: "none",
  },
  sectionHeading: {
    fontFamily: "'Cinzel', serif",
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: "0.2em",
    color: "#9B1C2E",
    textTransform: "uppercase",
    marginBottom: 16,
  },
  actionBtn: {
    display: "flex",
    alignItems: "center",
    gap: 7,
    fontFamily: "'Cinzel', serif",
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: "0.12em",
    color: "#9B1C2E",
    background: "transparent",
    border: "1px solid rgba(155,28,46,0.35)",
    padding: "8px 18px",
    cursor: "pointer",
    borderRadius: 2,
    transition: "all 0.18s",
  },
  commentName: {
    fontFamily: "'Cinzel', serif",
    fontSize: 13,
    fontWeight: 600,
    color: "#9B1C2E",
    letterSpacing: "0.05em",
    marginBottom: 3,
  },
  commentText: {
    fontFamily: "'EB Garamond', serif",
    fontSize: 15,
    lineHeight: 1.6,
    color: "#444",
  },
  publishedLabel: {
    fontFamily: "'Cinzel', serif",
    fontSize: 10,
    letterSpacing: "0.18em",
    color: "#D4A017",
    textTransform: "uppercase",
  },
  authorName: {
    fontFamily: "'Cinzel', serif",
    fontSize: 14,
    fontWeight: 600,
    letterSpacing: "0.06em",
    color: "#2a1a1a",
  },
};

const Divider = () => (
  <div style={spanishStyles.divider}>
    <div style={spanishStyles.dividerLine} />
    <span style={spanishStyles.dividerOrnament}>✦</span>
    <div style={spanishStyles.dividerLine} />
  </div>
);

const BlogDetails = () => {
  const { blogId } = useParams();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [showComments, setShowComments] = useState(false);
  const [text, setText] = useState("");
  const MAX = 300;
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();
  const [likesCount, setLikesCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [editHovered, setEditHovered] = useState(false);
  const [deleteHovered, setDeleteHovered] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const fetchCurrentUser = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/users/me", {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      });
      setCurrentUser(res.data);
    } catch (err) {
      console.log("User not logged in");
    }
  };

  useEffect(() => {
    fetchPost();
    fetchComments();
    fetchCurrentUser();
  }, []);

  const fetchPost = async () => {
    const res = await axios.get(`http://localhost:5000/api/posts/${blogId}`);
    setPost(res.data);
    setLikesCount(res.data.likes.length);
    if (currentUser) {
      const liked = res.data.likes.includes(currentUser._id);
      setIsLiked(liked);
    }
  };

  useEffect(() => {
    if (post && currentUser) {
      const liked = post.likes.includes(currentUser._id);
      setIsLiked(liked);
    }
  }, [post, currentUser]);

  const fetchComments = async () => {
    const res = await axios.get(`http://localhost:5000/api/comments/${blogId}`);
    setComments(res.data);
  };

  const handleAddComment = async () => {
    if (!text.trim() || !currentUser) return;
    const token = localStorage.getItem("token");
    await axios.post(
      "http://localhost:5000/api/comments",
      { post: blogId, text },
      {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      }
    );
    setText("");
    fetchComments();
  };

  const handleLike = async () => {
    if (!currentUser) return alert("Login first");
    const url = isLiked
      ? `http://localhost:5000/api/posts/unlike/${blogId}`
      : `http://localhost:5000/api/posts/like/${blogId}`;
    const res = await axios.put(url, { userId: currentUser._id });
    setLikesCount(res.data.likesCount);
    setIsLiked(!isLiked);
  };

  const isAuthor =
    currentUser && post && currentUser._id === post.author._id;

const handleDelete = async () => {
  const token = localStorage.getItem("token");
  await axios.delete(`http://localhost:5000/api/posts/${blogId}`, {
    headers: { Authorization: `Bearer ${token}` },
    withCredentials: true,
  });
toast.success("Post deleted! ✦", {
  style: {
    fontFamily: "'Cinzel', serif",
    fontSize: 13,
    letterSpacing: "0.1em",
    background: "#fffaf6",
    color: "#9B1C2E",
    border: "1px solid rgba(155,28,46,0.3)",
    borderRadius: 2,
  },
  iconTheme: {
    primary: "#9B1C2E",
    secondary: "#fffaf6",
  },
});  navigate("/home");
};

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  if (!post) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "60vh",
          fontFamily: "'Cinzel', serif",
          fontSize: 14,
          letterSpacing: "0.2em",
          color: "#9B1C2E",
        }}
      >
        Cargando...
      </div>
    );
  }

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap"
        rel="stylesheet"
      />

      <motion.div
        style={{ maxWidth: 820, margin: "0 auto", padding: "20px 20px 60px" }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* TAGS */}
        <div
          style={{
            display: "flex",
            gap: 8,
            paddingTop: 24,
            paddingBottom: 20,
            flexWrap: "wrap",
          }}
        >
          {post.tags.map((tag, index) => (
            <span
              key={index}
              style={{ ...spanishStyles.tag, cursor: "pointer" }}
              onClick={() => navigate(`/tag/${tag.toLowerCase()}`)}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* TITLE + EDIT BUTTON ROW */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <h1
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(26px, 5vw, 40px)",
              fontWeight: 600,
              letterSpacing: "0.04em",
              lineHeight: 1.3,
              color: "#1a0a0a",
              marginBottom: 6,
              flex: 1,
            }}
          >
            {post.title}
          </h1>

          {/* ── EDIT BUTTON (only for author) ── */}
          {isAuthor && (
            <motion.button
              onClick={() => navigate(`/edit-blog/${blogId}`)}
              onMouseEnter={() => setEditHovered(true)}
              onMouseLeave={() => setEditHovered(false)}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              style={{
                position: "relative",
                flexShrink: 0,
                marginTop: 6,
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "'Cinzel', serif",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: editHovered ? "#fff" : "#9B1C2E",
                background: editHovered
                  ? "#9B1C2E"
                  : "linear-gradient(135deg, #fffaf6 60%, #f5ece0 100%)",
                border: "1px solid rgba(155,28,46,0.5)",
                padding: "9px 20px 9px 16px",
                cursor: "pointer",
                clipPath:
                  "polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)",
                transition: "all 0.22s ease",
                boxShadow: editHovered
                  ? "0 4px 18px rgba(155,28,46,0.28)"
                  : "0 2px 8px rgba(155,28,46,0.1)",
                overflow: "hidden",
              }}
            >
              {/* Decorative top bar */}
              <span
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 2,
                  background: editHovered
                    ? "rgba(255,255,255,0.35)"
                    : "#D4A017",
                  transition: "background 0.22s ease",
                }}
              />
              <Feather
                size={12}
                strokeWidth={2.2}
                style={{
                  transform: editHovered ? "rotate(-15deg)" : "rotate(0deg)",
                  transition: "transform 0.22s ease",
                }}
              />
              Craft Your Story
            </motion.button>
          )}

          {/* ── DELETE BUTTON (only for author) ── */}
{isAuthor && (
  <motion.div
    initial={{ opacity: 0, x: 12 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.45, duration: 0.4 }}
    style={{ flexShrink: 0, marginTop: 8 }}
  >
    {!showDeleteConfirm ? (
      <button
        onClick={() => setShowDeleteConfirm(true)}
        onMouseEnter={() => setDeleteHovered(true)}
        onMouseLeave={() => setDeleteHovered(false)}
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontFamily: "'Cinzel', serif",
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: deleteHovered ? "#fff" : "#5a1a1a",
          background: deleteHovered
            ? "#5a1a1a"
            : "linear-gradient(135deg, #fff5f5 60%, #fde8e8 100%)",
          border: "1px solid rgba(90,26,26,0.4)",
          padding: "9px 20px 9px 16px",
          cursor: "pointer",
          clipPath:
            "polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)",
          transition: "all 0.22s ease",
          boxShadow: deleteHovered
            ? "0 4px 18px rgba(90,26,26,0.25)"
            : "0 2px 8px rgba(90,26,26,0.08)",
          overflow: "hidden",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: 0, left: 0, right: 0,
            height: 2,
            background: deleteHovered ? "rgba(255,255,255,0.3)" : "#c0392b",
            transition: "background 0.22s ease",
          }}
        />
        <svg
          width="12" height="12" viewBox="0 0 24 24"
          fill="none" stroke="currentColor"
          strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
        >
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6l-1 14H6L5 6" />
          <path d="M10 11v6M14 11v6" />
          <path d="M9 6V4h6v2" />
        </svg>
        Delete
      </button>
    ) : (
      /* Confirm prompt */
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 14px",
            border: "1px solid rgba(155,28,46,0.35)",
            background: "#fff5f5",
            borderRadius: 2,
          }}
        >
          <span
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 10,
              letterSpacing: "0.12em",
              color: "#9B1C2E",
            }}
          >
            Sure?
          </span>
          <button
            onClick={handleDelete}
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: "0.12em",
              color: "#fff",
              background: "#9B1C2E",
              border: "none",
              padding: "5px 12px",
              cursor: "pointer",
              clipPath:
                "polygon(5px 0%, 100% 0%, calc(100% - 5px) 100%, 0% 100%)",
            }}
          >
            Yes
          </button>
          <button
            onClick={() => setShowDeleteConfirm(false)}
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: "0.12em",
              color: "#9B1C2E",
              background: "transparent",
              border: "1px solid rgba(155,28,46,0.35)",
              padding: "5px 12px",
              cursor: "pointer",
              clipPath:
                "polygon(5px 0%, 100% 0%, calc(100% - 5px) 100%, 0% 100%)",
            }}
          >
            No
          </button>
        </motion.div>
      </AnimatePresence>
    )}
  </motion.div>
)}
        </div>

        <Divider />

        {/* IMAGE */}
        {post.image && (
          <div
            style={{
              position: "relative",
              marginBottom: 28,
              border: "1px solid rgba(155,28,46,0.18)",
              borderRadius: 4,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: 4,
                background: "#9B1C2E",
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1,
              }}
            />
            <img
              src={`http://localhost:5000/uploads/posts/${post.image}`}
              style={{
                width: "100%",
                height: 400,
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
        )}

        {/* AUTHOR */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 24,
          }}
        >
          <Avatar>
            <AvatarImage
              src={`http://localhost:5000/${post.author.profilePicture}`}
            />
          </Avatar>
          <div>
            <p style={spanishStyles.authorName}>{post.author.name}</p>
            <p style={spanishStyles.publishedLabel}>
              Published · {formatDate(post.createdAt)}
            </p>
          </div>
        </div>

        {/* CONTENT */}
        <div
          style={{
            background: "#fffaf6",
            border: "1px solid rgba(155,28,46,0.15)",
            borderRadius: 4,
            padding: "28px 28px",
            marginBottom: 28,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 3,
              background: "#9B1C2E",
            }}
          />
          <p
            style={{
              fontFamily: "'EB Garamond', serif",
              fontSize: 17,
              lineHeight: 1.85,
              color: "#2a1a1a",
              whiteSpace: "pre-line",
              margin: 0,
            }}
          >
            {post.content}
          </p>
        </div>

        <Divider />

        {/* ACTIONS */}
        <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
          {/* LIKE BUTTON */}
          <button
            onClick={handleLike}
            style={{
              ...spanishStyles.actionBtn,
              background: isLiked ? "#9B1C2E" : "transparent",
              color: isLiked ? "#fff" : "#9B1C2E",
            }}
          >
            <Heart size={14} fill={isLiked ? "white" : "none"} />
            Like {likesCount > 0 && `(${likesCount})`}
          </button>
          <button style={spanishStyles.actionBtn}>
            <Share2 size={14} />
            Share
          </button>
          <button
            onClick={() => setShowComments(!showComments)}
            style={{
              ...spanishStyles.actionBtn,
              background: showComments ? "#9B1C2E" : "transparent",
              color: showComments ? "#fff" : "#9B1C2E",
            }}
          >
            <MessageCircle size={14} />
            Comments {comments.length > 0 && `(${comments.length})`}
          </button>
        </div>

        {/* COMMENTS SECTION */}
        <AnimatePresence>
          {showComments && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              style={{ overflow: "hidden" }}
            >
              {/* ADD COMMENT */}
              <p style={spanishStyles.sectionHeading}>Leave your comment</p>

              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 12,
                  marginBottom: 32,
                }}
              >
                <Avatar>
                  <AvatarImage
                    src={`http://localhost:5000/${currentUser?.profilePicture}`}
                  />
                </Avatar>

                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      border: "1px solid rgba(155,28,46,0.27)",
                      borderRadius: 4,
                      background: "#fff",
                      overflow: "hidden",
                    }}
                  >
                    <div style={{ height: 3, background: "#9B1C2E" }} />
                    <textarea
                      value={text}
                      onChange={(e) =>
                        setText(e.target.value.slice(0, MAX))
                      }
                      placeholder="Share your thoughts..."
                      rows={3}
                      style={{
                        width: "100%",
                        border: "none",
                        outline: "none",
                        resize: "none",
                        padding: "12px 14px",
                        fontFamily: "'EB Garamond', serif",
                        fontSize: 15,
                        lineHeight: 1.6,
                        background: "transparent",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span
                      style={{
                        color: "#D4A017",
                        fontSize: 18,
                        fontFamily: "serif",
                        userSelect: "none",
                      }}
                    >
                      ✦
                    </span>
                    <span
                      style={{
                        fontFamily: "'EB Garamond', serif",
                        fontSize: 13,
                        fontStyle: "italic",
                        color: "#aaa",
                      }}
                    >
                      {text.length} / {MAX}
                    </span>
                    <button
                      onClick={handleAddComment}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        fontFamily: "'Cinzel', serif",
                        fontSize: 12,
                        fontWeight: 600,
                        letterSpacing: "0.14em",
                        color: "#fff",
                        background: "#9B1C2E",
                        border: "none",
                        padding: "9px 22px",
                        cursor: "pointer",
                        clipPath:
                          "polygon(7px 0%, 100% 0%, calc(100% - 7px) 100%, 0% 100%)",
                      }}
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 2L11 13" />
                        <path d="M22 2L15 22 11 13 2 9l20-7z" />
                      </svg>
                      Publish
                    </button>
                  </div>
                </div>
              </div>

              {/* COMMENTS LIST */}
              {comments.length > 0 && (
                <>
                  <p style={spanishStyles.sectionHeading}>Comments</p>
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 20 }}
                  >
                    {comments.map((c) => (
                      <div key={c._id} style={{ display: "flex", gap: 12 }}>
                        <Avatar>
                          <AvatarImage
                            src={`http://localhost:5000/${c.user.profilePicture}`}
                          />
                        </Avatar>
                        <div
                          style={{
                            flex: 1,
                            borderLeft: "2px solid rgba(155,28,46,0.2)",
                            paddingLeft: 14,
                          }}
                        >
                          <p style={spanishStyles.commentName}>{c.user.name}</p>
                          <p style={spanishStyles.commentText}>{c.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
};

export default BlogDetails;