import { Navigate, Outlet, useLocation } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute() {
  const { loading, canEnter } = useAuth();
  const loc = useLocation();
  if (loading)
    return <div className="grid min-h-[50vh] place-items-center"><Loader2 className="h-8 w-8 animate-spin text-primary" aria-label="Loading" /></div>;
  if (!canEnter) return <Navigate to="/login" replace state={{ from: loc.pathname, msg: "Please sign in with your verified campus email." }} />;
  return <Outlet />;
}
