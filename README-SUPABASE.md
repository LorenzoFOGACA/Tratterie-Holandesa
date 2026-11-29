# Supabase setup
1. Create a Supabase project.
2. SQL Editor: execute `supabase/schema.sql`.
3. Settings/API: copy Project URL and anon/public key into Vercel Environment Variables and local `.env`.
4. Create users in Auth; then add their role row in profiles (the first admin role must be assigned securely by SQL in the dashboard).
5. Enable Realtime for the orders table in Database/Replication.
6. Build/deploy.

The `/staff` portal is the first kitchen/order status view. This package is an integration scaffold, not a fully tested POS: reservation/event/private-event frontend forms and order creation UI still require implementation and tests.
