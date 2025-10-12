# Team Member Invitation System

This document describes the team member invitation system that allows organization owners and admins to invite new agents/members to join their organization.

## Features

### 1. Invite Members
- **Route**: `/dashboard/invite`
- **Access**: Organization admins and owners
- **Features**:
  - Send email invitations to new members
  - Assign roles (Member, Admin, Owner)
  - Track invitation status in real-time
  - View history of sent invitations

### 2. Manage Members & Invitations
- **Route**: `/dashboard/members`
- **Access**: Organization admins and owners
- **Features**:
  - View all active members
  - View pending invitations
  - Resend expired or pending invitations
  - Cancel pending invitations
  - Remove members from organization

### 3. Accept Invitations
- **Route**: `/invitations/accept?id={invitationId}`
- **Access**: Public (requires authentication)
- **Features**:
  - Accept organization invitations
  - View organization details before joining
  - Automatic redirect to dashboard after acceptance

## User Flow

### Inviting a Member

1. Navigate to **Dashboard** → **Agents** → **Invite Member** (or directly to `/dashboard/invite`)
2. Enter the email address of the person you want to invite
3. Select their role (Member, Admin, or Owner)
4. Click "Send Invitation"
5. The system will:
   - Create an invitation record in the database
   - Generate a unique invitation link
   - Log the invitation details to the console (see Email Integration section)

### Accepting an Invitation

1. The invited user receives an email with an invitation link
2. Click the invitation link (format: `/invitations/accept?id={invitationId}`)
3. If not logged in, they'll be redirected to sign in
4. Review the organization details
5. Click "Accept Invitation"
6. They'll be added as a member and redirected to the dashboard

### Managing Members

1. Navigate to **Dashboard** → **Agents** → **Members** (or directly to `/dashboard/members`)
2. View two sections:
   - **Active Members**: Current organization members
   - **Pending Invitations**: Invitations waiting to be accepted

3. Available actions:
   - **Resend**: Send the invitation again (extends expiry date by 7 days)
   - **Remove**: Delete a pending invitation
   - **Remove Member**: Remove an active member (cannot remove owners)

## Role Permissions

### Member
- Basic access to organization resources
- Cannot invite new members
- Cannot manage other members

### Admin
- Can invite new members
- Can manage members and invitations
- Can access all organization features

### Owner
- Full organization access
- Can manage all aspects of the organization
- Cannot be removed by other members

## Email Integration

Currently, the system logs invitation emails to the console. To integrate with a real email service:

1. Open `src/lib/auth.ts`
2. Locate the `sendInvitationEmail` function
3. Replace the console.log with your email service integration:

```typescript
async sendInvitationEmail(data) {
  const invitationUrl = `${process.env.BETTER_AUTH_URL}/invitations/accept?id=${data.id}`;
  
  // Example with Resend
  await resend.emails.send({
    from: 'Your App <noreply@yourapp.com>',
    to: data.email,
    subject: `You're invited to join ${data.organization.name}`,
    html: `
      <h2>Organization Invitation</h2>
      <p>You've been invited to join ${data.organization.name} as a ${data.role}.</p>
      <p><a href="${invitationUrl}">Click here to accept the invitation</a></p>
      <p>This invitation will expire in 7 days.</p>
    `
  });
}
```

### Recommended Email Services
- [Resend](https://resend.com) - Modern email API for developers
- [SendGrid](https://sendgrid.com) - Reliable email delivery platform
- [AWS SES](https://aws.amazon.com/ses/) - Cost-effective email service
- [Mailgun](https://www.mailgun.com) - Email service for developers

## Database Schema

### Invitation Model
```prisma
model Invitation {
  id             String       @id @default(cuid())
  organizationId String
  email          String
  role           String
  status         String       @default("pending")
  expiresAt      DateTime
  inviterId      String
  createdAt      DateTime     @default(now())
  updatedAt      DateTime     @updatedAt
  teamId         String?
  
  organization   Organization @relation(fields: [organizationId], references: [id], onDelete: Cascade)
  team           Team?        @relation(fields: [teamId], references: [id], onDelete: SetNull)

  @@unique([email, organizationId])
}
```

### Member Model
```prisma
model Member {
  id             String       @id @default(cuid())
  organizationId String
  userId         String
  role           String
  createdAt      DateTime     @default(now())
  updatedAt      DateTime     @updatedAt
  teamId         String?
  
  organization   Organization @relation(fields: [organizationId], references: [id], onDelete: Cascade)
  user           User         @relation(fields: [userId], references: [id], onDelete: Cascade)
  team           Team?        @relation(fields: [teamId], references: [id], onDelete: SetNull)

  @@unique([userId, organizationId])
}
```

## API Endpoints

### Get Organization Members
```typescript
import { getOrganizationMembers } from "@/actions/members";

const result = await getOrganizationMembers();
// Returns: { members: Member[] }
```

### Get Organization Invitations
```typescript
import { getOrganizationInvitations } from "@/actions/members";

const result = await getOrganizationInvitations();
// Returns: { invitations: Invitation[] }
```

### Cancel Invitation
```typescript
import { cancelInvitation } from "@/actions/members";

const result = await cancelInvitation({ invitationId: "..." });
// Returns: { success: true }
```

### Resend Invitation
```typescript
import { resendInvitation } from "@/actions/members";

const result = await resendInvitation({ invitationId: "..." });
// Returns: { success: true }
```

### Accept Invitation (API Route)
- **GET** `/api/invitations/accept?id={invitationId}` - Get invitation details
- **POST** `/api/invitations/accept` - Accept an invitation
  ```json
  {
    "invitationId": "clx..."
  }
  ```

## Security Considerations

1. **Email Verification**: Invitations are tied to specific email addresses
2. **Expiration**: Invitations expire after 7 days
3. **Unique Links**: Each invitation has a unique ID
4. **Organization Check**: All actions verify the user belongs to the organization
5. **Status Validation**: Prevents accepting already-used invitations

## Customization

### Invitation Expiry Period
Edit `src/actions/members.ts`:
```typescript
// Change from 7 days to your preferred duration
newExpiryDate.setDate(newExpiryDate.getDate() + 7);
```

### Role Options
Edit `src/app/dashboard/invite/page.tsx`:
```tsx
<select id="role" value={formData.role} onChange={...}>
  <option value="member">Member</option>
  <option value="admin">Admin</option>
  <option value="owner">Owner</option>
  {/* Add custom roles here */}
</select>
```

## Troubleshooting

### Invitation Link Not Working
- Check that `BETTER_AUTH_URL` is set correctly in your `.env` file
- Verify the invitation hasn't expired
- Ensure the invitation status is "pending"

### Email Not Received
- Check console logs for the invitation link
- Verify email service integration is configured
- Check spam/junk folders

### Cannot Remove Member
- Only non-owners can be removed
- Verify you have admin/owner permissions
- Check if the member is the last owner

## Next Steps

1. **Email Templates**: Create beautiful HTML email templates
2. **Role Management**: Add custom roles with specific permissions
3. **Team Assignment**: Assign members to specific teams during invitation
4. **Bulk Invitations**: Add ability to invite multiple members at once
5. **Invitation Analytics**: Track invitation acceptance rates

