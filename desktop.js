var ro = Array.isArray, Hm = Array.prototype.indexOf, ko = Array.prototype.includes, Ca = Array.from, Cu = Object.keys, kc = Object.defineProperty, An = Object.getOwnPropertyDescriptor, $m = Object.getOwnPropertyDescriptors, Du = Object.prototype, Bm = Array.prototype, cd = Object.getPrototypeOf, Fl = Object.isExtensible, Wm = Object.prototype.hasOwnProperty, Um = () => {
};
function qm(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function ud() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
var nE = 1 << 24, Yr = 2048, Fr = 4096, Sc = 8192, fd = 16384, dd = 32768, jl = 1 << 25, Da = 65536, Zm = 1 << 17, So = 1 << 19, Vn = 1 << 28, iE = 1 << 20, Ru = 1 << 21, xc = 1 << 22, Jn = 1 << 23, Gm = 1 << 27, vi = 1 << 26, qi = /* @__PURE__ */ Symbol("$state"), hd = /* @__PURE__ */ Symbol("component"), pd = /* @__PURE__ */ Symbol("legacy props"), Vm = /* @__PURE__ */ Symbol("proxy path"), md = /* @__PURE__ */ Symbol("attributes"), Hl = /* @__PURE__ */ Symbol("class"), $l = /* @__PURE__ */ Symbol("style"), Bl = /* @__PURE__ */ Symbol("text"), es = /* @__PURE__ */ Symbol("form reset"), Wl = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Km = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var Jm = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, gi = {}, tr = /* @__PURE__ */ Symbol("uninitialized");
function Ym(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Ra(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function Xm(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Qm(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var Ce = !1;
function Jr(e) {
  Ce = e;
}
var Ac = !1;
function ia(e) {
  Ac = e;
}
var Xe;
function fr(e) {
  if (e === null)
    throw Ra(), gi;
  return Xe = e;
}
function As() {
  return fr(/* @__PURE__ */ Qr(Xe));
}
function x(e) {
  if (Ce) {
    if (/* @__PURE__ */ Qr(Xe) !== null)
      throw Ra(), gi;
    Xe = e;
  }
}
function pn(e = 1) {
  if (Ce) {
    for (var t = e, r = Xe; t--; ) r = /* @__PURE__ */ Qr(r);
    Xe = r;
  }
}
function oa(e = !0) {
  for (var t = 0, r = Xe; ; ) {
    if (rn(r) === 8) {
      var n = Ei(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ Qr(r);
    e && Ha(r), r = i;
  }
}
function Ic(e) {
  if (!e || rn(e) !== 8)
    throw Ra(), gi;
  return Ei(e) ?? "";
}
function vd(e) {
  return e === this.v;
}
function ev(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function gd(e) {
  return !ev(e, this.v);
}
function Ec(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Tc(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function tv(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function rv(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function nv(e) {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function iv(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function ov(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function sv(e) {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function wd(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function av(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function lv(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function cv(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function uv(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function fv(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var Ui = [];
function bd() {
  var e = Ui;
  Ui = [], qm(e);
}
function Zn(e) {
  if (Ui.length === 0 && !ts) {
    var t = Ui;
    queueMicrotask(() => {
      t === Ui && bd();
    });
  }
  Ui.push(e);
}
function dv() {
  for (; Ui.length > 0; ) bd();
}
var hv = ~(Yr | Fr);
function Jt(e, t) {
  e.f = e.f & hv | t;
}
function Is(e) {
  (e.f & 512) !== 0 || e.edges === null ? Jt(e, 0) : Jt(e, Fr);
}
function pv(e) {
  let t = e.p;
  for (; t !== null && t.c === null; ) t = t.p;
  return t?.c ?? null;
}
function mv(e, t) {
  return e === null && Ec({ name: t }), e.c ??= new Map(pv(e) || void 0);
}
var ar = null;
function fo(e) {
  ar = e;
}
function vv(e, t) {
  const r = mv(ar, "setContext");
  if (0)
    var n;
  return r.set(e, t), t;
}
function Ot(e, t = !1, r) {
  ar = {
    p: ar,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: Ve,
    l: null
  };
}
function Pt(e) {
  var t = ar, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) zd(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, ar = t.p, Oc(e);
}
function Oc(e = {}) {
  return kc(e, hd, { value: !0 }), e;
}
function xo() {
  return !0;
}
var de = null;
function gv(e, t, r, n) {
  var i = Ve, o = t.map(xo() ? ms : Pc);
  {
    n(o);
    return;
  }
  var s = e.filter((f) => !f.settled);
  if (s.length > 0) {
    var l = wv(Ce || Ac), c = _d();
    (s.length === 1 ? s[0].promise : Promise.all(s.map((f) => f.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        l(s[0].run.get_batch());
        try {
          u();
        } catch (f) {
          En(f, i);
        } finally {
          Ul();
        }
      }
    }).finally(c);
  } else u();
  function u() {
    if (!e.some((m) => m.failed)) {
      if (r.length === 0) {
        n(o);
        return;
      }
      var f = r.map((m) => /* @__PURE__ */ yv(m)), d = null;
      Ao(() => {
        for (var m of f) if (kv(m)) {
          a(m);
          return;
        }
        d !== null ? $e.revalidate_branch(d) : d = Pr(() => {
          try {
            n([...o, ...f]);
          } catch (h) {
            En(h, i);
          }
        });
      }, Da);
    }
  }
}
function wv(e = !1) {
  var t = Ve, r = Qe, n = ar, i = $e, o = null;
  if (0) var s;
  return function(c = i) {
    zn(t), tn(r), fo(n), ia(e), c !== null && (t.f & 16384) === 0 && Zr(c).activate();
  };
}
var bv = !1;
function Ul(e = !0) {
  bv = !1, ia(!1), zn(null), tn(null), fo(null), e && $e?.deactivate();
}
var _v = null;
function _d() {
  var e = Ve, t = e.b, r = Zr($e);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), Zr(r).decrement(e);
  };
}
function Zr(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function ms(e) {
  var t = 2 | Yr;
  return Ve !== null && (Ve.f |= So), {
    ctx: ar,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: vd,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: tr,
    wv: 0,
    parent: Ve,
    ac: null
  };
}
var ti = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function yv(e, t, r, n) {
  var i = vs(tr);
  i.f |= xc;
  var o = /* @__PURE__ */ new Set(), s = _v, l = s && $e, c = s && [];
  function u(f = !1) {
    var d = c;
    if (d !== null) {
      c = f ? null : [], f && (l = null);
      for (const m of d) m();
    }
  }
  return hg(() => {
    var f = Ve, d = ud();
    try {
      var m = e();
      if (m === tr) return;
      var h = Promise.resolve(m), p = Mr?.signal;
      h.then((T) => {
        Ul(), p?.aborted || d.resolve(T);
      }, (T) => {
        Ul(), !(p?.aborted || T === Wl && s === null) && d.reject(T === Wl ? ti : T);
      });
    } catch (T) {
      d.reject(T);
    }
    var w = $e, g = _d();
    w.async_deriveds?.get(f)?.reject(ti), o.add(d), (w.async_deriveds ??= /* @__PURE__ */ new Map()).set(f, d);
    const S = (T, k = void 0) => {
      if (c !== null && k !== ti && (l ??= w, Zr(w) !== Zr(l))) {
        c.push(() => {
          var _ = (f.f & 16384) !== 0 || (w.linked ? w.async_deriveds?.get(f) !== d : !Zr(w).linked);
          S(T, _ ? ti : k);
        });
        return;
      }
      if (g(), o.delete(d), k) {
        if (c !== null && l !== null && (o.size > 0 || k === ti) && Zr(l) === Zr(w) && Zr(w).async_deriveds?.get(f) === d) {
          l = null, u();
          return;
        } else if (k === ti) return;
      }
      var y = i.equals(T) && !k && (i.f & 8388608) === 0;
      Zr(w).capture(i, k ?? T, y, !!k), s !== null && (s.switch(w), s.continued.push(() => u(!0)), s = null), n?.(k), n = void 0;
    };
    d.promise.then(S, (T) => S(null, T || "unknown"));
  }), Ba(() => {
    n?.(ti), n = void 0;
    for (const f of o) f.reject(ti);
    c !== null && queueMicrotask(() => u(!0));
  }), i;
}
function kv(e) {
  return (st?.get(e) ?? e).v === tr;
}
// @__NO_SIDE_EFFECTS__
function ve(e) {
  const t = /* @__PURE__ */ ms(e);
  return Ud(t), t;
}
// @__NO_SIDE_EFFECTS__
function Pc(e) {
  const t = /* @__PURE__ */ ms(e);
  return t.equals = gd, t;
}
function Sv(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) xr(t[r]);
  }
}
function La(e) {
  var t = Ve, r = e.parent;
  if (!wn && r !== null && e.v !== tr && (r.f & 24576) !== 0)
    return Ym(), Is(e), e.v;
  zn(r);
  var n = Lv;
  try {
    return Sv(e), Jd(e);
  } finally {
    zn(t);
  }
}
function sa(e) {
  var t = e;
  if (Ga(t)) {
    var r = $t?.records, n = r?.get(t), i = n === void 0 ? null : Uc(t);
    if (n !== void 0 && _s(n.deps, n.dv, i)) {
      if (bi(i)) return;
      r.delete(t), Qd(t, n);
    } else La(t);
  }
}
function aa(e) {
  return e;
  var t, r, n, i, o, s, l, c, u;
}
function xv(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), Zc(t), t.fn !== null && (t.teardown = Um), Gc(t), Hc(t));
}
function yd(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && ys(t);
}
var vr = null, ji = null, $e = null, Fs = null, qt = null;
function ql(e) {
  qt = e;
}
function la(e) {
  var t = qt = {
    reverted_values: new Map(qt?.reverted_values),
    derived_cache: null,
    parent: qt
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function Mc(e, t) {
  for (var r = qt; r !== null; r = r.parent) {
    var n = r.reverted_values;
    if (t !== void 0) {
      var i = n.get(e);
      if (i === void 0 || i.v === Vo(e)) continue;
      n.set(t, {
        v: t.v,
        wv: Za(),
        e: !1,
        assigned: !1
      });
    }
    n.delete(e), r.derived_cache?.clear();
  }
}
var st = null;
function Vo(e) {
  return (st?.get(e) ?? e).v;
}
var ui = null, $t = null, Zl = null, Av = /* @__PURE__ */ new Set(), Iv = /* @__PURE__ */ new Set(), ts = !1, rs = null, ns = null, Lu = 0, Ys = 0;
function Nc() {
  return ++Ys;
}
var Ev = 1, ml = null, Fu = 0, Gl = [], ca = [];
function Tv(e) {
  for (let t = ca.length - 1; t >= 0; t--) e.wv >= ca[t] && Gl[t].push(e);
}
var Kn = class Vl {
  id = Ev++;
  started = !1;
  linked = !0;
  prev = null;
  next = null;
  async_deriveds = null;
  current = /* @__PURE__ */ new Map();
  previous = /* @__PURE__ */ new Map();
  records = null;
  folded = [];
  #t = null;
  #r = null;
  #e = null;
  #s = [];
  #i = null;
  #o = null;
  #n = [];
  #a = null;
  #l = null;
  is_fork = !1;
  merged = null;
  merge_requests = null;
  #h = !1;
  #f = !1;
  constructor() {
    ji === null ? vr = ji = this : (ji.next = this, this.prev = ji), ji = this;
  }
  #w() {
    return !1;
  }
  #d(t) {
    if (this.#a?.has(t)) return !0;
    if (this.#l?.has(t)) return !1;
    if ((t.f & 268435456) !== 0) return !0;
    for (var r = this.folded.length - 1; r >= 0; r--) {
      var n = this.folded[r];
      if (n.#a?.has(t)) return !0;
      if (n.#l?.has(t)) return !1;
    }
    return !1;
  }
  is_skipped(t) {
    for (var r = t; r !== null; r = r.parent) if (this.#d(r)) return !0;
    return !1;
  }
  is_blocked_by(t, r = null) {
    return !1;
    for (var n; n !== null && n !== r; n = n.parent)
      if (this.#d(n) || (n.f & 16512) === 128 && n.b.is_pending) return !1;
  }
  is_boundary_ready(t) {
    return !0;
    for (var r; r !== null; r = r.parent) if ((r.f & 24576) !== 0 || this.#d(r)) return !1;
    for (var n; n !== null; n = n.next)
      if (!(n !== this && !n.#h || n.#e === null)) {
        for (const i of n.#e.keys()) if (this.is_blocked_by(i, t)) return !1;
      }
  }
  skip_effect(t) {
    (this.#a ??= /* @__PURE__ */ new Set()).add(t), this.#l?.delete(t);
  }
  unskip_effect(t) {
    (this.#a?.delete(t) || !this.#l?.has(t) && (t.f & 268435456) !== 0) && this.revalidate_branch(t), (this.#l ??= /* @__PURE__ */ new Set()).add(t);
  }
  get has_skipped_branches() {
    return this.#a !== null && this.#a.size > 0;
  }
  unskip_new_effect(t) {
    (this.#l ??= /* @__PURE__ */ new Set()).add(t);
  }
  revalidate_branch(t) {
    for (var r = t.first; r !== null; r = r.next) {
      var n = r.f;
      (n & 24576) === 0 && !this.#d(r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, Fr), this.revalidate_branch(r));
    }
  }
  #m(t) {
    var r = [];
    for (const o of this.#n)
      if (!((o.f & 24576) !== 0 || (o.f & 6144) === 0)) {
        for (var n = o, i = !1; n.parent !== null; )
          if (n = n.parent, (n.f & 96) !== 0) {
            if (n.wv === t) {
              i = !0;
              break;
            }
            n.wv = t;
          }
        i || r.push(n);
      }
    return this.#n = [], r;
  }
  #c() {
    for (var t = this; t !== null; ) t = t.#b();
  }
  #b() {
    if ($e = Fs = this, this.#e !== null && this.#s.length > 0) {
      for (const T of this.#s) {
        var t = this.#e.get(T) ?? 0;
        t <= 1 ? this.#e.delete(T) : this.#e.set(T, t - 1);
      }
      this.#s.length = 0;
    }
    if (qt?.derived_cache?.clear(), this.started = !0, ml = this.id, this.#o !== null) {
      for (const [T, k] of this.#o) this.#k(T, k);
      this.#o.clear();
    }
    this.activate();
    for (var r = rs = [], n = [], i = ns = [], o = Fu + 1; this.#n.length > 0; ) {
      Lu++ > 1e3 && (this.#g(), Ov());
      var s = ++Fu, l = this.#m(s);
      Gl.push(l), ca.push(s);
      try {
        for (let T = 0; T < l.length; T++) {
          var c = l[T];
          (c.f & 16384) === 0 && this.#p(c, r, n, s);
        }
      } catch (T) {
        const k = this.#w();
        if (k)
          this.#u(n), this.#u(r), this.#u(this.#n), this.#u(i);
        else {
          for (const y of this.#n) Jt(y, 0);
          for (const y of i) Jt(y, 0);
        }
        this.#n = [];
        for (const y of l) xd(y, 0);
        throw k || this.discard(), T;
      } finally {
        Gl.pop(), ca.pop();
      }
      if (this.#n.length > 0) {
        for (const T of n) this.#n.push(T);
        for (const T of r) this.#n.push(T);
        n.length = 0, r.length = 0;
      }
    }
    if ($e = null, i.length > 0) {
      var u = Vl.ensure();
      for (const T of i) (T.f & 6144) !== 0 && u.schedule(T, Fr);
    }
    if (rs = null, ns = null, this.merge_requests !== null && this.merge_requests.size > 0) {
      const T = Array.from(this.merge_requests, Zr).filter((k) => k !== this && k.linked && !k.is_fork).sort((k, y) => k.id - y.id);
      if (this.merge_requests.clear(), T.length > 0) {
        this.#u(n), this.#u(r);
        for (var f = this, d = T.length; d--; ) {
          var m = T[d];
          m !== f && (m.#x(f), f = m);
        }
        return f;
      }
    }
    const h = this.#_();
    if (h)
      return this.#u(n), this.#u(r), h.#x(this), h;
    this.#I(!0), this.#A(this.#t);
    var p = js, w = ao;
    try {
      js = !0;
      var g = ju(n);
      ju(r, g);
    } finally {
      js = p, ao = w;
    }
    this.#i?.resolve();
    var S = $e;
    if (!this.#e?.size && (this.#n.length === 0 || S !== null) && this.#g(), S !== null && qt !== null)
      for (const [T, k] of qt.reverted_values) S.previous.get(T)?.wv !== k.wv && qt.reverted_values.delete(T);
    return S;
  }
  #v(t) {
    return;
    var r, n;
    for (const l of r) {
      var i;
      if (i !== null)
        for (const c of i) {
          var o = c.f;
          if ((o & 2) !== 0) {
            (o & 6144) === 0 && Jt(c, Fr), r.add(c);
            continue;
          }
          var s = c;
          n.has(s) || (n.add(s), (o & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, Fr));
        }
    }
  }
  #p(t, r, n, i) {
    t.wv = i - 1;
    for (var o = t.first; o !== null; ) {
      var s = o.f, l = (s & 96) !== 0;
      if (!(l && o.wv < i || (s & 139264) !== 0 || this.#d(o)) && o.fn !== null) {
        l ? (s & 64) !== 0 && (o.wv = i - 1) : (s & 4) !== 0 ? r.push(o) : (s & 1048576) !== 0 ? n.push(o) : Ga(o) && ys(o);
        var c = o.first;
        if (c !== null) {
          o = c;
          continue;
        }
      }
      for (; o !== null; ) {
        var u = o.next;
        if (u !== null) {
          o = u;
          break;
        }
        o = o.parent;
      }
    }
  }
  #_() {
    for (var t = this.prev; t !== null; t = t.prev) if (!t.is_fork && this.#S(t)) return t;
    return null;
  }
  #S(t) {
    for (const r of this.current.keys()) if (t.current.has(r)) return !0;
    return !1;
  }
  #x(t) {
    if (t.merge_requests !== null) {
      for (const i of t.merge_requests) (this.merge_requests ??= /* @__PURE__ */ new Set()).add(i);
      t.merge_requests.clear();
    }
    for (const [i, o] of t.current) {
      if (!this.previous.has(i)) {
        const s = t.previous.get(i);
        s && this.previous.set(i, s);
      }
      this.current.set(i, o);
    }
    for (const [i, o] of t.records ?? []) if ((i.f & 16) === 0) {
      var r = this.records?.get(i);
      (this.records ??= /* @__PURE__ */ new Map()).set(i, o), t.records?.delete(i), pa(i, r);
    }
    if (t.#s.length > 0) {
      for (const i of t.#s) this.#s.push(i);
      t.#s.length = 0;
    }
    if (t.#o !== null) {
      for (const [i, o] of t.#o) this.#y(i, o);
      t.#o.clear();
    }
    const n = () => t.discard();
    this.oncommit(n), this.ondiscard(n), t.merged = this, t.#g();
  }
  #y(t, r) {
    (r === 2048 || this.#o?.get(t) !== 2048) && (this.#o ??= /* @__PURE__ */ new Map()).set(t, r);
  }
  #u(t) {
    for (var r = 0; r < t.length; r += 1) {
      var n = t[r], i = n.f & (Yr | Fr);
      i !== 0 && (this.#y(n, n.dv === null ? Fr : i), Jt(n, 0));
    }
  }
  capture(t, r, n, i = !1, o = null) {
    var s = this.previous.get(t), l = Mv(this, t);
    s === void 0 && (s = l?.previous.get(t), s === void 0 && (t.v !== tr || (t.f & 4194306) === 0) && (s = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Jn) !== 0,
      assigned: (t.f & vi) !== 0
    }), s !== void 0 && this.previous.set(t, s)), wn ? Mc(t) : s !== void 0 && (qt?.reverted_values.set(t, s), qt?.derived_cache?.clear());
    var c = {
      v: r,
      wv: n ? t.wv : Za(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & xc) !== 0
    };
    this.current.set(t, c), js && (ao ??= /* @__PURE__ */ new Set()).add(t), st?.set(t, c), n && qa(), ui?.delete(t), !this.is_fork && l !== null && l.previous.set(t, c), !this.is_fork && !n && l === null && Nv(t, c), n || (Ys++, this.mark(t, Yr, o));
  }
  deactivate() {
    $e = Fs = $t = null;
  }
  flush() {
    var t = la(this.previous);
    try {
      this.#c();
    } finally {
      Lu = 0, Zl = null, rs = null, ns = null, qt = t.parent, this.deactivate();
    }
  }
  discard() {
    this.#A(this.#r), this.#g(), this.#i?.resolve();
  }
  #E() {
    return;
    for (let o = vr; o !== null; o = o.next)
      if (o !== this) {
        var t, r;
        for (const [s, l] of this.current) {
          var n = o.current.get(s);
          if (n !== void 0)
            if (t && l.v !== n.v && !n.async) o.current.set(s, l);
            else continue;
          r.push(s);
        }
        if (!(!o.started || o.current.size === 0)) {
          var i = !0;
          for (const s of o.current.keys()) if (!this.current.has(s)) {
            i = !1;
            break;
          }
          i && t ? o.discard() : r.length > 0 && (o.#v(r), Av.add(o));
        }
      }
  }
  commit_writes() {
  }
  increment(t) {
  }
  decrement(t) {
  }
  oncommit(t) {
    (this.#t ??= /* @__PURE__ */ new Map()).set(t, fi?.size ? fi : null);
  }
  ondiscard(t) {
    (this.#r ??= /* @__PURE__ */ new Map()).set(t, fi?.size ? fi : null);
  }
  #A(t) {
    t === null || t.size === 0 || (Ti(() => {
      for (const [n, i] of t) {
        if (i === null) {
          n(this);
          continue;
        }
        var r = la();
        for (const [o, s] of i) r.reverted_values.has(o) && r.reverted_values.set(o, s);
        try {
          n(this);
        } finally {
          qt = r.parent;
        }
      }
    }), t.clear());
  }
  settled() {
    return (this.#i ??= ud()).promise;
  }
  static ensure() {
    if ($e === null) {
      const t = $e = new Vl();
      Fs === null && !ts && Zn(() => {
        t.started || t.flush();
      });
    }
    return $e;
  }
  activate() {
    $e = this, $t = this, ml !== this.id && (ml = null);
  }
  with_view(t) {
    return $t === this ? t() : Dv(() => (this.activate(), t()));
  }
  get_record(t) {
    var r = this.records?.get(t);
    return r;
    var n;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null)
      for (var o = xo(), s = i.length, l = 0; l < s; l++) {
        var c = i[l], u = c.f;
        if (!(!o && c === Ve)) {
          var f = (u & Yr) === 0;
          if (ug && (u & 131072) !== 0) {
            if (!this.is_fork) {
              f && Jt(c, r);
              var d = c;
              ua.size === 0 && Zn(zv), ua.set(d, this);
            }
          } else if ((u & 2) !== 0) {
            f && Jt(c, r);
            var m = c;
            ui?.delete(m), m.mv !== Ys && (m.mv = Ys, this.mark(m, Fr, n));
          } else if (f) {
            var h = c;
            (u & 16) !== 0 && Un !== null && (Jt(h, r), Un.add(h)), n !== null ? (Jt(h, r), n.push(h)) : this.schedule(h, r);
          }
        }
      }
  }
  schedule(t, r) {
    if (Zl = t, Fs === this || !this.started && !this.is_fork && t === Qe) {
      this.#k(t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && $t === null) {
      this.#k(t, r);
      return;
    }
    (t.f & 2097152) === 0 && (r = Fr), this.#y(t, r);
  }
  #k(t, r) {
    (t.f & 2048) === 0 && Jt(t, r), this.#n.push(t);
  }
  #I(t = !1) {
    var r = this.records;
    if (r !== null) {
      this.records = null;
      for (const [i, o] of r) {
        if ((i.f & 16386) === 0) {
          var n = !1;
          t && !n && Qd(i, o), Eg(i);
        }
        pa(i, o);
      }
    }
  }
  #T() {
    return;
    var t, r;
  }
  #g() {
    if (this.linked) {
      var t = this.prev, r = this.next;
      t === null ? vr = r : t.next = r, r === null ? ji = t : r.prev = t, this.linked = !1, this.#I();
    }
  }
};
function zc(e) {
  return kd(e);
}
function kd(e) {
  var t = ts, r = $t !== $e ? $t : null;
  ts = !0;
  try {
    var n;
    for (e && (kd(), n = e()); ; ) {
      if (dv(), $e === null) return n;
      $e.flush();
    }
  } finally {
    ts = t, $t = r;
  }
}
function Ov() {
  if (0) {
    var e;
    for (const r of $e.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    ov();
  } catch (r) {
    En(r, Zl);
  }
}
var js = !1, ao = null, Un = null, fi = null;
function Pv(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function ju(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && !$e?.is_skipped(i) && !Pv(i) && Ga(i)) {
      Un = /* @__PURE__ */ new Set();
      var o = bs;
      if (ys(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Wa(i), Un?.size > 0) {
        var s = qt;
        t !== null && la(t);
        var l = fi;
        fi = new Map(t);
        try {
          for (const u of Un) {
            if ((u.f & 24576) !== 0 || $e?.is_skipped(u)) continue;
            const f = [u];
            let d = u.parent;
            for (; d !== null; )
              Un.has(d) && (Un.delete(d), f.push(d)), d = d.parent;
            for (let m = f.length - 1; m >= 0; m--) {
              const h = f[m];
              (h.f & 24576) !== 0 || $e?.is_skipped(h) || ys(h);
            }
          }
        } finally {
          fi = l, Un?.clear(), qt = s;
        }
      }
      if (bs !== o && $e !== null && ao !== null) for (const u of ao) {
        var c = $e.current.get(u);
        c !== void 0 && c.wv > o && (t ??= /* @__PURE__ */ new Map()).set(u, c);
      }
    }
    ao?.clear();
  }
  return Un = null, t;
}
function Mv(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function Nv(e, t) {
  qa(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Jn : e.f & ~Jn, (e.f & 2) !== 0 && (e.f |= vi, Is(e));
}
var ua = /* @__PURE__ */ new Map(), Sd = !1, Hu = null;
function zv() {
  zc(() => {
    const t = ua;
    ua = /* @__PURE__ */ new Map();
    for (const [r, n] of t) {
      const i = Cv.get(r);
      (r.f & 16384) === 0 && ((r.f & 10240) === 0 && ((r.f & 4096) === 0 && Jt(r, Fr), Ga(r) === !1) || jv(i));
    }
  });
}
var Cv = /* @__PURE__ */ new WeakMap(), Fa = !1;
function Dv(e) {
  var t = st, r = ui, n = $t;
  $t = null;
  try {
    return e();
  } finally {
    $t = n;
  }
}
function xd(e, t) {
  if (!(t !== 0 && (e.f & 32) !== 0 && e.wv < t)) {
    Jt(e, 0);
    for (var r = e.first; r !== null; )
      xd(r, t), r = r.next;
  }
}
function $u(e, t) {
  return e.label = t, Rv(e.v, t), e;
}
function Rv(e, t) {
  var r;
  try {
    r = e?.[Vm];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var Lv = /* @__PURE__ */ new Set();
function vs(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: vd,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function W(e, t) {
  const r = vs(e, t);
  return Ud(r), r;
}
// @__NO_SIDE_EFFECTS__
function Ad(e, t = !1, r = !0) {
  const n = vs(e);
  return t || (n.equals = gd), n;
}
function is(e) {
  if (Qe !== null) {
    var t = Hu && Qe === Hu ? Zm : Qe.f;
    ((t & 131072) !== 0 || !Pn && (t & 4194322) !== 0) && xo() && (Mn === null || !Mn.has(e)) && uv();
  }
}
function b(e, t, r = !1) {
  return is(e), ai(e, t, r);
}
function ai(e, t, r = !1) {
  let n = r ? je(t) : t;
  return gs(e, n, ns);
}
function Fv(e, t) {
  return is(e), gs(e, t, ns);
}
function gs(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = st?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var o = Kn.ensure();
    (e.f & 67110914) === 2050 && La(e), o.capture(e, t, n, !1, r), xo() && Ve !== null && (Ve.f & 6240) === 0 && wg(e);
  } else wn && Mc(e);
  return t;
}
function jv(e) {
  Fv(e, e.v + 1);
}
function Bu(e) {
  ai(e, e.v + 1);
}
var Hv = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function Wu(e) {
  return ((wn && !Fa && e.wv <= Ua ? qt?.reverted_values.get(e) : void 0) ?? st?.get(e) ?? e).v;
}
function je(e) {
  if (typeof e != "object" || e === null || qi in e || hd in e) return e;
  const t = cd(e);
  if (t !== Du && t !== Bm) return e;
  var r = /* @__PURE__ */ new Map(), n = ro(e), i = /* @__PURE__ */ W(0), o = null, s = Zi, l = (h) => {
    if (Zi === s) return h();
    var p = Qe, w = Zi;
    tn(null), Gu(s);
    var g = h();
    return tn(p), Gu(w), g;
  }, c = e;
  n && r.set("length", /* @__PURE__ */ W(e.length, o));
  var u = "";
  let f = !1;
  function d(h) {
    if (!f) {
      f = !0, u = h, $u(i, `${u} version`);
      for (const [p, w] of r) $u(w, $v(u, p));
      f = !1;
    }
  }
  var m = (h, p) => l(() => {
    var w = p?.writable ? p.value : tr, g = /* @__PURE__ */ W(w, o);
    try {
      g.v = je(w);
    } catch {
    }
    return g;
  });
  return new Proxy(c, {
    defineProperty(h, p, w) {
      (!("value" in w) || w.configurable === !1 || w.enumerable === !1 || w.writable === !1) && lv(), is(i);
      var g = r.get(p);
      return g === void 0 ? l(() => {
        var S = /* @__PURE__ */ W(w.value, o);
        return r.set(p, S), S;
      }) : ai(g, w.value, !0), !0;
    },
    deleteProperty(h, p) {
      is(i);
      var w = r.get(p);
      if (w === void 0) {
        var g = An(h, p);
        if (g === void 0) return !0;
        w = m(p, g), r.set(p, w);
      } else if (Vo(w) === tr)
        return wn && Mc(w, i), !0;
      return ai(w, tr), Bu(i), !0;
    },
    get(h, p, w) {
      if (p === qi) return e;
      var g = r.get(p);
      if (g === void 0) {
        var S = p in h, T = S ? An(h, p) : void 0;
        (!S || T?.writable || !T && Qe !== null) && (g = l(() => {
          var y = T ? je(h[p]) : tr, _ = /* @__PURE__ */ W(y, o);
          return _;
        }), r.set(p, g));
      }
      if (g !== void 0) {
        var k = a(g);
        return k !== tr ? k : Reflect.get(t, p, w);
      }
      return Reflect.get(h, p, w);
    },
    getOwnPropertyDescriptor(h, p) {
      this.has?.(h, p);
      var w = Reflect.getOwnPropertyDescriptor(h, p), g = r.get(p);
      if (g === void 0 && w === void 0 && Qe !== null && (g = m(p, w), r.set(p, g)), g !== void 0) {
        var S = a(g);
        if (S === tr) return;
        if (w && "value" in w) w.value = S;
        else return {
          enumerable: !0,
          configurable: !0,
          value: S,
          writable: !0
        };
      }
      return w;
    },
    has(h, p) {
      if (p === qi) return !0;
      var w = r.get(p), g = w === void 0 && Reflect.has(h, p);
      return w !== void 0 || (Ve !== null || Qe !== null) && (!g || An(h, p)?.writable) ? (w === void 0 && (w = l(() => {
        var S = g ? je(h[p]) : tr, T = /* @__PURE__ */ W(S, o);
        return T;
      }), r.set(p, w)), a(w) !== tr || p in t) : g;
    },
    set(h, p, w, g) {
      is(i);
      var S = r.get(p), T = An(h, p), k = S === void 0 ? T !== void 0 : Vo(S) !== tr;
      if (!k && T === void 0 && p in h && (!(An(t, p) ?? An(Du, p))?.writable || !Fl(h)))
        return !0;
      if (n && p === "length") for (var y = w; y < Vo(S); y += 1) {
        var _ = r.get(y + "");
        _ === void 0 && y in h && (_ = m(y + "", An(h, y)), r.set(y + "", _)), _ !== void 0 && ai(_, tr);
      }
      if (S === void 0)
        (!k || T?.writable) && (S = m(p, T), ai(S, je(w)), r.set(p, S));
      else {
        var E = l(() => je(w));
        ai(S, E);
      }
      if (T?.set && T.set.call(g, w), !k) {
        if (n && typeof p == "string") {
          var I = r.get("length"), C = Number(p);
          Number.isInteger(C) && C >= Vo(I) && ai(I, C + 1);
        }
        Bu(i);
      }
      return !0;
    },
    ownKeys(h) {
      a(i);
      var p = Reflect.ownKeys(h).filter((S) => {
        var T = r.get(S);
        return T === void 0 || Wu(T) !== tr;
      });
      for (var [w, g] of r) Wu(g) !== tr && !Wm.call(h, w) && p.push(w);
      return p;
    },
    setPrototypeOf() {
      cv();
    }
  });
}
function $v(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : Hv.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
function fa(e) {
  try {
    if (e !== null && typeof e == "object" && qi in e) return e[qi];
  } catch {
  }
  return e;
}
function Id(e, t) {
  return Object.is(fa(e), fa(t));
}
var Uu, Bv, Ed = wd, Td = wd;
function Wv() {
  if (Uu === void 0) {
    Uu = window, Bv = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Ed = An(t, "firstChild").get, Td = An(t, "nextSibling").get, Fl(e) && (e[Hl] = void 0, e[md] = null, e[$l] = void 0, e.__e = void 0), Fl(r) && (r[Bl] = void 0);
  }
}
function Uv(e) {
  return de ? de.createText(e) : document.createTextNode(e);
}
function ws() {
  return de ? de.createText("") : document.createTextNode("");
}
function wi() {
  return de ? de.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Nn(e) {
  return de ? de.getFirstChild(e) : Ed.call(e);
}
// @__NO_SIDE_EFFECTS__
function Qr(e) {
  return de ? de.getNextSibling(e) : Td.call(e);
}
function A(e, t) {
  if (!Ce) return /* @__PURE__ */ Nn(e);
  var r = /* @__PURE__ */ Nn(Xe);
  if (r === null) r = en(Xe, ws());
  else if (t && rn(r) !== 3) {
    var n = ws();
    return Ii(r, n), fr(n), n;
  }
  return t && ja(r), fr(r), r;
}
function Tt(e, t = !1) {
  if (!Ce) {
    var r = /* @__PURE__ */ Nn(e);
    return Zv(r) && Ei(r) === "" ? /* @__PURE__ */ Qr(r) : r;
  }
  if (t) {
    if (rn(Xe) !== 3) {
      var n = ws();
      return Xe && Ii(Xe, n), fr(n), n;
    }
    ja(Xe);
  }
  return Xe;
}
function D(e, t = !1) {
  if (!Ce) return /* @__PURE__ */ Nn(e);
  var r = A(e, t);
  return x(e), r;
}
function v(e, t = 1, r = !1) {
  let n = Ce ? Xe : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ Qr(n);
  if (!Ce) return n;
  if (r) {
    if (rn(n) !== 3) {
      var o = ws();
      return n === null ? i && Gv(i, o) : Ii(n, o), fr(o), o;
    }
    ja(n);
  }
  return fr(n), n;
}
function Cc(e) {
  if (de) {
    for (var t = de.getFirstChild(e); t !== null; ) {
      var r = de.getNextSibling(t);
      de.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function Od() {
  return fi === null ? !1 : (Ve.f & dd) !== 0;
}
function Pd(e, t, r) {
  return de ? de.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function Yi() {
  return de ? de.createFragment() : document.createDocumentFragment();
}
function qv(e = "") {
  return de ? de.createComment(e) : document.createComment(e);
}
function Dc(e, t, r = "") {
  if (de) {
    de.setAttribute(e, t, r);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function ja(e) {
  if (de || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && rn(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Zv(e) {
  return de ? !!e && rn(e) === 8 : e instanceof Comment;
}
function rn(e) {
  if (e != null) {
    if (de) {
      const t = de.getNodeType(e);
      return Jm[t];
    }
    return e.nodeType;
  }
}
function Rc(e) {
  return de ? "" : e.nodeName;
}
function Md(e) {
  return de ? de.getLastChild(e) : e.lastChild;
}
function Lc(e) {
  return de ? de.getParent(e) : e.parentNode;
}
function en(e, t) {
  return de ? (de.insert(e, t, null), t) : e.appendChild(t);
}
function Ii(e, t) {
  if (de) {
    var r = de.getParent(e);
    de.insert(r, t, e);
    return;
  }
  e.before(t);
}
function Gv(e, t) {
  if (de) {
    var r = de.getParent(e), n = de.getNextSibling(e);
    de.insert(r, t, n);
    return;
  }
  e.after(t);
}
function Ha(e) {
  if (de) {
    de.remove(e);
    return;
  }
  e.remove();
}
function Vv(e, t) {
  return de ? (de.remove(t), t) : e.removeChild(t);
}
function Kv(e, t) {
  if (de) {
    de.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Ei(e) {
  return de ? de.getText(e) : e.nodeValue;
}
function Fc(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function Jv(e, t) {
  if (de) {
    Fc(de, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function Yv(e, t) {
  if (de) {
    Fc(de, e, "checked", t);
    return;
  }
  e.checked = t;
}
function $a(e, t) {
  return de ? de.getAttribute(e, t) : e.getAttribute(t);
}
function ho(e, t) {
  if (de) {
    de.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function Kl(e, t) {
  return de ? de.hasAttribute(e, t) : e.hasAttribute(t);
}
function Xv(e, t) {
  de && Tc({ operation: "innerHTML" }), e.innerHTML = t;
}
function Qv(e, t) {
  return de && Tc({ operation: "importNode" }), document.importNode(e, t);
}
function Nd(e, t, r, n) {
  if (de) {
    de.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function eg(e, t, r, n) {
  if (de) {
    de.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function tg(e, t) {
  return de && Tc({ operation: "dispatchEvent" }), e.dispatchEvent(t);
}
function rg(e, t, r, n) {
  e.style.setProperty(t, r, n);
}
function ng(e, t) {
  e.style.removeProperty(t);
}
function ig(e, t) {
  if (de) {
    de.setAttribute(e, "style", t);
    return;
  }
  e.style.cssText = t;
}
function og(e, t, r) {
  e.classList.toggle(t, r);
}
function sg(e) {
  var t = Ve;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  En(e, t);
}
function En(e, t) {
  if (e === gi) throw e;
  if (!(t !== null && (t.f & 16384) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & 128) !== 0 && (t.f & 33570816) === 0) {
        if ((t.f & 32768) === 0) throw e;
        try {
          t.b.error(e);
          return;
        } catch (r) {
          e = r;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
function ag(e) {
  Ve === null && (Qe === null && iv({ rune: e }), nv()), wn && rv({ rune: e });
}
function lg(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Dn(e, t) {
  var r = Ve;
  r !== null && (r.f & 8192) !== 0 && (e |= Sc);
  var n = {
    ctx: ar,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | Yr | 512,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: r,
    b: r && r.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null,
    r: de
  }, i = n;
  if ((e & 4) !== 0)
    rs !== null ? rs.push(n) : Kn.ensure().schedule(n, Yr);
  else if (t !== null) {
    try {
      ys(n);
    } catch (s) {
      throw xr(n), s;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= Da));
  }
  if (i !== null && (i.parent = r, r !== null && lg(i, r), Qe !== null && (Qe.f & 2) !== 0 && (e & 64) === 0)) {
    var o = Qe;
    (o.effects ??= []).push(i);
  }
  return n;
}
function cg() {
  return Qe !== null && !Pn;
}
function Ba(e) {
  const t = Dn(0, null);
  return Jt(t, 0), t.teardown = e, t;
}
function dr(e) {
  ag("$effect");
  var t = Ve.f;
  if (!Qe && (t & 32) !== 0 && ar !== null && !ar.i) {
    var r = ar;
    (r.e ??= []).push(e);
  } else return zd(e);
}
function zd(e) {
  return Dn(4, e);
}
var ug = !1;
function fg(e) {
  Kn.ensure();
  const t = Dn(64 | So, e);
  return () => {
    xr(t);
  };
}
function dg(e) {
  Kn.ensure();
  const t = Dn(64 | So, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? po(t, () => {
      xr(t), n(void 0);
    }) : (xr(t), n(void 0));
  });
}
function Cd(e) {
  return Dn(4, e);
}
function hg(e) {
  return Dn(xc | So, e);
}
function jc(e, t = 0) {
  return Dn(t, e);
}
function U(e, t = [], r = [], n = []) {
  gv(n, t, r, (i) => {
    Dn(0, () => {
      e(...i.map(a));
    });
  });
}
function Ao(e, t = 0) {
  var r = Dn(16 | t, e);
  return r;
}
function Pr(e) {
  return Dn(32 | So, e);
}
function Dd(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = wn, n = Ua, i = qt, o = Qe;
    Zu(!0), tn(null);
    try {
      t.call(null);
    } catch (s) {
      En(s, e.parent);
    } finally {
      Zu(r, n), ql(i), tn(o);
    }
  }
}
function Hc(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    Zc(n);
    var i = n.next;
    (n.f & 64) !== 0 ? (r !== null && Wa(n), Rd(n)) : xr(n, t), n = i;
  }
}
function pg(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 64) !== 0 ? (Wa(t), Rd(t)) : (t.f & 32) === 0 && xr(t), t = r;
  }
}
function Rd(e) {
  e.parent = e.prev = e.next = null, Tv(e);
}
function xr(e, t = !0) {
  var r = !1, n = null;
  t && e.nodes !== null && e.nodes.end !== null && (Ld(e.nodes.start, e.nodes.end), r = !0), e.f |= jl, Hc(e, t && !r), Gc(e);
  var i = e.nodes && e.nodes.t;
  if (i !== null) for (const s of i) s.stop();
  Dd(e), e.f ^= jl, e.f |= fd;
  var o = e.parent;
  o !== null && o.first !== null && Wa(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Ld(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Qr(e);
    Ha(e), e = r;
  }
}
function Wa(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function po(e, t, r = !0) {
  var n = [];
  e.f |= 256, Fd(e, n, !0);
  var i = () => {
    r && xr(e), t && t();
  }, o = n.length;
  if (o > 0) {
    var s = qt, l = () => {
      if (!--o) {
        var u = qt;
        try {
          s && (s.derived_cache?.clear(), ql(s)), i();
        } finally {
          s && ql(u);
        }
      }
    };
    for (var c of n) c.out(l);
  } else i();
}
function Fd(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= Sc;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const l of n) (l.is_global || r) && t.push(l);
    for (var i = e.first; i !== null; ) {
      var o = i.next;
      if ((i.f & 268435520) === 0) {
        var s = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        Fd(i, t, s ? r : !1);
      }
      i = o;
    }
  }
}
function di(e) {
  if ((e.f & 8448) !== 0) {
    var t = (e.f & Vn) === 0;
    t && (e.f &= -257), jd(e, !0, t);
  }
}
function jd(e, t, r) {
  e.f &= ~Sc;
  var n = !1;
  ((e.f & 6144) !== 0 || n) && Kn.ensure().schedule(e, Fr);
  for (var i = e.first; i !== null; ) {
    var o = i.next, s = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
    (i.f & 268435776) === 0 && jd(i, s ? t : !1, r), i = o;
  }
  var l = e.nodes && e.nodes.t;
  if (r && l !== null)
    for (const c of l) (c.is_global || t) && c.in();
}
function $c(e, t) {
  if (e.nodes)
    for (var r = null, n = e.nodes.start, i = e.nodes.end; n !== null; ) {
      var o = n === i ? null : /* @__PURE__ */ Qr(n);
      en(t, n), n = o;
    }
}
var mg = null;
function vg(e) {
  Ce && /* @__PURE__ */ Nn(e) !== null && Cc(e);
}
var qu = !1;
function Hd() {
  qu || (qu = !0, Nd(document, "reset", (e) => {
    if (!(e.target instanceof HTMLFormElement)) return;
    const t = e.target;
    Promise.resolve().then(function r() {
      if (e.eventPhase !== Event.NONE) {
        setTimeout(r);
        return;
      }
      if (!e.defaultPrevented) {
        var n = Reflect.get(HTMLFormElement.prototype, "elements", t);
        for (const i of n) i[es]?.();
      }
    });
  }, { capture: !0 }));
}
function da(e) {
  var t = Qe, r = Ve;
  tn(null), zn(null);
  try {
    return e();
  } finally {
    tn(t), zn(r);
  }
}
function $d(e, t, r, n = r) {
  e.addEventListener(t, () => da(r));
  const i = e[es];
  i ? e[es] = () => {
    i(), n(!0);
  } : e[es] = () => n(!0), Hd();
}
function Bd(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || fa(r) === t) : e.includes(t);
}
function gg(e, t) {
  if (ro(e) && t.some((s) => s !== null && typeof s == "object")) {
    var r = /* @__PURE__ */ new Map();
    for (var n of e) {
      var i = fa(n);
      i !== n && r.set(i, n);
    }
    for (var o = 0; o < t.length; o++) t[o] = r.get(t[o]) ?? t[o];
  }
  return je(t);
}
var wn = !1, Ua = 0;
function Zu(e, t = bs) {
  wn = e, Ua = t;
}
var Wd = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, Qe = null, Xs = null, Pn = !1;
function tn(e) {
  Qe = e;
}
var Ve = null;
function zn(e) {
  Ve = e;
}
var Mn = null;
function Ud(e) {
  Qe !== null && ((Qe.f & 2097152) !== 0 || (Qe.f & 2) !== 0) && (Mn ??= /* @__PURE__ */ new Set()).add(e);
}
var Ht = null, os = null, Sn = null;
function wg(e) {
  Xs !== null && (Sn ??= []).push(e);
}
var bs = 1, qd = [], Vr = 1, lo = 1;
function Bc() {
  return lo - Vr - (Ht === null ? 0 : Ht.length);
}
var bg = 0, Zi = 0;
function Gu(e) {
  Zi = e;
}
var hi = 0, pi = null, ha = 0, Jl = 0;
function qa() {
  (hi !== 0 || st !== null) && (pi?.clear(), Jl++, ha = Nc());
}
function _g() {
  hi = 0, pi = null;
}
function yg(e) {
  if (pi !== null) {
    var t = pi.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Za(e = !1) {
  return e || qa(), ++bs;
}
function Zd(e) {
  return st === null ? (sa(e), e.wv) : (e.f & 2) !== 0 ? aa(e).wv : (st.get(e) ?? e).wv;
}
function _s(e, t, r = null) {
  if (e !== null) {
    hi !== 0 && st !== null && (hi += t.length, hi > 1e5 && (pi ??= /* @__PURE__ */ new Map()));
    for (var n = 0; n < t.length; n++) {
      var i = Zd(e[n]);
      if (bi(r)) return !0;
      if (i !== t[n]) return !1;
    }
  }
  return !0;
}
function Wc(e, t, r = null, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    if (bi(r)) return !1;
    var o = e[i];
    if ((o.f & 2) === 0) {
      if (Zd(o) > t) return !0;
      continue;
    }
    var s = o;
    if (st === null ? sa(o) : s = aa(o), bi(r)) return !1;
    if (s.wv > t) {
      if (s === o ? (o.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(s)) continue;
      if (Wc(s.deps, t, r, n)) return !0;
      n.add(s);
    }
  }
  return !1;
}
function Gd(e) {
  return (e.f & 4194320) !== 0 && $t?.get_record(e) || e;
}
function Uc(e) {
  var t = (e.f & 2) !== 0 ? e.parent : e;
  return bi(t) ? null : t;
}
function bi(e) {
  return e !== null && (e.f & 16384) !== 0;
}
function Ga(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67110912) === 2048) return !0;
  var r = Uc(e);
  if ((t & 67108864) !== 0) {
    if (Wc(e.deps, e.wv, r)) return !0;
  } else {
    var n = Gd(e), i = n.deps, o = n.dv;
    if (o === null) return !0;
    if (hi !== 0 && (t & 514) === 2 && st === null) {
      var s = e, l = ha;
      if (s.mv === l) return !1;
      if (!_s(i, o, r)) return !0;
      l === ha && !bi(r) && (s.mv = l);
    } else if (!_s(i, o, r)) return !0;
  }
  return bi(r) || (t & 512) !== 0 && Jt(e, 0), !1;
}
function Vd(e, t, r, n = Yr) {
  var i = e.reactions;
  if (i !== null && !(Mn !== null && Mn.has(e)))
    for (var o = 0; o < i.length; o++) {
      var s = i[o];
      if ((s.f & 2) !== 0) {
        var l = s;
        if (l.mv === r) continue;
        l.mv = r, Vd(l, t, r, Fr);
      } else t === s && Kn.ensure().schedule(t, n);
    }
}
var Mr = null, mn = !1;
function _i(e) {
  mn && e && da(() => e.abort(Wl));
}
function pa(e, t, r = !1) {
  if (!(!mn || !t?.ac)) {
    for (var n = vr; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === $t || qc($e, n)))) return;
    _i(t.ac), t.ac = null;
  }
}
function kg(e, t) {
  var r = $e, n = (t & 2) !== 0;
  if (!(n && wn && !Fa)) {
    var i = r === null || !r.is_fork;
    pa(e, $t?.records?.get(e), !0), (n ? st === null || i && Sg(e) : i) && _i(e.ac);
    for (var o = vr; o !== null; o = o.next) qc(r, o) && pa(e, o.records?.get(e), !0);
  }
}
function Kd(e) {
  _i(e.ac), e.ac = Mr;
}
function Sg({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function qc(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (st === null || t.previous.size === 0 || e.folded.includes(t));
}
function Zc(e) {
  if (!mn || (e.f & 134217728) === 0) return !1;
  e.f ^= Gm, _i(e.ac), e.ac = null;
  for (var t = vr; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (_i(r.ac), r.ac = null);
  }
  return !0;
}
function xg(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : $t !== null && $t === $e;
}
function Jd(e) {
  const t = $e;
  var r = Ht, n = Vr, i = os, o = Sn, s = Qe, l = Xs, c = Mn, u = ar, f = Pn, d = Zi, m = e.f, h = e.deps;
  Vr = lo, Ht = null, os = null, Sn = null, Qe = (m & 96) === 0 ? e : null, Mn = null, Xs = e, fo(e.ctx), Pn = !1, Zi = ++bg;
  var p = Mr;
  Mr = null, mn && (m & 134217728) !== 0 && kg(e, m);
  try {
    e.f |= Ru;
    var w = (0, e.fn)();
    if (e.f |= dd, Ku(e, m, w, !1), Sn !== null && xo() && !Pn && lo > Vr && (e.f & 6146) === 0)
      for (var g = Nc(), S = 0; S < Sn.length; S++) Vd(Sn[S], e, g);
    return Sn !== null && s !== null && s === l && s !== e && (o === null ? o = Sn : o.push(...Sn)), w;
  } catch (y) {
    var T = y;
    try {
      if (Sd && (m & 2) !== 0) throw y;
      T = sg(y);
    } finally {
      Ku(e, m, T, T === y);
    }
    return T;
  } finally {
    var k = Mr?.signal;
    mn && t !== null && k !== void 0 && k.addEventListener("abort", () => {
      if ($e !== null) {
        const y = Zr(t);
        y !== $e && y.linked && !y.is_fork && ($e.merge_requests ??= /* @__PURE__ */ new Set()).add(y);
      }
    }), Ht !== null && Vu(Ht, Ht.length), h !== null && Vu(h, Bc()), e.f ^= Ru, lo = Vr, Vr = n, Ht = r, os = i, Sn = o, Qe = s, Xs = l, Mn = c, fo(u), Pn = f, Zi = d, Mr = p;
  }
}
function Vu(e, t) {
  if (Vr === 1) for (let r = 0; r < t; r++) e[r].rv = 0;
  else for (let r = t - 1; r >= 0; r--) e[r].rv = qd.pop();
}
function Ku(e, t, r, n) {
  var i = e.deps, o = lo - Vr, s = e.dv;
  if ((e.f & 16384) !== 0) {
    _i(Mr);
    return;
  }
  if (mn && Mr !== null && (e.f & 134217728) === 0 && (_i(Mr), Mr = null), (t & 2) !== 0 && wn && !Fa) {
    Og(i, o, t, r, n);
    return;
  }
  if ((t & 2) !== 0 && st === null && vr !== null && vr.next !== null && Xd(e, t), Ht === null && st === null && s !== null && o === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var l = 0; l < o; l++) s[l] = i[l].wv;
    s.length !== o && (s.length = o), (t & 2) !== 0 && Yd(e, r, n), mn && (e.ac || Mr) && Kd(e);
    return;
  }
  Ag(e, t, o, r, n);
}
function Yd(e, t, r) {
  if (Sd && r) {
    e.dv = null, Jt(e, Yr);
    return;
  }
  var n = e.f & ~vi;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Za(!0), n = r ? n | Jn : n & ~Jn), e.f = n, Is(e);
}
function Ag(e, t, r, n, i) {
  var o = xg(t), s = e.deps, l = s, c = Bc();
  (Ht !== null || c !== s?.length) && (l = c === 0 ? Ht : s.slice(0, c).concat(Ht ?? []));
  var u = (!o && st === null ? e.dv : os) ?? [];
  if (st === null) for (var f = 0; f < r; f++) u[f] = l[f].wv;
  else for (f = 0; f < r; f++) {
    var d = l[f];
    (d.f & 2) === 0 ? u[f] = (st.get(d) ?? d).wv : u[f] ??= -1;
  }
  if (st !== null && (t & 2) !== 0) {
    var m = e, h = st.get(m);
    for (o = h !== void 0 && h.wv !== m.wv, f = 0; !o && f < r; f++)
      d = l[f], o = u[f] !== d.wv || (d.f & 6144) !== 0;
    o || Xd(m, t);
  }
  u.length !== r && (u.length = r);
  var p = o || eh(e), w = cg() && (e.f & 512) !== 0, g = e.edges;
  if (o && g !== null) {
    if (Ht !== null) {
      e.edges = g = g.slice();
      for (d of Ht) ko.call(g, d) || (g.push(d), w && (d.reactions ??= []).push(e));
    }
  } else if (!p && g === s) {
    if (g !== null) for (f = c; f < g.length; f++) ma(e, g[f]);
    if (w && Ht !== null) for (d of Ht) (d.reactions ??= []).push(e);
    e.edges = l;
  } else {
    var S = new Set(l);
    if (p) for (var T = vr; T !== null; T = T.next) for (d of T.records?.get(e)?.deps ?? []) S.add(d);
    var k = p ? Array.from(S) : l;
    for (d of g ?? []) S.delete(d) || ma(e, d);
    if (w) for (d of S) (d.reactions ??= []).push(e);
    e.edges = k;
  }
  if (o) {
    var y = $t;
    (y.records ??= /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: l,
      dv: u,
      v: n,
      e: i,
      wv: Ig(e, y, n, i),
      ac: Mr
    } : {
      deps: l,
      dv: u,
      ac: Mr
    });
  } else
    e.deps = l, e.dv = u, mn && (e.ac || Mr) && Kd(e), (t & 2) !== 0 && (Yd(e, n, i), $t?.records?.delete(e));
}
function Xd(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = mn ? e.ac : null, o = i !== null && $e !== null && $e.is_fork && !i.signal.aborted, s = vr; s !== null; s = s.next) s !== $t && !s.records?.has(e) && (i === null || o || qc($e, s)) && (n ??= {
      deps: e.deps,
      dv: r.slice(),
      v: e.v,
      wv: e.wv,
      e: (t & Jn) !== 0
    }, (s.records ??= /* @__PURE__ */ new Map()).set(e, n));
    o && n !== void 0 && (n.ac = i, e.ac = null);
  }
}
function Ig(e, t, r, n) {
  return e.wv;
  if (!n) {
    var i;
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
}
function Qd(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | Jn : r.f & ~Jn) & ~vi, Is(r);
  }
  mn && _i(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function eh(e) {
  for (var t = vr; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Eg(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || eh(e))) {
    for (var n of t) (r === null || !ko.call(r, n)) && ma(e, n);
    e.edges = r;
  }
}
function th(e, t) {
  var r = e.reactions ??= [];
  ko.call(r, t) || r.push(t);
}
function ma(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Hm.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (Ht === null || !ko.call(Ht, t))) {
    var o = t;
    if ((o.f & 512) !== 0 && (o.f ^= 512, ui?.delete(o)), o.v !== tr && Is(o), mn && Zc(o)) {
      qa(), Jt(o, Yr), o.dv = null;
      for (var s = vr; s !== null; s = s.next) s.records?.delete(o);
      ui?.delete(o);
    }
    xv(o), Gc(o);
  }
}
function Gc(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) ma(e, t[r]);
}
function ys(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    Jt(e, 0);
    var r = Ve;
    Ve = e;
    var n = null;
    if (0)
      var i, o;
    try {
      if ((t & 16777232) !== 0 ? pg(e) : Hc(e), Dd(e), (e.f & 16384) !== 0) return;
      var s = Jd(e);
      if (e.teardown = typeof s == "function" ? s : null, (t & 96) === 0 && (e.wv = bs), 0)
        for (var l of e.edges) ;
    } finally {
      Ve = r;
    }
  }
}
async function kr() {
  await Promise.resolve(), zc();
}
function a(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  mg?.add(e);
  var i = null, o = !1;
  if (Qe !== null && !Pn && !(Ve !== null && (Ve.f & 16384) !== 0) && (Mn === null || !Mn.has(e))) {
    n = r && (e.f & 512) === 0 && (Qe.f & 512) !== 0;
    var s = Qe.deps;
    if ((Qe.f & 2097152) !== 0)
      e.rv < Vr && (Vr !== 1 && qd.push(e.rv), e.rv = lo++, Ht !== null ? Ht.push(e) : (s === null || s[e.rv - Vr] !== e) && (Ht = [e])), o = !0;
    else {
      i = Qe;
      var l = Qe.edges;
      (l === null || !ko.call(l, e)) && (Qe.edges = l === null ? [e] : [...l, e]), th(e, Qe);
    }
  }
  if (0) {
    if (!Pn && $t === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (Qe === null || (Qe.f & 2097152) === 0) && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var c;
    if (0 && !e.trace) {
      if (c)
        var u, f;
    }
  }
  if (wn && !Fa) {
    var d = nh(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var m;
  if (r) {
    var h = e, p = (t & 32768) === 0 && h.edges === null;
    if (n && (h.f |= 512), (t & 512) === 0 && !p) {
      var w = hi === 0;
      w && (hi = 1, ha = Nc());
      try {
        st === null ? sa(h) : m = aa(h);
      } finally {
        w && _g(), n && (yd(h), rh(h));
      }
    } else st === null ? sa(h) : m = aa(h);
    if (m !== void 0 && o) {
      var g = e.rv - Vr, S = os ??= new Array(g + 1), T = S[g];
      T === void 0 ? S[g] = m.wv : T !== m.wv && (S[g] = -1);
    }
  } else st !== null && (m = st.get(e));
  if (i !== null && Tg(i, e, m === void 0 ? e.wv : m.wv), m !== void 0 && m !== e) {
    if (m.e) throw m.v;
    return m.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Tg(e, t, r) {
  var n = Gd(e), i = n.deps;
  n.dv !== null && (i === null || !ko.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function rh(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      th(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (yd(t), rh(t));
}
function Og(e, t, r, n, i) {
  for (var o = 0, s = Bc(), l = 0; l < t; l++) {
    var c = l < s ? e[l] : Ht[l - s];
    o = Math.max(o, ih(c));
  }
  Wd = {
    v: n,
    wv: o,
    e: i,
    assigned: (r & vi) !== 0
  };
}
function nh(e) {
  var t = e.wv > Ua ? void 0 : qt?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (qt ?? la()).derived_cache ??= /* @__PURE__ */ new Map(), i = n.get(r);
  if (i !== void 0) return i;
  var o = t ?? st?.get(r), s = o === void 0 ? (r.f & vi) !== 0 : o.assigned, l = o === void 0 && !s ? r.dv : null, c = r.deps ?? [], u = s || l !== null, f = l?.length ?? c.length;
  o ??= {
    v: r.v,
    wv: r.wv,
    e: (r.f & Jn) !== 0,
    assigned: (r.f & vi) !== 0
  };
  for (var d = 0; u && d < f; d++) {
    var m = ih(c[d]);
    u = l === null ? m <= o.wv : m === l[d];
  }
  return u ? i = o : (La(r), i = Wd, o.wv < i.wv && !o.e && !i.e && r.equals.call(o, i.v) && (i.wv = o.wv)), n.set(r, i), i;
}
function ih(e) {
  return (nh(e) ?? st?.get(e) ?? e).wv;
}
function Ti(e) {
  var t = Pn;
  try {
    return Pn = !0, e();
  } finally {
    Pn = t;
  }
}
var Pg = [
  "allowfullscreen",
  "async",
  "autofocus",
  "autoplay",
  "checked",
  "controls",
  "default",
  "disabled",
  "formnovalidate",
  "indeterminate",
  "inert",
  "ismap",
  "loop",
  "multiple",
  "muted",
  "nomodule",
  "novalidate",
  "open",
  "playsinline",
  "readonly",
  "required",
  "reversed",
  "seamless",
  "selected",
  "webkitdirectory",
  "defer",
  "disablepictureinpicture",
  "disableremoteplayback"
], sE = [
  ...Pg,
  "formNoValidate",
  "isMap",
  "noModule",
  "playsInline",
  "readOnly",
  "value",
  "volume",
  "defaultValue",
  "defaultChecked",
  "srcObject",
  "noValidate",
  "allowFullscreen",
  "disablePictureInPicture",
  "disableRemotePlayback"
], Mg = ["touchstart", "touchmove"];
function Ng(e) {
  return Mg.includes(e);
}
var zg = [
  "$state",
  "$state.raw",
  "$state.deep",
  "$derived",
  "$derived.deep",
  "$derived.by"
], aE = [
  ...zg,
  "$state.eager",
  "$state.snapshot",
  "$props",
  "$props.id",
  "$bindable",
  "$effect",
  "$effect.pre",
  "$effect.tracking",
  "$effect.root",
  "$effect.pending",
  "$inspect",
  "$inspect().with",
  "$inspect.trace",
  "$host"
], Ko = /* @__PURE__ */ Symbol("events"), Qs = /* @__PURE__ */ Symbol("propagation stopped at"), oh = /* @__PURE__ */ new Set(), Yl = /* @__PURE__ */ new Set();
function co(e) {
  if (!Ce) return;
  ho(e, "onload"), ho(e, "onerror");
  const t = e.__e;
  t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
    e.isConnected && tg(e, t);
  }));
}
function Cg(e, t, r, n = {}) {
  var i = de != null;
  function o(...s) {
    if (i) return da(() => r?.apply(this, s));
    var l = s[0];
    if (n.capture || Xl.call(t, l), n.capture || l[Qs] !== t) return da(() => r?.call(this, l));
  }
  return Nd(t, e, o, n), o;
}
function sr(e, t, r, n, i) {
  var o = {
    capture: n,
    passive: i
  }, s = Cg(e, t, r, o);
  de == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Ba(() => {
    eg(t, e, s, o);
  });
}
function M(e, t, r) {
  (t[Ko] ??= {})[e] = r;
}
function rr(e) {
  for (var t = 0; t < e.length; t++) oh.add(e[t]);
  for (var r of Yl) r(e);
}
var Hs = /* @__PURE__ */ new Map();
function Dg(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var o = n[i];
      if (!t.has(o)) {
        t.add(o);
        var s = Ng(o);
        for (const u of [e, document]) {
          var l = Hs.get(u);
          l === void 0 && (l = /* @__PURE__ */ new Map(), Hs.set(u, l));
          var c = l.get(o);
          c === void 0 ? (u.addEventListener(o, Xl, { passive: s }), l.set(o, 1)) : l.set(o, c + 1);
        }
      }
    }
  };
  return r(Ca(oh)), Yl.add(r), () => {
    for (var n of t) for (const s of [e, document]) {
      var i = Hs.get(s), o = i.get(n);
      --o == 0 ? (s.removeEventListener(n, Xl), i.delete(n), i.size === 0 && Hs.delete(s)) : i.set(n, o);
    }
    Yl.delete(r);
  };
}
var vl = null, gl = !1;
function Xl(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[Qs] === t)) {
    r || delete e[Qs];
    var n = t.ownerDocument, i = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
    vl = e, gl || (gl = !0, setTimeout(() => {
      gl = !1, vl = null;
    }));
    var l = 0, c = vl === e && e[Ko];
    if (c) {
      var u = o.indexOf(c);
      if (u !== -1 && (t === document || t === window)) {
        e[Ko] = t;
        return;
      }
      var f = o.indexOf(t);
      if (f === -1) return;
      u <= f && (l = u);
    }
    if (s = o[l] || e.target, s !== t) {
      kc(e, "currentTarget", {
        configurable: !0,
        get() {
          return s || n;
        }
      });
      var d = Qe, m = Ve;
      tn(null), zn(null);
      try {
        for (var h, p = []; s !== null && s !== t; ) {
          try {
            var w = s[Ko]?.[i];
            w != null && (!s.disabled || e.target === s) && w.call(s, e);
          } catch (g) {
            h ? p.push(g) : h = g;
          }
          if (e.cancelBubble) {
            r || (e[Qs] = t);
            break;
          }
          l++, s = l < o.length ? o[l] : null;
        }
        if (h) {
          for (let g of p) queueMicrotask(() => {
            throw g;
          });
          throw h;
        }
      } finally {
        s = null, e[Ko] = t, delete e.currentTarget, tn(d), zn(m);
      }
    }
  }
}
var Rg = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Lg(e) {
  return Rg?.createHTML(e) ?? e;
}
function Fg(e) {
  var t = Pd("template");
  return Xv(t, Lg(e.replaceAll("<!>", "<!---->"))), t.content;
}
function mi(e, t) {
  var r = Ve;
  r.nodes === null && (r.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function j(e, t) {
  var r = (t & 1) !== 0, n, i = !e.startsWith("<!>");
  return () => {
    if (Ce)
      return mi(Xe, null), Xe;
    n === void 0 && (n = Fg(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ Nn(n)));
    var o = Qv(n, !0);
    return r ? mi(/* @__PURE__ */ Nn(o), Md(o)) : mi(o, o), o;
  };
}
function fn(e = "") {
  if (!Ce) {
    var t = Uv(e + "");
    return mi(t, t), t;
  }
  var r = Xe;
  return rn(r) !== 3 ? (Ii(r, r = ws()), fr(r)) : ja(r), mi(r, r), r;
}
function Xr() {
  if (Ce)
    return mi(Xe, null), Xe;
  var e = Yi(), t = qv(""), r = wi();
  return en(e, t), en(e, r), mi(t, r), e;
}
function N(e, t) {
  if (Ce) {
    var r = Ve;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = Xe), As();
    return;
  }
  e !== null && Ii(e, t);
}
var jg = Da | So, Ju = !1, Hg = class {
  parent;
  is_pending = !1;
  transform_error;
  #t;
  #r = Ce ? Xe : null;
  #e;
  #s;
  #i;
  #o = null;
  #n = null;
  #a = null;
  #l = null;
  local_pending_count = 0;
  #h = !1;
  #f = [];
  effect_pending = null;
  effect_pending_subscriber = null;
  constructor(e, t, r, n) {
    this.#t = e, this.#e = t, this.#s = (i) => {
      var o = Ve;
      o.b = this, o.f |= 128, r(i);
    }, this.parent = Ve.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), this.#i = Ao(() => {
      if (Ce) {
        const i = Ic(this.#r);
        As();
        const o = !1;
        if (i.startsWith("[?")) {
          const s = JSON.parse(i.slice(2));
          this.#d(s);
        } else o ? this.#b() : this.#w();
      } else this.#v();
    }, jg), Ce && (this.#t = Xe);
  }
  #w() {
    var e = Ce;
    try {
      this.#o = Pr(() => this.#s(this.#t));
    } catch (t) {
      e && Jr(!0), this.error(t);
    }
  }
  #d(e) {
    const t = this.#e.failed, { reset: r, invoke_onerror: n } = this.#m(e);
    Zn(n), t && (this.#a = Pr(() => {
      t(this.#t, () => e, () => r);
    }));
  }
  #m(e) {
    var t = !1, r = !1;
    const n = () => {
      if (!this.#c()) {
        if (t) {
          Qm();
          return;
        }
        t = !0, r && fv(), this.#a !== null && po(this.#a, () => {
          this.#a = null;
        }), this.#p(() => {
          this.#v();
        });
      }
    };
    return {
      reset: n,
      invoke_onerror: () => {
        if (!this.#c())
          try {
            r = !0, this.#e.onerror?.(e, n), r = !1;
          } catch (o) {
            En(o, this.#i && this.#i.parent);
          }
      }
    };
  }
  #c() {
    return (this.#i.f & (fd | jl)) !== 0;
  }
  #b() {
    const e = this.#e.pending;
  }
  #v() {
    try {
      this.local_pending_count = 0, this.#o = Pr(() => {
        this.#s(this.#t);
      });
      const r = void 0;
      var e = Kn.ensure();
      if (r && !this.is_ready(e)) {
        this.is_pending = !0;
        var t = this.#l = Yi();
        $c(this.#o, t), this.#n = Pr(() => r(this.#t)), Iv.add(this);
      }
    } catch (r) {
      this.error(r);
    }
  }
  defer_effect(e) {
    this.#f.push(e);
  }
  #p(e) {
    var t = Ve, r = Qe, n = ar;
    zn(this.#i), tn(this.#i), fo(this.#i.ctx);
    var i = null;
    try {
      return Kn.ensure().with_view(e);
    } finally {
      zn(t), tn(r), fo(n);
    }
  }
  is_ready(e) {
    return e.is_boundary_ready(this.#o);
  }
  reveal() {
    if (this.is_pending = !1, this.#n && po(this.#n, () => {
      this.#n = null;
    }), this.#l) {
      var e = null;
      Ii(this.#t, this.#l), this.#l = null;
    }
  }
  queue_effects(e) {
    for (const t of this.#f)
      Jt(t, Yr), e.push(t);
    this.#f.length = 0;
  }
  update_effect_pending(e) {
  }
  error(e) {
    if (e === gi || !Ju || !this.#e.onerror && !this.#e.failed) throw e;
    this.#_(e);
  }
  #_(e) {
    if (!Ju) return;
    this.#o && (xr(this.#o), this.#o = null), this.#n && (xr(this.#n), this.#n = null), this.#a && (xr(this.#a), this.#a = null), Ce && (fr(this.#r), pn(), fr(oa()));
    let t = this.#e.failed;
    const r = (n) => {
      if (this.#c()) return;
      const { reset: i, invoke_onerror: o } = this.#m(n);
      o(), t && !this.#c() && (this.#a = this.#p(() => {
        try {
          return Pr(() => {
            var s = Ve;
            s.b = this, s.f |= 128, t(this.#t, () => n, () => i);
          });
        } catch (s) {
          return En(s, this.#i.parent), null;
        }
      }));
    };
    Zn(() => {
      if (!this.#c()) {
        var n;
        try {
          n = this.transform_error(e);
        } catch (i) {
          En(i, this.#i && this.#i.parent);
          return;
        }
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(r, (i) => En(i, this.#i && this.#i.parent)) : r(n);
      }
    });
  }
}, Yu = !0;
function R(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[Bl] ??= Ei(e)) && (e[Bl] = r, Kv(e, `${r}`));
}
function Vc(e, t) {
  return sh(e, t);
}
function $g(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = Ce, i = Xe;
  try {
    for (var o = /* @__PURE__ */ Nn(r); o && (rn(o) !== 8 || Ei(o) !== "["); ) o = /* @__PURE__ */ Qr(o);
    if (!o) throw gi;
    Jr(!0), fr(o);
    const s = sh(e, {
      ...t,
      anchor: o
    });
    return Jr(!1), s;
  } catch (s) {
    if (s instanceof Error && s.message.split(`
`).some((l) => l.startsWith("https://svelte.dev/e/"))) throw s;
    return s !== gi && console.warn("Failed to hydrate: ", s), t.recover === !1 && sv(), Cc(r), Jr(!1), Vc(e, t);
  } finally {
    Jr(n), fr(i);
  }
}
function sh(e, t) {
  var r = void 0, n = Ac;
  ia(!1);
  try {
    return Bg(e, t);
  } finally {
    ia(n);
  }
}
function Bg(e, { target: t, anchor: r, props: n = {}, events: i, context: o, intro: s = !0, transformError: l, renderer: c }) {
  var u = void 0, f = dg(() => {
    var d = r ?? en(t, wi());
    new Hg(d, { pending: () => {
    } }, (h) => {
      Ot({});
      var p = ar;
      if (o && (p.c = o), i && (n.$$events = i), Ce && mi(h, null), Yu = s, u = e(h, n) || Oc(), Yu = !0, Ce && (Ve.nodes.end = Xe, Xe === null || rn(Xe) !== 8 || Ei(Xe) !== "]"))
        throw Ra(), gi;
      Pt();
    }, l);
    var m = c ? null : Dg(t);
    return () => {
      if (m?.(), d !== r) {
        var h = Lc(d);
        h && Vv(h, d);
      }
    };
  });
  return Ql.set(u, f), u;
}
var Ql = /* @__PURE__ */ new WeakMap();
function ah(e, t) {
  const r = Ql.get(e);
  return r ? (Ql.delete(e), r(t)) : Promise.resolve();
}
var lh = class {
  anchor;
  #t = /* @__PURE__ */ new Map();
  #r = /* @__PURE__ */ new Map();
  #e = /* @__PURE__ */ new Map();
  #s = /* @__PURE__ */ new Set();
  #i = !0;
  #o = null;
  #n = null;
  constructor(e, t = !0) {
    this.anchor = e, this.#i = t, this.#o = de;
  }
  #a(e, t) {
    if (this.#t.has(t)) {
      if (e && t.is_skipped(e)) {
        Jt(e, Yr), this.#l(t);
        return;
      }
      var r = null, n = this.#t.get(t), i = this.#r.get(n);
      if (i)
        di(i), this.#s.delete(n);
      else {
        var o = this.#e.get(n);
        o && (this.#r.set(n, o.effect), this.#e.delete(n), Ha(Md(o.fragment)), Ii(this.anchor, o.fragment), i = o.effect, i.f &= ~Vn, di(i));
      }
      this.#l(t);
      for (const [s, l] of this.#r) {
        if (s === n || this.#s.has(s)) continue;
        const c = () => {
          if (Array.from(this.#t.values()).includes(s)) {
            var u = Yi();
            $c(l, u), l.f |= Vn, di(l), en(u, wi()), this.#e.set(s, {
              effect: l,
              fragment: u
            });
          } else xr(l);
          this.#s.delete(s), this.#r.delete(s);
        };
        this.#i || !i ? (this.#s.add(s), po(l, c, !1)) : c();
      }
    }
  }
  #l = (e) => {
    for (const r of this.#t.keys()) (r === e || !r.linked) && this.#t.delete(r);
    const t = Array.from(this.#t.values());
    for (const [r, n] of this.#e) t.includes(r) || (xr(n.effect), this.#e.delete(r));
  };
  ensure(e, t) {
    var r = $e, n = Od();
    if (t && !this.#r.has(e) && !this.#e.has(e))
      if (n) {
        var i = Yi(), o = wi();
        en(i, o);
        var s = Pr(() => t(o));
        s.f |= Vn, r.unskip_new_effect(s), this.#e.set(e, {
          effect: s,
          fragment: i
        });
      } else this.#r.set(e, Pr(() => t(this.anchor)));
    if (this.#t.set(r, e), Ce && (this.anchor = Xe), n) {
      for (const [c, u] of this.#r) c === e ? r.unskip_effect(u) : r.skip_effect(u);
      for (const [c, u] of this.#e) c === e ? r.unskip_effect(u.effect) : r.skip_effect(u.effect);
      this.#n ??= this.#a.bind(this, Ve), r.oncommit(this.#n), r.ondiscard(this.#l);
    } else if (this.#a(null, r), r !== null && r.has_skipped_branches) {
      var l = this.#r.get(e);
      l !== void 0 && r.unskip_effect(l);
    }
  }
};
function se(e, t, r = !1) {
  var n;
  Ce && (n = Xe, As());
  var i = new lh(e);
  function o(s, l) {
    if (Ce) {
      var c = Ic(n);
      if (s !== parseInt(c.substring(1))) {
        var u = oa();
        fr(u), i.anchor = u, Jr(!1), i.ensure(s, l), Jr(!0);
        return;
      }
    }
    i.ensure(s, l);
  }
  Ao(() => {
    var s = !1;
    t((l, c = 0) => {
      s = !0, o(c, l);
    }), s || o(-1, null);
  }, r ? Da : 0);
}
var Wg = /* @__PURE__ */ Symbol("NaN");
function ch(e, t, r) {
  Ce && As();
  var n = new lh(e), i = !xo();
  Ao(() => {
    var o = t();
    o !== o && (o = Wg), i && o !== null && typeof o == "object" && (o = {}), n.ensure(o, r);
  });
}
function Sr(e) {
  return typeof e == "object" ? Ug(e) : e ?? "";
}
var va = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function Ug(e) {
  var t = [], r = /* @__PURE__ */ new Map();
  function n(s) {
    var l = t.length;
    if (t.push(s), !va.test(s)) {
      var c = r.get(s);
      c ? c.push(l) : r.set(s, [l]);
    }
  }
  function i() {
    for (t.pop(); t[t.length - 1] === ""; ) t.pop();
  }
  function o(s) {
    if (s) {
      if (typeof s == "string" || typeof s == "number") {
        t.length && n(" ");
        for (var l of ("" + s).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g) || []) n(l);
      } else if (ro(s)) for (var c = 0; c < s.length; c++) o(s[c]);
      else if (typeof s == "object") for (var u in s) {
        var f = s[u];
        if (f && u) o(u);
        else if (f === !1) for (var d of u.split(va)) {
          var m = r.get(d);
          if (m) {
            r.delete(d);
            for (var h of m) h < t.length - 2 ? t[h] = t[h + 1] = "" : (i(), i());
          }
        }
      }
    }
  }
  return o(e), t.join("");
}
function qg(e, t) {
  for (var r = 0; (r = e.indexOf(t, r)) >= 0; ) {
    var n = r + t.length;
    if ((r === 0 || va.test(e[r - 1])) && (n === e.length || va.test(e[n]))) {
      if (n === e.length) return e.substring(0, r - 1);
      e = e.substring(0, r) + e.substring(n + 1);
    } else r = n;
  }
  return e;
}
function Zg(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r)
    for (var i of Object.keys(r)) r[i] ? n = n ? n + " " + i : i : n.length && (n = qg(n, i));
  return n === "" ? null : n;
}
function Xu(e, t = !1) {
  var r = t ? " !important;" : ";", n = "";
  for (var i of Object.keys(e)) {
    var o = e[i];
    o != null && o !== "" && (n += " " + i + ": " + o + r);
  }
  return n;
}
function wl(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Gg(e, t) {
  if (t) {
    var r = "", n, i;
    if (Array.isArray(t) ? (n = t[0], i = t[1]) : n = t, e) {
      e = String(e).trim();
      var o = !1, s = 0, l = [];
      n && l.push(...Object.keys(n).map(wl)), i && l.push(...Object.keys(i).map(wl));
      var c = 0, u = "", f = null;
      const p = e.length;
      for (var d = 0; d <= p; d++) {
        var m = e[d];
        if (o)
          o === m && (o = !1);
        else if (m === "/" && e[d + 1] === "*") {
          var h = e.indexOf("*/", d + 2);
          if (h === -1) break;
          u += e.slice(c, d), d = h + 1, c = d + 1;
        } else m === '"' || m === "'" ? o = m : m === "(" ? s++ : m === ")" ? s-- : s === 0 && (m === ":" && f === null ? f = wl((u + e.slice(c, d)).trim()) : (m === ";" || d === p) && (f !== null && !l.includes(f) && (u += e.slice(c, d), r += " " + u.trim() + ";"), c = d + 1, u = "", f = null));
      }
    }
    return n && (r += Xu(n)), i && (r += Xu(i, !0)), r = r.trim(), r === "" ? null : r;
  }
  return e == null ? null : String(e);
}
function mo(e, t) {
  return t;
}
function Vg(e, t, r) {
  for (var n = [], i = t.length, o, s = 0; s < i; s++) {
    let f = t[s];
    po(f, () => {
      if (o) {
        if (o.pending.delete(f), o.done.add(f), o.pending.size === 0) {
          var d = e.outrogroups;
          ec(e, Ca(o.done)), d.delete(o), d.size === 0 && (e.outrogroups = null);
        }
      } else n.push(f);
    }, !1);
  }
  if (n.length === i) {
    var l = r !== null && e.pending.size === 0;
    if (l) {
      var c = r, u = Lc(c);
      Cc(u), en(u, c), e.items.clear();
    }
    ec(e, t, !l);
  } else {
    o = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const f of n) o.pending.delete(f);
    (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
  }
}
function uh(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values()) for (const n of r) t.add(e.items.get(n).e);
  return t;
}
function ec(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? uh(e) : void 0, i = 0; i < t.length; i++) {
    var o = t[i];
    if (n?.has(o)) {
      o.f |= Vn;
      const s = Yi();
      $c(o, s), di(o), o !== e.effect.last && (un(e, o.prev, o.next), un(e, e.effect.last, o), un(e, o, null));
    } else xr(t[i], r);
  }
}
function Kg(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var Qu = /* @__PURE__ */ new WeakMap(), ef = {};
function tf() {
  var e = Qu.get(de ?? ef);
  if (e) return e;
  var t = wi();
  if (de) {
    var r = Yi();
    en(r, t);
  }
  return Qu.set(de ?? ef, t), t;
}
function et(e, t, r, n, i, o = null) {
  var s = e, l = /* @__PURE__ */ new Map(), c = (t & 4) !== 0, u = de;
  if (c) {
    var f = e;
    s = Ce ? fr(/* @__PURE__ */ Nn(f)) : en(f, wi());
  }
  Ce && As();
  var d = null, m = /* @__PURE__ */ Pc(() => {
    var k = r();
    return ro(k) ? k : k == null ? [] : Ca(k);
  }), h = /* @__PURE__ */ new Map(), p = 0;
  function w(k) {
    if ((T.effect.f & 16384) === 0) {
      var y = null;
      if (T.pending.delete(k), p !== 1) {
        var _ = a(m);
        T.fallback = d, Jg(T, _, s, t, n), d !== null && (_.length === 0 ? (d.f & 268435456) === 0 ? di(d) : (d.f ^= Vn, Jo(d, null, s)) : po(d, () => {
          d = null;
        })), S();
      }
    }
  }
  function g(k) {
    T.pending.delete(k), (T.effect.f & 16384) === 0 && S();
  }
  function S() {
    for (var k, y = T.effect.last; y !== null; ) {
      var _ = y.prev;
      if ((y.f & 32) !== 0 && y !== d) {
        if ((y.f & 268435456) === 0) break;
        k ??= uh(T), !k.has(y) && !Kg(T, y) && xr(y);
      }
      y = _;
    }
  }
  var T = {
    effect: Ao(() => {
      var k = ++p === 1, y = a(m), _ = y.length;
      let E = !1;
      Ce && Ic(s) === "[!" != (_ === 0) && (s = oa(), fr(s), Jr(!1), E = !0);
      for (var I = /* @__PURE__ */ new Set(), C = $e, z = Od() || !1, B = 0; B < _; B += 1) {
        Ce && rn(Xe) === 8 && Ei(Xe) === "]" && (s = Xe, E = !0, Jr(!1));
        var Z = y[B], le = n(Z, B);
        if (0)
          var te;
        var q = k ? null : l.get(le);
        q ? (q.v && gs(q.v, Z), q.i && gs(q.i, B), z && C.unskip_effect(q.e)) : (q = Yg(l, k ? s : tf(), Z, le, B, i, t, r), k || (q.e.f |= Vn), z && C.unskip_new_effect(q.e), l.set(le, q)), I.add(le);
      }
      if (_ === 0 && o && !d && (k ? d = Pr(() => o(s)) : (d = Pr(() => o(tf())), d.f |= Vn, z && C.unskip_new_effect(d))), z && d !== null && (_ === 0 ? C.unskip_effect(d) : C.skip_effect(d)), _ > I.size && tv({
        a: "",
        b: "",
        value: ""
      }), Ce && _ > 0 && fr(oa()), !k || z) {
        if (h.set(C, I), z) {
          if (l.size !== I.size)
            for (const [ue, xe] of l) I.has(ue) || C.skip_effect(xe.e);
          C.oncommit(w), C.ondiscard(g);
        } else if (w(C), C !== null && C.has_skipped_branches) {
          for (const ue of I) {
            var ge = l.get(ue);
            ge !== void 0 && C.unskip_effect(ge.e);
          }
          _ === 0 && d !== null && C.unskip_effect(d);
        }
      }
      E && Jr(!0), a(m);
    }),
    flags: t,
    items: l,
    pending: h,
    outrogroups: null,
    fallback: d
  };
  Ce && (s = Xe);
}
function qo(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function Jg(e, t, r, n, i) {
  var o = (n & 8) !== 0, s = t.length, l = e.items, c = qo(e.effect.first), u, f = null, d, m = [], h = [], p, w, g, S;
  if (o) for (S = 0; S < s; S += 1)
    p = t[S], w = i(p, S), g = l.get(w).e, (g.f & 268435456) === 0 && (g.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(g));
  for (S = 0; S < s; S += 1) {
    if (p = t[S], w = i(p, S), g = l.get(w).e, e.outrogroups !== null) for (const Z of e.outrogroups)
      Z.pending.delete(g), Z.done.delete(g);
    if ((g.f & 8192) !== 0 && (di(g), o && (g.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & 268435456) !== 0)
      if (g.f ^= Vn, o && g.nodes?.a?.unfix(), g === c)
        Jo(g, null, r), di(g);
      else {
        var T = f ? f.next : c;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), un(e, f, g), un(e, g, T), Jo(g, T, r), di(g), f = g, m = [], h = [], c = qo(f.next);
        continue;
      }
    if (g !== c) {
      if (u !== void 0 && u.has(g)) {
        if (m.length < h.length) {
          var k = h[0], y;
          f = k.prev;
          var _ = m[0], E = m[m.length - 1];
          for (y = 0; y < m.length; y += 1) Jo(m[y], k, r);
          for (y = 0; y < h.length; y += 1) u.delete(h[y]);
          un(e, _.prev, E.next), un(e, f, _), un(e, E, k), c = k, f = E, S -= 1, m = [], h = [];
        } else
          u.delete(g), Jo(g, c, r), un(e, g.prev, g.next), un(e, g, f === null ? e.effect.first : f.next), un(e, f, g), f = g;
        continue;
      }
      for (m = [], h = []; c !== null && c !== g; )
        (u ??= /* @__PURE__ */ new Set()).add(c), h.push(c), c = qo(c.next);
      if (c === null) continue;
    }
    (g.f & 268435456) === 0 && m.push(g), f = g, c = qo(g.next);
  }
  if (e.outrogroups !== null) {
    for (const Z of e.outrogroups) Z.pending.size === 0 && (ec(e, Ca(Z.done)), e.outrogroups?.delete(Z));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var I = [];
    if (u !== void 0)
      for (g of u) (g.f & 8192) === 0 && I.push(g);
    for (; c !== null; )
      (c.f & 268443648) === 0 && c !== e.fallback && I.push(c), c = qo(c.next);
    var C = I.length;
    if (C > 0) {
      var z = (n & 4) !== 0 && s === 0 ? r : null;
      if (o) {
        for (S = 0; S < C; S += 1) {
          var B = I[S].nodes?.a;
          B?.measure(), B?.capture_size();
        }
        for (S = 0; S < C; S += 1) I[S].nodes?.a?.set_position();
        for (S = 0; S < C; S += 1) I[S].nodes?.a?.set_transform();
      }
      Vg(e, I, z);
    }
  }
  o && Zn(() => {
    if (d !== void 0)
      for (g of d) g.nodes?.a?.apply();
  });
}
function Yg(e, t, r, n, i, o, s, l) {
  var c = (s & 1) !== 0 ? (s & 16) === 0 ? /* @__PURE__ */ Ad(r, !1, !1) : vs(r) : null, u = (s & 2) !== 0 ? vs(i) : null;
  return {
    v: c,
    i: u,
    e: Pr(() => (o(t, c ?? r, u ?? i, l), () => {
      e.delete(n);
    }))
  };
}
function Jo(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, o = t && (t.f & 268435456) === 0 ? t.nodes.start : r; n !== null; ) {
      var s = /* @__PURE__ */ Qr(n);
      if (Ii(o, n), n === i) return;
      n = s;
    }
}
function un(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function fh(e, t) {
  let r = null, n = Ce;
  var i;
  if (Ce) {
    r = Xe;
    for (var o = /* @__PURE__ */ Nn(document.head); o !== null && (rn(o) !== 8 || Ei(o) !== e); ) o = /* @__PURE__ */ Qr(o);
    if (o === null) Jr(!1);
    else {
      var s = /* @__PURE__ */ Qr(o);
      Ha(o), fr(s);
    }
  }
  Ce || (i = en(document.head, wi()));
  try {
    Ao(() => {
      var l = Pr(() => {
        Ba(() => {
          var c = l?.nodes;
          c?.end && Lc(c.start) && Ld(c.start, c.end);
        }), t(i);
      });
      Ce || (l.nodes === null ? l.nodes = {
        start: i,
        end: i,
        a: null,
        t: null
      } : l.nodes.end = i);
    });
  } finally {
    n && (Jr(!0), fr(r));
  }
}
function Ge(e, t, r, n, i, o) {
  var s = e[Hl];
  if (Ce || s !== r || s === void 0) {
    var l = Zg(r, n, o);
    (!Ce || l !== $a(e, "class")) && (l == null ? ho(e, "class") : t ? e.className = l : Dc(e, "class", l)), e[Hl] = r;
  } else if (o && i !== o) for (var c in o) {
    var u = !!o[c];
    (i == null || u !== !!i[c]) && og(e, c, u);
  }
  return o;
}
function bl(e, t = {}, r, n) {
  for (var i in r) {
    var o = r[i];
    t[i] !== o && (r[i] == null ? ng(e, i) : rg(e, i, o, n));
  }
}
function Yn(e, t, r, n) {
  var i = e[$l];
  if (Ce || i !== t) {
    var o = Gg(t, n);
    (!Ce || o !== $a(e, "style")) && (o == null ? ho(e, "style") : ig(e, o)), e[$l] = t;
  } else n && (Array.isArray(n) ? (bl(e, r?.[0], n[0]), bl(e, r?.[1], n[1], "important")) : bl(e, r, n));
  return n;
}
function Xg(e, t) {
  if (de) {
    Fc(de, e, "selected", t);
    return;
  }
  t ? Kl(e, "selected") || Dc(e, "selected", "") : ho(e, "selected");
}
function Qg(e, t) {
  var r = e.__defaultValue, n = e.multiple, i = n ? r ?? [] : null;
  if (!(n && !ro(i))) {
    var o = e.selectedIndex, s = t && n ? new Set(e.selectedOptions) : null;
    for (var l of e.options) {
      var c = uo(l);
      Xg(l, n ? Bd(i, c) : Id(c, r));
    }
    if (t)
      if (s !== null) for (l of e.options) {
        var u = s.has(l);
        l.selected !== u && (l.selected = u);
      }
      else e.selectedIndex !== o && (e.selectedIndex = o);
  }
}
function li(e, t, r = !1) {
  if (e.multiple) {
    if (t == null) return;
    if (!ro(t)) return Xm();
    for (var n of e.options) n.selected = Bd(t, uo(n));
    return;
  }
  for (n of e.options) {
    var i = uo(n);
    if (Id(i, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function $i(e) {
  var t = new MutationObserver((r) => {
    r.every(tw) || ("__defaultValue" in e && Qg(e, !1), "__value" in e && li(e, e.__value));
  });
  t.observe(e, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["value"]
  }), Ba(() => {
    t.disconnect();
  });
}
function ew(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet(), i = !0;
  $d(e, "change", (o) => {
    var s = o ? "[selected]" : ":checked", l;
    if (e.multiple) l = [].map.call(e.querySelectorAll(s), uo);
    else {
      var c = e.querySelector(s) ?? e.querySelector("option:not([disabled])");
      l = c && uo(c);
    }
    r(l), e.__value = l, $e !== null && n.add($e);
  }), Cd(() => {
    var o = t();
    if (e === document.activeElement && n.has($t)) {
      if (e.multiple && ro(o)) for (let l = 0; l < o.length; l++) o[l];
      return;
    }
    if (li(e, o, i), i && o === void 0) {
      var s = e.querySelector(":checked");
      s !== null && (o = uo(s), r(o));
    }
    e.__value = o, i = !1;
  });
}
function uo(e) {
  return "__value" in e ? e.__value : e.value;
}
function tw(e) {
  if (e.target.closest("selectedcontent") !== null) return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((r) => r.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
var rw = /* @__PURE__ */ Symbol("is custom element"), nw = /* @__PURE__ */ Symbol("is html"), iw = Km ? "link" : "LINK";
function Ze(e) {
  if (Ce) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, Kl(e, "value")) {
          var n = e.value;
          X(e, "value", null), e.value = n;
        }
        if (Kl(e, "checked")) {
          var i = e.checked;
          X(e, "checked", null), e.checked = i;
        }
      }
    };
    e[es] = r, Zn(r), Hd();
  }
}
function oi(e, t) {
  var r = Kc(e);
  r.value === (r.value = t ?? void 0) || de == null && typeof t == "string" && e.value === t || Jv(e, t);
}
function Lr(e, t) {
  var r = Kc(e);
  r.checked !== (r.checked = t ?? void 0) && Yv(e, t);
}
function X(e, t, r, n) {
  var i = Kc(e);
  if (Ce && (i[t] = $a(e, t), t === "src" || t === "srcset" || t === "href" && Rc(e) === iw)) {
    n || void 0;
    return;
  }
  var o = i[t];
  o !== (i[t] = r) && (r == null ? ho(e, t) : typeof r != "string" && sw(e).has(t) ? e[t] = r : Ce && (typeof r == "number" || typeof r == "boolean") && o === String(r) || Dc(e, t, r));
}
function Kc(e) {
  return e[md] ??= {
    [rw]: Rc(e).includes("-"),
    [nw]: de == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var rf = /* @__PURE__ */ new Map(), ow = /* @__PURE__ */ new Set();
function sw(e) {
  if (de) return ow;
  var t = $a(e, "is"), r = t || Rc(e), n = rf.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && rf.set(r, n);
  for (var i, o = e, s = Element.prototype; s !== o; ) {
    i = $m(o);
    for (var l in i) i[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && n.add(l);
    o = cd(o);
  }
  return n;
}
function gr(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  $d(e, "input", async (i) => {
    var o = i ? e.defaultValue : e.value;
    if (o = _l(e) ? yl(o) : o, r(o), $e !== null && n.add($e), await kr(), o !== (o = t())) {
      var s = e.selectionStart, l = e.selectionEnd, c = e.value.length;
      if (e.value = o ?? "", l !== null) {
        var u = e.value.length;
        s === l && l === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = s, e.selectionEnd = Math.min(l, u));
      }
    }
  }), (Ce && e.defaultValue !== e.value || Ti(t) == null && e.value) && (r(_l(e) ? yl(e.value) : e.value), $e !== null && n.add($e)), jc(() => {
    var i = t();
    e === document.activeElement && n.has($t) || _l(e) && i === yl(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function _l(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function yl(e) {
  return e === "" ? null : +e;
}
function kl(e, t) {
  return e === t || e?.[qi] === t;
}
function gt(e = Oc(), t, r, n) {
  var i = ar.r, o = Ve;
  return Cd(() => {
    var s, l;
    return jc(() => {
      s = l, l = n?.() || [], Ti(() => {
        kl(r(...l), e) || (t(e, ...l), s && kl(r(...s), e) && t(null, ...s));
      });
    }), () => {
      let c = o;
      for (; c !== i && c.parent !== null && c.parent.f & 33554432; ) c = c.parent;
      const u = () => {
        l && kl(r(...l), e) && t(null, ...l);
      }, f = c.teardown;
      c.teardown = () => {
        u(), f?.();
      };
    };
  }), e;
}
var $s = !1;
function aw(e) {
  var t = $s;
  try {
    return $s = !1, [e(), $s];
  } finally {
    $s = t;
  }
}
function Qn(e, t, r, n) {
  var i = !0, o = (r & 8) !== 0, s = (r & 16) !== 0, l = n, c = !0, u = void 0, f = () => s && i ? (u ??= /* @__PURE__ */ ms(n), a(u)) : (c && (c = !1, l = s ? Ti(n) : n), l);
  let d;
  if (o) {
    var m = qi in e || pd in e;
    d = An(e, t)?.set ?? (m && t in e ? (k) => e[t] = k : void 0);
  }
  var h, p = !1;
  o ? [h, p] = aw(() => e[t]) : h = e[t], h === void 0 && n !== void 0 && (h = f(), d && (i && av({ key: t }), d(h)));
  var w;
  if (i ? w = () => {
    var k = e[t];
    return k === void 0 ? f() : (c = !0, k);
  } : w = () => {
    var k = e[t];
    return k !== void 0 && (l = void 0), k === void 0 ? l : k;
  }, i && (r & 4) === 0) return w;
  if (d) {
    var g = e.$$legacy;
    return (function(k, y) {
      return arguments.length > 0 ? ((!i || !y || g || p) && d(y ? w() : k), k) : w();
    });
  }
  var S = ((r & 1) !== 0 ? ms : Pc)(w);
  o && a(S);
  var T = Ve;
  return (function(k, y) {
    if (arguments.length > 0) {
      const _ = y ? a(S) : i && o ? je(k) : k;
      return b(S, _), l !== void 0 && (l = _), k;
    }
    return (T.f & 16384) !== 0 ? S.v : a(S);
  });
}
function lw(e) {
  return new cw(e);
}
var cw = class {
  #t;
  #r;
  constructor(e) {
    var t = /* @__PURE__ */ new Map(), r = (o, s) => {
      var l = /* @__PURE__ */ Ad(s, !1, !1);
      return t.set(o, l), l;
    };
    const n = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(o, s) {
        return a(t.get(s) ?? r(s, Reflect.get(o, s)));
      },
      has(o, s) {
        return s === pd ? !0 : (a(t.get(s) ?? r(s, Reflect.get(o, s))), Reflect.has(o, s));
      },
      set(o, s, l) {
        return b(t.get(s) ?? r(s, l), l), Reflect.set(o, s, l);
      }
    }), i = {
      target: e.target,
      anchor: e.anchor,
      props: n,
      context: e.context,
      intro: e.intro ?? !1,
      recover: e.recover,
      transformError: e.transformError
    };
    this.#r = e.hydrate ? $g(e.component, i) : Vc(e.component, i), (!e?.props?.$$host || e.sync === !1) && zc(), this.#t = n.$$events;
    for (const o of Object.keys(this.#r))
      o === "$set" || o === "$destroy" || o === "$on" || kc(this, o, {
        get() {
          return this.#r[o];
        },
        set(s) {
          this.#r[o] = s;
        },
        enumerable: !0
      });
    this.#r.$set = (o) => {
      Object.assign(n, o);
    }, this.#r.$destroy = () => {
      ah(this.#r);
    };
  }
  $set(e) {
    this.#r.$set(e);
  }
  $on(e, t) {
    this.#t[e] = this.#t[e] || [];
    const r = (...n) => t.call(this, ...n);
    return this.#t[e].push(r), () => {
      this.#t[e] = this.#t[e].filter((n) => n !== r);
    };
  }
  $destroy() {
    this.#r.$destroy();
  }
}, uw;
typeof HTMLElement == "function" && (uw = class extends HTMLElement {
  $$ctor;
  $$s;
  $$c;
  $$cn = !1;
  $$d = {};
  $$r = !1;
  $$p_d = {};
  $$l = {};
  $$l_u = /* @__PURE__ */ new Map();
  $$me;
  $$shadowRoot = null;
  constructor(e, t, r) {
    super(), this.$$ctor = e, this.$$s = t, r && (this.$$shadowRoot = this.attachShadow(r));
  }
  addEventListener(e, t, r) {
    if (this.$$l[e] = this.$$l[e] || [], this.$$l[e].push(t), this.$$c) {
      const n = this.$$c.$on(e, t);
      this.$$l_u.set(t, n);
    }
    super.addEventListener(e, t, r);
  }
  removeEventListener(e, t, r) {
    if (super.removeEventListener(e, t, r), this.$$c) {
      const n = this.$$l_u.get(t);
      n && (n(), this.$$l_u.delete(t));
    }
  }
  async connectedCallback() {
    if (this.$$cn = !0, !this.$$c) {
      let e = function(n) {
        return (i) => {
          const o = Pd("slot");
          n !== "default" && (o.name = n), N(i, o);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = fw(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = Sl(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = lw({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = fg(() => {
        jc(() => {
          this.$$r = !0;
          for (const n of Cu(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const i = Sl(n, this.$$d[n], this.$$p_d, "toAttribute");
            i == null ? this.removeAttribute(this.$$p_d[n].attribute || n) : this.setAttribute(this.$$p_d[n].attribute || n, i);
          }
          this.$$r = !1;
        });
      });
      for (const n in this.$$l) for (const i of this.$$l[n]) {
        const o = this.$$c.$on(n, i);
        this.$$l_u.set(i, o);
      }
      this.$$l = {};
    }
  }
  attributeChangedCallback(e, t, r) {
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Sl(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return Cu(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Sl(e, t, r, n) {
  const i = r[e]?.type;
  if (t = i === "Boolean" && typeof t != "boolean" ? t != null : t, !n || !r[e]) return t;
  if (n === "toAttribute") switch (i) {
    case "Object":
    case "Array":
      return t == null ? null : JSON.stringify(t);
    case "Boolean":
      return t ? "" : null;
    case "Number":
      return t ?? null;
    default:
      return t;
  }
  else switch (i) {
    case "Object":
    case "Array":
      return t && JSON.parse(t);
    case "Boolean":
      return t;
    case "Number":
      return t != null ? +t : t;
    default:
      return t;
  }
}
function fw(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
function Ar(e) {
  ar === null && Ec({ name: "onMount" }), dr(() => {
    const t = Ti(e);
    if (typeof t == "function") return t;
  });
}
function Oi(e) {
  ar === null && Ec({ name: "onDestroy" }), Ar(() => () => Ti(e));
}
Wv();
typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
var dw = /* @__PURE__ */ Symbol("hummingos-desktop-controller");
function hw(e) {
  vv(dw, e);
}
var xl = "accounts";
function pw() {
  const e = globalThis.crypto;
  return e?.randomUUID ? "acc-" + e.randomUUID() : "acc-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}
function Yo(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 40);
}
function dh(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 80) || void 0;
}
function mw() {
  const e = /* @__PURE__ */ new Uint8Array(16);
  try {
    globalThis.crypto?.getRandomValues?.(e);
  } catch {
  }
  for (let t = 0; t < e.length; t += 1) e[t] || (e[t] = Math.floor(Math.random() * 256));
  return Array.from(e).map((t) => t.toString(16).padStart(2, "0")).join("");
}
function nf(e, t) {
  const r = t + ":" + e;
  let n = 3735928559 ^ r.length, i = 1103547991 ^ r.length;
  for (let o = 0; o < r.length; o += 1) {
    const s = r.charCodeAt(o);
    n = Math.imul(n ^ s, 2654435761), i = Math.imul(i ^ s, 1597334677);
  }
  return n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(i ^ i >>> 13, 3266489909), i = Math.imul(i ^ i >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909), (i >>> 0).toString(16).padStart(8, "0") + (n >>> 0).toString(16).padStart(8, "0");
}
function vw(e) {
  if (!e || typeof e != "object") return null;
  const t = e, r = Yo(String(t.name || ""));
  if (!r || typeof t.id != "string" || !t.id) return null;
  const n = typeof t.passwordHash == "string" && t.passwordHash ? t.passwordHash : void 0, i = typeof t.passwordSalt == "string" && t.passwordSalt ? t.passwordSalt : void 0;
  return {
    id: t.id,
    name: r,
    createdAt: Number(t.createdAt) || Date.now(),
    updatedAt: Number(t.updatedAt) || Number(t.createdAt) || Date.now(),
    avatar: typeof t.avatar == "string" && /^data:image\//i.test(t.avatar) ? t.avatar : void 0,
    passwordHash: n && i ? n : void 0,
    passwordSalt: n && i ? i : void 0,
    passwordHint: dh(t.passwordHint)
  };
}
var gw = class {
  storage;
  accounts = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.accounts = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(xl);
      this.accounts = e.map(vw).filter((t) => !!t);
    } catch (e) {
      console.warn("[HummingOS] Accounts could not be read", e);
    }
    return this.list();
  }
  list() {
    return this.accounts.slice().sort((e, t) => e.createdAt - t.createdAt);
  }
  get(e) {
    return e && this.accounts.find((t) => t.id === e) || null;
  }
  findByName(e) {
    const t = Yo(e).toLowerCase();
    return t && this.accounts.find((r) => r.name.toLowerCase() === t) || null;
  }
  hasPassword(e) {
    return !!(e?.passwordHash && e?.passwordSalt);
  }
  verifyPassword(e, t) {
    return !e?.passwordHash || !e.passwordSalt ? !1 : nf(String(t || ""), e.passwordSalt) === e.passwordHash;
  }
  async persist(e) {
    if (!this.storage?.storePut) throw new Error("Account storage is not available.");
    await this.storage.storePut(xl, e);
    const t = this.accounts.findIndex((r) => r.id === e.id);
    return t >= 0 ? this.accounts[t] = e : this.accounts.push(e), e;
  }
  async create(e) {
    const t = Yo(e);
    if (!t) throw new Error("Enter a user name first.");
    const r = this.findByName(t);
    if (r) return r;
    const n = Date.now();
    return this.persist({
      id: pw(),
      name: t,
      createdAt: n,
      updatedAt: n
    });
  }
  async ensure(e) {
    const t = Yo(e);
    if (!t) throw new Error("Enter a user name first.");
    return this.findByName(t) || this.create(t);
  }
  async rename(e, t) {
    const r = this.get(e), n = Yo(t);
    if (!r) throw new Error("Account was not found.");
    if (!n) throw new Error("Enter a user name first.");
    return this.persist({
      ...r,
      name: n,
      updatedAt: Date.now()
    });
  }
  async setPassword(e, t, r = "") {
    const n = this.get(e);
    if (!n) throw new Error("Account was not found.");
    const i = mw();
    return this.persist({
      ...n,
      passwordSalt: i,
      passwordHash: nf(String(t || ""), i),
      passwordHint: dh(r),
      updatedAt: Date.now()
    });
  }
  async setAvatar(e, t) {
    const r = this.get(e);
    if (!r) throw new Error("Account was not found.");
    const n = /^data:image\//i.test(t) ? t : void 0;
    return this.persist({
      ...r,
      avatar: n,
      updatedAt: Date.now()
    });
  }
  async clearAvatar(e) {
    const t = this.get(e);
    if (!t) throw new Error("Account was not found.");
    return this.persist({
      ...t,
      avatar: void 0,
      updatedAt: Date.now()
    });
  }
  async remove(e) {
    this.storage?.storeDelete && await this.storage.storeDelete(xl, e), this.accounts = this.accounts.filter((t) => t.id !== e);
  }
};
function ww(e) {
  return new Promise((t, r) => {
    const n = new FileReader();
    n.onload = () => t(String(n.result || "")), n.onerror = () => r(n.error || /* @__PURE__ */ new Error("Could not read the picture.")), n.readAsDataURL(e);
  });
}
async function bw(e) {
  if (typeof createImageBitmap == "function") try {
    const r = await createImageBitmap(e);
    return {
      image: r,
      width: r.width,
      height: r.height,
      close: () => r.close?.()
    };
  } catch {
  }
  const t = URL.createObjectURL(e);
  try {
    const r = new Image();
    return await new Promise((n, i) => {
      r.onload = () => n(), r.onerror = () => i(/* @__PURE__ */ new Error("The selected file is not a readable image.")), r.src = t;
    }), {
      image: r,
      width: r.naturalWidth || r.width,
      height: r.naturalHeight || r.height,
      close: () => URL.revokeObjectURL(t)
    };
  } catch (r) {
    throw URL.revokeObjectURL(t), r;
  }
}
function Al(e, t, r) {
  return new Promise((n) => e.toBlob((i) => n(i), t, r));
}
async function _w(e, t = {}) {
  const r = Math.max(32, Math.min(512, Math.round(t.size || 256))), n = t.maxBytes || 12582912;
  if (!e || !e.size) throw new Error("Choose a picture file first.");
  if (e.type && !/^image\//i.test(e.type)) throw new Error("Choose an image file (PNG, JPEG, WebP, GIF or SVG).");
  if (e.size > n) throw new Error(`The picture is larger than ${Math.round(n / 1048576)} MB. Choose a smaller image.`);
  const i = await bw(e);
  try {
    if (!i.width || !i.height) throw new Error("The picture has no visible size.");
    const o = document.createElement("canvas");
    o.width = r, o.height = r;
    const s = o.getContext("2d");
    if (!s) throw new Error("This browser cannot resize pictures.");
    const l = Math.min(i.width, i.height), c = Math.max(0, Math.floor((i.width - l) / 2)), u = Math.max(0, Math.floor((i.height - l) / 2));
    s.imageSmoothingEnabled = !0, s.imageSmoothingQuality = "high", s.drawImage(i.image, c, u, l, l, 0, 0, r, r);
    let f = await Al(o, "image/webp", 0.86), d = "image/webp";
    if (f || (s.globalCompositeOperation = "destination-over", s.fillStyle = "#ffffff", s.fillRect(0, 0, r, r), f = await Al(o, "image/jpeg", 0.86), d = "image/jpeg"), !f) throw new Error("The picture could not be saved.");
    if (f.size > 524288 && (f = await Al(o, d === "image/webp" ? "image/webp" : "image/jpeg", 0.65), !f))
      throw new Error("The picture could not be saved.");
    const m = await ww(f);
    return {
      blob: f,
      dataUrl: m,
      width: r,
      height: r,
      bytes: f.size,
      mime: f.type || d
    };
  } finally {
    i.close();
  }
}
function ss(e) {
  return (String(e || "").replace(/\s+/g, " ").trim().charAt(0) || "H").toUpperCase();
}
var ae = class extends Error {
  code;
  details;
  constructor(e, t, r) {
    super(t), this.name = "HmngError", this.code = e, this.details = r;
  }
};
function yw(e) {
  return !!(e && typeof e == "object" && e.name === "HmngError");
}
function hh(e) {
  return e instanceof Error ? e.message : String(e);
}
function tc(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, n]) => t.indexOf(+r) === -1).map(([r, n]) => n);
}
function of(e, t = "|") {
  return e.map((r) => bh(r)).join(t);
}
function rc(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
var kw = class {
  constructor(e) {
    this._getter = e, this._value = void 0;
  }
  get value() {
    const e = this._getter;
    return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
  }
};
function Jc(e) {
  return new kw(e);
}
function Sw(e) {
  return e == null;
}
function Yc(e) {
  const t = e.startsWith("^") ? 1 : 0, r = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, r);
}
function xw(e, t) {
  const r = e / t, n = Math.round(r), i = 4 * Number.EPSILON * Math.max(Math.abs(r), 1);
  return Math.abs(r - n) < i ? 0 : r - n;
}
function Pi(e, t, r) {
  Object.defineProperty(e, t, {
    value: r,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function ph(e) {
  const t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function Xn(e) {
  return ph(e._zod.def) ?? e._zod.def.shape;
}
function mh(e, t, r) {
  Object.defineProperty(e, t, {
    get() {
      const n = r();
      return Pi(this, t, n), n;
    },
    enumerable: !0,
    configurable: !0
  });
}
function vh(e, t, r) {
  t in e ? Pi(e, t, r) : e[t] = r;
}
function Xi(e, t, r, n) {
  const i = Xn(t);
  for (const o of r) {
    const s = Object.getOwnPropertyDescriptor(i, o);
    s.enumerable && (s.get ? mh(e, o, () => {
      const l = t._zod.def.shape[o];
      return n ? n(l, o) : l;
    }) : vh(e, o, n ? n(s.value, o) : s.value));
  }
}
function Aw(e, t) {
  for (const r of Reflect.ownKeys(t)) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.enumerable && (n.get ? mh(e, r, () => t[r]) : vh(e, r, n.value));
  }
}
function Hr(...e) {
  const t = {};
  for (const r of e) {
    const n = Object.getOwnPropertyDescriptors(r);
    Object.assign(t, n);
  }
  return Object.defineProperties({}, t);
}
function Iw(e) {
  return JSON.stringify(e);
}
function Ew(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var gh = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function ga(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
var Tw = /* @__PURE__ */ Jc(() => {
  if (vn.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
  try {
    return new Function(""), !0;
  } catch {
    return !1;
  }
});
function vo(e) {
  if (ga(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  const r = t.prototype;
  return !(ga(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
function wh(e) {
  return vo(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var Ow = /* @__PURE__ */ new Set([
  "string",
  "number",
  "symbol"
]);
function go(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Mi(e, t, r) {
  const n = new e._zod.constr(t ?? e._zod.def);
  return (!t || r?.parent) && (n._zod.parent = e), n;
}
function Ae(e) {
  const t = e;
  if (!t) return {};
  if (typeof t == "string") return { error: () => t };
  if (t?.message !== void 0) {
    if (t?.error !== void 0) throw new Error("Cannot specify both `message` and `error` params");
    t.error = t.message;
  }
  return delete t.message, typeof t.error == "string" ? {
    ...t,
    error: () => t.error
  } : t;
}
function bh(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function Pw(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var _h = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, Mw = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function Nw(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const i = {};
  return Xi(i, e, Va(e, t)), Mi(e, Hr(r, {
    shape: i,
    checks: []
  }));
}
function Va(e, t) {
  const r = Xn(e), n = [];
  for (const i of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(r, i)?.enumerable) throw new Error(`Unrecognized key: "${String(i)}"`);
    t[i] && n.push(i);
  }
  return n;
}
function zw(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
  const i = new Set(Va(e, t)), o = {};
  return Xi(o, e, Reflect.ownKeys(Xn(e)).filter((s) => !i.has(s))), Mi(e, Hr(r, {
    shape: o,
    checks: []
  }));
}
function Cw(e, t) {
  if (!vo(t)) throw new Error("Invalid input to extend: expected a plain object");
  const r = e._zod.def.checks;
  if (r && r.length > 0) {
    const n = Xn(e);
    for (const i of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, i) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return Mi(e, Hr(e._zod.def, { shape: yh(e, t) }));
}
function yh(e, t) {
  const r = {};
  return Xi(r, e, Reflect.ownKeys(Xn(e))), Aw(r, t), r;
}
function Dw(e, t) {
  if (!vo(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
  return Mi(e, Hr(e._zod.def, { shape: yh(e, t) }));
}
function Rw(e, t) {
  if (!t?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const r = {};
  return Xi(r, e, Reflect.ownKeys(Xn(e))), Xi(r, t, Reflect.ownKeys(Xn(t))), Mi(e, Hr(e._zod.def, {
    shape: r,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  }));
}
function sf(e, t, r, n = "partial") {
  const i = t._zod.def.checks;
  if (i && i.length > 0) throw new Error(`.${n}() cannot be used on object schemas containing refinements`);
  const o = r ? new Set(Va(t, r)) : void 0, s = {};
  return Xi(s, t, Reflect.ownKeys(Xn(t)), e && ((l, c) => o && !o.has(c) ? l : new e({
    type: "optional",
    innerType: l
  }))), Mi(t, Hr(t._zod.def, {
    shape: s,
    checks: []
  }));
}
function Lw(e, t, r) {
  const n = r ? new Set(Va(t, r)) : void 0, i = {};
  return Xi(i, t, Reflect.ownKeys(Xn(t)), (o, s) => n && !n.has(s) ? o : new e({
    type: "nonoptional",
    innerType: o
  })), Mi(t, Hr(t._zod.def, { shape: i }));
}
function Gn(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue !== !0) return !0;
  return !1;
}
function Fw(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue === !1) return !0;
  return !1;
}
function oo(e, t) {
  return t.map((r) => {
    var n;
    return (n = r).path ?? (n.path = []), r.path.unshift(e), r;
  });
}
function Zo(e) {
  return typeof e == "string" ? e : e?.message;
}
function af(e) {
  const t = [];
  for (const r of e ?? []) {
    const n = r._zod.def;
    if (!/_(length|size)$|_equals$/.test(n.check)) break;
    const i = n.maximum ?? n.length ?? n.size;
    i >= 0 && t.push([i, r]);
  }
  return t;
}
function nc(e, t, r) {
  var n;
  for (let i = t; i < e.length; i++) (n = e[i]).schema ?? (n.schema = r);
}
function yi(e, t, r) {
  var n;
  const i = e.inst?._zod?.traits;
  i?.has("$ZodType") && (i.has("$ZodCheck") ? (n = e).schema ?? (n.schema = e.inst) : e.schema = e.inst);
  const o = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, s = e.message ? e.message : Zo(e.inst?._zod.def?.error?.(e)) ?? Zo(o?.(e)) ?? Zo(t?.error?.(e)) ?? Zo(r.customError?.(e)) ?? Zo(r.localeError?.(e)) ?? "Invalid input", l = {};
  for (const c of Object.keys(e))
    c === "inst" || c === "schema" || c === "continue" || c === "input" || c === "__proto__" || (l[c] = e[c]);
  return l.path ?? (l.path = []), l.message = s, t?.reportInput && (l.input = e.input), l;
}
var jw = /[\uD800-\uDBFF]/;
function Xc(e) {
  const t = e.length;
  if (!jw.test(e)) return t;
  let r = t;
  for (let n = 0; n < t - 1; n++) (e.charCodeAt(n) & 64512) === 55296 && (e.charCodeAt(n + 1) & 64512) === 56320 && (r--, n++);
  return r;
}
function Qc(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Hw(e) {
  const t = typeof e;
  switch (t) {
    case "number":
      return Number.isNaN(e) ? "nan" : "number";
    case "object": {
      if (e === null) return "null";
      if (Array.isArray(e)) return "array";
      const r = e;
      if (r && Object.getPrototypeOf(r) !== Object.prototype && "constructor" in r && r.constructor) return r.constructor.name;
    }
  }
  return t;
}
function ks(...e) {
  const [t, r, n] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: r,
    inst: n
  } : { ...t };
}
function $w(e, t) {
  for (const r in t) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.get ? Object.defineProperty(e, r, {
      ...n,
      enumerable: !1
    }) : Bw(e, r, n.value);
  }
}
function ki(e, t, r, n = !0) {
  return Object.defineProperty(e, t, {
    configurable: !0,
    writable: !0,
    enumerable: n,
    value: r
  }), r;
}
function kh(e, t, r) {
  return ki(e, t, r, !1);
}
// @__NO_SIDE_EFFECTS__
function Sh(e, t) {
  for (const r in e) {
    const n = e[r];
    Object.defineProperty(t, r, {
      configurable: !0,
      enumerable: !0,
      get() {
        return ki(this, r, n(this));
      },
      set(i) {
        ki(this, r, i);
      }
    });
  }
  return t;
}
function Bw(e, t, r) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? r : ki(this, t, r.bind(this));
    },
    set(n) {
      ki(this, t, n);
    }
  });
}
function Ww(e, t) {
  const r = Object.getPrototypeOf(e);
  return t in r ? void 0 : r;
}
var Il, si = !1, Uw = {
  configurable: !0,
  get() {
    si = !0;
  }
};
function ht(e, t, r) {
  const n = Object.getPrototypeOf(e._zod);
  if (t in n && Il !== e._zod) {
    Il = void 0;
    return;
  }
  Il = e._zod, Object.defineProperty(n, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, Uw);
      const i = si;
      si = !1;
      try {
        const o = r(this);
        return si ? delete this[t] : Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          value: o
        }), si = si || i, o;
      } catch (o) {
        throw delete this[t], si = si || i, o;
      }
    },
    set(i) {
      Object.defineProperty(this, t, {
        configurable: !0,
        writable: !0,
        value: i
      });
    }
  });
}
function qw(e, t, r, n) {
  const i = Ww(e, t);
  i && Object.defineProperty(i, t, {
    configurable: !0,
    get() {
      const o = {
        configurable: !0,
        writable: !0,
        enumerable: n,
        value: void 0
      };
      return Object.defineProperty(this, t, o), o.value = r(this), Object.defineProperty(this, t, o), o.value;
    },
    set(o) {
      Object.defineProperty(this, t, {
        configurable: !0,
        writable: !0,
        enumerable: n,
        value: o
      });
    }
  });
}
var Zw = "~constantCatch";
function Gw(e) {
  const t = () => e;
  return t[Zw] = !0, t;
}
var lf, El = {
  value: void 0,
  enumerable: !1
}, cf = "captureStackTrace" in Error ? Error : null;
function Vw(e) {
  const t = cf;
  if (t) {
    const r = t.stackTraceLimit;
    if (typeof r == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return cf = null, new e();
      }
      try {
        return new e();
      } finally {
        t.stackTraceLimit = r;
      }
    }
  }
  return new e();
}
// @__NO_SIDE_EFFECTS__
function K(e, t, r, n) {
  function i(d) {
    this.def = d, this.constr = f, this.traits = /* @__PURE__ */ new Set();
  }
  i.prototype = {};
  const o = r, s = o && /* @__PURE__ */ new WeakSet();
  function l(d, m) {
    if (d._zod) {
      if (d._zod.traits.has(e)) return;
    } else {
      El.value = new i(m);
      try {
        Object.defineProperty(d, "_zod", El);
      } finally {
        El.value = void 0;
      }
    }
    if (d._zod.traits.add(e), t(d, m), s) {
      const p = Object.getPrototypeOf(d), w = d._zod.constr.prototype;
      let g = p;
      for (; g && g !== w; ) g = Object.getPrototypeOf(g);
      const S = g ?? p;
      s.has(S) || (s.add(S), $w(S, o));
    }
    const h = f.prototype;
    for (const p in h)
      Object.prototype.hasOwnProperty.call(h, p) && (p in d || (d[p] = h[p].bind(d)));
  }
  const c = n?.Parent ?? Object;
  class u extends c {
  }
  Object.defineProperty(u, "name", { value: e });
  function f(d) {
    const m = n?.Parent ? Vw(u) : this;
    l(m, d);
    const h = m._zod.deferred;
    if (h) {
      for (const w of h) w();
      m._zod.deferred = void 0;
    }
    const p = globalThis.__zod_globalConfig?.postProcessor;
    return p && p(m), m;
  }
  return Object.defineProperty(f, "init", { value: l }), Object.defineProperty(f, Symbol.hasInstance, { value: (d) => n?.Parent && d instanceof n.Parent ? !0 : d?._zod?.traits?.has(e) }), Object.defineProperty(f, "name", { value: e }), f;
}
var Gi = class extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}, xh = class extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
  }
};
(lf = globalThis).__zod_globalConfig ?? (lf.__zod_globalConfig = {});
var vn = globalThis.__zod_globalConfig;
function Cn(e) {
  return e && Object.assign(vn, e), vn;
}
function Kw() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, rc, 2)), e.message;
}
function Jw(e) {
  this._zod.message = e;
}
var Yw = {
  get: Kw,
  set: Jw,
  enumerable: !0,
  configurable: !0
}, Tl = {
  value: void 0,
  enumerable: !1
}, uf = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), Xw = (e, t) => {
  e.name = "$ZodError", Tl.value = t, Object.defineProperty(e, "issues", Tl), Tl.value = void 0, Object.defineProperty(e, "message", Yw);
  const r = Object.getPrototypeOf(e);
  uf.has(r) || (uf.add(r), Object.defineProperty(r, "toString", {
    configurable: !0,
    enumerable: !1,
    get() {
      const n = () => this.message;
      return Object.defineProperty(this, "toString", {
        value: n,
        configurable: !0,
        writable: !0
      }), n;
    },
    set(n) {
      Object.defineProperty(this, "toString", {
        value: n,
        configurable: !0,
        writable: !0
      });
    }
  }));
}, Qw = /* @__PURE__ */ K("$ZodError", Xw);
function eb(e, t, r) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
    value: r(),
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[t] = r()), e[t];
}
function tb(e, t = (r) => r.message) {
  const r = {}, n = [];
  for (const i of e.issues) i.path.length > 0 ? eb(r, i.path[0], () => []).push(t(i)) : n.push(t(i));
  return {
    formErrors: n,
    fieldErrors: r
  };
}
function rb(e, t = (r) => r.message) {
  const r = { _errors: [] }, n = (i, o = []) => {
    for (const s of i.issues) if (s.code === "invalid_union" && s.errors.length) s.errors.map((l) => n({ issues: l }, [...o, ...s.path]));
    else if (s.code === "invalid_key") n({ issues: s.issues }, [...o, ...s.path]);
    else if (s.code === "invalid_element") n({ issues: s.issues }, [...o, ...s.path]);
    else {
      const l = [...o, ...s.path];
      if (l.length === 0) r._errors.push(t(s));
      else {
        let c = r, u = 0;
        for (; u < l.length; ) {
          const f = l[u], d = u === l.length - 1;
          if (f === "_errors") {
            d && c._errors.push(t(s)), u++;
            continue;
          }
          Object.prototype.hasOwnProperty.call(c, f) || Object.defineProperty(c, f, {
            value: { _errors: [] },
            enumerable: !0,
            writable: !0,
            configurable: !0
          });
          const m = c[f];
          d && m._errors.push(t(s)), c = m, u++;
        }
      }
    }
  };
  return n(e), r;
}
function Ka(e, t) {
  return {
    callee: t?.callee ?? e,
    Err: t?.Err
  };
}
var eu = (e) => {
  const t = (r, n, i, o) => {
    const s = i ? {
      ...i,
      async: !1
    } : { async: !1 }, l = r._zod.run({
      value: n,
      issues: []
    }, s);
    if (l instanceof Promise) throw new Gi();
    if (l.issues.length) {
      const c = new (o?.Err ?? e)(l.issues.map((u) => yi(u, s, Cn())));
      throw gh(c, o?.callee ?? t), c;
    }
    return l.value;
  };
  return t;
}, tu = (e) => {
  const t = async (r, n, i, o) => {
    const s = i ? {
      ...i,
      async: !0
    } : { async: !0 };
    let l = r._zod.run({
      value: n,
      issues: []
    }, s);
    if (l instanceof Promise && (l = await l), l.issues.length) {
      const c = new (o?.Err ?? e)(l.issues.map((u) => yi(u, s, Cn())));
      throw gh(c, o?.callee ?? t), c;
    }
    return l.value;
  };
  return t;
}, ru = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    async: !1
  } : { async: !1 }, o = t._zod.run({
    value: r,
    issues: []
  }, i);
  if (o instanceof Promise) throw new Gi();
  return o.issues.length ? Ah(e, o.issues, i) : {
    success: !0,
    data: o.value
  };
};
function Ah(e, t, r) {
  let n;
  return {
    success: !1,
    get error() {
      return n || (n = new e(t.map((i) => yi(i, r, Cn()))), t = void 0, r = void 0), n;
    },
    set error(i) {
      n = i, t = void 0, r = void 0;
    }
  };
}
var nu = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    async: !0
  } : { async: !0 };
  let o = t._zod.run({
    value: r,
    issues: []
  }, i);
  return o instanceof Promise && (o = await o), o.issues.length ? Ah(e, o.issues, i) : {
    success: !0,
    data: o.value
  };
}, nb = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), ib = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), ob = ((e, t, r) => {
  const n = e._zod.bag.validator;
  if (n !== void 0) {
    if (n(t) !== nb) return !0;
    if (n.definite === !0 && r === void 0) return !1;
  }
  return sb(e, t, r);
});
function sb(e, t, r) {
  const n = r ? {
    ...r,
    async: !1,
    abortEarly: !0
  } : {
    async: !1,
    abortEarly: !0
  }, i = e._zod.bag.fallbackRun;
  let o;
  if (i ? (n[ib] = !0, o = i({
    value: t,
    issues: []
  }, n)) : o = e._zod.run({
    value: t,
    issues: []
  }, n), o instanceof Promise) throw new Gi();
  return o.issues.length === 0;
}
var ab = async (e, t, r) => {
  const n = r ? {
    ...r,
    async: !0,
    abortEarly: !0
  } : {
    async: !0,
    abortEarly: !0
  };
  let i = e._zod.run({
    value: t,
    issues: []
  }, n);
  return i instanceof Promise && (i = await i), i.issues.length === 0;
}, lb = (e) => {
  const t = eu(e), r = (n, i, o, s) => {
    const l = o ? {
      ...o,
      direction: "backward"
    } : { direction: "backward" };
    return t(n, i, l, Ka(r, s));
  };
  return r;
}, cb = (e) => {
  const t = eu(e), r = (n, i, o, s) => t(n, i, o, Ka(r, s));
  return r;
}, ub = (e) => {
  const t = tu(e), r = async (n, i, o, s) => {
    const l = o ? {
      ...o,
      direction: "backward"
    } : { direction: "backward" };
    return await t(n, i, l, Ka(r, s));
  };
  return r;
}, fb = (e) => {
  const t = tu(e), r = async (n, i, o, s) => await t(n, i, o, Ka(r, s));
  return r;
}, db = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return ru(e)(t, r, i);
}, hb = (e) => (t, r, n) => ru(e)(t, r, n), pb = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return nu(e)(t, r, i);
}, mb = (e) => async (t, r, n) => nu(e)(t, r, n), vb = /^[cC][0-9a-z]{6,}$/, gb = /^[0-9a-z]+$/, wb = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, bb = /^[0-9a-vA-V]{20}$/, _b = /^[A-Za-z0-9]{27}$/, yb = /^[a-zA-Z0-9_-]{21}$/;
function kb(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var Sb = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, xb = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, ff = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Ab = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Ib = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function Eb() {
  return new RegExp(Ib, "u");
}
var Tb = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Ob = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Pb = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Mb = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Nb = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, zb = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, Cb = /^https?$/, Db = /^\+[1-9]\d{6,14}$/, Ih = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function Rb(e) {
  return new RegExp(`^${e}$`);
}
var Lb = /* @__PURE__ */ Rb(Ih);
function ic(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Fb(e) {
  return new RegExp(`^${ic(e)}$`);
}
function jb(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${ic({
    precision: e.precision,
    seconds: !0
  })}(?:${t.join("|")})`, n = e.local ? `${r}|${ic({ precision: e.precision })}` : r;
  return new RegExp(`^${Ih}T(?:${n})$`);
}
var Hb = /^[\s\S]{0,}$/, $b = /^-?\d+$/, iu = /^-?\d+(?:\.\d+)?$/, Bb = /^(?:true|false)$/i, Wb = /^[^A-Z]*$/, Ub = /^[^a-z]*$/, Nr = /* @__PURE__ */ K("$ZodCheck", (e, t) => {
  var r;
  e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
}), ou = (e) => {
  const t = e.value;
  return !Sw(t) && t.length !== void 0;
}, wa = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, Eh = /* @__PURE__ */ K("$ZodCheckLessThan", (e, t) => {
  Nr.init(e, t);
  const r = wa[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value <= t.value : n.value < t.value) || n.issues.push({
      origin: wa[typeof n.value] ?? r,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), Th = /* @__PURE__ */ K("$ZodCheckGreaterThan", (e, t) => {
  Nr.init(e, t);
  const r = wa[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value >= t.value : n.value > t.value) || n.issues.push({
      origin: wa[typeof n.value] ?? r,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), qb = /* @__PURE__ */ K("$ZodCheckMultipleOf", (e, t) => {
  Nr.init(e, t), e._zod.check = (r) => {
    if (typeof r.value != typeof t.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof r.value == "bigint" ? t.value !== BigInt(0) && r.value % t.value === BigInt(0) : xw(r.value, t.value) === 0) || r.issues.push({
      origin: typeof r.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Zb = /* @__PURE__ */ K("$ZodCheckNumberFormat", (e, t) => {
  Nr.init(e, t), t.format = t.format || "float64";
  const r = t.format?.includes("int"), n = r ? "int" : "number", [i, o] = _h[t.format];
  e._zod.check = (s) => {
    const l = s.value;
    if (r) {
      if (!Number.isInteger(l)) {
        s.issues.push({
          expected: n,
          format: t.format,
          code: "invalid_type",
          continue: !1,
          input: l,
          inst: e
        });
        return;
      }
      if (!Number.isSafeInteger(l)) {
        l > 0 ? s.issues.push({
          input: l,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: n,
          inclusive: !0,
          continue: !t.abort
        }) : s.issues.push({
          input: l,
          code: "too_small",
          minimum: Number.MIN_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: n,
          inclusive: !0,
          continue: !t.abort
        });
        return;
      }
    }
    l < i && s.issues.push({
      origin: "number",
      input: l,
      code: "too_small",
      minimum: i,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    }), l > o && s.issues.push({
      origin: "number",
      input: l,
      code: "too_big",
      maximum: o,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    });
  };
}), Gb = /* @__PURE__ */ K("$ZodCheckMaxLength", (e, t) => {
  var r;
  Nr.init(e, t), (r = e._zod.def).when ?? (r.when = ou), e._zod.check = (n) => {
    const i = n.value, o = i.length;
    if ((typeof i == "string" && o > t.maximum ? Xc(i) : o) <= t.maximum) return;
    const s = Qc(i);
    n.issues.push({
      origin: s,
      code: "too_big",
      maximum: t.maximum,
      inclusive: !0,
      input: i,
      inst: e,
      continue: !t.abort
    });
  };
}), Vb = /* @__PURE__ */ K("$ZodCheckMinLength", (e, t) => {
  var r;
  Nr.init(e, t), (r = e._zod.def).when ?? (r.when = ou), e._zod.check = (n) => {
    const i = n.value, o = i.length;
    if ((typeof i == "string" && o >= t.minimum && o < t.minimum * 2 ? Xc(i) : o) >= t.minimum) return;
    const s = Qc(i);
    n.issues.push({
      origin: s,
      code: "too_small",
      minimum: t.minimum,
      inclusive: !0,
      input: i,
      inst: e,
      continue: !t.abort
    });
  };
}), Kb = /* @__PURE__ */ K("$ZodCheckLengthEquals", (e, t) => {
  var r;
  Nr.init(e, t), (r = e._zod.def).when ?? (r.when = ou), e._zod.check = (n) => {
    const i = n.value, o = i.length, s = typeof i == "string" && o >= t.length && o <= t.length * 2 ? Xc(i) : o;
    if (s === t.length) return;
    const l = Qc(i), c = s > t.length;
    n.issues.push({
      origin: l,
      ...c ? {
        code: "too_big",
        maximum: t.length
      } : {
        code: "too_small",
        minimum: t.length
      },
      inclusive: !0,
      exact: !0,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Ja = /* @__PURE__ */ K("$ZodCheckStringFormat", (e, t) => {
  var r, n;
  Nr.init(e, t), t.pattern ? (r = e._zod).check ?? (r.check = (i) => {
    t.pattern.lastIndex = 0, !t.pattern.test(i.value) && i.issues.push({
      origin: "string",
      code: "invalid_format",
      format: t.format,
      input: i.value,
      ...t.pattern ? { pattern: t.pattern.toString() } : {},
      inst: e,
      continue: !t.abort
    });
  }) : (n = e._zod).check ?? (n.check = () => {
  });
}), Jb = /* @__PURE__ */ K("$ZodCheckRegex", (e, t) => {
  Ja.init(e, t), e._zod.check = (r) => {
    t.pattern.lastIndex = 0, !t.pattern.test(r.value) && r.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: r.value,
      pattern: t.pattern.toString(),
      inst: e,
      continue: !t.abort
    });
  };
}), Yb = /* @__PURE__ */ K("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = Wb), Ja.init(e, t);
}), Xb = /* @__PURE__ */ K("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = Ub), Ja.init(e, t);
}), Qb = /* @__PURE__ */ K("$ZodCheckIncludes", (e, t) => {
  Nr.init(e, t);
  const r = go(t.includes);
  t.pattern = new RegExp(typeof t.position == "number" ? `^.{${t.position},}${r}` : r), e._zod.check = (n) => {
    n.value.includes(t.includes, t.position) || n.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: t.includes,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), e_ = /* @__PURE__ */ K("$ZodCheckStartsWith", (e, t) => {
  Nr.init(e, t);
  const r = new RegExp(`^${go(t.prefix)}.*`);
  t.pattern ?? (t.pattern = r), e._zod.check = (n) => {
    n.value.startsWith(t.prefix) || n.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: t.prefix,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), t_ = /* @__PURE__ */ K("$ZodCheckEndsWith", (e, t) => {
  Nr.init(e, t);
  const r = new RegExp(`.*${go(t.suffix)}$`);
  t.pattern ?? (t.pattern = r), e._zod.check = (n) => {
    n.value.endsWith(t.suffix) || n.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: t.suffix,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), r_ = /* @__PURE__ */ K("$ZodCheckOverwrite", (e, t) => {
  Nr.init(e, t), e._zod.check = (r) => {
    r.value = t.tx(r.value);
  };
}), n_ = class {
  constructor(e = [], t = {}) {
    this.content = [], this.indent = 0, this.args = e, this.closed = t;
  }
  indented(e) {
    this.indent += 1;
    try {
      e(this);
    } finally {
      this.indent -= 1;
    }
  }
  write(e) {
    if (typeof e == "function") {
      e(this, { execution: "sync" }), e(this, { execution: "async" });
      return;
    }
    const t = e.split(`
`).filter((i) => i), r = Math.min(...t.map((i) => i.length - i.trimStart().length)), n = t.map((i) => i.slice(r)).map((i) => " ".repeat(this.indent * 2) + i);
    for (const i of n) this.content.push(i);
  }
  compile() {
    const e = Function, t = this?.content ?? [""];
    return new e(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed));
  }
}, i_ = {
  major: 4,
  minor: 6,
  patch: 7
}, Lt = /* @__PURE__ */ K("$ZodType", (e, t) => {
  var r;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = i_;
  const n = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...n ?? []] : n?.length ? [...n] : [];
  for (const o of i) for (const s of o._zod.onattach) s(e);
  if (i.length === 0)
    (r = e._zod).deferred ?? (r.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const o = (l, c, u) => {
      if (l.memo) return l;
      let f = Gn(l), d;
      for (const m of c) {
        if (m._zod.def.when) {
          if (Fw(l) || !m._zod.def.when(l)) continue;
        } else if (f) continue;
        const h = l.issues.length, p = m._zod.check(l);
        if (p instanceof Promise && u?.async === !1) throw new Gi();
        if (d || p instanceof Promise) d = (d ?? Promise.resolve()).then(async () => {
          await p, l.issues.length !== h && (nc(l.issues, h, e), f || (f = Gn(l, h)));
        });
        else {
          if (l.issues.length === h) continue;
          nc(l.issues, h, e), f || (f = Gn(l, h));
        }
      }
      return d ? d.then(() => l) : l;
    }, s = (l, c, u) => {
      if (Gn(l))
        return l.aborted = !0, l;
      const f = o(c, i, u);
      if (f instanceof Promise) {
        if (u.async === !1) throw new Gi();
        return f.then((d) => e._zod.parse(d, u));
      }
      return e._zod.parse(f, u);
    };
    e._zod.run = (l, c) => {
      if (c.skipChecks) return e._zod.parse(l, c);
      if (c.direction === "backward") {
        const f = e._zod.parse({
          value: l.value,
          issues: []
        }, {
          ...c,
          skipChecks: !0
        });
        return f instanceof Promise ? f.then((d) => s(d, l, c)) : s(f, l, c);
      }
      const u = e._zod.parse(l, c);
      if (u instanceof Promise) {
        if (c.async === !1) throw new Gi();
        return u.then((f) => o(f, i, c));
      }
      return o(u, i, c);
    };
  }
}, {
  get "~standard"() {
    return kh(this, "~standard", Ph(this));
  },
  set "~standard"(e) {
    ki(this, "~standard", e);
  }
}), Oh = (e, t) => e.issues.length ? { issues: e.issues.map((r) => yi(r, t, Cn())) } : { value: e.value };
async function o_(e, t) {
  const r = { async: !0 };
  return Oh(await e._zod.run({
    value: t,
    issues: []
  }, r), r);
}
function Ph(e) {
  return {
    validate: (t) => {
      const r = { async: !1 };
      try {
        const n = e._zod.run({
          value: t,
          issues: []
        }, r);
        if (!(n instanceof Promise)) return Oh(n, r);
      } catch {
      }
      return o_(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
var su = /* @__PURE__ */ K("$ZodString", (e, t) => {
  Lt.init(e, t), e._zod.pattern = t.pattern ?? Hb, e._zod.parse = (r, n) => {
    if (t.coerce) try {
      r.value = String(r.value);
    } catch {
    }
    return typeof r.value == "string" || r.issues.push({
      expected: "string",
      code: "invalid_type",
      input: r.value,
      inst: e
    }), r;
  };
}), Ct = /* @__PURE__ */ K("$ZodStringFormat", (e, t) => {
  Ja.init(e, t), su.init(e, t);
}), s_ = /* @__PURE__ */ K("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = xb), Ct.init(e, t);
}), a_ = /* @__PURE__ */ K("$ZodUUID", (e, t) => {
  if (t.version) {
    const r = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    }[t.version];
    if (r === void 0) throw new Error(`Invalid UUID version: "${t.version}"`);
    t.pattern ?? (t.pattern = ff(r));
  } else t.pattern ?? (t.pattern = ff());
  Ct.init(e, t);
}), l_ = /* @__PURE__ */ K("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = Ab), Ct.init(e, t);
});
function Mh(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function c_(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? Mh(e) || 2 : u_(e, t);
}
function u_(e, t) {
  if (!t.normalize && t.protocol?.source === Cb.source && !/^https?:\/\//i.test(e)) return 1;
  try {
    if (typeof URL < "u") {
      const r = URL;
      if (typeof r.parse == "function") return r.parse(e) ?? 2;
    }
    return new URL(e);
  } catch {
    return 2;
  }
}
var f_ = /[\t\n\r]/g;
function df(e) {
  return e.replace(f_, "");
}
function d_(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function h_(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var p_ = /* @__PURE__ */ K("$ZodURL", (e, t) => {
  Ct.init(e, t), e._zod.check = (r) => {
    try {
      const n = r.value.trim(), i = c_(n, t);
      if (i === 1) {
        r.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: r.value,
          inst: e,
          continue: !t.abort
        });
        return;
      }
      if (i === 2) {
        r.issues.push({
          code: "invalid_format",
          format: "url",
          input: r.value,
          inst: e,
          continue: !t.abort
        });
        return;
      }
      if (i === !0) {
        r.value = df(n);
        return;
      }
      t.hostname && !d_(i, t.hostname) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !h_(i, t.protocol) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), r.value = t.normalize ? i.href : df(n);
      return;
    } catch {
      r.issues.push({
        code: "invalid_format",
        format: "url",
        input: r.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
}), m_ = /* @__PURE__ */ K("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = Eb()), Ct.init(e, t);
}), v_ = /* @__PURE__ */ K("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? yb : kb(t.length)), Ct.init(e, t);
}), g_ = /* @__PURE__ */ K("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = vb), Ct.init(e, t);
}), w_ = /* @__PURE__ */ K("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = gb), Ct.init(e, t);
}), b_ = /* @__PURE__ */ K("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = wb), Ct.init(e, t);
}), __ = /* @__PURE__ */ K("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = bb), Ct.init(e, t);
}), y_ = /* @__PURE__ */ K("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = _b), Ct.init(e, t);
}), k_ = /* @__PURE__ */ K("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = jb(t)), Ct.init(e, t);
}), S_ = /* @__PURE__ */ K("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Lb), Ct.init(e, t);
}), x_ = /* @__PURE__ */ K("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = Fb(t)), Ct.init(e, t);
}), A_ = /* @__PURE__ */ K("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = Sb), Ct.init(e, t);
}), I_ = /* @__PURE__ */ K("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Tb), Ct.init(e, t);
}), E_ = /^[0-9a-fA-F:.]+$/;
function Nh(e) {
  return E_.test(e) ? Mh(`http://[${e}]`) : !1;
}
var T_ = /* @__PURE__ */ K("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = Ob), Ct.init(e, t), e._zod.check = (r) => {
    Nh(r.value) || r.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), O_ = /* @__PURE__ */ K("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = Pb), Ct.init(e, t);
});
function P_(e) {
  const t = e.split("/");
  if (t.length !== 2) return !1;
  const [r, n] = t;
  if (!n) return !1;
  const i = Number(n);
  return `${i}` !== n || i < 0 || i > 128 ? !1 : Nh(r);
}
var M_ = /* @__PURE__ */ K("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = Mb), Ct.init(e, t), e._zod.check = (r) => {
    P_(r.value) || r.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function zh(e) {
  if (e === "") return !0;
  if (/\s/.test(e) || e.length % 4 !== 0) return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
var Ch = /^[0-9a-zA-Z+/]*={0,2}$/, N_ = /* @__PURE__ */ K("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = Ch), Ct.init(e, t), e._zod.check = (r) => {
    zh(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), au = /^[A-Za-z0-9_-]*$/;
function z_(e) {
  if (!au.test(e)) return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/");
  return zh(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var C_ = /* @__PURE__ */ K("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = au), Ct.init(e, t), e._zod.check = (r) => {
    z_(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), D_ = /* @__PURE__ */ K("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = Db), Ct.init(e, t);
});
function R_(e, t = null) {
  try {
    const r = e.split(".");
    if (r.length !== 3) return !1;
    const [n] = r;
    if (!n) return !1;
    const i = JSON.parse(atob(n));
    return !("typ" in i && i?.typ !== "JWT" || !i.alg || t && (!("alg" in i) || i.alg !== t));
  } catch {
    return !1;
  }
}
var L_ = /* @__PURE__ */ K("$ZodJWT", (e, t) => {
  Ct.init(e, t), e._zod.check = (r) => {
    R_(r.value, t.alg) || r.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Dh = /* @__PURE__ */ K("$ZodNumber", (e, t) => {
  Lt.init(e, t), e._zod.pattern = iu, e._zod.parse = (r, n) => {
    if (t.coerce) try {
      r.value = Number(r.value);
    } catch {
    }
    const i = r.value;
    if (typeof i == "number" && !Number.isNaN(i) && Number.isFinite(i)) return r;
    const o = typeof i == "number" ? Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : String(i) : void 0;
    return r.issues.push({
      expected: "number",
      code: "invalid_type",
      input: i,
      inst: e,
      ...o ? { received: o } : {}
    }), r;
  };
}), F_ = /* @__PURE__ */ K("$ZodNumberFormat", (e, t) => {
  Zb.init(e, t), Dh.init(e, t);
}), j_ = /* @__PURE__ */ K("$ZodBoolean", (e, t) => {
  Lt.init(e, t), e._zod.pattern = Bb, e._zod.parse = (r, n) => {
    if (t.coerce) try {
      r.value = !!r.value;
    } catch {
    }
    const i = r.value;
    return typeof i == "boolean" || r.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input: i,
      inst: e
    }), r;
  };
}), H_ = /* @__PURE__ */ K("$ZodUnknown", (e, t) => {
  Lt.init(e, t), e._zod.parse = (r) => r;
}), $_ = /* @__PURE__ */ K("$ZodNever", (e, t) => {
  Lt.init(e, t), e._zod.parse = (r, n) => (r.issues.push({
    expected: "never",
    code: "invalid_type",
    input: r.value,
    inst: e
  }), r);
});
function B_(e, t) {
  const r = af(e._zod.def.checks);
  if (!r.length) return;
  const n = Math.min(...r.map((o) => o[0])), i = e._zod.parse;
  e._zod.parse = (o, s) => {
    const l = t(o.value);
    if (l > n && !s?.skipChecks && s?.direction !== "backward") {
      for (const [c, u] of af(e._zod.def.checks)) if (l > c && u._zod.def.when(o)) {
        const f = o.issues.length;
        return u._zod.check(o), o.issues[f].continue = !1, nc(o.issues, f, e), o;
      }
    }
    return i(o, s);
  };
}
var W_ = (e) => Array.isArray(e) ? e.length : -1;
function hf(e, t, r) {
  e.issues.length && t.issues.push(...oo(r, e.issues)), t.value[r] = e.value;
}
var U_ = /* @__PURE__ */ K("$ZodArray", (e, t) => {
  Lt.init(e, t);
  const r = vn.memoizer;
  r?.attach(e), e._zod.parse = (n, i) => {
    const o = n.value;
    if (!Array.isArray(o))
      return n.issues.push({
        expected: "array",
        code: "invalid_type",
        input: o,
        inst: e
      }), n;
    n.value = r ? r.alloc(e, n, Array(o.length), i) : Array(o.length);
    const s = [], l = i?.abortEarly;
    for (let c = 0; c < o.length; c++) {
      const u = o[c], f = t.element._zod.run({
        value: u,
        issues: []
      }, i);
      if (f instanceof Promise) s.push(f.then((d) => hf(d, n, c)));
      else if (hf(f, n, c), l && f.issues.length !== 0 && Gn(f)) break;
    }
    return s.length ? Promise.all(s).then(() => n) : n;
  }, B_(e, W_);
});
function ba(e, t, r, n, i, o) {
  const s = r in n, l = o === "optional";
  if (!(!s && l && i === "optional")) {
    if (e.issues.length) {
      if (i !== void 0 && l && !s) return;
      t.issues.push(...oo(r, e.issues));
    }
    if (!s && i === void 0) {
      e.issues.length || t.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [r]
      });
      return;
    }
    e.value === void 0 ? (s || i === "defaulted" && !l) && (t.value[r] = void 0) : t.value[r] = e.value;
  }
}
var q_ = [];
function Rh(e) {
  const t = Object.keys(e.shape), r = Object.getOwnPropertySymbols(e.shape), n = r.length ? r : q_, i = n.length ? [...t, ...n] : t;
  for (const s of i) if (!e.shape?.[s]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(s)}": expected a Zod schema`);
  const o = Pw(e.shape);
  return {
    ...e,
    allKeys: i,
    symbolKeys: n,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(o)
  };
}
function Lh(e, t, r, n, i, o, s) {
  const l = [], c = i.keySet, u = i.catchall._zod, f = u.def.type, d = u.optin, m = u.optout;
  let h = 0;
  for (const p in t) {
    if (s && r.issues.length !== h) {
      if (Gn(r, h)) break;
      h = r.issues.length;
    }
    if (c.has(p)) continue;
    if (p === "__proto__") {
      f === "never" && l.push(p);
      continue;
    }
    if (f === "never") {
      l.push(p);
      continue;
    }
    const w = u.run({
      value: t[p],
      issues: []
    }, n);
    w instanceof Promise ? e.push(w.then((g) => ba(g, r, p, t, d, m))) : ba(w, r, p, t, d, m);
  }
  return l.length && r.issues.push({
    code: "unrecognized_keys",
    keys: l,
    input: t,
    inst: o,
    continue: !0
  }), e.length ? Promise.all(e).then(() => r) : r;
}
var Z_ = /* @__PURE__ */ K("$ZodObject", (e, t) => {
  Lt.init(e, t);
  const r = Object.getOwnPropertyDescriptor(t, "shape"), n = r?.get ? r.get.raw : t.shape ?? {};
  if (n) {
    const u = () => {
      const f = { ...n };
      return Object.defineProperty(t, "shape", { value: f }), u.raw = f, f;
    };
    u.raw = n, Object.defineProperty(t, "shape", { get: u });
  }
  const i = Jc(() => Rh(t));
  ht(e, "propValues", (u) => {
    const f = u.def.shape, d = {};
    for (const m in f) {
      const h = f[m]._zod;
      if (h.values) {
        Object.prototype.hasOwnProperty.call(d, m) || Pi(d, m, /* @__PURE__ */ new Set());
        for (const p of h.values) d[m].add(p);
        h.optin !== void 0 && d[m].add(void 0);
      }
    }
    return d;
  });
  const o = ga, s = t.catchall;
  let l;
  const c = vn.memoizer;
  c?.attach(e), e._zod.parse = (u, f) => {
    l ?? (l = i.value);
    const d = u.value;
    if (!o(d))
      return u.issues.push({
        expected: "object",
        code: "invalid_type",
        input: d,
        inst: e
      }), u;
    u.value = c ? c.alloc(e, u, {}, f) : {};
    const m = [], h = l.shape, p = f?.abortEarly;
    let w = u.issues.length;
    for (const g of l.allKeys) {
      if (p && u.issues.length !== w) {
        if (Gn(u, w)) break;
        w = u.issues.length;
      }
      if (g === "__proto__") continue;
      const S = h[g], T = S._zod.optin, k = S._zod.optout, y = S._zod.run({
        value: d[g],
        issues: []
      }, f);
      y instanceof Promise ? m.push(y.then((_) => ba(_, u, g, d, T, k))) : ba(y, u, g, d, T, k);
    }
    return s ? Lh(m, d, u, f, i.value, e, p === !0) : m.length ? Promise.all(m).then(() => u) : u;
  };
}), G_ = /* @__PURE__ */ K("$ZodObjectJIT", (e, t) => {
  Z_.init(e, t);
  const r = e._zod.parse, n = Jc(() => Rh(t)), i = vn.memoizer, o = (h) => {
    const p = n.value, w = p.symbolKeys, g = new n_(["payload", "ctx"], {
      shape: h,
      inst: e,
      memo: i,
      syms: w
    }), S = (_) => `shape[${_}]._zod.run({ value: input[${_}], issues: [] }, ctx)`, T = (_, E) => `
          let ${_}_ab = false;
          for (let i = 0; i < ${_}.issues.length; i++) {
            const iss = ${_}.issues[i];
            iss.path = iss.path ? [${E}, ...iss.path] : [${E}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${_}_ab = true;
          }
          if (${_}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    g.write("const input = payload.value;");
    const k = /* @__PURE__ */ Object.create(null);
    let y = 0;
    for (const _ of p.allKeys) k[_] = `key_${y++}`;
    g.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const _ of p.allKeys) {
      if (_ === "__proto__") continue;
      const E = k[_], I = typeof _ == "symbol" ? `syms[${w.indexOf(_)}]` : Iw(_), C = `${I} in input`, z = h[_], B = z?._zod?.optin, Z = B !== void 0, le = z?._zod?.optout === "optional";
      if (g.write(`const ${E} = ${S(I)};`), Z && le) {
        const te = B === "optional" ? `${E}_present` : `${E}.value !== undefined || ${E}_present`;
        g.write(`
        const ${E}_present = ${C};
        if (!${E}.issues.length || ${E}_present) {
          if (${E}.issues.length) {${T(E, I)}
          }

          if (${te}) {
            newResult[${I}] = ${E}.value;
          }
        }

      `);
      } else Z ? (g.write(`
        if (${E}.issues.length) {${T(E, I)}
        }
      `), B === "defaulted" ? g.write(`newResult[${I}] = ${E}.value;`) : g.write(`
        if (${E}.value !== undefined || ${C}) {
          newResult[${I}] = ${E}.value;
        }
      `)) : g.write(`
        const ${E}_present = ${C};
        if (${E}.issues.length) {${T(E, I)}
        }
        if (!${E}_present && !${E}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${I}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${E}_present) {
          newResult[${I}] = ${E}.value;
        }

      `);
    }
    return g.write("payload.value = newResult;"), g.write("return payload;"), g.compile();
  };
  let s;
  const l = ga, c = !vn.jitless, f = c && Tw.value, d = t.catchall;
  let m;
  e._zod.parse = (h, p) => {
    m ?? (m = n.value);
    const w = h.value;
    return l(w) ? c && f && p?.async === !1 && p.jitless !== !0 ? (s || (s = o(t.shape)), h = s(h, p), d ? Lh([], w, h, p, m, e, p?.abortEarly === !0) : h) : r(h, p) : (h.issues.push({
      expected: "object",
      code: "invalid_type",
      input: w,
      inst: e
    }), h);
  };
});
function pf(e, t, r, n) {
  for (const o of e) if (o.issues.length === 0)
    return t.value = o.value, t;
  const i = e.filter((o) => !Gn(o));
  return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: r,
    errors: e.map((o) => o.issues.map((s) => yi(s, n, Cn())))
  }), t);
}
var V_ = /* @__PURE__ */ K("$ZodUnion", (e, t) => {
  Lt.init(e, t), ht(e, "optin", (n) => n.def.options.some((i) => i._zod.optin === "defaulted") ? "defaulted" : n.def.options.some((i) => i._zod.optin !== void 0) ? "optional" : void 0), ht(e, "optout", (n) => n.def.options.some((i) => i._zod.optout === "optional") ? "optional" : void 0), ht(e, "values", (n) => {
    if (n.def.options.every((i) => i._zod.values)) return new Set(n.def.options.flatMap((i) => Array.from(i._zod.values)));
  }), ht(e, "pattern", (n) => {
    if (n.def.options.every((i) => i._zod.pattern)) {
      const i = n.def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${i.map((o) => Yc(o.source)).join("|")})$`);
    }
  });
  const r = t.options.length === 1 ? t.options[0]._zod.run : null;
  e._zod.parse = (n, i) => {
    if (r) return r(n, i);
    let o = !1;
    const s = [];
    for (const l of t.options) {
      const c = l._zod.run({
        value: n.value,
        issues: []
      }, i);
      if (c instanceof Promise)
        s.push(c), o = !0;
      else {
        if (c.issues.length === 0) return c;
        s.push(c);
      }
    }
    return o ? Promise.all(s).then((l) => pf(l, n, e, i)) : pf(s, n, e, i);
  };
}), K_ = /* @__PURE__ */ K("$ZodIntersection", (e, t) => {
  Lt.init(e, t), e._zod.parse = (r, n) => {
    const i = r.value, o = t.left._zod.run({
      value: i,
      issues: []
    }, n), s = t.right._zod.run({
      value: i,
      issues: []
    }, n);
    return o instanceof Promise || s instanceof Promise ? Promise.all([o, s]).then(([l, c]) => mf(r, l, c)) : mf(r, o, s);
  };
});
function oc(e, t) {
  if (e === t) return {
    valid: !0,
    data: e
  };
  if (e instanceof Date && t instanceof Date && +e == +t) return {
    valid: !0,
    data: e
  };
  if (vo(e) && vo(t)) {
    const r = Object.keys(t), n = Object.keys(e).filter((o) => r.indexOf(o) !== -1), i = {
      ...e,
      ...t
    };
    Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
    for (const o of n) {
      if (o === "__proto__") continue;
      const s = oc(e[o], t[o]);
      if (!s.valid) return {
        valid: !1,
        mergeErrorPath: [o, ...s.mergeErrorPath]
      };
      i[o] = s.data;
    }
    return {
      valid: !0,
      data: i
    };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length) return {
      valid: !1,
      mergeErrorPath: []
    };
    const r = [];
    for (let n = 0; n < e.length; n++) {
      const i = oc(e[n], t[n]);
      if (!i.valid) return {
        valid: !1,
        mergeErrorPath: [n, ...i.mergeErrorPath]
      };
      r.push(i.data);
    }
    return {
      valid: !0,
      data: r
    };
  }
  return {
    valid: !1,
    mergeErrorPath: []
  };
}
function mf(e, t, r) {
  const n = /* @__PURE__ */ new Map();
  let i;
  const o = /* @__PURE__ */ new Map(), s = (u, f) => {
    let d;
    if (u.code === "unrecognized_keys" && !u.path?.length)
      i ?? (i = u), d = u.keys;
    else if (u.code === "invalid_key" && u.origin === "record" && u.path?.length === 1) {
      const m = String(u.path[0]);
      o.has(m) || o.set(m, u), d = [m];
    } else return !1;
    for (const m of d)
      n.has(m) || n.set(m, {}), n.get(m)[f] = !0;
    return !0;
  };
  for (const u of t.issues) s(u, "l") || e.issues.push(u);
  for (const u of r.issues) s(u, "r") || e.issues.push(u);
  const l = [...n].filter(([, u]) => u.l && u.r).map(([u]) => u);
  if (l.length) {
    const u = i ? l.filter((f) => i.keys.includes(f)) : [];
    u.length && e.issues.push({
      ...i,
      keys: u
    });
    for (const f of l) !u.includes(f) && o.has(f) && e.issues.push(o.get(f));
  }
  const c = oc(t.value, r.value);
  if (!c.valid) {
    if (Gn(e)) return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
  }
  return e.value = c.data, e;
}
var J_ = /* @__PURE__ */ K("$ZodRecord", (e, t) => {
  Lt.init(e, t);
  const r = vn.memoizer;
  r?.attach(e), e._zod.parse = (n, i) => {
    const o = n.value;
    if (!vo(o))
      return n.issues.push({
        expected: "record",
        code: "invalid_type",
        input: o,
        inst: e
      }), n;
    const s = [], l = t.keyType._zod.values;
    if (l && !t.partial) {
      n.value = r ? r.alloc(e, n, {}, i) : {};
      const c = /* @__PURE__ */ new Set();
      for (const f of l) if (typeof f == "string" || typeof f == "number" || typeof f == "symbol") {
        if (c.add(typeof f == "number" ? f.toString() : f), f === "__proto__") continue;
        const d = t.keyType._zod.run({
          value: f,
          issues: []
        }, i);
        if (d instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
        if (d.issues.length) {
          n.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: d.issues.map((p) => yi(p, i, Cn())),
            input: f,
            path: [f],
            inst: e
          });
          continue;
        }
        const m = d.value;
        if (m === "__proto__") continue;
        const h = t.valueType._zod.run({
          value: o[f],
          issues: []
        }, i);
        h instanceof Promise ? s.push(h.then((p) => {
          p.issues.length && n.issues.push(...oo(f, p.issues)), n.value[m] = p.value;
        })) : (h.issues.length && n.issues.push(...oo(f, h.issues)), n.value[m] = h.value);
      }
      let u;
      for (const f in o) if (!c.has(f))
        if (t.mode === "loose") {
          if (f === "__proto__") continue;
          n.value[f] = o[f];
        } else
          u = u ?? [], u.push(f);
      u && u.length > 0 && n.issues.push({
        code: "unrecognized_keys",
        input: o,
        inst: e,
        keys: u,
        continue: !0
      });
    } else {
      n.value = r ? r.alloc(e, n, {}, i) : {};
      let c;
      for (const u of Reflect.ownKeys(o)) {
        if (u === "__proto__" || !Object.prototype.propertyIsEnumerable.call(o, u)) continue;
        let f = t.keyType._zod.run({
          value: u,
          issues: []
        }, i);
        if (f instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
        if (typeof u == "string" && iu.test(u) && f.issues.length) {
          const h = t.keyType._zod.run({
            value: Number(u),
            issues: []
          }, i);
          if (h instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
          h.issues.length === 0 && (f = h);
        }
        if (f.issues.length) {
          t.mode === "loose" ? n.value[u] = o[u] : l ? (c = c ?? [], c.push(u)) : n.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: f.issues.map((h) => yi(h, i, Cn())),
            input: u,
            path: [u],
            inst: e
          });
          continue;
        }
        const d = f.value;
        if (d === "__proto__") continue;
        const m = t.valueType._zod.run({
          value: o[u],
          issues: []
        }, i);
        m instanceof Promise ? s.push(m.then((h) => {
          h.issues.length && n.issues.push(...oo(u, h.issues)), n.value[d] = h.value;
        })) : (m.issues.length && n.issues.push(...oo(u, m.issues)), n.value[d] = m.value);
      }
      c && c.length > 0 && n.issues.push({
        code: "unrecognized_keys",
        input: o,
        inst: e,
        keys: c,
        continue: !0
      });
    }
    return s.length ? Promise.all(s).then(() => n) : n;
  };
}), Y_ = /* @__PURE__ */ K("$ZodEnum", (e, t) => {
  Lt.init(e, t);
  const r = tc(t.entries), n = new Set(r);
  e._zod.values = n, ht(e, "pattern", (i) => {
    const o = tc(i.def.entries).filter((s) => Ow.has(typeof s));
    return new RegExp(o.length ? `^(${o.map((s) => go(s.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (i, o) => {
    const s = i.value;
    return n.has(s) || i.issues.push({
      code: "invalid_value",
      values: r,
      input: s,
      inst: e
    }), i;
  };
}), X_ = /* @__PURE__ */ K("$ZodLiteral", (e, t) => {
  Lt.init(e, t);
  const r = new Set(t.values);
  e._zod.values = r, ht(e, "pattern", (n) => {
    const i = n.def.values;
    return new RegExp(i.length ? `^(${i.map((o) => typeof o == "string" ? go(o) : o ? go(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (n, i) => {
    const o = n.value;
    return r.has(o) || n.issues.push({
      code: "invalid_value",
      values: t.values,
      input: o,
      inst: e
    }), n;
  };
}), Q_ = /* @__PURE__ */ K("$ZodTransform", (e, t) => {
  Lt.init(e, t), e._zod.optin = "optional", vn.memoizer?.guard(e), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new xh(e.constructor.name);
    const i = t.transform(r.value, r);
    if (n.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((o) => (r.value = o, r));
    if (i instanceof Promise) throw new Gi();
    return r.value = i, r;
  };
});
function vf(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
var Fh = /* @__PURE__ */ K("$ZodOptional", (e, t) => {
  Lt.init(e, t), ht(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", ht(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? /* @__PURE__ */ new Set([...n, void 0]) : void 0;
  }), ht(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Yc(n.source)})?$`) : void 0;
  }), e._zod.parse = (r, n) => {
    if (r.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted") return r;
      const i = t.innerType._zod.run({
        value: r.value,
        issues: []
      }, n);
      return i instanceof Promise ? i.then((o) => vf(r, o)) : vf(r, i);
    }
    return t.innerType._zod.run(r, n);
  };
}), ey = /* @__PURE__ */ K("$ZodExactOptional", (e, t) => {
  Fh.init(e, t), ht(e, "values", (r) => r.def.innerType._zod.values), ht(e, "pattern", (r) => r.def.innerType._zod.pattern), e._zod.parse = (r, n) => t.innerType._zod.run(r, n);
}), ty = /* @__PURE__ */ K("$ZodNullable", (e, t) => {
  Lt.init(e, t), ht(e, "optin", (r) => r.def.innerType._zod.optin), ht(e, "optout", (r) => r.def.innerType._zod.optout), ht(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Yc(n.source)}|null)$`) : void 0;
  }), ht(e, "values", (r) => r.def.innerType._zod.values ? /* @__PURE__ */ new Set([...r.def.innerType._zod.values, null]) : void 0), e._zod.parse = (r, n) => r.value === null ? r : t.innerType._zod.run(r, n);
}), ry = /* @__PURE__ */ K("$ZodDefault", (e, t) => {
  Lt.init(e, t), e._zod.optin = "defaulted", ht(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    if (r.value === void 0)
      return r.value = t.defaultValue, r;
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((o) => gf(o, t)) : gf(i, t);
  };
});
function gf(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
var ny = /* @__PURE__ */ K("$ZodPrefault", (e, t) => {
  Lt.init(e, t), e._zod.optin = "defaulted", ht(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => (n.direction === "backward" || r.value === void 0 && (r.value = t.defaultValue), t.innerType._zod.run(r, n));
}), iy = /* @__PURE__ */ K("$ZodNonOptional", (e, t) => {
  Lt.init(e, t), ht(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? new Set([...n].filter((i) => i !== void 0)) : void 0;
  }), e._zod.parse = (r, n) => {
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((o) => wf(o, e)) : wf(i, e);
  };
});
function wf(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function bf(e, t, r, n) {
  return t.issues.length ? (e.value = r.catchValue({
    ...t,
    value: e.value,
    error: { issues: t.issues.map((i) => yi(i, n, Cn())) },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var oy = /* @__PURE__ */ K("$ZodCatch", (e, t) => {
  Lt.init(e, t), ht(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), ht(e, "optout", (r) => r.def.innerType._zod.optout), ht(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run({
      value: r.value,
      issues: []
    }, n);
    return i instanceof Promise ? i.then((o) => bf(r, o, t, n)) : bf(r, i, t, n);
  };
}), sy = /* @__PURE__ */ K("$ZodPipe", (e, t) => {
  Lt.init(e, t), ht(e, "values", (r) => r.def.in._zod.values), ht(e, "optin", (r) => r.def.in._zod.optin), ht(e, "optout", (r) => r.def.out._zod.optout), ht(e, "propValues", (r) => r.def.in._zod.propValues), e._zod.parse = (r, n) => {
    if (n.direction === "backward") {
      const o = t.out._zod.run(r, n);
      return o instanceof Promise ? o.then((s) => Bs(s, t.in, n)) : Bs(o, t.in, n);
    }
    const i = t.in._zod.run(r, n);
    return i instanceof Promise ? i.then((o) => Bs(o, t.out, n)) : Bs(i, t.out, n);
  };
});
function Bs(e, t, r) {
  return e.issues.some((n) => n.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
    value: e.value,
    issues: e.issues
  }, r);
}
var ay = /* @__PURE__ */ K("$ZodReadonly", (e, t) => {
  Lt.init(e, t), ht(e, "propValues", (r) => r.def.innerType._zod.propValues), ht(e, "values", (r) => r.def.innerType._zod.values), ht(e, "optin", (r) => r.def.innerType?._zod?.optin), ht(e, "optout", (r) => r.def.innerType?._zod?.optout), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then(_f) : _f(i);
  };
});
function _f(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
var ly = /* @__PURE__ */ K("$ZodCustom", (e, t) => {
  Nr.init(e, t), Lt.init(e, t), e._zod.parse = (r, n) => r, e._zod.check = (r) => {
    const n = r.value, i = t.fn(n);
    if (i instanceof Promise) return i.then((o) => yf(o, r, n, e));
    yf(i, r, n, e);
  };
});
function yf(e, t, r, n) {
  if (!e) {
    const i = {
      code: "custom",
      input: r,
      inst: n,
      path: [...n._zod.def.path ?? []],
      continue: !n._zod.def.abort
    };
    n._zod.def.params && (i.params = n._zod.def.params), t.issues.push(ks(i));
  }
}
var cy = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, sc = "~memo", kf = [];
function jh(e) {
  return e !== null && typeof e == "object";
}
function Ol(e) {
  return e.map((t) => t.path ? {
    ...t,
    path: t.path.slice()
  } : { ...t });
}
var Hh = /* @__PURE__ */ new WeakMap(), Xo = 0, ea = 1, as = 2;
function ta(e, t, r) {
  const n = Hh.get(e);
  if (n !== void 0) return n ? as : Xo;
  if (t.has(e)) return as;
  t.add(e);
  let i = Xo;
  const o = (u) => {
    if (i !== as && u?._zod) {
      const f = ta(u, t, r);
      f > i && (i = f);
    }
  }, s = (u, f) => {
    let d = Xo;
    for (const m of Reflect.ownKeys(u)) {
      const h = Object.getOwnPropertyDescriptor(u, m);
      if (f && !h.enumerable) continue;
      const p = h.get ? ea : h.value?._zod ? ta(h.value, t, r) : Xo;
      p > d && (d = p);
    }
    return d;
  }, l = (u) => {
    u > i && (i = u);
  }, c = e._zod.def;
  switch (c.type) {
    case "object": {
      const u = ph(c);
      l(u ? s(u, !0) : ea), o(c.catchall);
      break;
    }
    case "array":
      o(c.element);
      break;
    case "tuple":
      for (const u of c.items) o(u);
      o(c.rest);
      break;
    case "record":
    case "map":
      o(c.keyType), o(c.valueType);
      break;
    case "set":
      o(c.valueType);
      break;
    case "union":
      for (const u of c.options) o(u);
      break;
    case "intersection":
      o(c.left), o(c.right);
      break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
      o(c.innerType);
      break;
    case "pipe":
      o(c.in), o(c.out);
      break;
    case "function":
      o(c.input), o(c.output);
      break;
    case "lazy": {
      const u = c._cachedInner ?? (r ? e._zod.innerType : void 0);
      l(u ? ta(u, t, !1) : ea);
      break;
    }
    case "template_literal":
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom":
      break;
    default:
      for (const u in c) {
        const f = Object.getOwnPropertyDescriptor(c, u);
        if (!f || f.get) continue;
        const d = f.value;
        if (!(!d || typeof d != "object")) {
          if (d._zod) o(d);
          else if (Array.isArray(d)) for (const m of d) o(m);
        }
      }
  }
  return t.delete(e), uy(e, i);
}
function uy(e, t) {
  return t !== ea && Hh.set(e, t === as), t;
}
function fy(e, t) {
  let r = e.buckets.get(t);
  return r || (r = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, r)), r;
}
var Ws, Us = [], dy = {
  alloc(e, t, r) {
    const n = Ws;
    if (!n) return r;
    Ws = void 0;
    const i = {
      value: r,
      issues: null
    };
    return n.set(t.value, i), Us.push(i), r;
  },
  guard(e) {
    var t;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const r = e._zod.parse, n = (i, o) => {
        if (o.direction !== "backward" && py(o, i.value)) throw new cy();
        return r(i, o);
      };
      e._zod.parse = n, e._zod.run === r && (e._zod.run = n);
    });
  },
  attach(e) {
    var t;
    let r, n = !1, i, o;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const s = e._zod.parse, l = (c, u) => {
        if (r === void 0) {
          const S = ta(e, /* @__PURE__ */ new Set(), !1);
          if (S === Xo)
            return e._zod.parse = s, e._zod.run === l && (e._zod.run = s), s(c, u);
          S === as || n ? r = !0 : n = !0;
        }
        const f = c.value;
        if (!jh(f)) return s(c, u);
        let d = u[sc];
        d || (d = {
          buckets: /* @__PURE__ */ new WeakMap(),
          backEdges: void 0
        }, u[sc] = d);
        let m;
        i === u ? m = o : (m = fy(d, e), i = u, o = m);
        const h = m.get(f);
        if (h)
          return c.value = h.value, h.issues ? h.issues.length && c.issues.push(...Ol(h.issues)) : (c.memo = !0, d.backEdges ?? (d.backEdges = /* @__PURE__ */ new WeakSet()), d.backEdges.add(h.value)), c;
        Ws = m;
        const p = Us.length, w = s(c, u);
        Ws = void 0;
        const g = Us.length > p ? Us.pop() : void 0;
        return w instanceof Promise ? w.then((S) => (g && (g.issues = S.issues.length ? Ol(S.issues) : kf), S)) : (g && (g.issues = w.issues.length ? Ol(w.issues) : kf), w);
      };
      e._zod.parse = l, e._zod.run === s && (e._zod.run = l);
    });
  }
};
function hy() {
  return dy;
}
function py(e, t) {
  const r = e[sc]?.backEdges;
  return r !== void 0 && jh(t) && r.has(t);
}
var my = () => {
  const e = {
    string: {
      unit: "characters",
      verb: "to have"
    },
    file: {
      unit: "bytes",
      verb: "to have"
    },
    array: {
      unit: "items",
      verb: "to have"
    },
    set: {
      unit: "items",
      verb: "to have"
    },
    map: {
      unit: "entries",
      verb: "to have"
    }
  };
  function t(o) {
    return e[o] ?? null;
  }
  const r = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    currency_code: "currency code",
    credit_card: "credit card number",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  }, n = { nan: "NaN" };
  function i(o, s) {
    return o === "number" && typeof s == "number" && !Number.isFinite(s) ? String(s) : n[o] ?? o;
  }
  return (o) => {
    switch (o.code) {
      case "invalid_type":
        return `Invalid input: expected ${i(o.expected)}, received ${i(Hw(o.input), o.input)}`;
      case "invalid_value":
        return o.values.length === 1 ? `Invalid input: expected ${bh(o.values[0])}` : `Invalid option: expected one of ${of(o.values, "|")}`;
      case "too_big": {
        const s = o.exact ? "exactly " : o.inclusive ? "<=" : "<", l = t(o.origin);
        return l ? `Too big: expected ${o.origin ?? "value"} to have ${s}${o.maximum.toString()} ${l.unit ?? "elements"}` : `Too big: expected ${o.origin ?? "value"} to be ${s}${o.maximum.toString()}`;
      }
      case "too_small": {
        const s = o.exact ? "exactly " : o.inclusive ? ">=" : ">", l = t(o.origin);
        return l ? `Too small: expected ${o.origin} to have ${s}${o.minimum.toString()} ${l.unit}` : `Too small: expected ${o.origin} to be ${s}${o.minimum.toString()}`;
      }
      case "invalid_format": {
        const s = o;
        return s.format === "starts_with" ? `Invalid string: must start with "${s.prefix}"` : s.format === "ends_with" ? `Invalid string: must end with "${s.suffix}"` : s.format === "includes" ? `Invalid string: must include "${s.includes}"` : s.format === "regex" ? `Invalid string: must match pattern ${s.pattern}` : `Invalid ${r[s.format] ?? o.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${o.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${o.keys.length > 1 ? "s" : ""}: ${of(o.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${o.origin}`;
      case "invalid_union":
        return o.options && Array.isArray(o.options) && o.options.length > 0 ? `Invalid discriminator value. Expected ${o.options.map((s) => `'${s}'`).join(" | ")}` : o.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
      case "invalid_element":
        return `Invalid value in ${o.origin}`;
      default:
        return "Invalid input";
    }
  };
};
function vy() {
  return { localeError: my() };
}
var Sf, gy = class {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
  }
  add(e, ...t) {
    const r = t[0];
    return this._map.set(e, r), r && typeof r == "object" && "id" in r && this._idmap.set(r.id, e), this;
  }
  clear() {
    return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
  }
  remove(e) {
    const t = this._map.get(e);
    return t && typeof t == "object" && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this;
  }
  get(e) {
    const t = e._zod.parent;
    if (t) {
      const r = { ...this.get(t) ?? {} };
      delete r.id;
      const n = {
        ...r,
        ...this._map.get(e)
      };
      return Object.keys(n).length ? n : void 0;
    }
    return this._map.get(e);
  }
  has(e) {
    return this._map.has(e);
  }
};
function wy() {
  return new gy();
}
(Sf = globalThis).__zod_globalRegistry ?? (Sf.__zod_globalRegistry = wy());
var Qo = globalThis.__zod_globalRegistry;
function $h(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function by(e, t) {
  return new e($h({
    type: "string",
    ...Ae(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function _y(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function yy(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ky(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Sy(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function xy(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ay(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Iy(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ey(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ty(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Oy(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Py(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function My(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ny(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function zy(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Cy(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Dy(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ry(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ly(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Fy(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function jy(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Hy(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $y(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function By(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Wy(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Uy(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function qy(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Zy(e, t) {
  return new e($h({
    type: "number",
    checks: [],
    ...Ae(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function Gy(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Vy(e, t) {
  return new e({
    type: "boolean",
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ky(e) {
  return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function Jy(e, t) {
  return new e({
    type: "never",
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function xf(e, t) {
  return new Eh({
    check: "less_than",
    ...Ae(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Pl(e, t) {
  return new Eh({
    check: "less_than",
    ...Ae(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Af(e, t) {
  return new Th({
    check: "greater_than",
    ...Ae(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Ml(e, t) {
  return new Th({
    check: "greater_than",
    ...Ae(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function If(e, t) {
  return new qb({
    check: "multiple_of",
    ...Ae(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function Bh(e, t) {
  return new Gb({
    check: "max_length",
    ...Ae(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function _a(e, t) {
  return new Vb({
    check: "min_length",
    ...Ae(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function Wh(e, t) {
  return new Kb({
    check: "length_equals",
    ...Ae(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function Yy(e, t) {
  return new Jb({
    check: "string_format",
    format: "regex",
    ...Ae(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function Xy(e) {
  return new Yb({
    check: "string_format",
    format: "lowercase",
    ...Ae(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Qy(e) {
  return new Xb({
    check: "string_format",
    format: "uppercase",
    ...Ae(e)
  });
}
// @__NO_SIDE_EFFECTS__
function ek(e, t) {
  return new Qb({
    check: "string_format",
    format: "includes",
    ...Ae(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function tk(e, t) {
  return new e_({
    check: "string_format",
    format: "starts_with",
    ...Ae(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function rk(e, t) {
  return new t_({
    check: "string_format",
    format: "ends_with",
    ...Ae(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function Io(e) {
  return new r_({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function nk(e) {
  return /* @__PURE__ */ Io((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function ik() {
  return /* @__PURE__ */ Io((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function ok() {
  return /* @__PURE__ */ Io((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function sk() {
  return /* @__PURE__ */ Io((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function ak() {
  return /* @__PURE__ */ Io((e) => Ew(e));
}
// @__NO_SIDE_EFFECTS__
function lk(e, t, r) {
  return new e({
    type: "array",
    element: t,
    ...Ae(r)
  });
}
// @__NO_SIDE_EFFECTS__
function ck(e, t, r) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...Ae(r)
  });
}
// @__NO_SIDE_EFFECTS__
function uk(e, t) {
  const r = /* @__PURE__ */ fk((n) => (n.addIssue = (i) => {
    if (typeof i == "string") n.issues.push(ks(i, n.value, r._zod.def));
    else {
      const o = i;
      o.fatal && (o.continue = !1), o.code ?? (o.code = "custom"), "input" in o || (o.input = n.value), o.inst ?? (o.inst = r), o.continue ?? (o.continue = !r._zod.def.abort), n.issues.push(ks(o));
    }
  }, e(n.value, n)), t);
  return r;
}
// @__NO_SIDE_EFFECTS__
function fk(e, t) {
  const r = new Nr({
    check: "custom",
    ...Ae(t)
  });
  return r._zod.check = e, r;
}
function ls(e, ...t) {
  for (const r of t) for (const n of Reflect.ownKeys(r)) Object.prototype.propertyIsEnumerable.call(r, n) && Pi(e, n, r[n]);
  return e;
}
function Uh(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? Qo,
    target: t,
    unrepresentable: e?.unrepresentable ?? "throw",
    override: e?.override ?? (() => {
    }),
    io: e?.io ?? "output",
    counter: 0,
    seen: /* @__PURE__ */ new Map(),
    sharedDefsExtractedFor: void 0,
    sharedEmitDoneFor: void 0,
    cycles: e?.cycles ?? "ref",
    reused: e?.reused ?? "inline",
    intersections: [],
    deferred: [],
    external: e?.external ?? void 0
  };
}
function Si(e, t, r, n, i) {
  const o = typeof t.unrepresentable == "function" ? t.unrepresentable({
    zodSchema: e,
    path: n.path,
    message: i
  }) : t.unrepresentable;
  if (o === "any") return !1;
  if (o === void 0 || o === "throw") throw new Error(i);
  return Object.assign(r, o), !0;
}
function Yt(e, t, r = {
  path: [],
  schemaPath: []
}) {
  var n;
  const i = e._zod.def, o = t.seen.get(e);
  if (o)
    return o.count++, r.schemaPath.includes(e) && (o.cycle = r.path), o.schema;
  const s = {
    schema: {},
    count: 1,
    cycle: void 0,
    path: r.path
  };
  t.seen.set(e, s), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
  const l = e._zod.toJSONSchema?.();
  if (l) s.schema = l;
  else {
    const u = {
      ...r,
      schemaPath: [...r.schemaPath, e],
      path: r.path
    };
    if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, s.schema, u);
    else {
      const d = s.schema, m = t.processors[i.type];
      if (!m) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
      m(e, t, d, u);
    }
    const f = e._zod.parent;
    f && (s.ref || (s.ref = f), Yt(f, t, u), t.seen.get(f).isParent = !0);
  }
  const c = t.metadataRegistry.get(e);
  return c && ls(s.schema, c), t.io === "input" && yr(e) && (delete s.schema.examples, delete s.schema.default), t.io === "input" && "_prefault" in s.schema && ((n = s.schema).default ?? (n.default = s.schema._prefault)), delete s.schema._prefault, t.seen.get(e).schema;
}
function Ef(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function qh(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (e.external && e.sharedDefsExtractedFor === e.external) return;
  const n = /* @__PURE__ */ new Map();
  for (const s of e.seen.entries()) {
    const l = e.metadataRegistry.get(s[0])?.id;
    if (l) {
      const c = n.get(l);
      if (c && c !== s[0]) throw new Error(`Duplicate schema id "${l}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      n.set(l, s[0]);
    }
  }
  const i = (s) => {
    const l = e.target === "draft-2020-12" ? "$defs" : "definitions";
    if (e.external) {
      const d = e.external.registry.get(s[0])?.id, m = e.external.uri ?? ((p) => p);
      if (d) return { ref: m(d) };
      const h = s[1].defId ?? s[1].schema.id ?? `schema${e.counter++}`;
      return s[1].defId = h, {
        defId: h,
        ref: `${m("__shared")}#/${l}/${Ef(h)}`
      };
    }
    const c = "#", u = `${c}/${l}/`;
    if (s[1] === r && !s[1].schema.id) return { ref: c };
    const f = s[1].schema.id ?? `__schema${e.counter++}`;
    return {
      defId: f,
      ref: u + Ef(f)
    };
  }, o = (s) => {
    if (s[1].schema.$ref) return;
    const l = s[1], { ref: c, defId: u } = i(s);
    l.def = { ...l.schema }, u && (l.defId = u);
    const f = l.schema;
    for (const d in f) delete f[d];
    f.$ref = c;
  };
  if (e.cycles === "throw") for (const s of e.seen.entries()) {
    const l = s[1];
    if (l.cycle) throw new Error(`Cycle detected: #/${l.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
  }
  for (const s of e.seen.entries()) {
    const l = s[1];
    if (t === s[0]) {
      o(s);
      continue;
    }
    if (e.external) {
      const c = e.external.registry.get(s[0])?.id;
      if (t !== s[0] && c) {
        o(s);
        continue;
      }
    }
    if (e.metadataRegistry.get(s[0])?.id) {
      o(s);
      continue;
    }
    if (l.cycle) {
      o(s);
      continue;
    }
    l.count > 1 && e.reused === "ref" && o(s);
  }
  e.external && (e.sharedDefsExtractedFor = e.external);
}
function Zh(e) {
  const t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  const r = [];
  for (const n of t) {
    if (!n || typeof n != "object") return;
    Zh(n);
    const i = Object.keys(n);
    if (i.length !== 1 || i[0] !== "type") return;
    const o = n.type;
    for (const s of Array.isArray(o) ? o : [o]) {
      if (typeof s != "string") return;
      r.includes(s) || r.push(s);
    }
  }
  delete e.anyOf, e.type = r.length === 1 ? r[0] : r;
}
var Gh = /* @__PURE__ */ new Set([
  "type",
  "properties",
  "required",
  "additionalProperties"
]), Tf = ["oneOf", "anyOf"];
function Of(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function ac(e) {
  const t = [];
  for (const o of e) {
    if (typeof o != "object" || o.type !== "object") return null;
    for (const s in o) if (!Gh.has(s)) return null;
    t.push(o);
  }
  const r = {}, n = /* @__PURE__ */ new Set();
  for (const o of t) {
    for (const s in o.properties) {
      if (Object.prototype.hasOwnProperty.call(r, s)) continue;
      const l = [];
      for (const u of t) {
        const f = u.properties?.[s] ?? Of(u);
        f != null && (l.some((d) => JSON.stringify(d) === JSON.stringify(f)) || l.push(f));
      }
      const c = l.length === 1 ? l[0] : ac(l) ?? { allOf: l };
      Pi(r, s, c);
    }
    for (const s of o.required ?? []) n.add(s);
  }
  const i = {
    type: "object",
    properties: r
  };
  if (n.size && (i.required = [...n]), t.every((o) => o.additionalProperties === !1)) i.additionalProperties = !1;
  else {
    const o = [];
    for (const s of t) {
      const l = Of(s);
      l && !o.some((c) => JSON.stringify(c) === JSON.stringify(l)) && o.push(l);
    }
    o.length === 1 ? i.additionalProperties = o[0] : o.length > 1 && (i.additionalProperties = { allOf: o });
  }
  return i;
}
function dk(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (const i of Gh) if (i in e) return;
  const r = t.filter((i) => Tf.some((o) => Array.isArray(i[o])));
  let n = null;
  if (!r.length) n = ac(t);
  else {
    const i = r[0], o = Tf.find((c) => Array.isArray(i[c]));
    if (Object.keys(i).length !== 1) return;
    const s = t.filter((c) => c !== i), l = i[o].map((c) => ac([...s, c]));
    if (l.some((c) => !c)) return;
    n = { [o]: l };
  }
  n && (delete e.allOf, ls(e, n));
}
function Vh(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const n = (l) => {
    const c = e.seen.get(l);
    if (c.ref === null) return;
    const u = c.def ?? c.schema, f = { ...u }, d = c.ref;
    if (c.ref = null, d) {
      n(d);
      const h = e.seen.get(d), p = h.schema;
      if (p.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (u.allOf = u.allOf ?? [], u.allOf.push(p)) : ls(u, p), ls(u, f), l._zod.parent === d) for (const w in u)
        w === "$ref" || w === "allOf" || w in f || delete u[w];
      if (p.$ref && h.def) for (const w in u)
        w === "$ref" || w === "allOf" || w in h.def && JSON.stringify(u[w]) === JSON.stringify(h.def[w]) && delete u[w];
    }
    const m = l._zod.parent;
    if (m && m !== d) {
      n(m);
      const h = e.seen.get(m);
      if (h?.schema.$ref && (u.$ref = h.schema.$ref, h.def))
        for (const p in u)
          p === "$ref" || p === "allOf" || p in h.def && JSON.stringify(u[p]) === JSON.stringify(h.def[p]) && delete u[p];
    }
    e.override({
      zodSchema: l,
      jsonSchema: u,
      path: c.path ?? []
    });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (const l of [...e.seen.entries()].reverse()) n(l[0]);
    if (e.target !== "openapi-3.0") for (const l of e.seen.entries()) Zh(l[1].def ?? l[1].schema);
    for (const l of e.deferred) l();
    if (e.intersections.length) {
      const l = /* @__PURE__ */ new Map();
      for (const c of e.seen.values()) for (const u of [c.schema, c.def]) {
        const f = u?.allOf;
        if (!Array.isArray(f)) continue;
        const d = l.get(f);
        d ? d.push(u) : l.set(f, [u]);
      }
      for (const c of e.intersections) for (const u of l.get(c) ?? []) dk(u);
    }
  }
  const i = {};
  if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const l = e.external.registry.get(t)?.id;
    if (!l) throw new Error("Schema is missing an `id` property");
    i.$id = e.external.uri(l);
  }
  ls(i, r.defId ? r.schema : r.def ?? r.schema);
  const o = e.metadataRegistry.get(t)?.id;
  o !== void 0 && i.id === o && delete i.id;
  const s = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external) for (const l of e.seen.entries()) {
    const c = l[1];
    c.def && c.defId && (c.def.id === c.defId && delete c.def.id, Pi(s, c.defId, c.def));
  }
  e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(s).length > 0 && (e.target === "draft-2020-12" ? i.$defs = s : i.definitions = s);
  try {
    const l = JSON.parse(JSON.stringify(i));
    return Object.defineProperty(l, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: ya(t, "input", e.processors),
          output: ya(t, "output", e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), l;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function yr(e, t) {
  const r = t ?? { seen: /* @__PURE__ */ new Set() };
  if (r.seen.has(e)) return !1;
  r.seen.add(e);
  const n = e._zod.def;
  if (n.type === "transform") return !0;
  if (n.type === "array") return yr(n.element, r);
  if (n.type === "set") return yr(n.valueType, r);
  if (n.type === "lazy") return yr(n.getter(), r);
  if (n.type === "promise" || n.type === "optional" || n.type === "nonoptional" || n.type === "nullable" || n.type === "readonly" || n.type === "default" || n.type === "prefault" || n.type === "catch") return yr(n.innerType, r);
  if (n.type === "intersection") return yr(n.left, r) || yr(n.right, r);
  if (n.type === "record" || n.type === "map") return yr(n.keyType, r) || yr(n.valueType, r);
  if (n.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : yr(n.in, r) || yr(n.out, r);
  if (n.type === "object") {
    for (const i in n.shape) if (yr(n.shape[i], r)) return !0;
    return !1;
  }
  if (n.type === "union") {
    for (const i of n.options) if (yr(i, r)) return !0;
    return !1;
  }
  if (n.type === "tuple") {
    for (const i of n.items) if (yr(i, r)) return !0;
    return !!(n.rest && yr(n.rest, r));
  }
  return !1;
}
var hk = (e, t = {}) => (r) => {
  const n = Uh({
    ...r,
    processors: t
  });
  return Yt(e, n), qh(n, e), Vh(n, e);
}, ya = (e, t, r = {}) => (n) => {
  const { libraryOptions: i, target: o } = n ?? {}, s = Uh({
    ...i ?? {},
    target: o,
    io: t,
    processors: r
  });
  return Yt(e, s), qh(s, e), Vh(s, e);
}, wo = (e, t, r) => {
  (e[t] === void 0 || r > e[t]) && (e[t] = r);
}, bo = (e, t, r) => {
  (e[t] === void 0 || r < e[t]) && (e[t] = r);
}, Pf = (e, t) => {
  wo(e, "minimum", t), bo(e, "maximum", t);
}, Kh = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, Jh = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, Yh = (e, t) => {
  e.mime = e.mime ? e.mime.filter((r) => t.includes(r)) : [...t];
}, Xh = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, Mf = (e, t) => wo(e, "minimum", t.minimum), Nf = (e, t) => bo(e, "maximum", t.maximum), zf = (e) => (t, r) => {
  Xh(t, r.format);
  const [n, i] = e[r.format];
  wo(t, "minimum", n), bo(t, "maximum", i);
}, pk = {
  greater_than: (e, t) => wo(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => bo(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => Kh(e, t.value),
  number_format: zf(_h),
  bigint_format: zf(Mw),
  min_length: Mf,
  max_length: Nf,
  length_equals: (e, t) => Pf(e, t.length),
  min_size: Mf,
  max_size: Nf,
  size_equals: (e, t) => Pf(e, t.size),
  string_format: (e, t) => {
    Xh(e, t.format), t.pattern && Jh(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => Yh(e, t.mime)
};
function hn(e) {
  const t = {}, r = e._zod.def, n = e._zod.traits.has("$ZodCheck") ? [e, ...r.checks ?? []] : r.checks ?? [];
  for (const o of n) pk[o._zod.def.check]?.(t, o._zod.def);
  const i = e._zod.bag;
  i.minimum !== void 0 && wo(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && wo(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && bo(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && bo(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && Kh(t, i.multipleOf), i.format !== void 0 && (t.format ?? (t.format = i.format), i.format.includes("int") && (t.isInt = !0)), i.mime && Yh(t, i.mime);
  for (const o of i.patterns ?? []) Jh(t, o);
  return t;
}
var mk = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
}, vk = /* @__PURE__ */ new Map([[Ch, Nb], [au, zb]]), Qh = (e) => vk.get(e) ?? e, gk = (e, t, r, n) => {
  const i = r;
  i.type = "string";
  const { minimum: o, maximum: s, format: l, patterns: c, contentEncoding: u, laxFormat: f } = hn(e);
  if (typeof o == "number" && (i.minLength = o), typeof s == "number" && (i.maxLength = s), l && (i.format = mk[l] ?? l, i.format === "" && delete i.format, (l === "time" || f) && delete i.format), u && (i.contentEncoding = u), c && c.size > 0) {
    const d = [...c].map(Qh);
    d.length === 1 ? i.pattern = d[0].source : d.length > 1 && (i.allOf = [...d.map((m) => ({
      ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
      pattern: m.source
    }))]);
  }
}, wk = (e, t, r, n) => {
  const i = r, { minimum: o, maximum: s, multipleOf: l, exclusiveMaximum: c, exclusiveMinimum: u, isInt: f } = hn(e);
  i.type = f ? "integer" : "number";
  const d = typeof u == "number" && u >= (o ?? Number.NEGATIVE_INFINITY), m = typeof c == "number" && c <= (s ?? Number.POSITIVE_INFINITY), h = t.target === "draft-04" || t.target === "openapi-3.0";
  if (d ? h ? (i.minimum = u, i.exclusiveMinimum = !0) : i.exclusiveMinimum = u : typeof o == "number" && (i.minimum = o), m ? h ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof s == "number" && (i.maximum = s), l) {
    const p = /* @__PURE__ */ new Set();
    for (const S of l) Number.isFinite(S) && S !== 0 ? p.add(Math.abs(S)) : Si(e, t, i, n, `A multipleOf divisor of ${S} cannot be represented in JSON Schema`);
    const [w, ...g] = p;
    w !== void 0 && (i.multipleOf = w), g.length && (i.allOf = [...i.allOf ?? [], ...g.map((S) => ({ multipleOf: S }))]);
  }
}, bk = (e, t, r, n) => {
  r.type = "boolean";
}, _k = (e, t, r, n) => {
  r.not = {};
}, yk = (e, t, r, n) => {
}, kk = (e, t, r, n) => {
  const i = e._zod.def, o = tc(i.entries);
  if (o.length === 0) {
    r.not = {};
    return;
  }
  o.every((s) => typeof s == "number") && (r.type = "number"), o.every((s) => typeof s == "string") && (r.type = "string"), r.enum = o;
}, Sk = (e, t, r, n) => {
  const i = e._zod.def;
  if (i.values.length === 0) {
    r.not = {};
    return;
  }
  const o = [];
  for (const s of i.values) if (s === void 0) {
    if (Si(e, t, r, n, "Literal `undefined` cannot be represented in JSON Schema")) return;
  } else if (typeof s == "bigint") {
    if (Si(e, t, r, n, "BigInt literals cannot be represented in JSON Schema")) return;
    o.push(Number(s));
  } else o.push(s);
  if (o.length !== 0)
    if (o.length === 1) {
      const s = o[0];
      r.type = s === null ? "null" : typeof s, t.target === "draft-04" || t.target === "openapi-3.0" ? r.enum = [s] : r.const = s;
    } else
      o.every((s) => typeof s == "number") && (r.type = "number"), o.every((s) => typeof s == "string") && (r.type = "string"), o.every((s) => typeof s == "boolean") && (r.type = "boolean"), o.every((s) => s === null) && (r.type = "null"), r.enum = o;
}, xk = (e, t, r, n) => {
  Si(e, t, r, n, "Custom types cannot be represented in JSON Schema");
}, Ak = (e, t, r, n) => {
  Si(e, t, r, n, "Transforms cannot be represented in JSON Schema");
}, Ik = (e, t, r, n) => {
  const i = r, o = e._zod.def, { minimum: s, maximum: l } = hn(e);
  typeof s == "number" && (i.minItems = s), typeof l == "number" && (i.maxItems = l), i.type = "array", i.items = Yt(o.element, t, {
    ...n,
    path: [...n.path, "items"]
  });
};
function ka(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? ka(t.out) : t.type === "catch" ? ka(t.innerType) : e._zod.optin;
}
var Ek = (e, t, r, n) => {
  const i = r, o = e._zod.def, s = o.shape;
  if (Object.getOwnPropertySymbols(s).length && Si(e, t, i, n, "Symbol keys cannot be represented in JSON Schema")) return;
  i.type = "object", i.properties = {};
  for (const c in s) Pi(i.properties, c, Yt(s[c], t, {
    ...n,
    path: [
      ...n.path,
      "properties",
      c
    ]
  }));
  const l = [];
  for (const c of Object.keys(s)) {
    const u = o.shape[c];
    (t.io === "input" ? ka(u) === void 0 : u._zod.optout === void 0) && l.push(c);
  }
  l.length > 0 && (i.required = l), o.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : o.catchall ? o.catchall && (i.additionalProperties = Yt(o.catchall, t, {
    ...n,
    path: [...n.path, "additionalProperties"]
  })) : t.io === "output" && (i.additionalProperties = !1);
}, Tk = (e, t, r, n) => {
  const i = e._zod.def, o = i.inclusive === !1, s = i.options.map((l, c) => Yt(l, t, {
    ...n,
    path: [
      ...n.path,
      o ? "oneOf" : "anyOf",
      c
    ]
  }));
  o ? r.oneOf = s : r.anyOf = s;
}, Ok = (e, t, r, n) => {
  const i = e._zod.def, o = Yt(i.left, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      0
    ]
  }), s = Yt(i.right, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      1
    ]
  }), l = (u) => "allOf" in u && Object.keys(u).length === 1, c = [...l(o) ? o.allOf : [o], ...l(s) ? s.allOf : [s]];
  r.allOf = c, t.intersections.push(c);
};
function lc(e, t, r) {
  if (t.$ref) {
    if (r.has(t)) return t;
    r.add(t);
    const p = e.get(t)?.def;
    if (!p) return t;
    const w = lc(e, p, r);
    return w === p ? t : w;
  }
  for (const p of ["anyOf", "oneOf"]) {
    const w = t[p];
    if (!Array.isArray(w)) continue;
    const g = w.map((S) => lc(e, S, r));
    g.some((S, T) => S !== w[T]) && (t = {
      ...t,
      [p]: g
    });
  }
  const n = Array.isArray(t.type) ? t.type : [t.type], i = !n.includes("string") && n.some((p) => p === "number" || p === "integer"), o = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!i && !o?.some((p) => typeof p == "number")) return t;
  const { minimum: s, maximum: l, exclusiveMinimum: c, exclusiveMaximum: u, multipleOf: f, format: d, id: m, ...h } = t;
  return h.enum ? h.enum = h.enum.map((p) => typeof p == "number" ? String(p) : p) : typeof h.const == "number" && (h.const = String(h.const)), i && (h.type = "string", o || (h.pattern = (n.includes("number") ? iu : $b).source)), h;
}
var cc = /* @__PURE__ */ new WeakMap();
function Pk(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
  const r = /* @__PURE__ */ new Map();
  for (const n of cc.get(e) ?? []) {
    const i = e.seen.get(n), o = (i?.def ?? i?.schema)?.propertyNames;
    if (!o || o === !0 || r.has(o)) continue;
    const s = lc(t, o, /* @__PURE__ */ new Set());
    s !== o && r.set(o, s);
  }
  if (r.size)
    for (const n of e.seen.values()) for (const i of [n.schema, n.def]) {
      const o = i && r.get(i.propertyNames);
      o && (i.propertyNames = o);
    }
}
var Mk = (e, t, r, n) => {
  const i = r, o = e._zod.def;
  i.type = "object";
  const s = o.keyType, l = hn(s).patterns;
  if (o.mode === "loose" && l && l.size > 0) {
    const f = Yt(o.valueType, t, {
      ...n,
      path: [
        ...n.path,
        "patternProperties",
        "*"
      ]
    });
    i.patternProperties = {};
    for (const d of l) Pi(i.patternProperties, Qh(d).source, f);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      i.propertyNames = Yt(o.keyType, t, {
        ...n,
        path: [...n.path, "propertyNames"]
      });
      let f = cc.get(t);
      f || (f = [], cc.set(t, f), t.deferred.push(() => Pk(t))), f.push(e);
    }
    i.additionalProperties = Yt(o.valueType, t, {
      ...n,
      path: [...n.path, "additionalProperties"]
    });
  }
  const c = s._zod.values, u = t.io === "input" && ka(o.valueType) !== void 0;
  if (c && !o.partial && !u) {
    const f = [...c].filter((d) => typeof d == "string" || typeof d == "number");
    f.length > 0 && (i.required = f.map(String));
  }
}, Nk = (e, t, r, n) => {
  const i = e._zod.def, o = Yt(i.innerType, t, n), s = t.seen.get(e);
  t.target === "openapi-3.0" ? (s.ref = i.innerType, r.nullable = !0) : r.anyOf = [o, { type: "null" }];
}, zk = (e, t, r, n) => {
  const i = e._zod.def;
  Yt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType;
}, lu = /* @__PURE__ */ Symbol();
function ep(e, t, r, n, i) {
  let o = !1;
  const s = JSON.stringify(e, (l, c) => typeof c != "bigint" ? c : (o = !0, null));
  return o ? (Si(t, r, n, i, "BigInt defaults cannot be represented in JSON Schema"), lu) : JSON.parse(s);
}
var Ck = (e, t, r, n) => {
  const i = e._zod.def;
  Yt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType;
  const s = ep(i.defaultValue, e, t, r, n);
  s !== lu && (r.default = s);
}, Dk = (e, t, r, n) => {
  const i = e._zod.def;
  Yt(i.innerType, t, n);
  const o = t.seen.get(e);
  if (o.ref = i.innerType, t.io !== "input") return;
  const s = ep(i.defaultValue, e, t, r, n);
  s !== lu && (r._prefault = s);
}, Rk = (e, t, r, n) => {
  const i = e._zod.def;
  Yt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType;
  let s;
  try {
    s = i.catchValue(void 0);
  } catch {
    Si(e, t, r, n, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  r.default = s;
}, Lk = (e, t, r, n) => {
  const i = e._zod.def, o = i.in._zod.traits.has("$ZodTransform"), s = t.io === "input" ? o ? i.out : i.in : i.out;
  Yt(s, t, n);
  const l = t.seen.get(e);
  l.ref = s;
}, Fk = (e, t, r, n) => {
  const i = e._zod.def;
  Yt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType, r.readOnly = !0;
}, tp = (e, t, r, n) => {
  const i = e._zod.def;
  Yt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType;
}, Cf = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function qs(e, t, r) {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    get() {
      const n = r(this);
      return Object.defineProperty(this, t, {
        value: n,
        configurable: !0,
        writable: !0
      }), n;
    },
    set(n) {
      Object.defineProperty(this, t, {
        value: n,
        configurable: !0,
        writable: !0
      });
    }
  });
}
var jk = (e, t) => {
  Qw.init(e, t), e.name = "ZodError";
  const r = Object.getPrototypeOf(e);
  Cf.has(r) || (Cf.add(r), qs(r, "format", (n) => (i) => rb(n, i)), qs(r, "flatten", (n) => (i) => tb(n, i)), qs(r, "addIssue", (n) => (i) => {
    n.issues.push(i), n.message = JSON.stringify(n.issues, rc, 2);
  }), qs(r, "addIssues", (n) => (i) => {
    n.issues.push(...i), n.message = JSON.stringify(n.issues, rc, 2);
  }), Object.defineProperty(r, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, nn = /* @__PURE__ */ K("ZodError", jk, void 0, { Parent: Error }), Hk = /* @__PURE__ */ eu(nn), $k = /* @__PURE__ */ tu(nn), Bk = /* @__PURE__ */ ru(nn), Wk = /* @__PURE__ */ nu(nn), Uk = /* @__PURE__ */ lb(nn), qk = /* @__PURE__ */ cb(nn), Zk = /* @__PURE__ */ ub(nn), Gk = /* @__PURE__ */ fb(nn), Vk = /* @__PURE__ */ db(nn), Kk = /* @__PURE__ */ hb(nn), Jk = /* @__PURE__ */ pb(nn), Yk = /* @__PURE__ */ mb(nn);
function Xk() {
  vn.localeError || Cn(vy());
}
function Ya() {
  vn.memoizer || Cn({ memoizer: hy() });
}
var Ft = /* @__PURE__ */ K("ZodType", (e, t) => (Xk(), Lt.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    const t = this.def;
    return this.clone(Hr(t, { checks: [...t.checks ?? [], ...e.map((r) => typeof r == "function" ? { _zod: {
      check: r,
      def: { check: "custom" },
      onattach: []
    } } : r)] }), { parent: !0 });
  },
  with(...e) {
    return this.check(...e);
  },
  clone(e, t) {
    return Mi(this, e, t);
  },
  brand() {
    return this;
  },
  register(e, t) {
    return e.add(this, t), this;
  },
  refine(e, t) {
    return this.check(K0(e, t));
  },
  superRefine(e, t) {
    return this.check(J0(e, t));
  },
  overwrite(e) {
    return this.check(/* @__PURE__ */ Io(e));
  },
  optional() {
    return Lf(this);
  },
  exactOptional() {
    return R0(this);
  },
  nullable() {
    return Ff(this);
  },
  nullish() {
    return Lf(Ff(this));
  },
  nonoptional(e) {
    return B0(this, e);
  },
  array() {
    return Gr(this);
  },
  or(e) {
    return P0([this, e]);
  },
  and(e) {
    return N0(this, e);
  },
  transform(e) {
    return jf(this, D0(e));
  },
  default(e) {
    return j0(this, e);
  },
  prefault(e) {
    return $0(this, e);
  },
  catch(e) {
    return U0(this, e);
  },
  pipe(e) {
    return jf(this, e);
  },
  readonly() {
    return G0(this);
  },
  describe(e) {
    const t = this.clone();
    return Qo.add(t, { description: e }), t;
  },
  meta(...e) {
    if (e.length === 0) return Qo.get(this);
    const t = this.clone();
    return Qo.add(t, e[0]), t;
  },
  isOptional() {
    return this.safeParse(void 0).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(e, ...t) {
    return t.length === 0 ? e(this) : e(this, ...t);
  },
  get "~standard"() {
    return kh(this, "~standard", {
      ...Ph(this),
      jsonSchema: {
        input: ya(this, "input"),
        output: ya(this, "output")
      }
    });
  },
  set "~standard"(e) {
    ki(this, "~standard", e);
  },
  parse: function e(t, r) {
    return Hk(this, t, r, { callee: e });
  },
  parseAsync: async function e(t, r) {
    return await $k(this, t, r, { callee: e });
  },
  safeParse(e, t) {
    return Bk(this, e, t);
  },
  async safeParseAsync(e, t) {
    return Wk(this, e, t);
  },
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(e) {
    ki(this, "spa", e);
  },
  validate(e, t) {
    return ob(this, e, t);
  },
  validateAsync(e, t) {
    return ab(this, e, t);
  },
  encode: function e(t, r) {
    return Uk(this, t, r, { callee: e });
  },
  decode: function e(t, r) {
    return qk(this, t, r, { callee: e });
  },
  encodeAsync: async function e(t, r) {
    return await Zk(this, t, r, { callee: e });
  },
  decodeAsync: async function e(t, r) {
    return await Gk(this, t, r, { callee: e });
  },
  safeEncode(e, t) {
    return Vk(this, e, t);
  },
  safeDecode(e, t) {
    return Kk(this, e, t);
  },
  async safeEncodeAsync(e, t) {
    return Jk(this, e, t);
  },
  async safeDecodeAsync(e, t) {
    return Yk(this, e, t);
  },
  toJSONSchema(e) {
    return hk(this, {})(e);
  },
  get description() {
    return Qo.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
}), rp = /* @__PURE__ */ K("_ZodString", (e, t) => {
  su.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => gk(e, r, n, i);
}, /* @__PURE__ */ Sh({
  format: (e) => hn(e).format ?? null,
  minLength: (e) => hn(e).minimum ?? null,
  maxLength: (e) => hn(e).maximum ?? null
}, {
  regex(...e) {
    return this.check(/* @__PURE__ */ Yy(...e));
  },
  includes(...e) {
    return this.check(/* @__PURE__ */ ek(...e));
  },
  startsWith(...e) {
    return this.check(/* @__PURE__ */ tk(...e));
  },
  endsWith(...e) {
    return this.check(/* @__PURE__ */ rk(...e));
  },
  min(...e) {
    return this.check(/* @__PURE__ */ _a(...e));
  },
  max(...e) {
    return this.check(/* @__PURE__ */ Bh(...e));
  },
  length(...e) {
    return this.check(/* @__PURE__ */ Wh(...e));
  },
  nonempty(...e) {
    return this.check(/* @__PURE__ */ _a(1, ...e));
  },
  lowercase(e) {
    return this.check(/* @__PURE__ */ Xy(e));
  },
  uppercase(e) {
    return this.check(/* @__PURE__ */ Qy(e));
  },
  trim() {
    return this.check(/* @__PURE__ */ ik());
  },
  normalize(...e) {
    return this.check(/* @__PURE__ */ nk(...e));
  },
  toLowerCase() {
    return this.check(/* @__PURE__ */ ok());
  },
  toUpperCase() {
    return this.check(/* @__PURE__ */ sk());
  },
  slugify() {
    return this.check(/* @__PURE__ */ ak());
  }
})), Qk = /* @__PURE__ */ K("ZodString", (e, t) => {
  su.init(e, t), rp.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ _y(i0, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ Iy(s0, e));
  },
  jwt(e) {
    return this.check(/* @__PURE__ */ $y(y0, e));
  },
  emoji(e) {
    return this.check(/* @__PURE__ */ Ey(a0, e));
  },
  guid(e) {
    return this.check(/* @__PURE__ */ yy(o0, e));
  },
  uuid(e) {
    return this.check(/* @__PURE__ */ ky(Zs, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ Sy(Zs, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ xy(Zs, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ Ay(Zs, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ Ty(l0, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ Oy(c0, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ Py(u0, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ My(f0, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ Fy(w0, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ jy(b0, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ Ny(d0, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ zy(h0, e));
  },
  ipv4(e) {
    return this.check(/* @__PURE__ */ Cy(p0, e));
  },
  ipv6(e) {
    return this.check(/* @__PURE__ */ Dy(m0, e));
  },
  cidrv4(e) {
    return this.check(/* @__PURE__ */ Ry(v0, e));
  },
  cidrv6(e) {
    return this.check(/* @__PURE__ */ Ly(g0, e));
  },
  e164(e) {
    return this.check(/* @__PURE__ */ Hy(_0, e));
  },
  datetime(e) {
    return this.check(/* @__PURE__ */ By(e0, e));
  },
  date(e) {
    return this.check(/* @__PURE__ */ Wy(t0, e));
  },
  time(e) {
    return this.check(/* @__PURE__ */ Uy(r0, e));
  },
  duration(e) {
    return this.check(/* @__PURE__ */ qy(n0, e));
  }
});
function Ye(e) {
  return /* @__PURE__ */ by(Qk, e);
}
var jt = /* @__PURE__ */ K("ZodStringFormat", (e, t) => {
  Ct.init(e, t), rp.init(e, t);
}), e0 = /* @__PURE__ */ K("ZodISODateTime", (e, t) => {
  k_.init(e, t), jt.init(e, t);
}), t0 = /* @__PURE__ */ K("ZodISODate", (e, t) => {
  S_.init(e, t), jt.init(e, t);
}), r0 = /* @__PURE__ */ K("ZodISOTime", (e, t) => {
  x_.init(e, t), jt.init(e, t);
}), n0 = /* @__PURE__ */ K("ZodISODuration", (e, t) => {
  A_.init(e, t), jt.init(e, t);
}), i0 = /* @__PURE__ */ K("ZodEmail", (e, t) => {
  l_.init(e, t), jt.init(e, t);
}), o0 = /* @__PURE__ */ K("ZodGUID", (e, t) => {
  s_.init(e, t), jt.init(e, t);
}), Zs = /* @__PURE__ */ K("ZodUUID", (e, t) => {
  a_.init(e, t), jt.init(e, t);
}), s0 = /* @__PURE__ */ K("ZodURL", (e, t) => {
  p_.init(e, t), jt.init(e, t);
}), a0 = /* @__PURE__ */ K("ZodEmoji", (e, t) => {
  m_.init(e, t), jt.init(e, t);
}), l0 = /* @__PURE__ */ K("ZodNanoID", (e, t) => {
  v_.init(e, t), jt.init(e, t);
}), c0 = /* @__PURE__ */ K("ZodCUID", (e, t) => {
  g_.init(e, t), jt.init(e, t);
}), u0 = /* @__PURE__ */ K("ZodCUID2", (e, t) => {
  w_.init(e, t), jt.init(e, t);
}), f0 = /* @__PURE__ */ K("ZodULID", (e, t) => {
  b_.init(e, t), jt.init(e, t);
}), d0 = /* @__PURE__ */ K("ZodXID", (e, t) => {
  __.init(e, t), jt.init(e, t);
}), h0 = /* @__PURE__ */ K("ZodKSUID", (e, t) => {
  y_.init(e, t), jt.init(e, t);
}), p0 = /* @__PURE__ */ K("ZodIPv4", (e, t) => {
  I_.init(e, t), jt.init(e, t);
}), m0 = /* @__PURE__ */ K("ZodIPv6", (e, t) => {
  T_.init(e, t), jt.init(e, t);
}), v0 = /* @__PURE__ */ K("ZodCIDRv4", (e, t) => {
  O_.init(e, t), jt.init(e, t);
}), g0 = /* @__PURE__ */ K("ZodCIDRv6", (e, t) => {
  M_.init(e, t), jt.init(e, t);
}), w0 = /* @__PURE__ */ K("ZodBase64", (e, t) => {
  N_.init(e, t), jt.init(e, t);
}), b0 = /* @__PURE__ */ K("ZodBase64URL", (e, t) => {
  C_.init(e, t), jt.init(e, t);
}), _0 = /* @__PURE__ */ K("ZodE164", (e, t) => {
  D_.init(e, t), jt.init(e, t);
}), y0 = /* @__PURE__ */ K("ZodJWT", (e, t) => {
  L_.init(e, t), jt.init(e, t);
}), np = /* @__PURE__ */ K("ZodNumber", (e, t) => {
  Dh.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => wk(e, r, n, i), e.isFinite = !0;
}, /* @__PURE__ */ Sh({
  minValue: (e) => {
    const { minimum: t, exclusiveMinimum: r } = hn(e);
    return Math.max(t ?? Number.NEGATIVE_INFINITY, r ?? Number.NEGATIVE_INFINITY);
  },
  maxValue: (e) => {
    const { maximum: t, exclusiveMaximum: r } = hn(e);
    return Math.min(t ?? Number.POSITIVE_INFINITY, r ?? Number.POSITIVE_INFINITY);
  },
  isInt: (e) => {
    const { isInt: t, multipleOf: r } = hn(e);
    return !!t || !!r?.some(Number.isSafeInteger);
  },
  format: (e) => hn(e).format ?? null
}, {
  gt(e, t) {
    return this.check(/* @__PURE__ */ Af(e, t));
  },
  gte(e, t) {
    return this.check(/* @__PURE__ */ Ml(e, t));
  },
  min(e, t) {
    return this.check(/* @__PURE__ */ Ml(e, t));
  },
  lt(e, t) {
    return this.check(/* @__PURE__ */ xf(e, t));
  },
  lte(e, t) {
    return this.check(/* @__PURE__ */ Pl(e, t));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ Pl(e, t));
  },
  int(e) {
    return this.check(Df(e));
  },
  safe(e) {
    return this.check(Df(e));
  },
  positive(e) {
    return this.check(/* @__PURE__ */ Af(0, e));
  },
  nonnegative(e) {
    return this.check(/* @__PURE__ */ Ml(0, e));
  },
  negative(e) {
    return this.check(/* @__PURE__ */ xf(0, e));
  },
  nonpositive(e) {
    return this.check(/* @__PURE__ */ Pl(0, e));
  },
  multipleOf(e, t) {
    return this.check(/* @__PURE__ */ If(e, t));
  },
  step(e, t) {
    return this.check(/* @__PURE__ */ If(e, t));
  },
  finite() {
    return this;
  }
}));
function ci(e) {
  return /* @__PURE__ */ Zy(np, e);
}
var k0 = /* @__PURE__ */ K("ZodNumberFormat", (e, t) => {
  F_.init(e, t), np.init(e, t);
});
function Df(e) {
  return /* @__PURE__ */ Gy(k0, e);
}
var S0 = /* @__PURE__ */ K("ZodBoolean", (e, t) => {
  j_.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => bk(e, r, n, i);
});
function xn(e) {
  return /* @__PURE__ */ Vy(S0, e);
}
var x0 = /* @__PURE__ */ K("ZodUnknown", (e, t) => {
  H_.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => yk(e, r, n, i);
});
function Sa() {
  return /* @__PURE__ */ Ky(x0);
}
var A0 = /* @__PURE__ */ K("ZodNever", (e, t) => {
  $_.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => _k(e, r, n, i);
});
function I0(e) {
  return /* @__PURE__ */ Jy(A0, e);
}
var E0 = /* @__PURE__ */ K("ZodArray", (e, t) => {
  Ya(), U_.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ik(e, r, n, i), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ _a(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ _a(1, e));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ Bh(e, t));
  },
  length(e, t) {
    return this.check(/* @__PURE__ */ Wh(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function Gr(e, t) {
  return /* @__PURE__ */ lk(E0, e, t);
}
var T0 = /* @__PURE__ */ K("ZodObject", (e, t) => {
  Ya(), G_.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ek(e, r, n, i), qw(e, "shape", (r) => r._zod.def.shape, !1);
}, {
  keyof() {
    return xa(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(Hr(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(Hr(this._zod.def, { catchall: Sa() }));
  },
  loose() {
    return this.clone(Hr(this._zod.def, { catchall: Sa() }));
  },
  strict() {
    return this.clone(Hr(this._zod.def, { catchall: I0() }));
  },
  strip() {
    return this.clone(Hr(this._zod.def, { catchall: void 0 }));
  },
  extend(e) {
    return Cw(this, e);
  },
  safeExtend(e) {
    return Dw(this, e);
  },
  merge(e) {
    return Rw(this, e);
  },
  pick(e) {
    return Nw(this, e);
  },
  omit(e) {
    return zw(this, e);
  },
  partial(...e) {
    return sf(ip, this, e[0]);
  },
  exactPartial(...e) {
    return sf(op, this, e[0], "exactPartial");
  },
  required(...e) {
    return Lw(sp, this, e[0]);
  }
});
function or(e, t) {
  const r = {
    type: "object",
    shape: e ?? {},
    ...Ae(t)
  };
  return new T0(r);
}
var O0 = /* @__PURE__ */ K("ZodUnion", (e, t) => {
  V_.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => Tk(e, r, n, i), e.options = t.options;
});
function P0(e, t) {
  return new O0({
    type: "union",
    options: e,
    ...Ae(t)
  });
}
var M0 = /* @__PURE__ */ K("ZodIntersection", (e, t) => {
  K_.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ok(e, r, n, i);
});
function N0(e, t) {
  return new M0({
    type: "intersection",
    left: e,
    right: t
  });
}
var Rf = /* @__PURE__ */ K("ZodRecord", (e, t) => {
  Ya(), J_.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => Mk(e, r, n, i), e.keyType = t.keyType, e.valueType = t.valueType;
});
function Xa(e, t, r) {
  return !t || !t._zod ? new Rf({
    type: "record",
    keyType: Ye(),
    valueType: e,
    ...Ae(t)
  }) : new Rf({
    type: "record",
    keyType: e,
    valueType: t,
    ...Ae(r)
  });
}
var uc = /* @__PURE__ */ K("ZodEnum", (e, t) => {
  Y_.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (n, i, o) => kk(e, n, i, o), e.enum = t.entries, e.options = [...e._zod.values];
  const r = new Set(Object.keys(t.entries));
  e.extract = (n, i) => {
    const o = {};
    for (const s of n) if (r.has(s)) o[s] = t.entries[s];
    else throw new Error(`Key ${s} not found in enum`);
    return new uc({
      ...t,
      checks: [],
      ...Ae(i),
      entries: o
    });
  }, e.exclude = (n, i) => {
    const o = { ...t.entries };
    for (const s of n) if (r.has(s)) delete o[s];
    else throw new Error(`Key ${s} not found in enum`);
    return new uc({
      ...t,
      checks: [],
      ...Ae(i),
      entries: o
    });
  };
});
function xa(e, t) {
  const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
  return new uc({
    type: "enum",
    entries: r,
    ...Ae(t)
  });
}
var z0 = /* @__PURE__ */ K("ZodLiteral", (e, t) => {
  X_.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => Sk(e, r, n, i), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
    if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
    return t.values[0];
  } });
});
function fc(e, t) {
  return new z0({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...Ae(t)
  });
}
var C0 = /* @__PURE__ */ K("ZodTransform", (e, t) => {
  Ya(), Q_.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ak(e, r, n, i), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new xh(e.constructor.name);
    r.addIssue = (o) => {
      if (typeof o == "string") r.issues.push(ks(o, r.value, t));
      else {
        const s = o;
        s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = r.value), s.inst ?? (s.inst = e), r.issues.push(ks(s));
      }
    };
    const i = t.transform(r.value, r);
    return i instanceof Promise ? i.then((o) => (r.value = o, r)) : (r.value = i, r);
  };
});
function D0(e) {
  return new C0({
    type: "transform",
    transform: e
  });
}
var ip = /* @__PURE__ */ K("ZodOptional", (e, t) => {
  Fh.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => tp(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Lf(e) {
  return new ip({
    type: "optional",
    innerType: e
  });
}
var op = /* @__PURE__ */ K("ZodExactOptional", (e, t) => {
  ey.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => tp(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function R0(e) {
  return new op({
    type: "optional",
    innerType: e
  });
}
var L0 = /* @__PURE__ */ K("ZodNullable", (e, t) => {
  ty.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => Nk(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Ff(e) {
  return new L0({
    type: "nullable",
    innerType: e
  });
}
var F0 = /* @__PURE__ */ K("ZodDefault", (e, t) => {
  ry.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ck(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function j0(e, t) {
  return new F0({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : wh(t);
    }
  });
}
var H0 = /* @__PURE__ */ K("ZodPrefault", (e, t) => {
  ny.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => Dk(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function $0(e, t) {
  return new H0({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : wh(t);
    }
  });
}
var sp = /* @__PURE__ */ K("ZodNonOptional", (e, t) => {
  iy.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => zk(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function B0(e, t) {
  return new sp({
    type: "nonoptional",
    innerType: e,
    ...Ae(t)
  });
}
var W0 = /* @__PURE__ */ K("ZodCatch", (e, t) => {
  oy.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => Rk(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function U0(e, t) {
  return new W0({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : Gw(t)
  });
}
var q0 = /* @__PURE__ */ K("ZodPipe", (e, t) => {
  sy.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => Lk(e, r, n, i), e.in = t.in, e.out = t.out;
});
function jf(e, t) {
  return new q0({
    type: "pipe",
    in: e,
    out: t
  });
}
var Z0 = /* @__PURE__ */ K("ZodReadonly", (e, t) => {
  ay.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => Fk(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function G0(e) {
  return new Z0({
    type: "readonly",
    innerType: e
  });
}
var V0 = /* @__PURE__ */ K("ZodCustom", (e, t) => {
  ly.init(e, t), Ft.init(e, t), e._zod.processJSONSchema = (r, n, i) => xk(e, r, n, i);
});
function K0(e, t = {}) {
  return /* @__PURE__ */ ck(V0, e, t);
}
function J0(e, t) {
  return /* @__PURE__ */ uk(e, t);
}
var Y0 = [
  "storage",
  "files.read",
  "files.write",
  "notifications",
  "clipboard.read",
  "clipboard.write",
  "downloads",
  "network",
  "windows",
  "apps",
  "account",
  "fullscreen"
], X0 = [
  {
    id: "storage",
    title: "App storage",
    description: "Keep its own settings and files in this browser."
  },
  {
    id: "files.read",
    title: "Read workspace files",
    description: "Read files that you choose from your HummingOS workspace."
  },
  {
    id: "files.write",
    title: "Write workspace files",
    description: "Save changes to files that you choose in your HummingOS workspace."
  },
  {
    id: "notifications",
    title: "Notifications",
    description: "Show desktop notifications."
  },
  {
    id: "clipboard.read",
    title: "Read clipboard",
    description: "Read text from your clipboard when it asks."
  },
  {
    id: "clipboard.write",
    title: "Write clipboard",
    description: "Copy text to your clipboard."
  },
  {
    id: "downloads",
    title: "Downloads",
    description: "Save files to your downloads."
  },
  {
    id: "network",
    title: "Network",
    description: "Send requests to websites and online services."
  },
  {
    id: "windows",
    title: "Windows",
    description: "Open extra HummingOS windows."
  },
  {
    id: "apps",
    title: "Applications",
    description: "Start other applications and send them messages."
  },
  {
    id: "account",
    title: "Account",
    description: "See the active account name and picture."
  },
  {
    id: "fullscreen",
    title: "Fullscreen",
    description: "Use fullscreen inside its window."
  }
], Q0 = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
], e1 = [
  "html",
  "css",
  "esm",
  "script",
  "worker",
  "wasm",
  "wasm-gc",
  "wasmgc",
  "wasm-component",
  "webcomponent",
  "json",
  "asset"
];
function dc(e) {
  return X0.find((t) => t.id === e) || null;
}
function ap(e) {
  if (!e || e.length > 1024 || e.startsWith("/") || e.endsWith("/") || /[\u0000-\u001f\u007f\\]/.test(e) || /^[A-Za-z]:/.test(e)) return !1;
  for (const t of e.split("/"))
    if (!t || t === "." || t === ".." || new TextEncoder().encode(t).length > 255) return !1;
  return !0;
}
var qn = Ye().refine((e) => ap(e), { message: "Path must be a safe relative package path." }).refine((e) => e.startsWith("app/"), { message: "Application paths must be under app/." }), lp = or({
  html: qn.optional(),
  module: qn.optional(),
  worker: qn.optional(),
  variant: Xa(Ye().min(1).max(64), or({
    html: qn.optional(),
    module: qn.optional()
  })).optional()
}).refine((e) => !!(e.html || e.module || e.worker || e.variant && Object.keys(e.variant).length), { message: "Entry must define html, module, worker or at least one variant." }), t1 = or({
  format: fc("hmng"),
  formatVersion: ci().int().min(1),
  id: Ye().regex(/^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/, "Invalid application id.").min(3).max(128),
  name: Ye().min(1).max(60),
  version: Ye().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, "Invalid semantic version."),
  description: Ye().max(200).optional(),
  author: Ye().max(80).optional(),
  license: Ye().max(40).optional(),
  homepage: Ye().url().optional(),
  icon: qn.optional(),
  category: xa(Q0).optional(),
  createdAt: Ye().optional(),
  entry: lp,
  runtimes: Gr(Ye().min(1).max(48)).min(1),
  requiredRuntimes: Gr(Ye().min(1).max(48)).optional(),
  window: or({
    width: ci().int().min(160).max(8192).optional(),
    height: ci().int().min(160).max(8192).optional(),
    minWidth: ci().int().min(120).max(8192).optional(),
    minHeight: ci().int().min(120).max(8192).optional(),
    resizable: xn().optional()
  }).optional(),
  permissions: Gr(xa(Y0)).default([]),
  network: or({ allowedHosts: Gr(Ye().min(1).max(253)).max(64).optional() }).optional(),
  capabilities: or({ wasm: or({
    gc: xn().optional(),
    simd: xn().optional(),
    threads: xn().optional(),
    exceptions: xn().optional(),
    componentModel: xn().optional()
  }).optional() }).optional(),
  compatibility: or({ minRuntime: Ye().optional() }).optional(),
  imports: Xa(Ye().min(1).max(120), Ye().min(1).max(120)).optional(),
  dependencies: Gr(or({
    name: Ye().min(1).max(120),
    version: Ye().max(60).optional(),
    shared: xn().optional(),
    bundled: xn().optional()
  })).optional(),
  source: or({
    languages: Gr(Ye()).optional(),
    adapters: Gr(Ye()).optional()
  }).optional(),
  build: or({
    compiler: Ye().optional(),
    compilerVersion: Ye().optional(),
    builtAt: Ye().optional()
  }).optional(),
  signature: or({ path: qn.or(fc("META-INF/signature.json")).optional() }).optional(),
  update: or({
    feed: Ye().optional(),
    channel: Ye().optional()
  }).optional()
}).catchall(Sa()), r1 = or({
  id: Ye().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/, "Invalid module id."),
  type: xa(e1),
  path: qn,
  language: Ye().max(40).optional(),
  entry: xn().optional(),
  dependencies: Gr(Ye().min(1).max(120)).optional(),
  features: Xa(Ye(), xn()).optional(),
  integrity: Ye().regex(/^sha256-[0-9a-f]{64}$/).optional()
}).catchall(Sa()), n1 = or({
  path: qn,
  mediaType: Ye().min(1).max(120),
  size: ci().int().min(0).optional()
}), i1 = or({
  format: ci().int().min(1),
  entry: lp,
  modules: Gr(r1).default([]),
  assets: Gr(n1).default([]),
  packages: Gr(Ye().min(1)).default([])
}), o1 = or({
  algorithm: fc("sha256"),
  files: Xa(Ye(), or({
    size: ci().int().min(0),
    sha256: Ye().regex(/^[0-9a-f]{64}$/)
  }))
});
function s1(e) {
  const t = t1.safeParse(e);
  if (!t.success) return {
    ok: !1,
    errors: t.error.issues.map((i) => `${i.path.join(".") || "manifest"}: ${i.message}`)
  };
  const r = t.data;
  if (r.formatVersion > 1) return {
    ok: !1,
    errors: [`Unsupported HMNG format version ${r.formatVersion}. This runtime supports version 1.`]
  };
  const n = [];
  return ra(r.entry).length || n.push("entry: no entry path found."), r.icon && !r.icon.startsWith("app/") && n.push("icon: must be under app/."), r.signature?.path && !r.signature.path.startsWith("META-INF/") && n.push("signature.path: must be under META-INF/."), {
    ok: n.length === 0,
    manifest: n.length ? void 0 : r,
    errors: n
  };
}
function ra(e) {
  const t = [];
  if (e.html && t.push(e.html), e.module && t.push(e.module), e.worker && t.push(e.worker), e.variant) for (const r of Object.values(e.variant))
    r.html && t.push(r.html), r.module && t.push(r.module);
  return Array.from(new Set(t));
}
function Qa(e) {
  const t = e.toLowerCase();
  return {
    ".html": "text/html",
    ".htm": "text/html",
    ".css": "text/css",
    ".js": "text/javascript",
    ".mjs": "text/javascript",
    ".cjs": "text/javascript",
    ".json": "application/json",
    ".map": "application/json",
    ".wasm": "application/wasm",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".webp": "image/webp",
    ".ico": "image/x-icon",
    ".avif": "image/avif",
    ".bmp": "image/bmp",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".ttf": "font/ttf",
    ".otf": "font/otf",
    ".mp3": "audio/mpeg",
    ".ogg": "audio/ogg",
    ".wav": "audio/wav",
    ".m4a": "audio/mp4",
    ".flac": "audio/flac",
    ".mp4": "video/mp4",
    ".webm": "video/webm",
    ".ogv": "video/ogg",
    ".txt": "text/plain",
    ".md": "text/markdown",
    ".xml": "application/xml",
    ".csv": "text/csv",
    ".pdf": "application/pdf"
  }[t.includes(".") ? t.slice(t.lastIndexOf(".")) : ""] || "application/octet-stream";
}
function a1(e) {
  const t = e.toLowerCase();
  if (/^(text\/|application\/(json|xml|javascript|x-javascript))/.test(t)) return !0;
  if (t.includes("/")) return t === "image/svg+xml";
  const r = Qa(t);
  return /^(text\/|application\/(json|xml|javascript))/.test(r) || r === "image/svg+xml";
}
var l1 = new TextEncoder(), c1 = new TextDecoder("utf-8", { fatal: !1 });
function Hf(e) {
  return l1.encode(e);
}
function dn(e) {
  return c1.decode(e);
}
function u1(e) {
  let t = "";
  for (let r = 0; r < e.length; r++) t += e[r].toString(16).padStart(2, "0");
  return t;
}
function Ss(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode.apply(null, Array.from(e.subarray(n, n + 32768)));
  return btoa(t);
}
function Aa(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++) r[n] = t.charCodeAt(n);
  return r;
}
var lE = (() => {
  const e = /* @__PURE__ */ new Uint32Array(256);
  for (let t = 0; t < 256; t++) {
    let r = t;
    for (let n = 0; n < 8; n++) r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
    e[t] = r >>> 0;
  }
  return e;
})();
async function $f(e) {
  const t = globalThis.crypto?.subtle;
  if (!t) throw new ae("HMNG_INTEGRITY", "SHA-256 is not available in this environment.");
  const r = new Uint8Array(e.byteLength);
  r.set(e);
  const n = await t.digest("SHA-256", r.buffer);
  return u1(new Uint8Array(n));
}
function f1(e, t = "path") {
  if (!ap(e)) throw new ae("HMNG_UNSAFE_PATH", `Unsafe ${t}: "${e}".`);
}
function Bf(e) {
  const t = [];
  for (const r of e.replace(/\\/g, "/").split("/"))
    if (!(!r || r === "."))
      if (r === "..") {
        if (!t.length) return "";
        t.pop();
      } else t.push(r);
  return t.join("/");
}
function cp(e, t) {
  if (t.startsWith("/")) return Bf("app/" + t.replace(/^\/+/, ""));
  const r = e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "";
  return Bf(r ? `${r}/${t}` : t);
}
function Wf(e) {
  return String(e).replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
function d1(e, t) {
  const r = (o) => {
    const [s] = String(o).split(/[+-]/);
    return s.split(".").map((l) => Number.parseInt(l, 10) || 0);
  }, n = r(e), i = r(t);
  for (let o = 0; o < 3; o++) {
    const s = (n[o] || 0) - (i[o] || 0);
    if (s !== 0) return s > 0 ? 1 : -1;
  }
  return 0;
}
var $r = Uint8Array, so = Uint16Array, h1 = Int32Array, up = new $r([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  0,
  0,
  0
]), fp = new $r([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  0,
  0
]), p1 = new $r([
  16,
  17,
  18,
  0,
  8,
  7,
  9,
  6,
  10,
  5,
  11,
  4,
  12,
  3,
  13,
  2,
  14,
  1,
  15
]), dp = function(e, t) {
  for (var r = new so(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
  for (var i = new h1(r[30]), n = 1; n < 30; ++n) for (var o = r[n]; o < r[n + 1]; ++o) i[o] = o - r[n] << 5 | n;
  return {
    b: r,
    r: i
  };
}, hp = dp(up, 2), pp = hp.b, m1 = hp.r;
pp[28] = 258, m1[258] = 28;
var mp = dp(fp, 0), v1 = mp.b, cE = mp.r, hc = new so(32768);
for (var Nt = 0; Nt < 32768; ++Nt) {
  var ri = (Nt & 43690) >> 1 | (Nt & 21845) << 1;
  ri = (ri & 52428) >> 2 | (ri & 13107) << 2, ri = (ri & 61680) >> 4 | (ri & 3855) << 4, hc[Nt] = ((ri & 65280) >> 8 | (ri & 255) << 8) >> 1;
}
var cs = (function(e, t, r) {
  for (var n = e.length, i = 0, o = new so(t); i < n; ++i) e[i] && ++o[e[i] - 1];
  var s = new so(t);
  for (i = 1; i < t; ++i) s[i] = s[i - 1] + o[i - 1] << 1;
  var l;
  if (r) {
    l = new so(1 << t);
    var c = 15 - t;
    for (i = 0; i < n; ++i) if (e[i])
      for (var u = i << 4 | e[i], f = t - e[i], d = s[e[i] - 1]++ << f, m = d | (1 << f) - 1; d <= m; ++d) l[hc[d] >> c] = u;
  } else
    for (l = new so(n), i = 0; i < n; ++i) e[i] && (l[i] = hc[s[e[i] - 1]++] >> 15 - e[i]);
  return l;
}), Es = new $r(288);
for (var Nt = 0; Nt < 144; ++Nt) Es[Nt] = 8;
for (var Nt = 144; Nt < 256; ++Nt) Es[Nt] = 9;
for (var Nt = 256; Nt < 280; ++Nt) Es[Nt] = 7;
for (var Nt = 280; Nt < 288; ++Nt) Es[Nt] = 8;
var vp = new $r(32);
for (var Nt = 0; Nt < 32; ++Nt) vp[Nt] = 5;
var g1 = /* @__PURE__ */ cs(Es, 9, 1), w1 = /* @__PURE__ */ cs(vp, 5, 1), Nl = function(e) {
  for (var t = e[0], r = 1; r < e.length; ++r) e[r] > t && (t = e[r]);
  return t;
}, cn = function(e, t, r) {
  var n = t / 8 | 0;
  return (e[n] | e[n + 1] << 8) >> (t & 7) & r;
}, zl = function(e, t) {
  var r = t / 8 | 0;
  return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (t & 7);
}, b1 = function(e) {
  return (e + 7) / 8 | 0;
}, cu = function(e, t, r) {
  return (t == null || t < 0) && (t = 0), (r == null || r > e.length) && (r = e.length), new $r(e.subarray(t, r));
}, _1 = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  "no callback",
  "invalid UTF-8 data",
  "invalid extra field",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data",
  "comment too long"
], jr = function(e, t, r) {
  var n = new Error(t || _1[e]);
  if (n.code = e, Error.captureStackTrace && Error.captureStackTrace(n, jr), !r) throw n;
  return n;
}, y1 = function(e, t, r, n) {
  var i = e.length, o = n ? n.length : 0, s = i * 8, l = !r, c = t.i, u = l || c != 2, f = t.f || 0, d = t.p || 0, m = t.b || 0, h = t.l, p = t.d, w = t.m, g = t.n;
  if (!i || f && !h) return l ? new $r(0) : r.subarray(0, t.b || 0);
  l && (r = new $r(i * 3));
  var S = function(at) {
    var Fe = r.length;
    if (at > Fe) {
      var We = new $r(Math.max(Fe * 2, at));
      We.set(r), r = We;
    }
  };
  do {
    if (!h) {
      f = cn(e, d, 1);
      var T = cn(e, d + 1, 3);
      if (d += 3, T)
        if (T == 1) h = g1, p = w1, w = 9, g = 5;
        else if (T == 2) {
          var E = cn(e, d, 31) + 257, I = cn(e, d + 10, 15) + 4, C = E + cn(e, d + 5, 31) + 1;
          d += 14;
          for (var z = new $r(C), B = new $r(19), Z = 0; Z < I; ++Z) B[p1[Z]] = cn(e, d + Z * 3, 7);
          d += I * 3;
          for (var le = Nl(B), te = (1 << le) - 1, q = cs(B, le, 1), Z = 0; Z < C; ) {
            var ge = q[cn(e, d, te)];
            d += ge & 15;
            var k = ge >> 4;
            if (k < 16) z[Z++] = k;
            else {
              var ue = 0, xe = 0;
              for (k == 16 ? (xe = 3 + cn(e, d, 3), d += 2, ue = z[Z - 1]) : k == 17 ? (xe = 3 + cn(e, d, 7), d += 3) : k == 18 && (xe = 11 + cn(e, d, 127), d += 7); xe--; ) z[Z++] = ue;
            }
          }
          var Oe = z.subarray(0, E), Ne = z.subarray(E);
          w = Nl(Oe), g = Nl(Ne), h = cs(Oe, w, 1), p = cs(Ne, g, 1);
        } else jr(1);
      else {
        var k = b1(d) + 4, y = e[k - 4] | e[k - 3] << 8, _ = k + y;
        if (_ > i) {
          c && jr(0);
          break;
        }
        u && S(m + y), r.set(e.subarray(k, Math.min(_, k + r.length - m)), m), t.b = m += y, t.p = d = _ * 8, t.f = f;
        continue;
      }
      if (d > s) {
        c && jr(0);
        break;
      }
    }
    u && S(m + 131072);
    for (var $ = (1 << w) - 1, me = (1 << g) - 1, ee = d; ; ee = d) {
      var ue = h[zl(e, d) & $], ie = ue >> 4;
      if (d += ue & 15, d > s) {
        c && jr(0);
        break;
      }
      if (ue || jr(2), ie < 256) r[m++] = ie;
      else if (ie == 256) {
        ee = d, h = null;
        break;
      } else {
        var Ee = ie - 254;
        if (ie > 264) {
          var Z = ie - 257, fe = up[Z];
          Ee = cn(e, d, (1 << fe) - 1) + pp[Z], d += fe;
        }
        var Se = p[zl(e, d) & me], Pe = Se >> 4;
        Se || jr(3), d += Se & 15;
        var Ne = v1[Pe];
        if (Pe > 3) {
          var fe = fp[Pe];
          Ne += zl(e, d) & (1 << fe) - 1, d += fe;
        }
        if (d > s) {
          c && jr(0);
          break;
        }
        u && S(m + 131072);
        var Re = m + Ee;
        if (m < Ne) {
          var Ue = o - Ne, Le = Math.min(Ne, Re);
          for (Ue + m < 0 && jr(3); m < Le; ++m) r[m] = n[Ue + m];
        }
        for (; m < Re; ++m) r[m] = r[m - Ne];
      }
    }
    t.l = h, t.p = ee, t.b = m, t.f = f, h && (f = 1, t.m = w, t.d = p, t.n = g);
  } while (!f && (u || m < r.length));
  return m != r.length && l ? cu(r, 0, m) : r.subarray(0, m);
}, k1 = /* @__PURE__ */ new $r(0), Tn = function(e, t) {
  return e[t] | e[t + 1] << 8;
}, Kr = function(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, us = function(e, t) {
  return Kr(e, t) + Kr(e, t + 4) * 4294967296;
};
function S1(e, t) {
  return y1(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var pc = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), x1 = 0;
try {
  pc.decode(k1, { stream: !0 }), x1 = 1;
} catch {
}
var A1 = function(e) {
  for (var t = "", r = 0; ; ) {
    var n = e[r++], i = (n > 127) + (n > 223) + (n > 239);
    if (r + i > e.length) return {
      s: t,
      r: cu(e, r - 1)
    };
    i ? i == 3 ? (n = ((n & 15) << 18 | (e[r++] & 63) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) - 65536, t += String.fromCharCode(55296 | n >> 10, 56320 | n & 1023)) : i & 1 ? t += String.fromCharCode((n & 31) << 6 | e[r++] & 63) : t += String.fromCharCode((n & 15) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) : t += String.fromCharCode(n);
  }
};
function Uf(e, t) {
  if (t) {
    for (var r = "", n = 0; n < e.length; n += 16384) r += String.fromCharCode.apply(null, e.subarray(n, n + 16384));
    return r;
  } else {
    if (pc) return pc.decode(e);
    var i = A1(e), o = i.s, r = i.r;
    return r.length && jr(8), o;
  }
}
var I1 = function(e, t) {
  return t + 30 + Tn(e, t + 26) + Tn(e, t + 28);
}, E1 = function(e, t, r) {
  return t ? Uf(e) : r ? r(e) : Uf(e, !0);
}, T1 = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
}, O1 = function(e, t, r) {
  var n = Tn(e, t + 28), i = Tn(e, t + 30), o = E1(e.subarray(t + 46, t + 46 + n), Tn(e, t + 8) & 2048, r), s = t + 46 + n, l = P1(e, s, i, Kr(e, t + 20), Kr(e, t + 24), Kr(e, t + 42)), c = l[0], u = l[1], f = l[2];
  return [
    Tn(e, t + 10),
    T1(Kr(e, t + 12)),
    c,
    u,
    o,
    s + i + Tn(e, t + 32),
    Kr(e, t + 38),
    f
  ];
}, P1 = function(e, t, r, n, i, o) {
  var s = n == 4294967295, l = i == 4294967295, c = o == 4294967295, u = t + r;
  if (s + l + c) {
    for (; t + 4 < u; t += 4 + Tn(e, t + 2)) if (Tn(e, t) == 1) return [
      s ? us(e, t + 4 + 8 * l) : n,
      l ? us(e, t + 4) : i,
      c ? us(e, t + 4 + 8 * (l + s)) : o,
      1
    ];
  }
  return [
    n,
    i,
    o,
    0
  ];
};
function M1(e, t) {
  for (var r = /* @__PURE__ */ Object.create(null), n = e.length, i = n - 22; Kr(e, i) != 101010256; --i) (i < 0 || n - i > 65558) && jr(13);
  var o = Tn(e, i + 8), s = Kr(e, i + 16);
  if (Kr(e, i - 20) == 117853008) {
    var l = us(e, i - 12);
    Kr(e, l) == 101075792 && (o = Kr(e, l + 32), s = us(e, l + 48));
  }
  if (!o) return r;
  for (var c = t && t.filter, u = t && t.filenameDecoder, f = 0; f < o; ++f) {
    var d = O1(e, s, u), m = d[0], h = d[1], p = d[2], w = d[3], g = d[4], S = d[5], T = d[6], k = I1(e, d[7]);
    s = S, (s > n || k + p > n || m == 8 && w > p * 1032) && jr(13), (!c || c({
      name: g,
      compression: m,
      mtime: h,
      attrs: T,
      size: p,
      originalSize: w
    })) && (m ? m == 8 ? r[g] = S1(e.subarray(k, k + p), { out: new $r(w) }) : jr(14, "unknown compression type " + m) : r[g] = cu(e, k, k + p));
  }
  return r;
}
var uu = {
  maxEntries: 4096,
  maxFileSize: 134217728,
  maxTotalSize: 402653184,
  maxRatio: 200,
  maxPackageSize: 536870912,
  maxManifestSize: 2097152
}, N1 = 101010256, z1 = 33639248, C1 = 67324752;
function Or(e, t) {
  return e.getUint16(t, !0);
}
function ni(e, t) {
  return e.getUint32(t, !0);
}
function D1(e, t = uu) {
  if (!(e instanceof Uint8Array)) throw new ae("HMNG_BAD_ZIP", "The package is not a byte buffer.");
  if (e.length < 22) throw new ae("HMNG_BAD_ZIP", "The file is too small to be an HMNG package.");
  if (e.length > t.maxPackageSize) throw new ae("HMNG_TOO_LARGE", `The package is ${(e.length / 1048576).toFixed(1)} MB; the limit is ${Math.round(t.maxPackageSize / 1048576)} MB.`);
  const r = new DataView(e.buffer, e.byteOffset, e.byteLength), n = Math.max(0, e.length - 65557);
  let i = -1;
  for (let S = e.length - 22; S >= n; S--) if (r.getUint32(S, !0) === N1) {
    const T = Or(r, S + 20);
    if (S + 22 + T === e.length) {
      i = S;
      break;
    }
  }
  if (i < 0) throw new ae("HMNG_BAD_ZIP", "The file is not a ZIP-compatible HMNG package.");
  const o = Or(r, i + 4), s = Or(r, i + 6), l = Or(r, i + 8), c = Or(r, i + 10), u = ni(r, i + 12), f = ni(r, i + 16);
  if (o !== 0 || s !== 0 || l !== c) throw new ae("HMNG_BAD_ZIP", "Multi-disk archives are not supported.");
  if (c === 65535 || f === 4294967295 || u === 4294967295) throw new ae("HMNG_BAD_ZIP", "ZIP64 archives are not supported. Rebuild the package without ZIP64.");
  if (c > t.maxEntries) throw new ae("HMNG_TOO_LARGE", `The package has ${c} entries; the limit is ${t.maxEntries}.`);
  if (f + u > i) throw new ae("HMNG_BAD_ZIP", "The ZIP central directory is outside the file.");
  const d = [], m = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set();
  let p = f, w = 0;
  const g = new TextDecoder("utf-8", { fatal: !0 });
  for (let S = 0; S < c; S++) {
    if (p + 46 > e.length || ni(r, p) !== z1) throw new ae("HMNG_BAD_ZIP", "The ZIP central directory is damaged.");
    const T = Or(r, p + 8), k = Or(r, p + 10), y = ni(r, p + 16), _ = ni(r, p + 20), E = ni(r, p + 24), I = Or(r, p + 28), C = Or(r, p + 30), z = Or(r, p + 32), B = ni(r, p + 42);
    if (p + 46 + I + C + z > e.length) throw new ae("HMNG_BAD_ZIP", "The ZIP central directory entry is truncated.");
    let Z;
    try {
      Z = g.decode(e.subarray(p + 46, p + 46 + I));
    } catch {
      throw new ae("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (T & 1) throw new ae("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${Z}".`);
    if (k !== 0 && k !== 8) throw new ae("HMNG_UNSUPPORTED_METHOD", `Unsupported compression method ${k} for "${Z}".`);
    if (_ === 4294967295 || E === 4294967295 || B === 4294967295) throw new ae("HMNG_BAD_ZIP", "ZIP64 entries are not supported.");
    if (f1(Z, "archive entry path"), m.has(Z)) throw new ae("HMNG_DUPLICATE_ENTRY", `Duplicate archive entry: "${Z}".`);
    const le = Z.toLowerCase();
    if (h.has(le)) throw new ae("HMNG_DUPLICATE_ENTRY", `Archive entries differ only by case: "${Z}".`);
    if (m.add(Z), h.add(le), E > t.maxFileSize) throw new ae("HMNG_TOO_LARGE", `Entry "${Z}" is too large (${E} bytes).`);
    if (_ > e.length) throw new ae("HMNG_BAD_ZIP", `Entry "${Z}" has an invalid compressed size.`);
    if (k !== 0 && E > 0) {
      const Oe = E / Math.max(_, 1);
      if (Oe > t.maxRatio) throw new ae("HMNG_TOO_LARGE", `Entry "${Z}" exceeds the maximum compression ratio (${Math.round(Oe)}:1).`);
    }
    if (w += E, w > t.maxTotalSize) throw new ae("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
    if (B + 30 > e.length || ni(r, B) !== C1) throw new ae("HMNG_BAD_ZIP", `The local header for "${Z}" is damaged.`);
    const te = Or(r, B + 6), q = Or(r, B + 8), ge = Or(r, B + 26), ue = Or(r, B + 28);
    if (te & 1) throw new ae("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${Z}".`);
    if (q !== k) throw new ae("HMNG_BAD_ZIP", `Compression method mismatch for "${Z}".`);
    if (B + 30 + ge + ue > e.length) throw new ae("HMNG_BAD_ZIP", `The local header for "${Z}" is truncated.`);
    let xe;
    try {
      xe = g.decode(e.subarray(B + 30, B + 30 + ge));
    } catch {
      throw new ae("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (xe !== Z) throw new ae("HMNG_BAD_ZIP", `Local and central entry names differ for "${Z}".`);
    if (B + 30 + ge + ue + _ > e.length) throw new ae("HMNG_BAD_ZIP", `Entry "${Z}" data extends past the end of the file.`);
    d.push({
      name: Z,
      flags: T,
      method: k,
      crc32: y,
      compressedSize: _,
      uncompressedSize: E,
      localHeaderOffset: B
    }), p += 46 + I + C + z;
  }
  return {
    entries: d,
    totalUncompressed: w
  };
}
function R1(e, t, r = uu) {
  let n;
  try {
    n = M1(e);
  } catch (o) {
    throw new ae("HMNG_BAD_ZIP", `The package could not be decompressed: ${o instanceof Error ? o.message : String(o)}`);
  }
  if (Object.keys(n).length !== t.entries.length) throw new ae("HMNG_BAD_ZIP", "The archive entry count changed while reading.");
  let i = 0;
  for (const o of t.entries) {
    const s = n[o.name];
    if (!(s instanceof Uint8Array)) throw new ae("HMNG_BAD_ZIP", `Entry "${o.name}" is missing after extraction.`);
    if (s.byteLength !== o.uncompressedSize) throw new ae("HMNG_BAD_ZIP", `Entry "${o.name}" has an unexpected size.`);
    if (i += s.byteLength, i > r.maxTotalSize) throw new ae("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
  }
  return n;
}
var L1 = /^(mimetype|hmng\.json|integrity\.json|index\/.*|META-INF\/.*|app\/.*)$/;
function Ia(e) {
  if (Array.isArray(e)) return e.map(Ia);
  if (e && typeof e == "object") {
    const t = {};
    for (const r of Object.keys(e).sort()) {
      const n = e[r];
      n !== void 0 && (t[r] = Ia(n));
    }
    return t;
  }
  return e;
}
function F1(e, t) {
  return JSON.stringify(Ia(e)) === JSON.stringify(Ia(t));
}
async function Vi(e, t = {}) {
  const r = {
    ...uu,
    ...t.limits || {}
  }, n = D1(e, r), i = n.entries.map((q) => q.name);
  if (i[0] !== "mimetype") throw new ae("HMNG_BAD_MIMETYPE", 'The first archive entry must be "mimetype".');
  if (n.entries[0].method !== 0) throw new ae("HMNG_BAD_MIMETYPE", 'The "mimetype" entry must be stored without compression.');
  for (const q of i) if (!L1.test(q)) throw new ae("HMNG_UNKNOWN_ENTRY", `Unknown top-level entry in package: "${q}".`);
  if (!i.includes("hmng.json")) throw new ae("HMNG_MISSING_ENTRY", 'The package is missing "hmng.json".');
  if (!i.includes("index/modules.json")) throw new ae("HMNG_MISSING_ENTRY", 'The package is missing "index/modules.json".');
  if (!i.includes("integrity.json")) throw new ae("HMNG_MISSING_ENTRY", 'The package is missing "integrity.json".');
  const o = R1(e, n, r), s = o.mimetype;
  if (dn(s) !== "application/x-hummingos-package") throw new ae("HMNG_BAD_MIMETYPE", 'The "mimetype" entry does not match the HMNG media type.');
  const l = o["hmng.json"];
  if (l.byteLength > r.maxManifestSize) throw new ae("HMNG_TOO_LARGE", "The manifest is larger than the allowed limit.");
  let c;
  try {
    c = JSON.parse(dn(l));
  } catch (q) {
    throw new ae("HMNG_MANIFEST_INVALID", `"hmng.json" is not valid JSON: ${q instanceof Error ? q.message : String(q)}`);
  }
  if (!c || typeof c != "object" || Array.isArray(c)) throw new ae("HMNG_MANIFEST_INVALID", "The manifest must be a JSON object.");
  const u = Number(c.formatVersion);
  if (Number.isFinite(u) && u > 1) throw new ae("HMNG_UNSUPPORTED_VERSION", `Unsupported HMNG format version ${u}. This runtime supports version 1.`);
  const f = s1(c);
  if (!f.ok || !f.manifest) throw new ae("HMNG_MANIFEST_INVALID", `The manifest is not valid: ${f.errors.join("; ")}`);
  const d = f.manifest;
  for (const q of ra(d.entry)) if (!o[q]) throw new ae("HMNG_MISSING_ENTRY", `The entry file is missing: "${q}".`);
  if (d.icon && !o[d.icon]) throw new ae("HMNG_MISSING_ENTRY", `The icon file is missing: "${d.icon}".`);
  const m = o["index/modules.json"];
  let h;
  try {
    h = JSON.parse(dn(m));
  } catch (q) {
    throw new ae("HMNG_INDEX_INVALID", `"index/modules.json" is not valid JSON: ${q instanceof Error ? q.message : String(q)}`);
  }
  const p = i1.safeParse(h);
  if (!p.success) throw new ae("HMNG_INDEX_INVALID", `The module index is not valid: ${p.error.issues.map((q) => q.message).join("; ")}`);
  const w = p.data;
  if (!F1(w.entry, d.entry)) throw new ae("HMNG_INDEX_INVALID", "The module index entry does not match the manifest entry.");
  const g = /* @__PURE__ */ new Set();
  for (const q of w.modules) {
    if (g.has(q.id)) throw new ae("HMNG_INDEX_INVALID", `Duplicate module id in the index: "${q.id}".`);
    if (g.add(q.id), !o[q.path]) throw new ae("HMNG_INDEX_INVALID", `Index module file is missing: "${q.path}".`);
  }
  for (const q of w.assets) if (!o[q.path]) throw new ae("HMNG_INDEX_INVALID", `Index asset file is missing: "${q.path}".`);
  const S = new Set(ra(w.entry));
  for (const q of ra(d.entry)) if (!S.has(q)) throw new ae("HMNG_INDEX_INVALID", `The index does not list the entry file "${q}".`);
  const T = new Set(w.packages);
  for (const q of Object.keys(d.imports || {})) if (!T.has(q)) throw new ae("HMNG_INDEX_INVALID", `The index packages list must include "${q}".`);
  const k = o["integrity.json"];
  let y;
  try {
    y = JSON.parse(dn(k));
  } catch (q) {
    throw new ae("HMNG_INTEGRITY", `"integrity.json" is not valid JSON: ${q instanceof Error ? q.message : String(q)}`);
  }
  const _ = o1.safeParse(y);
  if (!_.success) throw new ae("HMNG_INTEGRITY", "The integrity record is not valid.");
  const E = _.data, I = i.filter((q) => q !== "mimetype" && q !== "integrity.json" && !q.startsWith("META-INF/"));
  for (const q of I) {
    const ge = E.files[q];
    if (!ge) throw new ae("HMNG_INTEGRITY", `No integrity record for "${q}".`);
    const ue = o[q];
    if (ge.size !== ue.byteLength) throw new ae("HMNG_INTEGRITY", `Size mismatch for "${q}".`);
    if (await $f(ue) !== ge.sha256) throw new ae("HMNG_INTEGRITY", `Checksum mismatch for "${q}". The package is corrupted or was changed.`);
  }
  for (const q of Object.keys(E.files)) if (!I.includes(q)) throw new ae("HMNG_INTEGRITY", `The integrity record lists an unexpected file "${q}".`);
  const C = await $f(k), z = [];
  let B = !1, Z = null, le, te;
  if (d.signature) {
    B = !0;
    const q = d.signature.path || "META-INF/signature.json", ge = o[q];
    if (!ge) throw new ae("HMNG_SIGNATURE_INVALID", `The signature file "${q}" is missing.`);
    let ue;
    try {
      ue = JSON.parse(dn(ge));
    } catch {
      throw new ae("HMNG_SIGNATURE_INVALID", "The signature file is not valid JSON.");
    }
    if (ue.algorithm !== "Ed25519") throw new ae("HMNG_SIGNATURE_INVALID", `Unsupported signature algorithm "${String(ue.algorithm)}".`);
    if (!ue.publicKey || !ue.signature) throw new ae("HMNG_SIGNATURE_INVALID", "The signature record is incomplete.");
    if (le = typeof ue.publisher == "string" ? ue.publisher : void 0, te = typeof ue.keyId == "string" ? ue.keyId : void 0, t.verifySignature !== !1) {
      const xe = globalThis.crypto?.subtle;
      let Oe = null;
      try {
        if (!xe) throw new Error("WebCrypto is not available.");
        const Ne = Aa(ue.publicKey), $ = Aa(ue.signature), me = await xe.importKey("raw", Ne, { name: "Ed25519" }, !1, ["verify"]);
        Oe = await xe.verify("Ed25519", me, $, k);
      } catch (Ne) {
        const $ = Ne instanceof Error ? Ne.message : String(Ne);
        if (/not supported|unsupported|NotSupported|unrecognized|invalid algorithm|unknown/i.test($) || !xe)
          Oe = null, z.push("Ed25519 signature verification is not supported by this browser. The package is signed but its publisher could not be verified here.");
        else throw new ae("HMNG_SIGNATURE_INVALID", `The package signature is not valid: ${$}`);
      }
      if (Oe === !1) throw new ae("HMNG_SIGNATURE_INVALID", "The package signature is not valid.");
      Z = Oe;
    }
  }
  return {
    manifest: d,
    files: o,
    moduleIndex: w,
    integrity: E,
    contentHash: C,
    signed: B,
    signatureValid: Z,
    publisher: le,
    keyId: te,
    warnings: z
  };
}
var fu = [
  {
    id: "browser",
    name: "Browser",
    description: "Browse websites",
    icon: "./assets/apps/HummingWeb/img/icon.png",
    mark: "▣",
    category: "Internet",
    runtime: "builtin",
    component: "browser",
    window: {
      width: 1320,
      height: 780,
      minWidth: 480,
      minHeight: 320
    },
    version: "2.0.0",
    permissions: [],
    grantedPermissions: [],
    source: "builtin",
    favorite: !0
  },
  {
    id: "files",
    name: "Files",
    description: "Workspace and downloads",
    icon: "./assets/apps/Files/img/icon.png",
    mark: "▰",
    category: "System",
    runtime: "builtin",
    component: "files",
    window: {
      width: 980,
      height: 620,
      minWidth: 360,
      minHeight: 280
    },
    version: "1.3.0",
    permissions: [],
    grantedPermissions: [],
    source: "builtin",
    favorite: !0
  },
  {
    id: "editor",
    name: "Text Editor",
    description: "Open and edit text and system files",
    icon: "./assets/apps/Editor/img/icon.png",
    mark: "✎",
    category: "Utilities",
    runtime: "builtin",
    component: "editor",
    window: {
      width: 900,
      height: 640,
      minWidth: 420,
      minHeight: 300
    },
    version: "1.0.0",
    permissions: [],
    grantedPermissions: [],
    source: "builtin",
    favorite: !0
  },
  {
    id: "calculator",
    name: "Calculator",
    description: "Quick calculations",
    icon: "./assets/apps/Calculator/img/icon.png",
    mark: "＋",
    category: "Utilities",
    runtime: "builtin",
    component: "calculator",
    window: {
      width: 340,
      height: 475,
      minWidth: 280,
      minHeight: 360
    },
    version: "1.1.0",
    permissions: [],
    grantedPermissions: [],
    source: "builtin",
    favorite: !1
  },
  {
    id: "console",
    name: "Console",
    description: "Desktop command panel",
    icon: "./assets/apps/Console/img/icon.png",
    mark: ">_",
    category: "Development",
    runtime: "builtin",
    component: "console",
    window: {
      width: 1040,
      height: 720,
      minWidth: 360,
      minHeight: 240
    },
    version: "1.2.0",
    permissions: [],
    grantedPermissions: [],
    source: "builtin",
    favorite: !1
  },
  {
    id: "settings",
    name: "Settings",
    description: "Appearance and desktop",
    icon: "./assets/apps/Settings/img/icon.png",
    mark: "⚙",
    category: "System",
    runtime: "builtin",
    component: "settings",
    window: {
      width: 770,
      height: 580,
      minWidth: 380,
      minHeight: 320
    },
    version: "1.3.0",
    permissions: [],
    grantedPermissions: [],
    source: "builtin",
    favorite: !0
  },
  {
    id: "games",
    name: "Games",
    description: "Play games from hummingbird-9.github.io",
    icon: "./assets/apps/Games/img/icon.svg",
    mark: "▶",
    category: "Multimedia",
    runtime: "builtin",
    component: "games",
    window: {
      width: 1120,
      height: 720,
      minWidth: 460,
      minHeight: 320
    },
    version: "1.0.0",
    permissions: [],
    grantedPermissions: [],
    source: "builtin",
    favorite: !0
  },
  {
    id: "appstudio",
    name: "App Studio",
    description: "Create, build and package apps",
    icon: "./assets/apps/Studio/img/icon.png",
    mark: "✎",
    category: "Development",
    runtime: "builtin",
    component: "studio",
    window: {
      width: 1180,
      height: 760,
      minWidth: 640,
      minHeight: 420
    },
    version: "2.0.0",
    permissions: [],
    grantedPermissions: [],
    source: "builtin",
    favorite: !0
  }
], gp = new Set(fu.map((e) => e.id)), du = [
  "browser",
  "files",
  "editor",
  "console"
], wp = [
  "browser",
  "files",
  "console",
  "games",
  "settings"
], j1 = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
];
function bp(e) {
  return e.runtime === "builtin" && e.component ? e.id === "browser" ? "HummingWeb" : e.component.charAt(0).toUpperCase() + e.component.slice(1) : e.id.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app";
}
function Ea(e, t = !1) {
  if (!e) return "";
  const r = e.icon || e.iconFallback || `./assets/apps/${bp(e)}/img/icon.png`;
  return t && e.runtime === "builtin" && /\/icon\.png$/i.test(r) ? r.replace(/\/icon\.png$/i, "/icon-humming.png") : r;
}
function _p(e) {
  if (!e) return "";
  const t = e.icon || e.iconFallback || `./assets/apps/${bp(e)}/img/icon.png`;
  return e.runtime === "builtin" && /\/icon-humming\.png$/i.test(t) ? t.replace(/\/icon-humming\.png$/i, "/icon.png") : t;
}
var H1 = "hummingos.custom-apps.v1", qf = "legacyCustomAppsMigratedV1", yp = 524288, $1 = 4194304, B1 = 64;
function Zf(e) {
  return j1.includes(e) ? e : "Utilities";
}
function Gf(e, t) {
  const r = t[e];
  if (!r || r.byteLength > yp) return "";
  const n = Qa(e);
  return /^image\//i.test(n) ? `data:${n};base64,${Ss(r)}` : "";
}
function W1(e) {
  const t = {};
  let r = 0, n = 0;
  for (const [i, o] of Object.entries(e || {})) {
    if (typeof o != "string") continue;
    const s = String(i).replace(/\\/g, "/").replace(/^\.?\//, "");
    if (!(!s || s.includes("..") || s.startsWith("/") || /\0/.test(s)) && /\.(html?|css|js|mjs|json|txt|md|svg|png|jpe?g|webp|gif|ico|wasm)$/i.test(s)) {
      if (/\.(png|jpe?g|webp|gif|ico|wasm)$/i.test(s) && /^data:/i.test(o) ? r += Math.floor(o.length * 0.75) : r += o.length, ++n > B1) throw new Error("The app has too many files (maximum 64).");
      if (r > $1) throw new Error("The app files are larger than 4 MB. Use an HMNG package for larger apps.");
      t[s] = o;
    }
  }
  return t;
}
var U1 = class {
  registry;
  storage;
  constructor(e, t) {
    this.registry = e, this.storage = t;
  }
  async inspectHmng(e) {
    const t = await Vi(e), r = t.manifest, n = this.registry.find(r.id) || null, i = new Set(n?.source === "installed" ? n.grantedPermissions || [] : []), o = n ? r.permissions.filter((s) => !i.has(s)) : [];
    return {
      manifest: r,
      declaredPermissions: r.permissions,
      icon: r.icon ? Gf(r.icon, t.files) : "",
      size: e.byteLength,
      signed: t.signed,
      signatureValid: t.signatureValid,
      publisher: t.publisher,
      warnings: t.warnings,
      existing: n,
      updateAddsPermissions: o
    };
  }
  recordFromManifest(e, t, r, n, i, o, s) {
    return {
      id: e.id,
      name: e.name,
      description: e.description || "Installed HMNG application",
      icon: t || "",
      mark: (e.name.trim().charAt(0) || "A").toUpperCase(),
      category: Zf(e.category),
      runtime: "hmng",
      entry: e.entry.html || e.entry.module || e.entry.worker || "",
      window: {
        width: e.window?.width || 900,
        height: e.window?.height || 620,
        minWidth: e.window?.minWidth,
        minHeight: e.window?.minHeight,
        resizable: e.window?.resizable !== !1
      },
      version: e.version,
      permissions: e.permissions.slice(),
      grantedPermissions: e.permissions.filter((l) => n.includes(l)),
      source: "installed",
      favorite: i?.favorite ?? !1,
      packageSize: r,
      installedAt: i?.installedAt || Date.now(),
      updatedAt: Date.now(),
      publisher: s,
      signed: o,
      manifest: e,
      status: "installed"
    };
  }
  async installHmng(e, t = {}) {
    if (!(e instanceof Uint8Array)) throw new ae("HMNG_BAD_REQUEST", "The package data is missing.");
    if (!this.storage) throw new ae("HMNG_INSTALL_FAILED", "Application storage is not available.");
    const r = await Vi(e), n = r.manifest;
    if (gp.has(n.id)) throw new ae("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const i = this.registry.find(n.id) || null;
    if (i && i.source === "builtin") throw new ae("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const o = n.permissions, s = t.permissions ? o.filter((f) => t.permissions.includes(f)) : i?.grantedPermissions ? o.filter((f) => i.grantedPermissions.includes(f)) : o, l = n.icon ? Gf(n.icon, r.files) : "", c = this.recordFromManifest(n, l, e.byteLength, s, i, r.signed && r.signatureValid === !0, r.publisher), u = {
      ...c,
      status: "installing"
    };
    i || await this.registry.saveInstalled(u);
    try {
      await this.storage.appWritePackage(n.id, e);
    } catch (f) {
      throw i || await this.registry.removeInstalled(n.id), new ae("HMNG_INSTALL_FAILED", "The application package could not be saved: " + (f instanceof Error ? f.message : String(f)));
    }
    return await this.registry.saveInstalled(c), i && await this.storage.setSystemMetadata?.("appUpdated:" + n.id, Date.now()), c;
  }
  async installHtml(e, t = {}) {
    const r = String(e.name || "").trim().slice(0, 60);
    if (!r) throw new Error("Enter an app name first.");
    const n = W1(e.files || {});
    e.html && !n["index.html"] && (n["index.html"] = e.html);
    const i = e.entry && n[e.entry] ? e.entry : n["index.html"] ? "index.html" : Object.keys(n).find((m) => /\.html?$/i.test(m));
    if (!i || !n[i]) throw new Error("An HTML application needs an index.html file.");
    const o = e.id ? this.registry.find(e.id) : null, s = new Set(this.registry.getAll().map((m) => m.id)), l = e.id && /^(custom-[a-z0-9-]+|[a-z0-9][a-z0-9-]*(?:\.[a-z0-9][a-z0-9-]*)+)$/i.test(e.id) ? e.id : "custom-" + (r.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app");
    let c = l, u = 2;
    for (; !o && s.has(c); ) c = l + "-" + u++;
    const f = typeof e.icon == "string" && /^data:image\//i.test(e.icon) && e.icon.length < yp ? e.icon : o?.icon || "", d = {
      id: c,
      name: r,
      description: String(e.description || "").trim().slice(0, 160) || "HTML application",
      icon: f,
      mark: r.charAt(0).toUpperCase() || "A",
      category: Zf(e.category),
      runtime: "html",
      entry: "app/" + i,
      window: {
        width: 860,
        height: 600,
        minWidth: 320,
        minHeight: 240,
        resizable: !0
      },
      version: o?.version || "1.0.0",
      permissions: [],
      grantedPermissions: [],
      source: t.source === "installed" ? "installed" : "custom",
      favorite: o?.favorite ?? !1,
      files: n,
      installedAt: o?.installedAt || Date.now(),
      updatedAt: Date.now(),
      status: "installed"
    };
    return await this.registry.saveInstalled(d), d;
  }
  async updatePermissions(e, t) {
    const r = this.registry.find(e);
    if (!r || r.source === "builtin") throw new Error("Only installed applications have permissions.");
    const n = r.permissions.filter((o) => t.includes(o)), i = {
      ...r,
      grantedPermissions: n,
      updatedAt: Date.now()
    };
    return await this.registry.saveInstalled(i), i;
  }
  async uninstall(e) {
    const t = this.registry.find(e);
    if (!t) throw new Error("Application was not found.");
    if (t.source === "builtin") throw new Error("Built-in applications cannot be removed.");
    await this.registry.removeInstalled(e), await this.storage?.appRemoveAll(e);
  }
  async recoverIncomplete() {
    let e = 0;
    const t = await this.registry.listIncomplete();
    for (const r of t) {
      try {
        const n = await this.storage?.appReadPackage(r.id);
        if (n) {
          const i = new Uint8Array(await n.arrayBuffer()), o = await Vi(i), s = (r.grantedPermissions || []).filter((c) => o.manifest.permissions.includes(c)), l = this.recordFromManifest(o.manifest, r.icon || "", i.byteLength, s, r, o.signed && o.signatureValid === !0, o.publisher);
          await this.registry.saveInstalled(l), e += 1;
          continue;
        }
      } catch {
      }
      await this.registry.removeInstalled(r.id), await this.storage?.appRemoveAll(r.id);
    }
    return e;
  }
  async migrateLegacyCustomApps() {
    if (!this.storage?.storePut || await this.storage.getSystemMetadata?.(qf, !1) === !0) return 0;
    let e = 0;
    try {
      const t = localStorage.getItem(H1), r = t ? JSON.parse(t) : [];
      if (Array.isArray(r)) for (const n of r) {
        if (!n || typeof n.id != "string" || !/^custom-[a-z0-9-]+$/i.test(n.id) || typeof n.name != "string" || this.registry.find(n.id)) continue;
        const i = {};
        for (const [o, s] of Object.entries(n.files || {})) typeof s == "string" && (i[String(o).replace(/\\/g, "/").replace(/^\.?\//, "")] = s);
        if (i["index.html"]?.trim())
          try {
            await this.installHtml({
              id: n.id,
              name: n.name,
              description: n.desc,
              category: n.category,
              icon: n.icon,
              files: i
            }, { source: "custom" }), e += 1;
          } catch (o) {
            console.warn("[HummingOS] Could not migrate custom app", n.id, o);
          }
      }
    } catch (t) {
      console.warn("[HummingOS] Legacy custom app migration failed", t);
    }
    return await this.storage.setSystemMetadata?.(qf, !0), e;
  }
}, Gs = "apps";
function Vf(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.id == "string" && typeof t.name == "string" && (t.runtime === "html" || t.runtime === "hmng");
}
var q1 = class {
  storage;
  installed = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.installed = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(Gs);
      this.installed = e.filter(Vf).filter((t) => t.status !== "installing").sort((t, r) => t.name.localeCompare(r.name));
    } catch (e) {
      console.warn("[HummingOS] Installed application registry could not be read", e);
    }
    return this.installed;
  }
  getInstalled() {
    return this.installed.slice();
  }
  getAll() {
    return [...fu, ...this.installed.filter((e) => !gp.has(e.id))];
  }
  find(e) {
    return this.getAll().find((t) => t.id === e);
  }
  async saveInstalled(e) {
    if (!this.storage?.storePut) throw new Error("Application storage is not available.");
    await this.storage.storePut(Gs, e);
    const t = this.installed.findIndex((r) => r.id === e.id);
    t >= 0 ? this.installed[t] = e : this.installed.push(e), this.installed.sort((r, n) => r.name.localeCompare(n.name));
  }
  async removeInstalled(e) {
    this.storage?.storeDelete && await this.storage.storeDelete(Gs, e), this.installed = this.installed.filter((t) => t.id !== e);
  }
  async listIncomplete() {
    if (!this.storage?.storeGetAll) return [];
    try {
      return (await this.storage.storeGetAll(Gs)).filter(Vf).filter((e) => e.status === "installing");
    } catch {
      return [];
    }
  }
};
function Z1(e) {
  const t = e.storage, r = e.app.id + ":";
  return {
    app: e.app,
    permissions: e.permissions.slice(),
    storage: {
      async get(n) {
        if (!t) return null;
        const i = await t.storeGet("appData", r + String(n));
        return i ? i.value : null;
      },
      async set(n, i) {
        t && await t.storePut("appData", {
          key: r + String(n),
          value: i === void 0 ? null : i,
          updated: Date.now()
        });
      },
      async delete(n) {
        t && await t.storeDelete("appData", r + String(n));
      },
      async keys() {
        return t ? (await t.storeGetAll("appData")).filter((n) => typeof n.key == "string" && n.key.startsWith(r)).map((n) => String(n.key).slice(r.length)).sort() : [];
      },
      async clear() {
        if (!t) return;
        const n = await t.storeGetAll("appData");
        for (const i of n) typeof i.key == "string" && i.key.startsWith(r) && await t.storeDelete("appData", i.key);
      }
    },
    files: {
      async read(n) {
        if (!t) return null;
        const i = await t.appReadFile(e.app.id, n);
        return i ? new Uint8Array(await i.arrayBuffer()) : null;
      },
      async write(n, i) {
        if (!t) return;
        const o = typeof i == "string" ? new Blob([i], { type: "text/plain" }) : new Blob([i]);
        await t.appWriteFile(e.app.id, n, o);
      },
      async list(n = "") {
        if (!t) return [];
        const i = await t.appListFiles(e.app.id), o = String(n || "").replace(/^\/+/, "");
        return o ? i.filter((s) => s.startsWith(o)) : i;
      },
      async remove(n) {
        t && await t.appRemoveFile(e.app.id, n);
      }
    },
    notify: (n, i) => e.notify(n, i),
    download: (n, i) => e.download(n, i),
    clipboard: {
      async readText() {
        if (!navigator.clipboard?.readText) throw new Error("Clipboard read access is not available in this browser.");
        return navigator.clipboard.readText();
      },
      async writeText(n) {
        if (!navigator.clipboard?.writeText) throw new Error("Clipboard write access is not available in this browser.");
        await navigator.clipboard.writeText(String(n));
      }
    },
    window: e.window,
    openApp: (n) => e.openApp(n),
    theme: () => e.theme(),
    onThemeChange: (n) => e.onThemeChange(n),
    account: () => e.account(),
    messages: e.messages
  };
}
var G1 = `                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                             ':>~"
                                                                                     .''\`'.           .\`,>(CM$$L_.
                                                                                  ']/|\\/\\tff}}[_>+[jva$$q<^....
                                                                                ,tY0mC@o$qMBkqq&$$$$jI..
                                                                               +Opo#Xw$$$$&Xff0p%t\`
                  '^,,"\`.                                                     \`chh0Ja@$aQcxxYm%a;
            lcko*#MMWWMM#*hpmQu\\]>;"'                                         ;kaOLZbamJur\\rwa$i
           .C$$$$$$$@B%%8888%%%BB@$$$$8wv)<,\`. .                              -hLuCLmLXYYOq0M%r
             IL*8$$$$$$@8M#**M&%$$$$$$$$$$$$$$$$pJUj<"'..                    '|rUC0X0UmmZQm$wo'
                \`\\qdqmOLUYXXYUC0wb*&%B@@$$$$$$$$$$$$o$$$#kX_".             :-l\\vxzLvYYXbqd@$q<
                  '!xhM&&M*akbqZ0LCCQOZwdha**M@$$$$$$$a%8&*$$@%dY/+:..   ;j|]~<_\\zj{1fxYJ*$k>.
                     .<LZOLUXcunnuvcXUJCL0OmwmOOdW$$$$$$$$MaMW$$BdhqZu\\?}\\ju\\+iil++<_<<??[|i
                        \`-uqbdqZLUvrt\\((|txcULLYcvcXq#8%%B$$8*#$$&$$@*bCnuXvx|-~-t_+[1)11|/\`
                           luCQLQ0OmwmOQYx({1|xYXc/)rnuLb#a&&$*&@$$$$$*wUxntuxru|1{[~+unrY<
                               ;xXzvvuuvYQZ0v(})vJu{fXn(uLB$bdoh*@$$$$kpmOmXczrr[/xrtYnxUz
                                  \`-tzzcvxrvQpJ\\\\nZY|xQYrLjJ0ad0*%@&#&ww0nUUJYcOCzUjYOzQZ]
                                     ."~/vYUzzJp0uxUdCz0JnOrYpYko$kq#LpJ0u0wCCmqQJZJbqUw0;
                                           ^l>|JLZwQLbOzLZcZpXqo$aMhZLQbpJmdwwCLXCYCcCt[<.
                                                  i1rX0mCJabQak%$%%MOmdbphdqkbbZdwOQwLdx;
                                                       <rqZqWh8@$$%@$hWWpkW%*hbwkdUpphq1.
                                                          'v8WM@$$$@#paWWM&aooh&oh**a$X
                                                         lwha@$@&B$$$WoB$MM$kd$$&M$$%c'
                                                       ^rCmmh#W%%B$$$$%$&bW#b$$$8@$a+
                                                    '-(uXwkkp#$$8@$$$$$$$oB$%$$$$%).
                                                "]jvJYYLXwbhk*a$$$$$$$$$$$$$$$$*(\`
                                          "i?(rJZpJwQUUa$Mh*W$$WbWM@$$$$$$@$$b+
                                   ^i_)Z$$$$&W&%$$$$$$W*$@#$@$%8QunzCLb$$$$$$i
                               .+jb$$$$$$$$$$$$$$$$$$$$$$$@8$oM$$&QUYOM$$$$$C.
                               ;\\"..IUX#$$$*X-l\\zYzCM$$$$$$$$$$$B0l....fj$$$\`
                                   .^'                   .">!l".      ,vf!.
                                                                      ..`, Kf = "hummingos.terminal.fs.v1", ur = "/home/hummingbird", na = ur + "/Workspace", In = [
  "/",
  "/home",
  ur,
  na,
  ur + "/Downloads",
  ur + "/Documents",
  ur + "/Desktop",
  ur + "/Pictures",
  ur + "/Music",
  ur + "/Videos",
  "/tmp",
  "/etc",
  "/usr",
  "/usr/bin",
  "/var",
  "/apps"
], Jf = [
  "help",
  "man",
  "pwd",
  "cd",
  "ls",
  "tree",
  "cat",
  "head",
  "tail",
  "wc",
  "grep",
  "find",
  "mkdir",
  "touch",
  "rm",
  "rmdir",
  "cp",
  "mv",
  "echo",
  "printf",
  "clear",
  "reset",
  "date",
  "cal",
  "whoami",
  "hostname",
  "uname",
  "env",
  "export",
  "history",
  "which",
  "whereis",
  "file",
  "stat",
  "du",
  "df",
  "free",
  "uptime",
  "hummingfetch",
  "neofetch",
  "apps",
  "files",
  "open",
  "version",
  "ping",
  "sudo",
  "pacman",
  "git",
  "nano",
  "exit"
], Yf = 0;
function V1() {
  return Yf += 1, Yf;
}
function K1() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function Xf(e, t) {
  return {
    id: V1(),
    kind: e,
    text: t
  };
}
function J1(e) {
  return "[" + String(e?.time || "") + "] " + String(e?.level || "INFO").toUpperCase() + " " + String(e?.message || "") + (e?.detail ? "  " + String(e.detail) : "");
}
var Y1 = class {
  api;
  home = ur;
  workspace = na;
  baseDirs = In;
  commandNames = Jf;
  startedAt = Date.now();
  vfs;
  environment;
  cwdPath = ur;
  previousCwd = ur;
  historyIndex = 0;
  storageIndex = /* @__PURE__ */ new Map();
  storageSizes = /* @__PURE__ */ new Map();
  storageSynced = !1;
  storageReady = null;
  constructor(e) {
    this.api = e;
    const t = e.read("hummingos.terminal.fs.v1", {
      directories: [],
      files: {},
      history: []
    }) || {};
    this.vfs = {
      directories: Array.isArray(t.directories) ? [...t.directories] : [],
      files: t.files && typeof t.files == "object" ? { ...t.files } : {},
      history: Array.isArray(t.history) ? [...t.history] : []
    }, this.historyIndex = this.vfs.history.length, this.environment = {
      HOME: ur,
      USER: "hummingbird",
      SHELL: "/bin/hummingbird-shell",
      PATH: "/usr/local/bin:/usr/bin:/bin",
      HOSTNAME: "hummingos"
    };
  }
  get cwd() {
    return this.cwdPath;
  }
  get history() {
    return this.vfs.history;
  }
  get files() {
    return this.api.getFiles();
  }
  promptPath() {
    const e = this.cwdPath;
    return e === "/home/hummingbird" ? "~" : e.startsWith("/home/hummingbird/") ? "~" + e.slice(17) : e;
  }
  parentPath(e) {
    return e === "/" ? null : e.slice(0, e.lastIndexOf("/")) || "/";
  }
  baseName(e) {
    return e === "/" ? "/" : e.slice(e.lastIndexOf("/") + 1);
  }
  useSharedStorage() {
    const e = this.api.storage;
    return e ? typeof e.vfsList == "function" && typeof e.vfsReadText == "function" && (typeof e.vfsWriteText == "function" || typeof e.vfsWriteBlob == "function") && typeof e.vfsDelete == "function" && typeof e.vfsMakeDir == "function" : !1;
  }
  normalizePath(e) {
    const t = [];
    for (const r of String(e || "").replace(/\\/g, "/").split("/"))
      !r || r === "." || (r === ".." ? t.pop() : t.push(r));
    return "/" + t.join("/");
  }
  async refreshSharedIndex() {
    const e = this.api.storage;
    if (!e || !this.useSharedStorage() || !e.vfsList) {
      this.storageIndex = /* @__PURE__ */ new Map(), this.storageSizes = /* @__PURE__ */ new Map(), this.storageSynced = !0;
      return;
    }
    const t = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), n = async (i, o) => {
      if (o > 8) return;
      let s = [];
      try {
        s = await e.vfsList(i === "/" ? "" : i.slice(1));
      } catch {
        return;
      }
      for (const l of s || []) {
        if (!l || !l.name) continue;
        const c = String(l.name);
        if (c === ".keep" || c === ".DS_Store" || c === "Thumbs.db") continue;
        const u = this.normalizePath(l.path || (i === "/" ? c : i + "/" + c));
        if (!u || u === "/system" || u.startsWith("/system/")) continue;
        const f = l.kind === "dir" ? "dir" : "file";
        t.set(u, f), f === "file" && r.set(u, Number(l.size) || 0), f === "dir" && await n(u, o + 1);
      }
    };
    await n("/", 0), this.storageIndex = t, this.storageSizes = r, this.storageSynced = !0;
  }
  async syncShared(e = !1) {
    this.useSharedStorage() && ((!this.storageReady || e) && (this.storageReady = this.refreshSharedIndex().catch((t) => {
      throw this.storageReady = null, t;
    })), await this.storageReady);
  }
  isDirectory(e) {
    return In.includes(e) ? !0 : this.useSharedStorage() ? this.storageIndex.get(e) === "dir" || this.storageSynced === !1 && this.vfs.directories.includes(e) : this.vfs.directories.includes(e);
  }
  saveVfs() {
    if (this.vfs.history = this.vfs.history.slice(-300), this.useSharedStorage()) {
      const e = this.api.read("hummingos.terminal.fs.v1", {
        directories: [],
        files: {}
      }) || {}, t = Array.isArray(e.directories) ? e.directories : [], r = e.files && typeof e.files == "object" ? e.files : {};
      this.api.write(Kf, {
        directories: t,
        files: r,
        history: this.vfs.history
      });
      return;
    }
    this.api.write(Kf, {
      directories: this.vfs.directories,
      files: this.vfs.files,
      history: this.vfs.history
    });
  }
  resolvePath(e) {
    let t = String(e ?? "").trim() || this.cwdPath;
    t === "~" ? t = ur : t.startsWith("~/") && (t = ur + t.slice(1)), t = t.split("$HOME").join(ur).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
    const r = t.startsWith("/") ? [] : this.cwdPath.split("/").filter(Boolean);
    for (const n of t.split("/"))
      !n || n === "." || (n === ".." ? r.pop() : r.push(n));
    return "/" + r.join("/");
  }
  workspaceMetadata(e) {
    return this.parentPath(e) !== "/home/hummingbird/Workspace" ? null : this.api.getFiles().find((t) => t.name === this.baseName(e)) || null;
  }
  exists(e) {
    if (this.isDirectory(e)) return !0;
    if (this.useSharedStorage()) {
      if (this.storageIndex.get(e) === "file" || !this.storageSynced && Object.prototype.hasOwnProperty.call(this.vfs.files, e)) return !0;
    } else if (Object.prototype.hasOwnProperty.call(this.vfs.files, e)) return !0;
    return !!this.workspaceMetadata(e);
  }
  directoryEntries(e) {
    if (!this.isDirectory(e)) throw new Error("ls: cannot access '" + e + "': No such file or directory");
    const t = /* @__PURE__ */ new Map(), r = this.useSharedStorage();
    if (r) {
      for (const n of In) this.parentPath(n) === e && t.set(this.baseName(n) + "/", "directory");
      for (const [n, i] of this.storageIndex)
        this.parentPath(n) === e && t.set(this.baseName(n) + (i === "dir" ? "/" : ""), i === "dir" ? "directory" : "file");
    } else
      for (const n of [...In, ...this.vfs.directories]) this.parentPath(n) === e && t.set(this.baseName(n) + "/", "directory");
    if (!r)
      for (const n of Object.keys(this.vfs.files)) this.parentPath(n) === e && t.set(this.baseName(n), "file");
    if (e === "/home/hummingbird/Workspace") for (const n of this.api.getFiles()) t.set(n.name, "file");
    return [...t].sort((n, i) => n[1] === i[1] ? n[0].localeCompare(i[0]) : n[1] === "directory" ? -1 : 1).map((n) => n[0]);
  }
  tokenize(e) {
    return (e.match(/"[^"]*"|'[^']*'|>>|>|[^\s]+/g) || []).map((t) => {
      let r = t;
      return (r.startsWith('"') && r.endsWith('"') || r.startsWith("'") && r.endsWith("'")) && (r = r.slice(1, -1)), r.split("$HOME").join(ur).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
    });
  }
  historyUp() {
    return this.vfs.history.length ? (this.historyIndex = Math.max(0, this.historyIndex - 1), this.vfs.history[this.historyIndex] || "") : null;
  }
  historyDown() {
    return this.vfs.history.length ? (this.historyIndex = Math.min(this.vfs.history.length, this.historyIndex + 1), this.vfs.history[this.historyIndex] || "") : null;
  }
  complete(e, t) {
    this.useSharedStorage() && !this.storageSynced && this.syncShared(!0).catch(() => {
    });
    const r = e.slice(0, t).split(/\s+/).pop() || "";
    let n = [];
    try {
      n = this.directoryEntries(this.cwdPath).filter((i) => i.toLowerCase().startsWith(r.toLowerCase()));
    } catch {
      n = [];
    }
    if (n.length === 1) {
      const i = t - r.length;
      return {
        value: e.slice(0, i) + n[0] + e.slice(t),
        cursor: i + n[0].length
      };
    }
    return n.length > 1 ? {
      value: e,
      cursor: t,
      printed: n.join("  ")
    } : {
      value: e,
      cursor: t
    };
  }
  async readVirtualFile(e) {
    const t = this.workspaceMetadata(e);
    if (t) {
      if (typeof t.content == "string") return t.content;
      const r = this.api.storage;
      if (r) {
        const n = await r.readFile(t.id);
        return typeof n == "string" ? n : await n.text();
      }
      return "";
    }
    if (this.useSharedStorage()) {
      const r = this.api.storage;
      try {
        const n = await r.vfsReadText(e);
        return this.storageIndex.set(e, "file"), n;
      } catch {
        const n = this.api.read("hummingos.terminal.fs.v1", { files: {} }) || {};
        if (n.files && typeof n.files[e] == "string") return n.files[e];
        throw new Error("cat: " + e + ": No such file or directory");
      }
    }
    if (Object.prototype.hasOwnProperty.call(this.vfs.files, e)) return String(this.vfs.files[e]);
    throw new Error("cat: " + e + ": No such file or directory");
  }
  async writeVirtualFile(e, t, r = !1) {
    if (this.isDirectory(e)) throw new Error(e + ": Is a directory");
    const n = (r && this.exists(e) ? await this.readVirtualFile(e) : "") + String(t);
    if (this.parentPath(e) === "/home/hummingbird/Workspace") {
      const i = this.api.getFiles(), o = i.find((l) => l.name === this.baseName(e)) || null, s = this.api.storage;
      if (o && s) {
        const l = await s.writeFile({
          id: o.id,
          name: o.name,
          content: n,
          mime: o.mime || "text/plain",
          updated: Date.now()
        });
        Object.assign(o, l, { content: n });
      } else if (o)
        o.content = n, o.updated = Date.now(), this.api.write("hummingos.desktop.files.v1", i);
      else {
        const l = s ? await s.createFile(this.baseName(e), n) : {
          id: K1(),
          name: this.baseName(e),
          content: n,
          mime: "text/plain",
          updated: Date.now()
        };
        l.content = n, i.unshift(l);
      }
      this.api.setFiles(i);
    } else if (this.useSharedStorage()) {
      const i = this.api.storage;
      typeof i.vfsWriteText == "function" ? await i.vfsWriteText(e, n) : typeof i.vfsWriteBlob == "function" && await i.vfsWriteBlob(e, new Blob([n], { type: "text/plain" })), this.storageIndex.set(e, "file"), this.storageSizes.set(e, new Blob([n]).size);
      let o = this.parentPath(e);
      for (; o && o !== "/" && !this.isDirectory(o); )
        this.storageIndex.set(o, "dir"), o = this.parentPath(o);
    } else
      this.vfs.files[e] = n, this.saveVfs();
  }
  async removeVirtualFile(e) {
    const t = this.workspaceMetadata(e);
    if (t) {
      const r = this.api.getFiles(), n = r.findIndex((i) => i.id === t.id);
      n >= 0 && r.splice(n, 1), this.api.setFiles(r), this.api.storage ? await this.api.storage.deleteFile(t.id) : this.api.write("hummingos.desktop.files.v1", r);
    } else this.useSharedStorage() ? (typeof this.api.storage.vfsDelete == "function" && await this.api.storage.vfsDelete(e), this.storageIndex.delete(e), this.storageSizes.delete(e)) : delete this.vfs.files[e];
    this.saveVfs();
  }
  async removeDirectoryTree(e) {
    let t = [];
    try {
      t = this.directoryEntries(e);
    } catch {
      t = [];
    }
    for (const r of t) {
      const n = r.replace(/\/$/, ""), i = e === "/" ? "/" + n : e + "/" + n;
      this.isDirectory(i) ? await this.removeDirectoryTree(i) : await this.removeVirtualFile(i);
    }
    if (!In.includes(e) && e !== "/") {
      if (this.useSharedStorage() && typeof this.api.storage.vfsDelete == "function") try {
        await this.api.storage.vfsDelete(e);
      } catch {
      }
      this.storageIndex.delete(e), this.storageSizes.delete(e), this.vfs.directories = this.vfs.directories.filter((r) => r !== e && !r.startsWith(e + "/"));
    }
  }
  async makeDirectory(e, t) {
    let r = "";
    const n = e.split("/").filter(Boolean);
    for (let i = 0; i < n.length; i++) {
      if (r += "/" + n[i], this.isDirectory(r)) continue;
      if (this.exists(r)) throw new Error("mkdir: cannot create directory '" + r + "': File exists");
      if (!t && i !== n.length - 1) throw new Error("mkdir: cannot create directory '" + e + "': No such file or directory");
      const o = this.parentPath(r);
      if (!o || !this.isDirectory(o)) throw new Error("mkdir: cannot create directory '" + e + "': No such file or directory");
      this.useSharedStorage() ? (typeof this.api.storage.vfsMakeDir == "function" && await this.api.storage.vfsMakeDir(r), this.storageIndex.set(r, "dir")) : this.vfs.directories.push(r);
    }
    this.saveVfs();
  }
  async executeCommand(e) {
    const t = [...e];
    if (!t.length) return "";
    const r = t.shift(), n = t.filter((s) => s.startsWith("-")).join(""), i = t.filter((s) => !s.startsWith("-")), o = i[0];
    if (r === "help" || r === "man") return `Navigation: cd [dir], pwd, ls [-la] [path], tree [path]
Files: cat, head, tail, wc, grep, find, touch, mkdir [-p], rm [-r], rmdir, cp, mv
Editor: nano [options] [file...] (GNU nano 9.4, WebAssembly)
Shell: echo, printf, history, clear, redirection (>, >>)
System: date, cal, whoami, hostname, uname, env, export, uptime, df, free, hummingfetch
Apps: apps, open [app], files, version, exit
Workspace files are stored in ~/Workspace. This browser terminal does not execute host binaries.`;
    if (r === "pwd") return this.cwdPath;
    if (r === "cd") {
      const s = t[0], l = s === "-" ? this.previousCwd : this.resolvePath(s || "/home/hummingbird");
      return this.isDirectory(l) ? (this.previousCwd = this.cwdPath, this.cwdPath = l, "") : "cd: " + (s || "/home/hummingbird") + ": No such file or directory";
    }
    if (r === "ls") {
      const s = i.length ? i.map((l) => this.resolvePath(l)) : [this.cwdPath];
      return s.map((l) => {
        const c = this.directoryEntries(l);
        return n.includes("a") && c.unshift("../", "./"), s.length > 1 ? l + `:
` + c.join("  ") : c.join("  ");
      }).join(`
`);
    }
    if (r === "tree") {
      const s = this.resolvePath(o || this.cwdPath), l = [s], c = (u, f, d) => {
        if (d > 5) return;
        const m = this.directoryEntries(u);
        m.forEach((h, p) => {
          const w = p === m.length - 1, g = h.endsWith("/");
          l.push(f + (w ? "└── " : "├── ") + h), g && c(this.resolvePath(u === "/" ? "/" + h.slice(0, -1) : u + "/" + h.slice(0, -1)), f + (w ? "    " : "│   "), d + 1);
        });
      };
      return c(s, "", 0), l.join(`
`);
    }
    if (r === "cat" || r === "less") {
      if (!i.length) return r + ": missing file operand";
      const s = [];
      for (const l of i) s.push(await this.readVirtualFile(this.resolvePath(l)));
      return s.join(`
`);
    }
    if (r === "head" || r === "tail" || r === "wc") {
      if (!o) return r + ": missing file operand";
      const s = await this.readVirtualFile(this.resolvePath(o)), l = s.split(`
`);
      return r === "head" ? l.slice(0, 10).join(`
`) : r === "tail" ? l.slice(-10).join(`
`) : l.length + " lines  " + s.split(/\s+/).filter(Boolean).length + " words  " + s.length + " bytes  " + o;
    }
    if (r === "grep")
      return i.length < 2 ? "grep: usage: grep [pattern] [file]" : (await this.readVirtualFile(this.resolvePath(i[1]))).split(`
`).filter((s) => s.includes(i[0])).join(`
`);
    if (r === "find") {
      const s = this.resolvePath(i[0] || this.cwdPath), l = t.indexOf("-name"), c = l >= 0 && t[l + 1] || "*", u = [], f = (d) => {
        for (const m of this.directoryEntries(d)) {
          const h = m.endsWith("/"), p = m.replace(/\/$/, ""), w = this.resolvePath(d === "/" ? "/" + p : d + "/" + p);
          (c === "*" || p.includes(c.replace(/\*/g, ""))) && u.push(w), h && f(w);
        }
      };
      return f(s), u.join(`
`);
    }
    if (r === "mkdir") {
      if (!i.length) return "mkdir: missing operand";
      for (const s of i) await this.makeDirectory(this.resolvePath(s), n.includes("p"));
      return "";
    }
    if (r === "touch") {
      if (!i.length) return "touch: missing file operand";
      for (const s of i) {
        const l = this.resolvePath(s);
        this.exists(l) || await this.writeVirtualFile(l, "", !1);
      }
      return "";
    }
    if (r === "rm" || r === "rmdir") {
      if (!i.length) return r + ": missing operand";
      for (const s of i) {
        const l = this.resolvePath(s);
        if (l === "/" || l === "/home" || l === "/home/hummingbird") throw new Error("refusing to remove protected directory " + l);
        if (this.isDirectory(l)) {
          const c = this.directoryEntries(l);
          if (c.length && !n.includes("r")) throw new Error("rm: cannot remove '" + s + "': Is a directory (use -r)");
          if (r === "rmdir" && c.length) throw new Error("rmdir: failed to remove '" + s + "': Directory not empty");
          if (this.useSharedStorage()) await this.removeDirectoryTree(l);
          else {
            for (const u of c) {
              const f = this.resolvePath(l === "/" ? "/" + u.replace(/\/$/, "") : l + "/" + u.replace(/\/$/, ""));
              if (this.isDirectory(f)) {
                if (this.directoryEntries(f).length) throw new Error("rm: nested directory removal is not supported by this virtual shell");
                this.vfs.directories = this.vfs.directories.filter((d) => d !== f);
              } else await this.removeVirtualFile(f);
            }
            this.vfs.directories = this.vfs.directories.filter((u) => u !== l);
          }
        } else if (this.exists(l)) await this.removeVirtualFile(l);
        else if (!n.includes("f")) throw new Error("rm: cannot remove '" + s + "': No such file or directory");
      }
      return this.saveVfs(), "";
    }
    if (r === "cp" || r === "mv") {
      if (i.length < 2) return r + ": missing file operand";
      const s = this.resolvePath(i[0]), l = this.resolvePath(i[1]), c = this.isDirectory(l) ? this.resolvePath(l + "/" + this.baseName(s)) : l;
      return await this.writeVirtualFile(c, await this.readVirtualFile(s), !1), r === "mv" && await this.removeVirtualFile(s), "";
    }
    if (r === "echo") return t.join(" ");
    if (r === "printf") return t.join(" ").split("\\n").join(`
`).split("\\t").join("	");
    if (r === "clear" || r === "reset") return "__CLEAR__";
    if (r === "date") return (/* @__PURE__ */ new Date()).toString();
    if (r === "cal") {
      const s = /* @__PURE__ */ new Date(), l = s.getFullYear(), c = s.getMonth(), u = new Date(l, c, 1).getDay(), f = new Date(l, c + 1, 0).getDate();
      let d = `Su Mo Tu We Th Fr Sa
` + "   ".repeat(u);
      for (let m = 1; m <= f; m++)
        d += String(m).padStart(2, " ") + " ", (u + m) % 7 === 0 && (d += `
`);
      return s.toLocaleString(void 0, {
        month: "long",
        year: "numeric"
      }) + `
` + d;
    }
    if (r === "whoami") return "hummingbird";
    if (r === "hostname") return "hummingos";
    if (r === "uname") return t.includes("-a") ? "HummingOS hummingos browser-runtime x86_64 JavaScript-userspace" : "HummingOS";
    if (r === "env") return Object.entries({
      ...this.environment,
      PWD: this.cwdPath
    }).map(([s, l]) => s + "=" + l).join(`
`);
    if (r === "export") {
      for (const s of t) {
        const l = s.indexOf("=");
        l > 0 && (this.environment[s.slice(0, l)] = s.slice(l + 1));
      }
      return "";
    }
    if (r === "history") return this.vfs.history.map((s, l) => String(l + 1).padStart(4, " ") + "  " + s).join(`
`);
    if (r === "which" || r === "whereis") return i.map((s) => Jf.includes(s) ? "/usr/bin/" + s : s + ": not found").join(`
`);
    if (r === "apps") return this.api.apps.map((s) => s.id + "  " + s.name).join(`
`);
    if (r === "files") return this.api.getFiles().map((s) => s.name).join(`
`) || "No workspace files.";
    if (r === "open")
      return o ? this.api.apps.some((s) => s.id === o) ? (this.api.openApp(o), "Opening " + o) : "open: application not found: " + o : "open: missing application name";
    if (r === "version") return "HummingOS JavaScript desktop";
    if (r === "uptime") {
      const s = Math.floor((Date.now() - this.startedAt) / 1e3);
      return "up " + Math.floor(s / 3600) + " hours, " + Math.floor(s % 3600 / 60) + " minutes";
    }
    if (r === "hummingfetch" || r === "neofetch") {
      const s = typeof navigator < "u" ? navigator : {}, l = String(s.userAgent || ""), c = /Edg\//.test(l) ? "Microsoft Edge" : /Firefox\//.test(l) ? "Firefox" : /Chrome\//.test(l) ? "Chromium" : /Safari\//.test(l) ? "Safari" : "Unknown browser", u = typeof screen < "u", f = ((u ? screen.width : void 0) || "unknown") + " × " + ((u ? screen.height : void 0) || "unknown") + " CSS px", d = s.hardwareConcurrency ? s.hardwareConcurrency + " logical threads" : "not exposed", m = s.deviceMemory ? s.deviceMemory + " GiB reported" : "not exposed", h = Math.max(0, Math.floor((Date.now() - this.startedAt) / 1e3)), p = h < 60 ? h + " seconds" : Math.floor(h / 60) + "m " + h % 60 + "s", w = [
        "hummingbird@hummingos",
        "----------------------",
        "OS: HummingOS JavaScript Desktop",
        "Release: Browser-hosted desktop",
        "Host: " + (s.userAgentData?.platform || s.platform || "Browser device"),
        "Kernel: Browser JavaScript runtime",
        "Shell: HummingOS virtual shell",
        "Terminal: HummingOS Console",
        "Display: " + f,
        "Browser: " + c,
        "CPU: " + d,
        "Memory: " + m,
        "Desktop: HummingOS window manager",
        "Theme: " + this.api.getTheme(),
        "Storage: OPFS + IndexedDB",
        "Filesystem: Virtual shell + Workspace",
        "Workspace: " + na,
        "Applications: " + this.api.apps.length + " available",
        "Session: " + p,
        "Mode: JavaScript userspace"
      ], g = G1.split(`
`);
      for (; g.length && !g[0].trim(); ) g.shift();
      for (let T = 0; T < g.length; T++) g[T] = g[T].replace(/\s+$/, "");
      const S = Math.max(...g.map((T) => T.length)) + 4;
      return Array.from({ length: Math.max(g.length, w.length) }, (T, k) => (g[k] || "").padEnd(S) + (w[k] || "")).join(`
`);
    }
    if (r === "df" || r === "du" || r === "free") {
      let s = null;
      try {
        s = await (typeof navigator < "u" ? navigator : null)?.storage?.estimate?.() || null;
      } catch {
        s = null;
      }
      if (!s) return "Browser storage estimate is unavailable.";
      const l = (c) => (Number(c || 0) / 1048576).toFixed(1) + " MiB";
      return "Origin storage used: " + l(s.usage) + " / " + l(s.quota);
    }
    if (r === "file") return i.map((s) => {
      const l = this.resolvePath(s);
      return this.exists(l) ? (this.isDirectory(l) ? "directory: " : "regular file: ") + l : "cannot open '" + s + "': No such file";
    }).join(`
`);
    if (r === "stat") {
      const s = [];
      for (const l of i) {
        const c = this.resolvePath(l), u = this.workspaceMetadata(c);
        if (!this.exists(c)) {
          s.push("stat: cannot stat '" + l + "': No such file or directory");
          continue;
        }
        let f = u?.size ?? (this.vfs.files[c] || "").length;
        if (!this.isDirectory(c) && this.useSharedStorage()) {
          const d = this.storageSizes.get(c);
          if (d != null) f = d;
          else try {
            f = new Blob([await this.readVirtualFile(c)]).size;
          } catch {
          }
        }
        s.push("  File: " + c + `
  Type: ` + (this.isDirectory(c) ? "directory" : "regular file") + `
  Size: ` + f + " bytes");
      }
      return s.join(`

`);
    }
    return r === "ping" ? "ping: raw ICMP sockets are unavailable in browser JavaScript mode" : r === "sudo" ? "sudo: elevated host access is not available in the HummingOS JavaScript runtime" : r === "pacman" ? "pacman: package management is not connected in the JavaScript desktop" : r === "git" ? "git: Git is not installed in this JavaScript shell" : r === "exit" ? (this.api.minimizeSelf(), "Leaving terminal.") : r + ": command not found. Type 'help' for available commands.";
  }
  nanoResolveArgs(e) {
    const t = [];
    let r = !1;
    for (const n of e) {
      if (!r && n === "--") {
        r = !0, t.push(n);
        continue;
      }
      if (!r && (n.startsWith("-") || n.startsWith("+"))) {
        t.push(n);
        continue;
      }
      t.push(this.resolvePath(n));
    }
    return t;
  }
  async nanoMirror() {
    const e = this.useSharedStorage(), t = new Set(In);
    if (e) {
      try {
        await this.syncShared(!0);
      } catch {
      }
      for (const [n, i] of this.storageIndex) i === "dir" && t.add(n);
    } else for (const n of this.vfs.directories) t.add(n);
    const r = {};
    if (e) {
      const n = /\.(txt|md|json|html?|css|js|mjs|cjs|ts|tsx|jsx|csv|tsv|xml|svg|log|ya?ml|toml|ini|conf|cfg|env|sh|bash|zsh|py|c|h|cc|cpp|hpp|rs|go|java|sql|desktop|service|rules|nanorc)$|\/(\.env|\.bashrc|\.zshrc|\.profile|hosts|fstab|passwd|profile|readme|license)$/i;
      for (const [i, o] of this.storageIndex) {
        if (o !== "file" || i === "/etc" || i.startsWith("/etc/") || !n.test(i)) continue;
        const s = this.storageSizes.get(i);
        if (!(s != null && s > 2097152))
          try {
            r[i] = await this.api.storage.vfsReadText(i);
          } catch {
          }
      }
    } else for (const [n, i] of Object.entries(this.vfs.files)) r[n] = String(i);
    for (const n of this.api.getFiles()) {
      if (!(typeof n.content == "string" || /^text\//i.test(n.mime || "") || /\.(txt|md|json|html?|css|js|mjs|ts|csv|xml|svg|log|yaml|yml|toml|ini|conf|sh|py|c|h|cpp|rs|go|nanorc)$/i.test(n.name || ""))) continue;
      const i = na + "/" + n.name;
      if (!Object.prototype.hasOwnProperty.call(r, i))
        try {
          r[i] = typeof n.content == "string" ? n.content : await this.readVirtualFile(i);
        } catch {
        }
    }
    return {
      directories: [...t],
      files: r
    };
  }
  nanoSyncRoots() {
    const e = /* @__PURE__ */ new Set([ur, "/tmp"]);
    if (this.useSharedStorage()) {
      for (const [t, r] of this.storageIndex) {
        if (r !== "file") continue;
        const n = this.parentPath(t);
        n && n.startsWith("/") && ![
          "/apps",
          "/system",
          "/etc",
          "/usr",
          "/usr/bin"
        ].some((i) => n === i || n.startsWith(i + "/")) && e.add(n);
      }
      return [...e];
    }
    for (const t of Object.keys(this.vfs.files)) {
      const r = this.parentPath(t);
      r && r.startsWith("/") && ![
        "/etc",
        "/usr",
        "/usr/bin"
      ].includes(r) && e.add(r);
    }
    return [...e];
  }
  async nanoWrite(e, t) {
    await this.writeVirtualFile(e, t, !1);
  }
  async nanoDelete(e) {
    await this.removeVirtualFile(e);
  }
  async nanoMakeDir(e) {
    this.isDirectory(e) || await this.makeDirectory(e, !0);
  }
  async submit(e) {
    const t = String(e ?? "").trim();
    if (!t) return {
      entries: [],
      clear: !1,
      empty: !0
    };
    this.vfs.history.push(t), this.historyIndex = this.vfs.history.length, this.saveVfs();
    try {
      await this.syncShared(!0);
    } catch {
    }
    const r = this.tokenize(t), n = r.findIndex((u) => u === ">" || u === ">>");
    let i = "", o = !1;
    n >= 0 && (o = r[n] === ">>", i = r[n + 1] || "", r.splice(n));
    const s = r[0];
    if (s === "nano") return {
      entries: [],
      clear: !1,
      run: {
        kind: "nano",
        args: r.slice(1),
        cwd: this.cwdPath
      }
    };
    const l = s === "clear" || s === "reset", c = [];
    try {
      let u = await this.executeCommand(r);
      if (n >= 0) {
        if (!i) throw new Error("syntax error: missing file name after redirection");
        await this.writeVirtualFile(this.resolvePath(i), u, o), u = "";
      }
      if (u === "__CLEAR__") return {
        entries: [],
        clear: !0
      };
      u && c.push(Xf(s === "hummingfetch" || s === "neofetch" ? "hummingfetch" : "result", u));
    } catch (u) {
      return c.push(Xf("error", u instanceof Error ? u.message : String(u))), {
        entries: c,
        clear: !1,
        error: !0
      };
    }
    return {
      entries: c,
      clear: l
    };
  }
};
function X1(e) {
  return new Y1(e);
}
var kp = /* @__PURE__ */ new Set([
  "txt",
  "text",
  "md",
  "markdown",
  "rst",
  "log",
  "csv",
  "tsv",
  "json",
  "jsonc",
  "json5",
  "xml",
  "html",
  "htm",
  "xhtml",
  "css",
  "scss",
  "sass",
  "less",
  "js",
  "mjs",
  "cjs",
  "jsx",
  "ts",
  "tsx",
  "mts",
  "cts",
  "vue",
  "svelte",
  "py",
  "pyw",
  "rb",
  "php",
  "java",
  "kt",
  "kts",
  "c",
  "h",
  "cc",
  "cpp",
  "cxx",
  "hpp",
  "hh",
  "cs",
  "go",
  "rs",
  "swift",
  "m",
  "mm",
  "lua",
  "pl",
  "pm",
  "r",
  "sql",
  "sh",
  "bash",
  "zsh",
  "fish",
  "bat",
  "cmd",
  "ps1",
  "psm1",
  "toml",
  "yaml",
  "yml",
  "ini",
  "cfg",
  "conf",
  "env",
  "properties",
  "lock",
  "map",
  "webmanifest",
  "desktop",
  "service",
  "rules",
  "editorconfig",
  "gitignore",
  "gitattributes",
  "dockerignore",
  "tex",
  "bib",
  "wasm",
  "wat",
  "wast",
  "svg",
  "graphql",
  "gql",
  "proto",
  "gradle",
  "make",
  "cmake",
  "diff",
  "patch",
  "license",
  "readme",
  "authors",
  "changelog"
]), Q1 = /* @__PURE__ */ new Set([
  "js",
  "mjs",
  "cjs",
  "jsx",
  "ts",
  "tsx",
  "mts",
  "cts",
  "vue",
  "svelte",
  "py",
  "pyw",
  "rb",
  "php",
  "java",
  "kt",
  "kts",
  "c",
  "h",
  "cc",
  "cpp",
  "cxx",
  "hpp",
  "hh",
  "cs",
  "go",
  "rs",
  "swift",
  "lua",
  "pl",
  "r",
  "sql",
  "sh",
  "bash",
  "zsh",
  "fish",
  "bat",
  "cmd",
  "ps1",
  "watch",
  "html",
  "htm",
  "xhtml",
  "css",
  "scss",
  "sass",
  "less",
  "xml",
  "graphql",
  "gql",
  "proto"
]), eS = /* @__PURE__ */ new Set([
  "toml",
  "yaml",
  "yml",
  "ini",
  "cfg",
  "conf",
  "env",
  "properties",
  "lock",
  "desktop",
  "service",
  "rules",
  "config",
  "webmanifest",
  "editorconfig",
  "gitignore",
  "gitattributes",
  "dockerignore"
]), Sp = /* @__PURE__ */ new Set([
  "png",
  "jpg",
  "jpeg",
  "gif",
  "webp",
  "bmp",
  "avif",
  "ico",
  "svg",
  "tif",
  "tiff",
  "heic"
]), tS = /* @__PURE__ */ new Set([
  "mp3",
  "wav",
  "ogg",
  "oga",
  "flac",
  "m4a",
  "aac",
  "opus",
  "mid",
  "midi"
]), rS = /* @__PURE__ */ new Set([
  "mp4",
  "webm",
  "mkv",
  "mov",
  "avi",
  "m4v",
  "ogv",
  "mpg",
  "mpeg"
]), nS = /* @__PURE__ */ new Set([
  "zip",
  "hmng",
  "tar",
  "gz",
  "tgz",
  "bz2",
  "xz",
  "zst",
  "7z",
  "rar",
  "iso"
]), iS = /* @__PURE__ */ new Set([
  "xls",
  "xlsx",
  "ods",
  "numbers"
]), oS = /* @__PURE__ */ new Set([
  "ppt",
  "pptx",
  "odp",
  "key"
]), sS = /* @__PURE__ */ new Set([
  "ttf",
  "otf",
  "woff",
  "woff2",
  "eot"
]), aS = /* @__PURE__ */ new Set([
  "exe",
  "msi",
  "appimage",
  "deb",
  "rpm",
  "apk",
  "desktop"
]), lS = /* @__PURE__ */ new Set([
  "readme",
  "license",
  "licence",
  "changelog",
  "authors",
  "contributors",
  "makefile",
  "dockerfile",
  "containerfile",
  "cmakelists.txt",
  "procfile",
  "gemfile",
  "rakefile",
  "justfile",
  "hosts",
  "passwd",
  "fstab",
  "profile",
  "bashrc",
  "zshrc",
  ".bashrc",
  ".zshrc",
  ".profile",
  ".env",
  ".gitignore",
  ".gitattributes",
  ".dockerignore",
  ".editorconfig"
]), cS = {
  folder: "folder.png",
  text: "text.png",
  code: "code.png",
  image: "image.png",
  audio: "audio.png",
  video: "video.png",
  pdf: "pdf.png",
  archive: "archive.png",
  sheet: "sheet.png",
  presentation: "presentation.png",
  config: "config.png",
  app: "app.png",
  font: "font.png",
  file: "unknown.png"
};
function hu(e) {
  return String(e || "").replace(/\\/g, "/").split("/").filter(Boolean).pop() || "";
}
function Ts(e) {
  const t = hu(e).toLowerCase();
  if (!t || t.startsWith(".") && t.indexOf(".", 1) === -1) return "";
  const r = t.lastIndexOf(".");
  return r > 0 ? t.slice(r + 1) : "";
}
function Qi(e) {
  const t = hu(e).toLowerCase();
  return t ? t.startsWith(".") && [
    "env",
    "gitignore",
    "gitattributes",
    "dockerignore",
    "editorconfig",
    "profile",
    "bashrc",
    "zshrc"
  ].includes(t.slice(1)) || lS.has(t) || t.startsWith("readme.") || t.startsWith("license.") || t.startsWith("changelog.") ? !0 : kp.has(Ts(t)) : !1;
}
function uS(e) {
  return Sp.has(Ts(e));
}
function pu(e, t = "file") {
  if (t === "dir") return "folder";
  const r = Ts(e);
  if (aS.has(r)) return "app";
  if (Sp.has(r)) return "image";
  if (tS.has(r)) return "audio";
  if (rS.has(r)) return "video";
  if (nS.has(r)) return r === "hmng" ? "app" : "archive";
  if (r === "pdf") return "pdf";
  if (iS.has(r)) return "sheet";
  if (oS.has(r)) return "presentation";
  if (eS.has(r)) return "config";
  if (Q1.has(r)) return "code";
  if (sS.has(r)) return "font";
  if (kp.has(r)) return "text";
  const n = hu(e).toLowerCase();
  return n === "makefile" || n === "dockerfile" || n.endsWith(".txt") ? "text" : "file";
}
function Bi(e, t = "file") {
  const r = pu(e, t);
  return "./assets/apps/Files/img/" + (cS[r] || "unknown.png");
}
function fS(e, t = "file") {
  if (t === "dir") return "Folder";
  const r = Ts(e);
  switch (pu(e, t)) {
    case "code":
      return (r ? r.toUpperCase() + " " : "") + "source file";
    case "image":
      return (r ? r.toUpperCase() + " " : "") + "image";
    case "audio":
      return (r ? r.toUpperCase() + " " : "") + "audio";
    case "video":
      return (r ? r.toUpperCase() + " " : "") + "video";
    case "pdf":
      return "PDF document";
    case "archive":
      return (r ? r.toUpperCase() + " " : "") + "archive";
    case "sheet":
      return "Spreadsheet";
    case "presentation":
      return "Presentation";
    case "config":
      return "Configuration file";
    case "app":
      return r === "desktop" ? "Application shortcut" : "Application";
    case "font":
      return "Font";
    case "text":
      return "Text document";
    default:
      return r ? r.toUpperCase() + " file" : "File";
  }
}
function St(e) {
  return {
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    gif: "image/gif",
    webp: "image/webp",
    bmp: "image/bmp",
    avif: "image/avif",
    ico: "image/x-icon",
    svg: "image/svg+xml",
    tif: "image/tiff",
    tiff: "image/tiff",
    mp3: "audio/mpeg",
    wav: "audio/wav",
    ogg: "audio/ogg",
    oga: "audio/ogg",
    flac: "audio/flac",
    m4a: "audio/mp4",
    aac: "audio/aac",
    opus: "audio/opus",
    mp4: "video/mp4",
    webm: "video/webm",
    mkv: "video/x-matroska",
    mov: "video/quicktime",
    avi: "video/x-msvideo",
    pdf: "application/pdf",
    zip: "application/zip",
    html: "text/html",
    htm: "text/html",
    css: "text/css",
    js: "text/javascript",
    mjs: "text/javascript",
    json: "application/json",
    xml: "application/xml",
    csv: "text/csv",
    md: "text/markdown",
    txt: "text/plain",
    yml: "text/yaml",
    yaml: "text/yaml",
    toml: "text/toml",
    sh: "text/x-shellscript"
  }[Ts(e)] || (Qi(e) ? "text/plain" : "application/octet-stream");
}
function mc(e) {
  const t = Number(e) || 0;
  return t ? t < 1024 ? t + " B" : t < 1048576 ? (t / 1024).toFixed(1) + " KB" : t < 1073741824 ? (t / 1073741824 * 1024).toFixed(1) + " MB" : (t / 1073741824).toFixed(2) + " GB" : "";
}
var Et = "/home/hummingbird", Ta = Et + "/Workspace", xp = "hummingos.terminal.fs.v1", Ap = "hummingos.files.trash.v1", Ip = "hummingos.files.recent.v1", dS = /* @__PURE__ */ new Set([
  ".keep",
  ".DS_Store",
  "Thumbs.db"
]), Ep = new Set(In.map((e) => dt(e))), Cl = /* @__PURE__ */ new WeakMap();
function dt(e) {
  const t = [];
  for (const r of String(e ?? "").replace(/\\/g, "/").split("/"))
    !r || r === "." || (r === ".." ? t.pop() : t.push(r));
  return "/" + t.join("/");
}
function Oa(e, t) {
  return dt(e + "/" + t);
}
function xi(e) {
  const t = dt(e);
  if (t === "/") return "/";
  const r = t.lastIndexOf("/");
  return r <= 0 ? "/" : t.slice(0, r);
}
function Br(e) {
  const t = dt(e);
  return t === "/" ? "/" : t.slice(t.lastIndexOf("/") + 1);
}
function bn(e) {
  return e.storage;
}
function Ai(e) {
  return !!(e && typeof e.vfsList == "function" && (typeof e.vfsWriteBlob == "function" || typeof e.vfsWriteText == "function"));
}
function gn(e) {
  const t = e.readLocal(xp, {
    directories: [],
    files: {},
    history: []
  }), r = [];
  if (Array.isArray(t?.directories)) for (const i of t.directories) {
    const o = dt(i);
    r.includes(o) || r.push(o);
  }
  const n = {};
  if (t?.files && typeof t.files == "object")
    for (const [i, o] of Object.entries(t.files)) typeof o == "string" && (n[dt(i)] = o);
  return {
    directories: r,
    files: n,
    history: Array.isArray(t?.history) ? t.history.map(String) : []
  };
}
function Os(e, t) {
  e.writeLocal(xp, {
    directories: t.directories,
    files: t.files,
    history: t.history
  });
}
function hS(e) {
  return Array.from(/* @__PURE__ */ new Set([...In.map(dt), ...e.directories.map(dt)]));
}
function fs(e) {
  if (e === "/home/Workspace" || e.startsWith("/home/Workspace/") || e === "/system" || e.startsWith("/system/")) return !0;
  const t = Br(e);
  return dS.has(t);
}
function mu(e) {
  return xi(e) === Ta;
}
function vu(e, t, r) {
  return {
    key: "workspace:file:" + (t.id || e),
    name: t.name,
    kind: "file",
    path: e,
    source: "workspace",
    backend: r?.opfsAvailable ? "opfs" : "indexeddb",
    size: t.size,
    updated: t.updated,
    workspaceId: t.id,
    mime: t.mime
  };
}
function pS(e) {
  const t = /^data:([^;,]+)?(;base64)?,(.*)$/is.exec(e);
  if (!t) return null;
  try {
    const r = t[1] || "application/octet-stream";
    if (t[2]) {
      const n = atob(t[3]), i = new Uint8Array(n.length);
      for (let o = 0; o < n.length; o += 1) i[o] = n.charCodeAt(o);
      return new Blob([i], { type: r });
    }
    return new Blob([decodeURIComponent(t[3])], { type: r });
  } catch {
    return null;
  }
}
async function mS(e) {
  const t = bn(e);
  if (!Ai(t)) return;
  const r = gn(e), n = Object.keys(r.files);
  if (!n.length && !r.directories.length) return;
  const i = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  if (typeof t.vfsMakeDir == "function") for (const c of r.directories) {
    if (Ep.has(c) || c === "/" || c === "/home/hummingbird/Workspace") {
      i.add(c);
      continue;
    }
    try {
      await t.vfsMakeDir(c), i.add(c);
    } catch {
    }
  }
  for (const c of n) {
    const u = r.files[c];
    if (c === "/home/hummingbird/Workspace") {
      o.add(c);
      continue;
    }
    if (mu(c)) {
      const m = Br(c);
      if (!m || m === "/") {
        o.add(c);
        continue;
      }
      if (e.files.find((h) => h.name === m)) {
        o.add(c);
        continue;
      }
      try {
        await e.createWorkspaceFile(m, u), o.add(c);
      } catch {
      }
      continue;
    }
    const f = Qi(c), d = u.startsWith("data:") ? pS(u) : null;
    if (!f && !d && typeof t.vfsReadBlob == "function") try {
      const m = await t.vfsReadBlob(c);
      if (m && m.size > 0) {
        o.add(c);
        continue;
      }
    } catch {
    }
    try {
      const m = d?.type || St(c) || (f ? "text/plain" : "application/octet-stream"), h = d || new Blob([u], { type: f ? "text/plain" : m });
      if (typeof t.vfsWriteBlob == "function") await t.vfsWriteBlob(c, h);
      else if (typeof t.vfsWriteText == "function") await t.vfsWriteText(c, u);
      else continue;
      o.add(c);
    } catch {
    }
  }
  const s = {};
  for (const [c, u] of Object.entries(r.files)) o.has(c) || (s[c] = u);
  const l = r.directories.filter((c) => !i.has(c));
  (Object.keys(s).length !== n.length || l.length !== r.directories.length) && Os(e, {
    directories: l,
    files: s,
    history: r.history
  });
}
function Ni(e) {
  const t = Cl.get(e);
  if (t) return t;
  const r = Promise.resolve().then(() => mS(e)).catch((n) => {
    console.warn("[HummingOS] File storage migration failed", n), Cl.delete(e);
  });
  return Cl.set(e, r), r;
}
async function vS(e, t) {
  const r = bn(e);
  if (!r?.vfsList) return [];
  try {
    const n = t === "/" ? "" : t.slice(1);
    return (await r.vfsList(n) || []).map((i) => {
      const o = dt(i.path || (t === "/" ? i.name : t + "/" + i.name));
      return {
        name: i.name,
        kind: i.kind === "dir" ? "dir" : "file",
        path: o,
        backend: i.backend || (r.opfsAvailable ? "opfs" : "indexeddb"),
        size: i.size,
        updated: i.updated
      };
    });
  } catch {
    return [];
  }
}
async function Tp(e, t) {
  await Ni(e);
  const r = dt(t), n = /* @__PURE__ */ new Map(), i = bn(e), o = Ai(i), s = gn(e), l = (f, d, m) => {
    const h = dt(f);
    h === r || xi(h) !== r || fs(h) || n.has(h) || n.set(h, {
      key: d + ":dir:" + h,
      name: Br(h),
      kind: "dir",
      path: h,
      source: d,
      backend: m
    });
  }, c = (f) => {
    const d = dt(f.path);
    xi(d) !== r || fs(d) || n.set(d, {
      ...f,
      path: d
    });
  }, u = o ? i.opfsAvailable ? "opfs" : "indexeddb" : "shared";
  for (const f of In.map(dt)) l(f, "vfs", u);
  if (o) for (const f of await vS(e, r))
    fs(f.path) || (f.kind === "dir" ? l(f.path, "vfs", f.backend || u) : c({
      key: "vfs:file:" + f.path,
      name: Br(f.path),
      kind: "file",
      path: f.path,
      source: "vfs",
      backend: f.backend || u,
      size: f.size || 0,
      updated: f.updated || 0,
      mime: St(f.path)
    }));
  else {
    for (const f of s.directories) l(f, "terminal", "terminal");
    for (const [f, d] of Object.entries(s.files)) c({
      key: "terminal:file:" + f,
      name: Br(f),
      kind: "file",
      path: f,
      source: "terminal",
      backend: "terminal",
      size: new Blob([d]).size,
      updated: 0,
      mime: St(f)
    });
  }
  if (r === "/home/hummingbird/Workspace") for (const f of e.files) c(vu(Oa(r, f.name), f, i));
  else if (o) {
    for (const [f, d] of Object.entries(s.files))
      n.has(f) || c({
        key: "terminal:file:" + f,
        name: Br(f),
        kind: "file",
        path: f,
        source: "terminal",
        backend: "terminal",
        size: new Blob([d]).size,
        updated: 0,
        mime: St(f)
      });
    for (const f of s.directories) l(f, "terminal", "terminal");
  }
  return [...n.values()].sort((f, d) => f.kind !== d.kind ? f.kind === "dir" ? -1 : 1 : f.name.localeCompare(d.name, void 0, { sensitivity: "base" }));
}
async function _o(e, t) {
  const r = bn(e);
  if (t.source === "workspace" && t.workspaceId) {
    const i = e.files.find((o) => o.id === t.workspaceId);
    if (typeof i?.content == "string") return i.content;
    if (r?.readFile) try {
      const o = await r.readFile(t.workspaceId);
      if (typeof o == "string") return o;
      if (o instanceof Blob) return o.text();
    } catch {
    }
    return e.readWorkspaceContent(t.workspaceId);
  }
  if (r?.vfsReadText) try {
    return await r.vfsReadText(t.path);
  } catch (i) {
    const o = gn(e);
    if (Object.prototype.hasOwnProperty.call(o.files, t.path)) return o.files[t.path];
    throw i;
  }
  const n = gn(e);
  if (Object.prototype.hasOwnProperty.call(n.files, t.path)) return n.files[t.path];
  if (t.path === "/home/hummingbird/Workspace") return "";
  throw new Error("File not found: " + t.path);
}
async function Pa(e, t) {
  const r = bn(e);
  if (t.source === "workspace" && t.workspaceId) {
    const i = e.files.find((s) => s.id === t.workspaceId);
    if (r?.readFile) try {
      const s = await r.readFile(t.workspaceId);
      if (s instanceof Blob) return s;
      if (typeof s == "string") return new Blob([s], { type: t.mime || St(t.name) });
    } catch {
    }
    if (typeof i?.content == "string") return new Blob([i.content], { type: t.mime || St(t.name) });
    const o = await _o(e, t);
    return new Blob([o], { type: t.mime || St(t.name) });
  }
  if (r?.vfsReadBlob) try {
    return await r.vfsReadBlob(t.path);
  } catch (i) {
    const o = gn(e);
    if (Object.prototype.hasOwnProperty.call(o.files, t.path)) return new Blob([o.files[t.path]], { type: t.mime || St(t.name) });
    throw i;
  }
  const n = gn(e);
  if (Object.prototype.hasOwnProperty.call(n.files, t.path)) return new Blob([n.files[t.path]], { type: t.mime || St(t.name) });
  throw new Error("File not found: " + t.path);
}
function el(e, t, r = !1) {
  const n = gn(e);
  let i = !1;
  if (Object.prototype.hasOwnProperty.call(n.files, t) && (delete n.files[t], i = !0), r) {
    for (const s of Object.keys(n.files)) s.startsWith(t + "/") && (delete n.files[s], i = !0);
    const o = n.directories.filter((s) => s !== t && !s.startsWith(t + "/"));
    o.length !== n.directories.length && (n.directories = o, i = !0);
  }
  i && Os(e, n);
}
async function eo(e, t, r) {
  await Ni(e);
  const n = dt(t.path), i = bn(e);
  if (t.source === "workspace" || t.workspaceId || mu(n)) {
    const s = t.workspaceId ? e.files.find((l) => l.id === t.workspaceId) : e.files.find((l) => l.name === Br(n));
    return s ? await e.saveWorkspaceFile({
      id: s.id,
      name: s.name || Br(n),
      content: r,
      mime: t.mime || s.mime || St(n)
    }) : await e.createWorkspaceFile(Br(n), r), e.systemFilesChanged(), { backend: i?.opfsAvailable ? "opfs" : "indexeddb" };
  }
  if (Ai(i)) {
    const s = t.mime || St(n) || "text/plain";
    let l;
    return typeof i.vfsWriteBlob == "function" ? l = await i.vfsWriteBlob(n, new Blob([r], { type: s })) : typeof i.vfsWriteText == "function" && (l = await i.vfsWriteText(n, r)), el(e, n), e.systemFilesChanged(), { backend: String(l?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  const o = gn(e);
  return o.files[n] = r, Os(e, o), e.systemFilesChanged(), { backend: "terminal" };
}
async function Op(e, t, r) {
  await Ni(e);
  const n = dt(t), i = bn(e);
  if (Ai(i) && typeof i.vfsWriteBlob == "function") {
    const o = await i.vfsWriteBlob(n, r);
    return el(e, n), e.systemFilesChanged(), { backend: String(o?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  if (Ai(i) && typeof i.vfsWriteText == "function" && (r.type.startsWith("text/") || Qi(n))) return eo(e, {
    path: n,
    mime: r.type || St(n)
  }, await r.text());
  if (typeof i?.vfsWriteText == "function" && (r.type.startsWith("text/") || Qi(n))) return eo(e, {
    path: n,
    mime: r.type || St(n)
  }, await r.text());
  throw new Error("File storage is not available.");
}
async function Pp(e, t, r = "") {
  await Ni(e);
  const n = dt(t);
  if (xi(n) === "/home/hummingbird/Workspace") {
    const o = await e.createWorkspaceFile(Br(n), r);
    return e.systemFilesChanged(), vu(n, o, bn(e));
  }
  const i = await eo(e, { path: n }, r);
  return {
    key: (i.backend === "terminal" ? "terminal" : "vfs") + ":file:" + n,
    name: Br(n),
    kind: "file",
    path: n,
    source: i.backend === "terminal" ? "terminal" : "vfs",
    backend: i.backend,
    size: new Blob([r]).size,
    updated: Date.now(),
    mime: St(n)
  };
}
async function gS(e, t) {
  await Ni(e);
  const r = dt(t);
  if (r === "/" || r === "/home/hummingbird") throw new Error("A folder name is required.");
  const n = bn(e);
  if (Ai(n) && typeof n.vfsMakeDir == "function") {
    await n.vfsMakeDir(r), el(e, r, !0), e.systemFilesChanged();
    return;
  }
  const i = gn(e), o = hS(i), s = [];
  let l = r;
  for (; l !== "/" && !o.includes(l); )
    s.unshift(l), l = xi(l);
  for (const c of s) i.directories.includes(c) || i.directories.push(c);
  Os(e, i), e.systemFilesChanged();
}
async function Mp(e, t) {
  await Ni(e);
  const r = dt(t.path);
  if (t.source === "workspace" && t.workspaceId) {
    await e.deleteWorkspaceFile(t.workspaceId), e.systemFilesChanged();
    return;
  }
  if (t.kind === "dir" && Ep.has(r)) throw new Error("System folders cannot be deleted.");
  const n = bn(e);
  if (Ai(n) && typeof n.vfsDelete == "function") {
    await n.vfsDelete(r), el(e, r, t.kind === "dir"), e.systemFilesChanged();
    return;
  }
  const i = gn(e);
  if (t.kind === "dir") {
    if (In.map(dt).includes(r)) throw new Error("System folders cannot be deleted.");
    i.directories = i.directories.filter((o) => o !== r && !o.startsWith(r + "/"));
    for (const o of Object.keys(i.files)) o.startsWith(r + "/") && delete i.files[o];
  } else delete i.files[r];
  Os(e, i), e.systemFilesChanged();
}
function xs(e) {
  const t = e.readLocal(Ap, []);
  return Array.isArray(t) ? t.filter((r) => !!(r && typeof r == "object" && typeof r.originalPath == "string" && typeof r.content == "string")) : [];
}
function gu(e, t) {
  e.writeLocal(Ap, t);
}
function wS(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
function bS(e, t) {
  const r = atob(e), n = new Uint8Array(r.length);
  for (let i = 0; i < r.length; i += 1) n[i] = r.charCodeAt(i);
  return new Blob([n], { type: t || "application/octet-stream" });
}
async function _S(e, t) {
  if (t.kind !== "file") return !1;
  const r = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8), n = Qi(t.name) || t.source === "workspace" || !!t.mime?.startsWith("text/");
  let i;
  if (n) i = {
    id: r,
    name: t.name,
    originalPath: t.path,
    source: t.source,
    workspaceId: t.workspaceId,
    mime: t.mime,
    encoding: "text",
    content: await _o(e, t),
    deletedAt: Date.now()
  };
  else {
    const o = await Pa(e, t);
    if (o.size > 2097152) return !1;
    i = {
      id: r,
      name: t.name,
      originalPath: t.path,
      source: t.source,
      workspaceId: t.workspaceId,
      mime: t.mime || o.type,
      encoding: "base64",
      content: wS(new Uint8Array(await o.arrayBuffer())),
      deletedAt: Date.now()
    };
  }
  return gu(e, [i, ...xs(e)]), await Mp(e, t), !0;
}
async function yS(e, t) {
  if (t.encoding === "base64") await Op(e, t.originalPath, bS(t.content, t.mime || St(t.name)));
  else if (mu(dt(t.originalPath))) {
    const r = e.files.find((n) => n.name === t.name);
    r ? await e.saveWorkspaceFile({
      id: r.id,
      name: r.name,
      content: t.content,
      mime: t.mime || St(t.name)
    }) : await e.createWorkspaceFile(t.name, t.content), e.systemFilesChanged();
  } else await eo(e, { path: t.originalPath }, t.content);
  gu(e, xs(e).filter((r) => r.id !== t.id));
}
async function kS(e, t) {
  gu(e, xs(e).filter((r) => r.id !== t.id));
}
function vc(e) {
  const t = e.readLocal(Ip, []);
  return Array.isArray(t) ? t.filter((r) => typeof r == "string").map(dt) : [];
}
function SS(e, t) {
  const r = dt(t), n = [r, ...vc(e).filter((i) => i !== r)].slice(0, 16);
  e.writeLocal(Ip, n);
}
async function xS(e, t = 100) {
  await Ni(e);
  const r = /* @__PURE__ */ new Map(), n = bn(e);
  if (Ai(n) && n.vfsList) {
    const o = async (s, l) => {
      if (l > 6) return;
      let c = [];
      try {
        c = await n.vfsList(s === "/" ? "" : s.slice(1));
      } catch {
        return;
      }
      for (const u of c || []) {
        if (!u || !u.name) continue;
        const f = dt(u.path || (s === "/" ? u.name : s + "/" + u.name));
        fs(f) || (u.kind === "dir" ? await o(f, l + 1) : r.has(f) || r.set(f, {
          key: "vfs:file:" + f,
          name: Br(f),
          kind: "file",
          path: f,
          source: "vfs",
          backend: u.backend || "opfs",
          size: u.size || 0,
          updated: u.updated || 0,
          mime: St(f)
        }));
      }
    };
    await o("/", 0);
  }
  for (const o of e.files) {
    const s = Oa(Ta, o.name);
    r.set(s, vu(s, o, n));
  }
  const i = gn(e);
  for (const [o, s] of Object.entries(i.files))
    r.has(o) || fs(o) || r.set(o, {
      key: "terminal:file:" + o,
      name: Br(o),
      kind: "file",
      path: o,
      source: "terminal",
      backend: "terminal",
      size: new Blob([s]).size,
      updated: 0,
      mime: St(o)
    });
  return [...r.values()].sort((o, s) => (Number(s.updated) || 0) - (Number(o.updated) || 0) || o.name.localeCompare(s.name)).slice(0, t);
}
function AS(e) {
  return e.kind === "file" && (e.source === "workspace" || Qi(e.name) || !!e.mime?.startsWith("text/"));
}
function kn(e) {
  return e.kind === "file" && uS(e.name);
}
var ds = [
  {
    id: "hummingbird",
    label: "Hummingbird",
    file: "defaulthummingbirdwallpaperwowthisnameislong.png"
  },
  {
    id: "blue-abstract",
    label: "Blue abstract",
    file: "blue-abstract.png"
  },
  {
    id: "cloudy-lake-mountains",
    label: "Cloudy lake",
    file: "cloudy-lake-mountains.png"
  },
  {
    id: "droplet-on-feather",
    label: "Droplet on feather",
    file: "droplet-on-feather.png"
  },
  {
    id: "flower",
    label: "Flower",
    file: "flower.png"
  },
  {
    id: "foggy-forest",
    label: "Foggy forest",
    file: "foggy-forest.png"
  },
  {
    id: "forest-waterfall",
    label: "Forest waterfall",
    file: "forest-waterfall.png"
  },
  {
    id: "ocean-horizon",
    label: "Ocean horizon",
    file: "ocean-horizon.png"
  },
  {
    id: "ocean-top",
    label: "Ocean surface",
    file: "ocean-top.png"
  },
  {
    id: "sunset",
    label: "Sunset",
    file: "sunset.png"
  },
  {
    id: "flurry",
    label: "Flurry",
    file: ""
  }
], IS = {
  "blue-hour": "blue-abstract",
  "mountain-dusk": "cloudy-lake-mountains",
  pine: "foggy-forest",
  plum: "sunset",
  slate: "ocean-horizon"
}, Np = [
  75,
  80,
  90,
  100,
  110,
  125,
  150
], zp = [
  {
    id: "light",
    label: "Light"
  },
  {
    id: "night",
    label: "Dark"
  },
  {
    id: "graphite",
    label: "Graphite"
  },
  {
    id: "forest",
    label: "Forest"
  }
], ES = [
  {
    id: "Favorites",
    label: "Favorites",
    icon: "☆"
  },
  {
    id: "All Applications",
    label: "All Applications",
    icon: "▦"
  },
  {
    id: "Development",
    label: "Development",
    icon: "⚒"
  },
  {
    id: "Graphics",
    label: "Graphics",
    icon: "◉"
  },
  {
    id: "Help",
    label: "Help",
    icon: "ⓘ"
  },
  {
    id: "Internet",
    label: "Internet",
    icon: "▣"
  },
  {
    id: "Multimedia",
    label: "Multimedia",
    icon: "▣"
  },
  {
    id: "Office",
    label: "Office",
    icon: "▤"
  },
  {
    id: "System",
    label: "System",
    icon: "⚙"
  },
  {
    id: "Utilities",
    label: "Utilities",
    icon: "▱"
  }
], TS = [
  {
    value: 0,
    label: "Off — never lock automatically"
  },
  {
    value: 1,
    label: "After 1 minute without activity"
  },
  {
    value: 5,
    label: "After 5 minutes without activity"
  },
  {
    value: 15,
    label: "After 15 minutes without activity"
  },
  {
    value: 30,
    label: "After 30 minutes without activity"
  }
], OS = {
  calculator: "Calculator",
  about: "About",
  console: "Console"
}, PS = "hummingos.terminal.fs.v1", MS = "/home/hummingbird/Desktop";
function gc() {
  return {
    theme: "light",
    wallpaper: "hummingbird",
    reduceMotion: !1,
    browserOpenMode: "normal",
    browserAutoOpenMode: !1,
    taskbarAutoHide: !1,
    taskbarTransparency: 45,
    taskbarMode: "docked",
    taskbarLiquidGlass: !1,
    taskbarShowSeconds: !0,
    taskbarIconSize: "normal",
    accentColor: "#2f7fb8",
    fontScale: 100,
    zoomLevel: 100,
    hummingbirdIcons: !1,
    monochromeIcons: !1,
    monochromeIconTint: !1,
    monochromeIconColor: "#2f9f62",
    appCornerRadius: 9,
    appIconRadius: 12,
    appIconSize: 38,
    desktopAppIds: du.slice(),
    pinnedAppIds: wp.slice(),
    clock24Hour: !1,
    showDesktopIcons: !0,
    animations: !0,
    virtualDiskGb: 10,
    userName: "",
    lockOnOpen: !1,
    autoLockMinutes: 0,
    activeAccountId: null,
    desktopIcons: null
  };
}
function Qf(e, t) {
  if (!Array.isArray(e)) return t.slice();
  const r = [];
  for (const n of e) typeof n == "string" && n && !r.includes(n) && r.push(n);
  return r;
}
function NS(e) {
  const t = gc();
  if (!e || typeof e != "object") return t;
  const r = [
    "light",
    "night",
    "graphite",
    "forest"
  ], n = Number(e.taskbarTransparency), i = Number(e.taskbarDefaultsRevision) || 0, o = Number(e.appCornerRadius), s = Number.isFinite(o) ? e.appCornerRevision !== 4 && [
    3,
    5,
    6
  ].includes(Math.round(o)) ? 9 : Math.max(0, Math.min(24, Math.round(o))) : t.appCornerRadius, l = Number(e.appIconRadius), c = Number.isFinite(l) ? e.appIconRevision !== 2 && Math.round(l) === 22 ? 12 : Math.max(0, Math.min(50, Math.round(l))) : t.appIconRadius, u = Number(e.appIconSize), f = Number.isFinite(u) ? Math.max(24, Math.min(64, Math.round(u))) : t.appIconSize;
  return {
    theme: r.includes(e.theme) ? e.theme : t.theme,
    wallpaper: typeof e.wallpaper == "string" && e.wallpaper ? e.wallpaper : t.wallpaper,
    reduceMotion: e.reduceMotion === !0,
    browserOpenMode: [
      "normal",
      "about:blank",
      "blob"
    ].includes(e.browserOpenMode) ? e.browserOpenMode : "normal",
    browserAutoOpenMode: e.browserAutoOpenMode === !0,
    taskbarAutoHide: e.taskbarAutoHide === !0,
    taskbarTransparency: Number.isFinite(n) ? i < 3 && (n === 12 || n === 36) ? 45 : Math.max(0, Math.min(90, n)) : t.taskbarTransparency,
    taskbarMode: e.taskbarMode === "floating" ? "floating" : "docked",
    taskbarLiquidGlass: e.taskbarLiquidGlass === !0,
    taskbarShowSeconds: i < 2 ? !0 : e.taskbarShowSeconds === !0,
    taskbarIconSize: [
      "small",
      "normal",
      "large"
    ].includes(e.taskbarIconSize) ? e.taskbarIconSize : "normal",
    accentColor: typeof e.accentColor == "string" && /^#[0-9a-fA-F]{6}$/.test(e.accentColor) ? e.accentColor : t.accentColor,
    fontScale: [
      90,
      100,
      110,
      120
    ].includes(Number(e.fontScale)) ? Number(e.fontScale) : 100,
    zoomLevel: Np.includes(Number(e.zoomLevel)) ? Number(e.zoomLevel) : 100,
    hummingbirdIcons: e.hummingbirdIcons === !0,
    monochromeIcons: e.monochromeIcons === !0,
    monochromeIconTint: e.monochromeIconTint === !0,
    monochromeIconColor: typeof e.monochromeIconColor == "string" && /^#[0-9a-fA-F]{6}$/.test(e.monochromeIconColor) ? e.monochromeIconColor : t.monochromeIconColor,
    appCornerRadius: s,
    appIconRadius: c,
    appIconSize: f,
    desktopAppIds: Qf(e.desktopAppIds, du),
    pinnedAppIds: Qf(e.pinnedAppIds, wp),
    clock24Hour: e.clock24Hour === !0,
    showDesktopIcons: e.showDesktopIcons !== !1,
    animations: e.animations !== !1,
    virtualDiskGb: Number.isFinite(Number(e.virtualDiskGb)) && Number(e.virtualDiskGb) > 0 ? Math.min(1024, Math.round(Number(e.virtualDiskGb))) : 10,
    userName: typeof e.userName == "string" ? e.userName.trim().slice(0, 40) : "",
    lockOnOpen: e.lockOnOpen === !0,
    autoLockMinutes: [
      0,
      1,
      5,
      15,
      30
    ].includes(Number(e.autoLockMinutes)) ? Number(e.autoLockMinutes) : 0,
    activeAccountId: typeof e.activeAccountId == "string" && e.activeAccountId ? e.activeAccountId : null,
    desktopIcons: e.desktopIcons && typeof e.desktopIcons == "object" ? e.desktopIcons : null
  };
}
function tl(e) {
  return ds.find((t) => t.id === e) || ds.find((t) => t.id === IS[e]) || ds[0];
}
function Cp(e) {
  const t = tl(e);
  return t.file ? `./assets/wallpapers/${t.file}` : "";
}
function zS(e) {
  const t = tl(e);
  return t.file ? `url("${Cp(t.id)}")` : "linear-gradient(160deg,#07101c,#020711 72%)";
}
function ii(e) {
  return e && typeof e == "object" && "message" in e ? String(e.message || "Unknown error") : String(e);
}
function ed(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
var CS = class {
  storage;
  onExit;
  bootLog;
  mode;
  version;
  registry;
  installer;
  accountService;
  #t = /* @__PURE__ */ W(!1);
  get ready() {
    return a(this.#t);
  }
  set ready(e) {
    b(this.#t, e, !0);
  }
  #r = /* @__PURE__ */ W(je(gc()));
  get prefs() {
    return a(this.#r);
  }
  set prefs(e) {
    b(this.#r, e, !0);
  }
  #e = /* @__PURE__ */ W(je(fu.slice()));
  get apps() {
    return a(this.#e);
  }
  set apps(e) {
    b(this.#e, e, !0);
  }
  #s = /* @__PURE__ */ W(je([]));
  get accounts() {
    return a(this.#s);
  }
  set accounts(e) {
    b(this.#s, e, !0);
  }
  #i = /* @__PURE__ */ W(null);
  get activeAccountId() {
    return a(this.#i);
  }
  set activeAccountId(e) {
    b(this.#i, e, !0);
  }
  #o = /* @__PURE__ */ W(!1);
  get signedIn() {
    return a(this.#o);
  }
  set signedIn(e) {
    b(this.#o, e, !0);
  }
  #n = /* @__PURE__ */ W(!1);
  get startupLock() {
    return a(this.#n);
  }
  set startupLock(e) {
    b(this.#n, e, !0);
  }
  #a = /* @__PURE__ */ W(!1);
  get signInRequired() {
    return a(this.#a);
  }
  set signInRequired(e) {
    b(this.#a, e, !0);
  }
  #l = /* @__PURE__ */ W(!1);
  get signInPromptOpen() {
    return a(this.#l);
  }
  set signInPromptOpen(e) {
    b(this.#l, e, !0);
  }
  #h = /* @__PURE__ */ W(je([]));
  get windows() {
    return a(this.#h);
  }
  set windows(e) {
    b(this.#h, e, !0);
  }
  #f = /* @__PURE__ */ W(null);
  get focusedId() {
    return a(this.#f);
  }
  set focusedId(e) {
    b(this.#f, e, !0);
  }
  #w = /* @__PURE__ */ W(je([]));
  get files() {
    return a(this.#w);
  }
  set files(e) {
    b(this.#w, e, !0);
  }
  #d = /* @__PURE__ */ W(je({}));
  get iconPositions() {
    return a(this.#d);
  }
  set iconPositions(e) {
    b(this.#d, e, !0);
  }
  #m = /* @__PURE__ */ W(je([]));
  get desktopVfsItems() {
    return a(this.#m);
  }
  set desktopVfsItems(e) {
    b(this.#m, e, !0);
  }
  #c = /* @__PURE__ */ W(null);
  get desktopFileView() {
    return a(this.#c);
  }
  set desktopFileView(e) {
    b(this.#c, e, !0);
  }
  #b = /* @__PURE__ */ W(null);
  get editorRequest() {
    return a(this.#b);
  }
  set editorRequest(e) {
    b(this.#b, e, !0);
  }
  #v = /* @__PURE__ */ W(null);
  get filesOpenRequest() {
    return a(this.#v);
  }
  set filesOpenRequest(e) {
    b(this.#v, e, !0);
  }
  #p = /* @__PURE__ */ W(0);
  get systemFilesVersion() {
    return a(this.#p);
  }
  set systemFilesVersion(e) {
    b(this.#p, e, !0);
  }
  #_ = /* @__PURE__ */ W(!1);
  get launcherOpen() {
    return a(this.#_);
  }
  set launcherOpen(e) {
    b(this.#_, e, !0);
  }
  #S = /* @__PURE__ */ W("Favorites");
  get launcherCategory() {
    return a(this.#S);
  }
  set launcherCategory(e) {
    b(this.#S, e, !0);
  }
  #x = /* @__PURE__ */ W("");
  get launcherQuery() {
    return a(this.#x);
  }
  set launcherQuery(e) {
    b(this.#x, e, !0);
  }
  #y = /* @__PURE__ */ W(!1);
  get quickOpen() {
    return a(this.#y);
  }
  set quickOpen(e) {
    b(this.#y, e, !0);
  }
  #u = /* @__PURE__ */ W(!1);
  get dateOpen() {
    return a(this.#u);
  }
  set dateOpen(e) {
    b(this.#u, e, !0);
  }
  #E = /* @__PURE__ */ W(je({
    open: !1,
    x: 0,
    y: 0
  }));
  get contextMenu() {
    return a(this.#E);
  }
  set contextMenu(e) {
    b(this.#E, e, !0);
  }
  #A = /* @__PURE__ */ W(!1);
  get aboutOpen() {
    return a(this.#A);
  }
  set aboutOpen(e) {
    b(this.#A, e, !0);
  }
  #k = /* @__PURE__ */ W(je({
    visible: !1,
    reason: "signin",
    ask: !1,
    error: "",
    hint: "",
    attempts: 0,
    busy: !1
  }));
  get lock() {
    return a(this.#k);
  }
  set lock(e) {
    b(this.#k, e, !0);
  }
  #I = /* @__PURE__ */ W(null);
  get installPrompt() {
    return a(this.#I);
  }
  set installPrompt(e) {
    b(this.#I, e, !0);
  }
  #T = /* @__PURE__ */ W(null);
  get confirmPrompt() {
    return a(this.#T);
  }
  set confirmPrompt(e) {
    b(this.#T, e, !0);
  }
  #g = /* @__PURE__ */ W(je([]));
  get notifications() {
    return a(this.#g);
  }
  set notifications(e) {
    b(this.#g, e, !0);
  }
  #O = /* @__PURE__ */ W(je({
    message: "",
    visible: !1,
    tone: "info"
  }));
  get toast() {
    return a(this.#O);
  }
  set toast(e) {
    b(this.#O, e, !0);
  }
  #P = /* @__PURE__ */ W(je({
    time: "",
    date: ""
  }));
  get clock() {
    return a(this.#P);
  }
  set clock(e) {
    b(this.#P, e, !0);
  }
  serial = 0;
  topZ = 20;
  toastTimer = null;
  notificationSerial = 0;
  initPromise;
  stylePromises = /* @__PURE__ */ new Map();
  sharedModules = /* @__PURE__ */ new Map();
  themeListeners = /* @__PURE__ */ new Set();
  messageSubscribers = /* @__PURE__ */ new Map();
  lastActivity = Date.now();
  autoLockTimer = null;
  clockTimer = null;
  destroyed = !1;
  virtualApps = /* @__PURE__ */ new Map();
  desktopRefreshSerial = 0;
  editorRequestSerial = 0;
  filesOpenSerial = 0;
  constructor(e = {}) {
    this.storage = e.storage || null, this.onExit = e.onExit || (() => {
    }), this.bootLog = Array.isArray(e.bootLog) ? e.bootLog : [], this.mode = String(e.mode || "javascript"), this.version = String(e.version || "2.0.0"), this.registry = new q1(this.storage), this.installer = new U1(this.registry, this.storage), this.accountService = new gw(this.storage);
    const t = NS(e.initialState?.prefs);
    this.prefs = t;
    try {
      localStorage.setItem("hummingos.launchMode", t.browserOpenMode);
    } catch {
    }
    this.activeAccountId = t.activeAccountId, this.iconPositions = t.desktopIcons ? { ...t.desktopIcons } : {}, this.files = Array.isArray(e.initialFiles) ? e.initialFiles.map((r) => ({ ...r })) : [], t.lockOnOpen && (this.lock = {
      visible: !0,
      reason: "startup",
      ask: !1,
      error: "",
      hint: "",
      attempts: 0,
      busy: !1
    }, this.startupLock = !0), this.updateClock(), this.initPromise = this.load();
  }
  async load() {
    try {
      this.accounts = await this.accountService.load(), await this.registry.load();
      const e = await this.installer.recoverIncomplete();
      e > 0 && console.info("[HummingOS] Recovered " + e + " interrupted application install(s)."), await this.registry.load(), await this.installer.migrateLegacyCustomApps() > 0 && await this.registry.load(), this.apps = this.registry.getAll();
      const t = this.prefs.userName.trim();
      if (!this.activeAccountId && t) {
        const r = await this.accountService.ensure(t);
        this.accounts = this.accountService.list(), this.activeAccountId = r.id, this.savePrefs();
      } else if (this.activeAccountId && !this.accountService.get(this.activeAccountId)) {
        const r = t ? this.accountService.findByName(t) : null;
        this.activeAccountId = r ? r.id : null, !r && this.prefs.userName && this.savePrefs();
      }
      this.activeAccount && (this.signedIn = !0, this.signInRequired = !1, this.lock.visible && this.lock.reason === "startup" && !this.prefs.lockOnOpen && (this.lock = {
        ...this.lock,
        visible: !1
      }, this.startupLock = !1)), this.storage?.opfsAvailable === !1 && console.info("[HummingOS] OPFS is not available. Application packages use IndexedDB storage."), this.startAutoLock(), await Ni(this), await this.refreshDesktopItems(), this.ready = !0;
    } catch (e) {
      console.error("[HummingOS] Desktop initialization failed", e), this.ready = !0;
    }
  }
  get activeAccount() {
    return this.accounts.find((e) => e.id === this.activeAccountId) || null;
  }
  get displayName() {
    return this.activeAccount?.name || this.prefs.userName || "HummingOS user";
  }
  get avatar() {
    return this.activeAccount?.avatar || "";
  }
  get pinnedApps() {
    return this.prefs.pinnedAppIds.map((e) => this.appFor(e)).filter((e) => !!e);
  }
  get desktopApps() {
    return this.prefs.desktopAppIds.map((e) => this.appFor(e)).filter((e) => !!e);
  }
  get desktopIconIds() {
    return [...this.desktopApps.map((e) => e.id), ...this.desktopVfsItems.map((e) => e.id)];
  }
  get networkInfo() {
    let e = "", t = "http:", r = "", n = !1;
    try {
      e = location.origin, t = location.protocol, r = location.host, n = location.protocol === "https:" || !!navigator.connection?.secure;
    } catch {
    }
    return {
      protocol: t === "https:" ? "HTTPS" : "HTTP",
      origin: e,
      host: r,
      proxy: "Direct connection (no proxy)",
      secure: n,
      online: typeof navigator > "u" ? !0 : navigator.onLine !== !1,
      webSocket: n ? "wss: (available)" : "ws: (available)"
    };
  }
  get startupSignInRequired() {
    return !1;
  }
  get uiScale() {
    const e = Number(this.prefs.zoomLevel);
    return e >= 50 && e <= 200 ? e / 100 : 1;
  }
  get viewportWidth() {
    return Math.max(300, Math.round(window.innerWidth / this.uiScale));
  }
  get viewportHeight() {
    return Math.max(220, Math.round(window.innerHeight / this.uiScale));
  }
  continueWithoutSignIn() {
    this.signInPromptOpen = !1, this.signInRequired = !1, this.startupLock = !1, this.lock.visible && (this.lock = {
      ...this.lock,
      visible: !1,
      error: "",
      hint: "",
      attempts: 0,
      busy: !1
    }), this.lastActivity = Date.now();
  }
  dismissSignIn() {
    this.signInRequired = !1, this.signInPromptOpen = !1, this.startupLock = !1;
  }
  openSignInPrompt() {
    this.closePanels(), this.lock = {
      ...this.lock,
      error: "",
      hint: "",
      attempts: 0,
      busy: !1
    }, this.signInPromptOpen = !0;
  }
  closeSignInPrompt() {
    this.signInPromptOpen = !1;
  }
  get focusedWindow() {
    return this.windows.find((e) => e.id === this.focusedId) || null;
  }
  appFor(e) {
    return this.apps.find((t) => t.id === e) || this.virtualApps.get(e);
  }
  async refreshApps() {
    await this.registry.load(), this.apps = this.registry.getAll(), await this.refreshDesktopItems();
  }
  resolveDesktopShortcutApp(e) {
    const t = String(e || "").trim().toLowerCase().replace(/^["']|["']$/g, "");
    if (!t) return null;
    const r = t.split(/\s+/)[0], n = (i) => i.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return this.apps.find((i) => i.id.toLowerCase() === t) || this.apps.find((i) => i.id.toLowerCase() === r) || this.apps.find((i) => i.id.toLowerCase().split(".").pop() === r) || this.apps.find((i) => i.name.toLowerCase() === t) || this.apps.find((i) => n(i.name) === n(t) || n(i.name) === r || n(i.id) === r) || null;
  }
  resolveDesktopShortcut(e, t) {
    let r = "", n = "";
    for (const s of String(t || "").split(/\r?\n/)) {
      const l = /^\s*(?:Exec|App|Application|Id|Target)\s*=\s*(.+?)\s*$/i.exec(s);
      l && l[1] && !r && (r = l[1]);
      const c = /^\s*Name\s*=\s*(.+?)\s*$/i.exec(s);
      c && c[1] && !n && (n = c[1]);
    }
    !r && t && (r = String(t).trim().split(/\r?\n/)[0] || "");
    const i = e.replace(/\.desktop$/i, ""), o = this.resolveDesktopShortcutApp(r) || this.resolveDesktopShortcutApp(i);
    return o ? {
      app: o,
      label: n ? n.slice(0, 48) : o.name
    } : null;
  }
  async refreshDesktopItems() {
    const e = ++this.desktopRefreshSerial, t = await Tp(this, MS);
    if (e !== this.desktopRefreshSerial) return;
    const r = [], n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
    for (const o of t) {
      if (o.kind !== "file" || !o.name || o.name.startsWith(".") || i.has(o.path)) continue;
      i.add(o.path);
      const s = o.source === "terminal" ? "terminal" : "vfs";
      if (/\.desktop$/i.test(o.name)) {
        let l;
        try {
          l = await _o(this, o);
        } catch {
        }
        const c = this.resolveDesktopShortcut(o.name, l);
        if (c) {
          if (du.includes(c.app.id) || n.has(c.app.id)) continue;
          n.add(c.app.id), r.push({
            id: "desk:app:" + o.path,
            kind: "app",
            name: c.label,
            path: o.path,
            source: s,
            appId: c.app.id
          });
          continue;
        }
      }
      r.push({
        id: "desk:file:" + o.path,
        kind: "file",
        name: o.name,
        path: o.path,
        source: s,
        ...o.size ? { size: o.size } : {}
      });
    }
    e === this.desktopRefreshSerial && (r.sort((o, s) => o.name.localeCompare(s.name)), this.desktopVfsItems = r);
  }
  closeDesktopFile() {
    this.desktopFileView = null;
  }
  openTextEditor(e) {
    const t = ++this.editorRequestSerial;
    this.editorRequest = {
      ...e,
      id: t
    }, this.openApp("editor");
    const r = this.windows.find((n) => n.appId === "editor");
    r && this.setWindowTitle(r.id, e.name + " — Text Editor");
  }
  openFilesAt(e = "/home/hummingbird", t) {
    this.filesOpenRequest = {
      id: ++this.filesOpenSerial,
      path: e,
      selectName: t
    }, this.openApp("files");
  }
  systemFilesChanged() {
    this.systemFilesVersion += 1, this.refreshDesktopItems();
  }
  async readDesktopText(e) {
    try {
      return await _o(this, {
        key: "",
        name: e.name,
        kind: "file",
        path: e.path,
        source: e.source,
        backend: e.source
      });
    } catch {
      return null;
    }
  }
  async openDesktopItem(e) {
    if (this.lock.visible) return;
    if (e.kind === "app" && e.appId) {
      this.openApp(e.appId);
      return;
    }
    const t = e.name.toLowerCase(), r = {
      key: "",
      name: e.name,
      kind: "file",
      path: e.path,
      source: e.source,
      backend: e.source
    };
    if (t.endsWith(".hmng")) {
      try {
        const i = await Pa(this, r);
        await this.promptInstallHmng(new Uint8Array(await i.arrayBuffer()), e.name);
      } catch (i) {
        this.showToast("Could not install " + e.name + ": " + ii(i), "error");
      }
      return;
    }
    if (/\.html?$/i.test(t)) {
      const i = await this.readDesktopText(e);
      if (i === null) {
        this.showToast("Could not open " + e.name, "error");
        return;
      }
      const o = {
        id: e.id,
        name: e.name.replace(/\.html?$/i, "") || e.name,
        description: "HTML app from ~/Desktop",
        icon: "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M8 4h11l5 5v19H8z" fill="#dbe7f0" stroke="#4a6b85" stroke-width="2"/><path d="M19 4v6h5" fill="none" stroke="#4a6b85" stroke-width="2"/></svg>'),
        mark: "<>",
        category: "Utilities",
        runtime: "html",
        entry: "app/index.html",
        window: {
          width: 860,
          height: 600,
          minWidth: 320,
          minHeight: 240,
          resizable: !0
        },
        version: "1.0.0",
        permissions: [],
        grantedPermissions: [],
        source: "custom",
        favorite: !1,
        files: { "index.html": i },
        status: "installed"
      };
      this.virtualApps.set(o.id, o), this.openApp(o.id);
      return;
    }
    if (/\.(png|jpe?g|gif|webp|bmp|avif|ico|svg)$/i.test(t)) {
      const i = e.path.includes("/") && e.path.slice(0, e.path.lastIndexOf("/")) || "/", o = i.startsWith("/") ? i : "/" + i;
      this.openFilesAt(o, e.name);
      return;
    }
    const n = await this.readDesktopText(e);
    if (n === null) {
      this.showToast("Could not open " + e.name, "error");
      return;
    }
    this.openTextEditor({
      name: e.name,
      path: e.path,
      source: e.source,
      mime: St(e.name),
      content: n
    });
  }
  persistPrefs() {
    const e = this.activeAccount, t = {
      theme: this.prefs.theme,
      wallpaper: this.prefs.wallpaper,
      reduceMotion: this.prefs.reduceMotion,
      browserOpenMode: this.prefs.browserOpenMode,
      browserAutoOpenMode: this.prefs.browserAutoOpenMode,
      taskbarAutoHide: this.prefs.taskbarAutoHide,
      taskbarTransparency: this.prefs.taskbarTransparency,
      taskbarDefaultsRevision: 3,
      taskbarMode: this.prefs.taskbarMode,
      taskbarLiquidGlass: this.prefs.taskbarLiquidGlass,
      taskbarShowSeconds: this.prefs.taskbarShowSeconds,
      taskbarIconSize: this.prefs.taskbarIconSize,
      accentColor: this.prefs.accentColor,
      fontScale: this.prefs.fontScale,
      zoomLevel: this.prefs.zoomLevel,
      hummingbirdIcons: this.prefs.hummingbirdIcons,
      monochromeIcons: this.prefs.monochromeIcons,
      monochromeIconTint: this.prefs.monochromeIconTint,
      monochromeIconColor: this.prefs.monochromeIconColor,
      appCornerRadius: this.prefs.appCornerRadius,
      appCornerRevision: 4,
      appIconRadius: this.prefs.appIconRadius,
      appIconRevision: 2,
      appIconSize: this.prefs.appIconSize,
      desktopAppIds: [...this.prefs.desktopAppIds],
      pinnedAppIds: [...this.prefs.pinnedAppIds],
      clock24Hour: this.prefs.clock24Hour,
      showDesktopIcons: this.prefs.showDesktopIcons,
      animations: this.prefs.animations,
      virtualDiskGb: this.prefs.virtualDiskGb,
      userName: e?.name || this.prefs.userName || "",
      lockOnOpen: this.prefs.lockOnOpen,
      autoLockMinutes: this.prefs.autoLockMinutes,
      activeAccountId: this.activeAccountId,
      ...Object.keys(this.iconPositions).length ? { desktopIcons: Object.fromEntries(Object.entries(this.iconPositions).map(([r, n]) => [r, {
        x: n.x,
        y: n.y
      }])) } : {}
    };
    if (this.storage?.setAppState) this.storage.setAppState("prefs", t).catch((r) => console.error("[HummingOS] Preferences could not be saved", r));
    else try {
      localStorage.setItem("hummingos.desktop.prefs.v1", JSON.stringify(t));
    } catch {
    }
    try {
      localStorage.setItem("hummingos.launchMode", this.prefs.browserOpenMode);
    } catch {
    }
  }
  savePrefs() {
    if (this.persistPrefs(), this.clock?.time !== void 0) try {
      this.updateClock();
    } catch {
    }
  }
  setPref(e, t) {
    if (e === "zoomLevel") {
      this.setZoomLevel(Number(t));
      return;
    }
    this.prefs[e] = t, this.savePrefs();
  }
  setZoomLevel(e) {
    const t = Np.includes(Number(e)) ? Number(e) : 100;
    if (t === this.prefs.zoomLevel) return;
    const r = this.viewportWidth, n = this.viewportHeight;
    this.prefs.zoomLevel = t, this.fitWindows({
      oldWidth: r,
      oldHeight: n
    }), this.savePrefs();
  }
  fitWindows(e) {
    const t = this.viewportWidth, r = this.viewportHeight, n = e ? t / e.oldWidth : 1, i = e ? r / e.oldHeight : 1, o = Math.max(260, t - 8), s = Math.max(200, r - 50), l = (c) => {
      c.width = Math.max(260, Math.min(o, c.width)), c.height = Math.max(200, Math.min(s, c.height)), c.left = Math.max(4, Math.min(Math.max(4, t - c.width - 4), c.left)), c.top = Math.max(30, Math.min(Math.max(30, r - 48 - c.height), c.top));
    };
    for (const c of this.windows)
      c.maximized || (e && (c.left *= n, c.top *= i, c.width *= n, c.height *= i), l(c), c.restore && (e && (c.restore.left *= n, c.restore.top *= i, c.restore.width *= n, c.restore.height *= i), l(c.restore)));
  }
  resetPrefs() {
    const e = this.prefs.userName, t = this.activeAccountId, r = this.viewportWidth, n = this.viewportHeight;
    this.prefs = {
      ...gc(),
      userName: e,
      activeAccountId: t
    }, this.fitWindows({
      oldWidth: r,
      oldHeight: n
    }), this.savePrefs();
    for (const i of this.themeListeners) try {
      i(this.prefs.theme);
    } catch {
    }
  }
  setTheme(e) {
    this.prefs.theme = e, this.savePrefs();
    for (const t of this.themeListeners) try {
      t(e);
    } catch {
    }
    this.pushAppEvent("theme", { theme: e });
  }
  toggleTheme() {
    this.setTheme(this.prefs.theme === "light" ? "night" : "light");
  }
  setWallpaper(e) {
    this.prefs.wallpaper = tl(e).id, this.savePrefs();
  }
  setReduceMotion(e) {
    this.prefs.reduceMotion = !!e, this.savePrefs();
  }
  onThemeChange(e) {
    return this.themeListeners.add(e), () => this.themeListeners.delete(e);
  }
  pushAppEvent(e, t) {
    window.dispatchEvent(new CustomEvent("hummingos-system-event", { detail: {
      name: e,
      detail: t
    } }));
  }
  showToast(e, t = "info") {
    this.toast = {
      message: String(e || ""),
      visible: !0,
      tone: t
    }, this.toastTimer && clearTimeout(this.toastTimer), this.toastTimer = setTimeout(() => {
      this.toast = {
        ...this.toast,
        visible: !1
      };
    }, 2400);
  }
  notify(e, t = "") {
    const r = ++this.notificationSerial;
    this.notifications.push({
      id: r,
      title: String(e || "Notification"),
      body: String(t || ""),
      tone: "info"
    }), this.notifications.length > 4 && (this.notifications = this.notifications.slice(-4)), setTimeout(() => this.dismissNotification(r), 5200);
  }
  notifyResult(e, t, r) {
    const n = ++this.notificationSerial;
    this.notifications.push({
      id: n,
      title: e,
      body: t,
      tone: r
    }), this.notifications.length > 4 && (this.notifications = this.notifications.slice(-4)), setTimeout(() => this.dismissNotification(n), 6e3);
  }
  unlockDesktop() {
    this.lock = {
      visible: !1,
      reason: this.lock.reason,
      ask: !1,
      error: "",
      hint: "",
      attempts: 0,
      busy: !1
    }, this.signedIn = !!this.activeAccount, this.startupLock = !1, this.lastActivity = Date.now(), setTimeout(() => this.pushAppEvent("unlock", {}), 0);
  }
  requestSignIn() {
    this.closePanels(), this.lock = {
      ...this.lock,
      error: "",
      hint: "",
      attempts: 0,
      busy: !1
    }, this.signInPromptOpen = !0;
  }
  dismissNotification(e) {
    this.notifications = this.notifications.filter((t) => t.id !== e);
  }
  closePanels() {
    this.launcherOpen = !1, this.quickOpen = !1, this.dateOpen = !1, this.contextMenu.open = !1;
  }
  openAbout() {
    this.lock.visible || (this.closePanels(), this.aboutOpen = !0);
  }
  closeAbout() {
    this.aboutOpen = !1;
  }
  openIconContextMenu(e, t, r, n, i = "") {
    if (!this.lock.visible) {
      if (this.startupSignInRequired) {
        this.showToast("Sign in to use HummingOS");
        return;
      }
      this.launcherOpen = !1, this.quickOpen = !1, this.dateOpen = !1, this.contextMenu = {
        open: !0,
        x: r,
        y: n,
        appId: e,
        source: t,
        windowId: i || void 0
      };
    }
  }
  toggleLauncher(e) {
    if (this.lock.visible) return;
    if (this.startupSignInRequired) {
      this.showToast("Sign in to use HummingOS");
      return;
    }
    const t = typeof e == "boolean" ? e : !this.launcherOpen;
    t && !this.launcherOpen && (this.launcherCategory = "Favorites", this.launcherQuery = ""), this.launcherOpen = t, this.quickOpen = !1, this.dateOpen = !1, this.contextMenu.open = !1;
  }
  toggleQuick(e) {
    if (!this.lock.visible) {
      if (this.startupSignInRequired) {
        this.showToast("Sign in to use HummingOS");
        return;
      }
      this.quickOpen = typeof e == "boolean" ? e : !this.quickOpen, this.dateOpen = !1, this.launcherOpen = !1, this.contextMenu.open = !1;
    }
  }
  toggleDate(e) {
    if (!this.lock.visible) {
      if (this.startupSignInRequired) {
        this.showToast("Sign in to use HummingOS");
        return;
      }
      this.dateOpen = typeof e == "boolean" ? e : !this.dateOpen, this.quickOpen = !1, this.launcherOpen = !1, this.contextMenu.open = !1;
    }
  }
  openContextMenu(e, t) {
    if (!this.lock.visible) {
      if (this.startupSignInRequired) {
        this.showToast("Sign in to use HummingOS");
        return;
      }
      this.closePanels(), this.contextMenu = {
        open: !0,
        x: e,
        y: t
      };
    }
  }
  openAppFullscreen(e) {
    this.openApp(e);
    const t = this.windows.find((r) => r.appId === e);
    t && this.maximizeWindow(t.id);
  }
  unpinApp(e) {
    const t = this.prefs.pinnedAppIds.filter((r) => r !== e);
    t.length !== this.prefs.pinnedAppIds.length && (this.prefs.pinnedAppIds = t, this.savePrefs());
  }
  removeDesktopApp(e) {
    const t = this.prefs.desktopAppIds.filter((r) => r !== e);
    if (t.length !== this.prefs.desktopAppIds.length) {
      if (this.prefs.desktopAppIds = t, this.iconPositions[e]) {
        const { [e]: r, ...n } = this.iconPositions;
        this.iconPositions = n;
      }
      this.savePrefs();
    }
  }
  moveAppToTrash(e) {
    this.removeDesktopApp(e), this.unpinApp(e), this.closePanels();
    const t = this.appFor(e);
    this.showToast((t?.name || "App") + " moved to trash");
  }
  moveAppIcon(e, t, r, n = "") {
    if (this.closePanels(), t === "desktop") {
      const f = [...this.prefs.desktopAppIds], d = f.indexOf(e), m = d + r;
      if (d < 0 || m < 0 || m >= f.length) return;
      [f[d], f[m]] = [f[m], f[d]], this.prefs.desktopAppIds = f;
      const h = this.iconPositions[f[d]], p = this.iconPositions[f[m]];
      h && p && (this.iconPositions = {
        ...this.iconPositions,
        [f[d]]: {
          x: p.x,
          y: p.y
        },
        [f[m]]: {
          x: h.x,
          y: h.y
        }
      }), this.savePrefs();
      return;
    }
    const i = [...this.prefs.pinnedAppIds], o = i.indexOf(e);
    if (o >= 0) {
      const f = o + r;
      if (f < 0 || f >= i.length) return;
      [i[o], i[f]] = [i[f], i[o]], this.prefs.pinnedAppIds = i, this.savePrefs();
      return;
    }
    const s = this.windows.find((f) => f.id === n) || this.windows.find((f) => f.appId === e);
    if (!s) return;
    const l = [...this.windows], c = l.findIndex((f) => f.id === s.id), u = c + r;
    c < 0 || u < 0 || u >= l.length || ([l[c], l[u]] = [l[u], l[c]], this.windows = l);
  }
  openApp(e) {
    if (this.lock.visible) return;
    if (this.startupSignInRequired) {
      this.showToast("Sign in to use HummingOS");
      return;
    }
    const t = e === "computer" ? "files" : e === "appwriter" ? "appstudio" : e, r = this.windows.find((h) => h.appId === t);
    if (r) {
      this.focusWindow(r.id), this.closePanels();
      return;
    }
    const n = this.appFor(t);
    if (!n) {
      this.showToast("Application not found: " + e, "error");
      return;
    }
    this.closePanels();
    const i = this.viewportWidth, o = this.viewportHeight, s = Math.max(300, i - 28), l = Math.max(220, o - 100), c = Math.min(n.window.width || 760, s), u = Math.min(n.window.height || 540, l), f = this.windows.length % 5 * 14, d = Math.max(44, Math.min(o - u - 65, (o - u - 44) / 2 + 34 + f)), m = {
      id: "w" + ++this.serial,
      appId: n.id,
      title: n.name,
      left: Math.max(10, (i - c) / 2 + f),
      top: d,
      width: c,
      height: u,
      minimized: !1,
      maximized: !1,
      z: ++this.topZ
    };
    this.windows = [...this.windows, m], this.focusedId = m.id, this.ensureBuiltinStyles(n);
  }
  ensureBuiltinStyles(e) {
    if (e.runtime !== "builtin" || !e.component) return Promise.resolve();
    const t = OS[e.component];
    if (!t) return Promise.resolve();
    const r = "hummingos-app-style-" + e.component;
    if (document.getElementById(r)) return Promise.resolve();
    const n = this.stylePromises.get(r);
    if (n) return n;
    const i = (async () => {
      try {
        const o = await fetch(`./assets/apps/${t}/index.html?v=${encodeURIComponent(this.version)}`, { cache: "no-cache" });
        if (!o.ok) return;
        const s = await o.text(), l = new DOMParser().parseFromString(s, "text/html"), c = Array.from(l.querySelectorAll("style")).map((f) => f.textContent || "").join(`
`);
        if (!c.trim()) return;
        const u = document.createElement("style");
        u.id = r, u.textContent = c, document.head.append(u);
      } catch {
      }
    })();
    return this.stylePromises.set(r, i), i;
  }
  focusWindow(e) {
    if (!e) return;
    const t = this.windows.find((r) => r.id === e);
    t && (this.focusedId = t.id, t.minimized && (t.minimized = !1), t.z = ++this.topZ);
  }
  minimizeWindow(e) {
    const t = this.windows.find((n) => n.id === e);
    if (!t) return;
    t.minimized = !0, this.focusedId === e && (this.focusedId = null);
    const r = this.windows.filter((n) => !n.minimized).sort((n, i) => i.z - n.z)[0];
    r && this.focusWindow(r.id);
  }
  maximizeWindow(e) {
    const t = this.windows.find((r) => r.id === e);
    t && (t.maximized || (t.restore = {
      left: t.left,
      top: t.top,
      width: t.width,
      height: t.height
    }, t.maximized = !0), this.focusWindow(e));
  }
  restoreWindow(e) {
    const t = this.windows.find((r) => r.id === e);
    t && (t.maximized && (t.maximized = !1, t.restore && (t.left = t.restore.left, t.top = t.restore.top, t.width = t.restore.width, t.height = t.restore.height)), this.focusWindow(e));
  }
  toggleMaximize(e) {
    const t = this.windows.find((r) => r.id === e);
    t && (t.maximized ? this.restoreWindow(e) : this.maximizeWindow(e));
  }
  closeWindow(e) {
    this.windows = this.windows.filter((r) => r.id !== e), this.focusedId === e && (this.focusedId = null);
    const t = this.windows.filter((r) => !r.minimized).sort((r, n) => n.z - r.z)[0];
    t && this.focusWindow(t.id);
  }
  toggleTaskbarWindow(e) {
    const t = this.windows.find((r) => r.id === e);
    t && (t.id === this.focusedId && !t.minimized ? this.minimizeWindow(e) : this.focusWindow(e));
  }
  moveWindow(e, t, r) {
    const n = this.windows.find((i) => i.id === e);
    !n || n.maximized || (n.left = Math.max(0, Math.min(this.viewportWidth - 130, t)), n.top = Math.max(34, Math.min(this.viewportHeight - 100, r)));
  }
  resizeWindow(e, t, r) {
    const n = this.windows.find((i) => i.id === e);
    !n || n.maximized || (n.width = Math.max(260, Math.min(Math.max(260, this.viewportWidth - 8), t)), n.height = Math.max(200, Math.min(Math.max(200, this.viewportHeight - 48), r)));
  }
  resizeWindowBy(e, t, r) {
    const n = this.windows.find((i) => i.id === e);
    n && this.resizeWindow(e, n.width + (Number(t) || 0), n.height + (Number(r) || 0));
  }
  setWindowTitle(e, t) {
    const r = this.windows.find((i) => i.id === e);
    if (!r) return;
    const n = String(t || "").replace(/\s+/g, " ").trim().slice(0, 80);
    n && (r.title = n);
  }
  saveIconPositions(e) {
    this.iconPositions = { ...e }, this.savePrefs();
  }
  addDesktopApp(e, t) {
    this.appFor(e) && (this.prefs.desktopAppIds.includes(e) || (this.prefs.desktopAppIds = [...this.prefs.desktopAppIds, e]), t && (this.iconPositions = {
      ...this.iconPositions,
      [e]: {
        x: Math.round(t.x),
        y: Math.round(t.y)
      }
    }), this.savePrefs());
  }
  pinApp(e) {
    this.appFor(e) && (this.prefs.pinnedAppIds.includes(e) || (this.prefs.pinnedAppIds = [...this.prefs.pinnedAppIds, e], this.savePrefs()));
  }
  reorderPinnedApps(e, t = !0) {
    const r = [];
    for (const i of e) this.appFor(i) && !r.includes(i) && r.push(i);
    const n = this.prefs.pinnedAppIds;
    r.length === n.length && r.every((i, o) => n[o] === i) || (this.prefs.pinnedAppIds = r, t && this.savePrefs());
  }
  async lockDesktop(e = "signin") {
    this.lock.visible || (this.closePanels(), this.lock = {
      visible: !0,
      reason: e,
      ask: !1,
      error: "",
      hint: "",
      attempts: 0,
      busy: !1
    }, this.startupLock = e === "startup", this.prefs.activeAccountId = this.activeAccountId, setTimeout(() => this.pushAppEvent("lock", { reason: e }), 0));
  }
  logout() {
    this.closePanels(), this.lockDesktop("lock");
  }
  switchAccount() {
    this.closePanels(), this.lockDesktop("signin");
  }
  async signIn(e, t = "", r = "", n = "") {
    if (this.lock.busy) return;
    const i = String(e || "").replace(/\s+/g, " ").trim().slice(0, 40);
    if (!i) {
      this.lock.error = "Enter a user name to sign in.";
      return;
    }
    const o = this.accountService.findByName(i);
    if (o && this.accountService.hasPassword(o)) {
      await this.signInAccount(o.id, t);
      return;
    }
    if (!t) {
      this.lock.error = o ? "Create a password for this account to sign in." : "Enter a password.";
      return;
    }
    if (t !== r) {
      this.lock.error = "The passwords do not match.";
      return;
    }
    this.lock.busy = !0;
    try {
      const s = o || await this.accountService.ensure(i), l = await this.accountService.setPassword(s.id, t, n);
      this.accounts = this.accountService.list(), this.activeAccountId = l.id, this.prefs.userName = l.name, this.prefs.activeAccountId = l.id, this.savePrefs(), this.finishSignIn(l);
    } catch (s) {
      this.lock.error = ii(s);
    } finally {
      this.lock.busy = !1;
    }
  }
  async signInAccount(e, t = "") {
    const r = this.accountService.get(e);
    if (!r) {
      this.lock.error = "That account is no longer available.";
      return;
    }
    if (!this.accountService.hasPassword(r)) {
      this.lock.error = "Set a password for this account to sign in.";
      return;
    }
    if (!t) {
      this.lock.error = "Enter your password.";
      return;
    }
    if (!this.accountService.verifyPassword(r, t)) {
      const n = (this.lock.attempts || 0) + 1;
      this.lock.attempts = n, this.lock.error = "Wrong password. Try again.", this.lock.hint = n >= 3 && r.passwordHint ? r.passwordHint : "";
      return;
    }
    this.activeAccountId = r.id, this.prefs.userName = r.name, this.prefs.activeAccountId = r.id, this.savePrefs(), this.finishSignIn(r);
  }
  finishSignIn(e) {
    const t = this.lock.reason;
    this.lock = {
      ...this.lock,
      error: "",
      hint: "",
      attempts: 0,
      busy: !1
    }, this.signedIn = !0, this.signInRequired = !1, this.startupLock = !1, this.signInPromptOpen = !1, this.unlockDesktop(), this.showToast(t === "lock" ? "Welcome back, " + e.name : "Signed in as " + e.name);
  }
  finishSignInAsk(e) {
    this.prefs.lockOnOpen = !!e, this.savePrefs(), this.unlockDesktop();
  }
  async updateAvatar(e, t) {
    if (!this.accountService.get(e)) throw new Error("Sign in or create the account first.");
    const r = await _w(t);
    await this.accountService.setAvatar(e, r.dataUrl), this.accounts = this.accountService.list(), this.showToast("Profile picture saved");
  }
  async removeAvatar(e) {
    await this.accountService.clearAvatar(e), this.accounts = this.accountService.list(), this.showToast("Profile picture removed");
  }
  setAutoLockMinutes(e) {
    this.prefs.autoLockMinutes = [
      0,
      1,
      5,
      15,
      30
    ].includes(Number(e)) ? Number(e) : 0, this.savePrefs(), this.lastActivity = Date.now();
  }
  setLockOnOpen(e) {
    this.prefs.lockOnOpen = !!e, this.savePrefs();
  }
  noteActivity() {
    this.lastActivity = Date.now();
  }
  startAutoLock() {
    this.autoLockTimer || (this.autoLockTimer = setInterval(() => {
      const e = Number(this.prefs.autoLockMinutes) || 0;
      e <= 0 || this.lock.visible || this.destroyed || Date.now() - this.lastActivity >= e * 6e4 && (this.lastActivity = Date.now(), this.lockDesktop("lock"));
    }, 15e3));
  }
  updateClock() {
    const e = /* @__PURE__ */ new Date(), t = {
      hour: "2-digit",
      minute: "2-digit",
      hour12: !this.prefs.clock24Hour
    };
    this.prefs.taskbarShowSeconds && (t.second = "2-digit"), this.clock = {
      time: new Intl.DateTimeFormat(void 0, t).format(e),
      date: new Intl.DateTimeFormat(void 0, {
        weekday: "short",
        month: "short",
        day: "numeric"
      }).format(e)
    };
  }
  startClock() {
    this.updateClock(), !this.clockTimer && (this.clockTimer = setInterval(() => this.updateClock(), 1e3));
  }
  returnToStartup() {
    this.closePanels(), this.onExit();
  }
  async installHtmlText(e, t = "index.html") {
    try {
      const r = ((new DOMParser().parseFromString(e, "text/html").querySelector("title")?.textContent || "").replace(/\s+/g, " ").trim() || t.replace(/\.html?$/i, "") || "HTML app").slice(0, 50), n = await this.installer.installHtml({
        name: r,
        description: "Imported HTML application",
        html: e,
        category: "Utilities",
        files: { "index.html": e }
      }, { source: "custom" });
      return await this.refreshApps(), this.showToast("Installed " + n.name), n;
    } catch (r) {
      return this.showToast("Could not import HTML app: " + ii(r), "error"), null;
    }
  }
  async promptInstallHmng(e, t = "application.hmng") {
    try {
      const r = await this.installer.inspectHmng(e), n = r.manifest, i = !!r.existing, o = i ? r.updateAddsPermissions : n.permissions;
      if (!o.length) {
        const s = i ? r.existing?.grantedPermissions || [] : n.permissions, l = await this.installer.installHmng(e, {
          permissions: s,
          fileName: t
        });
        return await this.refreshApps(), this.showToast((i ? "Updated " : "Installed ") + l.name), {
          installed: !0,
          id: l.id,
          name: l.name
        };
      }
      return await new Promise((s) => {
        this.installPrompt = {
          manifest: n,
          inspection: r,
          bytes: e,
          fileName: t,
          requested: n.permissions,
          selected: o.slice(),
          updating: i,
          resolve: s
        };
      });
    } catch (r) {
      const n = ii(r);
      return this.showToast("Install failed: " + n, "error"), {
        installed: !1,
        error: n
      };
    }
  }
  toggleInstallPermission(e) {
    const t = this.installPrompt;
    t && (t.selected.includes(e) ? t.selected = t.selected.filter((r) => r !== e) : t.selected = [...t.selected, e]);
  }
  async confirmInstallPrompt() {
    const e = this.installPrompt;
    if (e) {
      this.installPrompt = null;
      try {
        const t = e.updating ? e.inspection.existing?.grantedPermissions || [] : [], r = e.manifest.permissions.filter((i) => t.includes(i) || e.selected.includes(i)), n = await this.installer.installHmng(e.bytes, {
          permissions: r,
          fileName: e.fileName
        });
        await this.refreshApps(), this.showToast((e.updating ? "Updated " : "Installed ") + n.name), e.resolve({
          installed: !0,
          id: n.id,
          name: n.name
        });
      } catch (t) {
        const r = ii(t);
        this.showToast("Install failed: " + r, "error"), e.resolve({
          installed: !1,
          error: r
        });
      }
    }
  }
  cancelInstallPrompt() {
    const e = this.installPrompt;
    e && (this.installPrompt = null, e.resolve({
      installed: !1,
      error: "Installation cancelled."
    }));
  }
  confirm(e) {
    return new Promise((t) => {
      this.confirmPrompt = {
        title: e.title,
        message: e.message,
        confirmLabel: e.confirmLabel || "OK",
        danger: !!e.danger,
        resolve: t
      };
    });
  }
  resolveConfirm(e) {
    const t = this.confirmPrompt;
    this.confirmPrompt = null, t?.resolve(e);
  }
  async setAppPermissions(e, t) {
    try {
      await this.installer.updatePermissions(e, t), await this.refreshApps(), this.showToast("Permissions updated");
    } catch (r) {
      this.showToast(ii(r), "error");
    }
  }
  async uninstallApp(e) {
    const t = this.appFor(e);
    if (!(!t || t.source === "builtin") && await this.confirm({
      title: "Uninstall " + t.name + "?",
      message: "This removes the application package and its private storage. Workspace files stay in Files.",
      confirmLabel: "Uninstall",
      danger: !0
    }))
      try {
        const r = this.windows.find((n) => n.appId === e);
        r && this.closeWindow(r.id), await this.installer.uninstall(e), await this.refreshApps(), this.showToast("Uninstalled " + t.name);
      } catch (r) {
        this.showToast(ii(r), "error");
      }
  }
  async verifyPackage(e) {
    try {
      const t = await Vi(e);
      return {
        ok: !0,
        message: t.manifest.name + " " + t.manifest.version + " is a valid HMNG package."
      };
    } catch (t) {
      return {
        ok: !1,
        message: ii(t)
      };
    }
  }
  createHostBridge(e, t, r) {
    return Z1({
      app: {
        id: e.id,
        name: e.name,
        version: e.version
      },
      permissions: t,
      storage: this.storage,
      theme: () => this.prefs.theme,
      onThemeChange: (n) => this.onThemeChange(n),
      notify: (n, i) => this.notify(n, i),
      download: (n, i) => this.downloadBlob(n, i),
      openApp: (n) => this.openApp(n),
      account: async () => {
        const n = this.activeAccount;
        return n ? {
          displayName: n.name,
          ...n.avatar ? { avatarDataUrl: n.avatar } : {}
        } : null;
      },
      messages: {
        send: (n, i) => this.sendAppMessage(e.id, n, i),
        subscribe: (n) => this.subscribeMessages(e.id, n)
      },
      window: {
        setTitle: (n) => this.setWindowTitle(r, n),
        minimize: () => this.minimizeWindow(r),
        maximize: () => this.maximizeWindow(r),
        restore: () => this.restoreWindow(r),
        close: () => this.closeWindow(r),
        resize: (n, i) => this.resizeWindow(r, n || 0, i || 0)
      }
    });
  }
  resolveSharedModule = async (e) => {
    if (e !== "@hummingos/react") return null;
    const t = this.sharedModules.get(e);
    if (t) return t;
    const r = (async () => {
      try {
        const n = this.storage;
        if (n?.getCachedAsset) try {
          const s = await (await n.getCachedAsset("assets/platform/react.js", this.version)).text();
          if (s) return "data:text/javascript;charset=utf-8;base64," + ed(new TextEncoder().encode(s));
        } catch {
        }
        const i = await fetch(`./assets/platform/react.js?v=${encodeURIComponent(this.version)}`, { cache: "force-cache" });
        if (!i.ok) throw new Error("HTTP " + i.status);
        const o = await i.text();
        return "data:text/javascript;charset=utf-8;base64," + ed(new TextEncoder().encode(o));
      } catch (n) {
        return console.error("[HummingOS] Shared module could not be loaded: " + e, n), this.sharedModules.delete(e), null;
      }
    })();
    return this.sharedModules.set(e, r), r;
  };
  sendAppMessage(e, t, r) {
    const n = this.messageSubscribers.get(t);
    if (n)
      for (const i of n) try {
        i(e, r);
      } catch {
      }
  }
  subscribeMessages(e, t) {
    return this.messageSubscribers.has(e) || this.messageSubscribers.set(e, /* @__PURE__ */ new Set()), this.messageSubscribers.get(e).add(t), () => {
      const r = this.messageSubscribers.get(e);
      r && (r.delete(t), r.size || this.messageSubscribers.delete(e));
    };
  }
  downloadBlob(e, t) {
    const r = URL.createObjectURL(t), n = document.createElement("a");
    n.href = r, n.download = String(e || "download"), document.body.append(n), n.click(), n.remove(), setTimeout(() => URL.revokeObjectURL(r), 1500);
  }
  downloadBytes(e, t, r = "application/octet-stream") {
    this.downloadBlob(e, new Blob([t], { type: r }));
  }
  readLocal(e, t) {
    try {
      const r = localStorage.getItem(e);
      return r === null ? t : JSON.parse(r);
    } catch {
      return t;
    }
  }
  writeLocal(e, t) {
    try {
      return localStorage.setItem(e, JSON.stringify(t)), e === PS && this.refreshDesktopItems(), !0;
    } catch {
      return !1;
    }
  }
  async createWorkspaceFile(e, t = "") {
    let r;
    return this.storage && "createFile" in this.storage ? r = await this.storage.createFile(e, t) : r = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      name: e,
      mime: "text/plain",
      size: t.length,
      updated: Date.now()
    }, r.content = t, this.files = [r, ...this.files], r;
  }
  async saveWorkspaceFile(e) {
    const t = {
      ...e,
      updated: Date.now()
    };
    let r = {};
    this.storage && "writeFile" in this.storage && (r = await this.storage.writeFile(t));
    const n = {
      ...t,
      ...r,
      content: e.content
    };
    return this.files = this.files.map((i) => i.id === e.id ? {
      ...i,
      ...n
    } : i), n;
  }
  async deleteWorkspaceFile(e) {
    this.files = this.files.filter((t) => t.id !== e), this.storage && "deleteFile" in this.storage && await this.storage.deleteFile(e);
  }
  async importWorkspaceFile(e) {
    if (e.size > 26214400) throw new Error(e.name + " is larger than the 25 MB import limit.");
    let t;
    return this.storage && "importFile" in this.storage ? t = await this.storage.importFile(e) : t = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      name: e.name,
      mime: e.type || "text/plain",
      size: e.size,
      updated: Date.now()
    }, (e.type.startsWith("text/") || /\.(txt|md|json|html?|css|js|csv|xml)$/i.test(e.name)) && (t.content = await e.text()), this.files = [t, ...this.files], t;
  }
  async searchWorkspace(e) {
    if (!e.trim()) return this.files;
    if (this.storage && "searchFiles" in this.storage) try {
      return await this.storage.searchFiles(e);
    } catch {
    }
    const t = e.trim().toLowerCase();
    return this.files.filter((r) => r.name.toLowerCase().includes(t));
  }
  async readWorkspaceContent(e) {
    const t = this.files.find((r) => r.id === e);
    if (t && typeof t.content == "string") return t.content;
    if (this.storage && "readFile" in this.storage) {
      const r = await this.storage.readFile(e);
      return typeof r == "string" ? r : await r.text();
    }
    return "";
  }
  destroy() {
    this.destroyed = !0, this.autoLockTimer && clearInterval(this.autoLockTimer), this.clockTimer && clearInterval(this.clockTimer), this.toastTimer && clearTimeout(this.toastTimer), this.themeListeners.clear(), this.messageSubscribers.clear();
  }
}, wu = /* @__PURE__ */ new Map();
function DS(e, t) {
  wu.set(e, t);
}
function RS(e) {
  wu.delete(e);
}
function Go(e) {
  return e ? wu.get(e) : void 0;
}
var LS = /* @__PURE__ */ j('<header class="os-topbar"><div class="os-top-left"><div class="os-brand"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/><span>HummingOS</span></div> <button class="os-top-button">Activities</button> <span class="os-top-separator"></span> <span class="os-workspace-label">Desktop</span></div> <div class="os-top-right"><button class="os-top-button os-status"><span>◖◗</span> <span> </span></button> <button class="os-clock" aria-label="Quick settings and clock"><strong> </strong> <small> </small></button></div></header>');
function FS(e, t) {
  Ot(t, !0);
  var r = LS(), n = A(r), i = v(A(n), 2);
  pn(4), x(n);
  var o = v(n, 2), s = A(o), l = v(A(s), 2), c = D(l, !0);
  x(s);
  var u = v(s, 2), f = A(u), d = D(f, !0), m = v(f, 2), h = D(m, !0);
  x(u), x(o), x(r), U(() => {
    R(c, t.controller.networkInfo.protocol), R(d, t.controller.clock.time), R(h, t.controller.clock.date);
  }), M("click", i, () => t.controller.toggleLauncher()), M("click", s, () => t.controller.requestSignIn()), M("click", u, () => t.controller.toggleQuick()), N(e, r), Pt();
}
rr(["click"]);
var jS = /* @__PURE__ */ j('<img class="os-app-icon-img" alt="" draggable="false"/>');
function to(e, t) {
  Ot(t, !0);
  let r = Qn(t, "hummingbird", 3, !1), n = /* @__PURE__ */ W(!1);
  const i = /* @__PURE__ */ ve(() => (r() && !a(n) ? Ea(t.app, !0) : "") || Ea(t.app, !1) || _p(t.app));
  dr(() => {
    r() || b(n, !1);
  });
  function o() {
    r() && !a(n) && b(n, !0);
  }
  var s = Xr(), l = Tt(s), c = (u) => {
    var f = jS();
    U(() => X(f, "src", a(i))), sr("error", f, o), co(f), N(u, f);
  };
  se(l, (u) => {
    a(i) && u(c);
  }), N(e, s), Pt();
}
function rl() {
  const e = document.querySelector("#os-workspace");
  return e ? {
    width: e.clientWidth,
    height: e.clientHeight
  } : {
    width: window.innerWidth,
    height: Math.max(200, window.innerHeight - 44)
  };
}
function Ki(e, t, r = 70, n = 76) {
  const i = rl(), o = 4, s = Math.max(o, i.width - r - o), l = Math.max(o, i.height - n - o);
  return {
    x: Math.round(Math.max(o, Math.min(s, e))),
    y: Math.round(Math.max(o, Math.min(l, t)))
  };
}
function Dp(e, t) {
  const r = rl(), n = 70, i = 76, o = Math.max(1, Math.floor((r.width - 28 + 8) / 78)), s = Math.max(1, Math.floor((r.height - 28 + 8) / 84)), l = {};
  return e.forEach((c, u) => {
    let f = 14, d = 14;
    t === "right" ? (f = r.width - 14 - n - Math.floor(u / s) * 78, d = 14 + u % s * 84) : t === "left" ? (f = 14 + Math.floor(u / s) * 78, d = 14 + u % s * 84) : (f = 14 + u % o * 78, d = 14 + Math.floor(u / o) * 84), l[c] = Ki(f, d, n, i);
  }), l;
}
function HS(e, t) {
  const r = {}, n = [], i = [];
  for (const d of e) {
    const m = t?.[d];
    if (m && Number.isFinite(Number(m.x)) && Number.isFinite(Number(m.y))) {
      const h = Ki(Number(m.x), Number(m.y));
      r[d] = h, n.push(h);
    } else i.push(d);
  }
  if (!Object.keys(r).length) return Dp(e, "left");
  if (!i.length) return r;
  const o = rl(), s = 78, l = 84, c = Math.max(1, Math.floor((o.width - 28 + 8) / s)), u = Math.max(1, Math.floor((o.height - 28 + 8) / l)), f = (d, m) => n.some((h) => Math.abs(h.x - d) < 70 * 0.7 && Math.abs(h.y - m) < 76 * 0.7);
  for (const d of i) {
    let m = null;
    for (let w = 0; w < 3 && !m; w++) for (let g = 0; g < c * u; g++) {
      let S = 0, T = 0;
      w === 0 ? (S = Math.floor(g / u), T = g % u) : w === 1 ? (T = Math.floor(g / c), S = g % c) : (S = (Math.floor(g / u) + 1) % c, T = g % u);
      const k = 14 + S * s, y = 14 + T * l;
      if (!(k + 70 > o.width || y + 76 > o.height) && !f(k, y)) {
        m = {
          x: k,
          y
        };
        break;
      }
    }
    const h = m || Ki(14 + c * s, 14), p = Ki(h.x, h.y);
    r[d] = p, n.push(p);
  }
  return r;
}
var $S = /* @__PURE__ */ j('<button><span class="os-app-icon"><!></span> <small> </small></button>'), BS = /* @__PURE__ */ j('<img class="os-desktop-file-image" alt="" draggable="false"/>'), WS = /* @__PURE__ */ j('<button><span class="os-app-icon os-desktop-vfs-icon"><!></span> <small> </small></button>'), US = /* @__PURE__ */ j('<div class="os-desktop-icons"><!> <!></div>');
function qS(e, t) {
  Ot(t, !0);
  const r = /* @__PURE__ */ ve(() => t.controller.desktopIconIds);
  let n = /* @__PURE__ */ W(null), i = /* @__PURE__ */ W(je({})), o = /* @__PURE__ */ W(null), s = null, l = null, c;
  function u(y, _) {
    return a(r).every((E) => y[E] && _[E] && y[E].x === _[E].x && y[E].y === _[E].y);
  }
  dr(() => {
    const y = HS(a(r), t.controller.iconPositions);
    u(y, Ti(() => a(i))) || b(i, y, !0);
  }), dr(() => {
    t.controller.prefs.zoomLevel, requestAnimationFrame(() => {
      a(o) || g();
    });
  });
  function f(y) {
    b(i, y, !0), t.controller.saveIconPositions(y);
  }
  function d(y, _) {
    if (y.button !== 0) return;
    y.stopPropagation();
    const E = a(i)[_] || {
      x: 16,
      y: 16
    };
    b(o, {
      id: _,
      pointerId: y.pointerId,
      startX: y.clientX,
      startY: y.clientY,
      originX: E.x,
      originY: E.y,
      moved: !1
    }, !0), b(n, _, !0);
    try {
      y.currentTarget.setPointerCapture(y.pointerId);
    } catch {
    }
  }
  function m(y) {
    if (!a(o) || y.pointerId !== a(o).pointerId) return;
    const _ = t.controller.uiScale || 1, E = (y.clientX - a(o).startX) / _, I = (y.clientY - a(o).startY) / _;
    if (!a(o).moved && Math.hypot(E, I) < 5) return;
    a(o).moved || b(o, {
      ...a(o),
      moved: !0
    }, !0), y.preventDefault();
    const C = Ki(a(o).originX + E, a(o).originY + I, 70, 76);
    b(i, {
      ...a(i),
      [a(o).id]: C
    }, !0);
  }
  function h(y) {
    if (!a(o) || y.pointerId !== a(o).pointerId) return;
    const _ = a(o);
    b(o, null), b(n, null);
    try {
      y.currentTarget.releasePointerCapture(y.pointerId);
    } catch {
    }
    _.moved && (f({ ...a(i) }), s = _.id, l && clearTimeout(l), l = setTimeout(() => {
      s = null;
    }, 450));
  }
  function p(y, _, E = !1) {
    if (s === _) {
      y.preventDefault(), y.stopPropagation(), s = null, l && (clearTimeout(l), l = null);
      return;
    }
    if (E) {
      const I = t.controller.desktopVfsItems.find((C) => C.id === _);
      I && t.controller.openDesktopItem(I);
      return;
    }
    t.controller.openApp(_);
  }
  function w(y, _) {
    y.preventDefault(), y.stopPropagation();
    const E = document.querySelector("#os-workspace")?.getBoundingClientRect(), I = t.controller.uiScale || 1;
    t.controller.openIconContextMenu(_, "desktop", E ? (y.clientX - E.left) / I : y.clientX, E ? (y.clientY - E.top) / I : y.clientY);
  }
  function g() {
    const y = {};
    for (const _ of a(r)) {
      const E = a(i)[_] || {
        x: 16,
        y: 16
      };
      y[_] = Ki(E.x, E.y, 70, 76);
    }
    u(y, a(i)) || f(y);
  }
  Ar(() => {
    window.addEventListener("resize", g);
  }), Oi(() => {
    window.removeEventListener("resize", g), l && clearTimeout(l);
  });
  var S = US(), T = A(S);
  et(T, 17, () => t.controller.desktopApps, (y) => y.id, (y, _) => {
    const E = /* @__PURE__ */ ve(() => a(i)[a(_).id] || {
      x: 16,
      y: 16
    });
    var I = $S();
    let C;
    var z = A(I), B = A(z);
    to(B, {
      get app() {
        return a(_);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), x(z);
    var Z = v(z, 2), le = D(Z, !0);
    x(I), U(() => {
      C = Ge(I, 1, "os-desktop-icon", null, C, { dragging: a(n) === a(_).id }), X(I, "data-desktop-app", a(_).id), Yn(I, `left:${a(E).x}px;top:${a(E).y}px`), X(I, "aria-label", a(_).name), X(z, "data-app-icon", a(_).id), R(le, a(_).name);
    }), M("pointerdown", I, (te) => d(te, a(_).id)), M("pointermove", I, m), M("pointerup", I, h), sr("pointercancel", I, h), sr("dragstart", I, (te) => te.preventDefault()), M("click", I, (te) => p(te, a(_).id)), M("contextmenu", I, (te) => w(te, a(_).id)), N(y, I);
  });
  var k = v(T, 2);
  et(k, 17, () => t.controller.desktopVfsItems, (y) => y.id, (y, _) => {
    const E = /* @__PURE__ */ ve(() => a(i)[a(_).id] || {
      x: 16,
      y: 16
    }), I = /* @__PURE__ */ ve(() => a(_).kind === "app" ? t.controller.appFor(a(_).appId || "") : void 0);
    var C = WS();
    let z;
    var B = A(C), Z = A(B), le = (ue) => {
      to(ue, {
        get app() {
          return a(I);
        },
        get hummingbird() {
          return t.controller.prefs.hummingbirdIcons;
        }
      });
    }, te = (ue) => {
      var xe = BS();
      U((Oe) => X(xe, "src", Oe), [() => Bi(a(_).name)]), N(ue, xe);
    };
    se(Z, (ue) => {
      a(I) ? ue(le) : ue(te, -1);
    }), x(B);
    var q = v(B, 2), ge = D(q, !0);
    x(C), U(() => {
      z = Ge(C, 1, "os-desktop-icon", null, z, { dragging: a(n) === a(_).id }), X(C, "data-desktop-file", a(_).path), X(C, "data-desktop-kind", a(_).kind), Yn(C, `left:${a(E).x}px;top:${a(E).y}px`), X(C, "aria-label", a(_).name), X(B, "data-app-icon", a(_).kind === "app" ? a(_).appId : a(_).id), R(ge, a(_).name);
    }), M("pointerdown", C, (ue) => d(ue, a(_).id)), M("pointermove", C, m), M("pointerup", C, h), sr("pointercancel", C, h), sr("dragstart", C, (ue) => ue.preventDefault()), M("click", C, (ue) => p(ue, a(_).id, !0)), N(y, C);
  }), x(S), gt(S, (y) => c = y, () => c), N(e, S), Pt();
}
rr([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "contextmenu"
]);
var ZS = /* @__PURE__ */ j('<iframe class="hummingweb-app-frame" title="HummingWeb Browser" loading="eager" allow="fullscreen; autoplay; clipboard-read; clipboard-write"></iframe>');
function GS(e, t) {
  Ot(t, !0);
  let r;
  const n = "hummingweb-20261223-2";
  function i(u, ...f) {
    try {
      const d = r?.contentWindow;
      if (d && typeof d[u] == "function")
        return d[u](...f), !0;
    } catch {
    }
    try {
      r?.contentWindow?.postMessage({
        type: "hummingos-browser-command",
        action: u,
        detail: f[0]
      }, location.origin);
    } catch {
    }
    return !1;
  }
  const o = {
    newTab: () => i("HummingWebOpenTab", ""),
    reopenTab: () => i("HummingWebReopenClosedTab"),
    closeTab: () => i("HummingWebCloseActiveTab"),
    focusAddress: () => i("HummingWebFocusAddress"),
    bookmark: () => i("HummingWebBookmark"),
    history: () => i("HummingWebHistory"),
    back: () => i("HummingWebGoBack"),
    forward: () => i("HummingWebGoForward"),
    reload: () => i("HummingWebReload"),
    cycle: (u) => i("HummingWebCycleTab", u)
  };
  function s() {
    try {
      r?.contentWindow?.postMessage?.({
        type: "hummingos-theme",
        theme: t.controller.prefs.theme
      }, location.origin);
    } catch {
    }
  }
  function l(u) {
    if (u.source !== r?.contentWindow) return;
    const f = u.data;
    !f || typeof f != "object" || (f.type === "humming-extension-log" && console.debug("[HummingWeb extension]", f), f.type === "hummingos-theme-request" && s(), f.type === "hummingos-browser-focus" && t.controller.focusWindow(t.win.id), f.type === "hummingos-browser-close-window" && t.controller.closeWindow(t.win.id));
  }
  dr(() => {
    t.controller.prefs.theme, s();
  }), Ar(() => {
    DS(t.win.id, o), window.addEventListener("message", l);
  }), Oi(() => {
    RS(t.win.id), window.removeEventListener("message", l);
    try {
      r && (r.src = "about:blank");
    } catch {
    }
  });
  var c = ZS();
  X(c, "src", `./assets/apps/HummingWeb/index.html?v=${n}`), gt(c, (u) => r = u, () => r), sr("load", c, s), co(c), N(e, c), Pt();
}
var VS = /* @__PURE__ */ j('<span class="files-crumb-sep">›</span>'), KS = /* @__PURE__ */ j('<!> <button type="button" class="files-crumb"> </button>', 1), JS = /* @__PURE__ */ j('<button type="button" class="files-nav" data-files-up="" title="Up one folder">↑</button> <div class="files-pathbar" aria-label="Current folder"></div>', 1), YS = /* @__PURE__ */ j('<strong class="files-view-title"> </strong>'), XS = /* @__PURE__ */ j('<input class="files-filter" type="search" placeholder="Find in folder" aria-label="Find in folder"/> <button type="button" data-files-new-file="">+ File</button> <button type="button" data-files-new-folder="">+ Folder</button> <button type="button" data-files-import="">Import</button> <input type="file" multiple="" hidden=""/>', 1), QS = /* @__PURE__ */ j('<div class="files-create-bar"><span> <b> </b></span> <input data-files-create-input="" type="text"/> <button type="button" class="editor-save" data-files-create-confirm="">Create</button> <button type="button">Cancel</button></div>'), Vs = /* @__PURE__ */ j('<button type="button"><span class="files-nav-icon"><img alt="" draggable="false"/></span><span> </span></button>'), ex = /* @__PURE__ */ j('<div class="files-network" data-files-network=""><img class="files-network-icon" alt="" draggable="false"/> <h3> </h3> <dl><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Connection</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>Secure context</dt><dd> </dd></div></dl></div>'), tx = /* @__PURE__ */ j('<button type="button"><img class="files-recent-icon" alt="" draggable="false"/> <span><b> </b><small> </small></span></button>'), rx = /* @__PURE__ */ j('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>No recent locations yet</b></div>'), nx = /* @__PURE__ */ j('<div class="files-recent-locations"><!></div>'), ix = /* @__PURE__ */ j('<div class="files-empty"><span class="files-spinner"></span><b>Loading folders and files…</b></div>'), ox = /* @__PURE__ */ j('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>Could not list this folder.</b><small> </small></div>'), sx = /* @__PURE__ */ j('<button type="button"><span class="files-tile-icon"><img class="files-file-icon" alt="" draggable="false"/></span> <span class="files-tile-name"> </span></button>'), td = /* @__PURE__ */ j('<div class="files-grid"></div>'), ax = /* @__PURE__ */ j('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>Wastebin is empty</b></div>'), lx = /* @__PURE__ */ j('<img class="files-folder-icon" alt="" draggable="false"/>'), cx = /* @__PURE__ */ j('<img class="files-thumb" alt="" draggable="false"/>'), ux = /* @__PURE__ */ j('<img class="files-file-icon" alt="" draggable="false"/>'), fx = /* @__PURE__ */ j('<button type="button"><span class="files-tile-icon"><!></span> <span class="files-tile-name"> </span></button>'), dx = /* @__PURE__ */ j('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/> <b> </b></div>'), hx = /* @__PURE__ */ j('<img class="files-detail-folder" alt="" draggable="false"/>'), px = /* @__PURE__ */ j('<img class="files-detail-image"/>'), mx = /* @__PURE__ */ j('<small class="files-detail-note">Image preview is not available.</small>'), vx = /* @__PURE__ */ j('<img class="files-detail-file" alt="" draggable="false"/> <!>', 1), gx = /* @__PURE__ */ j("<div><dt>Size</dt><dd> </dd></div>"), wx = /* @__PURE__ */ j("<div><dt>Modified</dt><dd> </dd></div>"), bx = /* @__PURE__ */ j('<button type="button" data-files-download="">Download</button>'), _x = /* @__PURE__ */ j('<div class="files-detail-preview"><!></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Type</dt><dd> </dd></div> <!> <div><dt>Storage</dt><dd> </dd></div> <!></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-files-open=""> </button> <!> <button type="button" class="danger" data-files-delete="">Delete</button></div>', 1), yx = /* @__PURE__ */ j('<div class="files-detail-preview"><img class="files-detail-file" alt="" draggable="false"/></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Deleted</dt><dd> </dd></div> <div><dt>Size</dt><dd> </dd></div></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-trash-restore="">Restore</button> <button type="button" class="danger" data-trash-delete="">Delete forever</button></div>', 1), kx = /* @__PURE__ */ j('<div class="files-details-placeholder"><b>Details</b></div>'), Sx = /* @__PURE__ */ j('<div class="files-viewer-backdrop" role="presentation"><section class="files-viewer" role="dialog" aria-modal="true"><header><b> </b> <button type="button" data-files-viewer-close="">Close</button></header> <div class="files-viewer-body"><img/></div> <footer><small> </small> <button type="button" data-files-viewer-download="">Download</button></footer></section></div>'), xx = /* @__PURE__ */ j('<div class="files-app files-browser"><div class="files-toolbar"><div class="files-breadcrumb"><button type="button" class="files-nav" data-files-back="" title="Back">‹</button> <button type="button" class="files-nav" data-files-forward="" title="Forward">›</button> <!></div> <div class="files-toolbar-actions"><!> <button type="button" class="files-icon-button" data-files-refresh="" title="Refresh">⟳</button> <button type="button" class="files-icon-button" data-files-open-files-home="" title="Home">⌂</button></div></div> <!> <div class="files-content files-dolphin"><aside class="files-sidebar"><b>Places</b> <!> <button type="button" data-files-place="trash"><span class="files-nav-icon"><img alt="" draggable="false"/></span><span> </span></button> <b>Remote</b> <!> <b>Recent</b> <!> <b>Devices</b> <!> <div class="files-sidebar-foot"><small>Storage</small> <em> </em></div></aside> <section class="files-main"><div class="files-stage"><!></div> <div data-files-details=""><!></div></section></div> <div class="files-foot"><span><!></span> <span> </span></div> <!></div>');
function Ax(e, t) {
  Ot(t, !0);
  const r = "./assets/apps/Files/img/", n = {
    [Et]: "home.png",
    [Et + "/Desktop"]: "desktop.png",
    [Et + "/Documents"]: "documents.png",
    [Et + "/Downloads"]: "downloads.png",
    [Et + "/Music"]: "music.png",
    [Et + "/Pictures"]: "pictures.png",
    [Et + "/Videos"]: "videos.png"
  };
  function i(P) {
    return r + (n[dt(P || "/home/hummingbird")] || "folder.png");
  }
  function o(P) {
    return r + P + ".png";
  }
  const s = [
    {
      id: "home",
      label: "Home",
      icon: "home",
      image: i(Et),
      path: Et
    },
    {
      id: "desktop",
      label: "Desktop",
      icon: "desktop",
      image: i(Et + "/Desktop"),
      path: Et + "/Desktop"
    },
    {
      id: "documents",
      label: "Documents",
      icon: "documents",
      image: i(Et + "/Documents"),
      path: Et + "/Documents"
    },
    {
      id: "downloads",
      label: "Downloads",
      icon: "downloads",
      image: i(Et + "/Downloads"),
      path: Et + "/Downloads"
    },
    {
      id: "music",
      label: "Music",
      icon: "music",
      image: i(Et + "/Music"),
      path: Et + "/Music"
    },
    {
      id: "pictures",
      label: "Pictures",
      icon: "pictures",
      image: i(Et + "/Pictures"),
      path: Et + "/Pictures"
    },
    {
      id: "videos",
      label: "Videos",
      icon: "videos",
      image: i(Et + "/Videos"),
      path: Et + "/Videos"
    }
  ], l = [{
    id: "network",
    label: "Network",
    icon: "network",
    image: o("network"),
    special: "network"
  }], c = [{
    id: "recent-files",
    label: "Recent Files",
    icon: "recent-files",
    image: o("recent-files"),
    special: "recent-files"
  }, {
    id: "recent-locations",
    label: "Recent Locations",
    icon: "recent-locations",
    image: o("recent-locations"),
    special: "recent-locations"
  }];
  let u = /* @__PURE__ */ W(je(Et)), f = /* @__PURE__ */ W(""), d = /* @__PURE__ */ W("home"), m = /* @__PURE__ */ W(je([])), h = /* @__PURE__ */ W(je([])), p = /* @__PURE__ */ W(je([])), w = /* @__PURE__ */ W(!1), g = /* @__PURE__ */ W(""), S = /* @__PURE__ */ W(""), T = /* @__PURE__ */ W(null), k = /* @__PURE__ */ W(je({})), y = /* @__PURE__ */ W(je({})), _ = /* @__PURE__ */ W(null), E = /* @__PURE__ */ W(null), I = /* @__PURE__ */ W(je([Et])), C = /* @__PURE__ */ W(0), z = /* @__PURE__ */ W(""), B = /* @__PURE__ */ W(""), Z = /* @__PURE__ */ W(void 0), le = /* @__PURE__ */ W(void 0), te = 0, q = 0, ge = [], ue = 0, xe = 0, Oe = {
    key: "",
    time: 0
  }, Ne = !1;
  const $ = /* @__PURE__ */ ve(() => a(m).find((P) => P.key === a(T)) || null), me = /* @__PURE__ */ ve(() => a(h).find((P) => "trash:" + P.id === a(T)) || null), ee = /* @__PURE__ */ ve(() => a(S).trim() ? a(m).filter((P) => P.name.toLowerCase().includes(a(S).trim().toLowerCase())) : a(m)), ie = /* @__PURE__ */ ve(() => a(C) > 0), Ee = /* @__PURE__ */ ve(() => a(C) < a(I).length - 1), fe = /* @__PURE__ */ ve(() => a(f) === ""), Se = /* @__PURE__ */ ve(() => Le(a(u), a(f))), Pe = /* @__PURE__ */ ve(() => t.controller.networkInfo), Re = /* @__PURE__ */ ve(() => [
    {
      id: "drive",
      label: "Internal Drive (" + (Number(t.controller.prefs.virtualDiskGb) || 10) + " GiB)",
      icon: "drive",
      image: o("drive"),
      path: "/"
    },
    {
      id: "workspace",
      label: "Workspace",
      icon: "workspace",
      image: i(Ta),
      path: Ta
    },
    {
      id: "root",
      label: "Root file system",
      icon: "root",
      image: o("root"),
      path: "/"
    }
  ]), Ue = /* @__PURE__ */ ve(() => {
    const P = dt(a(u)).split("/").filter(Boolean), L = [{
      label: "/",
      path: "/"
    }];
    let G = "";
    for (const ne of P)
      G += "/" + ne, L.push({
        label: ne,
        path: G
      });
    return L;
  });
  function Le(P, L) {
    if (L === "network") return "Network";
    if (L === "recent-files") return "Recent Files";
    if (L === "recent-locations") return "Recent Locations";
    if (L === "trash") return "Wastebin";
    const G = dt(P);
    if (G === "/home/hummingbird") return "Home";
    const ne = s.find((be) => be.path === G);
    return ne ? ne.label : G === "/home/hummingbird/Workspace" ? "Workspace" : G === "/" ? "Root file system" : G;
  }
  function at(P) {
    const L = dt(P);
    return [...s, ...a(Re)].find((G) => G.path === L)?.id || "";
  }
  function Fe() {
    for (const P of ge) try {
      URL.revokeObjectURL(P);
    } catch {
    }
    ge = [];
  }
  function We() {
    q += 1, Fe(), b(k, {}, !0), b(y, {}, !0), b(_, null), b(E, null);
  }
  async function pt(P) {
    try {
      if (P.source === "terminal") {
        const be = await _o(t.controller, P);
        if (be.startsWith("data:image/")) return be;
        const _e = new Blob([be], { type: St(P.name) || "image/svg+xml" });
        if (_e.size > 8388608) return null;
        const Ie = URL.createObjectURL(_e);
        return ge.push(Ie), Ie;
      }
      const L = await Pa(t.controller, P);
      if (L.size > 8388608) return null;
      const G = L.type ? L : new Blob([L], { type: St(P.name) || "application/octet-stream" }), ne = URL.createObjectURL(G);
      return ge.push(ne), ne;
    } catch {
      return null;
    }
  }
  function lt(P) {
    if (b(y, {
      ...a(y),
      [P]: !0
    }, !0), a(k)[P]) {
      const L = { ...a(k) };
      try {
        URL.revokeObjectURL(L[P]);
      } catch {
      }
      delete L[P], b(k, L, !0);
    }
    a($)?.key === P && b(_, null), a(E)?.entry.key === P && (b(E, null), t.controller.showToast("Could not show that image.", "error"));
  }
  async function ct(P) {
    if (P.kind !== "file" || !kn(P)) return null;
    if (a(k)[P.key] && !a(y)[P.key]) return a(k)[P.key];
    if (a(y)[P.key]) return null;
    if ((P.size || 0) > 8388608)
      return b(y, {
        ...a(y),
        [P.key]: !0
      }, !0), null;
    const L = await pt(P);
    return Ne ? null : L ? (b(k, {
      ...a(k),
      [P.key]: L
    }, !0), L) : (b(y, {
      ...a(y),
      [P.key]: !0
    }, !0), null);
  }
  async function ce(P) {
    const L = a(m).filter((G) => G.kind === "file" && kn(G));
    for (const G of L) {
      if (P !== te) return;
      await ct(G);
    }
  }
  async function ke(P) {
    const L = ++te;
    We(), b(w, !0), b(g, ""), P || b(T, null);
    try {
      if (a(f) === "trash")
        b(h, xs(t.controller), !0), b(m, [], !0);
      else if (a(f) === "recent-locations")
        b(p, vc(t.controller), !0), b(m, [], !0);
      else if (a(f) === "recent-files")
        b(m, await xS(t.controller), !0), b(h, [], !0);
      else if (a(f) === "network")
        b(m, [], !0), b(h, [], !0);
      else {
        const G = await Tp(t.controller, a(u));
        if (L !== te) return;
        b(m, G, !0), b(h, [], !0);
      }
      b(h, xs(t.controller), !0), b(p, vc(t.controller), !0);
    } catch (G) {
      if (L !== te) return;
      b(g, G instanceof Error ? G.message : String(G), !0), b(m, [], !0);
    } finally {
      L === te && b(w, !1);
    }
    if (L === te) {
      if (P) {
        const G = a(m).find((ne) => ne.name === P);
        if (G && (b(T, G.key, !0), kn(G))) {
          const ne = await ct(G);
          a(T) === G.key && b(_, ne, !0);
        }
      } else if (a(T)) {
        const G = a(m).find((ne) => ne.key === a(T));
        G ? kn(G) && b(_, await ct(G), !0) : b(T, null);
      }
      ce(L);
    }
  }
  async function Me(P, L = {}) {
    const G = dt(P);
    b(f, ""), b(u, G, !0), b(S, ""), b(z, ""), b(T, null), b(d, L.activeId !== void 0 ? L.activeId : at(G), !0), L.record !== !1 && (b(I, [...a(I).slice(0, a(C) + 1), G], !0), b(C, a(I).length - 1), SS(t.controller, G)), t.controller.setWindowTitle(t.win.id, "Files — " + Le(G, "")), await ke(L.selectName);
  }
  async function Dt(P) {
    const L = a(C) + P;
    L < 0 || L >= a(I).length || (b(C, L), await Me(a(I)[L], {
      record: !1,
      activeId: at(a(I)[L])
    }));
  }
  async function xt() {
    a(u) !== "/" && await Me(xi(a(u)));
  }
  async function ut(P) {
    if (b(d, P.id, !0), P.special) {
      b(f, P.special, !0), b(T, null), b(S, ""), b(z, ""), t.controller.setWindowTitle(t.win.id, "Files — " + Le(a(u), P.special)), await ke();
      return;
    }
    P.path && await Me(P.path, { activeId: P.id });
  }
  async function H(P) {
    if (b(T, P.key, !0), b(g, ""), kn(P)) {
      const L = a(k)[P.key] || await ct(P);
      a(T) === P.key && b(_, L || null, !0);
    } else b(_, null);
  }
  async function re(P) {
    const L = Date.now(), G = Oe.key === P.key && L - Oe.time < 450;
    if (Oe = {
      key: G ? "" : P.key,
      time: L
    }, G) {
      await J(P);
      return;
    }
    await H(P);
  }
  async function O(P) {
    const L = "trash:" + P.id, G = Date.now(), ne = Oe.key === L && G - Oe.time < 450;
    if (Oe = {
      key: ne ? "" : L,
      time: G
    }, ne) {
      await he(P);
      return;
    }
    b(T, L);
  }
  async function J(P) {
    if (P.kind === "dir") {
      await Me(P.path);
      return;
    }
    if (await H(P), AS(P)) {
      t.controller.openTextEditor({
        name: P.name,
        path: P.path,
        source: P.source,
        workspaceId: P.workspaceId,
        mime: P.mime
      });
      return;
    }
    if (kn(P)) {
      const L = a(k)[P.key] || await ct(P);
      L ? b(E, {
        entry: P,
        url: L
      }, !0) : t.controller.showToast("Could not show that image.", "error");
      return;
    }
    t.controller.openTextEditor({
      name: P.name,
      path: P.path,
      source: P.source,
      workspaceId: P.workspaceId,
      mime: P.mime || St(P.name)
    });
  }
  function we(P) {
    a(fe) && (b(z, P, !0), b(B, P === "file" ? "untitled.txt" : "New folder", !0), requestAnimationFrame(() => {
      try {
        a(Z)?.focus(), a(Z)?.select();
      } catch {
      }
    }));
  }
  async function oe() {
    const P = a(B).trim();
    if (!P || P === "." || P === ".." || /[\\/]/.test(P)) {
      t.controller.showToast("Enter a valid name without slashes.", "error");
      return;
    }
    const L = Oa(a(u), P), G = a(z);
    try {
      if (G === "folder")
        await gS(t.controller, L), b(z, ""), b(B, ""), await ke(P), t.controller.showToast("Created folder " + P);
      else {
        const ne = await Pp(t.controller, L, "");
        b(z, ""), b(B, ""), await ke(P), t.controller.openTextEditor({
          name: ne.name,
          path: ne.path,
          source: ne.source,
          workspaceId: ne.workspaceId,
          mime: ne.mime
        });
      }
    } catch (ne) {
      t.controller.showToast("Could not create " + P + ": " + (ne instanceof Error ? ne.message : String(ne)), "error");
    }
  }
  function De() {
    b(z, ""), b(B, "");
  }
  async function rt(P) {
    const L = P.currentTarget, G = Array.from(L.files || []);
    if (!G.length) return;
    if (!a(fe)) {
      t.controller.showToast("Open a folder before importing files.", "error"), L.value = "";
      return;
    }
    let ne = 0;
    for (const be of G) try {
      const _e = Oa(a(u), be.name);
      a(u) === "/home/hummingbird/Workspace" ? await t.controller.importWorkspaceFile(be) : be.type.startsWith("text/") || Qi(be.name) ? await eo(t.controller, { path: _e }, await be.text()) : await Op(t.controller, _e, be), ne += 1;
    } catch (_e) {
      t.controller.showToast("Could not import " + be.name + ": " + (_e instanceof Error ? _e.message : String(_e)), "error");
    }
    L.value = "", ne && (await ke(), t.controller.showToast("Imported " + ne + " file" + (ne === 1 ? "" : "s")));
  }
  async function wt(P) {
    try {
      const L = await Pa(t.controller, P);
      t.controller.downloadBlob(P.name, L);
    } catch (L) {
      t.controller.showToast("Could not download " + P.name + ": " + (L instanceof Error ? L.message : String(L)), "error");
    }
  }
  async function Q(P) {
    const L = P.kind === "dir";
    if (await t.controller.confirm({
      title: "Delete " + P.name + "?",
      message: L ? "This folder and everything inside it will be removed." : "The file will be moved to the Wastebin when possible.",
      confirmLabel: "Delete",
      danger: !0
    }))
      try {
        let G = !1;
        L || (G = await _S(t.controller, P)), G || await Mp(t.controller, P), a(T) === P.key && b(T, null), await ke(), t.controller.showToast(G ? "Moved to Wastebin: " + P.name : "Deleted " + P.name);
      } catch (G) {
        t.controller.showToast("Could not delete " + P.name + ": " + (G instanceof Error ? G.message : String(G)), "error");
      }
  }
  async function V() {
    if (a($)) {
      await J(a($));
      return;
    }
    a(me) && await he(a(me));
  }
  async function he(P) {
    try {
      await yS(t.controller, P), b(T, null), await ke(), t.controller.showToast("Restored " + P.name);
    } catch (L) {
      t.controller.showToast("Could not restore " + P.name + ": " + (L instanceof Error ? L.message : String(L)), "error");
    }
  }
  async function Te(P) {
    await t.controller.confirm({
      title: "Delete " + P.name + " forever?",
      message: "This cannot be undone.",
      confirmLabel: "Delete forever",
      danger: !0
    }) && (await kS(t.controller, P), b(T, null), await ke(), t.controller.showToast("Deleted " + P.name));
  }
  async function nt(P) {
    const L = dt(P.path || "/home/hummingbird");
    await Me(L, {
      activeId: at(L),
      selectName: P.selectName
    });
  }
  Ar(() => {
    ue = t.controller.systemFilesVersion;
    const P = t.controller.filesOpenRequest;
    P ? (xe = P.id, nt(P)) : (t.controller.setWindowTitle(t.win.id, "Files — Home"), ke());
  }), dr(() => {
    const P = t.controller.systemFilesVersion;
    P !== ue && (ue = P, ke(a($)?.name));
  }), dr(() => {
    const P = t.controller.filesOpenRequest;
    !P || P.id === xe || (xe = P.id, nt(P));
  }), Oi(() => {
    Ne = !0, te += 1, q += 1, Fe();
  });
  var mt = xx(), wr = A(mt), Xt = A(wr), lr = A(Xt), Zt = v(lr, 2), Ke = v(Zt, 2), ft = (P) => {
    var L = JS(), G = Tt(L), ne = v(G, 2);
    et(ne, 23, () => a(Ue), (be) => be.path, (be, _e, Ie) => {
      var ot = KS(), Be = Tt(ot), ze = (It) => {
        var zt = VS();
        N(It, zt);
      };
      se(Be, (It) => {
        a(Ie) > 0 && It(ze);
      });
      var vt = v(Be, 2), Ut = D(vt, !0);
      U(() => {
        X(vt, "data-files-crumb", a(_e).path), R(Ut, a(_e).label);
      }), M("click", vt, () => {
        Me(a(_e).path);
      }), N(be, ot);
    }), x(ne), U(() => G.disabled = a(u) === "/"), M("click", G, () => {
      xt();
    }), N(P, L);
  }, Gt = (P) => {
    var L = YS(), G = D(L, !0);
    U(() => R(G, a(Se))), N(P, L);
  };
  se(Ke, (P) => {
    a(f) === "" ? P(ft) : P(Gt, -1);
  }), x(Xt);
  var hr = v(Xt, 2), Bt = A(hr), zr = (P) => {
    var L = XS(), G = Tt(L);
    Ze(G);
    var ne = v(G, 2), be = v(ne, 2), _e = v(be, 2), Ie = v(_e, 2);
    gt(Ie, (ot) => b(le, ot), () => a(le)), U(() => {
      ne.disabled = !a(fe), be.disabled = !a(fe), _e.disabled = !a(fe);
    }), gr(G, () => a(S), (ot) => b(S, ot)), M("click", ne, () => we("file")), M("click", be, () => we("folder")), M("click", _e, () => a(le)?.click()), M("change", Ie, rt), N(P, L);
  };
  se(Bt, (P) => {
    a(f) === "" && P(zr);
  });
  var Qt = v(Bt, 2), tt = v(Qt, 2);
  x(hr), x(wr);
  var At = v(wr, 2), er = (P) => {
    var L = QS(), G = A(L), ne = A(G), be = v(ne), _e = D(be, !0);
    x(G);
    var Ie = v(G, 2);
    Ze(Ie), gt(Ie, (ze) => b(Z, ze), () => a(Z));
    var ot = v(Ie, 2), Be = v(ot, 2);
    x(L), U(() => {
      R(ne, `${a(z) === "file" ? "New file in" : "New folder in"} `), R(_e, a(u)), X(Ie, "aria-label", a(z) === "file" ? "New file name" : "New folder name");
    }), M("keydown", Ie, (ze) => {
      ze.key === "Enter" && (ze.preventDefault(), oe()), ze.key === "Escape" && De();
    }), gr(Ie, () => a(B), (ze) => b(B, ze)), M("click", ot, () => {
      oe();
    }), M("click", Be, De), N(P, L);
  };
  se(At, (P) => {
    a(z) && a(fe) && P(er);
  });
  var Wr = v(At, 2), nr = A(Wr), br = v(A(nr), 2);
  et(br, 17, () => s, (P) => P.id, (P, L) => {
    var G = Vs(), ne = A(G), be = D(ne), _e = v(ne), Ie = D(_e, !0);
    x(G), U(() => {
      Ge(G, 1, Sr(a(d) === a(L).id ? "active" : "")), X(G, "data-files-place", a(L).id), X(be, "src", a(L).image), R(Ie, a(L).label);
    }), M("click", G, () => {
      ut(a(L));
    }), N(P, G);
  });
  var Ir = v(br, 2), _n = A(Ir), it = D(_n), qe = v(_n), Rt = D(qe);
  x(Ir);
  var Vt = v(Ir, 4);
  et(Vt, 17, () => l, (P) => P.id, (P, L) => {
    var G = Vs(), ne = A(G), be = D(ne), _e = v(ne), Ie = D(_e, !0);
    x(G), U(() => {
      Ge(G, 1, Sr(a(d) === a(L).id ? "active" : "")), X(G, "data-files-place", a(L).id), X(be, "src", a(L).image), R(Ie, a(L).label);
    }), M("click", G, () => {
      ut(a(L));
    }), N(P, G);
  });
  var Wt = v(Vt, 4);
  et(Wt, 17, () => c, (P) => P.id, (P, L) => {
    var G = Vs(), ne = A(G), be = D(ne), _e = v(ne), Ie = D(_e, !0);
    x(G), U(() => {
      Ge(G, 1, Sr(a(d) === a(L).id ? "active" : "")), X(G, "data-files-place", a(L).id), X(be, "src", a(L).image), R(Ie, a(L).label);
    }), M("click", G, () => {
      ut(a(L));
    }), N(P, G);
  });
  var Cr = v(Wt, 4);
  et(Cr, 17, () => a(Re), (P) => P.id, (P, L) => {
    var G = Vs(), ne = A(G), be = D(ne), _e = v(ne), Ie = D(_e, !0);
    x(G), U(() => {
      Ge(G, 1, Sr(a(d) === a(L).id ? "active" : "")), X(G, "data-files-place", a(L).id), X(be, "src", a(L).image), R(Ie, a(L).label);
    }), M("click", G, () => {
      ut(a(L));
    }), N(P, G);
  });
  var on = v(Cr, 2), sn = v(A(on), 2), zi = D(sn, !0);
  x(on), x(nr);
  var ei = v(nr, 2), yn = A(ei), Ci = A(yn), To = (P) => {
    var L = ex(), G = A(L), ne = v(G, 2), be = D(ne, !0), _e = v(ne, 2), Ie = A(_e), ot = v(A(Ie)), Be = D(ot, !0);
    x(Ie);
    var ze = v(Ie, 2), vt = v(A(ze)), Ut = D(vt, !0);
    x(ze);
    var It = v(ze, 2), zt = v(A(It)), Mt = D(zt, !0);
    x(It);
    var bt = v(It, 2), pr = v(A(bt)), an = D(pr, !0);
    x(bt);
    var Er = v(bt, 2), Fn = v(A(Er)), jn = D(Fn, !0);
    x(Er), x(_e), x(L), U((Fi) => {
      X(G, "src", Fi), R(be, a(Pe).online ? "Network is online" : "Network is offline"), R(Be, a(Pe).protocol), R(Ut, a(Pe).host || "Local device"), R(Mt, a(Pe).proxy), R(an, a(Pe).webSocket), R(jn, a(Pe).secure ? "Yes" : "No");
    }, [() => o("network")]), N(P, L);
  }, Di = (P) => {
    var L = nx(), G = A(L), ne = (_e) => {
      var Ie = Xr(), ot = Tt(Ie);
      et(ot, 16, () => a(p), (Be) => Be, (Be, ze) => {
        var vt = tx(), Ut = A(vt), It = v(Ut, 2), zt = A(It), Mt = D(zt, !0), bt = v(zt), pr = D(bt, !0);
        x(It), x(vt), U((an, Er) => {
          X(vt, "data-files-recent-location", ze), X(Ut, "src", an), R(Mt, Er), R(pr, ze);
        }, [() => o("recent-locations"), () => Le(ze, "")]), M("click", vt, () => {
          Me(ze);
        }), N(Be, vt);
      }), N(_e, Ie);
    }, be = (_e) => {
      var Ie = rx(), ot = A(Ie);
      pn(), x(Ie), U((Be) => X(ot, "src", Be), [() => o("recent-locations")]), N(_e, Ie);
    };
    se(G, (_e) => {
      a(p).length ? _e(ne) : _e(be, -1);
    }), x(L), N(P, L);
  }, Rn = (P) => {
    var L = ix();
    N(P, L);
  }, Oo = (P) => {
    var L = ox(), G = A(L), ne = v(G, 2), be = D(ne, !0);
    x(L), U((_e) => {
      X(G, "src", _e), R(be, a(g));
    }, [() => Bi("unknown.bin")]), N(P, L);
  }, He = (P) => {
    var L = Xr(), G = Tt(L), ne = (_e) => {
      var Ie = td();
      et(Ie, 21, () => a(h), (ot) => ot.id, (ot, Be) => {
        var ze = sx();
        let vt;
        var Ut = A(ze), It = D(Ut), zt = v(Ut, 2), Mt = D(zt, !0);
        x(ze), U((bt) => {
          vt = Ge(ze, 1, "files-tile", null, vt, { selected: a(T) === "trash:" + a(Be).id }), X(ze, "data-trash-item", a(Be).id), X(ze, "title", a(Be).originalPath), X(It, "src", bt), R(Mt, a(Be).name);
        }, [() => Bi(a(Be).name)]), M("click", ze, () => {
          O(a(Be));
        }), N(ot, ze);
      }), x(Ie), N(_e, Ie);
    }, be = (_e) => {
      var Ie = ax(), ot = A(Ie);
      pn(), x(Ie), U((Be) => X(ot, "src", Be), [() => o("trash")]), N(_e, Ie);
    };
    se(G, (_e) => {
      a(h).length ? _e(ne) : _e(be, -1);
    }), N(P, L);
  }, Je = (P) => {
    var L = td();
    et(L, 21, () => a(ee), (G) => G.key, (G, ne) => {
      var be = fx();
      let _e;
      var Ie = A(be), ot = A(Ie), Be = (Mt) => {
        var bt = lx();
        U((pr) => X(bt, "src", pr), [() => i(a(ne).path)]), N(Mt, bt);
      }, ze = (Mt) => {
        var bt = cx();
        U(() => X(bt, "src", a(k)[a(ne).key])), sr("error", bt, () => lt(a(ne).key)), co(bt), N(Mt, bt);
      }, vt = /* @__PURE__ */ ve(() => kn(a(ne)) && a(k)[a(ne).key] && !a(y)[a(ne).key]), Ut = (Mt) => {
        var bt = ux();
        U((pr) => X(bt, "src", pr), [() => Bi(a(ne).name)]), N(Mt, bt);
      };
      se(ot, (Mt) => {
        a(ne).kind === "dir" ? Mt(Be) : a(vt) ? Mt(ze, 1) : Mt(Ut, -1);
      }), x(Ie);
      var It = v(Ie, 2), zt = D(It, !0);
      x(be), U((Mt) => {
        _e = Ge(be, 1, "files-tile", null, _e, { selected: a(ne).key === a(T) }), X(be, "data-files-entry", a(ne).path), X(be, "data-files-kind", a(ne).kind), X(be, "data-files-type", Mt), X(be, "title", a(ne).path), R(zt, a(ne).name);
      }, [() => a(ne).kind === "dir" ? "folder" : pu(a(ne).name)]), M("click", be, () => {
        re(a(ne));
      }), N(G, be);
    }), x(L), N(P, L);
  }, ir = (P) => {
    var L = dx(), G = A(L), ne = v(G, 2), be = D(ne, !0);
    x(L), U((_e, Ie) => {
      X(G, "src", _e), R(be, Ie);
    }, [() => i(a(u)), () => a(S).trim() ? "No files match this search" : "This folder is empty"]), N(P, L);
  };
  se(Ci, (P) => {
    a(f) === "network" ? P(To) : a(f) === "recent-locations" ? P(Di, 1) : a(w) ? P(Rn, 2) : a(g) ? P(Oo, 3) : a(f) === "trash" ? P(He, 4) : a(ee).length ? P(Je, 5) : P(ir, -1);
  }), x(yn);
  var Dr = v(yn, 2);
  let no;
  var Ri = A(Dr), Ln = (P) => {
    var L = _x(), G = Tt(L), ne = A(G), be = (_t) => {
      var yt = hx();
      U((Rr) => X(yt, "src", Rr), [() => i(a($).path)]), N(_t, yt);
    }, _e = (_t) => {
      var yt = px();
      U(() => {
        X(yt, "src", a(_)), X(yt, "alt", a($).name);
      }), sr("error", yt, () => lt(a($).key)), co(yt), N(_t, yt);
    }, Ie = /* @__PURE__ */ ve(() => kn(a($)) && a(_)), ot = (_t) => {
      var yt = vx(), Rr = Tt(yt), $n = v(Rr, 2), Bn = (Wn) => {
        var Bo = mx();
        N(Wn, Bo);
      }, $o = /* @__PURE__ */ ve(() => kn(a($)) && a(y)[a($).key]);
      se($n, (Wn) => {
        a($o) && Wn(Bn);
      }), U((Wn) => X(Rr, "src", Wn), [() => Bi(a($).name)]), N(_t, yt);
    };
    se(ne, (_t) => {
      a($).kind === "dir" ? _t(be) : a(Ie) ? _t(_e, 1) : _t(ot, -1);
    }), x(G);
    var Be = v(G, 2), ze = D(Be, !0), vt = v(Be, 2), Ut = D(vt, !0), It = v(vt, 2), zt = A(It), Mt = v(A(zt)), bt = D(Mt, !0);
    x(zt);
    var pr = v(zt, 2), an = (_t) => {
      var yt = gx(), Rr = v(A(yt)), $n = D(Rr, !0);
      x(yt), U((Bn) => R($n, Bn), [() => mc(a($).size) || "Empty"]), N(_t, yt);
    };
    se(pr, (_t) => {
      a($).kind === "file" && _t(an);
    });
    var Er = v(pr, 2), Fn = v(A(Er)), jn = D(Fn, !0);
    x(Er);
    var Fi = v(Er, 2), Ro = (_t) => {
      var yt = wx(), Rr = v(A(yt)), $n = D(Rr, !0);
      x(yt), U((Bn) => R($n, Bn), [() => new Date(a($).updated).toLocaleDateString()]), N(_t, yt);
    };
    se(Fi, (_t) => {
      a($).updated && _t(Ro);
    }), x(It);
    var Cs = v(It, 2), Lo = A(Cs), Fo = D(Lo, !0), jo = v(Lo, 2), Hn = (_t) => {
      var yt = bx();
      M("click", yt, () => {
        wt(a($));
      }), N(_t, yt);
    };
    se(jo, (_t) => {
      a($).kind === "file" && _t(Hn);
    });
    var Ho = v(jo, 2);
    x(Cs), U((_t, yt) => {
      R(ze, a($).name), R(Ut, a($).path), R(bt, _t), R(jn, a($).source === "workspace" ? "Workspace" : a($).backend === "opfs" ? "OPFS" : a($).backend === "indexeddb" ? "IndexedDB" : "Shared files"), R(Fo, yt);
    }, [() => a($).kind === "dir" ? "Folder" : fS(a($).name, a($).kind), () => a($).kind === "dir" ? "Open folder" : kn(a($)) ? "View image" : "Open in Text Editor"]), M("click", Lo, () => {
      V();
    }), M("click", Ho, () => {
      Q(a($));
    }), N(P, L);
  }, Po = (P) => {
    var L = yx(), G = Tt(L), ne = D(G), be = v(G, 2), _e = D(be, !0), Ie = v(be, 2), ot = D(Ie, !0), Be = v(Ie, 2), ze = A(Be), vt = v(A(ze)), Ut = D(vt, !0);
    x(ze);
    var It = v(ze, 2), zt = v(A(It)), Mt = D(zt, !0);
    x(It), x(Be);
    var bt = v(Be, 2), pr = A(bt), an = v(pr, 2);
    x(bt), U((Er, Fn, jn) => {
      X(ne, "src", Er), R(_e, a(me).name), R(ot, a(me).originalPath), R(Ut, Fn), R(Mt, jn);
    }, [
      () => Bi(a(me).name),
      () => new Date(a(me).deletedAt).toLocaleString(),
      () => mc(a(me).content.length) || "Empty"
    ]), M("click", pr, () => {
      he(a(me));
    }), M("click", an, () => {
      Te(a(me));
    }), N(P, L);
  }, nl = (P) => {
    var L = kx();
    N(P, L);
  };
  se(Ri, (P) => {
    a($) ? P(Ln) : a(me) ? P(Po, 1) : P(nl, -1);
  }), x(Dr), x(ei), x(Wr);
  var io = v(Wr, 2), Li = A(io), Mo = A(Li), No = (P) => {
    var L = fn();
    U(() => R(L, `${a(h).length ?? ""} item${a(h).length === 1 ? "" : "s"} in Wastebin`)), N(P, L);
  }, Ps = (P) => {
    var L = fn("Network information");
    N(P, L);
  }, Ms = (P) => {
    var L = fn();
    U(() => R(L, `${a(m).length ?? ""} recent file${a(m).length === 1 ? "" : "s"}`)), N(P, L);
  }, il = (P) => {
    var L = fn();
    U(() => R(L, `${a(p).length ?? ""} recent location${a(p).length === 1 ? "" : "s"}`)), N(P, L);
  }, Ns = (P) => {
    var L = fn();
    U(() => R(L, `${a(ee).length ?? ""} item${a(ee).length === 1 ? "" : "s"} in ${a(u) ?? ""}`)), N(P, L);
  };
  se(Mo, (P) => {
    a(f) === "trash" ? P(No) : a(f) === "network" ? P(Ps, 1) : a(f) === "recent-files" ? P(Ms, 2) : a(f) === "recent-locations" ? P(il, 3) : P(Ns, -1);
  }), x(Li);
  var zo = v(Li, 2), Co = D(zo, !0);
  x(io);
  var Do = v(io, 2), zs = (P) => {
    var L = Sx(), G = A(L), ne = A(G), be = A(ne), _e = D(be, !0), Ie = v(be, 2);
    x(ne);
    var ot = v(ne, 2), Be = D(ot), ze = v(ot, 2), vt = A(ze), Ut = D(vt, !0), It = v(vt, 2);
    x(ze), x(G), x(L), U(() => {
      X(G, "aria-label", a(E).entry.name), R(_e, a(E).entry.name), X(Be, "src", a(E).url), X(Be, "alt", a(E).entry.name), R(Ut, a(E).entry.path);
    }), M("click", L, (zt) => {
      zt.target === zt.currentTarget && b(E, null);
    }), M("click", Ie, () => {
      b(E, null);
    }), sr("error", Be, () => lt(a(E).entry.key)), co(Be), M("click", It, () => {
      a(E) && wt(a(E).entry);
    }), N(P, L);
  };
  se(Do, (P) => {
    a(E) && P(zs);
  }), x(mt), U((P) => {
    lr.disabled = !a(ie), Zt.disabled = !a(Ee), Ge(Ir, 1, Sr(a(d) === "trash" ? "active" : "")), X(it, "src", P), R(Rt, `Wastebin${a(h).length ? " (" + a(h).length + ")" : ""}`), R(zi, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), no = Ge(Dr, 1, "files-details", null, no, { empty: !a($) && !a(me) }), R(Co, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB");
  }, [() => o("trash")]), M("click", lr, () => {
    Dt(-1);
  }), M("click", Zt, () => {
    Dt(1);
  }), M("click", Qt, () => {
    ke(a($)?.name);
  }), M("click", tt, () => {
    Me(Et, { activeId: "home" });
  }), M("click", Ir, () => {
    ut({
      id: "trash",
      label: "Wastebin",
      icon: "trash",
      image: o("trash"),
      special: "trash"
    });
  }), N(e, mt), Pt();
}
rr([
  "click",
  "change",
  "keydown"
]);
var Ix = /* @__PURE__ */ j("<em>•</em>"), Ex = /* @__PURE__ */ j('<div class="editor-saveas"><span>Save as</span> <input type="text" data-editor-save-as-input="" aria-label="Save file path"/> <button type="button" class="editor-save" data-editor-save-as-confirm="">Save</button> <button type="button">Cancel</button></div>'), Tx = /* @__PURE__ */ j('<div class="editor-error" role="alert"> </div>'), Ox = /* @__PURE__ */ j('<div class="editor-loading">Loading file…</div>'), Px = /* @__PURE__ */ j('<textarea class="editor-textarea" data-editor-textarea="" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="Open a file from Files or start typing here."></textarea>'), Mx = /* @__PURE__ */ j('<div class="editor-app"><div class="editor-toolbar"><div class="editor-file"><span class="editor-file-icon"><img alt="" draggable="false"/></span> <span class="editor-file-copy"><b> <!></b> <small> </small></span></div> <div class="editor-actions"><button type="button" data-editor-new="" title="New file">New</button> <button type="button" data-editor-open-files="" title="Open a file in Files">Open…</button> <button type="button" data-editor-reload="" title="Reload file">Reload</button> <button type="button" data-editor-download="" title="Download file">Download</button> <button type="button" class="editor-save" data-editor-save=""> </button></div></div> <!> <!> <div class="editor-body"><!></div> <div class="editor-status"><span> </span> <span> </span></div></div>');
function Nx(e, t) {
  Ot(t, !0);
  let r = Qn(t, "controller", 7), n = /* @__PURE__ */ W("Untitled.txt"), i = /* @__PURE__ */ W(""), o = /* @__PURE__ */ W("terminal"), s = /* @__PURE__ */ W(void 0), l = /* @__PURE__ */ W(""), c = /* @__PURE__ */ W(""), u = /* @__PURE__ */ W(""), f = /* @__PURE__ */ W(!1), d = /* @__PURE__ */ W(!1), m = /* @__PURE__ */ W(""), h = /* @__PURE__ */ W(""), p = /* @__PURE__ */ W(!1), w = /* @__PURE__ */ W(""), g = /* @__PURE__ */ W(void 0), S = null, T = /* @__PURE__ */ W(1), k = /* @__PURE__ */ W(1);
  const y = /* @__PURE__ */ ve(() => a(c) !== a(u)), _ = /* @__PURE__ */ ve(() => a(c) ? a(c).split(`
`).length : 1), E = /* @__PURE__ */ ve(() => new TextEncoder().encode(a(c)).length);
  function I() {
    requestAnimationFrame(() => {
      try {
        a(g)?.focus();
      } catch {
      }
    });
  }
  function C() {
    b(n, "Untitled.txt"), b(i, ""), b(o, "terminal"), b(s, void 0), b(l, "text/plain"), b(c, ""), b(u, ""), b(m, ""), b(h, ""), b(p, !1), r().setWindowTitle(t.win.id, "Text Editor");
  }
  async function z(Q) {
    if (!Q) {
      S = null, C();
      return;
    }
    S = Q.id ?? null, b(f, !0), b(m, ""), b(h, ""), b(p, !1);
    try {
      const V = typeof Q.content == "string" ? Q.content : await _o(r(), {
        key: "",
        name: Q.name,
        kind: "file",
        path: Q.path,
        source: Q.source,
        backend: Q.source,
        workspaceId: Q.workspaceId,
        mime: Q.mime
      });
      b(n, Q.name, !0), b(i, Q.path, !0), b(o, Q.source, !0), b(s, Q.workspaceId, !0), b(l, Q.mime || St(Q.name), !0), b(c, V, !0), b(u, V, !0), r().setWindowTitle(t.win.id, Q.name + " — Text Editor"), b(h, "Opened " + Q.path), I();
    } catch (V) {
      b(n, Q.name, !0), b(i, Q.path, !0), b(o, Q.source, !0), b(s, Q.workspaceId, !0), b(l, Q.mime || St(Q.name), !0), b(c, ""), b(u, ""), b(m, V instanceof Error ? V.message : String(V), !0), r().setWindowTitle(t.win.id, Q.name + " — Text Editor");
    } finally {
      b(f, !1);
    }
  }
  function B() {
    r().editorRequest = {
      id: r().editorRequest?.id,
      name: a(n),
      path: a(i),
      source: a(o),
      workspaceId: a(s),
      mime: a(l),
      content: a(u)
    };
  }
  async function Z() {
    if (!a(d)) {
      if (!a(i)) {
        le();
        return;
      }
      b(d, !0), b(m, "");
      try {
        const Q = await eo(r(), {
          path: a(i),
          source: a(o),
          workspaceId: a(s),
          mime: a(l)
        }, a(c));
        b(u, a(c), !0), b(h, "Saved · " + a(i) + " · " + Q.backend.toUpperCase()), B();
      } catch (Q) {
        b(m, Q instanceof Error ? Q.message : String(Q), !0);
      } finally {
        b(d, !1);
      }
    }
  }
  function le() {
    b(w, a(i) || "/home/hummingbird/Workspace/" + (a(n) || "Untitled.txt"), !0), b(p, !0);
  }
  async function te() {
    const Q = dt(a(w));
    if (!Q || Q === "/") {
      b(m, "Enter a full file path.");
      return;
    }
    b(d, !0), b(m, "");
    try {
      const V = Q.slice(Q.lastIndexOf("/") + 1) || "Untitled.txt";
      let he, Te;
      if (xi(Q) === "/home/hummingbird/Workspace") {
        const nt = r().files.find((mt) => mt.name === V);
        if (nt)
          await r().saveWorkspaceFile({
            id: nt.id,
            name: V,
            content: a(c),
            mime: St(V)
          }), he = "workspace", Te = nt.id;
        else {
          const mt = await Pp(r(), Q, a(c));
          he = mt.source, Te = mt.workspaceId;
        }
      } else
        he = (await eo(r(), { path: Q }, a(c))).backend === "terminal" ? "terminal" : "vfs", Te = void 0;
      b(n, V, !0), b(i, Q, !0), b(o, he, !0), b(s, Te, !0), b(l, St(V), !0), b(u, a(c), !0), b(p, !1), b(h, "Saved · " + Q), r().setWindowTitle(t.win.id, V + " — Text Editor"), B();
    } catch (V) {
      b(m, V instanceof Error ? V.message : String(V), !0);
    } finally {
      b(d, !1);
    }
  }
  async function q() {
    a(y) && !await r().confirm({
      title: "Discard changes?",
      message: "Unsaved changes in " + a(n) + " will be lost.",
      confirmLabel: "Discard",
      danger: !0
    }) || (C(), I());
  }
  async function ge() {
    a(i) && (a(y) && !await r().confirm({
      title: "Reload file?",
      message: "Unsaved changes in " + a(n) + " will be lost.",
      confirmLabel: "Reload",
      danger: !0
    }) || await z({
      name: a(n),
      path: a(i),
      source: a(o),
      workspaceId: a(s),
      mime: a(l)
    }));
  }
  function ue() {
    r().openFilesAt(a(i) ? xi(a(i)) : Et, a(n));
  }
  function xe() {
    r().downloadBlob(a(n), new Blob([a(c)], { type: a(l) || St(a(n)) }));
  }
  function Oe() {
    if (!a(g)) return;
    const Q = a(c).slice(0, a(g).selectionStart || 0).split(`
`);
    b(T, Q.length, !0), b(k, (Q[Q.length - 1]?.length || 0) + 1);
  }
  function Ne(Q) {
    if ((Q.ctrlKey || Q.metaKey) && !Q.altKey && (Q.key === "s" || Q.key === "S")) {
      Q.preventDefault(), Z();
      return;
    }
    if (Q.key === "Tab" && !Q.shiftKey && !Q.ctrlKey && !Q.metaKey && !Q.altKey) {
      if (Q.preventDefault(), !a(g)) return;
      const V = a(g).selectionStart ?? a(c).length, he = a(g).selectionEnd ?? a(c).length;
      b(c, a(c).slice(0, V) + "  " + a(c).slice(he)), requestAnimationFrame(() => {
        a(g) && (a(g).selectionStart = a(g).selectionEnd = V + 2, Oe());
      });
    }
  }
  Ar(() => {
    z(r().editorRequest);
  }), dr(() => {
    const Q = r().editorRequest;
    Q && (Q.id ?? null) !== S && z(Q);
  });
  var $ = Mx(), me = A($), ee = A(me), ie = A(ee), Ee = D(ie), fe = v(ie, 2), Se = A(fe), Pe = A(Se, !0), Re = v(Pe), Ue = (Q) => {
    var V = Ix();
    N(Q, V);
  };
  se(Re, (Q) => {
    a(y) && Q(Ue);
  }), x(Se);
  var Le = v(Se, 2), at = D(Le, !0);
  x(fe), x(ee);
  var Fe = v(ee, 2), We = A(Fe), pt = v(We, 2), lt = v(pt, 2), ct = v(lt, 2), ce = v(ct, 2), ke = D(ce, !0);
  x(Fe), x(me);
  var Me = v(me, 2), Dt = (Q) => {
    var V = Ex(), he = v(A(V), 2);
    Ze(he);
    var Te = v(he, 2), nt = v(Te, 2);
    x(V), U(() => Te.disabled = a(d)), M("keydown", he, (mt) => {
      mt.key === "Enter" && (mt.preventDefault(), te()), mt.key === "Escape" && b(p, !1);
    }), gr(he, () => a(w), (mt) => b(w, mt)), M("click", Te, () => {
      te();
    }), M("click", nt, () => {
      b(p, !1), b(m, "");
    }), N(Q, V);
  };
  se(Me, (Q) => {
    a(p) && Q(Dt);
  });
  var xt = v(Me, 2), ut = (Q) => {
    var V = Tx(), he = D(V, !0);
    U(() => R(he, a(m))), N(Q, V);
  };
  se(xt, (Q) => {
    a(m) && Q(ut);
  });
  var H = v(xt, 2), re = A(H), O = (Q) => {
    var V = Ox();
    N(Q, V);
  }, J = (Q) => {
    var V = Px();
    vg(V), gt(V, (he) => b(g, he), () => a(g)), U(() => X(V, "aria-label", "Editing " + a(n))), M("keydown", V, Ne), M("keyup", V, Oe), M("click", V, Oe), M("input", V, Oe), gr(V, () => a(c), (he) => b(c, he)), N(Q, V);
  };
  se(re, (Q) => {
    a(f) ? Q(O) : Q(J, -1);
  }), x(H);
  var we = v(H, 2), oe = A(we), De = D(oe, !0), rt = v(oe, 2), wt = D(rt);
  x(we), x($), U((Q, V) => {
    X(Ee, "src", Q), R(Pe, a(n)), R(at, a(i) || "Not saved yet"), lt.disabled = !a(i) || a(f), ce.disabled = a(d) || a(f), R(ke, a(d) ? "Saving…" : "Save"), R(De, a(h) || (a(y) ? "Unsaved changes" : a(i) ? "Ready" : "Start typing or open a file")), R(wt, `${a(_) ?? ""} lines · Ln ${a(T) ?? ""}, Col ${a(k) ?? ""} · ${V ?? ""}${a(l) ? " · " + a(l) : ""}`);
  }, [() => Bi(a(n) || "Untitled.txt"), () => mc(a(E)) || "0 B"]), M("click", We, () => {
    q();
  }), M("click", pt, ue), M("click", lt, () => {
    ge();
  }), M("click", ct, xe), M("click", ce, () => {
    Z();
  }), N(e, $), Pt();
}
rr([
  "click",
  "keydown",
  "keyup",
  "input"
]);
var zx = /* @__PURE__ */ j('<button type="button"> </button>'), Cx = /* @__PURE__ */ j('<div class="calculator-app"><input class="calculator-display" id="calc-display" readonly=""/> <div class="calculator-keys"></div></div>');
function Dx(e, t) {
  Ot(t, !0);
  let r = /* @__PURE__ */ W("");
  const n = /* @__PURE__ */ ve(() => a(r) || "0");
  function i(m) {
    if (!/^[\d\s()+\-*/%.]+$/.test(m)) throw new Error("Invalid input");
    const h = m.match(/(?:\d+\.?\d*|\.\d+)|[()+\-*/%]/g);
    if (!h || h.join("") !== m.replace(/\s+/g, "")) throw new Error("Invalid input");
    const p = [], w = [], g = {
      "+": 1,
      "-": 1,
      "*": 2,
      "/": 2,
      "%": 2,
      neg: 3
    };
    let S = "start";
    const T = () => {
      const k = w.pop();
      if (k === "neg") {
        p.push(-p.pop());
        return;
      }
      const y = p.pop(), _ = p.pop();
      if (_ === void 0 || y === void 0) throw new Error("Incomplete expression");
      p.push(k === "+" ? _ + y : k === "-" ? _ - y : k === "*" ? _ * y : k === "/" ? _ / y : _ % y);
    };
    for (const k of h) if (/^\d/.test(k) || /^\.\d/.test(k))
      p.push(Number(k)), S = "value";
    else if (k === "(")
      w.push(k), S = "open";
    else if (k === ")") {
      for (; w.length && w.at(-1) !== "("; ) T();
      if (w.pop() !== "(") throw new Error("Mismatched parentheses");
      S = "value";
    } else {
      let y = k;
      if (y === "-" && [
        "start",
        "operator",
        "open"
      ].includes(S) && (y = "neg"), y !== "neg") for (; w.length && w.at(-1) !== "(" && (g[w.at(-1)] || 0) >= (g[y] || 0); ) T();
      w.push(y), S = "operator";
    }
    for (; w.length; ) {
      if (w.at(-1) === "(") throw new Error("Mismatched parentheses");
      T();
    }
    if (p.length !== 1 || !Number.isFinite(p[0])) throw new Error("Cannot calculate");
    return Number(p[0].toPrecision(11)).toString();
  }
  function o(m) {
    if (m === "C") b(r, "");
    else if (m === "⌫") b(r, a(r).slice(0, -1), !0);
    else if (m === "=") try {
      b(r, i(a(r)), !0);
    } catch {
      l();
    }
    else m === "±" ? b(r, a(r).startsWith("-") ? a(r).slice(1) : "-" + a(r), !0) : b(r, a(r) + ({
      "÷": "/",
      "×": "*",
      "−": "-"
    }[m] || m));
  }
  let s = /* @__PURE__ */ W("");
  function l() {
    b(s, "Error"), b(r, ""), setTimeout(() => {
      b(s, "");
    }, 1200);
  }
  const c = [
    ["C"],
    ["⌫"],
    ["%"],
    ["÷", "operator"],
    ["7"],
    ["8"],
    ["9"],
    ["×", "operator"],
    ["4"],
    ["5"],
    ["6"],
    ["−", "operator"],
    ["1"],
    ["2"],
    ["3"],
    ["+", "operator"],
    ["±"],
    ["0"],
    ["."],
    ["=", "operator"]
  ];
  var u = Cx(), f = A(u);
  Ze(f);
  var d = v(f, 2);
  et(d, 21, () => c, (m) => m[0], (m, h) => {
    var p = zx(), w = D(p, !0);
    U(() => {
      Ge(p, 1, Sr(a(h)[1])), X(p, "data-calc", a(h)[0]), R(w, a(h)[0]);
    }), M("click", p, () => o(a(h)[0])), N(m, p);
  }), x(d), x(u), U(() => oi(f, a(s) || a(n))), N(e, u), Pt();
}
rr(["click"]);
function hs(e) {
  return new URL(e, document.baseURI).href;
}
var Ks = null, Js = null;
function wc(e) {
  return new Promise((t, r) => {
    const n = document.querySelector(`script[data-humming-asset="${e}"]`);
    if (n) {
      if (n.dataset.loaded === "true") {
        t();
        return;
      }
      n.addEventListener("load", () => t(), { once: !0 }), n.addEventListener("error", () => r(/* @__PURE__ */ new Error("Could not load " + e)), { once: !0 });
      return;
    }
    const i = document.createElement("script");
    i.src = e, i.dataset.hummingAsset = e, i.async = !0, i.onload = () => {
      i.dataset.loaded = "true", t();
    }, i.onerror = () => r(/* @__PURE__ */ new Error("Could not load " + e)), document.head.append(i);
  });
}
function Rx(e) {
  return new Promise((t) => {
    if (document.querySelector(`link[data-humming-asset="${e}"]`)) {
      t();
      return;
    }
    const r = document.createElement("link");
    r.rel = "stylesheet", r.href = e, r.dataset.hummingAsset = e, r.onload = () => t(), r.onerror = () => t(), document.head.append(r);
  });
}
function Lx() {
  return Ks || (Ks = (async () => {
    const e = Rx(hs("./assets/xterm/xterm.css"));
    if (await wc(hs("./assets/xterm/xterm.js")), await wc(hs("./assets/xterm/addon-fit.js")), await e, !window.Terminal) throw new Error("The terminal emulator did not load.");
  })().catch((e) => {
    throw Ks = null, e;
  })), Ks;
}
function Rp() {
  return Js || (Js = wc(hs("./assets/nano/nano.js")).then(() => {
    if (!window.createNanoModule) throw new Error("The GNU nano module did not load.");
  }).catch((e) => {
    throw Js = null, e;
  })), Js;
}
var On = null;
async function Fx() {
  return await Rp(), window.createNanoModule({
    nanoHooks: {
      readByte: () => On ? On.readByte() : Promise.resolve(-1),
      readPending: () => On ? On.readPending() : -1,
      write: (e, t) => On?.write(e, t)
    },
    locateFile: (e) => hs("./assets/nano/" + e)
  });
}
async function jx(e) {
  const { shell: t, mount: r, onExit: n } = e;
  await Promise.all([Lx(), Rp()]);
  const i = window.Terminal;
  if (!i) throw new Error("The terminal emulator did not load.");
  const o = window.FitAddon, s = typeof o == "function" ? o : o?.FitAddon;
  if (!s) throw new Error("The terminal fit add-on did not load.");
  const l = new i({
    allowProposedApi: !0,
    cursorBlink: !0,
    cursorStyle: "block",
    fontFamily: '"DejaVu Sans Mono", "Cascadia Mono", Consolas, "Liberation Mono", monospace',
    fontSize: 14,
    lineHeight: 1.05,
    scrollback: 200,
    theme: {
      background: "#101418",
      foreground: "#d7dee6",
      cursor: "#f2f6fa",
      cursorAccent: "#101418",
      selectionBackground: "#36506b",
      black: "#1b2026",
      red: "#e06c75",
      green: "#98c379",
      yellow: "#e5c07b",
      blue: "#61afef",
      magenta: "#c678dd",
      cyan: "#56b6c2",
      white: "#d7dee6",
      brightBlack: "#5c6370",
      brightRed: "#ef7b84",
      brightGreen: "#b3d98c",
      brightYellow: "#f0d08c",
      brightBlue: "#7cc0f5",
      brightMagenta: "#d59be6",
      brightCyan: "#72cdd8",
      brightWhite: "#f0f4f8"
    }
  }), c = new s();
  l.loadAddon(c), l.open(r);
  const u = () => {
    try {
      c.fit();
    } catch {
    }
  };
  u(), requestAnimationFrame(u);
  const f = await Fx(), d = await t.nanoMirror(), m = t.nanoSyncRoots(), h = new Set(d.directories);
  try {
    f.FS.mkdirTree("/home/hummingbird");
  } catch {
  }
  for (const $ of d.directories) try {
    f.FS.mkdirTree($);
  } catch {
  }
  for (const [$, me] of Object.entries(d.files)) try {
    f.FS.readFile($, { encoding: "utf8" }) !== me && f.FS.writeFile($, me);
  } catch {
    try {
      f.FS.writeFile($, me);
    } catch {
    }
  }
  let p = e.cwd || "/home/hummingbird";
  try {
    f.FS.chdir(p);
  } catch {
    p = "/home/hummingbird";
    try {
      f.FS.chdir(p);
    } catch {
    }
  }
  f.TTY?.default_tty_ops && (f.TTY.default_tty_ops.ioctl_tiocgwinsz = () => [l.rows, l.cols]);
  const w = [], g = [];
  let S = !1, T = !1, k = !1, y = null, _ = null;
  const E = new TextDecoder("utf-8"), I = new TextEncoder(), C = { dispose() {
  } }, z = { dispose() {
  } }, B = typeof ResizeObserver < "u" ? new ResizeObserver(() => le()) : null;
  let Z = 0;
  function le() {
    S || (Z && cancelAnimationFrame(Z), Z = requestAnimationFrame(() => {
      Z = 0, u();
    }));
  }
  function te($) {
    if (!S)
      for (const me of I.encode($)) g.length ? g.shift()(me) : w.push(me);
  }
  function q() {
    g.length && g.shift()(-2);
  }
  const ge = {
    readByte() {
      return w.length ? Promise.resolve(w.shift()) : S ? Promise.resolve(-1) : new Promise(($) => g.push($));
    },
    readPending() {
      return w.length ? w.shift() : -1;
    },
    write($, me) {
      const ee = E.decode(me, { stream: !0 });
      ee && (ee.includes("\x1B[?1049h") && (k = !0), l.write(ee), k && ee.includes("\x1B[?1049l") && !y && !S && (y = setTimeout(() => {
        xe(0, "");
      }, 60)));
    }
  };
  On = ge, C.dispose = l.onData(($) => te($)).dispose, z.dispose = l.onResize(() => {
    if (!(!T || S)) {
      try {
        f._nano_send_winch?.();
      } catch {
      }
      q();
    }
  }).dispose, B && B.observe(r);
  async function ue() {
    const $ = [], me = [], ee = /* @__PURE__ */ new Set(), ie = /* @__PURE__ */ new Map(), Ee = (fe) => {
      let Se = [];
      try {
        Se = f.FS.readdir(fe);
      } catch {
        return;
      }
      for (const Pe of Se) {
        if (Pe === "." || Pe === "..") continue;
        const Re = fe === "/" ? "/" + Pe : fe + "/" + Pe;
        let Ue;
        try {
          Ue = f.FS.stat(Re);
        } catch {
          continue;
        }
        if (f.FS.isDir(Ue.mode))
          ee.has(Re) || (ee.add(Re), Ee(Re));
        else try {
          const Le = f.FS.readFile(Re, { encoding: "utf8" });
          typeof Le == "string" && ie.set(Re, Le);
        } catch {
        }
      }
    };
    for (const fe of m) try {
      f.FS.isDir(f.FS.stat(fe).mode) && Ee(fe);
    } catch {
    }
    for (const fe of ee)
      h.has(fe) || fe === "/home/hummingbird" || fe === "/home/hummingbird/Workspace" || fe === "/tmp" || await t.nanoMakeDir(fe);
    for (const [fe, Se] of ie)
      if (!(fe.endsWith(".swp") || /\/\.[^/]+\.swp$/.test(fe)) && !(Object.prototype.hasOwnProperty.call(d.files, fe) && d.files[fe] === Se))
        try {
          await t.nanoWrite(fe, Se), $.push(fe);
        } catch {
        }
    for (const fe of Object.keys(d.files))
      if (!ie.has(fe) && m.some((Se) => fe === Se || fe.startsWith(Se + "/")))
        try {
          await t.nanoDelete(fe), me.push(fe);
        } catch {
        }
    return {
      changed: $,
      removed: me
    };
  }
  async function xe($, me) {
    if (S) return;
    S = !0, T = !1, y && clearTimeout(y), _ && clearTimeout(_), Z && cancelAnimationFrame(Z), B?.disconnect();
    try {
      C.dispose();
    } catch {
    }
    try {
      z.dispose();
    } catch {
    }
    for (const ie of g.splice(0)) ie(-1);
    On === ge && (On = null);
    let ee = [];
    try {
      const ie = await ue();
      ee = [...ie.changed, ...ie.removed];
    } catch {
    }
    try {
      l.write(`\r
`);
    } catch {
    }
    await new Promise((ie) => setTimeout(ie, 30));
    try {
      l.dispose();
    } catch {
    }
    n({
      exitCode: $,
      message: me,
      changed: ee
    });
  }
  try {
    l.focus();
  } catch {
  }
  const Oe = t.nanoResolveArgs(e.args);
  T = !0;
  try {
    f.callMain(Oe);
  } catch ($) {
    return await xe(1, $ instanceof Error ? $.message : String($)), {
      focus() {
      },
      paste() {
      },
      getSelection() {
        return "";
      },
      kill() {
      }
    };
  }
  _ = setTimeout(() => {
    S || Ne() || xe(1, k ? "" : "GNU nano exited before the interface opened.");
  }, 1200);
  function Ne() {
    return k ? !0 : g.length > 0 || w.length > 0;
  }
  return {
    focus() {
      try {
        l.focus();
      } catch {
      }
    },
    paste($) {
      try {
        l.paste($);
      } catch {
        te($);
      }
    },
    getSelection() {
      try {
        return l.getSelection();
      } catch {
        return "";
      }
    },
    kill() {
      if (!S) {
        S = !0, T = !1;
        for (const $ of g.splice(0)) $(-1);
        On === ge && (On = null), B?.disconnect(), ue().catch(() => {
        }).finally(() => {
          try {
            l.dispose();
          } catch {
          }
        });
      }
    }
  };
}
var Hx = /* @__PURE__ */ j(`<style>.os-root .os-window .console-app .terminal-floating-cursor {
      display: none;
      width: 7px !important;
      height: 2px !important;
      min-height: 0 !important;
      padding: 0 !important;
      border: 0 !important;
      border-radius: 1px !important;
      background: currentColor !important;
      color: inherit !important;
      opacity: 1;
      pointer-events: none !important;
      animation: terminal-cursor-blink 1.2s step-end infinite !important;
    }
    .os-root .os-window .console-app .terminal-floating-cursor.is-visible {
      display: block !important;
    }
    .os-root .os-window .console-app .console-form input {
      caret-color: transparent !important;
    }</style>`), $x = /* @__PURE__ */ j('<p class="terminal-banner">HummingOS terminal</p>'), Bx = /* @__PURE__ */ j('<p class="console-boot"> </p>'), Wx = /* @__PURE__ */ j('<div class="terminal-command-line"><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <span class="terminal-command-text"> </span></div>'), Ux = /* @__PURE__ */ j("<pre> </pre>"), qx = /* @__PURE__ */ j('<div class="console-output" id="console-output" role="log" aria-label="Terminal scrollback"><!> <!> <!> <form><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <input id="console-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"/></form></div>'), Zx = /* @__PURE__ */ j('<div class="console-nano-loading" role="status">Starting GNU nano…</div>'), Gx = /* @__PURE__ */ j('<div class="console-nano-shell" data-console-nano="true"><!> <div class="console-nano-terminal"></div></div>'), Vx = /* @__PURE__ */ j('<div class="console-app" role="application" aria-label="Console"><!> <div class="terminal-context-menu" id="terminal-context-menu" role="menu" tabindex="-1"><button type="button" data-terminal-action="copy" role="menuitem">Copy selected text</button> <button type="button" data-terminal-action="paste" role="menuitem">Paste</button> <button type="button" data-terminal-action="select-all" role="menuitem">Select all</button> <div class="terminal-context-divider"></div> <button type="button" data-terminal-action="clear" role="menuitem">Clear scrollback</button> <button type="button" data-terminal-action="reset" role="menuitem">Reset terminal</button></div> <span aria-hidden="true"></span></div>');
function Kx(e, t) {
  Ot(t, !0);
  const r = X1(t.api), n = Ti(() => Array.isArray(t.api.bootLog) ? t.api.bootLog : []);
  let i = /* @__PURE__ */ W(je([])), o = /* @__PURE__ */ W(!0), s = /* @__PURE__ */ W(!0), l = /* @__PURE__ */ W(!1), c = /* @__PURE__ */ W(""), u = /* @__PURE__ */ W(je(r.promptPath())), f = /* @__PURE__ */ W(!1), d = /* @__PURE__ */ W(0), m = /* @__PURE__ */ W(0), h = /* @__PURE__ */ W(!1), p = /* @__PURE__ */ W(null), w = /* @__PURE__ */ W(!1), g = /* @__PURE__ */ W(""), S = null, T, k, y, _, E, I, C = 0, z = !1;
  function B() {
    y && (y.scrollTop = y.scrollHeight);
  }
  function Z() {
    b(f, !1);
  }
  function le(H, re) {
    if (!I || !k) return;
    const O = 7, J = 2;
    I.style.left = Math.max(0, Math.min(Math.max(0, k.clientWidth - O - 1), H)) + "px", I.style.top = Math.max(0, Math.min(Math.max(0, k.clientHeight - J), re)) + "px", b(h, !0);
  }
  function te() {
    const H = _;
    if (!H?.isConnected || !k) {
      b(h, !1);
      return;
    }
    if (document.activeElement !== H) {
      b(h, !1);
      return;
    }
    const re = document.createElement("canvas").getContext("2d");
    if (!re) return;
    const O = getComputedStyle(H);
    re.font = `${O.fontStyle} ${O.fontWeight} ${O.fontSize} ${O.fontFamily}`;
    const J = H.getBoundingClientRect(), we = k.getBoundingClientRect(), oe = H.selectionStart ?? H.value.length, De = H.value.slice(0, oe), rt = parseFloat(O.paddingLeft) || 0, wt = parseFloat(O.fontSize) || 13;
    le(J.left - we.left + rt + re.measureText(De).width - H.scrollLeft, J.top - we.top + J.height - Math.max(3, Math.round(wt * 0.28)));
  }
  function q() {
    const H = _;
    if (!H || H.disabled || a(p)) return;
    H.focus({ preventScroll: !0 });
    const re = H.value.length;
    try {
      H.setSelectionRange(re, re);
    } catch {
    }
    requestAnimationFrame(() => {
      z || te();
    });
  }
  function ge(H) {
    H.length && b(i, [...a(i), ...H], !0);
  }
  async function ue(H) {
    if (H.preventDefault(), a(l) || z) return;
    Z();
    const re = a(c).trim();
    if (!re) {
      b(c, ""), await kr(), B(), q();
      return;
    }
    const O = r.promptPath();
    b(l, !0);
    let J;
    try {
      J = await r.submit(re);
    } catch (we) {
      if (z) return;
      b(l, !1), C += 1, ge([{
        id: -C,
        kind: "error",
        text: we instanceof Error ? we.message : String(we)
      }]), b(u, r.promptPath(), !0), b(c, ""), await kr(), B(), q();
      return;
    }
    if (!z) {
      if (J.run?.kind === "nano") {
        C += 1, ge([{
          id: -C,
          kind: "command",
          text: re,
          promptPath: O
        }]), b(u, r.promptPath(), !0), b(c, ""), b(l, !1), b(h, !1), Z(), b(p, {
          args: J.run.args,
          cwd: J.run.cwd
        }, !0), b(w, !0), b(g, ""), await kr(), B(), await xe();
        return;
      }
      J.clear ? (b(i, [], !0), b(o, !!J.showBanner, !0), b(s, !1)) : (C += 1, ge([{
        id: -C,
        kind: "command",
        text: re,
        promptPath: O
      }, ...J.entries])), b(u, r.promptPath(), !0), b(c, ""), b(l, !1), await kr(), B(), q();
    }
  }
  async function xe() {
    const H = a(p);
    if (!(!H || !T))
      try {
        S && (S.kill(), S = null);
        const re = await jx({
          shell: r,
          args: H.args,
          cwd: H.cwd,
          mount: T,
          onExit: (O) => {
            Oe(O);
          }
        });
        if (z || !a(p) || H !== a(p)) {
          re.kill();
          return;
        }
        S = re, b(w, !1), re.focus();
      } catch (re) {
        b(w, !1), S = null, await Oe({
          exitCode: 1,
          message: re instanceof Error ? re.message : String(re),
          changed: []
        });
      }
  }
  async function Oe(H) {
    if (S = null, b(p, null), b(w, !1), z) return;
    const re = H.changed.length ? " · " + H.changed.length + " file" + (H.changed.length === 1 ? "" : "s") + " saved" : "", O = H.message ? H.message : "GNU nano closed" + re;
    ge([{
      id: -++C,
      kind: H.exitCode ? "error" : "muted",
      text: O
    }]), b(u, r.promptPath(), !0), await kr(), B(), q();
  }
  async function Ne(H) {
    if (requestAnimationFrame(() => {
      z || te();
    }), H.key === "ArrowUp") {
      const re = r.historyUp();
      if (re !== null) {
        H.preventDefault(), b(c, re, !0), await kr();
        const O = a(c).length;
        try {
          _.setSelectionRange(O, O);
        } catch {
        }
        requestAnimationFrame(() => te());
      }
    } else if (H.key === "ArrowDown") {
      const re = r.historyDown();
      if (re !== null) {
        H.preventDefault(), b(c, re, !0), await kr();
        const O = a(c).length;
        try {
          _.setSelectionRange(O, O);
        } catch {
        }
        requestAnimationFrame(() => te());
      }
    } else if (H.key === "Tab") {
      H.preventDefault();
      const re = _?.selectionStart ?? a(c).length, O = r.complete(a(c), re);
      O.printed && ge([{
        id: -++C,
        kind: "muted",
        text: O.printed
      }]), b(c, O.value, !0), await kr();
      try {
        _.setSelectionRange(O.cursor, O.cursor);
      } catch {
      }
      B(), te();
    } else (H.ctrlKey || H.metaKey) && H.key.toLowerCase() === "l" ? (H.preventDefault(), b(i, [], !0), b(o, !1), b(s, !1), await kr(), B(), q()) : H.key === "Escape" && Z();
  }
  function $(H) {
    H.key === "Escape" && Z();
  }
  async function me(H) {
    if (E?.contains(H.target)) return;
    if (a(p)) {
      if (H.target?.closest(".terminal-context-menu")) return;
      S?.focus();
      return;
    }
    const re = _;
    if (!(!re || re.disabled)) {
      if (H.target === re) {
        re.focus({ preventScroll: !0 }), requestAnimationFrame(() => te());
        return;
      }
      window.getSelection()?.toString() || q();
    }
  }
  function ee(H) {
    if (a(f) && E && !E.contains(H.target) && Z(), H.button !== 0 || a(p)) return;
    const re = H.target;
    !re || E?.contains(re) || re === _ && requestAnimationFrame(() => {
      z || te();
    });
  }
  function ie() {
    te();
  }
  function Ee(H) {
    H.target === _ && te();
  }
  function fe(H) {
    H.target === _ && te();
  }
  function Se(H) {
    const re = H.relatedTarget;
    re && k?.contains(re) || b(h, !1);
  }
  function Pe() {
    document.activeElement === _ && requestAnimationFrame(() => {
      z || te();
    });
  }
  function Re() {
    document.activeElement === _ && requestAnimationFrame(() => {
      z || te();
    });
  }
  function Ue() {
    if (z || a(p)) return;
    const H = _;
    !H || H.disabled || (document.activeElement === H || document.activeElement === document.body ? q() : requestAnimationFrame(() => {
      z || te();
    }));
  }
  function Le() {
    b(h, !1);
  }
  function at(H) {
    if (H.preventDefault(), !k) return;
    const re = k.getBoundingClientRect();
    b(d, Math.max(4, Math.min(re.width - 196, H.clientX - re.left)), !0), b(m, Math.max(4, Math.min(re.height - 214, H.clientY - re.top)), !0), b(f, !0);
  }
  async function Fe() {
    let H = (a(p) && S ? S.getSelection() : "") || window.getSelection()?.toString() || "";
    const re = _;
    if (!H && re && re.selectionStart !== re.selectionEnd && (H = re.value.slice(re.selectionStart ?? 0, re.selectionEnd ?? 0)), !H) {
      t.api.showToast("Select terminal text to copy.");
      return;
    }
    try {
      await navigator.clipboard.writeText(H), t.api.showToast("Copied selected text.");
    } catch {
      const O = document.createElement("textarea");
      O.value = H, document.body.append(O), O.select();
      try {
        document.execCommand("copy"), t.api.showToast("Copied selected text.");
      } catch {
        t.api.showToast("Clipboard access was blocked.");
      }
      O.remove();
    }
  }
  async function We() {
    const H = _;
    if (!(!a(p) && !H))
      try {
        const re = await navigator.clipboard.readText();
        if (a(p) && S) {
          S.focus(), S.paste(re);
          return;
        }
        if (!H) return;
        H.focus();
        const O = H.selectionStart ?? H.value.length, J = H.selectionEnd ?? H.value.length;
        H.setRangeText(re, O, J, "end"), b(c, H.value, !0), requestAnimationFrame(() => te());
      } catch {
        t.api.showToast("Clipboard access was blocked. Use Ctrl+V in the prompt.");
      }
  }
  function pt() {
    if (!y) return;
    const H = document.createRange();
    H.selectNodeContents(y);
    const re = window.getSelection();
    re && (re.removeAllRanges(), re.addRange(H));
  }
  async function lt(H) {
    Z(), !(a(p) && (H === "clear" || H === "reset" || H === "select-all")) && (H === "copy" ? await Fe() : H === "paste" ? await We() : H === "select-all" ? pt() : H === "clear" ? (b(i, [], !0), b(o, !1), b(s, !1)) : H === "reset" && (b(i, [], !0), b(s, !1), b(o, !0), await kr(), B(), q()), (H === "copy" || H === "paste" || H === "select-all") && (await kr(), te()));
  }
  function ct(H) {
    const re = H.target.closest("[data-terminal-action]");
    re?.dataset.terminalAction && lt(re.dataset.terminalAction);
  }
  Ar(() => {
    const H = () => {
      _ === document.activeElement && te();
    }, re = () => {
      _ === document.activeElement && te();
    };
    return window.addEventListener("resize", H), window.addEventListener("focus", Ue), window.addEventListener("blur", Le), document.addEventListener("selectionchange", Pe), _?.addEventListener("scroll", re, { passive: !0 }), B(), q(), () => {
      z = !0, S && (S.kill(), S = null), window.removeEventListener("resize", H), window.removeEventListener("focus", Ue), window.removeEventListener("blur", Le), document.removeEventListener("selectionchange", Pe), _?.removeEventListener("scroll", re);
    };
  });
  var ce = Vx();
  fh("sg1c37", (H) => {
    var re = Hx();
    N(H, re);
  });
  var ke = A(ce), Me = (H) => {
    var re = qx(), O = A(re), J = (Te) => {
      var nt = $x();
      N(Te, nt);
    };
    se(O, (Te) => {
      a(o) && Te(J);
    });
    var we = v(O, 2), oe = (Te) => {
      var nt = Xr(), mt = Tt(nt);
      et(mt, 17, () => n, mo, (wr, Xt) => {
        var lr = Bx(), Zt = D(lr, !0);
        U((Ke) => R(Zt, Ke), [() => J1(a(Xt))]), N(wr, lr);
      }), N(Te, nt);
    };
    se(we, (Te) => {
      a(s) && Te(oe);
    });
    var De = v(we, 2);
    et(De, 17, () => a(i), (Te) => Te.id, (Te, nt) => {
      var mt = Xr(), wr = Tt(mt), Xt = (Zt) => {
        var Ke = Wx(), ft = A(Ke), Gt = v(A(ft), 2), hr = D(Gt, !0);
        pn(), x(ft);
        var Bt = v(ft, 2), zr = D(Bt, !0);
        x(Ke), U(() => {
          R(hr, a(nt).promptPath), R(zr, a(nt).text);
        }), N(Zt, Ke);
      }, lr = (Zt) => {
        var Ke = Ux(), ft = D(Ke, !0);
        U(() => {
          Ge(Ke, 1, "terminal-result" + (a(nt).kind === "error" ? " terminal-error" : a(nt).kind === "muted" ? " terminal-muted" : a(nt).kind === "hummingfetch" ? " hummingfetch-output" : "")), R(ft, a(nt).text);
        }), N(Zt, Ke);
      };
      se(wr, (Zt) => {
        a(nt).kind === "command" ? Zt(Xt) : Zt(lr, -1);
      }), N(Te, mt);
    });
    var rt = v(De, 2), wt = A(rt), Q = v(A(wt), 2), V = D(Q, !0);
    pn(), x(wt);
    var he = v(wt, 2);
    Ze(he), gt(he, (Te) => _ = Te, () => _), x(rt), x(re), gt(re, (Te) => y = Te, () => y), U(() => {
      Ge(rt, 1, Sr(a(l) ? "console-form terminal-submitted-line" : "console-form")), R(V, a(u)), he.disabled = a(l), Ge(he, 1, Sr(a(l) ? "terminal-submitted-input" : void 0));
    }), sr("scroll", re, Re), sr("submit", rt, ue), M("keydown", he, Ne), sr("select", he, ie), gr(he, () => a(c), (Te) => b(c, Te)), N(H, re);
  }, Dt = (H) => {
    var re = Gx(), O = A(re), J = (oe) => {
      var De = Zx();
      N(oe, De);
    };
    se(O, (oe) => {
      a(w) && oe(J);
    });
    var we = v(O, 2);
    gt(we, (oe) => T = oe, () => T), x(re), N(H, re);
  };
  se(ke, (H) => {
    a(p) ? H(Dt, -1) : H(Me);
  });
  var xt = v(ke, 2);
  gt(xt, (H) => E = H, () => E);
  var ut = v(xt, 2);
  gt(ut, (H) => I = H, () => I), x(ce), gt(ce, (H) => k = H, () => k), U(() => {
    X(xt, "hidden", !a(f)), Yn(xt, `left:${a(d) ?? ""}px;top:${a(m) ?? ""}px`), Ge(ut, 1, Sr(a(h) ? "terminal-floating-cursor is-visible" : "terminal-floating-cursor"));
  }), M("contextmenu", ce, at), M("click", ce, me), M("pointerdown", ce, ee), M("keydown", ce, $), M("input", ce, ie), M("keyup", ce, Ee), M("focusin", ce, fe), M("focusout", ce, Se), M("click", xt, ct), M("keydown", xt, $), N(e, ce), Pt();
}
rr([
  "contextmenu",
  "click",
  "pointerdown",
  "keydown",
  "input",
  "keyup",
  "focusin",
  "focusout"
]);
var Dl = /* @__PURE__ */ new Map(), Jx = /* @__PURE__ */ j('<button type="button"> </button>'), Yx = /* @__PURE__ */ j('<img alt=""/>'), Xx = /* @__PURE__ */ j('<button type="button" class="settings-picture-button">Remove picture</button>'), Qx = /* @__PURE__ */ j('<p class="settings-avatar-error" role="alert"> </p>'), e2 = /* @__PURE__ */ j("<option> </option>"), t2 = /* @__PURE__ */ j('<button type="button"><i></i> </button>'), r2 = /* @__PURE__ */ j('<label class="setting-range"><span><b>Monochrome icon color</b></span> <input id="monochrome-icon-color" type="color"/> <output> </output></label>'), n2 = /* @__PURE__ */ j('<img class="wall-swatch" alt="" loading="lazy" decoding="async"/>'), i2 = /* @__PURE__ */ j('<span class="wall-swatch wall-swatch-flurry" aria-hidden="true"></span>'), o2 = /* @__PURE__ */ j('<button type="button"><!> <b> </b></button>'), s2 = /* @__PURE__ */ j('<div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small> <button type="button" class="settings-link">Refresh</button></div>'), a2 = /* @__PURE__ */ j('<span class="settings-app-icon"><!></span>'), l2 = /* @__PURE__ */ j('<label><input type="checkbox"/> <span> </span></label>'), c2 = /* @__PURE__ */ j('<div class="settings-app-perms"></div>'), u2 = /* @__PURE__ */ j('<p class="settings-app-noperms">No permissions requested.</p>'), f2 = /* @__PURE__ */ j('<div class="settings-app-card"><div class="settings-app-head"><!> <div class="settings-app-title"><b> </b> <small> </small></div></div> <!> <div class="settings-app-actions"><button type="button">Open</button> <button type="button" class="settings-uninstall">Uninstall</button></div></div>'), d2 = /* @__PURE__ */ j('<div class="settings-apps"></div>'), h2 = /* @__PURE__ */ j('<p class="settings-apps-empty">No installed applications yet.</p>'), p2 = /* @__PURE__ */ j('<p class="settings-inline-note" id="disk-note"> </p>'), m2 = /* @__PURE__ */ j('<div class="settings-app"><aside class="settings-sidebar"><b>Settings</b> <label class="settings-search"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.6" fill="none" stroke="currentColor" stroke-width="1.5"></circle><path d="M10.5 10.5L14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg> <input id="settings-search" type="search" placeholder="Search settings" aria-label="Search settings" autocomplete="off" spellcheck="false"/></label> <!></aside> <div class="settings-page"><p class="settings-search-empty" id="settings-search-empty">No settings match your search.</p> <section class="settings-account" id="settings-account"><h2>Account</h2> <div class="settings-account-row"><span class="settings-account-avatar" aria-hidden="true"><!></span> <div class="settings-account-info"><b> </b></div> <button type="button" class="settings-signin" data-action="signin"> </button></div> <div class="settings-picture-actions"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden=""/> <button type="button" class="settings-picture-button"> </button> <!></div> <!> <label class="setting-check"><span><b>Login screen when HummingOS opens</b></span> <input id="lock-on-open" type="checkbox"/></label> <label class="setting-check settings-select-row"><span><b>Automatic locking</b></span> <select id="auto-lock-minutes"></select></label></section> <section id="settings-appearance"><h2>Appearance</h2> <div class="theme-grid"></div> <label class="setting-range"><span><b>Accent color</b></span> <input type="color" id="accent-color"/></label> <label class="setting-check settings-select-row"><span><b>Text size</b></span> <select id="font-scale"><option>Small (90%)</option><option>Normal (100%)</option><option>Large (110%)</option><option>Extra large (120%)</option></select></label> <label class="setting-check settings-select-row"><span><b>Desktop zoom</b></span> <select id="zoom-level"><option>75%</option><option>80%</option><option>90%</option><option>100%</option><option>110%</option><option>125%</option><option>150%</option></select></label> <label class="setting-check"><span><b>Hummingbird app icons</b></span> <input id="hummingbird-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Monochrome app icons</b></span> <input id="monochrome-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Colorize monochrome icons</b></span> <input id="monochrome-icon-tint" type="checkbox"/></label> <!> <label class="setting-range"><span><b>App icon size</b></span> <input id="app-icon-size" type="range" min="24" max="64" step="1"/> <output id="app-icon-size-value"> </output></label> <label class="setting-range"><span><b>App corner roundness</b></span> <input id="app-corner-radius" type="range" min="0" max="24" step="1"/> <output id="app-corner-radius-value"> </output></label> <label class="setting-range"><span><b>App icon roundness</b></span> <input id="app-icon-radius" type="range" min="0" max="50" step="1"/> <output id="app-icon-radius-value"> </output></label> <label class="setting-check"><span><b>Animations</b></span> <input id="animations" type="checkbox"/></label></section> <section id="settings-background"><h2>Desktop background</h2> <div class="wall-grid"></div> <div class="wall-apply-row"><span> </span> <button type="button" data-wall-apply="">Apply</button></div></section> <section id="settings-taskbar"><h2>Home taskbar</h2> <div class="theme-grid taskbar-mode-grid"><button type="button" data-taskbar-mode="docked"><i class="swatch docked"></i>Docked</button> <button type="button" data-taskbar-mode="floating"><i class="swatch floating"></i>Floating island</button></div> <label class="setting-check"><span><b>Liquid glass</b></span> <input id="taskbar-liquid-glass" type="checkbox"/></label> <label class="setting-check"><span><b>Automatically hide Home taskbar</b></span> <input id="taskbar-autohide" type="checkbox"/></label> <label class="setting-range"><span><b>Taskbar transparency</b></span> <input id="taskbar-transparency" type="range" min="0" max="90" step="1"/> <output id="taskbar-transparency-value"> </output></label> <label class="setting-check settings-select-row"><span><b>Icon size</b></span> <select id="taskbar-icon-size"><option>Small</option><option>Normal</option><option>Large</option></select></label> <label class="setting-check"><span><b>Show seconds in clock</b></span> <input id="taskbar-show-seconds" type="checkbox"/></label> <label class="setting-check"><span><b>24-hour clock</b></span> <input id="clock-24h" type="checkbox"/></label></section> <section id="settings-desktop"><h2>Desktop</h2> <label class="setting-check"><span><b>Show desktop icons</b></span> <input id="show-desktop-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Reduce motion</b></span> <input id="reduce-motion" type="checkbox"/></label> <div class="settings-action-row"><button type="button" class="settings-startup">Reset desktop settings</button></div></section> <section id="settings-browser"><h2>Launch tab</h2> <label class="field"><b>Open HummingOS in</b> <select id="hummingos-launch-mode"><option>Normal page</option><option>about:blank</option><option>blob:</option></select></label> <p>When you revisit the HummingOS page, it shows a launch button for this mode. The button opens HummingOS in a new browser tab with a blob or about:blank address. Each launch gets a new blob address.</p></section> <section id="settings-applications"><h2>Applications</h2> <div class="settings-app-actions"><input type="file" accept=".hmng,application/x-hummingos-package" hidden=""/> <input type="file" accept=".html,.htm,text/html" hidden=""/> <button type="button" class="settings-startup">Install .hmng package</button> <button type="button" class="settings-startup">Import HTML app</button></div> <!> <!></section> <section id="settings-files"><h2>Files &amp; disk</h2> <label class="setting-range"><span><b>Disk size</b></span> <input id="disk-size" type="number" min="1" max="1024" step="1"/> <output>GB</output></label> <div class="settings-action-row"><button type="button" class="settings-startup" id="disk-apply"> </button> <button type="button" class="settings-startup">Refresh storage</button></div> <!> <div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small></div> <div class="settings-action-row"><button type="button" class="settings-startup settings-logout">Clear browser data</button></div></section> <section id="settings-network"><h2>Network</h2> <dl class="settings-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Origin</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div></dl> <p>Lightweight mode is in HummingWeb → Customize HummingProxy → Browsing mode. It loads sites directly with your internet connection and no proxy.</p></section> <section id="settings-about"><h2>About this desktop</h2> <div class="settings-action-row"><button type="button" data-action="logout" class="settings-startup settings-logout" title="Lock HummingOS and return to the login screen">Log out / Lock screen</button> <button type="button" data-action="startup" class="settings-startup">Return to startup</button></div></section></div></div>');
function v2(e, t) {
  Ot(t, !0);
  let r = Qn(t, "controller", 7), n = /* @__PURE__ */ W(null);
  const i = /* @__PURE__ */ ve(() => a(n) ?? r().prefs.wallpaper);
  let o = /* @__PURE__ */ W(je({})), s, l, c, u = /* @__PURE__ */ W(""), f = /* @__PURE__ */ W(!1), d = /* @__PURE__ */ W(null), m = /* @__PURE__ */ W(!1), h = /* @__PURE__ */ W(null), p = /* @__PURE__ */ W(10), w = /* @__PURE__ */ W(!1), g = /* @__PURE__ */ W(""), S = /* @__PURE__ */ W("#2f7fb8"), T, k = /* @__PURE__ */ W("account"), y = /* @__PURE__ */ W(""), _ = /* @__PURE__ */ W(!1);
  const E = [
    "account",
    "appearance",
    "background",
    "taskbar",
    "desktop",
    "browser",
    "applications",
    "files",
    "network",
    "about"
  ], I = {
    account: "Account",
    appearance: "Appearance",
    background: "Desktop background",
    taskbar: "Home taskbar",
    desktop: "Desktop",
    browser: "Launch tab",
    applications: "Applications",
    files: "Files & disk",
    network: "Network",
    about: "About"
  };
  function C(F) {
    if (!T) return;
    const Y = F.trim().toLowerCase();
    let pe = !1;
    for (const ye of Array.from(T.querySelectorAll(":scope > section"))) {
      const kt = ye.querySelector("h2"), mr = !!(Y && (kt?.textContent || "").toLowerCase().includes(Y));
      let cr = !Y || mr;
      for (const Kt of Array.from(ye.children)) {
        if (Kt === kt) {
          Kt.hidden = !1;
          continue;
        }
        if (!(Kt instanceof HTMLElement)) continue;
        const Ur = !Y || mr || (Kt.textContent || "").toLowerCase().includes(Y);
        Kt.hidden = !Ur, Ur && (cr = !0);
      }
      ye.hidden = !cr, cr && (pe = !0);
      const _r = ye.id.replace(/^settings-/, ""), Tr = document.querySelector(`[data-settings-jump="${_r}"]`);
      Tr && (Tr.hidden = !!Y && !cr);
    }
    b(_, !!Y && !pe, !0);
  }
  dr(() => {
    C(a(y));
  });
  function z(F) {
    b(k, F, !0);
    const Y = document.getElementById("settings-" + F);
    if (!Y || !T) return;
    const pe = T.scrollTop + Y.getBoundingClientRect().top - T.getBoundingClientRect().top - 8;
    T.scrollTo({
      top: Math.max(0, pe),
      behavior: r().prefs.reduceMotion || !r().prefs.animations ? "auto" : "smooth"
    });
  }
  function B() {
    if (!T) return;
    const F = T.getBoundingClientRect().top;
    let Y = E[0];
    for (const pe of E) {
      const ye = document.getElementById("settings-" + pe);
      ye && ye.getBoundingClientRect().top - F <= 30 && (Y = pe);
    }
    Y !== a(k) && b(k, Y, !0);
  }
  const Z = /* @__PURE__ */ ve(() => r().activeAccount), le = /* @__PURE__ */ ve(() => r().apps.filter((F) => F.source !== "builtin")), te = /* @__PURE__ */ ve(() => !a(d)?.quota || !a(d)?.usage ? 0 : Math.min(100, Math.round(a(d).usage / a(d).quota * 1e3) / 10));
  function q(F) {
    const Y = Number(F) || 0;
    return Y < 1024 ? Y + " B" : Y < 1048576 ? (Y / 1024).toFixed(1) + " KB" : Y < 1073741824 ? (Y / 1048576).toFixed(1) + " MB" : (Y / 1073741824).toFixed(2) + " GB";
  }
  async function ge(F, Y) {
    if (a(o)[F]) return;
    const pe = Dl.get(F);
    if (pe) {
      b(o, {
        ...a(o),
        [F]: pe
      }, !0);
      return;
    }
    const ye = Cp(F);
    if (ye)
      try {
        if (typeof createImageBitmap == "function") {
          const kt = await fetch(`./assets/wallpapers/${Y}`, { cache: "force-cache" });
          if (!kt.ok) throw new Error("HTTP " + kt.status);
          const mr = await kt.blob(), cr = await createImageBitmap(mr, {
            resizeWidth: 360,
            resizeHeight: 204,
            resizeQuality: "low"
          }), _r = document.createElement("canvas");
          _r.width = cr.width, _r.height = cr.height;
          const Tr = _r.getContext("2d", { alpha: !1 });
          if (Tr) {
            Tr.drawImage(cr, 0, 0, _r.width, _r.height), cr.close?.();
            let Kt = await new Promise((Ur) => _r.toBlob(Ur, "image/webp", 0.58));
            if (Kt || (Kt = await new Promise((Ur) => _r.toBlob(Ur, "image/jpeg", 0.58))), Kt) {
              const Ur = URL.createObjectURL(Kt);
              Dl.set(F, Ur), b(o, {
                ...a(o),
                [F]: Ur
              }, !0);
              return;
            }
          }
          cr.close?.();
        }
        Dl.set(F, ye), b(o, {
          ...a(o),
          [F]: ye
        }, !0);
      } catch {
        b(o, {
          ...a(o),
          [F]: ye
        }, !0);
      }
  }
  async function ue() {
    try {
      b(d, await r().storage?.storageEstimate?.() || null, !0);
    } catch {
      b(d, null);
    }
    try {
      b(h, await navigator.storage?.persisted?.() ?? null, !0);
    } catch {
    }
    if (!a(g)) {
      const F = Math.max(10, Math.round((a(d)?.quota || 0) / 1073741824 * 10) / 10);
      b(p, r().prefs.virtualDiskGb || F, !0);
    }
  }
  async function xe() {
    b(w, !0), b(g, "");
    const F = Math.max(1, Math.min(1024, Number(a(p)) || 10));
    b(p, F, !0);
    try {
      navigator.storage?.persist && await navigator.storage.persist(), b(h, await navigator.storage?.persisted?.() ?? a(h), !0);
      const Y = r().storage;
      Y?.setSystemMetadata && await Y.setSystemMetadata("virtualDiskGb", F), r().prefs.virtualDiskGb = F, r().savePrefs(), b(d, await r().storage?.storageEstimate?.() || a(d), !0);
      const pe = (a(d)?.quota || 0) / 1073741824;
      b(g, `Disk size set to ${F} GB in HummingOS. This browser allows about ${pe.toFixed(1)} GB of storage for this site, so the real limit is ${Math.min(F, pe).toFixed(1)} GB.`);
    } catch (Y) {
      b(g, Y instanceof Error ? Y.message : String(Y), !0);
    } finally {
      b(w, !1);
    }
  }
  async function Oe() {
    if (await r().confirm({
      title: "Clear all HummingOS data?",
      message: "This removes files, apps, accounts and settings stored in this browser.",
      confirmLabel: "Clear data",
      danger: !0
    }))
      try {
        if (navigator.storage?.getDirectory) {
          const F = await navigator.storage.getDirectory();
          for await (const [Y] of F.entries()) try {
            await F.removeEntry(Y, { recursive: !0 });
          } catch {
          }
        }
        r().showToast("Browser data cleared. Reload to start fresh.");
      } catch (F) {
        r().showToast(F instanceof Error ? F.message : String(F), "error");
      }
  }
  Ar(() => {
    let F = !1;
    return (async () => {
      for (const Y of ds) {
        if (F) return;
        Y.file && await ge(Y.id, Y.file);
      }
    })(), ue(), (async () => {
      try {
        const Y = r().storage, pe = Number(await Y?.getSystemMetadata?.("virtualDiskGb", 0));
        pe > 0 ? b(p, pe, !0) : b(p, r().prefs.virtualDiskGb || a(p), !0), b(S, r().prefs.accentColor || "#2f7fb8", !0);
      } catch {
      }
    })(), () => {
      F = !0;
    };
  });
  function Ne() {
    r().setWallpaper(a(i)), r().showToast("Desktop background applied");
  }
  async function $(F) {
    const Y = F.currentTarget, pe = Y.files?.[0];
    if (Y.value = "", !(!pe || !a(Z))) {
      b(u, ""), b(f, !0);
      try {
        await r().updateAvatar(a(Z).id, pe);
      } catch (ye) {
        b(u, ye instanceof Error ? ye.message : String(ye), !0);
      } finally {
        b(f, !1);
      }
    }
  }
  async function me() {
    if (a(Z)) {
      b(u, "");
      try {
        await r().removeAvatar(a(Z).id);
      } catch (F) {
        b(u, F instanceof Error ? F.message : String(F), !0);
      }
    }
  }
  async function ee(F) {
    const Y = F.currentTarget, pe = Y.files?.[0];
    if (Y.value = "", !!pe) {
      b(m, !0);
      try {
        const ye = new Uint8Array(await pe.arrayBuffer());
        await r().promptInstallHmng(ye, pe.name);
      } catch (ye) {
        r().showToast(ye instanceof Error ? ye.message : String(ye), "error");
      } finally {
        b(m, !1);
      }
    }
  }
  async function ie(F) {
    const Y = F.currentTarget, pe = Y.files?.[0];
    if (Y.value = "", !!pe)
      try {
        if (pe.size > 4194304) throw new Error("HTML apps up to 4 MB can be imported here. Use an HMNG package for larger apps.");
        const ye = await pe.text();
        await r().installHtmlText(ye, pe.name);
      } catch (ye) {
        r().showToast(ye instanceof Error ? ye.message : String(ye), "error");
      }
  }
  function Ee(F, Y) {
    const pe = F.grantedPermissions || [], ye = pe.includes(Y) ? pe.filter((kt) => kt !== Y) : [...pe, Y];
    r().setAppPermissions(F.id, ye);
  }
  function fe(F) {
    return F.runtime === "hmng" ? "HMNG executable" : "HTML application";
  }
  function Se(F) {
    r().prefs.taskbarTransparency = Math.max(0, Math.min(90, Number(F) || 0));
  }
  function Pe(F) {
    r().prefs.appCornerRadius = Math.max(0, Math.min(24, Math.round(Number(F) || 0)));
  }
  function Re(F) {
    r().prefs.appIconRadius = Math.max(0, Math.min(50, Math.round(Number(F) || 0)));
  }
  function Ue(F) {
    r().prefs.appIconSize = Math.max(24, Math.min(64, Math.round(Number(F) || 0)));
  }
  var Le = m2(), at = A(Le), Fe = v(A(at), 2), We = v(A(Fe), 2);
  Ze(We), x(Fe);
  var pt = v(Fe, 2);
  et(pt, 17, () => E, mo, (F, Y) => {
    var pe = Jx();
    let ye;
    var kt = D(pe, !0);
    U(() => {
      X(pe, "data-settings-jump", a(Y)), ye = Ge(pe, 1, "", null, ye, { active: a(k) === a(Y) }), R(kt, I[a(Y)] || a(Y));
    }), M("click", pe, () => z(a(Y))), N(F, pe);
  }), x(at);
  var lt = v(at, 2), ct = A(lt), ce = v(ct, 2), ke = v(A(ce), 2), Me = A(ke), Dt = A(Me), xt = (F) => {
    var Y = Yx();
    U(() => X(Y, "src", r().avatar)), N(F, Y);
  }, ut = (F) => {
    var Y = fn();
    U((pe) => R(Y, pe), [() => ss(r().displayName)]), N(F, Y);
  };
  se(Dt, (F) => {
    r().avatar ? F(xt) : F(ut, -1);
  }), x(Me);
  var H = v(Me, 2), re = A(H), O = D(re, !0);
  x(H);
  var J = v(H, 2), we = D(J, !0);
  x(ke);
  var oe = v(ke, 2), De = A(oe);
  gt(De, (F) => s = F, () => s);
  var rt = v(De, 2), wt = D(rt, !0), Q = v(rt, 2), V = (F) => {
    var Y = Xx();
    U(() => Y.disabled = a(f)), M("click", Y, me), N(F, Y);
  };
  se(Q, (F) => {
    a(Z)?.avatar && F(V);
  }), x(oe);
  var he = v(oe, 2), Te = (F) => {
    var Y = Qx(), pe = D(Y, !0);
    U(() => R(pe, a(u))), N(F, Y);
  };
  se(he, (F) => {
    a(u) && F(Te);
  });
  var nt = v(he, 2), mt = v(A(nt), 2);
  Ze(mt), x(nt);
  var wr = v(nt, 2), Xt = v(A(wr), 2);
  et(Xt, 21, () => TS, (F) => F.value, (F, Y) => {
    var pe = e2(), ye = D(pe, !0), kt = {};
    U((mr) => {
      R(ye, a(Y).label), kt !== (kt = mr) && (pe.value = (pe.__value = kt) ?? "");
    }, [() => String(a(Y).value)]), N(F, pe);
  }), x(Xt);
  var lr;
  $i(Xt), x(wr), x(ce);
  var Zt = v(ce, 2), Ke = v(A(Zt), 2);
  et(Ke, 21, () => zp, (F) => F.id, (F, Y) => {
    var pe = t2(), ye = A(pe), kt = v(ye, 1, !0);
    x(pe), U(() => {
      Ge(pe, 1, Sr(r().prefs.theme === a(Y).id ? "selected" : "")), X(pe, "data-theme-choice", a(Y).id), Ge(ye, 1, `swatch ${a(Y).id ?? ""}`), R(kt, a(Y).label);
    }), M("click", pe, () => r().setTheme(a(Y).id)), N(F, pe);
  }), x(Ke);
  var ft = v(Ke, 2), Gt = v(A(ft), 2);
  Ze(Gt), x(ft);
  var hr = v(ft, 2), Bt = v(A(hr), 2), zr = A(Bt);
  zr.value = zr.__value = "90";
  var Qt = v(zr);
  Qt.value = Qt.__value = "100";
  var tt = v(Qt);
  tt.value = tt.__value = "110";
  var At = v(tt);
  At.value = At.__value = "120", x(Bt);
  var er;
  $i(Bt), x(hr);
  var Wr = v(hr, 2), nr = v(A(Wr), 2), br = A(nr);
  br.value = br.__value = "75";
  var Ir = v(br);
  Ir.value = Ir.__value = "80";
  var _n = v(Ir);
  _n.value = _n.__value = "90";
  var it = v(_n);
  it.value = it.__value = "100";
  var qe = v(it);
  qe.value = qe.__value = "110";
  var Rt = v(qe);
  Rt.value = Rt.__value = "125";
  var Vt = v(Rt);
  Vt.value = Vt.__value = "150", x(nr);
  var Wt;
  $i(nr), x(Wr);
  var Cr = v(Wr, 2), on = v(A(Cr), 2);
  Ze(on), x(Cr);
  var sn = v(Cr, 2), zi = v(A(sn), 2);
  Ze(zi), x(sn);
  var ei = v(sn, 2), yn = v(A(ei), 2);
  Ze(yn), x(ei);
  var Ci = v(ei, 2), To = (F) => {
    var Y = r2(), pe = v(A(Y), 2);
    Ze(pe);
    var ye = v(pe, 2), kt = D(ye, !0);
    x(Y), U(() => {
      oi(pe, r().prefs.monochromeIconColor), R(kt, r().prefs.monochromeIconColor);
    }), M("input", pe, (mr) => r().setPref("monochromeIconColor", mr.currentTarget.value)), N(F, Y);
  };
  se(Ci, (F) => {
    r().prefs.monochromeIconTint && F(To);
  });
  var Di = v(Ci, 2), Rn = v(A(Di), 2);
  Ze(Rn);
  var Oo = v(Rn, 2), He = D(Oo);
  x(Di);
  var Je = v(Di, 2), ir = v(A(Je), 2);
  Ze(ir);
  var Dr = v(ir, 2), no = D(Dr);
  x(Je);
  var Ri = v(Je, 2), Ln = v(A(Ri), 2);
  Ze(Ln);
  var Po = v(Ln, 2), nl = D(Po);
  x(Ri);
  var io = v(Ri, 2), Li = v(A(io), 2);
  Ze(Li), x(io), x(Zt);
  var Mo = v(Zt, 2), No = v(A(Mo), 2);
  et(No, 21, () => ds, (F) => F.id, (F, Y) => {
    var pe = o2(), ye = A(pe), kt = (Tr) => {
      var Kt = n2();
      U(() => {
        X(Kt, "src", a(o)[a(Y).id] || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="), X(Kt, "data-wallpaper-preview", a(Y).id);
      }), N(Tr, Kt);
    }, mr = (Tr) => {
      var Kt = i2();
      U(() => X(Kt, "data-wallpaper-preview", a(Y).id)), N(Tr, Kt);
    };
    se(ye, (Tr) => {
      a(Y).file ? Tr(kt) : Tr(mr, -1);
    });
    var cr = v(ye, 2), _r = D(cr, !0);
    x(pe), U(() => {
      Ge(pe, 1, Sr(a(i) === a(Y).id ? "selected" : "")), X(pe, "data-wall-choice", a(Y).id), R(_r, a(Y).label);
    }), M("click", pe, () => {
      b(n, a(Y).id, !0);
    }), N(F, pe);
  }), x(No);
  var Ps = v(No, 2), Ms = A(Ps), il = D(Ms, !0), Ns = v(Ms, 2);
  x(Ps), x(Mo);
  var zo = v(Mo, 2), Co = v(A(zo), 2), Do = A(Co), zs = v(Do, 2);
  x(Co);
  var P = v(Co, 2), L = v(A(P), 2);
  Ze(L), x(P);
  var G = v(P, 2), ne = v(A(G), 2);
  Ze(ne), x(G);
  var be = v(G, 2), _e = v(A(be), 2);
  Ze(_e);
  var Ie = v(_e, 2), ot = D(Ie);
  x(be);
  var Be = v(be, 2), ze = v(A(Be), 2), vt = A(ze);
  vt.value = vt.__value = "small";
  var Ut = v(vt);
  Ut.value = Ut.__value = "normal";
  var It = v(Ut);
  It.value = It.__value = "large", x(ze);
  var zt;
  $i(ze), x(Be);
  var Mt = v(Be, 2), bt = v(A(Mt), 2);
  Ze(bt), x(Mt);
  var pr = v(Mt, 2), an = v(A(pr), 2);
  Ze(an), x(pr), x(zo);
  var Er = v(zo, 2), Fn = v(A(Er), 2), jn = v(A(Fn), 2);
  Ze(jn), x(Fn);
  var Fi = v(Fn, 2), Ro = v(A(Fi), 2);
  Ze(Ro), x(Fi);
  var Cs = v(Fi, 2), Lo = D(Cs);
  x(Er);
  var Fo = v(Er, 2), jo = v(A(Fo), 2), Hn = v(A(jo), 2), Ho = A(Hn);
  Ho.value = Ho.__value = "normal";
  var _t = v(Ho);
  _t.value = _t.__value = "about:blank";
  var yt = v(_t);
  yt.value = yt.__value = "blob", x(Hn);
  var Rr;
  $i(Hn), x(jo), pn(2), x(Fo);
  var $n = v(Fo, 2), Bn = v(A($n), 2), $o = A(Bn);
  gt($o, (F) => l = F, () => l);
  var Wn = v($o, 2);
  gt(Wn, (F) => c = F, () => c);
  var Bo = v(Wn, 2), ku = v(Bo, 2);
  x(Bn);
  var Su = v(Bn, 2), sm = (F) => {
    var Y = s2(), pe = A(Y), ye = D(pe), kt = v(pe, 2), mr = D(kt, !0), cr = v(kt, 2);
    x(Y), U((_r) => {
      Yn(ye, `width:${a(te)}%`), R(mr, _r);
    }, [() => a(d)?.quota ? `${q(a(d).usage)} used of ${q(a(d).quota)}` : "Storage usage is not available."]), M("click", cr, () => {
      ue();
    }), N(F, Y);
  };
  se(Su, (F) => {
    r().storage?.storageEstimate && F(sm);
  });
  var am = v(Su, 2), lm = (F) => {
    var Y = d2();
    et(Y, 21, () => a(le), (pe) => pe.id, (pe, ye) => {
      var kt = f2(), mr = A(kt), cr = A(mr), _r = (qr) => {
        var ln = a2(), Wo = A(ln);
        to(Wo, {
          get app() {
            return a(ye);
          },
          get hummingbird() {
            return r().prefs.hummingbirdIcons;
          }
        }), x(ln), N(qr, ln);
      }, Tr = /* @__PURE__ */ ve(() => Ea(a(ye)));
      se(cr, (qr) => {
        a(Tr) && qr(_r);
      });
      var Kt = v(cr, 2), Ur = A(Kt), Om = D(Ur, !0), Pm = v(Ur, 2), Mm = D(Pm);
      x(Kt), x(mr);
      var Mu = v(mr, 2), Nm = (qr) => {
        var ln = c2();
        et(ln, 20, () => a(ye).permissions, (Wo) => Wo, (Wo, Uo) => {
          var Rs = l2(), Ls = A(Rs);
          Ze(Ls);
          var Dm = v(Ls, 2), Rm = D(Dm, !0);
          x(Rs), U((Lm, Fm, jm) => {
            X(Rs, "title", Lm), Lr(Ls, Fm), R(Rm, jm);
          }, [
            () => dc(Uo)?.description || "",
            () => (a(ye).grantedPermissions || []).includes(Uo),
            () => dc(Uo)?.title || Uo
          ]), M("change", Ls, () => Ee(a(ye), Uo)), N(Wo, Rs);
        }), x(ln), N(qr, ln);
      }, zm = (qr) => {
        var ln = u2();
        N(qr, ln);
      };
      se(Mu, (qr) => {
        a(ye).permissions.length ? qr(Nm) : qr(zm, -1);
      });
      var Nu = v(Mu, 2), zu = A(Nu), Cm = v(zu, 2);
      x(Nu), x(kt), U((qr, ln) => {
        R(Om, a(ye).name), R(Mm, `v${a(ye).version ?? ""} · ${qr ?? ""} · ${ln ?? ""}${a(ye).signed ? " · signed" : ""}`);
      }, [() => fe(a(ye)), () => a(ye).source === "custom" ? "HTML/custom app" : a(ye).packageSize ? q(a(ye).packageSize) : "installed"]), M("click", zu, () => r().openApp(a(ye).id)), M("click", Cm, () => {
        r().uninstallApp(a(ye).id);
      }), N(pe, kt);
    }), x(Y), N(F, Y);
  }, cm = (F) => {
    var Y = h2();
    N(F, Y);
  };
  se(am, (F) => {
    a(le).length ? F(lm) : F(cm, -1);
  }), x($n);
  var ol = v($n, 2), sl = v(A(ol), 2), al = v(A(sl), 2);
  Ze(al), pn(2), x(sl);
  var ll = v(sl, 2), Ds = A(ll), um = D(Ds, !0), fm = v(Ds, 2);
  x(ll);
  var xu = v(ll, 2), dm = (F) => {
    var Y = p2(), pe = D(Y, !0);
    U(() => R(pe, a(g))), N(F, Y);
  };
  se(xu, (F) => {
    a(g) && F(dm);
  });
  var cl = v(xu, 2), Au = A(cl), hm = D(Au), pm = v(Au, 2), mm = D(pm);
  x(cl);
  var vm = v(cl, 2), gm = D(vm);
  x(ol);
  var ul = v(ol, 2), Iu = v(A(ul), 2), fl = A(Iu), wm = v(A(fl)), bm = D(wm, !0);
  x(fl);
  var dl = v(fl, 2), _m = v(A(dl)), ym = D(_m, !0);
  x(dl);
  var hl = v(dl, 2), km = v(A(hl)), Sm = D(km, !0);
  x(hl);
  var pl = v(hl, 2), xm = v(A(pl)), Am = D(xm, !0);
  x(pl);
  var Eu = v(pl, 2), Im = v(A(Eu)), Em = D(Im, !0);
  x(Eu), x(Iu), pn(2), x(ul);
  var Tu = v(ul, 2), Ou = v(A(Tu), 2), Pu = A(Ou), Tm = v(Pu, 2);
  x(Ou), x(Tu), x(lt), gt(lt, (F) => T = F, () => T), x(Le), U((F, Y, pe, ye) => {
    X(ct, "hidden", !a(_)), R(O, r().displayName), R(we, a(Z) ? "Switch account" : "Sign in"), rt.disabled = !a(Z) || a(f), R(wt, a(f) ? "Saving picture…" : a(Z)?.avatar ? "Change picture" : "Choose profile picture"), Lr(mt, r().prefs.lockOnOpen), lr !== (lr = F) && (Xt.value = (Xt.__value = lr) ?? "", li(Xt, lr)), oi(Gt, a(S)), er !== (er = Y) && (Bt.value = (Bt.__value = er) ?? "", li(Bt, er)), Wt !== (Wt = pe) && (nr.value = (nr.__value = Wt) ?? "", li(nr, Wt)), Lr(on, r().prefs.hummingbirdIcons), Lr(zi, r().prefs.monochromeIcons), Lr(yn, r().prefs.monochromeIconTint), oi(Rn, r().prefs.appIconSize), R(He, `${r().prefs.appIconSize ?? ""}px`), oi(ir, r().prefs.appCornerRadius), R(no, `${r().prefs.appCornerRadius ?? ""}px`), oi(Ln, r().prefs.appIconRadius), R(nl, `${r().prefs.appIconRadius ?? ""}%`), Lr(Li, r().prefs.animations), R(il, a(i) === r().prefs.wallpaper ? "Current background" : "Background selected — not applied yet"), Ns.disabled = a(i) === r().prefs.wallpaper, Ge(Do, 1, Sr(r().prefs.taskbarMode === "docked" ? "selected" : "")), Ge(zs, 1, Sr(r().prefs.taskbarMode === "floating" ? "selected" : "")), Lr(L, r().prefs.taskbarLiquidGlass), Lr(ne, r().prefs.taskbarAutoHide), oi(_e, r().prefs.taskbarTransparency), R(ot, `${r().prefs.taskbarTransparency ?? ""}%`), zt !== (zt = r().prefs.taskbarIconSize) && (ze.value = (ze.__value = zt) ?? "", li(ze, zt)), Lr(bt, r().prefs.taskbarShowSeconds), Lr(an, r().prefs.clock24Hour), Lr(jn, r().prefs.showDesktopIcons), Lr(Ro, r().prefs.reduceMotion), Rr !== (Rr = r().prefs.browserOpenMode) && (Hn.value = (Hn.__value = Rr) ?? "", li(Hn, Rr)), Bo.disabled = a(m), ku.disabled = a(m), oi(al, a(p)), Ds.disabled = a(w), R(um, a(w) ? "Applying…" : "Set disk size"), Yn(hm, `width:${a(te)}%`), R(mm, `${ye ?? ""} · ${r().storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"}${a(h) === null ? "" : a(h) ? " · persistent" : " · best effort"}`), R(bm, r().networkInfo.protocol), R(ym, r().networkInfo.host || "Local file"), R(Sm, r().networkInfo.origin), R(Am, r().networkInfo.proxy), R(Em, r().networkInfo.webSocket);
  }, [
    () => String(r().prefs.autoLockMinutes),
    () => String(r().prefs.fontScale),
    () => String(r().prefs.zoomLevel),
    () => a(d)?.quota ? `${q(a(d).usage)} used of ${q(a(d).quota)} available (${a(te)}%)` : "Storage usage is not available in this browser."
  ]), gr(We, () => a(y), (F) => b(y, F)), sr("scroll", lt, B), M("click", J, () => r().openSignInPrompt()), M("change", De, $), M("click", rt, () => s?.click()), M("change", mt, (F) => r().setLockOnOpen(F.currentTarget.checked)), M("change", Xt, (F) => r().setAutoLockMinutes(Number(F.currentTarget.value))), M("input", Gt, (F) => {
    b(S, F.currentTarget.value, !0), r().setPref("accentColor", a(S));
  }), M("change", Bt, (F) => r().setPref("fontScale", Number(F.currentTarget.value))), M("change", nr, (F) => r().setZoomLevel(Number(F.currentTarget.value))), M("change", on, (F) => r().setPref("hummingbirdIcons", F.currentTarget.checked)), M("change", zi, (F) => r().setPref("monochromeIcons", F.currentTarget.checked)), M("change", yn, (F) => r().setPref("monochromeIconTint", F.currentTarget.checked)), M("input", Rn, (F) => Ue(Number(F.currentTarget.value))), M("change", Rn, () => r().savePrefs()), M("input", ir, (F) => Pe(Number(F.currentTarget.value))), M("change", ir, () => r().savePrefs()), M("input", Ln, (F) => Re(Number(F.currentTarget.value))), M("change", Ln, () => r().savePrefs()), M("change", Li, (F) => r().setPref("animations", F.currentTarget.checked)), M("click", Ns, Ne), M("click", Do, () => r().setPref("taskbarMode", "docked")), M("click", zs, () => r().setPref("taskbarMode", "floating")), M("change", L, (F) => r().setPref("taskbarLiquidGlass", F.currentTarget.checked)), M("change", ne, (F) => r().setPref("taskbarAutoHide", F.currentTarget.checked)), M("input", _e, (F) => Se(Number(F.currentTarget.value))), M("change", _e, () => r().savePrefs()), M("change", ze, (F) => r().setPref("taskbarIconSize", F.currentTarget.value)), M("change", bt, (F) => r().setPref("taskbarShowSeconds", F.currentTarget.checked)), M("change", an, (F) => r().setPref("clock24Hour", F.currentTarget.checked)), M("change", jn, (F) => r().setPref("showDesktopIcons", F.currentTarget.checked)), M("change", Ro, (F) => r().setReduceMotion(F.currentTarget.checked)), M("click", Lo, () => {
    r().resetPrefs(), b(S, r().prefs.accentColor, !0), r().showToast("Desktop settings reset");
  }), M("change", Hn, (F) => {
    r().prefs.browserOpenMode = F.currentTarget.value, r().savePrefs();
  }), M("change", $o, ee), M("change", Wn, ie), M("click", Bo, () => l?.click()), M("click", ku, () => c?.click()), M("input", al, (F) => {
    b(p, Number(F.currentTarget.value) || 10, !0);
  }), M("click", Ds, xe), M("click", fm, () => {
    ue();
  }), M("click", gm, () => {
    Oe();
  }), M("click", Pu, () => r().logout()), M("click", Tm, () => r().returnToStartup()), N(e, Le), Pt();
}
rr([
  "click",
  "change",
  "input"
]);
var g2 = "https://cdn.humming6ird-9.workers.dev/.cdn/catalog.json", Lp = "https://cdn.humming6ird-9.workers.dev/", bu = Array.from({ length: 12 }, (e, t) => `https://cdn-pt${t + 1}.humming6ird-9.workers.dev/`), rd = { krillion: "https://proxy-games.humming6ird-9.workers.dev/" };
var Fp = "hummingos.games.catalog.v1", w2 = /* @__PURE__ */ new Set(["cloudflare", "PolyTrack  0.6.3 Ranked"]);
function yo(e) {
  return String(e || "").split("/").map((t) => encodeURIComponent(t)).join("/");
}
function jp(e) {
  const t = Number(String(e ?? "").replace(/^pt/i, ""));
  return Number.isInteger(t) && t >= 1 && t <= bu.length ? t : null;
}
function Hp(e) {
  const t = e.cdnPart, r = jp(t);
  return (e.cdnPartReady === !0 || e.cdnPartReady == null && t != null) && r ? bu[r - 1] : Lp;
}
function $p(e) {
  return e.proxyWorker && rd[e.proxyWorker] ? rd[e.proxyWorker] : "";
}
function Bp(e, t) {
  const r = String(t || "").split("/").filter(Boolean).join("/"), n = $p(e);
  return n ? n + yo(r) : Hp(e) + yo(e.folder + "/" + r);
}
function Ma(e) {
  const t = Array.isArray(e.htmlFiles) ? e.htmlFiles : [];
  return t.includes("index.html") ? "index.html" : t[0] || "index.html";
}
function b2(e, t) {
  const r = t || Ma(e), n = $p(e);
  return n ? n + (r === "index.html" ? "" : yo(r)) : Bp(e, r);
}
function Wp(e) {
  if (e.coverManifestKnown && !e.coverPath) return "";
  const t = e.coverPath || "cover.png", r = jp(e.coverPart);
  return (e.coverPartReady === !0 && r ? bu[r - 1] : Lp) + yo(e.folder + "/" + t);
}
function Up(e) {
  if (!Array.isArray(e)) return [];
  const t = [], r = /* @__PURE__ */ new Set();
  for (const n of e) {
    if (!n || typeof n != "object") continue;
    const i = n, o = typeof i.folder == "string" ? i.folder : "";
    if (!o || w2.has(o) || r.has(o)) continue;
    const s = Array.isArray(i.htmlFiles) ? i.htmlFiles.filter((l) => typeof l == "string" && !!l.trim()).map((l) => l.trim()) : [];
    r.add(o), t.push({
      folder: o,
      title: typeof i.title == "string" && i.title.trim() ? i.title.trim() : o.replace(/[-_]+/g, " ").trim(),
      htmlFiles: s.length ? s : ["index.html"],
      cdnPart: typeof i.cdnPart == "number" ? i.cdnPart : void 0,
      cdnPartReady: typeof i.cdnPartReady == "boolean" ? i.cdnPartReady : void 0,
      coverPath: typeof i.coverPath == "string" ? i.coverPath : void 0,
      coverPart: typeof i.coverPart == "number" ? i.coverPart : void 0,
      coverPartReady: typeof i.coverPartReady == "boolean" ? i.coverPartReady : void 0,
      coverManifestKnown: i.coverManifestKnown === !0,
      proxyWorker: typeof i.proxyWorker == "string" ? i.proxyWorker : void 0,
      searchText: typeof i.searchText == "string" ? i.searchText : `${o} ${i.title || ""}`.toLowerCase()
    });
  }
  return t.sort((n, i) => n.title.localeCompare(i.title, void 0, {
    sensitivity: "base",
    numeric: !0
  }));
}
function _2() {
  try {
    const e = localStorage.getItem(Fp);
    if (!e) return [];
    const t = JSON.parse(e);
    return Up(Array.isArray(t) ? t : t?.games);
  } catch {
    return [];
  }
}
function y2(e) {
  try {
    localStorage.setItem(Fp, JSON.stringify({
      savedAt: Date.now(),
      games: e
    }));
  } catch {
  }
}
async function k2() {
  const e = _2();
  try {
    const t = await fetch(g2, {
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
    if (!t.ok) throw new Error("HTTP " + t.status);
    const r = await t.json(), n = Up(Array.isArray(r) ? r : r?.games);
    if (!n.length) throw new Error("The game catalog is empty.");
    return y2(n), {
      games: n,
      fromCache: !1
    };
  } catch (t) {
    if (e.length) return {
      games: e,
      fromCache: !0
    };
    throw t;
  }
}
async function S2(e) {
  const t = [], r = async (n) => {
    const i = yo(n ? e + "/" + n : e), o = await fetch(`https://api.github.com/repos/hummingbird-9/games/contents/${i}?ref=main`, { headers: { Accept: "application/vnd.github+json" } });
    if (!o.ok) throw new Error("GitHub returned HTTP " + o.status);
    const s = await o.json();
    if (!Array.isArray(s)) throw new Error("Unexpected GitHub folder response.");
    for (const l of s)
      if (!(!l || typeof l.path != "string")) {
        if (l.type === "dir") await r(n ? n + "/" + l.name : l.name);
        else if (l.type === "file") {
          const c = n ? n + "/" + l.name : l.name;
          t.push({
            path: c,
            size: typeof l.size == "number" ? l.size : void 0
          });
        }
      }
  };
  return await r(""), t.filter((n) => n.path && !n.path.startsWith(".git/"));
}
async function x2(e) {
  const t = Hp(e) + ".cdn/file-list/" + encodeURIComponent(e.folder);
  let r = null;
  for (let n = 0; n < 3; n++) try {
    const i = n === 0 ? t : t + "?retry=" + Date.now() + "-" + n, o = await fetch(i, {
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
    if (!o.ok) throw new Error("HTTP " + o.status);
    const s = await o.json();
    if (!s || !Array.isArray(s.files)) throw new Error("Unexpected game file list.");
    const l = s.files.filter((c) => c && typeof c.path == "string" && c.path.trim()).map((c) => ({
      path: c.path.trim(),
      size: typeof c.size == "number" ? c.size : void 0
    }));
    if (!l.length) throw new Error("No files were found in this game folder.");
    return l;
  } catch (i) {
    r = i, await new Promise((o) => setTimeout(o, 250 * (n + 1)));
  }
  try {
    const n = await S2(e.folder);
    if (n.length) return n;
  } catch {
  }
  throw new Error(r instanceof Error ? r.message : "Could not load the game file list.");
}
var qp = "hummingos-games-v1", Zp = "hummingos.games.downloads.v1", A2 = "__hummingos_games__";
function Gp() {
  return new URL(`./${A2}/`, document.baseURI || window.location.href).href;
}
function Na(e, t) {
  return Gp() + encodeURIComponent(e) + "/" + yo(t);
}
function Vp(e) {
  return e.coverManifestKnown && !e.coverPath ? "" : Na(e.folder, e.coverPath || "cover.png");
}
function _u() {
  try {
    const e = localStorage.getItem(Zp), t = e ? JSON.parse(e) : {};
    if (!t || typeof t != "object") return {};
    const r = {};
    for (const [n, i] of Object.entries(t))
      !i || typeof i != "object" || (r[n] = {
        folder: n,
        title: typeof i.title == "string" ? i.title : n,
        downloadedAt: Number(i.downloadedAt) || 0,
        fileCount: Number(i.fileCount) || 0,
        bytes: Number(i.bytes) || 0,
        htmlFiles: Array.isArray(i.htmlFiles) ? i.htmlFiles.filter((o) => typeof o == "string") : []
      });
    return r;
  } catch {
    return {};
  }
}
function Kp(e) {
  try {
    localStorage.setItem(Zp, JSON.stringify(e));
  } catch {
  }
}
function Jp() {
  return typeof caches < "u" && typeof window < "u";
}
async function Yp() {
  if (!("serviceWorker" in navigator)) return !1;
  try {
    return await navigator.serviceWorker.getRegistration("./") || await navigator.serviceWorker.register(new URL("./sw.js", window.location.href).href, { scope: "./" }), await navigator.serviceWorker.ready, !0;
  } catch {
    return !1;
  }
}
function I2(e) {
  return Gp() + encodeURIComponent(e) + "/";
}
async function E2(e) {
  const t = _u();
  if (Jp()) try {
    const r = await caches.open(qp), n = I2(e), i = await r.keys();
    await Promise.all(i.filter((o) => o.url.startsWith(n)).map((o) => r.delete(o)));
  } catch {
  }
  return delete t[e], Kp(t), t;
}
async function T2(e, t) {
  if (!Jp()) throw new Error("Offline storage is not available in this browser.");
  const r = await x2(e);
  if (!r.length) throw new Error("No files were found in this game folder.");
  if (!await Yp()) throw new Error("Offline service worker could not start.");
  const n = await caches.open(qp), i = [];
  let o = 0, s = 0, l = 0, c = null;
  const u = async () => {
    for (; !c; ) {
      const m = l++;
      if (m >= r.length) return;
      const h = r[m], p = Na(e.folder, h.path);
      try {
        const w = await fetch(Bp(e, h.path), { cache: "no-store" });
        if (!w.ok) throw new Error("HTTP " + w.status);
        const g = w.clone();
        await n.put(p, g), i.push(p), s += Number(h.size) || Number(w.headers.get("content-length")) || 0;
      } catch (w) {
        c = c || `${h.path}: ${w instanceof Error ? w.message : String(w)}`;
        return;
      }
      o += 1, t?.({
        folder: e.folder,
        completed: o,
        total: r.length,
        current: h.path,
        bytes: s
      });
    }
  };
  try {
    if (await Promise.all(Array.from({ length: Math.min(4, r.length) }, () => u())), c) throw new Error(c);
    const m = Wp(e);
    if (m && !r.some((h) => h.path === (e.coverPath || "cover.png"))) try {
      const h = await fetch(m, { cache: "no-store" });
      h.ok && await n.put(Vp(e), h.clone());
    } catch {
    }
  } catch (m) {
    throw await Promise.all(i.map((h) => n.delete(h).catch(() => !1))), m;
  }
  t?.({
    folder: e.folder,
    completed: r.length,
    total: r.length,
    current: "",
    bytes: s
  });
  const f = {
    folder: e.folder,
    title: e.title,
    downloadedAt: Date.now(),
    fileCount: r.length,
    bytes: s,
    htmlFiles: e.htmlFiles.length ? e.htmlFiles : [Ma(e)]
  }, d = _u();
  return d[e.folder] = f, Kp(d), f;
}
function O2(e) {
  const t = Number(e) || 0;
  return t < 1024 ? t + " B" : t < 1048576 ? (t / 1024).toFixed(1) + " KB" : t < 1073741824 ? (t / 1048576).toFixed(1) + " MB" : (t / 1073741824).toFixed(2) + " GB";
}
var P2 = /* @__PURE__ */ j(`<style>.games-app{display:flex;flex-direction:column;height:100%;min-height:0;background:var(--desk-panel, #f6f8fa);color:var(--desk-text, #1d2731);font:12px/1.4 system-ui, -apple-system, "Segoe UI", Arial, sans-serif}
    .games-app *{box-sizing:border-box}
    .games-app button,.games-app input,.games-app select{font:inherit}
    .games-header{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:12px 14px;border-bottom:1px solid color-mix(in srgb, currentColor 16%, transparent);flex:0 0 auto}
    .games-title{display:flex;flex-direction:column;gap:1px;margin-right:auto;min-width:120px}
    .games-title b{font-size:15px;font-weight:700}
    .games-title small{font-size:10px;opacity:.7}
    .games-controls{display:flex;align-items:center;gap:6px;flex-wrap:wrap;flex:1 1 100%}
    .games-search{flex:1 1 160px;display:flex;align-items:center;gap:6px;min-width:130px;height:30px;padding:0 9px;border:1px solid color-mix(in srgb, currentColor 18%, transparent);border-radius:8px;background:color-mix(in srgb, currentColor 5%, transparent)}
    .games-search input{flex:1;min-width:0;border:0;outline:0;background:transparent;color:inherit;font-size:11px}
    .games-controls select,.games-btn{height:30px;border:1px solid color-mix(in srgb, currentColor 18%, transparent);border-radius:8px;background:color-mix(in srgb, currentColor 6%, transparent);color:inherit;padding:0 9px;font-size:11px;cursor:pointer}
    .games-btn:hover:not(:disabled){background:color-mix(in srgb, #2e9e5b 16%, transparent);border-color:color-mix(in srgb, #2e9e5b 45%, transparent)}
    .games-btn:disabled{opacity:.55;cursor:default}
    .games-btn.primary{background:#2e9e5b;border-color:#2e9e5b;color:#fff}
    .games-btn.primary:hover{background:#278750}
    .games-btn.danger{color:#b3261e;border-color:color-mix(in srgb, #b3261e 35%, transparent)}
    .games-filter{display:flex;gap:4px}
    .games-filter button{height:30px;padding:0 10px;border:1px solid color-mix(in srgb, currentColor 16%, transparent);border-radius:8px;background:transparent;color:inherit;font-size:11px;cursor:pointer}
    .games-filter button.active{background:#2e9e5b;border-color:#2e9e5b;color:#fff}
    .games-banner{display:flex;align-items:center;gap:8px;padding:7px 14px;font-size:10px;border-bottom:1px solid color-mix(in srgb, currentColor 10%, transparent);background:color-mix(in srgb, #2e9e5b 9%, transparent);flex:0 0 auto}
    .games-banner.offline{background:color-mix(in srgb, #d98b00 16%, transparent)}
    .games-banner button{margin-left:auto}
    .games-body{flex:1 1 auto;min-height:0;overflow:auto;padding:12px 14px 18px}
    .games-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:10px}
    .games-card{position:relative;display:flex;flex-direction:column;min-width:0;border:1px solid color-mix(in srgb, currentColor 13%, transparent);border-radius:10px;background:color-mix(in srgb, currentColor 4%, transparent);overflow:hidden;transition:transform .16s ease,border-color .16s ease,box-shadow .16s ease}
    .games-card:hover{transform:translateY(-2px);border-color:color-mix(in srgb, #2e9e5b 50%, transparent);box-shadow:0 6px 18px color-mix(in srgb, currentColor 14%, transparent)}
    .games-cover{position:relative;display:flex;align-items:center;justify-content:center;aspect-ratio:16/10;background:color-mix(in srgb, currentColor 9%, transparent);cursor:pointer;overflow:hidden}
    .games-cover img{width:100%;height:100%;object-fit:cover;display:block}
    .games-cover-fallback{display:flex;align-items:center;justify-content:center;width:100%;height:100%;font-size:26px;font-weight:800;color:color-mix(in srgb, currentColor 50%, transparent);background:linear-gradient(135deg,color-mix(in srgb, #2e9e5b 20%, transparent),color-mix(in srgb, #2e6b9e 18%, transparent))}
    .games-offline-badge{position:absolute;top:6px;right:6px;padding:2px 6px;border-radius:999px;background:#2e9e5b;color:#fff;font-size:9px;font-weight:700;letter-spacing:.02em}
    .games-card-info{display:flex;flex-direction:column;gap:6px;padding:8px}
    .games-card-title{font-size:11px;font-weight:650;line-height:1.25;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;min-height:28px;cursor:pointer}
    .games-card-actions{display:flex;gap:5px}
    .games-card-actions button{flex:1;height:26px;padding:0 6px;border:1px solid color-mix(in srgb, currentColor 16%, transparent);border-radius:6px;background:color-mix(in srgb, currentColor 6%, transparent);color:inherit;font-size:10px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .games-card-actions button:hover:not(:disabled){background:color-mix(in srgb, #2e9e5b 16%, transparent)}
    .games-card-actions button:disabled{opacity:.6;cursor:default}
    .games-card-actions .play{background:#2e9e5b;border-color:#2e9e5b;color:#fff;font-weight:600}
    .games-card-actions .play:hover{background:#278750}
    .games-progress{height:3px;background:color-mix(in srgb, currentColor 12%, transparent);overflow:hidden}
    .games-progress i{display:block;height:100%;background:#2e9e5b;transition:width .2s ease}
    .games-error{color:#b3261e;font-size:9px;line-height:1.25;word-break:break-word}
    .games-empty,.games-loading{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:180px;padding:20px;text-align:center;opacity:.8;font-size:12px}
    .games-more{display:flex;justify-content:center;padding:16px 0 2px}
    .games-viewer{display:flex;flex-direction:column;flex:1 1 auto;min-height:0}
    .games-viewer-bar{display:flex;align-items:center;gap:7px;padding:8px 12px;border-bottom:1px solid color-mix(in srgb, currentColor 15%, transparent);flex:0 0 auto;flex-wrap:wrap}
    .games-viewer-bar b{font-size:12px;font-weight:650;margin-right:auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:46%}
    .games-viewer-frame{flex:1 1 auto;min-height:0;background:#000;position:relative}
    .games-viewer-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;background:#000}
    .games-offline-note{display:flex;align-items:center;gap:7px;padding:10px 12px;border:1px dashed color-mix(in srgb, currentColor 20%, transparent);border-radius:8px;margin-bottom:10px;font-size:10px;opacity:.85}
    .games-offline-note b{font-weight:650}
    @media (prefers-reduced-motion: reduce){.games-card{transition:none}.games-card:hover{transform:none}}</style>`), M2 = /* @__PURE__ */ j("<span>· saved list</span>"), N2 = /* @__PURE__ */ j("<span> </span>"), z2 = /* @__PURE__ */ j("<span>· offline player starting…</span>"), C2 = /* @__PURE__ */ j("<option> </option>"), D2 = /* @__PURE__ */ j('<select aria-label="Game HTML file"></select>'), R2 = /* @__PURE__ */ j('<button type="button" class="games-btn" disabled=""> </button>'), L2 = /* @__PURE__ */ j('<button type="button" class="games-btn danger">Remove download</button>'), F2 = /* @__PURE__ */ j('<button type="button" class="games-btn primary">Download offline</button>'), j2 = /* @__PURE__ */ j('<div class="games-error" style="padding:6px 12px"> </div>'), H2 = /* @__PURE__ */ j('<iframe allow="fullscreen; autoplay; gamepad; clipboard-read; clipboard-write; pointer-lock" allowfullscreen=""></iframe>'), $2 = /* @__PURE__ */ j('<div class="games-empty"><b> </b> <span>Turn on internet and download this game to play it offline.</span> <button type="button" class="games-btn">Back to games</button></div>'), B2 = /* @__PURE__ */ j('<div class="games-header"><button type="button" class="games-btn">← Back</button> <div class="games-title" style="min-width:0;margin-right:auto"><b> </b> <small> </small></div></div> <div class="games-viewer" style="flex:1 1 auto;min-height:0;display:flex;flex-direction:column"><div class="games-viewer-bar"><!> <button type="button" class="games-btn">Reload</button> <!></div> <!> <div class="games-viewer-frame"><!></div></div>', 1), W2 = /* @__PURE__ */ j('<div class="games-offline-note"><b>Offline play:</b> <span>Press Download on any game. It stays in this browser and works without internet.</span></div>'), U2 = /* @__PURE__ */ j('<div class="games-loading">Loading games…</div>'), q2 = /* @__PURE__ */ j('<div class="games-empty"><b>Could not load games</b> <span> </span> <button type="button" class="games-btn">Try again</button></div>'), Z2 = /* @__PURE__ */ j('<div class="games-empty"><b> </b> <span> </span></div>'), G2 = /* @__PURE__ */ j('<img alt="" loading="lazy" decoding="async"/>'), V2 = /* @__PURE__ */ j('<span class="games-cover-fallback" aria-hidden="true"> </span>'), K2 = /* @__PURE__ */ j('<span class="games-offline-badge">Offline</span>'), J2 = /* @__PURE__ */ j('<div class="games-progress" aria-label="Download progress"><i></i></div> <small> </small>', 1), Y2 = /* @__PURE__ */ j('<div class="games-error"> </div>'), X2 = /* @__PURE__ */ j("<small> </small>"), Q2 = /* @__PURE__ */ j('<button type="button" disabled=""> </button>'), eA = /* @__PURE__ */ j('<button type="button" title="Remove offline download">Remove</button>'), tA = /* @__PURE__ */ j('<button type="button">Download</button>'), rA = /* @__PURE__ */ j('<article class="games-card"><div class="games-cover" role="button" tabindex="0"><!> <!></div> <div class="games-card-info"><div class="games-card-title" role="button" tabindex="0"> </div> <!> <div class="games-card-actions"><button type="button" class="play">Play</button> <!></div></div></article>'), nA = /* @__PURE__ */ j('<div class="games-more"><button type="button" class="games-btn"> </button></div>'), iA = /* @__PURE__ */ j('<div class="games-more"><small> </small></div>'), oA = /* @__PURE__ */ j('<div class="games-grid"></div> <!>', 1), sA = /* @__PURE__ */ j('<div class="games-body"><!> <!></div>'), aA = /* @__PURE__ */ j('<div class="games-app" role="application" aria-label="Games"><div class="games-header"><div class="games-title"><b>Games</b> <small> </small></div> <button type="button" class="games-btn">Open website</button> <div class="games-controls"><label class="games-search"><span aria-hidden="true">⌕</span> <input type="search" placeholder="Search games" aria-label="Search games" autocomplete="off" spellcheck="false"/></label> <select aria-label="Sort games"><option>A to Z</option><option>Z to A</option></select> <div class="games-filter" role="group" aria-label="Filter games"><button type="button">All</button> <button type="button"> </button></div> <button type="button" class="games-btn" title="Refresh game list">Refresh</button></div></div> <div><span> </span> <!> <!> <!></div> <!></div>');
function lA(e, t) {
  Ot(t, !0);
  let r = /* @__PURE__ */ W(je([])), n = /* @__PURE__ */ W(!0), i = /* @__PURE__ */ W(""), o = /* @__PURE__ */ W(!1), s = /* @__PURE__ */ W(""), l = /* @__PURE__ */ W("az"), c = /* @__PURE__ */ W("all"), u = /* @__PURE__ */ W(60), f = /* @__PURE__ */ W(je(typeof navigator > "u" ? !0 : navigator.onLine)), d = /* @__PURE__ */ W(je({})), m = /* @__PURE__ */ W(je({})), h = /* @__PURE__ */ W(je({})), p = /* @__PURE__ */ W(!1), w = /* @__PURE__ */ W(""), g = /* @__PURE__ */ W("index.html"), S = /* @__PURE__ */ W(0), T = /* @__PURE__ */ W(je({})), k = /* @__PURE__ */ W("grid");
  const y = /* @__PURE__ */ ve(() => a(r).find((V) => V.folder === a(w)) || null), _ = /* @__PURE__ */ ve(() => a(w) ? a(d)[a(w)] : void 0), E = /* @__PURE__ */ ve(() => Object.keys(a(d)).length), I = /* @__PURE__ */ ve(() => {
    const V = a(s).trim().toLowerCase(), he = a(r).filter((Te) => a(c) === "offline" && !a(d)[Te.folder] ? !1 : V ? `${Te.title} ${Te.folder} ${Te.searchText || ""}`.toLowerCase().includes(V) : !0);
    return a(l) === "az" ? he : [...he].sort((Te, nt) => nt.title.localeCompare(Te.title, void 0, {
      sensitivity: "base",
      numeric: !0
    }));
  }), C = /* @__PURE__ */ ve(() => a(I).slice(0, a(u)));
  function z(V, he = "info") {
    t.controller.showToast(V, he);
  }
  async function B(V = !1) {
    b(n, !0), b(i, "");
    try {
      const he = await k2();
      b(r, he.games, !0), b(o, he.fromCache, !0), b(u, 60), V && z(he.fromCache ? "Loaded the saved game list" : `Loaded ${he.games.length} games`);
    } catch (he) {
      b(i, he instanceof Error ? he.message : String(he), !0), V && z("Could not refresh games: " + a(i), "error");
    } finally {
      b(n, !1);
    }
  }
  function Z(V, he) {
    b(w, V.folder, !0);
    const Te = he || Ma(V);
    b(g, V.htmlFiles.includes(Te) ? Te : Ma(V), !0), b(k, "viewer"), b(S, a(S) + 1);
  }
  function le() {
    b(k, "grid"), b(w, "");
  }
  function te(V, he) {
    return a(d)[V.folder] && a(p) || a(d)[V.folder] && !a(f) ? Na(V.folder, he) : a(f) ? b2(V, he) : "";
  }
  const q = /* @__PURE__ */ ve(() => a(y) ? te(a(y), a(g)) : "");
  async function ge(V) {
    if (!a(m)[V.folder]) {
      b(h, {
        ...a(h),
        [V.folder]: ""
      }, !0), b(m, {
        ...a(m),
        [V.folder]: {
          folder: V.folder,
          completed: 0,
          total: 0,
          current: "",
          bytes: 0
        }
      }, !0);
      try {
        const he = await T2(V, (Te) => {
          b(m, {
            ...a(m),
            [V.folder]: Te
          }, !0);
        });
        b(d, {
          ...a(d),
          [V.folder]: he
        }, !0), z(`${V.title} is ready offline (${he.fileCount} files)`);
      } catch (he) {
        const Te = he instanceof Error ? he.message : String(he);
        b(h, {
          ...a(h),
          [V.folder]: Te
        }, !0), z(`Could not download ${V.title}: ${Te}`, "error");
      } finally {
        const he = { ...a(m) };
        delete he[V.folder], b(m, he, !0);
      }
    }
  }
  async function ue(V) {
    a(m)[V.folder] || (b(d, await E2(V.folder), !0), z(`${V.title} removed from offline games`));
  }
  function xe(V) {
    return a(d)[V.folder] && a(p) ? Vp(V) : Wp(V);
  }
  function Oe() {
    window.open("https://hummingbird-9.github.io/games.html", "_blank", "noopener") || z("The browser blocked the new tab.", "error");
  }
  let Ne = () => {
    b(f, !0);
  }, $ = () => {
    b(f, !1);
  };
  Ar(() => {
    b(d, _u(), !0), window.addEventListener("online", Ne), window.addEventListener("offline", $), B(), Yp().then((V) => {
      b(p, V, !0), V && b(S, a(S) + 1);
    });
  }), Oi(() => {
    window.removeEventListener("online", Ne), window.removeEventListener("offline", $);
  });
  var me = aA();
  fh("l21uzv", (V) => {
    var he = P2();
    N(V, he);
  });
  var ee = A(me), ie = A(ee), Ee = v(A(ie), 2), fe = D(Ee, !0);
  x(ie);
  var Se = v(ie, 2), Pe = v(Se, 2), Re = A(Pe), Ue = v(A(Re), 2);
  Ze(Ue), x(Re);
  var Le = v(Re, 2), at = A(Le);
  at.value = at.__value = "az";
  var Fe = v(at);
  Fe.value = Fe.__value = "za", x(Le), $i(Le);
  var We = v(Le, 2), pt = A(We);
  let lt;
  var ct = v(pt, 2);
  let ce;
  var ke = D(ct);
  x(We);
  var Me = v(We, 2);
  x(Pe), x(ee);
  var Dt = v(ee, 2);
  let xt;
  var ut = A(Dt), H = D(ut, !0), re = v(ut, 2), O = (V) => {
    var he = M2();
    N(V, he);
  };
  se(re, (V) => {
    a(o) && V(O);
  });
  var J = v(re, 2), we = (V) => {
    var he = N2(), Te = D(he);
    U(() => R(Te, `· ${a(E) ?? ""} offline`)), N(V, he);
  };
  se(J, (V) => {
    a(E) && V(we);
  });
  var oe = v(J, 2), De = (V) => {
    var he = z2();
    N(V, he);
  };
  se(oe, (V) => {
    !a(p) && a(E) && V(De);
  }), x(Dt);
  var rt = v(Dt, 2), wt = (V) => {
    var he = B2(), Te = Tt(he), nt = A(Te), mt = v(nt, 2), wr = A(mt), Xt = D(wr, !0), lr = v(wr, 2), Zt = D(lr, !0);
    x(mt), x(Te);
    var Ke = v(Te, 2), ft = A(Ke), Gt = A(ft), hr = (it) => {
      var qe = D2();
      et(qe, 20, () => a(y).htmlFiles, (Vt) => Vt, (Vt, Wt) => {
        var Cr = C2(), on = D(Cr, !0), sn = {};
        U(() => {
          R(on, Wt), sn !== (sn = Wt) && (Cr.value = (Cr.__value = sn) ?? "");
        }), N(Vt, Cr);
      }), x(qe);
      var Rt;
      $i(qe), U(() => {
        Rt !== (Rt = a(g)) && (qe.value = (qe.__value = Rt) ?? "", li(qe, Rt));
      }), M("change", qe, (Vt) => {
        b(g, Vt.currentTarget.value, !0), b(S, a(S) + 1);
      }), N(it, qe);
    };
    se(Gt, (it) => {
      a(y).htmlFiles.length > 1 && it(hr);
    });
    var Bt = v(Gt, 2), zr = v(Bt, 2), Qt = (it) => {
      var qe = R2(), Rt = D(qe, !0);
      U((Vt) => R(Rt, Vt), [() => a(m)[a(y).folder].total ? Math.round(a(m)[a(y).folder].completed / a(m)[a(y).folder].total * 100) + "%" : "Starting…"]), N(it, qe);
    }, tt = (it) => {
      var qe = L2();
      M("click", qe, () => {
        ue(a(y));
      }), N(it, qe);
    }, At = (it) => {
      var qe = F2();
      U((Rt) => qe.disabled = Rt, [() => !a(f) || !!a(h)[a(y).folder]]), M("click", qe, () => {
        ge(a(y));
      }), N(it, qe);
    };
    se(zr, (it) => {
      a(m)[a(y).folder] ? it(Qt) : a(_) ? it(tt, 1) : it(At, -1);
    }), x(ft);
    var er = v(ft, 2), Wr = (it) => {
      var qe = j2(), Rt = D(qe, !0);
      U(() => R(Rt, a(h)[a(y).folder])), N(it, qe);
    };
    se(er, (it) => {
      a(h)[a(y).folder] && it(Wr);
    });
    var nr = v(er, 2), br = A(nr), Ir = (it) => {
      var qe = Xr(), Rt = Tt(qe);
      ch(Rt, () => `${a(y).folder}:${a(g)}:${a(_)?.downloadedAt || 0}:${a(S)}`, (Vt) => {
        var Wt = H2();
        U(() => {
          X(Wt, "title", a(y).title), X(Wt, "src", a(q));
        }), N(Vt, Wt);
      }), N(it, qe);
    }, _n = (it) => {
      var qe = $2(), Rt = A(qe), Vt = D(Rt), Wt = v(Rt, 4);
      x(qe), U(() => R(Vt, `${a(y).title ?? ""} is not downloaded.`)), M("click", Wt, le), N(it, qe);
    };
    se(br, (it) => {
      a(q) ? it(Ir) : it(_n, -1);
    }), x(nr), x(Ke), U(() => {
      R(Xt, a(y).title), R(Zt, a(_) ? "Playing downloaded copy" : a(f) ? "Playing from the game CDN" : "Not downloaded");
    }), M("click", nt, le), M("click", Bt, () => {
      b(S, a(S) + 1);
    }), N(V, he);
  }, Q = (V) => {
    var he = sA(), Te = A(he), nt = (Ke) => {
      var ft = W2();
      N(Ke, ft);
    };
    se(Te, (Ke) => {
      a(E) === 0 && a(f) && Ke(nt);
    });
    var mt = v(Te, 2), wr = (Ke) => {
      var ft = U2();
      N(Ke, ft);
    }, Xt = (Ke) => {
      var ft = q2(), Gt = v(A(ft), 2), hr = D(Gt, !0), Bt = v(Gt, 2);
      x(ft), U(() => R(hr, a(i))), M("click", Bt, () => {
        B(!0);
      }), N(Ke, ft);
    }, lr = (Ke) => {
      var ft = Z2(), Gt = A(ft), hr = D(Gt, !0), Bt = v(Gt, 2), zr = D(Bt, !0);
      x(ft), U(() => {
        R(hr, a(c) === "offline" ? "No offline games yet" : "No games match your search"), R(zr, a(c) === "offline" ? "Download a game while online so it appears here." : "Try another name.");
      }), N(Ke, ft);
    }, Zt = (Ke) => {
      var ft = oA(), Gt = Tt(ft);
      et(Gt, 21, () => a(C), (Qt) => Qt.folder, (Qt, tt) => {
        const At = /* @__PURE__ */ ve(() => a(m)[a(tt).folder]), er = /* @__PURE__ */ ve(() => a(d)[a(tt).folder]), Wr = /* @__PURE__ */ ve(() => xe(a(tt)));
        var nr = rA(), br = A(nr), Ir = A(br), _n = (He) => {
          var Je = G2();
          U(() => X(Je, "src", a(Wr))), sr("error", Je, () => {
            b(T, {
              ...a(T),
              [a(tt).folder]: !0
            }, !0);
          }), co(Je), N(He, Je);
        }, it = (He) => {
          var Je = V2(), ir = D(Je, !0);
          U((Dr) => R(ir, Dr), [() => a(tt).title.slice(0, 1).toUpperCase()]), N(He, Je);
        };
        se(Ir, (He) => {
          a(Wr) && !a(T)[a(tt).folder] ? He(_n) : He(it, -1);
        });
        var qe = v(Ir, 2), Rt = (He) => {
          var Je = K2();
          N(He, Je);
        };
        se(qe, (He) => {
          a(er) && He(Rt);
        }), x(br);
        var Vt = v(br, 2), Wt = A(Vt), Cr = D(Wt, !0), on = v(Wt, 2), sn = (He) => {
          var Je = J2(), ir = Tt(Je), Dr = D(ir), no = v(ir, 2), Ri = D(no);
          U((Ln, Po) => {
            Yn(Dr, Ln), R(Ri, `${a(At).total ? `Files ${a(At).completed}/${a(At).total}` : "Preparing…"}${Po ?? ""}`);
          }, [() => `width:${a(At).total ? Math.round(a(At).completed / a(At).total * 100) : 0}%`, () => a(At).current ? ` · ${a(At).current.split("/").pop()}` : ""]), N(He, Je);
        }, zi = (He) => {
          var Je = Y2(), ir = D(Je, !0);
          U(() => R(ir, a(h)[a(tt).folder])), N(He, Je);
        }, ei = (He) => {
          var Je = X2(), ir = D(Je);
          U((Dr) => R(ir, `${a(er).fileCount ?? ""} files · ${Dr ?? ""} saved`), [() => O2(a(er).bytes)]), N(He, Je);
        };
        se(on, (He) => {
          a(At) ? He(sn) : a(h)[a(tt).folder] ? He(zi, 1) : a(er) && He(ei, 2);
        });
        var yn = v(on, 2), Ci = A(yn), To = v(Ci, 2), Di = (He) => {
          var Je = Q2(), ir = D(Je, !0);
          U((Dr) => R(ir, Dr), [() => a(At).total ? Math.round(a(At).completed / a(At).total * 100) + "%" : "…"]), N(He, Je);
        }, Rn = (He) => {
          var Je = eA();
          M("click", Je, () => {
            ue(a(tt));
          }), N(He, Je);
        }, Oo = (He) => {
          var Je = tA();
          U(() => {
            X(Je, "title", a(f) ? "Download this game for offline play" : "Connect to the internet to download"), Je.disabled = !a(f);
          }), M("click", Je, () => {
            ge(a(tt));
          }), N(He, Je);
        };
        se(To, (He) => {
          a(At) ? He(Di) : a(er) ? He(Rn, 1) : He(Oo, -1);
        }), x(yn), x(Vt), x(nr), U(() => {
          X(br, "aria-label", `Play ${a(tt).title}`), R(Cr, a(tt).title);
        }), M("click", br, () => Z(a(tt))), M("keydown", br, (He) => {
          (He.key === "Enter" || He.key === " ") && (He.preventDefault(), Z(a(tt)));
        }), M("click", Wt, () => Z(a(tt))), M("keydown", Wt, (He) => {
          He.key === "Enter" && Z(a(tt));
        }), M("click", Ci, () => Z(a(tt))), N(Qt, nr);
      }), x(Gt);
      var hr = v(Gt, 2), Bt = (Qt) => {
        var tt = nA(), At = A(tt), er = D(At);
        x(tt), U(() => R(er, `Show more (${a(I).length - a(C).length} left)`)), M("click", At, () => {
          b(u, a(u) + 60);
        }), N(Qt, tt);
      }, zr = (Qt) => {
        var tt = iA(), At = A(tt), er = D(At);
        x(tt), U(() => R(er, `Showing all ${a(I).length ?? ""} games`)), N(Qt, tt);
      };
      se(hr, (Qt) => {
        a(I).length > a(C).length ? Qt(Bt) : a(I).length > 60 && Qt(zr, 1);
      }), N(Ke, ft);
    };
    se(mt, (Ke) => {
      a(n) && !a(r).length ? Ke(wr) : a(i) && !a(r).length ? Ke(Xt, 1) : a(I).length ? Ke(Zt, -1) : Ke(lr, 2);
    }), x(he), N(V, he);
  };
  se(rt, (V) => {
    a(k) === "viewer" && a(y) ? V(wt) : V(Q, -1);
  }), x(me), U(() => {
    R(fe, a(r).length ? `${a(r).length} games from hummingbird-9.github.io` : "hummingbird-9.github.io games"), lt = Ge(pt, 1, "", null, lt, { active: a(c) === "all" }), ce = Ge(ct, 1, "", null, ce, { active: a(c) === "offline" }), R(ke, `Offline${a(E) ? ` (${a(E)})` : ""}`), Me.disabled = a(n), xt = Ge(Dt, 1, "games-banner", null, xt, { offline: !a(f) }), R(H, a(f) ? "Download a game to play it without internet." : "You are offline. Downloaded games still work.");
  }), M("click", Se, Oe), M("input", Ue, () => {
    b(u, 60);
  }), gr(Ue, () => a(s), (V) => b(s, V)), M("change", Le, () => {
    b(u, 60);
  }), ew(Le, () => a(l), (V) => b(l, Le.multiple ? gg(a(l), V) : V)), M("click", pt, () => {
    b(c, "all"), b(u, 60);
  }), M("click", ct, () => {
    b(c, "offline"), b(u, 60);
  }), M("click", Me, () => {
    B(!0);
  }), N(e, me), Pt();
}
rr([
  "click",
  "input",
  "change",
  "keydown"
]);
var Eo = [
  0,
  97,
  115,
  109,
  1,
  0,
  0,
  0
], cA = [...Eo], uA = [
  ...Eo,
  1,
  5,
  1,
  96,
  0,
  1,
  123,
  3,
  2,
  1,
  0,
  10,
  22,
  1,
  20,
  0,
  253,
  12,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  11
], fA = [
  ...Eo,
  1,
  10,
  2,
  95,
  1,
  127,
  0,
  96,
  0,
  1,
  100,
  0,
  3,
  2,
  1,
  1,
  10,
  9,
  1,
  7,
  0,
  65,
  42,
  251,
  0,
  0,
  11
], dA = [
  ...Eo,
  5,
  4,
  1,
  3,
  1,
  1
], hA = [
  ...Eo,
  1,
  4,
  1,
  96,
  0,
  0,
  3,
  2,
  1,
  0,
  13,
  3,
  1,
  0,
  0,
  10,
  6,
  1,
  4,
  0,
  8,
  0,
  11
], pA = [
  0,
  97,
  115,
  109,
  13,
  0,
  1,
  0
], mA = [
  ...Eo,
  5,
  3,
  1,
  4,
  1
];
function Hi(e) {
  try {
    return typeof WebAssembly > "u" || typeof WebAssembly.validate != "function" ? !1 : WebAssembly.validate(new Uint8Array(e));
  } catch {
    return !1;
  }
}
var Rl = null;
function Xp(e = !1) {
  if (Rl && !e) return Rl;
  const t = typeof WebAssembly < "u", r = typeof SharedArrayBuffer < "u", n = typeof globalThis < "u" && globalThis.crossOriginIsolated === !0, i = {
    core: t && Hi(cA),
    gc: t && Hi(fA),
    simd: t && Hi(uA),
    threads: t && r && n && Hi(dA),
    exceptions: t && Hi(hA),
    componentModel: t && Hi(pA),
    memory64: t && Hi(mA),
    crossOriginIsolated: n
  };
  return Rl = i, i;
}
function vA(e, t) {
  if (e.variant && Object.keys(e.variant).length) {
    const r = [];
    t.gc && r.push("wasm-gc"), t.simd && r.push("simd"), t.threads && r.push("threads"), r.push("default", "no-wasm-gc");
    for (const n of r) {
      const i = e.variant[n];
      if (i) {
        if (i.html) return {
          kind: "html",
          path: i.html
        };
        if (i.module) return {
          kind: "module",
          path: i.module
        };
      }
    }
    for (const n of Object.values(e.variant)) {
      if (n.html) return {
        kind: "html",
        path: n.html
      };
      if (n.module) return {
        kind: "module",
        path: n.module
      };
    }
    throw new ae("HMNG_CAPABILITY", "No entry variant matches the capabilities of this browser.");
  }
  if (e.html) return {
    kind: "html",
    path: e.html
  };
  if (e.module) return {
    kind: "module",
    path: e.module
  };
  if (e.worker) return {
    kind: "worker",
    path: e.worker
  };
  throw new ae("HMNG_MANIFEST_INVALID", "The manifest does not define an entry point.");
}
var Ll = {
  wasm: "core",
  "wasm-gc": "gc",
  "wasm-simd": "simd",
  "wasm-threads": "threads",
  "wasm-exceptions": "exceptions",
  "wasm-component": "componentModel"
}, gA = /* @__PURE__ */ new Set([
  "html",
  "css",
  "esm",
  "javascript",
  "react",
  "svelte",
  "lit",
  "webcomponents",
  "wasm",
  "wasm-gc",
  "wasm-simd",
  "wasm-threads",
  "wasm-exceptions",
  "wasm-component",
  "worker"
]);
function wA(e, t) {
  if (e.requiredRuntimes?.length) return e.requiredRuntimes;
  const r = /* @__PURE__ */ new Set();
  if (e.entry.html && r.add("html"), (e.entry.module || e.entry.worker) && r.add("esm"), e.entry.worker && r.add("worker"), e.entry.variant) for (const n of Object.values(e.entry.variant))
    n.html && r.add("html"), n.module && r.add("esm");
  for (const n of t?.modules || [])
    n.type.startsWith("wasm") && r.add("wasm"), (n.type === "wasm-gc" || n.type === "wasmgc") && r.add("wasm-gc"), n.type === "wasm-component" && r.add("wasm-component"), n.type === "webcomponent" && r.add("webcomponents");
  return Array.from(r);
}
function bA(e, t, r) {
  const n = [], i = [], o = !!(e.entry.variant && (e.entry.variant.default || e.entry.variant["no-wasm-gc"]));
  e.compatibility?.minRuntime && d1("1.0.0", e.compatibility.minRuntime) < 0 && (n.push("runtime"), i.push(`This application needs HummingOS runtime ${e.compatibility.minRuntime} or newer.`));
  for (const l of wA(e, r)) {
    if (l in Ll) {
      if (!t[Ll[l]]) {
        const c = l === "wasm" ? "WebAssembly" : l.replace("wasm-", "WebAssembly ").toUpperCase();
        if (o && l !== "wasm") {
          i.push(`${c} is not available in this browser; the fallback build will be used.`);
          continue;
        }
        n.push(l);
        const u = l === "wasm-threads" && !t.crossOriginIsolated ? "it needs a cross-origin isolated page for shared memory" : "this browser does not support it";
        i.push(`This application needs ${c}, but ${u}.`);
      }
      continue;
    }
    gA.has(l) || (n.push(l), i.push(`This application needs the "${l}" runtime, which this version of HummingOS does not support.`));
  }
  const s = e.capabilities?.wasm;
  if (s) {
    const l = [
      [
        "wasm-gc",
        s.gc,
        "WebAssembly GC"
      ],
      [
        "wasm-simd",
        s.simd,
        "WebAssembly SIMD"
      ],
      [
        "wasm-threads",
        s.threads,
        "WebAssembly threads"
      ],
      [
        "wasm-exceptions",
        s.exceptions,
        "WebAssembly exception handling"
      ],
      [
        "wasm-component",
        s.componentModel,
        "WebAssembly component model"
      ]
    ];
    for (const [c, u, f] of l)
      u && (t[Ll[c]] || n.includes(c) || (o ? i.push(`${f} is not available in this browser; the fallback build will be used.`) : (n.push(c), i.push(`This application needs ${f}, which this browser does not support.`))));
  }
  return {
    ok: n.length === 0,
    missing: n,
    messages: i
  };
}
var _A = [
  "app/",
  "index/",
  "META-INF/"
], yA = /* @__PURE__ */ new Set([
  "mimetype",
  "hmng.json",
  "integrity.json"
]);
function nd(e) {
  let t = String(e || "").replace(/\\/g, "/");
  for (; t.startsWith("./"); ) t = t.slice(2);
  return t = t.replace(/^\/+/, ""), !t || yA.has(t) || _A.some((r) => t.startsWith(r)) ? t : "app/" + t;
}
var Qp = `:root{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="light"]{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="dark"]{color-scheme:dark;--hummingos-bg:#1b2128;--hummingos-surface:#202730;--hummingos-surface-2:#252c35;--hummingos-text:#e7edf3;--hummingos-muted:#a9b5c0;--hummingos-border:#3a4652;--hummingos-accent:#5b9fd4;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#00000066}
html{background-color:var(--hummingos-bg);color:var(--hummingos-text)}`;
function Ji(e) {
  const t = (typeof e == "string" ? e : e && typeof e == "object" && "theme" in e ? String(e.theme ?? "") : "").trim().toLowerCase();
  return t === "night" || t === "graphite" || t === "forest" || t === "dark" ? "dark" : "light";
}
function za(e) {
  return Ji(e) === "dark" ? "#1b2128" : "#f4f7fb";
}
var kA = `(function () {
  var root = document.documentElement;
  function normalize(value) {
    var raw = typeof value === 'string' ? value : (value && value.theme) || '';
    raw = String(raw).toLowerCase();
    return raw === 'night' || raw === 'graphite' || raw === 'forest' || raw === 'dark' ? 'dark' : 'light';
  }
  function apply(value) {
    var mode = normalize(value);
    root.setAttribute('data-hummingos-theme', mode);
    root.style.colorScheme = mode;
    if (document.body) document.body.setAttribute('data-hummingos-theme', mode);
  }
  apply(window.__HUMMINGOS_THEME__ || 'light');
  window.addEventListener('message', function (event) {
    var data = event.data;
    if (data && data.__hummingosTheme === true) apply(data.theme);
  });
})();`;
function SA(e, t) {
  const r = Ji(t), n = `<style id="hummingos-theme">${Qp}</style><script data-hummingos-theme-bootstrap>window.__HUMMINGOS_THEME__=${JSON.stringify(r)};${kA}<\/script>`, i = String(e ?? ""), o = /<head\b[^>]*>/i.exec(i);
  if (o) {
    const l = o.index + o[0].length;
    return i.slice(0, l) + n + i.slice(l);
  }
  const s = /<html\b[^>]*>/i.exec(i);
  if (s) {
    const l = s.index + s[0].length;
    return i.slice(0, l) + n + i.slice(l);
  }
  return n + i;
}
var xA = 33554432;
function AA(e, t) {
  const r = String(e || "").toLowerCase();
  return t.some((n) => {
    const i = String(n || "").toLowerCase().trim();
    if (!i) return !1;
    if (i.startsWith("*.")) {
      const o = i.slice(1), s = i.slice(2);
      return r.endsWith(o) || r === s;
    }
    return r === i;
  });
}
async function IA(e, t) {
  const r = (t.method || "GET").toUpperCase(), n = await fetch(e, {
    method: r,
    headers: t.headers,
    body: r === "GET" || r === "HEAD" ? void 0 : t.body ?? void 0
  }), i = new Uint8Array(await n.arrayBuffer()), o = [];
  return n.headers.forEach((s, l) => o.push([l, s])), {
    ok: n.ok,
    status: n.status,
    statusText: n.statusText,
    url: n.url || e,
    headers: o,
    bytes: i
  };
}
function EA(e) {
  const { host: t } = e, r = e.extras || {};
  let n = e.iframe, i = e.token, o = new Set(e.permissions || []), s = !1;
  const l = () => {
    try {
      return n.contentWindow;
    } catch {
      return null;
    }
  }, c = (p) => {
    if (s) return;
    const w = l();
    if (w)
      try {
        w.postMessage(p, "*");
      } catch {
      }
  }, u = (p, w) => {
    c({
      __hummingosEvent: !0,
      token: i,
      name: p,
      detail: w === void 0 ? null : w
    });
  }, f = (p) => {
    if (!o.has(p)) throw new ae("HMNG_PERMISSION_DENIED", `Permission "${p}" is not granted to "${e.app.name}". Enable it in HummingOS application settings.`);
  }, d = async (p, w) => {
    switch (p) {
      case "window.setTitle":
        return t.window.setTitle(String(w.title ?? "").slice(0, 120)), !0;
      case "window.minimize":
        return t.window.minimize(), !0;
      case "window.maximize":
        return t.window.maximize(), !0;
      case "window.restore":
        return t.window.restore(), !0;
      case "window.close":
        return t.window.close(), !0;
      case "window.resize": {
        const g = Math.max(160, Math.min(8192, Math.round(Number(w.width) || 0))), S = Math.max(160, Math.min(8192, Math.round(Number(w.height) || 0)));
        if (!Number.isFinite(g) || !Number.isFinite(S) || g <= 0 || S <= 0) throw new ae("HMNG_BAD_REQUEST", "Window size must be a positive number.");
        return t.window.resize(g, S), !0;
      }
      case "notify":
        return f("notifications"), t.notify(String(w.title ?? "").slice(0, 120), w.body === void 0 || w.body === null ? void 0 : String(w.body).slice(0, 400)), !0;
      case "storage.get": {
        f("storage");
        const g = await t.storage.get(String(w.key ?? ""));
        return { value: g === void 0 ? null : g };
      }
      case "storage.set":
        return f("storage"), await t.storage.set(String(w.key ?? ""), w.value === void 0 ? null : w.value), !0;
      case "storage.delete":
        return f("storage"), await t.storage.delete(String(w.key ?? "")), !0;
      case "storage.keys":
        return f("storage"), { keys: await t.storage.keys() };
      case "storage.clear":
        return f("storage"), await t.storage.clear(), !0;
      case "fs.readFile": {
        f("storage");
        const g = await t.files.read(String(w.path ?? ""));
        if (g == null) return { data: null };
        const S = g instanceof Uint8Array ? g : new Uint8Array(g);
        return { data: Ss(S) };
      }
      case "fs.writeFile": {
        f("storage");
        const g = String(w.path ?? ""), S = w.data === void 0 || w.data === null ? "" : String(w.data), T = w.encoding === "base64" ? Aa(S) : S;
        return await t.files.write(g, T), !0;
      }
      case "fs.list":
        return f("storage"), { entries: await t.files.list(w.prefix ? String(w.prefix) : void 0) };
      case "fs.remove":
        return f("storage"), await t.files.remove(String(w.path ?? "")), !0;
      case "downloads.save": {
        f("downloads");
        const g = w.data === void 0 || w.data === null ? "" : String(w.data), S = w.encoding === "base64" ? Aa(g) : new TextEncoder().encode(g), T = new Blob([S], { type: String(w.mime || "application/octet-stream") });
        return t.download(String(w.name || "download").replace(/[\\/:*?"<>|]/g, "_"), T), !0;
      }
      case "clipboard.readText":
        return f("clipboard.read"), { text: await t.clipboard.readText() };
      case "clipboard.writeText":
        return f("clipboard.write"), await t.clipboard.writeText(String(w.text ?? "")), !0;
      case "apps.open":
        return f("apps"), t.openApp(String(w.appId ?? "")), !0;
      case "apps.send":
        return f("apps"), t.messages.send(String(w.targetAppId ?? ""), w.payload === void 0 ? null : w.payload), !0;
      case "account.get":
        return f("account"), { account: await t.account() };
      case "theme.get":
        return { theme: t.theme() };
      case "permissions.request": {
        const g = String(w.permission || "");
        return o.has(g) ? { granted: !0 } : {
          granted: !1,
          reason: "Permissions are granted by the user when the application is installed. Enable this permission in HummingOS application settings."
        };
      }
      case "wasm.features":
        return { features: r.wasmFeatures ? await r.wasmFeatures() : { core: typeof WebAssembly < "u" } };
      case "network.fetch": {
        f("network");
        let g;
        try {
          g = new URL(String(w.url ?? ""));
        } catch {
          throw new ae("HMNG_BAD_REQUEST", "Network requests need an absolute http or https URL.");
        }
        if (g.protocol !== "http:" && g.protocol !== "https:") throw new ae("HMNG_PERMISSION_DENIED", `The "${g.protocol}" URL scheme is not allowed for network requests.`);
        if (r.allowedHosts && r.allowedHosts.length && !AA(g.hostname, r.allowedHosts)) throw new ae("HMNG_PERMISSION_DENIED", `"${g.hostname}" is not in the allowed host list of this application.`);
        const S = {};
        if (w.headers && typeof w.headers == "object") for (const [_, E] of Object.entries(w.headers)) S[_] = String(E);
        const T = {
          method: String(w.method || "GET").toUpperCase(),
          headers: S,
          body: w.body === null || w.body === void 0 ? null : String(w.body)
        }, k = r.fetch ? await r.fetch(g.href, T) : await IA(g.href, T), y = r.maxFetchBytes || xA;
        if (k.bytes.byteLength > y) throw new ae("HMNG_BAD_REQUEST", "The network response is too large for a sandboxed application.");
        return {
          ok: k.ok,
          status: k.status,
          statusText: k.statusText,
          url: k.url,
          headers: k.headers,
          body: Ss(k.bytes)
        };
      }
      case "dialog.message": {
        const g = String(w.title ?? "").slice(0, 120), S = String(w.text ?? "").slice(0, 2e3);
        return r.dialogMessage ? await r.dialogMessage(g, S) : t.notify(g || e.app.name, S), { ok: !0 };
      }
      default:
        throw new ae("HMNG_BAD_REQUEST", `Unknown HummingOS SDK method: "${p}".`);
    }
  }, m = (p) => {
    if (s) return;
    const w = l();
    if (!w || p.source !== w) return;
    const g = p.data;
    if (!g || typeof g != "object" || g.__hummingos !== !0 || g.token !== i) return;
    const S = g.id, T = String(g.method || ""), k = g.params && typeof g.params == "object" ? g.params : {};
    Promise.resolve().then(() => d(T, k)).then((y) => c({
      __hummingosReply: !0,
      token: i,
      id: S,
      ok: !0,
      result: y === void 0 ? null : y
    }), (y) => c({
      __hummingosReply: !0,
      token: i,
      id: S,
      ok: !1,
      error: {
        message: hh(y),
        code: yw(y) ? y.code : "HMNG_ERROR"
      }
    }));
  };
  window.addEventListener("message", m);
  const h = [];
  try {
    if (typeof t.onThemeChange == "function") {
      const p = t.onThemeChange((w) => u("theme", { theme: w }));
      typeof p == "function" && h.push(p);
    }
  } catch {
  }
  try {
    if (t.messages && typeof t.messages.subscribe == "function") {
      const p = t.messages.subscribe((w, g) => u("app-message", {
        from: w,
        payload: g
      }));
      typeof p == "function" && h.push(p);
    }
  } catch {
  }
  return {
    attach(p, w) {
      n = p, i = w;
    },
    setPermissions(p) {
      o = new Set(p || []), u("permissions", { permissions: Array.from(o) });
    },
    sendEvent: u,
    dispose() {
      if (!s) {
        s = !0, window.removeEventListener("message", m);
        for (const p of h.splice(0)) try {
          p();
        } catch {
        }
      }
    }
  };
}
function TA(e) {
  const t = {
    token: String(e.token || ""),
    app: {
      id: String(e.app?.id || ""),
      name: String(e.app?.name || ""),
      version: String(e.app?.version || "")
    },
    permissions: Array.isArray(e.permissions) ? e.permissions.map(String) : [],
    theme: typeof e.theme == "string" ? e.theme : "light",
    wasmFeatures: e.wasmFeatures || {},
    apiVersion: e.apiVersion || 1,
    sdkVersion: e.sdkVersion || "1.0.0"
  }, r = JSON.stringify(t).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  return OA.replace("__HUMMINGOS_CONFIG__", r);
}
var OA = `(function () {
  'use strict';
  var CONFIG = __HUMMINGOS_CONFIG__;
  var pending = new Map();
  var nextId = 1;
  var listeners = { event: [], theme: [], resize: [], message: [], permissions: [] };
  var currentTheme = 'light';
  function normalizeTheme(value) {
    var raw = typeof value === 'string' ? value : (value && value.theme) || '';
    raw = String(raw).toLowerCase();
    return raw === 'night' || raw === 'graphite' || raw === 'forest' || raw === 'dark' ? 'dark' : 'light';
  }
  function applyTheme(value) {
    currentTheme = normalizeTheme(value);
    try {
      var root = document.documentElement;
      if (root) {
        root.setAttribute('data-hummingos-theme', currentTheme);
        root.style.colorScheme = currentTheme;
      }
      if (document.body) document.body.setAttribute('data-hummingos-theme', currentTheme);
    } catch (error) {}
    return currentTheme;
  }
  applyTheme(CONFIG.theme);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      try { if (document.body) document.body.setAttribute('data-hummingos-theme', currentTheme); } catch (error) {}
    });
  }
  var permissions = (CONFIG.permissions || []).slice();
  var post = function (message) { try { parent.postMessage(message, '*'); } catch (error) { return false; } return true; };

  function call(method, params) {
    return new Promise(function (resolve, reject) {
      var id = nextId++;
      var timer = setTimeout(function () {
        if (pending.has(id)) {
          pending.delete(id);
          reject(new Error('HummingOS request timed out: ' + method));
        }
      }, 30000);
      pending.set(id, {
        resolve: function (value) { clearTimeout(timer); resolve(value); },
        reject: function (error) { clearTimeout(timer); reject(error); }
      });
      if (!post({ __hummingos: true, token: CONFIG.token, id: id, method: method, params: params || {} })) {
        pending.delete(id);
        clearTimeout(timer);
        reject(new Error('HummingOS host is not reachable.'));
      }
    });
  }

  function bytesToBase64(bytes) {
    var out = '';
    var chunk = 0x8000;
    for (var index = 0; index < bytes.length; index += chunk) {
      out += String.fromCharCode.apply(null, Array.prototype.slice.call(bytes.subarray(index, index + chunk)));
    }
    return btoa(out);
  }

  function base64ToBytes(value) {
    var binary = atob(value);
    var bytes = new Uint8Array(binary.length);
    for (var index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
    return bytes;
  }

  function toBase64Data(data) {
    if (typeof data === 'string') return { data: data, encoding: 'text' };
    if (data instanceof Uint8Array) return { data: bytesToBase64(data), encoding: 'base64' };
    if (data instanceof ArrayBuffer) return { data: bytesToBase64(new Uint8Array(data)), encoding: 'base64' };
    if (ArrayBuffer.isView(data)) return { data: bytesToBase64(new Uint8Array(data.buffer, data.byteOffset, data.byteLength)), encoding: 'base64' };
    if (data && typeof data.text === 'function') return { data: null, encoding: 'blob', blob: data };
    return { data: String(data == null ? '' : data), encoding: 'text' };
  }

  function hmngUrl(path) {
    var value = String(path == null ? '' : path);
    if (value.indexOf('hmng:/') === 0) return value;
    value = value.replace(/^\\/+/, '');
    if (value.indexOf('app/') !== 0) value = 'app/' + value;
    return 'hmng:/' + value;
  }

  function dispatchEvent(name, detail) {
    listeners.event.forEach(function (entry) {
      if (entry.name === name || entry.name === '*') {
        try { entry.callback(detail, name); } catch (error) { console.error(error); }
      }
    });
    try { window.dispatchEvent(new CustomEvent('hummingos:' + name, { detail: detail })); } catch (error) {}
  }

  window.addEventListener('message', function (event) {
    var data = event.data;
    if (!data || typeof data !== 'object' || data.token !== CONFIG.token) return;
    if (data.__hummingosReply && pending.has(data.id)) {
      var entry = pending.get(data.id);
      pending.delete(data.id);
      if (data.ok) {
        entry.resolve(data.result);
      } else {
        var error = new Error((data.error && data.error.message) || 'HummingOS request failed.');
        error.code = (data.error && data.error.code) || 'HMNG_ERROR';
        entry.reject(error);
      }
      return;
    }
    if (data.__hummingosEvent) {
      var name = String(data.name || '');
      var detail = data.detail;
      if (name === 'theme') {
        var previousTheme = currentTheme;
        applyTheme(detail);
        listeners.theme.forEach(function (callback) { try { callback(currentTheme); } catch (error) { console.error(error); } });
        detail = { theme: currentTheme, previous: previousTheme };
      } else if (name === 'resize') {
        listeners.resize.forEach(function (callback) { try { callback(detail); } catch (error) { console.error(error); } });
      } else if (name === 'app-message') {
        listeners.message.forEach(function (callback) { try { callback(detail && detail.from, detail && detail.payload); } catch (error) { console.error(error); } });
      } else if (name === 'permissions') {
        permissions = ((detail && detail.permissions) || []).slice();
        listeners.permissions.forEach(function (callback) { try { callback(permissions.slice()); } catch (error) { console.error(error); } });
      }
      dispatchEvent(name, detail);
    }
  });

  var api = {
    apiVersion: CONFIG.apiVersion,
    sdkVersion: CONFIG.sdkVersion,
    platform: 'hummingos',
    app: Object.freeze({ id: CONFIG.app.id, name: CONFIG.app.name, version: CONFIG.app.version }),
    window: {
      setTitle: function (title) { return call('window.setTitle', { title: String(title == null ? '' : title) }).then(function () { return true; }); },
      minimize: function () { return call('window.minimize', {}).then(function () { return true; }); },
      maximize: function () { return call('window.maximize', {}).then(function () { return true; }); },
      restore: function () { return call('window.restore', {}).then(function () { return true; }); },
      close: function () { return call('window.close', {}).then(function () { return true; }); },
      resize: function (width, height) { return call('window.resize', { width: Number(width), height: Number(height) }).then(function () { return true; }); },
      onResize: function (callback) { if (typeof callback === 'function') listeners.resize.push(callback); return function () { var at = listeners.resize.indexOf(callback); if (at >= 0) listeners.resize.splice(at, 1); }; }
    },
    notifications: {
      send: function (title, options) {
        var body = typeof options === 'string' ? options : (options && options.body) || '';
        return call('notify', { title: String(title == null ? '' : title), body: String(body) }).then(function () { return true; });
      }
    },
    storage: {
      get: function (key) { return call('storage.get', { key: String(key) }).then(function (result) { return result && result.value !== undefined ? result.value : null; }); },
      set: function (key, value) { return call('storage.set', { key: String(key), value: value }).then(function () { return true; }); },
      remove: function (key) { return call('storage.delete', { key: String(key) }).then(function () { return true; }); },
      keys: function () { return call('storage.keys', {}).then(function (result) { return (result && result.keys) || []; }); },
      clear: function () { return call('storage.clear', {}).then(function () { return true; }); }
    },
    fs: {
      readFile: function (path) {
        return call('fs.readFile', { path: String(path) }).then(function (result) {
          if (!result || result.data === null || result.data === undefined) return null;
          return base64ToBytes(result.data);
        });
      },
      readText: function (path) {
        return api.fs.readFile(path).then(function (bytes) { return bytes ? new TextDecoder().decode(bytes) : null; });
      },
      writeFile: function (path, data) {
        var encoded = toBase64Data(data);
        if (encoded.encoding === 'blob') {
          return encoded.blob.arrayBuffer().then(function (buffer) {
            return call('fs.writeFile', { path: String(path), data: bytesToBase64(new Uint8Array(buffer)), encoding: 'base64' });
          }).then(function () { return true; });
        }
        return call('fs.writeFile', { path: String(path), data: encoded.data, encoding: encoded.encoding }).then(function () { return true; });
      },
      list: function (prefix) { return call('fs.list', { prefix: prefix ? String(prefix) : '' }).then(function (result) { return (result && result.entries) || []; }); },
      remove: function (path) { return call('fs.remove', { path: String(path) }).then(function () { return true; }); }
    },
    prefs: {
      get: function (key, fallback) {
        return api.storage.get('pref:' + String(key)).then(function (value) { return value === null || value === undefined ? (fallback === undefined ? null : fallback) : value; });
      },
      set: function (key, value) { return api.storage.set('pref:' + String(key), value); }
    },
    downloads: {
      save: function (name, data, mime) {
        var encoded = toBase64Data(data);
        if (encoded.encoding === 'blob') {
          return encoded.blob.arrayBuffer().then(function (buffer) {
            return call('downloads.save', { name: String(name), data: bytesToBase64(new Uint8Array(buffer)), encoding: 'base64', mime: mime || encoded.blob.type || 'application/octet-stream' });
          }).then(function () { return true; });
        }
        return call('downloads.save', { name: String(name), data: encoded.data, encoding: encoded.encoding, mime: mime || 'text/plain' }).then(function () { return true; });
      }
    },
    clipboard: {
      readText: function () { return call('clipboard.readText', {}).then(function (result) { return result && typeof result.text === 'string' ? result.text : ''; }); },
      writeText: function (text) { return call('clipboard.writeText', { text: String(text == null ? '' : text) }).then(function () { return true; }); }
    },
    theme: {
      current: function () { return currentTheme; },
      isDark: function () { return currentTheme === 'dark'; },
      onChange: function (callback) { if (typeof callback === 'function') listeners.theme.push(callback); return function () { var at = listeners.theme.indexOf(callback); if (at >= 0) listeners.theme.splice(at, 1); }; }
    },
    events: {
      on: function (name, callback) {
        if (typeof callback !== 'function') return function () {};
        var entry = { name: String(name), callback: callback };
        listeners.event.push(entry);
        return function () { var at = listeners.event.indexOf(entry); if (at >= 0) listeners.event.splice(at, 1); };
      }
    },
    apps: {
      open: function (appId) { return call('apps.open', { appId: String(appId) }).then(function () { return true; }); },
      send: function (targetAppId, payload) { return call('apps.send', { targetAppId: String(targetAppId), payload: payload === undefined ? null : payload }).then(function () { return true; }); },
      onMessage: function (callback) { if (typeof callback === 'function') listeners.message.push(callback); return function () { var at = listeners.message.indexOf(callback); if (at >= 0) listeners.message.splice(at, 1); }; }
    },
    permissions: {
      has: function (permission) { return permissions.indexOf(permission) >= 0; },
      list: function () { return permissions.slice(); },
      onChange: function (callback) { if (typeof callback === 'function') listeners.permissions.push(callback); return function () { var at = listeners.permissions.indexOf(callback); if (at >= 0) listeners.permissions.splice(at, 1); }; },
      request: function (permission) { return call('permissions.request', { permission: String(permission) }); }
    },
    account: {
      get: function () { return call('account.get', {}).then(function (result) { return (result && result.account) || null; }); }
    },
    dialog: {
      message: function (title, text) { return call('dialog.message', { title: String(title == null ? '' : title), text: String(text == null ? '' : text) }).then(function (result) { return Boolean(result && result.ok); }); }
    },
    wasm: {
      features: function () {
        return call('wasm.features', {}).then(function (result) { return (result && result.features) || CONFIG.wasmFeatures || {}; }).catch(function () { return CONFIG.wasmFeatures || {}; });
      },
      instantiate: function (path, imports) {
        var url = hmngUrl(path);
        return fetch(url).then(function (response) {
          if (!response.ok) throw new Error('WebAssembly module was not found: ' + path);
          return response.arrayBuffer();
        }).then(function (buffer) {
          return WebAssembly.instantiate(buffer, imports || {});
        });
      }
    },
    fetch: function (input, init) {
      var options = init || {};
      var headers = {};
      try {
        if (options.headers) {
          if (typeof options.headers.forEach === 'function') options.headers.forEach(function (value, key) { headers[key] = value; });
          else if (Array.isArray(options.headers)) options.headers.forEach(function (pair) { headers[pair[0]] = pair[1]; });
          else Object.keys(options.headers).forEach(function (key) { headers[key] = options.headers[key]; });
        }
      } catch (error) {}
      var body = options.body;
      if (body && typeof body !== 'string') body = String(body);
      return call('network.fetch', { url: String(input && input.url ? input.url : input), method: options.method || 'GET', headers: headers, body: body === undefined ? null : body }).then(function (result) {
        var bytes = base64ToBytes((result && result.body) || '');
        var responseHeaders = new Headers();
        ((result && result.headers) || []).forEach(function (pair) { try { responseHeaders.append(pair[0], pair[1]); } catch (error) {} });
        try {
          return new Response(bytes, { status: result.status, statusText: result.statusText || '', headers: responseHeaders });
        } catch (error) {
          return {
            ok: Boolean(result.ok), status: result.status, statusText: result.statusText || '', url: result.url || String(input), headers: responseHeaders,
            arrayBuffer: function () { return Promise.resolve(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)); },
            text: function () { return Promise.resolve(new TextDecoder().decode(bytes)); },
            json: function () { return Promise.resolve(JSON.parse(new TextDecoder().decode(bytes))); }
          };
        }
      });
    }
  };

  window.hummingos = Object.freeze(api);
  window.HummingOS = window.hummingos;
})();`, PA = /(\b(?:import|export)\s+(?:[^'";]*?\s+from\s+)?)(['"])([^'"\n]+)\2/g, MA = /(\bimport\s*\(\s*)(['"])([^'"\n]+)\2/g, NA = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
function bc(e, t, r) {
  const n = (o) => {
    if (!o) return o;
    if (o.startsWith("hmng:/")) return "hmng:/" + (o.slice(6).startsWith("app/") ? o.slice(6) : "app/" + o.slice(6).replace(/^\/+/, ""));
    if (!o.startsWith("./") && !o.startsWith("../") && !o.startsWith("/")) return o;
    const s = o.split("#")[0].split("?")[0], l = cp(t, s), c = [
      l,
      l + ".js",
      l + ".mjs",
      l + "/index.js"
    ];
    for (const u of c) if (u && r[u]) return "hmng:/" + u;
    return o;
  };
  let i = e.replace(PA, (o, s, l, c) => {
    const u = n(c);
    return u === c ? o : `${s}${l}${u}${l}`;
  });
  return i = i.replace(MA, (o, s, l, c) => {
    const u = n(c);
    return u === c ? o : `${s}${l}${u}${l}`;
  }), i;
}
function ps(e, t) {
  return `data:${Qa(e)};base64,${Ss(t[e])}`;
}
function Wi(e, t, r) {
  if (!e) return null;
  const n = e.trim();
  if (!n || /^(data:|blob:|https?:|mailto:|javascript:|about:|#|\/\/)/i.test(n)) return null;
  if (n.startsWith("hmng:/")) {
    const s = n.slice(6).replace(/^\/+/, ""), l = s.startsWith("app/") ? s : "app/" + s;
    return r[l] ? l : null;
  }
  const i = n.split("#")[0].split("?")[0];
  if (!i) return null;
  let o;
  return i.startsWith("app/") ? o = i : i.startsWith("/") ? o = "app/" + i.replace(/^\/+/, "") : o = cp(t, i), o && r[o] ? o : null;
}
function _c(e, t, r) {
  return e.replace(NA, (n, i, o) => {
    const s = Wi(o, t, r);
    return s ? `url("${ps(s, r)}")` : n;
  });
}
function zA(e, t, r) {
  return e.split(",").map((n) => {
    const i = n.trim();
    if (!i) return i;
    const o = i.split(/\s+/), s = Wi(o[0], t, r);
    return s && (o[0] = ps(s, r)), o.join(" ");
  }).join(", ");
}
function CA(e, t) {
  const r = t.includes("network"), n = e.network?.allowedHosts || [], i = r ? ["https:"] : [], o = [
    "'unsafe-inline'",
    "'unsafe-eval'",
    "'wasm-unsafe-eval'",
    "blob:",
    "data:"
  ], s = [
    "'unsafe-inline'",
    "blob:",
    "data:",
    ...r ? ["https:"] : []
  ], l = [
    "blob:",
    "data:",
    ...i
  ], c = [
    "blob:",
    "data:",
    ...i
  ], u = [
    "blob:",
    "data:",
    ...i
  ], f = ["blob:", "data:"];
  let d;
  if (r && n.length) {
    d = ["blob:", "data:"];
    for (const h of n) d.push(`https://${h}`, `http://${h}`);
  } else r ? d = [
    "blob:",
    "data:",
    "https:",
    "http:"
  ] : d = ["blob:", "data:"];
  const m = [
    "blob:",
    "data:",
    ...r ? ["https:"] : []
  ];
  return [
    "default-src 'none'",
    `script-src ${o.join(" ")}`,
    `style-src ${s.join(" ")}`,
    `img-src ${l.join(" ")}`,
    `media-src ${c.join(" ")}`,
    `font-src ${u.join(" ")}`,
    `connect-src ${d.join(" ")}`,
    `worker-src ${f.join(" ")}`,
    `child-src ${f.join(" ")}`,
    `frame-src ${m.join(" ")}`,
    "object-src 'none'"
  ].join("; ");
}
var DA = `(function () {
  'use strict';
  var payload = JSON.parse(document.getElementById('hmng-vfs').textContent);
  var theme = payload.theme === 'dark' ? 'dark' : 'light';
  if (document.documentElement) {
    document.documentElement.setAttribute('data-hummingos-theme', theme);
    document.documentElement.style.colorScheme = theme;
  }
  var encoder = new TextEncoder();
  var urls = {};
  function decodeBase64(value) {
    var binary = atob(value);
    var bytes = new Uint8Array(binary.length);
    for (var index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
    return bytes;
  }
  Object.keys(payload.files).forEach(function (path) {
    var file = payload.files[path];
    var bytes = file.encoding === 'base64' ? decodeBase64(file.data) : encoder.encode(file.data);
    var blob = new Blob([bytes], { type: file.mime || 'application/octet-stream' });
    var url = URL.createObjectURL(blob);
    urls['hmng:/' + path] = url;
    if (path.indexOf('app/') === 0) urls['hmng:/' + path.slice(4)] = url;
  });
  var imports = {};
  Object.keys(urls).forEach(function (key) { imports[key] = urls[key]; });
  Object.keys(payload.imports || {}).forEach(function (key) { imports[key] = payload.imports[key]; });
  var map = document.createElement('script');
  map.type = 'importmap';
  map.textContent = JSON.stringify({ imports: imports });
  document.head.appendChild(map);
  window.__HMNG_URLS__ = urls;
  window.__HMNG_FILES__ = Object.keys(payload.files);
  window.addEventListener('error', function (event) {
    try {
      parent.postMessage({ __hummingosRuntime: true, token: payload.token, type: 'error', message: String((event && event.message) || 'Script error') }, '*');
    } catch (error) {}
  });
  window.addEventListener('unhandledrejection', function (event) {
    try {
      var reason = event && event.reason;
      parent.postMessage({ __hummingosRuntime: true, token: payload.token, type: 'error', message: String((reason && (reason.message || reason)) || 'Unhandled rejection') }, '*');
    } catch (error) {}
  });
  function isHomeKey(event) {
    var key = String((event && event.key) || '').toLowerCase();
    if (['meta', 'os', 'super', 'hyper'].indexOf(key) >= 0) return true;
    var code = String((event && event.code) || '');
    return ['MetaLeft', 'MetaRight', 'OSLeft', 'OSRight', 'Super_L', 'Super_R', 'Hyper_L', 'Hyper_R'].indexOf(code) >= 0;
  }
  function isTerminalKey(event) {
    if (!event || !event.ctrlKey || !event.altKey || event.metaKey) return false;
    return String(event.key || '').toLowerCase() === 't' || String(event.code || '') === 'KeyT';
  }
  function forwardKey(event, phase) {
    var home = isHomeKey(event);
    var terminal = phase === 'down' && !home && isTerminalKey(event);
    if (!home && !terminal) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.stopImmediatePropagation) event.stopImmediatePropagation();
    try {
      if (terminal) parent.postMessage({ __hummingosRuntime: true, token: payload.token, type: 'homekey', phase: 'terminal', repeat: false }, '*');
      else parent.postMessage({ __hummingosRuntime: true, token: payload.token, type: 'homekey', phase: phase, repeat: Boolean(event.repeat) }, '*');
    } catch (error) {}
  }
  window.addEventListener('keydown', function (event) { forwardKey(event, 'down'); }, true);
  window.addEventListener('keyup', function (event) { forwardKey(event, 'up'); }, true);
})();`;
function em() {
  const e = globalThis.crypto;
  if (e?.getRandomValues) {
    const t = /* @__PURE__ */ new Uint8Array(16);
    return e.getRandomValues(t), Array.from(t, (r) => r.toString(16).padStart(2, "0")).join("");
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function RA(e, t, r) {
  const n = Wf(e.name), i = "hmng:/" + r;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${n}</title><style>html,body{margin:0;height:100%;font-family:system-ui,sans-serif}#hmng-root{height:100%}</style></head>
<body data-hmng-entry="${t}"><div id="hmng-root"></div>
<script type="module">import '${Wf(i)}';<\/script>
</body>
</html>`;
}
function LA(e, t) {
  const r = e.head, n = r.querySelector("meta[charset]");
  let i = n || null;
  const o = n ? n.nextSibling : r.firstChild;
  for (const s of t)
    i ? r.insertBefore(s, i.nextSibling) : r.insertBefore(s, o), i = s;
}
function FA(e, t, r, n) {
  const i = new DOMParser();
  let o;
  try {
    o = i.parseFromString(e || "<!doctype html><html><head></head><body></body></html>", "text/html");
  } catch {
    o = i.parseFromString("<!doctype html><html><head></head><body></body></html>", "text/html");
  }
  if (o.head || o.documentElement, !o.head) {
    const h = o.createElement("head");
    o.documentElement.insertBefore(h, o.documentElement.firstChild);
  }
  const s = o.head;
  if (s.querySelectorAll("meta[http-equiv]").forEach((h) => {
    String(h.getAttribute("http-equiv")).toLowerCase() === "content-security-policy" && h.remove();
  }), o.querySelectorAll("base").forEach((h) => h.remove()), !s.querySelector("meta[charset]")) {
    const h = o.createElement("meta");
    h.setAttribute("charset", "utf-8"), s.insertBefore(h, s.firstChild);
  }
  if (!o.querySelector("title")) {
    const h = o.createElement("title");
    h.textContent = n.manifest.name || n.manifest.id, s.appendChild(h);
  }
  const l = t;
  for (const h of Array.from(o.querySelectorAll("link[href]"))) {
    if (!String(h.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const p = h.getAttribute("href") || "", w = Wi(p, l, r);
    if (!w) {
      /^(https?:)?\/\//i.test(p) && h.remove();
      continue;
    }
    const g = o.createElement("style"), S = h.getAttribute("media");
    S && g.setAttribute("media", S), g.setAttribute("data-hmng-href", p), g.textContent = _c(dn(r[w]), w, r), h.replaceWith(g);
  }
  for (const h of Array.from(o.querySelectorAll("style"))) h.textContent = _c(h.textContent || "", l, r);
  for (const h of Array.from(o.querySelectorAll("script"))) {
    const p = h.getAttribute("src");
    if (p) {
      const S = Wi(p, l, r);
      if (!S) {
        /^(https?:)?\/\//i.test(p) && h.remove();
        continue;
      }
      const T = String(h.getAttribute("type") || "").toLowerCase(), k = o.createElement("script");
      T === "module" && k.setAttribute("type", "module");
      const y = dn(r[S]);
      k.textContent = T === "module" || /^(text|application)\/(javascript|ecmascript)/.test(T) || !T ? bc(y, S, r) : y, h.replaceWith(k);
      continue;
    }
    const w = String(h.getAttribute("type") || "").toLowerCase(), g = h.textContent || "";
    (w === "module" || /\bimport\s*[({'"]/.test(g)) && (h.textContent = bc(g, l, r));
  }
  for (const [h, p] of [
    ["img", "src"],
    ["source", "src"],
    ["audio", "src"],
    ["video", "src"],
    ["video", "poster"],
    ["track", "src"],
    ["input", "src"],
    ["embed", "src"],
    ["object", "data"]
  ]) for (const w of Array.from(o.querySelectorAll(`${h}[${p}]`))) {
    const g = Wi(w.getAttribute(p) || "", l, r);
    g && w.setAttribute(p, ps(g, r));
  }
  for (const h of Array.from(o.querySelectorAll("link[href]"))) {
    if (String(h.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const p = Wi(h.getAttribute("href") || "", l, r);
    p && h.setAttribute("href", ps(p, r));
  }
  for (const h of Array.from(o.querySelectorAll("img[srcset], source[srcset]"))) {
    const p = h.getAttribute("srcset") || "";
    h.setAttribute("srcset", zA(p, l, r));
  }
  for (const h of Array.from(o.querySelectorAll("use, image"))) for (const p of ["href", "xlink:href"]) {
    const w = h.getAttribute(p);
    if (!w) continue;
    const g = w.indexOf("#"), S = g >= 0 ? w.slice(0, g) : w, T = g >= 0 ? w.slice(g) : "", k = Wi(S, l, r);
    k && h.setAttribute(p, ps(k, r) + T);
  }
  const c = o.createElement("meta");
  c.setAttribute("http-equiv", "Content-Security-Policy"), c.setAttribute("content", n.csp);
  const u = o.createElement("script");
  u.setAttribute("type", "application/json"), u.setAttribute("id", "hmng-vfs"), u.textContent = n.payloadJson;
  const f = o.createElement("style");
  f.setAttribute("data-hmng", "theme"), f.textContent = n.themeCss;
  const d = o.createElement("script");
  d.setAttribute("data-hmng", "bootstrap"), d.textContent = DA;
  const m = o.createElement("script");
  return m.setAttribute("data-hmng", "sdk"), m.textContent = n.sdkSource, LA(o, [
    c,
    u,
    f,
    d,
    m
  ]), `<!doctype html>
` + o.documentElement.outerHTML;
}
function jA(e, t, r, n) {
  const i = {
    token: t,
    theme: n,
    files: {},
    imports: r
  };
  for (const o of Object.keys(e).filter((s) => s.startsWith("app/")).sort()) {
    const s = e[o], l = Qa(o), c = o.toLowerCase();
    c.endsWith(".css") ? i.files[o] = {
      encoding: "text",
      data: _c(dn(s), o, e),
      mime: l
    } : /\.m?js$/i.test(c) ? i.files[o] = {
      encoding: "text",
      data: bc(dn(s), o, e),
      mime: "text/javascript"
    } : a1(o) && l !== "application/wasm" ? i.files[o] = {
      encoding: "text",
      data: dn(s),
      mime: l
    } : i.files[o] = {
      encoding: "base64",
      data: Ss(s),
      mime: l
    };
  }
  return i;
}
async function HA(e, t) {
  const r = {};
  for (const [n, i] of Object.entries(e.imports || {})) {
    let o = null;
    if (typeof t == "function" ? o = await t(i) : t && (o = t[i] ?? null), !o) throw new ae("HMNG_UNSUPPORTED_RUNTIME", `This application needs the shared runtime module "${i}" for "${n}", but it is not available.`);
    r[n] = o;
  }
  return r;
}
function yu(e, t) {
  if (!t) return e.slice();
  const r = new Set(e);
  return Array.from(new Set(t.filter((n) => r.has(n))));
}
function tm(e, t, r, n, i, o) {
  const { manifest: s, files: l, entry: c, features: u } = e, f = Ji(id(t.host)), d = jA(l, n, i, f), m = JSON.stringify(d).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  let h;
  c.kind === "html" ? h = dn(l[c.path] || /* @__PURE__ */ new Uint8Array()) : h = RA(s, c.kind, c.path);
  const p = TA({
    token: n,
    app: {
      id: s.id,
      name: s.name,
      version: s.version
    },
    permissions: o,
    theme: f,
    wasmFeatures: { ...u }
  }), w = FA(h, c.path, l, {
    manifest: s,
    csp: CA(s, o),
    payloadJson: m,
    sdkSource: p,
    themeCss: Qp
  }), g = document.createElement("iframe");
  g.className = "hmng-app-frame", g.title = t.title || s.name || s.id, g.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups allow-downloads"), g.setAttribute("allow", "fullscreen; autoplay; clipboard-read; clipboard-write"), g.dataset.hmngApp = s.id, g.style.cssText = `display:block;width:100%;height:100%;border:0;background:${za(f)};color-scheme:${f}`, t.container.appendChild(g);
  const S = {
    ...t.host,
    app: {
      id: s.id,
      name: s.name,
      version: s.version
    },
    permissions: o,
    theme: () => Ji(id(t.host)),
    onThemeChange: (E) => {
      if (typeof t.host.onThemeChange != "function") return () => {
      };
      const I = t.host.onThemeChange((C) => {
        const z = Ji(C);
        try {
          g.style.background = za(z), g.style.colorScheme = z;
        } catch {
        }
        E(z);
      });
      return typeof I == "function" ? I : () => {
      };
    }
  };
  let T;
  try {
    T = EA({
      iframe: g,
      token: n,
      app: S.app,
      host: S,
      permissions: o,
      extras: {
        wasmFeatures: () => ({ ...u }),
        fetch: t.fetch,
        dialogMessage: t.dialogMessage,
        allowedHosts: s.network?.allowedHosts,
        maxFetchBytes: t.maxFetchBytes
      }
    });
  } catch (E) {
    throw g.remove(), E;
  }
  const k = (E) => {
    try {
      if (E.source !== g.contentWindow) return;
    } catch {
      return;
    }
    const I = E.data;
    if (!(!I || I.__hummingosRuntime !== !0 || I.token !== n)) {
      if (I.type === "error") {
        const C = String(I.message || "Application error");
        console.error(`[HMNG] ${s.name}: ${C}`), t.onError?.(C);
      }
      if (I.type === "homekey") {
        const C = String(I.phase || "");
        try {
          window.dispatchEvent(new CustomEvent("hummingos-home-key", { detail: {
            phase: C,
            repeat: I.repeat === !0
          } }));
        } catch {
        }
      }
    }
  };
  window.addEventListener("message", k);
  let y = !1;
  const _ = {
    iframe: g,
    manifest: s,
    features: u,
    launchTimeMs: Math.round((typeof performance < "u" ? performance.now() : Date.now()) - r),
    signed: e.signed,
    signatureValid: e.signatureValid,
    publisher: e.publisher,
    keyId: e.keyId,
    warnings: e.warnings.slice(),
    contentHash: e.contentHash,
    sendEvent(E, I) {
      T.sendEvent(E, I);
    },
    setPermissions(E) {
      const I = yu(s.permissions, E);
      S.permissions = I, T.setPermissions(I);
    },
    dispose() {
      if (!y) {
        y = !0, window.removeEventListener("message", k), T.dispose();
        try {
          g.src = "about:blank";
        } catch {
        }
        g.remove(), t.onDispose?.();
      }
    }
  };
  try {
    g.srcdoc = w;
  } catch (E) {
    throw _.dispose(), new ae("HMNG_LAUNCH", `The application page could not be created: ${hh(E)}`);
  }
  return _;
}
function id(e) {
  try {
    return e.theme ? e.theme() : "light";
  } catch {
    return "light";
  }
}
async function rm(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || !(e.packageBytes instanceof Uint8Array)) throw new ae("HMNG_BAD_REQUEST", "launchHmngApp needs package bytes.");
  if (!e.container) throw new ae("HMNG_BAD_REQUEST", "launchHmngApp needs a container element.");
  const r = await Vi(e.packageBytes), n = Xp(), i = bA(r.manifest, n, r.moduleIndex);
  if (!i.ok) throw new ae("HMNG_CAPABILITY", i.messages.join(" ") || "This application cannot run in this browser.");
  const o = vA(r.manifest.entry, n), s = await HA(r.manifest, e.sharedModules), l = {
    manifest: r.manifest,
    files: r.files,
    entry: o,
    features: n,
    signed: r.signed,
    signatureValid: r.signatureValid,
    publisher: r.publisher,
    keyId: r.keyId,
    warnings: [...r.warnings, ...i.messages],
    contentHash: r.contentHash
  }, c = yu(r.manifest.permissions, e.permissions);
  return tm(l, e, t, em(), s, c);
}
async function $A(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || typeof e.html != "string") throw new ae("HMNG_BAD_REQUEST", "launchHtmlApp needs HTML content.");
  if (!e.container) throw new ae("HMNG_BAD_REQUEST", "launchHtmlApp needs a container element.");
  const r = nd(e.htmlBasePath || "app/index.html");
  if (!r.startsWith("app/")) throw new ae("HMNG_UNSAFE_PATH", `HTML entry must be under app/: "${r}".`);
  const n = {};
  for (const [c, u] of Object.entries(e.files || {})) {
    const f = nd(c);
    f.startsWith("app/") && (n[f] = typeof u == "string" ? Hf(u) : new Uint8Array(u));
  }
  n[r] = Hf(e.html);
  const i = Xp(), o = {
    format: "hmng",
    formatVersion: 1,
    id: e.appId || "app.local.html",
    name: e.title || e.appId || "HTML Application",
    version: "0.0.0",
    entry: { html: r },
    runtimes: [
      "html",
      "css",
      "esm",
      "javascript"
    ],
    permissions: [],
    ...e.window ? { window: e.window } : {}
  }, s = {
    manifest: o,
    files: n,
    entry: {
      kind: "html",
      path: r
    },
    features: i,
    signed: !1,
    signatureValid: null,
    warnings: []
  }, l = yu(o.permissions, e.permissions);
  return tm(s, e, t, em(), {}, l);
}
async function BA(e, t) {
  return import(
    /* @vite-ignore */
    new URL(`./assets/platform/${e}.js?v=${encodeURIComponent(t)}`, document.baseURI).href
  );
}
var WA = /* @__PURE__ */ j('<div class="hmng-overlay" role="status">Loading App Studio…</div>'), UA = /* @__PURE__ */ j('<div class="hmng-error" role="alert"><b>App Studio could not start</b> <p> </p> <button type="button">Close window</button></div>'), qA = /* @__PURE__ */ j('<div class="studio-host-wrap"><div class="studio-host"></div> <!> <!></div>');
function ZA(e, t) {
  Ot(t, !0);
  let r, n = /* @__PURE__ */ W(!0), i = /* @__PURE__ */ W(""), o = null, s = !1;
  const l = /* @__PURE__ */ new Set(), c = {
    browser: "HummingWeb",
    files: "Files",
    calculator: "Calculator",
    console: "Console",
    settings: "Settings",
    about: "About",
    appstudio: "Studio"
  };
  function u(_) {
    return {
      id: _.id,
      name: _.name,
      description: _.description,
      category: _.category,
      icon: _.icon || _.iconFallback || "",
      version: _.version,
      source: _.source === "builtin" ? "builtin" : _.source,
      runtime: _.runtime,
      editable: _.runtime === "html"
    };
  }
  function f(_) {
    return /\.(png|jpe?g|webp|gif|ico|svg)$/i.test(_) ? "image" : /\.(wasm|woff2?|ttf|mp3|mp4|wav|ogg)$/i.test(_) ? "binary" : "text";
  }
  function d(_) {
    return new TextDecoder().decode(_);
  }
  function m(_, E) {
    const I = /* @__PURE__ */ new Map(), C = /* @__PURE__ */ new Map();
    return {
      app: {
        id: _,
        name: E,
        version: "preview"
      },
      permissions: [],
      storage: {
        get: (z) => I.has(z) ? I.get(z) : null,
        set: (z, B) => {
          I.set(z, B);
        },
        delete: (z) => {
          I.delete(z);
        },
        keys: () => Array.from(I.keys()),
        clear: () => {
          I.clear();
        }
      },
      files: {
        read: (z) => C.get(z) || null,
        write: (z, B) => {
          C.set(z, typeof B == "string" ? new TextEncoder().encode(B) : B);
        },
        list: (z) => Array.from(C.keys()).filter((B) => !z || B.startsWith(z)),
        remove: (z) => {
          C.delete(z);
        }
      },
      notify: (z, B) => t.controller.notify(z, B),
      download: (z, B) => t.controller.downloadBlob(z, B),
      clipboard: {
        readText: async () => navigator.clipboard?.readText ? navigator.clipboard.readText() : "",
        writeText: async (z) => {
          navigator.clipboard?.writeText && await navigator.clipboard.writeText(String(z));
        }
      },
      window: {
        setTitle: () => {
        },
        minimize: () => {
        },
        maximize: () => {
        },
        restore: () => {
        },
        close: () => {
        },
        resize: () => {
        }
      },
      openApp: (z) => t.controller.openApp(z),
      theme: () => t.controller.prefs.theme,
      onThemeChange: (z) => t.controller.onThemeChange(z),
      account: async () => null,
      messages: {
        send: () => {
        },
        subscribe: () => () => {
        }
      }
    };
  }
  function h(_) {
    let E = null, I = null, C = null, z = !1;
    const B = () => {
      if (E && (E.remove(), E = null), C) {
        try {
          C();
        } catch {
        }
        C = null;
      }
      if (I) {
        try {
          I.dispose();
        } catch {
        }
        I = null;
      }
      _.replaceChildren();
    }, Z = {
      showHtml(te) {
        if (z) return;
        B();
        const q = Ji(t.controller.prefs.theme);
        E = document.createElement("iframe"), E.className = "aw-preview-frame", E.title = "App preview", E.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups"), E.style.cssText = `display:block;width:100%;height:100%;border:0;background:${za(q)};color-scheme:${q}`;
        const ge = (ue) => {
          const xe = Ji(ue);
          if (E) {
            E.style.background = za(xe), E.style.colorScheme = xe;
            try {
              E.contentWindow?.postMessage({
                __hummingosTheme: !0,
                theme: xe
              }, "*");
            } catch {
            }
          }
        };
        E.srcdoc = SA(te, q), E.addEventListener("load", () => ge(t.controller.prefs.theme)), C = t.controller.onThemeChange(ge), _.append(E);
      },
      async showHmng(te) {
        if (!z) {
          B();
          try {
            const q = await Vi(te);
            if (z) return;
            const ge = m(q.manifest.id, q.manifest.name);
            ge.permissions = q.manifest.permissions.slice(), I = await rm({
              packageBytes: te,
              container: _,
              appId: q.manifest.id,
              title: q.manifest.name,
              permissions: q.manifest.permissions.slice(),
              host: ge,
              sharedModules: t.controller.resolveSharedModule,
              dialogMessage: (ue, xe) => t.controller.notify(ue, xe),
              onError: (ue) => console.error("[HummingOS App Studio preview] " + ue)
            }), z && (I.dispose(), I = null);
          } catch (q) {
            throw q instanceof Error ? q : new Error(String(q));
          }
        }
      },
      dispose() {
        z = !0, B(), l.delete(le);
      }
    }, le = () => Z.dispose();
    return l.add(le), Z;
  }
  const p = {
    listApps: () => t.controller.apps.map(u),
    async readAppFiles(_) {
      const E = t.controller.appFor(_);
      if (!E) return null;
      const I = u(E);
      try {
        if (E.runtime === "html") {
          const z = [];
          for (const [B, Z] of Object.entries(E.files || {})) typeof Z == "string" && z.push({
            name: B,
            kind: f(B),
            content: Z
          });
          return !z.length && typeof E.html == "string" && z.push({
            name: "index.html",
            kind: "text",
            content: E.html
          }), {
            info: I,
            files: z
          };
        }
        if (E.runtime === "hmng" && t.controller.storage?.appReadPackage) {
          const z = await t.controller.storage.appReadPackage(E.id);
          if (z) {
            const B = await Vi(new Uint8Array(await z.arrayBuffer())), Z = [];
            for (const [le, te] of Object.entries(B.files)) {
              const q = le.replace(/^app\//, ""), ge = f(q);
              Z.push(ge === "text" ? {
                name: q,
                kind: ge,
                content: d(te)
              } : {
                name: q,
                kind: ge
              });
            }
            return {
              info: I,
              files: Z
            };
          }
        }
        const C = c[E.id];
        if (C) {
          const z = await fetch(`./assets/apps/${C}/index.html?v=${encodeURIComponent(t.controller.version)}`, { cache: "no-cache" });
          if (!z.ok) return {
            info: I,
            files: []
          };
          const B = [{
            name: "index.html",
            kind: "text",
            content: await z.text()
          }], Z = E.icon || E.iconFallback || "";
          if (Z && !/^data:/i.test(Z)) {
            const le = Z.split("/").slice(-2).join("/");
            B.push({
              name: le,
              kind: "image",
              url: Z
            });
          }
          return {
            info: I,
            files: B
          };
        }
        return {
          info: I,
          files: []
        };
      } catch (C) {
        return console.warn("[HummingOS App Studio] Could not read app files", _, C), {
          info: I,
          files: []
        };
      }
    },
    async saveWebApp(_) {
      const E = await t.controller.installer.installHtml({
        id: _.id,
        name: _.name,
        description: _.description,
        category: _.category,
        icon: _.icon,
        files: _.files
      }, { source: "custom" });
      return await t.controller.refreshApps(), u(t.controller.appFor(E.id) || E);
    },
    async deleteApp(_) {
      const E = t.controller.appFor(_);
      if (!E || E.source === "builtin") throw new Error("Built-in applications cannot be removed.");
      const I = t.controller.windows.find((C) => C.appId === _ && C.id !== t.win.id);
      I && t.controller.closeWindow(I.id), await t.controller.installer.uninstall(_), await t.controller.refreshApps();
    },
    openApp(_) {
      t.controller.openApp(_);
    },
    async installHmng(_, E) {
      return t.controller.promptInstallHmng(_, E);
    },
    exportFile(_, E, I) {
      t.controller.downloadBytes(_, E, I);
    },
    createPreview: h,
    showToast(_) {
      t.controller.showToast(_);
    }
  };
  Ar(async () => {
    try {
      const _ = await BA("studio", t.controller.version);
      if (s) return;
      if (typeof _.mountAppStudio != "function") throw new Error("The App Studio module did not load correctly.");
      o = _.mountAppStudio(r, p), b(n, !1);
    } catch (_) {
      if (s) return;
      b(n, !1), b(i, _ instanceof Error ? _.message : String(_), !0), console.error("[HummingOS] App Studio could not load", _);
    }
  }), Oi(() => {
    s = !0;
    for (const _ of Array.from(l)) try {
      _();
    } catch {
    }
    l.clear();
    try {
      o?.destroy();
    } catch {
    }
    o = null;
  });
  var w = qA(), g = A(w);
  gt(g, (_) => r = _, () => r);
  var S = v(g, 2), T = (_) => {
    var E = WA();
    N(_, E);
  };
  se(S, (_) => {
    a(n) && !a(i) && _(T);
  });
  var k = v(S, 2), y = (_) => {
    var E = UA(), I = v(A(E), 2), C = D(I, !0), z = v(I, 2);
    x(E), U(() => R(C, a(i))), M("click", z, () => t.controller.closeWindow(t.win.id)), N(_, E);
  };
  se(k, (_) => {
    a(i) && _(y);
  }), x(w), N(e, w), Pt();
}
rr(["click"]);
var GA = /* @__PURE__ */ j('<div class="hmng-overlay" role="status"> </div>'), VA = /* @__PURE__ */ j('<div class="hmng-error" role="alert"><b> </b> <p> </p> <button type="button">Close window</button></div>'), KA = /* @__PURE__ */ j('<div class="hmng-app-wrap"><div class="hmng-host"></div> <!> <!></div>');
function JA(e, t) {
  Ot(t, !0);
  let r, n = /* @__PURE__ */ W(""), i = /* @__PURE__ */ W(!0), o = null, s = !1;
  const l = /* @__PURE__ */ ve(() => t.app.grantedPermissions || []);
  dr(() => {
    const p = a(l);
    try {
      o?.setPermissions(p.slice());
    } catch {
    }
  }), Ar(async () => {
    try {
      const p = t.controller.createHostBridge(t.app, a(l).slice(), t.win.id), w = (g) => {
        console.error("[HummingOS] " + t.app.name + " reported an error: " + g);
      };
      if (t.app.runtime === "hmng") {
        if (!t.controller.storage?.appReadPackage) throw new Error("Application storage is not available.");
        const g = await t.controller.storage.appReadPackage(t.app.id);
        if (!g) throw new Error("The application package is missing. Install the application again.");
        const S = new Uint8Array(await g.arrayBuffer());
        if (s) return;
        o = await rm({
          packageBytes: S,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          permissions: a(l).slice(),
          host: p,
          sharedModules: t.controller.resolveSharedModule,
          dialogMessage: (T, k) => t.controller.notify(T, k),
          onError: w
        });
      } else {
        const g = t.app.files && typeof t.app.files == "object" ? t.app.files : {}, S = String(t.app.entry || "app/index.html").replace(/^app\//, "") || "index.html", T = typeof g[S] == "string" ? g[S] : typeof t.app.html == "string" && t.app.html ? t.app.html : typeof g["index.html"] == "string" ? g["index.html"] : "";
        if (!T.trim()) throw new Error("This HTML application has no entry page.");
        const k = {};
        for (const [y, _] of Object.entries(g))
          typeof _ == "string" && (k["app/" + y.replace(/^\.?\//, "")] = _);
        if (k["app/" + S] = T, s) return;
        o = await $A({
          html: T,
          files: k,
          htmlBasePath: "app/" + S,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          window: t.app.window,
          host: p,
          dialogMessage: (y, _) => t.controller.notify(y, _),
          onError: w
        });
      }
      s ? (o?.dispose(), o = null) : b(i, !1);
    } catch (p) {
      if (s) return;
      b(i, !1), b(n, p instanceof Error ? p.message : String(p), !0), console.error("[HummingOS] " + t.app.name + " could not start", p);
    }
  }), Oi(() => {
    s = !0;
    try {
      o?.dispose();
    } catch {
    }
    o = null;
  });
  var c = KA(), u = A(c);
  gt(u, (p) => r = p, () => r);
  var f = v(u, 2), d = (p) => {
    var w = GA(), g = D(w);
    U(() => R(g, `Starting ${t.app.name ?? ""}…`)), N(p, w);
  };
  se(f, (p) => {
    a(i) && !a(n) && p(d);
  });
  var m = v(f, 2), h = (p) => {
    var w = VA(), g = A(w), S = D(g), T = v(g, 2), k = D(T, !0), y = v(T, 2);
    x(w), U(() => {
      R(S, `${t.app.name ?? ""} could not start`), R(k, a(n));
    }), M("click", y, () => t.controller.closeWindow(t.win.id)), N(p, w);
  };
  se(m, (p) => {
    a(n) && p(h);
  }), x(c), U(() => X(u, "data-hmng-host", t.app.id)), N(e, c), Pt();
}
rr(["click"]);
var YA = /* @__PURE__ */ j('<div class="os-app-missing">This application is not available.</div>');
function XA(e, t) {
  Ot(t, !0);
  let r = Qn(t, "controller", 7), n = /* @__PURE__ */ W(0);
  dr(() => {
    r().files.length, b(n, a(n) + 1);
  });
  const i = /* @__PURE__ */ new Set([
    "writeFile",
    "createFile",
    "importFile",
    "deleteFile",
    "vfsWriteBlob",
    "vfsWriteText",
    "vfsMakeDir",
    "vfsDelete"
  ]), o = (m) => new Proxy(m, { get(h, p) {
    const w = h[p];
    return typeof w != "function" ? w : i.has(String(p)) ? async (...g) => {
      const S = await w.apply(h, g);
      return r().systemFilesChanged(), S;
    } : w.bind(h);
  } }), s = {
    storage: null,
    getFiles: () => r().files.map((m) => ({
      id: m.id,
      name: m.name,
      mime: m.mime,
      size: m.size,
      updated: m.updated,
      content: m.content
    })),
    setFiles: (m) => {
      r().files = m.map((h) => ({ ...h })), r().systemFilesChanged();
    },
    get apps() {
      return r().apps.map((m) => ({
        id: m.id,
        name: m.name
      }));
    },
    bootLog: r().bootLog,
    mode: r().mode,
    openApp: (m) => r().openApp(m),
    minimizeSelf: () => r().minimizeWindow(t.win.id),
    showToast: (m) => r().showToast(m),
    getTheme: () => r().prefs.theme,
    read: (m, h) => r().readLocal(m, h),
    write: (m, h) => r().writeLocal(m, h),
    download: (m, h) => r().downloadBlob(m, new Blob([h], { type: "text/plain;charset=utf-8" }))
  };
  dr(() => {
    const m = r().storage;
    m && typeof m.readFile == "function" && (s.storage = o(m));
  });
  var l = Xr(), c = Tt(l), u = (m) => {
    var h = Xr(), p = Tt(h), w = (I) => {
      GS(I, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, g = (I) => {
      Ax(I, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, S = (I) => {
      Nx(I, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, T = (I) => {
      Dx(I, {});
    }, k = (I) => {
      var C = Xr(), z = Tt(C);
      ch(z, () => t.win.id, (B) => {
        Kx(B, { get api() {
          return s;
        } });
      }), N(I, C);
    }, y = (I) => {
      v2(I, { get controller() {
        return r();
      } });
    }, _ = (I) => {
      lA(I, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, E = (I) => {
      ZA(I, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    };
    se(p, (I) => {
      t.app.component === "browser" ? I(w) : t.app.component === "files" ? I(g, 1) : t.app.component === "editor" ? I(S, 2) : t.app.component === "calculator" ? I(T, 3) : t.app.component === "console" ? I(k, 4) : t.app.component === "settings" ? I(y, 5) : t.app.component === "games" ? I(_, 6) : t.app.component === "studio" && I(E, 7);
    }), N(m, h);
  }, f = (m) => {
    JA(m, {
      get controller() {
        return r();
      },
      get win() {
        return t.win;
      },
      get app() {
        return t.app;
      }
    });
  }, d = (m) => {
    var h = YA();
    N(m, h);
  };
  se(c, (m) => {
    t.app?.runtime === "builtin" ? m(u) : t.app ? m(f, 1) : m(d, -1);
  }), N(e, l), Pt();
}
var QA = /* @__PURE__ */ j('<span class="os-window-app-icon"><!></span>'), eI = /* @__PURE__ */ j('<section role="dialog"><header class="os-window-titlebar"><div class="os-window-caption"><!> <strong> </strong></div> <div class="os-window-controls"><button type="button" data-window-action="minimize" title="Minimize" aria-label="Minimize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5h8" stroke="currentColor" stroke-width="1.4"></path></svg></button> <button type="button" data-window-action="maximize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.4"></rect></svg></button> <button type="button" data-window-action="close" class="close" title="Close" aria-label="Close"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.4"></path></svg></button></div></header> <div class="os-window-body"><!></div></section>');
function tI(e, t) {
  Ot(t, !0);
  const r = /* @__PURE__ */ ve(() => t.controller.appFor(t.win.appId));
  let n, i = /* @__PURE__ */ W(!1), o = null, s = {
    width: t.win.width,
    height: t.win.height
  };
  function l(I) {
    if (I.button !== 0 || t.win.maximized) return;
    const C = I.target;
    if (C.closest("button") || C.closest(".humming-browser-tab") || C.closest(".humming-browser-tabbar")) return;
    t.controller.focusWindow(t.win.id);
    const z = I.currentTarget, B = {
      x: I.clientX,
      y: I.clientY,
      left: t.win.left,
      top: t.win.top
    };
    b(i, !0);
    try {
      z.setPointerCapture(I.pointerId);
    } catch {
    }
    const Z = (te) => {
      if (te.pointerId !== I.pointerId) return;
      const q = t.controller.uiScale || 1;
      t.controller.moveWindow(t.win.id, B.left + (te.clientX - B.x) / q, B.top + (te.clientY - B.y) / q);
    }, le = (te) => {
      te.pointerId === I.pointerId && (b(i, !1), z.removeEventListener("pointermove", Z), z.removeEventListener("pointerup", le), z.removeEventListener("pointercancel", le));
    };
    z.addEventListener("pointermove", Z), z.addEventListener("pointerup", le), z.addEventListener("pointercancel", le);
  }
  function c() {
    typeof ResizeObserver > "u" || !n || (o = new ResizeObserver(() => {
      if (!n || t.win.maximized) return;
      const I = n.getBoundingClientRect(), C = t.controller.uiScale || 1, z = Math.round(I.width / C), B = Math.round(I.height / C);
      Math.abs(z - t.win.width) < 2 && Math.abs(B - t.win.height) < 2 || z === s.width && B === s.height || (s = {
        width: z,
        height: B
      }, t.controller.resizeWindow(t.win.id, z, B));
    }), o.observe(n));
  }
  dr(() => {
    n && !o && c();
  }), Oi(() => {
    o?.disconnect(), o = null;
  });
  var u = eI();
  let f;
  var d = A(u), m = A(d), h = A(m), p = (I) => {
    var C = QA(), z = A(C);
    to(z, {
      get app() {
        return a(r);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), x(C), U(() => X(C, "data-app-icon", t.win.appId)), N(I, C);
  };
  se(h, (I) => {
    a(r) && I(p);
  });
  var w = v(h, 2), g = D(w, !0);
  x(m);
  var S = v(m, 2), T = A(S), k = v(T, 2), y = v(k, 2);
  x(S), x(d);
  var _ = v(d, 2), E = A(_);
  XA(E, {
    get controller() {
      return t.controller;
    },
    get win() {
      return t.win;
    },
    get app() {
      return a(r);
    }
  }), x(_), x(u), gt(u, (I) => n = I, () => n), U((I) => {
    f = Ge(u, 1, "os-window", null, f, {
      maximized: t.win.maximized,
      minimized: t.win.minimized,
      dragging: a(i)
    }), X(u, "data-app", t.win.appId), X(u, "data-window", t.win.id), X(u, "aria-label", t.win.title), Yn(u, I), R(g, t.win.title), X(k, "title", t.win.maximized ? "Restore" : "Maximize"), X(k, "aria-label", t.win.maximized ? "Restore" : "Maximize"), X(_, "id", `body-${t.win.id}`);
  }, [() => `left:${t.win.left}px;top:${t.win.top}px;width:${t.win.width}px;height:${t.win.height}px;z-index:${t.win.z};min-width:${Math.min(t.win.width, Math.max(290, a(r)?.window.minWidth || 0))}px;min-height:${Math.min(t.win.height, Math.max(210, a(r)?.window.minHeight || 0))}px`]), M("pointerdown", u, () => t.controller.focusWindow(t.win.id)), M("pointerdown", d, l), M("dblclick", d, (I) => {
    I.target.closest("button,.humming-browser-tab,.humming-browser-tabbar") || t.controller.toggleMaximize(t.win.id);
  }), M("click", T, (I) => {
    I.stopPropagation(), t.controller.minimizeWindow(t.win.id);
  }), M("click", k, (I) => {
    I.stopPropagation(), t.controller.toggleMaximize(t.win.id);
  }), M("click", y, (I) => {
    I.stopPropagation(), t.controller.closeWindow(t.win.id);
  }), N(e, u), Pt();
}
rr([
  "pointerdown",
  "dblclick",
  "click"
]);
var yc = 0;
function nm() {
  return performance.now() - yc >= 400 ? !1 : (yc = 0, !0);
}
function od(e, t, r) {
  const n = document.querySelector(".os-taskbar")?.getBoundingClientRect();
  if (n && e >= n.left - 8 && e <= n.right + 8 && t >= n.top - 10 && t <= n.bottom + 8) return "taskbar";
  const i = document.querySelector("#os-workspace")?.getBoundingClientRect();
  if (i && e >= i.left && e <= i.right && t >= i.top && t <= i.bottom) {
    if (r === "launcher") {
      const o = document.querySelector("#os-launcher")?.getBoundingClientRect();
      if (o && e >= o.left && e <= o.right && t >= o.top && t <= o.bottom) return "none";
    }
    return "desktop";
  }
  return "none";
}
function im(e, t, r) {
  const n = document.querySelector("#os-workspace")?.getBoundingClientRect(), i = e.uiScale || 1, o = n ? n.left : 0, s = n ? n.top : 0;
  return Ki((t - o) / i - 70 / 2, (r - s) / i - 76 / 2, 70, 76);
}
function om(e, t, r, n) {
  if (e.button !== 0) return;
  const i = e.clientX, o = e.clientY, s = e.pointerId;
  let l = null, c = !1;
  function u(p) {
    document.querySelector(".os-taskbar")?.classList.toggle("os-app-drop-target", p && n.source === "launcher");
  }
  function f(p) {
    if (p.pointerId !== s || !c && Math.hypot(p.clientX - i, p.clientY - o) < 6) return;
    if (!c) {
      c = !0;
      const g = Ea(t, r.prefs.hummingbirdIcons) || _p(t);
      l = document.createElement("div"), l.className = "os-app-drag-ghost";
      const S = document.createElement("img");
      S.src = g, S.alt = "", S.draggable = !1, l.append(S), document.body.append(l);
    }
    p.preventDefault(), l && (l.style.left = p.clientX + "px", l.style.top = p.clientY + "px");
    const w = od(p.clientX, p.clientY, n.source);
    u(w === "taskbar"), n.onMove?.(w, p.clientX, p.clientY);
  }
  function d(p, w) {
    p.pointerId === s && (window.removeEventListener("pointermove", f, !0), window.removeEventListener("pointerup", m, !0), window.removeEventListener("pointercancel", h, !0), c && (yc = performance.now(), u(!1), l?.remove(), l = null, w || n.onDrop?.(od(p.clientX, p.clientY, n.source), p.clientX, p.clientY)));
  }
  function m(p) {
    d(p, !1);
  }
  function h(p) {
    d(p, !0);
  }
  window.addEventListener("pointermove", f, !0), window.addEventListener("pointerup", m, !0), window.addEventListener("pointercancel", h, !0);
}
var rI = /* @__PURE__ */ j('<img alt=""/>'), nI = /* @__PURE__ */ j('<button type="button"><span> </span><b> </b></button>'), iI = /* @__PURE__ */ j('<button class="os-launch-item" type="button"><span class="os-app-icon"><!></span> <b> </b></button>'), oI = /* @__PURE__ */ j('<p class="os-no-results"> </p>'), sI = /* @__PURE__ */ j('<button type="button" data-action="logout" class="os-logout-button" title="Lock the desktop">Lock</button>'), aI = /* @__PURE__ */ j('<section class="os-launcher" id="os-launcher" role="dialog" aria-label="Applications"><div class="os-menu-header"><button class="os-launch-user" id="os-user-button" type="button"><span class="os-user-avatar" id="os-user-avatar"><!></span> <span id="os-user-name"> </span></button> <label class="os-launch-search"><input type="search" id="os-launch-search" placeholder="Search..." autocomplete="off" spellcheck="false"/></label> <button class="os-menu-close" type="button" aria-label="Close">×</button></div> <div class="os-menu-content"><aside class="os-launch-categories" id="os-launch-categories"></aside> <div class="os-launch-main"><div class="os-launch-section-heading" id="os-launch-section-heading"> </div> <div class="os-launch-grid" id="os-launch-grid"><!></div></div></div> <div class="os-launch-footer"><button type="button" class="os-launch-brand" aria-label="About HummingOS" title="About HummingOS"><img src="./assets/humming.png" alt=""/></button> <div class="os-launch-footer-actions"><!> <button type="button" data-action="startup">Startup</button></div></div></section>');
function lI(e, t) {
  Ot(t, !0);
  let r = Qn(t, "controller", 7), n, i;
  const o = /* @__PURE__ */ ve(() => {
    const ee = r().launcherQuery.trim().toLowerCase();
    return r().apps.filter((ie) => ee ? `${ie.name} ${ie.description} ${ie.category}`.toLowerCase().includes(ee) : r().launcherCategory === "Favorites" ? ie.favorite : r().launcherCategory === "All Applications" || ie.category === r().launcherCategory);
  }), s = /* @__PURE__ */ ve(() => r().launcherQuery.trim() ? "Search Results" : r().launcherCategory);
  function l() {
    requestAnimationFrame(() => {
      if (!r().launcherOpen || !n) return;
      n.focus({ preventScroll: !0 });
      const ee = n.value.length;
      try {
        n.setSelectionRange(ee, ee);
      } catch {
      }
    });
  }
  function c(ee) {
    r().launcherCategory = ee, r().launcherQuery = "", l();
  }
  function u(ee, ie) {
    if (ee.button === 0) {
      try {
        ee.currentTarget.setPointerCapture(ee.pointerId);
      } catch {
      }
      om(ee, ie, r(), {
        source: "launcher",
        onDrop: (Ee, fe, Se) => {
          Ee === "taskbar" ? (r().pinApp(ie.id), r().toggleLauncher(!1), r().showToast(ie.name + " added to taskbar")) : Ee === "desktop" && (r().addDesktopApp(ie.id, im(r(), fe, Se)), r().toggleLauncher(!1), r().showToast(ie.name + " added to desktop"));
        }
      });
    }
  }
  function f(ee) {
    nm() || r().openApp(ee.id);
  }
  dr(() => {
    r().launcherOpen && l();
  });
  var d = aI(), m = A(d), h = A(m), p = A(h), w = A(p), g = (ee) => {
    var ie = rI();
    U(() => X(ie, "src", r().avatar)), N(ee, ie);
  }, S = (ee) => {
    var ie = fn();
    U((Ee) => R(ie, Ee), [() => (r().activeAccount?.name || "S").charAt(0).toUpperCase()]), N(ee, ie);
  };
  se(w, (ee) => {
    r().avatar ? ee(g) : ee(S, -1);
  }), x(p);
  var T = v(p, 2), k = D(T, !0);
  x(h);
  var y = v(h, 2), _ = A(y);
  Ze(_), gt(_, (ee) => n = ee, () => n), x(y);
  var E = v(y, 2);
  x(m);
  var I = v(m, 2), C = A(I);
  et(C, 21, () => ES, (ee) => ee.id, (ee, ie) => {
    var Ee = nI();
    let fe;
    var Se = A(Ee), Pe = D(Se, !0), Re = v(Se), Ue = D(Re, !0);
    x(Ee), U((Le) => {
      X(Ee, "data-launch-category", a(ie).id), fe = Ge(Ee, 1, "", null, fe, { active: Le }), R(Pe, a(ie).icon), R(Ue, a(ie).label);
    }, [() => !r().launcherQuery.trim() && r().launcherCategory === a(ie).id]), M("click", Ee, () => c(a(ie).id)), N(ee, Ee);
  }), x(C);
  var z = v(C, 2), B = A(z), Z = D(B, !0), le = v(B, 2), te = A(le), q = (ee) => {
    var ie = Xr(), Ee = Tt(ie);
    et(Ee, 17, () => a(o), (fe) => fe.id, (fe, Se) => {
      var Pe = iI(), Re = A(Pe), Ue = A(Re);
      to(Ue, {
        get app() {
          return a(Se);
        },
        get hummingbird() {
          return r().prefs.hummingbirdIcons;
        }
      }), x(Re);
      var Le = v(Re, 2), at = D(Le, !0);
      x(Pe), U(() => {
        X(Pe, "data-launch-app", a(Se).id), X(Re, "data-app-icon", a(Se).id), R(at, a(Se).name);
      }), M("pointerdown", Pe, (Fe) => u(Fe, a(Se))), M("click", Pe, () => f(a(Se))), N(fe, Pe);
    }), N(ee, ie);
  }, ge = (ee) => {
    var ie = oI(), Ee = D(ie, !0);
    U((fe) => R(Ee, fe), [() => r().launcherQuery.trim() ? "No applications match your search." : "No applications in this category yet."]), N(ee, ie);
  };
  se(te, (ee) => {
    a(o).length ? ee(q) : ee(ge, -1);
  }), x(le), x(z), x(I);
  var ue = v(I, 2), xe = A(ue), Oe = v(xe, 2), Ne = A(Oe), $ = (ee) => {
    var ie = sI();
    M("click", ie, () => r().logout()), N(ee, ie);
  };
  se(Ne, (ee) => {
    r().activeAccount && ee($);
  });
  var me = v(Ne, 2);
  x(Oe), x(ue), x(d), gt(d, (ee) => i = ee, () => i), U(() => {
    X(h, "title", r().activeAccount ? "Signed in as " + r().activeAccount.name : "Sign in"), R(k, r().activeAccount?.name || "Sign in"), R(Z, a(s));
  }), M("click", h, () => r().openSignInPrompt()), gr(_, () => r().launcherQuery, (ee) => r().launcherQuery = ee), M("click", E, () => r().toggleLauncher(!1)), M("click", xe, () => {
    r().toggleLauncher(!1), r().openAbout();
  }), M("click", me, () => r().returnToStartup()), N(e, d), Pt();
}
rr(["click", "pointerdown"]);
var sd = /* @__PURE__ */ j("<span> </span>"), cI = /* @__PURE__ */ j('<span class="blank"></span>'), uI = /* @__PURE__ */ j('<section class="os-quick-panel" id="os-quick" role="dialog" aria-label="Quick settings"><div class="os-panel-heading"><strong>Quick settings</strong> <small> </small></div> <div class="os-quick-clock"><span class="os-quick-time"> </span> <span class="os-quick-date"> </span></div> <div class="os-quick-grid"><button type="button"><span>◐</span><b>Appearance</b></button> <button type="button"><span>▧</span><b>Settings</b></button> <button type="button"><span>▣</span><b>Browser</b></button> <button type="button"><span>&gt;_</span><b>Console</b></button></div> <div class="os-quick-section"><b>Calendar</b> <div class="os-quick-calendar"><div class="os-quick-calendar-head"><span> </span></div> <div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div> <div class="os-quick-section"><b>Network</b> <dl class="os-quick-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>State</dt><dd> </dd></div></dl></div></section>');
function fI(e, t) {
  Ot(t, !0);
  let r = /* @__PURE__ */ W(je(/* @__PURE__ */ new Date())), n = null;
  Ar(() => (b(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
    b(r, /* @__PURE__ */ new Date(), !0);
  }, 1e3), () => {
    n && clearInterval(n);
  }));
  const i = [
    "Mo",
    "Tu",
    "We",
    "Th",
    "Fr",
    "Sa",
    "Su"
  ], o = /* @__PURE__ */ ve(() => a(r).toLocaleDateString(void 0, {
    month: "long",
    year: "numeric"
  })), s = /* @__PURE__ */ ve(() => {
    const Fe = a(r).getFullYear(), We = a(r).getMonth(), pt = (new Date(Fe, We, 1).getDay() + 6) % 7, lt = new Date(Fe, We + 1, 0).getDate(), ct = [];
    for (let ce = 0; ce < pt; ce++) ct.push(null);
    for (let ce = 1; ce <= lt; ce++) ct.push(ce);
    for (; ct.length % 7; ) ct.push(null);
    return ct;
  }), l = /* @__PURE__ */ ve(() => a(r).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long"
  })), c = /* @__PURE__ */ ve(() => a(r).getDate()), u = /* @__PURE__ */ ve(() => t.controller.clock.time || a(r).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit"
  }));
  var f = uI(), d = A(f), m = v(A(d), 2), h = D(m, !0);
  x(d);
  var p = v(d, 2), w = A(p), g = D(w, !0), S = v(w, 2), T = D(S, !0);
  x(p);
  var k = v(p, 2), y = A(k), _ = v(y, 2), E = v(_, 2), I = v(E, 2);
  x(k);
  var C = v(k, 2), z = v(A(C), 2), B = A(z), Z = A(B), le = D(Z, !0);
  x(B);
  var te = v(B, 2);
  et(te, 21, () => i, mo, (Fe, We) => {
    var pt = sd(), lt = D(pt, !0);
    U(() => R(lt, a(We))), N(Fe, pt);
  }), x(te);
  var q = v(te, 2);
  et(q, 21, () => a(s), mo, (Fe, We) => {
    var pt = Xr(), lt = Tt(pt), ct = (ke) => {
      var Me = cI();
      N(ke, Me);
    }, ce = (ke) => {
      var Me = sd(), Dt = D(Me, !0);
      U(() => {
        Ge(Me, 1, Sr(a(We) === a(c) ? "today" : "")), R(Dt, a(We));
      }), N(ke, Me);
    };
    se(lt, (ke) => {
      a(We) === null ? ke(ct) : ke(ce, -1);
    }), N(Fe, pt);
  }), x(q), x(z), x(C);
  var ge = v(C, 2), ue = v(A(ge), 2), xe = A(ue), Oe = v(A(xe)), Ne = D(Oe);
  x(xe);
  var $ = v(xe, 2), me = v(A($)), ee = D(me, !0);
  x($);
  var ie = v($, 2), Ee = v(A(ie)), fe = D(Ee, !0);
  x(ie);
  var Se = v(ie, 2), Pe = v(A(Se)), Re = D(Pe, !0);
  x(Se);
  var Ue = v(Se, 2), Le = v(A(Ue)), at = D(Le, !0);
  x(Ue), x(ue), x(ge), x(f), U(() => {
    R(h, t.controller.clock.date), R(g, a(u)), R(T, a(l)), R(le, a(o)), R(Ne, `${t.controller.networkInfo.protocol ?? ""}${t.controller.networkInfo.secure ? " (secure)" : ""}`), R(ee, t.controller.networkInfo.host || "Local file"), R(fe, t.controller.networkInfo.proxy), R(Re, t.controller.networkInfo.webSocket), R(at, t.controller.networkInfo.online ? "Online" : "Offline");
  }), M("click", y, () => t.controller.toggleTheme()), M("click", _, () => t.controller.openApp("settings")), M("click", E, () => t.controller.openApp("browser")), M("click", I, () => t.controller.openApp("console")), N(e, f), Pt();
}
rr(["click"]);
var ad = /* @__PURE__ */ j("<span> </span>"), dI = /* @__PURE__ */ j('<span class="blank"></span>'), hI = /* @__PURE__ */ j('<section class="os-quick-panel os-date-panel" id="os-date" role="dialog" aria-label="Date"><div class="os-panel-heading"><strong>Date</strong> <small> </small></div> <div class="os-date-full"> </div> <div class="os-quick-section"><b> </b> <div class="os-quick-calendar"><div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div></section>');
function pI(e, t) {
  Ot(t, !0);
  let r = /* @__PURE__ */ W(je(/* @__PURE__ */ new Date())), n = null;
  Ar(() => (b(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
    b(r, /* @__PURE__ */ new Date(), !0);
  }, 3e4), () => {
    n && clearInterval(n);
  }));
  const i = [
    "Mo",
    "Tu",
    "We",
    "Th",
    "Fr",
    "Sa",
    "Su"
  ], o = /* @__PURE__ */ ve(() => a(r).toLocaleDateString(void 0, {
    month: "long",
    year: "numeric"
  })), s = /* @__PURE__ */ ve(() => a(r).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  })), l = /* @__PURE__ */ ve(() => a(r).getDate()), c = /* @__PURE__ */ ve(() => {
    const _ = a(r).getFullYear(), E = a(r).getMonth(), I = (new Date(_, E, 1).getDay() + 6) % 7, C = new Date(_, E + 1, 0).getDate(), z = [];
    for (let B = 0; B < I; B++) z.push(null);
    for (let B = 1; B <= C; B++) z.push(B);
    for (; z.length % 7; ) z.push(null);
    return z;
  });
  var u = hI(), f = A(u), d = v(A(f), 2), m = D(d, !0);
  x(f);
  var h = v(f, 2), p = D(h, !0), w = v(h, 2), g = A(w), S = D(g, !0), T = v(g, 2), k = A(T);
  et(k, 21, () => i, mo, (_, E) => {
    var I = ad(), C = D(I, !0);
    U(() => R(C, a(E))), N(_, I);
  }), x(k);
  var y = v(k, 2);
  et(y, 21, () => a(c), mo, (_, E) => {
    var I = Xr(), C = Tt(I), z = (Z) => {
      var le = dI();
      N(Z, le);
    }, B = (Z) => {
      var le = ad(), te = D(le, !0);
      U(() => {
        Ge(le, 1, Sr(a(E) === a(l) ? "today" : "")), R(te, a(E));
      }), N(Z, le);
    };
    se(C, (Z) => {
      a(E) === null ? Z(z) : Z(B, -1);
    }), N(_, I);
  }), x(y), x(T), x(w), x(u), U(() => {
    R(m, t.controller.clock.time), R(p, a(s)), R(S, a(o));
  }), N(e, u), Pt();
}
var mI = /* @__PURE__ */ j('<div aria-hidden="true"><canvas></canvas></div>');
function vI(e, t) {
  Ot(t, !0);
  let r = Qn(t, "active", 3, !0), n = /* @__PURE__ */ W(void 0), i = null, o = 0, s = !1;
  const l = "hummingos-flurry-script", c = "./assets/wallpapers/flurry/flurry-background.js?v=20261222-flurry-2";
  function u() {
    const g = window.HBFlurryRenderer;
    return typeof g == "function" ? g : null;
  }
  function f() {
    return new Promise((g) => {
      const S = document.getElementById(l);
      if (S) {
        if (S.dataset.loaded === "true" || u()) {
          g();
          return;
        }
        S.addEventListener("load", () => g(), { once: !0 }), S.addEventListener("error", () => g(), { once: !0 });
        return;
      }
      const T = document.createElement("script");
      T.id = l, T.src = c, T.async = !0, T.addEventListener("load", () => {
        T.dataset.loaded = "true", g();
      }, { once: !0 }), T.addEventListener("error", () => g(), { once: !0 }), document.head.appendChild(T);
    });
  }
  function d() {
    o += 1;
    const g = i;
    if (i = null, g) try {
      g();
    } catch {
    }
  }
  async function m() {
    d();
    const g = o;
    if (await f(), g !== o || !r() || s || !a(n)) return;
    const S = a(n), T = u();
    if (!T) return;
    const k = (y) => {
      y.preventDefault(), g === o && (i = null);
    };
    S.addEventListener("webglcontextlost", k);
    try {
      const y = T(S);
      typeof y == "function" ? i = () => {
        S.removeEventListener("webglcontextlost", k), y();
      } : S.removeEventListener("webglcontextlost", k);
    } catch (y) {
      console.warn("[HummingOS] Flurry WebGL could not start.", y), S.removeEventListener("webglcontextlost", k);
    }
  }
  dr(() => {
    if (!r()) {
      d();
      return;
    }
    return m(), () => {
      d();
    };
  }), Oi(() => {
    s = !0, d();
  });
  var h = mI();
  let p;
  var w = A(h);
  gt(w, (g) => b(n, g), () => a(n)), x(h), U(() => p = Ge(h, 1, "os-flurry", null, p, { "is-static": !r() })), N(e, h), Pt();
}
var gI = /* @__PURE__ */ j('<div class="os-context-title"> </div> <button type="button" role="menuitem">Open app</button> <button type="button" role="menuitem">Open app in fullscreen</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Move left</button> <button type="button" role="menuitem">Move right</button> <button type="button" role="menuitem">Refresh</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Remove from taskbar</button> <button type="button" role="menuitem" class="os-context-danger">Move to trash</button>', 1), wI = /* @__PURE__ */ j('<button type="button" role="menuitem">Arrange icons to top</button> <button type="button" role="menuitem">Arrange icons to left</button> <button type="button" role="menuitem">Arrange icons to right</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Change wallpaper</button> <button type="button" role="menuitem">Refresh desktop</button>', 1), bI = /* @__PURE__ */ j('<section class="os-context-menu" id="os-context" role="menu"><!></section>');
function _I(e, t) {
  Ot(t, !0);
  let r, n = /* @__PURE__ */ W(0), i = /* @__PURE__ */ W(0);
  const o = /* @__PURE__ */ ve(() => t.controller.contextMenu), s = /* @__PURE__ */ ve(() => a(o).appId ? t.controller.appFor(a(o).appId) : void 0), l = /* @__PURE__ */ ve(() => !!(a(o).appId && t.controller.prefs.pinnedAppIds.includes(a(o).appId)));
  function c(k) {
    const y = t.controller.desktopIconIds;
    t.controller.saveIconPositions(Dp(y, k)), t.controller.closePanels();
  }
  function u(k) {
    const y = a(o).appId;
    if (!y) return !1;
    if (a(o).source === "desktop") {
      const I = t.controller.prefs.desktopAppIds.indexOf(y), C = I + k;
      return I >= 0 && C >= 0 && C < t.controller.prefs.desktopAppIds.length;
    }
    if (a(l)) {
      const I = t.controller.prefs.pinnedAppIds.indexOf(y), C = I + k;
      return I >= 0 && C >= 0 && C < t.controller.prefs.pinnedAppIds.length;
    }
    const _ = t.controller.windows.findIndex((I) => I.id === a(o).windowId || I.appId === y), E = _ + k;
    return _ >= 0 && E >= 0 && E < t.controller.windows.length;
  }
  function f(k) {
    const y = a(o).appId;
    y && t.controller.moveAppIcon(y, a(o).source || "desktop", k, a(o).windowId || "");
  }
  function d() {
    const k = a(o).appId;
    k && (t.controller.unpinApp(k), t.controller.closePanels(), t.controller.showToast((a(s)?.name || "App") + " removed from taskbar"));
  }
  function m() {
    t.controller.closePanels(), t.controller.refreshDesktopItems(), t.controller.showToast("Refreshed");
  }
  function h() {
    a(o).appId && t.controller.openApp(a(o).appId);
  }
  function p() {
    a(o).appId && t.controller.openAppFullscreen(a(o).appId);
  }
  Ar(() => {
    const k = rl(), y = r?.offsetWidth || 210, _ = r?.offsetHeight || 260;
    b(n, Math.round(Math.max(6, Math.min(a(o).x, k.width - y - 6))), !0), b(i, Math.round(Math.max(6, Math.min(a(o).y, k.height - _ - 6))), !0);
  });
  var w = bI(), g = A(w), S = (k) => {
    var y = gI(), _ = Tt(y), E = D(_, !0), I = v(_, 2), C = v(I, 2), z = v(C, 4), B = v(z, 2), Z = v(B, 2), le = v(Z, 4), te = v(le, 2);
    U((q, ge) => {
      R(E, a(s).name), z.disabled = q, B.disabled = ge, le.disabled = !a(l);
    }, [() => !u(-1), () => !u(1)]), M("click", I, h), M("click", C, p), M("click", z, () => f(-1)), M("click", B, () => f(1)), M("click", Z, m), M("click", le, d), M("click", te, () => t.controller.moveAppToTrash(a(o).appId)), N(k, y);
  }, T = (k) => {
    var y = wI(), _ = Tt(y), E = v(_, 2), I = v(E, 2), C = v(I, 4), z = v(C, 2);
    M("click", _, () => c("top")), M("click", E, () => c("left")), M("click", I, () => c("right")), M("click", C, () => {
      t.controller.closePanels(), t.controller.openApp("settings");
    }), M("click", z, m), N(k, y);
  };
  se(g, (k) => {
    a(o).appId && a(s) ? k(S) : k(T, -1);
  }), x(w), gt(w, (k) => r = k, () => r), U(() => Yn(w, `left:${a(n)}px;top:${a(i)}px`)), N(e, w), Pt();
}
rr(["click"]);
var yI = /* @__PURE__ */ j('<button type="button"><span class="os-pinned-icon"><!></span></button>'), kI = /* @__PURE__ */ j('<span class="os-task-icon"><!></span>'), SI = /* @__PURE__ */ j('<button type="button"><!> <small> </small></button>'), xI = /* @__PURE__ */ j('<nav class="os-taskbar" aria-label="Home taskbar"><button class="os-start-button" type="button" aria-label="Applications"><img src="./assets/humming.png" alt=""/></button> <span class="os-task-separator"></span> <div class="os-pinned-apps"></div> <span class="os-task-separator"></span> <div class="os-running-apps" id="os-running-apps"></div> <div class="os-tray"><button type="button" class="os-tray-theme" title="Switch theme" aria-label="Switch theme" data-theme-toggle=""> </button> <button type="button" class="os-tray-date" title="Show date" aria-label="Show date" data-date-toggle=""> </button> <button type="button" class="os-tray-clock" title="Quick settings and clock" aria-label="Quick settings and clock" data-quick-toggle=""><strong> </strong></button></div></nav>');
function AI(e, t) {
  Ot(t, !0);
  const r = /* @__PURE__ */ ve(() => zp.find((k) => k.id === t.controller.prefs.theme)?.label || t.controller.prefs.theme);
  function n(k, y) {
    const _ = Array.from(document.querySelectorAll(".os-pinned-apps button[data-open-app]")).filter((z) => z.dataset.openApp !== k);
    let E = _.findIndex((z) => {
      const B = z.getBoundingClientRect();
      return y < B.left + B.width / 2;
    });
    E < 0 && (E = _.length);
    const I = t.controller.prefs.pinnedAppIds.filter((z) => z !== k), C = [
      ...I.slice(0, E),
      k,
      ...I.slice(E)
    ];
    t.controller.reorderPinnedApps(C, !1);
  }
  function i(k, y) {
    if (k.button === 0) {
      try {
        k.currentTarget.setPointerCapture(k.pointerId);
      } catch {
      }
      om(k, y, t.controller, {
        source: "taskbar",
        onMove: (_, E, I) => {
          const C = document.querySelector(".os-taskbar")?.getBoundingClientRect();
          C && I >= C.top - 16 && I <= C.bottom + 10 && n(y.id, E);
        },
        onDrop: (_, E, I) => {
          t.controller.reorderPinnedApps(t.controller.prefs.pinnedAppIds, !0), _ === "desktop" && (t.controller.addDesktopApp(y.id, im(t.controller, E, I)), t.controller.showToast(y.name + " added to desktop"));
        }
      });
    }
  }
  function o(k) {
    nm() || t.controller.openApp(k.id);
  }
  function s(k, y, _ = "") {
    k.preventDefault(), k.stopPropagation();
    const E = document.querySelector("#os-workspace")?.getBoundingClientRect(), I = t.controller.uiScale || 1;
    t.controller.openIconContextMenu(y, "taskbar", E ? (k.clientX - E.left) / I : k.clientX, E ? (k.clientY - E.top) / I : k.clientY, _);
  }
  var l = xI(), c = A(l), u = v(c, 4);
  et(u, 21, () => t.controller.pinnedApps, (k) => k.id, (k, y) => {
    var _ = yI(), E = A(_), I = A(E);
    to(I, {
      get app() {
        return a(y);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), x(E), x(_), U(() => {
      X(_, "data-open-app", a(y).id), X(_, "title", a(y).name), X(_, "aria-label", a(y).name), X(E, "data-app-icon", a(y).id);
    }), M("pointerdown", _, (C) => i(C, a(y))), M("click", _, () => o(a(y))), M("contextmenu", _, (C) => s(C, a(y).id)), N(k, _);
  }), x(u);
  var f = v(u, 4);
  et(f, 21, () => t.controller.windows, (k) => k.id, (k, y) => {
    const _ = /* @__PURE__ */ ve(() => t.controller.appFor(a(y).appId));
    var E = SI();
    let I;
    var C = A(E), z = (le) => {
      var te = kI(), q = A(te);
      to(q, {
        get app() {
          return a(_);
        },
        get hummingbird() {
          return t.controller.prefs.hummingbirdIcons;
        }
      }), x(te), U(() => X(te, "data-app-icon", a(y).appId)), N(le, te);
    };
    se(C, (le) => {
      a(_) && le(z);
    });
    var B = v(C, 2), Z = D(B, !0);
    x(E), U(() => {
      I = Ge(E, 1, "os-running-item", null, I, {
        active: a(y).id === t.controller.focusedId,
        minimized: a(y).minimized
      }), X(E, "data-task-window", a(y).id), X(E, "title", a(y).title), R(Z, a(y).title);
    }), M("click", E, () => t.controller.toggleTaskbarWindow(a(y).id)), M("contextmenu", E, (le) => s(le, a(y).appId, a(y).id)), N(k, E);
  }), x(f);
  var d = v(f, 2), m = A(d), h = D(m, !0), p = v(m, 2), w = D(p, !0), g = v(p, 2), S = A(g), T = D(S, !0);
  x(g), x(d), x(l), U((k) => {
    X(l, "data-mode", t.controller.prefs.taskbarMode), X(l, "data-liquid", k), R(h, a(r)), R(w, t.controller.clock.date), R(T, t.controller.clock.time);
  }, [() => String(t.controller.prefs.taskbarLiquidGlass)]), M("click", c, () => t.controller.toggleLauncher()), M("click", m, () => t.controller.toggleTheme()), M("click", p, () => t.controller.toggleDate()), M("click", g, () => t.controller.toggleQuick()), N(e, l), Pt();
}
rr([
  "click",
  "pointerdown",
  "contextmenu"
]);
var ld = /* @__PURE__ */ j('<img alt=""/>'), II = /* @__PURE__ */ j('<button type="button"><span class="os-lock-account-avatar"><!></span> <b> </b></button>'), EI = /* @__PURE__ */ j('<div class="os-lock-accounts" aria-label="Saved accounts"><!> <button type="button" class="os-lock-account os-lock-account-other" title="Sign in with another name"><span class="os-lock-account-avatar">＋</span> <b>Other user</b></button></div>'), TI = /* @__PURE__ */ j("<small> </small>"), OI = /* @__PURE__ */ j('<label class="os-lock-field"><span>Confirm password</span> <input id="os-lock-password-confirm" type="password" maxlength="80" autocomplete="new-password"/></label> <label class="os-lock-field"><span>Password hint <small>optional</small></span> <input id="os-lock-password-hint" type="text" maxlength="80" autocomplete="off" spellcheck="false" placeholder="Shown after 3 wrong passwords"/></label>', 1), PI = /* @__PURE__ */ j('<p class="os-lock-error" id="os-lock-error" role="alert"> </p>'), MI = /* @__PURE__ */ j('<p class="os-lock-hint" id="os-lock-hint"> </p>'), NI = /* @__PURE__ */ j('<button type="button" class="os-lock-skip">Continue without signing in</button>'), zI = /* @__PURE__ */ j('<section class="os-lock" id="os-lock" aria-label="Sign in"><div class="os-lock-brand"><img src="./assets/humminglogo.png" alt=""/><span>HummingOS</span></div> <div class="os-lock-clock"><strong> </strong><span> </span></div> <div class="os-lock-panel"><!> <div class="os-lock-avatar" id="os-lock-avatar" aria-hidden="true"><!></div> <h1 id="os-lock-title"> </h1> <form class="os-lock-form" id="os-lock-form" autocomplete="off"><label class="os-lock-field"><span>User name</span> <input id="os-lock-name" type="text" maxlength="40" placeholder="HummingOS user" autocomplete="off" spellcheck="false"/></label> <label class="os-lock-field"><span>Password</span> <input id="os-lock-password" type="password" maxlength="80"/> <!></label> <!> <!> <!> <div class="os-lock-actions"><!> <button type="submit" class="os-lock-submit"> </button></div></form></div></section>');
function CI(e, t) {
  Ot(t, !0);
  let r = Qn(t, "controller", 7), n = /* @__PURE__ */ W(je(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ W(""), o = /* @__PURE__ */ W(""), s = /* @__PURE__ */ W(""), l, c;
  const u = /* @__PURE__ */ ve(() => r().lock.reason), f = /* @__PURE__ */ ve(() => r().activeAccount), d = /* @__PURE__ */ ve(() => r().accounts.find((ce) => ce.name.toLowerCase() === a(n).trim().toLowerCase()) || null), m = /* @__PURE__ */ ve(() => a(d) || (a(n).trim() ? null : a(f))), h = /* @__PURE__ */ ve(() => !a(d) || !a(d).passwordHash), p = /* @__PURE__ */ ve(() => a(u) === "startup" && a(f) || a(u) === "lock" && a(f) ? "Welcome back, " + a(f).name : "Sign in to HummingOS"), w = /* @__PURE__ */ ve(() => a(u) === "startup" && !r().activeAccount);
  function g(ce) {
    b(n, ce.name, !0), b(i, ""), b(o, ""), b(s, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, kr().then(() => c?.focus({ preventScroll: !0 }));
  }
  async function S(ce) {
    if (ce.preventDefault(), r().lock.busy) return;
    const ke = a(n).replace(/\s+/g, " ").trim();
    if (!ke) {
      r().lock.error = "Enter a user name to sign in.", l?.focus({ preventScroll: !0 });
      return;
    }
    await r().signIn(ke, a(i), a(o), a(s)), r().lock.error ? requestAnimationFrame(() => c?.focus({ preventScroll: !0 })) : (b(i, ""), b(o, ""));
  }
  function T() {
    b(n, ""), b(i, ""), b(o, ""), b(s, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, kr().then(() => l?.focus({ preventScroll: !0 }));
  }
  dr(() => {
    !r().lock.visible || r().lock.ask || requestAnimationFrame(() => {
      if (r().lock.visible) {
        if (a(d) && !a(h)) {
          c?.focus({ preventScroll: !0 });
          return;
        }
        l && (l.focus({ preventScroll: !0 }), l.value && l.select());
      }
    });
  }), Ar(() => {
    r().accounts.length === 0 && kr().then(() => l?.focus({ preventScroll: !0 }));
  });
  var k = zI(), y = v(A(k), 2), _ = A(y), E = D(_, !0), I = v(_), C = D(I, !0);
  x(y);
  var z = v(y, 2), B = A(z), Z = (ce) => {
    var ke = EI(), Me = A(ke);
    et(Me, 17, () => r().accounts, (xt) => xt.id, (xt, ut) => {
      var H = II();
      let re;
      var O = A(H), J = A(O), we = (wt) => {
        var Q = ld();
        U(() => X(Q, "src", a(ut).avatar)), N(wt, Q);
      }, oe = (wt) => {
        var Q = fn();
        U((V) => R(Q, V), [() => ss(a(ut).name)]), N(wt, Q);
      };
      se(J, (wt) => {
        a(ut).avatar ? wt(we) : wt(oe, -1);
      }), x(O);
      var De = v(O, 2), rt = D(De, !0);
      x(H), U(() => {
        re = Ge(H, 1, "os-lock-account", null, re, { selected: a(d)?.id === a(ut).id }), X(H, "title", "Sign in as " + a(ut).name), R(rt, a(ut).name);
      }), M("click", H, () => g(a(ut))), N(xt, H);
    });
    var Dt = v(Me, 2);
    x(ke), M("click", Dt, T), N(ce, ke);
  };
  se(B, (ce) => {
    r().accounts.length && ce(Z);
  });
  var le = v(B, 2), te = A(le), q = (ce) => {
    var ke = ld();
    U(() => X(ke, "src", a(m).avatar)), N(ce, ke);
  }, ge = (ce) => {
    var ke = fn();
    U((Me) => R(ke, Me), [() => ss(a(m).name)]), N(ce, ke);
  }, ue = (ce) => {
    var ke = fn();
    U((Me) => R(ke, Me), [() => ss(a(n))]), N(ce, ke);
  };
  se(te, (ce) => {
    a(m)?.avatar ? ce(q) : a(m) ? ce(ge, 1) : ce(ue, -1);
  }), x(le);
  var xe = v(le, 2), Oe = D(xe, !0), Ne = v(xe, 2), $ = A(Ne), me = v(A($), 2);
  Ze(me), gt(me, (ce) => l = ce, () => l), x($);
  var ee = v($, 2), ie = v(A(ee), 2);
  Ze(ie), gt(ie, (ce) => c = ce, () => c);
  var Ee = v(ie, 2), fe = (ce) => {
    var ke = TI(), Me = D(ke, !0);
    U(() => R(Me, a(d) ? "Create a password for this account to sign in." : "New accounts need a password.")), N(ce, ke);
  };
  se(Ee, (ce) => {
    a(h) && ce(fe);
  }), x(ee);
  var Se = v(ee, 2), Pe = (ce) => {
    var ke = OI(), Me = Tt(ke), Dt = v(A(Me), 2);
    Ze(Dt), x(Me);
    var xt = v(Me, 2), ut = v(A(xt), 2);
    Ze(ut), x(xt), U(() => {
      Dt.disabled = r().lock.busy, ut.disabled = r().lock.busy;
    }), gr(Dt, () => a(o), (H) => b(o, H)), gr(ut, () => a(s), (H) => b(s, H)), N(ce, ke);
  };
  se(Se, (ce) => {
    a(h) && ce(Pe);
  });
  var Re = v(Se, 2), Ue = (ce) => {
    var ke = PI(), Me = D(ke, !0);
    U(() => R(Me, r().lock.error)), N(ce, ke);
  };
  se(Re, (ce) => {
    r().lock.error && ce(Ue);
  });
  var Le = v(Re, 2), at = (ce) => {
    var ke = MI(), Me = D(ke);
    U(() => R(Me, `Hint: ${r().lock.hint ?? ""}`)), N(ce, ke);
  };
  se(Le, (ce) => {
    r().lock.hint && ce(at);
  });
  var Fe = v(Le, 2), We = A(Fe), pt = (ce) => {
    var ke = NI();
    M("click", ke, () => r().continueWithoutSignIn()), N(ce, ke);
  };
  se(We, (ce) => {
    a(w) && ce(pt);
  });
  var lt = v(We, 2), ct = D(lt, !0);
  x(Fe), x(Ne), x(z), x(k), U(() => {
    R(E, r().clock.time), R(C, r().clock.date), R(Oe, a(p)), me.disabled = r().lock.busy, X(ie, "autocomplete", a(h) ? "new-password" : "off"), ie.disabled = r().lock.busy, lt.disabled = r().lock.busy, R(ct, r().lock.busy ? "Signing in…" : "Sign in");
  }), sr("submit", Ne, S), gr(me, () => a(n), (ce) => b(n, ce)), gr(ie, () => a(i), (ce) => b(i, ce)), N(e, k), Pt();
}
rr(["click"]);
var DI = /* @__PURE__ */ j('<div class="about-app"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/> <h2>HummingOS</h2> <dl><div><dt>Environment</dt><dd>JavaScript only</dd></div> <div><dt>Platform</dt><dd> </dd></div> <div><dt>Storage</dt><dd> </dd></div> <div><dt>Desktop</dt><dd>HummingOS shell (Svelte 5)</dd></div> <div><dt>Applications</dt><dd> </dd></div> <div><dt>Executables</dt><dd>HMNG packages · HTML apps</dd></div></dl> <p class="about-credit">Original code and materials by humming[bird]Tech. Used and modified under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p></div>');
function RI(e, t) {
  Ot(t, !0);
  var r = DI(), n = v(A(r), 4), i = v(A(n), 2), o = v(A(i)), s = D(o);
  x(i);
  var l = v(i, 2), c = v(A(l)), u = D(c, !0);
  x(l);
  var f = v(l, 4), d = v(A(f)), m = D(d);
  x(f), pn(2), x(n), pn(2), x(r), U(() => {
    R(s, `HummingOS ${t.controller.version ?? ""}`), R(u, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), R(m, `${t.controller.apps.length ?? ""} registered`);
  }), N(e, r), Pt();
}
var LI = /* @__PURE__ */ j("<span> </span>"), FI = /* @__PURE__ */ j('<div role="status"><div class="os-notification-copy"><b> </b> <!></div> <button type="button" aria-label="Dismiss notification">×</button></div>'), jI = /* @__PURE__ */ j('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-desktop-file-dialog" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <pre class="os-desktop-file-content"> </pre> <div class="os-dialog-actions"><button type="button" class="os-dialog-primary">Close</button></div></section></div>'), HI = /* @__PURE__ */ j('<label class="os-permission-row"><input type="checkbox"/> <span><b> </b> <small> </small></span></label>'), $I = /* @__PURE__ */ j('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog" role="dialog" aria-modal="true" aria-label="Application permissions"><h2> </h2> <p class="os-dialog-sub"> </p> <dl class="os-dialog-meta"><div><dt>Version</dt><dd> </dd></div> <div><dt>Package size</dt><dd> </dd></div> <div><dt>Publisher</dt><dd> </dd></div> <div><dt>Signature</dt><dd> </dd></div></dl> <div class="os-permission-list"><strong>Permissions</strong> <!></div> <p class="os-dialog-note">Permissions you do not allow stay blocked. You can change them later in Settings → Applications. Applications run in a sandboxed frame and cannot read the desktop directly.</p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button" class="os-dialog-primary"> </button></div></section></div>'), BI = /* @__PURE__ */ j('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-about-dialog" role="dialog" aria-modal="true" aria-label="About HummingOS"><!> <div class="os-dialog-actions"><button type="button" class="os-dialog-primary">Close</button></div></section></div>'), WI = /* @__PURE__ */ j('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-dialog-small" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button"> </button></div></section></div>'), UI = /* @__PURE__ */ j('<div class="os-notifications" aria-live="polite"></div> <!> <!> <!> <!>', 1);
function qI(e, t) {
  Ot(t, !0);
  function r(h) {
    return !Number.isFinite(h) || h <= 0 ? "0 KB" : h < 1048576 ? Math.max(1, Math.round(h / 1024)) + " KB" : (h / 1048576).toFixed(2) + " MB";
  }
  var n = UI(), i = Tt(n);
  et(i, 21, () => t.controller.notifications, (h) => h.id, (h, p) => {
    var w = FI();
    let g;
    var S = A(w), T = A(S), k = D(T, !0), y = v(T, 2), _ = (I) => {
      var C = LI(), z = D(C, !0);
      U(() => R(z, a(p).body)), N(I, C);
    };
    se(y, (I) => {
      a(p).body && I(_);
    }), x(S);
    var E = v(S, 2);
    x(w), U(() => {
      g = Ge(w, 1, "os-notification", null, g, {
        success: a(p).tone === "success",
        error: a(p).tone === "error"
      }), R(k, a(p).title);
    }), M("click", E, () => t.controller.dismissNotification(a(p).id)), N(h, w);
  }), x(i);
  var o = v(i, 2), s = (h) => {
    const p = /* @__PURE__ */ ve(() => t.controller.desktopFileView);
    var w = jI(), g = A(w), S = A(g), T = D(S, !0), k = v(S, 2), y = D(k, !0), _ = v(k, 2), E = D(_, !0), I = v(_, 2), C = D(I);
    x(g), x(w), U((z) => {
      X(g, "aria-label", a(p).name), R(T, a(p).name), R(y, z), R(E, a(p).content || "This file is empty.");
    }, [() => a(p).source === "terminal" ? "~" + a(p).path.slice(17) : "/" + a(p).path]), M("click", w, (z) => {
      z.target === z.currentTarget && t.controller.closeDesktopFile();
    }), M("click", C, () => t.controller.closeDesktopFile()), N(h, w);
  };
  se(o, (h) => {
    t.controller.desktopFileView && h(s);
  });
  var l = v(o, 2), c = (h) => {
    const p = /* @__PURE__ */ ve(() => t.controller.installPrompt);
    var w = $I(), g = A(w), S = A(g), T = D(S), k = v(S, 2), y = D(k, !0), _ = v(k, 2), E = A(_), I = v(A(E)), C = D(I);
    x(E);
    var z = v(E, 2), B = v(A(z)), Z = D(B, !0);
    x(z);
    var le = v(z, 2), te = v(A(le)), q = D(te, !0);
    x(le);
    var ge = v(le, 2), ue = v(A(ge)), xe = D(ue, !0);
    x(ge), x(_);
    var Oe = v(_, 2), Ne = v(A(Oe), 2);
    et(Ne, 16, () => a(p).requested, (Ee) => Ee, (Ee, fe) => {
      const Se = /* @__PURE__ */ ve(() => dc(fe)), Pe = /* @__PURE__ */ ve(() => a(p).updating && (a(p).inspection.existing?.grantedPermissions || []).includes(fe));
      var Re = HI(), Ue = A(Re);
      Ze(Ue);
      var Le = v(Ue, 2), at = A(Le), Fe = D(at, !0), We = v(at, 2), pt = D(We);
      x(Le), x(Re), U((lt) => {
        Lr(Ue, lt), Ue.disabled = a(Pe), R(Fe, a(Se)?.title || fe), R(pt, `${(a(Se)?.description || "Access to this part of HummingOS.") ?? ""}${a(Pe) ? " Already granted." : ""}`);
      }, [() => a(p).selected.includes(fe) || a(Pe)]), M("change", Ue, () => t.controller.toggleInstallPermission(fe)), N(Ee, Re);
    }), x(Oe);
    var $ = v(Oe, 4), me = A($), ee = v(me, 2), ie = D(ee, !0);
    x($), x(g), x(w), U((Ee) => {
      R(T, `${a(p).updating ? "Update " : "Install "}${a(p).manifest.name ?? ""}?`), R(y, a(p).manifest.description || "This application asks for permission before it can use part of HummingOS."), R(C, `${a(p).updating && a(p).inspection.existing ? a(p).inspection.existing.version + " → " : ""}${a(p).manifest.version ?? ""}`), R(Z, Ee), R(q, a(p).manifest.author || a(p).inspection.publisher || "Not stated"), R(xe, a(p).inspection.signed && a(p).inspection.signatureValid ? "Signed and verified" : "Not signed"), R(ie, a(p).updating ? "Update" : "Install");
    }, [() => r(a(p).bytes.byteLength)]), M("click", me, () => t.controller.cancelInstallPrompt()), M("click", ee, () => t.controller.confirmInstallPrompt()), N(h, w);
  };
  se(l, (h) => {
    t.controller.installPrompt && h(c);
  });
  var u = v(l, 2), f = (h) => {
    var p = BI(), w = A(p), g = A(w);
    RI(g, { get controller() {
      return t.controller;
    } });
    var S = v(g, 2), T = D(S);
    x(w), x(p), M("click", p, (k) => {
      k.target === k.currentTarget && t.controller.closeAbout();
    }), M("click", T, () => t.controller.closeAbout()), N(h, p);
  };
  se(u, (h) => {
    t.controller.aboutOpen && h(f);
  });
  var d = v(u, 2), m = (h) => {
    const p = /* @__PURE__ */ ve(() => t.controller.confirmPrompt);
    var w = WI(), g = A(w), S = A(g), T = D(S, !0), k = v(S, 2), y = D(k, !0), _ = v(k, 2), E = A(_), I = v(E, 2);
    let C;
    var z = D(I, !0);
    x(_), x(g), x(w), U(() => {
      X(g, "aria-label", a(p).title), R(T, a(p).title), R(y, a(p).message), C = Ge(I, 1, "os-dialog-primary", null, C, { danger: a(p).danger }), R(z, a(p).confirmLabel);
    }), M("click", E, () => t.controller.resolveConfirm(!1)), M("click", I, () => t.controller.resolveConfirm(!0)), N(h, w);
  };
  se(d, (h) => {
    t.controller.confirmPrompt && h(m);
  }), N(e, n), Pt();
}
rr(["click", "change"]);
var ZI = /* @__PURE__ */ j('<img alt=""/>'), GI = /* @__PURE__ */ j('<button type="button"><span><!></span> <b> </b></button>'), VI = /* @__PURE__ */ j('<div class="os-signin-accounts"></div>'), KI = /* @__PURE__ */ j('<label><span>Confirm password</span> <input type="password" maxlength="80" autocomplete="new-password"/></label> <label><span>Password hint (optional)</span> <input type="text" maxlength="80" autocomplete="off" spellcheck="false" placeholder="Shown after 3 wrong passwords"/></label>', 1), JI = /* @__PURE__ */ j('<p class="os-lock-error" role="alert"> </p>'), YI = /* @__PURE__ */ j('<p class="os-lock-hint"> </p>'), XI = /* @__PURE__ */ j('<div class="os-signin-scrim" role="presentation"><section class="os-dialog os-signin-dialog" role="dialog" aria-modal="true" aria-label="Sign in"><h2> </h2> <!> <form class="os-signin-form" autocomplete="off"><label><span>User name</span> <input type="text" maxlength="40" placeholder="Your name" autocomplete="off" spellcheck="false"/></label> <label><span>Password</span> <input type="password" maxlength="80"/></label> <!> <!> <!> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel"> </button> <button type="submit" class="os-dialog-primary"> </button></div></form></section></div>');
function QI(e, t) {
  Ot(t, !0);
  let r = Qn(t, "controller", 7), n = /* @__PURE__ */ W(je(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ W(""), o = /* @__PURE__ */ W(""), s = /* @__PURE__ */ W(""), l = /* @__PURE__ */ W(!1), c, u;
  const f = /* @__PURE__ */ ve(() => r().accounts.find(($) => $.name.toLowerCase() === a(n).trim().toLowerCase()) || null), d = /* @__PURE__ */ ve(() => !a(f) || !a(f).passwordHash);
  async function m($) {
    if ($.preventDefault(), a(l)) return;
    const me = a(n).replace(/\s+/g, " ").trim();
    if (!me) {
      r().lock.error = "Enter a user name to sign in.", c?.focus({ preventScroll: !0 });
      return;
    }
    b(l, !0);
    try {
      await r().signIn(me, a(i), a(o), a(s)), r().lock.error ? u?.focus({ preventScroll: !0 }) : (b(i, ""), b(o, ""));
    } finally {
      b(l, !1);
    }
  }
  function h($) {
    a(l) || (b(n, $.name, !0), b(i, ""), b(o, ""), b(s, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, requestAnimationFrame(() => u?.focus({ preventScroll: !0 })));
  }
  dr(() => {
    r().signInPromptOpen && requestAnimationFrame(() => {
      if (r().signInPromptOpen) {
        if (a(f) && !a(d)) {
          u?.focus({ preventScroll: !0 });
          return;
        }
        c && (c.focus({ preventScroll: !0 }), c.value && c.select());
      }
    });
  });
  var p = XI(), w = A(p), g = A(w), S = D(g, !0), T = v(g, 2), k = ($) => {
    var me = VI();
    et(me, 21, () => r().accounts, (ee) => ee.id, (ee, ie) => {
      var Ee = GI();
      let fe;
      var Se = A(Ee), Pe = A(Se), Re = (Fe) => {
        var We = ZI();
        U(() => X(We, "src", a(ie).avatar)), N(Fe, We);
      }, Ue = (Fe) => {
        var We = fn();
        U((pt) => R(We, pt), [() => ss(a(ie).name)]), N(Fe, We);
      };
      se(Pe, (Fe) => {
        a(ie).avatar ? Fe(Re) : Fe(Ue, -1);
      }), x(Se);
      var Le = v(Se, 2), at = D(Le, !0);
      x(Ee), U(() => {
        X(Ee, "title", "Sign in as " + a(ie).name), fe = Ge(Ee, 1, "", null, fe, { selected: a(f)?.id === a(ie).id }), R(at, a(ie).name);
      }), M("click", Ee, () => h(a(ie))), N(ee, Ee);
    }), x(me), N($, me);
  };
  se(T, ($) => {
    r().accounts.length && $(k);
  });
  var y = v(T, 2), _ = A(y), E = v(A(_), 2);
  Ze(E), gt(E, ($) => c = $, () => c), x(_);
  var I = v(_, 2), C = v(A(I), 2);
  Ze(C), gt(C, ($) => u = $, () => u), x(I);
  var z = v(I, 2), B = ($) => {
    var me = KI(), ee = Tt(me), ie = v(A(ee), 2);
    Ze(ie), x(ee);
    var Ee = v(ee, 2), fe = v(A(Ee), 2);
    Ze(fe), x(Ee), U(() => {
      ie.disabled = a(l), fe.disabled = a(l);
    }), gr(ie, () => a(o), (Se) => b(o, Se)), gr(fe, () => a(s), (Se) => b(s, Se)), N($, me);
  };
  se(z, ($) => {
    a(d) && $(B);
  });
  var Z = v(z, 2), le = ($) => {
    var me = JI(), ee = D(me, !0);
    U(() => R(ee, r().lock.error)), N($, me);
  };
  se(Z, ($) => {
    r().lock.error && $(le);
  });
  var te = v(Z, 2), q = ($) => {
    var me = YI(), ee = D(me);
    U(() => R(ee, `Hint: ${r().lock.hint ?? ""}`)), N($, me);
  };
  se(te, ($) => {
    r().lock.hint && $(q);
  });
  var ge = v(te, 2), ue = A(ge), xe = D(ue, !0), Oe = v(ue, 2), Ne = D(Oe, !0);
  x(ge), x(y), x(w), x(p), U(() => {
    R(S, r().activeAccount ? r().activeAccount.name : "Sign in to HummingOS"), E.disabled = a(l), X(C, "autocomplete", a(d) ? "new-password" : "off"), C.disabled = a(l), R(xe, r().activeAccount ? "Close" : "Continue without signing in"), Oe.disabled = a(l), R(Ne, a(l) ? "Signing in…" : "Sign in");
  }), M("click", p, ($) => {
    $.target === $.currentTarget && r().continueWithoutSignIn();
  }), sr("submit", y, m), gr(E, () => a(n), ($) => b(n, $)), gr(C, () => a(i), ($) => b(i, $)), M("click", ue, () => r().continueWithoutSignIn()), N(e, p), Pt();
}
rr(["click"]);
var eE = /* @__PURE__ */ j('<section><div class="os-wallpaper"></div> <!> <!> <div class="os-workspace" id="os-workspace"><!> <div class="os-window-layer" id="os-window-layer"></div> <!> <!> <!> <!></div> <!> <!> <!> <!> <div id="os-toast" role="status"> </div></section>');
function tE(e, t) {
  Ot(t, !0);
  let r = Qn(t, "controller", 7);
  hw(r());
  let n, i, o = /* @__PURE__ */ W(!1), s = !1, l = null;
  const c = /* @__PURE__ */ ve(() => tl(r().prefs.wallpaper).id);
  function u(O) {
    const J = O.target;
    J && (r().launcherOpen && !J.closest("#os-launcher") && !J.closest(".os-start-button") && (r().launcherOpen = !1), r().quickOpen && !J.closest("#os-quick") && !J.closest(".os-tray") && !J.closest(".os-top-button") && (r().quickOpen = !1), r().dateOpen && !J.closest("#os-date") && !J.closest(".os-tray") && (r().dateOpen = !1), r().contextMenu.open && !J.closest("#os-context") && (r().contextMenu.open = !1));
  }
  function f(O) {
    const J = O.target;
    if (!J) return;
    if (J.closest(".os-context-menu")) {
      O.preventDefault();
      return;
    }
    if (J.closest(".os-window") || J.closest(".os-desktop-icon") || J.closest(".os-launcher") || J.closest(".os-quick-panel")) return;
    O.preventDefault(), r().closePanels();
    const we = i.getBoundingClientRect(), oe = r().uiScale;
    r().openContextMenu(Math.max(6, (O.clientX - we.left) / oe), Math.max(6, (O.clientY - we.top) / oe));
  }
  function d() {
    r().lock.visible || setTimeout(() => {
      const O = document.activeElement?.closest?.(".os-window")?.dataset.window;
      O && r().focusedId !== O && r().focusWindow(O);
    }, 0);
  }
  function m(O) {
    const J = n?.querySelector(".os-taskbar")?.getBoundingClientRect(), we = J?.height || 48, oe = 4;
    return O.clientY < window.innerHeight - we - oe ? !1 : r().prefs.taskbarMode === "floating" ? J ? O.clientX >= J.left - oe && O.clientX <= J.right + oe : !1 : !0;
  }
  function h(O) {
    if (!r().prefs.taskbarAutoHide) {
      a(o) && b(o, !1);
      return;
    }
    m(O) ? b(o, !0) : O.target?.closest(".os-taskbar") || b(o, !1);
  }
  function p(O) {
    const J = /^#([0-9a-f]{6})$/i.exec(String(O || ""));
    if (!J) return 140;
    const we = parseInt(J[1], 16), oe = (we >> 16 & 255) / 255, De = (we >> 8 & 255) / 255, rt = (we & 255) / 255, wt = Math.max(oe, De, rt), Q = wt - Math.min(oe, De, rt);
    if (!Q) return 140;
    let V = 0;
    return wt === oe ? V = (De - rt) / Q % 6 : wt === De ? V = (rt - oe) / Q + 2 : V = (oe - De) / Q + 4, Math.round((V * 60 + 360) % 360);
  }
  function w(O) {
    const J = String(O.key || "").toLowerCase(), we = O.ctrlKey || O.metaKey;
    return !!(we && [
      "t",
      "w",
      "n",
      "l",
      "r",
      "d",
      "h",
      "tab",
      "u",
      "p",
      "o",
      "+",
      "-",
      "0",
      "=",
      "_"
    ].includes(J) || we && /^[1-9]$/.test(J) || we && O.shiftKey && [
      "i",
      "j",
      "c"
    ].includes(J) || O.key === "F5" || O.key === "F12" || O.altKey && [
      "ArrowLeft",
      "ArrowRight",
      "F4"
    ].includes(O.key));
  }
  function g(O) {
    const J = String(O.key || "").toLowerCase();
    return [
      "meta",
      "os",
      "super",
      "hyper"
    ].includes(J) || [
      "MetaLeft",
      "MetaRight",
      "OSLeft",
      "OSRight",
      "Super_L",
      "Super_R",
      "Hyper_L",
      "Hyper_R"
    ].includes(O.code);
  }
  function S(O) {
    return !O.ctrlKey || !O.altKey || O.metaKey ? !1 : String(O.key || "").toLowerCase() === "t" || O.code === "KeyT";
  }
  function T() {
    r().lock.visible || r().openApp("console");
  }
  const k = /* @__PURE__ */ new WeakMap();
  let y = null;
  function _(O) {
    if (r().lock.visible) {
      O || (s = !0);
      return;
    }
    O || (s = !0, r().toggleLauncher());
  }
  function E() {
    if (r().lock.visible) {
      s = !1;
      return;
    }
    s || r().toggleLauncher(), s = !1;
  }
  function I(O) {
    if (g(O)) {
      O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), _(O.repeat);
      return;
    }
    if (S(O)) {
      O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), T();
      return;
    }
    w(O) && (O.preventDefault(), O.stopImmediatePropagation(), xe(O));
  }
  function C(O) {
    g(O) && (O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), E());
  }
  function z(O) {
    let J;
    try {
      J = O.document;
    } catch {
      return;
    }
    if (!(!J || k.get(O) === J)) {
      k.set(O, J);
      try {
        O.addEventListener("keydown", I, !0), O.addEventListener("keyup", C, !0);
      } catch {
      }
    }
  }
  function B(O, J = 0) {
    if (J > 6) return;
    let we;
    try {
      we = Array.from(O.querySelectorAll("iframe"));
    } catch {
      return;
    }
    for (const oe of we) {
      let De = null;
      try {
        De = oe.contentWindow;
      } catch {
      }
      if (De) {
        z(De);
        try {
          const rt = De.document;
          rt && B(rt, J + 1);
        } catch {
        }
      }
    }
  }
  function Z(O) {
    const J = O.detail;
    J && (J.phase === "down" ? _(!!J.repeat) : J.phase === "up" ? E() : J.phase === "terminal" && T());
  }
  function le(O, J) {
    const we = Go(O.id);
    if (!we) return;
    const oe = String(J.key || "").toLowerCase(), De = J.ctrlKey || J.metaKey;
    if (De && (oe === "t" || oe === "n")) {
      oe === "t" && J.shiftKey ? we.reopenTab() : we.newTab();
      return;
    }
    if (De && oe === "w") {
      we.closeTab();
      return;
    }
    if (De && oe === "l") {
      we.focusAddress();
      return;
    }
    if (De && oe === "d") {
      we.bookmark();
      return;
    }
    if (De && oe === "h") {
      we.history();
      return;
    }
    if (De && oe === "r") {
      we.reload();
      return;
    }
    if (De && oe === "tab") {
      we.cycle(J.shiftKey ? -1 : 1);
      return;
    }
    if (J.key === "F5") {
      we.reload();
      return;
    }
    if (J.altKey && J.key === "ArrowLeft") {
      we.back();
      return;
    }
    if (J.altKey && J.key === "ArrowRight") {
      we.forward();
      return;
    }
  }
  function te(O, J) {
    l && clearInterval(l);
    let we = 0;
    l = setInterval(() => {
      we += 1;
      const oe = Go(O);
      oe ? (l && clearInterval(l), l = null, J ? oe.reopenTab() : oe.newTab()) : we > 100 && (l && clearInterval(l), l = null);
    }, 100);
  }
  function q(O = !1) {
    const J = r().windows.find((oe) => oe.appId === "browser");
    if (J) {
      r().focusWindow(J.id);
      const oe = Go(J.id);
      if (oe) {
        O ? oe.reopenTab() : oe.newTab();
        return;
      }
      te(J.id, O);
      return;
    }
    r().openApp("browser");
    const we = r().windows.find((oe) => oe.appId === "browser");
    we && te(we.id, O);
  }
  function ge() {
    const O = r().windows.find((oe) => oe.appId === "browser");
    if (O) {
      r().focusWindow(O.id);
      const oe = Go(O.id);
      if (oe) {
        oe.focusAddress();
        return;
      }
    }
    r().openApp("browser");
    const J = r().windows.find((oe) => oe.appId === "browser");
    if (!J) return;
    let we = 0;
    l && clearInterval(l), l = setInterval(() => {
      we += 1;
      const oe = Go(J.id);
      oe ? (l && clearInterval(l), l = null, oe.focusAddress()) : we > 100 && (l && clearInterval(l), l = null);
    }, 100);
  }
  function ue() {
    r().refreshDesktopItems(), r().showToast("Desktop refreshed");
  }
  function xe(O) {
    if (g(O)) {
      O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), _(O.repeat);
      return;
    }
    if (r().lock.visible) return;
    const J = String(O.key || "").toLowerCase(), we = J === "t" || O.code === "KeyT";
    if (S(O)) {
      O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), T();
      return;
    }
    if (O.target?.closest?.(".console-nano-shell")) return;
    if (O.key === "Escape") {
      r().aboutOpen && r().closeAbout(), r().closePanels();
      return;
    }
    const oe = r().focusedWindow, De = O.ctrlKey || O.metaKey;
    if (De && we && !O.altKey) {
      O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), q(O.shiftKey);
      return;
    }
    if (De && !O.altKey && J === "n") {
      O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), oe?.appId === "browser" ? le(oe, O) : q(!1);
      return;
    }
    const rt = O.shiftKey && [
      "i",
      "j",
      "c"
    ].includes(J);
    if (De && (w(O) || rt)) {
      if (O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), J === "w") {
        oe?.appId === "browser" ? le(oe, O) : oe && r().closeWindow(oe.id);
        return;
      }
      if (J === "l") {
        oe?.appId === "browser" ? le(oe, O) : ge();
        return;
      }
      if (J === "r") {
        oe?.appId === "browser" ? le(oe, O) : ue();
        return;
      }
      if (rt) return;
      oe?.appId === "browser" && le(oe, O);
      return;
    }
    if (O.key === "F5") {
      O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), oe?.appId === "browser" ? le(oe, O) : ue();
      return;
    }
    if (O.key === "F12") {
      O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation();
      return;
    }
    if (O.altKey && (O.key === "ArrowLeft" || O.key === "ArrowRight")) {
      O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), oe?.appId === "browser" && le(oe, O);
      return;
    }
    O.altKey && O.key === "F4" && oe && (O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), r().closeWindow(oe.id));
  }
  function Oe(O) {
    g(O) && (O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), E());
  }
  function Ne() {
    r().noteActivity();
  }
  Ar(() => {
    try {
      if ("serviceWorker" in navigator) {
        const J = new URL("./sw.js", document.baseURI).href, we = new URL("./", document.baseURI).href;
        navigator.serviceWorker.register(J, { scope: we }).catch(() => {
        });
      }
    } catch {
    }
    document.addEventListener("keydown", xe, !0), document.addEventListener("keyup", Oe, !0), window.addEventListener("pointerdown", Ne, !0), window.addEventListener("blur", d), window.addEventListener("hummingos-home-key", Z);
    const O = () => B(document);
    return document.addEventListener("load", O, !0), y = setInterval(() => B(document), 400), B(document), () => {
      document.removeEventListener("keydown", xe, !0), document.removeEventListener("keyup", Oe, !0), window.removeEventListener("pointerdown", Ne, !0), window.removeEventListener("blur", d), window.removeEventListener("hummingos-home-key", Z), document.removeEventListener("load", O, !0), y && clearInterval(y), y = null, l && clearInterval(l);
    };
  });
  var $ = eE();
  let me;
  var ee = v(A($), 2), ie = (O) => {
    {
      let J = /* @__PURE__ */ ve(() => !r().prefs.reduceMotion && r().prefs.animations);
      vI(O, { get active() {
        return a(J);
      } });
    }
  };
  se(ee, (O) => {
    a(c) === "flurry" && O(ie);
  });
  var Ee = v(ee, 2);
  FS(Ee, { get controller() {
    return r();
  } });
  var fe = v(Ee, 2), Se = A(fe);
  qS(Se, { get controller() {
    return r();
  } });
  var Pe = v(Se, 2);
  et(Pe, 21, () => r().windows, (O) => O.id, (O, J) => {
    tI(O, {
      get controller() {
        return r();
      },
      get win() {
        return a(J);
      }
    });
  }), x(Pe);
  var Re = v(Pe, 2), Ue = (O) => {
    lI(O, { get controller() {
      return r();
    } });
  };
  se(Re, (O) => {
    r().launcherOpen && O(Ue);
  });
  var Le = v(Re, 2), at = (O) => {
    fI(O, { get controller() {
      return r();
    } });
  };
  se(Le, (O) => {
    r().quickOpen && O(at);
  });
  var Fe = v(Le, 2), We = (O) => {
    pI(O, { get controller() {
      return r();
    } });
  };
  se(Fe, (O) => {
    r().dateOpen && O(We);
  });
  var pt = v(Fe, 2), lt = (O) => {
    _I(O, { get controller() {
      return r();
    } });
  };
  se(pt, (O) => {
    r().contextMenu.open && O(lt);
  }), x(fe), gt(fe, (O) => i = O, () => i);
  var ct = v(fe, 2);
  AI(ct, { get controller() {
    return r();
  } });
  var ce = v(ct, 2), ke = (O) => {
    CI(O, { get controller() {
      return r();
    } });
  };
  se(ce, (O) => {
    r().lock.visible && O(ke);
  });
  var Me = v(ce, 2), Dt = (O) => {
    QI(O, { get controller() {
      return r();
    } });
  };
  se(Me, (O) => {
    r().signInPromptOpen && O(Dt);
  });
  var xt = v(Me, 2);
  qI(xt, { get controller() {
    return r();
  } });
  var ut = v(xt, 2);
  let H;
  var re = D(ut, !0);
  x($), gt($, (O) => n = O, () => n), U((O, J, we, oe, De, rt, wt) => {
    me = Ge($, 1, "os-root", null, me, { "os-taskbar-revealed": a(o) }), X($, "data-theme", r().prefs.theme), X($, "data-wallpaper", a(c)), X($, "data-reduce-motion", O), X($, "data-taskbar-autohide", J), X($, "data-taskbar-mode", r().prefs.taskbarMode), X($, "data-taskbar-liquid", we), X($, "data-taskbar-icons", r().prefs.taskbarIconSize), X($, "data-desktop-icons", oe), X($, "data-monochrome-icons", De), X($, "data-monochrome-tint", rt), Yn($, wt), H = Ge(ut, 1, "os-toast", null, H, {
      visible: r().toast.visible,
      "os-toast-error": r().toast.tone === "error"
    }), R(re, r().toast.message);
  }, [
    () => String(r().prefs.reduceMotion || !r().prefs.animations),
    () => String(r().prefs.taskbarAutoHide),
    () => String(r().prefs.taskbarLiquidGlass),
    () => String(r().prefs.showDesktopIcons),
    () => String(r().prefs.monochromeIcons),
    () => String(r().prefs.monochromeIcons && r().prefs.monochromeIconTint),
    () => `--taskbar-alpha:${Math.max(0.1, 1 - r().prefs.taskbarTransparency / 100)};--accent:${r().prefs.accentColor};--ui-scale:${r().uiScale};--font-scale:${r().prefs.fontScale / 100};--app-corner-radius:${Math.max(0, Math.min(24, Number(r().prefs.appCornerRadius) || 0))}px;--app-icon-radius:${Math.max(0, Math.min(50, Math.round(Number(r().prefs.appIconRadius) || 0)))}%;--app-icon-size:${Math.max(24, Math.min(64, Math.round(Number(r().prefs.appIconSize) || 38)))}px;--mono-icon-hue:${p(r().prefs.monochromeIconColor)}deg;--wallpaper-image:${zS(r().prefs.wallpaper)}`
  ]), sr("pointerdown", $, u, !0), M("pointermove", $, h), sr("pointerleave", $, () => {
    b(o, !1);
  }), M("keydown", $, Ne), M("contextmenu", $, (O) => {
    r().lock.visible && O.preventDefault();
  }), M("contextmenu", fe, f), N(e, $), Pt();
}
rr([
  "pointermove",
  "keydown",
  "contextmenu"
]);
function rE(e) {
  window.HummingOSDesktop = {
    listApps() {
      return e.apps.filter((t) => t.id !== "computer").map((t) => ({
        id: t.id,
        mark: t.mark,
        name: t.name,
        desc: t.description,
        icon: t.icon || t.iconFallback || "",
        folder: t.source === "builtin" ? t.id : "",
        custom: t.source === "custom",
        discovered: t.source === "installed",
        runtime: t.runtime,
        version: t.version
      }));
    },
    getInstalledApps() {
      return e.apps.filter((t) => t.source !== "builtin");
    },
    openApp(t) {
      e.openApp(t);
    },
    installHmng(t, r) {
      return e.promptInstallHmng(t, r);
    },
    installHtml(t, r) {
      return e.installHtmlText(t, r);
    },
    lockScreen() {
      e.lockDesktop("signin");
    },
    logout() {
      e.logout();
    },
    returnToStartup() {
      e.returnToStartup();
    },
    verifyPackage(t) {
      return e.verifyPackage(t);
    },
    setPermissions(t, r) {
      return e.setAppPermissions(t, r);
    },
    getController() {
      return e;
    }
  };
}
function uE(e = {}) {
  const t = new CS(e);
  t.startClock();
  const r = document.querySelector("#app") || document.body;
  document.documentElement.classList.add("os-desktop-active");
  let n = null;
  try {
    r.replaceChildren(), n = Vc(tE, {
      target: r,
      props: { controller: t }
    });
  } catch (i) {
    throw console.error("[HummingOS] The desktop could not be mounted", i), i;
  }
  return rE(t), {
    controller: t,
    destroy() {
      try {
        n && ah(n);
      } catch {
      }
      t.destroy(), document.documentElement.classList.remove("os-desktop-active");
    }
  };
}
export {
  CS as DesktopController,
  uE as startDesktop
};
