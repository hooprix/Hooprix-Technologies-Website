import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import { FaCode, FaMobileAlt, FaChartLine, FaRobot } from "react-icons/fa";

export default function Services() {
    const navigate = useNavigate();

    return (
        <section className="services-page">
            <div className="services-shell">
                <div className="services-header">
                    <span className="services-kicker">Services for Startups</span>
                    <h1>What We Can Help With</h1>
                    <p>
                        Practical services designed for early-stage companies and small
                        businesses that want to launch with confidence.
                    </p>
                </div>

                <div className="services-trust">
                    <div>
                        <h3>Startup-first</h3>
                        <p>Built for early-stage teams</p>
                    </div>
                    <div>
                        <h3>Lean scope</h3>
                        <p>Simple, affordable delivery</p>
                    </div>
                    <div>
                        <h3>Direct</h3>
                        <p>Easy communication and feedback</p>
                    </div>
                </div>

                <div className="features services-grid">
                    <Card
                        icon={<FaCode />}
                        title="Business Websites"
                        desc="Clean landing pages and company websites that help you look professional online."
                        img="{`${import.meta.env.BASE_URL}/image/web_development.jpeg`}"
                    />

                    <Card
                        icon={<FaMobileAlt />}
                        title="MVP Apps"
                        desc="Simple mobile apps and startup MVPs built in small, clear phases."
                        img="{`${import.meta.env.BASE_URL}/image/app_development.jpg`}"
                    />

                    <Card
                        icon={<FaChartLine />}
                        title="Launch Support"
                        desc="Basic SEO, social media, and launch content to help you reach first users."
                        img="{`${import.meta.env.BASE_URL}/image/digital_marketing.jpg`}"
                    />

                    <Card
                        icon={<FaRobot />}
                        title="Automation & AI"
                        desc="Lightweight automation and AI features that save time on repetitive tasks."
                        img="{`${import.meta.env.BASE_URL}/image/ai_solution.jpg`}"
                    />
                </div>
            </div>

            <div className="services-cta">
                <div className="services-cta-inner">
                    <h2>Have an idea you want to launch?</h2>
                    <p>Share your goals and we will turn them into a simple plan you can start with.</p>
                    <button onClick={() => navigate("/contact")}>Contact Us</button>
                </div>
            </div>
        </section>
    );
}