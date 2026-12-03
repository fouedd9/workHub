import { NavLink } from "react-router";
import { cn } from "@workhub/ui";

const navigation = [
  { label: "Dashboard", path: "/" },
  { label: "Employees", path: "/employees" },
  { label: "Settings", path: "/settings" },
];

function Sidebar() {
  return (
    <nav className="flex flex-col gap-2">
      {navigation.map((el) => (
        <NavLink
          key={el.path}
          to={el.path}
          className={({ isActive }) =>
            cn(
              "block rounded-md px-4 py-2",
              isActive
                ? "bg-brand text-white"
                : "text-gray-300 hover:bg-white/10",
            )
          }
        >
          {el.label}
        </NavLink>
      ))}
    </nav>
  );
}

export default Sidebar;
