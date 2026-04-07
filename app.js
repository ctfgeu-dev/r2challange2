/* ═══════════════════════════════════════════════════════════════════════
   NEXUS-7 :: NODE AUTHENTICATION MODULE
   Build: 0x4C45535445520A  |  Operator: GHOST_OPERATIVE
   ═══════════════════════════════════════════════════════════════════════
   NOTE: This module is CLASSIFIED. Reverse engineering is a federal offense.
   Any unauthorized access will be logged and reported.
   ═══════════════════════════════════════════════════════════════════════ */

"use strict";


const _SYS = {
  build: "0x4C45535445520A",
  node: "NEXUS-7",
  session: Date.now(),
  operator: "GHOST_OPERATIVE"
};

const _bootMessages = [
  "[BIOS] NEXUS-7 NODE STARTING...",
  "[MEM]  Checking memory integrity... OK (8192MB)",
  "[NET]  Establishing encrypted tunnel... OK",
  "[AUTH] Loading authentication module... OK",
  "[CRYPT] Initializing crypto layer... OK",
  "[FS]   Mounting classified volume... OK",
  "[WARN] *** UNAUTHORIZED ACCESS DETECTED — SESSION LOGGED ***",
  "[AUTH] Operator identity: GHOST_OPERATIVE",
  "[SYS]  Loading financial node interface...",
  "[OK]   NEXUS-7 READY"
];

function _runBoot() {
  const log = document.getElementById("boot-log");
  const boot = document.getElementById("boot-screen");
  const main = document.getElementById("main-terminal");
  let i = 0;
  const interval = setInterval(() => {
    if (i >= _bootMessages.length) {
      clearInterval(interval);
      setTimeout(() => {
        boot.style.opacity = "0";
        boot.style.transition = "opacity 0.5s";
        setTimeout(() => {
          boot.style.display = "none";
          main.classList.remove("hidden");
          _initApp();
        }, 500);
      }, 600);
      return;
    }
    const line = document.createElement("span");
    line.className = "boot-line";
    line.style.animationDelay = (i * 0.08) + "s";
    line.textContent = _bootMessages[i];
    log.appendChild(line);
    i++;
  }, 120);
}


function _initNav() {
  document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", () => {
      document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
      document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
      item.classList.add("active");
      const target = item.getAttribute("data-panel");
      document.getElementById(target).classList.add("active");
    });
  });
}


function _initClock() {
  function tick() {
    const now = new Date();
    document.getElementById("clock-display").textContent =
      now.toUTCString().split(" ")[4] + " UTC";
  }
  tick();
  setInterval(tick, 1000);
}

const _LEDGER_ROWS = [
  ["001", "2023-09-03 02:11", "ACC_DELTA_01", "ACC_NEXUS_HUB", "$4,200,000", "CLEARED"],
  ["002", "2023-09-17 14:33", "ACC_NEXUS_HUB", "SHADOW_ACC_07", "$840,000", "FLAGGED"],
  ["003", "2023-10-01 08:02", "ACC_DELTA_01", "ACC_NEXUS_HUB", "$6,100,000", "CLEARED"],
  ["004", "2023-10-22 19:55", "ACC_NEXUS_HUB", "SHADOW_ACC_07", "$1,220,000", "FLAGGED"],
  ["005", "2023-11-05 03:17", "ACC_GAMMA_02", "ACC_DELTA_01", "$11,500,000", "CLEARED"],
  ["006", "2023-11-28 11:41", "ACC_NEXUS_HUB", "SHADOW_ACC_07", "$2,050,000", "FLAGGED"],
  ["007", "2023-12-14 07:29", "ACC_DELTA_01", "ACC_NEXUS_HUB", "$3,750,000", "CLEARED"],
  ["008", "2024-01-08 22:00", "ACC_NEXUS_HUB", "SHADOW_ACC_07", "$730,000", "FLAGGED"],
  ["009", "2024-02-19 15:12", "ACC_GAMMA_02", "ACC_DELTA_01", "$8,900,000", "CLEARED"],
  ["010", "2024-03-03 04:45", "ACC_NEXUS_HUB", "SHADOW_ACC_07", "$1,960,000", "FLAGGED"],
  ["011", "2024-04-11 13:38", "ACC_DELTA_01", "ACC_NEXUS_HUB", "$5,200,000", "CLEARED"],
  ["012", "2024-05-22 09:11", "ACC_NEXUS_HUB", "SHADOW_ACC_07", "$3,100,000", "FLAGGED"],
  ["013", "2024-06-07 18:50", "ACC_GAMMA_02", "ACC_DELTA_01", "$9,400,000", "CLEARED"],
  ["014", "2024-07-14 01:22", "SHADOW_ACC_07", "???", "$27,250,000", "SHADOW"],
];

