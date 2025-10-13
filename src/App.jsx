import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import ExpensesPage from "./pages/ExpensesPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const MainAppRoutes = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="page flex items-center justify-center min-h-screen">
        <p className="muted">Loading application...</p>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        path="/"
        element={
          isAuthenticated ? (
            <Navigate to="/expenses" replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="/expenses"
        element={
          isAuthenticated ? <ExpensesPage /> : <Navigate to="/login" replace />
        }
      />

      <Route
        path="*"
        element={
          <div className="page flex items-center justify-center min-h-screen">
            <p className="muted">404 - Page Not Found</p>
          </div>
        }
      />
    </Routes>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="flex flex-col min-h-screen">
          {" "}
          <Navbar />
          <div className="flex-grow">
            {" "}
            <MainAppRoutes />
          </div>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
