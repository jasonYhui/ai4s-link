<script setup lang="ts">
import { computed, ref } from 'vue'
import { DEMO, links, people, type Link } from './people'

/** 关系类型 → 颜色 */
const TYPE_COLOR: Record<Link['type'], string> = {
  师承: '#6d28d9',
  合著: '#0369a1',
  同机构: '#0f766e',
  合作: '#b45309'
}
/** 领域 → 节点颜色 */
const FIELD_COLOR: Record<string, string> = {
  生命科学: '#0f766e',
  材料: '#b45309',
  化学: '#7c3aed',
  天文: '#1d4ed8',
  地球科学: '#0369a1',
  通用: '#475569'
}

const W = 900
const H = 560

/**
 * 确定性力导向布局：初始均匀撒在圆上，跑固定轮次的斥力 + 弹力 + 向心，
 * 不用随机数，保证每次构建出来位置一致（也省掉一个图形库依赖）。
 */
const positions = computed(() => {
  const n = people.length
  const pos: Record<string, { x: number; y: number }> = {}
  people.forEach((p, i) => {
    const a = (i / n) * Math.PI * 2
    pos[p.id] = { x: W / 2 + Math.cos(a) * 210, y: H / 2 + Math.sin(a) * 150 }
  })

  const idx = Object.fromEntries(people.map((p) => [p.id, p]))
  const edges = links.map((l) => ({ ...l, source: l.source, target: l.target }))

  for (let iter = 0; iter < 320; iter++) {
    const alpha = 1 - iter / 320
    // 斥力
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const a = pos[people[i].id]
        const b = pos[people[j].id]
        let dx = a.x - b.x
        let dy = a.y - b.y
        const d2 = dx * dx + dy * dy || 1
        const d = Math.sqrt(d2)
        const f = (11000 * alpha) / d2
        dx /= d
        dy /= d
        a.x += dx * f
        a.y += dy * f
        b.x -= dx * f
        b.y -= dy * f
      }
    }
    // 弹力（把有关系的拉近）
    for (const e of edges) {
      const a = pos[e.source]
      const b = pos[e.target]
      let dx = b.x - a.x
      let dy = b.y - a.y
      const d = Math.sqrt(dx * dx + dy * dy) || 1
      const target = 170
      const f = ((d - target) / d) * 0.35 * alpha
      dx *= f
      dy *= f
      a.x += dx
      a.y += dy
      b.x -= dx
      b.y -= dy
    }
    // 向心 + 边界
    for (const p of people) {
      const v = pos[p.id]
      v.x += (W / 2 - v.x) * 0.003 * alpha
      v.y += (H / 2 - v.y) * 0.003 * alpha
      v.x = Math.max(60, Math.min(W - 60, v.x))
      v.y = Math.max(50, Math.min(H - 50, v.y))
    }
  }
  // 归一化：把仿真结果拉伸到画布可用区域，避免所有点挤在中间
  const xs = people.map((p) => pos[p.id].x)
  const ys = people.map((p) => pos[p.id].y)
  const padX = 90
  const padY = 70
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)
  const spanX = maxX - minX || 1
  const spanY = maxY - minY || 1
  for (const p of people) {
    const v = pos[p.id]
    v.x = padX + ((v.x - minX) / spanX) * (W - padX * 2)
    v.y = padY + ((v.y - minY) / spanY) * (H - padY * 2)
  }
  return pos
})

const selected = ref<string | null>(null)
const hiddenTypes = ref<Set<string>>(new Set())

function toggleType(t: Link['type']) {
  const s = new Set(hiddenTypes.value)
  s.has(t) ? s.delete(t) : s.add(t)
  hiddenTypes.value = s
}

const visibleLinks = computed(() => links.filter((l) => !hiddenTypes.value.has(l.type)))

/** 选中节点的邻居（用于高亮） */
const neighbors = computed(() => {
  if (!selected.value) return null
  const s = new Set<string>([selected.value])
  for (const l of visibleLinks.value) {
    if (l.source === selected.value) s.add(l.target)
    if (l.target === selected.value) s.add(l.source)
  }
  return s
})

const activeEdges = computed(() => {
  if (!selected.value) return new Set<number>()
  const s = new Set<number>()
  visibleLinks.value.forEach((l, i) => {
    if (l.source === selected.value || l.target === selected.value) s.add(i)
  })
  return s
})

