const API = import.meta.env.VITE_API;
/*function to send all books to be rendered on UI
endpoints for request to be received then converted to
JSON*/
export async function getBooks() {
    try {
        const response = await fetch(API + "/books");
        const result = await response.json();
        return result;
    } catch (e) {
        console.error(e);
        return [];
    }
}
/* checking for user verification. POST method for new reservation,
along with selected book ID and send it to React. Errors to be shown
if requests do not succeed*/
export async function reserveBook(token, id) {
    if (!token) {
        throw Error("You must be signed in to reserve a book.");
    }

    const response = await fetch(API + "/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify({ bookId: id, })
    });
    const result = await response.json();

    if (!response.ok) {
        throw Error(result.message);
    }
    return result;
}
/* DELETE method is used for removing books that are to be
returned. */
export async function returnBook(token, id) {
    if (!token) {
        throw Error("You must be signed in to return a book.");
    }

    const response = await fetch(API + "/reservations/" + id, {
        method: "DELETE",
        headers: { Authorization: "Bearer " + token },
    });

    if (!response.ok) {
        const result = await response.json();
        throw Error(result.message);
    }
}
/* Function for receiving only one book. Selected book info
will be requested and sent back. Errors to handle requests, if
there is send back nothing. */
export async function getBook(id) {
    try {
        const response = await fetch(API + "/books/" + id);
        const result = await response.json();
        return result;
    } catch (e) {
        console.error(e);
        return null;
    }
}
/* Function to receive account reservations. User verification
and users data for reservation is requested. */
export async function getAccount(token) {
    const response = await fetch(API + "/reservations", {
        headers: {
            Authorization: "Bearer " + token,
        },
    });

    const result = await response.json();
    console.log(result);
    return result;
}