import { $avoidTrigger as Ot, camelToKebab as fn, cvt_cs_to_os as Je, hasValue as Ht, isArrayOrIterable as Vn, isVal as zn, isValueUnit as jn, kebabToCamel as hn, normalizeGridLayout as Dn, normalizePrimitive as Le, resolveLocalPointToGridCell as In } from "@fest-lib/core";
import { appear as _n, decorHide as Bn, decorShow as $n, disappear as Fn, observeStyleTree as qn, setStyleProperty as Et } from "@fest-lib/style-lib";
export * from "@fest-lib/style-lib";
var Zn = /* @__PURE__ */ Symbol.for("dom.ts@__registeredCssProperties"), Qe = globalThis[Zn] ??= /* @__PURE__ */ new Set();
[
  {
    name: "--screen-width",
    syntax: "<length-percentage>",
    inherits: !0,
    initialValue: "0px"
  },
  {
    name: "--screen-height",
    syntax: "<length-percentage>",
    inherits: !0,
    initialValue: "0px"
  },
  {
    name: "--visual-width",
    syntax: "<length-percentage>",
    inherits: !0,
    initialValue: "0px"
  },
  {
    name: "--visual-height",
    syntax: "<length-percentage>",
    inherits: !0,
    initialValue: "0px"
  },
  {
    name: "--clip-ampl",
    syntax: "<number>",
    inherits: !0,
    initialValue: "0"
  },
  {
    name: "--clip-freq",
    syntax: "<number>",
    inherits: !0,
    initialValue: "0"
  },
  {
    name: "--avail-width",
    syntax: "<length-percentage>",
    inherits: !0,
    initialValue: "0px"
  },
  {
    name: "--avail-height",
    syntax: "<length-percentage>",
    inherits: !0,
    initialValue: "0px"
  },
  {
    name: "--pixel-ratio",
    syntax: "<number>",
    inherits: !0,
    initialValue: "1"
  },
  {
    name: "--percent",
    syntax: "<number>",
    inherits: !0,
    initialValue: "0"
  },
  {
    name: "--percent-x",
    syntax: "<number>",
    inherits: !0,
    initialValue: "0"
  },
  {
    name: "--percent-y",
    syntax: "<number>",
    inherits: !0,
    initialValue: "0"
  },
  {
    name: "--scroll-left",
    syntax: "<number>",
    inherits: !0,
    initialValue: "0"
  },
  {
    name: "--scroll-top",
    syntax: "<number>",
    inherits: !0,
    initialValue: "0"
  },
  {
    name: "--drag-x",
    syntax: "<length>",
    inherits: !1,
    initialValue: "0px"
  },
  {
    name: "--drag-y",
    syntax: "<length>",
    inherits: !1,
    initialValue: "0px"
  },
  {
    name: "--grid-r",
    syntax: "<number>",
    inherits: !1,
    initialValue: "0"
  },
  {
    name: "--grid-c",
    syntax: "<number>",
    inherits: !1,
    initialValue: "0"
  },
  {
    name: "--resize-x",
    syntax: "<length>",
    inherits: !1,
    initialValue: "0px"
  },
  {
    name: "--resize-y",
    syntax: "<length>",
    inherits: !1,
    initialValue: "0px"
  },
  {
    name: "--shift-x",
    syntax: "<length>",
    inherits: !1,
    initialValue: "0px"
  },
  {
    name: "--shift-y",
    syntax: "<length>",
    inherits: !1,
    initialValue: "0px"
  },
  {
    name: "--cs-grid-r",
    syntax: "<number>",
    inherits: !1,
    initialValue: "0"
  },
  {
    name: "--cs-grid-c",
    syntax: "<number>",
    inherits: !1,
    initialValue: "0"
  },
  {
    name: "--cs-p-grid-r",
    syntax: "<number>",
    inherits: !1,
    initialValue: "0"
  },
  {
    name: "--cs-p-grid-c",
    syntax: "<number>",
    inherits: !1,
    initialValue: "0"
  },
  {
    name: "--os-grid-r",
    syntax: "<number>",
    inherits: !1,
    initialValue: "0"
  },
  {
    name: "--os-grid-c",
    syntax: "<number>",
    inherits: !1,
    initialValue: "0"
  },
  {
    name: "--rv-grid-r",
    syntax: "<number>",
    inherits: !1,
    initialValue: "0"
  },
  {
    name: "--rv-grid-c",
    syntax: "<number>",
    inherits: !1,
    initialValue: "0"
  },
  {
    name: "--cell-x",
    syntax: "<integer>",
    inherits: !1,
    initialValue: "0"
  },
  {
    name: "--cell-y",
    syntax: "<integer>",
    inherits: !1,
    initialValue: "0"
  }
].forEach((t) => {
  if (typeof CSS > "u" || typeof CSS?.registerProperty != "function") return;
  const e = String(t?.name || "").trim();
  if (!(!e || Qe.has(e)))
    try {
      CSS?.registerProperty?.(t);
    } catch (n) {
      String(n?.name || "").toLowerCase() !== "invalidmodificationerror" && console.warn(n);
    } finally {
      Qe.add(e);
    }
});
var Ir = () => {
}, _r = () => {
  let t = navigator?.userAgentData?.mobile || !1;
  return ((e) => {
    (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(e) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(e.substr(0, 4))) && (t = !0);
  })(navigator.userAgent || navigator.vendor || globalThis.opera), t;
}, Br = () => [
  /Android/i,
  /webOS/i,
  /iPhone/i,
  /iPad/i,
  /iPod/i,
  /BlackBerry/i,
  /Windows Phone/i
].some(navigator.userAgent.match.bind(navigator.userAgent)) && (navigator.maxTouchPoints || "ontouchstart" in document.documentElement) && globalThis.matchMedia("(pointer: coarse)").matches, Kn = () => ({
  didTimeout: !1,
  timeRemaining: () => 0
}), tn = (t, e = 1e3) => typeof globalThis.requestIdleCallback == "function" ? globalThis.requestIdleCallback(t, { timeout: e }) : setTimeout(() => t(Kn()), 0), Un = (t) => t?.offsetParent ?? t?.host, $r = (t) => {
  const e = [];
  let n = t;
  for (; n; ) {
    const r = Un(n);
    if (r && r instanceof HTMLHtmlElement) break;
    (n = r) && e.push(n);
  }
  return e;
}, Fr = (t, e = 1e-6) => Math.abs(t.a - 1) < e && Math.abs(t.b) < e && Math.abs(t.c) < e && Math.abs(t.d - 1) < e && Math.abs(t.e) < e && Math.abs(t.f) < e, Yn = () => {
  const t = {
    canceled: !1,
    rAFs: /* @__PURE__ */ new Set(),
    last: null,
    cancel() {
      return this.canceled = !0, cancelAnimationFrame(this.last), this;
    },
    shedule(e) {
      return this.rAFs.add(e), this;
    }
  };
  return (async () => {
    for (; !t?.canceled; )
      await Promise.allSettled((t?.rAFs?.values?.() ?? [])?.map?.((e) => Promise.try(e)?.catch?.(console.warn.bind(console)))), t.rAFs?.clear?.(), typeof requestAnimationFrame < "u" ? await new Promise((e) => {
        t.last = requestAnimationFrame(e);
      }) : await new Promise((e) => {
        setTimeout(e, 16);
      });
  })(), t;
}, qr = (t = Yn()) => (e) => t.shedule(e), Zr = typeof document < "u" ? document?.documentElement : null, Kr = (t, e = {}) => {
  if (!(!e || typeof e != "object" || !t))
    return Array.from(Object.entries(e)).map(([n, r]) => {
      const o = t.getAttribute(n);
      r == null ? t.removeAttribute(n) : r != o && t.setAttribute(n, o == "" ? r ?? o : o ?? r);
    });
}, Ur = (t, e = {}) => Array.from(Object.entries(e)).map(([n, r]) => {
  r == null ? t.removeAttribute(n) : t.setAttribute(n, r ?? t.getAttribute(n));
}), Xn = /* @__PURE__ */ new Map(), Yr = (t, e = 1e3, ...n) => {
  const r = {
    running: !0,
    cancel: () => {
      r.running = !1;
    }
  };
  return tn(async () => {
    if (!(!t || typeof t != "function")) {
      for (; r.running; )
        await Promise.allSettled([Promise.try(t, ...n), new Promise((o) => setTimeout(o, e))]).catch?.(console.warn.bind(console)), await Promise.any([new Promise((o) => tn(o, e)), new Promise((o) => setTimeout(o, e))]);
      r.cancel = () => {
      };
    }
  }, e), r?.cancel;
};
typeof requestAnimationFrame < "u" && requestAnimationFrame(async () => {
  for (; ; )
    Xn.forEach((t) => t?.()), await new Promise((t) => requestAnimationFrame(t));
});
var Ut = /* @__PURE__ */ Symbol("@border-box-width"), Yt = /* @__PURE__ */ Symbol("@border-box-height"), Xt = /* @__PURE__ */ Symbol("@content-box-width"), Gt = /* @__PURE__ */ Symbol("@content-box-height"), en = /* @__PURE__ */ new WeakMap(), nn = /* @__PURE__ */ new WeakMap(), Xr = (t, e = () => {
}) => {
  if (t instanceof HTMLElement && !nn.has(t)) {
    t[Xt] = t.clientWidth, t[Gt] = t.clientHeight;
    const n = new ResizeObserver((r) => {
      for (const o of r) if (o.contentBoxSize) {
        const c = o.contentBoxSize[0];
        c && (t[Xt] = Math.min(c.inlineSize, t.clientWidth), t[Gt] = Math.min(c.blockSize, t.clientHeight), e?.(t));
      }
    });
    nn.set(t, n), n.observe(t?.element ?? t, { box: "content-box" });
  }
}, Gr = (t, e = () => {
}) => {
  if (t instanceof HTMLElement && !en.has(t)) {
    t[Ut] = t.offsetWidth, t[Yt] = t.offsetHeight;
    const n = new ResizeObserver((r) => {
      for (const o of r) if (o.borderBoxSize) {
        const c = o.borderBoxSize[0];
        c && (t[Ut] = Math.min(c.inlineSize, t.offsetWidth), t[Yt] = Math.min(c.blockSize, t.offsetHeight), e?.(t));
      }
    });
    en.set(t, n), n.observe(t?.element ?? t, { box: "border-box" });
  }
}, Jr = (t, ...e) => URL.createObjectURL(new Blob(e, { type: t })), Qr = (t, e = "text/html") => {
  const n = new DOMParser().parseFromString(t, e);
  return n.querySelector("template") ?? n.querySelector("*");
}, to = (t, e, n) => {
  e != null && t.checked != e && (t?.type == "checkbox" || t?.type == "radio" && !t?.checked ? (t?.click?.(), n?.preventDefault?.()) : (t.checked = !!e, t?.dispatchEvent?.(new Event("change", {
    bubbles: !0,
    cancelable: !0
  }))));
}, eo = (t) => t != null && t instanceof HTMLElement && !(t instanceof DocumentFragment || t instanceof HTMLBodyElement) ? t : null, no = (t, e) => t == null || e == null ? -1 : Array.from(t?.childNodes ?? [])?.indexOf?.(e) ?? -1, $t = "(-?[_a-zA-Z]+[_a-zA-Z0-9-]*)", ro = "^(?:" + $t + ")|^#" + $t + "|^\\." + $t + "|^\\[" + $t + `(?:([*$|~^]?=)(["'])((?:(?=(\\\\?))\\8.)*?)\\6)?\\]`, oo = (t) => {
  if (t == ":fragment:") return document.createDocumentFragment();
  const e = document.createElement.bind(document);
  for (var n = e("div"), r, o = ""; t && (r = t.match(`^(?:(-?[_a-zA-Z]+[_a-zA-Z0-9-]*))|^#(-?[_a-zA-Z]+[_a-zA-Z0-9-]*)|^\\.(-?[_a-zA-Z]+[_a-zA-Z0-9-]*)|^\\[(-?[_a-zA-Z]+[_a-zA-Z0-9-]*)(?:([*$|~^]?=)(["'])((?:(?=(\\\\?))\\8.)*?)\\6)?\\]`)); )
    r[1] && (n = e(r[1])), r[2] && (n.id = r[2]), r[3] && (o += " " + r[3]), r[4] && n.setAttribute(r[4], r[7] || ""), t = t.slice(r[0].length);
  return o && (n.className = o.slice(1)), n;
}, io = (t) => t != null && (t instanceof Node || t instanceof Text || t instanceof Element || t instanceof Comment || t instanceof HTMLElement || t instanceof DocumentFragment) ? t : null, so = (t, e) => {
  const n = typeof e == "string" ? e.trim() : "";
  if (!n || !t) return t ?? null;
  try {
    return t.querySelector(n) ?? (t.matches(n) ? t : null);
  } catch {
    return null;
  }
}, fe = (t, e) => {
  for (; t; ) {
    if (!(t?.element ?? t)) return !1;
    if ((t?.element ?? t) === (e?.element ?? e)) return !0;
    t = t.parentElement ?? (t.parentNode == t?.getRootNode?.({ composed: !0 }) ? t?.getRootNode?.({ composed: !0 })?.host : t?.parentNode);
  }
}, pn = {};
function S(t, e, n, r = pn) {
  t?.addEventListener?.(e, n, r);
  const o = typeof t == "object" || typeof t == "function" && !t?.deref ? new WeakRef(t) : t;
  return () => o?.deref?.()?.removeEventListener?.(e, n, r);
}
function rn(t, e, n, r = pn) {
  t?.removeEventListener?.(e, n, r);
}
var ao = (t, e) => (t = t instanceof WeakRef ? t.deref() : t, [...Object.entries(e)].map?.(([n, r]) => Array.isArray(r) ? S(t, n, ...r) : S(t, n, r))), co = (t, e) => {
  if (e) {
    let n = e;
    return e instanceof Map ? n = [...e.entries()] : n = [...Object.entries(e)], n.map(([r, o]) => ((Vn(o) ? [...o] : o) ?? [])?.map?.((c) => S(t, r, c)));
  }
}, uo = (t, e) => (t = t instanceof WeakRef ? t.deref() : t, [...Object.entries(e)].map?.(([n, r]) => Array.isArray(r) ? rn(t, n, ...r) : rn(t, n, r))), lo = (t) => {
  if (!t) return null;
  if (t?.composedPath && typeof t.composedPath == "function") {
    const n = t.composedPath();
    for (const r of n) if (r instanceof HTMLElement || r instanceof Element) return r;
  }
  const e = t?.target;
  return e instanceof HTMLElement || e instanceof Element ? e : null;
}, fo = (t, e, n) => {
  if (e == null || !(e instanceof Node) && e?.element == null) return !1;
  if (t == e || (t?.element ?? t) == (e?.element ?? e)) return !0;
  if (n?.composedPath && typeof n.composedPath == "function") {
    const r = n.composedPath(), o = t?.element ?? t, c = e?.element ?? e;
    if (r.includes(o) && r.includes(c)) {
      const l = r.indexOf(o), u = r.indexOf(c);
      if (u >= 0 && l >= 0 && u < l) return !0;
    }
  }
  return !!(t?.contains?.(e?.element ?? e) || t?.getRootNode({ composed: !0 })?.host == (e?.element ?? e));
}, Ee = (t, e, n) => {
  const r = typeof e == "string" ? e.trim() : "";
  if (!r) return t ?? null;
  if (n?.composedPath && typeof n.composedPath == "function") {
    const u = n.composedPath();
    for (const f of u) if (f instanceof HTMLElement || f instanceof Element) try {
      if (f.matches?.(r)) return f;
    } catch {
    }
  }
  let o = null, c = null, l = null;
  try {
    o = t?.matches?.(r) ? t : null;
    const u = (t?.getRootNode({ composed: !0 }) ?? t?.parentElement?.getRootNode({ composed: !0 }))?.host;
    c = u?.matches?.(r) ? u : null, l = t?.closest?.(r) ?? o?.closest?.(r) ?? c?.closest?.(r) ?? null;
  } catch {
  }
  return o ?? l ?? c;
}, ho = (t, e) => !!Ee(t, e), po = (t, e, n = "parent") => {
  if (!t || t.checkVisibility && !t.checkVisibility({
    checkOpacity: !0,
    checkVisibilityCSS: !0
  }) || !t.checkVisibility && t.offsetParent === null && t.style.position !== "fixed") return !1;
  let r = document.activeElement;
  for (; r && r.shadowRoot && r.shadowRoot.activeElement; ) r = r.shadowRoot.activeElement;
  const o = r === t || fe(r, t), c = t.matches(":hover");
  if (!o && !c && !e) return !1;
  if (e) {
    if (typeof e == "string") {
      if (n === "parent") return !!Ee(t, e);
      {
        const l = o ? r : t.querySelector(":hover") || t, u = !!Ee(l, e);
        return t?.querySelector?.(e) != null || t?.matches?.(e) || u;
      }
    } else if (e instanceof HTMLElement)
      return n === "parent" ? fe(t, e) || !1 : fe(e, t) || !1;
  }
  return !0;
}, mo = () => "currentCSSZoom" in document.documentElement ? document.documentElement.currentCSSZoom || 1 : parseFloat(document.documentElement.style.getPropertyValue("--scaling") || "1") || 1, Gn = /* @__PURE__ */ Symbol.for("dom.ts@zoomValues"), Jn = globalThis[Gn] ??= /* @__PURE__ */ new WeakMap(), Qn = (t = document.documentElement) => Jn.getOrInsertComputed(t, () => {
  const e = (t?.matches?.(".ui-orientbox") ? t : null) || t?.closest?.(".ui-orientbox") || document.body;
  if (e?.zoom) return e?.zoom || 1;
  if (t?.currentCSSZoom) return t?.currentCSSZoom || 1;
}), go = (t = 1) => (document.documentElement.style.setProperty("--scaling", t), document.documentElement.dispatchEvent(new CustomEvent("scaling", {
  detail: { zoom: t },
  bubbles: !0,
  cancelable: !0
})), t), yo = (t = document.documentElement) => (t?.currentCSSZoom != null ? 1 : Qn(t)) || 1, Se = (t = document.documentElement) => (t?.currentCSSZoom == null ? 1 : t?.currentCSSZoom) || 1, ht = (t = document.documentElement) => {
  const e = (t?.matches?.('[orient], [data-mixin="ui-orientbox"]') ? t : null) || t?.closest?.('[orient], [data-mixin="ui-orientbox"]') || t;
  if (e?.hasAttribute?.("orient")) return parseInt(e?.getAttribute?.("orient") || "0") || 0;
  if (e?.orient != null && Number.isFinite(Number(e.orient))) return Number(e.orient) || 0;
  try {
    const n = e?.style?.getPropertyValue?.("--orient") || (typeof getComputedStyle == "function" && e ? getComputedStyle(e).getPropertyValue("--orient") : "") || "", r = parseInt(String(n).trim(), 10);
    if (Number.isFinite(r)) return r;
  } catch {
  }
  return 0;
}, bo = (t, e = null) => {
  const n = Se(t) || 1, r = t?.getBoundingClientRect?.(), o = {
    left: r?.left / n,
    right: r?.right / n,
    top: r?.top / n,
    bottom: r?.bottom / n,
    width: r?.width / n,
    height: r?.height / n
  }, c = e ?? (ht(t) || 0), l = typeof window < "u" ? window.visualViewport : null, u = [((l?.width ?? document.documentElement?.clientWidth ?? window.innerWidth) || 1) / n, ((l?.height ?? document.documentElement?.clientHeight ?? window.innerHeight) || 1) / n], [f, v] = Je([o.left, o.top], u, c), [p, b] = Je([o.right, o.bottom], u, c), [g, m] = c == 0 || c == 3 ? [f, p] : [p, f], [y, x] = c == 0 || c == 1 ? [v, b] : [b, v], [C, O] = c % 2 ? [o.height, o.width] : [o.width, o.height];
  return {
    left: g,
    top: y,
    right: m,
    bottom: x,
    width: C,
    height: O
  };
}, vo = (t, e = null) => (e ?? ht(t)) % 2 ? t[Yt] ?? t?.clientHeight : t[Ut] ?? t?.clientWidth, wo = (t, e = null) => (e ?? ht(t)) % 2 ? t[Ut] ?? t?.clientWidth : t[Yt] ?? t?.clientHeight, xo = (t, e = null) => (e ?? ht(t)) % 2 ? t[Gt] ?? t?.clientHeight : t[Xt] ?? t?.clientWidth, Eo = (t, e = null) => (e ?? ht(t)) % 2 ? t[Xt] ?? t?.clientWidth : t[Gt] ?? t?.clientHeight, mn = (t, e = 100) => typeof globalThis.requestIdleCallback == "function" ? globalThis.requestIdleCallback(t, { timeout: e }) : setTimeout(() => t({
  didTimeout: !1,
  timeRemaining: () => 0
}), 0), U = 80, We = 0, on = !1, sn = !1, an = !1, A = null, cn = !1, he = !1, pt = () => {
  try {
    if (typeof document < "u" && document.documentElement.dataset.cwspNativeShell === "capacitor") return !0;
    const t = globalThis.Capacitor;
    return typeof t?.isNativePlatform == "function" && !!t.isNativePlatform();
  } catch {
    return !1;
  }
}, gn = () => {
  try {
    return globalThis.Capacitor?.Plugins?.CwsBridge ?? null;
  } catch {
    return null;
  }
}, tr = (t) => {
  if (!t) return null;
  const e = Number(t.windowWidthCss) || 0, n = Number(t.windowHeightCss) || 0, r = Number(t.displayWidthCss) || e, o = Number(t.displayHeightCss) || n, c = e || r, l = n || o;
  if (c <= 0 || l <= 0) return null;
  const u = Number(t.density) || 0;
  return {
    windowWidthCss: c,
    windowHeightCss: l,
    displayWidthCss: r || c,
    displayHeightCss: o || l,
    density: u,
    densityDpi: Number(t.densityDpi) || 0,
    xdpi: Number(t.xdpi) || 0,
    ydpi: Number(t.ydpi) || 0,
    ppi: Number(t.ppi) || 0,
    scaledDensity: Number(t.scaledDensity) || u,
    fontScale: Number(t.fontScale) || (u > 0 ? (Number(t.scaledDensity) || u) / u : 1)
  };
}, yn = (t) => {
  const e = tr(t);
  if (!e) return;
  const n = A, r = !!(n && n.windowWidthCss === e.windowWidthCss && n.windowHeightCss === e.windowHeightCss && n.displayWidthCss === e.displayWidthCss && n.displayHeightCss === e.displayHeightCss && n.density === e.density && n.densityDpi === e.densityDpi && n.ppi === e.ppi && n.fontScale === e.fontScale);
  A = e, r || oe();
}, bn = () => {
  if (!pt()) return;
  const t = gn();
  t && (typeof t.getDisplayMetrics == "function" ? t.getDisplayMetrics() : t.getShellInfo?.())?.then((e) => yn(e)).catch(() => {
  });
}, bt = () => {
  !pt() || he || (he = !0, mn(() => {
    he = !1, Jt(), bn();
  }, 80));
}, Jt = () => {
  if (!(cn || typeof globalThis > "u") && pt() && gn()) {
    cn = !0;
    try {
      const t = globalThis.window?.__CWS_SHELL_INFO__;
      t && yn(t);
    } catch {
    }
    bn();
  }
}, vn = () => {
  try {
    return globalThis.navigator?.virtualKeyboard ?? null;
  } catch {
    return null;
  }
}, Ft = "interactive-widget=overlays-content", qt = "viewport-fit=cover", er = () => {
  if (typeof document > "u") return;
  const t = document.head || document.documentElement;
  if (!t) return;
  let e = document.querySelector('meta[name="viewport"]');
  if (!e) {
    e = document.createElement("meta"), e.setAttribute("name", "viewport"), e.content = `width=device-width, initial-scale=1.0, ${qt}, ${Ft}`;
    try {
      t.moveBefore(e, t.firstChild);
    } catch {
      t.insertBefore(e, t.firstChild);
    }
    return;
  }
  let n = String(e.content || "").trim();
  /interactive-widget\s*=\s*overlays-content/i.test(n) || (/interactive-widget\s*=/i.test(n) ? n = n.replace(/interactive-widget\s*=\s*[a-z-]+/i, Ft) : n = n ? `${n.replace(/,\s*$/, "")}, ${Ft}` : Ft), /viewport-fit\s*=\s*cover/i.test(n) || (/viewport-fit\s*=/i.test(n) ? n = n.replace(/viewport-fit\s*=\s*[a-z-]+/i, qt) : n = n ? `${n.replace(/,\s*$/, "")}, ${qt}` : qt), n !== String(e.content || "").trim() && (e.content = n);
}, Mt = () => {
  er();
  const t = vn();
  if (t)
    try {
      t.overlaysContent !== !0 && (t.overlaysContent = !0);
    } catch {
    }
}, tt = () => {
  let t = typeof document < "u" ? document.activeElement : null;
  for (; t instanceof HTMLElement && t.shadowRoot?.activeElement; ) t = t.shadowRoot.activeElement;
  return t;
}, P = (t) => {
  if (!t || !(t instanceof HTMLElement)) return !1;
  if (t.localName === "cw-raw-editor" || t.isContentEditable) return !0;
  const e = t.tagName;
  if (e === "TEXTAREA" || e === "SELECT") return !0;
  if (e !== "INPUT") return !1;
  const n = String(t.type || "text").toLowerCase();
  return ![
    "button",
    "checkbox",
    "radio",
    "file",
    "submit",
    "reset",
    "image",
    "range",
    "color",
    "hidden"
  ].includes(n);
}, kt = () => {
  try {
    const t = document.getSelection();
    return !!(t && t.rangeCount && t.isCollapsed);
  } catch {
    return !0;
  }
}, un = "", D = 0, V = 0, Zt = 0, wn = () => {
  try {
    const t = typeof screen < "u" ? String(screen.orientation?.type || "") : "";
    return t.startsWith("landscape") ? !0 : t.startsWith("portrait") ? !1 : !!(typeof matchMedia < "u" && matchMedia("(orientation: landscape)")?.matches);
  } catch {
    return !1;
  }
}, xn = () => {
  let t = 0, e = 0;
  if (A)
    t = A.windowWidthCss || A.displayWidthCss, e = A.windowHeightCss || A.displayHeightCss;
  else if (typeof screen < "u") {
    const o = Number(screen.width) || 0, c = Number(screen.height) || 0, l = Number(screen.availWidth) || 0, u = Number(screen.availHeight) || 0;
    t = Math.max(t, o, l), e = Math.max(e, c, u);
  }
  if (!t && !e) return {
    width: 0,
    height: 0
  };
  const n = wn(), r = t > 0 && e > 0 && t > e;
  return n && t > 0 && e > 0 && t < e ? {
    width: e,
    height: t
  } : !n && r ? {
    width: e,
    height: t
  } : {
    width: t || e,
    height: e || t
  };
}, nr = (t, e) => {
  const n = xn(), r = typeof window < "u" && Number(window.innerWidth) || 0, o = typeof window < "u" && Number(window.innerHeight) || 0, c = typeof document < "u" ? document.documentElement : null, l = Number(c?.clientWidth) || 0, u = Number(c?.clientHeight) || 0, f = Math.max(n.width, r, l), v = Math.max(n.height, o, u);
  return {
    width: f > 0 ? Math.min(t, f) : t,
    height: v > 0 ? Math.min(e, v) : e
  };
}, ln = (t, e, n = 0, r = 0) => {
  const o = Math.max(0, Number(t) || 0), c = Math.max(0, Number(e) || 0), l = Number(n) || 0, u = Number(r) || 0;
  return {
    left: l,
    top: u,
    right: l + o,
    bottom: u + c,
    width: o,
    height: c
  };
}, So = () => {
  if (typeof window > "u") return ln(0, 0);
  const t = typeof document < "u" ? document.documentElement : null;
  return ln(Number(t?.clientWidth) || Number(window.innerWidth) || 0, Number(t?.clientHeight) || Number(window.innerHeight) || 0);
}, re = () => {
  if (typeof window > "u") return {
    width: 0,
    height: 0,
    keyboard: 0
  };
  const t = window.visualViewport, e = Number(window.innerWidth) || 0, n = Number(window.innerHeight) || 0, r = Number(t?.width) || 0, o = Number(t?.height) || 0, c = Number(t?.offsetTop) || 0, l = Number(vn()?.boundingBox?.height) || 0, u = n > 0 && o > 0 ? n - o - c : 0, f = We, v = pt();
  let p = f >= U ? f : !v && l >= U ? l : !v && u >= U ? u : 0;
  const b = Math.max(e, r), g = Math.max(n, o + c, p > 0 ? o + p : 0), m = wn() ? "l" : "p";
  m !== un && (un = m, D = 0, V = 0);
  const y = D <= 0 || Math.abs(D - b) < 32, x = P(tt()) || P(document.activeElement);
  let C = !1;
  try {
    C = typeof matchMedia == "function" && matchMedia("(pointer: coarse)").matches;
  } catch {
    C = !1;
  }
  const O = !v && y && (x || C) && V > 0 && V - g >= U;
  if (p < U && O) {
    const $ = Math.max(0, V - g, V - (o + c));
    $ >= U && (p = $);
  }
  const q = !kt();
  q && Zt >= U ? p = Zt : p >= U ? Zt = p : !P(tt()) && !P(document.activeElement) && (Zt = 0), p > 0 || P(tt()) || P(document.activeElement) || O || q ? (D = Math.max(b, D), V = Math.max(g, V)) : (D = b, V = g);
  const B = nr(D || b, V || g);
  D = B.width, V = B.height;
  const J = B.height > 0 ? Math.min(p, B.height) : p;
  return {
    width: B.width,
    height: B.height,
    keyboard: J
  };
}, Pe = (t) => {
  const e = t.tagName;
  if (e === "HTML" || e === "BODY" || e === "CW-RAW-EDITOR" || e === "CW-VIEW-VIEWER" || e === "CW-MARKDOWN-VIEW-FRAME" || e === "CW-MARKDOWN-TOOLBAR-FRAME") return !0;
  const n = t.classList;
  return n.contains("app-shell") || n.contains("app-shell__viewport") || n.contains("app-shell__nav") || n.contains("env-shell-root") || n.contains("env-shell-workspace") || n.contains("env-shell-chrome") || n.contains("env-ui-window") || n.contains("env-ui-window__body") || n.contains("wf-frame") || n.contains("ui-window") || n.contains("view-viewer") || n.contains("view-viewer__toolbar") || n.contains("view-viewer__chrome") || n.contains("view-viewer__content") || n.contains("cw-view-viewer-shell") || n.contains("cw-markdown-view-frame") || n.contains("cw-view-viewer__slot-raw");
}, Oe = (t) => {
  if (!t) return null;
  if (t.parentElement) return t.parentElement;
  const e = t.getRootNode();
  return e instanceof ShadowRoot ? e.host : null;
}, rr = (t) => {
  if (Pe(t)) return !1;
  const e = getComputedStyle(t), n = e.overflowY || e.overflowBlock;
  return n !== "auto" && n !== "scroll" ? !1 : t.scrollHeight > t.clientHeight + 1;
}, At = (t) => {
  let e = t;
  for (; e; ) {
    if (e instanceof HTMLElement && e.classList.contains("cw-raw-editor__scroll")) return e;
    if (e instanceof HTMLElement && e.localName === "cw-raw-editor") {
      const r = e.shadowRoot?.querySelector(".cw-raw-editor__scroll");
      if (r instanceof HTMLElement) return r;
    }
    const n = e.getRootNode();
    if (n instanceof ShadowRoot) {
      const r = n.querySelector(".cw-raw-editor__scroll");
      if (r instanceof HTMLElement) return r;
    }
    e = Oe(e);
  }
  return null;
}, Ce = (t) => {
  const e = At(t);
  if (e) return e;
  let n = t;
  for (; n; ) {
    if (n instanceof HTMLElement && rr(n)) return n;
    n = Oe(n);
  }
  return null;
}, or = () => {
  try {
    const e = document.getSelection();
    if (e?.rangeCount) {
      const n = e.getRangeAt(0), r = n.getClientRects(), o = r.length ? r[r.length - 1] : n.getBoundingClientRect();
      if (o && (o.height || o.width || o.top || o.bottom)) return o;
    }
  } catch {
  }
  const t = document.activeElement;
  return t instanceof HTMLElement ? t.getBoundingClientRect() : null;
}, ir = () => {
  const t = tt();
  if (!P(t) && !P(document.activeElement) || !kt()) return;
  const e = re().keyboard, n = window.visualViewport, r = (Number(n?.height) || Number(window.innerHeight) || 0) - Math.max(8, e ? 12 : 0);
  if (r <= 0) return;
  const o = or();
  if (!o) return;
  const c = o.bottom - r;
  if (c <= 1) return;
  const l = Ce(t) || Ce(document.activeElement);
  l && (l.scrollTop += c);
}, sr = () => {
  const t = window.visualViewport;
  if (!t) return;
  const e = Number(t.offsetTop) || 0, n = Number(t.offsetLeft) || 0;
  if (!(!e && !n))
    try {
      t.scrollTo({
        left: 0,
        top: 0,
        behavior: "instant"
      });
    } catch {
      try {
        t.scrollTo?.(0, 0);
      } catch {
      }
    }
}, pe = !1, me = (t) => {
  const e = Ce(t);
  let n = t;
  for (; n; )
    n instanceof HTMLElement && n !== e && Pe(n) && (n.scrollTop || n.scrollLeft) && (n.scrollTop = 0, n.scrollLeft = 0), n = Oe(n);
}, ct = () => {
  if (typeof window > "u" || pe) return;
  const t = tt(), e = pt(), n = !!(At(t) || At(document.activeElement)), r = re().keyboard > 0 || P(t) || P(document.activeElement);
  if (!(!r && !e)) {
    pe = !0;
    try {
      sr(), (window.scrollX || window.scrollY) && window.scrollTo(0, 0);
      const o = document.documentElement, c = document.body;
      (o.scrollTop || o.scrollLeft) && o.scrollTo(0, 0), c && (c.scrollTop || c.scrollLeft) && c.scrollTo(0, 0), (n || r || !kt()) && (me(t), me(document.activeElement)), e && document.querySelectorAll("cw-raw-editor").forEach((l) => {
        l instanceof HTMLElement && !l.hidden && me(l);
      });
    } finally {
      pe = !1;
    }
  }
}, dn = !1, ar = () => {
  if (dn || typeof Element > "u") return;
  dn = !0;
  const t = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function(e) {
    const n = tt();
    if ((At(this) || At(n) || P(n) && !kt()) && (pt() || !kt())) {
      Qt({ caret: !0 });
      return;
    }
    if (!(this instanceof HTMLElement && Pe(this)))
      return t.call(this, e);
  };
}, Qt = (t) => {
  ct(), t?.caret && requestAnimationFrame(() => {
    ct(), ir();
  });
}, Co = () => typeof window > "u" ? 0 : re().keyboard, En = () => {
  Mt();
  const t = typeof window < "u" ? window.visualViewport : null, e = re(), n = {
    "--vv-width": `${t?.width ?? (typeof window < "u" ? window.innerWidth : 0)}px`,
    "--vv-height": `${t?.height ?? (typeof window < "u" ? window.innerHeight : 0)}px`,
    "--vv-offset-left": `${t?.offsetLeft ?? 0}px`,
    "--vv-offset-top": `${t?.offsetTop ?? 0}px`,
    "--vv-scale": String(t?.scale ?? 1),
    "--lv-width": `${e.width}px`,
    "--lv-height": `${e.height}px`,
    "--keyboard-overlay-height": `${e.keyboard}px`,
    "--virtual-keyboard-height": `${e.keyboard}px`
  };
  if (typeof document < "u" && document.documentElement.removeAttribute("data-vk-open"), typeof screen < "u") {
    const r = xn(), o = typeof window < "u" && Number(window.innerWidth) || 0, c = typeof window < "u" && Number(window.innerHeight) || 0, l = Math.max(o, e.width), u = Math.max(c, e.height), f = !A && l > 0 && r.width > l + 64, v = !A && u > 0 && r.height > u + 64, p = f ? l : Math.max(r.width, l), b = v ? u : Math.max(r.height, u), g = p > 0 ? `${p}px` : "100lvi", m = b > 0 ? `${b}px` : "100lvb", y = A?.density || Number(devicePixelRatio) || 1, x = A ? {
      "--native-density": String(A.density || y),
      "--native-dpi": String(A.densityDpi || 0),
      "--native-ppi": String(A.ppi || 0),
      "--native-xdpi": String(A.xdpi || 0),
      "--native-ydpi": String(A.ydpi || 0),
      "--native-font-scale": String(A.fontScale || 1)
    } : {};
    return {
      "--screen-width": g,
      "--screen-height": m,
      "--avail-width": g,
      "--avail-height": m,
      "--view-height": `${e.height}px`,
      "--pixel-ratio": String(y),
      ...x,
      ...n
    };
  }
  return {
    "--screen-width": "100lvi",
    "--screen-height": "100lvb",
    "--avail-width": "100lvi",
    "--avail-height": "100lvb",
    "--view-height": `${e.height}px`,
    "--pixel-ratio": "1",
    ...n
  };
}, Ne = En(), No = [[":root, :host, :scope", Ne]], cr = {
  "portrait-primary": 0,
  "landscape-primary": 1,
  "portrait-secondary": 2,
  "landscape-secondary": 3
}, oe = (t) => {
  const e = document.documentElement;
  Object.assign(Ne, En()), Object.entries(Ne).forEach(([n, r]) => {
    const o = e?.style?.getPropertyValue(n);
    (!o || o != r) && e?.style?.setProperty?.(n, r || "", "");
  }), document.documentElement.style.setProperty("--orientation-secondary", screen?.orientation?.type?.endsWith?.("secondary") ? "1" : "0");
}, ur = () => {
  let t = screen?.orientation?.type || "portrait-primary";
  return globalThis.matchMedia("((display-mode: fullscreen) or (display-mode: standalone) or (display-mode: window-controls-overlay))").matches || (matchMedia("(orientation: portrait)").matches ? t = t.replace("landscape", "portrait") : matchMedia("(orientation: landscape)").matches && (t = t.replace("portrait", "landscape"))), t;
}, vt = { passive: !0 }, Me = (t) => {
  const e = Number(t) || 0;
  e > 0 && (We = e), oe(), Qt({ caret: !0 });
}, te = () => {
  We = 0, oe();
}, lr = () => {
  if (sn || typeof window > "u") return;
  sn = !0;
  const t = (e) => {
    const n = e, r = n.detail, o = typeof r == "string" ? (() => {
      try {
        return JSON.parse(r)?.keyboardHeight;
      } catch {
        return 0;
      }
    })() : r?.keyboardHeight;
    Me(n.keyboardHeight ?? o);
  };
  window.addEventListener("keyboardWillShow", t), window.addEventListener("keyboardDidShow", t), window.addEventListener("keyboardWillHide", te), window.addEventListener("keyboardDidHide", te);
}, ke = () => {
  if (lr(), on || typeof globalThis > "u") return;
  const t = globalThis.Capacitor, e = t?.Plugins?.Keyboard;
  if (e?.addListener && !(typeof t.isNativePlatform == "function" && !t.isNativePlatform())) {
    on = !0;
    try {
      e.setScroll?.({ isDisabled: !0 });
    } catch {
    }
    try {
      e.setResizeMode?.({ mode: "none" });
    } catch {
    }
    e.addListener("keyboardWillShow", (n) => Me(n?.keyboardHeight)), e.addListener("keyboardDidShow", (n) => Me(n?.keyboardHeight)), e.addListener("keyboardWillHide", te), e.addListener("keyboardDidHide", te);
  }
}, Mo = () => {
  an || typeof window > "u" || (an = !0, ke(), Jt(), Sn(() => {
  }));
}, Sn = (t) => {
  let e = !1;
  const n = () => {
    e || (requestAnimationFrame(() => {
      oe(), t(), e = !1;
    }), e = !0);
  }, r = [];
  return ke(), Jt(), ar(), r.push(S(navigator?.virtualKeyboard, "geometrychange", n, vt)), r.push(S(document, "selectionchange", () => {
    ct();
  }, vt)), r.push(S(window?.visualViewport, "scroll", () => {
    ct(), n();
  }, vt)), r.push(S(window, "scroll", () => {
    ct();
  }, {
    capture: !0,
    passive: !0
  })), r.push(S(document, "scroll", () => {
    ct();
  }, {
    capture: !0,
    passive: !0
  })), r.push(S(window?.visualViewport, "resize", () => {
    Qt({ caret: !0 }), n();
  }, vt)), r.push(S(screen?.orientation, "change", () => {
    bt(), n();
  })), r.push(S(window, "resize", () => {
    bt(), n();
  })), r.push(S(document?.documentElement, "fullscreenchange", () => {
    bt(), n();
  })), r.push(S(document, "DOMContentLoaded", n)), r.push(S(matchMedia("(orientation: portrait)"), "change", () => {
    bt(), n();
  })), r.push(S(matchMedia("(orientation: landscape)"), "change", () => {
    bt(), n();
  })), r.push(S(document, "focusin", () => {
    ke(), Jt(), Mt(), (P(tt()) || P(document.activeElement)) && (D = Math.max(D, Number(window.innerWidth) || 0, Number(window.visualViewport?.width) || 0), V = Math.max(V, Number(window.innerHeight) || 0, Number(window.visualViewport?.height) || 0)), Qt({ caret: !0 }), n();
  }, {
    capture: !0,
    passive: !0
  })), r.push(S(document, "focusout", n, vt)), Mt(), n(), mn(() => n(), 100), () => r.forEach((o) => o());
}, ko = (t) => {
  if (!t?.classList?.contains?.("native-portrait-optimized"))
    return t?.classList?.add?.("native-portrait-optimized"), Sn(() => {
      const e = cr?.[ur()] ?? 0;
      t.orient = e, t.setAttribute?.("orient", String(e)), t.style?.setProperty?.("--orient", String(e));
    });
};
typeof document < "u" && (Mt(), document.readyState === "loading" && document.addEventListener("DOMContentLoaded", () => Mt(), { once: !0 }));
var ut = new OffscreenCanvas(1, 1).getContext("2d"), Cn = (t, e) => {
  const n = getComputedStyle(t, "");
  if (e && n) {
    const r = n.getPropertyValue("font-weight") || "normal", o = n.getPropertyValue("font-size") || "16px", c = n.getPropertyValue("font-family") || "Times New Roman", l = n.getPropertyValue("font-stretch") || "normal";
    try {
      e.fontStretch = l.includes("%") ? "normal" : l;
    } catch {
    }
    try {
      e.letterSpacing = n.getPropertyValue("letter-spacing") || "normal";
    } catch {
    }
    try {
      e.fontKerning = n.getPropertyValue("font-kerning") || "auto";
    } catch {
    }
    try {
      e.fontVariantCaps = n.getPropertyValue("font-variant-caps") || "normal";
    } catch {
    }
    try {
      e.font = `${r} ${o} ${c}`;
    } catch {
    }
  }
}, dr = (t, e) => {
  if (ut) {
    Cn(e, ut);
    try {
      return ut.measureText(t);
    } catch {
    }
  }
  return { width: null };
}, Ao = (t) => {
  const e = t.value.slice(0, t.selectionEnd || 0);
  return dr(e, t);
}, fr = (t, e) => {
  const n = t?.value || "";
  if (ut) {
    Cn(t, ut);
    let r = 0;
    for (let o = 0; o < n.length; o++) {
      if (r = ut.measureText(n.slice(0, o))?.width, r == null) return n.length;
      if (r != null && r >= e[0]) return Math.max(o - 1, 0);
    }
  }
  return n.length;
}, To = (t, e) => {
  const n = t.getBoundingClientRect(), r = [e[0] - n.left / Se(), e[1] - n.top / Se()];
  return fr(t, r);
}, hr = (t, e) => {
  const n = parseInt(t.getAttribute("data-grid-columns") || "", 10), r = parseInt(t.getAttribute("data-grid-rows") || "", 10), o = Dn(e ?? [4, 8]);
  return [Number.isFinite(n) && n > 0 ? n : o[0], Number.isFinite(r) && r > 0 ? r : o[1]];
}, Ro = (t, e, n, r = "floor") => {
  if (!t) return [0, 0];
  const o = t.getBoundingClientRect?.();
  if (!o) return [0, 0];
  const c = hr(t, n?.layout), l = ht(t), u = globalThis.getComputedStyle?.(t), f = parseFloat(u?.paddingLeft) || 0, v = parseFloat(u?.paddingTop) || 0, p = parseFloat(u?.paddingRight) || 0, b = parseFloat(u?.paddingBottom) || 0, g = Math.max(1, (o.width || t.clientWidth || 1) - f - p), m = Math.max(1, (o.height || t.clientHeight || 1) - v - b), y = [(e?.[0] || 0) - o.left - f, (e?.[1] || 0) - o.top - v];
  return In(y, [g, m], c, l, {
    mode: r,
    redirect: {
      item: n?.item,
      list: n?.list,
      items: n?.items
    }
  });
}, Lo = (t) => _n(t, $n), Wo = (t) => Fn(t, Bn), Po = (t = 100, e = 0.05, n = 8) => {
  const r = [];
  for (let u = 0; u < t; u++) r.push(u / t);
  const o = (u) => `calc(${u}rad * pi * 2)`, c = (u) => `calc(calc(cos(calc(var(--clip-freq, 8) * ${o(u)})) * 0.5 + 0.5) * var(--clip-amplitude, 0))`, l = (u) => [`calc(calc(0.5 + calc(cos(${o(u)}) * calc(0.5 - ${c(u)}))) * var(--icon-size, 100%))`, `calc(calc(0.5 + calc(sin(${o(u)}) * calc(0.5 - ${c(u)}))) * var(--icon-size, 100%))`];
  return {
    "--clip-amplitude": e,
    "--clip-freq": n,
    "--clip-path": `polygon(${r.map((u) => l(u).join(" ")).join(", ")})`
  };
}, pr = /* @__PURE__ */ Symbol.for("dom.ts@onBorderObserve"), wt = globalThis[pr] ??= /* @__PURE__ */ new WeakMap(), mr = /* @__PURE__ */ Symbol.for("dom.ts@onContentObserve"), xt = globalThis[mr] ??= /* @__PURE__ */ new WeakMap(), Vt = (t) => (typeof t?.current == "object" && (t = t?.element ?? t?.current ?? (typeof t?.self == "object" ? t?.self : null) ?? t), t), ie = (t, e = "*") => typeof t != "string" ? e : t.trim() || e, St = (t, e) => {
  if (!t || typeof t.querySelectorAll != "function") return [];
  const n = ie(e, "");
  if (!n) return [];
  try {
    return Array.from(t.querySelectorAll(n) || []);
  } catch {
    return [];
  }
}, Ae = (t, e) => {
  if (!t || typeof t.matches != "function") return !1;
  const n = ie(e, "");
  if (!n) return !1;
  try {
    return !!t.matches(n);
  } catch {
    return !1;
  }
}, Oo = (t, e) => {
  if (!xt.has(t = Vt(t))) {
    const n = [], r = new ResizeObserver((o) => {
      for (const c of o) if (c.contentBoxSize) {
        const l = c.contentBoxSize[0];
        l && n.forEach((u) => u?.(l, r));
      }
    });
    e?.({
      inlineSize: t.clientWidth,
      blockSize: t.clientHeight
    }, r), xt.set(t, n), (t?.element ?? t) instanceof Node && r.observe(t?.element ?? t, { box: "content-box" });
  }
  return xt.get(t)?.push?.(e), { disconnect: () => xt.get(t)?.splice?.(xt.get(t)?.indexOf(e) || -1, 1) };
}, Ho = (t, e) => {
  if (!wt.has(t = Vt(t))) {
    const n = [], r = new ResizeObserver((o) => {
      for (const c of o) if (c.borderBoxSize) {
        const l = c.borderBoxSize[0];
        l && n.forEach((u) => u?.(l, r));
      }
    });
    e?.({
      inlineSize: t.offsetWidth,
      blockSize: t.offsetHeight
    }, r), wt.set(t, n), (t?.element ?? t) instanceof Node && r.observe(t?.element ?? t, { box: "border-box" });
  }
  return wt.get(t)?.push?.(e), { disconnect: () => wt.get(t)?.splice?.(wt.get(t)?.indexOf(e) || -1, 1) };
}, Vo = (t, e, n) => {
  if (typeof t?.selector == "string") return Nn(t, t?.selector, e, n);
  const r = new Set((e.split(",") || [e]).map((c) => c.trim())), o = new MutationObserver((c, l) => {
    for (const u of c) u.attributeName && r.has(u.attributeName) && n(u, l);
  });
  return (t?.element ?? t) instanceof Node && o.observe(t = Vt(t), {
    attributes: !0,
    attributeOldValue: !0,
    attributeFilter: [...r]
  }), r.forEach((c) => n({
    target: t,
    type: "attributes",
    attributeName: c,
    oldValue: t?.getAttribute?.(c)
  }, o)), o;
}, Nn = (t, e, n, r) => {
  const o = ie(e), c = new Set([...n.split(",") || [n]].map((u) => u.trim())), l = new MutationObserver((u, f) => {
    for (const v of u) if (v.type == "childList") {
      const p = Array.from(v.addedNodes) || [], b = Array.from(v.removedNodes) || [];
      p.push(...Array.from(v.addedNodes || []).flatMap((g) => St(g, o))), b.push(...Array.from(v.removedNodes || []).flatMap((g) => St(g, o))), [...new Set(p)].filter((g) => Ae(g, o))?.map?.((g) => {
        c.forEach((m) => {
          (g?.parentNode ?? g?.host ?? g?.getRootNode?.()) && r({
            target: g,
            type: "attributes",
            attributeName: m,
            oldValue: g?.getAttribute?.(m)
          }, f);
        });
      });
    } else Ae(v.target, o) && v.attributeName && c.has(v.attributeName) && r(v, f);
  });
  return l.observe(t = Vt(t), {
    attributeOldValue: !0,
    attributes: !0,
    attributeFilter: [...c],
    childList: !0,
    subtree: !0,
    characterData: !0
  }), St(t, o).map((u) => c.forEach((f) => r({
    target: u,
    type: "attributes",
    attributeName: f,
    oldValue: u?.getAttribute?.(f)
  }, l))), l;
}, gr = (t, e = "*", n = (r, o) => {
}) => {
  const r = ie(e), o = (m) => {
    const y = Array.from(m || []) || [];
    return y.push(...Array.from(m || []).flatMap((x) => St(x, r))), [...Array.from(new Set(y).values())].filter((x) => Ae(x, r));
  };
  let c = null;
  const l = (m) => {
    const y = c?.deref?.(), x = o(m.addedNodes), C = o(m.removedNodes);
    (x.length > 0 || C.length > 0) && n?.({
      type: m.type,
      target: m.target,
      attributeName: m.attributeName,
      attributeNamespace: m.attributeNamespace,
      nextSibling: m.nextSibling,
      oldValue: m.oldValue,
      previousSibling: m.previousSibling,
      addedNodes: x,
      removedNodes: C
    }, y);
  }, u = (m) => {
    l({
      addedNodes: [m?.target].filter((y) => !!y),
      removedNodes: [m?.relatedTarget].filter((y) => !!y),
      type: "childList",
      target: m?.currentTarget
    });
  }, f = (m) => {
    l({
      addedNodes: [m?.relatedTarget].filter((y) => !!y),
      removedNodes: [m?.target].filter((y) => !!y),
      type: "childList",
      target: m?.currentTarget
    });
  }, v = (m) => {
    l({
      addedNodes: [m?.target].filter((y) => !!y),
      removedNodes: [m?.relatedTarget || document?.activeElement].filter((y) => !!y),
      type: "childList",
      target: m?.currentTarget
    });
  }, p = {
    passive: !0,
    capture: !1
  };
  if (r?.includes?.(":hover") && r?.includes?.(":active"))
    return t.addEventListener("pointerover", u, p), t.addEventListener("pointerout", f, p), t.addEventListener("pointerdown", u, p), t.addEventListener("pointerup", f, p), t.addEventListener("pointercancel", f, p), { disconnect: () => {
      t.removeEventListener("pointerover", u, p), t.removeEventListener("pointerout", f, p), t.removeEventListener("pointerdown", u, p), t.removeEventListener("pointerup", f, p), t.removeEventListener("pointercancel", f, p);
    } };
  if (r?.includes?.(":hover"))
    return t.addEventListener("pointerover", u, p), t.addEventListener("pointerout", f, p), { disconnect: () => {
      t.removeEventListener("pointerover", u, p), t.removeEventListener("pointerout", f, p);
    } };
  if (r?.includes?.(":active"))
    return t.addEventListener("pointerdown", u, p), t.addEventListener("pointerup", f, p), t.addEventListener("pointercancel", f, p), { disconnect: () => {
      t.removeEventListener("pointerdown", u, p), t.removeEventListener("pointerup", f, p), t.removeEventListener("pointercancel", f, p);
    } };
  if (r?.includes?.(":focus") && r?.includes?.(":focus-within") && r?.includes?.(":focus-visible"))
    return t.addEventListener("focusin", u, p), t.addEventListener("focusout", f, p), t.addEventListener("click", v, p), { disconnect: () => {
      t.removeEventListener("focusin", u, p), t.removeEventListener("focusout", f, p), t.removeEventListener("click", v, p);
    } };
  const b = new MutationObserver((m, y) => {
    for (const x of m) x.type == "childList" && l(x);
  });
  c = new WeakRef(b), (t?.element ?? t) instanceof Node && b.observe(t = Vt(t), {
    childList: !0,
    subtree: !0
  });
  const g = St(t, r);
  return g.length > 0 && n?.({
    addedNodes: g,
    removedNodes: []
  }, b), b;
}, Mn = /* @__PURE__ */ new WeakMap(), yr = (t, e, n) => (new WeakRef(t), e.has(n) || e.add(n), t), zo = (t, e) => {
  if (t) {
    if (e) {
      const n = Mn.getOrInsert(t, /* @__PURE__ */ new Set());
      [...e?.values?.() || []].map((r) => yr(t, n, r));
    }
    return t;
  }
}, br = /* @__PURE__ */ Symbol.for("dom.ts@namedStoreMaps"), Tt = globalThis[br] ??= /* @__PURE__ */ new Map(), vr = (t, e) => {
  const n = [...t.entries() || []];
  return new Map(n?.map?.(([r, o]) => [r, o?.get?.(e)])?.filter?.(([r, o]) => !!o) || []);
}, wr = (t) => (typeof t == "object" || typeof t == "function") && t != null, xr = (t, e, n) => {
  if (!wr(t) && t != null) return t;
  let r = Tt.get(e);
  return r || (r = /* @__PURE__ */ new WeakMap(), Tt.set(e, r)), !r.has(t) && t != null && r.set(t, n), t;
}, jo = (t, e) => {
  if (!(!t || !e)) {
    for (const [n, r] of e.entries()) xr(t, n, r);
    return t;
  }
}, L = globalThis;
function G(t, e) {
  const n = Symbol.for(t);
  return L[n] ??= e();
}
function He() {
  return typeof document < "u" && typeof Element < "u" && typeof Attr < "u" && typeof MutationObserver < "u";
}
function kn() {
  if (!He()) throw new Error("Custom Attributes require a browser DOM.");
}
function ee(t) {
  const e = L.reportError;
  typeof e == "function" ? e.call(globalThis, t) : console.warn(t);
}
function dt(t) {
  try {
    return t();
  } catch (e) {
    ee(e);
    return;
  }
}
function Y(t, e) {
  return new DOMException(t, e);
}
function An(t) {
  return /^[a-z][^A-Z\t\n\f\r \0/=>]*$/.test(t) && t.includes("-") && !/^(aria-|data-|xml|xlink)/.test(t) && t !== "accept-charset" && t !== "http-equiv";
}
function se(t) {
  if (!An(t)) throw Y(`Invalid custom attribute name: ${t}`, "SyntaxError");
}
function I(t) {
  return t.nodeType === 1;
}
function at(t) {
  return t.namespaceURI === "http://www.w3.org/1999/xhtml";
}
function ge(t) {
  return t.nodeType === 11 && "host" in t;
}
var Rt = G("dom.ts@boundMixinSet", () => /* @__PURE__ */ new WeakMap()), Te = G("dom.ts@mixinElements", () => /* @__PURE__ */ new WeakMap()), ft = G("dom.ts@mixinRegistry", () => /* @__PURE__ */ new Map()), X = G("dom.ts@mixinNamespace", () => /* @__PURE__ */ new WeakMap()), E = G("dom.ts@mixins2.engine", () => ({
  bindings: /* @__PURE__ */ new WeakMap(),
  roots: /* @__PURE__ */ new Set(),
  watches: /* @__PURE__ */ new Map(),
  pending: /* @__PURE__ */ new Set(),
  queued: !1,
  dataSource: /* @__PURE__ */ Symbol("data-mixin"),
  manualSource: /* @__PURE__ */ Symbol("manual"),
  closedShadows: /* @__PURE__ */ new WeakMap(),
  processing: !1
})), F = E.roots;
function Ct(t) {
  return t.shadowRoot ?? E.closedShadows.get(t) ?? null;
}
function* _(t) {
  const e = [t];
  for (; e.length; ) {
    const n = e.pop();
    I(n) && (yield n);
    for (let r = n.lastChild; r; r = r.previousSibling) e.push(r);
    if (I(n)) {
      const r = Ct(n);
      r && e.push(r);
    }
  }
}
function* ye(t) {
  const e = [t];
  for (; e.length; ) {
    const n = e.pop();
    I(n) && (yield n);
    for (let r = n.lastChild; r; r = r.previousSibling) e.push(r);
  }
}
function Er(t) {
  const e = /* @__PURE__ */ new Set();
  for (const n of t?.sources ?? []) typeof n == "object" && n.nodeType === 2 && e.add(n);
  return e;
}
function Tn(t, e, n) {
  const r = e ? E.bindings.get(t)?.get(e) : void 0, o = Er(r);
  return n ??= o.values().next().value ?? r?.lastAttribute, {
    storeSet: vr(Tt, t),
    mixinSet: Rt.get(t),
    behaviorSet: Mn.get(t),
    attribute: n,
    attributes: o,
    value: n?.value,
    signal: r?.controller?.signal
  };
}
function Sr(t, e) {
  let n = E.bindings.get(t);
  n || E.bindings.set(t, n = /* @__PURE__ */ new Map());
  let r = n.get(e);
  return r || n.set(e, r = {
    sources: /* @__PURE__ */ new Set(),
    connected: !1,
    document: t.ownerDocument,
    reconciling: !1,
    dirty: !1
  }), r;
}
function et(t, e, n, r, ...o) {
  const c = e[n];
  if (typeof c == "function")
    return dt(() => Reflect.apply(c, e, [
      new WeakRef(t),
      e,
      Tn(t, e, r),
      ...o
    ]));
}
function Lt(t, e, n) {
  if (n.reconciling) {
    n.dirty = !0;
    return;
  }
  n.reconciling = !0;
  try {
    for (let r = 0; r < 32; r++) {
      n.dirty = !1;
      const o = n.document;
      n.document = t.ownerDocument, o !== n.document && et(t, e, "adoptedCallback", void 0, o, n.document);
      const c = n.sources.size > 0 && t.isConnected;
      if (c !== n.connected) {
        n.connected = c;
        let l = Rt.get(t);
        l || Rt.set(t, l = /* @__PURE__ */ new WeakSet());
        let u = Te.get(e);
        if (u || Te.set(e, u = /* @__PURE__ */ new WeakSet()), c) {
          l.add(e), u.add(t), n.controller = new AbortController();
          const f = et(t, e, "connect");
          typeof f == "function" && (n.cleanup = f);
        } else {
          l.delete(e), u.delete(t);
          const f = n.cleanup;
          n.cleanup = void 0, dt(() => n.controller?.abort()), f && dt(f), et(t, e, "disconnect"), n.controller = void 0;
        }
      }
      if (!n.dirty) break;
      r === 31 && (ee(/* @__PURE__ */ new Error("A mixin repeatedly changed its own binding during lifecycle delivery.")), mt(t));
    }
  } finally {
    n.reconciling = !1;
  }
  !n.sources.size && !n.connected && E.bindings.get(t)?.delete(e);
}
function Wt(t, e, n) {
  const r = Sr(t, e);
  r.sources.add(n), typeof n == "object" && n.nodeType === 2 && (r.lastAttribute = n), Lt(t, e, r);
}
function lt(t, e, n) {
  const r = E.bindings.get(t)?.get(e);
  r && (r.sources.delete(n), Lt(t, e, r));
}
function mt(t) {
  E.pending.add(t), E.queued || (E.queued = !0, queueMicrotask(() => {
    E.queued = !1, Re();
  }));
}
function Re() {
  if (!E.processing) {
    E.processing = !0;
    try {
      const t = [...E.pending];
      E.pending.clear();
      for (const e of t) dt(() => gt(e));
    } finally {
      E.processing = !1;
    }
  }
}
function Ve(t) {
  return new Set((t.getAttribute("data-mixin") ?? "").split(/\s+/).filter(Boolean));
}
function Rn(t, e) {
  const n = [...e].join(" ");
  n ? t.getAttribute("data-mixin") !== n && t.setAttribute("data-mixin", n) : t.hasAttribute("data-mixin") && t.removeAttribute("data-mixin");
}
function gt(t) {
  const e = /* @__PURE__ */ new Set();
  for (const n of Ve(t)) {
    const r = ft.get(n);
    r && e.add(r);
  }
  for (const [n, r] of [...E.bindings.get(t) ?? []]) r.sources.has(E.dataSource) && !e.has(n) && lt(t, n, E.dataSource);
  for (const n of e) Wt(t, n, E.dataSource);
  for (const [n, r] of [...E.bindings.get(t) ?? []]) Lt(t, n, r);
  return t;
}
function Cr(t, e) {
  return gt(t);
}
function Nr(t, e) {
  for (const n of t) e ? Cr(n, e) : gt(n);
}
function Do(t) {
  for (const e of F) Nr(_(e), t);
}
function Mr(t, e, n) {
  n && !Rt.has(t) && Rt.set(t, n);
  const r = X.get(e) ?? e.name;
  if (r) {
    const o = Ve(t);
    o.add(r), Rn(t, o);
  }
  return Wt(t, e, E.manualSource), gt(t), t;
}
function Io(t, e, n = !0) {
  if (n) {
    const r = X.get(e) ?? e.name;
    if (r) {
      const o = Ve(t);
      o.delete(r), Rn(t, o);
    }
  }
  return lt(t, e, E.manualSource), gt(t);
}
function _o(t, e) {
  if (!t) return t;
  const n = e instanceof Map ? e.values() : e ?? [];
  for (const r of n) Mr(t, r);
  return t;
}
function ae(t, e) {
  const n = t.trim();
  if (!n || /\s/.test(n)) throw new TypeError("Mixin name must be a non-empty token.");
  if (!e || typeof e != "object" && typeof e != "function") throw new TypeError("Mixin must be an object.");
  const r = ft.get(n);
  if (r && r !== e) {
    console.warn(`Mixin name already registered: ${n}`);
    return;
  }
  const o = X.get(e);
  if (o && o !== n) throw new Error(`Mixin already named: ${o}`);
  ft.set(n, e), X.set(e, n);
  for (const c of F) for (const l of _(c)) mt(l);
  return e;
}
function Bo(t) {
  const e = ft.get(t);
  if (!e) return !1;
  ft.delete(t), X.get(e) === t && X.delete(e);
  for (const n of F) for (const r of _(n)) mt(r);
  return !0;
}
var $o = G("dom.ts@mixins2.nameRegistryF", () => typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry(() => {
}));
function be(t, e) {
  typeof t == "function" && e.push(t);
}
function Nt(t) {
  for (const e of _(t)) {
    const n = Ct(e);
    n && !F.has(n) && ce(n), mt(e);
  }
}
function Ln(t) {
  for (const e of t)
    if (e.type === "attributes" && I(e.target) && mt(e.target), e.type === "childList") {
      for (const n of e.removedNodes) Nt(n);
      for (const n of e.addedNodes) Nt(n);
    }
}
function ce(t = typeof document < "u" ? document : null) {
  if (!t) return;
  if (kn(), F.has(t)) return t;
  F.add(t);
  const e = [], n = new MutationObserver(Ln);
  E.watches.set(t, {
    observer: n,
    disposers: e
  }), n.observe(t, {
    childList: !0,
    subtree: !0,
    attributes: !0
  }), be(Nn(t, "*", "data-mixin", (r) => {
    I(r.target) && mt(r.target);
  }), e), be(gr(t, "[data-mixin]", (r) => {
    for (const o of r.removedNodes) Nt(o);
    for (const o of r.addedNodes) Nt(o);
  }), e);
  try {
    be(qn(t), e);
  } catch (r) {
    console.warn(r);
  }
  return nt.runtime?.observeRoot(t), Nt(t), t;
}
function Fo(t) {
  const e = E.watches.get(t);
  if (e) {
    e.observer.disconnect();
    for (const n of e.disposers) dt(n);
    E.watches.delete(t);
  }
  return F.delete(t);
}
var ze = class {
  constructor(t = null) {
    t && ae(t, this);
  }
  connect(t, e, n) {
    return this;
  }
  disconnect(t, e, n) {
    return this;
  }
  storeForElement(t) {
    return Tt.get(this.name ?? "")?.get(t);
  }
  relatedForElement(t) {
    return Tn(t, this);
  }
  get elements() {
    return Te.get(this);
  }
  get storage() {
    return Tt.get(this.name ?? "");
  }
  get name() {
    return X.get(this);
  }
}, nt = G("dom.ts@mixins2.attributePolyfill", () => ({}));
function kr() {
  return typeof L.CustomAttributeRegistry == "function" && L.customAttributes != null && typeof L.customAttributes.define == "function";
}
function qo() {
  return !!nt.runtime && L.CustomAttributeRegistry === nt.runtime.Registry;
}
function zt() {
  if (kn(), kr()) return L.customAttributes;
  if (L.CustomAttributeRegistry != null || L.customAttributes != null) throw new Error("A partial Custom Attributes API is installed; refusing to overwrite it.");
  const t = Rr();
  nt.runtime = t;
  for (const e of F) t.observeRoot(e);
  return ce(document), t.registry;
}
function je() {
  return zt();
}
function Zo() {
  return zt(), new L.CustomAttributeRegistry();
}
function Ar() {
  return zt(), L.Attr;
}
function Tr(t, e = {}) {
  zt();
  const n = e.document ?? document;
  return n.createAttribute.call(n, t, { customAttributeRegistry: e.registry });
}
function Rr() {
  const t = L.Attr, e = Document.prototype, n = Element.prototype, r = e.createAttribute, o = e.createAttributeNS, c = e.createElement, l = e.createElementNS, u = e.importNode, f = n.attachShadow, v = Object.getOwnPropertyDescriptor(Element.prototype, "attributes"), p = v.get, b = /* @__PURE__ */ Symbol("already constructed"), g = [
    "connectedCallback",
    "disconnectedCallback",
    "connectedMoveCallback",
    "adoptedCallback",
    "attributeChangedCallback"
  ], m = /* @__PURE__ */ new WeakMap(), y = /* @__PURE__ */ new WeakMap(), x = /* @__PURE__ */ new WeakMap(), C = /* @__PURE__ */ new WeakMap(), O = /* @__PURE__ */ new WeakMap(), q = /* @__PURE__ */ new Map(), B = /* @__PURE__ */ new WeakMap(), J = /* @__PURE__ */ new WeakSet(), $ = /* @__PURE__ */ new WeakMap();
  let ue = !1, Q;
  function H(s) {
    const i = m.get(s);
    if (!i) throw new TypeError("Illegal invocation");
    return i;
  }
  function jt(s) {
    return s.nodeType === 9 ? s : s.ownerDocument;
  }
  function Z(s, i) {
    y.set(s, i), x.set(s, s.ownerDocument);
  }
  function Ie(s) {
    return s && !H(s).scoped ? s : null;
  }
  function _e(s) {
    return s.nodeType === 11 && !ge(s);
  }
  function M(s) {
    if (s.nodeType === 9) return y.get(s) ?? null;
    if (y.has(s)) {
      const a = y.get(s);
      if (x.get(s) === s.ownerDocument || a && H(a).scoped) return a;
      const d = s.parentNode, h = Ie(!I(s) || a || !d || _e(d) ? M(s.ownerDocument) : M(d));
      return Z(s, h), h;
    }
    let i = null;
    if (I(s)) {
      const a = s.parentNode;
      i = a && !_e(a) ? M(a) : s.ownerDocument === document ? Q : null;
    } else ge(s) && (i = s.ownerDocument === document ? Q : null);
    return i && Z(s, i), i;
  }
  function Be(s, i, a) {
    return s && i === null ? H(s).byName.get(a) : void 0;
  }
  function rt(s, i) {
    if (typeof s != "object" || s === null) return;
    const a = s.customAttributeRegistry;
    if (a === void 0 || i && a === null) return a;
    if (a === null || !m.has(a)) throw new TypeError(`customAttributeRegistry must be a registry${i ? " or null" : ""}`);
    return a;
  }
  function ot(s, i) {
    if (s && !H(s).scoped && M(i) !== s) throw Y("A global registry can only be used with its own document.", "NotSupportedError");
  }
  function z(s, i, a = []) {
    const d = C.get(s)?.definition;
    if (!d) return;
    const h = d.callbacks[i];
    if (!h && i === "connectedMoveCallback") {
      z(s, "disconnectedCallback"), z(s, "connectedCallback");
      return;
    }
    h && dt(() => Reflect.apply(h, s, a));
  }
  function le(s, i) {
    i.connected || (i.connected = !0, z(s, "connectedCallback"));
  }
  function $e(s, i) {
    i.connected && (i.connected = !1, z(s, "disconnectedCallback"));
  }
  function de(s, i, a) {
    const d = i.document;
    d !== a && (i.document = a, z(s, "adoptedCallback", [d, a]));
  }
  function Dt(s, i) {
    let a = O.get(s);
    if (a || O.set(s, a = /* @__PURE__ */ new Map()), a.set(i.localName, i), J.has(s.getRootNode()))
      $.get(s)?.disconnect(), $.delete(s);
    else if (!$.has(s)) {
      const d = new MutationObserver(_t);
      d.observe(s, {
        attributes: !0,
        attributeOldValue: !0
      }), $.set(s, d);
    }
  }
  function Pn(s, i) {
    const a = O.get(s);
    a?.get(i.localName) === i && a.delete(i.localName), a && !a.size && (O.delete(s), $.get(s)?.disconnect(), $.delete(s));
  }
  function Fe(s, i, a, d) {
    const h = i.constructor, w = q.get(h);
    i.stack.push(s), q.set(h, a);
    try {
      if (new h() !== s) throw new TypeError("Constructor returned a different attribute.");
      d?.();
    } finally {
      w ? q.set(h, w) : q.delete(h), i.stack.pop();
    }
  }
  function On(s, i, a) {
    const { ownerDocument: d, localName: h, namespaceURI: w, prefix: k } = s, N = {
      state: "custom",
      definition: i,
      connected: !1,
      document: d
    };
    C.set(s, N);
    try {
      Fe(s, i, a, () => {
        if (s.ownerElement !== null || s.ownerDocument !== d || s.localName !== h || s.namespaceURI !== w || s.prefix !== k || s.value !== "") throw Y("An attribute constructor must leave the Attr unattached and empty.", "NotSupportedError");
      });
    } catch (T) {
      N.state = "failed", N.definition = null, ee(T);
    }
  }
  function qe(s, i, a, d) {
    if (C.has(s) || !s.ownerElement) return;
    const h = {
      state: "precustomized",
      definition: i,
      connected: !1,
      document: s.ownerElement.ownerDocument
    };
    C.set(s, h);
    try {
      Fe(s, i, a);
    } catch (k) {
      h.state = "failed", h.definition = null, ee(k);
      return;
    }
    h.state = "custom";
    const w = s.ownerElement;
    w && (Dt(w, s), z(s, "attributeChangedCallback", [null, d]), s.ownerElement === w && w.isConnected && le(s, h));
  }
  function It(s, i = s.value) {
    const a = s.ownerElement;
    if (!a || !at(a) || C.has(s)) return;
    const d = M(a), h = Be(d, s.namespaceURI, s.localName);
    d && h && qe(s, h, d, i);
  }
  class Hn {
    history = /* @__PURE__ */ new Map();
    position = 0;
    constructor(i) {
      i.forEach((a, d) => {
        if (a.type !== "attributes" || a.attributeNamespace !== null || !a.attributeName || !I(a.target)) return;
        let h = this.history.get(a.target);
        h || this.history.set(a.target, h = /* @__PURE__ */ new Map());
        let w = h.get(a.attributeName);
        w || h.set(a.attributeName, w = []), w.push({
          index: d,
          oldValue: a.oldValue
        });
      });
    }
    later(i, a) {
      return (this.history.get(i)?.get(a) ?? []).filter((d) => d.index > this.position);
    }
    valueAfter(i, a) {
      const d = this.later(i, a);
      return d.length ? d[0].oldValue : i.getAttributeNS(null, a);
    }
    addedLater(i, a) {
      return this.later(i, a).some((d) => d.oldValue === null);
    }
    tree(i) {
      for (const a of _(i)) {
        const d = Ct(a);
        d && !J.has(d) && K(d), this.element(a);
      }
    }
    element(i) {
      if (at(i))
        for (const a of Array.from(p.call(i))) {
          const d = a.localName;
          if (a.namespaceURI !== null || this.addedLater(i, d)) continue;
          const h = C.get(a);
          if (!h) {
            i.isConnected && It(a, this.valueAfter(i, d) ?? a.value);
            continue;
          }
          h.state === "custom" && (O.get(i)?.get(d) !== a ? (Dt(i, a), de(a, h, i.ownerDocument), z(a, "attributeChangedCallback", [null, this.valueAfter(i, d) ?? a.value])) : (Dt(i, a), de(a, h, i.ownerDocument)), a.ownerElement === i && (i.isConnected ? le(a, h) : $e(a, h)));
        }
    }
    attribute(i, a, d) {
      if (!at(i)) return;
      const h = O.get(i)?.get(a), w = i.getAttributeNodeNS(null, a);
      if (h && h === w) {
        z(h, "attributeChangedCallback", [d, this.valueAfter(i, a)]);
        return;
      }
      if (h) {
        Pn(i, h);
        const T = C.get(h);
        z(h, "attributeChangedCallback", [d, null]), $e(h, T);
      }
      if (!w || this.addedLater(i, a)) return;
      const k = this.valueAfter(i, a), N = C.get(w);
      if (!N) {
        It(w, k ?? w.value);
        return;
      }
      N.state === "custom" && (Dt(i, w), de(w, N, i.ownerDocument), z(w, "attributeChangedCallback", [null, k]), w.ownerElement === i && i.isConnected && le(w, N));
    }
    run(i) {
      i.forEach((a, d) => {
        if (this.position = d, a.type === "childList") {
          for (const h of a.removedNodes) this.tree(h);
          for (const h of a.addedNodes) this.tree(h);
        } else a.type === "attributes" && a.attributeNamespace === null && a.attributeName && I(a.target) && this.attribute(a.target, a.attributeName, a.oldValue);
      });
    }
  }
  function _t(s) {
    new Hn(s).run(s);
  }
  const Ze = new MutationObserver(_t);
  function K(s) {
    J.has(s) || (J.add(s), Ze.observe(s, {
      childList: !0,
      subtree: !0,
      attributes: !0,
      attributeOldValue: !0
    }), (s.nodeType === 9 || s.nodeType === 11 || I(s)) && ce(s));
  }
  function Bt() {
    const s = Ze.takeRecords();
    s.length && _t(s);
  }
  class it {
    constructor() {
      m.set(this, {
        scoped: !ue,
        byName: /* @__PURE__ */ new Map(),
        byConstructor: /* @__PURE__ */ new Map(),
        running: !1,
        pending: /* @__PURE__ */ new Map(),
        documents: /* @__PURE__ */ new Set()
      });
    }
    define(i, a) {
      const d = H(this);
      if (typeof a != "function") throw new TypeError("constructor must be constructible");
      try {
        Reflect.construct(String, [], a);
      } catch {
        throw new TypeError("constructor must be constructible");
      }
      if (i = String(i), se(i), d.byName.has(i) || d.byConstructor.has(a)) throw Y("Name or constructor already registered.", "NotSupportedError");
      if (d.running) throw Y("Nested define() is not supported.", "NotSupportedError");
      d.running = !0;
      const h = {};
      try {
        const N = a.prototype;
        if (!N || typeof N != "object" && typeof N != "function") throw new TypeError("constructor.prototype must be an object");
        for (const T of g) {
          const W = N[T];
          if (W !== void 0 && typeof W != "function") throw new TypeError(`${T} must be a function`);
          W && (h[T] = W);
        }
      } finally {
        d.running = !1;
      }
      const w = {
        name: i,
        constructor: a,
        callbacks: h,
        stack: []
      };
      d.byName.set(i, w), d.byConstructor.set(a, w), Bt();
      for (const N of /* @__PURE__ */ new Set([document, ...d.documents])) for (const T of _(N)) {
        const W = Ct(T);
        W && K(W);
        const j = T.getAttributeNodeNS(null, i);
        j && at(T) && M(T) === this && qe(j, w, this, j.value);
      }
      const k = d.pending.get(i);
      k && (d.pending.delete(i), k.resolve(a));
    }
    get(i) {
      return H(this).byName.get(String(i))?.constructor;
    }
    getName(i) {
      if (typeof i != "function") throw new TypeError("constructor must be a function");
      return H(this).byConstructor.get(i)?.name ?? null;
    }
    whenDefined(i) {
      const a = H(this);
      if (i = String(i), !An(i)) return Promise.reject(Y(`Invalid custom attribute name: ${i}`, "SyntaxError"));
      const d = a.byName.get(i);
      if (d) return Promise.resolve(d.constructor);
      let h = a.pending.get(i);
      if (!h) {
        let w;
        const k = new Promise((N) => {
          w = N;
        });
        a.pending.set(i, h = {
          promise: k,
          resolve: w
        });
      }
      return h.promise;
    }
    upgrade(i) {
      if (H(this), !(i instanceof Node)) throw new TypeError("root must be a current-realm Node");
      Bt();
      for (const a of _(i))
        if (M(a) === this)
          for (const d of Array.from(p.call(a))) It(d);
    }
    initialize(i) {
      const a = H(this);
      if (!(i instanceof Node)) throw new TypeError("root must be a current-realm Node");
      Bt();
      const d = i.nodeType === 9;
      if (!a.scoped && (d || M(jt(i)) !== this)) throw Y("A global registry can only initialize its own document nodes.", "NotSupportedError");
      (d || ge(i)) && !M(i) && Z(i, this);
      const h = jt(i);
      a.scoped && a.documents.add(h), K(h), K(i);
      for (const w of ye(i))
        if (M(w) || Z(w, this), M(w) === this)
          for (const k of Array.from(p.call(w))) It(k);
    }
  }
  for (const s of [
    "define",
    "get",
    "getName",
    "whenDefined",
    "upgrade",
    "initialize"
  ]) Object.defineProperty(it.prototype, s, {
    ...Object.getOwnPropertyDescriptor(it.prototype, s),
    enumerable: !0
  });
  Object.defineProperty(it.prototype, Symbol.toStringTag, {
    value: "CustomAttributeRegistry",
    configurable: !0
  }), ue = !0, Q = new it(), ue = !1, y.set(document, Q);
  function yt() {
    const s = new.target;
    if (!s || s === yt) throw new TypeError("Illegal Attr constructor");
    const i = H(q.get(s) ?? Q).byConstructor.get(s);
    if (!i) throw new TypeError("Class is not a defined custom attribute.");
    const a = s.prototype ?? t.prototype, d = i.stack;
    if (!d.length) {
      const w = r.call(document, i.name);
      return Object.setPrototypeOf(w, a), C.set(w, {
        state: "custom",
        definition: i,
        connected: !1,
        document
      }), w;
    }
    const h = d[d.length - 1];
    if (h === b || typeof h == "symbol") throw new TypeError("Attr already constructed");
    return Object.setPrototypeOf(h, a), d[d.length - 1] = b, h;
  }
  Object.defineProperty(yt, "prototype", {
    value: t.prototype,
    writable: !1
  }), Object.setPrototypeOf(yt, Object.getPrototypeOf(t)), Object.defineProperty(t.prototype, "constructor", {
    value: yt,
    writable: !0,
    configurable: !0
  }), L.Attr = yt, L.CustomAttributeRegistry = it, Object.defineProperty(globalThis, "customAttributes", {
    get: () => Q,
    enumerable: !0,
    configurable: !0
  });
  for (const s of [
    Element.prototype,
    ShadowRoot.prototype,
    Document.prototype
  ]) Object.defineProperty(s, "customAttributeRegistry", {
    get() {
      return M(this);
    },
    enumerable: !0,
    configurable: !0
  });
  function Ke(s, i, a) {
    a === void 0 && (a = M(s));
    const d = Be(a, i.namespaceURI, i.localName);
    return a && d && On(i, d, a), i;
  }
  e.createAttribute = function(s, i = {}) {
    const a = rt(i, !0);
    return ot(a, this), Ke(this, r.call(this, s), a);
  }, e.createAttributeNS = function(s, i, a = {}) {
    const d = rt(a, !0);
    return ot(d, this), Ke(this, o.call(this, s, i), d);
  }, e.createElement = function(s, i) {
    const a = rt(i, !0);
    ot(a, this);
    const d = c.call(this, s, i);
    return Z(d, a === void 0 ? M(this) : a), d;
  }, e.createElementNS = function(s, i, a) {
    const d = rt(a, !0);
    ot(d, this);
    const h = l.call(this, s, i, a);
    return Z(h, d === void 0 ? M(this) : d), h;
  }, e.importNode = function(s, i = !1) {
    const a = rt(i, !1);
    ot(a, this);
    const d = typeof i == "boolean" ? i : !!i.deep, h = u.call(this, s, d), w = a ?? M(this), k = Ie(M(this)), N = [...ye(s)];
    return [...ye(h)].forEach((T, W) => {
      const j = N[W] && M(N[W]) || w;
      Z(T, j && !H(j).scoped ? k : j);
    }), h;
  }, n.attachShadow = function(s) {
    const i = rt(s, !0);
    ot(i, this.ownerDocument);
    const a = f.call(this, s);
    return Z(a, i === void 0 ? M(this.ownerDocument) : i), a.mode === "closed" && E.closedShadows.set(this, a), K(a), a;
  };
  for (const s of [
    Element.prototype,
    Document.prototype,
    DocumentFragment.prototype
  ]) {
    const i = s, a = i.moveBefore;
    typeof a == "function" && (i.moveBefore = function(d, h) {
      const w = d.isConnected, k = jt(d), N = a.call(this, d, h);
      if (w && d.isConnected && k === jt(d)) for (const T of _(d)) for (const W of Array.from(p.call(T))) {
        const j = C.get(W);
        j?.state === "custom" && j.connected && z(W, "connectedMoveCallback");
      }
      return N;
    });
  }
  function Ue(s, i) {
    if (C.get(i)?.definition && !at(s)) throw Y("Custom attributes are supported only on HTML elements.", "NotSupportedError");
  }
  function Ye(s, i, a) {
    a === i || O.has(s) || J.has(s.getRootNode()) || _t([{
      type: "attributes",
      target: s,
      attributeName: i.localName,
      attributeNamespace: i.namespaceURI,
      oldValue: a?.value ?? null
    }]);
  }
  Object.defineProperty(Element.prototype, "attributes", {
    ...v,
    get() {
      const s = p.call(this);
      return B.set(s, this), s;
    }
  });
  for (const s of ["setAttributeNode", "setAttributeNodeNS"]) {
    const i = n[s];
    n[s] = function(a) {
      Ue(this, a);
      const d = i.call(this, a);
      return Ye(this, a, d), d;
    };
  }
  const Xe = NamedNodeMap.prototype;
  for (const s of ["setNamedItem", "setNamedItemNS"]) {
    const i = Xe[s];
    Xe[s] = function(a) {
      const d = B.get(this);
      d && Ue(d, a);
      const h = i.call(this, a);
      return d && Ye(d, a, h), h;
    };
  }
  const Ge = {
    registry: Q,
    Registry: it,
    observeRoot: K,
    flush: Bt
  };
  nt.runtime = Ge, K(document);
  for (const s of _(document)) {
    const i = Ct(s);
    i && K(i);
  }
  return Ge;
}
var Pt = G("dom.ts@mixins2.bridges", () => ({
  byRegistry: /* @__PURE__ */ new WeakMap(),
  fromAttribute: /* @__PURE__ */ new WeakMap()
}));
function Lr(t, e, n = {}) {
  se(t);
  const r = n.registry ?? je();
  let o = Pt.byRegistry.get(r);
  o || Pt.byRegistry.set(r, o = /* @__PURE__ */ new Map());
  const c = o.get(t);
  if (c) {
    if (c.mixin !== e) throw new Error(`Attribute bridge conflict: ${t}`);
    return c.constructor;
  }
  if (r.get(t)) throw new Error(`Attribute already defined: ${t}`);
  const l = Ar(), u = /* @__PURE__ */ new WeakMap();
  function f(p) {
    const b = u.get(p)?.deref(), g = p.ownerElement;
    return g ? (b && b !== g && lt(b, e, p), u.set(p, new WeakRef(g)), g) : b;
  }
  class v extends l {
    connectedCallback() {
      const b = f(this);
      b && this.ownerElement === b && Wt(b, e, this);
    }
    disconnectedCallback() {
      const b = f(this);
      if (b)
        if (!this.ownerElement) lt(b, e, this);
        else {
          const g = E.bindings.get(b)?.get(e);
          g && Lt(b, e, g);
        }
    }
    attributeChangedCallback(b, g) {
      const m = f(this);
      m && (g !== null && this.ownerElement === m && Wt(m, e, this), et(m, e, "attributeChangedCallback", this, b, g), g === null && lt(m, e, this));
    }
    adoptedCallback(b, g) {
      const m = f(this), y = m && E.bindings.get(m)?.get(e);
      m && y && Lt(m, e, y);
    }
    connectedMoveCallback() {
      const b = f(this);
      b && et(b, e, "connectedMoveCallback", this);
    }
  }
  return r.define(t, v), o.set(t, {
    mixin: e,
    constructor: v
  }), v;
}
function Ko(t, e, n = {}) {
  const r = n.attributeName ?? t;
  se(r);
  const o = n.registry ?? je(), c = Pt.byRegistry.get(o)?.get(r);
  if (o.get(r) && (!c || c.mixin !== e)) throw new Error(`Attribute already defined: ${r}`);
  return ae(t, e), {
    mixin: e,
    attribute: Lr(r, e, { registry: o })
  };
}
function Uo(t, e, n = {}) {
  const r = n.attributeName ?? t;
  se(r);
  const o = n.registry ?? je();
  let c = Pt.fromAttribute.get(o);
  c || Pt.fromAttribute.set(o, c = /* @__PURE__ */ new Map());
  const l = c.get(r);
  if (l) {
    if (l.constructor !== e) throw new Error(`Attribute adapter conflict: ${r}`);
    if (X.get(l?.mixin) !== t) throw new Error("Adapter already has another mixin name.");
    return l?.mixin;
  }
  const u = o.get(r);
  if (u && u !== e) throw new Error(`Attribute already defined: ${r}`);
  const f = { connect(p) {
    const b = p.deref();
    if (!b || !at(b)) return;
    if (b.customAttributeRegistry !== o) throw new Error(`The element's registry does not own ${r}; initialize its scope first.`);
    if (o.upgrade(b), b.hasAttributeNS(null, r)) return;
    const g = Tr(r, {
      document: b.ownerDocument,
      registry: o
    });
    return g.value = typeof n.value == "function" ? n.value(b) : n.value ?? "", b.setAttributeNode(g), () => {
      b.getAttributeNodeNS(null, r) === g && b.removeAttributeNode(g);
    };
  } }, v = ft.get(t.trim());
  if (v && v !== f) throw new Error(`Mixin name already registered: ${t}`);
  if (!t.trim() || /\s/.test(t.trim())) throw new TypeError("Invalid mixin name.");
  return u || o.define(r, e), ae(t, f), c.set(r, {
    constructor: e,
    mixin: f
  }), f;
}
function Yo(t, ...e) {
  const n = [...new Set(e)];
  for (const c of n) if (!c || typeof c != "object" && typeof c != "function") throw new TypeError("mergeMixins expects mixin objects.");
  const r = /* @__PURE__ */ new WeakMap(), o = {
    connect(c) {
      const l = c.deref();
      if (!l) return;
      const u = {};
      r.set(l, u);
      for (const f of n) Wt(l, f, u);
      return () => {
        for (let f = n.length - 1; f >= 0; f--) lt(l, n[f], u);
        r.get(l) === u && r.delete(l);
      };
    },
    attributeChangedCallback(c, l, u, f, v) {
      const p = c.deref();
      if (p)
        for (const b of n) et(p, b, "attributeChangedCallback", u.attribute, f, v);
    },
    connectedMoveCallback(c, l, u) {
      const f = c.deref();
      if (f)
        for (const v of n) et(f, v, "connectedMoveCallback", u.attribute);
    }
  };
  return t && ae(t, o), o;
}
function Wr() {
  if (He()) {
    nt.runtime?.flush();
    for (const { observer: t } of E.watches.values()) Ln(t.takeRecords());
    Re();
    for (const t of F) for (const e of _(t)) gt(e);
    nt.runtime?.flush(), Re();
  }
}
async function Xo() {
  for (let t = 0; t < 4; t++)
    await Promise.resolve(), Wr();
}
He() && (zt(), ce(document));
var Go = (t, e, n) => {
  const r = n;
  Ht(n) && (n = n.value);
  const o = (n = Le(n)) != null && n !== !1;
  return Ot(r, () => {
    t instanceof HTMLInputElement ? t.hidden = !o : o ? t?.removeAttribute?.("data-hidden") : t?.setAttribute?.("data-hidden", "");
  }), t;
}, Jo = (t, e, n) => {
  if (!(e = typeof e == "string" ? hn(e) : e) || !t || [
    "style",
    "dataset",
    "attributeStyleMap",
    "styleMap",
    "computedStyleMap"
  ].indexOf(e || "") != -1) return t;
  const r = n;
  return Ht(n) && (n = n.value), t?.[e] === n || t?.[e] !== n && Ot(r, () => {
    n != null ? t[e] = n : delete t[e];
  }), t;
}, Qo = (t, e, n) => {
  const r = t?.dataset;
  if (!e || !t || !r) return t;
  const o = n;
  return Ht(n) && (n = n?.value), e = hn(e), r?.[e] === (n = Le(n)) || (n == null || n === !1 ? delete r[e] : Ot(o, () => {
    typeof n != "object" && typeof n != "function" ? r[e] = String(n) : delete r[e];
  })), t;
}, Pr = (t, e) => t.style.removeProperty(fn(e)), ti = (t, e, n) => {
  const r = t?.style;
  return !e || typeof e != "string" || !t || !r || Ot(n, () => {
    zn(n) || Ht(n) || jn(n) ? Et(t, e, n) : n == null && Pr(t, e);
  }), t;
}, ei = (t, e, n) => {
  if (!e || !t) return t;
  const r = n;
  return Ht(n) && (n = n.value), e = fn(e), t?.getAttribute?.(e) === (n = Le(n)) || Ot(r, () => {
    typeof n != "object" && typeof n != "function" && n != null && (typeof n != "boolean" || n == !0) ? t?.setAttribute?.(e, String(n)) : t?.removeAttribute?.(e);
  }), t;
};
function ve(t, e) {
  const n = Math.min(t.x, e.x), r = Math.min(t.y, e.y), o = Math.max(t.x, e.x), c = Math.max(t.y, e.y);
  return {
    left: n,
    top: r,
    right: o,
    bottom: c,
    width: o - n,
    height: c - r
  };
}
var Kt = {
  start: "junction-select:start",
  move: "junction-select:move",
  end: "junction-select:end",
  cancel: "junction-select:cancel"
}, we = {
  start: "junction-drag:start",
  move: "junction-drag:move",
  end: "junction-drag:end"
}, xe = {
  start: "junction-resize:start",
  move: "junction-resize:move",
  end: "junction-resize:end"
}, Or = /* @__PURE__ */ Symbol.for("dom.ts@mixinDisposers"), ne = globalThis[Or] ??= /* @__PURE__ */ new WeakMap(), R = (t, e, n) => {
  const r = ne.get(t) ?? /* @__PURE__ */ new Map(), o = r.get(e) ?? [];
  o.push(n), r.set(e, o), ne.set(t, r);
}, De = (t, e) => {
  const n = ne.get(t), r = n?.get(e);
  if (r) {
    for (const o of r) try {
      o();
    } catch {
    }
    n.delete(e), n.size === 0 && ne.delete(t);
  }
}, st = (t, e) => {
  const n = globalThis.getComputedStyle?.(t)?.getPropertyValue?.(e)?.trim?.() ?? "", r = parseFloat(n);
  return Number.isFinite(r) ? r : 0;
}, Wn = (t, e, n) => {
  const r = t.getAttribute(e)?.trim();
  if (!r) return n;
  const o = t.querySelector(r);
  return o instanceof HTMLElement ? o : n;
}, Hr = class extends ze {
  constructor() {
    super("ui-junction-select");
  }
  connect(t) {
    const e = t?.deref?.();
    if (!e) return this;
    const n = document.createElement("div");
    n.className = "ui-junction-select-overlay", n.setAttribute("data-junction-overlay", ""), n.style.cssText = "position:absolute;pointer-events:none;z-index:var(--z-max, 9999);box-sizing:border-box;border:1px dashed color-mix(in oklab, var(--color-primary, #5a7fff) 70%, transparent);background:color-mix(in oklab, var(--color-primary, #5a7fff) 14%, transparent);display:none;inset:auto;min-width:0;min-height:0;", globalThis.getComputedStyle?.(e)?.position === "static" && (e.style.position = "relative"), e.appendChild(n);
    let o = !1, c = {
      x: 0,
      y: 0
    }, l = {
      x: 0,
      y: 0
    };
    const u = (y) => {
      const x = e.getBoundingClientRect();
      return {
        x: y.clientX - x.left,
        y: y.clientY - x.top
      };
    }, f = () => {
      const y = ve(c, l);
      if (y.width < 1 && y.height < 1) {
        n.style.display = "none";
        return;
      }
      n.style.display = "block", n.style.left = `${y.left}px`, n.style.top = `${y.top}px`, n.style.width = `${y.width}px`, n.style.height = `${y.height}px`;
    }, v = (y) => {
      y.button === 0 && (y.target?.closest?.("[data-junction-ignore-select], [data-junction-drag-handle], [data-junction-resize-handle], button, a, input, textarea, select") || (y.target === e || e.contains(y.target)) && (o = !0, c = u(y), l = { ...c }, e.setPointerCapture(y.pointerId), e.dispatchEvent(new CustomEvent(Kt.start, {
        bubbles: !0,
        detail: {
          a: { ...c },
          b: { ...l },
          host: e
        }
      })), f()));
    }, p = (y) => {
      if (!o) return;
      l = u(y), f();
      const x = ve(c, l);
      e.dispatchEvent(new CustomEvent(Kt.move, {
        bubbles: !0,
        detail: {
          a: { ...c },
          b: { ...l },
          box: x,
          host: e
        }
      }));
    }, b = (y) => {
      if (!o) return;
      o = !1;
      try {
        e.releasePointerCapture(y.pointerId);
      } catch {
      }
      const x = ve(c, l);
      e.dispatchEvent(new CustomEvent(Kt.end, {
        bubbles: !0,
        detail: {
          a: { ...c },
          b: { ...l },
          box: x,
          host: e
        }
      }));
    }, g = (y) => {
      o && b(y);
    }, m = (y) => {
      if (o) {
        o = !1, n.style.display = "none";
        try {
          e.releasePointerCapture(y.pointerId);
        } catch {
        }
        e.dispatchEvent(new CustomEvent(Kt.cancel, {
          bubbles: !0,
          detail: { host: e }
        }));
      }
    };
    return R(e, "ui-junction-select", () => {
      n.remove();
    }), R(e, "ui-junction-select", S(e, "pointerdown", v)), R(e, "ui-junction-select", S(e, "pointermove", p)), R(e, "ui-junction-select", S(e, "pointerup", g)), R(e, "ui-junction-select", S(e, "pointercancel", m)), this;
  }
  disconnect(t) {
    const e = t?.deref?.();
    return e && De(e, "ui-junction-select"), this;
  }
}, Vr = class extends ze {
  constructor() {
    super("ui-junction-drag");
  }
  connect(t) {
    const e = t?.deref?.();
    if (!e) return this;
    Et(e, "--jx-drag-x", st(e, "--jx-drag-x")), Et(e, "--jx-drag-y", st(e, "--jx-drag-y"));
    const n = e.style.transform;
    (!e.style.transform || e.style.transform === "none") && (e.style.transform = "translate3d(calc(var(--jx-drag-x, 0) * 1px), calc(var(--jx-drag-y, 0) * 1px), 0)");
    const r = Wn(e, "data-junction-drag-handle", e);
    let o = !1, c = 0, l = 0, u = 0, f = 0;
    const v = (g) => {
      g.button === 0 && (g.target !== r && !r.contains(g.target) || (o = !0, c = g.clientX, l = g.clientY, u = st(e, "--jx-drag-x"), f = st(e, "--jx-drag-y"), r.setPointerCapture(g.pointerId), e.dispatchEvent(new CustomEvent(we.start, {
        bubbles: !0,
        detail: {
          host: e,
          clientX: g.clientX,
          clientY: g.clientY,
          baseX: u,
          baseY: f
        }
      }))));
    }, p = (g) => {
      if (!o) return;
      const m = g.clientX - c, y = g.clientY - l, x = u + m, C = f + y;
      Et(e, "--jx-drag-x", x), Et(e, "--jx-drag-y", C), e.dispatchEvent(new CustomEvent(we.move, {
        bubbles: !0,
        detail: {
          host: e,
          dx: m,
          dy: y,
          x,
          y: C
        }
      }));
    }, b = (g) => {
      if (o) {
        o = !1;
        try {
          r.releasePointerCapture(g.pointerId);
        } catch {
        }
        e.dispatchEvent(new CustomEvent(we.end, {
          bubbles: !0,
          detail: {
            host: e,
            x: st(e, "--jx-drag-x"),
            y: st(e, "--jx-drag-y")
          }
        }));
      }
    };
    return R(e, "ui-junction-drag", () => {
      e.style.transform = n;
    }), R(e, "ui-junction-drag", S(r, "pointerdown", v)), R(e, "ui-junction-drag", S(r, "pointermove", p)), R(e, "ui-junction-drag", S(r, "pointerup", b)), R(e, "ui-junction-drag", S(r, "pointercancel", b)), this;
  }
  disconnect(t) {
    const e = t?.deref?.();
    return e && De(e, "ui-junction-drag"), this;
  }
}, zr = class extends ze {
  constructor() {
    super("ui-junction-resize");
  }
  connect(t) {
    const e = t?.deref?.();
    if (!e) return this;
    const n = Wn(e, "data-junction-resize-handle", e);
    let r = !1, o = 0, c = 0, l = 0, u = 0;
    const f = Math.max(120, parseFloat(e.getAttribute("data-junction-resize-min-w") || "") || 120), v = Math.max(80, parseFloat(e.getAttribute("data-junction-resize-min-h") || "") || 80), p = (m) => {
      m.button === 0 && (m.target !== n && !n.contains(m.target) || (r = !0, o = m.clientX, c = m.clientY, l = e.offsetWidth, u = e.offsetHeight, n.setPointerCapture(m.pointerId), e.dispatchEvent(new CustomEvent(xe.start, {
        bubbles: !0,
        detail: {
          host: e,
          width: l,
          height: u
        }
      }))));
    }, b = (m) => {
      if (!r) return;
      const y = Math.max(f, l + (m.clientX - o)), x = Math.max(v, u + (m.clientY - c));
      e.style.width = `${y}px`, e.style.height = `${x}px`, e.dispatchEvent(new CustomEvent(xe.move, {
        bubbles: !0,
        detail: {
          host: e,
          width: y,
          height: x
        }
      }));
    }, g = (m) => {
      if (r) {
        r = !1;
        try {
          n.releasePointerCapture(m.pointerId);
        } catch {
        }
        e.dispatchEvent(new CustomEvent(xe.end, {
          bubbles: !0,
          detail: {
            host: e,
            width: e.offsetWidth,
            height: e.offsetHeight
          }
        }));
      }
    };
    return R(e, "ui-junction-resize", S(n, "pointerdown", p)), R(e, "ui-junction-resize", S(n, "pointermove", b)), R(e, "ui-junction-resize", S(n, "pointerup", g)), R(e, "ui-junction-resize", S(n, "pointercancel", g)), this;
  }
  disconnect(t) {
    const e = t?.deref?.();
    return e && De(e, "ui-junction-resize"), this;
  }
};
new Hr();
new Vr();
new zr();
export {
  ze as DOMMixin,
  Vr as JunctionDragMixin,
  zr as JunctionResizeMixin,
  Hr as JunctionSelectMixin,
  $t as MATCH,
  ho as MOC,
  Ee as MOCElement,
  qr as RAFBehavior,
  ro as REGEX,
  Zr as ROOT,
  Po as WavyShapedCircle,
  Ir as __exportProperties,
  Qe as __registeredCssProperties,
  S as addEvent,
  ao as addEvents,
  co as addEventsList,
  ce as addRoot,
  Wo as animateHide,
  Lo as animateShow,
  zt as apply,
  Ne as availSize,
  wo as bbh,
  vo as bbw,
  yr as bindBehavior,
  Mr as bindMixins,
  xr as bindStore,
  Yt as borderBoxHeight,
  Ut as borderBoxWidth,
  Mn as boundBehaviors,
  Rt as boundMixinSet,
  Eo as cbh,
  xo as cbw,
  go as changeZoom,
  No as classes,
  fr as computeCaretPosition,
  To as computeCaretPositionFromClient,
  fo as containsOrSelf,
  Gt as contentBoxHeight,
  Xt as contentBoxWidth,
  Tr as createCustomAttribute,
  Zo as createCustomAttributeRegistry,
  oo as createElementVanilla,
  ln as createFixedOverlayViewport,
  Uo as customAttributeToMixin,
  Pr as deleteStyleProperty,
  Br as detectMobile,
  Gr as doBorderObserve,
  Xr as doContentObserve,
  er as ensureViewportInteractiveWidgetOverlay,
  Mo as ensureViewportTracking,
  Mt as ensureVirtualKeyboardOverlay,
  ko as fixOrientToScreen,
  yo as fixedClientZoom,
  Wr as flushMixins,
  En as getAvailSize,
  bo as getBoundingOrientRect,
  ur as getCorrectOrientation,
  Ar as getCustomAttributeBase,
  je as getCustomAttributes,
  Tn as getElementRelated,
  lo as getEventTarget,
  Un as getOffsetParent,
  $r as getOffsetParentChain,
  vr as getStoresOfElement,
  mo as getZoom,
  ei as handleAttribute,
  Qo as handleDataset,
  Go as handleHidden,
  Jo as handleProperty,
  ti as handleStyleChange,
  fe as hasParent,
  Qr as html,
  so as includeSelf,
  no as indexOf,
  Cn as initTextStyle,
  io as isElement,
  po as isInFocus,
  _r as isMobile,
  Fr as isNearlyIdentity,
  qo as isPolyfilled,
  kr as isSupported,
  An as isValidCustomAttributeName,
  eo as isValidParent,
  Yn as makeRAFCycle,
  Ao as measureInputInFocus,
  dr as measureText,
  Yo as mergeMixins,
  ne as mixinDisposers,
  Te as mixinElements,
  X as mixinNamespace,
  ft as mixinRegistry,
  Lr as mixinToCustomAttribute,
  $o as nameRegistryF,
  Tt as namedStoreMaps,
  Vo as observeAttribute,
  Nn as observeAttributeBySelector,
  Ho as observeBorderBox,
  gr as observeBySelector,
  Oo as observeContentBox,
  en as onBorderObserve,
  nn as onContentObserve,
  ht as orientOf,
  cr as orientationNumberMap,
  pn as passiveOpts,
  So as readFixedOverlayViewport,
  hr as readLauncherLayoutFromElement,
  Co as readVirtualKeyboardHeightPx,
  zo as reflectBehaviors,
  _o as reflectMixins,
  jo as reflectStores,
  Ko as registerCrossMixin,
  ae as registerMixin,
  rn as removeEvent,
  uo as removeEvents,
  Fo as removeRoot,
  Ro as resolveGridCellFromClientPoint,
  F as roots,
  Ur as setAttributes,
  Kr as setAttributesIfNull,
  to as setChecked,
  Yr as setIdleInterval,
  Xo as settleMixins,
  Xn as throttleMap,
  Io as unbindMixins,
  Se as unfixedClientZoom,
  Bo as unregisterMixin,
  gt as updateAllMixins,
  Cr as updateMixinAttributes,
  Nr as updateMixinAttributesAll,
  Do as updateMixinAttributesAllInRoots,
  oe as updateVP,
  Jr as url,
  Sn as whenAnyScreenChanges,
  Qn as zoomOf,
  Jn as zoomValues
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiZG9tLmpzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQgeyAkYXZvaWRUcmlnZ2VyLCBjYW1lbFRvS2ViYWIsIGN2dF9jc190b19vcywgaGFzVmFsdWUsIGlzQXJyYXlPckl0ZXJhYmxlLCBpc1ZhbCwgaXNWYWx1ZVVuaXQsIGtlYmFiVG9DYW1lbCwgbm9ybWFsaXplR3JpZExheW91dCwgbm9ybWFsaXplUHJpbWl0aXZlLCByZXNvbHZlTG9jYWxQb2ludFRvR3JpZENlbGwgfSBmcm9tIFwiQGZlc3QtbGliL2NvcmVcIjtcbmltcG9ydCB7IGFwcGVhciwgZGVjb3JIaWRlLCBkZWNvclNob3csIGRpc2FwcGVhciwgb2JzZXJ2ZVN0eWxlVHJlZSwgc2V0U3R5bGVQcm9wZXJ0eSB9IGZyb20gXCJAZmVzdC1saWIvc3R5bGUtbGliXCI7XG5cbmV4cG9ydCAqIGZyb20gXCJAZmVzdC1saWIvc3R5bGUtbGliXCJcblxuLy8gc3JjL2FnYXRlL1Byb3BlcnRpZXMudHNcbnZhciBfX3JlZ2lzdGVyZWRDc3NQcm9wZXJ0aWVzU3ltYm9sID0gU3ltYm9sLmZvcihcImRvbS50c0BfX3JlZ2lzdGVyZWRDc3NQcm9wZXJ0aWVzXCIpO1xudmFyIF9fcmVnaXN0ZXJlZENzc1Byb3BlcnRpZXMgPSBnbG9iYWxUaGlzW19fcmVnaXN0ZXJlZENzc1Byb3BlcnRpZXNTeW1ib2xdID8/PSAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpO1xuW1xuXHR7XG5cdFx0bmFtZTogXCItLXNjcmVlbi13aWR0aFwiLFxuXHRcdHN5bnRheDogXCI8bGVuZ3RoLXBlcmNlbnRhZ2U+XCIsXG5cdFx0aW5oZXJpdHM6IHRydWUsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBweFwiXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIi0tc2NyZWVuLWhlaWdodFwiLFxuXHRcdHN5bnRheDogXCI8bGVuZ3RoLXBlcmNlbnRhZ2U+XCIsXG5cdFx0aW5oZXJpdHM6IHRydWUsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBweFwiXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIi0tdmlzdWFsLXdpZHRoXCIsXG5cdFx0c3ludGF4OiBcIjxsZW5ndGgtcGVyY2VudGFnZT5cIixcblx0XHRpbmhlcml0czogdHJ1ZSxcblx0XHRpbml0aWFsVmFsdWU6IFwiMHB4XCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS12aXN1YWwtaGVpZ2h0XCIsXG5cdFx0c3ludGF4OiBcIjxsZW5ndGgtcGVyY2VudGFnZT5cIixcblx0XHRpbmhlcml0czogdHJ1ZSxcblx0XHRpbml0aWFsVmFsdWU6IFwiMHB4XCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS1jbGlwLWFtcGxcIixcblx0XHRzeW50YXg6IFwiPG51bWJlcj5cIixcblx0XHRpbmhlcml0czogdHJ1ZSxcblx0XHRpbml0aWFsVmFsdWU6IFwiMFwiXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIi0tY2xpcC1mcmVxXCIsXG5cdFx0c3ludGF4OiBcIjxudW1iZXI+XCIsXG5cdFx0aW5oZXJpdHM6IHRydWUsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLWF2YWlsLXdpZHRoXCIsXG5cdFx0c3ludGF4OiBcIjxsZW5ndGgtcGVyY2VudGFnZT5cIixcblx0XHRpbmhlcml0czogdHJ1ZSxcblx0XHRpbml0aWFsVmFsdWU6IFwiMHB4XCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS1hdmFpbC1oZWlnaHRcIixcblx0XHRzeW50YXg6IFwiPGxlbmd0aC1wZXJjZW50YWdlPlwiLFxuXHRcdGluaGVyaXRzOiB0cnVlLFxuXHRcdGluaXRpYWxWYWx1ZTogXCIwcHhcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLXBpeGVsLXJhdGlvXCIsXG5cdFx0c3ludGF4OiBcIjxudW1iZXI+XCIsXG5cdFx0aW5oZXJpdHM6IHRydWUsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjFcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLXBlcmNlbnRcIixcblx0XHRzeW50YXg6IFwiPG51bWJlcj5cIixcblx0XHRpbmhlcml0czogdHJ1ZSxcblx0XHRpbml0aWFsVmFsdWU6IFwiMFwiXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIi0tcGVyY2VudC14XCIsXG5cdFx0c3ludGF4OiBcIjxudW1iZXI+XCIsXG5cdFx0aW5oZXJpdHM6IHRydWUsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLXBlcmNlbnQteVwiLFxuXHRcdHN5bnRheDogXCI8bnVtYmVyPlwiLFxuXHRcdGluaGVyaXRzOiB0cnVlLFxuXHRcdGluaXRpYWxWYWx1ZTogXCIwXCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS1zY3JvbGwtbGVmdFwiLFxuXHRcdHN5bnRheDogXCI8bnVtYmVyPlwiLFxuXHRcdGluaGVyaXRzOiB0cnVlLFxuXHRcdGluaXRpYWxWYWx1ZTogXCIwXCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS1zY3JvbGwtdG9wXCIsXG5cdFx0c3ludGF4OiBcIjxudW1iZXI+XCIsXG5cdFx0aW5oZXJpdHM6IHRydWUsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLWRyYWcteFwiLFxuXHRcdHN5bnRheDogXCI8bGVuZ3RoPlwiLFxuXHRcdGluaGVyaXRzOiBmYWxzZSxcblx0XHRpbml0aWFsVmFsdWU6IFwiMHB4XCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS1kcmFnLXlcIixcblx0XHRzeW50YXg6IFwiPGxlbmd0aD5cIixcblx0XHRpbmhlcml0czogZmFsc2UsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBweFwiXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIi0tZ3JpZC1yXCIsXG5cdFx0c3ludGF4OiBcIjxudW1iZXI+XCIsXG5cdFx0aW5oZXJpdHM6IGZhbHNlLFxuXHRcdGluaXRpYWxWYWx1ZTogXCIwXCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS1ncmlkLWNcIixcblx0XHRzeW50YXg6IFwiPG51bWJlcj5cIixcblx0XHRpbmhlcml0czogZmFsc2UsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLXJlc2l6ZS14XCIsXG5cdFx0c3ludGF4OiBcIjxsZW5ndGg+XCIsXG5cdFx0aW5oZXJpdHM6IGZhbHNlLFxuXHRcdGluaXRpYWxWYWx1ZTogXCIwcHhcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLXJlc2l6ZS15XCIsXG5cdFx0c3ludGF4OiBcIjxsZW5ndGg+XCIsXG5cdFx0aW5oZXJpdHM6IGZhbHNlLFxuXHRcdGluaXRpYWxWYWx1ZTogXCIwcHhcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLXNoaWZ0LXhcIixcblx0XHRzeW50YXg6IFwiPGxlbmd0aD5cIixcblx0XHRpbmhlcml0czogZmFsc2UsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBweFwiXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIi0tc2hpZnQteVwiLFxuXHRcdHN5bnRheDogXCI8bGVuZ3RoPlwiLFxuXHRcdGluaGVyaXRzOiBmYWxzZSxcblx0XHRpbml0aWFsVmFsdWU6IFwiMHB4XCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS1jcy1ncmlkLXJcIixcblx0XHRzeW50YXg6IFwiPG51bWJlcj5cIixcblx0XHRpbmhlcml0czogZmFsc2UsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLWNzLWdyaWQtY1wiLFxuXHRcdHN5bnRheDogXCI8bnVtYmVyPlwiLFxuXHRcdGluaGVyaXRzOiBmYWxzZSxcblx0XHRpbml0aWFsVmFsdWU6IFwiMFwiXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIi0tY3MtcC1ncmlkLXJcIixcblx0XHRzeW50YXg6IFwiPG51bWJlcj5cIixcblx0XHRpbmhlcml0czogZmFsc2UsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLWNzLXAtZ3JpZC1jXCIsXG5cdFx0c3ludGF4OiBcIjxudW1iZXI+XCIsXG5cdFx0aW5oZXJpdHM6IGZhbHNlLFxuXHRcdGluaXRpYWxWYWx1ZTogXCIwXCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS1vcy1ncmlkLXJcIixcblx0XHRzeW50YXg6IFwiPG51bWJlcj5cIixcblx0XHRpbmhlcml0czogZmFsc2UsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLW9zLWdyaWQtY1wiLFxuXHRcdHN5bnRheDogXCI8bnVtYmVyPlwiLFxuXHRcdGluaGVyaXRzOiBmYWxzZSxcblx0XHRpbml0aWFsVmFsdWU6IFwiMFwiXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIi0tcnYtZ3JpZC1yXCIsXG5cdFx0c3ludGF4OiBcIjxudW1iZXI+XCIsXG5cdFx0aW5oZXJpdHM6IGZhbHNlLFxuXHRcdGluaXRpYWxWYWx1ZTogXCIwXCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS1ydi1ncmlkLWNcIixcblx0XHRzeW50YXg6IFwiPG51bWJlcj5cIixcblx0XHRpbmhlcml0czogZmFsc2UsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLWNlbGwteFwiLFxuXHRcdHN5bnRheDogXCI8aW50ZWdlcj5cIixcblx0XHRpbmhlcml0czogZmFsc2UsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLWNlbGwteVwiLFxuXHRcdHN5bnRheDogXCI8aW50ZWdlcj5cIixcblx0XHRpbmhlcml0czogZmFsc2UsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9XG5dLmZvckVhY2goKG9wdGlvbnMpID0+IHtcblx0aWYgKHR5cGVvZiBDU1MgPT0gXCJ1bmRlZmluZWRcIiB8fCB0eXBlb2YgQ1NTPy5yZWdpc3RlclByb3BlcnR5ICE9IFwiZnVuY3Rpb25cIikgcmV0dXJuO1xuXHRjb25zdCBuYW1lID0gU3RyaW5nKG9wdGlvbnM/Lm5hbWUgfHwgXCJcIikudHJpbSgpO1xuXHRpZiAoIW5hbWUgfHwgX19yZWdpc3RlcmVkQ3NzUHJvcGVydGllcy5oYXMobmFtZSkpIHJldHVybjtcblx0dHJ5IHtcblx0XHRDU1M/LnJlZ2lzdGVyUHJvcGVydHk/LihvcHRpb25zKTtcblx0fSBjYXRjaCAoZSkge1xuXHRcdGlmICghKFN0cmluZyhlPy5uYW1lIHx8IFwiXCIpLnRvTG93ZXJDYXNlKCkgPT09IFwiaW52YWxpZG1vZGlmaWNhdGlvbmVycm9yXCIpKSBjb25zb2xlLndhcm4oZSk7XG5cdH0gZmluYWxseSB7XG5cdFx0X19yZWdpc3RlcmVkQ3NzUHJvcGVydGllcy5hZGQobmFtZSk7XG5cdH1cbn0pO1xudmFyIF9fZXhwb3J0UHJvcGVydGllcyA9ICgpID0+IHt9O1xuXG4vLyBzcmMvYWdhdGUvRGV0ZWN0LnRzXG52YXIgaXNNb2JpbGUgPSAoKSA9PiB7XG5cdGxldCBjaGVjayA9IG5hdmlnYXRvcj8udXNlckFnZW50RGF0YT8ubW9iaWxlIHx8IGZhbHNlO1xuXHQoKGEpID0+IHtcblx0XHRpZiAoLyhhbmRyb2lkfGJiXFxkK3xtZWVnbykuK21vYmlsZXxhdmFudGdvfGJhZGFcXC98YmxhY2tiZXJyeXxibGF6ZXJ8Y29tcGFsfGVsYWluZXxmZW5uZWN8aGlwdG9wfGllbW9iaWxlfGlwKGhvbmV8b2QpfGlyaXN8a2luZGxlfGxnZSB8bWFlbW98bWlkcHxtbXB8bW9iaWxlLitmaXJlZm94fG5ldGZyb250fG9wZXJhIG0ob2J8aW4paXxwYWxtKCBvcyk/fHBob25lfHAoaXhpfHJlKVxcL3xwbHVja2VyfHBvY2tldHxwc3B8c2VyaWVzKDR8NikwfHN5bWJpYW58dHJlb3x1cFxcLihicm93c2VyfGxpbmspfHZvZGFmb25lfHdhcHx3aW5kb3dzIGNlfHhkYXx4aWlub3xhbmRyb2lkfGlwYWR8cGxheWJvb2t8c2lsay9pLnRlc3QoYSkgfHwgLzEyMDd8NjMxMHw2NTkwfDNnc298NHRocHw1MFsxLTZdaXw3NzBzfDgwMnN8YSB3YXxhYmFjfGFjKGVyfG9vfHNcXC0pfGFpKGtvfHJuKXxhbChhdnxjYXxjbyl8YW1vaXxhbihleHxueXx5dyl8YXB0dXxhcihjaHxnbyl8YXModGV8dXMpfGF0dHd8YXUoZGl8XFwtbXxyIHxzICl8YXZhbnxiZShja3xsbHxucSl8YmkobGJ8cmQpfGJsKGFjfGF6KXxicihlfHYpd3xidW1ifGJ3XFwtKG58dSl8YzU1XFwvfGNhcGl8Y2N3YXxjZG1cXC18Y2VsbHxjaHRtfGNsZGN8Y21kXFwtfGNvKG1wfG5kKXxjcmF3fGRhKGl0fGxsfG5nKXxkYnRlfGRjXFwtc3xkZXZpfGRpY2F8ZG1vYnxkbyhjfHApb3xkcygxMnxcXC1kKXxlbCg0OXxhaSl8ZW0obDJ8dWwpfGVyKGljfGswKXxlc2w4fGV6KFs0LTddMHxvc3x3YXx6ZSl8ZmV0Y3xmbHkoXFwtfF8pfGcxIHV8ZzU2MHxnZW5lfGdmXFwtNXxnXFwtbW98Z28oXFwud3xvZCl8Z3IoYWR8dW4pfGhhaWV8aGNpdHxoZFxcLShtfHB8dCl8aGVpXFwtfGhpKHB0fHRhKXxocCggaXxpcCl8aHNcXC1jfGh0KGMoXFwtfCB8X3xhfGd8cHxzfHQpfHRwKXxodShhd3x0Yyl8aVxcLSgyMHxnb3xtYSl8aTIzMHxpYWMoIHxcXC18XFwvKXxpYnJvfGlkZWF8aWcwMXxpa29tfGltMWt8aW5ub3xpcGFxfGlyaXN8amEodHx2KWF8amJyb3xqZW11fGppZ3N8a2RkaXxrZWppfGtndCggfFxcLyl8a2xvbnxrcHQgfGt3Y1xcLXxreW8oY3xrKXxsZShub3x4aSl8bGcoIGd8XFwvKGt8bHx1KXw1MHw1NHxcXC1bYS13XSl8bGlid3xseW54fG0xXFwtd3xtM2dhfG01MFxcL3xtYSh0ZXx1aXx4byl8bWMoMDF8MjF8Y2EpfG1cXC1jcnxtZShyY3xyaSl8bWkobzh8b2F8dHMpfG1tZWZ8bW8oMDF8MDJ8Yml8ZGV8ZG98dChcXC18IHxvfHYpfHp6KXxtdCg1MHxwMXx2ICl8bXdicHxteXdhfG4xMFswLTJdfG4yMFsyLTNdfG4zMCgwfDIpfG41MCgwfDJ8NSl8bjcoMCgwfDEpfDEwKXxuZSgoY3xtKVxcLXxvbnx0Znx3Znx3Z3x3dCl8bm9rKDZ8aSl8bnpwaHxvMmltfG9wKHRpfHd2KXxvcmFufG93ZzF8cDgwMHxwYW4oYXxkfHQpfHBkeGd8cGcoMTN8XFwtKFsxLThdfGMpKXxwaGlsfHBpcmV8cGwoYXl8dWMpfHBuXFwtMnxwbyhja3xydHxzZSl8cHJveHxwc2lvfHB0XFwtZ3xxYVxcLWF8cWMoMDd8MTJ8MjF8MzJ8NjB8XFwtWzItN118aVxcLSl8cXRla3xyMzgwfHI2MDB8cmFrc3xyaW05fHJvKHZlfHpvKXxzNTVcXC98c2EoZ2V8bWF8bW18bXN8bnl8dmEpfHNjKDAxfGhcXC18b298cFxcLSl8c2RrXFwvfHNlKGMoXFwtfDB8MSl8NDd8bWN8bmR8cmkpfHNnaFxcLXxzaGFyfHNpZShcXC18bSl8c2tcXC0wfHNsKDQ1fGlkKXxzbShhbHxhcnxiM3xpdHx0NSl8c28oZnR8bnkpfHNwKDAxfGhcXC18dlxcLXx2ICl8c3koMDF8bWIpfHQyKDE4fDUwKXx0NigwMHwxMHwxOCl8dGEoZ3R8bGspfHRjbFxcLXx0ZGdcXC18dGVsKGl8bSl8dGltXFwtfHRcXC1tb3x0byhwbHxzaCl8dHMoNzB8bVxcLXxtM3xtNSl8dHhcXC05fHVwKFxcLmJ8ZzF8c2kpfHV0c3R8djQwMHx2NzUwfHZlcml8dmkocmd8dGUpfHZrKDQwfDVbMC0zXXxcXC12KXx2bTQwfHZvZGF8dnVsY3x2eCg1Mnw1M3w2MHw2MXw3MHw4MHw4MXw4M3w4NXw5OCl8dzNjKFxcLXwgKXx3ZWJjfHdoaXR8d2koZyB8bmN8bncpfHdtbGJ8d29udXx4NzAwfHlhc1xcLXx5b3VyfHpldG98enRlXFwtL2kudGVzdChhLnN1YnN0cigwLCA0KSkpIGNoZWNrID0gdHJ1ZTtcblx0fSkobmF2aWdhdG9yLnVzZXJBZ2VudCB8fCBuYXZpZ2F0b3IudmVuZG9yIHx8IGdsb2JhbFRoaXMub3BlcmEpO1xuXHRyZXR1cm4gY2hlY2s7XG59O1xudmFyIGRldGVjdE1vYmlsZSA9ICgpID0+IHtcblx0cmV0dXJuIFtcblx0XHQvQW5kcm9pZC9pLFxuXHRcdC93ZWJPUy9pLFxuXHRcdC9pUGhvbmUvaSxcblx0XHQvaVBhZC9pLFxuXHRcdC9pUG9kL2ksXG5cdFx0L0JsYWNrQmVycnkvaSxcblx0XHQvV2luZG93cyBQaG9uZS9pXG5cdF0uc29tZShuYXZpZ2F0b3IudXNlckFnZW50Lm1hdGNoLmJpbmQobmF2aWdhdG9yLnVzZXJBZ2VudCkpICYmIChuYXZpZ2F0b3IubWF4VG91Y2hQb2ludHMgfHwgXCJvbnRvdWNoc3RhcnRcIiBpbiBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQpICYmIGdsb2JhbFRoaXMubWF0Y2hNZWRpYShcIihwb2ludGVyOiBjb2Fyc2UpXCIpLm1hdGNoZXM7XG59O1xuXG4vLyBzcmMvYWdhdGUvVXRpbHMudHNcbnZhciBjcmVhdGVJZGxlRGVhZGxpbmVGYWxsYmFjayA9ICgpID0+ICh7XG5cdGRpZFRpbWVvdXQ6IGZhbHNlLFxuXHR0aW1lUmVtYWluaW5nOiAoKSA9PiAwXG59KTtcbnZhciBydW5XaGVuSWRsZSQxID0gKGNiLCB0aW1lb3V0ID0gMWUzKSA9PiB7XG5cdGlmICh0eXBlb2YgZ2xvYmFsVGhpcy5yZXF1ZXN0SWRsZUNhbGxiYWNrID09PSBcImZ1bmN0aW9uXCIpIHJldHVybiBnbG9iYWxUaGlzLnJlcXVlc3RJZGxlQ2FsbGJhY2soY2IsIHsgdGltZW91dCB9KTtcblx0cmV0dXJuIHNldFRpbWVvdXQoKCkgPT4gY2IoY3JlYXRlSWRsZURlYWRsaW5lRmFsbGJhY2soKSksIDApO1xufTtcbnZhciBnZXRPZmZzZXRQYXJlbnQgPSAoZWxlbWVudCkgPT4ge1xuXHRyZXR1cm4gZWxlbWVudD8ub2Zmc2V0UGFyZW50ID8/IGVsZW1lbnQ/Lmhvc3Q7XG59O1xudmFyIGdldE9mZnNldFBhcmVudENoYWluID0gKGVsZW1lbnQpID0+IHtcblx0Y29uc3QgcGFyZW50cyA9IFtdO1xuXHRsZXQgY3VycmVudCA9IGVsZW1lbnQ7XG5cdHdoaWxlIChjdXJyZW50KSB7XG5cdFx0Y29uc3QgcGFyZW50ID0gZ2V0T2Zmc2V0UGFyZW50KGN1cnJlbnQpO1xuXHRcdGlmIChwYXJlbnQgJiYgcGFyZW50IGluc3RhbmNlb2YgSFRNTEh0bWxFbGVtZW50KSBicmVhaztcblx0XHRpZiAoY3VycmVudCA9IHBhcmVudCkgcGFyZW50cy5wdXNoKGN1cnJlbnQpO1xuXHR9XG5cdHJldHVybiBwYXJlbnRzO1xufTtcbnZhciBpc05lYXJseUlkZW50aXR5ID0gKG1hdHJpeCwgZXBzaWxvbiA9IDFlLTYpID0+IHtcblx0cmV0dXJuIE1hdGguYWJzKG1hdHJpeC5hIC0gMSkgPCBlcHNpbG9uICYmIE1hdGguYWJzKG1hdHJpeC5iKSA8IGVwc2lsb24gJiYgTWF0aC5hYnMobWF0cml4LmMpIDwgZXBzaWxvbiAmJiBNYXRoLmFicyhtYXRyaXguZCAtIDEpIDwgZXBzaWxvbiAmJiBNYXRoLmFicyhtYXRyaXguZSkgPCBlcHNpbG9uICYmIE1hdGguYWJzKG1hdHJpeC5mKSA8IGVwc2lsb247XG59O1xudmFyIG1ha2VSQUZDeWNsZSA9ICgpID0+IHtcblx0Y29uc3QgY29udHJvbCA9IHtcblx0XHRjYW5jZWxlZDogZmFsc2UsXG5cdFx0ckFGczogLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKSxcblx0XHRsYXN0OiBudWxsLFxuXHRcdGNhbmNlbCgpIHtcblx0XHRcdHRoaXMuY2FuY2VsZWQgPSB0cnVlO1xuXHRcdFx0Y2FuY2VsQW5pbWF0aW9uRnJhbWUodGhpcy5sYXN0KTtcblx0XHRcdHJldHVybiB0aGlzO1xuXHRcdH0sXG5cdFx0c2hlZHVsZShjYikge1xuXHRcdFx0dGhpcy5yQUZzLmFkZChjYik7XG5cdFx0XHRyZXR1cm4gdGhpcztcblx0XHR9XG5cdH07XG5cdChhc3luYyAoKSA9PiB7XG5cdFx0d2hpbGUgKCFjb250cm9sPy5jYW5jZWxlZCkge1xuXHRcdFx0YXdhaXQgUHJvbWlzZS5hbGxTZXR0bGVkKChjb250cm9sPy5yQUZzPy52YWx1ZXM/LigpID8/IFtdKT8ubWFwPy4oKHJBRikgPT4gUHJvbWlzZS50cnkockFGKT8uY2F0Y2g/Lihjb25zb2xlLndhcm4uYmluZChjb25zb2xlKSkpKTtcblx0XHRcdGNvbnRyb2wuckFGcz8uY2xlYXI/LigpO1xuXHRcdFx0aWYgKHR5cGVvZiByZXF1ZXN0QW5pbWF0aW9uRnJhbWUgIT0gXCJ1bmRlZmluZWRcIikgYXdhaXQgbmV3IFByb21pc2UoKHJlcykgPT4ge1xuXHRcdFx0XHRjb250cm9sLmxhc3QgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUocmVzKTtcblx0XHRcdH0pO1xuXHRcdFx0ZWxzZSBhd2FpdCBuZXcgUHJvbWlzZSgocmVzKSA9PiB7XG5cdFx0XHRcdHNldFRpbWVvdXQocmVzLCAxNik7XG5cdFx0XHR9KTtcblx0XHR9XG5cdH0pKCk7XG5cdHJldHVybiBjb250cm9sO1xufTtcbnZhciBSQUZCZWhhdmlvciA9IChzaGVkID0gbWFrZVJBRkN5Y2xlKCkpID0+IHtcblx0cmV0dXJuIChjYikgPT4gc2hlZC5zaGVkdWxlKGNiKTtcbn07XG52YXIgUk9PVCA9IHR5cGVvZiBkb2N1bWVudCAhPSBcInVuZGVmaW5lZFwiID8gZG9jdW1lbnQ/LmRvY3VtZW50RWxlbWVudCA6IG51bGw7XG52YXIgc2V0QXR0cmlidXRlc0lmTnVsbCA9IChlbGVtZW50LCBhdHRycyA9IHt9KSA9PiB7XG5cdGlmICghYXR0cnMgfHwgdHlwZW9mIGF0dHJzICE9IFwib2JqZWN0XCIgfHwgIWVsZW1lbnQpIHJldHVybjtcblx0cmV0dXJuIEFycmF5LmZyb20oT2JqZWN0LmVudHJpZXMoYXR0cnMpKS5tYXAoKFtuYW1lLCB2YWx1ZV0pID0+IHtcblx0XHRjb25zdCBvbGQgPSBlbGVtZW50LmdldEF0dHJpYnV0ZShuYW1lKTtcblx0XHRpZiAodmFsdWUgPT0gbnVsbCkgZWxlbWVudC5yZW1vdmVBdHRyaWJ1dGUobmFtZSk7XG5cdFx0ZWxzZSBpZiAodmFsdWUgIT0gb2xkKSBlbGVtZW50LnNldEF0dHJpYnV0ZShuYW1lLCBvbGQgPT0gXCJcIiA/IHZhbHVlID8/IG9sZCA6IG9sZCA/PyB2YWx1ZSk7XG5cdH0pO1xufTtcbnZhciBzZXRBdHRyaWJ1dGVzID0gKGVsZW1lbnQsIGF0dHJzID0ge30pID0+IHtcblx0cmV0dXJuIEFycmF5LmZyb20oT2JqZWN0LmVudHJpZXMoYXR0cnMpKS5tYXAoKFtuYW1lLCB2YWx1ZV0pID0+IHtcblx0XHRpZiAodmFsdWUgPT0gbnVsbCkgZWxlbWVudC5yZW1vdmVBdHRyaWJ1dGUobmFtZSk7XG5cdFx0ZWxzZSBlbGVtZW50LnNldEF0dHJpYnV0ZShuYW1lLCB2YWx1ZSA/PyBlbGVtZW50LmdldEF0dHJpYnV0ZShuYW1lKSk7XG5cdH0pO1xufTtcbnZhciB0aHJvdHRsZU1hcCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG52YXIgc2V0SWRsZUludGVydmFsID0gKGNiLCB0aW1lb3V0ID0gMWUzLCAuLi5hcmdzKSA9PiB7XG5cdGNvbnN0IHN0YXR1cyA9IHtcblx0XHRydW5uaW5nOiB0cnVlLFxuXHRcdGNhbmNlbDogKCkgPT4ge1xuXHRcdFx0c3RhdHVzLnJ1bm5pbmcgPSBmYWxzZTtcblx0XHR9XG5cdH07XG5cdHJ1bldoZW5JZGxlJDEoYXN5bmMgKCkgPT4ge1xuXHRcdGlmICghY2IgfHwgdHlwZW9mIGNiICE9IFwiZnVuY3Rpb25cIikgcmV0dXJuO1xuXHRcdHdoaWxlIChzdGF0dXMucnVubmluZykge1xuXHRcdFx0YXdhaXQgUHJvbWlzZS5hbGxTZXR0bGVkKFtQcm9taXNlLnRyeShjYiwgLi4uYXJncyksIG5ldyBQcm9taXNlKChyKSA9PiBzZXRUaW1lb3V0KHIsIHRpbWVvdXQpKV0pLmNhdGNoPy4oY29uc29sZS53YXJuLmJpbmQoY29uc29sZSkpO1xuXHRcdFx0YXdhaXQgUHJvbWlzZS5hbnkoW25ldyBQcm9taXNlKChyKSA9PiBydW5XaGVuSWRsZSQxKHIsIHRpbWVvdXQpKSwgbmV3IFByb21pc2UoKHIpID0+IHNldFRpbWVvdXQociwgdGltZW91dCkpXSk7XG5cdFx0fVxuXHRcdHN0YXR1cy5jYW5jZWwgPSAoKSA9PiB7fTtcblx0fSwgdGltZW91dCk7XG5cdHJldHVybiBzdGF0dXM/LmNhbmNlbDtcbn07XG5pZiAodHlwZW9mIHJlcXVlc3RBbmltYXRpb25GcmFtZSAhPSBcInVuZGVmaW5lZFwiKSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoYXN5bmMgKCkgPT4ge1xuXHR3aGlsZSAodHJ1ZSkge1xuXHRcdHRocm90dGxlTWFwLmZvckVhY2goKGNiKSA9PiBjYj8uKCkpO1xuXHRcdGF3YWl0IG5ldyBQcm9taXNlKChyKSA9PiByZXF1ZXN0QW5pbWF0aW9uRnJhbWUocikpO1xuXHR9XG59KTtcbnZhciBib3JkZXJCb3hXaWR0aCA9IFN5bWJvbChcIkBib3JkZXItYm94LXdpZHRoXCIpO1xudmFyIGJvcmRlckJveEhlaWdodCA9IFN5bWJvbChcIkBib3JkZXItYm94LWhlaWdodFwiKTtcbnZhciBjb250ZW50Qm94V2lkdGggPSBTeW1ib2woXCJAY29udGVudC1ib3gtd2lkdGhcIik7XG52YXIgY29udGVudEJveEhlaWdodCA9IFN5bWJvbChcIkBjb250ZW50LWJveC1oZWlnaHRcIik7XG52YXIgb25Cb3JkZXJPYnNlcnZlID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG52YXIgb25Db250ZW50T2JzZXJ2ZSA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xudmFyIGRvQ29udGVudE9ic2VydmUgPSAoZWxlbWVudCwgY2IgPSAoKSA9PiB7fSkgPT4ge1xuXHRpZiAoIShlbGVtZW50IGluc3RhbmNlb2YgSFRNTEVsZW1lbnQpKSByZXR1cm47XG5cdGlmICghb25Db250ZW50T2JzZXJ2ZS5oYXMoZWxlbWVudCkpIHtcblx0XHRlbGVtZW50W2NvbnRlbnRCb3hXaWR0aF0gPSBlbGVtZW50LmNsaWVudFdpZHRoO1xuXHRcdGVsZW1lbnRbY29udGVudEJveEhlaWdodF0gPSBlbGVtZW50LmNsaWVudEhlaWdodDtcblx0XHRjb25zdCBvYnNlcnZlciA9IG5ldyBSZXNpemVPYnNlcnZlcigoZW50cmllcykgPT4ge1xuXHRcdFx0Zm9yIChjb25zdCBlbnRyeSBvZiBlbnRyaWVzKSBpZiAoZW50cnkuY29udGVudEJveFNpemUpIHtcblx0XHRcdFx0Y29uc3QgY29udGVudEJveFNpemUgPSBlbnRyeS5jb250ZW50Qm94U2l6ZVswXTtcblx0XHRcdFx0aWYgKGNvbnRlbnRCb3hTaXplKSB7XG5cdFx0XHRcdFx0ZWxlbWVudFtjb250ZW50Qm94V2lkdGhdID0gTWF0aC5taW4oY29udGVudEJveFNpemUuaW5saW5lU2l6ZSwgZWxlbWVudC5jbGllbnRXaWR0aCk7XG5cdFx0XHRcdFx0ZWxlbWVudFtjb250ZW50Qm94SGVpZ2h0XSA9IE1hdGgubWluKGNvbnRlbnRCb3hTaXplLmJsb2NrU2l6ZSwgZWxlbWVudC5jbGllbnRIZWlnaHQpO1xuXHRcdFx0XHRcdGNiPy4oZWxlbWVudCk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9KTtcblx0XHRvbkNvbnRlbnRPYnNlcnZlLnNldChlbGVtZW50LCBvYnNlcnZlcik7XG5cdFx0b2JzZXJ2ZXIub2JzZXJ2ZShlbGVtZW50Py5lbGVtZW50ID8/IGVsZW1lbnQsIHsgYm94OiBcImNvbnRlbnQtYm94XCIgfSk7XG5cdH1cbn07XG52YXIgZG9Cb3JkZXJPYnNlcnZlID0gKGVsZW1lbnQsIGNiID0gKCkgPT4ge30pID0+IHtcblx0aWYgKCEoZWxlbWVudCBpbnN0YW5jZW9mIEhUTUxFbGVtZW50KSkgcmV0dXJuO1xuXHRpZiAoIW9uQm9yZGVyT2JzZXJ2ZS5oYXMoZWxlbWVudCkpIHtcblx0XHRlbGVtZW50W2JvcmRlckJveFdpZHRoXSA9IGVsZW1lbnQub2Zmc2V0V2lkdGg7XG5cdFx0ZWxlbWVudFtib3JkZXJCb3hIZWlnaHRdID0gZWxlbWVudC5vZmZzZXRIZWlnaHQ7XG5cdFx0Y29uc3Qgb2JzZXJ2ZXIgPSBuZXcgUmVzaXplT2JzZXJ2ZXIoKGVudHJpZXMpID0+IHtcblx0XHRcdGZvciAoY29uc3QgZW50cnkgb2YgZW50cmllcykgaWYgKGVudHJ5LmJvcmRlckJveFNpemUpIHtcblx0XHRcdFx0Y29uc3QgYm9yZGVyQm94U2l6ZSA9IGVudHJ5LmJvcmRlckJveFNpemVbMF07XG5cdFx0XHRcdGlmIChib3JkZXJCb3hTaXplKSB7XG5cdFx0XHRcdFx0ZWxlbWVudFtib3JkZXJCb3hXaWR0aF0gPSBNYXRoLm1pbihib3JkZXJCb3hTaXplLmlubGluZVNpemUsIGVsZW1lbnQub2Zmc2V0V2lkdGgpO1xuXHRcdFx0XHRcdGVsZW1lbnRbYm9yZGVyQm94SGVpZ2h0XSA9IE1hdGgubWluKGJvcmRlckJveFNpemUuYmxvY2tTaXplLCBlbGVtZW50Lm9mZnNldEhlaWdodCk7XG5cdFx0XHRcdFx0Y2I/LihlbGVtZW50KTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH0pO1xuXHRcdG9uQm9yZGVyT2JzZXJ2ZS5zZXQoZWxlbWVudCwgb2JzZXJ2ZXIpO1xuXHRcdG9ic2VydmVyLm9ic2VydmUoZWxlbWVudD8uZWxlbWVudCA/PyBlbGVtZW50LCB7IGJveDogXCJib3JkZXItYm94XCIgfSk7XG5cdH1cbn07XG52YXIgdXJsID0gKHR5cGUsIC4uLnNvdXJjZSkgPT4ge1xuXHRyZXR1cm4gVVJMLmNyZWF0ZU9iamVjdFVSTChuZXcgQmxvYihzb3VyY2UsIHsgdHlwZSB9KSk7XG59O1xudmFyIGh0bWwgPSAoc291cmNlLCB0eXBlID0gXCJ0ZXh0L2h0bWxcIikgPT4ge1xuXHRjb25zdCBwYXJzZWQgPSBuZXcgRE9NUGFyc2VyKCkucGFyc2VGcm9tU3RyaW5nKHNvdXJjZSwgdHlwZSk7XG5cdHJldHVybiBwYXJzZWQucXVlcnlTZWxlY3RvcihcInRlbXBsYXRlXCIpID8/IHBhcnNlZC5xdWVyeVNlbGVjdG9yKFwiKlwiKTtcbn07XG52YXIgc2V0Q2hlY2tlZCA9IChpbnB1dCwgdmFsdWUsIGV2KSA9PiB7XG5cdGlmICh2YWx1ZSAhPSBudWxsICYmIGlucHV0LmNoZWNrZWQgIT0gdmFsdWUpIHtcblx0XHRpZiAoaW5wdXQ/LltcInR5cGVcIl0gPT0gXCJjaGVja2JveFwiIHx8IGlucHV0Py5bXCJ0eXBlXCJdID09IFwicmFkaW9cIiAmJiAhaW5wdXQ/LmNoZWNrZWQpIHtcblx0XHRcdGlucHV0Py5jbGljaz8uKCk7XG5cdFx0XHRldj8ucHJldmVudERlZmF1bHQ/LigpO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRpbnB1dC5jaGVja2VkID0gISF2YWx1ZTtcblx0XHRcdGlucHV0Py5kaXNwYXRjaEV2ZW50Py4obmV3IEV2ZW50KFwiY2hhbmdlXCIsIHtcblx0XHRcdFx0YnViYmxlczogdHJ1ZSxcblx0XHRcdFx0Y2FuY2VsYWJsZTogdHJ1ZVxuXHRcdFx0fSkpO1xuXHRcdH1cblx0fVxufTtcbnZhciBpc1ZhbGlkUGFyZW50ID0gKHBhcmVudCkgPT4ge1xuXHRyZXR1cm4gcGFyZW50ICE9IG51bGwgJiYgcGFyZW50IGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgJiYgIShwYXJlbnQgaW5zdGFuY2VvZiBEb2N1bWVudEZyYWdtZW50IHx8IHBhcmVudCBpbnN0YW5jZW9mIEhUTUxCb2R5RWxlbWVudCkgPyBwYXJlbnQgOiBudWxsO1xufTtcbnZhciBpbmRleE9mID0gKGVsZW1lbnQsIG5vZGUpID0+IHtcblx0aWYgKGVsZW1lbnQgPT0gbnVsbCB8fCBub2RlID09IG51bGwpIHJldHVybiAtMTtcblx0cmV0dXJuIEFycmF5LmZyb20oZWxlbWVudD8uY2hpbGROb2RlcyA/PyBbXSk/LmluZGV4T2Y/Lihub2RlKSA/PyAtMTtcbn07XG52YXIgTUFUQ0ggPSBcIigtP1tfYS16QS1aXStbX2EtekEtWjAtOS1dKilcIjtcbnZhciBSRUdFWCA9IFwiXig/OlwiICsgTUFUQ0ggKyBcIil8XiNcIiArIE1BVENIICsgXCJ8XlxcXFwuXCIgKyBNQVRDSCArIFwifF5cXFxcW1wiICsgTUFUQ0ggKyBcIig/OihbKiR8fl5dPz0pKFtcXFwiJ10pKCg/Oig/PShcXFxcXFxcXD8pKVxcXFw4LikqPylcXFxcNik/XFxcXF1cIjtcbnZhciBjcmVhdGVFbGVtZW50VmFuaWxsYSA9IChzZWxlY3RvcikgPT4ge1xuXHRpZiAoc2VsZWN0b3IgPT0gXCI6ZnJhZ21lbnQ6XCIpIHJldHVybiBkb2N1bWVudC5jcmVhdGVEb2N1bWVudEZyYWdtZW50KCk7XG5cdGNvbnN0IGNyZWF0ZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQuYmluZChkb2N1bWVudCk7XG5cdGZvciAodmFyIG5vZGUgPSBjcmVhdGUoXCJkaXZcIiksIG1hdGNoLCBjbGFzc05hbWUgPSBcIlwiOyBzZWxlY3RvciAmJiAobWF0Y2ggPSBzZWxlY3Rvci5tYXRjaChcIl4oPzooLT9bX2EtekEtWl0rW19hLXpBLVowLTktXSopKXxeIygtP1tfYS16QS1aXStbX2EtekEtWjAtOS1dKil8XlxcXFwuKC0/W19hLXpBLVpdK1tfYS16QS1aMC05LV0qKXxeXFxcXFsoLT9bX2EtekEtWl0rW19hLXpBLVowLTktXSopKD86KFsqJHx+Xl0/PSkoW1xcXCInXSkoKD86KD89KFxcXFxcXFxcPykpXFxcXDguKSo/KVxcXFw2KT9cXFxcXVwiKSk7KSB7XG5cdFx0aWYgKG1hdGNoWzFdKSBub2RlID0gY3JlYXRlKG1hdGNoWzFdKTtcblx0XHRpZiAobWF0Y2hbMl0pIG5vZGUuaWQgPSBtYXRjaFsyXTtcblx0XHRpZiAobWF0Y2hbM10pIGNsYXNzTmFtZSArPSBcIiBcIiArIG1hdGNoWzNdO1xuXHRcdGlmIChtYXRjaFs0XSkgbm9kZS5zZXRBdHRyaWJ1dGUobWF0Y2hbNF0sIG1hdGNoWzddIHx8IFwiXCIpO1xuXHRcdHNlbGVjdG9yID0gc2VsZWN0b3Iuc2xpY2UobWF0Y2hbMF0ubGVuZ3RoKTtcblx0fVxuXHRpZiAoY2xhc3NOYW1lKSBub2RlLmNsYXNzTmFtZSA9IGNsYXNzTmFtZS5zbGljZSgxKTtcblx0cmV0dXJuIG5vZGU7XG59O1xudmFyIGlzRWxlbWVudCA9IChlbCkgPT4ge1xuXHRyZXR1cm4gZWwgIT0gbnVsbCAmJiAoZWwgaW5zdGFuY2VvZiBOb2RlIHx8IGVsIGluc3RhbmNlb2YgVGV4dCB8fCBlbCBpbnN0YW5jZW9mIEVsZW1lbnQgfHwgZWwgaW5zdGFuY2VvZiBDb21tZW50IHx8IGVsIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgfHwgZWwgaW5zdGFuY2VvZiBEb2N1bWVudEZyYWdtZW50KSA/IGVsIDogbnVsbDtcbn07XG52YXIgaW5jbHVkZVNlbGYgPSAodGFyZ2V0LCBzZWxlY3RvcikgPT4ge1xuXHRjb25zdCBzZWwgPSB0eXBlb2Ygc2VsZWN0b3IgPT09IFwic3RyaW5nXCIgPyBzZWxlY3Rvci50cmltKCkgOiBcIlwiO1xuXHRpZiAoIXNlbCB8fCAhdGFyZ2V0KSByZXR1cm4gdGFyZ2V0ID8/IG51bGw7XG5cdHRyeSB7XG5cdFx0cmV0dXJuIHRhcmdldC5xdWVyeVNlbGVjdG9yKHNlbCkgPz8gKHRhcmdldC5tYXRjaGVzKHNlbCkgPyB0YXJnZXQgOiBudWxsKTtcblx0fSBjYXRjaCB7XG5cdFx0cmV0dXJuIG51bGw7XG5cdH1cbn07XG52YXIgaGFzUGFyZW50ID0gKGN1cnJlbnQsIHBhcmVudCkgPT4ge1xuXHR3aGlsZSAoY3VycmVudCkge1xuXHRcdGlmICghKGN1cnJlbnQ/LmVsZW1lbnQgPz8gY3VycmVudCkpIHJldHVybiBmYWxzZTtcblx0XHRpZiAoKGN1cnJlbnQ/LmVsZW1lbnQgPz8gY3VycmVudCkgPT09IChwYXJlbnQ/LmVsZW1lbnQgPz8gcGFyZW50KSkgcmV0dXJuIHRydWU7XG5cdFx0Y3VycmVudCA9IGN1cnJlbnQucGFyZW50RWxlbWVudCA/PyAoY3VycmVudC5wYXJlbnROb2RlID09IGN1cnJlbnQ/LmdldFJvb3ROb2RlPy4oeyBjb21wb3NlZDogdHJ1ZSB9KSA/IGN1cnJlbnQ/LmdldFJvb3ROb2RlPy4oeyBjb21wb3NlZDogdHJ1ZSB9KT8uaG9zdCA6IGN1cnJlbnQ/LnBhcmVudE5vZGUpO1xuXHR9XG59O1xudmFyIHBhc3NpdmVPcHRzID0ge307XG5mdW5jdGlvbiBhZGRFdmVudCh0YXJnZXQsIHR5cGUsIGNiLCBvcHRzID0gcGFzc2l2ZU9wdHMpIHtcblx0dGFyZ2V0Py5hZGRFdmVudExpc3RlbmVyPy4odHlwZSwgY2IsIG9wdHMpO1xuXHRjb25zdCB3ciA9IHR5cGVvZiB0YXJnZXQgPT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgdGFyZ2V0ID09IFwiZnVuY3Rpb25cIiAmJiAhdGFyZ2V0Py5kZXJlZiA/IG5ldyBXZWFrUmVmKHRhcmdldCkgOiB0YXJnZXQ7XG5cdHJldHVybiAoKSA9PiB3cj8uZGVyZWY/LigpPy5yZW1vdmVFdmVudExpc3RlbmVyPy4odHlwZSwgY2IsIG9wdHMpO1xufVxuZnVuY3Rpb24gcmVtb3ZlRXZlbnQodGFyZ2V0LCB0eXBlLCBjYiwgb3B0cyA9IHBhc3NpdmVPcHRzKSB7XG5cdHRhcmdldD8ucmVtb3ZlRXZlbnRMaXN0ZW5lcj8uKHR5cGUsIGNiLCBvcHRzKTtcbn1cbnZhciBhZGRFdmVudHMgPSAocm9vdCwgaGFuZGxlcnMpID0+IHtcblx0cm9vdCA9IHJvb3QgaW5zdGFuY2VvZiBXZWFrUmVmID8gcm9vdC5kZXJlZigpIDogcm9vdDtcblx0cmV0dXJuIFsuLi5PYmplY3QuZW50cmllcyhoYW5kbGVycyldLm1hcD8uKChbbmFtZSwgY2JdKSA9PiBBcnJheS5pc0FycmF5KGNiKSA/IGFkZEV2ZW50KHJvb3QsIG5hbWUsIC4uLmNiKSA6IGFkZEV2ZW50KHJvb3QsIG5hbWUsIGNiKSk7XG59O1xudmFyIGFkZEV2ZW50c0xpc3QgPSAoZWwsIGV2ZW50cykgPT4ge1xuXHRpZiAoZXZlbnRzKSB7XG5cdFx0bGV0IGVudHJpZXMgPSBldmVudHM7XG5cdFx0aWYgKGV2ZW50cyBpbnN0YW5jZW9mIE1hcCkgZW50cmllcyA9IFsuLi5ldmVudHMuZW50cmllcygpXTtcblx0XHRlbHNlIGVudHJpZXMgPSBbLi4uT2JqZWN0LmVudHJpZXMoZXZlbnRzKV07XG5cdFx0cmV0dXJuIGVudHJpZXMubWFwKChbbmFtZSwgbGlzdF0pID0+ICgoaXNBcnJheU9ySXRlcmFibGUobGlzdCkgPyBbLi4ubGlzdF0gOiBsaXN0KSA/PyBbXSk/Lm1hcD8uKChjYnMpID0+IHtcblx0XHRcdHJldHVybiBhZGRFdmVudChlbCwgbmFtZSwgY2JzKTtcblx0XHR9KSk7XG5cdH1cbn07XG52YXIgcmVtb3ZlRXZlbnRzID0gKHJvb3QsIGhhbmRsZXJzKSA9PiB7XG5cdHJvb3QgPSByb290IGluc3RhbmNlb2YgV2Vha1JlZiA/IHJvb3QuZGVyZWYoKSA6IHJvb3Q7XG5cdHJldHVybiBbLi4uT2JqZWN0LmVudHJpZXMoaGFuZGxlcnMpXS5tYXA/LigoW25hbWUsIGNiXSkgPT4gQXJyYXkuaXNBcnJheShjYikgPyByZW1vdmVFdmVudChyb290LCBuYW1lLCAuLi5jYikgOiByZW1vdmVFdmVudChyb290LCBuYW1lLCBjYikpO1xufTtcbnZhciBnZXRFdmVudFRhcmdldCA9IChldikgPT4ge1xuXHRpZiAoIWV2KSByZXR1cm4gbnVsbDtcblx0aWYgKGV2Py5jb21wb3NlZFBhdGggJiYgdHlwZW9mIGV2LmNvbXBvc2VkUGF0aCA9PT0gXCJmdW5jdGlvblwiKSB7XG5cdFx0Y29uc3QgcGF0aCA9IGV2LmNvbXBvc2VkUGF0aCgpO1xuXHRcdGZvciAoY29uc3Qgbm9kZSBvZiBwYXRoKSBpZiAobm9kZSBpbnN0YW5jZW9mIEhUTUxFbGVtZW50IHx8IG5vZGUgaW5zdGFuY2VvZiBFbGVtZW50KSByZXR1cm4gbm9kZTtcblx0fVxuXHRjb25zdCB0YXJnZXQgPSBldj8udGFyZ2V0O1xuXHRpZiAodGFyZ2V0IGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgfHwgdGFyZ2V0IGluc3RhbmNlb2YgRWxlbWVudCkgcmV0dXJuIHRhcmdldDtcblx0cmV0dXJuIG51bGw7XG59O1xudmFyIGNvbnRhaW5zT3JTZWxmID0gKGEsIGIsIGV2KSA9PiB7XG5cdGlmIChiID09IG51bGwgfHwgIShiIGluc3RhbmNlb2YgTm9kZSkgJiYgYj8uZWxlbWVudCA9PSBudWxsKSByZXR1cm4gZmFsc2U7XG5cdGlmIChhID09IGIgfHwgKGE/LmVsZW1lbnQgPz8gYSkgPT0gKGI/LmVsZW1lbnQgPz8gYikpIHJldHVybiB0cnVlO1xuXHRpZiAoZXY/LmNvbXBvc2VkUGF0aCAmJiB0eXBlb2YgZXYuY29tcG9zZWRQYXRoID09PSBcImZ1bmN0aW9uXCIpIHtcblx0XHRjb25zdCBwYXRoID0gZXYuY29tcG9zZWRQYXRoKCk7XG5cdFx0Y29uc3QgYUVsID0gYT8uZWxlbWVudCA/PyBhO1xuXHRcdGNvbnN0IGJFbCA9IGI/LmVsZW1lbnQgPz8gYjtcblx0XHRpZiAocGF0aC5pbmNsdWRlcyhhRWwpICYmIHBhdGguaW5jbHVkZXMoYkVsKSkge1xuXHRcdFx0Y29uc3QgYUluZGV4ID0gcGF0aC5pbmRleE9mKGFFbCk7XG5cdFx0XHRjb25zdCBiSW5kZXggPSBwYXRoLmluZGV4T2YoYkVsKTtcblx0XHRcdGlmIChiSW5kZXggPj0gMCAmJiBhSW5kZXggPj0gMCAmJiBiSW5kZXggPCBhSW5kZXgpIHJldHVybiB0cnVlO1xuXHRcdH1cblx0fVxuXHRpZiAoYT8uY29udGFpbnM/LihiPy5lbGVtZW50ID8/IGIpIHx8IGE/LmdldFJvb3ROb2RlKHsgY29tcG9zZWQ6IHRydWUgfSk/Lmhvc3QgPT0gKGI/LmVsZW1lbnQgPz8gYikpIHJldHVybiB0cnVlO1xuXHRyZXR1cm4gZmFsc2U7XG59O1xudmFyIE1PQ0VsZW1lbnQgPSAoZWxlbWVudCwgc2VsZWN0b3IsIGV2KSA9PiB7XG5cdGNvbnN0IHNlbCA9IHR5cGVvZiBzZWxlY3RvciA9PT0gXCJzdHJpbmdcIiA/IHNlbGVjdG9yLnRyaW0oKSA6IFwiXCI7XG5cdGlmICghc2VsKSByZXR1cm4gZWxlbWVudCA/PyBudWxsO1xuXHRpZiAoZXY/LmNvbXBvc2VkUGF0aCAmJiB0eXBlb2YgZXYuY29tcG9zZWRQYXRoID09PSBcImZ1bmN0aW9uXCIpIHtcblx0XHRjb25zdCBwYXRoID0gZXYuY29tcG9zZWRQYXRoKCk7XG5cdFx0Zm9yIChjb25zdCBub2RlIG9mIHBhdGgpIGlmIChub2RlIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgfHwgbm9kZSBpbnN0YW5jZW9mIEVsZW1lbnQpIHRyeSB7XG5cdFx0XHRpZiAobm9kZS5tYXRjaGVzPy4oc2VsKSkgcmV0dXJuIG5vZGU7XG5cdFx0fSBjYXRjaCB7fVxuXHR9XG5cdGxldCBzZWxmID0gbnVsbDtcblx0bGV0IGhvc3RNYXRjaGVkID0gbnVsbDtcblx0bGV0IGNsb3Nlc3QgPSBudWxsO1xuXHR0cnkge1xuXHRcdHNlbGYgPSBlbGVtZW50Py5tYXRjaGVzPy4oc2VsKSA/IGVsZW1lbnQgOiBudWxsO1xuXHRcdGNvbnN0IGhvc3QgPSAoZWxlbWVudD8uZ2V0Um9vdE5vZGUoeyBjb21wb3NlZDogdHJ1ZSB9KSA/PyBlbGVtZW50Py5wYXJlbnRFbGVtZW50Py5nZXRSb290Tm9kZSh7IGNvbXBvc2VkOiB0cnVlIH0pKT8uaG9zdDtcblx0XHRob3N0TWF0Y2hlZCA9IGhvc3Q/Lm1hdGNoZXM/LihzZWwpID8gaG9zdCA6IG51bGw7XG5cdFx0Y2xvc2VzdCA9IGVsZW1lbnQ/LmNsb3Nlc3Q/LihzZWwpID8/IHNlbGY/LmNsb3Nlc3Q/LihzZWwpID8/IGhvc3RNYXRjaGVkPy5jbG9zZXN0Py4oc2VsKSA/PyBudWxsO1xuXHR9IGNhdGNoIHt9XG5cdHJldHVybiBzZWxmID8/IGNsb3Nlc3QgPz8gaG9zdE1hdGNoZWQ7XG59O1xudmFyIE1PQyA9IChlbGVtZW50LCBzZWxlY3RvcikgPT4ge1xuXHRyZXR1cm4gISFNT0NFbGVtZW50KGVsZW1lbnQsIHNlbGVjdG9yKTtcbn07XG52YXIgaXNJbkZvY3VzID0gKGVsZW1lbnQsIHNlbGVjdG9yT3JFbGVtZW50LCBkaXIgPSBcInBhcmVudFwiKSA9PiB7XG5cdGlmICghZWxlbWVudCkgcmV0dXJuIGZhbHNlO1xuXHRpZiAoZWxlbWVudC5jaGVja1Zpc2liaWxpdHkgJiYgIWVsZW1lbnQuY2hlY2tWaXNpYmlsaXR5KHtcblx0XHRjaGVja09wYWNpdHk6IHRydWUsXG5cdFx0Y2hlY2tWaXNpYmlsaXR5Q1NTOiB0cnVlXG5cdH0pKSByZXR1cm4gZmFsc2U7XG5cdGlmICghZWxlbWVudC5jaGVja1Zpc2liaWxpdHkgJiYgZWxlbWVudC5vZmZzZXRQYXJlbnQgPT09IG51bGwgJiYgZWxlbWVudC5zdHlsZS5wb3NpdGlvbiAhPT0gXCJmaXhlZFwiKSByZXR1cm4gZmFsc2U7XG5cdGxldCBhY3RpdmUgPSBkb2N1bWVudC5hY3RpdmVFbGVtZW50O1xuXHR3aGlsZSAoYWN0aXZlICYmIGFjdGl2ZS5zaGFkb3dSb290ICYmIGFjdGl2ZS5zaGFkb3dSb290LmFjdGl2ZUVsZW1lbnQpIGFjdGl2ZSA9IGFjdGl2ZS5zaGFkb3dSb290LmFjdGl2ZUVsZW1lbnQ7XG5cdGNvbnN0IGlzRm9jdXNlZCA9IGFjdGl2ZSA9PT0gZWxlbWVudCB8fCBoYXNQYXJlbnQoYWN0aXZlLCBlbGVtZW50KTtcblx0Y29uc3QgaXNIb3ZlcmVkID0gZWxlbWVudC5tYXRjaGVzKFwiOmhvdmVyXCIpO1xuXHRpZiAoIWlzRm9jdXNlZCAmJiAhaXNIb3ZlcmVkICYmICFzZWxlY3Rvck9yRWxlbWVudCkgcmV0dXJuIGZhbHNlO1xuXHRpZiAoc2VsZWN0b3JPckVsZW1lbnQpIHtcblx0XHRpZiAodHlwZW9mIHNlbGVjdG9yT3JFbGVtZW50ID09PSBcInN0cmluZ1wiKSB7XG5cdFx0XHRpZiAoZGlyID09PSBcInBhcmVudFwiKSByZXR1cm4gISFNT0NFbGVtZW50KGVsZW1lbnQsIHNlbGVjdG9yT3JFbGVtZW50KTtcblx0XHRcdGVsc2Uge1xuXHRcdFx0XHRjb25zdCB0YXJnZXQgPSBpc0ZvY3VzZWQgPyBhY3RpdmUgOiBlbGVtZW50LnF1ZXJ5U2VsZWN0b3IoXCI6aG92ZXJcIikgfHwgZWxlbWVudDtcblx0XHRcdFx0Y29uc3QgYWx0Q25kID0gISFNT0NFbGVtZW50KHRhcmdldCwgc2VsZWN0b3JPckVsZW1lbnQpO1xuXHRcdFx0XHRyZXR1cm4gZWxlbWVudD8ucXVlcnlTZWxlY3Rvcj8uKHNlbGVjdG9yT3JFbGVtZW50KSAhPSBudWxsIHx8IGVsZW1lbnQ/Lm1hdGNoZXM/LihzZWxlY3Rvck9yRWxlbWVudCkgfHwgYWx0Q25kO1xuXHRcdFx0fVxuXHRcdH0gZWxzZSBpZiAoc2VsZWN0b3JPckVsZW1lbnQgaW5zdGFuY2VvZiBIVE1MRWxlbWVudCkge1xuXHRcdFx0aWYgKGRpciA9PT0gXCJwYXJlbnRcIikgcmV0dXJuIGhhc1BhcmVudChlbGVtZW50LCBzZWxlY3Rvck9yRWxlbWVudCkgfHwgZmFsc2U7XG5cdFx0XHRlbHNlIHJldHVybiBoYXNQYXJlbnQoc2VsZWN0b3JPckVsZW1lbnQsIGVsZW1lbnQpIHx8IGZhbHNlO1xuXHRcdH1cblx0fVxuXHRyZXR1cm4gdHJ1ZTtcbn07XG5cbi8vIHNyYy9hZ2F0ZS9ab29tLnRzXG52YXIgZ2V0Wm9vbSA9ICgpID0+IHtcblx0aWYgKFwiY3VycmVudENTU1pvb21cIiBpbiBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQpIHJldHVybiBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuY3VycmVudENTU1pvb20gfHwgMTtcblx0cmV0dXJuIHBhcnNlRmxvYXQoZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnN0eWxlLmdldFByb3BlcnR5VmFsdWUoXCItLXNjYWxpbmdcIikgfHwgXCIxXCIpIHx8IDE7XG59O1xudmFyIHpvb21WYWx1ZXNTeW1ib2wgPSBTeW1ib2wuZm9yKFwiZG9tLnRzQHpvb21WYWx1ZXNcIik7XG52YXIgem9vbVZhbHVlcyA9IGdsb2JhbFRoaXNbem9vbVZhbHVlc1N5bWJvbF0gPz89IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xudmFyIHpvb21PZiA9IChlbGVtZW50ID0gZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50KSA9PiB7XG5cdHJldHVybiB6b29tVmFsdWVzLmdldE9ySW5zZXJ0Q29tcHV0ZWQoZWxlbWVudCwgKCkgPT4ge1xuXHRcdGNvbnN0IGNvbnRhaW5lciA9IChlbGVtZW50Py5tYXRjaGVzPy4oXCIudWktb3JpZW50Ym94XCIpID8gZWxlbWVudCA6IG51bGwpIHx8IGVsZW1lbnQ/LmNsb3Nlc3Q/LihcIi51aS1vcmllbnRib3hcIikgfHwgZG9jdW1lbnQuYm9keTtcblx0XHRpZiAoY29udGFpbmVyPy56b29tKSByZXR1cm4gY29udGFpbmVyPy56b29tIHx8IDE7XG5cdFx0aWYgKGVsZW1lbnQ/LmN1cnJlbnRDU1Nab29tKSByZXR1cm4gZWxlbWVudD8uY3VycmVudENTU1pvb20gfHwgMTtcblx0fSk7XG59O1xudmFyIGNoYW5nZVpvb20gPSAoc2NhbGUgPSAxKSA9PiB7XG5cdGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zdHlsZS5zZXRQcm9wZXJ0eShcIi0tc2NhbGluZ1wiLCBzY2FsZSk7XG5cdGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5kaXNwYXRjaEV2ZW50KG5ldyBDdXN0b21FdmVudChcInNjYWxpbmdcIiwge1xuXHRcdGRldGFpbDogeyB6b29tOiBzY2FsZSB9LFxuXHRcdGJ1YmJsZXM6IHRydWUsXG5cdFx0Y2FuY2VsYWJsZTogdHJ1ZVxuXHR9KSk7XG5cdHJldHVybiBzY2FsZTtcbn07XG52YXIgZml4ZWRDbGllbnRab29tID0gKGVsZW1lbnQgPSBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQpID0+IHtcblx0cmV0dXJuIChlbGVtZW50Py5jdXJyZW50Q1NTWm9vbSAhPSBudWxsID8gMSA6IHpvb21PZihlbGVtZW50KSkgfHwgMTtcbn07XG52YXIgdW5maXhlZENsaWVudFpvb20gPSAoZWxlbWVudCA9IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudCkgPT4ge1xuXHRyZXR1cm4gKGVsZW1lbnQ/LmN1cnJlbnRDU1Nab29tID09IG51bGwgPyAxIDogZWxlbWVudD8uY3VycmVudENTU1pvb20pIHx8IDE7XG59O1xudmFyIG9yaWVudE9mID0gKGVsZW1lbnQgPSBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQpID0+IHtcblx0Y29uc3QgY29udGFpbmVyID0gKGVsZW1lbnQ/Lm1hdGNoZXM/LihcIltvcmllbnRdLCBbZGF0YS1taXhpbj1cXFwidWktb3JpZW50Ym94XFxcIl1cIikgPyBlbGVtZW50IDogbnVsbCkgfHwgZWxlbWVudD8uY2xvc2VzdD8uKFwiW29yaWVudF0sIFtkYXRhLW1peGluPVxcXCJ1aS1vcmllbnRib3hcXFwiXVwiKSB8fCBlbGVtZW50O1xuXHRpZiAoY29udGFpbmVyPy5oYXNBdHRyaWJ1dGU/LihcIm9yaWVudFwiKSkgcmV0dXJuIHBhcnNlSW50KGNvbnRhaW5lcj8uZ2V0QXR0cmlidXRlPy4oXCJvcmllbnRcIikgfHwgXCIwXCIpIHx8IDA7XG5cdGlmIChjb250YWluZXI/Lm9yaWVudCAhPSBudWxsICYmIE51bWJlci5pc0Zpbml0ZShOdW1iZXIoY29udGFpbmVyLm9yaWVudCkpKSByZXR1cm4gTnVtYmVyKGNvbnRhaW5lci5vcmllbnQpIHx8IDA7XG5cdHRyeSB7XG5cdFx0Y29uc3QgcmF3ID0gY29udGFpbmVyPy5zdHlsZT8uZ2V0UHJvcGVydHlWYWx1ZT8uKFwiLS1vcmllbnRcIikgfHwgKHR5cGVvZiBnZXRDb21wdXRlZFN0eWxlID09PSBcImZ1bmN0aW9uXCIgJiYgY29udGFpbmVyID8gZ2V0Q29tcHV0ZWRTdHlsZShjb250YWluZXIpLmdldFByb3BlcnR5VmFsdWUoXCItLW9yaWVudFwiKSA6IFwiXCIpIHx8IFwiXCI7XG5cdFx0Y29uc3QgbiA9IHBhcnNlSW50KFN0cmluZyhyYXcpLnRyaW0oKSwgMTApO1xuXHRcdGlmIChOdW1iZXIuaXNGaW5pdGUobikpIHJldHVybiBuO1xuXHR9IGNhdGNoIHt9XG5cdHJldHVybiAwO1xufTtcbnZhciBnZXRCb3VuZGluZ09yaWVudFJlY3QgPSAoZWxlbWVudCwgb3JpZW50ID0gbnVsbCkgPT4ge1xuXHRjb25zdCB6b29tID0gdW5maXhlZENsaWVudFpvb20oZWxlbWVudCkgfHwgMTtcblx0Y29uc3QgYm94ID0gZWxlbWVudD8uZ2V0Qm91bmRpbmdDbGllbnRSZWN0Py4oKTtcblx0Y29uc3QgbmJ4ID0ge1xuXHRcdGxlZnQ6IGJveD8ubGVmdCAvIHpvb20sXG5cdFx0cmlnaHQ6IGJveD8ucmlnaHQgLyB6b29tLFxuXHRcdHRvcDogYm94Py50b3AgLyB6b29tLFxuXHRcdGJvdHRvbTogYm94Py5ib3R0b20gLyB6b29tLFxuXHRcdHdpZHRoOiBib3g/LndpZHRoIC8gem9vbSxcblx0XHRoZWlnaHQ6IGJveD8uaGVpZ2h0IC8gem9vbVxuXHR9O1xuXHRjb25zdCBvcl9pID0gb3JpZW50ID8/IChvcmllbnRPZihlbGVtZW50KSB8fCAwKTtcblx0Y29uc3QgdnYgPSB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiID8gd2luZG93LnZpc3VhbFZpZXdwb3J0IDogbnVsbDtcblx0Y29uc3Qgc2l6ZSA9IFsoKHZ2Py53aWR0aCA/PyBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQ/LmNsaWVudFdpZHRoID8/IHdpbmRvdy5pbm5lcldpZHRoKSB8fCAxKSAvIHpvb20sICgodnY/LmhlaWdodCA/PyBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQ/LmNsaWVudEhlaWdodCA/PyB3aW5kb3cuaW5uZXJIZWlnaHQpIHx8IDEpIC8gem9vbV07XG5cdGNvbnN0IFtsZWZ0XywgdG9wX10gPSBjdnRfY3NfdG9fb3MoW25ieC5sZWZ0LCBuYngudG9wXSwgc2l6ZSwgb3JfaSk7XG5cdGNvbnN0IFtyaWdodF8sIGJvdHRvbV9dID0gY3Z0X2NzX3RvX29zKFtuYngucmlnaHQsIG5ieC5ib3R0b21dLCBzaXplLCBvcl9pKTtcblx0Y29uc3QgW2xlZnQsIHJpZ2h0XSA9IG9yX2kgPT0gMCB8fCBvcl9pID09IDMgPyBbbGVmdF8sIHJpZ2h0X10gOiBbcmlnaHRfLCBsZWZ0X107XG5cdGNvbnN0IFt0b3AsIGJvdHRvbV0gPSBvcl9pID09IDAgfHwgb3JfaSA9PSAxID8gW3RvcF8sIGJvdHRvbV9dIDogW2JvdHRvbV8sIHRvcF9dO1xuXHRjb25zdCBbd2lkdGgsIGhlaWdodF0gPSBvcl9pICUgMiA/IFtuYnguaGVpZ2h0LCBuYngud2lkdGhdIDogW25ieC53aWR0aCwgbmJ4LmhlaWdodF07XG5cdHJldHVybiB7XG5cdFx0bGVmdCxcblx0XHR0b3AsXG5cdFx0cmlnaHQsXG5cdFx0Ym90dG9tLFxuXHRcdHdpZHRoLFxuXHRcdGhlaWdodFxuXHR9O1xufTtcbnZhciBiYncgPSAoZWwsIG9yaWVudCA9IG51bGwpID0+IChvcmllbnQgPz8gb3JpZW50T2YoZWwpKSAlIDIgPyBlbFtib3JkZXJCb3hIZWlnaHRdID8/IGVsPy5jbGllbnRIZWlnaHQgOiBlbFtib3JkZXJCb3hXaWR0aF0gPz8gZWw/LmNsaWVudFdpZHRoO1xudmFyIGJiaCA9IChlbCwgb3JpZW50ID0gbnVsbCkgPT4gKG9yaWVudCA/PyBvcmllbnRPZihlbCkpICUgMiA/IGVsW2JvcmRlckJveFdpZHRoXSA/PyBlbD8uY2xpZW50V2lkdGggOiBlbFtib3JkZXJCb3hIZWlnaHRdID8/IGVsPy5jbGllbnRIZWlnaHQ7XG52YXIgY2J3ID0gKGVsLCBvcmllbnQgPSBudWxsKSA9PiAob3JpZW50ID8/IG9yaWVudE9mKGVsKSkgJSAyID8gZWxbY29udGVudEJveEhlaWdodF0gPz8gZWw/LmNsaWVudEhlaWdodCA6IGVsW2NvbnRlbnRCb3hXaWR0aF0gPz8gZWw/LmNsaWVudFdpZHRoO1xudmFyIGNiaCA9IChlbCwgb3JpZW50ID0gbnVsbCkgPT4gKG9yaWVudCA/PyBvcmllbnRPZihlbCkpICUgMiA/IGVsW2NvbnRlbnRCb3hXaWR0aF0gPz8gZWw/LmNsaWVudFdpZHRoIDogZWxbY29udGVudEJveEhlaWdodF0gPz8gZWw/LmNsaWVudEhlaWdodDtcblxuLy8gc3JjL2FnYXRlL1ZpZXdwb3J0LnRzXG52YXIgcnVuV2hlbklkbGUgPSAoY2IsIHRpbWVvdXQgPSAxMDApID0+IHtcblx0aWYgKHR5cGVvZiBnbG9iYWxUaGlzLnJlcXVlc3RJZGxlQ2FsbGJhY2sgPT09IFwiZnVuY3Rpb25cIikgcmV0dXJuIGdsb2JhbFRoaXMucmVxdWVzdElkbGVDYWxsYmFjayhjYiwgeyB0aW1lb3V0IH0pO1xuXHRyZXR1cm4gc2V0VGltZW91dCgoKSA9PiBjYih7XG5cdFx0ZGlkVGltZW91dDogZmFsc2UsXG5cdFx0dGltZVJlbWFpbmluZzogKCkgPT4gMFxuXHR9KSwgMCk7XG59O1xudmFyIEtFWUJPQVJEX09WRVJMQVlfUFggPSA4MDtcbnZhciBjYXBhY2l0b3JLZXlib2FyZEhlaWdodCA9IDA7XG52YXIgY2FwYWNpdG9yS2V5Ym9hcmRCb3VuZCA9IGZhbHNlO1xudmFyIHdpbmRvd0tleWJvYXJkQm91bmQgPSBmYWxzZTtcbnZhciB2aWV3cG9ydFRyYWNraW5nU3RhcnRlZCA9IGZhbHNlO1xudmFyIG5hdGl2ZURpc3BsYXkgPSBudWxsO1xudmFyIG5hdGl2ZURpc3BsYXlCb3VuZCA9IGZhbHNlO1xudmFyIG5hdGl2ZURpc3BsYXlSZWZyZXNoUXVldWVkID0gZmFsc2U7XG52YXIgaXNOYXRpdmVDYXBhY2l0b3JIb3N0ID0gKCkgPT4ge1xuXHR0cnkge1xuXHRcdGlmICh0eXBlb2YgZG9jdW1lbnQgIT09IFwidW5kZWZpbmVkXCIgJiYgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LmRhdGFzZXQuY3dzcE5hdGl2ZVNoZWxsID09PSBcImNhcGFjaXRvclwiKSByZXR1cm4gdHJ1ZTtcblx0XHRjb25zdCBjYXAgPSBnbG9iYWxUaGlzLkNhcGFjaXRvcjtcblx0XHRyZXR1cm4gdHlwZW9mIGNhcD8uaXNOYXRpdmVQbGF0Zm9ybSA9PT0gXCJmdW5jdGlvblwiICYmIEJvb2xlYW4oY2FwLmlzTmF0aXZlUGxhdGZvcm0oKSk7XG5cdH0gY2F0Y2gge1xuXHRcdHJldHVybiBmYWxzZTtcblx0fVxufTtcbnZhciByZWFkQ3dzQnJpZGdlID0gKCkgPT4ge1xuXHR0cnkge1xuXHRcdHJldHVybiBnbG9iYWxUaGlzLkNhcGFjaXRvcj8uUGx1Z2lucz8uQ3dzQnJpZGdlID8/IG51bGw7XG5cdH0gY2F0Y2gge1xuXHRcdHJldHVybiBudWxsO1xuXHR9XG59O1xudmFyIHBhcnNlTmF0aXZlRGlzcGxheSA9IChpbmZvKSA9PiB7XG5cdGlmICghaW5mbykgcmV0dXJuIG51bGw7XG5cdGNvbnN0IHdpbmRvd1cgPSBOdW1iZXIoaW5mby53aW5kb3dXaWR0aENzcykgfHwgMDtcblx0Y29uc3Qgd2luZG93SCA9IE51bWJlcihpbmZvLndpbmRvd0hlaWdodENzcykgfHwgMDtcblx0Y29uc3QgZGlzcGxheVcgPSBOdW1iZXIoaW5mby5kaXNwbGF5V2lkdGhDc3MpIHx8IHdpbmRvd1c7XG5cdGNvbnN0IGRpc3BsYXlIID0gTnVtYmVyKGluZm8uZGlzcGxheUhlaWdodENzcykgfHwgd2luZG93SDtcblx0Y29uc3QgdyA9IHdpbmRvd1cgfHwgZGlzcGxheVc7XG5cdGNvbnN0IGggPSB3aW5kb3dIIHx8IGRpc3BsYXlIO1xuXHRpZiAodyA8PSAwIHx8IGggPD0gMCkgcmV0dXJuIG51bGw7XG5cdGNvbnN0IGRlbnNpdHkgPSBOdW1iZXIoaW5mby5kZW5zaXR5KSB8fCAwO1xuXHRyZXR1cm4ge1xuXHRcdHdpbmRvd1dpZHRoQ3NzOiB3LFxuXHRcdHdpbmRvd0hlaWdodENzczogaCxcblx0XHRkaXNwbGF5V2lkdGhDc3M6IGRpc3BsYXlXIHx8IHcsXG5cdFx0ZGlzcGxheUhlaWdodENzczogZGlzcGxheUggfHwgaCxcblx0XHRkZW5zaXR5LFxuXHRcdGRlbnNpdHlEcGk6IE51bWJlcihpbmZvLmRlbnNpdHlEcGkpIHx8IDAsXG5cdFx0eGRwaTogTnVtYmVyKGluZm8ueGRwaSkgfHwgMCxcblx0XHR5ZHBpOiBOdW1iZXIoaW5mby55ZHBpKSB8fCAwLFxuXHRcdHBwaTogTnVtYmVyKGluZm8ucHBpKSB8fCAwLFxuXHRcdHNjYWxlZERlbnNpdHk6IE51bWJlcihpbmZvLnNjYWxlZERlbnNpdHkpIHx8IGRlbnNpdHksXG5cdFx0Zm9udFNjYWxlOiBOdW1iZXIoaW5mby5mb250U2NhbGUpIHx8IChkZW5zaXR5ID4gMCA/IChOdW1iZXIoaW5mby5zY2FsZWREZW5zaXR5KSB8fCBkZW5zaXR5KSAvIGRlbnNpdHkgOiAxKVxuXHR9O1xufTtcbnZhciBhcHBseU5hdGl2ZURpc3BsYXkgPSAoaW5mbykgPT4ge1xuXHRjb25zdCBuZXh0ID0gcGFyc2VOYXRpdmVEaXNwbGF5KGluZm8pO1xuXHRpZiAoIW5leHQpIHJldHVybjtcblx0Y29uc3QgcHJldiA9IG5hdGl2ZURpc3BsYXk7XG5cdGNvbnN0IHNhbWUgPSBCb29sZWFuKHByZXYgJiYgcHJldi53aW5kb3dXaWR0aENzcyA9PT0gbmV4dC53aW5kb3dXaWR0aENzcyAmJiBwcmV2LndpbmRvd0hlaWdodENzcyA9PT0gbmV4dC53aW5kb3dIZWlnaHRDc3MgJiYgcHJldi5kaXNwbGF5V2lkdGhDc3MgPT09IG5leHQuZGlzcGxheVdpZHRoQ3NzICYmIHByZXYuZGlzcGxheUhlaWdodENzcyA9PT0gbmV4dC5kaXNwbGF5SGVpZ2h0Q3NzICYmIHByZXYuZGVuc2l0eSA9PT0gbmV4dC5kZW5zaXR5ICYmIHByZXYuZGVuc2l0eURwaSA9PT0gbmV4dC5kZW5zaXR5RHBpICYmIHByZXYucHBpID09PSBuZXh0LnBwaSAmJiBwcmV2LmZvbnRTY2FsZSA9PT0gbmV4dC5mb250U2NhbGUpO1xuXHRuYXRpdmVEaXNwbGF5ID0gbmV4dDtcblx0aWYgKCFzYW1lKSB1cGRhdGVWUCgpO1xufTtcbnZhciByZWZyZXNoTmF0aXZlRGlzcGxheSA9ICgpID0+IHtcblx0aWYgKCFpc05hdGl2ZUNhcGFjaXRvckhvc3QoKSkgcmV0dXJuO1xuXHRjb25zdCBCcmlkZ2UgPSByZWFkQ3dzQnJpZGdlKCk7XG5cdGlmICghQnJpZGdlKSByZXR1cm47XG5cdCh0eXBlb2YgQnJpZGdlLmdldERpc3BsYXlNZXRyaWNzID09PSBcImZ1bmN0aW9uXCIgPyBCcmlkZ2UuZ2V0RGlzcGxheU1ldHJpY3MoKSA6IEJyaWRnZS5nZXRTaGVsbEluZm8/LigpKT8udGhlbigoaW5mbykgPT4gYXBwbHlOYXRpdmVEaXNwbGF5KGluZm8pKS5jYXRjaCgoKSA9PiB7fSk7XG59O1xudmFyIHF1ZXVlTmF0aXZlRGlzcGxheVJlZnJlc2ggPSAoKSA9PiB7XG5cdGlmICghaXNOYXRpdmVDYXBhY2l0b3JIb3N0KCkgfHwgbmF0aXZlRGlzcGxheVJlZnJlc2hRdWV1ZWQpIHJldHVybjtcblx0bmF0aXZlRGlzcGxheVJlZnJlc2hRdWV1ZWQgPSB0cnVlO1xuXHRydW5XaGVuSWRsZSgoKSA9PiB7XG5cdFx0bmF0aXZlRGlzcGxheVJlZnJlc2hRdWV1ZWQgPSBmYWxzZTtcblx0XHRiaW5kTmF0aXZlRGlzcGxheSgpO1xuXHRcdHJlZnJlc2hOYXRpdmVEaXNwbGF5KCk7XG5cdH0sIDgwKTtcbn07XG52YXIgYmluZE5hdGl2ZURpc3BsYXkgPSAoKSA9PiB7XG5cdGlmIChuYXRpdmVEaXNwbGF5Qm91bmQgfHwgdHlwZW9mIGdsb2JhbFRoaXMgPT09IFwidW5kZWZpbmVkXCIpIHJldHVybjtcblx0aWYgKCFpc05hdGl2ZUNhcGFjaXRvckhvc3QoKSkgcmV0dXJuO1xuXHRpZiAoIXJlYWRDd3NCcmlkZ2UoKSkgcmV0dXJuO1xuXHRuYXRpdmVEaXNwbGF5Qm91bmQgPSB0cnVlO1xuXHR0cnkge1xuXHRcdGNvbnN0IGNhY2hlZCA9IGdsb2JhbFRoaXMud2luZG93Py5fX0NXU19TSEVMTF9JTkZPX187XG5cdFx0aWYgKGNhY2hlZCkgYXBwbHlOYXRpdmVEaXNwbGF5KGNhY2hlZCk7XG5cdH0gY2F0Y2gge31cblx0cmVmcmVzaE5hdGl2ZURpc3BsYXkoKTtcbn07XG52YXIgdmlydHVhbEtleWJvYXJkID0gKCkgPT4ge1xuXHR0cnkge1xuXHRcdHJldHVybiBnbG9iYWxUaGlzLm5hdmlnYXRvcj8udmlydHVhbEtleWJvYXJkID8/IG51bGw7XG5cdH0gY2F0Y2gge1xuXHRcdHJldHVybiBudWxsO1xuXHR9XG59O1xudmFyIElOVEVSQUNUSVZFX1dJREdFVCA9IFwiaW50ZXJhY3RpdmUtd2lkZ2V0PW92ZXJsYXlzLWNvbnRlbnRcIjtcbnZhciBWSUVXUE9SVF9GSVQgPSBcInZpZXdwb3J0LWZpdD1jb3ZlclwiO1xudmFyIGVuc3VyZVZpZXdwb3J0SW50ZXJhY3RpdmVXaWRnZXRPdmVybGF5ID0gKCkgPT4ge1xuXHRpZiAodHlwZW9mIGRvY3VtZW50ID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm47XG5cdGNvbnN0IGhlYWQgPSBkb2N1bWVudC5oZWFkIHx8IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudDtcblx0aWYgKCFoZWFkKSByZXR1cm47XG5cdGxldCBtZXRhID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIm1ldGFbbmFtZT1cXFwidmlld3BvcnRcXFwiXVwiKTtcblx0aWYgKCFtZXRhKSB7XG5cdFx0bWV0YSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJtZXRhXCIpO1xuXHRcdG1ldGEuc2V0QXR0cmlidXRlKFwibmFtZVwiLCBcInZpZXdwb3J0XCIpO1xuXHRcdG1ldGEuY29udGVudCA9IGB3aWR0aD1kZXZpY2Utd2lkdGgsIGluaXRpYWwtc2NhbGU9MS4wLCAke1ZJRVdQT1JUX0ZJVH0sICR7SU5URVJBQ1RJVkVfV0lER0VUfWA7XG5cdFx0dHJ5IHtcblx0XHRcdGhlYWQubW92ZUJlZm9yZShtZXRhLCBoZWFkLmZpcnN0Q2hpbGQpO1xuXHRcdH0gY2F0Y2gge1xuXHRcdFx0aGVhZC5pbnNlcnRCZWZvcmUobWV0YSwgaGVhZC5maXJzdENoaWxkKTtcblx0XHR9XG5cdFx0cmV0dXJuO1xuXHR9XG5cdGxldCBjb250ZW50ID0gU3RyaW5nKG1ldGEuY29udGVudCB8fCBcIlwiKS50cmltKCk7XG5cdGlmICghL2ludGVyYWN0aXZlLXdpZGdldFxccyo9XFxzKm92ZXJsYXlzLWNvbnRlbnQvaS50ZXN0KGNvbnRlbnQpKSB7XG5cdFx0aWYgKC9pbnRlcmFjdGl2ZS13aWRnZXRcXHMqPS9pLnRlc3QoY29udGVudCkpIGNvbnRlbnQgPSBjb250ZW50LnJlcGxhY2UoL2ludGVyYWN0aXZlLXdpZGdldFxccyo9XFxzKlthLXotXSsvaSwgSU5URVJBQ1RJVkVfV0lER0VUKTtcblx0XHRlbHNlIGNvbnRlbnQgPSBjb250ZW50ID8gYCR7Y29udGVudC5yZXBsYWNlKC8sXFxzKiQvLCBcIlwiKX0sICR7SU5URVJBQ1RJVkVfV0lER0VUfWAgOiBJTlRFUkFDVElWRV9XSURHRVQ7XG5cdH1cblx0aWYgKCEvdmlld3BvcnQtZml0XFxzKj1cXHMqY292ZXIvaS50ZXN0KGNvbnRlbnQpKSB7XG5cdFx0aWYgKC92aWV3cG9ydC1maXRcXHMqPS9pLnRlc3QoY29udGVudCkpIGNvbnRlbnQgPSBjb250ZW50LnJlcGxhY2UoL3ZpZXdwb3J0LWZpdFxccyo9XFxzKlthLXotXSsvaSwgVklFV1BPUlRfRklUKTtcblx0XHRlbHNlIGNvbnRlbnQgPSBjb250ZW50ID8gYCR7Y29udGVudC5yZXBsYWNlKC8sXFxzKiQvLCBcIlwiKX0sICR7VklFV1BPUlRfRklUfWAgOiBWSUVXUE9SVF9GSVQ7XG5cdH1cblx0aWYgKGNvbnRlbnQgIT09IFN0cmluZyhtZXRhLmNvbnRlbnQgfHwgXCJcIikudHJpbSgpKSBtZXRhLmNvbnRlbnQgPSBjb250ZW50O1xufTtcbnZhciBlbnN1cmVWaXJ0dWFsS2V5Ym9hcmRPdmVybGF5ID0gKCkgPT4ge1xuXHRlbnN1cmVWaWV3cG9ydEludGVyYWN0aXZlV2lkZ2V0T3ZlcmxheSgpO1xuXHRjb25zdCB2ayA9IHZpcnR1YWxLZXlib2FyZCgpO1xuXHRpZiAoIXZrKSByZXR1cm47XG5cdHRyeSB7XG5cdFx0aWYgKHZrLm92ZXJsYXlzQ29udGVudCAhPT0gdHJ1ZSkgdmsub3ZlcmxheXNDb250ZW50ID0gdHJ1ZTtcblx0fSBjYXRjaCB7fVxufTtcbnZhciBkZWVwQWN0aXZlRWxlbWVudCA9ICgpID0+IHtcblx0bGV0IGVsID0gdHlwZW9mIGRvY3VtZW50ICE9PSBcInVuZGVmaW5lZFwiID8gZG9jdW1lbnQuYWN0aXZlRWxlbWVudCA6IG51bGw7XG5cdHdoaWxlIChlbCBpbnN0YW5jZW9mIEhUTUxFbGVtZW50ICYmIGVsLnNoYWRvd1Jvb3Q/LmFjdGl2ZUVsZW1lbnQpIGVsID0gZWwuc2hhZG93Um9vdC5hY3RpdmVFbGVtZW50O1xuXHRyZXR1cm4gZWw7XG59O1xudmFyIGlzSW1lVGFyZ2V0ID0gKGVsKSA9PiB7XG5cdGlmICghZWwgfHwgIShlbCBpbnN0YW5jZW9mIEhUTUxFbGVtZW50KSkgcmV0dXJuIGZhbHNlO1xuXHRpZiAoZWwubG9jYWxOYW1lID09PSBcImN3LXJhdy1lZGl0b3JcIikgcmV0dXJuIHRydWU7XG5cdGlmIChlbC5pc0NvbnRlbnRFZGl0YWJsZSkgcmV0dXJuIHRydWU7XG5cdGNvbnN0IHRhZyA9IGVsLnRhZ05hbWU7XG5cdGlmICh0YWcgPT09IFwiVEVYVEFSRUFcIiB8fCB0YWcgPT09IFwiU0VMRUNUXCIpIHJldHVybiB0cnVlO1xuXHRpZiAodGFnICE9PSBcIklOUFVUXCIpIHJldHVybiBmYWxzZTtcblx0Y29uc3QgdHlwZSA9IFN0cmluZyhlbC50eXBlIHx8IFwidGV4dFwiKS50b0xvd2VyQ2FzZSgpO1xuXHRyZXR1cm4gIVtcblx0XHRcImJ1dHRvblwiLFxuXHRcdFwiY2hlY2tib3hcIixcblx0XHRcInJhZGlvXCIsXG5cdFx0XCJmaWxlXCIsXG5cdFx0XCJzdWJtaXRcIixcblx0XHRcInJlc2V0XCIsXG5cdFx0XCJpbWFnZVwiLFxuXHRcdFwicmFuZ2VcIixcblx0XHRcImNvbG9yXCIsXG5cdFx0XCJoaWRkZW5cIlxuXHRdLmluY2x1ZGVzKHR5cGUpO1xufTtcbnZhciBpc0NvbGxhcHNlZENhcmV0ID0gKCkgPT4ge1xuXHR0cnkge1xuXHRcdGNvbnN0IHNlbCA9IGRvY3VtZW50LmdldFNlbGVjdGlvbigpO1xuXHRcdHJldHVybiBCb29sZWFuKHNlbCAmJiBzZWwucmFuZ2VDb3VudCAmJiBzZWwuaXNDb2xsYXBzZWQpO1xuXHR9IGNhdGNoIHtcblx0XHRyZXR1cm4gdHJ1ZTtcblx0fVxufTtcbnZhciBsYXlvdXRMb2NrT3JpZW50ID0gXCJcIjtcbnZhciBsYXlvdXRMb2NrVyA9IDA7XG52YXIgbGF5b3V0TG9ja0ggPSAwO1xudmFyIGxhc3RTdGFibGVLZXlib2FyZCA9IDA7XG52YXIgaXNMYW5kc2NhcGUgPSAoKSA9PiB7XG5cdHRyeSB7XG5cdFx0Y29uc3QgdHlwZSA9IHR5cGVvZiBzY3JlZW4gIT09IFwidW5kZWZpbmVkXCIgPyBTdHJpbmcoc2NyZWVuLm9yaWVudGF0aW9uPy50eXBlIHx8IFwiXCIpIDogXCJcIjtcblx0XHRpZiAodHlwZS5zdGFydHNXaXRoKFwibGFuZHNjYXBlXCIpKSByZXR1cm4gdHJ1ZTtcblx0XHRpZiAodHlwZS5zdGFydHNXaXRoKFwicG9ydHJhaXRcIikpIHJldHVybiBmYWxzZTtcblx0XHRyZXR1cm4gQm9vbGVhbih0eXBlb2YgbWF0Y2hNZWRpYSAhPT0gXCJ1bmRlZmluZWRcIiAmJiBtYXRjaE1lZGlhKFwiKG9yaWVudGF0aW9uOiBsYW5kc2NhcGUpXCIpPy5tYXRjaGVzKTtcblx0fSBjYXRjaCB7XG5cdFx0cmV0dXJuIGZhbHNlO1xuXHR9XG59O1xudmFyIHJlYWRQaHlzaWNhbFNjcmVlbiA9ICgpID0+IHtcblx0bGV0IHcgPSAwO1xuXHRsZXQgaCA9IDA7XG5cdGlmIChuYXRpdmVEaXNwbGF5KSB7XG5cdFx0dyA9IG5hdGl2ZURpc3BsYXkud2luZG93V2lkdGhDc3MgfHwgbmF0aXZlRGlzcGxheS5kaXNwbGF5V2lkdGhDc3M7XG5cdFx0aCA9IG5hdGl2ZURpc3BsYXkud2luZG93SGVpZ2h0Q3NzIHx8IG5hdGl2ZURpc3BsYXkuZGlzcGxheUhlaWdodENzcztcblx0fSBlbHNlIGlmICh0eXBlb2Ygc2NyZWVuICE9PSBcInVuZGVmaW5lZFwiKSB7XG5cdFx0Y29uc3Qgc3cgPSBOdW1iZXIoc2NyZWVuLndpZHRoKSB8fCAwO1xuXHRcdGNvbnN0IHNoID0gTnVtYmVyKHNjcmVlbi5oZWlnaHQpIHx8IDA7XG5cdFx0Y29uc3QgYXcgPSBOdW1iZXIoc2NyZWVuLmF2YWlsV2lkdGgpIHx8IDA7XG5cdFx0Y29uc3QgYWggPSBOdW1iZXIoc2NyZWVuLmF2YWlsSGVpZ2h0KSB8fCAwO1xuXHRcdHcgPSBNYXRoLm1heCh3LCBzdywgYXcpO1xuXHRcdGggPSBNYXRoLm1heChoLCBzaCwgYWgpO1xuXHR9XG5cdGlmICghdyAmJiAhaCkgcmV0dXJuIHtcblx0XHR3aWR0aDogMCxcblx0XHRoZWlnaHQ6IDBcblx0fTtcblx0Y29uc3QgbGFuZHNjYXBlID0gaXNMYW5kc2NhcGUoKTtcblx0Y29uc3QgYm94TGFuZHNjYXBlID0gdyA+IDAgJiYgaCA+IDAgJiYgdyA+IGg7XG5cdGlmIChsYW5kc2NhcGUgJiYgdyA+IDAgJiYgaCA+IDAgJiYgdyA8IGgpIHJldHVybiB7XG5cdFx0d2lkdGg6IGgsXG5cdFx0aGVpZ2h0OiB3XG5cdH07XG5cdGlmICghbGFuZHNjYXBlICYmIGJveExhbmRzY2FwZSkgcmV0dXJuIHtcblx0XHR3aWR0aDogaCxcblx0XHRoZWlnaHQ6IHdcblx0fTtcblx0cmV0dXJuIHtcblx0XHR3aWR0aDogdyB8fCBoLFxuXHRcdGhlaWdodDogaCB8fCB3XG5cdH07XG59O1xudmFyIGNsYW1wVG9QaHlzaWNhbCA9ICh3aWR0aCwgaGVpZ2h0KSA9PiB7XG5cdGNvbnN0IHBoeXMgPSByZWFkUGh5c2ljYWxTY3JlZW4oKTtcblx0Y29uc3QgaW5uZXJXID0gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiA/IE51bWJlcih3aW5kb3cuaW5uZXJXaWR0aCkgfHwgMCA6IDA7XG5cdGNvbnN0IGlubmVySCA9IHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgPyBOdW1iZXIod2luZG93LmlubmVySGVpZ2h0KSB8fCAwIDogMDtcblx0Y29uc3Qgcm9vdCA9IHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIiA/IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudCA6IG51bGw7XG5cdGNvbnN0IGNsaWVudFcgPSBOdW1iZXIocm9vdD8uY2xpZW50V2lkdGgpIHx8IDA7XG5cdGNvbnN0IGNsaWVudEggPSBOdW1iZXIocm9vdD8uY2xpZW50SGVpZ2h0KSB8fCAwO1xuXHRjb25zdCBjYXBXID0gTWF0aC5tYXgocGh5cy53aWR0aCwgaW5uZXJXLCBjbGllbnRXKTtcblx0Y29uc3QgY2FwSCA9IE1hdGgubWF4KHBoeXMuaGVpZ2h0LCBpbm5lckgsIGNsaWVudEgpO1xuXHRyZXR1cm4ge1xuXHRcdHdpZHRoOiBjYXBXID4gMCA/IE1hdGgubWluKHdpZHRoLCBjYXBXKSA6IHdpZHRoLFxuXHRcdGhlaWdodDogY2FwSCA+IDAgPyBNYXRoLm1pbihoZWlnaHQsIGNhcEgpIDogaGVpZ2h0XG5cdH07XG59O1xudmFyIGNyZWF0ZUZpeGVkT3ZlcmxheVZpZXdwb3J0ID0gKHdpZHRoLCBoZWlnaHQsIGxlZnQgPSAwLCB0b3AgPSAwKSA9PiB7XG5cdGNvbnN0IHNhZmVXaWR0aCA9IE1hdGgubWF4KDAsIE51bWJlcih3aWR0aCkgfHwgMCk7XG5cdGNvbnN0IHNhZmVIZWlnaHQgPSBNYXRoLm1heCgwLCBOdW1iZXIoaGVpZ2h0KSB8fCAwKTtcblx0Y29uc3Qgc2FmZUxlZnQgPSBOdW1iZXIobGVmdCkgfHwgMDtcblx0Y29uc3Qgc2FmZVRvcCA9IE51bWJlcih0b3ApIHx8IDA7XG5cdHJldHVybiB7XG5cdFx0bGVmdDogc2FmZUxlZnQsXG5cdFx0dG9wOiBzYWZlVG9wLFxuXHRcdHJpZ2h0OiBzYWZlTGVmdCArIHNhZmVXaWR0aCxcblx0XHRib3R0b206IHNhZmVUb3AgKyBzYWZlSGVpZ2h0LFxuXHRcdHdpZHRoOiBzYWZlV2lkdGgsXG5cdFx0aGVpZ2h0OiBzYWZlSGVpZ2h0XG5cdH07XG59O1xudmFyIHJlYWRGaXhlZE92ZXJsYXlWaWV3cG9ydCA9ICgpID0+IHtcblx0aWYgKHR5cGVvZiB3aW5kb3cgPT09IFwidW5kZWZpbmVkXCIpIHJldHVybiBjcmVhdGVGaXhlZE92ZXJsYXlWaWV3cG9ydCgwLCAwKTtcblx0Y29uc3Qgcm9vdCA9IHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIiA/IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudCA6IG51bGw7XG5cdHJldHVybiBjcmVhdGVGaXhlZE92ZXJsYXlWaWV3cG9ydChOdW1iZXIocm9vdD8uY2xpZW50V2lkdGgpIHx8IE51bWJlcih3aW5kb3cuaW5uZXJXaWR0aCkgfHwgMCwgTnVtYmVyKHJvb3Q/LmNsaWVudEhlaWdodCkgfHwgTnVtYmVyKHdpbmRvdy5pbm5lckhlaWdodCkgfHwgMCk7XG59O1xudmFyIHJlYWRMYXlvdXRWaWV3cG9ydCA9ICgpID0+IHtcblx0aWYgKHR5cGVvZiB3aW5kb3cgPT09IFwidW5kZWZpbmVkXCIpIHJldHVybiB7XG5cdFx0d2lkdGg6IDAsXG5cdFx0aGVpZ2h0OiAwLFxuXHRcdGtleWJvYXJkOiAwXG5cdH07XG5cdGNvbnN0IHZ2ID0gd2luZG93LnZpc3VhbFZpZXdwb3J0O1xuXHRjb25zdCBpbm5lclcgPSBOdW1iZXIod2luZG93LmlubmVyV2lkdGgpIHx8IDA7XG5cdGNvbnN0IGlubmVySCA9IE51bWJlcih3aW5kb3cuaW5uZXJIZWlnaHQpIHx8IDA7XG5cdGNvbnN0IHZ2VyA9IE51bWJlcih2dj8ud2lkdGgpIHx8IDA7XG5cdGNvbnN0IHZ2SCA9IE51bWJlcih2dj8uaGVpZ2h0KSB8fCAwO1xuXHRjb25zdCB2dlRvcCA9IE51bWJlcih2dj8ub2Zmc2V0VG9wKSB8fCAwO1xuXHRjb25zdCB2a0ggPSBOdW1iZXIodmlydHVhbEtleWJvYXJkKCk/LmJvdW5kaW5nQm94Py5oZWlnaHQpIHx8IDA7XG5cdGNvbnN0IHZ2T3ZlcmxhcCA9IGlubmVySCA+IDAgJiYgdnZIID4gMCA/IGlubmVySCAtIHZ2SCAtIHZ2VG9wIDogMDtcblx0Y29uc3QgY2FwSCA9IGNhcGFjaXRvcktleWJvYXJkSGVpZ2h0O1xuXHRjb25zdCBuYXRpdmVDYXAgPSBpc05hdGl2ZUNhcGFjaXRvckhvc3QoKTtcblx0bGV0IGtleWJvYXJkID0gY2FwSCA+PSBLRVlCT0FSRF9PVkVSTEFZX1BYID8gY2FwSCA6ICFuYXRpdmVDYXAgJiYgdmtIID49IEtFWUJPQVJEX09WRVJMQVlfUFggPyB2a0ggOiAhbmF0aXZlQ2FwICYmIHZ2T3ZlcmxhcCA+PSBLRVlCT0FSRF9PVkVSTEFZX1BYID8gdnZPdmVybGFwIDogMDtcblx0Y29uc3QgY2FuZGlkYXRlVyA9IE1hdGgubWF4KGlubmVyVywgdnZXKTtcblx0Y29uc3QgY2FuZGlkYXRlSCA9IE1hdGgubWF4KGlubmVySCwgdnZIICsgdnZUb3AsIGtleWJvYXJkID4gMCA/IHZ2SCArIGtleWJvYXJkIDogMCk7XG5cdGNvbnN0IG9yaWVudCA9IGlzTGFuZHNjYXBlKCkgPyBcImxcIiA6IFwicFwiO1xuXHRpZiAob3JpZW50ICE9PSBsYXlvdXRMb2NrT3JpZW50KSB7XG5cdFx0bGF5b3V0TG9ja09yaWVudCA9IG9yaWVudDtcblx0XHRsYXlvdXRMb2NrVyA9IDA7XG5cdFx0bGF5b3V0TG9ja0ggPSAwO1xuXHR9XG5cdGNvbnN0IHdpZHRoU3RhYmxlID0gbGF5b3V0TG9ja1cgPD0gMCB8fCBNYXRoLmFicyhsYXlvdXRMb2NrVyAtIGNhbmRpZGF0ZVcpIDwgMzI7XG5cdGNvbnN0IGVkaXRhYmxlRm9jdXNlZCA9IGlzSW1lVGFyZ2V0KGRlZXBBY3RpdmVFbGVtZW50KCkpIHx8IGlzSW1lVGFyZ2V0KGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQpO1xuXHRsZXQgY29hcnNlUG9pbnRlciA9IGZhbHNlO1xuXHR0cnkge1xuXHRcdGNvYXJzZVBvaW50ZXIgPSB0eXBlb2YgbWF0Y2hNZWRpYSA9PT0gXCJmdW5jdGlvblwiICYmIG1hdGNoTWVkaWEoXCIocG9pbnRlcjogY29hcnNlKVwiKS5tYXRjaGVzO1xuXHR9IGNhdGNoIHtcblx0XHRjb2Fyc2VQb2ludGVyID0gZmFsc2U7XG5cdH1cblx0Y29uc3Qgc3VkZGVuU2hyaW5rID0gIW5hdGl2ZUNhcCAmJiB3aWR0aFN0YWJsZSAmJiAoZWRpdGFibGVGb2N1c2VkIHx8IGNvYXJzZVBvaW50ZXIpICYmIGxheW91dExvY2tIID4gMCAmJiBsYXlvdXRMb2NrSCAtIGNhbmRpZGF0ZUggPj0gS0VZQk9BUkRfT1ZFUkxBWV9QWDtcblx0aWYgKGtleWJvYXJkIDwgS0VZQk9BUkRfT1ZFUkxBWV9QWCAmJiBzdWRkZW5TaHJpbmspIHtcblx0XHRjb25zdCBzaHJpbmsgPSBNYXRoLm1heCgwLCBsYXlvdXRMb2NrSCAtIGNhbmRpZGF0ZUgsIGxheW91dExvY2tIIC0gKHZ2SCArIHZ2VG9wKSk7XG5cdFx0aWYgKHNocmluayA+PSBLRVlCT0FSRF9PVkVSTEFZX1BYKSBrZXlib2FyZCA9IHNocmluaztcblx0fVxuXHRjb25zdCBleHBhbmRlZFNlbGVjdGlvbiA9ICFpc0NvbGxhcHNlZENhcmV0KCk7XG5cdGlmIChleHBhbmRlZFNlbGVjdGlvbiAmJiBsYXN0U3RhYmxlS2V5Ym9hcmQgPj0gS0VZQk9BUkRfT1ZFUkxBWV9QWCkga2V5Ym9hcmQgPSBsYXN0U3RhYmxlS2V5Ym9hcmQ7XG5cdGVsc2UgaWYgKGtleWJvYXJkID49IEtFWUJPQVJEX09WRVJMQVlfUFgpIGxhc3RTdGFibGVLZXlib2FyZCA9IGtleWJvYXJkO1xuXHRlbHNlIGlmICghaXNJbWVUYXJnZXQoZGVlcEFjdGl2ZUVsZW1lbnQoKSkgJiYgIWlzSW1lVGFyZ2V0KGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQpKSBsYXN0U3RhYmxlS2V5Ym9hcmQgPSAwO1xuXHRpZiAoIShrZXlib2FyZCA+IDAgfHwgaXNJbWVUYXJnZXQoZGVlcEFjdGl2ZUVsZW1lbnQoKSkgfHwgaXNJbWVUYXJnZXQoZG9jdW1lbnQuYWN0aXZlRWxlbWVudCkgfHwgc3VkZGVuU2hyaW5rIHx8IGV4cGFuZGVkU2VsZWN0aW9uKSkge1xuXHRcdGxheW91dExvY2tXID0gY2FuZGlkYXRlVztcblx0XHRsYXlvdXRMb2NrSCA9IGNhbmRpZGF0ZUg7XG5cdH0gZWxzZSB7XG5cdFx0bGF5b3V0TG9ja1cgPSBNYXRoLm1heChjYW5kaWRhdGVXLCBsYXlvdXRMb2NrVyk7XG5cdFx0bGF5b3V0TG9ja0ggPSBNYXRoLm1heChjYW5kaWRhdGVILCBsYXlvdXRMb2NrSCk7XG5cdH1cblx0Y29uc3QgbG9ja2VkID0gY2xhbXBUb1BoeXNpY2FsKGxheW91dExvY2tXIHx8IGNhbmRpZGF0ZVcsIGxheW91dExvY2tIIHx8IGNhbmRpZGF0ZUgpO1xuXHRsYXlvdXRMb2NrVyA9IGxvY2tlZC53aWR0aDtcblx0bGF5b3V0TG9ja0ggPSBsb2NrZWQuaGVpZ2h0O1xuXHRjb25zdCBrYiA9IGxvY2tlZC5oZWlnaHQgPiAwID8gTWF0aC5taW4oa2V5Ym9hcmQsIGxvY2tlZC5oZWlnaHQpIDoga2V5Ym9hcmQ7XG5cdHJldHVybiB7XG5cdFx0d2lkdGg6IGxvY2tlZC53aWR0aCxcblx0XHRoZWlnaHQ6IGxvY2tlZC5oZWlnaHQsXG5cdFx0a2V5Ym9hcmQ6IGtiXG5cdH07XG59O1xudmFyIGlzSW1lQ2hyb21lTG9jayA9IChlbCkgPT4ge1xuXHRjb25zdCB0YWcgPSBlbC50YWdOYW1lO1xuXHRpZiAodGFnID09PSBcIkhUTUxcIiB8fCB0YWcgPT09IFwiQk9EWVwiKSByZXR1cm4gdHJ1ZTtcblx0aWYgKHRhZyA9PT0gXCJDVy1SQVctRURJVE9SXCIgfHwgdGFnID09PSBcIkNXLVZJRVctVklFV0VSXCIgfHwgdGFnID09PSBcIkNXLU1BUktET1dOLVZJRVctRlJBTUVcIiB8fCB0YWcgPT09IFwiQ1ctTUFSS0RPV04tVE9PTEJBUi1GUkFNRVwiKSByZXR1cm4gdHJ1ZTtcblx0Y29uc3QgY2xzID0gZWwuY2xhc3NMaXN0O1xuXHRyZXR1cm4gY2xzLmNvbnRhaW5zKFwiYXBwLXNoZWxsXCIpIHx8IGNscy5jb250YWlucyhcImFwcC1zaGVsbF9fdmlld3BvcnRcIikgfHwgY2xzLmNvbnRhaW5zKFwiYXBwLXNoZWxsX19uYXZcIikgfHwgY2xzLmNvbnRhaW5zKFwiZW52LXNoZWxsLXJvb3RcIikgfHwgY2xzLmNvbnRhaW5zKFwiZW52LXNoZWxsLXdvcmtzcGFjZVwiKSB8fCBjbHMuY29udGFpbnMoXCJlbnYtc2hlbGwtY2hyb21lXCIpIHx8IGNscy5jb250YWlucyhcImVudi11aS13aW5kb3dcIikgfHwgY2xzLmNvbnRhaW5zKFwiZW52LXVpLXdpbmRvd19fYm9keVwiKSB8fCBjbHMuY29udGFpbnMoXCJ3Zi1mcmFtZVwiKSB8fCBjbHMuY29udGFpbnMoXCJ1aS13aW5kb3dcIikgfHwgY2xzLmNvbnRhaW5zKFwidmlldy12aWV3ZXJcIikgfHwgY2xzLmNvbnRhaW5zKFwidmlldy12aWV3ZXJfX3Rvb2xiYXJcIikgfHwgY2xzLmNvbnRhaW5zKFwidmlldy12aWV3ZXJfX2Nocm9tZVwiKSB8fCBjbHMuY29udGFpbnMoXCJ2aWV3LXZpZXdlcl9fY29udGVudFwiKSB8fCBjbHMuY29udGFpbnMoXCJjdy12aWV3LXZpZXdlci1zaGVsbFwiKSB8fCBjbHMuY29udGFpbnMoXCJjdy1tYXJrZG93bi12aWV3LWZyYW1lXCIpIHx8IGNscy5jb250YWlucyhcImN3LXZpZXctdmlld2VyX19zbG90LXJhd1wiKTtcbn07XG52YXIgcGFyZW50T2YgPSAoZWwpID0+IHtcblx0aWYgKCFlbCkgcmV0dXJuIG51bGw7XG5cdGlmIChlbC5wYXJlbnRFbGVtZW50KSByZXR1cm4gZWwucGFyZW50RWxlbWVudDtcblx0Y29uc3Qgcm9vdCA9IGVsLmdldFJvb3ROb2RlKCk7XG5cdHJldHVybiByb290IGluc3RhbmNlb2YgU2hhZG93Um9vdCA/IHJvb3QuaG9zdCA6IG51bGw7XG59O1xudmFyIGlzU2Nyb2xscG9ydCA9IChlbCkgPT4ge1xuXHRpZiAoaXNJbWVDaHJvbWVMb2NrKGVsKSkgcmV0dXJuIGZhbHNlO1xuXHRjb25zdCBzdHlsZSA9IGdldENvbXB1dGVkU3R5bGUoZWwpO1xuXHRjb25zdCBveSA9IHN0eWxlLm92ZXJmbG93WSB8fCBzdHlsZS5vdmVyZmxvd0Jsb2NrO1xuXHRpZiAob3kgIT09IFwiYXV0b1wiICYmIG95ICE9PSBcInNjcm9sbFwiKSByZXR1cm4gZmFsc2U7XG5cdHJldHVybiBlbC5zY3JvbGxIZWlnaHQgPiBlbC5jbGllbnRIZWlnaHQgKyAxO1xufTtcbnZhciBmaW5kUmF3RWRpdG9yU2Nyb2xscG9ydCA9IChzdGFydCkgPT4ge1xuXHRsZXQgbm9kZSA9IHN0YXJ0O1xuXHR3aGlsZSAobm9kZSkge1xuXHRcdGlmIChub2RlIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgJiYgbm9kZS5jbGFzc0xpc3QuY29udGFpbnMoXCJjdy1yYXctZWRpdG9yX19zY3JvbGxcIikpIHJldHVybiBub2RlO1xuXHRcdGlmIChub2RlIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgJiYgbm9kZS5sb2NhbE5hbWUgPT09IFwiY3ctcmF3LWVkaXRvclwiKSB7XG5cdFx0XHRjb25zdCBpbm5lciA9IG5vZGUuc2hhZG93Um9vdD8ucXVlcnlTZWxlY3RvcihcIi5jdy1yYXctZWRpdG9yX19zY3JvbGxcIik7XG5cdFx0XHRpZiAoaW5uZXIgaW5zdGFuY2VvZiBIVE1MRWxlbWVudCkgcmV0dXJuIGlubmVyO1xuXHRcdH1cblx0XHRjb25zdCByb290ID0gbm9kZS5nZXRSb290Tm9kZSgpO1xuXHRcdGlmIChyb290IGluc3RhbmNlb2YgU2hhZG93Um9vdCkge1xuXHRcdFx0Y29uc3QgaW5uZXIgPSByb290LnF1ZXJ5U2VsZWN0b3IoXCIuY3ctcmF3LWVkaXRvcl9fc2Nyb2xsXCIpO1xuXHRcdFx0aWYgKGlubmVyIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQpIHJldHVybiBpbm5lcjtcblx0XHR9XG5cdFx0bm9kZSA9IHBhcmVudE9mKG5vZGUpO1xuXHR9XG5cdHJldHVybiBudWxsO1xufTtcbnZhciBmaW5kSW1lU2Nyb2xscG9ydCA9IChzdGFydCkgPT4ge1xuXHRjb25zdCByYXcgPSBmaW5kUmF3RWRpdG9yU2Nyb2xscG9ydChzdGFydCk7XG5cdGlmIChyYXcpIHJldHVybiByYXc7XG5cdGxldCBub2RlID0gc3RhcnQ7XG5cdHdoaWxlIChub2RlKSB7XG5cdFx0aWYgKG5vZGUgaW5zdGFuY2VvZiBIVE1MRWxlbWVudCAmJiBpc1Njcm9sbHBvcnQobm9kZSkpIHJldHVybiBub2RlO1xuXHRcdG5vZGUgPSBwYXJlbnRPZihub2RlKTtcblx0fVxuXHRyZXR1cm4gbnVsbDtcbn07XG52YXIgcmVhZENhcmV0UmVjdCA9ICgpID0+IHtcblx0dHJ5IHtcblx0XHRjb25zdCBzZWwgPSBkb2N1bWVudC5nZXRTZWxlY3Rpb24oKTtcblx0XHRpZiAoc2VsPy5yYW5nZUNvdW50KSB7XG5cdFx0XHRjb25zdCByYW5nZSA9IHNlbC5nZXRSYW5nZUF0KDApO1xuXHRcdFx0Y29uc3QgcmVjdHMgPSByYW5nZS5nZXRDbGllbnRSZWN0cygpO1xuXHRcdFx0Y29uc3QgcmVjdCA9IHJlY3RzLmxlbmd0aCA/IHJlY3RzW3JlY3RzLmxlbmd0aCAtIDFdIDogcmFuZ2UuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG5cdFx0XHRpZiAocmVjdCAmJiAocmVjdC5oZWlnaHQgfHwgcmVjdC53aWR0aCB8fCByZWN0LnRvcCB8fCByZWN0LmJvdHRvbSkpIHJldHVybiByZWN0O1xuXHRcdH1cblx0fSBjYXRjaCB7fVxuXHRjb25zdCBlbCA9IGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQ7XG5cdHJldHVybiBlbCBpbnN0YW5jZW9mIEhUTUxFbGVtZW50ID8gZWwuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkgOiBudWxsO1xufTtcbnZhciBwaW5JbWVDYXJldEluU2Nyb2xscG9ydCA9ICgpID0+IHtcblx0Y29uc3QgYWN0aXZlID0gZGVlcEFjdGl2ZUVsZW1lbnQoKTtcblx0aWYgKCFpc0ltZVRhcmdldChhY3RpdmUpICYmICFpc0ltZVRhcmdldChkb2N1bWVudC5hY3RpdmVFbGVtZW50KSkgcmV0dXJuO1xuXHRpZiAoIWlzQ29sbGFwc2VkQ2FyZXQoKSkgcmV0dXJuO1xuXHRjb25zdCBrZXlib2FyZCA9IHJlYWRMYXlvdXRWaWV3cG9ydCgpLmtleWJvYXJkO1xuXHRjb25zdCB2diA9IHdpbmRvdy52aXN1YWxWaWV3cG9ydDtcblx0Y29uc3QgdmlzaWJsZUJvdHRvbSA9IChOdW1iZXIodnY/LmhlaWdodCkgfHwgTnVtYmVyKHdpbmRvdy5pbm5lckhlaWdodCkgfHwgMCkgLSBNYXRoLm1heCg4LCBrZXlib2FyZCA/IDEyIDogMCk7XG5cdGlmICh2aXNpYmxlQm90dG9tIDw9IDApIHJldHVybjtcblx0Y29uc3QgcmVjdCA9IHJlYWRDYXJldFJlY3QoKTtcblx0aWYgKCFyZWN0KSByZXR1cm47XG5cdGNvbnN0IG92ZXJmbG93ID0gcmVjdC5ib3R0b20gLSB2aXNpYmxlQm90dG9tO1xuXHRpZiAob3ZlcmZsb3cgPD0gMSkgcmV0dXJuO1xuXHRjb25zdCBwb3J0ID0gZmluZEltZVNjcm9sbHBvcnQoYWN0aXZlKSB8fCBmaW5kSW1lU2Nyb2xscG9ydChkb2N1bWVudC5hY3RpdmVFbGVtZW50KTtcblx0aWYgKHBvcnQpIHBvcnQuc2Nyb2xsVG9wICs9IG92ZXJmbG93O1xufTtcbnZhciBwaW5WaXN1YWxWaWV3cG9ydCA9ICgpID0+IHtcblx0Y29uc3QgdnYgPSB3aW5kb3cudmlzdWFsVmlld3BvcnQ7XG5cdGlmICghdnYpIHJldHVybjtcblx0Y29uc3QgdG9wID0gTnVtYmVyKHZ2Lm9mZnNldFRvcCkgfHwgMDtcblx0Y29uc3QgbGVmdCA9IE51bWJlcih2di5vZmZzZXRMZWZ0KSB8fCAwO1xuXHRpZiAoIXRvcCAmJiAhbGVmdCkgcmV0dXJuO1xuXHR0cnkge1xuXHRcdHZ2LnNjcm9sbFRvKHtcblx0XHRcdGxlZnQ6IDAsXG5cdFx0XHR0b3A6IDAsXG5cdFx0XHRiZWhhdmlvcjogXCJpbnN0YW50XCJcblx0XHR9KTtcblx0fSBjYXRjaCB7XG5cdFx0dHJ5IHtcblx0XHRcdHZ2LnNjcm9sbFRvPy4oMCwgMCk7XG5cdFx0fSBjYXRjaCB7fVxuXHR9XG59O1xudmFyIG92ZXJsYXlQaW5uaW5nID0gZmFsc2U7XG52YXIgcmVzZXRDaHJvbWVTY3JvbGwgPSAoc3RhcnQpID0+IHtcblx0Y29uc3QgcG9ydCA9IGZpbmRJbWVTY3JvbGxwb3J0KHN0YXJ0KTtcblx0bGV0IG5vZGUgPSBzdGFydDtcblx0d2hpbGUgKG5vZGUpIHtcblx0XHRpZiAobm9kZSBpbnN0YW5jZW9mIEhUTUxFbGVtZW50ICYmIG5vZGUgIT09IHBvcnQgJiYgaXNJbWVDaHJvbWVMb2NrKG5vZGUpKSB7XG5cdFx0XHRpZiAobm9kZS5zY3JvbGxUb3AgfHwgbm9kZS5zY3JvbGxMZWZ0KSB7XG5cdFx0XHRcdG5vZGUuc2Nyb2xsVG9wID0gMDtcblx0XHRcdFx0bm9kZS5zY3JvbGxMZWZ0ID0gMDtcblx0XHRcdH1cblx0XHR9XG5cdFx0bm9kZSA9IHBhcmVudE9mKG5vZGUpO1xuXHR9XG59O1xudmFyIHBpbk92ZXJsYXlTY3JvbGwgPSAoKSA9PiB7XG5cdGlmICh0eXBlb2Ygd2luZG93ID09PSBcInVuZGVmaW5lZFwiIHx8IG92ZXJsYXlQaW5uaW5nKSByZXR1cm47XG5cdGNvbnN0IGFjdGl2ZSA9IGRlZXBBY3RpdmVFbGVtZW50KCk7XG5cdGNvbnN0IGNhcCA9IGlzTmF0aXZlQ2FwYWNpdG9ySG9zdCgpO1xuXHRjb25zdCByYXcgPSBCb29sZWFuKGZpbmRSYXdFZGl0b3JTY3JvbGxwb3J0KGFjdGl2ZSkgfHwgZmluZFJhd0VkaXRvclNjcm9sbHBvcnQoZG9jdW1lbnQuYWN0aXZlRWxlbWVudCkpO1xuXHRjb25zdCBpbWUgPSByZWFkTGF5b3V0Vmlld3BvcnQoKS5rZXlib2FyZCA+IDAgfHwgaXNJbWVUYXJnZXQoYWN0aXZlKSB8fCBpc0ltZVRhcmdldChkb2N1bWVudC5hY3RpdmVFbGVtZW50KTtcblx0aWYgKCFpbWUgJiYgIWNhcCkgcmV0dXJuO1xuXHRvdmVybGF5UGlubmluZyA9IHRydWU7XG5cdHRyeSB7XG5cdFx0cGluVmlzdWFsVmlld3BvcnQoKTtcblx0XHRpZiAod2luZG93LnNjcm9sbFggfHwgd2luZG93LnNjcm9sbFkpIHdpbmRvdy5zY3JvbGxUbygwLCAwKTtcblx0XHRjb25zdCByb290ID0gZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50O1xuXHRcdGNvbnN0IGJvZHkgPSBkb2N1bWVudC5ib2R5O1xuXHRcdGlmIChyb290LnNjcm9sbFRvcCB8fCByb290LnNjcm9sbExlZnQpIHJvb3Quc2Nyb2xsVG8oMCwgMCk7XG5cdFx0aWYgKGJvZHkgJiYgKGJvZHkuc2Nyb2xsVG9wIHx8IGJvZHkuc2Nyb2xsTGVmdCkpIGJvZHkuc2Nyb2xsVG8oMCwgMCk7XG5cdFx0aWYgKHJhdyB8fCBpbWUgfHwgIWlzQ29sbGFwc2VkQ2FyZXQoKSkge1xuXHRcdFx0cmVzZXRDaHJvbWVTY3JvbGwoYWN0aXZlKTtcblx0XHRcdHJlc2V0Q2hyb21lU2Nyb2xsKGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQpO1xuXHRcdH1cblx0XHRpZiAoY2FwKSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFwiY3ctcmF3LWVkaXRvclwiKS5mb3JFYWNoKChob3N0KSA9PiB7XG5cdFx0XHRpZiAoaG9zdCBpbnN0YW5jZW9mIEhUTUxFbGVtZW50ICYmICFob3N0LmhpZGRlbikgcmVzZXRDaHJvbWVTY3JvbGwoaG9zdCk7XG5cdFx0fSk7XG5cdH0gZmluYWxseSB7XG5cdFx0b3ZlcmxheVBpbm5pbmcgPSBmYWxzZTtcblx0fVxufTtcbnZhciBzY3JvbGxJbnRvVmlld1BhdGNoZWQgPSBmYWxzZTtcbnZhciBwYXRjaEltZVNjcm9sbEludG9WaWV3ID0gKCkgPT4ge1xuXHRpZiAoc2Nyb2xsSW50b1ZpZXdQYXRjaGVkIHx8IHR5cGVvZiBFbGVtZW50ID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm47XG5cdHNjcm9sbEludG9WaWV3UGF0Y2hlZCA9IHRydWU7XG5cdGNvbnN0IG9yaWcgPSBFbGVtZW50LnByb3RvdHlwZS5zY3JvbGxJbnRvVmlldztcblx0RWxlbWVudC5wcm90b3R5cGUuc2Nyb2xsSW50b1ZpZXcgPSBmdW5jdGlvbihhcmcpIHtcblx0XHRjb25zdCBhY3RpdmUgPSBkZWVwQWN0aXZlRWxlbWVudCgpO1xuXHRcdGlmIChCb29sZWFuKGZpbmRSYXdFZGl0b3JTY3JvbGxwb3J0KHRoaXMpIHx8IGZpbmRSYXdFZGl0b3JTY3JvbGxwb3J0KGFjdGl2ZSkpIHx8IGlzSW1lVGFyZ2V0KGFjdGl2ZSkgJiYgIWlzQ29sbGFwc2VkQ2FyZXQoKSkge1xuXHRcdFx0aWYgKGlzTmF0aXZlQ2FwYWNpdG9ySG9zdCgpIHx8ICFpc0NvbGxhcHNlZENhcmV0KCkpIHtcblx0XHRcdFx0cGluSW1lQ2hyb21lKHsgY2FyZXQ6IHRydWUgfSk7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHR9XG5cdFx0aWYgKHRoaXMgaW5zdGFuY2VvZiBIVE1MRWxlbWVudCAmJiBpc0ltZUNocm9tZUxvY2sodGhpcykpIHJldHVybjtcblx0XHRyZXR1cm4gb3JpZy5jYWxsKHRoaXMsIGFyZyk7XG5cdH07XG59O1xudmFyIHBpbkltZUNocm9tZSA9IChvcHRzKSA9PiB7XG5cdHBpbk92ZXJsYXlTY3JvbGwoKTtcblx0aWYgKCFvcHRzPy5jYXJldCkgcmV0dXJuO1xuXHRyZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4ge1xuXHRcdHBpbk92ZXJsYXlTY3JvbGwoKTtcblx0XHRwaW5JbWVDYXJldEluU2Nyb2xscG9ydCgpO1xuXHR9KTtcbn07XG52YXIgcmVhZFZpcnR1YWxLZXlib2FyZEhlaWdodFB4ID0gKCkgPT4gdHlwZW9mIHdpbmRvdyA9PT0gXCJ1bmRlZmluZWRcIiA/IDAgOiByZWFkTGF5b3V0Vmlld3BvcnQoKS5rZXlib2FyZDtcbnZhciBnZXRBdmFpbFNpemUgPSAoKSA9PiB7XG5cdGVuc3VyZVZpcnR1YWxLZXlib2FyZE92ZXJsYXkoKTtcblx0Y29uc3QgdnYgPSB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiID8gd2luZG93LnZpc3VhbFZpZXdwb3J0IDogbnVsbDtcblx0Y29uc3QgbGF5b3V0ID0gcmVhZExheW91dFZpZXdwb3J0KCk7XG5cdGNvbnN0IHZ2QmxvY2sgPSB7XG5cdFx0XCItLXZ2LXdpZHRoXCI6IGAke3Z2Py53aWR0aCA/PyAodHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiA/IHdpbmRvdy5pbm5lcldpZHRoIDogMCl9cHhgLFxuXHRcdFwiLS12di1oZWlnaHRcIjogYCR7dnY/LmhlaWdodCA/PyAodHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiA/IHdpbmRvdy5pbm5lckhlaWdodCA6IDApfXB4YCxcblx0XHRcIi0tdnYtb2Zmc2V0LWxlZnRcIjogYCR7dnY/Lm9mZnNldExlZnQgPz8gMH1weGAsXG5cdFx0XCItLXZ2LW9mZnNldC10b3BcIjogYCR7dnY/Lm9mZnNldFRvcCA/PyAwfXB4YCxcblx0XHRcIi0tdnYtc2NhbGVcIjogU3RyaW5nKHZ2Py5zY2FsZSA/PyAxKSxcblx0XHRcIi0tbHYtd2lkdGhcIjogYCR7bGF5b3V0LndpZHRofXB4YCxcblx0XHRcIi0tbHYtaGVpZ2h0XCI6IGAke2xheW91dC5oZWlnaHR9cHhgLFxuXHRcdFwiLS1rZXlib2FyZC1vdmVybGF5LWhlaWdodFwiOiBgJHtsYXlvdXQua2V5Ym9hcmR9cHhgLFxuXHRcdFwiLS12aXJ0dWFsLWtleWJvYXJkLWhlaWdodFwiOiBgJHtsYXlvdXQua2V5Ym9hcmR9cHhgXG5cdH07XG5cdGlmICh0eXBlb2YgZG9jdW1lbnQgIT09IFwidW5kZWZpbmVkXCIpIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5yZW1vdmVBdHRyaWJ1dGUoXCJkYXRhLXZrLW9wZW5cIik7XG5cdGlmICh0eXBlb2Ygc2NyZWVuICE9IFwidW5kZWZpbmVkXCIpIHtcblx0XHRjb25zdCBwaHlzID0gcmVhZFBoeXNpY2FsU2NyZWVuKCk7XG5cdFx0Y29uc3QgaW5uZXJXID0gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiA/IE51bWJlcih3aW5kb3cuaW5uZXJXaWR0aCkgfHwgMCA6IDA7XG5cdFx0Y29uc3QgaW5uZXJIID0gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiA/IE51bWJlcih3aW5kb3cuaW5uZXJIZWlnaHQpIHx8IDAgOiAwO1xuXHRcdGNvbnN0IHBhbmVXID0gTWF0aC5tYXgoaW5uZXJXLCBsYXlvdXQud2lkdGgpO1xuXHRcdGNvbnN0IHBhbmVIID0gTWF0aC5tYXgoaW5uZXJILCBsYXlvdXQuaGVpZ2h0KTtcblx0XHRjb25zdCB3aW5kb3dlZFcgPSAhbmF0aXZlRGlzcGxheSAmJiBwYW5lVyA+IDAgJiYgcGh5cy53aWR0aCA+IHBhbmVXICsgNjQ7XG5cdFx0Y29uc3Qgd2luZG93ZWRIID0gIW5hdGl2ZURpc3BsYXkgJiYgcGFuZUggPiAwICYmIHBoeXMuaGVpZ2h0ID4gcGFuZUggKyA2NDtcblx0XHRjb25zdCBjYXBXID0gd2luZG93ZWRXID8gcGFuZVcgOiBNYXRoLm1heChwaHlzLndpZHRoLCBwYW5lVyk7XG5cdFx0Y29uc3QgY2FwSCA9IHdpbmRvd2VkSCA/IHBhbmVIIDogTWF0aC5tYXgocGh5cy5oZWlnaHQsIHBhbmVIKTtcblx0XHRjb25zdCBzY3JlZW5XID0gY2FwVyA+IDAgPyBgJHtjYXBXfXB4YCA6IFwiMTAwbHZpXCI7XG5cdFx0Y29uc3Qgc2NyZWVuSCA9IGNhcEggPiAwID8gYCR7Y2FwSH1weGAgOiBcIjEwMGx2YlwiO1xuXHRcdGNvbnN0IGRlbnNpdHkgPSBuYXRpdmVEaXNwbGF5Py5kZW5zaXR5IHx8IE51bWJlcihkZXZpY2VQaXhlbFJhdGlvKSB8fCAxO1xuXHRcdGNvbnN0IG5hdGl2ZVNjYWxlID0gbmF0aXZlRGlzcGxheSA/IHtcblx0XHRcdFwiLS1uYXRpdmUtZGVuc2l0eVwiOiBTdHJpbmcobmF0aXZlRGlzcGxheS5kZW5zaXR5IHx8IGRlbnNpdHkpLFxuXHRcdFx0XCItLW5hdGl2ZS1kcGlcIjogU3RyaW5nKG5hdGl2ZURpc3BsYXkuZGVuc2l0eURwaSB8fCAwKSxcblx0XHRcdFwiLS1uYXRpdmUtcHBpXCI6IFN0cmluZyhuYXRpdmVEaXNwbGF5LnBwaSB8fCAwKSxcblx0XHRcdFwiLS1uYXRpdmUteGRwaVwiOiBTdHJpbmcobmF0aXZlRGlzcGxheS54ZHBpIHx8IDApLFxuXHRcdFx0XCItLW5hdGl2ZS15ZHBpXCI6IFN0cmluZyhuYXRpdmVEaXNwbGF5LnlkcGkgfHwgMCksXG5cdFx0XHRcIi0tbmF0aXZlLWZvbnQtc2NhbGVcIjogU3RyaW5nKG5hdGl2ZURpc3BsYXkuZm9udFNjYWxlIHx8IDEpXG5cdFx0fSA6IHt9O1xuXHRcdHJldHVybiB7XG5cdFx0XHRcIi0tc2NyZWVuLXdpZHRoXCI6IHNjcmVlblcsXG5cdFx0XHRcIi0tc2NyZWVuLWhlaWdodFwiOiBzY3JlZW5ILFxuXHRcdFx0XCItLWF2YWlsLXdpZHRoXCI6IHNjcmVlblcsXG5cdFx0XHRcIi0tYXZhaWwtaGVpZ2h0XCI6IHNjcmVlbkgsXG5cdFx0XHRcIi0tdmlldy1oZWlnaHRcIjogYCR7bGF5b3V0LmhlaWdodH1weGAsXG5cdFx0XHRcIi0tcGl4ZWwtcmF0aW9cIjogU3RyaW5nKGRlbnNpdHkpLFxuXHRcdFx0Li4ubmF0aXZlU2NhbGUsXG5cdFx0XHQuLi52dkJsb2NrXG5cdFx0fTtcblx0fVxuXHRyZXR1cm4ge1xuXHRcdFwiLS1zY3JlZW4td2lkdGhcIjogXCIxMDBsdmlcIixcblx0XHRcIi0tc2NyZWVuLWhlaWdodFwiOiBcIjEwMGx2YlwiLFxuXHRcdFwiLS1hdmFpbC13aWR0aFwiOiBcIjEwMGx2aVwiLFxuXHRcdFwiLS1hdmFpbC1oZWlnaHRcIjogXCIxMDBsdmJcIixcblx0XHRcIi0tdmlldy1oZWlnaHRcIjogYCR7bGF5b3V0LmhlaWdodH1weGAsXG5cdFx0XCItLXBpeGVsLXJhdGlvXCI6IFwiMVwiLFxuXHRcdC4uLnZ2QmxvY2tcblx0fTtcbn07XG52YXIgYXZhaWxTaXplID0gZ2V0QXZhaWxTaXplKCk7XG52YXIgY2xhc3NlcyA9IFtbXCI6cm9vdCwgOmhvc3QsIDpzY29wZVwiLCBhdmFpbFNpemVdXTtcbnZhciBvcmllbnRhdGlvbk51bWJlck1hcCA9IHtcblx0XCJwb3J0cmFpdC1wcmltYXJ5XCI6IDAsXG5cdFwibGFuZHNjYXBlLXByaW1hcnlcIjogMSxcblx0XCJwb3J0cmFpdC1zZWNvbmRhcnlcIjogMixcblx0XCJsYW5kc2NhcGUtc2Vjb25kYXJ5XCI6IDNcbn07XG52YXIgdXBkYXRlVlAgPSAoZXYpID0+IHtcblx0Y29uc3QgcnVsZSA9IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudDtcblx0T2JqZWN0LmFzc2lnbihhdmFpbFNpemUsIGdldEF2YWlsU2l6ZSgpKTtcblx0T2JqZWN0LmVudHJpZXMoYXZhaWxTaXplKS5mb3JFYWNoKChbcHJvcE5hbWUsIHByb3BWYWx1ZV0pID0+IHtcblx0XHRjb25zdCBleGlzdHMgPSBydWxlPy5zdHlsZT8uZ2V0UHJvcGVydHlWYWx1ZShwcm9wTmFtZSk7XG5cdFx0aWYgKCFleGlzdHMgfHwgZXhpc3RzICE9IHByb3BWYWx1ZSkgcnVsZT8uc3R5bGU/LnNldFByb3BlcnR5Py4ocHJvcE5hbWUsIHByb3BWYWx1ZSB8fCBcIlwiLCBcIlwiKTtcblx0fSk7XG5cdGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zdHlsZS5zZXRQcm9wZXJ0eShcIi0tb3JpZW50YXRpb24tc2Vjb25kYXJ5XCIsIHNjcmVlbj8ub3JpZW50YXRpb24/LnR5cGU/LmVuZHNXaXRoPy4oXCJzZWNvbmRhcnlcIikgPyBcIjFcIiA6IFwiMFwiKTtcbn07XG52YXIgZ2V0Q29ycmVjdE9yaWVudGF0aW9uID0gKCkgPT4ge1xuXHRsZXQgb3JpZW50YXRpb25UeXBlID0gc2NyZWVuPy5vcmllbnRhdGlvbj8udHlwZSB8fCBcInBvcnRyYWl0LXByaW1hcnlcIjtcblx0aWYgKCFnbG9iYWxUaGlzLm1hdGNoTWVkaWEoXCIoKGRpc3BsYXktbW9kZTogZnVsbHNjcmVlbikgb3IgKGRpc3BsYXktbW9kZTogc3RhbmRhbG9uZSkgb3IgKGRpc3BsYXktbW9kZTogd2luZG93LWNvbnRyb2xzLW92ZXJsYXkpKVwiKS5tYXRjaGVzKSB7XG5cdFx0aWYgKG1hdGNoTWVkaWEoXCIob3JpZW50YXRpb246IHBvcnRyYWl0KVwiKS5tYXRjaGVzKSBvcmllbnRhdGlvblR5cGUgPSBvcmllbnRhdGlvblR5cGUucmVwbGFjZShcImxhbmRzY2FwZVwiLCBcInBvcnRyYWl0XCIpO1xuXHRcdGVsc2UgaWYgKG1hdGNoTWVkaWEoXCIob3JpZW50YXRpb246IGxhbmRzY2FwZSlcIikubWF0Y2hlcykgb3JpZW50YXRpb25UeXBlID0gb3JpZW50YXRpb25UeXBlLnJlcGxhY2UoXCJwb3J0cmFpdFwiLCBcImxhbmRzY2FwZVwiKTtcblx0fVxuXHRyZXR1cm4gb3JpZW50YXRpb25UeXBlO1xufTtcbnZhciBwYXNzaXZlT3B0cyQxID0geyBwYXNzaXZlOiB0cnVlIH07XG52YXIgYXBwbHlDYXBhY2l0b3JLZXlib2FyZEhlaWdodCA9IChyYXcpID0+IHtcblx0Y29uc3QgbmV4dCA9IE51bWJlcihyYXcpIHx8IDA7XG5cdGlmIChuZXh0ID4gMCkgY2FwYWNpdG9yS2V5Ym9hcmRIZWlnaHQgPSBuZXh0O1xuXHR1cGRhdGVWUCgpO1xuXHRwaW5JbWVDaHJvbWUoeyBjYXJldDogdHJ1ZSB9KTtcbn07XG52YXIgY2xlYXJDYXBhY2l0b3JLZXlib2FyZEhlaWdodCA9ICgpID0+IHtcblx0Y2FwYWNpdG9yS2V5Ym9hcmRIZWlnaHQgPSAwO1xuXHR1cGRhdGVWUCgpO1xufTtcbnZhciBiaW5kV2luZG93S2V5Ym9hcmRFdmVudHMgPSAoKSA9PiB7XG5cdGlmICh3aW5kb3dLZXlib2FyZEJvdW5kIHx8IHR5cGVvZiB3aW5kb3cgPT09IFwidW5kZWZpbmVkXCIpIHJldHVybjtcblx0d2luZG93S2V5Ym9hcmRCb3VuZCA9IHRydWU7XG5cdGNvbnN0IG9uU2hvdyA9IChldikgPT4ge1xuXHRcdGNvbnN0IGUgPSBldjtcblx0XHRjb25zdCBkZXRhaWwgPSBlLmRldGFpbDtcblx0XHRjb25zdCBmcm9tRGV0YWlsID0gdHlwZW9mIGRldGFpbCA9PT0gXCJzdHJpbmdcIiA/ICgoKSA9PiB7XG5cdFx0XHR0cnkge1xuXHRcdFx0XHRyZXR1cm4gSlNPTi5wYXJzZShkZXRhaWwpPy5rZXlib2FyZEhlaWdodDtcblx0XHRcdH0gY2F0Y2gge1xuXHRcdFx0XHRyZXR1cm4gMDtcblx0XHRcdH1cblx0XHR9KSgpIDogZGV0YWlsPy5rZXlib2FyZEhlaWdodDtcblx0XHRhcHBseUNhcGFjaXRvcktleWJvYXJkSGVpZ2h0KGUua2V5Ym9hcmRIZWlnaHQgPz8gZnJvbURldGFpbCk7XG5cdH07XG5cdHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwia2V5Ym9hcmRXaWxsU2hvd1wiLCBvblNob3cpO1xuXHR3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcImtleWJvYXJkRGlkU2hvd1wiLCBvblNob3cpO1xuXHR3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcImtleWJvYXJkV2lsbEhpZGVcIiwgY2xlYXJDYXBhY2l0b3JLZXlib2FyZEhlaWdodCk7XG5cdHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwia2V5Ym9hcmREaWRIaWRlXCIsIGNsZWFyQ2FwYWNpdG9yS2V5Ym9hcmRIZWlnaHQpO1xufTtcbnZhciBiaW5kQ2FwYWNpdG9yS2V5Ym9hcmQgPSAoKSA9PiB7XG5cdGJpbmRXaW5kb3dLZXlib2FyZEV2ZW50cygpO1xuXHRpZiAoY2FwYWNpdG9yS2V5Ym9hcmRCb3VuZCB8fCB0eXBlb2YgZ2xvYmFsVGhpcyA9PT0gXCJ1bmRlZmluZWRcIikgcmV0dXJuO1xuXHRjb25zdCBjYXAgPSBnbG9iYWxUaGlzLkNhcGFjaXRvcjtcblx0Y29uc3QgS2V5Ym9hcmQgPSBjYXA/LlBsdWdpbnM/LktleWJvYXJkO1xuXHRpZiAoIUtleWJvYXJkPy5hZGRMaXN0ZW5lcikgcmV0dXJuO1xuXHRpZiAodHlwZW9mIGNhcC5pc05hdGl2ZVBsYXRmb3JtID09PSBcImZ1bmN0aW9uXCIgJiYgIWNhcC5pc05hdGl2ZVBsYXRmb3JtKCkpIHJldHVybjtcblx0Y2FwYWNpdG9yS2V5Ym9hcmRCb3VuZCA9IHRydWU7XG5cdHRyeSB7XG5cdFx0S2V5Ym9hcmQuc2V0U2Nyb2xsPy4oeyBpc0Rpc2FibGVkOiB0cnVlIH0pO1xuXHR9IGNhdGNoIHt9XG5cdHRyeSB7XG5cdFx0S2V5Ym9hcmQuc2V0UmVzaXplTW9kZT8uKHsgbW9kZTogXCJub25lXCIgfSk7XG5cdH0gY2F0Y2gge31cblx0S2V5Ym9hcmQuYWRkTGlzdGVuZXIoXCJrZXlib2FyZFdpbGxTaG93XCIsIChpbmZvKSA9PiBhcHBseUNhcGFjaXRvcktleWJvYXJkSGVpZ2h0KGluZm8/LmtleWJvYXJkSGVpZ2h0KSk7XG5cdEtleWJvYXJkLmFkZExpc3RlbmVyKFwia2V5Ym9hcmREaWRTaG93XCIsIChpbmZvKSA9PiBhcHBseUNhcGFjaXRvcktleWJvYXJkSGVpZ2h0KGluZm8/LmtleWJvYXJkSGVpZ2h0KSk7XG5cdEtleWJvYXJkLmFkZExpc3RlbmVyKFwia2V5Ym9hcmRXaWxsSGlkZVwiLCBjbGVhckNhcGFjaXRvcktleWJvYXJkSGVpZ2h0KTtcblx0S2V5Ym9hcmQuYWRkTGlzdGVuZXIoXCJrZXlib2FyZERpZEhpZGVcIiwgY2xlYXJDYXBhY2l0b3JLZXlib2FyZEhlaWdodCk7XG59O1xudmFyIGVuc3VyZVZpZXdwb3J0VHJhY2tpbmcgPSAoKSA9PiB7XG5cdGlmICh2aWV3cG9ydFRyYWNraW5nU3RhcnRlZCB8fCB0eXBlb2Ygd2luZG93ID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm47XG5cdHZpZXdwb3J0VHJhY2tpbmdTdGFydGVkID0gdHJ1ZTtcblx0YmluZENhcGFjaXRvcktleWJvYXJkKCk7XG5cdGJpbmROYXRpdmVEaXNwbGF5KCk7XG5cdHdoZW5BbnlTY3JlZW5DaGFuZ2VzKCgpID0+IHt9KTtcbn07XG52YXIgd2hlbkFueVNjcmVlbkNoYW5nZXMgPSAoY2IpID0+IHtcblx0bGV0IHRpY2tpbmcgPSBmYWxzZTtcblx0Y29uc3QgdXBkYXRlID0gKCkgPT4ge1xuXHRcdGlmICghdGlja2luZykge1xuXHRcdFx0cmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IHtcblx0XHRcdFx0dXBkYXRlVlAoKTtcblx0XHRcdFx0Y2IoKTtcblx0XHRcdFx0dGlja2luZyA9IGZhbHNlO1xuXHRcdFx0fSk7XG5cdFx0XHR0aWNraW5nID0gdHJ1ZTtcblx0XHR9XG5cdH07XG5cdGNvbnN0IHVuc3Vic2NyaWJlcnMgPSBbXTtcblx0YmluZENhcGFjaXRvcktleWJvYXJkKCk7XG5cdGJpbmROYXRpdmVEaXNwbGF5KCk7XG5cdHBhdGNoSW1lU2Nyb2xsSW50b1ZpZXcoKTtcblx0dW5zdWJzY3JpYmVycy5wdXNoKGFkZEV2ZW50KG5hdmlnYXRvcj8udmlydHVhbEtleWJvYXJkLCBcImdlb21ldHJ5Y2hhbmdlXCIsIHVwZGF0ZSwgcGFzc2l2ZU9wdHMkMSkpO1xuXHR1bnN1YnNjcmliZXJzLnB1c2goYWRkRXZlbnQoZG9jdW1lbnQsIFwic2VsZWN0aW9uY2hhbmdlXCIsICgpID0+IHtcblx0XHRwaW5PdmVybGF5U2Nyb2xsKCk7XG5cdH0sIHBhc3NpdmVPcHRzJDEpKTtcblx0dW5zdWJzY3JpYmVycy5wdXNoKGFkZEV2ZW50KHdpbmRvdz8udmlzdWFsVmlld3BvcnQsIFwic2Nyb2xsXCIsICgpID0+IHtcblx0XHRwaW5PdmVybGF5U2Nyb2xsKCk7XG5cdFx0dXBkYXRlKCk7XG5cdH0sIHBhc3NpdmVPcHRzJDEpKTtcblx0dW5zdWJzY3JpYmVycy5wdXNoKGFkZEV2ZW50KHdpbmRvdywgXCJzY3JvbGxcIiwgKCkgPT4ge1xuXHRcdHBpbk92ZXJsYXlTY3JvbGwoKTtcblx0fSwge1xuXHRcdGNhcHR1cmU6IHRydWUsXG5cdFx0cGFzc2l2ZTogdHJ1ZVxuXHR9KSk7XG5cdHVuc3Vic2NyaWJlcnMucHVzaChhZGRFdmVudChkb2N1bWVudCwgXCJzY3JvbGxcIiwgKCkgPT4ge1xuXHRcdHBpbk92ZXJsYXlTY3JvbGwoKTtcblx0fSwge1xuXHRcdGNhcHR1cmU6IHRydWUsXG5cdFx0cGFzc2l2ZTogdHJ1ZVxuXHR9KSk7XG5cdHVuc3Vic2NyaWJlcnMucHVzaChhZGRFdmVudCh3aW5kb3c/LnZpc3VhbFZpZXdwb3J0LCBcInJlc2l6ZVwiLCAoKSA9PiB7XG5cdFx0cGluSW1lQ2hyb21lKHsgY2FyZXQ6IHRydWUgfSk7XG5cdFx0dXBkYXRlKCk7XG5cdH0sIHBhc3NpdmVPcHRzJDEpKTtcblx0dW5zdWJzY3JpYmVycy5wdXNoKGFkZEV2ZW50KHNjcmVlbj8ub3JpZW50YXRpb24sIFwiY2hhbmdlXCIsICgpID0+IHtcblx0XHRxdWV1ZU5hdGl2ZURpc3BsYXlSZWZyZXNoKCk7XG5cdFx0dXBkYXRlKCk7XG5cdH0pKTtcblx0dW5zdWJzY3JpYmVycy5wdXNoKGFkZEV2ZW50KHdpbmRvdywgXCJyZXNpemVcIiwgKCkgPT4ge1xuXHRcdHF1ZXVlTmF0aXZlRGlzcGxheVJlZnJlc2goKTtcblx0XHR1cGRhdGUoKTtcblx0fSkpO1xuXHR1bnN1YnNjcmliZXJzLnB1c2goYWRkRXZlbnQoZG9jdW1lbnQ/LmRvY3VtZW50RWxlbWVudCwgXCJmdWxsc2NyZWVuY2hhbmdlXCIsICgpID0+IHtcblx0XHRxdWV1ZU5hdGl2ZURpc3BsYXlSZWZyZXNoKCk7XG5cdFx0dXBkYXRlKCk7XG5cdH0pKTtcblx0dW5zdWJzY3JpYmVycy5wdXNoKGFkZEV2ZW50KGRvY3VtZW50LCBcIkRPTUNvbnRlbnRMb2FkZWRcIiwgdXBkYXRlKSk7XG5cdHVuc3Vic2NyaWJlcnMucHVzaChhZGRFdmVudChtYXRjaE1lZGlhKFwiKG9yaWVudGF0aW9uOiBwb3J0cmFpdClcIiksIFwiY2hhbmdlXCIsICgpID0+IHtcblx0XHRxdWV1ZU5hdGl2ZURpc3BsYXlSZWZyZXNoKCk7XG5cdFx0dXBkYXRlKCk7XG5cdH0pKTtcblx0dW5zdWJzY3JpYmVycy5wdXNoKGFkZEV2ZW50KG1hdGNoTWVkaWEoXCIob3JpZW50YXRpb246IGxhbmRzY2FwZSlcIiksIFwiY2hhbmdlXCIsICgpID0+IHtcblx0XHRxdWV1ZU5hdGl2ZURpc3BsYXlSZWZyZXNoKCk7XG5cdFx0dXBkYXRlKCk7XG5cdH0pKTtcblx0dW5zdWJzY3JpYmVycy5wdXNoKGFkZEV2ZW50KGRvY3VtZW50LCBcImZvY3VzaW5cIiwgKCkgPT4ge1xuXHRcdGJpbmRDYXBhY2l0b3JLZXlib2FyZCgpO1xuXHRcdGJpbmROYXRpdmVEaXNwbGF5KCk7XG5cdFx0ZW5zdXJlVmlydHVhbEtleWJvYXJkT3ZlcmxheSgpO1xuXHRcdGlmIChpc0ltZVRhcmdldChkZWVwQWN0aXZlRWxlbWVudCgpKSB8fCBpc0ltZVRhcmdldChkb2N1bWVudC5hY3RpdmVFbGVtZW50KSkge1xuXHRcdFx0bGF5b3V0TG9ja1cgPSBNYXRoLm1heChsYXlvdXRMb2NrVywgTnVtYmVyKHdpbmRvdy5pbm5lcldpZHRoKSB8fCAwLCBOdW1iZXIod2luZG93LnZpc3VhbFZpZXdwb3J0Py53aWR0aCkgfHwgMCk7XG5cdFx0XHRsYXlvdXRMb2NrSCA9IE1hdGgubWF4KGxheW91dExvY2tILCBOdW1iZXIod2luZG93LmlubmVySGVpZ2h0KSB8fCAwLCBOdW1iZXIod2luZG93LnZpc3VhbFZpZXdwb3J0Py5oZWlnaHQpIHx8IDApO1xuXHRcdH1cblx0XHRwaW5JbWVDaHJvbWUoeyBjYXJldDogdHJ1ZSB9KTtcblx0XHR1cGRhdGUoKTtcblx0fSwge1xuXHRcdGNhcHR1cmU6IHRydWUsXG5cdFx0cGFzc2l2ZTogdHJ1ZVxuXHR9KSk7XG5cdHVuc3Vic2NyaWJlcnMucHVzaChhZGRFdmVudChkb2N1bWVudCwgXCJmb2N1c291dFwiLCB1cGRhdGUsIHBhc3NpdmVPcHRzJDEpKTtcblx0ZW5zdXJlVmlydHVhbEtleWJvYXJkT3ZlcmxheSgpO1xuXHR1cGRhdGUoKTtcblx0cnVuV2hlbklkbGUoKCkgPT4gdXBkYXRlKCksIDEwMCk7XG5cdHJldHVybiAoKSA9PiB1bnN1YnNjcmliZXJzLmZvckVhY2goKHVuc3ViKSA9PiB1bnN1YigpKTtcbn07XG52YXIgZml4T3JpZW50VG9TY3JlZW4gPSAoZWxlbWVudCkgPT4ge1xuXHRpZiAoIWVsZW1lbnQ/LmNsYXNzTGlzdD8uY29udGFpbnM/LihcIm5hdGl2ZS1wb3J0cmFpdC1vcHRpbWl6ZWRcIikpIHtcblx0XHRlbGVtZW50Py5jbGFzc0xpc3Q/LmFkZD8uKFwibmF0aXZlLXBvcnRyYWl0LW9wdGltaXplZFwiKTtcblx0XHRyZXR1cm4gd2hlbkFueVNjcmVlbkNoYW5nZXMoKCkgPT4ge1xuXHRcdFx0Y29uc3QgbmV4dCA9IG9yaWVudGF0aW9uTnVtYmVyTWFwPy5bZ2V0Q29ycmVjdE9yaWVudGF0aW9uKCldID8/IDA7XG5cdFx0XHRlbGVtZW50Lm9yaWVudCA9IG5leHQ7XG5cdFx0XHRlbGVtZW50LnNldEF0dHJpYnV0ZT8uKFwib3JpZW50XCIsIFN0cmluZyhuZXh0KSk7XG5cdFx0XHRlbGVtZW50LnN0eWxlPy5zZXRQcm9wZXJ0eT8uKFwiLS1vcmllbnRcIiwgU3RyaW5nKG5leHQpKTtcblx0XHR9KTtcblx0fVxufTtcbmlmICh0eXBlb2YgZG9jdW1lbnQgIT09IFwidW5kZWZpbmVkXCIpIHtcblx0ZW5zdXJlVmlydHVhbEtleWJvYXJkT3ZlcmxheSgpO1xuXHRpZiAoZG9jdW1lbnQucmVhZHlTdGF0ZSA9PT0gXCJsb2FkaW5nXCIpIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJET01Db250ZW50TG9hZGVkXCIsICgpID0+IGVuc3VyZVZpcnR1YWxLZXlib2FyZE92ZXJsYXkoKSwgeyBvbmNlOiB0cnVlIH0pO1xufVxuXG4vLyBzcmMvYWdhdGUvTWVhc3VyZS50c1xudmFyIGN0eCA9IG5ldyBPZmZzY3JlZW5DYW52YXMoMSwgMSkuZ2V0Q29udGV4dChcIjJkXCIpO1xudmFyIGluaXRUZXh0U3R5bGUgPSAoZWxlbWVudCwgY3R4KSA9PiB7XG5cdGNvbnN0IHN0eWxlID0gZ2V0Q29tcHV0ZWRTdHlsZShlbGVtZW50LCBcIlwiKTtcblx0aWYgKGN0eCAmJiBzdHlsZSkge1xuXHRcdGNvbnN0IGZvbnRXZWlnaHQgPSBzdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKFwiZm9udC13ZWlnaHRcIikgfHwgXCJub3JtYWxcIjtcblx0XHRjb25zdCBmb250U2l6ZSA9IHN0eWxlLmdldFByb3BlcnR5VmFsdWUoXCJmb250LXNpemVcIikgfHwgXCIxNnB4XCI7XG5cdFx0Y29uc3QgZm9udEZhbWlseSA9IHN0eWxlLmdldFByb3BlcnR5VmFsdWUoXCJmb250LWZhbWlseVwiKSB8fCBcIlRpbWVzIE5ldyBSb21hblwiO1xuXHRcdGNvbnN0IGZvbnRTdHJldGNoID0gc3R5bGUuZ2V0UHJvcGVydHlWYWx1ZShcImZvbnQtc3RyZXRjaFwiKSB8fCBcIm5vcm1hbFwiO1xuXHRcdHRyeSB7XG5cdFx0XHRjdHguZm9udFN0cmV0Y2ggPSBmb250U3RyZXRjaC5pbmNsdWRlcyhcIiVcIikgPyBcIm5vcm1hbFwiIDogZm9udFN0cmV0Y2g7XG5cdFx0fSBjYXRjaCAoZSkge31cblx0XHR0cnkge1xuXHRcdFx0Y3R4LmxldHRlclNwYWNpbmcgPSBzdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKFwibGV0dGVyLXNwYWNpbmdcIikgfHwgXCJub3JtYWxcIjtcblx0XHR9IGNhdGNoIChlKSB7fVxuXHRcdHRyeSB7XG5cdFx0XHRjdHguZm9udEtlcm5pbmcgPSBzdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKFwiZm9udC1rZXJuaW5nXCIpIHx8IFwiYXV0b1wiO1xuXHRcdH0gY2F0Y2ggKGUpIHt9XG5cdFx0dHJ5IHtcblx0XHRcdGN0eC5mb250VmFyaWFudENhcHMgPSBzdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKFwiZm9udC12YXJpYW50LWNhcHNcIikgfHwgXCJub3JtYWxcIjtcblx0XHR9IGNhdGNoIChlKSB7fVxuXHRcdHRyeSB7XG5cdFx0XHRjdHguZm9udCA9IGAke2ZvbnRXZWlnaHR9ICR7Zm9udFNpemV9ICR7Zm9udEZhbWlseX1gO1xuXHRcdH0gY2F0Y2ggKGUpIHt9XG5cdH1cbn07XG52YXIgbWVhc3VyZVRleHQgPSAodGV4dCwgZWxlbWVudCkgPT4ge1xuXHRpZiAoY3R4KSB7XG5cdFx0aW5pdFRleHRTdHlsZShlbGVtZW50LCBjdHgpO1xuXHRcdHRyeSB7XG5cdFx0XHRyZXR1cm4gY3R4Lm1lYXN1cmVUZXh0KHRleHQpO1xuXHRcdH0gY2F0Y2ggKGUpIHt9XG5cdH1cblx0cmV0dXJuIHsgd2lkdGg6IG51bGwgfTtcbn07XG52YXIgbWVhc3VyZUlucHV0SW5Gb2N1cyA9IChpbnB1dCkgPT4ge1xuXHRjb25zdCB0ZXh0ID0gaW5wdXQudmFsdWUuc2xpY2UoMCwgaW5wdXQuc2VsZWN0aW9uRW5kIHx8IDApO1xuXHRyZXR1cm4gbWVhc3VyZVRleHQodGV4dCwgaW5wdXQpO1xufTtcbnZhciBjb21wdXRlQ2FyZXRQb3NpdGlvbiA9IChpbnB1dCwgcG9pbnQpID0+IHtcblx0Y29uc3QgdGV4dCA9IGlucHV0Py52YWx1ZSB8fCBcIlwiO1xuXHRpZiAoY3R4KSB7XG5cdFx0aW5pdFRleHRTdHlsZShpbnB1dCwgY3R4KTtcblx0XHRsZXQgY3VycmVudFdpZHRoID0gMDtcblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IHRleHQubGVuZ3RoOyBpKyspIHtcblx0XHRcdGN1cnJlbnRXaWR0aCA9IGN0eC5tZWFzdXJlVGV4dCh0ZXh0LnNsaWNlKDAsIGkpKT8ud2lkdGg7XG5cdFx0XHRpZiAoY3VycmVudFdpZHRoID09IG51bGwpIHJldHVybiB0ZXh0Lmxlbmd0aDtcblx0XHRcdGlmIChjdXJyZW50V2lkdGggIT0gbnVsbCAmJiBjdXJyZW50V2lkdGggPj0gcG9pbnRbMF0pIHJldHVybiBNYXRoLm1heChpIC0gMSwgMCk7XG5cdFx0fVxuXHR9XG5cdHJldHVybiB0ZXh0Lmxlbmd0aDtcbn07XG52YXIgY29tcHV0ZUNhcmV0UG9zaXRpb25Gcm9tQ2xpZW50ID0gKGlucHV0LCBjbGllbnQpID0+IHtcblx0Y29uc3QgYm94ID0gaW5wdXQuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG5cdGNvbnN0IHBvaW50ID0gW2NsaWVudFswXSAtIGJveC5sZWZ0IC8gdW5maXhlZENsaWVudFpvb20oKSwgY2xpZW50WzFdIC0gYm94LnRvcCAvIHVuZml4ZWRDbGllbnRab29tKCldO1xuXHRyZXR1cm4gY29tcHV0ZUNhcmV0UG9zaXRpb24oaW5wdXQsIHBvaW50KTtcbn07XG5cbi8vIHNyYy9hZ2F0ZS9MYXVuY2hlckdyaWQudHNcbnZhciByZWFkTGF1bmNoZXJMYXlvdXRGcm9tRWxlbWVudCA9IChlbCwgbGF5b3V0T3ZlcnJpZGUpID0+IHtcblx0Y29uc3QgYyA9IHBhcnNlSW50KGVsLmdldEF0dHJpYnV0ZShcImRhdGEtZ3JpZC1jb2x1bW5zXCIpIHx8IFwiXCIsIDEwKTtcblx0Y29uc3QgciA9IHBhcnNlSW50KGVsLmdldEF0dHJpYnV0ZShcImRhdGEtZ3JpZC1yb3dzXCIpIHx8IFwiXCIsIDEwKTtcblx0Y29uc3QgYmFzZSA9IG5vcm1hbGl6ZUdyaWRMYXlvdXQobGF5b3V0T3ZlcnJpZGUgPz8gWzQsIDhdKTtcblx0cmV0dXJuIFtOdW1iZXIuaXNGaW5pdGUoYykgJiYgYyA+IDAgPyBjIDogYmFzZVswXSwgTnVtYmVyLmlzRmluaXRlKHIpICYmIHIgPiAwID8gciA6IGJhc2VbMV1dO1xufTtcbnZhciByZXNvbHZlR3JpZENlbGxGcm9tQ2xpZW50UG9pbnQgPSAoZ3JpZFN5c3RlbSwgY2xpZW50UG9pbnQsIGFyZ3MsIG1vZGUgPSBcImZsb29yXCIpID0+IHtcblx0aWYgKCFncmlkU3lzdGVtKSByZXR1cm4gWzAsIDBdO1xuXHRjb25zdCByZWN0ID0gZ3JpZFN5c3RlbS5nZXRCb3VuZGluZ0NsaWVudFJlY3Q/LigpO1xuXHRpZiAoIXJlY3QpIHJldHVybiBbMCwgMF07XG5cdGNvbnN0IGxheW91dCA9IHJlYWRMYXVuY2hlckxheW91dEZyb21FbGVtZW50KGdyaWRTeXN0ZW0sIGFyZ3M/LmxheW91dCk7XG5cdGNvbnN0IG9yaWVudCA9IG9yaWVudE9mKGdyaWRTeXN0ZW0pO1xuXHRjb25zdCBjcyA9IGdsb2JhbFRoaXMuZ2V0Q29tcHV0ZWRTdHlsZT8uKGdyaWRTeXN0ZW0pO1xuXHRjb25zdCBwbCA9IHBhcnNlRmxvYXQoY3M/LnBhZGRpbmdMZWZ0KSB8fCAwO1xuXHRjb25zdCBwdCA9IHBhcnNlRmxvYXQoY3M/LnBhZGRpbmdUb3ApIHx8IDA7XG5cdGNvbnN0IHByID0gcGFyc2VGbG9hdChjcz8ucGFkZGluZ1JpZ2h0KSB8fCAwO1xuXHRjb25zdCBwYiA9IHBhcnNlRmxvYXQoY3M/LnBhZGRpbmdCb3R0b20pIHx8IDA7XG5cdGNvbnN0IGNvbnRlbnRXID0gTWF0aC5tYXgoMSwgKHJlY3Qud2lkdGggfHwgZ3JpZFN5c3RlbS5jbGllbnRXaWR0aCB8fCAxKSAtIHBsIC0gcHIpO1xuXHRjb25zdCBjb250ZW50SCA9IE1hdGgubWF4KDEsIChyZWN0LmhlaWdodCB8fCBncmlkU3lzdGVtLmNsaWVudEhlaWdodCB8fCAxKSAtIHB0IC0gcGIpO1xuXHRjb25zdCBjc0Nvb3JkID0gWyhjbGllbnRQb2ludD8uWzBdIHx8IDApIC0gcmVjdC5sZWZ0IC0gcGwsIChjbGllbnRQb2ludD8uWzFdIHx8IDApIC0gcmVjdC50b3AgLSBwdF07XG5cdHJldHVybiByZXNvbHZlTG9jYWxQb2ludFRvR3JpZENlbGwoY3NDb29yZCwgW2NvbnRlbnRXLCBjb250ZW50SF0sIGxheW91dCwgb3JpZW50LCB7XG5cdFx0bW9kZSxcblx0XHRyZWRpcmVjdDoge1xuXHRcdFx0aXRlbTogYXJncz8uaXRlbSxcblx0XHRcdGxpc3Q6IGFyZ3M/Lmxpc3QsXG5cdFx0XHRpdGVtczogYXJncz8uaXRlbXNcblx0XHR9XG5cdH0pO1xufTtcblxuLy8gc3JjL2RlY29yL0FuaW1hdGlvbi50c1xudmFyIGFuaW1hdGVTaG93ID0gKHRhcmdldCkgPT4gYXBwZWFyKHRhcmdldCwgZGVjb3JTaG93KTtcbnZhciBhbmltYXRlSGlkZSA9ICh0YXJnZXQpID0+IGRpc2FwcGVhcih0YXJnZXQsIGRlY29ySGlkZSk7XG5cbi8vIHNyYy9kZWNvci9TaGFwZS50c1xudmFyIFdhdnlTaGFwZWRDaXJjbGUgPSAoc3RlcHMgPSAxMDAsIGFtcGxpdHVkZSA9IC4wNSwgZnJlcSA9IDgpID0+IHtcblx0Y29uc3QgcG9pbnRzID0gW107XG5cdGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykgcG9pbnRzLnB1c2goaSAvIHN0ZXBzKTtcblx0Y29uc3QgYW5nbGUgPSAoc3RlcCkgPT4ge1xuXHRcdHJldHVybiBgY2FsYygke3N0ZXB9cmFkICogcGkgKiAyKWA7XG5cdH07XG5cdGNvbnN0IHZhcmlhbnQgPSAoc3RlcCkgPT4ge1xuXHRcdHJldHVybiBgY2FsYyhjYWxjKGNvcyhjYWxjKHZhcigtLWNsaXAtZnJlcSwgOCkgKiAke2FuZ2xlKHN0ZXApfSkpICogMC41ICsgMC41KSAqIHZhcigtLWNsaXAtYW1wbGl0dWRlLCAwKSlgO1xuXHR9O1xuXHRjb25zdCBmdW5jID0gKHN0ZXApID0+IFtgY2FsYyhjYWxjKDAuNSArIGNhbGMoY29zKCR7YW5nbGUoc3RlcCl9KSAqIGNhbGMoMC41IC0gJHt2YXJpYW50KHN0ZXApfSkpKSAqIHZhcigtLWljb24tc2l6ZSwgMTAwJSkpYCwgYGNhbGMoY2FsYygwLjUgKyBjYWxjKHNpbigke2FuZ2xlKHN0ZXApfSkgKiBjYWxjKDAuNSAtICR7dmFyaWFudChzdGVwKX0pKSkgKiB2YXIoLS1pY29uLXNpemUsIDEwMCUpKWBdO1xuXHRyZXR1cm4ge1xuXHRcdFwiLS1jbGlwLWFtcGxpdHVkZVwiOiBhbXBsaXR1ZGUsXG5cdFx0XCItLWNsaXAtZnJlcVwiOiBmcmVxLFxuXHRcdFwiLS1jbGlwLXBhdGhcIjogYHBvbHlnb24oJHtwb2ludHMubWFwKChzdGVwKSA9PiB7XG5cdFx0XHRyZXR1cm4gZnVuYyhzdGVwKS5qb2luKFwiIFwiKTtcblx0XHR9KS5qb2luKFwiLCBcIil9KWBcblx0fTtcbn07XG5cbi8vIHNyYy9taXhpbi9PYnNlcnZlci50c1xudmFyIG9uQm9yZGVyT2JzZXJ2ZVN5bWJvbCA9IFN5bWJvbC5mb3IoXCJkb20udHNAb25Cb3JkZXJPYnNlcnZlXCIpO1xudmFyIG9uQm9yZGVyT2JzZXJ2ZSQxID0gZ2xvYmFsVGhpc1tvbkJvcmRlck9ic2VydmVTeW1ib2xdID8/PSAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKTtcbnZhciBvbkNvbnRlbnRPYnNlcnZlU3ltYm9sID0gU3ltYm9sLmZvcihcImRvbS50c0BvbkNvbnRlbnRPYnNlcnZlXCIpO1xudmFyIG9uQ29udGVudE9ic2VydmUkMSA9IGdsb2JhbFRoaXNbb25Db250ZW50T2JzZXJ2ZVN5bWJvbF0gPz89IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xudmFyIHVud3JhcEZyb21RdWVyeSA9IChlbGVtZW50KSA9PiB7XG5cdGlmICh0eXBlb2YgZWxlbWVudD8uY3VycmVudCA9PSBcIm9iamVjdFwiKSBlbGVtZW50ID0gZWxlbWVudD8uZWxlbWVudCA/PyBlbGVtZW50Py5jdXJyZW50ID8/ICh0eXBlb2YgZWxlbWVudD8uc2VsZiA9PSBcIm9iamVjdFwiID8gZWxlbWVudD8uc2VsZiA6IG51bGwpID8/IGVsZW1lbnQ7XG5cdHJldHVybiBlbGVtZW50O1xufTtcbnZhciBub3JtYWxpemVTZWxlY3RvciA9IChzZWxlY3RvciwgZmFsbGJhY2sgPSBcIipcIikgPT4ge1xuXHRpZiAodHlwZW9mIHNlbGVjdG9yICE9PSBcInN0cmluZ1wiKSByZXR1cm4gZmFsbGJhY2s7XG5cdHJldHVybiBzZWxlY3Rvci50cmltKCkgfHwgZmFsbGJhY2s7XG59O1xudmFyIHNhZmVRdWVyeVNlbGVjdG9yQWxsID0gKGVsLCBzZWxlY3RvcikgPT4ge1xuXHRpZiAoIWVsIHx8IHR5cGVvZiBlbC5xdWVyeVNlbGVjdG9yQWxsICE9PSBcImZ1bmN0aW9uXCIpIHJldHVybiBbXTtcblx0Y29uc3Qgc2VsID0gbm9ybWFsaXplU2VsZWN0b3Ioc2VsZWN0b3IsIFwiXCIpO1xuXHRpZiAoIXNlbCkgcmV0dXJuIFtdO1xuXHR0cnkge1xuXHRcdHJldHVybiBBcnJheS5mcm9tKGVsLnF1ZXJ5U2VsZWN0b3JBbGwoc2VsKSB8fCBbXSk7XG5cdH0gY2F0Y2gge1xuXHRcdHJldHVybiBbXTtcblx0fVxufTtcbnZhciBzYWZlTWF0Y2hlcyA9IChlbCwgc2VsZWN0b3IpID0+IHtcblx0aWYgKCFlbCB8fCB0eXBlb2YgZWwubWF0Y2hlcyAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm4gZmFsc2U7XG5cdGNvbnN0IHNlbCA9IG5vcm1hbGl6ZVNlbGVjdG9yKHNlbGVjdG9yLCBcIlwiKTtcblx0aWYgKCFzZWwpIHJldHVybiBmYWxzZTtcblx0dHJ5IHtcblx0XHRyZXR1cm4gISFlbC5tYXRjaGVzKHNlbCk7XG5cdH0gY2F0Y2gge1xuXHRcdHJldHVybiBmYWxzZTtcblx0fVxufTtcbnZhciBvYnNlcnZlQ29udGVudEJveCA9IChlbGVtZW50LCBjYikgPT4ge1xuXHRpZiAoIW9uQ29udGVudE9ic2VydmUkMS5oYXMoZWxlbWVudCA9IHVud3JhcEZyb21RdWVyeShlbGVtZW50KSkpIHtcblx0XHRjb25zdCBjYWxsYmFja3MgPSBbXTtcblx0XHRjb25zdCBvYnNlcnZlciA9IG5ldyBSZXNpemVPYnNlcnZlcigoZW50cmllcykgPT4ge1xuXHRcdFx0Zm9yIChjb25zdCBlbnRyeSBvZiBlbnRyaWVzKSBpZiAoZW50cnkuY29udGVudEJveFNpemUpIHtcblx0XHRcdFx0Y29uc3QgY29udGVudEJveFNpemUgPSBlbnRyeS5jb250ZW50Qm94U2l6ZVswXTtcblx0XHRcdFx0aWYgKGNvbnRlbnRCb3hTaXplKSBjYWxsYmFja3MuZm9yRWFjaCgoY2IpID0+IGNiPy4oY29udGVudEJveFNpemUsIG9ic2VydmVyKSk7XG5cdFx0XHR9XG5cdFx0fSk7XG5cdFx0Y2I/Lih7XG5cdFx0XHRpbmxpbmVTaXplOiBlbGVtZW50LmNsaWVudFdpZHRoLFxuXHRcdFx0YmxvY2tTaXplOiBlbGVtZW50LmNsaWVudEhlaWdodFxuXHRcdH0sIG9ic2VydmVyKTtcblx0XHRvbkNvbnRlbnRPYnNlcnZlJDEuc2V0KGVsZW1lbnQsIGNhbGxiYWNrcyk7XG5cdFx0aWYgKChlbGVtZW50Py5lbGVtZW50ID8/IGVsZW1lbnQpIGluc3RhbmNlb2YgTm9kZSkgb2JzZXJ2ZXIub2JzZXJ2ZShlbGVtZW50Py5lbGVtZW50ID8/IGVsZW1lbnQsIHsgYm94OiBcImNvbnRlbnQtYm94XCIgfSk7XG5cdH1cblx0b25Db250ZW50T2JzZXJ2ZSQxLmdldChlbGVtZW50KT8ucHVzaD8uKGNiKTtcblx0cmV0dXJuIHsgZGlzY29ubmVjdDogKCkgPT4gb25Db250ZW50T2JzZXJ2ZSQxLmdldChlbGVtZW50KT8uc3BsaWNlPy4ob25Db250ZW50T2JzZXJ2ZSQxLmdldChlbGVtZW50KT8uaW5kZXhPZihjYikgfHwgLTEsIDEpIH07XG59O1xudmFyIG9ic2VydmVCb3JkZXJCb3ggPSAoZWxlbWVudCwgY2IpID0+IHtcblx0aWYgKCFvbkJvcmRlck9ic2VydmUkMS5oYXMoZWxlbWVudCA9IHVud3JhcEZyb21RdWVyeShlbGVtZW50KSkpIHtcblx0XHRjb25zdCBjYWxsYmFja3MgPSBbXTtcblx0XHRjb25zdCBvYnNlcnZlciA9IG5ldyBSZXNpemVPYnNlcnZlcigoZW50cmllcykgPT4ge1xuXHRcdFx0Zm9yIChjb25zdCBlbnRyeSBvZiBlbnRyaWVzKSBpZiAoZW50cnkuYm9yZGVyQm94U2l6ZSkge1xuXHRcdFx0XHRjb25zdCBib3JkZXJCb3hTaXplID0gZW50cnkuYm9yZGVyQm94U2l6ZVswXTtcblx0XHRcdFx0aWYgKGJvcmRlckJveFNpemUpIGNhbGxiYWNrcy5mb3JFYWNoKChjYikgPT4gY2I/Lihib3JkZXJCb3hTaXplLCBvYnNlcnZlcikpO1xuXHRcdFx0fVxuXHRcdH0pO1xuXHRcdGNiPy4oe1xuXHRcdFx0aW5saW5lU2l6ZTogZWxlbWVudC5vZmZzZXRXaWR0aCxcblx0XHRcdGJsb2NrU2l6ZTogZWxlbWVudC5vZmZzZXRIZWlnaHRcblx0XHR9LCBvYnNlcnZlcik7XG5cdFx0b25Cb3JkZXJPYnNlcnZlJDEuc2V0KGVsZW1lbnQsIGNhbGxiYWNrcyk7XG5cdFx0aWYgKChlbGVtZW50Py5lbGVtZW50ID8/IGVsZW1lbnQpIGluc3RhbmNlb2YgTm9kZSkgb2JzZXJ2ZXIub2JzZXJ2ZShlbGVtZW50Py5lbGVtZW50ID8/IGVsZW1lbnQsIHsgYm94OiBcImJvcmRlci1ib3hcIiB9KTtcblx0fVxuXHRvbkJvcmRlck9ic2VydmUkMS5nZXQoZWxlbWVudCk/LnB1c2g/LihjYik7XG5cdHJldHVybiB7IGRpc2Nvbm5lY3Q6ICgpID0+IG9uQm9yZGVyT2JzZXJ2ZSQxLmdldChlbGVtZW50KT8uc3BsaWNlPy4ob25Cb3JkZXJPYnNlcnZlJDEuZ2V0KGVsZW1lbnQpPy5pbmRleE9mKGNiKSB8fCAtMSwgMSkgfTtcbn07XG52YXIgb2JzZXJ2ZUF0dHJpYnV0ZSA9IChlbGVtZW50LCBhdHRyaWJ1dGUsIGNiKSA9PiB7XG5cdGlmICh0eXBlb2YgZWxlbWVudD8uc2VsZWN0b3IgPT0gXCJzdHJpbmdcIikgcmV0dXJuIG9ic2VydmVBdHRyaWJ1dGVCeVNlbGVjdG9yKGVsZW1lbnQsIGVsZW1lbnQ/LnNlbGVjdG9yLCBhdHRyaWJ1dGUsIGNiKTtcblx0Y29uc3QgYXR0cmlidXRlTGlzdCA9IG5ldyBTZXQoKGF0dHJpYnV0ZS5zcGxpdChcIixcIikgfHwgW2F0dHJpYnV0ZV0pLm1hcCgocykgPT4gcy50cmltKCkpKTtcblx0Y29uc3Qgb2JzZXJ2ZXIgPSBuZXcgTXV0YXRpb25PYnNlcnZlcigobXV0YXRpb25MaXN0LCBvYnNlcnZlcikgPT4ge1xuXHRcdGZvciAoY29uc3QgbXV0YXRpb24gb2YgbXV0YXRpb25MaXN0KSBpZiAobXV0YXRpb24uYXR0cmlidXRlTmFtZSAmJiBhdHRyaWJ1dGVMaXN0LmhhcyhtdXRhdGlvbi5hdHRyaWJ1dGVOYW1lKSkgY2IobXV0YXRpb24sIG9ic2VydmVyKTtcblx0fSk7XG5cdGlmICgoZWxlbWVudD8uZWxlbWVudCA/PyBlbGVtZW50KSBpbnN0YW5jZW9mIE5vZGUpIG9ic2VydmVyLm9ic2VydmUoZWxlbWVudCA9IHVud3JhcEZyb21RdWVyeShlbGVtZW50KSwge1xuXHRcdGF0dHJpYnV0ZXM6IHRydWUsXG5cdFx0YXR0cmlidXRlT2xkVmFsdWU6IHRydWUsXG5cdFx0YXR0cmlidXRlRmlsdGVyOiBbLi4uYXR0cmlidXRlTGlzdF1cblx0fSk7XG5cdGF0dHJpYnV0ZUxpc3QuZm9yRWFjaCgoYXR0cmlidXRlKSA9PiBjYih7XG5cdFx0dGFyZ2V0OiBlbGVtZW50LFxuXHRcdHR5cGU6IFwiYXR0cmlidXRlc1wiLFxuXHRcdGF0dHJpYnV0ZU5hbWU6IGF0dHJpYnV0ZSxcblx0XHRvbGRWYWx1ZTogZWxlbWVudD8uZ2V0QXR0cmlidXRlPy4oYXR0cmlidXRlKVxuXHR9LCBvYnNlcnZlcikpO1xuXHRyZXR1cm4gb2JzZXJ2ZXI7XG59O1xudmFyIG9ic2VydmVBdHRyaWJ1dGVCeVNlbGVjdG9yID0gKGVsZW1lbnQsIHNlbGVjdG9yLCBhdHRyaWJ1dGUsIGNiKSA9PiB7XG5cdGNvbnN0IHNlbCA9IG5vcm1hbGl6ZVNlbGVjdG9yKHNlbGVjdG9yKTtcblx0Y29uc3QgYXR0cmlidXRlTGlzdCA9IG5ldyBTZXQoWy4uLmF0dHJpYnV0ZS5zcGxpdChcIixcIikgfHwgW2F0dHJpYnV0ZV1dLm1hcCgocykgPT4gcy50cmltKCkpKTtcblx0Y29uc3Qgb2JzZXJ2ZXIgPSBuZXcgTXV0YXRpb25PYnNlcnZlcigobXV0YXRpb25MaXN0LCBvYnNlcnZlcikgPT4ge1xuXHRcdGZvciAoY29uc3QgbXV0YXRpb24gb2YgbXV0YXRpb25MaXN0KSBpZiAobXV0YXRpb24udHlwZSA9PSBcImNoaWxkTGlzdFwiKSB7XG5cdFx0XHRjb25zdCBhZGRlZE5vZGVzID0gQXJyYXkuZnJvbShtdXRhdGlvbi5hZGRlZE5vZGVzKSB8fCBbXTtcblx0XHRcdGNvbnN0IHJlbW92ZWROb2RlcyA9IEFycmF5LmZyb20obXV0YXRpb24ucmVtb3ZlZE5vZGVzKSB8fCBbXTtcblx0XHRcdGFkZGVkTm9kZXMucHVzaCguLi5BcnJheS5mcm9tKG11dGF0aW9uLmFkZGVkTm9kZXMgfHwgW10pLmZsYXRNYXAoKGVsKSA9PiBzYWZlUXVlcnlTZWxlY3RvckFsbChlbCwgc2VsKSkpO1xuXHRcdFx0cmVtb3ZlZE5vZGVzLnB1c2goLi4uQXJyYXkuZnJvbShtdXRhdGlvbi5yZW1vdmVkTm9kZXMgfHwgW10pLmZsYXRNYXAoKGVsKSA9PiBzYWZlUXVlcnlTZWxlY3RvckFsbChlbCwgc2VsKSkpO1xuXHRcdFx0Wy4uLm5ldyBTZXQoYWRkZWROb2RlcyldLmZpbHRlcigoZWwpID0+IHNhZmVNYXRjaGVzKGVsLCBzZWwpKT8ubWFwPy4oKHRhcmdldCkgPT4ge1xuXHRcdFx0XHRhdHRyaWJ1dGVMaXN0LmZvckVhY2goKGF0dHJpYnV0ZSkgPT4ge1xuXHRcdFx0XHRcdGlmICh0YXJnZXQ/LnBhcmVudE5vZGUgPz8gdGFyZ2V0Py5ob3N0ID8/IHRhcmdldD8uZ2V0Um9vdE5vZGU/LigpKSBjYih7XG5cdFx0XHRcdFx0XHR0YXJnZXQsXG5cdFx0XHRcdFx0XHR0eXBlOiBcImF0dHJpYnV0ZXNcIixcblx0XHRcdFx0XHRcdGF0dHJpYnV0ZU5hbWU6IGF0dHJpYnV0ZSxcblx0XHRcdFx0XHRcdG9sZFZhbHVlOiB0YXJnZXQ/LmdldEF0dHJpYnV0ZT8uKGF0dHJpYnV0ZSlcblx0XHRcdFx0XHR9LCBvYnNlcnZlcik7XG5cdFx0XHRcdH0pO1xuXHRcdFx0fSk7XG5cdFx0fSBlbHNlIGlmIChzYWZlTWF0Y2hlcyhtdXRhdGlvbi50YXJnZXQsIHNlbCkgJiYgbXV0YXRpb24uYXR0cmlidXRlTmFtZSAmJiBhdHRyaWJ1dGVMaXN0LmhhcyhtdXRhdGlvbi5hdHRyaWJ1dGVOYW1lKSkgY2IobXV0YXRpb24sIG9ic2VydmVyKTtcblx0fSk7XG5cdG9ic2VydmVyLm9ic2VydmUoZWxlbWVudCA9IHVud3JhcEZyb21RdWVyeShlbGVtZW50KSwge1xuXHRcdGF0dHJpYnV0ZU9sZFZhbHVlOiB0cnVlLFxuXHRcdGF0dHJpYnV0ZXM6IHRydWUsXG5cdFx0YXR0cmlidXRlRmlsdGVyOiBbLi4uYXR0cmlidXRlTGlzdF0sXG5cdFx0Y2hpbGRMaXN0OiB0cnVlLFxuXHRcdHN1YnRyZWU6IHRydWUsXG5cdFx0Y2hhcmFjdGVyRGF0YTogdHJ1ZVxuXHR9KTtcblx0c2FmZVF1ZXJ5U2VsZWN0b3JBbGwoZWxlbWVudCwgc2VsKS5tYXAoKHRhcmdldCkgPT4gYXR0cmlidXRlTGlzdC5mb3JFYWNoKChhdHRyaWJ1dGUpID0+IGNiKHtcblx0XHR0YXJnZXQsXG5cdFx0dHlwZTogXCJhdHRyaWJ1dGVzXCIsXG5cdFx0YXR0cmlidXRlTmFtZTogYXR0cmlidXRlLFxuXHRcdG9sZFZhbHVlOiB0YXJnZXQ/LmdldEF0dHJpYnV0ZT8uKGF0dHJpYnV0ZSlcblx0fSwgb2JzZXJ2ZXIpKSk7XG5cdHJldHVybiBvYnNlcnZlcjtcbn07XG52YXIgb2JzZXJ2ZUJ5U2VsZWN0b3IgPSAoZWxlbWVudCwgc2VsZWN0b3IgPSBcIipcIiwgY2IgPSAobXV0LCBvYnMpID0+IHt9KSA9PiB7XG5cdGNvbnN0IHNlbCA9IG5vcm1hbGl6ZVNlbGVjdG9yKHNlbGVjdG9yKTtcblx0Y29uc3QgdW53cmFwTm9kZXNCeVNlbGVjdG9yID0gKG5vZGVzKSA9PiB7XG5cdFx0Y29uc3QgJG5vZGVzID0gQXJyYXkuZnJvbShub2RlcyB8fCBbXSkgfHwgW107XG5cdFx0JG5vZGVzLnB1c2goLi4uQXJyYXkuZnJvbShub2RlcyB8fCBbXSkuZmxhdE1hcCgoZWwpID0+IHNhZmVRdWVyeVNlbGVjdG9yQWxsKGVsLCBzZWwpKSk7XG5cdFx0cmV0dXJuIFsuLi5BcnJheS5mcm9tKG5ldyBTZXQoJG5vZGVzKS52YWx1ZXMoKSldLmZpbHRlcigoZWwpID0+IHNhZmVNYXRjaGVzKGVsLCBzZWwpKTtcblx0fTtcblx0bGV0IG9iUmVmID0gbnVsbDtcblx0Y29uc3QgaGFuZGxlTXV0YXRpb24gPSAobXV0YXRpb24pID0+IHtcblx0XHRjb25zdCBvYnNlcnZlciA9IG9iUmVmPy5kZXJlZj8uKCk7XG5cdFx0Y29uc3QgYWRkZWROb2RlcyA9IHVud3JhcE5vZGVzQnlTZWxlY3RvcihtdXRhdGlvbi5hZGRlZE5vZGVzKTtcblx0XHRjb25zdCByZW1vdmVkTm9kZXMgPSB1bndyYXBOb2Rlc0J5U2VsZWN0b3IobXV0YXRpb24ucmVtb3ZlZE5vZGVzKTtcblx0XHRpZiAoYWRkZWROb2Rlcy5sZW5ndGggPiAwIHx8IHJlbW92ZWROb2Rlcy5sZW5ndGggPiAwKSBjYj8uKHtcblx0XHRcdHR5cGU6IG11dGF0aW9uLnR5cGUsXG5cdFx0XHR0YXJnZXQ6IG11dGF0aW9uLnRhcmdldCxcblx0XHRcdGF0dHJpYnV0ZU5hbWU6IG11dGF0aW9uLmF0dHJpYnV0ZU5hbWUsXG5cdFx0XHRhdHRyaWJ1dGVOYW1lc3BhY2U6IG11dGF0aW9uLmF0dHJpYnV0ZU5hbWVzcGFjZSxcblx0XHRcdG5leHRTaWJsaW5nOiBtdXRhdGlvbi5uZXh0U2libGluZyxcblx0XHRcdG9sZFZhbHVlOiBtdXRhdGlvbi5vbGRWYWx1ZSxcblx0XHRcdHByZXZpb3VzU2libGluZzogbXV0YXRpb24ucHJldmlvdXNTaWJsaW5nLFxuXHRcdFx0YWRkZWROb2Rlcyxcblx0XHRcdHJlbW92ZWROb2Rlc1xuXHRcdH0sIG9ic2VydmVyKTtcblx0fTtcblx0Y29uc3QgaGFuZGxlQ29tZSA9IChldikgPT4ge1xuXHRcdGhhbmRsZU11dGF0aW9uKHtcblx0XHRcdGFkZGVkTm9kZXM6IFtldj8udGFyZ2V0XS5maWx0ZXIoKGVsKSA9PiAhIWVsKSxcblx0XHRcdHJlbW92ZWROb2RlczogW2V2Py5yZWxhdGVkVGFyZ2V0XS5maWx0ZXIoKGVsKSA9PiAhIWVsKSxcblx0XHRcdHR5cGU6IFwiY2hpbGRMaXN0XCIsXG5cdFx0XHR0YXJnZXQ6IGV2Py5jdXJyZW50VGFyZ2V0XG5cdFx0fSk7XG5cdH07XG5cdGNvbnN0IGhhbmRsZU91dENvbWUgPSAoZXYpID0+IHtcblx0XHRoYW5kbGVNdXRhdGlvbih7XG5cdFx0XHRhZGRlZE5vZGVzOiBbZXY/LnJlbGF0ZWRUYXJnZXRdLmZpbHRlcigoZWwpID0+ICEhZWwpLFxuXHRcdFx0cmVtb3ZlZE5vZGVzOiBbZXY/LnRhcmdldF0uZmlsdGVyKChlbCkgPT4gISFlbCksXG5cdFx0XHR0eXBlOiBcImNoaWxkTGlzdFwiLFxuXHRcdFx0dGFyZ2V0OiBldj8uY3VycmVudFRhcmdldFxuXHRcdH0pO1xuXHR9O1xuXHRjb25zdCBoYW5kbGVGb2N1c0NsaWNrID0gKGV2KSA9PiB7XG5cdFx0aGFuZGxlTXV0YXRpb24oe1xuXHRcdFx0YWRkZWROb2RlczogW2V2Py50YXJnZXRdLmZpbHRlcigoZWwpID0+ICEhZWwpLFxuXHRcdFx0cmVtb3ZlZE5vZGVzOiBbZXY/LnJlbGF0ZWRUYXJnZXQgfHwgZG9jdW1lbnQ/LmFjdGl2ZUVsZW1lbnRdLmZpbHRlcigoZWwpID0+ICEhZWwpLFxuXHRcdFx0dHlwZTogXCJjaGlsZExpc3RcIixcblx0XHRcdHRhcmdldDogZXY/LmN1cnJlbnRUYXJnZXRcblx0XHR9KTtcblx0fTtcblx0Y29uc3QgZmFjdG9ycyA9IHtcblx0XHRwYXNzaXZlOiB0cnVlLFxuXHRcdGNhcHR1cmU6IGZhbHNlXG5cdH07XG5cdGlmIChzZWw/LmluY2x1ZGVzPy4oXCI6aG92ZXJcIikgJiYgc2VsPy5pbmNsdWRlcz8uKFwiOmFjdGl2ZVwiKSkge1xuXHRcdGVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcInBvaW50ZXJvdmVyXCIsIGhhbmRsZUNvbWUsIGZhY3RvcnMpO1xuXHRcdGVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcInBvaW50ZXJvdXRcIiwgaGFuZGxlT3V0Q29tZSwgZmFjdG9ycyk7XG5cdFx0ZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKFwicG9pbnRlcmRvd25cIiwgaGFuZGxlQ29tZSwgZmFjdG9ycyk7XG5cdFx0ZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKFwicG9pbnRlcnVwXCIsIGhhbmRsZU91dENvbWUsIGZhY3RvcnMpO1xuXHRcdGVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcInBvaW50ZXJjYW5jZWxcIiwgaGFuZGxlT3V0Q29tZSwgZmFjdG9ycyk7XG5cdFx0cmV0dXJuIHsgZGlzY29ubmVjdDogKCkgPT4ge1xuXHRcdFx0ZWxlbWVudC5yZW1vdmVFdmVudExpc3RlbmVyKFwicG9pbnRlcm92ZXJcIiwgaGFuZGxlQ29tZSwgZmFjdG9ycyk7XG5cdFx0XHRlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJwb2ludGVyb3V0XCIsIGhhbmRsZU91dENvbWUsIGZhY3RvcnMpO1xuXHRcdFx0ZWxlbWVudC5yZW1vdmVFdmVudExpc3RlbmVyKFwicG9pbnRlcmRvd25cIiwgaGFuZGxlQ29tZSwgZmFjdG9ycyk7XG5cdFx0XHRlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJwb2ludGVydXBcIiwgaGFuZGxlT3V0Q29tZSwgZmFjdG9ycyk7XG5cdFx0XHRlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJwb2ludGVyY2FuY2VsXCIsIGhhbmRsZU91dENvbWUsIGZhY3RvcnMpO1xuXHRcdH0gfTtcblx0fVxuXHRpZiAoc2VsPy5pbmNsdWRlcz8uKFwiOmhvdmVyXCIpKSB7XG5cdFx0ZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKFwicG9pbnRlcm92ZXJcIiwgaGFuZGxlQ29tZSwgZmFjdG9ycyk7XG5cdFx0ZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKFwicG9pbnRlcm91dFwiLCBoYW5kbGVPdXRDb21lLCBmYWN0b3JzKTtcblx0XHRyZXR1cm4geyBkaXNjb25uZWN0OiAoKSA9PiB7XG5cdFx0XHRlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJwb2ludGVyb3ZlclwiLCBoYW5kbGVDb21lLCBmYWN0b3JzKTtcblx0XHRcdGVsZW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcihcInBvaW50ZXJvdXRcIiwgaGFuZGxlT3V0Q29tZSwgZmFjdG9ycyk7XG5cdFx0fSB9O1xuXHR9XG5cdGlmIChzZWw/LmluY2x1ZGVzPy4oXCI6YWN0aXZlXCIpKSB7XG5cdFx0ZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKFwicG9pbnRlcmRvd25cIiwgaGFuZGxlQ29tZSwgZmFjdG9ycyk7XG5cdFx0ZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKFwicG9pbnRlcnVwXCIsIGhhbmRsZU91dENvbWUsIGZhY3RvcnMpO1xuXHRcdGVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcInBvaW50ZXJjYW5jZWxcIiwgaGFuZGxlT3V0Q29tZSwgZmFjdG9ycyk7XG5cdFx0cmV0dXJuIHsgZGlzY29ubmVjdDogKCkgPT4ge1xuXHRcdFx0ZWxlbWVudC5yZW1vdmVFdmVudExpc3RlbmVyKFwicG9pbnRlcmRvd25cIiwgaGFuZGxlQ29tZSwgZmFjdG9ycyk7XG5cdFx0XHRlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJwb2ludGVydXBcIiwgaGFuZGxlT3V0Q29tZSwgZmFjdG9ycyk7XG5cdFx0XHRlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJwb2ludGVyY2FuY2VsXCIsIGhhbmRsZU91dENvbWUsIGZhY3RvcnMpO1xuXHRcdH0gfTtcblx0fVxuXHRpZiAoc2VsPy5pbmNsdWRlcz8uKFwiOmZvY3VzXCIpICYmIHNlbD8uaW5jbHVkZXM/LihcIjpmb2N1cy13aXRoaW5cIikgJiYgc2VsPy5pbmNsdWRlcz8uKFwiOmZvY3VzLXZpc2libGVcIikpIHtcblx0XHRlbGVtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJmb2N1c2luXCIsIGhhbmRsZUNvbWUsIGZhY3RvcnMpO1xuXHRcdGVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcImZvY3Vzb3V0XCIsIGhhbmRsZU91dENvbWUsIGZhY3RvcnMpO1xuXHRcdGVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIGhhbmRsZUZvY3VzQ2xpY2ssIGZhY3RvcnMpO1xuXHRcdHJldHVybiB7IGRpc2Nvbm5lY3Q6ICgpID0+IHtcblx0XHRcdGVsZW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImZvY3VzaW5cIiwgaGFuZGxlQ29tZSwgZmFjdG9ycyk7XG5cdFx0XHRlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJmb2N1c291dFwiLCBoYW5kbGVPdXRDb21lLCBmYWN0b3JzKTtcblx0XHRcdGVsZW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIGhhbmRsZUZvY3VzQ2xpY2ssIGZhY3RvcnMpO1xuXHRcdH0gfTtcblx0fVxuXHRjb25zdCBvYnNlcnZlciA9IG5ldyBNdXRhdGlvbk9ic2VydmVyKChtdXRhdGlvbkxpc3QsIG9ic2VydmVyKSA9PiB7XG5cdFx0Zm9yIChjb25zdCBtdXRhdGlvbiBvZiBtdXRhdGlvbkxpc3QpIGlmIChtdXRhdGlvbi50eXBlID09IFwiY2hpbGRMaXN0XCIpIGhhbmRsZU11dGF0aW9uKG11dGF0aW9uKTtcblx0fSk7XG5cdG9iUmVmID0gbmV3IFdlYWtSZWYob2JzZXJ2ZXIpO1xuXHRpZiAoKGVsZW1lbnQ/LmVsZW1lbnQgPz8gZWxlbWVudCkgaW5zdGFuY2VvZiBOb2RlKSBvYnNlcnZlci5vYnNlcnZlKGVsZW1lbnQgPSB1bndyYXBGcm9tUXVlcnkoZWxlbWVudCksIHtcblx0XHRjaGlsZExpc3Q6IHRydWUsXG5cdFx0c3VidHJlZTogdHJ1ZVxuXHR9KTtcblx0Y29uc3Qgc2VsZWN0ZWQgPSBzYWZlUXVlcnlTZWxlY3RvckFsbChlbGVtZW50LCBzZWwpO1xuXHRpZiAoc2VsZWN0ZWQubGVuZ3RoID4gMCkgY2I/Lih7XG5cdFx0YWRkZWROb2Rlczogc2VsZWN0ZWQsXG5cdFx0cmVtb3ZlZE5vZGVzOiBbXVxuXHR9LCBvYnNlcnZlcik7XG5cdHJldHVybiBvYnNlcnZlcjtcbn07XG5cbi8vIHNyYy9taXhpbi9CZWhhdmlvci50c1xudmFyIGJvdW5kQmVoYXZpb3JzID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG52YXIgYmluZEJlaGF2aW9yID0gKGVsZW1lbnQsIGJlaFNldCwgYmVoYXZpb3IpID0+IHtcblx0bmV3IFdlYWtSZWYoZWxlbWVudCk7XG5cdGlmICghYmVoU2V0LmhhcyhiZWhhdmlvcikpIGJlaFNldC5hZGQoYmVoYXZpb3IpO1xuXHRyZXR1cm4gZWxlbWVudDtcbn07XG52YXIgcmVmbGVjdEJlaGF2aW9ycyA9IChlbGVtZW50LCBiZWhhdmlvcnMpID0+IHtcblx0aWYgKCFlbGVtZW50KSByZXR1cm47XG5cdGlmIChiZWhhdmlvcnMpIHtcblx0XHRjb25zdCBiZWhTZXQgPSBib3VuZEJlaGF2aW9ycy5nZXRPckluc2VydChlbGVtZW50LCAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpKTtcblx0XHRbLi4uYmVoYXZpb3JzPy52YWx1ZXM/LigpIHx8IFtdXS5tYXAoKGUpID0+IGJpbmRCZWhhdmlvcihlbGVtZW50LCBiZWhTZXQsIGUpKTtcblx0fVxuXHRyZXR1cm4gZWxlbWVudDtcbn07XG5cbi8vIHNyYy9taXhpbi9TdG9yZS50c1xudmFyIG5hbWVkU3RvcmVNYXBzU3ltYm9sID0gU3ltYm9sLmZvcihcImRvbS50c0BuYW1lZFN0b3JlTWFwc1wiKTtcbnZhciBuYW1lZFN0b3JlTWFwcyA9IGdsb2JhbFRoaXNbbmFtZWRTdG9yZU1hcHNTeW1ib2xdID8/PSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xudmFyIGdldFN0b3Jlc09mRWxlbWVudCA9IChtYXAsIGVsZW1lbnQpID0+IHtcblx0Y29uc3QgRSA9IFsuLi5tYXAuZW50cmllcygpIHx8IFtdXTtcblx0cmV0dXJuIG5ldyBNYXAoRT8ubWFwPy4oKFtuLCBtXSkgPT4gW24sIG0/LmdldD8uKGVsZW1lbnQpXSk/LmZpbHRlcj8uKChbbiwgZV0pID0+ICEhZSkgfHwgW10pO1xufTtcbnZhciBpc1dlYWtDb21wYXRpYmxlID0gKGVsZW1lbnQpID0+IHtcblx0cmV0dXJuICh0eXBlb2YgZWxlbWVudCA9PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBlbGVtZW50ID09IFwiZnVuY3Rpb25cIikgJiYgZWxlbWVudCAhPSBudWxsO1xufTtcbnZhciBiaW5kU3RvcmUgPSAoZWxlbWVudCwgbmFtZSwgb2JqKSA9PiB7XG5cdGlmICghaXNXZWFrQ29tcGF0aWJsZShlbGVtZW50KSAmJiBlbGVtZW50ICE9IG51bGwpIHJldHVybiBlbGVtZW50O1xuXHRsZXQgd2Vha01hcCA9IG5hbWVkU3RvcmVNYXBzLmdldChuYW1lKTtcblx0aWYgKCF3ZWFrTWFwKSB7XG5cdFx0d2Vha01hcCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xuXHRcdG5hbWVkU3RvcmVNYXBzLnNldChuYW1lLCB3ZWFrTWFwKTtcblx0fVxuXHRpZiAoIXdlYWtNYXAuaGFzKGVsZW1lbnQpICYmIGVsZW1lbnQgIT0gbnVsbCkgd2Vha01hcC5zZXQoZWxlbWVudCwgb2JqKTtcblx0cmV0dXJuIGVsZW1lbnQ7XG59O1xudmFyIHJlZmxlY3RTdG9yZXMgPSAoZWxlbWVudCwgc3RvcmVzKSA9PiB7XG5cdGlmICghZWxlbWVudCB8fCAhc3RvcmVzKSByZXR1cm47XG5cdGZvciAoY29uc3QgW25hbWUsIG9ial0gb2Ygc3RvcmVzLmVudHJpZXMoKSkgYmluZFN0b3JlKGVsZW1lbnQsIG5hbWUsIG9iaik7XG5cdHJldHVybiBlbGVtZW50O1xufTtcblxuLy8gc3JjL21peGluL01peGlucy50c1xudmFyIGdsb2JhbHMgPSBnbG9iYWxUaGlzO1xuZnVuY3Rpb24gc2hhcmVkKGtleSwgY3JlYXRlKSB7XG5cdGNvbnN0IHN5bWJvbCA9IFN5bWJvbC5mb3Ioa2V5KTtcblx0cmV0dXJuIGdsb2JhbHNbc3ltYm9sXSA/Pz0gY3JlYXRlKCk7XG59XG5mdW5jdGlvbiBoYXNET00oKSB7XG5cdHJldHVybiB0eXBlb2YgZG9jdW1lbnQgIT09IFwidW5kZWZpbmVkXCIgJiYgdHlwZW9mIEVsZW1lbnQgIT09IFwidW5kZWZpbmVkXCIgJiYgdHlwZW9mIEF0dHIgIT09IFwidW5kZWZpbmVkXCIgJiYgdHlwZW9mIE11dGF0aW9uT2JzZXJ2ZXIgIT09IFwidW5kZWZpbmVkXCI7XG59XG5mdW5jdGlvbiByZXF1aXJlRE9NKCkge1xuXHRpZiAoIWhhc0RPTSgpKSB0aHJvdyBuZXcgRXJyb3IoXCJDdXN0b20gQXR0cmlidXRlcyByZXF1aXJlIGEgYnJvd3NlciBET00uXCIpO1xufVxuZnVuY3Rpb24gcmVwb3J0KGVycm9yKSB7XG5cdGNvbnN0IGZuID0gZ2xvYmFscy5yZXBvcnRFcnJvcjtcblx0aWYgKHR5cGVvZiBmbiA9PT0gXCJmdW5jdGlvblwiKSBmbi5jYWxsKGdsb2JhbFRoaXMsIGVycm9yKTtcblx0ZWxzZSBjb25zb2xlLndhcm4oZXJyb3IpO1xufVxuZnVuY3Rpb24gc2FmZShjYWxsYmFjaykge1xuXHR0cnkge1xuXHRcdHJldHVybiBjYWxsYmFjaygpO1xuXHR9IGNhdGNoIChlcnJvcikge1xuXHRcdHJlcG9ydChlcnJvcik7XG5cdFx0cmV0dXJuO1xuXHR9XG59XG5mdW5jdGlvbiBkb21FcnJvcihtZXNzYWdlLCBuYW1lKSB7XG5cdHJldHVybiBuZXcgRE9NRXhjZXB0aW9uKG1lc3NhZ2UsIG5hbWUpO1xufVxuZnVuY3Rpb24gaXNWYWxpZEN1c3RvbUF0dHJpYnV0ZU5hbWUobmFtZSkge1xuXHRyZXR1cm4gL15bYS16XVteQS1aXFx0XFxuXFxmXFxyIFxcMC89Pl0qJC8udGVzdChuYW1lKSAmJiBuYW1lLmluY2x1ZGVzKFwiLVwiKSAmJiAhL14oYXJpYS18ZGF0YS18eG1sfHhsaW5rKS8udGVzdChuYW1lKSAmJiBuYW1lICE9PSBcImFjY2VwdC1jaGFyc2V0XCIgJiYgbmFtZSAhPT0gXCJodHRwLWVxdWl2XCI7XG59XG5mdW5jdGlvbiBhc3NlcnRBdHRyaWJ1dGVOYW1lKG5hbWUpIHtcblx0aWYgKCFpc1ZhbGlkQ3VzdG9tQXR0cmlidXRlTmFtZShuYW1lKSkgdGhyb3cgZG9tRXJyb3IoYEludmFsaWQgY3VzdG9tIGF0dHJpYnV0ZSBuYW1lOiAke25hbWV9YCwgXCJTeW50YXhFcnJvclwiKTtcbn1cbmZ1bmN0aW9uIGlzRWxlbWVudCQxKG5vZGUpIHtcblx0cmV0dXJuIG5vZGUubm9kZVR5cGUgPT09IDE7XG59XG5mdW5jdGlvbiBpc0hUTUwoZWxlbWVudCkge1xuXHRyZXR1cm4gZWxlbWVudC5uYW1lc3BhY2VVUkkgPT09IFwiaHR0cDovL3d3dy53My5vcmcvMTk5OS94aHRtbFwiO1xufVxuZnVuY3Rpb24gaXNTaGFkb3cobm9kZSkge1xuXHRyZXR1cm4gbm9kZS5ub2RlVHlwZSA9PT0gMTEgJiYgXCJob3N0XCIgaW4gbm9kZTtcbn1cbnZhciBib3VuZE1peGluU2V0ID0gc2hhcmVkKFwiZG9tLnRzQGJvdW5kTWl4aW5TZXRcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCkpO1xudmFyIG1peGluRWxlbWVudHMgPSBzaGFyZWQoXCJkb20udHNAbWl4aW5FbGVtZW50c1wiLCAoKSA9PiAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKSk7XG52YXIgbWl4aW5SZWdpc3RyeSA9IHNoYXJlZChcImRvbS50c0BtaXhpblJlZ2lzdHJ5XCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCkpO1xudmFyIG1peGluTmFtZXNwYWNlID0gc2hhcmVkKFwiZG9tLnRzQG1peGluTmFtZXNwYWNlXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpKTtcbnZhciBlbmdpbmUgPSBzaGFyZWQoXCJkb20udHNAbWl4aW5zMi5lbmdpbmVcIiwgKCkgPT4gKHtcblx0YmluZGluZ3M6IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpLFxuXHRyb290czogLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKSxcblx0d2F0Y2hlczogLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKSxcblx0cGVuZGluZzogLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKSxcblx0cXVldWVkOiBmYWxzZSxcblx0ZGF0YVNvdXJjZTogU3ltYm9sKFwiZGF0YS1taXhpblwiKSxcblx0bWFudWFsU291cmNlOiBTeW1ib2woXCJtYW51YWxcIiksXG5cdGNsb3NlZFNoYWRvd3M6IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpLFxuXHRwcm9jZXNzaW5nOiBmYWxzZVxufSkpO1xudmFyIHJvb3RzID0gZW5naW5lLnJvb3RzO1xuZnVuY3Rpb24gc2hhZG93T2YoZWxlbWVudCkge1xuXHRyZXR1cm4gZWxlbWVudC5zaGFkb3dSb290ID8/IGVuZ2luZS5jbG9zZWRTaGFkb3dzLmdldChlbGVtZW50KSA/PyBudWxsO1xufVxuZnVuY3Rpb24qIGVsZW1lbnRzSW4ocm9vdCkge1xuXHRjb25zdCBzdGFjayA9IFtyb290XTtcblx0d2hpbGUgKHN0YWNrLmxlbmd0aCkge1xuXHRcdGNvbnN0IG5vZGUgPSBzdGFjay5wb3AoKTtcblx0XHRpZiAoaXNFbGVtZW50JDEobm9kZSkpIHlpZWxkIG5vZGU7XG5cdFx0Zm9yIChsZXQgY2hpbGQgPSBub2RlLmxhc3RDaGlsZDsgY2hpbGQ7IGNoaWxkID0gY2hpbGQucHJldmlvdXNTaWJsaW5nKSBzdGFjay5wdXNoKGNoaWxkKTtcblx0XHRpZiAoaXNFbGVtZW50JDEobm9kZSkpIHtcblx0XHRcdGNvbnN0IHNoYWRvdyA9IHNoYWRvd09mKG5vZGUpO1xuXHRcdFx0aWYgKHNoYWRvdykgc3RhY2sucHVzaChzaGFkb3cpO1xuXHRcdH1cblx0fVxufVxuZnVuY3Rpb24qIGxpZ2h0RWxlbWVudHNJbihyb290KSB7XG5cdGNvbnN0IHN0YWNrID0gW3Jvb3RdO1xuXHR3aGlsZSAoc3RhY2subGVuZ3RoKSB7XG5cdFx0Y29uc3Qgbm9kZSA9IHN0YWNrLnBvcCgpO1xuXHRcdGlmIChpc0VsZW1lbnQkMShub2RlKSkgeWllbGQgbm9kZTtcblx0XHRmb3IgKGxldCBjaGlsZCA9IG5vZGUubGFzdENoaWxkOyBjaGlsZDsgY2hpbGQgPSBjaGlsZC5wcmV2aW91c1NpYmxpbmcpIHN0YWNrLnB1c2goY2hpbGQpO1xuXHR9XG59XG5mdW5jdGlvbiBhdHRyaWJ1dGVzRm9yKGJpbmRpbmcpIHtcblx0Y29uc3QgcmVzdWx0ID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKTtcblx0Zm9yIChjb25zdCBzb3VyY2Ugb2YgYmluZGluZz8uc291cmNlcyA/PyBbXSkgaWYgKHR5cGVvZiBzb3VyY2UgPT09IFwib2JqZWN0XCIgJiYgc291cmNlLm5vZGVUeXBlID09PSAyKSByZXN1bHQuYWRkKHNvdXJjZSk7XG5cdHJldHVybiByZXN1bHQ7XG59XG5mdW5jdGlvbiBnZXRFbGVtZW50UmVsYXRlZChlbGVtZW50LCBtaXhpbiwgYXR0cmlidXRlKSB7XG5cdGNvbnN0IGJpbmRpbmcgPSBtaXhpbiA/IGVuZ2luZS5iaW5kaW5ncy5nZXQoZWxlbWVudCk/LmdldChtaXhpbikgOiB2b2lkIDA7XG5cdGNvbnN0IGF0dHJpYnV0ZXMgPSBhdHRyaWJ1dGVzRm9yKGJpbmRpbmcpO1xuXHRhdHRyaWJ1dGUgPz89IGF0dHJpYnV0ZXMudmFsdWVzKCkubmV4dCgpLnZhbHVlID8/IGJpbmRpbmc/Lmxhc3RBdHRyaWJ1dGU7XG5cdHJldHVybiB7XG5cdFx0c3RvcmVTZXQ6IGdldFN0b3Jlc09mRWxlbWVudChuYW1lZFN0b3JlTWFwcywgZWxlbWVudCksXG5cdFx0bWl4aW5TZXQ6IGJvdW5kTWl4aW5TZXQuZ2V0KGVsZW1lbnQpLFxuXHRcdGJlaGF2aW9yU2V0OiBib3VuZEJlaGF2aW9ycy5nZXQoZWxlbWVudCksXG5cdFx0YXR0cmlidXRlLFxuXHRcdGF0dHJpYnV0ZXMsXG5cdFx0dmFsdWU6IGF0dHJpYnV0ZT8udmFsdWUsXG5cdFx0c2lnbmFsOiBiaW5kaW5nPy5jb250cm9sbGVyPy5zaWduYWxcblx0fTtcbn1cbmZ1bmN0aW9uIGJpbmRpbmdGb3IoZWxlbWVudCwgbWl4aW4pIHtcblx0bGV0IG1hcCA9IGVuZ2luZS5iaW5kaW5ncy5nZXQoZWxlbWVudCk7XG5cdGlmICghbWFwKSBlbmdpbmUuYmluZGluZ3Muc2V0KGVsZW1lbnQsIG1hcCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCkpO1xuXHRsZXQgYmluZGluZyA9IG1hcC5nZXQobWl4aW4pO1xuXHRpZiAoIWJpbmRpbmcpIG1hcC5zZXQobWl4aW4sIGJpbmRpbmcgPSB7XG5cdFx0c291cmNlczogLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKSxcblx0XHRjb25uZWN0ZWQ6IGZhbHNlLFxuXHRcdGRvY3VtZW50OiBlbGVtZW50Lm93bmVyRG9jdW1lbnQsXG5cdFx0cmVjb25jaWxpbmc6IGZhbHNlLFxuXHRcdGRpcnR5OiBmYWxzZVxuXHR9KTtcblx0cmV0dXJuIGJpbmRpbmc7XG59XG5mdW5jdGlvbiBjYWxsTWl4aW4oZWxlbWVudCwgbWl4aW4sIG5hbWUsIGF0dHJpYnV0ZSwgLi4uZXh0cmEpIHtcblx0Y29uc3QgY2FsbGJhY2sgPSBtaXhpbltuYW1lXTtcblx0aWYgKHR5cGVvZiBjYWxsYmFjayAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm47XG5cdHJldHVybiBzYWZlKCgpID0+IFJlZmxlY3QuYXBwbHkoY2FsbGJhY2ssIG1peGluLCBbXG5cdFx0bmV3IFdlYWtSZWYoZWxlbWVudCksXG5cdFx0bWl4aW4sXG5cdFx0Z2V0RWxlbWVudFJlbGF0ZWQoZWxlbWVudCwgbWl4aW4sIGF0dHJpYnV0ZSksXG5cdFx0Li4uZXh0cmFcblx0XSkpO1xufVxuZnVuY3Rpb24gcmVjb25jaWxlQmluZGluZyhlbGVtZW50LCBtaXhpbiwgYmluZGluZykge1xuXHRpZiAoYmluZGluZy5yZWNvbmNpbGluZykge1xuXHRcdGJpbmRpbmcuZGlydHkgPSB0cnVlO1xuXHRcdHJldHVybjtcblx0fVxuXHRiaW5kaW5nLnJlY29uY2lsaW5nID0gdHJ1ZTtcblx0dHJ5IHtcblx0XHRmb3IgKGxldCB0dXJuID0gMDsgdHVybiA8IDMyOyB0dXJuKyspIHtcblx0XHRcdGJpbmRpbmcuZGlydHkgPSBmYWxzZTtcblx0XHRcdGNvbnN0IG9sZERvY3VtZW50ID0gYmluZGluZy5kb2N1bWVudDtcblx0XHRcdGJpbmRpbmcuZG9jdW1lbnQgPSBlbGVtZW50Lm93bmVyRG9jdW1lbnQ7XG5cdFx0XHRpZiAob2xkRG9jdW1lbnQgIT09IGJpbmRpbmcuZG9jdW1lbnQpIGNhbGxNaXhpbihlbGVtZW50LCBtaXhpbiwgXCJhZG9wdGVkQ2FsbGJhY2tcIiwgdm9pZCAwLCBvbGREb2N1bWVudCwgYmluZGluZy5kb2N1bWVudCk7XG5cdFx0XHRjb25zdCB3YW50ZWQgPSBiaW5kaW5nLnNvdXJjZXMuc2l6ZSA+IDAgJiYgZWxlbWVudC5pc0Nvbm5lY3RlZDtcblx0XHRcdGlmICh3YW50ZWQgIT09IGJpbmRpbmcuY29ubmVjdGVkKSB7XG5cdFx0XHRcdGJpbmRpbmcuY29ubmVjdGVkID0gd2FudGVkO1xuXHRcdFx0XHRsZXQgc2V0ID0gYm91bmRNaXhpblNldC5nZXQoZWxlbWVudCk7XG5cdFx0XHRcdGlmICghc2V0KSBib3VuZE1peGluU2V0LnNldChlbGVtZW50LCBzZXQgPSAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtTZXQoKSk7XG5cdFx0XHRcdGxldCBlbGVtZW50cyA9IG1peGluRWxlbWVudHMuZ2V0KG1peGluKTtcblx0XHRcdFx0aWYgKCFlbGVtZW50cykgbWl4aW5FbGVtZW50cy5zZXQobWl4aW4sIGVsZW1lbnRzID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrU2V0KCkpO1xuXHRcdFx0XHRpZiAod2FudGVkKSB7XG5cdFx0XHRcdFx0c2V0LmFkZChtaXhpbik7XG5cdFx0XHRcdFx0ZWxlbWVudHMuYWRkKGVsZW1lbnQpO1xuXHRcdFx0XHRcdGJpbmRpbmcuY29udHJvbGxlciA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcblx0XHRcdFx0XHRjb25zdCBjbGVhbnVwID0gY2FsbE1peGluKGVsZW1lbnQsIG1peGluLCBcImNvbm5lY3RcIik7XG5cdFx0XHRcdFx0aWYgKHR5cGVvZiBjbGVhbnVwID09PSBcImZ1bmN0aW9uXCIpIGJpbmRpbmcuY2xlYW51cCA9IGNsZWFudXA7XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0c2V0LmRlbGV0ZShtaXhpbik7XG5cdFx0XHRcdFx0ZWxlbWVudHMuZGVsZXRlKGVsZW1lbnQpO1xuXHRcdFx0XHRcdGNvbnN0IGNsZWFudXAgPSBiaW5kaW5nLmNsZWFudXA7XG5cdFx0XHRcdFx0YmluZGluZy5jbGVhbnVwID0gdm9pZCAwO1xuXHRcdFx0XHRcdHNhZmUoKCkgPT4gYmluZGluZy5jb250cm9sbGVyPy5hYm9ydCgpKTtcblx0XHRcdFx0XHRpZiAoY2xlYW51cCkgc2FmZShjbGVhbnVwKTtcblx0XHRcdFx0XHRjYWxsTWl4aW4oZWxlbWVudCwgbWl4aW4sIFwiZGlzY29ubmVjdFwiKTtcblx0XHRcdFx0XHRiaW5kaW5nLmNvbnRyb2xsZXIgPSB2b2lkIDA7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdGlmICghYmluZGluZy5kaXJ0eSkgYnJlYWs7XG5cdFx0XHRpZiAodHVybiA9PT0gMzEpIHtcblx0XHRcdFx0cmVwb3J0KC8qIEBfX1BVUkVfXyAqLyBuZXcgRXJyb3IoXCJBIG1peGluIHJlcGVhdGVkbHkgY2hhbmdlZCBpdHMgb3duIGJpbmRpbmcgZHVyaW5nIGxpZmVjeWNsZSBkZWxpdmVyeS5cIikpO1xuXHRcdFx0XHRlbnF1ZXVlKGVsZW1lbnQpO1xuXHRcdFx0fVxuXHRcdH1cblx0fSBmaW5hbGx5IHtcblx0XHRiaW5kaW5nLnJlY29uY2lsaW5nID0gZmFsc2U7XG5cdH1cblx0aWYgKCFiaW5kaW5nLnNvdXJjZXMuc2l6ZSAmJiAhYmluZGluZy5jb25uZWN0ZWQpIGVuZ2luZS5iaW5kaW5ncy5nZXQoZWxlbWVudCk/LmRlbGV0ZShtaXhpbik7XG59XG5mdW5jdGlvbiBhY3F1aXJlKGVsZW1lbnQsIG1peGluLCBzb3VyY2UpIHtcblx0Y29uc3QgYmluZGluZyA9IGJpbmRpbmdGb3IoZWxlbWVudCwgbWl4aW4pO1xuXHRiaW5kaW5nLnNvdXJjZXMuYWRkKHNvdXJjZSk7XG5cdGlmICh0eXBlb2Ygc291cmNlID09PSBcIm9iamVjdFwiICYmIHNvdXJjZS5ub2RlVHlwZSA9PT0gMikgYmluZGluZy5sYXN0QXR0cmlidXRlID0gc291cmNlO1xuXHRyZWNvbmNpbGVCaW5kaW5nKGVsZW1lbnQsIG1peGluLCBiaW5kaW5nKTtcbn1cbmZ1bmN0aW9uIHJlbGVhc2UoZWxlbWVudCwgbWl4aW4sIHNvdXJjZSkge1xuXHRjb25zdCBiaW5kaW5nID0gZW5naW5lLmJpbmRpbmdzLmdldChlbGVtZW50KT8uZ2V0KG1peGluKTtcblx0aWYgKCFiaW5kaW5nKSByZXR1cm47XG5cdGJpbmRpbmcuc291cmNlcy5kZWxldGUoc291cmNlKTtcblx0cmVjb25jaWxlQmluZGluZyhlbGVtZW50LCBtaXhpbiwgYmluZGluZyk7XG59XG5mdW5jdGlvbiBlbnF1ZXVlKGVsZW1lbnQpIHtcblx0ZW5naW5lLnBlbmRpbmcuYWRkKGVsZW1lbnQpO1xuXHRpZiAoIWVuZ2luZS5xdWV1ZWQpIHtcblx0XHRlbmdpbmUucXVldWVkID0gdHJ1ZTtcblx0XHRxdWV1ZU1pY3JvdGFzaygoKSA9PiB7XG5cdFx0XHRlbmdpbmUucXVldWVkID0gZmFsc2U7XG5cdFx0XHRkcmFpblBlbmRpbmcoKTtcblx0XHR9KTtcblx0fVxufVxuZnVuY3Rpb24gZHJhaW5QZW5kaW5nKCkge1xuXHRpZiAoZW5naW5lLnByb2Nlc3NpbmcpIHJldHVybjtcblx0ZW5naW5lLnByb2Nlc3NpbmcgPSB0cnVlO1xuXHR0cnkge1xuXHRcdGNvbnN0IHBlbmRpbmcgPSBbLi4uZW5naW5lLnBlbmRpbmddO1xuXHRcdGVuZ2luZS5wZW5kaW5nLmNsZWFyKCk7XG5cdFx0Zm9yIChjb25zdCBlbGVtZW50IG9mIHBlbmRpbmcpIHNhZmUoKCkgPT4gdXBkYXRlQWxsTWl4aW5zKGVsZW1lbnQpKTtcblx0fSBmaW5hbGx5IHtcblx0XHRlbmdpbmUucHJvY2Vzc2luZyA9IGZhbHNlO1xuXHR9XG59XG5mdW5jdGlvbiBkYXRhTmFtZXMoZWxlbWVudCkge1xuXHRyZXR1cm4gbmV3IFNldCgoZWxlbWVudC5nZXRBdHRyaWJ1dGUoXCJkYXRhLW1peGluXCIpID8/IFwiXCIpLnNwbGl0KC9cXHMrLykuZmlsdGVyKEJvb2xlYW4pKTtcbn1cbmZ1bmN0aW9uIHdyaXRlRGF0YU5hbWVzKGVsZW1lbnQsIG5hbWVzKSB7XG5cdGNvbnN0IG5leHQgPSBbLi4ubmFtZXNdLmpvaW4oXCIgXCIpO1xuXHRpZiAobmV4dCkge1xuXHRcdGlmIChlbGVtZW50LmdldEF0dHJpYnV0ZShcImRhdGEtbWl4aW5cIikgIT09IG5leHQpIGVsZW1lbnQuc2V0QXR0cmlidXRlKFwiZGF0YS1taXhpblwiLCBuZXh0KTtcblx0fSBlbHNlIGlmIChlbGVtZW50Lmhhc0F0dHJpYnV0ZShcImRhdGEtbWl4aW5cIikpIGVsZW1lbnQucmVtb3ZlQXR0cmlidXRlKFwiZGF0YS1taXhpblwiKTtcbn1cbmZ1bmN0aW9uIHVwZGF0ZUFsbE1peGlucyhlbGVtZW50KSB7XG5cdGNvbnN0IHNlbGVjdGVkID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKTtcblx0Zm9yIChjb25zdCBuYW1lIG9mIGRhdGFOYW1lcyhlbGVtZW50KSkge1xuXHRcdGNvbnN0IG1peGluID0gbWl4aW5SZWdpc3RyeS5nZXQobmFtZSk7XG5cdFx0aWYgKG1peGluKSBzZWxlY3RlZC5hZGQobWl4aW4pO1xuXHR9XG5cdGZvciAoY29uc3QgW21peGluLCBiaW5kaW5nXSBvZiBbLi4uZW5naW5lLmJpbmRpbmdzLmdldChlbGVtZW50KSA/PyBbXV0pIGlmIChiaW5kaW5nLnNvdXJjZXMuaGFzKGVuZ2luZS5kYXRhU291cmNlKSAmJiAhc2VsZWN0ZWQuaGFzKG1peGluKSkgcmVsZWFzZShlbGVtZW50LCBtaXhpbiwgZW5naW5lLmRhdGFTb3VyY2UpO1xuXHRmb3IgKGNvbnN0IG1peGluIG9mIHNlbGVjdGVkKSBhY3F1aXJlKGVsZW1lbnQsIG1peGluLCBlbmdpbmUuZGF0YVNvdXJjZSk7XG5cdGZvciAoY29uc3QgW21peGluLCBiaW5kaW5nXSBvZiBbLi4uZW5naW5lLmJpbmRpbmdzLmdldChlbGVtZW50KSA/PyBbXV0pIHJlY29uY2lsZUJpbmRpbmcoZWxlbWVudCwgbWl4aW4sIGJpbmRpbmcpO1xuXHRyZXR1cm4gZWxlbWVudDtcbn1cbmZ1bmN0aW9uIHVwZGF0ZU1peGluQXR0cmlidXRlcyhlbGVtZW50LCBtaXhpbikge1xuXHRyZXR1cm4gdXBkYXRlQWxsTWl4aW5zKGVsZW1lbnQpO1xufVxuZnVuY3Rpb24gdXBkYXRlTWl4aW5BdHRyaWJ1dGVzQWxsKGVsZW1lbnRzLCBtaXhpbikge1xuXHRmb3IgKGNvbnN0IGVsZW1lbnQgb2YgZWxlbWVudHMpIGlmIChtaXhpbikgdXBkYXRlTWl4aW5BdHRyaWJ1dGVzKGVsZW1lbnQsIG1peGluKTtcblx0ZWxzZSB1cGRhdGVBbGxNaXhpbnMoZWxlbWVudCk7XG59XG5mdW5jdGlvbiB1cGRhdGVNaXhpbkF0dHJpYnV0ZXNBbGxJblJvb3RzKG1peGluKSB7XG5cdGZvciAoY29uc3Qgcm9vdCBvZiByb290cykgdXBkYXRlTWl4aW5BdHRyaWJ1dGVzQWxsKGVsZW1lbnRzSW4ocm9vdCksIG1peGluKTtcbn1cbmZ1bmN0aW9uIGJpbmRNaXhpbnMoZWxlbWVudCwgbWl4aW4sIG1peFNldCkge1xuXHRpZiAobWl4U2V0ICYmICFib3VuZE1peGluU2V0LmhhcyhlbGVtZW50KSkgYm91bmRNaXhpblNldC5zZXQoZWxlbWVudCwgbWl4U2V0KTtcblx0Y29uc3QgbmFtZSA9IG1peGluTmFtZXNwYWNlLmdldChtaXhpbikgPz8gbWl4aW4ubmFtZTtcblx0aWYgKG5hbWUpIHtcblx0XHRjb25zdCBuYW1lcyA9IGRhdGFOYW1lcyhlbGVtZW50KTtcblx0XHRuYW1lcy5hZGQobmFtZSk7XG5cdFx0d3JpdGVEYXRhTmFtZXMoZWxlbWVudCwgbmFtZXMpO1xuXHR9XG5cdGFjcXVpcmUoZWxlbWVudCwgbWl4aW4sIGVuZ2luZS5tYW51YWxTb3VyY2UpO1xuXHR1cGRhdGVBbGxNaXhpbnMoZWxlbWVudCk7XG5cdHJldHVybiBlbGVtZW50O1xufVxuZnVuY3Rpb24gdW5iaW5kTWl4aW5zKGVsZW1lbnQsIG1peGluLCByZWZsZWN0ID0gdHJ1ZSkge1xuXHRpZiAocmVmbGVjdCkge1xuXHRcdGNvbnN0IG5hbWUgPSBtaXhpbk5hbWVzcGFjZS5nZXQobWl4aW4pID8/IG1peGluLm5hbWU7XG5cdFx0aWYgKG5hbWUpIHtcblx0XHRcdGNvbnN0IG5hbWVzID0gZGF0YU5hbWVzKGVsZW1lbnQpO1xuXHRcdFx0bmFtZXMuZGVsZXRlKG5hbWUpO1xuXHRcdFx0d3JpdGVEYXRhTmFtZXMoZWxlbWVudCwgbmFtZXMpO1xuXHRcdH1cblx0fVxuXHRyZWxlYXNlKGVsZW1lbnQsIG1peGluLCBlbmdpbmUubWFudWFsU291cmNlKTtcblx0cmV0dXJuIHVwZGF0ZUFsbE1peGlucyhlbGVtZW50KTtcbn1cbmZ1bmN0aW9uIHJlZmxlY3RNaXhpbnMoZWxlbWVudCwgbWl4aW5zKSB7XG5cdGlmICghZWxlbWVudCkgcmV0dXJuIGVsZW1lbnQ7XG5cdGNvbnN0IHZhbHVlcyA9IG1peGlucyBpbnN0YW5jZW9mIE1hcCA/IG1peGlucy52YWx1ZXMoKSA6IG1peGlucyA/PyBbXTtcblx0Zm9yIChjb25zdCBtaXhpbiBvZiB2YWx1ZXMpIGJpbmRNaXhpbnMoZWxlbWVudCwgbWl4aW4pO1xuXHRyZXR1cm4gZWxlbWVudDtcbn1cbmZ1bmN0aW9uIHJlZ2lzdGVyTWl4aW4obmFtZSwgbWl4aW4pIHtcblx0Y29uc3Qga2V5ID0gbmFtZS50cmltKCk7XG5cdGlmICgha2V5IHx8IC9cXHMvLnRlc3Qoa2V5KSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIk1peGluIG5hbWUgbXVzdCBiZSBhIG5vbi1lbXB0eSB0b2tlbi5cIik7XG5cdGlmICghbWl4aW4gfHwgdHlwZW9mIG1peGluICE9PSBcIm9iamVjdFwiICYmIHR5cGVvZiBtaXhpbiAhPT0gXCJmdW5jdGlvblwiKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiTWl4aW4gbXVzdCBiZSBhbiBvYmplY3QuXCIpO1xuXHRjb25zdCBleGlzdGluZyA9IG1peGluUmVnaXN0cnkuZ2V0KGtleSk7XG5cdGlmIChleGlzdGluZyAmJiBleGlzdGluZyAhPT0gbWl4aW4pIHtcblx0XHRjb25zb2xlLndhcm4oYE1peGluIG5hbWUgYWxyZWFkeSByZWdpc3RlcmVkOiAke2tleX1gKTtcblx0XHRyZXR1cm47XG5cdH1cblx0Y29uc3QgcHJldmlvdXNOYW1lID0gbWl4aW5OYW1lc3BhY2UuZ2V0KG1peGluKTtcblx0aWYgKHByZXZpb3VzTmFtZSAmJiBwcmV2aW91c05hbWUgIT09IGtleSkgdGhyb3cgbmV3IEVycm9yKGBNaXhpbiBhbHJlYWR5IG5hbWVkOiAke3ByZXZpb3VzTmFtZX1gKTtcblx0bWl4aW5SZWdpc3RyeS5zZXQoa2V5LCBtaXhpbik7XG5cdG1peGluTmFtZXNwYWNlLnNldChtaXhpbiwga2V5KTtcblx0Zm9yIChjb25zdCByb290IG9mIHJvb3RzKSBmb3IgKGNvbnN0IGVsZW1lbnQgb2YgZWxlbWVudHNJbihyb290KSkgZW5xdWV1ZShlbGVtZW50KTtcblx0cmV0dXJuIG1peGluO1xufVxuZnVuY3Rpb24gdW5yZWdpc3Rlck1peGluKG5hbWUpIHtcblx0Y29uc3QgbWl4aW4gPSBtaXhpblJlZ2lzdHJ5LmdldChuYW1lKTtcblx0aWYgKCFtaXhpbikgcmV0dXJuIGZhbHNlO1xuXHRtaXhpblJlZ2lzdHJ5LmRlbGV0ZShuYW1lKTtcblx0aWYgKG1peGluTmFtZXNwYWNlLmdldChtaXhpbikgPT09IG5hbWUpIG1peGluTmFtZXNwYWNlLmRlbGV0ZShtaXhpbik7XG5cdGZvciAoY29uc3Qgcm9vdCBvZiByb290cykgZm9yIChjb25zdCBlbGVtZW50IG9mIGVsZW1lbnRzSW4ocm9vdCkpIGVucXVldWUoZWxlbWVudCk7XG5cdHJldHVybiB0cnVlO1xufVxudmFyIG5hbWVSZWdpc3RyeUYgPSBzaGFyZWQoXCJkb20udHNAbWl4aW5zMi5uYW1lUmVnaXN0cnlGXCIsICgpID0+IHR5cGVvZiBGaW5hbGl6YXRpb25SZWdpc3RyeSA9PT0gXCJ1bmRlZmluZWRcIiA/IHZvaWQgMCA6IG5ldyBGaW5hbGl6YXRpb25SZWdpc3RyeSgoKSA9PiB7fSkpO1xuZnVuY3Rpb24gY2FwdHVyZURpc3Bvc2VyKHJlc3VsdCwgbGlzdCkge1xuXHRpZiAodHlwZW9mIHJlc3VsdCA9PT0gXCJmdW5jdGlvblwiKSBsaXN0LnB1c2gocmVzdWx0KTtcbn1cbmZ1bmN0aW9uIHJlY29uY2lsZVRyZWVTb29uKHJvb3QpIHtcblx0Zm9yIChjb25zdCBlbGVtZW50IG9mIGVsZW1lbnRzSW4ocm9vdCkpIHtcblx0XHRjb25zdCBzaGFkb3cgPSBzaGFkb3dPZihlbGVtZW50KTtcblx0XHRpZiAoc2hhZG93ICYmICFyb290cy5oYXMoc2hhZG93KSkgYWRkUm9vdChzaGFkb3cpO1xuXHRcdGVucXVldWUoZWxlbWVudCk7XG5cdH1cbn1cbmZ1bmN0aW9uIGhhbmRsZVJvb3RSZWNvcmRzKHJlY29yZHMpIHtcblx0Zm9yIChjb25zdCByZWNvcmQgb2YgcmVjb3Jkcykge1xuXHRcdGlmIChyZWNvcmQudHlwZSA9PT0gXCJhdHRyaWJ1dGVzXCIgJiYgaXNFbGVtZW50JDEocmVjb3JkLnRhcmdldCkpIGVucXVldWUocmVjb3JkLnRhcmdldCk7XG5cdFx0aWYgKHJlY29yZC50eXBlID09PSBcImNoaWxkTGlzdFwiKSB7XG5cdFx0XHRmb3IgKGNvbnN0IG5vZGUgb2YgcmVjb3JkLnJlbW92ZWROb2RlcykgcmVjb25jaWxlVHJlZVNvb24obm9kZSk7XG5cdFx0XHRmb3IgKGNvbnN0IG5vZGUgb2YgcmVjb3JkLmFkZGVkTm9kZXMpIHJlY29uY2lsZVRyZWVTb29uKG5vZGUpO1xuXHRcdH1cblx0fVxufVxuZnVuY3Rpb24gYWRkUm9vdChyb290ID0gdHlwZW9mIGRvY3VtZW50ICE9PSBcInVuZGVmaW5lZFwiID8gZG9jdW1lbnQgOiBudWxsKSB7XG5cdGlmICghcm9vdCkgcmV0dXJuO1xuXHRyZXF1aXJlRE9NKCk7XG5cdGlmIChyb290cy5oYXMocm9vdCkpIHJldHVybiByb290O1xuXHRyb290cy5hZGQocm9vdCk7XG5cdGNvbnN0IGRpc3Bvc2VycyA9IFtdO1xuXHRjb25zdCBvYnNlcnZlciA9IG5ldyBNdXRhdGlvbk9ic2VydmVyKGhhbmRsZVJvb3RSZWNvcmRzKTtcblx0ZW5naW5lLndhdGNoZXMuc2V0KHJvb3QsIHtcblx0XHRvYnNlcnZlcixcblx0XHRkaXNwb3NlcnNcblx0fSk7XG5cdG9ic2VydmVyLm9ic2VydmUocm9vdCwge1xuXHRcdGNoaWxkTGlzdDogdHJ1ZSxcblx0XHRzdWJ0cmVlOiB0cnVlLFxuXHRcdGF0dHJpYnV0ZXM6IHRydWVcblx0fSk7XG5cdGNhcHR1cmVEaXNwb3NlcihvYnNlcnZlQXR0cmlidXRlQnlTZWxlY3Rvcihyb290LCBcIipcIiwgXCJkYXRhLW1peGluXCIsIChtdXRhdGlvbikgPT4ge1xuXHRcdGlmIChpc0VsZW1lbnQkMShtdXRhdGlvbi50YXJnZXQpKSBlbnF1ZXVlKG11dGF0aW9uLnRhcmdldCk7XG5cdH0pLCBkaXNwb3NlcnMpO1xuXHRjYXB0dXJlRGlzcG9zZXIob2JzZXJ2ZUJ5U2VsZWN0b3Iocm9vdCwgXCJbZGF0YS1taXhpbl1cIiwgKG11dGF0aW9uKSA9PiB7XG5cdFx0Zm9yIChjb25zdCBub2RlIG9mIG11dGF0aW9uLnJlbW92ZWROb2RlcykgcmVjb25jaWxlVHJlZVNvb24obm9kZSk7XG5cdFx0Zm9yIChjb25zdCBub2RlIG9mIG11dGF0aW9uLmFkZGVkTm9kZXMpIHJlY29uY2lsZVRyZWVTb29uKG5vZGUpO1xuXHR9KSwgZGlzcG9zZXJzKTtcblx0dHJ5IHtcblx0XHRjYXB0dXJlRGlzcG9zZXIob2JzZXJ2ZVN0eWxlVHJlZShyb290KSwgZGlzcG9zZXJzKTtcblx0fSBjYXRjaCAoZSkge1xuXHRcdGNvbnNvbGUud2FybihlKTtcblx0fVxuXHRwb2x5ZmlsbFN0YXRlLnJ1bnRpbWU/Lm9ic2VydmVSb290KHJvb3QpO1xuXHRyZWNvbmNpbGVUcmVlU29vbihyb290KTtcblx0cmV0dXJuIHJvb3Q7XG59XG5mdW5jdGlvbiByZW1vdmVSb290KHJvb3QpIHtcblx0Y29uc3Qgd2F0Y2ggPSBlbmdpbmUud2F0Y2hlcy5nZXQocm9vdCk7XG5cdGlmICh3YXRjaCkge1xuXHRcdHdhdGNoLm9ic2VydmVyLmRpc2Nvbm5lY3QoKTtcblx0XHRmb3IgKGNvbnN0IGRpc3Bvc2Ugb2Ygd2F0Y2guZGlzcG9zZXJzKSBzYWZlKGRpc3Bvc2UpO1xuXHRcdGVuZ2luZS53YXRjaGVzLmRlbGV0ZShyb290KTtcblx0fVxuXHRyZXR1cm4gcm9vdHMuZGVsZXRlKHJvb3QpO1xufVxudmFyIERPTU1peGluID0gY2xhc3Mge1xuXHRjb25zdHJ1Y3RvcihuYW1lID0gbnVsbCkge1xuXHRcdGlmIChuYW1lKSByZWdpc3Rlck1peGluKG5hbWUsIHRoaXMpO1xuXHR9XG5cdGNvbm5lY3QoX2VsZW1lbnQsIF9zZWxmLCBfcmVsYXRlZCkge1xuXHRcdHJldHVybiB0aGlzO1xuXHR9XG5cdGRpc2Nvbm5lY3QoX2VsZW1lbnQsIF9zZWxmLCBfcmVsYXRlZCkge1xuXHRcdHJldHVybiB0aGlzO1xuXHR9XG5cdHN0b3JlRm9yRWxlbWVudChlbGVtZW50KSB7XG5cdFx0cmV0dXJuIG5hbWVkU3RvcmVNYXBzLmdldCh0aGlzLm5hbWUgPz8gXCJcIik/LmdldChlbGVtZW50KTtcblx0fVxuXHRyZWxhdGVkRm9yRWxlbWVudChlbGVtZW50KSB7XG5cdFx0cmV0dXJuIGdldEVsZW1lbnRSZWxhdGVkKGVsZW1lbnQsIHRoaXMpO1xuXHR9XG5cdGdldCBlbGVtZW50cygpIHtcblx0XHRyZXR1cm4gbWl4aW5FbGVtZW50cy5nZXQodGhpcyk7XG5cdH1cblx0Z2V0IHN0b3JhZ2UoKSB7XG5cdFx0cmV0dXJuIG5hbWVkU3RvcmVNYXBzLmdldCh0aGlzLm5hbWUgPz8gXCJcIik7XG5cdH1cblx0Z2V0IG5hbWUoKSB7XG5cdFx0cmV0dXJuIG1peGluTmFtZXNwYWNlLmdldCh0aGlzKTtcblx0fVxufTtcbnZhciBwb2x5ZmlsbFN0YXRlID0gc2hhcmVkKFwiZG9tLnRzQG1peGluczIuYXR0cmlidXRlUG9seWZpbGxcIiwgKCkgPT4gKHt9KSk7XG5mdW5jdGlvbiBpc1N1cHBvcnRlZCgpIHtcblx0cmV0dXJuIHR5cGVvZiBnbG9iYWxzLkN1c3RvbUF0dHJpYnV0ZVJlZ2lzdHJ5ID09PSBcImZ1bmN0aW9uXCIgJiYgZ2xvYmFscy5jdXN0b21BdHRyaWJ1dGVzICE9IG51bGwgJiYgdHlwZW9mIGdsb2JhbHMuY3VzdG9tQXR0cmlidXRlcy5kZWZpbmUgPT09IFwiZnVuY3Rpb25cIjtcbn1cbmZ1bmN0aW9uIGlzUG9seWZpbGxlZCgpIHtcblx0cmV0dXJuICEhcG9seWZpbGxTdGF0ZS5ydW50aW1lICYmIGdsb2JhbHMuQ3VzdG9tQXR0cmlidXRlUmVnaXN0cnkgPT09IHBvbHlmaWxsU3RhdGUucnVudGltZS5SZWdpc3RyeTtcbn1cbmZ1bmN0aW9uIGFwcGx5KCkge1xuXHRyZXF1aXJlRE9NKCk7XG5cdGlmIChpc1N1cHBvcnRlZCgpKSByZXR1cm4gZ2xvYmFscy5jdXN0b21BdHRyaWJ1dGVzO1xuXHRpZiAoZ2xvYmFscy5DdXN0b21BdHRyaWJ1dGVSZWdpc3RyeSAhPSBudWxsIHx8IGdsb2JhbHMuY3VzdG9tQXR0cmlidXRlcyAhPSBudWxsKSB0aHJvdyBuZXcgRXJyb3IoXCJBIHBhcnRpYWwgQ3VzdG9tIEF0dHJpYnV0ZXMgQVBJIGlzIGluc3RhbGxlZDsgcmVmdXNpbmcgdG8gb3ZlcndyaXRlIGl0LlwiKTtcblx0Y29uc3QgcnVudGltZSA9IGluc3RhbGxBdHRyaWJ1dGVQb2x5ZmlsbCgpO1xuXHRwb2x5ZmlsbFN0YXRlLnJ1bnRpbWUgPSBydW50aW1lO1xuXHRmb3IgKGNvbnN0IHJvb3Qgb2Ygcm9vdHMpIHJ1bnRpbWUub2JzZXJ2ZVJvb3Qocm9vdCk7XG5cdGFkZFJvb3QoZG9jdW1lbnQpO1xuXHRyZXR1cm4gcnVudGltZS5yZWdpc3RyeTtcbn1cbmZ1bmN0aW9uIGdldEN1c3RvbUF0dHJpYnV0ZXMoKSB7XG5cdHJldHVybiBhcHBseSgpO1xufVxuZnVuY3Rpb24gY3JlYXRlQ3VzdG9tQXR0cmlidXRlUmVnaXN0cnkoKSB7XG5cdGFwcGx5KCk7XG5cdHJldHVybiBuZXcgZ2xvYmFscy5DdXN0b21BdHRyaWJ1dGVSZWdpc3RyeSgpO1xufVxuZnVuY3Rpb24gZ2V0Q3VzdG9tQXR0cmlidXRlQmFzZSgpIHtcblx0YXBwbHkoKTtcblx0cmV0dXJuIGdsb2JhbHMuQXR0cjtcbn1cbmZ1bmN0aW9uIGNyZWF0ZUN1c3RvbUF0dHJpYnV0ZShuYW1lLCBvcHRpb25zID0ge30pIHtcblx0YXBwbHkoKTtcblx0Y29uc3QgZG9jID0gb3B0aW9ucy5kb2N1bWVudCA/PyBkb2N1bWVudDtcblx0cmV0dXJuIGRvYy5jcmVhdGVBdHRyaWJ1dGUuY2FsbChkb2MsIG5hbWUsIHsgY3VzdG9tQXR0cmlidXRlUmVnaXN0cnk6IG9wdGlvbnMucmVnaXN0cnkgfSk7XG59XG5mdW5jdGlvbiBpbnN0YWxsQXR0cmlidXRlUG9seWZpbGwoKSB7XG5cdGNvbnN0IE5hdGl2ZUF0dHIgPSBnbG9iYWxzLkF0dHI7XG5cdGNvbnN0IGRvY1Byb3RvID0gRG9jdW1lbnQucHJvdG90eXBlO1xuXHRjb25zdCBlbFByb3RvID0gRWxlbWVudC5wcm90b3R5cGU7XG5cdGNvbnN0IG5hdGl2ZUNyZWF0ZUF0dHJpYnV0ZSA9IGRvY1Byb3RvLmNyZWF0ZUF0dHJpYnV0ZTtcblx0Y29uc3QgbmF0aXZlQ3JlYXRlQXR0cmlidXRlTlMgPSBkb2NQcm90by5jcmVhdGVBdHRyaWJ1dGVOUztcblx0Y29uc3QgbmF0aXZlQ3JlYXRlRWxlbWVudCA9IGRvY1Byb3RvLmNyZWF0ZUVsZW1lbnQ7XG5cdGNvbnN0IG5hdGl2ZUNyZWF0ZUVsZW1lbnROUyA9IGRvY1Byb3RvLmNyZWF0ZUVsZW1lbnROUztcblx0Y29uc3QgbmF0aXZlSW1wb3J0Tm9kZSA9IGRvY1Byb3RvLmltcG9ydE5vZGU7XG5cdGNvbnN0IG5hdGl2ZUF0dGFjaFNoYWRvdyA9IGVsUHJvdG8uYXR0YWNoU2hhZG93O1xuXHRjb25zdCBhdHRyaWJ1dGVEZXNjcmlwdG9yID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihFbGVtZW50LnByb3RvdHlwZSwgXCJhdHRyaWJ1dGVzXCIpO1xuXHRjb25zdCBuYXRpdmVBdHRyaWJ1dGVzID0gYXR0cmlidXRlRGVzY3JpcHRvci5nZXQ7XG5cdGNvbnN0IEFMUkVBRFkgPSBTeW1ib2woXCJhbHJlYWR5IGNvbnN0cnVjdGVkXCIpO1xuXHRjb25zdCBjYWxsYmFja05hbWVzID0gW1xuXHRcdFwiY29ubmVjdGVkQ2FsbGJhY2tcIixcblx0XHRcImRpc2Nvbm5lY3RlZENhbGxiYWNrXCIsXG5cdFx0XCJjb25uZWN0ZWRNb3ZlQ2FsbGJhY2tcIixcblx0XHRcImFkb3B0ZWRDYWxsYmFja1wiLFxuXHRcdFwiYXR0cmlidXRlQ2hhbmdlZENhbGxiYWNrXCJcblx0XTtcblx0Y29uc3QgaW50ZXJuYWxzID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG5cdGNvbnN0IHJlZ2lzdHJpZXMgPSAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKTtcblx0Y29uc3QgcmVnaXN0cnlEb2N1bWVudHMgPSAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKTtcblx0Y29uc3QgZW50cmllcyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xuXHRjb25zdCB0cmFja2VkID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG5cdGNvbnN0IGFjdGl2ZSA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdGNvbnN0IGF0dHJpYnV0ZU1hcHMgPSAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKTtcblx0Y29uc3Qgb2JzZXJ2ZWRSb290cyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha1NldCgpO1xuXHRjb25zdCBsb2NhbE9ic2VydmVycyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xuXHRsZXQgY29uc3RydWN0aW5nR2xvYmFsID0gZmFsc2U7XG5cdGxldCBnbG9iYWxSZWdpc3RyeTtcblx0ZnVuY3Rpb24gc2VsZihyZWdpc3RyeSkge1xuXHRcdGNvbnN0IHZhbHVlID0gaW50ZXJuYWxzLmdldChyZWdpc3RyeSk7XG5cdFx0aWYgKCF2YWx1ZSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIklsbGVnYWwgaW52b2NhdGlvblwiKTtcblx0XHRyZXR1cm4gdmFsdWU7XG5cdH1cblx0ZnVuY3Rpb24gbm9kZURvY3VtZW50KG5vZGUpIHtcblx0XHRyZXR1cm4gbm9kZS5ub2RlVHlwZSA9PT0gOSA/IG5vZGUgOiBub2RlLm93bmVyRG9jdW1lbnQ7XG5cdH1cblx0ZnVuY3Rpb24gc2V0UmVnaXN0cnkobm9kZSwgcmVnaXN0cnkpIHtcblx0XHRyZWdpc3RyaWVzLnNldChub2RlLCByZWdpc3RyeSk7XG5cdFx0cmVnaXN0cnlEb2N1bWVudHMuc2V0KG5vZGUsIG5vZGUub3duZXJEb2N1bWVudCk7XG5cdH1cblx0ZnVuY3Rpb24gZ2xvYmFsT2YocmVnaXN0cnkpIHtcblx0XHRyZXR1cm4gcmVnaXN0cnkgJiYgIXNlbGYocmVnaXN0cnkpLnNjb3BlZCA/IHJlZ2lzdHJ5IDogbnVsbDtcblx0fVxuXHRmdW5jdGlvbiBleGNsdXNpdmVGcmFnbWVudChub2RlKSB7XG5cdFx0cmV0dXJuIG5vZGUubm9kZVR5cGUgPT09IDExICYmICFpc1NoYWRvdyhub2RlKTtcblx0fVxuXHRmdW5jdGlvbiByZWdpc3RyeU9mKG5vZGUpIHtcblx0XHRpZiAobm9kZS5ub2RlVHlwZSA9PT0gOSkgcmV0dXJuIHJlZ2lzdHJpZXMuZ2V0KG5vZGUpID8/IG51bGw7XG5cdFx0aWYgKHJlZ2lzdHJpZXMuaGFzKG5vZGUpKSB7XG5cdFx0XHRjb25zdCByZWdpc3RyeSA9IHJlZ2lzdHJpZXMuZ2V0KG5vZGUpO1xuXHRcdFx0aWYgKHJlZ2lzdHJ5RG9jdW1lbnRzLmdldChub2RlKSA9PT0gbm9kZS5vd25lckRvY3VtZW50IHx8IHJlZ2lzdHJ5ICYmIHNlbGYocmVnaXN0cnkpLnNjb3BlZCkgcmV0dXJuIHJlZ2lzdHJ5O1xuXHRcdFx0Y29uc3QgcGFyZW50ID0gbm9kZS5wYXJlbnROb2RlO1xuXHRcdFx0Y29uc3QgYWRvcHRlZCA9IGdsb2JhbE9mKCFpc0VsZW1lbnQkMShub2RlKSB8fCByZWdpc3RyeSB8fCAhcGFyZW50IHx8IGV4Y2x1c2l2ZUZyYWdtZW50KHBhcmVudCkgPyByZWdpc3RyeU9mKG5vZGUub3duZXJEb2N1bWVudCkgOiByZWdpc3RyeU9mKHBhcmVudCkpO1xuXHRcdFx0c2V0UmVnaXN0cnkobm9kZSwgYWRvcHRlZCk7XG5cdFx0XHRyZXR1cm4gYWRvcHRlZDtcblx0XHR9XG5cdFx0bGV0IHJlZ2lzdHJ5ID0gbnVsbDtcblx0XHRpZiAoaXNFbGVtZW50JDEobm9kZSkpIHtcblx0XHRcdGNvbnN0IHBhcmVudCA9IG5vZGUucGFyZW50Tm9kZTtcblx0XHRcdHJlZ2lzdHJ5ID0gcGFyZW50ICYmICFleGNsdXNpdmVGcmFnbWVudChwYXJlbnQpID8gcmVnaXN0cnlPZihwYXJlbnQpIDogbm9kZS5vd25lckRvY3VtZW50ID09PSBkb2N1bWVudCA/IGdsb2JhbFJlZ2lzdHJ5IDogbnVsbDtcblx0XHR9IGVsc2UgaWYgKGlzU2hhZG93KG5vZGUpKSByZWdpc3RyeSA9IG5vZGUub3duZXJEb2N1bWVudCA9PT0gZG9jdW1lbnQgPyBnbG9iYWxSZWdpc3RyeSA6IG51bGw7XG5cdFx0aWYgKHJlZ2lzdHJ5KSBzZXRSZWdpc3RyeShub2RlLCByZWdpc3RyeSk7XG5cdFx0cmV0dXJuIHJlZ2lzdHJ5O1xuXHR9XG5cdGZ1bmN0aW9uIGxvb2t1cChyZWdpc3RyeSwgbmFtZXNwYWNlLCBuYW1lKSB7XG5cdFx0cmV0dXJuIHJlZ2lzdHJ5ICYmIG5hbWVzcGFjZSA9PT0gbnVsbCA/IHNlbGYocmVnaXN0cnkpLmJ5TmFtZS5nZXQobmFtZSkgOiB2b2lkIDA7XG5cdH1cblx0ZnVuY3Rpb24gcmVnaXN0cnlPcHRpb24ob3B0aW9ucywgbnVsbGFibGUpIHtcblx0XHRpZiAodHlwZW9mIG9wdGlvbnMgIT09IFwib2JqZWN0XCIgfHwgb3B0aW9ucyA9PT0gbnVsbCkgcmV0dXJuIHZvaWQgMDtcblx0XHRjb25zdCByZWdpc3RyeSA9IG9wdGlvbnMuY3VzdG9tQXR0cmlidXRlUmVnaXN0cnk7XG5cdFx0aWYgKHJlZ2lzdHJ5ID09PSB2b2lkIDAgfHwgbnVsbGFibGUgJiYgcmVnaXN0cnkgPT09IG51bGwpIHJldHVybiByZWdpc3RyeTtcblx0XHRpZiAocmVnaXN0cnkgPT09IG51bGwgfHwgIWludGVybmFscy5oYXMocmVnaXN0cnkpKSB0aHJvdyBuZXcgVHlwZUVycm9yKGBjdXN0b21BdHRyaWJ1dGVSZWdpc3RyeSBtdXN0IGJlIGEgcmVnaXN0cnkke251bGxhYmxlID8gXCIgb3IgbnVsbFwiIDogXCJcIn1gKTtcblx0XHRyZXR1cm4gcmVnaXN0cnk7XG5cdH1cblx0ZnVuY3Rpb24gY2hlY2tSZWdpc3RyeShyZWdpc3RyeSwgZG9jKSB7XG5cdFx0aWYgKHJlZ2lzdHJ5ICYmICFzZWxmKHJlZ2lzdHJ5KS5zY29wZWQgJiYgcmVnaXN0cnlPZihkb2MpICE9PSByZWdpc3RyeSkgdGhyb3cgZG9tRXJyb3IoXCJBIGdsb2JhbCByZWdpc3RyeSBjYW4gb25seSBiZSB1c2VkIHdpdGggaXRzIG93biBkb2N1bWVudC5cIiwgXCJOb3RTdXBwb3J0ZWRFcnJvclwiKTtcblx0fVxuXHRmdW5jdGlvbiBpbnZva2UoYXR0cmlidXRlLCBuYW1lLCBhcmdzID0gW10pIHtcblx0XHRjb25zdCBkZWZpbml0aW9uID0gZW50cmllcy5nZXQoYXR0cmlidXRlKT8uZGVmaW5pdGlvbjtcblx0XHRpZiAoIWRlZmluaXRpb24pIHJldHVybjtcblx0XHRjb25zdCBjYWxsYmFjayA9IGRlZmluaXRpb24uY2FsbGJhY2tzW25hbWVdO1xuXHRcdGlmICghY2FsbGJhY2sgJiYgbmFtZSA9PT0gXCJjb25uZWN0ZWRNb3ZlQ2FsbGJhY2tcIikge1xuXHRcdFx0aW52b2tlKGF0dHJpYnV0ZSwgXCJkaXNjb25uZWN0ZWRDYWxsYmFja1wiKTtcblx0XHRcdGludm9rZShhdHRyaWJ1dGUsIFwiY29ubmVjdGVkQ2FsbGJhY2tcIik7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGlmIChjYWxsYmFjaykgc2FmZSgoKSA9PiBSZWZsZWN0LmFwcGx5KGNhbGxiYWNrLCBhdHRyaWJ1dGUsIGFyZ3MpKTtcblx0fVxuXHRmdW5jdGlvbiBjb25uZWN0KGF0dHJpYnV0ZSwgZW50cnkpIHtcblx0XHRpZiAoZW50cnkuY29ubmVjdGVkKSByZXR1cm47XG5cdFx0ZW50cnkuY29ubmVjdGVkID0gdHJ1ZTtcblx0XHRpbnZva2UoYXR0cmlidXRlLCBcImNvbm5lY3RlZENhbGxiYWNrXCIpO1xuXHR9XG5cdGZ1bmN0aW9uIGRpc2Nvbm5lY3QoYXR0cmlidXRlLCBlbnRyeSkge1xuXHRcdGlmICghZW50cnkuY29ubmVjdGVkKSByZXR1cm47XG5cdFx0ZW50cnkuY29ubmVjdGVkID0gZmFsc2U7XG5cdFx0aW52b2tlKGF0dHJpYnV0ZSwgXCJkaXNjb25uZWN0ZWRDYWxsYmFja1wiKTtcblx0fVxuXHRmdW5jdGlvbiBhZG9wdChhdHRyaWJ1dGUsIGVudHJ5LCBkb2MpIHtcblx0XHRjb25zdCBvbGQgPSBlbnRyeS5kb2N1bWVudDtcblx0XHRpZiAob2xkICE9PSBkb2MpIHtcblx0XHRcdGVudHJ5LmRvY3VtZW50ID0gZG9jO1xuXHRcdFx0aW52b2tlKGF0dHJpYnV0ZSwgXCJhZG9wdGVkQ2FsbGJhY2tcIiwgW29sZCwgZG9jXSk7XG5cdFx0fVxuXHR9XG5cdGZ1bmN0aW9uIHRyYWNrKGVsZW1lbnQsIGF0dHJpYnV0ZSkge1xuXHRcdGxldCBtYXAgPSB0cmFja2VkLmdldChlbGVtZW50KTtcblx0XHRpZiAoIW1hcCkgdHJhY2tlZC5zZXQoZWxlbWVudCwgbWFwID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKSk7XG5cdFx0bWFwLnNldChhdHRyaWJ1dGUubG9jYWxOYW1lLCBhdHRyaWJ1dGUpO1xuXHRcdGlmIChvYnNlcnZlZFJvb3RzLmhhcyhlbGVtZW50LmdldFJvb3ROb2RlKCkpKSB7XG5cdFx0XHRsb2NhbE9ic2VydmVycy5nZXQoZWxlbWVudCk/LmRpc2Nvbm5lY3QoKTtcblx0XHRcdGxvY2FsT2JzZXJ2ZXJzLmRlbGV0ZShlbGVtZW50KTtcblx0XHR9IGVsc2UgaWYgKCFsb2NhbE9ic2VydmVycy5oYXMoZWxlbWVudCkpIHtcblx0XHRcdGNvbnN0IGxvY2FsID0gbmV3IE11dGF0aW9uT2JzZXJ2ZXIocHJvY2Vzc1JlY29yZHMpO1xuXHRcdFx0bG9jYWwub2JzZXJ2ZShlbGVtZW50LCB7XG5cdFx0XHRcdGF0dHJpYnV0ZXM6IHRydWUsXG5cdFx0XHRcdGF0dHJpYnV0ZU9sZFZhbHVlOiB0cnVlXG5cdFx0XHR9KTtcblx0XHRcdGxvY2FsT2JzZXJ2ZXJzLnNldChlbGVtZW50LCBsb2NhbCk7XG5cdFx0fVxuXHR9XG5cdGZ1bmN0aW9uIHVudHJhY2soZWxlbWVudCwgYXR0cmlidXRlKSB7XG5cdFx0Y29uc3QgbWFwID0gdHJhY2tlZC5nZXQoZWxlbWVudCk7XG5cdFx0aWYgKG1hcD8uZ2V0KGF0dHJpYnV0ZS5sb2NhbE5hbWUpID09PSBhdHRyaWJ1dGUpIG1hcC5kZWxldGUoYXR0cmlidXRlLmxvY2FsTmFtZSk7XG5cdFx0aWYgKG1hcCAmJiAhbWFwLnNpemUpIHtcblx0XHRcdHRyYWNrZWQuZGVsZXRlKGVsZW1lbnQpO1xuXHRcdFx0bG9jYWxPYnNlcnZlcnMuZ2V0KGVsZW1lbnQpPy5kaXNjb25uZWN0KCk7XG5cdFx0XHRsb2NhbE9ic2VydmVycy5kZWxldGUoZWxlbWVudCk7XG5cdFx0fVxuXHR9XG5cdGZ1bmN0aW9uIHJ1bkNvbnN0cnVjdG9yKGF0dHJpYnV0ZSwgZGVmaW5pdGlvbiwgcmVnaXN0cnksIGNoZWNrKSB7XG5cdFx0Y29uc3QgQyA9IGRlZmluaXRpb24uY29uc3RydWN0b3I7XG5cdFx0Y29uc3QgcHJldmlvdXMgPSBhY3RpdmUuZ2V0KEMpO1xuXHRcdGRlZmluaXRpb24uc3RhY2sucHVzaChhdHRyaWJ1dGUpO1xuXHRcdGFjdGl2ZS5zZXQoQywgcmVnaXN0cnkpO1xuXHRcdHRyeSB7XG5cdFx0XHRpZiAobmV3IEMoKSAhPT0gYXR0cmlidXRlKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ29uc3RydWN0b3IgcmV0dXJuZWQgYSBkaWZmZXJlbnQgYXR0cmlidXRlLlwiKTtcblx0XHRcdGNoZWNrPy4oKTtcblx0XHR9IGZpbmFsbHkge1xuXHRcdFx0aWYgKHByZXZpb3VzKSBhY3RpdmUuc2V0KEMsIHByZXZpb3VzKTtcblx0XHRcdGVsc2UgYWN0aXZlLmRlbGV0ZShDKTtcblx0XHRcdGRlZmluaXRpb24uc3RhY2sucG9wKCk7XG5cdFx0fVxuXHR9XG5cdGZ1bmN0aW9uIGNvbnN0cnVjdChhdHRyaWJ1dGUsIGRlZmluaXRpb24sIHJlZ2lzdHJ5KSB7XG5cdFx0Y29uc3QgeyBvd25lckRvY3VtZW50LCBsb2NhbE5hbWUsIG5hbWVzcGFjZVVSSSwgcHJlZml4IH0gPSBhdHRyaWJ1dGU7XG5cdFx0Y29uc3QgZW50cnkgPSB7XG5cdFx0XHRzdGF0ZTogXCJjdXN0b21cIixcblx0XHRcdGRlZmluaXRpb24sXG5cdFx0XHRjb25uZWN0ZWQ6IGZhbHNlLFxuXHRcdFx0ZG9jdW1lbnQ6IG93bmVyRG9jdW1lbnRcblx0XHR9O1xuXHRcdGVudHJpZXMuc2V0KGF0dHJpYnV0ZSwgZW50cnkpO1xuXHRcdHRyeSB7XG5cdFx0XHRydW5Db25zdHJ1Y3RvcihhdHRyaWJ1dGUsIGRlZmluaXRpb24sIHJlZ2lzdHJ5LCAoKSA9PiB7XG5cdFx0XHRcdGlmIChhdHRyaWJ1dGUub3duZXJFbGVtZW50ICE9PSBudWxsIHx8IGF0dHJpYnV0ZS5vd25lckRvY3VtZW50ICE9PSBvd25lckRvY3VtZW50IHx8IGF0dHJpYnV0ZS5sb2NhbE5hbWUgIT09IGxvY2FsTmFtZSB8fCBhdHRyaWJ1dGUubmFtZXNwYWNlVVJJICE9PSBuYW1lc3BhY2VVUkkgfHwgYXR0cmlidXRlLnByZWZpeCAhPT0gcHJlZml4IHx8IGF0dHJpYnV0ZS52YWx1ZSAhPT0gXCJcIikgdGhyb3cgZG9tRXJyb3IoXCJBbiBhdHRyaWJ1dGUgY29uc3RydWN0b3IgbXVzdCBsZWF2ZSB0aGUgQXR0ciB1bmF0dGFjaGVkIGFuZCBlbXB0eS5cIiwgXCJOb3RTdXBwb3J0ZWRFcnJvclwiKTtcblx0XHRcdH0pO1xuXHRcdH0gY2F0Y2ggKGVycm9yKSB7XG5cdFx0XHRlbnRyeS5zdGF0ZSA9IFwiZmFpbGVkXCI7XG5cdFx0XHRlbnRyeS5kZWZpbml0aW9uID0gbnVsbDtcblx0XHRcdHJlcG9ydChlcnJvcik7XG5cdFx0fVxuXHR9XG5cdGZ1bmN0aW9uIHVwZ3JhZGUoYXR0cmlidXRlLCBkZWZpbml0aW9uLCByZWdpc3RyeSwgdmFsdWUpIHtcblx0XHRpZiAoZW50cmllcy5oYXMoYXR0cmlidXRlKSB8fCAhYXR0cmlidXRlLm93bmVyRWxlbWVudCkgcmV0dXJuO1xuXHRcdGNvbnN0IGVudHJ5ID0ge1xuXHRcdFx0c3RhdGU6IFwicHJlY3VzdG9taXplZFwiLFxuXHRcdFx0ZGVmaW5pdGlvbixcblx0XHRcdGNvbm5lY3RlZDogZmFsc2UsXG5cdFx0XHRkb2N1bWVudDogYXR0cmlidXRlLm93bmVyRWxlbWVudC5vd25lckRvY3VtZW50XG5cdFx0fTtcblx0XHRlbnRyaWVzLnNldChhdHRyaWJ1dGUsIGVudHJ5KTtcblx0XHR0cnkge1xuXHRcdFx0cnVuQ29uc3RydWN0b3IoYXR0cmlidXRlLCBkZWZpbml0aW9uLCByZWdpc3RyeSk7XG5cdFx0fSBjYXRjaCAoZXJyb3IpIHtcblx0XHRcdGVudHJ5LnN0YXRlID0gXCJmYWlsZWRcIjtcblx0XHRcdGVudHJ5LmRlZmluaXRpb24gPSBudWxsO1xuXHRcdFx0cmVwb3J0KGVycm9yKTtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0ZW50cnkuc3RhdGUgPSBcImN1c3RvbVwiO1xuXHRcdGNvbnN0IGVsZW1lbnQgPSBhdHRyaWJ1dGUub3duZXJFbGVtZW50O1xuXHRcdGlmICghZWxlbWVudCkgcmV0dXJuO1xuXHRcdHRyYWNrKGVsZW1lbnQsIGF0dHJpYnV0ZSk7XG5cdFx0aW52b2tlKGF0dHJpYnV0ZSwgXCJhdHRyaWJ1dGVDaGFuZ2VkQ2FsbGJhY2tcIiwgW251bGwsIHZhbHVlXSk7XG5cdFx0aWYgKGF0dHJpYnV0ZS5vd25lckVsZW1lbnQgPT09IGVsZW1lbnQgJiYgZWxlbWVudC5pc0Nvbm5lY3RlZCkgY29ubmVjdChhdHRyaWJ1dGUsIGVudHJ5KTtcblx0fVxuXHRmdW5jdGlvbiB0cnlVcGdyYWRlKGF0dHJpYnV0ZSwgdmFsdWUgPSBhdHRyaWJ1dGUudmFsdWUpIHtcblx0XHRjb25zdCBlbGVtZW50ID0gYXR0cmlidXRlLm93bmVyRWxlbWVudDtcblx0XHRpZiAoIWVsZW1lbnQgfHwgIWlzSFRNTChlbGVtZW50KSB8fCBlbnRyaWVzLmhhcyhhdHRyaWJ1dGUpKSByZXR1cm47XG5cdFx0Y29uc3QgcmVnaXN0cnkgPSByZWdpc3RyeU9mKGVsZW1lbnQpO1xuXHRcdGNvbnN0IGRlZmluaXRpb24gPSBsb29rdXAocmVnaXN0cnksIGF0dHJpYnV0ZS5uYW1lc3BhY2VVUkksIGF0dHJpYnV0ZS5sb2NhbE5hbWUpO1xuXHRcdGlmIChyZWdpc3RyeSAmJiBkZWZpbml0aW9uKSB1cGdyYWRlKGF0dHJpYnV0ZSwgZGVmaW5pdGlvbiwgcmVnaXN0cnksIHZhbHVlKTtcblx0fVxuXHRjbGFzcyBCYXRjaCB7XG5cdFx0aGlzdG9yeSA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0cG9zaXRpb24gPSAwO1xuXHRcdGNvbnN0cnVjdG9yKHJlY29yZHMpIHtcblx0XHRcdHJlY29yZHMuZm9yRWFjaCgocmVjb3JkLCBpbmRleCkgPT4ge1xuXHRcdFx0XHRpZiAocmVjb3JkLnR5cGUgIT09IFwiYXR0cmlidXRlc1wiIHx8IHJlY29yZC5hdHRyaWJ1dGVOYW1lc3BhY2UgIT09IG51bGwgfHwgIXJlY29yZC5hdHRyaWJ1dGVOYW1lIHx8ICFpc0VsZW1lbnQkMShyZWNvcmQudGFyZ2V0KSkgcmV0dXJuO1xuXHRcdFx0XHRsZXQgYnlOYW1lID0gdGhpcy5oaXN0b3J5LmdldChyZWNvcmQudGFyZ2V0KTtcblx0XHRcdFx0aWYgKCFieU5hbWUpIHRoaXMuaGlzdG9yeS5zZXQocmVjb3JkLnRhcmdldCwgYnlOYW1lID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKSk7XG5cdFx0XHRcdGxldCBsaXN0ID0gYnlOYW1lLmdldChyZWNvcmQuYXR0cmlidXRlTmFtZSk7XG5cdFx0XHRcdGlmICghbGlzdCkgYnlOYW1lLnNldChyZWNvcmQuYXR0cmlidXRlTmFtZSwgbGlzdCA9IFtdKTtcblx0XHRcdFx0bGlzdC5wdXNoKHtcblx0XHRcdFx0XHRpbmRleCxcblx0XHRcdFx0XHRvbGRWYWx1ZTogcmVjb3JkLm9sZFZhbHVlXG5cdFx0XHRcdH0pO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdGxhdGVyKGVsZW1lbnQsIG5hbWUpIHtcblx0XHRcdHJldHVybiAodGhpcy5oaXN0b3J5LmdldChlbGVtZW50KT8uZ2V0KG5hbWUpID8/IFtdKS5maWx0ZXIoKGl0ZW0pID0+IGl0ZW0uaW5kZXggPiB0aGlzLnBvc2l0aW9uKTtcblx0XHR9XG5cdFx0dmFsdWVBZnRlcihlbGVtZW50LCBuYW1lKSB7XG5cdFx0XHRjb25zdCBsYXRlciA9IHRoaXMubGF0ZXIoZWxlbWVudCwgbmFtZSk7XG5cdFx0XHRyZXR1cm4gbGF0ZXIubGVuZ3RoID8gbGF0ZXJbMF0ub2xkVmFsdWUgOiBlbGVtZW50LmdldEF0dHJpYnV0ZU5TKG51bGwsIG5hbWUpO1xuXHRcdH1cblx0XHRhZGRlZExhdGVyKGVsZW1lbnQsIG5hbWUpIHtcblx0XHRcdHJldHVybiB0aGlzLmxhdGVyKGVsZW1lbnQsIG5hbWUpLnNvbWUoKGl0ZW0pID0+IGl0ZW0ub2xkVmFsdWUgPT09IG51bGwpO1xuXHRcdH1cblx0XHR0cmVlKHJvb3QpIHtcblx0XHRcdGZvciAoY29uc3QgZWxlbWVudCBvZiBlbGVtZW50c0luKHJvb3QpKSB7XG5cdFx0XHRcdGNvbnN0IHNoYWRvdyA9IHNoYWRvd09mKGVsZW1lbnQpO1xuXHRcdFx0XHRpZiAoc2hhZG93ICYmICFvYnNlcnZlZFJvb3RzLmhhcyhzaGFkb3cpKSBvYnNlcnZlUm9vdChzaGFkb3cpO1xuXHRcdFx0XHR0aGlzLmVsZW1lbnQoZWxlbWVudCk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdGVsZW1lbnQoZWxlbWVudCkge1xuXHRcdFx0aWYgKCFpc0hUTUwoZWxlbWVudCkpIHJldHVybjtcblx0XHRcdGZvciAoY29uc3QgYXR0cmlidXRlIG9mIEFycmF5LmZyb20obmF0aXZlQXR0cmlidXRlcy5jYWxsKGVsZW1lbnQpKSkge1xuXHRcdFx0XHRjb25zdCBuYW1lID0gYXR0cmlidXRlLmxvY2FsTmFtZTtcblx0XHRcdFx0aWYgKGF0dHJpYnV0ZS5uYW1lc3BhY2VVUkkgIT09IG51bGwgfHwgdGhpcy5hZGRlZExhdGVyKGVsZW1lbnQsIG5hbWUpKSBjb250aW51ZTtcblx0XHRcdFx0Y29uc3QgZW50cnkgPSBlbnRyaWVzLmdldChhdHRyaWJ1dGUpO1xuXHRcdFx0XHRpZiAoIWVudHJ5KSB7XG5cdFx0XHRcdFx0aWYgKGVsZW1lbnQuaXNDb25uZWN0ZWQpIHRyeVVwZ3JhZGUoYXR0cmlidXRlLCB0aGlzLnZhbHVlQWZ0ZXIoZWxlbWVudCwgbmFtZSkgPz8gYXR0cmlidXRlLnZhbHVlKTtcblx0XHRcdFx0XHRjb250aW51ZTtcblx0XHRcdFx0fVxuXHRcdFx0XHRpZiAoZW50cnkuc3RhdGUgIT09IFwiY3VzdG9tXCIpIGNvbnRpbnVlO1xuXHRcdFx0XHRpZiAodHJhY2tlZC5nZXQoZWxlbWVudCk/LmdldChuYW1lKSAhPT0gYXR0cmlidXRlKSB7XG5cdFx0XHRcdFx0dHJhY2soZWxlbWVudCwgYXR0cmlidXRlKTtcblx0XHRcdFx0XHRhZG9wdChhdHRyaWJ1dGUsIGVudHJ5LCBlbGVtZW50Lm93bmVyRG9jdW1lbnQpO1xuXHRcdFx0XHRcdGludm9rZShhdHRyaWJ1dGUsIFwiYXR0cmlidXRlQ2hhbmdlZENhbGxiYWNrXCIsIFtudWxsLCB0aGlzLnZhbHVlQWZ0ZXIoZWxlbWVudCwgbmFtZSkgPz8gYXR0cmlidXRlLnZhbHVlXSk7XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0dHJhY2soZWxlbWVudCwgYXR0cmlidXRlKTtcblx0XHRcdFx0XHRhZG9wdChhdHRyaWJ1dGUsIGVudHJ5LCBlbGVtZW50Lm93bmVyRG9jdW1lbnQpO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGlmIChhdHRyaWJ1dGUub3duZXJFbGVtZW50ICE9PSBlbGVtZW50KSBjb250aW51ZTtcblx0XHRcdFx0aWYgKGVsZW1lbnQuaXNDb25uZWN0ZWQpIGNvbm5lY3QoYXR0cmlidXRlLCBlbnRyeSk7XG5cdFx0XHRcdGVsc2UgZGlzY29ubmVjdChhdHRyaWJ1dGUsIGVudHJ5KTtcblx0XHRcdH1cblx0XHR9XG5cdFx0YXR0cmlidXRlKGVsZW1lbnQsIG5hbWUsIG9sZFZhbHVlKSB7XG5cdFx0XHRpZiAoIWlzSFRNTChlbGVtZW50KSkgcmV0dXJuO1xuXHRcdFx0Y29uc3QgcHJldmlvdXMgPSB0cmFja2VkLmdldChlbGVtZW50KT8uZ2V0KG5hbWUpO1xuXHRcdFx0Y29uc3QgY3VycmVudCA9IGVsZW1lbnQuZ2V0QXR0cmlidXRlTm9kZU5TKG51bGwsIG5hbWUpO1xuXHRcdFx0aWYgKHByZXZpb3VzICYmIHByZXZpb3VzID09PSBjdXJyZW50KSB7XG5cdFx0XHRcdGludm9rZShwcmV2aW91cywgXCJhdHRyaWJ1dGVDaGFuZ2VkQ2FsbGJhY2tcIiwgW29sZFZhbHVlLCB0aGlzLnZhbHVlQWZ0ZXIoZWxlbWVudCwgbmFtZSldKTtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0fVxuXHRcdFx0aWYgKHByZXZpb3VzKSB7XG5cdFx0XHRcdHVudHJhY2soZWxlbWVudCwgcHJldmlvdXMpO1xuXHRcdFx0XHRjb25zdCBlbnRyeSA9IGVudHJpZXMuZ2V0KHByZXZpb3VzKTtcblx0XHRcdFx0aW52b2tlKHByZXZpb3VzLCBcImF0dHJpYnV0ZUNoYW5nZWRDYWxsYmFja1wiLCBbb2xkVmFsdWUsIG51bGxdKTtcblx0XHRcdFx0ZGlzY29ubmVjdChwcmV2aW91cywgZW50cnkpO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCFjdXJyZW50IHx8IHRoaXMuYWRkZWRMYXRlcihlbGVtZW50LCBuYW1lKSkgcmV0dXJuO1xuXHRcdFx0Y29uc3QgdmFsdWUgPSB0aGlzLnZhbHVlQWZ0ZXIoZWxlbWVudCwgbmFtZSk7XG5cdFx0XHRjb25zdCBlbnRyeSA9IGVudHJpZXMuZ2V0KGN1cnJlbnQpO1xuXHRcdFx0aWYgKCFlbnRyeSkge1xuXHRcdFx0XHR0cnlVcGdyYWRlKGN1cnJlbnQsIHZhbHVlID8/IGN1cnJlbnQudmFsdWUpO1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHRpZiAoZW50cnkuc3RhdGUgIT09IFwiY3VzdG9tXCIpIHJldHVybjtcblx0XHRcdHRyYWNrKGVsZW1lbnQsIGN1cnJlbnQpO1xuXHRcdFx0YWRvcHQoY3VycmVudCwgZW50cnksIGVsZW1lbnQub3duZXJEb2N1bWVudCk7XG5cdFx0XHRpbnZva2UoY3VycmVudCwgXCJhdHRyaWJ1dGVDaGFuZ2VkQ2FsbGJhY2tcIiwgW251bGwsIHZhbHVlXSk7XG5cdFx0XHRpZiAoY3VycmVudC5vd25lckVsZW1lbnQgPT09IGVsZW1lbnQgJiYgZWxlbWVudC5pc0Nvbm5lY3RlZCkgY29ubmVjdChjdXJyZW50LCBlbnRyeSk7XG5cdFx0fVxuXHRcdHJ1bihyZWNvcmRzKSB7XG5cdFx0XHRyZWNvcmRzLmZvckVhY2goKHJlY29yZCwgaW5kZXgpID0+IHtcblx0XHRcdFx0dGhpcy5wb3NpdGlvbiA9IGluZGV4O1xuXHRcdFx0XHRpZiAocmVjb3JkLnR5cGUgPT09IFwiY2hpbGRMaXN0XCIpIHtcblx0XHRcdFx0XHRmb3IgKGNvbnN0IG5vZGUgb2YgcmVjb3JkLnJlbW92ZWROb2RlcykgdGhpcy50cmVlKG5vZGUpO1xuXHRcdFx0XHRcdGZvciAoY29uc3Qgbm9kZSBvZiByZWNvcmQuYWRkZWROb2RlcykgdGhpcy50cmVlKG5vZGUpO1xuXHRcdFx0XHR9IGVsc2UgaWYgKHJlY29yZC50eXBlID09PSBcImF0dHJpYnV0ZXNcIiAmJiByZWNvcmQuYXR0cmlidXRlTmFtZXNwYWNlID09PSBudWxsICYmIHJlY29yZC5hdHRyaWJ1dGVOYW1lICYmIGlzRWxlbWVudCQxKHJlY29yZC50YXJnZXQpKSB0aGlzLmF0dHJpYnV0ZShyZWNvcmQudGFyZ2V0LCByZWNvcmQuYXR0cmlidXRlTmFtZSwgcmVjb3JkLm9sZFZhbHVlKTtcblx0XHRcdH0pO1xuXHRcdH1cblx0fVxuXHRmdW5jdGlvbiBwcm9jZXNzUmVjb3JkcyhyZWNvcmRzKSB7XG5cdFx0bmV3IEJhdGNoKHJlY29yZHMpLnJ1bihyZWNvcmRzKTtcblx0fVxuXHRjb25zdCBvYnNlcnZlciA9IG5ldyBNdXRhdGlvbk9ic2VydmVyKHByb2Nlc3NSZWNvcmRzKTtcblx0ZnVuY3Rpb24gb2JzZXJ2ZVJvb3Qocm9vdCkge1xuXHRcdGlmIChvYnNlcnZlZFJvb3RzLmhhcyhyb290KSkgcmV0dXJuO1xuXHRcdG9ic2VydmVkUm9vdHMuYWRkKHJvb3QpO1xuXHRcdG9ic2VydmVyLm9ic2VydmUocm9vdCwge1xuXHRcdFx0Y2hpbGRMaXN0OiB0cnVlLFxuXHRcdFx0c3VidHJlZTogdHJ1ZSxcblx0XHRcdGF0dHJpYnV0ZXM6IHRydWUsXG5cdFx0XHRhdHRyaWJ1dGVPbGRWYWx1ZTogdHJ1ZVxuXHRcdH0pO1xuXHRcdGlmIChyb290Lm5vZGVUeXBlID09PSA5IHx8IHJvb3Qubm9kZVR5cGUgPT09IDExIHx8IGlzRWxlbWVudCQxKHJvb3QpKSBhZGRSb290KHJvb3QpO1xuXHR9XG5cdGZ1bmN0aW9uIGZsdXNoKCkge1xuXHRcdGNvbnN0IHJlY29yZHMgPSBvYnNlcnZlci50YWtlUmVjb3JkcygpO1xuXHRcdGlmIChyZWNvcmRzLmxlbmd0aCkgcHJvY2Vzc1JlY29yZHMocmVjb3Jkcyk7XG5cdH1cblx0Y2xhc3MgUmVnaXN0cnkge1xuXHRcdGNvbnN0cnVjdG9yKCkge1xuXHRcdFx0aW50ZXJuYWxzLnNldCh0aGlzLCB7XG5cdFx0XHRcdHNjb3BlZDogIWNvbnN0cnVjdGluZ0dsb2JhbCxcblx0XHRcdFx0YnlOYW1lOiAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpLFxuXHRcdFx0XHRieUNvbnN0cnVjdG9yOiAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpLFxuXHRcdFx0XHRydW5uaW5nOiBmYWxzZSxcblx0XHRcdFx0cGVuZGluZzogLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKSxcblx0XHRcdFx0ZG9jdW1lbnRzOiAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpXG5cdFx0XHR9KTtcblx0XHR9XG5cdFx0ZGVmaW5lKG5hbWUsIGNvbnN0cnVjdG9yKSB7XG5cdFx0XHRjb25zdCBzdGF0ZSA9IHNlbGYodGhpcyk7XG5cdFx0XHRpZiAodHlwZW9mIGNvbnN0cnVjdG9yICE9PSBcImZ1bmN0aW9uXCIpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJjb25zdHJ1Y3RvciBtdXN0IGJlIGNvbnN0cnVjdGlibGVcIik7XG5cdFx0XHR0cnkge1xuXHRcdFx0XHRSZWZsZWN0LmNvbnN0cnVjdChTdHJpbmcsIFtdLCBjb25zdHJ1Y3Rvcik7XG5cdFx0XHR9IGNhdGNoIHtcblx0XHRcdFx0dGhyb3cgbmV3IFR5cGVFcnJvcihcImNvbnN0cnVjdG9yIG11c3QgYmUgY29uc3RydWN0aWJsZVwiKTtcblx0XHRcdH1cblx0XHRcdG5hbWUgPSBTdHJpbmcobmFtZSk7XG5cdFx0XHRhc3NlcnRBdHRyaWJ1dGVOYW1lKG5hbWUpO1xuXHRcdFx0aWYgKHN0YXRlLmJ5TmFtZS5oYXMobmFtZSkgfHwgc3RhdGUuYnlDb25zdHJ1Y3Rvci5oYXMoY29uc3RydWN0b3IpKSB0aHJvdyBkb21FcnJvcihcIk5hbWUgb3IgY29uc3RydWN0b3IgYWxyZWFkeSByZWdpc3RlcmVkLlwiLCBcIk5vdFN1cHBvcnRlZEVycm9yXCIpO1xuXHRcdFx0aWYgKHN0YXRlLnJ1bm5pbmcpIHRocm93IGRvbUVycm9yKFwiTmVzdGVkIGRlZmluZSgpIGlzIG5vdCBzdXBwb3J0ZWQuXCIsIFwiTm90U3VwcG9ydGVkRXJyb3JcIik7XG5cdFx0XHRzdGF0ZS5ydW5uaW5nID0gdHJ1ZTtcblx0XHRcdGNvbnN0IGNhbGxiYWNrcyA9IHt9O1xuXHRcdFx0dHJ5IHtcblx0XHRcdFx0Y29uc3QgcHJvdG90eXBlID0gY29uc3RydWN0b3IucHJvdG90eXBlO1xuXHRcdFx0XHRpZiAoIXByb3RvdHlwZSB8fCB0eXBlb2YgcHJvdG90eXBlICE9PSBcIm9iamVjdFwiICYmIHR5cGVvZiBwcm90b3R5cGUgIT09IFwiZnVuY3Rpb25cIikgdGhyb3cgbmV3IFR5cGVFcnJvcihcImNvbnN0cnVjdG9yLnByb3RvdHlwZSBtdXN0IGJlIGFuIG9iamVjdFwiKTtcblx0XHRcdFx0Zm9yIChjb25zdCBuYW1lIG9mIGNhbGxiYWNrTmFtZXMpIHtcblx0XHRcdFx0XHRjb25zdCBjYWxsYmFjayA9IHByb3RvdHlwZVtuYW1lXTtcblx0XHRcdFx0XHRpZiAoY2FsbGJhY2sgIT09IHZvaWQgMCAmJiB0eXBlb2YgY2FsbGJhY2sgIT09IFwiZnVuY3Rpb25cIikgdGhyb3cgbmV3IFR5cGVFcnJvcihgJHtuYW1lfSBtdXN0IGJlIGEgZnVuY3Rpb25gKTtcblx0XHRcdFx0XHRpZiAoY2FsbGJhY2spIGNhbGxiYWNrc1tuYW1lXSA9IGNhbGxiYWNrO1xuXHRcdFx0XHR9XG5cdFx0XHR9IGZpbmFsbHkge1xuXHRcdFx0XHRzdGF0ZS5ydW5uaW5nID0gZmFsc2U7XG5cdFx0XHR9XG5cdFx0XHRjb25zdCBkZWZpbml0aW9uID0ge1xuXHRcdFx0XHRuYW1lLFxuXHRcdFx0XHRjb25zdHJ1Y3Rvcixcblx0XHRcdFx0Y2FsbGJhY2tzLFxuXHRcdFx0XHRzdGFjazogW11cblx0XHRcdH07XG5cdFx0XHRzdGF0ZS5ieU5hbWUuc2V0KG5hbWUsIGRlZmluaXRpb24pO1xuXHRcdFx0c3RhdGUuYnlDb25zdHJ1Y3Rvci5zZXQoY29uc3RydWN0b3IsIGRlZmluaXRpb24pO1xuXHRcdFx0Zmx1c2goKTtcblx0XHRcdGZvciAoY29uc3QgZG9jIG9mIC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KFtkb2N1bWVudCwgLi4uc3RhdGUuZG9jdW1lbnRzXSkpIGZvciAoY29uc3QgZWxlbWVudCBvZiBlbGVtZW50c0luKGRvYykpIHtcblx0XHRcdFx0Y29uc3Qgc2hhZG93ID0gc2hhZG93T2YoZWxlbWVudCk7XG5cdFx0XHRcdGlmIChzaGFkb3cpIG9ic2VydmVSb290KHNoYWRvdyk7XG5cdFx0XHRcdGNvbnN0IGF0dHJpYnV0ZSA9IGVsZW1lbnQuZ2V0QXR0cmlidXRlTm9kZU5TKG51bGwsIG5hbWUpO1xuXHRcdFx0XHRpZiAoYXR0cmlidXRlICYmIGlzSFRNTChlbGVtZW50KSAmJiByZWdpc3RyeU9mKGVsZW1lbnQpID09PSB0aGlzKSB1cGdyYWRlKGF0dHJpYnV0ZSwgZGVmaW5pdGlvbiwgdGhpcywgYXR0cmlidXRlLnZhbHVlKTtcblx0XHRcdH1cblx0XHRcdGNvbnN0IHBlbmRpbmcgPSBzdGF0ZS5wZW5kaW5nLmdldChuYW1lKTtcblx0XHRcdGlmIChwZW5kaW5nKSB7XG5cdFx0XHRcdHN0YXRlLnBlbmRpbmcuZGVsZXRlKG5hbWUpO1xuXHRcdFx0XHRwZW5kaW5nLnJlc29sdmUoY29uc3RydWN0b3IpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRnZXQobmFtZSkge1xuXHRcdFx0cmV0dXJuIHNlbGYodGhpcykuYnlOYW1lLmdldChTdHJpbmcobmFtZSkpPy5jb25zdHJ1Y3Rvcjtcblx0XHR9XG5cdFx0Z2V0TmFtZShjb25zdHJ1Y3Rvcikge1xuXHRcdFx0aWYgKHR5cGVvZiBjb25zdHJ1Y3RvciAhPT0gXCJmdW5jdGlvblwiKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiY29uc3RydWN0b3IgbXVzdCBiZSBhIGZ1bmN0aW9uXCIpO1xuXHRcdFx0cmV0dXJuIHNlbGYodGhpcykuYnlDb25zdHJ1Y3Rvci5nZXQoY29uc3RydWN0b3IpPy5uYW1lID8/IG51bGw7XG5cdFx0fVxuXHRcdHdoZW5EZWZpbmVkKG5hbWUpIHtcblx0XHRcdGNvbnN0IHN0YXRlID0gc2VsZih0aGlzKTtcblx0XHRcdG5hbWUgPSBTdHJpbmcobmFtZSk7XG5cdFx0XHRpZiAoIWlzVmFsaWRDdXN0b21BdHRyaWJ1dGVOYW1lKG5hbWUpKSByZXR1cm4gUHJvbWlzZS5yZWplY3QoZG9tRXJyb3IoYEludmFsaWQgY3VzdG9tIGF0dHJpYnV0ZSBuYW1lOiAke25hbWV9YCwgXCJTeW50YXhFcnJvclwiKSk7XG5cdFx0XHRjb25zdCBkZWZpbml0aW9uID0gc3RhdGUuYnlOYW1lLmdldChuYW1lKTtcblx0XHRcdGlmIChkZWZpbml0aW9uKSByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKGRlZmluaXRpb24uY29uc3RydWN0b3IpO1xuXHRcdFx0bGV0IHBlbmRpbmcgPSBzdGF0ZS5wZW5kaW5nLmdldChuYW1lKTtcblx0XHRcdGlmICghcGVuZGluZykge1xuXHRcdFx0XHRsZXQgcmVzb2x2ZTtcblx0XHRcdFx0Y29uc3QgcHJvbWlzZSA9IG5ldyBQcm9taXNlKChyKSA9PiB7XG5cdFx0XHRcdFx0cmVzb2x2ZSA9IHI7XG5cdFx0XHRcdH0pO1xuXHRcdFx0XHRzdGF0ZS5wZW5kaW5nLnNldChuYW1lLCBwZW5kaW5nID0ge1xuXHRcdFx0XHRcdHByb21pc2UsXG5cdFx0XHRcdFx0cmVzb2x2ZVxuXHRcdFx0XHR9KTtcblx0XHRcdH1cblx0XHRcdHJldHVybiBwZW5kaW5nLnByb21pc2U7XG5cdFx0fVxuXHRcdHVwZ3JhZGUocm9vdCkge1xuXHRcdFx0c2VsZih0aGlzKTtcblx0XHRcdGlmICghKHJvb3QgaW5zdGFuY2VvZiBOb2RlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcInJvb3QgbXVzdCBiZSBhIGN1cnJlbnQtcmVhbG0gTm9kZVwiKTtcblx0XHRcdGZsdXNoKCk7XG5cdFx0XHRmb3IgKGNvbnN0IGVsZW1lbnQgb2YgZWxlbWVudHNJbihyb290KSkge1xuXHRcdFx0XHRpZiAocmVnaXN0cnlPZihlbGVtZW50KSAhPT0gdGhpcykgY29udGludWU7XG5cdFx0XHRcdGZvciAoY29uc3QgYXR0cmlidXRlIG9mIEFycmF5LmZyb20obmF0aXZlQXR0cmlidXRlcy5jYWxsKGVsZW1lbnQpKSkgdHJ5VXBncmFkZShhdHRyaWJ1dGUpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRpbml0aWFsaXplKHJvb3QpIHtcblx0XHRcdGNvbnN0IHN0YXRlID0gc2VsZih0aGlzKTtcblx0XHRcdGlmICghKHJvb3QgaW5zdGFuY2VvZiBOb2RlKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcInJvb3QgbXVzdCBiZSBhIGN1cnJlbnQtcmVhbG0gTm9kZVwiKTtcblx0XHRcdGZsdXNoKCk7XG5cdFx0XHRjb25zdCBpc0RvY3VtZW50ID0gcm9vdC5ub2RlVHlwZSA9PT0gOTtcblx0XHRcdGlmICghc3RhdGUuc2NvcGVkICYmIChpc0RvY3VtZW50IHx8IHJlZ2lzdHJ5T2Yobm9kZURvY3VtZW50KHJvb3QpKSAhPT0gdGhpcykpIHRocm93IGRvbUVycm9yKFwiQSBnbG9iYWwgcmVnaXN0cnkgY2FuIG9ubHkgaW5pdGlhbGl6ZSBpdHMgb3duIGRvY3VtZW50IG5vZGVzLlwiLCBcIk5vdFN1cHBvcnRlZEVycm9yXCIpO1xuXHRcdFx0aWYgKChpc0RvY3VtZW50IHx8IGlzU2hhZG93KHJvb3QpKSAmJiAhcmVnaXN0cnlPZihyb290KSkgc2V0UmVnaXN0cnkocm9vdCwgdGhpcyk7XG5cdFx0XHRjb25zdCBkb2MgPSBub2RlRG9jdW1lbnQocm9vdCk7XG5cdFx0XHRpZiAoc3RhdGUuc2NvcGVkKSBzdGF0ZS5kb2N1bWVudHMuYWRkKGRvYyk7XG5cdFx0XHRvYnNlcnZlUm9vdChkb2MpO1xuXHRcdFx0b2JzZXJ2ZVJvb3Qocm9vdCk7XG5cdFx0XHRmb3IgKGNvbnN0IGVsZW1lbnQgb2YgbGlnaHRFbGVtZW50c0luKHJvb3QpKSB7XG5cdFx0XHRcdGlmICghcmVnaXN0cnlPZihlbGVtZW50KSkgc2V0UmVnaXN0cnkoZWxlbWVudCwgdGhpcyk7XG5cdFx0XHRcdGlmIChyZWdpc3RyeU9mKGVsZW1lbnQpICE9PSB0aGlzKSBjb250aW51ZTtcblx0XHRcdFx0Zm9yIChjb25zdCBhdHRyaWJ1dGUgb2YgQXJyYXkuZnJvbShuYXRpdmVBdHRyaWJ1dGVzLmNhbGwoZWxlbWVudCkpKSB0cnlVcGdyYWRlKGF0dHJpYnV0ZSk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdGZvciAoY29uc3Qga2V5IG9mIFtcblx0XHRcImRlZmluZVwiLFxuXHRcdFwiZ2V0XCIsXG5cdFx0XCJnZXROYW1lXCIsXG5cdFx0XCJ3aGVuRGVmaW5lZFwiLFxuXHRcdFwidXBncmFkZVwiLFxuXHRcdFwiaW5pdGlhbGl6ZVwiXG5cdF0pIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShSZWdpc3RyeS5wcm90b3R5cGUsIGtleSwge1xuXHRcdC4uLk9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IoUmVnaXN0cnkucHJvdG90eXBlLCBrZXkpLFxuXHRcdGVudW1lcmFibGU6IHRydWVcblx0fSk7XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShSZWdpc3RyeS5wcm90b3R5cGUsIFN5bWJvbC50b1N0cmluZ1RhZywge1xuXHRcdHZhbHVlOiBcIkN1c3RvbUF0dHJpYnV0ZVJlZ2lzdHJ5XCIsXG5cdFx0Y29uZmlndXJhYmxlOiB0cnVlXG5cdH0pO1xuXHRjb25zdHJ1Y3RpbmdHbG9iYWwgPSB0cnVlO1xuXHRnbG9iYWxSZWdpc3RyeSA9IG5ldyBSZWdpc3RyeSgpO1xuXHRjb25zdHJ1Y3RpbmdHbG9iYWwgPSBmYWxzZTtcblx0cmVnaXN0cmllcy5zZXQoZG9jdW1lbnQsIGdsb2JhbFJlZ2lzdHJ5KTtcblx0ZnVuY3Rpb24gQXR0cmlidXRlKCkge1xuXHRcdGNvbnN0IEMgPSBuZXcudGFyZ2V0O1xuXHRcdGlmICghQyB8fCBDID09PSBBdHRyaWJ1dGUpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJJbGxlZ2FsIEF0dHIgY29uc3RydWN0b3JcIik7XG5cdFx0Y29uc3QgZGVmaW5pdGlvbiA9IHNlbGYoYWN0aXZlLmdldChDKSA/PyBnbG9iYWxSZWdpc3RyeSkuYnlDb25zdHJ1Y3Rvci5nZXQoQyk7XG5cdFx0aWYgKCFkZWZpbml0aW9uKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ2xhc3MgaXMgbm90IGEgZGVmaW5lZCBjdXN0b20gYXR0cmlidXRlLlwiKTtcblx0XHRjb25zdCBwcm90b3R5cGUgPSBDLnByb3RvdHlwZSA/PyBOYXRpdmVBdHRyLnByb3RvdHlwZTtcblx0XHRjb25zdCBzdGFjayA9IGRlZmluaXRpb24uc3RhY2s7XG5cdFx0aWYgKCFzdGFjay5sZW5ndGgpIHtcblx0XHRcdGNvbnN0IGF0dHJpYnV0ZSA9IG5hdGl2ZUNyZWF0ZUF0dHJpYnV0ZS5jYWxsKGRvY3VtZW50LCBkZWZpbml0aW9uLm5hbWUpO1xuXHRcdFx0T2JqZWN0LnNldFByb3RvdHlwZU9mKGF0dHJpYnV0ZSwgcHJvdG90eXBlKTtcblx0XHRcdGVudHJpZXMuc2V0KGF0dHJpYnV0ZSwge1xuXHRcdFx0XHRzdGF0ZTogXCJjdXN0b21cIixcblx0XHRcdFx0ZGVmaW5pdGlvbixcblx0XHRcdFx0Y29ubmVjdGVkOiBmYWxzZSxcblx0XHRcdFx0ZG9jdW1lbnRcblx0XHRcdH0pO1xuXHRcdFx0cmV0dXJuIGF0dHJpYnV0ZTtcblx0XHR9XG5cdFx0Y29uc3QgYXR0cmlidXRlID0gc3RhY2tbc3RhY2subGVuZ3RoIC0gMV07XG5cdFx0aWYgKGF0dHJpYnV0ZSA9PT0gQUxSRUFEWSB8fCB0eXBlb2YgYXR0cmlidXRlID09PSBcInN5bWJvbFwiKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQXR0ciBhbHJlYWR5IGNvbnN0cnVjdGVkXCIpO1xuXHRcdE9iamVjdC5zZXRQcm90b3R5cGVPZihhdHRyaWJ1dGUsIHByb3RvdHlwZSk7XG5cdFx0c3RhY2tbc3RhY2subGVuZ3RoIC0gMV0gPSBBTFJFQURZO1xuXHRcdHJldHVybiBhdHRyaWJ1dGU7XG5cdH1cblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KEF0dHJpYnV0ZSwgXCJwcm90b3R5cGVcIiwge1xuXHRcdHZhbHVlOiBOYXRpdmVBdHRyLnByb3RvdHlwZSxcblx0XHR3cml0YWJsZTogZmFsc2Vcblx0fSk7XG5cdE9iamVjdC5zZXRQcm90b3R5cGVPZihBdHRyaWJ1dGUsIE9iamVjdC5nZXRQcm90b3R5cGVPZihOYXRpdmVBdHRyKSk7XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShOYXRpdmVBdHRyLnByb3RvdHlwZSwgXCJjb25zdHJ1Y3RvclwiLCB7XG5cdFx0dmFsdWU6IEF0dHJpYnV0ZSxcblx0XHR3cml0YWJsZTogdHJ1ZSxcblx0XHRjb25maWd1cmFibGU6IHRydWVcblx0fSk7XG5cdGdsb2JhbHMuQXR0ciA9IEF0dHJpYnV0ZTtcblx0Z2xvYmFscy5DdXN0b21BdHRyaWJ1dGVSZWdpc3RyeSA9IFJlZ2lzdHJ5O1xuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZ2xvYmFsVGhpcywgXCJjdXN0b21BdHRyaWJ1dGVzXCIsIHtcblx0XHRnZXQ6ICgpID0+IGdsb2JhbFJlZ2lzdHJ5LFxuXHRcdGVudW1lcmFibGU6IHRydWUsXG5cdFx0Y29uZmlndXJhYmxlOiB0cnVlXG5cdH0pO1xuXHRmb3IgKGNvbnN0IHByb3RvdHlwZSBvZiBbXG5cdFx0RWxlbWVudC5wcm90b3R5cGUsXG5cdFx0U2hhZG93Um9vdC5wcm90b3R5cGUsXG5cdFx0RG9jdW1lbnQucHJvdG90eXBlXG5cdF0pIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShwcm90b3R5cGUsIFwiY3VzdG9tQXR0cmlidXRlUmVnaXN0cnlcIiwge1xuXHRcdGdldCgpIHtcblx0XHRcdHJldHVybiByZWdpc3RyeU9mKHRoaXMpO1xuXHRcdH0sXG5cdFx0ZW51bWVyYWJsZTogdHJ1ZSxcblx0XHRjb25maWd1cmFibGU6IHRydWVcblx0fSk7XG5cdGZ1bmN0aW9uIGNyZWF0ZShkb2MsIGF0dHJpYnV0ZSwgcmVnaXN0cnkpIHtcblx0XHRpZiAocmVnaXN0cnkgPT09IHZvaWQgMCkgcmVnaXN0cnkgPSByZWdpc3RyeU9mKGRvYyk7XG5cdFx0Y29uc3QgZGVmaW5pdGlvbiA9IGxvb2t1cChyZWdpc3RyeSwgYXR0cmlidXRlLm5hbWVzcGFjZVVSSSwgYXR0cmlidXRlLmxvY2FsTmFtZSk7XG5cdFx0aWYgKHJlZ2lzdHJ5ICYmIGRlZmluaXRpb24pIGNvbnN0cnVjdChhdHRyaWJ1dGUsIGRlZmluaXRpb24sIHJlZ2lzdHJ5KTtcblx0XHRyZXR1cm4gYXR0cmlidXRlO1xuXHR9XG5cdGRvY1Byb3RvLmNyZWF0ZUF0dHJpYnV0ZSA9IGZ1bmN0aW9uKG5hbWUsIG9wdGlvbnMgPSB7fSkge1xuXHRcdGNvbnN0IHJlZ2lzdHJ5ID0gcmVnaXN0cnlPcHRpb24ob3B0aW9ucywgdHJ1ZSk7XG5cdFx0Y2hlY2tSZWdpc3RyeShyZWdpc3RyeSwgdGhpcyk7XG5cdFx0cmV0dXJuIGNyZWF0ZSh0aGlzLCBuYXRpdmVDcmVhdGVBdHRyaWJ1dGUuY2FsbCh0aGlzLCBuYW1lKSwgcmVnaXN0cnkpO1xuXHR9O1xuXHRkb2NQcm90by5jcmVhdGVBdHRyaWJ1dGVOUyA9IGZ1bmN0aW9uKG5hbWVzcGFjZSwgbmFtZSwgb3B0aW9ucyA9IHt9KSB7XG5cdFx0Y29uc3QgcmVnaXN0cnkgPSByZWdpc3RyeU9wdGlvbihvcHRpb25zLCB0cnVlKTtcblx0XHRjaGVja1JlZ2lzdHJ5KHJlZ2lzdHJ5LCB0aGlzKTtcblx0XHRyZXR1cm4gY3JlYXRlKHRoaXMsIG5hdGl2ZUNyZWF0ZUF0dHJpYnV0ZU5TLmNhbGwodGhpcywgbmFtZXNwYWNlLCBuYW1lKSwgcmVnaXN0cnkpO1xuXHR9O1xuXHRkb2NQcm90by5jcmVhdGVFbGVtZW50ID0gZnVuY3Rpb24obmFtZSwgb3B0aW9ucykge1xuXHRcdGNvbnN0IHJlZ2lzdHJ5ID0gcmVnaXN0cnlPcHRpb24ob3B0aW9ucywgdHJ1ZSk7XG5cdFx0Y2hlY2tSZWdpc3RyeShyZWdpc3RyeSwgdGhpcyk7XG5cdFx0Y29uc3QgZWxlbWVudCA9IG5hdGl2ZUNyZWF0ZUVsZW1lbnQuY2FsbCh0aGlzLCBuYW1lLCBvcHRpb25zKTtcblx0XHRzZXRSZWdpc3RyeShlbGVtZW50LCByZWdpc3RyeSA9PT0gdm9pZCAwID8gcmVnaXN0cnlPZih0aGlzKSA6IHJlZ2lzdHJ5KTtcblx0XHRyZXR1cm4gZWxlbWVudDtcblx0fTtcblx0ZG9jUHJvdG8uY3JlYXRlRWxlbWVudE5TID0gZnVuY3Rpb24obmFtZXNwYWNlLCBuYW1lLCBvcHRpb25zKSB7XG5cdFx0Y29uc3QgcmVnaXN0cnkgPSByZWdpc3RyeU9wdGlvbihvcHRpb25zLCB0cnVlKTtcblx0XHRjaGVja1JlZ2lzdHJ5KHJlZ2lzdHJ5LCB0aGlzKTtcblx0XHRjb25zdCBlbGVtZW50ID0gbmF0aXZlQ3JlYXRlRWxlbWVudE5TLmNhbGwodGhpcywgbmFtZXNwYWNlLCBuYW1lLCBvcHRpb25zKTtcblx0XHRzZXRSZWdpc3RyeShlbGVtZW50LCByZWdpc3RyeSA9PT0gdm9pZCAwID8gcmVnaXN0cnlPZih0aGlzKSA6IHJlZ2lzdHJ5KTtcblx0XHRyZXR1cm4gZWxlbWVudDtcblx0fTtcblx0ZG9jUHJvdG8uaW1wb3J0Tm9kZSA9IGZ1bmN0aW9uKG5vZGUsIG9wdGlvbnMgPSBmYWxzZSkge1xuXHRcdGNvbnN0IHJlZ2lzdHJ5ID0gcmVnaXN0cnlPcHRpb24ob3B0aW9ucywgZmFsc2UpO1xuXHRcdGNoZWNrUmVnaXN0cnkocmVnaXN0cnksIHRoaXMpO1xuXHRcdGNvbnN0IGRlZXAgPSB0eXBlb2Ygb3B0aW9ucyA9PT0gXCJib29sZWFuXCIgPyBvcHRpb25zIDogQm9vbGVhbihvcHRpb25zLmRlZXApO1xuXHRcdGNvbnN0IGNvcHkgPSBuYXRpdmVJbXBvcnROb2RlLmNhbGwodGhpcywgbm9kZSwgZGVlcCk7XG5cdFx0Y29uc3QgZmFsbGJhY2sgPSByZWdpc3RyeSA/PyByZWdpc3RyeU9mKHRoaXMpO1xuXHRcdGNvbnN0IGdsb2JhbCA9IGdsb2JhbE9mKHJlZ2lzdHJ5T2YodGhpcykpO1xuXHRcdGNvbnN0IHNvdXJjZXMgPSBbLi4ubGlnaHRFbGVtZW50c0luKG5vZGUpXTtcblx0XHRbLi4ubGlnaHRFbGVtZW50c0luKGNvcHkpXS5mb3JFYWNoKChlbGVtZW50LCBpKSA9PiB7XG5cdFx0XHRjb25zdCBjaG9zZW4gPSBzb3VyY2VzW2ldICYmIHJlZ2lzdHJ5T2Yoc291cmNlc1tpXSkgfHwgZmFsbGJhY2s7XG5cdFx0XHRzZXRSZWdpc3RyeShlbGVtZW50LCBjaG9zZW4gJiYgIXNlbGYoY2hvc2VuKS5zY29wZWQgPyBnbG9iYWwgOiBjaG9zZW4pO1xuXHRcdH0pO1xuXHRcdHJldHVybiBjb3B5O1xuXHR9O1xuXHRlbFByb3RvLmF0dGFjaFNoYWRvdyA9IGZ1bmN0aW9uKGluaXQpIHtcblx0XHRjb25zdCByZWdpc3RyeSA9IHJlZ2lzdHJ5T3B0aW9uKGluaXQsIHRydWUpO1xuXHRcdGNoZWNrUmVnaXN0cnkocmVnaXN0cnksIHRoaXMub3duZXJEb2N1bWVudCk7XG5cdFx0Y29uc3Qgc2hhZG93ID0gbmF0aXZlQXR0YWNoU2hhZG93LmNhbGwodGhpcywgaW5pdCk7XG5cdFx0c2V0UmVnaXN0cnkoc2hhZG93LCByZWdpc3RyeSA9PT0gdm9pZCAwID8gcmVnaXN0cnlPZih0aGlzLm93bmVyRG9jdW1lbnQpIDogcmVnaXN0cnkpO1xuXHRcdGlmIChzaGFkb3cubW9kZSA9PT0gXCJjbG9zZWRcIikgZW5naW5lLmNsb3NlZFNoYWRvd3Muc2V0KHRoaXMsIHNoYWRvdyk7XG5cdFx0b2JzZXJ2ZVJvb3Qoc2hhZG93KTtcblx0XHRyZXR1cm4gc2hhZG93O1xuXHR9O1xuXHRmb3IgKGNvbnN0IHByb3RvdHlwZSBvZiBbXG5cdFx0RWxlbWVudC5wcm90b3R5cGUsXG5cdFx0RG9jdW1lbnQucHJvdG90eXBlLFxuXHRcdERvY3VtZW50RnJhZ21lbnQucHJvdG90eXBlXG5cdF0pIHtcblx0XHRjb25zdCBkeW5hbWljID0gcHJvdG90eXBlO1xuXHRcdGNvbnN0IG5hdGl2ZSA9IGR5bmFtaWMubW92ZUJlZm9yZTtcblx0XHRpZiAodHlwZW9mIG5hdGl2ZSAhPT0gXCJmdW5jdGlvblwiKSBjb250aW51ZTtcblx0XHRkeW5hbWljLm1vdmVCZWZvcmUgPSBmdW5jdGlvbihub2RlLCBjaGlsZCkge1xuXHRcdFx0Y29uc3QgY29ubmVjdGVkQmVmb3JlID0gbm9kZS5pc0Nvbm5lY3RlZDtcblx0XHRcdGNvbnN0IG9sZERvY3VtZW50ID0gbm9kZURvY3VtZW50KG5vZGUpO1xuXHRcdFx0Y29uc3QgcmVzdWx0ID0gbmF0aXZlLmNhbGwodGhpcywgbm9kZSwgY2hpbGQpO1xuXHRcdFx0aWYgKGNvbm5lY3RlZEJlZm9yZSAmJiBub2RlLmlzQ29ubmVjdGVkICYmIG9sZERvY3VtZW50ID09PSBub2RlRG9jdW1lbnQobm9kZSkpIGZvciAoY29uc3QgZWxlbWVudCBvZiBlbGVtZW50c0luKG5vZGUpKSBmb3IgKGNvbnN0IGF0dHJpYnV0ZSBvZiBBcnJheS5mcm9tKG5hdGl2ZUF0dHJpYnV0ZXMuY2FsbChlbGVtZW50KSkpIHtcblx0XHRcdFx0Y29uc3QgZW50cnkgPSBlbnRyaWVzLmdldChhdHRyaWJ1dGUpO1xuXHRcdFx0XHRpZiAoZW50cnk/LnN0YXRlID09PSBcImN1c3RvbVwiICYmIGVudHJ5LmNvbm5lY3RlZCkgaW52b2tlKGF0dHJpYnV0ZSwgXCJjb25uZWN0ZWRNb3ZlQ2FsbGJhY2tcIik7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gcmVzdWx0O1xuXHRcdH07XG5cdH1cblx0ZnVuY3Rpb24gY2hlY2tBdHRhY2hhYmxlKGVsZW1lbnQsIGF0dHJpYnV0ZSkge1xuXHRcdGlmIChlbnRyaWVzLmdldChhdHRyaWJ1dGUpPy5kZWZpbml0aW9uICYmICFpc0hUTUwoZWxlbWVudCkpIHRocm93IGRvbUVycm9yKFwiQ3VzdG9tIGF0dHJpYnV0ZXMgYXJlIHN1cHBvcnRlZCBvbmx5IG9uIEhUTUwgZWxlbWVudHMuXCIsIFwiTm90U3VwcG9ydGVkRXJyb3JcIik7XG5cdH1cblx0ZnVuY3Rpb24gYXR0YWNoZWQoZWxlbWVudCwgYXR0cmlidXRlLCBvbGQpIHtcblx0XHRpZiAob2xkID09PSBhdHRyaWJ1dGUgfHwgdHJhY2tlZC5oYXMoZWxlbWVudCkgfHwgb2JzZXJ2ZWRSb290cy5oYXMoZWxlbWVudC5nZXRSb290Tm9kZSgpKSkgcmV0dXJuO1xuXHRcdHByb2Nlc3NSZWNvcmRzKFt7XG5cdFx0XHR0eXBlOiBcImF0dHJpYnV0ZXNcIixcblx0XHRcdHRhcmdldDogZWxlbWVudCxcblx0XHRcdGF0dHJpYnV0ZU5hbWU6IGF0dHJpYnV0ZS5sb2NhbE5hbWUsXG5cdFx0XHRhdHRyaWJ1dGVOYW1lc3BhY2U6IGF0dHJpYnV0ZS5uYW1lc3BhY2VVUkksXG5cdFx0XHRvbGRWYWx1ZTogb2xkPy52YWx1ZSA/PyBudWxsXG5cdFx0fV0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShFbGVtZW50LnByb3RvdHlwZSwgXCJhdHRyaWJ1dGVzXCIsIHtcblx0XHQuLi5hdHRyaWJ1dGVEZXNjcmlwdG9yLFxuXHRcdGdldCgpIHtcblx0XHRcdGNvbnN0IG1hcCA9IG5hdGl2ZUF0dHJpYnV0ZXMuY2FsbCh0aGlzKTtcblx0XHRcdGF0dHJpYnV0ZU1hcHMuc2V0KG1hcCwgdGhpcyk7XG5cdFx0XHRyZXR1cm4gbWFwO1xuXHRcdH1cblx0fSk7XG5cdGZvciAoY29uc3QgbmFtZSBvZiBbXCJzZXRBdHRyaWJ1dGVOb2RlXCIsIFwic2V0QXR0cmlidXRlTm9kZU5TXCJdKSB7XG5cdFx0Y29uc3QgbmF0aXZlID0gZWxQcm90b1tuYW1lXTtcblx0XHRlbFByb3RvW25hbWVdID0gZnVuY3Rpb24oYXR0cmlidXRlKSB7XG5cdFx0XHRjaGVja0F0dGFjaGFibGUodGhpcywgYXR0cmlidXRlKTtcblx0XHRcdGNvbnN0IG9sZCA9IG5hdGl2ZS5jYWxsKHRoaXMsIGF0dHJpYnV0ZSk7XG5cdFx0XHRhdHRhY2hlZCh0aGlzLCBhdHRyaWJ1dGUsIG9sZCk7XG5cdFx0XHRyZXR1cm4gb2xkO1xuXHRcdH07XG5cdH1cblx0Y29uc3QgbWFwUHJvdG8gPSBOYW1lZE5vZGVNYXAucHJvdG90eXBlO1xuXHRmb3IgKGNvbnN0IG5hbWUgb2YgW1wic2V0TmFtZWRJdGVtXCIsIFwic2V0TmFtZWRJdGVtTlNcIl0pIHtcblx0XHRjb25zdCBuYXRpdmUgPSBtYXBQcm90b1tuYW1lXTtcblx0XHRtYXBQcm90b1tuYW1lXSA9IGZ1bmN0aW9uKGF0dHJpYnV0ZSkge1xuXHRcdFx0Y29uc3QgZWxlbWVudCA9IGF0dHJpYnV0ZU1hcHMuZ2V0KHRoaXMpO1xuXHRcdFx0aWYgKGVsZW1lbnQpIGNoZWNrQXR0YWNoYWJsZShlbGVtZW50LCBhdHRyaWJ1dGUpO1xuXHRcdFx0Y29uc3Qgb2xkID0gbmF0aXZlLmNhbGwodGhpcywgYXR0cmlidXRlKTtcblx0XHRcdGlmIChlbGVtZW50KSBhdHRhY2hlZChlbGVtZW50LCBhdHRyaWJ1dGUsIG9sZCk7XG5cdFx0XHRyZXR1cm4gb2xkO1xuXHRcdH07XG5cdH1cblx0Y29uc3QgcnVudGltZSA9IHtcblx0XHRyZWdpc3RyeTogZ2xvYmFsUmVnaXN0cnksXG5cdFx0UmVnaXN0cnksXG5cdFx0b2JzZXJ2ZVJvb3QsXG5cdFx0Zmx1c2hcblx0fTtcblx0cG9seWZpbGxTdGF0ZS5ydW50aW1lID0gcnVudGltZTtcblx0b2JzZXJ2ZVJvb3QoZG9jdW1lbnQpO1xuXHRmb3IgKGNvbnN0IGVsZW1lbnQgb2YgZWxlbWVudHNJbihkb2N1bWVudCkpIHtcblx0XHRjb25zdCBzaGFkb3cgPSBzaGFkb3dPZihlbGVtZW50KTtcblx0XHRpZiAoc2hhZG93KSBvYnNlcnZlUm9vdChzaGFkb3cpO1xuXHR9XG5cdHJldHVybiBydW50aW1lO1xufVxudmFyIGJyaWRnZXMgPSBzaGFyZWQoXCJkb20udHNAbWl4aW5zMi5icmlkZ2VzXCIsICgpID0+ICh7XG5cdGJ5UmVnaXN0cnk6IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpLFxuXHRmcm9tQXR0cmlidXRlOiAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKVxufSkpO1xuZnVuY3Rpb24gbWl4aW5Ub0N1c3RvbUF0dHJpYnV0ZShhdHRyaWJ1dGVOYW1lLCBtaXhpbiwgb3B0aW9ucyA9IHt9KSB7XG5cdGFzc2VydEF0dHJpYnV0ZU5hbWUoYXR0cmlidXRlTmFtZSk7XG5cdGNvbnN0IHJlZ2lzdHJ5ID0gb3B0aW9ucy5yZWdpc3RyeSA/PyBnZXRDdXN0b21BdHRyaWJ1dGVzKCk7XG5cdGxldCBjYWNoZSA9IGJyaWRnZXMuYnlSZWdpc3RyeS5nZXQocmVnaXN0cnkpO1xuXHRpZiAoIWNhY2hlKSBicmlkZ2VzLmJ5UmVnaXN0cnkuc2V0KHJlZ2lzdHJ5LCBjYWNoZSA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCkpO1xuXHRjb25zdCBwcmV2aW91cyA9IGNhY2hlLmdldChhdHRyaWJ1dGVOYW1lKTtcblx0aWYgKHByZXZpb3VzKSB7XG5cdFx0aWYgKHByZXZpb3VzLm1peGluICE9PSBtaXhpbikgdGhyb3cgbmV3IEVycm9yKGBBdHRyaWJ1dGUgYnJpZGdlIGNvbmZsaWN0OiAke2F0dHJpYnV0ZU5hbWV9YCk7XG5cdFx0cmV0dXJuIHByZXZpb3VzLmNvbnN0cnVjdG9yO1xuXHR9XG5cdGlmIChyZWdpc3RyeS5nZXQoYXR0cmlidXRlTmFtZSkpIHRocm93IG5ldyBFcnJvcihgQXR0cmlidXRlIGFscmVhZHkgZGVmaW5lZDogJHthdHRyaWJ1dGVOYW1lfWApO1xuXHRjb25zdCBCYXNlID0gZ2V0Q3VzdG9tQXR0cmlidXRlQmFzZSgpO1xuXHRjb25zdCBvd25lcnMgPSAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKTtcblx0ZnVuY3Rpb24gb3duZXIoYXR0cmlidXRlKSB7XG5cdFx0Y29uc3QgcHJldmlvdXNPd25lciA9IG93bmVycy5nZXQoYXR0cmlidXRlKT8uZGVyZWYoKTtcblx0XHRjb25zdCBjdXJyZW50ID0gYXR0cmlidXRlLm93bmVyRWxlbWVudDtcblx0XHRpZiAoY3VycmVudCkge1xuXHRcdFx0aWYgKHByZXZpb3VzT3duZXIgJiYgcHJldmlvdXNPd25lciAhPT0gY3VycmVudCkgcmVsZWFzZShwcmV2aW91c093bmVyLCBtaXhpbiwgYXR0cmlidXRlKTtcblx0XHRcdG93bmVycy5zZXQoYXR0cmlidXRlLCBuZXcgV2Vha1JlZihjdXJyZW50KSk7XG5cdFx0XHRyZXR1cm4gY3VycmVudDtcblx0XHR9XG5cdFx0cmV0dXJuIHByZXZpb3VzT3duZXI7XG5cdH1cblx0Y2xhc3MgTWl4aW5BdHRyaWJ1dGUgZXh0ZW5kcyBCYXNlIHtcblx0XHRjb25uZWN0ZWRDYWxsYmFjaygpIHtcblx0XHRcdGNvbnN0IGVsZW1lbnQgPSBvd25lcih0aGlzKTtcblx0XHRcdGlmIChlbGVtZW50ICYmIHRoaXMub3duZXJFbGVtZW50ID09PSBlbGVtZW50KSBhY3F1aXJlKGVsZW1lbnQsIG1peGluLCB0aGlzKTtcblx0XHR9XG5cdFx0ZGlzY29ubmVjdGVkQ2FsbGJhY2soKSB7XG5cdFx0XHRjb25zdCBlbGVtZW50ID0gb3duZXIodGhpcyk7XG5cdFx0XHRpZiAoIWVsZW1lbnQpIHJldHVybjtcblx0XHRcdGlmICghdGhpcy5vd25lckVsZW1lbnQpIHJlbGVhc2UoZWxlbWVudCwgbWl4aW4sIHRoaXMpO1xuXHRcdFx0ZWxzZSB7XG5cdFx0XHRcdGNvbnN0IGJpbmRpbmcgPSBlbmdpbmUuYmluZGluZ3MuZ2V0KGVsZW1lbnQpPy5nZXQobWl4aW4pO1xuXHRcdFx0XHRpZiAoYmluZGluZykgcmVjb25jaWxlQmluZGluZyhlbGVtZW50LCBtaXhpbiwgYmluZGluZyk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdGF0dHJpYnV0ZUNoYW5nZWRDYWxsYmFjayhvbGRWYWx1ZSwgbmV3VmFsdWUpIHtcblx0XHRcdGNvbnN0IGVsZW1lbnQgPSBvd25lcih0aGlzKTtcblx0XHRcdGlmICghZWxlbWVudCkgcmV0dXJuO1xuXHRcdFx0aWYgKG5ld1ZhbHVlICE9PSBudWxsICYmIHRoaXMub3duZXJFbGVtZW50ID09PSBlbGVtZW50KSBhY3F1aXJlKGVsZW1lbnQsIG1peGluLCB0aGlzKTtcblx0XHRcdGNhbGxNaXhpbihlbGVtZW50LCBtaXhpbiwgXCJhdHRyaWJ1dGVDaGFuZ2VkQ2FsbGJhY2tcIiwgdGhpcywgb2xkVmFsdWUsIG5ld1ZhbHVlKTtcblx0XHRcdGlmIChuZXdWYWx1ZSA9PT0gbnVsbCkgcmVsZWFzZShlbGVtZW50LCBtaXhpbiwgdGhpcyk7XG5cdFx0fVxuXHRcdGFkb3B0ZWRDYWxsYmFjayhfb2xkRG9jdW1lbnQsIF9uZXdEb2N1bWVudCkge1xuXHRcdFx0Y29uc3QgZWxlbWVudCA9IG93bmVyKHRoaXMpO1xuXHRcdFx0Y29uc3QgYmluZGluZyA9IGVsZW1lbnQgJiYgZW5naW5lLmJpbmRpbmdzLmdldChlbGVtZW50KT8uZ2V0KG1peGluKTtcblx0XHRcdGlmIChlbGVtZW50ICYmIGJpbmRpbmcpIHJlY29uY2lsZUJpbmRpbmcoZWxlbWVudCwgbWl4aW4sIGJpbmRpbmcpO1xuXHRcdH1cblx0XHRjb25uZWN0ZWRNb3ZlQ2FsbGJhY2soKSB7XG5cdFx0XHRjb25zdCBlbGVtZW50ID0gb3duZXIodGhpcyk7XG5cdFx0XHRpZiAoZWxlbWVudCkgY2FsbE1peGluKGVsZW1lbnQsIG1peGluLCBcImNvbm5lY3RlZE1vdmVDYWxsYmFja1wiLCB0aGlzKTtcblx0XHR9XG5cdH1cblx0cmVnaXN0cnkuZGVmaW5lKGF0dHJpYnV0ZU5hbWUsIE1peGluQXR0cmlidXRlKTtcblx0Y2FjaGUuc2V0KGF0dHJpYnV0ZU5hbWUsIHtcblx0XHRtaXhpbixcblx0XHRjb25zdHJ1Y3RvcjogTWl4aW5BdHRyaWJ1dGVcblx0fSk7XG5cdHJldHVybiBNaXhpbkF0dHJpYnV0ZTtcbn1cbmZ1bmN0aW9uIHJlZ2lzdGVyQ3Jvc3NNaXhpbihuYW1lLCBtaXhpbiwgb3B0aW9ucyA9IHt9KSB7XG5cdGNvbnN0IGF0dHJpYnV0ZU5hbWUgPSBvcHRpb25zLmF0dHJpYnV0ZU5hbWUgPz8gbmFtZTtcblx0YXNzZXJ0QXR0cmlidXRlTmFtZShhdHRyaWJ1dGVOYW1lKTtcblx0Y29uc3QgcmVnaXN0cnkgPSBvcHRpb25zLnJlZ2lzdHJ5ID8/IGdldEN1c3RvbUF0dHJpYnV0ZXMoKTtcblx0Y29uc3QgY2FjaGVkID0gYnJpZGdlcy5ieVJlZ2lzdHJ5LmdldChyZWdpc3RyeSk/LmdldChhdHRyaWJ1dGVOYW1lKTtcblx0aWYgKHJlZ2lzdHJ5LmdldChhdHRyaWJ1dGVOYW1lKSAmJiAoIWNhY2hlZCB8fCBjYWNoZWQubWl4aW4gIT09IG1peGluKSkgdGhyb3cgbmV3IEVycm9yKGBBdHRyaWJ1dGUgYWxyZWFkeSBkZWZpbmVkOiAke2F0dHJpYnV0ZU5hbWV9YCk7XG5cdHJlZ2lzdGVyTWl4aW4obmFtZSwgbWl4aW4pO1xuXHRyZXR1cm4ge1xuXHRcdG1peGluLFxuXHRcdGF0dHJpYnV0ZTogbWl4aW5Ub0N1c3RvbUF0dHJpYnV0ZShhdHRyaWJ1dGVOYW1lLCBtaXhpbiwgeyByZWdpc3RyeSB9KVxuXHR9O1xufVxuZnVuY3Rpb24gY3VzdG9tQXR0cmlidXRlVG9NaXhpbihuYW1lLCBjb25zdHJ1Y3Rvciwgb3B0aW9ucyA9IHt9KSB7XG5cdGNvbnN0IGF0dHJpYnV0ZU5hbWUgPSBvcHRpb25zLmF0dHJpYnV0ZU5hbWUgPz8gbmFtZTtcblx0YXNzZXJ0QXR0cmlidXRlTmFtZShhdHRyaWJ1dGVOYW1lKTtcblx0Y29uc3QgcmVnaXN0cnkgPSBvcHRpb25zLnJlZ2lzdHJ5ID8/IGdldEN1c3RvbUF0dHJpYnV0ZXMoKTtcblx0bGV0IGNhY2hlID0gYnJpZGdlcy5mcm9tQXR0cmlidXRlLmdldChyZWdpc3RyeSk7XG5cdGlmICghY2FjaGUpIGJyaWRnZXMuZnJvbUF0dHJpYnV0ZS5zZXQocmVnaXN0cnksIGNhY2hlID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKSk7XG5cdGNvbnN0IGNhY2hlZCA9IGNhY2hlLmdldChhdHRyaWJ1dGVOYW1lKTtcblx0aWYgKGNhY2hlZCkge1xuXHRcdGlmIChjYWNoZWQuY29uc3RydWN0b3IgIT09IGNvbnN0cnVjdG9yKSB0aHJvdyBuZXcgRXJyb3IoYEF0dHJpYnV0ZSBhZGFwdGVyIGNvbmZsaWN0OiAke2F0dHJpYnV0ZU5hbWV9YCk7XG5cdFx0aWYgKG1peGluTmFtZXNwYWNlLmdldChjYWNoZWQ/Lm1peGluKSAhPT0gbmFtZSkgdGhyb3cgbmV3IEVycm9yKFwiQWRhcHRlciBhbHJlYWR5IGhhcyBhbm90aGVyIG1peGluIG5hbWUuXCIpO1xuXHRcdHJldHVybiBjYWNoZWQ/Lm1peGluO1xuXHR9XG5cdGNvbnN0IGV4aXN0aW5nID0gcmVnaXN0cnkuZ2V0KGF0dHJpYnV0ZU5hbWUpO1xuXHRpZiAoZXhpc3RpbmcgJiYgZXhpc3RpbmcgIT09IGNvbnN0cnVjdG9yKSB0aHJvdyBuZXcgRXJyb3IoYEF0dHJpYnV0ZSBhbHJlYWR5IGRlZmluZWQ6ICR7YXR0cmlidXRlTmFtZX1gKTtcblx0Y29uc3QgbWl4aW4gPSB7IGNvbm5lY3QocmVmKSB7XG5cdFx0Y29uc3QgZWxlbWVudCA9IHJlZi5kZXJlZigpO1xuXHRcdGlmICghZWxlbWVudCB8fCAhaXNIVE1MKGVsZW1lbnQpKSByZXR1cm47XG5cdFx0aWYgKGVsZW1lbnQuY3VzdG9tQXR0cmlidXRlUmVnaXN0cnkgIT09IHJlZ2lzdHJ5KSB0aHJvdyBuZXcgRXJyb3IoYFRoZSBlbGVtZW50J3MgcmVnaXN0cnkgZG9lcyBub3Qgb3duICR7YXR0cmlidXRlTmFtZX07IGluaXRpYWxpemUgaXRzIHNjb3BlIGZpcnN0LmApO1xuXHRcdHJlZ2lzdHJ5LnVwZ3JhZGUoZWxlbWVudCk7XG5cdFx0aWYgKGVsZW1lbnQuaGFzQXR0cmlidXRlTlMobnVsbCwgYXR0cmlidXRlTmFtZSkpIHJldHVybjtcblx0XHRjb25zdCBhdHRyaWJ1dGUgPSBjcmVhdGVDdXN0b21BdHRyaWJ1dGUoYXR0cmlidXRlTmFtZSwge1xuXHRcdFx0ZG9jdW1lbnQ6IGVsZW1lbnQub3duZXJEb2N1bWVudCxcblx0XHRcdHJlZ2lzdHJ5XG5cdFx0fSk7XG5cdFx0YXR0cmlidXRlLnZhbHVlID0gdHlwZW9mIG9wdGlvbnMudmFsdWUgPT09IFwiZnVuY3Rpb25cIiA/IG9wdGlvbnMudmFsdWUoZWxlbWVudCkgOiBvcHRpb25zLnZhbHVlID8/IFwiXCI7XG5cdFx0ZWxlbWVudC5zZXRBdHRyaWJ1dGVOb2RlKGF0dHJpYnV0ZSk7XG5cdFx0cmV0dXJuICgpID0+IHtcblx0XHRcdGlmIChlbGVtZW50LmdldEF0dHJpYnV0ZU5vZGVOUyhudWxsLCBhdHRyaWJ1dGVOYW1lKSA9PT0gYXR0cmlidXRlKSBlbGVtZW50LnJlbW92ZUF0dHJpYnV0ZU5vZGUoYXR0cmlidXRlKTtcblx0XHR9O1xuXHR9IH07XG5cdGNvbnN0IG5hbWVkID0gbWl4aW5SZWdpc3RyeS5nZXQobmFtZS50cmltKCkpO1xuXHRpZiAobmFtZWQgJiYgbmFtZWQgIT09IG1peGluKSB0aHJvdyBuZXcgRXJyb3IoYE1peGluIG5hbWUgYWxyZWFkeSByZWdpc3RlcmVkOiAke25hbWV9YCk7XG5cdGlmICghbmFtZS50cmltKCkgfHwgL1xccy8udGVzdChuYW1lLnRyaW0oKSkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJJbnZhbGlkIG1peGluIG5hbWUuXCIpO1xuXHRpZiAoIWV4aXN0aW5nKSByZWdpc3RyeS5kZWZpbmUoYXR0cmlidXRlTmFtZSwgY29uc3RydWN0b3IpO1xuXHRyZWdpc3Rlck1peGluKG5hbWUsIG1peGluKTtcblx0Y2FjaGUuc2V0KGF0dHJpYnV0ZU5hbWUsIHtcblx0XHRjb25zdHJ1Y3Rvcixcblx0XHRtaXhpblxuXHR9KTtcblx0cmV0dXJuIG1peGluO1xufVxuZnVuY3Rpb24gbWVyZ2VNaXhpbnMobmFtZSwgLi4uaW5wdXQpIHtcblx0Y29uc3QgcGFydHMgPSBbLi4ubmV3IFNldChpbnB1dCldO1xuXHRmb3IgKGNvbnN0IHBhcnQgb2YgcGFydHMpIGlmICghcGFydCB8fCB0eXBlb2YgcGFydCAhPT0gXCJvYmplY3RcIiAmJiB0eXBlb2YgcGFydCAhPT0gXCJmdW5jdGlvblwiKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwibWVyZ2VNaXhpbnMgZXhwZWN0cyBtaXhpbiBvYmplY3RzLlwiKTtcblx0Y29uc3QgbGVhc2VzID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG5cdGNvbnN0IG1lcmdlZCA9IHtcblx0XHRjb25uZWN0KHJlZikge1xuXHRcdFx0Y29uc3QgZWxlbWVudCA9IHJlZi5kZXJlZigpO1xuXHRcdFx0aWYgKCFlbGVtZW50KSByZXR1cm47XG5cdFx0XHRjb25zdCBsZWFzZSA9IHt9O1xuXHRcdFx0bGVhc2VzLnNldChlbGVtZW50LCBsZWFzZSk7XG5cdFx0XHRmb3IgKGNvbnN0IHBhcnQgb2YgcGFydHMpIGFjcXVpcmUoZWxlbWVudCwgcGFydCwgbGVhc2UpO1xuXHRcdFx0cmV0dXJuICgpID0+IHtcblx0XHRcdFx0Zm9yIChsZXQgaSA9IHBhcnRzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSByZWxlYXNlKGVsZW1lbnQsIHBhcnRzW2ldLCBsZWFzZSk7XG5cdFx0XHRcdGlmIChsZWFzZXMuZ2V0KGVsZW1lbnQpID09PSBsZWFzZSkgbGVhc2VzLmRlbGV0ZShlbGVtZW50KTtcblx0XHRcdH07XG5cdFx0fSxcblx0XHRhdHRyaWJ1dGVDaGFuZ2VkQ2FsbGJhY2socmVmLCBfc2VsZiwgcmVsYXRlZCwgb2xkVmFsdWUsIG5ld1ZhbHVlKSB7XG5cdFx0XHRjb25zdCBlbGVtZW50ID0gcmVmLmRlcmVmKCk7XG5cdFx0XHRpZiAoIWVsZW1lbnQpIHJldHVybjtcblx0XHRcdGZvciAoY29uc3QgcGFydCBvZiBwYXJ0cykgY2FsbE1peGluKGVsZW1lbnQsIHBhcnQsIFwiYXR0cmlidXRlQ2hhbmdlZENhbGxiYWNrXCIsIHJlbGF0ZWQuYXR0cmlidXRlLCBvbGRWYWx1ZSwgbmV3VmFsdWUpO1xuXHRcdH0sXG5cdFx0Y29ubmVjdGVkTW92ZUNhbGxiYWNrKHJlZiwgX3NlbGYsIHJlbGF0ZWQpIHtcblx0XHRcdGNvbnN0IGVsZW1lbnQgPSByZWYuZGVyZWYoKTtcblx0XHRcdGlmICghZWxlbWVudCkgcmV0dXJuO1xuXHRcdFx0Zm9yIChjb25zdCBwYXJ0IG9mIHBhcnRzKSBjYWxsTWl4aW4oZWxlbWVudCwgcGFydCwgXCJjb25uZWN0ZWRNb3ZlQ2FsbGJhY2tcIiwgcmVsYXRlZC5hdHRyaWJ1dGUpO1xuXHRcdH1cblx0fTtcblx0aWYgKG5hbWUpIHJlZ2lzdGVyTWl4aW4obmFtZSwgbWVyZ2VkKTtcblx0cmV0dXJuIG1lcmdlZDtcbn1cbmZ1bmN0aW9uIGZsdXNoTWl4aW5zKCkge1xuXHRpZiAoIWhhc0RPTSgpKSByZXR1cm47XG5cdHBvbHlmaWxsU3RhdGUucnVudGltZT8uZmx1c2goKTtcblx0Zm9yIChjb25zdCB7IG9ic2VydmVyIH0gb2YgZW5naW5lLndhdGNoZXMudmFsdWVzKCkpIGhhbmRsZVJvb3RSZWNvcmRzKG9ic2VydmVyLnRha2VSZWNvcmRzKCkpO1xuXHRkcmFpblBlbmRpbmcoKTtcblx0Zm9yIChjb25zdCByb290IG9mIHJvb3RzKSBmb3IgKGNvbnN0IGVsZW1lbnQgb2YgZWxlbWVudHNJbihyb290KSkgdXBkYXRlQWxsTWl4aW5zKGVsZW1lbnQpO1xuXHRwb2x5ZmlsbFN0YXRlLnJ1bnRpbWU/LmZsdXNoKCk7XG5cdGRyYWluUGVuZGluZygpO1xufVxuYXN5bmMgZnVuY3Rpb24gc2V0dGxlTWl4aW5zKCkge1xuXHRmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuXHRcdGF3YWl0IFByb21pc2UucmVzb2x2ZSgpO1xuXHRcdGZsdXNoTWl4aW5zKCk7XG5cdH1cbn1cbmlmIChoYXNET00oKSkge1xuXHRhcHBseSgpO1xuXHRhZGRSb290KGRvY3VtZW50KTtcbn1cblxuLy8gc3JjL21peGluL0hhbmRsZXIudHNcbnZhciBoYW5kbGVIaWRkZW4gPSAoZWxlbWVudCwgXywgdmlzaWJsZSkgPT4ge1xuXHRjb25zdCAkcmVmID0gdmlzaWJsZTtcblx0aWYgKGhhc1ZhbHVlKHZpc2libGUpKSB2aXNpYmxlID0gdmlzaWJsZS52YWx1ZTtcblx0Y29uc3QgaXNWaXNpYmxlID0gKHZpc2libGUgPSBub3JtYWxpemVQcmltaXRpdmUodmlzaWJsZSkpICE9IG51bGwgJiYgdmlzaWJsZSAhPT0gZmFsc2U7XG5cdCRhdm9pZFRyaWdnZXIoJHJlZiwgKCkgPT4ge1xuXHRcdGlmIChlbGVtZW50IGluc3RhbmNlb2YgSFRNTElucHV0RWxlbWVudCkgZWxlbWVudC5oaWRkZW4gPSAhaXNWaXNpYmxlO1xuXHRcdGVsc2UgaWYgKGlzVmlzaWJsZSkgZWxlbWVudD8ucmVtb3ZlQXR0cmlidXRlPy4oXCJkYXRhLWhpZGRlblwiKTtcblx0XHRlbHNlIGVsZW1lbnQ/LnNldEF0dHJpYnV0ZT8uKFwiZGF0YS1oaWRkZW5cIiwgXCJcIik7XG5cdH0pO1xuXHRyZXR1cm4gZWxlbWVudDtcbn07XG52YXIgaGFuZGxlUHJvcGVydHkgPSAoZWwsIHByb3AsIHZhbCkgPT4ge1xuXHRpZiAoIShwcm9wID0gdHlwZW9mIHByb3AgPT0gXCJzdHJpbmdcIiA/IGtlYmFiVG9DYW1lbChwcm9wKSA6IHByb3ApIHx8ICFlbCB8fCBbXG5cdFx0XCJzdHlsZVwiLFxuXHRcdFwiZGF0YXNldFwiLFxuXHRcdFwiYXR0cmlidXRlU3R5bGVNYXBcIixcblx0XHRcInN0eWxlTWFwXCIsXG5cdFx0XCJjb21wdXRlZFN0eWxlTWFwXCJcblx0XS5pbmRleE9mKHByb3AgfHwgXCJcIikgIT0gLTEpIHJldHVybiBlbDtcblx0Y29uc3QgJHJlZiA9IHZhbDtcblx0aWYgKGhhc1ZhbHVlKHZhbCkpIHZhbCA9IHZhbC52YWx1ZTtcblx0aWYgKGVsPy5bcHJvcF0gPT09IHZhbCkgcmV0dXJuIGVsO1xuXHRpZiAoZWw/Lltwcm9wXSAhPT0gdmFsKSAkYXZvaWRUcmlnZ2VyKCRyZWYsICgpID0+IHtcblx0XHRpZiAodmFsICE9IG51bGwpIGVsW3Byb3BdID0gdmFsO1xuXHRcdGVsc2UgZGVsZXRlIGVsW3Byb3BdO1xuXHR9KTtcblx0cmV0dXJuIGVsO1xufTtcbnZhciBoYW5kbGVEYXRhc2V0ID0gKGVsLCBwcm9wLCB2YWwpID0+IHtcblx0Y29uc3QgZGF0YXNldFJlZiA9IGVsPy5kYXRhc2V0O1xuXHRpZiAoIXByb3AgfHwgIWVsIHx8ICFkYXRhc2V0UmVmKSByZXR1cm4gZWw7XG5cdGNvbnN0ICRyZWYgPSB2YWw7XG5cdGlmIChoYXNWYWx1ZSh2YWwpKSB2YWwgPSB2YWw/LnZhbHVlO1xuXHRwcm9wID0ga2ViYWJUb0NhbWVsKHByb3ApO1xuXHRpZiAoZGF0YXNldFJlZj8uW3Byb3BdID09PSAodmFsID0gbm9ybWFsaXplUHJpbWl0aXZlKHZhbCkpKSByZXR1cm4gZWw7XG5cdGlmICh2YWwgPT0gbnVsbCB8fCB2YWwgPT09IGZhbHNlKSBkZWxldGUgZGF0YXNldFJlZltwcm9wXTtcblx0ZWxzZSAkYXZvaWRUcmlnZ2VyKCRyZWYsICgpID0+IHtcblx0XHRpZiAodHlwZW9mIHZhbCAhPSBcIm9iamVjdFwiICYmIHR5cGVvZiB2YWwgIT0gXCJmdW5jdGlvblwiKSBkYXRhc2V0UmVmW3Byb3BdID0gU3RyaW5nKHZhbCk7XG5cdFx0ZWxzZSBkZWxldGUgZGF0YXNldFJlZltwcm9wXTtcblx0fSk7XG5cdHJldHVybiBlbDtcbn07XG52YXIgZGVsZXRlU3R5bGVQcm9wZXJ0eSA9IChlbCwgbmFtZSkgPT4gZWwuc3R5bGUucmVtb3ZlUHJvcGVydHkoY2FtZWxUb0tlYmFiKG5hbWUpKTtcbnZhciBoYW5kbGVTdHlsZUNoYW5nZSA9IChlbCwgcHJvcCwgdmFsKSA9PiB7XG5cdGNvbnN0IHN0eWxlUmVmID0gZWw/LnN0eWxlO1xuXHRpZiAoIXByb3AgfHwgdHlwZW9mIHByb3AgIT0gXCJzdHJpbmdcIiB8fCAhZWwgfHwgIXN0eWxlUmVmKSByZXR1cm4gZWw7XG5cdCRhdm9pZFRyaWdnZXIodmFsLCAoKSA9PiB7XG5cdFx0aWYgKGlzVmFsKHZhbCkgfHwgaGFzVmFsdWUodmFsKSB8fCBpc1ZhbHVlVW5pdCh2YWwpKSBzZXRTdHlsZVByb3BlcnR5KGVsLCBwcm9wLCB2YWwpO1xuXHRcdGVsc2UgaWYgKHZhbCA9PSBudWxsKSBkZWxldGVTdHlsZVByb3BlcnR5KGVsLCBwcm9wKTtcblx0fSk7XG5cdHJldHVybiBlbDtcbn07XG52YXIgaGFuZGxlQXR0cmlidXRlID0gKGVsLCBwcm9wLCB2YWwpID0+IHtcblx0aWYgKCFwcm9wIHx8ICFlbCkgcmV0dXJuIGVsO1xuXHRjb25zdCAkcmVmID0gdmFsO1xuXHRpZiAoaGFzVmFsdWUodmFsKSkgdmFsID0gdmFsLnZhbHVlO1xuXHRwcm9wID0gY2FtZWxUb0tlYmFiKHByb3ApO1xuXHRpZiAoZWw/LmdldEF0dHJpYnV0ZT8uKHByb3ApID09PSAodmFsID0gbm9ybWFsaXplUHJpbWl0aXZlKHZhbCkpKSByZXR1cm4gZWw7XG5cdCRhdm9pZFRyaWdnZXIoJHJlZiwgKCkgPT4ge1xuXHRcdGlmICh0eXBlb2YgdmFsICE9IFwib2JqZWN0XCIgJiYgdHlwZW9mIHZhbCAhPSBcImZ1bmN0aW9uXCIgJiYgdmFsICE9IG51bGwgJiYgKHR5cGVvZiB2YWwgPT0gXCJib29sZWFuXCIgPyB2YWwgPT0gdHJ1ZSA6IHRydWUpKSBlbD8uc2V0QXR0cmlidXRlPy4ocHJvcCwgU3RyaW5nKHZhbCkpO1xuXHRcdGVsc2UgZWw/LnJlbW92ZUF0dHJpYnV0ZT8uKHByb3ApO1xuXHR9KTtcblx0cmV0dXJuIGVsO1xufTtcblxuLy8gc3JjL21peGluL2p1bmN0aW9uL3R5cGVzLnRzXG5mdW5jdGlvbiBqdW5jdGlvblRvQm94KGEsIGIpIHtcblx0Y29uc3QgbGVmdCA9IE1hdGgubWluKGEueCwgYi54KTtcblx0Y29uc3QgdG9wID0gTWF0aC5taW4oYS55LCBiLnkpO1xuXHRjb25zdCByaWdodCA9IE1hdGgubWF4KGEueCwgYi54KTtcblx0Y29uc3QgYm90dG9tID0gTWF0aC5tYXgoYS55LCBiLnkpO1xuXHRyZXR1cm4ge1xuXHRcdGxlZnQsXG5cdFx0dG9wLFxuXHRcdHJpZ2h0LFxuXHRcdGJvdHRvbSxcblx0XHR3aWR0aDogcmlnaHQgLSBsZWZ0LFxuXHRcdGhlaWdodDogYm90dG9tIC0gdG9wXG5cdH07XG59XG52YXIgSlVOQ1RJT05fU0VMRUNUX0VWRU5UUyA9IHtcblx0c3RhcnQ6IFwianVuY3Rpb24tc2VsZWN0OnN0YXJ0XCIsXG5cdG1vdmU6IFwianVuY3Rpb24tc2VsZWN0Om1vdmVcIixcblx0ZW5kOiBcImp1bmN0aW9uLXNlbGVjdDplbmRcIixcblx0Y2FuY2VsOiBcImp1bmN0aW9uLXNlbGVjdDpjYW5jZWxcIlxufTtcbnZhciBKVU5DVElPTl9EUkFHX0VWRU5UUyA9IHtcblx0c3RhcnQ6IFwianVuY3Rpb24tZHJhZzpzdGFydFwiLFxuXHRtb3ZlOiBcImp1bmN0aW9uLWRyYWc6bW92ZVwiLFxuXHRlbmQ6IFwianVuY3Rpb24tZHJhZzplbmRcIlxufTtcbnZhciBKVU5DVElPTl9SRVNJWkVfRVZFTlRTID0ge1xuXHRzdGFydDogXCJqdW5jdGlvbi1yZXNpemU6c3RhcnRcIixcblx0bW92ZTogXCJqdW5jdGlvbi1yZXNpemU6bW92ZVwiLFxuXHRlbmQ6IFwianVuY3Rpb24tcmVzaXplOmVuZFwiXG59O1xuXG4vLyBzcmMvbWl4aW4vanVuY3Rpb24vSnVuY3Rpb25NaXhpbnMudHNcbnZhciBtaXhpbkRpc3Bvc2Vyc1N5bWJvbCA9IFN5bWJvbC5mb3IoXCJkb20udHNAbWl4aW5EaXNwb3NlcnNcIik7XG52YXIgbWl4aW5EaXNwb3NlcnMgPSBnbG9iYWxUaGlzW21peGluRGlzcG9zZXJzU3ltYm9sXSA/Pz0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG52YXIgcHVzaERpc3Bvc2FibGUgPSAoaG9zdCwgbWl4aW5OYW1lLCBmbikgPT4ge1xuXHRjb25zdCBtYXAgPSBtaXhpbkRpc3Bvc2Vycy5nZXQoaG9zdCkgPz8gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0Y29uc3QgbGlzdCA9IG1hcC5nZXQobWl4aW5OYW1lKSA/PyBbXTtcblx0bGlzdC5wdXNoKGZuKTtcblx0bWFwLnNldChtaXhpbk5hbWUsIGxpc3QpO1xuXHRtaXhpbkRpc3Bvc2Vycy5zZXQoaG9zdCwgbWFwKTtcbn07XG52YXIgcnVuRGlzcG9zZXJzID0gKGhvc3QsIG1peGluTmFtZSkgPT4ge1xuXHRjb25zdCBtYXAgPSBtaXhpbkRpc3Bvc2Vycy5nZXQoaG9zdCk7XG5cdGNvbnN0IGxpc3QgPSBtYXA/LmdldChtaXhpbk5hbWUpO1xuXHRpZiAoIWxpc3QpIHJldHVybjtcblx0Zm9yIChjb25zdCBmbiBvZiBsaXN0KSB0cnkge1xuXHRcdGZuKCk7XG5cdH0gY2F0Y2gge31cblx0bWFwLmRlbGV0ZShtaXhpbk5hbWUpO1xuXHRpZiAobWFwLnNpemUgPT09IDApIG1peGluRGlzcG9zZXJzLmRlbGV0ZShob3N0KTtcbn07XG52YXIgcGFyc2VQeFZhciA9IChob3N0LCBuYW1lKSA9PiB7XG5cdGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMuZ2V0Q29tcHV0ZWRTdHlsZT8uKGhvc3QpPy5nZXRQcm9wZXJ0eVZhbHVlPy4obmFtZSk/LnRyaW0/LigpID8/IFwiXCI7XG5cdGNvbnN0IG4gPSBwYXJzZUZsb2F0KHJhdyk7XG5cdHJldHVybiBOdW1iZXIuaXNGaW5pdGUobikgPyBuIDogMDtcbn07XG52YXIgcXVlcnlIYW5kbGUgPSAoaG9zdCwgYXR0ciwgZmFsbGJhY2spID0+IHtcblx0Y29uc3Qgc2VsID0gaG9zdC5nZXRBdHRyaWJ1dGUoYXR0cik/LnRyaW0oKTtcblx0aWYgKCFzZWwpIHJldHVybiBmYWxsYmFjaztcblx0Y29uc3QgZm91bmQgPSBob3N0LnF1ZXJ5U2VsZWN0b3Ioc2VsKTtcblx0cmV0dXJuIGZvdW5kIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgPyBmb3VuZCA6IGZhbGxiYWNrO1xufTtcbnZhciBKdW5jdGlvblNlbGVjdE1peGluID0gY2xhc3MgZXh0ZW5kcyBET01NaXhpbiB7XG5cdGNvbnN0cnVjdG9yKCkge1xuXHRcdHN1cGVyKFwidWktanVuY3Rpb24tc2VsZWN0XCIpO1xuXHR9XG5cdGNvbm5lY3Qod0VsKSB7XG5cdFx0Y29uc3QgaG9zdCA9IHdFbD8uZGVyZWY/LigpO1xuXHRcdGlmICghaG9zdCkgcmV0dXJuIHRoaXM7XG5cdFx0Y29uc3Qgb3ZlcmxheSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG5cdFx0b3ZlcmxheS5jbGFzc05hbWUgPSBcInVpLWp1bmN0aW9uLXNlbGVjdC1vdmVybGF5XCI7XG5cdFx0b3ZlcmxheS5zZXRBdHRyaWJ1dGUoXCJkYXRhLWp1bmN0aW9uLW92ZXJsYXlcIiwgXCJcIik7XG5cdFx0b3ZlcmxheS5zdHlsZS5jc3NUZXh0ID0gXCJwb3NpdGlvbjphYnNvbHV0ZTtwb2ludGVyLWV2ZW50czpub25lO3otaW5kZXg6dmFyKC0tei1tYXgsIDk5OTkpO2JveC1zaXppbmc6Ym9yZGVyLWJveDtib3JkZXI6MXB4IGRhc2hlZCBjb2xvci1taXgoaW4gb2tsYWIsIHZhcigtLWNvbG9yLXByaW1hcnksICM1YTdmZmYpIDcwJSwgdHJhbnNwYXJlbnQpO2JhY2tncm91bmQ6Y29sb3ItbWl4KGluIG9rbGFiLCB2YXIoLS1jb2xvci1wcmltYXJ5LCAjNWE3ZmZmKSAxNCUsIHRyYW5zcGFyZW50KTtkaXNwbGF5Om5vbmU7aW5zZXQ6YXV0bzttaW4td2lkdGg6MDttaW4taGVpZ2h0OjA7XCI7XG5cdFx0Y29uc3QgZW5zdXJlUG9zaXRpb25lZCA9ICgpID0+IHtcblx0XHRcdGlmICgoZ2xvYmFsVGhpcy5nZXRDb21wdXRlZFN0eWxlPy4oaG9zdCkpPy5wb3NpdGlvbiA9PT0gXCJzdGF0aWNcIikgaG9zdC5zdHlsZS5wb3NpdGlvbiA9IFwicmVsYXRpdmVcIjtcblx0XHR9O1xuXHRcdGVuc3VyZVBvc2l0aW9uZWQoKTtcblx0XHRob3N0LmFwcGVuZENoaWxkKG92ZXJsYXkpO1xuXHRcdGxldCBhY3RpdmUgPSBmYWxzZTtcblx0XHRsZXQgYSA9IHtcblx0XHRcdHg6IDAsXG5cdFx0XHR5OiAwXG5cdFx0fTtcblx0XHRsZXQgYiA9IHtcblx0XHRcdHg6IDAsXG5cdFx0XHR5OiAwXG5cdFx0fTtcblx0XHRjb25zdCBsb2NhbFBvaW50ID0gKGV2KSA9PiB7XG5cdFx0XHRjb25zdCByID0gaG9zdC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcblx0XHRcdHJldHVybiB7XG5cdFx0XHRcdHg6IGV2LmNsaWVudFggLSByLmxlZnQsXG5cdFx0XHRcdHk6IGV2LmNsaWVudFkgLSByLnRvcFxuXHRcdFx0fTtcblx0XHR9O1xuXHRcdGNvbnN0IGFwcGx5T3ZlcmxheSA9ICgpID0+IHtcblx0XHRcdGNvbnN0IGJveCA9IGp1bmN0aW9uVG9Cb3goYSwgYik7XG5cdFx0XHRpZiAoYm94LndpZHRoIDwgMSAmJiBib3guaGVpZ2h0IDwgMSkge1xuXHRcdFx0XHRvdmVybGF5LnN0eWxlLmRpc3BsYXkgPSBcIm5vbmVcIjtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0fVxuXHRcdFx0b3ZlcmxheS5zdHlsZS5kaXNwbGF5ID0gXCJibG9ja1wiO1xuXHRcdFx0b3ZlcmxheS5zdHlsZS5sZWZ0ID0gYCR7Ym94LmxlZnR9cHhgO1xuXHRcdFx0b3ZlcmxheS5zdHlsZS50b3AgPSBgJHtib3gudG9wfXB4YDtcblx0XHRcdG92ZXJsYXkuc3R5bGUud2lkdGggPSBgJHtib3gud2lkdGh9cHhgO1xuXHRcdFx0b3ZlcmxheS5zdHlsZS5oZWlnaHQgPSBgJHtib3guaGVpZ2h0fXB4YDtcblx0XHR9O1xuXHRcdGNvbnN0IG9uRG93biA9IChldikgPT4ge1xuXHRcdFx0aWYgKGV2LmJ1dHRvbiAhPT0gMCkgcmV0dXJuO1xuXHRcdFx0aWYgKGV2LnRhcmdldD8uY2xvc2VzdD8uKFwiW2RhdGEtanVuY3Rpb24taWdub3JlLXNlbGVjdF0sIFtkYXRhLWp1bmN0aW9uLWRyYWctaGFuZGxlXSwgW2RhdGEtanVuY3Rpb24tcmVzaXplLWhhbmRsZV0sIGJ1dHRvbiwgYSwgaW5wdXQsIHRleHRhcmVhLCBzZWxlY3RcIikpIHJldHVybjtcblx0XHRcdGlmICghKGV2LnRhcmdldCA9PT0gaG9zdCB8fCBob3N0LmNvbnRhaW5zKGV2LnRhcmdldCkpKSByZXR1cm47XG5cdFx0XHRhY3RpdmUgPSB0cnVlO1xuXHRcdFx0YSA9IGxvY2FsUG9pbnQoZXYpO1xuXHRcdFx0YiA9IHsgLi4uYSB9O1xuXHRcdFx0aG9zdC5zZXRQb2ludGVyQ2FwdHVyZShldi5wb2ludGVySWQpO1xuXHRcdFx0aG9zdC5kaXNwYXRjaEV2ZW50KG5ldyBDdXN0b21FdmVudChKVU5DVElPTl9TRUxFQ1RfRVZFTlRTLnN0YXJ0LCB7XG5cdFx0XHRcdGJ1YmJsZXM6IHRydWUsXG5cdFx0XHRcdGRldGFpbDoge1xuXHRcdFx0XHRcdGE6IHsgLi4uYSB9LFxuXHRcdFx0XHRcdGI6IHsgLi4uYiB9LFxuXHRcdFx0XHRcdGhvc3Rcblx0XHRcdFx0fVxuXHRcdFx0fSkpO1xuXHRcdFx0YXBwbHlPdmVybGF5KCk7XG5cdFx0fTtcblx0XHRjb25zdCBvbk1vdmUgPSAoZXYpID0+IHtcblx0XHRcdGlmICghYWN0aXZlKSByZXR1cm47XG5cdFx0XHRiID0gbG9jYWxQb2ludChldik7XG5cdFx0XHRhcHBseU92ZXJsYXkoKTtcblx0XHRcdGNvbnN0IGJveCA9IGp1bmN0aW9uVG9Cb3goYSwgYik7XG5cdFx0XHRob3N0LmRpc3BhdGNoRXZlbnQobmV3IEN1c3RvbUV2ZW50KEpVTkNUSU9OX1NFTEVDVF9FVkVOVFMubW92ZSwge1xuXHRcdFx0XHRidWJibGVzOiB0cnVlLFxuXHRcdFx0XHRkZXRhaWw6IHtcblx0XHRcdFx0XHRhOiB7IC4uLmEgfSxcblx0XHRcdFx0XHRiOiB7IC4uLmIgfSxcblx0XHRcdFx0XHRib3gsXG5cdFx0XHRcdFx0aG9zdFxuXHRcdFx0XHR9XG5cdFx0XHR9KSk7XG5cdFx0fTtcblx0XHRjb25zdCBlbmQgPSAoZXYpID0+IHtcblx0XHRcdGlmICghYWN0aXZlKSByZXR1cm47XG5cdFx0XHRhY3RpdmUgPSBmYWxzZTtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdGhvc3QucmVsZWFzZVBvaW50ZXJDYXB0dXJlKGV2LnBvaW50ZXJJZCk7XG5cdFx0XHR9IGNhdGNoIHt9XG5cdFx0XHRjb25zdCBib3ggPSBqdW5jdGlvblRvQm94KGEsIGIpO1xuXHRcdFx0aG9zdC5kaXNwYXRjaEV2ZW50KG5ldyBDdXN0b21FdmVudChKVU5DVElPTl9TRUxFQ1RfRVZFTlRTLmVuZCwge1xuXHRcdFx0XHRidWJibGVzOiB0cnVlLFxuXHRcdFx0XHRkZXRhaWw6IHtcblx0XHRcdFx0XHRhOiB7IC4uLmEgfSxcblx0XHRcdFx0XHRiOiB7IC4uLmIgfSxcblx0XHRcdFx0XHRib3gsXG5cdFx0XHRcdFx0aG9zdFxuXHRcdFx0XHR9XG5cdFx0XHR9KSk7XG5cdFx0fTtcblx0XHRjb25zdCBvblVwID0gKGV2KSA9PiB7XG5cdFx0XHRpZiAoIWFjdGl2ZSkgcmV0dXJuO1xuXHRcdFx0ZW5kKGV2KTtcblx0XHR9O1xuXHRcdGNvbnN0IG9uQ2FuY2VsID0gKGV2KSA9PiB7XG5cdFx0XHRpZiAoIWFjdGl2ZSkgcmV0dXJuO1xuXHRcdFx0YWN0aXZlID0gZmFsc2U7XG5cdFx0XHRvdmVybGF5LnN0eWxlLmRpc3BsYXkgPSBcIm5vbmVcIjtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdGhvc3QucmVsZWFzZVBvaW50ZXJDYXB0dXJlKGV2LnBvaW50ZXJJZCk7XG5cdFx0XHR9IGNhdGNoIHt9XG5cdFx0XHRob3N0LmRpc3BhdGNoRXZlbnQobmV3IEN1c3RvbUV2ZW50KEpVTkNUSU9OX1NFTEVDVF9FVkVOVFMuY2FuY2VsLCB7XG5cdFx0XHRcdGJ1YmJsZXM6IHRydWUsXG5cdFx0XHRcdGRldGFpbDogeyBob3N0IH1cblx0XHRcdH0pKTtcblx0XHR9O1xuXHRcdHB1c2hEaXNwb3NhYmxlKGhvc3QsIFwidWktanVuY3Rpb24tc2VsZWN0XCIsICgpID0+IHtcblx0XHRcdG92ZXJsYXkucmVtb3ZlKCk7XG5cdFx0fSk7XG5cdFx0cHVzaERpc3Bvc2FibGUoaG9zdCwgXCJ1aS1qdW5jdGlvbi1zZWxlY3RcIiwgYWRkRXZlbnQoaG9zdCwgXCJwb2ludGVyZG93blwiLCBvbkRvd24pKTtcblx0XHRwdXNoRGlzcG9zYWJsZShob3N0LCBcInVpLWp1bmN0aW9uLXNlbGVjdFwiLCBhZGRFdmVudChob3N0LCBcInBvaW50ZXJtb3ZlXCIsIG9uTW92ZSkpO1xuXHRcdHB1c2hEaXNwb3NhYmxlKGhvc3QsIFwidWktanVuY3Rpb24tc2VsZWN0XCIsIGFkZEV2ZW50KGhvc3QsIFwicG9pbnRlcnVwXCIsIG9uVXApKTtcblx0XHRwdXNoRGlzcG9zYWJsZShob3N0LCBcInVpLWp1bmN0aW9uLXNlbGVjdFwiLCBhZGRFdmVudChob3N0LCBcInBvaW50ZXJjYW5jZWxcIiwgb25DYW5jZWwpKTtcblx0XHRyZXR1cm4gdGhpcztcblx0fVxuXHRkaXNjb25uZWN0KHdFbCkge1xuXHRcdGNvbnN0IGhvc3QgPSB3RWw/LmRlcmVmPy4oKTtcblx0XHRpZiAoaG9zdCkgcnVuRGlzcG9zZXJzKGhvc3QsIFwidWktanVuY3Rpb24tc2VsZWN0XCIpO1xuXHRcdHJldHVybiB0aGlzO1xuXHR9XG59O1xudmFyIEp1bmN0aW9uRHJhZ01peGluID0gY2xhc3MgZXh0ZW5kcyBET01NaXhpbiB7XG5cdGNvbnN0cnVjdG9yKCkge1xuXHRcdHN1cGVyKFwidWktanVuY3Rpb24tZHJhZ1wiKTtcblx0fVxuXHRjb25uZWN0KHdFbCkge1xuXHRcdGNvbnN0IGhvc3QgPSB3RWw/LmRlcmVmPy4oKTtcblx0XHRpZiAoIWhvc3QpIHJldHVybiB0aGlzO1xuXHRcdHNldFN0eWxlUHJvcGVydHkoaG9zdCwgXCItLWp4LWRyYWcteFwiLCBwYXJzZVB4VmFyKGhvc3QsIFwiLS1qeC1kcmFnLXhcIikpO1xuXHRcdHNldFN0eWxlUHJvcGVydHkoaG9zdCwgXCItLWp4LWRyYWcteVwiLCBwYXJzZVB4VmFyKGhvc3QsIFwiLS1qeC1kcmFnLXlcIikpO1xuXHRcdGNvbnN0IHByZXZpb3VzVHJhbnNmb3JtID0gaG9zdC5zdHlsZS50cmFuc2Zvcm07XG5cdFx0aWYgKCFob3N0LnN0eWxlLnRyYW5zZm9ybSB8fCBob3N0LnN0eWxlLnRyYW5zZm9ybSA9PT0gXCJub25lXCIpIGhvc3Quc3R5bGUudHJhbnNmb3JtID0gXCJ0cmFuc2xhdGUzZChjYWxjKHZhcigtLWp4LWRyYWcteCwgMCkgKiAxcHgpLCBjYWxjKHZhcigtLWp4LWRyYWcteSwgMCkgKiAxcHgpLCAwKVwiO1xuXHRcdGNvbnN0IGhhbmRsZSA9IHF1ZXJ5SGFuZGxlKGhvc3QsIFwiZGF0YS1qdW5jdGlvbi1kcmFnLWhhbmRsZVwiLCBob3N0KTtcblx0XHRsZXQgZHJhZ2dpbmcgPSBmYWxzZTtcblx0XHRsZXQgc3RhcnRYID0gMDtcblx0XHRsZXQgc3RhcnRZID0gMDtcblx0XHRsZXQgYmFzZVggPSAwO1xuXHRcdGxldCBiYXNlWSA9IDA7XG5cdFx0Y29uc3Qgb25Eb3duID0gKGV2KSA9PiB7XG5cdFx0XHRpZiAoZXYuYnV0dG9uICE9PSAwKSByZXR1cm47XG5cdFx0XHRpZiAoZXYudGFyZ2V0ICE9PSBoYW5kbGUgJiYgIWhhbmRsZS5jb250YWlucyhldi50YXJnZXQpKSByZXR1cm47XG5cdFx0XHRkcmFnZ2luZyA9IHRydWU7XG5cdFx0XHRzdGFydFggPSBldi5jbGllbnRYO1xuXHRcdFx0c3RhcnRZID0gZXYuY2xpZW50WTtcblx0XHRcdGJhc2VYID0gcGFyc2VQeFZhcihob3N0LCBcIi0tangtZHJhZy14XCIpO1xuXHRcdFx0YmFzZVkgPSBwYXJzZVB4VmFyKGhvc3QsIFwiLS1qeC1kcmFnLXlcIik7XG5cdFx0XHRoYW5kbGUuc2V0UG9pbnRlckNhcHR1cmUoZXYucG9pbnRlcklkKTtcblx0XHRcdGhvc3QuZGlzcGF0Y2hFdmVudChuZXcgQ3VzdG9tRXZlbnQoSlVOQ1RJT05fRFJBR19FVkVOVFMuc3RhcnQsIHtcblx0XHRcdFx0YnViYmxlczogdHJ1ZSxcblx0XHRcdFx0ZGV0YWlsOiB7XG5cdFx0XHRcdFx0aG9zdCxcblx0XHRcdFx0XHRjbGllbnRYOiBldi5jbGllbnRYLFxuXHRcdFx0XHRcdGNsaWVudFk6IGV2LmNsaWVudFksXG5cdFx0XHRcdFx0YmFzZVgsXG5cdFx0XHRcdFx0YmFzZVlcblx0XHRcdFx0fVxuXHRcdFx0fSkpO1xuXHRcdH07XG5cdFx0Y29uc3Qgb25Nb3ZlID0gKGV2KSA9PiB7XG5cdFx0XHRpZiAoIWRyYWdnaW5nKSByZXR1cm47XG5cdFx0XHRjb25zdCBkeCA9IGV2LmNsaWVudFggLSBzdGFydFg7XG5cdFx0XHRjb25zdCBkeSA9IGV2LmNsaWVudFkgLSBzdGFydFk7XG5cdFx0XHRjb25zdCBueCA9IGJhc2VYICsgZHg7XG5cdFx0XHRjb25zdCBueSA9IGJhc2VZICsgZHk7XG5cdFx0XHRzZXRTdHlsZVByb3BlcnR5KGhvc3QsIFwiLS1qeC1kcmFnLXhcIiwgbngpO1xuXHRcdFx0c2V0U3R5bGVQcm9wZXJ0eShob3N0LCBcIi0tangtZHJhZy15XCIsIG55KTtcblx0XHRcdGhvc3QuZGlzcGF0Y2hFdmVudChuZXcgQ3VzdG9tRXZlbnQoSlVOQ1RJT05fRFJBR19FVkVOVFMubW92ZSwge1xuXHRcdFx0XHRidWJibGVzOiB0cnVlLFxuXHRcdFx0XHRkZXRhaWw6IHtcblx0XHRcdFx0XHRob3N0LFxuXHRcdFx0XHRcdGR4LFxuXHRcdFx0XHRcdGR5LFxuXHRcdFx0XHRcdHg6IG54LFxuXHRcdFx0XHRcdHk6IG55XG5cdFx0XHRcdH1cblx0XHRcdH0pKTtcblx0XHR9O1xuXHRcdGNvbnN0IG9uVXAgPSAoZXYpID0+IHtcblx0XHRcdGlmICghZHJhZ2dpbmcpIHJldHVybjtcblx0XHRcdGRyYWdnaW5nID0gZmFsc2U7XG5cdFx0XHR0cnkge1xuXHRcdFx0XHRoYW5kbGUucmVsZWFzZVBvaW50ZXJDYXB0dXJlKGV2LnBvaW50ZXJJZCk7XG5cdFx0XHR9IGNhdGNoIHt9XG5cdFx0XHRob3N0LmRpc3BhdGNoRXZlbnQobmV3IEN1c3RvbUV2ZW50KEpVTkNUSU9OX0RSQUdfRVZFTlRTLmVuZCwge1xuXHRcdFx0XHRidWJibGVzOiB0cnVlLFxuXHRcdFx0XHRkZXRhaWw6IHtcblx0XHRcdFx0XHRob3N0LFxuXHRcdFx0XHRcdHg6IHBhcnNlUHhWYXIoaG9zdCwgXCItLWp4LWRyYWcteFwiKSxcblx0XHRcdFx0XHR5OiBwYXJzZVB4VmFyKGhvc3QsIFwiLS1qeC1kcmFnLXlcIilcblx0XHRcdFx0fVxuXHRcdFx0fSkpO1xuXHRcdH07XG5cdFx0cHVzaERpc3Bvc2FibGUoaG9zdCwgXCJ1aS1qdW5jdGlvbi1kcmFnXCIsICgpID0+IHtcblx0XHRcdGhvc3Quc3R5bGUudHJhbnNmb3JtID0gcHJldmlvdXNUcmFuc2Zvcm07XG5cdFx0fSk7XG5cdFx0cHVzaERpc3Bvc2FibGUoaG9zdCwgXCJ1aS1qdW5jdGlvbi1kcmFnXCIsIGFkZEV2ZW50KGhhbmRsZSwgXCJwb2ludGVyZG93blwiLCBvbkRvd24pKTtcblx0XHRwdXNoRGlzcG9zYWJsZShob3N0LCBcInVpLWp1bmN0aW9uLWRyYWdcIiwgYWRkRXZlbnQoaGFuZGxlLCBcInBvaW50ZXJtb3ZlXCIsIG9uTW92ZSkpO1xuXHRcdHB1c2hEaXNwb3NhYmxlKGhvc3QsIFwidWktanVuY3Rpb24tZHJhZ1wiLCBhZGRFdmVudChoYW5kbGUsIFwicG9pbnRlcnVwXCIsIG9uVXApKTtcblx0XHRwdXNoRGlzcG9zYWJsZShob3N0LCBcInVpLWp1bmN0aW9uLWRyYWdcIiwgYWRkRXZlbnQoaGFuZGxlLCBcInBvaW50ZXJjYW5jZWxcIiwgb25VcCkpO1xuXHRcdHJldHVybiB0aGlzO1xuXHR9XG5cdGRpc2Nvbm5lY3Qod0VsKSB7XG5cdFx0Y29uc3QgaG9zdCA9IHdFbD8uZGVyZWY/LigpO1xuXHRcdGlmIChob3N0KSBydW5EaXNwb3NlcnMoaG9zdCwgXCJ1aS1qdW5jdGlvbi1kcmFnXCIpO1xuXHRcdHJldHVybiB0aGlzO1xuXHR9XG59O1xudmFyIEp1bmN0aW9uUmVzaXplTWl4aW4gPSBjbGFzcyBleHRlbmRzIERPTU1peGluIHtcblx0Y29uc3RydWN0b3IoKSB7XG5cdFx0c3VwZXIoXCJ1aS1qdW5jdGlvbi1yZXNpemVcIik7XG5cdH1cblx0Y29ubmVjdCh3RWwpIHtcblx0XHRjb25zdCBob3N0ID0gd0VsPy5kZXJlZj8uKCk7XG5cdFx0aWYgKCFob3N0KSByZXR1cm4gdGhpcztcblx0XHRjb25zdCBoYW5kbGUgPSBxdWVyeUhhbmRsZShob3N0LCBcImRhdGEtanVuY3Rpb24tcmVzaXplLWhhbmRsZVwiLCBob3N0KTtcblx0XHRsZXQgcmVzaXppbmcgPSBmYWxzZTtcblx0XHRsZXQgc3ggPSAwO1xuXHRcdGxldCBzeSA9IDA7XG5cdFx0bGV0IHN3ID0gMDtcblx0XHRsZXQgc2ggPSAwO1xuXHRcdGNvbnN0IG1pblcgPSBNYXRoLm1heCgxMjAsIHBhcnNlRmxvYXQoaG9zdC5nZXRBdHRyaWJ1dGUoXCJkYXRhLWp1bmN0aW9uLXJlc2l6ZS1taW4td1wiKSB8fCBcIlwiKSB8fCAxMjApO1xuXHRcdGNvbnN0IG1pbkggPSBNYXRoLm1heCg4MCwgcGFyc2VGbG9hdChob3N0LmdldEF0dHJpYnV0ZShcImRhdGEtanVuY3Rpb24tcmVzaXplLW1pbi1oXCIpIHx8IFwiXCIpIHx8IDgwKTtcblx0XHRjb25zdCBvbkRvd24gPSAoZXYpID0+IHtcblx0XHRcdGlmIChldi5idXR0b24gIT09IDApIHJldHVybjtcblx0XHRcdGlmIChldi50YXJnZXQgIT09IGhhbmRsZSAmJiAhaGFuZGxlLmNvbnRhaW5zKGV2LnRhcmdldCkpIHJldHVybjtcblx0XHRcdHJlc2l6aW5nID0gdHJ1ZTtcblx0XHRcdHN4ID0gZXYuY2xpZW50WDtcblx0XHRcdHN5ID0gZXYuY2xpZW50WTtcblx0XHRcdHN3ID0gaG9zdC5vZmZzZXRXaWR0aDtcblx0XHRcdHNoID0gaG9zdC5vZmZzZXRIZWlnaHQ7XG5cdFx0XHRoYW5kbGUuc2V0UG9pbnRlckNhcHR1cmUoZXYucG9pbnRlcklkKTtcblx0XHRcdGhvc3QuZGlzcGF0Y2hFdmVudChuZXcgQ3VzdG9tRXZlbnQoSlVOQ1RJT05fUkVTSVpFX0VWRU5UUy5zdGFydCwge1xuXHRcdFx0XHRidWJibGVzOiB0cnVlLFxuXHRcdFx0XHRkZXRhaWw6IHtcblx0XHRcdFx0XHRob3N0LFxuXHRcdFx0XHRcdHdpZHRoOiBzdyxcblx0XHRcdFx0XHRoZWlnaHQ6IHNoXG5cdFx0XHRcdH1cblx0XHRcdH0pKTtcblx0XHR9O1xuXHRcdGNvbnN0IG9uTW92ZSA9IChldikgPT4ge1xuXHRcdFx0aWYgKCFyZXNpemluZykgcmV0dXJuO1xuXHRcdFx0Y29uc3QgbncgPSBNYXRoLm1heChtaW5XLCBzdyArIChldi5jbGllbnRYIC0gc3gpKTtcblx0XHRcdGNvbnN0IG5oID0gTWF0aC5tYXgobWluSCwgc2ggKyAoZXYuY2xpZW50WSAtIHN5KSk7XG5cdFx0XHRob3N0LnN0eWxlLndpZHRoID0gYCR7bnd9cHhgO1xuXHRcdFx0aG9zdC5zdHlsZS5oZWlnaHQgPSBgJHtuaH1weGA7XG5cdFx0XHRob3N0LmRpc3BhdGNoRXZlbnQobmV3IEN1c3RvbUV2ZW50KEpVTkNUSU9OX1JFU0laRV9FVkVOVFMubW92ZSwge1xuXHRcdFx0XHRidWJibGVzOiB0cnVlLFxuXHRcdFx0XHRkZXRhaWw6IHtcblx0XHRcdFx0XHRob3N0LFxuXHRcdFx0XHRcdHdpZHRoOiBudyxcblx0XHRcdFx0XHRoZWlnaHQ6IG5oXG5cdFx0XHRcdH1cblx0XHRcdH0pKTtcblx0XHR9O1xuXHRcdGNvbnN0IG9uVXAgPSAoZXYpID0+IHtcblx0XHRcdGlmICghcmVzaXppbmcpIHJldHVybjtcblx0XHRcdHJlc2l6aW5nID0gZmFsc2U7XG5cdFx0XHR0cnkge1xuXHRcdFx0XHRoYW5kbGUucmVsZWFzZVBvaW50ZXJDYXB0dXJlKGV2LnBvaW50ZXJJZCk7XG5cdFx0XHR9IGNhdGNoIHt9XG5cdFx0XHRob3N0LmRpc3BhdGNoRXZlbnQobmV3IEN1c3RvbUV2ZW50KEpVTkNUSU9OX1JFU0laRV9FVkVOVFMuZW5kLCB7XG5cdFx0XHRcdGJ1YmJsZXM6IHRydWUsXG5cdFx0XHRcdGRldGFpbDoge1xuXHRcdFx0XHRcdGhvc3QsXG5cdFx0XHRcdFx0d2lkdGg6IGhvc3Qub2Zmc2V0V2lkdGgsXG5cdFx0XHRcdFx0aGVpZ2h0OiBob3N0Lm9mZnNldEhlaWdodFxuXHRcdFx0XHR9XG5cdFx0XHR9KSk7XG5cdFx0fTtcblx0XHRwdXNoRGlzcG9zYWJsZShob3N0LCBcInVpLWp1bmN0aW9uLXJlc2l6ZVwiLCBhZGRFdmVudChoYW5kbGUsIFwicG9pbnRlcmRvd25cIiwgb25Eb3duKSk7XG5cdFx0cHVzaERpc3Bvc2FibGUoaG9zdCwgXCJ1aS1qdW5jdGlvbi1yZXNpemVcIiwgYWRkRXZlbnQoaGFuZGxlLCBcInBvaW50ZXJtb3ZlXCIsIG9uTW92ZSkpO1xuXHRcdHB1c2hEaXNwb3NhYmxlKGhvc3QsIFwidWktanVuY3Rpb24tcmVzaXplXCIsIGFkZEV2ZW50KGhhbmRsZSwgXCJwb2ludGVydXBcIiwgb25VcCkpO1xuXHRcdHB1c2hEaXNwb3NhYmxlKGhvc3QsIFwidWktanVuY3Rpb24tcmVzaXplXCIsIGFkZEV2ZW50KGhhbmRsZSwgXCJwb2ludGVyY2FuY2VsXCIsIG9uVXApKTtcblx0XHRyZXR1cm4gdGhpcztcblx0fVxuXHRkaXNjb25uZWN0KHdFbCkge1xuXHRcdGNvbnN0IGhvc3QgPSB3RWw/LmRlcmVmPy4oKTtcblx0XHRpZiAoaG9zdCkgcnVuRGlzcG9zZXJzKGhvc3QsIFwidWktanVuY3Rpb24tcmVzaXplXCIpO1xuXHRcdHJldHVybiB0aGlzO1xuXHR9XG59O1xubmV3IEp1bmN0aW9uU2VsZWN0TWl4aW4oKTtcbm5ldyBKdW5jdGlvbkRyYWdNaXhpbigpO1xubmV3IEp1bmN0aW9uUmVzaXplTWl4aW4oKTtcblxuZXhwb3J0IHsgRE9NTWl4aW4sIEp1bmN0aW9uRHJhZ01peGluLCBKdW5jdGlvblJlc2l6ZU1peGluLCBKdW5jdGlvblNlbGVjdE1peGluLCBNQVRDSCwgTU9DLCBNT0NFbGVtZW50LCBSQUZCZWhhdmlvciwgUkVHRVgsIFJPT1QsIFdhdnlTaGFwZWRDaXJjbGUsIF9fZXhwb3J0UHJvcGVydGllcywgX19yZWdpc3RlcmVkQ3NzUHJvcGVydGllcywgYWRkRXZlbnQsIGFkZEV2ZW50cywgYWRkRXZlbnRzTGlzdCwgYWRkUm9vdCwgYW5pbWF0ZUhpZGUsIGFuaW1hdGVTaG93LCBhcHBseSwgYXZhaWxTaXplLCBiYmgsIGJidywgYmluZEJlaGF2aW9yLCBiaW5kTWl4aW5zLCBiaW5kU3RvcmUsIGJvcmRlckJveEhlaWdodCwgYm9yZGVyQm94V2lkdGgsIGJvdW5kQmVoYXZpb3JzLCBib3VuZE1peGluU2V0LCBjYmgsIGNidywgY2hhbmdlWm9vbSwgY2xhc3NlcywgY29tcHV0ZUNhcmV0UG9zaXRpb24sIGNvbXB1dGVDYXJldFBvc2l0aW9uRnJvbUNsaWVudCwgY29udGFpbnNPclNlbGYsIGNvbnRlbnRCb3hIZWlnaHQsIGNvbnRlbnRCb3hXaWR0aCwgY3JlYXRlQ3VzdG9tQXR0cmlidXRlLCBjcmVhdGVDdXN0b21BdHRyaWJ1dGVSZWdpc3RyeSwgY3JlYXRlRWxlbWVudFZhbmlsbGEsIGNyZWF0ZUZpeGVkT3ZlcmxheVZpZXdwb3J0LCBjdXN0b21BdHRyaWJ1dGVUb01peGluLCBkZWxldGVTdHlsZVByb3BlcnR5LCBkZXRlY3RNb2JpbGUsIGRvQm9yZGVyT2JzZXJ2ZSwgZG9Db250ZW50T2JzZXJ2ZSwgZW5zdXJlVmlld3BvcnRJbnRlcmFjdGl2ZVdpZGdldE92ZXJsYXksIGVuc3VyZVZpZXdwb3J0VHJhY2tpbmcsIGVuc3VyZVZpcnR1YWxLZXlib2FyZE92ZXJsYXksIGZpeE9yaWVudFRvU2NyZWVuLCBmaXhlZENsaWVudFpvb20sIGZsdXNoTWl4aW5zLCBnZXRBdmFpbFNpemUsIGdldEJvdW5kaW5nT3JpZW50UmVjdCwgZ2V0Q29ycmVjdE9yaWVudGF0aW9uLCBnZXRDdXN0b21BdHRyaWJ1dGVCYXNlLCBnZXRDdXN0b21BdHRyaWJ1dGVzLCBnZXRFbGVtZW50UmVsYXRlZCwgZ2V0RXZlbnRUYXJnZXQsIGdldE9mZnNldFBhcmVudCwgZ2V0T2Zmc2V0UGFyZW50Q2hhaW4sIGdldFN0b3Jlc09mRWxlbWVudCwgZ2V0Wm9vbSwgaGFuZGxlQXR0cmlidXRlLCBoYW5kbGVEYXRhc2V0LCBoYW5kbGVIaWRkZW4sIGhhbmRsZVByb3BlcnR5LCBoYW5kbGVTdHlsZUNoYW5nZSwgaGFzUGFyZW50LCBodG1sLCBpbmNsdWRlU2VsZiwgaW5kZXhPZiwgaW5pdFRleHRTdHlsZSwgaXNFbGVtZW50LCBpc0luRm9jdXMsIGlzTW9iaWxlLCBpc05lYXJseUlkZW50aXR5LCBpc1BvbHlmaWxsZWQsIGlzU3VwcG9ydGVkLCBpc1ZhbGlkQ3VzdG9tQXR0cmlidXRlTmFtZSwgaXNWYWxpZFBhcmVudCwgbWFrZVJBRkN5Y2xlLCBtZWFzdXJlSW5wdXRJbkZvY3VzLCBtZWFzdXJlVGV4dCwgbWVyZ2VNaXhpbnMsIG1peGluRGlzcG9zZXJzLCBtaXhpbkVsZW1lbnRzLCBtaXhpbk5hbWVzcGFjZSwgbWl4aW5SZWdpc3RyeSwgbWl4aW5Ub0N1c3RvbUF0dHJpYnV0ZSwgbmFtZVJlZ2lzdHJ5RiwgbmFtZWRTdG9yZU1hcHMsIG9ic2VydmVBdHRyaWJ1dGUsIG9ic2VydmVBdHRyaWJ1dGVCeVNlbGVjdG9yLCBvYnNlcnZlQm9yZGVyQm94LCBvYnNlcnZlQnlTZWxlY3Rvciwgb2JzZXJ2ZUNvbnRlbnRCb3gsIG9uQm9yZGVyT2JzZXJ2ZSwgb25Db250ZW50T2JzZXJ2ZSwgb3JpZW50T2YsIG9yaWVudGF0aW9uTnVtYmVyTWFwLCBwYXNzaXZlT3B0cywgcmVhZEZpeGVkT3ZlcmxheVZpZXdwb3J0LCByZWFkTGF1bmNoZXJMYXlvdXRGcm9tRWxlbWVudCwgcmVhZFZpcnR1YWxLZXlib2FyZEhlaWdodFB4LCByZWZsZWN0QmVoYXZpb3JzLCByZWZsZWN0TWl4aW5zLCByZWZsZWN0U3RvcmVzLCByZWdpc3RlckNyb3NzTWl4aW4sIHJlZ2lzdGVyTWl4aW4sIHJlbW92ZUV2ZW50LCByZW1vdmVFdmVudHMsIHJlbW92ZVJvb3QsIHJlc29sdmVHcmlkQ2VsbEZyb21DbGllbnRQb2ludCwgcm9vdHMsIHNldEF0dHJpYnV0ZXMsIHNldEF0dHJpYnV0ZXNJZk51bGwsIHNldENoZWNrZWQsIHNldElkbGVJbnRlcnZhbCwgc2V0dGxlTWl4aW5zLCB0aHJvdHRsZU1hcCwgdW5iaW5kTWl4aW5zLCB1bmZpeGVkQ2xpZW50Wm9vbSwgdW5yZWdpc3Rlck1peGluLCB1cGRhdGVBbGxNaXhpbnMsIHVwZGF0ZU1peGluQXR0cmlidXRlcywgdXBkYXRlTWl4aW5BdHRyaWJ1dGVzQWxsLCB1cGRhdGVNaXhpbkF0dHJpYnV0ZXNBbGxJblJvb3RzLCB1cGRhdGVWUCwgdXJsLCB3aGVuQW55U2NyZWVuQ2hhbmdlcywgem9vbU9mLCB6b29tVmFsdWVzIH07Il0sCiAgIm1hcHBpbmdzIjogIkFBQUEsU0FBUyxpQkFBQUEsSUFBZSxnQkFBQUMsSUFBYyxnQkFBQUMsSUFBYyxZQUFBQyxJQUFVLHFCQUFBQyxJQUFtQixTQUFBQyxJQUFPLGVBQUFDLElBQWEsZ0JBQUFDLElBQWMsdUJBQUFDLElBQXFCLHNCQUFBQyxJQUFvQiwrQkFBQUMsVUFBbUM7QUFDL0wsU0FBUyxVQUFBQyxJQUFRLGFBQUFDLElBQVcsYUFBQUMsSUFBVyxhQUFBQyxJQUFXLG9CQUFBQyxJQUFrQixvQkFBQUMsVUFBd0I7QUFFNUYsY0FBYztBQUdkLElBQUlDLEtBQWtDLHVCQUFPLElBQUksa0NBQWtDLEdBQy9FQyxLQUE0QixXQUFXRCxFQUErQixNQUFzQixvQkFBSSxJQUFJO0FBQ3hHO0FBQUEsRUFDQztBQUFBLElBQ0MsTUFBTTtBQUFBLElBQ04sUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsY0FBYztBQUFBLEVBQ2Y7QUFBQSxFQUNBO0FBQUEsSUFDQyxNQUFNO0FBQUEsSUFDTixRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsRUFDZjtBQUFBLEVBQ0E7QUFBQSxJQUNDLE1BQU07QUFBQSxJQUNOLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNmO0FBQUEsRUFDQTtBQUFBLElBQ0MsTUFBTTtBQUFBLElBQ04sUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsY0FBYztBQUFBLEVBQ2Y7QUFBQSxFQUNBO0FBQUEsSUFDQyxNQUFNO0FBQUEsSUFDTixRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsRUFDZjtBQUFBLEVBQ0E7QUFBQSxJQUNDLE1BQU07QUFBQSxJQUNOLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNmO0FBQUEsRUFDQTtBQUFBLElBQ0MsTUFBTTtBQUFBLElBQ04sUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsY0FBYztBQUFBLEVBQ2Y7QUFBQSxFQUNBO0FBQUEsSUFDQyxNQUFNO0FBQUEsSUFDTixRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsRUFDZjtBQUFBLEVBQ0E7QUFBQSxJQUNDLE1BQU07QUFBQSxJQUNOLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNmO0FBQUEsRUFDQTtBQUFBLElBQ0MsTUFBTTtBQUFBLElBQ04sUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsY0FBYztBQUFBLEVBQ2Y7QUFBQSxFQUNBO0FBQUEsSUFDQyxNQUFNO0FBQUEsSUFDTixRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsRUFDZjtBQUFBLEVBQ0E7QUFBQSxJQUNDLE1BQU07QUFBQSxJQUNOLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNmO0FBQUEsRUFDQTtBQUFBLElBQ0MsTUFBTTtBQUFBLElBQ04sUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsY0FBYztBQUFBLEVBQ2Y7QUFBQSxFQUNBO0FBQUEsSUFDQyxNQUFNO0FBQUEsSUFDTixRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsRUFDZjtBQUFBLEVBQ0E7QUFBQSxJQUNDLE1BQU07QUFBQSxJQUNOLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNmO0FBQUEsRUFDQTtBQUFBLElBQ0MsTUFBTTtBQUFBLElBQ04sUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsY0FBYztBQUFBLEVBQ2Y7QUFBQSxFQUNBO0FBQUEsSUFDQyxNQUFNO0FBQUEsSUFDTixRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsRUFDZjtBQUFBLEVBQ0E7QUFBQSxJQUNDLE1BQU07QUFBQSxJQUNOLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNmO0FBQUEsRUFDQTtBQUFBLElBQ0MsTUFBTTtBQUFBLElBQ04sUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsY0FBYztBQUFBLEVBQ2Y7QUFBQSxFQUNBO0FBQUEsSUFDQyxNQUFNO0FBQUEsSUFDTixRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsRUFDZjtBQUFBLEVBQ0E7QUFBQSxJQUNDLE1BQU07QUFBQSxJQUNOLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNmO0FBQUEsRUFDQTtBQUFBLElBQ0MsTUFBTTtBQUFBLElBQ04sUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsY0FBYztBQUFBLEVBQ2Y7QUFBQSxFQUNBO0FBQUEsSUFDQyxNQUFNO0FBQUEsSUFDTixRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsRUFDZjtBQUFBLEVBQ0E7QUFBQSxJQUNDLE1BQU07QUFBQSxJQUNOLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNmO0FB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SDtBQUNBLFdBQUErZixFQUFlL2YsR0FBTSxzQkFBc0J4QixFQUFTMGlCLEdBQVEsZUFBZVAsQ0FBTSxDQUFDLEdBQ2xGWixFQUFlL2YsR0FBTSxzQkFBc0J4QixFQUFTMGlCLEdBQVEsZUFBZU4sQ0FBTSxDQUFDLEdBQ2xGYixFQUFlL2YsR0FBTSxzQkFBc0J4QixFQUFTMGlCLEdBQVEsYUFBYUosQ0FBSSxDQUFDLEdBQzlFZixFQUFlL2YsR0FBTSxzQkFBc0J4QixFQUFTMGlCLEdBQVEsaUJBQWlCSixDQUFJLENBQUMsR0FDM0U7QUFBQSxFQUNSO0FBQUEsRUFDQSxXQUFXUCxHQUFLO0FBQ2YsVUFBTXZnQixJQUFPdWdCLEdBQUssUUFBUTtBQUMxQixXQUFJdmdCLEtBQU1pZ0IsR0FBYWpnQixHQUFNLG9CQUFvQixHQUMxQztBQUFBLEVBQ1I7QUFDRDtBQUNBLElBQUlzZ0IsR0FBb0I7QUFDeEIsSUFBSVUsR0FBa0I7QUFDdEIsSUFBSVksR0FBb0I7IiwKICAibmFtZXMiOiBbIiRhdm9pZFRyaWdnZXIiLCAiY2FtZWxUb0tlYmFiIiwgImN2dF9jc190b19vcyIsICJoYXNWYWx1ZSIsICJpc0FycmF5T3JJdGVyYWJsZSIsICJpc1ZhbCIsICJpc1ZhbHVlVW5pdCIsICJrZWJhYlRvQ2FtZWwiLCAibm9ybWFsaXplR3JpZExheW91dCIsICJub3JtYWxpemVQcmltaXRpdmUiLCAicmVzb2x2ZUxvY2FsUG9pbnRUb0dyaWRDZWxsIiwgImFwcGVhciIsICJkZWNvckhpZGUiLCAiZGVjb3JTaG93IiwgImRpc2FwcGVhciIsICJvYnNlcnZlU3R5bGVUcmVlIiwgInNldFN0eWxlUHJvcGVydHkiLCAiX19yZWdpc3RlcmVkQ3NzUHJvcGVydGllc1N5bWJvbCIsICJfX3JlZ2lzdGVyZWRDc3NQcm9wZXJ0aWVzIiwgIm9wdGlvbnMiLCAibmFtZSIsICJlIiwgIl9fZXhwb3J0UHJvcGVydGllcyIsICJpc01vYmlsZSIsICJjaGVjayIsICJhIiwgImRldGVjdE1vYmlsZSIsICJjcmVhdGVJZGxlRGVhZGxpbmVGYWxsYmFjayIsICJydW5XaGVuSWRsZSQxIiwgImNiIiwgInRpbWVvdXQiLCAiZ2V0T2Zmc2V0UGFyZW50IiwgImVsZW1lbnQiLCAiZ2V0T2Zmc2V0UGFyZW50Q2hhaW4iLCAicGFyZW50cyIsICJjdXJyZW50IiwgInBhcmVudCIsICJpc05lYXJseUlkZW50aXR5IiwgIm1hdHJpeCIsICJlcHNpbG9uIiwgIm1ha2VSQUZDeWNsZSIsICJjb250cm9sIiwgInJBRiIsICJyZXMiLCAiUkFGQmVoYXZpb3IiLCAic2hlZCIsICJST09UIiwgInNldEF0dHJpYnV0ZXNJZk51bGwiLCAiYXR0cnMiLCAidmFsdWUiLCAib2xkIiwgInNldEF0dHJpYnV0ZXMiLCAidGhyb3R0bGVNYXAiLCAic2V0SWRsZUludGVydmFsIiwgImFyZ3MiLCAic3RhdHVzIiwgInIiLCAiYm9yZGVyQm94V2lkdGgiLCAiYm9yZGVyQm94SGVpZ2h0IiwgImNvbnRlbnRCb3hXaWR0aCIsICJjb250ZW50Qm94SGVpZ2h0IiwgIm9uQm9yZGVyT2JzZXJ2ZSIsICJvbkNvbnRlbnRPYnNlcnZlIiwgImRvQ29udGVudE9ic2VydmUiLCAib2JzZXJ2ZXIiLCAiZW50cmllcyIsICJlbnRyeSIsICJjb250ZW50Qm94U2l6ZSIsICJkb0JvcmRlck9ic2VydmUiLCAiYm9yZGVyQm94U2l6ZSIsICJ1cmwiLCAidHlwZSIsICJzb3VyY2UiLCAiaHRtbCIsICJwYXJzZWQiLCAic2V0Q2hlY2tlZCIsICJpbnB1dCIsICJldiIsICJpc1ZhbGlkUGFyZW50IiwgImluZGV4T2YiLCAibm9kZSIsICJNQVRDSCIsICJSRUdFWCIsICJjcmVhdGVFbGVtZW50VmFuaWxsYSIsICJzZWxlY3RvciIsICJjcmVhdGUiLCAibWF0Y2giLCAiY2xhc3NOYW1lIiwgImlzRWxlbWVudCIsICJlbCIsICJpbmNsdWRlU2VsZiIsICJ0YXJnZXQiLCAic2VsIiwgImhhc1BhcmVudCIsICJwYXNzaXZlT3B0cyIsICJhZGRFdmVudCIsICJvcHRzIiwgIndyIiwgInJlbW92ZUV2ZW50IiwgImFkZEV2ZW50cyIsICJyb290IiwgImhhbmRsZXJzIiwgImFkZEV2ZW50c0xpc3QiLCAiZXZlbnRzIiwgImxpc3QiLCAiY2JzIiwgInJlbW92ZUV2ZW50cyIsICJnZXRFdmVudFRhcmdldCIsICJwYXRoIiwgImNvbnRhaW5zT3JTZWxmIiwgImIiLCAiYUVsIiwgImJFbCIsICJhSW5kZXgiLCAiYkluZGV4IiwgIk1PQ0VsZW1lbnQiLCAic2VsZiIsICJob3N0TWF0Y2hlZCIsICJjbG9zZXN0IiwgImhvc3QiLCAiTU9DIiwgImlzSW5Gb2N1cyIsICJzZWxlY3Rvck9yRWxlbWVudCIsICJkaXIiLCAiYWN0aXZlIiwgImlzRm9jdXNlZCIsICJpc0hvdmVyZWQiLCAiYWx0Q25kIiwgImdldFpvb20iLCAiem9vbVZhbHVlc1N5bWJvbCIsICJ6b29tVmFsdWVzIiwgInpvb21PZiIsICJjb250YWluZXIiLCAiY2hhbmdlWm9vbSIsICJzY2FsZSIsICJmaXhlZENsaWVudFpvb20iLCAidW5maXhlZENsaWVudFpvb20iLCAib3JpZW50T2YiLCAicmF3IiwgIm4iLCAiZ2V0Qm91bmRpbmdPcmllbnRSZWN0IiwgIm9yaWVudCIsICJ6b29tIiwgImJveCIsICJuYngiLCAib3JfaSIsICJ2diIsICJzaXplIiwgImxlZnRfIiwgInRvcF8iLCAicmlnaHRfIiwgImJvdHRvbV8iLCAibGVmdCIsICJyaWdodCIsICJ0b3AiLCAiYm90dG9tIiwgIndpZHRoIiwgImhlaWdodCIsICJiYnciLCAiYmJoIiwgImNidyIsICJjYmgiLCAicnVuV2hlbklkbGUiLCAiS0VZQk9BUkRfT1ZFUkxBWV9QWCIsICJjYXBhY2l0b3JLZXlib2FyZEhlaWdodCIsICJjYXBhY2l0b3JLZXlib2FyZEJvdW5kIiwgIndpbmRvd0tleWJvYXJkQm91bmQiLCAidmlld3BvcnRUcmFja2luZ1N0YXJ0ZWQiLCAibmF0aXZlRGlzcGxheSIsICJuYXRpdmVEaXNwbGF5Qm91bmQiLCAibmF0aXZlRGlzcGxheVJlZnJlc2hRdWV1ZWQiLCAiaXNOYXRpdmVDYXBhY2l0b3JIb3N0IiwgImNhcCIsICJyZWFkQ3dzQnJpZGdlIiwgInBhcnNlTmF0aXZlRGlzcGxheSIsICJpbmZvIiwgIndpbmRvd1ciLCAid2luZG93SCIsICJkaXNwbGF5VyIsICJkaXNwbGF5SCIsICJ3IiwgImgiLCAiZGVuc2l0eSIsICJhcHBseU5hdGl2ZURpc3BsYXkiLCAibmV4dCIsICJwcmV2IiwgInNhbWUiLCAidXBkYXRlVlAiLCAicmVmcmVzaE5hdGl2ZURpc3BsYXkiLCAiQnJpZGdlIiwgInF1ZXVlTmF0aXZlRGlzcGxheVJlZnJlc2giLCAiYmluZE5hdGl2ZURpc3BsYXkiLCAiY2FjaGVkIiwgInZpcnR1YWxLZXlib2FyZCIsICJJTlRFUkFDVElWRV9XSURHRVQiLCAiVklFV1BPUlRfRklUIiwgImVuc3VyZVZpZXdwb3J0SW50ZXJhY3RpdmVXaWRnZXRPdmVybGF5IiwgImhlYWQiLCAibWV0YSIsICJjb250ZW50IiwgImVuc3VyZVZpcnR1YWxLZXlib2FyZE92ZXJsYXkiLCAidmsiLCAiZGVlcEFjdGl2ZUVsZW1lbnQiLCAiaXNJbWVUYXJnZXQiLCAidGFnIiwgImlzQ29sbGFwc2VkQ2FyZXQiLCAibGF5b3V0TG9ja09yaWVudCIsICJsYXlvdXRMb2NrVyIsICJsYXlvdXRMb2NrSCIsICJsYXN0U3RhYmxlS2V5Ym9hcmQiLCAiaXNMYW5kc2NhcGUiLCAicmVhZFBoeXNpY2FsU2NyZWVuIiwgInN3IiwgInNoIiwgImF3IiwgImFoIiwgImxhbmRzY2FwZSIsICJib3hMYW5kc2NhcGUiLCAiY2xhbXBUb1BoeXNpY2FsIiwgInBoeXMiLCAiaW5uZXJXIiwgImlubmVySCIsICJjbGllbnRXIiwgImNsaWVudEgiLCAiY2FwVyIsICJjYXBIIiwgImNyZWF0ZUZpeGVkT3ZlcmxheVZpZXdwb3J0IiwgInNhZmVXaWR0aCIsICJzYWZlSGVpZ2h0IiwgInNhZmVMZWZ0IiwgInNhZmVUb3AiLCAicmVhZEZpeGVkT3ZlcmxheVZpZXdwb3J0IiwgInJlYWRMYXlvdXRWaWV3cG9ydCIsICJ2dlciLCAidnZIIiwgInZ2VG9wIiwgInZrSCIsICJ2dk92ZXJsYXAiLCAibmF0aXZlQ2FwIiwgImtleWJvYXJkIiwgImNhbmRpZGF0ZVciLCAiY2FuZGlkYXRlSCIsICJ3aWR0aFN0YWJsZSIsICJlZGl0YWJsZUZvY3VzZWQiLCAiY29hcnNlUG9pbnRlciIsICJzdWRkZW5TaHJpbmsiLCAic2hyaW5rIiwgImV4cGFuZGVkU2VsZWN0aW9uIiwgImxvY2tlZCIsICJrYiIsICJpc0ltZUNocm9tZUxvY2siLCAiY2xzIiwgInBhcmVudE9mIiwgImlzU2Nyb2xscG9ydCIsICJzdHlsZSIsICJveSIsICJmaW5kUmF3RWRpdG9yU2Nyb2xscG9ydCIsICJzdGFydCIsICJpbm5lciIsICJmaW5kSW1lU2Nyb2xscG9ydCIsICJyZWFkQ2FyZXRSZWN0IiwgInJhbmdlIiwgInJlY3RzIiwgInJlY3QiLCAicGluSW1lQ2FyZXRJblNjcm9sbHBvcnQiLCAidmlzaWJsZUJvdHRvbSIsICJvdmVyZmxvdyIsICJwb3J0IiwgInBpblZpc3VhbFZpZXdwb3J0IiwgIm92ZXJsYXlQaW5uaW5nIiwgInJlc2V0Q2hyb21lU2Nyb2xsIiwgInBpbk92ZXJsYXlTY3JvbGwiLCAiaW1lIiwgImJvZHkiLCAic2Nyb2xsSW50b1ZpZXdQYXRjaGVkIiwgInBhdGNoSW1lU2Nyb2xsSW50b1ZpZXciLCAib3JpZyIsICJhcmciLCAicGluSW1lQ2hyb21lIiwgInJlYWRWaXJ0dWFsS2V5Ym9hcmRIZWlnaHRQeCIsICJnZXRBdmFpbFNpemUiLCAibGF5b3V0IiwgInZ2QmxvY2siLCAicGFuZVciLCAicGFuZUgiLCAid2luZG93ZWRXIiwgIndpbmRvd2VkSCIsICJzY3JlZW5XIiwgInNjcmVlbkgiLCAibmF0aXZlU2NhbGUiLCAiYXZhaWxTaXplIiwgImNsYXNzZXMiLCAib3JpZW50YXRpb25OdW1iZXJNYXAiLCAicnVsZSIsICJwcm9wTmFtZSIsICJwcm9wVmFsdWUiLCAiZXhpc3RzIiwgImdldENvcnJlY3RPcmllbnRhdGlvbiIsICJvcmllbnRhdGlvblR5cGUiLCAicGFzc2l2ZU9wdHMkMSIsICJhcHBseUNhcGFjaXRvcktleWJvYXJkSGVpZ2h0IiwgImNsZWFyQ2FwYWNpdG9yS2V5Ym9hcmRIZWlnaHQiLCAiYmluZFdpbmRvd0tleWJvYXJkRXZlbnRzIiwgIm9uU2hvdyIsICJkZXRhaWwiLCAiZnJvbURldGFpbCIsICJiaW5kQ2FwYWNpdG9yS2V5Ym9hcmQiLCAiS2V5Ym9hcmQiLCAiZW5zdXJlVmlld3BvcnRUcmFja2luZyIsICJ3aGVuQW55U2NyZWVuQ2hhbmdlcyIsICJ0aWNraW5nIiwgInVwZGF0ZSIsICJ1bnN1YnNjcmliZXJzIiwgInVuc3ViIiwgImZpeE9yaWVudFRvU2NyZWVuIiwgImN0eCIsICJpbml0VGV4dFN0eWxlIiwgImZvbnRXZWlnaHQiLCAiZm9udFNpemUiLCAiZm9udEZhbWlseSIsICJmb250U3RyZXRjaCIsICJtZWFzdXJlVGV4dCIsICJ0ZXh0IiwgIm1lYXN1cmVJbnB1dEluRm9jdXMiLCAiY29tcHV0ZUNhcmV0UG9zaXRpb24iLCAicG9pbnQiLCAiY3VycmVudFdpZHRoIiwgImkiLCAiY29tcHV0ZUNhcmV0UG9zaXRpb25Gcm9tQ2xpZW50IiwgImNsaWVudCIsICJyZWFkTGF1bmNoZXJMYXlvdXRGcm9tRWxlbWVudCIsICJsYXlvdXRPdmVycmlkZSIsICJjIiwgImJhc2UiLCAicmVzb2x2ZUdyaWRDZWxsRnJvbUNsaWVudFBvaW50IiwgImdyaWRTeXN0ZW0iLCAiY2xpZW50UG9pbnQiLCAibW9kZSIsICJjcyIsICJwbCIsICJwdCIsICJwciIsICJwYiIsICJjb250ZW50VyIsICJjb250ZW50SCIsICJjc0Nvb3JkIiwgImFuaW1hdGVTaG93IiwgImFuaW1hdGVIaWRlIiwgIldhdnlTaGFwZWRDaXJjbGUiLCAic3RlcHMiLCAiYW1wbGl0dWRlIiwgImZyZXEiLCAicG9pbnRzIiwgImFuZ2xlIiwgInN0ZXAiLCAidmFyaWFudCIsICJmdW5jIiwgIm9uQm9yZGVyT2JzZXJ2ZVN5bWJvbCIsICJvbkJvcmRlck9ic2VydmUkMSIsICJvbkNvbnRlbnRPYnNlcnZlU3ltYm9sIiwgIm9uQ29udGVudE9ic2VydmUkMSIsICJ1bndyYXBGcm9tUXVlcnkiLCAibm9ybWFsaXplU2VsZWN0b3IiLCAiZmFsbGJhY2siLCAic2FmZVF1ZXJ5U2VsZWN0b3JBbGwiLCAic2FmZU1hdGNoZXMiLCAib2JzZXJ2ZUNvbnRlbnRCb3giLCAiY2FsbGJhY2tzIiwgIm9ic2VydmVCb3JkZXJCb3giLCAib2JzZXJ2ZUF0dHJpYnV0ZSIsICJhdHRyaWJ1dGUiLCAib2JzZXJ2ZUF0dHJpYnV0ZUJ5U2VsZWN0b3IiLCAiYXR0cmlidXRlTGlzdCIsICJzIiwgIm11dGF0aW9uTGlzdCIsICJtdXRhdGlvbiIsICJhZGRlZE5vZGVzIiwgInJlbW92ZWROb2RlcyIsICJvYnNlcnZlQnlTZWxlY3RvciIsICJtdXQiLCAib2JzIiwgInVud3JhcE5vZGVzQnlTZWxlY3RvciIsICJub2RlcyIsICIkbm9kZXMiLCAib2JSZWYiLCAiaGFuZGxlTXV0YXRpb24iLCAiaGFuZGxlQ29tZSIsICJoYW5kbGVPdXRDb21lIiwgImhhbmRsZUZvY3VzQ2xpY2siLCAiZmFjdG9ycyIsICJzZWxlY3RlZCIsICJib3VuZEJlaGF2aW9ycyIsICJiaW5kQmVoYXZpb3IiLCAiYmVoU2V0IiwgImJlaGF2aW9yIiwgInJlZmxlY3RCZWhhdmlvcnMiLCAiYmVoYXZpb3JzIiwgIm5hbWVkU3RvcmVNYXBzU3ltYm9sIiwgIm5hbWVkU3RvcmVNYXBzIiwgImdldFN0b3Jlc09mRWxlbWVudCIsICJtYXAiLCAiRSIsICJtIiwgImlzV2Vha0NvbXBhdGlibGUiLCAiYmluZFN0b3JlIiwgIm9iaiIsICJ3ZWFrTWFwIiwgInJlZmxlY3RTdG9yZXMiLCAic3RvcmVzIiwgImdsb2JhbHMiLCAic2hhcmVkIiwgImtleSIsICJzeW1ib2wiLCAiaGFzRE9NIiwgInJlcXVpcmVET00iLCAicmVwb3J0IiwgImVycm9yIiwgImZuIiwgInNhZmUiLCAiY2FsbGJhY2siLCAiZG9tRXJyb3IiLCAibWVzc2FnZSIsICJpc1ZhbGlkQ3VzdG9tQXR0cmlidXRlTmFtZSIsICJhc3NlcnRBdHRyaWJ1dGVOYW1lIiwgImlzRWxlbWVudCQxIiwgImlzSFRNTCIsICJpc1NoYWRvdyIsICJib3VuZE1peGluU2V0IiwgIm1peGluRWxlbWVudHMiLCAibWl4aW5SZWdpc3RyeSIsICJtaXhpbk5hbWVzcGFjZSIsICJlbmdpbmUiLCAicm9vdHMiLCAic2hhZG93T2YiLCAiZWxlbWVudHNJbiIsICJzdGFjayIsICJjaGlsZCIsICJzaGFkb3ciLCAibGlnaHRFbGVtZW50c0luIiwgImF0dHJpYnV0ZXNGb3IiLCAiYmluZGluZyIsICJyZXN1bHQiLCAiZ2V0RWxlbWVudFJlbGF0ZWQiLCAibWl4aW4iLCAiYXR0cmlidXRlcyIsICJiaW5kaW5nRm9yIiwgImNhbGxNaXhpbiIsICJleHRyYSIsICJyZWNvbmNpbGVCaW5kaW5nIiwgInR1cm4iLCAib2xkRG9jdW1lbnQiLCAid2FudGVkIiwgInNldCIsICJlbGVtZW50cyIsICJjbGVhbnVwIiwgImVucXVldWUiLCAiYWNxdWlyZSIsICJyZWxlYXNlIiwgImRyYWluUGVuZGluZyIsICJwZW5kaW5nIiwgInVwZGF0ZUFsbE1peGlucyIsICJkYXRhTmFtZXMiLCAid3JpdGVEYXRhTmFtZXMiLCAibmFtZXMiLCAidXBkYXRlTWl4aW5BdHRyaWJ1dGVzIiwgInVwZGF0ZU1peGluQXR0cmlidXRlc0FsbCIsICJ1cGRhdGVNaXhpbkF0dHJpYnV0ZXNBbGxJblJvb3RzIiwgImJpbmRNaXhpbnMiLCAibWl4U2V0IiwgInVuYmluZE1peGlucyIsICJyZWZsZWN0IiwgInJlZmxlY3RNaXhpbnMiLCAibWl4aW5zIiwgInZhbHVlcyIsICJyZWdpc3Rlck1peGluIiwgImV4aXN0aW5nIiwgInByZXZpb3VzTmFtZSIsICJ1bnJlZ2lzdGVyTWl4aW4iLCAibmFtZVJlZ2lzdHJ5RiIsICJjYXB0dXJlRGlzcG9zZXIiLCAicmVjb25jaWxlVHJlZVNvb24iLCAiYWRkUm9vdCIsICJoYW5kbGVSb290UmVjb3JkcyIsICJyZWNvcmRzIiwgInJlY29yZCIsICJkaXNwb3NlcnMiLCAicG9seWZpbGxTdGF0ZSIsICJyZW1vdmVSb290IiwgIndhdGNoIiwgImRpc3Bvc2UiLCAiRE9NTWl4aW4iLCAiX2VsZW1lbnQiLCAiX3NlbGYiLCAiX3JlbGF0ZWQiLCAiaXNTdXBwb3J0ZWQiLCAiaXNQb2x5ZmlsbGVkIiwgImFwcGx5IiwgInJ1bnRpbWUiLCAiaW5zdGFsbEF0dHJpYnV0ZVBvbHlmaWxsIiwgImdldEN1c3RvbUF0dHJpYnV0ZXMiLCAiY3JlYXRlQ3VzdG9tQXR0cmlidXRlUmVnaXN0cnkiLCAiZ2V0Q3VzdG9tQXR0cmlidXRlQmFzZSIsICJjcmVhdGVDdXN0b21BdHRyaWJ1dGUiLCAiZG9jIiwgIk5hdGl2ZUF0dHIiLCAiZG9jUHJvdG8iLCAiZWxQcm90byIsICJuYXRpdmVDcmVhdGVBdHRyaWJ1dGUiLCAibmF0aXZlQ3JlYXRlQXR0cmlidXRlTlMiLCAibmF0aXZlQ3JlYXRlRWxlbWVudCIsICJuYXRpdmVDcmVhdGVFbGVtZW50TlMiLCAibmF0aXZlSW1wb3J0Tm9kZSIsICJuYXRpdmVBdHRhY2hTaGFkb3ciLCAiYXR0cmlidXRlRGVzY3JpcHRvciIsICJuYXRpdmVBdHRyaWJ1dGVzIiwgIkFMUkVBRFkiLCAiY2FsbGJhY2tOYW1lcyIsICJpbnRlcm5hbHMiLCAicmVnaXN0cmllcyIsICJyZWdpc3RyeURvY3VtZW50cyIsICJ0cmFja2VkIiwgImF0dHJpYnV0ZU1hcHMiLCAib2JzZXJ2ZWRSb290cyIsICJsb2NhbE9ic2VydmVycyIsICJjb25zdHJ1Y3RpbmdHbG9iYWwiLCAiZ2xvYmFsUmVnaXN0cnkiLCAicmVnaXN0cnkiLCAibm9kZURvY3VtZW50IiwgInNldFJlZ2lzdHJ5IiwgImdsb2JhbE9mIiwgImV4Y2x1c2l2ZUZyYWdtZW50IiwgInJlZ2lzdHJ5T2YiLCAiYWRvcHRlZCIsICJsb29rdXAiLCAibmFtZXNwYWNlIiwgInJlZ2lzdHJ5T3B0aW9uIiwgIm51bGxhYmxlIiwgImNoZWNrUmVnaXN0cnkiLCAiaW52b2tlIiwgImRlZmluaXRpb24iLCAiY29ubmVjdCIsICJkaXNjb25uZWN0IiwgImFkb3B0IiwgInRyYWNrIiwgImxvY2FsIiwgInByb2Nlc3NSZWNvcmRzIiwgInVudHJhY2siLCAicnVuQ29uc3RydWN0b3IiLCAiQyIsICJwcmV2aW91cyIsICJjb25zdHJ1Y3QiLCAib3duZXJEb2N1bWVudCIsICJsb2NhbE5hbWUiLCAibmFtZXNwYWNlVVJJIiwgInByZWZpeCIsICJ1cGdyYWRlIiwgInRyeVVwZ3JhZGUiLCAiQmF0Y2giLCAiaW5kZXgiLCAiYnlOYW1lIiwgIml0ZW0iLCAibGF0ZXIiLCAib2JzZXJ2ZVJvb3QiLCAib2xkVmFsdWUiLCAiZmx1c2giLCAiUmVnaXN0cnkiLCAiY29uc3RydWN0b3IiLCAic3RhdGUiLCAicHJvdG90eXBlIiwgInJlc29sdmUiLCAicHJvbWlzZSIsICJpc0RvY3VtZW50IiwgIkF0dHJpYnV0ZSIsICJkZWVwIiwgImNvcHkiLCAiZ2xvYmFsIiwgInNvdXJjZXMiLCAiY2hvc2VuIiwgImluaXQiLCAiZHluYW1pYyIsICJuYXRpdmUiLCAiY29ubmVjdGVkQmVmb3JlIiwgImNoZWNrQXR0YWNoYWJsZSIsICJhdHRhY2hlZCIsICJtYXBQcm90byIsICJicmlkZ2VzIiwgIm1peGluVG9DdXN0b21BdHRyaWJ1dGUiLCAiYXR0cmlidXRlTmFtZSIsICJjYWNoZSIsICJCYXNlIiwgIm93bmVycyIsICJvd25lciIsICJwcmV2aW91c093bmVyIiwgIk1peGluQXR0cmlidXRlIiwgIm5ld1ZhbHVlIiwgIl9vbGREb2N1bWVudCIsICJfbmV3RG9jdW1lbnQiLCAicmVnaXN0ZXJDcm9zc01peGluIiwgImN1c3RvbUF0dHJpYnV0ZVRvTWl4aW4iLCAicmVmIiwgIm5hbWVkIiwgIm1lcmdlTWl4aW5zIiwgInBhcnRzIiwgInBhcnQiLCAibGVhc2VzIiwgIm1lcmdlZCIsICJsZWFzZSIsICJyZWxhdGVkIiwgImZsdXNoTWl4aW5zIiwgInNldHRsZU1peGlucyIsICJoYW5kbGVIaWRkZW4iLCAiXyIsICJ2aXNpYmxlIiwgIiRyZWYiLCAiaXNWaXNpYmxlIiwgImhhbmRsZVByb3BlcnR5IiwgInByb3AiLCAidmFsIiwgImhhbmRsZURhdGFzZXQiLCAiZGF0YXNldFJlZiIsICJkZWxldGVTdHlsZVByb3BlcnR5IiwgImhhbmRsZVN0eWxlQ2hhbmdlIiwgInN0eWxlUmVmIiwgImhhbmRsZUF0dHJpYnV0ZSIsICJqdW5jdGlvblRvQm94IiwgIkpVTkNUSU9OX1NFTEVDVF9FVkVOVFMiLCAiSlVOQ1RJT05fRFJBR19FVkVOVFMiLCAiSlVOQ1RJT05fUkVTSVpFX0VWRU5UUyIsICJtaXhpbkRpc3Bvc2Vyc1N5bWJvbCIsICJtaXhpbkRpc3Bvc2VycyIsICJwdXNoRGlzcG9zYWJsZSIsICJtaXhpbk5hbWUiLCAicnVuRGlzcG9zZXJzIiwgInBhcnNlUHhWYXIiLCAicXVlcnlIYW5kbGUiLCAiYXR0ciIsICJmb3VuZCIsICJKdW5jdGlvblNlbGVjdE1peGluIiwgIndFbCIsICJvdmVybGF5IiwgImxvY2FsUG9pbnQiLCAiYXBwbHlPdmVybGF5IiwgIm9uRG93biIsICJvbk1vdmUiLCAiZW5kIiwgIm9uVXAiLCAib25DYW5jZWwiLCAiSnVuY3Rpb25EcmFnTWl4aW4iLCAicHJldmlvdXNUcmFuc2Zvcm0iLCAiaGFuZGxlIiwgImRyYWdnaW5nIiwgInN0YXJ0WCIsICJzdGFydFkiLCAiYmFzZVgiLCAiYmFzZVkiLCAiZHgiLCAiZHkiLCAibngiLCAibnkiLCAiSnVuY3Rpb25SZXNpemVNaXhpbiIsICJyZXNpemluZyIsICJzeCIsICJzeSIsICJtaW5XIiwgIm1pbkgiLCAibnciLCAibmgiXQp9Cg==
