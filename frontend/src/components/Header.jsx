
import { useNavigate } from "react-router-dom";
import {FaRobot} from "react-icons/fa";
import 'boxicons/css/boxicons.min.css';

const Header = () => {
    const navigate = useNavigate();

    const toggleMobileMenu = () => {
        const mobileMenu = document.getElementById('mobileMenu');
        if (!mobileMenu) return;
        mobileMenu.classList.toggle('hidden');
    };

    return (
        <header className="flex justify-between items-center py-4 px-5 lg:px-20
        bg-white/20 dark:bg-black/30 backdrop-blur-xl border-b border-gray-200/30
        dark:border-white/10 sticky top-0 z-50 shadow-sm">

            {/* LOGO */}
            <div onClick={() => navigate("/")} className="flex items-center gap-2 cursor-pointer">
                <FaRobot className="w-8 h-8 hover:scale-110 transition" />
                <h1 className="text-2xl md:text-4xl font-light">IntellionBot</h1>
            </div>

            {/* NAV */}
            <nav className="hidden md:flex items-center gap-8">

                <a onClick={() => navigate("/explore")} className="cursor-pointer hover:text-purple-400">
                    EXPLORE AI
                </a>

                <a onClick={() => navigate("/about")} className="cursor-pointer hover:text-purple-400">
                    ABOUT
                </a>

                {/* SIGN IN */}
                <button
                    onClick={() => navigate("/login")}
                    className="bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-2 rounded-full hover:scale-105"
                >
                    SIGN IN
                </button>
            </nav>

            {/* MOBILE */}
            <button onClick={toggleMobileMenu} className="md:hidden text-3xl">
                <i className='bx bx-menu'></i>
            </button>
        </header>
    );
};

export default Header;

