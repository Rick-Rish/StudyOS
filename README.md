# StudyOS — React academic workspace

A responsive React 18 + Vite application for Mac, phone and Chromebook. The default mode is local and works without an account. No sample assignments are inserted into your real workspace.

## Run locally
Install Node.js 20.19+ or 22.12+ (Vite 6 also supports recent Node 20/22). In Terminal:

```sh
cd StudyOS
npm install
npm run dev
```

Open the local URL printed in Terminal. For a production build: `npm run build`; `npm run preview` previews it. Local data is saved in the browser's localStorage, not in the project folder. Different browsers/devices do not share local data. Export a backup from Settings regularly.

## Cross-device deployment (one-time setup)
1. Create a Supabase project. In its SQL editor run `supabase/schema.sql` once. It enables row-level security so authenticated users can access only their own workspace.
2. Copy `.env.example` to `.env.local`, and fill in the project URL and **public anon/publishable key** from the Supabase dashboard. Never use a service-role key in the frontend. Enable email authentication in Supabase.
3. Deploy the folder to a static host such as Vercel (Vite preset, build `npm run build`, output `dist`). Add the same two environment variables in the host settings. Set the deployed HTTPS origin as the Supabase Auth Site URL and allowed redirect URL. Redeploy after changing variables.
4. Open the deployed URL on each device, go to Settings, and sign in using the same email magic link. On first sign-in an empty cloud workspace is initialized from the current local workspace; if a cloud workspace already exists it replaces the local view. Export a backup before signing in if you need to preserve local data. Sign-in links must be opened in the browser/device where the sign-in was initiated. Cloud sync saves after edits and checks for remote changes every 15 seconds while open. Simultaneous edits on multiple devices use last-write-wins, not a merge; avoid editing on two devices at once. Sign-out leaves the local workspace on that browser; do not use a shared device for private data.
5. School-managed Chromebooks may block external sites or sign-in; ask your school about access if needed. Install the PWA from the browser menu or Add to Home Screen where supported. HTTPS is required for service workers and notifications (localhost is an exception).

## Features
- Dashboard, quick inbox, assignments with editable deadlines, priority, notes, links and milestones
- Weekly/monthly calendar; separate work sessions and due dates; manual daily scheduling and automatic planning within configured hours, with breaks and existing sessions respected
- Recurring assignments: completing one creates the next daily/weekly/monthly occurrence; undoing completion does not delete the next occurrence
- Custom subjects, focus timer and completed-session logs, workload analytics
- Configurable reminder offsets and browser notification permission; JSON backup and restore
- Optional authenticated Supabase sync; responsive installable PWA shell

## Limitations
Notifications are checked every 30 seconds **while the app is open**; background push, email reminders and server-side scheduling are not implemented. Browsers may throttle background tabs. On iOS, web notifications require a supported installed home-screen web app and permission; browser support varies. The app uses browser notification APIs with a service-worker fallback. Offline use requires a previously loaded production app; cloud sync requires internet. Google Classroom/Calendar import, attachments, AI scheduling and grade tracking are not implemented. Resource links can point to assignments in Classroom. The scheduler is a deterministic priority/deadline heuristic, not AI; it skips tasks that do not fit. No external service is provisioned or deployed by this project. Review host and service free-tier limits before deploying.

## Structure
```
StudyOS/
  src/main.jsx        React UI, views, editor and sync lifecycle
  src/utils.js        date helpers, data model, scheduling
  src/cloud.js        optional Supabase client
  src/style.css       responsive design
  public/             PWA manifest, icon and service worker
  supabase/schema.sql database and access policies
  .env.example        configuration template
```