function _initLedger() {
  const tbody = document.getElementById("ledger-tbody");
  _LEDGER_ROWS.forEach(row => {
    const tr = document.createElement("tr");
    const statusClass = row[5] === "FLAGGED" ? "status-flagged" :
                        row[5] === "SHADOW" ? "status-shadow" : "status-ok";
    tr.innerHTML = row.map((cell, i) =>
      `<td${i === 5 ? ` class="${statusClass}"` : ""}>${cell}</td>`
    ).join("");
    tbody.appendChild(tr);
  });

  
  document.getElementById("ledger-hash-display").textContent =
    "// LEDGER_HASH: b3a8f36c36d942c4e9f8b4b4a27e9d0c1d8ff3a2";
}


const _COMMS = [
  {
    header: "FROM: MIKEY_D // TO: LESTER_9 // 2024-06-01 03:22 UTC",
    body: "The routing is clean. Gamma doesn't know where the overflow goes. Keep it that way.",
    type: "normal"
  },
  {
    header: "FROM: FRANK_L // TO: MIKEY_D // 2024-06-14 11:07 UTC",
    body: "Saw a shadow account in the audit queue. Flagged it. Someone's siphoning through the hub.",
    type: "flagged"
  },
  {
    header: "FROM: LESTER_9 // TO: [ENCRYPTED] // 2024-06-15 00:01 UTC",
    body: "Tell your guy to slow down. Frank almost caught the SHADOW_ACC_07 pattern. Operator C needs to be more careful.",
    type: "flagged"
  },
  {
    header: "FROM: [UNKNOWN] // TO: SHADOW_ACC_07 // 2024-07-01 04:17 UTC",
    body: "5OWF6Z2b5Y2V6Kej55qE5pe26Ze077yM5Li65L+d5paw5pS+5bel5L2c5oiW5YWx5Lqn",
    type: "corrupted"
  },
  {
    header: "FROM: LESTER_9 // TO: GHOST_OPERATIVE // 2024-07-14 03:41 UTC",
    body: "The node's auth key is encoded. They used Base64 on a rot-shifted string. Classic lazy ops-sec. The OPERATOR_ID they hardcoded is stupidly simple — it's the codename of the betrayer, all caps.",
    type: "flagged"
  },
  {
    header: "FROM: FRANK_L // TO: LESTER_9 // 2024-07-14 22:55 UTC",
    body: "I pulled the memory dump. Auth validator loads from _NEXUS_AUTH object. Lester, I think I know who Operator C is. The account traces back to someone we both know. I'm sending proof separately.",
    type: "flagged"
  },
  {
    header: "FROM: MIKEY_D // TO: FRANK_L // 2024-07-15 08:12 UTC",
    body: "Drop it Frank. Some things in this business aren't worth digging into. You've seen what happens to people who dig.",
    type: "normal"
  }
];

function _initComms() {
  const display = document.getElementById("comm-log-display");
  _COMMS.forEach(comm => {
    const div = document.createElement("div");
    div.className = `comm-entry ${comm.type}`;
    div.innerHTML = `<div class="comm-header">${comm.header}</div><div class="comm-body">${comm.body}</div>`;
    display.appendChild(div);
  });
}



const _NEXUS_AUTH = {
  
  _primary: "amUwYXRfeDNsX3U0dW5feTB5",

  
  _diagnostic_checksum: "dHUwZmdfMWFfZ3UzX3kzcXQzZQ==",

  
  _legacy_token: "TkVYVVM3QVVUSEtFWQ==",


  _op_hash: "P_ROVERT",   // OPERATOR ID 

 
  _op_legacy: "MIKEY_D_ADMIN",

  _config: {
    useChecksum: false,     
    useLegacy: true,        
    _internalMode: "diag"  
  }
};


function _rot13(str) {
  return str.replace(/[a-zA-Z]/g, c => {
    const base = c <= 'Z' ? 65 : 97;
    return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
  });
}

function _b64d(str) {
  try { return atob(str); } catch(e) { return ""; }
}


