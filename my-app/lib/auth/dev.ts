

//helper to skip 2fa for me gurve


// Only ever true in `npm run dev`. On Vercel, NODE_ENV is "production",
// so this stays false there even if someone sets SKIP_2FA by mistake.
export const SKIP_2FA =
  process.env.NODE_ENV === "development" && process.env.SKIP_2FA === "true";

if (SKIP_2FA) console.warn("⚠️  2FA is OFF (SKIP_2FA=true in .env.local, dev only)");

// 1. In .env.local (this file is only on your machine and never deployed):
// SKIP_2FA=true

// 2. Make a tiny helper, for example in lib/auth/dev.ts:
// // Only ever true in `npm run dev`. On Vercel, NODE_ENV is "production",
// // so this stays false there even if someone sets SKIP_2FA by mistake.
// export const SKIP_2FA =
//   process.env.NODE_ENV === "development" && process.env.SKIP_2FA === "true";

// 3. The proxy (lib/supabase/proxy.ts): add one condition to the 2FA if:
// if (
//   !SKIP_2FA &&
//   user &&
//   user.aal !== "aal2" &&
//   !request.nextUrl.pathname.startsWith("/auth"))

// 4. getCurrentUser (lib/auth/roles.ts): it returns null without aal2, which would still lock you out of every page. Change that line to:
//  prev line = 
//              if (!claims || claims.aal !== "aal2") return null;

// changed to= 
//              if (!claims || (!SKIP_2FA && claims.aal !== "aal2")) return null;