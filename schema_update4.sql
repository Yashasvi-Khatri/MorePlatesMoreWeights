-- Run this to store AI-estimated caffeine and vitamin intake per meal.
alter table meals add column if not exists caffeine real not null default 0;
alter table meals add column if not exists vitd real not null default 0;
alter table meals add column if not exists vitk real not null default 0;
alter table meals add column if not exists vite real not null default 0;
alter table meals add column if not exists vitc real not null default 0;
