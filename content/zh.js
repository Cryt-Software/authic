// ─────────────────────────────────────────────────────────────────────────────
//  AUTHIC PITCH DECK — CHINESE CONTENT (简体中文)
//  只需编辑此文件即可更新中文文本。请勿修改 deck-short-zh.html。
// ─────────────────────────────────────────────────────────────────────────────
window.CONTENT = {

  meta: {
    lang:     'zh-CN',
    dir:      'ltr',
    font:     'Noto Sans SC',
    numerals: 'western',                   // 'western' | 'arabic'
    title:    'Authic — 爱尔兰酒吧招募方案'
  },

  // ── 第 1 张：封面 ─────────────────────────────────────────────────────────
  cover: {
    headline:       '将顾客互动<br>转化为持续营收',
    sub:            '专为您打造的忠诚度平台——提升回头率、<br>客均消费与顾客留存',
    url:            'www.authic.io',
    appLabel:       '顾客应用',
    appPts:         '800 积分',
    appChallenges:  '3 项挑战进行中',
    appReward:      '🍺 免费啤酒',
    appRewardSub:   '奖励可兑换',
    appRedeem:      '立即兑换',
    appChallenge:   '🏆 本周签到 3 次 → 获得 200 积分'
  },

  // ── 第 2 张：问题 ─────────────────────────────────────────────────────────
  problem: {
    headline: '大多数酒吧面临的不是<br>客流量问题——<br><strong>而是回头客<br>的问题</strong>',
    cards: [
      '无法识别谁是您最重要的顾客',
      '顾客来一次就不再回来',
      '人均消费没有增长',
      '营收高度依赖周末，平日冷清',
      '缺乏稳定的 Google 评价和口碑传播'
    ]
  },

  // ── 第 3 张（HTML id="slide-4"）：Authic 方法论 ─────────────────────────
  approach: {
    badge:    '▲ Authic',
    headline: 'Authic<br>解决方案',
    sub:      '专属您品牌的顾客互动与忠诚度平台，内嵌于您自己的 App 中',
    checklist: [
      '您的专属品牌 App',
      '与您现有工具无缝连接',
      '奖励与挑战机制',
      '等级与会员体系',
      '游戏化互动元素',
      '多维度互动促活功能',
      '数据分析与报告'
    ],
    appLabel:  '您的酒吧 App',
    app1:      '🎯 每周挑战',
    app1sub:   '本周到访 4 次 → 赢得免费一轮',
    app2:      '⭐ 黄金会员',
    app2sub:   '1,240 积分 · 2 个奖励待领取',
    app3:      '📍 推荐好友',
    app3sub:   '好友签到后您获得 500 积分'
  },

  // ── 第 4 张（HTML id="slide-7"）：挑战功能 ───────────────────────────────
  challenges: {
    tag:      '专为提升核心指标而设计的功能',
    headline: '挑战任务',
    sub:      '通过奖励顾客行为，驱动营收、推荐量与回访率等核心指标',
    socialTitle:          '社交媒体互动',
    socialDesc:           '扩大您的受众，提升各平台社交媒体影响力',
    referralsTitle:       '好友推荐',
    referralsDesc:        '通过结构化口碑推荐计划，持续拓展顾客群',
    referralsChipTitle:   '您的推荐成功了！',
    referralsChipSub:     '您已通过推荐获得 500 积分',
    feedbackTitle:        '顾客反馈',
    feedbackDesc:         '通过调研问卷深度了解您的顾客',
    feedbackQ:            '您对本次体验的总体评价如何？',
    reviewsTitle:         '在线评价',
    reviewsDesc:          '积累更多顾客评价，提升口碑与信任度',
    txnTitle:             '消费驱动型',
    txnDesc:              '基于消费金额、到访次数或活动参与设置挑战，直接拉升营收',
    txnChallengeTitle:    '五月挑战',
    txnChallengeDesc:     '在 5 月 31 日前再签到 3 次，额外获得 100 积分'
  },

  // ── 第 5 张（HTML id="slide-8"）：奖励 ───────────────────────────────────
  rewards: {
    tag:      '专为提升核心指标而设计的功能',
    headline: '您的计划<br>奖励清单',
    sub:      '鼓励顾客兑换积分，将忠诚度转化为持续回访与营收增长',
    list: [
      '免费饮品或餐食',
      '专属特权与优先预订',
      '吧台幕后体验',
      '活动入场券与 VIP 之夜',
      '酒吧专属定制奖励'
    ],
    imgPlaceholder: '在此添加酒吧图片',
    imgHint:        'Unsplash: "pub pint pour" 或 "irish pub bar counter"',
    r1pts:   '⭐ 650 积分',
    r1text:  '任选一杯免费啤酒',
    r2pts:   '⭐ 400 积分',
    r2text:  '本次账单九折优惠'
  },

  // ── 第 6 张（HTML id="slide-14"）：付费会员 ─────────────────────────────
  paidMemberships: {
    tag:      '专为提升核心指标而设计的功能',
    headline: '付费会员计划',
    sub:      '将最忠实的顾客转化为稳定的经常性收入',
    list: [
      '灵活创建按月或按年订阅套餐',
      '提供专属福利、奖励与活动准入',
      '在您的 App 内统一管理',
      '通过 Stripe 安全处理付款'
    ],
    plan1name: '入门版',  plan1price: '€9.99',  plan1per: '/月',
    plan1features: ['每月 1 杯免费啤酒', '周一至周四餐食九折', '生日专属惊喜'],
    plan1btn: '立即订阅',
    plan2name: '进阶版',  plan2price: '€19.99', plan2per: '/月',
    plan2features: ['每月 2 杯免费饮品', '优先桌位预订', '问答之夜 VIP 包桌', '全周餐食八五折'],
    plan2btn: '立即订阅',
    plan3name: '尊享版',  plan3price: '€34.99', plan3per: '/月',
    plan3features: ['每月 4 杯免费饮品', '周末固定专属桌位', '会员专属活动', '季度品鉴晚宴'],
    plan3btn: '立即订阅'
  },

  // ── 第 7 张（HTML id="slide-21"）：顾客洞察 ─────────────────────────────
  insight: {
    tag:      '数据分析与持续优化',
    headline: '不只是忠诚度，更是<br>真实的顾客洞察',
    sub:      '深入了解什么驱动互动与营收，并基于真实数据持续优化您的忠诚度计划。',
    list: [
      '活跃会员数',
      '奖励兑换情况',
      '挑战参与率',
      '等级晋升数据',
      '会员注册转化',
      '顾客行为趋势'
    ],
    stat1label: '本月交易笔数',
    stat2label: '人均到访次数',
    stat3label: '人均消费金额',
    refLabel:   '推荐带来的增长',
    ptsLabel:   '已发放积分'
  },

  // ── 第 8 张（HTML id="slide-22"）：案例研究 ─────────────────────────────
  caseStudies: {
    headline: '真实商家的真实成果',
    c1name: '您的酒吧名称',
    c1desc: '位于 [您的城市] 的爱尔兰酒吧——签约后替换为第一位真实客户的故事。',
    c1imgHint: '添加酒吧照片',
    c1s1num: '+30%',    c1s1label: '会员回访率提升',
    c1s2num: '100+',    c1s2label: '新增 Google 评价',
    c2name: 'De Troubadour',
    c2desc: '荷兰 Hardenberg 一家集餐厅、酒吧与露台于一体的风情咖啡馆。',
    c2period: '使用 Authic 6 个月后：',
    c2s1num: '1,639%',  c2s1label: '新增会员增长',
    c2s2num: '100+',    c2s2label: '新增 Google 评价',
    c3name: 'DNA Beauty',
    c3desc: '荷兰四家门店的高端美容连锁品牌。',
    c3period: '使用 Authic 5 个月后：',
    c3s1num: '83%',     c3s1label: '会员复购率',
    c3s2num: '2,511',   c3s2label: '新增会员'
  },

  // ── 第 9 张（HTML id="slide-24"）：爱尔兰酒吧垂直市场 ─────────────────
  vertical: {
    tag:      '爱尔兰酒吧与酒馆',
    headline: '让冷清的夜晚热闹起来，<br>积累忠实回头客，<br>将人流转化为忠诚度',
    list: [
      '获得更多 Google 评价与社媒互动',
      '提升工作日与非高峰时段消费',
      '围绕您的酒吧打造专属社群'
    ],
    s1num: '+30%',  s1label: '回访率提升',
    s2num: '15%',   s2label: '通过推荐加入的会员',
    s3num: '+25%',  s3label: '工作日营收增长',
    imgPlaceholder: '在此添加爱尔兰酒吧图片',
    imgHint:        'Unsplash: "irish pub atmosphere interior"<br>或 "pub evening busy crowd"'
  },

  // ── 第 10 张（HTML id="slide-25"）：结束页 ──────────────────────────────
  closing: {
    headline: '忠诚度不应是一项成本——<br><span style="color:#22C55E">它应该成为您的增长引擎</span>',
    sub:      'Authic 为酒吧提供工具，将回头客转化为品牌拥护者——通过一款顾客真正愿意使用的专属品牌 App。'
  }

}; // end CONTENT
