-- Croatian grammar lessons sh-g1 … sh-g15 and Indonesian grammar lessons
-- id-g1 … id-g15 (A1–B1), and Croatian vocabulary lessons sh-wx1 … sh-wx5.
-- Content: src/features/learn/content/grammar-sh.ts, grammar-id.ts, src/features/vocabulary/extra-themes.ts
insert into private.learn_entries (id, course_id)
values ('sh-g1', 'sh'), ('sh-g2', 'sh'), ('sh-g3', 'sh'), ('sh-g4', 'sh'), ('sh-g5', 'sh'), ('sh-g6', 'sh'), ('sh-g7', 'sh'), ('sh-g8', 'sh'), ('sh-g9', 'sh'), ('sh-g10', 'sh'), ('sh-g11', 'sh'), ('sh-g12', 'sh'), ('sh-g13', 'sh'), ('sh-g14', 'sh'), ('sh-g15', 'sh'), ('id-g1', 'id'), ('id-g2', 'id'), ('id-g3', 'id'), ('id-g4', 'id'), ('id-g5', 'id'), ('id-g6', 'id'), ('id-g7', 'id'), ('id-g8', 'id'), ('id-g9', 'id'), ('id-g10', 'id'), ('id-g11', 'id'), ('id-g12', 'id'), ('id-g13', 'id'), ('id-g14', 'id'), ('id-g15', 'id'), ('sh-wx1', 'sh'), ('sh-wx2', 'sh'), ('sh-wx3', 'sh'), ('sh-wx4', 'sh'), ('sh-wx5', 'sh')
on conflict (id) do nothing;
