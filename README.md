# The Neighborhood Choir — website

Static HTML/CSS/JS, no build step. Four pages: `index.html` (home), `events.html`, `join.html`, `about.html`. Shared styles in `css/styles.css`, shared behavior in `js/main.js`.

## Before going live

**1. Join form (Formspree)** — `join.html`
The form posts to `https://formspree.io/f/YOUR_FORM_ID`. Sign up free at [formspree.io](https://formspree.io), create a form, and replace `YOUR_FORM_ID` in the `<form action>` with your real ID.
The free tier covers 50 submissions/month. With 60+ sign-ups expected this season, plan to upgrade to a paid tier (or switch providers) once the form is live, or the form will stop accepting entries partway through your sign-up push.

**2. Newsletter signup (Email Octopus)** — footer, all four pages
The form posts to `https://emailoctopus.com/lists/LIST_ID/members/embedded/1.0/add-member`. Replace `LIST_ID` with your real list ID (Email Octopus dashboard → your list → Forms → Embed → grab the action URL and field name), and update the `field_0` input name if your list uses a different field key.

## Notes on content decisions made during implementation

- **About page**: added (wasn't wired into the original `.dc.html` routing, but Nav/Footer both link to it and the design system includes a full `AboutPage` component). Updated "we make music in linden hills" → "south minneapolis" to match the site's rebrand, and updated the timeline/director info below.
- **Director name**: the About page's "regulars" grid listed the director as "Catherine M." — this contradicted the real director name (Nathan Knoll) established elsewhere on the site (Join page). Fixed to Nathan Knoll. The other three names (James R., Liana K., Tom B.) are unconfirmed sample data from the original design — swap in real names/roles when you have them.
- **Events page**: updated the stale "2025 → 2026" season label and the specific "Loaves & Fishes" charity name (replaced with the generic "offering to charity" phrasing used elsewhere on the site) to match the South Minneapolis / Friends Meetinghouse rebrand. Also fixed the "open rehearsal" listing, which still referenced the old Tuesday schedule and the old rehearsal venue — updated to Thursday at Friends Meetinghouse to match the real current schedule.
- Specific place names (Linden Hills Park, Linden Hills Library, Lake Harriet UMC, etc.) were left as-is — those are real venue names, not references to the choir's own former "Linden Hills" branding.
- Footer copyright line ("Linden Hills, Minneapolis") updated to "South Minneapolis, Minneapolis" for consistency with the rest of the rebrand.
