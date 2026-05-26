const BASE_URL = "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api";

// Store the main API link so we don't have to type it every time
function getToken() {
  return localStorage.getItem("token");
}

// Check local storage for a token (this is how we know if someone is logged in)
function authHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${getToken()}`,
  };
}

// Build the headers we need when making requests that require login

export async function registerUser({ firstname, lastname, email, password }) {
  // Create a new account, send user info in the body
  const res = await fetch(`${BASE_URL}/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ firstname, lastname, email, password }),
  });
  return res.json();
}

export async function loginUser({ email, password }) {
  // Log in, response will contain the token
  const res = await fetch(`${BASE_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return res.json();
}

export async function getMe() {
  // Get the currently logged in user, auth required
  const res = await fetch(`${BASE_URL}/users/me`, {
    headers: authHeaders(),
  });
  return res.json();
}

export async function getAllBooks() {
  // Get every book, no auth needed
  const res = await fetch(`${BASE_URL}/books`);
  return res.json();
}

export async function getBookById(id) {
  // Get one book by its id, no auth needed
  const res = await fetch(`${BASE_URL}/books/${id}`);
  return res.json();
}

export async function getReservations() {
  // Get reservations for the logged in user, auth required
  const res = await fetch(`${BASE_URL}/reservations`, {
    headers: authHeaders(),
  });
  return res.json();
}

export async function reserveBook(bookId) {
  // Check out a book, send bookId in the body, auth required
  const res = await fetch(`${BASE_URL}/reservations`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ bookId }),
  });
  return res.json();
}

export async function returnBook(reservationId) {
  // Delete the reservation, auth required
  const res = await fetch(`${BASE_URL}/reservations/${reservationId}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  // 204 means success but no body is returned, so handle it manually
  if (res.status === 204) return { success: true };
  return res.json();
}
