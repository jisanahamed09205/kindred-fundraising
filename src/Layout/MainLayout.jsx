import { Outlet } from "react-router-dom";
import Navbar from "../Conponent/Header/Navbar/Navbar";
import Footer from "../Conponent/Header/Footer/Footer";

const MainLayout = () => {
    return (
        <div className="md:max-w-[900px]  lg:max-w-[1200px] mx-auto">
            <Navbar></Navbar>
            <div className="py-10">
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default MainLayout;