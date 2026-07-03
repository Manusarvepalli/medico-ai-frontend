import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiUploadCloud, FiFileText } from "react-icons/fi";
import API from "../services/api";
import "../styles/UploadReport.css";
import Navbar from "../components/Navbar";

function UploadReport() {

    const navigate = useNavigate();

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const uploadReport = async () => {

        if (!file) {
            alert("Please select a medical report.");
            return;
        }

        const formData = new FormData();

        formData.append(
            "healthId",
            localStorage.getItem("healthId")
        );

        formData.append("file", file);

        try {

            setLoading(true);

            const response = await API.post(
                "/reports/upload",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            );

            localStorage.setItem(
                "analysis",
                JSON.stringify(response.data)
            );

            navigate("/analysis");

        } catch (error) {

            console.log(error);

            alert("Upload Failed");

        } finally {

            setLoading(false);

        }

    };

    return (

        <>

            <Navbar />

            <div className="upload-page">

                <div className="upload-card">

                    <h1>Upload Medical Report</h1>

                    <p className="upload-subtitle">

                        Upload prescriptions, lab reports, blood tests,
                        X-rays, MRI or CT scan reports.

                    </p>

                    <label className="upload-box">

                        <FiUploadCloud className="upload-icon" />

                        <h3>Drag & Drop or Click to Upload</h3>

                        <p>

                            {

                                file ?

                                    file.name

                                    :

                                    "Supports PDF, JPG, JPEG and PNG"

                            }

                        </p>

                        <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png"
                            onChange={(e) => setFile(e.target.files[0])}
                        />

                    </label>

                    {

                        file &&

                        <div className="selected-file">

                            <FiFileText />

                            {file.name}

                        </div>

                    }

                    <button
                        onClick={uploadReport}
                        disabled={loading}
                    >

                        {

                            loading ?

                                "Analyzing Report..."

                                :

                                "Analyze Report"

                        }

                    </button>

                </div>

            </div>

        </>

    );

}

export default UploadReport;