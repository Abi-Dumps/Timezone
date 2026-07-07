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

// ── Build time badge element ───────────────────────────────────────────────────
function makeTimeBadge(userId, userLocale, compact) {
  if (!React || !ReactNative) return null;
  var e = React.createElement;
  var T = ReactNative.Text;
  var V = ReactNative.View;

  var iana = getUserTZ(userId) || guessTimezoneFromLocale(userLocale);
  if (!iana) return null;

  var timeStr = formatTime(iana);
  var label = getOffsetLabel(iana);

  if (compact) {
    // DM header: small inline badge
    return e(V, {
      style: {
        flexDirection: "row", alignItems: "center",
        backgroundColor: "#5865f215", borderRadius: 6,
        paddingHorizontal: 7, paddingVertical: 2, marginLeft: 6,
      }
    },
      e(T, { style: { color: "#b5bac1", fontSize: 11, fontWeight: "600" } }, "🕐 " + timeStr)
    );
  }

  // Profile card: larger block
  return e(V, {
    style: {
      backgroundColor: "#1e1f22", borderRadius: 10,
      padding: 12, marginTop: 10, marginHorizontal: 16,
      borderLeftWidth: 3, borderLeftColor: "#5865f2",
    }
  },
    e(T, { style: { color: "#5865f2", fontSize: 10, fontWeight: "700", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 4 } },
      "⏱  LOCAL TIME"),
    e(T, { style: { color: "#e8e9ed", fontSize: 20, fontWeight: "800" } }, timeStr),
    e(T, { style: { color: "#9ea3ac", fontSize: 11, marginTop: 2 } }, label)
  );
}

