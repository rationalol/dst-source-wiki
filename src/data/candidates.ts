import type { Candidate } from './types';

/**
 * 「候选」= 读源码时撞见、但还没写成正式词条的线索。
 * 这里只写已经亲眼在源码里看到的锚点，不写道听途说的结论。
 */
export const candidates: Candidate[] = [
  {
    id: 'crown-lunarseed-planting',
    title: '启迪之冠塞满月之种子后，幽灵会去「种」月玻璃',
    status: '整理中',
    lead: '`lunarseedsmaxed`（5 格全满）时，头冠会按 tick 扫描附近发光的月玻璃 `moonglass_charged`，并让 `gestalt_guard_evolved` 幽灵带着种子飞过去「种植」。种植成功的判定、产物与冷却时间还没逐行核对完。',
    next: '梳理 `alterguardianhat_lunarseedplanting_*` 全流程与 `moonglass_charged` / `lunarplant` 的交互，写清触发条件与实际收益。',
    anchor: { file: 'prefabs/hats.lua', lines: '3178-3370', note: 'alterguardianhat_lunarseedplanting_findmoonglass / tick / onreachdest' },
  },
  {
    id: 'wx78-backup-body',
    title: 'WX-78 的「备份身体」到底在什么情况下生成？',
    status: '待考证',
    lead: '`prefabs/wx78.lua:589-612` 有 `CanSpawnBackupBody` / `TryToSpawnBackupBody`，会生成 `wx78_backupbody`；另有一个 `wx78_possessedbody`（被附身的身体，也带 `luckuser`）。两份身体的触发条件、与死亡 / 虚空面具的关系尚未梳理。',
    next: '对照 `wx78_backupbody.lua` 与 `wx78_possessedbody.lua`，确认备份身体的存续时间、可被谁使用，以及是否影响 `luckuser` 的幸运值。',
    anchor: { file: 'prefabs/wx78.lua', lines: '589-612', note: 'CanSpawnBackupBody / TryToSpawnBackupBody' },
  },
  {
    id: 'hound-warglet-upgrade',
    title: '猎犬波次「升级」成 Varglet 时，到底替换掉几只？',
    status: '待复现',
    lead: '`ShouldUpgrade` 只返回一个布尔值（`components/hounded.lua:82-98`），但调用处按 `upgrade, houndcount, local_wave_pre_upgraded` 三个返回值解构，且随后 `- (houndcount or 5)`（`hounded.lua:952-969`）。`houndcount` 永远是 `nil`，所以看起来固定按 5 只扣减并刷一只 `warglet`——需要进游戏或搭最小复现确认。',
    next: '查 `ReleaseSpawn` 与 `GetSpawnPrefab(upgrade)`，确认一波里出现 Varglet 后剩余猎犬的数量，再决定并入「犬潮」词条还是单列。',
    anchor: { file: 'components/hounded.lua', lines: '938-980', note: '升级判定与数量扣减' },
  },
  {
    id: 'luck-formula-audit',
    title: 'LuckFormulas 里四十多条公式，哪些真的会影响日常玩法？',
    status: '待考证',
    lead: '`componentutil.lua:2129-2200` 的公式表覆盖了从 `BirdDropItem`、`CriticalStrike` 到 `MonsterFollowPlayer`、`PirateRaidsSpawn` 的大量判定。目前只逐条核对过 `DropWetTool`、`LightningStrike`、`LuckyRabbitSpawn` 等少数几条。',
    next: '把每个公式在源码里的调用点找出来，按「能稳定感知 / 只有数据党能感知 / 几乎无感」分类，做成一张完整的幸运值影响表。',
    anchor: { file: 'componentutil.lua', lines: '2129-2200', note: 'LuckFormulas 全表' },
  },
  {
    id: 'hunter-legacy-constants',
    title: '狩猎系统里两个“没人用”的常量：MIN_HUNT_DISTANCE 与 HUNT_SPRING_RESET_TIME',
    status: '待考证',
    lead: '`tuning.lua:974, 978` 定义了 `HUNT_SPRING_RESET_TIME = 3 天` 与 `MIN_HUNT_DISTANCE = 300`（注释：离上一只野兽不足这个距离就不会有新猎物），但 `components/hunter.lua` 里只有一行被注释掉的调试输出引用了后者，前者在整个脚本树里无人引用。不确定是旧版规则残留，还是预留给未来内容。',
    next: '对照旧版本源码与更新日志，确认它们是否曾经生效、为何被停用；若强行启用，会怎样改变「狩猎踪迹」的刷新节奏。',
    anchor: { file: 'tuning.lua', lines: '973-979', note: 'HUNT_RESET_TIME / HUNT_SPRING_RESET_TIME / MIN_HUNT_DISTANCE / MAX_DIRT_DISTANCE' },
  },
];
