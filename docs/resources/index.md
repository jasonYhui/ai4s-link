---
title: 科研资源
description: 资源库已移到首页
head:
  - - meta
    - name: robots
      content: noindex
  # 资源库已整体搬到首页，这里只做跳转，保留旧链接可达
  # JS 跳转为主（meta refresh 在部分环境下不触发，实测线上无效），meta 与正文链接兜底
  - - script
    - {}
    - location.replace('/')
  - - meta
    - http-equiv: refresh
      content: 0; url=/
  - - link
    - rel: canonical
      href: /
aside: false
discuss: false
---

资源库已移到[首页](/)。