// ── Timezone picker modal ──────────────────────────────────────────────────────
function showTZPicker(userId, userName, currentIana, onSave) {
  if (!React || !ReactNative) return;
  var e = React.createElement;
  var RN = ReactNative;

  // Simple ActionSheet-style approach using Alert + custom modal via Vendetta UI
  // We'll inject a floating overlay via the Vendetta UI layer
  var ui = vendetta.ui;

  // Build a simple alert with a text explanation, then open the settings page
  // where the user can pick. We use a toast to guide them.
  try {
    ui.toasts && ui.toasts.showToast(
      "Open UserTimezone settings to change " + (userName || "user") + "'s timezone.",
      0
    );
  } catch (_) {}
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

// ── Profile injection via after-patch ─────────────────────────────────────────
function tryPatch(tag, mod, method, compact) {
  try {
    var after = vendetta.patcher && vendetta.patcher.after;
    if (!after || !mod || typeof mod[method] !== "function") return;
    var p = after(tag, mod, method, function(args, res) {
      return injectTimezone(args, res, compact);
    });
    if (p) _patches.push(p);
    console.log("[UTZ] patched " + tag);
  } catch (e) { console.warn("[UTZ] patch failed for " + tag + ":", e); }
}

function patchProfiles() {
  try {
    var m = vendetta.metro;
    var after = vendetta.patcher && vendetta.patcher.after;
    if (!after) { console.warn("[UTZ] vendetta.patcher.after not available"); return; }

    // ── Profile popup / sheet ── try many known display names
    var profileNames = [
      "UserProfile", "UserProfileBody", "UserSheet", "UserProfileSheetInner",
      "ProfileBody", "UserProfileOverviewContextProvider", "UserProfileOverview",
      "UserProfileHeader", "UserProfileActions",
    ];
    profileNames.forEach(function(name) {
      try {
        var mod = m.findByDisplayName && m.findByDisplayName(name, false);
        if (mod && mod.default) tryPatch(name + "_UTZ", mod, "default", false);
        else if (mod && typeof mod === "function") {
          // wrap bare function
          var wrapped = { fn: mod };
          tryPatch(name + "_UTZ", wrapped, "fn", false);
        }
      } catch (_) {}
    });

    // ── findByProps fallbacks ──
    var propSets = [
      ["UserProfileSection", "ProfileBadge"],
      ["UserProfileSection"],
      ["renderUserProfile"],
      ["openUserProfile", "UserProfileBody"],
    ];
    propSets.forEach(function(props) {
      try {
        var mod = m.findByProps && m.findByProps.apply(m, props);
        if (!mod) return;
        ["UserProfileSection", "renderUserProfile", "ProfileBody", "default"].forEach(function(key) {
          if (mod[key] && typeof mod[key] === "function") {
            tryPatch("Props_" + props[0] + "_" + key + "_UTZ", mod, key, false);
          }
        });
      } catch (_) {}
    });

    // ── DM header ── multiple known prop shapes
    var dmPropSets = [
      ["DMUserHeader", "DirectMessageHeader"],
      ["DMUserHeader"],
      ["DirectMessageHeader"],
      ["ChannelHeader", "DMChannel"],
    ];
    dmPropSets.forEach(function(props) {
      try {
        var mod = m.findByProps && m.findByProps.apply(m, props);
        if (!mod) return;
        ["DMUserHeader", "DirectMessageHeader", "ChannelHeader", "default"].forEach(function(key) {
          if (mod[key] && typeof mod[key] === "function") {
            tryPatch("DM_" + key + "_UTZ", mod, key, true);
          }
        });
      } catch (_) {}
    });

    // ── DM header display name ──
    ["DMUserHeader", "DirectMessageHeader", "ChannelHeader"].forEach(function(name) {
      try {
        var mod = m.findByDisplayName && m.findByDisplayName(name, false);
        if (mod && mod.default) tryPatch(name + "_compact_UTZ", mod, "default", true);
      } catch (_) {}
    });

    // ── Server member profile (GuildMemberProfile) ──
    var memberNames = [
      "GuildMemberProfile", "GuildMemberProfileSheet",
      "MemberProfile", "UserProfileSheet",
    ];
    memberNames.forEach(function(name) {
      try {
        var mod = m.findByDisplayName && m.findByDisplayName(name, false);
        if (mod && mod.default) tryPatch(name + "_UTZ", mod, "default", false);
      } catch (_) {}
    });

  } catch (e) { console.warn("[UTZ] patchProfiles error:", e); }
}

function extractUserId(args) {
  try {
    if (!args || !args[0]) return null;
    var p = args[0];
    // Direct props
    if (p.userId) return p.userId;
    if (p.user && p.user.id) return p.user.id;
    // DM channel shapes
    if (p.channel) {
      if (p.channel.recipientId) return p.channel.recipientId;
      if (p.channel.recipients && p.channel.recipients[0]) return p.channel.recipients[0];
    }
    // Guild member shapes
    if (p.guildMember && p.guildMember.userId) return p.guildMember.userId;
    if (p.member && p.member.userId) return p.member.userId;
    // Nested context / profile sheet
    if (p.profileContext && p.profileContext.userId) return p.profileContext.userId;
    if (p.context && p.context.userId) return p.context.userId;
    if (p.peekSheetConfig && p.peekSheetConfig.userId) return p.peekSheetConfig.userId;
  } catch (_) {}
  return null;
}

function extractLocale(userId) {
  try {
    var user = UserStore && UserStore.getUser && UserStore.getUser(userId);
    return user && user.locale;
  } catch (_) { return null; }
}

function injectTimezone(args, res, compact) {
  try {
    if (!res) return res;
    var uid = extractUserId(args);
    if (!uid) return res;

    var iana = getUserTZ(uid) || guessTimezoneFromLocale(extractLocale(uid));
    if (!iana) return res;

    var badge = makeTimeBadge(uid, extractLocale(uid), compact);
    if (!badge) return res;

    // Clone the React element and append badge as extra child
    var e = React.createElement;
    var V = ReactNative.View;
    return e(V, { style: { flex: 1 } }, res, badge);
  } catch (_) { return res; }
}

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
