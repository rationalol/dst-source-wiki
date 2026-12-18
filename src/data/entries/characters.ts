import type { Entry } from '../types';

export const characterEntries: Entry[] = [
  {
    id: 'wet-tool-slip',
    segments: [
      { text: '浑身湿透后在雨里砍树挖矿，工具可能「手滑」飞出去——概率最高 15%，自身潮湿度超过 80% 才会开始判定。为什么' },
      { text: '沃特', link: 'wet-tool-slip' },
      { text: '永远不用担心中招？' },
    ],
    short: '浑身湿透后在雨里砍树挖矿，工具可能「手滑」飞出去——概率最高 15%，自身潮湿度超过 80% 才会开始判定。为什么沃特永远不用担心中招？',
    answer: '因为她天生带 stronggrip 标签：工具手滑、被熊獾拍飞武器、溺水掉装备，三条判定都会直接绕过她。',
    teaser: 'player_common.lua 的 DropWetTool：世界湿度经正弦缓动映射到 15% 上限，再乘幸运公式；只有主手物品是湿的才会触发，弹弓的黏胶握把等 stickygrip 物品免疫。',
    tags: ['角色', '机制'],
    date: '2026-12-17',
    featured: true,
    blocks: [
      {
        kind: 'p',
        text: '触发点在 `prefabs/player_common.lua:368-395` 的 `DropWetTool`，它监听 `working`（砍、挖、锤等劳作）与 `onattackother`（攻击命中）两个事件；攻击时只检查 `data.weapon`，也就是你正在用的那把武器。判定顺序如下：',
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          '自身潮湿度：`moisture:GetSegs() < 4` 直接返回。水分表一共 5 格，`GetSegs()` 返回的是**已满的格数** `ceil(水分 / 100 × 5 − 1)`，要满 4 格意味着潮湿度必须 **> 80%**（`components/moisture.lua:201-209`）；',
          '带 `stronggrip` 标签，或拥有 `rainimmunity` 组件（雨免疫），直接返回；',
          '主手物品必须是湿的（`tool:GetIsWet()`），且不带 `stickygrip` 标签；',
          '基础概率 = `easing.inSine(世界湿度, 0, 0.15, 玩家最大潮湿度)`：世界越湿越接近上限 `PLAYER_DROP_WET_TOOL_CHANCE_MAX = 0.15`（`tuning.lua:9335`）；',
          '最后交给 `TryLuckRoll(..., LuckFormulas.DropWetTool)`（`componentutil.lua:2143`）：负幸运按 `1 + |luck|` 放大，正幸运按 `(0.5 / (0.5 + luck) + 0.5) × 2/3` 压低。',
        ],
      },
      {
        kind: 'p',
        text: '脱手时，如果主手是投掷类武器（带 `projectile` 或 `complexprojectile` 组件）且堆叠数大于 1：主手会被强制卸下，只掉出 `堆叠数 − 1` 支，物品栏里仍留 1 支；普通工具则整件被 `Unequip(EQUIPSLOTS.HANDS, true)` 丢在地上（`prefabs/player_common.lua:379-400`）。',
      },
      { kind: 'h', text: '谁免疫？' },
      {
        kind: 'table',
        head: ['来源', '说明', '源码'],
        rows: [
          ['沃特（Wurt）', '常驻 `stronggrip`（同时常驻 `wet` 标签）', '`prefabs/wurt.lua:409-410`'],
          ['弹弓黏性握把（Slingshot Sticky Grip，`slingshot_handle_sticky`）', '装备弹弓时给它加上 `stickygrip` 与 `nosteal`', '`prefabs/slingshotpart_defs.lua:260-291`'],
          ['任何带 `rainimmunity` 组件的角色', '第 2 条判定直接返回', '`prefabs/player_common.lua:370`'],
        ],
      },
      {
        kind: 'p',
        text: '`stronggrip` 还顺带挡掉另外两件事：熊獾的拍飞武器（`prefabs/bearger.lua:272`）与溺水时掉落物品（`components/drownable.lua:189-195`）。所以沃特不只是不会手滑，而是所有「强制脱手」类判定都对她无效。',
      },
    ],
    sources: [
      { file: 'prefabs/player_common.lua', lines: '368-395', note: 'DropWetTool 完整判定与脱手处理' },
      { file: 'prefabs/player_common.lua', lines: '555-562, 683-684, 677', note: '监听 onattackother / working' },
      { file: 'components/moisture.lua', lines: '201-209', note: 'GetSegs：5 格水分表与满格计算' },
      { file: 'tuning.lua', lines: '9335', note: 'PLAYER_DROP_WET_TOOL_CHANCE_MAX = 0.15' },
      { file: 'componentutil.lua', lines: '2143', note: 'LuckFormulas.DropWetTool' },
      { file: 'prefabs/wurt.lua', lines: '409-410', note: '沃特常驻 wet / stronggrip 标签' },
      { file: 'prefabs/slingshotpart_defs.lua', lines: '250-292', note: '黏性握把赋予 stickygrip / nosteal' },
      { file: 'prefabs/bearger.lua', lines: '270-276', note: '拍飞武器时检查 stronggrip' },
      { file: 'components/drownable.lua', lines: '189-195', note: 'ShouldDropItems 检查 stronggrip' },
    ],
    related: ['luck', 'cut-content'],
  },

  {
    id: 'warly-food-memory',
    segments: [
      { text: '沃利连续吃同一道菜会越吃越不划算：第 2 次 90%、第 3 次 80%、第 4 次 65%、第 5 次只剩一半。那么从第几次开始，收益会跌到 30% 的地板价？' },
    ],
    short: '沃利连续吃同一道菜会越吃越不划算：第 2 次 90%、第 3 次 80%、第 4 次 65%、第 5 次只剩一半。那么从第几次开始，收益会跌到 30% 的地板价？',
    answer: '第 6 次起。倍率表是 { .9, .8, .65, .5, .3 }，第 1 次没有惩罚；每吃一次都会把 2 天的记忆倒计时重置。',
    teaser: 'foodmemory 组件给每道菜单独计时；带香料的料理通过 spicedfoods[prefab].basename 还原成原菜，和普通版本共用同一份记忆。',
    tags: ['角色', '烹饪'],
    date: '2026-12-17',
    featured: false,
    blocks: [
      {
        kind: 'p',
        text: '沃利在 `prefabs/warly.lua:40-42` 挂了 `foodmemory` 组件：持续时间 `WARLY_SAME_OLD_COOLDOWN = total_day_time * 2`（2 天），倍率表 `WARLY_SAME_OLD_MULTIPLIERS = { .9, .8, .65, .5, .3 }`（`tuning.lua:4612-4613`）。',
      },
      {
        kind: 'table',
        head: ['连续第 N 次吃同一道菜', '记忆计数', '倍率'],
        rows: [
          ['第 1 次', '0', '100%（无惩罚）'],
          ['第 2 次', '1', '90%'],
          ['第 3 次', '2', '80%'],
          ['第 4 次', '3', '65%'],
          ['第 5 次', '4', '50%'],
          ['第 6 次及以后', '5+', '30%（`math.min(#mults, count)` 封底）'],
        ],
        note: '「上一次吃」距今超过 2 天，记忆计数就归零；但每吃一次都会重新开始计时，所以连续吃永远不会过期。',
      },
      { kind: 'h', text: '哪些数值会打折？' },
      {
        kind: 'p',
        text: '`Eater:Eat` 在计算**吃之前**先用 `foodmemory:GetFoodMultiplier(food.prefab)` 取出 `base_mult`（`components/eater.lua:205`），然后生命、饥饿、理智三个增量都乘上它（`components/eater.lua:212-238`）。正面效果和负面效果一视同仁。吃完之后才调用 `RememberFood` 把这次进食记进账本（`components/eater.lua:280-281`）。',
      },
      { kind: 'h', text: '香料料理怎么算？' },
      {
        kind: 'p',
        text: '`FoodMemory:GetBaseFood` 会通过 `spicedfoods[prefab].basename` 把加了香料的料理还原成原菜名（`components/foodmemory.lua:28-30`）。所以「蒜香肉丸」和普通肉丸在沃利嘴里算同一道菜，重复惩罚照常叠加。带 `potion` 标签的药水不会被记住（`eater.lua:280`）。',
      },
      {
        kind: 'callout',
        title: '顺带一提',
        text: '同一段 tuning 里还有 `WARLY_HUNGER_RATE_MODIFIER = 1.2`（`tuning.lua:4611`）：沃利的饥饿下降速度是常人的 1.2 倍。',
      },
    ],
    sources: [
      { file: 'components/foodmemory.lua', lines: '28-56', note: 'GetBaseFood / RememberFood / GetFoodMultiplier' },
      { file: 'components/eater.lua', lines: '205-238', note: '生命、饥饿、理智都乘以 base_mult' },
      { file: 'components/eater.lua', lines: '280-281', note: 'RememberFood 在吃后调用' },
      { file: 'prefabs/warly.lua', lines: '40-42', note: '挂 foodmemory 并设置时长与倍率' },
      { file: 'tuning.lua', lines: '4611-4613', note: '饥饿速率、冷却时长、倍率表' },
    ],
    related: ['crockpot-tie'],
  },

  {
    id: 'abigail-damage',
    segments: [
      { text: '阿比盖尔的伤害并不是一个固定值：白天 15、黄昏 25、夜晚 40。被她打中的目标还会被挂上什么减益，让' },
      { text: '温蒂', link: 'abigail-damage' },
      { text: '的输出也跟着变高？' },
    ],
    short: '阿比盖尔的伤害并不是一个固定值：白天 15、黄昏 25、夜晚 40。被她打中的目标还会被挂上什么减益，让温蒂的输出也跟着变高？',
    answer: 'vex 减益：目标受到的伤害 +10%，持续 2 秒；温蒂本人攻击带 vex 的目标时改用 ×1.4，与她平时 0.75 的伤害倍率相乘正好是 1.05。',
    teaser: 'ABIGAIL_DAMAGE = { day = 15, dusk = 25, night = 40 }，每 1.5 秒出手一次；阿比盖尔自己的伤害会被除以 1.1 抵消 vex，所以 +10% 只惠及别人。',
    tags: ['角色', '战斗'],
    date: '2026-12-17',
    featured: false,
    blocks: [
      { kind: 'h', text: '三段伤害' },
      {
        kind: 'p',
        text: '阿比盖尔的基础伤害写在 `tuning.lua:4791-4804`：',
      },
      {
        kind: 'code',
        file: 'tuning.lua',
        lines: '4791-4799',
        code: `ABIGAIL_DAMAGE =
{
    day = 15,
    dusk = 25,
    night = 40,
},
ABIGAIL_VEX_DURATION = 2,
ABIGAIL_VEX_DAMAGE_MOD = 1.1,
ABIGAIL_VEX_GHOSTLYFRIEND_DAMAGE_MOD = 1.4,`,
      },
      {
        kind: 'list',
        items: [
          '`UpdateDamage` 按当前世界时段（day / dusk / night）取伤害值，写入 `combat.defaultdamage`（`prefabs/abigail.lua:282-288`）；',
          '她的攻击间隔是 `ABIGAIL_DMG_PERIOD = 1.5` 秒；',
          '对玩家目标的伤害比例只有 `ABIGAIL_DMG_PLAYER_PERCENT = 0.25`（`prefabs/abigail.lua:872`）。',
        ],
      },
      { kind: 'h', text: 'vex：让所有人都打得更疼' },
      {
        kind: 'p',
        text: '阿比盖尔的群体攻击每次命中都会调用 `ApplyDebuff`（监听 `onareaattackother`，`prefabs/abigail.lua:380-396, 412`），给目标挂上 `abigail_vex_debuff`，持续 `ABIGAIL_VEX_DURATION = 2` 秒（`abigail.lua:1050-1060`）。随后所有打在这个目标身上的伤害都要乘上 `ABIGAIL_VEX_DAMAGE_MOD = 1.1`——**除了阿比盖尔自己**：她的 `CustomCombatDamage` 在被 vex 的目标面前返回 `1 / 1.1`（`abigail.lua:307-311`），把 10% 抵消掉，好让她面板上的 15 / 25 / 40 名副其实。',
      },
      {
        kind: 'p',
        text: '温蒂本人的倍率是 `ABIGAIL_VEX_GHOSTLYFRIEND_DAMAGE_MOD = 1.4`（`prefabs/wendy.lua:277-283`，由 `combat.customdamagemultfn` 生效，`wendy.lua:395`）。她平时只有 `WENDY_DAMAGE_MULT = 0.75` 的伤害（`wendy.lua:416`、`tuning.lua:2712`），打被 vex 的目标时变成 `0.75 × 1.4`。',
      },
      {
        kind: 'callout',
        title: '暗影强化',
        text: '当阿比盖尔带着暗影幽灵药剂（`super_elixir_buff` 的 prefab 为 `ghostlyelixir_shadow_buff`）时，挂上的减益会换成 `abigail_vex_shadow_debuff`，并附带 `ABIGAIL_SHADOW_VEX_PLANAR_DAMAGE = 10` 的位面伤害加成（`abigail.lua:385-387, 1063-1095`、`tuning.lua:4801`）。',
      },
    ],
    sources: [
      { file: 'tuning.lua', lines: '4791-4804', note: 'ABIGAIL_DAMAGE / VEX / 攻击间隔 / 对玩家比例' },
      { file: 'prefabs/abigail.lua', lines: '282-311', note: 'UpdateDamage 与 CustomCombatDamage（除以 1.1 抵消）' },
      { file: 'prefabs/abigail.lua', lines: '380-396, 412', note: 'ApplyDebuff 与 onareaattackother 监听' },
      { file: 'prefabs/abigail.lua', lines: '1050-1060', note: 'debuff 持续时间' },
      { file: 'prefabs/wendy.lua', lines: '277-283, 395, 416', note: '温蒂对 vex 目标的 ×1.4 与平时 ×0.75' },
      { file: 'tuning.lua', lines: '2712', note: 'WENDY_DAMAGE_MULT = .75' },
    ],
    related: ['enlightened-crown'],
  },

  {
    id: 'beefalo-tendency',
    segments: [
      { text: '驯服后的' },
      { text: '皮弗娄牛', link: 'beefalo-tendency' },
      { text: '冲撞伤害并不都是 34——骑手、战斗、圆润三种倾向各是多少？谁跑得最快、谁撞得最疼？' },
    ],
    short: '驯服后的皮弗娄牛冲撞伤害并不都是 34——骑手、战斗、圆润三种倾向各是多少？谁跑得最快、谁撞得最疼？',
    answer: '伤害：默认 34 / 骑手 25 / 战斗 50 / 圆润 20；奔跑速度：默认 7 / 骑手 8 / 战斗 7 / 圆润 6.5。骑手最快，战斗最疼。',
    teaser: 'tuning.lua 的 BEEFALO_DAMAGE 与 BEEFALO_RUN_SPEED 两张表；倾向还决定驯化后的最低服从度（骑手 0.95、战斗 0.45），以及总倾向不足一半就判为「无倾向」。',
    tags: ['生物', '战斗'],
    date: '2026-12-17',
    featured: false,
    blocks: [
      {
        kind: 'p',
        text: '皮弗娄牛的冲撞伤害在 `tuning.lua:872-878` 按倾向分成四档；与威尔逊徒手 34 点（`tuning.lua:37`）放在一起对照：',
      },
      {
        kind: 'table',
        head: ['倾向', '冲撞伤害', '奔跑速度', '驯化后最低服从度'],
        rows: [
          ['默认（Default）', '34', '7', '0.8'],
          ['骑手（Rider）', '25', '8.0', '0.95'],
          ['战斗（Ornery）', '50', '7.0', '0.45'],
          ['圆润（Pudgy）', '20', '6.5', '0.6'],
        ],
        note: '伤害见 `tuning.lua:872-878`，奔跑速度见 `tuning.lua:891-897`，最低服从度见 `tuning.lua:906-912`。',
      },
      { kind: 'h', text: '倾向怎么定下来' },
      {
        kind: 'p',
        text: '三项倾向值各自累积、互不抵消，真正的倾向在 `SetTendency` 里按「最高项是否占到总和的一半」判定（`prefabs/beefalo.lua:565-582`）：总和 < 0.1，或者最高项的两倍仍小于总和（`maxtendencyval * 2 < tendencysum`），就保持默认；否则取最高项。注释里写得很清楚——**驯化完成后倾向就锁定了**（`-- tendency is locked in after we become domesticated`）。',
      },
      {
        kind: 'list',
        items: [
          '圆润：饥饿高于 50% 且正在消化时按 `BEEFALO_PUDGY_WELLFED = 1 / (5 天)` 的速率累积；喂到撑（`OnEat` 中 `full` 为真）会额外 +0.02 并扣 0.01 驯化度（`prefabs/beefalo.lua:734-745`、`tuning.lua:935-936`）；',
          '骑手：被骑乘时按 `BEEFALO_RIDER_RIDDEN = 1 / (5 天)` 的速率累积，即整天骑乘约 +20%/天（`prefabs/beefalo.lua:771-775`、`tuning.lua:937`）；',
          '战斗：每次骑乘攻击 +0.004（0.4%），被打也 +0.004（`prefabs/beefalo.lua:777-780`、`tuning.lua:938-939`）。',
        ],
      },
      {
        kind: 'callout',
        title: '速度与伤害的取舍',
        text: '战斗倾向的冲撞伤害 50 比默认高约 47%，但驯化后的最低服从度只有 0.45（默认 0.8、骑手 0.95），最容易在关键时刻不听话；骑手倾向则用 9 点伤害换来 1.0 的奔跑速度与最高的服从度下限。',
      },
    ],
    sources: [
      { file: 'tuning.lua', lines: '872-878', note: 'BEEFALO_DAMAGE 四档' },
      { file: 'tuning.lua', lines: '891-897', note: 'BEEFALO_RUN_SPEED 四档' },
      { file: 'tuning.lua', lines: '906-912', note: 'BEEFALO_MIN_DOMESTICATED_OBEDIENCE 四档' },
      { file: 'tuning.lua', lines: '935-939', note: '圆润 / 骑手 / 战斗倾向累积速率' },
      { file: 'prefabs/beefalo.lua', lines: '565-582', note: 'SetTendency：最高项需占总和一半' },
      { file: 'prefabs/beefalo.lua', lines: '734-745, 771-780', note: '倾向累积的触发点' },
    ],
    related: ['krampus'],
  },

  {
    id: 'bernie',
    segments: [
      { text: '把伯尼放在地上后，它会自动活化、甚至变大保护薇洛——但触发条件不是“薇洛受伤”，而是她的理智。默认情况下，薇洛的理智要跌破多少，伯尼才会醒来？' },
    ],
    short: '把伯尼放在地上后，它会自动活化、甚至变大保护薇洛——但触发条件不是“薇洛受伤”，而是她的理智。默认情况下，薇洛的理智要跌破多少，伯尼才会醒来？',
    answer: '进入“疯狂状态”的 15%（SANITY_BECOME_INSANE_THRESH = 30/200）；点出 willow_berniesanity_1 / _2 技能后提高到 30% / 50%。',
    teaser: 'bernie_common.lua 的 isleadercrazy：地上的玩偶扫描 16 格内“发疯”的玩家就会活化；变大还要求薇洛在 8 格内、当前没有别的大伯尼、且不在冷却中。大伯尼 2000 血、50 伤害、移速 11。',
    tags: ['角色', '战斗'],
    date: '2026-12-17',
    featured: false,
    blocks: [
      { kind: 'h', text: '从玩偶到保镖的三步' },
      {
        kind: 'list',
        ordered: true,
        items: [
          '**活化**：玩偶（`bernie_inactive`）被放在地上后，`tryreanimate` 会扫描 16 格内的所有玩家；只要有人满足 `isCrazy` 或 `hotheaded`、且可见（`prefabs/bernie_inactive.lua:69-99`），就生成 `bernie_active`——生命百分比直接继承玩偶的剩余燃料百分比（`:89-90`）；',
          '**变大**：`berniebrain` 判断附近 8 格内（`BIG_LEADER_DIST_SQ = 8 × 8`）是否站着一位 `bernieowner`（薇洛，`prefabs/willow.lua:136`），她没有别的大伯尼、不在 0.5 秒防重入锁里、伯尼也不在 `transform_cd` 冷却中，且她是 crazy 或 hotheaded → 调用 `GoBig` 变成 `bernie_big`（`brains/berniebrain.lua:98-146`）。一名玩家同时只能拥有一只大伯尼（`leader.bigbernies` 表非空就直接返回，`prefabs/bernie_active.lua:40-72`）；',
          '**收回**：把大伯尼 / 活化伯尼捡起来，会按当前生命百分比折算回玩偶燃料（`prefabs/bernie_active.lua:25-36`）。',
        ],
      },
      { kind: 'h', text: '什么算“发疯”？' },
      {
        kind: 'p',
        text: '`isCrazy`（`prefabs/bernie_common.lua:2-12`）由三部分组成：',
      },
      {
        kind: 'list',
        items: [
          '`sanity:IsCrazy()`——即进入疯狂状态：理智 ≤ `SANITY_BECOME_INSANE_THRESH = 30/200`（**15%**），回到 `35/200`（17.5%）以上才解除（`tuning.lua:2185-2186`、`components/sanity.lua:391-396`）；',
          '技能 `willow_berniesanity_1` 激活时：理智 < `WILLOW_BERNIESANITY_1 = 60/200`（**30%**）；',
          '技能 `willow_berniesanity_2` 激活时：理智 < `WILLOW_BERNIESANITY_2 = 100/200`（**50%**）。',
        ],
      },
      {
        kind: 'p',
        text: '`hotheaded`（`bernie_common.lua:14-28`）只在点出 `willow_bernieai` 技能后生效：伯尼 20 格内存在带 `brightmare`、`lunar_aligned`、`shadow_aligned` 或 `shadow` 标签的敌对目标时也算“该醒了”。',
      },
      { kind: 'h', text: '两种形态的数值' },
      {
        kind: 'table',
        head: ['形态', '生命', '伤害', '攻击间隔', '移动速度'],
        rows: [
          ['活化伯尼（`bernie_active`）', '1000', '—（只吸引仇恨）', '—', '1'],
          ['大伯尼（`bernie_big`）', '2000', '50', '2 秒', '走 4.5 / 跑 11'],
        ],
        note: '见 `tuning.lua:3752-3765`。玩偶与活化形态按燃料计时：`BERNIE_FUEL = total_day_time × 15 / 3`、消耗速率 `BERNIE_FUEL_RATE = 1 / 3`，注释写明「一共 15 天，缝纫包还能 +5 天」。',
      },
      {
        kind: 'callout',
        title: '技能树的额外加成',
        text: '薇洛技能树还能把伯尼生命与速度各 +15% / +30%、让伯尼每秒回血 1 / 2 点（`tuning.lua:7168-7179`），并给伯尼 5 点位面伤害、15 点位面防御与 50 点燃烧反伤（`tuning.lua:8125-8128`）。',
      },
    ],
    sources: [
      { file: 'prefabs/bernie_common.lua', lines: '2-28', note: 'isleadercrazy / hotheaded' },
      { file: 'prefabs/bernie_inactive.lua', lines: '69-99', note: 'tryreanimate：16 格内扫描并活化，燃料 % → 生命 %' },
      { file: 'prefabs/bernie_active.lua', lines: '25-72', note: '收回玩偶与 gobig（一名玩家一只大伯尼）' },
      { file: 'brains/berniebrain.lua', lines: '15-16, 98-146', note: 'BIG_LEADER_DIST_SQ = 64 与 ShouldGoBig / DoGoBig' },
      { file: 'prefabs/willow.lua', lines: '136, 169-171', note: 'bernieowner 标签与薇洛理智上限' },
      { file: 'tuning.lua', lines: '3752-3765', note: 'BERNIE_* 形态数值' },
      { file: 'tuning.lua', lines: '7168-7179, 8125-8128', note: '薇洛技能对伯尼的加成与阈值' },
      { file: 'tuning.lua', lines: '2185-2186', note: '疯狂 / 清醒阈值' },
    ],
    related: ['shadow-creatures'],
  },

  {
    id: 'wormwood-sanity',
    segments: [
      { text: '沃姆伍德的理智和植物绑在一起：亲手种下一株植物 +10 理智，而用斧头或镐子毁掉一株植物会扣多少？' },
    ],
    short: '沃姆伍德的理智和植物绑在一起：亲手种下一株植物 +10 理智，而用斧头或镐子毁掉一株植物会扣多少？',
    answer: '−15 理智（SANITY_MED）；如果是用铲子 DIG 挖起植物则只扣 5（SANITY_TINY）。别人在 20 格内种 / 毁植物时，他还会按距离再 ± 最多 2 点。',
    teaser: 'prefabs/wormwood.lua：亲手种植 +2×SANITY_TINY = +10，并清空正在进行的惩罚、立刻结算；别人的行为按 (1−距离/20)² 衰减、最多 ±2，分 5 秒慢慢到账。',
    tags: ['角色', '机制'],
    date: '2026-12-17',
    featured: false,
    blocks: [
      { kind: 'h', text: '自己动手：种 +10，毁 −15 或 −5' },
      {
        kind: 'p',
        text: '沃姆伍德监听世界上的 `itemplanted` / `plantkilled` 事件（`prefabs/wormwood.lua:120-152`）：',
      },
      {
        kind: 'table',
        head: ['行为', '理智变化', '结算方式', '源码'],
        rows: [
          ['自己种下植物', '+`SANITY_TINY × 2` = **+10**', '立即；并清空正在进行的植物惩罚', '`wormwood.lua:85-98, 125-126`'],
          ['自己用非 DIG 方式毁掉植物（砍、挖、锤等）', '−`SANITY_MED` = **−15**', '立即；并清空正在进行的奖励', '`wormwood.lua:100-113, 141-142`'],
          ['自己用铲子（`ACTIONS.DIG`）挖起植物', '−`SANITY_TINY` = **−5**', '立即', '同上'],
          ['别人种下植物（沃姆伍德在 20 格内）', '+`(1 − √distsq / 20)² × SANITY_SUPERTINY × 2`，最近 +2', '分 5 秒（每秒 1/5）', '`wormwood.lua:127-131`'],
          ['别人毁掉植物（20 格内）', '同系数 × −2，最近 −2', '分 5 秒', '`wormwood.lua:143-147`'],
        ],
        note: '`SANITY_SUPERTINY = 1`、`SANITY_TINY = 5`、`SANITY_MED = 15`（`tuning.lua:2032-2035`）；`WATCH_WORLD_PLANTS_DIST_SQ = 20 × 20`、`SANITY_DRAIN_TIME = 5`（`wormwood.lua:41-42`）。',
      },
      {
        kind: 'p',
        text: '距离系数 `CalcSanityMult`（`wormwood.lua:115-118`）：`x = 1 − √(distsq / 20²)`，再平方——紧贴植物是 1，20 格处是 0。',
      },
      { kind: 'h', text: '慢慢结算的“延时条”' },
      {
        kind: 'p',
        text: '别人的行为不是立刻到账，而是塞进 `plantbonuses` / `plantpenalties` 队列，以 `amt = bonus / 5`、`t = 5` 的速率在 `SanityRateFn` 里连续 5 秒慢慢生效；两个队列会同时累加（`wormwood.lua:62-83`）。而自己亲手种下时会把所有正在进行的惩罚清空并立刻 +10——所以沃姆伍德靠亲手种树回复理智，比等别人种树效率高得多。',
      },
      {
        kind: 'callout',
        title: '小细节',
        text: '亲手种下 / 毁掉时他还会自言自语一句（`ANNOUNCE_GROWPLANT` / `ANNOUNCE_KILLEDPLANT`，`wormwood.lua:96, 111`）；只有 `itemplanted` / `plantkilled` 事件带位置且不是自己触发时，才走“别人”的距离衰减分支。',
      },
    ],
    sources: [
      { file: 'prefabs/wormwood.lua', lines: '41-42', note: 'WATCH_WORLD_PLANTS_DIST_SQ 与 SANITY_DRAIN_TIME' },
      { file: 'prefabs/wormwood.lua', lines: '62-83', note: 'SanityRateFn：按速率消费奖励 / 惩罚队列' },
      { file: 'prefabs/wormwood.lua', lines: '85-118', note: 'DoPlantBonus / DoKillPlantPenalty / CalcSanityMult' },
      { file: 'prefabs/wormwood.lua', lines: '120-152', note: 'WatchWorldPlants：itemplanted / plantkilled 处理' },
      { file: 'tuning.lua', lines: '2032-2035', note: 'SANITY_SUPERTINY / TINY / MED' },
    ],
    related: ['spices', 'cut-content'],
  },
];
