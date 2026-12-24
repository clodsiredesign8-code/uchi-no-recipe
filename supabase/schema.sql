-- =========== 1.1つの家族グループ用のテーブルを作成 ====================
-- -1-1.テーブルを作成
create table public.family_groups (
  -- idはuuid型でprimarykeyにする
  id uuid primary key,
  -- nameは文字列で空ではいけない。
  name text not null,
  -- タイムスタンプは指定がなければ今の日時にする
  created_at timestamptz not null default now()
);

-- 1-2.1行目のグループを作成
insert into public.family_groups (id, name)
values ('11111111-1111-1111-1111-111111111111', 'うちの家族')
-- idが被ったら何もしない指示
on conflict (id) do nothing;

-- 1-3.セキュリティ設定:RLSを有効化
alter table public.family_groups enable row level security;

-- 1-4.権限を設定:家族グループは開発者側で1グループのみ作っておく
revoke select, insert, update, delete
  on table public.family_groups from anon, authenticated;

-- ============= 2.レシピテーブルを作成 =====================
create table public.recipes (
  -- 2-1.id列をuuid型にしてprimarykeyにする。値は自動で作る。
  id uuid primary key default gen_random_uuid(),

  -- 2-2. group_idの設定
  group_id uuid not null
    default '11111111-1111-1111-1111-111111111111'
    references public.family_groups(id),

  -- 2-3.タイトル・ひとこと・材料・手順・メモの設定
  title text not null check (char_length(title) between 1 and 20),
  one_line text check (char_length(one_line) <= 20),
  ingredients jsonb not null default '[]'::jsonb,
  steps jsonb not null default '[]'::jsonb,
  memo text,

  -- 2-4.タイムスタンプについて
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- =============== 3.レシピテーブルのセキュリティ設定 ====================
-- 3-1.RLSの有効化
alter table public.recipes enable row level security;

-- 3-2.学習用の一時設定（誰でもCRUDできるようにしておく）
grant select, insert, update, delete
  on table public.recipes to anon, authenticated;

-- 3-3.RLSのポリシーを設定：レシピのテーブルはすべての操作を、すべての人に、許可する
create policy "dev_only_all"
  on public.recipes
  for all
  to anon, authenticated
  -- 過去に作ったものを使うもOK
  using (true)
  -- 新しくテーブルに入れる確認もOK
  with check (true);

-- ============ 4.将来のためにgroup_idで検索しやすくしておく ============
create index recipes_group_id_idx
  on public.recipes(group_id);

-- 5.初期データのサンプルレシピを作成
insert into public.recipes(title, one_line, ingredients, steps, memo)
values (
  'サンプルの味噌汁',
  'まずはこれ',
  '[{"name":"味噌","amount":"大さじ2"},
    {"name":"豆腐","amount":"1/2丁"}
  ]'::jsonb,
  '["水を沸かす","豆腐を入れる","味噌を溶く"]'::jsonb,
  '初期データです。自由に編集削除して大丈夫です。'
);