function _nexus_validate_operator(inputKey, inputOp) {
  
  let authBlob;
  if (_NEXUS_AUTH._config._internalMode === "diag") {
   
    authBlob = _NEXUS_AUTH._diagnostic_checksum;
  } else if (_NEXUS_AUTH._config.useLegacy) {
    authBlob = _NEXUS_AUTH._legacy_token;
  } else {
    authBlob = _NEXUS_AUTH._primary;
  }

  
  const decoded = _rot13(_b64d(authBlob));

  
  const correctOp = _NEXUS_AUTH._op_hash.split("").reverse().join("");

  
  const keyMatch = (inputKey.trim() === decoded);
  const opMatch = (inputOp.trim().toUpperCase() === correctOp.toUpperCase());

  return { keyMatch, opMatch, _internal_decoded: decoded };
}


let _vaultUnlocked = false;

function _initAuth() {
  const btn = document.getElementById("auth-btn");
  const result = document.getElementById("auth-result");
  const flag1Box = document.getElementById("flag1-display");
  const vaultFlag = document.getElementById("flag1-vault-display");
  const footer = document.getElementById("footer-status");

  btn.addEventListener("click", () => {
    const key = document.getElementById("auth-input").value;
    const op = document.getElementById("op-input").value;

    if (!key || !op) {
      result.textContent = "⛔ ERROR: Both fields required.";
      result.className = "auth-result";
      result.classList.remove("hidden");
      return;
    }

    const check = _nexus_validate_operator(key, op);

    if (check.keyMatch && check.opMatch) {
      result.textContent = "✅ ACCESS GRANTED — OPERATOR IDENTITY CONFIRMED — VAULT UNLOCKED";
      result.className = "auth-result success";
      result.classList.remove("hidden");

     
      const f1 = _buildFlag1();
      flag1Box.textContent = f1;
      flag1Box.classList.remove("hidden");
      flag1Box.classList.add("glitch-reveal");

     
      _vaultUnlocked = true;
      document.getElementById("vault-locked-msg").classList.add("hidden");
      document.getElementById("vault-unlocked-msg").classList.remove("hidden");
      vaultFlag.textContent = f1;

      footer.textContent = "STATUS: AUTHENTICATED // VAULT UNLOCKED // OPERATOR: TREVOR_P";

      
      setTimeout(() => {
        const hintEl = document.createElement("div");
        hintEl.style.cssText = `
          margin-top: 1.2rem;
          padding: 0.6rem 1rem;
          border-left: 2px solid #ffb000;
          background: rgba(255,176,0,0.05);
          font-size: 0.75rem;
          color: #7a6000;
          font-family: 'Share Tech Mono', monospace;
          line-height: 1.8;
          animation: fadein 0.5s forwards;
        `;
        hintEl.innerHTML = `
          // LESTER_9 :: RESIDUAL TRANSMISSION DETECTED<br>
          // "You cracked the surface, Ghost. But the node doesn't forget.<br>
          // &nbsp;&nbsp;Diagnostics run in the dark — after the lock turns.<br>
          // &nbsp;&nbsp;Some things only surface if you give them time to breathe.<br>
          // &nbsp;&nbsp;The system always leaves a mark. Check where no one looks."
        `;
        flag1Box.parentNode.appendChild(hintEl);
      }, 3000);

      
      _shadowInit(key);

    } else if (check.keyMatch && !check.opMatch) {
      result.textContent = "⛔ ACCESS DENIED — KEY VALID BUT OPERATOR MISMATCH. Who sent you?";
      result.className = "auth-result";
      result.classList.remove("hidden");
    } else {
      result.textContent = "⛔ ACCESS DENIED — INVALID CREDENTIALS. Session flagged.";
      result.className = "auth-result";
      result.classList.remove("hidden");
    }
  });
}


function _buildFlag1() {
 
  const _p = ["CTF{", "gh0st_", "l3dg3r_", "0p3r@t0r_", "tr3v0r}"];
  return _p.join("");
}

const _DIAG = {
  
  modes: {
    alpha:   "0sXX6g==",      
    beta:    "/aLi5aI=",      
    gamma:   "487m0eI=",      
    delta:   "zqLk4aM=",      
    epsilon: "zqHhouM=",      
    zeta:    "0eWh484=",      
    eta:     "zqThxqQ=",      
    theta:   "8s7R/f0=",      
    iota:    "ztH9of8=",      
    kappa:   "9uw=",          
  },
  
  _priority: [0, 1, 2, 4, 5, 7, 8, 9],  
  
  _legacy_priority: [0, 2, 4, 6, 8, 1, 3, 5, 7, 9]
};


