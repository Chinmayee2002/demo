"use client";

import { useState, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon, RotateCcw, Search } from "lucide-react";

export default function ReportFilterModal({
  open,
  setOpen,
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
  const [date, setDate] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);

  const [visitorTypeLocal, setVisitorTypeLocal] = useState("");
  const [purposeLocal, setPurposeLocal] = useState("");
  const [locationLocal, setLocationLocal] = useState("");

  const visitorTypes = useMemo(() => {
    if (Array.isArray(visitType) && visitType.length > 0) {
      return visitType.map((vt) => ({
        value: String(vt.master_id),
        label: vt.name,
      }));
    }
    return [];
  }, [visitType]);

  const purposes = useMemo(() => {
    if (Array.isArray(purpose) && purpose.length > 0) {
      return purpose.map((p) => ({
        value: String(p.master_id),
        label: p.name,
      }));
    }
    return [];
  }, [purpose]);

  const locations = useMemo(() => {
    if (Array.isArray(location) && location.length > 0) {
      return location.map((l) => ({
        value: String(l.master_id),
        label: l.name,
      }));
    }
    return [];
  }, [location]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Filter</DialogTitle>
        </DialogHeader>

        {/* Body */}
        <div className="grid grid-cols-2 gap-6 mt-4">
          {/* Date */}
          <div className="space-y-2 relative w-full">
            <label className="text-sm font-medium">Select Date</label>

            <div
              onClick={() => setShowCalendar(!showCalendar)}
              className="flex items-center justify-between w-full h-10 border rounded-md px-3 text-sm text-muted-foreground cursor-pointer hover:bg-muted"
            >
              <div className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4" />
                {date ? date.toDateString() : "Select date"}
              </div>
            </div>

            {showCalendar && (
              <div className="absolute left-0 top-full mt-2 z-50 w-full bg-background border rounded-lg shadow-lg">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(d) => {
                    setDate(d);
                    setShowCalendar(false);
                  }}
                />
              </div>
            )}
          </div>

          {/* Visitor Type */}
          <div className="space-y-2 w-full">
            <label className="text-sm font-medium">Visitor Type</label>
            <Select
              value={visitorTypeLocal}
              onValueChange={(value) => {
                setVisitorTypeLocal(value);
                setSelectedVisitorType(value);
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select visitor type" />
              </SelectTrigger>
              <SelectContent>
                {visitorTypes.map((vt) => (
                  <SelectItem key={vt.value} value={vt.value}>
                    {vt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Purpose */}
          <div className="space-y-2 w-full">
            <label className="text-sm font-medium">Purpose</label>
            <Select
              value={purposeLocal}
              onValueChange={(value) => {
                setPurposeLocal(value);
                setSelectedPurpose(value);
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select purpose" />
              </SelectTrigger>
              <SelectContent>
                {purposes.map((p) => (
                  <SelectItem key={p.value} value={p.value}>
                    {p.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Location */}
          <div className="space-y-2 w-full">
            <label className="text-sm font-medium">Location</label>
            <Select
              value={locationLocal}
              onValueChange={(value) => {
                setLocationLocal(value);
                setSelectedLocation(value);
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map((l) => (
                  <SelectItem key={l.value} value={l.value}>
                    {l.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Status */}
          <div className="col-span-2 space-y-2">
            <label className="text-sm font-medium">Status</label>
            <div className="flex gap-3 mt-2">
              <Button
                variant="secondary"
                className={`h-10 px-6 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                  isCheckedIn
                    ? "bg-green-600 text-white hover:bg-green-600 focus:ring-green-500"
                    : "bg-muted text-muted-foreground hover:bg-muted"
                }`}
                onClick={() => {
                  setIsCheckedIn(true);
                  setIsCheckedOut(false);
                }}
              >
                Check In
              </Button>

              <Button
                variant="secondary"
                className={`h-10 px-6 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                  isCheckedOut
                    ? "bg-red-600 text-white hover:bg-red-600 focus:ring-red-500"
                    : "bg-muted text-muted-foreground hover:bg-muted"
                }`}
                onClick={() => {
                  setIsCheckedOut(true);
                  setIsCheckedIn(false);
                }}
              >
                Check Out
              </Button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 mt-6">
          <Button
            variant="ghost"
            className="text-red-500 gap-2"
            onClick={() => {
              // 1️⃣ Reset UI state
              setDate(null);
              setVisitorTypeLocal("");
              setPurposeLocal("");
              setLocationLocal("");

              setSelectedVisitorType("");
              setSelectedPurpose("");
              setSelectedLocation("");

              setIsCheckedIn(false);
              setIsCheckedOut(false);

              setShowCalendar(false);
              setIsConfirmed(false);

              handleGetReport({
                limit: 10,
                page: 0,
                "sort[0]": "visit_id,DESC",
              });
            }}
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>

          <Button
            className="gap-2"
            onClick={() => {
              setIsConfirmed(true);
              setOpen(false);
            }}
          >
            <Search className="h-4 w-4" />
            Search
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
