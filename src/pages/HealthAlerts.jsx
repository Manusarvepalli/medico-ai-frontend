import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { FaExclamationTriangle, FaCheckCircle } from "react-icons/fa";
import "../styles/HealthAlerts.css";

function HealthAlerts() {

    const [alerts, setAlerts] = useState([]);

    useEffect(() => {

        const analysis = JSON.parse(localStorage.getItem("analysis"));

        if (analysis && analysis.healthAlerts) {
            setAlerts(analysis.healthAlerts);
        }

    }, []);

    return (

        <div className="alerts-page">

            <Navbar />

            <div className="alerts-card">

                <h1>Health Alerts</h1>

                <p className="subtitle">

                    AI identified the following important health observations.

                </p>

                {

                    alerts.length === 0 ?

                        <div className="no-alerts">

                            <FaCheckCircle className="safe-icon"/>

                            <h2>No Health Alerts</h2>

                            <p>

                                Your uploaded report does not contain any
                                significant health risks.

                            </p>

                        </div>

                        :

                        alerts.map((alert,index)=>(

                            <div
                                className="alert-box"
                                key={index}
                            >

                                <div className="alert-icon">

                                    <FaExclamationTriangle/>

                                </div>

                                <div>

                                    <h3>Health Alert</h3>

                                    <p>{alert}</p>

                                </div>

                            </div>

                        ))

                }

            </div>

        </div>

    );

}

export default HealthAlerts;