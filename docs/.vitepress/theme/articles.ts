/**
 * 海外 AI4S 文章的中文翻译索引
 *
 * 每条对应一篇文章，正文放在 docs/articles/<slug>.md。
 * 收录原则见 /articles/ 页面：必须给出原文链接与作者/译者，译文不得删改原意。
 */
export interface Article {
  /** 也用作正文页的文件名 */
  slug: string
  /** 中文译名 */
  title: string
  /** 原文标题，保留原样，便于核对 */
  originalTitle: string
  /** 原文出处：期刊 / 媒体 / 机构 */
  source: string
  /** 原文发表时间 YYYY-MM */
  date: string
  /** 原文链接 */
  originalUrl: string
  /** 译者署名 */
  translator: string
  /** 主题标签 */
  tags: string[]
  /** 一句话导读，写清楚这篇文章讲了什么 */
  summary: string
}

export const articles: Article[] = []
