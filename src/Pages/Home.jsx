import { Outlet } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import RightSide from "../Components/RightSide";

function Home() {
  return (
    <div className="min-h-screen bg-white text-[#3c3c3c]">
      <div className="mx-auto flex max-w-[1280px] flex-col md:flex-row">
        <Sidebar />
        <main className="min-w-0 flex-1 px-[16px] py-[24px] md:px-[40px]">
          <Outlet />
        </main>
        <RightSide />
      </div>
    </div>
  );
}

export default Home;
