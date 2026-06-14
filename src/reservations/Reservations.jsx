import { Link } from "react-router";

export default function Reservations({ reservations }) {
  return (
    <section>
      <ul>
        {reservations.map((reservation) => (
          <ReservationListItem key={reservation.id} reservation={reservation} />
        ))}
      </ul>
    </section>
  );
}

function ReservationListItem({ reservation }) {
  return (
    <li>
      <Link to={"/books/" + reservation.bookid}>{reservation.title}</Link>
      <p>{reservation.author}</p>
      <button>Return book</button>
    </li>
  );
}
