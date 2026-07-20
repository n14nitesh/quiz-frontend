import { Link, useNavigate } from "react-router-dom";
import styles from "./navbar.module.css";

function Navbar() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const handleLogout = () => {

    localStorage.removeItem("token");

    navigate("/login");
  };

  const navLinks = [
  {
    label: "Home",
    path: "/",
    arrow: " →",
  },
  {
    label: "Quizzes",
    path: "/quiz",
  },
  {
    label: "About",
    path: "/about",
  },
  {
    label: "Contact",
    path: "/contact",
  },
];

  return (

    <nav className={styles.navbar}>
      <div className={styles.links}>

        {
  navLinks.map((item) => (
    <Link key={item.path} to={item.path}>
      {item.label}{item.arrow}
    </Link>
  ))
}

        {!token ? (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className={styles.logoutBtn}
          >
            Logout
          </button>
        )}

      </div>

    </nav>
  );
}

export default Navbar;