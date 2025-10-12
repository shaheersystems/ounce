"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/config/prisma";
import { headers } from "next/headers";

export async function getOrganizationMembers() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.session?.activeOrganizationId) {
    throw new Error("No active organization found");
  }

  const members = await prisma.member.findMany({
    where: {
      organizationId: session.session.activeOrganizationId,
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return { members };
}

export async function getOrganizationInvitations() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.session?.activeOrganizationId) {
    throw new Error("No active organization found");
  }

  const invitations = await prisma.invitation.findMany({
    where: {
      organizationId: session.session.activeOrganizationId,
      status: "pending",
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return { invitations };
}

export async function cancelInvitation(data: { invitationId: string }) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.session?.activeOrganizationId) {
    throw new Error("No active organization found");
  }

  // Verify the invitation belongs to the user's organization
  const invitation = await prisma.invitation.findFirst({
    where: {
      id: data.invitationId,
      organizationId: session.session.activeOrganizationId,
    },
  });

  if (!invitation) {
    throw new Error("Invitation not found");
  }

  // Delete the invitation
  await prisma.invitation.delete({
    where: {
      id: data.invitationId,
    },
  });

  return { success: true };
}

export async function resendInvitation(data: { invitationId: string }) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.session?.activeOrganizationId) {
    throw new Error("No active organization found");
  }

  // Verify the invitation belongs to the user's organization
  const invitation = await prisma.invitation.findFirst({
    where: {
      id: data.invitationId,
      organizationId: session.session.activeOrganizationId,
    },
    include: {
      organization: true,
    },
  });

  if (!invitation) {
    throw new Error("Invitation not found");
  }

  // Update expiry date to extend it
  const newExpiryDate = new Date();
  newExpiryDate.setDate(newExpiryDate.getDate() + 7); // Extend by 7 days

  await prisma.invitation.update({
    where: {
      id: data.invitationId,
    },
    data: {
      expiresAt: newExpiryDate,
      updatedAt: new Date(),
    },
  });

  // Here you can trigger the email sending logic
  // For now, we'll just log it (the sendInvitationEmail hook in auth.ts should handle this)
  console.log(
    `Resending invitation to ${invitation.email} for organization ${invitation.organization.name}`
  );

  return { success: true };
}
