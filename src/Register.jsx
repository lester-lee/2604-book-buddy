import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "./AuthContext";
export default function Register() {
  // Grab the registerUser function from AuthContext
  const { registerUser } = useAuth();
  // Set up navigate so we can send the user to their account after registering
  const goToPage = useNavigate();
  // error starts empty, if something goes wrong we store the message here
  const [error, setError] = useState(null);
  // This runs when the user hits the Register button
  async function submitForm(formData) {
    setError(null);
    try {
      // Grab everything the user typed and send it to AuthContext
      await registerUser({
        firstname: formData.get("firstname"),
        lastname: formData.get("lastname"),
        email: formData.get("email"),
        password: formData.get("password"),
      });
      // It worked! send them to their account page
      goToPage("/account");
    } catch (err) {
      // Something went wrong, show the error on screen
      setError(err.message);
    }
  }
  return (
    <section>
      <h1>Register</h1>
      // When submitted, run our submitForm function
      <form action={submitForm}>
        <label>
          First Name <input type="text" name="firstname" required />
        </label>
        <label>
          Last Name <input type="text" name="lastname" required />
        </label>
        <label>
          Email <input type="email" name="email" required />
        </label>
        <label>
          Password <input type="password" name="password" required />
        </label>
        <button>Register</button>
        // Only show this if there is an error
        {error && <p role="alert">{error}</p>}
      </form>
      <Link to="/login">Already have an account? Log in here.</Link>
    </section>
  );
}
