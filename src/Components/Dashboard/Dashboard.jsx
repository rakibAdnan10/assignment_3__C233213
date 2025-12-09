import React, { useState, useEffect } from "react";
import { auth, db } from "../firebase/firebase.int";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, query, where, onSnapshot, doc, updateDoc } from "firebase/firestore";
import { useNavigate, Link } from "react-router-dom";
import Navigation from "../Navigation/Navigation";
import Footer from "../../Footer/Footer";
import { User, LogOut, ShoppingBag, Settings, XCircle } from 'lucide-react'; // Importing Lucide icons

const Dashboard = () => {
  const ADMIN_EMAIL = "rakibmohammad2002@gmail.com";
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. CHECK LOGIN STATUS
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        navigate("/login");
      } else {
        setUser(currentUser);
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const cancelOrder = async (orderId) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) {
      return;
    }
    try {
      const orderRef = doc(db, "orders", orderId);
      await updateDoc(orderRef, {
        status: "Cancelled",
        canceledAt: new Date(),
      });
      alert("Order canceled successfully.");
    } catch (error) {
      console.error("Cancel error:", error);
      alert("Failed to cancel order. Try again.");
    }
  };

  // 2. FETCH ORDERS FOR THIS USER (SAFE QUERY)
  useEffect(() => {
    if (!user) return;

    const ordersRef = collection(db, "orders");
    const q = query(ordersRef, where("uid", "==", user.uid));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersList = snapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .sort((a, b) => {
          const timeA = a.createdAt?.seconds || 0;
          const timeB = b.createdAt?.seconds || 0;
          return timeB - timeA; // newest first
        });

      setOrders(ordersList);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  // 3. LOGOUT FUNCTION
  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  if (loading) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-500">Loading dashboard...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navigation />

      <div className="max-w-5xl mx-auto px-5 py-10 font-sans text-slate-900">
        {/* User Profile Section */}
        <div className="bg-white p-8 rounded-2xl shadow-lg mb-8 border border-slate-100 animate-fadeIn">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="shrink-0">
              {user?.photoURL ? (
                <img
                  src={user.photoURL}
                  alt="User Avatar"
                  className="w-24 h-24 rounded-full border-4 border-emerald-100 object-cover shadow-sm"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-4xl border-4 border-emerald-100">
                  {user?.displayName?.charAt(0).toUpperCase() || "U"}
                </div>
              )}
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-3xl font-bold text-slate-900 mb-1">
                Welcome, {user?.displayName || "User"} 👋
              </h2>
              <p className="text-slate-600 text-lg">{user?.email}</p>
              <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-3">
                <Link
                  to="/editprofile"
                  className="inline-flex items-center px-5 py-2 bg-emerald-600 text-white text-sm rounded-lg hover:bg-emerald-700 transition-colors shadow-md"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Edit Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center px-5 py-2 bg-red-500 hover:bg-red-600 text-white text-sm rounded-lg transition-colors shadow-md"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </button>
                {user?.email === ADMIN_EMAIL && (
                  <button
                    onClick={() => navigate("/admin/orders")}
                    className="inline-flex items-center px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors shadow-md"
                  >
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    Admin Panel
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Order List Section */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 animate-slideInUp delay-200">
          <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-emerald-600" />
            Your Orders ({orders.length})
          </h3>

          {orders.length === 0 ? (
            <p className="text-slate-500 text-center py-8">
              You haven't placed any orders yet.{" "}
              <Link to="/products" className="text-emerald-600 hover:underline">
                Start shopping!
              </Link>
            </p>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between shadow-sm bg-slate-50 hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-4 mb-4 sm:mb-0">
                    <img
                      src={order.productImage}
                      alt={order.productTitle}
                      className="w-20 h-20 object-contain rounded-lg border border-slate-200 p-1 bg-white"
                    />

                    <div>
                      <h4 className="font-semibold text-slate-900 text-lg">
                        {order.productTitle}
                      </h4>
                      <p className="text-sm text-slate-600">
                        Order ID:{" "}
                        <span className="font-medium">{order.orderId}</span>
                      </p>
                      <p className="text-sm text-slate-600">
                        Placed On:{" "}
                        <span className="font-medium">
                          {order.createdAt
                            ? new Date(
                                order.createdAt.seconds * 1000
                              ).toLocaleDateString()
                            : "N/A"}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="text-left sm:text-right w-full sm:w-auto">
                    <p className="text-xl font-bold text-emerald-600 mb-2">
                      ${order.price}
                    </p>
                    <p
                      className={`text-sm font-semibold px-3 py-1 rounded-full inline-block ${
                        order.status === "Pending"
                          ? "bg-amber-100 text-amber-700"
                          : order.status === "Cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {order.status}
                    </p>

                    {/* CANCEL BUTTON (Only show if Pending) */}
                    {order.status === "Pending" && (
                      <button
                        onClick={() => cancelOrder(order.id)}
                        className="mt-3 ml-0 sm:ml-4 inline-flex items-center bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1.5 rounded-lg shadow transition-colors"
                      >
                        <XCircle className="w-4 h-4 mr-1" />
                        Cancel Order
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-10 text-center animate-slideInUp delay-300">
          <Link
            to="/products"
            className="inline-flex items-center text-emerald-600 font-semibold hover:underline text-lg"
          >
            ← Continue Shopping
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Dashboard;