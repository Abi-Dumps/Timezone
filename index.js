(() => {
"use strict";

// ── Timezone list (offset label + IANA key + display name) ─────────────────────
var TIMEZONES = [
  { label: "-12:00  International Date Line West", iana: "Etc/GMT+12" },
  { label: "-11:00  Coordinated Universal Time-11", iana: "Etc/GMT+11" },
  { label: "-10:00  Hawaii", iana: "Pacific/Honolulu" },
  { label: "-09:00  Alaska", iana: "America/Anchorage" },
  { label: "-08:00  Pacific Time (US & Canada)", iana: "America/Los_Angeles" },
  { label: "-07:00  Mountain Time (US & Canada)", iana: "America/Denver" },
  { label: "-07:00  Arizona", iana: "America/Phoenix" },
  { label: "-06:00  Central Time (US & Canada)", iana: "America/Chicago" },
  { label: "-06:00  Mexico City", iana: "America/Mexico_City" },
  { label: "-05:00  Eastern Time (US & Canada)", iana: "America/New_York" },
  { label: "-05:00  Bogota, Lima, Quito", iana: "America/Bogota" },
  { label: "-04:00  Atlantic Time (Canada)", iana: "America/Halifax" },
  { label: "-04:00  Caracas, La Paz", iana: "America/Caracas" },
  { label: "-03:30  Newfoundland", iana: "America/St_Johns" },
  { label: "-03:00  Brasilia", iana: "America/Sao_Paulo" },
  { label: "-03:00  Buenos Aires", iana: "America/Argentina/Buenos_Aires" },
  { label: "-02:00  Mid-Atlantic", iana: "Etc/GMT+2" },
  { label: "-01:00  Azores", iana: "Atlantic/Azores" },
  { label: "+00:00  London, Lisbon, Dublin", iana: "Europe/London" },
  { label: "+00:00  UTC", iana: "UTC" },
  { label: "+01:00  Amsterdam, Berlin, Paris, Rome", iana: "Europe/Paris" },
  { label: "+01:00  Lagos, West Central Africa", iana: "Africa/Lagos" },
  { label: "+02:00  Athens, Bucharest, Istanbul", iana: "Europe/Athens" },
  { label: "+02:00  Cairo", iana: "Africa/Cairo" },
  { label: "+02:00  Johannesburg", iana: "Africa/Johannesburg" },
  { label: "+03:00  Moscow, St. Petersburg", iana: "Europe/Moscow" },
  { label: "+03:00  Riyadh, Baghdad, Kuwait", iana: "Asia/Riyadh" },
  { label: "+03:00  Nairobi", iana: "Africa/Nairobi" },
  { label: "+03:30  Tehran", iana: "Asia/Tehran" },
  { label: "+04:00  Abu Dhabi, Dubai, Muscat", iana: "Asia/Dubai" },
  { label: "+04:00  Baku, Tbilisi, Yerevan", iana: "Asia/Baku" },
  { label: "+04:30  Kabul", iana: "Asia/Kabul" },
  { label: "+05:00  Islamabad, Karachi, Tashkent", iana: "Asia/Karachi" },
  { label: "+05:30  Chennai, Kolkata, Mumbai, New Delhi", iana: "Asia/Kolkata" },
  { label: "+05:45  Kathmandu", iana: "Asia/Kathmandu" },
  { label: "+06:00  Almaty, Dhaka", iana: "Asia/Dhaka" },
  { label: "+06:30  Yangon (Rangoon)", iana: "Asia/Rangoon" },
  { label: "+07:00  Bangkok, Hanoi, Jakarta", iana: "Asia/Bangkok" },
  { label: "+07:00  Krasnoyarsk", iana: "Asia/Krasnoyarsk" },
  { label: "+08:00  Beijing, Shanghai, Hong Kong", iana: "Asia/Shanghai" },
  { label: "+08:00  Manila, Philippines", iana: "Asia/Manila" },
  { label: "+08:00  Kuala Lumpur, Singapore", iana: "Asia/Singapore" },
  { label: "+08:00  Perth", iana: "Australia/Perth" },
  { label: "+08:00  Taipei", iana: "Asia/Taipei" },
  { label: "+09:00  Tokyo, Osaka, Sapporo", iana: "Asia/Tokyo" },
  { label: "+09:00  Seoul", iana: "Asia/Seoul" },
  { label: "+09:30  Adelaide", iana: "Australia/Adelaide" },
  { label: "+09:30  Darwin", iana: "Australia/Darwin" },
  { label: "+10:00  Sydney, Melbourne, Brisbane", iana: "Australia/Sydney" },
  { label: "+10:00  Guam, Port Moresby", iana: "Pacific/Guam" },
  { label: "+11:00  Solomon Islands, New Caledonia", iana: "Pacific/Guadalcanal" },
  { label: "+12:00  Auckland, Wellington", iana: "Pacific/Auckland" },
  { label: "+12:00  Fiji", iana: "Pacific/Fiji" },
  { label: "+13:00  Nuku'alofa (Tonga)", iana: "Pacific/Tongatapu" },
];

// ── locale → IANA auto-map ─────────────────────────────────────────────────────
var LOCALE_MAP = {
  "en-US": "America/New_York", "en-GB": "Europe/London",
  "en-AU": "Australia/Sydney", "en-CA": "America/Toronto",
  "en-NZ": "Pacific/Auckland", "en-IN": "Asia/Kolkata",
  "en-PH": "Asia/Manila", "en-SG": "Asia/Singapore",
  "en-ZA": "Africa/Johannesburg", "en-IE": "Europe/Dublin",
  "de": "Europe/Berlin", "de-DE": "Europe/Berlin", "de-AT": "Europe/Vienna",
  "de-CH": "Europe/Zurich", "fr": "Europe/Paris", "fr-FR": "Europe/Paris",
  "fr-CA": "America/Toronto", "fr-BE": "Europe/Brussels",
  "es": "Europe/Madrid", "es-ES": "Europe/Madrid", "es-MX": "America/Mexico_City",
  "es-AR": "America/Argentina/Buenos_Aires", "es-CO": "America/Bogota",
  "es-CL": "America/Santiago", "es-PE": "America/Lima",
  "pt": "Europe/Lisbon", "pt-BR": "America/Sao_Paulo", "pt-PT": "Europe/Lisbon",
  "it": "Europe/Rome", "it-IT": "Europe/Rome",
  "nl": "Europe/Amsterdam", "nl-NL": "Europe/Amsterdam", "nl-BE": "Europe/Brussels",
  "ru": "Europe/Moscow", "ru-RU": "Europe/Moscow",
  "ja": "Asia/Tokyo", "ja-JP": "Asia/Tokyo",
  "ko": "Asia/Seoul", "ko-KR": "Asia/Seoul",
  "zh": "Asia/Shanghai", "zh-CN": "Asia/Shanghai", "zh-TW": "Asia/Taipei",
  "zh-HK": "Asia/Hong_Kong",
  "ar": "Asia/Riyadh", "ar-SA": "Asia/Riyadh", "ar-EG": "Africa/Cairo",
  "ar-AE": "Asia/Dubai",
  "tr": "Europe/Istanbul", "tr-TR": "Europe/Istanbul",
  "pl": "Europe/Warsaw", "pl-PL": "Europe/Warsaw",
  "sv": "Europe/Stockholm", "sv-SE": "Europe/Stockholm",
  "da": "Europe/Copenhagen", "da-DK": "Europe/Copenhagen",
  "fi": "Europe/Helsinki", "fi-FI": "Europe/Helsinki",
  "nb": "Europe/Oslo", "no": "Europe/Oslo",
  "uk": "Europe/Kiev", "uk-UA": "Europe/Kiev",
  "cs": "Europe/Prague", "cs-CZ": "Europe/Prague",
  "hu": "Europe/Budapest", "hu-HU": "Europe/Budapest",
  "ro": "Europe/Bucharest", "ro-RO": "Europe/Bucharest",
  "el": "Europe/Athens", "el-GR": "Europe/Athens",
  "he": "Asia/Jerusalem", "he-IL": "Asia/Jerusalem",
  "hi": "Asia/Kolkata", "hi-IN": "Asia/Kolkata",
  "bn": "Asia/Dhaka", "bn-BD": "Asia/Dhaka",
  "id": "Asia/Jakarta", "id-ID": "Asia/Jakarta",
  "ms": "Asia/Kuala_Lumpur", "ms-MY": "Asia/Kuala_Lumpur",
  "th": "Asia/Bangkok", "th-TH": "Asia/Bangkok",
  "vi": "Asia/Ho_Chi_Minh", "vi-VN": "Asia/Ho_Chi_Minh",
};

function guessTimezoneFromLocale(locale) {
  if (!locale) return null;
  if (LOCALE_MAP[locale]) return LOCALE_MAP[locale];
  var lang = locale.split("-")[0];
  if (LOCALE_MAP[lang]) return LOCALE_MAP[lang];
  return null;
}

// ── format time in a given IANA timezone ───────────────────────────────────────
function formatTime(iana) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: iana, hour: "2-digit", minute: "2-digit",
      hour12: true, weekday: "short",
    }).format(new Date());
  } catch (_) { return "??:??"; }
}

