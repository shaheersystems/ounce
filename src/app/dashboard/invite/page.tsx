"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
type InvitationStatus = {
  email: string;
  status: "pending" | "success" | "error";
  message?: string;
};

export default function InviteMembersPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    role: "member",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [invitations, setInvitations] = useState<InvitationStatus[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Get current session to get active organization
      const session = await authClient.getSession();

      if (!session?.data?.session?.activeOrganizationId) {
        setError(
          "No active organization found. Please create or select an organization first."
        );
        setLoading(false);
        return;
      }

      const { data, error: inviteError } =
        await authClient.organization.inviteMember({
          email: formData.email,
          role: formData.role as "member" | "admin" | "owner",
          organizationId: session.data.session.activeOrganizationId,
        });

      if (inviteError) {
        setError(inviteError.message || "Failed to send invitation");
        setInvitations([
          ...invitations,
          {
            email: formData.email,
            status: "error",
            message: inviteError.message,
          },
        ]);
        setLoading(false);
        return;
      }

      if (data) {
        setInvitations([
          ...invitations,
          {
            email: formData.email,
            status: "success",
            message: "Invitation sent successfully",
          },
        ]);
        // Reset form
        setFormData({ email: "", role: "member" });
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An unexpected error occurred";
      setError(errorMessage);
      setInvitations([
        ...invitations,
        {
          email: formData.email,
          status: "error",
          message: errorMessage,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="p-6 col-span-full max-w-2xl mx-auto w-full">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Invite Team Members
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Add new agents to your organization by sending email invitations
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="agent@example.com"
              />
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                The agent will receive an invitation email
              </p>
            </div>

            <div>
              <label
                htmlFor="role"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Role
              </label>
              <select
                id="role"
                value={formData.role}
                onChange={(e) =>
                  setFormData({ ...formData, role: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="member">Member</option>
                <option value="admin">Admin</option>
                <option value="owner">Owner</option>
              </select>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Select the role for this agent in the organization
              </p>
            </div>

            <div className="flex gap-3">
              <Button type="submit" disabled={loading} className="flex-1">
                {loading ? "Sending..." : "Send Invitation"}
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => router.push("/dashboard")}
              >
                Cancel
              </Button>
            </div>
          </form>

          {invitations.length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Recent Invitations
              </h2>
              <div className="space-y-2">
                {invitations
                  .slice()
                  .reverse()
                  .map((invitation, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-lg border ${
                        invitation.status === "success"
                          ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
                          : "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {invitation.email}
                        </span>
                        <span
                          className={`text-xs font-medium ${
                            invitation.status === "success"
                              ? "text-green-600 dark:text-green-400"
                              : "text-red-600 dark:text-red-400"
                          }`}
                        >
                          {invitation.status === "success"
                            ? "✓ Sent"
                            : "✗ Failed"}
                        </span>
                      </div>
                      {invitation.message && (
                        <p
                          className={`text-xs mt-1 ${
                            invitation.status === "success"
                              ? "text-green-600 dark:text-green-400"
                              : "text-red-600 dark:text-red-400"
                          }`}
                        >
                          {invitation.message}
                        </p>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
