export default function About() {
    return (
        <section className="about-page">
            <div className="about-shell">
                <div className="about-header">
                    <span className="about-kicker">Small Team, Big Care</span>
                    <h1>About Hooprix Technologies</h1>
                    <p>
                        We are a small startup helping founders and small businesses turn ideas
                        into simple, useful digital products.
                    </p>
                </div>

                <div className="about-content">
                    <div className="about-text">
                        <article className="about-panel">
                            <h2>Our Story</h2>
                            <p>
                                Hooprix Technologies started as a lean team with a simple goal:
                                make it easier for startups to go from idea to launch without
                                confusion or unnecessary complexity.
                            </p>
                        </article>

                        <article className="about-panel">
                            <h2>Our Mission</h2>
                            <p>
                                We build practical websites, MVPs, and automation tools that help
                                small businesses launch quickly and grow step by step.
                            </p>
                        </article>

                        <article className="about-panel">
                            <h2>Our Vision</h2>
                            <p>
                                To become a trusted partner for early-stage businesses that need
                                honest communication, fast iteration, and dependable support.
                            </p>
                        </article>
                    </div>

                    <div className="about-image">
                        <img
                            src="{`${import.meta.env.BASE_URL}/image/about.jpg`}"
                            alt="Hooprix team planning product strategy"
                        />
                    </div>
                </div>

                <div className="about-values">
                    <article>
                        <h3>Speed</h3>
                        <p>We keep the process simple so you can move from idea to launch faster.</p>
                    </article>
                    <article>
                        <h3>Simplicity</h3>
                        <p>We focus on the essentials first and avoid unnecessary complexity.</p>
                    </article>
                    <article>
                        <h3>Support</h3>
                        <p>We stay available for updates, improvements, and long-term growth.</p>
                    </article>
                </div>

                <div className="about-stats">
                    <div>
                        <h3>Lean</h3>
                        <p>Small focused team</p>
                    </div>

                    <div>
                        <h3>Startup</h3>
                        <p>Built for early-stage growth</p>
                    </div>

                    <div>
                        <h3>Flexible</h3>
                        <p>Plans that fit your stage</p>
                    </div>
                </div>
            </div>

        </section>
    );
}