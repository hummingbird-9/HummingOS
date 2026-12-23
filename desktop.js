var ha = Array.isArray, sm = Array.prototype.indexOf, ts = Array.prototype.includes, xo = Array.from, Su = Object.keys, pc = Object.defineProperty, Gr = Object.getOwnPropertyDescriptor, am = Object.getOwnPropertyDescriptors, xu = Object.prototype, om = Array.prototype, Yf = Object.getPrototypeOf, Tl = Object.isExtensible, lm = Object.prototype.hasOwnProperty, cm = () => {
};
function um(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Xf() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
var EA = 1 << 24, kr = 2048, cr = 4096, mc = 8192, Qf = 16384, ed = 32768, Ol = 1 << 25, Ao = 65536, fm = 1 << 17, rs = 1 << 19, gn = 1 << 28, TA = 1 << 20, Au = 1 << 21, vc = 1 << 22, bn = 1 << 23, dm = 1 << 27, Rn = 1 << 26, mi = /* @__PURE__ */ Symbol("$state"), td = /* @__PURE__ */ Symbol("component"), rd = /* @__PURE__ */ Symbol("legacy props"), hm = /* @__PURE__ */ Symbol("proxy path"), nd = /* @__PURE__ */ Symbol("attributes"), Pl = /* @__PURE__ */ Symbol("class"), Ml = /* @__PURE__ */ Symbol("style"), Nl = /* @__PURE__ */ Symbol("text"), js = /* @__PURE__ */ Symbol("form reset"), zl = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), pm = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var mm = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Fn = {}, Dt = /* @__PURE__ */ Symbol("uninitialized");
function vm(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Io(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function gm(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function wm(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var Me = !1;
function Xr(e) {
  Me = e;
}
var gc = !1;
function Ja(e) {
  gc = e;
}
var je;
function Qt(e) {
  if (e === null)
    throw Io(), Fn;
  return je = e;
}
function pa() {
  return Qt(/* @__PURE__ */ sn(je));
}
function x(e) {
  if (Me) {
    if (/* @__PURE__ */ sn(je) !== null)
      throw Io(), Fn;
    je = e;
  }
}
function tn(e = 1) {
  if (Me) {
    for (var t = e, r = je; t--; ) r = /* @__PURE__ */ sn(r);
    je = r;
  }
}
function Ya(e = !0) {
  for (var t = 0, r = je; ; ) {
    if (Rr(r) === 8) {
      var n = Ei(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ sn(r);
    e && Oc(r), r = i;
  }
}
function wc(e) {
  if (!e || Rr(e) !== 8)
    throw Io(), Fn;
  return Ei(e) ?? "";
}
function id(e) {
  return e === this.v;
}
function bm(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function sd(e) {
  return !bm(e, this.v);
}
function bc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function _c(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function _m(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function ym(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function km(e) {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Sm(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function xm(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Am(e) {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function ad(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function Im(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Em(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Tm(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Om(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Pm(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var pi = [];
function od() {
  var e = pi;
  pi = [], um(e);
}
function mn(e) {
  if (pi.length === 0 && !Bs) {
    var t = pi;
    queueMicrotask(() => {
      t === pi && od();
    });
  }
  pi.push(e);
}
function Mm() {
  for (; pi.length > 0; ) od();
}
var Nm = ~(kr | cr);
function Pt(e, t) {
  e.f = e.f & Nm | t;
}
function ma(e) {
  (e.f & 512) !== 0 || e.edges === null ? Pt(e, 0) : Pt(e, cr);
}
function zm(e) {
  let t = e.p;
  for (; t !== null && t.c === null; ) t = t.p;
  return t?.c ?? null;
}
function Cm(e, t) {
  return e === null && bc({ name: t }), e.c ??= new Map(zm(e) || void 0);
}
var $t = null;
function qi(e) {
  $t = e;
}
function Dm(e, t) {
  const r = Cm($t, "setContext");
  if (0)
    var n;
  return r.set(e, t), t;
}
function mt(e, t = !1, r) {
  $t = {
    p: $t,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: De,
    l: null
  };
}
function vt(e) {
  var t = $t, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) kd(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, $t = t.p, yc(e);
}
function yc(e = {}) {
  return pc(e, td, { value: !0 }), e;
}
function ns() {
  return !0;
}
var se = null;
function Lm(e, t, r, n) {
  var i = De, s = t.map(ns() ? na : kc);
  {
    n(s);
    return;
  }
  var a = e.filter((f) => !f.settled);
  if (a.length > 0) {
    var o = Rm(Me || gc), c = ld();
    (a.length === 1 ? a[0].promise : Promise.all(a.map((f) => f.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        o(a[0].run.get_batch());
        try {
          u();
        } catch (f) {
          Kr(f, i);
        } finally {
          Cl();
        }
      }
    }).finally(c);
  } else u();
  function u() {
    if (!e.some((h) => h.failed)) {
      if (r.length === 0) {
        n(s);
        return;
      }
      var f = r.map((h) => /* @__PURE__ */ Hm(h)), d = null;
      va(() => {
        for (var h of f) if (jm(h)) {
          l(h);
          return;
        }
        d !== null ? Ce.revalidate_branch(d) : d = fr(() => {
          try {
            n([...s, ...f]);
          } catch (p) {
            Kr(p, i);
          }
        });
      }, Ao);
    }
  }
}
function Rm(e = !1) {
  var t = De, r = He, n = $t, i = Ce, s = null;
  if (0) var a;
  return function(c = i) {
    rn(t), Sr(r), qi(n), Ja(e), c !== null && (t.f & 16384) === 0 && wr(c).activate();
  };
}
var Fm = !1;
function Cl(e = !0) {
  Fm = !1, Ja(!1), rn(null), Sr(null), qi(null), e && Ce?.deactivate();
}
var $m = null;
function ld() {
  var e = De, t = e.b, r = wr(Ce);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), wr(r).decrement(e);
  };
}
function wr(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function na(e) {
  var t = 2 | kr;
  return De !== null && (De.f |= rs), {
    ctx: $t,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: id,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: Dt,
    wv: 0,
    parent: De,
    ac: null
  };
}
var xn = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Hm(e, t, r, n) {
  var i = ia(Dt);
  i.f |= vc;
  var s = /* @__PURE__ */ new Set(), a = $m, o = a && Ce, c = a && [];
  function u(f = !1) {
    var d = c;
    if (d !== null) {
      c = f ? null : [], f && (o = null);
      for (const h of d) h();
    }
  }
  return zv(() => {
    var f = De, d = Xf();
    try {
      var h = e();
      if (h === Dt) return;
      var p = Promise.resolve(h), m = sr?.signal;
      p.then((k) => {
        Cl(), m?.aborted || d.resolve(k);
      }, (k) => {
        Cl(), !(m?.aborted || k === zl && a === null) && d.reject(k === zl ? xn : k);
      });
    } catch (k) {
      d.reject(k);
    }
    var w = Ce, v = ld();
    w.async_deriveds?.get(f)?.reject(xn), s.add(d), (w.async_deriveds ??= /* @__PURE__ */ new Map()).set(f, d);
    const y = (k, b = void 0) => {
      if (c !== null && b !== xn && (o ??= w, wr(w) !== wr(o))) {
        c.push(() => {
          var S = (f.f & 16384) !== 0 || (w.linked ? w.async_deriveds?.get(f) !== d : !wr(w).linked);
          y(k, S ? xn : b);
        });
        return;
      }
      if (v(), s.delete(d), b) {
        if (c !== null && o !== null && (s.size > 0 || b === xn) && wr(o) === wr(w) && wr(w).async_deriveds?.get(f) === d) {
          o = null, u();
          return;
        } else if (b === xn) return;
      }
      var A = i.equals(k) && !b && (i.f & 8388608) === 0;
      wr(w).capture(i, b ?? k, A, !!b), a !== null && (a.switch(w), a.continued.push(() => u(!0)), a = null), n?.(b), n = void 0;
    };
    d.promise.then(y, (k) => y(null, k || "unknown"));
  }), Mc(() => {
    n?.(xn), n = void 0;
    for (const f of s) f.reject(xn);
    c !== null && queueMicrotask(() => u(!0));
  }), i;
}
function jm(e) {
  return (Ge?.get(e) ?? e).v === Dt;
}
// @__NO_SIDE_EFFECTS__
function be(e) {
  const t = /* @__PURE__ */ na(e);
  return Pd(t), t;
}
// @__NO_SIDE_EFFECTS__
function kc(e) {
  const t = /* @__PURE__ */ na(e);
  return t.equals = sd, t;
}
function Bm(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) er(t[r]);
  }
}
function Eo(e) {
  var t = De, r = e.parent;
  if (!Fr && r !== null && e.v !== Dt && (r.f & 24576) !== 0)
    return vm(), ma(e), e.v;
  rn(r);
  var n = rv;
  try {
    return Bm(e), Ld(e);
  } finally {
    rn(t);
  }
}
function Xa(e) {
  var t = e;
  if (Do(t)) {
    var r = Tt?.records, n = r?.get(t), i = n === void 0 ? null : Rc(t);
    if (n !== void 0 && la(n.deps, n.dv, i)) {
      if ($n(i)) return;
      r.delete(t), $d(t, n);
    } else Eo(t);
  }
}
function Qa(e) {
  return e;
  var t, r, n, i, s, a, o, c, u;
}
function Wm(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), $c(t), t.fn !== null && (t.teardown = cm), Hc(t), zc(t));
}
function cd(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && ca(t);
}
var qt = null, ui = null, Ce = null, Pa = null, Et = null;
function Dl(e) {
  Et = e;
}
function eo(e) {
  var t = Et = {
    reverted_values: new Map(Et?.reverted_values),
    derived_cache: null,
    parent: Et
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function Sc(e, t) {
  for (var r = Et; r !== null; r = r.parent) {
    var n = r.reverted_values;
    if (t !== void 0) {
      var i = n.get(e);
      if (i === void 0 || i.v === Ds(e)) continue;
      n.set(t, {
        v: t.v,
        wv: Co(),
        e: !1,
        assigned: !1
      });
    }
    n.delete(e), r.derived_cache?.clear();
  }
}
var Ge = null;
function Ds(e) {
  return (Ge?.get(e) ?? e).v;
}
var Mn = null, Tt = null, Ll = null, Um = /* @__PURE__ */ new Set(), Zm = /* @__PURE__ */ new Set(), Bs = !1, Ws = null, Us = null, Iu = 0, Wa = 0;
function xc() {
  return ++Wa;
}
var qm = 1, il = null, Eu = 0, Rl = [], to = [];
function Gm(e) {
  for (let t = to.length - 1; t >= 0; t--) e.wv >= to[t] && Rl[t].push(e);
}
var wn = class Fl {
  id = qm++;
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
  #a = [];
  #i = null;
  #s = null;
  #n = [];
  #o = null;
  #l = null;
  is_fork = !1;
  merged = null;
  merge_requests = null;
  #h = !1;
  #f = !1;
  constructor() {
    ui === null ? qt = ui = this : (ui.next = this, this.prev = ui), ui = this;
  }
  #w() {
    return !1;
  }
  #d(t) {
    if (this.#o?.has(t)) return !0;
    if (this.#l?.has(t)) return !1;
    if ((t.f & 268435456) !== 0) return !0;
    for (var r = this.folded.length - 1; r >= 0; r--) {
      var n = this.folded[r];
      if (n.#o?.has(t)) return !0;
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
    (this.#o ??= /* @__PURE__ */ new Set()).add(t), this.#l?.delete(t);
  }
  unskip_effect(t) {
    (this.#o?.delete(t) || !this.#l?.has(t) && (t.f & 268435456) !== 0) && this.revalidate_branch(t), (this.#l ??= /* @__PURE__ */ new Set()).add(t);
  }
  get has_skipped_branches() {
    return this.#o !== null && this.#o.size > 0;
  }
  unskip_new_effect(t) {
    (this.#l ??= /* @__PURE__ */ new Set()).add(t);
  }
  revalidate_branch(t) {
    for (var r = t.first; r !== null; r = r.next) {
      var n = r.f;
      (n & 24576) === 0 && !this.#d(r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, cr), this.revalidate_branch(r));
    }
  }
  #m(t) {
    var r = [];
    for (const s of this.#n)
      if (!((s.f & 24576) !== 0 || (s.f & 6144) === 0)) {
        for (var n = s, i = !1; n.parent !== null; )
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
    if (Ce = Pa = this, this.#e !== null && this.#a.length > 0) {
      for (const k of this.#a) {
        var t = this.#e.get(k) ?? 0;
        t <= 1 ? this.#e.delete(k) : this.#e.set(k, t - 1);
      }
      this.#a.length = 0;
    }
    if (Et?.derived_cache?.clear(), this.started = !0, il = this.id, this.#s !== null) {
      for (const [k, b] of this.#s) this.#k(k, b);
      this.#s.clear();
    }
    this.activate();
    for (var r = Ws = [], n = [], i = Us = [], s = Eu + 1; this.#n.length > 0; ) {
      Iu++ > 1e3 && (this.#g(), Vm());
      var a = ++Eu, o = this.#m(a);
      Rl.push(o), to.push(a);
      try {
        for (let k = 0; k < o.length; k++) {
          var c = o[k];
          (c.f & 16384) === 0 && this.#p(c, r, n, a);
        }
      } catch (k) {
        const b = this.#w();
        if (b)
          this.#u(n), this.#u(r), this.#u(this.#n), this.#u(i);
        else {
          for (const A of this.#n) Pt(A, 0);
          for (const A of i) Pt(A, 0);
        }
        this.#n = [];
        for (const A of o) dd(A, 0);
        throw b || this.discard(), k;
      } finally {
        Rl.pop(), to.pop();
      }
      if (this.#n.length > 0) {
        for (const k of n) this.#n.push(k);
        for (const k of r) this.#n.push(k);
        n.length = 0, r.length = 0;
      }
    }
    if (Ce = null, i.length > 0) {
      var u = Fl.ensure();
      for (const k of i) (k.f & 6144) !== 0 && u.schedule(k, cr);
    }
    if (Ws = null, Us = null, this.merge_requests !== null && this.merge_requests.size > 0) {
      const k = Array.from(this.merge_requests, wr).filter((b) => b !== this && b.linked && !b.is_fork).sort((b, A) => b.id - A.id);
      if (this.merge_requests.clear(), k.length > 0) {
        this.#u(n), this.#u(r);
        for (var f = this, d = k.length; d--; ) {
          var h = k[d];
          h !== f && (h.#x(f), f = h);
        }
        return f;
      }
    }
    const p = this.#_();
    if (p)
      return this.#u(n), this.#u(r), p.#x(this), p;
    this.#I(!0), this.#A(this.#t);
    var m = Ma, w = Ui;
    try {
      Ma = !0;
      var v = Tu(n);
      Tu(r, v);
    } finally {
      Ma = m, Ui = w;
    }
    this.#i?.resolve();
    var y = Ce;
    if (!this.#e?.size && (this.#n.length === 0 || y !== null) && this.#g(), y !== null && Et !== null)
      for (const [k, b] of Et.reverted_values) y.previous.get(k)?.wv !== b.wv && Et.reverted_values.delete(k);
    return y;
  }
  #v(t) {
    return;
    var r, n;
    for (const o of r) {
      var i;
      if (i !== null)
        for (const c of i) {
          var s = c.f;
          if ((s & 2) !== 0) {
            (s & 6144) === 0 && Pt(c, cr), r.add(c);
            continue;
          }
          var a = c;
          n.has(a) || (n.add(a), (s & 155648) === 0 && !this.is_skipped(a) && this.schedule(a, cr));
        }
    }
  }
  #p(t, r, n, i) {
    t.wv = i - 1;
    for (var s = t.first; s !== null; ) {
      var a = s.f, o = (a & 96) !== 0;
      if (!(o && s.wv < i || (a & 139264) !== 0 || this.#d(s)) && s.fn !== null) {
        o ? (a & 64) !== 0 && (s.wv = i - 1) : (a & 4) !== 0 ? r.push(s) : (a & 1048576) !== 0 ? n.push(s) : Do(s) && ca(s);
        var c = s.first;
        if (c !== null) {
          s = c;
          continue;
        }
      }
      for (; s !== null; ) {
        var u = s.next;
        if (u !== null) {
          s = u;
          break;
        }
        s = s.parent;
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
    for (const [i, s] of t.current) {
      if (!this.previous.has(i)) {
        const a = t.previous.get(i);
        a && this.previous.set(i, a);
      }
      this.current.set(i, s);
    }
    for (const [i, s] of t.records ?? []) if ((i.f & 16) === 0) {
      var r = this.records?.get(i);
      (this.records ??= /* @__PURE__ */ new Map()).set(i, s), t.records?.delete(i), so(i, r);
    }
    if (t.#a.length > 0) {
      for (const i of t.#a) this.#a.push(i);
      t.#a.length = 0;
    }
    if (t.#s !== null) {
      for (const [i, s] of t.#s) this.#y(i, s);
      t.#s.clear();
    }
    const n = () => t.discard();
    this.oncommit(n), this.ondiscard(n), t.merged = this, t.#g();
  }
  #y(t, r) {
    (r === 2048 || this.#s?.get(t) !== 2048) && (this.#s ??= /* @__PURE__ */ new Map()).set(t, r);
  }
  #u(t) {
    for (var r = 0; r < t.length; r += 1) {
      var n = t[r], i = n.f & (kr | cr);
      i !== 0 && (this.#y(n, n.dv === null ? cr : i), Pt(n, 0));
    }
  }
  capture(t, r, n, i = !1, s = null) {
    var a = this.previous.get(t), o = Jm(this, t);
    a === void 0 && (a = o?.previous.get(t), a === void 0 && (t.v !== Dt || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & bn) !== 0,
      assigned: (t.f & Rn) !== 0
    }), a !== void 0 && this.previous.set(t, a)), Fr ? Sc(t) : a !== void 0 && (Et?.reverted_values.set(t, a), Et?.derived_cache?.clear());
    var c = {
      v: r,
      wv: n ? t.wv : Co(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & vc) !== 0
    };
    this.current.set(t, c), Ma && (Ui ??= /* @__PURE__ */ new Set()).add(t), Ge?.set(t, c), n && zo(), Mn?.delete(t), !this.is_fork && o !== null && o.previous.set(t, c), !this.is_fork && !n && o === null && Ym(t, c), n || (Wa++, this.mark(t, kr, s));
  }
  deactivate() {
    Ce = Pa = Tt = null;
  }
  flush() {
    var t = eo(this.previous);
    try {
      this.#c();
    } finally {
      Iu = 0, Ll = null, Ws = null, Us = null, Et = t.parent, this.deactivate();
    }
  }
  discard() {
    this.#A(this.#r), this.#g(), this.#i?.resolve();
  }
  #E() {
    return;
    for (let s = qt; s !== null; s = s.next)
      if (s !== this) {
        var t, r;
        for (const [a, o] of this.current) {
          var n = s.current.get(a);
          if (n !== void 0)
            if (t && o.v !== n.v && !n.async) s.current.set(a, o);
            else continue;
          r.push(a);
        }
        if (!(!s.started || s.current.size === 0)) {
          var i = !0;
          for (const a of s.current.keys()) if (!this.current.has(a)) {
            i = !1;
            break;
          }
          i && t ? s.discard() : r.length > 0 && (s.#v(r), Um.add(s));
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
    (this.#t ??= /* @__PURE__ */ new Map()).set(t, Nn?.size ? Nn : null);
  }
  ondiscard(t) {
    (this.#r ??= /* @__PURE__ */ new Map()).set(t, Nn?.size ? Nn : null);
  }
  #A(t) {
    t === null || t.size === 0 || (Vn(() => {
      for (const [n, i] of t) {
        if (i === null) {
          n(this);
          continue;
        }
        var r = eo();
        for (const [s, a] of i) r.reverted_values.has(s) && r.reverted_values.set(s, a);
        try {
          n(this);
        } finally {
          Et = r.parent;
        }
      }
    }), t.clear());
  }
  settled() {
    return (this.#i ??= Xf()).promise;
  }
  static ensure() {
    if (Ce === null) {
      const t = Ce = new Fl();
      Pa === null && !Bs && mn(() => {
        t.started || t.flush();
      });
    }
    return Ce;
  }
  activate() {
    Ce = this, Tt = this, il !== this.id && (il = null);
  }
  with_view(t) {
    return Tt === this ? t() : ev(() => (this.activate(), t()));
  }
  get_record(t) {
    var r = this.records?.get(t);
    return r;
    var n;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null)
      for (var s = ns(), a = i.length, o = 0; o < a; o++) {
        var c = i[o], u = c.f;
        if (!(!s && c === De)) {
          var f = (u & kr) === 0;
          if (Ov && (u & 131072) !== 0) {
            if (!this.is_fork) {
              f && Pt(c, r);
              var d = c;
              ro.size === 0 && mn(Xm), ro.set(d, this);
            }
          } else if ((u & 2) !== 0) {
            f && Pt(c, r);
            var h = c;
            Mn?.delete(h), h.mv !== Wa && (h.mv = Wa, this.mark(h, cr, n));
          } else if (f) {
            var p = c;
            (u & 16) !== 0 && hn !== null && (Pt(p, r), hn.add(p)), n !== null ? (Pt(p, r), n.push(p)) : this.schedule(p, r);
          }
        }
      }
  }
  schedule(t, r) {
    if (Ll = t, Pa === this || !this.started && !this.is_fork && t === He) {
      this.#k(t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && Tt === null) {
      this.#k(t, r);
      return;
    }
    (t.f & 2097152) === 0 && (r = cr), this.#y(t, r);
  }
  #k(t, r) {
    (t.f & 2048) === 0 && Pt(t, r), this.#n.push(t);
  }
  #I(t = !1) {
    var r = this.records;
    if (r !== null) {
      this.records = null;
      for (const [i, s] of r) {
        if ((i.f & 16386) === 0) {
          var n = !1;
          t && !n && $d(i, s), Vv(i);
        }
        so(i, s);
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
      t === null ? qt = r : t.next = r, r === null ? ui = t : r.prev = t, this.linked = !1, this.#I();
    }
  }
};
function Ac(e) {
  return ud(e);
}
function ud(e) {
  var t = Bs, r = Tt !== Ce ? Tt : null;
  Bs = !0;
  try {
    var n;
    for (e && (ud(), n = e()); ; ) {
      if (Mm(), Ce === null) return n;
      Ce.flush();
    }
  } finally {
    Bs = t, Tt = r;
  }
}
function Vm() {
  if (0) {
    var e;
    for (const r of Ce.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    xm();
  } catch (r) {
    Kr(r, Ll);
  }
}
var Ma = !1, Ui = null, hn = null, Nn = null;
function Km(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function Tu(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && !Ce?.is_skipped(i) && !Km(i) && Do(i)) {
      hn = /* @__PURE__ */ new Set();
      var s = oa;
      if (ca(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Mo(i), hn?.size > 0) {
        var a = Et;
        t !== null && eo(t);
        var o = Nn;
        Nn = new Map(t);
        try {
          for (const u of hn) {
            if ((u.f & 24576) !== 0 || Ce?.is_skipped(u)) continue;
            const f = [u];
            let d = u.parent;
            for (; d !== null; )
              hn.has(d) && (hn.delete(d), f.push(d)), d = d.parent;
            for (let h = f.length - 1; h >= 0; h--) {
              const p = f[h];
              (p.f & 24576) !== 0 || Ce?.is_skipped(p) || ca(p);
            }
          }
        } finally {
          Nn = o, hn?.clear(), Et = a;
        }
      }
      if (oa !== s && Ce !== null && Ui !== null) for (const u of Ui) {
        var c = Ce.current.get(u);
        c !== void 0 && c.wv > s && (t ??= /* @__PURE__ */ new Map()).set(u, c);
      }
    }
    Ui?.clear();
  }
  return hn = null, t;
}
function Jm(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function Ym(e, t) {
  zo(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | bn : e.f & ~bn, (e.f & 2) !== 0 && (e.f |= Rn, ma(e));
}
var ro = /* @__PURE__ */ new Map(), fd = !1, Ou = null;
function Xm() {
  Ac(() => {
    const t = ro;
    ro = /* @__PURE__ */ new Map();
    for (const [r, n] of t) {
      const i = Qm.get(r);
      (r.f & 16384) === 0 && ((r.f & 10240) === 0 && ((r.f & 4096) === 0 && Pt(r, cr), Do(r) === !1) || iv(i));
    }
  });
}
var Qm = /* @__PURE__ */ new WeakMap(), To = !1;
function ev(e) {
  var t = Ge, r = Mn, n = Tt;
  Tt = null;
  try {
    return e();
  } finally {
    Tt = n;
  }
}
function dd(e, t) {
  if (!(t !== 0 && (e.f & 32) !== 0 && e.wv < t)) {
    Pt(e, 0);
    for (var r = e.first; r !== null; )
      dd(r, t), r = r.next;
  }
}
function Pu(e, t) {
  return e.label = t, tv(e.v, t), e;
}
function tv(e, t) {
  var r;
  try {
    r = e?.[hm];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var rv = /* @__PURE__ */ new Set();
function ia(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: id,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function Z(e, t) {
  const r = ia(e, t);
  return Pd(r), r;
}
// @__NO_SIDE_EFFECTS__
function hd(e, t = !1, r = !0) {
  const n = ia(e);
  return t || (n.equals = sd), n;
}
function Zs(e) {
  if (He !== null) {
    var t = Ou && He === Ou ? fm : He.f;
    ((t & 131072) !== 0 || !Qr && (t & 4194322) !== 0) && ns() && (en === null || !en.has(e)) && Om();
  }
}
function _(e, t, r = !1) {
  return Zs(e), On(e, t, r);
}
function On(e, t, r = !1) {
  let n = r ? $e(t) : t;
  return sa(e, n, Us);
}
function nv(e, t) {
  return Zs(e), sa(e, t, Us);
}
function sa(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = Ge?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = wn.ensure();
    (e.f & 67110914) === 2050 && Eo(e), s.capture(e, t, n, !1, r), ns() && De !== null && (De.f & 6240) === 0 && $v(e);
  } else Fr && Sc(e);
  return t;
}
function iv(e) {
  nv(e, e.v + 1);
}
function Mu(e) {
  On(e, e.v + 1);
}
var sv = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function Nu(e) {
  return ((Fr && !To && e.wv <= No ? Et?.reverted_values.get(e) : void 0) ?? Ge?.get(e) ?? e).v;
}
function $e(e) {
  if (typeof e != "object" || e === null || mi in e || td in e) return e;
  const t = Yf(e);
  if (t !== xu && t !== om) return e;
  var r = /* @__PURE__ */ new Map(), n = ha(e), i = /* @__PURE__ */ Z(0), s = null, a = vi, o = (p) => {
    if (vi === a) return p();
    var m = He, w = vi;
    Sr(null), Lu(a);
    var v = p();
    return Sr(m), Lu(w), v;
  }, c = e;
  n && r.set("length", /* @__PURE__ */ Z(e.length, s));
  var u = "";
  let f = !1;
  function d(p) {
    if (!f) {
      f = !0, u = p, Pu(i, `${u} version`);
      for (const [m, w] of r) Pu(w, av(u, m));
      f = !1;
    }
  }
  var h = (p, m) => o(() => {
    var w = m?.writable ? m.value : Dt, v = /* @__PURE__ */ Z(w, s);
    try {
      v.v = $e(w);
    } catch {
    }
    return v;
  });
  return new Proxy(c, {
    defineProperty(p, m, w) {
      (!("value" in w) || w.configurable === !1 || w.enumerable === !1 || w.writable === !1) && Em(), Zs(i);
      var v = r.get(m);
      return v === void 0 ? o(() => {
        var y = /* @__PURE__ */ Z(w.value, s);
        return r.set(m, y), y;
      }) : On(v, w.value, !0), !0;
    },
    deleteProperty(p, m) {
      Zs(i);
      var w = r.get(m);
      if (w === void 0) {
        var v = Gr(p, m);
        if (v === void 0) return !0;
        w = h(m, v), r.set(m, w);
      } else if (Ds(w) === Dt)
        return Fr && Sc(w, i), !0;
      return On(w, Dt), Mu(i), !0;
    },
    get(p, m, w) {
      if (m === mi) return e;
      var v = r.get(m);
      if (v === void 0) {
        var y = m in p, k = y ? Gr(p, m) : void 0;
        (!y || k?.writable || !k && He !== null) && (v = o(() => {
          var A = k ? $e(p[m]) : Dt, S = /* @__PURE__ */ Z(A, s);
          return S;
        }), r.set(m, v));
      }
      if (v !== void 0) {
        var b = l(v);
        return b !== Dt ? b : Reflect.get(t, m, w);
      }
      return Reflect.get(p, m, w);
    },
    getOwnPropertyDescriptor(p, m) {
      this.has?.(p, m);
      var w = Reflect.getOwnPropertyDescriptor(p, m), v = r.get(m);
      if (v === void 0 && w === void 0 && He !== null && (v = h(m, w), r.set(m, v)), v !== void 0) {
        var y = l(v);
        if (y === Dt) return;
        if (w && "value" in w) w.value = y;
        else return {
          enumerable: !0,
          configurable: !0,
          value: y,
          writable: !0
        };
      }
      return w;
    },
    has(p, m) {
      if (m === mi) return !0;
      var w = r.get(m), v = w === void 0 && Reflect.has(p, m);
      return w !== void 0 || (De !== null || He !== null) && (!v || Gr(p, m)?.writable) ? (w === void 0 && (w = o(() => {
        var y = v ? $e(p[m]) : Dt, k = /* @__PURE__ */ Z(y, s);
        return k;
      }), r.set(m, w)), l(w) !== Dt || m in t) : v;
    },
    set(p, m, w, v) {
      Zs(i);
      var y = r.get(m), k = Gr(p, m), b = y === void 0 ? k !== void 0 : Ds(y) !== Dt;
      if (!b && k === void 0 && m in p && (!(Gr(t, m) ?? Gr(xu, m))?.writable || !Tl(p)))
        return !0;
      if (n && m === "length") for (var A = w; A < Ds(y); A += 1) {
        var S = r.get(A + "");
        S === void 0 && A in p && (S = h(A + "", Gr(p, A)), r.set(A + "", S)), S !== void 0 && On(S, Dt);
      }
      if (y === void 0)
        (!b || k?.writable) && (y = h(m, k), On(y, $e(w)), r.set(m, y));
      else {
        var O = o(() => $e(w));
        On(y, O);
      }
      if (k?.set && k.set.call(v, w), !b) {
        if (n && typeof m == "string") {
          var T = r.get("length"), $ = Number(m);
          Number.isInteger($) && $ >= Ds(T) && On(T, $ + 1);
        }
        Mu(i);
      }
      return !0;
    },
    ownKeys(p) {
      l(i);
      var m = Reflect.ownKeys(p).filter((y) => {
        var k = r.get(y);
        return k === void 0 || Nu(k) !== Dt;
      });
      for (var [w, v] of r) Nu(v) !== Dt && !lm.call(p, w) && m.push(w);
      return m;
    },
    setPrototypeOf() {
      Tm();
    }
  });
}
function av(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : sv.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
function $l(e) {
  try {
    if (e !== null && typeof e == "object" && mi in e) return e[mi];
  } catch {
  }
  return e;
}
function pd(e, t) {
  return Object.is($l(e), $l(t));
}
var zu, ov, md = ad, vd = ad;
function lv() {
  if (zu === void 0) {
    zu = window, ov = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    md = Gr(t, "firstChild").get, vd = Gr(t, "nextSibling").get, Tl(e) && (e[Pl] = void 0, e[nd] = null, e[Ml] = void 0, e.__e = void 0), Tl(r) && (r[Nl] = void 0);
  }
}
function cv(e) {
  return se ? se.createText(e) : document.createTextNode(e);
}
function aa() {
  return se ? se.createText("") : document.createTextNode("");
}
function yi() {
  return se ? se.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function _n(e) {
  return se ? se.getFirstChild(e) : md.call(e);
}
// @__NO_SIDE_EFFECTS__
function sn(e) {
  return se ? se.getNextSibling(e) : vd.call(e);
}
function I(e, t) {
  if (!Me) return /* @__PURE__ */ _n(e);
  var r = /* @__PURE__ */ _n(je);
  if (r === null) r = zr(je, aa());
  else if (t && Rr(r) !== 3) {
    var n = aa();
    return Gn(r, n), Qt(n), n;
  }
  return t && Oo(r), Qt(r), r;
}
function Mt(e, t = !1) {
  if (!Me) {
    var r = /* @__PURE__ */ _n(e);
    return fv(r) && Ei(r) === "" ? /* @__PURE__ */ sn(r) : r;
  }
  if (t) {
    if (Rr(je) !== 3) {
      var n = aa();
      return je && Gn(je, n), Qt(n), n;
    }
    Oo(je);
  }
  return je;
}
function L(e, t = !1) {
  if (!Me) return /* @__PURE__ */ _n(e);
  var r = I(e, t);
  return x(e), r;
}
function g(e, t = 1, r = !1) {
  let n = Me ? je : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ sn(n);
  if (!Me) return n;
  if (r) {
    if (Rr(n) !== 3) {
      var s = aa();
      return n === null ? i && dv(i, s) : Gn(n, s), Qt(s), s;
    }
    Oo(n);
  }
  return Qt(n), n;
}
function Ic(e) {
  if (se) {
    for (var t = se.getFirstChild(e); t !== null; ) {
      var r = se.getNextSibling(t);
      se.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function gd() {
  return Nn === null ? !1 : (De.f & ed) !== 0;
}
function wd(e, t, r) {
  return se ? se.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function ki() {
  return se ? se.createFragment() : document.createDocumentFragment();
}
function uv(e = "") {
  return se ? se.createComment(e) : document.createComment(e);
}
function Ec(e, t, r = "") {
  if (se) {
    se.setAttribute(e, t, r);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function Oo(e) {
  if (se || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Rr(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function fv(e) {
  return se ? !!e && Rr(e) === 8 : e instanceof Comment;
}
function Rr(e) {
  if (e != null) {
    if (se) {
      const t = se.getNodeType(e);
      return mm[t];
    }
    return e.nodeType;
  }
}
function Tc(e) {
  return se ? "" : e.nodeName;
}
function bd(e) {
  return se ? se.getLastChild(e) : e.lastChild;
}
function _d(e) {
  return se ? se.getParent(e) : e.parentNode;
}
function zr(e, t) {
  return se ? (se.insert(e, t, null), t) : e.appendChild(t);
}
function Gn(e, t) {
  if (se) {
    var r = se.getParent(e);
    se.insert(r, t, e);
    return;
  }
  e.before(t);
}
function dv(e, t) {
  if (se) {
    var r = se.getParent(e), n = se.getNextSibling(e);
    se.insert(r, t, n);
    return;
  }
  e.after(t);
}
function Oc(e) {
  if (se) {
    se.remove(e);
    return;
  }
  e.remove();
}
function hv(e, t) {
  return se ? (se.remove(t), t) : e.removeChild(t);
}
function pv(e, t) {
  if (se) {
    se.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Ei(e) {
  return se ? se.getText(e) : e.nodeValue;
}
function Pc(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function mv(e, t) {
  if (se) {
    Pc(se, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function vv(e, t) {
  if (se) {
    Pc(se, e, "checked", t);
    return;
  }
  e.checked = t;
}
function Po(e, t) {
  return se ? se.getAttribute(e, t) : e.getAttribute(t);
}
function Gi(e, t) {
  if (se) {
    se.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function Hl(e, t) {
  return se ? se.hasAttribute(e, t) : e.hasAttribute(t);
}
function gv(e, t) {
  se && _c({ operation: "innerHTML" }), e.innerHTML = t;
}
function wv(e, t) {
  return se && _c({ operation: "importNode" }), document.importNode(e, t);
}
function yd(e, t, r, n) {
  if (se) {
    se.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function bv(e, t, r, n) {
  if (se) {
    se.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function _v(e, t) {
  return se && _c({ operation: "dispatchEvent" }), e.dispatchEvent(t);
}
function yv(e, t, r, n) {
  e.style.setProperty(t, r, n);
}
function kv(e, t) {
  e.style.removeProperty(t);
}
function Sv(e, t) {
  if (se) {
    se.setAttribute(e, "style", t);
    return;
  }
  e.style.cssText = t;
}
function xv(e, t, r) {
  e.classList.toggle(t, r);
}
function Av(e) {
  var t = De;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Kr(e, t);
}
function Kr(e, t) {
  if (e === Fn) throw e;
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
function Iv(e) {
  De === null && (He === null && Sm({ rune: e }), km()), Fr && ym({ rune: e });
}
function Ev(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function an(e, t) {
  var r = De;
  r !== null && (r.f & 8192) !== 0 && (e |= mc);
  var n = {
    ctx: $t,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | kr | 512,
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
    r: se
  }, i = n;
  if ((e & 4) !== 0)
    Ws !== null ? Ws.push(n) : wn.ensure().schedule(n, kr);
  else if (t !== null) {
    try {
      ca(n);
    } catch (a) {
      throw er(n), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= Ao));
  }
  if (i !== null && (i.parent = r, r !== null && Ev(i, r), He !== null && (He.f & 2) !== 0 && (e & 64) === 0)) {
    var s = He;
    (s.effects ??= []).push(i);
  }
  return n;
}
function Tv() {
  return He !== null && !Qr;
}
function Mc(e) {
  const t = an(0, null);
  return Pt(t, 0), t.teardown = e, t;
}
function Zt(e) {
  Iv("$effect");
  var t = De.f;
  if (!He && (t & 32) !== 0 && $t !== null && !$t.i) {
    var r = $t;
    (r.e ??= []).push(e);
  } else return kd(e);
}
function kd(e) {
  return an(4, e);
}
var Ov = !1;
function Pv(e) {
  wn.ensure();
  const t = an(64 | rs, e);
  return () => {
    er(t);
  };
}
function Mv(e) {
  wn.ensure();
  const t = an(64 | rs, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? Vi(t, () => {
      er(t), n(void 0);
    }) : (er(t), n(void 0));
  });
}
function Nv(e) {
  return an(4, e);
}
function zv(e) {
  return an(vc | rs, e);
}
function Nc(e, t = 0) {
  return an(t, e);
}
function V(e, t = [], r = [], n = []) {
  Lm(n, t, r, (i) => {
    an(0, () => {
      e(...i.map(l));
    });
  });
}
function va(e, t = 0) {
  var r = an(16 | t, e);
  return r;
}
function fr(e) {
  return an(32 | rs, e);
}
function Sd(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = Fr, n = No, i = Et, s = He;
    Du(!0), Sr(null);
    try {
      t.call(null);
    } catch (a) {
      Kr(a, e.parent);
    } finally {
      Du(r, n), Dl(i), Sr(s);
    }
  }
}
function zc(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    $c(n);
    var i = n.next;
    (n.f & 64) !== 0 ? (r !== null && Mo(n), xd(n)) : er(n, t), n = i;
  }
}
function Cv(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 64) !== 0 ? (Mo(t), xd(t)) : (t.f & 32) === 0 && er(t), t = r;
  }
}
function xd(e) {
  e.parent = e.prev = e.next = null, Gm(e);
}
function er(e, t = !0) {
  var r = !1, n = null;
  t && e.nodes !== null && e.nodes.end !== null && (Dv(e.nodes.start, e.nodes.end), r = !0), e.f |= Ol, zc(e, t && !r), Hc(e);
  var i = e.nodes && e.nodes.t;
  if (i !== null) for (const a of i) a.stop();
  Sd(e), e.f ^= Ol, e.f |= Qf;
  var s = e.parent;
  s !== null && s.first !== null && Mo(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Dv(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ sn(e);
    Oc(e), e = r;
  }
}
function Mo(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function Vi(e, t, r = !0) {
  var n = [];
  e.f |= 256, Ad(e, n, !0);
  var i = () => {
    r && er(e), t && t();
  }, s = n.length;
  if (s > 0) {
    var a = Et, o = () => {
      if (!--s) {
        var u = Et;
        try {
          a && (a.derived_cache?.clear(), Dl(a)), i();
        } finally {
          a && Dl(u);
        }
      }
    };
    for (var c of n) c.out(o);
  } else i();
}
function Ad(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= mc;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const o of n) (o.is_global || r) && t.push(o);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 268435520) === 0) {
        var a = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        Ad(i, t, a ? r : !1);
      }
      i = s;
    }
  }
}
function zn(e) {
  if ((e.f & 8448) !== 0) {
    var t = (e.f & gn) === 0;
    t && (e.f &= -257), Id(e, !0, t);
  }
}
function Id(e, t, r) {
  e.f &= ~mc;
  var n = !1;
  ((e.f & 6144) !== 0 || n) && wn.ensure().schedule(e, cr);
  for (var i = e.first; i !== null; ) {
    var s = i.next, a = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
    (i.f & 268435776) === 0 && Id(i, a ? t : !1, r), i = s;
  }
  var o = e.nodes && e.nodes.t;
  if (r && o !== null)
    for (const c of o) (c.is_global || t) && c.in();
}
function Cc(e, t) {
  if (e.nodes)
    for (var r = null, n = e.nodes.start, i = e.nodes.end; n !== null; ) {
      var s = n === i ? null : /* @__PURE__ */ sn(n);
      zr(t, n), n = s;
    }
}
var Lv = null;
function Rv(e) {
  Me && /* @__PURE__ */ _n(e) !== null && Ic(e);
}
var Cu = !1;
function Ed() {
  Cu || (Cu = !0, yd(document, "reset", (e) => {
    if (!(e.target instanceof HTMLFormElement)) return;
    const t = e.target;
    Promise.resolve().then(function r() {
      if (e.eventPhase !== Event.NONE) {
        setTimeout(r);
        return;
      }
      if (!e.defaultPrevented) {
        var n = Reflect.get(HTMLFormElement.prototype, "elements", t);
        for (const i of n) i[js]?.();
      }
    });
  }, { capture: !0 }));
}
function no(e) {
  var t = He, r = De;
  Sr(null), rn(null);
  try {
    return e();
  } finally {
    Sr(t), rn(r);
  }
}
function Fv(e, t, r, n = r) {
  e.addEventListener(t, () => no(r));
  const i = e[js];
  i ? e[js] = () => {
    i(), n(!0);
  } : e[js] = () => n(!0), Ed();
}
function Td(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || $l(r) === t) : e.includes(t);
}
var Fr = !1, No = 0;
function Du(e, t = oa) {
  Fr = e, No = t;
}
var Od = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, He = null, Ua = null, Qr = !1;
function Sr(e) {
  He = e;
}
var De = null;
function rn(e) {
  De = e;
}
var en = null;
function Pd(e) {
  He !== null && ((He.f & 2097152) !== 0 || (He.f & 2) !== 0) && (en ??= /* @__PURE__ */ new Set()).add(e);
}
var xt = null, qs = null, Zr = null;
function $v(e) {
  Ua !== null && (Zr ??= []).push(e);
}
var oa = 1, Md = [], _r = 1, Zi = 1;
function Dc() {
  return Zi - _r - (xt === null ? 0 : xt.length);
}
var Hv = 0, vi = 0;
function Lu(e) {
  vi = e;
}
var Cn = 0, Dn = null, io = 0, jl = 0;
function zo() {
  (Cn !== 0 || Ge !== null) && (Dn?.clear(), jl++, io = xc());
}
function jv() {
  Cn = 0, Dn = null;
}
function Bv(e) {
  if (Dn !== null) {
    var t = Dn.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Co(e = !1) {
  return e || zo(), ++oa;
}
function Nd(e) {
  return Ge === null ? (Xa(e), e.wv) : (e.f & 2) !== 0 ? Qa(e).wv : (Ge.get(e) ?? e).wv;
}
function la(e, t, r = null) {
  if (e !== null) {
    Cn !== 0 && Ge !== null && (Cn += t.length, Cn > 1e5 && (Dn ??= /* @__PURE__ */ new Map()));
    for (var n = 0; n < t.length; n++) {
      var i = Nd(e[n]);
      if ($n(r)) return !0;
      if (i !== t[n]) return !1;
    }
  }
  return !0;
}
function Lc(e, t, r = null, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    if ($n(r)) return !1;
    var s = e[i];
    if ((s.f & 2) === 0) {
      if (Nd(s) > t) return !0;
      continue;
    }
    var a = s;
    if (Ge === null ? Xa(s) : a = Qa(s), $n(r)) return !1;
    if (a.wv > t) {
      if (a === s ? (s.f & 67108864) !== 0 : !("dv" in a)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(a)) continue;
      if (Lc(a.deps, t, r, n)) return !0;
      n.add(a);
    }
  }
  return !1;
}
function zd(e) {
  return (e.f & 4194320) !== 0 && Tt?.get_record(e) || e;
}
function Rc(e) {
  var t = (e.f & 2) !== 0 ? e.parent : e;
  return $n(t) ? null : t;
}
function $n(e) {
  return e !== null && (e.f & 16384) !== 0;
}
function Do(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67110912) === 2048) return !0;
  var r = Rc(e);
  if ((t & 67108864) !== 0) {
    if (Lc(e.deps, e.wv, r)) return !0;
  } else {
    var n = zd(e), i = n.deps, s = n.dv;
    if (s === null) return !0;
    if (Cn !== 0 && (t & 514) === 2 && Ge === null) {
      var a = e, o = io;
      if (a.mv === o) return !1;
      if (!la(i, s, r)) return !0;
      o === io && !$n(r) && (a.mv = o);
    } else if (!la(i, s, r)) return !0;
  }
  return $n(r) || (t & 512) !== 0 && Pt(e, 0), !1;
}
function Cd(e, t, r, n = kr) {
  var i = e.reactions;
  if (i !== null && !(en !== null && en.has(e)))
    for (var s = 0; s < i.length; s++) {
      var a = i[s];
      if ((a.f & 2) !== 0) {
        var o = a;
        if (o.mv === r) continue;
        o.mv = r, Cd(o, t, r, cr);
      } else t === a && wn.ensure().schedule(t, n);
    }
}
var sr = null, Cr = !1;
function Hn(e) {
  Cr && e && no(() => e.abort(zl));
}
function so(e, t, r = !1) {
  if (!(!Cr || !t?.ac)) {
    for (var n = qt; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === Tt || Fc(Ce, n)))) return;
    Hn(t.ac), t.ac = null;
  }
}
function Wv(e, t) {
  var r = Ce, n = (t & 2) !== 0;
  if (!(n && Fr && !To)) {
    var i = r === null || !r.is_fork;
    so(e, Tt?.records?.get(e), !0), (n ? Ge === null || i && Uv(e) : i) && Hn(e.ac);
    for (var s = qt; s !== null; s = s.next) Fc(r, s) && so(e, s.records?.get(e), !0);
  }
}
function Dd(e) {
  Hn(e.ac), e.ac = sr;
}
function Uv({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function Fc(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (Ge === null || t.previous.size === 0 || e.folded.includes(t));
}
function $c(e) {
  if (!Cr || (e.f & 134217728) === 0) return !1;
  e.f ^= dm, Hn(e.ac), e.ac = null;
  for (var t = qt; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (Hn(r.ac), r.ac = null);
  }
  return !0;
}
function Zv(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : Tt !== null && Tt === Ce;
}
function Ld(e) {
  const t = Ce;
  var r = xt, n = _r, i = qs, s = Zr, a = He, o = Ua, c = en, u = $t, f = Qr, d = vi, h = e.f, p = e.deps;
  _r = Zi, xt = null, qs = null, Zr = null, He = (h & 96) === 0 ? e : null, en = null, Ua = e, qi(e.ctx), Qr = !1, vi = ++Hv;
  var m = sr;
  sr = null, Cr && (h & 134217728) !== 0 && Wv(e, h);
  try {
    e.f |= Au;
    var w = (0, e.fn)();
    if (e.f |= ed, Fu(e, h, w, !1), Zr !== null && ns() && !Qr && Zi > _r && (e.f & 6146) === 0)
      for (var v = xc(), y = 0; y < Zr.length; y++) Cd(Zr[y], e, v);
    return Zr !== null && a !== null && a === o && a !== e && (s === null ? s = Zr : s.push(...Zr)), w;
  } catch (A) {
    var k = A;
    try {
      if (fd && (h & 2) !== 0) throw A;
      k = Av(A);
    } finally {
      Fu(e, h, k, k === A);
    }
    return k;
  } finally {
    var b = sr?.signal;
    Cr && t !== null && b !== void 0 && b.addEventListener("abort", () => {
      if (Ce !== null) {
        const A = wr(t);
        A !== Ce && A.linked && !A.is_fork && (Ce.merge_requests ??= /* @__PURE__ */ new Set()).add(A);
      }
    }), xt !== null && Ru(xt, xt.length), p !== null && Ru(p, Dc()), e.f ^= Au, Zi = _r, _r = n, xt = r, qs = i, Zr = s, He = a, Ua = o, en = c, qi(u), Qr = f, vi = d, sr = m;
  }
}
function Ru(e, t) {
  if (_r === 1) for (let r = 0; r < t; r++) e[r].rv = 0;
  else for (let r = t - 1; r >= 0; r--) e[r].rv = Md.pop();
}
function Fu(e, t, r, n) {
  var i = e.deps, s = Zi - _r, a = e.dv;
  if ((e.f & 16384) !== 0) {
    Hn(sr);
    return;
  }
  if (Cr && sr !== null && (e.f & 134217728) === 0 && (Hn(sr), sr = null), (t & 2) !== 0 && Fr && !To) {
    Jv(i, s, t, r, n);
    return;
  }
  if ((t & 2) !== 0 && Ge === null && qt !== null && qt.next !== null && Fd(e, t), xt === null && Ge === null && a !== null && s === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var o = 0; o < s; o++) a[o] = i[o].wv;
    a.length !== s && (a.length = s), (t & 2) !== 0 && Rd(e, r, n), Cr && (e.ac || sr) && Dd(e);
    return;
  }
  qv(e, t, s, r, n);
}
function Rd(e, t, r) {
  if (fd && r) {
    e.dv = null, Pt(e, kr);
    return;
  }
  var n = e.f & ~Rn;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Co(!0), n = r ? n | bn : n & ~bn), e.f = n, ma(e);
}
function qv(e, t, r, n, i) {
  var s = Zv(t), a = e.deps, o = a, c = Dc();
  (xt !== null || c !== a?.length) && (o = c === 0 ? xt : a.slice(0, c).concat(xt ?? []));
  var u = (!s && Ge === null ? e.dv : qs) ?? [];
  if (Ge === null) for (var f = 0; f < r; f++) u[f] = o[f].wv;
  else for (f = 0; f < r; f++) {
    var d = o[f];
    (d.f & 2) === 0 ? u[f] = (Ge.get(d) ?? d).wv : u[f] ??= -1;
  }
  if (Ge !== null && (t & 2) !== 0) {
    var h = e, p = Ge.get(h);
    for (s = p !== void 0 && p.wv !== h.wv, f = 0; !s && f < r; f++)
      d = o[f], s = u[f] !== d.wv || (d.f & 6144) !== 0;
    s || Fd(h, t);
  }
  u.length !== r && (u.length = r);
  var m = s || Hd(e), w = Tv() && (e.f & 512) !== 0, v = e.edges;
  if (s && v !== null) {
    if (xt !== null) {
      e.edges = v = v.slice();
      for (d of xt) ts.call(v, d) || (v.push(d), w && (d.reactions ??= []).push(e));
    }
  } else if (!m && v === a) {
    if (v !== null) for (f = c; f < v.length; f++) ao(e, v[f]);
    if (w && xt !== null) for (d of xt) (d.reactions ??= []).push(e);
    e.edges = o;
  } else {
    var y = new Set(o);
    if (m) for (var k = qt; k !== null; k = k.next) for (d of k.records?.get(e)?.deps ?? []) y.add(d);
    var b = m ? Array.from(y) : o;
    for (d of v ?? []) y.delete(d) || ao(e, d);
    if (w) for (d of y) (d.reactions ??= []).push(e);
    e.edges = b;
  }
  if (s) {
    var A = Tt;
    (A.records ??= /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: u,
      v: n,
      e: i,
      wv: Gv(e, A, n, i),
      ac: sr
    } : {
      deps: o,
      dv: u,
      ac: sr
    });
  } else
    e.deps = o, e.dv = u, Cr && (e.ac || sr) && Dd(e), (t & 2) !== 0 && (Rd(e, n, i), Tt?.records?.delete(e));
}
function Fd(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = Cr ? e.ac : null, s = i !== null && Ce !== null && Ce.is_fork && !i.signal.aborted, a = qt; a !== null; a = a.next) a !== Tt && !a.records?.has(e) && (i === null || s || Fc(Ce, a)) && (n ??= {
      deps: e.deps,
      dv: r.slice(),
      v: e.v,
      wv: e.wv,
      e: (t & bn) !== 0
    }, (a.records ??= /* @__PURE__ */ new Map()).set(e, n));
    s && n !== void 0 && (n.ac = i, e.ac = null);
  }
}
function Gv(e, t, r, n) {
  return e.wv;
  if (!n) {
    var i;
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
}
function $d(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | bn : r.f & ~bn) & ~Rn, ma(r);
  }
  Cr && Hn(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function Hd(e) {
  for (var t = qt; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Vv(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || Hd(e))) {
    for (var n of t) (r === null || !ts.call(r, n)) && ao(e, n);
    e.edges = r;
  }
}
function jd(e, t) {
  var r = e.reactions ??= [];
  ts.call(r, t) || r.push(t);
}
function ao(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = sm.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (xt === null || !ts.call(xt, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, Mn?.delete(s)), s.v !== Dt && ma(s), Cr && $c(s)) {
      zo(), Pt(s, kr), s.dv = null;
      for (var a = qt; a !== null; a = a.next) a.records?.delete(s);
      Mn?.delete(s);
    }
    Wm(s), Hc(s);
  }
}
function Hc(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) ao(e, t[r]);
}
function ca(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    Pt(e, 0);
    var r = De;
    De = e;
    var n = null;
    if (0)
      var i, s;
    try {
      if ((t & 16777232) !== 0 ? Cv(e) : zc(e), Sd(e), (e.f & 16384) !== 0) return;
      var a = Ld(e);
      if (e.teardown = typeof a == "function" ? a : null, (t & 96) === 0 && (e.wv = oa), 0)
        for (var o of e.edges) ;
    } finally {
      De = r;
    }
  }
}
async function ir() {
  await Promise.resolve(), Ac();
}
function l(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  Lv?.add(e);
  var i = null, s = !1;
  if (He !== null && !Qr && !(De !== null && (De.f & 16384) !== 0) && (en === null || !en.has(e))) {
    n = r && (e.f & 512) === 0 && (He.f & 512) !== 0;
    var a = He.deps;
    if ((He.f & 2097152) !== 0)
      e.rv < _r && (_r !== 1 && Md.push(e.rv), e.rv = Zi++, xt !== null ? xt.push(e) : (a === null || a[e.rv - _r] !== e) && (xt = [e])), s = !0;
    else {
      i = He;
      var o = He.edges;
      (o === null || !ts.call(o, e)) && (He.edges = o === null ? [e] : [...o, e]), jd(e, He);
    }
  }
  if (0) {
    if (!Qr && Tt === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (He === null || (He.f & 2097152) === 0) && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var c;
    if (0 && !e.trace) {
      if (c)
        var u, f;
    }
  }
  if (Fr && !To) {
    var d = Wd(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var h;
  if (r) {
    var p = e, m = (t & 32768) === 0 && p.edges === null;
    if (n && (p.f |= 512), (t & 512) === 0 && !m) {
      var w = Cn === 0;
      w && (Cn = 1, io = xc());
      try {
        Ge === null ? Xa(p) : h = Qa(p);
      } finally {
        w && jv(), n && (cd(p), Bd(p));
      }
    } else Ge === null ? Xa(p) : h = Qa(p);
    if (h !== void 0 && s) {
      var v = e.rv - _r, y = qs ??= new Array(v + 1), k = y[v];
      k === void 0 ? y[v] = h.wv : k !== h.wv && (y[v] = -1);
    }
  } else Ge !== null && (h = Ge.get(e));
  if (i !== null && Kv(i, e, h === void 0 ? e.wv : h.wv), h !== void 0 && h !== e) {
    if (h.e) throw h.v;
    return h.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Kv(e, t, r) {
  var n = zd(e), i = n.deps;
  n.dv !== null && (i === null || !ts.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function Bd(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      jd(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (cd(t), Bd(t));
}
function Jv(e, t, r, n, i) {
  for (var s = 0, a = Dc(), o = 0; o < t; o++) {
    var c = o < a ? e[o] : xt[o - a];
    s = Math.max(s, Ud(c));
  }
  Od = {
    v: n,
    wv: s,
    e: i,
    assigned: (r & Rn) !== 0
  };
}
function Wd(e) {
  var t = e.wv > No ? void 0 : Et?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (Et ?? eo()).derived_cache ??= /* @__PURE__ */ new Map(), i = n.get(r);
  if (i !== void 0) return i;
  var s = t ?? Ge?.get(r), a = s === void 0 ? (r.f & Rn) !== 0 : s.assigned, o = s === void 0 && !a ? r.dv : null, c = r.deps ?? [], u = a || o !== null, f = o?.length ?? c.length;
  s ??= {
    v: r.v,
    wv: r.wv,
    e: (r.f & bn) !== 0,
    assigned: (r.f & Rn) !== 0
  };
  for (var d = 0; u && d < f; d++) {
    var h = Ud(c[d]);
    u = o === null ? h <= s.wv : h === o[d];
  }
  return u ? i = s : (Eo(r), i = Od, s.wv < i.wv && !s.e && !i.e && r.equals.call(s, i.v) && (i.wv = s.wv)), n.set(r, i), i;
}
function Ud(e) {
  return (Wd(e) ?? Ge?.get(e) ?? e).wv;
}
function Vn(e) {
  var t = Qr;
  try {
    return Qr = !0, e();
  } finally {
    Qr = t;
  }
}
var Yv = [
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
], PA = [
  ...Yv,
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
], Xv = ["touchstart", "touchmove"];
function Qv(e) {
  return Xv.includes(e);
}
var eg = [
  "$state",
  "$state.raw",
  "$state.deep",
  "$derived",
  "$derived.deep",
  "$derived.by"
], MA = [
  ...eg,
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
], Ls = /* @__PURE__ */ Symbol("events"), Za = /* @__PURE__ */ Symbol("propagation stopped at"), Zd = /* @__PURE__ */ new Set(), Bl = /* @__PURE__ */ new Set();
function Gs(e) {
  if (!Me) return;
  Gi(e, "onload"), Gi(e, "onerror");
  const t = e.__e;
  t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
    e.isConnected && _v(e, t);
  }));
}
function tg(e, t, r, n = {}) {
  var i = se != null;
  function s(...a) {
    if (i) return no(() => r?.apply(this, a));
    var o = a[0];
    if (n.capture || Wl.call(t, o), n.capture || o[Za] !== t) return no(() => r?.call(this, o));
  }
  return yd(t, e, s, n), s;
}
function Yt(e, t, r, n, i) {
  var s = {
    capture: n,
    passive: i
  }, a = tg(e, t, r, s);
  se == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Mc(() => {
    bv(t, e, a, s);
  });
}
function z(e, t, r) {
  (t[Ls] ??= {})[e] = r;
}
function Ht(e) {
  for (var t = 0; t < e.length; t++) Zd.add(e[t]);
  for (var r of Bl) r(e);
}
var Na = /* @__PURE__ */ new Map();
function rg(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if (!t.has(s)) {
        t.add(s);
        var a = Qv(s);
        for (const u of [e, document]) {
          var o = Na.get(u);
          o === void 0 && (o = /* @__PURE__ */ new Map(), Na.set(u, o));
          var c = o.get(s);
          c === void 0 ? (u.addEventListener(s, Wl, { passive: a }), o.set(s, 1)) : o.set(s, c + 1);
        }
      }
    }
  };
  return r(xo(Zd)), Bl.add(r), () => {
    for (var n of t) for (const a of [e, document]) {
      var i = Na.get(a), s = i.get(n);
      --s == 0 ? (a.removeEventListener(n, Wl), i.delete(n), i.size === 0 && Na.delete(a)) : i.set(n, s);
    }
    Bl.delete(r);
  };
}
var sl = null, al = !1;
function Wl(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[Za] === t)) {
    r || delete e[Za];
    var n = t.ownerDocument, i = e.type, s = e.composedPath?.() || [], a = s[0] || e.target;
    sl = e, al || (al = !0, setTimeout(() => {
      al = !1, sl = null;
    }));
    var o = 0, c = sl === e && e[Ls];
    if (c) {
      var u = s.indexOf(c);
      if (u !== -1 && (t === document || t === window)) {
        e[Ls] = t;
        return;
      }
      var f = s.indexOf(t);
      if (f === -1) return;
      u <= f && (o = u);
    }
    if (a = s[o] || e.target, a !== t) {
      pc(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || n;
        }
      });
      var d = He, h = De;
      Sr(null), rn(null);
      try {
        for (var p, m = []; a !== null && a !== t; ) {
          try {
            var w = a[Ls]?.[i];
            w != null && (!a.disabled || e.target === a) && w.call(a, e);
          } catch (v) {
            p ? m.push(v) : p = v;
          }
          if (e.cancelBubble) {
            r || (e[Za] = t);
            break;
          }
          o++, a = o < s.length ? s[o] : null;
        }
        if (p) {
          for (let v of m) queueMicrotask(() => {
            throw v;
          });
          throw p;
        }
      } finally {
        a = null, e[Ls] = t, delete e.currentTarget, Sr(d), rn(h);
      }
    }
  }
}
var ng = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function ig(e) {
  return ng?.createHTML(e) ?? e;
}
function sg(e) {
  var t = wd("template");
  return gv(t, ig(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Ln(e, t) {
  var r = De;
  r.nodes === null && (r.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function W(e, t) {
  var r = (t & 1) !== 0, n, i = !e.startsWith("<!>");
  return () => {
    if (Me)
      return Ln(je, null), je;
    n === void 0 && (n = sg(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ _n(n)));
    var s = wv(n, !0);
    return r ? Ln(/* @__PURE__ */ _n(s), bd(s)) : Ln(s, s), s;
  };
}
function Or(e = "") {
  if (!Me) {
    var t = cv(e + "");
    return Ln(t, t), t;
  }
  var r = je;
  return Rr(r) !== 3 ? (Gn(r, r = aa()), Qt(r)) : Oo(r), Ln(r, r), r;
}
function Nr() {
  if (Me)
    return Ln(je, null), je;
  var e = ki(), t = uv(""), r = yi();
  return zr(e, t), zr(e, r), Ln(t, r), e;
}
function C(e, t) {
  if (Me) {
    var r = De;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = je), pa();
    return;
  }
  e !== null && Gn(e, t);
}
var ag = Ao | rs, $u = !1, og = class {
  parent;
  is_pending = !1;
  transform_error;
  #t;
  #r = Me ? je : null;
  #e;
  #a;
  #i;
  #s = null;
  #n = null;
  #o = null;
  #l = null;
  local_pending_count = 0;
  #h = !1;
  #f = [];
  effect_pending = null;
  effect_pending_subscriber = null;
  constructor(e, t, r, n) {
    this.#t = e, this.#e = t, this.#a = (i) => {
      var s = De;
      s.b = this, s.f |= 128, r(i);
    }, this.parent = De.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), this.#i = va(() => {
      if (Me) {
        const i = wc(this.#r);
        pa();
        const s = !1;
        if (i.startsWith("[?")) {
          const a = JSON.parse(i.slice(2));
          this.#d(a);
        } else s ? this.#b() : this.#w();
      } else this.#v();
    }, ag), Me && (this.#t = je);
  }
  #w() {
    var e = Me;
    try {
      this.#s = fr(() => this.#a(this.#t));
    } catch (t) {
      e && Xr(!0), this.error(t);
    }
  }
  #d(e) {
    const t = this.#e.failed, { reset: r, invoke_onerror: n } = this.#m(e);
    mn(n), t && (this.#o = fr(() => {
      t(this.#t, () => e, () => r);
    }));
  }
  #m(e) {
    var t = !1, r = !1;
    const n = () => {
      if (!this.#c()) {
        if (t) {
          wm();
          return;
        }
        t = !0, r && Pm(), this.#o !== null && Vi(this.#o, () => {
          this.#o = null;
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
          } catch (s) {
            Kr(s, this.#i && this.#i.parent);
          }
      }
    };
  }
  #c() {
    return (this.#i.f & (Qf | Ol)) !== 0;
  }
  #b() {
    const e = this.#e.pending;
  }
  #v() {
    try {
      this.local_pending_count = 0, this.#s = fr(() => {
        this.#a(this.#t);
      });
      const r = void 0;
      var e = wn.ensure();
      if (r && !this.is_ready(e)) {
        this.is_pending = !0;
        var t = this.#l = ki();
        Cc(this.#s, t), this.#n = fr(() => r(this.#t)), Zm.add(this);
      }
    } catch (r) {
      this.error(r);
    }
  }
  defer_effect(e) {
    this.#f.push(e);
  }
  #p(e) {
    var t = De, r = He, n = $t;
    rn(this.#i), Sr(this.#i), qi(this.#i.ctx);
    var i = null;
    try {
      return wn.ensure().with_view(e);
    } finally {
      rn(t), Sr(r), qi(n);
    }
  }
  is_ready(e) {
    return e.is_boundary_ready(this.#s);
  }
  reveal() {
    if (this.is_pending = !1, this.#n && Vi(this.#n, () => {
      this.#n = null;
    }), this.#l) {
      var e = null;
      Gn(this.#t, this.#l), this.#l = null;
    }
  }
  queue_effects(e) {
    for (const t of this.#f)
      Pt(t, kr), e.push(t);
    this.#f.length = 0;
  }
  update_effect_pending(e) {
  }
  error(e) {
    if (e === Fn || !$u || !this.#e.onerror && !this.#e.failed) throw e;
    this.#_(e);
  }
  #_(e) {
    if (!$u) return;
    this.#s && (er(this.#s), this.#s = null), this.#n && (er(this.#n), this.#n = null), this.#o && (er(this.#o), this.#o = null), Me && (Qt(this.#r), tn(), Qt(Ya()));
    let t = this.#e.failed;
    const r = (n) => {
      if (this.#c()) return;
      const { reset: i, invoke_onerror: s } = this.#m(n);
      s(), t && !this.#c() && (this.#o = this.#p(() => {
        try {
          return fr(() => {
            var a = De;
            a.b = this, a.f |= 128, t(this.#t, () => n, () => i);
          });
        } catch (a) {
          return Kr(a, this.#i.parent), null;
        }
      }));
    };
    mn(() => {
      if (!this.#c()) {
        var n;
        try {
          n = this.transform_error(e);
        } catch (i) {
          Kr(i, this.#i && this.#i.parent);
          return;
        }
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(r, (i) => Kr(i, this.#i && this.#i.parent)) : r(n);
      }
    });
  }
}, Hu = !0;
function F(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[Nl] ??= Ei(e)) && (e[Nl] = r, pv(e, `${r}`));
}
function jc(e, t) {
  return qd(e, t);
}
function lg(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = Me, i = je;
  try {
    for (var s = /* @__PURE__ */ _n(r); s && (Rr(s) !== 8 || Ei(s) !== "["); ) s = /* @__PURE__ */ sn(s);
    if (!s) throw Fn;
    Xr(!0), Qt(s);
    const a = qd(e, {
      ...t,
      anchor: s
    });
    return Xr(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== Fn && console.warn("Failed to hydrate: ", a), t.recover === !1 && Am(), Ic(r), Xr(!1), jc(e, t);
  } finally {
    Xr(n), Qt(i);
  }
}
function qd(e, t) {
  var r = void 0, n = gc;
  Ja(!1);
  try {
    return cg(e, t);
  } finally {
    Ja(n);
  }
}
function cg(e, { target: t, anchor: r, props: n = {}, events: i, context: s, intro: a = !0, transformError: o, renderer: c }) {
  var u = void 0, f = Mv(() => {
    var d = r ?? zr(t, yi());
    new og(d, { pending: () => {
    } }, (p) => {
      mt({});
      var m = $t;
      if (s && (m.c = s), i && (n.$$events = i), Me && Ln(p, null), Hu = a, u = e(p, n) || yc(), Hu = !0, Me && (De.nodes.end = je, je === null || Rr(je) !== 8 || Ei(je) !== "]"))
        throw Io(), Fn;
      vt();
    }, o);
    var h = c ? null : rg(t);
    return () => {
      if (h?.(), d !== r) {
        var p = _d(d);
        p && hv(p, d);
      }
    };
  });
  return Ul.set(u, f), u;
}
var Ul = /* @__PURE__ */ new WeakMap();
function Gd(e, t) {
  const r = Ul.get(e);
  return r ? (Ul.delete(e), r(t)) : Promise.resolve();
}
var Vd = class {
  anchor;
  #t = /* @__PURE__ */ new Map();
  #r = /* @__PURE__ */ new Map();
  #e = /* @__PURE__ */ new Map();
  #a = /* @__PURE__ */ new Set();
  #i = !0;
  #s = null;
  #n = null;
  constructor(e, t = !0) {
    this.anchor = e, this.#i = t, this.#s = se;
  }
  #o(e, t) {
    if (this.#t.has(t)) {
      if (e && t.is_skipped(e)) {
        Pt(e, kr), this.#l(t);
        return;
      }
      var r = null, n = this.#t.get(t), i = this.#r.get(n);
      if (i)
        zn(i), this.#a.delete(n);
      else {
        var s = this.#e.get(n);
        s && (this.#r.set(n, s.effect), this.#e.delete(n), Oc(bd(s.fragment)), Gn(this.anchor, s.fragment), i = s.effect, i.f &= ~gn, zn(i));
      }
      this.#l(t);
      for (const [a, o] of this.#r) {
        if (a === n || this.#a.has(a)) continue;
        const c = () => {
          if (Array.from(this.#t.values()).includes(a)) {
            var u = ki();
            Cc(o, u), o.f |= gn, zn(o), zr(u, yi()), this.#e.set(a, {
              effect: o,
              fragment: u
            });
          } else er(o);
          this.#a.delete(a), this.#r.delete(a);
        };
        this.#i || !i ? (this.#a.add(a), Vi(o, c, !1)) : c();
      }
    }
  }
  #l = (e) => {
    for (const r of this.#t.keys()) (r === e || !r.linked) && this.#t.delete(r);
    const t = Array.from(this.#t.values());
    for (const [r, n] of this.#e) t.includes(r) || (er(n.effect), this.#e.delete(r));
  };
  ensure(e, t) {
    var r = Ce, n = gd();
    if (t && !this.#r.has(e) && !this.#e.has(e))
      if (n) {
        var i = ki(), s = yi();
        zr(i, s);
        var a = fr(() => t(s));
        a.f |= gn, r.unskip_new_effect(a), this.#e.set(e, {
          effect: a,
          fragment: i
        });
      } else this.#r.set(e, fr(() => t(this.anchor)));
    if (this.#t.set(r, e), Me && (this.anchor = je), n) {
      for (const [c, u] of this.#r) c === e ? r.unskip_effect(u) : r.skip_effect(u);
      for (const [c, u] of this.#e) c === e ? r.unskip_effect(u.effect) : r.skip_effect(u.effect);
      this.#n ??= this.#o.bind(this, De), r.oncommit(this.#n), r.ondiscard(this.#l);
    } else if (this.#o(null, r), r !== null && r.has_skipped_branches) {
      var o = this.#r.get(e);
      o !== void 0 && r.unskip_effect(o);
    }
  }
};
function fe(e, t, r = !1) {
  var n;
  Me && (n = je, pa());
  var i = new Vd(e);
  function s(a, o) {
    if (Me) {
      var c = wc(n);
      if (a !== parseInt(c.substring(1))) {
        var u = Ya();
        Qt(u), i.anchor = u, Xr(!1), i.ensure(a, o), Xr(!0);
        return;
      }
    }
    i.ensure(a, o);
  }
  va(() => {
    var a = !1;
    t((o, c = 0) => {
      a = !0, s(c, o);
    }), a || s(-1, null);
  }, r ? Ao : 0);
}
var ug = /* @__PURE__ */ Symbol("NaN");
function fg(e, t, r) {
  Me && pa();
  var n = new Vd(e), i = !ns();
  va(() => {
    var s = t();
    s !== s && (s = ug), i && s !== null && typeof s == "object" && (s = {}), n.ensure(s, r);
  });
}
function Jt(e) {
  return typeof e == "object" ? dg(e) : e ?? "";
}
var oo = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function dg(e) {
  var t = [], r = /* @__PURE__ */ new Map();
  function n(a) {
    var o = t.length;
    if (t.push(a), !oo.test(a)) {
      var c = r.get(a);
      c ? c.push(o) : r.set(a, [o]);
    }
  }
  function i() {
    for (t.pop(); t[t.length - 1] === ""; ) t.pop();
  }
  function s(a) {
    if (a) {
      if (typeof a == "string" || typeof a == "number") {
        t.length && n(" ");
        for (var o of ("" + a).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g) || []) n(o);
      } else if (ha(a)) for (var c = 0; c < a.length; c++) s(a[c]);
      else if (typeof a == "object") for (var u in a) {
        var f = a[u];
        if (f && u) s(u);
        else if (f === !1) for (var d of u.split(oo)) {
          var h = r.get(d);
          if (h) {
            r.delete(d);
            for (var p of h) p < t.length - 2 ? t[p] = t[p + 1] = "" : (i(), i());
          }
        }
      }
    }
  }
  return s(e), t.join("");
}
function hg(e, t) {
  for (var r = 0; (r = e.indexOf(t, r)) >= 0; ) {
    var n = r + t.length;
    if ((r === 0 || oo.test(e[r - 1])) && (n === e.length || oo.test(e[n]))) {
      if (n === e.length) return e.substring(0, r - 1);
      e = e.substring(0, r) + e.substring(n + 1);
    } else r = n;
  }
  return e;
}
function pg(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r)
    for (var i of Object.keys(r)) r[i] ? n = n ? n + " " + i : i : n.length && (n = hg(n, i));
  return n === "" ? null : n;
}
function ju(e, t = !1) {
  var r = t ? " !important;" : ";", n = "";
  for (var i of Object.keys(e)) {
    var s = e[i];
    s != null && s !== "" && (n += " " + i + ": " + s + r);
  }
  return n;
}
function ol(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function mg(e, t) {
  if (t) {
    var r = "", n, i;
    if (Array.isArray(t) ? (n = t[0], i = t[1]) : n = t, e) {
      e = String(e).trim();
      var s = !1, a = 0, o = [];
      n && o.push(...Object.keys(n).map(ol)), i && o.push(...Object.keys(i).map(ol));
      var c = 0, u = "", f = null;
      const m = e.length;
      for (var d = 0; d <= m; d++) {
        var h = e[d];
        if (s)
          s === h && (s = !1);
        else if (h === "/" && e[d + 1] === "*") {
          var p = e.indexOf("*/", d + 2);
          if (p === -1) break;
          u += e.slice(c, d), d = p + 1, c = d + 1;
        } else h === '"' || h === "'" ? s = h : h === "(" ? a++ : h === ")" ? a-- : a === 0 && (h === ":" && f === null ? f = ol((u + e.slice(c, d)).trim()) : (h === ";" || d === m) && (f !== null && !o.includes(f) && (u += e.slice(c, d), r += " " + u.trim() + ";"), c = d + 1, u = "", f = null));
      }
    }
    return n && (r += ju(n)), i && (r += ju(i, !0)), r = r.trim(), r === "" ? null : r;
  }
  return e == null ? null : String(e);
}
function Ki(e, t) {
  return t;
}
function vg(e, t, r) {
  for (var n = [], i = t.length, s, a = 0; a < i; a++) {
    let f = t[a];
    Vi(f, () => {
      if (s) {
        if (s.pending.delete(f), s.done.add(f), s.pending.size === 0) {
          var d = e.outrogroups;
          Zl(e, xo(s.done)), d.delete(s), d.size === 0 && (e.outrogroups = null);
        }
      } else n.push(f);
    }, !1);
  }
  if (n.length === i) {
    var o = r !== null && e.pending.size === 0;
    if (o) {
      var c = r, u = _d(c);
      Ic(u), zr(u, c), e.items.clear();
    }
    Zl(e, t, !o);
  } else {
    s = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const f of n) s.pending.delete(f);
    (e.outrogroups ??= /* @__PURE__ */ new Set()).add(s);
  }
}
function Kd(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values()) for (const n of r) t.add(e.items.get(n).e);
  return t;
}
function Zl(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? Kd(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (n?.has(s)) {
      s.f |= gn;
      const a = ki();
      Cc(s, a), zn(s), s !== e.effect.last && (Tr(e, s.prev, s.next), Tr(e, e.effect.last, s), Tr(e, s, null));
    } else er(t[i], r);
  }
}
function gg(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var Bu = /* @__PURE__ */ new WeakMap(), Wu = {};
function Uu() {
  var e = Bu.get(se ?? Wu);
  if (e) return e;
  var t = yi();
  if (se) {
    var r = ki();
    zr(r, t);
  }
  return Bu.set(se ?? Wu, t), t;
}
function qe(e, t, r, n, i, s = null) {
  var a = e, o = /* @__PURE__ */ new Map(), c = (t & 4) !== 0, u = se;
  if (c) {
    var f = e;
    a = Me ? Qt(/* @__PURE__ */ _n(f)) : zr(f, yi());
  }
  Me && pa();
  var d = null, h = /* @__PURE__ */ kc(() => {
    var b = r();
    return ha(b) ? b : b == null ? [] : xo(b);
  }), p = /* @__PURE__ */ new Map(), m = 0;
  function w(b) {
    if ((k.effect.f & 16384) === 0) {
      var A = null;
      if (k.pending.delete(b), m !== 1) {
        var S = l(h);
        k.fallback = d, wg(k, S, a, t, n), d !== null && (S.length === 0 ? (d.f & 268435456) === 0 ? zn(d) : (d.f ^= gn, Rs(d, null, a)) : Vi(d, () => {
          d = null;
        })), y();
      }
    }
  }
  function v(b) {
    k.pending.delete(b), (k.effect.f & 16384) === 0 && y();
  }
  function y() {
    for (var b, A = k.effect.last; A !== null; ) {
      var S = A.prev;
      if ((A.f & 32) !== 0 && A !== d) {
        if ((A.f & 268435456) === 0) break;
        b ??= Kd(k), !b.has(A) && !gg(k, A) && er(A);
      }
      A = S;
    }
  }
  var k = {
    effect: va(() => {
      var b = ++m === 1, A = l(h), S = A.length;
      let O = !1;
      Me && wc(a) === "[!" != (S === 0) && (a = Ya(), Qt(a), Xr(!1), O = !0);
      for (var T = /* @__PURE__ */ new Set(), $ = Ce, R = gd() || !1, j = 0; j < S; j += 1) {
        Me && Rr(je) === 8 && Ei(je) === "]" && (a = je, O = !0, Xr(!1));
        var B = A[j], le = n(B, j);
        if (0)
          var ae;
        var U = b ? null : o.get(le);
        U ? (U.v && sa(U.v, B), U.i && sa(U.i, j), R && $.unskip_effect(U.e)) : (U = bg(o, b ? a : Uu(), B, le, j, i, t, r), b || (U.e.f |= gn), R && $.unskip_new_effect(U.e), o.set(le, U)), T.add(le);
      }
      if (S === 0 && s && !d && (b ? d = fr(() => s(a)) : (d = fr(() => s(Uu())), d.f |= gn, R && $.unskip_new_effect(d))), R && d !== null && (S === 0 ? $.unskip_effect(d) : $.skip_effect(d)), S > T.size && _m({
        a: "",
        b: "",
        value: ""
      }), Me && S > 0 && Qt(Ya()), !b || R) {
        if (p.set($, T), R) {
          if (o.size !== T.size)
            for (const [ne, Se] of o) T.has(ne) || $.skip_effect(Se.e);
          $.oncommit(w), $.ondiscard(v);
        } else if (w($), $ !== null && $.has_skipped_branches) {
          for (const ne of T) {
            var ue = o.get(ne);
            ue !== void 0 && $.unskip_effect(ue.e);
          }
          S === 0 && d !== null && $.unskip_effect(d);
        }
      }
      O && Xr(!0), l(h);
    }),
    flags: t,
    items: o,
    pending: p,
    outrogroups: null,
    fallback: d
  };
  Me && (a = je);
}
function Ns(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function wg(e, t, r, n, i) {
  var s = (n & 8) !== 0, a = t.length, o = e.items, c = Ns(e.effect.first), u, f = null, d, h = [], p = [], m, w, v, y;
  if (s) for (y = 0; y < a; y += 1)
    m = t[y], w = i(m, y), v = o.get(w).e, (v.f & 268435456) === 0 && (v.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(v));
  for (y = 0; y < a; y += 1) {
    if (m = t[y], w = i(m, y), v = o.get(w).e, e.outrogroups !== null) for (const B of e.outrogroups)
      B.pending.delete(v), B.done.delete(v);
    if ((v.f & 8192) !== 0 && (zn(v), s && (v.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(v))), (v.f & 268435456) !== 0)
      if (v.f ^= gn, s && v.nodes?.a?.unfix(), v === c)
        Rs(v, null, r), zn(v);
      else {
        var k = f ? f.next : c;
        v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), Tr(e, f, v), Tr(e, v, k), Rs(v, k, r), zn(v), f = v, h = [], p = [], c = Ns(f.next);
        continue;
      }
    if (v !== c) {
      if (u !== void 0 && u.has(v)) {
        if (h.length < p.length) {
          var b = p[0], A;
          f = b.prev;
          var S = h[0], O = h[h.length - 1];
          for (A = 0; A < h.length; A += 1) Rs(h[A], b, r);
          for (A = 0; A < p.length; A += 1) u.delete(p[A]);
          Tr(e, S.prev, O.next), Tr(e, f, S), Tr(e, O, b), c = b, f = O, y -= 1, h = [], p = [];
        } else
          u.delete(v), Rs(v, c, r), Tr(e, v.prev, v.next), Tr(e, v, f === null ? e.effect.first : f.next), Tr(e, f, v), f = v;
        continue;
      }
      for (h = [], p = []; c !== null && c !== v; )
        (u ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = Ns(c.next);
      if (c === null) continue;
    }
    (v.f & 268435456) === 0 && h.push(v), f = v, c = Ns(v.next);
  }
  if (e.outrogroups !== null) {
    for (const B of e.outrogroups) B.pending.size === 0 && (Zl(e, xo(B.done)), e.outrogroups?.delete(B));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var T = [];
    if (u !== void 0)
      for (v of u) (v.f & 8192) === 0 && T.push(v);
    for (; c !== null; )
      (c.f & 268443648) === 0 && c !== e.fallback && T.push(c), c = Ns(c.next);
    var $ = T.length;
    if ($ > 0) {
      var R = (n & 4) !== 0 && a === 0 ? r : null;
      if (s) {
        for (y = 0; y < $; y += 1) {
          var j = T[y].nodes?.a;
          j?.measure(), j?.capture_size();
        }
        for (y = 0; y < $; y += 1) T[y].nodes?.a?.set_position();
        for (y = 0; y < $; y += 1) T[y].nodes?.a?.set_transform();
      }
      vg(e, T, R);
    }
  }
  s && mn(() => {
    if (d !== void 0)
      for (v of d) v.nodes?.a?.apply();
  });
}
function bg(e, t, r, n, i, s, a, o) {
  var c = (a & 1) !== 0 ? (a & 16) === 0 ? /* @__PURE__ */ hd(r, !1, !1) : ia(r) : null, u = (a & 2) !== 0 ? ia(i) : null;
  return {
    v: c,
    i: u,
    e: fr(() => (s(t, c ?? r, u ?? i, o), () => {
      e.delete(n);
    }))
  };
}
function Rs(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, s = t && (t.f & 268435456) === 0 ? t.nodes.start : r; n !== null; ) {
      var a = /* @__PURE__ */ sn(n);
      if (Gn(s, n), n === i) return;
      n = a;
    }
}
function Tr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Ue(e, t, r, n, i, s) {
  var a = e[Pl];
  if (Me || a !== r || a === void 0) {
    var o = pg(r, n, s);
    (!Me || o !== Po(e, "class")) && (o == null ? Gi(e, "class") : t ? e.className = o : Ec(e, "class", o)), e[Pl] = r;
  } else if (s && i !== s) for (var c in s) {
    var u = !!s[c];
    (i == null || u !== !!i[c]) && xv(e, c, u);
  }
  return s;
}
function ll(e, t = {}, r, n) {
  for (var i in r) {
    var s = r[i];
    t[i] !== s && (r[i] == null ? kv(e, i) : yv(e, i, s, n));
  }
}
function jn(e, t, r, n) {
  var i = e[Ml];
  if (Me || i !== t) {
    var s = mg(t, n);
    (!Me || s !== Po(e, "style")) && (s == null ? Gi(e, "style") : Sv(e, s)), e[Ml] = t;
  } else n && (Array.isArray(n) ? (ll(e, r?.[0], n[0]), ll(e, r?.[1], n[1], "important")) : ll(e, r, n));
  return n;
}
function _g(e, t) {
  if (se) {
    Pc(se, e, "selected", t);
    return;
  }
  t ? Hl(e, "selected") || Ec(e, "selected", "") : Gi(e, "selected");
}
function yg(e, t) {
  var r = e.__defaultValue, n = e.multiple, i = n ? r ?? [] : null;
  if (!(n && !ha(i))) {
    var s = e.selectedIndex, a = t && n ? new Set(e.selectedOptions) : null;
    for (var o of e.options) {
      var c = ql(o);
      _g(o, n ? Td(i, c) : pd(c, r));
    }
    if (t)
      if (a !== null) for (o of e.options) {
        var u = a.has(o);
        o.selected !== u && (o.selected = u);
      }
      else e.selectedIndex !== s && (e.selectedIndex = s);
  }
}
function Hi(e, t, r = !1) {
  if (e.multiple) {
    if (t == null) return;
    if (!ha(t)) return gm();
    for (var n of e.options) n.selected = Td(t, ql(n));
    return;
  }
  for (n of e.options) {
    var i = ql(n);
    if (pd(i, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function zs(e) {
  var t = new MutationObserver((r) => {
    r.every(kg) || ("__defaultValue" in e && yg(e, !1), "__value" in e && Hi(e, e.__value));
  });
  t.observe(e, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["value"]
  }), Mc(() => {
    t.disconnect();
  });
}
function ql(e) {
  return "__value" in e ? e.__value : e.value;
}
function kg(e) {
  if (e.target.closest("selectedcontent") !== null) return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((r) => r.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
var Sg = /* @__PURE__ */ Symbol("is custom element"), xg = /* @__PURE__ */ Symbol("is html"), Ag = pm ? "link" : "LINK";
function Ze(e) {
  if (Me) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, Hl(e, "value")) {
          var n = e.value;
          X(e, "value", null), e.value = n;
        }
        if (Hl(e, "checked")) {
          var i = e.checked;
          X(e, "checked", null), e.checked = i;
        }
      }
    };
    e[js] = r, mn(r), Ed();
  }
}
function ji(e, t) {
  var r = Bc(e);
  r.value === (r.value = t ?? void 0) || se == null && typeof t == "string" && e.value === t || mv(e, t);
}
function gr(e, t) {
  var r = Bc(e);
  r.checked !== (r.checked = t ?? void 0) && vv(e, t);
}
function X(e, t, r, n) {
  var i = Bc(e);
  if (Me && (i[t] = Po(e, t), t === "src" || t === "srcset" || t === "href" && Tc(e) === Ag)) {
    n || void 0;
    return;
  }
  var s = i[t];
  s !== (i[t] = r) && (r == null ? Gi(e, t) : typeof r != "string" && Eg(e).has(t) ? e[t] = r : Me && (typeof r == "number" || typeof r == "boolean") && s === String(r) || Ec(e, t, r));
}
function Bc(e) {
  return e[nd] ??= {
    [Sg]: Tc(e).includes("-"),
    [xg]: se == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var Zu = /* @__PURE__ */ new Map(), Ig = /* @__PURE__ */ new Set();
function Eg(e) {
  if (se) return Ig;
  var t = Po(e, "is"), r = t || Tc(e), n = Zu.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && Zu.set(r, n);
  for (var i, s = e, a = Element.prototype; a !== s; ) {
    i = am(s);
    for (var o in i) i[o].set && o !== "innerHTML" && o !== "textContent" && o !== "innerText" && n.add(o);
    s = Yf(s);
  }
  return n;
}
function Xt(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  Fv(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = cl(e) ? ul(s) : s, r(s), Ce !== null && n.add(Ce), await ir(), s !== (s = t())) {
      var a = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = s ?? "", o !== null) {
        var u = e.value.length;
        a === o && o === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = a, e.selectionEnd = Math.min(o, u));
      }
    }
  }), (Me && e.defaultValue !== e.value || Vn(t) == null && e.value) && (r(cl(e) ? ul(e.value) : e.value), Ce !== null && n.add(Ce)), Nc(() => {
    var i = t();
    e === document.activeElement && n.has(Tt) || cl(e) && i === ul(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function cl(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function ul(e) {
  return e === "" ? null : +e;
}
function fl(e, t) {
  return e === t || e?.[mi] === t;
}
function et(e = yc(), t, r, n) {
  var i = $t.r, s = De;
  return Nv(() => {
    var a, o;
    return Nc(() => {
      a = o, o = n?.() || [], Vn(() => {
        fl(r(...o), e) || (t(e, ...o), a && fl(r(...a), e) && t(null, ...a));
      });
    }), () => {
      let c = s;
      for (; c !== i && c.parent !== null && c.parent.f & 33554432; ) c = c.parent;
      const u = () => {
        o && fl(r(...o), e) && t(null, ...o);
      }, f = c.teardown;
      c.teardown = () => {
        u(), f?.();
      };
    };
  }), e;
}
var za = !1;
function Tg(e) {
  var t = za;
  try {
    return za = !1, [e(), za];
  } finally {
    za = t;
  }
}
function kn(e, t, r, n) {
  var i = !0, s = (r & 8) !== 0, a = (r & 16) !== 0, o = n, c = !0, u = void 0, f = () => a && i ? (u ??= /* @__PURE__ */ na(n), l(u)) : (c && (c = !1, o = a ? Vn(n) : n), o);
  let d;
  if (s) {
    var h = mi in e || rd in e;
    d = Gr(e, t)?.set ?? (h && t in e ? (b) => e[t] = b : void 0);
  }
  var p, m = !1;
  s ? [p, m] = Tg(() => e[t]) : p = e[t], p === void 0 && n !== void 0 && (p = f(), d && (i && Im({ key: t }), d(p)));
  var w;
  if (i ? w = () => {
    var b = e[t];
    return b === void 0 ? f() : (c = !0, b);
  } : w = () => {
    var b = e[t];
    return b !== void 0 && (o = void 0), b === void 0 ? o : b;
  }, i && (r & 4) === 0) return w;
  if (d) {
    var v = e.$$legacy;
    return (function(b, A) {
      return arguments.length > 0 ? ((!i || !A || v || m) && d(A ? w() : b), b) : w();
    });
  }
  var y = ((r & 1) !== 0 ? na : kc)(w);
  s && l(y);
  var k = De;
  return (function(b, A) {
    if (arguments.length > 0) {
      const S = A ? l(y) : i && s ? $e(b) : b;
      return _(y, S), o !== void 0 && (o = S), b;
    }
    return (k.f & 16384) !== 0 ? y.v : l(y);
  });
}
function Og(e) {
  return new Pg(e);
}
var Pg = class {
  #t;
  #r;
  constructor(e) {
    var t = /* @__PURE__ */ new Map(), r = (s, a) => {
      var o = /* @__PURE__ */ hd(a, !1, !1);
      return t.set(s, o), o;
    };
    const n = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(s, a) {
        return l(t.get(a) ?? r(a, Reflect.get(s, a)));
      },
      has(s, a) {
        return a === rd ? !0 : (l(t.get(a) ?? r(a, Reflect.get(s, a))), Reflect.has(s, a));
      },
      set(s, a, o) {
        return _(t.get(a) ?? r(a, o), o), Reflect.set(s, a, o);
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
    this.#r = e.hydrate ? lg(e.component, i) : jc(e.component, i), (!e?.props?.$$host || e.sync === !1) && Ac(), this.#t = n.$$events;
    for (const s of Object.keys(this.#r))
      s === "$set" || s === "$destroy" || s === "$on" || pc(this, s, {
        get() {
          return this.#r[s];
        },
        set(a) {
          this.#r[s] = a;
        },
        enumerable: !0
      });
    this.#r.$set = (s) => {
      Object.assign(n, s);
    }, this.#r.$destroy = () => {
      Gd(this.#r);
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
}, Mg;
typeof HTMLElement == "function" && (Mg = class extends HTMLElement {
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
          const s = wd("slot");
          n !== "default" && (s.name = n), C(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = Ng(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = dl(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = Og({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = Pv(() => {
        Nc(() => {
          this.$$r = !0;
          for (const n of Su(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const i = dl(n, this.$$d[n], this.$$p_d, "toAttribute");
            i == null ? this.removeAttribute(this.$$p_d[n].attribute || n) : this.setAttribute(this.$$p_d[n].attribute || n, i);
          }
          this.$$r = !1;
        });
      });
      for (const n in this.$$l) for (const i of this.$$l[n]) {
        const s = this.$$c.$on(n, i);
        this.$$l_u.set(i, s);
      }
      this.$$l = {};
    }
  }
  attributeChangedCallback(e, t, r) {
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = dl(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return Su(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function dl(e, t, r, n) {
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
function Ng(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
function ar(e) {
  $t === null && bc({ name: "onMount" }), Zt(() => {
    const t = Vn(e);
    if (typeof t == "function") return t;
  });
}
function Ti(e) {
  $t === null && bc({ name: "onDestroy" }), ar(() => () => Vn(e));
}
lv();
typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
var zg = /* @__PURE__ */ Symbol("hummingos-desktop-controller");
function Cg(e) {
  Dm(zg, e);
}
var hl = "accounts";
function Dg() {
  const e = globalThis.crypto;
  return e?.randomUUID ? "acc-" + e.randomUUID() : "acc-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}
function Fs(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 40);
}
function Jd(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 80) || void 0;
}
function Lg() {
  const e = /* @__PURE__ */ new Uint8Array(16);
  try {
    globalThis.crypto?.getRandomValues?.(e);
  } catch {
  }
  for (let t = 0; t < e.length; t += 1) e[t] || (e[t] = Math.floor(Math.random() * 256));
  return Array.from(e).map((t) => t.toString(16).padStart(2, "0")).join("");
}
function qu(e, t) {
  const r = t + ":" + e;
  let n = 3735928559 ^ r.length, i = 1103547991 ^ r.length;
  for (let s = 0; s < r.length; s += 1) {
    const a = r.charCodeAt(s);
    n = Math.imul(n ^ a, 2654435761), i = Math.imul(i ^ a, 1597334677);
  }
  return n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(i ^ i >>> 13, 3266489909), i = Math.imul(i ^ i >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909), (i >>> 0).toString(16).padStart(8, "0") + (n >>> 0).toString(16).padStart(8, "0");
}
function Rg(e) {
  if (!e || typeof e != "object") return null;
  const t = e, r = Fs(String(t.name || ""));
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
    passwordHint: Jd(t.passwordHint)
  };
}
var Fg = class {
  storage;
  accounts = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.accounts = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(hl);
      this.accounts = e.map(Rg).filter((t) => !!t);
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
    const t = Fs(e).toLowerCase();
    return t && this.accounts.find((r) => r.name.toLowerCase() === t) || null;
  }
  hasPassword(e) {
    return !!(e?.passwordHash && e?.passwordSalt);
  }
  verifyPassword(e, t) {
    return !e?.passwordHash || !e.passwordSalt ? !1 : qu(String(t || ""), e.passwordSalt) === e.passwordHash;
  }
  async persist(e) {
    if (!this.storage?.storePut) throw new Error("Account storage is not available.");
    await this.storage.storePut(hl, e);
    const t = this.accounts.findIndex((r) => r.id === e.id);
    return t >= 0 ? this.accounts[t] = e : this.accounts.push(e), e;
  }
  async create(e) {
    const t = Fs(e);
    if (!t) throw new Error("Enter a user name first.");
    const r = this.findByName(t);
    if (r) return r;
    const n = Date.now();
    return this.persist({
      id: Dg(),
      name: t,
      createdAt: n,
      updatedAt: n
    });
  }
  async ensure(e) {
    const t = Fs(e);
    if (!t) throw new Error("Enter a user name first.");
    return this.findByName(t) || this.create(t);
  }
  async rename(e, t) {
    const r = this.get(e), n = Fs(t);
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
    const i = Lg();
    return this.persist({
      ...n,
      passwordSalt: i,
      passwordHash: qu(String(t || ""), i),
      passwordHint: Jd(r),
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
    this.storage?.storeDelete && await this.storage.storeDelete(hl, e), this.accounts = this.accounts.filter((t) => t.id !== e);
  }
};
function $g(e) {
  return new Promise((t, r) => {
    const n = new FileReader();
    n.onload = () => t(String(n.result || "")), n.onerror = () => r(n.error || /* @__PURE__ */ new Error("Could not read the picture.")), n.readAsDataURL(e);
  });
}
async function Hg(e) {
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
function pl(e, t, r) {
  return new Promise((n) => e.toBlob((i) => n(i), t, r));
}
async function jg(e, t = {}) {
  const r = Math.max(32, Math.min(512, Math.round(t.size || 256))), n = t.maxBytes || 12582912;
  if (!e || !e.size) throw new Error("Choose a picture file first.");
  if (e.type && !/^image\//i.test(e.type)) throw new Error("Choose an image file (PNG, JPEG, WebP, GIF or SVG).");
  if (e.size > n) throw new Error(`The picture is larger than ${Math.round(n / 1048576)} MB. Choose a smaller image.`);
  const i = await Hg(e);
  try {
    if (!i.width || !i.height) throw new Error("The picture has no visible size.");
    const s = document.createElement("canvas");
    s.width = r, s.height = r;
    const a = s.getContext("2d");
    if (!a) throw new Error("This browser cannot resize pictures.");
    const o = Math.min(i.width, i.height), c = Math.max(0, Math.floor((i.width - o) / 2)), u = Math.max(0, Math.floor((i.height - o) / 2));
    a.imageSmoothingEnabled = !0, a.imageSmoothingQuality = "high", a.drawImage(i.image, c, u, o, o, 0, 0, r, r);
    let f = await pl(s, "image/webp", 0.86), d = "image/webp";
    if (f || (a.globalCompositeOperation = "destination-over", a.fillStyle = "#ffffff", a.fillRect(0, 0, r, r), f = await pl(s, "image/jpeg", 0.86), d = "image/jpeg"), !f) throw new Error("The picture could not be saved.");
    if (f.size > 524288 && (f = await pl(s, d === "image/webp" ? "image/webp" : "image/jpeg", 0.65), !f))
      throw new Error("The picture could not be saved.");
    const h = await $g(f);
    return {
      blob: f,
      dataUrl: h,
      width: r,
      height: r,
      bytes: f.size,
      mime: f.type || d
    };
  } finally {
    i.close();
  }
}
function Vs(e) {
  return (String(e || "").replace(/\s+/g, " ").trim().charAt(0) || "H").toUpperCase();
}
var re = class extends Error {
  code;
  details;
  constructor(e, t, r) {
    super(t), this.name = "HmngError", this.code = e, this.details = r;
  }
};
function Bg(e) {
  return !!(e && typeof e == "object" && e.name === "HmngError");
}
function Yd(e) {
  return e instanceof Error ? e.message : String(e);
}
function Gl(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, n]) => t.indexOf(+r) === -1).map(([r, n]) => n);
}
function Gu(e, t = "|") {
  return e.map((r) => nh(r)).join(t);
}
function Vl(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
var Wg = class {
  constructor(e) {
    this._getter = e, this._value = void 0;
  }
  get value() {
    const e = this._getter;
    return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
  }
};
function Wc(e) {
  return new Wg(e);
}
function Ug(e) {
  return e == null;
}
function Uc(e) {
  const t = e.startsWith("^") ? 1 : 0, r = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, r);
}
function Zg(e, t) {
  const r = e / t, n = Math.round(r), i = 4 * Number.EPSILON * Math.max(Math.abs(r), 1);
  return Math.abs(r - n) < i ? 0 : r - n;
}
function Kn(e, t, r) {
  Object.defineProperty(e, t, {
    value: r,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function Xd(e) {
  const t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function yn(e) {
  return Xd(e._zod.def) ?? e._zod.def.shape;
}
function Qd(e, t, r) {
  Object.defineProperty(e, t, {
    get() {
      const n = r();
      return Kn(this, t, n), n;
    },
    enumerable: !0,
    configurable: !0
  });
}
function eh(e, t, r) {
  t in e ? Kn(e, t, r) : e[t] = r;
}
function Si(e, t, r, n) {
  const i = yn(t);
  for (const s of r) {
    const a = Object.getOwnPropertyDescriptor(i, s);
    a.enumerable && (a.get ? Qd(e, s, () => {
      const o = t._zod.def.shape[s];
      return n ? n(o, s) : o;
    }) : eh(e, s, n ? n(a.value, s) : a.value));
  }
}
function qg(e, t) {
  for (const r of Reflect.ownKeys(t)) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.enumerable && (n.get ? Qd(e, r, () => t[r]) : eh(e, r, n.value));
  }
}
function dr(...e) {
  const t = {};
  for (const r of e) {
    const n = Object.getOwnPropertyDescriptors(r);
    Object.assign(t, n);
  }
  return Object.defineProperties({}, t);
}
function Gg(e) {
  return JSON.stringify(e);
}
function Vg(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var th = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function lo(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
var Kg = /* @__PURE__ */ Wc(() => {
  if (Dr.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
  try {
    return new Function(""), !0;
  } catch {
    return !1;
  }
});
function Ji(e) {
  if (lo(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  const r = t.prototype;
  return !(lo(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
function rh(e) {
  return Ji(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var Jg = /* @__PURE__ */ new Set([
  "string",
  "number",
  "symbol"
]);
function Yi(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Jn(e, t, r) {
  const n = new e._zod.constr(t ?? e._zod.def);
  return (!t || r?.parent) && (n._zod.parent = e), n;
}
function _e(e) {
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
function nh(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function Yg(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var ih = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, Xg = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function Qg(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const i = {};
  return Si(i, e, Lo(e, t)), Jn(e, dr(r, {
    shape: i,
    checks: []
  }));
}
function Lo(e, t) {
  const r = yn(e), n = [];
  for (const i of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(r, i)?.enumerable) throw new Error(`Unrecognized key: "${String(i)}"`);
    t[i] && n.push(i);
  }
  return n;
}
function ew(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
  const i = new Set(Lo(e, t)), s = {};
  return Si(s, e, Reflect.ownKeys(yn(e)).filter((a) => !i.has(a))), Jn(e, dr(r, {
    shape: s,
    checks: []
  }));
}
function tw(e, t) {
  if (!Ji(t)) throw new Error("Invalid input to extend: expected a plain object");
  const r = e._zod.def.checks;
  if (r && r.length > 0) {
    const n = yn(e);
    for (const i of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, i) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return Jn(e, dr(e._zod.def, { shape: sh(e, t) }));
}
function sh(e, t) {
  const r = {};
  return Si(r, e, Reflect.ownKeys(yn(e))), qg(r, t), r;
}
function rw(e, t) {
  if (!Ji(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
  return Jn(e, dr(e._zod.def, { shape: sh(e, t) }));
}
function nw(e, t) {
  if (!t?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const r = {};
  return Si(r, e, Reflect.ownKeys(yn(e))), Si(r, t, Reflect.ownKeys(yn(t))), Jn(e, dr(e._zod.def, {
    shape: r,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  }));
}
function Vu(e, t, r, n = "partial") {
  const i = t._zod.def.checks;
  if (i && i.length > 0) throw new Error(`.${n}() cannot be used on object schemas containing refinements`);
  const s = r ? new Set(Lo(t, r)) : void 0, a = {};
  return Si(a, t, Reflect.ownKeys(yn(t)), e && ((o, c) => s && !s.has(c) ? o : new e({
    type: "optional",
    innerType: o
  }))), Jn(t, dr(t._zod.def, {
    shape: a,
    checks: []
  }));
}
function iw(e, t, r) {
  const n = r ? new Set(Lo(t, r)) : void 0, i = {};
  return Si(i, t, Reflect.ownKeys(yn(t)), (s, a) => n && !n.has(a) ? s : new e({
    type: "nonoptional",
    innerType: s
  })), Jn(t, dr(t._zod.def, { shape: i }));
}
function vn(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue !== !0) return !0;
  return !1;
}
function sw(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue === !1) return !0;
  return !1;
}
function Bi(e, t) {
  return t.map((r) => {
    var n;
    return (n = r).path ?? (n.path = []), r.path.unshift(e), r;
  });
}
function Cs(e) {
  return typeof e == "string" ? e : e?.message;
}
function Ku(e) {
  const t = [];
  for (const r of e ?? []) {
    const n = r._zod.def;
    if (!/_(length|size)$|_equals$/.test(n.check)) break;
    const i = n.maximum ?? n.length ?? n.size;
    i >= 0 && t.push([i, r]);
  }
  return t;
}
function Kl(e, t, r) {
  var n;
  for (let i = t; i < e.length; i++) (n = e[i]).schema ?? (n.schema = r);
}
function Bn(e, t, r) {
  var n;
  const i = e.inst?._zod?.traits;
  i?.has("$ZodType") && (i.has("$ZodCheck") ? (n = e).schema ?? (n.schema = e.inst) : e.schema = e.inst);
  const s = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, a = e.message ? e.message : Cs(e.inst?._zod.def?.error?.(e)) ?? Cs(s?.(e)) ?? Cs(t?.error?.(e)) ?? Cs(r.customError?.(e)) ?? Cs(r.localeError?.(e)) ?? "Invalid input", o = {};
  for (const c of Object.keys(e))
    c === "inst" || c === "schema" || c === "continue" || c === "input" || c === "__proto__" || (o[c] = e[c]);
  return o.path ?? (o.path = []), o.message = a, t?.reportInput && (o.input = e.input), o;
}
var aw = /[\uD800-\uDBFF]/;
function Zc(e) {
  const t = e.length;
  if (!aw.test(e)) return t;
  let r = t;
  for (let n = 0; n < t - 1; n++) (e.charCodeAt(n) & 64512) === 55296 && (e.charCodeAt(n + 1) & 64512) === 56320 && (r--, n++);
  return r;
}
function qc(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function ow(e) {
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
function ua(...e) {
  const [t, r, n] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: r,
    inst: n
  } : { ...t };
}
function lw(e, t) {
  for (const r in t) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.get ? Object.defineProperty(e, r, {
      ...n,
      enumerable: !1
    }) : cw(e, r, n.value);
  }
}
function Wn(e, t, r, n = !0) {
  return Object.defineProperty(e, t, {
    configurable: !0,
    writable: !0,
    enumerable: n,
    value: r
  }), r;
}
function ah(e, t, r) {
  return Wn(e, t, r, !1);
}
// @__NO_SIDE_EFFECTS__
function oh(e, t) {
  for (const r in e) {
    const n = e[r];
    Object.defineProperty(t, r, {
      configurable: !0,
      enumerable: !0,
      get() {
        return Wn(this, r, n(this));
      },
      set(i) {
        Wn(this, r, i);
      }
    });
  }
  return t;
}
function cw(e, t, r) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? r : Wn(this, t, r.bind(this));
    },
    set(n) {
      Wn(this, t, n);
    }
  });
}
function uw(e, t) {
  const r = Object.getPrototypeOf(e);
  return t in r ? void 0 : r;
}
var ml, Tn = !1, fw = {
  configurable: !0,
  get() {
    Tn = !0;
  }
};
function Xe(e, t, r) {
  const n = Object.getPrototypeOf(e._zod);
  if (t in n && ml !== e._zod) {
    ml = void 0;
    return;
  }
  ml = e._zod, Object.defineProperty(n, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, fw);
      const i = Tn;
      Tn = !1;
      try {
        const s = r(this);
        return Tn ? delete this[t] : Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          value: s
        }), Tn = Tn || i, s;
      } catch (s) {
        throw delete this[t], Tn = Tn || i, s;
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
function dw(e, t, r, n) {
  const i = uw(e, t);
  i && Object.defineProperty(i, t, {
    configurable: !0,
    get() {
      const s = {
        configurable: !0,
        writable: !0,
        enumerable: n,
        value: void 0
      };
      return Object.defineProperty(this, t, s), s.value = r(this), Object.defineProperty(this, t, s), s.value;
    },
    set(s) {
      Object.defineProperty(this, t, {
        configurable: !0,
        writable: !0,
        enumerable: n,
        value: s
      });
    }
  });
}
var hw = "~constantCatch";
function pw(e) {
  const t = () => e;
  return t[hw] = !0, t;
}
var Ju, vl = {
  value: void 0,
  enumerable: !1
}, Yu = "captureStackTrace" in Error ? Error : null;
function mw(e) {
  const t = Yu;
  if (t) {
    const r = t.stackTraceLimit;
    if (typeof r == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return Yu = null, new e();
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
function G(e, t, r, n) {
  function i(d) {
    this.def = d, this.constr = f, this.traits = /* @__PURE__ */ new Set();
  }
  i.prototype = {};
  const s = r, a = s && /* @__PURE__ */ new WeakSet();
  function o(d, h) {
    if (d._zod) {
      if (d._zod.traits.has(e)) return;
    } else {
      vl.value = new i(h);
      try {
        Object.defineProperty(d, "_zod", vl);
      } finally {
        vl.value = void 0;
      }
    }
    if (d._zod.traits.add(e), t(d, h), a) {
      const m = Object.getPrototypeOf(d), w = d._zod.constr.prototype;
      let v = m;
      for (; v && v !== w; ) v = Object.getPrototypeOf(v);
      const y = v ?? m;
      a.has(y) || (a.add(y), lw(y, s));
    }
    const p = f.prototype;
    for (const m in p)
      Object.prototype.hasOwnProperty.call(p, m) && (m in d || (d[m] = p[m].bind(d)));
  }
  const c = n?.Parent ?? Object;
  class u extends c {
  }
  Object.defineProperty(u, "name", { value: e });
  function f(d) {
    const h = n?.Parent ? mw(u) : this;
    o(h, d);
    const p = h._zod.deferred;
    if (p) {
      for (const w of p) w();
      h._zod.deferred = void 0;
    }
    const m = globalThis.__zod_globalConfig?.postProcessor;
    return m && m(h), h;
  }
  return Object.defineProperty(f, "init", { value: o }), Object.defineProperty(f, Symbol.hasInstance, { value: (d) => n?.Parent && d instanceof n.Parent ? !0 : d?._zod?.traits?.has(e) }), Object.defineProperty(f, "name", { value: e }), f;
}
var gi = class extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}, lh = class extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
  }
};
(Ju = globalThis).__zod_globalConfig ?? (Ju.__zod_globalConfig = {});
var Dr = globalThis.__zod_globalConfig;
function nn(e) {
  return e && Object.assign(Dr, e), Dr;
}
function vw() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, Vl, 2)), e.message;
}
function gw(e) {
  this._zod.message = e;
}
var ww = {
  get: vw,
  set: gw,
  enumerable: !0,
  configurable: !0
}, gl = {
  value: void 0,
  enumerable: !1
}, Xu = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), bw = (e, t) => {
  e.name = "$ZodError", gl.value = t, Object.defineProperty(e, "issues", gl), gl.value = void 0, Object.defineProperty(e, "message", ww);
  const r = Object.getPrototypeOf(e);
  Xu.has(r) || (Xu.add(r), Object.defineProperty(r, "toString", {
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
}, _w = /* @__PURE__ */ G("$ZodError", bw);
function yw(e, t, r) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
    value: r(),
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[t] = r()), e[t];
}
function kw(e, t = (r) => r.message) {
  const r = {}, n = [];
  for (const i of e.issues) i.path.length > 0 ? yw(r, i.path[0], () => []).push(t(i)) : n.push(t(i));
  return {
    formErrors: n,
    fieldErrors: r
  };
}
function Sw(e, t = (r) => r.message) {
  const r = { _errors: [] }, n = (i, s = []) => {
    for (const a of i.issues) if (a.code === "invalid_union" && a.errors.length) a.errors.map((o) => n({ issues: o }, [...s, ...a.path]));
    else if (a.code === "invalid_key") n({ issues: a.issues }, [...s, ...a.path]);
    else if (a.code === "invalid_element") n({ issues: a.issues }, [...s, ...a.path]);
    else {
      const o = [...s, ...a.path];
      if (o.length === 0) r._errors.push(t(a));
      else {
        let c = r, u = 0;
        for (; u < o.length; ) {
          const f = o[u], d = u === o.length - 1;
          if (f === "_errors") {
            d && c._errors.push(t(a)), u++;
            continue;
          }
          Object.prototype.hasOwnProperty.call(c, f) || Object.defineProperty(c, f, {
            value: { _errors: [] },
            enumerable: !0,
            writable: !0,
            configurable: !0
          });
          const h = c[f];
          d && h._errors.push(t(a)), c = h, u++;
        }
      }
    }
  };
  return n(e), r;
}
function Ro(e, t) {
  return {
    callee: t?.callee ?? e,
    Err: t?.Err
  };
}
var Gc = (e) => {
  const t = (r, n, i, s) => {
    const a = i ? {
      ...i,
      async: !1
    } : { async: !1 }, o = r._zod.run({
      value: n,
      issues: []
    }, a);
    if (o instanceof Promise) throw new gi();
    if (o.issues.length) {
      const c = new (s?.Err ?? e)(o.issues.map((u) => Bn(u, a, nn())));
      throw th(c, s?.callee ?? t), c;
    }
    return o.value;
  };
  return t;
}, Vc = (e) => {
  const t = async (r, n, i, s) => {
    const a = i ? {
      ...i,
      async: !0
    } : { async: !0 };
    let o = r._zod.run({
      value: n,
      issues: []
    }, a);
    if (o instanceof Promise && (o = await o), o.issues.length) {
      const c = new (s?.Err ?? e)(o.issues.map((u) => Bn(u, a, nn())));
      throw th(c, s?.callee ?? t), c;
    }
    return o.value;
  };
  return t;
}, Kc = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    async: !1
  } : { async: !1 }, s = t._zod.run({
    value: r,
    issues: []
  }, i);
  if (s instanceof Promise) throw new gi();
  return s.issues.length ? ch(e, s.issues, i) : {
    success: !0,
    data: s.value
  };
};
function ch(e, t, r) {
  let n;
  return {
    success: !1,
    get error() {
      return n || (n = new e(t.map((i) => Bn(i, r, nn()))), t = void 0, r = void 0), n;
    },
    set error(i) {
      n = i, t = void 0, r = void 0;
    }
  };
}
var Jc = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    async: !0
  } : { async: !0 };
  let s = t._zod.run({
    value: r,
    issues: []
  }, i);
  return s instanceof Promise && (s = await s), s.issues.length ? ch(e, s.issues, i) : {
    success: !0,
    data: s.value
  };
}, xw = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), Aw = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), Iw = ((e, t, r) => {
  const n = e._zod.bag.validator;
  if (n !== void 0) {
    if (n(t) !== xw) return !0;
    if (n.definite === !0 && r === void 0) return !1;
  }
  return Ew(e, t, r);
});
function Ew(e, t, r) {
  const n = r ? {
    ...r,
    async: !1,
    abortEarly: !0
  } : {
    async: !1,
    abortEarly: !0
  }, i = e._zod.bag.fallbackRun;
  let s;
  if (i ? (n[Aw] = !0, s = i({
    value: t,
    issues: []
  }, n)) : s = e._zod.run({
    value: t,
    issues: []
  }, n), s instanceof Promise) throw new gi();
  return s.issues.length === 0;
}
var Tw = async (e, t, r) => {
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
}, Ow = (e) => {
  const t = Gc(e), r = (n, i, s, a) => {
    const o = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return t(n, i, o, Ro(r, a));
  };
  return r;
}, Pw = (e) => {
  const t = Gc(e), r = (n, i, s, a) => t(n, i, s, Ro(r, a));
  return r;
}, Mw = (e) => {
  const t = Vc(e), r = async (n, i, s, a) => {
    const o = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return await t(n, i, o, Ro(r, a));
  };
  return r;
}, Nw = (e) => {
  const t = Vc(e), r = async (n, i, s, a) => await t(n, i, s, Ro(r, a));
  return r;
}, zw = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Kc(e)(t, r, i);
}, Cw = (e) => (t, r, n) => Kc(e)(t, r, n), Dw = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Jc(e)(t, r, i);
}, Lw = (e) => async (t, r, n) => Jc(e)(t, r, n), Rw = /^[cC][0-9a-z]{6,}$/, Fw = /^[0-9a-z]+$/, $w = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, Hw = /^[0-9a-vA-V]{20}$/, jw = /^[A-Za-z0-9]{27}$/, Bw = /^[a-zA-Z0-9_-]{21}$/;
function Ww(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var Uw = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Zw = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Qu = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, qw = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Gw = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function Vw() {
  return new RegExp(Gw, "u");
}
var Kw = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Jw = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Yw = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Xw = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Qw = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, eb = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, tb = /^https?$/, rb = /^\+[1-9]\d{6,14}$/, uh = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function nb(e) {
  return new RegExp(`^${e}$`);
}
var ib = /* @__PURE__ */ nb(uh);
function Jl(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function sb(e) {
  return new RegExp(`^${Jl(e)}$`);
}
function ab(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${Jl({
    precision: e.precision,
    seconds: !0
  })}(?:${t.join("|")})`, n = e.local ? `${r}|${Jl({ precision: e.precision })}` : r;
  return new RegExp(`^${uh}T(?:${n})$`);
}
var ob = /^[\s\S]{0,}$/, lb = /^-?\d+$/, Yc = /^-?\d+(?:\.\d+)?$/, cb = /^(?:true|false)$/i, ub = /^[^A-Z]*$/, fb = /^[^a-z]*$/, or = /* @__PURE__ */ G("$ZodCheck", (e, t) => {
  var r;
  e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
}), Xc = (e) => {
  const t = e.value;
  return !Ug(t) && t.length !== void 0;
}, co = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, fh = /* @__PURE__ */ G("$ZodCheckLessThan", (e, t) => {
  or.init(e, t);
  const r = co[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value <= t.value : n.value < t.value) || n.issues.push({
      origin: co[typeof n.value] ?? r,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), dh = /* @__PURE__ */ G("$ZodCheckGreaterThan", (e, t) => {
  or.init(e, t);
  const r = co[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value >= t.value : n.value > t.value) || n.issues.push({
      origin: co[typeof n.value] ?? r,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), db = /* @__PURE__ */ G("$ZodCheckMultipleOf", (e, t) => {
  or.init(e, t), e._zod.check = (r) => {
    if (typeof r.value != typeof t.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof r.value == "bigint" ? t.value !== BigInt(0) && r.value % t.value === BigInt(0) : Zg(r.value, t.value) === 0) || r.issues.push({
      origin: typeof r.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), hb = /* @__PURE__ */ G("$ZodCheckNumberFormat", (e, t) => {
  or.init(e, t), t.format = t.format || "float64";
  const r = t.format?.includes("int"), n = r ? "int" : "number", [i, s] = ih[t.format];
  e._zod.check = (a) => {
    const o = a.value;
    if (r) {
      if (!Number.isInteger(o)) {
        a.issues.push({
          expected: n,
          format: t.format,
          code: "invalid_type",
          continue: !1,
          input: o,
          inst: e
        });
        return;
      }
      if (!Number.isSafeInteger(o)) {
        o > 0 ? a.issues.push({
          input: o,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: n,
          inclusive: !0,
          continue: !t.abort
        }) : a.issues.push({
          input: o,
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
    o < i && a.issues.push({
      origin: "number",
      input: o,
      code: "too_small",
      minimum: i,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    }), o > s && a.issues.push({
      origin: "number",
      input: o,
      code: "too_big",
      maximum: s,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    });
  };
}), pb = /* @__PURE__ */ G("$ZodCheckMaxLength", (e, t) => {
  var r;
  or.init(e, t), (r = e._zod.def).when ?? (r.when = Xc), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s > t.maximum ? Zc(i) : s) <= t.maximum) return;
    const a = qc(i);
    n.issues.push({
      origin: a,
      code: "too_big",
      maximum: t.maximum,
      inclusive: !0,
      input: i,
      inst: e,
      continue: !t.abort
    });
  };
}), mb = /* @__PURE__ */ G("$ZodCheckMinLength", (e, t) => {
  var r;
  or.init(e, t), (r = e._zod.def).when ?? (r.when = Xc), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s >= t.minimum && s < t.minimum * 2 ? Zc(i) : s) >= t.minimum) return;
    const a = qc(i);
    n.issues.push({
      origin: a,
      code: "too_small",
      minimum: t.minimum,
      inclusive: !0,
      input: i,
      inst: e,
      continue: !t.abort
    });
  };
}), vb = /* @__PURE__ */ G("$ZodCheckLengthEquals", (e, t) => {
  var r;
  or.init(e, t), (r = e._zod.def).when ?? (r.when = Xc), e._zod.check = (n) => {
    const i = n.value, s = i.length, a = typeof i == "string" && s >= t.length && s <= t.length * 2 ? Zc(i) : s;
    if (a === t.length) return;
    const o = qc(i), c = a > t.length;
    n.issues.push({
      origin: o,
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
}), Fo = /* @__PURE__ */ G("$ZodCheckStringFormat", (e, t) => {
  var r, n;
  or.init(e, t), t.pattern ? (r = e._zod).check ?? (r.check = (i) => {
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
}), gb = /* @__PURE__ */ G("$ZodCheckRegex", (e, t) => {
  Fo.init(e, t), e._zod.check = (r) => {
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
}), wb = /* @__PURE__ */ G("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = ub), Fo.init(e, t);
}), bb = /* @__PURE__ */ G("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = fb), Fo.init(e, t);
}), _b = /* @__PURE__ */ G("$ZodCheckIncludes", (e, t) => {
  or.init(e, t);
  const r = Yi(t.includes);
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
}), yb = /* @__PURE__ */ G("$ZodCheckStartsWith", (e, t) => {
  or.init(e, t);
  const r = new RegExp(`^${Yi(t.prefix)}.*`);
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
}), kb = /* @__PURE__ */ G("$ZodCheckEndsWith", (e, t) => {
  or.init(e, t);
  const r = new RegExp(`.*${Yi(t.suffix)}$`);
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
}), Sb = /* @__PURE__ */ G("$ZodCheckOverwrite", (e, t) => {
  or.init(e, t), e._zod.check = (r) => {
    r.value = t.tx(r.value);
  };
}), xb = class {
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
}, Ab = {
  major: 4,
  minor: 6,
  patch: 7
}, yt = /* @__PURE__ */ G("$ZodType", (e, t) => {
  var r;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = Ab;
  const n = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...n ?? []] : n?.length ? [...n] : [];
  for (const s of i) for (const a of s._zod.onattach) a(e);
  if (i.length === 0)
    (r = e._zod).deferred ?? (r.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const s = (o, c, u) => {
      if (o.memo) return o;
      let f = vn(o), d;
      for (const h of c) {
        if (h._zod.def.when) {
          if (sw(o) || !h._zod.def.when(o)) continue;
        } else if (f) continue;
        const p = o.issues.length, m = h._zod.check(o);
        if (m instanceof Promise && u?.async === !1) throw new gi();
        if (d || m instanceof Promise) d = (d ?? Promise.resolve()).then(async () => {
          await m, o.issues.length !== p && (Kl(o.issues, p, e), f || (f = vn(o, p)));
        });
        else {
          if (o.issues.length === p) continue;
          Kl(o.issues, p, e), f || (f = vn(o, p));
        }
      }
      return d ? d.then(() => o) : o;
    }, a = (o, c, u) => {
      if (vn(o))
        return o.aborted = !0, o;
      const f = s(c, i, u);
      if (f instanceof Promise) {
        if (u.async === !1) throw new gi();
        return f.then((d) => e._zod.parse(d, u));
      }
      return e._zod.parse(f, u);
    };
    e._zod.run = (o, c) => {
      if (c.skipChecks) return e._zod.parse(o, c);
      if (c.direction === "backward") {
        const f = e._zod.parse({
          value: o.value,
          issues: []
        }, {
          ...c,
          skipChecks: !0
        });
        return f instanceof Promise ? f.then((d) => a(d, o, c)) : a(f, o, c);
      }
      const u = e._zod.parse(o, c);
      if (u instanceof Promise) {
        if (c.async === !1) throw new gi();
        return u.then((f) => s(f, i, c));
      }
      return s(u, i, c);
    };
  }
}, {
  get "~standard"() {
    return ah(this, "~standard", ph(this));
  },
  set "~standard"(e) {
    Wn(this, "~standard", e);
  }
}), hh = (e, t) => e.issues.length ? { issues: e.issues.map((r) => Bn(r, t, nn())) } : { value: e.value };
async function Ib(e, t) {
  const r = { async: !0 };
  return hh(await e._zod.run({
    value: t,
    issues: []
  }, r), r);
}
function ph(e) {
  return {
    validate: (t) => {
      const r = { async: !1 };
      try {
        const n = e._zod.run({
          value: t,
          issues: []
        }, r);
        if (!(n instanceof Promise)) return hh(n, r);
      } catch {
      }
      return Ib(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
var Qc = /* @__PURE__ */ G("$ZodString", (e, t) => {
  yt.init(e, t), e._zod.pattern = t.pattern ?? ob, e._zod.parse = (r, n) => {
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
}), wt = /* @__PURE__ */ G("$ZodStringFormat", (e, t) => {
  Fo.init(e, t), Qc.init(e, t);
}), Eb = /* @__PURE__ */ G("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = Zw), wt.init(e, t);
}), Tb = /* @__PURE__ */ G("$ZodUUID", (e, t) => {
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
    t.pattern ?? (t.pattern = Qu(r));
  } else t.pattern ?? (t.pattern = Qu());
  wt.init(e, t);
}), Ob = /* @__PURE__ */ G("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = qw), wt.init(e, t);
});
function mh(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function Pb(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? mh(e) || 2 : Mb(e, t);
}
function Mb(e, t) {
  if (!t.normalize && t.protocol?.source === tb.source && !/^https?:\/\//i.test(e)) return 1;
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
var Nb = /[\t\n\r]/g;
function ef(e) {
  return e.replace(Nb, "");
}
function zb(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function Cb(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var Db = /* @__PURE__ */ G("$ZodURL", (e, t) => {
  wt.init(e, t), e._zod.check = (r) => {
    try {
      const n = r.value.trim(), i = Pb(n, t);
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
        r.value = ef(n);
        return;
      }
      t.hostname && !zb(i, t.hostname) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !Cb(i, t.protocol) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), r.value = t.normalize ? i.href : ef(n);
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
}), Lb = /* @__PURE__ */ G("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = Vw()), wt.init(e, t);
}), Rb = /* @__PURE__ */ G("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? Bw : Ww(t.length)), wt.init(e, t);
}), Fb = /* @__PURE__ */ G("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = Rw), wt.init(e, t);
}), $b = /* @__PURE__ */ G("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = Fw), wt.init(e, t);
}), Hb = /* @__PURE__ */ G("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = $w), wt.init(e, t);
}), jb = /* @__PURE__ */ G("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = Hw), wt.init(e, t);
}), Bb = /* @__PURE__ */ G("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = jw), wt.init(e, t);
}), Wb = /* @__PURE__ */ G("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = ab(t)), wt.init(e, t);
}), Ub = /* @__PURE__ */ G("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = ib), wt.init(e, t);
}), Zb = /* @__PURE__ */ G("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = sb(t)), wt.init(e, t);
}), qb = /* @__PURE__ */ G("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = Uw), wt.init(e, t);
}), Gb = /* @__PURE__ */ G("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Kw), wt.init(e, t);
}), Vb = /^[0-9a-fA-F:.]+$/;
function vh(e) {
  return Vb.test(e) ? mh(`http://[${e}]`) : !1;
}
var Kb = /* @__PURE__ */ G("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = Jw), wt.init(e, t), e._zod.check = (r) => {
    vh(r.value) || r.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Jb = /* @__PURE__ */ G("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = Yw), wt.init(e, t);
});
function Yb(e) {
  const t = e.split("/");
  if (t.length !== 2) return !1;
  const [r, n] = t;
  if (!n) return !1;
  const i = Number(n);
  return `${i}` !== n || i < 0 || i > 128 ? !1 : vh(r);
}
var Xb = /* @__PURE__ */ G("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = Xw), wt.init(e, t), e._zod.check = (r) => {
    Yb(r.value) || r.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function gh(e) {
  if (e === "") return !0;
  if (/\s/.test(e) || e.length % 4 !== 0) return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
var wh = /^[0-9a-zA-Z+/]*={0,2}$/, Qb = /* @__PURE__ */ G("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = wh), wt.init(e, t), e._zod.check = (r) => {
    gh(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), eu = /^[A-Za-z0-9_-]*$/;
function e_(e) {
  if (!eu.test(e)) return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/");
  return gh(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var t_ = /* @__PURE__ */ G("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = eu), wt.init(e, t), e._zod.check = (r) => {
    e_(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), r_ = /* @__PURE__ */ G("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = rb), wt.init(e, t);
});
function n_(e, t = null) {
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
var i_ = /* @__PURE__ */ G("$ZodJWT", (e, t) => {
  wt.init(e, t), e._zod.check = (r) => {
    n_(r.value, t.alg) || r.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), bh = /* @__PURE__ */ G("$ZodNumber", (e, t) => {
  yt.init(e, t), e._zod.pattern = Yc, e._zod.parse = (r, n) => {
    if (t.coerce) try {
      r.value = Number(r.value);
    } catch {
    }
    const i = r.value;
    if (typeof i == "number" && !Number.isNaN(i) && Number.isFinite(i)) return r;
    const s = typeof i == "number" ? Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : String(i) : void 0;
    return r.issues.push({
      expected: "number",
      code: "invalid_type",
      input: i,
      inst: e,
      ...s ? { received: s } : {}
    }), r;
  };
}), s_ = /* @__PURE__ */ G("$ZodNumberFormat", (e, t) => {
  hb.init(e, t), bh.init(e, t);
}), a_ = /* @__PURE__ */ G("$ZodBoolean", (e, t) => {
  yt.init(e, t), e._zod.pattern = cb, e._zod.parse = (r, n) => {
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
}), o_ = /* @__PURE__ */ G("$ZodUnknown", (e, t) => {
  yt.init(e, t), e._zod.parse = (r) => r;
}), l_ = /* @__PURE__ */ G("$ZodNever", (e, t) => {
  yt.init(e, t), e._zod.parse = (r, n) => (r.issues.push({
    expected: "never",
    code: "invalid_type",
    input: r.value,
    inst: e
  }), r);
});
function c_(e, t) {
  const r = Ku(e._zod.def.checks);
  if (!r.length) return;
  const n = Math.min(...r.map((s) => s[0])), i = e._zod.parse;
  e._zod.parse = (s, a) => {
    const o = t(s.value);
    if (o > n && !a?.skipChecks && a?.direction !== "backward") {
      for (const [c, u] of Ku(e._zod.def.checks)) if (o > c && u._zod.def.when(s)) {
        const f = s.issues.length;
        return u._zod.check(s), s.issues[f].continue = !1, Kl(s.issues, f, e), s;
      }
    }
    return i(s, a);
  };
}
var u_ = (e) => Array.isArray(e) ? e.length : -1;
function tf(e, t, r) {
  e.issues.length && t.issues.push(...Bi(r, e.issues)), t.value[r] = e.value;
}
var f_ = /* @__PURE__ */ G("$ZodArray", (e, t) => {
  yt.init(e, t);
  const r = Dr.memoizer;
  r?.attach(e), e._zod.parse = (n, i) => {
    const s = n.value;
    if (!Array.isArray(s))
      return n.issues.push({
        expected: "array",
        code: "invalid_type",
        input: s,
        inst: e
      }), n;
    n.value = r ? r.alloc(e, n, Array(s.length), i) : Array(s.length);
    const a = [], o = i?.abortEarly;
    for (let c = 0; c < s.length; c++) {
      const u = s[c], f = t.element._zod.run({
        value: u,
        issues: []
      }, i);
      if (f instanceof Promise) a.push(f.then((d) => tf(d, n, c)));
      else if (tf(f, n, c), o && f.issues.length !== 0 && vn(f)) break;
    }
    return a.length ? Promise.all(a).then(() => n) : n;
  }, c_(e, u_);
});
function uo(e, t, r, n, i, s) {
  const a = r in n, o = s === "optional";
  if (!(!a && o && i === "optional")) {
    if (e.issues.length) {
      if (i !== void 0 && o && !a) return;
      t.issues.push(...Bi(r, e.issues));
    }
    if (!a && i === void 0) {
      e.issues.length || t.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [r]
      });
      return;
    }
    e.value === void 0 ? (a || i === "defaulted" && !o) && (t.value[r] = void 0) : t.value[r] = e.value;
  }
}
var d_ = [];
function _h(e) {
  const t = Object.keys(e.shape), r = Object.getOwnPropertySymbols(e.shape), n = r.length ? r : d_, i = n.length ? [...t, ...n] : t;
  for (const a of i) if (!e.shape?.[a]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(a)}": expected a Zod schema`);
  const s = Yg(e.shape);
  return {
    ...e,
    allKeys: i,
    symbolKeys: n,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(s)
  };
}
function yh(e, t, r, n, i, s, a) {
  const o = [], c = i.keySet, u = i.catchall._zod, f = u.def.type, d = u.optin, h = u.optout;
  let p = 0;
  for (const m in t) {
    if (a && r.issues.length !== p) {
      if (vn(r, p)) break;
      p = r.issues.length;
    }
    if (c.has(m)) continue;
    if (m === "__proto__") {
      f === "never" && o.push(m);
      continue;
    }
    if (f === "never") {
      o.push(m);
      continue;
    }
    const w = u.run({
      value: t[m],
      issues: []
    }, n);
    w instanceof Promise ? e.push(w.then((v) => uo(v, r, m, t, d, h))) : uo(w, r, m, t, d, h);
  }
  return o.length && r.issues.push({
    code: "unrecognized_keys",
    keys: o,
    input: t,
    inst: s,
    continue: !0
  }), e.length ? Promise.all(e).then(() => r) : r;
}
var h_ = /* @__PURE__ */ G("$ZodObject", (e, t) => {
  yt.init(e, t);
  const r = Object.getOwnPropertyDescriptor(t, "shape"), n = r?.get ? r.get.raw : t.shape ?? {};
  if (n) {
    const u = () => {
      const f = { ...n };
      return Object.defineProperty(t, "shape", { value: f }), u.raw = f, f;
    };
    u.raw = n, Object.defineProperty(t, "shape", { get: u });
  }
  const i = Wc(() => _h(t));
  Xe(e, "propValues", (u) => {
    const f = u.def.shape, d = {};
    for (const h in f) {
      const p = f[h]._zod;
      if (p.values) {
        Object.prototype.hasOwnProperty.call(d, h) || Kn(d, h, /* @__PURE__ */ new Set());
        for (const m of p.values) d[h].add(m);
        p.optin !== void 0 && d[h].add(void 0);
      }
    }
    return d;
  });
  const s = lo, a = t.catchall;
  let o;
  const c = Dr.memoizer;
  c?.attach(e), e._zod.parse = (u, f) => {
    o ?? (o = i.value);
    const d = u.value;
    if (!s(d))
      return u.issues.push({
        expected: "object",
        code: "invalid_type",
        input: d,
        inst: e
      }), u;
    u.value = c ? c.alloc(e, u, {}, f) : {};
    const h = [], p = o.shape, m = f?.abortEarly;
    let w = u.issues.length;
    for (const v of o.allKeys) {
      if (m && u.issues.length !== w) {
        if (vn(u, w)) break;
        w = u.issues.length;
      }
      if (v === "__proto__") continue;
      const y = p[v], k = y._zod.optin, b = y._zod.optout, A = y._zod.run({
        value: d[v],
        issues: []
      }, f);
      A instanceof Promise ? h.push(A.then((S) => uo(S, u, v, d, k, b))) : uo(A, u, v, d, k, b);
    }
    return a ? yh(h, d, u, f, i.value, e, m === !0) : h.length ? Promise.all(h).then(() => u) : u;
  };
}), p_ = /* @__PURE__ */ G("$ZodObjectJIT", (e, t) => {
  h_.init(e, t);
  const r = e._zod.parse, n = Wc(() => _h(t)), i = Dr.memoizer, s = (p) => {
    const m = n.value, w = m.symbolKeys, v = new xb(["payload", "ctx"], {
      shape: p,
      inst: e,
      memo: i,
      syms: w
    }), y = (S) => `shape[${S}]._zod.run({ value: input[${S}], issues: [] }, ctx)`, k = (S, O) => `
          let ${S}_ab = false;
          for (let i = 0; i < ${S}.issues.length; i++) {
            const iss = ${S}.issues[i];
            iss.path = iss.path ? [${O}, ...iss.path] : [${O}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${S}_ab = true;
          }
          if (${S}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    v.write("const input = payload.value;");
    const b = /* @__PURE__ */ Object.create(null);
    let A = 0;
    for (const S of m.allKeys) b[S] = `key_${A++}`;
    v.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const S of m.allKeys) {
      if (S === "__proto__") continue;
      const O = b[S], T = typeof S == "symbol" ? `syms[${w.indexOf(S)}]` : Gg(S), $ = `${T} in input`, R = p[S], j = R?._zod?.optin, B = j !== void 0, le = R?._zod?.optout === "optional";
      if (v.write(`const ${O} = ${y(T)};`), B && le) {
        const ae = j === "optional" ? `${O}_present` : `${O}.value !== undefined || ${O}_present`;
        v.write(`
        const ${O}_present = ${$};
        if (!${O}.issues.length || ${O}_present) {
          if (${O}.issues.length) {${k(O, T)}
          }

          if (${ae}) {
            newResult[${T}] = ${O}.value;
          }
        }

      `);
      } else B ? (v.write(`
        if (${O}.issues.length) {${k(O, T)}
        }
      `), j === "defaulted" ? v.write(`newResult[${T}] = ${O}.value;`) : v.write(`
        if (${O}.value !== undefined || ${$}) {
          newResult[${T}] = ${O}.value;
        }
      `)) : v.write(`
        const ${O}_present = ${$};
        if (${O}.issues.length) {${k(O, T)}
        }
        if (!${O}_present && !${O}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${T}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${O}_present) {
          newResult[${T}] = ${O}.value;
        }

      `);
    }
    return v.write("payload.value = newResult;"), v.write("return payload;"), v.compile();
  };
  let a;
  const o = lo, c = !Dr.jitless, f = c && Kg.value, d = t.catchall;
  let h;
  e._zod.parse = (p, m) => {
    h ?? (h = n.value);
    const w = p.value;
    return o(w) ? c && f && m?.async === !1 && m.jitless !== !0 ? (a || (a = s(t.shape)), p = a(p, m), d ? yh([], w, p, m, h, e, m?.abortEarly === !0) : p) : r(p, m) : (p.issues.push({
      expected: "object",
      code: "invalid_type",
      input: w,
      inst: e
    }), p);
  };
});
function rf(e, t, r, n) {
  for (const s of e) if (s.issues.length === 0)
    return t.value = s.value, t;
  const i = e.filter((s) => !vn(s));
  return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: r,
    errors: e.map((s) => s.issues.map((a) => Bn(a, n, nn())))
  }), t);
}
var m_ = /* @__PURE__ */ G("$ZodUnion", (e, t) => {
  yt.init(e, t), Xe(e, "optin", (n) => n.def.options.some((i) => i._zod.optin === "defaulted") ? "defaulted" : n.def.options.some((i) => i._zod.optin !== void 0) ? "optional" : void 0), Xe(e, "optout", (n) => n.def.options.some((i) => i._zod.optout === "optional") ? "optional" : void 0), Xe(e, "values", (n) => {
    if (n.def.options.every((i) => i._zod.values)) return new Set(n.def.options.flatMap((i) => Array.from(i._zod.values)));
  }), Xe(e, "pattern", (n) => {
    if (n.def.options.every((i) => i._zod.pattern)) {
      const i = n.def.options.map((s) => s._zod.pattern);
      return new RegExp(`^(${i.map((s) => Uc(s.source)).join("|")})$`);
    }
  });
  const r = t.options.length === 1 ? t.options[0]._zod.run : null;
  e._zod.parse = (n, i) => {
    if (r) return r(n, i);
    let s = !1;
    const a = [];
    for (const o of t.options) {
      const c = o._zod.run({
        value: n.value,
        issues: []
      }, i);
      if (c instanceof Promise)
        a.push(c), s = !0;
      else {
        if (c.issues.length === 0) return c;
        a.push(c);
      }
    }
    return s ? Promise.all(a).then((o) => rf(o, n, e, i)) : rf(a, n, e, i);
  };
}), v_ = /* @__PURE__ */ G("$ZodIntersection", (e, t) => {
  yt.init(e, t), e._zod.parse = (r, n) => {
    const i = r.value, s = t.left._zod.run({
      value: i,
      issues: []
    }, n), a = t.right._zod.run({
      value: i,
      issues: []
    }, n);
    return s instanceof Promise || a instanceof Promise ? Promise.all([s, a]).then(([o, c]) => nf(r, o, c)) : nf(r, s, a);
  };
});
function Yl(e, t) {
  if (e === t) return {
    valid: !0,
    data: e
  };
  if (e instanceof Date && t instanceof Date && +e == +t) return {
    valid: !0,
    data: e
  };
  if (Ji(e) && Ji(t)) {
    const r = Object.keys(t), n = Object.keys(e).filter((s) => r.indexOf(s) !== -1), i = {
      ...e,
      ...t
    };
    Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
    for (const s of n) {
      if (s === "__proto__") continue;
      const a = Yl(e[s], t[s]);
      if (!a.valid) return {
        valid: !1,
        mergeErrorPath: [s, ...a.mergeErrorPath]
      };
      i[s] = a.data;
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
      const i = Yl(e[n], t[n]);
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
function nf(e, t, r) {
  const n = /* @__PURE__ */ new Map();
  let i;
  const s = /* @__PURE__ */ new Map(), a = (u, f) => {
    let d;
    if (u.code === "unrecognized_keys" && !u.path?.length)
      i ?? (i = u), d = u.keys;
    else if (u.code === "invalid_key" && u.origin === "record" && u.path?.length === 1) {
      const h = String(u.path[0]);
      s.has(h) || s.set(h, u), d = [h];
    } else return !1;
    for (const h of d)
      n.has(h) || n.set(h, {}), n.get(h)[f] = !0;
    return !0;
  };
  for (const u of t.issues) a(u, "l") || e.issues.push(u);
  for (const u of r.issues) a(u, "r") || e.issues.push(u);
  const o = [...n].filter(([, u]) => u.l && u.r).map(([u]) => u);
  if (o.length) {
    const u = i ? o.filter((f) => i.keys.includes(f)) : [];
    u.length && e.issues.push({
      ...i,
      keys: u
    });
    for (const f of o) !u.includes(f) && s.has(f) && e.issues.push(s.get(f));
  }
  const c = Yl(t.value, r.value);
  if (!c.valid) {
    if (vn(e)) return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
  }
  return e.value = c.data, e;
}
var g_ = /* @__PURE__ */ G("$ZodRecord", (e, t) => {
  yt.init(e, t);
  const r = Dr.memoizer;
  r?.attach(e), e._zod.parse = (n, i) => {
    const s = n.value;
    if (!Ji(s))
      return n.issues.push({
        expected: "record",
        code: "invalid_type",
        input: s,
        inst: e
      }), n;
    const a = [], o = t.keyType._zod.values;
    if (o && !t.partial) {
      n.value = r ? r.alloc(e, n, {}, i) : {};
      const c = /* @__PURE__ */ new Set();
      for (const f of o) if (typeof f == "string" || typeof f == "number" || typeof f == "symbol") {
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
            issues: d.issues.map((m) => Bn(m, i, nn())),
            input: f,
            path: [f],
            inst: e
          });
          continue;
        }
        const h = d.value;
        if (h === "__proto__") continue;
        const p = t.valueType._zod.run({
          value: s[f],
          issues: []
        }, i);
        p instanceof Promise ? a.push(p.then((m) => {
          m.issues.length && n.issues.push(...Bi(f, m.issues)), n.value[h] = m.value;
        })) : (p.issues.length && n.issues.push(...Bi(f, p.issues)), n.value[h] = p.value);
      }
      let u;
      for (const f in s) if (!c.has(f))
        if (t.mode === "loose") {
          if (f === "__proto__") continue;
          n.value[f] = s[f];
        } else
          u = u ?? [], u.push(f);
      u && u.length > 0 && n.issues.push({
        code: "unrecognized_keys",
        input: s,
        inst: e,
        keys: u,
        continue: !0
      });
    } else {
      n.value = r ? r.alloc(e, n, {}, i) : {};
      let c;
      for (const u of Reflect.ownKeys(s)) {
        if (u === "__proto__" || !Object.prototype.propertyIsEnumerable.call(s, u)) continue;
        let f = t.keyType._zod.run({
          value: u,
          issues: []
        }, i);
        if (f instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
        if (typeof u == "string" && Yc.test(u) && f.issues.length) {
          const p = t.keyType._zod.run({
            value: Number(u),
            issues: []
          }, i);
          if (p instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
          p.issues.length === 0 && (f = p);
        }
        if (f.issues.length) {
          t.mode === "loose" ? n.value[u] = s[u] : o ? (c = c ?? [], c.push(u)) : n.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: f.issues.map((p) => Bn(p, i, nn())),
            input: u,
            path: [u],
            inst: e
          });
          continue;
        }
        const d = f.value;
        if (d === "__proto__") continue;
        const h = t.valueType._zod.run({
          value: s[u],
          issues: []
        }, i);
        h instanceof Promise ? a.push(h.then((p) => {
          p.issues.length && n.issues.push(...Bi(u, p.issues)), n.value[d] = p.value;
        })) : (h.issues.length && n.issues.push(...Bi(u, h.issues)), n.value[d] = h.value);
      }
      c && c.length > 0 && n.issues.push({
        code: "unrecognized_keys",
        input: s,
        inst: e,
        keys: c,
        continue: !0
      });
    }
    return a.length ? Promise.all(a).then(() => n) : n;
  };
}), w_ = /* @__PURE__ */ G("$ZodEnum", (e, t) => {
  yt.init(e, t);
  const r = Gl(t.entries), n = new Set(r);
  e._zod.values = n, Xe(e, "pattern", (i) => {
    const s = Gl(i.def.entries).filter((a) => Jg.has(typeof a));
    return new RegExp(s.length ? `^(${s.map((a) => Yi(a.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (i, s) => {
    const a = i.value;
    return n.has(a) || i.issues.push({
      code: "invalid_value",
      values: r,
      input: a,
      inst: e
    }), i;
  };
}), b_ = /* @__PURE__ */ G("$ZodLiteral", (e, t) => {
  yt.init(e, t);
  const r = new Set(t.values);
  e._zod.values = r, Xe(e, "pattern", (n) => {
    const i = n.def.values;
    return new RegExp(i.length ? `^(${i.map((s) => typeof s == "string" ? Yi(s) : s ? Yi(s.toString()) : String(s)).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (n, i) => {
    const s = n.value;
    return r.has(s) || n.issues.push({
      code: "invalid_value",
      values: t.values,
      input: s,
      inst: e
    }), n;
  };
}), __ = /* @__PURE__ */ G("$ZodTransform", (e, t) => {
  yt.init(e, t), e._zod.optin = "optional", Dr.memoizer?.guard(e), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new lh(e.constructor.name);
    const i = t.transform(r.value, r);
    if (n.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((s) => (r.value = s, r));
    if (i instanceof Promise) throw new gi();
    return r.value = i, r;
  };
});
function sf(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
var kh = /* @__PURE__ */ G("$ZodOptional", (e, t) => {
  yt.init(e, t), Xe(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", Xe(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? /* @__PURE__ */ new Set([...n, void 0]) : void 0;
  }), Xe(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Uc(n.source)})?$`) : void 0;
  }), e._zod.parse = (r, n) => {
    if (r.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted") return r;
      const i = t.innerType._zod.run({
        value: r.value,
        issues: []
      }, n);
      return i instanceof Promise ? i.then((s) => sf(r, s)) : sf(r, i);
    }
    return t.innerType._zod.run(r, n);
  };
}), y_ = /* @__PURE__ */ G("$ZodExactOptional", (e, t) => {
  kh.init(e, t), Xe(e, "values", (r) => r.def.innerType._zod.values), Xe(e, "pattern", (r) => r.def.innerType._zod.pattern), e._zod.parse = (r, n) => t.innerType._zod.run(r, n);
}), k_ = /* @__PURE__ */ G("$ZodNullable", (e, t) => {
  yt.init(e, t), Xe(e, "optin", (r) => r.def.innerType._zod.optin), Xe(e, "optout", (r) => r.def.innerType._zod.optout), Xe(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Uc(n.source)}|null)$`) : void 0;
  }), Xe(e, "values", (r) => r.def.innerType._zod.values ? /* @__PURE__ */ new Set([...r.def.innerType._zod.values, null]) : void 0), e._zod.parse = (r, n) => r.value === null ? r : t.innerType._zod.run(r, n);
}), S_ = /* @__PURE__ */ G("$ZodDefault", (e, t) => {
  yt.init(e, t), e._zod.optin = "defaulted", Xe(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    if (r.value === void 0)
      return r.value = t.defaultValue, r;
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => af(s, t)) : af(i, t);
  };
});
function af(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
var x_ = /* @__PURE__ */ G("$ZodPrefault", (e, t) => {
  yt.init(e, t), e._zod.optin = "defaulted", Xe(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => (n.direction === "backward" || r.value === void 0 && (r.value = t.defaultValue), t.innerType._zod.run(r, n));
}), A_ = /* @__PURE__ */ G("$ZodNonOptional", (e, t) => {
  yt.init(e, t), Xe(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? new Set([...n].filter((i) => i !== void 0)) : void 0;
  }), e._zod.parse = (r, n) => {
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => of(s, e)) : of(i, e);
  };
});
function of(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function lf(e, t, r, n) {
  return t.issues.length ? (e.value = r.catchValue({
    ...t,
    value: e.value,
    error: { issues: t.issues.map((i) => Bn(i, n, nn())) },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var I_ = /* @__PURE__ */ G("$ZodCatch", (e, t) => {
  yt.init(e, t), Xe(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), Xe(e, "optout", (r) => r.def.innerType._zod.optout), Xe(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run({
      value: r.value,
      issues: []
    }, n);
    return i instanceof Promise ? i.then((s) => lf(r, s, t, n)) : lf(r, i, t, n);
  };
}), E_ = /* @__PURE__ */ G("$ZodPipe", (e, t) => {
  yt.init(e, t), Xe(e, "values", (r) => r.def.in._zod.values), Xe(e, "optin", (r) => r.def.in._zod.optin), Xe(e, "optout", (r) => r.def.out._zod.optout), Xe(e, "propValues", (r) => r.def.in._zod.propValues), e._zod.parse = (r, n) => {
    if (n.direction === "backward") {
      const s = t.out._zod.run(r, n);
      return s instanceof Promise ? s.then((a) => Ca(a, t.in, n)) : Ca(s, t.in, n);
    }
    const i = t.in._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => Ca(s, t.out, n)) : Ca(i, t.out, n);
  };
});
function Ca(e, t, r) {
  return e.issues.some((n) => n.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
    value: e.value,
    issues: e.issues
  }, r);
}
var T_ = /* @__PURE__ */ G("$ZodReadonly", (e, t) => {
  yt.init(e, t), Xe(e, "propValues", (r) => r.def.innerType._zod.propValues), Xe(e, "values", (r) => r.def.innerType._zod.values), Xe(e, "optin", (r) => r.def.innerType?._zod?.optin), Xe(e, "optout", (r) => r.def.innerType?._zod?.optout), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then(cf) : cf(i);
  };
});
function cf(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
var O_ = /* @__PURE__ */ G("$ZodCustom", (e, t) => {
  or.init(e, t), yt.init(e, t), e._zod.parse = (r, n) => r, e._zod.check = (r) => {
    const n = r.value, i = t.fn(n);
    if (i instanceof Promise) return i.then((s) => uf(s, r, n, e));
    uf(i, r, n, e);
  };
});
function uf(e, t, r, n) {
  if (!e) {
    const i = {
      code: "custom",
      input: r,
      inst: n,
      path: [...n._zod.def.path ?? []],
      continue: !n._zod.def.abort
    };
    n._zod.def.params && (i.params = n._zod.def.params), t.issues.push(ua(i));
  }
}
var P_ = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, Xl = "~memo", ff = [];
function Sh(e) {
  return e !== null && typeof e == "object";
}
function wl(e) {
  return e.map((t) => t.path ? {
    ...t,
    path: t.path.slice()
  } : { ...t });
}
var xh = /* @__PURE__ */ new WeakMap(), $s = 0, qa = 1, Ks = 2;
function Ga(e, t, r) {
  const n = xh.get(e);
  if (n !== void 0) return n ? Ks : $s;
  if (t.has(e)) return Ks;
  t.add(e);
  let i = $s;
  const s = (u) => {
    if (i !== Ks && u?._zod) {
      const f = Ga(u, t, r);
      f > i && (i = f);
    }
  }, a = (u, f) => {
    let d = $s;
    for (const h of Reflect.ownKeys(u)) {
      const p = Object.getOwnPropertyDescriptor(u, h);
      if (f && !p.enumerable) continue;
      const m = p.get ? qa : p.value?._zod ? Ga(p.value, t, r) : $s;
      m > d && (d = m);
    }
    return d;
  }, o = (u) => {
    u > i && (i = u);
  }, c = e._zod.def;
  switch (c.type) {
    case "object": {
      const u = Xd(c);
      o(u ? a(u, !0) : qa), s(c.catchall);
      break;
    }
    case "array":
      s(c.element);
      break;
    case "tuple":
      for (const u of c.items) s(u);
      s(c.rest);
      break;
    case "record":
    case "map":
      s(c.keyType), s(c.valueType);
      break;
    case "set":
      s(c.valueType);
      break;
    case "union":
      for (const u of c.options) s(u);
      break;
    case "intersection":
      s(c.left), s(c.right);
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
      s(c.innerType);
      break;
    case "pipe":
      s(c.in), s(c.out);
      break;
    case "function":
      s(c.input), s(c.output);
      break;
    case "lazy": {
      const u = c._cachedInner ?? (r ? e._zod.innerType : void 0);
      o(u ? Ga(u, t, !1) : qa);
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
          if (d._zod) s(d);
          else if (Array.isArray(d)) for (const h of d) s(h);
        }
      }
  }
  return t.delete(e), M_(e, i);
}
function M_(e, t) {
  return t !== qa && xh.set(e, t === Ks), t;
}
function N_(e, t) {
  let r = e.buckets.get(t);
  return r || (r = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, r)), r;
}
var Da, La = [], z_ = {
  alloc(e, t, r) {
    const n = Da;
    if (!n) return r;
    Da = void 0;
    const i = {
      value: r,
      issues: null
    };
    return n.set(t.value, i), La.push(i), r;
  },
  guard(e) {
    var t;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const r = e._zod.parse, n = (i, s) => {
        if (s.direction !== "backward" && D_(s, i.value)) throw new P_();
        return r(i, s);
      };
      e._zod.parse = n, e._zod.run === r && (e._zod.run = n);
    });
  },
  attach(e) {
    var t;
    let r, n = !1, i, s;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const a = e._zod.parse, o = (c, u) => {
        if (r === void 0) {
          const y = Ga(e, /* @__PURE__ */ new Set(), !1);
          if (y === $s)
            return e._zod.parse = a, e._zod.run === o && (e._zod.run = a), a(c, u);
          y === Ks || n ? r = !0 : n = !0;
        }
        const f = c.value;
        if (!Sh(f)) return a(c, u);
        let d = u[Xl];
        d || (d = {
          buckets: /* @__PURE__ */ new WeakMap(),
          backEdges: void 0
        }, u[Xl] = d);
        let h;
        i === u ? h = s : (h = N_(d, e), i = u, s = h);
        const p = h.get(f);
        if (p)
          return c.value = p.value, p.issues ? p.issues.length && c.issues.push(...wl(p.issues)) : (c.memo = !0, d.backEdges ?? (d.backEdges = /* @__PURE__ */ new WeakSet()), d.backEdges.add(p.value)), c;
        Da = h;
        const m = La.length, w = a(c, u);
        Da = void 0;
        const v = La.length > m ? La.pop() : void 0;
        return w instanceof Promise ? w.then((y) => (v && (v.issues = y.issues.length ? wl(y.issues) : ff), y)) : (v && (v.issues = w.issues.length ? wl(w.issues) : ff), w);
      };
      e._zod.parse = o, e._zod.run === a && (e._zod.run = o);
    });
  }
};
function C_() {
  return z_;
}
function D_(e, t) {
  const r = e[Xl]?.backEdges;
  return r !== void 0 && Sh(t) && r.has(t);
}
var L_ = () => {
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
  function t(s) {
    return e[s] ?? null;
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
  function i(s, a) {
    return s === "number" && typeof a == "number" && !Number.isFinite(a) ? String(a) : n[s] ?? s;
  }
  return (s) => {
    switch (s.code) {
      case "invalid_type":
        return `Invalid input: expected ${i(s.expected)}, received ${i(ow(s.input), s.input)}`;
      case "invalid_value":
        return s.values.length === 1 ? `Invalid input: expected ${nh(s.values[0])}` : `Invalid option: expected one of ${Gu(s.values, "|")}`;
      case "too_big": {
        const a = s.exact ? "exactly " : s.inclusive ? "<=" : "<", o = t(s.origin);
        return o ? `Too big: expected ${s.origin ?? "value"} to have ${a}${s.maximum.toString()} ${o.unit ?? "elements"}` : `Too big: expected ${s.origin ?? "value"} to be ${a}${s.maximum.toString()}`;
      }
      case "too_small": {
        const a = s.exact ? "exactly " : s.inclusive ? ">=" : ">", o = t(s.origin);
        return o ? `Too small: expected ${s.origin} to have ${a}${s.minimum.toString()} ${o.unit}` : `Too small: expected ${s.origin} to be ${a}${s.minimum.toString()}`;
      }
      case "invalid_format": {
        const a = s;
        return a.format === "starts_with" ? `Invalid string: must start with "${a.prefix}"` : a.format === "ends_with" ? `Invalid string: must end with "${a.suffix}"` : a.format === "includes" ? `Invalid string: must include "${a.includes}"` : a.format === "regex" ? `Invalid string: must match pattern ${a.pattern}` : `Invalid ${r[a.format] ?? s.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${s.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${s.keys.length > 1 ? "s" : ""}: ${Gu(s.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${s.origin}`;
      case "invalid_union":
        return s.options && Array.isArray(s.options) && s.options.length > 0 ? `Invalid discriminator value. Expected ${s.options.map((a) => `'${a}'`).join(" | ")}` : s.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
      case "invalid_element":
        return `Invalid value in ${s.origin}`;
      default:
        return "Invalid input";
    }
  };
};
function R_() {
  return { localeError: L_() };
}
var df, F_ = class {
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
function $_() {
  return new F_();
}
(df = globalThis).__zod_globalRegistry ?? (df.__zod_globalRegistry = $_());
var Hs = globalThis.__zod_globalRegistry;
function Ah(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function H_(e, t) {
  return new e(Ah({
    type: "string",
    ..._e(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function j_(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function B_(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function W_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function U_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Z_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function q_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function G_(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function V_(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function K_(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function J_(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Y_(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function X_(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Q_(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ey(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ty(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ry(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ny(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function iy(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function sy(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ay(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function oy(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ly(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function cy(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function uy(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function fy(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function dy(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function hy(e, t) {
  return new e(Ah({
    type: "number",
    checks: [],
    ..._e(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function py(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function my(e, t) {
  return new e({
    type: "boolean",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function vy(e) {
  return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function gy(e, t) {
  return new e({
    type: "never",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function hf(e, t) {
  return new fh({
    check: "less_than",
    ..._e(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function bl(e, t) {
  return new fh({
    check: "less_than",
    ..._e(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function pf(e, t) {
  return new dh({
    check: "greater_than",
    ..._e(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function _l(e, t) {
  return new dh({
    check: "greater_than",
    ..._e(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function mf(e, t) {
  return new db({
    check: "multiple_of",
    ..._e(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function Ih(e, t) {
  return new pb({
    check: "max_length",
    ..._e(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function fo(e, t) {
  return new mb({
    check: "min_length",
    ..._e(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function Eh(e, t) {
  return new vb({
    check: "length_equals",
    ..._e(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function wy(e, t) {
  return new gb({
    check: "string_format",
    format: "regex",
    ..._e(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function by(e) {
  return new wb({
    check: "string_format",
    format: "lowercase",
    ..._e(e)
  });
}
// @__NO_SIDE_EFFECTS__
function _y(e) {
  return new bb({
    check: "string_format",
    format: "uppercase",
    ..._e(e)
  });
}
// @__NO_SIDE_EFFECTS__
function yy(e, t) {
  return new _b({
    check: "string_format",
    format: "includes",
    ..._e(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function ky(e, t) {
  return new yb({
    check: "string_format",
    format: "starts_with",
    ..._e(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function Sy(e, t) {
  return new kb({
    check: "string_format",
    format: "ends_with",
    ..._e(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function is(e) {
  return new Sb({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function xy(e) {
  return /* @__PURE__ */ is((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function Ay() {
  return /* @__PURE__ */ is((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function Iy() {
  return /* @__PURE__ */ is((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function Ey() {
  return /* @__PURE__ */ is((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function Ty() {
  return /* @__PURE__ */ is((e) => Vg(e));
}
// @__NO_SIDE_EFFECTS__
function Oy(e, t, r) {
  return new e({
    type: "array",
    element: t,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function Py(e, t, r) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function My(e, t) {
  const r = /* @__PURE__ */ Ny((n) => (n.addIssue = (i) => {
    if (typeof i == "string") n.issues.push(ua(i, n.value, r._zod.def));
    else {
      const s = i;
      s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = n.value), s.inst ?? (s.inst = r), s.continue ?? (s.continue = !r._zod.def.abort), n.issues.push(ua(s));
    }
  }, e(n.value, n)), t);
  return r;
}
// @__NO_SIDE_EFFECTS__
function Ny(e, t) {
  const r = new or({
    check: "custom",
    ..._e(t)
  });
  return r._zod.check = e, r;
}
function Js(e, ...t) {
  for (const r of t) for (const n of Reflect.ownKeys(r)) Object.prototype.propertyIsEnumerable.call(r, n) && Kn(e, n, r[n]);
  return e;
}
function Th(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? Hs,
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
function Un(e, t, r, n, i) {
  const s = typeof t.unrepresentable == "function" ? t.unrepresentable({
    zodSchema: e,
    path: n.path,
    message: i
  }) : t.unrepresentable;
  if (s === "any") return !1;
  if (s === void 0 || s === "throw") throw new Error(i);
  return Object.assign(r, s), !0;
}
function Nt(e, t, r = {
  path: [],
  schemaPath: []
}) {
  var n;
  const i = e._zod.def, s = t.seen.get(e);
  if (s)
    return s.count++, r.schemaPath.includes(e) && (s.cycle = r.path), s.schema;
  const a = {
    schema: {},
    count: 1,
    cycle: void 0,
    path: r.path
  };
  t.seen.set(e, a), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
  const o = e._zod.toJSONSchema?.();
  if (o) a.schema = o;
  else {
    const u = {
      ...r,
      schemaPath: [...r.schemaPath, e],
      path: r.path
    };
    if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, a.schema, u);
    else {
      const d = a.schema, h = t.processors[i.type];
      if (!h) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
      h(e, t, d, u);
    }
    const f = e._zod.parent;
    f && (a.ref || (a.ref = f), Nt(f, t, u), t.seen.get(f).isParent = !0);
  }
  const c = t.metadataRegistry.get(e);
  return c && Js(a.schema, c), t.io === "input" && Kt(e) && (delete a.schema.examples, delete a.schema.default), t.io === "input" && "_prefault" in a.schema && ((n = a.schema).default ?? (n.default = a.schema._prefault)), delete a.schema._prefault, t.seen.get(e).schema;
}
function vf(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function Oh(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (e.external && e.sharedDefsExtractedFor === e.external) return;
  const n = /* @__PURE__ */ new Map();
  for (const a of e.seen.entries()) {
    const o = e.metadataRegistry.get(a[0])?.id;
    if (o) {
      const c = n.get(o);
      if (c && c !== a[0]) throw new Error(`Duplicate schema id "${o}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      n.set(o, a[0]);
    }
  }
  const i = (a) => {
    const o = e.target === "draft-2020-12" ? "$defs" : "definitions";
    if (e.external) {
      const d = e.external.registry.get(a[0])?.id, h = e.external.uri ?? ((m) => m);
      if (d) return { ref: h(d) };
      const p = a[1].defId ?? a[1].schema.id ?? `schema${e.counter++}`;
      return a[1].defId = p, {
        defId: p,
        ref: `${h("__shared")}#/${o}/${vf(p)}`
      };
    }
    const c = "#", u = `${c}/${o}/`;
    if (a[1] === r && !a[1].schema.id) return { ref: c };
    const f = a[1].schema.id ?? `__schema${e.counter++}`;
    return {
      defId: f,
      ref: u + vf(f)
    };
  }, s = (a) => {
    if (a[1].schema.$ref) return;
    const o = a[1], { ref: c, defId: u } = i(a);
    o.def = { ...o.schema }, u && (o.defId = u);
    const f = o.schema;
    for (const d in f) delete f[d];
    f.$ref = c;
  };
  if (e.cycles === "throw") for (const a of e.seen.entries()) {
    const o = a[1];
    if (o.cycle) throw new Error(`Cycle detected: #/${o.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
  }
  for (const a of e.seen.entries()) {
    const o = a[1];
    if (t === a[0]) {
      s(a);
      continue;
    }
    if (e.external) {
      const c = e.external.registry.get(a[0])?.id;
      if (t !== a[0] && c) {
        s(a);
        continue;
      }
    }
    if (e.metadataRegistry.get(a[0])?.id) {
      s(a);
      continue;
    }
    if (o.cycle) {
      s(a);
      continue;
    }
    o.count > 1 && e.reused === "ref" && s(a);
  }
  e.external && (e.sharedDefsExtractedFor = e.external);
}
function Ph(e) {
  const t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  const r = [];
  for (const n of t) {
    if (!n || typeof n != "object") return;
    Ph(n);
    const i = Object.keys(n);
    if (i.length !== 1 || i[0] !== "type") return;
    const s = n.type;
    for (const a of Array.isArray(s) ? s : [s]) {
      if (typeof a != "string") return;
      r.includes(a) || r.push(a);
    }
  }
  delete e.anyOf, e.type = r.length === 1 ? r[0] : r;
}
var Mh = /* @__PURE__ */ new Set([
  "type",
  "properties",
  "required",
  "additionalProperties"
]), gf = ["oneOf", "anyOf"];
function wf(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function Ql(e) {
  const t = [];
  for (const s of e) {
    if (typeof s != "object" || s.type !== "object") return null;
    for (const a in s) if (!Mh.has(a)) return null;
    t.push(s);
  }
  const r = {}, n = /* @__PURE__ */ new Set();
  for (const s of t) {
    for (const a in s.properties) {
      if (Object.prototype.hasOwnProperty.call(r, a)) continue;
      const o = [];
      for (const u of t) {
        const f = u.properties?.[a] ?? wf(u);
        f != null && (o.some((d) => JSON.stringify(d) === JSON.stringify(f)) || o.push(f));
      }
      const c = o.length === 1 ? o[0] : Ql(o) ?? { allOf: o };
      Kn(r, a, c);
    }
    for (const a of s.required ?? []) n.add(a);
  }
  const i = {
    type: "object",
    properties: r
  };
  if (n.size && (i.required = [...n]), t.every((s) => s.additionalProperties === !1)) i.additionalProperties = !1;
  else {
    const s = [];
    for (const a of t) {
      const o = wf(a);
      o && !s.some((c) => JSON.stringify(c) === JSON.stringify(o)) && s.push(o);
    }
    s.length === 1 ? i.additionalProperties = s[0] : s.length > 1 && (i.additionalProperties = { allOf: s });
  }
  return i;
}
function zy(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (const i of Mh) if (i in e) return;
  const r = t.filter((i) => gf.some((s) => Array.isArray(i[s])));
  let n = null;
  if (!r.length) n = Ql(t);
  else {
    const i = r[0], s = gf.find((c) => Array.isArray(i[c]));
    if (Object.keys(i).length !== 1) return;
    const a = t.filter((c) => c !== i), o = i[s].map((c) => Ql([...a, c]));
    if (o.some((c) => !c)) return;
    n = { [s]: o };
  }
  n && (delete e.allOf, Js(e, n));
}
function Nh(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const n = (o) => {
    const c = e.seen.get(o);
    if (c.ref === null) return;
    const u = c.def ?? c.schema, f = { ...u }, d = c.ref;
    if (c.ref = null, d) {
      n(d);
      const p = e.seen.get(d), m = p.schema;
      if (m.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (u.allOf = u.allOf ?? [], u.allOf.push(m)) : Js(u, m), Js(u, f), o._zod.parent === d) for (const w in u)
        w === "$ref" || w === "allOf" || w in f || delete u[w];
      if (m.$ref && p.def) for (const w in u)
        w === "$ref" || w === "allOf" || w in p.def && JSON.stringify(u[w]) === JSON.stringify(p.def[w]) && delete u[w];
    }
    const h = o._zod.parent;
    if (h && h !== d) {
      n(h);
      const p = e.seen.get(h);
      if (p?.schema.$ref && (u.$ref = p.schema.$ref, p.def))
        for (const m in u)
          m === "$ref" || m === "allOf" || m in p.def && JSON.stringify(u[m]) === JSON.stringify(p.def[m]) && delete u[m];
    }
    e.override({
      zodSchema: o,
      jsonSchema: u,
      path: c.path ?? []
    });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (const o of [...e.seen.entries()].reverse()) n(o[0]);
    if (e.target !== "openapi-3.0") for (const o of e.seen.entries()) Ph(o[1].def ?? o[1].schema);
    for (const o of e.deferred) o();
    if (e.intersections.length) {
      const o = /* @__PURE__ */ new Map();
      for (const c of e.seen.values()) for (const u of [c.schema, c.def]) {
        const f = u?.allOf;
        if (!Array.isArray(f)) continue;
        const d = o.get(f);
        d ? d.push(u) : o.set(f, [u]);
      }
      for (const c of e.intersections) for (const u of o.get(c) ?? []) zy(u);
    }
  }
  const i = {};
  if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const o = e.external.registry.get(t)?.id;
    if (!o) throw new Error("Schema is missing an `id` property");
    i.$id = e.external.uri(o);
  }
  Js(i, r.defId ? r.schema : r.def ?? r.schema);
  const s = e.metadataRegistry.get(t)?.id;
  s !== void 0 && i.id === s && delete i.id;
  const a = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external) for (const o of e.seen.entries()) {
    const c = o[1];
    c.def && c.defId && (c.def.id === c.defId && delete c.def.id, Kn(a, c.defId, c.def));
  }
  e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(a).length > 0 && (e.target === "draft-2020-12" ? i.$defs = a : i.definitions = a);
  try {
    const o = JSON.parse(JSON.stringify(i));
    return Object.defineProperty(o, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: ho(t, "input", e.processors),
          output: ho(t, "output", e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), o;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function Kt(e, t) {
  const r = t ?? { seen: /* @__PURE__ */ new Set() };
  if (r.seen.has(e)) return !1;
  r.seen.add(e);
  const n = e._zod.def;
  if (n.type === "transform") return !0;
  if (n.type === "array") return Kt(n.element, r);
  if (n.type === "set") return Kt(n.valueType, r);
  if (n.type === "lazy") return Kt(n.getter(), r);
  if (n.type === "promise" || n.type === "optional" || n.type === "nonoptional" || n.type === "nullable" || n.type === "readonly" || n.type === "default" || n.type === "prefault" || n.type === "catch") return Kt(n.innerType, r);
  if (n.type === "intersection") return Kt(n.left, r) || Kt(n.right, r);
  if (n.type === "record" || n.type === "map") return Kt(n.keyType, r) || Kt(n.valueType, r);
  if (n.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : Kt(n.in, r) || Kt(n.out, r);
  if (n.type === "object") {
    for (const i in n.shape) if (Kt(n.shape[i], r)) return !0;
    return !1;
  }
  if (n.type === "union") {
    for (const i of n.options) if (Kt(i, r)) return !0;
    return !1;
  }
  if (n.type === "tuple") {
    for (const i of n.items) if (Kt(i, r)) return !0;
    return !!(n.rest && Kt(n.rest, r));
  }
  return !1;
}
var Cy = (e, t = {}) => (r) => {
  const n = Th({
    ...r,
    processors: t
  });
  return Nt(e, n), Oh(n, e), Nh(n, e);
}, ho = (e, t, r = {}) => (n) => {
  const { libraryOptions: i, target: s } = n ?? {}, a = Th({
    ...i ?? {},
    target: s,
    io: t,
    processors: r
  });
  return Nt(e, a), Oh(a, e), Nh(a, e);
}, Xi = (e, t, r) => {
  (e[t] === void 0 || r > e[t]) && (e[t] = r);
}, Qi = (e, t, r) => {
  (e[t] === void 0 || r < e[t]) && (e[t] = r);
}, bf = (e, t) => {
  Xi(e, "minimum", t), Qi(e, "maximum", t);
}, zh = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, Ch = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, Dh = (e, t) => {
  e.mime = e.mime ? e.mime.filter((r) => t.includes(r)) : [...t];
}, Lh = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, _f = (e, t) => Xi(e, "minimum", t.minimum), yf = (e, t) => Qi(e, "maximum", t.maximum), kf = (e) => (t, r) => {
  Lh(t, r.format);
  const [n, i] = e[r.format];
  Xi(t, "minimum", n), Qi(t, "maximum", i);
}, Dy = {
  greater_than: (e, t) => Xi(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => Qi(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => zh(e, t.value),
  number_format: kf(ih),
  bigint_format: kf(Xg),
  min_length: _f,
  max_length: yf,
  length_equals: (e, t) => bf(e, t.length),
  min_size: _f,
  max_size: yf,
  size_equals: (e, t) => bf(e, t.size),
  string_format: (e, t) => {
    Lh(e, t.format), t.pattern && Ch(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => Dh(e, t.mime)
};
function Mr(e) {
  const t = {}, r = e._zod.def, n = e._zod.traits.has("$ZodCheck") ? [e, ...r.checks ?? []] : r.checks ?? [];
  for (const s of n) Dy[s._zod.def.check]?.(t, s._zod.def);
  const i = e._zod.bag;
  i.minimum !== void 0 && Xi(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && Xi(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && Qi(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && Qi(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && zh(t, i.multipleOf), i.format !== void 0 && (t.format ?? (t.format = i.format), i.format.includes("int") && (t.isInt = !0)), i.mime && Dh(t, i.mime);
  for (const s of i.patterns ?? []) Ch(t, s);
  return t;
}
var Ly = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
}, Ry = /* @__PURE__ */ new Map([[wh, Qw], [eu, eb]]), Rh = (e) => Ry.get(e) ?? e, Fy = (e, t, r, n) => {
  const i = r;
  i.type = "string";
  const { minimum: s, maximum: a, format: o, patterns: c, contentEncoding: u, laxFormat: f } = Mr(e);
  if (typeof s == "number" && (i.minLength = s), typeof a == "number" && (i.maxLength = a), o && (i.format = Ly[o] ?? o, i.format === "" && delete i.format, (o === "time" || f) && delete i.format), u && (i.contentEncoding = u), c && c.size > 0) {
    const d = [...c].map(Rh);
    d.length === 1 ? i.pattern = d[0].source : d.length > 1 && (i.allOf = [...d.map((h) => ({
      ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
      pattern: h.source
    }))]);
  }
}, $y = (e, t, r, n) => {
  const i = r, { minimum: s, maximum: a, multipleOf: o, exclusiveMaximum: c, exclusiveMinimum: u, isInt: f } = Mr(e);
  i.type = f ? "integer" : "number";
  const d = typeof u == "number" && u >= (s ?? Number.NEGATIVE_INFINITY), h = typeof c == "number" && c <= (a ?? Number.POSITIVE_INFINITY), p = t.target === "draft-04" || t.target === "openapi-3.0";
  if (d ? p ? (i.minimum = u, i.exclusiveMinimum = !0) : i.exclusiveMinimum = u : typeof s == "number" && (i.minimum = s), h ? p ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof a == "number" && (i.maximum = a), o) {
    const m = /* @__PURE__ */ new Set();
    for (const y of o) Number.isFinite(y) && y !== 0 ? m.add(Math.abs(y)) : Un(e, t, i, n, `A multipleOf divisor of ${y} cannot be represented in JSON Schema`);
    const [w, ...v] = m;
    w !== void 0 && (i.multipleOf = w), v.length && (i.allOf = [...i.allOf ?? [], ...v.map((y) => ({ multipleOf: y }))]);
  }
}, Hy = (e, t, r, n) => {
  r.type = "boolean";
}, jy = (e, t, r, n) => {
  r.not = {};
}, By = (e, t, r, n) => {
}, Wy = (e, t, r, n) => {
  const i = e._zod.def, s = Gl(i.entries);
  if (s.length === 0) {
    r.not = {};
    return;
  }
  s.every((a) => typeof a == "number") && (r.type = "number"), s.every((a) => typeof a == "string") && (r.type = "string"), r.enum = s;
}, Uy = (e, t, r, n) => {
  const i = e._zod.def;
  if (i.values.length === 0) {
    r.not = {};
    return;
  }
  const s = [];
  for (const a of i.values) if (a === void 0) {
    if (Un(e, t, r, n, "Literal `undefined` cannot be represented in JSON Schema")) return;
  } else if (typeof a == "bigint") {
    if (Un(e, t, r, n, "BigInt literals cannot be represented in JSON Schema")) return;
    s.push(Number(a));
  } else s.push(a);
  if (s.length !== 0)
    if (s.length === 1) {
      const a = s[0];
      r.type = a === null ? "null" : typeof a, t.target === "draft-04" || t.target === "openapi-3.0" ? r.enum = [a] : r.const = a;
    } else
      s.every((a) => typeof a == "number") && (r.type = "number"), s.every((a) => typeof a == "string") && (r.type = "string"), s.every((a) => typeof a == "boolean") && (r.type = "boolean"), s.every((a) => a === null) && (r.type = "null"), r.enum = s;
}, Zy = (e, t, r, n) => {
  Un(e, t, r, n, "Custom types cannot be represented in JSON Schema");
}, qy = (e, t, r, n) => {
  Un(e, t, r, n, "Transforms cannot be represented in JSON Schema");
}, Gy = (e, t, r, n) => {
  const i = r, s = e._zod.def, { minimum: a, maximum: o } = Mr(e);
  typeof a == "number" && (i.minItems = a), typeof o == "number" && (i.maxItems = o), i.type = "array", i.items = Nt(s.element, t, {
    ...n,
    path: [...n.path, "items"]
  });
};
function po(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? po(t.out) : t.type === "catch" ? po(t.innerType) : e._zod.optin;
}
var Vy = (e, t, r, n) => {
  const i = r, s = e._zod.def, a = s.shape;
  if (Object.getOwnPropertySymbols(a).length && Un(e, t, i, n, "Symbol keys cannot be represented in JSON Schema")) return;
  i.type = "object", i.properties = {};
  for (const c in a) Kn(i.properties, c, Nt(a[c], t, {
    ...n,
    path: [
      ...n.path,
      "properties",
      c
    ]
  }));
  const o = [];
  for (const c of Object.keys(a)) {
    const u = s.shape[c];
    (t.io === "input" ? po(u) === void 0 : u._zod.optout === void 0) && o.push(c);
  }
  o.length > 0 && (i.required = o), s.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : s.catchall ? s.catchall && (i.additionalProperties = Nt(s.catchall, t, {
    ...n,
    path: [...n.path, "additionalProperties"]
  })) : t.io === "output" && (i.additionalProperties = !1);
}, Ky = (e, t, r, n) => {
  const i = e._zod.def, s = i.inclusive === !1, a = i.options.map((o, c) => Nt(o, t, {
    ...n,
    path: [
      ...n.path,
      s ? "oneOf" : "anyOf",
      c
    ]
  }));
  s ? r.oneOf = a : r.anyOf = a;
}, Jy = (e, t, r, n) => {
  const i = e._zod.def, s = Nt(i.left, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      0
    ]
  }), a = Nt(i.right, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      1
    ]
  }), o = (u) => "allOf" in u && Object.keys(u).length === 1, c = [...o(s) ? s.allOf : [s], ...o(a) ? a.allOf : [a]];
  r.allOf = c, t.intersections.push(c);
};
function ec(e, t, r) {
  if (t.$ref) {
    if (r.has(t)) return t;
    r.add(t);
    const m = e.get(t)?.def;
    if (!m) return t;
    const w = ec(e, m, r);
    return w === m ? t : w;
  }
  for (const m of ["anyOf", "oneOf"]) {
    const w = t[m];
    if (!Array.isArray(w)) continue;
    const v = w.map((y) => ec(e, y, r));
    v.some((y, k) => y !== w[k]) && (t = {
      ...t,
      [m]: v
    });
  }
  const n = Array.isArray(t.type) ? t.type : [t.type], i = !n.includes("string") && n.some((m) => m === "number" || m === "integer"), s = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!i && !s?.some((m) => typeof m == "number")) return t;
  const { minimum: a, maximum: o, exclusiveMinimum: c, exclusiveMaximum: u, multipleOf: f, format: d, id: h, ...p } = t;
  return p.enum ? p.enum = p.enum.map((m) => typeof m == "number" ? String(m) : m) : typeof p.const == "number" && (p.const = String(p.const)), i && (p.type = "string", s || (p.pattern = (n.includes("number") ? Yc : lb).source)), p;
}
var tc = /* @__PURE__ */ new WeakMap();
function Yy(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
  const r = /* @__PURE__ */ new Map();
  for (const n of tc.get(e) ?? []) {
    const i = e.seen.get(n), s = (i?.def ?? i?.schema)?.propertyNames;
    if (!s || s === !0 || r.has(s)) continue;
    const a = ec(t, s, /* @__PURE__ */ new Set());
    a !== s && r.set(s, a);
  }
  if (r.size)
    for (const n of e.seen.values()) for (const i of [n.schema, n.def]) {
      const s = i && r.get(i.propertyNames);
      s && (i.propertyNames = s);
    }
}
var Xy = (e, t, r, n) => {
  const i = r, s = e._zod.def;
  i.type = "object";
  const a = s.keyType, o = Mr(a).patterns;
  if (s.mode === "loose" && o && o.size > 0) {
    const f = Nt(s.valueType, t, {
      ...n,
      path: [
        ...n.path,
        "patternProperties",
        "*"
      ]
    });
    i.patternProperties = {};
    for (const d of o) Kn(i.patternProperties, Rh(d).source, f);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      i.propertyNames = Nt(s.keyType, t, {
        ...n,
        path: [...n.path, "propertyNames"]
      });
      let f = tc.get(t);
      f || (f = [], tc.set(t, f), t.deferred.push(() => Yy(t))), f.push(e);
    }
    i.additionalProperties = Nt(s.valueType, t, {
      ...n,
      path: [...n.path, "additionalProperties"]
    });
  }
  const c = a._zod.values, u = t.io === "input" && po(s.valueType) !== void 0;
  if (c && !s.partial && !u) {
    const f = [...c].filter((d) => typeof d == "string" || typeof d == "number");
    f.length > 0 && (i.required = f.map(String));
  }
}, Qy = (e, t, r, n) => {
  const i = e._zod.def, s = Nt(i.innerType, t, n), a = t.seen.get(e);
  t.target === "openapi-3.0" ? (a.ref = i.innerType, r.nullable = !0) : r.anyOf = [s, { type: "null" }];
}, ek = (e, t, r, n) => {
  const i = e._zod.def;
  Nt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, tu = /* @__PURE__ */ Symbol();
function Fh(e, t, r, n, i) {
  let s = !1;
  const a = JSON.stringify(e, (o, c) => typeof c != "bigint" ? c : (s = !0, null));
  return s ? (Un(t, r, n, i, "BigInt defaults cannot be represented in JSON Schema"), tu) : JSON.parse(a);
}
var tk = (e, t, r, n) => {
  const i = e._zod.def;
  Nt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  const a = Fh(i.defaultValue, e, t, r, n);
  a !== tu && (r.default = a);
}, rk = (e, t, r, n) => {
  const i = e._zod.def;
  Nt(i.innerType, t, n);
  const s = t.seen.get(e);
  if (s.ref = i.innerType, t.io !== "input") return;
  const a = Fh(i.defaultValue, e, t, r, n);
  a !== tu && (r._prefault = a);
}, nk = (e, t, r, n) => {
  const i = e._zod.def;
  Nt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  let a;
  try {
    a = i.catchValue(void 0);
  } catch {
    Un(e, t, r, n, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  r.default = a;
}, ik = (e, t, r, n) => {
  const i = e._zod.def, s = i.in._zod.traits.has("$ZodTransform"), a = t.io === "input" ? s ? i.out : i.in : i.out;
  Nt(a, t, n);
  const o = t.seen.get(e);
  o.ref = a;
}, sk = (e, t, r, n) => {
  const i = e._zod.def;
  Nt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType, r.readOnly = !0;
}, $h = (e, t, r, n) => {
  const i = e._zod.def;
  Nt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, Sf = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function Ra(e, t, r) {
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
var ak = (e, t) => {
  _w.init(e, t), e.name = "ZodError";
  const r = Object.getPrototypeOf(e);
  Sf.has(r) || (Sf.add(r), Ra(r, "format", (n) => (i) => Sw(n, i)), Ra(r, "flatten", (n) => (i) => kw(n, i)), Ra(r, "addIssue", (n) => (i) => {
    n.issues.push(i), n.message = JSON.stringify(n.issues, Vl, 2);
  }), Ra(r, "addIssues", (n) => (i) => {
    n.issues.push(...i), n.message = JSON.stringify(n.issues, Vl, 2);
  }), Object.defineProperty(r, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, xr = /* @__PURE__ */ G("ZodError", ak, void 0, { Parent: Error }), ok = /* @__PURE__ */ Gc(xr), lk = /* @__PURE__ */ Vc(xr), ck = /* @__PURE__ */ Kc(xr), uk = /* @__PURE__ */ Jc(xr), fk = /* @__PURE__ */ Ow(xr), dk = /* @__PURE__ */ Pw(xr), hk = /* @__PURE__ */ Mw(xr), pk = /* @__PURE__ */ Nw(xr), mk = /* @__PURE__ */ zw(xr), vk = /* @__PURE__ */ Cw(xr), gk = /* @__PURE__ */ Dw(xr), wk = /* @__PURE__ */ Lw(xr);
function bk() {
  Dr.localeError || nn(R_());
}
function $o() {
  Dr.memoizer || nn({ memoizer: C_() });
}
var kt = /* @__PURE__ */ G("ZodType", (e, t) => (bk(), yt.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    const t = this.def;
    return this.clone(dr(t, { checks: [...t.checks ?? [], ...e.map((r) => typeof r == "function" ? { _zod: {
      check: r,
      def: { check: "custom" },
      onattach: []
    } } : r)] }), { parent: !0 });
  },
  with(...e) {
    return this.check(...e);
  },
  clone(e, t) {
    return Jn(this, e, t);
  },
  brand() {
    return this;
  },
  register(e, t) {
    return e.add(this, t), this;
  },
  refine(e, t) {
    return this.check(v0(e, t));
  },
  superRefine(e, t) {
    return this.check(g0(e, t));
  },
  overwrite(e) {
    return this.check(/* @__PURE__ */ is(e));
  },
  optional() {
    return If(this);
  },
  exactOptional() {
    return n0(this);
  },
  nullable() {
    return Ef(this);
  },
  nullish() {
    return If(Ef(this));
  },
  nonoptional(e) {
    return c0(this, e);
  },
  array() {
    return br(this);
  },
  or(e) {
    return Yk([this, e]);
  },
  and(e) {
    return Qk(this, e);
  },
  transform(e) {
    return Tf(this, r0(e));
  },
  default(e) {
    return a0(this, e);
  },
  prefault(e) {
    return l0(this, e);
  },
  catch(e) {
    return f0(this, e);
  },
  pipe(e) {
    return Tf(this, e);
  },
  readonly() {
    return p0(this);
  },
  describe(e) {
    const t = this.clone();
    return Hs.add(t, { description: e }), t;
  },
  meta(...e) {
    if (e.length === 0) return Hs.get(this);
    const t = this.clone();
    return Hs.add(t, e[0]), t;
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
    return ah(this, "~standard", {
      ...ph(this),
      jsonSchema: {
        input: ho(this, "input"),
        output: ho(this, "output")
      }
    });
  },
  set "~standard"(e) {
    Wn(this, "~standard", e);
  },
  parse: function e(t, r) {
    return ok(this, t, r, { callee: e });
  },
  parseAsync: async function e(t, r) {
    return await lk(this, t, r, { callee: e });
  },
  safeParse(e, t) {
    return ck(this, e, t);
  },
  async safeParseAsync(e, t) {
    return uk(this, e, t);
  },
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(e) {
    Wn(this, "spa", e);
  },
  validate(e, t) {
    return Iw(this, e, t);
  },
  validateAsync(e, t) {
    return Tw(this, e, t);
  },
  encode: function e(t, r) {
    return fk(this, t, r, { callee: e });
  },
  decode: function e(t, r) {
    return dk(this, t, r, { callee: e });
  },
  encodeAsync: async function e(t, r) {
    return await hk(this, t, r, { callee: e });
  },
  decodeAsync: async function e(t, r) {
    return await pk(this, t, r, { callee: e });
  },
  safeEncode(e, t) {
    return mk(this, e, t);
  },
  safeDecode(e, t) {
    return vk(this, e, t);
  },
  async safeEncodeAsync(e, t) {
    return gk(this, e, t);
  },
  async safeDecodeAsync(e, t) {
    return wk(this, e, t);
  },
  toJSONSchema(e) {
    return Cy(this, {})(e);
  },
  get description() {
    return Hs.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
}), Hh = /* @__PURE__ */ G("_ZodString", (e, t) => {
  Qc.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Fy(e, r, n, i);
}, /* @__PURE__ */ oh({
  format: (e) => Mr(e).format ?? null,
  minLength: (e) => Mr(e).minimum ?? null,
  maxLength: (e) => Mr(e).maximum ?? null
}, {
  regex(...e) {
    return this.check(/* @__PURE__ */ wy(...e));
  },
  includes(...e) {
    return this.check(/* @__PURE__ */ yy(...e));
  },
  startsWith(...e) {
    return this.check(/* @__PURE__ */ ky(...e));
  },
  endsWith(...e) {
    return this.check(/* @__PURE__ */ Sy(...e));
  },
  min(...e) {
    return this.check(/* @__PURE__ */ fo(...e));
  },
  max(...e) {
    return this.check(/* @__PURE__ */ Ih(...e));
  },
  length(...e) {
    return this.check(/* @__PURE__ */ Eh(...e));
  },
  nonempty(...e) {
    return this.check(/* @__PURE__ */ fo(1, ...e));
  },
  lowercase(e) {
    return this.check(/* @__PURE__ */ by(e));
  },
  uppercase(e) {
    return this.check(/* @__PURE__ */ _y(e));
  },
  trim() {
    return this.check(/* @__PURE__ */ Ay());
  },
  normalize(...e) {
    return this.check(/* @__PURE__ */ xy(...e));
  },
  toLowerCase() {
    return this.check(/* @__PURE__ */ Iy());
  },
  toUpperCase() {
    return this.check(/* @__PURE__ */ Ey());
  },
  slugify() {
    return this.check(/* @__PURE__ */ Ty());
  }
})), _k = /* @__PURE__ */ G("ZodString", (e, t) => {
  Qc.init(e, t), Hh.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ j_(Ak, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ G_(Ek, e));
  },
  jwt(e) {
    return this.check(/* @__PURE__ */ ly(Bk, e));
  },
  emoji(e) {
    return this.check(/* @__PURE__ */ V_(Tk, e));
  },
  guid(e) {
    return this.check(/* @__PURE__ */ B_(Ik, e));
  },
  uuid(e) {
    return this.check(/* @__PURE__ */ W_(Fa, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ U_(Fa, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ Z_(Fa, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ q_(Fa, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ K_(Ok, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ J_(Pk, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ Y_(Mk, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ X_(Nk, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ sy($k, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ ay(Hk, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ Q_(zk, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ ey(Ck, e));
  },
  ipv4(e) {
    return this.check(/* @__PURE__ */ ty(Dk, e));
  },
  ipv6(e) {
    return this.check(/* @__PURE__ */ ry(Lk, e));
  },
  cidrv4(e) {
    return this.check(/* @__PURE__ */ ny(Rk, e));
  },
  cidrv6(e) {
    return this.check(/* @__PURE__ */ iy(Fk, e));
  },
  e164(e) {
    return this.check(/* @__PURE__ */ oy(jk, e));
  },
  datetime(e) {
    return this.check(/* @__PURE__ */ cy(yk, e));
  },
  date(e) {
    return this.check(/* @__PURE__ */ uy(kk, e));
  },
  time(e) {
    return this.check(/* @__PURE__ */ fy(Sk, e));
  },
  duration(e) {
    return this.check(/* @__PURE__ */ dy(xk, e));
  }
});
function Fe(e) {
  return /* @__PURE__ */ H_(_k, e);
}
var St = /* @__PURE__ */ G("ZodStringFormat", (e, t) => {
  wt.init(e, t), Hh.init(e, t);
}), yk = /* @__PURE__ */ G("ZodISODateTime", (e, t) => {
  Wb.init(e, t), St.init(e, t);
}), kk = /* @__PURE__ */ G("ZodISODate", (e, t) => {
  Ub.init(e, t), St.init(e, t);
}), Sk = /* @__PURE__ */ G("ZodISOTime", (e, t) => {
  Zb.init(e, t), St.init(e, t);
}), xk = /* @__PURE__ */ G("ZodISODuration", (e, t) => {
  qb.init(e, t), St.init(e, t);
}), Ak = /* @__PURE__ */ G("ZodEmail", (e, t) => {
  Ob.init(e, t), St.init(e, t);
}), Ik = /* @__PURE__ */ G("ZodGUID", (e, t) => {
  Eb.init(e, t), St.init(e, t);
}), Fa = /* @__PURE__ */ G("ZodUUID", (e, t) => {
  Tb.init(e, t), St.init(e, t);
}), Ek = /* @__PURE__ */ G("ZodURL", (e, t) => {
  Db.init(e, t), St.init(e, t);
}), Tk = /* @__PURE__ */ G("ZodEmoji", (e, t) => {
  Lb.init(e, t), St.init(e, t);
}), Ok = /* @__PURE__ */ G("ZodNanoID", (e, t) => {
  Rb.init(e, t), St.init(e, t);
}), Pk = /* @__PURE__ */ G("ZodCUID", (e, t) => {
  Fb.init(e, t), St.init(e, t);
}), Mk = /* @__PURE__ */ G("ZodCUID2", (e, t) => {
  $b.init(e, t), St.init(e, t);
}), Nk = /* @__PURE__ */ G("ZodULID", (e, t) => {
  Hb.init(e, t), St.init(e, t);
}), zk = /* @__PURE__ */ G("ZodXID", (e, t) => {
  jb.init(e, t), St.init(e, t);
}), Ck = /* @__PURE__ */ G("ZodKSUID", (e, t) => {
  Bb.init(e, t), St.init(e, t);
}), Dk = /* @__PURE__ */ G("ZodIPv4", (e, t) => {
  Gb.init(e, t), St.init(e, t);
}), Lk = /* @__PURE__ */ G("ZodIPv6", (e, t) => {
  Kb.init(e, t), St.init(e, t);
}), Rk = /* @__PURE__ */ G("ZodCIDRv4", (e, t) => {
  Jb.init(e, t), St.init(e, t);
}), Fk = /* @__PURE__ */ G("ZodCIDRv6", (e, t) => {
  Xb.init(e, t), St.init(e, t);
}), $k = /* @__PURE__ */ G("ZodBase64", (e, t) => {
  Qb.init(e, t), St.init(e, t);
}), Hk = /* @__PURE__ */ G("ZodBase64URL", (e, t) => {
  t_.init(e, t), St.init(e, t);
}), jk = /* @__PURE__ */ G("ZodE164", (e, t) => {
  r_.init(e, t), St.init(e, t);
}), Bk = /* @__PURE__ */ G("ZodJWT", (e, t) => {
  i_.init(e, t), St.init(e, t);
}), jh = /* @__PURE__ */ G("ZodNumber", (e, t) => {
  bh.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => $y(e, r, n, i), e.isFinite = !0;
}, /* @__PURE__ */ oh({
  minValue: (e) => {
    const { minimum: t, exclusiveMinimum: r } = Mr(e);
    return Math.max(t ?? Number.NEGATIVE_INFINITY, r ?? Number.NEGATIVE_INFINITY);
  },
  maxValue: (e) => {
    const { maximum: t, exclusiveMaximum: r } = Mr(e);
    return Math.min(t ?? Number.POSITIVE_INFINITY, r ?? Number.POSITIVE_INFINITY);
  },
  isInt: (e) => {
    const { isInt: t, multipleOf: r } = Mr(e);
    return !!t || !!r?.some(Number.isSafeInteger);
  },
  format: (e) => Mr(e).format ?? null
}, {
  gt(e, t) {
    return this.check(/* @__PURE__ */ pf(e, t));
  },
  gte(e, t) {
    return this.check(/* @__PURE__ */ _l(e, t));
  },
  min(e, t) {
    return this.check(/* @__PURE__ */ _l(e, t));
  },
  lt(e, t) {
    return this.check(/* @__PURE__ */ hf(e, t));
  },
  lte(e, t) {
    return this.check(/* @__PURE__ */ bl(e, t));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ bl(e, t));
  },
  int(e) {
    return this.check(xf(e));
  },
  safe(e) {
    return this.check(xf(e));
  },
  positive(e) {
    return this.check(/* @__PURE__ */ pf(0, e));
  },
  nonnegative(e) {
    return this.check(/* @__PURE__ */ _l(0, e));
  },
  negative(e) {
    return this.check(/* @__PURE__ */ hf(0, e));
  },
  nonpositive(e) {
    return this.check(/* @__PURE__ */ bl(0, e));
  },
  multipleOf(e, t) {
    return this.check(/* @__PURE__ */ mf(e, t));
  },
  step(e, t) {
    return this.check(/* @__PURE__ */ mf(e, t));
  },
  finite() {
    return this;
  }
}));
function Pn(e) {
  return /* @__PURE__ */ hy(jh, e);
}
var Wk = /* @__PURE__ */ G("ZodNumberFormat", (e, t) => {
  s_.init(e, t), jh.init(e, t);
});
function xf(e) {
  return /* @__PURE__ */ py(Wk, e);
}
var Uk = /* @__PURE__ */ G("ZodBoolean", (e, t) => {
  a_.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Hy(e, r, n, i);
});
function qr(e) {
  return /* @__PURE__ */ my(Uk, e);
}
var Zk = /* @__PURE__ */ G("ZodUnknown", (e, t) => {
  o_.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => By(e, r, n, i);
});
function mo() {
  return /* @__PURE__ */ vy(Zk);
}
var qk = /* @__PURE__ */ G("ZodNever", (e, t) => {
  l_.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => jy(e, r, n, i);
});
function Gk(e) {
  return /* @__PURE__ */ gy(qk, e);
}
var Vk = /* @__PURE__ */ G("ZodArray", (e, t) => {
  $o(), f_.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Gy(e, r, n, i), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ fo(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ fo(1, e));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ Ih(e, t));
  },
  length(e, t) {
    return this.check(/* @__PURE__ */ Eh(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function br(e, t) {
  return /* @__PURE__ */ Oy(Vk, e, t);
}
var Kk = /* @__PURE__ */ G("ZodObject", (e, t) => {
  $o(), p_.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Vy(e, r, n, i), dw(e, "shape", (r) => r._zod.def.shape, !1);
}, {
  keyof() {
    return vo(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(dr(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(dr(this._zod.def, { catchall: mo() }));
  },
  loose() {
    return this.clone(dr(this._zod.def, { catchall: mo() }));
  },
  strict() {
    return this.clone(dr(this._zod.def, { catchall: Gk() }));
  },
  strip() {
    return this.clone(dr(this._zod.def, { catchall: void 0 }));
  },
  extend(e) {
    return tw(this, e);
  },
  safeExtend(e) {
    return rw(this, e);
  },
  merge(e) {
    return nw(this, e);
  },
  pick(e) {
    return Qg(this, e);
  },
  omit(e) {
    return ew(this, e);
  },
  partial(...e) {
    return Vu(Bh, this, e[0]);
  },
  exactPartial(...e) {
    return Vu(Wh, this, e[0], "exactPartial");
  },
  required(...e) {
    return iw(Uh, this, e[0]);
  }
});
function Ft(e, t) {
  const r = {
    type: "object",
    shape: e ?? {},
    ..._e(t)
  };
  return new Kk(r);
}
var Jk = /* @__PURE__ */ G("ZodUnion", (e, t) => {
  m_.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ky(e, r, n, i), e.options = t.options;
});
function Yk(e, t) {
  return new Jk({
    type: "union",
    options: e,
    ..._e(t)
  });
}
var Xk = /* @__PURE__ */ G("ZodIntersection", (e, t) => {
  v_.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Jy(e, r, n, i);
});
function Qk(e, t) {
  return new Xk({
    type: "intersection",
    left: e,
    right: t
  });
}
var Af = /* @__PURE__ */ G("ZodRecord", (e, t) => {
  $o(), g_.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Xy(e, r, n, i), e.keyType = t.keyType, e.valueType = t.valueType;
});
function Ho(e, t, r) {
  return !t || !t._zod ? new Af({
    type: "record",
    keyType: Fe(),
    valueType: e,
    ..._e(t)
  }) : new Af({
    type: "record",
    keyType: e,
    valueType: t,
    ..._e(r)
  });
}
var rc = /* @__PURE__ */ G("ZodEnum", (e, t) => {
  w_.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (n, i, s) => Wy(e, n, i, s), e.enum = t.entries, e.options = [...e._zod.values];
  const r = new Set(Object.keys(t.entries));
  e.extract = (n, i) => {
    const s = {};
    for (const a of n) if (r.has(a)) s[a] = t.entries[a];
    else throw new Error(`Key ${a} not found in enum`);
    return new rc({
      ...t,
      checks: [],
      ..._e(i),
      entries: s
    });
  }, e.exclude = (n, i) => {
    const s = { ...t.entries };
    for (const a of n) if (r.has(a)) delete s[a];
    else throw new Error(`Key ${a} not found in enum`);
    return new rc({
      ...t,
      checks: [],
      ..._e(i),
      entries: s
    });
  };
});
function vo(e, t) {
  const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
  return new rc({
    type: "enum",
    entries: r,
    ..._e(t)
  });
}
var e0 = /* @__PURE__ */ G("ZodLiteral", (e, t) => {
  b_.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Uy(e, r, n, i), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
    if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
    return t.values[0];
  } });
});
function nc(e, t) {
  return new e0({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ..._e(t)
  });
}
var t0 = /* @__PURE__ */ G("ZodTransform", (e, t) => {
  $o(), __.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => qy(e, r, n, i), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new lh(e.constructor.name);
    r.addIssue = (s) => {
      if (typeof s == "string") r.issues.push(ua(s, r.value, t));
      else {
        const a = s;
        a.fatal && (a.continue = !1), a.code ?? (a.code = "custom"), "input" in a || (a.input = r.value), a.inst ?? (a.inst = e), r.issues.push(ua(a));
      }
    };
    const i = t.transform(r.value, r);
    return i instanceof Promise ? i.then((s) => (r.value = s, r)) : (r.value = i, r);
  };
});
function r0(e) {
  return new t0({
    type: "transform",
    transform: e
  });
}
var Bh = /* @__PURE__ */ G("ZodOptional", (e, t) => {
  kh.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => $h(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function If(e) {
  return new Bh({
    type: "optional",
    innerType: e
  });
}
var Wh = /* @__PURE__ */ G("ZodExactOptional", (e, t) => {
  y_.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => $h(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function n0(e) {
  return new Wh({
    type: "optional",
    innerType: e
  });
}
var i0 = /* @__PURE__ */ G("ZodNullable", (e, t) => {
  k_.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Qy(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Ef(e) {
  return new i0({
    type: "nullable",
    innerType: e
  });
}
var s0 = /* @__PURE__ */ G("ZodDefault", (e, t) => {
  S_.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => tk(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function a0(e, t) {
  return new s0({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : rh(t);
    }
  });
}
var o0 = /* @__PURE__ */ G("ZodPrefault", (e, t) => {
  x_.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => rk(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function l0(e, t) {
  return new o0({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : rh(t);
    }
  });
}
var Uh = /* @__PURE__ */ G("ZodNonOptional", (e, t) => {
  A_.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => ek(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function c0(e, t) {
  return new Uh({
    type: "nonoptional",
    innerType: e,
    ..._e(t)
  });
}
var u0 = /* @__PURE__ */ G("ZodCatch", (e, t) => {
  I_.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => nk(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function f0(e, t) {
  return new u0({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : pw(t)
  });
}
var d0 = /* @__PURE__ */ G("ZodPipe", (e, t) => {
  E_.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => ik(e, r, n, i), e.in = t.in, e.out = t.out;
});
function Tf(e, t) {
  return new d0({
    type: "pipe",
    in: e,
    out: t
  });
}
var h0 = /* @__PURE__ */ G("ZodReadonly", (e, t) => {
  T_.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => sk(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function p0(e) {
  return new h0({
    type: "readonly",
    innerType: e
  });
}
var m0 = /* @__PURE__ */ G("ZodCustom", (e, t) => {
  O_.init(e, t), kt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Zy(e, r, n, i);
});
function v0(e, t = {}) {
  return /* @__PURE__ */ Py(m0, e, t);
}
function g0(e, t) {
  return /* @__PURE__ */ My(e, t);
}
var w0 = [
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
], b0 = [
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
], _0 = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
], y0 = [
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
function ic(e) {
  return b0.find((t) => t.id === e) || null;
}
function Zh(e) {
  if (!e || e.length > 1024 || e.startsWith("/") || e.endsWith("/") || /[\u0000-\u001f\u007f\\]/.test(e) || /^[A-Za-z]:/.test(e)) return !1;
  for (const t of e.split("/"))
    if (!t || t === "." || t === ".." || new TextEncoder().encode(t).length > 255) return !1;
  return !0;
}
var pn = Fe().refine((e) => Zh(e), { message: "Path must be a safe relative package path." }).refine((e) => e.startsWith("app/"), { message: "Application paths must be under app/." }), qh = Ft({
  html: pn.optional(),
  module: pn.optional(),
  worker: pn.optional(),
  variant: Ho(Fe().min(1).max(64), Ft({
    html: pn.optional(),
    module: pn.optional()
  })).optional()
}).refine((e) => !!(e.html || e.module || e.worker || e.variant && Object.keys(e.variant).length), { message: "Entry must define html, module, worker or at least one variant." }), k0 = Ft({
  format: nc("hmng"),
  formatVersion: Pn().int().min(1),
  id: Fe().regex(/^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/, "Invalid application id.").min(3).max(128),
  name: Fe().min(1).max(60),
  version: Fe().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, "Invalid semantic version."),
  description: Fe().max(200).optional(),
  author: Fe().max(80).optional(),
  license: Fe().max(40).optional(),
  homepage: Fe().url().optional(),
  icon: pn.optional(),
  category: vo(_0).optional(),
  createdAt: Fe().optional(),
  entry: qh,
  runtimes: br(Fe().min(1).max(48)).min(1),
  requiredRuntimes: br(Fe().min(1).max(48)).optional(),
  window: Ft({
    width: Pn().int().min(160).max(8192).optional(),
    height: Pn().int().min(160).max(8192).optional(),
    minWidth: Pn().int().min(120).max(8192).optional(),
    minHeight: Pn().int().min(120).max(8192).optional(),
    resizable: qr().optional()
  }).optional(),
  permissions: br(vo(w0)).default([]),
  network: Ft({ allowedHosts: br(Fe().min(1).max(253)).max(64).optional() }).optional(),
  capabilities: Ft({ wasm: Ft({
    gc: qr().optional(),
    simd: qr().optional(),
    threads: qr().optional(),
    exceptions: qr().optional(),
    componentModel: qr().optional()
  }).optional() }).optional(),
  compatibility: Ft({ minRuntime: Fe().optional() }).optional(),
  imports: Ho(Fe().min(1).max(120), Fe().min(1).max(120)).optional(),
  dependencies: br(Ft({
    name: Fe().min(1).max(120),
    version: Fe().max(60).optional(),
    shared: qr().optional(),
    bundled: qr().optional()
  })).optional(),
  source: Ft({
    languages: br(Fe()).optional(),
    adapters: br(Fe()).optional()
  }).optional(),
  build: Ft({
    compiler: Fe().optional(),
    compilerVersion: Fe().optional(),
    builtAt: Fe().optional()
  }).optional(),
  signature: Ft({ path: pn.or(nc("META-INF/signature.json")).optional() }).optional(),
  update: Ft({
    feed: Fe().optional(),
    channel: Fe().optional()
  }).optional()
}).catchall(mo()), S0 = Ft({
  id: Fe().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/, "Invalid module id."),
  type: vo(y0),
  path: pn,
  language: Fe().max(40).optional(),
  entry: qr().optional(),
  dependencies: br(Fe().min(1).max(120)).optional(),
  features: Ho(Fe(), qr()).optional(),
  integrity: Fe().regex(/^sha256-[0-9a-f]{64}$/).optional()
}).catchall(mo()), x0 = Ft({
  path: pn,
  mediaType: Fe().min(1).max(120),
  size: Pn().int().min(0).optional()
}), A0 = Ft({
  format: Pn().int().min(1),
  entry: qh,
  modules: br(S0).default([]),
  assets: br(x0).default([]),
  packages: br(Fe().min(1)).default([])
}), I0 = Ft({
  algorithm: nc("sha256"),
  files: Ho(Fe(), Ft({
    size: Pn().int().min(0),
    sha256: Fe().regex(/^[0-9a-f]{64}$/)
  }))
});
function E0(e) {
  const t = k0.safeParse(e);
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
  return Va(r.entry).length || n.push("entry: no entry path found."), r.icon && !r.icon.startsWith("app/") && n.push("icon: must be under app/."), r.signature?.path && !r.signature.path.startsWith("META-INF/") && n.push("signature.path: must be under META-INF/."), {
    ok: n.length === 0,
    manifest: n.length ? void 0 : r,
    errors: n
  };
}
function Va(e) {
  const t = [];
  if (e.html && t.push(e.html), e.module && t.push(e.module), e.worker && t.push(e.worker), e.variant) for (const r of Object.values(e.variant))
    r.html && t.push(r.html), r.module && t.push(r.module);
  return Array.from(new Set(t));
}
function jo(e) {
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
function T0(e) {
  const t = e.toLowerCase();
  if (/^(text\/|application\/(json|xml|javascript|x-javascript))/.test(t)) return !0;
  if (t.includes("/")) return t === "image/svg+xml";
  const r = jo(t);
  return /^(text\/|application\/(json|xml|javascript))/.test(r) || r === "image/svg+xml";
}
var O0 = new TextEncoder(), P0 = new TextDecoder("utf-8", { fatal: !1 });
function Of(e) {
  return O0.encode(e);
}
function Pr(e) {
  return P0.decode(e);
}
function M0(e) {
  let t = "";
  for (let r = 0; r < e.length; r++) t += e[r].toString(16).padStart(2, "0");
  return t;
}
function fa(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode.apply(null, Array.from(e.subarray(n, n + 32768)));
  return btoa(t);
}
function go(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++) r[n] = t.charCodeAt(n);
  return r;
}
var NA = (() => {
  const e = /* @__PURE__ */ new Uint32Array(256);
  for (let t = 0; t < 256; t++) {
    let r = t;
    for (let n = 0; n < 8; n++) r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
    e[t] = r >>> 0;
  }
  return e;
})();
async function Pf(e) {
  const t = globalThis.crypto?.subtle;
  if (!t) throw new re("HMNG_INTEGRITY", "SHA-256 is not available in this environment.");
  const r = new Uint8Array(e.byteLength);
  r.set(e);
  const n = await t.digest("SHA-256", r.buffer);
  return M0(new Uint8Array(n));
}
function N0(e, t = "path") {
  if (!Zh(e)) throw new re("HMNG_UNSAFE_PATH", `Unsafe ${t}: "${e}".`);
}
function Mf(e) {
  const t = [];
  for (const r of e.replace(/\\/g, "/").split("/"))
    if (!(!r || r === "."))
      if (r === "..") {
        if (!t.length) return "";
        t.pop();
      } else t.push(r);
  return t.join("/");
}
function Gh(e, t) {
  if (t.startsWith("/")) return Mf("app/" + t.replace(/^\/+/, ""));
  const r = e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "";
  return Mf(r ? `${r}/${t}` : t);
}
function Nf(e) {
  return String(e).replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
function z0(e, t) {
  const r = (s) => {
    const [a] = String(s).split(/[+-]/);
    return a.split(".").map((o) => Number.parseInt(o, 10) || 0);
  }, n = r(e), i = r(t);
  for (let s = 0; s < 3; s++) {
    const a = (n[s] || 0) - (i[s] || 0);
    if (a !== 0) return a > 0 ? 1 : -1;
  }
  return 0;
}
var hr = Uint8Array, Wi = Uint16Array, C0 = Int32Array, Vh = new hr([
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
]), Kh = new hr([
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
]), D0 = new hr([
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
]), Jh = function(e, t) {
  for (var r = new Wi(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
  for (var i = new C0(r[30]), n = 1; n < 30; ++n) for (var s = r[n]; s < r[n + 1]; ++s) i[s] = s - r[n] << 5 | n;
  return {
    b: r,
    r: i
  };
}, Yh = Jh(Vh, 2), Xh = Yh.b, L0 = Yh.r;
Xh[28] = 258, L0[258] = 28;
var Qh = Jh(Kh, 0), R0 = Qh.b, zA = Qh.r, sc = new Wi(32768);
for (var pt = 0; pt < 32768; ++pt) {
  var An = (pt & 43690) >> 1 | (pt & 21845) << 1;
  An = (An & 52428) >> 2 | (An & 13107) << 2, An = (An & 61680) >> 4 | (An & 3855) << 4, sc[pt] = ((An & 65280) >> 8 | (An & 255) << 8) >> 1;
}
var Ys = (function(e, t, r) {
  for (var n = e.length, i = 0, s = new Wi(t); i < n; ++i) e[i] && ++s[e[i] - 1];
  var a = new Wi(t);
  for (i = 1; i < t; ++i) a[i] = a[i - 1] + s[i - 1] << 1;
  var o;
  if (r) {
    o = new Wi(1 << t);
    var c = 15 - t;
    for (i = 0; i < n; ++i) if (e[i])
      for (var u = i << 4 | e[i], f = t - e[i], d = a[e[i] - 1]++ << f, h = d | (1 << f) - 1; d <= h; ++d) o[sc[d] >> c] = u;
  } else
    for (o = new Wi(n), i = 0; i < n; ++i) e[i] && (o[i] = sc[a[e[i] - 1]++] >> 15 - e[i]);
  return o;
}), ga = new hr(288);
for (var pt = 0; pt < 144; ++pt) ga[pt] = 8;
for (var pt = 144; pt < 256; ++pt) ga[pt] = 9;
for (var pt = 256; pt < 280; ++pt) ga[pt] = 7;
for (var pt = 280; pt < 288; ++pt) ga[pt] = 8;
var ep = new hr(32);
for (var pt = 0; pt < 32; ++pt) ep[pt] = 5;
var F0 = /* @__PURE__ */ Ys(ga, 9, 1), $0 = /* @__PURE__ */ Ys(ep, 5, 1), yl = function(e) {
  for (var t = e[0], r = 1; r < e.length; ++r) e[r] > t && (t = e[r]);
  return t;
}, Er = function(e, t, r) {
  var n = t / 8 | 0;
  return (e[n] | e[n + 1] << 8) >> (t & 7) & r;
}, kl = function(e, t) {
  var r = t / 8 | 0;
  return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (t & 7);
}, H0 = function(e) {
  return (e + 7) / 8 | 0;
}, ru = function(e, t, r) {
  return (t == null || t < 0) && (t = 0), (r == null || r > e.length) && (r = e.length), new hr(e.subarray(t, r));
}, j0 = [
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
], ur = function(e, t, r) {
  var n = new Error(t || j0[e]);
  if (n.code = e, Error.captureStackTrace && Error.captureStackTrace(n, ur), !r) throw n;
  return n;
}, B0 = function(e, t, r, n) {
  var i = e.length, s = n ? n.length : 0, a = i * 8, o = !r, c = t.i, u = o || c != 2, f = t.f || 0, d = t.p || 0, h = t.b || 0, p = t.l, m = t.d, w = t.m, v = t.n;
  if (!i || f && !p) return o ? new hr(0) : r.subarray(0, t.b || 0);
  o && (r = new hr(i * 3));
  var y = function(st) {
    var Ee = r.length;
    if (st > Ee) {
      var Re = new hr(Math.max(Ee * 2, st));
      Re.set(r), r = Re;
    }
  };
  do {
    if (!p) {
      f = Er(e, d, 1);
      var k = Er(e, d + 1, 3);
      if (d += 3, k)
        if (k == 1) p = F0, m = $0, w = 9, v = 5;
        else if (k == 2) {
          var O = Er(e, d, 31) + 257, T = Er(e, d + 10, 15) + 4, $ = O + Er(e, d + 5, 31) + 1;
          d += 14;
          for (var R = new hr($), j = new hr(19), B = 0; B < T; ++B) j[D0[B]] = Er(e, d + B * 3, 7);
          d += T * 3;
          for (var le = yl(j), ae = (1 << le) - 1, U = Ys(j, le, 1), B = 0; B < $; ) {
            var ue = U[Er(e, d, ae)];
            d += ue & 15;
            var b = ue >> 4;
            if (b < 16) R[B++] = b;
            else {
              var ne = 0, Se = 0;
              for (b == 16 ? (Se = 3 + Er(e, d, 3), d += 2, ne = R[B - 1]) : b == 17 ? (Se = 3 + Er(e, d, 7), d += 3) : b == 18 && (Se = 11 + Er(e, d, 127), d += 7); Se--; ) R[B++] = ne;
            }
          }
          var Ie = R.subarray(0, O), Ne = R.subarray(O);
          w = yl(Ie), v = yl(Ne), p = Ys(Ie, w, 1), m = Ys(Ne, v, 1);
        } else ur(1);
      else {
        var b = H0(d) + 4, A = e[b - 4] | e[b - 3] << 8, S = b + A;
        if (S > i) {
          c && ur(0);
          break;
        }
        u && y(h + A), r.set(e.subarray(b, Math.min(S, b + r.length - h)), h), t.b = h += A, t.p = d = S * 8, t.f = f;
        continue;
      }
      if (d > a) {
        c && ur(0);
        break;
      }
    }
    u && y(h + 131072);
    for (var q = (1 << w) - 1, K = (1 << v) - 1, ie = d; ; ie = d) {
      var ne = p[kl(e, d) & q], oe = ne >> 4;
      if (d += ne & 15, d > a) {
        c && ur(0);
        break;
      }
      if (ne || ur(2), oe < 256) r[h++] = oe;
      else if (oe == 256) {
        ie = d, p = null;
        break;
      } else {
        var Te = oe - 254;
        if (oe > 264) {
          var B = oe - 257, ce = Vh[B];
          Te = Er(e, d, (1 << ce) - 1) + Xh[B], d += ce;
        }
        var xe = m[kl(e, d) & K], Oe = xe >> 4;
        xe || ur(3), d += xe & 15;
        var Ne = R0[Oe];
        if (Oe > 3) {
          var ce = Kh[Oe];
          Ne += kl(e, d) & (1 << ce) - 1, d += ce;
        }
        if (d > a) {
          c && ur(0);
          break;
        }
        u && y(h + 131072);
        var Le = h + Te;
        if (h < Ne) {
          var Ve = s - Ne, Je = Math.min(Ne, Le);
          for (Ve + h < 0 && ur(3); h < Je; ++h) r[h] = n[Ve + h];
        }
        for (; h < Le; ++h) r[h] = r[h - Ne];
      }
    }
    t.l = p, t.p = ie, t.b = h, t.f = f, p && (f = 1, t.m = w, t.d = m, t.n = v);
  } while (!f && (u || h < r.length));
  return h != r.length && o ? ru(r, 0, h) : r.subarray(0, h);
}, W0 = /* @__PURE__ */ new hr(0), Jr = function(e, t) {
  return e[t] | e[t + 1] << 8;
}, yr = function(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, Xs = function(e, t) {
  return yr(e, t) + yr(e, t + 4) * 4294967296;
};
function U0(e, t) {
  return B0(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var ac = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), Z0 = 0;
try {
  ac.decode(W0, { stream: !0 }), Z0 = 1;
} catch {
}
var q0 = function(e) {
  for (var t = "", r = 0; ; ) {
    var n = e[r++], i = (n > 127) + (n > 223) + (n > 239);
    if (r + i > e.length) return {
      s: t,
      r: ru(e, r - 1)
    };
    i ? i == 3 ? (n = ((n & 15) << 18 | (e[r++] & 63) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) - 65536, t += String.fromCharCode(55296 | n >> 10, 56320 | n & 1023)) : i & 1 ? t += String.fromCharCode((n & 31) << 6 | e[r++] & 63) : t += String.fromCharCode((n & 15) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) : t += String.fromCharCode(n);
  }
};
function zf(e, t) {
  if (t) {
    for (var r = "", n = 0; n < e.length; n += 16384) r += String.fromCharCode.apply(null, e.subarray(n, n + 16384));
    return r;
  } else {
    if (ac) return ac.decode(e);
    var i = q0(e), s = i.s, r = i.r;
    return r.length && ur(8), s;
  }
}
var G0 = function(e, t) {
  return t + 30 + Jr(e, t + 26) + Jr(e, t + 28);
}, V0 = function(e, t, r) {
  return t ? zf(e) : r ? r(e) : zf(e, !0);
}, K0 = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
}, J0 = function(e, t, r) {
  var n = Jr(e, t + 28), i = Jr(e, t + 30), s = V0(e.subarray(t + 46, t + 46 + n), Jr(e, t + 8) & 2048, r), a = t + 46 + n, o = Y0(e, a, i, yr(e, t + 20), yr(e, t + 24), yr(e, t + 42)), c = o[0], u = o[1], f = o[2];
  return [
    Jr(e, t + 10),
    K0(yr(e, t + 12)),
    c,
    u,
    s,
    a + i + Jr(e, t + 32),
    yr(e, t + 38),
    f
  ];
}, Y0 = function(e, t, r, n, i, s) {
  var a = n == 4294967295, o = i == 4294967295, c = s == 4294967295, u = t + r;
  if (a + o + c) {
    for (; t + 4 < u; t += 4 + Jr(e, t + 2)) if (Jr(e, t) == 1) return [
      a ? Xs(e, t + 4 + 8 * o) : n,
      o ? Xs(e, t + 4) : i,
      c ? Xs(e, t + 4 + 8 * (o + a)) : s,
      1
    ];
  }
  return [
    n,
    i,
    s,
    0
  ];
};
function X0(e, t) {
  for (var r = /* @__PURE__ */ Object.create(null), n = e.length, i = n - 22; yr(e, i) != 101010256; --i) (i < 0 || n - i > 65558) && ur(13);
  var s = Jr(e, i + 8), a = yr(e, i + 16);
  if (yr(e, i - 20) == 117853008) {
    var o = Xs(e, i - 12);
    yr(e, o) == 101075792 && (s = yr(e, o + 32), a = Xs(e, o + 48));
  }
  if (!s) return r;
  for (var c = t && t.filter, u = t && t.filenameDecoder, f = 0; f < s; ++f) {
    var d = J0(e, a, u), h = d[0], p = d[1], m = d[2], w = d[3], v = d[4], y = d[5], k = d[6], b = G0(e, d[7]);
    a = y, (a > n || b + m > n || h == 8 && w > m * 1032) && ur(13), (!c || c({
      name: v,
      compression: h,
      mtime: p,
      attrs: k,
      size: m,
      originalSize: w
    })) && (h ? h == 8 ? r[v] = U0(e.subarray(b, b + m), { out: new hr(w) }) : ur(14, "unknown compression type " + h) : r[v] = ru(e, b, b + m));
  }
  return r;
}
var nu = {
  maxEntries: 4096,
  maxFileSize: 134217728,
  maxTotalSize: 402653184,
  maxRatio: 200,
  maxPackageSize: 536870912,
  maxManifestSize: 2097152
}, Q0 = 101010256, e1 = 33639248, t1 = 67324752;
function nr(e, t) {
  return e.getUint16(t, !0);
}
function In(e, t) {
  return e.getUint32(t, !0);
}
function r1(e, t = nu) {
  if (!(e instanceof Uint8Array)) throw new re("HMNG_BAD_ZIP", "The package is not a byte buffer.");
  if (e.length < 22) throw new re("HMNG_BAD_ZIP", "The file is too small to be an HMNG package.");
  if (e.length > t.maxPackageSize) throw new re("HMNG_TOO_LARGE", `The package is ${(e.length / 1048576).toFixed(1)} MB; the limit is ${Math.round(t.maxPackageSize / 1048576)} MB.`);
  const r = new DataView(e.buffer, e.byteOffset, e.byteLength), n = Math.max(0, e.length - 65557);
  let i = -1;
  for (let y = e.length - 22; y >= n; y--) if (r.getUint32(y, !0) === Q0) {
    const k = nr(r, y + 20);
    if (y + 22 + k === e.length) {
      i = y;
      break;
    }
  }
  if (i < 0) throw new re("HMNG_BAD_ZIP", "The file is not a ZIP-compatible HMNG package.");
  const s = nr(r, i + 4), a = nr(r, i + 6), o = nr(r, i + 8), c = nr(r, i + 10), u = In(r, i + 12), f = In(r, i + 16);
  if (s !== 0 || a !== 0 || o !== c) throw new re("HMNG_BAD_ZIP", "Multi-disk archives are not supported.");
  if (c === 65535 || f === 4294967295 || u === 4294967295) throw new re("HMNG_BAD_ZIP", "ZIP64 archives are not supported. Rebuild the package without ZIP64.");
  if (c > t.maxEntries) throw new re("HMNG_TOO_LARGE", `The package has ${c} entries; the limit is ${t.maxEntries}.`);
  if (f + u > i) throw new re("HMNG_BAD_ZIP", "The ZIP central directory is outside the file.");
  const d = [], h = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let m = f, w = 0;
  const v = new TextDecoder("utf-8", { fatal: !0 });
  for (let y = 0; y < c; y++) {
    if (m + 46 > e.length || In(r, m) !== e1) throw new re("HMNG_BAD_ZIP", "The ZIP central directory is damaged.");
    const k = nr(r, m + 8), b = nr(r, m + 10), A = In(r, m + 16), S = In(r, m + 20), O = In(r, m + 24), T = nr(r, m + 28), $ = nr(r, m + 30), R = nr(r, m + 32), j = In(r, m + 42);
    if (m + 46 + T + $ + R > e.length) throw new re("HMNG_BAD_ZIP", "The ZIP central directory entry is truncated.");
    let B;
    try {
      B = v.decode(e.subarray(m + 46, m + 46 + T));
    } catch {
      throw new re("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (k & 1) throw new re("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${B}".`);
    if (b !== 0 && b !== 8) throw new re("HMNG_UNSUPPORTED_METHOD", `Unsupported compression method ${b} for "${B}".`);
    if (S === 4294967295 || O === 4294967295 || j === 4294967295) throw new re("HMNG_BAD_ZIP", "ZIP64 entries are not supported.");
    if (N0(B, "archive entry path"), h.has(B)) throw new re("HMNG_DUPLICATE_ENTRY", `Duplicate archive entry: "${B}".`);
    const le = B.toLowerCase();
    if (p.has(le)) throw new re("HMNG_DUPLICATE_ENTRY", `Archive entries differ only by case: "${B}".`);
    if (h.add(B), p.add(le), O > t.maxFileSize) throw new re("HMNG_TOO_LARGE", `Entry "${B}" is too large (${O} bytes).`);
    if (S > e.length) throw new re("HMNG_BAD_ZIP", `Entry "${B}" has an invalid compressed size.`);
    if (b !== 0 && O > 0) {
      const Ie = O / Math.max(S, 1);
      if (Ie > t.maxRatio) throw new re("HMNG_TOO_LARGE", `Entry "${B}" exceeds the maximum compression ratio (${Math.round(Ie)}:1).`);
    }
    if (w += O, w > t.maxTotalSize) throw new re("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
    if (j + 30 > e.length || In(r, j) !== t1) throw new re("HMNG_BAD_ZIP", `The local header for "${B}" is damaged.`);
    const ae = nr(r, j + 6), U = nr(r, j + 8), ue = nr(r, j + 26), ne = nr(r, j + 28);
    if (ae & 1) throw new re("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${B}".`);
    if (U !== b) throw new re("HMNG_BAD_ZIP", `Compression method mismatch for "${B}".`);
    if (j + 30 + ue + ne > e.length) throw new re("HMNG_BAD_ZIP", `The local header for "${B}" is truncated.`);
    let Se;
    try {
      Se = v.decode(e.subarray(j + 30, j + 30 + ue));
    } catch {
      throw new re("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (Se !== B) throw new re("HMNG_BAD_ZIP", `Local and central entry names differ for "${B}".`);
    if (j + 30 + ue + ne + S > e.length) throw new re("HMNG_BAD_ZIP", `Entry "${B}" data extends past the end of the file.`);
    d.push({
      name: B,
      flags: k,
      method: b,
      crc32: A,
      compressedSize: S,
      uncompressedSize: O,
      localHeaderOffset: j
    }), m += 46 + T + $ + R;
  }
  return {
    entries: d,
    totalUncompressed: w
  };
}
function n1(e, t, r = nu) {
  let n;
  try {
    n = X0(e);
  } catch (s) {
    throw new re("HMNG_BAD_ZIP", `The package could not be decompressed: ${s instanceof Error ? s.message : String(s)}`);
  }
  if (Object.keys(n).length !== t.entries.length) throw new re("HMNG_BAD_ZIP", "The archive entry count changed while reading.");
  let i = 0;
  for (const s of t.entries) {
    const a = n[s.name];
    if (!(a instanceof Uint8Array)) throw new re("HMNG_BAD_ZIP", `Entry "${s.name}" is missing after extraction.`);
    if (a.byteLength !== s.uncompressedSize) throw new re("HMNG_BAD_ZIP", `Entry "${s.name}" has an unexpected size.`);
    if (i += a.byteLength, i > r.maxTotalSize) throw new re("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
  }
  return n;
}
var i1 = /^(mimetype|hmng\.json|integrity\.json|index\/.*|META-INF\/.*|app\/.*)$/;
function wo(e) {
  if (Array.isArray(e)) return e.map(wo);
  if (e && typeof e == "object") {
    const t = {};
    for (const r of Object.keys(e).sort()) {
      const n = e[r];
      n !== void 0 && (t[r] = wo(n));
    }
    return t;
  }
  return e;
}
function s1(e, t) {
  return JSON.stringify(wo(e)) === JSON.stringify(wo(t));
}
async function wi(e, t = {}) {
  const r = {
    ...nu,
    ...t.limits || {}
  }, n = r1(e, r), i = n.entries.map((U) => U.name);
  if (i[0] !== "mimetype") throw new re("HMNG_BAD_MIMETYPE", 'The first archive entry must be "mimetype".');
  if (n.entries[0].method !== 0) throw new re("HMNG_BAD_MIMETYPE", 'The "mimetype" entry must be stored without compression.');
  for (const U of i) if (!i1.test(U)) throw new re("HMNG_UNKNOWN_ENTRY", `Unknown top-level entry in package: "${U}".`);
  if (!i.includes("hmng.json")) throw new re("HMNG_MISSING_ENTRY", 'The package is missing "hmng.json".');
  if (!i.includes("index/modules.json")) throw new re("HMNG_MISSING_ENTRY", 'The package is missing "index/modules.json".');
  if (!i.includes("integrity.json")) throw new re("HMNG_MISSING_ENTRY", 'The package is missing "integrity.json".');
  const s = n1(e, n, r), a = s.mimetype;
  if (Pr(a) !== "application/x-hummingos-package") throw new re("HMNG_BAD_MIMETYPE", 'The "mimetype" entry does not match the HMNG media type.');
  const o = s["hmng.json"];
  if (o.byteLength > r.maxManifestSize) throw new re("HMNG_TOO_LARGE", "The manifest is larger than the allowed limit.");
  let c;
  try {
    c = JSON.parse(Pr(o));
  } catch (U) {
    throw new re("HMNG_MANIFEST_INVALID", `"hmng.json" is not valid JSON: ${U instanceof Error ? U.message : String(U)}`);
  }
  if (!c || typeof c != "object" || Array.isArray(c)) throw new re("HMNG_MANIFEST_INVALID", "The manifest must be a JSON object.");
  const u = Number(c.formatVersion);
  if (Number.isFinite(u) && u > 1) throw new re("HMNG_UNSUPPORTED_VERSION", `Unsupported HMNG format version ${u}. This runtime supports version 1.`);
  const f = E0(c);
  if (!f.ok || !f.manifest) throw new re("HMNG_MANIFEST_INVALID", `The manifest is not valid: ${f.errors.join("; ")}`);
  const d = f.manifest;
  for (const U of Va(d.entry)) if (!s[U]) throw new re("HMNG_MISSING_ENTRY", `The entry file is missing: "${U}".`);
  if (d.icon && !s[d.icon]) throw new re("HMNG_MISSING_ENTRY", `The icon file is missing: "${d.icon}".`);
  const h = s["index/modules.json"];
  let p;
  try {
    p = JSON.parse(Pr(h));
  } catch (U) {
    throw new re("HMNG_INDEX_INVALID", `"index/modules.json" is not valid JSON: ${U instanceof Error ? U.message : String(U)}`);
  }
  const m = A0.safeParse(p);
  if (!m.success) throw new re("HMNG_INDEX_INVALID", `The module index is not valid: ${m.error.issues.map((U) => U.message).join("; ")}`);
  const w = m.data;
  if (!s1(w.entry, d.entry)) throw new re("HMNG_INDEX_INVALID", "The module index entry does not match the manifest entry.");
  const v = /* @__PURE__ */ new Set();
  for (const U of w.modules) {
    if (v.has(U.id)) throw new re("HMNG_INDEX_INVALID", `Duplicate module id in the index: "${U.id}".`);
    if (v.add(U.id), !s[U.path]) throw new re("HMNG_INDEX_INVALID", `Index module file is missing: "${U.path}".`);
  }
  for (const U of w.assets) if (!s[U.path]) throw new re("HMNG_INDEX_INVALID", `Index asset file is missing: "${U.path}".`);
  const y = new Set(Va(w.entry));
  for (const U of Va(d.entry)) if (!y.has(U)) throw new re("HMNG_INDEX_INVALID", `The index does not list the entry file "${U}".`);
  const k = new Set(w.packages);
  for (const U of Object.keys(d.imports || {})) if (!k.has(U)) throw new re("HMNG_INDEX_INVALID", `The index packages list must include "${U}".`);
  const b = s["integrity.json"];
  let A;
  try {
    A = JSON.parse(Pr(b));
  } catch (U) {
    throw new re("HMNG_INTEGRITY", `"integrity.json" is not valid JSON: ${U instanceof Error ? U.message : String(U)}`);
  }
  const S = I0.safeParse(A);
  if (!S.success) throw new re("HMNG_INTEGRITY", "The integrity record is not valid.");
  const O = S.data, T = i.filter((U) => U !== "mimetype" && U !== "integrity.json" && !U.startsWith("META-INF/"));
  for (const U of T) {
    const ue = O.files[U];
    if (!ue) throw new re("HMNG_INTEGRITY", `No integrity record for "${U}".`);
    const ne = s[U];
    if (ue.size !== ne.byteLength) throw new re("HMNG_INTEGRITY", `Size mismatch for "${U}".`);
    if (await Pf(ne) !== ue.sha256) throw new re("HMNG_INTEGRITY", `Checksum mismatch for "${U}". The package is corrupted or was changed.`);
  }
  for (const U of Object.keys(O.files)) if (!T.includes(U)) throw new re("HMNG_INTEGRITY", `The integrity record lists an unexpected file "${U}".`);
  const $ = await Pf(b), R = [];
  let j = !1, B = null, le, ae;
  if (d.signature) {
    j = !0;
    const U = d.signature.path || "META-INF/signature.json", ue = s[U];
    if (!ue) throw new re("HMNG_SIGNATURE_INVALID", `The signature file "${U}" is missing.`);
    let ne;
    try {
      ne = JSON.parse(Pr(ue));
    } catch {
      throw new re("HMNG_SIGNATURE_INVALID", "The signature file is not valid JSON.");
    }
    if (ne.algorithm !== "Ed25519") throw new re("HMNG_SIGNATURE_INVALID", `Unsupported signature algorithm "${String(ne.algorithm)}".`);
    if (!ne.publicKey || !ne.signature) throw new re("HMNG_SIGNATURE_INVALID", "The signature record is incomplete.");
    if (le = typeof ne.publisher == "string" ? ne.publisher : void 0, ae = typeof ne.keyId == "string" ? ne.keyId : void 0, t.verifySignature !== !1) {
      const Se = globalThis.crypto?.subtle;
      let Ie = null;
      try {
        if (!Se) throw new Error("WebCrypto is not available.");
        const Ne = go(ne.publicKey), q = go(ne.signature), K = await Se.importKey("raw", Ne, { name: "Ed25519" }, !1, ["verify"]);
        Ie = await Se.verify("Ed25519", K, q, b);
      } catch (Ne) {
        const q = Ne instanceof Error ? Ne.message : String(Ne);
        if (/not supported|unsupported|NotSupported|unrecognized|invalid algorithm|unknown/i.test(q) || !Se)
          Ie = null, R.push("Ed25519 signature verification is not supported by this browser. The package is signed but its publisher could not be verified here.");
        else throw new re("HMNG_SIGNATURE_INVALID", `The package signature is not valid: ${q}`);
      }
      if (Ie === !1) throw new re("HMNG_SIGNATURE_INVALID", "The package signature is not valid.");
      B = Ie;
    }
  }
  return {
    manifest: d,
    files: s,
    moduleIndex: w,
    integrity: O,
    contentHash: $,
    signed: j,
    signatureValid: B,
    publisher: le,
    keyId: ae,
    warnings: R
  };
}
var iu = [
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
    id: "about",
    name: "About HummingOS",
    description: "Version and credits",
    icon: "./assets/apps/About/img/icon.png",
    mark: "ⓘ",
    category: "Help",
    runtime: "builtin",
    component: "about",
    window: {
      width: 550,
      height: 420,
      minWidth: 320,
      minHeight: 300
    },
    version: "1.0.0",
    permissions: [],
    grantedPermissions: [],
    source: "builtin",
    favorite: !1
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
], tp = new Set(iu.map((e) => e.id)), su = [
  "browser",
  "files",
  "editor",
  "console"
], rp = [
  "browser",
  "files",
  "console",
  "settings"
], a1 = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
];
function np(e) {
  return e.runtime === "builtin" && e.component ? e.id === "browser" ? "HummingWeb" : e.component.charAt(0).toUpperCase() + e.component.slice(1) : e.id.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app";
}
function bo(e, t = !1) {
  if (!e) return "";
  const r = e.icon || e.iconFallback || `./assets/apps/${np(e)}/img/icon.png`;
  return t && e.runtime === "builtin" && /\/icon\.png$/i.test(r) ? r.replace(/\/icon\.png$/i, "/icon-humming.png") : r;
}
function ip(e) {
  if (!e) return "";
  const t = e.icon || e.iconFallback || `./assets/apps/${np(e)}/img/icon.png`;
  return e.runtime === "builtin" && /\/icon-humming\.png$/i.test(t) ? t.replace(/\/icon-humming\.png$/i, "/icon.png") : t;
}
var o1 = "hummingos.custom-apps.v1", Cf = "legacyCustomAppsMigratedV1", sp = 524288, l1 = 4194304, c1 = 64;
function Df(e) {
  return a1.includes(e) ? e : "Utilities";
}
function Lf(e, t) {
  const r = t[e];
  if (!r || r.byteLength > sp) return "";
  const n = jo(e);
  return /^image\//i.test(n) ? `data:${n};base64,${fa(r)}` : "";
}
function u1(e) {
  const t = {};
  let r = 0, n = 0;
  for (const [i, s] of Object.entries(e || {})) {
    if (typeof s != "string") continue;
    const a = String(i).replace(/\\/g, "/").replace(/^\.?\//, "");
    if (!(!a || a.includes("..") || a.startsWith("/") || /\0/.test(a)) && /\.(html?|css|js|mjs|json|txt|md|svg|png|jpe?g|webp|gif|ico|wasm)$/i.test(a)) {
      if (/\.(png|jpe?g|webp|gif|ico|wasm)$/i.test(a) && /^data:/i.test(s) ? r += Math.floor(s.length * 0.75) : r += s.length, ++n > c1) throw new Error("The app has too many files (maximum 64).");
      if (r > l1) throw new Error("The app files are larger than 4 MB. Use an HMNG package for larger apps.");
      t[a] = s;
    }
  }
  return t;
}
var f1 = class {
  registry;
  storage;
  constructor(e, t) {
    this.registry = e, this.storage = t;
  }
  async inspectHmng(e) {
    const t = await wi(e), r = t.manifest, n = this.registry.find(r.id) || null, i = new Set(n?.source === "installed" ? n.grantedPermissions || [] : []), s = n ? r.permissions.filter((a) => !i.has(a)) : [];
    return {
      manifest: r,
      declaredPermissions: r.permissions,
      icon: r.icon ? Lf(r.icon, t.files) : "",
      size: e.byteLength,
      signed: t.signed,
      signatureValid: t.signatureValid,
      publisher: t.publisher,
      warnings: t.warnings,
      existing: n,
      updateAddsPermissions: s
    };
  }
  recordFromManifest(e, t, r, n, i, s, a) {
    return {
      id: e.id,
      name: e.name,
      description: e.description || "Installed HMNG application",
      icon: t || "",
      mark: (e.name.trim().charAt(0) || "A").toUpperCase(),
      category: Df(e.category),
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
      grantedPermissions: e.permissions.filter((o) => n.includes(o)),
      source: "installed",
      favorite: i?.favorite ?? !1,
      packageSize: r,
      installedAt: i?.installedAt || Date.now(),
      updatedAt: Date.now(),
      publisher: a,
      signed: s,
      manifest: e,
      status: "installed"
    };
  }
  async installHmng(e, t = {}) {
    if (!(e instanceof Uint8Array)) throw new re("HMNG_BAD_REQUEST", "The package data is missing.");
    if (!this.storage) throw new re("HMNG_INSTALL_FAILED", "Application storage is not available.");
    const r = await wi(e), n = r.manifest;
    if (tp.has(n.id)) throw new re("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const i = this.registry.find(n.id) || null;
    if (i && i.source === "builtin") throw new re("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const s = n.permissions, a = t.permissions ? s.filter((f) => t.permissions.includes(f)) : i?.grantedPermissions ? s.filter((f) => i.grantedPermissions.includes(f)) : s, o = n.icon ? Lf(n.icon, r.files) : "", c = this.recordFromManifest(n, o, e.byteLength, a, i, r.signed && r.signatureValid === !0, r.publisher), u = {
      ...c,
      status: "installing"
    };
    i || await this.registry.saveInstalled(u);
    try {
      await this.storage.appWritePackage(n.id, e);
    } catch (f) {
      throw i || await this.registry.removeInstalled(n.id), new re("HMNG_INSTALL_FAILED", "The application package could not be saved: " + (f instanceof Error ? f.message : String(f)));
    }
    return await this.registry.saveInstalled(c), i && await this.storage.setSystemMetadata?.("appUpdated:" + n.id, Date.now()), c;
  }
  async installHtml(e, t = {}) {
    const r = String(e.name || "").trim().slice(0, 60);
    if (!r) throw new Error("Enter an app name first.");
    const n = u1(e.files || {});
    e.html && !n["index.html"] && (n["index.html"] = e.html);
    const i = e.entry && n[e.entry] ? e.entry : n["index.html"] ? "index.html" : Object.keys(n).find((h) => /\.html?$/i.test(h));
    if (!i || !n[i]) throw new Error("An HTML application needs an index.html file.");
    const s = e.id ? this.registry.find(e.id) : null, a = new Set(this.registry.getAll().map((h) => h.id)), o = e.id && /^(custom-[a-z0-9-]+|[a-z0-9][a-z0-9-]*(?:\.[a-z0-9][a-z0-9-]*)+)$/i.test(e.id) ? e.id : "custom-" + (r.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app");
    let c = o, u = 2;
    for (; !s && a.has(c); ) c = o + "-" + u++;
    const f = typeof e.icon == "string" && /^data:image\//i.test(e.icon) && e.icon.length < sp ? e.icon : s?.icon || "", d = {
      id: c,
      name: r,
      description: String(e.description || "").trim().slice(0, 160) || "HTML application",
      icon: f,
      mark: r.charAt(0).toUpperCase() || "A",
      category: Df(e.category),
      runtime: "html",
      entry: "app/" + i,
      window: {
        width: 860,
        height: 600,
        minWidth: 320,
        minHeight: 240,
        resizable: !0
      },
      version: s?.version || "1.0.0",
      permissions: [],
      grantedPermissions: [],
      source: t.source === "installed" ? "installed" : "custom",
      favorite: s?.favorite ?? !1,
      files: n,
      installedAt: s?.installedAt || Date.now(),
      updatedAt: Date.now(),
      status: "installed"
    };
    return await this.registry.saveInstalled(d), d;
  }
  async updatePermissions(e, t) {
    const r = this.registry.find(e);
    if (!r || r.source === "builtin") throw new Error("Only installed applications have permissions.");
    const n = r.permissions.filter((s) => t.includes(s)), i = {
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
          const i = new Uint8Array(await n.arrayBuffer()), s = await wi(i), a = (r.grantedPermissions || []).filter((c) => s.manifest.permissions.includes(c)), o = this.recordFromManifest(s.manifest, r.icon || "", i.byteLength, a, r, s.signed && s.signatureValid === !0, s.publisher);
          await this.registry.saveInstalled(o), e += 1;
          continue;
        }
      } catch {
      }
      await this.registry.removeInstalled(r.id), await this.storage?.appRemoveAll(r.id);
    }
    return e;
  }
  async migrateLegacyCustomApps() {
    if (!this.storage?.storePut || await this.storage.getSystemMetadata?.(Cf, !1) === !0) return 0;
    let e = 0;
    try {
      const t = localStorage.getItem(o1), r = t ? JSON.parse(t) : [];
      if (Array.isArray(r)) for (const n of r) {
        if (!n || typeof n.id != "string" || !/^custom-[a-z0-9-]+$/i.test(n.id) || typeof n.name != "string" || this.registry.find(n.id)) continue;
        const i = {};
        for (const [s, a] of Object.entries(n.files || {})) typeof a == "string" && (i[String(s).replace(/\\/g, "/").replace(/^\.?\//, "")] = a);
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
          } catch (s) {
            console.warn("[HummingOS] Could not migrate custom app", n.id, s);
          }
      }
    } catch (t) {
      console.warn("[HummingOS] Legacy custom app migration failed", t);
    }
    return await this.storage.setSystemMetadata?.(Cf, !0), e;
  }
}, $a = "apps";
function Rf(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.id == "string" && typeof t.name == "string" && (t.runtime === "html" || t.runtime === "hmng");
}
var d1 = class {
  storage;
  installed = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.installed = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll($a);
      this.installed = e.filter(Rf).filter((t) => t.status !== "installing").sort((t, r) => t.name.localeCompare(r.name));
    } catch (e) {
      console.warn("[HummingOS] Installed application registry could not be read", e);
    }
    return this.installed;
  }
  getInstalled() {
    return this.installed.slice();
  }
  getAll() {
    return [...iu, ...this.installed.filter((e) => !tp.has(e.id))];
  }
  find(e) {
    return this.getAll().find((t) => t.id === e);
  }
  async saveInstalled(e) {
    if (!this.storage?.storePut) throw new Error("Application storage is not available.");
    await this.storage.storePut($a, e);
    const t = this.installed.findIndex((r) => r.id === e.id);
    t >= 0 ? this.installed[t] = e : this.installed.push(e), this.installed.sort((r, n) => r.name.localeCompare(n.name));
  }
  async removeInstalled(e) {
    this.storage?.storeDelete && await this.storage.storeDelete($a, e), this.installed = this.installed.filter((t) => t.id !== e);
  }
  async listIncomplete() {
    if (!this.storage?.storeGetAll) return [];
    try {
      return (await this.storage.storeGetAll($a)).filter(Rf).filter((e) => e.status === "installing");
    } catch {
      return [];
    }
  }
};
function h1(e) {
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
        const s = typeof i == "string" ? new Blob([i], { type: "text/plain" }) : new Blob([i]);
        await t.appWriteFile(e.app.id, n, s);
      },
      async list(n = "") {
        if (!t) return [];
        const i = await t.appListFiles(e.app.id), s = String(n || "").replace(/^\/+/, "");
        return s ? i.filter((a) => a.startsWith(s)) : i;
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
var p1 = `                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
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
                                                                      ..`, Ff = "hummingos.terminal.fs.v1", Ut = "/home/hummingbird", Ka = Ut + "/Workspace", Vr = [
  "/",
  "/home",
  Ut,
  Ka,
  Ut + "/Downloads",
  Ut + "/Documents",
  Ut + "/Desktop",
  Ut + "/Pictures",
  Ut + "/Music",
  Ut + "/Videos",
  "/tmp",
  "/etc",
  "/usr",
  "/usr/bin",
  "/var",
  "/apps"
], $f = [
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
], Hf = 0;
function m1() {
  return Hf += 1, Hf;
}
function v1() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function jf(e, t) {
  return {
    id: m1(),
    kind: e,
    text: t
  };
}
function g1(e) {
  return "[" + String(e?.time || "") + "] " + String(e?.level || "INFO").toUpperCase() + " " + String(e?.message || "") + (e?.detail ? "  " + String(e.detail) : "");
}
var w1 = class {
  api;
  home = Ut;
  workspace = Ka;
  baseDirs = Vr;
  commandNames = $f;
  startedAt = Date.now();
  vfs;
  environment;
  cwdPath = Ut;
  previousCwd = Ut;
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
      HOME: Ut,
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
    const t = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), n = async (i, s) => {
      if (s > 8) return;
      let a = [];
      try {
        a = await e.vfsList(i === "/" ? "" : i.slice(1));
      } catch {
        return;
      }
      for (const o of a || []) {
        if (!o || !o.name) continue;
        const c = String(o.name);
        if (c === ".keep" || c === ".DS_Store" || c === "Thumbs.db") continue;
        const u = this.normalizePath(o.path || (i === "/" ? c : i + "/" + c));
        if (!u || u === "/system" || u.startsWith("/system/")) continue;
        const f = o.kind === "dir" ? "dir" : "file";
        t.set(u, f), f === "file" && r.set(u, Number(o.size) || 0), f === "dir" && await n(u, s + 1);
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
    return Vr.includes(e) ? !0 : this.useSharedStorage() ? this.storageIndex.get(e) === "dir" || this.storageSynced === !1 && this.vfs.directories.includes(e) : this.vfs.directories.includes(e);
  }
  saveVfs() {
    if (this.vfs.history = this.vfs.history.slice(-300), this.useSharedStorage()) {
      const e = this.api.read("hummingos.terminal.fs.v1", {
        directories: [],
        files: {}
      }) || {}, t = Array.isArray(e.directories) ? e.directories : [], r = e.files && typeof e.files == "object" ? e.files : {};
      this.api.write(Ff, {
        directories: t,
        files: r,
        history: this.vfs.history
      });
      return;
    }
    this.api.write(Ff, {
      directories: this.vfs.directories,
      files: this.vfs.files,
      history: this.vfs.history
    });
  }
  resolvePath(e) {
    let t = String(e ?? "").trim() || this.cwdPath;
    t === "~" ? t = Ut : t.startsWith("~/") && (t = Ut + t.slice(1)), t = t.split("$HOME").join(Ut).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
      for (const n of Vr) this.parentPath(n) === e && t.set(this.baseName(n) + "/", "directory");
      for (const [n, i] of this.storageIndex)
        this.parentPath(n) === e && t.set(this.baseName(n) + (i === "dir" ? "/" : ""), i === "dir" ? "directory" : "file");
    } else
      for (const n of [...Vr, ...this.vfs.directories]) this.parentPath(n) === e && t.set(this.baseName(n) + "/", "directory");
    if (!r)
      for (const n of Object.keys(this.vfs.files)) this.parentPath(n) === e && t.set(this.baseName(n), "file");
    if (e === "/home/hummingbird/Workspace") for (const n of this.api.getFiles()) t.set(n.name, "file");
    return [...t].sort((n, i) => n[1] === i[1] ? n[0].localeCompare(i[0]) : n[1] === "directory" ? -1 : 1).map((n) => n[0]);
  }
  tokenize(e) {
    return (e.match(/"[^"]*"|'[^']*'|>>|>|[^\s]+/g) || []).map((t) => {
      let r = t;
      return (r.startsWith('"') && r.endsWith('"') || r.startsWith("'") && r.endsWith("'")) && (r = r.slice(1, -1)), r.split("$HOME").join(Ut).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
      const i = this.api.getFiles(), s = i.find((o) => o.name === this.baseName(e)) || null, a = this.api.storage;
      if (s && a) {
        const o = await a.writeFile({
          id: s.id,
          name: s.name,
          content: n,
          mime: s.mime || "text/plain",
          updated: Date.now()
        });
        Object.assign(s, o, { content: n });
      } else if (s)
        s.content = n, s.updated = Date.now(), this.api.write("hummingos.desktop.files.v1", i);
      else {
        const o = a ? await a.createFile(this.baseName(e), n) : {
          id: v1(),
          name: this.baseName(e),
          content: n,
          mime: "text/plain",
          updated: Date.now()
        };
        o.content = n, i.unshift(o);
      }
      this.api.setFiles(i);
    } else if (this.useSharedStorage()) {
      const i = this.api.storage;
      typeof i.vfsWriteText == "function" ? await i.vfsWriteText(e, n) : typeof i.vfsWriteBlob == "function" && await i.vfsWriteBlob(e, new Blob([n], { type: "text/plain" })), this.storageIndex.set(e, "file"), this.storageSizes.set(e, new Blob([n]).size);
      let s = this.parentPath(e);
      for (; s && s !== "/" && !this.isDirectory(s); )
        this.storageIndex.set(s, "dir"), s = this.parentPath(s);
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
    if (!Vr.includes(e) && e !== "/") {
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
      const s = this.parentPath(r);
      if (!s || !this.isDirectory(s)) throw new Error("mkdir: cannot create directory '" + e + "': No such file or directory");
      this.useSharedStorage() ? (typeof this.api.storage.vfsMakeDir == "function" && await this.api.storage.vfsMakeDir(r), this.storageIndex.set(r, "dir")) : this.vfs.directories.push(r);
    }
    this.saveVfs();
  }
  async executeCommand(e) {
    const t = [...e];
    if (!t.length) return "";
    const r = t.shift(), n = t.filter((a) => a.startsWith("-")).join(""), i = t.filter((a) => !a.startsWith("-")), s = i[0];
    if (r === "help" || r === "man") return `Navigation: cd [dir], pwd, ls [-la] [path], tree [path]
Files: cat, head, tail, wc, grep, find, touch, mkdir [-p], rm [-r], rmdir, cp, mv
Editor: nano [options] [file...] (GNU nano 9.4, WebAssembly)
Shell: echo, printf, history, clear, redirection (>, >>)
System: date, cal, whoami, hostname, uname, env, export, uptime, df, free, hummingfetch
Apps: apps, open [app], files, version, exit
Workspace files are stored in ~/Workspace. This browser terminal does not execute host binaries.`;
    if (r === "pwd") return this.cwdPath;
    if (r === "cd") {
      const a = t[0], o = a === "-" ? this.previousCwd : this.resolvePath(a || "/home/hummingbird");
      return this.isDirectory(o) ? (this.previousCwd = this.cwdPath, this.cwdPath = o, "") : "cd: " + (a || "/home/hummingbird") + ": No such file or directory";
    }
    if (r === "ls") {
      const a = i.length ? i.map((o) => this.resolvePath(o)) : [this.cwdPath];
      return a.map((o) => {
        const c = this.directoryEntries(o);
        return n.includes("a") && c.unshift("../", "./"), a.length > 1 ? o + `:
` + c.join("  ") : c.join("  ");
      }).join(`
`);
    }
    if (r === "tree") {
      const a = this.resolvePath(s || this.cwdPath), o = [a], c = (u, f, d) => {
        if (d > 5) return;
        const h = this.directoryEntries(u);
        h.forEach((p, m) => {
          const w = m === h.length - 1, v = p.endsWith("/");
          o.push(f + (w ? "└── " : "├── ") + p), v && c(this.resolvePath(u === "/" ? "/" + p.slice(0, -1) : u + "/" + p.slice(0, -1)), f + (w ? "    " : "│   "), d + 1);
        });
      };
      return c(a, "", 0), o.join(`
`);
    }
    if (r === "cat" || r === "less") {
      if (!i.length) return r + ": missing file operand";
      const a = [];
      for (const o of i) a.push(await this.readVirtualFile(this.resolvePath(o)));
      return a.join(`
`);
    }
    if (r === "head" || r === "tail" || r === "wc") {
      if (!s) return r + ": missing file operand";
      const a = await this.readVirtualFile(this.resolvePath(s)), o = a.split(`
`);
      return r === "head" ? o.slice(0, 10).join(`
`) : r === "tail" ? o.slice(-10).join(`
`) : o.length + " lines  " + a.split(/\s+/).filter(Boolean).length + " words  " + a.length + " bytes  " + s;
    }
    if (r === "grep")
      return i.length < 2 ? "grep: usage: grep [pattern] [file]" : (await this.readVirtualFile(this.resolvePath(i[1]))).split(`
`).filter((a) => a.includes(i[0])).join(`
`);
    if (r === "find") {
      const a = this.resolvePath(i[0] || this.cwdPath), o = t.indexOf("-name"), c = o >= 0 && t[o + 1] || "*", u = [], f = (d) => {
        for (const h of this.directoryEntries(d)) {
          const p = h.endsWith("/"), m = h.replace(/\/$/, ""), w = this.resolvePath(d === "/" ? "/" + m : d + "/" + m);
          (c === "*" || m.includes(c.replace(/\*/g, ""))) && u.push(w), p && f(w);
        }
      };
      return f(a), u.join(`
`);
    }
    if (r === "mkdir") {
      if (!i.length) return "mkdir: missing operand";
      for (const a of i) await this.makeDirectory(this.resolvePath(a), n.includes("p"));
      return "";
    }
    if (r === "touch") {
      if (!i.length) return "touch: missing file operand";
      for (const a of i) {
        const o = this.resolvePath(a);
        this.exists(o) || await this.writeVirtualFile(o, "", !1);
      }
      return "";
    }
    if (r === "rm" || r === "rmdir") {
      if (!i.length) return r + ": missing operand";
      for (const a of i) {
        const o = this.resolvePath(a);
        if (o === "/" || o === "/home" || o === "/home/hummingbird") throw new Error("refusing to remove protected directory " + o);
        if (this.isDirectory(o)) {
          const c = this.directoryEntries(o);
          if (c.length && !n.includes("r")) throw new Error("rm: cannot remove '" + a + "': Is a directory (use -r)");
          if (r === "rmdir" && c.length) throw new Error("rmdir: failed to remove '" + a + "': Directory not empty");
          if (this.useSharedStorage()) await this.removeDirectoryTree(o);
          else {
            for (const u of c) {
              const f = this.resolvePath(o === "/" ? "/" + u.replace(/\/$/, "") : o + "/" + u.replace(/\/$/, ""));
              if (this.isDirectory(f)) {
                if (this.directoryEntries(f).length) throw new Error("rm: nested directory removal is not supported by this virtual shell");
                this.vfs.directories = this.vfs.directories.filter((d) => d !== f);
              } else await this.removeVirtualFile(f);
            }
            this.vfs.directories = this.vfs.directories.filter((u) => u !== o);
          }
        } else if (this.exists(o)) await this.removeVirtualFile(o);
        else if (!n.includes("f")) throw new Error("rm: cannot remove '" + a + "': No such file or directory");
      }
      return this.saveVfs(), "";
    }
    if (r === "cp" || r === "mv") {
      if (i.length < 2) return r + ": missing file operand";
      const a = this.resolvePath(i[0]), o = this.resolvePath(i[1]), c = this.isDirectory(o) ? this.resolvePath(o + "/" + this.baseName(a)) : o;
      return await this.writeVirtualFile(c, await this.readVirtualFile(a), !1), r === "mv" && await this.removeVirtualFile(a), "";
    }
    if (r === "echo") return t.join(" ");
    if (r === "printf") return t.join(" ").split("\\n").join(`
`).split("\\t").join("	");
    if (r === "clear" || r === "reset") return "__CLEAR__";
    if (r === "date") return (/* @__PURE__ */ new Date()).toString();
    if (r === "cal") {
      const a = /* @__PURE__ */ new Date(), o = a.getFullYear(), c = a.getMonth(), u = new Date(o, c, 1).getDay(), f = new Date(o, c + 1, 0).getDate();
      let d = `Su Mo Tu We Th Fr Sa
` + "   ".repeat(u);
      for (let h = 1; h <= f; h++)
        d += String(h).padStart(2, " ") + " ", (u + h) % 7 === 0 && (d += `
`);
      return a.toLocaleString(void 0, {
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
    }).map(([a, o]) => a + "=" + o).join(`
`);
    if (r === "export") {
      for (const a of t) {
        const o = a.indexOf("=");
        o > 0 && (this.environment[a.slice(0, o)] = a.slice(o + 1));
      }
      return "";
    }
    if (r === "history") return this.vfs.history.map((a, o) => String(o + 1).padStart(4, " ") + "  " + a).join(`
`);
    if (r === "which" || r === "whereis") return i.map((a) => $f.includes(a) ? "/usr/bin/" + a : a + ": not found").join(`
`);
    if (r === "apps") return this.api.apps.map((a) => a.id + "  " + a.name).join(`
`);
    if (r === "files") return this.api.getFiles().map((a) => a.name).join(`
`) || "No workspace files.";
    if (r === "open")
      return s ? this.api.apps.some((a) => a.id === s) ? (this.api.openApp(s), "Opening " + s) : "open: application not found: " + s : "open: missing application name";
    if (r === "version") return "HummingOS JavaScript desktop";
    if (r === "uptime") {
      const a = Math.floor((Date.now() - this.startedAt) / 1e3);
      return "up " + Math.floor(a / 3600) + " hours, " + Math.floor(a % 3600 / 60) + " minutes";
    }
    if (r === "hummingfetch" || r === "neofetch") {
      const a = typeof navigator < "u" ? navigator : {}, o = String(a.userAgent || ""), c = /Edg\//.test(o) ? "Microsoft Edge" : /Firefox\//.test(o) ? "Firefox" : /Chrome\//.test(o) ? "Chromium" : /Safari\//.test(o) ? "Safari" : "Unknown browser", u = typeof screen < "u", f = ((u ? screen.width : void 0) || "unknown") + " × " + ((u ? screen.height : void 0) || "unknown") + " CSS px", d = a.hardwareConcurrency ? a.hardwareConcurrency + " logical threads" : "not exposed", h = a.deviceMemory ? a.deviceMemory + " GiB reported" : "not exposed", p = Math.max(0, Math.floor((Date.now() - this.startedAt) / 1e3)), m = p < 60 ? p + " seconds" : Math.floor(p / 60) + "m " + p % 60 + "s", w = [
        "hummingbird@hummingos",
        "----------------------",
        "OS: HummingOS JavaScript Desktop",
        "Release: Browser-hosted desktop",
        "Host: " + (a.userAgentData?.platform || a.platform || "Browser device"),
        "Kernel: Browser JavaScript runtime",
        "Shell: HummingOS virtual shell",
        "Terminal: HummingOS Console",
        "Display: " + f,
        "Browser: " + c,
        "CPU: " + d,
        "Memory: " + h,
        "Desktop: HummingOS window manager",
        "Theme: " + this.api.getTheme(),
        "Storage: OPFS + IndexedDB",
        "Filesystem: Virtual shell + Workspace",
        "Workspace: " + Ka,
        "Applications: " + this.api.apps.length + " available",
        "Session: " + m,
        "Mode: JavaScript userspace"
      ], v = p1.split(`
`);
      for (; v.length && !v[0].trim(); ) v.shift();
      for (let k = 0; k < v.length; k++) v[k] = v[k].replace(/\s+$/, "");
      const y = Math.max(...v.map((k) => k.length)) + 4;
      return Array.from({ length: Math.max(v.length, w.length) }, (k, b) => (v[b] || "").padEnd(y) + (w[b] || "")).join(`
`);
    }
    if (r === "df" || r === "du" || r === "free") {
      let a = null;
      try {
        a = await (typeof navigator < "u" ? navigator : null)?.storage?.estimate?.() || null;
      } catch {
        a = null;
      }
      if (!a) return "Browser storage estimate is unavailable.";
      const o = (c) => (Number(c || 0) / 1048576).toFixed(1) + " MiB";
      return "Origin storage used: " + o(a.usage) + " / " + o(a.quota);
    }
    if (r === "file") return i.map((a) => {
      const o = this.resolvePath(a);
      return this.exists(o) ? (this.isDirectory(o) ? "directory: " : "regular file: ") + o : "cannot open '" + a + "': No such file";
    }).join(`
`);
    if (r === "stat") {
      const a = [];
      for (const o of i) {
        const c = this.resolvePath(o), u = this.workspaceMetadata(c);
        if (!this.exists(c)) {
          a.push("stat: cannot stat '" + o + "': No such file or directory");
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
        a.push("  File: " + c + `
  Type: ` + (this.isDirectory(c) ? "directory" : "regular file") + `
  Size: ` + f + " bytes");
      }
      return a.join(`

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
    const e = this.useSharedStorage(), t = new Set(Vr);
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
      for (const [i, s] of this.storageIndex) {
        if (s !== "file" || i === "/etc" || i.startsWith("/etc/") || !n.test(i)) continue;
        const a = this.storageSizes.get(i);
        if (!(a != null && a > 2097152))
          try {
            r[i] = await this.api.storage.vfsReadText(i);
          } catch {
          }
      }
    } else for (const [n, i] of Object.entries(this.vfs.files)) r[n] = String(i);
    for (const n of this.api.getFiles()) {
      if (!(typeof n.content == "string" || /^text\//i.test(n.mime || "") || /\.(txt|md|json|html?|css|js|mjs|ts|csv|xml|svg|log|yaml|yml|toml|ini|conf|sh|py|c|h|cpp|rs|go|nanorc)$/i.test(n.name || ""))) continue;
      const i = Ka + "/" + n.name;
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
    const e = /* @__PURE__ */ new Set([Ut, "/tmp"]);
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
    let i = "", s = !1;
    n >= 0 && (s = r[n] === ">>", i = r[n + 1] || "", r.splice(n));
    const a = r[0];
    if (a === "nano") return {
      entries: [],
      clear: !1,
      run: {
        kind: "nano",
        args: r.slice(1),
        cwd: this.cwdPath
      }
    };
    const o = a === "clear" || a === "reset", c = [];
    try {
      let u = await this.executeCommand(r);
      if (n >= 0) {
        if (!i) throw new Error("syntax error: missing file name after redirection");
        await this.writeVirtualFile(this.resolvePath(i), u, s), u = "";
      }
      if (u === "__CLEAR__") return {
        entries: [],
        clear: !0
      };
      u && c.push(jf(a === "hummingfetch" || a === "neofetch" ? "hummingfetch" : "result", u));
    } catch (u) {
      return c.push(jf("error", u instanceof Error ? u.message : String(u))), {
        entries: c,
        clear: !1,
        error: !0
      };
    }
    return {
      entries: c,
      clear: o
    };
  }
};
function b1(e) {
  return new w1(e);
}
var ap = /* @__PURE__ */ new Set([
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
]), _1 = /* @__PURE__ */ new Set([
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
]), y1 = /* @__PURE__ */ new Set([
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
]), op = /* @__PURE__ */ new Set([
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
]), k1 = /* @__PURE__ */ new Set([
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
]), S1 = /* @__PURE__ */ new Set([
  "mp4",
  "webm",
  "mkv",
  "mov",
  "avi",
  "m4v",
  "ogv",
  "mpg",
  "mpeg"
]), x1 = /* @__PURE__ */ new Set([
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
]), A1 = /* @__PURE__ */ new Set([
  "xls",
  "xlsx",
  "ods",
  "numbers"
]), I1 = /* @__PURE__ */ new Set([
  "ppt",
  "pptx",
  "odp",
  "key"
]), E1 = /* @__PURE__ */ new Set([
  "ttf",
  "otf",
  "woff",
  "woff2",
  "eot"
]), T1 = /* @__PURE__ */ new Set([
  "exe",
  "msi",
  "appimage",
  "deb",
  "rpm",
  "apk",
  "desktop"
]), O1 = /* @__PURE__ */ new Set([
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
]), P1 = {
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
function au(e) {
  return String(e || "").replace(/\\/g, "/").split("/").filter(Boolean).pop() || "";
}
function wa(e) {
  const t = au(e).toLowerCase();
  if (!t || t.startsWith(".") && t.indexOf(".", 1) === -1) return "";
  const r = t.lastIndexOf(".");
  return r > 0 ? t.slice(r + 1) : "";
}
function xi(e) {
  const t = au(e).toLowerCase();
  return t ? t.startsWith(".") && [
    "env",
    "gitignore",
    "gitattributes",
    "dockerignore",
    "editorconfig",
    "profile",
    "bashrc",
    "zshrc"
  ].includes(t.slice(1)) || O1.has(t) || t.startsWith("readme.") || t.startsWith("license.") || t.startsWith("changelog.") ? !0 : ap.has(wa(t)) : !1;
}
function M1(e) {
  return op.has(wa(e));
}
function ou(e, t = "file") {
  if (t === "dir") return "folder";
  const r = wa(e);
  if (T1.has(r)) return "app";
  if (op.has(r)) return "image";
  if (k1.has(r)) return "audio";
  if (S1.has(r)) return "video";
  if (x1.has(r)) return r === "hmng" ? "app" : "archive";
  if (r === "pdf") return "pdf";
  if (A1.has(r)) return "sheet";
  if (I1.has(r)) return "presentation";
  if (y1.has(r)) return "config";
  if (_1.has(r)) return "code";
  if (E1.has(r)) return "font";
  if (ap.has(r)) return "text";
  const n = au(e).toLowerCase();
  return n === "makefile" || n === "dockerfile" || n.endsWith(".txt") ? "text" : "file";
}
function di(e, t = "file") {
  const r = ou(e, t);
  return "./assets/apps/Files/img/" + (P1[r] || "unknown.png");
}
function N1(e, t = "file") {
  if (t === "dir") return "Folder";
  const r = wa(e);
  switch (ou(e, t)) {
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
function it(e) {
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
  }[wa(e)] || (xi(e) ? "text/plain" : "application/octet-stream");
}
function oc(e) {
  const t = Number(e) || 0;
  return t ? t < 1024 ? t + " B" : t < 1048576 ? (t / 1024).toFixed(1) + " KB" : t < 1073741824 ? (t / 1073741824 * 1024).toFixed(1) + " MB" : (t / 1073741824).toFixed(2) + " GB" : "";
}
var ct = "/home/hummingbird", _o = ct + "/Workspace", lp = "hummingos.terminal.fs.v1", cp = "hummingos.files.trash.v1", up = "hummingos.files.recent.v1", z1 = /* @__PURE__ */ new Set([
  ".keep",
  ".DS_Store",
  "Thumbs.db"
]), fp = new Set(Vr.map((e) => Ye(e))), Sl = /* @__PURE__ */ new WeakMap();
function Ye(e) {
  const t = [];
  for (const r of String(e ?? "").replace(/\\/g, "/").split("/"))
    !r || r === "." || (r === ".." ? t.pop() : t.push(r));
  return "/" + t.join("/");
}
function yo(e, t) {
  return Ye(e + "/" + t);
}
function Zn(e) {
  const t = Ye(e);
  if (t === "/") return "/";
  const r = t.lastIndexOf("/");
  return r <= 0 ? "/" : t.slice(0, r);
}
function pr(e) {
  const t = Ye(e);
  return t === "/" ? "/" : t.slice(t.lastIndexOf("/") + 1);
}
function $r(e) {
  return e.storage;
}
function qn(e) {
  return !!(e && typeof e.vfsList == "function" && (typeof e.vfsWriteBlob == "function" || typeof e.vfsWriteText == "function"));
}
function Lr(e) {
  const t = e.readLocal(lp, {
    directories: [],
    files: {},
    history: []
  }), r = [];
  if (Array.isArray(t?.directories)) for (const i of t.directories) {
    const s = Ye(i);
    r.includes(s) || r.push(s);
  }
  const n = {};
  if (t?.files && typeof t.files == "object")
    for (const [i, s] of Object.entries(t.files)) typeof s == "string" && (n[Ye(i)] = s);
  return {
    directories: r,
    files: n,
    history: Array.isArray(t?.history) ? t.history.map(String) : []
  };
}
function ba(e, t) {
  e.writeLocal(lp, {
    directories: t.directories,
    files: t.files,
    history: t.history
  });
}
function C1(e) {
  return Array.from(/* @__PURE__ */ new Set([...Vr.map(Ye), ...e.directories.map(Ye)]));
}
function Qs(e) {
  if (e === "/home/Workspace" || e.startsWith("/home/Workspace/") || e === "/system" || e.startsWith("/system/")) return !0;
  const t = pr(e);
  return z1.has(t);
}
function lu(e) {
  return Zn(e) === _o;
}
function cu(e, t, r) {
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
function D1(e) {
  const t = /^data:([^;,]+)?(;base64)?,(.*)$/is.exec(e);
  if (!t) return null;
  try {
    const r = t[1] || "application/octet-stream";
    if (t[2]) {
      const n = atob(t[3]), i = new Uint8Array(n.length);
      for (let s = 0; s < n.length; s += 1) i[s] = n.charCodeAt(s);
      return new Blob([i], { type: r });
    }
    return new Blob([decodeURIComponent(t[3])], { type: r });
  } catch {
    return null;
  }
}
async function L1(e) {
  const t = $r(e);
  if (!qn(t)) return;
  const r = Lr(e), n = Object.keys(r.files);
  if (!n.length && !r.directories.length) return;
  const i = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  if (typeof t.vfsMakeDir == "function") for (const c of r.directories) {
    if (fp.has(c) || c === "/" || c === "/home/hummingbird/Workspace") {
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
      s.add(c);
      continue;
    }
    if (lu(c)) {
      const h = pr(c);
      if (!h || h === "/") {
        s.add(c);
        continue;
      }
      if (e.files.find((p) => p.name === h)) {
        s.add(c);
        continue;
      }
      try {
        await e.createWorkspaceFile(h, u), s.add(c);
      } catch {
      }
      continue;
    }
    const f = xi(c), d = u.startsWith("data:") ? D1(u) : null;
    if (!f && !d && typeof t.vfsReadBlob == "function") try {
      const h = await t.vfsReadBlob(c);
      if (h && h.size > 0) {
        s.add(c);
        continue;
      }
    } catch {
    }
    try {
      const h = d?.type || it(c) || (f ? "text/plain" : "application/octet-stream"), p = d || new Blob([u], { type: f ? "text/plain" : h });
      if (typeof t.vfsWriteBlob == "function") await t.vfsWriteBlob(c, p);
      else if (typeof t.vfsWriteText == "function") await t.vfsWriteText(c, u);
      else continue;
      s.add(c);
    } catch {
    }
  }
  const a = {};
  for (const [c, u] of Object.entries(r.files)) s.has(c) || (a[c] = u);
  const o = r.directories.filter((c) => !i.has(c));
  (Object.keys(a).length !== n.length || o.length !== r.directories.length) && ba(e, {
    directories: o,
    files: a,
    history: r.history
  });
}
function Yn(e) {
  const t = Sl.get(e);
  if (t) return t;
  const r = Promise.resolve().then(() => L1(e)).catch((n) => {
    console.warn("[HummingOS] File storage migration failed", n), Sl.delete(e);
  });
  return Sl.set(e, r), r;
}
async function R1(e, t) {
  const r = $r(e);
  if (!r?.vfsList) return [];
  try {
    const n = t === "/" ? "" : t.slice(1);
    return (await r.vfsList(n) || []).map((i) => {
      const s = Ye(i.path || (t === "/" ? i.name : t + "/" + i.name));
      return {
        name: i.name,
        kind: i.kind === "dir" ? "dir" : "file",
        path: s,
        backend: i.backend || (r.opfsAvailable ? "opfs" : "indexeddb"),
        size: i.size,
        updated: i.updated
      };
    });
  } catch {
    return [];
  }
}
async function dp(e, t) {
  await Yn(e);
  const r = Ye(t), n = /* @__PURE__ */ new Map(), i = $r(e), s = qn(i), a = Lr(e), o = (f, d, h) => {
    const p = Ye(f);
    p === r || Zn(p) !== r || Qs(p) || n.has(p) || n.set(p, {
      key: d + ":dir:" + p,
      name: pr(p),
      kind: "dir",
      path: p,
      source: d,
      backend: h
    });
  }, c = (f) => {
    const d = Ye(f.path);
    Zn(d) !== r || Qs(d) || n.set(d, {
      ...f,
      path: d
    });
  }, u = s ? i.opfsAvailable ? "opfs" : "indexeddb" : "shared";
  for (const f of Vr.map(Ye)) o(f, "vfs", u);
  if (s) for (const f of await R1(e, r))
    Qs(f.path) || (f.kind === "dir" ? o(f.path, "vfs", f.backend || u) : c({
      key: "vfs:file:" + f.path,
      name: pr(f.path),
      kind: "file",
      path: f.path,
      source: "vfs",
      backend: f.backend || u,
      size: f.size || 0,
      updated: f.updated || 0,
      mime: it(f.path)
    }));
  else {
    for (const f of a.directories) o(f, "terminal", "terminal");
    for (const [f, d] of Object.entries(a.files)) c({
      key: "terminal:file:" + f,
      name: pr(f),
      kind: "file",
      path: f,
      source: "terminal",
      backend: "terminal",
      size: new Blob([d]).size,
      updated: 0,
      mime: it(f)
    });
  }
  if (r === "/home/hummingbird/Workspace") for (const f of e.files) c(cu(yo(r, f.name), f, i));
  else if (s) {
    for (const [f, d] of Object.entries(a.files))
      n.has(f) || c({
        key: "terminal:file:" + f,
        name: pr(f),
        kind: "file",
        path: f,
        source: "terminal",
        backend: "terminal",
        size: new Blob([d]).size,
        updated: 0,
        mime: it(f)
      });
    for (const f of a.directories) o(f, "terminal", "terminal");
  }
  return [...n.values()].sort((f, d) => f.kind !== d.kind ? f.kind === "dir" ? -1 : 1 : f.name.localeCompare(d.name, void 0, { sensitivity: "base" }));
}
async function es(e, t) {
  const r = $r(e);
  if (t.source === "workspace" && t.workspaceId) {
    const i = e.files.find((s) => s.id === t.workspaceId);
    if (typeof i?.content == "string") return i.content;
    if (r?.readFile) try {
      const s = await r.readFile(t.workspaceId);
      if (typeof s == "string") return s;
      if (s instanceof Blob) return s.text();
    } catch {
    }
    return e.readWorkspaceContent(t.workspaceId);
  }
  if (r?.vfsReadText) try {
    return await r.vfsReadText(t.path);
  } catch (i) {
    const s = Lr(e);
    if (Object.prototype.hasOwnProperty.call(s.files, t.path)) return s.files[t.path];
    throw i;
  }
  const n = Lr(e);
  if (Object.prototype.hasOwnProperty.call(n.files, t.path)) return n.files[t.path];
  if (t.path === "/home/hummingbird/Workspace") return "";
  throw new Error("File not found: " + t.path);
}
async function ko(e, t) {
  const r = $r(e);
  if (t.source === "workspace" && t.workspaceId) {
    const i = e.files.find((a) => a.id === t.workspaceId);
    if (r?.readFile) try {
      const a = await r.readFile(t.workspaceId);
      if (a instanceof Blob) return a;
      if (typeof a == "string") return new Blob([a], { type: t.mime || it(t.name) });
    } catch {
    }
    if (typeof i?.content == "string") return new Blob([i.content], { type: t.mime || it(t.name) });
    const s = await es(e, t);
    return new Blob([s], { type: t.mime || it(t.name) });
  }
  if (r?.vfsReadBlob) try {
    return await r.vfsReadBlob(t.path);
  } catch (i) {
    const s = Lr(e);
    if (Object.prototype.hasOwnProperty.call(s.files, t.path)) return new Blob([s.files[t.path]], { type: t.mime || it(t.name) });
    throw i;
  }
  const n = Lr(e);
  if (Object.prototype.hasOwnProperty.call(n.files, t.path)) return new Blob([n.files[t.path]], { type: t.mime || it(t.name) });
  throw new Error("File not found: " + t.path);
}
function Bo(e, t, r = !1) {
  const n = Lr(e);
  let i = !1;
  if (Object.prototype.hasOwnProperty.call(n.files, t) && (delete n.files[t], i = !0), r) {
    for (const a of Object.keys(n.files)) a.startsWith(t + "/") && (delete n.files[a], i = !0);
    const s = n.directories.filter((a) => a !== t && !a.startsWith(t + "/"));
    s.length !== n.directories.length && (n.directories = s, i = !0);
  }
  i && ba(e, n);
}
async function Ai(e, t, r) {
  await Yn(e);
  const n = Ye(t.path), i = $r(e);
  if (t.source === "workspace" || t.workspaceId || lu(n)) {
    const a = t.workspaceId ? e.files.find((o) => o.id === t.workspaceId) : e.files.find((o) => o.name === pr(n));
    return a ? await e.saveWorkspaceFile({
      id: a.id,
      name: a.name || pr(n),
      content: r,
      mime: t.mime || a.mime || it(n)
    }) : await e.createWorkspaceFile(pr(n), r), e.systemFilesChanged(), { backend: i?.opfsAvailable ? "opfs" : "indexeddb" };
  }
  if (qn(i)) {
    const a = t.mime || it(n) || "text/plain";
    let o;
    return typeof i.vfsWriteBlob == "function" ? o = await i.vfsWriteBlob(n, new Blob([r], { type: a })) : typeof i.vfsWriteText == "function" && (o = await i.vfsWriteText(n, r)), Bo(e, n), e.systemFilesChanged(), { backend: String(o?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  const s = Lr(e);
  return s.files[n] = r, ba(e, s), e.systemFilesChanged(), { backend: "terminal" };
}
async function hp(e, t, r) {
  await Yn(e);
  const n = Ye(t), i = $r(e);
  if (qn(i) && typeof i.vfsWriteBlob == "function") {
    const s = await i.vfsWriteBlob(n, r);
    return Bo(e, n), e.systemFilesChanged(), { backend: String(s?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  if (qn(i) && typeof i.vfsWriteText == "function" && (r.type.startsWith("text/") || xi(n))) return Ai(e, {
    path: n,
    mime: r.type || it(n)
  }, await r.text());
  if (typeof i?.vfsWriteText == "function" && (r.type.startsWith("text/") || xi(n))) return Ai(e, {
    path: n,
    mime: r.type || it(n)
  }, await r.text());
  throw new Error("File storage is not available.");
}
async function pp(e, t, r = "") {
  await Yn(e);
  const n = Ye(t);
  if (Zn(n) === "/home/hummingbird/Workspace") {
    const s = await e.createWorkspaceFile(pr(n), r);
    return e.systemFilesChanged(), cu(n, s, $r(e));
  }
  const i = await Ai(e, { path: n }, r);
  return {
    key: (i.backend === "terminal" ? "terminal" : "vfs") + ":file:" + n,
    name: pr(n),
    kind: "file",
    path: n,
    source: i.backend === "terminal" ? "terminal" : "vfs",
    backend: i.backend,
    size: new Blob([r]).size,
    updated: Date.now(),
    mime: it(n)
  };
}
async function F1(e, t) {
  await Yn(e);
  const r = Ye(t);
  if (r === "/" || r === "/home/hummingbird") throw new Error("A folder name is required.");
  const n = $r(e);
  if (qn(n) && typeof n.vfsMakeDir == "function") {
    await n.vfsMakeDir(r), Bo(e, r, !0), e.systemFilesChanged();
    return;
  }
  const i = Lr(e), s = C1(i), a = [];
  let o = r;
  for (; o !== "/" && !s.includes(o); )
    a.unshift(o), o = Zn(o);
  for (const c of a) i.directories.includes(c) || i.directories.push(c);
  ba(e, i), e.systemFilesChanged();
}
async function mp(e, t) {
  await Yn(e);
  const r = Ye(t.path);
  if (t.source === "workspace" && t.workspaceId) {
    await e.deleteWorkspaceFile(t.workspaceId), e.systemFilesChanged();
    return;
  }
  if (t.kind === "dir" && fp.has(r)) throw new Error("System folders cannot be deleted.");
  const n = $r(e);
  if (qn(n) && typeof n.vfsDelete == "function") {
    await n.vfsDelete(r), Bo(e, r, t.kind === "dir"), e.systemFilesChanged();
    return;
  }
  const i = Lr(e);
  if (t.kind === "dir") {
    if (Vr.map(Ye).includes(r)) throw new Error("System folders cannot be deleted.");
    i.directories = i.directories.filter((s) => s !== r && !s.startsWith(r + "/"));
    for (const s of Object.keys(i.files)) s.startsWith(r + "/") && delete i.files[s];
  } else delete i.files[r];
  ba(e, i), e.systemFilesChanged();
}
function da(e) {
  const t = e.readLocal(cp, []);
  return Array.isArray(t) ? t.filter((r) => !!(r && typeof r == "object" && typeof r.originalPath == "string" && typeof r.content == "string")) : [];
}
function uu(e, t) {
  e.writeLocal(cp, t);
}
function $1(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
function H1(e, t) {
  const r = atob(e), n = new Uint8Array(r.length);
  for (let i = 0; i < r.length; i += 1) n[i] = r.charCodeAt(i);
  return new Blob([n], { type: t || "application/octet-stream" });
}
async function j1(e, t) {
  if (t.kind !== "file") return !1;
  const r = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8), n = xi(t.name) || t.source === "workspace" || !!t.mime?.startsWith("text/");
  let i;
  if (n) i = {
    id: r,
    name: t.name,
    originalPath: t.path,
    source: t.source,
    workspaceId: t.workspaceId,
    mime: t.mime,
    encoding: "text",
    content: await es(e, t),
    deletedAt: Date.now()
  };
  else {
    const s = await ko(e, t);
    if (s.size > 2097152) return !1;
    i = {
      id: r,
      name: t.name,
      originalPath: t.path,
      source: t.source,
      workspaceId: t.workspaceId,
      mime: t.mime || s.type,
      encoding: "base64",
      content: $1(new Uint8Array(await s.arrayBuffer())),
      deletedAt: Date.now()
    };
  }
  return uu(e, [i, ...da(e)]), await mp(e, t), !0;
}
async function B1(e, t) {
  if (t.encoding === "base64") await hp(e, t.originalPath, H1(t.content, t.mime || it(t.name)));
  else if (lu(Ye(t.originalPath))) {
    const r = e.files.find((n) => n.name === t.name);
    r ? await e.saveWorkspaceFile({
      id: r.id,
      name: r.name,
      content: t.content,
      mime: t.mime || it(t.name)
    }) : await e.createWorkspaceFile(t.name, t.content), e.systemFilesChanged();
  } else await Ai(e, { path: t.originalPath }, t.content);
  uu(e, da(e).filter((r) => r.id !== t.id));
}
async function W1(e, t) {
  uu(e, da(e).filter((r) => r.id !== t.id));
}
function lc(e) {
  const t = e.readLocal(up, []);
  return Array.isArray(t) ? t.filter((r) => typeof r == "string").map(Ye) : [];
}
function U1(e, t) {
  const r = Ye(t), n = [r, ...lc(e).filter((i) => i !== r)].slice(0, 16);
  e.writeLocal(up, n);
}
async function Z1(e, t = 100) {
  await Yn(e);
  const r = /* @__PURE__ */ new Map(), n = $r(e);
  if (qn(n) && n.vfsList) {
    const s = async (a, o) => {
      if (o > 6) return;
      let c = [];
      try {
        c = await n.vfsList(a === "/" ? "" : a.slice(1));
      } catch {
        return;
      }
      for (const u of c || []) {
        if (!u || !u.name) continue;
        const f = Ye(u.path || (a === "/" ? u.name : a + "/" + u.name));
        Qs(f) || (u.kind === "dir" ? await s(f, o + 1) : r.has(f) || r.set(f, {
          key: "vfs:file:" + f,
          name: pr(f),
          kind: "file",
          path: f,
          source: "vfs",
          backend: u.backend || "opfs",
          size: u.size || 0,
          updated: u.updated || 0,
          mime: it(f)
        }));
      }
    };
    await s("/", 0);
  }
  for (const s of e.files) {
    const a = yo(_o, s.name);
    r.set(a, cu(a, s, n));
  }
  const i = Lr(e);
  for (const [s, a] of Object.entries(i.files))
    r.has(s) || Qs(s) || r.set(s, {
      key: "terminal:file:" + s,
      name: pr(s),
      kind: "file",
      path: s,
      source: "terminal",
      backend: "terminal",
      size: new Blob([a]).size,
      updated: 0,
      mime: it(s)
    });
  return [...r.values()].sort((s, a) => (Number(a.updated) || 0) - (Number(s.updated) || 0) || s.name.localeCompare(a.name)).slice(0, t);
}
function q1(e) {
  return e.kind === "file" && (e.source === "workspace" || xi(e.name) || !!e.mime?.startsWith("text/"));
}
function Ur(e) {
  return e.kind === "file" && M1(e.name);
}
var ea = [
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
], G1 = {
  "blue-hour": "blue-abstract",
  "mountain-dusk": "cloudy-lake-mountains",
  pine: "foggy-forest",
  plum: "sunset",
  slate: "ocean-horizon"
}, vp = [
  75,
  80,
  90,
  100,
  110,
  125,
  150
], gp = [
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
], V1 = [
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
], K1 = [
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
], J1 = {
  calculator: "Calculator",
  about: "About",
  console: "Console"
}, Y1 = "hummingos.terminal.fs.v1", X1 = "/home/hummingbird/Desktop";
function cc() {
  return {
    theme: "light",
    wallpaper: "hummingbird",
    reduceMotion: !1,
    browserOpenMode: "normal",
    browserAutoOpenMode: !1,
    taskbarAutoHide: !1,
    taskbarTransparency: 36,
    taskbarMode: "docked",
    taskbarLiquidGlass: !1,
    taskbarShowSeconds: !0,
    taskbarIconSize: "normal",
    accentColor: "#2f7fb8",
    fontScale: 100,
    zoomLevel: 100,
    hummingbirdIcons: !1,
    monochromeIcons: !1,
    appCornerRadius: 5,
    appIconRadius: 12,
    desktopAppIds: su.slice(),
    pinnedAppIds: rp.slice(),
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
function Bf(e, t) {
  if (!Array.isArray(e)) return t.slice();
  const r = [];
  for (const n of e) typeof n == "string" && n && !r.includes(n) && r.push(n);
  return r;
}
function Q1(e) {
  const t = cc();
  if (!e || typeof e != "object") return t;
  const r = [
    "light",
    "night",
    "graphite",
    "forest"
  ], n = Number(e.taskbarTransparency), i = Number(e.taskbarDefaultsRevision) || 0, s = Number(e.appCornerRadius), a = Number.isFinite(s) ? e.appCornerRevision !== 3 && (Math.round(s) === 3 || Math.round(s) === 6) ? 5 : Math.max(0, Math.min(16, Math.round(s))) : t.appCornerRadius, o = Number(e.appIconRadius), c = Number.isFinite(o) ? e.appIconRevision !== 2 && Math.round(o) === 22 ? 12 : Math.max(0, Math.min(50, Math.round(o))) : t.appIconRadius;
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
    taskbarTransparency: Number.isFinite(n) ? i < 2 && n === 12 ? 36 : Math.max(0, Math.min(90, n)) : t.taskbarTransparency,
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
    zoomLevel: vp.includes(Number(e.zoomLevel)) ? Number(e.zoomLevel) : 100,
    hummingbirdIcons: e.hummingbirdIcons === !0,
    monochromeIcons: e.monochromeIcons === !0,
    appCornerRadius: a,
    appIconRadius: c,
    desktopAppIds: Bf(e.desktopAppIds, su),
    pinnedAppIds: Bf(e.pinnedAppIds, rp),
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
function Wo(e) {
  return ea.find((t) => t.id === e) || ea.find((t) => t.id === G1[e]) || ea[0];
}
function wp(e) {
  const t = Wo(e);
  return t.file ? `./assets/wallpapers/${t.file}` : "";
}
function eS(e) {
  const t = Wo(e);
  return t.file ? `url("${wp(t.id)}")` : "linear-gradient(160deg,#07101c,#020711 72%)";
}
function En(e) {
  return e && typeof e == "object" && "message" in e ? String(e.message || "Unknown error") : String(e);
}
function Wf(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
var tS = class {
  storage;
  onExit;
  bootLog;
  mode;
  version;
  registry;
  installer;
  accountService;
  #t = /* @__PURE__ */ Z(!1);
  get ready() {
    return l(this.#t);
  }
  set ready(e) {
    _(this.#t, e, !0);
  }
  #r = /* @__PURE__ */ Z($e(cc()));
  get prefs() {
    return l(this.#r);
  }
  set prefs(e) {
    _(this.#r, e, !0);
  }
  #e = /* @__PURE__ */ Z($e(iu.slice()));
  get apps() {
    return l(this.#e);
  }
  set apps(e) {
    _(this.#e, e, !0);
  }
  #a = /* @__PURE__ */ Z($e([]));
  get accounts() {
    return l(this.#a);
  }
  set accounts(e) {
    _(this.#a, e, !0);
  }
  #i = /* @__PURE__ */ Z(null);
  get activeAccountId() {
    return l(this.#i);
  }
  set activeAccountId(e) {
    _(this.#i, e, !0);
  }
  #s = /* @__PURE__ */ Z(!1);
  get signedIn() {
    return l(this.#s);
  }
  set signedIn(e) {
    _(this.#s, e, !0);
  }
  #n = /* @__PURE__ */ Z(!1);
  get startupLock() {
    return l(this.#n);
  }
  set startupLock(e) {
    _(this.#n, e, !0);
  }
  #o = /* @__PURE__ */ Z(!1);
  get signInRequired() {
    return l(this.#o);
  }
  set signInRequired(e) {
    _(this.#o, e, !0);
  }
  #l = /* @__PURE__ */ Z(!1);
  get signInPromptOpen() {
    return l(this.#l);
  }
  set signInPromptOpen(e) {
    _(this.#l, e, !0);
  }
  #h = /* @__PURE__ */ Z($e([]));
  get windows() {
    return l(this.#h);
  }
  set windows(e) {
    _(this.#h, e, !0);
  }
  #f = /* @__PURE__ */ Z(null);
  get focusedId() {
    return l(this.#f);
  }
  set focusedId(e) {
    _(this.#f, e, !0);
  }
  #w = /* @__PURE__ */ Z($e([]));
  get files() {
    return l(this.#w);
  }
  set files(e) {
    _(this.#w, e, !0);
  }
  #d = /* @__PURE__ */ Z($e({}));
  get iconPositions() {
    return l(this.#d);
  }
  set iconPositions(e) {
    _(this.#d, e, !0);
  }
  #m = /* @__PURE__ */ Z($e([]));
  get desktopVfsItems() {
    return l(this.#m);
  }
  set desktopVfsItems(e) {
    _(this.#m, e, !0);
  }
  #c = /* @__PURE__ */ Z(null);
  get desktopFileView() {
    return l(this.#c);
  }
  set desktopFileView(e) {
    _(this.#c, e, !0);
  }
  #b = /* @__PURE__ */ Z(null);
  get editorRequest() {
    return l(this.#b);
  }
  set editorRequest(e) {
    _(this.#b, e, !0);
  }
  #v = /* @__PURE__ */ Z(null);
  get filesOpenRequest() {
    return l(this.#v);
  }
  set filesOpenRequest(e) {
    _(this.#v, e, !0);
  }
  #p = /* @__PURE__ */ Z(0);
  get systemFilesVersion() {
    return l(this.#p);
  }
  set systemFilesVersion(e) {
    _(this.#p, e, !0);
  }
  #_ = /* @__PURE__ */ Z(!1);
  get launcherOpen() {
    return l(this.#_);
  }
  set launcherOpen(e) {
    _(this.#_, e, !0);
  }
  #S = /* @__PURE__ */ Z("Favorites");
  get launcherCategory() {
    return l(this.#S);
  }
  set launcherCategory(e) {
    _(this.#S, e, !0);
  }
  #x = /* @__PURE__ */ Z("");
  get launcherQuery() {
    return l(this.#x);
  }
  set launcherQuery(e) {
    _(this.#x, e, !0);
  }
  #y = /* @__PURE__ */ Z(!1);
  get quickOpen() {
    return l(this.#y);
  }
  set quickOpen(e) {
    _(this.#y, e, !0);
  }
  #u = /* @__PURE__ */ Z(!1);
  get dateOpen() {
    return l(this.#u);
  }
  set dateOpen(e) {
    _(this.#u, e, !0);
  }
  #E = /* @__PURE__ */ Z($e({
    open: !1,
    x: 0,
    y: 0
  }));
  get contextMenu() {
    return l(this.#E);
  }
  set contextMenu(e) {
    _(this.#E, e, !0);
  }
  #A = /* @__PURE__ */ Z($e({
    visible: !1,
    reason: "signin",
    ask: !1,
    error: "",
    hint: "",
    attempts: 0,
    busy: !1
  }));
  get lock() {
    return l(this.#A);
  }
  set lock(e) {
    _(this.#A, e, !0);
  }
  #k = /* @__PURE__ */ Z(null);
  get installPrompt() {
    return l(this.#k);
  }
  set installPrompt(e) {
    _(this.#k, e, !0);
  }
  #I = /* @__PURE__ */ Z(null);
  get confirmPrompt() {
    return l(this.#I);
  }
  set confirmPrompt(e) {
    _(this.#I, e, !0);
  }
  #T = /* @__PURE__ */ Z($e([]));
  get notifications() {
    return l(this.#T);
  }
  set notifications(e) {
    _(this.#T, e, !0);
  }
  #g = /* @__PURE__ */ Z($e({
    message: "",
    visible: !1,
    tone: "info"
  }));
  get toast() {
    return l(this.#g);
  }
  set toast(e) {
    _(this.#g, e, !0);
  }
  #O = /* @__PURE__ */ Z($e({
    time: "",
    date: ""
  }));
  get clock() {
    return l(this.#O);
  }
  set clock(e) {
    _(this.#O, e, !0);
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
    }), this.bootLog = Array.isArray(e.bootLog) ? e.bootLog : [], this.mode = String(e.mode || "javascript"), this.version = String(e.version || "2.0.0"), this.registry = new d1(this.storage), this.installer = new f1(this.registry, this.storage), this.accountService = new Fg(this.storage);
    const t = Q1(e.initialState?.prefs);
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
      }, this.startupLock = !1)), this.storage?.opfsAvailable === !1 && console.info("[HummingOS] OPFS is not available. Application packages use IndexedDB storage."), this.startAutoLock(), await Yn(this), await this.refreshDesktopItems(), this.ready = !0;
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
    for (const a of String(t || "").split(/\r?\n/)) {
      const o = /^\s*(?:Exec|App|Application|Id|Target)\s*=\s*(.+?)\s*$/i.exec(a);
      o && o[1] && !r && (r = o[1]);
      const c = /^\s*Name\s*=\s*(.+?)\s*$/i.exec(a);
      c && c[1] && !n && (n = c[1]);
    }
    !r && t && (r = String(t).trim().split(/\r?\n/)[0] || "");
    const i = e.replace(/\.desktop$/i, ""), s = this.resolveDesktopShortcutApp(r) || this.resolveDesktopShortcutApp(i);
    return s ? {
      app: s,
      label: n ? n.slice(0, 48) : s.name
    } : null;
  }
  async refreshDesktopItems() {
    const e = ++this.desktopRefreshSerial, t = await dp(this, X1);
    if (e !== this.desktopRefreshSerial) return;
    const r = [], n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
    for (const s of t) {
      if (s.kind !== "file" || !s.name || s.name.startsWith(".") || i.has(s.path)) continue;
      i.add(s.path);
      const a = s.source === "terminal" ? "terminal" : "vfs";
      if (/\.desktop$/i.test(s.name)) {
        let o;
        try {
          o = await es(this, s);
        } catch {
        }
        const c = this.resolveDesktopShortcut(s.name, o);
        if (c) {
          if (su.includes(c.app.id) || n.has(c.app.id)) continue;
          n.add(c.app.id), r.push({
            id: "desk:app:" + s.path,
            kind: "app",
            name: c.label,
            path: s.path,
            source: a,
            appId: c.app.id
          });
          continue;
        }
      }
      r.push({
        id: "desk:file:" + s.path,
        kind: "file",
        name: s.name,
        path: s.path,
        source: a,
        ...s.size ? { size: s.size } : {}
      });
    }
    e === this.desktopRefreshSerial && (r.sort((s, a) => s.name.localeCompare(a.name)), this.desktopVfsItems = r);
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
      return await es(this, {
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
        const i = await ko(this, r);
        await this.promptInstallHmng(new Uint8Array(await i.arrayBuffer()), e.name);
      } catch (i) {
        this.showToast("Could not install " + e.name + ": " + En(i), "error");
      }
      return;
    }
    if (/\.html?$/i.test(t)) {
      const i = await this.readDesktopText(e);
      if (i === null) {
        this.showToast("Could not open " + e.name, "error");
        return;
      }
      const s = {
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
      this.virtualApps.set(s.id, s), this.openApp(s.id);
      return;
    }
    if (/\.(png|jpe?g|gif|webp|bmp|avif|ico|svg)$/i.test(t)) {
      const i = e.path.includes("/") && e.path.slice(0, e.path.lastIndexOf("/")) || "/", s = i.startsWith("/") ? i : "/" + i;
      this.openFilesAt(s, e.name);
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
      mime: it(e.name),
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
      taskbarDefaultsRevision: 2,
      taskbarMode: this.prefs.taskbarMode,
      taskbarLiquidGlass: this.prefs.taskbarLiquidGlass,
      taskbarShowSeconds: this.prefs.taskbarShowSeconds,
      taskbarIconSize: this.prefs.taskbarIconSize,
      accentColor: this.prefs.accentColor,
      fontScale: this.prefs.fontScale,
      zoomLevel: this.prefs.zoomLevel,
      hummingbirdIcons: this.prefs.hummingbirdIcons,
      monochromeIcons: this.prefs.monochromeIcons,
      appCornerRadius: this.prefs.appCornerRadius,
      appCornerRevision: 3,
      appIconRadius: this.prefs.appIconRadius,
      appIconRevision: 2,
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
    const t = vp.includes(Number(e)) ? Number(e) : 100;
    if (t === this.prefs.zoomLevel) return;
    const r = this.viewportWidth, n = this.viewportHeight;
    this.prefs.zoomLevel = t, this.fitWindows({
      oldWidth: r,
      oldHeight: n
    }), this.savePrefs();
  }
  fitWindows(e) {
    const t = this.viewportWidth, r = this.viewportHeight, n = e ? t / e.oldWidth : 1, i = e ? r / e.oldHeight : 1, s = Math.max(260, t - 8), a = Math.max(200, r - 50), o = (c) => {
      c.width = Math.max(260, Math.min(s, c.width)), c.height = Math.max(200, Math.min(a, c.height)), c.left = Math.max(4, Math.min(Math.max(4, t - c.width - 4), c.left)), c.top = Math.max(30, Math.min(Math.max(30, r - 48 - c.height), c.top));
    };
    for (const c of this.windows)
      c.maximized || (e && (c.left *= n, c.top *= i, c.width *= n, c.height *= i), o(c), c.restore && (e && (c.restore.left *= n, c.restore.top *= i, c.restore.width *= n, c.restore.height *= i), o(c.restore)));
  }
  resetPrefs() {
    const e = this.prefs.userName, t = this.activeAccountId, r = this.viewportWidth, n = this.viewportHeight;
    this.prefs = {
      ...cc(),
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
    this.prefs.wallpaper = Wo(e).id, this.savePrefs();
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
  openApp(e) {
    if (this.lock.visible) return;
    if (this.startupSignInRequired) {
      this.showToast("Sign in to use HummingOS");
      return;
    }
    const t = e === "computer" ? "files" : e === "appwriter" ? "appstudio" : e, r = this.windows.find((p) => p.appId === t);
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
    const i = this.viewportWidth, s = this.viewportHeight, a = Math.max(300, i - 28), o = Math.max(220, s - 100), c = Math.min(n.window.width || 760, a), u = Math.min(n.window.height || 540, o), f = this.windows.length % 5 * 14, d = Math.max(44, Math.min(s - u - 65, (s - u - 44) / 2 + 34 + f)), h = {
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
    this.windows = [...this.windows, h], this.focusedId = h.id, this.ensureBuiltinStyles(n);
  }
  ensureBuiltinStyles(e) {
    if (e.runtime !== "builtin" || !e.component) return Promise.resolve();
    const t = J1[e.component];
    if (!t) return Promise.resolve();
    const r = "hummingos-app-style-" + e.component;
    if (document.getElementById(r)) return Promise.resolve();
    const n = this.stylePromises.get(r);
    if (n) return n;
    const i = (async () => {
      try {
        const s = await fetch(`./assets/apps/${t}/index.html?v=${encodeURIComponent(this.version)}`, { cache: "no-cache" });
        if (!s.ok) return;
        const a = await s.text(), o = new DOMParser().parseFromString(a, "text/html"), c = Array.from(o.querySelectorAll("style")).map((f) => f.textContent || "").join(`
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
    r.length === n.length && r.every((i, s) => n[s] === i) || (this.prefs.pinnedAppIds = r, t && this.savePrefs());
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
    const s = this.accountService.findByName(i);
    if (s && this.accountService.hasPassword(s)) {
      await this.signInAccount(s.id, t);
      return;
    }
    if (!t) {
      this.lock.error = s ? "Create a password for this account to sign in." : "Enter a password.";
      return;
    }
    if (t !== r) {
      this.lock.error = "The passwords do not match.";
      return;
    }
    this.lock.busy = !0;
    try {
      const a = s || await this.accountService.ensure(i), o = await this.accountService.setPassword(a.id, t, n);
      this.accounts = this.accountService.list(), this.activeAccountId = o.id, this.prefs.userName = o.name, this.prefs.activeAccountId = o.id, this.savePrefs(), this.finishSignIn(o);
    } catch (a) {
      this.lock.error = En(a);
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
    const r = await jg(t);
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
      return this.showToast("Could not import HTML app: " + En(r), "error"), null;
    }
  }
  async promptInstallHmng(e, t = "application.hmng") {
    try {
      const r = await this.installer.inspectHmng(e), n = r.manifest, i = !!r.existing, s = i ? r.updateAddsPermissions : n.permissions;
      if (!s.length) {
        const a = i ? r.existing?.grantedPermissions || [] : n.permissions, o = await this.installer.installHmng(e, {
          permissions: a,
          fileName: t
        });
        return await this.refreshApps(), this.showToast((i ? "Updated " : "Installed ") + o.name), {
          installed: !0,
          id: o.id,
          name: o.name
        };
      }
      return await new Promise((a) => {
        this.installPrompt = {
          manifest: n,
          inspection: r,
          bytes: e,
          fileName: t,
          requested: n.permissions,
          selected: s.slice(),
          updating: i,
          resolve: a
        };
      });
    } catch (r) {
      const n = En(r);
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
        const r = En(t);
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
      this.showToast(En(r), "error");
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
        this.showToast(En(r), "error");
      }
  }
  async verifyPackage(e) {
    try {
      const t = await wi(e);
      return {
        ok: !0,
        message: t.manifest.name + " " + t.manifest.version + " is a valid HMNG package."
      };
    } catch (t) {
      return {
        ok: !1,
        message: En(t)
      };
    }
  }
  createHostBridge(e, t, r) {
    return h1({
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
          const a = await (await n.getCachedAsset("assets/platform/react.js", this.version)).text();
          if (a) return "data:text/javascript;charset=utf-8;base64," + Wf(new TextEncoder().encode(a));
        } catch {
        }
        const i = await fetch(`./assets/platform/react.js?v=${encodeURIComponent(this.version)}`, { cache: "force-cache" });
        if (!i.ok) throw new Error("HTTP " + i.status);
        const s = await i.text();
        return "data:text/javascript;charset=utf-8;base64," + Wf(new TextEncoder().encode(s));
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
      return localStorage.setItem(e, JSON.stringify(t)), e === Y1 && this.refreshDesktopItems(), !0;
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
}, fu = /* @__PURE__ */ new Map();
function rS(e, t) {
  fu.set(e, t);
}
function nS(e) {
  fu.delete(e);
}
function xl(e) {
  return e ? fu.get(e) : void 0;
}
var iS = /* @__PURE__ */ W('<header class="os-topbar"><div class="os-top-left"><div class="os-brand"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/><span>HummingOS</span></div> <button class="os-top-button">Activities</button> <span class="os-top-separator"></span> <span class="os-workspace-label">Desktop</span></div> <div class="os-top-right"><button class="os-top-button os-status"><span>◖◗</span> <span> </span></button> <button class="os-clock" aria-label="Quick settings and clock"><strong> </strong> <small> </small></button></div></header>');
function sS(e, t) {
  mt(t, !0);
  var r = iS(), n = I(r), i = g(I(n), 2);
  tn(4), x(n);
  var s = g(n, 2), a = I(s), o = g(I(a), 2), c = L(o, !0);
  x(a);
  var u = g(a, 2), f = I(u), d = L(f, !0), h = g(f, 2), p = L(h, !0);
  x(u), x(s), x(r), V(() => {
    F(c, t.controller.networkInfo.protocol), F(d, t.controller.clock.time), F(p, t.controller.clock.date);
  }), z("click", i, () => t.controller.toggleLauncher()), z("click", a, () => t.controller.requestSignIn()), z("click", u, () => t.controller.toggleQuick()), C(e, r), vt();
}
Ht(["click"]);
var aS = /* @__PURE__ */ W('<img class="os-app-icon-img" alt="" draggable="false"/>');
function Ii(e, t) {
  mt(t, !0);
  let r = kn(t, "hummingbird", 3, !1), n = /* @__PURE__ */ Z(!1);
  const i = /* @__PURE__ */ be(() => (r() && !l(n) ? bo(t.app, !0) : "") || bo(t.app, !1) || ip(t.app));
  Zt(() => {
    r() || _(n, !1);
  });
  function s() {
    r() && !l(n) && _(n, !0);
  }
  var a = Nr(), o = Mt(a), c = (u) => {
    var f = aS();
    V(() => X(f, "src", l(i))), Yt("error", f, s), Gs(f), C(u, f);
  };
  fe(o, (u) => {
    l(i) && u(c);
  }), C(e, a), vt();
}
function Uo() {
  const e = document.querySelector("#os-workspace");
  return e ? {
    width: e.clientWidth,
    height: e.clientHeight
  } : {
    width: window.innerWidth,
    height: Math.max(200, window.innerHeight - 44)
  };
}
function bi(e, t, r = 64, n = 70) {
  const i = Uo(), s = 4, a = Math.max(s, i.width - r - s), o = Math.max(s, i.height - n - s);
  return {
    x: Math.round(Math.max(s, Math.min(a, e))),
    y: Math.round(Math.max(s, Math.min(o, t)))
  };
}
function bp(e, t) {
  const r = Uo(), n = 64, i = 70, s = Math.max(1, Math.floor((r.width - 28 + 8) / 72)), a = Math.max(1, Math.floor((r.height - 28 + 8) / 78)), o = {};
  return e.forEach((c, u) => {
    let f = 14, d = 14;
    t === "right" ? (f = r.width - 14 - n - Math.floor(u / a) * 72, d = 14 + u % a * 78) : t === "left" ? (f = 14 + Math.floor(u / a) * 72, d = 14 + u % a * 78) : (f = 14 + u % s * 72, d = 14 + Math.floor(u / s) * 78), o[c] = bi(f, d, n, i);
  }), o;
}
function oS(e, t) {
  const r = {}, n = [], i = [];
  for (const d of e) {
    const h = t?.[d];
    if (h && Number.isFinite(Number(h.x)) && Number.isFinite(Number(h.y))) {
      const p = bi(Number(h.x), Number(h.y));
      r[d] = p, n.push(p);
    } else i.push(d);
  }
  if (!Object.keys(r).length) return bp(e, "left");
  if (!i.length) return r;
  const s = Uo(), a = 72, o = 78, c = Math.max(1, Math.floor((s.width - 28 + 8) / a)), u = Math.max(1, Math.floor((s.height - 28 + 8) / o)), f = (d, h) => n.some((p) => Math.abs(p.x - d) < 64 * 0.7 && Math.abs(p.y - h) < 70 * 0.7);
  for (const d of i) {
    let h = null;
    for (let w = 0; w < 3 && !h; w++) for (let v = 0; v < c * u; v++) {
      let y = 0, k = 0;
      w === 0 ? (y = Math.floor(v / u), k = v % u) : w === 1 ? (k = Math.floor(v / c), y = v % c) : (y = (Math.floor(v / u) + 1) % c, k = v % u);
      const b = 14 + y * a, A = 14 + k * o;
      if (!(b + 64 > s.width || A + 70 > s.height) && !f(b, A)) {
        h = {
          x: b,
          y: A
        };
        break;
      }
    }
    const p = h || bi(14 + c * a, 14), m = bi(p.x, p.y);
    r[d] = m, n.push(m);
  }
  return r;
}
var lS = /* @__PURE__ */ W('<button><span class="os-app-icon"><!></span> <small> </small></button>'), cS = /* @__PURE__ */ W('<img class="os-desktop-file-image" alt="" draggable="false"/>'), uS = /* @__PURE__ */ W('<button><span class="os-app-icon os-desktop-vfs-icon"><!></span> <small> </small></button>'), fS = /* @__PURE__ */ W('<div class="os-desktop-icons"><!> <!></div>');
function dS(e, t) {
  mt(t, !0);
  const r = /* @__PURE__ */ be(() => t.controller.desktopIconIds);
  let n = /* @__PURE__ */ Z(null), i = /* @__PURE__ */ Z($e({})), s = /* @__PURE__ */ Z(null), a = null, o = null, c;
  function u(b, A) {
    return l(r).every((S) => b[S] && A[S] && b[S].x === A[S].x && b[S].y === A[S].y);
  }
  Zt(() => {
    const b = oS(l(r), t.controller.iconPositions);
    u(b, Vn(() => l(i))) || _(i, b, !0);
  }), Zt(() => {
    t.controller.prefs.zoomLevel, requestAnimationFrame(() => {
      l(s) || w();
    });
  });
  function f(b) {
    _(i, b, !0), t.controller.saveIconPositions(b);
  }
  function d(b, A) {
    if (b.button !== 0) return;
    b.stopPropagation();
    const S = l(i)[A] || {
      x: 16,
      y: 16
    };
    _(s, {
      id: A,
      pointerId: b.pointerId,
      startX: b.clientX,
      startY: b.clientY,
      originX: S.x,
      originY: S.y,
      moved: !1
    }, !0), _(n, A, !0);
    try {
      b.currentTarget.setPointerCapture(b.pointerId);
    } catch {
    }
  }
  function h(b) {
    if (!l(s) || b.pointerId !== l(s).pointerId) return;
    const A = t.controller.uiScale || 1, S = (b.clientX - l(s).startX) / A, O = (b.clientY - l(s).startY) / A;
    if (!l(s).moved && Math.hypot(S, O) < 5) return;
    l(s).moved || _(s, {
      ...l(s),
      moved: !0
    }, !0), b.preventDefault();
    const T = bi(l(s).originX + S, l(s).originY + O, 64, 70);
    _(i, {
      ...l(i),
      [l(s).id]: T
    }, !0);
  }
  function p(b) {
    if (!l(s) || b.pointerId !== l(s).pointerId) return;
    const A = l(s);
    _(s, null), _(n, null);
    try {
      b.currentTarget.releasePointerCapture(b.pointerId);
    } catch {
    }
    A.moved && (f({ ...l(i) }), a = A.id, o && clearTimeout(o), o = setTimeout(() => {
      a = null;
    }, 450));
  }
  function m(b, A, S = !1) {
    if (a === A) {
      b.preventDefault(), b.stopPropagation(), a = null, o && (clearTimeout(o), o = null);
      return;
    }
    if (S) {
      const O = t.controller.desktopVfsItems.find((T) => T.id === A);
      O && t.controller.openDesktopItem(O);
      return;
    }
    t.controller.openApp(A);
  }
  function w() {
    const b = {};
    for (const A of l(r)) {
      const S = l(i)[A] || {
        x: 16,
        y: 16
      };
      b[A] = bi(S.x, S.y, 64, 70);
    }
    u(b, l(i)) || f(b);
  }
  ar(() => {
    window.addEventListener("resize", w);
  }), Ti(() => {
    window.removeEventListener("resize", w), o && clearTimeout(o);
  });
  var v = fS(), y = I(v);
  qe(y, 17, () => t.controller.desktopApps, (b) => b.id, (b, A) => {
    const S = /* @__PURE__ */ be(() => l(i)[l(A).id] || {
      x: 16,
      y: 16
    });
    var O = lS();
    let T;
    var $ = I(O), R = I($);
    Ii(R, {
      get app() {
        return l(A);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), x($);
    var j = g($, 2), B = L(j, !0);
    x(O), V(() => {
      T = Ue(O, 1, "os-desktop-icon", null, T, { dragging: l(n) === l(A).id }), X(O, "data-desktop-app", l(A).id), jn(O, `left:${l(S).x}px;top:${l(S).y}px`), X(O, "aria-label", l(A).name), X($, "data-app-icon", l(A).id), F(B, l(A).name);
    }), z("pointerdown", O, (le) => d(le, l(A).id)), z("pointermove", O, h), z("pointerup", O, p), Yt("pointercancel", O, p), Yt("dragstart", O, (le) => le.preventDefault()), z("click", O, (le) => m(le, l(A).id)), C(b, O);
  });
  var k = g(y, 2);
  qe(k, 17, () => t.controller.desktopVfsItems, (b) => b.id, (b, A) => {
    const S = /* @__PURE__ */ be(() => l(i)[l(A).id] || {
      x: 16,
      y: 16
    }), O = /* @__PURE__ */ be(() => l(A).kind === "app" ? t.controller.appFor(l(A).appId || "") : void 0);
    var T = uS();
    let $;
    var R = I(T), j = I(R), B = (ue) => {
      Ii(ue, {
        get app() {
          return l(O);
        },
        get hummingbird() {
          return t.controller.prefs.hummingbirdIcons;
        }
      });
    }, le = (ue) => {
      var ne = cS();
      V((Se) => X(ne, "src", Se), [() => di(l(A).name)]), C(ue, ne);
    };
    fe(j, (ue) => {
      l(O) ? ue(B) : ue(le, -1);
    }), x(R);
    var ae = g(R, 2), U = L(ae, !0);
    x(T), V(() => {
      $ = Ue(T, 1, "os-desktop-icon", null, $, { dragging: l(n) === l(A).id }), X(T, "data-desktop-file", l(A).path), X(T, "data-desktop-kind", l(A).kind), jn(T, `left:${l(S).x}px;top:${l(S).y}px`), X(T, "aria-label", l(A).name), X(R, "data-app-icon", l(A).kind === "app" ? l(A).appId : l(A).id), F(U, l(A).name);
    }), z("pointerdown", T, (ue) => d(ue, l(A).id)), z("pointermove", T, h), z("pointerup", T, p), Yt("pointercancel", T, p), Yt("dragstart", T, (ue) => ue.preventDefault()), z("click", T, (ue) => m(ue, l(A).id, !0)), C(b, T);
  }), x(v), et(v, (b) => c = b, () => c), C(e, v), vt();
}
Ht([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click"
]);
var hS = /* @__PURE__ */ W('<iframe class="hummingweb-app-frame" title="HummingWeb Browser" loading="eager" allow="fullscreen; autoplay; clipboard-read; clipboard-write"></iframe>');
function pS(e, t) {
  mt(t, !0);
  let r;
  const n = "hummingweb-theme-20261222-45";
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
  const s = {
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
  function a() {
    try {
      r?.contentWindow?.postMessage?.({
        type: "hummingos-theme",
        theme: t.controller.prefs.theme
      }, location.origin);
    } catch {
    }
  }
  function o(u) {
    if (u.source !== r?.contentWindow) return;
    const f = u.data;
    !f || typeof f != "object" || (f.type === "humming-extension-log" && console.debug("[HummingWeb extension]", f), f.type === "hummingos-theme-request" && a(), f.type === "hummingos-browser-focus" && t.controller.focusWindow(t.win.id), f.type === "hummingos-browser-close-window" && t.controller.closeWindow(t.win.id));
  }
  Zt(() => {
    t.controller.prefs.theme, a();
  }), ar(() => {
    rS(t.win.id, s), window.addEventListener("message", o);
  }), Ti(() => {
    nS(t.win.id), window.removeEventListener("message", o);
    try {
      r && (r.src = "about:blank");
    } catch {
    }
  });
  var c = hS();
  X(c, "src", `./assets/apps/HummingWeb/index.html?v=${n}`), et(c, (u) => r = u, () => r), Yt("load", c, a), Gs(c), C(e, c), vt();
}
var mS = /* @__PURE__ */ W('<span class="files-crumb-sep">›</span>'), vS = /* @__PURE__ */ W('<!> <button type="button" class="files-crumb"> </button>', 1), gS = /* @__PURE__ */ W('<button type="button" class="files-nav" data-files-up="" title="Up one folder">↑</button> <div class="files-pathbar" aria-label="Current folder"></div>', 1), wS = /* @__PURE__ */ W('<strong class="files-view-title"> </strong>'), bS = /* @__PURE__ */ W('<input class="files-filter" type="search" placeholder="Find in folder" aria-label="Find in folder"/> <button type="button" data-files-new-file="">+ File</button> <button type="button" data-files-new-folder="">+ Folder</button> <button type="button" data-files-import="">Import</button> <input type="file" multiple="" hidden=""/>', 1), _S = /* @__PURE__ */ W('<div class="files-create-bar"><span> <b> </b></span> <input data-files-create-input="" type="text"/> <button type="button" class="editor-save" data-files-create-confirm="">Create</button> <button type="button">Cancel</button></div>'), Ha = /* @__PURE__ */ W('<button type="button"><span class="files-nav-icon"><img alt="" draggable="false"/></span><span> </span></button>'), yS = /* @__PURE__ */ W('<div class="files-network" data-files-network=""><img class="files-network-icon" alt="" draggable="false"/> <h3> </h3> <dl><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Connection</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>Secure context</dt><dd> </dd></div></dl></div>'), kS = /* @__PURE__ */ W('<button type="button"><img class="files-recent-icon" alt="" draggable="false"/> <span><b> </b><small> </small></span></button>'), SS = /* @__PURE__ */ W('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>No recent locations yet</b></div>'), xS = /* @__PURE__ */ W('<div class="files-recent-locations"><!></div>'), AS = /* @__PURE__ */ W('<div class="files-empty"><span class="files-spinner"></span><b>Loading folders and files…</b></div>'), IS = /* @__PURE__ */ W('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>Could not list this folder.</b><small> </small></div>'), ES = /* @__PURE__ */ W('<button type="button"><span class="files-tile-icon"><img class="files-file-icon" alt="" draggable="false"/></span> <span class="files-tile-name"> </span></button>'), Uf = /* @__PURE__ */ W('<div class="files-grid"></div>'), TS = /* @__PURE__ */ W('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>Wastebin is empty</b></div>'), OS = /* @__PURE__ */ W('<img class="files-folder-icon" alt="" draggable="false"/>'), PS = /* @__PURE__ */ W('<img class="files-thumb" alt="" draggable="false"/>'), MS = /* @__PURE__ */ W('<img class="files-file-icon" alt="" draggable="false"/>'), NS = /* @__PURE__ */ W('<button type="button"><span class="files-tile-icon"><!></span> <span class="files-tile-name"> </span></button>'), zS = /* @__PURE__ */ W('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/> <b> </b></div>'), CS = /* @__PURE__ */ W('<img class="files-detail-folder" alt="" draggable="false"/>'), DS = /* @__PURE__ */ W('<img class="files-detail-image"/>'), LS = /* @__PURE__ */ W('<small class="files-detail-note">Image preview is not available.</small>'), RS = /* @__PURE__ */ W('<img class="files-detail-file" alt="" draggable="false"/> <!>', 1), FS = /* @__PURE__ */ W("<div><dt>Size</dt><dd> </dd></div>"), $S = /* @__PURE__ */ W("<div><dt>Modified</dt><dd> </dd></div>"), HS = /* @__PURE__ */ W('<button type="button" data-files-download="">Download</button>'), jS = /* @__PURE__ */ W('<div class="files-detail-preview"><!></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Type</dt><dd> </dd></div> <!> <div><dt>Storage</dt><dd> </dd></div> <!></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-files-open=""> </button> <!> <button type="button" class="danger" data-files-delete="">Delete</button></div>', 1), BS = /* @__PURE__ */ W('<div class="files-detail-preview"><img class="files-detail-file" alt="" draggable="false"/></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Deleted</dt><dd> </dd></div> <div><dt>Size</dt><dd> </dd></div></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-trash-restore="">Restore</button> <button type="button" class="danger" data-trash-delete="">Delete forever</button></div>', 1), WS = /* @__PURE__ */ W('<div class="files-details-placeholder"><b>Details</b></div>'), US = /* @__PURE__ */ W('<div class="files-viewer-backdrop" role="presentation"><section class="files-viewer" role="dialog" aria-modal="true"><header><b> </b> <button type="button" data-files-viewer-close="">Close</button></header> <div class="files-viewer-body"><img/></div> <footer><small> </small> <button type="button" data-files-viewer-download="">Download</button></footer></section></div>'), ZS = /* @__PURE__ */ W('<div class="files-app files-browser"><div class="files-toolbar"><div class="files-breadcrumb"><button type="button" class="files-nav" data-files-back="" title="Back">‹</button> <button type="button" class="files-nav" data-files-forward="" title="Forward">›</button> <!></div> <div class="files-toolbar-actions"><!> <button type="button" class="files-icon-button" data-files-refresh="" title="Refresh">⟳</button> <button type="button" class="files-icon-button" data-files-open-files-home="" title="Home">⌂</button></div></div> <!> <div class="files-content files-dolphin"><aside class="files-sidebar"><b>Places</b> <!> <button type="button" data-files-place="trash"><span class="files-nav-icon"><img alt="" draggable="false"/></span><span> </span></button> <b>Remote</b> <!> <b>Recent</b> <!> <b>Devices</b> <!> <div class="files-sidebar-foot"><small>Storage</small> <em> </em></div></aside> <section class="files-main"><div class="files-stage"><!></div> <div data-files-details=""><!></div></section></div> <div class="files-foot"><span><!></span> <span> </span></div> <!></div>');
function qS(e, t) {
  mt(t, !0);
  const r = "./assets/apps/Files/img/", n = {
    [ct]: "home.png",
    [ct + "/Desktop"]: "desktop.png",
    [ct + "/Documents"]: "documents.png",
    [ct + "/Downloads"]: "downloads.png",
    [ct + "/Music"]: "music.png",
    [ct + "/Pictures"]: "pictures.png",
    [ct + "/Videos"]: "videos.png"
  };
  function i(E) {
    return r + (n[Ye(E || "/home/hummingbird")] || "folder.png");
  }
  function s(E) {
    return r + E + ".png";
  }
  const a = [
    {
      id: "home",
      label: "Home",
      icon: "home",
      image: i(ct),
      path: ct
    },
    {
      id: "desktop",
      label: "Desktop",
      icon: "desktop",
      image: i(ct + "/Desktop"),
      path: ct + "/Desktop"
    },
    {
      id: "documents",
      label: "Documents",
      icon: "documents",
      image: i(ct + "/Documents"),
      path: ct + "/Documents"
    },
    {
      id: "downloads",
      label: "Downloads",
      icon: "downloads",
      image: i(ct + "/Downloads"),
      path: ct + "/Downloads"
    },
    {
      id: "music",
      label: "Music",
      icon: "music",
      image: i(ct + "/Music"),
      path: ct + "/Music"
    },
    {
      id: "pictures",
      label: "Pictures",
      icon: "pictures",
      image: i(ct + "/Pictures"),
      path: ct + "/Pictures"
    },
    {
      id: "videos",
      label: "Videos",
      icon: "videos",
      image: i(ct + "/Videos"),
      path: ct + "/Videos"
    }
  ], o = [{
    id: "network",
    label: "Network",
    icon: "network",
    image: s("network"),
    special: "network"
  }], c = [{
    id: "recent-files",
    label: "Recent Files",
    icon: "recent-files",
    image: s("recent-files"),
    special: "recent-files"
  }, {
    id: "recent-locations",
    label: "Recent Locations",
    icon: "recent-locations",
    image: s("recent-locations"),
    special: "recent-locations"
  }];
  let u = /* @__PURE__ */ Z($e(ct)), f = /* @__PURE__ */ Z(""), d = /* @__PURE__ */ Z("home"), h = /* @__PURE__ */ Z($e([])), p = /* @__PURE__ */ Z($e([])), m = /* @__PURE__ */ Z($e([])), w = /* @__PURE__ */ Z(!1), v = /* @__PURE__ */ Z(""), y = /* @__PURE__ */ Z(""), k = /* @__PURE__ */ Z(null), b = /* @__PURE__ */ Z($e({})), A = /* @__PURE__ */ Z($e({})), S = /* @__PURE__ */ Z(null), O = /* @__PURE__ */ Z(null), T = /* @__PURE__ */ Z($e([ct])), $ = /* @__PURE__ */ Z(0), R = /* @__PURE__ */ Z(""), j = /* @__PURE__ */ Z(""), B = /* @__PURE__ */ Z(void 0), le = /* @__PURE__ */ Z(void 0), ae = 0, U = 0, ue = [], ne = 0, Se = 0, Ie = {
    key: "",
    time: 0
  }, Ne = !1;
  const q = /* @__PURE__ */ be(() => l(h).find((E) => E.key === l(k)) || null), K = /* @__PURE__ */ be(() => l(p).find((E) => "trash:" + E.id === l(k)) || null), ie = /* @__PURE__ */ be(() => l(y).trim() ? l(h).filter((E) => E.name.toLowerCase().includes(l(y).trim().toLowerCase())) : l(h)), oe = /* @__PURE__ */ be(() => l($) > 0), Te = /* @__PURE__ */ be(() => l($) < l(T).length - 1), ce = /* @__PURE__ */ be(() => l(f) === ""), xe = /* @__PURE__ */ be(() => Je(l(u), l(f))), Oe = /* @__PURE__ */ be(() => t.controller.networkInfo), Le = /* @__PURE__ */ be(() => [
    {
      id: "drive",
      label: "Internal Drive (" + (Number(t.controller.prefs.virtualDiskGb) || 10) + " GiB)",
      icon: "drive",
      image: s("drive"),
      path: "/"
    },
    {
      id: "workspace",
      label: "Workspace",
      icon: "workspace",
      image: i(_o),
      path: _o
    },
    {
      id: "root",
      label: "Root file system",
      icon: "root",
      image: s("root"),
      path: "/"
    }
  ]), Ve = /* @__PURE__ */ be(() => {
    const E = Ye(l(u)).split("/").filter(Boolean), M = [{
      label: "/",
      path: "/"
    }];
    let H = "";
    for (const te of E)
      H += "/" + te, M.push({
        label: te,
        path: H
      });
    return M;
  });
  function Je(E, M) {
    if (M === "network") return "Network";
    if (M === "recent-files") return "Recent Files";
    if (M === "recent-locations") return "Recent Locations";
    if (M === "trash") return "Wastebin";
    const H = Ye(E);
    if (H === "/home/hummingbird") return "Home";
    const te = a.find((pe) => pe.path === H);
    return te ? te.label : H === "/home/hummingbird/Workspace" ? "Workspace" : H === "/" ? "Root file system" : H;
  }
  function st(E) {
    const M = Ye(E);
    return [...a, ...l(Le)].find((H) => H.path === M)?.id || "";
  }
  function Ee() {
    for (const E of ue) try {
      URL.revokeObjectURL(E);
    } catch {
    }
    ue = [];
  }
  function Re() {
    U += 1, Ee(), _(b, {}, !0), _(A, {}, !0), _(S, null), _(O, null);
  }
  async function ut(E) {
    try {
      if (E.source === "terminal") {
        const pe = await es(t.controller, E);
        if (pe.startsWith("data:image/")) return pe;
        const me = new Blob([pe], { type: it(E.name) || "image/svg+xml" });
        if (me.size > 8388608) return null;
        const we = URL.createObjectURL(me);
        return ue.push(we), we;
      }
      const M = await ko(t.controller, E);
      if (M.size > 8388608) return null;
      const H = M.type ? M : new Blob([M], { type: it(E.name) || "application/octet-stream" }), te = URL.createObjectURL(H);
      return ue.push(te), te;
    } catch {
      return null;
    }
  }
  function gt(E) {
    if (_(A, {
      ...l(A),
      [E]: !0
    }, !0), l(b)[E]) {
      const M = { ...l(b) };
      try {
        URL.revokeObjectURL(M[E]);
      } catch {
      }
      delete M[E], _(b, M, !0);
    }
    l(q)?.key === E && _(S, null), l(O)?.entry.key === E && (_(O, null), t.controller.showToast("Could not show that image.", "error"));
  }
  async function Ke(E) {
    if (E.kind !== "file" || !Ur(E)) return null;
    if (l(b)[E.key] && !l(A)[E.key]) return l(b)[E.key];
    if (l(A)[E.key]) return null;
    if ((E.size || 0) > 8388608)
      return _(A, {
        ...l(A),
        [E.key]: !0
      }, !0), null;
    const M = await ut(E);
    return Ne ? null : M ? (_(b, {
      ...l(b),
      [E.key]: M
    }, !0), M) : (_(A, {
      ...l(A),
      [E.key]: !0
    }, !0), null);
  }
  async function de(E) {
    const M = l(h).filter((H) => H.kind === "file" && Ur(H));
    for (const H of M) {
      if (E !== ae) return;
      await Ke(H);
    }
  }
  async function N(E) {
    const M = ++ae;
    Re(), _(w, !0), _(v, ""), E || _(k, null);
    try {
      if (l(f) === "trash")
        _(p, da(t.controller), !0), _(h, [], !0);
      else if (l(f) === "recent-locations")
        _(m, lc(t.controller), !0), _(h, [], !0);
      else if (l(f) === "recent-files")
        _(h, await Z1(t.controller), !0), _(p, [], !0);
      else if (l(f) === "network")
        _(h, [], !0), _(p, [], !0);
      else {
        const H = await dp(t.controller, l(u));
        if (M !== ae) return;
        _(h, H, !0), _(p, [], !0);
      }
      _(p, da(t.controller), !0), _(m, lc(t.controller), !0);
    } catch (H) {
      if (M !== ae) return;
      _(v, H instanceof Error ? H.message : String(H), !0), _(h, [], !0);
    } finally {
      M === ae && _(w, !1);
    }
    if (M === ae) {
      if (E) {
        const H = l(h).find((te) => te.name === E);
        if (H && (_(k, H.key, !0), Ur(H))) {
          const te = await Ke(H);
          l(k) === H.key && _(S, te, !0);
        }
      } else if (l(k)) {
        const H = l(h).find((te) => te.key === l(k));
        H ? Ur(H) && _(S, await Ke(H), !0) : _(k, null);
      }
      de(M);
    }
  }
  async function J(E, M = {}) {
    const H = Ye(E);
    _(f, ""), _(u, H, !0), _(y, ""), _(R, ""), _(k, null), _(d, M.activeId !== void 0 ? M.activeId : st(H), !0), M.record !== !1 && (_(T, [...l(T).slice(0, l($) + 1), H], !0), _($, l(T).length - 1), U1(t.controller, H)), t.controller.setWindowTitle(t.win.id, "Files — " + Je(H, "")), await N(M.selectName);
  }
  async function Ae(E) {
    const M = l($) + E;
    M < 0 || M >= l(T).length || (_($, M), await J(l(T)[M], {
      record: !1,
      activeId: st(l(T)[M])
    }));
  }
  async function P() {
    l(u) !== "/" && await J(Zn(l(u)));
  }
  async function ee(E) {
    if (_(d, E.id, !0), E.special) {
      _(f, E.special, !0), _(k, null), _(y, ""), _(R, ""), t.controller.setWindowTitle(t.win.id, "Files — " + Je(l(u), E.special)), await N();
      return;
    }
    E.path && await J(E.path, { activeId: E.id });
  }
  async function ge(E) {
    if (_(k, E.key, !0), _(v, ""), Ur(E)) {
      const M = l(b)[E.key] || await Ke(E);
      l(k) === E.key && _(S, M || null, !0);
    } else _(S, null);
  }
  async function ye(E) {
    const M = Date.now(), H = Ie.key === E.key && M - Ie.time < 450;
    if (Ie = {
      key: H ? "" : E.key,
      time: M
    }, H) {
      await zt(E);
      return;
    }
    await ge(E);
  }
  async function Be(E) {
    const M = "trash:" + E.id, H = Date.now(), te = Ie.key === M && H - Ie.time < 450;
    if (Ie = {
      key: te ? "" : M,
      time: H
    }, te) {
      await tt(E);
      return;
    }
    _(k, M);
  }
  async function zt(E) {
    if (E.kind === "dir") {
      await J(E.path);
      return;
    }
    if (await ge(E), q1(E)) {
      t.controller.openTextEditor({
        name: E.name,
        path: E.path,
        source: E.source,
        workspaceId: E.workspaceId,
        mime: E.mime
      });
      return;
    }
    if (Ur(E)) {
      const M = l(b)[E.key] || await Ke(E);
      M ? _(O, {
        entry: E,
        url: M
      }, !0) : t.controller.showToast("Could not show that image.", "error");
      return;
    }
    t.controller.openTextEditor({
      name: E.name,
      path: E.path,
      source: E.source,
      workspaceId: E.workspaceId,
      mime: E.mime || it(E.name)
    });
  }
  function Gt(E) {
    l(ce) && (_(R, E, !0), _(j, E === "file" ? "untitled.txt" : "New folder", !0), requestAnimationFrame(() => {
      try {
        l(B)?.focus(), l(B)?.select();
      } catch {
      }
    }));
  }
  async function lr() {
    const E = l(j).trim();
    if (!E || E === "." || E === ".." || /[\\/]/.test(E)) {
      t.controller.showToast("Enter a valid name without slashes.", "error");
      return;
    }
    const M = yo(l(u), E), H = l(R);
    try {
      if (H === "folder")
        await F1(t.controller, M), _(R, ""), _(j, ""), await N(E), t.controller.showToast("Created folder " + E);
      else {
        const te = await pp(t.controller, M, "");
        _(R, ""), _(j, ""), await N(E), t.controller.openTextEditor({
          name: te.name,
          path: te.path,
          source: te.source,
          workspaceId: te.workspaceId,
          mime: te.mime
        });
      }
    } catch (te) {
      t.controller.showToast("Could not create " + E + ": " + (te instanceof Error ? te.message : String(te)), "error");
    }
  }
  function Lt() {
    _(R, ""), _(j, "");
  }
  async function ft(E) {
    const M = E.currentTarget, H = Array.from(M.files || []);
    if (!H.length) return;
    if (!l(ce)) {
      t.controller.showToast("Open a folder before importing files.", "error"), M.value = "";
      return;
    }
    let te = 0;
    for (const pe of H) try {
      const me = yo(l(u), pe.name);
      l(u) === "/home/hummingbird/Workspace" ? await t.controller.importWorkspaceFile(pe) : pe.type.startsWith("text/") || xi(pe.name) ? await Ai(t.controller, { path: me }, await pe.text()) : await hp(t.controller, me, pe), te += 1;
    } catch (me) {
      t.controller.showToast("Could not import " + pe.name + ": " + (me instanceof Error ? me.message : String(me)), "error");
    }
    M.value = "", te && (await N(), t.controller.showToast("Imported " + te + " file" + (te === 1 ? "" : "s")));
  }
  async function at(E) {
    try {
      const M = await ko(t.controller, E);
      t.controller.downloadBlob(E.name, M);
    } catch (M) {
      t.controller.showToast("Could not download " + E.name + ": " + (M instanceof Error ? M.message : String(M)), "error");
    }
  }
  async function Q(E) {
    const M = E.kind === "dir";
    if (await t.controller.confirm({
      title: "Delete " + E.name + "?",
      message: M ? "This folder and everything inside it will be removed." : "The file will be moved to the Wastebin when possible.",
      confirmLabel: "Delete",
      danger: !0
    }))
      try {
        let H = !1;
        M || (H = await j1(t.controller, E)), H || await mp(t.controller, E), l(k) === E.key && _(k, null), await N(), t.controller.showToast(H ? "Moved to Wastebin: " + E.name : "Deleted " + E.name);
      } catch (H) {
        t.controller.showToast("Could not delete " + E.name + ": " + (H instanceof Error ? H.message : String(H)), "error");
      }
  }
  async function ke() {
    if (l(q)) {
      await zt(l(q));
      return;
    }
    l(K) && await tt(l(K));
  }
  async function tt(E) {
    try {
      await B1(t.controller, E), _(k, null), await N(), t.controller.showToast("Restored " + E.name);
    } catch (M) {
      t.controller.showToast("Could not restore " + E.name + ": " + (M instanceof Error ? M.message : String(M)), "error");
    }
  }
  async function Ct(E) {
    await t.controller.confirm({
      title: "Delete " + E.name + " forever?",
      message: "This cannot be undone.",
      confirmLabel: "Delete forever",
      danger: !0
    }) && (await W1(t.controller, E), _(k, null), await N(), t.controller.showToast("Deleted " + E.name));
  }
  async function At(E) {
    const M = Ye(E.path || "/home/hummingbird");
    await J(M, {
      activeId: st(M),
      selectName: E.selectName
    });
  }
  ar(() => {
    ne = t.controller.systemFilesVersion;
    const E = t.controller.filesOpenRequest;
    E ? (Se = E.id, At(E)) : (t.controller.setWindowTitle(t.win.id, "Files — Home"), N());
  }), Zt(() => {
    const E = t.controller.systemFilesVersion;
    E !== ne && (ne = E, N(l(q)?.name));
  }), Zt(() => {
    const E = t.controller.filesOpenRequest;
    !E || E.id === Se || (Se = E.id, At(E));
  }), Ti(() => {
    Ne = !0, ae += 1, U += 1, Ee();
  });
  var rt = ZS(), jt = I(rt), Hr = I(jt), on = I(Hr), ln = g(on, 2), Xn = g(ln, 2), as = (E) => {
    var M = gS(), H = Mt(M), te = g(H, 2);
    qe(te, 23, () => l(Ve), (pe) => pe.path, (pe, me, we) => {
      var We = vS(), ze = Mt(We), Pe = (nt) => {
        var bt = mS();
        C(nt, bt);
      };
      fe(ze, (nt) => {
        l(we) > 0 && nt(Pe);
      });
      var Qe = g(ze, 2), It = L(Qe, !0);
      V(() => {
        X(Qe, "data-files-crumb", l(me).path), F(It, l(me).label);
      }), z("click", Qe, () => {
        J(l(me).path);
      }), C(pe, We);
    }), x(te), V(() => H.disabled = l(u) === "/"), z("click", H, () => {
      P();
    }), C(E, M);
  }, os = (E) => {
    var M = wS(), H = L(M, !0);
    V(() => F(H, l(xe))), C(E, M);
  };
  fe(Xn, (E) => {
    l(f) === "" ? E(as) : E(os, -1);
  }), x(Hr);
  var jr = g(Hr, 2), Oi = I(jr), ls = (E) => {
    var M = bS(), H = Mt(M);
    Ze(H);
    var te = g(H, 2), pe = g(te, 2), me = g(pe, 2), we = g(me, 2);
    et(we, (We) => _(le, We), () => l(le)), V(() => {
      te.disabled = !l(ce), pe.disabled = !l(ce), me.disabled = !l(ce);
    }), Xt(H, () => l(y), (We) => _(y, We)), z("click", te, () => Gt("file")), z("click", pe, () => Gt("folder")), z("click", me, () => l(le)?.click()), z("change", we, ft), C(E, M);
  };
  fe(Oi, (E) => {
    l(f) === "" && E(ls);
  });
  var Pi = g(Oi, 2), _a = g(Pi, 2);
  x(jr), x(jt);
  var Qn = g(jt, 2), cs = (E) => {
    var M = _S(), H = I(M), te = I(H), pe = g(te), me = L(pe, !0);
    x(H);
    var we = g(H, 2);
    Ze(we), et(we, (Pe) => _(B, Pe), () => l(B));
    var We = g(we, 2), ze = g(We, 2);
    x(M), V(() => {
      F(te, `${l(R) === "file" ? "New file in" : "New folder in"} `), F(me, l(u)), X(we, "aria-label", l(R) === "file" ? "New file name" : "New folder name");
    }), z("keydown", we, (Pe) => {
      Pe.key === "Enter" && (Pe.preventDefault(), lr()), Pe.key === "Escape" && Lt();
    }), Xt(we, () => l(j), (Pe) => _(j, Pe)), z("click", We, () => {
      lr();
    }), z("click", ze, Lt), C(E, M);
  };
  fe(Qn, (E) => {
    l(R) && l(ce) && E(cs);
  });
  var Ar = g(Qn, 2), ei = I(Ar), Mi = g(I(ei), 2);
  qe(Mi, 17, () => a, (E) => E.id, (E, M) => {
    var H = Ha(), te = I(H), pe = L(te), me = g(te), we = L(me, !0);
    x(H), V(() => {
      Ue(H, 1, Jt(l(d) === l(M).id ? "active" : "")), X(H, "data-files-place", l(M).id), X(pe, "src", l(M).image), F(we, l(M).label);
    }), z("click", H, () => {
      ee(l(M));
    }), C(E, H);
  });
  var cn = g(Mi, 2), Ni = I(cn), us = L(Ni), fs = g(Ni), ya = L(fs);
  x(cn);
  var ti = g(cn, 4);
  qe(ti, 17, () => o, (E) => E.id, (E, M) => {
    var H = Ha(), te = I(H), pe = L(te), me = g(te), we = L(me, !0);
    x(H), V(() => {
      Ue(H, 1, Jt(l(d) === l(M).id ? "active" : "")), X(H, "data-files-place", l(M).id), X(pe, "src", l(M).image), F(we, l(M).label);
    }), z("click", H, () => {
      ee(l(M));
    }), C(E, H);
  });
  var zi = g(ti, 4);
  qe(zi, 17, () => c, (E) => E.id, (E, M) => {
    var H = Ha(), te = I(H), pe = L(te), me = g(te), we = L(me, !0);
    x(H), V(() => {
      Ue(H, 1, Jt(l(d) === l(M).id ? "active" : "")), X(H, "data-files-place", l(M).id), X(pe, "src", l(M).image), F(we, l(M).label);
    }), z("click", H, () => {
      ee(l(M));
    }), C(E, H);
  });
  var Ci = g(zi, 4);
  qe(Ci, 17, () => l(Le), (E) => E.id, (E, M) => {
    var H = Ha(), te = I(H), pe = L(te), me = g(te), we = L(me, !0);
    x(H), V(() => {
      Ue(H, 1, Jt(l(d) === l(M).id ? "active" : "")), X(H, "data-files-place", l(M).id), X(pe, "src", l(M).image), F(we, l(M).label);
    }), z("click", H, () => {
      ee(l(M));
    }), C(E, H);
  });
  var Di = g(Ci, 2), ds = g(I(Di), 2), hs = L(ds, !0);
  x(Di), x(ei);
  var Sn = g(ei, 2), ps = I(Sn), Zo = I(ps), ms = (E) => {
    var M = yS(), H = I(M), te = g(H, 2), pe = L(te, !0), me = g(te, 2), we = I(me), We = g(I(we)), ze = L(We, !0);
    x(we);
    var Pe = g(we, 2), Qe = g(I(Pe)), It = L(Qe, !0);
    x(Pe);
    var nt = g(Pe, 2), bt = g(I(nt)), _t = L(bt, !0);
    x(nt);
    var dt = g(nt, 2), Bt = g(I(dt)), Br = L(Bt, !0);
    x(dt);
    var Rt = g(dt, 2), un = g(I(Rt)), fn = L(un, !0);
    x(Rt), x(me), x(M), V((Li) => {
      X(H, "src", Li), F(pe, l(Oe).online ? "Network is online" : "Network is offline"), F(ze, l(Oe).protocol), F(It, l(Oe).host || "Local device"), F(_t, l(Oe).proxy), F(Br, l(Oe).webSocket), F(fn, l(Oe).secure ? "Yes" : "No");
    }, [() => s("network")]), C(E, M);
  }, ri = (E) => {
    var M = xS(), H = I(M), te = (me) => {
      var we = Nr(), We = Mt(we);
      qe(We, 16, () => l(m), (ze) => ze, (ze, Pe) => {
        var Qe = kS(), It = I(Qe), nt = g(It, 2), bt = I(nt), _t = L(bt, !0), dt = g(bt), Bt = L(dt, !0);
        x(nt), x(Qe), V((Br, Rt) => {
          X(Qe, "data-files-recent-location", Pe), X(It, "src", Br), F(_t, Rt), F(Bt, Pe);
        }, [() => s("recent-locations"), () => Je(Pe, "")]), z("click", Qe, () => {
          J(Pe);
        }), C(ze, Qe);
      }), C(me, we);
    }, pe = (me) => {
      var we = SS(), We = I(we);
      tn(), x(we), V((ze) => X(We, "src", ze), [() => s("recent-locations")]), C(me, we);
    };
    fe(H, (me) => {
      l(m).length ? me(te) : me(pe, -1);
    }), x(M), C(E, M);
  }, qo = (E) => {
    var M = AS();
    C(E, M);
  }, Go = (E) => {
    var M = IS(), H = I(M), te = g(H, 2), pe = L(te, !0);
    x(M), V((me) => {
      X(H, "src", me), F(pe, l(v));
    }, [() => di("unknown.bin")]), C(E, M);
  }, ka = (E) => {
    var M = Nr(), H = Mt(M), te = (me) => {
      var we = Uf();
      qe(we, 21, () => l(p), (We) => We.id, (We, ze) => {
        var Pe = ES();
        let Qe;
        var It = I(Pe), nt = L(It), bt = g(It, 2), _t = L(bt, !0);
        x(Pe), V((dt) => {
          Qe = Ue(Pe, 1, "files-tile", null, Qe, { selected: l(k) === "trash:" + l(ze).id }), X(Pe, "data-trash-item", l(ze).id), X(Pe, "title", l(ze).originalPath), X(nt, "src", dt), F(_t, l(ze).name);
        }, [() => di(l(ze).name)]), z("click", Pe, () => {
          Be(l(ze));
        }), C(We, Pe);
      }), x(we), C(me, we);
    }, pe = (me) => {
      var we = TS(), We = I(we);
      tn(), x(we), V((ze) => X(We, "src", ze), [() => s("trash")]), C(me, we);
    };
    fe(H, (me) => {
      l(p).length ? me(te) : me(pe, -1);
    }), C(E, M);
  }, vs = (E) => {
    var M = Uf();
    qe(M, 21, () => l(ie), (H) => H.key, (H, te) => {
      var pe = NS();
      let me;
      var we = I(pe), We = I(we), ze = (_t) => {
        var dt = OS();
        V((Bt) => X(dt, "src", Bt), [() => i(l(te).path)]), C(_t, dt);
      }, Pe = (_t) => {
        var dt = PS();
        V(() => X(dt, "src", l(b)[l(te).key])), Yt("error", dt, () => gt(l(te).key)), Gs(dt), C(_t, dt);
      }, Qe = /* @__PURE__ */ be(() => Ur(l(te)) && l(b)[l(te).key] && !l(A)[l(te).key]), It = (_t) => {
        var dt = MS();
        V((Bt) => X(dt, "src", Bt), [() => di(l(te).name)]), C(_t, dt);
      };
      fe(We, (_t) => {
        l(te).kind === "dir" ? _t(ze) : l(Qe) ? _t(Pe, 1) : _t(It, -1);
      }), x(we);
      var nt = g(we, 2), bt = L(nt, !0);
      x(pe), V((_t) => {
        me = Ue(pe, 1, "files-tile", null, me, { selected: l(te).key === l(k) }), X(pe, "data-files-entry", l(te).path), X(pe, "data-files-kind", l(te).kind), X(pe, "data-files-type", _t), X(pe, "title", l(te).path), F(bt, l(te).name);
      }, [() => l(te).kind === "dir" ? "folder" : ou(l(te).name)]), z("click", pe, () => {
        ye(l(te));
      }), C(H, pe);
    }), x(M), C(E, M);
  }, gs = (E) => {
    var M = zS(), H = I(M), te = g(H, 2), pe = L(te, !0);
    x(M), V((me, we) => {
      X(H, "src", me), F(pe, we);
    }, [() => i(l(u)), () => l(y).trim() ? "No files match this search" : "This folder is empty"]), C(E, M);
  };
  fe(Zo, (E) => {
    l(f) === "network" ? E(ms) : l(f) === "recent-locations" ? E(ri, 1) : l(w) ? E(qo, 2) : l(v) ? E(Go, 3) : l(f) === "trash" ? E(ka, 4) : l(ie).length ? E(vs, 5) : E(gs, -1);
  }), x(ps);
  var ni = g(ps, 2);
  let ws;
  var Sa = I(ni), Vo = (E) => {
    var M = jS(), H = Mt(M), te = I(H), pe = (ot) => {
      var lt = CS();
      V((Wr) => X(lt, "src", Wr), [() => i(l(q).path)]), C(ot, lt);
    }, me = (ot) => {
      var lt = DS();
      V(() => {
        X(lt, "src", l(S)), X(lt, "alt", l(q).name);
      }), Yt("error", lt, () => gt(l(q).key)), Gs(lt), C(ot, lt);
    }, we = /* @__PURE__ */ be(() => Ur(l(q)) && l(S)), We = (ot) => {
      var lt = RS(), Wr = Mt(lt), li = g(Wr, 2), ci = (dn) => {
        var Os = LS();
        C(dn, Os);
      }, Ts = /* @__PURE__ */ be(() => Ur(l(q)) && l(A)[l(q).key]);
      fe(li, (dn) => {
        l(Ts) && dn(ci);
      }), V((dn) => X(Wr, "src", dn), [() => di(l(q).name)]), C(ot, lt);
    };
    fe(te, (ot) => {
      l(q).kind === "dir" ? ot(pe) : l(we) ? ot(me, 1) : ot(We, -1);
    }), x(H);
    var ze = g(H, 2), Pe = L(ze, !0), Qe = g(ze, 2), It = L(Qe, !0), nt = g(Qe, 2), bt = I(nt), _t = g(I(bt)), dt = L(_t, !0);
    x(bt);
    var Bt = g(bt, 2), Br = (ot) => {
      var lt = FS(), Wr = g(I(lt)), li = L(Wr, !0);
      x(lt), V((ci) => F(li, ci), [() => oc(l(q).size) || "Empty"]), C(ot, lt);
    };
    fe(Bt, (ot) => {
      l(q).kind === "file" && ot(Br);
    });
    var Rt = g(Bt, 2), un = g(I(Rt)), fn = L(un, !0);
    x(Rt);
    var Li = g(Rt, 2), Ri = (ot) => {
      var lt = $S(), Wr = g(I(lt)), li = L(Wr, !0);
      x(lt), V((ci) => F(li, ci), [() => new Date(l(q).updated).toLocaleDateString()]), C(ot, lt);
    };
    fe(Li, (ot) => {
      l(q).updated && ot(Ri);
    }), x(nt);
    var Fi = g(nt, 2), oi = I(Fi), Is = L(oi, !0), $i = g(oi, 2), Es = (ot) => {
      var lt = HS();
      z("click", lt, () => {
        at(l(q));
      }), C(ot, lt);
    };
    fe($i, (ot) => {
      l(q).kind === "file" && ot(Es);
    });
    var Ia = g($i, 2);
    x(Fi), V((ot, lt) => {
      F(Pe, l(q).name), F(It, l(q).path), F(dt, ot), F(fn, l(q).source === "workspace" ? "Workspace" : l(q).backend === "opfs" ? "OPFS" : l(q).backend === "indexeddb" ? "IndexedDB" : "Shared files"), F(Is, lt);
    }, [() => l(q).kind === "dir" ? "Folder" : N1(l(q).name, l(q).kind), () => l(q).kind === "dir" ? "Open folder" : Ur(l(q)) ? "View image" : "Open in Text Editor"]), z("click", oi, () => {
      ke();
    }), z("click", Ia, () => {
      Q(l(q));
    }), C(E, M);
  }, xa = (E) => {
    var M = BS(), H = Mt(M), te = L(H), pe = g(H, 2), me = L(pe, !0), we = g(pe, 2), We = L(we, !0), ze = g(we, 2), Pe = I(ze), Qe = g(I(Pe)), It = L(Qe, !0);
    x(Pe);
    var nt = g(Pe, 2), bt = g(I(nt)), _t = L(bt, !0);
    x(nt), x(ze);
    var dt = g(ze, 2), Bt = I(dt), Br = g(Bt, 2);
    x(dt), V((Rt, un, fn) => {
      X(te, "src", Rt), F(me, l(K).name), F(We, l(K).originalPath), F(It, un), F(_t, fn);
    }, [
      () => di(l(K).name),
      () => new Date(l(K).deletedAt).toLocaleString(),
      () => oc(l(K).content.length) || "Empty"
    ]), z("click", Bt, () => {
      tt(l(K));
    }), z("click", Br, () => {
      Ct(l(K));
    }), C(E, M);
  }, bs = (E) => {
    var M = WS();
    C(E, M);
  };
  fe(Sa, (E) => {
    l(q) ? E(Vo) : l(K) ? E(xa, 1) : E(bs, -1);
  }), x(ni), x(Sn), x(Ar);
  var ii = g(Ar, 2), si = I(ii), Aa = I(si), _s = (E) => {
    var M = Or();
    V(() => F(M, `${l(p).length ?? ""} item${l(p).length === 1 ? "" : "s"} in Wastebin`)), C(E, M);
  }, ys = (E) => {
    var M = Or("Network information");
    C(E, M);
  }, ks = (E) => {
    var M = Or();
    V(() => F(M, `${l(h).length ?? ""} recent file${l(h).length === 1 ? "" : "s"}`)), C(E, M);
  }, Ss = (E) => {
    var M = Or();
    V(() => F(M, `${l(m).length ?? ""} recent location${l(m).length === 1 ? "" : "s"}`)), C(E, M);
  }, xs = (E) => {
    var M = Or();
    V(() => F(M, `${l(ie).length ?? ""} item${l(ie).length === 1 ? "" : "s"} in ${l(u) ?? ""}`)), C(E, M);
  };
  fe(Aa, (E) => {
    l(f) === "trash" ? E(_s) : l(f) === "network" ? E(ys, 1) : l(f) === "recent-files" ? E(ks, 2) : l(f) === "recent-locations" ? E(Ss, 3) : E(xs, -1);
  }), x(si);
  var ai = g(si, 2), Ko = L(ai, !0);
  x(ii);
  var Jo = g(ii, 2), As = (E) => {
    var M = US(), H = I(M), te = I(H), pe = I(te), me = L(pe, !0), we = g(pe, 2);
    x(te);
    var We = g(te, 2), ze = L(We), Pe = g(We, 2), Qe = I(Pe), It = L(Qe, !0), nt = g(Qe, 2);
    x(Pe), x(H), x(M), V(() => {
      X(H, "aria-label", l(O).entry.name), F(me, l(O).entry.name), X(ze, "src", l(O).url), X(ze, "alt", l(O).entry.name), F(It, l(O).entry.path);
    }), z("click", M, (bt) => {
      bt.target === bt.currentTarget && _(O, null);
    }), z("click", we, () => {
      _(O, null);
    }), Yt("error", ze, () => gt(l(O).entry.key)), Gs(ze), z("click", nt, () => {
      l(O) && at(l(O).entry);
    }), C(E, M);
  };
  fe(Jo, (E) => {
    l(O) && E(As);
  }), x(rt), V((E) => {
    on.disabled = !l(oe), ln.disabled = !l(Te), Ue(cn, 1, Jt(l(d) === "trash" ? "active" : "")), X(us, "src", E), F(ya, `Wastebin${l(p).length ? " (" + l(p).length + ")" : ""}`), F(hs, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), ws = Ue(ni, 1, "files-details", null, ws, { empty: !l(q) && !l(K) }), F(Ko, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB");
  }, [() => s("trash")]), z("click", on, () => {
    Ae(-1);
  }), z("click", ln, () => {
    Ae(1);
  }), z("click", Pi, () => {
    N(l(q)?.name);
  }), z("click", _a, () => {
    J(ct, { activeId: "home" });
  }), z("click", cn, () => {
    ee({
      id: "trash",
      label: "Wastebin",
      icon: "trash",
      image: s("trash"),
      special: "trash"
    });
  }), C(e, rt), vt();
}
Ht([
  "click",
  "change",
  "keydown"
]);
var GS = /* @__PURE__ */ W("<em>•</em>"), VS = /* @__PURE__ */ W('<div class="editor-saveas"><span>Save as</span> <input type="text" data-editor-save-as-input="" aria-label="Save file path"/> <button type="button" class="editor-save" data-editor-save-as-confirm="">Save</button> <button type="button">Cancel</button></div>'), KS = /* @__PURE__ */ W('<div class="editor-error" role="alert"> </div>'), JS = /* @__PURE__ */ W('<div class="editor-loading">Loading file…</div>'), YS = /* @__PURE__ */ W('<textarea class="editor-textarea" data-editor-textarea="" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="Open a file from Files or start typing here."></textarea>'), XS = /* @__PURE__ */ W('<div class="editor-app"><div class="editor-toolbar"><div class="editor-file"><span class="editor-file-icon"><img alt="" draggable="false"/></span> <span class="editor-file-copy"><b> <!></b> <small> </small></span></div> <div class="editor-actions"><button type="button" data-editor-new="" title="New file">New</button> <button type="button" data-editor-open-files="" title="Open a file in Files">Open…</button> <button type="button" data-editor-reload="" title="Reload file">Reload</button> <button type="button" data-editor-download="" title="Download file">Download</button> <button type="button" class="editor-save" data-editor-save=""> </button></div></div> <!> <!> <div class="editor-body"><!></div> <div class="editor-status"><span> </span> <span> </span></div></div>');
function QS(e, t) {
  mt(t, !0);
  let r = kn(t, "controller", 7), n = /* @__PURE__ */ Z("Untitled.txt"), i = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z("terminal"), a = /* @__PURE__ */ Z(void 0), o = /* @__PURE__ */ Z(""), c = /* @__PURE__ */ Z(""), u = /* @__PURE__ */ Z(""), f = /* @__PURE__ */ Z(!1), d = /* @__PURE__ */ Z(!1), h = /* @__PURE__ */ Z(""), p = /* @__PURE__ */ Z(""), m = /* @__PURE__ */ Z(!1), w = /* @__PURE__ */ Z(""), v = /* @__PURE__ */ Z(void 0), y = null, k = /* @__PURE__ */ Z(1), b = /* @__PURE__ */ Z(1);
  const A = /* @__PURE__ */ be(() => l(c) !== l(u)), S = /* @__PURE__ */ be(() => l(c) ? l(c).split(`
`).length : 1), O = /* @__PURE__ */ be(() => new TextEncoder().encode(l(c)).length);
  function T() {
    requestAnimationFrame(() => {
      try {
        l(v)?.focus();
      } catch {
      }
    });
  }
  function $() {
    _(n, "Untitled.txt"), _(i, ""), _(s, "terminal"), _(a, void 0), _(o, "text/plain"), _(c, ""), _(u, ""), _(h, ""), _(p, ""), _(m, !1), r().setWindowTitle(t.win.id, "Text Editor");
  }
  async function R(Q) {
    if (!Q) {
      y = null, $();
      return;
    }
    y = Q.id ?? null, _(f, !0), _(h, ""), _(p, ""), _(m, !1);
    try {
      const ke = typeof Q.content == "string" ? Q.content : await es(r(), {
        key: "",
        name: Q.name,
        kind: "file",
        path: Q.path,
        source: Q.source,
        backend: Q.source,
        workspaceId: Q.workspaceId,
        mime: Q.mime
      });
      _(n, Q.name, !0), _(i, Q.path, !0), _(s, Q.source, !0), _(a, Q.workspaceId, !0), _(o, Q.mime || it(Q.name), !0), _(c, ke, !0), _(u, ke, !0), r().setWindowTitle(t.win.id, Q.name + " — Text Editor"), _(p, "Opened " + Q.path), T();
    } catch (ke) {
      _(n, Q.name, !0), _(i, Q.path, !0), _(s, Q.source, !0), _(a, Q.workspaceId, !0), _(o, Q.mime || it(Q.name), !0), _(c, ""), _(u, ""), _(h, ke instanceof Error ? ke.message : String(ke), !0), r().setWindowTitle(t.win.id, Q.name + " — Text Editor");
    } finally {
      _(f, !1);
    }
  }
  function j() {
    r().editorRequest = {
      id: r().editorRequest?.id,
      name: l(n),
      path: l(i),
      source: l(s),
      workspaceId: l(a),
      mime: l(o),
      content: l(u)
    };
  }
  async function B() {
    if (!l(d)) {
      if (!l(i)) {
        le();
        return;
      }
      _(d, !0), _(h, "");
      try {
        const Q = await Ai(r(), {
          path: l(i),
          source: l(s),
          workspaceId: l(a),
          mime: l(o)
        }, l(c));
        _(u, l(c), !0), _(p, "Saved · " + l(i) + " · " + Q.backend.toUpperCase()), j();
      } catch (Q) {
        _(h, Q instanceof Error ? Q.message : String(Q), !0);
      } finally {
        _(d, !1);
      }
    }
  }
  function le() {
    _(w, l(i) || "/home/hummingbird/Workspace/" + (l(n) || "Untitled.txt"), !0), _(m, !0);
  }
  async function ae() {
    const Q = Ye(l(w));
    if (!Q || Q === "/") {
      _(h, "Enter a full file path.");
      return;
    }
    _(d, !0), _(h, "");
    try {
      const ke = Q.slice(Q.lastIndexOf("/") + 1) || "Untitled.txt";
      let tt, Ct;
      if (Zn(Q) === "/home/hummingbird/Workspace") {
        const At = r().files.find((rt) => rt.name === ke);
        if (At)
          await r().saveWorkspaceFile({
            id: At.id,
            name: ke,
            content: l(c),
            mime: it(ke)
          }), tt = "workspace", Ct = At.id;
        else {
          const rt = await pp(r(), Q, l(c));
          tt = rt.source, Ct = rt.workspaceId;
        }
      } else
        tt = (await Ai(r(), { path: Q }, l(c))).backend === "terminal" ? "terminal" : "vfs", Ct = void 0;
      _(n, ke, !0), _(i, Q, !0), _(s, tt, !0), _(a, Ct, !0), _(o, it(ke), !0), _(u, l(c), !0), _(m, !1), _(p, "Saved · " + Q), r().setWindowTitle(t.win.id, ke + " — Text Editor"), j();
    } catch (ke) {
      _(h, ke instanceof Error ? ke.message : String(ke), !0);
    } finally {
      _(d, !1);
    }
  }
  async function U() {
    l(A) && !await r().confirm({
      title: "Discard changes?",
      message: "Unsaved changes in " + l(n) + " will be lost.",
      confirmLabel: "Discard",
      danger: !0
    }) || ($(), T());
  }
  async function ue() {
    l(i) && (l(A) && !await r().confirm({
      title: "Reload file?",
      message: "Unsaved changes in " + l(n) + " will be lost.",
      confirmLabel: "Reload",
      danger: !0
    }) || await R({
      name: l(n),
      path: l(i),
      source: l(s),
      workspaceId: l(a),
      mime: l(o)
    }));
  }
  function ne() {
    r().openFilesAt(l(i) ? Zn(l(i)) : ct, l(n));
  }
  function Se() {
    r().downloadBlob(l(n), new Blob([l(c)], { type: l(o) || it(l(n)) }));
  }
  function Ie() {
    if (!l(v)) return;
    const Q = l(c).slice(0, l(v).selectionStart || 0).split(`
`);
    _(k, Q.length, !0), _(b, (Q[Q.length - 1]?.length || 0) + 1);
  }
  function Ne(Q) {
    if ((Q.ctrlKey || Q.metaKey) && !Q.altKey && (Q.key === "s" || Q.key === "S")) {
      Q.preventDefault(), B();
      return;
    }
    if (Q.key === "Tab" && !Q.shiftKey && !Q.ctrlKey && !Q.metaKey && !Q.altKey) {
      if (Q.preventDefault(), !l(v)) return;
      const ke = l(v).selectionStart ?? l(c).length, tt = l(v).selectionEnd ?? l(c).length;
      _(c, l(c).slice(0, ke) + "  " + l(c).slice(tt)), requestAnimationFrame(() => {
        l(v) && (l(v).selectionStart = l(v).selectionEnd = ke + 2, Ie());
      });
    }
  }
  ar(() => {
    R(r().editorRequest);
  }), Zt(() => {
    const Q = r().editorRequest;
    Q && (Q.id ?? null) !== y && R(Q);
  });
  var q = XS(), K = I(q), ie = I(K), oe = I(ie), Te = L(oe), ce = g(oe, 2), xe = I(ce), Oe = I(xe, !0), Le = g(Oe), Ve = (Q) => {
    var ke = GS();
    C(Q, ke);
  };
  fe(Le, (Q) => {
    l(A) && Q(Ve);
  }), x(xe);
  var Je = g(xe, 2), st = L(Je, !0);
  x(ce), x(ie);
  var Ee = g(ie, 2), Re = I(Ee), ut = g(Re, 2), gt = g(ut, 2), Ke = g(gt, 2), de = g(Ke, 2), N = L(de, !0);
  x(Ee), x(K);
  var J = g(K, 2), Ae = (Q) => {
    var ke = VS(), tt = g(I(ke), 2);
    Ze(tt);
    var Ct = g(tt, 2), At = g(Ct, 2);
    x(ke), V(() => Ct.disabled = l(d)), z("keydown", tt, (rt) => {
      rt.key === "Enter" && (rt.preventDefault(), ae()), rt.key === "Escape" && _(m, !1);
    }), Xt(tt, () => l(w), (rt) => _(w, rt)), z("click", Ct, () => {
      ae();
    }), z("click", At, () => {
      _(m, !1), _(h, "");
    }), C(Q, ke);
  };
  fe(J, (Q) => {
    l(m) && Q(Ae);
  });
  var P = g(J, 2), ee = (Q) => {
    var ke = KS(), tt = L(ke, !0);
    V(() => F(tt, l(h))), C(Q, ke);
  };
  fe(P, (Q) => {
    l(h) && Q(ee);
  });
  var ge = g(P, 2), ye = I(ge), Be = (Q) => {
    var ke = JS();
    C(Q, ke);
  }, zt = (Q) => {
    var ke = YS();
    Rv(ke), et(ke, (tt) => _(v, tt), () => l(v)), V(() => X(ke, "aria-label", "Editing " + l(n))), z("keydown", ke, Ne), z("keyup", ke, Ie), z("click", ke, Ie), z("input", ke, Ie), Xt(ke, () => l(c), (tt) => _(c, tt)), C(Q, ke);
  };
  fe(ye, (Q) => {
    l(f) ? Q(Be) : Q(zt, -1);
  }), x(ge);
  var Gt = g(ge, 2), lr = I(Gt), Lt = L(lr, !0), ft = g(lr, 2), at = L(ft);
  x(Gt), x(q), V((Q, ke) => {
    X(Te, "src", Q), F(Oe, l(n)), F(st, l(i) || "Not saved yet"), gt.disabled = !l(i) || l(f), de.disabled = l(d) || l(f), F(N, l(d) ? "Saving…" : "Save"), F(Lt, l(p) || (l(A) ? "Unsaved changes" : l(i) ? "Ready" : "Start typing or open a file")), F(at, `${l(S) ?? ""} lines · Ln ${l(k) ?? ""}, Col ${l(b) ?? ""} · ${ke ?? ""}${l(o) ? " · " + l(o) : ""}`);
  }, [() => di(l(n) || "Untitled.txt"), () => oc(l(O)) || "0 B"]), z("click", Re, () => {
    U();
  }), z("click", ut, ne), z("click", gt, () => {
    ue();
  }), z("click", Ke, Se), z("click", de, () => {
    B();
  }), C(e, q), vt();
}
Ht([
  "click",
  "keydown",
  "keyup",
  "input"
]);
var ex = /* @__PURE__ */ W('<button type="button"> </button>'), tx = /* @__PURE__ */ W('<div class="calculator-app"><input class="calculator-display" id="calc-display" readonly=""/> <div class="calculator-keys"></div></div>');
function rx(e, t) {
  mt(t, !0);
  let r = /* @__PURE__ */ Z("");
  const n = /* @__PURE__ */ be(() => l(r) || "0");
  function i(h) {
    if (!/^[\d\s()+\-*/%.]+$/.test(h)) throw new Error("Invalid input");
    const p = h.match(/(?:\d+\.?\d*|\.\d+)|[()+\-*/%]/g);
    if (!p || p.join("") !== h.replace(/\s+/g, "")) throw new Error("Invalid input");
    const m = [], w = [], v = {
      "+": 1,
      "-": 1,
      "*": 2,
      "/": 2,
      "%": 2,
      neg: 3
    };
    let y = "start";
    const k = () => {
      const b = w.pop();
      if (b === "neg") {
        m.push(-m.pop());
        return;
      }
      const A = m.pop(), S = m.pop();
      if (S === void 0 || A === void 0) throw new Error("Incomplete expression");
      m.push(b === "+" ? S + A : b === "-" ? S - A : b === "*" ? S * A : b === "/" ? S / A : S % A);
    };
    for (const b of p) if (/^\d/.test(b) || /^\.\d/.test(b))
      m.push(Number(b)), y = "value";
    else if (b === "(")
      w.push(b), y = "open";
    else if (b === ")") {
      for (; w.length && w.at(-1) !== "("; ) k();
      if (w.pop() !== "(") throw new Error("Mismatched parentheses");
      y = "value";
    } else {
      let A = b;
      if (A === "-" && [
        "start",
        "operator",
        "open"
      ].includes(y) && (A = "neg"), A !== "neg") for (; w.length && w.at(-1) !== "(" && (v[w.at(-1)] || 0) >= (v[A] || 0); ) k();
      w.push(A), y = "operator";
    }
    for (; w.length; ) {
      if (w.at(-1) === "(") throw new Error("Mismatched parentheses");
      k();
    }
    if (m.length !== 1 || !Number.isFinite(m[0])) throw new Error("Cannot calculate");
    return Number(m[0].toPrecision(11)).toString();
  }
  function s(h) {
    if (h === "C") _(r, "");
    else if (h === "⌫") _(r, l(r).slice(0, -1), !0);
    else if (h === "=") try {
      _(r, i(l(r)), !0);
    } catch {
      o();
    }
    else h === "±" ? _(r, l(r).startsWith("-") ? l(r).slice(1) : "-" + l(r), !0) : _(r, l(r) + ({
      "÷": "/",
      "×": "*",
      "−": "-"
    }[h] || h));
  }
  let a = /* @__PURE__ */ Z("");
  function o() {
    _(a, "Error"), _(r, ""), setTimeout(() => {
      _(a, "");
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
  var u = tx(), f = I(u);
  Ze(f);
  var d = g(f, 2);
  qe(d, 21, () => c, (h) => h[0], (h, p) => {
    var m = ex(), w = L(m, !0);
    V(() => {
      Ue(m, 1, Jt(l(p)[1])), X(m, "data-calc", l(p)[0]), F(w, l(p)[0]);
    }), z("click", m, () => s(l(p)[0])), C(h, m);
  }), x(d), x(u), V(() => ji(f, l(a) || l(n))), C(e, u), vt();
}
Ht(["click"]);
function ta(e) {
  return new URL(e, document.baseURI).href;
}
var ja = null, Ba = null;
function uc(e) {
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
function nx(e) {
  return new Promise((t) => {
    if (document.querySelector(`link[data-humming-asset="${e}"]`)) {
      t();
      return;
    }
    const r = document.createElement("link");
    r.rel = "stylesheet", r.href = e, r.dataset.hummingAsset = e, r.onload = () => t(), r.onerror = () => t(), document.head.append(r);
  });
}
function ix() {
  return ja || (ja = (async () => {
    const e = nx(ta("./assets/xterm/xterm.css"));
    if (await uc(ta("./assets/xterm/xterm.js")), await uc(ta("./assets/xterm/addon-fit.js")), await e, !window.Terminal) throw new Error("The terminal emulator did not load.");
  })().catch((e) => {
    throw ja = null, e;
  })), ja;
}
function _p() {
  return Ba || (Ba = uc(ta("./assets/nano/nano.js")).then(() => {
    if (!window.createNanoModule) throw new Error("The GNU nano module did not load.");
  }).catch((e) => {
    throw Ba = null, e;
  })), Ba;
}
var Yr = null;
async function sx() {
  return await _p(), window.createNanoModule({
    nanoHooks: {
      readByte: () => Yr ? Yr.readByte() : Promise.resolve(-1),
      readPending: () => Yr ? Yr.readPending() : -1,
      write: (e, t) => Yr?.write(e, t)
    },
    locateFile: (e) => ta("./assets/nano/" + e)
  });
}
async function ax(e) {
  const { shell: t, mount: r, onExit: n } = e;
  await Promise.all([ix(), _p()]);
  const i = window.Terminal;
  if (!i) throw new Error("The terminal emulator did not load.");
  const s = window.FitAddon, a = typeof s == "function" ? s : s?.FitAddon;
  if (!a) throw new Error("The terminal fit add-on did not load.");
  const o = new i({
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
  }), c = new a();
  o.loadAddon(c), o.open(r);
  const u = () => {
    try {
      c.fit();
    } catch {
    }
  };
  u(), requestAnimationFrame(u);
  const f = await sx(), d = await t.nanoMirror(), h = t.nanoSyncRoots(), p = new Set(d.directories);
  try {
    f.FS.mkdirTree("/home/hummingbird");
  } catch {
  }
  for (const q of d.directories) try {
    f.FS.mkdirTree(q);
  } catch {
  }
  for (const [q, K] of Object.entries(d.files)) try {
    f.FS.readFile(q, { encoding: "utf8" }) !== K && f.FS.writeFile(q, K);
  } catch {
    try {
      f.FS.writeFile(q, K);
    } catch {
    }
  }
  let m = e.cwd || "/home/hummingbird";
  try {
    f.FS.chdir(m);
  } catch {
    m = "/home/hummingbird";
    try {
      f.FS.chdir(m);
    } catch {
    }
  }
  f.TTY?.default_tty_ops && (f.TTY.default_tty_ops.ioctl_tiocgwinsz = () => [o.rows, o.cols]);
  const w = [], v = [];
  let y = !1, k = !1, b = !1, A = null, S = null;
  const O = new TextDecoder("utf-8"), T = new TextEncoder(), $ = { dispose() {
  } }, R = { dispose() {
  } }, j = typeof ResizeObserver < "u" ? new ResizeObserver(() => le()) : null;
  let B = 0;
  function le() {
    y || (B && cancelAnimationFrame(B), B = requestAnimationFrame(() => {
      B = 0, u();
    }));
  }
  function ae(q) {
    if (!y)
      for (const K of T.encode(q)) v.length ? v.shift()(K) : w.push(K);
  }
  function U() {
    v.length && v.shift()(-2);
  }
  const ue = {
    readByte() {
      return w.length ? Promise.resolve(w.shift()) : y ? Promise.resolve(-1) : new Promise((q) => v.push(q));
    },
    readPending() {
      return w.length ? w.shift() : -1;
    },
    write(q, K) {
      const ie = O.decode(K, { stream: !0 });
      ie && (ie.includes("\x1B[?1049h") && (b = !0), o.write(ie), b && ie.includes("\x1B[?1049l") && !A && !y && (A = setTimeout(() => {
        Se(0, "");
      }, 60)));
    }
  };
  Yr = ue, $.dispose = o.onData((q) => ae(q)).dispose, R.dispose = o.onResize(() => {
    if (!(!k || y)) {
      try {
        f._nano_send_winch?.();
      } catch {
      }
      U();
    }
  }).dispose, j && j.observe(r);
  async function ne() {
    const q = [], K = [], ie = /* @__PURE__ */ new Set(), oe = /* @__PURE__ */ new Map(), Te = (ce) => {
      let xe = [];
      try {
        xe = f.FS.readdir(ce);
      } catch {
        return;
      }
      for (const Oe of xe) {
        if (Oe === "." || Oe === "..") continue;
        const Le = ce === "/" ? "/" + Oe : ce + "/" + Oe;
        let Ve;
        try {
          Ve = f.FS.stat(Le);
        } catch {
          continue;
        }
        if (f.FS.isDir(Ve.mode))
          ie.has(Le) || (ie.add(Le), Te(Le));
        else try {
          const Je = f.FS.readFile(Le, { encoding: "utf8" });
          typeof Je == "string" && oe.set(Le, Je);
        } catch {
        }
      }
    };
    for (const ce of h) try {
      f.FS.isDir(f.FS.stat(ce).mode) && Te(ce);
    } catch {
    }
    for (const ce of ie)
      p.has(ce) || ce === "/home/hummingbird" || ce === "/home/hummingbird/Workspace" || ce === "/tmp" || await t.nanoMakeDir(ce);
    for (const [ce, xe] of oe)
      if (!(ce.endsWith(".swp") || /\/\.[^/]+\.swp$/.test(ce)) && !(Object.prototype.hasOwnProperty.call(d.files, ce) && d.files[ce] === xe))
        try {
          await t.nanoWrite(ce, xe), q.push(ce);
        } catch {
        }
    for (const ce of Object.keys(d.files))
      if (!oe.has(ce) && h.some((xe) => ce === xe || ce.startsWith(xe + "/")))
        try {
          await t.nanoDelete(ce), K.push(ce);
        } catch {
        }
    return {
      changed: q,
      removed: K
    };
  }
  async function Se(q, K) {
    if (y) return;
    y = !0, k = !1, A && clearTimeout(A), S && clearTimeout(S), B && cancelAnimationFrame(B), j?.disconnect();
    try {
      $.dispose();
    } catch {
    }
    try {
      R.dispose();
    } catch {
    }
    for (const oe of v.splice(0)) oe(-1);
    Yr === ue && (Yr = null);
    let ie = [];
    try {
      const oe = await ne();
      ie = [...oe.changed, ...oe.removed];
    } catch {
    }
    try {
      o.write(`\r
`);
    } catch {
    }
    await new Promise((oe) => setTimeout(oe, 30));
    try {
      o.dispose();
    } catch {
    }
    n({
      exitCode: q,
      message: K,
      changed: ie
    });
  }
  try {
    o.focus();
  } catch {
  }
  const Ie = t.nanoResolveArgs(e.args);
  k = !0;
  try {
    f.callMain(Ie);
  } catch (q) {
    return await Se(1, q instanceof Error ? q.message : String(q)), {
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
  S = setTimeout(() => {
    y || Ne() || Se(1, b ? "" : "GNU nano exited before the interface opened.");
  }, 1200);
  function Ne() {
    return b ? !0 : v.length > 0 || w.length > 0;
  }
  return {
    focus() {
      try {
        o.focus();
      } catch {
      }
    },
    paste(q) {
      try {
        o.paste(q);
      } catch {
        ae(q);
      }
    },
    getSelection() {
      try {
        return o.getSelection();
      } catch {
        return "";
      }
    },
    kill() {
      if (!y) {
        y = !0, k = !1;
        for (const q of v.splice(0)) q(-1);
        Yr === ue && (Yr = null), j?.disconnect(), ne().catch(() => {
        }).finally(() => {
          try {
            o.dispose();
          } catch {
          }
        });
      }
    }
  };
}
var ox = /* @__PURE__ */ W('<p class="terminal-banner">HummingOS terminal</p>'), lx = /* @__PURE__ */ W('<p class="console-boot"> </p>'), cx = /* @__PURE__ */ W('<div class="terminal-command-line"><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <span class="terminal-command-text"> </span></div>'), ux = /* @__PURE__ */ W("<pre> </pre>"), fx = /* @__PURE__ */ W('<div class="console-output" id="console-output" role="log" aria-label="Terminal scrollback"><!> <!> <!> <form><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <input id="console-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"/></form></div>'), dx = /* @__PURE__ */ W('<div class="console-nano-loading" role="status">Starting GNU nano…</div>'), hx = /* @__PURE__ */ W('<div class="console-nano-shell" data-console-nano="true"><!> <div class="console-nano-terminal"></div></div>'), px = /* @__PURE__ */ W('<div class="console-app" role="application" aria-label="Console"><!> <div class="terminal-context-menu" id="terminal-context-menu" role="menu" tabindex="-1"><button type="button" data-terminal-action="copy" role="menuitem">Copy selected text</button> <button type="button" data-terminal-action="paste" role="menuitem">Paste</button> <button type="button" data-terminal-action="select-all" role="menuitem">Select all</button> <div class="terminal-context-divider"></div> <button type="button" data-terminal-action="clear" role="menuitem">Clear scrollback</button> <button type="button" data-terminal-action="reset" role="menuitem">Reset terminal</button></div> <span aria-hidden="true"></span></div>');
function mx(e, t) {
  mt(t, !0);
  const r = b1(t.api), n = Vn(() => Array.isArray(t.api.bootLog) ? t.api.bootLog : []);
  let i = /* @__PURE__ */ Z($e([])), s = /* @__PURE__ */ Z(!0), a = /* @__PURE__ */ Z(!0), o = /* @__PURE__ */ Z(!1), c = /* @__PURE__ */ Z(""), u = /* @__PURE__ */ Z($e(r.promptPath())), f = /* @__PURE__ */ Z(!1), d = /* @__PURE__ */ Z(0), h = /* @__PURE__ */ Z(0), p = /* @__PURE__ */ Z(!1), m = /* @__PURE__ */ Z(null), w = /* @__PURE__ */ Z(!1), v = /* @__PURE__ */ Z(""), y = null, k, b, A, S, O, T, $ = 0, R = !1;
  function j() {
    A && (A.scrollTop = A.scrollHeight);
  }
  function B() {
    _(f, !1);
  }
  function le(N, J) {
    !T || !b || (T.style.left = Math.max(0, Math.min(b.clientWidth - 9, N)) + "px", T.style.top = Math.max(0, Math.min(b.clientHeight - 18, J)) + "px", _(p, !0));
  }
  function ae() {
    const N = S;
    if (!N?.isConnected || !b) return;
    const J = document.createElement("canvas").getContext("2d");
    if (!J) return;
    J.font = getComputedStyle(N).font;
    const Ae = N.getBoundingClientRect(), P = b.getBoundingClientRect(), ee = N.selectionStart ?? N.value.length, ge = N.value.slice(0, ee);
    le(Ae.left - P.left + J.measureText(ge).width - N.scrollLeft, Ae.top - P.top + 1);
  }
  function U() {
    const N = S;
    if (!N || N.disabled) return;
    N.focus({ preventScroll: !0 });
    const J = N.value.length;
    try {
      N.setSelectionRange(J, J);
    } catch {
    }
    requestAnimationFrame(() => {
      R || ae();
    });
  }
  function ue(N) {
    N.length && _(i, [...l(i), ...N], !0);
  }
  async function ne(N) {
    if (N.preventDefault(), l(o) || R) return;
    B();
    const J = l(c).trim();
    if (!J) {
      _(c, ""), await ir(), j(), U();
      return;
    }
    const Ae = r.promptPath();
    _(o, !0);
    const P = await r.submit(J);
    if (!R) {
      if (P.run?.kind === "nano") {
        $ += 1, ue([{
          id: -$,
          kind: "command",
          text: J,
          promptPath: Ae
        }]), _(u, r.promptPath(), !0), _(c, ""), _(o, !1), _(p, !1), B(), _(m, {
          args: P.run.args,
          cwd: P.run.cwd
        }, !0), _(w, !0), _(v, ""), await ir(), j(), await Se();
        return;
      }
      P.clear ? (_(i, [], !0), _(s, !!P.showBanner, !0), _(a, !1)) : ($ += 1, ue([{
        id: -$,
        kind: "command",
        text: J,
        promptPath: Ae
      }, ...P.entries])), _(u, r.promptPath(), !0), _(c, ""), _(o, !1), await ir(), j(), U();
    }
  }
  async function Se() {
    const N = l(m);
    if (!(!N || !k))
      try {
        y && (y.kill(), y = null);
        const J = await ax({
          shell: r,
          args: N.args,
          cwd: N.cwd,
          mount: k,
          onExit: (Ae) => {
            Ie(Ae);
          }
        });
        if (R || !l(m) || N !== l(m)) {
          J.kill();
          return;
        }
        y = J, _(w, !1), J.focus();
      } catch (J) {
        _(w, !1), y = null, await Ie({
          exitCode: 1,
          message: J instanceof Error ? J.message : String(J),
          changed: []
        });
      }
  }
  async function Ie(N) {
    if (y = null, _(m, null), _(w, !1), R) return;
    const J = N.changed.length ? " · " + N.changed.length + " file" + (N.changed.length === 1 ? "" : "s") + " saved" : "", Ae = N.message ? N.message : "GNU nano closed" + J;
    ue([{
      id: -++$,
      kind: N.exitCode ? "error" : "muted",
      text: Ae
    }]), _(u, r.promptPath(), !0), await ir(), j(), U();
  }
  async function Ne(N) {
    if (N.key === "ArrowUp") {
      const J = r.historyUp();
      if (J !== null) {
        N.preventDefault(), _(c, J, !0), await ir();
        const Ae = l(c).length;
        try {
          S.setSelectionRange(Ae, Ae);
        } catch {
        }
        requestAnimationFrame(() => ae());
      }
    } else if (N.key === "ArrowDown") {
      const J = r.historyDown();
      if (J !== null) {
        N.preventDefault(), _(c, J, !0), await ir();
        const Ae = l(c).length;
        try {
          S.setSelectionRange(Ae, Ae);
        } catch {
        }
        requestAnimationFrame(() => ae());
      }
    } else if (N.key === "Tab") {
      N.preventDefault();
      const J = S?.selectionStart ?? l(c).length, Ae = r.complete(l(c), J);
      Ae.printed && ue([{
        id: -++$,
        kind: "muted",
        text: Ae.printed
      }]), _(c, Ae.value, !0), await ir();
      try {
        S.setSelectionRange(Ae.cursor, Ae.cursor);
      } catch {
      }
      j(), ae();
    } else (N.ctrlKey || N.metaKey) && N.key.toLowerCase() === "l" ? (N.preventDefault(), _(i, [], !0), _(s, !1), _(a, !1), await ir(), j(), U()) : N.key === "Escape" && B();
  }
  function q(N) {
    N.key === "Escape" && B();
  }
  async function K(N) {
    if (O?.contains(N.target)) return;
    if (l(m)) {
      if (N.target?.closest(".terminal-context-menu")) return;
      y?.focus();
      return;
    }
    const J = S;
    if (!(!J || J.disabled)) {
      if (N.target === J) {
        requestAnimationFrame(() => ae());
        return;
      }
      window.getSelection()?.toString() || U();
    }
  }
  function ie(N) {
    l(f) && O && !O.contains(N.target) && B();
  }
  function oe() {
    ae();
  }
  function Te(N) {
    N.target === S && ae();
  }
  function ce(N) {
    N.target === S && ae();
  }
  function xe(N) {
    if (N.preventDefault(), !b) return;
    const J = b.getBoundingClientRect();
    _(d, Math.max(4, Math.min(J.width - 196, N.clientX - J.left)), !0), _(h, Math.max(4, Math.min(J.height - 214, N.clientY - J.top)), !0), _(f, !0);
  }
  async function Oe() {
    let N = (l(m) && y ? y.getSelection() : "") || window.getSelection()?.toString() || "";
    const J = S;
    if (!N && J && J.selectionStart !== J.selectionEnd && (N = J.value.slice(J.selectionStart ?? 0, J.selectionEnd ?? 0)), !N) {
      t.api.showToast("Select terminal text to copy.");
      return;
    }
    try {
      await navigator.clipboard.writeText(N), t.api.showToast("Copied selected text.");
    } catch {
      const Ae = document.createElement("textarea");
      Ae.value = N, document.body.append(Ae), Ae.select();
      try {
        document.execCommand("copy"), t.api.showToast("Copied selected text.");
      } catch {
        t.api.showToast("Clipboard access was blocked.");
      }
      Ae.remove();
    }
  }
  async function Le() {
    const N = S;
    if (!(!l(m) && !N))
      try {
        const J = await navigator.clipboard.readText();
        if (l(m) && y) {
          y.focus(), y.paste(J);
          return;
        }
        if (!N) return;
        N.focus();
        const Ae = N.selectionStart ?? N.value.length, P = N.selectionEnd ?? N.value.length;
        N.setRangeText(J, Ae, P, "end"), _(c, N.value, !0), requestAnimationFrame(() => ae());
      } catch {
        t.api.showToast("Clipboard access was blocked. Use Ctrl+V in the prompt.");
      }
  }
  function Ve() {
    if (!A) return;
    const N = document.createRange();
    N.selectNodeContents(A);
    const J = window.getSelection();
    J && (J.removeAllRanges(), J.addRange(N));
  }
  async function Je(N) {
    B(), !(l(m) && (N === "clear" || N === "reset" || N === "select-all")) && (N === "copy" ? await Oe() : N === "paste" ? await Le() : N === "select-all" ? Ve() : N === "clear" ? (_(i, [], !0), _(s, !1), _(a, !1)) : N === "reset" && (_(i, [], !0), _(a, !1), _(s, !0), await ir(), j(), U()), (N === "copy" || N === "paste" || N === "select-all") && (await ir(), ae()));
  }
  function st(N) {
    const J = N.target.closest("[data-terminal-action]");
    J?.dataset.terminalAction && Je(J.dataset.terminalAction);
  }
  ar(() => {
    const N = () => {
      S === document.activeElement && ae();
    };
    return window.addEventListener("resize", N), j(), U(), () => {
      R = !0, y && (y.kill(), y = null), window.removeEventListener("resize", N);
    };
  });
  var Ee = px(), Re = I(Ee), ut = (N) => {
    var J = fx(), Ae = I(J), P = (ft) => {
      var at = ox();
      C(ft, at);
    };
    fe(Ae, (ft) => {
      l(s) && ft(P);
    });
    var ee = g(Ae, 2), ge = (ft) => {
      var at = Nr(), Q = Mt(at);
      qe(Q, 17, () => n, Ki, (ke, tt) => {
        var Ct = lx(), At = L(Ct, !0);
        V((rt) => F(At, rt), [() => g1(l(tt))]), C(ke, Ct);
      }), C(ft, at);
    };
    fe(ee, (ft) => {
      l(a) && ft(ge);
    });
    var ye = g(ee, 2);
    qe(ye, 17, () => l(i), (ft) => ft.id, (ft, at) => {
      var Q = Nr(), ke = Mt(Q), tt = (At) => {
        var rt = cx(), jt = I(rt), Hr = g(I(jt), 2), on = L(Hr, !0);
        tn(), x(jt);
        var ln = g(jt, 2), Xn = L(ln, !0);
        x(rt), V(() => {
          F(on, l(at).promptPath), F(Xn, l(at).text);
        }), C(At, rt);
      }, Ct = (At) => {
        var rt = ux(), jt = L(rt, !0);
        V(() => {
          Ue(rt, 1, "terminal-result" + (l(at).kind === "error" ? " terminal-error" : l(at).kind === "muted" ? " terminal-muted" : l(at).kind === "hummingfetch" ? " hummingfetch-output" : "")), F(jt, l(at).text);
        }), C(At, rt);
      };
      fe(ke, (At) => {
        l(at).kind === "command" ? At(tt) : At(Ct, -1);
      }), C(ft, Q);
    });
    var Be = g(ye, 2), zt = I(Be), Gt = g(I(zt), 2), lr = L(Gt, !0);
    tn(), x(zt);
    var Lt = g(zt, 2);
    Ze(Lt), et(Lt, (ft) => S = ft, () => S), x(Be), x(J), et(J, (ft) => A = ft, () => A), V(() => {
      Ue(Be, 1, Jt(l(o) ? "console-form terminal-submitted-line" : "console-form")), F(lr, l(u)), Lt.disabled = l(o), Ue(Lt, 1, Jt(l(o) ? "terminal-submitted-input" : void 0));
    }), Yt("submit", Be, ne), z("keydown", Lt, Ne), Xt(Lt, () => l(c), (ft) => _(c, ft)), C(N, J);
  }, gt = (N) => {
    var J = hx(), Ae = I(J), P = (ge) => {
      var ye = dx();
      C(ge, ye);
    };
    fe(Ae, (ge) => {
      l(w) && ge(P);
    });
    var ee = g(Ae, 2);
    et(ee, (ge) => k = ge, () => k), x(J), C(N, J);
  };
  fe(Re, (N) => {
    l(m) ? N(gt, -1) : N(ut);
  });
  var Ke = g(Re, 2);
  et(Ke, (N) => O = N, () => O);
  var de = g(Ke, 2);
  et(de, (N) => T = N, () => T), x(Ee), et(Ee, (N) => b = N, () => b), V(() => {
    X(Ke, "hidden", !l(f)), jn(Ke, `left:${l(d) ?? ""}px;top:${l(h) ?? ""}px`), Ue(de, 1, Jt(l(p) ? "terminal-floating-cursor is-visible" : "terminal-floating-cursor"));
  }), z("contextmenu", Ee, xe), z("click", Ee, K), z("pointerdown", Ee, ie), z("keydown", Ee, q), z("input", Ee, oe), z("keyup", Ee, Te), z("focusin", Ee, ce), z("click", Ke, st), z("keydown", Ke, q), C(e, Ee), vt();
}
Ht([
  "contextmenu",
  "click",
  "pointerdown",
  "keydown",
  "input",
  "keyup",
  "focusin"
]);
var Al = /* @__PURE__ */ new Map(), vx = /* @__PURE__ */ W('<button type="button"> </button>'), gx = /* @__PURE__ */ W('<img alt=""/>'), wx = /* @__PURE__ */ W('<button type="button" class="settings-picture-button">Remove picture</button>'), bx = /* @__PURE__ */ W('<p class="settings-avatar-error" role="alert"> </p>'), _x = /* @__PURE__ */ W("<option> </option>"), yx = /* @__PURE__ */ W('<button type="button"><i></i> </button>'), kx = /* @__PURE__ */ W('<img class="wall-swatch" alt="" loading="lazy" decoding="async"/>'), Sx = /* @__PURE__ */ W('<span class="wall-swatch wall-swatch-flurry" aria-hidden="true"></span>'), xx = /* @__PURE__ */ W('<button type="button"><!> <b> </b></button>'), Ax = /* @__PURE__ */ W('<div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small> <button type="button" class="settings-link">Refresh</button></div>'), Ix = /* @__PURE__ */ W('<span class="settings-app-icon"><!></span>'), Ex = /* @__PURE__ */ W('<label><input type="checkbox"/> <span> </span></label>'), Tx = /* @__PURE__ */ W('<div class="settings-app-perms"></div>'), Ox = /* @__PURE__ */ W('<p class="settings-app-noperms">No permissions requested.</p>'), Px = /* @__PURE__ */ W('<div class="settings-app-card"><div class="settings-app-head"><!> <div class="settings-app-title"><b> </b> <small> </small></div></div> <!> <div class="settings-app-actions"><button type="button">Open</button> <button type="button" class="settings-uninstall">Uninstall</button></div></div>'), Mx = /* @__PURE__ */ W('<div class="settings-apps"></div>'), Nx = /* @__PURE__ */ W('<p class="settings-apps-empty">No installed applications yet.</p>'), zx = /* @__PURE__ */ W('<p class="settings-inline-note" id="disk-note"> </p>'), Cx = /* @__PURE__ */ W('<div class="settings-app"><aside class="settings-sidebar"><b>Settings</b> <label class="settings-search"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.6" fill="none" stroke="currentColor" stroke-width="1.5"></circle><path d="M10.5 10.5L14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg> <input id="settings-search" type="search" placeholder="Search settings" aria-label="Search settings" autocomplete="off" spellcheck="false"/></label> <!></aside> <div class="settings-page"><p class="settings-search-empty" id="settings-search-empty">No settings match your search.</p> <section class="settings-account" id="settings-account"><h2>Account</h2> <div class="settings-account-row"><span class="settings-account-avatar" aria-hidden="true"><!></span> <div class="settings-account-info"><b> </b></div> <button type="button" class="settings-signin" data-action="signin"> </button></div> <div class="settings-picture-actions"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden=""/> <button type="button" class="settings-picture-button"> </button> <!></div> <!> <label class="setting-check"><span><b>Login screen when HummingOS opens</b></span> <input id="lock-on-open" type="checkbox"/></label> <label class="setting-check settings-select-row"><span><b>Automatic locking</b></span> <select id="auto-lock-minutes"></select></label></section> <section id="settings-appearance"><h2>Appearance</h2> <div class="theme-grid"></div> <label class="setting-range"><span><b>Accent color</b></span> <input type="color" id="accent-color"/></label> <label class="setting-check settings-select-row"><span><b>Text size</b></span> <select id="font-scale"><option>Small (90%)</option><option>Normal (100%)</option><option>Large (110%)</option><option>Extra large (120%)</option></select></label> <label class="setting-check settings-select-row"><span><b>Desktop zoom</b></span> <select id="zoom-level"><option>75%</option><option>80%</option><option>90%</option><option>100%</option><option>110%</option><option>125%</option><option>150%</option></select></label> <label class="setting-check"><span><b>Hummingbird app icons</b></span> <input id="hummingbird-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Monochrome app icons</b></span> <input id="monochrome-icons" type="checkbox"/></label> <label class="setting-range"><span><b>App corner roundness</b></span> <input id="app-corner-radius" type="range" min="0" max="16" step="1"/> <output id="app-corner-radius-value"> </output></label> <label class="setting-range"><span><b>App icon roundness</b></span> <input id="app-icon-radius" type="range" min="0" max="50" step="1"/> <output id="app-icon-radius-value"> </output></label> <label class="setting-check"><span><b>Animations</b></span> <input id="animations" type="checkbox"/></label></section> <section id="settings-background"><h2>Desktop background</h2> <div class="wall-grid"></div> <div class="wall-apply-row"><span> </span> <button type="button" data-wall-apply="">Apply</button></div></section> <section id="settings-taskbar"><h2>Home taskbar</h2> <div class="theme-grid taskbar-mode-grid"><button type="button" data-taskbar-mode="docked"><i class="swatch docked"></i>Docked</button> <button type="button" data-taskbar-mode="floating"><i class="swatch floating"></i>Floating island</button></div> <label class="setting-check"><span><b>Liquid glass</b></span> <input id="taskbar-liquid-glass" type="checkbox"/></label> <label class="setting-check"><span><b>Automatically hide Home taskbar</b></span> <input id="taskbar-autohide" type="checkbox"/></label> <label class="setting-range"><span><b>Taskbar transparency</b></span> <input id="taskbar-transparency" type="range" min="0" max="90" step="1"/> <output id="taskbar-transparency-value"> </output></label> <label class="setting-check settings-select-row"><span><b>Icon size</b></span> <select id="taskbar-icon-size"><option>Small</option><option>Normal</option><option>Large</option></select></label> <label class="setting-check"><span><b>Show seconds in clock</b></span> <input id="taskbar-show-seconds" type="checkbox"/></label> <label class="setting-check"><span><b>24-hour clock</b></span> <input id="clock-24h" type="checkbox"/></label></section> <section id="settings-desktop"><h2>Desktop</h2> <label class="setting-check"><span><b>Show desktop icons</b></span> <input id="show-desktop-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Reduce motion</b></span> <input id="reduce-motion" type="checkbox"/></label> <div class="settings-action-row"><button type="button" class="settings-startup">Reset desktop settings</button></div></section> <section id="settings-browser"><h2>Launch tab</h2> <label class="field"><b>Open HummingOS in</b> <select id="hummingos-launch-mode"><option>Normal page</option><option>about:blank</option><option>blob:</option></select></label> <p>When you revisit the HummingOS page, it shows a launch button for this mode. The button opens HummingOS in a new browser tab with a blob or about:blank address. Each launch gets a new blob address.</p></section> <section id="settings-applications"><h2>Applications</h2> <div class="settings-app-actions"><input type="file" accept=".hmng,application/x-hummingos-package" hidden=""/> <input type="file" accept=".html,.htm,text/html" hidden=""/> <button type="button" class="settings-startup">Install .hmng package</button> <button type="button" class="settings-startup">Import HTML app</button></div> <!> <!></section> <section id="settings-files"><h2>Files &amp; disk</h2> <label class="setting-range"><span><b>Disk size</b></span> <input id="disk-size" type="number" min="1" max="1024" step="1"/> <output>GB</output></label> <div class="settings-action-row"><button type="button" class="settings-startup" id="disk-apply"> </button> <button type="button" class="settings-startup">Refresh storage</button></div> <!> <div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small></div> <div class="settings-action-row"><button type="button" class="settings-startup settings-logout">Clear browser data</button></div></section> <section id="settings-network"><h2>Network</h2> <dl class="settings-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Origin</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div></dl></section> <section id="settings-about"><h2>About this desktop</h2> <div class="settings-action-row"><button type="button" data-action="logout" class="settings-startup settings-logout" title="Lock HummingOS and return to the login screen">Log out / Lock screen</button> <button type="button" data-action="startup" class="settings-startup">Return to startup</button></div></section></div></div>');
function Dx(e, t) {
  mt(t, !0);
  let r = kn(t, "controller", 7), n = /* @__PURE__ */ Z(null);
  const i = /* @__PURE__ */ be(() => l(n) ?? r().prefs.wallpaper);
  let s = /* @__PURE__ */ Z($e({})), a, o, c, u = /* @__PURE__ */ Z(""), f = /* @__PURE__ */ Z(!1), d = /* @__PURE__ */ Z(null), h = /* @__PURE__ */ Z(!1), p = /* @__PURE__ */ Z(null), m = /* @__PURE__ */ Z(10), w = /* @__PURE__ */ Z(!1), v = /* @__PURE__ */ Z(""), y = /* @__PURE__ */ Z("#2f7fb8"), k, b = /* @__PURE__ */ Z("account"), A = /* @__PURE__ */ Z(""), S = /* @__PURE__ */ Z(!1);
  const O = [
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
  ], T = {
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
  function $(D) {
    if (!k) return;
    const Y = D.trim().toLowerCase();
    let he = !1;
    for (const ve of Array.from(k.querySelectorAll(":scope > section"))) {
      const ht = ve.querySelector("h2"), tr = !!(Y && (ht?.textContent || "").toLowerCase().includes(Y));
      let Wt = !Y || tr;
      for (const Ot of Array.from(ve.children)) {
        if (Ot === ht) {
          Ot.hidden = !1;
          continue;
        }
        if (!(Ot instanceof HTMLElement)) continue;
        const mr = !Y || tr || (Ot.textContent || "").toLowerCase().includes(Y);
        Ot.hidden = !mr, mr && (Wt = !0);
      }
      ve.hidden = !Wt, Wt && (he = !0);
      const Vt = ve.id.replace(/^settings-/, ""), rr = document.querySelector(`[data-settings-jump="${Vt}"]`);
      rr && (rr.hidden = !!Y && !Wt);
    }
    _(S, !!Y && !he, !0);
  }
  Zt(() => {
    $(l(A));
  });
  function R(D) {
    _(b, D, !0);
    const Y = document.getElementById("settings-" + D);
    if (!Y || !k) return;
    const he = k.scrollTop + Y.getBoundingClientRect().top - k.getBoundingClientRect().top - 8;
    k.scrollTo({
      top: Math.max(0, he),
      behavior: r().prefs.reduceMotion || !r().prefs.animations ? "auto" : "smooth"
    });
  }
  function j() {
    if (!k) return;
    const D = k.getBoundingClientRect().top;
    let Y = O[0];
    for (const he of O) {
      const ve = document.getElementById("settings-" + he);
      ve && ve.getBoundingClientRect().top - D <= 30 && (Y = he);
    }
    Y !== l(b) && _(b, Y, !0);
  }
  const B = /* @__PURE__ */ be(() => r().activeAccount), le = /* @__PURE__ */ be(() => r().apps.filter((D) => D.source !== "builtin")), ae = /* @__PURE__ */ be(() => !l(d)?.quota || !l(d)?.usage ? 0 : Math.min(100, Math.round(l(d).usage / l(d).quota * 1e3) / 10));
  function U(D) {
    const Y = Number(D) || 0;
    return Y < 1024 ? Y + " B" : Y < 1048576 ? (Y / 1024).toFixed(1) + " KB" : Y < 1073741824 ? (Y / 1048576).toFixed(1) + " MB" : (Y / 1073741824).toFixed(2) + " GB";
  }
  async function ue(D, Y) {
    if (l(s)[D]) return;
    const he = Al.get(D);
    if (he) {
      _(s, {
        ...l(s),
        [D]: he
      }, !0);
      return;
    }
    const ve = wp(D);
    if (ve)
      try {
        if (typeof createImageBitmap == "function") {
          const ht = await fetch(`./assets/wallpapers/${Y}`, { cache: "force-cache" });
          if (!ht.ok) throw new Error("HTTP " + ht.status);
          const tr = await ht.blob(), Wt = await createImageBitmap(tr, {
            resizeWidth: 360,
            resizeHeight: 204,
            resizeQuality: "low"
          }), Vt = document.createElement("canvas");
          Vt.width = Wt.width, Vt.height = Wt.height;
          const rr = Vt.getContext("2d", { alpha: !1 });
          if (rr) {
            rr.drawImage(Wt, 0, 0, Vt.width, Vt.height), Wt.close?.();
            let Ot = await new Promise((mr) => Vt.toBlob(mr, "image/webp", 0.58));
            if (Ot || (Ot = await new Promise((mr) => Vt.toBlob(mr, "image/jpeg", 0.58))), Ot) {
              const mr = URL.createObjectURL(Ot);
              Al.set(D, mr), _(s, {
                ...l(s),
                [D]: mr
              }, !0);
              return;
            }
          }
          Wt.close?.();
        }
        Al.set(D, ve), _(s, {
          ...l(s),
          [D]: ve
        }, !0);
      } catch {
        _(s, {
          ...l(s),
          [D]: ve
        }, !0);
      }
  }
  async function ne() {
    try {
      _(d, await r().storage?.storageEstimate?.() || null, !0);
    } catch {
      _(d, null);
    }
    try {
      _(p, await navigator.storage?.persisted?.() ?? null, !0);
    } catch {
    }
    if (!l(v)) {
      const D = Math.max(10, Math.round((l(d)?.quota || 0) / 1073741824 * 10) / 10);
      _(m, r().prefs.virtualDiskGb || D, !0);
    }
  }
  async function Se() {
    _(w, !0), _(v, "");
    const D = Math.max(1, Math.min(1024, Number(l(m)) || 10));
    _(m, D, !0);
    try {
      navigator.storage?.persist && await navigator.storage.persist(), _(p, await navigator.storage?.persisted?.() ?? l(p), !0);
      const Y = r().storage;
      Y?.setSystemMetadata && await Y.setSystemMetadata("virtualDiskGb", D), r().prefs.virtualDiskGb = D, r().savePrefs(), _(d, await r().storage?.storageEstimate?.() || l(d), !0);
      const he = (l(d)?.quota || 0) / 1073741824;
      _(v, `Disk size set to ${D} GB in HummingOS. This browser allows about ${he.toFixed(1)} GB of storage for this site, so the real limit is ${Math.min(D, he).toFixed(1)} GB.`);
    } catch (Y) {
      _(v, Y instanceof Error ? Y.message : String(Y), !0);
    } finally {
      _(w, !1);
    }
  }
  async function Ie() {
    if (await r().confirm({
      title: "Clear all HummingOS data?",
      message: "This removes files, apps, accounts and settings stored in this browser.",
      confirmLabel: "Clear data",
      danger: !0
    }))
      try {
        if (navigator.storage?.getDirectory) {
          const D = await navigator.storage.getDirectory();
          for await (const [Y] of D.entries()) try {
            await D.removeEntry(Y, { recursive: !0 });
          } catch {
          }
        }
        r().showToast("Browser data cleared. Reload to start fresh.");
      } catch (D) {
        r().showToast(D instanceof Error ? D.message : String(D), "error");
      }
  }
  ar(() => {
    let D = !1;
    return (async () => {
      for (const Y of ea) {
        if (D) return;
        Y.file && await ue(Y.id, Y.file);
      }
    })(), ne(), (async () => {
      try {
        const Y = r().storage, he = Number(await Y?.getSystemMetadata?.("virtualDiskGb", 0));
        he > 0 ? _(m, he, !0) : _(m, r().prefs.virtualDiskGb || l(m), !0), _(y, r().prefs.accentColor || "#2f7fb8", !0);
      } catch {
      }
    })(), () => {
      D = !0;
    };
  });
  function Ne() {
    r().setWallpaper(l(i)), r().showToast("Desktop background applied");
  }
  async function q(D) {
    const Y = D.currentTarget, he = Y.files?.[0];
    if (Y.value = "", !(!he || !l(B))) {
      _(u, ""), _(f, !0);
      try {
        await r().updateAvatar(l(B).id, he);
      } catch (ve) {
        _(u, ve instanceof Error ? ve.message : String(ve), !0);
      } finally {
        _(f, !1);
      }
    }
  }
  async function K() {
    if (l(B)) {
      _(u, "");
      try {
        await r().removeAvatar(l(B).id);
      } catch (D) {
        _(u, D instanceof Error ? D.message : String(D), !0);
      }
    }
  }
  async function ie(D) {
    const Y = D.currentTarget, he = Y.files?.[0];
    if (Y.value = "", !!he) {
      _(h, !0);
      try {
        const ve = new Uint8Array(await he.arrayBuffer());
        await r().promptInstallHmng(ve, he.name);
      } catch (ve) {
        r().showToast(ve instanceof Error ? ve.message : String(ve), "error");
      } finally {
        _(h, !1);
      }
    }
  }
  async function oe(D) {
    const Y = D.currentTarget, he = Y.files?.[0];
    if (Y.value = "", !!he)
      try {
        if (he.size > 4194304) throw new Error("HTML apps up to 4 MB can be imported here. Use an HMNG package for larger apps.");
        const ve = await he.text();
        await r().installHtmlText(ve, he.name);
      } catch (ve) {
        r().showToast(ve instanceof Error ? ve.message : String(ve), "error");
      }
  }
  function Te(D, Y) {
    const he = D.grantedPermissions || [], ve = he.includes(Y) ? he.filter((ht) => ht !== Y) : [...he, Y];
    r().setAppPermissions(D.id, ve);
  }
  function ce(D) {
    return D.runtime === "hmng" ? "HMNG executable" : "HTML application";
  }
  function xe(D) {
    r().prefs.taskbarTransparency = Math.max(0, Math.min(90, Number(D) || 0));
  }
  function Oe(D) {
    r().prefs.appCornerRadius = Math.max(0, Math.min(16, Math.round(Number(D) || 0)));
  }
  function Le(D) {
    r().prefs.appIconRadius = Math.max(0, Math.min(50, Math.round(Number(D) || 0)));
  }
  var Ve = Cx(), Je = I(Ve), st = g(I(Je), 2), Ee = g(I(st), 2);
  Ze(Ee), x(st);
  var Re = g(st, 2);
  qe(Re, 17, () => O, Ki, (D, Y) => {
    var he = vx();
    let ve;
    var ht = L(he, !0);
    V(() => {
      X(he, "data-settings-jump", l(Y)), ve = Ue(he, 1, "", null, ve, { active: l(b) === l(Y) }), F(ht, T[l(Y)] || l(Y));
    }), z("click", he, () => R(l(Y))), C(D, he);
  }), x(Je);
  var ut = g(Je, 2), gt = I(ut), Ke = g(gt, 2), de = g(I(Ke), 2), N = I(de), J = I(N), Ae = (D) => {
    var Y = gx();
    V(() => X(Y, "src", r().avatar)), C(D, Y);
  }, P = (D) => {
    var Y = Or();
    V((he) => F(Y, he), [() => Vs(r().displayName)]), C(D, Y);
  };
  fe(J, (D) => {
    r().avatar ? D(Ae) : D(P, -1);
  }), x(N);
  var ee = g(N, 2), ge = I(ee), ye = L(ge, !0);
  x(ee);
  var Be = g(ee, 2), zt = L(Be, !0);
  x(de);
  var Gt = g(de, 2), lr = I(Gt);
  et(lr, (D) => a = D, () => a);
  var Lt = g(lr, 2), ft = L(Lt, !0), at = g(Lt, 2), Q = (D) => {
    var Y = wx();
    V(() => Y.disabled = l(f)), z("click", Y, K), C(D, Y);
  };
  fe(at, (D) => {
    l(B)?.avatar && D(Q);
  }), x(Gt);
  var ke = g(Gt, 2), tt = (D) => {
    var Y = bx(), he = L(Y, !0);
    V(() => F(he, l(u))), C(D, Y);
  };
  fe(ke, (D) => {
    l(u) && D(tt);
  });
  var Ct = g(ke, 2), At = g(I(Ct), 2);
  Ze(At), x(Ct);
  var rt = g(Ct, 2), jt = g(I(rt), 2);
  qe(jt, 21, () => K1, (D) => D.value, (D, Y) => {
    var he = _x(), ve = L(he, !0), ht = {};
    V((tr) => {
      F(ve, l(Y).label), ht !== (ht = tr) && (he.value = (he.__value = ht) ?? "");
    }, [() => String(l(Y).value)]), C(D, he);
  }), x(jt);
  var Hr;
  zs(jt), x(rt), x(Ke);
  var on = g(Ke, 2), ln = g(I(on), 2);
  qe(ln, 21, () => gp, (D) => D.id, (D, Y) => {
    var he = yx(), ve = I(he), ht = g(ve, 1, !0);
    x(he), V(() => {
      Ue(he, 1, Jt(r().prefs.theme === l(Y).id ? "selected" : "")), X(he, "data-theme-choice", l(Y).id), Ue(ve, 1, `swatch ${l(Y).id ?? ""}`), F(ht, l(Y).label);
    }), z("click", he, () => r().setTheme(l(Y).id)), C(D, he);
  }), x(ln);
  var Xn = g(ln, 2), as = g(I(Xn), 2);
  Ze(as), x(Xn);
  var os = g(Xn, 2), jr = g(I(os), 2), Oi = I(jr);
  Oi.value = Oi.__value = "90";
  var ls = g(Oi);
  ls.value = ls.__value = "100";
  var Pi = g(ls);
  Pi.value = Pi.__value = "110";
  var _a = g(Pi);
  _a.value = _a.__value = "120", x(jr);
  var Qn;
  zs(jr), x(os);
  var cs = g(os, 2), Ar = g(I(cs), 2), ei = I(Ar);
  ei.value = ei.__value = "75";
  var Mi = g(ei);
  Mi.value = Mi.__value = "80";
  var cn = g(Mi);
  cn.value = cn.__value = "90";
  var Ni = g(cn);
  Ni.value = Ni.__value = "100";
  var us = g(Ni);
  us.value = us.__value = "110";
  var fs = g(us);
  fs.value = fs.__value = "125";
  var ya = g(fs);
  ya.value = ya.__value = "150", x(Ar);
  var ti;
  zs(Ar), x(cs);
  var zi = g(cs, 2), Ci = g(I(zi), 2);
  Ze(Ci), x(zi);
  var Di = g(zi, 2), ds = g(I(Di), 2);
  Ze(ds), x(Di);
  var hs = g(Di, 2), Sn = g(I(hs), 2);
  Ze(Sn);
  var ps = g(Sn, 2), Zo = L(ps);
  x(hs);
  var ms = g(hs, 2), ri = g(I(ms), 2);
  Ze(ri);
  var qo = g(ri, 2), Go = L(qo);
  x(ms);
  var ka = g(ms, 2), vs = g(I(ka), 2);
  Ze(vs), x(ka), x(on);
  var gs = g(on, 2), ni = g(I(gs), 2);
  qe(ni, 21, () => ea, (D) => D.id, (D, Y) => {
    var he = xx(), ve = I(he), ht = (rr) => {
      var Ot = kx();
      V(() => {
        X(Ot, "src", l(s)[l(Y).id] || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="), X(Ot, "data-wallpaper-preview", l(Y).id);
      }), C(rr, Ot);
    }, tr = (rr) => {
      var Ot = Sx();
      V(() => X(Ot, "data-wallpaper-preview", l(Y).id)), C(rr, Ot);
    };
    fe(ve, (rr) => {
      l(Y).file ? rr(ht) : rr(tr, -1);
    });
    var Wt = g(ve, 2), Vt = L(Wt, !0);
    x(he), V(() => {
      Ue(he, 1, Jt(l(i) === l(Y).id ? "selected" : "")), X(he, "data-wall-choice", l(Y).id), F(Vt, l(Y).label);
    }), z("click", he, () => {
      _(n, l(Y).id, !0);
    }), C(D, he);
  }), x(ni);
  var ws = g(ni, 2), Sa = I(ws), Vo = L(Sa, !0), xa = g(Sa, 2);
  x(ws), x(gs);
  var bs = g(gs, 2), ii = g(I(bs), 2), si = I(ii), Aa = g(si, 2);
  x(ii);
  var _s = g(ii, 2), ys = g(I(_s), 2);
  Ze(ys), x(_s);
  var ks = g(_s, 2), Ss = g(I(ks), 2);
  Ze(Ss), x(ks);
  var xs = g(ks, 2), ai = g(I(xs), 2);
  Ze(ai);
  var Ko = g(ai, 2), Jo = L(Ko);
  x(xs);
  var As = g(xs, 2), E = g(I(As), 2), M = I(E);
  M.value = M.__value = "small";
  var H = g(M);
  H.value = H.__value = "normal";
  var te = g(H);
  te.value = te.__value = "large", x(E);
  var pe;
  zs(E), x(As);
  var me = g(As, 2), we = g(I(me), 2);
  Ze(we), x(me);
  var We = g(me, 2), ze = g(I(We), 2);
  Ze(ze), x(We), x(bs);
  var Pe = g(bs, 2), Qe = g(I(Pe), 2), It = g(I(Qe), 2);
  Ze(It), x(Qe);
  var nt = g(Qe, 2), bt = g(I(nt), 2);
  Ze(bt), x(nt);
  var _t = g(nt, 2), dt = L(_t);
  x(Pe);
  var Bt = g(Pe, 2), Br = g(I(Bt), 2), Rt = g(I(Br), 2), un = I(Rt);
  un.value = un.__value = "normal";
  var fn = g(un);
  fn.value = fn.__value = "about:blank";
  var Li = g(fn);
  Li.value = Li.__value = "blob", x(Rt);
  var Ri;
  zs(Rt), x(Br), tn(2), x(Bt);
  var Fi = g(Bt, 2), oi = g(I(Fi), 2), Is = I(oi);
  et(Is, (D) => o = D, () => o);
  var $i = g(Is, 2);
  et($i, (D) => c = D, () => c);
  var Es = g($i, 2), Ia = g(Es, 2);
  x(oi);
  var ot = g(oi, 2), lt = (D) => {
    var Y = Ax(), he = I(Y), ve = L(he), ht = g(he, 2), tr = L(ht, !0), Wt = g(ht, 2);
    x(Y), V((Vt) => {
      jn(ve, `width:${l(ae)}%`), F(tr, Vt);
    }, [() => l(d)?.quota ? `${U(l(d).usage)} used of ${U(l(d).quota)}` : "Storage usage is not available."]), z("click", Wt, () => {
      ne();
    }), C(D, Y);
  };
  fe(ot, (D) => {
    r().storage?.storageEstimate && D(lt);
  });
  var Wr = g(ot, 2), li = (D) => {
    var Y = Mx();
    qe(Y, 21, () => l(le), (he) => he.id, (he, ve) => {
      var ht = Px(), tr = I(ht), Wt = I(tr), Vt = (vr) => {
        var Ir = Ix(), Ps = I(Ir);
        Ii(Ps, {
          get app() {
            return l(ve);
          },
          get hummingbird() {
            return r().prefs.hummingbirdIcons;
          }
        }), x(Ir), C(vr, Ir);
      }, rr = /* @__PURE__ */ be(() => bo(l(ve)));
      fe(Wt, (vr) => {
        l(rr) && vr(Vt);
      });
      var Ot = g(Wt, 2), mr = I(Ot), Vp = L(mr, !0), Kp = g(mr, 2), Jp = L(Kp);
      x(Ot), x(tr);
      var _u = g(tr, 2), Yp = (vr) => {
        var Ir = Tx();
        qe(Ir, 20, () => l(ve).permissions, (Ps) => Ps, (Ps, Ms) => {
          var Ta = Ex(), Oa = I(Ta);
          Ze(Oa);
          var em = g(Oa, 2), tm = L(em, !0);
          x(Ta), V((rm, nm, im) => {
            X(Ta, "title", rm), gr(Oa, nm), F(tm, im);
          }, [
            () => ic(Ms)?.description || "",
            () => (l(ve).grantedPermissions || []).includes(Ms),
            () => ic(Ms)?.title || Ms
          ]), z("change", Oa, () => Te(l(ve), Ms)), C(Ps, Ta);
        }), x(Ir), C(vr, Ir);
      }, Xp = (vr) => {
        var Ir = Ox();
        C(vr, Ir);
      };
      fe(_u, (vr) => {
        l(ve).permissions.length ? vr(Yp) : vr(Xp, -1);
      });
      var yu = g(_u, 2), ku = I(yu), Qp = g(ku, 2);
      x(yu), x(ht), V((vr, Ir) => {
        F(Vp, l(ve).name), F(Jp, `v${l(ve).version ?? ""} · ${vr ?? ""} · ${Ir ?? ""}${l(ve).signed ? " · signed" : ""}`);
      }, [() => ce(l(ve)), () => l(ve).source === "custom" ? "HTML/custom app" : l(ve).packageSize ? U(l(ve).packageSize) : "installed"]), z("click", ku, () => r().openApp(l(ve).id)), z("click", Qp, () => {
        r().uninstallApp(l(ve).id);
      }), C(he, ht);
    }), x(Y), C(D, Y);
  }, ci = (D) => {
    var Y = Nx();
    C(D, Y);
  };
  fe(Wr, (D) => {
    l(le).length ? D(li) : D(ci, -1);
  }), x(Fi);
  var Ts = g(Fi, 2), dn = g(I(Ts), 2), Os = g(I(dn), 2);
  Ze(Os), tn(2), x(dn);
  var Yo = g(dn, 2), Ea = I(Yo), Op = L(Ea, !0), Pp = g(Ea, 2);
  x(Yo);
  var hu = g(Yo, 2), Mp = (D) => {
    var Y = zx(), he = L(Y, !0);
    V(() => F(he, l(v))), C(D, Y);
  };
  fe(hu, (D) => {
    l(v) && D(Mp);
  });
  var Xo = g(hu, 2), pu = I(Xo), Np = L(pu), zp = g(pu, 2), Cp = L(zp);
  x(Xo);
  var Dp = g(Xo, 2), Lp = L(Dp);
  x(Ts);
  var Qo = g(Ts, 2), mu = g(I(Qo), 2), el = I(mu), Rp = g(I(el)), Fp = L(Rp, !0);
  x(el);
  var tl = g(el, 2), $p = g(I(tl)), Hp = L($p, !0);
  x(tl);
  var rl = g(tl, 2), jp = g(I(rl)), Bp = L(jp, !0);
  x(rl);
  var nl = g(rl, 2), Wp = g(I(nl)), Up = L(Wp, !0);
  x(nl);
  var vu = g(nl, 2), Zp = g(I(vu)), qp = L(Zp, !0);
  x(vu), x(mu), x(Qo);
  var gu = g(Qo, 2), wu = g(I(gu), 2), bu = I(wu), Gp = g(bu, 2);
  x(wu), x(gu), x(ut), et(ut, (D) => k = D, () => k), x(Ve), V((D, Y, he, ve) => {
    X(gt, "hidden", !l(S)), F(ye, r().displayName), F(zt, l(B) ? "Switch account" : "Sign in"), Lt.disabled = !l(B) || l(f), F(ft, l(f) ? "Saving picture…" : l(B)?.avatar ? "Change picture" : "Choose profile picture"), gr(At, r().prefs.lockOnOpen), Hr !== (Hr = D) && (jt.value = (jt.__value = Hr) ?? "", Hi(jt, Hr)), ji(as, l(y)), Qn !== (Qn = Y) && (jr.value = (jr.__value = Qn) ?? "", Hi(jr, Qn)), ti !== (ti = he) && (Ar.value = (Ar.__value = ti) ?? "", Hi(Ar, ti)), gr(Ci, r().prefs.hummingbirdIcons), gr(ds, r().prefs.monochromeIcons), ji(Sn, r().prefs.appCornerRadius), F(Zo, `${r().prefs.appCornerRadius ?? ""}px`), ji(ri, r().prefs.appIconRadius), F(Go, `${r().prefs.appIconRadius ?? ""}%`), gr(vs, r().prefs.animations), F(Vo, l(i) === r().prefs.wallpaper ? "Current background" : "Background selected — not applied yet"), xa.disabled = l(i) === r().prefs.wallpaper, Ue(si, 1, Jt(r().prefs.taskbarMode === "docked" ? "selected" : "")), Ue(Aa, 1, Jt(r().prefs.taskbarMode === "floating" ? "selected" : "")), gr(ys, r().prefs.taskbarLiquidGlass), gr(Ss, r().prefs.taskbarAutoHide), ji(ai, r().prefs.taskbarTransparency), F(Jo, `${r().prefs.taskbarTransparency ?? ""}%`), pe !== (pe = r().prefs.taskbarIconSize) && (E.value = (E.__value = pe) ?? "", Hi(E, pe)), gr(we, r().prefs.taskbarShowSeconds), gr(ze, r().prefs.clock24Hour), gr(It, r().prefs.showDesktopIcons), gr(bt, r().prefs.reduceMotion), Ri !== (Ri = r().prefs.browserOpenMode) && (Rt.value = (Rt.__value = Ri) ?? "", Hi(Rt, Ri)), Es.disabled = l(h), Ia.disabled = l(h), ji(Os, l(m)), Ea.disabled = l(w), F(Op, l(w) ? "Applying…" : "Set disk size"), jn(Np, `width:${l(ae)}%`), F(Cp, `${ve ?? ""} · ${r().storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"}${l(p) === null ? "" : l(p) ? " · persistent" : " · best effort"}`), F(Fp, r().networkInfo.protocol), F(Hp, r().networkInfo.host || "Local file"), F(Bp, r().networkInfo.origin), F(Up, r().networkInfo.proxy), F(qp, r().networkInfo.webSocket);
  }, [
    () => String(r().prefs.autoLockMinutes),
    () => String(r().prefs.fontScale),
    () => String(r().prefs.zoomLevel),
    () => l(d)?.quota ? `${U(l(d).usage)} used of ${U(l(d).quota)} available (${l(ae)}%)` : "Storage usage is not available in this browser."
  ]), Xt(Ee, () => l(A), (D) => _(A, D)), Yt("scroll", ut, j), z("click", Be, () => r().openSignInPrompt()), z("change", lr, q), z("click", Lt, () => a?.click()), z("change", At, (D) => r().setLockOnOpen(D.currentTarget.checked)), z("change", jt, (D) => r().setAutoLockMinutes(Number(D.currentTarget.value))), z("input", as, (D) => {
    _(y, D.currentTarget.value, !0), r().setPref("accentColor", l(y));
  }), z("change", jr, (D) => r().setPref("fontScale", Number(D.currentTarget.value))), z("change", Ar, (D) => r().setZoomLevel(Number(D.currentTarget.value))), z("change", Ci, (D) => r().setPref("hummingbirdIcons", D.currentTarget.checked)), z("change", ds, (D) => r().setPref("monochromeIcons", D.currentTarget.checked)), z("input", Sn, (D) => Oe(Number(D.currentTarget.value))), z("change", Sn, () => r().savePrefs()), z("input", ri, (D) => Le(Number(D.currentTarget.value))), z("change", ri, () => r().savePrefs()), z("change", vs, (D) => r().setPref("animations", D.currentTarget.checked)), z("click", xa, Ne), z("click", si, () => r().setPref("taskbarMode", "docked")), z("click", Aa, () => r().setPref("taskbarMode", "floating")), z("change", ys, (D) => r().setPref("taskbarLiquidGlass", D.currentTarget.checked)), z("change", Ss, (D) => r().setPref("taskbarAutoHide", D.currentTarget.checked)), z("input", ai, (D) => xe(Number(D.currentTarget.value))), z("change", ai, () => r().savePrefs()), z("change", E, (D) => r().setPref("taskbarIconSize", D.currentTarget.value)), z("change", we, (D) => r().setPref("taskbarShowSeconds", D.currentTarget.checked)), z("change", ze, (D) => r().setPref("clock24Hour", D.currentTarget.checked)), z("change", It, (D) => r().setPref("showDesktopIcons", D.currentTarget.checked)), z("change", bt, (D) => r().setReduceMotion(D.currentTarget.checked)), z("click", dt, () => {
    r().resetPrefs(), _(y, r().prefs.accentColor, !0), r().showToast("Desktop settings reset");
  }), z("change", Rt, (D) => {
    r().prefs.browserOpenMode = D.currentTarget.value, r().savePrefs();
  }), z("change", Is, ie), z("change", $i, oe), z("click", Es, () => o?.click()), z("click", Ia, () => c?.click()), z("input", Os, (D) => {
    _(m, Number(D.currentTarget.value) || 10, !0);
  }), z("click", Ea, Se), z("click", Pp, () => {
    ne();
  }), z("click", Lp, () => {
    Ie();
  }), z("click", bu, () => r().logout()), z("click", Gp, () => r().returnToStartup()), C(e, Ve), vt();
}
Ht([
  "click",
  "change",
  "input"
]);
var Lx = /* @__PURE__ */ W('<div class="about-app"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/> <h2>HummingOS</h2> <dl><div><dt>Environment</dt><dd>JavaScript only</dd></div> <div><dt>Platform</dt><dd> </dd></div> <div><dt>Storage</dt><dd> </dd></div> <div><dt>Desktop</dt><dd>HummingOS shell (Svelte 5)</dd></div> <div><dt>Applications</dt><dd> </dd></div> <div><dt>Executables</dt><dd>HMNG packages · HTML apps</dd></div></dl> <p class="about-credit">Original code and materials by humming[bird]Tech. Used and modified under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p></div>');
function Rx(e, t) {
  mt(t, !0);
  var r = Lx(), n = g(I(r), 4), i = g(I(n), 2), s = g(I(i)), a = L(s);
  x(i);
  var o = g(i, 2), c = g(I(o)), u = L(c, !0);
  x(o);
  var f = g(o, 4), d = g(I(f)), h = L(d);
  x(f), tn(2), x(n), tn(2), x(r), V(() => {
    F(a, `HummingOS ${t.controller.version ?? ""}`), F(u, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), F(h, `${t.controller.apps.length ?? ""} registered`);
  }), C(e, r), vt();
}
var ss = [
  0,
  97,
  115,
  109,
  1,
  0,
  0,
  0
], Fx = [...ss], $x = [
  ...ss,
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
], Hx = [
  ...ss,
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
], jx = [
  ...ss,
  5,
  4,
  1,
  3,
  1,
  1
], Bx = [
  ...ss,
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
], Wx = [
  0,
  97,
  115,
  109,
  13,
  0,
  1,
  0
], Ux = [
  ...ss,
  5,
  3,
  1,
  4,
  1
];
function fi(e) {
  try {
    return typeof WebAssembly > "u" || typeof WebAssembly.validate != "function" ? !1 : WebAssembly.validate(new Uint8Array(e));
  } catch {
    return !1;
  }
}
var Il = null;
function yp(e = !1) {
  if (Il && !e) return Il;
  const t = typeof WebAssembly < "u", r = typeof SharedArrayBuffer < "u", n = typeof globalThis < "u" && globalThis.crossOriginIsolated === !0, i = {
    core: t && fi(Fx),
    gc: t && fi(Hx),
    simd: t && fi($x),
    threads: t && r && n && fi(jx),
    exceptions: t && fi(Bx),
    componentModel: t && fi(Wx),
    memory64: t && fi(Ux),
    crossOriginIsolated: n
  };
  return Il = i, i;
}
function Zx(e, t) {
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
    throw new re("HMNG_CAPABILITY", "No entry variant matches the capabilities of this browser.");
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
  throw new re("HMNG_MANIFEST_INVALID", "The manifest does not define an entry point.");
}
var El = {
  wasm: "core",
  "wasm-gc": "gc",
  "wasm-simd": "simd",
  "wasm-threads": "threads",
  "wasm-exceptions": "exceptions",
  "wasm-component": "componentModel"
}, qx = /* @__PURE__ */ new Set([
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
function Gx(e, t) {
  if (e.requiredRuntimes?.length) return e.requiredRuntimes;
  const r = /* @__PURE__ */ new Set();
  if (e.entry.html && r.add("html"), (e.entry.module || e.entry.worker) && r.add("esm"), e.entry.worker && r.add("worker"), e.entry.variant) for (const n of Object.values(e.entry.variant))
    n.html && r.add("html"), n.module && r.add("esm");
  for (const n of t?.modules || [])
    n.type.startsWith("wasm") && r.add("wasm"), (n.type === "wasm-gc" || n.type === "wasmgc") && r.add("wasm-gc"), n.type === "wasm-component" && r.add("wasm-component"), n.type === "webcomponent" && r.add("webcomponents");
  return Array.from(r);
}
function Vx(e, t, r) {
  const n = [], i = [], s = !!(e.entry.variant && (e.entry.variant.default || e.entry.variant["no-wasm-gc"]));
  e.compatibility?.minRuntime && z0("1.0.0", e.compatibility.minRuntime) < 0 && (n.push("runtime"), i.push(`This application needs HummingOS runtime ${e.compatibility.minRuntime} or newer.`));
  for (const o of Gx(e, r)) {
    if (o in El) {
      if (!t[El[o]]) {
        const c = o === "wasm" ? "WebAssembly" : o.replace("wasm-", "WebAssembly ").toUpperCase();
        if (s && o !== "wasm") {
          i.push(`${c} is not available in this browser; the fallback build will be used.`);
          continue;
        }
        n.push(o);
        const u = o === "wasm-threads" && !t.crossOriginIsolated ? "it needs a cross-origin isolated page for shared memory" : "this browser does not support it";
        i.push(`This application needs ${c}, but ${u}.`);
      }
      continue;
    }
    qx.has(o) || (n.push(o), i.push(`This application needs the "${o}" runtime, which this version of HummingOS does not support.`));
  }
  const a = e.capabilities?.wasm;
  if (a) {
    const o = [
      [
        "wasm-gc",
        a.gc,
        "WebAssembly GC"
      ],
      [
        "wasm-simd",
        a.simd,
        "WebAssembly SIMD"
      ],
      [
        "wasm-threads",
        a.threads,
        "WebAssembly threads"
      ],
      [
        "wasm-exceptions",
        a.exceptions,
        "WebAssembly exception handling"
      ],
      [
        "wasm-component",
        a.componentModel,
        "WebAssembly component model"
      ]
    ];
    for (const [c, u, f] of o)
      u && (t[El[c]] || n.includes(c) || (s ? i.push(`${f} is not available in this browser; the fallback build will be used.`) : (n.push(c), i.push(`This application needs ${f}, which this browser does not support.`))));
  }
  return {
    ok: n.length === 0,
    missing: n,
    messages: i
  };
}
var Kx = [
  "app/",
  "index/",
  "META-INF/"
], Jx = /* @__PURE__ */ new Set([
  "mimetype",
  "hmng.json",
  "integrity.json"
]);
function Zf(e) {
  let t = String(e || "").replace(/\\/g, "/");
  for (; t.startsWith("./"); ) t = t.slice(2);
  return t = t.replace(/^\/+/, ""), !t || Jx.has(t) || Kx.some((r) => t.startsWith(r)) ? t : "app/" + t;
}
var kp = `:root{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="light"]{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="dark"]{color-scheme:dark;--hummingos-bg:#1b2128;--hummingos-surface:#202730;--hummingos-surface-2:#252c35;--hummingos-text:#e7edf3;--hummingos-muted:#a9b5c0;--hummingos-border:#3a4652;--hummingos-accent:#5b9fd4;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#00000066}
html{background-color:var(--hummingos-bg);color:var(--hummingos-text)}`;
function _i(e) {
  const t = (typeof e == "string" ? e : e && typeof e == "object" && "theme" in e ? String(e.theme ?? "") : "").trim().toLowerCase();
  return t === "night" || t === "graphite" || t === "forest" || t === "dark" ? "dark" : "light";
}
function So(e) {
  return _i(e) === "dark" ? "#1b2128" : "#f4f7fb";
}
var Yx = `(function () {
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
function Xx(e, t) {
  const r = _i(t), n = `<style id="hummingos-theme">${kp}</style><script data-hummingos-theme-bootstrap>window.__HUMMINGOS_THEME__=${JSON.stringify(r)};${Yx}<\/script>`, i = String(e ?? ""), s = /<head\b[^>]*>/i.exec(i);
  if (s) {
    const o = s.index + s[0].length;
    return i.slice(0, o) + n + i.slice(o);
  }
  const a = /<html\b[^>]*>/i.exec(i);
  if (a) {
    const o = a.index + a[0].length;
    return i.slice(0, o) + n + i.slice(o);
  }
  return n + i;
}
var Qx = 33554432;
function e2(e, t) {
  const r = String(e || "").toLowerCase();
  return t.some((n) => {
    const i = String(n || "").toLowerCase().trim();
    if (!i) return !1;
    if (i.startsWith("*.")) {
      const s = i.slice(1), a = i.slice(2);
      return r.endsWith(s) || r === a;
    }
    return r === i;
  });
}
async function t2(e, t) {
  const r = (t.method || "GET").toUpperCase(), n = await fetch(e, {
    method: r,
    headers: t.headers,
    body: r === "GET" || r === "HEAD" ? void 0 : t.body ?? void 0
  }), i = new Uint8Array(await n.arrayBuffer()), s = [];
  return n.headers.forEach((a, o) => s.push([o, a])), {
    ok: n.ok,
    status: n.status,
    statusText: n.statusText,
    url: n.url || e,
    headers: s,
    bytes: i
  };
}
function r2(e) {
  const { host: t } = e, r = e.extras || {};
  let n = e.iframe, i = e.token, s = new Set(e.permissions || []), a = !1;
  const o = () => {
    try {
      return n.contentWindow;
    } catch {
      return null;
    }
  }, c = (m) => {
    if (a) return;
    const w = o();
    if (w)
      try {
        w.postMessage(m, "*");
      } catch {
      }
  }, u = (m, w) => {
    c({
      __hummingosEvent: !0,
      token: i,
      name: m,
      detail: w === void 0 ? null : w
    });
  }, f = (m) => {
    if (!s.has(m)) throw new re("HMNG_PERMISSION_DENIED", `Permission "${m}" is not granted to "${e.app.name}". Enable it in HummingOS application settings.`);
  }, d = async (m, w) => {
    switch (m) {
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
        const v = Math.max(160, Math.min(8192, Math.round(Number(w.width) || 0))), y = Math.max(160, Math.min(8192, Math.round(Number(w.height) || 0)));
        if (!Number.isFinite(v) || !Number.isFinite(y) || v <= 0 || y <= 0) throw new re("HMNG_BAD_REQUEST", "Window size must be a positive number.");
        return t.window.resize(v, y), !0;
      }
      case "notify":
        return f("notifications"), t.notify(String(w.title ?? "").slice(0, 120), w.body === void 0 || w.body === null ? void 0 : String(w.body).slice(0, 400)), !0;
      case "storage.get": {
        f("storage");
        const v = await t.storage.get(String(w.key ?? ""));
        return { value: v === void 0 ? null : v };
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
        const v = await t.files.read(String(w.path ?? ""));
        if (v == null) return { data: null };
        const y = v instanceof Uint8Array ? v : new Uint8Array(v);
        return { data: fa(y) };
      }
      case "fs.writeFile": {
        f("storage");
        const v = String(w.path ?? ""), y = w.data === void 0 || w.data === null ? "" : String(w.data), k = w.encoding === "base64" ? go(y) : y;
        return await t.files.write(v, k), !0;
      }
      case "fs.list":
        return f("storage"), { entries: await t.files.list(w.prefix ? String(w.prefix) : void 0) };
      case "fs.remove":
        return f("storage"), await t.files.remove(String(w.path ?? "")), !0;
      case "downloads.save": {
        f("downloads");
        const v = w.data === void 0 || w.data === null ? "" : String(w.data), y = w.encoding === "base64" ? go(v) : new TextEncoder().encode(v), k = new Blob([y], { type: String(w.mime || "application/octet-stream") });
        return t.download(String(w.name || "download").replace(/[\\/:*?"<>|]/g, "_"), k), !0;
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
        const v = String(w.permission || "");
        return s.has(v) ? { granted: !0 } : {
          granted: !1,
          reason: "Permissions are granted by the user when the application is installed. Enable this permission in HummingOS application settings."
        };
      }
      case "wasm.features":
        return { features: r.wasmFeatures ? await r.wasmFeatures() : { core: typeof WebAssembly < "u" } };
      case "network.fetch": {
        f("network");
        let v;
        try {
          v = new URL(String(w.url ?? ""));
        } catch {
          throw new re("HMNG_BAD_REQUEST", "Network requests need an absolute http or https URL.");
        }
        if (v.protocol !== "http:" && v.protocol !== "https:") throw new re("HMNG_PERMISSION_DENIED", `The "${v.protocol}" URL scheme is not allowed for network requests.`);
        if (r.allowedHosts && r.allowedHosts.length && !e2(v.hostname, r.allowedHosts)) throw new re("HMNG_PERMISSION_DENIED", `"${v.hostname}" is not in the allowed host list of this application.`);
        const y = {};
        if (w.headers && typeof w.headers == "object") for (const [S, O] of Object.entries(w.headers)) y[S] = String(O);
        const k = {
          method: String(w.method || "GET").toUpperCase(),
          headers: y,
          body: w.body === null || w.body === void 0 ? null : String(w.body)
        }, b = r.fetch ? await r.fetch(v.href, k) : await t2(v.href, k), A = r.maxFetchBytes || Qx;
        if (b.bytes.byteLength > A) throw new re("HMNG_BAD_REQUEST", "The network response is too large for a sandboxed application.");
        return {
          ok: b.ok,
          status: b.status,
          statusText: b.statusText,
          url: b.url,
          headers: b.headers,
          body: fa(b.bytes)
        };
      }
      case "dialog.message": {
        const v = String(w.title ?? "").slice(0, 120), y = String(w.text ?? "").slice(0, 2e3);
        return r.dialogMessage ? await r.dialogMessage(v, y) : t.notify(v || e.app.name, y), { ok: !0 };
      }
      default:
        throw new re("HMNG_BAD_REQUEST", `Unknown HummingOS SDK method: "${m}".`);
    }
  }, h = (m) => {
    if (a) return;
    const w = o();
    if (!w || m.source !== w) return;
    const v = m.data;
    if (!v || typeof v != "object" || v.__hummingos !== !0 || v.token !== i) return;
    const y = v.id, k = String(v.method || ""), b = v.params && typeof v.params == "object" ? v.params : {};
    Promise.resolve().then(() => d(k, b)).then((A) => c({
      __hummingosReply: !0,
      token: i,
      id: y,
      ok: !0,
      result: A === void 0 ? null : A
    }), (A) => c({
      __hummingosReply: !0,
      token: i,
      id: y,
      ok: !1,
      error: {
        message: Yd(A),
        code: Bg(A) ? A.code : "HMNG_ERROR"
      }
    }));
  };
  window.addEventListener("message", h);
  const p = [];
  try {
    if (typeof t.onThemeChange == "function") {
      const m = t.onThemeChange((w) => u("theme", { theme: w }));
      typeof m == "function" && p.push(m);
    }
  } catch {
  }
  try {
    if (t.messages && typeof t.messages.subscribe == "function") {
      const m = t.messages.subscribe((w, v) => u("app-message", {
        from: w,
        payload: v
      }));
      typeof m == "function" && p.push(m);
    }
  } catch {
  }
  return {
    attach(m, w) {
      n = m, i = w;
    },
    setPermissions(m) {
      s = new Set(m || []), u("permissions", { permissions: Array.from(s) });
    },
    sendEvent: u,
    dispose() {
      if (!a) {
        a = !0, window.removeEventListener("message", h);
        for (const m of p.splice(0)) try {
          m();
        } catch {
        }
      }
    }
  };
}
function n2(e) {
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
  return i2.replace("__HUMMINGOS_CONFIG__", r);
}
var i2 = `(function () {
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
})();`, s2 = /(\b(?:import|export)\s+(?:[^'";]*?\s+from\s+)?)(['"])([^'"\n]+)\2/g, a2 = /(\bimport\s*\(\s*)(['"])([^'"\n]+)\2/g, o2 = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
function fc(e, t, r) {
  const n = (s) => {
    if (!s) return s;
    if (s.startsWith("hmng:/")) return "hmng:/" + (s.slice(6).startsWith("app/") ? s.slice(6) : "app/" + s.slice(6).replace(/^\/+/, ""));
    if (!s.startsWith("./") && !s.startsWith("../") && !s.startsWith("/")) return s;
    const a = s.split("#")[0].split("?")[0], o = Gh(t, a), c = [
      o,
      o + ".js",
      o + ".mjs",
      o + "/index.js"
    ];
    for (const u of c) if (u && r[u]) return "hmng:/" + u;
    return s;
  };
  let i = e.replace(s2, (s, a, o, c) => {
    const u = n(c);
    return u === c ? s : `${a}${o}${u}${o}`;
  });
  return i = i.replace(a2, (s, a, o, c) => {
    const u = n(c);
    return u === c ? s : `${a}${o}${u}${o}`;
  }), i;
}
function ra(e, t) {
  return `data:${jo(e)};base64,${fa(t[e])}`;
}
function hi(e, t, r) {
  if (!e) return null;
  const n = e.trim();
  if (!n || /^(data:|blob:|https?:|mailto:|javascript:|about:|#|\/\/)/i.test(n)) return null;
  if (n.startsWith("hmng:/")) {
    const a = n.slice(6).replace(/^\/+/, ""), o = a.startsWith("app/") ? a : "app/" + a;
    return r[o] ? o : null;
  }
  const i = n.split("#")[0].split("?")[0];
  if (!i) return null;
  let s;
  return i.startsWith("app/") ? s = i : i.startsWith("/") ? s = "app/" + i.replace(/^\/+/, "") : s = Gh(t, i), s && r[s] ? s : null;
}
function dc(e, t, r) {
  return e.replace(o2, (n, i, s) => {
    const a = hi(s, t, r);
    return a ? `url("${ra(a, r)}")` : n;
  });
}
function l2(e, t, r) {
  return e.split(",").map((n) => {
    const i = n.trim();
    if (!i) return i;
    const s = i.split(/\s+/), a = hi(s[0], t, r);
    return a && (s[0] = ra(a, r)), s.join(" ");
  }).join(", ");
}
function c2(e, t) {
  const r = t.includes("network"), n = e.network?.allowedHosts || [], i = r ? ["https:"] : [], s = [
    "'unsafe-inline'",
    "'unsafe-eval'",
    "'wasm-unsafe-eval'",
    "blob:",
    "data:"
  ], a = [
    "'unsafe-inline'",
    "blob:",
    "data:",
    ...r ? ["https:"] : []
  ], o = [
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
    for (const p of n) d.push(`https://${p}`, `http://${p}`);
  } else r ? d = [
    "blob:",
    "data:",
    "https:",
    "http:"
  ] : d = ["blob:", "data:"];
  const h = [
    "blob:",
    "data:",
    ...r ? ["https:"] : []
  ];
  return [
    "default-src 'none'",
    `script-src ${s.join(" ")}`,
    `style-src ${a.join(" ")}`,
    `img-src ${o.join(" ")}`,
    `media-src ${c.join(" ")}`,
    `font-src ${u.join(" ")}`,
    `connect-src ${d.join(" ")}`,
    `worker-src ${f.join(" ")}`,
    `child-src ${f.join(" ")}`,
    `frame-src ${h.join(" ")}`,
    "object-src 'none'"
  ].join("; ");
}
var u2 = `(function () {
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
function Sp() {
  const e = globalThis.crypto;
  if (e?.getRandomValues) {
    const t = /* @__PURE__ */ new Uint8Array(16);
    return e.getRandomValues(t), Array.from(t, (r) => r.toString(16).padStart(2, "0")).join("");
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function f2(e, t, r) {
  const n = Nf(e.name), i = "hmng:/" + r;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${n}</title><style>html,body{margin:0;height:100%;font-family:system-ui,sans-serif}#hmng-root{height:100%}</style></head>
<body data-hmng-entry="${t}"><div id="hmng-root"></div>
<script type="module">import '${Nf(i)}';<\/script>
</body>
</html>`;
}
function d2(e, t) {
  const r = e.head, n = r.querySelector("meta[charset]");
  let i = n || null;
  const s = n ? n.nextSibling : r.firstChild;
  for (const a of t)
    i ? r.insertBefore(a, i.nextSibling) : r.insertBefore(a, s), i = a;
}
function h2(e, t, r, n) {
  const i = new DOMParser();
  let s;
  try {
    s = i.parseFromString(e || "<!doctype html><html><head></head><body></body></html>", "text/html");
  } catch {
    s = i.parseFromString("<!doctype html><html><head></head><body></body></html>", "text/html");
  }
  if (s.head || s.documentElement, !s.head) {
    const p = s.createElement("head");
    s.documentElement.insertBefore(p, s.documentElement.firstChild);
  }
  const a = s.head;
  if (a.querySelectorAll("meta[http-equiv]").forEach((p) => {
    String(p.getAttribute("http-equiv")).toLowerCase() === "content-security-policy" && p.remove();
  }), s.querySelectorAll("base").forEach((p) => p.remove()), !a.querySelector("meta[charset]")) {
    const p = s.createElement("meta");
    p.setAttribute("charset", "utf-8"), a.insertBefore(p, a.firstChild);
  }
  if (!s.querySelector("title")) {
    const p = s.createElement("title");
    p.textContent = n.manifest.name || n.manifest.id, a.appendChild(p);
  }
  const o = t;
  for (const p of Array.from(s.querySelectorAll("link[href]"))) {
    if (!String(p.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const m = p.getAttribute("href") || "", w = hi(m, o, r);
    if (!w) {
      /^(https?:)?\/\//i.test(m) && p.remove();
      continue;
    }
    const v = s.createElement("style"), y = p.getAttribute("media");
    y && v.setAttribute("media", y), v.setAttribute("data-hmng-href", m), v.textContent = dc(Pr(r[w]), w, r), p.replaceWith(v);
  }
  for (const p of Array.from(s.querySelectorAll("style"))) p.textContent = dc(p.textContent || "", o, r);
  for (const p of Array.from(s.querySelectorAll("script"))) {
    const m = p.getAttribute("src");
    if (m) {
      const y = hi(m, o, r);
      if (!y) {
        /^(https?:)?\/\//i.test(m) && p.remove();
        continue;
      }
      const k = String(p.getAttribute("type") || "").toLowerCase(), b = s.createElement("script");
      k === "module" && b.setAttribute("type", "module");
      const A = Pr(r[y]);
      b.textContent = k === "module" || /^(text|application)\/(javascript|ecmascript)/.test(k) || !k ? fc(A, y, r) : A, p.replaceWith(b);
      continue;
    }
    const w = String(p.getAttribute("type") || "").toLowerCase(), v = p.textContent || "";
    (w === "module" || /\bimport\s*[({'"]/.test(v)) && (p.textContent = fc(v, o, r));
  }
  for (const [p, m] of [
    ["img", "src"],
    ["source", "src"],
    ["audio", "src"],
    ["video", "src"],
    ["video", "poster"],
    ["track", "src"],
    ["input", "src"],
    ["embed", "src"],
    ["object", "data"]
  ]) for (const w of Array.from(s.querySelectorAll(`${p}[${m}]`))) {
    const v = hi(w.getAttribute(m) || "", o, r);
    v && w.setAttribute(m, ra(v, r));
  }
  for (const p of Array.from(s.querySelectorAll("link[href]"))) {
    if (String(p.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const m = hi(p.getAttribute("href") || "", o, r);
    m && p.setAttribute("href", ra(m, r));
  }
  for (const p of Array.from(s.querySelectorAll("img[srcset], source[srcset]"))) {
    const m = p.getAttribute("srcset") || "";
    p.setAttribute("srcset", l2(m, o, r));
  }
  for (const p of Array.from(s.querySelectorAll("use, image"))) for (const m of ["href", "xlink:href"]) {
    const w = p.getAttribute(m);
    if (!w) continue;
    const v = w.indexOf("#"), y = v >= 0 ? w.slice(0, v) : w, k = v >= 0 ? w.slice(v) : "", b = hi(y, o, r);
    b && p.setAttribute(m, ra(b, r) + k);
  }
  const c = s.createElement("meta");
  c.setAttribute("http-equiv", "Content-Security-Policy"), c.setAttribute("content", n.csp);
  const u = s.createElement("script");
  u.setAttribute("type", "application/json"), u.setAttribute("id", "hmng-vfs"), u.textContent = n.payloadJson;
  const f = s.createElement("style");
  f.setAttribute("data-hmng", "theme"), f.textContent = n.themeCss;
  const d = s.createElement("script");
  d.setAttribute("data-hmng", "bootstrap"), d.textContent = u2;
  const h = s.createElement("script");
  return h.setAttribute("data-hmng", "sdk"), h.textContent = n.sdkSource, d2(s, [
    c,
    u,
    f,
    d,
    h
  ]), `<!doctype html>
` + s.documentElement.outerHTML;
}
function p2(e, t, r, n) {
  const i = {
    token: t,
    theme: n,
    files: {},
    imports: r
  };
  for (const s of Object.keys(e).filter((a) => a.startsWith("app/")).sort()) {
    const a = e[s], o = jo(s), c = s.toLowerCase();
    c.endsWith(".css") ? i.files[s] = {
      encoding: "text",
      data: dc(Pr(a), s, e),
      mime: o
    } : /\.m?js$/i.test(c) ? i.files[s] = {
      encoding: "text",
      data: fc(Pr(a), s, e),
      mime: "text/javascript"
    } : T0(s) && o !== "application/wasm" ? i.files[s] = {
      encoding: "text",
      data: Pr(a),
      mime: o
    } : i.files[s] = {
      encoding: "base64",
      data: fa(a),
      mime: o
    };
  }
  return i;
}
async function m2(e, t) {
  const r = {};
  for (const [n, i] of Object.entries(e.imports || {})) {
    let s = null;
    if (typeof t == "function" ? s = await t(i) : t && (s = t[i] ?? null), !s) throw new re("HMNG_UNSUPPORTED_RUNTIME", `This application needs the shared runtime module "${i}" for "${n}", but it is not available.`);
    r[n] = s;
  }
  return r;
}
function du(e, t) {
  if (!t) return e.slice();
  const r = new Set(e);
  return Array.from(new Set(t.filter((n) => r.has(n))));
}
function xp(e, t, r, n, i, s) {
  const { manifest: a, files: o, entry: c, features: u } = e, f = _i(qf(t.host)), d = p2(o, n, i, f), h = JSON.stringify(d).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  let p;
  c.kind === "html" ? p = Pr(o[c.path] || /* @__PURE__ */ new Uint8Array()) : p = f2(a, c.kind, c.path);
  const m = n2({
    token: n,
    app: {
      id: a.id,
      name: a.name,
      version: a.version
    },
    permissions: s,
    theme: f,
    wasmFeatures: { ...u }
  }), w = h2(p, c.path, o, {
    manifest: a,
    csp: c2(a, s),
    payloadJson: h,
    sdkSource: m,
    themeCss: kp
  }), v = document.createElement("iframe");
  v.className = "hmng-app-frame", v.title = t.title || a.name || a.id, v.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups allow-downloads"), v.setAttribute("allow", "fullscreen; autoplay; clipboard-read; clipboard-write"), v.dataset.hmngApp = a.id, v.style.cssText = `display:block;width:100%;height:100%;border:0;background:${So(f)};color-scheme:${f}`, t.container.appendChild(v);
  const y = {
    ...t.host,
    app: {
      id: a.id,
      name: a.name,
      version: a.version
    },
    permissions: s,
    theme: () => _i(qf(t.host)),
    onThemeChange: (O) => {
      if (typeof t.host.onThemeChange != "function") return () => {
      };
      const T = t.host.onThemeChange(($) => {
        const R = _i($);
        try {
          v.style.background = So(R), v.style.colorScheme = R;
        } catch {
        }
        O(R);
      });
      return typeof T == "function" ? T : () => {
      };
    }
  };
  let k;
  try {
    k = r2({
      iframe: v,
      token: n,
      app: y.app,
      host: y,
      permissions: s,
      extras: {
        wasmFeatures: () => ({ ...u }),
        fetch: t.fetch,
        dialogMessage: t.dialogMessage,
        allowedHosts: a.network?.allowedHosts,
        maxFetchBytes: t.maxFetchBytes
      }
    });
  } catch (O) {
    throw v.remove(), O;
  }
  const b = (O) => {
    try {
      if (O.source !== v.contentWindow) return;
    } catch {
      return;
    }
    const T = O.data;
    if (!(!T || T.__hummingosRuntime !== !0 || T.token !== n)) {
      if (T.type === "error") {
        const $ = String(T.message || "Application error");
        console.error(`[HMNG] ${a.name}: ${$}`), t.onError?.($);
      }
      if (T.type === "homekey") {
        const $ = String(T.phase || "");
        try {
          window.dispatchEvent(new CustomEvent("hummingos-home-key", { detail: {
            phase: $,
            repeat: T.repeat === !0
          } }));
        } catch {
        }
      }
    }
  };
  window.addEventListener("message", b);
  let A = !1;
  const S = {
    iframe: v,
    manifest: a,
    features: u,
    launchTimeMs: Math.round((typeof performance < "u" ? performance.now() : Date.now()) - r),
    signed: e.signed,
    signatureValid: e.signatureValid,
    publisher: e.publisher,
    keyId: e.keyId,
    warnings: e.warnings.slice(),
    contentHash: e.contentHash,
    sendEvent(O, T) {
      k.sendEvent(O, T);
    },
    setPermissions(O) {
      const T = du(a.permissions, O);
      y.permissions = T, k.setPermissions(T);
    },
    dispose() {
      if (!A) {
        A = !0, window.removeEventListener("message", b), k.dispose();
        try {
          v.src = "about:blank";
        } catch {
        }
        v.remove(), t.onDispose?.();
      }
    }
  };
  try {
    v.srcdoc = w;
  } catch (O) {
    throw S.dispose(), new re("HMNG_LAUNCH", `The application page could not be created: ${Yd(O)}`);
  }
  return S;
}
function qf(e) {
  try {
    return e.theme ? e.theme() : "light";
  } catch {
    return "light";
  }
}
async function Ap(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || !(e.packageBytes instanceof Uint8Array)) throw new re("HMNG_BAD_REQUEST", "launchHmngApp needs package bytes.");
  if (!e.container) throw new re("HMNG_BAD_REQUEST", "launchHmngApp needs a container element.");
  const r = await wi(e.packageBytes), n = yp(), i = Vx(r.manifest, n, r.moduleIndex);
  if (!i.ok) throw new re("HMNG_CAPABILITY", i.messages.join(" ") || "This application cannot run in this browser.");
  const s = Zx(r.manifest.entry, n), a = await m2(r.manifest, e.sharedModules), o = {
    manifest: r.manifest,
    files: r.files,
    entry: s,
    features: n,
    signed: r.signed,
    signatureValid: r.signatureValid,
    publisher: r.publisher,
    keyId: r.keyId,
    warnings: [...r.warnings, ...i.messages],
    contentHash: r.contentHash
  }, c = du(r.manifest.permissions, e.permissions);
  return xp(o, e, t, Sp(), a, c);
}
async function v2(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || typeof e.html != "string") throw new re("HMNG_BAD_REQUEST", "launchHtmlApp needs HTML content.");
  if (!e.container) throw new re("HMNG_BAD_REQUEST", "launchHtmlApp needs a container element.");
  const r = Zf(e.htmlBasePath || "app/index.html");
  if (!r.startsWith("app/")) throw new re("HMNG_UNSAFE_PATH", `HTML entry must be under app/: "${r}".`);
  const n = {};
  for (const [c, u] of Object.entries(e.files || {})) {
    const f = Zf(c);
    f.startsWith("app/") && (n[f] = typeof u == "string" ? Of(u) : new Uint8Array(u));
  }
  n[r] = Of(e.html);
  const i = yp(), s = {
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
  }, a = {
    manifest: s,
    files: n,
    entry: {
      kind: "html",
      path: r
    },
    features: i,
    signed: !1,
    signatureValid: null,
    warnings: []
  }, o = du(s.permissions, e.permissions);
  return xp(a, e, t, Sp(), {}, o);
}
async function g2(e, t) {
  return import(
    /* @vite-ignore */
    new URL(`./assets/platform/${e}.js?v=${encodeURIComponent(t)}`, document.baseURI).href
  );
}
var w2 = /* @__PURE__ */ W('<div class="hmng-overlay" role="status">Loading App Studio…</div>'), b2 = /* @__PURE__ */ W('<div class="hmng-error" role="alert"><b>App Studio could not start</b> <p> </p> <button type="button">Close window</button></div>'), _2 = /* @__PURE__ */ W('<div class="studio-host-wrap"><div class="studio-host"></div> <!> <!></div>');
function y2(e, t) {
  mt(t, !0);
  let r, n = /* @__PURE__ */ Z(!0), i = /* @__PURE__ */ Z(""), s = null, a = !1;
  const o = /* @__PURE__ */ new Set(), c = {
    browser: "HummingWeb",
    files: "Files",
    calculator: "Calculator",
    console: "Console",
    settings: "Settings",
    about: "About",
    appstudio: "Studio"
  };
  function u(S) {
    return {
      id: S.id,
      name: S.name,
      description: S.description,
      category: S.category,
      icon: S.icon || S.iconFallback || "",
      version: S.version,
      source: S.source === "builtin" ? "builtin" : S.source,
      runtime: S.runtime,
      editable: S.runtime === "html"
    };
  }
  function f(S) {
    return /\.(png|jpe?g|webp|gif|ico|svg)$/i.test(S) ? "image" : /\.(wasm|woff2?|ttf|mp3|mp4|wav|ogg)$/i.test(S) ? "binary" : "text";
  }
  function d(S) {
    return new TextDecoder().decode(S);
  }
  function h(S, O) {
    const T = /* @__PURE__ */ new Map(), $ = /* @__PURE__ */ new Map();
    return {
      app: {
        id: S,
        name: O,
        version: "preview"
      },
      permissions: [],
      storage: {
        get: (R) => T.has(R) ? T.get(R) : null,
        set: (R, j) => {
          T.set(R, j);
        },
        delete: (R) => {
          T.delete(R);
        },
        keys: () => Array.from(T.keys()),
        clear: () => {
          T.clear();
        }
      },
      files: {
        read: (R) => $.get(R) || null,
        write: (R, j) => {
          $.set(R, typeof j == "string" ? new TextEncoder().encode(j) : j);
        },
        list: (R) => Array.from($.keys()).filter((j) => !R || j.startsWith(R)),
        remove: (R) => {
          $.delete(R);
        }
      },
      notify: (R, j) => t.controller.notify(R, j),
      download: (R, j) => t.controller.downloadBlob(R, j),
      clipboard: {
        readText: async () => navigator.clipboard?.readText ? navigator.clipboard.readText() : "",
        writeText: async (R) => {
          navigator.clipboard?.writeText && await navigator.clipboard.writeText(String(R));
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
      openApp: (R) => t.controller.openApp(R),
      theme: () => t.controller.prefs.theme,
      onThemeChange: (R) => t.controller.onThemeChange(R),
      account: async () => null,
      messages: {
        send: () => {
        },
        subscribe: () => () => {
        }
      }
    };
  }
  function p(S) {
    let O = null, T = null, $ = null, R = !1;
    const j = () => {
      if (O && (O.remove(), O = null), $) {
        try {
          $();
        } catch {
        }
        $ = null;
      }
      if (T) {
        try {
          T.dispose();
        } catch {
        }
        T = null;
      }
      S.replaceChildren();
    }, B = {
      showHtml(ae) {
        if (R) return;
        j();
        const U = _i(t.controller.prefs.theme);
        O = document.createElement("iframe"), O.className = "aw-preview-frame", O.title = "App preview", O.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups"), O.style.cssText = `display:block;width:100%;height:100%;border:0;background:${So(U)};color-scheme:${U}`;
        const ue = (ne) => {
          const Se = _i(ne);
          if (O) {
            O.style.background = So(Se), O.style.colorScheme = Se;
            try {
              O.contentWindow?.postMessage({
                __hummingosTheme: !0,
                theme: Se
              }, "*");
            } catch {
            }
          }
        };
        O.srcdoc = Xx(ae, U), O.addEventListener("load", () => ue(t.controller.prefs.theme)), $ = t.controller.onThemeChange(ue), S.append(O);
      },
      async showHmng(ae) {
        if (!R) {
          j();
          try {
            const U = await wi(ae);
            if (R) return;
            const ue = h(U.manifest.id, U.manifest.name);
            ue.permissions = U.manifest.permissions.slice(), T = await Ap({
              packageBytes: ae,
              container: S,
              appId: U.manifest.id,
              title: U.manifest.name,
              permissions: U.manifest.permissions.slice(),
              host: ue,
              sharedModules: t.controller.resolveSharedModule,
              dialogMessage: (ne, Se) => t.controller.notify(ne, Se),
              onError: (ne) => console.error("[HummingOS App Studio preview] " + ne)
            }), R && (T.dispose(), T = null);
          } catch (U) {
            throw U instanceof Error ? U : new Error(String(U));
          }
        }
      },
      dispose() {
        R = !0, j(), o.delete(le);
      }
    }, le = () => B.dispose();
    return o.add(le), B;
  }
  const m = {
    listApps: () => t.controller.apps.map(u),
    async readAppFiles(S) {
      const O = t.controller.appFor(S);
      if (!O) return null;
      const T = u(O);
      try {
        if (O.runtime === "html") {
          const R = [];
          for (const [j, B] of Object.entries(O.files || {})) typeof B == "string" && R.push({
            name: j,
            kind: f(j),
            content: B
          });
          return !R.length && typeof O.html == "string" && R.push({
            name: "index.html",
            kind: "text",
            content: O.html
          }), {
            info: T,
            files: R
          };
        }
        if (O.runtime === "hmng" && t.controller.storage?.appReadPackage) {
          const R = await t.controller.storage.appReadPackage(O.id);
          if (R) {
            const j = await wi(new Uint8Array(await R.arrayBuffer())), B = [];
            for (const [le, ae] of Object.entries(j.files)) {
              const U = le.replace(/^app\//, ""), ue = f(U);
              B.push(ue === "text" ? {
                name: U,
                kind: ue,
                content: d(ae)
              } : {
                name: U,
                kind: ue
              });
            }
            return {
              info: T,
              files: B
            };
          }
        }
        const $ = c[O.id];
        if ($) {
          const R = await fetch(`./assets/apps/${$}/index.html?v=${encodeURIComponent(t.controller.version)}`, { cache: "no-cache" });
          if (!R.ok) return {
            info: T,
            files: []
          };
          const j = [{
            name: "index.html",
            kind: "text",
            content: await R.text()
          }], B = O.icon || O.iconFallback || "";
          if (B && !/^data:/i.test(B)) {
            const le = B.split("/").slice(-2).join("/");
            j.push({
              name: le,
              kind: "image",
              url: B
            });
          }
          return {
            info: T,
            files: j
          };
        }
        return {
          info: T,
          files: []
        };
      } catch ($) {
        return console.warn("[HummingOS App Studio] Could not read app files", S, $), {
          info: T,
          files: []
        };
      }
    },
    async saveWebApp(S) {
      const O = await t.controller.installer.installHtml({
        id: S.id,
        name: S.name,
        description: S.description,
        category: S.category,
        icon: S.icon,
        files: S.files
      }, { source: "custom" });
      return await t.controller.refreshApps(), u(t.controller.appFor(O.id) || O);
    },
    async deleteApp(S) {
      const O = t.controller.appFor(S);
      if (!O || O.source === "builtin") throw new Error("Built-in applications cannot be removed.");
      const T = t.controller.windows.find(($) => $.appId === S && $.id !== t.win.id);
      T && t.controller.closeWindow(T.id), await t.controller.installer.uninstall(S), await t.controller.refreshApps();
    },
    openApp(S) {
      t.controller.openApp(S);
    },
    async installHmng(S, O) {
      return t.controller.promptInstallHmng(S, O);
    },
    exportFile(S, O, T) {
      t.controller.downloadBytes(S, O, T);
    },
    createPreview: p,
    showToast(S) {
      t.controller.showToast(S);
    }
  };
  ar(async () => {
    try {
      const S = await g2("studio", t.controller.version);
      if (a) return;
      if (typeof S.mountAppStudio != "function") throw new Error("The App Studio module did not load correctly.");
      s = S.mountAppStudio(r, m), _(n, !1);
    } catch (S) {
      if (a) return;
      _(n, !1), _(i, S instanceof Error ? S.message : String(S), !0), console.error("[HummingOS] App Studio could not load", S);
    }
  }), Ti(() => {
    a = !0;
    for (const S of Array.from(o)) try {
      S();
    } catch {
    }
    o.clear();
    try {
      s?.destroy();
    } catch {
    }
    s = null;
  });
  var w = _2(), v = I(w);
  et(v, (S) => r = S, () => r);
  var y = g(v, 2), k = (S) => {
    var O = w2();
    C(S, O);
  };
  fe(y, (S) => {
    l(n) && !l(i) && S(k);
  });
  var b = g(y, 2), A = (S) => {
    var O = b2(), T = g(I(O), 2), $ = L(T, !0), R = g(T, 2);
    x(O), V(() => F($, l(i))), z("click", R, () => t.controller.closeWindow(t.win.id)), C(S, O);
  };
  fe(b, (S) => {
    l(i) && S(A);
  }), x(w), C(e, w), vt();
}
Ht(["click"]);
var k2 = /* @__PURE__ */ W('<div class="hmng-overlay" role="status"> </div>'), S2 = /* @__PURE__ */ W('<div class="hmng-error" role="alert"><b> </b> <p> </p> <button type="button">Close window</button></div>'), x2 = /* @__PURE__ */ W('<div class="hmng-app-wrap"><div class="hmng-host"></div> <!> <!></div>');
function A2(e, t) {
  mt(t, !0);
  let r, n = /* @__PURE__ */ Z(""), i = /* @__PURE__ */ Z(!0), s = null, a = !1;
  const o = /* @__PURE__ */ be(() => t.app.grantedPermissions || []);
  Zt(() => {
    const m = l(o);
    try {
      s?.setPermissions(m.slice());
    } catch {
    }
  }), ar(async () => {
    try {
      const m = t.controller.createHostBridge(t.app, l(o).slice(), t.win.id), w = (v) => {
        console.error("[HummingOS] " + t.app.name + " reported an error: " + v);
      };
      if (t.app.runtime === "hmng") {
        if (!t.controller.storage?.appReadPackage) throw new Error("Application storage is not available.");
        const v = await t.controller.storage.appReadPackage(t.app.id);
        if (!v) throw new Error("The application package is missing. Install the application again.");
        const y = new Uint8Array(await v.arrayBuffer());
        if (a) return;
        s = await Ap({
          packageBytes: y,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          permissions: l(o).slice(),
          host: m,
          sharedModules: t.controller.resolveSharedModule,
          dialogMessage: (k, b) => t.controller.notify(k, b),
          onError: w
        });
      } else {
        const v = t.app.files && typeof t.app.files == "object" ? t.app.files : {}, y = String(t.app.entry || "app/index.html").replace(/^app\//, "") || "index.html", k = typeof v[y] == "string" ? v[y] : typeof t.app.html == "string" && t.app.html ? t.app.html : typeof v["index.html"] == "string" ? v["index.html"] : "";
        if (!k.trim()) throw new Error("This HTML application has no entry page.");
        const b = {};
        for (const [A, S] of Object.entries(v))
          typeof S == "string" && (b["app/" + A.replace(/^\.?\//, "")] = S);
        if (b["app/" + y] = k, a) return;
        s = await v2({
          html: k,
          files: b,
          htmlBasePath: "app/" + y,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          window: t.app.window,
          host: m,
          dialogMessage: (A, S) => t.controller.notify(A, S),
          onError: w
        });
      }
      a ? (s?.dispose(), s = null) : _(i, !1);
    } catch (m) {
      if (a) return;
      _(i, !1), _(n, m instanceof Error ? m.message : String(m), !0), console.error("[HummingOS] " + t.app.name + " could not start", m);
    }
  }), Ti(() => {
    a = !0;
    try {
      s?.dispose();
    } catch {
    }
    s = null;
  });
  var c = x2(), u = I(c);
  et(u, (m) => r = m, () => r);
  var f = g(u, 2), d = (m) => {
    var w = k2(), v = L(w);
    V(() => F(v, `Starting ${t.app.name ?? ""}…`)), C(m, w);
  };
  fe(f, (m) => {
    l(i) && !l(n) && m(d);
  });
  var h = g(f, 2), p = (m) => {
    var w = S2(), v = I(w), y = L(v), k = g(v, 2), b = L(k, !0), A = g(k, 2);
    x(w), V(() => {
      F(y, `${t.app.name ?? ""} could not start`), F(b, l(n));
    }), z("click", A, () => t.controller.closeWindow(t.win.id)), C(m, w);
  };
  fe(h, (m) => {
    l(n) && m(p);
  }), x(c), V(() => X(u, "data-hmng-host", t.app.id)), C(e, c), vt();
}
Ht(["click"]);
var I2 = /* @__PURE__ */ W('<div class="os-app-missing">This application is not available.</div>');
function E2(e, t) {
  mt(t, !0);
  let r = kn(t, "controller", 7), n = /* @__PURE__ */ Z(0);
  Zt(() => {
    r().files.length, _(n, l(n) + 1);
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
  ]), s = (h) => new Proxy(h, { get(p, m) {
    const w = p[m];
    return typeof w != "function" ? w : i.has(String(m)) ? async (...v) => {
      const y = await w.apply(p, v);
      return r().systemFilesChanged(), y;
    } : w.bind(p);
  } }), a = {
    storage: null,
    getFiles: () => r().files.map((h) => ({
      id: h.id,
      name: h.name,
      mime: h.mime,
      size: h.size,
      updated: h.updated,
      content: h.content
    })),
    setFiles: (h) => {
      r().files = h.map((p) => ({ ...p })), r().systemFilesChanged();
    },
    get apps() {
      return r().apps.map((h) => ({
        id: h.id,
        name: h.name
      }));
    },
    bootLog: r().bootLog,
    mode: r().mode,
    openApp: (h) => r().openApp(h),
    minimizeSelf: () => r().minimizeWindow(t.win.id),
    showToast: (h) => r().showToast(h),
    getTheme: () => r().prefs.theme,
    read: (h, p) => r().readLocal(h, p),
    write: (h, p) => r().writeLocal(h, p),
    download: (h, p) => r().downloadBlob(h, new Blob([p], { type: "text/plain;charset=utf-8" }))
  };
  Zt(() => {
    const h = r().storage;
    h && typeof h.readFile == "function" && (a.storage = s(h));
  });
  var o = Nr(), c = Mt(o), u = (h) => {
    var p = Nr(), m = Mt(p), w = (T) => {
      pS(T, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, v = (T) => {
      qS(T, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, y = (T) => {
      QS(T, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, k = (T) => {
      rx(T, {});
    }, b = (T) => {
      var $ = Nr(), R = Mt($);
      fg(R, () => t.win.id, (j) => {
        mx(j, { get api() {
          return a;
        } });
      }), C(T, $);
    }, A = (T) => {
      Dx(T, { get controller() {
        return r();
      } });
    }, S = (T) => {
      Rx(T, { get controller() {
        return r();
      } });
    }, O = (T) => {
      y2(T, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    };
    fe(m, (T) => {
      t.app.component === "browser" ? T(w) : t.app.component === "files" ? T(v, 1) : t.app.component === "editor" ? T(y, 2) : t.app.component === "calculator" ? T(k, 3) : t.app.component === "console" ? T(b, 4) : t.app.component === "settings" ? T(A, 5) : t.app.component === "about" ? T(S, 6) : t.app.component === "studio" && T(O, 7);
    }), C(h, p);
  }, f = (h) => {
    A2(h, {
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
  }, d = (h) => {
    var p = I2();
    C(h, p);
  };
  fe(c, (h) => {
    t.app?.runtime === "builtin" ? h(u) : t.app ? h(f, 1) : h(d, -1);
  }), C(e, o), vt();
}
var T2 = /* @__PURE__ */ W('<span class="os-window-app-icon"><!></span>'), O2 = /* @__PURE__ */ W('<section role="dialog"><header class="os-window-titlebar"><div class="os-window-caption"><!> <strong> </strong></div> <div class="os-window-controls"><button type="button" data-window-action="minimize" title="Minimize" aria-label="Minimize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5h8" stroke="currentColor" stroke-width="1.4"></path></svg></button> <button type="button" data-window-action="maximize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.4"></rect></svg></button> <button type="button" data-window-action="close" class="close" title="Close" aria-label="Close"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.4"></path></svg></button></div></header> <div class="os-window-body"><!></div></section>');
function P2(e, t) {
  mt(t, !0);
  const r = /* @__PURE__ */ be(() => t.controller.appFor(t.win.appId));
  let n, i = /* @__PURE__ */ Z(!1), s = null, a = {
    width: t.win.width,
    height: t.win.height
  };
  function o(T) {
    if (T.button !== 0 || t.win.maximized) return;
    const $ = T.target;
    if ($.closest("button") || $.closest(".humming-browser-tab") || $.closest(".humming-browser-tabbar")) return;
    t.controller.focusWindow(t.win.id);
    const R = T.currentTarget, j = {
      x: T.clientX,
      y: T.clientY,
      left: t.win.left,
      top: t.win.top
    };
    _(i, !0);
    try {
      R.setPointerCapture(T.pointerId);
    } catch {
    }
    const B = (ae) => {
      if (ae.pointerId !== T.pointerId) return;
      const U = t.controller.uiScale || 1;
      t.controller.moveWindow(t.win.id, j.left + (ae.clientX - j.x) / U, j.top + (ae.clientY - j.y) / U);
    }, le = (ae) => {
      ae.pointerId === T.pointerId && (_(i, !1), R.removeEventListener("pointermove", B), R.removeEventListener("pointerup", le), R.removeEventListener("pointercancel", le));
    };
    R.addEventListener("pointermove", B), R.addEventListener("pointerup", le), R.addEventListener("pointercancel", le);
  }
  function c() {
    typeof ResizeObserver > "u" || !n || (s = new ResizeObserver(() => {
      if (!n || t.win.maximized) return;
      const T = n.getBoundingClientRect(), $ = t.controller.uiScale || 1, R = Math.round(T.width / $), j = Math.round(T.height / $);
      Math.abs(R - t.win.width) < 2 && Math.abs(j - t.win.height) < 2 || R === a.width && j === a.height || (a = {
        width: R,
        height: j
      }, t.controller.resizeWindow(t.win.id, R, j));
    }), s.observe(n));
  }
  Zt(() => {
    n && !s && c();
  }), Ti(() => {
    s?.disconnect(), s = null;
  });
  var u = O2();
  let f;
  var d = I(u), h = I(d), p = I(h), m = (T) => {
    var $ = T2(), R = I($);
    Ii(R, {
      get app() {
        return l(r);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), x($), V(() => X($, "data-app-icon", t.win.appId)), C(T, $);
  };
  fe(p, (T) => {
    l(r) && T(m);
  });
  var w = g(p, 2), v = L(w, !0);
  x(h);
  var y = g(h, 2), k = I(y), b = g(k, 2), A = g(b, 2);
  x(y), x(d);
  var S = g(d, 2), O = I(S);
  E2(O, {
    get controller() {
      return t.controller;
    },
    get win() {
      return t.win;
    },
    get app() {
      return l(r);
    }
  }), x(S), x(u), et(u, (T) => n = T, () => n), V((T) => {
    f = Ue(u, 1, "os-window", null, f, {
      maximized: t.win.maximized,
      minimized: t.win.minimized,
      dragging: l(i)
    }), X(u, "data-app", t.win.appId), X(u, "data-window", t.win.id), X(u, "aria-label", t.win.title), jn(u, T), F(v, t.win.title), X(b, "title", t.win.maximized ? "Restore" : "Maximize"), X(b, "aria-label", t.win.maximized ? "Restore" : "Maximize"), X(S, "id", `body-${t.win.id}`);
  }, [() => `left:${t.win.left}px;top:${t.win.top}px;width:${t.win.width}px;height:${t.win.height}px;z-index:${t.win.z};min-width:${Math.min(t.win.width, Math.max(290, l(r)?.window.minWidth || 0))}px;min-height:${Math.min(t.win.height, Math.max(210, l(r)?.window.minHeight || 0))}px`]), z("pointerdown", u, () => t.controller.focusWindow(t.win.id)), z("pointerdown", d, o), z("dblclick", d, (T) => {
    T.target.closest("button,.humming-browser-tab,.humming-browser-tabbar") || t.controller.toggleMaximize(t.win.id);
  }), z("click", k, (T) => {
    T.stopPropagation(), t.controller.minimizeWindow(t.win.id);
  }), z("click", b, (T) => {
    T.stopPropagation(), t.controller.toggleMaximize(t.win.id);
  }), z("click", A, (T) => {
    T.stopPropagation(), t.controller.closeWindow(t.win.id);
  }), C(e, u), vt();
}
Ht([
  "pointerdown",
  "dblclick",
  "click"
]);
var hc = 0;
function Ip() {
  return performance.now() - hc >= 400 ? !1 : (hc = 0, !0);
}
function Gf(e, t, r) {
  const n = document.querySelector(".os-taskbar")?.getBoundingClientRect();
  if (n && e >= n.left - 8 && e <= n.right + 8 && t >= n.top - 10 && t <= n.bottom + 8) return "taskbar";
  const i = document.querySelector("#os-workspace")?.getBoundingClientRect();
  if (i && e >= i.left && e <= i.right && t >= i.top && t <= i.bottom) {
    if (r === "launcher") {
      const s = document.querySelector("#os-launcher")?.getBoundingClientRect();
      if (s && e >= s.left && e <= s.right && t >= s.top && t <= s.bottom) return "none";
    }
    return "desktop";
  }
  return "none";
}
function Ep(e, t, r) {
  const n = document.querySelector("#os-workspace")?.getBoundingClientRect(), i = e.uiScale || 1, s = n ? n.left : 0, a = n ? n.top : 0;
  return bi((t - s) / i - 64 / 2, (r - a) / i - 70 / 2, 64, 70);
}
function Tp(e, t, r, n) {
  if (e.button !== 0) return;
  const i = e.clientX, s = e.clientY, a = e.pointerId;
  let o = null, c = !1;
  function u(m) {
    document.querySelector(".os-taskbar")?.classList.toggle("os-app-drop-target", m && n.source === "launcher");
  }
  function f(m) {
    if (m.pointerId !== a || !c && Math.hypot(m.clientX - i, m.clientY - s) < 6) return;
    if (!c) {
      c = !0;
      const v = bo(t, r.prefs.hummingbirdIcons) || ip(t);
      o = document.createElement("div"), o.className = "os-app-drag-ghost";
      const y = document.createElement("img");
      y.src = v, y.alt = "", y.draggable = !1, o.append(y), document.body.append(o);
    }
    m.preventDefault(), o && (o.style.left = m.clientX + "px", o.style.top = m.clientY + "px");
    const w = Gf(m.clientX, m.clientY, n.source);
    u(w === "taskbar"), n.onMove?.(w, m.clientX, m.clientY);
  }
  function d(m, w) {
    m.pointerId === a && (window.removeEventListener("pointermove", f, !0), window.removeEventListener("pointerup", h, !0), window.removeEventListener("pointercancel", p, !0), c && (hc = performance.now(), u(!1), o?.remove(), o = null, w || n.onDrop?.(Gf(m.clientX, m.clientY, n.source), m.clientX, m.clientY)));
  }
  function h(m) {
    d(m, !1);
  }
  function p(m) {
    d(m, !0);
  }
  window.addEventListener("pointermove", f, !0), window.addEventListener("pointerup", h, !0), window.addEventListener("pointercancel", p, !0);
}
var M2 = /* @__PURE__ */ W('<img alt=""/>'), N2 = /* @__PURE__ */ W('<button type="button"><span> </span><b> </b></button>'), z2 = /* @__PURE__ */ W('<button class="os-launch-item" type="button"><span class="os-app-icon"><!></span> <b> </b></button>'), C2 = /* @__PURE__ */ W('<p class="os-no-results"> </p>'), D2 = /* @__PURE__ */ W('<button type="button" data-action="logout" class="os-logout-button" title="Lock the desktop">Lock</button>'), L2 = /* @__PURE__ */ W('<section class="os-launcher" id="os-launcher" role="dialog" aria-label="Applications"><div class="os-menu-header"><button class="os-launch-user" id="os-user-button" type="button"><span class="os-user-avatar" id="os-user-avatar"><!></span> <span id="os-user-name"> </span></button> <label class="os-launch-search"><input type="search" id="os-launch-search" placeholder="Search..." autocomplete="off" spellcheck="false"/></label> <button class="os-menu-close" type="button" aria-label="Close">×</button></div> <div class="os-menu-content"><aside class="os-launch-categories" id="os-launch-categories"></aside> <div class="os-launch-main"><div class="os-launch-section-heading" id="os-launch-section-heading"> </div> <div class="os-launch-grid" id="os-launch-grid"><!></div></div></div> <div class="os-launch-footer"><span>Applications</span> <div class="os-launch-footer-actions"><!> <button type="button" data-action="startup">Startup</button></div></div></section>');
function R2(e, t) {
  mt(t, !0);
  let r = kn(t, "controller", 7), n, i;
  const s = /* @__PURE__ */ be(() => {
    const K = r().launcherQuery.trim().toLowerCase();
    return r().apps.filter((ie) => K ? `${ie.name} ${ie.description} ${ie.category}`.toLowerCase().includes(K) : r().launcherCategory === "Favorites" ? ie.favorite : r().launcherCategory === "All Applications" || ie.category === r().launcherCategory);
  }), a = /* @__PURE__ */ be(() => r().launcherQuery.trim() ? "Search Results" : r().launcherCategory);
  function o() {
    requestAnimationFrame(() => {
      if (!r().launcherOpen || !n) return;
      n.focus({ preventScroll: !0 });
      const K = n.value.length;
      try {
        n.setSelectionRange(K, K);
      } catch {
      }
    });
  }
  function c(K) {
    r().launcherCategory = K, r().launcherQuery = "", o();
  }
  function u(K, ie) {
    if (K.button === 0) {
      try {
        K.currentTarget.setPointerCapture(K.pointerId);
      } catch {
      }
      Tp(K, ie, r(), {
        source: "launcher",
        onDrop: (oe, Te, ce) => {
          oe === "taskbar" ? (r().pinApp(ie.id), r().toggleLauncher(!1), r().showToast(ie.name + " added to taskbar")) : oe === "desktop" && (r().addDesktopApp(ie.id, Ep(r(), Te, ce)), r().toggleLauncher(!1), r().showToast(ie.name + " added to desktop"));
        }
      });
    }
  }
  function f(K) {
    Ip() || r().openApp(K.id);
  }
  Zt(() => {
    r().launcherOpen && o();
  });
  var d = L2(), h = I(d), p = I(h), m = I(p), w = I(m), v = (K) => {
    var ie = M2();
    V(() => X(ie, "src", r().avatar)), C(K, ie);
  }, y = (K) => {
    var ie = Or();
    V((oe) => F(ie, oe), [() => (r().activeAccount?.name || "S").charAt(0).toUpperCase()]), C(K, ie);
  };
  fe(w, (K) => {
    r().avatar ? K(v) : K(y, -1);
  }), x(m);
  var k = g(m, 2), b = L(k, !0);
  x(p);
  var A = g(p, 2), S = I(A);
  Ze(S), et(S, (K) => n = K, () => n), x(A);
  var O = g(A, 2);
  x(h);
  var T = g(h, 2), $ = I(T);
  qe($, 21, () => V1, (K) => K.id, (K, ie) => {
    var oe = N2();
    let Te;
    var ce = I(oe), xe = L(ce, !0), Oe = g(ce), Le = L(Oe, !0);
    x(oe), V((Ve) => {
      X(oe, "data-launch-category", l(ie).id), Te = Ue(oe, 1, "", null, Te, { active: Ve }), F(xe, l(ie).icon), F(Le, l(ie).label);
    }, [() => !r().launcherQuery.trim() && r().launcherCategory === l(ie).id]), z("click", oe, () => c(l(ie).id)), C(K, oe);
  }), x($);
  var R = g($, 2), j = I(R), B = L(j, !0), le = g(j, 2), ae = I(le), U = (K) => {
    var ie = Nr(), oe = Mt(ie);
    qe(oe, 17, () => l(s), (Te) => Te.id, (Te, ce) => {
      var xe = z2(), Oe = I(xe), Le = I(Oe);
      Ii(Le, {
        get app() {
          return l(ce);
        },
        get hummingbird() {
          return r().prefs.hummingbirdIcons;
        }
      }), x(Oe);
      var Ve = g(Oe, 2), Je = L(Ve, !0);
      x(xe), V(() => {
        X(xe, "data-launch-app", l(ce).id), X(Oe, "data-app-icon", l(ce).id), F(Je, l(ce).name);
      }), z("pointerdown", xe, (st) => u(st, l(ce))), z("click", xe, () => f(l(ce))), C(Te, xe);
    }), C(K, ie);
  }, ue = (K) => {
    var ie = C2(), oe = L(ie, !0);
    V((Te) => F(oe, Te), [() => r().launcherQuery.trim() ? "No applications match your search." : "No applications in this category yet."]), C(K, ie);
  };
  fe(ae, (K) => {
    l(s).length ? K(U) : K(ue, -1);
  }), x(le), x(R), x(T);
  var ne = g(T, 2), Se = g(I(ne), 2), Ie = I(Se), Ne = (K) => {
    var ie = D2();
    z("click", ie, () => r().logout()), C(K, ie);
  };
  fe(Ie, (K) => {
    r().activeAccount && K(Ne);
  });
  var q = g(Ie, 2);
  x(Se), x(ne), x(d), et(d, (K) => i = K, () => i), V(() => {
    X(p, "title", r().activeAccount ? "Signed in as " + r().activeAccount.name : "Sign in"), F(b, r().activeAccount?.name || "Sign in"), F(B, l(a));
  }), z("click", p, () => r().openSignInPrompt()), Xt(S, () => r().launcherQuery, (K) => r().launcherQuery = K), z("click", O, () => r().toggleLauncher(!1)), z("click", q, () => r().returnToStartup()), C(e, d), vt();
}
Ht(["click", "pointerdown"]);
var Vf = /* @__PURE__ */ W("<span> </span>"), F2 = /* @__PURE__ */ W('<span class="blank"></span>'), $2 = /* @__PURE__ */ W('<section class="os-quick-panel" id="os-quick" role="dialog" aria-label="Quick settings"><div class="os-panel-heading"><strong>Quick settings</strong> <small> </small></div> <div class="os-quick-clock"><span class="os-quick-time"> </span> <span class="os-quick-date"> </span></div> <div class="os-quick-grid"><button type="button"><span>◐</span><b>Appearance</b></button> <button type="button"><span>▧</span><b>Settings</b></button> <button type="button"><span>▣</span><b>Browser</b></button> <button type="button"><span>&gt;_</span><b>Console</b></button></div> <div class="os-quick-section"><b>Calendar</b> <div class="os-quick-calendar"><div class="os-quick-calendar-head"><span> </span></div> <div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div> <div class="os-quick-section"><b>Network</b> <dl class="os-quick-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>State</dt><dd> </dd></div></dl></div></section>');
function H2(e, t) {
  mt(t, !0);
  let r = /* @__PURE__ */ Z($e(/* @__PURE__ */ new Date())), n = null;
  ar(() => (_(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
    _(r, /* @__PURE__ */ new Date(), !0);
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
  ], s = /* @__PURE__ */ be(() => l(r).toLocaleDateString(void 0, {
    month: "long",
    year: "numeric"
  })), a = /* @__PURE__ */ be(() => {
    const Ee = l(r).getFullYear(), Re = l(r).getMonth(), ut = (new Date(Ee, Re, 1).getDay() + 6) % 7, gt = new Date(Ee, Re + 1, 0).getDate(), Ke = [];
    for (let de = 0; de < ut; de++) Ke.push(null);
    for (let de = 1; de <= gt; de++) Ke.push(de);
    for (; Ke.length % 7; ) Ke.push(null);
    return Ke;
  }), o = /* @__PURE__ */ be(() => l(r).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long"
  })), c = /* @__PURE__ */ be(() => l(r).getDate()), u = /* @__PURE__ */ be(() => t.controller.clock.time || l(r).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit"
  }));
  var f = $2(), d = I(f), h = g(I(d), 2), p = L(h, !0);
  x(d);
  var m = g(d, 2), w = I(m), v = L(w, !0), y = g(w, 2), k = L(y, !0);
  x(m);
  var b = g(m, 2), A = I(b), S = g(A, 2), O = g(S, 2), T = g(O, 2);
  x(b);
  var $ = g(b, 2), R = g(I($), 2), j = I(R), B = I(j), le = L(B, !0);
  x(j);
  var ae = g(j, 2);
  qe(ae, 21, () => i, Ki, (Ee, Re) => {
    var ut = Vf(), gt = L(ut, !0);
    V(() => F(gt, l(Re))), C(Ee, ut);
  }), x(ae);
  var U = g(ae, 2);
  qe(U, 21, () => l(a), Ki, (Ee, Re) => {
    var ut = Nr(), gt = Mt(ut), Ke = (N) => {
      var J = F2();
      C(N, J);
    }, de = (N) => {
      var J = Vf(), Ae = L(J, !0);
      V(() => {
        Ue(J, 1, Jt(l(Re) === l(c) ? "today" : "")), F(Ae, l(Re));
      }), C(N, J);
    };
    fe(gt, (N) => {
      l(Re) === null ? N(Ke) : N(de, -1);
    }), C(Ee, ut);
  }), x(U), x(R), x($);
  var ue = g($, 2), ne = g(I(ue), 2), Se = I(ne), Ie = g(I(Se)), Ne = L(Ie);
  x(Se);
  var q = g(Se, 2), K = g(I(q)), ie = L(K, !0);
  x(q);
  var oe = g(q, 2), Te = g(I(oe)), ce = L(Te, !0);
  x(oe);
  var xe = g(oe, 2), Oe = g(I(xe)), Le = L(Oe, !0);
  x(xe);
  var Ve = g(xe, 2), Je = g(I(Ve)), st = L(Je, !0);
  x(Ve), x(ne), x(ue), x(f), V(() => {
    F(p, t.controller.clock.date), F(v, l(u)), F(k, l(o)), F(le, l(s)), F(Ne, `${t.controller.networkInfo.protocol ?? ""}${t.controller.networkInfo.secure ? " (secure)" : ""}`), F(ie, t.controller.networkInfo.host || "Local file"), F(ce, t.controller.networkInfo.proxy), F(Le, t.controller.networkInfo.webSocket), F(st, t.controller.networkInfo.online ? "Online" : "Offline");
  }), z("click", A, () => t.controller.toggleTheme()), z("click", S, () => t.controller.openApp("settings")), z("click", O, () => t.controller.openApp("browser")), z("click", T, () => t.controller.openApp("console")), C(e, f), vt();
}
Ht(["click"]);
var Kf = /* @__PURE__ */ W("<span> </span>"), j2 = /* @__PURE__ */ W('<span class="blank"></span>'), B2 = /* @__PURE__ */ W('<section class="os-quick-panel os-date-panel" id="os-date" role="dialog" aria-label="Date"><div class="os-panel-heading"><strong>Date</strong> <small> </small></div> <div class="os-date-full"> </div> <div class="os-quick-section"><b> </b> <div class="os-quick-calendar"><div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div></section>');
function W2(e, t) {
  mt(t, !0);
  let r = /* @__PURE__ */ Z($e(/* @__PURE__ */ new Date())), n = null;
  ar(() => (_(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
    _(r, /* @__PURE__ */ new Date(), !0);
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
  ], s = /* @__PURE__ */ be(() => l(r).toLocaleDateString(void 0, {
    month: "long",
    year: "numeric"
  })), a = /* @__PURE__ */ be(() => l(r).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  })), o = /* @__PURE__ */ be(() => l(r).getDate()), c = /* @__PURE__ */ be(() => {
    const S = l(r).getFullYear(), O = l(r).getMonth(), T = (new Date(S, O, 1).getDay() + 6) % 7, $ = new Date(S, O + 1, 0).getDate(), R = [];
    for (let j = 0; j < T; j++) R.push(null);
    for (let j = 1; j <= $; j++) R.push(j);
    for (; R.length % 7; ) R.push(null);
    return R;
  });
  var u = B2(), f = I(u), d = g(I(f), 2), h = L(d, !0);
  x(f);
  var p = g(f, 2), m = L(p, !0), w = g(p, 2), v = I(w), y = L(v, !0), k = g(v, 2), b = I(k);
  qe(b, 21, () => i, Ki, (S, O) => {
    var T = Kf(), $ = L(T, !0);
    V(() => F($, l(O))), C(S, T);
  }), x(b);
  var A = g(b, 2);
  qe(A, 21, () => l(c), Ki, (S, O) => {
    var T = Nr(), $ = Mt(T), R = (B) => {
      var le = j2();
      C(B, le);
    }, j = (B) => {
      var le = Kf(), ae = L(le, !0);
      V(() => {
        Ue(le, 1, Jt(l(O) === l(o) ? "today" : "")), F(ae, l(O));
      }), C(B, le);
    };
    fe($, (B) => {
      l(O) === null ? B(R) : B(j, -1);
    }), C(S, T);
  }), x(A), x(k), x(w), x(u), V(() => {
    F(h, t.controller.clock.time), F(m, l(a)), F(y, l(s));
  }), C(e, u), vt();
}
var U2 = /* @__PURE__ */ W('<div aria-hidden="true"><canvas></canvas></div>');
function Z2(e, t) {
  mt(t, !0);
  let r = kn(t, "active", 3, !0), n = /* @__PURE__ */ Z(void 0), i = null, s = 0, a = !1;
  const o = "hummingos-flurry-script", c = "./assets/wallpapers/flurry/flurry-background.js?v=20261222-flurry-2";
  function u() {
    const v = window.HBFlurryRenderer;
    return typeof v == "function" ? v : null;
  }
  function f() {
    return new Promise((v) => {
      const y = document.getElementById(o);
      if (y) {
        if (y.dataset.loaded === "true" || u()) {
          v();
          return;
        }
        y.addEventListener("load", () => v(), { once: !0 }), y.addEventListener("error", () => v(), { once: !0 });
        return;
      }
      const k = document.createElement("script");
      k.id = o, k.src = c, k.async = !0, k.addEventListener("load", () => {
        k.dataset.loaded = "true", v();
      }, { once: !0 }), k.addEventListener("error", () => v(), { once: !0 }), document.head.appendChild(k);
    });
  }
  function d() {
    s += 1;
    const v = i;
    if (i = null, v) try {
      v();
    } catch {
    }
  }
  async function h() {
    d();
    const v = s;
    if (await f(), v !== s || !r() || a || !l(n)) return;
    const y = l(n), k = u();
    if (!k) return;
    const b = (A) => {
      A.preventDefault(), v === s && (i = null);
    };
    y.addEventListener("webglcontextlost", b);
    try {
      const A = k(y);
      typeof A == "function" ? i = () => {
        y.removeEventListener("webglcontextlost", b), A();
      } : y.removeEventListener("webglcontextlost", b);
    } catch (A) {
      console.warn("[HummingOS] Flurry WebGL could not start.", A), y.removeEventListener("webglcontextlost", b);
    }
  }
  Zt(() => {
    if (!r()) {
      d();
      return;
    }
    return h(), () => {
      d();
    };
  }), Ti(() => {
    a = !0, d();
  });
  var p = U2();
  let m;
  var w = I(p);
  et(w, (v) => _(n, v), () => l(n)), x(p), V(() => m = Ue(p, 1, "os-flurry", null, m, { "is-static": !r() })), C(e, p), vt();
}
var q2 = /* @__PURE__ */ W('<section class="os-context-menu" id="os-context" role="menu"><button type="button" role="menuitem">Arrange icons to top</button> <button type="button" role="menuitem">Arrange icons to left</button> <button type="button" role="menuitem">Arrange icons to right</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Change wallpaper</button> <button type="button" role="menuitem">Refresh desktop</button></section>');
function G2(e, t) {
  mt(t, !0);
  let r, n = /* @__PURE__ */ Z(0), i = /* @__PURE__ */ Z(0);
  function s(h) {
    const p = t.controller.desktopIconIds;
    t.controller.saveIconPositions(bp(p, h)), t.controller.closePanels();
  }
  ar(() => {
    const h = Uo(), p = r?.offsetWidth || 200, m = r?.offsetHeight || 190;
    _(n, Math.round(Math.max(6, Math.min(t.controller.contextMenu.x, h.width - p - 6))), !0), _(i, Math.round(Math.max(6, Math.min(t.controller.contextMenu.y, h.height - m - 6))), !0);
  });
  var a = q2(), o = I(a), c = g(o, 2), u = g(c, 2), f = g(u, 4), d = g(f, 2);
  x(a), et(a, (h) => r = h, () => r), V(() => jn(a, `left:${l(n)}px;top:${l(i)}px`)), z("click", o, () => s("top")), z("click", c, () => s("left")), z("click", u, () => s("right")), z("click", f, () => {
    t.controller.closePanels(), t.controller.openApp("settings");
  }), z("click", d, () => {
    t.controller.closePanels(), t.controller.refreshDesktopItems(), t.controller.showToast("Desktop refreshed");
  }), C(e, a), vt();
}
Ht(["click"]);
var V2 = /* @__PURE__ */ W('<button type="button"><span class="os-pinned-icon"><!></span></button>'), K2 = /* @__PURE__ */ W('<span class="os-task-icon"><!></span>'), J2 = /* @__PURE__ */ W('<button type="button"><!> <small> </small></button>'), Y2 = /* @__PURE__ */ W('<nav class="os-taskbar" aria-label="Home taskbar"><button class="os-start-button" type="button" aria-label="Applications"><img src="./assets/humming.png" alt=""/></button> <span class="os-task-separator"></span> <div class="os-pinned-apps"></div> <span class="os-task-separator"></span> <div class="os-running-apps" id="os-running-apps"></div> <div class="os-tray"><button type="button" class="os-tray-theme" title="Switch theme" aria-label="Switch theme" data-theme-toggle=""> </button> <button type="button" class="os-tray-date" title="Show date" aria-label="Show date" data-date-toggle=""> </button> <button type="button" class="os-tray-clock" title="Quick settings and clock" aria-label="Quick settings and clock" data-quick-toggle=""><strong> </strong></button></div></nav>');
function X2(e, t) {
  mt(t, !0);
  const r = /* @__PURE__ */ be(() => gp.find((k) => k.id === t.controller.prefs.theme)?.label || t.controller.prefs.theme);
  function n(k, b) {
    const A = Array.from(document.querySelectorAll(".os-pinned-apps button[data-open-app]")).filter(($) => $.dataset.openApp !== k);
    let S = A.findIndex(($) => {
      const R = $.getBoundingClientRect();
      return b < R.left + R.width / 2;
    });
    S < 0 && (S = A.length);
    const O = t.controller.prefs.pinnedAppIds.filter(($) => $ !== k), T = [
      ...O.slice(0, S),
      k,
      ...O.slice(S)
    ];
    t.controller.reorderPinnedApps(T, !1);
  }
  function i(k, b) {
    if (k.button === 0) {
      try {
        k.currentTarget.setPointerCapture(k.pointerId);
      } catch {
      }
      Tp(k, b, t.controller, {
        source: "taskbar",
        onMove: (A, S, O) => {
          const T = document.querySelector(".os-taskbar")?.getBoundingClientRect();
          T && O >= T.top - 16 && O <= T.bottom + 10 && n(b.id, S);
        },
        onDrop: (A, S, O) => {
          t.controller.reorderPinnedApps(t.controller.prefs.pinnedAppIds, !0), A === "desktop" && (t.controller.addDesktopApp(b.id, Ep(t.controller, S, O)), t.controller.showToast(b.name + " added to desktop"));
        }
      });
    }
  }
  function s(k) {
    Ip() || t.controller.openApp(k.id);
  }
  var a = Y2(), o = I(a), c = g(o, 4);
  qe(c, 21, () => t.controller.pinnedApps, (k) => k.id, (k, b) => {
    var A = V2(), S = I(A), O = I(S);
    Ii(O, {
      get app() {
        return l(b);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), x(S), x(A), V(() => {
      X(A, "data-open-app", l(b).id), X(A, "title", l(b).name), X(A, "aria-label", l(b).name), X(S, "data-app-icon", l(b).id);
    }), z("pointerdown", A, (T) => i(T, l(b))), z("click", A, () => s(l(b))), C(k, A);
  }), x(c);
  var u = g(c, 4);
  qe(u, 21, () => t.controller.windows, (k) => k.id, (k, b) => {
    const A = /* @__PURE__ */ be(() => t.controller.appFor(l(b).appId));
    var S = J2();
    let O;
    var T = I(S), $ = (B) => {
      var le = K2(), ae = I(le);
      Ii(ae, {
        get app() {
          return l(A);
        },
        get hummingbird() {
          return t.controller.prefs.hummingbirdIcons;
        }
      }), x(le), V(() => X(le, "data-app-icon", l(b).appId)), C(B, le);
    };
    fe(T, (B) => {
      l(A) && B($);
    });
    var R = g(T, 2), j = L(R, !0);
    x(S), V(() => {
      O = Ue(S, 1, "os-running-item", null, O, {
        active: l(b).id === t.controller.focusedId,
        minimized: l(b).minimized
      }), X(S, "data-task-window", l(b).id), X(S, "title", l(b).title), F(j, l(b).title);
    }), z("click", S, () => t.controller.toggleTaskbarWindow(l(b).id)), C(k, S);
  }), x(u);
  var f = g(u, 2), d = I(f), h = L(d, !0), p = g(d, 2), m = L(p, !0), w = g(p, 2), v = I(w), y = L(v, !0);
  x(w), x(f), x(a), V((k) => {
    X(a, "data-mode", t.controller.prefs.taskbarMode), X(a, "data-liquid", k), F(h, l(r)), F(m, t.controller.clock.date), F(y, t.controller.clock.time);
  }, [() => String(t.controller.prefs.taskbarLiquidGlass)]), z("click", o, () => t.controller.toggleLauncher()), z("click", d, () => t.controller.toggleTheme()), z("click", p, () => t.controller.toggleDate()), z("click", w, () => t.controller.toggleQuick()), C(e, a), vt();
}
Ht(["click", "pointerdown"]);
var Jf = /* @__PURE__ */ W('<img alt=""/>'), Q2 = /* @__PURE__ */ W('<button type="button"><span class="os-lock-account-avatar"><!></span> <b> </b></button>'), eA = /* @__PURE__ */ W('<div class="os-lock-accounts" aria-label="Saved accounts"><!> <button type="button" class="os-lock-account os-lock-account-other" title="Sign in with another name"><span class="os-lock-account-avatar">＋</span> <b>Other user</b></button></div>'), tA = /* @__PURE__ */ W("<small> </small>"), rA = /* @__PURE__ */ W('<label class="os-lock-field"><span>Confirm password</span> <input id="os-lock-password-confirm" type="password" maxlength="80" autocomplete="new-password"/></label> <label class="os-lock-field"><span>Password hint <small>optional</small></span> <input id="os-lock-password-hint" type="text" maxlength="80" autocomplete="off" spellcheck="false" placeholder="Shown after 3 wrong passwords"/></label>', 1), nA = /* @__PURE__ */ W('<p class="os-lock-error" id="os-lock-error" role="alert"> </p>'), iA = /* @__PURE__ */ W('<p class="os-lock-hint" id="os-lock-hint"> </p>'), sA = /* @__PURE__ */ W('<button type="button" class="os-lock-skip">Continue without signing in</button>'), aA = /* @__PURE__ */ W('<section class="os-lock" id="os-lock" aria-label="Sign in"><div class="os-lock-brand"><img src="./assets/humminglogo.png" alt=""/><span>HummingOS</span></div> <div class="os-lock-clock"><strong> </strong><span> </span></div> <div class="os-lock-panel"><!> <div class="os-lock-avatar" id="os-lock-avatar" aria-hidden="true"><!></div> <h1 id="os-lock-title"> </h1> <form class="os-lock-form" id="os-lock-form" autocomplete="off"><label class="os-lock-field"><span>User name</span> <input id="os-lock-name" type="text" maxlength="40" placeholder="HummingOS user" autocomplete="off" spellcheck="false"/></label> <label class="os-lock-field"><span>Password</span> <input id="os-lock-password" type="password" maxlength="80"/> <!></label> <!> <!> <!> <div class="os-lock-actions"><!> <button type="submit" class="os-lock-submit"> </button></div></form></div></section>');
function oA(e, t) {
  mt(t, !0);
  let r = kn(t, "controller", 7), n = /* @__PURE__ */ Z($e(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z(""), a = /* @__PURE__ */ Z(""), o, c;
  const u = /* @__PURE__ */ be(() => r().lock.reason), f = /* @__PURE__ */ be(() => r().activeAccount), d = /* @__PURE__ */ be(() => r().accounts.find((de) => de.name.toLowerCase() === l(n).trim().toLowerCase()) || null), h = /* @__PURE__ */ be(() => l(d) || (l(n).trim() ? null : l(f))), p = /* @__PURE__ */ be(() => !l(d) || !l(d).passwordHash), m = /* @__PURE__ */ be(() => l(u) === "startup" && l(f) || l(u) === "lock" && l(f) ? "Welcome back, " + l(f).name : "Sign in to HummingOS"), w = /* @__PURE__ */ be(() => l(u) === "startup" && !r().activeAccount);
  function v(de) {
    _(n, de.name, !0), _(i, ""), _(s, ""), _(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, ir().then(() => c?.focus({ preventScroll: !0 }));
  }
  async function y(de) {
    if (de.preventDefault(), r().lock.busy) return;
    const N = l(n).replace(/\s+/g, " ").trim();
    if (!N) {
      r().lock.error = "Enter a user name to sign in.", o?.focus({ preventScroll: !0 });
      return;
    }
    await r().signIn(N, l(i), l(s), l(a)), r().lock.error ? requestAnimationFrame(() => c?.focus({ preventScroll: !0 })) : (_(i, ""), _(s, ""));
  }
  function k() {
    _(n, ""), _(i, ""), _(s, ""), _(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, ir().then(() => o?.focus({ preventScroll: !0 }));
  }
  Zt(() => {
    !r().lock.visible || r().lock.ask || requestAnimationFrame(() => {
      if (r().lock.visible) {
        if (l(d) && !l(p)) {
          c?.focus({ preventScroll: !0 });
          return;
        }
        o && (o.focus({ preventScroll: !0 }), o.value && o.select());
      }
    });
  }), ar(() => {
    r().accounts.length === 0 && ir().then(() => o?.focus({ preventScroll: !0 }));
  });
  var b = aA(), A = g(I(b), 2), S = I(A), O = L(S, !0), T = g(S), $ = L(T, !0);
  x(A);
  var R = g(A, 2), j = I(R), B = (de) => {
    var N = eA(), J = I(N);
    qe(J, 17, () => r().accounts, (P) => P.id, (P, ee) => {
      var ge = Q2();
      let ye;
      var Be = I(ge), zt = I(Be), Gt = (at) => {
        var Q = Jf();
        V(() => X(Q, "src", l(ee).avatar)), C(at, Q);
      }, lr = (at) => {
        var Q = Or();
        V((ke) => F(Q, ke), [() => Vs(l(ee).name)]), C(at, Q);
      };
      fe(zt, (at) => {
        l(ee).avatar ? at(Gt) : at(lr, -1);
      }), x(Be);
      var Lt = g(Be, 2), ft = L(Lt, !0);
      x(ge), V(() => {
        ye = Ue(ge, 1, "os-lock-account", null, ye, { selected: l(d)?.id === l(ee).id }), X(ge, "title", "Sign in as " + l(ee).name), F(ft, l(ee).name);
      }), z("click", ge, () => v(l(ee))), C(P, ge);
    });
    var Ae = g(J, 2);
    x(N), z("click", Ae, k), C(de, N);
  };
  fe(j, (de) => {
    r().accounts.length && de(B);
  });
  var le = g(j, 2), ae = I(le), U = (de) => {
    var N = Jf();
    V(() => X(N, "src", l(h).avatar)), C(de, N);
  }, ue = (de) => {
    var N = Or();
    V((J) => F(N, J), [() => Vs(l(h).name)]), C(de, N);
  }, ne = (de) => {
    var N = Or();
    V((J) => F(N, J), [() => Vs(l(n))]), C(de, N);
  };
  fe(ae, (de) => {
    l(h)?.avatar ? de(U) : l(h) ? de(ue, 1) : de(ne, -1);
  }), x(le);
  var Se = g(le, 2), Ie = L(Se, !0), Ne = g(Se, 2), q = I(Ne), K = g(I(q), 2);
  Ze(K), et(K, (de) => o = de, () => o), x(q);
  var ie = g(q, 2), oe = g(I(ie), 2);
  Ze(oe), et(oe, (de) => c = de, () => c);
  var Te = g(oe, 2), ce = (de) => {
    var N = tA(), J = L(N, !0);
    V(() => F(J, l(d) ? "Create a password for this account to sign in." : "New accounts need a password.")), C(de, N);
  };
  fe(Te, (de) => {
    l(p) && de(ce);
  }), x(ie);
  var xe = g(ie, 2), Oe = (de) => {
    var N = rA(), J = Mt(N), Ae = g(I(J), 2);
    Ze(Ae), x(J);
    var P = g(J, 2), ee = g(I(P), 2);
    Ze(ee), x(P), V(() => {
      Ae.disabled = r().lock.busy, ee.disabled = r().lock.busy;
    }), Xt(Ae, () => l(s), (ge) => _(s, ge)), Xt(ee, () => l(a), (ge) => _(a, ge)), C(de, N);
  };
  fe(xe, (de) => {
    l(p) && de(Oe);
  });
  var Le = g(xe, 2), Ve = (de) => {
    var N = nA(), J = L(N, !0);
    V(() => F(J, r().lock.error)), C(de, N);
  };
  fe(Le, (de) => {
    r().lock.error && de(Ve);
  });
  var Je = g(Le, 2), st = (de) => {
    var N = iA(), J = L(N);
    V(() => F(J, `Hint: ${r().lock.hint ?? ""}`)), C(de, N);
  };
  fe(Je, (de) => {
    r().lock.hint && de(st);
  });
  var Ee = g(Je, 2), Re = I(Ee), ut = (de) => {
    var N = sA();
    z("click", N, () => r().continueWithoutSignIn()), C(de, N);
  };
  fe(Re, (de) => {
    l(w) && de(ut);
  });
  var gt = g(Re, 2), Ke = L(gt, !0);
  x(Ee), x(Ne), x(R), x(b), V(() => {
    F(O, r().clock.time), F($, r().clock.date), F(Ie, l(m)), K.disabled = r().lock.busy, X(oe, "autocomplete", l(p) ? "new-password" : "off"), oe.disabled = r().lock.busy, gt.disabled = r().lock.busy, F(Ke, r().lock.busy ? "Signing in…" : "Sign in");
  }), Yt("submit", Ne, y), Xt(K, () => l(n), (de) => _(n, de)), Xt(oe, () => l(i), (de) => _(i, de)), C(e, b), vt();
}
Ht(["click"]);
var lA = /* @__PURE__ */ W("<span> </span>"), cA = /* @__PURE__ */ W('<div role="status"><div class="os-notification-copy"><b> </b> <!></div> <button type="button" aria-label="Dismiss notification">×</button></div>'), uA = /* @__PURE__ */ W('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-desktop-file-dialog" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <pre class="os-desktop-file-content"> </pre> <div class="os-dialog-actions"><button type="button" class="os-dialog-primary">Close</button></div></section></div>'), fA = /* @__PURE__ */ W('<label class="os-permission-row"><input type="checkbox"/> <span><b> </b> <small> </small></span></label>'), dA = /* @__PURE__ */ W('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog" role="dialog" aria-modal="true" aria-label="Application permissions"><h2> </h2> <p class="os-dialog-sub"> </p> <dl class="os-dialog-meta"><div><dt>Version</dt><dd> </dd></div> <div><dt>Package size</dt><dd> </dd></div> <div><dt>Publisher</dt><dd> </dd></div> <div><dt>Signature</dt><dd> </dd></div></dl> <div class="os-permission-list"><strong>Permissions</strong> <!></div> <p class="os-dialog-note">Permissions you do not allow stay blocked. You can change them later in Settings → Applications. Applications run in a sandboxed frame and cannot read the desktop directly.</p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button" class="os-dialog-primary"> </button></div></section></div>'), hA = /* @__PURE__ */ W('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-dialog-small" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button"> </button></div></section></div>'), pA = /* @__PURE__ */ W('<div class="os-notifications" aria-live="polite"></div> <!> <!> <!>', 1);
function mA(e, t) {
  mt(t, !0);
  function r(d) {
    return !Number.isFinite(d) || d <= 0 ? "0 KB" : d < 1048576 ? Math.max(1, Math.round(d / 1024)) + " KB" : (d / 1048576).toFixed(2) + " MB";
  }
  var n = pA(), i = Mt(n);
  qe(i, 21, () => t.controller.notifications, (d) => d.id, (d, h) => {
    var p = cA();
    let m;
    var w = I(p), v = I(w), y = L(v, !0), k = g(v, 2), b = (S) => {
      var O = lA(), T = L(O, !0);
      V(() => F(T, l(h).body)), C(S, O);
    };
    fe(k, (S) => {
      l(h).body && S(b);
    }), x(w);
    var A = g(w, 2);
    x(p), V(() => {
      m = Ue(p, 1, "os-notification", null, m, {
        success: l(h).tone === "success",
        error: l(h).tone === "error"
      }), F(y, l(h).title);
    }), z("click", A, () => t.controller.dismissNotification(l(h).id)), C(d, p);
  }), x(i);
  var s = g(i, 2), a = (d) => {
    const h = /* @__PURE__ */ be(() => t.controller.desktopFileView);
    var p = uA(), m = I(p), w = I(m), v = L(w, !0), y = g(w, 2), k = L(y, !0), b = g(y, 2), A = L(b, !0), S = g(b, 2), O = L(S);
    x(m), x(p), V((T) => {
      X(m, "aria-label", l(h).name), F(v, l(h).name), F(k, T), F(A, l(h).content || "This file is empty.");
    }, [() => l(h).source === "terminal" ? "~" + l(h).path.slice(17) : "/" + l(h).path]), z("click", p, (T) => {
      T.target === T.currentTarget && t.controller.closeDesktopFile();
    }), z("click", O, () => t.controller.closeDesktopFile()), C(d, p);
  };
  fe(s, (d) => {
    t.controller.desktopFileView && d(a);
  });
  var o = g(s, 2), c = (d) => {
    const h = /* @__PURE__ */ be(() => t.controller.installPrompt);
    var p = dA(), m = I(p), w = I(m), v = L(w), y = g(w, 2), k = L(y, !0), b = g(y, 2), A = I(b), S = g(I(A)), O = L(S);
    x(A);
    var T = g(A, 2), $ = g(I(T)), R = L($, !0);
    x(T);
    var j = g(T, 2), B = g(I(j)), le = L(B, !0);
    x(j);
    var ae = g(j, 2), U = g(I(ae)), ue = L(U, !0);
    x(ae), x(b);
    var ne = g(b, 2), Se = g(I(ne), 2);
    qe(Se, 16, () => l(h).requested, (ie) => ie, (ie, oe) => {
      const Te = /* @__PURE__ */ be(() => ic(oe)), ce = /* @__PURE__ */ be(() => l(h).updating && (l(h).inspection.existing?.grantedPermissions || []).includes(oe));
      var xe = fA(), Oe = I(xe);
      Ze(Oe);
      var Le = g(Oe, 2), Ve = I(Le), Je = L(Ve, !0), st = g(Ve, 2), Ee = L(st);
      x(Le), x(xe), V((Re) => {
        gr(Oe, Re), Oe.disabled = l(ce), F(Je, l(Te)?.title || oe), F(Ee, `${(l(Te)?.description || "Access to this part of HummingOS.") ?? ""}${l(ce) ? " Already granted." : ""}`);
      }, [() => l(h).selected.includes(oe) || l(ce)]), z("change", Oe, () => t.controller.toggleInstallPermission(oe)), C(ie, xe);
    }), x(ne);
    var Ie = g(ne, 4), Ne = I(Ie), q = g(Ne, 2), K = L(q, !0);
    x(Ie), x(m), x(p), V((ie) => {
      F(v, `${l(h).updating ? "Update " : "Install "}${l(h).manifest.name ?? ""}?`), F(k, l(h).manifest.description || "This application asks for permission before it can use part of HummingOS."), F(O, `${l(h).updating && l(h).inspection.existing ? l(h).inspection.existing.version + " → " : ""}${l(h).manifest.version ?? ""}`), F(R, ie), F(le, l(h).manifest.author || l(h).inspection.publisher || "Not stated"), F(ue, l(h).inspection.signed && l(h).inspection.signatureValid ? "Signed and verified" : "Not signed"), F(K, l(h).updating ? "Update" : "Install");
    }, [() => r(l(h).bytes.byteLength)]), z("click", Ne, () => t.controller.cancelInstallPrompt()), z("click", q, () => t.controller.confirmInstallPrompt()), C(d, p);
  };
  fe(o, (d) => {
    t.controller.installPrompt && d(c);
  });
  var u = g(o, 2), f = (d) => {
    const h = /* @__PURE__ */ be(() => t.controller.confirmPrompt);
    var p = hA(), m = I(p), w = I(m), v = L(w, !0), y = g(w, 2), k = L(y, !0), b = g(y, 2), A = I(b), S = g(A, 2);
    let O;
    var T = L(S, !0);
    x(b), x(m), x(p), V(() => {
      X(m, "aria-label", l(h).title), F(v, l(h).title), F(k, l(h).message), O = Ue(S, 1, "os-dialog-primary", null, O, { danger: l(h).danger }), F(T, l(h).confirmLabel);
    }), z("click", A, () => t.controller.resolveConfirm(!1)), z("click", S, () => t.controller.resolveConfirm(!0)), C(d, p);
  };
  fe(u, (d) => {
    t.controller.confirmPrompt && d(f);
  }), C(e, n), vt();
}
Ht(["click", "change"]);
var vA = /* @__PURE__ */ W('<img alt=""/>'), gA = /* @__PURE__ */ W('<button type="button"><span><!></span> <b> </b></button>'), wA = /* @__PURE__ */ W('<div class="os-signin-accounts"></div>'), bA = /* @__PURE__ */ W('<label><span>Confirm password</span> <input type="password" maxlength="80" autocomplete="new-password"/></label> <label><span>Password hint (optional)</span> <input type="text" maxlength="80" autocomplete="off" spellcheck="false" placeholder="Shown after 3 wrong passwords"/></label>', 1), _A = /* @__PURE__ */ W('<p class="os-lock-error" role="alert"> </p>'), yA = /* @__PURE__ */ W('<p class="os-lock-hint"> </p>'), kA = /* @__PURE__ */ W('<div class="os-signin-scrim" role="presentation"><section class="os-dialog os-signin-dialog" role="dialog" aria-modal="true" aria-label="Sign in"><h2> </h2> <!> <form class="os-signin-form" autocomplete="off"><label><span>User name</span> <input type="text" maxlength="40" placeholder="Your name" autocomplete="off" spellcheck="false"/></label> <label><span>Password</span> <input type="password" maxlength="80"/></label> <!> <!> <!> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel"> </button> <button type="submit" class="os-dialog-primary"> </button></div></form></section></div>');
function SA(e, t) {
  mt(t, !0);
  let r = kn(t, "controller", 7), n = /* @__PURE__ */ Z($e(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z(""), a = /* @__PURE__ */ Z(""), o = /* @__PURE__ */ Z(!1), c, u;
  const f = /* @__PURE__ */ be(() => r().accounts.find((q) => q.name.toLowerCase() === l(n).trim().toLowerCase()) || null), d = /* @__PURE__ */ be(() => !l(f) || !l(f).passwordHash);
  async function h(q) {
    if (q.preventDefault(), l(o)) return;
    const K = l(n).replace(/\s+/g, " ").trim();
    if (!K) {
      r().lock.error = "Enter a user name to sign in.", c?.focus({ preventScroll: !0 });
      return;
    }
    _(o, !0);
    try {
      await r().signIn(K, l(i), l(s), l(a)), r().lock.error ? u?.focus({ preventScroll: !0 }) : (_(i, ""), _(s, ""));
    } finally {
      _(o, !1);
    }
  }
  function p(q) {
    l(o) || (_(n, q.name, !0), _(i, ""), _(s, ""), _(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, requestAnimationFrame(() => u?.focus({ preventScroll: !0 })));
  }
  Zt(() => {
    r().signInPromptOpen && requestAnimationFrame(() => {
      if (r().signInPromptOpen) {
        if (l(f) && !l(d)) {
          u?.focus({ preventScroll: !0 });
          return;
        }
        c && (c.focus({ preventScroll: !0 }), c.value && c.select());
      }
    });
  });
  var m = kA(), w = I(m), v = I(w), y = L(v, !0), k = g(v, 2), b = (q) => {
    var K = wA();
    qe(K, 21, () => r().accounts, (ie) => ie.id, (ie, oe) => {
      var Te = gA();
      let ce;
      var xe = I(Te), Oe = I(xe), Le = (Ee) => {
        var Re = vA();
        V(() => X(Re, "src", l(oe).avatar)), C(Ee, Re);
      }, Ve = (Ee) => {
        var Re = Or();
        V((ut) => F(Re, ut), [() => Vs(l(oe).name)]), C(Ee, Re);
      };
      fe(Oe, (Ee) => {
        l(oe).avatar ? Ee(Le) : Ee(Ve, -1);
      }), x(xe);
      var Je = g(xe, 2), st = L(Je, !0);
      x(Te), V(() => {
        X(Te, "title", "Sign in as " + l(oe).name), ce = Ue(Te, 1, "", null, ce, { selected: l(f)?.id === l(oe).id }), F(st, l(oe).name);
      }), z("click", Te, () => p(l(oe))), C(ie, Te);
    }), x(K), C(q, K);
  };
  fe(k, (q) => {
    r().accounts.length && q(b);
  });
  var A = g(k, 2), S = I(A), O = g(I(S), 2);
  Ze(O), et(O, (q) => c = q, () => c), x(S);
  var T = g(S, 2), $ = g(I(T), 2);
  Ze($), et($, (q) => u = q, () => u), x(T);
  var R = g(T, 2), j = (q) => {
    var K = bA(), ie = Mt(K), oe = g(I(ie), 2);
    Ze(oe), x(ie);
    var Te = g(ie, 2), ce = g(I(Te), 2);
    Ze(ce), x(Te), V(() => {
      oe.disabled = l(o), ce.disabled = l(o);
    }), Xt(oe, () => l(s), (xe) => _(s, xe)), Xt(ce, () => l(a), (xe) => _(a, xe)), C(q, K);
  };
  fe(R, (q) => {
    l(d) && q(j);
  });
  var B = g(R, 2), le = (q) => {
    var K = _A(), ie = L(K, !0);
    V(() => F(ie, r().lock.error)), C(q, K);
  };
  fe(B, (q) => {
    r().lock.error && q(le);
  });
  var ae = g(B, 2), U = (q) => {
    var K = yA(), ie = L(K);
    V(() => F(ie, `Hint: ${r().lock.hint ?? ""}`)), C(q, K);
  };
  fe(ae, (q) => {
    r().lock.hint && q(U);
  });
  var ue = g(ae, 2), ne = I(ue), Se = L(ne, !0), Ie = g(ne, 2), Ne = L(Ie, !0);
  x(ue), x(A), x(w), x(m), V(() => {
    F(y, r().activeAccount ? r().activeAccount.name : "Sign in to HummingOS"), O.disabled = l(o), X($, "autocomplete", l(d) ? "new-password" : "off"), $.disabled = l(o), F(Se, r().activeAccount ? "Close" : "Continue without signing in"), Ie.disabled = l(o), F(Ne, l(o) ? "Signing in…" : "Sign in");
  }), z("click", m, (q) => {
    q.target === q.currentTarget && r().continueWithoutSignIn();
  }), Yt("submit", A, h), Xt(O, () => l(n), (q) => _(n, q)), Xt($, () => l(i), (q) => _(i, q)), z("click", ne, () => r().continueWithoutSignIn()), C(e, m), vt();
}
Ht(["click"]);
var xA = /* @__PURE__ */ W('<section><div class="os-wallpaper"></div> <!> <!> <div class="os-workspace" id="os-workspace"><!> <div class="os-window-layer" id="os-window-layer"></div> <!> <!> <!> <!></div> <!> <!> <!> <!> <div id="os-toast" role="status"> </div></section>');
function AA(e, t) {
  mt(t, !0);
  let r = kn(t, "controller", 7);
  Cg(r());
  let n, i, s = /* @__PURE__ */ Z(!1), a = !1, o = null;
  const c = /* @__PURE__ */ be(() => Wo(r().prefs.wallpaper).id);
  function u(P) {
    const ee = P.target;
    ee && (r().launcherOpen && !ee.closest("#os-launcher") && !ee.closest(".os-start-button") && (r().launcherOpen = !1), r().quickOpen && !ee.closest("#os-quick") && !ee.closest(".os-tray") && !ee.closest(".os-top-button") && (r().quickOpen = !1), r().dateOpen && !ee.closest("#os-date") && !ee.closest(".os-tray") && (r().dateOpen = !1), r().contextMenu.open && !ee.closest("#os-context") && (r().contextMenu.open = !1));
  }
  function f(P) {
    const ee = P.target;
    if (!ee) return;
    if (ee.closest(".os-context-menu")) {
      P.preventDefault();
      return;
    }
    if (ee.closest(".os-window") || ee.closest(".os-desktop-icon") || ee.closest(".os-launcher") || ee.closest(".os-quick-panel")) return;
    P.preventDefault(), r().closePanels();
    const ge = i.getBoundingClientRect(), ye = r().uiScale;
    r().openContextMenu(Math.max(6, (P.clientX - ge.left) / ye), Math.max(6, (P.clientY - ge.top) / ye));
  }
  function d() {
    r().lock.visible || setTimeout(() => {
      const P = document.activeElement?.closest?.(".os-window")?.dataset.window;
      P && r().focusedId !== P && r().focusWindow(P);
    }, 0);
  }
  function h(P) {
    const ee = n?.querySelector(".os-taskbar")?.getBoundingClientRect(), ge = ee?.height || 48, ye = 4;
    return P.clientY < window.innerHeight - ge - ye ? !1 : r().prefs.taskbarMode === "floating" ? ee ? P.clientX >= ee.left - ye && P.clientX <= ee.right + ye : !1 : !0;
  }
  function p(P) {
    if (!r().prefs.taskbarAutoHide) {
      l(s) && _(s, !1);
      return;
    }
    h(P) ? _(s, !0) : P.target?.closest(".os-taskbar") || _(s, !1);
  }
  function m(P) {
    const ee = String(P.key || "").toLowerCase();
    return [
      "meta",
      "os",
      "super",
      "hyper"
    ].includes(ee) || [
      "MetaLeft",
      "MetaRight",
      "OSLeft",
      "OSRight",
      "Super_L",
      "Super_R",
      "Hyper_L",
      "Hyper_R"
    ].includes(P.code);
  }
  function w(P) {
    return !P.ctrlKey || !P.altKey || P.metaKey ? !1 : String(P.key || "").toLowerCase() === "t" || P.code === "KeyT";
  }
  function v() {
    r().lock.visible || r().openApp("console");
  }
  const y = /* @__PURE__ */ new WeakMap();
  let k = null;
  function b(P) {
    if (r().lock.visible) {
      P || (a = !0);
      return;
    }
    P || (a = !0, r().toggleLauncher());
  }
  function A() {
    if (r().lock.visible) {
      a = !1;
      return;
    }
    a || r().toggleLauncher(), a = !1;
  }
  function S(P) {
    if (m(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), b(P.repeat);
      return;
    }
    w(P) && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), v());
  }
  function O(P) {
    m(P) && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), A());
  }
  function T(P) {
    let ee;
    try {
      ee = P.document;
    } catch {
      return;
    }
    if (!(!ee || y.get(P) === ee)) {
      y.set(P, ee);
      try {
        P.addEventListener("keydown", S, !0), P.addEventListener("keyup", O, !0);
      } catch {
      }
    }
  }
  function $(P, ee = 0) {
    if (ee > 6) return;
    let ge;
    try {
      ge = Array.from(P.querySelectorAll("iframe"));
    } catch {
      return;
    }
    for (const ye of ge) {
      let Be = null;
      try {
        Be = ye.contentWindow;
      } catch {
      }
      if (Be) {
        T(Be);
        try {
          const zt = Be.document;
          zt && $(zt, ee + 1);
        } catch {
        }
      }
    }
  }
  function R(P) {
    const ee = P.detail;
    ee && (ee.phase === "down" ? b(!!ee.repeat) : ee.phase === "up" ? A() : ee.phase === "terminal" && v());
  }
  function j(P, ee) {
    const ge = xl(P.id);
    if (!ge) return;
    const ye = String(ee.key || "").toLowerCase(), Be = ee.ctrlKey || ee.metaKey;
    if (Be && (ye === "t" || ye === "n")) {
      ye === "t" && ee.shiftKey ? ge.reopenTab() : ge.newTab();
      return;
    }
    if (Be && ye === "w") {
      ge.closeTab();
      return;
    }
    if (Be && ye === "l") {
      ge.focusAddress();
      return;
    }
    if (Be && ye === "d") {
      ge.bookmark();
      return;
    }
    if (Be && ye === "h") {
      ge.history();
      return;
    }
    if (Be && ye === "r") {
      ge.reload();
      return;
    }
    if (Be && ye === "tab") {
      ge.cycle(ee.shiftKey ? -1 : 1);
      return;
    }
    if (ee.key === "F5") {
      ge.reload();
      return;
    }
    if (ee.altKey && ee.key === "ArrowLeft") {
      ge.back();
      return;
    }
    if (ee.altKey && ee.key === "ArrowRight") {
      ge.forward();
      return;
    }
  }
  function B(P, ee) {
    o && clearInterval(o);
    let ge = 0;
    o = setInterval(() => {
      ge += 1;
      const ye = xl(P);
      ye ? (o && clearInterval(o), o = null, ee ? ye.reopenTab() : ye.newTab()) : ge > 100 && (o && clearInterval(o), o = null);
    }, 100);
  }
  function le(P = !1) {
    const ee = r().windows.find((ye) => ye.appId === "browser");
    if (ee) {
      r().focusWindow(ee.id);
      const ye = xl(ee.id);
      if (ye) {
        P ? ye.reopenTab() : ye.newTab();
        return;
      }
      B(ee.id, P);
      return;
    }
    r().openApp("browser");
    const ge = r().windows.find((ye) => ye.appId === "browser");
    ge && B(ge.id, P);
  }
  function ae(P) {
    if (m(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), b(P.repeat);
      return;
    }
    if (r().lock.visible) return;
    const ee = String(P.key || "").toLowerCase(), ge = ee === "t" || P.code === "KeyT";
    if (w(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), v();
      return;
    }
    if (P.target?.closest?.(".console-nano-shell")) return;
    if (P.key === "Escape") {
      r().closePanels();
      return;
    }
    const ye = r().focusedWindow, Be = P.ctrlKey || P.metaKey;
    if (Be && ge && !P.altKey) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), le(P.shiftKey);
      return;
    }
    const zt = /* @__PURE__ */ new Set([
      "n",
      "w",
      "l",
      "r",
      "tab",
      "d",
      "h"
    ]), Gt = P.shiftKey && [
      "i",
      "j",
      "c"
    ].includes(ee);
    if (Be && (zt.has(ee) || Gt)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), ye?.appId === "browser" && j(ye, P);
      return;
    }
    if (P.key === "F5" || P.key === "F12") {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), ye?.appId === "browser" && j(ye, P);
      return;
    }
    if (P.altKey && (P.key === "ArrowLeft" || P.key === "ArrowRight")) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), ye?.appId === "browser" && j(ye, P);
      return;
    }
    P.altKey && P.key === "F4" && ye && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), r().closeWindow(ye.id));
  }
  function U(P) {
    m(P) && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), A());
  }
  function ue() {
    r().noteActivity();
  }
  ar(() => {
    document.addEventListener("keydown", ae, !0), document.addEventListener("keyup", U, !0), window.addEventListener("pointerdown", ue, !0), window.addEventListener("blur", d), window.addEventListener("hummingos-home-key", R);
    const P = () => $(document);
    return document.addEventListener("load", P, !0), k = setInterval(() => $(document), 400), $(document), () => {
      document.removeEventListener("keydown", ae, !0), document.removeEventListener("keyup", U, !0), window.removeEventListener("pointerdown", ue, !0), window.removeEventListener("blur", d), window.removeEventListener("hummingos-home-key", R), document.removeEventListener("load", P, !0), k && clearInterval(k), k = null, o && clearInterval(o);
    };
  });
  var ne = xA();
  let Se;
  var Ie = g(I(ne), 2), Ne = (P) => {
    {
      let ee = /* @__PURE__ */ be(() => !r().prefs.reduceMotion && r().prefs.animations);
      Z2(P, { get active() {
        return l(ee);
      } });
    }
  };
  fe(Ie, (P) => {
    l(c) === "flurry" && P(Ne);
  });
  var q = g(Ie, 2);
  sS(q, { get controller() {
    return r();
  } });
  var K = g(q, 2), ie = I(K);
  dS(ie, { get controller() {
    return r();
  } });
  var oe = g(ie, 2);
  qe(oe, 21, () => r().windows, (P) => P.id, (P, ee) => {
    P2(P, {
      get controller() {
        return r();
      },
      get win() {
        return l(ee);
      }
    });
  }), x(oe);
  var Te = g(oe, 2), ce = (P) => {
    R2(P, { get controller() {
      return r();
    } });
  };
  fe(Te, (P) => {
    r().launcherOpen && P(ce);
  });
  var xe = g(Te, 2), Oe = (P) => {
    H2(P, { get controller() {
      return r();
    } });
  };
  fe(xe, (P) => {
    r().quickOpen && P(Oe);
  });
  var Le = g(xe, 2), Ve = (P) => {
    W2(P, { get controller() {
      return r();
    } });
  };
  fe(Le, (P) => {
    r().dateOpen && P(Ve);
  });
  var Je = g(Le, 2), st = (P) => {
    G2(P, { get controller() {
      return r();
    } });
  };
  fe(Je, (P) => {
    r().contextMenu.open && P(st);
  }), x(K), et(K, (P) => i = P, () => i);
  var Ee = g(K, 2);
  X2(Ee, { get controller() {
    return r();
  } });
  var Re = g(Ee, 2), ut = (P) => {
    oA(P, { get controller() {
      return r();
    } });
  };
  fe(Re, (P) => {
    r().lock.visible && P(ut);
  });
  var gt = g(Re, 2), Ke = (P) => {
    SA(P, { get controller() {
      return r();
    } });
  };
  fe(gt, (P) => {
    r().signInPromptOpen && P(Ke);
  });
  var de = g(gt, 2);
  mA(de, { get controller() {
    return r();
  } });
  var N = g(de, 2);
  let J;
  var Ae = L(N, !0);
  x(ne), et(ne, (P) => n = P, () => n), V((P, ee, ge, ye, Be, zt) => {
    Se = Ue(ne, 1, "os-root", null, Se, { "os-taskbar-revealed": l(s) }), X(ne, "data-theme", r().prefs.theme), X(ne, "data-wallpaper", l(c)), X(ne, "data-reduce-motion", P), X(ne, "data-taskbar-autohide", ee), X(ne, "data-taskbar-mode", r().prefs.taskbarMode), X(ne, "data-taskbar-liquid", ge), X(ne, "data-taskbar-icons", r().prefs.taskbarIconSize), X(ne, "data-desktop-icons", ye), X(ne, "data-monochrome-icons", Be), jn(ne, zt), J = Ue(N, 1, "os-toast", null, J, {
      visible: r().toast.visible,
      "os-toast-error": r().toast.tone === "error"
    }), F(Ae, r().toast.message);
  }, [
    () => String(r().prefs.reduceMotion || !r().prefs.animations),
    () => String(r().prefs.taskbarAutoHide),
    () => String(r().prefs.taskbarLiquidGlass),
    () => String(r().prefs.showDesktopIcons),
    () => String(r().prefs.monochromeIcons),
    () => `--taskbar-alpha:${Math.max(0.1, 1 - r().prefs.taskbarTransparency / 100)};--accent:${r().prefs.accentColor};--ui-scale:${r().uiScale};--font-scale:${r().prefs.fontScale / 100};--app-corner-radius:${Math.max(0, Math.min(16, Number(r().prefs.appCornerRadius) || 0))}px;--app-icon-radius:${Math.max(0, Math.min(50, Math.round(Number(r().prefs.appIconRadius) || 0)))}%;--wallpaper-image:${eS(r().prefs.wallpaper)}`
  ]), Yt("pointerdown", ne, u, !0), z("pointermove", ne, p), Yt("pointerleave", ne, () => {
    _(s, !1);
  }), z("keydown", ne, ue), z("contextmenu", ne, (P) => {
    r().lock.visible && P.preventDefault();
  }), z("contextmenu", K, f), C(e, ne), vt();
}
Ht([
  "pointermove",
  "keydown",
  "contextmenu"
]);
function IA(e) {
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
function CA(e = {}) {
  const t = new tS(e);
  t.startClock();
  const r = document.querySelector("#app") || document.body;
  document.documentElement.classList.add("os-desktop-active");
  let n = null;
  try {
    r.replaceChildren(), n = jc(AA, {
      target: r,
      props: { controller: t }
    });
  } catch (i) {
    throw console.error("[HummingOS] The desktop could not be mounted", i), i;
  }
  return IA(t), {
    controller: t,
    destroy() {
      try {
        n && Gd(n);
      } catch {
      }
      t.destroy(), document.documentElement.classList.remove("os-desktop-active");
    }
  };
}
export {
  tS as DesktopController,
  CA as startDesktop
};
