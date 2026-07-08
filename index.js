(() => {
"use strict";

// ═══════════════════════════════════════════════════════════════════════════════
// UserTimezone Plugin — from-scratch rewrite using Revenge patcher patterns
// Pattern: vendetta.patcher.instead(method, module, ([props], origFunc) => { ... })
// ═══════════════════════════════════════════════════════════════════════════════

// ── Data ──────────────────────────────────────────────────────────────────────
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

var LOCALE_MAP = {
  "en-US":"America/New_York","en-GB":"Europe/London","en-AU":"Australia/Sydney",
  "en-CA":"America/Toronto","en-NZ":"Pacific/Auckland","en-IN":"Asia/Kolkata",
  "en-PH":"Asia/Manila","en-SG":"Asia/Singapore","en-ZA":"Africa/Johannesburg",
  "de":"Europe/Berlin","de-DE":"Europe/Berlin","fr":"Europe/Paris","fr-FR":"Europe/Paris",
  "es":"Europe/Madrid","es-MX":"America/Mexico_City","es-AR":"America/Argentina/Buenos_Aires",
  "pt":"Europe/Lisbon","pt-BR":"America/Sao_Paulo","it":"Europe/Rome","it-IT":"Europe/Rome",
  "nl":"Europe/Amsterdam","ru":"Europe/Moscow","ru-RU":"Europe/Moscow",
  "ja":"Asia/Tokyo","ja-JP":"Asia/Tokyo","ko":"Asia/Seoul","ko-KR":"Asia/Seoul",
  "zh":"Asia/Shanghai","zh-CN":"Asia/Shanghai","zh-TW":"Asia/Taipei","zh-HK":"Asia/Hong_Kong",
  "ar":"Asia/Riyadh","ar-SA":"Asia/Riyadh","ar-EG":"Africa/Cairo","ar-AE":"Asia/Dubai",
  "tr":"Europe/Istanbul","pl":"Europe/Warsaw","sv":"Europe/Stockholm",
  "da":"Europe/Copenhagen","fi":"Europe/Helsinki","nb":"Europe/Oslo","no":"Europe/Oslo",
  "uk":"Europe/Kiev","cs":"Europe/Prague","hu":"Europe/Budapest","ro":"Europe/Bucharest",
  "el":"Europe/Athens","he":"Asia/Jerusalem","hi":"Asia/Kolkata","bn":"Asia/Dhaka",
  "id":"Asia/Jakarta","ms":"Asia/Kuala_Lumpur","th":"Asia/Bangkok","vi":"Asia/Ho_Chi_Minh",
};

// ── Utilities ─────────────────────────────────────────────────────────────────
function guessTimezone(locale) {
  if (!locale) return null;
  return LOCALE_MAP[locale] || LOCALE_MAP[locale.split("-")[0]] || null;
}

function formatTime(iana) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: iana, hour: "2-digit", minute: "2-digit", hour12: true, weekday: "short"
    }).format(new Date());
  } catch (_) { return "??:??"; }
}

function getOffsetStr(iana) {
  var e = TIMEZONES.find(function(t) { return t.iana === iana; });
  return e ? e.label.split("  ")[0].trim() : "";
}

// ── Core state ────────────────────────────────────────────────────────────────
var React = null;
var ReactNative = null;
var UserStore = null;
var Dispatcher = null;
var stor = null;
var _cleanups = []; // all unpatch/unsubscribe functions

// Safe module finders — same pattern as Revenge sample plugins
function fp() {
  try { return vendetta.metro.findByProps.apply(vendetta.metro, arguments); }
  catch (_) { return null; }
}
function fs(name) {
  try { return vendetta.metro.findByStoreName(name); }
  catch (_) { return null; }
}
function fd(name) {
  try { return vendetta.metro.findByDisplayName(name, false); }
  catch (_) { return null; }
}

// ── Storage ───────────────────────────────────────────────────────────────────
function getUserTZ(uid) { return stor && stor.users && stor.users[uid] || null; }
function setUserTZ(uid, iana) { if (stor) stor.users[uid] = iana; }
function clearUserTZ(uid) { if (stor && stor.users) delete stor.users[uid]; }

function getLocale(uid) {
  try { var u = UserStore && UserStore.getUser(uid); return u && u.locale; }
  catch (_) { return null; }
}

