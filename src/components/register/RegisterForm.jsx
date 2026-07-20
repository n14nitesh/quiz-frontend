import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./RegisterForm.module.css";
import api from "../../services/api";

function RegisterForm() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 /* const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const response = await api.post(
        "/auth/register",
        formData
      );

      console.log(response.data);

      alert("Registration Successful");

      navigate("/login");

    } catch (error) {

      console.log(error);

      alert("Registration Failed");
    }
  };*/
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {

    const response = await api.post(
      "/auth/register",
      formData
    );

    console.log(response.data);

    alert("Registration Successful");

    navigate("/login");

  } catch (error) {

    console.log(error);

    if (
      error.response &&
      error.response.data.message ===
        "User already exists"
    ) {

      alert("Already Registered. Please Login");

      navigate("/login");

    } else {

      alert("Registration Failed");
    }
  }
};


  return (
    <div className={styles.container}>

      <form
        className={styles.form}
        onSubmit={handleSubmit}
      >

        <h2 className={styles.heading}>
          Register
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          className={styles.input}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          className={styles.input}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          className={styles.input}
        />

        <button
          type="submit"
          className={styles.button}
        >
          Register
        </button>

      </form>

    </div>
  );
}

export default RegisterForm;