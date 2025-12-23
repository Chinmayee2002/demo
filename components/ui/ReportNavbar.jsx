// src/components/ReportNavbar.tsx
"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Search, Filter, Download, ChevronDown } from "lucide-react";
import ReportFilterModal from "@/components/ui/ReportFilterModal";

export default function ReportNavbar({
  visitType,
  purpose,
  location,
  isCheckedIn,
  isCheckedOut,
  setIsCheckedIn,
  setIsCheckedOut,
  setSelectedVisitorType,
  setSelectedPurpose,
  setSelectedLocation,
  isConfirmed,
  setIsConfirmed,
  handleGetReport,
}) {
  const [open, setOpen] = useState(false);
  console.log("open", open);
  return (
    <div className="flex items-center justify-between gap-4">
      {/* Left side title */}
      <h2 className="text-xl font-semibold">Report</h2>

      {/* Right side actions */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search" className="pl-9 w-64" />
        </div>

        {/* Filter button */}
        <Button
          variant="outline"
          className="gap-2 cursor-pointer "
          onClick={() => {
            setOpen(true);
            setIsConfirmed(false);
          }}
        >
          <Filter className="h-4 w-4 text-purple-600" />
          Filter
        </Button>
        <ReportFilterModal
          open={open}
          setOpen={setOpen}
          visitType={visitType}
          purpose={purpose}
          location={location}
          isCheckedIn={isCheckedIn}
          isCheckedOut={isCheckedOut}
          setIsCheckedIn={setIsCheckedIn}
          setIsCheckedOut={setIsCheckedOut}
          setSelectedLocation={setSelectedLocation}
          setSelectedVisitorType={setSelectedVisitorType}
          setSelectedPurpose={setSelectedPurpose}
          isConfirmed={isConfirmed}
          setIsConfirmed={setIsConfirmed}
          handleGetReport={handleGetReport}
        />

        {/* Export dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="gap-2 bg-red-500 hover:bg-red-600">
              <Download className="h-4 w-4" />
              Export
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            <DropdownMenuItem>Export as CSV</DropdownMenuItem>
            <DropdownMenuItem>Export as Excel</DropdownMenuItem>
            <DropdownMenuItem>Export as PDF</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
