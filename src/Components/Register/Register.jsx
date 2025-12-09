import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";
import { auth } from "../firebase/firebase.int";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import Navigation from "../Navigation/Navigation";
import Footer from "../../Footer/Footer";
import { Mail, Lock, UserPlus } from 'lucide-react'; // Importing Lucide icons

const Register = () => {
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    createUserWithEmailAndPassword(auth, email, password)
      .then(async (result) => {
        await sendEmailVerification(result.user);
        alert("Verification email sent! Please verify before logging in.");
        navigate("/login");
      })
      .catch((err) => setError(err.message));
  };

  return (
    <>
      <Navigation />

      <div className="min-h-screen bg-slate-50 flex justify-center items-center px-4 font-sans text-gray-900">
        <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8 border border-slate-100 animate-fadeIn">
          <h2 className="text-3xl font-bold text-center mb-8 text-slate-900 animate-slideInUp delay-100">
            Create Your shoshopr Account
          </h2>

          {error && <p className="text-red-500 text-center mb-4 text-sm">{error}</p>}

          <form onSubmit={handleRegister} className="space-y-5">
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                className="w-full p-3 pl-10 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition-all"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="password"
                name="password"
                placeholder="Password (min 6 chars)"
                required
                className="w-full p-3 pl-10 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all shadow-md"
            >
              Create Account
            </button>
          </form>

          <p className="text-center text-sm mt-6 text-slate-600">
            Already have an account?{" "}
            <Link to="/login" className="text-indigo-600 hover:text-indigo-800 font-medium">
              Login
            </Link>
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Register;