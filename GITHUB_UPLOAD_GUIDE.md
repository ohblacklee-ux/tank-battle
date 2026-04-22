## GitHub上传指南

由于本地没有安装GitHub CLI (gh)，需要手动创建GitHub仓库。请按照以下步骤操作：

### 步骤1：创建GitHub仓库

1. 登录你的GitHub账户
2. 点击右上角的 "+" 号，选择 "New repository"
3. 填写仓库信息：
   - **Repository name**: `tank-battle`
   - **Description**: `一个经典的HTML5坦克大战游戏`
   - 选择 **Public**（公开仓库）
   - 不要勾选 "Add a README file"（因为我们已经有了）
4. 点击 "Create repository"

### 步骤2：推送代码到GitHub

创建完仓库后，GitHub会显示类似以下的命令：

```bash
git remote add origin https://github.com/你的用户名/tank-battle.git
git branch -M main
git push -u origin main
```

请在你的终端中依次执行这些命令。

### 步骤3：验证

推送完成后，你可以：
1. 访问你的GitHub仓库页面
2. 确认所有文件都已上传
3. 点击 "index.html" 查看文件内容
4. 使用GitHub Pages功能部署游戏（可选）

### 可选：使用GitHub Pages部署游戏

1. 进入仓库的 "Settings" 页面
2. 找到 "Pages" 部分
3. 在 "Source" 下拉菜单中选择 "main" 分支
4. 点击 "Save"
5. 几分钟后，你的游戏将在 `https://你的用户名.github.io/tank-battle/` 上线

### 如果遇到问题

如果git remote add命令失败，可以尝试：

```bash
git remote remove origin  # 如果之前有添加过
git remote add origin https://github.com/你的用户名/tank-battle.git
git push -u origin main
```

祝你玩得开心！🎮