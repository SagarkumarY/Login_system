import { Navigate } from "react-router-dom";
import api from "../api/axios";
import { useEffect, useState } from "react";

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    api.get("/users/login").then((res) => {
      setLoggedIn(res.data.loggedIn);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Loading...</p>;

  return loggedIn ? <Navigate to="/profile" /> : <Navigate to="/login" />;
};

export default Home;
