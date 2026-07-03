import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Register.css";
import api from "../services/api";

function Register() {

    const navigate = useNavigate();

    const [patient, setPatient] = useState({
        name: "",
        age: "",
        gender: "",
        phone: "",
        language: ""
    });

    const handleChange = (e) => {

        setPatient({
            ...patient,
            [e.target.name]: e.target.value
        });

    };

    const handleRegister = async (e) => {

        e.preventDefault();

        try {

            const response = await api.post("/patients", patient);

            alert(
                "Registration Successful!\n\nYour Health ID : "
                + response.data.healthId
            );

            navigate("/login");

        } catch (error) {

            console.log(error);

            if (error.response) {
                console.log(error.response.data);
                console.log(error.response.status);
            }

            alert("Registration Failed!");

        }
    };

    return (

        <div className="register-page">

            <div className="register-card">

                <h1>Create Your Health ID</h1>
                <p className="subtitle">

                    Register once to securely manage all your medical reports.

                </p>
                <form onSubmit={handleRegister}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="age"
                        placeholder="Age"
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="gender"
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Gender</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                    </select>

                    <input
                        type="text"
                        name="phone"
                        placeholder="Phone Number"
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="language"
                        onChange={handleChange}
                        required
                    >
                        <option value="">Preferred Language</option>

                        <option>English</option>
                        <option>Telugu</option>
                        <option>Hindi</option>
                        <option>Tamil</option>
                        <option>Kannada</option>
                        <option>Malayalam</option>
                        <option>Marathi</option>
                        <option>Bengali</option>
                        <option>Gujarati</option>
                        <option>Punjabi</option>
                        <option>Odia</option>
                        <option>Urdu</option>

                    </select>

                    <button type="submit">

                        Register

                    </button>

                </form>

            </div>

        </div>

    );

}

export default Register;