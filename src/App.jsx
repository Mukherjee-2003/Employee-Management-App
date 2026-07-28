import Login from "./components/Auth/Login";
import { useContext, useEffect } from "react";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { AuthContext } from "./context/AuthContext";

const App = () => {
    const { currentUser } = useContext(AuthContext);

    if (!currentUser) {
        return <Login />;
    }

    if (currentUser.role === "admin") {
        return <AdminDashboard data={currentUser.data} />;
    }

    return <EmployeeDashboard data={currentUser.data} />;
};

export default App;
