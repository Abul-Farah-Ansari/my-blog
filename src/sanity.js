import { createClient } from "@sanity/client";

const client = createClient({
  projectId: "k2alju20",
  dataset: "production",
  apiVersion: "2025-01-01",
  useCdn: true,
  perspective: "published",
  withCredentials: false,
});

export default client;