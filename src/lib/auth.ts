import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";

/**
 * BetterAuth configuration.
 *
 * The database is MongoDB (not a local SQLite file) because the app is deployed
 * to Vercel: serverless functions have an ephemeral, per-instance filesystem, so
 * a SQLite file in /tmp meant a session created by the sign-in function was not
 * visible to the product/profile page function. That made logged-in users look
 * like guests and redirected them to /signin. A shared MongoDB database keeps
 * users + sessions consistent across every function instance.
 */

const mongoURI =
  process.env.BETTER_AUTH_MONGODB_URI || process.env.MONGODB_URI;

if (!mongoURI) {
  throw new Error(
    "Missing BETTER_AUTH_MONGODB_URI. Add your MongoDB connection string to .env.local (and to the Vercel project's environment variables)."
  );
}

// Reuse one client across hot reloads (dev) and warm serverless invocations.
const globalForMongo = globalThis as typeof globalThis & {
  __bazarDorMongoClient?: MongoClient;
};

const mongoClient =
  globalForMongo.__bazarDorMongoClient ??
  new MongoClient(mongoURI, {
    serverSelectionTimeoutMS: 10_000,
    // Serverless: many short-lived instances share one Atlas cluster, so keep
    // each instance's pool tiny to avoid exhausting the cluster connection cap.
    maxPoolSize: 1,
    minPoolSize: 0,
    maxIdleTimeMS: 30_000,
  });

globalForMongo.__bazarDorMongoClient = mongoClient;

const mongoDb = mongoClient.db(
  process.env.BETTER_AUTH_MONGODB_DB || "bazardor"
);

/**
 * Resolve the public URL used for OAuth callbacks.
 * An explicit https BETTER_AUTH_URL always wins, so the value configured for
 * the deployment is used verbatim. Otherwise fall back to the Vercel-provided
 * deployment URL, and finally to localhost in development.
 */
function resolveBaseURL(): string {
  const explicit = process.env.BETTER_AUTH_URL?.replace(/\/$/, "");
  const vercelURL = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : undefined;

  if (explicit?.startsWith("https://")) {
    return explicit;
  }

  return (vercelURL || explicit || "http://localhost:3000").replace(/\/$/, "");
}

const baseURL = resolveBaseURL();

const trustedOrigins = Array.from(
  new Set(
    [
      baseURL,
      process.env.BETTER_AUTH_URL?.replace(/\/$/, ""),
      process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : undefined,
      process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
      "http://localhost:3000",
      "http://127.0.0.1:3000",
    ].filter((origin): origin is string => Boolean(origin))
  )
);

/** Social providers are only registered when their env keys exist,
 *  so the app never crashes without them (email/password always works). */
const socialProviders: Record<
  string,
  { clientId: string; clientSecret: string }
> = {};

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  socialProviders.google = {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  };
}

if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
  socialProviders.github = {
    clientId: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
  };
}

export const auth = betterAuth({
  baseURL,
  trustedOrigins,
  secret:
    process.env.BETTER_AUTH_SECRET ||
    "bazar-dor-dev-secret-please-change-in-production-0123456789",
  database: mongodbAdapter(mongoDb, { client: mongoClient }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: false, // after signup → send user to the login page
  },
  socialProviders,
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // refresh the session once a day
  },
});
