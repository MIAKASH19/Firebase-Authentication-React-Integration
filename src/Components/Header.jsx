import { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../Contexts/AuthContext";

const Header = () => {
  const { user, signOutUsers } = useContext(AuthContext);
  const navigate = useNavigate()

  const handleSignOut = () => {
    signOutUsers()
      .then(() => {})
      .catch();
      console.log("user Sign Out")
  };

  return (
    <div className="flex items-center justify-between px-10 py-3">
      <div>Firebase</div>
      <div className="flex items-center gap-5 justify-center p-3">
        <NavLink
          className={({ isActive }) =>
            isActive ? "border-b-red-500 border-b-2" : "border-none"
          }
          to="/"
        >
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "border-b-red-500 border-b-2" : "border-none"
          }
          to="/sign-in"
        >
          SignIn
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "border-b-red-500 border-b-2" : "border-none"
          }
          to="/login3"
        >
          Login
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "border-b-red-500 border-b-2" : "border-none"
          }
          to="/about"
        >
          About
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "border-b-red-500 border-b-2" : "border-none"
          }
          to="/dashboard"
        >
          Dashboard
        </NavLink>
        {user && (
          <NavLink
            className={({ isActive }) =>
              isActive ? "border-b-red-500 border-b-2" : "border-none"
            }
            to="/orders"
          >
            orders
          </NavLink>
        )}
      </div>
      <div>
        {user ? (
          <button onClick={handleSignOut}>Sign Out</button>
        ) : (
          <button onClick={()=> navigate("/login3")}>Login</button>
        )}
      </div>
    </div>
  );
};

export default Header;
