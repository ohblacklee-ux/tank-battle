# 坦克大战 (Tank Battle)

一个经典的HTML5坦克大战游戏，使用Canvas和JavaScript实现。

## 游戏特色

- 🎮 经典坦克大战玩法
- 🚀 流畅的移动和射击机制
- 💥 炫酷的爆炸粒子效果
- 👾 智能敌人AI
- 📊 得分和生命值系统
- ⏸️ 暂停/继续功能
- 🎯 响应式控制

## 如何运行

1. 克隆仓库到本地：
   ```bash
   git clone https://github.com/your-username/tank-battle.git
   ```

2. 进入项目目录：
   ```bash
   cd tank-battle
   ```

3. 用浏览器打开 `index.html` 文件，或者使用本地服务器运行：
   ```bash
   # 使用 Python
   python -m http.server 8000
   
   # 或者使用 Node.js
   npx http-server
   ```

4. 在浏览器中访问 `http://localhost:8000` 即可开始游戏！

## 游戏操作

- **方向键** ↑↓←→ - 控制坦克移动
- **空格键** - 发射子弹
- **开始游戏** - 开始新游戏
- **暂停** - 暂停/继续游戏
- **重新开始** - 重新开始游戏

## 游戏规则

- 消灭红色敌人坦克获得100分
- 被敌人子弹击中会失去一条生命
- 被敌人坦克撞到也会失去一条生命
- 初始有3条生命，生命用完游戏结束
- 消灭敌人后会随机生成新的敌人

## 技术栈

- HTML5 Canvas
- JavaScript (ES6+)
- CSS3

## 项目结构

```
tank-battle/
├── index.html      # 游戏主页面
├── style.css       # 游戏样式
├── script.js       # 游戏逻辑
└── README.md       # 项目说明
```

## 开发说明

游戏采用面向对象的方式编写，主要包含以下类：

- `Tank` - 坦克基类
- `EnemyTank` - 敌人坦克类
- `Bullet` - 子弹类
- `Particle` - 粒子效果类

游戏特性：
- 60 FPS 流畅运行
- 碰撞检测系统
- 粒子爆炸效果
- 响应式键盘控制

## 许可证

MIT License

## 作者

由Claude AI助手创建

---

享受游戏！🎮