import { useEffect, useState } from "react";
import { getLocalStorage } from "../utils/localStorage";
import { AuthContext } from "./AuthContext";

const AuthProvider = ({ children }) => {
    const [userData, setUserData] = useState(null);
    const [currentUser, setCurrentUser] = useState(null);

    useEffect(() => {
        const { employees, admin } = getLocalStorage();
        setUserData({ employees, admin });
    }, []);

    useEffect(() => {
        if (userData) {
            const loggedInUser =
                JSON.parse(localStorage.getItem("loggedInUser")) || null;

            if (loggedInUser) {
                console.log("loggedInUser: ", loggedInUser);
                setCurrentUser({
                    role: loggedInUser.role,
                    data: loggedInUser.data,
                });
            }
        }
    }, [userData]);

    function handleLogin({ email, password }) {
        if (!userData) return;

        const admin = userData.admin[0];

        if (email === admin.email && password === admin.password) {
            const user = {
                role: "admin",
                data: admin,
            };

            setCurrentUser(user);

            localStorage.setItem("loggedInUser", JSON.stringify(user));
            return;
        }

        const employee = userData.employees.find(
            (e) => e.email === email && e.password === password,
        );

        if (employee) {
            const user = {
                role: "employee",
                data: employee,
            };

            setCurrentUser(user);

            localStorage.setItem("loggedInUser", JSON.stringify(user));

            return;
        }

        alert("Invalid Credentials");
    }

    function handleLogout() {
        localStorage.removeItem("loggedInUser");
        setCurrentUser(null);
    }

    function createTask(employeeId, taskData) {
        setUserData((prev) => {
            const task = {
                taskId: Date.now(),
                ...taskData,
                pending: true,
                accepted: false,
                completed: false,
                failed: false,
            };

            const updatedEmployees = prev.employees.map((e) =>
                e.id === employeeId
                    ? {
                          ...e,
                          tasks: [...e.tasks, task],
                      }
                    : e,
            );

            return {
                employees: updatedEmployees,
                admin: prev.admin,
            };
        });
    }

    return (
        <AuthContext.Provider
            value={{
                userData,
                currentUser,
                handleLogout,
                handleLogin,
                createTask
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
