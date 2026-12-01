export default function Card({ icon, title, desc, img }) {
    return (
        <div className="card">
            <span className="card-icon" aria-hidden="true">{icon}</span>
            <img src={img} alt={title} loading="lazy" />
            <h3>{title}</h3>
            <p>{desc}</p>
        </div>
    )
}