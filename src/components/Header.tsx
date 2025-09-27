/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
"use client";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, Box, Package, User } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger as DialogTriggerUI,
} from "@/components/ui/dialog";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface HeaderProps {
  setPage: (page: string) => void;
}

export default function Header({ setPage }: HeaderProps) {
  const [activePage, setActivePage] = useState("Food-menu");
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const email = localStorage.getItem("email");
    setUserEmail(email);
  }, []);

  const handlePageClick = (page: string) => {
    setActivePage(page);
    setPage(page);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/log-in");
    toast.success("Logged out successfully");
  };

  return (
    <header className="w-full h-14 bg-white shadow-md flex items-center justify-between px-4 md:px-6">
      {/* Left: Hamburger menu */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" className="p-2">
            <Menu />
          </Button>
        </SheetTrigger>

        <SheetContent side="left" className="w-64 p-6 bg-white">
          <h2 className="text-xl font-semibold mb-6">Navigation</h2>
          <div className="flex flex-col gap-2">
            <Button
              variant="ghost"
              className={`justify-start rounded-md ${
                activePage === "Food-menu" ? "bg-blue-500 text-white" : ""
              }`}
              onClick={() => handlePageClick("Food-menu")}
            >
              <Box className="mr-2 w-4 h-4" /> Food Menu
            </Button>

            <Button
              variant="ghost"
              className={`justify-start rounded-md ${
                activePage === "Orders" ? "bg-blue-500 text-white" : ""
              }`}
              onClick={() => handlePageClick("Orders")}
            >
              <Package className="mr-2 w-4 h-4" /> Orders
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      {/* Center: Logo */}
      <div className="flex items-center gap-2">
        <img src="/order.png" className="w-8 h-7" />
        <div>
          <h1 className="text-lg font-semibold">NomNom</h1>
          <p className="text-xs font-medium text-gray-500">Swift delivery</p>
        </div>
      </div>

      {/* Right: User menu */}
      <Dialog>
        <DialogTriggerUI>
          <div className="border-2 rounded-full border-black p-2 cursor-pointer">
            <User />
          </div>
        </DialogTriggerUI>
        <DialogContent className="bg-white rounded-lg">
          <DialogHeader>
            <DialogTitle>{userEmail}</DialogTitle>
            <Button className="bg-blue-500 mt-2" onClick={handleLogout}>
              Log out
            </Button>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </header>
  );
}
