import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashboardPage from "./pages/DashboardPage";
import UpgradePage from "./pages/UpgradePage";

function PrivateRoute({ children }) {
  const { token, loading } = useAuth();
  if (loading) return <div className="text-center mt-10">Loading...</div>;
  return token ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <DashboardPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/upgrade"
            element={
              <PrivateRoute>
                <UpgradePage />
              </PrivateRoute>
            }
          />

          {/* Redirect root */}
          <Route path="/" element={<Navigate to="/dashboard" />} />

          {/* Catch-all 404 */}
          <Route
            path="*"
            element={<h1 className="text-center mt-10 text-red-500">404 Not Found</h1>}
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
