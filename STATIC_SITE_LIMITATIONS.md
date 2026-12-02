# Static website limitations

This deployment contains only HTML, CSS, Vanilla JavaScript, static data, images, and a service worker. It has no Flask server, API, database, or authentication.

The following backend features are deliberately not included:
- Admin login and dashboard.
- Creating/editing/deleting services and projects through an admin interface.
- Uploading founder photos, CVs, or project images through a dashboard.
- Database-backed enquiry storage, reference codes, private notes, and activity logs.
- Server-side authentication, sessions, permissions, and CSRF handling.
- Any other private API or database operation.

Public content is bundled into `js/site-config.js` and `js/site-data.js`. To change it, edit the files and push the changes to GitHub.

The contact and project enquiry forms prepare a WhatsApp message (if a WhatsApp number is configured) or an email draft (if an email is configured). A visitor must review and send the message in that external application. The website does not transmit, save, or confirm receipt of enquiries.

The supplied database settings show empty phone, email, WhatsApp and social URLs. Add the correct public details in `js/site-config.js` before launch. The supplied database also has `cv_published = 0`, so the CV download is disabled.

The uploaded ZIP did not contain the founder portrait referenced by the database path. A branded logo placeholder is shown until the real portrait is added. No published project records or project screenshots were supplied, so the projects section remains an honest empty state.
