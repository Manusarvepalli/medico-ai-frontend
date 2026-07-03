import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FiFileText,
    FiEye,
    FiDownload,
    FiCalendar
} from "react-icons/fi";
import API from "../services/api";
import "../styles/History.css";
import Navbar from "../components/Navbar";
function History() {

    const navigate = useNavigate();

    const [reports, setReports] = useState([]);

    useEffect(() => {
        loadReports();
    }, []);

    const loadReports = async () => {

        try {

            const healthId = localStorage.getItem("healthId");

            const response = await API.get(`/reports/${healthId}`);

            setReports(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const viewAnalysis = async (id) => {

        try {

            const response =
                await API.get(`/reports/analysis/${id}`);

            localStorage.setItem(
                "analysis",
                JSON.stringify(response.data)
            );

            navigate("/analysis");

        } catch (error) {

            alert("Unable to open report.");

        }

    };

    const downloadReport = (id) => {

        window.open(
            `https://medico-ai-production.up.railway.app/reports/download/${id}`,
            "_blank"
        );

    };

    return (

        <div className="history-page">
            <Navbar />
            <div className="history-container">

                <h1>Medical Reports</h1>

                <p className="history-subtitle">

                    Access all previously uploaded reports.

                </p>

                {

                    reports.length === 0 ?

                        (

                            <div className="empty-state">

                                <FiFileText/>

                                <h3>No Reports Available</h3>

                                <p>

                                    Upload your first medical report
                                    to begin.

                                </p>

                            </div>

                        )

                        :

                        reports.map((report)=>(

                            <div
                                className="report-card"
                                key={report.id}
                            >

                                <div className="report-left">

                                    <FiFileText className="report-icon"/>

                                    <div>

                                        <h3>

                                            {report.reportName}

                                        </h3>

                                        <p>

                                            <FiCalendar/>

                                            Uploaded on

                                            <strong>

                                                {report.uploadDate}

                                            </strong>

                                        </p>

                                    </div>

                                </div>

                                <div className="report-actions">

                                    <button
                                        className="view-btn"
                                        onClick={()=>viewAnalysis(report.id)}
                                    >

                                        <FiEye/>

                                        View

                                    </button>

                                    <button
                                        className="download-btn"
                                        onClick={()=>downloadReport(report.id)}
                                    >

                                        <FiDownload/>

                                        PDF

                                    </button>

                                </div>

                            </div>

                        ))

                }

            </div>

        </div>

    );

}

export default History;