// ── Time pill component ───────────────────────────────────────────────────────
function TimePill(uid, compact) {
  if (!React || !ReactNative) return null;
  var iana = getUserTZ(uid) || guessTimezone(getLocale(uid));
  if (!iana) return null;

  var e = React.createElement;
  var V = ReactNative.View;
  var T = ReactNative.Text;
  var timeStr = formatTime(iana);
  var offset = getOffsetStr(iana);

  if (compact) {
    return e(V, { key: "utz-pill", style: {
      flexDirection: "row", alignItems: "center",
      backgroundColor: "#5865f218", borderRadius: 999,
      paddingHorizontal: 8, paddingVertical: 3, marginLeft: 6,
      borderWidth: 1, borderColor: "#5865f235",
    }},
      e(T, { style: { fontSize: 12 } }, "\uD83D\uDD50 "),
      e(T, { style: { color: "#b5bac1", fontSize: 12, fontWeight: "600" } },
        timeStr + (offset ? "  " + offset : ""))
    );
  }

  return e(V, { key: "utz-pill", style: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#5865f218", borderRadius: 999,
    paddingHorizontal: 10, paddingVertical: 5,
    marginLeft: 4, marginTop: 4,
    borderWidth: 1, borderColor: "#5865f240",
  }},
    e(T, { style: { fontSize: 14 } }, "\uD83D\uDD50"),
    e(T, { style: { color: "#c9cdfb", fontSize: 13, fontWeight: "700", marginLeft: 5 } }, timeStr),
    offset && e(T, { style: { color: "#72767d", fontSize: 11, marginLeft: 5 } }, offset)
  );
}

// ── Extract userId from props ─────────────────────────────────────────────────
function extractUserId(props) {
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
  if (props.peekSheetConfig && props.peekSheetConfig.userId) return String(props.peekSheetConfig.userId);
  if (props.route && props.route.params && props.route.params.userId) return String(props.route.params.userId);
  return null;
}

// ── Append pill to React element children ─────────────────────────────────────
function injectPill(result, uid, compact) {
  if (!result || !uid) return result;
  var pill = TimePill(uid, compact);
  if (!pill) return result;
  try {
    var kids = result.props && result.props.children;
    if (kids == null) kids = [];
    if (!Array.isArray(kids)) kids = [kids];
    return React.cloneElement(result, {}, kids.concat(pill));
  } catch (_) {
    return React.createElement(ReactNative.View,
      { style: { flexDirection: "row", alignItems: "center", flexWrap: "wrap" } },
      result, pill
    );
  }
}

// ── Patching — exact Revenge pattern ──────────────────────────────────────────
// Modeled after: patcher.instead('SuggestedCategory', datasource, ([props], orig) => { ... })
// from revenge-plugins-main/plugins/no-suggestions/src/index.ts

function applyPatches() {
  var patcher = vendetta.patcher;

  // Profile component injector:
  // Calls original first (like reference plugins), then appends pill
  function profileInjector(args, origFunc) {
    var result = origFunc.apply(this, args);
    var uid = extractUserId(args[0]);
    return uid ? injectPill(result, uid, false) : result;
  }

  // DM header injector: compact pill
  function dmInjector(args, origFunc) {
    var result = origFunc.apply(this, args);
    var uid = extractUserId(args[0]);
    return uid ? injectPill(result, uid, true) : result;
  }

  // Helper: try to patch a method on a module
  // Returns true if patched, pushes unpatch to _cleanups
  function patch(methodName, mod, injector, label) {
    if (!mod || typeof mod[methodName] !== "function") return false;
    if (mod[methodName].__utz_patched) return false; // prevent double-patch
    try {
      var unpatch = patcher.instead(methodName, mod, injector);
      mod[methodName].__utz_patched = true;
      _cleanups.push(function() {
        try { unpatch(); delete mod[methodName].__utz_patched; } catch (_) {}
      });
      console.log("[UTZ] \u2713 " + label);
      return true;
    } catch (e) {
      console.warn("[UTZ] patch failed: " + label, e);
      return false;
    }
  }

  // ── Profile targets ─────────────────────────────────────────────────────────

  // 1. UserProfileSection (named export — most reliable)
  var sectionMod = fp("UserProfileSection");
  if (sectionMod) {
    patch("UserProfileSection", sectionMod, profileInjector, "UserProfileSection");
    patch("default", sectionMod, profileInjector, "UserProfileSection.default");
  }

  // 2. Badge row modules
  var badgeMod = fp("ProfileBadge") || fp("UserProfileBadgeList");
  if (badgeMod) {
    ["ProfileBadge", "UserProfileBadgeList", "BadgeList", "default"].forEach(function(k) {
      patch(k, badgeMod, profileInjector, "badge." + k);
    });
  }

  // 3. Profile components by displayName
  ["ProfileBadges", "UserProfileBadgeList", "UserProfile", "UserProfileBody",
   "UserSheet", "UserProfileSheetInner", "GuildMemberProfile",
   "GuildMemberProfileSheet", "UserProfileSheet", "ProfileBody"
  ].forEach(function(name) {
    var mod = fd(name);
    if (mod && mod.default) patch("default", mod, profileInjector, name);
  });

  // ── DM / channel header targets ─────────────────────────────────────────────
  ["DMUserHeader", "DirectMessageHeader", "PrivateChannelHeader", "ChannelHeader"
  ].forEach(function(key) {
    var propMod = fp(key);
    if (propMod) {
      patch(key, propMod, dmInjector, "dm." + key);
      patch("default", propMod, dmInjector, "dm." + key + ".default");
    }
    var dnMod = fd(key);
    if (dnMod && dnMod.default) patch("default", dnMod, dmInjector, key + ".dn");
  });

  // ── FluxDispatcher fallback (guaranteed) ────────────────────────────────────
  // Fires on every profile open, shows timezone as toast
  if (Dispatcher) {
    var handler = function(data) {
      try {
        var uid = data && (data.userId || (data.user && data.user.id));
        if (!uid) return;
        var iana = getUserTZ(uid) || guessTimezone(getLocale(uid));
        if (!iana) return;
        vendetta.ui.toasts.showToast(
          "\uD83D\uDD50 " + formatTime(iana) + (getOffsetStr(iana) ? "  " + getOffsetStr(iana) : ""), 0
        );
      } catch (_) {}
    };
    try {
      Dispatcher.subscribe("USER_PROFILE_FETCH_SUCCESS", handler);
      _cleanups.push(function() {
        try { Dispatcher.unsubscribe("USER_PROFILE_FETCH_SUCCESS", handler); } catch (_) {}
      });
      console.log("[UTZ] \u2713 FluxDispatcher fallback");
    } catch (_) {}
  }
}

