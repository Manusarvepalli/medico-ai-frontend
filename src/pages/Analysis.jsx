import { useEffect, useState } from "react";
import { FiAlertTriangle, FiFileText, FiGlobe, FiHeart, FiActivity, FiDownload } from "react-icons/fi";
import "../styles/Analysis.css";
import Navbar from "../components/Navbar";
function Analysis() {

    const [result, setResult] = useState(null);

    useEffect(() => {

        const data = localStorage.getItem("analysis");

        if(data){
            setResult(JSON.parse(data));
        }

    }, []);

    if(!result){

        return(
            <div className="analysis-page">

                <div className="analysis-card">

                    <h2>No Analysis Found</h2>

                </div>

            </div>
        );

    }

    return(

        <div className="analysis-page">
            <Navbar />
            <div className="analysis-container">

                <h1>Medical Report Analysis</h1>

                <p className="subtitle">
                    AI generated health insights from your uploaded report.
                </p>

                <div className="analysis-section">

                    <h3>
                        <FiHeart/>
                        Simple Explanation
                    </h3>

                    <p>

                        {result.simpleExplanation}

                    </p>

                </div>

                <div className="analysis-section">

                    <h3>

                        <FiActivity/>

                        Diseases Detected

                    </h3>

                    {
                        result.diseases?.length ?

                            <ul>

                                {
                                    result.diseases.map((item,index)=>

                                        <li key={index}>{item}</li>

                                    )
                                }

                            </ul>

                            :

                            <p>No diseases detected.</p>

                    }

                </div>

                <div className="analysis-section">

                    <h3>

                        💊 Medicines

                    </h3>

                    {

                        result.medicines?.length ?

                            <ul>

                                {

                                    result.medicines.map((item,index)=>

                                        <li key={index}>{item}</li>

                                    )

                                }

                            </ul>

                            :

                            <p>No medicines mentioned.</p>

                    }

                </div>

                <div className="analysis-section">

                    <h3>

                        <FiAlertTriangle/>

                        Health Alerts

                    </h3>

                    {

                        result.healthAlerts?.length ?

                            <ul>

                                {

                                    result.healthAlerts.map((item,index)=>

                                        <li key={index}>{item}</li>

                                    )

                                }

                            </ul>

                            :

                            <p>No health alerts.</p>

                    }

                </div>

                <div className="analysis-section">

                    <h3>

                        <FiGlobe/>

                        Regional Language

                    </h3>

                    <p>

                        {result.translatedReport}

                    </p>

                </div>

                <div className="analysis-section">

                    <h3>

                        <FiFileText/>

                        Original Medical Report

                    </h3>

                    <div className="report-box">

                        {result.originalReport}

                    </div>

                </div>

                <button className="download-btn">

                    <FiDownload/>

                    Download PDF

                </button>

            </div>

        </div>

    );

}

export default Analysis;