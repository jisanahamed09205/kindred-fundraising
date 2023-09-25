import { Outlet } from "react-router-dom";
import Navbar from "../Conponent/Header/Navbar/Navbar";
import Footer from "../Conponent/Header/Footer/Footer";

const MainLayout = () => {
    return (
        <div className="max-w-[1200px] mx-auto">
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default MainLayout;