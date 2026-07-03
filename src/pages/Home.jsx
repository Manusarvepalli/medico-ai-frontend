import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/Home.css";

import medicalImage from "../assets/images/medical.svg";

function Home() {
    return (
        <>
            <Navbar />

            <section className="hero">

                <div className="hero-left">

          <span className="tag">
            AI Powered Healthcare Platform
          </span>

                    <h1>
                        Understand Your Medical Reports
                        <br />
                        Instantly With AI
                    </h1>

                    <p>
                        Upload your medical reports and receive easy-to-understand
                        explanations, disease detection, medicine recognition,
                        health alerts and translation in your preferred language.
                    </p>

                    <div className="hero-buttons">
                        <button className="primary-btn">
                            Get Started
                        </button>

                        <button className="secondary-btn">
                            Learn More
                        </button>
                    </div>

                </div>

                <div className="hero-right">

                    <img
                        src={medicalImage}
                        alt="Medical Illustration"
                    />

                </div>

            </section>

            <Footer />
        </>
    );
}

export default Home;