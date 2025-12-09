import React, { useState, useEffect } from "react";
import Navigation from "../Navigation/Navigation";
import { db, auth } from "../firebase/firebase.int";
import {
  collection,
  getDocs,
  query,
  orderBy,
  doc,
  updateDoc,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import Footer from "../../Footer/Footer";
import { Package, User, Phone, Mail, MapPin, Clock, DollarSign, Loader2 } from 'lucide-react'; // Importing Lucide icons

const AdminOrders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // --- ADMIN EMAIL ---
  const ADMIN_EMAIL = "rakibmohammad2002@gmail.com";

  const STATUS_OPTIONS = ["Pending", "Processing", "Delivered", "Cancelled"];

  // Check admin login
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && user.email === ADMIN_EMAIL) {
        fetchOrders();
      } else {
        alert("Access Denied: You are not an Admin.");
        navigate("/dashboard");
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  // Fetch Orders
  const fetchOrders = async () => {
    try {
      const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);

      const ordersList = querySnapshot.docs.map((docItem) => {
        const data = docItem.data();
        const date = data.createdAt?.toDate
          ? data.createdAt.toDate()
          : new Date();

        const items = data.items || [
          {
            name: data.productTitle || "Unknown",
            qty: 1,
            price: Number(data.price) || 0,
            image: data.productImage || "",
            productId: data.productId || "",
            productTitle: data.productTitle || "",
            productImage: data.productImage || "",
          },
        ];

        return {
          docId: docItem.id,
          id: data.orderId,
          customerName: data.customerName,
          email: data.email,
          phone: data.phone,
          date,
          status: data.status || "Pending",
          address: data.address,
          address_url: data.address_url,
          total: Number(data.price) || 0,
          items,
        };
      });

      setOrders(ordersList);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching orders:", err);
      setError("Failed to load orders. Check console for permissions error.");
      setLoading(false);
    }
  };

  // Update Order Status
  const handleStatusChange = async (orderDocId, newStatus) => {
    setUpdatingId(orderDocId);

    try {
      const orderRef = doc(db, "orders", orderDocId);

      await updateDoc(orderRef, {
        status: newStatus,
      });

      setOrders((prev) =>
        prev.map((order) =>
          order.docId === orderDocId ? { ...order, status: newStatus } : order
        )
      );
    } catch (err) {
      console.error("Error updating status:", err);
      alert("Failed to update status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700 border-green-200";
      case "Processing":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "Cancelled":
        return "bg-red-100 text-red-700 border-red-200";
      case "Pending":
        return "bg-amber-100 text-amber-700 border-amber-200";
      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  // LOADING UI
  if (loading) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-500">Verifying Admin Access...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // ERROR UI
  if (error) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <p className="text-red-500 font-bold">{error}</p>
        </div>
        <Footer />
      </>
    );
  }

  // MAIN UI
  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-slate-50 p-6 sm:p-10 font-sans text-slate-900">
        <div className="max-w-6xl mx-auto mb-8 flex flex-col sm:flex-row justify-between items-center animate-fadeIn">
          <div>
            <h1 className="text-4xl font-bold text-slate-800 mb-1">
              Admin Dashboard
            </h1>
            <p className="text-slate-500 text-lg">Welcome back, Admin.</p>
          </div>
          <div className="bg-emerald-600 text-white px-5 py-2 rounded-lg font-bold text-lg mt-4 sm:mt-0">
            {orders.length} Orders
          </div>
        </div>

        <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {orders.map((order, index) => (
            <div
              key={order.docId}
              className={`bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col animate-slideInUp`}
              style={{ animationDelay: `${100 + index * 100}ms` }}
            >
              {/* Header */}
              <div className="p-5 border-b border-slate-100 flex justify-between items-start bg-slate-50/50">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">
                    Order ID
                  </p>
                  <p className="text-sm font-mono font-semibold text-slate-700">
                    {order.id}
                  </p>
                </div>

                {/* Status Selector */}
                <div className="relative">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order.docId, e.target.value)
                    }
                    disabled={updatingId === order.docId}
                    className={`appearance-none px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer transition-colors ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>

                  {updatingId === order.docId && (
                    <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-70 rounded-full">
                      <Loader2 className="w-4 h-4 text-emerald-500 animate-spin" />
                    </div>
                  )}
                </div>
              </div>

              {/* Product Image & Title */}
              <div className="p-5 border-b border-slate-100 flex items-center gap-4">
                <img
                  src={order.items[0]?.image}
                  alt={order.items[0]?.productTitle}
                  className="w-16 h-16 object-contain rounded-lg border border-slate-200 p-1 bg-white"
                />
                <p className="font-semibold text-slate-800">
                  {order.items[0]?.productTitle || "Product Not Found"}
                </p>
              </div>

              {/* Customer Section */}
              <div className="p-5 space-y-4 bg-white">
                <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                  <User className="w-5 h-5 text-emerald-500" />
                  Customer Information
                </h3>

                <div className="space-y-2 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-emerald-500" />
                    <span className="font-medium">
                      {order.customerName || "Unknown User"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-emerald-500" />
                    <span className="font-medium">
                      {order.phone || "No phone provided"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-emerald-500" />
                    <span>{order.email || "No email"}</span>
                  </div>
                </div>

                {/* Address Section */}
                <div className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-emerald-500 mt-1" />
                    <span>{order.address || "No address provided"}</span>
                  </div>
                  {order.address_url &&
                  order.address_url.startsWith("http") ? (
                    <a
                      href={order.address_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-600 underline font-medium hover:text-emerald-800 transition text-xs ml-6"
                    >
                      View on Map
                    </a>
                  ) : (
                    <span className="text-xs ml-6">
                      {order.address_url || "No map link provided"}
                    </span>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="mt-auto bg-slate-50 p-5 border-t border-slate-100 flex justify-between items-center">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Clock className="w-3 h-3" />
                  {new Date(order.date).toLocaleDateString()}
                </div>

                <div className="flex items-center gap-1 text-lg font-bold text-slate-800">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  {order.total.toFixed(2)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AdminOrders;