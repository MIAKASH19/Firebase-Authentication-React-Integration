import {
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase.init";
import { useRef, useState } from "react";
import { FaEye } from "react-icons/fa";
import { LuEyeClosed } from "react-icons/lu";
import { Link } from "react-router";

const Login2 = () => {
  const emailRef = useRef();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    console.log("Form Submitted", email, password);

    // reset Status: success or error
    setError("");

    signInWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log("user Created", result);
        if (!result.user.emailVerified) {
          alert("Please verified your email address");
        }
      })
      .catch((error) => setError(error.message));
  };

  const handleForgotPassword = () => {
    const email = emailRef.current.value;
    console.log(email);
    sendPasswordResetEmail(auth, email)
      .then(() => {
        alert("please check your Email");
      })
      .catch((error) => {
        setError(error.message);
      });
  };

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <h1 className="text-5xl font-bold">Login now!</h1>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <fieldset className="fieldset">
                {/* Email  */}
                <label className="label">Email</label>
                <input
                  ref={emailRef}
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
                </div>
                {/* Forgot Password */}
                <div>
                  <a onClick={handleForgotPassword} className="link link-hover">
                    Forgot password?
                  </a>
                </div>
                <button className="btn btn-neutral mt-4">Login</button>
                {error && <p className="text-red-600">{error}</p>}
              </fieldset>
            </form>
            <p>
              Don't have an account? Please{" "}
              <Link className="text-blue-400 underline" to="/register">
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login2;