function getOffsetLabel(iana) {
  var entry = TIMEZONES.find(function(t) { return t.iana === iana; });
  if (entry) return entry.label;
  return iana;
}

// ── storage ────────────────────────────────────────────────────────────────────
var stor = null;
function initStorage() {
  try { stor = vendetta.plugin.storage; if (!stor.users) stor.users = {}; }
  catch (_) { stor = { users: {} }; }
}
function getUserTZ(userId) { return stor && stor.users && stor.users[userId] || null; }
function setUserTZ(userId, iana) { if (stor) { stor.users[userId] = iana; } }
function clearUserTZ(userId) { if (stor && stor.users) delete stor.users[userId]; }

// ── module refs ────────────────────────────────────────────────────────────────
var React, ReactNative, UserStore, RelationshipStore;
var _patches = [];

function loadModules() {
  try {
    var m = vendetta.metro;
    React = m.common && m.common.React;
    ReactNative = m.common && m.common.ReactNative;
    var fp = function() { try { return m.findByProps.apply(m, arguments); } catch (_) { return null; } };
    var fs = function(n) { try { return m.findByStoreName(n); } catch (_) { return null; } };
    UserStore = fs("UserStore");
    RelationshipStore = fs("RelationshipStore");
    if (!React || !ReactNative) { console.error("[UTZ] React/ReactNative missing"); return false; }
    return true;
  } catch (e) { console.error("[UTZ] loadModules error:", e); return false; }
}

