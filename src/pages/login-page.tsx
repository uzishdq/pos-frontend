import { Navigate } from "react-router-dom";
import Loginform from "@/components/auth/auth-form";
import { ROUTES } from "@/lib/constan";

export default function LoginPage() {
  const accessToken = localStorage.getItem("accessToken");

  if (accessToken) {
    return <Navigate to={ROUTES.AUTH.DASHBOARD} replace />;
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <Loginform />
    </div>
  );
}
