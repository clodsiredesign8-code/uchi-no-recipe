// supabase-jsをインストールしたので、supabaseAPIを通してSupabasestorageと通信できる
// ここでは画像データを送って、storageに登録されたURLの文字列が戻り値として返ってくる関数
// その後、CreateRecipeの引数の1つとなり、DBに登録される

import { Space } from "lucide-react";
import { supabase } from "./supabaseClient";

// バケット名と拡張子は、この一連の処理を通して変わらない設定のため定数で定義
const BUCKET_NAME = "recipe-images";

const EXTENSION_BY_TYPE = {
  "image/jpeg" : "jpg",
  "image/png" : "png",
  "image/webp" : "webp",
};

// ================== 画像をstorageに上げて、公開URLを返す関数を定義 =========================
export async function uploadRecipeImage(imageFile) {
  // 指示1.ブラウザが規定したFileの情報をもとにパスを生成
  const extension = EXTENSION_BY_TYPE[imageFile.type] ?? "jpg";
  const path = crypto.randomUUID() + "." + extension;

  // ★指示2.supabase-jsのメソッドuploadを使ってimageFileをストレージに送り、
  // その結果をawaitで待ってresultに入れる
  const result = await supabase.storage
    .from(BUCKET_NAME)
    .upload(path, imageFile, { contentType: imageFile.type });
  
  // 指示3.結果にエラーがあったらエラーを投げる
  if (result.error) {
    throw result.error;
  }

  // 指示4.結果にエラーがなかった場合は、getPublicUrlを実行した結果を代入
  // すでにかえってきた結果からURL文字列を組み立てるのでawaitは不要
  const publicUrlResult = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(path);

  // 指示5.この関数の戻り値としてURLの文字列のみを返す
  return publicUrlResult.data.publicUrl;
}

// ================== 指定の画像をstorageから削除する関数 =========================
// imageUrlからUUID部分のみを切り出して、それをstorageの関数でremoveする
export async function deleteRecipeImage(imageUrl) {
  if(!imageUrl) {
    return;
  }

  //1. 画像のURLの中で個別のidの手前の目印になる部分をmakerとして定義
  const marker = `/storage/v1/object/public/${BUCKET_NAME}/`;
  // imageUrlの中からmaker部分を探し、その前を0,あとを1番目として
  // 今回は1番目の部分をpathに代入
  const path = imageUrl.split(marker)[1]

  // もし、そもそもなかったら処理を終了
  if(!path) {
    throw new Error('ファイルが見つかりませんでした。');
  }

  // 2.pathに入った文字列をもとにstorage側で削除処理を行う
  const result = await supabase.storage
    .from(BUCKET_NAME)
    .remove([decodeURIComponent(path)]); 

  if (result.error) {
    throw result.error;
  }
}