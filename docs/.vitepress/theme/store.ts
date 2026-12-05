import { reactive } from 'vue'

/** 首页 hero 与资源列表共享的筛选状态：hero 里点分类/搜索，下方列表同步 */
export const resFilter = reactive<{ topic: string | null; keyword: string }>({
  topic: null,
  keyword: ''
})
