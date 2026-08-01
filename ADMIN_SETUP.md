# Admin System Setup Guide

## Overview
Your application now has a complete role-based admin system with:
- Super admin setup and initialization
- Admin management by super admins
- Route protection based on user roles
- Email verification for new admins

## Database Schema

Three roles are supported:
- `user` - Regular user
- `admin` - Business admin (manages KYC, disputes)
- `super_admin` - Platform super admin (manages admins)

The `userRole` table stores user-to-role mappings.

## Initial Setup

### Step 1: Initialize Super Admin
1. Navigate to `/init-super-admin`
2. Fill in name, email, and password
3. This page only works if no super admin exists
4. After creation, you'll be redirected to `/super-admin`

### Step 2: Access Super Admin Dashboard
- URL: `/super-admin`
- Protected by middleware - only super admins can access
- Available tabs:
  - **Overview**: System alerts and statistics
  - **Manage Admins**: Add/remove business admins
  - **RBAC Management**: Role-based access control
  - **Audit Logs**: Admin activity tracking
  - **Settings**: Platform configuration

## Super Admin Account Details
Create the first super admin using the `/init-super-admin` page. You can use this demo account for local testing:
- **Full Name:** `Genesis Super Admin`
- **Email:** `demo-superadmin@acetransact.com`
- **Password:** `DemoAdmin@2026`

> Note: This demo account is for local development and testing only. Replace with secure production credentials before deploying.

### Step 3: Add Business Admins
1. In Super Admin Dashboard, go to "Manage Admins" tab
2. Click "Add Admin" button
3. Enter admin name and email
4. Click "Add Admin"
5. New admin is created and can log in with their email

## API Endpoints

### Initialize Super Admin
```
POST /api/admin/init-super-admin
Body: { name, email, password }
Response: { message, user }
- Only works if no super admin exists
- Auto-verifies email for super admin
```

### Add Admin
```
POST /api/admin/add-admin
Body: { name, email }
Response: { message, user }
- Requires super admin authentication
- Creates new user if doesn't exist
- Assigns 'admin' role
```

### List Admins
```
GET /api/admin/list
Response: { admins: [...] }
- Requires super admin authentication
- Lists all admins and super admins

DELETE /api/admin/list
Body: { adminId }
- Requires super admin authentication
- Removes admin role from user
- Cannot remove super admin roles
```

## Route Protection

Routes are protected by middleware (`middleware.ts`):
- `/admin/*` - Requires 'admin' or 'super_admin' role
- `/super-admin/*` - Requires 'super_admin' role only
- `/init-super-admin` - Only accessible if no super admin exists
- Unauthenticated users are redirected to `/sign-in`
- Unauthorized users are redirected to `/dashboard`

## User Flows

### New Admin Sign-Up
1. Super admin creates admin via "Manage Admins" interface
2. New admin receives email notification (future)
3. New admin can sign in with their email and password
4. On first login, they can access `/admin` dashboard

### Admin Workflow
- Access `/admin` for business operations
- View KYC verification requests
- Handle dispute resolution
- System shows stats and alerts

## File Structure

```
/
├── middleware.ts                          # Route protection
├── app/
│   ├── init-super-admin/page.tsx         # Super admin setup
│   ├── admin/page.tsx                    # Business admin dashboard
│   ├── super-admin/page.tsx              # Super admin dashboard
│   └── api/admin/
│       ├── init-super-admin/route.ts     # Initialize super admin
│       ├── add-admin/route.ts            # Add new admin
│       └── list/route.ts                 # List/delete admins
└── lib/
    └── auth-utils.ts                     # Auth helper functions
└── components/
    └── admin-management.tsx              # Admin UI component
```

## Environment Variables Required

- `DATABASE_URL` - PostgreSQL connection string
- `RESEND_API_KEY` - Email service (for future admin invitations)
- `RESEND_FROM_EMAIL` - Sender email address
- `BETTER_AUTH_SECRET` - Better Auth secret key
- `BETTER_AUTH_URL` - Better Auth URL

## Testing the System

1. **Initialize Super Admin**
   - Go to `http://localhost:3000/init-super-admin`
   - Create first super admin account
   - Should redirect to `/super-admin` dashboard

2. **Add Business Admin**
   - In "Manage Admins" tab, add a new admin
   - Note the admin email

3. **Sign In as Admin**
   - Go to `/sign-in`
   - Sign up with the admin email
   - Verify email
   - Should have access to `/admin` dashboard

4. **Try Unauthorized Access**
   - With regular user account, try accessing `/admin`
   - Should redirect to `/dashboard`
   - Super admin route requires super admin role

## Security Notes

- Email verification is required for users
- Super admin can only be created once
- Cannot delete or demote super admin roles
- Middleware prevents unauthorized access
- All admin actions should be logged to audit log

## Next Steps

1. Run database migrations to ensure `userRole` table exists
2. Start the development server
3. Visit `/init-super-admin` to create first super admin
4. Test the admin management interface
5. (Optional) Add email notifications for admin invitations
6. (Optional) Implement audit logging for admin actions

## Troubleshooting

### Super Admin Page Shows "Unauthorized"
- Check user has role = 'super_admin' in userRole table
- Verify authentication is working
- Clear browser cookies and sign in again

### Can't Access Admin Pages
- Verify user is authenticated (check sign-in)
- Check user has 'admin' or 'super_admin' role
- Middleware redirects unauthorized users to /dashboard

### Admin Creation Fails
- Verify authenticated as super admin
- Check database connection
- Review API endpoint logs

### Email Not Sending
- Verify RESEND_API_KEY and RESEND_FROM_EMAIL are set
- Check email service is configured
- Review Resend dashboard for errors
