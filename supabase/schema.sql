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

-- ====================== 2.レシピテーブルを作成 =========================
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

-- =================== 3.レシピテーブルのセキュリティ設定 ========================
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

-- =============== 4.将来のためにgroup_idで検索しやすくしておく ============
create index recipes_group_id_idx
  on public.recipes(group_id);

-- ============= 5.初期データのサンプルレシピを作成 ================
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

-- ========== 6.レシピテーブルの登録の上限を100件にする設定を追加 ==========
-- やっていること：insert時に発動するトリガーを設定。そのトリガーの処理がcheck_recipes_limit()という関数

-- ----------- 準備：check_recipes_limitという関数を定義 -------------------
create or replace function public.check_recipes_limit()
-- 宣言1：戻り値として最後になにか（trigger）を返すトリガー用関数であることを宣言
returns trigger
-- 宣言2：中身の処理をplpgsqlで書くとこを宣言
language plpgsql

-- 関数の処理を定義
as $$
begin
  -- 処理1：同時に登録されても順番に処理させる
  perform pg_advisory_xact_lock(hashtext('recipes_limit'));

  -- 処理2：100件以上の場合は上限に達したことを伝える
  if (select count(*) from public.recipes) >= 100 then
    raise exception 'recipe limit reached';
  end if;

  -- 処理3：処理2が起きなければ新しく入れる行をそのまま通す
  return new;
end;
$$;

-- ------------------ここからがトリガー関数の定義 -------------------
-- 2回目以降で実行した時にすでにこのtriggerがあれば古いtriggerは消す指示
drop trigger if exists recipes_limit_trigger on public.recipes;

-- recipes_limit_triggerというトリガーを作る
create trigger recipes_limit_trigger
-- レシピテーブルに新しい行を入れる前にそのトリガーを置く
before insert on public.recipes
for each row

execute function public.check_recipes_limit();


-- =====================
-- ここからStorage
-- =====================

-- ============ 0.レシピ画像用のバケット（公開・5MBまで・画像形式だけ）=============
-- 実際は2026-12-30にダッシュボードのStorage画面（GUI）のNew bucketから作成した。作り直し用に、同じ設定をSQLでも残す。
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'recipe-images',
  'recipe-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

-- ================== 1.supabaseは初期状態では許可ルールがない状態のため、最初に許可ルールを作る。========================
-- 1-1.select用
create policy "dev_only_recipe_images_select"
-- ストレージのすべてのオブジェクトを対象に
on storage.objects
-- 見る・取得するに対して
for select
-- あるものを操作する場合
using (bucket_id = 'recipe-images');

-- 1-2.insert用
create policy "dev_only_recipe_images_insert"
on storage.objects
for insert
-- 新しく入れる場合
with check (bucket_id = 'recipe-images');

-- 1-3.update用
create policy "dev_only_recipe_images_update"
on storage.objects
for update
-- あるものを操作する場合
using (bucket_id = 'recipe-images')
-- 新しく入れる
with check (bucket_id = 'recipe-images');

-- 1-4.delete用
create policy "dev_only_recipe_images_delete"
on storage.objects
for delete
-- あるものを操作する場合
using (bucket_id = 'recipe-images');

-- =========================== 2.レシピテーブルに画像のURLの列を足す =============================
-- recipesテーブルを変更
alter table recipes
-- 存在しなかったら、テキスト型のimage_urlという列を足す
add column if not exit image_url text;