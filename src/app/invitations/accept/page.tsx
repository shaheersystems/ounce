"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import Image from "next/image";

type Organization = {
  id: string;
  name: string;
  slug: string;
  logo?: string | null;
};

type InvitationData = {
  id: string;
  email: string;
  role: string;
  status: string;
  expiresAt: string;
  organization: Organization;
};

export default function AcceptInvitationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const invitationId = searchParams.get("id");

  const [loading, setLoading] = useState(true);
  const [accepting, setAccepting] = useState(false);
  const [invitation, setInvitation] = useState<InvitationData | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const loadInvitation = useCallback(async () => {
    try {
      const response = await fetch(
        `/api/invitations/accept?id=${invitationId}`
      );
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Failed to load invitation");
        setLoading(false);
        return;
      }

      setInvitation(data.invitation);
    } catch {
      setError("Failed to load invitation");
    } finally {
      setLoading(false);
    }
  }, [invitationId]);

  useEffect(() => {
    if (invitationId) {
      loadInvitation();
    } else {
      setError("Invalid invitation link");
      setLoading(false);
    }
  }, [invitationId, loadInvitation]);

  const handleAccept = async () => {
    setAccepting(true);
    setError("");

    try {
      // Check if user is signed in
      const session = await authClient.getSession();
      if (!session?.data?.user) {
        // Redirect to sign in with return URL
        router.push(
          `/auth/signin?returnTo=/invitations/accept?id=${invitationId}`
        );
        return;
      }

      // Accept the invitation
      const response = await fetch("/api/invitations/accept", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ invitationId }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Failed to accept invitation");
        setAccepting(false);
        return;
      }

      setSuccess(true);
      setTimeout(() => {
        router.push("/dashboard");
      }, 2000);
    } catch {
      setError("An unexpected error occurred");
      setAccepting(false);
    }
  };

  const handleDecline = () => {
    router.push("/dashboard");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-gray-400" />
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            Loading invitation...
          </p>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 max-w-md w-full text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Invitation Accepted!
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            You have successfully joined {invitation?.organization.name}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Redirecting to dashboard...
          </p>
        </Card>
      </div>
    );
  }

  if (error || !invitation) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 max-w-md w-full text-center">
          <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Invalid Invitation
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {error || "This invitation link is invalid or has expired."}
          </p>
          <Button onClick={() => router.push("/dashboard")} className="w-full">
            Go to Dashboard
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="p-8 max-w-md w-full">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Organization Invitation
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {"   You've been invited to join"}
          </p>
        </div>

        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-6 mb-6">
          <div className="flex items-center gap-4">
            {invitation.organization.logo ? (
              <Image
                src={invitation.organization.logo}
                alt={invitation.organization.name}
                width={64}
                height={64}
                className="rounded-lg object-cover"
              />
            ) : (
              <div className="h-16 w-16 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                {invitation.organization.name.charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {invitation.organization.name}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                as{" "}
                <span className="font-medium capitalize">
                  {invitation.role}
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Button
            onClick={handleAccept}
            disabled={accepting}
            className="w-full"
          >
            {accepting ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Accepting...
              </>
            ) : (
              "Accept Invitation"
            )}
          </Button>

          <Button
            onClick={handleDecline}
            variant="outline"
            disabled={accepting}
            className="w-full"
          >
            Decline
          </Button>
        </div>

        {error && (
          <div className="mt-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}
      </Card>
    </div>
  );
}
