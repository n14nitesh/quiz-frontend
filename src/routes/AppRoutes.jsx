

import { Routes, Route } from "react-router-dom";

//import Home from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import Register from "../pages/Register";

import ProtectedRoute from "./ProtectedRoute";
import HomePage from "../pages/HomePage";
import QuizPage from "../pages/QuizPage";

function AppRoutes() {

  return (
    <Routes>

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        }
      />
      <Route path="/quiz" element={<QuizPage />}/>
     <Route path="/quiz/:categoryId" element={<QuizPage />} />

      <Route
        path="/login"
        element={<LoginPage />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

    </Routes>
  );
}

export default AppRoutes;