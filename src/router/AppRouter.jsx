import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Deploy from "../pages/Deploy";
import Storage from "../pages/StorageUpdate";
// import Status from "../pages/Status";

const AppRouter = () => {
    return (
        <Routes>
            <Route
                path="/"
                element={<Navigate to="/dashboard" />}
            />
            <Route
                path="/dashboard"
                element={<Dashboard />}
            />
            <Route
                path="/deploy"
                element={<Deploy />}
            />
            <Route
                path="/storage"
                element={<Storage />}
            />
            {/* <Route
                path="/status"
                element={<Status />}
            /> */}
        </Routes>
    );
};

export default AppRouter;