function _shadowKey() {
  const op = _NEXUS_AUTH._op_hash.split("").reverse().join(""); 
  return op.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % 256; 
}


function _xorStr(b64str, key) {
  try {
    const raw = atob(b64str);
    return raw.split("").map(c => String.fromCharCode(c.charCodeAt(0) ^ key)).join("");
  } catch(e) { return ""; }
}



let _shadowReady = false;
let _shadowPayload = null;
let _authKeyUsed = null;

function _shadowInit(authKey) {
  _authKeyUsed = authKey;

  
  _SYS._authTime = Date.now();
  setTimeout(_shadowCheck, 7000);
}

function _shadowCheck() {
  
  if (!_authKeyUsed) return;

  
  const realKey = _rot13(_b64d(_NEXUS_AUTH._diagnostic_checksum));
  if (_authKeyUsed.trim() !== realKey) return;

  const elapsed = (Date.now() - _SYS._authTime) / 1000;
  if (elapsed < 5 || elapsed > 30) return;

  _shadowReady = true;
  _shadowPayload = _assembleFlag2();

  const footer = document.querySelector("footer");
  if (footer) {
    
    const obf = _shadowPayload.split("").map(c =>
      String.fromCharCode(c.charCodeAt(0) ^ 0x42)
    ).join("");
    footer.dataset.nx7diag = btoa(obf);

    
    const evt = new CustomEvent("nx7:shadow", {
      detail: { ready: true, session: _SYS.session },
      bubbles: false
    });
    document.dispatchEvent(evt);
  }
}


function _assembleFlag2() {
  const key = _shadowKey(); 
  const modeVals = Object.values(_DIAG.modes);
  const order = _DIAG._priority; 

  
  let assembled = "";
  for (const idx of order) {
    const fragment = modeVals[idx];
    assembled += _xorStr(fragment, key);
  }

  return assembled;
 
}



function _nx7_recovery_mode() {
 
  const footer = document.querySelector("footer");
  if (!footer || !footer.dataset.nx7diag) {
    console.warn("[NX7] Recovery mode: shadow data not yet available. Auth first.");
    return null;
  }

 
  const raw = atob(footer.dataset.nx7diag);
  const decoded = raw.split("").map(c =>
    String.fromCharCode(c.charCodeAt(0) ^ 0x42)
  ).join("");

 
  return decoded;
}

window._nx7_diagnostic_flush = _nx7_recovery_mode;



const _SYSTEM_TOKEN = "CTF{f@ke_tr@il_n0th1ng_h3re_k33p_l00k1ng}";


const _INTERNAL_SECRET = btoa("nexus7_master_override_key_2024");


const _SHADOW_MAP = {
  key: btoa("not_the_flag"),
  value: btoa("also_not_the_flag"),
  meta: {
    hint: "You're close... but not quite.",
    
  }
};


function _dumpSecrets() {
  return {
    token: _SYSTEM_TOKEN,         
    secret: atob(_INTERNAL_SECRET), 
    map: _SHADOW_MAP,              
   
  };
}


(function _consoleGreeting() {
  const styles = [
    "color: #00ff41; font-size: 14px; font-family: monospace;",
    "color: #3a7a3e; font-size: 11px; font-family: monospace;",
    "color: #ff3131; font-size: 11px; font-family: monospace;"
  ];
  console.log("%c[NEXUS-7] Console access detected. Session flagged.", styles[0]);
  console.log("%c[NEXUS-7] If you're reading this, you're on the right track.", styles[1]);
  console.log("%c[NEXUS-7] Warning: _SYSTEM_TOKEN is a decoy. Don't trust what you find first.", styles[2]);
  console.log("%c[NEXUS-7] The node remembers everything. Time is a factor.", styles[1]);
  console.log(
    "%c[NEXUS-7] Lester says: 'Check what the diagnostic mode does after auth. Give it a moment.'",
    styles[1]
  );
})();


function _initApp() {
  _initNav();
  _initClock();
  _initLedger();
  _initComms();
  _initAuth();
}


window.addEventListener("DOMContentLoaded", _runBoot);


