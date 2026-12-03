---
title: GitHub Pages 发布
type: overview
layer: meta
group: cicd
status: mature
last_updated: 2026-11-11
related:
  - /meta/versioning/
  - /meta/cicd/
  - /meta/git-workflow/
  - /meta/writing-style/
---

# GitHub Pages 发布

将已发布的 GitHub Release 构建成静态站点；日常 push 和 PR 只验证，不更新 Pages。

## 两条工作流

| 文件 | 触发 | 行为 |
|---|---|---|
| `.github/workflows/docs-ci.yml` | PR → main、push → main | 冻结安装依赖、lint、语义检查器自测、子路径构建 |
| `.github/workflows/pages-release.yml` | `release: published` | 检查并构建 Release 对应提交，上传产物，部署 Pages |

发布正式 Release 和 Pre-release 都会触发部署。保存 Release 草稿、编辑已有 Release、普通提交、单独推送 tag 都不触发部署。生产站点应只发布准备上线的版本。

部署使用 Release 事件的 `github.sha`，不读取可能继续变化的 main 或 `target_commitish`。`fetch-depth: 0` 保留 VitePress `lastUpdated` 所需的历史。Node.js 使用 24，pnpm 版本由 `package.json` 的 `packageManager` 锁定，依赖使用 `pnpm install --frozen-lockfile`。

## 一次性仓库设置

1. 打开仓库 **Settings → Pages**，把 **Build and deployment → Source** 设为 **GitHub Actions**。
2. 在 **Settings → Actions → General** 确认允许本工作流中的 GitHub 官方 Actions 和 `pnpm/action-setup`。
3. 在 **Settings → Environments → github-pages** 检查部署规则。Release 使用 tag ref，若环境仅允许 main，需另加发布 tag 规则，例如 tag `v*`。保留所需的人工审批规则。
4. 后续自动部署的 Release tag 必须指向包含这些工作流的提交。GitHub 从事件对应的 tag/commit 读取工作流，单独将文件补到 main 不会改变旧 tag 的行为。

工作流不需要 PAT、服务器 SSH 密钥或额外 secrets。默认 `GITHUB_TOKEN` 用于仓库读取、Pages 上传部署和 OIDC。只有 deploy job 获得 `pages: write` 与 `id-token: write`，PR 检查没有部署权限。Actions 固定到提交 SHA，更新时应核验上游版本。

`configure-pages` 读取现有 Pages 配置，不自动创建站点。启用 Pages 必须完成上述一次性设置，不应为了省这一步新增长期管理凭据。

## 发布一个版本

先按[版本约定](/meta/versioning/)选择版本号，更新 `package.json`，经 PR 合入 main。`X.Y.Z` 分别表示体系边界、能力增量、内容修订；当前艺术方法与毕业作品深读版本为 `v0.4.0`。

1. 确认 main 对应提交的 **Check documentation** 已通过，记录完整提交 SHA。
2. 在 GitHub **Releases → Draft a new release** 选择该精确提交，新建与 `package.json` 一致的 tag（如 `v0.4.0`），填写版本说明。发布前再次核对 tag 指向；若 main 已移动，先检查新变更与对应 CI，不把未验证提交带入版本。
3. 点击 **Publish release**。这一步会发布该版本对应的知识库内容到 Pages。
4. 打开 **Actions → Deploy release to GitHub Pages**，确认 build、deploy 都成功。部署 job 的 environment URL 是实际站点地址。

未配置自定义域名时，项目地址为 `https://sebspresso.github.io/world-map/`。文档中的地址不代表已经上线，首次成功部署后才可访问。

同一时间只允许一条 Pages 工作流运行，后续 Release 不会中断正在部署的版本。GitHub concurrency 只保留一个待执行任务，连续发布多个版本时，中间尚未开始的版本可能被最新版本替换。

## 路径与现有部署

Pages 构建从 `configure-pages` 取得 `base_path`，通过 `pnpm run docs:build --base "${PAGES_BASE_PATH}/"` 传给 VitePress。项目站点使用 `/world-map/`；自定义域名使用 `/`。本地开发与 Gitee Go 的默认根路径配置保持不变。

Pages 只上传 `.vitepress/dist`，不复制服务器用的 `deploy.sh`，不向 `gh-pages` 分支写入构建产物。现有 `.workflow/` 和 Gitee Go 的 master 自动部署仍是独立链路（该链路分支名保持 master 不变），详见 [Gitee Go 流水线](/meta/cicd/)。

本地验证 Pages 构建：

```bash
pnpm install --frozen-lockfile
pnpm run lint
pnpm run lint:selftest
pnpm run docs:build --base /world-map/
pnpm run docs:preview --base /world-map/
```

打开预览服务器的 `/world-map/`，检查首页、内页跳转和静态资源。根路径部署可单独运行 `pnpm run ci` 验证。

## 失败与回退

- **Pages 未启用**：先完成 Settings → Pages 的 Source 设置，再重跑该 Release 的失败工作流。
- **Tag 被环境拒绝**：检查 github-pages 的 tag 规则和人工审批；不要删除所有环境保护来绕过限制。
- **构建失败**：lint 或 build 失败时不会部署，线上保留上一次成功版本。修复后发布新版本，避免移动已有 Release tag。
- **线上版本需回退**：重新运行目标旧 Release 的成功部署工作流，或在包含工作流的已知可用提交上发布新 Release。仅删除 Release 不会撤回已上线的 Pages 内容。重新运行旧工作流会重新安装、检查和构建该旧提交，不是直接恢复历史 artifact。

## 相关链接

- [版本约定](/meta/versioning/)
- [Gitee Go 流水线](/meta/cicd/)
- [Git 流程规范](/meta/git-workflow/)
- [GitHub Pages 发布源设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub Actions Release 事件](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#release)
- [VitePress 部署指南](https://vitepress.dev/guide/deploy)
