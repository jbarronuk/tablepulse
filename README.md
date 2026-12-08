# TablePulse

Bar charts of new rows per day (last 30 days) for our Supabase tables, with an optional dropdown filter.

## Setup

```
npm install
cp .env.example .env.local
npm run dev
```

Fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in `.env.local`.

Sign in with a Supabase account. Your user needs read access (RLS) to the tables you want to see.

## Adding a table

Add an entry to `src/config/tables.ts`:

```ts
{ table: 'sites', label: 'Sites', path: '/sites', filterColumn: 'user_id', filterTable: 'profiles' }
```

- `table` - the table to count. Needs a `created_at` column.
- `filterColumn` - column on `table` to filter by.
- `filterTable` - table used to fill the dropdown. Needs `id` and `display_name`; `id` is matched against `filterColumn`.

Leave `filterTable` and `filterColumn` empty for no filter.

## Notes

- Days are in UTC.
- Supabase returns max 1000 rows per query, so counts will be low on busy tables.
