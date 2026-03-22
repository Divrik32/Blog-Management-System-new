import './app.css'
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";

import Register from "./pages/Register";
import VerifyEmail from "./pages/VerifyEmail";
import Login from "./pages/Login";
import ResetPassword from "./pages/ResetPassword";
import ForgotPassword from "./pages/ForgotPassword";
import Home from './layout/Home';
import BlogDetails from './pages/BlogDetails';
import Blog from './pages/Blog';
import UserProfile from './pages/Userprofile';
import AddBlog from './pages/AddBlog';
import BlogsByTagName from './pages/BlogsByTagName';
import EditProtected from './protectedWrapper/EditProtected';
import EditBlog from './pages/EditBlog';
import { Toaster } from 'react-hot-toast';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Register />,
  },
  {
    path: "/verify",
    element: <VerifyEmail />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/forgot",
    element: <ForgotPassword />,
  },
  {
    path: "/reset",
    element: <ResetPassword />,
  },
  {
    path: "/home",
    element: (
      <Navigate to="/home/69b3b978537ce657eb416434" />
    ),
  },
    {
    path: "/my-profile",
    element: <UserProfile />,
  },
    {
    path: "/add-blog",
    element: <AddBlog />,
  },
  {
  path: "/edit-blog/:postId",
  element: (
    <EditProtected>
      <EditBlog />
    </EditProtected>
  ),
},
  {
    path: "/home/:categoryId",
    element: <Home />,       
    children: [
      {
        path: "",           
        element: <Blog />,
      },
      {
        path: "blog/:blogId", 
        element: <BlogDetails />,
      }
    ],
  },
  {
    path: "/tag/:tag",
    element: <BlogsByTagName />,
  }
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="bottom-center" />
    </>
  );
}

export default App;