import { useState } from "react";
import {useNavigate } from "react-router-dom";
import styles from "./loginForm.module.css";
import api from "../../services/api";

function LoginForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();

  //   console.log(formData);
  // };


  const handleSubmit = async (e) => {
  e.preventDefault();

  try {

    const response = await api.post(
      "/auth/login",
      formData
    );

    console.log(response.data);

    localStorage.setItem(
      "token",
      response.data.token
    );

    alert("Login Successful");
    console.log("Success full login");
    navigate("/");

  } catch (error) {

    console.log(error);

    alert("Login Failed");
  }
};

  return (
    <div className={styles.container}>
      
      <form className={styles.form} onSubmit={handleSubmit}>

        <h2 className={styles.heading}>Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          className={styles.input}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          className={styles.input}
          required
        />

        <button type="submit" className={styles.button}>
          Login
        </button>

      </form>

    </div>
  );
}

export default LoginForm;