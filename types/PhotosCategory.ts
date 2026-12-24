import { Image } from './Photo'

export type PhotosCategory = {
  id: string
  createdAt: Date
  updatedAt: Date
  publishedAt: Date
  revisedAt: Date
  title: string
  // 一覧・metaタグ用の概要（任意）
  description?: string
  // 詳細ページの本文（任意）
  body?: string
  // 撮影開始日（任意）
  sinceAt?: Date
  feature_image: Image
  photos?: Image[]
}
