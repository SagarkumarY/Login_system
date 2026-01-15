import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";

const quotes = [
  "Whatever you lose, you’ll find it again. – Monkey D. Luffy",
  "Push through the pain. Giving up hurts more. – Vegeta",
  "If you don’t take risks, you can’t create a future. – Monkey D. Luffy",
  "Whatever you decide to do, make sure it makes you happy. – Naruto",
  "No matter how deep the night, it always turns to day. – Brook",
];

const Profile = () => {
  const navigate = useNavigate();

  // ✅ Random value created ONCE
  const quoteRef = useRef(
    quotes[Math.floor(Math.random() * quotes.length)]
  );

  const logout = async () => {
    await api.post("/users/logout");
    navigate("/login");
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/1200x/f3/6f/21/f36f21eabcbe81009e952f5265debd82.jpg')",
      }}
    >
      <div className="bg-black bg-opacity-60 p-8 rounded-xl text-center max-w-lg">
        <h1 className="text-3xl font-bold text-white mb-4">
          Welcome to Your Profile
        </h1>

        <p className="text-gray-200 italic mb-6">
          “{quoteRef.current}”
        </p>

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