const degrees = computed(() => {
  const d: Record<string, number> = {}
  for (const p of people) d[p.id] = 0
  for (const l of visibleLinks.value) {
    d[l.source] = (d[l.source] || 0) + 1
    d[l.target] = (d[l.target] || 0) + 1
  }
  return d
})

const typeList = (Object.keys(TYPE_COLOR) as Link['type'][])

/** 节点半径：连接越多越大，保证两字姓名放得下 */
function RADIUS(id: string) {
  return 16 + Math.min(degrees.value[id] || 0, 6) * 2
}

const detail = computed(() => {
  if (!selected.value) return null
  const p = people.find((x) => x.id === selected.value)
  if (!p) return null
  const rel = visibleLinks.value
    .filter((l) => l.source === p.id || l.target === p.id)
    .map((l) => {
      const otherId = l.source === p.id ? l.target : l.source
      const other = people.find((x) => x.id === otherId)
      return { type: l.type, name: other?.name ?? otherId, org: other?.org ?? '' }
    })
  return { person: p, rel }
})
</script>

<template>
  <section class="pg" aria-label="科研人员关系图谱">
    <p v-if="DEMO" class="pg-demo">
      当前为<strong>演示数据</strong>（人物为虚构），仅用于展示图谱交互；真实人物关系待录入。
    </p>

    <div class="pg-toolbar">
      <span class="pg-legend-title">关系类型</span>
      <button
        v-for="t in typeList"
        :key="t"
        type="button"
        class="pg-chip"
        :class="{ 'is-off': hiddenTypes.has(t) }"
        :style="{ '--c': TYPE_COLOR[t] }"
        @click="toggleType(t)"
      >
        <i class="pg-dot" />{{ t }}
      </button>
      <button v-if="selected" type="button" class="pg-reset" @click="selected = null">取消选中</button>
    </div>

    <div class="pg-canvas">
      <svg :viewBox="`0 0 ${W} ${H}`" class="pg-svg" role="img" aria-label="人物关系图">
        <g>
          <line
            v-for="(l, i) in visibleLinks"
            :key="`e${i}`"
            :x1="positions[l.source].x"
            :y1="positions[l.source].y"
            :x2="positions[l.target].x"
            :y2="positions[l.target].y"
            :stroke="TYPE_COLOR[l.type]"
            :stroke-width="activeEdges.size ? (activeEdges.has(i) ? 2.4 : 0.9) : 1.4"
            :opacity="activeEdges.size ? (activeEdges.has(i) ? 0.95 : 0.12) : 0.45"
            class="pg-edge"
          />
        </g>
        <g>
          <g
            v-for="p in people"
            :key="p.id"
            class="pg-node"
            :class="{ 'is-dim': neighbors && !neighbors.has(p.id) }"
            :transform="`translate(${positions[p.id].x},${positions[p.id].y})`"
            @click="selected = selected === p.id ? null : p.id"
          >
            <circle :r="RADIUS(p.id)" :fill="FIELD_COLOR[p.field]" />
            <circle :r="RADIUS(p.id)" fill="none" stroke="#fff" stroke-width="2.5" />
            <text y="4.5" text-anchor="middle" class="pg-node-label">{{ p.name }}</text>
            <text :y="RADIUS(p.id) + 15" text-anchor="middle" class="pg-node-org">
              {{ p.org }}
            </text>
          </g>
        </g>
      </svg>
    </div>

    <div v-if="detail" class="pg-detail">
      <div class="pg-detail-head">
        <strong>{{ detail.person.name }}</strong>
        <span class="pg-detail-meta">{{ detail.person.role }} · {{ detail.person.org }}</span>
      </div>
      <ul class="pg-detail-list">
        <li v-for="(r, i) in detail.rel" :key="i">
          <span class="pg-rel" :style="{ '--c': TYPE_COLOR[r.type] }">{{ r.type }}</span>
          <span>{{ r.name }}</span>
          <span class="pg-detail-org">{{ r.org }}</span>
        </li>
      </ul>
    </div>
    <p v-else class="pg-hint">点节点看这个人的关系；点上方关系类型可过滤。</p>
  </section>
</template>
