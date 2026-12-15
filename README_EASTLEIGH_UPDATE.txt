EASTLEIGH WHOLESALERS — WEBSITE UPDATE

This package keeps the existing Supabase authentication and private admin login flow. The visible shop name/logo have been updated and 27 supplied product photos have been added.

IMPORTANT DATABASE STEP
The storefront reads the products table from Supabase when it is available. After uploading the files to GitHub, open Supabase → SQL Editor and run ONLY: supabase/add-eastleigh-27-products.sql. Do NOT rerun supabase/schema.sql. The migration adds product IDs 21–47 and does not change login, profiles, orders, or permissions.

UPLOAD
Extract this ZIP and upload all files and folders to the same GitHub repository, replacing the previous website files. Keep the assets folder and filenames intact.

The existing Supabase project URL/key and WhatsApp number are preserved.

EMAIL BRANDING
After publishing, in Supabase → Authentication → SMTP Settings, change the Sender name to Eastleigh Wholesalers. The confirmation email template in supabase/email-templates/confirm-signup.html is also updated; the existing confirmation-link login flow is unchanged.
