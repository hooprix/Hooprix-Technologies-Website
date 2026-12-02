import { useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();

    return (
        <>
            <section className="hero home-hero">
                <img
                    src="{`${import.meta.env.BASE_URL}/image/home.jpg`}"
                    alt="Hooprix Technologies workspace"
                    className="hero-bg"
                />

                <div className="hero-content home-hero-content">
                    <span className="home-badge">Startup-Friendly Digital Studio</span>
                    <h1>Hooprix Technologies</h1>
                    <p>
                        We help founders and small businesses launch clean websites, simple
                        apps, and practical digital tools without the overhead of a big agency.
                    </p>

                    <div className="hero-buttons">
                        <button className="primary" onClick={() => navigate("/contact")}>
                            Start a Project
                        </button>
                        <button className="secondary" onClick={() => navigate("/services")}>
                            See Our Services
                        </button>
                    </div>

                    <div className="home-stats">
                        <div>
                            <h3>Fast</h3>
                            <p>Simple launch process</p>
                        </div>
                        <div>
                            <h3>Lean</h3>
                            <p>Small team, focused work</p>
                        </div>
                        <div>
                            <h3>Direct</h3>
                            <p>Clear communication</p>
                        </div>
                    </div>
                </div>

                <section className="home-ticker" aria-label="Startup updates">
                    <div className="home-ticker-track">
                        <span>Startup websites in 1-2 weeks</span>
                        <span>Founder-friendly pricing</span>
                        <span>MVP builds with clear milestones</span>
                        <span>Simple automation for daily tasks</span>
                        <span>Direct support from a small team</span>
                        <span>Startup websites in 1-2 weeks</span>
                        <span>Founder-friendly pricing</span>
                        <span>MVP builds with clear milestones</span>
                        <span>Simple automation for daily tasks</span>
                        <span>Direct support from a small team</span>
                    </div>
                </section>
            </section>

            <section className="home-highlights">
                <article className="home-card">
                    <h2>Startup Websites</h2>
                    <p>
                        Clean landing pages and business websites that help you look professional
                        from day one.
                    </p>
                </article>

                <article className="home-card">
                    <h2>MVP Development</h2>
                    <p>
                        Simple, practical product builds designed for early feedback, quick
                        iteration, and real users.
                    </p>
                </article>

                <article className="home-card">
                    <h2>Automation & AI</h2>
                    <p>
                        Lightweight automation and AI features that save time on repetitive
                        tasks and everyday work.
                    </p>
                </article>
            </section>

            <section className="home-process">
                <h2>How We Work</h2>
                <div className="home-process-grid">
                    <div className="home-step">
                        <span>01</span>
                        <p>Share your idea</p>
                    </div>
                    <div className="home-step">
                        <span>02</span>
                        <p>We shape a simple plan</p>
                    </div>
                    <div className="home-step">
                        <span>03</span>
                        <p>Build, launch, improve</p>
                    </div>
                </div>
            </section>
        </>
    );
}