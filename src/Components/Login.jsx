import React from "react";
import {
  GithubAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase.init";
import { useState } from "react";

const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

const Login = () => {
  const [user, setUser] = useState(null);

  const handleLoginButton = () => {
    signInWithPopup(auth, googleProvider)
      .then((result) => setUser(result.user))
      .catch((error) => console.log(error));
  };

  const handleSignOut = () => {
    signOut(auth).then(()=> setUser(null));
  };

  const handleLoginGithub = () => {
    signInWithPopup(auth, githubProvider)
      .then((result) => setUser(result.user))
      .catch((error) => console.log(error));
  };

  return (
    <div className="text-center space-y-10">
      <h1>This is Login Page</h1>
      <h3>userName : {user?.displayName}</h3>
      <button onClick={handleLoginButton}>Login with Google</button>
      <button onClick={handleSignOut}>Sign Out</button>
      <button onClick={handleLoginGithub}>Login with Github</button>
    </div>
  );
};

export default Login;
