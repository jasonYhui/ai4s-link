<script setup lang="ts">
/**
 * 栏目页底部的「收录标准 + 投稿」两块，和竞赛、会议、期刊、模型等页同一套版式。
 * 在 markdown 里直接用：<PageRules title="收录标准" :rules="[...]" :fields="[...]" submit="…" template="3-skill.yml" />
 * 用了它的页面记得在 frontmatter 写 discuss: false，免得底部再出一个通用讨论框。
 */
const props = defineProps<{
  /** 规则区标题，默认「收录标准」 */
  title?: string
  rules: { t: string; d: string }[]
  /** 规则下方的小字补充 */
  footnote?: string
  /** 投稿区标题，默认「投稿时请写清这几项」 */
  submitTitle?: string
  fields: string[]
  /** 投稿按钮文字 */
  submit: string
  /** .github/ISSUE_TEMPLATE 里的模板文件名；不给就打开模板选择页 */
  template?: string
}>()

const repo = 'https://github.com/jasonYhui/ai4s-link'
const submitUrl = props.template ? `${repo}/issues/new?template=${props.template}` : `${repo}/issues/new/choose`
</script>

<template>
  <div class="col page-rules">
    <section class="col-sec">
      <h2 class="col-h">{{ title || '收录标准' }}</h2>
      <ol class="col-rules">
        <li v-for="(r, n) in rules" :key="r.t">
          <span class="col-n">{{ n + 1 }}</span>
          <b>{{ r.t }}</b>
          <span>{{ r.d }}</span>
        </li>
      </ol>
      <p v-if="footnote" class="col-footnote">{{ footnote }}</p>
    </section>

    <section class="col-submit">
      <div>
        <h2>{{ submitTitle || '投稿时请写清这几项' }}</h2>
        <ul>
          <li v-for="f in fields" :key="f">{{ f }}</li>
        </ul>
      </div>
      <div class="col-actions">
        <a class="col-btn" :href="submitUrl" target="_blank" rel="noopener">{{ submit }}</a>
        <a class="col-btn is-ghost" :href="`${repo}/discussions`" target="_blank" rel="noopener">先去论坛聊聊</a>
      </div>
    </section>
  </div>
</template>
