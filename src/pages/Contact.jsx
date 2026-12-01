import { useEffect, useRef, useState } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";

export default function Contact() {
    const [submitStatus, setSubmitStatus] = useState("");
    const statusTimeoutRef = useRef(null);
    const fallbackTimeoutRef = useRef(null);
    const fallbackCleanupRef = useRef(() => { });

    useEffect(() => {
        return () => {
            fallbackCleanupRef.current();
            if (statusTimeoutRef.current) {
                clearTimeout(statusTimeoutRef.current);
            }
        };
    }, []);

    const showStatus = (message) => {
        setSubmitStatus(message);

        if (statusTimeoutRef.current) {
            clearTimeout(statusTimeoutRef.current);
        }

        statusTimeoutRef.current = setTimeout(() => {
            setSubmitStatus("");
            statusTimeoutRef.current = null;
        }, 5000);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const name = formData.get("name")?.toString().trim() || "";
        const email = formData.get("email")?.toString().trim() || "";
        const subject = formData.get("subject")?.toString().trim() || "Startup inquiry";
        const message = formData.get("message")?.toString().trim() || "";

        if (!name || !email || !message) {
            showStatus("Please fill your name, email, and message before sending.");
            return;
        }

        const body = [
            `Hi Hooprix Technologies,`,
            "",
            message,
        ].join("\n");

        const mailtoUrl = `mailto:hooprix@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        fallbackCleanupRef.current();
        let emailAppLikelyOpened = false;

        const handleVisibilityChange = () => {
            if (document.visibilityState === "hidden") {
                emailAppLikelyOpened = true;
            }
        };

        const handleWindowBlur = () => {
            emailAppLikelyOpened = true;
        };

        const cleanupFallback = () => {
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            window.removeEventListener("blur", handleWindowBlur);

            if (fallbackTimeoutRef.current) {
                clearTimeout(fallbackTimeoutRef.current);
                fallbackTimeoutRef.current = null;
            }
        };

        fallbackCleanupRef.current = cleanupFallback;
        document.addEventListener("visibilitychange", handleVisibilityChange);
        window.addEventListener("blur", handleWindowBlur);

        window.location.href = mailtoUrl;

        fallbackTimeoutRef.current = setTimeout(() => {
            cleanupFallback();

            if (!emailAppLikelyOpened) {
                showStatus("Your email app did not open. Please email hooprix@gmail.com manually.");
            }
        }, 1200);

        event.currentTarget.reset();
    };

    return (
        <section className="contact-page">
            <div className="contact-shell">
                <div className="contact-header">
                    <span className="contact-kicker">Start a Conversation</span>
                    <h1>Tell us about your idea</h1>
                    <p>
                        Whether you need a first website, a startup MVP, or help improving an
                        existing project, we’ll reply with a clear next step.
                    </p>
                </div>

                <div className="contact-layout">
                    <aside className="contact-info">
                        <article>
                            <h3>Email</h3>
                            <p>hooprix@gmail.com</p>
                        </article>
                        <article>
                            <h3>Response Time</h3>
                            <p>Usually within 1 business day</p>
                        </article>
                        <article>
                            <h3>Location</h3>
                            <p>Sivakasi, Tamil Nadu, India</p>
                        </article>
                        <article>
                            <div className="contact-social">
                                <h3>Follow us</h3>
                                <div className="contact-social-links">
                                    <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                                        <FaInstagram />
                                    </a>
                                    <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                                        <FaLinkedinIn />
                                    </a>
                                    {/* <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                                        <FaFacebookF />
                                    </a> */}
                                    <a href="https://www.youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
                                        <FaYoutube />
                                    </a>
                                </div>
                            </div>
                        </article>
                    </aside>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="contact-grid">
                            <label>
                                Full Name
                                <input name="name" type="text" placeholder="Your name" required />
                            </label>

                            <label>
                                Email Address
                                <input name="email" type="email" placeholder="you@example.com" required />
                            </label>
                        </div>

                        <label>
                            Subject
                            <input name="subject" type="text" placeholder="Website, MVP, or support" />
                        </label>

                        <label>
                            Message
                            <textarea
                                name="message"
                                rows="12"
                                placeholder="Tell us what you want to build"
                                required
                            />
                        </label>

                        <button type="submit">Send Inquiry</button>
                        {submitStatus && <p>{submitStatus}</p>}
                    </form>
                </div>
            </div>

        </section>
    )
}