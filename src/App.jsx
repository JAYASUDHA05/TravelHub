import { useState } from "react";
import { Routes, Route } from "react-router-dom";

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

function getStoredFavorites() {
  try {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  } catch {
    return [];
  }
}

function App() {
  const [favorites, setFavorites] = useState(getStoredFavorites);

  function toggleFavorite(destination) {
    setFavorites((currentFavorites) => {
      const exists = currentFavorites.some(
        (item) => item.id === destination.id
      );

      const updatedFavorites = exists
        ? currentFavorites.filter((item) => item.id !== destination.id)
        : [...currentFavorites, destination];

      localStorage.setItem(
        "favorites",
        JSON.stringify(updatedFavorites)
      );

      return updatedFavorites;
    });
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
        <Route path="compare-packages" element={<ComparePackages />} />
        <Route path="package-details" element={<PackageDetails />} />
        <Route path="agency-details" element={<AgencyDetails />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
    </Routes>
  );
}

export default App;
