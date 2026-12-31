// ここはsupabase-jsライブラリをインストールしたことで、supabaseと通信できるようになったため、
// supabase-jsのルールに則ってsupabaseAPIを通したDBとの連携の処理を行う関数を定義している

import { supabase } from "./supabaseClient.js";

// =============================== 準備 ============================
// resultで返ってきた内容をReact側のキャメルケースにあてはめるための補足的な処理の関数を先に定義------
function toRecipe(row) {
  return {
    id: row.id,
    groupId: row.group_id,
    title: row.title,
    // DBのimage_urlのテキスト（=storageImageUrl）をimageUrlに入れる
    imageUrl: row.image_url ?? "",
    // one_lineがnullなら??の後に書かれている内容にする
    oneLine: row.one_line ?? "",
    ingredients: row.ingredients ?? [],
    steps: row.steps ?? [],
    memo: row.memo ?? "",
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// =============★1.Create処理の関数createRecipe：レシピをDBに登録する処理を定義 ================
export async function createRecipe({
  title,
  oneLine,
  ingredients,
  steps,
  memo,
  imageUrl,
}) {
  // ------------------- 1.指示書を具体的に分解して記述 -------------------
  // 指示1.データベースへ入れる形に整える
  const recipeToInsert = {
    title: title,
    one_line: oneLine || null,
    ingredients: ingredients,
    steps: steps,
    memo: memo || null,
    // image_url列の値にはimageUrl（CreatePageでstorageImageUrlを代入したもの）を入れる
    image_url : imageUrl || null
  };
  // 指示2.supabaseのレシピテーブルをrecipeTableと定義
  const recipesTable = supabase.from("recipes");
  // 指示3.recipeTableにrecipeToInsert（引数のまとまり）をinsertする指示をinsertQueryと定義
  const insertQuery = recipesTable.insert(recipeToInsert);
  // 指示4.insertQueryした行のデータを取り出す指示をselectQueryと定義
  const selectQuery = insertQuery.select();
  // 指示5.返ってくるデータを1つのオブジェクトにする指示をsingleQueryと定義
  // （insertは複数同時にもできるため結果が配列で返ってくるため、0番目だけのものを1つのオブジェクトにする）
  const singleQuery = selectQuery.single();

  // ------------------- 2.メインの処理.組み立てた2~5の指示をsupabaseへ送り、その結果をresultに代入-------
  // 非同期処理のため、返事が返ってくるまで待ち、結果が返ってきたらresultに代入される
  // supabaseからの返事のルールとしてdataとerrorが返ってくる
  // dataの中にはselect()で取り出したinsertしたレシピの内容が入っている
  const result = await singleQuery;

  // -------------3.resultの結果によって処理を変える--------
  // もしエラーがあったら、エラーを投げる
  if (result.error) {
    throw result.error;
  }

  // エラーがなく成功していれば、Reactプロジェクト側で使われている単語にDBの値をそれぞれ入れて1つのオブジェクトとして返す
  return toRecipe(result.data);
}

// =============★2.Read機能の関数：getRecipeById：IDでレシピを1件取得する処理を定義 ================
export async function getRecipeById(id) {
  const result = await supabase
    .from("recipes")
    // *:すべての列を選択
    .select("*")
    // id列の値が引数のidと一致するもののみに絞り込み
    .eq("id",id)
    // 配列で返ってくるため1つのオブジェクトにする
    .single();

    // もしエラーが存在したらそのエラーを次の処理に投げ、ここで処理を終わらせる
    if(result.error) {
      throw result.error;
    }

    // errorがなければオブジェクトにtoRecipe処理を行う
    return toRecipe(result.data);
}

// =============★3.Read機能の関数：getRecipes：レシピを全件取得する処理を定義 ================
export async function getRecipes() {
  const result = await supabase
    .from("recipes")
    .select("*")
    // 第一引数で基準を指定（今回はcreated_atで作成日時）
    // 第二引数で昇順かどうか（今回はfalseで降順なので新しい順になる）
    .order("created_at", { ascending: false });

  if (result.error) {
    throw result.error;
  }

  // select("*")によりすべてのレシピが配列で返ってくるため、
  // その配列をもとにそれぞれtoRecipeした新しい配列を返す
  return result.data.map((row) => toRecipe(row));
}

// =============★4.Update機能の関数：updateRecipe：指定idのレシピの中身を上書き ================
export async function updateRecipe(id, recipeValues) {
  // 結果として更新した内容を返す
  const result = await supabase
    .from("recipes")
    .update({
      title: recipeValues.title,
      one_line: recipeValues.oneLine,
      ingredients: recipeValues.ingredients,
      steps: recipeValues.steps,
      memo: recipeValues.memo,
      image_url: recipeValues.imageUrl || null
    })
    .eq("id", id)
    .select()
    .single();
  
  if (result.error) {
    throw result.error;
  }

  return toRecipe(result.data);
}

// =============★5.Delete機能の関数：deleteRecipe：指定idのレシピを削除 ================
// 削除は消した後に返すものはない
export async function deleteRecipe(id) {
  const result = await supabase
    .from("recipes")
    .delete()
    .eq("id", id)

  if (result.error) {
    throw result.error;
  }
}