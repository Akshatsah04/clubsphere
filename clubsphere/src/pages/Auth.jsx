// File: src/pages/Auth.jsx
import { useState } from "react";
import Login from "../components/Login";
import { Signup } from "../components/Signup";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 transition-all animate-fadeIn">
        {isLogin ? (
          <Login switchMode={() => setIsLogin(false)} />
        ) : (
          <Signup switchMode={() => setIsLogin(true)} />
        )}
      </div>
    </div>
  );
}