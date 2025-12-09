import React, { useEffect, useState } from "react";
import { onAuthStateChanged, signOut, updateProfile } from "firebase/auth";
import { auth } from "../firebase/firebase.int";
import { useNavigate } from "react-router-dom";
import Navigation from "../Navigation/Navigation";
import Footer from "../../Footer/Footer";
import { User, Mail, Phone, MapPin, Camera, Save, LogOut, X } from 'lucide-react'; // Importing Lucide icons

const EditProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Editable form fields
  const [name, setName] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        navigate("/login");
        return;
      }

      setUser(currentUser);
      setName(currentUser.displayName || "");
      setPhotoURL(currentUser.photoURL || "");
      setPhoneNumber(currentUser.phoneNumber || "");
    });

    return () => unsub();
  }, [navigate]);

  // SAVE PROFILE
  const saveProfile = async () => {
    try {
      await updateProfile(auth.currentUser, {
        displayName: name,
        photoURL: photoURL,
      });

      alert("Profile Updated Successfully!");
    } catch (error) {
      console.error(error);
      alert("Error updating profile");
    }
  };

  // LOGOUT FUNCTION
  const logout = () => {
    signOut(auth).then(() => navigate("/login"));
  };

  // Loading State
  if (!user)
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-12 w-12 bg-slate-200 rounded-full mb-4"></div>
          <div className="h-4 w-32 bg-slate-200 rounded"></div>
        </div>
      </div>
    );

  return (
    <>
      <Navigation />

      <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 flex justify-center items-start font-sans text-slate-900">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden animate-fadeIn">
          {/* --- Header --- */}
          <div className="bg-white border-b border-slate-100 px-8 py-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-1">
              Edit Personal Details
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Update your photo and personal details here.
            </p>
          </div>

          <div className="p-8 space-y-8">
            {/* --- Avatar Section --- */}
            <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-slate-100">
              <div className="shrink-0 relative">
                {photoURL ? (
                  <img
                    src={photoURL}
                    alt="Preview"
                    className="h-28 w-28 object-cover rounded-full border-4 border-emerald-100 shadow-sm"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/150?text=Err";
                    }} // Fallback if link is broken
                  />
                ) : (
                  <div className="h-28 w-28 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-4xl font-bold border-4 border-emerald-100">
                    {name ? name.charAt(0).toUpperCase() : "U"}
                  </div>
                )}
                <div className="absolute bottom-0 right-0 bg-emerald-600 text-white rounded-full p-2 shadow-md">
                  <Camera className="w-4 h-4" />
                </div>
              </div>

              <div className="w-full">
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Profile Photo URL
                </label>
                <div className="relative">
                  <input
                    type="text"
                    className="w-full pl-3 pr-3 py-2 border border-slate-300 rounded-lg text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                    placeholder="https://example.com/my-photo.jpg"
                    value={photoURL}
                    onChange={(e) => setPhotoURL(e.target.value)}
                  />
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Paste a direct image link to update your avatar.
                </p>
              </div>
            </div>

            {/* --- Form Fields --- */}
            <div className="grid grid-cols-1 gap-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="text"
                    className="w-full px-4 pl-10 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              {/* Email (Read Only) */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Email Address{" "}
                  <span className="text-slate-400 font-normal">
                    (Read-only)
                  </span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="email"
                    className="w-full px-4 pl-10 py-2 bg-slate-100 border border-slate-200 rounded-lg text-slate-500 cursor-not-allowed focus:outline-none"
                    value={user.email}
                    readOnly
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="text"
                    className="w-full px-4 pl-10 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                    value={phoneNumber}
                    placeholder="+1 (555) 000-0000"
                    onChange={(e) => setPhoneNumber(e.target.value)}
                  />
                </div>
              </div>

              {/* Address (UI Only per original code) */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Address
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="text"
                    className="w-full px-4 pl-10 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                    placeholder="Enter your address"
                  />
                </div>
              </div>
            </div>

            {/* --- Actions Footer --- */}
            <div className="pt-6 flex flex-col-reverse sm:flex-row sm:justify-between gap-4 border-t border-slate-100 mt-2">
              {/* Logout - Visual separation */}
              <button
                onClick={logout}
                className="inline-flex items-center justify-center text-sm text-red-500 hover:text-red-700 font-medium px-4 py-2 transition text-center sm:text-left"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign out of account
              </button>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => navigate("/dashboard")}
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition shadow-sm"
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </button>

                <button
                  onClick={saveProfile}
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 focus:ring-4 focus:ring-emerald-100 transition shadow-sm"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default EditProfile;