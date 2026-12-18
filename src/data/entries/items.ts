import type { Entry } from '../types';

export const itemEntries: Entry[] = [
  {
    id: 'chester-morph',
    segments: [
      { text: '想把' },
      { text: '切斯特', link: 'chester-morph' },
      { text: '变成暗影切斯特，光往它肚子里塞 9 个噩梦燃料还不够——还必须同时满足什么条件？' },
    ],
    short: '想把切斯特变成暗影切斯特，光往它肚子里塞 9 个噩梦燃料还不够——还必须同时满足什么条件？',
    answer: '满月、箱盖关着、切斯特处于普通形态，且 9 个格子全部占满并装的全是同一种物品（全噩梦燃料 → 暗影；全蓝宝石 → 冰雪）。变身会吞掉这 9 件物品。',
    teaser: 'CanMorph 逐格检查 9 个格子：空格、混装、箱子开着、不是满月，任何一条都会让变身失败。检查时机是满月升起与关闭箱子。',
    tags: ['物品', '生物'],
    date: '2026-12-17',
    featured: true,
    blocks: [
      {
        kind: 'p',
        text: '`prefabs/chester.lua:498-525` 的 `CanMorph` 判据比传闻严格得多，必须**同时**满足：',
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          '当前是满月：`TheWorld.state.isfullmoon`；',
          '切斯特必须是普通形态：`inst._chesterstate:value() == ChesterState.NORMAL`（已经变过身的不能再变）；',
          '容器不能处于打开状态：`container:IsOpen()` 为真直接返回失败；',
          '9 个格子**一个都不能空**；',
          '9 个格子里的物品必须是同一种：全部 `nightmarefuel` → 暗影切斯特；全部 `bluegem` → 冰雪切斯特。只要混进任何其他物品，或者两种都有，立刻判定失败。',
        ],
      },
      {
        kind: 'code',
        file: 'prefabs/chester.lua',
        lines: '510-523',
        code: `for i = 1, container:GetNumSlots() do
    local item = container:GetItemInSlot(i)
    if item == nil then
        return false, false
    end

    canShadow = canShadow and item.prefab == "nightmarefuel"
    canSnow = canSnow and item.prefab == "bluegem"

    if not (canShadow or canSnow) then
        return false, false
    end
end`,
      },
      {
        kind: 'p',
        text: '检查时机有两个：满月状态变化时（`WatchWorldState("isfullmoon", CheckForMorph)`）和关闭箱子时（`onclose`），见 `prefabs/chester.lua:702-703`。所以最稳的做法是：满月到来前把同一种物品放满 9 格、关盖，等满月升起。',
      },
      {
        kind: 'p',
        text: '变身时 `MorphChester` 会把 9 个格子里的物品逐个 `Remove()` 掉（`prefabs/chester.lua:542-554`）——不是返还、也不是保留。',
      },
      {
        kind: 'callout',
        title: '为什么我放了 9 个燃料没变？',
        text: '最常见的原因是箱子还开着，或者某一格混进了别的物品 / 有空格；另外确认一下是不是满月、切斯特是否已经是其他形态。',
      },
    ],
    sources: [
      { file: 'prefabs/chester.lua', lines: '498-525', note: 'CanMorph：满月、形态、开箱、9 格同物品' },
      { file: 'prefabs/chester.lua', lines: '528-554', note: 'CheckForMorph / MorphChester：物品被 Remove 掉' },
      { file: 'prefabs/chester.lua', lines: '702-703', note: '监听 isfullmoon 与 onclose' },
    ],
    related: ['tallbird-egg', 'enlightened-crown'],
  },

  {
    id: 'tallbird-egg',
    segments: [
      { text: '把' },
      { text: '高脚鸟蛋', link: 'tallbird-egg' },
      { text: '放在火堆边孵化时，为什么白天反而要离火远一点，而黄昏在不在火边都无所谓？' },
    ],
    short: '把高脚鸟蛋放在火堆边孵化时，为什么白天反而要离火远一点，而黄昏在不在火边都无所谓？',
    answer: '它的孵化偏好是「昼怕热、昏无感、夜怕冷」：SetHeaterPrefs(false, nil, true)。破壳后只要连续不适 30 秒（半个夜晚）蛋就会死；累计舒适 3 天才会孵出小高脚鸟。',
    teaser: 'hatchable 组件：热源半径 4 内烤 10 秒先破壳；白天烤火=太热，夜里没火=太冷，冷源（负热源）也会让它太冷；未破壳时不适只会清零进度，破壳后才会致死。',
    tags: ['物品', '生物'],
    date: '2026-12-17',
    featured: false,
    blocks: [
      {
        kind: 'p',
        text: '`prefabs/tallbirdegg.lua:210-215` 给高脚鸟蛋挂上 `hatchable` 组件，并设置：',
      },
      {
        kind: 'code',
        file: 'prefabs/tallbirdegg.lua',
        lines: '210-215',
        code: `inst:AddComponent("hatchable")
inst.components.hatchable:SetOnState(OnHatchState)
inst.components.hatchable:SetCrackTime(TUNING.SMALLBIRD_HATCH_CRACK_TIME)
inst.components.hatchable:SetHatchTime(TUNING.SMALLBIRD_HATCH_TIME)
inst.components.hatchable:SetHatchFailTime(TUNING.SMALLBIRD_HATCH_FAIL_TIME)
inst.components.hatchable:SetHeaterPrefs(false, nil, true)`,
      },
      {
        kind: 'p',
        text: '`SetHeaterPrefs(day, dusk, night)` 的三个参数表示「该时段是否希望被加热」：`false` = 有热源就太热，`true` = 没热源就太冷，`nil` = 怎样都行（`components/hatchable.lua:16-29, 86-104`）。所以高脚鸟蛋的偏好是：**白天怕热、黄昏无所谓、夜晚怕冷**。',
      },
      {
        kind: 'table',
        head: ['参数', '数值', '换算', '源码'],
        rows: [
          ['`SMALLBIRD_HATCH_CRACK_TIME`', '10 秒', '夜晚靠近热源累计 10 秒后破壳', '`tuning.lua:1240`'],
          ['`SMALLBIRD_HATCH_TIME`', '`total_day_time × 3`', '累计舒适 3 天（1440 秒）后孵化', '`tuning.lua:1241`'],
          ['`SMALLBIRD_HATCH_FAIL_TIME`', '`night_time × 0.5`', '半个夜晚 = **30 秒**连续不适即死亡', '`tuning.lua:1242`'],
          ['`HATCH_CAMPFIRE_RADIUS`', '4', '热源搜索半径', '`tuning.lua:1248`'],
          ['`HATCH_UPDATE_PERIOD`', '3 秒', '判定周期', '`tuning.lua:1247`'],
        ],
        note: '`seg_time = 30` 秒、`night_segs = 2`，所以 `night_time = 60` 秒（`tuning.lua:19-29`）。',
      },
      { kind: 'h', text: '每 3 秒一次的判定' },
      {
        kind: 'p',
        text: '`components/hatchable.lua:106-155` 每 3 秒在蛋周围 4 格内找所有带 `HASHEATER` 标签的物体，把 `heater:GetHeat(self.inst)` 求和得到 `heatindex`：正值是热源（火堆、营火等），负值是冷源（吸热物体）。然后：',
      },
      {
        kind: 'list',
        items: [
          '`wants_heater` 为 `false` 却有热源 → `toohot`；为 `true` 却没热源 → `toocold`；为 `nil` 时不管热源；',
          '`wants_chiller` 全为 `false`，所以只要附近有冷源（`heatindex < 0`）就判 `toocold`；',
          '**未破壳阶段**：只有「想要热源且有热源」或「想要冷源且有冷源」时 `progress` 才累加，达到 10 秒就换成 `tallbirdegg_cracked`（破壳）；其余情况 `progress` 清零——这阶段不适不会致死，只会打断进度（`hatchable.lua:154-165`）；',
          '**破壳之后**：处于 `toohot` / `toocold` 就进入 `uncomfy` 并累计 `discomfort`；舒适时 `discomfort` 回落、`progress` 继续增加。`discomfort` 满 30 秒 → `dead`；`progress` 满 3 天 → `hatch`（`hatchable.lua:167-190`）。',
        ],
      },
      {
        kind: 'p',
        text: '`dead` 状态在 `prefabs/tallbirdegg.lua:127-142` 里处理：太热播 `egg_hot_explo` 并 `DropLoot`，太冷播 `egg_cold_freeze` 并 `DropLoot`，随后蛋被移除、不可再拾取。',
      },
      { kind: 'h', text: '还有两个容易忽略的细节' },
      {
        kind: 'list',
        items: [
          '**收进物品栏就暂停孵化**：蛋被拿起时触发 `OnPutInInventory` → `hatchable:StopUpdating()`，重新丢到地上才继续（`prefabs/tallbirdegg.lua:58-71`）；',
          '**进度满了也要有人在旁边**：进入 `hatch` 状态后还不会立刻出壳，必须等 `CheckHatch` 通过——蛋不在手上、位于可站立的地面，且 `playerprox` 4～6 格内有玩家靠近，才会真正 `SpawnPrefab("smallbird")`（`prefabs/tallbirdegg.lua:36-47, 246-250`）。破壳后的蛋还带 `donotautopick` 标签，不会被自动捡起。',
        ],
      },
      {
        kind: 'callout',
        title: '实用结论',
        text: '晚上要让蛋待在火边，白天把火灭掉或把蛋拎远点；黄昏是安全窗口，怎么放都行。另外它同时还是食材：`edible` 食物类型为 `MEAT`，也可以被烤成 `tallbirdegg_cooked`（`prefabs/tallbirdegg.lua:174-187`）。',
      },
    ],
    sources: [
      { file: 'prefabs/tallbirdegg.lua', lines: '36-47', note: 'CheckHatch：需要玩家靠近且蛋在地上才会孵化' },
      { file: 'prefabs/tallbirdegg.lua', lines: '58-71', note: '拿起暂停更新，放下恢复' },
      { file: 'prefabs/tallbirdegg.lua', lines: '104-142', note: 'OnHatchState：破壳、不适动画、死亡掉落' },
      { file: 'prefabs/tallbirdegg.lua', lines: '174-215, 240-250', note: 'edible / cookable、hatchable 参数与 playerprox' },
      { file: 'components/hatchable.lua', lines: '16-29, 86-104', note: '默认偏好与设置函数' },
      { file: 'components/hatchable.lua', lines: '106-190', note: 'OnUpdate：热源判定、破壳、不适与孵化' },
      { file: 'tuning.lua', lines: '1240-1248', note: 'SMALLBIRD_HATCH_* 与 HATCH_* 常量' },
      { file: 'tuning.lua', lines: '19-29', note: 'seg_time 与 night_time 换算' },
    ],
    related: ['chester-morph', 'krampus'],
  },

  {
    id: 'enlightened-crown',
    segments: [
      { text: '戴上' },
      { text: '启迪之冠', link: 'enlightened-crown' },
      { text: '后攻击敌人，幽灵是「有概率」被召唤出来的吗？' },
    ],
    short: '戴上启迪之冠后攻击敌人，幽灵是「有概率」被召唤出来的吗？',
    answer: '不是概率。只要理智高于 85%，每一次攻击命中都会触发一只幽灵（每次扣 1 点理智，以 overtime 方式扣除）；它还同时是个腐坏速率为 0 的五格容器。',
    teaser: 'alterguardianhat_spawngestalt_fn 监听 onhitother，里面没有任何随机数；幽灵伤害 1.25 × 34 = 42.5，会跳过建筑、墙、气球、可砸物与扑克牌。',
    tags: ['物品', '战斗'],
    date: '2026-12-17',
    featured: false,
    blocks: [
      {
        kind: 'p',
        text: '`prefabs/hats.lua:3524-3570` 的 `alterguardian_spawngestalt_fn` 监听的是 `onhitother`（伤害结算后的命中事件）。函数体里**没有任何 `math.random` 或概率判定**：条件满足就直接 `SpawnPrefab("alterguardianhat_projectile")`。',
      },
      { kind: 'h', text: '触发条件与细节' },
      {
        kind: 'list',
        items: [
          '「启迪」状态：玩家理智百分比（`GetPercentWithPenalty()`）高于 `SANITY_BECOME_ENLIGHTENED_THRESH = 170/200`，即 **85%**（`tuning.lua:2188`）；`sanitydelta` 事件会即时切换启用 / 停用（`hats.lua:3515-3522`）；',
          '只响应 `data.from_doattack` 为真的攻击命中（`hats.lua:3525-3527`）；',
          '目标不能带 `structure`、`wall`、`balloon`、`smashable`、`deck_of_cards` 标签，也不能是 `gestalt_guard_evolved`（`hats.lua:3531-3532`）；',
          '每次触发扣 1 点理智：`owner.components.sanity:DoDelta(-1, true)`，第二参数为 `overtime`，不会播放理智音效（`hats.lua:3560-3562`）；',
          '幽灵在目标周围 3～5 格距离、±90° 的随机方向出现（`hats.lua:3554-3558`）；',
          '伤害为 `ALTERGUARDIANHAT_GESTALT_DAMAGE = wilson_attack * 1.25 = 34 × 1.25 = 42.5`（`tuning.lua:6213`、`prefabs/gestalt_alterguardian_projectile.lua:399`）。',
        ],
      },
      { kind: 'h', text: '它还是个腐坏速率为 0 的容器' },
      {
        kind: 'code',
        file: 'prefabs/hats.lua',
        lines: '3686-3691',
        code: `inst:AddComponent("container")
inst.components.container:WidgetSetup("alterguardianhat")
inst.components.container.acceptsstacks = false

inst:AddComponent("preserver")
inst.components.preserver:SetPerishRateMultiplier(0)`,
      },
      {
        kind: 'p',
        text: '容器一共 5 格（`containers.lua:1812-1819`），只接受带 `spore` 或 `lunarseed` 标签的物品（`containers.lua:1821-1824`），不能堆叠。`preserver:SetPerishRateMultiplier(0)` 让放进去的东西腐坏速率为 0——单从保鲜角度说，它就是个随身小冰箱。（另外它还带 `equippable.is_magic_dapperness`，每秒 −`CRAZINESS_SMALL` 理智，`hats.lua:3683-3684`。）',
      },
      { kind: 'h', text: '月之种子的强化' },
      {
        kind: 'p',
        text: '容器里带 `lunarseed` 标签的种子会按数量改写幽灵伤害（`hats.lua:3372-3380`、`tuning.lua:6214-6216`）：种子数 `min(数量, 3) / 3 × 25%` 的物理伤害被转换为位面伤害；超过 3 颗后，多出的种子再把额外物理伤害按比例加到最多 +25% 威尔逊攻击力；塞满全部 5 格（`lunarseedsmaxed`）还会额外触发诱导疯狂（`lunacyhat`）与自动种植流程（`hats.lua:3383-3395`）。',
      },
    ],
    sources: [
      { file: 'prefabs/hats.lua', lines: '3372-3380', note: '种子数量 → 位面转换与额外伤害' },
      { file: 'prefabs/hats.lua', lines: '3515-3522', note: '理智阈值开关启迪状态' },
      { file: 'prefabs/hats.lua', lines: '3524-3570', note: 'alterguardian_spawngestalt_fn：无概率的必触发' },
      { file: 'prefabs/hats.lua', lines: '3676-3691', note: '减理智、容器与 preserver 0 腐坏' },
      { file: 'containers.lua', lines: '1812-1824', note: '5 格容器、仅接受 spore / lunarseed' },
      { file: 'tuning.lua', lines: '2188', note: 'SANITY_BECOME_ENLIGHTENED_THRESH = 170/200' },
      { file: 'tuning.lua', lines: '6213-6216', note: 'ALTERGUARDIANHAT_* 伤害常量' },
      { file: 'prefabs/gestalt_alterguardian_projectile.lua', lines: '399', note: '幽灵弹体伤害赋值' },
    ],
    related: ['abigail-damage', 'chester-morph'],
  },

  {
    id: 'crockpot-tie',
    segments: [
      { text: '往烹饪锅里丢 6 颗浆果（或 3 个石榴），既满足' },
      { text: '果酱', link: 'crockpot-tie' },
      { text: '又满足' },
      { text: '水果杂烩', link: 'crockpot-tie' },
      { text: '的配方——最后会端出什么？' },
    ],
    short: '往烹饪锅里丢 6 颗浆果（或 3 个石榴），既满足果酱又满足水果杂烩的配方——最后会端出什么？',
    answer: '五五开。两张配方优先级同为 0，代码会在并列最高优先级的候选里按 weight 加权随机挑一个（默认权重都是 1）。',
    teaser: 'cooking.lua 的 CalculateRecipe：先筛出 priority 最高的一批配方，再在它们之间掷骰子。果酱与水果杂烩各 50%；湿浆糊优先级是 −10，肉丸是 −1。',
    tags: ['烹饪', '机制'],
    date: '2026-12-17',
    featured: false,
    blocks: [
      {
        kind: 'p',
        text: '在 `cooking.lua:239-287` 里，烹饪结果不是「唯一匹配」：',
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          '`GetCandidateRecipes` 遍历所有 `test` 通过的配方，按 `priority` 从高到低排序；',
          '只保留与最高优先级相同的那一批 `top_candidates`（`cooking.lua:249-263`）；',
          '`CalculateRecipe` 再按 `weight`（未定义时默认为 1）排序，取 `math.random() * total`，逐个减去权重，直到 ≤ 0 的那个就是结果（`cooking.lua:268-287`）。',
        ],
      },
      {
        kind: 'code',
        file: 'cooking.lua',
        lines: '272-287',
        code: `table.sort( candidates, function(a,b) return (a.weight or 1) > (b.weight or 1) end )
local total = 0
for k,v in pairs(candidates) do
    total = total + (v.weight or 1)
end

local val = math.random()*total
local idx = 1
while idx <= #candidates do
    val = val - candidates[idx].weight
    if val <= 0 then
        return candidates[idx].name, candidates[idx].cooktime or 1
    end

    idx = idx+1
end`,
      },
      { kind: 'h', text: '落到果酱与水果杂烩' },
      {
        kind: 'list',
        items: [
          '`jammypreserves`（`preparedfoods.lua:253-255`）：`tags.fruit and not tags.meat and not tags.veggie and not tags.inedible`，`priority = 0`；',
          '`fruitmedley`（`preparedfoods.lua:265-268`）：`tags.fruit and tags.fruit >= 3 and not tags.meat and not tags.veggie`，`priority = 0`；',
          '6 颗浆果：每颗 `fruit = 0.5`（`cooking.lua:92`），合计 3.0，两条配方同时成立、同为 0 优先级 → 在两者之间 50 / 50 随机。3 个石榴（每个 `fruit = 1`，`cooking.lua:86`）同理。',
        ],
      },
      {
        kind: 'p',
        text: '优先级阶梯决定了平时为什么「总是」稳定：湿浆糊 `wetgoop` 的优先级是 −10（`preparedfoods.lua:355`，`test` 恒真），肉丸是 −1（`preparedfoods.lua:188`），只有没有任何更高优先级配方匹配时才轮到它们。只要出现并列第一，结果就是概率性的。',
      },
      {
        kind: 'callout',
        title: '反直觉的稳定做法',
        text: '3 个石榴 + 1 根树枝（正好 4 格）：果酱要求「不能有不可食用物」于是出局；而水果杂烩的判定根本不检查 `inedible`，只剩它一个候选——反而 100% 稳定。',
      },
    ],
    sources: [
      { file: 'cooking.lua', lines: '239-287', note: 'GetCandidateRecipes 与 CalculateRecipe 的优先级 / 权重随机' },
      { file: 'cooking.lua', lines: '85-93', note: '水果食材的 fruit 标签值' },
      { file: 'preparedfoods.lua', lines: '253-276', note: 'jammypreserves 与 fruitmedley 的 test / priority' },
      { file: 'preparedfoods.lua', lines: '185-197', note: 'meatballs（priority −1）' },
      { file: 'preparedfoods.lua', lines: '352-363', note: 'wetgoop（priority −10，test 恒真）' },
      { file: 'cooking.lua', lines: '134', note: 'twigs 带 inedible = 1 标签' },
    ],
    related: ['warly-food-memory'],
  },

  {
    id: 'ham-bat',
    segments: [
      { text: '火腿棒不是固定伤害：新鲜时是 59.5（1.75 倍威尔逊攻击力），但它会随着新鲜度一路掉伤害——快腐烂时，保底还剩多少？' },
    ],
    short: '火腿棒不是固定伤害：新鲜时是 59.5（1.75 倍威尔逊攻击力），但它会随着新鲜度一路掉伤害——快腐烂时，保底还剩多少？',
    answer: '一半：29.75。UpdateDamage 先算 59.5 × 新鲜度%，再用 Remap 映射到 [0.5 × 59.5, 59.5]，所以最低也有 50% 伤害。',
    teaser: 'prefabs/hambat.lua：每次命中、装备 / 卸下与读档时重算伤害；HAMBAT_MIN_DAMAGE_MODIFIER = 0.5；腐坏时间 PERISH_MED = 10 天，腐烂后变成腐烂食物。',
    tags: ['物品', '战斗'],
    date: '2026-12-17',
    featured: false,
    blocks: [
      {
        kind: 'p',
        text: '`prefabs/hambat.lua:7-13` 的 `UpdateDamage` 每次都会按保鲜度重算武器伤害：',
      },
      {
        kind: 'code',
        file: 'prefabs/hambat.lua',
        lines: '7-13',
        code: `local function UpdateDamage(inst)
    if inst.components.perishable and inst.components.weapon then
        local dmg = TUNING.HAMBAT_DAMAGE * inst.components.perishable:GetPercent()
        dmg = Remap(dmg, 0, TUNING.HAMBAT_DAMAGE, TUNING.HAMBAT_MIN_DAMAGE_MODIFIER*TUNING.HAMBAT_DAMAGE, TUNING.HAMBAT_DAMAGE)
        inst.components.weapon:SetDamage(dmg)
    end
end`,
      },
      {
        kind: 'p',
        text: '`HAMBAT_DAMAGE = wilson_attack * 1.75 = 59.5`、`HAMBAT_MIN_DAMAGE_MODIFIER = 0.5`（`tuning.lua:353-354`，`wilson_attack = 34` 在 `tuning.lua:37`）。`Remap(x, 0, 59.5, 29.75, 59.5)` 把「59.5 × 新鲜度%」线性映射到 50%～100%：',
      },
      {
        kind: 'table',
        head: ['新鲜度', '实际伤害'],
        rows: [
          ['100%', '59.5'],
          ['75%', '52.06'],
          ['50%', '44.625'],
          ['25%', '37.19'],
          ['0%（即将腐烂）', '29.75'],
        ],
        note: '公式等价于 `29.75 + 29.75 × 新鲜度%`。',
      },
      { kind: 'h', text: '什么时候重算？' },
      {
        kind: 'list',
        items: [
          '命中后：`weapon:SetOnAttack(UpdateDamage)`（`prefabs/hambat.lua:77-78`）；',
          '装备时与卸下时：`onequip` / `onunequip` 各调一次（`hambat.lua:19-21, 33-35`）；',
          '读档时：`OnLoad`（`hambat.lua:15-17`）。',
        ],
      },
      {
        kind: 'p',
        text: '所以把火腿棒放进冰箱保鲜、要用时再拿出来，伤害按取出那一刻的新鲜度算；而在一场长时间的 Boss 战里，每次命中都重算一次，它会越打越软。它走的是 `perishable`，`PERISH_MED = 10 × total_day_time` = 10 天（`tuning.lua:2048`），腐烂后 `onperishreplacement = "spoiled_food"`（`hambat.lua:71-78`）。',
      },
      {
        kind: 'callout',
        title: '容易误会的地方',
        text: '面板上的 59.5 只在 100% 新鲜时成立。0% 新鲜度并不会掉到 0——`Remap` 的下界就是 `HAMBAT_MIN_DAMAGE_MODIFIER × HAMBAT_DAMAGE` = 29.75，仍比威尔逊徒手 / 长矛的 34 略低。',
      },
    ],
    sources: [
      { file: 'prefabs/hambat.lua', lines: '7-21, 33-35', note: 'UpdateDamage 与触发时机' },
      { file: 'prefabs/hambat.lua', lines: '71-78', note: 'perishable 设置与 SetOnAttack' },
      { file: 'tuning.lua', lines: '37, 353-354', note: 'wilson_attack = 34 / HAMBAT_DAMAGE / MIN_DAMAGE_MODIFIER' },
      { file: 'tuning.lua', lines: '2048', note: 'PERISH_MED = 10 × total_day_time' },
    ],
    related: ['abigail-damage', 'enlightened-crown'],
  },

  {
    id: 'spices',
    segments: [
      { text: '沃利的四种香料里，有三种会在吃下后挂上一个持续半天（240 秒）的增益；剩下那一种直接改料理本身，让它的生命回复 +25%。是哪一种？' },
    ],
    short: '沃利的四种香料里，有三种会在吃下后挂上一个持续半天（240 秒）的增益；剩下那一种直接改料理本身，让它的生命回复 +25%。是哪一种？',
    answer: '盐（Seasoning Salt / spice_salt）。蒜粉、糖粉、辣椒粉分别触发减伤、工作加速与攻击增益，各持续 240 秒。',
    teaser: '辣椒：伤害 ×1.2；蒜粉：受伤 ×2/3；糖粉：砍 / 挖 / 锤工作量 ×2；盐：生命 +25%。三种增益都能靠再吃一份同类香料料理刷新回 4 分钟，但不会叠加。',
    tags: ['烹饪', '物品'],
    date: '2026-12-17',
    featured: false,
    blocks: [
      {
        kind: 'p',
        text: '`prefabs/spices.lua` 只注册了四种香料物品；真正起效的部分在 `spicedfoods.lua:5-25` 的 `SPICES` 表与 `tuning.lua:4617-4632`：',
      },
      {
        kind: 'table',
        head: ['香料', '吃下后的效果', '具体数值', '持续'],
        rows: [
          ['辣椒粉（Chili Flakes，`spice_chili`）', '`buff_attack`：攻击伤害提高', '`BUFF_ATTACK_MULTIPLIER = 1.2`（×1.2）', '`total_day_time × 0.5` = 240 秒'],
          ['蒜粉（Garlic Powder，`spice_garlic`）', '`buff_playerabsorption`：减伤', '外部吸收 +`1/3` → 受伤 ×(1 − 1/3) = 2/3', '240 秒'],
          ['糖晶（Honey Crystals，`spice_sugar`）', '`buff_workeffectiveness`：砍树 / 挖矿 / 锤击工作量 ×2', '`BUFF_WORKEFFECTIVENESS_MODIFIER = 2`', '240 秒'],
          ['调味盐（Seasoning Salt，`spice_salt`）', '没有 buff：直接让这份料理的生命回复 +25%', '`SPICE_MULTIPLIERS.SPICE_SALT = { HEALTH = 0.25 }`', '本餐'],
        ],
        note: '名称见 `strings.lua:3217-3220`；持续时间 `tuning.lua:4623-4625`。',
      },
      { kind: 'h', text: '加香料的料理工序' },
      {
        kind: 'p',
        text: '`GenerateSpicedFoods`（`spicedfoods.lua:27-83`）为每道菜生成四个变体：配方要求同时有原菜和对应香料，`priority = 100`、`cooktime = 0.12`；`basename` 指回原菜名（所以沃利的味觉记忆按原菜算，见[沃利味觉记忆](/entry/warly-food-memory/)）。辣椒还会把原本不热的料理改成热食：`temperature = HOT_FOOD_BONUS_TEMP`、`temperatureduration = FOOD_TEMP_LONG`、`nochill = true`（`:49-57`）。',
      },
      { kind: 'h', text: '增益怎么生效' },
      {
        kind: 'list',
        items: [
          '蒜粉：`foodbuffs.lua:5-15` 往 `health.externalabsorbmodifiers` 里塞 `1/3`；`Health:DoDelta` 对伤害乘上 `(1 − 外部吸收)`（`components/health.lua:627-628`）→ 实际只吃 2/3 伤害；',
          '辣椒：`foodbuffs.lua:17-27` 用 `combat.externaldamagemultipliers` 乘 `1.2`；',
          '糖粉：`foodbuffs.lua:29-44` 给 `workmultiplier` 的 CHOP / MINE / HAMMER 三个动作加 `×2`；`actions.lua:1714-1717` 把基础工作量乘上这个倍率 → 砍树、挖矿、锤击一挥顶两挥；',
          '盐：`components/edible.lua:136-140` 在 `GetHealth` 里把 `0.25` 加到回复倍率上（`sanity` 走 `:89-90`，目前没有配置）。',
        ],
      },
      {
        kind: 'p',
        text: '刷新规则：再次吃到同一种增益时，`OnExtended` 会停掉并重启 `buffover` 计时器（`foodbuffs.lua:163-166`）→ 时长刷新回 240 秒；数值本身是带固定 source 的 Set 而非 Add，所以吃两份不会叠成 ×1.44 或减伤 2/3。',
      },
    ],
    sources: [
      { file: 'prefabs/spices.lua', lines: '8-42', note: '四种香料物品定义' },
      { file: 'spicedfoods.lua', lines: '5-25', note: 'SPICES 表：garlic / sugar / chili 的 oneatenfn 与依赖 buff' },
      { file: 'spicedfoods.lua', lines: '27-58', note: 'GenerateSpicedFoods：变体配方、priority = 100、辣椒附加热食' },
      { file: 'tuning.lua', lines: '4617-4620, 4623-4632', note: 'SPICE_MULTIPLIERS 与 BUFF_* 数值 / 时长' },
      { file: 'prefabs/foodbuffs.lua', lines: '5-44, 163-166, 219-221', note: '三种增益的挂载 / 卸载、刷新与时长' },
      { file: 'components/health.lua', lines: '627-628', note: 'externabsorbmodifiers 对伤害的折算' },
      { file: 'actions.lua', lines: '1714-1717', note: 'workmultiplier 与基础工作量相乘' },
      { file: 'components/edible.lua', lines: '136-140', note: '盐：GetHealth 回复倍率 +0.25' },
    ],
    related: ['warly-food-memory', 'crockpot-tie'],
  },
];
