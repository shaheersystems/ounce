# Quick Start Guide - Team Invitations

Get started with the new team member invitation system in 5 minutes!

## 🚀 Quick Start

### Step 1: Run the Application

```bash
npm run dev
# or
bun dev
```

### Step 2: Sign In

Navigate to `http://localhost:3000` and sign in to your account.

### Step 3: Create/Select Organization

If you don't have an organization yet, create one at `/auth/create-organization`.

### Step 4: Invite a Team Member

#### Option A: Via Sidebar

1. Open the sidebar
2. Click on **Agents** section
3. Click **Invite Member** button (envelope icon)

#### Option B: Direct URL

Navigate to: `http://localhost:3000/dashboard/invite`

#### Fill the Form

1. **Email**: Enter the team member's email address
2. **Role**: Select their role:
   - **Member**: Basic access
   - **Admin**: Can manage members and invitations
   - **Owner**: Full organization access
3. Click **Send Invitation**

### Step 5: Get the Invitation Link

Check your terminal/console for output like this:

```
========================================
📧 INVITATION EMAIL
========================================
To: john@example.com
Organization: My Company
Role: member
Invitation Link: http://localhost:3000/invitations/accept?id=clx...
========================================
```

### Step 6: Accept the Invitation

#### If Testing Locally:

1. Copy the invitation link from the console
2. Open it in a new browser window (or incognito mode)
3. Sign in with the invited email (or sign up if new user)
4. Review the invitation details
5. Click **Accept Invitation**
6. You'll be redirected to the dashboard as a member!

### Step 7: Manage Members

View and manage your team:

1. Go to **Agents** → **Members** in the sidebar
2. Or navigate to: `http://localhost:3000/dashboard/members`

You'll see:

- **Active Members**: All current team members with their roles
- **Pending Invitations**: Invitations waiting to be accepted

#### Available Actions:

- **Resend**: Send the invitation again (extends expiry)
- **Remove** (trash icon): Cancel a pending invitation
- **Remove Member**: Remove an active team member

## 📝 Example Workflow

```
1. Admin sends invitation to jane@example.com as "Admin"
   └─ Console shows invitation link

2. Jane receives link (via console for now)
   └─ Opens: http://localhost:3000/invitations/accept?id=abc123

3. Jane signs in or creates account
   └─ Sees invitation from "My Company" as "Admin"

4. Jane clicks "Accept Invitation"
   └─ Becomes member of organization
   └─ Redirected to dashboard

5. Admin can now see Jane in Members list
   └─ Can manage Jane's role or remove if needed
```

## 🎯 Key Navigation Routes

| Route                        | Description                  | Access                 |
| ---------------------------- | ---------------------------- | ---------------------- |
| `/dashboard/invite`          | Invite new members           | Admins & Owners        |
| `/dashboard/members`         | Manage members & invitations | Admins & Owners        |
| `/invitations/accept?id=...` | Accept invitation            | Public (requires auth) |

## 🔑 User Roles

| Role       | Can Invite | Can Manage | Can Remove         |
| ---------- | ---------- | ---------- | ------------------ |
| **Member** | ❌         | ❌         | ❌                 |
| **Admin**  | ✅         | ✅         | ✅ (except owners) |
| **Owner**  | ✅         | ✅         | ✅ (except owners) |

## 💡 Tips

### Testing Multiple Users Locally

1. Use different browsers or incognito windows
2. Or use different email addresses
3. Each user needs their own account

### Invitation Expiry

- Invitations expire after **7 days**
- Use **Resend** to extend by another 7 days
- Expired invitations cannot be accepted

### Finding Invitation Links

- Check your terminal/console after sending
- Look for the "📧 INVITATION EMAIL" section
- Copy the full invitation URL

### Common Issues

**Invitation link doesn't work?**

- Make sure you're using the full URL with the `id` parameter
- Check that the invitation hasn't expired
- Verify the invitation status is "pending"

**Can't send invitation?**

- Ensure you have an active organization
- Check that you have admin/owner role
- Email must be unique per organization

**Can't remove a member?**

- Owners cannot be removed
- You must have admin/owner permissions
- Check that the member exists

## 🔧 Production Setup

Before deploying to production:

1. **Set Environment Variables**

   ```env
   BETTER_AUTH_URL=https://yourdomain.com
   BETTER_AUTH_SECRET=your-secret-key
   DATABASE_URL=your-postgres-url
   ```

2. **Integrate Email Service**

   - Edit `src/lib/auth.ts`
   - Replace console.log with actual email sending
   - Use Resend, SendGrid, or AWS SES

3. **Run Migrations**
   ```bash
   npx prisma migrate deploy
   ```

## 📚 More Information

- **Full Documentation**: See `INVITATIONS.md`
- **Implementation Details**: See `INVITATIONS-SUMMARY.md`
- **API Reference**: Check `src/actions/members.ts`

## ✨ You're All Set!

Start inviting team members to your organization and building your team! 🎉
