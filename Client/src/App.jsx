import { Route, Routes, Navigate } from "react-router-dom";
import "./index.css";
import HomePage from "./Pages/HomePage";
import AuthPage from "./Pages/AuthPage";
import { useDispatch, useSelector } from "react-redux";
import { checkAuth } from "./redux/slice/authSlice";
import LoginPage from "./components/auth/components/RightSide";
import SignUp from "./components/auth/components/SignUp";
import Accountverified from "./components/auth/components/Accountverified";
import { useEffect } from "react";
import MainRoutes from "./Main.Routes";

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  const PublicRoutes = () => (
    <Route path="/" element={<AuthPage />}>
      <Route index element={<LoginPage />} />
      <Route path="signup" element={<SignUp />} />
      <Route path="login" element={<LoginPage />} />
      <Route path="verified" element={<Accountverified />} />
    </Route>
  );

  const PrivateRoutes = () => (
    <Route path="/home/*" element={<HomePage />} >

    </Route>
  );

  return (
    <Routes>
      {isAuthenticated ? (
        <>
          {PrivateRoutes()}
          <Route path="/*" element={<Navigate to="/home" replace />} />
        </>
      ) : (
        <>
          {PublicRoutes()}
          <Route path="/home/*" element={<Navigate to="/login" replace />} />
        </>
      )}
    </Routes>
  );
}

export default App;
