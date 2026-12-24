// これはsupabaseとの連携に必要な情報と処理を
// supabaseという変数に定義しているファイル

import { createClient } from "@supabase/supabase-js";

// .env.localに書いた住所と鍵を読んで、Supabaseへの窓口を1つ作る
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
);