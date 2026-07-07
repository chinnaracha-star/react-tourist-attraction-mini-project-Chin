import PhotoGallery from "./PhotoGallery";
import linkIcon from "../assets/link-icon.png";

const DESCRIPTION_LIMIT = 100;

function shortenDescription(description) {
  if (description.length <= DESCRIPTION_LIMIT) return description;
  return `${description.slice(0, DESCRIPTION_LIMIT)}...`;
}

function TripCard({ trip }) {
  return (
    <article className="trip-card">
      <img className="trip-card__cover" src={trip.photos[0]} alt={trip.title} />

      <div className="trip-card__content">
        <h2 className="trip-card__title">
          <a href={trip.url} target="_blank" rel="noreferrer">
            {trip.title}
          </a>
        </h2>

        <p className="trip-card__description">
          {shortenDescription(trip.description)}
        </p>
        <a
          className="trip-card__read-more"
          href={trip.url}
          target="_blank"
          rel="noreferrer"
        >
          อ่านต่อ
        </a>

        <div className="trip-card__tags">
          <span>หมวด</span>
          {trip.tags.map((tag) => (
            <span className="trip-card__tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>

        <PhotoGallery photos={trip.photos.slice(1, 4)} title={trip.title} />
      </div>

      <a
        className="trip-card__link-button"
        href={trip.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`เปิดรายละเอียด ${trip.title}`}
      >
        <img className="trip-card__link-icon" src={linkIcon} alt="" />
      </a>
    </article>
  );
}

export default TripCard;
