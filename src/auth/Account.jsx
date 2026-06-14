import { useState, useEffect } from "react";
import { Link } from "react-router";
import { useAuth } from "./AuthContext";

import Reservations from "../reservations/Reservations";

export default function Account() {
  const { token, getAccount } = useAuth();
  const [account, setAccount] = useState();

  useEffect(() => {
    const syncAccount = async () => {
      const data = await getAccount(token);
      setAccount(data);
    };
    syncAccount();
  }, [token, getAccount]);

  if (!account) return <p>Log in to view your account</p>;

  return (
    <>
      <h1>Account</h1>
      <p>
        User: {account.firstname} {account.lastname}
      </p>
      <p>Email: {account.email}</p>
      <h2>Your reservations</h2>
      {account.reservations?.length ? (
        <Reservations reservations={account.reservations} />
      ) : (
        <>
          <p>You have not reserved any books yet.</p>
          <Link to="/books">Browse our catalog!</Link>
        </>
      )}
    </>
  );
}
