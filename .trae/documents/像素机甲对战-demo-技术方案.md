## 1. 架构设计
```mermaid
flowchart TD
    A["用户输入层"] --> B["React 页面层"]
    B --> C["Zustand 游戏状态层"]
    C --> D["战斗规则与判定模块"]
    D --> E["像素渲染组件层"]
    E --> F["浏览器动画帧与 CSS 动画"]
```

## 2. 技术描述
- 前端：React@18 + TypeScript + Vite + Tailwind CSS
- 初始化工具：vite-init
- 状态管理：Zustand
- 动画方案：React 状态驱动 + CSS 动画 + `requestAnimationFrame`
- 后端：无，使用纯前端本地状态即可完成 Demo
- 数据：无持久化数据库，采用内存中的初始机甲配置与战斗状态
- 测试：Vitest + React Testing Library，覆盖核心战斗规则与界面渲染

## 3. 路由定义
| 路由 | 用途 |
|-------|---------|
| / | 像素机甲对战主页面，承载战斗演示与重新开始 |

## 4. 核心模块定义
### 4.1 状态模型
```ts
type FighterAction = 'idle' | 'move' | 'attack' | 'guard' | 'hit' | 'down'

type FighterState = {
  id: 'alpha' | 'beta'
  name: string
  health: number
  x: number
  y: number
  direction: 1 | -1
  isGuarding: boolean
  action: FighterAction
  attackCooldown: number
  hitCooldown: number
}

type MatchState = {
  fighters: [FighterState, FighterState]
  winner: null | 'alpha' | 'beta'
  phase: 'ready' | 'fight' | 'finished'
}
```

### 4.2 战斗规则
- 双方机甲共享一维横向战斗空间，地面高度固定，保证控制与展示简洁。
- 攻击为近距离前方判定，需同时满足方向正确、距离足够、冷却结束。
- 防御状态下受到的伤害减少，并降低击退距离。
- 命中后触发短暂无敌或受击硬直，避免一帧内重复多次扣血。
- 血量降至 0 后立即进入结束状态，锁定输入并显示胜负弹层。

### 4.3 组件拆分
| 组件/模块 | 责任 |
|-----------|------|
| `src/pages/GamePage.tsx` | 组织页面结构、连接状态、挂载主舞台 |
| `src/components/BattleStage.tsx` | 承载战斗场景、角色渲染、特效层 |
| `src/components/MechSprite.tsx` | 根据状态绘制单个机甲像素形象与动画 |
| `src/components/HudPanel.tsx` | 展示标题、血条、提示信息 |
| `src/components/ControlsPanel.tsx` | 展示双方键位说明 |
| `src/components/ResultOverlay.tsx` | 展示胜负结果与重开按钮 |
| `src/store/useGameStore.ts` | 管理战斗状态、输入响应、主循环更新 |
| `src/utils/combat.ts` | 存放伤害结算、距离判断、胜负判断等纯函数 |
| `src/utils/pixelArt.ts` | 机甲像素块布局、颜色映射、动画偏移辅助 |

## 5. 接口定义
本项目不需要后端接口，所有逻辑在浏览器本地执行。

## 6. 数据模型
### 6.1 游戏配置模型
```ts
type FighterConfig = {
  id: 'alpha' | 'beta'
  name: string
  primaryColor: string
  accentColor: string
  startX: number
  controls: {
    left: string
    right: string
    attack: string
    guard: string
  }
}
```

### 6.2 初始数据策略
- 预设两台机甲：`RX-ALPHA` 与 `BZ-BETA`。
- 默认血量统一，保证对战公平。
- 初始站位分居舞台左右两侧，避免开局重叠。
- 可将平衡参数集中在常量文件中，便于后续快速调节移动速度、攻击距离、伤害值与格挡减伤比例。

## 7. 实现说明
- 使用 React 单页结构快速搭建可运行 Demo。
- 以 Zustand 统一处理输入状态、战斗更新和回合重置，避免多层组件传参。
- 用程序化像素块替代外部图片资源，降低素材制作成本，同时保持复古视觉一致性。
- 将判定逻辑抽为纯函数，便于单元测试与数值调整。
- 启动开发服务器后通过浏览器进行实际对战验证，确保键位、命中与结算流程完整可用。
