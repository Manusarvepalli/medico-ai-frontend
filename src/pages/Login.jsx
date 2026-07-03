import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import "../styles/Login.css";

function Login() {

    const navigate = useNavigate();

    const [healthId, setHealthId] = useState("");

    const login = async () => {

        if (!healthId) {
            alert("Please enter your Health ID");
            return;
        }

        try {

            const response = await API.post("/patients/login", {
                healthId
            });

            if (response.data) {

                localStorage.setItem("healthId", response.data.healthId);
                localStorage.setItem("patientName", response.data.name);
                localStorage.setItem("phone", response.data.phone);
                localStorage.setItem("age", response.data.age);
                localStorage.setItem("gender", response.data.gender);
                localStorage.setItem("language", response.data.language);

                navigate("/dashboard");

            }

        } catch {

            alert("Invalid Health ID");

        }

    };

    return (

        <div className="login-page">

            <div className="login-card">

                <h1>Medico AI</h1>

                <p className="subtitle">
                    Understand your medical reports in simple language.
                </p>

                <input
                    type="text"
                    placeholder="Enter Health ID"
                    value={healthId}
                    onChange={(e)=>setHealthId(e.target.value)}
                />

                <button onClick={login}>

                    Login

                </button>

                <p className="register-link">

                    New Patient?

                    <Link to="/register">

                        Register Here

                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Login;