-- Run this to enable caffeine and vitamin tracking in Water & supps.
alter table supps add column if not exists caffeine int not null default 0;
alter table supps add column if not exists vitamin boolean not null default false;
