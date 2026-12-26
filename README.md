# 贾相堃（Xiangkun Jia）个人学术主页

[访问主页](https://ajax4sec.github.io/) · [全部论文](https://ajax4sec.github.io/publications/) · [GitHub](https://github.com/ajax4sec)

本仓库维护贾相堃在中国科学院软件研究所的个人学术主页，展示研究方向、代表性论文、学术服务和联系方式。论文页支持按题名、作者、会议或年份搜索，也可以按研究方向筛选。

网站使用静态 HTML、CSS 和 JavaScript。仓库中的网页可直接发布，无需安装 Ruby、运行 Jekyll 或编写 GitHub Actions 工作流。

## 本地预览

在包含 `index.html` 的仓库根目录运行以下命令。

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Windows 下也可以使用 `py -m http.server 8000 --bind 127.0.0.1`。打开 [本地首页](http://127.0.0.1:8000/) 和 [本地论文页](http://127.0.0.1:8000/publications/)，按 Ctrl+C 停止服务。

页面使用以 `/` 开头的资源路径。直接双击 HTML 文件可能导致样式、图片或链接失效。

## 更新内容

| 要修改的内容 | 文件或目录 |
| --- | --- |
| 个人简介、研究方向、代表作、学术服务和联系方式 | `index.html` |
| 按年份排列的完整论文列表 | `publications/index.html` |
| 个人照片 | `images/jia3.jpg` |
| 页面配色、字体、布局及移动端样式 | `assets/css/site.css` |
| 导航菜单、论文搜索和主题筛选 | `assets/js/site.js` |
| 旧版主页和已有论文 PDF | `old-version/`、`old-version/papers/` |
| 旧地址跳转和错误页 | `about.html`、`about/index.html`、`404.html` |

### 新增论文

1. 在 `publications/index.html` 中找到对应年份的 `data-year-group`。如需新增年份，复制整个 `section.publication-year`，同步修改年份、标题的 `id` 和对应的 `aria-labelledby`，再清除复制过来的旧论文。
2. 在该年份的 `publication-year__items` 中复制一条完整的 `<article class="publication" ...>...</article>`。修改题名、作者、会议、年份和资源链接。为论文设置页面内唯一的 `id`，并确保 `aria-labelledby` 与该论文的标题 `id` 一致。
3. 更新下表中的三个属性。只修改可见文字会导致搜索或筛选结果与页面内容不一致。
4. 更新 `id="publication-count"` 中的默认总数。需要在首页展示时，将同一条论文复制到 `index.html` 的 “Selected publications” 列表。**首页与论文页需要分别维护。**

| 属性 | 填写规则 |
| --- | --- |
| `data-year` | 与页面显示的发表年份一致 |
| `data-topics` | 从 `analysis`、`fuzzing`、`vulnerability`、`malware` 中选择，多个值用空格分隔。页面上的 “Supply chain” 对应 `vulnerability` |
| `data-search` | 填入题名、全部作者、会议全称与简称、年份等搜索关键词 |

如需提供论文下载，可将有权公开的 PDF 放入 `old-version/papers/`，沿用已有论文的链接样式。路径和文件名的大小写须与仓库一致。移动或删除旧文件前，请检查已有引用。

## 发布到 GitHub Pages

首次从旧版迁移时，先备份未提交的修改。将静态站点文件放在 `master` 分支根目录，确保 `index.html` 和隐藏文件 `.nojekyll` 位于同一级。若旧仓库仍有 `.github/workflows/pages.yml`，请移除该自定义部署文件。仅覆盖同名文件会保留旧工作流。

在仓库的 **Settings → Pages → Build and deployment** 中确认以下设置。

| 设置 | 值 |
| --- | --- |
| Source | Deploy from a branch |
| Branch | `master` |
| Folder | `/ (root)` |

保存设置后，后续更新只需将网页改动提交到 `master`。例如，同时修改首页和论文页后，可在本地 `master` 分支执行以下命令。若新增了图片或 PDF，记得一并暂存。

```bash
git add index.html publications/index.html
git diff --cached --stat
git commit -m "Update selected publications and publication list"
git push origin master
```

`.nojekyll` 用于跳过 Jekyll 构建。即使采用分支发布，GitHub 仍会显示 Pages 内置部署记录。详见 [GitHub Pages 发布源说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

## 发布后检查

- 打开首页和论文页，确认照片、样式、导航及论文下载链接正常。
- 用新论文的题名和作者分别搜索，再点击对应主题检查筛选结果。
- 若仍显示旧页面，先确认提交已推送到 `master`，再检查 Pages 部署状态并强制刷新浏览器。
- 若首页出现 404，检查发布目录中是否直接包含 `index.html`，避免解压时多套一层目录。
