# AGENTS.md — 「うちのレシピ」開発ガイド（Codex向け）

最終更新：2026年12月25日

## 1. 概要

### アプリについて

- **名前**：「うちのレシピ」
- **内容**：家族だけの閉じたグループで、家庭のオリジナルレシピ（うちの味）を記録・管理し、家族間で共有・引き継いでいくためのWebアプリ
- **最終的な公開範囲**：レシピの公開範囲は家族グループ内のみ。一般公開を目的にしたアプリではない
- **現在の公開状態**：転職活動で開発状況を見てもらうため、デモとしてVercelに公開中。正式な認証とアクセス制限は未実装で、デモ用DBを共有している
- **デモURL**：https://uchi-no-recipe-eight.vercel.app/
- **開発者**：新井 麻衣（作業療法士からIT/Web・デザイン方向へ転職活動中。React学習中）

### 技術構成

- React 19 + Vite + JavaScript（**TypeScriptではない**）
- React Router（ルーティング）
- Supabase（PostgreSQL、将来的にAuth）
- supabase-js（ReactからSupabaseへ接続するライブラリ）
- CSS Modules
- アイコンは lucide-react
- デプロイ先：Vercel（`vercel.json` でSPAフォールバック設定済み：全パスを `/index.html` へ rewrite）
- GitHub：`clodsiredesign8-code/uchi-no-recipe`

### 現在のフェーズ

現在は、フロントエンド試作から進み、Supabaseと接続してレシピCRUDを実装している段階。

- フロントエンドの主要画面と共通コンポーネントは実装済み
- SupabaseプロジェクトとReactアプリの接続は完了
- レシピ作成画面から、料理名・ひとこと・メモをSupabaseへ保存できる
- 材料・作り方の入力、一覧・詳細のDB取得、編集・削除はこれから実装する
- Supabase Authによる匿名ログインとRLSの締め直しは、CRUD完成後に実装する

### 当面の目標

主要ユーザーストーリー **「ログイン → 一覧 → 作成 → 詳細 → 編集・削除」** を、Supabaseのデータで完結させること。

その後、Supabase Authの匿名ログインを導入し、RLSを締め直して公開状態を整える。

### 学習カリキュラムの現在地

DB学習は、みゅーちゃんと作った「うちのレシピDBカリキュラム」に沿って進めている。

- 第1〜6章：完了
  - Supabaseの全体像、プロジェクト作成、接続、テーブル作成、`recipesApi.js` の `createRecipe`、`RecipeForm` 最小版まで完了
- 第6.5章：完了
  - 公開のための最低限のDB設定として、本番用DBの分離、Vercelへの環境変数設定、レシピ登録100件上限を設定
- 第7章：次に進める
  - `IngredientRow` と `StepRow` を作り、材料・作り方の行を追加・削除・編集できるようにする
- 第8章：保存後の遷移、保存中表示、保存失敗時の画面表示
- 第9章：レシピ一覧・詳細をSELECTする
- 第10章：編集UPDATE・削除DELETEを実装する
- 第11章：CRUDを通しで確認する
- 第12章：Supabase Authで匿名ログインを付ける
- 第13章：RLSを締め直す
- 第14章：Vercel公開確認とREADMEの最終整理

章の範囲を守り、次章の内容を先取りして混ぜないこと。

## 2. 現在の実装状況

### 実装済み

- デモ用ログインとルートガード
- Header、HamburgerMenu、Footer、AppLayout
- PageTitle
- ActionButton、LinkButton
- FormField、TextInput、Textarea
- レシピ一覧・詳細画面（現在はダミーデータ表示）
- ReactionButton
- `src/lib/supabaseClient.js`
- `src/lib/recipesApi.js`
  - `toRecipe`：DBの行をReact側で使う形へ変換する
  - `createRecipe`：レシピをSupabaseへINSERTする
