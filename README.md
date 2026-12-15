# T2CAN 固件

**[English](README.en.md)**

## 免责声明

> [!CAUTION]
> **固件涉及车辆 CAN 通信和行车安全，仅供交流学习，请自行评估使用风险并为自己行为负责，作者无偿发布，不承担任何后果。**

---

**最新版本（2026-12-18）：WS2CAN `V5.2.14` · LG2C `V5.2.14` · FD2G `V5.2.14`**

## 最新版更新（V5.2.14）

- 三块板统一到 `V5.2.14`。

**V5 主线**

- **2X 启动加固 / 上电抢发**：车机每次启动只读一遍配置，V5 抢在它开口之前把配置递过去，两路同时兜底。
- **原生 UI 强化**：车辆关键信息一屏看完，常用开关放主页第一屏。
- **离线诊断**：复位原因、总线错误、堆栈余量本地留档，数据一条都不上传。
- **滚轮免打扰**：滚轮动作被打断时补一个反向动作，正在调的那 300 毫秒不插队。
- **无线按键**：最多 3 个按键，单击 / 双击 / 长按各绑一个动作。
- **休眠静默**：两路 CAN 安静 10 分钟关掉热点，任意一帧车报文回来就恢复。
- **玩车实验功能**：无限距离召唤、远光惩戒者、急刹尾灯爆闪、AP 手动远光、后雾灯爆闪、右滚轮切 P 档。

## 支持硬件

| 板型 | sku | 新包代号 | CAN |
|---|---|---|---|
| 微雪 ESP32-S3-CAN-2CH | `2c` | `WS2CAN` | 双 CAN · 隔离收发 |
| LilyGO T-2CAN | `1c` | `LG2C` | 双 CAN · 不带 FD |
| LilyGO T-2CAN-FD | `3c` | `FD2G` | 双 CAN · MCP2518FD |

> [!WARNING]
> **三块板不能通刷。** V4 的 app0 在 `0x10000`，V5 在 `0x50000`，分区表不同；V5 的 NVS 是 256 KB（V4 只有 20 KB）。刷错只能 USB 救砖。

## 下载

**最新版（推荐）** 在 [Releases 页面](https://github.com/jiawei5807/t2can-firmware/releases/latest) 下载。

**在线刷写台（免卡密）**：<https://t2can.pages.dev/> —— 选板子即可在浏览器里刷写，不需要任何授权码。

| 文件 | 板型 | 用途 |
|---|---|---|
| `T2CAN-WS2CAN-v5.2.14-full.bin` | 微雪 2CH | 整片 16 MB，USB 线刷 |
| `T2CAN-WS2CAN-v5.2.14-ota.bin` | 微雪 2CH | OTA 升级 |
| `T2CAN-LG2C-v5.2.14-full.bin` | LilyGO T-2CAN | 整片 16 MB，USB 线刷 |
| `T2CAN-LG2C-v5.2.14-ota.bin` | LilyGO T-2CAN | OTA 升级 |
| `T2CAN-FD2G-v5.2.14-full.bin` | LilyGO 2CAN-FD | 整片 16 MB，USB 线刷 |
| `T2CAN-FD2G-v5.2.14-ota.bin` | LilyGO 2CAN-FD | OTA 升级 |

每个文件的尺寸和 SHA-256 见 [`manifest.json`](manifest.json)。

### 在线刷写台（免卡密）

- Cloudflare Pages：<https://t2can.pages.dev/>
- GitHub Pages（备份）：<https://jiawei5807.github.io/t2can-firmware/>
- 源码仓库：<https://github.com/jiawei5807/t2can-firmware>

页面是纯静态站点，不需要任何卡密；按下面任一方式部署即可。

| 方式 | 做法 |
|---|---|
| 直接上传 | 本地执行 `npm run build`，把生成的 `dist/` 拖进 Cloudflare Pages 的 Direct Upload |
| Git 构建 | Pages 选择本仓库，构建命令 `npm run build`，输出目录 `dist` |
| 命令行 | `npm run build && npx wrangler pages deploy dist --project-name=wte2can` |
| Workers 构建 | 仓库根目录的 `wrangler.toml` 已把静态资源指向 `./dist`：构建命令 `npm run build`，部署命令 `npx wrangler deploy` |

构建脚本 `scripts/build.mjs` 会从最新 Release 下载 `.bin` 到 `dist/fw/`；仓库里不存放固件二进制。

## 烧录

### USB 线刷（第一次 / 换分区）

1. 只插 USB-C，CAN 端子先别接。
2. 按住 `BOOT` → 点一下 `RESET`（有的板子标 `EN` / `RST`）→ 松开 `BOOT`。
3. 浏览器打开 [在线刷写台](https://wtecan.pages.dev) 点「选择串口并连接」；或用 esptool：

```bash
python -m esptool --chip esp32s3 -p /dev/ttyACM0 -b 460800 \
  write_flash 0x0 T2CAN-T2-v5.2.9g-full.bin
```

4. 刷完按 `RST` 或拔插 USB。手机能搜到 `T2CAN-` 热点即成功，默认密码 `12345678`。

### OTA（板子已经是 V5）

1. 手机或电脑连 `T2CAN-` 热点，打开 `http://192.168.4.1`。
2. 设置 → 系统 → 固件在线更新。
3. 选 `*-ota.bin` 上传并刷写。
4. 车型、Wi-Fi、S3XY 配对都会保留。

> Web Serial 需要电脑版 Chrome / Edge，Safari、Firefox 和手机浏览器用不了。

## 界面

<p>
  <img src="docs/ui-v5-home.png" width="220" alt="V5 主页">
  <img src="docs/ui-v5-devices.png" width="220" alt="V5 设备">
  <img src="docs/ui-v5-settings.png" width="220" alt="V5 设置">
</p>

## 致谢

- 固件基线：[T2CAN-Universal](https://github.com/06066060606060/t2can-universal-unlock)
- TLSSC 免重启的启动补发方案参考 [P4can-No-Reboot](https://github.com/baicyber/P4can-No-Reboot)
- 首页素材参考 AmenYang 的 P4-CAN Universal

## 安全与合规

这是改装固件，不是原厂件。

- 仅供个人 CAN 总线技术研究与固件原理验证，建议在模拟器或台架上运行，不建议安装实车。
- 不得用于营运车辆，不得转售、出租，或用于任何商业运营。
- 车辆电子系统改装在部分地区受法律法规限制，请自行确认所在地法律、年检要求及保险条款。
- 固件按现状提供，不附带任何明示或暗示的担保；刷写风险由使用者自行承担。
- 与特斯拉公司无任何关联。Tesla、Model 3/Y 等商标归其所有者。

---

[English](README.en.md)
