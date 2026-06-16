const API = import.meta.env.VITE_API;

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

export async function reserveBook(token, id) {
    if (!token) {
        throw Error("You must be signed in to reserve a book.");
    }
    console.log("Sending reservation for book:", id);;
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