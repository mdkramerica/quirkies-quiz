# Railway Deployment - Quirkies Quiz

## Quick Deploy

### Via CLI (Recommended)
```bash
cd /Users/matthewkramerpro/Coding/QuirkQuiz
railway login
railway link   # select "Quirkies Quiz" project
railway up
```

### Via GitHub Integration
1. Go to https://railway.com/project/00397bbe-d2f0-41e4-942f-20a55c35251e
2. Connect the `mdkramerica/quirkies-quiz` repo to the service
3. Deploys automatically on push to `main`

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>
```

## Infrastructure

| Service | URL |
|---------|-----|
| Production | https://quirkies-quiz-production.up.railway.app |
| GitHub | https://github.com/mdkramerica/quirkies-quiz |
| Supabase | https://supabase.com/dashboard/project/gmomanyagcwzpxllihuu |
| Railway | https://railway.com/project/00397bbe-d2f0-41e4-942f-20a55c35251e |
