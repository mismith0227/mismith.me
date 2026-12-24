# Changelog

## Unreleased

### Changed

- Series を Photos に統合
  - Photos 一覧ページのデザインを旧 Series 一覧のデザイン（`PhotoOverview` + タイトル・本文・Read more）に変更
  - Photos 詳細ページでメイン画像・本文（`body`）・撮影開始日（`sinceAt`）を表示
  - `description` を詳細ページの meta description に使用（未設定時はタイトルから生成）
  - `PhotosCategory` 型に `description` / `body` / `sinceAt`（任意）を追加
  - `PhotoOverview` のリンク先を `href` プロパティで指定する形に変更
  - ナビゲーションから Series を削除、トップの「View More」のリンク先を `/photos` に変更
  - `/series`・`/series/:category` を `/photos`・`/photos/:category` へ恒久リダイレクト

### Removed

- `src/app/series/` および `types/SeriesCategory.ts`
