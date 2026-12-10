---
name: develop-method
description: 開発中のチャットの最初に指示し、ルールの再確認、手順の確認を行う。
---

# 開発手順　
##　ルールの再確認
- docs\rules\development-guidlines.md　を確認し、このチャットでは遵守する

## 初期状態
- プルリクエストのマージが終わり、ブランチが削除されたとこから

## 前ブランチの処理
### ターミナルにて
- 未コミットがある場合は作業を停止して指示を仰ぐ
- ⑴main branchへ移動 : git switch main
- ⑵GitHubの最新の状態を取得： git pull origin main
- ⑶反映をgit statusで確認し、不要なブランチを削除　：　git branch -d 不要なブランチ名


## ブランチ名を考える
指示の後にある内容に合わせてブランチを考え、チャットで返す

許可が出たら、そのブランチを作成し移動する

## 
