import { useEffect, useState } from "react";
import axios from "axios";

import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";

import {
  categoryStart,
  categorySuccess,
  categoryFail,
} from "../redux/categorySlice";

import { useNavigate, useParams } from "react-router-dom";
import { Avatar, AvatarImage } from "@/components/ui/avatar";

import {
  Facebook,
  Instagram,
  Youtube,
  Send,
  Twitter,
  Linkedin,
  Github,
  MessageCircle,
  PenLine,
} from "lucide-react";

import {
  ScrollArea,
  ScrollBar,
} from "@/components/ui/scroll-area";

export default function HomeHeader() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { categoryId } = useParams();

  const { categories } = useSelector(
    (state) => state.category
  );
  const [user, setUser] = useState(null);
  const [active, setActive] = useState("");

  // categories load
  useEffect(() => {
    const getCategories = async () => {
      try {
        dispatch(categoryStart());

        const res = await axios.get(
          "http://localhost:5000/api/categories"
        );

        dispatch(categorySuccess(res.data));
      } catch (err) {
        dispatch(categoryFail(err.message));
      }
    };

    getCategories();
  }, []);


  useEffect(() => {
  const getUser = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/users/me",
        { withCredentials: true }
      );
      setUser(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  getUser();
}, []);

  //  URL change hole active change
  useEffect(() => {
    if (categoryId) {
      setActive(categoryId);
    }
  }, [categoryId]);

  return (
    <div className="w-full border-b">

      {/* HEADER */}

      <div className="w-full px-6 flex justify-between items-center py-4">

        <div className="flex gap-3 items-center">

          <img src="/logo.png" className="w-10 h-10" />

          <div>
            <h1 className="text-3xl font-bold">
              WorldScope
            </h1>

            <p className="text-sm text-gray-500">
              Insight Into Global Events
            </p>
          </div>

        </div>

<div className="flex gap-4 text-gray-700 items-center">

  <Facebook />
  <Instagram />
  <Youtube />
  <Send />
  <Twitter />
  <Linkedin />
  <Github />
  <MessageCircle />

            {/*  Write / Add Blog Button */}
<button
  onClick={() => navigate("/add-blog")}
  style={{
    display: "inline-flex", alignItems: "center", gap: "8px",
    padding: "7px 18px 7px 14px",
    background: "transparent",
    border: "1px solid rgba(201,169,110,0.35)",
    borderRadius: "2px",
    cursor: "pointer",
    fontFamily: "'Cinzel', serif",
    fontSize: "11px",
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: "#c9a96e",
    position: "relative",
    transition: "border-color 0.25s, box-shadow 0.25s",
  }}
  onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(201,169,110,0.7)"; e.currentTarget.style.boxShadow = "0 0 14px rgba(201,169,110,0.12)"; }}
  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(201,169,110,0.35)"; e.currentTarget.style.boxShadow = "none"; }}
>
  <PenLine size={13} strokeWidth={1.8} />
  Write
</button>

  {/*  USER AVATAR */}
  {user && (
    <Avatar
      className="w-9 h-9 cursor-pointer"
      onClick={() => navigate("/my-profile")}
    >
      <AvatarImage
        src={
          user.profilePicture
            ? `http://localhost:5000/${user.profilePicture}`
            : "https://i.pravatar.cc/100"
        }
      />
    </Avatar>
  )}

</div>

      </div>


      {/* CATEGORY BAR */}

      <div className="border-t">
        <div className="max-w-7xl mx-auto">

          <ScrollArea className="w-full">

            <div className="flex gap-8 py-3 w-max">

              {categories.map((cat) => (
                <div
                  key={cat._id}
                  onClick={() => {
                    navigate(`/home/${cat._id}`);
                  }}
                  className="cursor-pointer shrink-0 relative"
                >

                  <span
                    className={`text-lg whitespace-nowrap ${
                      active === cat._id
                        ? "font-bold"
                        : "text-gray-600"
                    }`}
                  >
                    {cat.name}
                  </span>

                  {active === cat._id && (
                    <motion.div
                      layoutId="underline"
                      className="h-[2px] bg-black absolute left-0 right-0 -bottom-1"
                    />
                  )}

                </div>
              ))}

            </div>

            <ScrollBar orientation="horizontal" />

          </ScrollArea>

        </div>
      </div>

    </div>
  );
}