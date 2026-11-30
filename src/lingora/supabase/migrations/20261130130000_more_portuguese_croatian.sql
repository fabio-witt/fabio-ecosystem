-- Portuguese grammar lessons pt-g21 … pt-g35 (B1–C1) and the new C1 level exam.
-- Also Croatian vocabulary lessons sh-wx6 … sh-wx9 (emergencies, celebrations,
-- media, environment).
-- Content: src/features/learn/content/grammar-pt.ts, src/features/vocabulary/extra-themes.ts
insert into private.learn_entries (id, course_id)
values ('pt-g21', 'pt'), ('pt-g22', 'pt'), ('pt-g23', 'pt'), ('pt-g24', 'pt'), ('pt-g25', 'pt'), ('pt-g26', 'pt'), ('pt-g27', 'pt'), ('pt-g28', 'pt'), ('pt-g29', 'pt'), ('pt-g30', 'pt'), ('pt-g31', 'pt'), ('pt-g32', 'pt'), ('pt-g33', 'pt'), ('pt-g34', 'pt'), ('pt-g35', 'pt'), ('pt-exam-C1', 'pt'), ('sh-wx6', 'sh'), ('sh-wx7', 'sh'), ('sh-wx8', 'sh'), ('sh-wx9', 'sh')
on conflict (id) do nothing;
