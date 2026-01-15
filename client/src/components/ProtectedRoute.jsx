import { useEffect, useState } from "react";
import api from "../api/axios";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const [auth, setAuth] = useState(null);

  useEffect(() => {
    api.get("/users/login").then((res) => {
      setAuth(res.data.loggedIn);
    });
  }, []);

  if (auth === null) return <p>Loading...</p>;

  return auth ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
