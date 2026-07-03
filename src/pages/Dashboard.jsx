import { useNavigate } from "react-router-dom";
import {
    FiUploadCloud,
    FiFileText,
    FiBell,
    FiUser,
    FiLogOut
} from "react-icons/fi";
import "../styles/Dashboard.css";
import Navbar from "../components/Navbar";
function Dashboard() {

    const navigate = useNavigate();

    const name = localStorage.getItem("patientName");
    const healthId = localStorage.getItem("healthId");

    return (

        <div className="dashboard">
            <Navbar />
            <div className="dashboard-top">

                <div>
                    <h1>Medico AI</h1>
                    <p className="subtitle">
                        Intelligent Medical Report Analysis
                    </p>
                </div>



            </div>

            <div className="welcome-card">

                <h2>Welcome back, {name}</h2>

                <p>
                    Your Health ID
                </p>

                <span>{healthId}</span>

            </div>

            <div className="dashboard-grid">

                <div
                    className="dashboard-card"
                    onClick={() => navigate("/upload")}
                >

                    <FiUploadCloud className="card-icon"/>

                    <h3>Upload Report</h3>

                    <p>
                        Upload PDF, Images or Medical Reports
                    </p>

                </div>

                <div
                    className="dashboard-card"
                    onClick={() => navigate("/history")}
                >

                    <FiFileText className="card-icon"/>

                    <h3>Medical History</h3>

                    <p>
                        View previously uploaded reports
                    </p>

                </div>

                <div
                    className="dashboard-card"
                    onClick={() => navigate("/alerts")}
                >

                    <FiBell className="card-icon"/>

                    <h3>Health Alerts</h3>

                    <p>
                        Review AI detected health risks
                    </p>

                </div>

                <div
                    className="dashboard-card"
                    onClick={() => navigate("/profile")}
                >

                    <FiUser className="card-icon"/>

                    <h3>My Profile</h3>

                    <p>
                        View and manage patient information
                    </p>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;