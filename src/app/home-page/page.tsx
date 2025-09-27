"use client";

import { useState } from "react";
import { FoodMenu } from "@/app/(food-menu)/FoodMenu";
import { Orders } from "@/app/(orders)/_component/Orders";
import Header from "@/components/Header";

export default function HomePage() {
  const [page, setPage] = useState("Food-menu");

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header with integrated sidebar */}
      <Header setPage={setPage} />

      {/* Main content */}
      <main className="flex-1 overflow-y-auto p-6">
        {page === "Food-menu" && <FoodMenu />}
        {page === "Orders" && <Orders />}
      </main>
    </div>
  );
}
