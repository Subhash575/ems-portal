"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { History } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function EmployeeDashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [type, setType] = useState("leave");

  // 1. New state for Leave Duration
  const [leaveDuration, setLeaveDuration] = useState("full-day");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "reimbursement",
    amount: "",
  });

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert("User session not found.");

    // 2. Include leaveDuration in the payload
    const payload = {
      userId: user.id,
      type,
      ...formData,
      // Only send leaveDuration if the type is leave
      leaveDuration: type === "leave" ? leaveDuration : null,
    };

    const res = await fetch("/api/employee/request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      alert("Request Sent Successfully!");
      setFormData({
        title: "",
        description: "",
        category: "reimbursement",
        amount: "",
      });
      setLeaveDuration("full-day");
    }
  };

  if (!user) return <p className="p-10 text-center">Loading User Session...</p>;

  return (
    <div className="p-10 max-w-4xl mx-auto space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>
          <p className="text-gray-500">
            Submit your leave or expense requests below.
          </p>
        </div>

        <Button
          variant="outline"
          onClick={() => router.push(`/employee/history?id=${user.id}`)}
          className="flex gap-2 items-center"
        >
          <History size={18} />
          Track My Requests
        </Button>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>New Request</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Request Type</Label>
              <Select
                onValueChange={(value) => setType(value)}
                defaultValue="leave"
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="leave">Leave Application</SelectItem>
                  <SelectItem value="expense">Expense Claim</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* 3. CONDITIONAL LEAVE DURATION FIELD */}
            {type === "leave" && (
              <div className="space-y-2 animate-in slide-in-from-top-2 duration-300">
                <Label>Leave Duration</Label>
                <Select
                  onValueChange={(value) => setLeaveDuration(value)}
                  defaultValue="full-day"
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full-day">Full Day</SelectItem>
                    <SelectItem value="half-day">Half Day</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="space-y-2">
              <Label>Title</Label>
              <Input
                placeholder="e.g. Sick Leave / Travel Expense"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
              />
            </div>

            {type === "expense" && (
              <div className="grid grid-cols-2 gap-4 animate-in fade-in duration-300">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select
                    onValueChange={(v) =>
                      setFormData({ ...formData, category: v })
                    }
                    defaultValue="reimbursement"
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="reimbursement">
                        Reimbursement
                      </SelectItem>
                      <SelectItem value="miscellaneous">
                        Miscellaneous
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Amount</Label>
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    required
                    value={formData.amount}
                    onChange={(e) =>
                      setFormData({ ...formData, amount: e.target.value })
                    }
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                placeholder="Provide more details..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            </div>

            <Button type="submit" className="w-full">
              Submit Request
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
