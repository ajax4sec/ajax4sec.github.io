# 部署与维护说明

此版已从原站源码更新为简洁的蓝灰色学术主页。原有 19 篇论文、个人照片、学术服务、荣誉与已有资源链接保留；首页展示 8 篇精选论文，完整论文页支持搜索与主题筛选。

## 一、压缩包内的两个版本

- `source/`：Jekyll 源码，适合长期维护。新增论文修改 YAML 数据，然后重新构建。
- `deploy/`：已经构建好的静态站点，可以直接部署，不需要 Ruby 或 Jekyll。包含 `.nojekyll`。

这两个目录是两种部署方式，选择其中一种。不要把整个压缩包的顶层直接作为站点根目录；应使用所选目录里面的文件。

## 二、推荐：源码 + GitHub Actions

适用于继续使用 `https://ajax4sec.github.io/`。

1. 在本地打开原仓库，将压缩包中 `source/` 内的文件复制到仓库根目录，覆盖同名文件。务必包含 `.github/workflows/pages.yml` 等隐藏目录。保留仓库本身的 `.git`。
2. 如果仓库中有此前使用的 `.nojekyll`，移除该文件。不要把 `deploy/` 同时复制进源码根目录。
3. 提交并推送到 `master` 或 `main`。本包工作流监听这两个分支；若实际发布分支不同，请修改 `.github/workflows/pages.yml` 的 `on.push.branches`。
4. 在 GitHub 仓库的 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
5. 打开 Actions，运行或等待 **Build and deploy academic homepage** 工作流成功。若首次推送时尚未配置 Pages，可配置后手动重新运行工作流。

工作流使用 Ruby 3.3，依据 `Gemfile.lock` 安装依赖，构建后上传静态站点并发布。此交付只包含文件和工作流；未操作你的远程仓库，也未进行在线发布。

如果原仓库已有其他发布 Pages 的工作流，请只保留一个有效发布流程，以免相互覆盖。原包没有附带这些工作流，本包不能判断远程仓库的实际配置。

## 三、直接发布静态文件

适合希望马上上线、暂不运行构建工具的情况。

1. 将 `deploy/` 内的全部文件（包括 `.nojekyll`）放入专门的静态发布分支，例如 `gh-pages`，位于该分支根目录。
2. 在 **Settings → Pages → Source** 选择 **Deploy from a branch**。
3. 选择静态发布分支和 **/(root)**，保存。

使用此方式时不要同时让源码 Actions 工作流部署到同一站点。后续修改 `source/` 不会自动改变这份静态文件，需要重新构建并同步输出。

也可把 `deploy/` 的内容放到 Nginx、Apache 或其他静态托管服务的网站根目录。默认版本针对域名根路径生成；不要直接挂到一个任意子目录下。

## 四、本地预览

### 预览已构建静态版本（只需 Python 3）

在压缩包解压后的顶层执行：

```bash
python3 -m http.server 8000 --directory deploy
```

在浏览器打开 `http://localhost:8000/`，完整论文页为 `/publications/`。

请通过 HTTP 服务预览。直接双击 HTML 使用 `file://` 打开时，以 `/` 开头的资源链接无法正确解析。

### 预览或重新构建源码

建议使用 Ruby 3.3。进入 `source/` 后：

```bash
gem install bundler -v 2.5.22
bundle install
bundle exec jekyll serve
```

浏览器打开 `http://localhost:4000/`。Linux/macOS 也可以运行：

```bash
bash run_server.sh
```

生产构建：

```bash
JEKYLL_ENV=production bundle exec jekyll build --strict_front_matter
python3 scripts/check_site.py _site
```

输出位于 `_site/`。若通过静态分支发布，将输出复制到静态发布分支，并保留 `.nojekyll`。无需把本机的 `vendor/`、`.bundle/`、缓存或 `_site/` 提交到源码分支。

## 五、内容在哪里修改

| 内容 | 文件 |
| --- | --- |
| 姓名、邮箱、机构相关配置、可选外链 | `_config.yml` |
| 简介、教育经历、学术服务、荣誉 | `_pages/about.md` |
| 研究方向 | `_data/research.yml` |
| 论文完整数据 | `_data/publications.yml` |
| 新闻动态 | `_data/news.yml` |
| 导航顺序 | `_data/navigation.yml` |
| 论文条目展示方式 | `_includes/publication.html` |
| 完整论文页 | `_pages/publications.html` |
| 配色、字号、间距、响应式布局 | `assets/css/site.css` |
| 菜单与论文筛选 | `assets/js/site.js` |
| 照片 | `images/jia3.jpg` |

首页保留原来的 `_pages/about.md` 路径，内部采用 HTML 与 Liquid 组织布局。可直接修改文字，不需要手工更新编译后的 `index.html`。

### 新增论文

在 `_data/publications.yml` 中复制一条记录，更新其字段：

```yaml
- id: unique-paper-id
  title: 'Paper title'
  authors:
    - name: First Author
    - name: Xiangkun Jia
      corresponding: true
  year: 2027
  venue: 'Full conference or journal name'
  venue_short: 'Venue'
  classification: ''
  selected: false
  topics:
    - analysis
  links:
    - label: Paper
      url: 'https://example.com/replace-with-real-paper-url'
```

示例内容仅用于说明字段，发布前需换成真实信息。`id` 必须唯一；`selected: true` 会使论文出现在首页。首页沿用数据文件的排列顺序，完整列表自动按年份倒序分组。`topics` 可多选 `fuzzing`、`analysis`、`vulnerability`、`malware`。没有资源时使用 `links: []`，不需要填写占位链接。

Google Scholar、DBLP 和 CV 在 `_config.yml` 中留为空值，填写真实地址后才显示。旧版 CV 未作为当前简历推荐。新闻数据默认为空；填写实际动态后首页自动出现 News，并显示最新 5 条。

## 六、迁移到其他仓库或子路径

修改 `_config.yml`：

```yaml
url: https://your-name.github.io
baseurl: /your-repository
repository: your-name/your-repository
```

如果是 `your-name.github.io` 个人站，`baseurl` 应为空字符串。此版模板中的内部资源和导航使用 `relative_url`，工作流也会读取 Pages 提供的发布路径。改动域名或子路径后应重新构建，不要直接复用本包针对原域名生成的 `deploy/`。

## 七、数据保留说明

- 19 篇论文、作者顺序和已有外部资源链接按原文件迁移。
- QRS 2022 那篇论文的原作者列表中 `Jia Yan` 出现两次，本版保留原数据，未擅自删减。
- 部分中文论文的年份只出现在原文件的年份分组注释中，本版沿用该分组。
- 软件供应链报告保留原来的 2023 分组；报告名称中的 `2021–2022` 仍保留。可在确认实际出版年份后调整数据。
- 旧目录中的 4 份 PDF 已通过首页标题匹配，补入对应论文的 Paper 链接。请保留 `old-version/papers/`。
- 旧站的 `/#-publications`、`/#-academic-services`、`/#-honors-and-awards` 锚点，以及 `/about/`、`/about.html` 入口仍有对应处理。

## 八、官方部署资料

- GitHub Pages 发布来源：https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- GitHub Pages 自定义工作流：https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- Jekyll 文档：https://jekyllrb.com/docs/

本项目由原 AcadHomepage 项目改版；原模板受到 Minimal Mistakes 和 academicpages 影响。原 LICENSE 与第三方资源许可保留。
