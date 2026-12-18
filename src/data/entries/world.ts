import type { Entry } from '../types';

export const worldEntries: Entry[] = [
  {
    id: 'luck',
    segments: [
      { text: '在 DST 的角色面板之外，还藏着一个叫' },
      { text: '「幸运值」', link: 'luck' },
      { text: '的第四属性：背包里放一匹' },
      { text: '马蹄铁', link: 'luck' },
      { text: '就会生效，揣着' },
      { text: '黑鲶鱼', link: 'luck' },
      { text: '则会下降。它一共悄悄改写了多少项随机判定？' },
    ],
    short: '在 DST 的角色面板之外，还藏着一个叫「幸运值」的第四属性：背包里放一匹马蹄铁就会生效，揣着黑鲶鱼则会下降。它一共悄悄改写了多少项随机判定？',
    answer: '四十多项。从工具脱手、猎犬选人到落雷、暴击、鸟类掉落，全都要先过一次 TryLuckRoll。',
    teaser: '马蹄铁 +5%（YOTH 骑士套装 +10%，活动期间 ×3），黑鲶鱼每条 −25%；幸运值跌到 −1 或更低时，猎犬还会把你当成「劫匪目标」多派几只。',
    tags: ['隐藏属性', '机制'],
    date: '2026-12-17',
    featured: true,
    blocks: [
      {
        kind: 'p',
        text: '幸运值（luck）并不显示在角色面板上。它存放在 `components/luckuser.lua` 里，由带 `luckitem` 组件的物品提供；背包里的每件幸运物品按**堆叠数量**叠加：`luck = 单件数值 × 堆叠数`（`components/luckitem.lua:49`）。',
      },
      {
        kind: 'table',
        head: ['来源', '每件提供的幸运值', '源码'],
        rows: [
          ['马蹄铁（Horseshoe）', '+0.05（+5%）', '`tuning.lua:9302`'],
          ['马蹄铁 + 已激活的 YOTH 骑士套装', '+0.10（+10%）', '`tuning.lua:9303`'],
          ['同上，且「马年」YOTH 活动开启', '上述数值 ×3', '`tuning.lua:9304`'],
          ['YOTH 骑士套装本身', '+0.20；活动期间 +1.0', '`tuning.lua:9300-9301`'],
          ['黑鲶鱼（Black Catfish，`oceanfish_medium_4`）', '−0.25（每条；带 4 条就是 −1.0）', '`tuning.lua:9305`'],
          ['韦斯（Wes）', '定义了 `WES_LUCK = -1`，但那一行被注释掉了', '`prefabs/wes.lua:44-47`'],
        ],
        note: '马蹄铁放在背包里就生效，不需要拿在手上；它不可装备，所以永远按「持有幸运」计算。',
      },
      { kind: 'h', text: '它是怎么生效的' },
      {
        kind: 'p',
        text: '所有吃幸运值的判定都走 `TryLuckRoll(inst, chance, formula)`（`componentutil.lua:2237-2251`）：先掷一个 `math.random()`，再让 `LuckFormulas` 里对应的公式改写基础概率。正幸运按双曲线压低概率，负幸运按倍率放大——每个事件用的公式都不一样。`LuckFormulas` 表（`componentutil.lua:2129-2200`）里目前列了四十多个名字。',
      },
      {
        kind: 'list',
        items: [
          '工具脱手 `DropWetTool`：−25% 幸运时概率 ×1.25（见[湿手滑工具](/entry/wet-tool-slip/)）',
          '暴击 `CriticalStrike`：正幸运每 1 点额外 +15% 概率',
          '鸟的掉落 `BirdDropItem`：幸运加概率、厄运乘倍率',
          '幸运兔刷新 `LuckyRabbitSpawn`：代码注释写着 “This will REALLY go high with luck”（见[兔王](/entry/rabbit-king/)）',
          '落雷 `LightningStrike`：对 WX-78 方向完全相反（见[落雷挑人](/entry/lightning-target/)）',
          '各种暗影生物 / 裂隙生物生成、宝藏掉落、宠物蹭脸、游商骰子……',
        ],
      },
      { kind: 'h', text: '厄运的隐藏代价' },
      {
        kind: 'p',
        text: '当幸运值 **≤ −1** 时（比如身上带着 4 条黑鲶鱼），`components/luckuser.lua:21-29` 会做两件事：把你被猎犬选中的权重乘以 `1 + |luck|`，以及把你标记进 `hound_thief_sources`。后者意味着猎犬波次会从队伍里「偷走」一部分猎犬，专门刷到你头上——最多每名劫匪额外 3 只（`components/hounded.lua:28, 326`）。',
      },
      {
        kind: 'callout',
        title: '幸运值越高，越容易被雷劈？',
        text: '对普通玩家成立——被雷劈不是好事。但 WX-78 带 `electricdamageimmune`，被雷劈会回血回充能，于是 `LuckFormulas.LightningStrike` 专门为他反转了幸运方向。详见[落雷挑人](/entry/lightning-target/)。',
      },
      {
        kind: 'p',
        text: '至于韦斯：`prefabs/wes.lua:44-47` 留着一句 `TODO #FIXME_CNY2026_LUCK`，注释说「大概等技能树再说」。所以他的「不幸 −1」目前并不在幸运系统里生效，只保留了旧的猎犬机制（权重 ×2，且永远被当作劫匪目标）。',
      },
    ],
    sources: [
      { file: 'components/luckuser.lua', lines: '21-35', note: '负幸运 → 猎犬权重倍率与 hound_thief 标记' },
      { file: 'components/luckitem.lua', lines: '44-57', note: '物品栏幸运按堆叠数叠加' },
      { file: 'prefabs/horseshoe.lua', lines: '23-30', note: '马蹄铁数值与套装 / 活动倍率' },
      { file: 'prefabs/oceanfish.lua', lines: '561-564', note: '黑鲶鱼挂上 luckitem 组件' },
      { file: 'prefabs/oceanfishdef.lua', lines: '788', note: 'oceanfish_medium_4（Black Catfish）的 luckitem' },
      { file: 'componentutil.lua', lines: '2129-2200', note: 'LuckFormulas 公式表（含 LightningStrike）' },
      { file: 'componentutil.lua', lines: '2237-2251', note: 'TryLuckRoll' },
      { file: 'tuning.lua', lines: '9298-9305', note: 'WES_LUCK / YOTH / HORSESHOE / BLACKCATFISH 数值' },
      { file: 'prefabs/wes.lua', lines: '44-47', note: '被注释掉的 Wes 不幸来源' },
    ],
    related: ['lightning-target', 'hound-waves', 'wet-tool-slip', 'cut-content'],
  },

  {
    id: 'lightning-target',
    segments: [
      { text: '雷雨天没有避雷针时，普通玩家被落雷选中的概率只有 30%，' },
      { text: 'WX-78', link: 'lightning-target' },
      { text: '却是 100%。为什么对 WX-78 来说，' },
      { text: '幸运值', link: 'luck' },
      { text: '越高反而越容易被雷劈？' },
    ],
    short: '雷雨天没有避雷针时，普通玩家被落雷选中的概率只有 30%，WX-78 却是 100%。为什么对 WX-78 来说，幸运值越高反而越容易被雷劈？',
    answer: '因为落雷对 WX-78 不是伤害而是回血与充能。LuckFormulas.LightningStrike 检测到 electricdamageimmune 标签后，会把幸运方向整个反过来。',
    teaser: 'weather.lua 的挑人顺序：blocker → 最近的避雷针 → 40 范围内最近的通用目标。普通玩家命中率 0.3，WX-78 是 1.0。',
    tags: ['世界', '隐藏属性'],
    date: '2026-12-17',
    featured: false,
    blocks: [
      { kind: 'h', text: '落雷的挑选顺序' },
      {
        kind: 'p',
        text: '`components/weather.lua:627-725` 的 `OnSendLightningStrike` 会在落点 40 格内搜索三类实体：`lightningblocker`、`lightningrod`，以及其他带 `lightningtarget` 的目标。处理顺序是：',
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          '若落点在某个 `lightningblocker` 的拦截半径内，直接交给它处理（落雷变成雷声）；',
          '否则，把雷引向最近的**避雷针**；',
          '否则，取 40 格内最近的一个通用目标。带 `playerlightningtarget` 的玩家要额外过一次命中率判定：`playerlightningtarget:GetHitChance()`（再乘幸运公式）；没通过的人会被跳过，继续看下一个候选。',
        ],
      },
      {
        kind: 'p',
        text: '普通玩家的基准命中率是 `PLAYER_LIGHTNING_TARGET_CHANCE = 0.3`（`tuning.lua:655`）；WX-78 在 `prefabs/wx78.lua:815` 把它改成了 `WX78_LIGHTNING_TARGET_CHANCE = 1.0`（`tuning.lua:656`）——只要他站在 40 格内且没有避雷针，这道概率门对他形同虚设。',
      },
      { kind: 'h', text: '幸运方向的反转' },
      {
        kind: 'code',
        file: 'componentutil.lua',
        lines: '2180-2188',
        code: `LightningStrike = function(inst, chance, luck)
    if inst:HasTag("electricdamageimmune") then -- Lightning is good for Wx.
        local reciprocal = -1
        return luck < 0 and chance * (reciprocal / (reciprocal + luck) + .5) * TWOTHIRDS
            or luck > 0 and chance * (1 + math.abs(luck))
    end

    return CommonChanceUnluckMultAndLuckHyperbolic(4)(inst, chance, luck)
end,`,
      },
      {
        kind: 'p',
        text: '普通玩家走 `CommonChanceUnluckMultAndLuckHyperbolic(4)`：负幸运按 `1 + 4 × |luck|` 放大被劈概率，正幸运按 `4 / (4 + luck) + 0.5` 再乘 2/3 压低概率。WX-78 带 `electricdamageimmune`（`prefabs/wx78.lua:687`），注释直白地写着 “Lightning is good for Wx.”，于是方向反过来：正幸运放大、负幸运缩小。',
      },
      { kind: 'h', text: '被劈中之后会怎样' },
      {
        kind: 'list',
        items: [
          '普通玩家 / 生物：`LightningStrikeAttack` 造成 `LIGHTNING_DAMAGE = 10`，再叠加潮湿加成 `ELECTRIC_WET_DAMAGE_MULT = 1`（最多再 +100%），并触发 `electrocute`（`tuning.lua:653-659`、`componentutil.lua:1032-1045`）；',
          'WX-78：走自己的 `OnLightningStrike`（`prefabs/wx78.lua:237-248`）——恢复 `HEALING_SUPERHUGE = 100` 生命（`tuning.lua:2030`）、损失 `SANITY_LARGE = 33` 理智（`tuning.lua:2037`），并让模块充能 `+1`（`DoDeltaCharge(1)`）；',
          '如果 WX-78 处于绝缘状态（`inventory:IsInsulated()`），只触发 `lightningdamageavoided`，回血充能都不会发生。',
        ],
      },
      {
        kind: 'callout',
        title: '范围效果',
        text: '无论劈中谁，落雷都会在 3 格半径（`LIGHTNING_STRIKE_RADIUS`）内电击其他生物，并点燃可燃烧物（`componentutil.lua:1046-1085`）。月风暴里的落雷会被替换成 `moonstorm_lightning`，且不会触发电击与点燃。',
      },
    ],
    sources: [
      { file: 'components/weather.lua', lines: '627-725', note: 'OnSendLightningStrike：blocker → 避雷针 → 通用目标' },
      { file: 'tuning.lua', lines: '653-659', note: 'LIGHTNING_DAMAGE / RADIUS / PLAYER_LIGHTNING_TARGET_CHANCE / WX78_LIGHTNING_TARGET_CHANCE' },
      { file: 'prefabs/wx78.lua', lines: '237-248', note: 'WX-78 的 OnLightningStrike：回血、掉理智、充能' },
      { file: 'prefabs/wx78.lua', lines: '687', note: 'electricdamageimmune 标签' },
      { file: 'prefabs/wx78.lua', lines: '815-816', note: '把命中率设为 1.0' },
      { file: 'components/playerlightningtarget.lua', lines: '15-34', note: '命中率与 DoStrike' },
      { file: 'componentutil.lua', lines: '2180-2188', note: 'LuckFormulas.LightningStrike 反转逻辑' },
      { file: 'componentutil.lua', lines: '1032-1085', note: ' LightningStrikeAttack 与 StrikeLightningAtPoint' },
    ],
    related: ['luck', 'cut-content'],
  },

  {
    id: 'krampus',
    segments: [
      { text: '杀死一只' },
      { text: '格罗姆', link: 'krampus' },
      { text: '会当场招来' },
      { text: '坎普斯', link: 'krampus' },
      { text: '——因为它的顽皮值高达 50，超过任何可能的触发线。那么，只杀蝴蝶的话，触发线在多少只之间浮动？' },
    ],
    short: '杀死一只格罗姆会当场招来坎普斯——因为它的顽皮值高达 50，超过任何可能的触发线。那么，只杀蝴蝶的话，触发线在多少只之间浮动？',
    answer: '31～50 只。触发线是 30 + math.random(20)，每次触发后重掷；顽皮值每 60 秒只衰减 1 点。',
    teaser: 'kramped.lua 的顽皮值账本：格罗姆 50、友好果蝇 20、小高脚鸟 6、猫猫 5、牛 4、猪人 3…… 第 50 天和第 100 天之后，一次还会来更多只。',
    tags: ['生物', '机制'],
    date: '2026-12-17',
    featured: true,
    blocks: [
      {
        kind: 'p',
        text: '顽皮值由 `components/kramped.lua` 为每名玩家独立记账。触发线在 `tuning.lua:1551-1552`：`threshold = 30 + math.random(20)`，即 **31～50** 之间的整数；每次攒满触发后重新掷骰、动作值清零（`kramped.lua:66-68`）。',
      },
      { kind: 'h', text: '哪些击杀会涨顽皮值' },
      {
        kind: 'table',
        head: ['受害者', '顽皮值', '备注'],
        rows: [
          ['格罗姆（Glommer）', '50', '代码注释：`-- You\'ve been bad!`；任何阈值都 ≥ 31，必触发'],
          ['友好果蝇（Friendly Fruit Fly）', '20', ''],
          ['小高脚鸟（Smallbird）', '6', ''],
          ['幼年高脚鸟（Teenbird）', '2', ''],
          ['小皮弗娄牛（Baby Beefalo）', '6', ''],
          ['猫猫（Catcoon）', '5', ''],
          ['皮弗娄牛 / 无眼鹿 / 尘蛾', '4', ''],
          ['猪人 / 兔人', '3', '狂暴猪人、科学怪猪、吸血兔人记 0'],
          ['高脚鸟 / 企鹅 / 鸟类（红雀、雪雀、金丝雀）', '2', ''],
          ['蝴蝶 / 月蛾 / 兔子 / 鼹鼠 / 乌鸦 / 荧光虫', '1', ''],
        ],
        note: '完整表见 `constants.lua:2271-2299`（NAUGHTY_VALUE）。被杀者若正被暗影附身（shadowthrall_parasite），整次击杀不计入（`kramped.lua:92`）。',
      },
      { kind: 'h', text: '衰减与预警' },
      {
        kind: 'p',
        text: '每次获得顽皮值都会把衰减倒计时重置为 `KRAMPUS_NAUGHTINESS_DECAY_PERIOD = 60` 秒。倒计时归零时只扣 **1 点**，然后开始下一轮 60 秒（`kramped.lua:193-204`）。所以杀一只蝴蝶（+1）一分钟后就洗白了，但格罗姆的 50 点要 50 分钟才扣得完。',
      },
      {
        kind: 'p',
        text: '离触发线不到 20 点时，每次顽皮行为都会延迟 1～3 秒播放坎普斯警告音（`kramped.lua:175-191`）：剩余差值 < 20 → `krampuswarning_lvl1`，< 15 → `lvl2`，< 5 → `lvl3`。',
      },
      { kind: 'h', text: '一次会来几只？' },
      {
        kind: 'code',
        file: 'components/kramped.lua',
        lines: '74-77',
        code: `local num_krampii =
    (TheWorld.state.cycles > TUNING.KRAMPUS_INCREASE_LVL2 and 2 + math.random(TUNING.KRAMPUS_INCREASE_RAMP)) or
    (TheWorld.state.cycles > TUNING.KRAMPUS_INCREASE_LVL1 and 1 + math.random(TUNING.KRAMPUS_INCREASE_RAMP)) or
    1`,
      },
      {
        kind: 'list',
        items: [
          '第 50 天之前：1 只',
          '第 51～100 天：`1 + random(2)` = 2～3 只',
          '第 100 天之后：`2 + random(2)` = 3～4 只',
        ],
      },
      {
        kind: 'p',
        text: '另外，杀兔子和兔人不会喂给坎普斯，而是进入另一个全服共享的计数器——见[兔王](/entry/rabbit-king/)。',
      },
    ],
    sources: [
      { file: 'components/kramped.lua', lines: '58-100', note: '顽皮值累计、触发与刷怪数量' },
      { file: 'components/kramped.lua', lines: '175-204', note: '警告音等级与衰减计时' },
      { file: 'constants.lua', lines: '2271-2299', note: 'NAUGHTY_VALUE 全表' },
      { file: 'tuning.lua', lines: '1547-1556', note: 'KRAMPUS 阈值、分级与衰减常量' },
    ],
    related: ['rabbit-king', 'luck', 'hound-waves'],
  },

  {
    id: 'hound-waves',
    segments: [
      { text: '猎犬袭击的间隔、数量和预警时长都不是固定的——它们取决于全队玩家的平均存活天数。到了第 100 天之后，一波会来多少只' },
      { text: '猎犬', link: 'hound-waves' },
      { text: '？' },
    ],
    short: '猎犬袭击的间隔、数量和预警时长都不是固定的——它们取决于全队玩家的平均存活天数。到了第 100 天之后，一波会来多少只猎犬？',
    answer: '7～10 只。数量是 6 + math.random(4)；预警 30 秒，基础间隔 11 天再加 0～5 天随机。',
    teaser: 'hounded.lua 的分档表：预警 120/60/45/30/30 秒，间隔与数量按存活天数五档递进；相距 20 内的玩家会被编组并削减数量，≥5 只的波次还有概率换成 Varglet。',
    tags: ['生物', '机制'],
    date: '2026-12-17',
    featured: false,
    blocks: [
      {
        kind: 'p',
        text: '`components/hounded.lua` 用两套略有差异的天数档位：**间隔与预警时长**看全队平均存活天数（`CalcEscalationLevel`，`hounded.lua:120-140`），**每名玩家分到几只**看自己的存活天数（`CalcPlayerAttackSize`，`hounded.lua:142-149`）。注意 Lua 的 `math.random(n)` 返回 1～n。',
      },
      {
        kind: 'table',
        head: ['档位', '天数', '预警时长', '每名玩家猎犬数', '基础间隔'],
        rows: [
          ['intro', '< 8 天', '120 秒', '1 只（数量档：< 10 天）', '5 天 + 随机 0～3 天'],
          ['light', '8～24 天', '60 秒', '`2 + random(2)` = 3～4（数量档自第 10 天起）', '5 天 + 随机 0～5 天'],
          ['med', '25～49 天', '45 秒', '`3 + random(3)` = 4～6', '7 天 + 随机 0～5 天'],
          ['heavy', '50～99 天', '30 秒', '`4 + random(3)` = 5～7', '9 天 + 随机 0～5 天'],
          ['crazy', '≥ 100 天', '30 秒', '`6 + random(4)` = 7～10', '11 天 + 随机 0～5 天'],
        ],
        note: '第 8～9 天是个尴尬的夹缝：间隔与预警已按 light 档算，但数量档位（< 10 天）仍是 intro 的 1 只（`hounded.lua:125-149`）。',
      },
      { kind: 'h', text: '预警音的等级' },
      {
        kind: 'p',
        text: '警告期间每 4 秒检查一次倒计时（`hounded.lua:72-80, 888-903`）。阈值列表按顺序匹配「剩余时间 ≤ 阈值」的第一项：剩余 ≤ 30 秒播 `LVL4`，≤ 60 秒 `LVL3`，≤ 90 秒 `LVL2`，≤ 500 秒 `LVL1`。',
      },
      { kind: 'h', text: '组队与数量削减' },
      {
        kind: 'p',
        text: '相距 20 格以内的玩家会被合并成一组（`GROUP_DIST = 20`，`hounded.lua:207-247`）。一组的总猎犬需求不会直接相加，而是先按 `pow(总数, 1 / (0.95 + 0.05 × 组内人数))` 缩小，再按每人 `sqrt(需求数) × houndedtarget 权重` 加权随机分配（`hounded.lua:295-305`）。单人时指数正好是 1，所以没有削减。',
      },
      {
        kind: 'p',
        text: '`houndedtarget` 权重就是[幸运值](/entry/luck/)与韦斯介入的地方：负幸运按 `1 + |luck|` 放大权重；幸运值 ≤ −1 的玩家会被当成「劫匪目标」，猎犬从别人头上扣下来转刷到他身边——每名劫匪最多承接 4 只（因为自己的那 1 只也先被扣掉了，所以相当于最多多 3 只；`hounded.lua:28, 284-340`）。',
      },
      { kind: 'h', text: '高波次的隐藏升级' },
      {
        kind: 'p',
        text: '当分到某人头上的数量 ≥ 5 时，会过一次 `ShouldUpgrade`（`hounded.lua:82-98, 943-980`）：5 只 5%、6 只 15%、7 只 30%、≥ 8 只 70%。一旦成功，这批猎犬会被替换成一只 `warglet`（Varglet，`hounded.lua:50, 407-412`）。',
      },
      {
        kind: 'p',
        text: '此外冬季与春季会刷冰猎犬，夏季刷火猎犬（`GetSpawnPrefab` / `GetSpecialSpawnChance`，`hounded.lua:407-430`）。',
      },
    ],
    sources: [
      { file: 'components/hounded.lua', lines: '52-98', note: 'attack_levels / attack_delays / 预警阈值 / ShouldUpgrade' },
      { file: 'components/hounded.lua', lines: '120-149', note: 'CalcEscalationLevel 与 CalcPlayerAttackSize' },
      { file: 'components/hounded.lua', lines: '207-340', note: '编组、幂次削减、加权分配与劫匪逻辑' },
      { file: 'components/hounded.lua', lines: '407-430', note: 'GetSpawnPrefab：季节变种与 upgrade_spawn = warglet' },
      { file: 'components/hounded.lua', lines: '888-903', note: 'DoWarningSound 阈值匹配' },
      { file: 'components/luckuser.lua', lines: '21-35', note: '幸运值影响猎犬权重与劫匪标记' },
    ],
    related: ['luck', 'krampus', 'rabbit-king'],
  },

  {
    id: 'rabbit-king',
    segments: [
      { text: '在 DST 里，杀兔子和喂兔子会累积两个' },
      { text: '兔王', link: 'rabbit-king' },
      { text: '计数——它们记在谁头上，触发线又各是多少？' },
    ],
    short: '在 DST 里，杀兔子和喂兔子会累积两个兔王计数——它们记在谁头上，触发线又各是多少？',
    answer: '记在全服唯一的兔王管理器上，跨玩家共享且写进存档：杀兔类累计 21～30 点顽皮值触发；喂胡萝卜 13～16 根触发。',
    teaser: '兔子 +1、兔人 +3、吸血兔人 +0；计数器不区分凶手。杀出来的兔王必定敌对；喂出来的兔王看你身上有没有肉来决定态度。',
    tags: ['生物', '机制'],
    date: '2026-12-17',
    featured: false,
    blocks: [
      {
        kind: 'p',
        text: '`components/rabbitkingmanager.lua` 是挂在世界上的单例管理器，两份计数器都在它身上：喂胡萝卜 `carrots_fed` 与杀兔类 `naughtiness`。每次触发后 `ResetCounters()` 会重新掷出两者的随机上限（`rabbitkingmanager.lua:29-36`），并随存档保存、恢复。',
      },
      {
        kind: 'table',
        head: ['计数器', '每次增加', '触发线'],
        rows: [
          ['喂胡萝卜', '+1（`AddCarrotFromPlayer`）', '`RABBITKING_CARROTS_NEEDED(12) + math.random(4)` = 13～16 根'],
          ['杀兔类', '按 `NAUGHTY_VALUE` 取：兔子 1、兔人 3（处于 `vampire` 状态记 0）', '`RABBITKING_NAUGHTINESS_NEEDED(20) + math.random(10)` = 21～30'],
        ],
        note: '常量见 `tuning.lua:8476-8478`；监听的是玩家 `killed` 事件里带 `rabbit` 或 `manrabbit` 标签的受害者（`rabbitkingmanager.lua:443-459`）。',
      },
      {
        kind: 'p',
        text: '两个计数器都是**全服共享**的：数值记在世界管理器上，谁喂的胡萝卜、谁杀的兔子都往同一个数字上加；但触发时兔王会刷在「刚刚完成这次计数」的那名玩家附近。杀兔类攒满后调用 `CreateRabbitKingForPlayer(player, nil, "aggressive")`，固定刷出敌对兔王（`rabbitkingmanager.lua:396`）；喂胡萝卜攒满后调用不带形态参数的版本，由 `GetStateByItemCountsForPlayer` 检查触发者背包里有没有肉（`rabbitkingmanager.lua:230, 430-438`）：有肉 → 敌对形态，没肉 → 被动形态。',
      },
      {
        kind: 'p',
        text: '每次计数都会按进度播放兔子的尖叫音效，音量随进度线性升高（`PlayNaughtinessSoundFor` / `PlayCarrotSoundFor`，`rabbitkingmanager.lua:399-418`）——那就是兔王快来了的提示。',
      },
      {
        kind: 'callout',
        title: '和坎普斯计数器的区别',
        text: '兔王计数与坎普斯的顽皮值是两套独立的账本：杀兔子只涨兔王计数，不会招来坎普斯；而兔王计数由全服共用，坎普斯的顽皮值则是每个玩家各记各的。详见[坎普斯](/entry/krampus/)。',
      },
      {
        kind: 'p',
        text: '顺带一提：普通兔子有 `RABBITKING_LUCKY_ODDS = 1%` 的概率升级为幸运兔，概率同样吃[幸运值](/entry/luck/)加成（`LuckFormulas.LuckyRabbitSpawn`，`tuning.lua:8480`、`componentutil.lua:2153`）。',
      },
    ],
    sources: [
      { file: 'components/rabbitkingmanager.lua', lines: '28-36', note: 'ResetCounters：两份计数器及随机上限' },
      { file: 'components/rabbitkingmanager.lua', lines: '228-234', note: '按是否带肉选择兔王形态' },
      { file: 'components/rabbitkingmanager.lua', lines: '343-364', note: 'CanFeedCarrot / AddCarrotFromPlayer' },
      { file: 'components/rabbitkingmanager.lua', lines: '389-398', note: 'AddNaughtinessFromPlayer → 敌对兔王' },
      { file: 'components/rabbitkingmanager.lua', lines: '430-459', note: 'GetStateByItemCountsForPlayer 与 OnPlayerKilledOther' },
      { file: 'tuning.lua', lines: '8476-8481', note: '胡萝卜 / 顽皮值阈值与幸运兔概率' },
      { file: 'components/rabbitkingmanager.lua', lines: '513-530', note: 'OnSave：两份计数器随存档保存' },
    ],
    related: ['krampus', 'luck'],
  },

  {
    id: 'cut-content',
    segments: [
      { text: 'DST 源码里其实已经做好了一整套「' },
      { text: '人肉', link: 'cut-content' },
      { text: '」食物，只是被一行开关关掉了；而哪位角色的「不幸 −1」也被注释掉、留在了代码里？' },
    ],
    short: 'DST 源码里其实已经做好了一整套「人肉」食物，只是被一行开关关掉了；而哪位角色的「不幸 −1」也被注释掉、留在了代码里？',
    answer: '韦斯（Wes）。constants.lua 的注释说人肉「保留在这里，万一有人想做成 Mod」；wes.lua 里的 SetLuckSource(TUNING.WES_LUCK, ...) 则被一句 TODO #FIXME_CNY2026_LUCK 注释掉了。',
    teaser: 'humanmeat 的生、熟、肉干三种形态与晾肉架配方都还留在 prefabs/meats.lua 里；韦斯的 WES_LUCK = -1 数值也还在 tuning.lua，注释写着「大概等技能树再说」。',
    tags: ['代码考古'],
    date: '2026-12-17',
    featured: false,
    blocks: [
      { kind: 'h', text: '被关掉的「人肉」' },
      {
        kind: 'code',
        file: 'constants.lua',
        lines: '2305-2307',
        code: `-- keeping this here in case someone wants to mod it in. It won't be a default part of the game (or even an option), but we've already done the work
-- and someone might be able to do something cool with it.
HUMAN_MEAT_ENABLED = false`,
      },
      {
        kind: 'p',
        text: '对应的实物并没有被删：`prefabs/meats.lua:224-226` 定义了 `humanmeat`（外形沿用 `meat_human`，带 `selfstacker`，可晾成 `humanmeat_dried`、可烤成 `humanmeat_cooked`），`meats.lua:920` 注册了这个 prefab；晾肉架 `prefabs/meatrack2.lua:39-40` 的产物表里也留着 `humanmeat` 与 `humanmeat_dried`。',
      },
      { kind: 'h', text: '韦斯没启用的「不幸」' },
      {
        kind: 'p',
        text: '`tuning.lua:9298` 定义了 `WES_LUCK = -1`，但 `prefabs/wes.lua:44-47` 原样注释着：',
      },
      {
        kind: 'code',
        file: 'prefabs/wes.lua',
        lines: '44-47',
        code: `-- TODO #FIXME_CNY2026_LUCK,
-- hook this up? if luck mechanic doesn't change wes too much.
-- ADDENDUM: Probably wait for skill tree. Too many changes!
-- inst.components.luckuser:SetLuckSource(TUNING.WES_LUCK, "wes_misfortune")`,
      },
      {
        kind: 'p',
        text: '注释里的 `CNY2026` 指向 2026 马年（Year of the Horse，YOTH）这批内容——[幸运值](/entry/luck/)的首批来源，马蹄铁与 YOTH 骑士套装，正好都挂在马年主题下。韦斯目前实际生效的是旧机制：`houndedtarget.target_weight_mult` 乘以 `WES_HOUND_TARGET_MULT = 2.0`（`tuning.lua:2721`），并且被无条件加入 `hound_thief_sources`（`prefabs/wes.lua:38-43`）：猎犬波次永远把他当成劫匪目标。',
      },
      {
        kind: 'callout',
        title: '未拆封的礼物',
        text: '`WES_LUCK = -1` 的数值和幸运公式都已备好。哪天韦斯的技能树更新、这行注释一去掉，他就会立刻拥有全游戏唯一的常驻 −1 幸运——被猎犬权重放大、更容易手滑、被雷劈的概率也更高。',
      },
    ],
    sources: [
      { file: 'constants.lua', lines: '2305-2307', note: 'HUMAN_MEAT_ENABLED = false 与注释' },
      { file: 'prefabs/meats.lua', lines: '224-226', note: 'humanmeat 定义' },
      { file: 'prefabs/meats.lua', lines: '920', note: 'humanmeat prefab 注册' },
      { file: 'prefabs/meatrack2.lua', lines: '39-40', note: '晾肉架产物表里仍有 humanmeat / humanmeat_dried' },
      { file: 'prefabs/wes.lua', lines: '38-47', note: '旧猎犬权重机制与被注释的幸运来源' },
      { file: 'tuning.lua', lines: '9298', note: 'WES_LUCK = -1' },
      { file: 'tuning.lua', lines: '2721', note: 'WES_HOUND_TARGET_MULT = 2.0' },
    ],
    related: ['luck', 'lightning-target', 'hound-waves'],
  },

  {
    id: 'shadow-creatures',
    segments: [
      { text: '理智低于 50% 后，暗影生物开始“可能”出现；但只有跌破某个阈值，它们才会成对刷出，而且此时才有机会刷出恐怖喙。这个阈值是多少？' },
    ],
    short: '理智低于 50% 后，暗影生物开始“可能”出现；但只有跌破某个阈值，它们才会成对刷出，而且此时才有机会刷出恐怖喙。这个阈值是多少？',
    answer: '10%。50% 以上一只都不刷；10%～50% 最多 1 只、每轮 +1 概率 10%；≤ 10% 上限升到 2 只、每轮 +1 概率 30%，并且恐怖喙只在理智 < 10% 时才有 50% 概率替代爬行恐惧。',
    teaser: 'shadowcreaturespawner.lua：>50% 清场、10%～50% 上限 1 只（+1 概率 0.1 / −1 概率 0.3）、≤10% 上限 2 只（+1 概率 0.3 / −1 概率 0.2）；坐船且理智 < 10% 时改刷海洋恐惧。',
    tags: ['生物', '隐藏属性'],
    date: '2026-12-17',
    featured: false,
    blocks: [
      { kind: 'h', text: '三档刷新表' },
      {
        kind: 'p',
        text: '`components/shadowcreaturespawner.lua` 为每个玩家单独维护一个“目标数量”（`targetpop`），按当前理智百分比分三档（`UpdatePopulation`，`:189-296`）：',
      },
      {
        kind: 'table',
        head: ['理智', '目标上限 maxpop', '每轮 +1 概率', '每轮 −1 概率', '轮询间隔'],
        rows: [
          ['> 50%', '0', '—', '直接降为 0', '0.1 秒（快速清场）'],
          ['10%～50%', '`SANITYMONSTERS_MAXPOP[1] = 1`', '0.1', '0.3（仅在上限时）', '10～20 秒'],
          ['≤ 10%', '`SANITYMONSTERS_MAXPOP[2] = 2`', '0.3', '0.2', '10～20 秒'],
        ],
        note: '常量见 `tuning.lua:6133-6147`：`SANITYMONSTERS_POP_CHANGE_INTERVAL = 10`、`VARIANCE = 10`、`SPAWN_INTERVAL = 5`、`SPAWN_VARIANCE = 10`。数值每轮经过 `TryLuckRoll` 的幸运修正（`IncreaseSanityMonsterPopulation` / `DecreaseSanityMonsterPopulation`）。',
      },
      {
        kind: 'p',
        text: '目标数量一旦变化就 `StartSpawn`：新个体每隔 `5～15` 秒刷一只，位置在玩家附近 15 格内的可行走点（`UpdateSpawn`，`:144-171`、`:135`）；多出来时随机挑一只标记 `wantstodespawn` 送走。',
      },
      { kind: 'h', text: '爬行恐惧还是恐怖喙？' },
      {
        kind: 'p',
        text: '`SpawnLandShadowCreature`（`:87-94`）的判定只有一行：理智 < 10% **且** `TryLuckRoll(player, 0.5, LuckFormulas.TerrorbeakSpawn)` 通过时刷恐怖喙（terrorbeak），否则一律是爬行恐惧（crawlinghorror）。这个 50% 同样吃[幸运值](/entry/luck/)修正（`TERRORBEAK_SPAWN_CHANCE = 0.5`，`tuning.lua:6148`）。',
      },
      {
        kind: 'p',
        text: '如果玩家坐在船上且理智 < 10%：改为在船周围的海面生成 `oceanhorror`（海影）——以船心为圆心、距离为平台半径 + 3～11 格找海面；连续 4 次找不到海面（`OCEAN_SPAWN_ATTEMPTS = 4`）才退回陆地生物（`:100-133`）。',
      },
      { kind: 'h', text: '“疯狂模式”的进入与退出有滞后' },
      {
        kind: 'p',
        text: '`components/sanity.lua:387-403`：清醒 → 疯狂在理智百分比 ≤ `SANITY_BECOME_INSANE_THRESH = 30/200`（**15%**）；疯狂 → 清醒要等回升到 ≥ `SANITY_BECOME_SANE_THRESH = 35/200`（**17.5%**）（`tuning.lua:2185-2186`）。所以 15%～17.5% 之间是什么状态取决于你从哪边过来。',
      },
      {
        kind: 'callout',
        title: '特殊场景',
        text: '查理竞技场有独立的上限 3 只与 7～14 秒轮询（`SANITYMONSTERS_CHARLIEARENA_*`，`tuning.lua:9780-9786`）。处于“诱导疯狂”（`inducedinsanity`）状态时，上限升到 `SANITYMONSTERS_INDUCED_MAXPOP = 5`，每 5～6 秒轮询一次，增减概率分别是 0.7 / 0.4（`tuning.lua:6128-6132`、`shadowcreaturespawner.lua:190-218`）。',
      },
    ],
    sources: [
      { file: 'components/shadowcreaturespawner.lua', lines: '13-19', note: '清场轮询间隔 / 海洋尝试次数' },
      { file: 'components/shadowcreaturespawner.lua', lines: '87-135', note: 'SpawnLandShadowCreature、海洋恐惧与 15 格刷出距离' },
      { file: 'components/shadowcreaturespawner.lua', lines: '144-171', note: 'UpdateSpawn：按目标数量增减' },
      { file: 'components/shadowcreaturespawner.lua', lines: '189-296', note: 'UpdatePopulation：三档上限与增减概率' },
      { file: 'tuning.lua', lines: '6128-6148', note: 'SANITYMONSTERS_* 与 TERRORBEAK_SPAWN_CHANCE' },
      { file: 'components/sanity.lua', lines: '387-403', note: '疯狂 / 清醒阈值的滞后切换' },
      { file: 'tuning.lua', lines: '2185-2186', note: 'SANITY_BECOME_INSANE_THRESH = 30/200 / SANE = 35/200' },
    ],
    related: ['luck', 'bernie', 'beardlord'],
  },

  {
    id: 'beardlord',
    segments: [
      { text: '兔人并不是“突然变异”成胡须领主的——只有被游戏判定为“疯狂”的观察者才会触发胡须领主形态。普通角色和麦斯威尔分别要在理智低于多少时才算？' },
    ],
    short: '兔人并不是“突然变异”成胡须领主的——只有被游戏判定为“疯狂”的观察者才会触发胡须领主形态。普通角色和麦斯威尔分别要在理智低于多少时才算？',
    answer: '普通角色 ≤ 40%，麦斯威尔（带 dappereffects 标签）≤ 30%，且必须处于疯狂模式。',
    teaser: 'bunnyman.lua 的 IsCrazyGuy：胡须领主是观察者侧的判定，5 秒不刷新就清除；被当成胡须领主时兔人改为 −40/分钟的理智光环，击杀掉落也换成 2 份胡须 + 怪物肉。',
    tags: ['生物', '角色'],
    date: '2026-12-17',
    featured: false,
    blocks: [
      { kind: 'h', text: '看的人疯了，它才长胡子' },
      {
        kind: 'p',
        text: '`prefabs/bunnyman.lua:72-75` 的 `IsCrazyGuy(guy)` 判定是：处于疯狂模式（`sanity:IsInsanityMode()`）且理智百分比 ≤ `BEARDLING_SANITY = 0.4`（**40%**）；如果观察者带 `dappereffects` 标签，则收紧到 `DAPPER_BEARDLING_SANITY = 0.3`（**30%**）（`tuning.lua:2349-2350`）。全游戏只有麦斯威尔会加 `dappereffects`（`prefabs/waxwell.lua:261`）——他比较“见多识广”。',
      },
      {
        kind: 'p',
        text: '客户端的外观切换也用同一组阈值：`prefabs/player_classified.lua:69-73` 在理智达到阈值时给本地玩家打开 `"insane"` 的客户端 build override，胡须领主造型就是这么来的。',
      },
      { kind: 'h', text: '服务器端的“胡须领主”标记' },
      {
        kind: 'p',
        text: '兔人的理智光环 `CalcSanityAura(inst, observer)` 是**按观察者分别计算**的（`bunnyman.lua:144-155`）：如果观察者是“疯狂的人”，先调 `SetObserverdBeardLord(inst)` 把 `inst.beardlord` 置真，并挂一个 5 秒后清除的计时器（`:85-98`），然后返回 −`SANITYAURA_MED`；处于强制噩梦状态（`forcenightmare` 计时器）时同样返回 −`SANITYAURA_MED`；如果是自己跟随的玩家，则返回 +`SANITYAURA_SMALL`；其余为 0。',
      },
      {
        kind: 'table',
        head: ['光环', '常量', '换算'],
        rows: [
          ['−MED（胡须领主 / 强制噩梦）', '`SANITYAURA_MED = 100 / (30 × 5)`', '约 −0.667 / 秒 ≈ −40 / 分钟'],
          ['+SMALL（跟随的兔人）', '`SANITYAURA_SMALL = 100 / (30 × 8)`', '约 +0.417 / 秒 = +25 / 分钟'],
        ],
        note: '`tuning.lua:2205-2209`；`seg_time = 30` 秒。',
      },
      { kind: 'h', text: '掉落也跟着变' },
      {
        kind: 'p',
        text: '`LootSetupFunction`（`bunnyman.lua:303-316`）在兔人死亡时检查击杀者（若击杀者是随从则看它的队长）：是“疯狂的人” → 掉 `beardlordloot`（胡须 ×2 + 怪物肉）；处于强制噩梦状态 → 掉 `forced_beardlordloot`（噩梦燃料 + 胡须 ×2 + 怪物肉）；否则走普通随机掉落（胡萝卜 / 肉 / 兔人尾巴三选一）。',
      },
      {
        kind: 'callout',
        title: '所以…',
        text: '只要你的理智回到 40% 以上（麦斯威尔 30% 以上），同一只兔人立刻变回普通兔人——那个 `beardlord` 标记 5 秒内没有新的“疯狂观察者”给它续期就会被清掉。这也解释了为什么高理智的队友看到的和你不一样。',
      },
    ],
    sources: [
      { file: 'prefabs/bunnyman.lua', lines: '41-42', note: 'beardlordloot / forced_beardlordloot' },
      { file: 'prefabs/bunnyman.lua', lines: '72-75', note: 'IsCrazyGuy：40% / 30% 阈值' },
      { file: 'prefabs/bunnyman.lua', lines: '85-98', note: 'SetObserverdBeardLord 与 5 秒清除计时' },
      { file: 'prefabs/bunnyman.lua', lines: '137-155', note: '强制噩梦与 CalcSanityAura' },
      { file: 'prefabs/bunnyman.lua', lines: '303-316', note: 'LootSetupFunction：按击杀者是否疯狂换掉落' },
      { file: 'prefabs/player_classified.lua', lines: '69-73', note: '客户端 insane build override' },
      { file: 'prefabs/waxwell.lua', lines: '261', note: '只有麦斯威尔带 dappereffects' },
      { file: 'tuning.lua', lines: '2205-2209, 2349-2350', note: 'SANITYAURA_* 与 BEARDLING_SANITY' },
    ],
    related: ['shadow-creatures', 'rabbit-king'],
  },

  {
    id: 'beefalo-mating',
    segments: [
      { text: '皮弗娄牛群有“恋爱季”：平时要等 20 天才进入 3 天的情绪期，而有一个季节会让整群牛全程处于情绪期。是哪个季节？' },
    ],
    short: '皮弗娄牛群有“恋爱季”：平时要等 20 天才进入 3 天的情绪期，而有一个季节会让整群牛全程处于情绪期。是哪个季节？',
    answer: '春季（SPRING）。其余时间按“等 20 天 → 情绪期 3 天 → 再等 20 天”循环；发情期里每 1.5 天 ± 0.5 天，在屏幕外生成一只小牛。',
    teaser: 'beefaloherd.lua 的 mood 组件：SetMoodTimeInDays(3, 20) 再 SetMoodSeason(SPRING)。发情期还会在夜晚以 33% 概率让一只成年牛背上长出牛毛虫（Carrat）。',
    tags: ['生物', '世界'],
    date: '2026-12-17',
    featured: false,
    blocks: [
      { kind: 'h', text: '等 20 天，爱 3 天' },
      {
        kind: 'p',
        text: '每个牛群（`beefaloherd`）挂一个 `mood` 组件：`SetMoodTimeInDays(BEEFALO_MATING_SEASON_LENGTH = 3, BEEFALO_MATING_SEASON_WAIT = 20, ...)`，并 `SetMoodSeason(SEASONS.SPRING)`（`prefabs/beefaloherd.lua:125-127`、`tuning.lua:879-880`）。`components/mood.lua:114-143` 的规则是：',
      },
      {
        kind: 'list',
        items: [
          '平时：等 `wait` = 20 天后进入情绪期，持续 `length` = 3 天，然后回到 20 天等待（`daystomoodchange` 在两者间切换，`:119-141`）；',
          '春季：`SetMoodSeason(SPRING)` 监听季节变化，一进入春季就 `SetIsInMood(true, true)`——`entireseason` 让 `daystomoodchange` 直接设成整个季节的长度，整季都处于情绪期（`:60-88, 123-125`）；离开春季时 `ResetMood` 回到 20 天等待（`:99-108`）；',
          '每个新加入牛群的成员会按当前是否在情绪期补发 `entermood` / `leavemood`（`beefaloherd.lua:51-55`）。',
        ],
      },
      { kind: 'h', text: '情绪期里会发生什么' },
      {
        kind: 'list',
        items: [
          '进入情绪期时 `InMood` 启动周期生成器，并给每只成员推 `entermood`；离开时停止并推 `leavemood`（`beefaloherd.lua:28-46`）；',
          '生成器每 `BEEFALO_MATING_SEASON_BABYDELAY ± VARIANCE` = **1.5 天 ± 0.5 天**生成一只 `babybeefalo`，只在屏幕外生成（`SetOnlySpawnOffscreen(true)`，`beefaloherd.lua:133-139`、`tuning.lua:883-884`）；',
          '`CanSpawn` 要求：牛群未满、能找到“可生育的家长”（未被驯化且没有骑手的成员，`SpawnableParent`，`beefaloherd.lua:57-67`），且 40 格（`BEEFALOHERD_RANGE`）内同类数量 < 16（`BEEFALOHERD_MAX_IN_RANGE`，`beefaloherd.lua:69-81`、`tuning.lua:941-942`）；',
          '生成的小牛会直接加入牛群，并传送到家长脚下（`OnSpawned`，`beefaloherd.lua:83-92`）。',
        ],
      },
      { kind: 'h', text: '夜晚的彩蛋：33% 概率长牛毛虫' },
      {
        kind: 'p',
        text: '牛群还监听 `phasechanged`：每到夜晚，若当前没有成员带 `HasCarrat` 标签、且群里有非幼年成员，就有 **33%** 概率随机挑一只成年牛打上 `HasCarrat`（`spawncarrat`，`beefaloherd.lua:6-26, 142`）。小牛不会被选中。',
      },
      {
        kind: 'callout',
        title: '世界设置',
        text: '`BEEFALO_MATING_ENABLED = true`（`tuning.lua:881`）作为 `worldsettingsenabled` 传给 mood 组件；关掉后 `SetIsInMood` 会直接返回，不再进入情绪期（`components/mood.lua:114-117`）。',
      },
    ],
    sources: [
      { file: 'prefabs/beefaloherd.lua', lines: '6-26, 142', note: 'spawncarrat：夜晚 33% 概率给成年牛加 HasCarrat' },
      { file: 'prefabs/beefaloherd.lua', lines: '28-67', note: 'InMood / LeaveMood / AddMember / SpawnableParent' },
      { file: 'prefabs/beefaloherd.lua', lines: '69-92', note: 'CanSpawn 与 OnSpawned' },
      { file: 'prefabs/beefaloherd.lua', lines: '125-139', note: 'mood 参数、春季情绪期与周期生成器' },
      { file: 'components/mood.lua', lines: '38-88, 99-143', note: '情绪期计时、整季情绪与离季重置' },
      { file: 'tuning.lua', lines: '879-884, 941-942', note: 'BEEFALO_MATING_* / BEEFALOHERD_* 常量' },
    ],
    related: ['beefalo-tendency', 'hunting-tracks'],
  },
];
