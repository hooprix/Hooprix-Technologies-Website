import { useEffect, useRef, useState } from "react";

const JOBS_API_URL = "https://sheetdb.io/api/v1/q32q9zxefemen";

function mapJob(row, index) {
    const title = row["Job Title"]?.trim() || "Open position";
    const sheetApplyUrl = row["Apply URL"]?.trim() || "";
    const isExternalApplication = /^https?:\/\//i.test(sheetApplyUrl);

    return {
        id: `${title}-${index}`,
        title,
        department: row.Department?.trim() || "Other",
        location: row.Location?.trim() || "",
        type: row.Type?.trim() || "",
        description: row.Description?.trim() || "",
        applyUrl: isExternalApplication
            ? sheetApplyUrl
            : sheetApplyUrl.startsWith("mailto:")
                ? sheetApplyUrl
                : `mailto:hooprix@gmail.com?subject=${encodeURIComponent(`Application: ${title}`)}`,
        isExternalApplication,
    };
}

export default function Careers() {
    const resumeInputRef = useRef(null);
    const selectedRoleRef = useRef(null);
    const [search, setSearch] = useState("");
    const [department, setDepartment] = useState("All");
    const [applicationStatus, setApplicationStatus] = useState("");
    const [openRoles, setOpenRoles] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        async function loadRoles() {
            setIsLoading(true);
            setLoadError(false);

            try {
                const response = await fetch(JOBS_API_URL, { signal: controller.signal });
                if (!response.ok) {
                    throw new Error(`Job feed returned ${response.status}`);
                }

                const rows = await response.json();
                if (!Array.isArray(rows)) {
                    throw new Error("Job feed response was not a list");
                }

                setOpenRoles(rows.filter((row) => row["Job Title"]?.trim()).map(mapJob));
            } catch (error) {
                if (error.name !== "AbortError") {
                    setLoadError(true);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }

        loadRoles();
        return () => controller.abort();
    }, [reloadKey]);

    const departments = [...new Set(openRoles.map((role) => role.department))].sort();

    const filteredRoles = openRoles.filter((role) => {
        const searchText = `${role.title} ${role.department} ${role.location} ${role.description}`.toLowerCase();
        return searchText.includes(search.trim().toLowerCase())
            && (department === "All" || role.department === department);
    });

    const chooseResume = (role) => {
        selectedRoleRef.current = role;
        setApplicationStatus("");
        resumeInputRef.current?.click();
    };

    const handleResumeSelected = (event) => {
        const resume = event.currentTarget.files?.[0];
        const role = selectedRoleRef.current;
        event.currentTarget.value = "";

        if (!resume || !role) {
            return;
        }

        const recipient = role.applyUrl.startsWith("mailto:")
            ? role.applyUrl.split("?")[0]
            : "mailto:hooprix@gmail.com";
        const separator = "?";
        const subject = encodeURIComponent(`Application: ${role.title}`);
        const body = encodeURIComponent(
            `Hello,\n\nI would like to apply for the ${role.title} position.\n\nMy selected resume file is: ${resume.name}\n\nI will attach the resume to this email before sending.`,
        );

        setApplicationStatus(`Email draft opened for ${role.title}. Attach “${resume.name}” before sending.`);
        window.location.href = `${recipient}${separator}subject=${subject}&body=${body}`;
    };

    return (
        <section className="careers-page">
            <input
                ref={resumeInputRef}
                className="sr-only"
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleResumeSelected}
                tabIndex={-1}
                aria-hidden="true"
            />
            <div className="careers-shell">
                <header className="careers-intro">
                    <div className="careers-copy">
                        <span className="careers-kicker">Careers at Hooprix</span>
                        <h1>Do thoughtful work. Grow with a small team.</h1>
                        <p>
                            We help startups and small businesses turn promising ideas into
                            useful digital products. We value clear communication, practical
                            problem-solving, and care in the details.
                        </p>
                    </div>
                    <img
                        className="careers-image"
                        src="{`${import.meta.env.BASE_URL}/image/job-searching.jpg`}"
                        alt="A team collaborating on product ideas"
                    />
                </header>

                <section className="careers-listings" aria-labelledby="careers-openings-title">
                    <div className="careers-listings-heading">
                        <div>
                            <span className="careers-status">Current openings</span>
                            <h2 id="careers-openings-title">Find your next opportunity</h2>
                            <p>Explore available opportunities across our teams.</p>
                        </div>

                        <div className="careers-filters">
                            <label className="careers-search-label">
                                <span className="sr-only">Search positions</span>
                                <input
                                    type="search"
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                    placeholder="Search positions..."
                                />
                            </label>
                            <label>
                                <span className="sr-only">Filter by department</span>
                                <select
                                    value={department}
                                    onChange={(event) => setDepartment(event.target.value)}
                                >
                                    <option value="All">All Departments</option>
                                    {departments.map((name) => (
                                        <option key={name} value={name}>{name}</option>
                                    ))}
                                </select>
                            </label>
                        </div>
                    </div>

                    {isLoading ? (
                        <div className="careers-empty" role="status">Loading open positions...</div>
                    ) : loadError ? (
                        <div className="careers-empty" role="alert">
                            <h3>We couldn’t load the open positions</h3>
                            <p>Please check back in a moment.</p>
                            <button type="button" onClick={() => setReloadKey((key) => key + 1)}>
                                Try again
                            </button>
                        </div>
                    ) : filteredRoles.length > 0 ? (
                        <div className="careers-role-list" aria-live="polite">
                            {filteredRoles.map((role) => (
                                <article className="careers-role" key={role.id}>
                                    <div>
                                        <span className="careers-role-department">{role.department}</span>
                                        <h3>{role.title}</h3>
                                        <p className="careers-role-meta">
                                            {[role.location, role.type].filter(Boolean).join(" · ")}
                                        </p>
                                        <p>{role.description}</p>
                                    </div>
                                    {role.isExternalApplication ? (
                                        <a
                                            className="careers-email"
                                            href={role.applyUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            Apply <span aria-hidden="true">↗</span>
                                        </a>
                                    ) : (
                                        <button
                                            className="careers-email careers-apply-button"
                                            type="button"
                                            onClick={() => chooseResume(role)}
                                        >
                                            Choose resume &amp; apply
                                        </button>
                                    )}
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="careers-empty" aria-live="polite">
                            <span className="careers-empty-icon" aria-hidden="true">⌕</span>
                            <h3>{openRoles.length === 0 ? "No open positions right now" : "No matching positions found"}</h3>
                            <p>
                                {openRoles.length === 0
                                    ? "Check back later for new opportunities, or email us to introduce yourself."
                                    : "Try adjusting your search or department filter."}
                            </p>
                            {openRoles.length === 0 && (
                                <a href="mailto:hooprix@gmail.com?subject=Future%20opportunities%20at%20Hooprix">
                                    Get in touch <span aria-hidden="true">↗</span>
                                </a>
                            )}
                        </div>
                    )}
                    {applicationStatus && (
                        <p className="careers-application-status" role="status">
                            {applicationStatus}
                        </p>
                    )}
                </section>

                <section className="careers-values" aria-label="How we work">
                    <article>
                        <span>01</span>
                        <h3>Make it useful</h3>
                        <p>Focus on work that solves a real problem for the people using it.</p>
                    </article>
                    <article>
                        <span>02</span>
                        <h3>Keep it clear</h3>
                        <p>Share context early, communicate directly, and make decisions together.</p>
                    </article>
                    <article>
                        <span>03</span>
                        <h3>Learn as we go</h3>
                        <p>Stay curious, take feedback seriously, and improve with every project.</p>
                    </article>
                </section>
            </div>
        </section>
    );
}