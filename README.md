# 🌍 UserTimezone — Bunny/Vendetta Plugin

Shows each user's **local time** on their profile popup, DM header, and server member panel.

---

## Features

| Where | What shows |
|---|---|
| **Profile popup** | Large time card — `🕐 3:45 PM (Wed)` + full timezone label |
| **DM header** | Small inline badge next to the username |
| **Server member profile** | Same large card as profile popup |
| **Settings page** | Assign timezones by User ID + search + live preview |

---

## Auto-detection

When you open a user's profile, the plugin reads their Discord `locale`  
(e.g. `en-PH` → `Asia/Manila`, `ja` → `Asia/Tokyo`) and shows their likely  
local time automatically — **no manual setup needed for most users**.

Supported locales: `en-US`, `en-GB`, `en-AU`, `en-IN`, `en-PH`, `ja`, `ko`,  
`zh-CN`, `zh-TW`, `de`, `fr`, `es`, `pt`, `ru`, `ar`, `hi`, `id`, `th`, `vi`, and many more.

---

## Manual Override

1. Open **Discord Settings → UserTimezone**
2. Enter the user's Discord **User ID** (tap their profile → copy ID)
3. Tap **Load User →**
4. Search or scroll the timezone dropdown (e.g. search `Philippines`, `Manila`, `+08`)
5. Tap your timezone → see live preview → tap **💾 Save Timezone**

---

## Timezone Dropdown Format

```
+08:00  Manila, Philippines    →  Asia/Manila
+05:30  Chennai, Kolkata, Mumbai, New Delhi  →  Asia/Kolkata
-05:00  Eastern Time (US & Canada)  →  America/New_York
```

54 timezones are included covering every UTC offset.

---

## Install

1. Open **Vendetta / Bunny** on your mobile Discord
2. Go to **Plugins → +**
3. Paste the plugin URL (or load from local if sideloading)
4. Tap **Install**

To build locally:
```bash
cd "Firefox/Bunny module - Timezone"
npm run build   # updates hash in manifest.json
```

---

## File Structure

```
Bunny module - Timezone/
├── index.js       ← plugin code
├── manifest.json  ← name, version, hash
├── build.js       ← auto-hashes index.js into manifest
└── package.json
```

---

## Notes

- **Patcher**: uses `vendetta.patcher.after` to inject the time badge into  
  profile and DM header components. If Discord updates internal component  
  names the patches may silently no-op (plugin won't crash, just won't show).
- **Live clock**: refreshes every 60 seconds via a background interval.
- **Storage**: all saved user→timezone mappings are in `vendetta.plugin.storage.users`.
- **No API calls**: entirely local — reads Discord's own user locale field.

---

**Author:** Abi • v1.0.1
