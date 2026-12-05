# Math Smart - Supabase Backend Integration Plan

## Goal
Connect the completed frontend (10 pages, gamification, 5 chapters/14 lessons/100 questions) to Supabase backend per SPECC.md requirements.

## Current State
- **Frontend**: ~90% complete (10 HTML pages, design system, navigation, all UI features)
- **Database**: `database/schema.sql` exists with 8 tables, FKs, RLS policies
- **Supabase Config**: `js/supabase.js:14` has placeholder anon key
- **Auth**: login.html, register.html UI done, no backend connection
- **Gamification**: XP/Level/Streak/Achievement implemented client-side only

## Required Backend Work (Priority Order)

### 1. Deploy Supabase Project & Schema
- Create Supabase project
- Run `database/schema.sql` in SQL Editor
- Verify 8 tables: profiles, learning_progress, user_stats, achievements, user_achievements, quiz_attempts, quiz_attempt_answers, mistakes
- Enable RLS on all tables
- Verify RLS policies use `auth.uid()`

### 2. Create RPC Functions (Critical - SPECC §3.5)
| Function | Purpose |
|----------|---------|
| `complete_practice(user_id, chapter_id, level, score, total, xp_earned)` | Atomic quiz completion + XP award + level unlock + streak update |
| `record_mistake(user_id, question_id, selected_answer)` | Log wrong answer to mistakes table |
| `fix_mistake(user_id, mistake_id)` | Mark mistake resolved |
| `award_achievement(user_id, achievement_code)` | Grant badge if requirement met |
| `update_streak(user_id)` | Calculate and update current/longest streak |
| `get_user_dashboard(user_id)` | Single call for dashboard data |

### 3. Database Triggers
- `on_auth_user_created`: Insert into profiles + user_stats (total_xp=0, level=1, streaks=0)

### 4. Seed Data
- Insert 20 achievements into `achievements` table (code, name, description, icon, xp_reward, requirement JSONB)

### 5. Frontend Integration
- Update `js/supabase.js:14` with real anon key
- Replace localStorage gamification logic with RPC calls in:
  - `js/quiz.js` → `complete_practice()`
  - `js/mistakes.js` → `record_mistake()`, `fix_mistake()`
  - `js/dashboard.js` → `get_user_dashboard()`
  - `js/thanh-tich.js` → `award_achievement()`
  - `js/auth.js` → signup/login flows with trigger verification
- Add error handling: toast on RPC failure, no fake success
- Remove direct table writes from frontend (enforce RPC)

### 6. Deploy & Test
- Deploy to Vercel (connect GitHub)
- Test full flow: signup → login → learn → practice → dashboard updates
- Verify RLS: cannot access other users' data
- Verify no console errors
- Verify mobile responsive

## Files to Modify
| File | Change |
|------|--------|
| `js/supabase.js` | Real anon key, export RPC helpers |
| `js/auth.js` | Supabase Auth integration, trigger verification |
| `js/quiz.js` | Replace localStorage with `complete_practice()` RPC |
| `js/mistakes.js` | Replace localStorage with `record_mistake()`/`fix_mistake()` RPC |
| `js/dashboard.js` | Replace localStorage with `get_user_dashboard()` RPC |
| `js/thanh-tich.js` | Replace localStorage with `award_achievement()` RPC |
| `js/navigation.js` | Auth state sync with Supabase session |
| `database/schema.sql` | Add RPC functions + trigger |

## Validation Checklist (SPECC §15)
- [ ] Vercel deployment works
- [ ] Supabase Auth: signup/login/logout/reset password
- [ ] 8 tables created with RLS enabled
- [ ] RLS policies block cross-user access
- [ ] Profiles + user_stats auto-created on signup
- [ ] Quiz completion awards XP via RPC (no client trust)
- [ ] Level unlocks at 70% via RPC
- [ ] Streak updates via RPC
- [ ] Achievements awarded via RPC
- [ ] Mistake notebook reads/writes via RPC
- [ ] Dashboard loads from single RPC call
- [ ] No console errors
- [ ] Mobile responsive

## Risks
1. **RPC complexity**: Must handle all gamification atomically in Postgres
2. **Schema drift**: Frontend expects specific JSONB shapes (requirement, completed_lessons)
3. **Auth flow**: Email confirmation may redirect; handle unconfirmed state
4. **KaTeX**: Ensure dynamic renders work after Supabase data loads

## Out of Scope
- AI tutor, payments, social features, teacher dashboard, mobile app (per SPECC §0.4)
- Second+ lab simulations (per SPECC §11.2)

## Next Action
Start with **Task 1**: Deploy Supabase project and run `database/schema.sql`, then create RPC functions.