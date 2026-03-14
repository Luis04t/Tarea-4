import { Navigate, Outlet } from "react-router-dom";
import { isAuthenticated } from "../utils/jwtHandler"

//esto solo comprueba que haya un token vivo
export const PrivateRoutes = () => {
  const auth = isAuthenticated();

  return auth ? <Outlet /> : <Navigate to="/login" replace />
}