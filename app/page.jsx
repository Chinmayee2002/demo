// src/components/VisitorReportTable.tsx
"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import ReportNavbar from "@/components/ui/ReportNavbar";
import { useEffect, useState } from "react";
import {
  reportService,
  visitTypeService,
  purposeService,
  locationService,
} from "@/services/reportService";

export default function VisitorReportTable() {
  const [tableData, setTableData] = useState([]);
  const [visitType, setVisitType] = useState([]);
  const [purpose, setPurpose] = useState([]);
  const [location, setLocation] = useState([]);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [isCheckedOut, setIsCheckedOut] = useState(false);
  const [selectedVisitorType, setSelectedVisitorType] = useState("");
  const [selectedPurpose, setSelectedPurpose] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleGetReport = async (overrideParams = null) => {
    try {
      let params;

      if (overrideParams) {
        params = overrideParams;
      } else {
        params = {
          limit: 10,
          page: 0,
          "sort[0]": "visit_id,DESC",
        };

        if (selectedVisitorType) {
          params["filter[0]"] = `visitor_type||$eq||${selectedVisitorType}`;
        }

        if (selectedPurpose) {
          params["filter[1]"] = `purpose_id||$eq||${selectedPurpose}`;
        }

        if (selectedLocation) {
          params["filter[2]"] = `location_id||$eq||${selectedLocation}`;
        }

        if (isCheckedIn) {
          params["filter[3]"] = "out_time||$isnull";
        } else if (isCheckedOut) {
          params["filter[3]"] = "out_time||$notnull";
        }
      }

      const payload = await reportService.getMasterReport(params);
      setTableData(payload?.data ?? []);
    } catch (error) {
      console.error("Error fetching report:", error);
    }
  };

  const getVisitType = async () => {
    try {
      const res = await visitTypeService.getVisitTypes();
      setVisitType(res?.data ?? res ?? []);
    } catch (error) {
      console.error("Error fetching visit types:", error);
    }
  };

  const getPurpose = async () => {
    try {
      const res = await purposeService.getPurposes();
      setPurpose(res?.data ?? res ?? []);
    } catch (error) {
      console.error("Error fetching purposes:", error);
    }
  };

  const getLocation = async () => {
    try {
      const res = await locationService.getLocations();
      setLocation(res?.data ?? res ?? []);
    } catch (error) {
      console.error("Error fetching locations:", error);
    }
  };

  function formatDateTime(value) {
    return new Date(value).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  useEffect(() => {
    handleGetReport();
  }, [isConfirmed]);

  useEffect(() => {
    getVisitType();
    getPurpose();
    getLocation();
  }, []);
  return (
    <div>
      <div className=" p-4 shadow-lg ">
        <ReportNavbar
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
      </div>
      <div className="rounded-xl border bg-white shadow-sm m-6 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted">
              <TableHead>Name</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Whom To Meet</TableHead>
              <TableHead>Check In</TableHead>
              <TableHead>Check Out</TableHead>
              <TableHead>Location</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {tableData.length > 0 ? (
              <>
                {tableData?.map((v, index) => (
                  <TableRow key={v?.visit_id ?? index}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{v?.visitor_name}</span>
                        <Badge variant="destructive">{v.visit_id}</Badge>
                      </div>
                    </TableCell>

                    <TableCell>{v.visitor_mobile}</TableCell>
                    <TableCell className="text-primary">
                      {v?.whom_to_meet}
                    </TableCell>

                    <TableCell>{formatDateTime(v.in_time)}</TableCell>
                    <TableCell>{formatDateTime(v.out_time)}</TableCell>
                    <TableCell>{v?.visitor_meta?.location}</TableCell>

                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </>
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="text-center">
                  No data available
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
