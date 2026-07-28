import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";




const Header = ({ data }) => {
    const {handleLogout} = useContext(AuthContext);
    
    return (
        <div className="text-white flex justify-between py-7 items-center">
            <h2 className="text-lg text-slate-400">
                Hello,
                <span className="block text-3xl font-bold text-white">
                    {data?.name || "User"} 👋
                </span>
            </h2>
            <button
                onClick={handleLogout}
                className="px-6 py-3 cursor-pointer rounded-lg bg-slate-700 font-semibold hover:bg-slate-600 transition-colors"
            >
                Logout
            </button>
        </div>
    );
};

export default Header;
