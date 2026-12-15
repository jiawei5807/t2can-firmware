# NOTICE / 归属说明

本仓库 `t2can-firmware` 只发布编译好的固件成品（Release 里的 `.bin` / `.enc`）和说明文档，不含源码。

## 固件基线

固件基于 **T2CAN-Universal** 编译，版权归原作者所有，按其许可证（GPL-3.0）提供：

- 上游项目：<https://github.com/06066060606060/t2can-universal-unlock>
- 版本号沿用发布者自己的命名（`V5.2.x` 系列）。

## 参考的实现

- **TLSSC 免车机重启（启动补发）**：策略来自
  <https://github.com/baicyber/P4can-No-Reboot>
  （作者 baicyber，MIT License），移植到 T2CAN 的 CAN 传输与门控机制上。
- **首页素材**：车型线稿、状态卡片布局参考 AmenYang 的 P4-CAN Universal
  （GPL-3.0），车辆图片来自该项目的 `assets/home-cars/`。

## 本仓库新增

- `README.md`、`README.en.md`、`NOTICE.md`、`manifest.json`
- `docs/` 下的界面截图、刷写弹窗截图与闲鱼二维码

以上部分按仓库根目录的 `LICENSE`（GPL-3.0）提供。

## 商标

Tesla、Model 3/Y 等名称仅用于说明兼容对象，本项目与特斯拉公司无任何关联。
