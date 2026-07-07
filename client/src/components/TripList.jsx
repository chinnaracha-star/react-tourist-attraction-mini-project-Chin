import TripCard from "./TripCard";

function TripList({ trips }) {
  if (trips.length === 0) {
    return <p className="app__message">ไม่พบสถานที่ท่องเที่ยวที่ค้นหา</p>;
  }

  return (
    <section className="trip-list" aria-label="ผลการค้นหา">
      {trips.map((trip) => (
        <TripCard key={trip.eid} trip={trip} />
      ))}
    </section>
  );
}

export default TripList;
