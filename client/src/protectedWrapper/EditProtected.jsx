import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const EditProtected = ({ children }) => {
  const { postId } = useParams();

  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
const checkAuth = async () => {
  try {
    const res = await fetch(
      `http://localhost:5000/api/posts/${postId}`,
      {
        credentials: "include",
      }
    );

    console.log("status:", res.status);

    const text = await res.text();
    console.log("RAW:", text);

    let post;
    try {
      post = JSON.parse(text);
    } catch {
      console.error("Response is not JSON");
      return;
    }

    const resUser = await fetch(
      "http://localhost:5000/api/users/me",
      {
        credentials: "include",
      }
    );

    const user = await resUser.json();

    const authorId = post.author?._id || post.author;

    if (authorId?.toString() === user._id) {
      setAuthorized(true);
    }

  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};

    checkAuth();
  }, [postId]);

  if (loading) return <h2>Loading...</h2>;

  if (!authorized) {
    return <h2>User not authorised to access this page</h2>;
  }

  return children;
};

export default EditProtected;