// ── Settings UI ───────────────────────────────────────────────────────────────
function SettingsPage() {
  var e = React.createElement;
  var RN = ReactNative;
  var V = RN.View, T = RN.Text, TO = RN.TouchableOpacity, SV = RN.ScrollView, TI = RN.TextInput;

  var s0 = React.useState(""); var search = s0[0]; var setSearch = s0[1];
  var s1 = React.useState(null); var selectedUser = s1[0]; var setSelectedUser = s1[1];
  var s2 = React.useState(null); var pickedTZ = s2[0]; var setPickedTZ = s2[1];
  var s3 = React.useState(0); var tick = s3[0]; var setTick = s3[1];
  var s4 = React.useState(""); var tzSearch = s4[0]; var setTZSearch = s4[1];

  var knownUsers = React.useMemo(function() {
    if (!stor || !stor.users) return [];
    return Object.keys(stor.users).map(function(uid) {
      var user = UserStore && UserStore.getUser && UserStore.getUser(uid);
      return { id: uid, name: user ? (user.globalName || user.username || uid) : uid, iana: stor.users[uid] };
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
    sec: { color: "#9ea3ac", fontSize: 10, fontWeight: "700", textTransform: "uppercase",
           letterSpacing: 1, marginTop: 16, marginBottom: 8 },
    input: { backgroundColor: "#2b2d31", color: "#e8e9ed", borderRadius: 8,
             paddingHorizontal: 12, paddingVertical: 8, fontSize: 14, marginBottom: 10 },
    row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between",
           paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#ffffff10" },
    lbl: { color: "#e8e9ed", fontSize: 14, flex: 1 },
    sub2: { color: "#72767d", fontSize: 11, marginTop: 1 },
    tzItem: { paddingVertical: 10, paddingHorizontal: 4, borderBottomWidth: 1, borderBottomColor: "#ffffff08" },
    tzLbl: { color: "#e8e9ed", fontSize: 13 },
    tzSub: { color: "#72767d", fontSize: 11, marginTop: 1 },
    selBg: { backgroundColor: "#5865f220", borderRadius: 6 },
    del: { backgroundColor: "#da373c20", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4 },
    delTxt: { color: "#da373c", fontSize: 12, fontWeight: "700" },
    save: { backgroundColor: "#248046", borderRadius: 10, paddingVertical: 13, alignItems: "center", marginTop: 12 },
    saveTxt: { color: "#fff", fontWeight: "800", fontSize: 15 },
    card: { backgroundColor: "#2b2d31", borderRadius: 10, padding: 12, marginBottom: 8 },
    uid: { color: "#9ea3ac", fontSize: 10, marginTop: 2 },
    loadBtn: { backgroundColor: "#5865f2", borderRadius: 8, paddingVertical: 9, paddingHorizontal: 14, marginBottom: 10 },
  };

  function UserCard(u) {
    return e(TO, { key: u.id, style: S.card,
      onPress: function() { setSelectedUser(u); setPickedTZ(u.iana); }
    },
      e(V, { style: S.row },
        e(V, { style: { flex: 1 } },
          e(T, { style: S.lbl }, "\uD83D\uDC64 " + u.name),
          e(T, { style: S.uid }, u.id),
          e(T, { style: [S.sub2, { marginTop: 4 }] },
            "\uD83D\uDD50 " + formatTime(u.iana) + "   \u2014   " + getOffsetStr(u.iana))
        ),
        e(TO, { style: S.del, onPress: function() {
          clearUserTZ(u.id); setTick(function(t) { return t + 1; });
        }},
          e(T, { style: S.delTxt }, "\u2715")
        )
      )
    );
  }

  return e(SV, { style: S.wrap },
    e(T, { style: S.hdr }, "\uD83C\uDF0D  UserTimezone"),
    e(T, { style: S.sub }, "Assign timezones per user \u2022 auto-detects from locale"),

    e(T, { style: S.sec }, "Assign Timezone to User"),
    e(TI, { style: S.input, placeholder: "Discord User ID  (e.g. 123456789012345678)",
      placeholderTextColor: "#555", value: search, onChangeText: setSearch, keyboardType: "numeric" }),

    search.length > 10 && e(TO, { style: S.loadBtn, onPress: function() {
      var user = UserStore && UserStore.getUser && UserStore.getUser(search.trim());
      var name = user ? (user.globalName || user.username || search.trim()) : search.trim();
      var existing = getUserTZ(search.trim());
      var guessed = user ? guessTimezone(user.locale) : null;
      setSelectedUser({ id: search.trim(), name: name, iana: existing || guessed });
      setPickedTZ(existing || guessed);
    }}, e(T, { style: { color: "#fff", fontWeight: "700" } }, "Load User \u2192")),

    selectedUser && e(V, { style: { backgroundColor: "#2b2d31", borderRadius: 10, padding: 12, marginBottom: 10 } },
      e(T, { style: [S.sec, { marginTop: 0 }] }, "Timezone for " + selectedUser.name),
      e(TI, { style: [S.input, { marginTop: 6 }], placeholder: "Search timezone\u2026",
        placeholderTextColor: "#555", value: tzSearch, onChangeText: setTZSearch }),
      e(V, { style: { maxHeight: 220 } },
        e(SV, { nestedScrollEnabled: true },
          filteredTZ.map(function(tz) {
            var isSel = pickedTZ === tz.iana;
            return e(TO, { key: tz.iana, style: [S.tzItem, isSel && S.selBg],
              onPress: function() { setPickedTZ(tz.iana); }
            },
              e(T, { style: [S.tzLbl, isSel && { color: "#5865f2", fontWeight: "700" }] },
                (isSel ? "\u2713  " : "    ") + tz.label),
              e(T, { style: S.tzSub }, tz.iana)
            );
          })
        )
      ),
      pickedTZ && e(T, { style: { color: "#57f287", fontSize: 12, marginTop: 8 } },
        "Preview: \uD83D\uDD50 " + formatTime(pickedTZ)),
      e(TO, { style: S.save, onPress: function() {
        if (selectedUser && pickedTZ) {
          setUserTZ(selectedUser.id, pickedTZ);
          setTick(function(t) { return t + 1; });
          setSelectedUser(null); setSearch(""); setTZSearch(""); setPickedTZ(null);
          try { vendetta.ui.toasts.showToast("\u2705 Timezone saved!", 1); } catch (_) {}
        }
      }}, e(T, { style: S.saveTxt }, "\uD83D\uDCBE  Save Timezone"))
    ),

    knownUsers.length > 0 && e(T, { style: S.sec }, "Saved Users (" + knownUsers.length + ")"),
    knownUsers.map(UserCard),
    knownUsers.length === 0 && !selectedUser && e(T, {
      style: { color: "#72767d", textAlign: "center", marginTop: 32, fontSize: 13 }
    }, "No timezones saved yet.\nEnter a User ID above to get started."),
    e(V, { style: { height: 40 } })
  );
}

// ── Plugin lifecycle ──────────────────────────────────────────────────────────
function onLoad() {
  // Init storage
  try { stor = vendetta.plugin.storage; if (!stor.users) stor.users = {}; }
  catch (_) { stor = { users: {} }; }

  // Load modules
  try {
    var m = vendetta.metro;
    React = m.common.React;
    ReactNative = m.common.ReactNative;
    UserStore = fs("UserStore");
    Dispatcher = fp("dispatch", "subscribe", "flushWaitQueue") || fp("_subscriptions", "subscribe");
  } catch (e) {
    console.error("[UTZ] Module load failed:", e);
    return;
  }

  if (!React || !ReactNative) {
    console.error("[UTZ] React/ReactNative not found");
    return;
  }

  // Apply all patches
  applyPatches();

  try { vendetta.ui.toasts.showToast("\uD83C\uDF0D UserTimezone loaded", 0); } catch (_) {}
  console.log("[UTZ] Loaded — " + _cleanups.length + " patches active");
}

function onUnload() {
  _cleanups.forEach(function(fn) { try { fn(); } catch (_) {} });
  _cleanups = [];
  console.log("[UTZ] Unloaded");
}

return { onLoad: onLoad, onUnload: onUnload, settings: SettingsPage };
})();
