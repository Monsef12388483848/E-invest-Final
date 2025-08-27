import { useState, useEffect } from "react";
import {BrowserRouter,Routes,Route,useLocation,Navigate,} from "react-router-dom";
import Login from "./pages/Auth/Login/Login";
import Register from "./pages/Auth/Register/Register";
import Profile from "./pages/Profile/Profile";
import AddBalance from "./pages/AddBalance/AddBalance";
import Transfers from "./pages/Transfers/Transfers";
import PortfolioPage from "./pages/Portfolio/PortfolioPage";
import MainPage from "./pages/MainPage";
import PageLoader from "./components/common/PageLoader/PageLoader";
import Error404 from "./pages/Error/Error404";
import ProtectedRoute from "./components/common/ProtectedRoute";
import "./index.css";

const isAuthenticated = () => {
  return localStorage.getItem("token") !== null;
};

function AppContent() {
  const [isLoading, setIsLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [location]);

  return (
    <div className="App">
      <PageLoader isLoading={isLoading} />
      <Routes>
        <Route
          path="/"
          element={
            isAuthenticated() ? (
              <Navigate to="/mainpage" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/mainpage"
          element={
            <ProtectedRoute>
              <MainPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/portfolio"
          element={
            <ProtectedRoute>
              <PortfolioPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/balance"
          element={
            <ProtectedRoute>
              <AddBalance />
            </ProtectedRoute>
          }
        />
        <Route
          path="/transfers"
          element={
            <ProtectedRoute>
              <Transfers />
            </ProtectedRoute>
          }
        />

        <Route
          path="/login"
          element={
            !isAuthenticated() ? <Login /> : <Navigate to="/mainpage" replace />
          }
        />
        <Route
          path="/register"
          element={
            !isAuthenticated() ? (
              <Register />
            ) : (
              <Navigate to="/mainpage" replace />
            )
          }
        />
        <Route path="*" element={<Error404 />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;