// ── Settings UI ───────────────────────────────────────────────────────────────
function SettingsPage() {
  var e = React.createElement;
  var RN = ReactNative;
  var V = RN.View, T = RN.Text, TO = RN.TouchableOpacity,
      SV = RN.ScrollView, TI = RN.TextInput;

  var _useState0 = React.useState(""); var search = _useState0[0]; var setSearch = _useState0[1];
  var _useState1 = React.useState(null); var selectedUser = _useState1[0]; var setSelectedUser = _useState1[1];
  var _useState2 = React.useState(null); var pickedTZ = _useState2[0]; var setPickedTZ = _useState2[1];
  var _useState3 = React.useState(0); var tick = _useState3[0]; var setTick = _useState3[1];
  var _useState4 = React.useState(""); var tzSearch = _useState4[0]; var setTZSearch = _useState4[1];

  // Build known users list from storage
  var knownUsers = React.useMemo(function() {
    if (!stor || !stor.users) return [];
    return Object.keys(stor.users).map(function(uid) {
      var user = UserStore && UserStore.getUser && UserStore.getUser(uid);
      return {
        id: uid,
        name: user ? (user.globalName || user.username || uid) : uid,
        iana: stor.users[uid],
      };
    });
  }, [tick]);

  var filteredTZ = React.useMemo(function() {
    if (!tzSearch) return TIMEZONES;
    var q = tzSearch.toLowerCase();
    return TIMEZONES.filter(function(t) {
      return t.label.toLowerCase().includes(q) || t.iana.toLowerCase().includes(q);
    });
  }, [tzSearch]);

  var S = {
    wrap: { flex: 1, backgroundColor: "#1e1f22", padding: 16 },
    hdr: { color: "#5865f2", fontSize: 22, fontWeight: "800", marginBottom: 2 },
    sub: { color: "#9ea3ac", fontSize: 12, marginBottom: 16 },
    sec: { color: "#9ea3ac", fontSize: 10, fontWeight: "700", textTransform: "uppercase", letterSpacing: 1, marginTop: 16, marginBottom: 8 },
    input: { backgroundColor: "#2b2d31", color: "#e8e9ed", borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8, fontSize: 14, marginBottom: 10 },
    row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#ffffff10" },
    lbl: { color: "#e8e9ed", fontSize: 14, flex: 1 },
    sub2: { color: "#72767d", fontSize: 11, marginTop: 1 },
    btn: { borderRadius: 8, paddingVertical: 7, paddingHorizontal: 14, alignItems: "center" },
    tzItem: { paddingVertical: 10, paddingHorizontal: 4, borderBottomWidth: 1, borderBottomColor: "#ffffff08" },
    tzLbl: { color: "#e8e9ed", fontSize: 13 },
    tzSub: { color: "#72767d", fontSize: 11, marginTop: 1 },
    selBg: { backgroundColor: "#5865f220", borderRadius: 6 },
    badge: { backgroundColor: "#5865f230", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
    badgeTxt: { color: "#5865f2", fontSize: 11, fontWeight: "700" },
    del: { backgroundColor: "#da373c20", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4 },
    delTxt: { color: "#da373c", fontSize: 12, fontWeight: "700" },
    save: { backgroundColor: "#248046", borderRadius: 10, paddingVertical: 13, alignItems: "center", marginTop: 12 },
    saveTxt: { color: "#fff", fontWeight: "800", fontSize: 15 },
    card: { backgroundColor: "#2b2d31", borderRadius: 10, padding: 12, marginBottom: 8 },
    uid: { color: "#9ea3ac", fontSize: 10, marginTop: 2 },
  };

  function UserCard(u) {
    var isSelected = selectedUser && selectedUser.id === u.id;
    return e(TO, {
      key: u.id,
      style: [S.card, isSelected && { borderWidth: 1, borderColor: "#5865f2" }],
      onPress: function() { setSelectedUser(isSelected ? null : u); setPickedTZ(u.iana); setTick(function(t){return t;}); }
    },
      e(V, { style: S.row },
        e(V, { style: { flex: 1 } },
          e(T, { style: S.lbl }, "👤 " + u.name),
          e(T, { style: S.uid }, u.id),
          e(T, { style: [S.sub2, { marginTop: 4 }] }, "🕐 " + formatTime(u.iana) + "   —   " + getOffsetLabel(u.iana))
        ),
        e(TO, { style: S.del, onPress: function() { clearUserTZ(u.id); setTick(function(t){return t+1;}); } },
          e(T, { style: S.delTxt }, "✕")
        )
      )
    );
  }

  return e(SV, { style: S.wrap },
    e(T, { style: S.hdr }, "🌍  UserTimezone"),
    e(T, { style: S.sub }, "Set timezone per user • auto-detects from locale"),

    // ── Add by User ID ──
    e(T, { style: S.sec }, "Assign Timezone to User"),
    e(TI, {
      style: S.input,
      placeholder: "Discord User ID (e.g. 123456789012345678)",
      placeholderTextColor: "#555",
      value: search,
      onChangeText: setSearch,
      keyboardType: "numeric",
    }),
    search.length > 10 && e(TO, {
      style: { backgroundColor: "#5865f2", borderRadius: 8, paddingVertical: 9, paddingHorizontal: 14, marginBottom: 10 },
      onPress: function() {
        var user = UserStore && UserStore.getUser && UserStore.getUser(search.trim());
        var name = user ? (user.globalName || user.username || search.trim()) : search.trim();
        var existingTZ = getUserTZ(search.trim());
        var guessed = user ? guessTimezoneFromLocale(user.locale) : null;
        setSelectedUser({ id: search.trim(), name: name, iana: existingTZ || guessed });
        setPickedTZ(existingTZ || guessed);
      }
    }, e(T, { style: { color: "#fff", fontWeight: "700" } }, "Load User →")),

    // ── TZ Picker (shown when user selected) ──
    selectedUser && e(V, { style: { backgroundColor: "#2b2d31", borderRadius: 10, padding: 12, marginBottom: 10 } },
      e(T, { style: [S.sec, { marginTop: 0 }] }, "Timezone for " + selectedUser.name),
      e(TI, {
        style: [S.input, { marginTop: 6 }],
        placeholder: "Search timezone…",
        placeholderTextColor: "#555",
        value: tzSearch,
        onChangeText: setTZSearch,
      }),
      e(V, { style: { maxHeight: 220 } },
        e(SV, { nestedScrollEnabled: true },
          filteredTZ.map(function(tz) {
            var isSel = pickedTZ === tz.iana;
            return e(TO, {
              key: tz.iana,
              style: [S.tzItem, isSel && S.selBg],
              onPress: function() { setPickedTZ(tz.iana); }
            },
              e(T, { style: [S.tzLbl, isSel && { color: "#5865f2", fontWeight: "700" }] },
                (isSel ? "✓  " : "    ") + tz.label),
              e(T, { style: S.tzSub }, tz.iana)
            );
          })
        )
      ),
      pickedTZ && e(T, { style: { color: "#57f287", fontSize: 12, marginTop: 8 } },
        "Preview: 🕐 " + formatTime(pickedTZ)),
      e(TO, { style: S.save, onPress: function() {
        if (selectedUser && pickedTZ) {
          setUserTZ(selectedUser.id, pickedTZ);
          setTick(function(t){return t+1;});
          setSelectedUser(null); setSearch(""); setTZSearch(""); setPickedTZ(null);
          try { vendetta.ui.toasts.showToast("✅ Timezone saved for " + selectedUser.name, 1); } catch(_){}
        }
      }},
        e(T, { style: S.saveTxt }, "💾  Save Timezone")
      )
    ),

    // ── Saved users ──
    knownUsers.length > 0 && e(T, { style: S.sec }, "Saved Users (" + knownUsers.length + ")"),
    knownUsers.map(UserCard),

    knownUsers.length === 0 && !selectedUser && e(T, {
      style: { color: "#72767d", textAlign: "center", marginTop: 32, fontSize: 13 }
    }, "No timezones saved yet.\nEnter a User ID above to get started."),

    e(V, { style: { height: 40 } })
  );
}

// ── extractLocale / extractUserId ────────────────────────────────────────────
function extractLocale(userId) {
  try {
    var user = UserStore && UserStore.getUser && UserStore.getUser(userId);
    return user && user.locale;
  } catch (_) { return null; }
}

function extractUid(props) {
  if (!props) return null;
  if (props.userId) return String(props.userId);
  if (props.user && props.user.id) return String(props.user.id);
  if (props.channel) {
    if (props.channel.recipientId) return String(props.channel.recipientId);
    if (props.channel.recipients && props.channel.recipients[0]) return String(props.channel.recipients[0]);
  }
  if (props.guildMember && props.guildMember.userId) return String(props.guildMember.userId);
  if (props.member && props.member.userId) return String(props.member.userId);
  if (props.profileContext && props.profileContext.userId) return String(props.profileContext.userId);
  return null;
}

// ── Time pill element (badge-style tag) ───────────────────────────────────────
function makeTimePill(uid) {
  if (!React || !ReactNative) return null;
  var iana = getUserTZ(uid) || guessTimezoneFromLocale(extractLocale(uid));
  if (!iana) return null;
  var e = React.createElement;
  var V = ReactNative.View;
  var T = ReactNative.Text;
  var timeStr = formatTime(iana);
  var entry = TIMEZONES.find(function(t) { return t.iana === iana; });
  var offset = entry ? entry.label.split("  ")[0].trim() : "";
  return e(V, {
    key: "utz_pill",
    style: {
      flexDirection: "row", alignItems: "center",
      backgroundColor: "#5865f222",
      borderRadius: 999,
      paddingHorizontal: 9, paddingVertical: 4,
      marginLeft: 6, marginTop: 2,
      borderWidth: 1, borderColor: "#5865f240",
    }
  },
    e(T, { style: { fontSize: 13 } }, "\uD83D\uDD50"),
    e(T, { style: { color: "#c9cdfb", fontSize: 12, fontWeight: "700", marginLeft: 4 } }, timeStr),
    offset && e(T, { style: { color: "#72767d", fontSize: 11, marginLeft: 4 } }, offset)
  );
}

function makeCompactPill(uid) {
  if (!React || !ReactNative) return null;
  var iana = getUserTZ(uid) || guessTimezoneFromLocale(extractLocale(uid));
  if (!iana) return null;
  var e = React.createElement;
  var V = ReactNative.View;
  var T = ReactNative.Text;
  var timeStr = formatTime(iana);
  var entry = TIMEZONES.find(function(t) { return t.iana === iana; });
  var offset = entry ? entry.label.split("  ")[0].trim() : "";
  return e(V, {
    key: "utz_compact",
    style: {
      flexDirection: "row", alignItems: "center",
      backgroundColor: "#5865f218",
      borderRadius: 999,
      paddingHorizontal: 7, paddingVertical: 2,
      marginLeft: 6,
      borderWidth: 1, borderColor: "#5865f230",
    }
  },
    e(T, { style: { fontSize: 11 } }, "\uD83D\uDD50 "),
    e(T, { style: { color: "#9ea3ac", fontSize: 11, fontWeight: "600" } },
      timeStr + (offset ? "  " + offset : "")
    )
  );
}

// ── Direct monkey-patch helper (no patcher API — works on all Vendetta versions)
function monkeyPatch(mod, key, wrapper, label) {
  if (!mod || typeof mod[key] !== "function") return false;
  if (mod[key].__utz_patched) return false;
  var orig = mod[key];
  mod[key] = function() {
    var result = orig.apply(this, arguments);
    try { return wrapper(Array.prototype.slice.call(arguments), result); }
    catch (_) { return result; }
  };
  mod[key].__utz_patched = true;
  _patches.push(function() { mod[key] = orig; delete orig.__utz_patched; });
  console.log("[UTZ] ✓ patched " + label);
  return true;
}

// ── Badge-row injector: appends pill as sibling inside the badge container ─────
function wrapBadgeRow(args, res) {
  if (!res) return res;
  var uid = extractUid(args[0]);
  if (!uid) return res;
  var pill = makeTimePill(uid);
  if (!pill) return res;
  // Prefer cloning the existing element to keep its style intact
  try {
    var kids = res.props && res.props.children;
    if (kids === undefined || kids === null) kids = [];
    if (!Array.isArray(kids)) kids = [kids];
    return React.cloneElement(res, {}, kids.concat([pill]));
  } catch (_) {
    return React.createElement(
      ReactNative.View,
      { style: { flexDirection: "row", alignItems: "center", flexWrap: "wrap" } },
      res, pill
    );
  }
}

// ── DM-header injector ─────────────────────────────────────────────────────────
function wrapDMHeader(args, res) {
  if (!res) return res;
  var uid = extractUid(args[0]);
  if (!uid) return res;
  var pill = makeCompactPill(uid);
  if (!pill) return res;
  try {
    var kids = res.props && res.props.children;
    if (kids === undefined || kids === null) kids = [];
    if (!Array.isArray(kids)) kids = [kids];
    return React.cloneElement(res, {}, kids.concat([pill]));
  } catch (_) {
    return React.createElement(
      ReactNative.View,
      { style: { flexDirection: "row", alignItems: "center", flex: 1 } },
      res, pill
    );
  }
}



function patchProfiles() {
  var m = vendetta.metro;
  var fp = function() { try { return m.findByProps.apply(m, arguments); } catch(_) { return null; } };
  var fd = function(n) { try { return m.findByDisplayName(n, false); } catch(_) { return null; } };

  // ── 1. Profile badge row ────────────────────────────────────────────────────
  // The badge row renders Nitro, HypeSquad, etc. We append our pill here.
  var badgeMod = fp("ProfileBadge") || fp("getBadges", "ProfileBadge") || fp("UserProfileBadgeList");
  if (badgeMod) {
    ["ProfileBadge", "UserProfileBadgeList", "BadgeList", "default"].forEach(function(key) {
      monkeyPatch(badgeMod, key, wrapBadgeRow, "badgeMod." + key);
    });
  }
  // Also try by display name
  ["ProfileBadges", "UserProfileBadgeList", "BadgeList"].forEach(function(name) {
    var mod = fd(name);
    if (mod && mod.default) monkeyPatch(mod, "default", wrapBadgeRow, name + ".default");
    else if (typeof mod === "function") { var w = {fn:mod}; monkeyPatch(w, "fn", wrapBadgeRow, name); }
  });

  // ── 2. Profile body / sheet (fallback full-profile patch) ───────────────────
  var bodyMod = fp("UserProfileSection", "ProfileBadge") || fp("UserProfileSection");
  if (bodyMod) {
    ["UserProfileSection", "ProfileBody", "default"].forEach(function(key) {
      monkeyPatch(bodyMod, key, wrapBadgeRow, "bodyMod." + key);
    });
  }
  ["UserProfile", "UserProfileBody", "UserSheet", "UserProfileSheetInner",
   "GuildMemberProfile", "GuildMemberProfileSheet", "UserProfileSheet"].forEach(function(name) {
    var mod = fd(name);
    if (mod && mod.default) monkeyPatch(mod, "default", wrapBadgeRow, name + ".default");
  });

  // ── 3. DM channel header ────────────────────────────────────────────────────
  var dmKeys = ["DMUserHeader", "DirectMessageHeader", "PrivateChannelHeader"];
  dmKeys.forEach(function(key) {
    // findByProps
    var mod = fp(key);
    if (mod) {
      [key, "default"].forEach(function(k) {
        monkeyPatch(mod, k, wrapDMHeader, "dm." + k);
      });
    }
    // findByDisplayName
    var dmod = fd(key);
    if (dmod && dmod.default) monkeyPatch(dmod, "default", wrapDMHeader, key + "_dn");
  });
  // Channel header (covers DMs on some builds)
  var chanHdr = fp("ChannelHeader") || fp("HeaderBar", "ChannelHeader");
  if (chanHdr) {
    ["ChannelHeader", "HeaderBar", "default"].forEach(function(k) {
      monkeyPatch(chanHdr, k, wrapDMHeader, "chanHdr." + k);
    });
  }
}

// (extractLocale + extractUid + wrappers defined above)

// ── Ticker: refresh live clock every 60s ──────────────────────────────────────
var _tickerInterval = null;
function startTicker() {
  _tickerInterval = setInterval(function() {
    // Force any mounted components to re-render by dispatching a harmless event
    try {
      var d = vendetta.metro.findByProps("dispatch", "subscribe", "flushWaitQueue");
      if (d) d.dispatch({ type: "UTZ_TICK" });
    } catch (_) {}
  }, 60000);
}
function stopTicker() {
  if (_tickerInterval) { clearInterval(_tickerInterval); _tickerInterval = null; }
}

// ── Plugin exports ─────────────────────────────────────────────────────────────
var _unregSection = null;

function onLoad() {
  initStorage();
  if (!loadModules()) return;
  patchProfiles();
  startTicker();

  try {
    var reg = vendetta.ui.settings && vendetta.ui.settings.registerSection;
    if (typeof reg === "function") {
      _unregSection = reg({ name: "UserTimezone", render: SettingsPage });
    }
  } catch (e) { console.warn("[UTZ] registerSection failed:", e); }

  try { vendetta.ui.toasts.showToast("🌍 UserTimezone loaded", 0); } catch (_) {}
  console.log("[UTZ] UserTimezone loaded");
}

function onUnload() {
  stopTicker();
  _patches.forEach(function(p) { try { p(); } catch (_) {} });
  _patches = [];
  try { if (typeof _unregSection === "function") _unregSection(); } catch (_) {}
}

return { onLoad: onLoad, onUnload: onUnload, settings: SettingsPage };
})();