- `RecipeForm` 最小版
  - 料理名・ひとこと・メモを入力できる
  - 料理名が空の場合はエラー表示する
  - 入力値を親ページへ渡す
- `RecipeCreatePage`
  - `handleCreateRecipe` から `createRecipe` を呼び、Supabaseへ実際に保存できる
  - 保存成功時はConsoleに「保存できたレシピ」と保存内容を出す
- 本番用Supabase DBと開発用Supabase DBの分離
- Vercelへの本番用DB環境変数設定
- 本番用DBのレシピ登録100件上限
- `supabase/schema.sql` へのDB構成と100件上限設定の記録
- READMEの現在の開発状況への更新

### 未実装・これから作るもの

- 材料・作り方の入力欄
  - `IngredientRow` と `StepRow` のフォルダはあるが、中身は第7章で作る
  - 現在は材料・作り方とも空配列 `[]` で保存している
- 保存後の詳細・一覧への遷移
- 保存中表示と二重送信防止
- 保存失敗時の画面表示
- レシピ一覧・詳細のDB取得
- レシピ編集・削除
- Supabase Authによる匿名ログイン
- RLSの正式設定
- 写真、検索、お気に入りなどの拡張機能

## 3. データベースの現在の設計

### テーブル

現在のDBは、学習をシンプルにするため最小構成にしている。

#### `family_groups`

- 家族グループ用テーブル
- 現在は固定IDの「うちの家族」を1行だけ入れている
- 固定ID：`11111111-1111-1111-1111-111111111111`

#### `recipes`

現在の列は次の9列。

- `id`
- `group_id`
- `title`
- `one_line`
- `ingredients`
- `steps`
- `memo`
- `created_at`
- `updated_at`

設計上の決めごと：

- 家族グループは1つだけ作る
- `recipes.group_id` には固定グループIDが自動で入る
- `owner_id` と `is_sample` は持たない
- サンプルレシピも守らず、全員が自由にCRUDできる前提
- 材料は `ingredients` に `[{ name, amount }]` の形で保存する
- 作り方は `steps` に `["工程1", "工程2"]` の形で保存する
- 料理名とひとことは各20文字以内
- SQLはSupabaseに合わせて小文字で統一する
- DB構成を変更したら、Supabase側だけでなく `supabase/schema.sql` も一緒に更新する

### 現在のセキュリティ状態

- `recipes` はRLSを有効化している
- ただし現在は学習用の一時ポリシー `dev_only_all` により、未ログインでも誰でもCRUDできる
- 公開デモではこのリスクを理解した上で公開している
- 最低限の対策として、本番用DBを開発用DBと分け、レシピ登録を100件上限にしている
- 大事なレシピや個人情報は入れない
- CRUD完成後に、Supabase Authの匿名ログインとRLSの締め直しを行う

### 100件上限

本番用DBには、レシピをINSERTする前に件数を数え、100件以上なら登録を止める仕組みが入っている。

- トリガー関数：`check_recipes_limit`
- トリガー：`recipes_limit_trigger`
- 設定SQLは `supabase/schema.sql` の末尾に記録済み
- 確認用SQLはSupabase側に `check_recipes_limit` という名前で保存している
- 確認用SQLは `schema.sql` には載せない

## 4. ブランチとPRの進め方

ブランチは細かく分けすぎず、大きなまとまりで作る。

- `feat/supabase-client`
  - DBの最初の設定、Supabase接続、レシピ保存確認まで
  - mainへマージ済み
- `feat/recipe-crud`
  - 第7〜11章
  - 材料・作り方、保存後の動き、一覧・詳細取得、編集・削除、CRUD通し確認まで
  - 現在作るブランチ
- `feat/supabase-auth-rls`
  - 第12〜13章
  - 匿名ログインとRLSの締め直し

PRは章や作業のまとまりごとに分ける。PRをmainへマージした後も、同じ大きなブランチを使い続けて次の作業を積み、またPRを作る形でよい。

