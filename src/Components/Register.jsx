import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import { auth } from "../firebase.init";
import { useState } from "react";
import { FaEye } from "react-icons/fa";
import { LuEyeClosed } from "react-icons/lu";
import { Link } from "react-router";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photourl = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const terms = e.target.terms.checked
    console.log("Form Submitted", email, password);

    // reset Status: success or error
    setError("");
    setSuccess(false);

    const passwordPattern =
      /^(?=.*\d)[A-Za-z\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]{6,32}$/;

    if (!passwordPattern.test(password)) {
      setError("Password must be atleast 6 characters and one Number");
      return;
    }

    if (!terms) {
        setError("You do not agree with our terms.")
        return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log("user Created", result.user);
        setSuccess(true);
        e.target.reset();

        const profile = {
          displayName: name,
          photoURL: photourl,
        };

        updateProfile(result.user, profile)
          .then(() => {})
          .catch();

        sendEmailVerification(result.user).then(() =>
          alert("Please Verify Your Email")
        );
      })
      .catch((error) => setError(error.message));
  };

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <h1 className="text-5xl font-bold">Create Your Account!</h1>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <fieldset className="fieldset">
                {/* Name  */}
                <label className="label">Name</label>
                <input
                  type="text"
                  name="name"
                  className="input"
                  placeholder="Name"
                />
                {/* Photo Url  */}
                <label className="label">Photo Url</label>
                <input
                  type="text"
                  name="photo"
                  className="input"
                  placeholder="Photo URL"
                />
                {/* Email  */}
                <label className="label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="input"
                  placeholder="Email"
                />
                {/* Password */}
                <div className="relative">
                  <label className="label">Password</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="input"
                    name="password"
                    placeholder="Password"
                  />
                  <span
                    onClick={handleTogglePassword}
                    className="absolute top-6 right-5 bg-zinc-900 p-3 py-2 rounded-lg"
                  >
                    {showPassword ? <LuEyeClosed /> : <FaEye />}
                  </span>
                  <div className="mt-3">
                    <label class="label">
                      <input type="checkbox" name="terms" class="checkbox" />
                      Accept Our Terms and Conditions
                    </label>
                  </div>
                </div>
                <button className="btn btn-neutral mt-4">Register</button>

                {success && (
                  <p className="text-green-600">Your account has Created.</p>
                )}
                {error && <p className="text-red-600">{error}</p>}
              </fieldset>
            </form>
            <p>
              Already have an account? Please{" "}
              <Link className="text-blue-400 underline" to="/login2">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
