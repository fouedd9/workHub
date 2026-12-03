import { Button } from "@workhub/ui";
import { useNavigate } from "react-router";

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6">
      <h1 className="text-6xl font-bold text-brand">404</h1>

      <h2 className="text-3xl font-bold">Page Not Found</h2>

      <p className="text-gray-500">
        The page you are looking for does not exist.
      </p>

      <Button
        onClick={() => navigate("/", { replace: true })}
        variant="primary"
      >
        Back to Dashboard
      </Button>
    </div>
  );
}

export default NotFoundPage;
