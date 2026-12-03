import { useAuth } from "../context/AuthContext";
import { useLocation, useNavigate } from "react-router";
import { Button } from "@workhub/ui";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleLogin() {
    // Ton code ici
    login();
    navigate("/", { replace: true });
  }

  const location = useLocation();

  console.log(location.state);
  console.log(location.state?.from);

  return (
    <div>
      <h1>Login Page</h1>

      <Button onClick={handleLogin}>Sign in</Button>
    </div>
  );
}
