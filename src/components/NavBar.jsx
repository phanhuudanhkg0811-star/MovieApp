import { useEffect, useState } from "react";
import { IoSearch } from "react-icons/io5";
import { Link } from "react-router-dom";
function NavBar(){
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10)
        }
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll",handleScroll);
    }, []);

    return (
        <>
        <div className={`fixed w-full z-40 transition-all duration-300 max-h-26 px-5 shadow-2xl text-white ${isScrolled ? "py-1 bg-black/80 backdrop-blur-md shadow-xs" : "py-3 bg-black"}`}>
            <div className="flex w-full items-center justify-between px-4">
                <div className="flex gap-5 text-xl items-center font-600">
                    <Link to="/">
                        <img src="/netflix.png" alt="netflix-logo" className="h-18 md:h-20 object-contain cursor-pointer mr-3"/>
                    </Link>
                    <Link to="/movies" className="hover:text-red-500 transition-all duration-300 cursor-pointer">
                        Phim
                    </Link>
                    <Link to="/tv-shows" className="hover:text-red-500 transition-all duration-300 cursor-pointer">
                        Truyền hình
                    </Link>
                </div>
                {/* search bar */}
                <Link to='/search' className="flex items-center gap-4">
                    <IoSearch className="text-3xl cursor-pointer hover:text-red-500 transition-all duration-300" />
                </Link>
            </div>
        </div>
        </>
    )
}

export default NavBar;