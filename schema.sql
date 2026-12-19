create table meals(id bigint generated always as identity primary key, user_id uuid not null default auth.uid(), day date not null, name text not null,
 kcal real, protein real, carbs real, fat real, fiber real, calcium real, iron real, potassium real, magnesium real, zinc real, sodium real);
create table workouts(id bigint generated always as identity primary key, user_id uuid not null default auth.uid(), day date not null, name text not null, minutes real, kcal real);
create table profile(user_id uuid primary key default auth.uid(), weight real, height real, age real, surplus real, activity real);
alter table meals enable row level security; alter table workouts enable row level security; alter table profile enable row level security;
create policy own on meals for all using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy own on workouts for all using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy own on profile for all using (user_id=auth.uid()) with check (user_id=auth.uid());
create table sets(id bigint generated always as identity primary key, user_id uuid not null default auth.uid(), day date not null, workout text not null default '', exercise text not null,
 set_idx int not null default 0, set_type text, weight_kg real, reps real, rpe real, unique(user_id,day,workout,exercise,set_idx));
alter table sets enable row level security;
create policy own on sets for all using (user_id=auth.uid()) with check (user_id=auth.uid());
