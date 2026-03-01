"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import Button from "../ui/Button";

export default function Navbar() {
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  return (
    <div className="h-16 bg-white shadow flex items-center justify-between px-6">
      <h1 className="text-xl font-semibold text-gray-800">
        Task Manager
      </h1>

      <Button
        onClick={handleLogout}
        className="bg-red-600 hover:bg-red-700"
      >
        Logout
      </Button>
    </div>
  );
}