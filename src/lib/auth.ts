import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { organization } from "better-auth/plugins";
import { PrismaClient } from "@/generated/prisma";

const prisma = new PrismaClient();

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false, // Set to true if you want email verification
  },
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: [process.env.BETTER_AUTH_URL || "http://localhost:3000"],
  plugins: [
    organization({
      async sendInvitationEmail(data) {
        // Email sending logic can be implemented here
        const invitationUrl = `${
          process.env.BETTER_AUTH_URL || "http://localhost:3000"
        }/invitations/accept?id=${data.id}`;

        console.log("\n========================================");
        console.log("📧 INVITATION EMAIL");
        console.log("========================================");
        console.log(`To: ${data.email}`);
        console.log(`Organization: ${data.organization.name}`);
        console.log(`Role: ${data.role}`);
        console.log(`Invitation Link: ${invitationUrl}`);
        console.log("========================================\n");

        // TODO: Integrate with your email service provider (e.g., SendGrid, Resend, etc.)
        // Example:
        // await emailService.send({
        //   to: data.email,
        //   subject: `You're invited to join ${data.organization.name}`,
        //   html: `<p>Click <a href="${invitationUrl}">here</a> to accept the invitation.</p>`
        // });
      },
    }),
  ],
});
