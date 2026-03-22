import HomeHeader from "../pages/HomeHeader";
import Blog from "../pages/Blog";
import { Outlet } from "react-router-dom";

export default function Home() {
  return (
    <div className="w-full min-h-screen">

      <HomeHeader />

      <div className="w-full">
        <Outlet  />
      </div>

    </div>
  );
}