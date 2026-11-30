-- Portuguese: grammar lessons pt-g1 … pt-g20 (A1–B2) and vocabulary lessons
-- pt-wx7 … pt-wx11 (money, emergencies, celebrations, media, environment).
-- Content: src/features/learn/content/grammar-pt.ts, src/features/vocabulary/extra-themes.ts
insert into private.learn_entries (id, course_id)
values ('pt-g1', 'pt'), ('pt-g2', 'pt'), ('pt-g3', 'pt'), ('pt-g4', 'pt'), ('pt-g5', 'pt'), ('pt-g6', 'pt'), ('pt-g7', 'pt'), ('pt-g8', 'pt'), ('pt-g9', 'pt'), ('pt-g10', 'pt'), ('pt-g11', 'pt'), ('pt-g12', 'pt'), ('pt-g13', 'pt'), ('pt-g14', 'pt'), ('pt-g15', 'pt'), ('pt-g16', 'pt'), ('pt-g17', 'pt'), ('pt-g18', 'pt'), ('pt-g19', 'pt'), ('pt-g20', 'pt'), ('pt-wx7', 'pt'), ('pt-wx8', 'pt'), ('pt-wx9', 'pt'), ('pt-wx10', 'pt'), ('pt-wx11', 'pt')
on conflict (id) do nothing;
