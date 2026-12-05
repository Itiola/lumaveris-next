import { createClient } from "@sanity/client";

export const hasSanityConfig = Boolean(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID &&
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== "your-project-id"
);

export const sanityClient = hasSanityConfig
  ? createClient({
      projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
      dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
      apiVersion: "2026-11-22",
      useCdn: false,
      timeout: 5000,
      maxRetries: 1,
      token: process.env.SANITY_API_READ_TOKEN
    })
  : null;
