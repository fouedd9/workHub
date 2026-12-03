import { Outlet, useNavigation } from "react-router";
import Sidebar from "../components/Sidebar";
import { Button } from "@workhub/ui";
import { useAuth } from "../context/AuthContext";

export function DashboardLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state !== "idle";
  console.log(navigation.state);
  const { logout } = useAuth();

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-brand-sidebar text-white p-4">
        Sidebar
        <div>
          <Sidebar />
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b bg-white p-4">
          <span>Header</span>

          <Button variant="danger" onClick={logout}>
            Logout
          </Button>
        </header>

        <main className="flex-1 bg-brand-background p-6">
          {isLoading && <p>Loading...</p>}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
