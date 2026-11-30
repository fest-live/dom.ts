import { $avoidTrigger as Ot, camelToKebab as pn, cvt_cs_to_os as tn, hasValue as Vt, isArrayOrIterable as Dn, isVal as In, isValueUnit as _n, kebabToCamel as mn, normalizeGridLayout as Bn, normalizePrimitive as We, resolveLocalPointToGridCell as $n } from "@fest-lib/core";
import { appear as Fn, decorHide as qn, decorShow as Zn, disappear as Kn, observeStyleTree as Un, setStyleProperty as Et } from "@fest-lib/style-lib";
export * from "@fest-lib/style-lib";
var Yn = /* @__PURE__ */ Symbol.for("dom.ts@__registeredCssProperties"), en = globalThis[Yn] ??= /* @__PURE__ */ new Set();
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
  if (!(!e || en.has(e)))
    try {
      CSS?.registerProperty?.(t);
    } catch (n) {
      String(n?.name || "").toLowerCase() !== "invalidmodificationerror" && console.warn(n);
    } finally {
      en.add(e);
    }
});
var $r = () => {
}, Fr = () => {
  let t = navigator?.userAgentData?.mobile || !1;
  return ((e) => {
    (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(e) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(e.substr(0, 4))) && (t = !0);
  })(navigator.userAgent || navigator.vendor || globalThis.opera), t;
}, qr = () => [
  /Android/i,
  /webOS/i,
  /iPhone/i,
  /iPad/i,
  /iPod/i,
  /BlackBerry/i,
  /Windows Phone/i
].some(navigator.userAgent.match.bind(navigator.userAgent)) && (navigator.maxTouchPoints || "ontouchstart" in document.documentElement) && globalThis.matchMedia("(pointer: coarse)").matches, Xn = () => ({
  didTimeout: !1,
  timeRemaining: () => 0
}), nn = (t, e = 1e3) => typeof globalThis.requestIdleCallback == "function" ? globalThis.requestIdleCallback(t, { timeout: e }) : setTimeout(() => t(Xn()), 0), Gn = (t) => t?.offsetParent ?? t?.host, Zr = (t) => {
  const e = [];
  let n = t;
  for (; n; ) {
    const r = Gn(n);
    if (r && r instanceof HTMLHtmlElement) break;
    (n = r) && e.push(n);
  }
  return e;
}, Kr = (t, e = 1e-6) => Math.abs(t.a - 1) < e && Math.abs(t.b) < e && Math.abs(t.c) < e && Math.abs(t.d - 1) < e && Math.abs(t.e) < e && Math.abs(t.f) < e, Jn = () => {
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
}, Ur = (t = Jn()) => (e) => t.shedule(e), Yr = typeof document < "u" ? document?.documentElement : null, Xr = (t, e = {}) => {
  if (!(!e || typeof e != "object" || !t))
    return Array.from(Object.entries(e)).map(([n, r]) => {
      const o = t.getAttribute(n);
      r == null ? t.removeAttribute(n) : r != o && t.setAttribute(n, o == "" ? r ?? o : o ?? r);
    });
}, Gr = (t, e = {}) => Array.from(Object.entries(e)).map(([n, r]) => {
  r == null ? t.removeAttribute(n) : t.setAttribute(n, r ?? t.getAttribute(n));
}), Qn = /* @__PURE__ */ new Map(), Jr = (t, e = 1e3, ...n) => {
  const r = {
    running: !0,
    cancel: () => {
      r.running = !1;
    }
  };
  return nn(async () => {
    if (!(!t || typeof t != "function")) {
      for (; r.running; )
        await Promise.allSettled([Promise.try(t, ...n), new Promise((o) => setTimeout(o, e))]).catch?.(console.warn.bind(console)), await Promise.any([new Promise((o) => nn(o, e)), new Promise((o) => setTimeout(o, e))]);
      r.cancel = () => {
      };
    }
  }, e), r?.cancel;
};
typeof requestAnimationFrame < "u" && requestAnimationFrame(async () => {
  for (; ; )
    Qn.forEach((t) => t?.()), await new Promise((t) => requestAnimationFrame(t));
});
var Ut = /* @__PURE__ */ Symbol("@border-box-width"), Yt = /* @__PURE__ */ Symbol("@border-box-height"), Xt = /* @__PURE__ */ Symbol("@content-box-width"), Gt = /* @__PURE__ */ Symbol("@content-box-height"), rn = /* @__PURE__ */ new WeakMap(), on = /* @__PURE__ */ new WeakMap(), Qr = (t, e = () => {
}) => {
  if (t instanceof HTMLElement && !on.has(t)) {
    t[Xt] = t.clientWidth, t[Gt] = t.clientHeight;
    const n = new ResizeObserver((r) => {
      for (const o of r) if (o.contentBoxSize) {
        const c = o.contentBoxSize[0];
        c && (t[Xt] = Math.min(c.inlineSize, t.clientWidth), t[Gt] = Math.min(c.blockSize, t.clientHeight), e?.(t));
      }
    });
    on.set(t, n), n.observe(t?.element ?? t, { box: "content-box" });
  }
}, to = (t, e = () => {
}) => {
  if (t instanceof HTMLElement && !rn.has(t)) {
    t[Ut] = t.offsetWidth, t[Yt] = t.offsetHeight;
    const n = new ResizeObserver((r) => {
      for (const o of r) if (o.borderBoxSize) {
        const c = o.borderBoxSize[0];
        c && (t[Ut] = Math.min(c.inlineSize, t.offsetWidth), t[Yt] = Math.min(c.blockSize, t.offsetHeight), e?.(t));
      }
    });
    rn.set(t, n), n.observe(t?.element ?? t, { box: "border-box" });
  }
}, eo = (t, ...e) => URL.createObjectURL(new Blob(e, { type: t })), no = (t, e = "text/html") => {
  const n = new DOMParser().parseFromString(t, e);
  return n.querySelector("template") ?? n.querySelector("*");
}, ro = (t, e, n) => {
  e != null && t.checked != e && (t?.type == "checkbox" || t?.type == "radio" && !t?.checked ? (t?.click?.(), n?.preventDefault?.()) : (t.checked = !!e, t?.dispatchEvent?.(new Event("change", {
    bubbles: !0,
    cancelable: !0
  }))));
}, oo = (t) => t != null && t instanceof HTMLElement && !(t instanceof DocumentFragment || t instanceof HTMLBodyElement) ? t : null, io = (t, e) => t == null || e == null ? -1 : Array.from(t?.childNodes ?? [])?.indexOf?.(e) ?? -1, $t = "(-?[_a-zA-Z]+[_a-zA-Z0-9-]*)", so = "^(?:" + $t + ")|^#" + $t + "|^\\." + $t + "|^\\[" + $t + `(?:([*$|~^]?=)(["'])((?:(?=(\\\\?))\\8.)*?)\\6)?\\]`, ao = (t) => {
  if (t == ":fragment:") return document.createDocumentFragment();
  const e = document.createElement.bind(document);
  for (var n = e("div"), r, o = ""; t && (r = t.match(`^(?:(-?[_a-zA-Z]+[_a-zA-Z0-9-]*))|^#(-?[_a-zA-Z]+[_a-zA-Z0-9-]*)|^\\.(-?[_a-zA-Z]+[_a-zA-Z0-9-]*)|^\\[(-?[_a-zA-Z]+[_a-zA-Z0-9-]*)(?:([*$|~^]?=)(["'])((?:(?=(\\\\?))\\8.)*?)\\6)?\\]`)); )
    r[1] && (n = e(r[1])), r[2] && (n.id = r[2]), r[3] && (o += " " + r[3]), r[4] && n.setAttribute(r[4], r[7] || ""), t = t.slice(r[0].length);
  return o && (n.className = o.slice(1)), n;
}, co = (t) => t != null && (t instanceof Node || t instanceof Text || t instanceof Element || t instanceof Comment || t instanceof HTMLElement || t instanceof DocumentFragment) ? t : null, uo = (t, e) => {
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
}, gn = {};
function S(t, e, n, r = gn) {
  t?.addEventListener?.(e, n, r);
  const o = typeof t == "object" || typeof t == "function" && !t?.deref ? new WeakRef(t) : t;
  return () => o?.deref?.()?.removeEventListener?.(e, n, r);
}
function sn(t, e, n, r = gn) {
  t?.removeEventListener?.(e, n, r);
}
var lo = (t, e) => (t = t instanceof WeakRef ? t.deref() : t, [...Object.entries(e)].map?.(([n, r]) => Array.isArray(r) ? S(t, n, ...r) : S(t, n, r))), fo = (t, e) => {
  if (e) {
    let n = e;
    return e instanceof Map ? n = [...e.entries()] : n = [...Object.entries(e)], n.map(([r, o]) => ((Dn(o) ? [...o] : o) ?? [])?.map?.((c) => S(t, r, c)));
  }
}, ho = (t, e) => (t = t instanceof WeakRef ? t.deref() : t, [...Object.entries(e)].map?.(([n, r]) => Array.isArray(r) ? sn(t, n, ...r) : sn(t, n, r))), po = (t) => {
  if (!t) return null;
  if (t?.composedPath && typeof t.composedPath == "function") {
    const n = t.composedPath();
    for (const r of n) if (r instanceof HTMLElement || r instanceof Element) return r;
  }
  const e = t?.target;
  return e instanceof HTMLElement || e instanceof Element ? e : null;
}, mo = (t, e, n) => {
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
}, Se = (t, e, n) => {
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
}, go = (t, e) => !!Se(t, e), yo = (t, e, n = "parent") => {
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
      if (n === "parent") return !!Se(t, e);
      {
        const l = o ? r : t.querySelector(":hover") || t, u = !!Se(l, e);
        return t?.querySelector?.(e) != null || t?.matches?.(e) || u;
      }
    } else if (e instanceof HTMLElement)
      return n === "parent" ? fe(t, e) || !1 : fe(e, t) || !1;
  }
  return !0;
}, bo = () => "currentCSSZoom" in document.documentElement ? document.documentElement.currentCSSZoom || 1 : parseFloat(document.documentElement.style.getPropertyValue("--scaling") || "1") || 1, tr = /* @__PURE__ */ Symbol.for("dom.ts@zoomValues"), er = globalThis[tr] ??= /* @__PURE__ */ new WeakMap(), nr = (t = document.documentElement) => er.getOrInsertComputed(t, () => {
  const e = (t?.matches?.(".ui-orientbox") ? t : null) || t?.closest?.(".ui-orientbox") || document.body;
  if (e?.zoom) return e?.zoom || 1;
  if (t?.currentCSSZoom) return t?.currentCSSZoom || 1;
}), vo = (t = 1) => (document.documentElement.style.setProperty("--scaling", t), document.documentElement.dispatchEvent(new CustomEvent("scaling", {
  detail: { zoom: t },
  bubbles: !0,
  cancelable: !0
})), t), wo = (t = document.documentElement) => (t?.currentCSSZoom != null ? 1 : nr(t)) || 1, Ce = (t = document.documentElement) => (t?.currentCSSZoom == null ? 1 : t?.currentCSSZoom) || 1, ht = (t = document.documentElement) => {
  const e = (t?.matches?.('[orient], [data-mixin="ui-orientbox"]') ? t : null) || t?.closest?.('[orient], [data-mixin="ui-orientbox"]') || t;
  if (e?.hasAttribute?.("orient")) return parseInt(e?.getAttribute?.("orient") || "0") || 0;
  if (e?.orient != null && Number.isFinite(Number(e.orient))) return Number(e.orient) || 0;
  try {
    const n = e?.style?.getPropertyValue?.("--orient") || (typeof getComputedStyle == "function" && e ? getComputedStyle(e).getPropertyValue("--orient") : "") || "", r = parseInt(String(n).trim(), 10);
    if (Number.isFinite(r)) return r;
  } catch {
  }
  return 0;
}, xo = (t, e = null) => {
  const n = Ce(t) || 1, r = t?.getBoundingClientRect?.(), o = {
    left: r?.left / n,
    right: r?.right / n,
    top: r?.top / n,
    bottom: r?.bottom / n,
    width: r?.width / n,
    height: r?.height / n
  }, c = e ?? (ht(t) || 0), l = typeof window < "u" ? window.visualViewport : null, u = [((l?.width ?? document.documentElement?.clientWidth ?? window.innerWidth) || 1) / n, ((l?.height ?? document.documentElement?.clientHeight ?? window.innerHeight) || 1) / n], [f, v] = tn([o.left, o.top], u, c), [p, b] = tn([o.right, o.bottom], u, c), [g, m] = c == 0 || c == 3 ? [f, p] : [p, f], [y, x] = c == 0 || c == 1 ? [v, b] : [b, v], [C, O] = c % 2 ? [o.height, o.width] : [o.width, o.height];
  return {
    left: g,
    top: y,
    right: m,
    bottom: x,
    width: C,
    height: O
  };
}, Eo = (t, e = null) => (e ?? ht(t)) % 2 ? t[Yt] ?? t?.clientHeight : t[Ut] ?? t?.clientWidth, So = (t, e = null) => (e ?? ht(t)) % 2 ? t[Ut] ?? t?.clientWidth : t[Yt] ?? t?.clientHeight, Co = (t, e = null) => (e ?? ht(t)) % 2 ? t[Gt] ?? t?.clientHeight : t[Xt] ?? t?.clientWidth, No = (t, e = null) => (e ?? ht(t)) % 2 ? t[Xt] ?? t?.clientWidth : t[Gt] ?? t?.clientHeight, yn = (t, e = 100) => typeof globalThis.requestIdleCallback == "function" ? globalThis.requestIdleCallback(t, { timeout: e }) : setTimeout(() => t({
  didTimeout: !1,
  timeRemaining: () => 0
}), 0), U = 80, Oe = 0, an = !1, cn = !1, un = !1, A = null, ln = !1, he = !1, nt = () => {
  try {
    if (typeof document < "u" && document.documentElement.dataset.cwspNativeShell === "capacitor") return !0;
    const t = globalThis.Capacitor;
    return typeof t?.isNativePlatform == "function" && !!t.isNativePlatform();
  } catch {
    return !1;
  }
}, bn = () => {
  try {
    return globalThis.Capacitor?.Plugins?.CwsBridge ?? null;
  } catch {
    return null;
  }
}, rr = (t) => {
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
}, vn = (t) => {
  const e = rr(t);
  if (!e) return;
  const n = A, r = !!(n && n.windowWidthCss === e.windowWidthCss && n.windowHeightCss === e.windowHeightCss && n.displayWidthCss === e.displayWidthCss && n.displayHeightCss === e.displayHeightCss && n.density === e.density && n.densityDpi === e.densityDpi && n.ppi === e.ppi && n.fontScale === e.fontScale);
  A = e, r || oe();
}, wn = () => {
  if (!nt()) return;
  const t = bn();
  t && (typeof t.getDisplayMetrics == "function" ? t.getDisplayMetrics() : t.getShellInfo?.())?.then((e) => vn(e)).catch(() => {
  });
}, yt = () => {
  !nt() || he || (he = !0, yn(() => {
    he = !1, Jt(), wn();
  }, 80));
}, Jt = () => {
  if (!(ln || typeof globalThis > "u") && nt() && bn()) {
    ln = !0;
    try {
      const t = globalThis.window?.__CWS_SHELL_INFO__;
      t && vn(t);
    } catch {
    }
    wn();
  }
}, xn = () => {
  try {
    return globalThis.navigator?.virtualKeyboard ?? null;
  } catch {
    return null;
  }
}, Ft = "interactive-widget=overlays-content", qt = "viewport-fit=cover", or = () => {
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
  or();
  const t = xn();
  if (t)
    try {
      t.overlaysContent !== !0 && (t.overlaysContent = !0);
    } catch {
    }
}, tt = () => {
  let t = typeof document < "u" ? document.activeElement : null;
  for (; t instanceof HTMLElement && t.shadowRoot?.activeElement; ) t = t.shadowRoot.activeElement;
  return t;
}, W = (t) => {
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
}, dn = "", D = 0, H = 0, Zt = 0, En = () => {
  try {
    const t = typeof screen < "u" ? String(screen.orientation?.type || "") : "";
    return t.startsWith("landscape") ? !0 : t.startsWith("portrait") ? !1 : !!(typeof matchMedia < "u" && matchMedia("(orientation: landscape)")?.matches);
  } catch {
    return !1;
  }
}, Sn = () => {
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
  const n = En(), r = t > 0 && e > 0 && t > e;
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
}, ir = (t, e) => {
  const n = Sn(), r = typeof window < "u" && Number(window.innerWidth) || 0, o = typeof window < "u" && Number(window.innerHeight) || 0, c = typeof document < "u" ? document.documentElement : null, l = Number(c?.clientWidth) || 0, u = Number(c?.clientHeight) || 0, f = Math.max(n.width, r, l), v = Math.max(n.height, o, u);
  return {
    width: f > 0 ? Math.min(t, f) : t,
    height: v > 0 ? Math.min(e, v) : e
  };
}, fn = (t, e, n = 0, r = 0) => {
  const o = Math.max(0, Number(t) || 0), c = Math.max(0, Number(e) || 0), l = Number(n) || 0, u = Number(r) || 0;
  return {
    left: l,
    top: u,
    right: l + o,
    bottom: u + c,
    width: o,
    height: c
  };
}, Mo = () => {
  if (typeof window > "u") return fn(0, 0);
  const t = typeof document < "u" ? document.documentElement : null;
  return fn(Number(t?.clientWidth) || Number(window.innerWidth) || 0, Number(t?.clientHeight) || Number(window.innerHeight) || 0);
}, re = () => {
  if (typeof window > "u") return {
    width: 0,
    height: 0,
    keyboard: 0
  };
  const t = window.visualViewport, e = Number(window.innerWidth) || 0, n = Number(window.innerHeight) || 0, r = Number(t?.width) || 0, o = Number(t?.height) || 0, c = Number(t?.offsetTop) || 0, l = Number(xn()?.boundingBox?.height) || 0, u = n > 0 && o > 0 ? n - o - c : 0, f = Oe, v = nt();
  let p = f >= U ? f : !v && l >= U ? l : !v && u >= U ? u : 0;
  const b = Math.max(e, r), g = Math.max(n, o + c, p > 0 ? o + p : 0), m = En() ? "l" : "p";
  m !== dn && (dn = m, D = 0, H = 0);
  const y = D <= 0 || Math.abs(D - b) < 32, x = W(tt()) || W(document.activeElement);
  let C = !1;
  try {
    C = typeof matchMedia == "function" && matchMedia("(pointer: coarse)").matches;
  } catch {
    C = !1;
  }
  const O = !v && y && (x || C) && H > 0 && H - g >= U;
  if (p < U && O) {
    const $ = Math.max(0, H - g, H - (o + c));
    $ >= U && (p = $);
  }
  const q = !kt();
  q && Zt >= U ? p = Zt : p >= U ? Zt = p : !W(tt()) && !W(document.activeElement) && (Zt = 0), p > 0 || W(tt()) || W(document.activeElement) || O || q ? (D = Math.max(b, D), H = Math.max(g, H)) : (D = b, H = g);
  const B = ir(D || b, H || g);
  D = B.width, H = B.height;
  const J = B.height > 0 ? Math.min(p, B.height) : p;
  return {
    width: B.width,
    height: B.height,
    keyboard: J
  };
}, Ve = (t) => {
  const e = t.tagName;
  if (e === "HTML" || e === "BODY" || e === "CW-RAW-EDITOR" || e === "CW-VIEW-VIEWER" || e === "CW-MARKDOWN-VIEW-FRAME" || e === "CW-MARKDOWN-TOOLBAR-FRAME") return !0;
  const n = t.classList;
  return n.contains("app-shell") || n.contains("app-shell__viewport") || n.contains("app-shell__nav") || n.contains("env-shell-root") || n.contains("env-shell-workspace") || n.contains("env-shell-chrome") || n.contains("env-ui-window") || n.contains("env-ui-window__body") || n.contains("wf-frame") || n.contains("ui-window") || n.contains("view-viewer") || n.contains("view-viewer__toolbar") || n.contains("view-viewer__chrome") || n.contains("view-viewer__content") || n.contains("cw-view-viewer-shell") || n.contains("cw-markdown-view-frame") || n.contains("cw-view-viewer__slot-raw");
}, He = (t) => {
  if (!t) return null;
  if (t.parentElement) return t.parentElement;
  const e = t.getRootNode();
  return e instanceof ShadowRoot ? e.host : null;
}, sr = (t) => {
  if (Ve(t)) return !1;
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
    e = He(e);
  }
  return null;
}, Ne = (t) => {
  const e = At(t);
  if (e) return e;
  let n = t;
  for (; n; ) {
    if (n instanceof HTMLElement && sr(n)) return n;
    n = He(n);
  }
  return null;
}, ar = () => {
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
}, cr = () => {
  const t = tt();
  if (!W(t) && !W(document.activeElement) || !kt()) return;
  const e = re().keyboard, n = window.visualViewport, r = (Number(n?.height) || Number(window.innerHeight) || 0) - Math.max(8, e ? 12 : 0);
  if (r <= 0) return;
  const o = ar();
  if (!o) return;
  const c = o.bottom - r;
  if (c <= 1) return;
  const l = Ne(t) || Ne(document.activeElement);
  l && (l.scrollTop += c);
}, ur = () => {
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
  const e = Ne(t);
  let n = t;
  for (; n; )
    n instanceof HTMLElement && n !== e && Ve(n) && (n.scrollTop || n.scrollLeft) && (n.scrollTop = 0, n.scrollLeft = 0), n = He(n);
}, ut = () => {
  if (typeof window > "u" || pe) return;
  const t = tt(), e = nt(), n = !!(At(t) || At(document.activeElement)), r = re().keyboard > 0 || W(t) || W(document.activeElement);
  if (!(!r && !e)) {
    pe = !0;
    try {
      ur(), (window.scrollX || window.scrollY) && window.scrollTo(0, 0);
      const o = document.documentElement, c = document.body;
      (o.scrollTop || o.scrollLeft) && o.scrollTo(0, 0), c && (c.scrollTop || c.scrollLeft) && c.scrollTo(0, 0), (n || r || !kt()) && (me(t), me(document.activeElement)), e && document.querySelectorAll("cw-raw-editor").forEach((l) => {
        l instanceof HTMLElement && !l.hidden && me(l);
      });
    } finally {
      pe = !1;
    }
  }
}, ge = !1, Me = null, lr = () => {
  if (ge || typeof Element > "u" || !nt()) return;
  ge = !0;
  const t = Element.prototype.scrollIntoView, e = function(n) {
    const r = tt();
    if ((At(this) || At(r) || W(r) && !kt()) && (nt() || !kt())) {
      Qt({ caret: !0 });
      return;
    }
    if (!(this instanceof HTMLElement && Ve(this)))
      return t.call(this, n);
  };
  Element.prototype.scrollIntoView = e, Me = () => {
    Element.prototype.scrollIntoView === e && (Element.prototype.scrollIntoView = t), ge = !1, Me = null;
  };
}, ko = () => {
  Me?.();
}, Qt = (t) => {
  ut(), t?.caret && requestAnimationFrame(() => {
    ut(), cr();
  });
}, Ao = () => typeof window > "u" ? 0 : re().keyboard, Cn = () => {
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
    const r = Sn(), o = typeof window < "u" && Number(window.innerWidth) || 0, c = typeof window < "u" && Number(window.innerHeight) || 0, l = Math.max(o, e.width), u = Math.max(c, e.height), f = !A && l > 0 && r.width > l + 64, v = !A && u > 0 && r.height > u + 64, p = f ? l : Math.max(r.width, l), b = v ? u : Math.max(r.height, u), g = p > 0 ? `${p}px` : "100lvi", m = b > 0 ? `${b}px` : "100lvb", y = A?.density || Number(devicePixelRatio) || 1, x = A ? {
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
}, ke = Cn(), To = [[":root, :host, :scope", ke]], dr = {
  "portrait-primary": 0,
  "landscape-primary": 1,
  "portrait-secondary": 2,
  "landscape-secondary": 3
}, oe = (t) => {
  const e = document.documentElement;
  Object.assign(ke, Cn()), Object.entries(ke).forEach(([n, r]) => {
    const o = e?.style?.getPropertyValue(n);
    (!o || o != r) && e?.style?.setProperty?.(n, r || "", "");
  }), document.documentElement.style.setProperty("--orientation-secondary", screen?.orientation?.type?.endsWith?.("secondary") ? "1" : "0");
}, fr = () => {
  let t = screen?.orientation?.type || "portrait-primary";
  return globalThis.matchMedia("((display-mode: fullscreen) or (display-mode: standalone) or (display-mode: window-controls-overlay))").matches || (matchMedia("(orientation: portrait)").matches ? t = t.replace("landscape", "portrait") : matchMedia("(orientation: landscape)").matches && (t = t.replace("portrait", "landscape"))), t;
}, bt = { passive: !0 }, Ae = (t) => {
  const e = Number(t) || 0;
  e > 0 && (Oe = e), oe(), Qt({ caret: !0 });
}, te = () => {
  Oe = 0, oe();
}, hr = () => {
  if (cn || typeof window > "u") return;
  cn = !0;
  const t = (e) => {
    const n = e, r = n.detail, o = typeof r == "string" ? (() => {
      try {
        return JSON.parse(r)?.keyboardHeight;
      } catch {
        return 0;
      }
    })() : r?.keyboardHeight;
    Ae(n.keyboardHeight ?? o);
  };
  window.addEventListener("keyboardWillShow", t), window.addEventListener("keyboardDidShow", t), window.addEventListener("keyboardWillHide", te), window.addEventListener("keyboardDidHide", te);
}, Te = () => {
  if (hr(), an || typeof globalThis > "u") return;
  const t = globalThis.Capacitor, e = t?.Plugins?.Keyboard;
  if (e?.addListener && !(typeof t.isNativePlatform == "function" && !t.isNativePlatform())) {
    an = !0;
    try {
      e.setScroll?.({ isDisabled: !0 });
    } catch {
    }
    try {
      e.setResizeMode?.({ mode: "none" });
    } catch {
    }
    e.addListener("keyboardWillShow", (n) => Ae(n?.keyboardHeight)), e.addListener("keyboardDidShow", (n) => Ae(n?.keyboardHeight)), e.addListener("keyboardWillHide", te), e.addListener("keyboardDidHide", te);
  }
}, Ro = () => {
  un || typeof window > "u" || (un = !0, Te(), Jt(), Nn(() => {
  }));
}, Nn = (t) => {
  let e = !1;
  const n = () => {
    e || (requestAnimationFrame(() => {
      oe(), t(), e = !1;
    }), e = !0);
  }, r = [];
  return Te(), Jt(), lr(), r.push(S(navigator?.virtualKeyboard, "geometrychange", n, bt)), r.push(S(document, "selectionchange", () => {
    ut();
  }, bt)), r.push(S(window?.visualViewport, "scroll", () => {
    ut(), n();
  }, bt)), r.push(S(window, "scroll", () => {
    ut();
  }, {
    capture: !0,
    passive: !0
  })), r.push(S(document, "scroll", () => {
    ut();
  }, {
    capture: !0,
    passive: !0
  })), r.push(S(window?.visualViewport, "resize", () => {
    Qt({ caret: !0 }), n();
  }, bt)), r.push(S(screen?.orientation, "change", () => {
    yt(), n();
  })), r.push(S(window, "resize", () => {
    yt(), n();
  })), r.push(S(document?.documentElement, "fullscreenchange", () => {
    yt(), n();
  })), r.push(S(document, "DOMContentLoaded", n)), r.push(S(matchMedia("(orientation: portrait)"), "change", () => {
    yt(), n();
  })), r.push(S(matchMedia("(orientation: landscape)"), "change", () => {
    yt(), n();
  })), r.push(S(document, "focusin", () => {
    Te(), Jt(), Mt(), (W(tt()) || W(document.activeElement)) && (D = Math.max(D, Number(window.innerWidth) || 0, Number(window.visualViewport?.width) || 0), H = Math.max(H, Number(window.innerHeight) || 0, Number(window.visualViewport?.height) || 0)), Qt({ caret: !0 }), n();
  }, {
    capture: !0,
    passive: !0
  })), r.push(S(document, "focusout", n, bt)), Mt(), n(), yn(() => n(), 100), () => r.forEach((o) => o());
}, Lo = (t) => {
  if (!t?.classList?.contains?.("native-portrait-optimized"))
    return t?.classList?.add?.("native-portrait-optimized"), Nn(() => {
      const e = dr?.[fr()] ?? 0;
      t.orient = e, t.setAttribute?.("orient", String(e)), t.style?.setProperty?.("--orient", String(e));
    });
};
typeof document < "u" && (Mt(), document.readyState === "loading" && document.addEventListener("DOMContentLoaded", () => Mt(), { once: !0 }));
var vt = null, hn = !1, Mn = () => {
  if (hn) return vt;
  hn = !0;
  try {
    if (typeof OffscreenCanvas == "function") vt = new OffscreenCanvas(1, 1).getContext("2d");
    else if (typeof document < "u" && typeof document.createElement == "function") {
      const t = document.createElement("canvas");
      t.width = 1, t.height = 1, vt = t.getContext("2d");
    }
  } catch {
    vt = null;
  }
  return vt;
}, kn = (t, e) => {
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
}, pr = (t, e) => {
  const n = Mn();
  if (n) {
    kn(e, n);
    try {
      return n.measureText(t);
    } catch {
    }
  }
  return { width: null };
}, Po = (t) => {
  const e = t.value.slice(0, t.selectionEnd || 0);
  return pr(e, t);
}, mr = (t, e) => {
  const n = t?.value || "", r = Mn();
  if (r) {
    kn(t, r);
    let o = 0;
    for (let c = 0; c < n.length; c++) {
      if (o = r.measureText(n.slice(0, c))?.width, o == null) return n.length;
      if (o != null && o >= e[0]) return Math.max(c - 1, 0);
    }
  }
  return n.length;
}, Wo = (t, e) => {
  const n = t.getBoundingClientRect(), r = [e[0] - n.left / Ce(), e[1] - n.top / Ce()];
  return mr(t, r);
}, gr = (t, e) => {
  const n = parseInt(t.getAttribute("data-grid-columns") || "", 10), r = parseInt(t.getAttribute("data-grid-rows") || "", 10), o = Bn(e ?? [4, 8]);
  return [Number.isFinite(n) && n > 0 ? n : o[0], Number.isFinite(r) && r > 0 ? r : o[1]];
}, Oo = (t, e, n, r = "floor") => {
  if (!t) return [0, 0];
  const o = t.getBoundingClientRect?.();
  if (!o) return [0, 0];
  const c = gr(t, n?.layout), l = ht(t), u = globalThis.getComputedStyle?.(t), f = parseFloat(u?.paddingLeft) || 0, v = parseFloat(u?.paddingTop) || 0, p = parseFloat(u?.paddingRight) || 0, b = parseFloat(u?.paddingBottom) || 0, g = Math.max(1, (o.width || t.clientWidth || 1) - f - p), m = Math.max(1, (o.height || t.clientHeight || 1) - v - b), y = [(e?.[0] || 0) - o.left - f, (e?.[1] || 0) - o.top - v];
  return $n(y, [g, m], c, l, {
    mode: r,
    redirect: {
      item: n?.item,
      list: n?.list,
      items: n?.items
    }
  });
}, Vo = (t) => Fn(t, Zn), Ho = (t) => Kn(t, qn), zo = (t = 100, e = 0.05, n = 8) => {
  const r = [];
  for (let u = 0; u < t; u++) r.push(u / t);
  const o = (u) => `calc(${u}rad * pi * 2)`, c = (u) => `calc(calc(cos(calc(var(--clip-freq, 8) * ${o(u)})) * 0.5 + 0.5) * var(--clip-amplitude, 0))`, l = (u) => [`calc(calc(0.5 + calc(cos(${o(u)}) * calc(0.5 - ${c(u)}))) * var(--icon-size, 100%))`, `calc(calc(0.5 + calc(sin(${o(u)}) * calc(0.5 - ${c(u)}))) * var(--icon-size, 100%))`];
  return {
    "--clip-amplitude": e,
    "--clip-freq": n,
    "--clip-path": `polygon(${r.map((u) => l(u).join(" ")).join(", ")})`
  };
}, yr = /* @__PURE__ */ Symbol.for("dom.ts@onBorderObserve"), wt = globalThis[yr] ??= /* @__PURE__ */ new WeakMap(), br = /* @__PURE__ */ Symbol.for("dom.ts@onContentObserve"), xt = globalThis[br] ??= /* @__PURE__ */ new WeakMap(), Ht = (t) => (typeof t?.current == "object" && (t = t?.element ?? t?.current ?? (typeof t?.self == "object" ? t?.self : null) ?? t), t), ie = (t, e = "*") => typeof t != "string" ? e : t.trim() || e, St = (t, e) => {
  if (!t || typeof t.querySelectorAll != "function") return [];
  const n = ie(e, "");
  if (!n) return [];
  try {
    return Array.from(t.querySelectorAll(n) || []);
  } catch {
    return [];
  }
}, Re = (t, e) => {
  if (!t || typeof t.matches != "function") return !1;
  const n = ie(e, "");
  if (!n) return !1;
  try {
    return !!t.matches(n);
  } catch {
    return !1;
  }
}, jo = (t, e) => {
  if (!xt.has(t = Ht(t))) {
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
}, Do = (t, e) => {
  if (!wt.has(t = Ht(t))) {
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
}, Io = (t, e, n) => {
  if (typeof t?.selector == "string") return An(t, t?.selector, e, n);
  const r = new Set((e.split(",") || [e]).map((c) => c.trim())), o = new MutationObserver((c, l) => {
    for (const u of c) u.attributeName && r.has(u.attributeName) && n(u, l);
  });
  return (t?.element ?? t) instanceof Node && o.observe(t = Ht(t), {
    attributes: !0,
    attributeOldValue: !0,
    attributeFilter: [...r]
  }), r.forEach((c) => n({
    target: t,
    type: "attributes",
    attributeName: c,
    oldValue: t?.getAttribute?.(c)
  }, o)), o;
}, An = (t, e, n, r) => {
  const o = ie(e), c = new Set([...n.split(",") || [n]].map((u) => u.trim())), l = new MutationObserver((u, f) => {
    for (const v of u) if (v.type == "childList") {
      const p = Array.from(v.addedNodes) || [], b = Array.from(v.removedNodes) || [];
      p.push(...Array.from(v.addedNodes || []).flatMap((g) => St(g, o))), b.push(...Array.from(v.removedNodes || []).flatMap((g) => St(g, o))), [...new Set(p)].filter((g) => Re(g, o))?.map?.((g) => {
        c.forEach((m) => {
          (g?.parentNode ?? g?.host ?? g?.getRootNode?.()) && r({
            target: g,
            type: "attributes",
            attributeName: m,
            oldValue: g?.getAttribute?.(m)
          }, f);
        });
      });
    } else Re(v.target, o) && v.attributeName && c.has(v.attributeName) && r(v, f);
  });
  return l.observe(t = Ht(t), {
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
}, vr = (t, e = "*", n = (r, o) => {
}) => {
  const r = ie(e), o = (m) => {
    const y = Array.from(m || []) || [];
    return y.push(...Array.from(m || []).flatMap((x) => St(x, r))), [...Array.from(new Set(y).values())].filter((x) => Re(x, r));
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
  c = new WeakRef(b), (t?.element ?? t) instanceof Node && b.observe(t = Ht(t), {
    childList: !0,
    subtree: !0
  });
  const g = St(t, r);
  return g.length > 0 && n?.({
    addedNodes: g,
    removedNodes: []
  }, b), b;
}, Tn = /* @__PURE__ */ new WeakMap(), wr = (t, e, n) => (new WeakRef(t), e.has(n) || e.add(n), t), _o = (t, e) => {
  if (t) {
    if (e) {
      const n = Tn.getOrInsert(t, /* @__PURE__ */ new Set());
      [...e?.values?.() || []].map((r) => wr(t, n, r));
    }
    return t;
  }
}, xr = /* @__PURE__ */ Symbol.for("dom.ts@namedStoreMaps"), Tt = globalThis[xr] ??= /* @__PURE__ */ new Map(), Er = (t, e) => {
  const n = [...t.entries() || []];
  return new Map(n?.map?.(([r, o]) => [r, o?.get?.(e)])?.filter?.(([r, o]) => !!o) || []);
}, Sr = (t) => (typeof t == "object" || typeof t == "function") && t != null, Cr = (t, e, n) => {
  if (!Sr(t) && t != null) return t;
  let r = Tt.get(e);
  return r || (r = /* @__PURE__ */ new WeakMap(), Tt.set(e, r)), !r.has(t) && t != null && r.set(t, n), t;
}, Bo = (t, e) => {
  if (!(!t || !e)) {
    for (const [n, r] of e.entries()) Cr(t, n, r);
    return t;
  }
}, L = globalThis;
function G(t, e) {
  const n = Symbol.for(t);
  return L[n] ??= e();
}
function ze() {
  return typeof document < "u" && typeof Element < "u" && typeof Attr < "u" && typeof MutationObserver < "u";
}
function Rn() {
  if (!ze()) throw new Error("Custom Attributes require a browser DOM.");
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
function Ln(t) {
  return /^[a-z][^A-Z\t\n\f\r \0/=>]*$/.test(t) && t.includes("-") && !/^(aria-|data-|xml|xlink)/.test(t) && t !== "accept-charset" && t !== "http-equiv";
}
function se(t) {
  if (!Ln(t)) throw Y(`Invalid custom attribute name: ${t}`, "SyntaxError");
}
function I(t) {
  return t.nodeType === 1;
}
function ct(t) {
  return t.namespaceURI === "http://www.w3.org/1999/xhtml";
}
function ye(t) {
  return t.nodeType === 11 && "host" in t;
}
var Rt = G("dom.ts@boundMixinSet", () => /* @__PURE__ */ new WeakMap()), Le = G("dom.ts@mixinElements", () => /* @__PURE__ */ new WeakMap()), ft = G("dom.ts@mixinRegistry", () => /* @__PURE__ */ new Map()), X = G("dom.ts@mixinNamespace", () => /* @__PURE__ */ new WeakMap()), E = G("dom.ts@mixins2.engine", () => ({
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
function* be(t) {
  const e = [t];
  for (; e.length; ) {
    const n = e.pop();
    I(n) && (yield n);
    for (let r = n.lastChild; r; r = r.previousSibling) e.push(r);
  }
}
function Nr(t) {
  const e = /* @__PURE__ */ new Set();
  for (const n of t?.sources ?? []) typeof n == "object" && n.nodeType === 2 && e.add(n);
  return e;
}
function Pn(t, e, n) {
  const r = e ? E.bindings.get(t)?.get(e) : void 0, o = Nr(r);
  return n ??= o.values().next().value ?? r?.lastAttribute, {
    storeSet: Er(Tt, t),
    mixinSet: Rt.get(t),
    behaviorSet: Tn.get(t),
    attribute: n,
    attributes: o,
    value: n?.value,
    signal: r?.controller?.signal
  };
}
function Mr(t, e) {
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
      Pn(t, e, r),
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
        let u = Le.get(e);
        if (u || Le.set(e, u = /* @__PURE__ */ new WeakSet()), c) {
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
      r === 31 && (ee(/* @__PURE__ */ new Error("A mixin repeatedly changed its own binding during lifecycle delivery.")), pt(t));
    }
  } finally {
    n.reconciling = !1;
  }
  !n.sources.size && !n.connected && E.bindings.get(t)?.delete(e);
}
function Pt(t, e, n) {
  const r = Mr(t, e);
  r.sources.add(n), typeof n == "object" && n.nodeType === 2 && (r.lastAttribute = n), Lt(t, e, r);
}
function lt(t, e, n) {
  const r = E.bindings.get(t)?.get(e);
  r && (r.sources.delete(n), Lt(t, e, r));
}
function pt(t) {
  E.pending.add(t), E.queued || (E.queued = !0, queueMicrotask(() => {
    E.queued = !1, Pe();
  }));
}
function Pe() {
  if (!E.processing) {
    E.processing = !0;
    try {
      const t = [...E.pending];
      E.pending.clear();
      for (const e of t) dt(() => mt(e));
    } finally {
      E.processing = !1;
    }
  }
}
function je(t) {
  return new Set((t.getAttribute("data-mixin") ?? "").split(/\s+/).filter(Boolean));
}
function Wn(t, e) {
  const n = [...e].join(" ");
  n ? t.getAttribute("data-mixin") !== n && t.setAttribute("data-mixin", n) : t.hasAttribute("data-mixin") && t.removeAttribute("data-mixin");
}
function mt(t) {
  const e = /* @__PURE__ */ new Set();
  for (const n of je(t)) {
    const r = ft.get(n);
    r && e.add(r);
  }
  for (const [n, r] of [...E.bindings.get(t) ?? []]) r.sources.has(E.dataSource) && !e.has(n) && lt(t, n, E.dataSource);
  for (const n of e) Pt(t, n, E.dataSource);
  for (const [n, r] of [...E.bindings.get(t) ?? []]) Lt(t, n, r);
  return t;
}
function kr(t, e) {
  return mt(t);
}
function Ar(t, e) {
  for (const n of t) e ? kr(n, e) : mt(n);
}
function $o(t) {
  for (const e of F) Ar(_(e), t);
}
function Tr(t, e, n) {
  n && !Rt.has(t) && Rt.set(t, n);
  const r = X.get(e) ?? e.name;
  if (r) {
    const o = je(t);
    o.add(r), Wn(t, o);
  }
  return Pt(t, e, E.manualSource), mt(t), t;
}
function Fo(t, e, n = !0) {
  if (n) {
    const r = X.get(e) ?? e.name;
    if (r) {
      const o = je(t);
      o.delete(r), Wn(t, o);
    }
  }
  return lt(t, e, E.manualSource), mt(t);
}
function qo(t, e) {
  if (!t) return t;
  const n = e instanceof Map ? e.values() : e ?? [];
  for (const r of n) Tr(t, r);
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
  for (const c of F) for (const l of _(c)) pt(l);
  return e;
}
function Zo(t) {
  const e = ft.get(t);
  if (!e) return !1;
  ft.delete(t), X.get(e) === t && X.delete(e);
  for (const n of F) for (const r of _(n)) pt(r);
  return !0;
}
var Ko = G("dom.ts@mixins2.nameRegistryF", () => typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry(() => {
}));
function ve(t, e) {
  typeof t == "function" && e.push(t);
}
function Nt(t) {
  for (const e of _(t)) {
    const n = Ct(e);
    n && !F.has(n) && ce(n), pt(e);
  }
}
function On(t) {
  for (const e of t)
    if (e.type === "attributes" && I(e.target) && pt(e.target), e.type === "childList") {
      for (const n of e.removedNodes) Nt(n);
      for (const n of e.addedNodes) Nt(n);
    }
}
function ce(t = typeof document < "u" ? document : null) {
  if (!t) return;
  if (Rn(), F.has(t)) return t;
  F.add(t);
  const e = [], n = new MutationObserver(On);
  E.watches.set(t, {
    observer: n,
    disposers: e
  }), n.observe(t, {
    childList: !0,
    subtree: !0,
    attributes: !0
  }), ve(An(t, "*", "data-mixin", (r) => {
    I(r.target) && pt(r.target);
  }), e), ve(vr(t, "[data-mixin]", (r) => {
    for (const o of r.removedNodes) Nt(o);
    for (const o of r.addedNodes) Nt(o);
  }), e);
  try {
    ve(Un(t), e);
  } catch (r) {
    console.warn(r);
  }
  return rt.runtime?.observeRoot(t), Nt(t), t;
}
function Uo(t) {
  const e = E.watches.get(t);
  if (e) {
    e.observer.disconnect();
    for (const n of e.disposers) dt(n);
    E.watches.delete(t);
  }
  return F.delete(t);
}
var De = class {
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
    return Pn(t, this);
  }
  get elements() {
    return Le.get(this);
  }
  get storage() {
    return Tt.get(this.name ?? "");
  }
  get name() {
    return X.get(this);
  }
}, rt = G("dom.ts@mixins2.attributePolyfill", () => ({}));
function Rr() {
  return typeof L.CustomAttributeRegistry == "function" && L.customAttributes != null && typeof L.customAttributes.define == "function";
}
function Yo() {
  return !!rt.runtime && L.CustomAttributeRegistry === rt.runtime.Registry;
}
function zt() {
  if (Rn(), Rr()) return L.customAttributes;
  if (L.CustomAttributeRegistry != null || L.customAttributes != null) throw new Error("A partial Custom Attributes API is installed; refusing to overwrite it.");
  const t = Wr();
  rt.runtime = t;
  for (const e of F) t.observeRoot(e);
  return ce(document), t.registry;
}
function Ie() {
  return zt();
}
function Xo() {
  return zt(), new L.CustomAttributeRegistry();
}
function Lr() {
  return zt(), L.Attr;
}
function Pr(t, e = {}) {
  zt();
  const n = e.document ?? document;
  return n.createAttribute.call(n, t, { customAttributeRegistry: e.registry });
}
function Wr() {
  const t = L.Attr, e = Document.prototype, n = Element.prototype, r = e.createAttribute, o = e.createAttributeNS, c = e.createElement, l = e.createElementNS, u = e.importNode, f = n.attachShadow, v = Object.getOwnPropertyDescriptor(Element.prototype, "attributes"), p = v.get, b = /* @__PURE__ */ Symbol("already constructed"), g = [
    "connectedCallback",
    "disconnectedCallback",
    "connectedMoveCallback",
    "adoptedCallback",
    "attributeChangedCallback"
  ], m = /* @__PURE__ */ new WeakMap(), y = /* @__PURE__ */ new WeakMap(), x = /* @__PURE__ */ new WeakMap(), C = /* @__PURE__ */ new WeakMap(), O = /* @__PURE__ */ new WeakMap(), q = /* @__PURE__ */ new Map(), B = /* @__PURE__ */ new WeakMap(), J = /* @__PURE__ */ new WeakSet(), $ = /* @__PURE__ */ new WeakMap();
  let ue = !1, Q;
  function V(s) {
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
  function Be(s) {
    return s && !V(s).scoped ? s : null;
  }
  function $e(s) {
    return s.nodeType === 11 && !ye(s);
  }
  function M(s) {
    if (s.nodeType === 9) return y.get(s) ?? null;
    if (y.has(s)) {
      const a = y.get(s);
      if (x.get(s) === s.ownerDocument || a && V(a).scoped) return a;
      const d = s.parentNode, h = Be(!I(s) || a || !d || $e(d) ? M(s.ownerDocument) : M(d));
      return Z(s, h), h;
    }
    let i = null;
    if (I(s)) {
      const a = s.parentNode;
      i = a && !$e(a) ? M(a) : s.ownerDocument === document ? Q : null;
    } else ye(s) && (i = s.ownerDocument === document ? Q : null);
    return i && Z(s, i), i;
  }
  function Fe(s, i, a) {
    return s && i === null ? V(s).byName.get(a) : void 0;
  }
  function ot(s, i) {
    if (typeof s != "object" || s === null) return;
    const a = s.customAttributeRegistry;
    if (a === void 0 || i && a === null) return a;
    if (a === null || !m.has(a)) throw new TypeError(`customAttributeRegistry must be a registry${i ? " or null" : ""}`);
    return a;
  }
  function it(s, i) {
    if (s && !V(s).scoped && M(i) !== s) throw Y("A global registry can only be used with its own document.", "NotSupportedError");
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
  function qe(s, i) {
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
  function Hn(s, i) {
    const a = O.get(s);
    a?.get(i.localName) === i && a.delete(i.localName), a && !a.size && (O.delete(s), $.get(s)?.disconnect(), $.delete(s));
  }
  function Ze(s, i, a, d) {
    const h = i.constructor, w = q.get(h);
    i.stack.push(s), q.set(h, a);
    try {
      if (new h() !== s) throw new TypeError("Constructor returned a different attribute.");
      d?.();
    } finally {
      w ? q.set(h, w) : q.delete(h), i.stack.pop();
    }
  }
  function zn(s, i, a) {
    const { ownerDocument: d, localName: h, namespaceURI: w, prefix: k } = s, N = {
      state: "custom",
      definition: i,
      connected: !1,
      document: d
    };
    C.set(s, N);
    try {
      Ze(s, i, a, () => {
        if (s.ownerElement !== null || s.ownerDocument !== d || s.localName !== h || s.namespaceURI !== w || s.prefix !== k || s.value !== "") throw Y("An attribute constructor must leave the Attr unattached and empty.", "NotSupportedError");
      });
    } catch (T) {
      N.state = "failed", N.definition = null, ee(T);
    }
  }
  function Ke(s, i, a, d) {
    if (C.has(s) || !s.ownerElement) return;
    const h = {
      state: "precustomized",
      definition: i,
      connected: !1,
      document: s.ownerElement.ownerDocument
    };
    C.set(s, h);
    try {
      Ze(s, i, a);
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
    if (!a || !ct(a) || C.has(s)) return;
    const d = M(a), h = Fe(d, s.namespaceURI, s.localName);
    d && h && Ke(s, h, d, i);
  }
  class jn {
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
      if (ct(i))
        for (const a of Array.from(p.call(i))) {
          const d = a.localName;
          if (a.namespaceURI !== null || this.addedLater(i, d)) continue;
          const h = C.get(a);
          if (!h) {
            i.isConnected && It(a, this.valueAfter(i, d) ?? a.value);
            continue;
          }
          h.state === "custom" && (O.get(i)?.get(d) !== a ? (Dt(i, a), de(a, h, i.ownerDocument), z(a, "attributeChangedCallback", [null, this.valueAfter(i, d) ?? a.value])) : (Dt(i, a), de(a, h, i.ownerDocument)), a.ownerElement === i && (i.isConnected ? le(a, h) : qe(a, h)));
        }
    }
    attribute(i, a, d) {
      if (!ct(i)) return;
      const h = O.get(i)?.get(a), w = i.getAttributeNodeNS(null, a);
      if (h && h === w) {
        z(h, "attributeChangedCallback", [d, this.valueAfter(i, a)]);
        return;
      }
      if (h) {
        Hn(i, h);
        const T = C.get(h);
        z(h, "attributeChangedCallback", [d, null]), qe(h, T);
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
    new jn(s).run(s);
  }
  const Ue = new MutationObserver(_t);
  function K(s) {
    J.has(s) || (J.add(s), Ue.observe(s, {
      childList: !0,
      subtree: !0,
      attributes: !0,
      attributeOldValue: !0
    }), (s.nodeType === 9 || s.nodeType === 11 || I(s)) && ce(s));
  }
  function Bt() {
    const s = Ue.takeRecords();
    s.length && _t(s);
  }
  class st {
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
      const d = V(this);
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
          const P = N[T];
          if (P !== void 0 && typeof P != "function") throw new TypeError(`${T} must be a function`);
          P && (h[T] = P);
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
        const P = Ct(T);
        P && K(P);
        const j = T.getAttributeNodeNS(null, i);
        j && ct(T) && M(T) === this && Ke(j, w, this, j.value);
      }
      const k = d.pending.get(i);
      k && (d.pending.delete(i), k.resolve(a));
    }
    get(i) {
      return V(this).byName.get(String(i))?.constructor;
    }
    getName(i) {
      if (typeof i != "function") throw new TypeError("constructor must be a function");
      return V(this).byConstructor.get(i)?.name ?? null;
    }
    whenDefined(i) {
      const a = V(this);
      if (i = String(i), !Ln(i)) return Promise.reject(Y(`Invalid custom attribute name: ${i}`, "SyntaxError"));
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
      if (V(this), !(i instanceof Node)) throw new TypeError("root must be a current-realm Node");
      Bt();
      for (const a of _(i))
        if (M(a) === this)
          for (const d of Array.from(p.call(a))) It(d);
    }
    initialize(i) {
      const a = V(this);
      if (!(i instanceof Node)) throw new TypeError("root must be a current-realm Node");
      Bt();
      const d = i.nodeType === 9;
      if (!a.scoped && (d || M(jt(i)) !== this)) throw Y("A global registry can only initialize its own document nodes.", "NotSupportedError");
      (d || ye(i)) && !M(i) && Z(i, this);
      const h = jt(i);
      a.scoped && a.documents.add(h), K(h), K(i);
      for (const w of be(i))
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
  ]) Object.defineProperty(st.prototype, s, {
    ...Object.getOwnPropertyDescriptor(st.prototype, s),
    enumerable: !0
  });
  Object.defineProperty(st.prototype, Symbol.toStringTag, {
    value: "CustomAttributeRegistry",
    configurable: !0
  }), ue = !0, Q = new st(), ue = !1, y.set(document, Q);
  function gt() {
    const s = new.target;
    if (!s || s === gt) throw new TypeError("Illegal Attr constructor");
    const i = V(q.get(s) ?? Q).byConstructor.get(s);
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
  Object.defineProperty(gt, "prototype", {
    value: t.prototype,
    writable: !1
  }), Object.setPrototypeOf(gt, Object.getPrototypeOf(t)), Object.defineProperty(t.prototype, "constructor", {
    value: gt,
    writable: !0,
    configurable: !0
  }), L.Attr = gt, L.CustomAttributeRegistry = st, Object.defineProperty(globalThis, "customAttributes", {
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
  function Ye(s, i, a) {
    a === void 0 && (a = M(s));
    const d = Fe(a, i.namespaceURI, i.localName);
    return a && d && zn(i, d, a), i;
  }
  e.createAttribute = function(s, i = {}) {
    const a = ot(i, !0);
    return it(a, this), Ye(this, r.call(this, s), a);
  }, e.createAttributeNS = function(s, i, a = {}) {
    const d = ot(a, !0);
    return it(d, this), Ye(this, o.call(this, s, i), d);
  }, e.createElement = function(s, i) {
    const a = ot(i, !0);
    it(a, this);
    const d = c.call(this, s, i);
    return Z(d, a === void 0 ? M(this) : a), d;
  }, e.createElementNS = function(s, i, a) {
    const d = ot(a, !0);
    it(d, this);
    const h = l.call(this, s, i, a);
    return Z(h, d === void 0 ? M(this) : d), h;
  }, e.importNode = function(s, i = !1) {
    const a = ot(i, !1);
    it(a, this);
    const d = typeof i == "boolean" ? i : !!i.deep, h = u.call(this, s, d), w = a ?? M(this), k = Be(M(this)), N = [...be(s)];
    return [...be(h)].forEach((T, P) => {
      const j = N[P] && M(N[P]) || w;
      Z(T, j && !V(j).scoped ? k : j);
    }), h;
  }, n.attachShadow = function(s) {
    const i = ot(s, !0);
    it(i, this.ownerDocument);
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
      if (w && d.isConnected && k === jt(d)) for (const T of _(d)) for (const P of Array.from(p.call(T))) {
        const j = C.get(P);
        j?.state === "custom" && j.connected && z(P, "connectedMoveCallback");
      }
      return N;
    });
  }
  function Xe(s, i) {
    if (C.get(i)?.definition && !ct(s)) throw Y("Custom attributes are supported only on HTML elements.", "NotSupportedError");
  }
  function Ge(s, i, a) {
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
      Xe(this, a);
      const d = i.call(this, a);
      return Ge(this, a, d), d;
    };
  }
  const Je = NamedNodeMap.prototype;
  for (const s of ["setNamedItem", "setNamedItemNS"]) {
    const i = Je[s];
    Je[s] = function(a) {
      const d = B.get(this);
      d && Xe(d, a);
      const h = i.call(this, a);
      return d && Ge(d, a, h), h;
    };
  }
  const Qe = {
    registry: Q,
    Registry: st,
    observeRoot: K,
    flush: Bt
  };
  rt.runtime = Qe, K(document);
  for (const s of _(document)) {
    const i = Ct(s);
    i && K(i);
  }
  return Qe;
}
var Wt = G("dom.ts@mixins2.bridges", () => ({
  byRegistry: /* @__PURE__ */ new WeakMap(),
  fromAttribute: /* @__PURE__ */ new WeakMap()
}));
function Or(t, e, n = {}) {
  se(t);
  const r = n.registry ?? Ie();
  let o = Wt.byRegistry.get(r);
  o || Wt.byRegistry.set(r, o = /* @__PURE__ */ new Map());
  const c = o.get(t);
  if (c) {
    if (c.mixin !== e) throw new Error(`Attribute bridge conflict: ${t}`);
    return c.constructor;
  }
  if (r.get(t)) throw new Error(`Attribute already defined: ${t}`);
  const l = Lr(), u = /* @__PURE__ */ new WeakMap();
  function f(p) {
    const b = u.get(p)?.deref(), g = p.ownerElement;
    return g ? (b && b !== g && lt(b, e, p), u.set(p, new WeakRef(g)), g) : b;
  }
  class v extends l {
    connectedCallback() {
      const b = f(this);
      b && this.ownerElement === b && Pt(b, e, this);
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
      m && (g !== null && this.ownerElement === m && Pt(m, e, this), et(m, e, "attributeChangedCallback", this, b, g), g === null && lt(m, e, this));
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
function Go(t, e, n = {}) {
  const r = n.attributeName ?? t;
  se(r);
  const o = n.registry ?? Ie(), c = Wt.byRegistry.get(o)?.get(r);
  if (o.get(r) && (!c || c.mixin !== e)) throw new Error(`Attribute already defined: ${r}`);
  return ae(t, e), {
    mixin: e,
    attribute: Or(r, e, { registry: o })
  };
}
function Jo(t, e, n = {}) {
  const r = n.attributeName ?? t;
  se(r);
  const o = n.registry ?? Ie();
  let c = Wt.fromAttribute.get(o);
  c || Wt.fromAttribute.set(o, c = /* @__PURE__ */ new Map());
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
    if (!b || !ct(b)) return;
    if (b.customAttributeRegistry !== o) throw new Error(`The element's registry does not own ${r}; initialize its scope first.`);
    if (o.upgrade(b), b.hasAttributeNS(null, r)) return;
    const g = Pr(r, {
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
function Qo(t, ...e) {
  const n = [...new Set(e)];
  for (const c of n) if (!c || typeof c != "object" && typeof c != "function") throw new TypeError("mergeMixins expects mixin objects.");
  const r = /* @__PURE__ */ new WeakMap(), o = {
    connect(c) {
      const l = c.deref();
      if (!l) return;
      const u = {};
      r.set(l, u);
      for (const f of n) Pt(l, f, u);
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
function Vr() {
  if (ze()) {
    rt.runtime?.flush();
    for (const { observer: t } of E.watches.values()) On(t.takeRecords());
    Pe();
    for (const t of F) for (const e of _(t)) mt(e);
    rt.runtime?.flush(), Pe();
  }
}
async function ti() {
  for (let t = 0; t < 4; t++)
    await Promise.resolve(), Vr();
}
ze() && (zt(), ce(document));
var ei = (t, e, n) => {
  const r = n;
  Vt(n) && (n = n.value);
  const o = (n = We(n)) != null && n !== !1;
  return Ot(r, () => {
    t instanceof HTMLInputElement ? t.hidden = !o : o ? t?.removeAttribute?.("data-hidden") : t?.setAttribute?.("data-hidden", "");
  }), t;
}, ni = (t, e, n) => {
  if (!(e = typeof e == "string" ? mn(e) : e) || !t || [
    "style",
    "dataset",
    "attributeStyleMap",
    "styleMap",
    "computedStyleMap"
  ].indexOf(e || "") != -1) return t;
  const r = n;
  return Vt(n) && (n = n.value), t?.[e] === n || t?.[e] !== n && Ot(r, () => {
    n != null ? t[e] = n : delete t[e];
  }), t;
}, ri = (t, e, n) => {
  const r = t?.dataset;
  if (!e || !t || !r) return t;
  const o = n;
  return Vt(n) && (n = n?.value), e = mn(e), r?.[e] === (n = We(n)) || (n == null || n === !1 ? delete r[e] : Ot(o, () => {
    typeof n != "object" && typeof n != "function" ? r[e] = String(n) : delete r[e];
  })), t;
}, Hr = (t, e) => t.style.removeProperty(pn(e)), oi = (t, e, n) => {
  const r = t?.style;
  return !e || typeof e != "string" || !t || !r || Ot(n, () => {
    In(n) || Vt(n) || _n(n) ? Et(t, e, n) : n == null && Hr(t, e);
  }), t;
}, ii = (t, e, n) => {
  if (!e || !t) return t;
  const r = n;
  return Vt(n) && (n = n.value), e = pn(e), t?.getAttribute?.(e) === (n = We(n)) || Ot(r, () => {
    typeof n != "object" && typeof n != "function" && n != null && (typeof n != "boolean" || n == !0) ? t?.setAttribute?.(e, String(n)) : t?.removeAttribute?.(e);
  }), t;
};
function we(t, e) {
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
}, xe = {
  start: "junction-drag:start",
  move: "junction-drag:move",
  end: "junction-drag:end"
}, Ee = {
  start: "junction-resize:start",
  move: "junction-resize:move",
  end: "junction-resize:end"
}, zr = /* @__PURE__ */ Symbol.for("dom.ts@mixinDisposers"), ne = globalThis[zr] ??= /* @__PURE__ */ new WeakMap(), R = (t, e, n) => {
  const r = ne.get(t) ?? /* @__PURE__ */ new Map(), o = r.get(e) ?? [];
  o.push(n), r.set(e, o), ne.set(t, r);
}, _e = (t, e) => {
  const n = ne.get(t), r = n?.get(e);
  if (r) {
    for (const o of r) try {
      o();
    } catch {
    }
    n.delete(e), n.size === 0 && ne.delete(t);
  }
}, at = (t, e) => {
  const n = globalThis.getComputedStyle?.(t)?.getPropertyValue?.(e)?.trim?.() ?? "", r = parseFloat(n);
  return Number.isFinite(r) ? r : 0;
}, Vn = (t, e, n) => {
  const r = t.getAttribute(e)?.trim();
  if (!r) return n;
  const o = t.querySelector(r);
  return o instanceof HTMLElement ? o : n;
}, jr = class extends De {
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
      const y = we(c, l);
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
      const x = we(c, l);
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
      const x = we(c, l);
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
    return e && _e(e, "ui-junction-select"), this;
  }
}, Dr = class extends De {
  constructor() {
    super("ui-junction-drag");
  }
  connect(t) {
    const e = t?.deref?.();
    if (!e) return this;
    Et(e, "--jx-drag-x", at(e, "--jx-drag-x")), Et(e, "--jx-drag-y", at(e, "--jx-drag-y"));
    const n = e.style.transform;
    (!e.style.transform || e.style.transform === "none") && (e.style.transform = "translate3d(calc(var(--jx-drag-x, 0) * 1px), calc(var(--jx-drag-y, 0) * 1px), 0)");
    const r = Vn(e, "data-junction-drag-handle", e);
    let o = !1, c = 0, l = 0, u = 0, f = 0;
    const v = (g) => {
      g.button === 0 && (g.target !== r && !r.contains(g.target) || (o = !0, c = g.clientX, l = g.clientY, u = at(e, "--jx-drag-x"), f = at(e, "--jx-drag-y"), r.setPointerCapture(g.pointerId), e.dispatchEvent(new CustomEvent(xe.start, {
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
      Et(e, "--jx-drag-x", x), Et(e, "--jx-drag-y", C), e.dispatchEvent(new CustomEvent(xe.move, {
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
        e.dispatchEvent(new CustomEvent(xe.end, {
          bubbles: !0,
          detail: {
            host: e,
            x: at(e, "--jx-drag-x"),
            y: at(e, "--jx-drag-y")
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
    return e && _e(e, "ui-junction-drag"), this;
  }
}, Ir = class extends De {
  constructor() {
    super("ui-junction-resize");
  }
  connect(t) {
    const e = t?.deref?.();
    if (!e) return this;
    const n = Vn(e, "data-junction-resize-handle", e);
    let r = !1, o = 0, c = 0, l = 0, u = 0;
    const f = Math.max(120, parseFloat(e.getAttribute("data-junction-resize-min-w") || "") || 120), v = Math.max(80, parseFloat(e.getAttribute("data-junction-resize-min-h") || "") || 80), p = (m) => {
      m.button === 0 && (m.target !== n && !n.contains(m.target) || (r = !0, o = m.clientX, c = m.clientY, l = e.offsetWidth, u = e.offsetHeight, n.setPointerCapture(m.pointerId), e.dispatchEvent(new CustomEvent(Ee.start, {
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
      e.style.width = `${y}px`, e.style.height = `${x}px`, e.dispatchEvent(new CustomEvent(Ee.move, {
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
        e.dispatchEvent(new CustomEvent(Ee.end, {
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
    return e && _e(e, "ui-junction-resize"), this;
  }
};
new jr();
new Dr();
new Ir();
export {
  De as DOMMixin,
  Dr as JunctionDragMixin,
  Ir as JunctionResizeMixin,
  jr as JunctionSelectMixin,
  $t as MATCH,
  go as MOC,
  Se as MOCElement,
  Ur as RAFBehavior,
  so as REGEX,
  Yr as ROOT,
  zo as WavyShapedCircle,
  $r as __exportProperties,
  en as __registeredCssProperties,
  S as addEvent,
  lo as addEvents,
  fo as addEventsList,
  ce as addRoot,
  Ho as animateHide,
  Vo as animateShow,
  zt as apply,
  ke as availSize,
  So as bbh,
  Eo as bbw,
  wr as bindBehavior,
  Tr as bindMixins,
  Cr as bindStore,
  Yt as borderBoxHeight,
  Ut as borderBoxWidth,
  Tn as boundBehaviors,
  Rt as boundMixinSet,
  No as cbh,
  Co as cbw,
  vo as changeZoom,
  To as classes,
  mr as computeCaretPosition,
  Wo as computeCaretPositionFromClient,
  mo as containsOrSelf,
  Gt as contentBoxHeight,
  Xt as contentBoxWidth,
  Pr as createCustomAttribute,
  Xo as createCustomAttributeRegistry,
  ao as createElementVanilla,
  fn as createFixedOverlayViewport,
  Jo as customAttributeToMixin,
  Hr as deleteStyleProperty,
  qr as detectMobile,
  to as doBorderObserve,
  Qr as doContentObserve,
  or as ensureViewportInteractiveWidgetOverlay,
  Ro as ensureViewportTracking,
  Mt as ensureVirtualKeyboardOverlay,
  Lo as fixOrientToScreen,
  wo as fixedClientZoom,
  Vr as flushMixins,
  Cn as getAvailSize,
  xo as getBoundingOrientRect,
  fr as getCorrectOrientation,
  Lr as getCustomAttributeBase,
  Ie as getCustomAttributes,
  Pn as getElementRelated,
  po as getEventTarget,
  Gn as getOffsetParent,
  Zr as getOffsetParentChain,
  Er as getStoresOfElement,
  bo as getZoom,
  ii as handleAttribute,
  ri as handleDataset,
  ei as handleHidden,
  ni as handleProperty,
  oi as handleStyleChange,
  fe as hasParent,
  no as html,
  uo as includeSelf,
  io as indexOf,
  kn as initTextStyle,
  co as isElement,
  yo as isInFocus,
  Fr as isMobile,
  Kr as isNearlyIdentity,
  Yo as isPolyfilled,
  Rr as isSupported,
  Ln as isValidCustomAttributeName,
  oo as isValidParent,
  Jn as makeRAFCycle,
  Po as measureInputInFocus,
  pr as measureText,
  Qo as mergeMixins,
  ne as mixinDisposers,
  Le as mixinElements,
  X as mixinNamespace,
  ft as mixinRegistry,
  Or as mixinToCustomAttribute,
  Ko as nameRegistryF,
  Tt as namedStoreMaps,
  Io as observeAttribute,
  An as observeAttributeBySelector,
  Do as observeBorderBox,
  vr as observeBySelector,
  jo as observeContentBox,
  rn as onBorderObserve,
  on as onContentObserve,
  ht as orientOf,
  dr as orientationNumberMap,
  gn as passiveOpts,
  Mo as readFixedOverlayViewport,
  gr as readLauncherLayoutFromElement,
  Ao as readVirtualKeyboardHeightPx,
  _o as reflectBehaviors,
  qo as reflectMixins,
  Bo as reflectStores,
  Go as registerCrossMixin,
  ae as registerMixin,
  sn as removeEvent,
  ho as removeEvents,
  Uo as removeRoot,
  Oo as resolveGridCellFromClientPoint,
  ko as restoreImeScrollIntoView,
  F as roots,
  Gr as setAttributes,
  Xr as setAttributesIfNull,
  ro as setChecked,
  Jr as setIdleInterval,
  ti as settleMixins,
  Qn as throttleMap,
  Fo as unbindMixins,
  Ce as unfixedClientZoom,
  Zo as unregisterMixin,
  mt as updateAllMixins,
  kr as updateMixinAttributes,
  Ar as updateMixinAttributesAll,
  $o as updateMixinAttributesAllInRoots,
  oe as updateVP,
  eo as url,
  Nn as whenAnyScreenChanges,
  nr as zoomOf,
  er as zoomValues
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiZG9tLmpzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQgeyAkYXZvaWRUcmlnZ2VyLCBjYW1lbFRvS2ViYWIsIGN2dF9jc190b19vcywgaGFzVmFsdWUsIGlzQXJyYXlPckl0ZXJhYmxlLCBpc1ZhbCwgaXNWYWx1ZVVuaXQsIGtlYmFiVG9DYW1lbCwgbm9ybWFsaXplR3JpZExheW91dCwgbm9ybWFsaXplUHJpbWl0aXZlLCByZXNvbHZlTG9jYWxQb2ludFRvR3JpZENlbGwgfSBmcm9tIFwiQGZlc3QtbGliL2NvcmVcIjtcbmltcG9ydCB7IGFwcGVhciwgZGVjb3JIaWRlLCBkZWNvclNob3csIGRpc2FwcGVhciwgb2JzZXJ2ZVN0eWxlVHJlZSwgc2V0U3R5bGVQcm9wZXJ0eSB9IGZyb20gXCJAZmVzdC1saWIvc3R5bGUtbGliXCI7XG5cbmV4cG9ydCAqIGZyb20gXCJAZmVzdC1saWIvc3R5bGUtbGliXCJcblxuLy8gc3JjL2FnYXRlL1Byb3BlcnRpZXMudHNcbnZhciBfX3JlZ2lzdGVyZWRDc3NQcm9wZXJ0aWVzU3ltYm9sID0gU3ltYm9sLmZvcihcImRvbS50c0BfX3JlZ2lzdGVyZWRDc3NQcm9wZXJ0aWVzXCIpO1xudmFyIF9fcmVnaXN0ZXJlZENzc1Byb3BlcnRpZXMgPSBnbG9iYWxUaGlzW19fcmVnaXN0ZXJlZENzc1Byb3BlcnRpZXNTeW1ib2xdID8/PSAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpO1xuW1xuXHR7XG5cdFx0bmFtZTogXCItLXNjcmVlbi13aWR0aFwiLFxuXHRcdHN5bnRheDogXCI8bGVuZ3RoLXBlcmNlbnRhZ2U+XCIsXG5cdFx0aW5oZXJpdHM6IHRydWUsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBweFwiXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIi0tc2NyZWVuLWhlaWdodFwiLFxuXHRcdHN5bnRheDogXCI8bGVuZ3RoLXBlcmNlbnRhZ2U+XCIsXG5cdFx0aW5oZXJpdHM6IHRydWUsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBweFwiXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIi0tdmlzdWFsLXdpZHRoXCIsXG5cdFx0c3ludGF4OiBcIjxsZW5ndGgtcGVyY2VudGFnZT5cIixcblx0XHRpbmhlcml0czogdHJ1ZSxcblx0XHRpbml0aWFsVmFsdWU6IFwiMHB4XCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS12aXN1YWwtaGVpZ2h0XCIsXG5cdFx0c3ludGF4OiBcIjxsZW5ndGgtcGVyY2VudGFnZT5cIixcblx0XHRpbmhlcml0czogdHJ1ZSxcblx0XHRpbml0aWFsVmFsdWU6IFwiMHB4XCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS1jbGlwLWFtcGxcIixcblx0XHRzeW50YXg6IFwiPG51bWJlcj5cIixcblx0XHRpbmhlcml0czogdHJ1ZSxcblx0XHRpbml0aWFsVmFsdWU6IFwiMFwiXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIi0tY2xpcC1mcmVxXCIsXG5cdFx0c3ludGF4OiBcIjxudW1iZXI+XCIsXG5cdFx0aW5oZXJpdHM6IHRydWUsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLWF2YWlsLXdpZHRoXCIsXG5cdFx0c3ludGF4OiBcIjxsZW5ndGgtcGVyY2VudGFnZT5cIixcblx0XHRpbmhlcml0czogdHJ1ZSxcblx0XHRpbml0aWFsVmFsdWU6IFwiMHB4XCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS1hdmFpbC1oZWlnaHRcIixcblx0XHRzeW50YXg6IFwiPGxlbmd0aC1wZXJjZW50YWdlPlwiLFxuXHRcdGluaGVyaXRzOiB0cnVlLFxuXHRcdGluaXRpYWxWYWx1ZTogXCIwcHhcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLXBpeGVsLXJhdGlvXCIsXG5cdFx0c3ludGF4OiBcIjxudW1iZXI+XCIsXG5cdFx0aW5oZXJpdHM6IHRydWUsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjFcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLXBlcmNlbnRcIixcblx0XHRzeW50YXg6IFwiPG51bWJlcj5cIixcblx0XHRpbmhlcml0czogdHJ1ZSxcblx0XHRpbml0aWFsVmFsdWU6IFwiMFwiXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIi0tcGVyY2VudC14XCIsXG5cdFx0c3ludGF4OiBcIjxudW1iZXI+XCIsXG5cdFx0aW5oZXJpdHM6IHRydWUsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLXBlcmNlbnQteVwiLFxuXHRcdHN5bnRheDogXCI8bnVtYmVyPlwiLFxuXHRcdGluaGVyaXRzOiB0cnVlLFxuXHRcdGluaXRpYWxWYWx1ZTogXCIwXCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS1zY3JvbGwtbGVmdFwiLFxuXHRcdHN5bnRheDogXCI8bnVtYmVyPlwiLFxuXHRcdGluaGVyaXRzOiB0cnVlLFxuXHRcdGluaXRpYWxWYWx1ZTogXCIwXCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS1zY3JvbGwtdG9wXCIsXG5cdFx0c3ludGF4OiBcIjxudW1iZXI+XCIsXG5cdFx0aW5oZXJpdHM6IHRydWUsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLWRyYWcteFwiLFxuXHRcdHN5bnRheDogXCI8bGVuZ3RoPlwiLFxuXHRcdGluaGVyaXRzOiBmYWxzZSxcblx0XHRpbml0aWFsVmFsdWU6IFwiMHB4XCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS1kcmFnLXlcIixcblx0XHRzeW50YXg6IFwiPGxlbmd0aD5cIixcblx0XHRpbmhlcml0czogZmFsc2UsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBweFwiXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIi0tZ3JpZC1yXCIsXG5cdFx0c3ludGF4OiBcIjxudW1iZXI+XCIsXG5cdFx0aW5oZXJpdHM6IGZhbHNlLFxuXHRcdGluaXRpYWxWYWx1ZTogXCIwXCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS1ncmlkLWNcIixcblx0XHRzeW50YXg6IFwiPG51bWJlcj5cIixcblx0XHRpbmhlcml0czogZmFsc2UsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLXJlc2l6ZS14XCIsXG5cdFx0c3ludGF4OiBcIjxsZW5ndGg+XCIsXG5cdFx0aW5oZXJpdHM6IGZhbHNlLFxuXHRcdGluaXRpYWxWYWx1ZTogXCIwcHhcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLXJlc2l6ZS15XCIsXG5cdFx0c3ludGF4OiBcIjxsZW5ndGg+XCIsXG5cdFx0aW5oZXJpdHM6IGZhbHNlLFxuXHRcdGluaXRpYWxWYWx1ZTogXCIwcHhcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLXNoaWZ0LXhcIixcblx0XHRzeW50YXg6IFwiPGxlbmd0aD5cIixcblx0XHRpbmhlcml0czogZmFsc2UsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBweFwiXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIi0tc2hpZnQteVwiLFxuXHRcdHN5bnRheDogXCI8bGVuZ3RoPlwiLFxuXHRcdGluaGVyaXRzOiBmYWxzZSxcblx0XHRpbml0aWFsVmFsdWU6IFwiMHB4XCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS1jcy1ncmlkLXJcIixcblx0XHRzeW50YXg6IFwiPG51bWJlcj5cIixcblx0XHRpbmhlcml0czogZmFsc2UsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLWNzLWdyaWQtY1wiLFxuXHRcdHN5bnRheDogXCI8bnVtYmVyPlwiLFxuXHRcdGluaGVyaXRzOiBmYWxzZSxcblx0XHRpbml0aWFsVmFsdWU6IFwiMFwiXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIi0tY3MtcC1ncmlkLXJcIixcblx0XHRzeW50YXg6IFwiPG51bWJlcj5cIixcblx0XHRpbmhlcml0czogZmFsc2UsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLWNzLXAtZ3JpZC1jXCIsXG5cdFx0c3ludGF4OiBcIjxudW1iZXI+XCIsXG5cdFx0aW5oZXJpdHM6IGZhbHNlLFxuXHRcdGluaXRpYWxWYWx1ZTogXCIwXCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS1vcy1ncmlkLXJcIixcblx0XHRzeW50YXg6IFwiPG51bWJlcj5cIixcblx0XHRpbmhlcml0czogZmFsc2UsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLW9zLWdyaWQtY1wiLFxuXHRcdHN5bnRheDogXCI8bnVtYmVyPlwiLFxuXHRcdGluaGVyaXRzOiBmYWxzZSxcblx0XHRpbml0aWFsVmFsdWU6IFwiMFwiXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIi0tcnYtZ3JpZC1yXCIsXG5cdFx0c3ludGF4OiBcIjxudW1iZXI+XCIsXG5cdFx0aW5oZXJpdHM6IGZhbHNlLFxuXHRcdGluaXRpYWxWYWx1ZTogXCIwXCJcblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiLS1ydi1ncmlkLWNcIixcblx0XHRzeW50YXg6IFwiPG51bWJlcj5cIixcblx0XHRpbmhlcml0czogZmFsc2UsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLWNlbGwteFwiLFxuXHRcdHN5bnRheDogXCI8aW50ZWdlcj5cIixcblx0XHRpbmhlcml0czogZmFsc2UsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCItLWNlbGwteVwiLFxuXHRcdHN5bnRheDogXCI8aW50ZWdlcj5cIixcblx0XHRpbmhlcml0czogZmFsc2UsXG5cdFx0aW5pdGlhbFZhbHVlOiBcIjBcIlxuXHR9XG5dLmZvckVhY2goKG9wdGlvbnMpID0+IHtcblx0aWYgKHR5cGVvZiBDU1MgPT0gXCJ1bmRlZmluZWRcIiB8fCB0eXBlb2YgQ1NTPy5yZWdpc3RlclByb3BlcnR5ICE9IFwiZnVuY3Rpb25cIikgcmV0dXJuO1xuXHRjb25zdCBuYW1lID0gU3RyaW5nKG9wdGlvbnM/Lm5hbWUgfHwgXCJcIikudHJpbSgpO1xuXHRpZiAoIW5hbWUgfHwgX19yZWdpc3RlcmVkQ3NzUHJvcGVydGllcy5oYXMobmFtZSkpIHJldHVybjtcblx0dHJ5IHtcblx0XHRDU1M/LnJlZ2lzdGVyUHJvcGVydHk/LihvcHRpb25zKTtcblx0fSBjYXRjaCAoZSkge1xuXHRcdGlmICghKFN0cmluZyhlPy5uYW1lIHx8IFwiXCIpLnRvTG93ZXJDYXNlKCkgPT09IFwiaW52YWxpZG1vZGlmaWNhdGlvbmVycm9yXCIpKSBjb25zb2xlLndhcm4oZSk7XG5cdH0gZmluYWxseSB7XG5cdFx0X19yZWdpc3RlcmVkQ3NzUHJvcGVydGllcy5hZGQobmFtZSk7XG5cdH1cbn0pO1xudmFyIF9fZXhwb3J0UHJvcGVydGllcyA9ICgpID0+IHt9O1xuXG4vLyBzcmMvYWdhdGUvRGV0ZWN0LnRzXG52YXIgaXNNb2JpbGUgPSAoKSA9PiB7XG5cdGxldCBjaGVjayA9IG5hdmlnYXRvcj8udXNlckFnZW50RGF0YT8ubW9iaWxlIHx8IGZhbHNlO1xuXHQoKGEpID0+IHtcblx0XHRpZiAoLyhhbmRyb2lkfGJiXFxkK3xtZWVnbykuK21vYmlsZXxhdmFudGdvfGJhZGFcXC98YmxhY2tiZXJyeXxibGF6ZXJ8Y29tcGFsfGVsYWluZXxmZW5uZWN8aGlwdG9wfGllbW9iaWxlfGlwKGhvbmV8b2QpfGlyaXN8a2luZGxlfGxnZSB8bWFlbW98bWlkcHxtbXB8bW9iaWxlLitmaXJlZm94fG5ldGZyb250fG9wZXJhIG0ob2J8aW4paXxwYWxtKCBvcyk/fHBob25lfHAoaXhpfHJlKVxcL3xwbHVja2VyfHBvY2tldHxwc3B8c2VyaWVzKDR8NikwfHN5bWJpYW58dHJlb3x1cFxcLihicm93c2VyfGxpbmspfHZvZGFmb25lfHdhcHx3aW5kb3dzIGNlfHhkYXx4aWlub3xhbmRyb2lkfGlwYWR8cGxheWJvb2t8c2lsay9pLnRlc3QoYSkgfHwgLzEyMDd8NjMxMHw2NTkwfDNnc298NHRocHw1MFsxLTZdaXw3NzBzfDgwMnN8YSB3YXxhYmFjfGFjKGVyfG9vfHNcXC0pfGFpKGtvfHJuKXxhbChhdnxjYXxjbyl8YW1vaXxhbihleHxueXx5dyl8YXB0dXxhcihjaHxnbyl8YXModGV8dXMpfGF0dHd8YXUoZGl8XFwtbXxyIHxzICl8YXZhbnxiZShja3xsbHxucSl8YmkobGJ8cmQpfGJsKGFjfGF6KXxicihlfHYpd3xidW1ifGJ3XFwtKG58dSl8YzU1XFwvfGNhcGl8Y2N3YXxjZG1cXC18Y2VsbHxjaHRtfGNsZGN8Y21kXFwtfGNvKG1wfG5kKXxjcmF3fGRhKGl0fGxsfG5nKXxkYnRlfGRjXFwtc3xkZXZpfGRpY2F8ZG1vYnxkbyhjfHApb3xkcygxMnxcXC1kKXxlbCg0OXxhaSl8ZW0obDJ8dWwpfGVyKGljfGswKXxlc2w4fGV6KFs0LTddMHxvc3x3YXx6ZSl8ZmV0Y3xmbHkoXFwtfF8pfGcxIHV8ZzU2MHxnZW5lfGdmXFwtNXxnXFwtbW98Z28oXFwud3xvZCl8Z3IoYWR8dW4pfGhhaWV8aGNpdHxoZFxcLShtfHB8dCl8aGVpXFwtfGhpKHB0fHRhKXxocCggaXxpcCl8aHNcXC1jfGh0KGMoXFwtfCB8X3xhfGd8cHxzfHQpfHRwKXxodShhd3x0Yyl8aVxcLSgyMHxnb3xtYSl8aTIzMHxpYWMoIHxcXC18XFwvKXxpYnJvfGlkZWF8aWcwMXxpa29tfGltMWt8aW5ub3xpcGFxfGlyaXN8amEodHx2KWF8amJyb3xqZW11fGppZ3N8a2RkaXxrZWppfGtndCggfFxcLyl8a2xvbnxrcHQgfGt3Y1xcLXxreW8oY3xrKXxsZShub3x4aSl8bGcoIGd8XFwvKGt8bHx1KXw1MHw1NHxcXC1bYS13XSl8bGlid3xseW54fG0xXFwtd3xtM2dhfG01MFxcL3xtYSh0ZXx1aXx4byl8bWMoMDF8MjF8Y2EpfG1cXC1jcnxtZShyY3xyaSl8bWkobzh8b2F8dHMpfG1tZWZ8bW8oMDF8MDJ8Yml8ZGV8ZG98dChcXC18IHxvfHYpfHp6KXxtdCg1MHxwMXx2ICl8bXdicHxteXdhfG4xMFswLTJdfG4yMFsyLTNdfG4zMCgwfDIpfG41MCgwfDJ8NSl8bjcoMCgwfDEpfDEwKXxuZSgoY3xtKVxcLXxvbnx0Znx3Znx3Z3x3dCl8bm9rKDZ8aSl8bnpwaHxvMmltfG9wKHRpfHd2KXxvcmFufG93ZzF8cDgwMHxwYW4oYXxkfHQpfHBkeGd8cGcoMTN8XFwtKFsxLThdfGMpKXxwaGlsfHBpcmV8cGwoYXl8dWMpfHBuXFwtMnxwbyhja3xydHxzZSl8cHJveHxwc2lvfHB0XFwtZ3xxYVxcLWF8cWMoMDd8MTJ8MjF8MzJ8NjB8XFwtWzItN118aVxcLSl8cXRla3xyMzgwfHI2MDB8cmFrc3xyaW05fHJvKHZlfHpvKXxzNTVcXC98c2EoZ2V8bWF8bW18bXN8bnl8dmEpfHNjKDAxfGhcXC18b298cFxcLSl8c2RrXFwvfHNlKGMoXFwtfDB8MSl8NDd8bWN8bmR8cmkpfHNnaFxcLXxzaGFyfHNpZShcXC18bSl8c2tcXC0wfHNsKDQ1fGlkKXxzbShhbHxhcnxiM3xpdHx0NSl8c28oZnR8bnkpfHNwKDAxfGhcXC18dlxcLXx2ICl8c3koMDF8bWIpfHQyKDE4fDUwKXx0NigwMHwxMHwxOCl8dGEoZ3R8bGspfHRjbFxcLXx0ZGdcXC18dGVsKGl8bSl8dGltXFwtfHRcXC1tb3x0byhwbHxzaCl8dHMoNzB8bVxcLXxtM3xtNSl8dHhcXC05fHVwKFxcLmJ8ZzF8c2kpfHV0c3R8djQwMHx2NzUwfHZlcml8dmkocmd8dGUpfHZrKDQwfDVbMC0zXXxcXC12KXx2bTQwfHZvZGF8dnVsY3x2eCg1Mnw1M3w2MHw2MXw3MHw4MHw4MXw4M3w4NXw5OCl8dzNjKFxcLXwgKXx3ZWJjfHdoaXR8d2koZyB8bmN8bncpfHdtbGJ8d29udXx4NzAwfHlhc1xcLXx5b3VyfHpldG98enRlXFwtL2kudGVzdChhLnN1YnN0cigwLCA0KSkpIGNoZWNrID0gdHJ1ZTtcblx0fSkobmF2aWdhdG9yLnVzZXJBZ2VudCB8fCBuYXZpZ2F0b3IudmVuZG9yIHx8IGdsb2JhbFRoaXMub3BlcmEpO1xuXHRyZXR1cm4gY2hlY2s7XG59O1xudmFyIGRldGVjdE1vYmlsZSA9ICgpID0+IHtcblx0cmV0dXJuIFtcblx0XHQvQW5kcm9pZC9pLFxuXHRcdC93ZWJPUy9pLFxuXHRcdC9pUGhvbmUvaSxcblx0XHQvaVBhZC9pLFxuXHRcdC9pUG9kL2ksXG5cdFx0L0JsYWNrQmVycnkvaSxcblx0XHQvV2luZG93cyBQaG9uZS9pXG5cdF0uc29tZShuYXZpZ2F0b3IudXNlckFnZW50Lm1hdGNoLmJpbmQobmF2aWdhdG9yLnVzZXJBZ2VudCkpICYmIChuYXZpZ2F0b3IubWF4VG91Y2hQb2ludHMgfHwgXCJvbnRvdWNoc3RhcnRcIiBpbiBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQpICYmIGdsb2JhbFRoaXMubWF0Y2hNZWRpYShcIihwb2ludGVyOiBjb2Fyc2UpXCIpLm1hdGNoZXM7XG59O1xuXG4vLyBzcmMvYWdhdGUvVXRpbHMudHNcbnZhciBjcmVhdGVJZGxlRGVhZGxpbmVGYWxsYmFjayA9ICgpID0+ICh7XG5cdGRpZFRpbWVvdXQ6IGZhbHNlLFxuXHR0aW1lUmVtYWluaW5nOiAoKSA9PiAwXG59KTtcbnZhciBydW5XaGVuSWRsZSQxID0gKGNiLCB0aW1lb3V0ID0gMWUzKSA9PiB7XG5cdGlmICh0eXBlb2YgZ2xvYmFsVGhpcy5yZXF1ZXN0SWRsZUNhbGxiYWNrID09PSBcImZ1bmN0aW9uXCIpIHJldHVybiBnbG9iYWxUaGlzLnJlcXVlc3RJZGxlQ2FsbGJhY2soY2IsIHsgdGltZW91dCB9KTtcblx0cmV0dXJuIHNldFRpbWVvdXQoKCkgPT4gY2IoY3JlYXRlSWRsZURlYWRsaW5lRmFsbGJhY2soKSksIDApO1xufTtcbnZhciBnZXRPZmZzZXRQYXJlbnQgPSAoZWxlbWVudCkgPT4ge1xuXHRyZXR1cm4gZWxlbWVudD8ub2Zmc2V0UGFyZW50ID8/IGVsZW1lbnQ/Lmhvc3Q7XG59O1xudmFyIGdldE9mZnNldFBhcmVudENoYWluID0gKGVsZW1lbnQpID0+IHtcblx0Y29uc3QgcGFyZW50cyA9IFtdO1xuXHRsZXQgY3VycmVudCA9IGVsZW1lbnQ7XG5cdHdoaWxlIChjdXJyZW50KSB7XG5cdFx0Y29uc3QgcGFyZW50ID0gZ2V0T2Zmc2V0UGFyZW50KGN1cnJlbnQpO1xuXHRcdGlmIChwYXJlbnQgJiYgcGFyZW50IGluc3RhbmNlb2YgSFRNTEh0bWxFbGVtZW50KSBicmVhaztcblx0XHRpZiAoY3VycmVudCA9IHBhcmVudCkgcGFyZW50cy5wdXNoKGN1cnJlbnQpO1xuXHR9XG5cdHJldHVybiBwYXJlbnRzO1xufTtcbnZhciBpc05lYXJseUlkZW50aXR5ID0gKG1hdHJpeCwgZXBzaWxvbiA9IDFlLTYpID0+IHtcblx0cmV0dXJuIE1hdGguYWJzKG1hdHJpeC5hIC0gMSkgPCBlcHNpbG9uICYmIE1hdGguYWJzKG1hdHJpeC5iKSA8IGVwc2lsb24gJiYgTWF0aC5hYnMobWF0cml4LmMpIDwgZXBzaWxvbiAmJiBNYXRoLmFicyhtYXRyaXguZCAtIDEpIDwgZXBzaWxvbiAmJiBNYXRoLmFicyhtYXRyaXguZSkgPCBlcHNpbG9uICYmIE1hdGguYWJzKG1hdHJpeC5mKSA8IGVwc2lsb247XG59O1xudmFyIG1ha2VSQUZDeWNsZSA9ICgpID0+IHtcblx0Y29uc3QgY29udHJvbCA9IHtcblx0XHRjYW5jZWxlZDogZmFsc2UsXG5cdFx0ckFGczogLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKSxcblx0XHRsYXN0OiBudWxsLFxuXHRcdGNhbmNlbCgpIHtcblx0XHRcdHRoaXMuY2FuY2VsZWQgPSB0cnVlO1xuXHRcdFx0Y2FuY2VsQW5pbWF0aW9uRnJhbWUodGhpcy5sYXN0KTtcblx0XHRcdHJldHVybiB0aGlzO1xuXHRcdH0sXG5cdFx0c2hlZHVsZShjYikge1xuXHRcdFx0dGhpcy5yQUZzLmFkZChjYik7XG5cdFx0XHRyZXR1cm4gdGhpcztcblx0XHR9XG5cdH07XG5cdChhc3luYyAoKSA9PiB7XG5cdFx0d2hpbGUgKCFjb250cm9sPy5jYW5jZWxlZCkge1xuXHRcdFx0YXdhaXQgUHJvbWlzZS5hbGxTZXR0bGVkKChjb250cm9sPy5yQUZzPy52YWx1ZXM/LigpID8/IFtdKT8ubWFwPy4oKHJBRikgPT4gUHJvbWlzZS50cnkockFGKT8uY2F0Y2g/Lihjb25zb2xlLndhcm4uYmluZChjb25zb2xlKSkpKTtcblx0XHRcdGNvbnRyb2wuckFGcz8uY2xlYXI/LigpO1xuXHRcdFx0aWYgKHR5cGVvZiByZXF1ZXN0QW5pbWF0aW9uRnJhbWUgIT0gXCJ1bmRlZmluZWRcIikgYXdhaXQgbmV3IFByb21pc2UoKHJlcykgPT4ge1xuXHRcdFx0XHRjb250cm9sLmxhc3QgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUocmVzKTtcblx0XHRcdH0pO1xuXHRcdFx0ZWxzZSBhd2FpdCBuZXcgUHJvbWlzZSgocmVzKSA9PiB7XG5cdFx0XHRcdHNldFRpbWVvdXQocmVzLCAxNik7XG5cdFx0XHR9KTtcblx0XHR9XG5cdH0pKCk7XG5cdHJldHVybiBjb250cm9sO1xufTtcbnZhciBSQUZCZWhhdmlvciA9IChzaGVkID0gbWFrZVJBRkN5Y2xlKCkpID0+IHtcblx0cmV0dXJuIChjYikgPT4gc2hlZC5zaGVkdWxlKGNiKTtcbn07XG52YXIgUk9PVCA9IHR5cGVvZiBkb2N1bWVudCAhPSBcInVuZGVmaW5lZFwiID8gZG9jdW1lbnQ/LmRvY3VtZW50RWxlbWVudCA6IG51bGw7XG52YXIgc2V0QXR0cmlidXRlc0lmTnVsbCA9IChlbGVtZW50LCBhdHRycyA9IHt9KSA9PiB7XG5cdGlmICghYXR0cnMgfHwgdHlwZW9mIGF0dHJzICE9IFwib2JqZWN0XCIgfHwgIWVsZW1lbnQpIHJldHVybjtcblx0cmV0dXJuIEFycmF5LmZyb20oT2JqZWN0LmVudHJpZXMoYXR0cnMpKS5tYXAoKFtuYW1lLCB2YWx1ZV0pID0+IHtcblx0XHRjb25zdCBvbGQgPSBlbGVtZW50LmdldEF0dHJpYnV0ZShuYW1lKTtcblx0XHRpZiAodmFsdWUgPT0gbnVsbCkgZWxlbWVudC5yZW1vdmVBdHRyaWJ1dGUobmFtZSk7XG5cdFx0ZWxzZSBpZiAodmFsdWUgIT0gb2xkKSBlbGVtZW50LnNldEF0dHJpYnV0ZShuYW1lLCBvbGQgPT0gXCJcIiA/IHZhbHVlID8/IG9sZCA6IG9sZCA/PyB2YWx1ZSk7XG5cdH0pO1xufTtcbnZhciBzZXRBdHRyaWJ1dGVzID0gKGVsZW1lbnQsIGF0dHJzID0ge30pID0+IHtcblx0cmV0dXJuIEFycmF5LmZyb20oT2JqZWN0LmVudHJpZXMoYXR0cnMpKS5tYXAoKFtuYW1lLCB2YWx1ZV0pID0+IHtcblx0XHRpZiAodmFsdWUgPT0gbnVsbCkgZWxlbWVudC5yZW1vdmVBdHRyaWJ1dGUobmFtZSk7XG5cdFx0ZWxzZSBlbGVtZW50LnNldEF0dHJpYnV0ZShuYW1lLCB2YWx1ZSA/PyBlbGVtZW50LmdldEF0dHJpYnV0ZShuYW1lKSk7XG5cdH0pO1xufTtcbnZhciB0aHJvdHRsZU1hcCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG52YXIgc2V0SWRsZUludGVydmFsID0gKGNiLCB0aW1lb3V0ID0gMWUzLCAuLi5hcmdzKSA9PiB7XG5cdGNvbnN0IHN0YXR1cyA9IHtcblx0XHRydW5uaW5nOiB0cnVlLFxuXHRcdGNhbmNlbDogKCkgPT4ge1xuXHRcdFx0c3RhdHVzLnJ1bm5pbmcgPSBmYWxzZTtcblx0XHR9XG5cdH07XG5cdHJ1bldoZW5JZGxlJDEoYXN5bmMgKCkgPT4ge1xuXHRcdGlmICghY2IgfHwgdHlwZW9mIGNiICE9IFwiZnVuY3Rpb25cIikgcmV0dXJuO1xuXHRcdHdoaWxlIChzdGF0dXMucnVubmluZykge1xuXHRcdFx0YXdhaXQgUHJvbWlzZS5hbGxTZXR0bGVkKFtQcm9taXNlLnRyeShjYiwgLi4uYXJncyksIG5ldyBQcm9taXNlKChyKSA9PiBzZXRUaW1lb3V0KHIsIHRpbWVvdXQpKV0pLmNhdGNoPy4oY29uc29sZS53YXJuLmJpbmQoY29uc29sZSkpO1xuXHRcdFx0YXdhaXQgUHJvbWlzZS5hbnkoW25ldyBQcm9taXNlKChyKSA9PiBydW5XaGVuSWRsZSQxKHIsIHRpbWVvdXQpKSwgbmV3IFByb21pc2UoKHIpID0+IHNldFRpbWVvdXQociwgdGltZW91dCkpXSk7XG5cdFx0fVxuXHRcdHN0YXR1cy5jYW5jZWwgPSAoKSA9PiB7fTtcblx0fSwgdGltZW91dCk7XG5cdHJldHVybiBzdGF0dXM/LmNhbmNlbDtcbn07XG5pZiAodHlwZW9mIHJlcXVlc3RBbmltYXRpb25GcmFtZSAhPSBcInVuZGVmaW5lZFwiKSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoYXN5bmMgKCkgPT4ge1xuXHR3aGlsZSAodHJ1ZSkge1xuXHRcdHRocm90dGxlTWFwLmZvckVhY2goKGNiKSA9PiBjYj8uKCkpO1xuXHRcdGF3YWl0IG5ldyBQcm9taXNlKChyKSA9PiByZXF1ZXN0QW5pbWF0aW9uRnJhbWUocikpO1xuXHR9XG59KTtcbnZhciBib3JkZXJCb3hXaWR0aCA9IFN5bWJvbChcIkBib3JkZXItYm94LXdpZHRoXCIpO1xudmFyIGJvcmRlckJveEhlaWdodCA9IFN5bWJvbChcIkBib3JkZXItYm94LWhlaWdodFwiKTtcbnZhciBjb250ZW50Qm94V2lkdGggPSBTeW1ib2woXCJAY29udGVudC1ib3gtd2lkdGhcIik7XG52YXIgY29udGVudEJveEhlaWdodCA9IFN5bWJvbChcIkBjb250ZW50LWJveC1oZWlnaHRcIik7XG52YXIgb25Cb3JkZXJPYnNlcnZlID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG52YXIgb25Db250ZW50T2JzZXJ2ZSA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xudmFyIGRvQ29udGVudE9ic2VydmUgPSAoZWxlbWVudCwgY2IgPSAoKSA9PiB7fSkgPT4ge1xuXHRpZiAoIShlbGVtZW50IGluc3RhbmNlb2YgSFRNTEVsZW1lbnQpKSByZXR1cm47XG5cdGlmICghb25Db250ZW50T2JzZXJ2ZS5oYXMoZWxlbWVudCkpIHtcblx0XHRlbGVtZW50W2NvbnRlbnRCb3hXaWR0aF0gPSBlbGVtZW50LmNsaWVudFdpZHRoO1xuXHRcdGVsZW1lbnRbY29udGVudEJveEhlaWdodF0gPSBlbGVtZW50LmNsaWVudEhlaWdodDtcblx0XHRjb25zdCBvYnNlcnZlciA9IG5ldyBSZXNpemVPYnNlcnZlcigoZW50cmllcykgPT4ge1xuXHRcdFx0Zm9yIChjb25zdCBlbnRyeSBvZiBlbnRyaWVzKSBpZiAoZW50cnkuY29udGVudEJveFNpemUpIHtcblx0XHRcdFx0Y29uc3QgY29udGVudEJveFNpemUgPSBlbnRyeS5jb250ZW50Qm94U2l6ZVswXTtcblx0XHRcdFx0aWYgKGNvbnRlbnRCb3hTaXplKSB7XG5cdFx0XHRcdFx0ZWxlbWVudFtjb250ZW50Qm94V2lkdGhdID0gTWF0aC5taW4oY29udGVudEJveFNpemUuaW5saW5lU2l6ZSwgZWxlbWVudC5jbGllbnRXaWR0aCk7XG5cdFx0XHRcdFx0ZWxlbWVudFtjb250ZW50Qm94SGVpZ2h0XSA9IE1hdGgubWluKGNvbnRlbnRCb3hTaXplLmJsb2NrU2l6ZSwgZWxlbWVudC5jbGllbnRIZWlnaHQpO1xuXHRcdFx0XHRcdGNiPy4oZWxlbWVudCk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9KTtcblx0XHRvbkNvbnRlbnRPYnNlcnZlLnNldChlbGVtZW50LCBvYnNlcnZlcik7XG5cdFx0b2JzZXJ2ZXIub2JzZXJ2ZShlbGVtZW50Py5lbGVtZW50ID8/IGVsZW1lbnQsIHsgYm94OiBcImNvbnRlbnQtYm94XCIgfSk7XG5cdH1cbn07XG52YXIgZG9Cb3JkZXJPYnNlcnZlID0gKGVsZW1lbnQsIGNiID0gKCkgPT4ge30pID0+IHtcblx0aWYgKCEoZWxlbWVudCBpbnN0YW5jZW9mIEhUTUxFbGVtZW50KSkgcmV0dXJuO1xuXHRpZiAoIW9uQm9yZGVyT2JzZXJ2ZS5oYXMoZWxlbWVudCkpIHtcblx0XHRlbGVtZW50W2JvcmRlckJveFdpZHRoXSA9IGVsZW1lbnQub2Zmc2V0V2lkdGg7XG5cdFx0ZWxlbWVudFtib3JkZXJCb3hIZWlnaHRdID0gZWxlbWVudC5vZmZzZXRIZWlnaHQ7XG5cdFx0Y29uc3Qgb2JzZXJ2ZXIgPSBuZXcgUmVzaXplT2JzZXJ2ZXIoKGVudHJpZXMpID0+IHtcblx0XHRcdGZvciAoY29uc3QgZW50cnkgb2YgZW50cmllcykgaWYgKGVudHJ5LmJvcmRlckJveFNpemUpIHtcblx0XHRcdFx0Y29uc3QgYm9yZGVyQm94U2l6ZSA9IGVudHJ5LmJvcmRlckJveFNpemVbMF07XG5cdFx0XHRcdGlmIChib3JkZXJCb3hTaXplKSB7XG5cdFx0XHRcdFx0ZWxlbWVudFtib3JkZXJCb3hXaWR0aF0gPSBNYXRoLm1pbihib3JkZXJCb3hTaXplLmlubGluZVNpemUsIGVsZW1lbnQub2Zmc2V0V2lkdGgpO1xuXHRcdFx0XHRcdGVsZW1lbnRbYm9yZGVyQm94SGVpZ2h0XSA9IE1hdGgubWluKGJvcmRlckJveFNpemUuYmxvY2tTaXplLCBlbGVtZW50Lm9mZnNldEhlaWdodCk7XG5cdFx0XHRcdFx0Y2I/LihlbGVtZW50KTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH0pO1xuXHRcdG9uQm9yZGVyT2JzZXJ2ZS5zZXQoZWxlbWVudCwgb2JzZXJ2ZXIpO1xuXHRcdG9ic2VydmVyLm9ic2VydmUoZWxlbWVudD8uZWxlbWVudCA/PyBlbGVtZW50LCB7IGJveDogXCJib3JkZXItYm94XCIgfSk7XG5cdH1cbn07XG52YXIgdXJsID0gKHR5cGUsIC4uLnNvdXJjZSkgPT4ge1xuXHRyZXR1cm4gVVJMLmNyZWF0ZU9iamVjdFVSTChuZXcgQmxvYihzb3VyY2UsIHsgdHlwZSB9KSk7XG59O1xudmFyIGh0bWwgPSAoc291cmNlLCB0eXBlID0gXCJ0ZXh0L2h0bWxcIikgPT4ge1xuXHRjb25zdCBwYXJzZWQgPSBuZXcgRE9NUGFyc2VyKCkucGFyc2VGcm9tU3RyaW5nKHNvdXJjZSwgdHlwZSk7XG5cdHJldHVybiBwYXJzZWQucXVlcnlTZWxlY3RvcihcInRlbXBsYXRlXCIpID8/IHBhcnNlZC5xdWVyeVNlbGVjdG9yKFwiKlwiKTtcbn07XG52YXIgc2V0Q2hlY2tlZCA9IChpbnB1dCwgdmFsdWUsIGV2KSA9PiB7XG5cdGlmICh2YWx1ZSAhPSBudWxsICYmIGlucHV0LmNoZWNrZWQgIT0gdmFsdWUpIHtcblx0XHRpZiAoaW5wdXQ/LltcInR5cGVcIl0gPT0gXCJjaGVja2JveFwiIHx8IGlucHV0Py5bXCJ0eXBlXCJdID09IFwicmFkaW9cIiAmJiAhaW5wdXQ/LmNoZWNrZWQpIHtcblx0XHRcdGlucHV0Py5jbGljaz8uKCk7XG5cdFx0XHRldj8ucHJldmVudERlZmF1bHQ/LigpO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRpbnB1dC5jaGVja2VkID0gISF2YWx1ZTtcblx0XHRcdGlucHV0Py5kaXNwYXRjaEV2ZW50Py4obmV3IEV2ZW50KFwiY2hhbmdlXCIsIHtcblx0XHRcdFx0YnViYmxlczogdHJ1ZSxcblx0XHRcdFx0Y2FuY2VsYWJsZTogdHJ1ZVxuXHRcdFx0fSkpO1xuXHRcdH1cblx0fVxufTtcbnZhciBpc1ZhbGlkUGFyZW50ID0gKHBhcmVudCkgPT4ge1xuXHRyZXR1cm4gcGFyZW50ICE9IG51bGwgJiYgcGFyZW50IGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgJiYgIShwYXJlbnQgaW5zdGFuY2VvZiBEb2N1bWVudEZyYWdtZW50IHx8IHBhcmVudCBpbnN0YW5jZW9mIEhUTUxCb2R5RWxlbWVudCkgPyBwYXJlbnQgOiBudWxsO1xufTtcbnZhciBpbmRleE9mID0gKGVsZW1lbnQsIG5vZGUpID0+IHtcblx0aWYgKGVsZW1lbnQgPT0gbnVsbCB8fCBub2RlID09IG51bGwpIHJldHVybiAtMTtcblx0cmV0dXJuIEFycmF5LmZyb20oZWxlbWVudD8uY2hpbGROb2RlcyA/PyBbXSk/LmluZGV4T2Y/Lihub2RlKSA/PyAtMTtcbn07XG52YXIgTUFUQ0ggPSBcIigtP1tfYS16QS1aXStbX2EtekEtWjAtOS1dKilcIjtcbnZhciBSRUdFWCA9IFwiXig/OlwiICsgTUFUQ0ggKyBcIil8XiNcIiArIE1BVENIICsgXCJ8XlxcXFwuXCIgKyBNQVRDSCArIFwifF5cXFxcW1wiICsgTUFUQ0ggKyBcIig/OihbKiR8fl5dPz0pKFtcXFwiJ10pKCg/Oig/PShcXFxcXFxcXD8pKVxcXFw4LikqPylcXFxcNik/XFxcXF1cIjtcbnZhciBjcmVhdGVFbGVtZW50VmFuaWxsYSA9IChzZWxlY3RvcikgPT4ge1xuXHRpZiAoc2VsZWN0b3IgPT0gXCI6ZnJhZ21lbnQ6XCIpIHJldHVybiBkb2N1bWVudC5jcmVhdGVEb2N1bWVudEZyYWdtZW50KCk7XG5cdGNvbnN0IGNyZWF0ZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQuYmluZChkb2N1bWVudCk7XG5cdGZvciAodmFyIG5vZGUgPSBjcmVhdGUoXCJkaXZcIiksIG1hdGNoLCBjbGFzc05hbWUgPSBcIlwiOyBzZWxlY3RvciAmJiAobWF0Y2ggPSBzZWxlY3Rvci5tYXRjaChcIl4oPzooLT9bX2EtekEtWl0rW19hLXpBLVowLTktXSopKXxeIygtP1tfYS16QS1aXStbX2EtekEtWjAtOS1dKil8XlxcXFwuKC0/W19hLXpBLVpdK1tfYS16QS1aMC05LV0qKXxeXFxcXFsoLT9bX2EtekEtWl0rW19hLXpBLVowLTktXSopKD86KFsqJHx+Xl0/PSkoW1xcXCInXSkoKD86KD89KFxcXFxcXFxcPykpXFxcXDguKSo/KVxcXFw2KT9cXFxcXVwiKSk7KSB7XG5cdFx0aWYgKG1hdGNoWzFdKSBub2RlID0gY3JlYXRlKG1hdGNoWzFdKTtcblx0XHRpZiAobWF0Y2hbMl0pIG5vZGUuaWQgPSBtYXRjaFsyXTtcblx0XHRpZiAobWF0Y2hbM10pIGNsYXNzTmFtZSArPSBcIiBcIiArIG1hdGNoWzNdO1xuXHRcdGlmIChtYXRjaFs0XSkgbm9kZS5zZXRBdHRyaWJ1dGUobWF0Y2hbNF0sIG1hdGNoWzddIHx8IFwiXCIpO1xuXHRcdHNlbGVjdG9yID0gc2VsZWN0b3Iuc2xpY2UobWF0Y2hbMF0ubGVuZ3RoKTtcblx0fVxuXHRpZiAoY2xhc3NOYW1lKSBub2RlLmNsYXNzTmFtZSA9IGNsYXNzTmFtZS5zbGljZSgxKTtcblx0cmV0dXJuIG5vZGU7XG59O1xudmFyIGlzRWxlbWVudCA9IChlbCkgPT4ge1xuXHRyZXR1cm4gZWwgIT0gbnVsbCAmJiAoZWwgaW5zdGFuY2VvZiBOb2RlIHx8IGVsIGluc3RhbmNlb2YgVGV4dCB8fCBlbCBpbnN0YW5jZW9mIEVsZW1lbnQgfHwgZWwgaW5zdGFuY2VvZiBDb21tZW50IHx8IGVsIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgfHwgZWwgaW5zdGFuY2VvZiBEb2N1bWVudEZyYWdtZW50KSA/IGVsIDogbnVsbDtcbn07XG52YXIgaW5jbHVkZVNlbGYgPSAodGFyZ2V0LCBzZWxlY3RvcikgPT4ge1xuXHRjb25zdCBzZWwgPSB0eXBlb2Ygc2VsZWN0b3IgPT09IFwic3RyaW5nXCIgPyBzZWxlY3Rvci50cmltKCkgOiBcIlwiO1xuXHRpZiAoIXNlbCB8fCAhdGFyZ2V0KSByZXR1cm4gdGFyZ2V0ID8/IG51bGw7XG5cdHRyeSB7XG5cdFx0cmV0dXJuIHRhcmdldC5xdWVyeVNlbGVjdG9yKHNlbCkgPz8gKHRhcmdldC5tYXRjaGVzKHNlbCkgPyB0YXJnZXQgOiBudWxsKTtcblx0fSBjYXRjaCB7XG5cdFx0cmV0dXJuIG51bGw7XG5cdH1cbn07XG52YXIgaGFzUGFyZW50ID0gKGN1cnJlbnQsIHBhcmVudCkgPT4ge1xuXHR3aGlsZSAoY3VycmVudCkge1xuXHRcdGlmICghKGN1cnJlbnQ/LmVsZW1lbnQgPz8gY3VycmVudCkpIHJldHVybiBmYWxzZTtcblx0XHRpZiAoKGN1cnJlbnQ/LmVsZW1lbnQgPz8gY3VycmVudCkgPT09IChwYXJlbnQ/LmVsZW1lbnQgPz8gcGFyZW50KSkgcmV0dXJuIHRydWU7XG5cdFx0Y3VycmVudCA9IGN1cnJlbnQucGFyZW50RWxlbWVudCA/PyAoY3VycmVudC5wYXJlbnROb2RlID09IGN1cnJlbnQ/LmdldFJvb3ROb2RlPy4oeyBjb21wb3NlZDogdHJ1ZSB9KSA/IGN1cnJlbnQ/LmdldFJvb3ROb2RlPy4oeyBjb21wb3NlZDogdHJ1ZSB9KT8uaG9zdCA6IGN1cnJlbnQ/LnBhcmVudE5vZGUpO1xuXHR9XG59O1xudmFyIHBhc3NpdmVPcHRzID0ge307XG5mdW5jdGlvbiBhZGRFdmVudCh0YXJnZXQsIHR5cGUsIGNiLCBvcHRzID0gcGFzc2l2ZU9wdHMpIHtcblx0dGFyZ2V0Py5hZGRFdmVudExpc3RlbmVyPy4odHlwZSwgY2IsIG9wdHMpO1xuXHRjb25zdCB3ciA9IHR5cGVvZiB0YXJnZXQgPT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgdGFyZ2V0ID09IFwiZnVuY3Rpb25cIiAmJiAhdGFyZ2V0Py5kZXJlZiA/IG5ldyBXZWFrUmVmKHRhcmdldCkgOiB0YXJnZXQ7XG5cdHJldHVybiAoKSA9PiB3cj8uZGVyZWY/LigpPy5yZW1vdmVFdmVudExpc3RlbmVyPy4odHlwZSwgY2IsIG9wdHMpO1xufVxuZnVuY3Rpb24gcmVtb3ZlRXZlbnQodGFyZ2V0LCB0eXBlLCBjYiwgb3B0cyA9IHBhc3NpdmVPcHRzKSB7XG5cdHRhcmdldD8ucmVtb3ZlRXZlbnRMaXN0ZW5lcj8uKHR5cGUsIGNiLCBvcHRzKTtcbn1cbnZhciBhZGRFdmVudHMgPSAocm9vdCwgaGFuZGxlcnMpID0+IHtcblx0cm9vdCA9IHJvb3QgaW5zdGFuY2VvZiBXZWFrUmVmID8gcm9vdC5kZXJlZigpIDogcm9vdDtcblx0cmV0dXJuIFsuLi5PYmplY3QuZW50cmllcyhoYW5kbGVycyldLm1hcD8uKChbbmFtZSwgY2JdKSA9PiBBcnJheS5pc0FycmF5KGNiKSA/IGFkZEV2ZW50KHJvb3QsIG5hbWUsIC4uLmNiKSA6IGFkZEV2ZW50KHJvb3QsIG5hbWUsIGNiKSk7XG59O1xudmFyIGFkZEV2ZW50c0xpc3QgPSAoZWwsIGV2ZW50cykgPT4ge1xuXHRpZiAoZXZlbnRzKSB7XG5cdFx0bGV0IGVudHJpZXMgPSBldmVudHM7XG5cdFx0aWYgKGV2ZW50cyBpbnN0YW5jZW9mIE1hcCkgZW50cmllcyA9IFsuLi5ldmVudHMuZW50cmllcygpXTtcblx0XHRlbHNlIGVudHJpZXMgPSBbLi4uT2JqZWN0LmVudHJpZXMoZXZlbnRzKV07XG5cdFx0cmV0dXJuIGVudHJpZXMubWFwKChbbmFtZSwgbGlzdF0pID0+ICgoaXNBcnJheU9ySXRlcmFibGUobGlzdCkgPyBbLi4ubGlzdF0gOiBsaXN0KSA/PyBbXSk/Lm1hcD8uKChjYnMpID0+IHtcblx0XHRcdHJldHVybiBhZGRFdmVudChlbCwgbmFtZSwgY2JzKTtcblx0XHR9KSk7XG5cdH1cbn07XG52YXIgcmVtb3ZlRXZlbnRzID0gKHJvb3QsIGhhbmRsZXJzKSA9PiB7XG5cdHJvb3QgPSByb290IGluc3RhbmNlb2YgV2Vha1JlZiA/IHJvb3QuZGVyZWYoKSA6IHJvb3Q7XG5cdHJldHVybiBbLi4uT2JqZWN0LmVudHJpZXMoaGFuZGxlcnMpXS5tYXA/LigoW25hbWUsIGNiXSkgPT4gQXJyYXkuaXNBcnJheShjYikgPyByZW1vdmVFdmVudChyb290LCBuYW1lLCAuLi5jYikgOiByZW1vdmVFdmVudChyb290LCBuYW1lLCBjYikpO1xufTtcbnZhciBnZXRFdmVudFRhcmdldCA9IChldikgPT4ge1xuXHRpZiAoIWV2KSByZXR1cm4gbnVsbDtcblx0aWYgKGV2Py5jb21wb3NlZFBhdGggJiYgdHlwZW9mIGV2LmNvbXBvc2VkUGF0aCA9PT0gXCJmdW5jdGlvblwiKSB7XG5cdFx0Y29uc3QgcGF0aCA9IGV2LmNvbXBvc2VkUGF0aCgpO1xuXHRcdGZvciAoY29uc3Qgbm9kZSBvZiBwYXRoKSBpZiAobm9kZSBpbnN0YW5jZW9mIEhUTUxFbGVtZW50IHx8IG5vZGUgaW5zdGFuY2VvZiBFbGVtZW50KSByZXR1cm4gbm9kZTtcblx0fVxuXHRjb25zdCB0YXJnZXQgPSBldj8udGFyZ2V0O1xuXHRpZiAodGFyZ2V0IGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgfHwgdGFyZ2V0IGluc3RhbmNlb2YgRWxlbWVudCkgcmV0dXJuIHRhcmdldDtcblx0cmV0dXJuIG51bGw7XG59O1xudmFyIGNvbnRhaW5zT3JTZWxmID0gKGEsIGIsIGV2KSA9PiB7XG5cdGlmIChiID09IG51bGwgfHwgIShiIGluc3RhbmNlb2YgTm9kZSkgJiYgYj8uZWxlbWVudCA9PSBudWxsKSByZXR1cm4gZmFsc2U7XG5cdGlmIChhID09IGIgfHwgKGE/LmVsZW1lbnQgPz8gYSkgPT0gKGI/LmVsZW1lbnQgPz8gYikpIHJldHVybiB0cnVlO1xuXHRpZiAoZXY/LmNvbXBvc2VkUGF0aCAmJiB0eXBlb2YgZXYuY29tcG9zZWRQYXRoID09PSBcImZ1bmN0aW9uXCIpIHtcblx0XHRjb25zdCBwYXRoID0gZXYuY29tcG9zZWRQYXRoKCk7XG5cdFx0Y29uc3QgYUVsID0gYT8uZWxlbWVudCA/PyBhO1xuXHRcdGNvbnN0IGJFbCA9IGI/LmVsZW1lbnQgPz8gYjtcblx0XHRpZiAocGF0aC5pbmNsdWRlcyhhRWwpICYmIHBhdGguaW5jbHVkZXMoYkVsKSkge1xuXHRcdFx0Y29uc3QgYUluZGV4ID0gcGF0aC5pbmRleE9mKGFFbCk7XG5cdFx0XHRjb25zdCBiSW5kZXggPSBwYXRoLmluZGV4T2YoYkVsKTtcblx0XHRcdGlmIChiSW5kZXggPj0gMCAmJiBhSW5kZXggPj0gMCAmJiBiSW5kZXggPCBhSW5kZXgpIHJldHVybiB0cnVlO1xuXHRcdH1cblx0fVxuXHRpZiAoYT8uY29udGFpbnM/LihiPy5lbGVtZW50ID8/IGIpIHx8IGE/LmdldFJvb3ROb2RlKHsgY29tcG9zZWQ6IHRydWUgfSk/Lmhvc3QgPT0gKGI/LmVsZW1lbnQgPz8gYikpIHJldHVybiB0cnVlO1xuXHRyZXR1cm4gZmFsc2U7XG59O1xudmFyIE1PQ0VsZW1lbnQgPSAoZWxlbWVudCwgc2VsZWN0b3IsIGV2KSA9PiB7XG5cdGNvbnN0IHNlbCA9IHR5cGVvZiBzZWxlY3RvciA9PT0gXCJzdHJpbmdcIiA/IHNlbGVjdG9yLnRyaW0oKSA6IFwiXCI7XG5cdGlmICghc2VsKSByZXR1cm4gZWxlbWVudCA/PyBudWxsO1xuXHRpZiAoZXY/LmNvbXBvc2VkUGF0aCAmJiB0eXBlb2YgZXYuY29tcG9zZWRQYXRoID09PSBcImZ1bmN0aW9uXCIpIHtcblx0XHRjb25zdCBwYXRoID0gZXYuY29tcG9zZWRQYXRoKCk7XG5cdFx0Zm9yIChjb25zdCBub2RlIG9mIHBhdGgpIGlmIChub2RlIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgfHwgbm9kZSBpbnN0YW5jZW9mIEVsZW1lbnQpIHRyeSB7XG5cdFx0XHRpZiAobm9kZS5tYXRjaGVzPy4oc2VsKSkgcmV0dXJuIG5vZGU7XG5cdFx0fSBjYXRjaCB7fVxuXHR9XG5cdGxldCBzZWxmID0gbnVsbDtcblx0bGV0IGhvc3RNYXRjaGVkID0gbnVsbDtcblx0bGV0IGNsb3Nlc3QgPSBudWxsO1xuXHR0cnkge1xuXHRcdHNlbGYgPSBlbGVtZW50Py5tYXRjaGVzPy4oc2VsKSA/IGVsZW1lbnQgOiBudWxsO1xuXHRcdGNvbnN0IGhvc3QgPSAoZWxlbWVudD8uZ2V0Um9vdE5vZGUoeyBjb21wb3NlZDogdHJ1ZSB9KSA/PyBlbGVtZW50Py5wYXJlbnRFbGVtZW50Py5nZXRSb290Tm9kZSh7IGNvbXBvc2VkOiB0cnVlIH0pKT8uaG9zdDtcblx0XHRob3N0TWF0Y2hlZCA9IGhvc3Q/Lm1hdGNoZXM/LihzZWwpID8gaG9zdCA6IG51bGw7XG5cdFx0Y2xvc2VzdCA9IGVsZW1lbnQ/LmNsb3Nlc3Q/LihzZWwpID8/IHNlbGY/LmNsb3Nlc3Q/LihzZWwpID8/IGhvc3RNYXRjaGVkPy5jbG9zZXN0Py4oc2VsKSA/PyBudWxsO1xuXHR9IGNhdGNoIHt9XG5cdHJldHVybiBzZWxmID8/IGNsb3Nlc3QgPz8gaG9zdE1hdGNoZWQ7XG59O1xudmFyIE1PQyA9IChlbGVtZW50LCBzZWxlY3RvcikgPT4ge1xuXHRyZXR1cm4gISFNT0NFbGVtZW50KGVsZW1lbnQsIHNlbGVjdG9yKTtcbn07XG52YXIgaXNJbkZvY3VzID0gKGVsZW1lbnQsIHNlbGVjdG9yT3JFbGVtZW50LCBkaXIgPSBcInBhcmVudFwiKSA9PiB7XG5cdGlmICghZWxlbWVudCkgcmV0dXJuIGZhbHNlO1xuXHRpZiAoZWxlbWVudC5jaGVja1Zpc2liaWxpdHkgJiYgIWVsZW1lbnQuY2hlY2tWaXNpYmlsaXR5KHtcblx0XHRjaGVja09wYWNpdHk6IHRydWUsXG5cdFx0Y2hlY2tWaXNpYmlsaXR5Q1NTOiB0cnVlXG5cdH0pKSByZXR1cm4gZmFsc2U7XG5cdGlmICghZWxlbWVudC5jaGVja1Zpc2liaWxpdHkgJiYgZWxlbWVudC5vZmZzZXRQYXJlbnQgPT09IG51bGwgJiYgZWxlbWVudC5zdHlsZS5wb3NpdGlvbiAhPT0gXCJmaXhlZFwiKSByZXR1cm4gZmFsc2U7XG5cdGxldCBhY3RpdmUgPSBkb2N1bWVudC5hY3RpdmVFbGVtZW50O1xuXHR3aGlsZSAoYWN0aXZlICYmIGFjdGl2ZS5zaGFkb3dSb290ICYmIGFjdGl2ZS5zaGFkb3dSb290LmFjdGl2ZUVsZW1lbnQpIGFjdGl2ZSA9IGFjdGl2ZS5zaGFkb3dSb290LmFjdGl2ZUVsZW1lbnQ7XG5cdGNvbnN0IGlzRm9jdXNlZCA9IGFjdGl2ZSA9PT0gZWxlbWVudCB8fCBoYXNQYXJlbnQoYWN0aXZlLCBlbGVtZW50KTtcblx0Y29uc3QgaXNIb3ZlcmVkID0gZWxlbWVudC5tYXRjaGVzKFwiOmhvdmVyXCIpO1xuXHRpZiAoIWlzRm9jdXNlZCAmJiAhaXNIb3ZlcmVkICYmICFzZWxlY3Rvck9yRWxlbWVudCkgcmV0dXJuIGZhbHNlO1xuXHRpZiAoc2VsZWN0b3JPckVsZW1lbnQpIHtcblx0XHRpZiAodHlwZW9mIHNlbGVjdG9yT3JFbGVtZW50ID09PSBcInN0cmluZ1wiKSB7XG5cdFx0XHRpZiAoZGlyID09PSBcInBhcmVudFwiKSByZXR1cm4gISFNT0NFbGVtZW50KGVsZW1lbnQsIHNlbGVjdG9yT3JFbGVtZW50KTtcblx0XHRcdGVsc2Uge1xuXHRcdFx0XHRjb25zdCB0YXJnZXQgPSBpc0ZvY3VzZWQgPyBhY3RpdmUgOiBlbGVtZW50LnF1ZXJ5U2VsZWN0b3IoXCI6aG92ZXJcIikgfHwgZWxlbWVudDtcblx0XHRcdFx0Y29uc3QgYWx0Q25kID0gISFNT0NFbGVtZW50KHRhcmdldCwgc2VsZWN0b3JPckVsZW1lbnQpO1xuXHRcdFx0XHRyZXR1cm4gZWxlbWVudD8ucXVlcnlTZWxlY3Rvcj8uKHNlbGVjdG9yT3JFbGVtZW50KSAhPSBudWxsIHx8IGVsZW1lbnQ/Lm1hdGNoZXM/LihzZWxlY3Rvck9yRWxlbWVudCkgfHwgYWx0Q25kO1xuXHRcdFx0fVxuXHRcdH0gZWxzZSBpZiAoc2VsZWN0b3JPckVsZW1lbnQgaW5zdGFuY2VvZiBIVE1MRWxlbWVudCkge1xuXHRcdFx0aWYgKGRpciA9PT0gXCJwYXJlbnRcIikgcmV0dXJuIGhhc1BhcmVudChlbGVtZW50LCBzZWxlY3Rvck9yRWxlbWVudCkgfHwgZmFsc2U7XG5cdFx0XHRlbHNlIHJldHVybiBoYXNQYXJlbnQoc2VsZWN0b3JPckVsZW1lbnQsIGVsZW1lbnQpIHx8IGZhbHNlO1xuXHRcdH1cblx0fVxuXHRyZXR1cm4gdHJ1ZTtcbn07XG5cbi8vIHNyYy9hZ2F0ZS9ab29tLnRzXG52YXIgZ2V0Wm9vbSA9ICgpID0+IHtcblx0aWYgKFwiY3VycmVudENTU1pvb21cIiBpbiBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQpIHJldHVybiBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuY3VycmVudENTU1pvb20gfHwgMTtcblx0cmV0dXJuIHBhcnNlRmxvYXQoZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnN0eWxlLmdldFByb3BlcnR5VmFsdWUoXCItLXNjYWxpbmdcIikgfHwgXCIxXCIpIHx8IDE7XG59O1xudmFyIHpvb21WYWx1ZXNTeW1ib2wgPSBTeW1ib2wuZm9yKFwiZG9tLnRzQHpvb21WYWx1ZXNcIik7XG52YXIgem9vbVZhbHVlcyA9IGdsb2JhbFRoaXNbem9vbVZhbHVlc1N5bWJvbF0gPz89IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xudmFyIHpvb21PZiA9IChlbGVtZW50ID0gZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50KSA9PiB7XG5cdHJldHVybiB6b29tVmFsdWVzLmdldE9ySW5zZXJ0Q29tcHV0ZWQoZWxlbWVudCwgKCkgPT4ge1xuXHRcdGNvbnN0IGNvbnRhaW5lciA9IChlbGVtZW50Py5tYXRjaGVzPy4oXCIudWktb3JpZW50Ym94XCIpID8gZWxlbWVudCA6IG51bGwpIHx8IGVsZW1lbnQ/LmNsb3Nlc3Q/LihcIi51aS1vcmllbnRib3hcIikgfHwgZG9jdW1lbnQuYm9keTtcblx0XHRpZiAoY29udGFpbmVyPy56b29tKSByZXR1cm4gY29udGFpbmVyPy56b29tIHx8IDE7XG5cdFx0aWYgKGVsZW1lbnQ/LmN1cnJlbnRDU1Nab29tKSByZXR1cm4gZWxlbWVudD8uY3VycmVudENTU1pvb20gfHwgMTtcblx0fSk7XG59O1xudmFyIGNoYW5nZVpvb20gPSAoc2NhbGUgPSAxKSA9PiB7XG5cdGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zdHlsZS5zZXRQcm9wZXJ0eShcIi0tc2NhbGluZ1wiLCBzY2FsZSk7XG5cdGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5kaXNwYXRjaEV2ZW50KG5ldyBDdXN0b21FdmVudChcInNjYWxpbmdcIiwge1xuXHRcdGRldGFpbDogeyB6b29tOiBzY2FsZSB9LFxuXHRcdGJ1YmJsZXM6IHRydWUsXG5cdFx0Y2FuY2VsYWJsZTogdHJ1ZVxuXHR9KSk7XG5cdHJldHVybiBzY2FsZTtcbn07XG52YXIgZml4ZWRDbGllbnRab29tID0gKGVsZW1lbnQgPSBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQpID0+IHtcblx0cmV0dXJuIChlbGVtZW50Py5jdXJyZW50Q1NTWm9vbSAhPSBudWxsID8gMSA6IHpvb21PZihlbGVtZW50KSkgfHwgMTtcbn07XG52YXIgdW5maXhlZENsaWVudFpvb20gPSAoZWxlbWVudCA9IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudCkgPT4ge1xuXHRyZXR1cm4gKGVsZW1lbnQ/LmN1cnJlbnRDU1Nab29tID09IG51bGwgPyAxIDogZWxlbWVudD8uY3VycmVudENTU1pvb20pIHx8IDE7XG59O1xudmFyIG9yaWVudE9mID0gKGVsZW1lbnQgPSBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQpID0+IHtcblx0Y29uc3QgY29udGFpbmVyID0gKGVsZW1lbnQ/Lm1hdGNoZXM/LihcIltvcmllbnRdLCBbZGF0YS1taXhpbj1cXFwidWktb3JpZW50Ym94XFxcIl1cIikgPyBlbGVtZW50IDogbnVsbCkgfHwgZWxlbWVudD8uY2xvc2VzdD8uKFwiW29yaWVudF0sIFtkYXRhLW1peGluPVxcXCJ1aS1vcmllbnRib3hcXFwiXVwiKSB8fCBlbGVtZW50O1xuXHRpZiAoY29udGFpbmVyPy5oYXNBdHRyaWJ1dGU/LihcIm9yaWVudFwiKSkgcmV0dXJuIHBhcnNlSW50KGNvbnRhaW5lcj8uZ2V0QXR0cmlidXRlPy4oXCJvcmllbnRcIikgfHwgXCIwXCIpIHx8IDA7XG5cdGlmIChjb250YWluZXI/Lm9yaWVudCAhPSBudWxsICYmIE51bWJlci5pc0Zpbml0ZShOdW1iZXIoY29udGFpbmVyLm9yaWVudCkpKSByZXR1cm4gTnVtYmVyKGNvbnRhaW5lci5vcmllbnQpIHx8IDA7XG5cdHRyeSB7XG5cdFx0Y29uc3QgcmF3ID0gY29udGFpbmVyPy5zdHlsZT8uZ2V0UHJvcGVydHlWYWx1ZT8uKFwiLS1vcmllbnRcIikgfHwgKHR5cGVvZiBnZXRDb21wdXRlZFN0eWxlID09PSBcImZ1bmN0aW9uXCIgJiYgY29udGFpbmVyID8gZ2V0Q29tcHV0ZWRTdHlsZShjb250YWluZXIpLmdldFByb3BlcnR5VmFsdWUoXCItLW9yaWVudFwiKSA6IFwiXCIpIHx8IFwiXCI7XG5cdFx0Y29uc3QgbiA9IHBhcnNlSW50KFN0cmluZyhyYXcpLnRyaW0oKSwgMTApO1xuXHRcdGlmIChOdW1iZXIuaXNGaW5pdGUobikpIHJldHVybiBuO1xuXHR9IGNhdGNoIHt9XG5cdHJldHVybiAwO1xufTtcbnZhciBnZXRCb3VuZGluZ09yaWVudFJlY3QgPSAoZWxlbWVudCwgb3JpZW50ID0gbnVsbCkgPT4ge1xuXHRjb25zdCB6b29tID0gdW5maXhlZENsaWVudFpvb20oZWxlbWVudCkgfHwgMTtcblx0Y29uc3QgYm94ID0gZWxlbWVudD8uZ2V0Qm91bmRpbmdDbGllbnRSZWN0Py4oKTtcblx0Y29uc3QgbmJ4ID0ge1xuXHRcdGxlZnQ6IGJveD8ubGVmdCAvIHpvb20sXG5cdFx0cmlnaHQ6IGJveD8ucmlnaHQgLyB6b29tLFxuXHRcdHRvcDogYm94Py50b3AgLyB6b29tLFxuXHRcdGJvdHRvbTogYm94Py5ib3R0b20gLyB6b29tLFxuXHRcdHdpZHRoOiBib3g/LndpZHRoIC8gem9vbSxcblx0XHRoZWlnaHQ6IGJveD8uaGVpZ2h0IC8gem9vbVxuXHR9O1xuXHRjb25zdCBvcl9pID0gb3JpZW50ID8/IChvcmllbnRPZihlbGVtZW50KSB8fCAwKTtcblx0Y29uc3QgdnYgPSB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiID8gd2luZG93LnZpc3VhbFZpZXdwb3J0IDogbnVsbDtcblx0Y29uc3Qgc2l6ZSA9IFsoKHZ2Py53aWR0aCA/PyBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQ/LmNsaWVudFdpZHRoID8/IHdpbmRvdy5pbm5lcldpZHRoKSB8fCAxKSAvIHpvb20sICgodnY/LmhlaWdodCA/PyBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQ/LmNsaWVudEhlaWdodCA/PyB3aW5kb3cuaW5uZXJIZWlnaHQpIHx8IDEpIC8gem9vbV07XG5cdGNvbnN0IFtsZWZ0XywgdG9wX10gPSBjdnRfY3NfdG9fb3MoW25ieC5sZWZ0LCBuYngudG9wXSwgc2l6ZSwgb3JfaSk7XG5cdGNvbnN0IFtyaWdodF8sIGJvdHRvbV9dID0gY3Z0X2NzX3RvX29zKFtuYngucmlnaHQsIG5ieC5ib3R0b21dLCBzaXplLCBvcl9pKTtcblx0Y29uc3QgW2xlZnQsIHJpZ2h0XSA9IG9yX2kgPT0gMCB8fCBvcl9pID09IDMgPyBbbGVmdF8sIHJpZ2h0X10gOiBbcmlnaHRfLCBsZWZ0X107XG5cdGNvbnN0IFt0b3AsIGJvdHRvbV0gPSBvcl9pID09IDAgfHwgb3JfaSA9PSAxID8gW3RvcF8sIGJvdHRvbV9dIDogW2JvdHRvbV8sIHRvcF9dO1xuXHRjb25zdCBbd2lkdGgsIGhlaWdodF0gPSBvcl9pICUgMiA/IFtuYnguaGVpZ2h0LCBuYngud2lkdGhdIDogW25ieC53aWR0aCwgbmJ4LmhlaWdodF07XG5cdHJldHVybiB7XG5cdFx0bGVmdCxcblx0XHR0b3AsXG5cdFx0cmlnaHQsXG5cdFx0Ym90dG9tLFxuXHRcdHdpZHRoLFxuXHRcdGhlaWdodFxuXHR9O1xufTtcbnZhciBiYncgPSAoZWwsIG9yaWVudCA9IG51bGwpID0+IChvcmllbnQgPz8gb3JpZW50T2YoZWwpKSAlIDIgPyBlbFtib3JkZXJCb3hIZWlnaHRdID8/IGVsPy5jbGllbnRIZWlnaHQgOiBlbFtib3JkZXJCb3hXaWR0aF0gPz8gZWw/LmNsaWVudFdpZHRoO1xudmFyIGJiaCA9IChlbCwgb3JpZW50ID0gbnVsbCkgPT4gKG9yaWVudCA/PyBvcmllbnRPZihlbCkpICUgMiA/IGVsW2JvcmRlckJveFdpZHRoXSA/PyBlbD8uY2xpZW50V2lkdGggOiBlbFtib3JkZXJCb3hIZWlnaHRdID8/IGVsPy5jbGllbnRIZWlnaHQ7XG52YXIgY2J3ID0gKGVsLCBvcmllbnQgPSBudWxsKSA9PiAob3JpZW50ID8/IG9yaWVudE9mKGVsKSkgJSAyID8gZWxbY29udGVudEJveEhlaWdodF0gPz8gZWw/LmNsaWVudEhlaWdodCA6IGVsW2NvbnRlbnRCb3hXaWR0aF0gPz8gZWw/LmNsaWVudFdpZHRoO1xudmFyIGNiaCA9IChlbCwgb3JpZW50ID0gbnVsbCkgPT4gKG9yaWVudCA/PyBvcmllbnRPZihlbCkpICUgMiA/IGVsW2NvbnRlbnRCb3hXaWR0aF0gPz8gZWw/LmNsaWVudFdpZHRoIDogZWxbY29udGVudEJveEhlaWdodF0gPz8gZWw/LmNsaWVudEhlaWdodDtcblxuLy8gc3JjL2FnYXRlL1ZpZXdwb3J0LnRzXG52YXIgcnVuV2hlbklkbGUgPSAoY2IsIHRpbWVvdXQgPSAxMDApID0+IHtcblx0aWYgKHR5cGVvZiBnbG9iYWxUaGlzLnJlcXVlc3RJZGxlQ2FsbGJhY2sgPT09IFwiZnVuY3Rpb25cIikgcmV0dXJuIGdsb2JhbFRoaXMucmVxdWVzdElkbGVDYWxsYmFjayhjYiwgeyB0aW1lb3V0IH0pO1xuXHRyZXR1cm4gc2V0VGltZW91dCgoKSA9PiBjYih7XG5cdFx0ZGlkVGltZW91dDogZmFsc2UsXG5cdFx0dGltZVJlbWFpbmluZzogKCkgPT4gMFxuXHR9KSwgMCk7XG59O1xudmFyIEtFWUJPQVJEX09WRVJMQVlfUFggPSA4MDtcbnZhciBjYXBhY2l0b3JLZXlib2FyZEhlaWdodCA9IDA7XG52YXIgY2FwYWNpdG9yS2V5Ym9hcmRCb3VuZCA9IGZhbHNlO1xudmFyIHdpbmRvd0tleWJvYXJkQm91bmQgPSBmYWxzZTtcbnZhciB2aWV3cG9ydFRyYWNraW5nU3RhcnRlZCA9IGZhbHNlO1xudmFyIG5hdGl2ZURpc3BsYXkgPSBudWxsO1xudmFyIG5hdGl2ZURpc3BsYXlCb3VuZCA9IGZhbHNlO1xudmFyIG5hdGl2ZURpc3BsYXlSZWZyZXNoUXVldWVkID0gZmFsc2U7XG52YXIgaXNOYXRpdmVDYXBhY2l0b3JIb3N0ID0gKCkgPT4ge1xuXHR0cnkge1xuXHRcdGlmICh0eXBlb2YgZG9jdW1lbnQgIT09IFwidW5kZWZpbmVkXCIgJiYgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LmRhdGFzZXQuY3dzcE5hdGl2ZVNoZWxsID09PSBcImNhcGFjaXRvclwiKSByZXR1cm4gdHJ1ZTtcblx0XHRjb25zdCBjYXAgPSBnbG9iYWxUaGlzLkNhcGFjaXRvcjtcblx0XHRyZXR1cm4gdHlwZW9mIGNhcD8uaXNOYXRpdmVQbGF0Zm9ybSA9PT0gXCJmdW5jdGlvblwiICYmIEJvb2xlYW4oY2FwLmlzTmF0aXZlUGxhdGZvcm0oKSk7XG5cdH0gY2F0Y2gge1xuXHRcdHJldHVybiBmYWxzZTtcblx0fVxufTtcbnZhciByZWFkQ3dzQnJpZGdlID0gKCkgPT4ge1xuXHR0cnkge1xuXHRcdHJldHVybiBnbG9iYWxUaGlzLkNhcGFjaXRvcj8uUGx1Z2lucz8uQ3dzQnJpZGdlID8/IG51bGw7XG5cdH0gY2F0Y2gge1xuXHRcdHJldHVybiBudWxsO1xuXHR9XG59O1xudmFyIHBhcnNlTmF0aXZlRGlzcGxheSA9IChpbmZvKSA9PiB7XG5cdGlmICghaW5mbykgcmV0dXJuIG51bGw7XG5cdGNvbnN0IHdpbmRvd1cgPSBOdW1iZXIoaW5mby53aW5kb3dXaWR0aENzcykgfHwgMDtcblx0Y29uc3Qgd2luZG93SCA9IE51bWJlcihpbmZvLndpbmRvd0hlaWdodENzcykgfHwgMDtcblx0Y29uc3QgZGlzcGxheVcgPSBOdW1iZXIoaW5mby5kaXNwbGF5V2lkdGhDc3MpIHx8IHdpbmRvd1c7XG5cdGNvbnN0IGRpc3BsYXlIID0gTnVtYmVyKGluZm8uZGlzcGxheUhlaWdodENzcykgfHwgd2luZG93SDtcblx0Y29uc3QgdyA9IHdpbmRvd1cgfHwgZGlzcGxheVc7XG5cdGNvbnN0IGggPSB3aW5kb3dIIHx8IGRpc3BsYXlIO1xuXHRpZiAodyA8PSAwIHx8IGggPD0gMCkgcmV0dXJuIG51bGw7XG5cdGNvbnN0IGRlbnNpdHkgPSBOdW1iZXIoaW5mby5kZW5zaXR5KSB8fCAwO1xuXHRyZXR1cm4ge1xuXHRcdHdpbmRvd1dpZHRoQ3NzOiB3LFxuXHRcdHdpbmRvd0hlaWdodENzczogaCxcblx0XHRkaXNwbGF5V2lkdGhDc3M6IGRpc3BsYXlXIHx8IHcsXG5cdFx0ZGlzcGxheUhlaWdodENzczogZGlzcGxheUggfHwgaCxcblx0XHRkZW5zaXR5LFxuXHRcdGRlbnNpdHlEcGk6IE51bWJlcihpbmZvLmRlbnNpdHlEcGkpIHx8IDAsXG5cdFx0eGRwaTogTnVtYmVyKGluZm8ueGRwaSkgfHwgMCxcblx0XHR5ZHBpOiBOdW1iZXIoaW5mby55ZHBpKSB8fCAwLFxuXHRcdHBwaTogTnVtYmVyKGluZm8ucHBpKSB8fCAwLFxuXHRcdHNjYWxlZERlbnNpdHk6IE51bWJlcihpbmZvLnNjYWxlZERlbnNpdHkpIHx8IGRlbnNpdHksXG5cdFx0Zm9udFNjYWxlOiBOdW1iZXIoaW5mby5mb250U2NhbGUpIHx8IChkZW5zaXR5ID4gMCA/IChOdW1iZXIoaW5mby5zY2FsZWREZW5zaXR5KSB8fCBkZW5zaXR5KSAvIGRlbnNpdHkgOiAxKVxuXHR9O1xufTtcbnZhciBhcHBseU5hdGl2ZURpc3BsYXkgPSAoaW5mbykgPT4ge1xuXHRjb25zdCBuZXh0ID0gcGFyc2VOYXRpdmVEaXNwbGF5KGluZm8pO1xuXHRpZiAoIW5leHQpIHJldHVybjtcblx0Y29uc3QgcHJldiA9IG5hdGl2ZURpc3BsYXk7XG5cdGNvbnN0IHNhbWUgPSBCb29sZWFuKHByZXYgJiYgcHJldi53aW5kb3dXaWR0aENzcyA9PT0gbmV4dC53aW5kb3dXaWR0aENzcyAmJiBwcmV2LndpbmRvd0hlaWdodENzcyA9PT0gbmV4dC53aW5kb3dIZWlnaHRDc3MgJiYgcHJldi5kaXNwbGF5V2lkdGhDc3MgPT09IG5leHQuZGlzcGxheVdpZHRoQ3NzICYmIHByZXYuZGlzcGxheUhlaWdodENzcyA9PT0gbmV4dC5kaXNwbGF5SGVpZ2h0Q3NzICYmIHByZXYuZGVuc2l0eSA9PT0gbmV4dC5kZW5zaXR5ICYmIHByZXYuZGVuc2l0eURwaSA9PT0gbmV4dC5kZW5zaXR5RHBpICYmIHByZXYucHBpID09PSBuZXh0LnBwaSAmJiBwcmV2LmZvbnRTY2FsZSA9PT0gbmV4dC5mb250U2NhbGUpO1xuXHRuYXRpdmVEaXNwbGF5ID0gbmV4dDtcblx0aWYgKCFzYW1lKSB1cGRhdGVWUCgpO1xufTtcbnZhciByZWZyZXNoTmF0aXZlRGlzcGxheSA9ICgpID0+IHtcblx0aWYgKCFpc05hdGl2ZUNhcGFjaXRvckhvc3QoKSkgcmV0dXJuO1xuXHRjb25zdCBCcmlkZ2UgPSByZWFkQ3dzQnJpZGdlKCk7XG5cdGlmICghQnJpZGdlKSByZXR1cm47XG5cdCh0eXBlb2YgQnJpZGdlLmdldERpc3BsYXlNZXRyaWNzID09PSBcImZ1bmN0aW9uXCIgPyBCcmlkZ2UuZ2V0RGlzcGxheU1ldHJpY3MoKSA6IEJyaWRnZS5nZXRTaGVsbEluZm8/LigpKT8udGhlbigoaW5mbykgPT4gYXBwbHlOYXRpdmVEaXNwbGF5KGluZm8pKS5jYXRjaCgoKSA9PiB7fSk7XG59O1xudmFyIHF1ZXVlTmF0aXZlRGlzcGxheVJlZnJlc2ggPSAoKSA9PiB7XG5cdGlmICghaXNOYXRpdmVDYXBhY2l0b3JIb3N0KCkgfHwgbmF0aXZlRGlzcGxheVJlZnJlc2hRdWV1ZWQpIHJldHVybjtcblx0bmF0aXZlRGlzcGxheVJlZnJlc2hRdWV1ZWQgPSB0cnVlO1xuXHRydW5XaGVuSWRsZSgoKSA9PiB7XG5cdFx0bmF0aXZlRGlzcGxheVJlZnJlc2hRdWV1ZWQgPSBmYWxzZTtcblx0XHRiaW5kTmF0aXZlRGlzcGxheSgpO1xuXHRcdHJlZnJlc2hOYXRpdmVEaXNwbGF5KCk7XG5cdH0sIDgwKTtcbn07XG52YXIgYmluZE5hdGl2ZURpc3BsYXkgPSAoKSA9PiB7XG5cdGlmIChuYXRpdmVEaXNwbGF5Qm91bmQgfHwgdHlwZW9mIGdsb2JhbFRoaXMgPT09IFwidW5kZWZpbmVkXCIpIHJldHVybjtcblx0aWYgKCFpc05hdGl2ZUNhcGFjaXRvckhvc3QoKSkgcmV0dXJuO1xuXHRpZiAoIXJlYWRDd3NCcmlkZ2UoKSkgcmV0dXJuO1xuXHRuYXRpdmVEaXNwbGF5Qm91bmQgPSB0cnVlO1xuXHR0cnkge1xuXHRcdGNvbnN0IGNhY2hlZCA9IGdsb2JhbFRoaXMud2luZG93Py5fX0NXU19TSEVMTF9JTkZPX187XG5cdFx0aWYgKGNhY2hlZCkgYXBwbHlOYXRpdmVEaXNwbGF5KGNhY2hlZCk7XG5cdH0gY2F0Y2gge31cblx0cmVmcmVzaE5hdGl2ZURpc3BsYXkoKTtcbn07XG52YXIgdmlydHVhbEtleWJvYXJkID0gKCkgPT4ge1xuXHR0cnkge1xuXHRcdHJldHVybiBnbG9iYWxUaGlzLm5hdmlnYXRvcj8udmlydHVhbEtleWJvYXJkID8/IG51bGw7XG5cdH0gY2F0Y2gge1xuXHRcdHJldHVybiBudWxsO1xuXHR9XG59O1xudmFyIElOVEVSQUNUSVZFX1dJREdFVCA9IFwiaW50ZXJhY3RpdmUtd2lkZ2V0PW92ZXJsYXlzLWNvbnRlbnRcIjtcbnZhciBWSUVXUE9SVF9GSVQgPSBcInZpZXdwb3J0LWZpdD1jb3ZlclwiO1xudmFyIGVuc3VyZVZpZXdwb3J0SW50ZXJhY3RpdmVXaWRnZXRPdmVybGF5ID0gKCkgPT4ge1xuXHRpZiAodHlwZW9mIGRvY3VtZW50ID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm47XG5cdGNvbnN0IGhlYWQgPSBkb2N1bWVudC5oZWFkIHx8IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudDtcblx0aWYgKCFoZWFkKSByZXR1cm47XG5cdGxldCBtZXRhID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIm1ldGFbbmFtZT1cXFwidmlld3BvcnRcXFwiXVwiKTtcblx0aWYgKCFtZXRhKSB7XG5cdFx0bWV0YSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJtZXRhXCIpO1xuXHRcdG1ldGEuc2V0QXR0cmlidXRlKFwibmFtZVwiLCBcInZpZXdwb3J0XCIpO1xuXHRcdG1ldGEuY29udGVudCA9IGB3aWR0aD1kZXZpY2Utd2lkdGgsIGluaXRpYWwtc2NhbGU9MS4wLCAke1ZJRVdQT1JUX0ZJVH0sICR7SU5URVJBQ1RJVkVfV0lER0VUfWA7XG5cdFx0dHJ5IHtcblx0XHRcdGhlYWQubW92ZUJlZm9yZShtZXRhLCBoZWFkLmZpcnN0Q2hpbGQpO1xuXHRcdH0gY2F0Y2gge1xuXHRcdFx0aGVhZC5pbnNlcnRCZWZvcmUobWV0YSwgaGVhZC5maXJzdENoaWxkKTtcblx0XHR9XG5cdFx0cmV0dXJuO1xuXHR9XG5cdGxldCBjb250ZW50ID0gU3RyaW5nKG1ldGEuY29udGVudCB8fCBcIlwiKS50cmltKCk7XG5cdGlmICghL2ludGVyYWN0aXZlLXdpZGdldFxccyo9XFxzKm92ZXJsYXlzLWNvbnRlbnQvaS50ZXN0KGNvbnRlbnQpKSB7XG5cdFx0aWYgKC9pbnRlcmFjdGl2ZS13aWRnZXRcXHMqPS9pLnRlc3QoY29udGVudCkpIGNvbnRlbnQgPSBjb250ZW50LnJlcGxhY2UoL2ludGVyYWN0aXZlLXdpZGdldFxccyo9XFxzKlthLXotXSsvaSwgSU5URVJBQ1RJVkVfV0lER0VUKTtcblx0XHRlbHNlIGNvbnRlbnQgPSBjb250ZW50ID8gYCR7Y29udGVudC5yZXBsYWNlKC8sXFxzKiQvLCBcIlwiKX0sICR7SU5URVJBQ1RJVkVfV0lER0VUfWAgOiBJTlRFUkFDVElWRV9XSURHRVQ7XG5cdH1cblx0aWYgKCEvdmlld3BvcnQtZml0XFxzKj1cXHMqY292ZXIvaS50ZXN0KGNvbnRlbnQpKSB7XG5cdFx0aWYgKC92aWV3cG9ydC1maXRcXHMqPS9pLnRlc3QoY29udGVudCkpIGNvbnRlbnQgPSBjb250ZW50LnJlcGxhY2UoL3ZpZXdwb3J0LWZpdFxccyo9XFxzKlthLXotXSsvaSwgVklFV1BPUlRfRklUKTtcblx0XHRlbHNlIGNvbnRlbnQgPSBjb250ZW50ID8gYCR7Y29udGVudC5yZXBsYWNlKC8sXFxzKiQvLCBcIlwiKX0sICR7VklFV1BPUlRfRklUfWAgOiBWSUVXUE9SVF9GSVQ7XG5cdH1cblx0aWYgKGNvbnRlbnQgIT09IFN0cmluZyhtZXRhLmNvbnRlbnQgfHwgXCJcIikudHJpbSgpKSBtZXRhLmNvbnRlbnQgPSBjb250ZW50O1xufTtcbnZhciBlbnN1cmVWaXJ0dWFsS2V5Ym9hcmRPdmVybGF5ID0gKCkgPT4ge1xuXHRlbnN1cmVWaWV3cG9ydEludGVyYWN0aXZlV2lkZ2V0T3ZlcmxheSgpO1xuXHRjb25zdCB2ayA9IHZpcnR1YWxLZXlib2FyZCgpO1xuXHRpZiAoIXZrKSByZXR1cm47XG5cdHRyeSB7XG5cdFx0aWYgKHZrLm92ZXJsYXlzQ29udGVudCAhPT0gdHJ1ZSkgdmsub3ZlcmxheXNDb250ZW50ID0gdHJ1ZTtcblx0fSBjYXRjaCB7fVxufTtcbnZhciBkZWVwQWN0aXZlRWxlbWVudCA9ICgpID0+IHtcblx0bGV0IGVsID0gdHlwZW9mIGRvY3VtZW50ICE9PSBcInVuZGVmaW5lZFwiID8gZG9jdW1lbnQuYWN0aXZlRWxlbWVudCA6IG51bGw7XG5cdHdoaWxlIChlbCBpbnN0YW5jZW9mIEhUTUxFbGVtZW50ICYmIGVsLnNoYWRvd1Jvb3Q/LmFjdGl2ZUVsZW1lbnQpIGVsID0gZWwuc2hhZG93Um9vdC5hY3RpdmVFbGVtZW50O1xuXHRyZXR1cm4gZWw7XG59O1xudmFyIGlzSW1lVGFyZ2V0ID0gKGVsKSA9PiB7XG5cdGlmICghZWwgfHwgIShlbCBpbnN0YW5jZW9mIEhUTUxFbGVtZW50KSkgcmV0dXJuIGZhbHNlO1xuXHRpZiAoZWwubG9jYWxOYW1lID09PSBcImN3LXJhdy1lZGl0b3JcIikgcmV0dXJuIHRydWU7XG5cdGlmIChlbC5pc0NvbnRlbnRFZGl0YWJsZSkgcmV0dXJuIHRydWU7XG5cdGNvbnN0IHRhZyA9IGVsLnRhZ05hbWU7XG5cdGlmICh0YWcgPT09IFwiVEVYVEFSRUFcIiB8fCB0YWcgPT09IFwiU0VMRUNUXCIpIHJldHVybiB0cnVlO1xuXHRpZiAodGFnICE9PSBcIklOUFVUXCIpIHJldHVybiBmYWxzZTtcblx0Y29uc3QgdHlwZSA9IFN0cmluZyhlbC50eXBlIHx8IFwidGV4dFwiKS50b0xvd2VyQ2FzZSgpO1xuXHRyZXR1cm4gIVtcblx0XHRcImJ1dHRvblwiLFxuXHRcdFwiY2hlY2tib3hcIixcblx0XHRcInJhZGlvXCIsXG5cdFx0XCJmaWxlXCIsXG5cdFx0XCJzdWJtaXRcIixcblx0XHRcInJlc2V0XCIsXG5cdFx0XCJpbWFnZVwiLFxuXHRcdFwicmFuZ2VcIixcblx0XHRcImNvbG9yXCIsXG5cdFx0XCJoaWRkZW5cIlxuXHRdLmluY2x1ZGVzKHR5cGUpO1xufTtcbnZhciBpc0NvbGxhcHNlZENhcmV0ID0gKCkgPT4ge1xuXHR0cnkge1xuXHRcdGNvbnN0IHNlbCA9IGRvY3VtZW50LmdldFNlbGVjdGlvbigpO1xuXHRcdHJldHVybiBCb29sZWFuKHNlbCAmJiBzZWwucmFuZ2VDb3VudCAmJiBzZWwuaXNDb2xsYXBzZWQpO1xuXHR9IGNhdGNoIHtcblx0XHRyZXR1cm4gdHJ1ZTtcblx0fVxufTtcbnZhciBsYXlvdXRMb2NrT3JpZW50ID0gXCJcIjtcbnZhciBsYXlvdXRMb2NrVyA9IDA7XG52YXIgbGF5b3V0TG9ja0ggPSAwO1xudmFyIGxhc3RTdGFibGVLZXlib2FyZCA9IDA7XG52YXIgaXNMYW5kc2NhcGUgPSAoKSA9PiB7XG5cdHRyeSB7XG5cdFx0Y29uc3QgdHlwZSA9IHR5cGVvZiBzY3JlZW4gIT09IFwidW5kZWZpbmVkXCIgPyBTdHJpbmcoc2NyZWVuLm9yaWVudGF0aW9uPy50eXBlIHx8IFwiXCIpIDogXCJcIjtcblx0XHRpZiAodHlwZS5zdGFydHNXaXRoKFwibGFuZHNjYXBlXCIpKSByZXR1cm4gdHJ1ZTtcblx0XHRpZiAodHlwZS5zdGFydHNXaXRoKFwicG9ydHJhaXRcIikpIHJldHVybiBmYWxzZTtcblx0XHRyZXR1cm4gQm9vbGVhbih0eXBlb2YgbWF0Y2hNZWRpYSAhPT0gXCJ1bmRlZmluZWRcIiAmJiBtYXRjaE1lZGlhKFwiKG9yaWVudGF0aW9uOiBsYW5kc2NhcGUpXCIpPy5tYXRjaGVzKTtcblx0fSBjYXRjaCB7XG5cdFx0cmV0dXJuIGZhbHNlO1xuXHR9XG59O1xudmFyIHJlYWRQaHlzaWNhbFNjcmVlbiA9ICgpID0+IHtcblx0bGV0IHcgPSAwO1xuXHRsZXQgaCA9IDA7XG5cdGlmIChuYXRpdmVEaXNwbGF5KSB7XG5cdFx0dyA9IG5hdGl2ZURpc3BsYXkud2luZG93V2lkdGhDc3MgfHwgbmF0aXZlRGlzcGxheS5kaXNwbGF5V2lkdGhDc3M7XG5cdFx0aCA9IG5hdGl2ZURpc3BsYXkud2luZG93SGVpZ2h0Q3NzIHx8IG5hdGl2ZURpc3BsYXkuZGlzcGxheUhlaWdodENzcztcblx0fSBlbHNlIGlmICh0eXBlb2Ygc2NyZWVuICE9PSBcInVuZGVmaW5lZFwiKSB7XG5cdFx0Y29uc3Qgc3cgPSBOdW1iZXIoc2NyZWVuLndpZHRoKSB8fCAwO1xuXHRcdGNvbnN0IHNoID0gTnVtYmVyKHNjcmVlbi5oZWlnaHQpIHx8IDA7XG5cdFx0Y29uc3QgYXcgPSBOdW1iZXIoc2NyZWVuLmF2YWlsV2lkdGgpIHx8IDA7XG5cdFx0Y29uc3QgYWggPSBOdW1iZXIoc2NyZWVuLmF2YWlsSGVpZ2h0KSB8fCAwO1xuXHRcdHcgPSBNYXRoLm1heCh3LCBzdywgYXcpO1xuXHRcdGggPSBNYXRoLm1heChoLCBzaCwgYWgpO1xuXHR9XG5cdGlmICghdyAmJiAhaCkgcmV0dXJuIHtcblx0XHR3aWR0aDogMCxcblx0XHRoZWlnaHQ6IDBcblx0fTtcblx0Y29uc3QgbGFuZHNjYXBlID0gaXNMYW5kc2NhcGUoKTtcblx0Y29uc3QgYm94TGFuZHNjYXBlID0gdyA+IDAgJiYgaCA+IDAgJiYgdyA+IGg7XG5cdGlmIChsYW5kc2NhcGUgJiYgdyA+IDAgJiYgaCA+IDAgJiYgdyA8IGgpIHJldHVybiB7XG5cdFx0d2lkdGg6IGgsXG5cdFx0aGVpZ2h0OiB3XG5cdH07XG5cdGlmICghbGFuZHNjYXBlICYmIGJveExhbmRzY2FwZSkgcmV0dXJuIHtcblx0XHR3aWR0aDogaCxcblx0XHRoZWlnaHQ6IHdcblx0fTtcblx0cmV0dXJuIHtcblx0XHR3aWR0aDogdyB8fCBoLFxuXHRcdGhlaWdodDogaCB8fCB3XG5cdH07XG59O1xudmFyIGNsYW1wVG9QaHlzaWNhbCA9ICh3aWR0aCwgaGVpZ2h0KSA9PiB7XG5cdGNvbnN0IHBoeXMgPSByZWFkUGh5c2ljYWxTY3JlZW4oKTtcblx0Y29uc3QgaW5uZXJXID0gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiA/IE51bWJlcih3aW5kb3cuaW5uZXJXaWR0aCkgfHwgMCA6IDA7XG5cdGNvbnN0IGlubmVySCA9IHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgPyBOdW1iZXIod2luZG93LmlubmVySGVpZ2h0KSB8fCAwIDogMDtcblx0Y29uc3Qgcm9vdCA9IHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIiA/IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudCA6IG51bGw7XG5cdGNvbnN0IGNsaWVudFcgPSBOdW1iZXIocm9vdD8uY2xpZW50V2lkdGgpIHx8IDA7XG5cdGNvbnN0IGNsaWVudEggPSBOdW1iZXIocm9vdD8uY2xpZW50SGVpZ2h0KSB8fCAwO1xuXHRjb25zdCBjYXBXID0gTWF0aC5tYXgocGh5cy53aWR0aCwgaW5uZXJXLCBjbGllbnRXKTtcblx0Y29uc3QgY2FwSCA9IE1hdGgubWF4KHBoeXMuaGVpZ2h0LCBpbm5lckgsIGNsaWVudEgpO1xuXHRyZXR1cm4ge1xuXHRcdHdpZHRoOiBjYXBXID4gMCA/IE1hdGgubWluKHdpZHRoLCBjYXBXKSA6IHdpZHRoLFxuXHRcdGhlaWdodDogY2FwSCA+IDAgPyBNYXRoLm1pbihoZWlnaHQsIGNhcEgpIDogaGVpZ2h0XG5cdH07XG59O1xudmFyIGNyZWF0ZUZpeGVkT3ZlcmxheVZpZXdwb3J0ID0gKHdpZHRoLCBoZWlnaHQsIGxlZnQgPSAwLCB0b3AgPSAwKSA9PiB7XG5cdGNvbnN0IHNhZmVXaWR0aCA9IE1hdGgubWF4KDAsIE51bWJlcih3aWR0aCkgfHwgMCk7XG5cdGNvbnN0IHNhZmVIZWlnaHQgPSBNYXRoLm1heCgwLCBOdW1iZXIoaGVpZ2h0KSB8fCAwKTtcblx0Y29uc3Qgc2FmZUxlZnQgPSBOdW1iZXIobGVmdCkgfHwgMDtcblx0Y29uc3Qgc2FmZVRvcCA9IE51bWJlcih0b3ApIHx8IDA7XG5cdHJldHVybiB7XG5cdFx0bGVmdDogc2FmZUxlZnQsXG5cdFx0dG9wOiBzYWZlVG9wLFxuXHRcdHJpZ2h0OiBzYWZlTGVmdCArIHNhZmVXaWR0aCxcblx0XHRib3R0b206IHNhZmVUb3AgKyBzYWZlSGVpZ2h0LFxuXHRcdHdpZHRoOiBzYWZlV2lkdGgsXG5cdFx0aGVpZ2h0OiBzYWZlSGVpZ2h0XG5cdH07XG59O1xudmFyIHJlYWRGaXhlZE92ZXJsYXlWaWV3cG9ydCA9ICgpID0+IHtcblx0aWYgKHR5cGVvZiB3aW5kb3cgPT09IFwidW5kZWZpbmVkXCIpIHJldHVybiBjcmVhdGVGaXhlZE92ZXJsYXlWaWV3cG9ydCgwLCAwKTtcblx0Y29uc3Qgcm9vdCA9IHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIiA/IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudCA6IG51bGw7XG5cdHJldHVybiBjcmVhdGVGaXhlZE92ZXJsYXlWaWV3cG9ydChOdW1iZXIocm9vdD8uY2xpZW50V2lkdGgpIHx8IE51bWJlcih3aW5kb3cuaW5uZXJXaWR0aCkgfHwgMCwgTnVtYmVyKHJvb3Q/LmNsaWVudEhlaWdodCkgfHwgTnVtYmVyKHdpbmRvdy5pbm5lckhlaWdodCkgfHwgMCk7XG59O1xudmFyIHJlYWRMYXlvdXRWaWV3cG9ydCA9ICgpID0+IHtcblx0aWYgKHR5cGVvZiB3aW5kb3cgPT09IFwidW5kZWZpbmVkXCIpIHJldHVybiB7XG5cdFx0d2lkdGg6IDAsXG5cdFx0aGVpZ2h0OiAwLFxuXHRcdGtleWJvYXJkOiAwXG5cdH07XG5cdGNvbnN0IHZ2ID0gd2luZG93LnZpc3VhbFZpZXdwb3J0O1xuXHRjb25zdCBpbm5lclcgPSBOdW1iZXIod2luZG93LmlubmVyV2lkdGgpIHx8IDA7XG5cdGNvbnN0IGlubmVySCA9IE51bWJlcih3aW5kb3cuaW5uZXJIZWlnaHQpIHx8IDA7XG5cdGNvbnN0IHZ2VyA9IE51bWJlcih2dj8ud2lkdGgpIHx8IDA7XG5cdGNvbnN0IHZ2SCA9IE51bWJlcih2dj8uaGVpZ2h0KSB8fCAwO1xuXHRjb25zdCB2dlRvcCA9IE51bWJlcih2dj8ub2Zmc2V0VG9wKSB8fCAwO1xuXHRjb25zdCB2a0ggPSBOdW1iZXIodmlydHVhbEtleWJvYXJkKCk/LmJvdW5kaW5nQm94Py5oZWlnaHQpIHx8IDA7XG5cdGNvbnN0IHZ2T3ZlcmxhcCA9IGlubmVySCA+IDAgJiYgdnZIID4gMCA/IGlubmVySCAtIHZ2SCAtIHZ2VG9wIDogMDtcblx0Y29uc3QgY2FwSCA9IGNhcGFjaXRvcktleWJvYXJkSGVpZ2h0O1xuXHRjb25zdCBuYXRpdmVDYXAgPSBpc05hdGl2ZUNhcGFjaXRvckhvc3QoKTtcblx0bGV0IGtleWJvYXJkID0gY2FwSCA+PSBLRVlCT0FSRF9PVkVSTEFZX1BYID8gY2FwSCA6ICFuYXRpdmVDYXAgJiYgdmtIID49IEtFWUJPQVJEX09WRVJMQVlfUFggPyB2a0ggOiAhbmF0aXZlQ2FwICYmIHZ2T3ZlcmxhcCA+PSBLRVlCT0FSRF9PVkVSTEFZX1BYID8gdnZPdmVybGFwIDogMDtcblx0Y29uc3QgY2FuZGlkYXRlVyA9IE1hdGgubWF4KGlubmVyVywgdnZXKTtcblx0Y29uc3QgY2FuZGlkYXRlSCA9IE1hdGgubWF4KGlubmVySCwgdnZIICsgdnZUb3AsIGtleWJvYXJkID4gMCA/IHZ2SCArIGtleWJvYXJkIDogMCk7XG5cdGNvbnN0IG9yaWVudCA9IGlzTGFuZHNjYXBlKCkgPyBcImxcIiA6IFwicFwiO1xuXHRpZiAob3JpZW50ICE9PSBsYXlvdXRMb2NrT3JpZW50KSB7XG5cdFx0bGF5b3V0TG9ja09yaWVudCA9IG9yaWVudDtcblx0XHRsYXlvdXRMb2NrVyA9IDA7XG5cdFx0bGF5b3V0TG9ja0ggPSAwO1xuXHR9XG5cdGNvbnN0IHdpZHRoU3RhYmxlID0gbGF5b3V0TG9ja1cgPD0gMCB8fCBNYXRoLmFicyhsYXlvdXRMb2NrVyAtIGNhbmRpZGF0ZVcpIDwgMzI7XG5cdGNvbnN0IGVkaXRhYmxlRm9jdXNlZCA9IGlzSW1lVGFyZ2V0KGRlZXBBY3RpdmVFbGVtZW50KCkpIHx8IGlzSW1lVGFyZ2V0KGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQpO1xuXHRsZXQgY29hcnNlUG9pbnRlciA9IGZhbHNlO1xuXHR0cnkge1xuXHRcdGNvYXJzZVBvaW50ZXIgPSB0eXBlb2YgbWF0Y2hNZWRpYSA9PT0gXCJmdW5jdGlvblwiICYmIG1hdGNoTWVkaWEoXCIocG9pbnRlcjogY29hcnNlKVwiKS5tYXRjaGVzO1xuXHR9IGNhdGNoIHtcblx0XHRjb2Fyc2VQb2ludGVyID0gZmFsc2U7XG5cdH1cblx0Y29uc3Qgc3VkZGVuU2hyaW5rID0gIW5hdGl2ZUNhcCAmJiB3aWR0aFN0YWJsZSAmJiAoZWRpdGFibGVGb2N1c2VkIHx8IGNvYXJzZVBvaW50ZXIpICYmIGxheW91dExvY2tIID4gMCAmJiBsYXlvdXRMb2NrSCAtIGNhbmRpZGF0ZUggPj0gS0VZQk9BUkRfT1ZFUkxBWV9QWDtcblx0aWYgKGtleWJvYXJkIDwgS0VZQk9BUkRfT1ZFUkxBWV9QWCAmJiBzdWRkZW5TaHJpbmspIHtcblx0XHRjb25zdCBzaHJpbmsgPSBNYXRoLm1heCgwLCBsYXlvdXRMb2NrSCAtIGNhbmRpZGF0ZUgsIGxheW91dExvY2tIIC0gKHZ2SCArIHZ2VG9wKSk7XG5cdFx0aWYgKHNocmluayA+PSBLRVlCT0FSRF9PVkVSTEFZX1BYKSBrZXlib2FyZCA9IHNocmluaztcblx0fVxuXHRjb25zdCBleHBhbmRlZFNlbGVjdGlvbiA9ICFpc0NvbGxhcHNlZENhcmV0KCk7XG5cdGlmIChleHBhbmRlZFNlbGVjdGlvbiAmJiBsYXN0U3RhYmxlS2V5Ym9hcmQgPj0gS0VZQk9BUkRfT1ZFUkxBWV9QWCkga2V5Ym9hcmQgPSBsYXN0U3RhYmxlS2V5Ym9hcmQ7XG5cdGVsc2UgaWYgKGtleWJvYXJkID49IEtFWUJPQVJEX09WRVJMQVlfUFgpIGxhc3RTdGFibGVLZXlib2FyZCA9IGtleWJvYXJkO1xuXHRlbHNlIGlmICghaXNJbWVUYXJnZXQoZGVlcEFjdGl2ZUVsZW1lbnQoKSkgJiYgIWlzSW1lVGFyZ2V0KGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQpKSBsYXN0U3RhYmxlS2V5Ym9hcmQgPSAwO1xuXHRpZiAoIShrZXlib2FyZCA+IDAgfHwgaXNJbWVUYXJnZXQoZGVlcEFjdGl2ZUVsZW1lbnQoKSkgfHwgaXNJbWVUYXJnZXQoZG9jdW1lbnQuYWN0aXZlRWxlbWVudCkgfHwgc3VkZGVuU2hyaW5rIHx8IGV4cGFuZGVkU2VsZWN0aW9uKSkge1xuXHRcdGxheW91dExvY2tXID0gY2FuZGlkYXRlVztcblx0XHRsYXlvdXRMb2NrSCA9IGNhbmRpZGF0ZUg7XG5cdH0gZWxzZSB7XG5cdFx0bGF5b3V0TG9ja1cgPSBNYXRoLm1heChjYW5kaWRhdGVXLCBsYXlvdXRMb2NrVyk7XG5cdFx0bGF5b3V0TG9ja0ggPSBNYXRoLm1heChjYW5kaWRhdGVILCBsYXlvdXRMb2NrSCk7XG5cdH1cblx0Y29uc3QgbG9ja2VkID0gY2xhbXBUb1BoeXNpY2FsKGxheW91dExvY2tXIHx8IGNhbmRpZGF0ZVcsIGxheW91dExvY2tIIHx8IGNhbmRpZGF0ZUgpO1xuXHRsYXlvdXRMb2NrVyA9IGxvY2tlZC53aWR0aDtcblx0bGF5b3V0TG9ja0ggPSBsb2NrZWQuaGVpZ2h0O1xuXHRjb25zdCBrYiA9IGxvY2tlZC5oZWlnaHQgPiAwID8gTWF0aC5taW4oa2V5Ym9hcmQsIGxvY2tlZC5oZWlnaHQpIDoga2V5Ym9hcmQ7XG5cdHJldHVybiB7XG5cdFx0d2lkdGg6IGxvY2tlZC53aWR0aCxcblx0XHRoZWlnaHQ6IGxvY2tlZC5oZWlnaHQsXG5cdFx0a2V5Ym9hcmQ6IGtiXG5cdH07XG59O1xudmFyIGlzSW1lQ2hyb21lTG9jayA9IChlbCkgPT4ge1xuXHRjb25zdCB0YWcgPSBlbC50YWdOYW1lO1xuXHRpZiAodGFnID09PSBcIkhUTUxcIiB8fCB0YWcgPT09IFwiQk9EWVwiKSByZXR1cm4gdHJ1ZTtcblx0aWYgKHRhZyA9PT0gXCJDVy1SQVctRURJVE9SXCIgfHwgdGFnID09PSBcIkNXLVZJRVctVklFV0VSXCIgfHwgdGFnID09PSBcIkNXLU1BUktET1dOLVZJRVctRlJBTUVcIiB8fCB0YWcgPT09IFwiQ1ctTUFSS0RPV04tVE9PTEJBUi1GUkFNRVwiKSByZXR1cm4gdHJ1ZTtcblx0Y29uc3QgY2xzID0gZWwuY2xhc3NMaXN0O1xuXHRyZXR1cm4gY2xzLmNvbnRhaW5zKFwiYXBwLXNoZWxsXCIpIHx8IGNscy5jb250YWlucyhcImFwcC1zaGVsbF9fdmlld3BvcnRcIikgfHwgY2xzLmNvbnRhaW5zKFwiYXBwLXNoZWxsX19uYXZcIikgfHwgY2xzLmNvbnRhaW5zKFwiZW52LXNoZWxsLXJvb3RcIikgfHwgY2xzLmNvbnRhaW5zKFwiZW52LXNoZWxsLXdvcmtzcGFjZVwiKSB8fCBjbHMuY29udGFpbnMoXCJlbnYtc2hlbGwtY2hyb21lXCIpIHx8IGNscy5jb250YWlucyhcImVudi11aS13aW5kb3dcIikgfHwgY2xzLmNvbnRhaW5zKFwiZW52LXVpLXdpbmRvd19fYm9keVwiKSB8fCBjbHMuY29udGFpbnMoXCJ3Zi1mcmFtZVwiKSB8fCBjbHMuY29udGFpbnMoXCJ1aS13aW5kb3dcIikgfHwgY2xzLmNvbnRhaW5zKFwidmlldy12aWV3ZXJcIikgfHwgY2xzLmNvbnRhaW5zKFwidmlldy12aWV3ZXJfX3Rvb2xiYXJcIikgfHwgY2xzLmNvbnRhaW5zKFwidmlldy12aWV3ZXJfX2Nocm9tZVwiKSB8fCBjbHMuY29udGFpbnMoXCJ2aWV3LXZpZXdlcl9fY29udGVudFwiKSB8fCBjbHMuY29udGFpbnMoXCJjdy12aWV3LXZpZXdlci1zaGVsbFwiKSB8fCBjbHMuY29udGFpbnMoXCJjdy1tYXJrZG93bi12aWV3LWZyYW1lXCIpIHx8IGNscy5jb250YWlucyhcImN3LXZpZXctdmlld2VyX19zbG90LXJhd1wiKTtcbn07XG52YXIgcGFyZW50T2YgPSAoZWwpID0+IHtcblx0aWYgKCFlbCkgcmV0dXJuIG51bGw7XG5cdGlmIChlbC5wYXJlbnRFbGVtZW50KSByZXR1cm4gZWwucGFyZW50RWxlbWVudDtcblx0Y29uc3Qgcm9vdCA9IGVsLmdldFJvb3ROb2RlKCk7XG5cdHJldHVybiByb290IGluc3RhbmNlb2YgU2hhZG93Um9vdCA/IHJvb3QuaG9zdCA6IG51bGw7XG59O1xudmFyIGlzU2Nyb2xscG9ydCA9IChlbCkgPT4ge1xuXHRpZiAoaXNJbWVDaHJvbWVMb2NrKGVsKSkgcmV0dXJuIGZhbHNlO1xuXHRjb25zdCBzdHlsZSA9IGdldENvbXB1dGVkU3R5bGUoZWwpO1xuXHRjb25zdCBveSA9IHN0eWxlLm92ZXJmbG93WSB8fCBzdHlsZS5vdmVyZmxvd0Jsb2NrO1xuXHRpZiAob3kgIT09IFwiYXV0b1wiICYmIG95ICE9PSBcInNjcm9sbFwiKSByZXR1cm4gZmFsc2U7XG5cdHJldHVybiBlbC5zY3JvbGxIZWlnaHQgPiBlbC5jbGllbnRIZWlnaHQgKyAxO1xufTtcbnZhciBmaW5kUmF3RWRpdG9yU2Nyb2xscG9ydCA9IChzdGFydCkgPT4ge1xuXHRsZXQgbm9kZSA9IHN0YXJ0O1xuXHR3aGlsZSAobm9kZSkge1xuXHRcdGlmIChub2RlIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgJiYgbm9kZS5jbGFzc0xpc3QuY29udGFpbnMoXCJjdy1yYXctZWRpdG9yX19zY3JvbGxcIikpIHJldHVybiBub2RlO1xuXHRcdGlmIChub2RlIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgJiYgbm9kZS5sb2NhbE5hbWUgPT09IFwiY3ctcmF3LWVkaXRvclwiKSB7XG5cdFx0XHRjb25zdCBpbm5lciA9IG5vZGUuc2hhZG93Um9vdD8ucXVlcnlTZWxlY3RvcihcIi5jdy1yYXctZWRpdG9yX19zY3JvbGxcIik7XG5cdFx0XHRpZiAoaW5uZXIgaW5zdGFuY2VvZiBIVE1MRWxlbWVudCkgcmV0dXJuIGlubmVyO1xuXHRcdH1cblx0XHRjb25zdCByb290ID0gbm9kZS5nZXRSb290Tm9kZSgpO1xuXHRcdGlmIChyb290IGluc3RhbmNlb2YgU2hhZG93Um9vdCkge1xuXHRcdFx0Y29uc3QgaW5uZXIgPSByb290LnF1ZXJ5U2VsZWN0b3IoXCIuY3ctcmF3LWVkaXRvcl9fc2Nyb2xsXCIpO1xuXHRcdFx0aWYgKGlubmVyIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQpIHJldHVybiBpbm5lcjtcblx0XHR9XG5cdFx0bm9kZSA9IHBhcmVudE9mKG5vZGUpO1xuXHR9XG5cdHJldHVybiBudWxsO1xufTtcbnZhciBmaW5kSW1lU2Nyb2xscG9ydCA9IChzdGFydCkgPT4ge1xuXHRjb25zdCByYXcgPSBmaW5kUmF3RWRpdG9yU2Nyb2xscG9ydChzdGFydCk7XG5cdGlmIChyYXcpIHJldHVybiByYXc7XG5cdGxldCBub2RlID0gc3RhcnQ7XG5cdHdoaWxlIChub2RlKSB7XG5cdFx0aWYgKG5vZGUgaW5zdGFuY2VvZiBIVE1MRWxlbWVudCAmJiBpc1Njcm9sbHBvcnQobm9kZSkpIHJldHVybiBub2RlO1xuXHRcdG5vZGUgPSBwYXJlbnRPZihub2RlKTtcblx0fVxuXHRyZXR1cm4gbnVsbDtcbn07XG52YXIgcmVhZENhcmV0UmVjdCA9ICgpID0+IHtcblx0dHJ5IHtcblx0XHRjb25zdCBzZWwgPSBkb2N1bWVudC5nZXRTZWxlY3Rpb24oKTtcblx0XHRpZiAoc2VsPy5yYW5nZUNvdW50KSB7XG5cdFx0XHRjb25zdCByYW5nZSA9IHNlbC5nZXRSYW5nZUF0KDApO1xuXHRcdFx0Y29uc3QgcmVjdHMgPSByYW5nZS5nZXRDbGllbnRSZWN0cygpO1xuXHRcdFx0Y29uc3QgcmVjdCA9IHJlY3RzLmxlbmd0aCA/IHJlY3RzW3JlY3RzLmxlbmd0aCAtIDFdIDogcmFuZ2UuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG5cdFx0XHRpZiAocmVjdCAmJiAocmVjdC5oZWlnaHQgfHwgcmVjdC53aWR0aCB8fCByZWN0LnRvcCB8fCByZWN0LmJvdHRvbSkpIHJldHVybiByZWN0O1xuXHRcdH1cblx0fSBjYXRjaCB7fVxuXHRjb25zdCBlbCA9IGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQ7XG5cdHJldHVybiBlbCBpbnN0YW5jZW9mIEhUTUxFbGVtZW50ID8gZWwuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkgOiBudWxsO1xufTtcbnZhciBwaW5JbWVDYXJldEluU2Nyb2xscG9ydCA9ICgpID0+IHtcblx0Y29uc3QgYWN0aXZlID0gZGVlcEFjdGl2ZUVsZW1lbnQoKTtcblx0aWYgKCFpc0ltZVRhcmdldChhY3RpdmUpICYmICFpc0ltZVRhcmdldChkb2N1bWVudC5hY3RpdmVFbGVtZW50KSkgcmV0dXJuO1xuXHRpZiAoIWlzQ29sbGFwc2VkQ2FyZXQoKSkgcmV0dXJuO1xuXHRjb25zdCBrZXlib2FyZCA9IHJlYWRMYXlvdXRWaWV3cG9ydCgpLmtleWJvYXJkO1xuXHRjb25zdCB2diA9IHdpbmRvdy52aXN1YWxWaWV3cG9ydDtcblx0Y29uc3QgdmlzaWJsZUJvdHRvbSA9IChOdW1iZXIodnY/LmhlaWdodCkgfHwgTnVtYmVyKHdpbmRvdy5pbm5lckhlaWdodCkgfHwgMCkgLSBNYXRoLm1heCg4LCBrZXlib2FyZCA/IDEyIDogMCk7XG5cdGlmICh2aXNpYmxlQm90dG9tIDw9IDApIHJldHVybjtcblx0Y29uc3QgcmVjdCA9IHJlYWRDYXJldFJlY3QoKTtcblx0aWYgKCFyZWN0KSByZXR1cm47XG5cdGNvbnN0IG92ZXJmbG93ID0gcmVjdC5ib3R0b20gLSB2aXNpYmxlQm90dG9tO1xuXHRpZiAob3ZlcmZsb3cgPD0gMSkgcmV0dXJuO1xuXHRjb25zdCBwb3J0ID0gZmluZEltZVNjcm9sbHBvcnQoYWN0aXZlKSB8fCBmaW5kSW1lU2Nyb2xscG9ydChkb2N1bWVudC5hY3RpdmVFbGVtZW50KTtcblx0aWYgKHBvcnQpIHBvcnQuc2Nyb2xsVG9wICs9IG92ZXJmbG93O1xufTtcbnZhciBwaW5WaXN1YWxWaWV3cG9ydCA9ICgpID0+IHtcblx0Y29uc3QgdnYgPSB3aW5kb3cudmlzdWFsVmlld3BvcnQ7XG5cdGlmICghdnYpIHJldHVybjtcblx0Y29uc3QgdG9wID0gTnVtYmVyKHZ2Lm9mZnNldFRvcCkgfHwgMDtcblx0Y29uc3QgbGVmdCA9IE51bWJlcih2di5vZmZzZXRMZWZ0KSB8fCAwO1xuXHRpZiAoIXRvcCAmJiAhbGVmdCkgcmV0dXJuO1xuXHR0cnkge1xuXHRcdHZ2LnNjcm9sbFRvKHtcblx0XHRcdGxlZnQ6IDAsXG5cdFx0XHR0b3A6IDAsXG5cdFx0XHRiZWhhdmlvcjogXCJpbnN0YW50XCJcblx0XHR9KTtcblx0fSBjYXRjaCB7XG5cdFx0dHJ5IHtcblx0XHRcdHZ2LnNjcm9sbFRvPy4oMCwgMCk7XG5cdFx0fSBjYXRjaCB7fVxuXHR9XG59O1xudmFyIG92ZXJsYXlQaW5uaW5nID0gZmFsc2U7XG52YXIgcmVzZXRDaHJvbWVTY3JvbGwgPSAoc3RhcnQpID0+IHtcblx0Y29uc3QgcG9ydCA9IGZpbmRJbWVTY3JvbGxwb3J0KHN0YXJ0KTtcblx0bGV0IG5vZGUgPSBzdGFydDtcblx0d2hpbGUgKG5vZGUpIHtcblx0XHRpZiAobm9kZSBpbnN0YW5jZW9mIEhUTUxFbGVtZW50ICYmIG5vZGUgIT09IHBvcnQgJiYgaXNJbWVDaHJvbWVMb2NrKG5vZGUpKSB7XG5cdFx0XHRpZiAobm9kZS5zY3JvbGxUb3AgfHwgbm9kZS5zY3JvbGxMZWZ0KSB7XG5cdFx0XHRcdG5vZGUuc2Nyb2xsVG9wID0gMDtcblx0XHRcdFx0bm9kZS5zY3JvbGxMZWZ0ID0gMDtcblx0XHRcdH1cblx0XHR9XG5cdFx0bm9kZSA9IHBhcmVudE9mKG5vZGUpO1xuXHR9XG59O1xudmFyIHBpbk92ZXJsYXlTY3JvbGwgPSAoKSA9PiB7XG5cdGlmICh0eXBlb2Ygd2luZG93ID09PSBcInVuZGVmaW5lZFwiIHx8IG92ZXJsYXlQaW5uaW5nKSByZXR1cm47XG5cdGNvbnN0IGFjdGl2ZSA9IGRlZXBBY3RpdmVFbGVtZW50KCk7XG5cdGNvbnN0IGNhcCA9IGlzTmF0aXZlQ2FwYWNpdG9ySG9zdCgpO1xuXHRjb25zdCByYXcgPSBCb29sZWFuKGZpbmRSYXdFZGl0b3JTY3JvbGxwb3J0KGFjdGl2ZSkgfHwgZmluZFJhd0VkaXRvclNjcm9sbHBvcnQoZG9jdW1lbnQuYWN0aXZlRWxlbWVudCkpO1xuXHRjb25zdCBpbWUgPSByZWFkTGF5b3V0Vmlld3BvcnQoKS5rZXlib2FyZCA+IDAgfHwgaXNJbWVUYXJnZXQoYWN0aXZlKSB8fCBpc0ltZVRhcmdldChkb2N1bWVudC5hY3RpdmVFbGVtZW50KTtcblx0aWYgKCFpbWUgJiYgIWNhcCkgcmV0dXJuO1xuXHRvdmVybGF5UGlubmluZyA9IHRydWU7XG5cdHRyeSB7XG5cdFx0cGluVmlzdWFsVmlld3BvcnQoKTtcblx0XHRpZiAod2luZG93LnNjcm9sbFggfHwgd2luZG93LnNjcm9sbFkpIHdpbmRvdy5zY3JvbGxUbygwLCAwKTtcblx0XHRjb25zdCByb290ID0gZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50O1xuXHRcdGNvbnN0IGJvZHkgPSBkb2N1bWVudC5ib2R5O1xuXHRcdGlmIChyb290LnNjcm9sbFRvcCB8fCByb290LnNjcm9sbExlZnQpIHJvb3Quc2Nyb2xsVG8oMCwgMCk7XG5cdFx0aWYgKGJvZHkgJiYgKGJvZHkuc2Nyb2xsVG9wIHx8IGJvZHkuc2Nyb2xsTGVmdCkpIGJvZHkuc2Nyb2xsVG8oMCwgMCk7XG5cdFx0aWYgKHJhdyB8fCBpbWUgfHwgIWlzQ29sbGFwc2VkQ2FyZXQoKSkge1xuXHRcdFx0cmVzZXRDaHJvbWVTY3JvbGwoYWN0aXZlKTtcblx0XHRcdHJlc2V0Q2hyb21lU2Nyb2xsKGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQpO1xuXHRcdH1cblx0XHRpZiAoY2FwKSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFwiY3ctcmF3LWVkaXRvclwiKS5mb3JFYWNoKChob3N0KSA9PiB7XG5cdFx0XHRpZiAoaG9zdCBpbnN0YW5jZW9mIEhUTUxFbGVtZW50ICYmICFob3N0LmhpZGRlbikgcmVzZXRDaHJvbWVTY3JvbGwoaG9zdCk7XG5cdFx0fSk7XG5cdH0gZmluYWxseSB7XG5cdFx0b3ZlcmxheVBpbm5pbmcgPSBmYWxzZTtcblx0fVxufTtcbnZhciBzY3JvbGxJbnRvVmlld1BhdGNoZWQgPSBmYWxzZTtcbnZhciBzY3JvbGxJbnRvVmlld1Jlc3RvcmUgPSBudWxsO1xudmFyIHBhdGNoSW1lU2Nyb2xsSW50b1ZpZXcgPSAoKSA9PiB7XG5cdGlmIChzY3JvbGxJbnRvVmlld1BhdGNoZWQgfHwgdHlwZW9mIEVsZW1lbnQgPT09IFwidW5kZWZpbmVkXCIpIHJldHVybjtcblx0aWYgKCFpc05hdGl2ZUNhcGFjaXRvckhvc3QoKSkgcmV0dXJuO1xuXHRzY3JvbGxJbnRvVmlld1BhdGNoZWQgPSB0cnVlO1xuXHRjb25zdCBvcmlnID0gRWxlbWVudC5wcm90b3R5cGUuc2Nyb2xsSW50b1ZpZXc7XG5cdGNvbnN0IHBhdGNoZWQgPSBmdW5jdGlvbihhcmcpIHtcblx0XHRjb25zdCBhY3RpdmUgPSBkZWVwQWN0aXZlRWxlbWVudCgpO1xuXHRcdGlmIChCb29sZWFuKGZpbmRSYXdFZGl0b3JTY3JvbGxwb3J0KHRoaXMpIHx8IGZpbmRSYXdFZGl0b3JTY3JvbGxwb3J0KGFjdGl2ZSkpIHx8IGlzSW1lVGFyZ2V0KGFjdGl2ZSkgJiYgIWlzQ29sbGFwc2VkQ2FyZXQoKSkge1xuXHRcdFx0aWYgKGlzTmF0aXZlQ2FwYWNpdG9ySG9zdCgpIHx8ICFpc0NvbGxhcHNlZENhcmV0KCkpIHtcblx0XHRcdFx0cGluSW1lQ2hyb21lKHsgY2FyZXQ6IHRydWUgfSk7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHR9XG5cdFx0aWYgKHRoaXMgaW5zdGFuY2VvZiBIVE1MRWxlbWVudCAmJiBpc0ltZUNocm9tZUxvY2sodGhpcykpIHJldHVybjtcblx0XHRyZXR1cm4gb3JpZy5jYWxsKHRoaXMsIGFyZyk7XG5cdH07XG5cdEVsZW1lbnQucHJvdG90eXBlLnNjcm9sbEludG9WaWV3ID0gcGF0Y2hlZDtcblx0c2Nyb2xsSW50b1ZpZXdSZXN0b3JlID0gKCkgPT4ge1xuXHRcdGlmIChFbGVtZW50LnByb3RvdHlwZS5zY3JvbGxJbnRvVmlldyA9PT0gcGF0Y2hlZCkgRWxlbWVudC5wcm90b3R5cGUuc2Nyb2xsSW50b1ZpZXcgPSBvcmlnO1xuXHRcdHNjcm9sbEludG9WaWV3UGF0Y2hlZCA9IGZhbHNlO1xuXHRcdHNjcm9sbEludG9WaWV3UmVzdG9yZSA9IG51bGw7XG5cdH07XG59O1xudmFyIHJlc3RvcmVJbWVTY3JvbGxJbnRvVmlldyA9ICgpID0+IHtcblx0c2Nyb2xsSW50b1ZpZXdSZXN0b3JlPy4oKTtcbn07XG52YXIgcGluSW1lQ2hyb21lID0gKG9wdHMpID0+IHtcblx0cGluT3ZlcmxheVNjcm9sbCgpO1xuXHRpZiAoIW9wdHM/LmNhcmV0KSByZXR1cm47XG5cdHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiB7XG5cdFx0cGluT3ZlcmxheVNjcm9sbCgpO1xuXHRcdHBpbkltZUNhcmV0SW5TY3JvbGxwb3J0KCk7XG5cdH0pO1xufTtcbnZhciByZWFkVmlydHVhbEtleWJvYXJkSGVpZ2h0UHggPSAoKSA9PiB0eXBlb2Ygd2luZG93ID09PSBcInVuZGVmaW5lZFwiID8gMCA6IHJlYWRMYXlvdXRWaWV3cG9ydCgpLmtleWJvYXJkO1xudmFyIGdldEF2YWlsU2l6ZSA9ICgpID0+IHtcblx0ZW5zdXJlVmlydHVhbEtleWJvYXJkT3ZlcmxheSgpO1xuXHRjb25zdCB2diA9IHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgPyB3aW5kb3cudmlzdWFsVmlld3BvcnQgOiBudWxsO1xuXHRjb25zdCBsYXlvdXQgPSByZWFkTGF5b3V0Vmlld3BvcnQoKTtcblx0Y29uc3QgdnZCbG9jayA9IHtcblx0XHRcIi0tdnYtd2lkdGhcIjogYCR7dnY/LndpZHRoID8/ICh0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiID8gd2luZG93LmlubmVyV2lkdGggOiAwKX1weGAsXG5cdFx0XCItLXZ2LWhlaWdodFwiOiBgJHt2dj8uaGVpZ2h0ID8/ICh0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiID8gd2luZG93LmlubmVySGVpZ2h0IDogMCl9cHhgLFxuXHRcdFwiLS12di1vZmZzZXQtbGVmdFwiOiBgJHt2dj8ub2Zmc2V0TGVmdCA/PyAwfXB4YCxcblx0XHRcIi0tdnYtb2Zmc2V0LXRvcFwiOiBgJHt2dj8ub2Zmc2V0VG9wID8/IDB9cHhgLFxuXHRcdFwiLS12di1zY2FsZVwiOiBTdHJpbmcodnY/LnNjYWxlID8/IDEpLFxuXHRcdFwiLS1sdi13aWR0aFwiOiBgJHtsYXlvdXQud2lkdGh9cHhgLFxuXHRcdFwiLS1sdi1oZWlnaHRcIjogYCR7bGF5b3V0LmhlaWdodH1weGAsXG5cdFx0XCItLWtleWJvYXJkLW92ZXJsYXktaGVpZ2h0XCI6IGAke2xheW91dC5rZXlib2FyZH1weGAsXG5cdFx0XCItLXZpcnR1YWwta2V5Ym9hcmQtaGVpZ2h0XCI6IGAke2xheW91dC5rZXlib2FyZH1weGBcblx0fTtcblx0aWYgKHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIikgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnJlbW92ZUF0dHJpYnV0ZShcImRhdGEtdmstb3BlblwiKTtcblx0aWYgKHR5cGVvZiBzY3JlZW4gIT0gXCJ1bmRlZmluZWRcIikge1xuXHRcdGNvbnN0IHBoeXMgPSByZWFkUGh5c2ljYWxTY3JlZW4oKTtcblx0XHRjb25zdCBpbm5lclcgPSB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiID8gTnVtYmVyKHdpbmRvdy5pbm5lcldpZHRoKSB8fCAwIDogMDtcblx0XHRjb25zdCBpbm5lckggPSB0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiID8gTnVtYmVyKHdpbmRvdy5pbm5lckhlaWdodCkgfHwgMCA6IDA7XG5cdFx0Y29uc3QgcGFuZVcgPSBNYXRoLm1heChpbm5lclcsIGxheW91dC53aWR0aCk7XG5cdFx0Y29uc3QgcGFuZUggPSBNYXRoLm1heChpbm5lckgsIGxheW91dC5oZWlnaHQpO1xuXHRcdGNvbnN0IHdpbmRvd2VkVyA9ICFuYXRpdmVEaXNwbGF5ICYmIHBhbmVXID4gMCAmJiBwaHlzLndpZHRoID4gcGFuZVcgKyA2NDtcblx0XHRjb25zdCB3aW5kb3dlZEggPSAhbmF0aXZlRGlzcGxheSAmJiBwYW5lSCA+IDAgJiYgcGh5cy5oZWlnaHQgPiBwYW5lSCArIDY0O1xuXHRcdGNvbnN0IGNhcFcgPSB3aW5kb3dlZFcgPyBwYW5lVyA6IE1hdGgubWF4KHBoeXMud2lkdGgsIHBhbmVXKTtcblx0XHRjb25zdCBjYXBIID0gd2luZG93ZWRIID8gcGFuZUggOiBNYXRoLm1heChwaHlzLmhlaWdodCwgcGFuZUgpO1xuXHRcdGNvbnN0IHNjcmVlblcgPSBjYXBXID4gMCA/IGAke2NhcFd9cHhgIDogXCIxMDBsdmlcIjtcblx0XHRjb25zdCBzY3JlZW5IID0gY2FwSCA+IDAgPyBgJHtjYXBIfXB4YCA6IFwiMTAwbHZiXCI7XG5cdFx0Y29uc3QgZGVuc2l0eSA9IG5hdGl2ZURpc3BsYXk/LmRlbnNpdHkgfHwgTnVtYmVyKGRldmljZVBpeGVsUmF0aW8pIHx8IDE7XG5cdFx0Y29uc3QgbmF0aXZlU2NhbGUgPSBuYXRpdmVEaXNwbGF5ID8ge1xuXHRcdFx0XCItLW5hdGl2ZS1kZW5zaXR5XCI6IFN0cmluZyhuYXRpdmVEaXNwbGF5LmRlbnNpdHkgfHwgZGVuc2l0eSksXG5cdFx0XHRcIi0tbmF0aXZlLWRwaVwiOiBTdHJpbmcobmF0aXZlRGlzcGxheS5kZW5zaXR5RHBpIHx8IDApLFxuXHRcdFx0XCItLW5hdGl2ZS1wcGlcIjogU3RyaW5nKG5hdGl2ZURpc3BsYXkucHBpIHx8IDApLFxuXHRcdFx0XCItLW5hdGl2ZS14ZHBpXCI6IFN0cmluZyhuYXRpdmVEaXNwbGF5LnhkcGkgfHwgMCksXG5cdFx0XHRcIi0tbmF0aXZlLXlkcGlcIjogU3RyaW5nKG5hdGl2ZURpc3BsYXkueWRwaSB8fCAwKSxcblx0XHRcdFwiLS1uYXRpdmUtZm9udC1zY2FsZVwiOiBTdHJpbmcobmF0aXZlRGlzcGxheS5mb250U2NhbGUgfHwgMSlcblx0XHR9IDoge307XG5cdFx0cmV0dXJuIHtcblx0XHRcdFwiLS1zY3JlZW4td2lkdGhcIjogc2NyZWVuVyxcblx0XHRcdFwiLS1zY3JlZW4taGVpZ2h0XCI6IHNjcmVlbkgsXG5cdFx0XHRcIi0tYXZhaWwtd2lkdGhcIjogc2NyZWVuVyxcblx0XHRcdFwiLS1hdmFpbC1oZWlnaHRcIjogc2NyZWVuSCxcblx0XHRcdFwiLS12aWV3LWhlaWdodFwiOiBgJHtsYXlvdXQuaGVpZ2h0fXB4YCxcblx0XHRcdFwiLS1waXhlbC1yYXRpb1wiOiBTdHJpbmcoZGVuc2l0eSksXG5cdFx0XHQuLi5uYXRpdmVTY2FsZSxcblx0XHRcdC4uLnZ2QmxvY2tcblx0XHR9O1xuXHR9XG5cdHJldHVybiB7XG5cdFx0XCItLXNjcmVlbi13aWR0aFwiOiBcIjEwMGx2aVwiLFxuXHRcdFwiLS1zY3JlZW4taGVpZ2h0XCI6IFwiMTAwbHZiXCIsXG5cdFx0XCItLWF2YWlsLXdpZHRoXCI6IFwiMTAwbHZpXCIsXG5cdFx0XCItLWF2YWlsLWhlaWdodFwiOiBcIjEwMGx2YlwiLFxuXHRcdFwiLS12aWV3LWhlaWdodFwiOiBgJHtsYXlvdXQuaGVpZ2h0fXB4YCxcblx0XHRcIi0tcGl4ZWwtcmF0aW9cIjogXCIxXCIsXG5cdFx0Li4udnZCbG9ja1xuXHR9O1xufTtcbnZhciBhdmFpbFNpemUgPSBnZXRBdmFpbFNpemUoKTtcbnZhciBjbGFzc2VzID0gW1tcIjpyb290LCA6aG9zdCwgOnNjb3BlXCIsIGF2YWlsU2l6ZV1dO1xudmFyIG9yaWVudGF0aW9uTnVtYmVyTWFwID0ge1xuXHRcInBvcnRyYWl0LXByaW1hcnlcIjogMCxcblx0XCJsYW5kc2NhcGUtcHJpbWFyeVwiOiAxLFxuXHRcInBvcnRyYWl0LXNlY29uZGFyeVwiOiAyLFxuXHRcImxhbmRzY2FwZS1zZWNvbmRhcnlcIjogM1xufTtcbnZhciB1cGRhdGVWUCA9IChldikgPT4ge1xuXHRjb25zdCBydWxlID0gZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50O1xuXHRPYmplY3QuYXNzaWduKGF2YWlsU2l6ZSwgZ2V0QXZhaWxTaXplKCkpO1xuXHRPYmplY3QuZW50cmllcyhhdmFpbFNpemUpLmZvckVhY2goKFtwcm9wTmFtZSwgcHJvcFZhbHVlXSkgPT4ge1xuXHRcdGNvbnN0IGV4aXN0cyA9IHJ1bGU/LnN0eWxlPy5nZXRQcm9wZXJ0eVZhbHVlKHByb3BOYW1lKTtcblx0XHRpZiAoIWV4aXN0cyB8fCBleGlzdHMgIT0gcHJvcFZhbHVlKSBydWxlPy5zdHlsZT8uc2V0UHJvcGVydHk/Lihwcm9wTmFtZSwgcHJvcFZhbHVlIHx8IFwiXCIsIFwiXCIpO1xuXHR9KTtcblx0ZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnN0eWxlLnNldFByb3BlcnR5KFwiLS1vcmllbnRhdGlvbi1zZWNvbmRhcnlcIiwgc2NyZWVuPy5vcmllbnRhdGlvbj8udHlwZT8uZW5kc1dpdGg/LihcInNlY29uZGFyeVwiKSA/IFwiMVwiIDogXCIwXCIpO1xufTtcbnZhciBnZXRDb3JyZWN0T3JpZW50YXRpb24gPSAoKSA9PiB7XG5cdGxldCBvcmllbnRhdGlvblR5cGUgPSBzY3JlZW4/Lm9yaWVudGF0aW9uPy50eXBlIHx8IFwicG9ydHJhaXQtcHJpbWFyeVwiO1xuXHRpZiAoIWdsb2JhbFRoaXMubWF0Y2hNZWRpYShcIigoZGlzcGxheS1tb2RlOiBmdWxsc2NyZWVuKSBvciAoZGlzcGxheS1tb2RlOiBzdGFuZGFsb25lKSBvciAoZGlzcGxheS1tb2RlOiB3aW5kb3ctY29udHJvbHMtb3ZlcmxheSkpXCIpLm1hdGNoZXMpIHtcblx0XHRpZiAobWF0Y2hNZWRpYShcIihvcmllbnRhdGlvbjogcG9ydHJhaXQpXCIpLm1hdGNoZXMpIG9yaWVudGF0aW9uVHlwZSA9IG9yaWVudGF0aW9uVHlwZS5yZXBsYWNlKFwibGFuZHNjYXBlXCIsIFwicG9ydHJhaXRcIik7XG5cdFx0ZWxzZSBpZiAobWF0Y2hNZWRpYShcIihvcmllbnRhdGlvbjogbGFuZHNjYXBlKVwiKS5tYXRjaGVzKSBvcmllbnRhdGlvblR5cGUgPSBvcmllbnRhdGlvblR5cGUucmVwbGFjZShcInBvcnRyYWl0XCIsIFwibGFuZHNjYXBlXCIpO1xuXHR9XG5cdHJldHVybiBvcmllbnRhdGlvblR5cGU7XG59O1xudmFyIHBhc3NpdmVPcHRzJDEgPSB7IHBhc3NpdmU6IHRydWUgfTtcbnZhciBhcHBseUNhcGFjaXRvcktleWJvYXJkSGVpZ2h0ID0gKHJhdykgPT4ge1xuXHRjb25zdCBuZXh0ID0gTnVtYmVyKHJhdykgfHwgMDtcblx0aWYgKG5leHQgPiAwKSBjYXBhY2l0b3JLZXlib2FyZEhlaWdodCA9IG5leHQ7XG5cdHVwZGF0ZVZQKCk7XG5cdHBpbkltZUNocm9tZSh7IGNhcmV0OiB0cnVlIH0pO1xufTtcbnZhciBjbGVhckNhcGFjaXRvcktleWJvYXJkSGVpZ2h0ID0gKCkgPT4ge1xuXHRjYXBhY2l0b3JLZXlib2FyZEhlaWdodCA9IDA7XG5cdHVwZGF0ZVZQKCk7XG59O1xudmFyIGJpbmRXaW5kb3dLZXlib2FyZEV2ZW50cyA9ICgpID0+IHtcblx0aWYgKHdpbmRvd0tleWJvYXJkQm91bmQgfHwgdHlwZW9mIHdpbmRvdyA9PT0gXCJ1bmRlZmluZWRcIikgcmV0dXJuO1xuXHR3aW5kb3dLZXlib2FyZEJvdW5kID0gdHJ1ZTtcblx0Y29uc3Qgb25TaG93ID0gKGV2KSA9PiB7XG5cdFx0Y29uc3QgZSA9IGV2O1xuXHRcdGNvbnN0IGRldGFpbCA9IGUuZGV0YWlsO1xuXHRcdGNvbnN0IGZyb21EZXRhaWwgPSB0eXBlb2YgZGV0YWlsID09PSBcInN0cmluZ1wiID8gKCgpID0+IHtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdHJldHVybiBKU09OLnBhcnNlKGRldGFpbCk/LmtleWJvYXJkSGVpZ2h0O1xuXHRcdFx0fSBjYXRjaCB7XG5cdFx0XHRcdHJldHVybiAwO1xuXHRcdFx0fVxuXHRcdH0pKCkgOiBkZXRhaWw/LmtleWJvYXJkSGVpZ2h0O1xuXHRcdGFwcGx5Q2FwYWNpdG9yS2V5Ym9hcmRIZWlnaHQoZS5rZXlib2FyZEhlaWdodCA/PyBmcm9tRGV0YWlsKTtcblx0fTtcblx0d2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXCJrZXlib2FyZFdpbGxTaG93XCIsIG9uU2hvdyk7XG5cdHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwia2V5Ym9hcmREaWRTaG93XCIsIG9uU2hvdyk7XG5cdHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwia2V5Ym9hcmRXaWxsSGlkZVwiLCBjbGVhckNhcGFjaXRvcktleWJvYXJkSGVpZ2h0KTtcblx0d2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXCJrZXlib2FyZERpZEhpZGVcIiwgY2xlYXJDYXBhY2l0b3JLZXlib2FyZEhlaWdodCk7XG59O1xudmFyIGJpbmRDYXBhY2l0b3JLZXlib2FyZCA9ICgpID0+IHtcblx0YmluZFdpbmRvd0tleWJvYXJkRXZlbnRzKCk7XG5cdGlmIChjYXBhY2l0b3JLZXlib2FyZEJvdW5kIHx8IHR5cGVvZiBnbG9iYWxUaGlzID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm47XG5cdGNvbnN0IGNhcCA9IGdsb2JhbFRoaXMuQ2FwYWNpdG9yO1xuXHRjb25zdCBLZXlib2FyZCA9IGNhcD8uUGx1Z2lucz8uS2V5Ym9hcmQ7XG5cdGlmICghS2V5Ym9hcmQ/LmFkZExpc3RlbmVyKSByZXR1cm47XG5cdGlmICh0eXBlb2YgY2FwLmlzTmF0aXZlUGxhdGZvcm0gPT09IFwiZnVuY3Rpb25cIiAmJiAhY2FwLmlzTmF0aXZlUGxhdGZvcm0oKSkgcmV0dXJuO1xuXHRjYXBhY2l0b3JLZXlib2FyZEJvdW5kID0gdHJ1ZTtcblx0dHJ5IHtcblx0XHRLZXlib2FyZC5zZXRTY3JvbGw/Lih7IGlzRGlzYWJsZWQ6IHRydWUgfSk7XG5cdH0gY2F0Y2gge31cblx0dHJ5IHtcblx0XHRLZXlib2FyZC5zZXRSZXNpemVNb2RlPy4oeyBtb2RlOiBcIm5vbmVcIiB9KTtcblx0fSBjYXRjaCB7fVxuXHRLZXlib2FyZC5hZGRMaXN0ZW5lcihcImtleWJvYXJkV2lsbFNob3dcIiwgKGluZm8pID0+IGFwcGx5Q2FwYWNpdG9yS2V5Ym9hcmRIZWlnaHQoaW5mbz8ua2V5Ym9hcmRIZWlnaHQpKTtcblx0S2V5Ym9hcmQuYWRkTGlzdGVuZXIoXCJrZXlib2FyZERpZFNob3dcIiwgKGluZm8pID0+IGFwcGx5Q2FwYWNpdG9yS2V5Ym9hcmRIZWlnaHQoaW5mbz8ua2V5Ym9hcmRIZWlnaHQpKTtcblx0S2V5Ym9hcmQuYWRkTGlzdGVuZXIoXCJrZXlib2FyZFdpbGxIaWRlXCIsIGNsZWFyQ2FwYWNpdG9yS2V5Ym9hcmRIZWlnaHQpO1xuXHRLZXlib2FyZC5hZGRMaXN0ZW5lcihcImtleWJvYXJkRGlkSGlkZVwiLCBjbGVhckNhcGFjaXRvcktleWJvYXJkSGVpZ2h0KTtcbn07XG52YXIgZW5zdXJlVmlld3BvcnRUcmFja2luZyA9ICgpID0+IHtcblx0aWYgKHZpZXdwb3J0VHJhY2tpbmdTdGFydGVkIHx8IHR5cGVvZiB3aW5kb3cgPT09IFwidW5kZWZpbmVkXCIpIHJldHVybjtcblx0dmlld3BvcnRUcmFja2luZ1N0YXJ0ZWQgPSB0cnVlO1xuXHRiaW5kQ2FwYWNpdG9yS2V5Ym9hcmQoKTtcblx0YmluZE5hdGl2ZURpc3BsYXkoKTtcblx0d2hlbkFueVNjcmVlbkNoYW5nZXMoKCkgPT4ge30pO1xufTtcbnZhciB3aGVuQW55U2NyZWVuQ2hhbmdlcyA9IChjYikgPT4ge1xuXHRsZXQgdGlja2luZyA9IGZhbHNlO1xuXHRjb25zdCB1cGRhdGUgPSAoKSA9PiB7XG5cdFx0aWYgKCF0aWNraW5nKSB7XG5cdFx0XHRyZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4ge1xuXHRcdFx0XHR1cGRhdGVWUCgpO1xuXHRcdFx0XHRjYigpO1xuXHRcdFx0XHR0aWNraW5nID0gZmFsc2U7XG5cdFx0XHR9KTtcblx0XHRcdHRpY2tpbmcgPSB0cnVlO1xuXHRcdH1cblx0fTtcblx0Y29uc3QgdW5zdWJzY3JpYmVycyA9IFtdO1xuXHRiaW5kQ2FwYWNpdG9yS2V5Ym9hcmQoKTtcblx0YmluZE5hdGl2ZURpc3BsYXkoKTtcblx0cGF0Y2hJbWVTY3JvbGxJbnRvVmlldygpO1xuXHR1bnN1YnNjcmliZXJzLnB1c2goYWRkRXZlbnQobmF2aWdhdG9yPy52aXJ0dWFsS2V5Ym9hcmQsIFwiZ2VvbWV0cnljaGFuZ2VcIiwgdXBkYXRlLCBwYXNzaXZlT3B0cyQxKSk7XG5cdHVuc3Vic2NyaWJlcnMucHVzaChhZGRFdmVudChkb2N1bWVudCwgXCJzZWxlY3Rpb25jaGFuZ2VcIiwgKCkgPT4ge1xuXHRcdHBpbk92ZXJsYXlTY3JvbGwoKTtcblx0fSwgcGFzc2l2ZU9wdHMkMSkpO1xuXHR1bnN1YnNjcmliZXJzLnB1c2goYWRkRXZlbnQod2luZG93Py52aXN1YWxWaWV3cG9ydCwgXCJzY3JvbGxcIiwgKCkgPT4ge1xuXHRcdHBpbk92ZXJsYXlTY3JvbGwoKTtcblx0XHR1cGRhdGUoKTtcblx0fSwgcGFzc2l2ZU9wdHMkMSkpO1xuXHR1bnN1YnNjcmliZXJzLnB1c2goYWRkRXZlbnQod2luZG93LCBcInNjcm9sbFwiLCAoKSA9PiB7XG5cdFx0cGluT3ZlcmxheVNjcm9sbCgpO1xuXHR9LCB7XG5cdFx0Y2FwdHVyZTogdHJ1ZSxcblx0XHRwYXNzaXZlOiB0cnVlXG5cdH0pKTtcblx0dW5zdWJzY3JpYmVycy5wdXNoKGFkZEV2ZW50KGRvY3VtZW50LCBcInNjcm9sbFwiLCAoKSA9PiB7XG5cdFx0cGluT3ZlcmxheVNjcm9sbCgpO1xuXHR9LCB7XG5cdFx0Y2FwdHVyZTogdHJ1ZSxcblx0XHRwYXNzaXZlOiB0cnVlXG5cdH0pKTtcblx0dW5zdWJzY3JpYmVycy5wdXNoKGFkZEV2ZW50KHdpbmRvdz8udmlzdWFsVmlld3BvcnQsIFwicmVzaXplXCIsICgpID0+IHtcblx0XHRwaW5JbWVDaHJvbWUoeyBjYXJldDogdHJ1ZSB9KTtcblx0XHR1cGRhdGUoKTtcblx0fSwgcGFzc2l2ZU9wdHMkMSkpO1xuXHR1bnN1YnNjcmliZXJzLnB1c2goYWRkRXZlbnQoc2NyZWVuPy5vcmllbnRhdGlvbiwgXCJjaGFuZ2VcIiwgKCkgPT4ge1xuXHRcdHF1ZXVlTmF0aXZlRGlzcGxheVJlZnJlc2goKTtcblx0XHR1cGRhdGUoKTtcblx0fSkpO1xuXHR1bnN1YnNjcmliZXJzLnB1c2goYWRkRXZlbnQod2luZG93LCBcInJlc2l6ZVwiLCAoKSA9PiB7XG5cdFx0cXVldWVOYXRpdmVEaXNwbGF5UmVmcmVzaCgpO1xuXHRcdHVwZGF0ZSgpO1xuXHR9KSk7XG5cdHVuc3Vic2NyaWJlcnMucHVzaChhZGRFdmVudChkb2N1bWVudD8uZG9jdW1lbnRFbGVtZW50LCBcImZ1bGxzY3JlZW5jaGFuZ2VcIiwgKCkgPT4ge1xuXHRcdHF1ZXVlTmF0aXZlRGlzcGxheVJlZnJlc2goKTtcblx0XHR1cGRhdGUoKTtcblx0fSkpO1xuXHR1bnN1YnNjcmliZXJzLnB1c2goYWRkRXZlbnQoZG9jdW1lbnQsIFwiRE9NQ29udGVudExvYWRlZFwiLCB1cGRhdGUpKTtcblx0dW5zdWJzY3JpYmVycy5wdXNoKGFkZEV2ZW50KG1hdGNoTWVkaWEoXCIob3JpZW50YXRpb246IHBvcnRyYWl0KVwiKSwgXCJjaGFuZ2VcIiwgKCkgPT4ge1xuXHRcdHF1ZXVlTmF0aXZlRGlzcGxheVJlZnJlc2goKTtcblx0XHR1cGRhdGUoKTtcblx0fSkpO1xuXHR1bnN1YnNjcmliZXJzLnB1c2goYWRkRXZlbnQobWF0Y2hNZWRpYShcIihvcmllbnRhdGlvbjogbGFuZHNjYXBlKVwiKSwgXCJjaGFuZ2VcIiwgKCkgPT4ge1xuXHRcdHF1ZXVlTmF0aXZlRGlzcGxheVJlZnJlc2goKTtcblx0XHR1cGRhdGUoKTtcblx0fSkpO1xuXHR1bnN1YnNjcmliZXJzLnB1c2goYWRkRXZlbnQoZG9jdW1lbnQsIFwiZm9jdXNpblwiLCAoKSA9PiB7XG5cdFx0YmluZENhcGFjaXRvcktleWJvYXJkKCk7XG5cdFx0YmluZE5hdGl2ZURpc3BsYXkoKTtcblx0XHRlbnN1cmVWaXJ0dWFsS2V5Ym9hcmRPdmVybGF5KCk7XG5cdFx0aWYgKGlzSW1lVGFyZ2V0KGRlZXBBY3RpdmVFbGVtZW50KCkpIHx8IGlzSW1lVGFyZ2V0KGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQpKSB7XG5cdFx0XHRsYXlvdXRMb2NrVyA9IE1hdGgubWF4KGxheW91dExvY2tXLCBOdW1iZXIod2luZG93LmlubmVyV2lkdGgpIHx8IDAsIE51bWJlcih3aW5kb3cudmlzdWFsVmlld3BvcnQ/LndpZHRoKSB8fCAwKTtcblx0XHRcdGxheW91dExvY2tIID0gTWF0aC5tYXgobGF5b3V0TG9ja0gsIE51bWJlcih3aW5kb3cuaW5uZXJIZWlnaHQpIHx8IDAsIE51bWJlcih3aW5kb3cudmlzdWFsVmlld3BvcnQ/LmhlaWdodCkgfHwgMCk7XG5cdFx0fVxuXHRcdHBpbkltZUNocm9tZSh7IGNhcmV0OiB0cnVlIH0pO1xuXHRcdHVwZGF0ZSgpO1xuXHR9LCB7XG5cdFx0Y2FwdHVyZTogdHJ1ZSxcblx0XHRwYXNzaXZlOiB0cnVlXG5cdH0pKTtcblx0dW5zdWJzY3JpYmVycy5wdXNoKGFkZEV2ZW50KGRvY3VtZW50LCBcImZvY3Vzb3V0XCIsIHVwZGF0ZSwgcGFzc2l2ZU9wdHMkMSkpO1xuXHRlbnN1cmVWaXJ0dWFsS2V5Ym9hcmRPdmVybGF5KCk7XG5cdHVwZGF0ZSgpO1xuXHRydW5XaGVuSWRsZSgoKSA9PiB1cGRhdGUoKSwgMTAwKTtcblx0cmV0dXJuICgpID0+IHVuc3Vic2NyaWJlcnMuZm9yRWFjaCgodW5zdWIpID0+IHVuc3ViKCkpO1xufTtcbnZhciBmaXhPcmllbnRUb1NjcmVlbiA9IChlbGVtZW50KSA9PiB7XG5cdGlmICghZWxlbWVudD8uY2xhc3NMaXN0Py5jb250YWlucz8uKFwibmF0aXZlLXBvcnRyYWl0LW9wdGltaXplZFwiKSkge1xuXHRcdGVsZW1lbnQ/LmNsYXNzTGlzdD8uYWRkPy4oXCJuYXRpdmUtcG9ydHJhaXQtb3B0aW1pemVkXCIpO1xuXHRcdHJldHVybiB3aGVuQW55U2NyZWVuQ2hhbmdlcygoKSA9PiB7XG5cdFx0XHRjb25zdCBuZXh0ID0gb3JpZW50YXRpb25OdW1iZXJNYXA/LltnZXRDb3JyZWN0T3JpZW50YXRpb24oKV0gPz8gMDtcblx0XHRcdGVsZW1lbnQub3JpZW50ID0gbmV4dDtcblx0XHRcdGVsZW1lbnQuc2V0QXR0cmlidXRlPy4oXCJvcmllbnRcIiwgU3RyaW5nKG5leHQpKTtcblx0XHRcdGVsZW1lbnQuc3R5bGU/LnNldFByb3BlcnR5Py4oXCItLW9yaWVudFwiLCBTdHJpbmcobmV4dCkpO1xuXHRcdH0pO1xuXHR9XG59O1xuaWYgKHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIikge1xuXHRlbnN1cmVWaXJ0dWFsS2V5Ym9hcmRPdmVybGF5KCk7XG5cdGlmIChkb2N1bWVudC5yZWFkeVN0YXRlID09PSBcImxvYWRpbmdcIikgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcIkRPTUNvbnRlbnRMb2FkZWRcIiwgKCkgPT4gZW5zdXJlVmlydHVhbEtleWJvYXJkT3ZlcmxheSgpLCB7IG9uY2U6IHRydWUgfSk7XG59XG5cbi8vIHNyYy9hZ2F0ZS9NZWFzdXJlLnRzXG52YXIgY3R4ID0gbnVsbDtcbnZhciBjdHhQcm9iZWQgPSBmYWxzZTtcbnZhciBtZWFzdXJlQ29udGV4dCA9ICgpID0+IHtcblx0aWYgKGN0eFByb2JlZCkgcmV0dXJuIGN0eDtcblx0Y3R4UHJvYmVkID0gdHJ1ZTtcblx0dHJ5IHtcblx0XHRpZiAodHlwZW9mIE9mZnNjcmVlbkNhbnZhcyA9PT0gXCJmdW5jdGlvblwiKSBjdHggPSBuZXcgT2Zmc2NyZWVuQ2FudmFzKDEsIDEpLmdldENvbnRleHQoXCIyZFwiKTtcblx0XHRlbHNlIGlmICh0eXBlb2YgZG9jdW1lbnQgIT09IFwidW5kZWZpbmVkXCIgJiYgdHlwZW9mIGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQgPT09IFwiZnVuY3Rpb25cIikge1xuXHRcdFx0Y29uc3QgY2FudmFzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImNhbnZhc1wiKTtcblx0XHRcdGNhbnZhcy53aWR0aCA9IDE7XG5cdFx0XHRjYW52YXMuaGVpZ2h0ID0gMTtcblx0XHRcdGN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KFwiMmRcIik7XG5cdFx0fVxuXHR9IGNhdGNoIHtcblx0XHRjdHggPSBudWxsO1xuXHR9XG5cdHJldHVybiBjdHg7XG59O1xudmFyIGluaXRUZXh0U3R5bGUgPSAoZWxlbWVudCwgY3R4KSA9PiB7XG5cdGNvbnN0IHN0eWxlID0gZ2V0Q29tcHV0ZWRTdHlsZShlbGVtZW50LCBcIlwiKTtcblx0aWYgKGN0eCAmJiBzdHlsZSkge1xuXHRcdGNvbnN0IGZvbnRXZWlnaHQgPSBzdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKFwiZm9udC13ZWlnaHRcIikgfHwgXCJub3JtYWxcIjtcblx0XHRjb25zdCBmb250U2l6ZSA9IHN0eWxlLmdldFByb3BlcnR5VmFsdWUoXCJmb250LXNpemVcIikgfHwgXCIxNnB4XCI7XG5cdFx0Y29uc3QgZm9udEZhbWlseSA9IHN0eWxlLmdldFByb3BlcnR5VmFsdWUoXCJmb250LWZhbWlseVwiKSB8fCBcIlRpbWVzIE5ldyBSb21hblwiO1xuXHRcdGNvbnN0IGZvbnRTdHJldGNoID0gc3R5bGUuZ2V0UHJvcGVydHlWYWx1ZShcImZvbnQtc3RyZXRjaFwiKSB8fCBcIm5vcm1hbFwiO1xuXHRcdHRyeSB7XG5cdFx0XHRjdHguZm9udFN0cmV0Y2ggPSBmb250U3RyZXRjaC5pbmNsdWRlcyhcIiVcIikgPyBcIm5vcm1hbFwiIDogZm9udFN0cmV0Y2g7XG5cdFx0fSBjYXRjaCAoZSkge31cblx0XHR0cnkge1xuXHRcdFx0Y3R4LmxldHRlclNwYWNpbmcgPSBzdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKFwibGV0dGVyLXNwYWNpbmdcIikgfHwgXCJub3JtYWxcIjtcblx0XHR9IGNhdGNoIChlKSB7fVxuXHRcdHRyeSB7XG5cdFx0XHRjdHguZm9udEtlcm5pbmcgPSBzdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKFwiZm9udC1rZXJuaW5nXCIpIHx8IFwiYXV0b1wiO1xuXHRcdH0gY2F0Y2ggKGUpIHt9XG5cdFx0dHJ5IHtcblx0XHRcdGN0eC5mb250VmFyaWFudENhcHMgPSBzdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKFwiZm9udC12YXJpYW50LWNhcHNcIikgfHwgXCJub3JtYWxcIjtcblx0XHR9IGNhdGNoIChlKSB7fVxuXHRcdHRyeSB7XG5cdFx0XHRjdHguZm9udCA9IGAke2ZvbnRXZWlnaHR9ICR7Zm9udFNpemV9ICR7Zm9udEZhbWlseX1gO1xuXHRcdH0gY2F0Y2ggKGUpIHt9XG5cdH1cbn07XG52YXIgbWVhc3VyZVRleHQgPSAodGV4dCwgZWxlbWVudCkgPT4ge1xuXHRjb25zdCBjb250ZXh0ID0gbWVhc3VyZUNvbnRleHQoKTtcblx0aWYgKGNvbnRleHQpIHtcblx0XHRpbml0VGV4dFN0eWxlKGVsZW1lbnQsIGNvbnRleHQpO1xuXHRcdHRyeSB7XG5cdFx0XHRyZXR1cm4gY29udGV4dC5tZWFzdXJlVGV4dCh0ZXh0KTtcblx0XHR9IGNhdGNoIChlKSB7fVxuXHR9XG5cdHJldHVybiB7IHdpZHRoOiBudWxsIH07XG59O1xudmFyIG1lYXN1cmVJbnB1dEluRm9jdXMgPSAoaW5wdXQpID0+IHtcblx0Y29uc3QgdGV4dCA9IGlucHV0LnZhbHVlLnNsaWNlKDAsIGlucHV0LnNlbGVjdGlvbkVuZCB8fCAwKTtcblx0cmV0dXJuIG1lYXN1cmVUZXh0KHRleHQsIGlucHV0KTtcbn07XG52YXIgY29tcHV0ZUNhcmV0UG9zaXRpb24gPSAoaW5wdXQsIHBvaW50KSA9PiB7XG5cdGNvbnN0IHRleHQgPSBpbnB1dD8udmFsdWUgfHwgXCJcIjtcblx0Y29uc3QgY29udGV4dCA9IG1lYXN1cmVDb250ZXh0KCk7XG5cdGlmIChjb250ZXh0KSB7XG5cdFx0aW5pdFRleHRTdHlsZShpbnB1dCwgY29udGV4dCk7XG5cdFx0bGV0IGN1cnJlbnRXaWR0aCA9IDA7XG5cdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCB0ZXh0Lmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjdXJyZW50V2lkdGggPSBjb250ZXh0Lm1lYXN1cmVUZXh0KHRleHQuc2xpY2UoMCwgaSkpPy53aWR0aDtcblx0XHRcdGlmIChjdXJyZW50V2lkdGggPT0gbnVsbCkgcmV0dXJuIHRleHQubGVuZ3RoO1xuXHRcdFx0aWYgKGN1cnJlbnRXaWR0aCAhPSBudWxsICYmIGN1cnJlbnRXaWR0aCA+PSBwb2ludFswXSkgcmV0dXJuIE1hdGgubWF4KGkgLSAxLCAwKTtcblx0XHR9XG5cdH1cblx0cmV0dXJuIHRleHQubGVuZ3RoO1xufTtcbnZhciBjb21wdXRlQ2FyZXRQb3NpdGlvbkZyb21DbGllbnQgPSAoaW5wdXQsIGNsaWVudCkgPT4ge1xuXHRjb25zdCBib3ggPSBpbnB1dC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcblx0Y29uc3QgcG9pbnQgPSBbY2xpZW50WzBdIC0gYm94LmxlZnQgLyB1bmZpeGVkQ2xpZW50Wm9vbSgpLCBjbGllbnRbMV0gLSBib3gudG9wIC8gdW5maXhlZENsaWVudFpvb20oKV07XG5cdHJldHVybiBjb21wdXRlQ2FyZXRQb3NpdGlvbihpbnB1dCwgcG9pbnQpO1xufTtcblxuLy8gc3JjL2FnYXRlL0xhdW5jaGVyR3JpZC50c1xudmFyIHJlYWRMYXVuY2hlckxheW91dEZyb21FbGVtZW50ID0gKGVsLCBsYXlvdXRPdmVycmlkZSkgPT4ge1xuXHRjb25zdCBjID0gcGFyc2VJbnQoZWwuZ2V0QXR0cmlidXRlKFwiZGF0YS1ncmlkLWNvbHVtbnNcIikgfHwgXCJcIiwgMTApO1xuXHRjb25zdCByID0gcGFyc2VJbnQoZWwuZ2V0QXR0cmlidXRlKFwiZGF0YS1ncmlkLXJvd3NcIikgfHwgXCJcIiwgMTApO1xuXHRjb25zdCBiYXNlID0gbm9ybWFsaXplR3JpZExheW91dChsYXlvdXRPdmVycmlkZSA/PyBbNCwgOF0pO1xuXHRyZXR1cm4gW051bWJlci5pc0Zpbml0ZShjKSAmJiBjID4gMCA/IGMgOiBiYXNlWzBdLCBOdW1iZXIuaXNGaW5pdGUocikgJiYgciA+IDAgPyByIDogYmFzZVsxXV07XG59O1xudmFyIHJlc29sdmVHcmlkQ2VsbEZyb21DbGllbnRQb2ludCA9IChncmlkU3lzdGVtLCBjbGllbnRQb2ludCwgYXJncywgbW9kZSA9IFwiZmxvb3JcIikgPT4ge1xuXHRpZiAoIWdyaWRTeXN0ZW0pIHJldHVybiBbMCwgMF07XG5cdGNvbnN0IHJlY3QgPSBncmlkU3lzdGVtLmdldEJvdW5kaW5nQ2xpZW50UmVjdD8uKCk7XG5cdGlmICghcmVjdCkgcmV0dXJuIFswLCAwXTtcblx0Y29uc3QgbGF5b3V0ID0gcmVhZExhdW5jaGVyTGF5b3V0RnJvbUVsZW1lbnQoZ3JpZFN5c3RlbSwgYXJncz8ubGF5b3V0KTtcblx0Y29uc3Qgb3JpZW50ID0gb3JpZW50T2YoZ3JpZFN5c3RlbSk7XG5cdGNvbnN0IGNzID0gZ2xvYmFsVGhpcy5nZXRDb21wdXRlZFN0eWxlPy4oZ3JpZFN5c3RlbSk7XG5cdGNvbnN0IHBsID0gcGFyc2VGbG9hdChjcz8ucGFkZGluZ0xlZnQpIHx8IDA7XG5cdGNvbnN0IHB0ID0gcGFyc2VGbG9hdChjcz8ucGFkZGluZ1RvcCkgfHwgMDtcblx0Y29uc3QgcHIgPSBwYXJzZUZsb2F0KGNzPy5wYWRkaW5nUmlnaHQpIHx8IDA7XG5cdGNvbnN0IHBiID0gcGFyc2VGbG9hdChjcz8ucGFkZGluZ0JvdHRvbSkgfHwgMDtcblx0Y29uc3QgY29udGVudFcgPSBNYXRoLm1heCgxLCAocmVjdC53aWR0aCB8fCBncmlkU3lzdGVtLmNsaWVudFdpZHRoIHx8IDEpIC0gcGwgLSBwcik7XG5cdGNvbnN0IGNvbnRlbnRIID0gTWF0aC5tYXgoMSwgKHJlY3QuaGVpZ2h0IHx8IGdyaWRTeXN0ZW0uY2xpZW50SGVpZ2h0IHx8IDEpIC0gcHQgLSBwYik7XG5cdGNvbnN0IGNzQ29vcmQgPSBbKGNsaWVudFBvaW50Py5bMF0gfHwgMCkgLSByZWN0LmxlZnQgLSBwbCwgKGNsaWVudFBvaW50Py5bMV0gfHwgMCkgLSByZWN0LnRvcCAtIHB0XTtcblx0cmV0dXJuIHJlc29sdmVMb2NhbFBvaW50VG9HcmlkQ2VsbChjc0Nvb3JkLCBbY29udGVudFcsIGNvbnRlbnRIXSwgbGF5b3V0LCBvcmllbnQsIHtcblx0XHRtb2RlLFxuXHRcdHJlZGlyZWN0OiB7XG5cdFx0XHRpdGVtOiBhcmdzPy5pdGVtLFxuXHRcdFx0bGlzdDogYXJncz8ubGlzdCxcblx0XHRcdGl0ZW1zOiBhcmdzPy5pdGVtc1xuXHRcdH1cblx0fSk7XG59O1xuXG4vLyBzcmMvZGVjb3IvQW5pbWF0aW9uLnRzXG52YXIgYW5pbWF0ZVNob3cgPSAodGFyZ2V0KSA9PiBhcHBlYXIodGFyZ2V0LCBkZWNvclNob3cpO1xudmFyIGFuaW1hdGVIaWRlID0gKHRhcmdldCkgPT4gZGlzYXBwZWFyKHRhcmdldCwgZGVjb3JIaWRlKTtcblxuLy8gc3JjL2RlY29yL1NoYXBlLnRzXG52YXIgV2F2eVNoYXBlZENpcmNsZSA9IChzdGVwcyA9IDEwMCwgYW1wbGl0dWRlID0gLjA1LCBmcmVxID0gOCkgPT4ge1xuXHRjb25zdCBwb2ludHMgPSBbXTtcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSBwb2ludHMucHVzaChpIC8gc3RlcHMpO1xuXHRjb25zdCBhbmdsZSA9IChzdGVwKSA9PiB7XG5cdFx0cmV0dXJuIGBjYWxjKCR7c3RlcH1yYWQgKiBwaSAqIDIpYDtcblx0fTtcblx0Y29uc3QgdmFyaWFudCA9IChzdGVwKSA9PiB7XG5cdFx0cmV0dXJuIGBjYWxjKGNhbGMoY29zKGNhbGModmFyKC0tY2xpcC1mcmVxLCA4KSAqICR7YW5nbGUoc3RlcCl9KSkgKiAwLjUgKyAwLjUpICogdmFyKC0tY2xpcC1hbXBsaXR1ZGUsIDApKWA7XG5cdH07XG5cdGNvbnN0IGZ1bmMgPSAoc3RlcCkgPT4gW2BjYWxjKGNhbGMoMC41ICsgY2FsYyhjb3MoJHthbmdsZShzdGVwKX0pICogY2FsYygwLjUgLSAke3ZhcmlhbnQoc3RlcCl9KSkpICogdmFyKC0taWNvbi1zaXplLCAxMDAlKSlgLCBgY2FsYyhjYWxjKDAuNSArIGNhbGMoc2luKCR7YW5nbGUoc3RlcCl9KSAqIGNhbGMoMC41IC0gJHt2YXJpYW50KHN0ZXApfSkpKSAqIHZhcigtLWljb24tc2l6ZSwgMTAwJSkpYF07XG5cdHJldHVybiB7XG5cdFx0XCItLWNsaXAtYW1wbGl0dWRlXCI6IGFtcGxpdHVkZSxcblx0XHRcIi0tY2xpcC1mcmVxXCI6IGZyZXEsXG5cdFx0XCItLWNsaXAtcGF0aFwiOiBgcG9seWdvbigke3BvaW50cy5tYXAoKHN0ZXApID0+IHtcblx0XHRcdHJldHVybiBmdW5jKHN0ZXApLmpvaW4oXCIgXCIpO1xuXHRcdH0pLmpvaW4oXCIsIFwiKX0pYFxuXHR9O1xufTtcblxuLy8gc3JjL21peGluL09ic2VydmVyLnRzXG52YXIgb25Cb3JkZXJPYnNlcnZlU3ltYm9sID0gU3ltYm9sLmZvcihcImRvbS50c0BvbkJvcmRlck9ic2VydmVcIik7XG52YXIgb25Cb3JkZXJPYnNlcnZlJDEgPSBnbG9iYWxUaGlzW29uQm9yZGVyT2JzZXJ2ZVN5bWJvbF0gPz89IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xudmFyIG9uQ29udGVudE9ic2VydmVTeW1ib2wgPSBTeW1ib2wuZm9yKFwiZG9tLnRzQG9uQ29udGVudE9ic2VydmVcIik7XG52YXIgb25Db250ZW50T2JzZXJ2ZSQxID0gZ2xvYmFsVGhpc1tvbkNvbnRlbnRPYnNlcnZlU3ltYm9sXSA/Pz0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG52YXIgdW53cmFwRnJvbVF1ZXJ5ID0gKGVsZW1lbnQpID0+IHtcblx0aWYgKHR5cGVvZiBlbGVtZW50Py5jdXJyZW50ID09IFwib2JqZWN0XCIpIGVsZW1lbnQgPSBlbGVtZW50Py5lbGVtZW50ID8/IGVsZW1lbnQ/LmN1cnJlbnQgPz8gKHR5cGVvZiBlbGVtZW50Py5zZWxmID09IFwib2JqZWN0XCIgPyBlbGVtZW50Py5zZWxmIDogbnVsbCkgPz8gZWxlbWVudDtcblx0cmV0dXJuIGVsZW1lbnQ7XG59O1xudmFyIG5vcm1hbGl6ZVNlbGVjdG9yID0gKHNlbGVjdG9yLCBmYWxsYmFjayA9IFwiKlwiKSA9PiB7XG5cdGlmICh0eXBlb2Ygc2VsZWN0b3IgIT09IFwic3RyaW5nXCIpIHJldHVybiBmYWxsYmFjaztcblx0cmV0dXJuIHNlbGVjdG9yLnRyaW0oKSB8fCBmYWxsYmFjaztcbn07XG52YXIgc2FmZVF1ZXJ5U2VsZWN0b3JBbGwgPSAoZWwsIHNlbGVjdG9yKSA9PiB7XG5cdGlmICghZWwgfHwgdHlwZW9mIGVsLnF1ZXJ5U2VsZWN0b3JBbGwgIT09IFwiZnVuY3Rpb25cIikgcmV0dXJuIFtdO1xuXHRjb25zdCBzZWwgPSBub3JtYWxpemVTZWxlY3RvcihzZWxlY3RvciwgXCJcIik7XG5cdGlmICghc2VsKSByZXR1cm4gW107XG5cdHRyeSB7XG5cdFx0cmV0dXJuIEFycmF5LmZyb20oZWwucXVlcnlTZWxlY3RvckFsbChzZWwpIHx8IFtdKTtcblx0fSBjYXRjaCB7XG5cdFx0cmV0dXJuIFtdO1xuXHR9XG59O1xudmFyIHNhZmVNYXRjaGVzID0gKGVsLCBzZWxlY3RvcikgPT4ge1xuXHRpZiAoIWVsIHx8IHR5cGVvZiBlbC5tYXRjaGVzICE9PSBcImZ1bmN0aW9uXCIpIHJldHVybiBmYWxzZTtcblx0Y29uc3Qgc2VsID0gbm9ybWFsaXplU2VsZWN0b3Ioc2VsZWN0b3IsIFwiXCIpO1xuXHRpZiAoIXNlbCkgcmV0dXJuIGZhbHNlO1xuXHR0cnkge1xuXHRcdHJldHVybiAhIWVsLm1hdGNoZXMoc2VsKTtcblx0fSBjYXRjaCB7XG5cdFx0cmV0dXJuIGZhbHNlO1xuXHR9XG59O1xudmFyIG9ic2VydmVDb250ZW50Qm94ID0gKGVsZW1lbnQsIGNiKSA9PiB7XG5cdGlmICghb25Db250ZW50T2JzZXJ2ZSQxLmhhcyhlbGVtZW50ID0gdW53cmFwRnJvbVF1ZXJ5KGVsZW1lbnQpKSkge1xuXHRcdGNvbnN0IGNhbGxiYWNrcyA9IFtdO1xuXHRcdGNvbnN0IG9ic2VydmVyID0gbmV3IFJlc2l6ZU9ic2VydmVyKChlbnRyaWVzKSA9PiB7XG5cdFx0XHRmb3IgKGNvbnN0IGVudHJ5IG9mIGVudHJpZXMpIGlmIChlbnRyeS5jb250ZW50Qm94U2l6ZSkge1xuXHRcdFx0XHRjb25zdCBjb250ZW50Qm94U2l6ZSA9IGVudHJ5LmNvbnRlbnRCb3hTaXplWzBdO1xuXHRcdFx0XHRpZiAoY29udGVudEJveFNpemUpIGNhbGxiYWNrcy5mb3JFYWNoKChjYikgPT4gY2I/Lihjb250ZW50Qm94U2l6ZSwgb2JzZXJ2ZXIpKTtcblx0XHRcdH1cblx0XHR9KTtcblx0XHRjYj8uKHtcblx0XHRcdGlubGluZVNpemU6IGVsZW1lbnQuY2xpZW50V2lkdGgsXG5cdFx0XHRibG9ja1NpemU6IGVsZW1lbnQuY2xpZW50SGVpZ2h0XG5cdFx0fSwgb2JzZXJ2ZXIpO1xuXHRcdG9uQ29udGVudE9ic2VydmUkMS5zZXQoZWxlbWVudCwgY2FsbGJhY2tzKTtcblx0XHRpZiAoKGVsZW1lbnQ/LmVsZW1lbnQgPz8gZWxlbWVudCkgaW5zdGFuY2VvZiBOb2RlKSBvYnNlcnZlci5vYnNlcnZlKGVsZW1lbnQ/LmVsZW1lbnQgPz8gZWxlbWVudCwgeyBib3g6IFwiY29udGVudC1ib3hcIiB9KTtcblx0fVxuXHRvbkNvbnRlbnRPYnNlcnZlJDEuZ2V0KGVsZW1lbnQpPy5wdXNoPy4oY2IpO1xuXHRyZXR1cm4geyBkaXNjb25uZWN0OiAoKSA9PiBvbkNvbnRlbnRPYnNlcnZlJDEuZ2V0KGVsZW1lbnQpPy5zcGxpY2U/LihvbkNvbnRlbnRPYnNlcnZlJDEuZ2V0KGVsZW1lbnQpPy5pbmRleE9mKGNiKSB8fCAtMSwgMSkgfTtcbn07XG52YXIgb2JzZXJ2ZUJvcmRlckJveCA9IChlbGVtZW50LCBjYikgPT4ge1xuXHRpZiAoIW9uQm9yZGVyT2JzZXJ2ZSQxLmhhcyhlbGVtZW50ID0gdW53cmFwRnJvbVF1ZXJ5KGVsZW1lbnQpKSkge1xuXHRcdGNvbnN0IGNhbGxiYWNrcyA9IFtdO1xuXHRcdGNvbnN0IG9ic2VydmVyID0gbmV3IFJlc2l6ZU9ic2VydmVyKChlbnRyaWVzKSA9PiB7XG5cdFx0XHRmb3IgKGNvbnN0IGVudHJ5IG9mIGVudHJpZXMpIGlmIChlbnRyeS5ib3JkZXJCb3hTaXplKSB7XG5cdFx0XHRcdGNvbnN0IGJvcmRlckJveFNpemUgPSBlbnRyeS5ib3JkZXJCb3hTaXplWzBdO1xuXHRcdFx0XHRpZiAoYm9yZGVyQm94U2l6ZSkgY2FsbGJhY2tzLmZvckVhY2goKGNiKSA9PiBjYj8uKGJvcmRlckJveFNpemUsIG9ic2VydmVyKSk7XG5cdFx0XHR9XG5cdFx0fSk7XG5cdFx0Y2I/Lih7XG5cdFx0XHRpbmxpbmVTaXplOiBlbGVtZW50Lm9mZnNldFdpZHRoLFxuXHRcdFx0YmxvY2tTaXplOiBlbGVtZW50Lm9mZnNldEhlaWdodFxuXHRcdH0sIG9ic2VydmVyKTtcblx0XHRvbkJvcmRlck9ic2VydmUkMS5zZXQoZWxlbWVudCwgY2FsbGJhY2tzKTtcblx0XHRpZiAoKGVsZW1lbnQ/LmVsZW1lbnQgPz8gZWxlbWVudCkgaW5zdGFuY2VvZiBOb2RlKSBvYnNlcnZlci5vYnNlcnZlKGVsZW1lbnQ/LmVsZW1lbnQgPz8gZWxlbWVudCwgeyBib3g6IFwiYm9yZGVyLWJveFwiIH0pO1xuXHR9XG5cdG9uQm9yZGVyT2JzZXJ2ZSQxLmdldChlbGVtZW50KT8ucHVzaD8uKGNiKTtcblx0cmV0dXJuIHsgZGlzY29ubmVjdDogKCkgPT4gb25Cb3JkZXJPYnNlcnZlJDEuZ2V0KGVsZW1lbnQpPy5zcGxpY2U/LihvbkJvcmRlck9ic2VydmUkMS5nZXQoZWxlbWVudCk/LmluZGV4T2YoY2IpIHx8IC0xLCAxKSB9O1xufTtcbnZhciBvYnNlcnZlQXR0cmlidXRlID0gKGVsZW1lbnQsIGF0dHJpYnV0ZSwgY2IpID0+IHtcblx0aWYgKHR5cGVvZiBlbGVtZW50Py5zZWxlY3RvciA9PSBcInN0cmluZ1wiKSByZXR1cm4gb2JzZXJ2ZUF0dHJpYnV0ZUJ5U2VsZWN0b3IoZWxlbWVudCwgZWxlbWVudD8uc2VsZWN0b3IsIGF0dHJpYnV0ZSwgY2IpO1xuXHRjb25zdCBhdHRyaWJ1dGVMaXN0ID0gbmV3IFNldCgoYXR0cmlidXRlLnNwbGl0KFwiLFwiKSB8fCBbYXR0cmlidXRlXSkubWFwKChzKSA9PiBzLnRyaW0oKSkpO1xuXHRjb25zdCBvYnNlcnZlciA9IG5ldyBNdXRhdGlvbk9ic2VydmVyKChtdXRhdGlvbkxpc3QsIG9ic2VydmVyKSA9PiB7XG5cdFx0Zm9yIChjb25zdCBtdXRhdGlvbiBvZiBtdXRhdGlvbkxpc3QpIGlmIChtdXRhdGlvbi5hdHRyaWJ1dGVOYW1lICYmIGF0dHJpYnV0ZUxpc3QuaGFzKG11dGF0aW9uLmF0dHJpYnV0ZU5hbWUpKSBjYihtdXRhdGlvbiwgb2JzZXJ2ZXIpO1xuXHR9KTtcblx0aWYgKChlbGVtZW50Py5lbGVtZW50ID8/IGVsZW1lbnQpIGluc3RhbmNlb2YgTm9kZSkgb2JzZXJ2ZXIub2JzZXJ2ZShlbGVtZW50ID0gdW53cmFwRnJvbVF1ZXJ5KGVsZW1lbnQpLCB7XG5cdFx0YXR0cmlidXRlczogdHJ1ZSxcblx0XHRhdHRyaWJ1dGVPbGRWYWx1ZTogdHJ1ZSxcblx0XHRhdHRyaWJ1dGVGaWx0ZXI6IFsuLi5hdHRyaWJ1dGVMaXN0XVxuXHR9KTtcblx0YXR0cmlidXRlTGlzdC5mb3JFYWNoKChhdHRyaWJ1dGUpID0+IGNiKHtcblx0XHR0YXJnZXQ6IGVsZW1lbnQsXG5cdFx0dHlwZTogXCJhdHRyaWJ1dGVzXCIsXG5cdFx0YXR0cmlidXRlTmFtZTogYXR0cmlidXRlLFxuXHRcdG9sZFZhbHVlOiBlbGVtZW50Py5nZXRBdHRyaWJ1dGU/LihhdHRyaWJ1dGUpXG5cdH0sIG9ic2VydmVyKSk7XG5cdHJldHVybiBvYnNlcnZlcjtcbn07XG52YXIgb2JzZXJ2ZUF0dHJpYnV0ZUJ5U2VsZWN0b3IgPSAoZWxlbWVudCwgc2VsZWN0b3IsIGF0dHJpYnV0ZSwgY2IpID0+IHtcblx0Y29uc3Qgc2VsID0gbm9ybWFsaXplU2VsZWN0b3Ioc2VsZWN0b3IpO1xuXHRjb25zdCBhdHRyaWJ1dGVMaXN0ID0gbmV3IFNldChbLi4uYXR0cmlidXRlLnNwbGl0KFwiLFwiKSB8fCBbYXR0cmlidXRlXV0ubWFwKChzKSA9PiBzLnRyaW0oKSkpO1xuXHRjb25zdCBvYnNlcnZlciA9IG5ldyBNdXRhdGlvbk9ic2VydmVyKChtdXRhdGlvbkxpc3QsIG9ic2VydmVyKSA9PiB7XG5cdFx0Zm9yIChjb25zdCBtdXRhdGlvbiBvZiBtdXRhdGlvbkxpc3QpIGlmIChtdXRhdGlvbi50eXBlID09IFwiY2hpbGRMaXN0XCIpIHtcblx0XHRcdGNvbnN0IGFkZGVkTm9kZXMgPSBBcnJheS5mcm9tKG11dGF0aW9uLmFkZGVkTm9kZXMpIHx8IFtdO1xuXHRcdFx0Y29uc3QgcmVtb3ZlZE5vZGVzID0gQXJyYXkuZnJvbShtdXRhdGlvbi5yZW1vdmVkTm9kZXMpIHx8IFtdO1xuXHRcdFx0YWRkZWROb2Rlcy5wdXNoKC4uLkFycmF5LmZyb20obXV0YXRpb24uYWRkZWROb2RlcyB8fCBbXSkuZmxhdE1hcCgoZWwpID0+IHNhZmVRdWVyeVNlbGVjdG9yQWxsKGVsLCBzZWwpKSk7XG5cdFx0XHRyZW1vdmVkTm9kZXMucHVzaCguLi5BcnJheS5mcm9tKG11dGF0aW9uLnJlbW92ZWROb2RlcyB8fCBbXSkuZmxhdE1hcCgoZWwpID0+IHNhZmVRdWVyeVNlbGVjdG9yQWxsKGVsLCBzZWwpKSk7XG5cdFx0XHRbLi4ubmV3IFNldChhZGRlZE5vZGVzKV0uZmlsdGVyKChlbCkgPT4gc2FmZU1hdGNoZXMoZWwsIHNlbCkpPy5tYXA/LigodGFyZ2V0KSA9PiB7XG5cdFx0XHRcdGF0dHJpYnV0ZUxpc3QuZm9yRWFjaCgoYXR0cmlidXRlKSA9PiB7XG5cdFx0XHRcdFx0aWYgKHRhcmdldD8ucGFyZW50Tm9kZSA/PyB0YXJnZXQ/Lmhvc3QgPz8gdGFyZ2V0Py5nZXRSb290Tm9kZT8uKCkpIGNiKHtcblx0XHRcdFx0XHRcdHRhcmdldCxcblx0XHRcdFx0XHRcdHR5cGU6IFwiYXR0cmlidXRlc1wiLFxuXHRcdFx0XHRcdFx0YXR0cmlidXRlTmFtZTogYXR0cmlidXRlLFxuXHRcdFx0XHRcdFx0b2xkVmFsdWU6IHRhcmdldD8uZ2V0QXR0cmlidXRlPy4oYXR0cmlidXRlKVxuXHRcdFx0XHRcdH0sIG9ic2VydmVyKTtcblx0XHRcdFx0fSk7XG5cdFx0XHR9KTtcblx0XHR9IGVsc2UgaWYgKHNhZmVNYXRjaGVzKG11dGF0aW9uLnRhcmdldCwgc2VsKSAmJiBtdXRhdGlvbi5hdHRyaWJ1dGVOYW1lICYmIGF0dHJpYnV0ZUxpc3QuaGFzKG11dGF0aW9uLmF0dHJpYnV0ZU5hbWUpKSBjYihtdXRhdGlvbiwgb2JzZXJ2ZXIpO1xuXHR9KTtcblx0b2JzZXJ2ZXIub2JzZXJ2ZShlbGVtZW50ID0gdW53cmFwRnJvbVF1ZXJ5KGVsZW1lbnQpLCB7XG5cdFx0YXR0cmlidXRlT2xkVmFsdWU6IHRydWUsXG5cdFx0YXR0cmlidXRlczogdHJ1ZSxcblx0XHRhdHRyaWJ1dGVGaWx0ZXI6IFsuLi5hdHRyaWJ1dGVMaXN0XSxcblx0XHRjaGlsZExpc3Q6IHRydWUsXG5cdFx0c3VidHJlZTogdHJ1ZSxcblx0XHRjaGFyYWN0ZXJEYXRhOiB0cnVlXG5cdH0pO1xuXHRzYWZlUXVlcnlTZWxlY3RvckFsbChlbGVtZW50LCBzZWwpLm1hcCgodGFyZ2V0KSA9PiBhdHRyaWJ1dGVMaXN0LmZvckVhY2goKGF0dHJpYnV0ZSkgPT4gY2Ioe1xuXHRcdHRhcmdldCxcblx0XHR0eXBlOiBcImF0dHJpYnV0ZXNcIixcblx0XHRhdHRyaWJ1dGVOYW1lOiBhdHRyaWJ1dGUsXG5cdFx0b2xkVmFsdWU6IHRhcmdldD8uZ2V0QXR0cmlidXRlPy4oYXR0cmlidXRlKVxuXHR9LCBvYnNlcnZlcikpKTtcblx0cmV0dXJuIG9ic2VydmVyO1xufTtcbnZhciBvYnNlcnZlQnlTZWxlY3RvciA9IChlbGVtZW50LCBzZWxlY3RvciA9IFwiKlwiLCBjYiA9IChtdXQsIG9icykgPT4ge30pID0+IHtcblx0Y29uc3Qgc2VsID0gbm9ybWFsaXplU2VsZWN0b3Ioc2VsZWN0b3IpO1xuXHRjb25zdCB1bndyYXBOb2Rlc0J5U2VsZWN0b3IgPSAobm9kZXMpID0+IHtcblx0XHRjb25zdCAkbm9kZXMgPSBBcnJheS5mcm9tKG5vZGVzIHx8IFtdKSB8fCBbXTtcblx0XHQkbm9kZXMucHVzaCguLi5BcnJheS5mcm9tKG5vZGVzIHx8IFtdKS5mbGF0TWFwKChlbCkgPT4gc2FmZVF1ZXJ5U2VsZWN0b3JBbGwoZWwsIHNlbCkpKTtcblx0XHRyZXR1cm4gWy4uLkFycmF5LmZyb20obmV3IFNldCgkbm9kZXMpLnZhbHVlcygpKV0uZmlsdGVyKChlbCkgPT4gc2FmZU1hdGNoZXMoZWwsIHNlbCkpO1xuXHR9O1xuXHRsZXQgb2JSZWYgPSBudWxsO1xuXHRjb25zdCBoYW5kbGVNdXRhdGlvbiA9IChtdXRhdGlvbikgPT4ge1xuXHRcdGNvbnN0IG9ic2VydmVyID0gb2JSZWY/LmRlcmVmPy4oKTtcblx0XHRjb25zdCBhZGRlZE5vZGVzID0gdW53cmFwTm9kZXNCeVNlbGVjdG9yKG11dGF0aW9uLmFkZGVkTm9kZXMpO1xuXHRcdGNvbnN0IHJlbW92ZWROb2RlcyA9IHVud3JhcE5vZGVzQnlTZWxlY3RvcihtdXRhdGlvbi5yZW1vdmVkTm9kZXMpO1xuXHRcdGlmIChhZGRlZE5vZGVzLmxlbmd0aCA+IDAgfHwgcmVtb3ZlZE5vZGVzLmxlbmd0aCA+IDApIGNiPy4oe1xuXHRcdFx0dHlwZTogbXV0YXRpb24udHlwZSxcblx0XHRcdHRhcmdldDogbXV0YXRpb24udGFyZ2V0LFxuXHRcdFx0YXR0cmlidXRlTmFtZTogbXV0YXRpb24uYXR0cmlidXRlTmFtZSxcblx0XHRcdGF0dHJpYnV0ZU5hbWVzcGFjZTogbXV0YXRpb24uYXR0cmlidXRlTmFtZXNwYWNlLFxuXHRcdFx0bmV4dFNpYmxpbmc6IG11dGF0aW9uLm5leHRTaWJsaW5nLFxuXHRcdFx0b2xkVmFsdWU6IG11dGF0aW9uLm9sZFZhbHVlLFxuXHRcdFx0cHJldmlvdXNTaWJsaW5nOiBtdXRhdGlvbi5wcmV2aW91c1NpYmxpbmcsXG5cdFx0XHRhZGRlZE5vZGVzLFxuXHRcdFx0cmVtb3ZlZE5vZGVzXG5cdFx0fSwgb2JzZXJ2ZXIpO1xuXHR9O1xuXHRjb25zdCBoYW5kbGVDb21lID0gKGV2KSA9PiB7XG5cdFx0aGFuZGxlTXV0YXRpb24oe1xuXHRcdFx0YWRkZWROb2RlczogW2V2Py50YXJnZXRdLmZpbHRlcigoZWwpID0+ICEhZWwpLFxuXHRcdFx0cmVtb3ZlZE5vZGVzOiBbZXY/LnJlbGF0ZWRUYXJnZXRdLmZpbHRlcigoZWwpID0+ICEhZWwpLFxuXHRcdFx0dHlwZTogXCJjaGlsZExpc3RcIixcblx0XHRcdHRhcmdldDogZXY/LmN1cnJlbnRUYXJnZXRcblx0XHR9KTtcblx0fTtcblx0Y29uc3QgaGFuZGxlT3V0Q29tZSA9IChldikgPT4ge1xuXHRcdGhhbmRsZU11dGF0aW9uKHtcblx0XHRcdGFkZGVkTm9kZXM6IFtldj8ucmVsYXRlZFRhcmdldF0uZmlsdGVyKChlbCkgPT4gISFlbCksXG5cdFx0XHRyZW1vdmVkTm9kZXM6IFtldj8udGFyZ2V0XS5maWx0ZXIoKGVsKSA9PiAhIWVsKSxcblx0XHRcdHR5cGU6IFwiY2hpbGRMaXN0XCIsXG5cdFx0XHR0YXJnZXQ6IGV2Py5jdXJyZW50VGFyZ2V0XG5cdFx0fSk7XG5cdH07XG5cdGNvbnN0IGhhbmRsZUZvY3VzQ2xpY2sgPSAoZXYpID0+IHtcblx0XHRoYW5kbGVNdXRhdGlvbih7XG5cdFx0XHRhZGRlZE5vZGVzOiBbZXY/LnRhcmdldF0uZmlsdGVyKChlbCkgPT4gISFlbCksXG5cdFx0XHRyZW1vdmVkTm9kZXM6IFtldj8ucmVsYXRlZFRhcmdldCB8fCBkb2N1bWVudD8uYWN0aXZlRWxlbWVudF0uZmlsdGVyKChlbCkgPT4gISFlbCksXG5cdFx0XHR0eXBlOiBcImNoaWxkTGlzdFwiLFxuXHRcdFx0dGFyZ2V0OiBldj8uY3VycmVudFRhcmdldFxuXHRcdH0pO1xuXHR9O1xuXHRjb25zdCBmYWN0b3JzID0ge1xuXHRcdHBhc3NpdmU6IHRydWUsXG5cdFx0Y2FwdHVyZTogZmFsc2Vcblx0fTtcblx0aWYgKHNlbD8uaW5jbHVkZXM/LihcIjpob3ZlclwiKSAmJiBzZWw/LmluY2x1ZGVzPy4oXCI6YWN0aXZlXCIpKSB7XG5cdFx0ZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKFwicG9pbnRlcm92ZXJcIiwgaGFuZGxlQ29tZSwgZmFjdG9ycyk7XG5cdFx0ZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKFwicG9pbnRlcm91dFwiLCBoYW5kbGVPdXRDb21lLCBmYWN0b3JzKTtcblx0XHRlbGVtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJwb2ludGVyZG93blwiLCBoYW5kbGVDb21lLCBmYWN0b3JzKTtcblx0XHRlbGVtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJwb2ludGVydXBcIiwgaGFuZGxlT3V0Q29tZSwgZmFjdG9ycyk7XG5cdFx0ZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKFwicG9pbnRlcmNhbmNlbFwiLCBoYW5kbGVPdXRDb21lLCBmYWN0b3JzKTtcblx0XHRyZXR1cm4geyBkaXNjb25uZWN0OiAoKSA9PiB7XG5cdFx0XHRlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJwb2ludGVyb3ZlclwiLCBoYW5kbGVDb21lLCBmYWN0b3JzKTtcblx0XHRcdGVsZW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcihcInBvaW50ZXJvdXRcIiwgaGFuZGxlT3V0Q29tZSwgZmFjdG9ycyk7XG5cdFx0XHRlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJwb2ludGVyZG93blwiLCBoYW5kbGVDb21lLCBmYWN0b3JzKTtcblx0XHRcdGVsZW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcihcInBvaW50ZXJ1cFwiLCBoYW5kbGVPdXRDb21lLCBmYWN0b3JzKTtcblx0XHRcdGVsZW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcihcInBvaW50ZXJjYW5jZWxcIiwgaGFuZGxlT3V0Q29tZSwgZmFjdG9ycyk7XG5cdFx0fSB9O1xuXHR9XG5cdGlmIChzZWw/LmluY2x1ZGVzPy4oXCI6aG92ZXJcIikpIHtcblx0XHRlbGVtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJwb2ludGVyb3ZlclwiLCBoYW5kbGVDb21lLCBmYWN0b3JzKTtcblx0XHRlbGVtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJwb2ludGVyb3V0XCIsIGhhbmRsZU91dENvbWUsIGZhY3RvcnMpO1xuXHRcdHJldHVybiB7IGRpc2Nvbm5lY3Q6ICgpID0+IHtcblx0XHRcdGVsZW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcihcInBvaW50ZXJvdmVyXCIsIGhhbmRsZUNvbWUsIGZhY3RvcnMpO1xuXHRcdFx0ZWxlbWVudC5yZW1vdmVFdmVudExpc3RlbmVyKFwicG9pbnRlcm91dFwiLCBoYW5kbGVPdXRDb21lLCBmYWN0b3JzKTtcblx0XHR9IH07XG5cdH1cblx0aWYgKHNlbD8uaW5jbHVkZXM/LihcIjphY3RpdmVcIikpIHtcblx0XHRlbGVtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJwb2ludGVyZG93blwiLCBoYW5kbGVDb21lLCBmYWN0b3JzKTtcblx0XHRlbGVtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJwb2ludGVydXBcIiwgaGFuZGxlT3V0Q29tZSwgZmFjdG9ycyk7XG5cdFx0ZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKFwicG9pbnRlcmNhbmNlbFwiLCBoYW5kbGVPdXRDb21lLCBmYWN0b3JzKTtcblx0XHRyZXR1cm4geyBkaXNjb25uZWN0OiAoKSA9PiB7XG5cdFx0XHRlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJwb2ludGVyZG93blwiLCBoYW5kbGVDb21lLCBmYWN0b3JzKTtcblx0XHRcdGVsZW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcihcInBvaW50ZXJ1cFwiLCBoYW5kbGVPdXRDb21lLCBmYWN0b3JzKTtcblx0XHRcdGVsZW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcihcInBvaW50ZXJjYW5jZWxcIiwgaGFuZGxlT3V0Q29tZSwgZmFjdG9ycyk7XG5cdFx0fSB9O1xuXHR9XG5cdGlmIChzZWw/LmluY2x1ZGVzPy4oXCI6Zm9jdXNcIikgJiYgc2VsPy5pbmNsdWRlcz8uKFwiOmZvY3VzLXdpdGhpblwiKSAmJiBzZWw/LmluY2x1ZGVzPy4oXCI6Zm9jdXMtdmlzaWJsZVwiKSkge1xuXHRcdGVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcImZvY3VzaW5cIiwgaGFuZGxlQ29tZSwgZmFjdG9ycyk7XG5cdFx0ZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKFwiZm9jdXNvdXRcIiwgaGFuZGxlT3V0Q29tZSwgZmFjdG9ycyk7XG5cdFx0ZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgaGFuZGxlRm9jdXNDbGljaywgZmFjdG9ycyk7XG5cdFx0cmV0dXJuIHsgZGlzY29ubmVjdDogKCkgPT4ge1xuXHRcdFx0ZWxlbWVudC5yZW1vdmVFdmVudExpc3RlbmVyKFwiZm9jdXNpblwiLCBoYW5kbGVDb21lLCBmYWN0b3JzKTtcblx0XHRcdGVsZW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImZvY3Vzb3V0XCIsIGhhbmRsZU91dENvbWUsIGZhY3RvcnMpO1xuXHRcdFx0ZWxlbWVudC5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgaGFuZGxlRm9jdXNDbGljaywgZmFjdG9ycyk7XG5cdFx0fSB9O1xuXHR9XG5cdGNvbnN0IG9ic2VydmVyID0gbmV3IE11dGF0aW9uT2JzZXJ2ZXIoKG11dGF0aW9uTGlzdCwgb2JzZXJ2ZXIpID0+IHtcblx0XHRmb3IgKGNvbnN0IG11dGF0aW9uIG9mIG11dGF0aW9uTGlzdCkgaWYgKG11dGF0aW9uLnR5cGUgPT0gXCJjaGlsZExpc3RcIikgaGFuZGxlTXV0YXRpb24obXV0YXRpb24pO1xuXHR9KTtcblx0b2JSZWYgPSBuZXcgV2Vha1JlZihvYnNlcnZlcik7XG5cdGlmICgoZWxlbWVudD8uZWxlbWVudCA/PyBlbGVtZW50KSBpbnN0YW5jZW9mIE5vZGUpIG9ic2VydmVyLm9ic2VydmUoZWxlbWVudCA9IHVud3JhcEZyb21RdWVyeShlbGVtZW50KSwge1xuXHRcdGNoaWxkTGlzdDogdHJ1ZSxcblx0XHRzdWJ0cmVlOiB0cnVlXG5cdH0pO1xuXHRjb25zdCBzZWxlY3RlZCA9IHNhZmVRdWVyeVNlbGVjdG9yQWxsKGVsZW1lbnQsIHNlbCk7XG5cdGlmIChzZWxlY3RlZC5sZW5ndGggPiAwKSBjYj8uKHtcblx0XHRhZGRlZE5vZGVzOiBzZWxlY3RlZCxcblx0XHRyZW1vdmVkTm9kZXM6IFtdXG5cdH0sIG9ic2VydmVyKTtcblx0cmV0dXJuIG9ic2VydmVyO1xufTtcblxuLy8gc3JjL21peGluL0JlaGF2aW9yLnRzXG52YXIgYm91bmRCZWhhdmlvcnMgPSAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKTtcbnZhciBiaW5kQmVoYXZpb3IgPSAoZWxlbWVudCwgYmVoU2V0LCBiZWhhdmlvcikgPT4ge1xuXHRuZXcgV2Vha1JlZihlbGVtZW50KTtcblx0aWYgKCFiZWhTZXQuaGFzKGJlaGF2aW9yKSkgYmVoU2V0LmFkZChiZWhhdmlvcik7XG5cdHJldHVybiBlbGVtZW50O1xufTtcbnZhciByZWZsZWN0QmVoYXZpb3JzID0gKGVsZW1lbnQsIGJlaGF2aW9ycykgPT4ge1xuXHRpZiAoIWVsZW1lbnQpIHJldHVybjtcblx0aWYgKGJlaGF2aW9ycykge1xuXHRcdGNvbnN0IGJlaFNldCA9IGJvdW5kQmVoYXZpb3JzLmdldE9ySW5zZXJ0KGVsZW1lbnQsIC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KCkpO1xuXHRcdFsuLi5iZWhhdmlvcnM/LnZhbHVlcz8uKCkgfHwgW11dLm1hcCgoZSkgPT4gYmluZEJlaGF2aW9yKGVsZW1lbnQsIGJlaFNldCwgZSkpO1xuXHR9XG5cdHJldHVybiBlbGVtZW50O1xufTtcblxuLy8gc3JjL21peGluL1N0b3JlLnRzXG52YXIgbmFtZWRTdG9yZU1hcHNTeW1ib2wgPSBTeW1ib2wuZm9yKFwiZG9tLnRzQG5hbWVkU3RvcmVNYXBzXCIpO1xudmFyIG5hbWVkU3RvcmVNYXBzID0gZ2xvYmFsVGhpc1tuYW1lZFN0b3JlTWFwc1N5bWJvbF0gPz89IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG52YXIgZ2V0U3RvcmVzT2ZFbGVtZW50ID0gKG1hcCwgZWxlbWVudCkgPT4ge1xuXHRjb25zdCBFID0gWy4uLm1hcC5lbnRyaWVzKCkgfHwgW11dO1xuXHRyZXR1cm4gbmV3IE1hcChFPy5tYXA/LigoW24sIG1dKSA9PiBbbiwgbT8uZ2V0Py4oZWxlbWVudCldKT8uZmlsdGVyPy4oKFtuLCBlXSkgPT4gISFlKSB8fCBbXSk7XG59O1xudmFyIGlzV2Vha0NvbXBhdGlibGUgPSAoZWxlbWVudCkgPT4ge1xuXHRyZXR1cm4gKHR5cGVvZiBlbGVtZW50ID09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGVsZW1lbnQgPT0gXCJmdW5jdGlvblwiKSAmJiBlbGVtZW50ICE9IG51bGw7XG59O1xudmFyIGJpbmRTdG9yZSA9IChlbGVtZW50LCBuYW1lLCBvYmopID0+IHtcblx0aWYgKCFpc1dlYWtDb21wYXRpYmxlKGVsZW1lbnQpICYmIGVsZW1lbnQgIT0gbnVsbCkgcmV0dXJuIGVsZW1lbnQ7XG5cdGxldCB3ZWFrTWFwID0gbmFtZWRTdG9yZU1hcHMuZ2V0KG5hbWUpO1xuXHRpZiAoIXdlYWtNYXApIHtcblx0XHR3ZWFrTWFwID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG5cdFx0bmFtZWRTdG9yZU1hcHMuc2V0KG5hbWUsIHdlYWtNYXApO1xuXHR9XG5cdGlmICghd2Vha01hcC5oYXMoZWxlbWVudCkgJiYgZWxlbWVudCAhPSBudWxsKSB3ZWFrTWFwLnNldChlbGVtZW50LCBvYmopO1xuXHRyZXR1cm4gZWxlbWVudDtcbn07XG52YXIgcmVmbGVjdFN0b3JlcyA9IChlbGVtZW50LCBzdG9yZXMpID0+IHtcblx0aWYgKCFlbGVtZW50IHx8ICFzdG9yZXMpIHJldHVybjtcblx0Zm9yIChjb25zdCBbbmFtZSwgb2JqXSBvZiBzdG9yZXMuZW50cmllcygpKSBiaW5kU3RvcmUoZWxlbWVudCwgbmFtZSwgb2JqKTtcblx0cmV0dXJuIGVsZW1lbnQ7XG59O1xuXG4vLyBzcmMvbWl4aW4vTWl4aW5zLnRzXG52YXIgZ2xvYmFscyA9IGdsb2JhbFRoaXM7XG5mdW5jdGlvbiBzaGFyZWQoa2V5LCBjcmVhdGUpIHtcblx0Y29uc3Qgc3ltYm9sID0gU3ltYm9sLmZvcihrZXkpO1xuXHRyZXR1cm4gZ2xvYmFsc1tzeW1ib2xdID8/PSBjcmVhdGUoKTtcbn1cbmZ1bmN0aW9uIGhhc0RPTSgpIHtcblx0cmV0dXJuIHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIiAmJiB0eXBlb2YgRWxlbWVudCAhPT0gXCJ1bmRlZmluZWRcIiAmJiB0eXBlb2YgQXR0ciAhPT0gXCJ1bmRlZmluZWRcIiAmJiB0eXBlb2YgTXV0YXRpb25PYnNlcnZlciAhPT0gXCJ1bmRlZmluZWRcIjtcbn1cbmZ1bmN0aW9uIHJlcXVpcmVET00oKSB7XG5cdGlmICghaGFzRE9NKCkpIHRocm93IG5ldyBFcnJvcihcIkN1c3RvbSBBdHRyaWJ1dGVzIHJlcXVpcmUgYSBicm93c2VyIERPTS5cIik7XG59XG5mdW5jdGlvbiByZXBvcnQoZXJyb3IpIHtcblx0Y29uc3QgZm4gPSBnbG9iYWxzLnJlcG9ydEVycm9yO1xuXHRpZiAodHlwZW9mIGZuID09PSBcImZ1bmN0aW9uXCIpIGZuLmNhbGwoZ2xvYmFsVGhpcywgZXJyb3IpO1xuXHRlbHNlIGNvbnNvbGUud2FybihlcnJvcik7XG59XG5mdW5jdGlvbiBzYWZlKGNhbGxiYWNrKSB7XG5cdHRyeSB7XG5cdFx0cmV0dXJuIGNhbGxiYWNrKCk7XG5cdH0gY2F0Y2ggKGVycm9yKSB7XG5cdFx0cmVwb3J0KGVycm9yKTtcblx0XHRyZXR1cm47XG5cdH1cbn1cbmZ1bmN0aW9uIGRvbUVycm9yKG1lc3NhZ2UsIG5hbWUpIHtcblx0cmV0dXJuIG5ldyBET01FeGNlcHRpb24obWVzc2FnZSwgbmFtZSk7XG59XG5mdW5jdGlvbiBpc1ZhbGlkQ3VzdG9tQXR0cmlidXRlTmFtZShuYW1lKSB7XG5cdHJldHVybiAvXlthLXpdW15BLVpcXHRcXG5cXGZcXHIgXFwwLz0+XSokLy50ZXN0KG5hbWUpICYmIG5hbWUuaW5jbHVkZXMoXCItXCIpICYmICEvXihhcmlhLXxkYXRhLXx4bWx8eGxpbmspLy50ZXN0KG5hbWUpICYmIG5hbWUgIT09IFwiYWNjZXB0LWNoYXJzZXRcIiAmJiBuYW1lICE9PSBcImh0dHAtZXF1aXZcIjtcbn1cbmZ1bmN0aW9uIGFzc2VydEF0dHJpYnV0ZU5hbWUobmFtZSkge1xuXHRpZiAoIWlzVmFsaWRDdXN0b21BdHRyaWJ1dGVOYW1lKG5hbWUpKSB0aHJvdyBkb21FcnJvcihgSW52YWxpZCBjdXN0b20gYXR0cmlidXRlIG5hbWU6ICR7bmFtZX1gLCBcIlN5bnRheEVycm9yXCIpO1xufVxuZnVuY3Rpb24gaXNFbGVtZW50JDEobm9kZSkge1xuXHRyZXR1cm4gbm9kZS5ub2RlVHlwZSA9PT0gMTtcbn1cbmZ1bmN0aW9uIGlzSFRNTChlbGVtZW50KSB7XG5cdHJldHVybiBlbGVtZW50Lm5hbWVzcGFjZVVSSSA9PT0gXCJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hodG1sXCI7XG59XG5mdW5jdGlvbiBpc1NoYWRvdyhub2RlKSB7XG5cdHJldHVybiBub2RlLm5vZGVUeXBlID09PSAxMSAmJiBcImhvc3RcIiBpbiBub2RlO1xufVxudmFyIGJvdW5kTWl4aW5TZXQgPSBzaGFyZWQoXCJkb20udHNAYm91bmRNaXhpblNldFwiLCAoKSA9PiAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKSk7XG52YXIgbWl4aW5FbGVtZW50cyA9IHNoYXJlZChcImRvbS50c0BtaXhpbkVsZW1lbnRzXCIsICgpID0+IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpKTtcbnZhciBtaXhpblJlZ2lzdHJ5ID0gc2hhcmVkKFwiZG9tLnRzQG1peGluUmVnaXN0cnlcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKSk7XG52YXIgbWl4aW5OYW1lc3BhY2UgPSBzaGFyZWQoXCJkb20udHNAbWl4aW5OYW1lc3BhY2VcIiwgKCkgPT4gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCkpO1xudmFyIGVuZ2luZSA9IHNoYXJlZChcImRvbS50c0BtaXhpbnMyLmVuZ2luZVwiLCAoKSA9PiAoe1xuXHRiaW5kaW5nczogLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCksXG5cdHJvb3RzOiAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpLFxuXHR3YXRjaGVzOiAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpLFxuXHRwZW5kaW5nOiAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpLFxuXHRxdWV1ZWQ6IGZhbHNlLFxuXHRkYXRhU291cmNlOiBTeW1ib2woXCJkYXRhLW1peGluXCIpLFxuXHRtYW51YWxTb3VyY2U6IFN5bWJvbChcIm1hbnVhbFwiKSxcblx0Y2xvc2VkU2hhZG93czogLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCksXG5cdHByb2Nlc3Npbmc6IGZhbHNlXG59KSk7XG52YXIgcm9vdHMgPSBlbmdpbmUucm9vdHM7XG5mdW5jdGlvbiBzaGFkb3dPZihlbGVtZW50KSB7XG5cdHJldHVybiBlbGVtZW50LnNoYWRvd1Jvb3QgPz8gZW5naW5lLmNsb3NlZFNoYWRvd3MuZ2V0KGVsZW1lbnQpID8/IG51bGw7XG59XG5mdW5jdGlvbiogZWxlbWVudHNJbihyb290KSB7XG5cdGNvbnN0IHN0YWNrID0gW3Jvb3RdO1xuXHR3aGlsZSAoc3RhY2subGVuZ3RoKSB7XG5cdFx0Y29uc3Qgbm9kZSA9IHN0YWNrLnBvcCgpO1xuXHRcdGlmIChpc0VsZW1lbnQkMShub2RlKSkgeWllbGQgbm9kZTtcblx0XHRmb3IgKGxldCBjaGlsZCA9IG5vZGUubGFzdENoaWxkOyBjaGlsZDsgY2hpbGQgPSBjaGlsZC5wcmV2aW91c1NpYmxpbmcpIHN0YWNrLnB1c2goY2hpbGQpO1xuXHRcdGlmIChpc0VsZW1lbnQkMShub2RlKSkge1xuXHRcdFx0Y29uc3Qgc2hhZG93ID0gc2hhZG93T2Yobm9kZSk7XG5cdFx0XHRpZiAoc2hhZG93KSBzdGFjay5wdXNoKHNoYWRvdyk7XG5cdFx0fVxuXHR9XG59XG5mdW5jdGlvbiogbGlnaHRFbGVtZW50c0luKHJvb3QpIHtcblx0Y29uc3Qgc3RhY2sgPSBbcm9vdF07XG5cdHdoaWxlIChzdGFjay5sZW5ndGgpIHtcblx0XHRjb25zdCBub2RlID0gc3RhY2sucG9wKCk7XG5cdFx0aWYgKGlzRWxlbWVudCQxKG5vZGUpKSB5aWVsZCBub2RlO1xuXHRcdGZvciAobGV0IGNoaWxkID0gbm9kZS5sYXN0Q2hpbGQ7IGNoaWxkOyBjaGlsZCA9IGNoaWxkLnByZXZpb3VzU2libGluZykgc3RhY2sucHVzaChjaGlsZCk7XG5cdH1cbn1cbmZ1bmN0aW9uIGF0dHJpYnV0ZXNGb3IoYmluZGluZykge1xuXHRjb25zdCByZXN1bHQgPSAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpO1xuXHRmb3IgKGNvbnN0IHNvdXJjZSBvZiBiaW5kaW5nPy5zb3VyY2VzID8/IFtdKSBpZiAodHlwZW9mIHNvdXJjZSA9PT0gXCJvYmplY3RcIiAmJiBzb3VyY2Uubm9kZVR5cGUgPT09IDIpIHJlc3VsdC5hZGQoc291cmNlKTtcblx0cmV0dXJuIHJlc3VsdDtcbn1cbmZ1bmN0aW9uIGdldEVsZW1lbnRSZWxhdGVkKGVsZW1lbnQsIG1peGluLCBhdHRyaWJ1dGUpIHtcblx0Y29uc3QgYmluZGluZyA9IG1peGluID8gZW5naW5lLmJpbmRpbmdzLmdldChlbGVtZW50KT8uZ2V0KG1peGluKSA6IHZvaWQgMDtcblx0Y29uc3QgYXR0cmlidXRlcyA9IGF0dHJpYnV0ZXNGb3IoYmluZGluZyk7XG5cdGF0dHJpYnV0ZSA/Pz0gYXR0cmlidXRlcy52YWx1ZXMoKS5uZXh0KCkudmFsdWUgPz8gYmluZGluZz8ubGFzdEF0dHJpYnV0ZTtcblx0cmV0dXJuIHtcblx0XHRzdG9yZVNldDogZ2V0U3RvcmVzT2ZFbGVtZW50KG5hbWVkU3RvcmVNYXBzLCBlbGVtZW50KSxcblx0XHRtaXhpblNldDogYm91bmRNaXhpblNldC5nZXQoZWxlbWVudCksXG5cdFx0YmVoYXZpb3JTZXQ6IGJvdW5kQmVoYXZpb3JzLmdldChlbGVtZW50KSxcblx0XHRhdHRyaWJ1dGUsXG5cdFx0YXR0cmlidXRlcyxcblx0XHR2YWx1ZTogYXR0cmlidXRlPy52YWx1ZSxcblx0XHRzaWduYWw6IGJpbmRpbmc/LmNvbnRyb2xsZXI/LnNpZ25hbFxuXHR9O1xufVxuZnVuY3Rpb24gYmluZGluZ0ZvcihlbGVtZW50LCBtaXhpbikge1xuXHRsZXQgbWFwID0gZW5naW5lLmJpbmRpbmdzLmdldChlbGVtZW50KTtcblx0aWYgKCFtYXApIGVuZ2luZS5iaW5kaW5ncy5zZXQoZWxlbWVudCwgbWFwID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKSk7XG5cdGxldCBiaW5kaW5nID0gbWFwLmdldChtaXhpbik7XG5cdGlmICghYmluZGluZykgbWFwLnNldChtaXhpbiwgYmluZGluZyA9IHtcblx0XHRzb3VyY2VzOiAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpLFxuXHRcdGNvbm5lY3RlZDogZmFsc2UsXG5cdFx0ZG9jdW1lbnQ6IGVsZW1lbnQub3duZXJEb2N1bWVudCxcblx0XHRyZWNvbmNpbGluZzogZmFsc2UsXG5cdFx0ZGlydHk6IGZhbHNlXG5cdH0pO1xuXHRyZXR1cm4gYmluZGluZztcbn1cbmZ1bmN0aW9uIGNhbGxNaXhpbihlbGVtZW50LCBtaXhpbiwgbmFtZSwgYXR0cmlidXRlLCAuLi5leHRyYSkge1xuXHRjb25zdCBjYWxsYmFjayA9IG1peGluW25hbWVdO1xuXHRpZiAodHlwZW9mIGNhbGxiYWNrICE9PSBcImZ1bmN0aW9uXCIpIHJldHVybjtcblx0cmV0dXJuIHNhZmUoKCkgPT4gUmVmbGVjdC5hcHBseShjYWxsYmFjaywgbWl4aW4sIFtcblx0XHRuZXcgV2Vha1JlZihlbGVtZW50KSxcblx0XHRtaXhpbixcblx0XHRnZXRFbGVtZW50UmVsYXRlZChlbGVtZW50LCBtaXhpbiwgYXR0cmlidXRlKSxcblx0XHQuLi5leHRyYVxuXHRdKSk7XG59XG5mdW5jdGlvbiByZWNvbmNpbGVCaW5kaW5nKGVsZW1lbnQsIG1peGluLCBiaW5kaW5nKSB7XG5cdGlmIChiaW5kaW5nLnJlY29uY2lsaW5nKSB7XG5cdFx0YmluZGluZy5kaXJ0eSA9IHRydWU7XG5cdFx0cmV0dXJuO1xuXHR9XG5cdGJpbmRpbmcucmVjb25jaWxpbmcgPSB0cnVlO1xuXHR0cnkge1xuXHRcdGZvciAobGV0IHR1cm4gPSAwOyB0dXJuIDwgMzI7IHR1cm4rKykge1xuXHRcdFx0YmluZGluZy5kaXJ0eSA9IGZhbHNlO1xuXHRcdFx0Y29uc3Qgb2xkRG9jdW1lbnQgPSBiaW5kaW5nLmRvY3VtZW50O1xuXHRcdFx0YmluZGluZy5kb2N1bWVudCA9IGVsZW1lbnQub3duZXJEb2N1bWVudDtcblx0XHRcdGlmIChvbGREb2N1bWVudCAhPT0gYmluZGluZy5kb2N1bWVudCkgY2FsbE1peGluKGVsZW1lbnQsIG1peGluLCBcImFkb3B0ZWRDYWxsYmFja1wiLCB2b2lkIDAsIG9sZERvY3VtZW50LCBiaW5kaW5nLmRvY3VtZW50KTtcblx0XHRcdGNvbnN0IHdhbnRlZCA9IGJpbmRpbmcuc291cmNlcy5zaXplID4gMCAmJiBlbGVtZW50LmlzQ29ubmVjdGVkO1xuXHRcdFx0aWYgKHdhbnRlZCAhPT0gYmluZGluZy5jb25uZWN0ZWQpIHtcblx0XHRcdFx0YmluZGluZy5jb25uZWN0ZWQgPSB3YW50ZWQ7XG5cdFx0XHRcdGxldCBzZXQgPSBib3VuZE1peGluU2V0LmdldChlbGVtZW50KTtcblx0XHRcdFx0aWYgKCFzZXQpIGJvdW5kTWl4aW5TZXQuc2V0KGVsZW1lbnQsIHNldCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha1NldCgpKTtcblx0XHRcdFx0bGV0IGVsZW1lbnRzID0gbWl4aW5FbGVtZW50cy5nZXQobWl4aW4pO1xuXHRcdFx0XHRpZiAoIWVsZW1lbnRzKSBtaXhpbkVsZW1lbnRzLnNldChtaXhpbiwgZWxlbWVudHMgPSAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtTZXQoKSk7XG5cdFx0XHRcdGlmICh3YW50ZWQpIHtcblx0XHRcdFx0XHRzZXQuYWRkKG1peGluKTtcblx0XHRcdFx0XHRlbGVtZW50cy5hZGQoZWxlbWVudCk7XG5cdFx0XHRcdFx0YmluZGluZy5jb250cm9sbGVyID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuXHRcdFx0XHRcdGNvbnN0IGNsZWFudXAgPSBjYWxsTWl4aW4oZWxlbWVudCwgbWl4aW4sIFwiY29ubmVjdFwiKTtcblx0XHRcdFx0XHRpZiAodHlwZW9mIGNsZWFudXAgPT09IFwiZnVuY3Rpb25cIikgYmluZGluZy5jbGVhbnVwID0gY2xlYW51cDtcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRzZXQuZGVsZXRlKG1peGluKTtcblx0XHRcdFx0XHRlbGVtZW50cy5kZWxldGUoZWxlbWVudCk7XG5cdFx0XHRcdFx0Y29uc3QgY2xlYW51cCA9IGJpbmRpbmcuY2xlYW51cDtcblx0XHRcdFx0XHRiaW5kaW5nLmNsZWFudXAgPSB2b2lkIDA7XG5cdFx0XHRcdFx0c2FmZSgoKSA9PiBiaW5kaW5nLmNvbnRyb2xsZXI/LmFib3J0KCkpO1xuXHRcdFx0XHRcdGlmIChjbGVhbnVwKSBzYWZlKGNsZWFudXApO1xuXHRcdFx0XHRcdGNhbGxNaXhpbihlbGVtZW50LCBtaXhpbiwgXCJkaXNjb25uZWN0XCIpO1xuXHRcdFx0XHRcdGJpbmRpbmcuY29udHJvbGxlciA9IHZvaWQgMDtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdFx0aWYgKCFiaW5kaW5nLmRpcnR5KSBicmVhaztcblx0XHRcdGlmICh0dXJuID09PSAzMSkge1xuXHRcdFx0XHRyZXBvcnQoLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIkEgbWl4aW4gcmVwZWF0ZWRseSBjaGFuZ2VkIGl0cyBvd24gYmluZGluZyBkdXJpbmcgbGlmZWN5Y2xlIGRlbGl2ZXJ5LlwiKSk7XG5cdFx0XHRcdGVucXVldWUoZWxlbWVudCk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9IGZpbmFsbHkge1xuXHRcdGJpbmRpbmcucmVjb25jaWxpbmcgPSBmYWxzZTtcblx0fVxuXHRpZiAoIWJpbmRpbmcuc291cmNlcy5zaXplICYmICFiaW5kaW5nLmNvbm5lY3RlZCkgZW5naW5lLmJpbmRpbmdzLmdldChlbGVtZW50KT8uZGVsZXRlKG1peGluKTtcbn1cbmZ1bmN0aW9uIGFjcXVpcmUoZWxlbWVudCwgbWl4aW4sIHNvdXJjZSkge1xuXHRjb25zdCBiaW5kaW5nID0gYmluZGluZ0ZvcihlbGVtZW50LCBtaXhpbik7XG5cdGJpbmRpbmcuc291cmNlcy5hZGQoc291cmNlKTtcblx0aWYgKHR5cGVvZiBzb3VyY2UgPT09IFwib2JqZWN0XCIgJiYgc291cmNlLm5vZGVUeXBlID09PSAyKSBiaW5kaW5nLmxhc3RBdHRyaWJ1dGUgPSBzb3VyY2U7XG5cdHJlY29uY2lsZUJpbmRpbmcoZWxlbWVudCwgbWl4aW4sIGJpbmRpbmcpO1xufVxuZnVuY3Rpb24gcmVsZWFzZShlbGVtZW50LCBtaXhpbiwgc291cmNlKSB7XG5cdGNvbnN0IGJpbmRpbmcgPSBlbmdpbmUuYmluZGluZ3MuZ2V0KGVsZW1lbnQpPy5nZXQobWl4aW4pO1xuXHRpZiAoIWJpbmRpbmcpIHJldHVybjtcblx0YmluZGluZy5zb3VyY2VzLmRlbGV0ZShzb3VyY2UpO1xuXHRyZWNvbmNpbGVCaW5kaW5nKGVsZW1lbnQsIG1peGluLCBiaW5kaW5nKTtcbn1cbmZ1bmN0aW9uIGVucXVldWUoZWxlbWVudCkge1xuXHRlbmdpbmUucGVuZGluZy5hZGQoZWxlbWVudCk7XG5cdGlmICghZW5naW5lLnF1ZXVlZCkge1xuXHRcdGVuZ2luZS5xdWV1ZWQgPSB0cnVlO1xuXHRcdHF1ZXVlTWljcm90YXNrKCgpID0+IHtcblx0XHRcdGVuZ2luZS5xdWV1ZWQgPSBmYWxzZTtcblx0XHRcdGRyYWluUGVuZGluZygpO1xuXHRcdH0pO1xuXHR9XG59XG5mdW5jdGlvbiBkcmFpblBlbmRpbmcoKSB7XG5cdGlmIChlbmdpbmUucHJvY2Vzc2luZykgcmV0dXJuO1xuXHRlbmdpbmUucHJvY2Vzc2luZyA9IHRydWU7XG5cdHRyeSB7XG5cdFx0Y29uc3QgcGVuZGluZyA9IFsuLi5lbmdpbmUucGVuZGluZ107XG5cdFx0ZW5naW5lLnBlbmRpbmcuY2xlYXIoKTtcblx0XHRmb3IgKGNvbnN0IGVsZW1lbnQgb2YgcGVuZGluZykgc2FmZSgoKSA9PiB1cGRhdGVBbGxNaXhpbnMoZWxlbWVudCkpO1xuXHR9IGZpbmFsbHkge1xuXHRcdGVuZ2luZS5wcm9jZXNzaW5nID0gZmFsc2U7XG5cdH1cbn1cbmZ1bmN0aW9uIGRhdGFOYW1lcyhlbGVtZW50KSB7XG5cdHJldHVybiBuZXcgU2V0KChlbGVtZW50LmdldEF0dHJpYnV0ZShcImRhdGEtbWl4aW5cIikgPz8gXCJcIikuc3BsaXQoL1xccysvKS5maWx0ZXIoQm9vbGVhbikpO1xufVxuZnVuY3Rpb24gd3JpdGVEYXRhTmFtZXMoZWxlbWVudCwgbmFtZXMpIHtcblx0Y29uc3QgbmV4dCA9IFsuLi5uYW1lc10uam9pbihcIiBcIik7XG5cdGlmIChuZXh0KSB7XG5cdFx0aWYgKGVsZW1lbnQuZ2V0QXR0cmlidXRlKFwiZGF0YS1taXhpblwiKSAhPT0gbmV4dCkgZWxlbWVudC5zZXRBdHRyaWJ1dGUoXCJkYXRhLW1peGluXCIsIG5leHQpO1xuXHR9IGVsc2UgaWYgKGVsZW1lbnQuaGFzQXR0cmlidXRlKFwiZGF0YS1taXhpblwiKSkgZWxlbWVudC5yZW1vdmVBdHRyaWJ1dGUoXCJkYXRhLW1peGluXCIpO1xufVxuZnVuY3Rpb24gdXBkYXRlQWxsTWl4aW5zKGVsZW1lbnQpIHtcblx0Y29uc3Qgc2VsZWN0ZWQgPSAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpO1xuXHRmb3IgKGNvbnN0IG5hbWUgb2YgZGF0YU5hbWVzKGVsZW1lbnQpKSB7XG5cdFx0Y29uc3QgbWl4aW4gPSBtaXhpblJlZ2lzdHJ5LmdldChuYW1lKTtcblx0XHRpZiAobWl4aW4pIHNlbGVjdGVkLmFkZChtaXhpbik7XG5cdH1cblx0Zm9yIChjb25zdCBbbWl4aW4sIGJpbmRpbmddIG9mIFsuLi5lbmdpbmUuYmluZGluZ3MuZ2V0KGVsZW1lbnQpID8/IFtdXSkgaWYgKGJpbmRpbmcuc291cmNlcy5oYXMoZW5naW5lLmRhdGFTb3VyY2UpICYmICFzZWxlY3RlZC5oYXMobWl4aW4pKSByZWxlYXNlKGVsZW1lbnQsIG1peGluLCBlbmdpbmUuZGF0YVNvdXJjZSk7XG5cdGZvciAoY29uc3QgbWl4aW4gb2Ygc2VsZWN0ZWQpIGFjcXVpcmUoZWxlbWVudCwgbWl4aW4sIGVuZ2luZS5kYXRhU291cmNlKTtcblx0Zm9yIChjb25zdCBbbWl4aW4sIGJpbmRpbmddIG9mIFsuLi5lbmdpbmUuYmluZGluZ3MuZ2V0KGVsZW1lbnQpID8/IFtdXSkgcmVjb25jaWxlQmluZGluZyhlbGVtZW50LCBtaXhpbiwgYmluZGluZyk7XG5cdHJldHVybiBlbGVtZW50O1xufVxuZnVuY3Rpb24gdXBkYXRlTWl4aW5BdHRyaWJ1dGVzKGVsZW1lbnQsIG1peGluKSB7XG5cdHJldHVybiB1cGRhdGVBbGxNaXhpbnMoZWxlbWVudCk7XG59XG5mdW5jdGlvbiB1cGRhdGVNaXhpbkF0dHJpYnV0ZXNBbGwoZWxlbWVudHMsIG1peGluKSB7XG5cdGZvciAoY29uc3QgZWxlbWVudCBvZiBlbGVtZW50cykgaWYgKG1peGluKSB1cGRhdGVNaXhpbkF0dHJpYnV0ZXMoZWxlbWVudCwgbWl4aW4pO1xuXHRlbHNlIHVwZGF0ZUFsbE1peGlucyhlbGVtZW50KTtcbn1cbmZ1bmN0aW9uIHVwZGF0ZU1peGluQXR0cmlidXRlc0FsbEluUm9vdHMobWl4aW4pIHtcblx0Zm9yIChjb25zdCByb290IG9mIHJvb3RzKSB1cGRhdGVNaXhpbkF0dHJpYnV0ZXNBbGwoZWxlbWVudHNJbihyb290KSwgbWl4aW4pO1xufVxuZnVuY3Rpb24gYmluZE1peGlucyhlbGVtZW50LCBtaXhpbiwgbWl4U2V0KSB7XG5cdGlmIChtaXhTZXQgJiYgIWJvdW5kTWl4aW5TZXQuaGFzKGVsZW1lbnQpKSBib3VuZE1peGluU2V0LnNldChlbGVtZW50LCBtaXhTZXQpO1xuXHRjb25zdCBuYW1lID0gbWl4aW5OYW1lc3BhY2UuZ2V0KG1peGluKSA/PyBtaXhpbi5uYW1lO1xuXHRpZiAobmFtZSkge1xuXHRcdGNvbnN0IG5hbWVzID0gZGF0YU5hbWVzKGVsZW1lbnQpO1xuXHRcdG5hbWVzLmFkZChuYW1lKTtcblx0XHR3cml0ZURhdGFOYW1lcyhlbGVtZW50LCBuYW1lcyk7XG5cdH1cblx0YWNxdWlyZShlbGVtZW50LCBtaXhpbiwgZW5naW5lLm1hbnVhbFNvdXJjZSk7XG5cdHVwZGF0ZUFsbE1peGlucyhlbGVtZW50KTtcblx0cmV0dXJuIGVsZW1lbnQ7XG59XG5mdW5jdGlvbiB1bmJpbmRNaXhpbnMoZWxlbWVudCwgbWl4aW4sIHJlZmxlY3QgPSB0cnVlKSB7XG5cdGlmIChyZWZsZWN0KSB7XG5cdFx0Y29uc3QgbmFtZSA9IG1peGluTmFtZXNwYWNlLmdldChtaXhpbikgPz8gbWl4aW4ubmFtZTtcblx0XHRpZiAobmFtZSkge1xuXHRcdFx0Y29uc3QgbmFtZXMgPSBkYXRhTmFtZXMoZWxlbWVudCk7XG5cdFx0XHRuYW1lcy5kZWxldGUobmFtZSk7XG5cdFx0XHR3cml0ZURhdGFOYW1lcyhlbGVtZW50LCBuYW1lcyk7XG5cdFx0fVxuXHR9XG5cdHJlbGVhc2UoZWxlbWVudCwgbWl4aW4sIGVuZ2luZS5tYW51YWxTb3VyY2UpO1xuXHRyZXR1cm4gdXBkYXRlQWxsTWl4aW5zKGVsZW1lbnQpO1xufVxuZnVuY3Rpb24gcmVmbGVjdE1peGlucyhlbGVtZW50LCBtaXhpbnMpIHtcblx0aWYgKCFlbGVtZW50KSByZXR1cm4gZWxlbWVudDtcblx0Y29uc3QgdmFsdWVzID0gbWl4aW5zIGluc3RhbmNlb2YgTWFwID8gbWl4aW5zLnZhbHVlcygpIDogbWl4aW5zID8/IFtdO1xuXHRmb3IgKGNvbnN0IG1peGluIG9mIHZhbHVlcykgYmluZE1peGlucyhlbGVtZW50LCBtaXhpbik7XG5cdHJldHVybiBlbGVtZW50O1xufVxuZnVuY3Rpb24gcmVnaXN0ZXJNaXhpbihuYW1lLCBtaXhpbikge1xuXHRjb25zdCBrZXkgPSBuYW1lLnRyaW0oKTtcblx0aWYgKCFrZXkgfHwgL1xccy8udGVzdChrZXkpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiTWl4aW4gbmFtZSBtdXN0IGJlIGEgbm9uLWVtcHR5IHRva2VuLlwiKTtcblx0aWYgKCFtaXhpbiB8fCB0eXBlb2YgbWl4aW4gIT09IFwib2JqZWN0XCIgJiYgdHlwZW9mIG1peGluICE9PSBcImZ1bmN0aW9uXCIpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJNaXhpbiBtdXN0IGJlIGFuIG9iamVjdC5cIik7XG5cdGNvbnN0IGV4aXN0aW5nID0gbWl4aW5SZWdpc3RyeS5nZXQoa2V5KTtcblx0aWYgKGV4aXN0aW5nICYmIGV4aXN0aW5nICE9PSBtaXhpbikge1xuXHRcdGNvbnNvbGUud2FybihgTWl4aW4gbmFtZSBhbHJlYWR5IHJlZ2lzdGVyZWQ6ICR7a2V5fWApO1xuXHRcdHJldHVybjtcblx0fVxuXHRjb25zdCBwcmV2aW91c05hbWUgPSBtaXhpbk5hbWVzcGFjZS5nZXQobWl4aW4pO1xuXHRpZiAocHJldmlvdXNOYW1lICYmIHByZXZpb3VzTmFtZSAhPT0ga2V5KSB0aHJvdyBuZXcgRXJyb3IoYE1peGluIGFscmVhZHkgbmFtZWQ6ICR7cHJldmlvdXNOYW1lfWApO1xuXHRtaXhpblJlZ2lzdHJ5LnNldChrZXksIG1peGluKTtcblx0bWl4aW5OYW1lc3BhY2Uuc2V0KG1peGluLCBrZXkpO1xuXHRmb3IgKGNvbnN0IHJvb3Qgb2Ygcm9vdHMpIGZvciAoY29uc3QgZWxlbWVudCBvZiBlbGVtZW50c0luKHJvb3QpKSBlbnF1ZXVlKGVsZW1lbnQpO1xuXHRyZXR1cm4gbWl4aW47XG59XG5mdW5jdGlvbiB1bnJlZ2lzdGVyTWl4aW4obmFtZSkge1xuXHRjb25zdCBtaXhpbiA9IG1peGluUmVnaXN0cnkuZ2V0KG5hbWUpO1xuXHRpZiAoIW1peGluKSByZXR1cm4gZmFsc2U7XG5cdG1peGluUmVnaXN0cnkuZGVsZXRlKG5hbWUpO1xuXHRpZiAobWl4aW5OYW1lc3BhY2UuZ2V0KG1peGluKSA9PT0gbmFtZSkgbWl4aW5OYW1lc3BhY2UuZGVsZXRlKG1peGluKTtcblx0Zm9yIChjb25zdCByb290IG9mIHJvb3RzKSBmb3IgKGNvbnN0IGVsZW1lbnQgb2YgZWxlbWVudHNJbihyb290KSkgZW5xdWV1ZShlbGVtZW50KTtcblx0cmV0dXJuIHRydWU7XG59XG52YXIgbmFtZVJlZ2lzdHJ5RiA9IHNoYXJlZChcImRvbS50c0BtaXhpbnMyLm5hbWVSZWdpc3RyeUZcIiwgKCkgPT4gdHlwZW9mIEZpbmFsaXphdGlvblJlZ2lzdHJ5ID09PSBcInVuZGVmaW5lZFwiID8gdm9pZCAwIDogbmV3IEZpbmFsaXphdGlvblJlZ2lzdHJ5KCgpID0+IHt9KSk7XG5mdW5jdGlvbiBjYXB0dXJlRGlzcG9zZXIocmVzdWx0LCBsaXN0KSB7XG5cdGlmICh0eXBlb2YgcmVzdWx0ID09PSBcImZ1bmN0aW9uXCIpIGxpc3QucHVzaChyZXN1bHQpO1xufVxuZnVuY3Rpb24gcmVjb25jaWxlVHJlZVNvb24ocm9vdCkge1xuXHRmb3IgKGNvbnN0IGVsZW1lbnQgb2YgZWxlbWVudHNJbihyb290KSkge1xuXHRcdGNvbnN0IHNoYWRvdyA9IHNoYWRvd09mKGVsZW1lbnQpO1xuXHRcdGlmIChzaGFkb3cgJiYgIXJvb3RzLmhhcyhzaGFkb3cpKSBhZGRSb290KHNoYWRvdyk7XG5cdFx0ZW5xdWV1ZShlbGVtZW50KTtcblx0fVxufVxuZnVuY3Rpb24gaGFuZGxlUm9vdFJlY29yZHMocmVjb3Jkcykge1xuXHRmb3IgKGNvbnN0IHJlY29yZCBvZiByZWNvcmRzKSB7XG5cdFx0aWYgKHJlY29yZC50eXBlID09PSBcImF0dHJpYnV0ZXNcIiAmJiBpc0VsZW1lbnQkMShyZWNvcmQudGFyZ2V0KSkgZW5xdWV1ZShyZWNvcmQudGFyZ2V0KTtcblx0XHRpZiAocmVjb3JkLnR5cGUgPT09IFwiY2hpbGRMaXN0XCIpIHtcblx0XHRcdGZvciAoY29uc3Qgbm9kZSBvZiByZWNvcmQucmVtb3ZlZE5vZGVzKSByZWNvbmNpbGVUcmVlU29vbihub2RlKTtcblx0XHRcdGZvciAoY29uc3Qgbm9kZSBvZiByZWNvcmQuYWRkZWROb2RlcykgcmVjb25jaWxlVHJlZVNvb24obm9kZSk7XG5cdFx0fVxuXHR9XG59XG5mdW5jdGlvbiBhZGRSb290KHJvb3QgPSB0eXBlb2YgZG9jdW1lbnQgIT09IFwidW5kZWZpbmVkXCIgPyBkb2N1bWVudCA6IG51bGwpIHtcblx0aWYgKCFyb290KSByZXR1cm47XG5cdHJlcXVpcmVET00oKTtcblx0aWYgKHJvb3RzLmhhcyhyb290KSkgcmV0dXJuIHJvb3Q7XG5cdHJvb3RzLmFkZChyb290KTtcblx0Y29uc3QgZGlzcG9zZXJzID0gW107XG5cdGNvbnN0IG9ic2VydmVyID0gbmV3IE11dGF0aW9uT2JzZXJ2ZXIoaGFuZGxlUm9vdFJlY29yZHMpO1xuXHRlbmdpbmUud2F0Y2hlcy5zZXQocm9vdCwge1xuXHRcdG9ic2VydmVyLFxuXHRcdGRpc3Bvc2Vyc1xuXHR9KTtcblx0b2JzZXJ2ZXIub2JzZXJ2ZShyb290LCB7XG5cdFx0Y2hpbGRMaXN0OiB0cnVlLFxuXHRcdHN1YnRyZWU6IHRydWUsXG5cdFx0YXR0cmlidXRlczogdHJ1ZVxuXHR9KTtcblx0Y2FwdHVyZURpc3Bvc2VyKG9ic2VydmVBdHRyaWJ1dGVCeVNlbGVjdG9yKHJvb3QsIFwiKlwiLCBcImRhdGEtbWl4aW5cIiwgKG11dGF0aW9uKSA9PiB7XG5cdFx0aWYgKGlzRWxlbWVudCQxKG11dGF0aW9uLnRhcmdldCkpIGVucXVldWUobXV0YXRpb24udGFyZ2V0KTtcblx0fSksIGRpc3Bvc2Vycyk7XG5cdGNhcHR1cmVEaXNwb3NlcihvYnNlcnZlQnlTZWxlY3Rvcihyb290LCBcIltkYXRhLW1peGluXVwiLCAobXV0YXRpb24pID0+IHtcblx0XHRmb3IgKGNvbnN0IG5vZGUgb2YgbXV0YXRpb24ucmVtb3ZlZE5vZGVzKSByZWNvbmNpbGVUcmVlU29vbihub2RlKTtcblx0XHRmb3IgKGNvbnN0IG5vZGUgb2YgbXV0YXRpb24uYWRkZWROb2RlcykgcmVjb25jaWxlVHJlZVNvb24obm9kZSk7XG5cdH0pLCBkaXNwb3NlcnMpO1xuXHR0cnkge1xuXHRcdGNhcHR1cmVEaXNwb3NlcihvYnNlcnZlU3R5bGVUcmVlKHJvb3QpLCBkaXNwb3NlcnMpO1xuXHR9IGNhdGNoIChlKSB7XG5cdFx0Y29uc29sZS53YXJuKGUpO1xuXHR9XG5cdHBvbHlmaWxsU3RhdGUucnVudGltZT8ub2JzZXJ2ZVJvb3Qocm9vdCk7XG5cdHJlY29uY2lsZVRyZWVTb29uKHJvb3QpO1xuXHRyZXR1cm4gcm9vdDtcbn1cbmZ1bmN0aW9uIHJlbW92ZVJvb3Qocm9vdCkge1xuXHRjb25zdCB3YXRjaCA9IGVuZ2luZS53YXRjaGVzLmdldChyb290KTtcblx0aWYgKHdhdGNoKSB7XG5cdFx0d2F0Y2gub2JzZXJ2ZXIuZGlzY29ubmVjdCgpO1xuXHRcdGZvciAoY29uc3QgZGlzcG9zZSBvZiB3YXRjaC5kaXNwb3NlcnMpIHNhZmUoZGlzcG9zZSk7XG5cdFx0ZW5naW5lLndhdGNoZXMuZGVsZXRlKHJvb3QpO1xuXHR9XG5cdHJldHVybiByb290cy5kZWxldGUocm9vdCk7XG59XG52YXIgRE9NTWl4aW4gPSBjbGFzcyB7XG5cdGNvbnN0cnVjdG9yKG5hbWUgPSBudWxsKSB7XG5cdFx0aWYgKG5hbWUpIHJlZ2lzdGVyTWl4aW4obmFtZSwgdGhpcyk7XG5cdH1cblx0Y29ubmVjdChfZWxlbWVudCwgX3NlbGYsIF9yZWxhdGVkKSB7XG5cdFx0cmV0dXJuIHRoaXM7XG5cdH1cblx0ZGlzY29ubmVjdChfZWxlbWVudCwgX3NlbGYsIF9yZWxhdGVkKSB7XG5cdFx0cmV0dXJuIHRoaXM7XG5cdH1cblx0c3RvcmVGb3JFbGVtZW50KGVsZW1lbnQpIHtcblx0XHRyZXR1cm4gbmFtZWRTdG9yZU1hcHMuZ2V0KHRoaXMubmFtZSA/PyBcIlwiKT8uZ2V0KGVsZW1lbnQpO1xuXHR9XG5cdHJlbGF0ZWRGb3JFbGVtZW50KGVsZW1lbnQpIHtcblx0XHRyZXR1cm4gZ2V0RWxlbWVudFJlbGF0ZWQoZWxlbWVudCwgdGhpcyk7XG5cdH1cblx0Z2V0IGVsZW1lbnRzKCkge1xuXHRcdHJldHVybiBtaXhpbkVsZW1lbnRzLmdldCh0aGlzKTtcblx0fVxuXHRnZXQgc3RvcmFnZSgpIHtcblx0XHRyZXR1cm4gbmFtZWRTdG9yZU1hcHMuZ2V0KHRoaXMubmFtZSA/PyBcIlwiKTtcblx0fVxuXHRnZXQgbmFtZSgpIHtcblx0XHRyZXR1cm4gbWl4aW5OYW1lc3BhY2UuZ2V0KHRoaXMpO1xuXHR9XG59O1xudmFyIHBvbHlmaWxsU3RhdGUgPSBzaGFyZWQoXCJkb20udHNAbWl4aW5zMi5hdHRyaWJ1dGVQb2x5ZmlsbFwiLCAoKSA9PiAoe30pKTtcbmZ1bmN0aW9uIGlzU3VwcG9ydGVkKCkge1xuXHRyZXR1cm4gdHlwZW9mIGdsb2JhbHMuQ3VzdG9tQXR0cmlidXRlUmVnaXN0cnkgPT09IFwiZnVuY3Rpb25cIiAmJiBnbG9iYWxzLmN1c3RvbUF0dHJpYnV0ZXMgIT0gbnVsbCAmJiB0eXBlb2YgZ2xvYmFscy5jdXN0b21BdHRyaWJ1dGVzLmRlZmluZSA9PT0gXCJmdW5jdGlvblwiO1xufVxuZnVuY3Rpb24gaXNQb2x5ZmlsbGVkKCkge1xuXHRyZXR1cm4gISFwb2x5ZmlsbFN0YXRlLnJ1bnRpbWUgJiYgZ2xvYmFscy5DdXN0b21BdHRyaWJ1dGVSZWdpc3RyeSA9PT0gcG9seWZpbGxTdGF0ZS5ydW50aW1lLlJlZ2lzdHJ5O1xufVxuZnVuY3Rpb24gYXBwbHkoKSB7XG5cdHJlcXVpcmVET00oKTtcblx0aWYgKGlzU3VwcG9ydGVkKCkpIHJldHVybiBnbG9iYWxzLmN1c3RvbUF0dHJpYnV0ZXM7XG5cdGlmIChnbG9iYWxzLkN1c3RvbUF0dHJpYnV0ZVJlZ2lzdHJ5ICE9IG51bGwgfHwgZ2xvYmFscy5jdXN0b21BdHRyaWJ1dGVzICE9IG51bGwpIHRocm93IG5ldyBFcnJvcihcIkEgcGFydGlhbCBDdXN0b20gQXR0cmlidXRlcyBBUEkgaXMgaW5zdGFsbGVkOyByZWZ1c2luZyB0byBvdmVyd3JpdGUgaXQuXCIpO1xuXHRjb25zdCBydW50aW1lID0gaW5zdGFsbEF0dHJpYnV0ZVBvbHlmaWxsKCk7XG5cdHBvbHlmaWxsU3RhdGUucnVudGltZSA9IHJ1bnRpbWU7XG5cdGZvciAoY29uc3Qgcm9vdCBvZiByb290cykgcnVudGltZS5vYnNlcnZlUm9vdChyb290KTtcblx0YWRkUm9vdChkb2N1bWVudCk7XG5cdHJldHVybiBydW50aW1lLnJlZ2lzdHJ5O1xufVxuZnVuY3Rpb24gZ2V0Q3VzdG9tQXR0cmlidXRlcygpIHtcblx0cmV0dXJuIGFwcGx5KCk7XG59XG5mdW5jdGlvbiBjcmVhdGVDdXN0b21BdHRyaWJ1dGVSZWdpc3RyeSgpIHtcblx0YXBwbHkoKTtcblx0cmV0dXJuIG5ldyBnbG9iYWxzLkN1c3RvbUF0dHJpYnV0ZVJlZ2lzdHJ5KCk7XG59XG5mdW5jdGlvbiBnZXRDdXN0b21BdHRyaWJ1dGVCYXNlKCkge1xuXHRhcHBseSgpO1xuXHRyZXR1cm4gZ2xvYmFscy5BdHRyO1xufVxuZnVuY3Rpb24gY3JlYXRlQ3VzdG9tQXR0cmlidXRlKG5hbWUsIG9wdGlvbnMgPSB7fSkge1xuXHRhcHBseSgpO1xuXHRjb25zdCBkb2MgPSBvcHRpb25zLmRvY3VtZW50ID8/IGRvY3VtZW50O1xuXHRyZXR1cm4gZG9jLmNyZWF0ZUF0dHJpYnV0ZS5jYWxsKGRvYywgbmFtZSwgeyBjdXN0b21BdHRyaWJ1dGVSZWdpc3RyeTogb3B0aW9ucy5yZWdpc3RyeSB9KTtcbn1cbmZ1bmN0aW9uIGluc3RhbGxBdHRyaWJ1dGVQb2x5ZmlsbCgpIHtcblx0Y29uc3QgTmF0aXZlQXR0ciA9IGdsb2JhbHMuQXR0cjtcblx0Y29uc3QgZG9jUHJvdG8gPSBEb2N1bWVudC5wcm90b3R5cGU7XG5cdGNvbnN0IGVsUHJvdG8gPSBFbGVtZW50LnByb3RvdHlwZTtcblx0Y29uc3QgbmF0aXZlQ3JlYXRlQXR0cmlidXRlID0gZG9jUHJvdG8uY3JlYXRlQXR0cmlidXRlO1xuXHRjb25zdCBuYXRpdmVDcmVhdGVBdHRyaWJ1dGVOUyA9IGRvY1Byb3RvLmNyZWF0ZUF0dHJpYnV0ZU5TO1xuXHRjb25zdCBuYXRpdmVDcmVhdGVFbGVtZW50ID0gZG9jUHJvdG8uY3JlYXRlRWxlbWVudDtcblx0Y29uc3QgbmF0aXZlQ3JlYXRlRWxlbWVudE5TID0gZG9jUHJvdG8uY3JlYXRlRWxlbWVudE5TO1xuXHRjb25zdCBuYXRpdmVJbXBvcnROb2RlID0gZG9jUHJvdG8uaW1wb3J0Tm9kZTtcblx0Y29uc3QgbmF0aXZlQXR0YWNoU2hhZG93ID0gZWxQcm90by5hdHRhY2hTaGFkb3c7XG5cdGNvbnN0IGF0dHJpYnV0ZURlc2NyaXB0b3IgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKEVsZW1lbnQucHJvdG90eXBlLCBcImF0dHJpYnV0ZXNcIik7XG5cdGNvbnN0IG5hdGl2ZUF0dHJpYnV0ZXMgPSBhdHRyaWJ1dGVEZXNjcmlwdG9yLmdldDtcblx0Y29uc3QgQUxSRUFEWSA9IFN5bWJvbChcImFscmVhZHkgY29uc3RydWN0ZWRcIik7XG5cdGNvbnN0IGNhbGxiYWNrTmFtZXMgPSBbXG5cdFx0XCJjb25uZWN0ZWRDYWxsYmFja1wiLFxuXHRcdFwiZGlzY29ubmVjdGVkQ2FsbGJhY2tcIixcblx0XHRcImNvbm5lY3RlZE1vdmVDYWxsYmFja1wiLFxuXHRcdFwiYWRvcHRlZENhbGxiYWNrXCIsXG5cdFx0XCJhdHRyaWJ1dGVDaGFuZ2VkQ2FsbGJhY2tcIlxuXHRdO1xuXHRjb25zdCBpbnRlcm5hbHMgPSAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKTtcblx0Y29uc3QgcmVnaXN0cmllcyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xuXHRjb25zdCByZWdpc3RyeURvY3VtZW50cyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xuXHRjb25zdCBlbnRyaWVzID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG5cdGNvbnN0IHRyYWNrZWQgPSAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKTtcblx0Y29uc3QgYWN0aXZlID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0Y29uc3QgYXR0cmlidXRlTWFwcyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xuXHRjb25zdCBvYnNlcnZlZFJvb3RzID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrU2V0KCk7XG5cdGNvbnN0IGxvY2FsT2JzZXJ2ZXJzID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG5cdGxldCBjb25zdHJ1Y3RpbmdHbG9iYWwgPSBmYWxzZTtcblx0bGV0IGdsb2JhbFJlZ2lzdHJ5O1xuXHRmdW5jdGlvbiBzZWxmKHJlZ2lzdHJ5KSB7XG5cdFx0Y29uc3QgdmFsdWUgPSBpbnRlcm5hbHMuZ2V0KHJlZ2lzdHJ5KTtcblx0XHRpZiAoIXZhbHVlKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiSWxsZWdhbCBpbnZvY2F0aW9uXCIpO1xuXHRcdHJldHVybiB2YWx1ZTtcblx0fVxuXHRmdW5jdGlvbiBub2RlRG9jdW1lbnQobm9kZSkge1xuXHRcdHJldHVybiBub2RlLm5vZGVUeXBlID09PSA5ID8gbm9kZSA6IG5vZGUub3duZXJEb2N1bWVudDtcblx0fVxuXHRmdW5jdGlvbiBzZXRSZWdpc3RyeShub2RlLCByZWdpc3RyeSkge1xuXHRcdHJlZ2lzdHJpZXMuc2V0KG5vZGUsIHJlZ2lzdHJ5KTtcblx0XHRyZWdpc3RyeURvY3VtZW50cy5zZXQobm9kZSwgbm9kZS5vd25lckRvY3VtZW50KTtcblx0fVxuXHRmdW5jdGlvbiBnbG9iYWxPZihyZWdpc3RyeSkge1xuXHRcdHJldHVybiByZWdpc3RyeSAmJiAhc2VsZihyZWdpc3RyeSkuc2NvcGVkID8gcmVnaXN0cnkgOiBudWxsO1xuXHR9XG5cdGZ1bmN0aW9uIGV4Y2x1c2l2ZUZyYWdtZW50KG5vZGUpIHtcblx0XHRyZXR1cm4gbm9kZS5ub2RlVHlwZSA9PT0gMTEgJiYgIWlzU2hhZG93KG5vZGUpO1xuXHR9XG5cdGZ1bmN0aW9uIHJlZ2lzdHJ5T2Yobm9kZSkge1xuXHRcdGlmIChub2RlLm5vZGVUeXBlID09PSA5KSByZXR1cm4gcmVnaXN0cmllcy5nZXQobm9kZSkgPz8gbnVsbDtcblx0XHRpZiAocmVnaXN0cmllcy5oYXMobm9kZSkpIHtcblx0XHRcdGNvbnN0IHJlZ2lzdHJ5ID0gcmVnaXN0cmllcy5nZXQobm9kZSk7XG5cdFx0XHRpZiAocmVnaXN0cnlEb2N1bWVudHMuZ2V0KG5vZGUpID09PSBub2RlLm93bmVyRG9jdW1lbnQgfHwgcmVnaXN0cnkgJiYgc2VsZihyZWdpc3RyeSkuc2NvcGVkKSByZXR1cm4gcmVnaXN0cnk7XG5cdFx0XHRjb25zdCBwYXJlbnQgPSBub2RlLnBhcmVudE5vZGU7XG5cdFx0XHRjb25zdCBhZG9wdGVkID0gZ2xvYmFsT2YoIWlzRWxlbWVudCQxKG5vZGUpIHx8IHJlZ2lzdHJ5IHx8ICFwYXJlbnQgfHwgZXhjbHVzaXZlRnJhZ21lbnQocGFyZW50KSA/IHJlZ2lzdHJ5T2Yobm9kZS5vd25lckRvY3VtZW50KSA6IHJlZ2lzdHJ5T2YocGFyZW50KSk7XG5cdFx0XHRzZXRSZWdpc3RyeShub2RlLCBhZG9wdGVkKTtcblx0XHRcdHJldHVybiBhZG9wdGVkO1xuXHRcdH1cblx0XHRsZXQgcmVnaXN0cnkgPSBudWxsO1xuXHRcdGlmIChpc0VsZW1lbnQkMShub2RlKSkge1xuXHRcdFx0Y29uc3QgcGFyZW50ID0gbm9kZS5wYXJlbnROb2RlO1xuXHRcdFx0cmVnaXN0cnkgPSBwYXJlbnQgJiYgIWV4Y2x1c2l2ZUZyYWdtZW50KHBhcmVudCkgPyByZWdpc3RyeU9mKHBhcmVudCkgOiBub2RlLm93bmVyRG9jdW1lbnQgPT09IGRvY3VtZW50ID8gZ2xvYmFsUmVnaXN0cnkgOiBudWxsO1xuXHRcdH0gZWxzZSBpZiAoaXNTaGFkb3cobm9kZSkpIHJlZ2lzdHJ5ID0gbm9kZS5vd25lckRvY3VtZW50ID09PSBkb2N1bWVudCA/IGdsb2JhbFJlZ2lzdHJ5IDogbnVsbDtcblx0XHRpZiAocmVnaXN0cnkpIHNldFJlZ2lzdHJ5KG5vZGUsIHJlZ2lzdHJ5KTtcblx0XHRyZXR1cm4gcmVnaXN0cnk7XG5cdH1cblx0ZnVuY3Rpb24gbG9va3VwKHJlZ2lzdHJ5LCBuYW1lc3BhY2UsIG5hbWUpIHtcblx0XHRyZXR1cm4gcmVnaXN0cnkgJiYgbmFtZXNwYWNlID09PSBudWxsID8gc2VsZihyZWdpc3RyeSkuYnlOYW1lLmdldChuYW1lKSA6IHZvaWQgMDtcblx0fVxuXHRmdW5jdGlvbiByZWdpc3RyeU9wdGlvbihvcHRpb25zLCBudWxsYWJsZSkge1xuXHRcdGlmICh0eXBlb2Ygb3B0aW9ucyAhPT0gXCJvYmplY3RcIiB8fCBvcHRpb25zID09PSBudWxsKSByZXR1cm4gdm9pZCAwO1xuXHRcdGNvbnN0IHJlZ2lzdHJ5ID0gb3B0aW9ucy5jdXN0b21BdHRyaWJ1dGVSZWdpc3RyeTtcblx0XHRpZiAocmVnaXN0cnkgPT09IHZvaWQgMCB8fCBudWxsYWJsZSAmJiByZWdpc3RyeSA9PT0gbnVsbCkgcmV0dXJuIHJlZ2lzdHJ5O1xuXHRcdGlmIChyZWdpc3RyeSA9PT0gbnVsbCB8fCAhaW50ZXJuYWxzLmhhcyhyZWdpc3RyeSkpIHRocm93IG5ldyBUeXBlRXJyb3IoYGN1c3RvbUF0dHJpYnV0ZVJlZ2lzdHJ5IG11c3QgYmUgYSByZWdpc3RyeSR7bnVsbGFibGUgPyBcIiBvciBudWxsXCIgOiBcIlwifWApO1xuXHRcdHJldHVybiByZWdpc3RyeTtcblx0fVxuXHRmdW5jdGlvbiBjaGVja1JlZ2lzdHJ5KHJlZ2lzdHJ5LCBkb2MpIHtcblx0XHRpZiAocmVnaXN0cnkgJiYgIXNlbGYocmVnaXN0cnkpLnNjb3BlZCAmJiByZWdpc3RyeU9mKGRvYykgIT09IHJlZ2lzdHJ5KSB0aHJvdyBkb21FcnJvcihcIkEgZ2xvYmFsIHJlZ2lzdHJ5IGNhbiBvbmx5IGJlIHVzZWQgd2l0aCBpdHMgb3duIGRvY3VtZW50LlwiLCBcIk5vdFN1cHBvcnRlZEVycm9yXCIpO1xuXHR9XG5cdGZ1bmN0aW9uIGludm9rZShhdHRyaWJ1dGUsIG5hbWUsIGFyZ3MgPSBbXSkge1xuXHRcdGNvbnN0IGRlZmluaXRpb24gPSBlbnRyaWVzLmdldChhdHRyaWJ1dGUpPy5kZWZpbml0aW9uO1xuXHRcdGlmICghZGVmaW5pdGlvbikgcmV0dXJuO1xuXHRcdGNvbnN0IGNhbGxiYWNrID0gZGVmaW5pdGlvbi5jYWxsYmFja3NbbmFtZV07XG5cdFx0aWYgKCFjYWxsYmFjayAmJiBuYW1lID09PSBcImNvbm5lY3RlZE1vdmVDYWxsYmFja1wiKSB7XG5cdFx0XHRpbnZva2UoYXR0cmlidXRlLCBcImRpc2Nvbm5lY3RlZENhbGxiYWNrXCIpO1xuXHRcdFx0aW52b2tlKGF0dHJpYnV0ZSwgXCJjb25uZWN0ZWRDYWxsYmFja1wiKTtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0aWYgKGNhbGxiYWNrKSBzYWZlKCgpID0+IFJlZmxlY3QuYXBwbHkoY2FsbGJhY2ssIGF0dHJpYnV0ZSwgYXJncykpO1xuXHR9XG5cdGZ1bmN0aW9uIGNvbm5lY3QoYXR0cmlidXRlLCBlbnRyeSkge1xuXHRcdGlmIChlbnRyeS5jb25uZWN0ZWQpIHJldHVybjtcblx0XHRlbnRyeS5jb25uZWN0ZWQgPSB0cnVlO1xuXHRcdGludm9rZShhdHRyaWJ1dGUsIFwiY29ubmVjdGVkQ2FsbGJhY2tcIik7XG5cdH1cblx0ZnVuY3Rpb24gZGlzY29ubmVjdChhdHRyaWJ1dGUsIGVudHJ5KSB7XG5cdFx0aWYgKCFlbnRyeS5jb25uZWN0ZWQpIHJldHVybjtcblx0XHRlbnRyeS5jb25uZWN0ZWQgPSBmYWxzZTtcblx0XHRpbnZva2UoYXR0cmlidXRlLCBcImRpc2Nvbm5lY3RlZENhbGxiYWNrXCIpO1xuXHR9XG5cdGZ1bmN0aW9uIGFkb3B0KGF0dHJpYnV0ZSwgZW50cnksIGRvYykge1xuXHRcdGNvbnN0IG9sZCA9IGVudHJ5LmRvY3VtZW50O1xuXHRcdGlmIChvbGQgIT09IGRvYykge1xuXHRcdFx0ZW50cnkuZG9jdW1lbnQgPSBkb2M7XG5cdFx0XHRpbnZva2UoYXR0cmlidXRlLCBcImFkb3B0ZWRDYWxsYmFja1wiLCBbb2xkLCBkb2NdKTtcblx0XHR9XG5cdH1cblx0ZnVuY3Rpb24gdHJhY2soZWxlbWVudCwgYXR0cmlidXRlKSB7XG5cdFx0bGV0IG1hcCA9IHRyYWNrZWQuZ2V0KGVsZW1lbnQpO1xuXHRcdGlmICghbWFwKSB0cmFja2VkLnNldChlbGVtZW50LCBtYXAgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpKTtcblx0XHRtYXAuc2V0KGF0dHJpYnV0ZS5sb2NhbE5hbWUsIGF0dHJpYnV0ZSk7XG5cdFx0aWYgKG9ic2VydmVkUm9vdHMuaGFzKGVsZW1lbnQuZ2V0Um9vdE5vZGUoKSkpIHtcblx0XHRcdGxvY2FsT2JzZXJ2ZXJzLmdldChlbGVtZW50KT8uZGlzY29ubmVjdCgpO1xuXHRcdFx0bG9jYWxPYnNlcnZlcnMuZGVsZXRlKGVsZW1lbnQpO1xuXHRcdH0gZWxzZSBpZiAoIWxvY2FsT2JzZXJ2ZXJzLmhhcyhlbGVtZW50KSkge1xuXHRcdFx0Y29uc3QgbG9jYWwgPSBuZXcgTXV0YXRpb25PYnNlcnZlcihwcm9jZXNzUmVjb3Jkcyk7XG5cdFx0XHRsb2NhbC5vYnNlcnZlKGVsZW1lbnQsIHtcblx0XHRcdFx0YXR0cmlidXRlczogdHJ1ZSxcblx0XHRcdFx0YXR0cmlidXRlT2xkVmFsdWU6IHRydWVcblx0XHRcdH0pO1xuXHRcdFx0bG9jYWxPYnNlcnZlcnMuc2V0KGVsZW1lbnQsIGxvY2FsKTtcblx0XHR9XG5cdH1cblx0ZnVuY3Rpb24gdW50cmFjayhlbGVtZW50LCBhdHRyaWJ1dGUpIHtcblx0XHRjb25zdCBtYXAgPSB0cmFja2VkLmdldChlbGVtZW50KTtcblx0XHRpZiAobWFwPy5nZXQoYXR0cmlidXRlLmxvY2FsTmFtZSkgPT09IGF0dHJpYnV0ZSkgbWFwLmRlbGV0ZShhdHRyaWJ1dGUubG9jYWxOYW1lKTtcblx0XHRpZiAobWFwICYmICFtYXAuc2l6ZSkge1xuXHRcdFx0dHJhY2tlZC5kZWxldGUoZWxlbWVudCk7XG5cdFx0XHRsb2NhbE9ic2VydmVycy5nZXQoZWxlbWVudCk/LmRpc2Nvbm5lY3QoKTtcblx0XHRcdGxvY2FsT2JzZXJ2ZXJzLmRlbGV0ZShlbGVtZW50KTtcblx0XHR9XG5cdH1cblx0ZnVuY3Rpb24gcnVuQ29uc3RydWN0b3IoYXR0cmlidXRlLCBkZWZpbml0aW9uLCByZWdpc3RyeSwgY2hlY2spIHtcblx0XHRjb25zdCBDID0gZGVmaW5pdGlvbi5jb25zdHJ1Y3Rvcjtcblx0XHRjb25zdCBwcmV2aW91cyA9IGFjdGl2ZS5nZXQoQyk7XG5cdFx0ZGVmaW5pdGlvbi5zdGFjay5wdXNoKGF0dHJpYnV0ZSk7XG5cdFx0YWN0aXZlLnNldChDLCByZWdpc3RyeSk7XG5cdFx0dHJ5IHtcblx0XHRcdGlmIChuZXcgQygpICE9PSBhdHRyaWJ1dGUpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDb25zdHJ1Y3RvciByZXR1cm5lZCBhIGRpZmZlcmVudCBhdHRyaWJ1dGUuXCIpO1xuXHRcdFx0Y2hlY2s/LigpO1xuXHRcdH0gZmluYWxseSB7XG5cdFx0XHRpZiAocHJldmlvdXMpIGFjdGl2ZS5zZXQoQywgcHJldmlvdXMpO1xuXHRcdFx0ZWxzZSBhY3RpdmUuZGVsZXRlKEMpO1xuXHRcdFx0ZGVmaW5pdGlvbi5zdGFjay5wb3AoKTtcblx0XHR9XG5cdH1cblx0ZnVuY3Rpb24gY29uc3RydWN0KGF0dHJpYnV0ZSwgZGVmaW5pdGlvbiwgcmVnaXN0cnkpIHtcblx0XHRjb25zdCB7IG93bmVyRG9jdW1lbnQsIGxvY2FsTmFtZSwgbmFtZXNwYWNlVVJJLCBwcmVmaXggfSA9IGF0dHJpYnV0ZTtcblx0XHRjb25zdCBlbnRyeSA9IHtcblx0XHRcdHN0YXRlOiBcImN1c3RvbVwiLFxuXHRcdFx0ZGVmaW5pdGlvbixcblx0XHRcdGNvbm5lY3RlZDogZmFsc2UsXG5cdFx0XHRkb2N1bWVudDogb3duZXJEb2N1bWVudFxuXHRcdH07XG5cdFx0ZW50cmllcy5zZXQoYXR0cmlidXRlLCBlbnRyeSk7XG5cdFx0dHJ5IHtcblx0XHRcdHJ1bkNvbnN0cnVjdG9yKGF0dHJpYnV0ZSwgZGVmaW5pdGlvbiwgcmVnaXN0cnksICgpID0+IHtcblx0XHRcdFx0aWYgKGF0dHJpYnV0ZS5vd25lckVsZW1lbnQgIT09IG51bGwgfHwgYXR0cmlidXRlLm93bmVyRG9jdW1lbnQgIT09IG93bmVyRG9jdW1lbnQgfHwgYXR0cmlidXRlLmxvY2FsTmFtZSAhPT0gbG9jYWxOYW1lIHx8IGF0dHJpYnV0ZS5uYW1lc3BhY2VVUkkgIT09IG5hbWVzcGFjZVVSSSB8fCBhdHRyaWJ1dGUucHJlZml4ICE9PSBwcmVmaXggfHwgYXR0cmlidXRlLnZhbHVlICE9PSBcIlwiKSB0aHJvdyBkb21FcnJvcihcIkFuIGF0dHJpYnV0ZSBjb25zdHJ1Y3RvciBtdXN0IGxlYXZlIHRoZSBBdHRyIHVuYXR0YWNoZWQgYW5kIGVtcHR5LlwiLCBcIk5vdFN1cHBvcnRlZEVycm9yXCIpO1xuXHRcdFx0fSk7XG5cdFx0fSBjYXRjaCAoZXJyb3IpIHtcblx0XHRcdGVudHJ5LnN0YXRlID0gXCJmYWlsZWRcIjtcblx0XHRcdGVudHJ5LmRlZmluaXRpb24gPSBudWxsO1xuXHRcdFx0cmVwb3J0KGVycm9yKTtcblx0XHR9XG5cdH1cblx0ZnVuY3Rpb24gdXBncmFkZShhdHRyaWJ1dGUsIGRlZmluaXRpb24sIHJlZ2lzdHJ5LCB2YWx1ZSkge1xuXHRcdGlmIChlbnRyaWVzLmhhcyhhdHRyaWJ1dGUpIHx8ICFhdHRyaWJ1dGUub3duZXJFbGVtZW50KSByZXR1cm47XG5cdFx0Y29uc3QgZW50cnkgPSB7XG5cdFx0XHRzdGF0ZTogXCJwcmVjdXN0b21pemVkXCIsXG5cdFx0XHRkZWZpbml0aW9uLFxuXHRcdFx0Y29ubmVjdGVkOiBmYWxzZSxcblx0XHRcdGRvY3VtZW50OiBhdHRyaWJ1dGUub3duZXJFbGVtZW50Lm93bmVyRG9jdW1lbnRcblx0XHR9O1xuXHRcdGVudHJpZXMuc2V0KGF0dHJpYnV0ZSwgZW50cnkpO1xuXHRcdHRyeSB7XG5cdFx0XHRydW5Db25zdHJ1Y3RvcihhdHRyaWJ1dGUsIGRlZmluaXRpb24sIHJlZ2lzdHJ5KTtcblx0XHR9IGNhdGNoIChlcnJvcikge1xuXHRcdFx0ZW50cnkuc3RhdGUgPSBcImZhaWxlZFwiO1xuXHRcdFx0ZW50cnkuZGVmaW5pdGlvbiA9IG51bGw7XG5cdFx0XHRyZXBvcnQoZXJyb3IpO1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRlbnRyeS5zdGF0ZSA9IFwiY3VzdG9tXCI7XG5cdFx0Y29uc3QgZWxlbWVudCA9IGF0dHJpYnV0ZS5vd25lckVsZW1lbnQ7XG5cdFx0aWYgKCFlbGVtZW50KSByZXR1cm47XG5cdFx0dHJhY2soZWxlbWVudCwgYXR0cmlidXRlKTtcblx0XHRpbnZva2UoYXR0cmlidXRlLCBcImF0dHJpYnV0ZUNoYW5nZWRDYWxsYmFja1wiLCBbbnVsbCwgdmFsdWVdKTtcblx0XHRpZiAoYXR0cmlidXRlLm93bmVyRWxlbWVudCA9PT0gZWxlbWVudCAmJiBlbGVtZW50LmlzQ29ubmVjdGVkKSBjb25uZWN0KGF0dHJpYnV0ZSwgZW50cnkpO1xuXHR9XG5cdGZ1bmN0aW9uIHRyeVVwZ3JhZGUoYXR0cmlidXRlLCB2YWx1ZSA9IGF0dHJpYnV0ZS52YWx1ZSkge1xuXHRcdGNvbnN0IGVsZW1lbnQgPSBhdHRyaWJ1dGUub3duZXJFbGVtZW50O1xuXHRcdGlmICghZWxlbWVudCB8fCAhaXNIVE1MKGVsZW1lbnQpIHx8IGVudHJpZXMuaGFzKGF0dHJpYnV0ZSkpIHJldHVybjtcblx0XHRjb25zdCByZWdpc3RyeSA9IHJlZ2lzdHJ5T2YoZWxlbWVudCk7XG5cdFx0Y29uc3QgZGVmaW5pdGlvbiA9IGxvb2t1cChyZWdpc3RyeSwgYXR0cmlidXRlLm5hbWVzcGFjZVVSSSwgYXR0cmlidXRlLmxvY2FsTmFtZSk7XG5cdFx0aWYgKHJlZ2lzdHJ5ICYmIGRlZmluaXRpb24pIHVwZ3JhZGUoYXR0cmlidXRlLCBkZWZpbml0aW9uLCByZWdpc3RyeSwgdmFsdWUpO1xuXHR9XG5cdGNsYXNzIEJhdGNoIHtcblx0XHRoaXN0b3J5ID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0XHRwb3NpdGlvbiA9IDA7XG5cdFx0Y29uc3RydWN0b3IocmVjb3Jkcykge1xuXHRcdFx0cmVjb3Jkcy5mb3JFYWNoKChyZWNvcmQsIGluZGV4KSA9PiB7XG5cdFx0XHRcdGlmIChyZWNvcmQudHlwZSAhPT0gXCJhdHRyaWJ1dGVzXCIgfHwgcmVjb3JkLmF0dHJpYnV0ZU5hbWVzcGFjZSAhPT0gbnVsbCB8fCAhcmVjb3JkLmF0dHJpYnV0ZU5hbWUgfHwgIWlzRWxlbWVudCQxKHJlY29yZC50YXJnZXQpKSByZXR1cm47XG5cdFx0XHRcdGxldCBieU5hbWUgPSB0aGlzLmhpc3RvcnkuZ2V0KHJlY29yZC50YXJnZXQpO1xuXHRcdFx0XHRpZiAoIWJ5TmFtZSkgdGhpcy5oaXN0b3J5LnNldChyZWNvcmQudGFyZ2V0LCBieU5hbWUgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpKTtcblx0XHRcdFx0bGV0IGxpc3QgPSBieU5hbWUuZ2V0KHJlY29yZC5hdHRyaWJ1dGVOYW1lKTtcblx0XHRcdFx0aWYgKCFsaXN0KSBieU5hbWUuc2V0KHJlY29yZC5hdHRyaWJ1dGVOYW1lLCBsaXN0ID0gW10pO1xuXHRcdFx0XHRsaXN0LnB1c2goe1xuXHRcdFx0XHRcdGluZGV4LFxuXHRcdFx0XHRcdG9sZFZhbHVlOiByZWNvcmQub2xkVmFsdWVcblx0XHRcdFx0fSk7XG5cdFx0XHR9KTtcblx0XHR9XG5cdFx0bGF0ZXIoZWxlbWVudCwgbmFtZSkge1xuXHRcdFx0cmV0dXJuICh0aGlzLmhpc3RvcnkuZ2V0KGVsZW1lbnQpPy5nZXQobmFtZSkgPz8gW10pLmZpbHRlcigoaXRlbSkgPT4gaXRlbS5pbmRleCA+IHRoaXMucG9zaXRpb24pO1xuXHRcdH1cblx0XHR2YWx1ZUFmdGVyKGVsZW1lbnQsIG5hbWUpIHtcblx0XHRcdGNvbnN0IGxhdGVyID0gdGhpcy5sYXRlcihlbGVtZW50LCBuYW1lKTtcblx0XHRcdHJldHVybiBsYXRlci5sZW5ndGggPyBsYXRlclswXS5vbGRWYWx1ZSA6IGVsZW1lbnQuZ2V0QXR0cmlidXRlTlMobnVsbCwgbmFtZSk7XG5cdFx0fVxuXHRcdGFkZGVkTGF0ZXIoZWxlbWVudCwgbmFtZSkge1xuXHRcdFx0cmV0dXJuIHRoaXMubGF0ZXIoZWxlbWVudCwgbmFtZSkuc29tZSgoaXRlbSkgPT4gaXRlbS5vbGRWYWx1ZSA9PT0gbnVsbCk7XG5cdFx0fVxuXHRcdHRyZWUocm9vdCkge1xuXHRcdFx0Zm9yIChjb25zdCBlbGVtZW50IG9mIGVsZW1lbnRzSW4ocm9vdCkpIHtcblx0XHRcdFx0Y29uc3Qgc2hhZG93ID0gc2hhZG93T2YoZWxlbWVudCk7XG5cdFx0XHRcdGlmIChzaGFkb3cgJiYgIW9ic2VydmVkUm9vdHMuaGFzKHNoYWRvdykpIG9ic2VydmVSb290KHNoYWRvdyk7XG5cdFx0XHRcdHRoaXMuZWxlbWVudChlbGVtZW50KTtcblx0XHRcdH1cblx0XHR9XG5cdFx0ZWxlbWVudChlbGVtZW50KSB7XG5cdFx0XHRpZiAoIWlzSFRNTChlbGVtZW50KSkgcmV0dXJuO1xuXHRcdFx0Zm9yIChjb25zdCBhdHRyaWJ1dGUgb2YgQXJyYXkuZnJvbShuYXRpdmVBdHRyaWJ1dGVzLmNhbGwoZWxlbWVudCkpKSB7XG5cdFx0XHRcdGNvbnN0IG5hbWUgPSBhdHRyaWJ1dGUubG9jYWxOYW1lO1xuXHRcdFx0XHRpZiAoYXR0cmlidXRlLm5hbWVzcGFjZVVSSSAhPT0gbnVsbCB8fCB0aGlzLmFkZGVkTGF0ZXIoZWxlbWVudCwgbmFtZSkpIGNvbnRpbnVlO1xuXHRcdFx0XHRjb25zdCBlbnRyeSA9IGVudHJpZXMuZ2V0KGF0dHJpYnV0ZSk7XG5cdFx0XHRcdGlmICghZW50cnkpIHtcblx0XHRcdFx0XHRpZiAoZWxlbWVudC5pc0Nvbm5lY3RlZCkgdHJ5VXBncmFkZShhdHRyaWJ1dGUsIHRoaXMudmFsdWVBZnRlcihlbGVtZW50LCBuYW1lKSA/PyBhdHRyaWJ1dGUudmFsdWUpO1xuXHRcdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGlmIChlbnRyeS5zdGF0ZSAhPT0gXCJjdXN0b21cIikgY29udGludWU7XG5cdFx0XHRcdGlmICh0cmFja2VkLmdldChlbGVtZW50KT8uZ2V0KG5hbWUpICE9PSBhdHRyaWJ1dGUpIHtcblx0XHRcdFx0XHR0cmFjayhlbGVtZW50LCBhdHRyaWJ1dGUpO1xuXHRcdFx0XHRcdGFkb3B0KGF0dHJpYnV0ZSwgZW50cnksIGVsZW1lbnQub3duZXJEb2N1bWVudCk7XG5cdFx0XHRcdFx0aW52b2tlKGF0dHJpYnV0ZSwgXCJhdHRyaWJ1dGVDaGFuZ2VkQ2FsbGJhY2tcIiwgW251bGwsIHRoaXMudmFsdWVBZnRlcihlbGVtZW50LCBuYW1lKSA/PyBhdHRyaWJ1dGUudmFsdWVdKTtcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHR0cmFjayhlbGVtZW50LCBhdHRyaWJ1dGUpO1xuXHRcdFx0XHRcdGFkb3B0KGF0dHJpYnV0ZSwgZW50cnksIGVsZW1lbnQub3duZXJEb2N1bWVudCk7XG5cdFx0XHRcdH1cblx0XHRcdFx0aWYgKGF0dHJpYnV0ZS5vd25lckVsZW1lbnQgIT09IGVsZW1lbnQpIGNvbnRpbnVlO1xuXHRcdFx0XHRpZiAoZWxlbWVudC5pc0Nvbm5lY3RlZCkgY29ubmVjdChhdHRyaWJ1dGUsIGVudHJ5KTtcblx0XHRcdFx0ZWxzZSBkaXNjb25uZWN0KGF0dHJpYnV0ZSwgZW50cnkpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRhdHRyaWJ1dGUoZWxlbWVudCwgbmFtZSwgb2xkVmFsdWUpIHtcblx0XHRcdGlmICghaXNIVE1MKGVsZW1lbnQpKSByZXR1cm47XG5cdFx0XHRjb25zdCBwcmV2aW91cyA9IHRyYWNrZWQuZ2V0KGVsZW1lbnQpPy5nZXQobmFtZSk7XG5cdFx0XHRjb25zdCBjdXJyZW50ID0gZWxlbWVudC5nZXRBdHRyaWJ1dGVOb2RlTlMobnVsbCwgbmFtZSk7XG5cdFx0XHRpZiAocHJldmlvdXMgJiYgcHJldmlvdXMgPT09IGN1cnJlbnQpIHtcblx0XHRcdFx0aW52b2tlKHByZXZpb3VzLCBcImF0dHJpYnV0ZUNoYW5nZWRDYWxsYmFja1wiLCBbb2xkVmFsdWUsIHRoaXMudmFsdWVBZnRlcihlbGVtZW50LCBuYW1lKV0pO1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHRpZiAocHJldmlvdXMpIHtcblx0XHRcdFx0dW50cmFjayhlbGVtZW50LCBwcmV2aW91cyk7XG5cdFx0XHRcdGNvbnN0IGVudHJ5ID0gZW50cmllcy5nZXQocHJldmlvdXMpO1xuXHRcdFx0XHRpbnZva2UocHJldmlvdXMsIFwiYXR0cmlidXRlQ2hhbmdlZENhbGxiYWNrXCIsIFtvbGRWYWx1ZSwgbnVsbF0pO1xuXHRcdFx0XHRkaXNjb25uZWN0KHByZXZpb3VzLCBlbnRyeSk7XG5cdFx0XHR9XG5cdFx0XHRpZiAoIWN1cnJlbnQgfHwgdGhpcy5hZGRlZExhdGVyKGVsZW1lbnQsIG5hbWUpKSByZXR1cm47XG5cdFx0XHRjb25zdCB2YWx1ZSA9IHRoaXMudmFsdWVBZnRlcihlbGVtZW50LCBuYW1lKTtcblx0XHRcdGNvbnN0IGVudHJ5ID0gZW50cmllcy5nZXQoY3VycmVudCk7XG5cdFx0XHRpZiAoIWVudHJ5KSB7XG5cdFx0XHRcdHRyeVVwZ3JhZGUoY3VycmVudCwgdmFsdWUgPz8gY3VycmVudC52YWx1ZSk7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHRcdGlmIChlbnRyeS5zdGF0ZSAhPT0gXCJjdXN0b21cIikgcmV0dXJuO1xuXHRcdFx0dHJhY2soZWxlbWVudCwgY3VycmVudCk7XG5cdFx0XHRhZG9wdChjdXJyZW50LCBlbnRyeSwgZWxlbWVudC5vd25lckRvY3VtZW50KTtcblx0XHRcdGludm9rZShjdXJyZW50LCBcImF0dHJpYnV0ZUNoYW5nZWRDYWxsYmFja1wiLCBbbnVsbCwgdmFsdWVdKTtcblx0XHRcdGlmIChjdXJyZW50Lm93bmVyRWxlbWVudCA9PT0gZWxlbWVudCAmJiBlbGVtZW50LmlzQ29ubmVjdGVkKSBjb25uZWN0KGN1cnJlbnQsIGVudHJ5KTtcblx0XHR9XG5cdFx0cnVuKHJlY29yZHMpIHtcblx0XHRcdHJlY29yZHMuZm9yRWFjaCgocmVjb3JkLCBpbmRleCkgPT4ge1xuXHRcdFx0XHR0aGlzLnBvc2l0aW9uID0gaW5kZXg7XG5cdFx0XHRcdGlmIChyZWNvcmQudHlwZSA9PT0gXCJjaGlsZExpc3RcIikge1xuXHRcdFx0XHRcdGZvciAoY29uc3Qgbm9kZSBvZiByZWNvcmQucmVtb3ZlZE5vZGVzKSB0aGlzLnRyZWUobm9kZSk7XG5cdFx0XHRcdFx0Zm9yIChjb25zdCBub2RlIG9mIHJlY29yZC5hZGRlZE5vZGVzKSB0aGlzLnRyZWUobm9kZSk7XG5cdFx0XHRcdH0gZWxzZSBpZiAocmVjb3JkLnR5cGUgPT09IFwiYXR0cmlidXRlc1wiICYmIHJlY29yZC5hdHRyaWJ1dGVOYW1lc3BhY2UgPT09IG51bGwgJiYgcmVjb3JkLmF0dHJpYnV0ZU5hbWUgJiYgaXNFbGVtZW50JDEocmVjb3JkLnRhcmdldCkpIHRoaXMuYXR0cmlidXRlKHJlY29yZC50YXJnZXQsIHJlY29yZC5hdHRyaWJ1dGVOYW1lLCByZWNvcmQub2xkVmFsdWUpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHR9XG5cdGZ1bmN0aW9uIHByb2Nlc3NSZWNvcmRzKHJlY29yZHMpIHtcblx0XHRuZXcgQmF0Y2gocmVjb3JkcykucnVuKHJlY29yZHMpO1xuXHR9XG5cdGNvbnN0IG9ic2VydmVyID0gbmV3IE11dGF0aW9uT2JzZXJ2ZXIocHJvY2Vzc1JlY29yZHMpO1xuXHRmdW5jdGlvbiBvYnNlcnZlUm9vdChyb290KSB7XG5cdFx0aWYgKG9ic2VydmVkUm9vdHMuaGFzKHJvb3QpKSByZXR1cm47XG5cdFx0b2JzZXJ2ZWRSb290cy5hZGQocm9vdCk7XG5cdFx0b2JzZXJ2ZXIub2JzZXJ2ZShyb290LCB7XG5cdFx0XHRjaGlsZExpc3Q6IHRydWUsXG5cdFx0XHRzdWJ0cmVlOiB0cnVlLFxuXHRcdFx0YXR0cmlidXRlczogdHJ1ZSxcblx0XHRcdGF0dHJpYnV0ZU9sZFZhbHVlOiB0cnVlXG5cdFx0fSk7XG5cdFx0aWYgKHJvb3Qubm9kZVR5cGUgPT09IDkgfHwgcm9vdC5ub2RlVHlwZSA9PT0gMTEgfHwgaXNFbGVtZW50JDEocm9vdCkpIGFkZFJvb3Qocm9vdCk7XG5cdH1cblx0ZnVuY3Rpb24gZmx1c2goKSB7XG5cdFx0Y29uc3QgcmVjb3JkcyA9IG9ic2VydmVyLnRha2VSZWNvcmRzKCk7XG5cdFx0aWYgKHJlY29yZHMubGVuZ3RoKSBwcm9jZXNzUmVjb3JkcyhyZWNvcmRzKTtcblx0fVxuXHRjbGFzcyBSZWdpc3RyeSB7XG5cdFx0Y29uc3RydWN0b3IoKSB7XG5cdFx0XHRpbnRlcm5hbHMuc2V0KHRoaXMsIHtcblx0XHRcdFx0c2NvcGVkOiAhY29uc3RydWN0aW5nR2xvYmFsLFxuXHRcdFx0XHRieU5hbWU6IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCksXG5cdFx0XHRcdGJ5Q29uc3RydWN0b3I6IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCksXG5cdFx0XHRcdHJ1bm5pbmc6IGZhbHNlLFxuXHRcdFx0XHRwZW5kaW5nOiAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpLFxuXHRcdFx0XHRkb2N1bWVudHM6IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KClcblx0XHRcdH0pO1xuXHRcdH1cblx0XHRkZWZpbmUobmFtZSwgY29uc3RydWN0b3IpIHtcblx0XHRcdGNvbnN0IHN0YXRlID0gc2VsZih0aGlzKTtcblx0XHRcdGlmICh0eXBlb2YgY29uc3RydWN0b3IgIT09IFwiZnVuY3Rpb25cIikgdGhyb3cgbmV3IFR5cGVFcnJvcihcImNvbnN0cnVjdG9yIG11c3QgYmUgY29uc3RydWN0aWJsZVwiKTtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdFJlZmxlY3QuY29uc3RydWN0KFN0cmluZywgW10sIGNvbnN0cnVjdG9yKTtcblx0XHRcdH0gY2F0Y2gge1xuXHRcdFx0XHR0aHJvdyBuZXcgVHlwZUVycm9yKFwiY29uc3RydWN0b3IgbXVzdCBiZSBjb25zdHJ1Y3RpYmxlXCIpO1xuXHRcdFx0fVxuXHRcdFx0bmFtZSA9IFN0cmluZyhuYW1lKTtcblx0XHRcdGFzc2VydEF0dHJpYnV0ZU5hbWUobmFtZSk7XG5cdFx0XHRpZiAoc3RhdGUuYnlOYW1lLmhhcyhuYW1lKSB8fCBzdGF0ZS5ieUNvbnN0cnVjdG9yLmhhcyhjb25zdHJ1Y3RvcikpIHRocm93IGRvbUVycm9yKFwiTmFtZSBvciBjb25zdHJ1Y3RvciBhbHJlYWR5IHJlZ2lzdGVyZWQuXCIsIFwiTm90U3VwcG9ydGVkRXJyb3JcIik7XG5cdFx0XHRpZiAoc3RhdGUucnVubmluZykgdGhyb3cgZG9tRXJyb3IoXCJOZXN0ZWQgZGVmaW5lKCkgaXMgbm90IHN1cHBvcnRlZC5cIiwgXCJOb3RTdXBwb3J0ZWRFcnJvclwiKTtcblx0XHRcdHN0YXRlLnJ1bm5pbmcgPSB0cnVlO1xuXHRcdFx0Y29uc3QgY2FsbGJhY2tzID0ge307XG5cdFx0XHR0cnkge1xuXHRcdFx0XHRjb25zdCBwcm90b3R5cGUgPSBjb25zdHJ1Y3Rvci5wcm90b3R5cGU7XG5cdFx0XHRcdGlmICghcHJvdG90eXBlIHx8IHR5cGVvZiBwcm90b3R5cGUgIT09IFwib2JqZWN0XCIgJiYgdHlwZW9mIHByb3RvdHlwZSAhPT0gXCJmdW5jdGlvblwiKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiY29uc3RydWN0b3IucHJvdG90eXBlIG11c3QgYmUgYW4gb2JqZWN0XCIpO1xuXHRcdFx0XHRmb3IgKGNvbnN0IG5hbWUgb2YgY2FsbGJhY2tOYW1lcykge1xuXHRcdFx0XHRcdGNvbnN0IGNhbGxiYWNrID0gcHJvdG90eXBlW25hbWVdO1xuXHRcdFx0XHRcdGlmIChjYWxsYmFjayAhPT0gdm9pZCAwICYmIHR5cGVvZiBjYWxsYmFjayAhPT0gXCJmdW5jdGlvblwiKSB0aHJvdyBuZXcgVHlwZUVycm9yKGAke25hbWV9IG11c3QgYmUgYSBmdW5jdGlvbmApO1xuXHRcdFx0XHRcdGlmIChjYWxsYmFjaykgY2FsbGJhY2tzW25hbWVdID0gY2FsbGJhY2s7XG5cdFx0XHRcdH1cblx0XHRcdH0gZmluYWxseSB7XG5cdFx0XHRcdHN0YXRlLnJ1bm5pbmcgPSBmYWxzZTtcblx0XHRcdH1cblx0XHRcdGNvbnN0IGRlZmluaXRpb24gPSB7XG5cdFx0XHRcdG5hbWUsXG5cdFx0XHRcdGNvbnN0cnVjdG9yLFxuXHRcdFx0XHRjYWxsYmFja3MsXG5cdFx0XHRcdHN0YWNrOiBbXVxuXHRcdFx0fTtcblx0XHRcdHN0YXRlLmJ5TmFtZS5zZXQobmFtZSwgZGVmaW5pdGlvbik7XG5cdFx0XHRzdGF0ZS5ieUNvbnN0cnVjdG9yLnNldChjb25zdHJ1Y3RvciwgZGVmaW5pdGlvbik7XG5cdFx0XHRmbHVzaCgpO1xuXHRcdFx0Zm9yIChjb25zdCBkb2Mgb2YgLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW2RvY3VtZW50LCAuLi5zdGF0ZS5kb2N1bWVudHNdKSkgZm9yIChjb25zdCBlbGVtZW50IG9mIGVsZW1lbnRzSW4oZG9jKSkge1xuXHRcdFx0XHRjb25zdCBzaGFkb3cgPSBzaGFkb3dPZihlbGVtZW50KTtcblx0XHRcdFx0aWYgKHNoYWRvdykgb2JzZXJ2ZVJvb3Qoc2hhZG93KTtcblx0XHRcdFx0Y29uc3QgYXR0cmlidXRlID0gZWxlbWVudC5nZXRBdHRyaWJ1dGVOb2RlTlMobnVsbCwgbmFtZSk7XG5cdFx0XHRcdGlmIChhdHRyaWJ1dGUgJiYgaXNIVE1MKGVsZW1lbnQpICYmIHJlZ2lzdHJ5T2YoZWxlbWVudCkgPT09IHRoaXMpIHVwZ3JhZGUoYXR0cmlidXRlLCBkZWZpbml0aW9uLCB0aGlzLCBhdHRyaWJ1dGUudmFsdWUpO1xuXHRcdFx0fVxuXHRcdFx0Y29uc3QgcGVuZGluZyA9IHN0YXRlLnBlbmRpbmcuZ2V0KG5hbWUpO1xuXHRcdFx0aWYgKHBlbmRpbmcpIHtcblx0XHRcdFx0c3RhdGUucGVuZGluZy5kZWxldGUobmFtZSk7XG5cdFx0XHRcdHBlbmRpbmcucmVzb2x2ZShjb25zdHJ1Y3Rvcik7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdGdldChuYW1lKSB7XG5cdFx0XHRyZXR1cm4gc2VsZih0aGlzKS5ieU5hbWUuZ2V0KFN0cmluZyhuYW1lKSk/LmNvbnN0cnVjdG9yO1xuXHRcdH1cblx0XHRnZXROYW1lKGNvbnN0cnVjdG9yKSB7XG5cdFx0XHRpZiAodHlwZW9mIGNvbnN0cnVjdG9yICE9PSBcImZ1bmN0aW9uXCIpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJjb25zdHJ1Y3RvciBtdXN0IGJlIGEgZnVuY3Rpb25cIik7XG5cdFx0XHRyZXR1cm4gc2VsZih0aGlzKS5ieUNvbnN0cnVjdG9yLmdldChjb25zdHJ1Y3Rvcik/Lm5hbWUgPz8gbnVsbDtcblx0XHR9XG5cdFx0d2hlbkRlZmluZWQobmFtZSkge1xuXHRcdFx0Y29uc3Qgc3RhdGUgPSBzZWxmKHRoaXMpO1xuXHRcdFx0bmFtZSA9IFN0cmluZyhuYW1lKTtcblx0XHRcdGlmICghaXNWYWxpZEN1c3RvbUF0dHJpYnV0ZU5hbWUobmFtZSkpIHJldHVybiBQcm9taXNlLnJlamVjdChkb21FcnJvcihgSW52YWxpZCBjdXN0b20gYXR0cmlidXRlIG5hbWU6ICR7bmFtZX1gLCBcIlN5bnRheEVycm9yXCIpKTtcblx0XHRcdGNvbnN0IGRlZmluaXRpb24gPSBzdGF0ZS5ieU5hbWUuZ2V0KG5hbWUpO1xuXHRcdFx0aWYgKGRlZmluaXRpb24pIHJldHVybiBQcm9taXNlLnJlc29sdmUoZGVmaW5pdGlvbi5jb25zdHJ1Y3Rvcik7XG5cdFx0XHRsZXQgcGVuZGluZyA9IHN0YXRlLnBlbmRpbmcuZ2V0KG5hbWUpO1xuXHRcdFx0aWYgKCFwZW5kaW5nKSB7XG5cdFx0XHRcdGxldCByZXNvbHZlO1xuXHRcdFx0XHRjb25zdCBwcm9taXNlID0gbmV3IFByb21pc2UoKHIpID0+IHtcblx0XHRcdFx0XHRyZXNvbHZlID0gcjtcblx0XHRcdFx0fSk7XG5cdFx0XHRcdHN0YXRlLnBlbmRpbmcuc2V0KG5hbWUsIHBlbmRpbmcgPSB7XG5cdFx0XHRcdFx0cHJvbWlzZSxcblx0XHRcdFx0XHRyZXNvbHZlXG5cdFx0XHRcdH0pO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIHBlbmRpbmcucHJvbWlzZTtcblx0XHR9XG5cdFx0dXBncmFkZShyb290KSB7XG5cdFx0XHRzZWxmKHRoaXMpO1xuXHRcdFx0aWYgKCEocm9vdCBpbnN0YW5jZW9mIE5vZGUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwicm9vdCBtdXN0IGJlIGEgY3VycmVudC1yZWFsbSBOb2RlXCIpO1xuXHRcdFx0Zmx1c2goKTtcblx0XHRcdGZvciAoY29uc3QgZWxlbWVudCBvZiBlbGVtZW50c0luKHJvb3QpKSB7XG5cdFx0XHRcdGlmIChyZWdpc3RyeU9mKGVsZW1lbnQpICE9PSB0aGlzKSBjb250aW51ZTtcblx0XHRcdFx0Zm9yIChjb25zdCBhdHRyaWJ1dGUgb2YgQXJyYXkuZnJvbShuYXRpdmVBdHRyaWJ1dGVzLmNhbGwoZWxlbWVudCkpKSB0cnlVcGdyYWRlKGF0dHJpYnV0ZSk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdGluaXRpYWxpemUocm9vdCkge1xuXHRcdFx0Y29uc3Qgc3RhdGUgPSBzZWxmKHRoaXMpO1xuXHRcdFx0aWYgKCEocm9vdCBpbnN0YW5jZW9mIE5vZGUpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwicm9vdCBtdXN0IGJlIGEgY3VycmVudC1yZWFsbSBOb2RlXCIpO1xuXHRcdFx0Zmx1c2goKTtcblx0XHRcdGNvbnN0IGlzRG9jdW1lbnQgPSByb290Lm5vZGVUeXBlID09PSA5O1xuXHRcdFx0aWYgKCFzdGF0ZS5zY29wZWQgJiYgKGlzRG9jdW1lbnQgfHwgcmVnaXN0cnlPZihub2RlRG9jdW1lbnQocm9vdCkpICE9PSB0aGlzKSkgdGhyb3cgZG9tRXJyb3IoXCJBIGdsb2JhbCByZWdpc3RyeSBjYW4gb25seSBpbml0aWFsaXplIGl0cyBvd24gZG9jdW1lbnQgbm9kZXMuXCIsIFwiTm90U3VwcG9ydGVkRXJyb3JcIik7XG5cdFx0XHRpZiAoKGlzRG9jdW1lbnQgfHwgaXNTaGFkb3cocm9vdCkpICYmICFyZWdpc3RyeU9mKHJvb3QpKSBzZXRSZWdpc3RyeShyb290LCB0aGlzKTtcblx0XHRcdGNvbnN0IGRvYyA9IG5vZGVEb2N1bWVudChyb290KTtcblx0XHRcdGlmIChzdGF0ZS5zY29wZWQpIHN0YXRlLmRvY3VtZW50cy5hZGQoZG9jKTtcblx0XHRcdG9ic2VydmVSb290KGRvYyk7XG5cdFx0XHRvYnNlcnZlUm9vdChyb290KTtcblx0XHRcdGZvciAoY29uc3QgZWxlbWVudCBvZiBsaWdodEVsZW1lbnRzSW4ocm9vdCkpIHtcblx0XHRcdFx0aWYgKCFyZWdpc3RyeU9mKGVsZW1lbnQpKSBzZXRSZWdpc3RyeShlbGVtZW50LCB0aGlzKTtcblx0XHRcdFx0aWYgKHJlZ2lzdHJ5T2YoZWxlbWVudCkgIT09IHRoaXMpIGNvbnRpbnVlO1xuXHRcdFx0XHRmb3IgKGNvbnN0IGF0dHJpYnV0ZSBvZiBBcnJheS5mcm9tKG5hdGl2ZUF0dHJpYnV0ZXMuY2FsbChlbGVtZW50KSkpIHRyeVVwZ3JhZGUoYXR0cmlidXRlKTtcblx0XHRcdH1cblx0XHR9XG5cdH1cblx0Zm9yIChjb25zdCBrZXkgb2YgW1xuXHRcdFwiZGVmaW5lXCIsXG5cdFx0XCJnZXRcIixcblx0XHRcImdldE5hbWVcIixcblx0XHRcIndoZW5EZWZpbmVkXCIsXG5cdFx0XCJ1cGdyYWRlXCIsXG5cdFx0XCJpbml0aWFsaXplXCJcblx0XSkgT2JqZWN0LmRlZmluZVByb3BlcnR5KFJlZ2lzdHJ5LnByb3RvdHlwZSwga2V5LCB7XG5cdFx0Li4uT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihSZWdpc3RyeS5wcm90b3R5cGUsIGtleSksXG5cdFx0ZW51bWVyYWJsZTogdHJ1ZVxuXHR9KTtcblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KFJlZ2lzdHJ5LnByb3RvdHlwZSwgU3ltYm9sLnRvU3RyaW5nVGFnLCB7XG5cdFx0dmFsdWU6IFwiQ3VzdG9tQXR0cmlidXRlUmVnaXN0cnlcIixcblx0XHRjb25maWd1cmFibGU6IHRydWVcblx0fSk7XG5cdGNvbnN0cnVjdGluZ0dsb2JhbCA9IHRydWU7XG5cdGdsb2JhbFJlZ2lzdHJ5ID0gbmV3IFJlZ2lzdHJ5KCk7XG5cdGNvbnN0cnVjdGluZ0dsb2JhbCA9IGZhbHNlO1xuXHRyZWdpc3RyaWVzLnNldChkb2N1bWVudCwgZ2xvYmFsUmVnaXN0cnkpO1xuXHRmdW5jdGlvbiBBdHRyaWJ1dGUoKSB7XG5cdFx0Y29uc3QgQyA9IG5ldy50YXJnZXQ7XG5cdFx0aWYgKCFDIHx8IEMgPT09IEF0dHJpYnV0ZSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIklsbGVnYWwgQXR0ciBjb25zdHJ1Y3RvclwiKTtcblx0XHRjb25zdCBkZWZpbml0aW9uID0gc2VsZihhY3RpdmUuZ2V0KEMpID8/IGdsb2JhbFJlZ2lzdHJ5KS5ieUNvbnN0cnVjdG9yLmdldChDKTtcblx0XHRpZiAoIWRlZmluaXRpb24pIHRocm93IG5ldyBUeXBlRXJyb3IoXCJDbGFzcyBpcyBub3QgYSBkZWZpbmVkIGN1c3RvbSBhdHRyaWJ1dGUuXCIpO1xuXHRcdGNvbnN0IHByb3RvdHlwZSA9IEMucHJvdG90eXBlID8/IE5hdGl2ZUF0dHIucHJvdG90eXBlO1xuXHRcdGNvbnN0IHN0YWNrID0gZGVmaW5pdGlvbi5zdGFjaztcblx0XHRpZiAoIXN0YWNrLmxlbmd0aCkge1xuXHRcdFx0Y29uc3QgYXR0cmlidXRlID0gbmF0aXZlQ3JlYXRlQXR0cmlidXRlLmNhbGwoZG9jdW1lbnQsIGRlZmluaXRpb24ubmFtZSk7XG5cdFx0XHRPYmplY3Quc2V0UHJvdG90eXBlT2YoYXR0cmlidXRlLCBwcm90b3R5cGUpO1xuXHRcdFx0ZW50cmllcy5zZXQoYXR0cmlidXRlLCB7XG5cdFx0XHRcdHN0YXRlOiBcImN1c3RvbVwiLFxuXHRcdFx0XHRkZWZpbml0aW9uLFxuXHRcdFx0XHRjb25uZWN0ZWQ6IGZhbHNlLFxuXHRcdFx0XHRkb2N1bWVudFxuXHRcdFx0fSk7XG5cdFx0XHRyZXR1cm4gYXR0cmlidXRlO1xuXHRcdH1cblx0XHRjb25zdCBhdHRyaWJ1dGUgPSBzdGFja1tzdGFjay5sZW5ndGggLSAxXTtcblx0XHRpZiAoYXR0cmlidXRlID09PSBBTFJFQURZIHx8IHR5cGVvZiBhdHRyaWJ1dGUgPT09IFwic3ltYm9sXCIpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJBdHRyIGFscmVhZHkgY29uc3RydWN0ZWRcIik7XG5cdFx0T2JqZWN0LnNldFByb3RvdHlwZU9mKGF0dHJpYnV0ZSwgcHJvdG90eXBlKTtcblx0XHRzdGFja1tzdGFjay5sZW5ndGggLSAxXSA9IEFMUkVBRFk7XG5cdFx0cmV0dXJuIGF0dHJpYnV0ZTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoQXR0cmlidXRlLCBcInByb3RvdHlwZVwiLCB7XG5cdFx0dmFsdWU6IE5hdGl2ZUF0dHIucHJvdG90eXBlLFxuXHRcdHdyaXRhYmxlOiBmYWxzZVxuXHR9KTtcblx0T2JqZWN0LnNldFByb3RvdHlwZU9mKEF0dHJpYnV0ZSwgT2JqZWN0LmdldFByb3RvdHlwZU9mKE5hdGl2ZUF0dHIpKTtcblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KE5hdGl2ZUF0dHIucHJvdG90eXBlLCBcImNvbnN0cnVjdG9yXCIsIHtcblx0XHR2YWx1ZTogQXR0cmlidXRlLFxuXHRcdHdyaXRhYmxlOiB0cnVlLFxuXHRcdGNvbmZpZ3VyYWJsZTogdHJ1ZVxuXHR9KTtcblx0Z2xvYmFscy5BdHRyID0gQXR0cmlidXRlO1xuXHRnbG9iYWxzLkN1c3RvbUF0dHJpYnV0ZVJlZ2lzdHJ5ID0gUmVnaXN0cnk7XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShnbG9iYWxUaGlzLCBcImN1c3RvbUF0dHJpYnV0ZXNcIiwge1xuXHRcdGdldDogKCkgPT4gZ2xvYmFsUmVnaXN0cnksXG5cdFx0ZW51bWVyYWJsZTogdHJ1ZSxcblx0XHRjb25maWd1cmFibGU6IHRydWVcblx0fSk7XG5cdGZvciAoY29uc3QgcHJvdG90eXBlIG9mIFtcblx0XHRFbGVtZW50LnByb3RvdHlwZSxcblx0XHRTaGFkb3dSb290LnByb3RvdHlwZSxcblx0XHREb2N1bWVudC5wcm90b3R5cGVcblx0XSkgT2JqZWN0LmRlZmluZVByb3BlcnR5KHByb3RvdHlwZSwgXCJjdXN0b21BdHRyaWJ1dGVSZWdpc3RyeVwiLCB7XG5cdFx0Z2V0KCkge1xuXHRcdFx0cmV0dXJuIHJlZ2lzdHJ5T2YodGhpcyk7XG5cdFx0fSxcblx0XHRlbnVtZXJhYmxlOiB0cnVlLFxuXHRcdGNvbmZpZ3VyYWJsZTogdHJ1ZVxuXHR9KTtcblx0ZnVuY3Rpb24gY3JlYXRlKGRvYywgYXR0cmlidXRlLCByZWdpc3RyeSkge1xuXHRcdGlmIChyZWdpc3RyeSA9PT0gdm9pZCAwKSByZWdpc3RyeSA9IHJlZ2lzdHJ5T2YoZG9jKTtcblx0XHRjb25zdCBkZWZpbml0aW9uID0gbG9va3VwKHJlZ2lzdHJ5LCBhdHRyaWJ1dGUubmFtZXNwYWNlVVJJLCBhdHRyaWJ1dGUubG9jYWxOYW1lKTtcblx0XHRpZiAocmVnaXN0cnkgJiYgZGVmaW5pdGlvbikgY29uc3RydWN0KGF0dHJpYnV0ZSwgZGVmaW5pdGlvbiwgcmVnaXN0cnkpO1xuXHRcdHJldHVybiBhdHRyaWJ1dGU7XG5cdH1cblx0ZG9jUHJvdG8uY3JlYXRlQXR0cmlidXRlID0gZnVuY3Rpb24obmFtZSwgb3B0aW9ucyA9IHt9KSB7XG5cdFx0Y29uc3QgcmVnaXN0cnkgPSByZWdpc3RyeU9wdGlvbihvcHRpb25zLCB0cnVlKTtcblx0XHRjaGVja1JlZ2lzdHJ5KHJlZ2lzdHJ5LCB0aGlzKTtcblx0XHRyZXR1cm4gY3JlYXRlKHRoaXMsIG5hdGl2ZUNyZWF0ZUF0dHJpYnV0ZS5jYWxsKHRoaXMsIG5hbWUpLCByZWdpc3RyeSk7XG5cdH07XG5cdGRvY1Byb3RvLmNyZWF0ZUF0dHJpYnV0ZU5TID0gZnVuY3Rpb24obmFtZXNwYWNlLCBuYW1lLCBvcHRpb25zID0ge30pIHtcblx0XHRjb25zdCByZWdpc3RyeSA9IHJlZ2lzdHJ5T3B0aW9uKG9wdGlvbnMsIHRydWUpO1xuXHRcdGNoZWNrUmVnaXN0cnkocmVnaXN0cnksIHRoaXMpO1xuXHRcdHJldHVybiBjcmVhdGUodGhpcywgbmF0aXZlQ3JlYXRlQXR0cmlidXRlTlMuY2FsbCh0aGlzLCBuYW1lc3BhY2UsIG5hbWUpLCByZWdpc3RyeSk7XG5cdH07XG5cdGRvY1Byb3RvLmNyZWF0ZUVsZW1lbnQgPSBmdW5jdGlvbihuYW1lLCBvcHRpb25zKSB7XG5cdFx0Y29uc3QgcmVnaXN0cnkgPSByZWdpc3RyeU9wdGlvbihvcHRpb25zLCB0cnVlKTtcblx0XHRjaGVja1JlZ2lzdHJ5KHJlZ2lzdHJ5LCB0aGlzKTtcblx0XHRjb25zdCBlbGVtZW50ID0gbmF0aXZlQ3JlYXRlRWxlbWVudC5jYWxsKHRoaXMsIG5hbWUsIG9wdGlvbnMpO1xuXHRcdHNldFJlZ2lzdHJ5KGVsZW1lbnQsIHJlZ2lzdHJ5ID09PSB2b2lkIDAgPyByZWdpc3RyeU9mKHRoaXMpIDogcmVnaXN0cnkpO1xuXHRcdHJldHVybiBlbGVtZW50O1xuXHR9O1xuXHRkb2NQcm90by5jcmVhdGVFbGVtZW50TlMgPSBmdW5jdGlvbihuYW1lc3BhY2UsIG5hbWUsIG9wdGlvbnMpIHtcblx0XHRjb25zdCByZWdpc3RyeSA9IHJlZ2lzdHJ5T3B0aW9uKG9wdGlvbnMsIHRydWUpO1xuXHRcdGNoZWNrUmVnaXN0cnkocmVnaXN0cnksIHRoaXMpO1xuXHRcdGNvbnN0IGVsZW1lbnQgPSBuYXRpdmVDcmVhdGVFbGVtZW50TlMuY2FsbCh0aGlzLCBuYW1lc3BhY2UsIG5hbWUsIG9wdGlvbnMpO1xuXHRcdHNldFJlZ2lzdHJ5KGVsZW1lbnQsIHJlZ2lzdHJ5ID09PSB2b2lkIDAgPyByZWdpc3RyeU9mKHRoaXMpIDogcmVnaXN0cnkpO1xuXHRcdHJldHVybiBlbGVtZW50O1xuXHR9O1xuXHRkb2NQcm90by5pbXBvcnROb2RlID0gZnVuY3Rpb24obm9kZSwgb3B0aW9ucyA9IGZhbHNlKSB7XG5cdFx0Y29uc3QgcmVnaXN0cnkgPSByZWdpc3RyeU9wdGlvbihvcHRpb25zLCBmYWxzZSk7XG5cdFx0Y2hlY2tSZWdpc3RyeShyZWdpc3RyeSwgdGhpcyk7XG5cdFx0Y29uc3QgZGVlcCA9IHR5cGVvZiBvcHRpb25zID09PSBcImJvb2xlYW5cIiA/IG9wdGlvbnMgOiBCb29sZWFuKG9wdGlvbnMuZGVlcCk7XG5cdFx0Y29uc3QgY29weSA9IG5hdGl2ZUltcG9ydE5vZGUuY2FsbCh0aGlzLCBub2RlLCBkZWVwKTtcblx0XHRjb25zdCBmYWxsYmFjayA9IHJlZ2lzdHJ5ID8/IHJlZ2lzdHJ5T2YodGhpcyk7XG5cdFx0Y29uc3QgZ2xvYmFsID0gZ2xvYmFsT2YocmVnaXN0cnlPZih0aGlzKSk7XG5cdFx0Y29uc3Qgc291cmNlcyA9IFsuLi5saWdodEVsZW1lbnRzSW4obm9kZSldO1xuXHRcdFsuLi5saWdodEVsZW1lbnRzSW4oY29weSldLmZvckVhY2goKGVsZW1lbnQsIGkpID0+IHtcblx0XHRcdGNvbnN0IGNob3NlbiA9IHNvdXJjZXNbaV0gJiYgcmVnaXN0cnlPZihzb3VyY2VzW2ldKSB8fCBmYWxsYmFjaztcblx0XHRcdHNldFJlZ2lzdHJ5KGVsZW1lbnQsIGNob3NlbiAmJiAhc2VsZihjaG9zZW4pLnNjb3BlZCA/IGdsb2JhbCA6IGNob3Nlbik7XG5cdFx0fSk7XG5cdFx0cmV0dXJuIGNvcHk7XG5cdH07XG5cdGVsUHJvdG8uYXR0YWNoU2hhZG93ID0gZnVuY3Rpb24oaW5pdCkge1xuXHRcdGNvbnN0IHJlZ2lzdHJ5ID0gcmVnaXN0cnlPcHRpb24oaW5pdCwgdHJ1ZSk7XG5cdFx0Y2hlY2tSZWdpc3RyeShyZWdpc3RyeSwgdGhpcy5vd25lckRvY3VtZW50KTtcblx0XHRjb25zdCBzaGFkb3cgPSBuYXRpdmVBdHRhY2hTaGFkb3cuY2FsbCh0aGlzLCBpbml0KTtcblx0XHRzZXRSZWdpc3RyeShzaGFkb3csIHJlZ2lzdHJ5ID09PSB2b2lkIDAgPyByZWdpc3RyeU9mKHRoaXMub3duZXJEb2N1bWVudCkgOiByZWdpc3RyeSk7XG5cdFx0aWYgKHNoYWRvdy5tb2RlID09PSBcImNsb3NlZFwiKSBlbmdpbmUuY2xvc2VkU2hhZG93cy5zZXQodGhpcywgc2hhZG93KTtcblx0XHRvYnNlcnZlUm9vdChzaGFkb3cpO1xuXHRcdHJldHVybiBzaGFkb3c7XG5cdH07XG5cdGZvciAoY29uc3QgcHJvdG90eXBlIG9mIFtcblx0XHRFbGVtZW50LnByb3RvdHlwZSxcblx0XHREb2N1bWVudC5wcm90b3R5cGUsXG5cdFx0RG9jdW1lbnRGcmFnbWVudC5wcm90b3R5cGVcblx0XSkge1xuXHRcdGNvbnN0IGR5bmFtaWMgPSBwcm90b3R5cGU7XG5cdFx0Y29uc3QgbmF0aXZlID0gZHluYW1pYy5tb3ZlQmVmb3JlO1xuXHRcdGlmICh0eXBlb2YgbmF0aXZlICE9PSBcImZ1bmN0aW9uXCIpIGNvbnRpbnVlO1xuXHRcdGR5bmFtaWMubW92ZUJlZm9yZSA9IGZ1bmN0aW9uKG5vZGUsIGNoaWxkKSB7XG5cdFx0XHRjb25zdCBjb25uZWN0ZWRCZWZvcmUgPSBub2RlLmlzQ29ubmVjdGVkO1xuXHRcdFx0Y29uc3Qgb2xkRG9jdW1lbnQgPSBub2RlRG9jdW1lbnQobm9kZSk7XG5cdFx0XHRjb25zdCByZXN1bHQgPSBuYXRpdmUuY2FsbCh0aGlzLCBub2RlLCBjaGlsZCk7XG5cdFx0XHRpZiAoY29ubmVjdGVkQmVmb3JlICYmIG5vZGUuaXNDb25uZWN0ZWQgJiYgb2xkRG9jdW1lbnQgPT09IG5vZGVEb2N1bWVudChub2RlKSkgZm9yIChjb25zdCBlbGVtZW50IG9mIGVsZW1lbnRzSW4obm9kZSkpIGZvciAoY29uc3QgYXR0cmlidXRlIG9mIEFycmF5LmZyb20obmF0aXZlQXR0cmlidXRlcy5jYWxsKGVsZW1lbnQpKSkge1xuXHRcdFx0XHRjb25zdCBlbnRyeSA9IGVudHJpZXMuZ2V0KGF0dHJpYnV0ZSk7XG5cdFx0XHRcdGlmIChlbnRyeT8uc3RhdGUgPT09IFwiY3VzdG9tXCIgJiYgZW50cnkuY29ubmVjdGVkKSBpbnZva2UoYXR0cmlidXRlLCBcImNvbm5lY3RlZE1vdmVDYWxsYmFja1wiKTtcblx0XHRcdH1cblx0XHRcdHJldHVybiByZXN1bHQ7XG5cdFx0fTtcblx0fVxuXHRmdW5jdGlvbiBjaGVja0F0dGFjaGFibGUoZWxlbWVudCwgYXR0cmlidXRlKSB7XG5cdFx0aWYgKGVudHJpZXMuZ2V0KGF0dHJpYnV0ZSk/LmRlZmluaXRpb24gJiYgIWlzSFRNTChlbGVtZW50KSkgdGhyb3cgZG9tRXJyb3IoXCJDdXN0b20gYXR0cmlidXRlcyBhcmUgc3VwcG9ydGVkIG9ubHkgb24gSFRNTCBlbGVtZW50cy5cIiwgXCJOb3RTdXBwb3J0ZWRFcnJvclwiKTtcblx0fVxuXHRmdW5jdGlvbiBhdHRhY2hlZChlbGVtZW50LCBhdHRyaWJ1dGUsIG9sZCkge1xuXHRcdGlmIChvbGQgPT09IGF0dHJpYnV0ZSB8fCB0cmFja2VkLmhhcyhlbGVtZW50KSB8fCBvYnNlcnZlZFJvb3RzLmhhcyhlbGVtZW50LmdldFJvb3ROb2RlKCkpKSByZXR1cm47XG5cdFx0cHJvY2Vzc1JlY29yZHMoW3tcblx0XHRcdHR5cGU6IFwiYXR0cmlidXRlc1wiLFxuXHRcdFx0dGFyZ2V0OiBlbGVtZW50LFxuXHRcdFx0YXR0cmlidXRlTmFtZTogYXR0cmlidXRlLmxvY2FsTmFtZSxcblx0XHRcdGF0dHJpYnV0ZU5hbWVzcGFjZTogYXR0cmlidXRlLm5hbWVzcGFjZVVSSSxcblx0XHRcdG9sZFZhbHVlOiBvbGQ/LnZhbHVlID8/IG51bGxcblx0XHR9XSk7XG5cdH1cblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KEVsZW1lbnQucHJvdG90eXBlLCBcImF0dHJpYnV0ZXNcIiwge1xuXHRcdC4uLmF0dHJpYnV0ZURlc2NyaXB0b3IsXG5cdFx0Z2V0KCkge1xuXHRcdFx0Y29uc3QgbWFwID0gbmF0aXZlQXR0cmlidXRlcy5jYWxsKHRoaXMpO1xuXHRcdFx0YXR0cmlidXRlTWFwcy5zZXQobWFwLCB0aGlzKTtcblx0XHRcdHJldHVybiBtYXA7XG5cdFx0fVxuXHR9KTtcblx0Zm9yIChjb25zdCBuYW1lIG9mIFtcInNldEF0dHJpYnV0ZU5vZGVcIiwgXCJzZXRBdHRyaWJ1dGVOb2RlTlNcIl0pIHtcblx0XHRjb25zdCBuYXRpdmUgPSBlbFByb3RvW25hbWVdO1xuXHRcdGVsUHJvdG9bbmFtZV0gPSBmdW5jdGlvbihhdHRyaWJ1dGUpIHtcblx0XHRcdGNoZWNrQXR0YWNoYWJsZSh0aGlzLCBhdHRyaWJ1dGUpO1xuXHRcdFx0Y29uc3Qgb2xkID0gbmF0aXZlLmNhbGwodGhpcywgYXR0cmlidXRlKTtcblx0XHRcdGF0dGFjaGVkKHRoaXMsIGF0dHJpYnV0ZSwgb2xkKTtcblx0XHRcdHJldHVybiBvbGQ7XG5cdFx0fTtcblx0fVxuXHRjb25zdCBtYXBQcm90byA9IE5hbWVkTm9kZU1hcC5wcm90b3R5cGU7XG5cdGZvciAoY29uc3QgbmFtZSBvZiBbXCJzZXROYW1lZEl0ZW1cIiwgXCJzZXROYW1lZEl0ZW1OU1wiXSkge1xuXHRcdGNvbnN0IG5hdGl2ZSA9IG1hcFByb3RvW25hbWVdO1xuXHRcdG1hcFByb3RvW25hbWVdID0gZnVuY3Rpb24oYXR0cmlidXRlKSB7XG5cdFx0XHRjb25zdCBlbGVtZW50ID0gYXR0cmlidXRlTWFwcy5nZXQodGhpcyk7XG5cdFx0XHRpZiAoZWxlbWVudCkgY2hlY2tBdHRhY2hhYmxlKGVsZW1lbnQsIGF0dHJpYnV0ZSk7XG5cdFx0XHRjb25zdCBvbGQgPSBuYXRpdmUuY2FsbCh0aGlzLCBhdHRyaWJ1dGUpO1xuXHRcdFx0aWYgKGVsZW1lbnQpIGF0dGFjaGVkKGVsZW1lbnQsIGF0dHJpYnV0ZSwgb2xkKTtcblx0XHRcdHJldHVybiBvbGQ7XG5cdFx0fTtcblx0fVxuXHRjb25zdCBydW50aW1lID0ge1xuXHRcdHJlZ2lzdHJ5OiBnbG9iYWxSZWdpc3RyeSxcblx0XHRSZWdpc3RyeSxcblx0XHRvYnNlcnZlUm9vdCxcblx0XHRmbHVzaFxuXHR9O1xuXHRwb2x5ZmlsbFN0YXRlLnJ1bnRpbWUgPSBydW50aW1lO1xuXHRvYnNlcnZlUm9vdChkb2N1bWVudCk7XG5cdGZvciAoY29uc3QgZWxlbWVudCBvZiBlbGVtZW50c0luKGRvY3VtZW50KSkge1xuXHRcdGNvbnN0IHNoYWRvdyA9IHNoYWRvd09mKGVsZW1lbnQpO1xuXHRcdGlmIChzaGFkb3cpIG9ic2VydmVSb290KHNoYWRvdyk7XG5cdH1cblx0cmV0dXJuIHJ1bnRpbWU7XG59XG52YXIgYnJpZGdlcyA9IHNoYXJlZChcImRvbS50c0BtaXhpbnMyLmJyaWRnZXNcIiwgKCkgPT4gKHtcblx0YnlSZWdpc3RyeTogLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCksXG5cdGZyb21BdHRyaWJ1dGU6IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpXG59KSk7XG5mdW5jdGlvbiBtaXhpblRvQ3VzdG9tQXR0cmlidXRlKGF0dHJpYnV0ZU5hbWUsIG1peGluLCBvcHRpb25zID0ge30pIHtcblx0YXNzZXJ0QXR0cmlidXRlTmFtZShhdHRyaWJ1dGVOYW1lKTtcblx0Y29uc3QgcmVnaXN0cnkgPSBvcHRpb25zLnJlZ2lzdHJ5ID8/IGdldEN1c3RvbUF0dHJpYnV0ZXMoKTtcblx0bGV0IGNhY2hlID0gYnJpZGdlcy5ieVJlZ2lzdHJ5LmdldChyZWdpc3RyeSk7XG5cdGlmICghY2FjaGUpIGJyaWRnZXMuYnlSZWdpc3RyeS5zZXQocmVnaXN0cnksIGNhY2hlID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKSk7XG5cdGNvbnN0IHByZXZpb3VzID0gY2FjaGUuZ2V0KGF0dHJpYnV0ZU5hbWUpO1xuXHRpZiAocHJldmlvdXMpIHtcblx0XHRpZiAocHJldmlvdXMubWl4aW4gIT09IG1peGluKSB0aHJvdyBuZXcgRXJyb3IoYEF0dHJpYnV0ZSBicmlkZ2UgY29uZmxpY3Q6ICR7YXR0cmlidXRlTmFtZX1gKTtcblx0XHRyZXR1cm4gcHJldmlvdXMuY29uc3RydWN0b3I7XG5cdH1cblx0aWYgKHJlZ2lzdHJ5LmdldChhdHRyaWJ1dGVOYW1lKSkgdGhyb3cgbmV3IEVycm9yKGBBdHRyaWJ1dGUgYWxyZWFkeSBkZWZpbmVkOiAke2F0dHJpYnV0ZU5hbWV9YCk7XG5cdGNvbnN0IEJhc2UgPSBnZXRDdXN0b21BdHRyaWJ1dGVCYXNlKCk7XG5cdGNvbnN0IG93bmVycyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xuXHRmdW5jdGlvbiBvd25lcihhdHRyaWJ1dGUpIHtcblx0XHRjb25zdCBwcmV2aW91c093bmVyID0gb3duZXJzLmdldChhdHRyaWJ1dGUpPy5kZXJlZigpO1xuXHRcdGNvbnN0IGN1cnJlbnQgPSBhdHRyaWJ1dGUub3duZXJFbGVtZW50O1xuXHRcdGlmIChjdXJyZW50KSB7XG5cdFx0XHRpZiAocHJldmlvdXNPd25lciAmJiBwcmV2aW91c093bmVyICE9PSBjdXJyZW50KSByZWxlYXNlKHByZXZpb3VzT3duZXIsIG1peGluLCBhdHRyaWJ1dGUpO1xuXHRcdFx0b3duZXJzLnNldChhdHRyaWJ1dGUsIG5ldyBXZWFrUmVmKGN1cnJlbnQpKTtcblx0XHRcdHJldHVybiBjdXJyZW50O1xuXHRcdH1cblx0XHRyZXR1cm4gcHJldmlvdXNPd25lcjtcblx0fVxuXHRjbGFzcyBNaXhpbkF0dHJpYnV0ZSBleHRlbmRzIEJhc2Uge1xuXHRcdGNvbm5lY3RlZENhbGxiYWNrKCkge1xuXHRcdFx0Y29uc3QgZWxlbWVudCA9IG93bmVyKHRoaXMpO1xuXHRcdFx0aWYgKGVsZW1lbnQgJiYgdGhpcy5vd25lckVsZW1lbnQgPT09IGVsZW1lbnQpIGFjcXVpcmUoZWxlbWVudCwgbWl4aW4sIHRoaXMpO1xuXHRcdH1cblx0XHRkaXNjb25uZWN0ZWRDYWxsYmFjaygpIHtcblx0XHRcdGNvbnN0IGVsZW1lbnQgPSBvd25lcih0aGlzKTtcblx0XHRcdGlmICghZWxlbWVudCkgcmV0dXJuO1xuXHRcdFx0aWYgKCF0aGlzLm93bmVyRWxlbWVudCkgcmVsZWFzZShlbGVtZW50LCBtaXhpbiwgdGhpcyk7XG5cdFx0XHRlbHNlIHtcblx0XHRcdFx0Y29uc3QgYmluZGluZyA9IGVuZ2luZS5iaW5kaW5ncy5nZXQoZWxlbWVudCk/LmdldChtaXhpbik7XG5cdFx0XHRcdGlmIChiaW5kaW5nKSByZWNvbmNpbGVCaW5kaW5nKGVsZW1lbnQsIG1peGluLCBiaW5kaW5nKTtcblx0XHRcdH1cblx0XHR9XG5cdFx0YXR0cmlidXRlQ2hhbmdlZENhbGxiYWNrKG9sZFZhbHVlLCBuZXdWYWx1ZSkge1xuXHRcdFx0Y29uc3QgZWxlbWVudCA9IG93bmVyKHRoaXMpO1xuXHRcdFx0aWYgKCFlbGVtZW50KSByZXR1cm47XG5cdFx0XHRpZiAobmV3VmFsdWUgIT09IG51bGwgJiYgdGhpcy5vd25lckVsZW1lbnQgPT09IGVsZW1lbnQpIGFjcXVpcmUoZWxlbWVudCwgbWl4aW4sIHRoaXMpO1xuXHRcdFx0Y2FsbE1peGluKGVsZW1lbnQsIG1peGluLCBcImF0dHJpYnV0ZUNoYW5nZWRDYWxsYmFja1wiLCB0aGlzLCBvbGRWYWx1ZSwgbmV3VmFsdWUpO1xuXHRcdFx0aWYgKG5ld1ZhbHVlID09PSBudWxsKSByZWxlYXNlKGVsZW1lbnQsIG1peGluLCB0aGlzKTtcblx0XHR9XG5cdFx0YWRvcHRlZENhbGxiYWNrKF9vbGREb2N1bWVudCwgX25ld0RvY3VtZW50KSB7XG5cdFx0XHRjb25zdCBlbGVtZW50ID0gb3duZXIodGhpcyk7XG5cdFx0XHRjb25zdCBiaW5kaW5nID0gZWxlbWVudCAmJiBlbmdpbmUuYmluZGluZ3MuZ2V0KGVsZW1lbnQpPy5nZXQobWl4aW4pO1xuXHRcdFx0aWYgKGVsZW1lbnQgJiYgYmluZGluZykgcmVjb25jaWxlQmluZGluZyhlbGVtZW50LCBtaXhpbiwgYmluZGluZyk7XG5cdFx0fVxuXHRcdGNvbm5lY3RlZE1vdmVDYWxsYmFjaygpIHtcblx0XHRcdGNvbnN0IGVsZW1lbnQgPSBvd25lcih0aGlzKTtcblx0XHRcdGlmIChlbGVtZW50KSBjYWxsTWl4aW4oZWxlbWVudCwgbWl4aW4sIFwiY29ubmVjdGVkTW92ZUNhbGxiYWNrXCIsIHRoaXMpO1xuXHRcdH1cblx0fVxuXHRyZWdpc3RyeS5kZWZpbmUoYXR0cmlidXRlTmFtZSwgTWl4aW5BdHRyaWJ1dGUpO1xuXHRjYWNoZS5zZXQoYXR0cmlidXRlTmFtZSwge1xuXHRcdG1peGluLFxuXHRcdGNvbnN0cnVjdG9yOiBNaXhpbkF0dHJpYnV0ZVxuXHR9KTtcblx0cmV0dXJuIE1peGluQXR0cmlidXRlO1xufVxuZnVuY3Rpb24gcmVnaXN0ZXJDcm9zc01peGluKG5hbWUsIG1peGluLCBvcHRpb25zID0ge30pIHtcblx0Y29uc3QgYXR0cmlidXRlTmFtZSA9IG9wdGlvbnMuYXR0cmlidXRlTmFtZSA/PyBuYW1lO1xuXHRhc3NlcnRBdHRyaWJ1dGVOYW1lKGF0dHJpYnV0ZU5hbWUpO1xuXHRjb25zdCByZWdpc3RyeSA9IG9wdGlvbnMucmVnaXN0cnkgPz8gZ2V0Q3VzdG9tQXR0cmlidXRlcygpO1xuXHRjb25zdCBjYWNoZWQgPSBicmlkZ2VzLmJ5UmVnaXN0cnkuZ2V0KHJlZ2lzdHJ5KT8uZ2V0KGF0dHJpYnV0ZU5hbWUpO1xuXHRpZiAocmVnaXN0cnkuZ2V0KGF0dHJpYnV0ZU5hbWUpICYmICghY2FjaGVkIHx8IGNhY2hlZC5taXhpbiAhPT0gbWl4aW4pKSB0aHJvdyBuZXcgRXJyb3IoYEF0dHJpYnV0ZSBhbHJlYWR5IGRlZmluZWQ6ICR7YXR0cmlidXRlTmFtZX1gKTtcblx0cmVnaXN0ZXJNaXhpbihuYW1lLCBtaXhpbik7XG5cdHJldHVybiB7XG5cdFx0bWl4aW4sXG5cdFx0YXR0cmlidXRlOiBtaXhpblRvQ3VzdG9tQXR0cmlidXRlKGF0dHJpYnV0ZU5hbWUsIG1peGluLCB7IHJlZ2lzdHJ5IH0pXG5cdH07XG59XG5mdW5jdGlvbiBjdXN0b21BdHRyaWJ1dGVUb01peGluKG5hbWUsIGNvbnN0cnVjdG9yLCBvcHRpb25zID0ge30pIHtcblx0Y29uc3QgYXR0cmlidXRlTmFtZSA9IG9wdGlvbnMuYXR0cmlidXRlTmFtZSA/PyBuYW1lO1xuXHRhc3NlcnRBdHRyaWJ1dGVOYW1lKGF0dHJpYnV0ZU5hbWUpO1xuXHRjb25zdCByZWdpc3RyeSA9IG9wdGlvbnMucmVnaXN0cnkgPz8gZ2V0Q3VzdG9tQXR0cmlidXRlcygpO1xuXHRsZXQgY2FjaGUgPSBicmlkZ2VzLmZyb21BdHRyaWJ1dGUuZ2V0KHJlZ2lzdHJ5KTtcblx0aWYgKCFjYWNoZSkgYnJpZGdlcy5mcm9tQXR0cmlidXRlLnNldChyZWdpc3RyeSwgY2FjaGUgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpKTtcblx0Y29uc3QgY2FjaGVkID0gY2FjaGUuZ2V0KGF0dHJpYnV0ZU5hbWUpO1xuXHRpZiAoY2FjaGVkKSB7XG5cdFx0aWYgKGNhY2hlZC5jb25zdHJ1Y3RvciAhPT0gY29uc3RydWN0b3IpIHRocm93IG5ldyBFcnJvcihgQXR0cmlidXRlIGFkYXB0ZXIgY29uZmxpY3Q6ICR7YXR0cmlidXRlTmFtZX1gKTtcblx0XHRpZiAobWl4aW5OYW1lc3BhY2UuZ2V0KGNhY2hlZD8ubWl4aW4pICE9PSBuYW1lKSB0aHJvdyBuZXcgRXJyb3IoXCJBZGFwdGVyIGFscmVhZHkgaGFzIGFub3RoZXIgbWl4aW4gbmFtZS5cIik7XG5cdFx0cmV0dXJuIGNhY2hlZD8ubWl4aW47XG5cdH1cblx0Y29uc3QgZXhpc3RpbmcgPSByZWdpc3RyeS5nZXQoYXR0cmlidXRlTmFtZSk7XG5cdGlmIChleGlzdGluZyAmJiBleGlzdGluZyAhPT0gY29uc3RydWN0b3IpIHRocm93IG5ldyBFcnJvcihgQXR0cmlidXRlIGFscmVhZHkgZGVmaW5lZDogJHthdHRyaWJ1dGVOYW1lfWApO1xuXHRjb25zdCBtaXhpbiA9IHsgY29ubmVjdChyZWYpIHtcblx0XHRjb25zdCBlbGVtZW50ID0gcmVmLmRlcmVmKCk7XG5cdFx0aWYgKCFlbGVtZW50IHx8ICFpc0hUTUwoZWxlbWVudCkpIHJldHVybjtcblx0XHRpZiAoZWxlbWVudC5jdXN0b21BdHRyaWJ1dGVSZWdpc3RyeSAhPT0gcmVnaXN0cnkpIHRocm93IG5ldyBFcnJvcihgVGhlIGVsZW1lbnQncyByZWdpc3RyeSBkb2VzIG5vdCBvd24gJHthdHRyaWJ1dGVOYW1lfTsgaW5pdGlhbGl6ZSBpdHMgc2NvcGUgZmlyc3QuYCk7XG5cdFx0cmVnaXN0cnkudXBncmFkZShlbGVtZW50KTtcblx0XHRpZiAoZWxlbWVudC5oYXNBdHRyaWJ1dGVOUyhudWxsLCBhdHRyaWJ1dGVOYW1lKSkgcmV0dXJuO1xuXHRcdGNvbnN0IGF0dHJpYnV0ZSA9IGNyZWF0ZUN1c3RvbUF0dHJpYnV0ZShhdHRyaWJ1dGVOYW1lLCB7XG5cdFx0XHRkb2N1bWVudDogZWxlbWVudC5vd25lckRvY3VtZW50LFxuXHRcdFx0cmVnaXN0cnlcblx0XHR9KTtcblx0XHRhdHRyaWJ1dGUudmFsdWUgPSB0eXBlb2Ygb3B0aW9ucy52YWx1ZSA9PT0gXCJmdW5jdGlvblwiID8gb3B0aW9ucy52YWx1ZShlbGVtZW50KSA6IG9wdGlvbnMudmFsdWUgPz8gXCJcIjtcblx0XHRlbGVtZW50LnNldEF0dHJpYnV0ZU5vZGUoYXR0cmlidXRlKTtcblx0XHRyZXR1cm4gKCkgPT4ge1xuXHRcdFx0aWYgKGVsZW1lbnQuZ2V0QXR0cmlidXRlTm9kZU5TKG51bGwsIGF0dHJpYnV0ZU5hbWUpID09PSBhdHRyaWJ1dGUpIGVsZW1lbnQucmVtb3ZlQXR0cmlidXRlTm9kZShhdHRyaWJ1dGUpO1xuXHRcdH07XG5cdH0gfTtcblx0Y29uc3QgbmFtZWQgPSBtaXhpblJlZ2lzdHJ5LmdldChuYW1lLnRyaW0oKSk7XG5cdGlmIChuYW1lZCAmJiBuYW1lZCAhPT0gbWl4aW4pIHRocm93IG5ldyBFcnJvcihgTWl4aW4gbmFtZSBhbHJlYWR5IHJlZ2lzdGVyZWQ6ICR7bmFtZX1gKTtcblx0aWYgKCFuYW1lLnRyaW0oKSB8fCAvXFxzLy50ZXN0KG5hbWUudHJpbSgpKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkludmFsaWQgbWl4aW4gbmFtZS5cIik7XG5cdGlmICghZXhpc3RpbmcpIHJlZ2lzdHJ5LmRlZmluZShhdHRyaWJ1dGVOYW1lLCBjb25zdHJ1Y3Rvcik7XG5cdHJlZ2lzdGVyTWl4aW4obmFtZSwgbWl4aW4pO1xuXHRjYWNoZS5zZXQoYXR0cmlidXRlTmFtZSwge1xuXHRcdGNvbnN0cnVjdG9yLFxuXHRcdG1peGluXG5cdH0pO1xuXHRyZXR1cm4gbWl4aW47XG59XG5mdW5jdGlvbiBtZXJnZU1peGlucyhuYW1lLCAuLi5pbnB1dCkge1xuXHRjb25zdCBwYXJ0cyA9IFsuLi5uZXcgU2V0KGlucHV0KV07XG5cdGZvciAoY29uc3QgcGFydCBvZiBwYXJ0cykgaWYgKCFwYXJ0IHx8IHR5cGVvZiBwYXJ0ICE9PSBcIm9iamVjdFwiICYmIHR5cGVvZiBwYXJ0ICE9PSBcImZ1bmN0aW9uXCIpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJtZXJnZU1peGlucyBleHBlY3RzIG1peGluIG9iamVjdHMuXCIpO1xuXHRjb25zdCBsZWFzZXMgPSAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKTtcblx0Y29uc3QgbWVyZ2VkID0ge1xuXHRcdGNvbm5lY3QocmVmKSB7XG5cdFx0XHRjb25zdCBlbGVtZW50ID0gcmVmLmRlcmVmKCk7XG5cdFx0XHRpZiAoIWVsZW1lbnQpIHJldHVybjtcblx0XHRcdGNvbnN0IGxlYXNlID0ge307XG5cdFx0XHRsZWFzZXMuc2V0KGVsZW1lbnQsIGxlYXNlKTtcblx0XHRcdGZvciAoY29uc3QgcGFydCBvZiBwYXJ0cykgYWNxdWlyZShlbGVtZW50LCBwYXJ0LCBsZWFzZSk7XG5cdFx0XHRyZXR1cm4gKCkgPT4ge1xuXHRcdFx0XHRmb3IgKGxldCBpID0gcGFydHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHJlbGVhc2UoZWxlbWVudCwgcGFydHNbaV0sIGxlYXNlKTtcblx0XHRcdFx0aWYgKGxlYXNlcy5nZXQoZWxlbWVudCkgPT09IGxlYXNlKSBsZWFzZXMuZGVsZXRlKGVsZW1lbnQpO1xuXHRcdFx0fTtcblx0XHR9LFxuXHRcdGF0dHJpYnV0ZUNoYW5nZWRDYWxsYmFjayhyZWYsIF9zZWxmLCByZWxhdGVkLCBvbGRWYWx1ZSwgbmV3VmFsdWUpIHtcblx0XHRcdGNvbnN0IGVsZW1lbnQgPSByZWYuZGVyZWYoKTtcblx0XHRcdGlmICghZWxlbWVudCkgcmV0dXJuO1xuXHRcdFx0Zm9yIChjb25zdCBwYXJ0IG9mIHBhcnRzKSBjYWxsTWl4aW4oZWxlbWVudCwgcGFydCwgXCJhdHRyaWJ1dGVDaGFuZ2VkQ2FsbGJhY2tcIiwgcmVsYXRlZC5hdHRyaWJ1dGUsIG9sZFZhbHVlLCBuZXdWYWx1ZSk7XG5cdFx0fSxcblx0XHRjb25uZWN0ZWRNb3ZlQ2FsbGJhY2socmVmLCBfc2VsZiwgcmVsYXRlZCkge1xuXHRcdFx0Y29uc3QgZWxlbWVudCA9IHJlZi5kZXJlZigpO1xuXHRcdFx0aWYgKCFlbGVtZW50KSByZXR1cm47XG5cdFx0XHRmb3IgKGNvbnN0IHBhcnQgb2YgcGFydHMpIGNhbGxNaXhpbihlbGVtZW50LCBwYXJ0LCBcImNvbm5lY3RlZE1vdmVDYWxsYmFja1wiLCByZWxhdGVkLmF0dHJpYnV0ZSk7XG5cdFx0fVxuXHR9O1xuXHRpZiAobmFtZSkgcmVnaXN0ZXJNaXhpbihuYW1lLCBtZXJnZWQpO1xuXHRyZXR1cm4gbWVyZ2VkO1xufVxuZnVuY3Rpb24gZmx1c2hNaXhpbnMoKSB7XG5cdGlmICghaGFzRE9NKCkpIHJldHVybjtcblx0cG9seWZpbGxTdGF0ZS5ydW50aW1lPy5mbHVzaCgpO1xuXHRmb3IgKGNvbnN0IHsgb2JzZXJ2ZXIgfSBvZiBlbmdpbmUud2F0Y2hlcy52YWx1ZXMoKSkgaGFuZGxlUm9vdFJlY29yZHMob2JzZXJ2ZXIudGFrZVJlY29yZHMoKSk7XG5cdGRyYWluUGVuZGluZygpO1xuXHRmb3IgKGNvbnN0IHJvb3Qgb2Ygcm9vdHMpIGZvciAoY29uc3QgZWxlbWVudCBvZiBlbGVtZW50c0luKHJvb3QpKSB1cGRhdGVBbGxNaXhpbnMoZWxlbWVudCk7XG5cdHBvbHlmaWxsU3RhdGUucnVudGltZT8uZmx1c2goKTtcblx0ZHJhaW5QZW5kaW5nKCk7XG59XG5hc3luYyBmdW5jdGlvbiBzZXR0bGVNaXhpbnMoKSB7XG5cdGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG5cdFx0YXdhaXQgUHJvbWlzZS5yZXNvbHZlKCk7XG5cdFx0Zmx1c2hNaXhpbnMoKTtcblx0fVxufVxuaWYgKGhhc0RPTSgpKSB7XG5cdGFwcGx5KCk7XG5cdGFkZFJvb3QoZG9jdW1lbnQpO1xufVxuXG4vLyBzcmMvbWl4aW4vSGFuZGxlci50c1xudmFyIGhhbmRsZUhpZGRlbiA9IChlbGVtZW50LCBfLCB2aXNpYmxlKSA9PiB7XG5cdGNvbnN0ICRyZWYgPSB2aXNpYmxlO1xuXHRpZiAoaGFzVmFsdWUodmlzaWJsZSkpIHZpc2libGUgPSB2aXNpYmxlLnZhbHVlO1xuXHRjb25zdCBpc1Zpc2libGUgPSAodmlzaWJsZSA9IG5vcm1hbGl6ZVByaW1pdGl2ZSh2aXNpYmxlKSkgIT0gbnVsbCAmJiB2aXNpYmxlICE9PSBmYWxzZTtcblx0JGF2b2lkVHJpZ2dlcigkcmVmLCAoKSA9PiB7XG5cdFx0aWYgKGVsZW1lbnQgaW5zdGFuY2VvZiBIVE1MSW5wdXRFbGVtZW50KSBlbGVtZW50LmhpZGRlbiA9ICFpc1Zpc2libGU7XG5cdFx0ZWxzZSBpZiAoaXNWaXNpYmxlKSBlbGVtZW50Py5yZW1vdmVBdHRyaWJ1dGU/LihcImRhdGEtaGlkZGVuXCIpO1xuXHRcdGVsc2UgZWxlbWVudD8uc2V0QXR0cmlidXRlPy4oXCJkYXRhLWhpZGRlblwiLCBcIlwiKTtcblx0fSk7XG5cdHJldHVybiBlbGVtZW50O1xufTtcbnZhciBoYW5kbGVQcm9wZXJ0eSA9IChlbCwgcHJvcCwgdmFsKSA9PiB7XG5cdGlmICghKHByb3AgPSB0eXBlb2YgcHJvcCA9PSBcInN0cmluZ1wiID8ga2ViYWJUb0NhbWVsKHByb3ApIDogcHJvcCkgfHwgIWVsIHx8IFtcblx0XHRcInN0eWxlXCIsXG5cdFx0XCJkYXRhc2V0XCIsXG5cdFx0XCJhdHRyaWJ1dGVTdHlsZU1hcFwiLFxuXHRcdFwic3R5bGVNYXBcIixcblx0XHRcImNvbXB1dGVkU3R5bGVNYXBcIlxuXHRdLmluZGV4T2YocHJvcCB8fCBcIlwiKSAhPSAtMSkgcmV0dXJuIGVsO1xuXHRjb25zdCAkcmVmID0gdmFsO1xuXHRpZiAoaGFzVmFsdWUodmFsKSkgdmFsID0gdmFsLnZhbHVlO1xuXHRpZiAoZWw/Lltwcm9wXSA9PT0gdmFsKSByZXR1cm4gZWw7XG5cdGlmIChlbD8uW3Byb3BdICE9PSB2YWwpICRhdm9pZFRyaWdnZXIoJHJlZiwgKCkgPT4ge1xuXHRcdGlmICh2YWwgIT0gbnVsbCkgZWxbcHJvcF0gPSB2YWw7XG5cdFx0ZWxzZSBkZWxldGUgZWxbcHJvcF07XG5cdH0pO1xuXHRyZXR1cm4gZWw7XG59O1xudmFyIGhhbmRsZURhdGFzZXQgPSAoZWwsIHByb3AsIHZhbCkgPT4ge1xuXHRjb25zdCBkYXRhc2V0UmVmID0gZWw/LmRhdGFzZXQ7XG5cdGlmICghcHJvcCB8fCAhZWwgfHwgIWRhdGFzZXRSZWYpIHJldHVybiBlbDtcblx0Y29uc3QgJHJlZiA9IHZhbDtcblx0aWYgKGhhc1ZhbHVlKHZhbCkpIHZhbCA9IHZhbD8udmFsdWU7XG5cdHByb3AgPSBrZWJhYlRvQ2FtZWwocHJvcCk7XG5cdGlmIChkYXRhc2V0UmVmPy5bcHJvcF0gPT09ICh2YWwgPSBub3JtYWxpemVQcmltaXRpdmUodmFsKSkpIHJldHVybiBlbDtcblx0aWYgKHZhbCA9PSBudWxsIHx8IHZhbCA9PT0gZmFsc2UpIGRlbGV0ZSBkYXRhc2V0UmVmW3Byb3BdO1xuXHRlbHNlICRhdm9pZFRyaWdnZXIoJHJlZiwgKCkgPT4ge1xuXHRcdGlmICh0eXBlb2YgdmFsICE9IFwib2JqZWN0XCIgJiYgdHlwZW9mIHZhbCAhPSBcImZ1bmN0aW9uXCIpIGRhdGFzZXRSZWZbcHJvcF0gPSBTdHJpbmcodmFsKTtcblx0XHRlbHNlIGRlbGV0ZSBkYXRhc2V0UmVmW3Byb3BdO1xuXHR9KTtcblx0cmV0dXJuIGVsO1xufTtcbnZhciBkZWxldGVTdHlsZVByb3BlcnR5ID0gKGVsLCBuYW1lKSA9PiBlbC5zdHlsZS5yZW1vdmVQcm9wZXJ0eShjYW1lbFRvS2ViYWIobmFtZSkpO1xudmFyIGhhbmRsZVN0eWxlQ2hhbmdlID0gKGVsLCBwcm9wLCB2YWwpID0+IHtcblx0Y29uc3Qgc3R5bGVSZWYgPSBlbD8uc3R5bGU7XG5cdGlmICghcHJvcCB8fCB0eXBlb2YgcHJvcCAhPSBcInN0cmluZ1wiIHx8ICFlbCB8fCAhc3R5bGVSZWYpIHJldHVybiBlbDtcblx0JGF2b2lkVHJpZ2dlcih2YWwsICgpID0+IHtcblx0XHRpZiAoaXNWYWwodmFsKSB8fCBoYXNWYWx1ZSh2YWwpIHx8IGlzVmFsdWVVbml0KHZhbCkpIHNldFN0eWxlUHJvcGVydHkoZWwsIHByb3AsIHZhbCk7XG5cdFx0ZWxzZSBpZiAodmFsID09IG51bGwpIGRlbGV0ZVN0eWxlUHJvcGVydHkoZWwsIHByb3ApO1xuXHR9KTtcblx0cmV0dXJuIGVsO1xufTtcbnZhciBoYW5kbGVBdHRyaWJ1dGUgPSAoZWwsIHByb3AsIHZhbCkgPT4ge1xuXHRpZiAoIXByb3AgfHwgIWVsKSByZXR1cm4gZWw7XG5cdGNvbnN0ICRyZWYgPSB2YWw7XG5cdGlmIChoYXNWYWx1ZSh2YWwpKSB2YWwgPSB2YWwudmFsdWU7XG5cdHByb3AgPSBjYW1lbFRvS2ViYWIocHJvcCk7XG5cdGlmIChlbD8uZ2V0QXR0cmlidXRlPy4ocHJvcCkgPT09ICh2YWwgPSBub3JtYWxpemVQcmltaXRpdmUodmFsKSkpIHJldHVybiBlbDtcblx0JGF2b2lkVHJpZ2dlcigkcmVmLCAoKSA9PiB7XG5cdFx0aWYgKHR5cGVvZiB2YWwgIT0gXCJvYmplY3RcIiAmJiB0eXBlb2YgdmFsICE9IFwiZnVuY3Rpb25cIiAmJiB2YWwgIT0gbnVsbCAmJiAodHlwZW9mIHZhbCA9PSBcImJvb2xlYW5cIiA/IHZhbCA9PSB0cnVlIDogdHJ1ZSkpIGVsPy5zZXRBdHRyaWJ1dGU/Lihwcm9wLCBTdHJpbmcodmFsKSk7XG5cdFx0ZWxzZSBlbD8ucmVtb3ZlQXR0cmlidXRlPy4ocHJvcCk7XG5cdH0pO1xuXHRyZXR1cm4gZWw7XG59O1xuXG4vLyBzcmMvbWl4aW4vanVuY3Rpb24vdHlwZXMudHNcbmZ1bmN0aW9uIGp1bmN0aW9uVG9Cb3goYSwgYikge1xuXHRjb25zdCBsZWZ0ID0gTWF0aC5taW4oYS54LCBiLngpO1xuXHRjb25zdCB0b3AgPSBNYXRoLm1pbihhLnksIGIueSk7XG5cdGNvbnN0IHJpZ2h0ID0gTWF0aC5tYXgoYS54LCBiLngpO1xuXHRjb25zdCBib3R0b20gPSBNYXRoLm1heChhLnksIGIueSk7XG5cdHJldHVybiB7XG5cdFx0bGVmdCxcblx0XHR0b3AsXG5cdFx0cmlnaHQsXG5cdFx0Ym90dG9tLFxuXHRcdHdpZHRoOiByaWdodCAtIGxlZnQsXG5cdFx0aGVpZ2h0OiBib3R0b20gLSB0b3Bcblx0fTtcbn1cbnZhciBKVU5DVElPTl9TRUxFQ1RfRVZFTlRTID0ge1xuXHRzdGFydDogXCJqdW5jdGlvbi1zZWxlY3Q6c3RhcnRcIixcblx0bW92ZTogXCJqdW5jdGlvbi1zZWxlY3Q6bW92ZVwiLFxuXHRlbmQ6IFwianVuY3Rpb24tc2VsZWN0OmVuZFwiLFxuXHRjYW5jZWw6IFwianVuY3Rpb24tc2VsZWN0OmNhbmNlbFwiXG59O1xudmFyIEpVTkNUSU9OX0RSQUdfRVZFTlRTID0ge1xuXHRzdGFydDogXCJqdW5jdGlvbi1kcmFnOnN0YXJ0XCIsXG5cdG1vdmU6IFwianVuY3Rpb24tZHJhZzptb3ZlXCIsXG5cdGVuZDogXCJqdW5jdGlvbi1kcmFnOmVuZFwiXG59O1xudmFyIEpVTkNUSU9OX1JFU0laRV9FVkVOVFMgPSB7XG5cdHN0YXJ0OiBcImp1bmN0aW9uLXJlc2l6ZTpzdGFydFwiLFxuXHRtb3ZlOiBcImp1bmN0aW9uLXJlc2l6ZTptb3ZlXCIsXG5cdGVuZDogXCJqdW5jdGlvbi1yZXNpemU6ZW5kXCJcbn07XG5cbi8vIHNyYy9taXhpbi9qdW5jdGlvbi9KdW5jdGlvbk1peGlucy50c1xudmFyIG1peGluRGlzcG9zZXJzU3ltYm9sID0gU3ltYm9sLmZvcihcImRvbS50c0BtaXhpbkRpc3Bvc2Vyc1wiKTtcbnZhciBtaXhpbkRpc3Bvc2VycyA9IGdsb2JhbFRoaXNbbWl4aW5EaXNwb3NlcnNTeW1ib2xdID8/PSAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKTtcbnZhciBwdXNoRGlzcG9zYWJsZSA9IChob3N0LCBtaXhpbk5hbWUsIGZuKSA9PiB7XG5cdGNvbnN0IG1hcCA9IG1peGluRGlzcG9zZXJzLmdldChob3N0KSA/PyAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRjb25zdCBsaXN0ID0gbWFwLmdldChtaXhpbk5hbWUpID8/IFtdO1xuXHRsaXN0LnB1c2goZm4pO1xuXHRtYXAuc2V0KG1peGluTmFtZSwgbGlzdCk7XG5cdG1peGluRGlzcG9zZXJzLnNldChob3N0LCBtYXApO1xufTtcbnZhciBydW5EaXNwb3NlcnMgPSAoaG9zdCwgbWl4aW5OYW1lKSA9PiB7XG5cdGNvbnN0IG1hcCA9IG1peGluRGlzcG9zZXJzLmdldChob3N0KTtcblx0Y29uc3QgbGlzdCA9IG1hcD8uZ2V0KG1peGluTmFtZSk7XG5cdGlmICghbGlzdCkgcmV0dXJuO1xuXHRmb3IgKGNvbnN0IGZuIG9mIGxpc3QpIHRyeSB7XG5cdFx0Zm4oKTtcblx0fSBjYXRjaCB7fVxuXHRtYXAuZGVsZXRlKG1peGluTmFtZSk7XG5cdGlmIChtYXAuc2l6ZSA9PT0gMCkgbWl4aW5EaXNwb3NlcnMuZGVsZXRlKGhvc3QpO1xufTtcbnZhciBwYXJzZVB4VmFyID0gKGhvc3QsIG5hbWUpID0+IHtcblx0Y29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5nZXRDb21wdXRlZFN0eWxlPy4oaG9zdCk/LmdldFByb3BlcnR5VmFsdWU/LihuYW1lKT8udHJpbT8uKCkgPz8gXCJcIjtcblx0Y29uc3QgbiA9IHBhcnNlRmxvYXQocmF3KTtcblx0cmV0dXJuIE51bWJlci5pc0Zpbml0ZShuKSA/IG4gOiAwO1xufTtcbnZhciBxdWVyeUhhbmRsZSA9IChob3N0LCBhdHRyLCBmYWxsYmFjaykgPT4ge1xuXHRjb25zdCBzZWwgPSBob3N0LmdldEF0dHJpYnV0ZShhdHRyKT8udHJpbSgpO1xuXHRpZiAoIXNlbCkgcmV0dXJuIGZhbGxiYWNrO1xuXHRjb25zdCBmb3VuZCA9IGhvc3QucXVlcnlTZWxlY3RvcihzZWwpO1xuXHRyZXR1cm4gZm91bmQgaW5zdGFuY2VvZiBIVE1MRWxlbWVudCA/IGZvdW5kIDogZmFsbGJhY2s7XG59O1xudmFyIEp1bmN0aW9uU2VsZWN0TWl4aW4gPSBjbGFzcyBleHRlbmRzIERPTU1peGluIHtcblx0Y29uc3RydWN0b3IoKSB7XG5cdFx0c3VwZXIoXCJ1aS1qdW5jdGlvbi1zZWxlY3RcIik7XG5cdH1cblx0Y29ubmVjdCh3RWwpIHtcblx0XHRjb25zdCBob3N0ID0gd0VsPy5kZXJlZj8uKCk7XG5cdFx0aWYgKCFob3N0KSByZXR1cm4gdGhpcztcblx0XHRjb25zdCBvdmVybGF5ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcblx0XHRvdmVybGF5LmNsYXNzTmFtZSA9IFwidWktanVuY3Rpb24tc2VsZWN0LW92ZXJsYXlcIjtcblx0XHRvdmVybGF5LnNldEF0dHJpYnV0ZShcImRhdGEtanVuY3Rpb24tb3ZlcmxheVwiLCBcIlwiKTtcblx0XHRvdmVybGF5LnN0eWxlLmNzc1RleHQgPSBcInBvc2l0aW9uOmFic29sdXRlO3BvaW50ZXItZXZlbnRzOm5vbmU7ei1pbmRleDp2YXIoLS16LW1heCwgOTk5OSk7Ym94LXNpemluZzpib3JkZXItYm94O2JvcmRlcjoxcHggZGFzaGVkIGNvbG9yLW1peChpbiBva2xhYiwgdmFyKC0tY29sb3ItcHJpbWFyeSwgIzVhN2ZmZikgNzAlLCB0cmFuc3BhcmVudCk7YmFja2dyb3VuZDpjb2xvci1taXgoaW4gb2tsYWIsIHZhcigtLWNvbG9yLXByaW1hcnksICM1YTdmZmYpIDE0JSwgdHJhbnNwYXJlbnQpO2Rpc3BsYXk6bm9uZTtpbnNldDphdXRvO21pbi13aWR0aDowO21pbi1oZWlnaHQ6MDtcIjtcblx0XHRjb25zdCBlbnN1cmVQb3NpdGlvbmVkID0gKCkgPT4ge1xuXHRcdFx0aWYgKChnbG9iYWxUaGlzLmdldENvbXB1dGVkU3R5bGU/Lihob3N0KSk/LnBvc2l0aW9uID09PSBcInN0YXRpY1wiKSBob3N0LnN0eWxlLnBvc2l0aW9uID0gXCJyZWxhdGl2ZVwiO1xuXHRcdH07XG5cdFx0ZW5zdXJlUG9zaXRpb25lZCgpO1xuXHRcdGhvc3QuYXBwZW5kQ2hpbGQob3ZlcmxheSk7XG5cdFx0bGV0IGFjdGl2ZSA9IGZhbHNlO1xuXHRcdGxldCBhID0ge1xuXHRcdFx0eDogMCxcblx0XHRcdHk6IDBcblx0XHR9O1xuXHRcdGxldCBiID0ge1xuXHRcdFx0eDogMCxcblx0XHRcdHk6IDBcblx0XHR9O1xuXHRcdGNvbnN0IGxvY2FsUG9pbnQgPSAoZXYpID0+IHtcblx0XHRcdGNvbnN0IHIgPSBob3N0LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuXHRcdFx0cmV0dXJuIHtcblx0XHRcdFx0eDogZXYuY2xpZW50WCAtIHIubGVmdCxcblx0XHRcdFx0eTogZXYuY2xpZW50WSAtIHIudG9wXG5cdFx0XHR9O1xuXHRcdH07XG5cdFx0Y29uc3QgYXBwbHlPdmVybGF5ID0gKCkgPT4ge1xuXHRcdFx0Y29uc3QgYm94ID0ganVuY3Rpb25Ub0JveChhLCBiKTtcblx0XHRcdGlmIChib3gud2lkdGggPCAxICYmIGJveC5oZWlnaHQgPCAxKSB7XG5cdFx0XHRcdG92ZXJsYXkuc3R5bGUuZGlzcGxheSA9IFwibm9uZVwiO1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHRvdmVybGF5LnN0eWxlLmRpc3BsYXkgPSBcImJsb2NrXCI7XG5cdFx0XHRvdmVybGF5LnN0eWxlLmxlZnQgPSBgJHtib3gubGVmdH1weGA7XG5cdFx0XHRvdmVybGF5LnN0eWxlLnRvcCA9IGAke2JveC50b3B9cHhgO1xuXHRcdFx0b3ZlcmxheS5zdHlsZS53aWR0aCA9IGAke2JveC53aWR0aH1weGA7XG5cdFx0XHRvdmVybGF5LnN0eWxlLmhlaWdodCA9IGAke2JveC5oZWlnaHR9cHhgO1xuXHRcdH07XG5cdFx0Y29uc3Qgb25Eb3duID0gKGV2KSA9PiB7XG5cdFx0XHRpZiAoZXYuYnV0dG9uICE9PSAwKSByZXR1cm47XG5cdFx0XHRpZiAoZXYudGFyZ2V0Py5jbG9zZXN0Py4oXCJbZGF0YS1qdW5jdGlvbi1pZ25vcmUtc2VsZWN0XSwgW2RhdGEtanVuY3Rpb24tZHJhZy1oYW5kbGVdLCBbZGF0YS1qdW5jdGlvbi1yZXNpemUtaGFuZGxlXSwgYnV0dG9uLCBhLCBpbnB1dCwgdGV4dGFyZWEsIHNlbGVjdFwiKSkgcmV0dXJuO1xuXHRcdFx0aWYgKCEoZXYudGFyZ2V0ID09PSBob3N0IHx8IGhvc3QuY29udGFpbnMoZXYudGFyZ2V0KSkpIHJldHVybjtcblx0XHRcdGFjdGl2ZSA9IHRydWU7XG5cdFx0XHRhID0gbG9jYWxQb2ludChldik7XG5cdFx0XHRiID0geyAuLi5hIH07XG5cdFx0XHRob3N0LnNldFBvaW50ZXJDYXB0dXJlKGV2LnBvaW50ZXJJZCk7XG5cdFx0XHRob3N0LmRpc3BhdGNoRXZlbnQobmV3IEN1c3RvbUV2ZW50KEpVTkNUSU9OX1NFTEVDVF9FVkVOVFMuc3RhcnQsIHtcblx0XHRcdFx0YnViYmxlczogdHJ1ZSxcblx0XHRcdFx0ZGV0YWlsOiB7XG5cdFx0XHRcdFx0YTogeyAuLi5hIH0sXG5cdFx0XHRcdFx0YjogeyAuLi5iIH0sXG5cdFx0XHRcdFx0aG9zdFxuXHRcdFx0XHR9XG5cdFx0XHR9KSk7XG5cdFx0XHRhcHBseU92ZXJsYXkoKTtcblx0XHR9O1xuXHRcdGNvbnN0IG9uTW92ZSA9IChldikgPT4ge1xuXHRcdFx0aWYgKCFhY3RpdmUpIHJldHVybjtcblx0XHRcdGIgPSBsb2NhbFBvaW50KGV2KTtcblx0XHRcdGFwcGx5T3ZlcmxheSgpO1xuXHRcdFx0Y29uc3QgYm94ID0ganVuY3Rpb25Ub0JveChhLCBiKTtcblx0XHRcdGhvc3QuZGlzcGF0Y2hFdmVudChuZXcgQ3VzdG9tRXZlbnQoSlVOQ1RJT05fU0VMRUNUX0VWRU5UUy5tb3ZlLCB7XG5cdFx0XHRcdGJ1YmJsZXM6IHRydWUsXG5cdFx0XHRcdGRldGFpbDoge1xuXHRcdFx0XHRcdGE6IHsgLi4uYSB9LFxuXHRcdFx0XHRcdGI6IHsgLi4uYiB9LFxuXHRcdFx0XHRcdGJveCxcblx0XHRcdFx0XHRob3N0XG5cdFx0XHRcdH1cblx0XHRcdH0pKTtcblx0XHR9O1xuXHRcdGNvbnN0IGVuZCA9IChldikgPT4ge1xuXHRcdFx0aWYgKCFhY3RpdmUpIHJldHVybjtcblx0XHRcdGFjdGl2ZSA9IGZhbHNlO1xuXHRcdFx0dHJ5IHtcblx0XHRcdFx0aG9zdC5yZWxlYXNlUG9pbnRlckNhcHR1cmUoZXYucG9pbnRlcklkKTtcblx0XHRcdH0gY2F0Y2gge31cblx0XHRcdGNvbnN0IGJveCA9IGp1bmN0aW9uVG9Cb3goYSwgYik7XG5cdFx0XHRob3N0LmRpc3BhdGNoRXZlbnQobmV3IEN1c3RvbUV2ZW50KEpVTkNUSU9OX1NFTEVDVF9FVkVOVFMuZW5kLCB7XG5cdFx0XHRcdGJ1YmJsZXM6IHRydWUsXG5cdFx0XHRcdGRldGFpbDoge1xuXHRcdFx0XHRcdGE6IHsgLi4uYSB9LFxuXHRcdFx0XHRcdGI6IHsgLi4uYiB9LFxuXHRcdFx0XHRcdGJveCxcblx0XHRcdFx0XHRob3N0XG5cdFx0XHRcdH1cblx0XHRcdH0pKTtcblx0XHR9O1xuXHRcdGNvbnN0IG9uVXAgPSAoZXYpID0+IHtcblx0XHRcdGlmICghYWN0aXZlKSByZXR1cm47XG5cdFx0XHRlbmQoZXYpO1xuXHRcdH07XG5cdFx0Y29uc3Qgb25DYW5jZWwgPSAoZXYpID0+IHtcblx0XHRcdGlmICghYWN0aXZlKSByZXR1cm47XG5cdFx0XHRhY3RpdmUgPSBmYWxzZTtcblx0XHRcdG92ZXJsYXkuc3R5bGUuZGlzcGxheSA9IFwibm9uZVwiO1xuXHRcdFx0dHJ5IHtcblx0XHRcdFx0aG9zdC5yZWxlYXNlUG9pbnRlckNhcHR1cmUoZXYucG9pbnRlcklkKTtcblx0XHRcdH0gY2F0Y2gge31cblx0XHRcdGhvc3QuZGlzcGF0Y2hFdmVudChuZXcgQ3VzdG9tRXZlbnQoSlVOQ1RJT05fU0VMRUNUX0VWRU5UUy5jYW5jZWwsIHtcblx0XHRcdFx0YnViYmxlczogdHJ1ZSxcblx0XHRcdFx0ZGV0YWlsOiB7IGhvc3QgfVxuXHRcdFx0fSkpO1xuXHRcdH07XG5cdFx0cHVzaERpc3Bvc2FibGUoaG9zdCwgXCJ1aS1qdW5jdGlvbi1zZWxlY3RcIiwgKCkgPT4ge1xuXHRcdFx0b3ZlcmxheS5yZW1vdmUoKTtcblx0XHR9KTtcblx0XHRwdXNoRGlzcG9zYWJsZShob3N0LCBcInVpLWp1bmN0aW9uLXNlbGVjdFwiLCBhZGRFdmVudChob3N0LCBcInBvaW50ZXJkb3duXCIsIG9uRG93bikpO1xuXHRcdHB1c2hEaXNwb3NhYmxlKGhvc3QsIFwidWktanVuY3Rpb24tc2VsZWN0XCIsIGFkZEV2ZW50KGhvc3QsIFwicG9pbnRlcm1vdmVcIiwgb25Nb3ZlKSk7XG5cdFx0cHVzaERpc3Bvc2FibGUoaG9zdCwgXCJ1aS1qdW5jdGlvbi1zZWxlY3RcIiwgYWRkRXZlbnQoaG9zdCwgXCJwb2ludGVydXBcIiwgb25VcCkpO1xuXHRcdHB1c2hEaXNwb3NhYmxlKGhvc3QsIFwidWktanVuY3Rpb24tc2VsZWN0XCIsIGFkZEV2ZW50KGhvc3QsIFwicG9pbnRlcmNhbmNlbFwiLCBvbkNhbmNlbCkpO1xuXHRcdHJldHVybiB0aGlzO1xuXHR9XG5cdGRpc2Nvbm5lY3Qod0VsKSB7XG5cdFx0Y29uc3QgaG9zdCA9IHdFbD8uZGVyZWY/LigpO1xuXHRcdGlmIChob3N0KSBydW5EaXNwb3NlcnMoaG9zdCwgXCJ1aS1qdW5jdGlvbi1zZWxlY3RcIik7XG5cdFx0cmV0dXJuIHRoaXM7XG5cdH1cbn07XG52YXIgSnVuY3Rpb25EcmFnTWl4aW4gPSBjbGFzcyBleHRlbmRzIERPTU1peGluIHtcblx0Y29uc3RydWN0b3IoKSB7XG5cdFx0c3VwZXIoXCJ1aS1qdW5jdGlvbi1kcmFnXCIpO1xuXHR9XG5cdGNvbm5lY3Qod0VsKSB7XG5cdFx0Y29uc3QgaG9zdCA9IHdFbD8uZGVyZWY/LigpO1xuXHRcdGlmICghaG9zdCkgcmV0dXJuIHRoaXM7XG5cdFx0c2V0U3R5bGVQcm9wZXJ0eShob3N0LCBcIi0tangtZHJhZy14XCIsIHBhcnNlUHhWYXIoaG9zdCwgXCItLWp4LWRyYWcteFwiKSk7XG5cdFx0c2V0U3R5bGVQcm9wZXJ0eShob3N0LCBcIi0tangtZHJhZy15XCIsIHBhcnNlUHhWYXIoaG9zdCwgXCItLWp4LWRyYWcteVwiKSk7XG5cdFx0Y29uc3QgcHJldmlvdXNUcmFuc2Zvcm0gPSBob3N0LnN0eWxlLnRyYW5zZm9ybTtcblx0XHRpZiAoIWhvc3Quc3R5bGUudHJhbnNmb3JtIHx8IGhvc3Quc3R5bGUudHJhbnNmb3JtID09PSBcIm5vbmVcIikgaG9zdC5zdHlsZS50cmFuc2Zvcm0gPSBcInRyYW5zbGF0ZTNkKGNhbGModmFyKC0tangtZHJhZy14LCAwKSAqIDFweCksIGNhbGModmFyKC0tangtZHJhZy15LCAwKSAqIDFweCksIDApXCI7XG5cdFx0Y29uc3QgaGFuZGxlID0gcXVlcnlIYW5kbGUoaG9zdCwgXCJkYXRhLWp1bmN0aW9uLWRyYWctaGFuZGxlXCIsIGhvc3QpO1xuXHRcdGxldCBkcmFnZ2luZyA9IGZhbHNlO1xuXHRcdGxldCBzdGFydFggPSAwO1xuXHRcdGxldCBzdGFydFkgPSAwO1xuXHRcdGxldCBiYXNlWCA9IDA7XG5cdFx0bGV0IGJhc2VZID0gMDtcblx0XHRjb25zdCBvbkRvd24gPSAoZXYpID0+IHtcblx0XHRcdGlmIChldi5idXR0b24gIT09IDApIHJldHVybjtcblx0XHRcdGlmIChldi50YXJnZXQgIT09IGhhbmRsZSAmJiAhaGFuZGxlLmNvbnRhaW5zKGV2LnRhcmdldCkpIHJldHVybjtcblx0XHRcdGRyYWdnaW5nID0gdHJ1ZTtcblx0XHRcdHN0YXJ0WCA9IGV2LmNsaWVudFg7XG5cdFx0XHRzdGFydFkgPSBldi5jbGllbnRZO1xuXHRcdFx0YmFzZVggPSBwYXJzZVB4VmFyKGhvc3QsIFwiLS1qeC1kcmFnLXhcIik7XG5cdFx0XHRiYXNlWSA9IHBhcnNlUHhWYXIoaG9zdCwgXCItLWp4LWRyYWcteVwiKTtcblx0XHRcdGhhbmRsZS5zZXRQb2ludGVyQ2FwdHVyZShldi5wb2ludGVySWQpO1xuXHRcdFx0aG9zdC5kaXNwYXRjaEV2ZW50KG5ldyBDdXN0b21FdmVudChKVU5DVElPTl9EUkFHX0VWRU5UUy5zdGFydCwge1xuXHRcdFx0XHRidWJibGVzOiB0cnVlLFxuXHRcdFx0XHRkZXRhaWw6IHtcblx0XHRcdFx0XHRob3N0LFxuXHRcdFx0XHRcdGNsaWVudFg6IGV2LmNsaWVudFgsXG5cdFx0XHRcdFx0Y2xpZW50WTogZXYuY2xpZW50WSxcblx0XHRcdFx0XHRiYXNlWCxcblx0XHRcdFx0XHRiYXNlWVxuXHRcdFx0XHR9XG5cdFx0XHR9KSk7XG5cdFx0fTtcblx0XHRjb25zdCBvbk1vdmUgPSAoZXYpID0+IHtcblx0XHRcdGlmICghZHJhZ2dpbmcpIHJldHVybjtcblx0XHRcdGNvbnN0IGR4ID0gZXYuY2xpZW50WCAtIHN0YXJ0WDtcblx0XHRcdGNvbnN0IGR5ID0gZXYuY2xpZW50WSAtIHN0YXJ0WTtcblx0XHRcdGNvbnN0IG54ID0gYmFzZVggKyBkeDtcblx0XHRcdGNvbnN0IG55ID0gYmFzZVkgKyBkeTtcblx0XHRcdHNldFN0eWxlUHJvcGVydHkoaG9zdCwgXCItLWp4LWRyYWcteFwiLCBueCk7XG5cdFx0XHRzZXRTdHlsZVByb3BlcnR5KGhvc3QsIFwiLS1qeC1kcmFnLXlcIiwgbnkpO1xuXHRcdFx0aG9zdC5kaXNwYXRjaEV2ZW50KG5ldyBDdXN0b21FdmVudChKVU5DVElPTl9EUkFHX0VWRU5UUy5tb3ZlLCB7XG5cdFx0XHRcdGJ1YmJsZXM6IHRydWUsXG5cdFx0XHRcdGRldGFpbDoge1xuXHRcdFx0XHRcdGhvc3QsXG5cdFx0XHRcdFx0ZHgsXG5cdFx0XHRcdFx0ZHksXG5cdFx0XHRcdFx0eDogbngsXG5cdFx0XHRcdFx0eTogbnlcblx0XHRcdFx0fVxuXHRcdFx0fSkpO1xuXHRcdH07XG5cdFx0Y29uc3Qgb25VcCA9IChldikgPT4ge1xuXHRcdFx0aWYgKCFkcmFnZ2luZykgcmV0dXJuO1xuXHRcdFx0ZHJhZ2dpbmcgPSBmYWxzZTtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdGhhbmRsZS5yZWxlYXNlUG9pbnRlckNhcHR1cmUoZXYucG9pbnRlcklkKTtcblx0XHRcdH0gY2F0Y2gge31cblx0XHRcdGhvc3QuZGlzcGF0Y2hFdmVudChuZXcgQ3VzdG9tRXZlbnQoSlVOQ1RJT05fRFJBR19FVkVOVFMuZW5kLCB7XG5cdFx0XHRcdGJ1YmJsZXM6IHRydWUsXG5cdFx0XHRcdGRldGFpbDoge1xuXHRcdFx0XHRcdGhvc3QsXG5cdFx0XHRcdFx0eDogcGFyc2VQeFZhcihob3N0LCBcIi0tangtZHJhZy14XCIpLFxuXHRcdFx0XHRcdHk6IHBhcnNlUHhWYXIoaG9zdCwgXCItLWp4LWRyYWcteVwiKVxuXHRcdFx0XHR9XG5cdFx0XHR9KSk7XG5cdFx0fTtcblx0XHRwdXNoRGlzcG9zYWJsZShob3N0LCBcInVpLWp1bmN0aW9uLWRyYWdcIiwgKCkgPT4ge1xuXHRcdFx0aG9zdC5zdHlsZS50cmFuc2Zvcm0gPSBwcmV2aW91c1RyYW5zZm9ybTtcblx0XHR9KTtcblx0XHRwdXNoRGlzcG9zYWJsZShob3N0LCBcInVpLWp1bmN0aW9uLWRyYWdcIiwgYWRkRXZlbnQoaGFuZGxlLCBcInBvaW50ZXJkb3duXCIsIG9uRG93bikpO1xuXHRcdHB1c2hEaXNwb3NhYmxlKGhvc3QsIFwidWktanVuY3Rpb24tZHJhZ1wiLCBhZGRFdmVudChoYW5kbGUsIFwicG9pbnRlcm1vdmVcIiwgb25Nb3ZlKSk7XG5cdFx0cHVzaERpc3Bvc2FibGUoaG9zdCwgXCJ1aS1qdW5jdGlvbi1kcmFnXCIsIGFkZEV2ZW50KGhhbmRsZSwgXCJwb2ludGVydXBcIiwgb25VcCkpO1xuXHRcdHB1c2hEaXNwb3NhYmxlKGhvc3QsIFwidWktanVuY3Rpb24tZHJhZ1wiLCBhZGRFdmVudChoYW5kbGUsIFwicG9pbnRlcmNhbmNlbFwiLCBvblVwKSk7XG5cdFx0cmV0dXJuIHRoaXM7XG5cdH1cblx0ZGlzY29ubmVjdCh3RWwpIHtcblx0XHRjb25zdCBob3N0ID0gd0VsPy5kZXJlZj8uKCk7XG5cdFx0aWYgKGhvc3QpIHJ1bkRpc3Bvc2Vycyhob3N0LCBcInVpLWp1bmN0aW9uLWRyYWdcIik7XG5cdFx0cmV0dXJuIHRoaXM7XG5cdH1cbn07XG52YXIgSnVuY3Rpb25SZXNpemVNaXhpbiA9IGNsYXNzIGV4dGVuZHMgRE9NTWl4aW4ge1xuXHRjb25zdHJ1Y3RvcigpIHtcblx0XHRzdXBlcihcInVpLWp1bmN0aW9uLXJlc2l6ZVwiKTtcblx0fVxuXHRjb25uZWN0KHdFbCkge1xuXHRcdGNvbnN0IGhvc3QgPSB3RWw/LmRlcmVmPy4oKTtcblx0XHRpZiAoIWhvc3QpIHJldHVybiB0aGlzO1xuXHRcdGNvbnN0IGhhbmRsZSA9IHF1ZXJ5SGFuZGxlKGhvc3QsIFwiZGF0YS1qdW5jdGlvbi1yZXNpemUtaGFuZGxlXCIsIGhvc3QpO1xuXHRcdGxldCByZXNpemluZyA9IGZhbHNlO1xuXHRcdGxldCBzeCA9IDA7XG5cdFx0bGV0IHN5ID0gMDtcblx0XHRsZXQgc3cgPSAwO1xuXHRcdGxldCBzaCA9IDA7XG5cdFx0Y29uc3QgbWluVyA9IE1hdGgubWF4KDEyMCwgcGFyc2VGbG9hdChob3N0LmdldEF0dHJpYnV0ZShcImRhdGEtanVuY3Rpb24tcmVzaXplLW1pbi13XCIpIHx8IFwiXCIpIHx8IDEyMCk7XG5cdFx0Y29uc3QgbWluSCA9IE1hdGgubWF4KDgwLCBwYXJzZUZsb2F0KGhvc3QuZ2V0QXR0cmlidXRlKFwiZGF0YS1qdW5jdGlvbi1yZXNpemUtbWluLWhcIikgfHwgXCJcIikgfHwgODApO1xuXHRcdGNvbnN0IG9uRG93biA9IChldikgPT4ge1xuXHRcdFx0aWYgKGV2LmJ1dHRvbiAhPT0gMCkgcmV0dXJuO1xuXHRcdFx0aWYgKGV2LnRhcmdldCAhPT0gaGFuZGxlICYmICFoYW5kbGUuY29udGFpbnMoZXYudGFyZ2V0KSkgcmV0dXJuO1xuXHRcdFx0cmVzaXppbmcgPSB0cnVlO1xuXHRcdFx0c3ggPSBldi5jbGllbnRYO1xuXHRcdFx0c3kgPSBldi5jbGllbnRZO1xuXHRcdFx0c3cgPSBob3N0Lm9mZnNldFdpZHRoO1xuXHRcdFx0c2ggPSBob3N0Lm9mZnNldEhlaWdodDtcblx0XHRcdGhhbmRsZS5zZXRQb2ludGVyQ2FwdHVyZShldi5wb2ludGVySWQpO1xuXHRcdFx0aG9zdC5kaXNwYXRjaEV2ZW50KG5ldyBDdXN0b21FdmVudChKVU5DVElPTl9SRVNJWkVfRVZFTlRTLnN0YXJ0LCB7XG5cdFx0XHRcdGJ1YmJsZXM6IHRydWUsXG5cdFx0XHRcdGRldGFpbDoge1xuXHRcdFx0XHRcdGhvc3QsXG5cdFx0XHRcdFx0d2lkdGg6IHN3LFxuXHRcdFx0XHRcdGhlaWdodDogc2hcblx0XHRcdFx0fVxuXHRcdFx0fSkpO1xuXHRcdH07XG5cdFx0Y29uc3Qgb25Nb3ZlID0gKGV2KSA9PiB7XG5cdFx0XHRpZiAoIXJlc2l6aW5nKSByZXR1cm47XG5cdFx0XHRjb25zdCBudyA9IE1hdGgubWF4KG1pblcsIHN3ICsgKGV2LmNsaWVudFggLSBzeCkpO1xuXHRcdFx0Y29uc3QgbmggPSBNYXRoLm1heChtaW5ILCBzaCArIChldi5jbGllbnRZIC0gc3kpKTtcblx0XHRcdGhvc3Quc3R5bGUud2lkdGggPSBgJHtud31weGA7XG5cdFx0XHRob3N0LnN0eWxlLmhlaWdodCA9IGAke25ofXB4YDtcblx0XHRcdGhvc3QuZGlzcGF0Y2hFdmVudChuZXcgQ3VzdG9tRXZlbnQoSlVOQ1RJT05fUkVTSVpFX0VWRU5UUy5tb3ZlLCB7XG5cdFx0XHRcdGJ1YmJsZXM6IHRydWUsXG5cdFx0XHRcdGRldGFpbDoge1xuXHRcdFx0XHRcdGhvc3QsXG5cdFx0XHRcdFx0d2lkdGg6IG53LFxuXHRcdFx0XHRcdGhlaWdodDogbmhcblx0XHRcdFx0fVxuXHRcdFx0fSkpO1xuXHRcdH07XG5cdFx0Y29uc3Qgb25VcCA9IChldikgPT4ge1xuXHRcdFx0aWYgKCFyZXNpemluZykgcmV0dXJuO1xuXHRcdFx0cmVzaXppbmcgPSBmYWxzZTtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdGhhbmRsZS5yZWxlYXNlUG9pbnRlckNhcHR1cmUoZXYucG9pbnRlcklkKTtcblx0XHRcdH0gY2F0Y2gge31cblx0XHRcdGhvc3QuZGlzcGF0Y2hFdmVudChuZXcgQ3VzdG9tRXZlbnQoSlVOQ1RJT05fUkVTSVpFX0VWRU5UUy5lbmQsIHtcblx0XHRcdFx0YnViYmxlczogdHJ1ZSxcblx0XHRcdFx0ZGV0YWlsOiB7XG5cdFx0XHRcdFx0aG9zdCxcblx0XHRcdFx0XHR3aWR0aDogaG9zdC5vZmZzZXRXaWR0aCxcblx0XHRcdFx0XHRoZWlnaHQ6IGhvc3Qub2Zmc2V0SGVpZ2h0XG5cdFx0XHRcdH1cblx0XHRcdH0pKTtcblx0XHR9O1xuXHRcdHB1c2hEaXNwb3NhYmxlKGhvc3QsIFwidWktanVuY3Rpb24tcmVzaXplXCIsIGFkZEV2ZW50KGhhbmRsZSwgXCJwb2ludGVyZG93blwiLCBvbkRvd24pKTtcblx0XHRwdXNoRGlzcG9zYWJsZShob3N0LCBcInVpLWp1bmN0aW9uLXJlc2l6ZVwiLCBhZGRFdmVudChoYW5kbGUsIFwicG9pbnRlcm1vdmVcIiwgb25Nb3ZlKSk7XG5cdFx0cHVzaERpc3Bvc2FibGUoaG9zdCwgXCJ1aS1qdW5jdGlvbi1yZXNpemVcIiwgYWRkRXZlbnQoaGFuZGxlLCBcInBvaW50ZXJ1cFwiLCBvblVwKSk7XG5cdFx0cHVzaERpc3Bvc2FibGUoaG9zdCwgXCJ1aS1qdW5jdGlvbi1yZXNpemVcIiwgYWRkRXZlbnQoaGFuZGxlLCBcInBvaW50ZXJjYW5jZWxcIiwgb25VcCkpO1xuXHRcdHJldHVybiB0aGlzO1xuXHR9XG5cdGRpc2Nvbm5lY3Qod0VsKSB7XG5cdFx0Y29uc3QgaG9zdCA9IHdFbD8uZGVyZWY/LigpO1xuXHRcdGlmIChob3N0KSBydW5EaXNwb3NlcnMoaG9zdCwgXCJ1aS1qdW5jdGlvbi1yZXNpemVcIik7XG5cdFx0cmV0dXJuIHRoaXM7XG5cdH1cbn07XG5uZXcgSnVuY3Rpb25TZWxlY3RNaXhpbigpO1xubmV3IEp1bmN0aW9uRHJhZ01peGluKCk7XG5uZXcgSnVuY3Rpb25SZXNpemVNaXhpbigpO1xuXG5leHBvcnQgeyBET01NaXhpbiwgSnVuY3Rpb25EcmFnTWl4aW4sIEp1bmN0aW9uUmVzaXplTWl4aW4sIEp1bmN0aW9uU2VsZWN0TWl4aW4sIE1BVENILCBNT0MsIE1PQ0VsZW1lbnQsIFJBRkJlaGF2aW9yLCBSRUdFWCwgUk9PVCwgV2F2eVNoYXBlZENpcmNsZSwgX19leHBvcnRQcm9wZXJ0aWVzLCBfX3JlZ2lzdGVyZWRDc3NQcm9wZXJ0aWVzLCBhZGRFdmVudCwgYWRkRXZlbnRzLCBhZGRFdmVudHNMaXN0LCBhZGRSb290LCBhbmltYXRlSGlkZSwgYW5pbWF0ZVNob3csIGFwcGx5LCBhdmFpbFNpemUsIGJiaCwgYmJ3LCBiaW5kQmVoYXZpb3IsIGJpbmRNaXhpbnMsIGJpbmRTdG9yZSwgYm9yZGVyQm94SGVpZ2h0LCBib3JkZXJCb3hXaWR0aCwgYm91bmRCZWhhdmlvcnMsIGJvdW5kTWl4aW5TZXQsIGNiaCwgY2J3LCBjaGFuZ2Vab29tLCBjbGFzc2VzLCBjb21wdXRlQ2FyZXRQb3NpdGlvbiwgY29tcHV0ZUNhcmV0UG9zaXRpb25Gcm9tQ2xpZW50LCBjb250YWluc09yU2VsZiwgY29udGVudEJveEhlaWdodCwgY29udGVudEJveFdpZHRoLCBjcmVhdGVDdXN0b21BdHRyaWJ1dGUsIGNyZWF0ZUN1c3RvbUF0dHJpYnV0ZVJlZ2lzdHJ5LCBjcmVhdGVFbGVtZW50VmFuaWxsYSwgY3JlYXRlRml4ZWRPdmVybGF5Vmlld3BvcnQsIGN1c3RvbUF0dHJpYnV0ZVRvTWl4aW4sIGRlbGV0ZVN0eWxlUHJvcGVydHksIGRldGVjdE1vYmlsZSwgZG9Cb3JkZXJPYnNlcnZlLCBkb0NvbnRlbnRPYnNlcnZlLCBlbnN1cmVWaWV3cG9ydEludGVyYWN0aXZlV2lkZ2V0T3ZlcmxheSwgZW5zdXJlVmlld3BvcnRUcmFja2luZywgZW5zdXJlVmlydHVhbEtleWJvYXJkT3ZlcmxheSwgZml4T3JpZW50VG9TY3JlZW4sIGZpeGVkQ2xpZW50Wm9vbSwgZmx1c2hNaXhpbnMsIGdldEF2YWlsU2l6ZSwgZ2V0Qm91bmRpbmdPcmllbnRSZWN0LCBnZXRDb3JyZWN0T3JpZW50YXRpb24sIGdldEN1c3RvbUF0dHJpYnV0ZUJhc2UsIGdldEN1c3RvbUF0dHJpYnV0ZXMsIGdldEVsZW1lbnRSZWxhdGVkLCBnZXRFdmVudFRhcmdldCwgZ2V0T2Zmc2V0UGFyZW50LCBnZXRPZmZzZXRQYXJlbnRDaGFpbiwgZ2V0U3RvcmVzT2ZFbGVtZW50LCBnZXRab29tLCBoYW5kbGVBdHRyaWJ1dGUsIGhhbmRsZURhdGFzZXQsIGhhbmRsZUhpZGRlbiwgaGFuZGxlUHJvcGVydHksIGhhbmRsZVN0eWxlQ2hhbmdlLCBoYXNQYXJlbnQsIGh0bWwsIGluY2x1ZGVTZWxmLCBpbmRleE9mLCBpbml0VGV4dFN0eWxlLCBpc0VsZW1lbnQsIGlzSW5Gb2N1cywgaXNNb2JpbGUsIGlzTmVhcmx5SWRlbnRpdHksIGlzUG9seWZpbGxlZCwgaXNTdXBwb3J0ZWQsIGlzVmFsaWRDdXN0b21BdHRyaWJ1dGVOYW1lLCBpc1ZhbGlkUGFyZW50LCBtYWtlUkFGQ3ljbGUsIG1lYXN1cmVJbnB1dEluRm9jdXMsIG1lYXN1cmVUZXh0LCBtZXJnZU1peGlucywgbWl4aW5EaXNwb3NlcnMsIG1peGluRWxlbWVudHMsIG1peGluTmFtZXNwYWNlLCBtaXhpblJlZ2lzdHJ5LCBtaXhpblRvQ3VzdG9tQXR0cmlidXRlLCBuYW1lUmVnaXN0cnlGLCBuYW1lZFN0b3JlTWFwcywgb2JzZXJ2ZUF0dHJpYnV0ZSwgb2JzZXJ2ZUF0dHJpYnV0ZUJ5U2VsZWN0b3IsIG9ic2VydmVCb3JkZXJCb3gsIG9ic2VydmVCeVNlbGVjdG9yLCBvYnNlcnZlQ29udGVudEJveCwgb25Cb3JkZXJPYnNlcnZlLCBvbkNvbnRlbnRPYnNlcnZlLCBvcmllbnRPZiwgb3JpZW50YXRpb25OdW1iZXJNYXAsIHBhc3NpdmVPcHRzLCByZWFkRml4ZWRPdmVybGF5Vmlld3BvcnQsIHJlYWRMYXVuY2hlckxheW91dEZyb21FbGVtZW50LCByZWFkVmlydHVhbEtleWJvYXJkSGVpZ2h0UHgsIHJlZmxlY3RCZWhhdmlvcnMsIHJlZmxlY3RNaXhpbnMsIHJlZmxlY3RTdG9yZXMsIHJlZ2lzdGVyQ3Jvc3NNaXhpbiwgcmVnaXN0ZXJNaXhpbiwgcmVtb3ZlRXZlbnQsIHJlbW92ZUV2ZW50cywgcmVtb3ZlUm9vdCwgcmVzb2x2ZUdyaWRDZWxsRnJvbUNsaWVudFBvaW50LCByZXN0b3JlSW1lU2Nyb2xsSW50b1ZpZXcsIHJvb3RzLCBzZXRBdHRyaWJ1dGVzLCBzZXRBdHRyaWJ1dGVzSWZOdWxsLCBzZXRDaGVja2VkLCBzZXRJZGxlSW50ZXJ2YWwsIHNldHRsZU1peGlucywgdGhyb3R0bGVNYXAsIHVuYmluZE1peGlucywgdW5maXhlZENsaWVudFpvb20sIHVucmVnaXN0ZXJNaXhpbiwgdXBkYXRlQWxsTWl4aW5zLCB1cGRhdGVNaXhpbkF0dHJpYnV0ZXMsIHVwZGF0ZU1peGluQXR0cmlidXRlc0FsbCwgdXBkYXRlTWl4aW5BdHRyaWJ1dGVzQWxsSW5Sb290cywgdXBkYXRlVlAsIHVybCwgd2hlbkFueVNjcmVlbkNoYW5nZXMsIHpvb21PZiwgem9vbVZhbHVlcyB9OyJdLAogICJtYXBwaW5ncyI6ICJBQUFBLFNBQVMsaUJBQUFBLElBQWUsZ0JBQUFDLElBQWMsZ0JBQUFDLElBQWMsWUFBQUMsSUFBVSxxQkFBQUMsSUFBbUIsU0FBQUMsSUFBTyxlQUFBQyxJQUFhLGdCQUFBQyxJQUFjLHVCQUFBQyxJQUFxQixzQkFBQUMsSUFBb0IsK0JBQUFDLFVBQW1DO0FBQy9MLFNBQVMsVUFBQUMsSUFBUSxhQUFBQyxJQUFXLGFBQUFDLElBQVcsYUFBQUMsSUFBVyxvQkFBQUMsSUFBa0Isb0JBQUFDLFVBQXdCO0FBRTVGLGNBQWM7QUFHZCxJQUFJQyxLQUFrQyx1QkFBTyxJQUFJLGtDQUFrQyxHQUMvRUMsS0FBNEIsV0FBV0QsRUFBK0IsTUFBc0Isb0JBQUksSUFBSTtBQUN4RztBQUFBLEVBQ0M7QUFBQSxJQUNDLE1BQU07QUFBQSxJQUNOLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNmO0FBQUEsRUFDQTtBQUFBLElBQ0MsTUFBTTtBQUFBLElBQ04sUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsY0FBYztBQUFBLEVBQ2Y7QUFBQSxFQUNBO0FBQUEsSUFDQyxNQUFNO0FBQUEsSUFDTixRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsRUFDZjtBQUFBLEVBQ0E7QUFBQSxJQUNDLE1BQU07QUFBQSxJQUNOLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNmO0FBQUEsRUFDQTtBQUFBLElBQ0MsTUFBTTtBQUFBLElBQ04sUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsY0FBYztBQUFBLEVBQ2Y7QUFBQSxFQUNBO0FBQUEsSUFDQyxNQUFNO0FBQUEsSUFDTixRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsRUFDZjtBQUFBLEVBQ0E7QUFBQSxJQUNDLE1BQU07QUFBQSxJQUNOLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNmO0FBQUEsRUFDQTtBQUFBLElBQ0MsTUFBTTtBQUFBLElBQ04sUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsY0FBYztBQUFBLEVBQ2Y7QUFBQSxFQUNBO0FBQUEsSUFDQyxNQUFNO0FBQUEsSUFDTixRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsRUFDZjtBQUFBLEVBQ0E7QUFBQSxJQUNDLE1BQU07QUFBQSxJQUNOLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNmO0FBQUEsRUFDQTtBQUFBLElBQ0MsTUFBTTtBQUFBLElBQ04sUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsY0FBYztBQUFBLEVBQ2Y7QUFBQSxFQUNBO0FBQUEsSUFDQyxNQUFNO0FBQUEsSUFDTixRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsRUFDZjtBQUFBLEVBQ0E7QUFBQSxJQUNDLE1BQU07QUFBQSxJQUNOLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNmO0FBQUEsRUFDQTtBQUFBLElBQ0MsTUFBTTtBQUFBLElBQ04sUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsY0FBYztBQUFBLEVBQ2Y7QUFBQSxFQUNBO0FBQUEsSUFDQyxNQUFNO0FBQUEsSUFDTixRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsRUFDZjtBQUFBLEVBQ0E7QUFBQSxJQUNDLE1BQU07QUFBQSxJQUNOLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNmO0FBQUEsRUFDQTtBQUFBLElBQ0MsTUFBTTtBQUFBLElBQ04sUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsY0FBYztBQUFBLEVBQ2Y7QUFBQSxFQUNBO0FBQUEsSUFDQyxNQUFNO0FBQUEsSUFDTixRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsRUFDZjtBQUFBLEVBQ0E7QUFBQSxJQUNDLE1BQU07QUFBQSxJQUNOLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNmO0FBQUEsRUFDQTtBQUFBLElBQ0MsTUFBTTtBQUFBLElBQ04sUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsY0FBYztBQUFBLEVBQ2Y7QUFBQSxFQUNBO0FBQUEsSUFDQyxNQUFNO0FBQUEsSUFDTixRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsRUFDZjtBQUFBLEVBQ0E7QUFBQSxJQUNDLE1BQU07QUFBQSxJQUNOLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNmO0FBQUEsRUFDQTtBQUFBLElBQ0MsTUFBTTtBQUFBLElBQ04sUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1Ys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SixDQUFJLENBQUMsR0FDOUVmLEVBQWV0Z0IsR0FBTSxzQkFBc0J4QixFQUFTaWpCLEdBQVEsaUJBQWlCSixDQUFJLENBQUMsR0FDM0U7QUFBQSxFQUNSO0FBQUEsRUFDQSxXQUFXUCxHQUFLO0FBQ2YsVUFBTTlnQixJQUFPOGdCLEdBQUssUUFBUTtBQUMxQixXQUFJOWdCLEtBQU13Z0IsR0FBYXhnQixHQUFNLG9CQUFvQixHQUMxQztBQUFBLEVBQ1I7QUFDRDtBQUNBLElBQUk2Z0IsR0FBb0I7QUFDeEIsSUFBSVUsR0FBa0I7QUFDdEIsSUFBSVksR0FBb0I7IiwKICAibmFtZXMiOiBbIiRhdm9pZFRyaWdnZXIiLCAiY2FtZWxUb0tlYmFiIiwgImN2dF9jc190b19vcyIsICJoYXNWYWx1ZSIsICJpc0FycmF5T3JJdGVyYWJsZSIsICJpc1ZhbCIsICJpc1ZhbHVlVW5pdCIsICJrZWJhYlRvQ2FtZWwiLCAibm9ybWFsaXplR3JpZExheW91dCIsICJub3JtYWxpemVQcmltaXRpdmUiLCAicmVzb2x2ZUxvY2FsUG9pbnRUb0dyaWRDZWxsIiwgImFwcGVhciIsICJkZWNvckhpZGUiLCAiZGVjb3JTaG93IiwgImRpc2FwcGVhciIsICJvYnNlcnZlU3R5bGVUcmVlIiwgInNldFN0eWxlUHJvcGVydHkiLCAiX19yZWdpc3RlcmVkQ3NzUHJvcGVydGllc1N5bWJvbCIsICJfX3JlZ2lzdGVyZWRDc3NQcm9wZXJ0aWVzIiwgIm9wdGlvbnMiLCAibmFtZSIsICJlIiwgIl9fZXhwb3J0UHJvcGVydGllcyIsICJpc01vYmlsZSIsICJjaGVjayIsICJhIiwgImRldGVjdE1vYmlsZSIsICJjcmVhdGVJZGxlRGVhZGxpbmVGYWxsYmFjayIsICJydW5XaGVuSWRsZSQxIiwgImNiIiwgInRpbWVvdXQiLCAiZ2V0T2Zmc2V0UGFyZW50IiwgImVsZW1lbnQiLCAiZ2V0T2Zmc2V0UGFyZW50Q2hhaW4iLCAicGFyZW50cyIsICJjdXJyZW50IiwgInBhcmVudCIsICJpc05lYXJseUlkZW50aXR5IiwgIm1hdHJpeCIsICJlcHNpbG9uIiwgIm1ha2VSQUZDeWNsZSIsICJjb250cm9sIiwgInJBRiIsICJyZXMiLCAiUkFGQmVoYXZpb3IiLCAic2hlZCIsICJST09UIiwgInNldEF0dHJpYnV0ZXNJZk51bGwiLCAiYXR0cnMiLCAidmFsdWUiLCAib2xkIiwgInNldEF0dHJpYnV0ZXMiLCAidGhyb3R0bGVNYXAiLCAic2V0SWRsZUludGVydmFsIiwgImFyZ3MiLCAic3RhdHVzIiwgInIiLCAiYm9yZGVyQm94V2lkdGgiLCAiYm9yZGVyQm94SGVpZ2h0IiwgImNvbnRlbnRCb3hXaWR0aCIsICJjb250ZW50Qm94SGVpZ2h0IiwgIm9uQm9yZGVyT2JzZXJ2ZSIsICJvbkNvbnRlbnRPYnNlcnZlIiwgImRvQ29udGVudE9ic2VydmUiLCAib2JzZXJ2ZXIiLCAiZW50cmllcyIsICJlbnRyeSIsICJjb250ZW50Qm94U2l6ZSIsICJkb0JvcmRlck9ic2VydmUiLCAiYm9yZGVyQm94U2l6ZSIsICJ1cmwiLCAidHlwZSIsICJzb3VyY2UiLCAiaHRtbCIsICJwYXJzZWQiLCAic2V0Q2hlY2tlZCIsICJpbnB1dCIsICJldiIsICJpc1ZhbGlkUGFyZW50IiwgImluZGV4T2YiLCAibm9kZSIsICJNQVRDSCIsICJSRUdFWCIsICJjcmVhdGVFbGVtZW50VmFuaWxsYSIsICJzZWxlY3RvciIsICJjcmVhdGUiLCAibWF0Y2giLCAiY2xhc3NOYW1lIiwgImlzRWxlbWVudCIsICJlbCIsICJpbmNsdWRlU2VsZiIsICJ0YXJnZXQiLCAic2VsIiwgImhhc1BhcmVudCIsICJwYXNzaXZlT3B0cyIsICJhZGRFdmVudCIsICJvcHRzIiwgIndyIiwgInJlbW92ZUV2ZW50IiwgImFkZEV2ZW50cyIsICJyb290IiwgImhhbmRsZXJzIiwgImFkZEV2ZW50c0xpc3QiLCAiZXZlbnRzIiwgImxpc3QiLCAiY2JzIiwgInJlbW92ZUV2ZW50cyIsICJnZXRFdmVudFRhcmdldCIsICJwYXRoIiwgImNvbnRhaW5zT3JTZWxmIiwgImIiLCAiYUVsIiwgImJFbCIsICJhSW5kZXgiLCAiYkluZGV4IiwgIk1PQ0VsZW1lbnQiLCAic2VsZiIsICJob3N0TWF0Y2hlZCIsICJjbG9zZXN0IiwgImhvc3QiLCAiTU9DIiwgImlzSW5Gb2N1cyIsICJzZWxlY3Rvck9yRWxlbWVudCIsICJkaXIiLCAiYWN0aXZlIiwgImlzRm9jdXNlZCIsICJpc0hvdmVyZWQiLCAiYWx0Q25kIiwgImdldFpvb20iLCAiem9vbVZhbHVlc1N5bWJvbCIsICJ6b29tVmFsdWVzIiwgInpvb21PZiIsICJjb250YWluZXIiLCAiY2hhbmdlWm9vbSIsICJzY2FsZSIsICJmaXhlZENsaWVudFpvb20iLCAidW5maXhlZENsaWVudFpvb20iLCAib3JpZW50T2YiLCAicmF3IiwgIm4iLCAiZ2V0Qm91bmRpbmdPcmllbnRSZWN0IiwgIm9yaWVudCIsICJ6b29tIiwgImJveCIsICJuYngiLCAib3JfaSIsICJ2diIsICJzaXplIiwgImxlZnRfIiwgInRvcF8iLCAicmlnaHRfIiwgImJvdHRvbV8iLCAibGVmdCIsICJyaWdodCIsICJ0b3AiLCAiYm90dG9tIiwgIndpZHRoIiwgImhlaWdodCIsICJiYnciLCAiYmJoIiwgImNidyIsICJjYmgiLCAicnVuV2hlbklkbGUiLCAiS0VZQk9BUkRfT1ZFUkxBWV9QWCIsICJjYXBhY2l0b3JLZXlib2FyZEhlaWdodCIsICJjYXBhY2l0b3JLZXlib2FyZEJvdW5kIiwgIndpbmRvd0tleWJvYXJkQm91bmQiLCAidmlld3BvcnRUcmFja2luZ1N0YXJ0ZWQiLCAibmF0aXZlRGlzcGxheSIsICJuYXRpdmVEaXNwbGF5Qm91bmQiLCAibmF0aXZlRGlzcGxheVJlZnJlc2hRdWV1ZWQiLCAiaXNOYXRpdmVDYXBhY2l0b3JIb3N0IiwgImNhcCIsICJyZWFkQ3dzQnJpZGdlIiwgInBhcnNlTmF0aXZlRGlzcGxheSIsICJpbmZvIiwgIndpbmRvd1ciLCAid2luZG93SCIsICJkaXNwbGF5VyIsICJkaXNwbGF5SCIsICJ3IiwgImgiLCAiZGVuc2l0eSIsICJhcHBseU5hdGl2ZURpc3BsYXkiLCAibmV4dCIsICJwcmV2IiwgInNhbWUiLCAidXBkYXRlVlAiLCAicmVmcmVzaE5hdGl2ZURpc3BsYXkiLCAiQnJpZGdlIiwgInF1ZXVlTmF0aXZlRGlzcGxheVJlZnJlc2giLCAiYmluZE5hdGl2ZURpc3BsYXkiLCAiY2FjaGVkIiwgInZpcnR1YWxLZXlib2FyZCIsICJJTlRFUkFDVElWRV9XSURHRVQiLCAiVklFV1BPUlRfRklUIiwgImVuc3VyZVZpZXdwb3J0SW50ZXJhY3RpdmVXaWRnZXRPdmVybGF5IiwgImhlYWQiLCAibWV0YSIsICJjb250ZW50IiwgImVuc3VyZVZpcnR1YWxLZXlib2FyZE92ZXJsYXkiLCAidmsiLCAiZGVlcEFjdGl2ZUVsZW1lbnQiLCAiaXNJbWVUYXJnZXQiLCAidGFnIiwgImlzQ29sbGFwc2VkQ2FyZXQiLCAibGF5b3V0TG9ja09yaWVudCIsICJsYXlvdXRMb2NrVyIsICJsYXlvdXRMb2NrSCIsICJsYXN0U3RhYmxlS2V5Ym9hcmQiLCAiaXNMYW5kc2NhcGUiLCAicmVhZFBoeXNpY2FsU2NyZWVuIiwgInN3IiwgInNoIiwgImF3IiwgImFoIiwgImxhbmRzY2FwZSIsICJib3hMYW5kc2NhcGUiLCAiY2xhbXBUb1BoeXNpY2FsIiwgInBoeXMiLCAiaW5uZXJXIiwgImlubmVySCIsICJjbGllbnRXIiwgImNsaWVudEgiLCAiY2FwVyIsICJjYXBIIiwgImNyZWF0ZUZpeGVkT3ZlcmxheVZpZXdwb3J0IiwgInNhZmVXaWR0aCIsICJzYWZlSGVpZ2h0IiwgInNhZmVMZWZ0IiwgInNhZmVUb3AiLCAicmVhZEZpeGVkT3ZlcmxheVZpZXdwb3J0IiwgInJlYWRMYXlvdXRWaWV3cG9ydCIsICJ2dlciLCAidnZIIiwgInZ2VG9wIiwgInZrSCIsICJ2dk92ZXJsYXAiLCAibmF0aXZlQ2FwIiwgImtleWJvYXJkIiwgImNhbmRpZGF0ZVciLCAiY2FuZGlkYXRlSCIsICJ3aWR0aFN0YWJsZSIsICJlZGl0YWJsZUZvY3VzZWQiLCAiY29hcnNlUG9pbnRlciIsICJzdWRkZW5TaHJpbmsiLCAic2hyaW5rIiwgImV4cGFuZGVkU2VsZWN0aW9uIiwgImxvY2tlZCIsICJrYiIsICJpc0ltZUNocm9tZUxvY2siLCAiY2xzIiwgInBhcmVudE9mIiwgImlzU2Nyb2xscG9ydCIsICJzdHlsZSIsICJveSIsICJmaW5kUmF3RWRpdG9yU2Nyb2xscG9ydCIsICJzdGFydCIsICJpbm5lciIsICJmaW5kSW1lU2Nyb2xscG9ydCIsICJyZWFkQ2FyZXRSZWN0IiwgInJhbmdlIiwgInJlY3RzIiwgInJlY3QiLCAicGluSW1lQ2FyZXRJblNjcm9sbHBvcnQiLCAidmlzaWJsZUJvdHRvbSIsICJvdmVyZmxvdyIsICJwb3J0IiwgInBpblZpc3VhbFZpZXdwb3J0IiwgIm92ZXJsYXlQaW5uaW5nIiwgInJlc2V0Q2hyb21lU2Nyb2xsIiwgInBpbk92ZXJsYXlTY3JvbGwiLCAiaW1lIiwgImJvZHkiLCAic2Nyb2xsSW50b1ZpZXdQYXRjaGVkIiwgInNjcm9sbEludG9WaWV3UmVzdG9yZSIsICJwYXRjaEltZVNjcm9sbEludG9WaWV3IiwgIm9yaWciLCAicGF0Y2hlZCIsICJhcmciLCAicGluSW1lQ2hyb21lIiwgInJlc3RvcmVJbWVTY3JvbGxJbnRvVmlldyIsICJyZWFkVmlydHVhbEtleWJvYXJkSGVpZ2h0UHgiLCAiZ2V0QXZhaWxTaXplIiwgImxheW91dCIsICJ2dkJsb2NrIiwgInBhbmVXIiwgInBhbmVIIiwgIndpbmRvd2VkVyIsICJ3aW5kb3dlZEgiLCAic2NyZWVuVyIsICJzY3JlZW5IIiwgIm5hdGl2ZVNjYWxlIiwgImF2YWlsU2l6ZSIsICJjbGFzc2VzIiwgIm9yaWVudGF0aW9uTnVtYmVyTWFwIiwgInJ1bGUiLCAicHJvcE5hbWUiLCAicHJvcFZhbHVlIiwgImV4aXN0cyIsICJnZXRDb3JyZWN0T3JpZW50YXRpb24iLCAib3JpZW50YXRpb25UeXBlIiwgInBhc3NpdmVPcHRzJDEiLCAiYXBwbHlDYXBhY2l0b3JLZXlib2FyZEhlaWdodCIsICJjbGVhckNhcGFjaXRvcktleWJvYXJkSGVpZ2h0IiwgImJpbmRXaW5kb3dLZXlib2FyZEV2ZW50cyIsICJvblNob3ciLCAiZGV0YWlsIiwgImZyb21EZXRhaWwiLCAiYmluZENhcGFjaXRvcktleWJvYXJkIiwgIktleWJvYXJkIiwgImVuc3VyZVZpZXdwb3J0VHJhY2tpbmciLCAid2hlbkFueVNjcmVlbkNoYW5nZXMiLCAidGlja2luZyIsICJ1cGRhdGUiLCAidW5zdWJzY3JpYmVycyIsICJ1bnN1YiIsICJmaXhPcmllbnRUb1NjcmVlbiIsICJjdHgiLCAiY3R4UHJvYmVkIiwgIm1lYXN1cmVDb250ZXh0IiwgImNhbnZhcyIsICJpbml0VGV4dFN0eWxlIiwgImZvbnRXZWlnaHQiLCAiZm9udFNpemUiLCAiZm9udEZhbWlseSIsICJmb250U3RyZXRjaCIsICJtZWFzdXJlVGV4dCIsICJ0ZXh0IiwgImNvbnRleHQiLCAibWVhc3VyZUlucHV0SW5Gb2N1cyIsICJjb21wdXRlQ2FyZXRQb3NpdGlvbiIsICJwb2ludCIsICJjdXJyZW50V2lkdGgiLCAiaSIsICJjb21wdXRlQ2FyZXRQb3NpdGlvbkZyb21DbGllbnQiLCAiY2xpZW50IiwgInJlYWRMYXVuY2hlckxheW91dEZyb21FbGVtZW50IiwgImxheW91dE92ZXJyaWRlIiwgImMiLCAiYmFzZSIsICJyZXNvbHZlR3JpZENlbGxGcm9tQ2xpZW50UG9pbnQiLCAiZ3JpZFN5c3RlbSIsICJjbGllbnRQb2ludCIsICJtb2RlIiwgImNzIiwgInBsIiwgInB0IiwgInByIiwgInBiIiwgImNvbnRlbnRXIiwgImNvbnRlbnRIIiwgImNzQ29vcmQiLCAiYW5pbWF0ZVNob3ciLCAiYW5pbWF0ZUhpZGUiLCAiV2F2eVNoYXBlZENpcmNsZSIsICJzdGVwcyIsICJhbXBsaXR1ZGUiLCAiZnJlcSIsICJwb2ludHMiLCAiYW5nbGUiLCAic3RlcCIsICJ2YXJpYW50IiwgImZ1bmMiLCAib25Cb3JkZXJPYnNlcnZlU3ltYm9sIiwgIm9uQm9yZGVyT2JzZXJ2ZSQxIiwgIm9uQ29udGVudE9ic2VydmVTeW1ib2wiLCAib25Db250ZW50T2JzZXJ2ZSQxIiwgInVud3JhcEZyb21RdWVyeSIsICJub3JtYWxpemVTZWxlY3RvciIsICJmYWxsYmFjayIsICJzYWZlUXVlcnlTZWxlY3RvckFsbCIsICJzYWZlTWF0Y2hlcyIsICJvYnNlcnZlQ29udGVudEJveCIsICJjYWxsYmFja3MiLCAib2JzZXJ2ZUJvcmRlckJveCIsICJvYnNlcnZlQXR0cmlidXRlIiwgImF0dHJpYnV0ZSIsICJvYnNlcnZlQXR0cmlidXRlQnlTZWxlY3RvciIsICJhdHRyaWJ1dGVMaXN0IiwgInMiLCAibXV0YXRpb25MaXN0IiwgIm11dGF0aW9uIiwgImFkZGVkTm9kZXMiLCAicmVtb3ZlZE5vZGVzIiwgIm9ic2VydmVCeVNlbGVjdG9yIiwgIm11dCIsICJvYnMiLCAidW53cmFwTm9kZXNCeVNlbGVjdG9yIiwgIm5vZGVzIiwgIiRub2RlcyIsICJvYlJlZiIsICJoYW5kbGVNdXRhdGlvbiIsICJoYW5kbGVDb21lIiwgImhhbmRsZU91dENvbWUiLCAiaGFuZGxlRm9jdXNDbGljayIsICJmYWN0b3JzIiwgInNlbGVjdGVkIiwgImJvdW5kQmVoYXZpb3JzIiwgImJpbmRCZWhhdmlvciIsICJiZWhTZXQiLCAiYmVoYXZpb3IiLCAicmVmbGVjdEJlaGF2aW9ycyIsICJiZWhhdmlvcnMiLCAibmFtZWRTdG9yZU1hcHNTeW1ib2wiLCAibmFtZWRTdG9yZU1hcHMiLCAiZ2V0U3RvcmVzT2ZFbGVtZW50IiwgIm1hcCIsICJFIiwgIm0iLCAiaXNXZWFrQ29tcGF0aWJsZSIsICJiaW5kU3RvcmUiLCAib2JqIiwgIndlYWtNYXAiLCAicmVmbGVjdFN0b3JlcyIsICJzdG9yZXMiLCAiZ2xvYmFscyIsICJzaGFyZWQiLCAia2V5IiwgInN5bWJvbCIsICJoYXNET00iLCAicmVxdWlyZURPTSIsICJyZXBvcnQiLCAiZXJyb3IiLCAiZm4iLCAic2FmZSIsICJjYWxsYmFjayIsICJkb21FcnJvciIsICJtZXNzYWdlIiwgImlzVmFsaWRDdXN0b21BdHRyaWJ1dGVOYW1lIiwgImFzc2VydEF0dHJpYnV0ZU5hbWUiLCAiaXNFbGVtZW50JDEiLCAiaXNIVE1MIiwgImlzU2hhZG93IiwgImJvdW5kTWl4aW5TZXQiLCAibWl4aW5FbGVtZW50cyIsICJtaXhpblJlZ2lzdHJ5IiwgIm1peGluTmFtZXNwYWNlIiwgImVuZ2luZSIsICJyb290cyIsICJzaGFkb3dPZiIsICJlbGVtZW50c0luIiwgInN0YWNrIiwgImNoaWxkIiwgInNoYWRvdyIsICJsaWdodEVsZW1lbnRzSW4iLCAiYXR0cmlidXRlc0ZvciIsICJiaW5kaW5nIiwgInJlc3VsdCIsICJnZXRFbGVtZW50UmVsYXRlZCIsICJtaXhpbiIsICJhdHRyaWJ1dGVzIiwgImJpbmRpbmdGb3IiLCAiY2FsbE1peGluIiwgImV4dHJhIiwgInJlY29uY2lsZUJpbmRpbmciLCAidHVybiIsICJvbGREb2N1bWVudCIsICJ3YW50ZWQiLCAic2V0IiwgImVsZW1lbnRzIiwgImNsZWFudXAiLCAiZW5xdWV1ZSIsICJhY3F1aXJlIiwgInJlbGVhc2UiLCAiZHJhaW5QZW5kaW5nIiwgInBlbmRpbmciLCAidXBkYXRlQWxsTWl4aW5zIiwgImRhdGFOYW1lcyIsICJ3cml0ZURhdGFOYW1lcyIsICJuYW1lcyIsICJ1cGRhdGVNaXhpbkF0dHJpYnV0ZXMiLCAidXBkYXRlTWl4aW5BdHRyaWJ1dGVzQWxsIiwgInVwZGF0ZU1peGluQXR0cmlidXRlc0FsbEluUm9vdHMiLCAiYmluZE1peGlucyIsICJtaXhTZXQiLCAidW5iaW5kTWl4aW5zIiwgInJlZmxlY3QiLCAicmVmbGVjdE1peGlucyIsICJtaXhpbnMiLCAidmFsdWVzIiwgInJlZ2lzdGVyTWl4aW4iLCAiZXhpc3RpbmciLCAicHJldmlvdXNOYW1lIiwgInVucmVnaXN0ZXJNaXhpbiIsICJuYW1lUmVnaXN0cnlGIiwgImNhcHR1cmVEaXNwb3NlciIsICJyZWNvbmNpbGVUcmVlU29vbiIsICJhZGRSb290IiwgImhhbmRsZVJvb3RSZWNvcmRzIiwgInJlY29yZHMiLCAicmVjb3JkIiwgImRpc3Bvc2VycyIsICJwb2x5ZmlsbFN0YXRlIiwgInJlbW92ZVJvb3QiLCAid2F0Y2giLCAiZGlzcG9zZSIsICJET01NaXhpbiIsICJfZWxlbWVudCIsICJfc2VsZiIsICJfcmVsYXRlZCIsICJpc1N1cHBvcnRlZCIsICJpc1BvbHlmaWxsZWQiLCAiYXBwbHkiLCAicnVudGltZSIsICJpbnN0YWxsQXR0cmlidXRlUG9seWZpbGwiLCAiZ2V0Q3VzdG9tQXR0cmlidXRlcyIsICJjcmVhdGVDdXN0b21BdHRyaWJ1dGVSZWdpc3RyeSIsICJnZXRDdXN0b21BdHRyaWJ1dGVCYXNlIiwgImNyZWF0ZUN1c3RvbUF0dHJpYnV0ZSIsICJkb2MiLCAiTmF0aXZlQXR0ciIsICJkb2NQcm90byIsICJlbFByb3RvIiwgIm5hdGl2ZUNyZWF0ZUF0dHJpYnV0ZSIsICJuYXRpdmVDcmVhdGVBdHRyaWJ1dGVOUyIsICJuYXRpdmVDcmVhdGVFbGVtZW50IiwgIm5hdGl2ZUNyZWF0ZUVsZW1lbnROUyIsICJuYXRpdmVJbXBvcnROb2RlIiwgIm5hdGl2ZUF0dGFjaFNoYWRvdyIsICJhdHRyaWJ1dGVEZXNjcmlwdG9yIiwgIm5hdGl2ZUF0dHJpYnV0ZXMiLCAiQUxSRUFEWSIsICJjYWxsYmFja05hbWVzIiwgImludGVybmFscyIsICJyZWdpc3RyaWVzIiwgInJlZ2lzdHJ5RG9jdW1lbnRzIiwgInRyYWNrZWQiLCAiYXR0cmlidXRlTWFwcyIsICJvYnNlcnZlZFJvb3RzIiwgImxvY2FsT2JzZXJ2ZXJzIiwgImNvbnN0cnVjdGluZ0dsb2JhbCIsICJnbG9iYWxSZWdpc3RyeSIsICJyZWdpc3RyeSIsICJub2RlRG9jdW1lbnQiLCAic2V0UmVnaXN0cnkiLCAiZ2xvYmFsT2YiLCAiZXhjbHVzaXZlRnJhZ21lbnQiLCAicmVnaXN0cnlPZiIsICJhZG9wdGVkIiwgImxvb2t1cCIsICJuYW1lc3BhY2UiLCAicmVnaXN0cnlPcHRpb24iLCAibnVsbGFibGUiLCAiY2hlY2tSZWdpc3RyeSIsICJpbnZva2UiLCAiZGVmaW5pdGlvbiIsICJjb25uZWN0IiwgImRpc2Nvbm5lY3QiLCAiYWRvcHQiLCAidHJhY2siLCAibG9jYWwiLCAicHJvY2Vzc1JlY29yZHMiLCAidW50cmFjayIsICJydW5Db25zdHJ1Y3RvciIsICJDIiwgInByZXZpb3VzIiwgImNvbnN0cnVjdCIsICJvd25lckRvY3VtZW50IiwgImxvY2FsTmFtZSIsICJuYW1lc3BhY2VVUkkiLCAicHJlZml4IiwgInVwZ3JhZGUiLCAidHJ5VXBncmFkZSIsICJCYXRjaCIsICJpbmRleCIsICJieU5hbWUiLCAiaXRlbSIsICJsYXRlciIsICJvYnNlcnZlUm9vdCIsICJvbGRWYWx1ZSIsICJmbHVzaCIsICJSZWdpc3RyeSIsICJjb25zdHJ1Y3RvciIsICJzdGF0ZSIsICJwcm90b3R5cGUiLCAicmVzb2x2ZSIsICJwcm9taXNlIiwgImlzRG9jdW1lbnQiLCAiQXR0cmlidXRlIiwgImRlZXAiLCAiY29weSIsICJnbG9iYWwiLCAic291cmNlcyIsICJjaG9zZW4iLCAiaW5pdCIsICJkeW5hbWljIiwgIm5hdGl2ZSIsICJjb25uZWN0ZWRCZWZvcmUiLCAiY2hlY2tBdHRhY2hhYmxlIiwgImF0dGFjaGVkIiwgIm1hcFByb3RvIiwgImJyaWRnZXMiLCAibWl4aW5Ub0N1c3RvbUF0dHJpYnV0ZSIsICJhdHRyaWJ1dGVOYW1lIiwgImNhY2hlIiwgIkJhc2UiLCAib3duZXJzIiwgIm93bmVyIiwgInByZXZpb3VzT3duZXIiLCAiTWl4aW5BdHRyaWJ1dGUiLCAibmV3VmFsdWUiLCAiX29sZERvY3VtZW50IiwgIl9uZXdEb2N1bWVudCIsICJyZWdpc3RlckNyb3NzTWl4aW4iLCAiY3VzdG9tQXR0cmlidXRlVG9NaXhpbiIsICJyZWYiLCAibmFtZWQiLCAibWVyZ2VNaXhpbnMiLCAicGFydHMiLCAicGFydCIsICJsZWFzZXMiLCAibWVyZ2VkIiwgImxlYXNlIiwgInJlbGF0ZWQiLCAiZmx1c2hNaXhpbnMiLCAic2V0dGxlTWl4aW5zIiwgImhhbmRsZUhpZGRlbiIsICJfIiwgInZpc2libGUiLCAiJHJlZiIsICJpc1Zpc2libGUiLCAiaGFuZGxlUHJvcGVydHkiLCAicHJvcCIsICJ2YWwiLCAiaGFuZGxlRGF0YXNldCIsICJkYXRhc2V0UmVmIiwgImRlbGV0ZVN0eWxlUHJvcGVydHkiLCAiaGFuZGxlU3R5bGVDaGFuZ2UiLCAic3R5bGVSZWYiLCAiaGFuZGxlQXR0cmlidXRlIiwgImp1bmN0aW9uVG9Cb3giLCAiSlVOQ1RJT05fU0VMRUNUX0VWRU5UUyIsICJKVU5DVElPTl9EUkFHX0VWRU5UUyIsICJKVU5DVElPTl9SRVNJWkVfRVZFTlRTIiwgIm1peGluRGlzcG9zZXJzU3ltYm9sIiwgIm1peGluRGlzcG9zZXJzIiwgInB1c2hEaXNwb3NhYmxlIiwgIm1peGluTmFtZSIsICJydW5EaXNwb3NlcnMiLCAicGFyc2VQeFZhciIsICJxdWVyeUhhbmRsZSIsICJhdHRyIiwgImZvdW5kIiwgIkp1bmN0aW9uU2VsZWN0TWl4aW4iLCAid0VsIiwgIm92ZXJsYXkiLCAibG9jYWxQb2ludCIsICJhcHBseU92ZXJsYXkiLCAib25Eb3duIiwgIm9uTW92ZSIsICJlbmQiLCAib25VcCIsICJvbkNhbmNlbCIsICJKdW5jdGlvbkRyYWdNaXhpbiIsICJwcmV2aW91c1RyYW5zZm9ybSIsICJoYW5kbGUiLCAiZHJhZ2dpbmciLCAic3RhcnRYIiwgInN0YXJ0WSIsICJiYXNlWCIsICJiYXNlWSIsICJkeCIsICJkeSIsICJueCIsICJueSIsICJKdW5jdGlvblJlc2l6ZU1peGluIiwgInJlc2l6aW5nIiwgInN4IiwgInN5IiwgIm1pblciLCAibWluSCIsICJudyIsICJuaCJdCn0K
