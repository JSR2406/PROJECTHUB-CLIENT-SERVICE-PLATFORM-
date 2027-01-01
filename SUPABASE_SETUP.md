# Supabase setup: disabled pending tenant authorization

Do not connect real client data or payment credentials to this prototype. The prior public-schema instructions allowed unrestricted anon/authenticated reads and writes and a public attachment bucket. That setup is unsafe.

The app supports explicitly enabled fictional demo mode only:
`NEXT_PUBLIC_PROJECTHUB_DEMO_MODE=true` before building; with any other value, the portal/admin/sign-in routes report unavailable. Existing Supabase environment variables do not enable data access. No real authentication occurs in demo.

For new isolated databases, `public/schema.sql` contains the schema with browser-role access revoked, attachment bucket private and no seed client/payment records. For a previously initialized database, `database/deny-live-access.sql` proposes removing the known open policies, revoking table access and blocking public attachment operations while preserving records. **Neither script is applied by this change.** Review policy dependencies and permitted service roles before an authorized migration; never apply it blindly against production.

Before enabling live service:
- Implement Supabase Auth with server-verified session and separately provisioned client/admin membership; never trust browser role/client IDs.
- Enforce same tenant ownership in every project, invoice, message, activity and notification access path, and object storage; deny cross-tenant and anonymous requests.
- Keep payment status server-owned and reconcile against a verified provider settlement or approved accounting record. No demo/fixture status is payment evidence.
- Add independent migration and rollback plan, test policies against two synthetic tenants plus unauthenticated users, validate private file permissions, and test the app end to end.
- Prevent background replay/caching of private records. Legacy queued data, tokens and attachment exposure require a separately authorized audit.

Do not enable any live billing or message delivery until these gates pass.
