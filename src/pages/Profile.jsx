import Navbar from "../components/Navbar";
import "../styles/Profile.css";

function Profile() {

    const patient = {
        name: localStorage.getItem("patientName"),
        healthId: localStorage.getItem("healthId"),
        age: localStorage.getItem("age"),
        gender: localStorage.getItem("gender"),
        phone: localStorage.getItem("phone"),
        language: localStorage.getItem("language")
    };

    return (

        <div className="profile-page">

            <Navbar />

            <div className="profile-card">

                <h1>My Profile</h1>

                <p className="subtitle">
                    Patient Information
                </p>

                <div className="profile-item">
                    <span>Name</span>
                    <strong>{patient.name || "Not Available"}</strong>
                </div>

                <div className="profile-item">
                    <span>Health ID</span>
                    <strong>{patient.healthId || "Not Available"}</strong>
                </div>

                <div className="profile-item">
                    <span>Age</span>
                    <strong>{patient.age || "Not Available"}</strong>
                </div>

                <div className="profile-item">
                    <span>Gender</span>
                    <strong>{patient.gender || "Not Available"}</strong>
                </div>

                <div className="profile-item">
                    <span>Phone</span>
                    <strong>{patient.phone || "Not Available"}</strong>
                </div>

                <div className="profile-item">
                    <span>Preferred Language</span>
                    <strong>{patient.language || "English"}</strong>
                </div>

            </div>

        </div>

    );

}

export default Profile;