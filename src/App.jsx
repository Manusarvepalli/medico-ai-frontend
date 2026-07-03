import { BrowserRouter, Routes, Route } from "react-router-dom";
import Chat from "./pages/Chat";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import UploadReport from "./pages/UploadReport";
import Analysis from "./pages/Analysis";
import History from "./pages/History";
import HealthAlerts from "./pages/HealthAlerts";
import Profile from "./pages/Profile";
function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<Login />} />
                <Route path="/chat" element={<Chat />} />
                <Route path="/home" element={<Home />} />
                <Route path="/alerts" element={<HealthAlerts />} />
                <Route path="/register" element={<Register />} />

                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/upload" element={<UploadReport />} />

                <Route path="/analysis" element={<Analysis />} />

                <Route path="/history" element={<History />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;