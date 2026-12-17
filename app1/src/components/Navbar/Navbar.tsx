import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../../Context/UserContext";
import { useContext } from "react";
import { UserDataContext } from "../../Context/UserDataContext";

export default function Navbar() {
    const { userToken, setUserToken } = useContext(UserContext);
    const navigate = useNavigate();
    const { userImage } = useContext(UserDataContext);

    const signOut = () => {
        navigate("/login");
        localStorage.removeItem("userToken");
        setUserToken(null);
    }
    
    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-[#0b1020]/92 shadow-[0_10px_35px_rgba(0,0,0,.22)] backdrop-blur-xl">
            <nav className="navbar mx-auto min-h-20 max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
                <div className="flex-1">
                    <Link to="" className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        Social App
                    </Link >
                </div>
                <div className="flex items-center gap-1 sm:gap-3">
                    {userToken !== null ? <>
                        <div className="dropdown dropdown-end">
                            <div tabIndex={0} role="button" className="avatar btn btn-circle border-0 bg-transparent hover:bg-white/5">
                                <div className="w-9 rounded-full ring-2 ring-white/10 ring-offset-2 ring-offset-[#0b1020]">
                                    <img
                                        alt="Tailwind CSS Navbar component"
                                        src={userImage} />
                                </div>
                            </div>
                            <ul
                                tabIndex={-1}
                                className="menu dropdown-content z-1 mt-4 w-52 rounded-2xl border border-white/10 bg-[#111827] p-2 text-slate-200 shadow-2xl">
                                <li>
                                    <Link to="/profile" className="rounded-xl hover:bg-white/5 hover:text-white">
                                        Profile
                                    </Link >
                                </li>
                                <li><Link to="/bookmark" className="rounded-xl hover:bg-white/5 hover:text-white">Book Marks</Link ></li>
                                {/* <li><Link to="/login" className="rounded-xl hover:bg-white/5 hover:text-white">Logout</Link ></li> */}
                                <li><span onClick={()=>signOut()} className="rounded-xl hover:bg-white/5 hover:text-white">Logout</span ></li>

                            </ul>
                        </div>
                    </> : <>
                        <ul className="flex items-center text-sm font-medium sm:text-base">
                            {/* <li>
                                <Link to="" className="rounded-lg px-2 py-2 text-slate-300 hover:bg-white/5 hover:text-white sm:px-3">
                                    Home
                                </Link >
                            </li> */}
                            <li><Link to="register" className="rounded-lg px-2 py-2 text-slate-300 hover:bg-white/5 hover:text-white sm:px-3">Register</Link ></li>
                            <li><Link to="login" className="rounded-lg px-2 py-2 text-slate-300 hover:bg-white/5 hover:text-white sm:px-3">Log in</Link ></li>
                        </ul>
                    </>}


                </div>
            </nav>
        </header>
    )
}
