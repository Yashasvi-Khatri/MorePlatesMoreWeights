-- Run this only if you already ran the first schema.sql. New installs: schema.sql already includes it.
create table sets(id bigint generated always as identity primary key, user_id uuid not null default auth.uid(), day date not null, workout text not null default '', exercise text not null,
 set_idx int not null default 0, set_type text, weight_kg real, reps real, rpe real, unique(user_id,day,workout,exercise,set_idx));
alter table sets enable row level security;
create policy own on sets for all using (user_id=auth.uid()) with check (user_id=auth.uid());
