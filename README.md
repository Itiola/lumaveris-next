# Lumaveris website

This is the Next.js foundation for the Lumaveris public website, its Insights CMS, and a future client portal.

## Run it locally at no cost

1. Install the free dependencies with: npm install
2. Start the website with: npm run dev
3. Open http://localhost:3000.

## Publish Insights with Sanity

The Netlify build reads published articles from the existing Lumaveris Sanity production dataset. For local development, copy `.env.example` to `.env.local`. Run `npx sanity dev` to open the separate Content Studio. Sign in with an account that has access to the Lumaveris Sanity project, then create or edit articles in the Studio.

Set a publication date, URL slug, excerpt, cover image, and body before publishing. Add an author and topics to populate the byline and directory filters. Trigger a new Netlify build to export newly published or updated articles. Builds fall back to the bundled Insights if the CMS is unavailable.

## Deploy to Netlify

Use the build command and publish directory in `netlify.toml`. Enable form detection in the site's Forms settings before deploying. The static form named `enquiry` is registered from `public/netlify-forms.html`. Set up form submission notifications to route enquiries to the desired inbox. When building for local or private preview, leave `NEXT_PUBLIC_NETLIFY_FORMS` unset to disable submissions.

## Later: client dashboard

The public content CMS is intentionally separate from accounts and client data. When the portal is needed, add an auth provider and database, such as Supabase's free plan, without putting private client records in Sanity.
