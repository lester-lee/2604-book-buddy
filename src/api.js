// Pull in the API URL from the .env file
const API = import.meta.env.VITE_API;
// Go get the full list of books and return it
export async function loadAllBooks() {
  const response = await fetch(`${API}/books`);
  const data = await response.json();
  return data;
}
// Go get one specific book using its id and return it
export async function loadOneBook(id) {
  const response = await fetch(`${API}/books/${id}`);
  const data = await response.json();
  return data;
}
// Go get the logged in user's info including their reservations
// We send the token so the API knows who is asking
export async function loadUserInfo(token) {
  const response = await fetch(`${API}/users/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  return data;
}
// Tell the API to reserve a book for this user
export async function reserveBook(token, bookId) {
  const response = await fetch(`${API}/reservations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // Send token to prove the user is logged in
      Authorization: `Bearer ${token}`,
    },
    // Send the book's id so the API knows which book to reserve
    body: JSON.stringify({ bookId }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
}
// Tell the API to delete the reservation — this is how we return a book
export async function returnBook(token, reservationId) {
  const response = await fetch(`${API}/reservations/${reservationId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.message);
  }
}
