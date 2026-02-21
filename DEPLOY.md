# Quirkies Quiz - Deployment Guide

## Prerequisites
1. Railway account (railway.app)
2. Supabase account (supabase.com)
3. Node.js 20+

## Supabase Setup

- Project: **Quirkies Quiz** (`gmomanyagcwzpxllihuu`)
- Dashboard: https://supabase.com/dashboard/project/gmomanyagcwzpxllihuu
- Run the schema from `supabase-schema.sql` in the SQL editor

## Railway Deployment

### Environment Variables

```
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>
```

### Deploy via CLI

```bash
cd /Users/matthewkramerpro/Coding/QuirkQuiz
railway login
railway link
railway up
```

### Deploy via GitHub

1. Connect the repo `mdkramerica/quirkies-quiz` to Railway
2. Set the environment variable above
3. Railway will auto-deploy on push to `main`

## Live URL

- **Production:** https://quirkies-quiz-production.up.railway.app
- **GitHub:** https://github.com/mdkramerica/quirkies-quiz
- **Supabase:** https://supabase.com/dashboard/project/gmomanyagcwzpxllihuu
