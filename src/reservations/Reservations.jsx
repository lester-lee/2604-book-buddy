import { Link } from "react-router";
import "../css/Reservations.css";

export default function Reservations({ reservations, tryReturn }) {
  return (
    <section>
      <ul id="reservations">
        {reservations.map((reservation) => (
          <ReservationListItem
            key={reservation.id}
            reservation={reservation}
            tryReturn={tryReturn}
          />
        ))}
      </ul>
    </section>
  );
}

function ReservationListItem({ reservation, tryReturn }) {
  return (
    <li>
      <Link to={"/books/" + reservation.bookid}>{reservation.title}</Link>
      <p>{reservation.author}</p>
      <button onClick={() => tryReturn(reservation.id)}>Return book</button>
    </li>
  );
}
