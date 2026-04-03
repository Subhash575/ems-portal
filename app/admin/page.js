"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    pendingRequests: 0,
    approvedTotal: 0,
  });
  const [requests, setRequests] = useState([]);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const filteredRequests = requests.filter((req) => {
    const matchesSearch =
      req.employee_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.title?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "all" || req.type === typeFilter;
    return matchesSearch && matchesType;
  });

  useEffect(() => {
    fetchStats();
    fetchRequests();
  }, []);

  // --- PASSWORD RESET LOGIC ---
  const handleResetPassword = async (userId, employeeName) => {
    if (!userId) {
      alert("Error: User ID not found for this request.");
      return;
    }

    const confirmReset = confirm(
      `Are you sure you want to reset the password for ${employeeName}?`
    );

    if (confirmReset) {
      const res = await fetch("/api/admin/reset-password", {
        method: "PATCH",
        body: JSON.stringify({ userId }),
      });

      if (res.ok) {
        const data = await res.json();
        alert(
          `Success! ${employeeName}'s password is now: ${data.newPassword}`
        );
      } else {
        alert("Failed to reset password.");
      }
    }
  };

  const fetchStats = async () => {
    const res = await fetch("/api/admin/stats");
    const data = await res.json();
    setStats(data);
  };

  const fetchRequests = async () => {
    const res = await fetch("/api/admin/requests");
    const data = await res.json();
    setRequests(data);
  };

  const downloadReport = () => {
    const headers = ["Employee, Title, Type, Duration, Amount, Date, Status\n"];
    const rows = filteredRequests.map((req) => {
      const date = new Date(req.applied_at).toLocaleDateString();
      const duration =
        req.type === "leave" ? req.leave_duration || "full-day" : "-";
      return `"${req.employee_name || "N/A"}","${req.title}","${
        req.type
      }","${duration}","${req.amount || 0}","${date}","${req.status}"\n`;
    });

    const csvData = new Blob([headers, ...rows], { type: "text/csv" });
    const url = window.URL.createObjectURL(csvData);
    const a = document.createElement("a");
    a.setAttribute("href", url);
    a.setAttribute("download", `EMS_Detailed_Report.csv`);
    a.click();
  };

  const handleUpdateStatus = async (requestId, status) => {
    const res = await fetch("/api/admin/requests", {
      method: "PATCH",
      body: JSON.stringify({ requestId, status }),
    });
    if (res.ok) {
      fetchRequests();
      fetchStats();
    }
  };

  const handleAddEmployee = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/admin/add-employee", {
      method: "POST",
      body: JSON.stringify({ name, password, role: "employee" }),
    });
    if (res.ok) {
      alert("New Employee Added!");
      setName("");
      setPassword("");
      setOpen(false);
      fetchStats();
    }
  };

  return (
    <div className="p-10 space-y-8">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-800">
          Admin Dashboard
        </h1>
        <div className="flex gap-3">
          <Button variant="outline" onClick={downloadReport}>
            Download CSV
          </Button>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="default">+ Add New Employee</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Employee</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddEmployee} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Login Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  Save Employee
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-xl border shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total Employees</p>
          <h2 className="text-3xl font-bold mt-2">{stats.totalEmployees}</h2>
        </div>
        <div className="p-6 bg-white rounded-xl border shadow-sm border-orange-100">
          <p className="text-sm font-medium text-slate-500">Pending Requests</p>
          <h2 className="text-3xl font-bold mt-2 text-orange-600">
            {stats.pendingRequests}
          </h2>
        </div>
        <div className="p-6 bg-white rounded-xl border shadow-sm border-green-100">
          <p className="text-sm font-medium text-slate-500">Approved Total</p>
          <h2 className="text-3xl font-bold mt-2 text-green-600">
            {stats.approvedTotal}
          </h2>
        </div>
      </div>

      {/* FILTERS */}
      <div className="flex flex-col md:flex-row items-center gap-3">
        <div className="relative w-full max-w-md">
          <Input
            placeholder="Search by employee name or request title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-white shadow-sm pr-10"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              ✕
            </button>
          )}
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-full md:w-[180px] bg-white">
            <SelectValue placeholder="Filter by Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="leave">Leaves</SelectItem>
            <SelectItem value="expense">Expenses</SelectItem>
          </SelectContent>
        </Select>
        <p className="text-sm text-slate-500 whitespace-nowrap">
          Showing {filteredRequests.length} of {requests.length} requests
        </p>
      </div>

      {/* REQUEST TABLE */}
      <div className="rounded-xl border bg-white overflow-hidden shadow-sm">
        <div className="p-4 border-b bg-slate-50/50">
          <h2 className="font-semibold text-slate-700">
            Recent Employee Requests
          </h2>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Employee</TableHead>
              <TableHead>Request</TableHead>
              <TableHead>Type & Duration</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Impact/Amount</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRequests.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center py-10 text-slate-400"
                >
                  No requests found.
                </TableCell>
              </TableRow>
            ) : (
              filteredRequests.map((req) => (
                <TableRow key={req.id}>
                  <TableCell className="font-medium">
                    {req.employee_name}
                  </TableCell>
                  <TableCell className="max-w-[200px] truncate">
                    {req.title}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <Badge variant="outline" className="capitalize w-fit">
                        {req.type}
                      </Badge>
                      {req.type === "leave" && (
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded border w-fit ${
                            req.leave_duration === "half-day"
                              ? "bg-orange-50 text-orange-700 border-orange-200"
                              : "bg-blue-50 text-blue-700 border-blue-200"
                          }`}
                        >
                          {req.leave_duration === "half-day"
                            ? "HALF DAY"
                            : "FULL DAY"}
                        </span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-500 text-sm">
                    {new Date(req.applied_at).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </TableCell>
                  <TableCell>
                    {req.type === "expense" ? (
                      <span className="font-semibold text-slate-700">
                        ₹{req.amount}
                      </span>
                    ) : (
                      <span className="text-slate-600">
                        {req.leave_duration === "half-day"
                          ? "0.5 Units"
                          : "1.0 Unit"}
                      </span>
                    )}
                  </TableCell>

                  {/* ACTION COLUMN: UPDATED WITH RESET PASSWORD BUTTON */}
                  <TableCell className="text-right space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-green-500 text-green-600 hover:bg-green-50"
                      onClick={() => handleUpdateStatus(req.id, "accepted")}
                    >
                      Approve
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-red-500 text-red-600 hover:bg-red-50"
                      onClick={() => handleUpdateStatus(req.id, "rejected")}
                    >
                      Reject
                    </Button>

                    {/* RESET PW BUTTON */}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-slate-400 hover:text-blue-600 hover:bg-blue-50"
                      onClick={() =>
                        handleResetPassword(req.user_id, req.employee_name)
                      }
                    >
                      Reset password
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
