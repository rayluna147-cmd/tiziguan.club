# IndexNow 使用指南（INDEXNOW_GUIDE）

- 默认命令 `npm run indexnow` 执行 `--dry-run`，仅输出待提交 URL 清单，不发起外部网络请求。
- 正式上线 `tiziguan.club` 后，请确认根目录验证文件 `https://tiziguan.club/<key>.txt` 可访问，再执行 `node scripts/indexnow-submit.mjs --live`。
