-- Run this to enable Bulk / Maintain / Cut goal modes. Existing users default to 'bulk' with no behaviour change.
alter table profile add column if not exists goal text default 'bulk';
alter table profile add column if not exists deficit real default 500;
