# T2CAN Firmware

**[中文](README.md)**

## Disclaimer

> [!CAUTION]
> **This firmware touches vehicle CAN communication and driving safety. It is provided for study and research only. Evaluate the risks yourself and take responsibility for your own actions. The author publishes it free of charge and accepts no liability.**

---

**Latest (2026-12-18): WS2CAN `V5.2.14` · LG2C `V5.2.14` · FD2G `V5.2.14`**

## What's new in V5.2.14

- All three boards are on `V5.2.14`.

**V5 line**

- **2X boot hardening / early replay**: the vehicle head unit reads its configuration once per boot; V5 pushes the configuration out before it starts listening.
- **Native UI**: key vehicle data on one screen, common toggles on the home screen.
- **Offline diagnostics**: reset reason, bus errors and stack headroom are kept locally, never uploaded.
- **Scroll-wheel quiet mode**: when a scroll gesture is interrupted, a reverse action cancels the leftover step.
- **Wireless buttons**: up to 3 buttons, single / double / long press each mapped to an action.
- **Silent sleep**: after 10 quiet minutes on both CAN buses the hotspot turns off and wakes on any vehicle frame.
- **Experimental features**: unlimited summon, high-beam punishment, brake-light strobe, manual high beam under AP, rear fog strobe, right-scroll press to Park.

## Supported hardware

| Board | sku | Package code | CAN |
|---|---|---|---|
| WeAct ESP32-S3-CAN-2CH | `2c` | `WS2CAN` | Dual CAN, isolated transceivers |
| LilyGO T-2CAN | `1c` | `LG2C` | Dual CAN, no FD |
| LilyGO T-2CAN-FD | `3c` | `FD2G` | Dual CAN, MCP2518FD |

> [!WARNING]
> **Do not cross-flash between boards.** In V4 the app0 partition starts at `0x10000`, in V5 at `0x50000`; the partition tables differ, and V5 uses a 256 KB NVS (V4 only 20 KB). A wrong image can only be recovered over USB.

## Download

**Latest (recommended):** [Releases page](https://github.com/jiawei5807/t2can-firmware/releases/latest)

**Online flasher (no key required):** <https://t2can.pages.dev/> — pick a board and flash in the browser, no authorization code needed.

| File | Board | Use |
|---|---|---|
| `T2CAN-WS2CAN-v5.2.14-full.bin` | WeAct 2CH | 16 MB full image, USB flash |
| `T2CAN-WS2CAN-v5.2.14-ota.bin` | WeAct 2CH | OTA update |
| `T2CAN-LG2C-v5.2.14-full.bin` | LilyGO T-2CAN | 16 MB full image, USB flash |
| `T2CAN-LG2C-v5.2.14-ota.bin` | LilyGO T-2CAN | OTA update |
| `T2CAN-FD2G-v5.2.14-full.bin` | LilyGO 2CAN-FD | 16 MB full image, USB flash |
| `T2CAN-FD2G-v5.2.14-ota.bin` | LilyGO 2CAN-FD | OTA update |

Sizes and SHA-256 for every file are in [`manifest.json`](manifest.json).

### Online flasher (no key required)

- Cloudflare Pages: <https://t2can.pages.dev/>
- GitHub Pages (backup): <https://jiawei5807.github.io/t2can-firmware/>
- Source repository: <https://github.com/jiawei5807/t2can-firmware>

The site is fully static and needs no authorization code; deploy it either way:

| Option | How |
|---|---|
| Direct upload | Run `npm run build` locally, then drag `dist/` into Cloudflare Pages Direct Upload |
| Git build | Point Pages at this repo, build command `npm run build`, output directory `dist` |
| CLI | `npm run build && npx wrangler pages deploy dist --project-name=wte2can` |
| Workers build | `wrangler.toml` at the repo root points static assets to `./dist`: build command `npm run build`, deploy command `npx wrangler deploy` |

`scripts/build.mjs` downloads the `.bin` files from the latest Release into `dist/fw/`; no firmware is stored in the repo.

## Flashing

### USB (first install / partition change)

1. Connect only the USB-C cable, leave the CAN terminals disconnected.
2. Hold `BOOT`, tap `RESET` (some boards label it `EN` / `RST`), then release `BOOT`.
3. Open the [web flasher](https://wtecan.pages.dev) and click connect, or use esptool:

```bash
python -m esptool --chip esp32s3 -p /dev/ttyACM0 -b 460800 \
  write_flash 0x0 T2CAN-T2-v5.2.9g-full.bin
```

4. Press `RST` or replug USB. The `T2CAN-` hotspot appearing means success; default password `12345678`.

### OTA (board already on V5)

1. Join the `T2CAN-` hotspot on phone or PC, open `http://192.168.4.1`.
2. Settings → System → Firmware Online Update.
3. Pick `*-ota.bin` and upload.
4. Vehicle profile, Wi-Fi and S3XY pairing are preserved.

> Web Serial requires desktop Chrome / Edge.

## UI

<p>
  <img src="docs/ui-v5-home.png" width="220" alt="V5 home">
  <img src="docs/ui-v5-devices.png" width="220" alt="V5 devices">
  <img src="docs/ui-v5-settings.png" width="220" alt="V5 settings">
</p>

## Credits

- Firmware baseline: [T2CAN-Universal](https://github.com/06066060606060/t2can-universal-unlock)
- TLSSC no-reboot early replay references [P4can-No-Reboot](https://github.com/baicyber/P4can-No-Reboot)
- Home screen assets reference AmenYang's P4-CAN Universal

## Safety and compliance

This is modified firmware, not an OEM part.

- For personal CAN research and bench testing only; simulator or bench use is recommended, real-vehicle installation is not.
- No commercial operation, resale, rental or fleet use.
- Vehicle electronics modification may be restricted by local law; check your regulations, inspection rules and insurance terms.
- Provided as-is, without any express or implied warranty; flashing is at your own risk.
- Not affiliated with Tesla. Tesla, Model 3/Y and related marks belong to their owners.

---

[中文](README.md)