Git操作は、開発者が明示的に頼んだときだけ行う。PR作成とマージは基本的に開発者本人が行う。

## 5. 資料のパス

- 開発ルール：`docs/rules/development-guidlines.md`
- 要件定義書：`docs/requirements/uchi-no-recipe-requirements.md`
- 画面設計書：`docs/design/uchi-no-recipe-screen-specification.md`
- DB構成：`supabase/schema.sql`
- デザインカンプ（Figma）：https://www.figma.com/design/RGzHN2k6q5UGd7QUgAaKqj/%E3%81%86%E3%81%A1%E3%81%AE%E3%83%AC%E3%82%B7%E3%83%94?node-id=398-11402&t=PZAvHM33LWbks6Sm-1
- スタイルガイドライン：`src/styles`

パスはWindows形式の `\` ではなく、`/` で書く。

## 6. 開発者との進め方

詳細なルールは `docs/rules/development-guidlines.md` を参照すること。特に重要なのは次の点。

- その回の指示で明示的に頼まれない限り、コードを書いたり編集したりしない
- 「教えて」「相談したい」「どう思う？」は、コード編集の許可ではない
- 基本の進め方は「教えてもらって、開発者本人が書く」こと
- いきなり作業を始めず、まず全体の作業イメージと触るファイルを提示し、認識合わせをする
- 1ステップずつ進め、一度に大量のコードや複数ファイルの変更をまとめて提示しない
- 説明は日本語で、React学習中の初学者にも分かる言葉で書く
- 開発者は、新しい概念を自分の言葉で言語化してコードにコメントとして書く学習法を取っている。そのコメントの意図を尊重し、勝手に消したり書き換えたりしない
- コメントの添削では、開発者の版をベースに、解釈が違う場所を指摘し、どう言い換えたらよいかも明示する
- 分からない点や曖昧な点は、推測で進めず質問して確認する
- 指示された範囲を超える提案・機能追加・リファクタリングはしない。重要な見落としに気づいたときだけ短く伝える
- 新しいライブラリを追加しない。必要な場合は理由を説明して許可を取る
- TypeScriptにしない。JavaScript（`.jsx`）のまま書く

## 7. コードとデザインのルール

- 既存の共通コンポーネントと既存のデザインを流用し、新しい流儀を持ち込まない
- import順は次の順に統一し、まとまりごとに空行を入れる
  1. Reactからの読み込み
  2. データとコンテキスト
  3. ページコンポーネント、共通コンポーネント
  4. 固有コンポーネント
  5. module.css
- モバイルファーストで書き、768px以上をメディアクエリで指定する
- 縦並びは既存コードに合わせて `display: flex; flex-direction: column;` を使う
- 余白は親の `gap` と `src/styles/spacing.css` の変数で管理する
- フォントは `src/styles/typography.css` を利用し、クラス名で指定する
- CSSは、クラスを使っているコンポーネントのmodule.cssに書く
- コードを提示するときは、どのファイルなのか見出しで明示する
- 同じ名前のものが複数箇所に出るときは、置き場所と持ち主を明示して区別する

## 8. 環境変数と秘密情報

使用している環境変数名は次の4つ。

```env
VITE_GUEST_EMAIL=
VITE_GUEST_PASSWORD=
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

- `VITE_` で始まる変数はブラウザが読める状態になる
- Supabaseのpublishable keyは公開前提の鍵として使う
- Supabaseのsecret keyは、フロントエンド、GitHub、`VITE_` 環境変数に入れない
- `.env.local` はGitに入れない
- 本番で必要な値はVercel側に設定し、設定後は再デプロイが必要

## 9. 将来の構想

現在のCRUDとAuth・RLSが完成した後に検討するもの。

- 写真登録
- レシピ検索
- お気に入り
- リアクションのDB保存
- 家族グループへの招待
- AIレシピ提案
- 外部リンクや画像からのレシピ作成
- PDF出力

将来の構想を、現在の章や作業へ先取りして混ぜないこと。
