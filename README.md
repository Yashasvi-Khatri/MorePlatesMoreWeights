# MorePlatesMoreWeights: free setup (about 20 minutes)

Stack: static page + Vercel serverless function + Supabase (database + login) + Gemini API (meal analysis). All on free tiers.

## 1. Supabase (database + login)
1. Sign up at supabase.com, create a new project (free plan), save the DB password.
2. SQL Editor -> paste all of `schema.sql` -> Run. (If you already ran an older version, run only `schema_update.sql`.)
3. Authentication -> Providers -> Email: for easiest use, turn OFF "Confirm email".
4. Project Settings -> API: copy the Project URL and the `anon` public key.
5. Open `index.html`, replace the two PASTE_... values at the top of the script with them.

## 2. Gemini key (free)
1. Go to aistudio.google.com/apikey, sign in with Google, create an API key.
2. In AI Studio pick a model that is marked free (a Flash or Flash-Lite one). Note its model ID.

## 3. GitHub + Vercel
1. Create a GitHub account and a new private repo; upload this whole folder (index.html, api/analyze.js, schema.sql).
2. Sign up at vercel.com with GitHub -> Add New Project -> import the repo -> Deploy (no build settings needed).
3. Project Settings -> Environment Variables, add:
   - SUPABASE_URL = your Project URL
   - SUPABASE_ANON_KEY = your anon key
   - GEMINI_API_KEY = your Gemini key
   - GEMINI_MODEL = the free model ID from step 2
4. Deployments -> Redeploy so the variables take effect.
5. Open your *.vercel.app link on phone and laptop, Sign up, log in. On iPhone: Share -> Add to Home Screen.

## Notes
- Model names change often. If meal analysis errors, update GEMINI_MODEL to a currently free model in AI Studio.
- Free Gemini tier prompts may be used by Google to improve products. Only meal text is sent.
- Supabase free projects can pause after a period of inactivity; unpause from the dashboard.
- Never put the Gemini key in index.html. Only the Supabase URL and anon key go there (safe because of the row-level security in schema.sql).

## Hevy import
Hevy app: Profile -> Settings -> Export & Import Data -> Export Workouts (CSV; menu names may differ slightly). Open the app -> IRON tab -> choose the file. Re-importing the full export later is safe (existing sets are updated, not duplicated). Warm-up sets are ignored in the charts.
