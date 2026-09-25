import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Layout from "./components/Layout/Layout";

import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import Packages from "./pages/Packages";
import Agencies from "./pages/Agencies";
import Contact from "./pages/Contact";
import Favorites from "./pages/Favorites";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import Profile from "./pages/Profile";
import ComparePackages from "./pages/ComparePackages";
import PackageDetails from "./pages/PackageDetails";
import AgencyDetails from "./pages/AgencyDetails";

function App() {
  const location = useLocation();

  const [favorites, setFavorites] = useState([]);

  // Load favorites from MySQL
  useEffect(() => {
    loadFavorites();
  }, [location.pathname]);

  async function loadFavorites() {
    try {
      const savedUser = localStorage.getItem("user");

      if (!savedUser) {
        setFavorites([]);
        return;
      }

      const user = JSON.parse(savedUser);

      if (!user?.id) {
        setFavorites([]);
        return;
      }

      const response = await fetch(
        `http://localhost:5000/api/favorites/user/${user.id}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to load favorites."
        );
      }

      setFavorites(data.favorites || []);
    } catch (error) {
      console.error("Load favorites error:", error);
      setFavorites([]);
    }
  }

  async function toggleFavorite(destination) {
    try {
      const savedUser = localStorage.getItem("user");

      if (!savedUser) {
        alert("Please login to save your favorite destinations.");
        return;
      }

      const user = JSON.parse(savedUser);

      if (!user?.id) {
        alert("Please login again.");
        return;
      }

      const exists = favorites.some(
        (item) => item.id === destination.id
      );

      if (exists) {
        // Remove from MySQL
        const response = await fetch(
          `http://localhost:5000/api/favorites/${user.id}/${destination.id}`,
          {
            method: "DELETE",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to remove favorite."
          );
        }

        setFavorites((currentFavorites) =>
          currentFavorites.filter(
            (item) => item.id !== destination.id
          )
        );
      } else {
        // Add to MySQL
        const response = await fetch(
          "http://localhost:5000/api/favorites",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              user_id: user.id,
              destination_id: destination.id,
            }),
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to add favorite."
          );
        }

        setFavorites((currentFavorites) => [
          ...currentFavorites,
          destination,
        ]);
      }
    } catch (error) {
      console.error("Toggle favorite error:", error);

      alert(
        error.message ||
          "Unable to update favorite. Please try again."
      );
    }
  }

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route
          index
          element={
            <Home
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          }
        />

        <Route
          path="destinations"
          element={
            <Destinations
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          }
        />

        <Route path="packages" element={<Packages />} />

        <Route path="agencies" element={<Agencies />} />

        <Route path="contact" element={<Contact />} />

        <Route
          path="favorites"
          element={
            <Favorites
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          }
        />

        <Route path="booking" element={<Booking />} />

        <Route path="mybookings" element={<MyBookings />} />

        <Route path="profile" element={<Profile />} />

        <Route
          path="compare-packages"
          element={<ComparePackages />}
        />

        <Route
          path="package-details"
          element={<PackageDetails />}
        />

        <Route
          path="agency-details"
          element={<AgencyDetails />}
        />
      </Route>

      <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<Signup />} />

      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />
    </Routes>
  );
}

export default App;