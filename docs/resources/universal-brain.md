---
title: Universal Brain Model
description: Meta FAIR 的脑信号基础模型，一个模型读 EEG、MEG、颅内脑电、fMRI 和 fNIRS 五种记录，可提取特征或微调做脑解码研究。
category: 模型
thumbChar: U
logo: ''
thumbTone: model
access: free
quota: 代码 MIT · 权重 CC BY-NC 4.0 · 无需申请
quotaNote: 仅限非商业研究，不可用于临床
source: Meta FAIR
verified: "2026-12-14"
officialUrl: https://github.com/facebookresearch/universal-brain
officialLabel: 打开 GitHub
steps:
  - label: 先跑教程
    text: 仓库里有 5 个 <a href="https://github.com/facebookresearch/universal-brain#tutorials" target="_blank" rel="noopener">Colab 教程</a>，分别演示 MEG/EEG、颅内脑电、fNIRS 和 fMRI 解码，用 Tiny 版在 CPU 上几分钟能跑完
  - label: 安装
    text: 需要 Python 3.12 及以上，运行 <code>pip install universal-brain</code>；第一次使用时权重会从 Hugging Face 自动下载，不用登录
  - label: 提取特征
    text: 用 <code>load_processor</code> 和 <code>load_encoder</code> 加载，尺寸选 <code>xtiny</code> / <code>tiny</code> / <code>small</code> / <code>base</code>，设备选 <code>eeg</code>、<code>meg</code>、<code>ieeg</code>、<code>fnirs</code> 或 <code>fmri</code>，输出可以接线性探针或微调
  - label: 对比评测
    text: 装 <code>neuralbench</code> 后可以在 NeuralBench 上和其他模型比较，用 <code>--checkpoint</code> 换尺寸
---

<ResourceHeader />

## 是什么

Universal Brain Model 是 Meta FAIR 2026-12-09 开源的脑信号基础模型。它用一个模型处理五种人脑记录：脑电（EEG）、脑磁（MEG）、颅内脑电（iEEG）、功能磁共振（fMRI）和功能近红外（fNIRS），每种设备有自己的输入层。论文里的预训练数据是 526 项公开研究、约 11.3 万小时、3.8 万多名受试者，训练方式是遮住 75% 的脑信号片段让模型补全，同时预测受试者当时看到或听到的刺激。在 NeuralBench（74 个任务，对比 60 个模型）上，论文报告的大号版本在五种设备上都拿到最高总分。论文 PDF 放在 [GitHub 仓库](https://github.com/facebookresearch/universal-brain/blob/main/paper/universal_brain_model.pdf)里。

已发布四个尺寸：xtiny（1.6M）、tiny（5.3M）、small（21M）、base（85M），括号里是编码器参数量。

## 适合场景

- 从 EEG、MEG、fMRI 等研究数据里提取通用特征，再接一个小分类器做解码
- 标注数据少的脑解码任务，用预训练模型微调
- 在 NeuralBench 上和已有的脑信号模型做对比

## 限制与注意事项

- 代码是 MIT，权重是 CC BY-NC 4.0，只能用于非商业用途
- 已发布的 v0.1 检查点只用了一部分预训练数据；论文里五个设备都排第一的是 308M 参数的 large 版，large 版和更新的检查点官方写的是「coming soon」
- 模型卡明确排除：临床诊断、监测或对个人做任何决定；推断个人的特质、精神状态或健康状况；未在目标人群、设备和任务上验证就直接使用
- 只用公开的人类脑记录训练，不含动物数据，也没有钙成像、单神经元放电这类细胞级测量
- 不同任务、不同设备之间性能差异很大，只有一个预训练随机种子；论文里的临床评估都是回顾性的
