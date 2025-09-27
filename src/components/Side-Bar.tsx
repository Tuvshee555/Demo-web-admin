// "use client";

// import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
// import { Button } from "@/components/ui/button";
// import { Menu, Box, Package } from "lucide-react";
// import { useState } from "react";

// interface CompactSidebarProps {
//   setPage: (page: string) => void;
// }

// export const CompactSidebar = ({ setPage }: CompactSidebarProps) => {
//   const [activePage, setActivePage] = useState("Food-menu");

//   const handlePage = (page: string) => {
//     setActivePage(page);
//     setPage(page);
//   };

//   return (
//     <Sheet>
//       <SheetTrigger asChild>
//         <Button variant="outline" className="m-4 p-2">
//           <Menu />
//         </Button>
//       </SheetTrigger>

//       <SheetContent side="left" className="w-64 p-6 bg-white">
//         <h2 className="text-xl font-semibold mb-6">Navigation</h2>
//         <div className="flex flex-col gap-2">
//           <Button
//             variant="ghost"
//             className={`justify-start rounded-md ${
//               activePage === "Food-menu" ? "bg-blue-500 text-white" : ""
//             }`}
//             onClick={() => handlePage("Food-menu")}
//           >
//             <Box className="mr-2 w-4 h-4" /> Food Menu
//           </Button>

//           <Button
//             variant="ghost"
//             className={`justify-start rounded-md ${
//               activePage === "Orders" ? "bg-blue-500 text-white" : ""
//             }`}
//             onClick={() => handlePage("Orders")}
//           >
//             <Package className="mr-2 w-4 h-4" /> Orders
//           </Button>
//         </div>
//       </SheetContent>
//     </Sheet>
//   );
// };
