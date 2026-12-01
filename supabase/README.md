# Primer Rerun private cloud preview

This branch adds optional per-account Supabase storage. It does not upload anything automatically. Existing localStorage data and case-based recommendation remain unchanged. This is not a trained ML model.

## Setup (only with company approval)
1. Create a dedicated Supabase project. In Authentication settings disable public sign-ups and create your account through the dashboard.
2. Run supabase/primer-rerun.sql in SQL Editor. Check RLS and grants. With two test accounts and synthetic data verify that neither can read or modify the other's row and anonymous access is denied.
3. Deploy this branch to a private test environment first. Verify that the site actually loads rerun-ai-v2.js (the existing HTML could not be inspected through the connector). In Primer Rerun enter the project HTTPS URL and publishable or legacy anon key, never a service role or secret key.
4. Sign in. Use synthetic Excel data or local backup for initial testing. Click Lưu kho lên cloud. On another browser sign in and click Tải kho riêng tư. Verify counts and reviewer feedback.
5. Test concurrent editing: two browsers pull the same revision, one pushes, and the other's push must fail rather than overwrite. Back up JSON before pulling or importing. Import replaces the selected history/catalog snapshot, not an incremental merge.
6. Review all public website scripts and obtain company approval before using actual data. RLS cannot prevent a compromised frontend from reading authorized data. Prefer approved internal hosting for sensitive data.

## Limitations
- Manual push/pull, not automatic sync; login tokens kept in memory, session expiry requires login again. No account registration UI.
- Downloaded data continues to live in the original browser localStorage; signing out does not erase it. Do not use shared browsers; clear site data when necessary. Do not mix accounts on one browser profile.
- A cloud snapshot may contain LIDs, notes and original filenames. Do not upload identifiable or restricted data without authorization. No AB1 upload feature is added here.
- Revision checks prevent ordinary stale writes, not malicious writes from the same authenticated owner.
- No live Supabase or browser integration test performed. SQL and application code require validation before production deployment.
