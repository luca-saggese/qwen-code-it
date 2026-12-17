# Electron 发布与更新

[English](electron-release-updates.md) | [简体中文](electron-release-updates.zh-CN.md)

## 目标

每周自动将 fork 父仓库的 main 合并到 italian，发布两种 Mac 架构的 Qwen Code，并提供
经过签名的应用更新。

## 发布流水线

计划工作流每周一 04:23 UTC 运行，也支持手动触发。fork 默认 main 分支中的工作流副本
用于启用 GitHub 定时调度；所有源码和合并操作均针对 italian。只有
luca-saggese/qwen-code-it 可以运行。已通过 GitHub 验证父仓库为 QwenLM/qwen-code。

预检要求仓库 Actions secrets：UPSTREAM_SYNC_TOKEN、CSC_LINK、CSC_KEY_PASSWORD、APPLE_ID、
APPLE_APP_SPECIFIC_PASSWORD 和 APPLE_TEAM_ID。凭证不会提交。UPSTREAM_SYNC_TOKEN
是仅限本仓库、具有 Contents 和 Workflows 读写权限的细粒度 GitHub token。同步检出使用
该 token，因为自动 token 不能推送上游工作流修改；发布仍使用自动 token。普通 merge 保留
fork 定制；冲突时中止，不推送。若上游已合并且当前桌面版本已有发布，定时运行跳过。
缺失发布时会重试失败的构建；手动强制发布也可在没有上游修改时构建。

每次构建独立递增 Electron 清单及锁文件中的补丁版本，提交后以非强制方式推送 italian。
矩阵任务在原生 x64、arm64 macOS runner 上检出该精确提交，验证测试、工作流契约、仓库
构建和 bundle，然后签名并公证 DMG、ZIP。打包应用烟雾测试检查菜单、意大利语
界面及更新退出交接。两个矩阵任务全部成功且两种架构的 feed 都存在后才发布。失败不会
产生公开 release；资源先上传至草稿，再设为最新公开发布。失败构建可能留下递增的源码
版本，下次运行会重试。

标签格式为 electron-vX.Y.Z；桌面版本独立于内置 CLI。每种架构有静态 Squirrel JSON
feed，包含 currentRelease、不可变 ZIP URL、SHA-256 和大小。GitHub latest 指向完整
构建的桌面 release，无需外部更新服务器或运行时更新依赖。

桌面工作流中的类型和翻译完整性检查仅提供诊断：失败时发出 warning，不阻止发布。
Electron Web Shell 声明构建通过 QWEN_ELECTRON_BUILD=true 使用 TypeScript --noCheck；显式 typecheck 命令和主 CI 仍执行严格检查。
桌面发布仍要求编译、Electron 测试、打包烟雾测试、签名和公证成功。缺失本地化文本可以
回退到英语，无需每次发布都补齐目录。

单独的 Ubuntu 工作流监听已完成的发布运行，仅在检查注释确认托管 runner 获取失败时，
重试尚未开始执行的 macOS 构建。重试前等待五分钟，最多重试三次（总共四次尝试），并
确认手动重试没有改变运行状态。任何其他未成功的任务都会阻止自动重试，包括编译、测试、
签名失败，以及没有 runner 获取失败注释的手动取消。GitHub 重跑失败任务及其依赖任务，
保留成功构建和 prepare 输出；不会重新合并或递增版本。该工作流使用自动 token，授予
Actions 写入和 Checks 读取权限，不检出源码，也不执行发布产物。其副本还必须安装在
默认 main 分支。不会追溯重试已经完成的运行。

## 应用行为

Electron 在没有已保存的浏览器偏好时默认跟随系统外观。现有 matchMedia change hook
立即响应系统明暗切换；手动明暗选择覆盖系统，重置恢复系统模式。Electron 原生主题源也
跟随操作系统。普通浏览器的默认行为保持不变。在 macOS Electron 中，默认明暗预设使用
中性的 Mac 风格配色：白色画布配浅灰侧栏，或炭灰画布配稍亮面板，并使用蓝色强调色。
窗口初始背景与画布一致。共享主题变量覆盖输入框、卡片、菜单和 portal 对话框。
其他预设、自定义颜色及关怀模式继续优先；普通浏览器保留原配色。这是固定的 macOS
风格配色，不绑定用户的系统强调色或窗口半透明效果。

显式应用名为 Qwen Code。Help 包含 About Qwen Code 和手动检查更新。About 显示运行中
应用的版本及检查按钮。打包应用启动后检查一次对应架构的 feed。已是最新或离线时启动
检查不弹窗；手动检查显示结果。有新版本时先征求下载同意，原生更新器下载完成后再提供
重启。检查不会重复下载，也不会降级稳定版本。

Electron 的 macOS autoUpdater 验证下载 ZIP 和 Apple 签名。调用 quitAndInstall 前先
等待自身守护进程退出，并允许原生更新器的退出事件通过，以保留安装及重新启动流程。
普通退出仍会清理守护进程。开发模式不会安装更新。

## 约束与验收

首次分发及所有更新必须使用同一 Apple 团队的 Developer ID 证书，并成功公证。本地未签名
构建可验证界面和模拟安装交接，但不能证明签名升级。首次手动发布前必须配置 secrets。
GitHub 定时调度要求工作流存在于默认分支，且 Actions 已启用。

验收内容包括每周冲突安全合并、两种架构验证后的发布、About 版本及检查按钮、启动下载
同意、原生重启交接和明确的凭证缺失错误。验证更新控制器、feed、真实 Git 合并测试、
工作流元测试、打包和 Electron 烟雾测试。完整签名安装及重启仍需在具有仓库所有者 Apple
凭证的发布环境中验证。
