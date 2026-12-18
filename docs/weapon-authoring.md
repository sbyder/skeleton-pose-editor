# AI 制作持械动作前的装备选择

1. 读取目标角色包、角色已有武器和动作的 weaponId。用户指定原武器或修改现有动作时保留原件及其握点。空手动作不加武器。
2. 新装备先运行 `node tools/weapon.cjs list`，按持法、轮廓和用途选模板。用 `node tools/weapon.cjs list spear` 查看单款参数、默认值和范围。无需打开编辑器。
3. 优先改柄长、握距、头部比例和颜色。模板确实不适合时再新增可复用款式和测试。用户明确要求的专属外观优先。
4. 将装备写入实际加载的角色包，再创建同装备待机和动作。不要只在临时导出的副本上工作。工作台不会自动读取任意 JSON 文件。

## JSON 角色包

在仓库根目录运行，输出文件需是新路径。再次编辑同款会合并旧参数，保留 ID。修改会影响引用它的所有动作，勿擅改已定稿装备。

```sh
node tools/weapon.cjs equip spear hero.json hero-spear.json '{"length":480,"position":38,"support":62}'
node tools/weapon.cjs equip dual hero-spear.json hero-both.json '{"size":110,"offSize":90}'
```

## JS 注册的角色

在加载模板库后、注册角色前调用同一个接口。浏览器入口为 window.WeaponTemplates，Node 示例见下方。index.html 已在角色脚本前加载模板库。不要把多个角色绑定到同一个可变对象。

```js
const weapons = require('./weapon-templates.js');
const weaponId = weapons.equip(bundle, 'bow', {span: 440, draw: 0});
```

返回的 weaponId 写入动作，清除冲突的 unarmed 标记。工具只写装备，不替换或创建动作。模板目录的 mode 决定后续处理。

| mode | 动作约定 |
| --- | --- |
| single | 右手单持，检查短兵器是否被身体挡住 |
| paired | 两件共用一个 weaponId，左右腕独立旋转。遍历所有关联 parts，副手用 part.grip，不启用长柄 IK |
| two_hand | 右手主握，左手沿柄。持续握持时设置 gripConstraint 为 {weaponId, enabled:true}，采样检查副手误差 |
| bow | 右手持弓，左手拉弦。draw 是整件装备的跟随百分比。100 时左手必须在静止弦中点起始，放弦时回到中点。不要为了单个动作改动共用弓的参数 |

握点百分比从头端向柄尾计算。检查握距与角色臂长、手掌宽度是否匹配。修改柄长后复查旧滑动关键帧。导出时保留 data.weapons、所有关联 parts、files 和动作。按[本地验收](rig-visual-review.md)检查待机、关键帧、插值和收势，并说明模板 key、覆盖参数和复用的动作。
