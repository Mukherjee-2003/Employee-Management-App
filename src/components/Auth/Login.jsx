import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";


const Login = () => {
    const { handleLogin } = useContext(AuthContext);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    function handleChange(e) {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        console.log("form is submitting properly: ", formData);
        handleLogin(formData);
        setFormData({
            email: "",
            password: "",
        });
    }
    return (
        <div className="h-screen w-screen flex justify-center items-center bg-slate-950">
            <div className="text-white border-slate-700 rounded-lg bg-slate-900 border p-10 text-center w-full max-w-md">
                <h1 className="text-3xl font-bold tracking-tight">Login</h1>
                <p className="mt-2 text-slate-400 "> Login to your account</p>
                <form
                    action=""
                    className="text-white mt-12"
                    onSubmit={handleSubmit}
                >
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter Email: "
                        className="block mt-6 w-full border border-slate-700 bg-slate-800 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 placeholder:text-slate-400"
                    />
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter Password: "
                        className="block mt-6 w-full border border-slate-700 bg-slate-800 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 placeholder:text-slate-400"
                    />
                    <button className="mt-10 block w-full cursor-pointer py-2 rounded-md bg-blue-600 hover:bg-blue-700 transition-colors">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
