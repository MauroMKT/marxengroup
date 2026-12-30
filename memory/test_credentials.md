# Test credentials
Auth: Emergent-managed Clerk (email+password, Google). Preview = Clerk dev instance.
- Real admin (owner): mauro@mauroferrante.com — becomes admin on first sign-in via ADMIN_EMAIL (signs up himself at /sign-up).
- Test admin: admin+clerk_test@example.com / Test-pass-12345! — set role admin, env preview in users collection (session name "admin")
- Test member: member+clerk_test@example.com / Test-pass-12345! — role member (session name "member")
- Clerk dev verification code: 424242
Protected routes: GET /api/me, /api/users, PATCH /api/users/{id}/role, GET /api/admin/leads, /api/admin/bookings, /api/admin/stats
