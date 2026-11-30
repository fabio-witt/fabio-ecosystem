-- Portuguese lessons pt-g36 … pt-g54 (B2–C2) and the new C2 exam: the course reaches 100.
-- Content: src/features/learn/content/grammar-pt.ts
insert into private.learn_entries (id, course_id)
values ('pt-g36', 'pt'), ('pt-g37', 'pt'), ('pt-g38', 'pt'), ('pt-g39', 'pt'), ('pt-g40', 'pt'), ('pt-g41', 'pt'), ('pt-g42', 'pt'), ('pt-g43', 'pt'), ('pt-g44', 'pt'), ('pt-g45', 'pt'), ('pt-g46', 'pt'), ('pt-g47', 'pt'), ('pt-g48', 'pt'), ('pt-g49', 'pt'), ('pt-g50', 'pt'), ('pt-g51', 'pt'), ('pt-g52', 'pt'), ('pt-g53', 'pt'), ('pt-g54', 'pt'), ('pt-exam-C2', 'pt')
on conflict (id) do nothing;
