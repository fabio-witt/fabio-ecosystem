-- December 2026, round 8: one more B1 unit for Greek, Japanese, Chinese, Arabic (src/features/learn/content/december-2026-h.ts).
insert into private.learn_entries (id, course_id)
values ('el-x1', 'el'), ('el-x2', 'el'), ('el-x3', 'el'), ('el-x4', 'el'), ('el-x5', 'el'), ('ja-x1', 'ja'), ('ja-x2', 'ja'), ('ja-x3', 'ja'), ('ja-x4', 'ja'), ('ja-x5', 'ja'), ('zh-x1', 'zh'), ('zh-x2', 'zh'), ('zh-x3', 'zh'), ('zh-x4', 'zh'), ('zh-x5', 'zh'), ('ar-x1', 'ar'), ('ar-x2', 'ar'), ('ar-x3', 'ar'), ('ar-x4', 'ar'), ('ar-x5', 'ar')
on conflict (id) do nothing;
