var la = Array.isArray, Hp = Array.prototype.indexOf, Yi = Array.prototype.includes, yo = Array.from, vu = Object.keys, oc = Object.defineProperty, Ur = Object.getOwnPropertyDescriptor, Bp = Object.getOwnPropertyDescriptors, mu = Object.prototype, Wp = Array.prototype, Uf = Object.getPrototypeOf, kl = Object.isExtensible, Up = Object.prototype.hasOwnProperty, Zp = () => {
};
function qp(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Zf() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
var yA = 1 << 24, gr = 2048, rr = 4096, lc = 8192, qf = 16384, Gf = 32768, Sl = 1 << 25, ko = 65536, Gp = 1 << 17, Xi = 1 << 19, mn = 1 << 28, kA = 1 << 20, gu = 1 << 21, cc = 1 << 22, wn = 1 << 23, Vp = 1 << 27, Fn = 1 << 26, vi = /* @__PURE__ */ Symbol("$state"), Vf = /* @__PURE__ */ Symbol("component"), Kf = /* @__PURE__ */ Symbol("legacy props"), Kp = /* @__PURE__ */ Symbol("proxy path"), Jf = /* @__PURE__ */ Symbol("attributes"), xl = /* @__PURE__ */ Symbol("class"), Al = /* @__PURE__ */ Symbol("style"), El = /* @__PURE__ */ Symbol("text"), Rs = /* @__PURE__ */ Symbol("form reset"), Tl = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Jp = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var Yp = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, $n = {}, Ct = /* @__PURE__ */ Symbol("uninitialized");
function Xp(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function So(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function Qp(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function ev(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var Oe = !1;
function Kr(e) {
  Oe = e;
}
var uc = !1;
function Ga(e) {
  uc = e;
}
var De;
function Wt(e) {
  if (e === null)
    throw So(), $n;
  return De = e;
}
function ca() {
  return Wt(/* @__PURE__ */ rn(De));
}
function k(e) {
  if (Oe) {
    if (/* @__PURE__ */ rn(De) !== null)
      throw So(), $n;
    De = e;
  }
}
function je(e = 1) {
  if (Oe) {
    for (var t = e, r = De; t--; ) r = /* @__PURE__ */ rn(r);
    De = r;
  }
}
function Va(e = !0) {
  for (var t = 0, r = De; ; ) {
    if (Lr(r) === 8) {
      var n = xi(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ rn(r);
    e && Sc(r), r = i;
  }
}
function fc(e) {
  if (!e || Lr(e) !== 8)
    throw So(), $n;
  return xi(e) ?? "";
}
function Yf(e) {
  return e === this.v;
}
function tv(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Xf(e) {
  return !tv(e, this.v);
}
function dc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function hc(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function rv(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function nv(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function iv(e) {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function sv(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function av(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ov(e) {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Qf(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function lv(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function cv(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function uv(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function fv(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function dv(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var pi = [];
function ed() {
  var e = pi;
  pi = [], qp(e);
}
function pn(e) {
  if (pi.length === 0 && !Fs) {
    var t = pi;
    queueMicrotask(() => {
      t === pi && ed();
    });
  }
  pi.push(e);
}
function hv() {
  for (; pi.length > 0; ) ed();
}
var pv = ~(gr | rr);
function Pt(e, t) {
  e.f = e.f & pv | t;
}
function ua(e) {
  (e.f & 512) !== 0 || e.edges === null ? Pt(e, 0) : Pt(e, rr);
}
function vv(e) {
  let t = e.p;
  for (; t !== null && t.c === null; ) t = t.p;
  return t?.c ?? null;
}
function mv(e, t) {
  return e === null && dc({ name: t }), e.c ??= new Map(vv(e) || void 0);
}
var Rt = null;
function Wi(e) {
  Rt = e;
}
function gv(e, t) {
  const r = mv(Rt, "setContext");
  if (0)
    var n;
  return r.set(e, t), t;
}
function _t(e, t = !1, r) {
  Rt = {
    p: Rt,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: Le,
    l: null
  };
}
function yt(e) {
  var t = Rt, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) vd(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Rt = t.p, pc(e);
}
function pc(e = {}) {
  return oc(e, Vf, { value: !0 }), e;
}
function Qi() {
  return !0;
}
var ae = null;
function wv(e, t, r, n) {
  var i = Le, s = t.map(Qi() ? Xs : vc);
  {
    n(s);
    return;
  }
  var a = e.filter((f) => !f.settled);
  if (a.length > 0) {
    var o = bv(Oe || uc), c = td();
    (a.length === 1 ? a[0].promise : Promise.all(a.map((f) => f.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        o(a[0].run.get_batch());
        try {
          u();
        } catch (f) {
          qr(f, i);
        } finally {
          Il();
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
      var f = r.map((h) => /* @__PURE__ */ kv(h)), d = null;
      fa(() => {
        for (var h of f) if (Sv(h)) {
          l(h);
          return;
        }
        d !== null ? Ne.revalidate_branch(d) : d = ir(() => {
          try {
            n([...s, ...f]);
          } catch (p) {
            qr(p, i);
          }
        });
      }, ko);
    }
  }
}
function bv(e = !1) {
  var t = Le, r = He, n = Rt, i = Ne, s = null;
  if (0) var a;
  return function(c = i) {
    Qr(t), br(r), Wi(n), Ga(e), c !== null && (t.f & 16384) === 0 && hr(c).activate();
  };
}
var _v = !1;
function Il(e = !0) {
  _v = !1, Ga(!1), Qr(null), br(null), Wi(null), e && Ne?.deactivate();
}
var yv = null;
function td() {
  var e = Le, t = e.b, r = hr(Ne);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), hr(r).decrement(e);
  };
}
function hr(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function Xs(e) {
  var t = 2 | gr;
  return Le !== null && (Le.f |= Xi), {
    ctx: Rt,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Yf,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: Ct,
    wv: 0,
    parent: Le,
    ac: null
  };
}
var En = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function kv(e, t, r, n) {
  var i = Qs(Ct);
  i.f |= cc;
  var s = /* @__PURE__ */ new Set(), a = yv, o = a && Ne, c = a && [];
  function u(f = !1) {
    var d = c;
    if (d !== null) {
      c = f ? null : [], f && (o = null);
      for (const h of d) h();
    }
  }
  return pm(() => {
    var f = Le, d = Zf();
    try {
      var h = e();
      if (h === Ct) return;
      var p = Promise.resolve(h), m = Vt?.signal;
      p.then((E) => {
        Il(), m?.aborted || d.resolve(E);
      }, (E) => {
        Il(), !(m?.aborted || E === Tl && a === null) && d.reject(E === Tl ? En : E);
      });
    } catch (E) {
      d.reject(E);
    }
    var g = Ne, v = td();
    g.async_deriveds?.get(f)?.reject(En), s.add(d), (g.async_deriveds ??= /* @__PURE__ */ new Map()).set(f, d);
    const b = (E, _ = void 0) => {
      if (c !== null && _ !== En && (o ??= g, hr(g) !== hr(o))) {
        c.push(() => {
          var x = (f.f & 16384) !== 0 || (g.linked ? g.async_deriveds?.get(f) !== d : !hr(g).linked);
          b(E, x ? En : _);
        });
        return;
      }
      if (v(), s.delete(d), _) {
        if (c !== null && o !== null && (s.size > 0 || _ === En) && hr(o) === hr(g) && hr(g).async_deriveds?.get(f) === d) {
          o = null, u();
          return;
        } else if (_ === En) return;
      }
      var I = i.equals(E) && !_ && (i.f & 8388608) === 0;
      hr(g).capture(i, _ ?? E, I, !!_), a !== null && (a.switch(g), a.continued.push(() => u(!0)), a = null), n?.(_), n = void 0;
    };
    d.promise.then(b, (E) => b(null, E || "unknown"));
  }), Ac(() => {
    n?.(En), n = void 0;
    for (const f of s) f.reject(En);
    c !== null && queueMicrotask(() => u(!0));
  }), i;
}
function Sv(e) {
  return (qe?.get(e) ?? e).v === Ct;
}
// @__NO_SIDE_EFFECTS__
function ke(e) {
  const t = /* @__PURE__ */ Xs(e);
  return Sd(t), t;
}
// @__NO_SIDE_EFFECTS__
function vc(e) {
  const t = /* @__PURE__ */ Xs(e);
  return t.equals = Xf, t;
}
function xv(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) Ut(t[r]);
  }
}
function xo(e) {
  var t = Le, r = e.parent;
  if (!Rr && r !== null && e.v !== Ct && (r.f & 24576) !== 0)
    return Xp(), ua(e), e.v;
  Qr(r);
  var n = Fv;
  try {
    return xv(e), Md(e);
  } finally {
    Qr(t);
  }
}
function Ka(e) {
  var t = e;
  if (zo(t)) {
    var r = Mt?.records, n = r?.get(t), i = n === void 0 ? null : Pc(t);
    if (n !== void 0 && na(n.deps, n.dv, i)) {
      if (Hn(i)) return;
      r.delete(t), zd(t, n);
    } else xo(t);
  }
}
function Ja(e) {
  return e;
  var t, r, n, i, s, a, o, c, u;
}
function Av(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), Nc(t), t.fn !== null && (t.teardown = Zp), Cc(t), Tc(t));
}
function rd(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && ia(t);
}
var jt = null, ui = null, Ne = null, Aa = null, It = null;
function Ml(e) {
  It = e;
}
function Ya(e) {
  var t = It = {
    reverted_values: new Map(It?.reverted_values),
    derived_cache: null,
    parent: It
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function mc(e, t) {
  for (var r = It; r !== null; r = r.parent) {
    var n = r.reverted_values;
    if (t !== void 0) {
      var i = n.get(e);
      if (i === void 0 || i.v === Ps(e)) continue;
      n.set(t, {
        v: t.v,
        wv: Po(),
        e: !1,
        assigned: !1
      });
    }
    n.delete(e), r.derived_cache?.clear();
  }
}
var qe = null;
function Ps(e) {
  return (qe?.get(e) ?? e).v;
}
var Nn = null, Mt = null, Ol = null, Ev = /* @__PURE__ */ new Set(), Tv = /* @__PURE__ */ new Set(), Fs = !1, $s = null, js = null, wu = 0, Fa = 0;
function gc() {
  return ++Fa;
}
var Iv = 1, Xo = null, bu = 0, Pl = [], Xa = [];
function Mv(e) {
  for (let t = Xa.length - 1; t >= 0; t--) e.wv >= Xa[t] && Pl[t].push(e);
}
var gn = class zl {
  id = Iv++;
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
    ui === null ? jt = ui = this : (ui.next = this, this.prev = ui), ui = this;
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
      (n & 24576) === 0 && !this.#d(r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, rr), this.revalidate_branch(r));
    }
  }
  #v(t) {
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
    if (Ne = Aa = this, this.#e !== null && this.#a.length > 0) {
      for (const E of this.#a) {
        var t = this.#e.get(E) ?? 0;
        t <= 1 ? this.#e.delete(E) : this.#e.set(E, t - 1);
      }
      this.#a.length = 0;
    }
    if (It?.derived_cache?.clear(), this.started = !0, Xo = this.id, this.#s !== null) {
      for (const [E, _] of this.#s) this.#k(E, _);
      this.#s.clear();
    }
    this.activate();
    for (var r = $s = [], n = [], i = js = [], s = bu + 1; this.#n.length > 0; ) {
      wu++ > 1e3 && (this.#g(), Ov());
      var a = ++bu, o = this.#v(a);
      Pl.push(o), Xa.push(a);
      try {
        for (let E = 0; E < o.length; E++) {
          var c = o[E];
          (c.f & 16384) === 0 && this.#p(c, r, n, a);
        }
      } catch (E) {
        const _ = this.#w();
        if (_)
          this.#u(n), this.#u(r), this.#u(this.#n), this.#u(i);
        else {
          for (const I of this.#n) Pt(I, 0);
          for (const I of i) Pt(I, 0);
        }
        this.#n = [];
        for (const I of o) sd(I, 0);
        throw _ || this.discard(), E;
      } finally {
        Pl.pop(), Xa.pop();
      }
      if (this.#n.length > 0) {
        for (const E of n) this.#n.push(E);
        for (const E of r) this.#n.push(E);
        n.length = 0, r.length = 0;
      }
    }
    if (Ne = null, i.length > 0) {
      var u = zl.ensure();
      for (const E of i) (E.f & 6144) !== 0 && u.schedule(E, rr);
    }
    if ($s = null, js = null, this.merge_requests !== null && this.merge_requests.size > 0) {
      const E = Array.from(this.merge_requests, hr).filter((_) => _ !== this && _.linked && !_.is_fork).sort((_, I) => _.id - I.id);
      if (this.merge_requests.clear(), E.length > 0) {
        this.#u(n), this.#u(r);
        for (var f = this, d = E.length; d--; ) {
          var h = E[d];
          h !== f && (h.#x(f), f = h);
        }
        return f;
      }
    }
    const p = this.#_();
    if (p)
      return this.#u(n), this.#u(r), p.#x(this), p;
    this.#E(!0), this.#A(this.#t);
    var m = Ea, g = ji;
    try {
      Ea = !0;
      var v = _u(n);
      _u(r, v);
    } finally {
      Ea = m, ji = g;
    }
    this.#i?.resolve();
    var b = Ne;
    if (!this.#e?.size && (this.#n.length === 0 || b !== null) && this.#g(), b !== null && It !== null)
      for (const [E, _] of It.reverted_values) b.previous.get(E)?.wv !== _.wv && It.reverted_values.delete(E);
    return b;
  }
  #m(t) {
    return;
    var r, n;
    for (const o of r) {
      var i;
      if (i !== null)
        for (const c of i) {
          var s = c.f;
          if ((s & 2) !== 0) {
            (s & 6144) === 0 && Pt(c, rr), r.add(c);
            continue;
          }
          var a = c;
          n.has(a) || (n.add(a), (s & 155648) === 0 && !this.is_skipped(a) && this.schedule(a, rr));
        }
    }
  }
  #p(t, r, n, i) {
    t.wv = i - 1;
    for (var s = t.first; s !== null; ) {
      var a = s.f, o = (a & 96) !== 0;
      if (!(o && s.wv < i || (a & 139264) !== 0 || this.#d(s)) && s.fn !== null) {
        o ? (a & 64) !== 0 && (s.wv = i - 1) : (a & 4) !== 0 ? r.push(s) : (a & 1048576) !== 0 ? n.push(s) : zo(s) && ia(s);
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
      (this.records ??= /* @__PURE__ */ new Map()).set(i, s), t.records?.delete(i), ro(i, r);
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
      var n = t[r], i = n.f & (gr | rr);
      i !== 0 && (this.#y(n, n.dv === null ? rr : i), Pt(n, 0));
    }
  }
  capture(t, r, n, i = !1, s = null) {
    var a = this.previous.get(t), o = zv(this, t);
    a === void 0 && (a = o?.previous.get(t), a === void 0 && (t.v !== Ct || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & wn) !== 0,
      assigned: (t.f & Fn) !== 0
    }), a !== void 0 && this.previous.set(t, a)), Rr ? mc(t) : a !== void 0 && (It?.reverted_values.set(t, a), It?.derived_cache?.clear());
    var c = {
      v: r,
      wv: n ? t.wv : Po(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & cc) !== 0
    };
    this.current.set(t, c), Ea && (ji ??= /* @__PURE__ */ new Set()).add(t), qe?.set(t, c), n && Oo(), Nn?.delete(t), !this.is_fork && o !== null && o.previous.set(t, c), !this.is_fork && !n && o === null && Nv(t, c), n || (Fa++, this.mark(t, gr, s));
  }
  deactivate() {
    Ne = Aa = Mt = null;
  }
  flush() {
    var t = Ya(this.previous);
    try {
      this.#c();
    } finally {
      wu = 0, Ol = null, $s = null, js = null, It = t.parent, this.deactivate();
    }
  }
  discard() {
    this.#A(this.#r), this.#g(), this.#i?.resolve();
  }
  #T() {
    return;
    for (let s = jt; s !== null; s = s.next)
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
          i && t ? s.discard() : r.length > 0 && (s.#m(r), Ev.add(s));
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
    (this.#t ??= /* @__PURE__ */ new Map()).set(t, Cn?.size ? Cn : null);
  }
  ondiscard(t) {
    (this.#r ??= /* @__PURE__ */ new Map()).set(t, Cn?.size ? Cn : null);
  }
  #A(t) {
    t === null || t.size === 0 || (Ai(() => {
      for (const [n, i] of t) {
        if (i === null) {
          n(this);
          continue;
        }
        var r = Ya();
        for (const [s, a] of i) r.reverted_values.has(s) && r.reverted_values.set(s, a);
        try {
          n(this);
        } finally {
          It = r.parent;
        }
      }
    }), t.clear());
  }
  settled() {
    return (this.#i ??= Zf()).promise;
  }
  static ensure() {
    if (Ne === null) {
      const t = Ne = new zl();
      Aa === null && !Fs && pn(() => {
        t.started || t.flush();
      });
    }
    return Ne;
  }
  activate() {
    Ne = this, Mt = this, Xo !== this.id && (Xo = null);
  }
  with_view(t) {
    return Mt === this ? t() : Lv(() => (this.activate(), t()));
  }
  get_record(t) {
    var r = this.records?.get(t);
    return r;
    var n;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null)
      for (var s = Qi(), a = i.length, o = 0; o < a; o++) {
        var c = i[o], u = c.f;
        if (!(!s && c === Le)) {
          var f = (u & gr) === 0;
          if (um && (u & 131072) !== 0) {
            if (!this.is_fork) {
              f && Pt(c, r);
              var d = c;
              Qa.size === 0 && pn(Cv), Qa.set(d, this);
            }
          } else if ((u & 2) !== 0) {
            f && Pt(c, r);
            var h = c;
            Nn?.delete(h), h.mv !== Fa && (h.mv = Fa, this.mark(h, rr, n));
          } else if (f) {
            var p = c;
            (u & 16) !== 0 && dn !== null && (Pt(p, r), dn.add(p)), n !== null ? (Pt(p, r), n.push(p)) : this.schedule(p, r);
          }
        }
      }
  }
  schedule(t, r) {
    if (Ol = t, Aa === this || !this.started && !this.is_fork && t === He) {
      this.#k(t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && Mt === null) {
      this.#k(t, r);
      return;
    }
    (t.f & 2097152) === 0 && (r = rr), this.#y(t, r);
  }
  #k(t, r) {
    (t.f & 2048) === 0 && Pt(t, r), this.#n.push(t);
  }
  #E(t = !1) {
    var r = this.records;
    if (r !== null) {
      this.records = null;
      for (const [i, s] of r) {
        if ((i.f & 16386) === 0) {
          var n = !1;
          t && !n && zd(i, s), Mm(i);
        }
        ro(i, s);
      }
    }
  }
  #I() {
    return;
    var t, r;
  }
  #g() {
    if (this.linked) {
      var t = this.prev, r = this.next;
      t === null ? jt = r : t.next = r, r === null ? ui = t : r.prev = t, this.linked = !1, this.#E();
    }
  }
};
function wc(e) {
  return nd(e);
}
function nd(e) {
  var t = Fs, r = Mt !== Ne ? Mt : null;
  Fs = !0;
  try {
    var n;
    for (e && (nd(), n = e()); ; ) {
      if (hv(), Ne === null) return n;
      Ne.flush();
    }
  } finally {
    Fs = t, Mt = r;
  }
}
function Ov() {
  if (0) {
    var e;
    for (const r of Ne.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    av();
  } catch (r) {
    qr(r, Ol);
  }
}
var Ea = !1, ji = null, dn = null, Cn = null;
function Pv(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function _u(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && !Ne?.is_skipped(i) && !Pv(i) && zo(i)) {
      dn = /* @__PURE__ */ new Set();
      var s = ra;
      if (ia(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Io(i), dn?.size > 0) {
        var a = It;
        t !== null && Ya(t);
        var o = Cn;
        Cn = new Map(t);
        try {
          for (const u of dn) {
            if ((u.f & 24576) !== 0 || Ne?.is_skipped(u)) continue;
            const f = [u];
            let d = u.parent;
            for (; d !== null; )
              dn.has(d) && (dn.delete(d), f.push(d)), d = d.parent;
            for (let h = f.length - 1; h >= 0; h--) {
              const p = f[h];
              (p.f & 24576) !== 0 || Ne?.is_skipped(p) || ia(p);
            }
          }
        } finally {
          Cn = o, dn?.clear(), It = a;
        }
      }
      if (ra !== s && Ne !== null && ji !== null) for (const u of ji) {
        var c = Ne.current.get(u);
        c !== void 0 && c.wv > s && (t ??= /* @__PURE__ */ new Map()).set(u, c);
      }
    }
    ji?.clear();
  }
  return dn = null, t;
}
function zv(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function Nv(e, t) {
  Oo(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | wn : e.f & ~wn, (e.f & 2) !== 0 && (e.f |= Fn, ua(e));
}
var Qa = /* @__PURE__ */ new Map(), id = !1, yu = null;
function Cv() {
  wc(() => {
    const t = Qa;
    Qa = /* @__PURE__ */ new Map();
    for (const [r, n] of t) {
      const i = Dv.get(r);
      (r.f & 16384) === 0 && ((r.f & 10240) === 0 && ((r.f & 4096) === 0 && Pt(r, rr), zo(r) === !1) || jv(i));
    }
  });
}
var Dv = /* @__PURE__ */ new WeakMap(), Ao = !1;
function Lv(e) {
  var t = qe, r = Nn, n = Mt;
  Mt = null;
  try {
    return e();
  } finally {
    Mt = n;
  }
}
function sd(e, t) {
  if (!(t !== 0 && (e.f & 32) !== 0 && e.wv < t)) {
    Pt(e, 0);
    for (var r = e.first; r !== null; )
      sd(r, t), r = r.next;
  }
}
function ku(e, t) {
  return e.label = t, Rv(e.v, t), e;
}
function Rv(e, t) {
  var r;
  try {
    r = e?.[Kp];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var Fv = /* @__PURE__ */ new Set();
function Qs(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: Yf,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function U(e, t) {
  const r = Qs(e, t);
  return Sd(r), r;
}
// @__NO_SIDE_EFFECTS__
function ad(e, t = !1, r = !0) {
  const n = Qs(e);
  return t || (n.equals = Xf), n;
}
function Hs(e) {
  if (He !== null) {
    var t = yu && He === yu ? Gp : He.f;
    ((t & 131072) !== 0 || !Jr && (t & 4194322) !== 0) && Qi() && (Yr === null || !Yr.has(e)) && fv();
  }
}
function y(e, t, r = !1) {
  return Hs(e), Pn(e, t, r);
}
function Pn(e, t, r = !1) {
  let n = r ? We(t) : t;
  return ea(e, n, js);
}
function $v(e, t) {
  return Hs(e), ea(e, t, js);
}
function ea(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = qe?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = gn.ensure();
    (e.f & 67110914) === 2050 && xo(e), s.capture(e, t, n, !1, r), Qi() && Le !== null && (Le.f & 6240) === 0 && _m(e);
  } else Rr && mc(e);
  return t;
}
function jv(e) {
  $v(e, e.v + 1);
}
function Su(e) {
  Pn(e, e.v + 1);
}
var Hv = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function xu(e) {
  return ((Rr && !Ao && e.wv <= Mo ? It?.reverted_values.get(e) : void 0) ?? qe?.get(e) ?? e).v;
}
function We(e) {
  if (typeof e != "object" || e === null || vi in e || Vf in e) return e;
  const t = Uf(e);
  if (t !== mu && t !== Wp) return e;
  var r = /* @__PURE__ */ new Map(), n = la(e), i = /* @__PURE__ */ U(0), s = null, a = mi, o = (p) => {
    if (mi === a) return p();
    var m = He, g = mi;
    br(null), Iu(a);
    var v = p();
    return br(m), Iu(g), v;
  }, c = e;
  n && r.set("length", /* @__PURE__ */ U(e.length, s));
  var u = "";
  let f = !1;
  function d(p) {
    if (!f) {
      f = !0, u = p, ku(i, `${u} version`);
      for (const [m, g] of r) ku(g, Bv(u, m));
      f = !1;
    }
  }
  var h = (p, m) => o(() => {
    var g = m?.writable ? m.value : Ct, v = /* @__PURE__ */ U(g, s);
    try {
      v.v = We(g);
    } catch {
    }
    return v;
  });
  return new Proxy(c, {
    defineProperty(p, m, g) {
      (!("value" in g) || g.configurable === !1 || g.enumerable === !1 || g.writable === !1) && cv(), Hs(i);
      var v = r.get(m);
      return v === void 0 ? o(() => {
        var b = /* @__PURE__ */ U(g.value, s);
        return r.set(m, b), b;
      }) : Pn(v, g.value, !0), !0;
    },
    deleteProperty(p, m) {
      Hs(i);
      var g = r.get(m);
      if (g === void 0) {
        var v = Ur(p, m);
        if (v === void 0) return !0;
        g = h(m, v), r.set(m, g);
      } else if (Ps(g) === Ct)
        return Rr && mc(g, i), !0;
      return Pn(g, Ct), Su(i), !0;
    },
    get(p, m, g) {
      if (m === vi) return e;
      var v = r.get(m);
      if (v === void 0) {
        var b = m in p, E = b ? Ur(p, m) : void 0;
        (!b || E?.writable || !E && He !== null) && (v = o(() => {
          var I = E ? We(p[m]) : Ct, x = /* @__PURE__ */ U(I, s);
          return x;
        }), r.set(m, v));
      }
      if (v !== void 0) {
        var _ = l(v);
        return _ !== Ct ? _ : Reflect.get(t, m, g);
      }
      return Reflect.get(p, m, g);
    },
    getOwnPropertyDescriptor(p, m) {
      this.has?.(p, m);
      var g = Reflect.getOwnPropertyDescriptor(p, m), v = r.get(m);
      if (v === void 0 && g === void 0 && He !== null && (v = h(m, g), r.set(m, v)), v !== void 0) {
        var b = l(v);
        if (b === Ct) return;
        if (g && "value" in g) g.value = b;
        else return {
          enumerable: !0,
          configurable: !0,
          value: b,
          writable: !0
        };
      }
      return g;
    },
    has(p, m) {
      if (m === vi) return !0;
      var g = r.get(m), v = g === void 0 && Reflect.has(p, m);
      return g !== void 0 || (Le !== null || He !== null) && (!v || Ur(p, m)?.writable) ? (g === void 0 && (g = o(() => {
        var b = v ? We(p[m]) : Ct, E = /* @__PURE__ */ U(b, s);
        return E;
      }), r.set(m, g)), l(g) !== Ct || m in t) : v;
    },
    set(p, m, g, v) {
      Hs(i);
      var b = r.get(m), E = Ur(p, m), _ = b === void 0 ? E !== void 0 : Ps(b) !== Ct;
      if (!_ && E === void 0 && m in p && (!(Ur(t, m) ?? Ur(mu, m))?.writable || !kl(p)))
        return !0;
      if (n && m === "length") for (var I = g; I < Ps(b); I += 1) {
        var x = r.get(I + "");
        x === void 0 && I in p && (x = h(I + "", Ur(p, I)), r.set(I + "", x)), x !== void 0 && Pn(x, Ct);
      }
      if (b === void 0)
        (!_ || E?.writable) && (b = h(m, E), Pn(b, We(g)), r.set(m, b));
      else {
        var T = o(() => We(g));
        Pn(b, T);
      }
      if (E?.set && E.set.call(v, g), !_) {
        if (n && typeof m == "string") {
          var S = r.get("length"), j = Number(m);
          Number.isInteger(j) && j >= Ps(S) && Pn(S, j + 1);
        }
        Su(i);
      }
      return !0;
    },
    ownKeys(p) {
      l(i);
      var m = Reflect.ownKeys(p).filter((b) => {
        var E = r.get(b);
        return E === void 0 || xu(E) !== Ct;
      });
      for (var [g, v] of r) xu(v) !== Ct && !Up.call(p, g) && m.push(g);
      return m;
    },
    setPrototypeOf() {
      uv();
    }
  });
}
function Bv(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : Hv.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
function Nl(e) {
  try {
    if (e !== null && typeof e == "object" && vi in e) return e[vi];
  } catch {
  }
  return e;
}
function od(e, t) {
  return Object.is(Nl(e), Nl(t));
}
var Au, Wv, ld = Qf, cd = Qf;
function Uv() {
  if (Au === void 0) {
    Au = window, Wv = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    ld = Ur(t, "firstChild").get, cd = Ur(t, "nextSibling").get, kl(e) && (e[xl] = void 0, e[Jf] = null, e[Al] = void 0, e.__e = void 0), kl(r) && (r[El] = void 0);
  }
}
function Zv(e) {
  return ae ? ae.createText(e) : document.createTextNode(e);
}
function ta() {
  return ae ? ae.createText("") : document.createTextNode("");
}
function _i() {
  return ae ? ae.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Gt(e) {
  return ae ? ae.getFirstChild(e) : ld.call(e);
}
// @__NO_SIDE_EFFECTS__
function rn(e) {
  return ae ? ae.getNextSibling(e) : cd.call(e);
}
function A(e, t) {
  if (!Oe) return /* @__PURE__ */ Gt(e);
  var r = /* @__PURE__ */ Gt(De);
  if (r === null) r = wr(De, ta());
  else if (t && Lr(r) !== 3) {
    var n = ta();
    return Jn(r, n), Wt(n), n;
  }
  return t && Eo(r), Wt(r), r;
}
function Lt(e, t = !1) {
  if (!Oe) {
    var r = /* @__PURE__ */ Gt(e);
    return Gv(r) && xi(r) === "" ? /* @__PURE__ */ rn(r) : r;
  }
  if (t) {
    if (Lr(De) !== 3) {
      var n = ta();
      return De && Jn(De, n), Wt(n), n;
    }
    Eo(De);
  }
  return De;
}
function $(e, t = !1) {
  if (!Oe) return /* @__PURE__ */ Gt(e);
  var r = A(e, t);
  return k(e), r;
}
function w(e, t = 1, r = !1) {
  let n = Oe ? De : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ rn(n);
  if (!Oe) return n;
  if (r) {
    if (Lr(n) !== 3) {
      var s = ta();
      return n === null ? i && Vv(i, s) : Jn(n, s), Wt(s), s;
    }
    Eo(n);
  }
  return Wt(n), n;
}
function bc(e) {
  if (ae) {
    for (var t = ae.getFirstChild(e); t !== null; ) {
      var r = ae.getNextSibling(t);
      ae.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function ud() {
  return Cn === null ? !1 : (Le.f & Gf) !== 0;
}
function fd(e, t, r) {
  return ae ? ae.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function jn() {
  return ae ? ae.createFragment() : document.createDocumentFragment();
}
function qv(e = "") {
  return ae ? ae.createComment(e) : document.createComment(e);
}
function _c(e, t, r = "") {
  if (ae) {
    ae.setAttribute(e, t, r);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function Eo(e) {
  if (ae || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Lr(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Gv(e) {
  return ae ? !!e && Lr(e) === 8 : e instanceof Comment;
}
function Lr(e) {
  if (e != null) {
    if (ae) {
      const t = ae.getNodeType(e);
      return Yp[t];
    }
    return e.nodeType;
  }
}
function yc(e) {
  return ae ? "" : e.nodeName;
}
function kc(e) {
  return ae ? ae.getLastChild(e) : e.lastChild;
}
function dd(e) {
  return ae ? ae.getParent(e) : e.parentNode;
}
function wr(e, t) {
  return ae ? (ae.insert(e, t, null), t) : e.appendChild(t);
}
function Jn(e, t) {
  if (ae) {
    var r = ae.getParent(e);
    ae.insert(r, t, e);
    return;
  }
  e.before(t);
}
function Vv(e, t) {
  if (ae) {
    var r = ae.getParent(e), n = ae.getNextSibling(e);
    ae.insert(r, t, n);
    return;
  }
  e.after(t);
}
function Sc(e) {
  if (ae) {
    ae.remove(e);
    return;
  }
  e.remove();
}
function Kv(e, t) {
  return ae ? (ae.remove(t), t) : e.removeChild(t);
}
function Jv(e, t) {
  if (ae) {
    ae.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function xi(e) {
  return ae ? ae.getText(e) : e.nodeValue;
}
function xc(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function Yv(e, t) {
  if (ae) {
    xc(ae, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function Xv(e, t) {
  if (ae) {
    xc(ae, e, "checked", t);
    return;
  }
  e.checked = t;
}
function To(e, t) {
  return ae ? ae.getAttribute(e, t) : e.getAttribute(t);
}
function Ui(e, t) {
  if (ae) {
    ae.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function Cl(e, t) {
  return ae ? ae.hasAttribute(e, t) : e.hasAttribute(t);
}
function Qv(e, t) {
  ae && hc({ operation: "innerHTML" }), e.innerHTML = t;
}
function hd(e, t) {
  return ae && hc({ operation: "importNode" }), document.importNode(e, t);
}
function pd(e, t, r, n) {
  if (ae) {
    ae.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function em(e, t, r, n) {
  if (ae) {
    ae.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function tm(e, t) {
  return ae && hc({ operation: "dispatchEvent" }), e.dispatchEvent(t);
}
function rm(e, t, r, n) {
  e.style.setProperty(t, r, n);
}
function nm(e, t) {
  e.style.removeProperty(t);
}
function im(e, t) {
  if (ae) {
    ae.setAttribute(e, "style", t);
    return;
  }
  e.style.cssText = t;
}
function sm(e, t, r) {
  e.classList.toggle(t, r);
}
function am(e) {
  var t = Le;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  qr(e, t);
}
function qr(e, t) {
  if (e === $n) throw e;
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
function om(e) {
  Le === null && (He === null && sv({ rune: e }), iv()), Rr && nv({ rune: e });
}
function lm(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function nn(e, t) {
  var r = Le;
  r !== null && (r.f & 8192) !== 0 && (e |= lc);
  var n = {
    ctx: Rt,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | gr | 512,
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
    r: ae
  }, i = n;
  if ((e & 4) !== 0)
    $s !== null ? $s.push(n) : gn.ensure().schedule(n, gr);
  else if (t !== null) {
    try {
      ia(n);
    } catch (a) {
      throw Ut(n), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= ko));
  }
  if (i !== null && (i.parent = r, r !== null && lm(i, r), He !== null && (He.f & 2) !== 0 && (e & 64) === 0)) {
    var s = He;
    (s.effects ??= []).push(i);
  }
  return n;
}
function cm() {
  return He !== null && !Jr;
}
function Ac(e) {
  const t = nn(0, null);
  return Pt(t, 0), t.teardown = e, t;
}
function Yt(e) {
  om("$effect");
  var t = Le.f;
  if (!He && (t & 32) !== 0 && Rt !== null && !Rt.i) {
    var r = Rt;
    (r.e ??= []).push(e);
  } else return vd(e);
}
function vd(e) {
  return nn(4, e);
}
var um = !1;
function fm(e) {
  gn.ensure();
  const t = nn(64 | Xi, e);
  return () => {
    Ut(t);
  };
}
function dm(e) {
  gn.ensure();
  const t = nn(64 | Xi, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? Zi(t, () => {
      Ut(t), n(void 0);
    }) : (Ut(t), n(void 0));
  });
}
function hm(e) {
  return nn(4, e);
}
function pm(e) {
  return nn(cc | Xi, e);
}
function Ec(e, t = 0) {
  return nn(t, e);
}
function K(e, t = [], r = [], n = []) {
  wv(n, t, r, (i) => {
    nn(0, () => {
      e(...i.map(l));
    });
  });
}
function fa(e, t = 0) {
  var r = nn(16 | t, e);
  return r;
}
function ir(e) {
  return nn(32 | Xi, e);
}
function md(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = Rr, n = Mo, i = It, s = He;
    Tu(!0), br(null);
    try {
      t.call(null);
    } catch (a) {
      qr(a, e.parent);
    } finally {
      Tu(r, n), Ml(i), br(s);
    }
  }
}
function Tc(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    Nc(n);
    var i = n.next;
    (n.f & 64) !== 0 ? (r !== null && Io(n), gd(n)) : Ut(n, t), n = i;
  }
}
function vm(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 64) !== 0 ? (Io(t), gd(t)) : (t.f & 32) === 0 && Ut(t), t = r;
  }
}
function gd(e) {
  e.parent = e.prev = e.next = null, Mv(e);
}
function Ut(e, t = !0) {
  var r = !1, n = null;
  t && e.nodes !== null && e.nodes.end !== null && (mm(e.nodes.start, e.nodes.end), r = !0), e.f |= Sl, Tc(e, t && !r), Cc(e);
  var i = e.nodes && e.nodes.t;
  if (i !== null) for (const a of i) a.stop();
  md(e), e.f ^= Sl, e.f |= qf;
  var s = e.parent;
  s !== null && s.first !== null && Io(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function mm(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ rn(e);
    Sc(e), e = r;
  }
}
function Io(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function Zi(e, t, r = !0) {
  var n = [];
  e.f |= 256, wd(e, n, !0);
  var i = () => {
    r && Ut(e), t && t();
  }, s = n.length;
  if (s > 0) {
    var a = It, o = () => {
      if (!--s) {
        var u = It;
        try {
          a && (a.derived_cache?.clear(), Ml(a)), i();
        } finally {
          a && Ml(u);
        }
      }
    };
    for (var c of n) c.out(o);
  } else i();
}
function wd(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= lc;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const o of n) (o.is_global || r) && t.push(o);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 268435520) === 0) {
        var a = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        wd(i, t, a ? r : !1);
      }
      i = s;
    }
  }
}
function Dn(e) {
  if ((e.f & 8448) !== 0) {
    var t = (e.f & mn) === 0;
    t && (e.f &= -257), bd(e, !0, t);
  }
}
function bd(e, t, r) {
  e.f &= ~lc;
  var n = !1;
  ((e.f & 6144) !== 0 || n) && gn.ensure().schedule(e, rr);
  for (var i = e.first; i !== null; ) {
    var s = i.next, a = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
    (i.f & 268435776) === 0 && bd(i, a ? t : !1, r), i = s;
  }
  var o = e.nodes && e.nodes.t;
  if (r && o !== null)
    for (const c of o) (c.is_global || t) && c.in();
}
function Ic(e, t) {
  if (e.nodes)
    for (var r = null, n = e.nodes.start, i = e.nodes.end; n !== null; ) {
      var s = n === i ? null : /* @__PURE__ */ rn(n);
      wr(t, n), n = s;
    }
}
var gm = null;
function wm(e) {
  Oe && /* @__PURE__ */ Gt(e) !== null && bc(e);
}
var Eu = !1;
function _d() {
  Eu || (Eu = !0, pd(document, "reset", (e) => {
    if (!(e.target instanceof HTMLFormElement)) return;
    const t = e.target;
    Promise.resolve().then(function r() {
      if (e.eventPhase !== Event.NONE) {
        setTimeout(r);
        return;
      }
      if (!e.defaultPrevented) {
        var n = Reflect.get(HTMLFormElement.prototype, "elements", t);
        for (const i of n) i[Rs]?.();
      }
    });
  }, { capture: !0 }));
}
function eo(e) {
  var t = He, r = Le;
  br(null), Qr(null);
  try {
    return e();
  } finally {
    br(t), Qr(r);
  }
}
function bm(e, t, r, n = r) {
  e.addEventListener(t, () => eo(r));
  const i = e[Rs];
  i ? e[Rs] = () => {
    i(), n(!0);
  } : e[Rs] = () => n(!0), _d();
}
function yd(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || Nl(r) === t) : e.includes(t);
}
var Rr = !1, Mo = 0;
function Tu(e, t = ra) {
  Rr = e, Mo = t;
}
var kd = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, He = null, $a = null, Jr = !1;
function br(e) {
  He = e;
}
var Le = null;
function Qr(e) {
  Le = e;
}
var Yr = null;
function Sd(e) {
  He !== null && ((He.f & 2097152) !== 0 || (He.f & 2) !== 0) && (Yr ??= /* @__PURE__ */ new Set()).add(e);
}
var Tt = null, Bs = null, Br = null;
function _m(e) {
  $a !== null && (Br ??= []).push(e);
}
var ra = 1, xd = [], vr = 1, Hi = 1;
function Mc() {
  return Hi - vr - (Tt === null ? 0 : Tt.length);
}
var ym = 0, mi = 0;
function Iu(e) {
  mi = e;
}
var Ln = 0, Rn = null, to = 0, Dl = 0;
function Oo() {
  (Ln !== 0 || qe !== null) && (Rn?.clear(), Dl++, to = gc());
}
function km() {
  Ln = 0, Rn = null;
}
function Sm(e) {
  if (Rn !== null) {
    var t = Rn.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Po(e = !1) {
  return e || Oo(), ++ra;
}
function Ad(e) {
  return qe === null ? (Ka(e), e.wv) : (e.f & 2) !== 0 ? Ja(e).wv : (qe.get(e) ?? e).wv;
}
function na(e, t, r = null) {
  if (e !== null) {
    Ln !== 0 && qe !== null && (Ln += t.length, Ln > 1e5 && (Rn ??= /* @__PURE__ */ new Map()));
    for (var n = 0; n < t.length; n++) {
      var i = Ad(e[n]);
      if (Hn(r)) return !0;
      if (i !== t[n]) return !1;
    }
  }
  return !0;
}
function Oc(e, t, r = null, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    if (Hn(r)) return !1;
    var s = e[i];
    if ((s.f & 2) === 0) {
      if (Ad(s) > t) return !0;
      continue;
    }
    var a = s;
    if (qe === null ? Ka(s) : a = Ja(s), Hn(r)) return !1;
    if (a.wv > t) {
      if (a === s ? (s.f & 67108864) !== 0 : !("dv" in a)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(a)) continue;
      if (Oc(a.deps, t, r, n)) return !0;
      n.add(a);
    }
  }
  return !1;
}
function Ed(e) {
  return (e.f & 4194320) !== 0 && Mt?.get_record(e) || e;
}
function Pc(e) {
  var t = (e.f & 2) !== 0 ? e.parent : e;
  return Hn(t) ? null : t;
}
function Hn(e) {
  return e !== null && (e.f & 16384) !== 0;
}
function zo(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67110912) === 2048) return !0;
  var r = Pc(e);
  if ((t & 67108864) !== 0) {
    if (Oc(e.deps, e.wv, r)) return !0;
  } else {
    var n = Ed(e), i = n.deps, s = n.dv;
    if (s === null) return !0;
    if (Ln !== 0 && (t & 514) === 2 && qe === null) {
      var a = e, o = to;
      if (a.mv === o) return !1;
      if (!na(i, s, r)) return !0;
      o === to && !Hn(r) && (a.mv = o);
    } else if (!na(i, s, r)) return !0;
  }
  return Hn(r) || (t & 512) !== 0 && Pt(e, 0), !1;
}
function Td(e, t, r, n = gr) {
  var i = e.reactions;
  if (i !== null && !(Yr !== null && Yr.has(e)))
    for (var s = 0; s < i.length; s++) {
      var a = i[s];
      if ((a.f & 2) !== 0) {
        var o = a;
        if (o.mv === r) continue;
        o.mv = r, Td(o, t, r, rr);
      } else t === a && gn.ensure().schedule(t, n);
    }
}
var Vt = null, Nr = !1;
function Bn(e) {
  Nr && e && eo(() => e.abort(Tl));
}
function ro(e, t, r = !1) {
  if (!(!Nr || !t?.ac)) {
    for (var n = jt; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === Mt || zc(Ne, n)))) return;
    Bn(t.ac), t.ac = null;
  }
}
function xm(e, t) {
  var r = Ne, n = (t & 2) !== 0;
  if (!(n && Rr && !Ao)) {
    var i = r === null || !r.is_fork;
    ro(e, Mt?.records?.get(e), !0), (n ? qe === null || i && Am(e) : i) && Bn(e.ac);
    for (var s = jt; s !== null; s = s.next) zc(r, s) && ro(e, s.records?.get(e), !0);
  }
}
function Id(e) {
  Bn(e.ac), e.ac = Vt;
}
function Am({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function zc(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (qe === null || t.previous.size === 0 || e.folded.includes(t));
}
function Nc(e) {
  if (!Nr || (e.f & 134217728) === 0) return !1;
  e.f ^= Vp, Bn(e.ac), e.ac = null;
  for (var t = jt; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (Bn(r.ac), r.ac = null);
  }
  return !0;
}
function Em(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : Mt !== null && Mt === Ne;
}
function Md(e) {
  const t = Ne;
  var r = Tt, n = vr, i = Bs, s = Br, a = He, o = $a, c = Yr, u = Rt, f = Jr, d = mi, h = e.f, p = e.deps;
  vr = Hi, Tt = null, Bs = null, Br = null, He = (h & 96) === 0 ? e : null, Yr = null, $a = e, Wi(e.ctx), Jr = !1, mi = ++ym;
  var m = Vt;
  Vt = null, Nr && (h & 134217728) !== 0 && xm(e, h);
  try {
    e.f |= gu;
    var g = (0, e.fn)();
    if (e.f |= Gf, Ou(e, h, g, !1), Br !== null && Qi() && !Jr && Hi > vr && (e.f & 6146) === 0)
      for (var v = gc(), b = 0; b < Br.length; b++) Td(Br[b], e, v);
    return Br !== null && a !== null && a === o && a !== e && (s === null ? s = Br : s.push(...Br)), g;
  } catch (I) {
    var E = I;
    try {
      if (id && (h & 2) !== 0) throw I;
      E = am(I);
    } finally {
      Ou(e, h, E, E === I);
    }
    return E;
  } finally {
    var _ = Vt?.signal;
    Nr && t !== null && _ !== void 0 && _.addEventListener("abort", () => {
      if (Ne !== null) {
        const I = hr(t);
        I !== Ne && I.linked && !I.is_fork && (Ne.merge_requests ??= /* @__PURE__ */ new Set()).add(I);
      }
    }), Tt !== null && Mu(Tt, Tt.length), p !== null && Mu(p, Mc()), e.f ^= gu, Hi = vr, vr = n, Tt = r, Bs = i, Br = s, He = a, $a = o, Yr = c, Wi(u), Jr = f, mi = d, Vt = m;
  }
}
function Mu(e, t) {
  if (vr === 1) for (let r = 0; r < t; r++) e[r].rv = 0;
  else for (let r = t - 1; r >= 0; r--) e[r].rv = xd.pop();
}
function Ou(e, t, r, n) {
  var i = e.deps, s = Hi - vr, a = e.dv;
  if ((e.f & 16384) !== 0) {
    Bn(Vt);
    return;
  }
  if (Nr && Vt !== null && (e.f & 134217728) === 0 && (Bn(Vt), Vt = null), (t & 2) !== 0 && Rr && !Ao) {
    Pm(i, s, t, r, n);
    return;
  }
  if ((t & 2) !== 0 && qe === null && jt !== null && jt.next !== null && Pd(e, t), Tt === null && qe === null && a !== null && s === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var o = 0; o < s; o++) a[o] = i[o].wv;
    a.length !== s && (a.length = s), (t & 2) !== 0 && Od(e, r, n), Nr && (e.ac || Vt) && Id(e);
    return;
  }
  Tm(e, t, s, r, n);
}
function Od(e, t, r) {
  if (id && r) {
    e.dv = null, Pt(e, gr);
    return;
  }
  var n = e.f & ~Fn;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Po(!0), n = r ? n | wn : n & ~wn), e.f = n, ua(e);
}
function Tm(e, t, r, n, i) {
  var s = Em(t), a = e.deps, o = a, c = Mc();
  (Tt !== null || c !== a?.length) && (o = c === 0 ? Tt : a.slice(0, c).concat(Tt ?? []));
  var u = (!s && qe === null ? e.dv : Bs) ?? [];
  if (qe === null) for (var f = 0; f < r; f++) u[f] = o[f].wv;
  else for (f = 0; f < r; f++) {
    var d = o[f];
    (d.f & 2) === 0 ? u[f] = (qe.get(d) ?? d).wv : u[f] ??= -1;
  }
  if (qe !== null && (t & 2) !== 0) {
    var h = e, p = qe.get(h);
    for (s = p !== void 0 && p.wv !== h.wv, f = 0; !s && f < r; f++)
      d = o[f], s = u[f] !== d.wv || (d.f & 6144) !== 0;
    s || Pd(h, t);
  }
  u.length !== r && (u.length = r);
  var m = s || Nd(e), g = cm() && (e.f & 512) !== 0, v = e.edges;
  if (s && v !== null) {
    if (Tt !== null) {
      e.edges = v = v.slice();
      for (d of Tt) Yi.call(v, d) || (v.push(d), g && (d.reactions ??= []).push(e));
    }
  } else if (!m && v === a) {
    if (v !== null) for (f = c; f < v.length; f++) no(e, v[f]);
    if (g && Tt !== null) for (d of Tt) (d.reactions ??= []).push(e);
    e.edges = o;
  } else {
    var b = new Set(o);
    if (m) for (var E = jt; E !== null; E = E.next) for (d of E.records?.get(e)?.deps ?? []) b.add(d);
    var _ = m ? Array.from(b) : o;
    for (d of v ?? []) b.delete(d) || no(e, d);
    if (g) for (d of b) (d.reactions ??= []).push(e);
    e.edges = _;
  }
  if (s) {
    var I = Mt;
    (I.records ??= /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: u,
      v: n,
      e: i,
      wv: Im(e, I, n, i),
      ac: Vt
    } : {
      deps: o,
      dv: u,
      ac: Vt
    });
  } else
    e.deps = o, e.dv = u, Nr && (e.ac || Vt) && Id(e), (t & 2) !== 0 && (Od(e, n, i), Mt?.records?.delete(e));
}
function Pd(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = Nr ? e.ac : null, s = i !== null && Ne !== null && Ne.is_fork && !i.signal.aborted, a = jt; a !== null; a = a.next) a !== Mt && !a.records?.has(e) && (i === null || s || zc(Ne, a)) && (n ??= {
      deps: e.deps,
      dv: r.slice(),
      v: e.v,
      wv: e.wv,
      e: (t & wn) !== 0
    }, (a.records ??= /* @__PURE__ */ new Map()).set(e, n));
    s && n !== void 0 && (n.ac = i, e.ac = null);
  }
}
function Im(e, t, r, n) {
  return e.wv;
  if (!n) {
    var i;
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
}
function zd(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | wn : r.f & ~wn) & ~Fn, ua(r);
  }
  Nr && Bn(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function Nd(e) {
  for (var t = jt; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Mm(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || Nd(e))) {
    for (var n of t) (r === null || !Yi.call(r, n)) && no(e, n);
    e.edges = r;
  }
}
function Cd(e, t) {
  var r = e.reactions ??= [];
  Yi.call(r, t) || r.push(t);
}
function no(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Hp.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (Tt === null || !Yi.call(Tt, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, Nn?.delete(s)), s.v !== Ct && ua(s), Nr && Nc(s)) {
      Oo(), Pt(s, gr), s.dv = null;
      for (var a = jt; a !== null; a = a.next) a.records?.delete(s);
      Nn?.delete(s);
    }
    Av(s), Cc(s);
  }
}
function Cc(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) no(e, t[r]);
}
function ia(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    Pt(e, 0);
    var r = Le;
    Le = e;
    var n = null;
    if (0)
      var i, s;
    try {
      if ((t & 16777232) !== 0 ? vm(e) : Tc(e), md(e), (e.f & 16384) !== 0) return;
      var a = Md(e);
      if (e.teardown = typeof a == "function" ? a : null, (t & 96) === 0 && (e.wv = ra), 0)
        for (var o of e.edges) ;
    } finally {
      Le = r;
    }
  }
}
async function tr() {
  await Promise.resolve(), wc();
}
function l(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  gm?.add(e);
  var i = null, s = !1;
  if (He !== null && !Jr && !(Le !== null && (Le.f & 16384) !== 0) && (Yr === null || !Yr.has(e))) {
    n = r && (e.f & 512) === 0 && (He.f & 512) !== 0;
    var a = He.deps;
    if ((He.f & 2097152) !== 0)
      e.rv < vr && (vr !== 1 && xd.push(e.rv), e.rv = Hi++, Tt !== null ? Tt.push(e) : (a === null || a[e.rv - vr] !== e) && (Tt = [e])), s = !0;
    else {
      i = He;
      var o = He.edges;
      (o === null || !Yi.call(o, e)) && (He.edges = o === null ? [e] : [...o, e]), Cd(e, He);
    }
  }
  if (0) {
    if (!Jr && Mt === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (He === null || (He.f & 2097152) === 0) && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var c;
    if (0 && !e.trace) {
      if (c)
        var u, f;
    }
  }
  if (Rr && !Ao) {
    var d = Ld(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var h;
  if (r) {
    var p = e, m = (t & 32768) === 0 && p.edges === null;
    if (n && (p.f |= 512), (t & 512) === 0 && !m) {
      var g = Ln === 0;
      g && (Ln = 1, to = gc());
      try {
        qe === null ? Ka(p) : h = Ja(p);
      } finally {
        g && km(), n && (rd(p), Dd(p));
      }
    } else qe === null ? Ka(p) : h = Ja(p);
    if (h !== void 0 && s) {
      var v = e.rv - vr, b = Bs ??= new Array(v + 1), E = b[v];
      E === void 0 ? b[v] = h.wv : E !== h.wv && (b[v] = -1);
    }
  } else qe !== null && (h = qe.get(e));
  if (i !== null && Om(i, e, h === void 0 ? e.wv : h.wv), h !== void 0 && h !== e) {
    if (h.e) throw h.v;
    return h.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Om(e, t, r) {
  var n = Ed(e), i = n.deps;
  n.dv !== null && (i === null || !Yi.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function Dd(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Cd(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (rd(t), Dd(t));
}
function Pm(e, t, r, n, i) {
  for (var s = 0, a = Mc(), o = 0; o < t; o++) {
    var c = o < a ? e[o] : Tt[o - a];
    s = Math.max(s, Rd(c));
  }
  kd = {
    v: n,
    wv: s,
    e: i,
    assigned: (r & Fn) !== 0
  };
}
function Ld(e) {
  var t = e.wv > Mo ? void 0 : It?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (It ?? Ya()).derived_cache ??= /* @__PURE__ */ new Map(), i = n.get(r);
  if (i !== void 0) return i;
  var s = t ?? qe?.get(r), a = s === void 0 ? (r.f & Fn) !== 0 : s.assigned, o = s === void 0 && !a ? r.dv : null, c = r.deps ?? [], u = a || o !== null, f = o?.length ?? c.length;
  s ??= {
    v: r.v,
    wv: r.wv,
    e: (r.f & wn) !== 0,
    assigned: (r.f & Fn) !== 0
  };
  for (var d = 0; u && d < f; d++) {
    var h = Rd(c[d]);
    u = o === null ? h <= s.wv : h === o[d];
  }
  return u ? i = s : (xo(r), i = kd, s.wv < i.wv && !s.e && !i.e && r.equals.call(s, i.v) && (i.wv = s.wv)), n.set(r, i), i;
}
function Rd(e) {
  return (Ld(e) ?? qe?.get(e) ?? e).wv;
}
function Ai(e) {
  var t = Jr;
  try {
    return Jr = !0, e();
  } finally {
    Jr = t;
  }
}
var zm = [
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
], xA = [
  ...zm,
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
], Nm = ["touchstart", "touchmove"];
function Cm(e) {
  return Nm.includes(e);
}
var Dm = [
  "$state",
  "$state.raw",
  "$state.deep",
  "$derived",
  "$derived.deep",
  "$derived.by"
], AA = [
  ...Dm,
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
], zs = /* @__PURE__ */ Symbol("events"), ja = /* @__PURE__ */ Symbol("propagation stopped at"), Fd = /* @__PURE__ */ new Set(), Ll = /* @__PURE__ */ new Set();
function Ha(e) {
  if (!Oe) return;
  Ui(e, "onload"), Ui(e, "onerror");
  const t = e.__e;
  t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
    e.isConnected && tm(e, t);
  }));
}
function Lm(e, t, r, n = {}) {
  var i = ae != null;
  function s(...a) {
    if (i) return eo(() => r?.apply(this, a));
    var o = a[0];
    if (n.capture || Rl.call(t, o), n.capture || o[ja] !== t) return eo(() => r?.call(this, o));
  }
  return pd(t, e, s, n), s;
}
function Jt(e, t, r, n, i) {
  var s = {
    capture: n,
    passive: i
  }, a = Lm(e, t, r, s);
  ae == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Ac(() => {
    em(t, e, a, s);
  });
}
function D(e, t, r) {
  (t[zs] ??= {})[e] = r;
}
function Ft(e) {
  for (var t = 0; t < e.length; t++) Fd.add(e[t]);
  for (var r of Ll) r(e);
}
var Ta = /* @__PURE__ */ new Map();
function Rm(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if (!t.has(s)) {
        t.add(s);
        var a = Cm(s);
        for (const u of [e, document]) {
          var o = Ta.get(u);
          o === void 0 && (o = /* @__PURE__ */ new Map(), Ta.set(u, o));
          var c = o.get(s);
          c === void 0 ? (u.addEventListener(s, Rl, { passive: a }), o.set(s, 1)) : o.set(s, c + 1);
        }
      }
    }
  };
  return r(yo(Fd)), Ll.add(r), () => {
    for (var n of t) for (const a of [e, document]) {
      var i = Ta.get(a), s = i.get(n);
      --s == 0 ? (a.removeEventListener(n, Rl), i.delete(n), i.size === 0 && Ta.delete(a)) : i.set(n, s);
    }
    Ll.delete(r);
  };
}
var Qo = null, el = !1;
function Rl(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[ja] === t)) {
    r || delete e[ja];
    var n = t.ownerDocument, i = e.type, s = e.composedPath?.() || [], a = s[0] || e.target;
    Qo = e, el || (el = !0, setTimeout(() => {
      el = !1, Qo = null;
    }));
    var o = 0, c = Qo === e && e[zs];
    if (c) {
      var u = s.indexOf(c);
      if (u !== -1 && (t === document || t === window)) {
        e[zs] = t;
        return;
      }
      var f = s.indexOf(t);
      if (f === -1) return;
      u <= f && (o = u);
    }
    if (a = s[o] || e.target, a !== t) {
      oc(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || n;
        }
      });
      var d = He, h = Le;
      br(null), Qr(null);
      try {
        for (var p, m = []; a !== null && a !== t; ) {
          try {
            var g = a[zs]?.[i];
            g != null && (!a.disabled || e.target === a) && g.call(a, e);
          } catch (v) {
            p ? m.push(v) : p = v;
          }
          if (e.cancelBubble) {
            r || (e[ja] = t);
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
        a = null, e[zs] = t, delete e.currentTarget, br(d), Qr(h);
      }
    }
  }
}
var Fm = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function $m(e) {
  return Fm?.createHTML(e) ?? e;
}
function $d(e) {
  var t = fd("template");
  return Qv(t, $m(e.replaceAll("<!>", "<!---->"))), t.content;
}
function zr(e, t) {
  var r = Le;
  r.nodes === null && (r.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function Z(e, t) {
  var r = (t & 1) !== 0, n, i = !e.startsWith("<!>");
  return () => {
    if (Oe)
      return zr(De, null), De;
    n === void 0 && (n = $d(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ Gt(n)));
    var s = hd(n, !0);
    return r ? zr(/* @__PURE__ */ Gt(s), kc(s)) : zr(s, s), s;
  };
}
// @__NO_SIDE_EFFECTS__
function jm(e, t, r = "svg") {
  var n = !e.startsWith("<!>"), i = (t & 1) !== 0, s = `<${r}>${n ? e : "<!>" + e}</${r}>`, a;
  return () => {
    if (Oe)
      return zr(De, null), De;
    if (!a) {
      var o = $d(s), c = /* @__PURE__ */ Gt(o);
      if (i)
        for (a = jn(); /* @__PURE__ */ Gt(c); ) wr(a, /* @__PURE__ */ Gt(c));
      else a = /* @__PURE__ */ Gt(c);
    }
    var u = hd(a, !0);
    return i ? zr(/* @__PURE__ */ Gt(u), kc(u)) : zr(u, u), u;
  };
}
// @__NO_SIDE_EFFECTS__
function Ge(e, t) {
  return /* @__PURE__ */ jm(e, t, "svg");
}
function Mr(e = "") {
  if (!Oe) {
    var t = Zv(e + "");
    return zr(t, t), t;
  }
  var r = De;
  return Lr(r) !== 3 ? (Jn(r, r = ta()), Wt(r)) : Eo(r), zr(r, r), r;
}
function Xr() {
  if (Oe)
    return zr(De, null), De;
  var e = jn(), t = qv(""), r = _i();
  return wr(e, t), wr(e, r), zr(t, r), e;
}
function O(e, t) {
  if (Oe) {
    var r = Le;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = De), ca();
    return;
  }
  e !== null && Jn(e, t);
}
var Hm = ko | Xi, Pu = !1, Bm = class {
  parent;
  is_pending = !1;
  transform_error;
  #t;
  #r = Oe ? De : null;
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
      var s = Le;
      s.b = this, s.f |= 128, r(i);
    }, this.parent = Le.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), this.#i = fa(() => {
      if (Oe) {
        const i = fc(this.#r);
        ca();
        const s = !1;
        if (i.startsWith("[?")) {
          const a = JSON.parse(i.slice(2));
          this.#d(a);
        } else s ? this.#b() : this.#w();
      } else this.#m();
    }, Hm), Oe && (this.#t = De);
  }
  #w() {
    var e = Oe;
    try {
      this.#s = ir(() => this.#a(this.#t));
    } catch (t) {
      e && Kr(!0), this.error(t);
    }
  }
  #d(e) {
    const t = this.#e.failed, { reset: r, invoke_onerror: n } = this.#v(e);
    pn(n), t && (this.#o = ir(() => {
      t(this.#t, () => e, () => r);
    }));
  }
  #v(e) {
    var t = !1, r = !1;
    const n = () => {
      if (!this.#c()) {
        if (t) {
          ev();
          return;
        }
        t = !0, r && dv(), this.#o !== null && Zi(this.#o, () => {
          this.#o = null;
        }), this.#p(() => {
          this.#m();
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
            qr(s, this.#i && this.#i.parent);
          }
      }
    };
  }
  #c() {
    return (this.#i.f & (qf | Sl)) !== 0;
  }
  #b() {
    const e = this.#e.pending;
  }
  #m() {
    try {
      this.local_pending_count = 0, this.#s = ir(() => {
        this.#a(this.#t);
      });
      const r = void 0;
      var e = gn.ensure();
      if (r && !this.is_ready(e)) {
        this.is_pending = !0;
        var t = this.#l = jn();
        Ic(this.#s, t), this.#n = ir(() => r(this.#t)), Tv.add(this);
      }
    } catch (r) {
      this.error(r);
    }
  }
  defer_effect(e) {
    this.#f.push(e);
  }
  #p(e) {
    var t = Le, r = He, n = Rt;
    Qr(this.#i), br(this.#i), Wi(this.#i.ctx);
    var i = null;
    try {
      return gn.ensure().with_view(e);
    } finally {
      Qr(t), br(r), Wi(n);
    }
  }
  is_ready(e) {
    return e.is_boundary_ready(this.#s);
  }
  reveal() {
    if (this.is_pending = !1, this.#n && Zi(this.#n, () => {
      this.#n = null;
    }), this.#l) {
      var e = null;
      Jn(this.#t, this.#l), this.#l = null;
    }
  }
  queue_effects(e) {
    for (const t of this.#f)
      Pt(t, gr), e.push(t);
    this.#f.length = 0;
  }
  update_effect_pending(e) {
  }
  error(e) {
    if (e === $n || !Pu || !this.#e.onerror && !this.#e.failed) throw e;
    this.#_(e);
  }
  #_(e) {
    if (!Pu) return;
    this.#s && (Ut(this.#s), this.#s = null), this.#n && (Ut(this.#n), this.#n = null), this.#o && (Ut(this.#o), this.#o = null), Oe && (Wt(this.#r), je(), Wt(Va()));
    let t = this.#e.failed;
    const r = (n) => {
      if (this.#c()) return;
      const { reset: i, invoke_onerror: s } = this.#v(n);
      s(), t && !this.#c() && (this.#o = this.#p(() => {
        try {
          return ir(() => {
            var a = Le;
            a.b = this, a.f |= 128, t(this.#t, () => n, () => i);
          });
        } catch (a) {
          return qr(a, this.#i.parent), null;
        }
      }));
    };
    pn(() => {
      if (!this.#c()) {
        var n;
        try {
          n = this.transform_error(e);
        } catch (i) {
          qr(i, this.#i && this.#i.parent);
          return;
        }
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(r, (i) => qr(i, this.#i && this.#i.parent)) : r(n);
      }
    });
  }
}, zu = !0;
function L(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[El] ??= xi(e)) && (e[El] = r, Jv(e, `${r}`));
}
function Dc(e, t) {
  return jd(e, t);
}
function Wm(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = Oe, i = De;
  try {
    for (var s = /* @__PURE__ */ Gt(r); s && (Lr(s) !== 8 || xi(s) !== "["); ) s = /* @__PURE__ */ rn(s);
    if (!s) throw $n;
    Kr(!0), Wt(s);
    const a = jd(e, {
      ...t,
      anchor: s
    });
    return Kr(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== $n && console.warn("Failed to hydrate: ", a), t.recover === !1 && ov(), bc(r), Kr(!1), Dc(e, t);
  } finally {
    Kr(n), Wt(i);
  }
}
function jd(e, t) {
  var r = void 0, n = uc;
  Ga(!1);
  try {
    return Um(e, t);
  } finally {
    Ga(n);
  }
}
function Um(e, { target: t, anchor: r, props: n = {}, events: i, context: s, intro: a = !0, transformError: o, renderer: c }) {
  var u = void 0, f = dm(() => {
    var d = r ?? wr(t, _i());
    new Bm(d, { pending: () => {
    } }, (p) => {
      _t({});
      var m = Rt;
      if (s && (m.c = s), i && (n.$$events = i), Oe && zr(p, null), zu = a, u = e(p, n) || pc(), zu = !0, Oe && (Le.nodes.end = De, De === null || Lr(De) !== 8 || xi(De) !== "]"))
        throw So(), $n;
      yt();
    }, o);
    var h = c ? null : Rm(t);
    return () => {
      if (h?.(), d !== r) {
        var p = dd(d);
        p && Kv(p, d);
      }
    };
  });
  return Fl.set(u, f), u;
}
var Fl = /* @__PURE__ */ new WeakMap();
function Hd(e, t) {
  const r = Fl.get(e);
  return r ? (Fl.delete(e), r(t)) : Promise.resolve();
}
var Bd = class {
  anchor;
  #t = /* @__PURE__ */ new Map();
  #r = /* @__PURE__ */ new Map();
  #e = /* @__PURE__ */ new Map();
  #a = /* @__PURE__ */ new Set();
  #i = !0;
  #s = null;
  #n = null;
  constructor(e, t = !0) {
    this.anchor = e, this.#i = t, this.#s = ae;
  }
  #o(e, t) {
    if (this.#t.has(t)) {
      if (e && t.is_skipped(e)) {
        Pt(e, gr), this.#l(t);
        return;
      }
      var r = null, n = this.#t.get(t), i = this.#r.get(n);
      if (i)
        Dn(i), this.#a.delete(n);
      else {
        var s = this.#e.get(n);
        s && (this.#r.set(n, s.effect), this.#e.delete(n), Sc(kc(s.fragment)), Jn(this.anchor, s.fragment), i = s.effect, i.f &= ~mn, Dn(i));
      }
      this.#l(t);
      for (const [a, o] of this.#r) {
        if (a === n || this.#a.has(a)) continue;
        const c = () => {
          if (Array.from(this.#t.values()).includes(a)) {
            var u = jn();
            Ic(o, u), o.f |= mn, Dn(o), wr(u, _i()), this.#e.set(a, {
              effect: o,
              fragment: u
            });
          } else Ut(o);
          this.#a.delete(a), this.#r.delete(a);
        };
        this.#i || !i ? (this.#a.add(a), Zi(o, c, !1)) : c();
      }
    }
  }
  #l = (e) => {
    for (const r of this.#t.keys()) (r === e || !r.linked) && this.#t.delete(r);
    const t = Array.from(this.#t.values());
    for (const [r, n] of this.#e) t.includes(r) || (Ut(n.effect), this.#e.delete(r));
  };
  ensure(e, t) {
    var r = Ne, n = ud();
    if (t && !this.#r.has(e) && !this.#e.has(e))
      if (n) {
        var i = jn(), s = _i();
        wr(i, s);
        var a = ir(() => t(s));
        a.f |= mn, r.unskip_new_effect(a), this.#e.set(e, {
          effect: a,
          fragment: i
        });
      } else this.#r.set(e, ir(() => t(this.anchor)));
    if (this.#t.set(r, e), Oe && (this.anchor = De), n) {
      for (const [c, u] of this.#r) c === e ? r.unskip_effect(u) : r.skip_effect(u);
      for (const [c, u] of this.#e) c === e ? r.unskip_effect(u.effect) : r.skip_effect(u.effect);
      this.#n ??= this.#o.bind(this, Le), r.oncommit(this.#n), r.ondiscard(this.#l);
    } else if (this.#o(null, r), r !== null && r.has_skipped_branches) {
      var o = this.#r.get(e);
      o !== void 0 && r.unskip_effect(o);
    }
  }
};
function ue(e, t, r = !1) {
  var n;
  Oe && (n = De, ca());
  var i = new Bd(e);
  function s(a, o) {
    if (Oe) {
      var c = fc(n);
      if (a !== parseInt(c.substring(1))) {
        var u = Va();
        Wt(u), i.anchor = u, Kr(!1), i.ensure(a, o), Kr(!0);
        return;
      }
    }
    i.ensure(a, o);
  }
  fa(() => {
    var a = !1;
    t((o, c = 0) => {
      a = !0, s(c, o);
    }), a || s(-1, null);
  }, r ? ko : 0);
}
var Zm = /* @__PURE__ */ Symbol("NaN");
function qm(e, t, r) {
  Oe && ca();
  var n = new Bd(e), i = !Qi();
  fa(() => {
    var s = t();
    s !== s && (s = Zm), i && s !== null && typeof s == "object" && (s = {}), n.ensure(s, r);
  });
}
function Kt(e) {
  return typeof e == "object" ? Gm(e) : e ?? "";
}
var io = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function Gm(e) {
  var t = [], r = /* @__PURE__ */ new Map();
  function n(a) {
    var o = t.length;
    if (t.push(a), !io.test(a)) {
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
      } else if (la(a)) for (var c = 0; c < a.length; c++) s(a[c]);
      else if (typeof a == "object") for (var u in a) {
        var f = a[u];
        if (f && u) s(u);
        else if (f === !1) for (var d of u.split(io)) {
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
function Vm(e, t) {
  for (var r = 0; (r = e.indexOf(t, r)) >= 0; ) {
    var n = r + t.length;
    if ((r === 0 || io.test(e[r - 1])) && (n === e.length || io.test(e[n]))) {
      if (n === e.length) return e.substring(0, r - 1);
      e = e.substring(0, r) + e.substring(n + 1);
    } else r = n;
  }
  return e;
}
function Km(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r)
    for (var i of Object.keys(r)) r[i] ? n = n ? n + " " + i : i : n.length && (n = Vm(n, i));
  return n === "" ? null : n;
}
function Nu(e, t = !1) {
  var r = t ? " !important;" : ";", n = "";
  for (var i of Object.keys(e)) {
    var s = e[i];
    s != null && s !== "" && (n += " " + i + ": " + s + r);
  }
  return n;
}
function tl(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Jm(e, t) {
  if (t) {
    var r = "", n, i;
    if (Array.isArray(t) ? (n = t[0], i = t[1]) : n = t, e) {
      e = String(e).trim();
      var s = !1, a = 0, o = [];
      n && o.push(...Object.keys(n).map(tl)), i && o.push(...Object.keys(i).map(tl));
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
        } else h === '"' || h === "'" ? s = h : h === "(" ? a++ : h === ")" ? a-- : a === 0 && (h === ":" && f === null ? f = tl((u + e.slice(c, d)).trim()) : (h === ";" || d === m) && (f !== null && !o.includes(f) && (u += e.slice(c, d), r += " " + u.trim() + ";"), c = d + 1, u = "", f = null));
      }
    }
    return n && (r += Nu(n)), i && (r += Nu(i, !0)), r = r.trim(), r === "" ? null : r;
  }
  return e == null ? null : String(e);
}
function so(e, t) {
  return t;
}
function Ym(e, t, r) {
  for (var n = [], i = t.length, s, a = 0; a < i; a++) {
    let f = t[a];
    Zi(f, () => {
      if (s) {
        if (s.pending.delete(f), s.done.add(f), s.pending.size === 0) {
          var d = e.outrogroups;
          $l(e, yo(s.done)), d.delete(s), d.size === 0 && (e.outrogroups = null);
        }
      } else n.push(f);
    }, !1);
  }
  if (n.length === i) {
    var o = r !== null && e.pending.size === 0;
    if (o) {
      var c = r, u = dd(c);
      bc(u), wr(u, c), e.items.clear();
    }
    $l(e, t, !o);
  } else {
    s = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const f of n) s.pending.delete(f);
    (e.outrogroups ??= /* @__PURE__ */ new Set()).add(s);
  }
}
function Wd(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values()) for (const n of r) t.add(e.items.get(n).e);
  return t;
}
function $l(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? Wd(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (n?.has(s)) {
      s.f |= mn;
      const a = jn();
      Ic(s, a), Dn(s), s !== e.effect.last && (Ir(e, s.prev, s.next), Ir(e, e.effect.last, s), Ir(e, s, null));
    } else Ut(t[i], r);
  }
}
function Xm(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var Cu = /* @__PURE__ */ new WeakMap(), Du = {};
function Lu() {
  var e = Cu.get(ae ?? Du);
  if (e) return e;
  var t = _i();
  if (ae) {
    var r = jn();
    wr(r, t);
  }
  return Cu.set(ae ?? Du, t), t;
}
function Ke(e, t, r, n, i, s = null) {
  var a = e, o = /* @__PURE__ */ new Map(), c = (t & 4) !== 0, u = ae;
  if (c) {
    var f = e;
    a = Oe ? Wt(/* @__PURE__ */ Gt(f)) : wr(f, _i());
  }
  Oe && ca();
  var d = null, h = /* @__PURE__ */ vc(() => {
    var _ = r();
    return la(_) ? _ : _ == null ? [] : yo(_);
  }), p = /* @__PURE__ */ new Map(), m = 0;
  function g(_) {
    if ((E.effect.f & 16384) === 0) {
      var I = null;
      if (E.pending.delete(_), m !== 1) {
        var x = l(h);
        E.fallback = d, Qm(E, x, a, t, n), d !== null && (x.length === 0 ? (d.f & 268435456) === 0 ? Dn(d) : (d.f ^= mn, Ns(d, null, a)) : Zi(d, () => {
          d = null;
        })), b();
      }
    }
  }
  function v(_) {
    E.pending.delete(_), (E.effect.f & 16384) === 0 && b();
  }
  function b() {
    for (var _, I = E.effect.last; I !== null; ) {
      var x = I.prev;
      if ((I.f & 32) !== 0 && I !== d) {
        if ((I.f & 268435456) === 0) break;
        _ ??= Wd(E), !_.has(I) && !Xm(E, I) && Ut(I);
      }
      I = x;
    }
  }
  var E = {
    effect: fa(() => {
      var _ = ++m === 1, I = l(h), x = I.length;
      let T = !1;
      Oe && fc(a) === "[!" != (x === 0) && (a = Va(), Wt(a), Kr(!1), T = !0);
      for (var S = /* @__PURE__ */ new Set(), j = Ne, F = ud() || !1, H = 0; H < x; H += 1) {
        Oe && Lr(De) === 8 && xi(De) === "]" && (a = De, T = !0, Kr(!1));
        var q = I[H], he = n(q, H);
        if (0)
          var ie;
        var C = _ ? null : o.get(he);
        C ? (C.v && ea(C.v, q), C.i && ea(C.i, H), F && j.unskip_effect(C.e)) : (C = eg(o, _ ? a : Lu(), q, he, H, i, t, r), _ || (C.e.f |= mn), F && j.unskip_new_effect(C.e), o.set(he, C)), S.add(he);
      }
      if (x === 0 && s && !d && (_ ? d = ir(() => s(a)) : (d = ir(() => s(Lu())), d.f |= mn, F && j.unskip_new_effect(d))), F && d !== null && (x === 0 ? j.unskip_effect(d) : j.skip_effect(d)), x > S.size && rv({
        a: "",
        b: "",
        value: ""
      }), Oe && x > 0 && Wt(Va()), !_ || F) {
        if (p.set(j, S), F) {
          if (o.size !== S.size)
            for (const [le, be] of o) S.has(le) || j.skip_effect(be.e);
          j.oncommit(g), j.ondiscard(v);
        } else if (g(j), j !== null && j.has_skipped_branches) {
          for (const le of S) {
            var oe = o.get(le);
            oe !== void 0 && j.unskip_effect(oe.e);
          }
          x === 0 && d !== null && j.unskip_effect(d);
        }
      }
      T && Kr(!0), l(h);
    }),
    flags: t,
    items: o,
    pending: p,
    outrogroups: null,
    fallback: d
  };
  Oe && (a = De);
}
function Is(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function Qm(e, t, r, n, i) {
  var s = (n & 8) !== 0, a = t.length, o = e.items, c = Is(e.effect.first), u, f = null, d, h = [], p = [], m, g, v, b;
  if (s) for (b = 0; b < a; b += 1)
    m = t[b], g = i(m, b), v = o.get(g).e, (v.f & 268435456) === 0 && (v.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(v));
  for (b = 0; b < a; b += 1) {
    if (m = t[b], g = i(m, b), v = o.get(g).e, e.outrogroups !== null) for (const q of e.outrogroups)
      q.pending.delete(v), q.done.delete(v);
    if ((v.f & 8192) !== 0 && (Dn(v), s && (v.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(v))), (v.f & 268435456) !== 0)
      if (v.f ^= mn, s && v.nodes?.a?.unfix(), v === c)
        Ns(v, null, r), Dn(v);
      else {
        var E = f ? f.next : c;
        v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), Ir(e, f, v), Ir(e, v, E), Ns(v, E, r), Dn(v), f = v, h = [], p = [], c = Is(f.next);
        continue;
      }
    if (v !== c) {
      if (u !== void 0 && u.has(v)) {
        if (h.length < p.length) {
          var _ = p[0], I;
          f = _.prev;
          var x = h[0], T = h[h.length - 1];
          for (I = 0; I < h.length; I += 1) Ns(h[I], _, r);
          for (I = 0; I < p.length; I += 1) u.delete(p[I]);
          Ir(e, x.prev, T.next), Ir(e, f, x), Ir(e, T, _), c = _, f = T, b -= 1, h = [], p = [];
        } else
          u.delete(v), Ns(v, c, r), Ir(e, v.prev, v.next), Ir(e, v, f === null ? e.effect.first : f.next), Ir(e, f, v), f = v;
        continue;
      }
      for (h = [], p = []; c !== null && c !== v; )
        (u ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = Is(c.next);
      if (c === null) continue;
    }
    (v.f & 268435456) === 0 && h.push(v), f = v, c = Is(v.next);
  }
  if (e.outrogroups !== null) {
    for (const q of e.outrogroups) q.pending.size === 0 && ($l(e, yo(q.done)), e.outrogroups?.delete(q));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var S = [];
    if (u !== void 0)
      for (v of u) (v.f & 8192) === 0 && S.push(v);
    for (; c !== null; )
      (c.f & 268443648) === 0 && c !== e.fallback && S.push(c), c = Is(c.next);
    var j = S.length;
    if (j > 0) {
      var F = (n & 4) !== 0 && a === 0 ? r : null;
      if (s) {
        for (b = 0; b < j; b += 1) {
          var H = S[b].nodes?.a;
          H?.measure(), H?.capture_size();
        }
        for (b = 0; b < j; b += 1) S[b].nodes?.a?.set_position();
        for (b = 0; b < j; b += 1) S[b].nodes?.a?.set_transform();
      }
      Ym(e, S, F);
    }
  }
  s && pn(() => {
    if (d !== void 0)
      for (v of d) v.nodes?.a?.apply();
  });
}
function eg(e, t, r, n, i, s, a, o) {
  var c = (a & 1) !== 0 ? (a & 16) === 0 ? /* @__PURE__ */ ad(r, !1, !1) : Qs(r) : null, u = (a & 2) !== 0 ? Qs(i) : null;
  return {
    v: c,
    i: u,
    e: ir(() => (s(t, c ?? r, u ?? i, o), () => {
      e.delete(n);
    }))
  };
}
function Ns(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, s = t && (t.f & 268435456) === 0 ? t.nodes.start : r; n !== null; ) {
      var a = /* @__PURE__ */ rn(n);
      if (Jn(s, n), n === i) return;
      n = a;
    }
}
function Ir(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Je(e, t, r, n, i, s) {
  var a = e[xl];
  if (Oe || a !== r || a === void 0) {
    var o = Km(r, n, s);
    (!Oe || o !== To(e, "class")) && (o == null ? Ui(e, "class") : t ? e.className = o : _c(e, "class", o)), e[xl] = r;
  } else if (s && i !== s) for (var c in s) {
    var u = !!s[c];
    (i == null || u !== !!i[c]) && sm(e, c, u);
  }
  return s;
}
function rl(e, t = {}, r, n) {
  for (var i in r) {
    var s = r[i];
    t[i] !== s && (r[i] == null ? nm(e, i) : rm(e, i, s, n));
  }
}
function Wn(e, t, r, n) {
  var i = e[Al];
  if (Oe || i !== t) {
    var s = Jm(t, n);
    (!Oe || s !== To(e, "style")) && (s == null ? Ui(e, "style") : im(e, s)), e[Al] = t;
  } else n && (Array.isArray(n) ? (rl(e, r?.[0], n[0]), rl(e, r?.[1], n[1], "important")) : rl(e, r, n));
  return n;
}
function tg(e, t) {
  if (ae) {
    xc(ae, e, "selected", t);
    return;
  }
  t ? Cl(e, "selected") || _c(e, "selected", "") : Ui(e, "selected");
}
function rg(e, t) {
  var r = e.__defaultValue, n = e.multiple, i = n ? r ?? [] : null;
  if (!(n && !la(i))) {
    var s = e.selectedIndex, a = t && n ? new Set(e.selectedOptions) : null;
    for (var o of e.options) {
      var c = jl(o);
      tg(o, n ? yd(i, c) : od(c, r));
    }
    if (t)
      if (a !== null) for (o of e.options) {
        var u = a.has(o);
        o.selected !== u && (o.selected = u);
      }
      else e.selectedIndex !== s && (e.selectedIndex = s);
  }
}
function Ri(e, t, r = !1) {
  if (e.multiple) {
    if (t == null) return;
    if (!la(t)) return Qp();
    for (var n of e.options) n.selected = yd(t, jl(n));
    return;
  }
  for (n of e.options) {
    var i = jl(n);
    if (od(i, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Ms(e) {
  var t = new MutationObserver((r) => {
    r.every(ng) || ("__defaultValue" in e && rg(e, !1), "__value" in e && Ri(e, e.__value));
  });
  t.observe(e, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["value"]
  }), Ac(() => {
    t.disconnect();
  });
}
function jl(e) {
  return "__value" in e ? e.__value : e.value;
}
function ng(e) {
  if (e.target.closest("selectedcontent") !== null) return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((r) => r.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
var ig = /* @__PURE__ */ Symbol("is custom element"), sg = /* @__PURE__ */ Symbol("is html"), ag = Jp ? "link" : "LINK";
function vt(e) {
  if (Oe) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, Cl(e, "value")) {
          var n = e.value;
          se(e, "value", null), e.value = n;
        }
        if (Cl(e, "checked")) {
          var i = e.checked;
          se(e, "checked", null), e.checked = i;
        }
      }
    };
    e[Rs] = r, pn(r), _d();
  }
}
function Ba(e, t) {
  var r = Lc(e);
  r.value === (r.value = t ?? void 0) || ae == null && typeof t == "string" && e.value === t || Yv(e, t);
}
function Tr(e, t) {
  var r = Lc(e);
  r.checked !== (r.checked = t ?? void 0) && Xv(e, t);
}
function se(e, t, r, n) {
  var i = Lc(e);
  if (Oe && (i[t] = To(e, t), t === "src" || t === "srcset" || t === "href" && yc(e) === ag)) {
    n || void 0;
    return;
  }
  var s = i[t];
  s !== (i[t] = r) && (r == null ? Ui(e, t) : typeof r != "string" && lg(e).has(t) ? e[t] = r : Oe && (typeof r == "number" || typeof r == "boolean") && s === String(r) || _c(e, t, r));
}
function Lc(e) {
  return e[Jf] ??= {
    [ig]: yc(e).includes("-"),
    [sg]: ae == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var Ru = /* @__PURE__ */ new Map(), og = /* @__PURE__ */ new Set();
function lg(e) {
  if (ae) return og;
  var t = To(e, "is"), r = t || yc(e), n = Ru.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && Ru.set(r, n);
  for (var i, s = e, a = Element.prototype; a !== s; ) {
    i = Bp(s);
    for (var o in i) i[o].set && o !== "innerHTML" && o !== "textContent" && o !== "innerText" && n.add(o);
    s = Uf(s);
  }
  return n;
}
function en(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  bm(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = nl(e) ? il(s) : s, r(s), Ne !== null && n.add(Ne), await tr(), s !== (s = t())) {
      var a = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = s ?? "", o !== null) {
        var u = e.value.length;
        a === o && o === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = a, e.selectionEnd = Math.min(o, u));
      }
    }
  }), (Oe && e.defaultValue !== e.value || Ai(t) == null && e.value) && (r(nl(e) ? il(e.value) : e.value), Ne !== null && n.add(Ne)), Ec(() => {
    var i = t();
    e === document.activeElement && n.has(Mt) || nl(e) && i === il(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function nl(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function il(e) {
  return e === "" ? null : +e;
}
function sl(e, t) {
  return e === t || e?.[vi] === t;
}
function dt(e = pc(), t, r, n) {
  var i = Rt.r, s = Le;
  return hm(() => {
    var a, o;
    return Ec(() => {
      a = o, o = n?.() || [], Ai(() => {
        sl(r(...o), e) || (t(e, ...o), a && sl(r(...a), e) && t(null, ...a));
      });
    }), () => {
      let c = s;
      for (; c !== i && c.parent !== null && c.parent.f & 33554432; ) c = c.parent;
      const u = () => {
        o && sl(r(...o), e) && t(null, ...o);
      }, f = c.teardown;
      c.teardown = () => {
        u(), f?.();
      };
    };
  }), e;
}
var Ia = !1;
function cg(e) {
  var t = Ia;
  try {
    return Ia = !1, [e(), Ia];
  } finally {
    Ia = t;
  }
}
function bn(e, t, r, n) {
  var i = !0, s = (r & 8) !== 0, a = (r & 16) !== 0, o = n, c = !0, u = void 0, f = () => a && i ? (u ??= /* @__PURE__ */ Xs(n), l(u)) : (c && (c = !1, o = a ? Ai(n) : n), o);
  let d;
  if (s) {
    var h = vi in e || Kf in e;
    d = Ur(e, t)?.set ?? (h && t in e ? (_) => e[t] = _ : void 0);
  }
  var p, m = !1;
  s ? [p, m] = cg(() => e[t]) : p = e[t], p === void 0 && n !== void 0 && (p = f(), d && (i && lv({ key: t }), d(p)));
  var g;
  if (i ? g = () => {
    var _ = e[t];
    return _ === void 0 ? f() : (c = !0, _);
  } : g = () => {
    var _ = e[t];
    return _ !== void 0 && (o = void 0), _ === void 0 ? o : _;
  }, i && (r & 4) === 0) return g;
  if (d) {
    var v = e.$$legacy;
    return (function(_, I) {
      return arguments.length > 0 ? ((!i || !I || v || m) && d(I ? g() : _), _) : g();
    });
  }
  var b = ((r & 1) !== 0 ? Xs : vc)(g);
  s && l(b);
  var E = Le;
  return (function(_, I) {
    if (arguments.length > 0) {
      const x = I ? l(b) : i && s ? We(_) : _;
      return y(b, x), o !== void 0 && (o = x), _;
    }
    return (E.f & 16384) !== 0 ? b.v : l(b);
  });
}
function ug(e) {
  return new fg(e);
}
var fg = class {
  #t;
  #r;
  constructor(e) {
    var t = /* @__PURE__ */ new Map(), r = (s, a) => {
      var o = /* @__PURE__ */ ad(a, !1, !1);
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
        return a === Kf ? !0 : (l(t.get(a) ?? r(a, Reflect.get(s, a))), Reflect.has(s, a));
      },
      set(s, a, o) {
        return y(t.get(a) ?? r(a, o), o), Reflect.set(s, a, o);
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
    this.#r = e.hydrate ? Wm(e.component, i) : Dc(e.component, i), (!e?.props?.$$host || e.sync === !1) && wc(), this.#t = n.$$events;
    for (const s of Object.keys(this.#r))
      s === "$set" || s === "$destroy" || s === "$on" || oc(this, s, {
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
      Hd(this.#r);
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
}, dg;
typeof HTMLElement == "function" && (dg = class extends HTMLElement {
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
          const s = fd("slot");
          n !== "default" && (s.name = n), O(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = hg(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = al(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = ug({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = fm(() => {
        Ec(() => {
          this.$$r = !0;
          for (const n of vu(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const i = al(n, this.$$d[n], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = al(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return vu(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function al(e, t, r, n) {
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
function hg(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
function lr(e) {
  Rt === null && dc({ name: "onMount" }), Yt(() => {
    const t = Ai(e);
    if (typeof t == "function") return t;
  });
}
function es(e) {
  Rt === null && dc({ name: "onDestroy" }), lr(() => () => Ai(e));
}
Uv();
typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
var pg = /* @__PURE__ */ Symbol("hummingos-desktop-controller");
function vg(e) {
  gv(pg, e);
}
var ol = "accounts";
function mg() {
  const e = globalThis.crypto;
  return e?.randomUUID ? "acc-" + e.randomUUID() : "acc-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}
function Cs(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 40);
}
function gg(e) {
  if (!e || typeof e != "object") return null;
  const t = e, r = Cs(String(t.name || ""));
  return !r || typeof t.id != "string" || !t.id ? null : {
    id: t.id,
    name: r,
    createdAt: Number(t.createdAt) || Date.now(),
    updatedAt: Number(t.updatedAt) || Number(t.createdAt) || Date.now(),
    avatar: typeof t.avatar == "string" && /^data:image\//i.test(t.avatar) ? t.avatar : void 0
  };
}
var wg = class {
  storage;
  accounts = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.accounts = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(ol);
      this.accounts = e.map(gg).filter((t) => !!t);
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
    const t = Cs(e).toLowerCase();
    return t && this.accounts.find((r) => r.name.toLowerCase() === t) || null;
  }
  async persist(e) {
    if (!this.storage?.storePut) throw new Error("Account storage is not available.");
    await this.storage.storePut(ol, e);
    const t = this.accounts.findIndex((r) => r.id === e.id);
    return t >= 0 ? this.accounts[t] = e : this.accounts.push(e), e;
  }
  async create(e) {
    const t = Cs(e);
    if (!t) throw new Error("Enter a user name first.");
    const r = this.findByName(t);
    if (r) return r;
    const n = Date.now();
    return this.persist({
      id: mg(),
      name: t,
      createdAt: n,
      updatedAt: n
    });
  }
  async ensure(e) {
    const t = Cs(e);
    if (!t) throw new Error("Enter a user name first.");
    return this.findByName(t) || this.create(t);
  }
  async rename(e, t) {
    const r = this.get(e), n = Cs(t);
    if (!r) throw new Error("Account was not found.");
    if (!n) throw new Error("Enter a user name first.");
    return this.persist({
      ...r,
      name: n,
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
    this.storage?.storeDelete && await this.storage.storeDelete(ol, e), this.accounts = this.accounts.filter((t) => t.id !== e);
  }
};
function bg(e) {
  return new Promise((t, r) => {
    const n = new FileReader();
    n.onload = () => t(String(n.result || "")), n.onerror = () => r(n.error || /* @__PURE__ */ new Error("Could not read the picture.")), n.readAsDataURL(e);
  });
}
async function _g(e) {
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
function ll(e, t, r) {
  return new Promise((n) => e.toBlob((i) => n(i), t, r));
}
async function yg(e, t = {}) {
  const r = Math.max(32, Math.min(512, Math.round(t.size || 256))), n = t.maxBytes || 12582912;
  if (!e || !e.size) throw new Error("Choose a picture file first.");
  if (e.type && !/^image\//i.test(e.type)) throw new Error("Choose an image file (PNG, JPEG, WebP, GIF or SVG).");
  if (e.size > n) throw new Error(`The picture is larger than ${Math.round(n / 1048576)} MB. Choose a smaller image.`);
  const i = await _g(e);
  try {
    if (!i.width || !i.height) throw new Error("The picture has no visible size.");
    const s = document.createElement("canvas");
    s.width = r, s.height = r;
    const a = s.getContext("2d");
    if (!a) throw new Error("This browser cannot resize pictures.");
    const o = Math.min(i.width, i.height), c = Math.max(0, Math.floor((i.width - o) / 2)), u = Math.max(0, Math.floor((i.height - o) / 2));
    a.imageSmoothingEnabled = !0, a.imageSmoothingQuality = "high", a.drawImage(i.image, c, u, o, o, 0, 0, r, r);
    let f = await ll(s, "image/webp", 0.86), d = "image/webp";
    if (f || (a.globalCompositeOperation = "destination-over", a.fillStyle = "#ffffff", a.fillRect(0, 0, r, r), f = await ll(s, "image/jpeg", 0.86), d = "image/jpeg"), !f) throw new Error("The picture could not be saved.");
    if (f.size > 524288 && (f = await ll(s, d === "image/webp" ? "image/webp" : "image/jpeg", 0.65), !f))
      throw new Error("The picture could not be saved.");
    const h = await bg(f);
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
function Ws(e) {
  return (String(e || "").replace(/\s+/g, " ").trim().charAt(0) || "H").toUpperCase();
}
var te = class extends Error {
  code;
  details;
  constructor(e, t, r) {
    super(t), this.name = "HmngError", this.code = e, this.details = r;
  }
};
function kg(e) {
  return !!(e && typeof e == "object" && e.name === "HmngError");
}
function Ud(e) {
  return e instanceof Error ? e.message : String(e);
}
function Hl(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, n]) => t.indexOf(+r) === -1).map(([r, n]) => n);
}
function Fu(e, t = "|") {
  return e.map((r) => Jd(r)).join(t);
}
function Bl(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
var Sg = class {
  constructor(e) {
    this._getter = e, this._value = void 0;
  }
  get value() {
    const e = this._getter;
    return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
  }
};
function Rc(e) {
  return new Sg(e);
}
function xg(e) {
  return e == null;
}
function Fc(e) {
  const t = e.startsWith("^") ? 1 : 0, r = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, r);
}
function Ag(e, t) {
  const r = e / t, n = Math.round(r), i = 4 * Number.EPSILON * Math.max(Math.abs(r), 1);
  return Math.abs(r - n) < i ? 0 : r - n;
}
function Yn(e, t, r) {
  Object.defineProperty(e, t, {
    value: r,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function Zd(e) {
  const t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function _n(e) {
  return Zd(e._zod.def) ?? e._zod.def.shape;
}
function qd(e, t, r) {
  Object.defineProperty(e, t, {
    get() {
      const n = r();
      return Yn(this, t, n), n;
    },
    enumerable: !0,
    configurable: !0
  });
}
function Gd(e, t, r) {
  t in e ? Yn(e, t, r) : e[t] = r;
}
function yi(e, t, r, n) {
  const i = _n(t);
  for (const s of r) {
    const a = Object.getOwnPropertyDescriptor(i, s);
    a.enumerable && (a.get ? qd(e, s, () => {
      const o = t._zod.def.shape[s];
      return n ? n(o, s) : o;
    }) : Gd(e, s, n ? n(a.value, s) : a.value));
  }
}
function Eg(e, t) {
  for (const r of Reflect.ownKeys(t)) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.enumerable && (n.get ? qd(e, r, () => t[r]) : Gd(e, r, n.value));
  }
}
function sr(...e) {
  const t = {};
  for (const r of e) {
    const n = Object.getOwnPropertyDescriptors(r);
    Object.assign(t, n);
  }
  return Object.defineProperties({}, t);
}
function Tg(e) {
  return JSON.stringify(e);
}
function Ig(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var Vd = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function ao(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
var Mg = /* @__PURE__ */ Rc(() => {
  if (Cr.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
  try {
    return new Function(""), !0;
  } catch {
    return !1;
  }
});
function qi(e) {
  if (ao(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  const r = t.prototype;
  return !(ao(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
function Kd(e) {
  return qi(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var Og = /* @__PURE__ */ new Set([
  "string",
  "number",
  "symbol"
]);
function Gi(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Xn(e, t, r) {
  const n = new e._zod.constr(t ?? e._zod.def);
  return (!t || r?.parent) && (n._zod.parent = e), n;
}
function Se(e) {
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
function Jd(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function Pg(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var Yd = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, zg = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function Ng(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const i = {};
  return yi(i, e, No(e, t)), Xn(e, sr(r, {
    shape: i,
    checks: []
  }));
}
function No(e, t) {
  const r = _n(e), n = [];
  for (const i of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(r, i)?.enumerable) throw new Error(`Unrecognized key: "${String(i)}"`);
    t[i] && n.push(i);
  }
  return n;
}
function Cg(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
  const i = new Set(No(e, t)), s = {};
  return yi(s, e, Reflect.ownKeys(_n(e)).filter((a) => !i.has(a))), Xn(e, sr(r, {
    shape: s,
    checks: []
  }));
}
function Dg(e, t) {
  if (!qi(t)) throw new Error("Invalid input to extend: expected a plain object");
  const r = e._zod.def.checks;
  if (r && r.length > 0) {
    const n = _n(e);
    for (const i of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, i) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return Xn(e, sr(e._zod.def, { shape: Xd(e, t) }));
}
function Xd(e, t) {
  const r = {};
  return yi(r, e, Reflect.ownKeys(_n(e))), Eg(r, t), r;
}
function Lg(e, t) {
  if (!qi(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
  return Xn(e, sr(e._zod.def, { shape: Xd(e, t) }));
}
function Rg(e, t) {
  if (!t?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const r = {};
  return yi(r, e, Reflect.ownKeys(_n(e))), yi(r, t, Reflect.ownKeys(_n(t))), Xn(e, sr(e._zod.def, {
    shape: r,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  }));
}
function $u(e, t, r, n = "partial") {
  const i = t._zod.def.checks;
  if (i && i.length > 0) throw new Error(`.${n}() cannot be used on object schemas containing refinements`);
  const s = r ? new Set(No(t, r)) : void 0, a = {};
  return yi(a, t, Reflect.ownKeys(_n(t)), e && ((o, c) => s && !s.has(c) ? o : new e({
    type: "optional",
    innerType: o
  }))), Xn(t, sr(t._zod.def, {
    shape: a,
    checks: []
  }));
}
function Fg(e, t, r) {
  const n = r ? new Set(No(t, r)) : void 0, i = {};
  return yi(i, t, Reflect.ownKeys(_n(t)), (s, a) => n && !n.has(a) ? s : new e({
    type: "nonoptional",
    innerType: s
  })), Xn(t, sr(t._zod.def, { shape: i }));
}
function vn(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue !== !0) return !0;
  return !1;
}
function $g(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue === !1) return !0;
  return !1;
}
function Fi(e, t) {
  return t.map((r) => {
    var n;
    return (n = r).path ?? (n.path = []), r.path.unshift(e), r;
  });
}
function Os(e) {
  return typeof e == "string" ? e : e?.message;
}
function ju(e) {
  const t = [];
  for (const r of e ?? []) {
    const n = r._zod.def;
    if (!/_(length|size)$|_equals$/.test(n.check)) break;
    const i = n.maximum ?? n.length ?? n.size;
    i >= 0 && t.push([i, r]);
  }
  return t;
}
function Wl(e, t, r) {
  var n;
  for (let i = t; i < e.length; i++) (n = e[i]).schema ?? (n.schema = r);
}
function Un(e, t, r) {
  var n;
  const i = e.inst?._zod?.traits;
  i?.has("$ZodType") && (i.has("$ZodCheck") ? (n = e).schema ?? (n.schema = e.inst) : e.schema = e.inst);
  const s = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, a = e.message ? e.message : Os(e.inst?._zod.def?.error?.(e)) ?? Os(s?.(e)) ?? Os(t?.error?.(e)) ?? Os(r.customError?.(e)) ?? Os(r.localeError?.(e)) ?? "Invalid input", o = {};
  for (const c of Object.keys(e))
    c === "inst" || c === "schema" || c === "continue" || c === "input" || c === "__proto__" || (o[c] = e[c]);
  return o.path ?? (o.path = []), o.message = a, t?.reportInput && (o.input = e.input), o;
}
var jg = /[\uD800-\uDBFF]/;
function $c(e) {
  const t = e.length;
  if (!jg.test(e)) return t;
  let r = t;
  for (let n = 0; n < t - 1; n++) (e.charCodeAt(n) & 64512) === 55296 && (e.charCodeAt(n + 1) & 64512) === 56320 && (r--, n++);
  return r;
}
function jc(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Hg(e) {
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
function sa(...e) {
  const [t, r, n] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: r,
    inst: n
  } : { ...t };
}
function Bg(e, t) {
  for (const r in t) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.get ? Object.defineProperty(e, r, {
      ...n,
      enumerable: !1
    }) : Wg(e, r, n.value);
  }
}
function Zn(e, t, r, n = !0) {
  return Object.defineProperty(e, t, {
    configurable: !0,
    writable: !0,
    enumerable: n,
    value: r
  }), r;
}
function Qd(e, t, r) {
  return Zn(e, t, r, !1);
}
// @__NO_SIDE_EFFECTS__
function eh(e, t) {
  for (const r in e) {
    const n = e[r];
    Object.defineProperty(t, r, {
      configurable: !0,
      enumerable: !0,
      get() {
        return Zn(this, r, n(this));
      },
      set(i) {
        Zn(this, r, i);
      }
    });
  }
  return t;
}
function Wg(e, t, r) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? r : Zn(this, t, r.bind(this));
    },
    set(n) {
      Zn(this, t, n);
    }
  });
}
function Ug(e, t) {
  const r = Object.getPrototypeOf(e);
  return t in r ? void 0 : r;
}
var cl, On = !1, Zg = {
  configurable: !0,
  get() {
    On = !0;
  }
};
function Xe(e, t, r) {
  const n = Object.getPrototypeOf(e._zod);
  if (t in n && cl !== e._zod) {
    cl = void 0;
    return;
  }
  cl = e._zod, Object.defineProperty(n, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, Zg);
      const i = On;
      On = !1;
      try {
        const s = r(this);
        return On ? delete this[t] : Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          value: s
        }), On = On || i, s;
      } catch (s) {
        throw delete this[t], On = On || i, s;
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
function qg(e, t, r, n) {
  const i = Ug(e, t);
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
var Gg = "~constantCatch";
function Vg(e) {
  const t = () => e;
  return t[Gg] = !0, t;
}
var Hu, ul = {
  value: void 0,
  enumerable: !1
}, Bu = "captureStackTrace" in Error ? Error : null;
function Kg(e) {
  const t = Bu;
  if (t) {
    const r = t.stackTraceLimit;
    if (typeof r == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return Bu = null, new e();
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
function W(e, t, r, n) {
  function i(d) {
    this.def = d, this.constr = f, this.traits = /* @__PURE__ */ new Set();
  }
  i.prototype = {};
  const s = r, a = s && /* @__PURE__ */ new WeakSet();
  function o(d, h) {
    if (d._zod) {
      if (d._zod.traits.has(e)) return;
    } else {
      ul.value = new i(h);
      try {
        Object.defineProperty(d, "_zod", ul);
      } finally {
        ul.value = void 0;
      }
    }
    if (d._zod.traits.add(e), t(d, h), a) {
      const m = Object.getPrototypeOf(d), g = d._zod.constr.prototype;
      let v = m;
      for (; v && v !== g; ) v = Object.getPrototypeOf(v);
      const b = v ?? m;
      a.has(b) || (a.add(b), Bg(b, s));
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
    const h = n?.Parent ? Kg(u) : this;
    o(h, d);
    const p = h._zod.deferred;
    if (p) {
      for (const g of p) g();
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
}, th = class extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
  }
};
(Hu = globalThis).__zod_globalConfig ?? (Hu.__zod_globalConfig = {});
var Cr = globalThis.__zod_globalConfig;
function tn(e) {
  return e && Object.assign(Cr, e), Cr;
}
function Jg() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, Bl, 2)), e.message;
}
function Yg(e) {
  this._zod.message = e;
}
var Xg = {
  get: Jg,
  set: Yg,
  enumerable: !0,
  configurable: !0
}, fl = {
  value: void 0,
  enumerable: !1
}, Wu = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), Qg = (e, t) => {
  e.name = "$ZodError", fl.value = t, Object.defineProperty(e, "issues", fl), fl.value = void 0, Object.defineProperty(e, "message", Xg);
  const r = Object.getPrototypeOf(e);
  Wu.has(r) || (Wu.add(r), Object.defineProperty(r, "toString", {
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
}, ew = /* @__PURE__ */ W("$ZodError", Qg);
function tw(e, t, r) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
    value: r(),
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[t] = r()), e[t];
}
function rw(e, t = (r) => r.message) {
  const r = {}, n = [];
  for (const i of e.issues) i.path.length > 0 ? tw(r, i.path[0], () => []).push(t(i)) : n.push(t(i));
  return {
    formErrors: n,
    fieldErrors: r
  };
}
function nw(e, t = (r) => r.message) {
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
function Co(e, t) {
  return {
    callee: t?.callee ?? e,
    Err: t?.Err
  };
}
var Hc = (e) => {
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
      const c = new (s?.Err ?? e)(o.issues.map((u) => Un(u, a, tn())));
      throw Vd(c, s?.callee ?? t), c;
    }
    return o.value;
  };
  return t;
}, Bc = (e) => {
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
      const c = new (s?.Err ?? e)(o.issues.map((u) => Un(u, a, tn())));
      throw Vd(c, s?.callee ?? t), c;
    }
    return o.value;
  };
  return t;
}, Wc = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    async: !1
  } : { async: !1 }, s = t._zod.run({
    value: r,
    issues: []
  }, i);
  if (s instanceof Promise) throw new gi();
  return s.issues.length ? rh(e, s.issues, i) : {
    success: !0,
    data: s.value
  };
};
function rh(e, t, r) {
  let n;
  return {
    success: !1,
    get error() {
      return n || (n = new e(t.map((i) => Un(i, r, tn()))), t = void 0, r = void 0), n;
    },
    set error(i) {
      n = i, t = void 0, r = void 0;
    }
  };
}
var Uc = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    async: !0
  } : { async: !0 };
  let s = t._zod.run({
    value: r,
    issues: []
  }, i);
  return s instanceof Promise && (s = await s), s.issues.length ? rh(e, s.issues, i) : {
    success: !0,
    data: s.value
  };
}, iw = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), sw = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), aw = ((e, t, r) => {
  const n = e._zod.bag.validator;
  if (n !== void 0) {
    if (n(t) !== iw) return !0;
    if (n.definite === !0 && r === void 0) return !1;
  }
  return ow(e, t, r);
});
function ow(e, t, r) {
  const n = r ? {
    ...r,
    async: !1,
    abortEarly: !0
  } : {
    async: !1,
    abortEarly: !0
  }, i = e._zod.bag.fallbackRun;
  let s;
  if (i ? (n[sw] = !0, s = i({
    value: t,
    issues: []
  }, n)) : s = e._zod.run({
    value: t,
    issues: []
  }, n), s instanceof Promise) throw new gi();
  return s.issues.length === 0;
}
var lw = async (e, t, r) => {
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
}, cw = (e) => {
  const t = Hc(e), r = (n, i, s, a) => {
    const o = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return t(n, i, o, Co(r, a));
  };
  return r;
}, uw = (e) => {
  const t = Hc(e), r = (n, i, s, a) => t(n, i, s, Co(r, a));
  return r;
}, fw = (e) => {
  const t = Bc(e), r = async (n, i, s, a) => {
    const o = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return await t(n, i, o, Co(r, a));
  };
  return r;
}, dw = (e) => {
  const t = Bc(e), r = async (n, i, s, a) => await t(n, i, s, Co(r, a));
  return r;
}, hw = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Wc(e)(t, r, i);
}, pw = (e) => (t, r, n) => Wc(e)(t, r, n), vw = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Uc(e)(t, r, i);
}, mw = (e) => async (t, r, n) => Uc(e)(t, r, n), gw = /^[cC][0-9a-z]{6,}$/, ww = /^[0-9a-z]+$/, bw = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, _w = /^[0-9a-vA-V]{20}$/, yw = /^[A-Za-z0-9]{27}$/, kw = /^[a-zA-Z0-9_-]{21}$/;
function Sw(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var xw = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Aw = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Uu = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Ew = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Tw = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function Iw() {
  return new RegExp(Tw, "u");
}
var Mw = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Ow = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Pw = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, zw = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Nw = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Cw = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, Dw = /^https?$/, Lw = /^\+[1-9]\d{6,14}$/, nh = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function Rw(e) {
  return new RegExp(`^${e}$`);
}
var Fw = /* @__PURE__ */ Rw(nh);
function Ul(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function $w(e) {
  return new RegExp(`^${Ul(e)}$`);
}
function jw(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${Ul({
    precision: e.precision,
    seconds: !0
  })}(?:${t.join("|")})`, n = e.local ? `${r}|${Ul({ precision: e.precision })}` : r;
  return new RegExp(`^${nh}T(?:${n})$`);
}
var Hw = /^[\s\S]{0,}$/, Bw = /^-?\d+$/, Zc = /^-?\d+(?:\.\d+)?$/, Ww = /^(?:true|false)$/i, Uw = /^[^A-Z]*$/, Zw = /^[^a-z]*$/, Xt = /* @__PURE__ */ W("$ZodCheck", (e, t) => {
  var r;
  e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
}), qc = (e) => {
  const t = e.value;
  return !xg(t) && t.length !== void 0;
}, oo = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, ih = /* @__PURE__ */ W("$ZodCheckLessThan", (e, t) => {
  Xt.init(e, t);
  const r = oo[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value <= t.value : n.value < t.value) || n.issues.push({
      origin: oo[typeof n.value] ?? r,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), sh = /* @__PURE__ */ W("$ZodCheckGreaterThan", (e, t) => {
  Xt.init(e, t);
  const r = oo[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value >= t.value : n.value > t.value) || n.issues.push({
      origin: oo[typeof n.value] ?? r,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), qw = /* @__PURE__ */ W("$ZodCheckMultipleOf", (e, t) => {
  Xt.init(e, t), e._zod.check = (r) => {
    if (typeof r.value != typeof t.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof r.value == "bigint" ? t.value !== BigInt(0) && r.value % t.value === BigInt(0) : Ag(r.value, t.value) === 0) || r.issues.push({
      origin: typeof r.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Gw = /* @__PURE__ */ W("$ZodCheckNumberFormat", (e, t) => {
  Xt.init(e, t), t.format = t.format || "float64";
  const r = t.format?.includes("int"), n = r ? "int" : "number", [i, s] = Yd[t.format];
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
}), Vw = /* @__PURE__ */ W("$ZodCheckMaxLength", (e, t) => {
  var r;
  Xt.init(e, t), (r = e._zod.def).when ?? (r.when = qc), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s > t.maximum ? $c(i) : s) <= t.maximum) return;
    const a = jc(i);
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
}), Kw = /* @__PURE__ */ W("$ZodCheckMinLength", (e, t) => {
  var r;
  Xt.init(e, t), (r = e._zod.def).when ?? (r.when = qc), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s >= t.minimum && s < t.minimum * 2 ? $c(i) : s) >= t.minimum) return;
    const a = jc(i);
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
}), Jw = /* @__PURE__ */ W("$ZodCheckLengthEquals", (e, t) => {
  var r;
  Xt.init(e, t), (r = e._zod.def).when ?? (r.when = qc), e._zod.check = (n) => {
    const i = n.value, s = i.length, a = typeof i == "string" && s >= t.length && s <= t.length * 2 ? $c(i) : s;
    if (a === t.length) return;
    const o = jc(i), c = a > t.length;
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
}), Do = /* @__PURE__ */ W("$ZodCheckStringFormat", (e, t) => {
  var r, n;
  Xt.init(e, t), t.pattern ? (r = e._zod).check ?? (r.check = (i) => {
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
}), Yw = /* @__PURE__ */ W("$ZodCheckRegex", (e, t) => {
  Do.init(e, t), e._zod.check = (r) => {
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
}), Xw = /* @__PURE__ */ W("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = Uw), Do.init(e, t);
}), Qw = /* @__PURE__ */ W("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = Zw), Do.init(e, t);
}), eb = /* @__PURE__ */ W("$ZodCheckIncludes", (e, t) => {
  Xt.init(e, t);
  const r = Gi(t.includes);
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
}), tb = /* @__PURE__ */ W("$ZodCheckStartsWith", (e, t) => {
  Xt.init(e, t);
  const r = new RegExp(`^${Gi(t.prefix)}.*`);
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
}), rb = /* @__PURE__ */ W("$ZodCheckEndsWith", (e, t) => {
  Xt.init(e, t);
  const r = new RegExp(`.*${Gi(t.suffix)}$`);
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
}), nb = /* @__PURE__ */ W("$ZodCheckOverwrite", (e, t) => {
  Xt.init(e, t), e._zod.check = (r) => {
    r.value = t.tx(r.value);
  };
}), ib = class {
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
}, sb = {
  major: 4,
  minor: 6,
  patch: 7
}, kt = /* @__PURE__ */ W("$ZodType", (e, t) => {
  var r;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = sb;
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
          if ($g(o) || !h._zod.def.when(o)) continue;
        } else if (f) continue;
        const p = o.issues.length, m = h._zod.check(o);
        if (m instanceof Promise && u?.async === !1) throw new gi();
        if (d || m instanceof Promise) d = (d ?? Promise.resolve()).then(async () => {
          await m, o.issues.length !== p && (Wl(o.issues, p, e), f || (f = vn(o, p)));
        });
        else {
          if (o.issues.length === p) continue;
          Wl(o.issues, p, e), f || (f = vn(o, p));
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
    return Qd(this, "~standard", oh(this));
  },
  set "~standard"(e) {
    Zn(this, "~standard", e);
  }
}), ah = (e, t) => e.issues.length ? { issues: e.issues.map((r) => Un(r, t, tn())) } : { value: e.value };
async function ab(e, t) {
  const r = { async: !0 };
  return ah(await e._zod.run({
    value: t,
    issues: []
  }, r), r);
}
function oh(e) {
  return {
    validate: (t) => {
      const r = { async: !1 };
      try {
        const n = e._zod.run({
          value: t,
          issues: []
        }, r);
        if (!(n instanceof Promise)) return ah(n, r);
      } catch {
      }
      return ab(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
var Gc = /* @__PURE__ */ W("$ZodString", (e, t) => {
  kt.init(e, t), e._zod.pattern = t.pattern ?? Hw, e._zod.parse = (r, n) => {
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
}), mt = /* @__PURE__ */ W("$ZodStringFormat", (e, t) => {
  Do.init(e, t), Gc.init(e, t);
}), ob = /* @__PURE__ */ W("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = Aw), mt.init(e, t);
}), lb = /* @__PURE__ */ W("$ZodUUID", (e, t) => {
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
    t.pattern ?? (t.pattern = Uu(r));
  } else t.pattern ?? (t.pattern = Uu());
  mt.init(e, t);
}), cb = /* @__PURE__ */ W("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = Ew), mt.init(e, t);
});
function lh(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function ub(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? lh(e) || 2 : fb(e, t);
}
function fb(e, t) {
  if (!t.normalize && t.protocol?.source === Dw.source && !/^https?:\/\//i.test(e)) return 1;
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
var db = /[\t\n\r]/g;
function Zu(e) {
  return e.replace(db, "");
}
function hb(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function pb(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var vb = /* @__PURE__ */ W("$ZodURL", (e, t) => {
  mt.init(e, t), e._zod.check = (r) => {
    try {
      const n = r.value.trim(), i = ub(n, t);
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
        r.value = Zu(n);
        return;
      }
      t.hostname && !hb(i, t.hostname) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !pb(i, t.protocol) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), r.value = t.normalize ? i.href : Zu(n);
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
}), mb = /* @__PURE__ */ W("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = Iw()), mt.init(e, t);
}), gb = /* @__PURE__ */ W("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? kw : Sw(t.length)), mt.init(e, t);
}), wb = /* @__PURE__ */ W("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = gw), mt.init(e, t);
}), bb = /* @__PURE__ */ W("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = ww), mt.init(e, t);
}), _b = /* @__PURE__ */ W("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = bw), mt.init(e, t);
}), yb = /* @__PURE__ */ W("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = _w), mt.init(e, t);
}), kb = /* @__PURE__ */ W("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = yw), mt.init(e, t);
}), Sb = /* @__PURE__ */ W("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = jw(t)), mt.init(e, t);
}), xb = /* @__PURE__ */ W("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Fw), mt.init(e, t);
}), Ab = /* @__PURE__ */ W("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = $w(t)), mt.init(e, t);
}), Eb = /* @__PURE__ */ W("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = xw), mt.init(e, t);
}), Tb = /* @__PURE__ */ W("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Mw), mt.init(e, t);
}), Ib = /^[0-9a-fA-F:.]+$/;
function ch(e) {
  return Ib.test(e) ? lh(`http://[${e}]`) : !1;
}
var Mb = /* @__PURE__ */ W("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = Ow), mt.init(e, t), e._zod.check = (r) => {
    ch(r.value) || r.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Ob = /* @__PURE__ */ W("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = Pw), mt.init(e, t);
});
function Pb(e) {
  const t = e.split("/");
  if (t.length !== 2) return !1;
  const [r, n] = t;
  if (!n) return !1;
  const i = Number(n);
  return `${i}` !== n || i < 0 || i > 128 ? !1 : ch(r);
}
var zb = /* @__PURE__ */ W("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = zw), mt.init(e, t), e._zod.check = (r) => {
    Pb(r.value) || r.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function uh(e) {
  if (e === "") return !0;
  if (/\s/.test(e) || e.length % 4 !== 0) return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
var fh = /^[0-9a-zA-Z+/]*={0,2}$/, Nb = /* @__PURE__ */ W("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = fh), mt.init(e, t), e._zod.check = (r) => {
    uh(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Vc = /^[A-Za-z0-9_-]*$/;
function Cb(e) {
  if (!Vc.test(e)) return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/");
  return uh(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var Db = /* @__PURE__ */ W("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = Vc), mt.init(e, t), e._zod.check = (r) => {
    Cb(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Lb = /* @__PURE__ */ W("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = Lw), mt.init(e, t);
});
function Rb(e, t = null) {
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
var Fb = /* @__PURE__ */ W("$ZodJWT", (e, t) => {
  mt.init(e, t), e._zod.check = (r) => {
    Rb(r.value, t.alg) || r.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), dh = /* @__PURE__ */ W("$ZodNumber", (e, t) => {
  kt.init(e, t), e._zod.pattern = Zc, e._zod.parse = (r, n) => {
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
}), $b = /* @__PURE__ */ W("$ZodNumberFormat", (e, t) => {
  Gw.init(e, t), dh.init(e, t);
}), jb = /* @__PURE__ */ W("$ZodBoolean", (e, t) => {
  kt.init(e, t), e._zod.pattern = Ww, e._zod.parse = (r, n) => {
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
}), Hb = /* @__PURE__ */ W("$ZodUnknown", (e, t) => {
  kt.init(e, t), e._zod.parse = (r) => r;
}), Bb = /* @__PURE__ */ W("$ZodNever", (e, t) => {
  kt.init(e, t), e._zod.parse = (r, n) => (r.issues.push({
    expected: "never",
    code: "invalid_type",
    input: r.value,
    inst: e
  }), r);
});
function Wb(e, t) {
  const r = ju(e._zod.def.checks);
  if (!r.length) return;
  const n = Math.min(...r.map((s) => s[0])), i = e._zod.parse;
  e._zod.parse = (s, a) => {
    const o = t(s.value);
    if (o > n && !a?.skipChecks && a?.direction !== "backward") {
      for (const [c, u] of ju(e._zod.def.checks)) if (o > c && u._zod.def.when(s)) {
        const f = s.issues.length;
        return u._zod.check(s), s.issues[f].continue = !1, Wl(s.issues, f, e), s;
      }
    }
    return i(s, a);
  };
}
var Ub = (e) => Array.isArray(e) ? e.length : -1;
function qu(e, t, r) {
  e.issues.length && t.issues.push(...Fi(r, e.issues)), t.value[r] = e.value;
}
var Zb = /* @__PURE__ */ W("$ZodArray", (e, t) => {
  kt.init(e, t);
  const r = Cr.memoizer;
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
      if (f instanceof Promise) a.push(f.then((d) => qu(d, n, c)));
      else if (qu(f, n, c), o && f.issues.length !== 0 && vn(f)) break;
    }
    return a.length ? Promise.all(a).then(() => n) : n;
  }, Wb(e, Ub);
});
function lo(e, t, r, n, i, s) {
  const a = r in n, o = s === "optional";
  if (!(!a && o && i === "optional")) {
    if (e.issues.length) {
      if (i !== void 0 && o && !a) return;
      t.issues.push(...Fi(r, e.issues));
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
var qb = [];
function hh(e) {
  const t = Object.keys(e.shape), r = Object.getOwnPropertySymbols(e.shape), n = r.length ? r : qb, i = n.length ? [...t, ...n] : t;
  for (const a of i) if (!e.shape?.[a]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(a)}": expected a Zod schema`);
  const s = Pg(e.shape);
  return {
    ...e,
    allKeys: i,
    symbolKeys: n,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(s)
  };
}
function ph(e, t, r, n, i, s, a) {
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
    const g = u.run({
      value: t[m],
      issues: []
    }, n);
    g instanceof Promise ? e.push(g.then((v) => lo(v, r, m, t, d, h))) : lo(g, r, m, t, d, h);
  }
  return o.length && r.issues.push({
    code: "unrecognized_keys",
    keys: o,
    input: t,
    inst: s,
    continue: !0
  }), e.length ? Promise.all(e).then(() => r) : r;
}
var Gb = /* @__PURE__ */ W("$ZodObject", (e, t) => {
  kt.init(e, t);
  const r = Object.getOwnPropertyDescriptor(t, "shape"), n = r?.get ? r.get.raw : t.shape ?? {};
  if (n) {
    const u = () => {
      const f = { ...n };
      return Object.defineProperty(t, "shape", { value: f }), u.raw = f, f;
    };
    u.raw = n, Object.defineProperty(t, "shape", { get: u });
  }
  const i = Rc(() => hh(t));
  Xe(e, "propValues", (u) => {
    const f = u.def.shape, d = {};
    for (const h in f) {
      const p = f[h]._zod;
      if (p.values) {
        Object.prototype.hasOwnProperty.call(d, h) || Yn(d, h, /* @__PURE__ */ new Set());
        for (const m of p.values) d[h].add(m);
        p.optin !== void 0 && d[h].add(void 0);
      }
    }
    return d;
  });
  const s = ao, a = t.catchall;
  let o;
  const c = Cr.memoizer;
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
    let g = u.issues.length;
    for (const v of o.allKeys) {
      if (m && u.issues.length !== g) {
        if (vn(u, g)) break;
        g = u.issues.length;
      }
      if (v === "__proto__") continue;
      const b = p[v], E = b._zod.optin, _ = b._zod.optout, I = b._zod.run({
        value: d[v],
        issues: []
      }, f);
      I instanceof Promise ? h.push(I.then((x) => lo(x, u, v, d, E, _))) : lo(I, u, v, d, E, _);
    }
    return a ? ph(h, d, u, f, i.value, e, m === !0) : h.length ? Promise.all(h).then(() => u) : u;
  };
}), Vb = /* @__PURE__ */ W("$ZodObjectJIT", (e, t) => {
  Gb.init(e, t);
  const r = e._zod.parse, n = Rc(() => hh(t)), i = Cr.memoizer, s = (p) => {
    const m = n.value, g = m.symbolKeys, v = new ib(["payload", "ctx"], {
      shape: p,
      inst: e,
      memo: i,
      syms: g
    }), b = (x) => `shape[${x}]._zod.run({ value: input[${x}], issues: [] }, ctx)`, E = (x, T) => `
          let ${x}_ab = false;
          for (let i = 0; i < ${x}.issues.length; i++) {
            const iss = ${x}.issues[i];
            iss.path = iss.path ? [${T}, ...iss.path] : [${T}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${x}_ab = true;
          }
          if (${x}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    v.write("const input = payload.value;");
    const _ = /* @__PURE__ */ Object.create(null);
    let I = 0;
    for (const x of m.allKeys) _[x] = `key_${I++}`;
    v.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const x of m.allKeys) {
      if (x === "__proto__") continue;
      const T = _[x], S = typeof x == "symbol" ? `syms[${g.indexOf(x)}]` : Tg(x), j = `${S} in input`, F = p[x], H = F?._zod?.optin, q = H !== void 0, he = F?._zod?.optout === "optional";
      if (v.write(`const ${T} = ${b(S)};`), q && he) {
        const ie = H === "optional" ? `${T}_present` : `${T}.value !== undefined || ${T}_present`;
        v.write(`
        const ${T}_present = ${j};
        if (!${T}.issues.length || ${T}_present) {
          if (${T}.issues.length) {${E(T, S)}
          }

          if (${ie}) {
            newResult[${S}] = ${T}.value;
          }
        }

      `);
      } else q ? (v.write(`
        if (${T}.issues.length) {${E(T, S)}
        }
      `), H === "defaulted" ? v.write(`newResult[${S}] = ${T}.value;`) : v.write(`
        if (${T}.value !== undefined || ${j}) {
          newResult[${S}] = ${T}.value;
        }
      `)) : v.write(`
        const ${T}_present = ${j};
        if (${T}.issues.length) {${E(T, S)}
        }
        if (!${T}_present && !${T}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${S}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${T}_present) {
          newResult[${S}] = ${T}.value;
        }

      `);
    }
    return v.write("payload.value = newResult;"), v.write("return payload;"), v.compile();
  };
  let a;
  const o = ao, c = !Cr.jitless, f = c && Mg.value, d = t.catchall;
  let h;
  e._zod.parse = (p, m) => {
    h ?? (h = n.value);
    const g = p.value;
    return o(g) ? c && f && m?.async === !1 && m.jitless !== !0 ? (a || (a = s(t.shape)), p = a(p, m), d ? ph([], g, p, m, h, e, m?.abortEarly === !0) : p) : r(p, m) : (p.issues.push({
      expected: "object",
      code: "invalid_type",
      input: g,
      inst: e
    }), p);
  };
});
function Gu(e, t, r, n) {
  for (const s of e) if (s.issues.length === 0)
    return t.value = s.value, t;
  const i = e.filter((s) => !vn(s));
  return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: r,
    errors: e.map((s) => s.issues.map((a) => Un(a, n, tn())))
  }), t);
}
var Kb = /* @__PURE__ */ W("$ZodUnion", (e, t) => {
  kt.init(e, t), Xe(e, "optin", (n) => n.def.options.some((i) => i._zod.optin === "defaulted") ? "defaulted" : n.def.options.some((i) => i._zod.optin !== void 0) ? "optional" : void 0), Xe(e, "optout", (n) => n.def.options.some((i) => i._zod.optout === "optional") ? "optional" : void 0), Xe(e, "values", (n) => {
    if (n.def.options.every((i) => i._zod.values)) return new Set(n.def.options.flatMap((i) => Array.from(i._zod.values)));
  }), Xe(e, "pattern", (n) => {
    if (n.def.options.every((i) => i._zod.pattern)) {
      const i = n.def.options.map((s) => s._zod.pattern);
      return new RegExp(`^(${i.map((s) => Fc(s.source)).join("|")})$`);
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
    return s ? Promise.all(a).then((o) => Gu(o, n, e, i)) : Gu(a, n, e, i);
  };
}), Jb = /* @__PURE__ */ W("$ZodIntersection", (e, t) => {
  kt.init(e, t), e._zod.parse = (r, n) => {
    const i = r.value, s = t.left._zod.run({
      value: i,
      issues: []
    }, n), a = t.right._zod.run({
      value: i,
      issues: []
    }, n);
    return s instanceof Promise || a instanceof Promise ? Promise.all([s, a]).then(([o, c]) => Vu(r, o, c)) : Vu(r, s, a);
  };
});
function Zl(e, t) {
  if (e === t) return {
    valid: !0,
    data: e
  };
  if (e instanceof Date && t instanceof Date && +e == +t) return {
    valid: !0,
    data: e
  };
  if (qi(e) && qi(t)) {
    const r = Object.keys(t), n = Object.keys(e).filter((s) => r.indexOf(s) !== -1), i = {
      ...e,
      ...t
    };
    Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
    for (const s of n) {
      if (s === "__proto__") continue;
      const a = Zl(e[s], t[s]);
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
      const i = Zl(e[n], t[n]);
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
function Vu(e, t, r) {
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
  const c = Zl(t.value, r.value);
  if (!c.valid) {
    if (vn(e)) return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
  }
  return e.value = c.data, e;
}
var Yb = /* @__PURE__ */ W("$ZodRecord", (e, t) => {
  kt.init(e, t);
  const r = Cr.memoizer;
  r?.attach(e), e._zod.parse = (n, i) => {
    const s = n.value;
    if (!qi(s))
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
            issues: d.issues.map((m) => Un(m, i, tn())),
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
          m.issues.length && n.issues.push(...Fi(f, m.issues)), n.value[h] = m.value;
        })) : (p.issues.length && n.issues.push(...Fi(f, p.issues)), n.value[h] = p.value);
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
        if (typeof u == "string" && Zc.test(u) && f.issues.length) {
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
            issues: f.issues.map((p) => Un(p, i, tn())),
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
          p.issues.length && n.issues.push(...Fi(u, p.issues)), n.value[d] = p.value;
        })) : (h.issues.length && n.issues.push(...Fi(u, h.issues)), n.value[d] = h.value);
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
}), Xb = /* @__PURE__ */ W("$ZodEnum", (e, t) => {
  kt.init(e, t);
  const r = Hl(t.entries), n = new Set(r);
  e._zod.values = n, Xe(e, "pattern", (i) => {
    const s = Hl(i.def.entries).filter((a) => Og.has(typeof a));
    return new RegExp(s.length ? `^(${s.map((a) => Gi(a.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (i, s) => {
    const a = i.value;
    return n.has(a) || i.issues.push({
      code: "invalid_value",
      values: r,
      input: a,
      inst: e
    }), i;
  };
}), Qb = /* @__PURE__ */ W("$ZodLiteral", (e, t) => {
  kt.init(e, t);
  const r = new Set(t.values);
  e._zod.values = r, Xe(e, "pattern", (n) => {
    const i = n.def.values;
    return new RegExp(i.length ? `^(${i.map((s) => typeof s == "string" ? Gi(s) : s ? Gi(s.toString()) : String(s)).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (n, i) => {
    const s = n.value;
    return r.has(s) || n.issues.push({
      code: "invalid_value",
      values: t.values,
      input: s,
      inst: e
    }), n;
  };
}), e_ = /* @__PURE__ */ W("$ZodTransform", (e, t) => {
  kt.init(e, t), e._zod.optin = "optional", Cr.memoizer?.guard(e), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new th(e.constructor.name);
    const i = t.transform(r.value, r);
    if (n.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((s) => (r.value = s, r));
    if (i instanceof Promise) throw new gi();
    return r.value = i, r;
  };
});
function Ku(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
var vh = /* @__PURE__ */ W("$ZodOptional", (e, t) => {
  kt.init(e, t), Xe(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", Xe(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? /* @__PURE__ */ new Set([...n, void 0]) : void 0;
  }), Xe(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Fc(n.source)})?$`) : void 0;
  }), e._zod.parse = (r, n) => {
    if (r.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted") return r;
      const i = t.innerType._zod.run({
        value: r.value,
        issues: []
      }, n);
      return i instanceof Promise ? i.then((s) => Ku(r, s)) : Ku(r, i);
    }
    return t.innerType._zod.run(r, n);
  };
}), t_ = /* @__PURE__ */ W("$ZodExactOptional", (e, t) => {
  vh.init(e, t), Xe(e, "values", (r) => r.def.innerType._zod.values), Xe(e, "pattern", (r) => r.def.innerType._zod.pattern), e._zod.parse = (r, n) => t.innerType._zod.run(r, n);
}), r_ = /* @__PURE__ */ W("$ZodNullable", (e, t) => {
  kt.init(e, t), Xe(e, "optin", (r) => r.def.innerType._zod.optin), Xe(e, "optout", (r) => r.def.innerType._zod.optout), Xe(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Fc(n.source)}|null)$`) : void 0;
  }), Xe(e, "values", (r) => r.def.innerType._zod.values ? /* @__PURE__ */ new Set([...r.def.innerType._zod.values, null]) : void 0), e._zod.parse = (r, n) => r.value === null ? r : t.innerType._zod.run(r, n);
}), n_ = /* @__PURE__ */ W("$ZodDefault", (e, t) => {
  kt.init(e, t), e._zod.optin = "defaulted", Xe(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    if (r.value === void 0)
      return r.value = t.defaultValue, r;
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => Ju(s, t)) : Ju(i, t);
  };
});
function Ju(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
var i_ = /* @__PURE__ */ W("$ZodPrefault", (e, t) => {
  kt.init(e, t), e._zod.optin = "defaulted", Xe(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => (n.direction === "backward" || r.value === void 0 && (r.value = t.defaultValue), t.innerType._zod.run(r, n));
}), s_ = /* @__PURE__ */ W("$ZodNonOptional", (e, t) => {
  kt.init(e, t), Xe(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? new Set([...n].filter((i) => i !== void 0)) : void 0;
  }), e._zod.parse = (r, n) => {
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => Yu(s, e)) : Yu(i, e);
  };
});
function Yu(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function Xu(e, t, r, n) {
  return t.issues.length ? (e.value = r.catchValue({
    ...t,
    value: e.value,
    error: { issues: t.issues.map((i) => Un(i, n, tn())) },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var a_ = /* @__PURE__ */ W("$ZodCatch", (e, t) => {
  kt.init(e, t), Xe(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), Xe(e, "optout", (r) => r.def.innerType._zod.optout), Xe(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run({
      value: r.value,
      issues: []
    }, n);
    return i instanceof Promise ? i.then((s) => Xu(r, s, t, n)) : Xu(r, i, t, n);
  };
}), o_ = /* @__PURE__ */ W("$ZodPipe", (e, t) => {
  kt.init(e, t), Xe(e, "values", (r) => r.def.in._zod.values), Xe(e, "optin", (r) => r.def.in._zod.optin), Xe(e, "optout", (r) => r.def.out._zod.optout), Xe(e, "propValues", (r) => r.def.in._zod.propValues), e._zod.parse = (r, n) => {
    if (n.direction === "backward") {
      const s = t.out._zod.run(r, n);
      return s instanceof Promise ? s.then((a) => Ma(a, t.in, n)) : Ma(s, t.in, n);
    }
    const i = t.in._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => Ma(s, t.out, n)) : Ma(i, t.out, n);
  };
});
function Ma(e, t, r) {
  return e.issues.some((n) => n.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
    value: e.value,
    issues: e.issues
  }, r);
}
var l_ = /* @__PURE__ */ W("$ZodReadonly", (e, t) => {
  kt.init(e, t), Xe(e, "propValues", (r) => r.def.innerType._zod.propValues), Xe(e, "values", (r) => r.def.innerType._zod.values), Xe(e, "optin", (r) => r.def.innerType?._zod?.optin), Xe(e, "optout", (r) => r.def.innerType?._zod?.optout), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then(Qu) : Qu(i);
  };
});
function Qu(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
var c_ = /* @__PURE__ */ W("$ZodCustom", (e, t) => {
  Xt.init(e, t), kt.init(e, t), e._zod.parse = (r, n) => r, e._zod.check = (r) => {
    const n = r.value, i = t.fn(n);
    if (i instanceof Promise) return i.then((s) => ef(s, r, n, e));
    ef(i, r, n, e);
  };
});
function ef(e, t, r, n) {
  if (!e) {
    const i = {
      code: "custom",
      input: r,
      inst: n,
      path: [...n._zod.def.path ?? []],
      continue: !n._zod.def.abort
    };
    n._zod.def.params && (i.params = n._zod.def.params), t.issues.push(sa(i));
  }
}
var u_ = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, ql = "~memo", tf = [];
function mh(e) {
  return e !== null && typeof e == "object";
}
function dl(e) {
  return e.map((t) => t.path ? {
    ...t,
    path: t.path.slice()
  } : { ...t });
}
var gh = /* @__PURE__ */ new WeakMap(), Ds = 0, Wa = 1, Us = 2;
function Ua(e, t, r) {
  const n = gh.get(e);
  if (n !== void 0) return n ? Us : Ds;
  if (t.has(e)) return Us;
  t.add(e);
  let i = Ds;
  const s = (u) => {
    if (i !== Us && u?._zod) {
      const f = Ua(u, t, r);
      f > i && (i = f);
    }
  }, a = (u, f) => {
    let d = Ds;
    for (const h of Reflect.ownKeys(u)) {
      const p = Object.getOwnPropertyDescriptor(u, h);
      if (f && !p.enumerable) continue;
      const m = p.get ? Wa : p.value?._zod ? Ua(p.value, t, r) : Ds;
      m > d && (d = m);
    }
    return d;
  }, o = (u) => {
    u > i && (i = u);
  }, c = e._zod.def;
  switch (c.type) {
    case "object": {
      const u = Zd(c);
      o(u ? a(u, !0) : Wa), s(c.catchall);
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
      o(u ? Ua(u, t, !1) : Wa);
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
  return t.delete(e), f_(e, i);
}
function f_(e, t) {
  return t !== Wa && gh.set(e, t === Us), t;
}
function d_(e, t) {
  let r = e.buckets.get(t);
  return r || (r = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, r)), r;
}
var Oa, Pa = [], h_ = {
  alloc(e, t, r) {
    const n = Oa;
    if (!n) return r;
    Oa = void 0;
    const i = {
      value: r,
      issues: null
    };
    return n.set(t.value, i), Pa.push(i), r;
  },
  guard(e) {
    var t;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const r = e._zod.parse, n = (i, s) => {
        if (s.direction !== "backward" && v_(s, i.value)) throw new u_();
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
          const b = Ua(e, /* @__PURE__ */ new Set(), !1);
          if (b === Ds)
            return e._zod.parse = a, e._zod.run === o && (e._zod.run = a), a(c, u);
          b === Us || n ? r = !0 : n = !0;
        }
        const f = c.value;
        if (!mh(f)) return a(c, u);
        let d = u[ql];
        d || (d = {
          buckets: /* @__PURE__ */ new WeakMap(),
          backEdges: void 0
        }, u[ql] = d);
        let h;
        i === u ? h = s : (h = d_(d, e), i = u, s = h);
        const p = h.get(f);
        if (p)
          return c.value = p.value, p.issues ? p.issues.length && c.issues.push(...dl(p.issues)) : (c.memo = !0, d.backEdges ?? (d.backEdges = /* @__PURE__ */ new WeakSet()), d.backEdges.add(p.value)), c;
        Oa = h;
        const m = Pa.length, g = a(c, u);
        Oa = void 0;
        const v = Pa.length > m ? Pa.pop() : void 0;
        return g instanceof Promise ? g.then((b) => (v && (v.issues = b.issues.length ? dl(b.issues) : tf), b)) : (v && (v.issues = g.issues.length ? dl(g.issues) : tf), g);
      };
      e._zod.parse = o, e._zod.run === a && (e._zod.run = o);
    });
  }
};
function p_() {
  return h_;
}
function v_(e, t) {
  const r = e[ql]?.backEdges;
  return r !== void 0 && mh(t) && r.has(t);
}
var m_ = () => {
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
        return `Invalid input: expected ${i(s.expected)}, received ${i(Hg(s.input), s.input)}`;
      case "invalid_value":
        return s.values.length === 1 ? `Invalid input: expected ${Jd(s.values[0])}` : `Invalid option: expected one of ${Fu(s.values, "|")}`;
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
        return `Unrecognized key${s.keys.length > 1 ? "s" : ""}: ${Fu(s.keys, ", ")}`;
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
function g_() {
  return { localeError: m_() };
}
var rf, w_ = class {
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
function b_() {
  return new w_();
}
(rf = globalThis).__zod_globalRegistry ?? (rf.__zod_globalRegistry = b_());
var Ls = globalThis.__zod_globalRegistry;
function wh(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function __(e, t) {
  return new e(wh({
    type: "string",
    ...Se(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function y_(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function k_(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function S_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function x_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function A_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function E_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function T_(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function I_(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function M_(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function O_(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function P_(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function z_(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function N_(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function C_(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function D_(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function L_(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function R_(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function F_(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $_(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function j_(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function H_(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function B_(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function W_(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function U_(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Z_(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function q_(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function G_(e, t) {
  return new e(wh({
    type: "number",
    checks: [],
    ...Se(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function V_(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function K_(e, t) {
  return new e({
    type: "boolean",
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function J_(e) {
  return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function Y_(e, t) {
  return new e({
    type: "never",
    ...Se(t)
  });
}
// @__NO_SIDE_EFFECTS__
function nf(e, t) {
  return new ih({
    check: "less_than",
    ...Se(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function hl(e, t) {
  return new ih({
    check: "less_than",
    ...Se(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function sf(e, t) {
  return new sh({
    check: "greater_than",
    ...Se(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function pl(e, t) {
  return new sh({
    check: "greater_than",
    ...Se(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function af(e, t) {
  return new qw({
    check: "multiple_of",
    ...Se(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function bh(e, t) {
  return new Vw({
    check: "max_length",
    ...Se(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function co(e, t) {
  return new Kw({
    check: "min_length",
    ...Se(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function _h(e, t) {
  return new Jw({
    check: "length_equals",
    ...Se(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function X_(e, t) {
  return new Yw({
    check: "string_format",
    format: "regex",
    ...Se(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function Q_(e) {
  return new Xw({
    check: "string_format",
    format: "lowercase",
    ...Se(e)
  });
}
// @__NO_SIDE_EFFECTS__
function ey(e) {
  return new Qw({
    check: "string_format",
    format: "uppercase",
    ...Se(e)
  });
}
// @__NO_SIDE_EFFECTS__
function ty(e, t) {
  return new eb({
    check: "string_format",
    format: "includes",
    ...Se(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function ry(e, t) {
  return new tb({
    check: "string_format",
    format: "starts_with",
    ...Se(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function ny(e, t) {
  return new rb({
    check: "string_format",
    format: "ends_with",
    ...Se(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function ts(e) {
  return new nb({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function iy(e) {
  return /* @__PURE__ */ ts((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function sy() {
  return /* @__PURE__ */ ts((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function ay() {
  return /* @__PURE__ */ ts((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function oy() {
  return /* @__PURE__ */ ts((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function ly() {
  return /* @__PURE__ */ ts((e) => Ig(e));
}
// @__NO_SIDE_EFFECTS__
function cy(e, t, r) {
  return new e({
    type: "array",
    element: t,
    ...Se(r)
  });
}
// @__NO_SIDE_EFFECTS__
function uy(e, t, r) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...Se(r)
  });
}
// @__NO_SIDE_EFFECTS__
function fy(e, t) {
  const r = /* @__PURE__ */ dy((n) => (n.addIssue = (i) => {
    if (typeof i == "string") n.issues.push(sa(i, n.value, r._zod.def));
    else {
      const s = i;
      s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = n.value), s.inst ?? (s.inst = r), s.continue ?? (s.continue = !r._zod.def.abort), n.issues.push(sa(s));
    }
  }, e(n.value, n)), t);
  return r;
}
// @__NO_SIDE_EFFECTS__
function dy(e, t) {
  const r = new Xt({
    check: "custom",
    ...Se(t)
  });
  return r._zod.check = e, r;
}
function Zs(e, ...t) {
  for (const r of t) for (const n of Reflect.ownKeys(r)) Object.prototype.propertyIsEnumerable.call(r, n) && Yn(e, n, r[n]);
  return e;
}
function yh(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? Ls,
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
function qn(e, t, r, n, i) {
  const s = typeof t.unrepresentable == "function" ? t.unrepresentable({
    zodSchema: e,
    path: n.path,
    message: i
  }) : t.unrepresentable;
  if (s === "any") return !1;
  if (s === void 0 || s === "throw") throw new Error(i);
  return Object.assign(r, s), !0;
}
function zt(e, t, r = {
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
    f && (a.ref || (a.ref = f), zt(f, t, u), t.seen.get(f).isParent = !0);
  }
  const c = t.metadataRegistry.get(e);
  return c && Zs(a.schema, c), t.io === "input" && Ht(e) && (delete a.schema.examples, delete a.schema.default), t.io === "input" && "_prefault" in a.schema && ((n = a.schema).default ?? (n.default = a.schema._prefault)), delete a.schema._prefault, t.seen.get(e).schema;
}
function of(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function kh(e, t) {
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
        ref: `${h("__shared")}#/${o}/${of(p)}`
      };
    }
    const c = "#", u = `${c}/${o}/`;
    if (a[1] === r && !a[1].schema.id) return { ref: c };
    const f = a[1].schema.id ?? `__schema${e.counter++}`;
    return {
      defId: f,
      ref: u + of(f)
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
function Sh(e) {
  const t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  const r = [];
  for (const n of t) {
    if (!n || typeof n != "object") return;
    Sh(n);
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
var xh = /* @__PURE__ */ new Set([
  "type",
  "properties",
  "required",
  "additionalProperties"
]), lf = ["oneOf", "anyOf"];
function cf(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function Gl(e) {
  const t = [];
  for (const s of e) {
    if (typeof s != "object" || s.type !== "object") return null;
    for (const a in s) if (!xh.has(a)) return null;
    t.push(s);
  }
  const r = {}, n = /* @__PURE__ */ new Set();
  for (const s of t) {
    for (const a in s.properties) {
      if (Object.prototype.hasOwnProperty.call(r, a)) continue;
      const o = [];
      for (const u of t) {
        const f = u.properties?.[a] ?? cf(u);
        f != null && (o.some((d) => JSON.stringify(d) === JSON.stringify(f)) || o.push(f));
      }
      const c = o.length === 1 ? o[0] : Gl(o) ?? { allOf: o };
      Yn(r, a, c);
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
      const o = cf(a);
      o && !s.some((c) => JSON.stringify(c) === JSON.stringify(o)) && s.push(o);
    }
    s.length === 1 ? i.additionalProperties = s[0] : s.length > 1 && (i.additionalProperties = { allOf: s });
  }
  return i;
}
function hy(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (const i of xh) if (i in e) return;
  const r = t.filter((i) => lf.some((s) => Array.isArray(i[s])));
  let n = null;
  if (!r.length) n = Gl(t);
  else {
    const i = r[0], s = lf.find((c) => Array.isArray(i[c]));
    if (Object.keys(i).length !== 1) return;
    const a = t.filter((c) => c !== i), o = i[s].map((c) => Gl([...a, c]));
    if (o.some((c) => !c)) return;
    n = { [s]: o };
  }
  n && (delete e.allOf, Zs(e, n));
}
function Ah(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const n = (o) => {
    const c = e.seen.get(o);
    if (c.ref === null) return;
    const u = c.def ?? c.schema, f = { ...u }, d = c.ref;
    if (c.ref = null, d) {
      n(d);
      const p = e.seen.get(d), m = p.schema;
      if (m.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (u.allOf = u.allOf ?? [], u.allOf.push(m)) : Zs(u, m), Zs(u, f), o._zod.parent === d) for (const g in u)
        g === "$ref" || g === "allOf" || g in f || delete u[g];
      if (m.$ref && p.def) for (const g in u)
        g === "$ref" || g === "allOf" || g in p.def && JSON.stringify(u[g]) === JSON.stringify(p.def[g]) && delete u[g];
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
    if (e.target !== "openapi-3.0") for (const o of e.seen.entries()) Sh(o[1].def ?? o[1].schema);
    for (const o of e.deferred) o();
    if (e.intersections.length) {
      const o = /* @__PURE__ */ new Map();
      for (const c of e.seen.values()) for (const u of [c.schema, c.def]) {
        const f = u?.allOf;
        if (!Array.isArray(f)) continue;
        const d = o.get(f);
        d ? d.push(u) : o.set(f, [u]);
      }
      for (const c of e.intersections) for (const u of o.get(c) ?? []) hy(u);
    }
  }
  const i = {};
  if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const o = e.external.registry.get(t)?.id;
    if (!o) throw new Error("Schema is missing an `id` property");
    i.$id = e.external.uri(o);
  }
  Zs(i, r.defId ? r.schema : r.def ?? r.schema);
  const s = e.metadataRegistry.get(t)?.id;
  s !== void 0 && i.id === s && delete i.id;
  const a = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external) for (const o of e.seen.entries()) {
    const c = o[1];
    c.def && c.defId && (c.def.id === c.defId && delete c.def.id, Yn(a, c.defId, c.def));
  }
  e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(a).length > 0 && (e.target === "draft-2020-12" ? i.$defs = a : i.definitions = a);
  try {
    const o = JSON.parse(JSON.stringify(i));
    return Object.defineProperty(o, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: uo(t, "input", e.processors),
          output: uo(t, "output", e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), o;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function Ht(e, t) {
  const r = t ?? { seen: /* @__PURE__ */ new Set() };
  if (r.seen.has(e)) return !1;
  r.seen.add(e);
  const n = e._zod.def;
  if (n.type === "transform") return !0;
  if (n.type === "array") return Ht(n.element, r);
  if (n.type === "set") return Ht(n.valueType, r);
  if (n.type === "lazy") return Ht(n.getter(), r);
  if (n.type === "promise" || n.type === "optional" || n.type === "nonoptional" || n.type === "nullable" || n.type === "readonly" || n.type === "default" || n.type === "prefault" || n.type === "catch") return Ht(n.innerType, r);
  if (n.type === "intersection") return Ht(n.left, r) || Ht(n.right, r);
  if (n.type === "record" || n.type === "map") return Ht(n.keyType, r) || Ht(n.valueType, r);
  if (n.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : Ht(n.in, r) || Ht(n.out, r);
  if (n.type === "object") {
    for (const i in n.shape) if (Ht(n.shape[i], r)) return !0;
    return !1;
  }
  if (n.type === "union") {
    for (const i of n.options) if (Ht(i, r)) return !0;
    return !1;
  }
  if (n.type === "tuple") {
    for (const i of n.items) if (Ht(i, r)) return !0;
    return !!(n.rest && Ht(n.rest, r));
  }
  return !1;
}
var py = (e, t = {}) => (r) => {
  const n = yh({
    ...r,
    processors: t
  });
  return zt(e, n), kh(n, e), Ah(n, e);
}, uo = (e, t, r = {}) => (n) => {
  const { libraryOptions: i, target: s } = n ?? {}, a = yh({
    ...i ?? {},
    target: s,
    io: t,
    processors: r
  });
  return zt(e, a), kh(a, e), Ah(a, e);
}, Vi = (e, t, r) => {
  (e[t] === void 0 || r > e[t]) && (e[t] = r);
}, Ki = (e, t, r) => {
  (e[t] === void 0 || r < e[t]) && (e[t] = r);
}, uf = (e, t) => {
  Vi(e, "minimum", t), Ki(e, "maximum", t);
}, Eh = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, Th = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, Ih = (e, t) => {
  e.mime = e.mime ? e.mime.filter((r) => t.includes(r)) : [...t];
}, Mh = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, ff = (e, t) => Vi(e, "minimum", t.minimum), df = (e, t) => Ki(e, "maximum", t.maximum), hf = (e) => (t, r) => {
  Mh(t, r.format);
  const [n, i] = e[r.format];
  Vi(t, "minimum", n), Ki(t, "maximum", i);
}, vy = {
  greater_than: (e, t) => Vi(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => Ki(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => Eh(e, t.value),
  number_format: hf(Yd),
  bigint_format: hf(zg),
  min_length: ff,
  max_length: df,
  length_equals: (e, t) => uf(e, t.length),
  min_size: ff,
  max_size: df,
  size_equals: (e, t) => uf(e, t.size),
  string_format: (e, t) => {
    Mh(e, t.format), t.pattern && Th(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => Ih(e, t.mime)
};
function Pr(e) {
  const t = {}, r = e._zod.def, n = e._zod.traits.has("$ZodCheck") ? [e, ...r.checks ?? []] : r.checks ?? [];
  for (const s of n) vy[s._zod.def.check]?.(t, s._zod.def);
  const i = e._zod.bag;
  i.minimum !== void 0 && Vi(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && Vi(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && Ki(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && Ki(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && Eh(t, i.multipleOf), i.format !== void 0 && (t.format ?? (t.format = i.format), i.format.includes("int") && (t.isInt = !0)), i.mime && Ih(t, i.mime);
  for (const s of i.patterns ?? []) Th(t, s);
  return t;
}
var my = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
}, gy = /* @__PURE__ */ new Map([[fh, Nw], [Vc, Cw]]), Oh = (e) => gy.get(e) ?? e, wy = (e, t, r, n) => {
  const i = r;
  i.type = "string";
  const { minimum: s, maximum: a, format: o, patterns: c, contentEncoding: u, laxFormat: f } = Pr(e);
  if (typeof s == "number" && (i.minLength = s), typeof a == "number" && (i.maxLength = a), o && (i.format = my[o] ?? o, i.format === "" && delete i.format, (o === "time" || f) && delete i.format), u && (i.contentEncoding = u), c && c.size > 0) {
    const d = [...c].map(Oh);
    d.length === 1 ? i.pattern = d[0].source : d.length > 1 && (i.allOf = [...d.map((h) => ({
      ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
      pattern: h.source
    }))]);
  }
}, by = (e, t, r, n) => {
  const i = r, { minimum: s, maximum: a, multipleOf: o, exclusiveMaximum: c, exclusiveMinimum: u, isInt: f } = Pr(e);
  i.type = f ? "integer" : "number";
  const d = typeof u == "number" && u >= (s ?? Number.NEGATIVE_INFINITY), h = typeof c == "number" && c <= (a ?? Number.POSITIVE_INFINITY), p = t.target === "draft-04" || t.target === "openapi-3.0";
  if (d ? p ? (i.minimum = u, i.exclusiveMinimum = !0) : i.exclusiveMinimum = u : typeof s == "number" && (i.minimum = s), h ? p ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof a == "number" && (i.maximum = a), o) {
    const m = /* @__PURE__ */ new Set();
    for (const b of o) Number.isFinite(b) && b !== 0 ? m.add(Math.abs(b)) : qn(e, t, i, n, `A multipleOf divisor of ${b} cannot be represented in JSON Schema`);
    const [g, ...v] = m;
    g !== void 0 && (i.multipleOf = g), v.length && (i.allOf = [...i.allOf ?? [], ...v.map((b) => ({ multipleOf: b }))]);
  }
}, _y = (e, t, r, n) => {
  r.type = "boolean";
}, yy = (e, t, r, n) => {
  r.not = {};
}, ky = (e, t, r, n) => {
}, Sy = (e, t, r, n) => {
  const i = e._zod.def, s = Hl(i.entries);
  if (s.length === 0) {
    r.not = {};
    return;
  }
  s.every((a) => typeof a == "number") && (r.type = "number"), s.every((a) => typeof a == "string") && (r.type = "string"), r.enum = s;
}, xy = (e, t, r, n) => {
  const i = e._zod.def;
  if (i.values.length === 0) {
    r.not = {};
    return;
  }
  const s = [];
  for (const a of i.values) if (a === void 0) {
    if (qn(e, t, r, n, "Literal `undefined` cannot be represented in JSON Schema")) return;
  } else if (typeof a == "bigint") {
    if (qn(e, t, r, n, "BigInt literals cannot be represented in JSON Schema")) return;
    s.push(Number(a));
  } else s.push(a);
  if (s.length !== 0)
    if (s.length === 1) {
      const a = s[0];
      r.type = a === null ? "null" : typeof a, t.target === "draft-04" || t.target === "openapi-3.0" ? r.enum = [a] : r.const = a;
    } else
      s.every((a) => typeof a == "number") && (r.type = "number"), s.every((a) => typeof a == "string") && (r.type = "string"), s.every((a) => typeof a == "boolean") && (r.type = "boolean"), s.every((a) => a === null) && (r.type = "null"), r.enum = s;
}, Ay = (e, t, r, n) => {
  qn(e, t, r, n, "Custom types cannot be represented in JSON Schema");
}, Ey = (e, t, r, n) => {
  qn(e, t, r, n, "Transforms cannot be represented in JSON Schema");
}, Ty = (e, t, r, n) => {
  const i = r, s = e._zod.def, { minimum: a, maximum: o } = Pr(e);
  typeof a == "number" && (i.minItems = a), typeof o == "number" && (i.maxItems = o), i.type = "array", i.items = zt(s.element, t, {
    ...n,
    path: [...n.path, "items"]
  });
};
function fo(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? fo(t.out) : t.type === "catch" ? fo(t.innerType) : e._zod.optin;
}
var Iy = (e, t, r, n) => {
  const i = r, s = e._zod.def, a = s.shape;
  if (Object.getOwnPropertySymbols(a).length && qn(e, t, i, n, "Symbol keys cannot be represented in JSON Schema")) return;
  i.type = "object", i.properties = {};
  for (const c in a) Yn(i.properties, c, zt(a[c], t, {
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
    (t.io === "input" ? fo(u) === void 0 : u._zod.optout === void 0) && o.push(c);
  }
  o.length > 0 && (i.required = o), s.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : s.catchall ? s.catchall && (i.additionalProperties = zt(s.catchall, t, {
    ...n,
    path: [...n.path, "additionalProperties"]
  })) : t.io === "output" && (i.additionalProperties = !1);
}, My = (e, t, r, n) => {
  const i = e._zod.def, s = i.inclusive === !1, a = i.options.map((o, c) => zt(o, t, {
    ...n,
    path: [
      ...n.path,
      s ? "oneOf" : "anyOf",
      c
    ]
  }));
  s ? r.oneOf = a : r.anyOf = a;
}, Oy = (e, t, r, n) => {
  const i = e._zod.def, s = zt(i.left, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      0
    ]
  }), a = zt(i.right, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      1
    ]
  }), o = (u) => "allOf" in u && Object.keys(u).length === 1, c = [...o(s) ? s.allOf : [s], ...o(a) ? a.allOf : [a]];
  r.allOf = c, t.intersections.push(c);
};
function Vl(e, t, r) {
  if (t.$ref) {
    if (r.has(t)) return t;
    r.add(t);
    const m = e.get(t)?.def;
    if (!m) return t;
    const g = Vl(e, m, r);
    return g === m ? t : g;
  }
  for (const m of ["anyOf", "oneOf"]) {
    const g = t[m];
    if (!Array.isArray(g)) continue;
    const v = g.map((b) => Vl(e, b, r));
    v.some((b, E) => b !== g[E]) && (t = {
      ...t,
      [m]: v
    });
  }
  const n = Array.isArray(t.type) ? t.type : [t.type], i = !n.includes("string") && n.some((m) => m === "number" || m === "integer"), s = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!i && !s?.some((m) => typeof m == "number")) return t;
  const { minimum: a, maximum: o, exclusiveMinimum: c, exclusiveMaximum: u, multipleOf: f, format: d, id: h, ...p } = t;
  return p.enum ? p.enum = p.enum.map((m) => typeof m == "number" ? String(m) : m) : typeof p.const == "number" && (p.const = String(p.const)), i && (p.type = "string", s || (p.pattern = (n.includes("number") ? Zc : Bw).source)), p;
}
var Kl = /* @__PURE__ */ new WeakMap();
function Py(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
  const r = /* @__PURE__ */ new Map();
  for (const n of Kl.get(e) ?? []) {
    const i = e.seen.get(n), s = (i?.def ?? i?.schema)?.propertyNames;
    if (!s || s === !0 || r.has(s)) continue;
    const a = Vl(t, s, /* @__PURE__ */ new Set());
    a !== s && r.set(s, a);
  }
  if (r.size)
    for (const n of e.seen.values()) for (const i of [n.schema, n.def]) {
      const s = i && r.get(i.propertyNames);
      s && (i.propertyNames = s);
    }
}
var zy = (e, t, r, n) => {
  const i = r, s = e._zod.def;
  i.type = "object";
  const a = s.keyType, o = Pr(a).patterns;
  if (s.mode === "loose" && o && o.size > 0) {
    const f = zt(s.valueType, t, {
      ...n,
      path: [
        ...n.path,
        "patternProperties",
        "*"
      ]
    });
    i.patternProperties = {};
    for (const d of o) Yn(i.patternProperties, Oh(d).source, f);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      i.propertyNames = zt(s.keyType, t, {
        ...n,
        path: [...n.path, "propertyNames"]
      });
      let f = Kl.get(t);
      f || (f = [], Kl.set(t, f), t.deferred.push(() => Py(t))), f.push(e);
    }
    i.additionalProperties = zt(s.valueType, t, {
      ...n,
      path: [...n.path, "additionalProperties"]
    });
  }
  const c = a._zod.values, u = t.io === "input" && fo(s.valueType) !== void 0;
  if (c && !s.partial && !u) {
    const f = [...c].filter((d) => typeof d == "string" || typeof d == "number");
    f.length > 0 && (i.required = f.map(String));
  }
}, Ny = (e, t, r, n) => {
  const i = e._zod.def, s = zt(i.innerType, t, n), a = t.seen.get(e);
  t.target === "openapi-3.0" ? (a.ref = i.innerType, r.nullable = !0) : r.anyOf = [s, { type: "null" }];
}, Cy = (e, t, r, n) => {
  const i = e._zod.def;
  zt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, Kc = /* @__PURE__ */ Symbol();
function Ph(e, t, r, n, i) {
  let s = !1;
  const a = JSON.stringify(e, (o, c) => typeof c != "bigint" ? c : (s = !0, null));
  return s ? (qn(t, r, n, i, "BigInt defaults cannot be represented in JSON Schema"), Kc) : JSON.parse(a);
}
var Dy = (e, t, r, n) => {
  const i = e._zod.def;
  zt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  const a = Ph(i.defaultValue, e, t, r, n);
  a !== Kc && (r.default = a);
}, Ly = (e, t, r, n) => {
  const i = e._zod.def;
  zt(i.innerType, t, n);
  const s = t.seen.get(e);
  if (s.ref = i.innerType, t.io !== "input") return;
  const a = Ph(i.defaultValue, e, t, r, n);
  a !== Kc && (r._prefault = a);
}, Ry = (e, t, r, n) => {
  const i = e._zod.def;
  zt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  let a;
  try {
    a = i.catchValue(void 0);
  } catch {
    qn(e, t, r, n, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  r.default = a;
}, Fy = (e, t, r, n) => {
  const i = e._zod.def, s = i.in._zod.traits.has("$ZodTransform"), a = t.io === "input" ? s ? i.out : i.in : i.out;
  zt(a, t, n);
  const o = t.seen.get(e);
  o.ref = a;
}, $y = (e, t, r, n) => {
  const i = e._zod.def;
  zt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType, r.readOnly = !0;
}, zh = (e, t, r, n) => {
  const i = e._zod.def;
  zt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, pf = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function za(e, t, r) {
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
var jy = (e, t) => {
  ew.init(e, t), e.name = "ZodError";
  const r = Object.getPrototypeOf(e);
  pf.has(r) || (pf.add(r), za(r, "format", (n) => (i) => nw(n, i)), za(r, "flatten", (n) => (i) => rw(n, i)), za(r, "addIssue", (n) => (i) => {
    n.issues.push(i), n.message = JSON.stringify(n.issues, Bl, 2);
  }), za(r, "addIssues", (n) => (i) => {
    n.issues.push(...i), n.message = JSON.stringify(n.issues, Bl, 2);
  }), Object.defineProperty(r, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, _r = /* @__PURE__ */ W("ZodError", jy, void 0, { Parent: Error }), Hy = /* @__PURE__ */ Hc(_r), By = /* @__PURE__ */ Bc(_r), Wy = /* @__PURE__ */ Wc(_r), Uy = /* @__PURE__ */ Uc(_r), Zy = /* @__PURE__ */ cw(_r), qy = /* @__PURE__ */ uw(_r), Gy = /* @__PURE__ */ fw(_r), Vy = /* @__PURE__ */ dw(_r), Ky = /* @__PURE__ */ hw(_r), Jy = /* @__PURE__ */ pw(_r), Yy = /* @__PURE__ */ vw(_r), Xy = /* @__PURE__ */ mw(_r);
function Qy() {
  Cr.localeError || tn(g_());
}
function Lo() {
  Cr.memoizer || tn({ memoizer: p_() });
}
var St = /* @__PURE__ */ W("ZodType", (e, t) => (Qy(), kt.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    const t = this.def;
    return this.clone(sr(t, { checks: [...t.checks ?? [], ...e.map((r) => typeof r == "function" ? { _zod: {
      check: r,
      def: { check: "custom" },
      onattach: []
    } } : r)] }), { parent: !0 });
  },
  with(...e) {
    return this.check(...e);
  },
  clone(e, t) {
    return Xn(this, e, t);
  },
  brand() {
    return this;
  },
  register(e, t) {
    return e.add(this, t), this;
  },
  refine(e, t) {
    return this.check(Jk(e, t));
  },
  superRefine(e, t) {
    return this.check(Yk(e, t));
  },
  overwrite(e) {
    return this.check(/* @__PURE__ */ ts(e));
  },
  optional() {
    return gf(this);
  },
  exactOptional() {
    return Rk(this);
  },
  nullable() {
    return wf(this);
  },
  nullish() {
    return gf(wf(this));
  },
  nonoptional(e) {
    return Wk(this, e);
  },
  array() {
    return pr(this);
  },
  or(e) {
    return Pk([this, e]);
  },
  and(e) {
    return Nk(this, e);
  },
  transform(e) {
    return bf(this, Lk(e));
  },
  default(e) {
    return jk(this, e);
  },
  prefault(e) {
    return Bk(this, e);
  },
  catch(e) {
    return Zk(this, e);
  },
  pipe(e) {
    return bf(this, e);
  },
  readonly() {
    return Vk(this);
  },
  describe(e) {
    const t = this.clone();
    return Ls.add(t, { description: e }), t;
  },
  meta(...e) {
    if (e.length === 0) return Ls.get(this);
    const t = this.clone();
    return Ls.add(t, e[0]), t;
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
    return Qd(this, "~standard", {
      ...oh(this),
      jsonSchema: {
        input: uo(this, "input"),
        output: uo(this, "output")
      }
    });
  },
  set "~standard"(e) {
    Zn(this, "~standard", e);
  },
  parse: function e(t, r) {
    return Hy(this, t, r, { callee: e });
  },
  parseAsync: async function e(t, r) {
    return await By(this, t, r, { callee: e });
  },
  safeParse(e, t) {
    return Wy(this, e, t);
  },
  async safeParseAsync(e, t) {
    return Uy(this, e, t);
  },
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(e) {
    Zn(this, "spa", e);
  },
  validate(e, t) {
    return aw(this, e, t);
  },
  validateAsync(e, t) {
    return lw(this, e, t);
  },
  encode: function e(t, r) {
    return Zy(this, t, r, { callee: e });
  },
  decode: function e(t, r) {
    return qy(this, t, r, { callee: e });
  },
  encodeAsync: async function e(t, r) {
    return await Gy(this, t, r, { callee: e });
  },
  decodeAsync: async function e(t, r) {
    return await Vy(this, t, r, { callee: e });
  },
  safeEncode(e, t) {
    return Ky(this, e, t);
  },
  safeDecode(e, t) {
    return Jy(this, e, t);
  },
  async safeEncodeAsync(e, t) {
    return Yy(this, e, t);
  },
  async safeDecodeAsync(e, t) {
    return Xy(this, e, t);
  },
  toJSONSchema(e) {
    return py(this, {})(e);
  },
  get description() {
    return Ls.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
}), Nh = /* @__PURE__ */ W("_ZodString", (e, t) => {
  Gc.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => wy(e, r, n, i);
}, /* @__PURE__ */ eh({
  format: (e) => Pr(e).format ?? null,
  minLength: (e) => Pr(e).minimum ?? null,
  maxLength: (e) => Pr(e).maximum ?? null
}, {
  regex(...e) {
    return this.check(/* @__PURE__ */ X_(...e));
  },
  includes(...e) {
    return this.check(/* @__PURE__ */ ty(...e));
  },
  startsWith(...e) {
    return this.check(/* @__PURE__ */ ry(...e));
  },
  endsWith(...e) {
    return this.check(/* @__PURE__ */ ny(...e));
  },
  min(...e) {
    return this.check(/* @__PURE__ */ co(...e));
  },
  max(...e) {
    return this.check(/* @__PURE__ */ bh(...e));
  },
  length(...e) {
    return this.check(/* @__PURE__ */ _h(...e));
  },
  nonempty(...e) {
    return this.check(/* @__PURE__ */ co(1, ...e));
  },
  lowercase(e) {
    return this.check(/* @__PURE__ */ Q_(e));
  },
  uppercase(e) {
    return this.check(/* @__PURE__ */ ey(e));
  },
  trim() {
    return this.check(/* @__PURE__ */ sy());
  },
  normalize(...e) {
    return this.check(/* @__PURE__ */ iy(...e));
  },
  toLowerCase() {
    return this.check(/* @__PURE__ */ ay());
  },
  toUpperCase() {
    return this.check(/* @__PURE__ */ oy());
  },
  slugify() {
    return this.check(/* @__PURE__ */ ly());
  }
})), ek = /* @__PURE__ */ W("ZodString", (e, t) => {
  Gc.init(e, t), Nh.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ y_(sk, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ T_(ok, e));
  },
  jwt(e) {
    return this.check(/* @__PURE__ */ B_(kk, e));
  },
  emoji(e) {
    return this.check(/* @__PURE__ */ I_(lk, e));
  },
  guid(e) {
    return this.check(/* @__PURE__ */ k_(ak, e));
  },
  uuid(e) {
    return this.check(/* @__PURE__ */ S_(Na, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ x_(Na, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ A_(Na, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ E_(Na, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ M_(ck, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ O_(uk, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ P_(fk, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ z_(dk, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ $_(bk, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ j_(_k, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ N_(hk, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ C_(pk, e));
  },
  ipv4(e) {
    return this.check(/* @__PURE__ */ D_(vk, e));
  },
  ipv6(e) {
    return this.check(/* @__PURE__ */ L_(mk, e));
  },
  cidrv4(e) {
    return this.check(/* @__PURE__ */ R_(gk, e));
  },
  cidrv6(e) {
    return this.check(/* @__PURE__ */ F_(wk, e));
  },
  e164(e) {
    return this.check(/* @__PURE__ */ H_(yk, e));
  },
  datetime(e) {
    return this.check(/* @__PURE__ */ W_(tk, e));
  },
  date(e) {
    return this.check(/* @__PURE__ */ U_(rk, e));
  },
  time(e) {
    return this.check(/* @__PURE__ */ Z_(nk, e));
  },
  duration(e) {
    return this.check(/* @__PURE__ */ q_(ik, e));
  }
});
function Re(e) {
  return /* @__PURE__ */ __(ek, e);
}
var xt = /* @__PURE__ */ W("ZodStringFormat", (e, t) => {
  mt.init(e, t), Nh.init(e, t);
}), tk = /* @__PURE__ */ W("ZodISODateTime", (e, t) => {
  Sb.init(e, t), xt.init(e, t);
}), rk = /* @__PURE__ */ W("ZodISODate", (e, t) => {
  xb.init(e, t), xt.init(e, t);
}), nk = /* @__PURE__ */ W("ZodISOTime", (e, t) => {
  Ab.init(e, t), xt.init(e, t);
}), ik = /* @__PURE__ */ W("ZodISODuration", (e, t) => {
  Eb.init(e, t), xt.init(e, t);
}), sk = /* @__PURE__ */ W("ZodEmail", (e, t) => {
  cb.init(e, t), xt.init(e, t);
}), ak = /* @__PURE__ */ W("ZodGUID", (e, t) => {
  ob.init(e, t), xt.init(e, t);
}), Na = /* @__PURE__ */ W("ZodUUID", (e, t) => {
  lb.init(e, t), xt.init(e, t);
}), ok = /* @__PURE__ */ W("ZodURL", (e, t) => {
  vb.init(e, t), xt.init(e, t);
}), lk = /* @__PURE__ */ W("ZodEmoji", (e, t) => {
  mb.init(e, t), xt.init(e, t);
}), ck = /* @__PURE__ */ W("ZodNanoID", (e, t) => {
  gb.init(e, t), xt.init(e, t);
}), uk = /* @__PURE__ */ W("ZodCUID", (e, t) => {
  wb.init(e, t), xt.init(e, t);
}), fk = /* @__PURE__ */ W("ZodCUID2", (e, t) => {
  bb.init(e, t), xt.init(e, t);
}), dk = /* @__PURE__ */ W("ZodULID", (e, t) => {
  _b.init(e, t), xt.init(e, t);
}), hk = /* @__PURE__ */ W("ZodXID", (e, t) => {
  yb.init(e, t), xt.init(e, t);
}), pk = /* @__PURE__ */ W("ZodKSUID", (e, t) => {
  kb.init(e, t), xt.init(e, t);
}), vk = /* @__PURE__ */ W("ZodIPv4", (e, t) => {
  Tb.init(e, t), xt.init(e, t);
}), mk = /* @__PURE__ */ W("ZodIPv6", (e, t) => {
  Mb.init(e, t), xt.init(e, t);
}), gk = /* @__PURE__ */ W("ZodCIDRv4", (e, t) => {
  Ob.init(e, t), xt.init(e, t);
}), wk = /* @__PURE__ */ W("ZodCIDRv6", (e, t) => {
  zb.init(e, t), xt.init(e, t);
}), bk = /* @__PURE__ */ W("ZodBase64", (e, t) => {
  Nb.init(e, t), xt.init(e, t);
}), _k = /* @__PURE__ */ W("ZodBase64URL", (e, t) => {
  Db.init(e, t), xt.init(e, t);
}), yk = /* @__PURE__ */ W("ZodE164", (e, t) => {
  Lb.init(e, t), xt.init(e, t);
}), kk = /* @__PURE__ */ W("ZodJWT", (e, t) => {
  Fb.init(e, t), xt.init(e, t);
}), Ch = /* @__PURE__ */ W("ZodNumber", (e, t) => {
  dh.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => by(e, r, n, i), e.isFinite = !0;
}, /* @__PURE__ */ eh({
  minValue: (e) => {
    const { minimum: t, exclusiveMinimum: r } = Pr(e);
    return Math.max(t ?? Number.NEGATIVE_INFINITY, r ?? Number.NEGATIVE_INFINITY);
  },
  maxValue: (e) => {
    const { maximum: t, exclusiveMaximum: r } = Pr(e);
    return Math.min(t ?? Number.POSITIVE_INFINITY, r ?? Number.POSITIVE_INFINITY);
  },
  isInt: (e) => {
    const { isInt: t, multipleOf: r } = Pr(e);
    return !!t || !!r?.some(Number.isSafeInteger);
  },
  format: (e) => Pr(e).format ?? null
}, {
  gt(e, t) {
    return this.check(/* @__PURE__ */ sf(e, t));
  },
  gte(e, t) {
    return this.check(/* @__PURE__ */ pl(e, t));
  },
  min(e, t) {
    return this.check(/* @__PURE__ */ pl(e, t));
  },
  lt(e, t) {
    return this.check(/* @__PURE__ */ nf(e, t));
  },
  lte(e, t) {
    return this.check(/* @__PURE__ */ hl(e, t));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ hl(e, t));
  },
  int(e) {
    return this.check(vf(e));
  },
  safe(e) {
    return this.check(vf(e));
  },
  positive(e) {
    return this.check(/* @__PURE__ */ sf(0, e));
  },
  nonnegative(e) {
    return this.check(/* @__PURE__ */ pl(0, e));
  },
  negative(e) {
    return this.check(/* @__PURE__ */ nf(0, e));
  },
  nonpositive(e) {
    return this.check(/* @__PURE__ */ hl(0, e));
  },
  multipleOf(e, t) {
    return this.check(/* @__PURE__ */ af(e, t));
  },
  step(e, t) {
    return this.check(/* @__PURE__ */ af(e, t));
  },
  finite() {
    return this;
  }
}));
function zn(e) {
  return /* @__PURE__ */ G_(Ch, e);
}
var Sk = /* @__PURE__ */ W("ZodNumberFormat", (e, t) => {
  $b.init(e, t), Ch.init(e, t);
});
function vf(e) {
  return /* @__PURE__ */ V_(Sk, e);
}
var xk = /* @__PURE__ */ W("ZodBoolean", (e, t) => {
  jb.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => _y(e, r, n, i);
});
function Wr(e) {
  return /* @__PURE__ */ K_(xk, e);
}
var Ak = /* @__PURE__ */ W("ZodUnknown", (e, t) => {
  Hb.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => ky(e, r, n, i);
});
function ho() {
  return /* @__PURE__ */ J_(Ak);
}
var Ek = /* @__PURE__ */ W("ZodNever", (e, t) => {
  Bb.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => yy(e, r, n, i);
});
function Tk(e) {
  return /* @__PURE__ */ Y_(Ek, e);
}
var Ik = /* @__PURE__ */ W("ZodArray", (e, t) => {
  Lo(), Zb.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ty(e, r, n, i), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ co(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ co(1, e));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ bh(e, t));
  },
  length(e, t) {
    return this.check(/* @__PURE__ */ _h(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function pr(e, t) {
  return /* @__PURE__ */ cy(Ik, e, t);
}
var Mk = /* @__PURE__ */ W("ZodObject", (e, t) => {
  Lo(), Vb.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Iy(e, r, n, i), qg(e, "shape", (r) => r._zod.def.shape, !1);
}, {
  keyof() {
    return po(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(sr(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(sr(this._zod.def, { catchall: ho() }));
  },
  loose() {
    return this.clone(sr(this._zod.def, { catchall: ho() }));
  },
  strict() {
    return this.clone(sr(this._zod.def, { catchall: Tk() }));
  },
  strip() {
    return this.clone(sr(this._zod.def, { catchall: void 0 }));
  },
  extend(e) {
    return Dg(this, e);
  },
  safeExtend(e) {
    return Lg(this, e);
  },
  merge(e) {
    return Rg(this, e);
  },
  pick(e) {
    return Ng(this, e);
  },
  omit(e) {
    return Cg(this, e);
  },
  partial(...e) {
    return $u(Dh, this, e[0]);
  },
  exactPartial(...e) {
    return $u(Lh, this, e[0], "exactPartial");
  },
  required(...e) {
    return Fg(Rh, this, e[0]);
  }
});
function Dt(e, t) {
  const r = {
    type: "object",
    shape: e ?? {},
    ...Se(t)
  };
  return new Mk(r);
}
var Ok = /* @__PURE__ */ W("ZodUnion", (e, t) => {
  Kb.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => My(e, r, n, i), e.options = t.options;
});
function Pk(e, t) {
  return new Ok({
    type: "union",
    options: e,
    ...Se(t)
  });
}
var zk = /* @__PURE__ */ W("ZodIntersection", (e, t) => {
  Jb.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Oy(e, r, n, i);
});
function Nk(e, t) {
  return new zk({
    type: "intersection",
    left: e,
    right: t
  });
}
var mf = /* @__PURE__ */ W("ZodRecord", (e, t) => {
  Lo(), Yb.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => zy(e, r, n, i), e.keyType = t.keyType, e.valueType = t.valueType;
});
function Ro(e, t, r) {
  return !t || !t._zod ? new mf({
    type: "record",
    keyType: Re(),
    valueType: e,
    ...Se(t)
  }) : new mf({
    type: "record",
    keyType: e,
    valueType: t,
    ...Se(r)
  });
}
var Jl = /* @__PURE__ */ W("ZodEnum", (e, t) => {
  Xb.init(e, t), St.init(e, t), e._zod.processJSONSchema = (n, i, s) => Sy(e, n, i, s), e.enum = t.entries, e.options = [...e._zod.values];
  const r = new Set(Object.keys(t.entries));
  e.extract = (n, i) => {
    const s = {};
    for (const a of n) if (r.has(a)) s[a] = t.entries[a];
    else throw new Error(`Key ${a} not found in enum`);
    return new Jl({
      ...t,
      checks: [],
      ...Se(i),
      entries: s
    });
  }, e.exclude = (n, i) => {
    const s = { ...t.entries };
    for (const a of n) if (r.has(a)) delete s[a];
    else throw new Error(`Key ${a} not found in enum`);
    return new Jl({
      ...t,
      checks: [],
      ...Se(i),
      entries: s
    });
  };
});
function po(e, t) {
  const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
  return new Jl({
    type: "enum",
    entries: r,
    ...Se(t)
  });
}
var Ck = /* @__PURE__ */ W("ZodLiteral", (e, t) => {
  Qb.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => xy(e, r, n, i), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
    if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
    return t.values[0];
  } });
});
function Yl(e, t) {
  return new Ck({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...Se(t)
  });
}
var Dk = /* @__PURE__ */ W("ZodTransform", (e, t) => {
  Lo(), e_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ey(e, r, n, i), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new th(e.constructor.name);
    r.addIssue = (s) => {
      if (typeof s == "string") r.issues.push(sa(s, r.value, t));
      else {
        const a = s;
        a.fatal && (a.continue = !1), a.code ?? (a.code = "custom"), "input" in a || (a.input = r.value), a.inst ?? (a.inst = e), r.issues.push(sa(a));
      }
    };
    const i = t.transform(r.value, r);
    return i instanceof Promise ? i.then((s) => (r.value = s, r)) : (r.value = i, r);
  };
});
function Lk(e) {
  return new Dk({
    type: "transform",
    transform: e
  });
}
var Dh = /* @__PURE__ */ W("ZodOptional", (e, t) => {
  vh.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => zh(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function gf(e) {
  return new Dh({
    type: "optional",
    innerType: e
  });
}
var Lh = /* @__PURE__ */ W("ZodExactOptional", (e, t) => {
  t_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => zh(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Rk(e) {
  return new Lh({
    type: "optional",
    innerType: e
  });
}
var Fk = /* @__PURE__ */ W("ZodNullable", (e, t) => {
  r_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ny(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function wf(e) {
  return new Fk({
    type: "nullable",
    innerType: e
  });
}
var $k = /* @__PURE__ */ W("ZodDefault", (e, t) => {
  n_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Dy(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function jk(e, t) {
  return new $k({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Kd(t);
    }
  });
}
var Hk = /* @__PURE__ */ W("ZodPrefault", (e, t) => {
  i_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ly(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Bk(e, t) {
  return new Hk({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Kd(t);
    }
  });
}
var Rh = /* @__PURE__ */ W("ZodNonOptional", (e, t) => {
  s_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Cy(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Wk(e, t) {
  return new Rh({
    type: "nonoptional",
    innerType: e,
    ...Se(t)
  });
}
var Uk = /* @__PURE__ */ W("ZodCatch", (e, t) => {
  a_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ry(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function Zk(e, t) {
  return new Uk({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : Vg(t)
  });
}
var qk = /* @__PURE__ */ W("ZodPipe", (e, t) => {
  o_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Fy(e, r, n, i), e.in = t.in, e.out = t.out;
});
function bf(e, t) {
  return new qk({
    type: "pipe",
    in: e,
    out: t
  });
}
var Gk = /* @__PURE__ */ W("ZodReadonly", (e, t) => {
  l_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => $y(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Vk(e) {
  return new Gk({
    type: "readonly",
    innerType: e
  });
}
var Kk = /* @__PURE__ */ W("ZodCustom", (e, t) => {
  c_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ay(e, r, n, i);
});
function Jk(e, t = {}) {
  return /* @__PURE__ */ uy(Kk, e, t);
}
function Yk(e, t) {
  return /* @__PURE__ */ fy(e, t);
}
var Xk = [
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
], Qk = [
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
], e0 = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
], t0 = [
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
function Xl(e) {
  return Qk.find((t) => t.id === e) || null;
}
function Fh(e) {
  if (!e || e.length > 1024 || e.startsWith("/") || e.endsWith("/") || /[\u0000-\u001f\u007f\\]/.test(e) || /^[A-Za-z]:/.test(e)) return !1;
  for (const t of e.split("/"))
    if (!t || t === "." || t === ".." || new TextEncoder().encode(t).length > 255) return !1;
  return !0;
}
var hn = Re().refine((e) => Fh(e), { message: "Path must be a safe relative package path." }).refine((e) => e.startsWith("app/"), { message: "Application paths must be under app/." }), $h = Dt({
  html: hn.optional(),
  module: hn.optional(),
  worker: hn.optional(),
  variant: Ro(Re().min(1).max(64), Dt({
    html: hn.optional(),
    module: hn.optional()
  })).optional()
}).refine((e) => !!(e.html || e.module || e.worker || e.variant && Object.keys(e.variant).length), { message: "Entry must define html, module, worker or at least one variant." }), r0 = Dt({
  format: Yl("hmng"),
  formatVersion: zn().int().min(1),
  id: Re().regex(/^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/, "Invalid application id.").min(3).max(128),
  name: Re().min(1).max(60),
  version: Re().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, "Invalid semantic version."),
  description: Re().max(200).optional(),
  author: Re().max(80).optional(),
  license: Re().max(40).optional(),
  homepage: Re().url().optional(),
  icon: hn.optional(),
  category: po(e0).optional(),
  createdAt: Re().optional(),
  entry: $h,
  runtimes: pr(Re().min(1).max(48)).min(1),
  requiredRuntimes: pr(Re().min(1).max(48)).optional(),
  window: Dt({
    width: zn().int().min(160).max(8192).optional(),
    height: zn().int().min(160).max(8192).optional(),
    minWidth: zn().int().min(120).max(8192).optional(),
    minHeight: zn().int().min(120).max(8192).optional(),
    resizable: Wr().optional()
  }).optional(),
  permissions: pr(po(Xk)).default([]),
  network: Dt({ allowedHosts: pr(Re().min(1).max(253)).max(64).optional() }).optional(),
  capabilities: Dt({ wasm: Dt({
    gc: Wr().optional(),
    simd: Wr().optional(),
    threads: Wr().optional(),
    exceptions: Wr().optional(),
    componentModel: Wr().optional()
  }).optional() }).optional(),
  compatibility: Dt({ minRuntime: Re().optional() }).optional(),
  imports: Ro(Re().min(1).max(120), Re().min(1).max(120)).optional(),
  dependencies: pr(Dt({
    name: Re().min(1).max(120),
    version: Re().max(60).optional(),
    shared: Wr().optional(),
    bundled: Wr().optional()
  })).optional(),
  source: Dt({
    languages: pr(Re()).optional(),
    adapters: pr(Re()).optional()
  }).optional(),
  build: Dt({
    compiler: Re().optional(),
    compilerVersion: Re().optional(),
    builtAt: Re().optional()
  }).optional(),
  signature: Dt({ path: hn.or(Yl("META-INF/signature.json")).optional() }).optional(),
  update: Dt({
    feed: Re().optional(),
    channel: Re().optional()
  }).optional()
}).catchall(ho()), n0 = Dt({
  id: Re().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/, "Invalid module id."),
  type: po(t0),
  path: hn,
  language: Re().max(40).optional(),
  entry: Wr().optional(),
  dependencies: pr(Re().min(1).max(120)).optional(),
  features: Ro(Re(), Wr()).optional(),
  integrity: Re().regex(/^sha256-[0-9a-f]{64}$/).optional()
}).catchall(ho()), i0 = Dt({
  path: hn,
  mediaType: Re().min(1).max(120),
  size: zn().int().min(0).optional()
}), s0 = Dt({
  format: zn().int().min(1),
  entry: $h,
  modules: pr(n0).default([]),
  assets: pr(i0).default([]),
  packages: pr(Re().min(1)).default([])
}), a0 = Dt({
  algorithm: Yl("sha256"),
  files: Ro(Re(), Dt({
    size: zn().int().min(0),
    sha256: Re().regex(/^[0-9a-f]{64}$/)
  }))
});
function o0(e) {
  const t = r0.safeParse(e);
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
  return Za(r.entry).length || n.push("entry: no entry path found."), r.icon && !r.icon.startsWith("app/") && n.push("icon: must be under app/."), r.signature?.path && !r.signature.path.startsWith("META-INF/") && n.push("signature.path: must be under META-INF/."), {
    ok: n.length === 0,
    manifest: n.length ? void 0 : r,
    errors: n
  };
}
function Za(e) {
  const t = [];
  if (e.html && t.push(e.html), e.module && t.push(e.module), e.worker && t.push(e.worker), e.variant) for (const r of Object.values(e.variant))
    r.html && t.push(r.html), r.module && t.push(r.module);
  return Array.from(new Set(t));
}
function Fo(e) {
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
function l0(e) {
  const t = e.toLowerCase();
  if (/^(text\/|application\/(json|xml|javascript|x-javascript))/.test(t)) return !0;
  if (t.includes("/")) return t === "image/svg+xml";
  const r = Fo(t);
  return /^(text\/|application\/(json|xml|javascript))/.test(r) || r === "image/svg+xml";
}
var c0 = new TextEncoder(), u0 = new TextDecoder("utf-8", { fatal: !1 });
function _f(e) {
  return c0.encode(e);
}
function Or(e) {
  return u0.decode(e);
}
function f0(e) {
  let t = "";
  for (let r = 0; r < e.length; r++) t += e[r].toString(16).padStart(2, "0");
  return t;
}
function aa(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode.apply(null, Array.from(e.subarray(n, n + 32768)));
  return btoa(t);
}
function vo(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++) r[n] = t.charCodeAt(n);
  return r;
}
var EA = (() => {
  const e = /* @__PURE__ */ new Uint32Array(256);
  for (let t = 0; t < 256; t++) {
    let r = t;
    for (let n = 0; n < 8; n++) r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
    e[t] = r >>> 0;
  }
  return e;
})();
async function yf(e) {
  const t = globalThis.crypto?.subtle;
  if (!t) throw new te("HMNG_INTEGRITY", "SHA-256 is not available in this environment.");
  const r = new Uint8Array(e.byteLength);
  r.set(e);
  const n = await t.digest("SHA-256", r.buffer);
  return f0(new Uint8Array(n));
}
function d0(e, t = "path") {
  if (!Fh(e)) throw new te("HMNG_UNSAFE_PATH", `Unsafe ${t}: "${e}".`);
}
function kf(e) {
  const t = [];
  for (const r of e.replace(/\\/g, "/").split("/"))
    if (!(!r || r === "."))
      if (r === "..") {
        if (!t.length) return "";
        t.pop();
      } else t.push(r);
  return t.join("/");
}
function jh(e, t) {
  if (t.startsWith("/")) return kf("app/" + t.replace(/^\/+/, ""));
  const r = e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "";
  return kf(r ? `${r}/${t}` : t);
}
function Sf(e) {
  return String(e).replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
function h0(e, t) {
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
var ar = Uint8Array, $i = Uint16Array, p0 = Int32Array, Hh = new ar([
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
]), Bh = new ar([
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
]), v0 = new ar([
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
]), Wh = function(e, t) {
  for (var r = new $i(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
  for (var i = new p0(r[30]), n = 1; n < 30; ++n) for (var s = r[n]; s < r[n + 1]; ++s) i[s] = s - r[n] << 5 | n;
  return {
    b: r,
    r: i
  };
}, Uh = Wh(Hh, 2), Zh = Uh.b, m0 = Uh.r;
Zh[28] = 258, m0[258] = 28;
var qh = Wh(Bh, 0), g0 = qh.b, TA = qh.r, Ql = new $i(32768);
for (var ht = 0; ht < 32768; ++ht) {
  var Tn = (ht & 43690) >> 1 | (ht & 21845) << 1;
  Tn = (Tn & 52428) >> 2 | (Tn & 13107) << 2, Tn = (Tn & 61680) >> 4 | (Tn & 3855) << 4, Ql[ht] = ((Tn & 65280) >> 8 | (Tn & 255) << 8) >> 1;
}
var qs = (function(e, t, r) {
  for (var n = e.length, i = 0, s = new $i(t); i < n; ++i) e[i] && ++s[e[i] - 1];
  var a = new $i(t);
  for (i = 1; i < t; ++i) a[i] = a[i - 1] + s[i - 1] << 1;
  var o;
  if (r) {
    o = new $i(1 << t);
    var c = 15 - t;
    for (i = 0; i < n; ++i) if (e[i])
      for (var u = i << 4 | e[i], f = t - e[i], d = a[e[i] - 1]++ << f, h = d | (1 << f) - 1; d <= h; ++d) o[Ql[d] >> c] = u;
  } else
    for (o = new $i(n), i = 0; i < n; ++i) e[i] && (o[i] = Ql[a[e[i] - 1]++] >> 15 - e[i]);
  return o;
}), da = new ar(288);
for (var ht = 0; ht < 144; ++ht) da[ht] = 8;
for (var ht = 144; ht < 256; ++ht) da[ht] = 9;
for (var ht = 256; ht < 280; ++ht) da[ht] = 7;
for (var ht = 280; ht < 288; ++ht) da[ht] = 8;
var Gh = new ar(32);
for (var ht = 0; ht < 32; ++ht) Gh[ht] = 5;
var w0 = /* @__PURE__ */ qs(da, 9, 1), b0 = /* @__PURE__ */ qs(Gh, 5, 1), vl = function(e) {
  for (var t = e[0], r = 1; r < e.length; ++r) e[r] > t && (t = e[r]);
  return t;
}, Er = function(e, t, r) {
  var n = t / 8 | 0;
  return (e[n] | e[n + 1] << 8) >> (t & 7) & r;
}, ml = function(e, t) {
  var r = t / 8 | 0;
  return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (t & 7);
}, _0 = function(e) {
  return (e + 7) / 8 | 0;
}, Jc = function(e, t, r) {
  return (t == null || t < 0) && (t = 0), (r == null || r > e.length) && (r = e.length), new ar(e.subarray(t, r));
}, y0 = [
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
], nr = function(e, t, r) {
  var n = new Error(t || y0[e]);
  if (n.code = e, Error.captureStackTrace && Error.captureStackTrace(n, nr), !r) throw n;
  return n;
}, k0 = function(e, t, r, n) {
  var i = e.length, s = n ? n.length : 0, a = i * 8, o = !r, c = t.i, u = o || c != 2, f = t.f || 0, d = t.p || 0, h = t.b || 0, p = t.l, m = t.d, g = t.m, v = t.n;
  if (!i || f && !p) return o ? new ar(0) : r.subarray(0, t.b || 0);
  o && (r = new ar(i * 3));
  var b = function(Qe) {
    var Ue = r.length;
    if (Qe > Ue) {
      var et = new ar(Math.max(Ue * 2, Qe));
      et.set(r), r = et;
    }
  };
  do {
    if (!p) {
      f = Er(e, d, 1);
      var E = Er(e, d + 1, 3);
      if (d += 3, E)
        if (E == 1) p = w0, m = b0, g = 9, v = 5;
        else if (E == 2) {
          var T = Er(e, d, 31) + 257, S = Er(e, d + 10, 15) + 4, j = T + Er(e, d + 5, 31) + 1;
          d += 14;
          for (var F = new ar(j), H = new ar(19), q = 0; q < S; ++q) H[v0[q]] = Er(e, d + q * 3, 7);
          d += S * 3;
          for (var he = vl(H), ie = (1 << he) - 1, C = qs(H, he, 1), q = 0; q < j; ) {
            var oe = C[Er(e, d, ie)];
            d += oe & 15;
            var _ = oe >> 4;
            if (_ < 16) F[q++] = _;
            else {
              var le = 0, be = 0;
              for (_ == 16 ? (be = 3 + Er(e, d, 3), d += 2, le = F[q - 1]) : _ == 17 ? (be = 3 + Er(e, d, 7), d += 3) : _ == 18 && (be = 11 + Er(e, d, 127), d += 7); be--; ) F[q++] = le;
            }
          }
          var ce = F.subarray(0, T), X = F.subarray(T);
          g = vl(ce), v = vl(X), p = qs(ce, g, 1), m = qs(X, v, 1);
        } else nr(1);
      else {
        var _ = _0(d) + 4, I = e[_ - 4] | e[_ - 3] << 8, x = _ + I;
        if (x > i) {
          c && nr(0);
          break;
        }
        u && b(h + I), r.set(e.subarray(_, Math.min(x, _ + r.length - h)), h), t.b = h += I, t.p = d = x * 8, t.f = f;
        continue;
      }
      if (d > a) {
        c && nr(0);
        break;
      }
    }
    u && b(h + 131072);
    for (var Q = (1 << g) - 1, xe = (1 << v) - 1, ee = d; ; ee = d) {
      var le = p[ml(e, d) & Q], re = le >> 4;
      if (d += le & 15, d > a) {
        c && nr(0);
        break;
      }
      if (le || nr(2), re < 256) r[h++] = re;
      else if (re == 256) {
        ee = d, p = null;
        break;
      } else {
        var Ce = re - 254;
        if (re > 264) {
          var q = re - 257, fe = Hh[q];
          Ce = Er(e, d, (1 << fe) - 1) + Zh[q], d += fe;
        }
        var Te = m[ml(e, d) & xe], Pe = Te >> 4;
        Te || nr(3), d += Te & 15;
        var X = g0[Pe];
        if (Pe > 3) {
          var fe = Bh[Pe];
          X += ml(e, d) & (1 << fe) - 1, d += fe;
        }
        if (d > a) {
          c && nr(0);
          break;
        }
        u && b(h + 131072);
        var Fe = h + Ce;
        if (h < X) {
          var ve = s - X, Ie = Math.min(X, Fe);
          for (ve + h < 0 && nr(3); h < Ie; ++h) r[h] = n[ve + h];
        }
        for (; h < Fe; ++h) r[h] = r[h - X];
      }
    }
    t.l = p, t.p = ee, t.b = h, t.f = f, p && (f = 1, t.m = g, t.d = m, t.n = v);
  } while (!f && (u || h < r.length));
  return h != r.length && o ? Jc(r, 0, h) : r.subarray(0, h);
}, S0 = /* @__PURE__ */ new ar(0), Gr = function(e, t) {
  return e[t] | e[t + 1] << 8;
}, mr = function(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, Gs = function(e, t) {
  return mr(e, t) + mr(e, t + 4) * 4294967296;
};
function x0(e, t) {
  return k0(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var ec = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), A0 = 0;
try {
  ec.decode(S0, { stream: !0 }), A0 = 1;
} catch {
}
var E0 = function(e) {
  for (var t = "", r = 0; ; ) {
    var n = e[r++], i = (n > 127) + (n > 223) + (n > 239);
    if (r + i > e.length) return {
      s: t,
      r: Jc(e, r - 1)
    };
    i ? i == 3 ? (n = ((n & 15) << 18 | (e[r++] & 63) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) - 65536, t += String.fromCharCode(55296 | n >> 10, 56320 | n & 1023)) : i & 1 ? t += String.fromCharCode((n & 31) << 6 | e[r++] & 63) : t += String.fromCharCode((n & 15) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) : t += String.fromCharCode(n);
  }
};
function xf(e, t) {
  if (t) {
    for (var r = "", n = 0; n < e.length; n += 16384) r += String.fromCharCode.apply(null, e.subarray(n, n + 16384));
    return r;
  } else {
    if (ec) return ec.decode(e);
    var i = E0(e), s = i.s, r = i.r;
    return r.length && nr(8), s;
  }
}
var T0 = function(e, t) {
  return t + 30 + Gr(e, t + 26) + Gr(e, t + 28);
}, I0 = function(e, t, r) {
  return t ? xf(e) : r ? r(e) : xf(e, !0);
}, M0 = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
}, O0 = function(e, t, r) {
  var n = Gr(e, t + 28), i = Gr(e, t + 30), s = I0(e.subarray(t + 46, t + 46 + n), Gr(e, t + 8) & 2048, r), a = t + 46 + n, o = P0(e, a, i, mr(e, t + 20), mr(e, t + 24), mr(e, t + 42)), c = o[0], u = o[1], f = o[2];
  return [
    Gr(e, t + 10),
    M0(mr(e, t + 12)),
    c,
    u,
    s,
    a + i + Gr(e, t + 32),
    mr(e, t + 38),
    f
  ];
}, P0 = function(e, t, r, n, i, s) {
  var a = n == 4294967295, o = i == 4294967295, c = s == 4294967295, u = t + r;
  if (a + o + c) {
    for (; t + 4 < u; t += 4 + Gr(e, t + 2)) if (Gr(e, t) == 1) return [
      a ? Gs(e, t + 4 + 8 * o) : n,
      o ? Gs(e, t + 4) : i,
      c ? Gs(e, t + 4 + 8 * (o + a)) : s,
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
function z0(e, t) {
  for (var r = /* @__PURE__ */ Object.create(null), n = e.length, i = n - 22; mr(e, i) != 101010256; --i) (i < 0 || n - i > 65558) && nr(13);
  var s = Gr(e, i + 8), a = mr(e, i + 16);
  if (mr(e, i - 20) == 117853008) {
    var o = Gs(e, i - 12);
    mr(e, o) == 101075792 && (s = mr(e, o + 32), a = Gs(e, o + 48));
  }
  if (!s) return r;
  for (var c = t && t.filter, u = t && t.filenameDecoder, f = 0; f < s; ++f) {
    var d = O0(e, a, u), h = d[0], p = d[1], m = d[2], g = d[3], v = d[4], b = d[5], E = d[6], _ = T0(e, d[7]);
    a = b, (a > n || _ + m > n || h == 8 && g > m * 1032) && nr(13), (!c || c({
      name: v,
      compression: h,
      mtime: p,
      attrs: E,
      size: m,
      originalSize: g
    })) && (h ? h == 8 ? r[v] = x0(e.subarray(_, _ + m), { out: new ar(g) }) : nr(14, "unknown compression type " + h) : r[v] = Jc(e, _, _ + m));
  }
  return r;
}
var Yc = {
  maxEntries: 4096,
  maxFileSize: 134217728,
  maxTotalSize: 402653184,
  maxRatio: 200,
  maxPackageSize: 536870912,
  maxManifestSize: 2097152
}, N0 = 101010256, C0 = 33639248, D0 = 67324752;
function qt(e, t) {
  return e.getUint16(t, !0);
}
function In(e, t) {
  return e.getUint32(t, !0);
}
function L0(e, t = Yc) {
  if (!(e instanceof Uint8Array)) throw new te("HMNG_BAD_ZIP", "The package is not a byte buffer.");
  if (e.length < 22) throw new te("HMNG_BAD_ZIP", "The file is too small to be an HMNG package.");
  if (e.length > t.maxPackageSize) throw new te("HMNG_TOO_LARGE", `The package is ${(e.length / 1048576).toFixed(1)} MB; the limit is ${Math.round(t.maxPackageSize / 1048576)} MB.`);
  const r = new DataView(e.buffer, e.byteOffset, e.byteLength), n = Math.max(0, e.length - 65557);
  let i = -1;
  for (let b = e.length - 22; b >= n; b--) if (r.getUint32(b, !0) === N0) {
    const E = qt(r, b + 20);
    if (b + 22 + E === e.length) {
      i = b;
      break;
    }
  }
  if (i < 0) throw new te("HMNG_BAD_ZIP", "The file is not a ZIP-compatible HMNG package.");
  const s = qt(r, i + 4), a = qt(r, i + 6), o = qt(r, i + 8), c = qt(r, i + 10), u = In(r, i + 12), f = In(r, i + 16);
  if (s !== 0 || a !== 0 || o !== c) throw new te("HMNG_BAD_ZIP", "Multi-disk archives are not supported.");
  if (c === 65535 || f === 4294967295 || u === 4294967295) throw new te("HMNG_BAD_ZIP", "ZIP64 archives are not supported. Rebuild the package without ZIP64.");
  if (c > t.maxEntries) throw new te("HMNG_TOO_LARGE", `The package has ${c} entries; the limit is ${t.maxEntries}.`);
  if (f + u > i) throw new te("HMNG_BAD_ZIP", "The ZIP central directory is outside the file.");
  const d = [], h = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let m = f, g = 0;
  const v = new TextDecoder("utf-8", { fatal: !0 });
  for (let b = 0; b < c; b++) {
    if (m + 46 > e.length || In(r, m) !== C0) throw new te("HMNG_BAD_ZIP", "The ZIP central directory is damaged.");
    const E = qt(r, m + 8), _ = qt(r, m + 10), I = In(r, m + 16), x = In(r, m + 20), T = In(r, m + 24), S = qt(r, m + 28), j = qt(r, m + 30), F = qt(r, m + 32), H = In(r, m + 42);
    if (m + 46 + S + j + F > e.length) throw new te("HMNG_BAD_ZIP", "The ZIP central directory entry is truncated.");
    let q;
    try {
      q = v.decode(e.subarray(m + 46, m + 46 + S));
    } catch {
      throw new te("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (E & 1) throw new te("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${q}".`);
    if (_ !== 0 && _ !== 8) throw new te("HMNG_UNSUPPORTED_METHOD", `Unsupported compression method ${_} for "${q}".`);
    if (x === 4294967295 || T === 4294967295 || H === 4294967295) throw new te("HMNG_BAD_ZIP", "ZIP64 entries are not supported.");
    if (d0(q, "archive entry path"), h.has(q)) throw new te("HMNG_DUPLICATE_ENTRY", `Duplicate archive entry: "${q}".`);
    const he = q.toLowerCase();
    if (p.has(he)) throw new te("HMNG_DUPLICATE_ENTRY", `Archive entries differ only by case: "${q}".`);
    if (h.add(q), p.add(he), T > t.maxFileSize) throw new te("HMNG_TOO_LARGE", `Entry "${q}" is too large (${T} bytes).`);
    if (x > e.length) throw new te("HMNG_BAD_ZIP", `Entry "${q}" has an invalid compressed size.`);
    if (_ !== 0 && T > 0) {
      const ce = T / Math.max(x, 1);
      if (ce > t.maxRatio) throw new te("HMNG_TOO_LARGE", `Entry "${q}" exceeds the maximum compression ratio (${Math.round(ce)}:1).`);
    }
    if (g += T, g > t.maxTotalSize) throw new te("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
    if (H + 30 > e.length || In(r, H) !== D0) throw new te("HMNG_BAD_ZIP", `The local header for "${q}" is damaged.`);
    const ie = qt(r, H + 6), C = qt(r, H + 8), oe = qt(r, H + 26), le = qt(r, H + 28);
    if (ie & 1) throw new te("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${q}".`);
    if (C !== _) throw new te("HMNG_BAD_ZIP", `Compression method mismatch for "${q}".`);
    if (H + 30 + oe + le > e.length) throw new te("HMNG_BAD_ZIP", `The local header for "${q}" is truncated.`);
    let be;
    try {
      be = v.decode(e.subarray(H + 30, H + 30 + oe));
    } catch {
      throw new te("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (be !== q) throw new te("HMNG_BAD_ZIP", `Local and central entry names differ for "${q}".`);
    if (H + 30 + oe + le + x > e.length) throw new te("HMNG_BAD_ZIP", `Entry "${q}" data extends past the end of the file.`);
    d.push({
      name: q,
      flags: E,
      method: _,
      crc32: I,
      compressedSize: x,
      uncompressedSize: T,
      localHeaderOffset: H
    }), m += 46 + S + j + F;
  }
  return {
    entries: d,
    totalUncompressed: g
  };
}
function R0(e, t, r = Yc) {
  let n;
  try {
    n = z0(e);
  } catch (s) {
    throw new te("HMNG_BAD_ZIP", `The package could not be decompressed: ${s instanceof Error ? s.message : String(s)}`);
  }
  if (Object.keys(n).length !== t.entries.length) throw new te("HMNG_BAD_ZIP", "The archive entry count changed while reading.");
  let i = 0;
  for (const s of t.entries) {
    const a = n[s.name];
    if (!(a instanceof Uint8Array)) throw new te("HMNG_BAD_ZIP", `Entry "${s.name}" is missing after extraction.`);
    if (a.byteLength !== s.uncompressedSize) throw new te("HMNG_BAD_ZIP", `Entry "${s.name}" has an unexpected size.`);
    if (i += a.byteLength, i > r.maxTotalSize) throw new te("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
  }
  return n;
}
var F0 = /^(mimetype|hmng\.json|integrity\.json|index\/.*|META-INF\/.*|app\/.*)$/;
function mo(e) {
  if (Array.isArray(e)) return e.map(mo);
  if (e && typeof e == "object") {
    const t = {};
    for (const r of Object.keys(e).sort()) {
      const n = e[r];
      n !== void 0 && (t[r] = mo(n));
    }
    return t;
  }
  return e;
}
function $0(e, t) {
  return JSON.stringify(mo(e)) === JSON.stringify(mo(t));
}
async function wi(e, t = {}) {
  const r = {
    ...Yc,
    ...t.limits || {}
  }, n = L0(e, r), i = n.entries.map((C) => C.name);
  if (i[0] !== "mimetype") throw new te("HMNG_BAD_MIMETYPE", 'The first archive entry must be "mimetype".');
  if (n.entries[0].method !== 0) throw new te("HMNG_BAD_MIMETYPE", 'The "mimetype" entry must be stored without compression.');
  for (const C of i) if (!F0.test(C)) throw new te("HMNG_UNKNOWN_ENTRY", `Unknown top-level entry in package: "${C}".`);
  if (!i.includes("hmng.json")) throw new te("HMNG_MISSING_ENTRY", 'The package is missing "hmng.json".');
  if (!i.includes("index/modules.json")) throw new te("HMNG_MISSING_ENTRY", 'The package is missing "index/modules.json".');
  if (!i.includes("integrity.json")) throw new te("HMNG_MISSING_ENTRY", 'The package is missing "integrity.json".');
  const s = R0(e, n, r), a = s.mimetype;
  if (Or(a) !== "application/x-hummingos-package") throw new te("HMNG_BAD_MIMETYPE", 'The "mimetype" entry does not match the HMNG media type.');
  const o = s["hmng.json"];
  if (o.byteLength > r.maxManifestSize) throw new te("HMNG_TOO_LARGE", "The manifest is larger than the allowed limit.");
  let c;
  try {
    c = JSON.parse(Or(o));
  } catch (C) {
    throw new te("HMNG_MANIFEST_INVALID", `"hmng.json" is not valid JSON: ${C instanceof Error ? C.message : String(C)}`);
  }
  if (!c || typeof c != "object" || Array.isArray(c)) throw new te("HMNG_MANIFEST_INVALID", "The manifest must be a JSON object.");
  const u = Number(c.formatVersion);
  if (Number.isFinite(u) && u > 1) throw new te("HMNG_UNSUPPORTED_VERSION", `Unsupported HMNG format version ${u}. This runtime supports version 1.`);
  const f = o0(c);
  if (!f.ok || !f.manifest) throw new te("HMNG_MANIFEST_INVALID", `The manifest is not valid: ${f.errors.join("; ")}`);
  const d = f.manifest;
  for (const C of Za(d.entry)) if (!s[C]) throw new te("HMNG_MISSING_ENTRY", `The entry file is missing: "${C}".`);
  if (d.icon && !s[d.icon]) throw new te("HMNG_MISSING_ENTRY", `The icon file is missing: "${d.icon}".`);
  const h = s["index/modules.json"];
  let p;
  try {
    p = JSON.parse(Or(h));
  } catch (C) {
    throw new te("HMNG_INDEX_INVALID", `"index/modules.json" is not valid JSON: ${C instanceof Error ? C.message : String(C)}`);
  }
  const m = s0.safeParse(p);
  if (!m.success) throw new te("HMNG_INDEX_INVALID", `The module index is not valid: ${m.error.issues.map((C) => C.message).join("; ")}`);
  const g = m.data;
  if (!$0(g.entry, d.entry)) throw new te("HMNG_INDEX_INVALID", "The module index entry does not match the manifest entry.");
  const v = /* @__PURE__ */ new Set();
  for (const C of g.modules) {
    if (v.has(C.id)) throw new te("HMNG_INDEX_INVALID", `Duplicate module id in the index: "${C.id}".`);
    if (v.add(C.id), !s[C.path]) throw new te("HMNG_INDEX_INVALID", `Index module file is missing: "${C.path}".`);
  }
  for (const C of g.assets) if (!s[C.path]) throw new te("HMNG_INDEX_INVALID", `Index asset file is missing: "${C.path}".`);
  const b = new Set(Za(g.entry));
  for (const C of Za(d.entry)) if (!b.has(C)) throw new te("HMNG_INDEX_INVALID", `The index does not list the entry file "${C}".`);
  const E = new Set(g.packages);
  for (const C of Object.keys(d.imports || {})) if (!E.has(C)) throw new te("HMNG_INDEX_INVALID", `The index packages list must include "${C}".`);
  const _ = s["integrity.json"];
  let I;
  try {
    I = JSON.parse(Or(_));
  } catch (C) {
    throw new te("HMNG_INTEGRITY", `"integrity.json" is not valid JSON: ${C instanceof Error ? C.message : String(C)}`);
  }
  const x = a0.safeParse(I);
  if (!x.success) throw new te("HMNG_INTEGRITY", "The integrity record is not valid.");
  const T = x.data, S = i.filter((C) => C !== "mimetype" && C !== "integrity.json" && !C.startsWith("META-INF/"));
  for (const C of S) {
    const oe = T.files[C];
    if (!oe) throw new te("HMNG_INTEGRITY", `No integrity record for "${C}".`);
    const le = s[C];
    if (oe.size !== le.byteLength) throw new te("HMNG_INTEGRITY", `Size mismatch for "${C}".`);
    if (await yf(le) !== oe.sha256) throw new te("HMNG_INTEGRITY", `Checksum mismatch for "${C}". The package is corrupted or was changed.`);
  }
  for (const C of Object.keys(T.files)) if (!S.includes(C)) throw new te("HMNG_INTEGRITY", `The integrity record lists an unexpected file "${C}".`);
  const j = await yf(_), F = [];
  let H = !1, q = null, he, ie;
  if (d.signature) {
    H = !0;
    const C = d.signature.path || "META-INF/signature.json", oe = s[C];
    if (!oe) throw new te("HMNG_SIGNATURE_INVALID", `The signature file "${C}" is missing.`);
    let le;
    try {
      le = JSON.parse(Or(oe));
    } catch {
      throw new te("HMNG_SIGNATURE_INVALID", "The signature file is not valid JSON.");
    }
    if (le.algorithm !== "Ed25519") throw new te("HMNG_SIGNATURE_INVALID", `Unsupported signature algorithm "${String(le.algorithm)}".`);
    if (!le.publicKey || !le.signature) throw new te("HMNG_SIGNATURE_INVALID", "The signature record is incomplete.");
    if (he = typeof le.publisher == "string" ? le.publisher : void 0, ie = typeof le.keyId == "string" ? le.keyId : void 0, t.verifySignature !== !1) {
      const be = globalThis.crypto?.subtle;
      let ce = null;
      try {
        if (!be) throw new Error("WebCrypto is not available.");
        const X = vo(le.publicKey), Q = vo(le.signature), xe = await be.importKey("raw", X, { name: "Ed25519" }, !1, ["verify"]);
        ce = await be.verify("Ed25519", xe, Q, _);
      } catch (X) {
        const Q = X instanceof Error ? X.message : String(X);
        if (/not supported|unsupported|NotSupported|unrecognized|invalid algorithm|unknown/i.test(Q) || !be)
          ce = null, F.push("Ed25519 signature verification is not supported by this browser. The package is signed but its publisher could not be verified here.");
        else throw new te("HMNG_SIGNATURE_INVALID", `The package signature is not valid: ${Q}`);
      }
      if (ce === !1) throw new te("HMNG_SIGNATURE_INVALID", "The package signature is not valid.");
      q = ce;
    }
  }
  return {
    manifest: d,
    files: s,
    moduleIndex: g,
    integrity: T,
    contentHash: j,
    signed: H,
    signatureValid: q,
    publisher: he,
    keyId: ie,
    warnings: F
  };
}
var Xc = [
  {
    id: "browser",
    name: "Browser",
    description: "Browse websites",
    icon: "./assets/apps/HummingWeb/img/icon.png",
    iconFallback: "./assets/apps/HummingWeb/img/baked-icon.png",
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
    iconFallback: "./assets/apps/Files/img/baked-icon.png",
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
    icon: "./assets/apps/Editor/img/icon.svg",
    iconFallback: "./assets/apps/Editor/img/icon.svg",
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
    icon: "./assets/apps/Calculator/img/icon.svg",
    iconFallback: "./assets/apps/Calculator/img/icon.svg",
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
    iconFallback: "./assets/apps/Console/img/baked-icon.png",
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
    iconFallback: "./assets/apps/Settings/img/baked-icon.png",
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
    icon: "./assets/apps/About/img/icon.svg",
    iconFallback: "./assets/apps/About/img/icon.svg",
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
    icon: "./assets/apps/Studio/img/icon.svg",
    iconFallback: "./assets/apps/Studio/img/icon.svg",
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
], Vh = new Set(Xc.map((e) => e.id)), Af = [
  "browser",
  "files",
  "editor",
  "console"
], j0 = [
  "browser",
  "files",
  "console",
  "settings"
], H0 = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
];
function B0(e) {
  return e.runtime === "builtin" && e.component ? e.id === "browser" ? "HummingWeb" : e.component.charAt(0).toUpperCase() + e.component.slice(1) : e.id.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app";
}
function Kh(e) {
  return e ? e.icon || e.iconFallback || `./assets/apps/${B0(e)}/img/icon.png` : "";
}
var W0 = "hummingos.custom-apps.v1", Ef = "legacyCustomAppsMigratedV1", Jh = 524288, U0 = 4194304, Z0 = 64;
function Tf(e) {
  return H0.includes(e) ? e : "Utilities";
}
function If(e, t) {
  const r = t[e];
  if (!r || r.byteLength > Jh) return "";
  const n = Fo(e);
  return /^image\//i.test(n) ? `data:${n};base64,${aa(r)}` : "";
}
function q0(e) {
  const t = {};
  let r = 0, n = 0;
  for (const [i, s] of Object.entries(e || {})) {
    if (typeof s != "string") continue;
    const a = String(i).replace(/\\/g, "/").replace(/^\.?\//, "");
    if (!(!a || a.includes("..") || a.startsWith("/") || /\0/.test(a)) && /\.(html?|css|js|mjs|json|txt|md|svg|png|jpe?g|webp|gif|ico|wasm)$/i.test(a)) {
      if (/\.(png|jpe?g|webp|gif|ico|wasm)$/i.test(a) && /^data:/i.test(s) ? r += Math.floor(s.length * 0.75) : r += s.length, ++n > Z0) throw new Error("The app has too many files (maximum 64).");
      if (r > U0) throw new Error("The app files are larger than 4 MB. Use an HMNG package for larger apps.");
      t[a] = s;
    }
  }
  return t;
}
var G0 = class {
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
      icon: r.icon ? If(r.icon, t.files) : "",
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
      category: Tf(e.category),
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
    if (!(e instanceof Uint8Array)) throw new te("HMNG_BAD_REQUEST", "The package data is missing.");
    if (!this.storage) throw new te("HMNG_INSTALL_FAILED", "Application storage is not available.");
    const r = await wi(e), n = r.manifest;
    if (Vh.has(n.id)) throw new te("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const i = this.registry.find(n.id) || null;
    if (i && i.source === "builtin") throw new te("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const s = n.permissions, a = t.permissions ? s.filter((f) => t.permissions.includes(f)) : i?.grantedPermissions ? s.filter((f) => i.grantedPermissions.includes(f)) : s, o = n.icon ? If(n.icon, r.files) : "", c = this.recordFromManifest(n, o, e.byteLength, a, i, r.signed && r.signatureValid === !0, r.publisher), u = {
      ...c,
      status: "installing"
    };
    i || await this.registry.saveInstalled(u);
    try {
      await this.storage.appWritePackage(n.id, e);
    } catch (f) {
      throw i || await this.registry.removeInstalled(n.id), new te("HMNG_INSTALL_FAILED", "The application package could not be saved: " + (f instanceof Error ? f.message : String(f)));
    }
    return await this.registry.saveInstalled(c), i && await this.storage.setSystemMetadata?.("appUpdated:" + n.id, Date.now()), c;
  }
  async installHtml(e, t = {}) {
    const r = String(e.name || "").trim().slice(0, 60);
    if (!r) throw new Error("Enter an app name first.");
    const n = q0(e.files || {});
    e.html && !n["index.html"] && (n["index.html"] = e.html);
    const i = e.entry && n[e.entry] ? e.entry : n["index.html"] ? "index.html" : Object.keys(n).find((h) => /\.html?$/i.test(h));
    if (!i || !n[i]) throw new Error("An HTML application needs an index.html file.");
    const s = e.id ? this.registry.find(e.id) : null, a = new Set(this.registry.getAll().map((h) => h.id)), o = e.id && /^(custom-[a-z0-9-]+|[a-z0-9][a-z0-9-]*(?:\.[a-z0-9][a-z0-9-]*)+)$/i.test(e.id) ? e.id : "custom-" + (r.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app");
    let c = o, u = 2;
    for (; !s && a.has(c); ) c = o + "-" + u++;
    const f = typeof e.icon == "string" && /^data:image\//i.test(e.icon) && e.icon.length < Jh ? e.icon : s?.icon || "", d = {
      id: c,
      name: r,
      description: String(e.description || "").trim().slice(0, 160) || "HTML application",
      icon: f,
      mark: r.charAt(0).toUpperCase() || "A",
      category: Tf(e.category),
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
    if (!this.storage?.storePut || await this.storage.getSystemMetadata?.(Ef, !1) === !0) return 0;
    let e = 0;
    try {
      const t = localStorage.getItem(W0), r = t ? JSON.parse(t) : [];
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
    return await this.storage.setSystemMetadata?.(Ef, !0), e;
  }
}, Ca = "apps";
function Mf(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.id == "string" && typeof t.name == "string" && (t.runtime === "html" || t.runtime === "hmng");
}
var V0 = class {
  storage;
  installed = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.installed = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(Ca);
      this.installed = e.filter(Mf).filter((t) => t.status !== "installing").sort((t, r) => t.name.localeCompare(r.name));
    } catch (e) {
      console.warn("[HummingOS] Installed application registry could not be read", e);
    }
    return this.installed;
  }
  getInstalled() {
    return this.installed.slice();
  }
  getAll() {
    return [...Xc, ...this.installed.filter((e) => !Vh.has(e.id))];
  }
  find(e) {
    return this.getAll().find((t) => t.id === e);
  }
  async saveInstalled(e) {
    if (!this.storage?.storePut) throw new Error("Application storage is not available.");
    await this.storage.storePut(Ca, e);
    const t = this.installed.findIndex((r) => r.id === e.id);
    t >= 0 ? this.installed[t] = e : this.installed.push(e), this.installed.sort((r, n) => r.name.localeCompare(n.name));
  }
  async removeInstalled(e) {
    this.storage?.storeDelete && await this.storage.storeDelete(Ca, e), this.installed = this.installed.filter((t) => t.id !== e);
  }
  async listIncomplete() {
    if (!this.storage?.storeGetAll) return [];
    try {
      return (await this.storage.storeGetAll(Ca)).filter(Mf).filter((e) => e.status === "installing");
    } catch {
      return [];
    }
  }
};
function K0(e) {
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
var J0 = `                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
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
                                                                      ..`, Of = "hummingos.terminal.fs.v1", $t = "/home/hummingbird", qa = $t + "/Workspace", Zr = [
  "/",
  "/home",
  $t,
  qa,
  $t + "/Downloads",
  $t + "/Documents",
  $t + "/Desktop",
  $t + "/Pictures",
  $t + "/Music",
  $t + "/Videos",
  "/tmp",
  "/etc",
  "/usr",
  "/usr/bin",
  "/var",
  "/apps"
], Pf = [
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
], zf = 0;
function Y0() {
  return zf += 1, zf;
}
function X0() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function Nf(e, t) {
  return {
    id: Y0(),
    kind: e,
    text: t
  };
}
function Q0(e) {
  return "[" + String(e?.time || "") + "] " + String(e?.level || "INFO").toUpperCase() + " " + String(e?.message || "") + (e?.detail ? "  " + String(e.detail) : "");
}
var e1 = class {
  api;
  home = $t;
  workspace = qa;
  baseDirs = Zr;
  commandNames = Pf;
  startedAt = Date.now();
  vfs;
  environment;
  cwdPath = $t;
  previousCwd = $t;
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
      HOME: $t,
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
    return Zr.includes(e) ? !0 : this.useSharedStorage() ? this.storageIndex.get(e) === "dir" || this.storageSynced === !1 && this.vfs.directories.includes(e) : this.vfs.directories.includes(e);
  }
  saveVfs() {
    if (this.vfs.history = this.vfs.history.slice(-300), this.useSharedStorage()) {
      const e = this.api.read("hummingos.terminal.fs.v1", {
        directories: [],
        files: {}
      }) || {}, t = Array.isArray(e.directories) ? e.directories : [], r = e.files && typeof e.files == "object" ? e.files : {};
      this.api.write(Of, {
        directories: t,
        files: r,
        history: this.vfs.history
      });
      return;
    }
    this.api.write(Of, {
      directories: this.vfs.directories,
      files: this.vfs.files,
      history: this.vfs.history
    });
  }
  resolvePath(e) {
    let t = String(e ?? "").trim() || this.cwdPath;
    t === "~" ? t = $t : t.startsWith("~/") && (t = $t + t.slice(1)), t = t.split("$HOME").join($t).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
      for (const n of Zr) this.parentPath(n) === e && t.set(this.baseName(n) + "/", "directory");
      for (const [n, i] of this.storageIndex)
        this.parentPath(n) === e && t.set(this.baseName(n) + (i === "dir" ? "/" : ""), i === "dir" ? "directory" : "file");
    } else
      for (const n of [...Zr, ...this.vfs.directories]) this.parentPath(n) === e && t.set(this.baseName(n) + "/", "directory");
    if (!r)
      for (const n of Object.keys(this.vfs.files)) this.parentPath(n) === e && t.set(this.baseName(n), "file");
    if (e === "/home/hummingbird/Workspace") for (const n of this.api.getFiles()) t.set(n.name, "file");
    return [...t].sort((n, i) => n[1] === i[1] ? n[0].localeCompare(i[0]) : n[1] === "directory" ? -1 : 1).map((n) => n[0]);
  }
  tokenize(e) {
    return (e.match(/"[^"]*"|'[^']*'|>>|>|[^\s]+/g) || []).map((t) => {
      let r = t;
      return (r.startsWith('"') && r.endsWith('"') || r.startsWith("'") && r.endsWith("'")) && (r = r.slice(1, -1)), r.split("$HOME").join($t).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
          id: X0(),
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
    if (!Zr.includes(e) && e !== "/") {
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
          const g = m === h.length - 1, v = p.endsWith("/");
          o.push(f + (g ? "└── " : "├── ") + p), v && c(this.resolvePath(u === "/" ? "/" + p.slice(0, -1) : u + "/" + p.slice(0, -1)), f + (g ? "    " : "│   "), d + 1);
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
          const p = h.endsWith("/"), m = h.replace(/\/$/, ""), g = this.resolvePath(d === "/" ? "/" + m : d + "/" + m);
          (c === "*" || m.includes(c.replace(/\*/g, ""))) && u.push(g), p && f(g);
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
    if (r === "which" || r === "whereis") return i.map((a) => Pf.includes(a) ? "/usr/bin/" + a : a + ": not found").join(`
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
      const a = typeof navigator < "u" ? navigator : {}, o = String(a.userAgent || ""), c = /Edg\//.test(o) ? "Microsoft Edge" : /Firefox\//.test(o) ? "Firefox" : /Chrome\//.test(o) ? "Chromium" : /Safari\//.test(o) ? "Safari" : "Unknown browser", u = typeof screen < "u", f = ((u ? screen.width : void 0) || "unknown") + " × " + ((u ? screen.height : void 0) || "unknown") + " CSS px", d = a.hardwareConcurrency ? a.hardwareConcurrency + " logical threads" : "not exposed", h = a.deviceMemory ? a.deviceMemory + " GiB reported" : "not exposed", p = Math.max(0, Math.floor((Date.now() - this.startedAt) / 1e3)), m = p < 60 ? p + " seconds" : Math.floor(p / 60) + "m " + p % 60 + "s", g = [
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
        "Workspace: " + qa,
        "Applications: " + this.api.apps.length + " available",
        "Session: " + m,
        "Mode: JavaScript userspace"
      ], v = J0.split(`
`);
      for (; v.length && !v[0].trim(); ) v.shift();
      for (let E = 0; E < v.length; E++) v[E] = v[E].replace(/\s+$/, "");
      const b = Math.max(...v.map((E) => E.length)) + 4;
      return Array.from({ length: Math.max(v.length, g.length) }, (E, _) => (v[_] || "").padEnd(b) + (g[_] || "")).join(`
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
    const e = this.useSharedStorage(), t = new Set(Zr);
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
      const i = qa + "/" + n.name;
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
    const e = /* @__PURE__ */ new Set([$t, "/tmp"]);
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
      u && c.push(Nf(a === "hummingfetch" || a === "neofetch" ? "hummingfetch" : "result", u));
    } catch (u) {
      return c.push(Nf("error", u instanceof Error ? u.message : String(u))), {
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
function t1(e) {
  return new e1(e);
}
var Yh = /* @__PURE__ */ new Set([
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
]), r1 = /* @__PURE__ */ new Set([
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
]), n1 = /* @__PURE__ */ new Set([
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
]), Xh = /* @__PURE__ */ new Set([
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
]), i1 = /* @__PURE__ */ new Set([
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
]), s1 = /* @__PURE__ */ new Set([
  "mp4",
  "webm",
  "mkv",
  "mov",
  "avi",
  "m4v",
  "ogv",
  "mpg",
  "mpeg"
]), a1 = /* @__PURE__ */ new Set([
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
]), o1 = /* @__PURE__ */ new Set([
  "xls",
  "xlsx",
  "ods",
  "numbers"
]), l1 = /* @__PURE__ */ new Set([
  "ppt",
  "pptx",
  "odp",
  "key"
]), c1 = /* @__PURE__ */ new Set([
  "ttf",
  "otf",
  "woff",
  "woff2",
  "eot"
]), u1 = /* @__PURE__ */ new Set([
  "exe",
  "msi",
  "appimage",
  "deb",
  "rpm",
  "apk",
  "desktop"
]), f1 = /* @__PURE__ */ new Set([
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
]);
function Qc(e) {
  return String(e || "").replace(/\\/g, "/").split("/").filter(Boolean).pop() || "";
}
function ha(e) {
  const t = Qc(e).toLowerCase();
  if (!t || t.startsWith(".") && t.indexOf(".", 1) === -1) return "";
  const r = t.lastIndexOf(".");
  return r > 0 ? t.slice(r + 1) : "";
}
function Gn(e) {
  const t = Qc(e).toLowerCase();
  return t ? t.startsWith(".") && [
    "env",
    "gitignore",
    "gitattributes",
    "dockerignore",
    "editorconfig",
    "profile",
    "bashrc",
    "zshrc"
  ].includes(t.slice(1)) || f1.has(t) || t.startsWith("readme.") || t.startsWith("license.") || t.startsWith("changelog.") ? !0 : Yh.has(ha(t)) : !1;
}
function d1(e) {
  return Xh.has(ha(e));
}
function di(e, t = "file") {
  if (t === "dir") return "folder";
  const r = ha(e);
  if (u1.has(r)) return "app";
  if (Xh.has(r)) return "image";
  if (i1.has(r)) return "audio";
  if (s1.has(r)) return "video";
  if (a1.has(r)) return r === "hmng" ? "app" : "archive";
  if (r === "pdf") return "pdf";
  if (o1.has(r)) return "sheet";
  if (l1.has(r)) return "presentation";
  if (n1.has(r)) return "config";
  if (r1.has(r)) return "code";
  if (c1.has(r)) return "font";
  if (Yh.has(r)) return "text";
  const n = Qc(e).toLowerCase();
  return n === "makefile" || n === "dockerfile" || n.endsWith(".txt") ? "text" : "file";
}
function Cf(e, t = "file") {
  if (t === "dir") return "Folder";
  const r = ha(e);
  switch (di(e, t)) {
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
function pt(e) {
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
  }[ha(e)] || (Gn(e) ? "text/plain" : "application/octet-stream");
}
function tc(e) {
  const t = Number(e) || 0;
  return t ? t < 1024 ? t + " B" : t < 1048576 ? (t / 1024).toFixed(1) + " KB" : t < 1073741824 ? (t / 1073741824 * 1024).toFixed(1) + " MB" : (t / 1073741824).toFixed(2) + " GB" : "";
}
var lt = "/home/hummingbird", go = lt + "/Workspace", Qh = "hummingos.terminal.fs.v1", ep = "hummingos.files.trash.v1", tp = "hummingos.files.recent.v1", h1 = /* @__PURE__ */ new Set([
  ".keep",
  ".DS_Store",
  "Thumbs.db"
]), rp = new Set(Zr.map((e) => Ye(e))), gl = /* @__PURE__ */ new WeakMap();
function Ye(e) {
  const t = [];
  for (const r of String(e ?? "").replace(/\\/g, "/").split("/"))
    !r || r === "." || (r === ".." ? t.pop() : t.push(r));
  return "/" + t.join("/");
}
function wo(e, t) {
  return Ye(e + "/" + t);
}
function Vn(e) {
  const t = Ye(e);
  if (t === "/") return "/";
  const r = t.lastIndexOf("/");
  return r <= 0 ? "/" : t.slice(0, r);
}
function or(e) {
  const t = Ye(e);
  return t === "/" ? "/" : t.slice(t.lastIndexOf("/") + 1);
}
function Fr(e) {
  return e.storage;
}
function Kn(e) {
  return !!(e && typeof e.vfsList == "function" && (typeof e.vfsWriteBlob == "function" || typeof e.vfsWriteText == "function"));
}
function Dr(e) {
  const t = e.readLocal(Qh, {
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
function pa(e, t) {
  e.writeLocal(Qh, {
    directories: t.directories,
    files: t.files,
    history: t.history
  });
}
function p1(e) {
  return Array.from(/* @__PURE__ */ new Set([...Zr.map(Ye), ...e.directories.map(Ye)]));
}
function Vs(e) {
  if (e === "/home/Workspace" || e.startsWith("/home/Workspace/") || e === "/system" || e.startsWith("/system/")) return !0;
  const t = or(e);
  return h1.has(t);
}
function eu(e) {
  return Vn(e) === go;
}
function tu(e, t, r) {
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
function v1(e) {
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
async function m1(e) {
  const t = Fr(e);
  if (!Kn(t)) return;
  const r = Dr(e), n = Object.keys(r.files);
  if (!n.length && !r.directories.length) return;
  const i = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  if (typeof t.vfsMakeDir == "function") for (const c of r.directories) {
    if (rp.has(c) || c === "/" || c === "/home/hummingbird/Workspace") {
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
    if (eu(c)) {
      const h = or(c);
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
    const f = Gn(c), d = u.startsWith("data:") ? v1(u) : null;
    if (!f && !d && typeof t.vfsReadBlob == "function") try {
      const h = await t.vfsReadBlob(c);
      if (h && h.size > 0) {
        s.add(c);
        continue;
      }
    } catch {
    }
    try {
      const h = d?.type || pt(c) || (f ? "text/plain" : "application/octet-stream"), p = d || new Blob([u], { type: f ? "text/plain" : h });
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
  (Object.keys(a).length !== n.length || o.length !== r.directories.length) && pa(e, {
    directories: o,
    files: a,
    history: r.history
  });
}
function Qn(e) {
  const t = gl.get(e);
  if (t) return t;
  const r = Promise.resolve().then(() => m1(e)).catch((n) => {
    console.warn("[HummingOS] File storage migration failed", n), gl.delete(e);
  });
  return gl.set(e, r), r;
}
async function g1(e, t) {
  const r = Fr(e);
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
async function np(e, t) {
  await Qn(e);
  const r = Ye(t), n = /* @__PURE__ */ new Map(), i = Fr(e), s = Kn(i), a = Dr(e), o = (f, d, h) => {
    const p = Ye(f);
    p === r || Vn(p) !== r || Vs(p) || n.has(p) || n.set(p, {
      key: d + ":dir:" + p,
      name: or(p),
      kind: "dir",
      path: p,
      source: d,
      backend: h
    });
  }, c = (f) => {
    const d = Ye(f.path);
    Vn(d) !== r || Vs(d) || n.set(d, {
      ...f,
      path: d
    });
  }, u = s ? i.opfsAvailable ? "opfs" : "indexeddb" : "shared";
  for (const f of Zr.map(Ye)) o(f, "vfs", u);
  if (s) for (const f of await g1(e, r))
    Vs(f.path) || (f.kind === "dir" ? o(f.path, "vfs", f.backend || u) : c({
      key: "vfs:file:" + f.path,
      name: or(f.path),
      kind: "file",
      path: f.path,
      source: "vfs",
      backend: f.backend || u,
      size: f.size || 0,
      updated: f.updated || 0,
      mime: pt(f.path)
    }));
  else {
    for (const f of a.directories) o(f, "terminal", "terminal");
    for (const [f, d] of Object.entries(a.files)) c({
      key: "terminal:file:" + f,
      name: or(f),
      kind: "file",
      path: f,
      source: "terminal",
      backend: "terminal",
      size: new Blob([d]).size,
      updated: 0,
      mime: pt(f)
    });
  }
  if (r === "/home/hummingbird/Workspace") for (const f of e.files) c(tu(wo(r, f.name), f, i));
  else if (s) {
    for (const [f, d] of Object.entries(a.files))
      n.has(f) || c({
        key: "terminal:file:" + f,
        name: or(f),
        kind: "file",
        path: f,
        source: "terminal",
        backend: "terminal",
        size: new Blob([d]).size,
        updated: 0,
        mime: pt(f)
      });
    for (const f of a.directories) o(f, "terminal", "terminal");
  }
  return [...n.values()].sort((f, d) => f.kind !== d.kind ? f.kind === "dir" ? -1 : 1 : f.name.localeCompare(d.name, void 0, { sensitivity: "base" }));
}
async function Ji(e, t) {
  const r = Fr(e);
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
    const s = Dr(e);
    if (Object.prototype.hasOwnProperty.call(s.files, t.path)) return s.files[t.path];
    throw i;
  }
  const n = Dr(e);
  if (Object.prototype.hasOwnProperty.call(n.files, t.path)) return n.files[t.path];
  if (t.path === "/home/hummingbird/Workspace") return "";
  throw new Error("File not found: " + t.path);
}
async function bo(e, t) {
  const r = Fr(e);
  if (t.source === "workspace" && t.workspaceId) {
    const i = e.files.find((a) => a.id === t.workspaceId);
    if (r?.readFile) try {
      const a = await r.readFile(t.workspaceId);
      if (a instanceof Blob) return a;
      if (typeof a == "string") return new Blob([a], { type: t.mime || pt(t.name) });
    } catch {
    }
    if (typeof i?.content == "string") return new Blob([i.content], { type: t.mime || pt(t.name) });
    const s = await Ji(e, t);
    return new Blob([s], { type: t.mime || pt(t.name) });
  }
  if (r?.vfsReadBlob) try {
    return await r.vfsReadBlob(t.path);
  } catch (i) {
    const s = Dr(e);
    if (Object.prototype.hasOwnProperty.call(s.files, t.path)) return new Blob([s.files[t.path]], { type: t.mime || pt(t.name) });
    throw i;
  }
  const n = Dr(e);
  if (Object.prototype.hasOwnProperty.call(n.files, t.path)) return new Blob([n.files[t.path]], { type: t.mime || pt(t.name) });
  throw new Error("File not found: " + t.path);
}
function $o(e, t, r = !1) {
  const n = Dr(e);
  let i = !1;
  if (Object.prototype.hasOwnProperty.call(n.files, t) && (delete n.files[t], i = !0), r) {
    for (const a of Object.keys(n.files)) a.startsWith(t + "/") && (delete n.files[a], i = !0);
    const s = n.directories.filter((a) => a !== t && !a.startsWith(t + "/"));
    s.length !== n.directories.length && (n.directories = s, i = !0);
  }
  i && pa(e, n);
}
async function ki(e, t, r) {
  await Qn(e);
  const n = Ye(t.path), i = Fr(e);
  if (t.source === "workspace" || t.workspaceId || eu(n)) {
    const a = t.workspaceId ? e.files.find((o) => o.id === t.workspaceId) : e.files.find((o) => o.name === or(n));
    return a ? await e.saveWorkspaceFile({
      id: a.id,
      name: a.name || or(n),
      content: r,
      mime: t.mime || a.mime || pt(n)
    }) : await e.createWorkspaceFile(or(n), r), e.systemFilesChanged(), { backend: i?.opfsAvailable ? "opfs" : "indexeddb" };
  }
  if (Kn(i)) {
    const a = t.mime || pt(n) || "text/plain";
    let o;
    return typeof i.vfsWriteBlob == "function" ? o = await i.vfsWriteBlob(n, new Blob([r], { type: a })) : typeof i.vfsWriteText == "function" && (o = await i.vfsWriteText(n, r)), $o(e, n), e.systemFilesChanged(), { backend: String(o?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  const s = Dr(e);
  return s.files[n] = r, pa(e, s), e.systemFilesChanged(), { backend: "terminal" };
}
async function ip(e, t, r) {
  await Qn(e);
  const n = Ye(t), i = Fr(e);
  if (Kn(i) && typeof i.vfsWriteBlob == "function") {
    const s = await i.vfsWriteBlob(n, r);
    return $o(e, n), e.systemFilesChanged(), { backend: String(s?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  if (Kn(i) && typeof i.vfsWriteText == "function" && (r.type.startsWith("text/") || Gn(n))) return ki(e, {
    path: n,
    mime: r.type || pt(n)
  }, await r.text());
  if (typeof i?.vfsWriteText == "function" && (r.type.startsWith("text/") || Gn(n))) return ki(e, {
    path: n,
    mime: r.type || pt(n)
  }, await r.text());
  throw new Error("File storage is not available.");
}
async function sp(e, t, r = "") {
  await Qn(e);
  const n = Ye(t);
  if (Vn(n) === "/home/hummingbird/Workspace") {
    const s = await e.createWorkspaceFile(or(n), r);
    return e.systemFilesChanged(), tu(n, s, Fr(e));
  }
  const i = await ki(e, { path: n }, r);
  return {
    key: (i.backend === "terminal" ? "terminal" : "vfs") + ":file:" + n,
    name: or(n),
    kind: "file",
    path: n,
    source: i.backend === "terminal" ? "terminal" : "vfs",
    backend: i.backend,
    size: new Blob([r]).size,
    updated: Date.now(),
    mime: pt(n)
  };
}
async function w1(e, t) {
  await Qn(e);
  const r = Ye(t);
  if (r === "/" || r === "/home/hummingbird") throw new Error("A folder name is required.");
  const n = Fr(e);
  if (Kn(n) && typeof n.vfsMakeDir == "function") {
    await n.vfsMakeDir(r), $o(e, r, !0), e.systemFilesChanged();
    return;
  }
  const i = Dr(e), s = p1(i), a = [];
  let o = r;
  for (; o !== "/" && !s.includes(o); )
    a.unshift(o), o = Vn(o);
  for (const c of a) i.directories.includes(c) || i.directories.push(c);
  pa(e, i), e.systemFilesChanged();
}
async function ap(e, t) {
  await Qn(e);
  const r = Ye(t.path);
  if (t.source === "workspace" && t.workspaceId) {
    await e.deleteWorkspaceFile(t.workspaceId), e.systemFilesChanged();
    return;
  }
  if (t.kind === "dir" && rp.has(r)) throw new Error("System folders cannot be deleted.");
  const n = Fr(e);
  if (Kn(n) && typeof n.vfsDelete == "function") {
    await n.vfsDelete(r), $o(e, r, t.kind === "dir"), e.systemFilesChanged();
    return;
  }
  const i = Dr(e);
  if (t.kind === "dir") {
    if (Zr.map(Ye).includes(r)) throw new Error("System folders cannot be deleted.");
    i.directories = i.directories.filter((s) => s !== r && !s.startsWith(r + "/"));
    for (const s of Object.keys(i.files)) s.startsWith(r + "/") && delete i.files[s];
  } else delete i.files[r];
  pa(e, i), e.systemFilesChanged();
}
function oa(e) {
  const t = e.readLocal(ep, []);
  return Array.isArray(t) ? t.filter((r) => !!(r && typeof r == "object" && typeof r.originalPath == "string" && typeof r.content == "string")) : [];
}
function ru(e, t) {
  e.writeLocal(ep, t);
}
function b1(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
function _1(e, t) {
  const r = atob(e), n = new Uint8Array(r.length);
  for (let i = 0; i < r.length; i += 1) n[i] = r.charCodeAt(i);
  return new Blob([n], { type: t || "application/octet-stream" });
}
async function y1(e, t) {
  if (t.kind !== "file") return !1;
  const r = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8), n = Gn(t.name) || t.source === "workspace" || !!t.mime?.startsWith("text/");
  let i;
  if (n) i = {
    id: r,
    name: t.name,
    originalPath: t.path,
    source: t.source,
    workspaceId: t.workspaceId,
    mime: t.mime,
    encoding: "text",
    content: await Ji(e, t),
    deletedAt: Date.now()
  };
  else {
    const s = await bo(e, t);
    if (s.size > 2097152) return !1;
    i = {
      id: r,
      name: t.name,
      originalPath: t.path,
      source: t.source,
      workspaceId: t.workspaceId,
      mime: t.mime || s.type,
      encoding: "base64",
      content: b1(new Uint8Array(await s.arrayBuffer())),
      deletedAt: Date.now()
    };
  }
  return ru(e, [i, ...oa(e)]), await ap(e, t), !0;
}
async function k1(e, t) {
  if (t.encoding === "base64") await ip(e, t.originalPath, _1(t.content, t.mime || pt(t.name)));
  else if (eu(Ye(t.originalPath))) {
    const r = e.files.find((n) => n.name === t.name);
    r ? await e.saveWorkspaceFile({
      id: r.id,
      name: r.name,
      content: t.content,
      mime: t.mime || pt(t.name)
    }) : await e.createWorkspaceFile(t.name, t.content), e.systemFilesChanged();
  } else await ki(e, { path: t.originalPath }, t.content);
  ru(e, oa(e).filter((r) => r.id !== t.id));
}
async function S1(e, t) {
  ru(e, oa(e).filter((r) => r.id !== t.id));
}
function rc(e) {
  const t = e.readLocal(tp, []);
  return Array.isArray(t) ? t.filter((r) => typeof r == "string").map(Ye) : [];
}
function x1(e, t) {
  const r = Ye(t), n = [r, ...rc(e).filter((i) => i !== r)].slice(0, 16);
  e.writeLocal(tp, n);
}
async function A1(e, t = 100) {
  await Qn(e);
  const r = /* @__PURE__ */ new Map(), n = Fr(e);
  if (Kn(n) && n.vfsList) {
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
        Vs(f) || (u.kind === "dir" ? await s(f, o + 1) : r.has(f) || r.set(f, {
          key: "vfs:file:" + f,
          name: or(f),
          kind: "file",
          path: f,
          source: "vfs",
          backend: u.backend || "opfs",
          size: u.size || 0,
          updated: u.updated || 0,
          mime: pt(f)
        }));
      }
    };
    await s("/", 0);
  }
  for (const s of e.files) {
    const a = wo(go, s.name);
    r.set(a, tu(a, s, n));
  }
  const i = Dr(e);
  for (const [s, a] of Object.entries(i.files))
    r.has(s) || Vs(s) || r.set(s, {
      key: "terminal:file:" + s,
      name: or(s),
      kind: "file",
      path: s,
      source: "terminal",
      backend: "terminal",
      size: new Blob([a]).size,
      updated: 0,
      mime: pt(s)
    });
  return [...r.values()].sort((s, a) => (Number(a.updated) || 0) - (Number(s.updated) || 0) || s.name.localeCompare(a.name)).slice(0, t);
}
function Df(e) {
  return e.kind === "file" && (e.source === "workspace" || Gn(e.name) || !!e.mime?.startsWith("text/"));
}
function Hr(e) {
  return e.kind === "file" && d1(e.name);
}
var Ks = [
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
  }
], E1 = {
  "blue-hour": "blue-abstract",
  "mountain-dusk": "cloudy-lake-mountains",
  pine: "foggy-forest",
  plum: "sunset",
  slate: "ocean-horizon"
}, op = [
  75,
  80,
  90,
  100,
  110,
  125,
  150
], lp = [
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
], T1 = [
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
], I1 = [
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
], M1 = {
  settings: "Settings",
  calculator: "Calculator",
  about: "About",
  console: "Console"
}, O1 = "hummingos.terminal.fs.v1", P1 = "/home/hummingbird/Desktop";
function nc() {
  return {
    theme: "light",
    wallpaper: "hummingbird",
    reduceMotion: !1,
    browserOpenMode: "normal",
    browserAutoOpenMode: !1,
    taskbarAutoHide: !1,
    taskbarTransparency: 12,
    taskbarMode: "docked",
    taskbarLiquidGlass: !1,
    taskbarShowSeconds: !1,
    taskbarIconSize: "normal",
    accentColor: "#2f7fb8",
    fontScale: 100,
    zoomLevel: 100,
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
function z1(e) {
  const t = nc();
  if (!e || typeof e != "object") return t;
  const r = [
    "light",
    "night",
    "graphite",
    "forest"
  ], n = Number(e.taskbarTransparency);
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
    taskbarTransparency: Number.isFinite(n) ? Math.max(0, Math.min(90, n)) : t.taskbarTransparency,
    taskbarMode: e.taskbarMode === "floating" ? "floating" : "docked",
    taskbarLiquidGlass: e.taskbarLiquidGlass === !0,
    taskbarShowSeconds: e.taskbarShowSeconds === !0,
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
    zoomLevel: op.includes(Number(e.zoomLevel)) ? Number(e.zoomLevel) : 100,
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
function nu(e) {
  return Ks.find((t) => t.id === e) || Ks.find((t) => t.id === E1[e]) || Ks[0];
}
function cp(e) {
  return `./assets/wallpapers/${nu(e).file}`;
}
function Mn(e) {
  return e && typeof e == "object" && "message" in e ? String(e.message || "Unknown error") : String(e);
}
function Lf(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
var N1 = class {
  storage;
  onExit;
  bootLog;
  mode;
  version;
  registry;
  installer;
  accountService;
  #t = /* @__PURE__ */ U(!1);
  get ready() {
    return l(this.#t);
  }
  set ready(e) {
    y(this.#t, e, !0);
  }
  #r = /* @__PURE__ */ U(We(nc()));
  get prefs() {
    return l(this.#r);
  }
  set prefs(e) {
    y(this.#r, e, !0);
  }
  #e = /* @__PURE__ */ U(We(Xc.slice()));
  get apps() {
    return l(this.#e);
  }
  set apps(e) {
    y(this.#e, e, !0);
  }
  #a = /* @__PURE__ */ U(We([]));
  get accounts() {
    return l(this.#a);
  }
  set accounts(e) {
    y(this.#a, e, !0);
  }
  #i = /* @__PURE__ */ U(null);
  get activeAccountId() {
    return l(this.#i);
  }
  set activeAccountId(e) {
    y(this.#i, e, !0);
  }
  #s = /* @__PURE__ */ U(!1);
  get signedIn() {
    return l(this.#s);
  }
  set signedIn(e) {
    y(this.#s, e, !0);
  }
  #n = /* @__PURE__ */ U(!1);
  get startupLock() {
    return l(this.#n);
  }
  set startupLock(e) {
    y(this.#n, e, !0);
  }
  #o = /* @__PURE__ */ U(!1);
  get signInRequired() {
    return l(this.#o);
  }
  set signInRequired(e) {
    y(this.#o, e, !0);
  }
  #l = /* @__PURE__ */ U(!1);
  get signInPromptOpen() {
    return l(this.#l);
  }
  set signInPromptOpen(e) {
    y(this.#l, e, !0);
  }
  #h = /* @__PURE__ */ U(We([]));
  get windows() {
    return l(this.#h);
  }
  set windows(e) {
    y(this.#h, e, !0);
  }
  #f = /* @__PURE__ */ U(null);
  get focusedId() {
    return l(this.#f);
  }
  set focusedId(e) {
    y(this.#f, e, !0);
  }
  #w = /* @__PURE__ */ U(We([]));
  get files() {
    return l(this.#w);
  }
  set files(e) {
    y(this.#w, e, !0);
  }
  #d = /* @__PURE__ */ U(We({}));
  get iconPositions() {
    return l(this.#d);
  }
  set iconPositions(e) {
    y(this.#d, e, !0);
  }
  #v = /* @__PURE__ */ U(We([]));
  get desktopVfsItems() {
    return l(this.#v);
  }
  set desktopVfsItems(e) {
    y(this.#v, e, !0);
  }
  #c = /* @__PURE__ */ U(null);
  get desktopFileView() {
    return l(this.#c);
  }
  set desktopFileView(e) {
    y(this.#c, e, !0);
  }
  #b = /* @__PURE__ */ U(null);
  get editorRequest() {
    return l(this.#b);
  }
  set editorRequest(e) {
    y(this.#b, e, !0);
  }
  #m = /* @__PURE__ */ U(null);
  get filesOpenRequest() {
    return l(this.#m);
  }
  set filesOpenRequest(e) {
    y(this.#m, e, !0);
  }
  #p = /* @__PURE__ */ U(0);
  get systemFilesVersion() {
    return l(this.#p);
  }
  set systemFilesVersion(e) {
    y(this.#p, e, !0);
  }
  #_ = /* @__PURE__ */ U(!1);
  get launcherOpen() {
    return l(this.#_);
  }
  set launcherOpen(e) {
    y(this.#_, e, !0);
  }
  #S = /* @__PURE__ */ U("Favorites");
  get launcherCategory() {
    return l(this.#S);
  }
  set launcherCategory(e) {
    y(this.#S, e, !0);
  }
  #x = /* @__PURE__ */ U("");
  get launcherQuery() {
    return l(this.#x);
  }
  set launcherQuery(e) {
    y(this.#x, e, !0);
  }
  #y = /* @__PURE__ */ U(!1);
  get quickOpen() {
    return l(this.#y);
  }
  set quickOpen(e) {
    y(this.#y, e, !0);
  }
  #u = /* @__PURE__ */ U(We({
    open: !1,
    x: 0,
    y: 0
  }));
  get contextMenu() {
    return l(this.#u);
  }
  set contextMenu(e) {
    y(this.#u, e, !0);
  }
  #T = /* @__PURE__ */ U(We({
    visible: !1,
    reason: "signin",
    ask: !1,
    error: "",
    busy: !1
  }));
  get lock() {
    return l(this.#T);
  }
  set lock(e) {
    y(this.#T, e, !0);
  }
  #A = /* @__PURE__ */ U(null);
  get installPrompt() {
    return l(this.#A);
  }
  set installPrompt(e) {
    y(this.#A, e, !0);
  }
  #k = /* @__PURE__ */ U(null);
  get confirmPrompt() {
    return l(this.#k);
  }
  set confirmPrompt(e) {
    y(this.#k, e, !0);
  }
  #E = /* @__PURE__ */ U(We([]));
  get notifications() {
    return l(this.#E);
  }
  set notifications(e) {
    y(this.#E, e, !0);
  }
  #I = /* @__PURE__ */ U(We({
    message: "",
    visible: !1,
    tone: "info"
  }));
  get toast() {
    return l(this.#I);
  }
  set toast(e) {
    y(this.#I, e, !0);
  }
  #g = /* @__PURE__ */ U(We({
    time: "",
    date: ""
  }));
  get clock() {
    return l(this.#g);
  }
  set clock(e) {
    y(this.#g, e, !0);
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
    }), this.bootLog = Array.isArray(e.bootLog) ? e.bootLog : [], this.mode = String(e.mode || "javascript"), this.version = String(e.version || "2.0.0"), this.registry = new V0(this.storage), this.installer = new G0(this.registry, this.storage), this.accountService = new wg(this.storage);
    const t = z1(e.initialState?.prefs);
    this.prefs = t, this.activeAccountId = t.activeAccountId, this.iconPositions = t.desktopIcons ? { ...t.desktopIcons } : {}, this.files = Array.isArray(e.initialFiles) ? e.initialFiles.map((r) => ({ ...r })) : [], t.lockOnOpen && (this.lock = {
      visible: !0,
      reason: "startup",
      ask: !1,
      error: "",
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
      }, this.startupLock = !1)), this.storage?.opfsAvailable === !1 && console.info("[HummingOS] OPFS is not available. Application packages use IndexedDB storage."), this.startAutoLock(), await Qn(this), await this.refreshDesktopItems(), this.ready = !0;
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
    return j0.map((e) => this.apps.find((t) => t.id === e)).filter((e) => !!e);
  }
  get desktopApps() {
    return Af.map((e) => this.apps.find((t) => t.id === e)).filter((e) => !!e);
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
      busy: !1
    }), this.lastActivity = Date.now();
  }
  dismissSignIn() {
    this.signInRequired = !1, this.signInPromptOpen = !1, this.startupLock = !1;
  }
  openSignInPrompt() {
    this.closePanels(), this.signInPromptOpen = !0;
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
    const e = ++this.desktopRefreshSerial, t = await np(this, P1);
    if (e !== this.desktopRefreshSerial) return;
    const r = [], n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
    for (const s of t) {
      if (s.kind !== "file" || !s.name || s.name.startsWith(".") || i.has(s.path)) continue;
      i.add(s.path);
      const a = s.source === "terminal" ? "terminal" : "vfs";
      if (/\.desktop$/i.test(s.name)) {
        let o;
        try {
          o = await Ji(this, s);
        } catch {
        }
        const c = this.resolveDesktopShortcut(s.name, o);
        if (c) {
          if (Af.includes(c.app.id) || n.has(c.app.id)) continue;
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
      return await Ji(this, {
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
        const n = await bo(this, r);
        await this.promptInstallHmng(new Uint8Array(await n.arrayBuffer()), e.name);
      } catch (n) {
        this.showToast("Could not install " + e.name + ": " + Mn(n), "error");
      }
      return;
    }
    if (/\.html?$/i.test(t)) {
      const n = await this.readDesktopText(e);
      if (n === null) {
        this.showToast("Could not open " + e.name, "error");
        return;
      }
      const i = {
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
        files: { "index.html": n },
        status: "installed"
      };
      this.virtualApps.set(i.id, i), this.openApp(i.id);
      return;
    }
    if (/\.(png|jpe?g|gif|webp|bmp|avif|ico|svg)$/i.test(t)) {
      const n = e.path.includes("/") && e.path.slice(0, e.path.lastIndexOf("/")) || "/", i = n.startsWith("/") ? n : "/" + n;
      this.openFilesAt(i, e.name);
      return;
    }
    if (e.source === "terminal" || Gn(e.name)) {
      const n = await this.readDesktopText(e);
      if (n === null) {
        this.showToast("Could not open " + e.name, "error");
        return;
      }
      this.openTextEditor({
        name: e.name,
        path: e.path,
        source: e.source,
        mime: "text/plain",
        content: n
      });
      return;
    }
    this.showToast("No application can open " + e.name, "error");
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
      taskbarMode: this.prefs.taskbarMode,
      taskbarLiquidGlass: this.prefs.taskbarLiquidGlass,
      taskbarShowSeconds: this.prefs.taskbarShowSeconds,
      taskbarIconSize: this.prefs.taskbarIconSize,
      accentColor: this.prefs.accentColor,
      fontScale: this.prefs.fontScale,
      zoomLevel: this.prefs.zoomLevel,
      clock24Hour: this.prefs.clock24Hour,
      showDesktopIcons: this.prefs.showDesktopIcons,
      animations: this.prefs.animations,
      virtualDiskGb: this.prefs.virtualDiskGb,
      userName: e?.name || this.prefs.userName || "",
      lockOnOpen: this.prefs.lockOnOpen,
      autoLockMinutes: this.prefs.autoLockMinutes,
      activeAccountId: this.activeAccountId,
      ...Object.keys(this.iconPositions).length ? { desktopIcons: this.iconPositions } : {}
    };
    if (this.storage?.setAppState) this.storage.setAppState("prefs", t).catch((r) => console.error("[HummingOS] Preferences could not be saved", r));
    else try {
      localStorage.setItem("hummingos.desktop.prefs.v1", JSON.stringify(t));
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
    const t = op.includes(Number(e)) ? Number(e) : 100;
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
      ...nc(),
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
    this.prefs.wallpaper = nu(e).id, this.savePrefs();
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
      busy: !1
    }, this.signedIn = !!this.activeAccount, this.startupLock = !1, this.lastActivity = Date.now(), setTimeout(() => this.pushAppEvent("unlock", {}), 0);
  }
  requestSignIn() {
    this.closePanels(), this.signInPromptOpen = !0;
  }
  dismissNotification(e) {
    this.notifications = this.notifications.filter((t) => t.id !== e);
  }
  closePanels() {
    this.launcherOpen = !1, this.quickOpen = !1, this.contextMenu.open = !1;
  }
  toggleLauncher(e) {
    if (this.lock.visible) return;
    if (this.startupSignInRequired) {
      this.showToast("Sign in to use HummingOS");
      return;
    }
    const t = typeof e == "boolean" ? e : !this.launcherOpen;
    t && !this.launcherOpen && (this.launcherCategory = "Favorites", this.launcherQuery = ""), this.launcherOpen = t, this.quickOpen = !1, this.contextMenu.open = !1;
  }
  toggleQuick(e) {
    if (!this.lock.visible) {
      if (this.startupSignInRequired) {
        this.showToast("Sign in to use HummingOS");
        return;
      }
      this.quickOpen = typeof e == "boolean" ? e : !this.quickOpen, this.launcherOpen = !1, this.contextMenu.open = !1;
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
    const t = M1[e.component];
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
  async lockDesktop(e = "signin") {
    this.lock.visible || (this.closePanels(), this.lock = {
      visible: !0,
      reason: e,
      ask: !1,
      error: "",
      busy: !1
    }, this.startupLock = e === "startup", this.prefs.activeAccountId = this.activeAccountId, setTimeout(() => this.pushAppEvent("lock", { reason: e }), 0));
  }
  logout() {
    this.closePanels(), this.lockDesktop("lock");
  }
  switchAccount() {
    this.closePanels(), this.lockDesktop("signin");
  }
  async signIn(e) {
    const t = String(e || "").replace(/\s+/g, " ").trim().slice(0, 40);
    if (!t) {
      this.lock.error = "Enter a user name to sign in.";
      return;
    }
    this.lock.busy = !0;
    try {
      const r = await this.accountService.ensure(t);
      this.accounts = this.accountService.list(), this.activeAccountId = r.id, this.prefs.userName = r.name, this.prefs.activeAccountId = r.id, this.savePrefs(), this.finishSignIn(r);
    } catch (r) {
      this.lock.error = Mn(r);
    } finally {
      this.lock.busy = !1;
    }
  }
  async signInAccount(e) {
    const t = this.accountService.get(e);
    if (!t) {
      this.lock.error = "That account is no longer available.";
      return;
    }
    this.activeAccountId = t.id, this.prefs.userName = t.name, this.prefs.activeAccountId = t.id, this.savePrefs(), this.finishSignIn(t);
  }
  finishSignIn(e) {
    const t = this.lock.reason;
    this.lock.error = "", this.signedIn = !0, this.signInRequired = !1, this.startupLock = !1, this.signInPromptOpen = !1, this.unlockDesktop(), this.showToast(t === "lock" ? "Welcome back, " + e.name : "Signed in as " + e.name);
  }
  finishSignInAsk(e) {
    this.prefs.lockOnOpen = !!e, this.savePrefs(), this.unlockDesktop();
  }
  async updateAvatar(e, t) {
    if (!this.accountService.get(e)) throw new Error("Sign in or create the account first.");
    const r = await yg(t);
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
      return this.showToast("Could not import HTML app: " + Mn(r), "error"), null;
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
      const n = Mn(r);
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
        const r = Mn(t);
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
      this.showToast(Mn(r), "error");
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
        this.showToast(Mn(r), "error");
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
        message: Mn(t)
      };
    }
  }
  createHostBridge(e, t, r) {
    return K0({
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
          if (a) return "data:text/javascript;charset=utf-8;base64," + Lf(new TextEncoder().encode(a));
        } catch {
        }
        const i = await fetch(`./assets/platform/react.js?v=${encodeURIComponent(this.version)}`, { cache: "force-cache" });
        if (!i.ok) throw new Error("HTTP " + i.status);
        const s = await i.text();
        return "data:text/javascript;charset=utf-8;base64," + Lf(new TextEncoder().encode(s));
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
      return localStorage.setItem(e, JSON.stringify(t)), e === O1 && this.refreshDesktopItems(), !0;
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
}, iu = /* @__PURE__ */ new Map();
function C1(e, t) {
  iu.set(e, t);
}
function D1(e) {
  iu.delete(e);
}
function wl(e) {
  return e ? iu.get(e) : void 0;
}
var L1 = /* @__PURE__ */ Z('<header class="os-topbar"><div class="os-top-left"><div class="os-brand"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/><span>HummingOS</span></div> <button class="os-top-button">Activities</button> <span class="os-top-separator"></span> <span class="os-workspace-label">Desktop</span></div> <div class="os-top-right"><button class="os-top-button os-status"><span>◖◗</span> <span> </span></button> <button class="os-clock" aria-label="Quick settings and clock"><strong> </strong> <small> </small></button></div></header>');
function R1(e, t) {
  _t(t, !0);
  var r = L1(), n = A(r), i = w(A(n), 2);
  je(4), k(n);
  var s = w(n, 2), a = A(s), o = w(A(a), 2), c = $(o, !0);
  k(a);
  var u = w(a, 2), f = A(u), d = $(f, !0), h = w(f, 2), p = $(h, !0);
  k(u), k(s), k(r), K(() => {
    L(c, t.controller.networkInfo.protocol), L(d, t.controller.clock.time), L(p, t.controller.clock.date);
  }), D("click", i, () => t.controller.toggleLauncher()), D("click", a, () => t.controller.requestSignIn()), D("click", u, () => t.controller.toggleQuick()), O(e, r), yt();
}
Ft(["click"]);
var F1 = /* @__PURE__ */ Z('<img alt="" draggable="false"/>');
function Si(e, t) {
  _t(t, !0);
  const r = /* @__PURE__ */ ke(() => Kh(t.app));
  var n = Xr(), i = Lt(n), s = (a) => {
    var o = F1();
    K(() => se(o, "src", l(r))), O(a, o);
  };
  ue(i, (a) => {
    l(r) && a(s);
  }), O(e, n), yt();
}
function jo() {
  const e = document.querySelector("#os-workspace");
  return e ? {
    width: e.clientWidth,
    height: e.clientHeight
  } : {
    width: window.innerWidth,
    height: Math.max(200, window.innerHeight - 44)
  };
}
function Bi(e, t, r = 82, n = 88) {
  const i = jo(), s = 4, a = Math.max(s, i.width - r - s), o = Math.max(s, i.height - n - s);
  return {
    x: Math.round(Math.max(s, Math.min(a, e))),
    y: Math.round(Math.max(s, Math.min(o, t)))
  };
}
function up(e, t) {
  const r = jo(), n = 82, i = 88, s = Math.max(1, Math.floor((r.width - 36 + 12) / 94)), a = Math.max(1, Math.floor((r.height - 36 + 12) / 100)), o = {};
  return e.forEach((c, u) => {
    let f = 18, d = 18;
    t === "right" ? (f = r.width - 18 - n - Math.floor(u / a) * 94, d = 18 + u % a * 100) : t === "left" ? (f = 18 + Math.floor(u / a) * 94, d = 18 + u % a * 100) : (f = 18 + u % s * 94, d = 18 + Math.floor(u / s) * 100), o[c] = Bi(f, d, n, i);
  }), o;
}
function $1(e, t) {
  const r = {}, n = [], i = [];
  for (const d of e) {
    const h = t?.[d];
    if (h && Number.isFinite(Number(h.x)) && Number.isFinite(Number(h.y))) {
      const p = Bi(Number(h.x), Number(h.y));
      r[d] = p, n.push(p);
    } else i.push(d);
  }
  if (!Object.keys(r).length) return up(e, "left");
  if (!i.length) return r;
  const s = jo(), a = 94, o = 100, c = Math.max(1, Math.floor((s.width - 36 + 12) / a)), u = Math.max(1, Math.floor((s.height - 36 + 12) / o)), f = (d, h) => n.some((p) => Math.abs(p.x - d) < 82 * 0.7 && Math.abs(p.y - h) < 88 * 0.7);
  for (const d of i) {
    let h = null;
    for (let g = 0; g < 3 && !h; g++) for (let v = 0; v < c * u; v++) {
      let b = 0, E = 0;
      g === 0 ? (b = Math.floor(v / u), E = v % u) : g === 1 ? (E = Math.floor(v / c), b = v % c) : (b = (Math.floor(v / u) + 1) % c, E = v % u);
      const _ = 18 + b * a, I = 18 + E * o;
      if (!(_ + 82 > s.width || I + 88 > s.height) && !f(_, I)) {
        h = {
          x: _,
          y: I
        };
        break;
      }
    }
    const p = h || Bi(18 + c * a, 18), m = Bi(p.x, p.y);
    r[d] = m, n.push(m);
  }
  return r;
}
var j1 = /* @__PURE__ */ Z('<button><span class="os-app-icon"><!></span> <small> </small></button>'), H1 = /* @__PURE__ */ Ge('<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 3h10l6 6v19a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"></path><path d="M18 3v6h6"></path></svg>'), B1 = /* @__PURE__ */ Z('<button><span class="os-app-icon os-desktop-vfs-icon"><!></span> <small> </small></button>'), W1 = /* @__PURE__ */ Z('<div class="os-desktop-icons"><!> <!></div>');
function U1(e, t) {
  _t(t, !0);
  const r = /* @__PURE__ */ ke(() => t.controller.desktopIconIds);
  let n = /* @__PURE__ */ U(null), i = /* @__PURE__ */ U(We({})), s = /* @__PURE__ */ U(null), a = null, o = null, c;
  function u(_, I) {
    return l(r).every((x) => _[x] && I[x] && _[x].x === I[x].x && _[x].y === I[x].y);
  }
  Yt(() => {
    const _ = $1(l(r), t.controller.iconPositions);
    u(_, l(i)) || y(i, _, !0);
  }), Yt(() => {
    t.controller.prefs.zoomLevel, requestAnimationFrame(() => {
      l(s) || g();
    });
  });
  function f(_) {
    y(i, _, !0), t.controller.saveIconPositions(_);
  }
  function d(_, I) {
    if (_.button !== 0) return;
    _.stopPropagation();
    const x = l(i)[I] || {
      x: 18,
      y: 18
    };
    y(s, {
      id: I,
      pointerId: _.pointerId,
      startX: _.clientX,
      startY: _.clientY,
      originX: x.x,
      originY: x.y,
      moved: !1
    }, !0), y(n, I, !0);
    try {
      _.currentTarget.setPointerCapture(_.pointerId);
    } catch {
    }
  }
  function h(_) {
    if (!l(s) || _.pointerId !== l(s).pointerId) return;
    const I = t.controller.uiScale || 1, x = (_.clientX - l(s).startX) / I, T = (_.clientY - l(s).startY) / I;
    if (!l(s).moved && Math.hypot(x, T) < 5) return;
    l(s).moved || (y(s, {
      ...l(s),
      moved: !0
    }, !0), a = l(s).id), _.preventDefault();
    const S = Bi(l(s).originX + x, l(s).originY + T, 82, 88);
    y(i, {
      ...l(i),
      [l(s).id]: S
    }, !0);
  }
  function p(_) {
    if (!l(s) || _.pointerId !== l(s).pointerId) return;
    const I = l(s);
    y(s, null), y(n, null);
    try {
      _.currentTarget.releasePointerCapture(_.pointerId);
    } catch {
    }
    I.moved && (f({ ...l(i) }), o = setTimeout(() => {
      a = null;
    }, 500));
  }
  function m(_) {
    if (a === _) {
      a = null;
      return;
    }
    t.controller.openApp(_);
  }
  function g() {
    const _ = {};
    for (const I of l(r)) {
      const x = l(i)[I] || {
        x: 18,
        y: 18
      };
      _[I] = Bi(x.x, x.y, 82, 88);
    }
    u(_, l(i)) || f(_);
  }
  lr(() => {
    window.addEventListener("resize", g);
  }), es(() => {
    window.removeEventListener("resize", g), o && clearTimeout(o);
  });
  var v = W1(), b = A(v);
  Ke(b, 17, () => t.controller.desktopApps, (_) => _.id, (_, I) => {
    const x = /* @__PURE__ */ ke(() => l(i)[l(I).id] || {
      x: 18,
      y: 18
    });
    var T = j1();
    let S;
    var j = A(T), F = A(j);
    Si(F, { get app() {
      return l(I);
    } }), k(j);
    var H = w(j, 2), q = $(H, !0);
    k(T), K(() => {
      S = Je(T, 1, "os-desktop-icon", null, S, { dragging: l(n) === l(I).id }), se(T, "data-desktop-app", l(I).id), Wn(T, `left:${l(x).x}px;top:${l(x).y}px`), se(T, "aria-label", l(I).name), se(j, "data-app-icon", l(I).id), L(q, l(I).name);
    }), D("pointerdown", T, (he) => d(he, l(I).id)), D("pointermove", T, h), D("pointerup", T, p), Jt("pointercancel", T, p), Jt("dragstart", T, (he) => he.preventDefault()), D("dblclick", T, () => m(l(I).id)), O(_, T);
  });
  var E = w(b, 2);
  Ke(E, 17, () => t.controller.desktopVfsItems, (_) => _.id, (_, I) => {
    const x = /* @__PURE__ */ ke(() => l(i)[l(I).id] || {
      x: 18,
      y: 18
    }), T = /* @__PURE__ */ ke(() => l(I).kind === "app" ? t.controller.appFor(l(I).appId || "") : void 0);
    var S = B1();
    let j;
    var F = A(S), H = A(F), q = (oe) => {
      Si(oe, { get app() {
        return l(T);
      } });
    }, he = (oe) => {
      var le = H1();
      O(oe, le);
    };
    ue(H, (oe) => {
      l(T) ? oe(q) : oe(he, -1);
    }), k(F);
    var ie = w(F, 2), C = $(ie, !0);
    k(S), K(() => {
      j = Je(S, 1, "os-desktop-icon", null, j, { dragging: l(n) === l(I).id }), se(S, "data-desktop-file", l(I).path), se(S, "data-desktop-kind", l(I).kind), Wn(S, `left:${l(x).x}px;top:${l(x).y}px`), se(S, "aria-label", l(I).name), se(F, "data-app-icon", l(I).kind === "app" ? l(I).appId : l(I).id), L(C, l(I).name);
    }), D("pointerdown", S, (oe) => d(oe, l(I).id)), D("pointermove", S, h), D("pointerup", S, p), Jt("pointercancel", S, p), Jt("dragstart", S, (oe) => oe.preventDefault()), D("dblclick", S, () => {
      t.controller.openDesktopItem(l(I));
    }), O(_, S);
  }), k(v), dt(v, (_) => c = _, () => c), O(e, v), yt();
}
Ft([
  "pointerdown",
  "pointermove",
  "pointerup",
  "dblclick"
]);
var Z1 = /* @__PURE__ */ Z('<iframe class="hummingweb-app-frame" title="HummingWeb Browser" loading="eager" allow="fullscreen; autoplay; clipboard-read; clipboard-write"></iframe>');
function q1(e, t) {
  _t(t, !0);
  let r;
  const n = "hummingweb-theme-20261221-42";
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
    !f || typeof f != "object" || (f.type === "humming-extension-log" && console.debug("[HummingWeb extension]", f), f.type === "hummingos-theme-request" && a());
  }
  Yt(() => {
    t.controller.prefs.theme, a();
  }), lr(() => {
    C1(t.win.id, s), window.addEventListener("message", o);
  }), es(() => {
    D1(t.win.id), window.removeEventListener("message", o);
    try {
      r && (r.src = "about:blank");
    } catch {
    }
  });
  var c = Z1();
  se(c, "src", `./assets/apps/HummingWeb/index.html?v=${n}`), dt(c, (u) => r = u, () => r), Jt("load", c, a), Ha(c), O(e, c), yt();
}
var G1 = /* @__PURE__ */ Ge('<path d="M4 11a3 3 0 0 1 3-3h11l4 4h19a3 3 0 0 1 3 3v5H4z" fill="#2f7fc4"></path><path d="M4 15h40a2 2 0 0 1 2 2.2l-2.4 21A3 3 0 0 1 40.6 41H7.4a3 3 0 0 1-3-2.8L2 17.2A2 2 0 0 1 4 15z" fill="#4da3e8"></path><path d="M5 18h38l-2.2 19.5a1 1 0 0 1-1 .5H8.2a1 1 0 0 1-1-.5z" fill="#62b4f2" opacity=".45"></path>', 1), V1 = /* @__PURE__ */ Ge('<path d="M6 22 24 7l18 15v18a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" fill="#4da3e8"></path><path d="M4 23 24 6l20 17" fill="none" stroke="#1e5d94" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path><path d="M19 42V29h10v13" fill="#e8f4fd" stroke="#1e5d94" stroke-width="2"></path>', 1), K1 = /* @__PURE__ */ Ge('<rect x="4" y="8" width="40" height="27" rx="3" fill="#4da3e8" stroke="#1e5d94" stroke-width="2"></rect><rect x="8" y="12" width="32" height="19" rx="1.5" fill="#d9efff"></rect><path d="M17 42h14M24 35v7" stroke="#1e5d94" stroke-width="3" stroke-linecap="round"></path>', 1), J1 = /* @__PURE__ */ Ge('<path d="M10 4h19l9 9v29a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#eef6fd" stroke="#6e94b5" stroke-width="2"></path><path d="M29 4v9h9" fill="#cfe5f6" stroke="#6e94b5" stroke-width="2" stroke-linejoin="round"></path><path d="M15 21h18M15 27h18M15 33h12" stroke="#3f86c4" stroke-width="2.4" stroke-linecap="round"></path>', 1), Y1 = /* @__PURE__ */ Ge('<path d="M24 6v23m0 0-8-8m8 8 8-8" fill="none" stroke="#2f7fc4" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M7 31v8a3 3 0 0 0 3 3h28a3 3 0 0 0 3-3v-8" fill="none" stroke="#1e5d94" stroke-width="3.4" stroke-linecap="round"></path>', 1), X1 = /* @__PURE__ */ Ge('<path d="M18 34V10l21-4v23" fill="none" stroke="#2f7fc4" stroke-width="3.5" stroke-linejoin="round"></path><ellipse cx="13" cy="35" rx="6" ry="4.5" fill="#4da3e8" stroke="#1e5d94" stroke-width="2"></ellipse><ellipse cx="34" cy="30" rx="6" ry="4.5" fill="#4da3e8" stroke="#1e5d94" stroke-width="2"></ellipse><path d="M18 16l21-4" stroke="#4da3e8" stroke-width="3"></path>', 1), Q1 = /* @__PURE__ */ Ge('<rect x="5" y="8" width="38" height="32" rx="3" fill="#d9efff" stroke="#1e5d94" stroke-width="2.4"></rect><circle cx="33" cy="17" r="4" fill="#f5b83d"></circle><path d="M8 35l11-13 8 9 5-5 8 9z" fill="#3f9b6e"></path><path d="M8 35l11-13 4 4.7L15 35z" fill="#56b884"></path>', 1), e2 = /* @__PURE__ */ Ge('<rect x="5" y="7" width="38" height="34" rx="3" fill="#2f6f9f" stroke="#183f5d" stroke-width="2"></rect><path d="M11 7v34M37 7v34" stroke="#9ad0f5" stroke-width="2" opacity=".7"></path><path d="M21 16l11 8-11 8z" fill="#eef8ff"></path><path d="M5 15h6M5 24h6M5 33h6M37 15h6M37 24h6M37 33h6" stroke="#9ad0f5" stroke-width="2"></path>', 1), t2 = /* @__PURE__ */ Ge('<path d="M14 13h20l-2 28a3 3 0 0 1-3 2.6H19a3 3 0 0 1-3-2.6z" fill="#c9d4dd" stroke="#62717d" stroke-width="2.2"></path><path d="M10 12h28M19 7h10" stroke="#62717d" stroke-width="3" stroke-linecap="round"></path><path d="M20 20v16M28 20v16" stroke="#7f8e9a" stroke-width="2.2" stroke-linecap="round"></path>', 1), r2 = /* @__PURE__ */ Ge('<circle cx="24" cy="24" r="18" fill="#d9efff" stroke="#1e5d94" stroke-width="2.4"></circle><ellipse cx="24" cy="24" rx="8" ry="18" fill="none" stroke="#2f7fc4" stroke-width="2.2"></ellipse><path d="M6 24h36M10 14h28M10 34h28" fill="none" stroke="#2f7fc4" stroke-width="2.2"></path>', 1), n2 = /* @__PURE__ */ Ge('<path d="M10 4h19l9 9v29a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#eef6fd" stroke="#6e94b5" stroke-width="2"></path><path d="M29 4v9h9" fill="#cfe5f6" stroke="#6e94b5" stroke-width="2" stroke-linejoin="round"></path><circle cx="24" cy="27" r="8" fill="#fff" stroke="#2f7fc4" stroke-width="2.4"></circle><path d="M24 22v5l4 2" fill="none" stroke="#2f7fc4" stroke-width="2.4" stroke-linecap="round"></path>', 1), i2 = /* @__PURE__ */ Ge('<path d="M24 4c-8 0-14 6-14 14 0 10 14 26 14 26s14-16 14-26c0-8-6-14-14-14z" fill="#4da3e8" stroke="#1e5d94" stroke-width="2.4"></path><circle cx="24" cy="18" r="5" fill="#f2f9ff"></circle><path d="M12 39a18 18 0 0 0 24 0" fill="none" stroke="#6e94b5" stroke-width="2.4" stroke-linecap="round"></path>', 1), s2 = /* @__PURE__ */ Ge('<rect x="4" y="12" width="40" height="24" rx="4" fill="#d8e3ec" stroke="#5b7083" stroke-width="2.4"></rect><rect x="9" y="20" width="24" height="8" rx="1.5" fill="#f8fbfd" stroke="#8aa0b4" stroke-width="1.6"></rect><circle cx="38" cy="24" r="2.2" fill="#3f9b6e"></circle><path d="M8 36h32" stroke="#5b7083" stroke-width="2" stroke-linecap="round"></path>', 1), a2 = /* @__PURE__ */ Ge('<path d="M4 15a3 3 0 0 1 3-3h11l4 4h19a3 3 0 0 1 3 3v5H4z" fill="#8a6fd4"></path><path d="M4 19h40a2 2 0 0 1 2 2.2l-2.4 17A3 3 0 0 1 40.6 41H7.4a3 3 0 0 1-3-2.8L2 21.2A2 2 0 0 1 4 19z" fill="#a58ee8"></path><rect x="17" y="24" width="14" height="10" rx="2" fill="#f2eeff" stroke="#5d45a8" stroke-width="2"></rect><path d="M20 24v-2a4 4 0 0 1 8 0v2" fill="none" stroke="#5d45a8" stroke-width="2"></path>', 1), o2 = /* @__PURE__ */ Ge('<rect x="10" y="10" width="28" height="28" rx="5" fill="#39536b" stroke="#1c2b38" stroke-width="2.4"></rect><rect x="17" y="17" width="14" height="14" rx="2.5" fill="#9ed0f5" stroke="#1c2b38" stroke-width="1.8"></rect><path d="M16 4v6M24 4v6M32 4v6M16 38v6M24 38v6M32 38v6M4 16h6M4 24h6M4 32h6M38 16h6M38 24h6M38 32h6" stroke="#5b7083" stroke-width="2.6" stroke-linecap="round"></path>', 1), l2 = /* @__PURE__ */ Ge('<path d="M15 21h18M15 27h18M15 33h12" stroke="#6e94b5" stroke-width="2.4" stroke-linecap="round"></path>'), c2 = /* @__PURE__ */ Ge('<path d="M19 21l-6 6 6 6M29 21l6 6-6 6M26 18l-4 18" fill="none" stroke="#2f7fc4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path>'), u2 = /* @__PURE__ */ Ge('<rect x="14" y="20" width="20" height="15" rx="1.5" fill="#d9efff" stroke="#2f7fc4" stroke-width="1.8"></rect><circle cx="29" cy="24.5" r="2" fill="#f5b83d"></circle><path d="M15 34l6-7 4 4 3-3 5 6z" fill="#3f9b6e"></path>', 1), f2 = /* @__PURE__ */ Ge('<path d="M21 32V18l11-2v13" fill="none" stroke="#2f7fc4" stroke-width="2.4" stroke-linejoin="round"></path><circle cx="18" cy="32" r="3.4" fill="#4da3e8"></circle><circle cx="29" cy="29" r="3.4" fill="#4da3e8"></circle>', 1), d2 = /* @__PURE__ */ Ge('<rect x="14" y="20" width="20" height="15" rx="2" fill="#2f6f9f"></rect><path d="M21 24l7 4-7 4z" fill="#eef8ff"></path>', 1), h2 = /* @__PURE__ */ Ge('<rect x="13" y="19" width="22" height="18" rx="2" fill="#d9534f"></rect><path d="M17 24h14M17 29h11M17 34h8" stroke="#fff" stroke-width="2.2" stroke-linecap="round"></path>', 1), p2 = /* @__PURE__ */ Ge('<rect x="14" y="19" width="20" height="18" rx="2" fill="#c9985b" stroke="#7d5a2e" stroke-width="1.8"></rect><path d="M24 19v18" stroke="#7d5a2e" stroke-width="1.8" stroke-dasharray="3 2.5"></path><rect x="21.5" y="25" width="5" height="6" rx="1" fill="#f5e3c8" stroke="#7d5a2e" stroke-width="1.4"></rect>', 1), v2 = /* @__PURE__ */ Ge('<rect x="14" y="19" width="20" height="18" rx="2" fill="#e9f7ef" stroke="#3f9b6e" stroke-width="1.8"></rect><path d="M14 25h20M14 31h20M21 19v18M28 19v18" stroke="#58b381" stroke-width="1.4"></path>', 1), m2 = /* @__PURE__ */ Ge('<rect x="13" y="19" width="22" height="16" rx="2" fill="#f3efff" stroke="#8a6fd4" stroke-width="1.8"></rect><path d="M18 28l4-4 3 3 4-5" fill="none" stroke="#8a6fd4" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M20 39l4-4 4 4" fill="none" stroke="#8a6fd4" stroke-width="2" stroke-linecap="round"></path>', 1), g2 = /* @__PURE__ */ Ge('<circle cx="24" cy="27" r="5" fill="none" stroke="#5b7083" stroke-width="2.4"></circle><path d="M24 18v3M24 33v3M15 27h3M30 27h3M17.6 20.6l2.1 2.1M28.3 31.3l2.1 2.1M30.4 20.6l-2.1 2.1M19.7 31.3l-2.1 2.1" stroke="#5b7083" stroke-width="2.4" stroke-linecap="round"></path>', 1), w2 = /* @__PURE__ */ Ge('<rect x="14" y="19" width="20" height="19" rx="3" fill="#2f7fc4"></rect><path d="M21 23l8 5.5-8 5.5z" fill="#eef8ff"></path>', 1), b2 = /* @__PURE__ */ Ge('<path d="M16 35l8-18 8 18M19 29h10" fill="none" stroke="#6b5bc4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>'), _2 = /* @__PURE__ */ Ge('<path d="M15 21h18M15 27h18M15 33h10" stroke="#8aa0b4" stroke-width="2.4" stroke-linecap="round"></path>'), y2 = /* @__PURE__ */ Ge('<path d="M10 4h19l9 9v29a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#f8fafc" stroke="#8aa0b4" stroke-width="2"></path><path d="M29 4v9h9" fill="#dbe7f0" stroke="#8aa0b4" stroke-width="2" stroke-linejoin="round"></path><!>', 1), k2 = /* @__PURE__ */ Ge('<svg class="file-icon" viewBox="0 0 48 48" aria-hidden="true"><!></svg>');
function Bt(e, t) {
  let r = bn(t, "icon", 3, "file"), n = bn(t, "size", 3, 44);
  var i = k2(), s = A(i), a = (T) => {
    var S = G1();
    je(2), O(T, S);
  }, o = (T) => {
    var S = V1();
    je(2), O(T, S);
  }, c = (T) => {
    var S = K1();
    je(2), O(T, S);
  }, u = (T) => {
    var S = J1();
    je(2), O(T, S);
  }, f = (T) => {
    var S = Y1();
    je(), O(T, S);
  }, d = (T) => {
    var S = X1();
    je(3), O(T, S);
  }, h = (T) => {
    var S = Q1();
    je(3), O(T, S);
  }, p = (T) => {
    var S = e2();
    je(3), O(T, S);
  }, m = (T) => {
    var S = t2();
    je(2), O(T, S);
  }, g = (T) => {
    var S = r2();
    je(2), O(T, S);
  }, v = (T) => {
    var S = n2();
    je(3), O(T, S);
  }, b = (T) => {
    var S = i2();
    je(2), O(T, S);
  }, E = (T) => {
    var S = s2();
    je(3), O(T, S);
  }, _ = (T) => {
    var S = a2();
    je(3), O(T, S);
  }, I = (T) => {
    var S = o2();
    je(2), O(T, S);
  }, x = (T) => {
    var S = y2(), j = w(Lt(S), 2), F = (ee) => {
      var re = l2();
      O(ee, re);
    }, H = (ee) => {
      var re = c2();
      O(ee, re);
    }, q = (ee) => {
      var re = u2();
      je(2), O(ee, re);
    }, he = (ee) => {
      var re = f2();
      je(2), O(ee, re);
    }, ie = (ee) => {
      var re = d2();
      je(), O(ee, re);
    }, C = (ee) => {
      var re = h2();
      je(), O(ee, re);
    }, oe = (ee) => {
      var re = p2();
      je(2), O(ee, re);
    }, le = (ee) => {
      var re = v2();
      je(), O(ee, re);
    }, be = (ee) => {
      var re = m2();
      je(2), O(ee, re);
    }, ce = (ee) => {
      var re = g2();
      je(), O(ee, re);
    }, X = (ee) => {
      var re = w2();
      je(), O(ee, re);
    }, Q = (ee) => {
      var re = b2();
      O(ee, re);
    }, xe = (ee) => {
      var re = _2();
      O(ee, re);
    };
    ue(j, (ee) => {
      r() === "text" ? ee(F) : r() === "code" ? ee(H, 1) : r() === "image" ? ee(q, 2) : r() === "audio" ? ee(he, 3) : r() === "video" ? ee(ie, 4) : r() === "pdf" ? ee(C, 5) : r() === "archive" ? ee(oe, 6) : r() === "sheet" ? ee(le, 7) : r() === "presentation" ? ee(be, 8) : r() === "config" ? ee(ce, 9) : r() === "app" ? ee(X, 10) : r() === "font" ? ee(Q, 11) : ee(xe, -1);
    }), O(T, S);
  };
  ue(s, (T) => {
    r() === "folder" ? T(a) : r() === "home" ? T(o, 1) : r() === "desktop" ? T(c, 2) : r() === "documents" ? T(u, 3) : r() === "downloads" ? T(f, 4) : r() === "music" ? T(d, 5) : r() === "pictures" ? T(h, 6) : r() === "videos" ? T(p, 7) : r() === "trash" ? T(m, 8) : r() === "network" ? T(g, 9) : r() === "recent-files" ? T(v, 10) : r() === "recent-locations" ? T(b, 11) : r() === "drive" ? T(E, 12) : r() === "workspace" ? T(_, 13) : r() === "root" ? T(I, 14) : T(x, -1);
  }), k(i), K(() => {
    se(i, "width", n()), se(i, "height", n());
  }), O(e, i);
}
var S2 = /* @__PURE__ */ Z('<span class="files-crumb-sep">›</span>'), x2 = /* @__PURE__ */ Z('<!> <button type="button" class="files-crumb"> </button>', 1), A2 = /* @__PURE__ */ Z('<button type="button" class="files-nav" data-files-up="" title="Up one folder">↑</button> <div class="files-pathbar" aria-label="Current folder"></div>', 1), E2 = /* @__PURE__ */ Z('<strong class="files-view-title"> </strong>'), T2 = /* @__PURE__ */ Z('<input class="files-filter" type="search" placeholder="Find in folder" aria-label="Find in folder"/> <button type="button" data-files-new-file="">+ File</button> <button type="button" data-files-new-folder="">+ Folder</button> <button type="button" data-files-import="">Import</button> <input type="file" multiple="" hidden=""/>', 1), I2 = /* @__PURE__ */ Z('<div class="files-create-bar"><span> <b> </b></span> <input data-files-create-input="" type="text"/> <button type="button" class="editor-save" data-files-create-confirm="">Create</button> <button type="button">Cancel</button></div>'), Rf = /* @__PURE__ */ Z('<img alt="" draggable="false"/>'), Da = /* @__PURE__ */ Z('<button type="button"><span class="files-nav-icon"><!></span><span> </span></button>'), M2 = /* @__PURE__ */ Z('<div class="files-network" data-files-network=""><!> <h3> </h3> <dl><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Connection</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>Secure context</dt><dd> </dd></div></dl></div>'), O2 = /* @__PURE__ */ Z('<button type="button"><!> <span><b> </b><small> </small></span></button>'), P2 = /* @__PURE__ */ Z('<div class="files-empty"><!><b>No recent locations yet</b><small>Folders you open will appear here.</small></div>'), z2 = /* @__PURE__ */ Z('<div class="files-recent-locations"><!></div>'), N2 = /* @__PURE__ */ Z('<div class="files-empty"><span class="files-spinner"></span><b>Loading folders and files…</b></div>'), C2 = /* @__PURE__ */ Z('<div class="files-empty"><!><b>Could not list this folder.</b><small> </small></div>'), Ff = /* @__PURE__ */ Z('<button type="button"><span class="files-tile-icon"><!></span> <span class="files-tile-name"> </span></button>'), $f = /* @__PURE__ */ Z('<div class="files-grid"></div>'), D2 = /* @__PURE__ */ Z('<div class="files-empty"><!><b>Wastebin is empty</b><small>Deleted files appear here.</small></div>'), L2 = /* @__PURE__ */ Z('<img class="files-folder-icon" alt="" draggable="false"/>'), R2 = /* @__PURE__ */ Z('<img class="files-thumb" alt="" draggable="false"/>'), F2 = /* @__PURE__ */ Z('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/> <b> </b> <small> </small></div>'), $2 = /* @__PURE__ */ Z('<img class="files-detail-folder" alt="" draggable="false"/>'), j2 = /* @__PURE__ */ Z('<img class="files-detail-image"/>'), H2 = /* @__PURE__ */ Z('<small class="files-detail-note">Image preview is not available.</small>'), B2 = /* @__PURE__ */ Z("<!> <!>", 1), W2 = /* @__PURE__ */ Z("<div><dt>Size</dt><dd> </dd></div>"), U2 = /* @__PURE__ */ Z("<div><dt>Modified</dt><dd> </dd></div>"), Z2 = /* @__PURE__ */ Z('<button type="button" data-files-download="">Download</button>'), q2 = /* @__PURE__ */ Z('<div class="files-detail-preview"><!></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Type</dt><dd> </dd></div> <!> <div><dt>Storage</dt><dd> </dd></div> <!></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-files-open=""> </button> <!> <button type="button" class="danger" data-files-delete="">Delete</button></div>', 1), G2 = /* @__PURE__ */ Z('<div class="files-detail-preview"><!></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Deleted</dt><dd> </dd></div> <div><dt>Size</dt><dd> </dd></div></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-trash-restore="">Restore</button> <button type="button" class="danger" data-trash-delete="">Delete forever</button></div>', 1), V2 = /* @__PURE__ */ Z('<div class="files-details" data-files-details=""><!></div>'), K2 = /* @__PURE__ */ Z('<div class="files-viewer-backdrop" role="presentation"><section class="files-viewer" role="dialog" aria-modal="true"><header><b> </b> <button type="button" data-files-viewer-close="">Close</button></header> <div class="files-viewer-body"><img/></div> <footer><small> </small> <button type="button" data-files-viewer-download="">Download</button></footer></section></div>'), J2 = /* @__PURE__ */ Z('<div class="files-app files-browser"><div class="files-toolbar"><div class="files-breadcrumb"><button type="button" class="files-nav" data-files-back="" title="Back">‹</button> <button type="button" class="files-nav" data-files-forward="" title="Forward">›</button> <!></div> <div class="files-toolbar-actions"><!> <button type="button" class="files-icon-button" data-files-refresh="" title="Refresh">⟳</button> <button type="button" class="files-icon-button" data-files-open-files-home="" title="Home">⌂</button></div></div> <!> <div class="files-content files-dolphin"><aside class="files-sidebar"><b>Places</b> <!> <button type="button" data-files-place="trash"><span class="files-nav-icon"><!></span><span> </span></button> <b>Remote</b> <!> <b>Recent</b> <!> <b>Devices</b> <!> <div class="files-sidebar-foot"><small>Storage</small> <em> </em></div></aside> <section class="files-main"><div class="files-stage"><!></div> <!></section></div> <div class="files-foot"><span><!></span> <span> </span></div> <!></div>');
function Y2(e, t) {
  _t(t, !0);
  const r = "./assets/apps/Files/img/", n = {
    [lt]: "home.png",
    [lt + "/Desktop"]: "desktop.png",
    [lt + "/Documents"]: "documents.png",
    [lt + "/Downloads"]: "downloads.png",
    [lt + "/Music"]: "music.png",
    [lt + "/Pictures"]: "pictures.png",
    [lt + "/Videos"]: "videos.png"
  };
  function i(M) {
    return r + (n[Ye(M || "/home/hummingbird")] || "folder.png");
  }
  const s = [
    {
      id: "home",
      label: "Home",
      icon: "home",
      image: i(lt),
      path: lt
    },
    {
      id: "desktop",
      label: "Desktop",
      icon: "desktop",
      image: i(lt + "/Desktop"),
      path: lt + "/Desktop"
    },
    {
      id: "documents",
      label: "Documents",
      icon: "documents",
      image: i(lt + "/Documents"),
      path: lt + "/Documents"
    },
    {
      id: "downloads",
      label: "Downloads",
      icon: "downloads",
      image: i(lt + "/Downloads"),
      path: lt + "/Downloads"
    },
    {
      id: "music",
      label: "Music",
      icon: "music",
      image: i(lt + "/Music"),
      path: lt + "/Music"
    },
    {
      id: "pictures",
      label: "Pictures",
      icon: "pictures",
      image: i(lt + "/Pictures"),
      path: lt + "/Pictures"
    },
    {
      id: "videos",
      label: "Videos",
      icon: "videos",
      image: i(lt + "/Videos"),
      path: lt + "/Videos"
    }
  ], a = [{
    id: "network",
    label: "Network",
    icon: "network",
    special: "network"
  }], o = [{
    id: "recent-files",
    label: "Recent Files",
    icon: "recent-files",
    special: "recent-files"
  }, {
    id: "recent-locations",
    label: "Recent Locations",
    icon: "recent-locations",
    special: "recent-locations"
  }];
  let c = /* @__PURE__ */ U(We(lt)), u = /* @__PURE__ */ U(""), f = /* @__PURE__ */ U("home"), d = /* @__PURE__ */ U(We([])), h = /* @__PURE__ */ U(We([])), p = /* @__PURE__ */ U(We([])), m = /* @__PURE__ */ U(!1), g = /* @__PURE__ */ U(""), v = /* @__PURE__ */ U(""), b = /* @__PURE__ */ U(null), E = /* @__PURE__ */ U(We({})), _ = /* @__PURE__ */ U(We({})), I = /* @__PURE__ */ U(null), x = /* @__PURE__ */ U(null), T = /* @__PURE__ */ U(We([lt])), S = /* @__PURE__ */ U(0), j = /* @__PURE__ */ U(""), F = /* @__PURE__ */ U(""), H = /* @__PURE__ */ U(void 0), q = /* @__PURE__ */ U(void 0), he = 0, ie = 0, C = [], oe = 0, le = 0, be = !1;
  const ce = /* @__PURE__ */ ke(() => l(d).find((M) => M.key === l(b)) || null), X = /* @__PURE__ */ ke(() => l(h).find((M) => "trash:" + M.id === l(b)) || null), Q = /* @__PURE__ */ ke(() => l(v).trim() ? l(d).filter((M) => M.name.toLowerCase().includes(l(v).trim().toLowerCase())) : l(d)), xe = /* @__PURE__ */ ke(() => l(S) > 0), ee = /* @__PURE__ */ ke(() => l(S) < l(T).length - 1), re = /* @__PURE__ */ ke(() => l(u) === ""), Ce = /* @__PURE__ */ ke(() => Fe(l(c), l(u))), fe = /* @__PURE__ */ ke(() => t.controller.networkInfo), Te = /* @__PURE__ */ ke(() => [
    {
      id: "drive",
      label: "Internal Drive (" + (Number(t.controller.prefs.virtualDiskGb) || 10) + " GiB)",
      icon: "drive",
      path: "/"
    },
    {
      id: "workspace",
      label: "Workspace",
      icon: "workspace",
      image: i(go),
      path: go
    },
    {
      id: "root",
      label: "Root file system",
      icon: "root",
      path: "/"
    }
  ]), Pe = /* @__PURE__ */ ke(() => {
    const M = Ye(l(c)).split("/").filter(Boolean), z = [{
      label: "/",
      path: "/"
    }];
    let B = "";
    for (const Y of M)
      B += "/" + Y, z.push({
        label: Y,
        path: B
      });
    return z;
  });
  function Fe(M, z) {
    if (z === "network") return "Network";
    if (z === "recent-files") return "Recent Files";
    if (z === "recent-locations") return "Recent Locations";
    if (z === "trash") return "Wastebin";
    const B = Ye(M);
    if (B === "/home/hummingbird") return "Home";
    const Y = s.find((me) => me.path === B);
    return Y ? Y.label : B === "/home/hummingbird/Workspace" ? "Workspace" : B === "/" ? "Root file system" : B;
  }
  function ve(M) {
    const z = Ye(M);
    return [...s, ...l(Te)].find((B) => B.path === z)?.id || "";
  }
  function Ie() {
    for (const M of C) try {
      URL.revokeObjectURL(M);
    } catch {
    }
    C = [];
  }
  function Qe() {
    ie += 1, Ie(), y(E, {}, !0), y(_, {}, !0), y(I, null), y(x, null);
  }
  async function Ue(M) {
    try {
      if (M.source === "terminal") {
        const me = await Ji(t.controller, M);
        if (me.startsWith("data:image/")) return me;
        const we = new Blob([me], { type: pt(M.name) || "image/svg+xml" });
        if (we.size > 8388608) return null;
        const _e = URL.createObjectURL(we);
        return C.push(_e), _e;
      }
      const z = await bo(t.controller, M);
      if (z.size > 8388608) return null;
      const B = z.type ? z : new Blob([z], { type: pt(M.name) || "application/octet-stream" }), Y = URL.createObjectURL(B);
      return C.push(Y), Y;
    } catch {
      return null;
    }
  }
  function et(M) {
    if (y(_, {
      ...l(_),
      [M]: !0
    }, !0), l(E)[M]) {
      const z = { ...l(E) };
      try {
        URL.revokeObjectURL(z[M]);
      } catch {
      }
      delete z[M], y(E, z, !0);
    }
    l(ce)?.key === M && y(I, null), l(x)?.entry.key === M && (y(x, null), t.controller.showToast("Could not show that image.", "error"));
  }
  async function ct(M) {
    if (M.kind !== "file" || !Hr(M)) return null;
    if (l(E)[M.key] && !l(_)[M.key]) return l(E)[M.key];
    if (l(_)[M.key]) return null;
    if ((M.size || 0) > 8388608)
      return y(_, {
        ...l(_),
        [M.key]: !0
      }, !0), null;
    const z = await Ue(M);
    return be ? null : z ? (y(E, {
      ...l(E),
      [M.key]: z
    }, !0), z) : (y(_, {
      ...l(_),
      [M.key]: !0
    }, !0), null);
  }
  async function N(M) {
    const z = l(d).filter((B) => B.kind === "file" && Hr(B));
    for (const B of z) {
      if (M !== he) return;
      await ct(B);
    }
  }
  async function ne(M) {
    const z = ++he;
    Qe(), y(m, !0), y(g, ""), M || y(b, null);
    try {
      if (l(u) === "trash")
        y(h, oa(t.controller), !0), y(d, [], !0);
      else if (l(u) === "recent-locations")
        y(p, rc(t.controller), !0), y(d, [], !0);
      else if (l(u) === "recent-files")
        y(d, await A1(t.controller), !0), y(h, [], !0);
      else if (l(u) === "network")
        y(d, [], !0), y(h, [], !0);
      else {
        const B = await np(t.controller, l(c));
        if (z !== he) return;
        y(d, B, !0), y(h, [], !0);
      }
      y(h, oa(t.controller), !0), y(p, rc(t.controller), !0);
    } catch (B) {
      if (z !== he) return;
      y(g, B instanceof Error ? B.message : String(B), !0), y(d, [], !0);
    } finally {
      z === he && y(m, !1);
    }
    if (z === he) {
      if (M) {
        const B = l(d).find((Y) => Y.name === M);
        if (B && (y(b, B.key, !0), Hr(B))) {
          const Y = await ct(B);
          l(b) === B.key && y(I, Y, !0);
        }
      } else if (l(b)) {
        const B = l(d).find((Y) => Y.key === l(b));
        B ? Hr(B) && y(I, await ct(B), !0) : y(b, null);
      }
      N(z);
    }
  }
  async function Ee(M, z = {}) {
    const B = Ye(M);
    y(u, ""), y(c, B, !0), y(v, ""), y(j, ""), y(b, null), y(f, z.activeId !== void 0 ? z.activeId : ve(B), !0), z.record !== !1 && (y(T, [...l(T).slice(0, l(S) + 1), B], !0), y(S, l(T).length - 1), x1(t.controller, B)), t.controller.setWindowTitle(t.win.id, "Files — " + Fe(B, "")), await ne(z.selectName);
  }
  async function P(M) {
    const z = l(S) + M;
    z < 0 || z >= l(T).length || (y(S, z), await Ee(l(T)[z], {
      record: !1,
      activeId: ve(l(T)[z])
    }));
  }
  async function V() {
    l(c) !== "/" && await Ee(Vn(l(c)));
  }
  async function pe(M) {
    if (y(f, M.id, !0), M.special) {
      y(u, M.special, !0), y(b, null), y(v, ""), y(j, ""), t.controller.setWindowTitle(t.win.id, "Files — " + Fe(l(c), M.special)), await ne();
      return;
    }
    M.path && await Ee(M.path, { activeId: M.id });
  }
  async function $e(M) {
    if (y(b, M.key, !0), y(g, ""), Hr(M)) {
      const z = l(E)[M.key] || await ct(M);
      l(b) === M.key && y(I, z || null, !0);
    } else y(I, null);
  }
  async function tt(M) {
    if (M.kind === "dir") {
      await Ee(M.path);
      return;
    }
    if (await $e(M), Df(M)) {
      t.controller.openTextEditor({
        name: M.name,
        path: M.path,
        source: M.source,
        workspaceId: M.workspaceId,
        mime: M.mime
      });
      return;
    }
    if (Hr(M)) {
      const z = l(E)[M.key] || await ct(M);
      z ? y(x, {
        entry: M,
        url: z
      }, !0) : t.controller.showToast("Could not show that image.", "error");
      return;
    }
    t.controller.showToast(Cf(M.name, M.kind) + " cannot be opened in the text editor.");
  }
  function Ze(M) {
    l(re) && (y(j, M, !0), y(F, M === "file" ? "untitled.txt" : "New folder", !0), requestAnimationFrame(() => {
      try {
        l(H)?.focus(), l(H)?.select();
      } catch {
      }
    }));
  }
  async function rt() {
    const M = l(F).trim();
    if (!M || M === "." || M === ".." || /[\\/]/.test(M)) {
      t.controller.showToast("Enter a valid name without slashes.", "error");
      return;
    }
    const z = wo(l(c), M), B = l(j);
    try {
      if (B === "folder")
        await w1(t.controller, z), y(j, ""), y(F, ""), await ne(M), t.controller.showToast("Created folder " + M);
      else {
        const Y = await sp(t.controller, z, "");
        y(j, ""), y(F, ""), await ne(M), t.controller.openTextEditor({
          name: Y.name,
          path: Y.path,
          source: Y.source,
          workspaceId: Y.workspaceId,
          mime: Y.mime
        });
      }
    } catch (Y) {
      t.controller.showToast("Could not create " + M + ": " + (Y instanceof Error ? Y.message : String(Y)), "error");
    }
  }
  function Nt() {
    y(j, ""), y(F, "");
  }
  async function yr(M) {
    const z = M.currentTarget, B = Array.from(z.files || []);
    if (!B.length) return;
    if (!l(re)) {
      t.controller.showToast("Open a folder before importing files.", "error"), z.value = "";
      return;
    }
    let Y = 0;
    for (const me of B) try {
      const we = wo(l(c), me.name);
      l(c) === "/home/hummingbird/Workspace" ? await t.controller.importWorkspaceFile(me) : me.type.startsWith("text/") || Gn(me.name) ? await ki(t.controller, { path: we }, await me.text()) : await ip(t.controller, we, me), Y += 1;
    } catch (we) {
      t.controller.showToast("Could not import " + me.name + ": " + (we instanceof Error ? we.message : String(we)), "error");
    }
    z.value = "", Y && (await ne(), t.controller.showToast("Imported " + Y + " file" + (Y === 1 ? "" : "s")));
  }
  async function yn(M) {
    try {
      const z = await bo(t.controller, M);
      t.controller.downloadBlob(M.name, z);
    } catch (z) {
      t.controller.showToast("Could not download " + M.name + ": " + (z instanceof Error ? z.message : String(z)), "error");
    }
  }
  async function sn(M) {
    const z = M.kind === "dir";
    if (await t.controller.confirm({
      title: "Delete " + M.name + "?",
      message: z ? "This folder and everything inside it will be removed." : "The file will be moved to the Wastebin when possible.",
      confirmLabel: "Delete",
      danger: !0
    }))
      try {
        let B = !1;
        z || (B = await y1(t.controller, M)), B || await ap(t.controller, M), l(b) === M.key && y(b, null), await ne(), t.controller.showToast(B ? "Moved to Wastebin: " + M.name : "Deleted " + M.name);
      } catch (B) {
        t.controller.showToast("Could not delete " + M.name + ": " + (B instanceof Error ? B.message : String(B)), "error");
      }
  }
  async function Qt() {
    if (l(ce)) {
      await tt(l(ce));
      return;
    }
    l(X) && await nt(l(X));
  }
  async function nt(M) {
    try {
      await k1(t.controller, M), y(b, null), await ne(), t.controller.showToast("Restored " + M.name);
    } catch (z) {
      t.controller.showToast("Could not restore " + M.name + ": " + (z instanceof Error ? z.message : String(z)), "error");
    }
  }
  async function Ot(M) {
    await t.controller.confirm({
      title: "Delete " + M.name + " forever?",
      message: "This cannot be undone.",
      confirmLabel: "Delete forever",
      danger: !0
    }) && (await S1(t.controller, M), y(b, null), await ne(), t.controller.showToast("Deleted " + M.name));
  }
  async function cr(M) {
    const z = Ye(M.path || "/home/hummingbird");
    await Ee(z, {
      activeId: ve(z),
      selectName: M.selectName
    });
  }
  lr(() => {
    oe = t.controller.systemFilesVersion;
    const M = t.controller.filesOpenRequest;
    M ? (le = M.id, cr(M)) : (t.controller.setWindowTitle(t.win.id, "Files — Home"), ne());
  }), Yt(() => {
    const M = t.controller.systemFilesVersion;
    M !== oe && (oe = M, ne(l(ce)?.name));
  }), Yt(() => {
    const M = t.controller.filesOpenRequest;
    !M || M.id === le || (le = M.id, cr(M));
  }), es(() => {
    be = !0, he += 1, ie += 1, Ie();
  });
  var J = J2(), Ae = A(J), Ve = A(Ae), ut = A(Ve), gt = w(ut, 2), At = w(gt, 2), ei = (M) => {
    var z = A2(), B = Lt(z), Y = w(B, 2);
    Ke(Y, 23, () => l(Pe), (me) => me.path, (me, we, _e) => {
      var Me = x2(), ze = Lt(Me), ge = (bt) => {
        var ft = S2();
        O(bt, ft);
      };
      ue(ze, (bt) => {
        l(_e) > 0 && bt(ge);
      });
      var Be = w(ze, 2), wt = $(Be, !0);
      K(() => {
        se(Be, "data-files-crumb", l(we).path), L(wt, l(we).label);
      }), D("click", Be, () => {
        Ee(l(we).path);
      }), O(me, Me);
    }), k(Y), K(() => B.disabled = l(c) === "/"), D("click", B, () => {
      V();
    }), O(M, z);
  }, kr = (M) => {
    var z = E2(), B = $(z, !0);
    K(() => L(B, l(Ce))), O(M, z);
  };
  ue(At, (M) => {
    l(u) === "" ? M(ei) : M(kr, -1);
  }), k(Ve);
  var kn = w(Ve, 2), Sn = A(kn), ns = (M) => {
    var z = T2(), B = Lt(z);
    vt(B);
    var Y = w(B, 2), me = w(Y, 2), we = w(me, 2), _e = w(we, 2);
    dt(_e, (Me) => y(q, Me), () => l(q)), K(() => {
      Y.disabled = !l(re), me.disabled = !l(re), we.disabled = !l(re);
    }), en(B, () => l(v), (Me) => y(v, Me)), D("click", Y, () => Ze("file")), D("click", me, () => Ze("folder")), D("click", we, () => l(q)?.click()), D("change", _e, yr), O(M, z);
  };
  ue(Sn, (M) => {
    l(u) === "" && M(ns);
  });
  var is = w(Sn, 2), Ei = w(is, 2);
  k(kn), k(Ae);
  var Ti = w(Ae, 2), an = (M) => {
    var z = I2(), B = A(z), Y = A(B), me = w(Y), we = $(me, !0);
    k(B);
    var _e = w(B, 2);
    vt(_e), dt(_e, (ge) => y(H, ge), () => l(H));
    var Me = w(_e, 2), ze = w(Me, 2);
    k(z), K(() => {
      L(Y, `${l(j) === "file" ? "New file in" : "New folder in"} `), L(we, l(c)), se(_e, "aria-label", l(j) === "file" ? "New file name" : "New folder name");
    }), D("keydown", _e, (ge) => {
      ge.key === "Enter" && (ge.preventDefault(), rt()), ge.key === "Escape" && Nt();
    }), en(_e, () => l(F), (ge) => y(F, ge)), D("click", Me, () => {
      rt();
    }), D("click", ze, Nt), O(M, z);
  };
  ue(Ti, (M) => {
    l(j) && l(re) && M(an);
  });
  var ti = w(Ti, 2), ri = A(ti), Ii = w(A(ri), 2);
  Ke(Ii, 17, () => s, (M) => M.id, (M, z) => {
    var B = Da(), Y = A(B), me = A(Y), we = (ge) => {
      var Be = Rf();
      K(() => se(Be, "src", l(z).image)), O(ge, Be);
    }, _e = (ge) => {
      Bt(ge, {
        get icon() {
          return l(z).icon;
        },
        size: 18
      });
    };
    ue(me, (ge) => {
      l(z).image ? ge(we) : ge(_e, -1);
    }), k(Y);
    var Me = w(Y), ze = $(Me, !0);
    k(B), K(() => {
      Je(B, 1, Kt(l(f) === l(z).id ? "active" : "")), se(B, "data-files-place", l(z).id), L(ze, l(z).label);
    }), D("click", B, () => {
      pe(l(z));
    }), O(M, B);
  });
  var on = w(Ii, 2), ni = A(on), ss = A(ni);
  Bt(ss, {
    icon: "trash",
    size: 18
  }), k(ni);
  var va = w(ni), Mi = $(va);
  k(on);
  var as = w(on, 4);
  Ke(as, 17, () => a, (M) => M.id, (M, z) => {
    var B = Da(), Y = A(B), me = A(Y);
    Bt(me, {
      get icon() {
        return l(z).icon;
      },
      size: 18
    }), k(Y);
    var we = w(Y), _e = $(we, !0);
    k(B), K(() => {
      Je(B, 1, Kt(l(f) === l(z).id ? "active" : "")), se(B, "data-files-place", l(z).id), L(_e, l(z).label);
    }), D("click", B, () => {
      pe(l(z));
    }), O(M, B);
  });
  var Oi = w(as, 4);
  Ke(Oi, 17, () => o, (M) => M.id, (M, z) => {
    var B = Da(), Y = A(B), me = A(Y);
    Bt(me, {
      get icon() {
        return l(z).icon;
      },
      size: 18
    }), k(Y);
    var we = w(Y), _e = $(we, !0);
    k(B), K(() => {
      Je(B, 1, Kt(l(f) === l(z).id ? "active" : "")), se(B, "data-files-place", l(z).id), L(_e, l(z).label);
    }), D("click", B, () => {
      pe(l(z));
    }), O(M, B);
  });
  var Pi = w(Oi, 4);
  Ke(Pi, 17, () => l(Te), (M) => M.id, (M, z) => {
    var B = Da(), Y = A(B), me = A(Y), we = (ge) => {
      var Be = Rf();
      K(() => se(Be, "src", l(z).image)), O(ge, Be);
    }, _e = (ge) => {
      Bt(ge, {
        get icon() {
          return l(z).icon;
        },
        size: 18
      });
    };
    ue(me, (ge) => {
      l(z).image ? ge(we) : ge(_e, -1);
    }), k(Y);
    var Me = w(Y), ze = $(Me, !0);
    k(B), K(() => {
      Je(B, 1, Kt(l(f) === l(z).id ? "active" : "")), se(B, "data-files-place", l(z).id), L(ze, l(z).label);
    }), D("click", B, () => {
      pe(l(z));
    }), O(M, B);
  });
  var zi = w(Pi, 2), ma = w(A(zi), 2), ga = $(ma, !0);
  k(zi), k(ri);
  var wa = w(ri, 2), Ni = A(wa), os = A(Ni), ls = (M) => {
    var z = M2(), B = A(z);
    Bt(B, {
      icon: "network",
      size: 64
    });
    var Y = w(B, 2), me = $(Y, !0), we = w(Y, 2), _e = A(we), Me = w(A(_e)), ze = $(Me, !0);
    k(_e);
    var ge = w(_e, 2), Be = w(A(ge)), wt = $(Be, !0);
    k(ge);
    var bt = w(ge, 2), ft = w(A(bt)), it = $(ft, !0);
    k(bt);
    var st = w(bt, 2), er = w(A(st)), Zt = $(er, !0);
    k(st);
    var ur = w(st, 2), cn = w(A(ur)), $r = $(cn, !0);
    k(ur), k(we), k(z), K(() => {
      L(me, l(fe).online ? "Network is online" : "Network is offline"), L(ze, l(fe).protocol), L(wt, l(fe).host || "Local device"), L(it, l(fe).proxy), L(Zt, l(fe).webSocket), L($r, l(fe).secure ? "Yes" : "No");
    }), O(M, z);
  }, cs = (M) => {
    var z = z2(), B = A(z), Y = (we) => {
      var _e = Xr(), Me = Lt(_e);
      Ke(Me, 16, () => l(p), (ze) => ze, (ze, ge) => {
        var Be = O2(), wt = A(Be);
        Bt(wt, {
          icon: "recent-locations",
          size: 26
        });
        var bt = w(wt, 2), ft = A(bt), it = $(ft, !0), st = w(ft), er = $(st, !0);
        k(bt), k(Be), K((Zt) => {
          se(Be, "data-files-recent-location", ge), L(it, Zt), L(er, ge);
        }, [() => Fe(ge, "")]), D("click", Be, () => {
          Ee(ge);
        }), O(ze, Be);
      }), O(we, _e);
    }, me = (we) => {
      var _e = P2(), Me = A(_e);
      Bt(Me, {
        icon: "recent-locations",
        size: 58
      }), je(2), k(_e), O(we, _e);
    };
    ue(B, (we) => {
      l(p).length ? we(Y) : we(me, -1);
    }), k(z), O(M, z);
  }, ba = (M) => {
    var z = N2();
    O(M, z);
  }, us = (M) => {
    var z = C2(), B = A(z);
    Bt(B, {
      icon: "file",
      size: 54
    });
    var Y = w(B, 2), me = $(Y, !0);
    k(z), K(() => L(me, l(g))), O(M, z);
  }, fs = (M) => {
    var z = Xr(), B = Lt(z), Y = (we) => {
      var _e = $f();
      Ke(_e, 21, () => l(h), (Me) => Me.id, (Me, ze) => {
        var ge = Ff();
        let Be;
        var wt = A(ge), bt = A(wt);
        {
          let st = /* @__PURE__ */ ke(() => di(l(ze).name));
          Bt(bt, {
            get icon() {
              return l(st);
            },
            size: 52
          });
        }
        k(wt);
        var ft = w(wt, 2), it = $(ft, !0);
        k(ge), K(() => {
          Be = Je(ge, 1, "files-tile", null, Be, { selected: l(b) === "trash:" + l(ze).id }), se(ge, "data-trash-item", l(ze).id), se(ge, "title", l(ze).originalPath), L(it, l(ze).name);
        }), D("click", ge, () => {
          y(b, "trash:" + l(ze).id);
        }), D("dblclick", ge, () => {
          nt(l(ze));
        }), O(Me, ge);
      }), k(_e), O(we, _e);
    }, me = (we) => {
      var _e = D2(), Me = A(_e);
      Bt(Me, {
        icon: "trash",
        size: 58
      }), je(2), k(_e), O(we, _e);
    };
    ue(B, (we) => {
      l(h).length ? we(Y) : we(me, -1);
    }), O(M, z);
  }, ds = (M) => {
    var z = $f();
    Ke(z, 21, () => l(Q), (B) => B.key, (B, Y) => {
      var me = Ff();
      let we;
      var _e = A(me), Me = A(_e), ze = (it) => {
        var st = L2();
        K((er) => se(st, "src", er), [() => i(l(Y).path)]), O(it, st);
      }, ge = (it) => {
        var st = R2();
        K(() => se(st, "src", l(E)[l(Y).key])), Jt("error", st, () => et(l(Y).key)), Ha(st), O(it, st);
      }, Be = /* @__PURE__ */ ke(() => Hr(l(Y)) && l(E)[l(Y).key] && !l(_)[l(Y).key]), wt = (it) => {
        {
          let st = /* @__PURE__ */ ke(() => di(l(Y).name));
          Bt(it, {
            get icon() {
              return l(st);
            },
            size: 52
          });
        }
      };
      ue(Me, (it) => {
        l(Y).kind === "dir" ? it(ze) : l(Be) ? it(ge, 1) : it(wt, -1);
      }), k(_e);
      var bt = w(_e, 2), ft = $(bt, !0);
      k(me), K((it) => {
        we = Je(me, 1, "files-tile", null, we, { selected: l(Y).key === l(b) }), se(me, "data-files-entry", l(Y).path), se(me, "data-files-kind", l(Y).kind), se(me, "data-files-type", it), se(me, "title", l(Y).path), L(ft, l(Y).name);
      }, [() => l(Y).kind === "dir" ? "folder" : di(l(Y).name)]), D("click", me, () => {
        $e(l(Y));
      }), D("dblclick", me, () => {
        tt(l(Y));
      }), O(B, me);
    }), k(z), O(M, z);
  }, hs = (M) => {
    var z = F2(), B = A(z), Y = w(B, 2), me = $(Y, !0), we = w(Y, 2), _e = $(we, !0);
    k(z), K((Me, ze, ge) => {
      se(B, "src", Me), L(me, ze), L(_e, ge);
    }, [
      () => i(l(c)),
      () => l(v).trim() ? "No files match this search" : "This folder is empty",
      () => l(v).trim() ? "Try another name." : "Create a file, make a folder, or import files."
    ]), O(M, z);
  };
  ue(os, (M) => {
    l(u) === "network" ? M(ls) : l(u) === "recent-locations" ? M(cs, 1) : l(m) ? M(ba, 2) : l(g) ? M(us, 3) : l(u) === "trash" ? M(fs, 4) : l(Q).length ? M(ds, 5) : M(hs, -1);
  }), k(Ni);
  var ps = w(Ni, 2), ii = (M) => {
    var z = V2(), B = A(z), Y = (we) => {
      var _e = q2(), Me = Lt(_e), ze = A(Me), ge = (at) => {
        var ot = $2();
        K((fr) => se(ot, "src", fr), [() => i(l(ce).path)]), O(at, ot);
      }, Be = (at) => {
        var ot = j2();
        K(() => {
          se(ot, "src", l(I)), se(ot, "alt", l(ce).name);
        }), Jt("error", ot, () => et(l(ce).key)), Ha(ot), O(at, ot);
      }, wt = /* @__PURE__ */ ke(() => Hr(l(ce)) && l(I)), bt = (at) => {
        var ot = B2(), fr = Lt(ot);
        {
          let li = /* @__PURE__ */ ke(() => di(l(ce).name));
          Bt(fr, {
            get icon() {
              return l(li);
            },
            size: 76
          });
        }
        var An = w(fr, 2), oi = (li) => {
          var qo = H2();
          O(li, qo);
        }, Zo = /* @__PURE__ */ ke(() => Hr(l(ce)) && l(_)[l(ce).key]);
        ue(An, (li) => {
          l(Zo) && li(oi);
        }), O(at, ot);
      };
      ue(ze, (at) => {
        l(ce).kind === "dir" ? at(ge) : l(wt) ? at(Be, 1) : at(bt, -1);
      }), k(Me);
      var ft = w(Me, 2), it = $(ft, !0), st = w(ft, 2), er = $(st, !0), Zt = w(st, 2), ur = A(Zt), cn = w(A(ur)), $r = $(cn, !0);
      k(ur);
      var xn = w(ur, 2), Di = (at) => {
        var ot = W2(), fr = w(A(ot)), An = $(fr, !0);
        k(ot), K((oi) => L(An, oi), [() => tc(l(ce).size) || "Empty"]), O(at, ot);
      };
      ue(xn, (at) => {
        l(ce).kind === "file" && at(Di);
      });
      var un = w(xn, 2), Ss = w(A(un)), Ho = $(Ss, !0);
      k(un);
      var Bo = w(un, 2), xs = (at) => {
        var ot = U2(), fr = w(A(ot)), An = $(fr, !0);
        k(ot), K((oi) => L(An, oi), [() => new Date(l(ce).updated).toLocaleDateString()]), O(at, ot);
      };
      ue(Bo, (at) => {
        l(ce).updated && at(xs);
      }), k(Zt);
      var Li = w(Zt, 2), si = A(Li), As = $(si, !0), ai = w(si, 2), Wo = (at) => {
        var ot = Z2();
        D("click", ot, () => {
          yn(l(ce));
        }), O(at, ot);
      };
      ue(ai, (at) => {
        l(ce).kind === "file" && at(Wo);
      });
      var Uo = w(ai, 2);
      k(Li), K((at, ot) => {
        L(it, l(ce).name), L(er, l(ce).path), L($r, at), L(Ho, l(ce).source === "workspace" ? "Workspace" : l(ce).backend === "opfs" ? "OPFS" : l(ce).backend === "indexeddb" ? "IndexedDB" : "Shared files"), L(As, ot);
      }, [() => l(ce).kind === "dir" ? "Folder" : Cf(l(ce).name, l(ce).kind), () => l(ce).kind === "dir" ? "Open folder" : Df(l(ce)) ? "Open in Text Editor" : Hr(l(ce)) ? "View image" : "Open"]), D("click", si, () => {
        Qt();
      }), D("click", Uo, () => {
        sn(l(ce));
      }), O(we, _e);
    }, me = (we) => {
      var _e = G2(), Me = Lt(_e), ze = A(Me);
      {
        let un = /* @__PURE__ */ ke(() => di(l(X).name));
        Bt(ze, {
          get icon() {
            return l(un);
          },
          size: 76
        });
      }
      k(Me);
      var ge = w(Me, 2), Be = $(ge, !0), wt = w(ge, 2), bt = $(wt, !0), ft = w(wt, 2), it = A(ft), st = w(A(it)), er = $(st, !0);
      k(it);
      var Zt = w(it, 2), ur = w(A(Zt)), cn = $(ur, !0);
      k(Zt), k(ft);
      var $r = w(ft, 2), xn = A($r), Di = w(xn, 2);
      k($r), K((un, Ss) => {
        L(Be, l(X).name), L(bt, l(X).originalPath), L(er, un), L(cn, Ss);
      }, [() => new Date(l(X).deletedAt).toLocaleString(), () => tc(l(X).content.length) || "Empty"]), D("click", xn, () => {
        nt(l(X));
      }), D("click", Di, () => {
        Ot(l(X));
      }), O(we, _e);
    };
    ue(B, (we) => {
      l(ce) ? we(Y) : l(X) && we(me, 1);
    }), k(z), O(M, z);
  };
  ue(ps, (M) => {
    (l(ce) || l(X)) && M(ii);
  }), k(wa), k(ti);
  var vs = w(ti, 2), ms = A(vs), gs = A(ms), ln = (M) => {
    var z = Mr();
    K(() => L(z, `${l(h).length ?? ""} item${l(h).length === 1 ? "" : "s"} in Wastebin`)), O(M, z);
  }, ws = (M) => {
    var z = Mr("Network information");
    O(M, z);
  }, bs = (M) => {
    var z = Mr();
    K(() => L(z, `${l(d).length ?? ""} recent file${l(d).length === 1 ? "" : "s"}`)), O(M, z);
  }, _a = (M) => {
    var z = Mr();
    K(() => L(z, `${l(p).length ?? ""} recent location${l(p).length === 1 ? "" : "s"}`)), O(M, z);
  }, Ci = (M) => {
    var z = Mr();
    K(() => L(z, `${l(Q).length ?? ""} item${l(Q).length === 1 ? "" : "s"} in ${l(c) ?? ""}`)), O(M, z);
  };
  ue(gs, (M) => {
    l(u) === "trash" ? M(ln) : l(u) === "network" ? M(ws, 1) : l(u) === "recent-files" ? M(bs, 2) : l(u) === "recent-locations" ? M(_a, 3) : M(Ci, -1);
  }), k(ms);
  var _s = w(ms, 2), ys = $(_s, !0);
  k(vs);
  var ya = w(vs, 2), ks = (M) => {
    var z = K2(), B = A(z), Y = A(B), me = A(Y), we = $(me, !0), _e = w(me, 2);
    k(Y);
    var Me = w(Y, 2), ze = $(Me), ge = w(Me, 2), Be = A(ge), wt = $(Be, !0), bt = w(Be, 2);
    k(ge), k(B), k(z), K(() => {
      se(B, "aria-label", l(x).entry.name), L(we, l(x).entry.name), se(ze, "src", l(x).url), se(ze, "alt", l(x).entry.name), L(wt, l(x).entry.path);
    }), D("click", z, (ft) => {
      ft.target === ft.currentTarget && y(x, null);
    }), D("click", _e, () => {
      y(x, null);
    }), Jt("error", ze, () => et(l(x).entry.key)), Ha(ze), D("click", bt, () => {
      l(x) && yn(l(x).entry);
    }), O(M, z);
  };
  ue(ya, (M) => {
    l(x) && M(ks);
  }), k(J), K(() => {
    ut.disabled = !l(xe), gt.disabled = !l(ee), Je(on, 1, Kt(l(f) === "trash" ? "active" : "")), L(Mi, `Wastebin${l(h).length ? " (" + l(h).length + ")" : ""}`), L(ga, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), L(ys, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB");
  }), D("click", ut, () => {
    P(-1);
  }), D("click", gt, () => {
    P(1);
  }), D("click", is, () => {
    ne(l(ce)?.name);
  }), D("click", Ei, () => {
    Ee(lt, { activeId: "home" });
  }), D("click", on, () => {
    pe({
      id: "trash",
      label: "Wastebin",
      icon: "trash",
      special: "trash"
    });
  }), O(e, J), yt();
}
Ft([
  "click",
  "change",
  "keydown",
  "dblclick"
]);
var X2 = /* @__PURE__ */ Z("<em>•</em>"), Q2 = /* @__PURE__ */ Z('<div class="editor-saveas"><span>Save as</span> <input type="text" data-editor-save-as-input="" aria-label="Save file path"/> <button type="button" class="editor-save" data-editor-save-as-confirm="">Save</button> <button type="button">Cancel</button></div>'), eS = /* @__PURE__ */ Z('<div class="editor-error" role="alert"> </div>'), tS = /* @__PURE__ */ Z('<div class="editor-loading">Loading file…</div>'), rS = /* @__PURE__ */ Z('<textarea class="editor-textarea" data-editor-textarea="" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="Open a file from Files or start typing here."></textarea>'), nS = /* @__PURE__ */ Z('<div class="editor-app"><div class="editor-toolbar"><div class="editor-file"><span class="editor-file-icon"><!></span> <span class="editor-file-copy"><b> <!></b> <small> </small></span></div> <div class="editor-actions"><button type="button" data-editor-new="" title="New file">New</button> <button type="button" data-editor-open-files="" title="Open a file in Files">Open…</button> <button type="button" data-editor-reload="" title="Reload file">Reload</button> <button type="button" data-editor-download="" title="Download file">Download</button> <button type="button" class="editor-save" data-editor-save=""> </button></div></div> <!> <!> <div class="editor-body"><!></div> <div class="editor-status"><span> </span> <span> </span></div></div>');
function iS(e, t) {
  _t(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ U("Untitled.txt"), i = /* @__PURE__ */ U(""), s = /* @__PURE__ */ U("terminal"), a = /* @__PURE__ */ U(void 0), o = /* @__PURE__ */ U(""), c = /* @__PURE__ */ U(""), u = /* @__PURE__ */ U(""), f = /* @__PURE__ */ U(!1), d = /* @__PURE__ */ U(!1), h = /* @__PURE__ */ U(""), p = /* @__PURE__ */ U(""), m = /* @__PURE__ */ U(!1), g = /* @__PURE__ */ U(""), v = /* @__PURE__ */ U(void 0), b = null, E = /* @__PURE__ */ U(1), _ = /* @__PURE__ */ U(1);
  const I = /* @__PURE__ */ ke(() => l(c) !== l(u)), x = /* @__PURE__ */ ke(() => l(c) ? l(c).split(`
`).length : 1), T = /* @__PURE__ */ ke(() => new TextEncoder().encode(l(c)).length), S = /* @__PURE__ */ ke(() => di(l(n) || "Untitled.txt"));
  function j() {
    requestAnimationFrame(() => {
      try {
        l(v)?.focus();
      } catch {
      }
    });
  }
  function F() {
    y(n, "Untitled.txt"), y(i, ""), y(s, "terminal"), y(a, void 0), y(o, "text/plain"), y(c, ""), y(u, ""), y(h, ""), y(p, ""), y(m, !1), r().setWindowTitle(t.win.id, "Text Editor");
  }
  async function H(J) {
    if (!J) {
      b = null, F();
      return;
    }
    b = J.id ?? null, y(f, !0), y(h, ""), y(p, ""), y(m, !1);
    try {
      const Ae = typeof J.content == "string" ? J.content : await Ji(r(), {
        key: "",
        name: J.name,
        kind: "file",
        path: J.path,
        source: J.source,
        backend: J.source,
        workspaceId: J.workspaceId,
        mime: J.mime
      });
      y(n, J.name, !0), y(i, J.path, !0), y(s, J.source, !0), y(a, J.workspaceId, !0), y(o, J.mime || pt(J.name), !0), y(c, Ae, !0), y(u, Ae, !0), r().setWindowTitle(t.win.id, J.name + " — Text Editor"), y(p, "Opened " + J.path), j();
    } catch (Ae) {
      y(n, J.name, !0), y(i, J.path, !0), y(s, J.source, !0), y(a, J.workspaceId, !0), y(o, J.mime || pt(J.name), !0), y(c, ""), y(u, ""), y(h, Ae instanceof Error ? Ae.message : String(Ae), !0), r().setWindowTitle(t.win.id, J.name + " — Text Editor");
    } finally {
      y(f, !1);
    }
  }
  function q() {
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
  async function he() {
    if (!l(d)) {
      if (!l(i)) {
        ie();
        return;
      }
      y(d, !0), y(h, "");
      try {
        const J = await ki(r(), {
          path: l(i),
          source: l(s),
          workspaceId: l(a),
          mime: l(o)
        }, l(c));
        y(u, l(c), !0), y(p, "Saved · " + l(i) + " · " + J.backend.toUpperCase()), q();
      } catch (J) {
        y(h, J instanceof Error ? J.message : String(J), !0);
      } finally {
        y(d, !1);
      }
    }
  }
  function ie() {
    y(g, l(i) || "/home/hummingbird/Workspace/" + (l(n) || "Untitled.txt"), !0), y(m, !0);
  }
  async function C() {
    const J = Ye(l(g));
    if (!J || J === "/") {
      y(h, "Enter a full file path.");
      return;
    }
    y(d, !0), y(h, "");
    try {
      const Ae = J.slice(J.lastIndexOf("/") + 1) || "Untitled.txt";
      let Ve, ut;
      if (Vn(J) === "/home/hummingbird/Workspace") {
        const gt = r().files.find((At) => At.name === Ae);
        if (gt)
          await r().saveWorkspaceFile({
            id: gt.id,
            name: Ae,
            content: l(c),
            mime: pt(Ae)
          }), Ve = "workspace", ut = gt.id;
        else {
          const At = await sp(r(), J, l(c));
          Ve = At.source, ut = At.workspaceId;
        }
      } else
        Ve = (await ki(r(), { path: J }, l(c))).backend === "terminal" ? "terminal" : "vfs", ut = void 0;
      y(n, Ae, !0), y(i, J, !0), y(s, Ve, !0), y(a, ut, !0), y(o, pt(Ae), !0), y(u, l(c), !0), y(m, !1), y(p, "Saved · " + J), r().setWindowTitle(t.win.id, Ae + " — Text Editor"), q();
    } catch (Ae) {
      y(h, Ae instanceof Error ? Ae.message : String(Ae), !0);
    } finally {
      y(d, !1);
    }
  }
  async function oe() {
    l(I) && !await r().confirm({
      title: "Discard changes?",
      message: "Unsaved changes in " + l(n) + " will be lost.",
      confirmLabel: "Discard",
      danger: !0
    }) || (F(), j());
  }
  async function le() {
    l(i) && (l(I) && !await r().confirm({
      title: "Reload file?",
      message: "Unsaved changes in " + l(n) + " will be lost.",
      confirmLabel: "Reload",
      danger: !0
    }) || await H({
      name: l(n),
      path: l(i),
      source: l(s),
      workspaceId: l(a),
      mime: l(o)
    }));
  }
  function be() {
    r().openFilesAt(l(i) ? Vn(l(i)) : lt, l(n));
  }
  function ce() {
    r().downloadBlob(l(n), new Blob([l(c)], { type: l(o) || pt(l(n)) }));
  }
  function X() {
    if (!l(v)) return;
    const J = l(c).slice(0, l(v).selectionStart || 0).split(`
`);
    y(E, J.length, !0), y(_, (J[J.length - 1]?.length || 0) + 1);
  }
  function Q(J) {
    if ((J.ctrlKey || J.metaKey) && !J.altKey && (J.key === "s" || J.key === "S")) {
      J.preventDefault(), he();
      return;
    }
    if (J.key === "Tab" && !J.shiftKey && !J.ctrlKey && !J.metaKey && !J.altKey) {
      if (J.preventDefault(), !l(v)) return;
      const Ae = l(v).selectionStart ?? l(c).length, Ve = l(v).selectionEnd ?? l(c).length;
      y(c, l(c).slice(0, Ae) + "  " + l(c).slice(Ve)), requestAnimationFrame(() => {
        l(v) && (l(v).selectionStart = l(v).selectionEnd = Ae + 2, X());
      });
    }
  }
  lr(() => {
    H(r().editorRequest);
  }), Yt(() => {
    const J = r().editorRequest;
    J && (J.id ?? null) !== b && H(J);
  });
  var xe = nS(), ee = A(xe), re = A(ee), Ce = A(re), fe = A(Ce);
  Bt(fe, {
    get icon() {
      return l(S);
    },
    size: 30
  }), k(Ce);
  var Te = w(Ce, 2), Pe = A(Te), Fe = A(Pe, !0), ve = w(Fe), Ie = (J) => {
    var Ae = X2();
    O(J, Ae);
  };
  ue(ve, (J) => {
    l(I) && J(Ie);
  }), k(Pe);
  var Qe = w(Pe, 2), Ue = $(Qe, !0);
  k(Te), k(re);
  var et = w(re, 2), ct = A(et), N = w(ct, 2), ne = w(N, 2), Ee = w(ne, 2), P = w(Ee, 2), V = $(P, !0);
  k(et), k(ee);
  var pe = w(ee, 2), $e = (J) => {
    var Ae = Q2(), Ve = w(A(Ae), 2);
    vt(Ve);
    var ut = w(Ve, 2), gt = w(ut, 2);
    k(Ae), K(() => ut.disabled = l(d)), D("keydown", Ve, (At) => {
      At.key === "Enter" && (At.preventDefault(), C()), At.key === "Escape" && y(m, !1);
    }), en(Ve, () => l(g), (At) => y(g, At)), D("click", ut, () => {
      C();
    }), D("click", gt, () => {
      y(m, !1), y(h, "");
    }), O(J, Ae);
  };
  ue(pe, (J) => {
    l(m) && J($e);
  });
  var tt = w(pe, 2), Ze = (J) => {
    var Ae = eS(), Ve = $(Ae, !0);
    K(() => L(Ve, l(h))), O(J, Ae);
  };
  ue(tt, (J) => {
    l(h) && J(Ze);
  });
  var rt = w(tt, 2), Nt = A(rt), yr = (J) => {
    var Ae = tS();
    O(J, Ae);
  }, yn = (J) => {
    var Ae = rS();
    wm(Ae), dt(Ae, (Ve) => y(v, Ve), () => l(v)), K(() => se(Ae, "aria-label", "Editing " + l(n))), D("keydown", Ae, Q), D("keyup", Ae, X), D("click", Ae, X), D("input", Ae, X), en(Ae, () => l(c), (Ve) => y(c, Ve)), O(J, Ae);
  };
  ue(Nt, (J) => {
    l(f) ? J(yr) : J(yn, -1);
  }), k(rt);
  var sn = w(rt, 2), Qt = A(sn), nt = $(Qt, !0), Ot = w(Qt, 2), cr = $(Ot);
  k(sn), k(xe), K((J) => {
    L(Fe, l(n)), L(Ue, l(i) || "Not saved yet"), ne.disabled = !l(i) || l(f), P.disabled = l(d) || l(f), L(V, l(d) ? "Saving…" : "Save"), L(nt, l(p) || (l(I) ? "Unsaved changes" : l(i) ? "Ready" : "Start typing or open a file")), L(cr, `${l(x) ?? ""} lines · Ln ${l(E) ?? ""}, Col ${l(_) ?? ""} · ${J ?? ""}${l(o) ? " · " + l(o) : ""}`);
  }, [() => tc(l(T)) || "0 B"]), D("click", ct, () => {
    oe();
  }), D("click", N, be), D("click", ne, () => {
    le();
  }), D("click", Ee, ce), D("click", P, () => {
    he();
  }), O(e, xe), yt();
}
Ft([
  "click",
  "keydown",
  "keyup",
  "input"
]);
var sS = /* @__PURE__ */ Z('<button type="button"> </button>'), aS = /* @__PURE__ */ Z('<div class="calculator-app"><input class="calculator-display" id="calc-display" readonly=""/> <div class="calculator-keys"></div></div>');
function oS(e, t) {
  _t(t, !0);
  let r = /* @__PURE__ */ U("");
  const n = /* @__PURE__ */ ke(() => l(r) || "0");
  function i(h) {
    if (!/^[\d\s()+\-*/%.]+$/.test(h)) throw new Error("Invalid input");
    const p = h.match(/(?:\d+\.?\d*|\.\d+)|[()+\-*/%]/g);
    if (!p || p.join("") !== h.replace(/\s+/g, "")) throw new Error("Invalid input");
    const m = [], g = [], v = {
      "+": 1,
      "-": 1,
      "*": 2,
      "/": 2,
      "%": 2,
      neg: 3
    };
    let b = "start";
    const E = () => {
      const _ = g.pop();
      if (_ === "neg") {
        m.push(-m.pop());
        return;
      }
      const I = m.pop(), x = m.pop();
      if (x === void 0 || I === void 0) throw new Error("Incomplete expression");
      m.push(_ === "+" ? x + I : _ === "-" ? x - I : _ === "*" ? x * I : _ === "/" ? x / I : x % I);
    };
    for (const _ of p) if (/^\d/.test(_) || /^\.\d/.test(_))
      m.push(Number(_)), b = "value";
    else if (_ === "(")
      g.push(_), b = "open";
    else if (_ === ")") {
      for (; g.length && g.at(-1) !== "("; ) E();
      if (g.pop() !== "(") throw new Error("Mismatched parentheses");
      b = "value";
    } else {
      let I = _;
      if (I === "-" && [
        "start",
        "operator",
        "open"
      ].includes(b) && (I = "neg"), I !== "neg") for (; g.length && g.at(-1) !== "(" && (v[g.at(-1)] || 0) >= (v[I] || 0); ) E();
      g.push(I), b = "operator";
    }
    for (; g.length; ) {
      if (g.at(-1) === "(") throw new Error("Mismatched parentheses");
      E();
    }
    if (m.length !== 1 || !Number.isFinite(m[0])) throw new Error("Cannot calculate");
    return Number(m[0].toPrecision(11)).toString();
  }
  function s(h) {
    if (h === "C") y(r, "");
    else if (h === "⌫") y(r, l(r).slice(0, -1), !0);
    else if (h === "=") try {
      y(r, i(l(r)), !0);
    } catch {
      o();
    }
    else h === "±" ? y(r, l(r).startsWith("-") ? l(r).slice(1) : "-" + l(r), !0) : y(r, l(r) + ({
      "÷": "/",
      "×": "*",
      "−": "-"
    }[h] || h));
  }
  let a = /* @__PURE__ */ U("");
  function o() {
    y(a, "Error"), y(r, ""), setTimeout(() => {
      y(a, "");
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
  var u = aS(), f = A(u);
  vt(f);
  var d = w(f, 2);
  Ke(d, 21, () => c, (h) => h[0], (h, p) => {
    var m = sS(), g = $(m, !0);
    K(() => {
      Je(m, 1, Kt(l(p)[1])), se(m, "data-calc", l(p)[0]), L(g, l(p)[0]);
    }), D("click", m, () => s(l(p)[0])), O(h, m);
  }), k(d), k(u), K(() => Ba(f, l(a) || l(n))), O(e, u), yt();
}
Ft(["click"]);
function Js(e) {
  return new URL(e, document.baseURI).href;
}
var La = null, Ra = null;
function ic(e) {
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
function lS(e) {
  return new Promise((t) => {
    if (document.querySelector(`link[data-humming-asset="${e}"]`)) {
      t();
      return;
    }
    const r = document.createElement("link");
    r.rel = "stylesheet", r.href = e, r.dataset.hummingAsset = e, r.onload = () => t(), r.onerror = () => t(), document.head.append(r);
  });
}
function cS() {
  return La || (La = (async () => {
    const e = lS(Js("./assets/xterm/xterm.css"));
    if (await ic(Js("./assets/xterm/xterm.js")), await ic(Js("./assets/xterm/addon-fit.js")), await e, !window.Terminal) throw new Error("The terminal emulator did not load.");
  })().catch((e) => {
    throw La = null, e;
  })), La;
}
function fp() {
  return Ra || (Ra = ic(Js("./assets/nano/nano.js")).then(() => {
    if (!window.createNanoModule) throw new Error("The GNU nano module did not load.");
  }).catch((e) => {
    throw Ra = null, e;
  })), Ra;
}
var Vr = null;
async function uS() {
  return await fp(), window.createNanoModule({
    nanoHooks: {
      readByte: () => Vr ? Vr.readByte() : Promise.resolve(-1),
      readPending: () => Vr ? Vr.readPending() : -1,
      write: (e, t) => Vr?.write(e, t)
    },
    locateFile: (e) => Js("./assets/nano/" + e)
  });
}
async function fS(e) {
  const { shell: t, mount: r, onExit: n } = e;
  await Promise.all([cS(), fp()]);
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
  const f = await uS(), d = await t.nanoMirror(), h = t.nanoSyncRoots(), p = new Set(d.directories);
  try {
    f.FS.mkdirTree("/home/hummingbird");
  } catch {
  }
  for (const Q of d.directories) try {
    f.FS.mkdirTree(Q);
  } catch {
  }
  for (const [Q, xe] of Object.entries(d.files)) try {
    f.FS.readFile(Q, { encoding: "utf8" }) !== xe && f.FS.writeFile(Q, xe);
  } catch {
    try {
      f.FS.writeFile(Q, xe);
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
  const g = [], v = [];
  let b = !1, E = !1, _ = !1, I = null, x = null;
  const T = new TextDecoder("utf-8"), S = new TextEncoder(), j = { dispose() {
  } }, F = { dispose() {
  } }, H = typeof ResizeObserver < "u" ? new ResizeObserver(() => he()) : null;
  let q = 0;
  function he() {
    b || (q && cancelAnimationFrame(q), q = requestAnimationFrame(() => {
      q = 0, u();
    }));
  }
  function ie(Q) {
    if (!b)
      for (const xe of S.encode(Q)) v.length ? v.shift()(xe) : g.push(xe);
  }
  function C() {
    v.length && v.shift()(-2);
  }
  const oe = {
    readByte() {
      return g.length ? Promise.resolve(g.shift()) : b ? Promise.resolve(-1) : new Promise((Q) => v.push(Q));
    },
    readPending() {
      return g.length ? g.shift() : -1;
    },
    write(Q, xe) {
      const ee = T.decode(xe, { stream: !0 });
      ee && (ee.includes("\x1B[?1049h") && (_ = !0), o.write(ee), _ && ee.includes("\x1B[?1049l") && !I && !b && (I = setTimeout(() => {
        be(0, "");
      }, 60)));
    }
  };
  Vr = oe, j.dispose = o.onData((Q) => ie(Q)).dispose, F.dispose = o.onResize(() => {
    if (!(!E || b)) {
      try {
        f._nano_send_winch?.();
      } catch {
      }
      C();
    }
  }).dispose, H && H.observe(r);
  async function le() {
    const Q = [], xe = [], ee = /* @__PURE__ */ new Set(), re = /* @__PURE__ */ new Map(), Ce = (fe) => {
      let Te = [];
      try {
        Te = f.FS.readdir(fe);
      } catch {
        return;
      }
      for (const Pe of Te) {
        if (Pe === "." || Pe === "..") continue;
        const Fe = fe === "/" ? "/" + Pe : fe + "/" + Pe;
        let ve;
        try {
          ve = f.FS.stat(Fe);
        } catch {
          continue;
        }
        if (f.FS.isDir(ve.mode))
          ee.has(Fe) || (ee.add(Fe), Ce(Fe));
        else try {
          const Ie = f.FS.readFile(Fe, { encoding: "utf8" });
          typeof Ie == "string" && re.set(Fe, Ie);
        } catch {
        }
      }
    };
    for (const fe of h) try {
      f.FS.isDir(f.FS.stat(fe).mode) && Ce(fe);
    } catch {
    }
    for (const fe of ee)
      p.has(fe) || fe === "/home/hummingbird" || fe === "/home/hummingbird/Workspace" || fe === "/tmp" || await t.nanoMakeDir(fe);
    for (const [fe, Te] of re)
      if (!(fe.endsWith(".swp") || /\/\.[^/]+\.swp$/.test(fe)) && !(Object.prototype.hasOwnProperty.call(d.files, fe) && d.files[fe] === Te))
        try {
          await t.nanoWrite(fe, Te), Q.push(fe);
        } catch {
        }
    for (const fe of Object.keys(d.files))
      if (!re.has(fe) && h.some((Te) => fe === Te || fe.startsWith(Te + "/")))
        try {
          await t.nanoDelete(fe), xe.push(fe);
        } catch {
        }
    return {
      changed: Q,
      removed: xe
    };
  }
  async function be(Q, xe) {
    if (b) return;
    b = !0, E = !1, I && clearTimeout(I), x && clearTimeout(x), q && cancelAnimationFrame(q), H?.disconnect();
    try {
      j.dispose();
    } catch {
    }
    try {
      F.dispose();
    } catch {
    }
    for (const re of v.splice(0)) re(-1);
    Vr === oe && (Vr = null);
    let ee = [];
    try {
      const re = await le();
      ee = [...re.changed, ...re.removed];
    } catch {
    }
    try {
      o.write(`\r
`);
    } catch {
    }
    await new Promise((re) => setTimeout(re, 30));
    try {
      o.dispose();
    } catch {
    }
    n({
      exitCode: Q,
      message: xe,
      changed: ee
    });
  }
  try {
    o.focus();
  } catch {
  }
  const ce = t.nanoResolveArgs(e.args);
  E = !0;
  try {
    f.callMain(ce);
  } catch (Q) {
    return await be(1, Q instanceof Error ? Q.message : String(Q)), {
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
  x = setTimeout(() => {
    b || X() || be(1, _ ? "" : "GNU nano exited before the interface opened.");
  }, 1200);
  function X() {
    return _ ? !0 : v.length > 0 || g.length > 0;
  }
  return {
    focus() {
      try {
        o.focus();
      } catch {
      }
    },
    paste(Q) {
      try {
        o.paste(Q);
      } catch {
        ie(Q);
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
      if (!b) {
        b = !0, E = !1;
        for (const Q of v.splice(0)) Q(-1);
        Vr === oe && (Vr = null), H?.disconnect(), le().catch(() => {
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
var dS = /* @__PURE__ */ Z('<p class="terminal-banner">HummingOS terminal</p>'), hS = /* @__PURE__ */ Z('<p class="console-boot"> </p>'), pS = /* @__PURE__ */ Z('<div class="terminal-command-line"><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <span class="terminal-command-text"> </span></div>'), vS = /* @__PURE__ */ Z("<pre> </pre>"), mS = /* @__PURE__ */ Z('<div class="console-output" id="console-output" role="log" aria-label="Terminal scrollback"><!> <!> <!> <form><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <input id="console-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"/></form></div>'), gS = /* @__PURE__ */ Z('<div class="console-nano-loading" role="status">Starting GNU nano…</div>'), wS = /* @__PURE__ */ Z('<div class="console-nano-shell" data-console-nano="true"><!> <div class="console-nano-terminal"></div></div>'), bS = /* @__PURE__ */ Z('<div class="console-app" role="application" aria-label="Console"><!> <div class="terminal-context-menu" id="terminal-context-menu" role="menu" tabindex="-1"><button type="button" data-terminal-action="copy" role="menuitem">Copy selected text</button> <button type="button" data-terminal-action="paste" role="menuitem">Paste</button> <button type="button" data-terminal-action="select-all" role="menuitem">Select all</button> <div class="terminal-context-divider"></div> <button type="button" data-terminal-action="clear" role="menuitem">Clear scrollback</button> <button type="button" data-terminal-action="reset" role="menuitem">Reset terminal</button></div> <span aria-hidden="true"></span></div>');
function _S(e, t) {
  _t(t, !0);
  const r = t1(t.api), n = Ai(() => Array.isArray(t.api.bootLog) ? t.api.bootLog : []);
  let i = /* @__PURE__ */ U(We([])), s = /* @__PURE__ */ U(!0), a = /* @__PURE__ */ U(!0), o = /* @__PURE__ */ U(!1), c = /* @__PURE__ */ U(""), u = /* @__PURE__ */ U(We(r.promptPath())), f = /* @__PURE__ */ U(!1), d = /* @__PURE__ */ U(0), h = /* @__PURE__ */ U(0), p = /* @__PURE__ */ U(!1), m = /* @__PURE__ */ U(null), g = /* @__PURE__ */ U(!1), v = /* @__PURE__ */ U(""), b = null, E, _, I, x, T, S, j = 0, F = !1;
  function H() {
    I && (I.scrollTop = I.scrollHeight);
  }
  function q() {
    y(f, !1);
  }
  function he(P, V) {
    !S || !_ || (S.style.left = Math.max(0, Math.min(_.clientWidth - 9, P)) + "px", S.style.top = Math.max(0, Math.min(_.clientHeight - 18, V)) + "px", y(p, !0));
  }
  function ie() {
    const P = x;
    if (!P?.isConnected || !_) return;
    const V = document.createElement("canvas").getContext("2d");
    if (!V) return;
    V.font = getComputedStyle(P).font;
    const pe = P.getBoundingClientRect(), $e = _.getBoundingClientRect(), tt = P.selectionStart ?? P.value.length, Ze = P.value.slice(0, tt);
    he(pe.left - $e.left + V.measureText(Ze).width - P.scrollLeft, pe.top - $e.top + 1);
  }
  function C() {
    const P = x;
    if (!P || P.disabled) return;
    P.focus({ preventScroll: !0 });
    const V = P.value.length;
    try {
      P.setSelectionRange(V, V);
    } catch {
    }
    requestAnimationFrame(() => {
      F || ie();
    });
  }
  function oe(P) {
    P.length && y(i, [...l(i), ...P], !0);
  }
  async function le(P) {
    if (P.preventDefault(), l(o) || F) return;
    q();
    const V = l(c).trim();
    if (!V) {
      y(c, ""), await tr(), H(), C();
      return;
    }
    const pe = r.promptPath();
    y(o, !0);
    const $e = await r.submit(V);
    if (!F) {
      if ($e.run?.kind === "nano") {
        j += 1, oe([{
          id: -j,
          kind: "command",
          text: V,
          promptPath: pe
        }]), y(u, r.promptPath(), !0), y(c, ""), y(o, !1), y(p, !1), q(), y(m, {
          args: $e.run.args,
          cwd: $e.run.cwd
        }, !0), y(g, !0), y(v, ""), await tr(), H(), await be();
        return;
      }
      $e.clear ? (y(i, [], !0), y(s, !!$e.showBanner, !0), y(a, !1)) : (j += 1, oe([{
        id: -j,
        kind: "command",
        text: V,
        promptPath: pe
      }, ...$e.entries])), y(u, r.promptPath(), !0), y(c, ""), y(o, !1), await tr(), H(), C();
    }
  }
  async function be() {
    const P = l(m);
    if (!(!P || !E))
      try {
        b && (b.kill(), b = null);
        const V = await fS({
          shell: r,
          args: P.args,
          cwd: P.cwd,
          mount: E,
          onExit: (pe) => {
            ce(pe);
          }
        });
        if (F || !l(m) || P !== l(m)) {
          V.kill();
          return;
        }
        b = V, y(g, !1), V.focus();
      } catch (V) {
        y(g, !1), b = null, await ce({
          exitCode: 1,
          message: V instanceof Error ? V.message : String(V),
          changed: []
        });
      }
  }
  async function ce(P) {
    if (b = null, y(m, null), y(g, !1), F) return;
    const V = P.changed.length ? " · " + P.changed.length + " file" + (P.changed.length === 1 ? "" : "s") + " saved" : "", pe = P.message ? P.message : "GNU nano closed" + V;
    oe([{
      id: -++j,
      kind: P.exitCode ? "error" : "muted",
      text: pe
    }]), y(u, r.promptPath(), !0), await tr(), H(), C();
  }
  async function X(P) {
    if (P.key === "ArrowUp") {
      const V = r.historyUp();
      if (V !== null) {
        P.preventDefault(), y(c, V, !0), await tr();
        const pe = l(c).length;
        try {
          x.setSelectionRange(pe, pe);
        } catch {
        }
        requestAnimationFrame(() => ie());
      }
    } else if (P.key === "ArrowDown") {
      const V = r.historyDown();
      if (V !== null) {
        P.preventDefault(), y(c, V, !0), await tr();
        const pe = l(c).length;
        try {
          x.setSelectionRange(pe, pe);
        } catch {
        }
        requestAnimationFrame(() => ie());
      }
    } else if (P.key === "Tab") {
      P.preventDefault();
      const V = x?.selectionStart ?? l(c).length, pe = r.complete(l(c), V);
      pe.printed && oe([{
        id: -++j,
        kind: "muted",
        text: pe.printed
      }]), y(c, pe.value, !0), await tr();
      try {
        x.setSelectionRange(pe.cursor, pe.cursor);
      } catch {
      }
      H(), ie();
    } else (P.ctrlKey || P.metaKey) && P.key.toLowerCase() === "l" ? (P.preventDefault(), y(i, [], !0), y(s, !1), y(a, !1), await tr(), H(), C()) : P.key === "Escape" && q();
  }
  function Q(P) {
    P.key === "Escape" && q();
  }
  async function xe(P) {
    if (T?.contains(P.target)) return;
    if (l(m)) {
      if (P.target?.closest(".terminal-context-menu")) return;
      b?.focus();
      return;
    }
    const V = x;
    if (!(!V || V.disabled)) {
      if (P.target === V) {
        requestAnimationFrame(() => ie());
        return;
      }
      window.getSelection()?.toString() || C();
    }
  }
  function ee(P) {
    l(f) && T && !T.contains(P.target) && q();
  }
  function re() {
    ie();
  }
  function Ce(P) {
    P.target === x && ie();
  }
  function fe(P) {
    P.target === x && ie();
  }
  function Te(P) {
    if (P.preventDefault(), !_) return;
    const V = _.getBoundingClientRect();
    y(d, Math.max(4, Math.min(V.width - 196, P.clientX - V.left)), !0), y(h, Math.max(4, Math.min(V.height - 214, P.clientY - V.top)), !0), y(f, !0);
  }
  async function Pe() {
    let P = (l(m) && b ? b.getSelection() : "") || window.getSelection()?.toString() || "";
    const V = x;
    if (!P && V && V.selectionStart !== V.selectionEnd && (P = V.value.slice(V.selectionStart ?? 0, V.selectionEnd ?? 0)), !P) {
      t.api.showToast("Select terminal text to copy.");
      return;
    }
    try {
      await navigator.clipboard.writeText(P), t.api.showToast("Copied selected text.");
    } catch {
      const pe = document.createElement("textarea");
      pe.value = P, document.body.append(pe), pe.select();
      try {
        document.execCommand("copy"), t.api.showToast("Copied selected text.");
      } catch {
        t.api.showToast("Clipboard access was blocked.");
      }
      pe.remove();
    }
  }
  async function Fe() {
    const P = x;
    if (!(!l(m) && !P))
      try {
        const V = await navigator.clipboard.readText();
        if (l(m) && b) {
          b.focus(), b.paste(V);
          return;
        }
        if (!P) return;
        P.focus();
        const pe = P.selectionStart ?? P.value.length, $e = P.selectionEnd ?? P.value.length;
        P.setRangeText(V, pe, $e, "end"), y(c, P.value, !0), requestAnimationFrame(() => ie());
      } catch {
        t.api.showToast("Clipboard access was blocked. Use Ctrl+V in the prompt.");
      }
  }
  function ve() {
    if (!I) return;
    const P = document.createRange();
    P.selectNodeContents(I);
    const V = window.getSelection();
    V && (V.removeAllRanges(), V.addRange(P));
  }
  async function Ie(P) {
    q(), !(l(m) && (P === "clear" || P === "reset" || P === "select-all")) && (P === "copy" ? await Pe() : P === "paste" ? await Fe() : P === "select-all" ? ve() : P === "clear" ? (y(i, [], !0), y(s, !1), y(a, !1)) : P === "reset" && (y(i, [], !0), y(a, !1), y(s, !0), await tr(), H(), C()), (P === "copy" || P === "paste" || P === "select-all") && (await tr(), ie()));
  }
  function Qe(P) {
    const V = P.target.closest("[data-terminal-action]");
    V?.dataset.terminalAction && Ie(V.dataset.terminalAction);
  }
  lr(() => {
    const P = () => {
      x === document.activeElement && ie();
    };
    return window.addEventListener("resize", P), H(), C(), () => {
      F = !0, b && (b.kill(), b = null), window.removeEventListener("resize", P);
    };
  });
  var Ue = bS(), et = A(Ue), ct = (P) => {
    var V = mS(), pe = A(V), $e = (nt) => {
      var Ot = dS();
      O(nt, Ot);
    };
    ue(pe, (nt) => {
      l(s) && nt($e);
    });
    var tt = w(pe, 2), Ze = (nt) => {
      var Ot = Xr(), cr = Lt(Ot);
      Ke(cr, 17, () => n, so, (J, Ae) => {
        var Ve = hS(), ut = $(Ve, !0);
        K((gt) => L(ut, gt), [() => Q0(l(Ae))]), O(J, Ve);
      }), O(nt, Ot);
    };
    ue(tt, (nt) => {
      l(a) && nt(Ze);
    });
    var rt = w(tt, 2);
    Ke(rt, 17, () => l(i), (nt) => nt.id, (nt, Ot) => {
      var cr = Xr(), J = Lt(cr), Ae = (ut) => {
        var gt = pS(), At = A(gt), ei = w(A(At), 2), kr = $(ei, !0);
        je(), k(At);
        var kn = w(At, 2), Sn = $(kn, !0);
        k(gt), K(() => {
          L(kr, l(Ot).promptPath), L(Sn, l(Ot).text);
        }), O(ut, gt);
      }, Ve = (ut) => {
        var gt = vS(), At = $(gt, !0);
        K(() => {
          Je(gt, 1, "terminal-result" + (l(Ot).kind === "error" ? " terminal-error" : l(Ot).kind === "muted" ? " terminal-muted" : l(Ot).kind === "hummingfetch" ? " hummingfetch-output" : "")), L(At, l(Ot).text);
        }), O(ut, gt);
      };
      ue(J, (ut) => {
        l(Ot).kind === "command" ? ut(Ae) : ut(Ve, -1);
      }), O(nt, cr);
    });
    var Nt = w(rt, 2), yr = A(Nt), yn = w(A(yr), 2), sn = $(yn, !0);
    je(), k(yr);
    var Qt = w(yr, 2);
    vt(Qt), dt(Qt, (nt) => x = nt, () => x), k(Nt), k(V), dt(V, (nt) => I = nt, () => I), K(() => {
      Je(Nt, 1, Kt(l(o) ? "console-form terminal-submitted-line" : "console-form")), L(sn, l(u)), Qt.disabled = l(o), Je(Qt, 1, Kt(l(o) ? "terminal-submitted-input" : void 0));
    }), Jt("submit", Nt, le), D("keydown", Qt, X), en(Qt, () => l(c), (nt) => y(c, nt)), O(P, V);
  }, N = (P) => {
    var V = wS(), pe = A(V), $e = (Ze) => {
      var rt = gS();
      O(Ze, rt);
    };
    ue(pe, (Ze) => {
      l(g) && Ze($e);
    });
    var tt = w(pe, 2);
    dt(tt, (Ze) => E = Ze, () => E), k(V), O(P, V);
  };
  ue(et, (P) => {
    l(m) ? P(N, -1) : P(ct);
  });
  var ne = w(et, 2);
  dt(ne, (P) => T = P, () => T);
  var Ee = w(ne, 2);
  dt(Ee, (P) => S = P, () => S), k(Ue), dt(Ue, (P) => _ = P, () => _), K(() => {
    se(ne, "hidden", !l(f)), Wn(ne, `left:${l(d) ?? ""}px;top:${l(h) ?? ""}px`), Je(Ee, 1, Kt(l(p) ? "terminal-floating-cursor is-visible" : "terminal-floating-cursor"));
  }), D("contextmenu", Ue, Te), D("click", Ue, xe), D("pointerdown", Ue, ee), D("keydown", Ue, Q), D("input", Ue, re), D("keyup", Ue, Ce), D("focusin", Ue, fe), D("click", ne, Qe), D("keydown", ne, Q), O(e, Ue), yt();
}
Ft([
  "contextmenu",
  "click",
  "pointerdown",
  "keydown",
  "input",
  "keyup",
  "focusin"
]);
var bl = /* @__PURE__ */ new Map(), yS = /* @__PURE__ */ Z('<button type="button"> </button>'), kS = /* @__PURE__ */ Z('<img alt=""/>'), SS = /* @__PURE__ */ Z('<button type="button" class="settings-picture-button">Remove picture</button>'), xS = /* @__PURE__ */ Z('<small class="settings-inline-note">Sign in first to save a profile picture.</small>'), AS = /* @__PURE__ */ Z('<p class="settings-avatar-error" role="alert"> </p>'), ES = /* @__PURE__ */ Z("<option> </option>"), TS = /* @__PURE__ */ Z('<button type="button"><i></i> </button>'), IS = /* @__PURE__ */ Z('<button type="button"><img class="wall-swatch" alt="" loading="lazy" decoding="async"/> <b> </b></button>'), MS = /* @__PURE__ */ Z('<div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small> <button type="button" class="settings-link">Refresh</button></div>'), OS = /* @__PURE__ */ Z('<span class="settings-app-icon"><!></span>'), PS = /* @__PURE__ */ Z('<label><input type="checkbox"/> <span> </span></label>'), zS = /* @__PURE__ */ Z('<div class="settings-app-perms"></div>'), NS = /* @__PURE__ */ Z('<p class="settings-app-noperms">No permissions requested.</p>'), CS = /* @__PURE__ */ Z('<div class="settings-app-card"><div class="settings-app-head"><!> <div class="settings-app-title"><b> </b> <small> </small></div></div> <p> </p> <!> <div class="settings-app-actions"><button type="button">Open</button> <button type="button" class="settings-uninstall">Uninstall</button></div></div>'), DS = /* @__PURE__ */ Z('<div class="settings-apps"></div>'), LS = /* @__PURE__ */ Z('<p class="settings-apps-empty">No installed applications yet.</p>'), RS = /* @__PURE__ */ Z('<p class="settings-inline-note" id="disk-note"> </p>'), FS = /* @__PURE__ */ Z('<div class="settings-app"><aside class="settings-sidebar"><b>Settings</b> <!></aside> <div class="settings-page"><section class="settings-account" id="settings-account"><h2>Account</h2> <div class="settings-account-row"><span class="settings-account-avatar" aria-hidden="true"><!></span> <div class="settings-account-info"><b> </b> <small> </small></div> <button type="button" class="settings-signin" data-action="signin"> </button></div> <div class="settings-picture-actions"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden=""/> <button type="button" class="settings-picture-button"> </button> <!> <!></div> <!> <label class="setting-check"><span><b>Login screen when HummingOS opens</b><small>Show the login screen at startup. You can still continue without an account.</small></span> <input id="lock-on-open" type="checkbox"/></label> <p>Signing in is optional. Use the sign-in button above, or press the Windows key and choose Sign in. Logging out locks the desktop.</p> <label class="setting-check settings-select-row"><span><b>Automatic locking</b><small>Lock the desktop to the login screen after this time without activity. Choose Off to disable automatic locking.</small></span> <select id="auto-lock-minutes"></select></label></section> <section id="settings-appearance"><h2>Appearance</h2> <p>Choose a theme.</p> <div class="theme-grid"></div> <label class="setting-range"><span><b>Accent color</b><small>Highlight color for buttons, links and selected items.</small></span> <input type="color" id="accent-color"/></label> <label class="setting-check settings-select-row"><span><b>Text size</b><small>Scale text in the desktop and apps.</small></span> <select id="font-scale"><option>Small (90%)</option><option>Normal (100%)</option><option>Large (110%)</option><option>Extra large (120%)</option></select></label> <label class="setting-check settings-select-row"><span><b>Desktop zoom</b><small>Scale the whole desktop.</small></span> <select id="zoom-level"><option>75%</option><option>80%</option><option>90%</option><option>100%</option><option>110%</option><option>125%</option><option>150%</option></select></label> <label class="setting-check"><span><b>Animations</b><small>Animate windows, menus and panels.</small></span> <input id="animations" type="checkbox"/></label></section> <section id="settings-background"><h2>Desktop background</h2> <p>Choose a desktop background.</p> <div class="wall-grid"></div> <div class="wall-apply-row"><span> </span> <button type="button" data-wall-apply="">Apply</button></div></section> <section id="settings-taskbar"><h2>Home taskbar</h2> <div class="theme-grid taskbar-mode-grid"><button type="button" data-taskbar-mode="docked"><i class="swatch docked"></i>Docked</button> <button type="button" data-taskbar-mode="floating"><i class="swatch floating"></i>Floating island</button></div> <label class="setting-check"><span><b>Liquid glass</b><small>Use a clear, blurred glass panel with a bright top edge.</small></span> <input id="taskbar-liquid-glass" type="checkbox"/></label> <label class="setting-check"><span><b>Automatically hide Home taskbar</b><small>Move the pointer to the bottom edge to reveal it.</small></span> <input id="taskbar-autohide" type="checkbox"/></label> <label class="setting-range"><span><b>Taskbar transparency</b><small>Drag right to make the taskbar panel more transparent. It works with docked, floating island and liquid glass modes.</small></span> <input id="taskbar-transparency" type="range" min="0" max="90" step="1"/> <output id="taskbar-transparency-value"> </output></label> <label class="setting-check settings-select-row"><span><b>Icon size</b><small>Change the size of taskbar icons.</small></span> <select id="taskbar-icon-size"><option>Small</option><option>Normal</option><option>Large</option></select></label> <label class="setting-check"><span><b>Show seconds in clock</b><small>Show seconds in the taskbar and lock screen clock.</small></span> <input id="taskbar-show-seconds" type="checkbox"/></label> <label class="setting-check"><span><b>24-hour clock</b><small>Use a 24-hour time format.</small></span> <input id="clock-24h" type="checkbox"/></label></section> <section id="settings-desktop"><h2>Desktop</h2> <label class="setting-check"><span><b>Show desktop icons</b><small>Show application icons on the desktop.</small></span> <input id="show-desktop-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Reduce motion</b><small>Shorten transitions and animations.</small></span> <input id="reduce-motion" type="checkbox"/></label> <div class="settings-action-row"><button type="button" class="settings-startup">Reset desktop settings</button></div></section> <section id="settings-browser"><h2>Browser opening</h2> <label class="field"><b>Open Browser in</b> <select id="browser-open-mode"><option>Normal page</option><option>about:blank</option><option>blob:</option></select></label> <label class="setting-check"><span><b>Automatically use this opening mode</b><small>Apply the selected wrapper every time Browser opens.</small></span> <input id="browser-auto-open" type="checkbox"/></label> <p>Changes apply the next time Browser opens.</p></section> <section id="settings-applications"><h2>Applications</h2> <p>Install <b>.hmng</b> executables or HTML apps. They appear in the launcher.</p> <div class="settings-app-actions"><input type="file" accept=".hmng,application/x-hummingos-package" hidden=""/> <input type="file" accept=".html,.htm,text/html" hidden=""/> <button type="button" class="settings-startup">Install .hmng package</button> <button type="button" class="settings-startup">Import HTML app</button></div> <!> <!></section> <section id="settings-files"><h2>Files &amp; disk</h2> <p>Open <b>Root file system</b> in Files to browse and edit desktop, app and cache files.</p> <label class="setting-range"><span><b>Disk size</b><small>Set the virtual disk size. The browser sets the real storage limit for this site.</small></span> <input id="disk-size" type="number" min="1" max="1024" step="1"/> <output>GB</output></label> <div class="settings-action-row"><button type="button" class="settings-startup" id="disk-apply"> </button> <button type="button" class="settings-startup">Refresh storage</button></div> <!> <div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small></div> <div class="settings-action-row"><button type="button" class="settings-startup settings-logout">Clear browser data</button></div></section> <section id="settings-network"><h2>Network</h2> <p>Connection details come from the browser.</p> <dl class="settings-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Origin</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div></dl></section> <section id="settings-about"><h2>About this desktop</h2> <p>HummingOS stores desktop files, apps, accounts, settings and caches in this browser. The browser provides the network connection and the application engine.</p> <div class="settings-action-row"><button type="button" data-action="logout" class="settings-startup settings-logout" title="Lock HummingOS and return to the login screen">Log out / Lock screen</button> <button type="button" data-action="startup" class="settings-startup">Return to startup</button></div></section></div></div>');
function $S(e, t) {
  _t(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ U(null);
  const i = /* @__PURE__ */ ke(() => l(n) ?? r().prefs.wallpaper);
  let s = /* @__PURE__ */ U(We({})), a, o, c, u = /* @__PURE__ */ U(""), f = /* @__PURE__ */ U(!1), d = /* @__PURE__ */ U(null), h = /* @__PURE__ */ U(!1), p = /* @__PURE__ */ U(null), m = /* @__PURE__ */ U(10), g = /* @__PURE__ */ U(!1), v = /* @__PURE__ */ U(""), b = /* @__PURE__ */ U("#2f7fb8"), E, _ = /* @__PURE__ */ U("account");
  const I = [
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
  ];
  function x(R) {
    y(_, R, !0);
    const G = document.getElementById("settings-" + R);
    if (!G || !E) return;
    const de = E.scrollTop + G.getBoundingClientRect().top - E.getBoundingClientRect().top - 8;
    E.scrollTo({
      top: Math.max(0, de),
      behavior: r().prefs.reduceMotion || !r().prefs.animations ? "auto" : "smooth"
    });
  }
  function T() {
    if (!E) return;
    const R = E.getBoundingClientRect().top;
    let G = I[0];
    for (const de of I) {
      const ye = document.getElementById("settings-" + de);
      ye && ye.getBoundingClientRect().top - R <= 30 && (G = de);
    }
    G !== l(_) && y(_, G, !0);
  }
  const S = /* @__PURE__ */ ke(() => r().activeAccount), j = /* @__PURE__ */ ke(() => r().apps.filter((R) => R.source !== "builtin")), F = /* @__PURE__ */ ke(() => !l(d)?.quota || !l(d)?.usage ? 0 : Math.min(100, Math.round(l(d).usage / l(d).quota * 1e3) / 10));
  function H(R) {
    const G = Number(R) || 0;
    return G < 1024 ? G + " B" : G < 1048576 ? (G / 1024).toFixed(1) + " KB" : G < 1073741824 ? (G / 1048576).toFixed(1) + " MB" : (G / 1073741824).toFixed(2) + " GB";
  }
  async function q(R, G) {
    if (l(s)[R]) return;
    const de = bl.get(R);
    if (de) {
      y(s, {
        ...l(s),
        [R]: de
      }, !0);
      return;
    }
    const ye = cp(R);
    try {
      if (typeof createImageBitmap == "function") {
        const Et = await fetch(`./assets/wallpapers/${G}`, { cache: "force-cache" });
        if (!Et.ok) throw new Error("HTTP " + Et.status);
        const Sr = await Et.blob(), jr = await createImageBitmap(Sr, {
          resizeWidth: 360,
          resizeHeight: 204,
          resizeQuality: "low"
        }), xr = document.createElement("canvas");
        xr.width = jr.width, xr.height = jr.height;
        const ka = xr.getContext("2d", { alpha: !1 });
        if (ka) {
          ka.drawImage(jr, 0, 0, xr.width, xr.height), jr.close?.();
          let ci = await new Promise((fn) => xr.toBlob(fn, "image/webp", 0.58));
          if (ci || (ci = await new Promise((fn) => xr.toBlob(fn, "image/jpeg", 0.58))), ci) {
            const fn = URL.createObjectURL(ci);
            bl.set(R, fn), y(s, {
              ...l(s),
              [R]: fn
            }, !0);
            return;
          }
        }
        jr.close?.();
      }
      bl.set(R, ye), y(s, {
        ...l(s),
        [R]: ye
      }, !0);
    } catch {
      y(s, {
        ...l(s),
        [R]: ye
      }, !0);
    }
  }
  async function he() {
    try {
      y(d, await r().storage?.storageEstimate?.() || null, !0);
    } catch {
      y(d, null);
    }
    try {
      y(p, await navigator.storage?.persisted?.() ?? null, !0);
    } catch {
    }
    if (!l(v)) {
      const R = Math.max(10, Math.round((l(d)?.quota || 0) / 1073741824 * 10) / 10);
      y(m, r().prefs.virtualDiskGb || R, !0);
    }
  }
  async function ie() {
    y(g, !0), y(v, "");
    const R = Math.max(1, Math.min(1024, Number(l(m)) || 10));
    y(m, R, !0);
    try {
      navigator.storage?.persist && await navigator.storage.persist(), y(p, await navigator.storage?.persisted?.() ?? l(p), !0);
      const G = r().storage;
      G?.setSystemMetadata && await G.setSystemMetadata("virtualDiskGb", R), r().prefs.virtualDiskGb = R, r().savePrefs(), y(d, await r().storage?.storageEstimate?.() || l(d), !0);
      const de = (l(d)?.quota || 0) / 1073741824;
      y(v, `Disk size set to ${R} GB in HummingOS. This browser allows about ${de.toFixed(1)} GB of storage for this site, so the real limit is ${Math.min(R, de).toFixed(1)} GB.`);
    } catch (G) {
      y(v, G instanceof Error ? G.message : String(G), !0);
    } finally {
      y(g, !1);
    }
  }
  async function C() {
    if (await r().confirm({
      title: "Clear all HummingOS data?",
      message: "This removes files, apps, accounts and settings stored in this browser.",
      confirmLabel: "Clear data",
      danger: !0
    }))
      try {
        if (navigator.storage?.getDirectory) {
          const R = await navigator.storage.getDirectory();
          for await (const [G] of R.entries()) try {
            await R.removeEntry(G, { recursive: !0 });
          } catch {
          }
        }
        r().showToast("Browser data cleared. Reload to start fresh.");
      } catch (R) {
        r().showToast(R instanceof Error ? R.message : String(R), "error");
      }
  }
  lr(() => {
    let R = !1;
    return (async () => {
      for (const G of Ks) {
        if (R) return;
        await q(G.id, G.file);
      }
    })(), he(), (async () => {
      try {
        const G = r().storage, de = Number(await G?.getSystemMetadata?.("virtualDiskGb", 0));
        de > 0 ? y(m, de, !0) : y(m, r().prefs.virtualDiskGb || l(m), !0), y(b, r().prefs.accentColor || "#2f7fb8", !0);
      } catch {
      }
    })(), () => {
      R = !0;
    };
  });
  function oe() {
    r().setWallpaper(l(i)), r().showToast("Desktop background applied");
  }
  async function le(R) {
    const G = R.currentTarget, de = G.files?.[0];
    if (G.value = "", !(!de || !l(S))) {
      y(u, ""), y(f, !0);
      try {
        await r().updateAvatar(l(S).id, de);
      } catch (ye) {
        y(u, ye instanceof Error ? ye.message : String(ye), !0);
      } finally {
        y(f, !1);
      }
    }
  }
  async function be() {
    if (l(S)) {
      y(u, "");
      try {
        await r().removeAvatar(l(S).id);
      } catch (R) {
        y(u, R instanceof Error ? R.message : String(R), !0);
      }
    }
  }
  async function ce(R) {
    const G = R.currentTarget, de = G.files?.[0];
    if (G.value = "", !!de) {
      y(h, !0);
      try {
        const ye = new Uint8Array(await de.arrayBuffer());
        await r().promptInstallHmng(ye, de.name);
      } catch (ye) {
        r().showToast(ye instanceof Error ? ye.message : String(ye), "error");
      } finally {
        y(h, !1);
      }
    }
  }
  async function X(R) {
    const G = R.currentTarget, de = G.files?.[0];
    if (G.value = "", !!de)
      try {
        if (de.size > 4194304) throw new Error("HTML apps up to 4 MB can be imported here. Use an HMNG package for larger apps.");
        const ye = await de.text();
        await r().installHtmlText(ye, de.name);
      } catch (ye) {
        r().showToast(ye instanceof Error ? ye.message : String(ye), "error");
      }
  }
  function Q(R, G) {
    const de = R.grantedPermissions || [], ye = de.includes(G) ? de.filter((Et) => Et !== G) : [...de, G];
    r().setAppPermissions(R.id, ye);
  }
  function xe(R) {
    return R.runtime === "hmng" ? "HMNG executable" : "HTML application";
  }
  function ee(R) {
    r().prefs.taskbarTransparency = Math.max(0, Math.min(90, Number(R) || 0));
  }
  var re = FS(), Ce = A(re), fe = w(A(Ce), 2);
  Ke(fe, 17, () => I, so, (R, G) => {
    var de = yS();
    let ye;
    var Et = $(de, !0);
    K(() => {
      se(de, "data-settings-jump", l(G)), ye = Je(de, 1, "", null, ye, { active: l(_) === l(G) }), L(Et, l(G) === "account" ? "Account" : l(G) === "appearance" ? "Appearance" : l(G) === "background" ? "Desktop background" : l(G) === "taskbar" ? "Home taskbar" : l(G) === "desktop" ? "Desktop" : l(G) === "browser" ? "Browser opening" : l(G) === "applications" ? "Applications" : l(G) === "files" ? "Files & disk" : l(G) === "network" ? "Network" : "About");
    }), D("click", de, () => x(l(G))), O(R, de);
  }), k(Ce);
  var Te = w(Ce, 2), Pe = A(Te), Fe = w(A(Pe), 2), ve = A(Fe), Ie = A(ve), Qe = (R) => {
    var G = kS();
    K(() => se(G, "src", r().avatar)), O(R, G);
  }, Ue = (R) => {
    var G = Mr();
    K((de) => L(G, de), [() => Ws(r().displayName)]), O(R, G);
  };
  ue(Ie, (R) => {
    r().avatar ? R(Qe) : R(Ue, -1);
  }), k(ve);
  var et = w(ve, 2), ct = A(et), N = $(ct, !0), ne = w(ct, 2), Ee = $(ne, !0);
  k(et);
  var P = w(et, 2), V = $(P, !0);
  k(Fe);
  var pe = w(Fe, 2), $e = A(pe);
  dt($e, (R) => a = R, () => a);
  var tt = w($e, 2), Ze = $(tt, !0), rt = w(tt, 2), Nt = (R) => {
    var G = SS();
    K(() => G.disabled = l(f)), D("click", G, be), O(R, G);
  };
  ue(rt, (R) => {
    l(S)?.avatar && R(Nt);
  });
  var yr = w(rt, 2), yn = (R) => {
    var G = xS();
    O(R, G);
  };
  ue(yr, (R) => {
    l(S) || R(yn);
  }), k(pe);
  var sn = w(pe, 2), Qt = (R) => {
    var G = AS(), de = $(G, !0);
    K(() => L(de, l(u))), O(R, G);
  };
  ue(sn, (R) => {
    l(u) && R(Qt);
  });
  var nt = w(sn, 2), Ot = w(A(nt), 2);
  vt(Ot), k(nt);
  var cr = w(nt, 4), J = w(A(cr), 2);
  Ke(J, 21, () => I1, (R) => R.value, (R, G) => {
    var de = ES(), ye = $(de, !0), Et = {};
    K((Sr) => {
      L(ye, l(G).label), Et !== (Et = Sr) && (de.value = (de.__value = Et) ?? "");
    }, [() => String(l(G).value)]), O(R, de);
  }), k(J);
  var Ae;
  Ms(J), k(cr), k(Pe);
  var Ve = w(Pe, 2), ut = w(A(Ve), 4);
  Ke(ut, 21, () => lp, (R) => R.id, (R, G) => {
    var de = TS(), ye = A(de), Et = w(ye, 1, !0);
    k(de), K(() => {
      Je(de, 1, Kt(r().prefs.theme === l(G).id ? "selected" : "")), se(de, "data-theme-choice", l(G).id), Je(ye, 1, `swatch ${l(G).id ?? ""}`), L(Et, l(G).label);
    }), D("click", de, () => r().setTheme(l(G).id)), O(R, de);
  }), k(ut);
  var gt = w(ut, 2), At = w(A(gt), 2);
  vt(At), k(gt);
  var ei = w(gt, 2), kr = w(A(ei), 2), kn = A(kr);
  kn.value = kn.__value = "90";
  var Sn = w(kn);
  Sn.value = Sn.__value = "100";
  var ns = w(Sn);
  ns.value = ns.__value = "110";
  var is = w(ns);
  is.value = is.__value = "120", k(kr);
  var Ei;
  Ms(kr), k(ei);
  var Ti = w(ei, 2), an = w(A(Ti), 2), ti = A(an);
  ti.value = ti.__value = "75";
  var ri = w(ti);
  ri.value = ri.__value = "80";
  var Ii = w(ri);
  Ii.value = Ii.__value = "90";
  var on = w(Ii);
  on.value = on.__value = "100";
  var ni = w(on);
  ni.value = ni.__value = "110";
  var ss = w(ni);
  ss.value = ss.__value = "125";
  var va = w(ss);
  va.value = va.__value = "150", k(an);
  var Mi;
  Ms(an), k(Ti);
  var as = w(Ti, 2), Oi = w(A(as), 2);
  vt(Oi), k(as), k(Ve);
  var Pi = w(Ve, 2), zi = w(A(Pi), 4);
  Ke(zi, 21, () => Ks, (R) => R.id, (R, G) => {
    var de = IS(), ye = A(de), Et = w(ye, 2), Sr = $(Et, !0);
    k(de), K(() => {
      Je(de, 1, Kt(l(i) === l(G).id ? "selected" : "")), se(de, "data-wall-choice", l(G).id), se(ye, "src", l(s)[l(G).id] || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="), se(ye, "data-wallpaper-preview", l(G).id), L(Sr, l(G).label);
    }), D("click", de, () => {
      y(n, l(G).id, !0);
    }), O(R, de);
  }), k(zi);
  var ma = w(zi, 2), ga = A(ma), wa = $(ga, !0), Ni = w(ga, 2);
  k(ma), k(Pi);
  var os = w(Pi, 2), ls = w(A(os), 2), cs = A(ls), ba = w(cs, 2);
  k(ls);
  var us = w(ls, 2), fs = w(A(us), 2);
  vt(fs), k(us);
  var ds = w(us, 2), hs = w(A(ds), 2);
  vt(hs), k(ds);
  var ps = w(ds, 2), ii = w(A(ps), 2);
  vt(ii);
  var vs = w(ii, 2), ms = $(vs);
  k(ps);
  var gs = w(ps, 2), ln = w(A(gs), 2), ws = A(ln);
  ws.value = ws.__value = "small";
  var bs = w(ws);
  bs.value = bs.__value = "normal";
  var _a = w(bs);
  _a.value = _a.__value = "large", k(ln);
  var Ci;
  Ms(ln), k(gs);
  var _s = w(gs, 2), ys = w(A(_s), 2);
  vt(ys), k(_s);
  var ya = w(_s, 2), ks = w(A(ya), 2);
  vt(ks), k(ya), k(os);
  var M = w(os, 2), z = w(A(M), 2), B = w(A(z), 2);
  vt(B), k(z);
  var Y = w(z, 2), me = w(A(Y), 2);
  vt(me), k(Y);
  var we = w(Y, 2), _e = $(we);
  k(M);
  var Me = w(M, 2), ze = w(A(Me), 2), ge = w(A(ze), 2), Be = A(ge);
  Be.value = Be.__value = "normal";
  var wt = w(Be);
  wt.value = wt.__value = "about:blank";
  var bt = w(wt);
  bt.value = bt.__value = "blob", k(ge);
  var ft;
  Ms(ge), k(ze);
  var it = w(ze, 2), st = w(A(it), 2);
  vt(st), k(it), je(2), k(Me);
  var er = w(Me, 2), Zt = w(A(er), 4), ur = A(Zt);
  dt(ur, (R) => o = R, () => o);
  var cn = w(ur, 2);
  dt(cn, (R) => c = R, () => c);
  var $r = w(cn, 2), xn = w($r, 2);
  k(Zt);
  var Di = w(Zt, 2), un = (R) => {
    var G = MS(), de = A(G), ye = $(de), Et = w(de, 2), Sr = $(Et, !0), jr = w(Et, 2);
    k(G), K((xr) => {
      Wn(ye, `width:${l(F)}%`), L(Sr, xr);
    }, [() => l(d)?.quota ? `${H(l(d).usage)} used of ${H(l(d).quota)}` : "Storage usage is not available."]), D("click", jr, () => {
      he();
    }), O(R, G);
  };
  ue(Di, (R) => {
    r().storage?.storageEstimate && R(un);
  });
  var Ss = w(Di, 2), Ho = (R) => {
    var G = DS();
    Ke(G, 21, () => l(j), (de) => de.id, (de, ye) => {
      var Et = CS(), Sr = A(Et), jr = A(Sr), xr = (dr) => {
        var Ar = OS(), Es = A(Ar);
        Si(Es, { get app() {
          return l(ye);
        } }), k(Ar), O(dr, Ar);
      }, ka = /* @__PURE__ */ ke(() => Kh(l(ye)));
      ue(jr, (dr) => {
        l(ka) && dr(xr);
      });
      var ci = w(jr, 2), fn = A(ci), Mp = $(fn, !0), Op = w(fn, 2), Pp = $(Op);
      k(ci), k(Sr);
      var fu = w(Sr, 2), zp = $(fu, !0), du = w(fu, 2), Np = (dr) => {
        var Ar = zS();
        Ke(Ar, 20, () => l(ye).permissions, (Es) => Es, (Es, Ts) => {
          var Sa = PS(), xa = A(Sa);
          vt(xa);
          var Lp = w(xa, 2), Rp = $(Lp, !0);
          k(Sa), K((Fp, $p, jp) => {
            se(Sa, "title", Fp), Tr(xa, $p), L(Rp, jp);
          }, [
            () => Xl(Ts)?.description || "",
            () => (l(ye).grantedPermissions || []).includes(Ts),
            () => Xl(Ts)?.title || Ts
          ]), D("change", xa, () => Q(l(ye), Ts)), O(Es, Sa);
        }), k(Ar), O(dr, Ar);
      }, Cp = (dr) => {
        var Ar = NS();
        O(dr, Ar);
      };
      ue(du, (dr) => {
        l(ye).permissions.length ? dr(Np) : dr(Cp, -1);
      });
      var hu = w(du, 2), pu = A(hu), Dp = w(pu, 2);
      k(hu), k(Et), K((dr, Ar) => {
        L(Mp, l(ye).name), L(Pp, `v${l(ye).version ?? ""} · ${dr ?? ""} · ${Ar ?? ""}${l(ye).signed ? " · signed" : ""}`), L(zp, l(ye).description);
      }, [() => xe(l(ye)), () => l(ye).source === "custom" ? "HTML/custom app" : l(ye).packageSize ? H(l(ye).packageSize) : "installed"]), D("click", pu, () => r().openApp(l(ye).id)), D("click", Dp, () => {
        r().uninstallApp(l(ye).id);
      }), O(de, Et);
    }), k(G), O(R, G);
  }, Bo = (R) => {
    var G = LS();
    O(R, G);
  };
  ue(Ss, (R) => {
    l(j).length ? R(Ho) : R(Bo, -1);
  }), k(er);
  var xs = w(er, 2), Li = w(A(xs), 4), si = w(A(Li), 2);
  vt(si), je(2), k(Li);
  var As = w(Li, 2), ai = A(As), Wo = $(ai, !0), Uo = w(ai, 2);
  k(As);
  var at = w(As, 2), ot = (R) => {
    var G = RS(), de = $(G, !0);
    K(() => L(de, l(v))), O(R, G);
  };
  ue(at, (R) => {
    l(v) && R(ot);
  });
  var fr = w(at, 2), An = A(fr), oi = $(An), Zo = w(An, 2), li = $(Zo);
  k(fr);
  var qo = w(fr, 2), gp = $(qo);
  k(xs);
  var Go = w(xs, 2), au = w(A(Go), 4), Vo = A(au), wp = w(A(Vo)), bp = $(wp, !0);
  k(Vo);
  var Ko = w(Vo, 2), _p = w(A(Ko)), yp = $(_p, !0);
  k(Ko);
  var Jo = w(Ko, 2), kp = w(A(Jo)), Sp = $(kp, !0);
  k(Jo);
  var Yo = w(Jo, 2), xp = w(A(Yo)), Ap = $(xp, !0);
  k(Yo);
  var ou = w(Yo, 2), Ep = w(A(ou)), Tp = $(Ep, !0);
  k(ou), k(au), k(Go);
  var lu = w(Go, 2), cu = w(A(lu), 4), uu = A(cu), Ip = w(uu, 2);
  k(cu), k(lu), k(Te), dt(Te, (R) => E = R, () => E), k(re), K((R, G, de, ye) => {
    L(N, r().displayName), L(Ee, l(S) ? "Signed in on this browser" : "Not signed in"), L(V, l(S) ? "Switch account" : "Sign in"), tt.disabled = !l(S) || l(f), L(Ze, l(f) ? "Saving picture…" : l(S)?.avatar ? "Change picture" : "Choose profile picture"), Tr(Ot, r().prefs.lockOnOpen), Ae !== (Ae = R) && (J.value = (J.__value = Ae) ?? "", Ri(J, Ae)), Ba(At, l(b)), Ei !== (Ei = G) && (kr.value = (kr.__value = Ei) ?? "", Ri(kr, Ei)), Mi !== (Mi = de) && (an.value = (an.__value = Mi) ?? "", Ri(an, Mi)), Tr(Oi, r().prefs.animations), L(wa, l(i) === r().prefs.wallpaper ? "Current background" : "Background selected — not applied yet"), Ni.disabled = l(i) === r().prefs.wallpaper, Je(cs, 1, Kt(r().prefs.taskbarMode === "docked" ? "selected" : "")), Je(ba, 1, Kt(r().prefs.taskbarMode === "floating" ? "selected" : "")), Tr(fs, r().prefs.taskbarLiquidGlass), Tr(hs, r().prefs.taskbarAutoHide), Ba(ii, r().prefs.taskbarTransparency), L(ms, `${r().prefs.taskbarTransparency ?? ""}%`), Ci !== (Ci = r().prefs.taskbarIconSize) && (ln.value = (ln.__value = Ci) ?? "", Ri(ln, Ci)), Tr(ys, r().prefs.taskbarShowSeconds), Tr(ks, r().prefs.clock24Hour), Tr(B, r().prefs.showDesktopIcons), Tr(me, r().prefs.reduceMotion), ft !== (ft = r().prefs.browserOpenMode) && (ge.value = (ge.__value = ft) ?? "", Ri(ge, ft)), Tr(st, r().prefs.browserAutoOpenMode), $r.disabled = l(h), xn.disabled = l(h), Ba(si, l(m)), ai.disabled = l(g), L(Wo, l(g) ? "Applying…" : "Set disk size"), Wn(oi, `width:${l(F)}%`), L(li, `${ye ?? ""} · ${r().storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"}${l(p) === null ? "" : l(p) ? " · persistent" : " · best effort"}`), L(bp, r().networkInfo.protocol), L(yp, r().networkInfo.host || "Local file"), L(Sp, r().networkInfo.origin), L(Ap, r().networkInfo.proxy), L(Tp, r().networkInfo.webSocket);
  }, [
    () => String(r().prefs.autoLockMinutes),
    () => String(r().prefs.fontScale),
    () => String(r().prefs.zoomLevel),
    () => l(d)?.quota ? `${H(l(d).usage)} used of ${H(l(d).quota)} available (${l(F)}%)` : "Storage usage is not available in this browser."
  ]), Jt("scroll", Te, T), D("click", P, () => r().openSignInPrompt()), D("change", $e, le), D("click", tt, () => a?.click()), D("change", Ot, (R) => r().setLockOnOpen(R.currentTarget.checked)), D("change", J, (R) => r().setAutoLockMinutes(Number(R.currentTarget.value))), D("input", At, (R) => {
    y(b, R.currentTarget.value, !0), r().setPref("accentColor", l(b));
  }), D("change", kr, (R) => r().setPref("fontScale", Number(R.currentTarget.value))), D("change", an, (R) => r().setZoomLevel(Number(R.currentTarget.value))), D("change", Oi, (R) => r().setPref("animations", R.currentTarget.checked)), D("click", Ni, oe), D("click", cs, () => r().setPref("taskbarMode", "docked")), D("click", ba, () => r().setPref("taskbarMode", "floating")), D("change", fs, (R) => r().setPref("taskbarLiquidGlass", R.currentTarget.checked)), D("change", hs, (R) => r().setPref("taskbarAutoHide", R.currentTarget.checked)), D("input", ii, (R) => ee(Number(R.currentTarget.value))), D("change", ii, () => r().savePrefs()), D("change", ln, (R) => r().setPref("taskbarIconSize", R.currentTarget.value)), D("change", ys, (R) => r().setPref("taskbarShowSeconds", R.currentTarget.checked)), D("change", ks, (R) => r().setPref("clock24Hour", R.currentTarget.checked)), D("change", B, (R) => r().setPref("showDesktopIcons", R.currentTarget.checked)), D("change", me, (R) => r().setReduceMotion(R.currentTarget.checked)), D("click", _e, () => {
    r().resetPrefs(), y(b, r().prefs.accentColor, !0), r().showToast("Desktop settings reset");
  }), D("change", ge, (R) => {
    r().prefs.browserOpenMode = R.currentTarget.value, r().savePrefs();
  }), D("change", st, (R) => {
    r().prefs.browserAutoOpenMode = R.currentTarget.checked, r().savePrefs();
  }), D("change", ur, ce), D("change", cn, X), D("click", $r, () => o?.click()), D("click", xn, () => c?.click()), D("input", si, (R) => {
    y(m, Number(R.currentTarget.value) || 10, !0);
  }), D("click", ai, ie), D("click", Uo, () => {
    he();
  }), D("click", gp, () => {
    C();
  }), D("click", uu, () => r().logout()), D("click", Ip, () => r().returnToStartup()), O(e, re), yt();
}
Ft([
  "click",
  "change",
  "input"
]);
var jS = /* @__PURE__ */ Z('<div class="about-app"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/> <h2>HummingOS</h2> <p>Browser desktop · JavaScript mode</p> <dl><div><dt>Environment</dt><dd>JavaScript only</dd></div> <div><dt>Platform</dt><dd> </dd></div> <div><dt>Storage</dt><dd> </dd></div> <div><dt>Desktop</dt><dd>HummingOS shell (Svelte 5)</dd></div> <div><dt>Applications</dt><dd> </dd></div> <div><dt>Executables</dt><dd>HMNG packages · HTML apps</dd></div></dl> <p class="about-credit">Original code and materials by humming[bird]Tech. Used and modified under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p></div>');
function HS(e, t) {
  _t(t, !0);
  var r = jS(), n = w(A(r), 6), i = w(A(n), 2), s = w(A(i)), a = $(s);
  k(i);
  var o = w(i, 2), c = w(A(o)), u = $(c, !0);
  k(o);
  var f = w(o, 4), d = w(A(f)), h = $(d);
  k(f), je(2), k(n), je(2), k(r), K(() => {
    L(a, `HummingOS ${t.controller.version ?? ""}`), L(u, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), L(h, `${t.controller.apps.length ?? ""} registered`);
  }), O(e, r), yt();
}
var rs = [
  0,
  97,
  115,
  109,
  1,
  0,
  0,
  0
], BS = [...rs], WS = [
  ...rs,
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
], US = [
  ...rs,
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
], ZS = [
  ...rs,
  5,
  4,
  1,
  3,
  1,
  1
], qS = [
  ...rs,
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
], GS = [
  0,
  97,
  115,
  109,
  13,
  0,
  1,
  0
], VS = [
  ...rs,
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
var _l = null;
function dp(e = !1) {
  if (_l && !e) return _l;
  const t = typeof WebAssembly < "u", r = typeof SharedArrayBuffer < "u", n = typeof globalThis < "u" && globalThis.crossOriginIsolated === !0, i = {
    core: t && fi(BS),
    gc: t && fi(US),
    simd: t && fi(WS),
    threads: t && r && n && fi(ZS),
    exceptions: t && fi(qS),
    componentModel: t && fi(GS),
    memory64: t && fi(VS),
    crossOriginIsolated: n
  };
  return _l = i, i;
}
function KS(e, t) {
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
    throw new te("HMNG_CAPABILITY", "No entry variant matches the capabilities of this browser.");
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
  throw new te("HMNG_MANIFEST_INVALID", "The manifest does not define an entry point.");
}
var yl = {
  wasm: "core",
  "wasm-gc": "gc",
  "wasm-simd": "simd",
  "wasm-threads": "threads",
  "wasm-exceptions": "exceptions",
  "wasm-component": "componentModel"
}, JS = /* @__PURE__ */ new Set([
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
function YS(e, t) {
  if (e.requiredRuntimes?.length) return e.requiredRuntimes;
  const r = /* @__PURE__ */ new Set();
  if (e.entry.html && r.add("html"), (e.entry.module || e.entry.worker) && r.add("esm"), e.entry.worker && r.add("worker"), e.entry.variant) for (const n of Object.values(e.entry.variant))
    n.html && r.add("html"), n.module && r.add("esm");
  for (const n of t?.modules || [])
    n.type.startsWith("wasm") && r.add("wasm"), (n.type === "wasm-gc" || n.type === "wasmgc") && r.add("wasm-gc"), n.type === "wasm-component" && r.add("wasm-component"), n.type === "webcomponent" && r.add("webcomponents");
  return Array.from(r);
}
function XS(e, t, r) {
  const n = [], i = [], s = !!(e.entry.variant && (e.entry.variant.default || e.entry.variant["no-wasm-gc"]));
  e.compatibility?.minRuntime && h0("1.0.0", e.compatibility.minRuntime) < 0 && (n.push("runtime"), i.push(`This application needs HummingOS runtime ${e.compatibility.minRuntime} or newer.`));
  for (const o of YS(e, r)) {
    if (o in yl) {
      if (!t[yl[o]]) {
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
    JS.has(o) || (n.push(o), i.push(`This application needs the "${o}" runtime, which this version of HummingOS does not support.`));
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
      u && (t[yl[c]] || n.includes(c) || (s ? i.push(`${f} is not available in this browser; the fallback build will be used.`) : (n.push(c), i.push(`This application needs ${f}, which this browser does not support.`))));
  }
  return {
    ok: n.length === 0,
    missing: n,
    messages: i
  };
}
var QS = [
  "app/",
  "index/",
  "META-INF/"
], ex = /* @__PURE__ */ new Set([
  "mimetype",
  "hmng.json",
  "integrity.json"
]);
function jf(e) {
  let t = String(e || "").replace(/\\/g, "/");
  for (; t.startsWith("./"); ) t = t.slice(2);
  return t = t.replace(/^\/+/, ""), !t || ex.has(t) || QS.some((r) => t.startsWith(r)) ? t : "app/" + t;
}
var hp = `:root{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="light"]{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="dark"]{color-scheme:dark;--hummingos-bg:#1b2128;--hummingos-surface:#202730;--hummingos-surface-2:#252c35;--hummingos-text:#e7edf3;--hummingos-muted:#a9b5c0;--hummingos-border:#3a4652;--hummingos-accent:#5b9fd4;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#00000066}
html{background-color:var(--hummingos-bg);color:var(--hummingos-text)}`;
function bi(e) {
  const t = (typeof e == "string" ? e : e && typeof e == "object" && "theme" in e ? String(e.theme ?? "") : "").trim().toLowerCase();
  return t === "night" || t === "graphite" || t === "forest" || t === "dark" ? "dark" : "light";
}
function _o(e) {
  return bi(e) === "dark" ? "#1b2128" : "#f4f7fb";
}
var tx = `(function () {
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
function rx(e, t) {
  const r = bi(t), n = `<style id="hummingos-theme">${hp}</style><script data-hummingos-theme-bootstrap>window.__HUMMINGOS_THEME__=${JSON.stringify(r)};${tx}<\/script>`, i = String(e ?? ""), s = /<head\b[^>]*>/i.exec(i);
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
var nx = 33554432;
function ix(e, t) {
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
async function sx(e, t) {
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
function ax(e) {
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
    const g = o();
    if (g)
      try {
        g.postMessage(m, "*");
      } catch {
      }
  }, u = (m, g) => {
    c({
      __hummingosEvent: !0,
      token: i,
      name: m,
      detail: g === void 0 ? null : g
    });
  }, f = (m) => {
    if (!s.has(m)) throw new te("HMNG_PERMISSION_DENIED", `Permission "${m}" is not granted to "${e.app.name}". Enable it in HummingOS application settings.`);
  }, d = async (m, g) => {
    switch (m) {
      case "window.setTitle":
        return t.window.setTitle(String(g.title ?? "").slice(0, 120)), !0;
      case "window.minimize":
        return t.window.minimize(), !0;
      case "window.maximize":
        return t.window.maximize(), !0;
      case "window.restore":
        return t.window.restore(), !0;
      case "window.close":
        return t.window.close(), !0;
      case "window.resize": {
        const v = Math.max(160, Math.min(8192, Math.round(Number(g.width) || 0))), b = Math.max(160, Math.min(8192, Math.round(Number(g.height) || 0)));
        if (!Number.isFinite(v) || !Number.isFinite(b) || v <= 0 || b <= 0) throw new te("HMNG_BAD_REQUEST", "Window size must be a positive number.");
        return t.window.resize(v, b), !0;
      }
      case "notify":
        return f("notifications"), t.notify(String(g.title ?? "").slice(0, 120), g.body === void 0 || g.body === null ? void 0 : String(g.body).slice(0, 400)), !0;
      case "storage.get": {
        f("storage");
        const v = await t.storage.get(String(g.key ?? ""));
        return { value: v === void 0 ? null : v };
      }
      case "storage.set":
        return f("storage"), await t.storage.set(String(g.key ?? ""), g.value === void 0 ? null : g.value), !0;
      case "storage.delete":
        return f("storage"), await t.storage.delete(String(g.key ?? "")), !0;
      case "storage.keys":
        return f("storage"), { keys: await t.storage.keys() };
      case "storage.clear":
        return f("storage"), await t.storage.clear(), !0;
      case "fs.readFile": {
        f("storage");
        const v = await t.files.read(String(g.path ?? ""));
        if (v == null) return { data: null };
        const b = v instanceof Uint8Array ? v : new Uint8Array(v);
        return { data: aa(b) };
      }
      case "fs.writeFile": {
        f("storage");
        const v = String(g.path ?? ""), b = g.data === void 0 || g.data === null ? "" : String(g.data), E = g.encoding === "base64" ? vo(b) : b;
        return await t.files.write(v, E), !0;
      }
      case "fs.list":
        return f("storage"), { entries: await t.files.list(g.prefix ? String(g.prefix) : void 0) };
      case "fs.remove":
        return f("storage"), await t.files.remove(String(g.path ?? "")), !0;
      case "downloads.save": {
        f("downloads");
        const v = g.data === void 0 || g.data === null ? "" : String(g.data), b = g.encoding === "base64" ? vo(v) : new TextEncoder().encode(v), E = new Blob([b], { type: String(g.mime || "application/octet-stream") });
        return t.download(String(g.name || "download").replace(/[\\/:*?"<>|]/g, "_"), E), !0;
      }
      case "clipboard.readText":
        return f("clipboard.read"), { text: await t.clipboard.readText() };
      case "clipboard.writeText":
        return f("clipboard.write"), await t.clipboard.writeText(String(g.text ?? "")), !0;
      case "apps.open":
        return f("apps"), t.openApp(String(g.appId ?? "")), !0;
      case "apps.send":
        return f("apps"), t.messages.send(String(g.targetAppId ?? ""), g.payload === void 0 ? null : g.payload), !0;
      case "account.get":
        return f("account"), { account: await t.account() };
      case "theme.get":
        return { theme: t.theme() };
      case "permissions.request": {
        const v = String(g.permission || "");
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
          v = new URL(String(g.url ?? ""));
        } catch {
          throw new te("HMNG_BAD_REQUEST", "Network requests need an absolute http or https URL.");
        }
        if (v.protocol !== "http:" && v.protocol !== "https:") throw new te("HMNG_PERMISSION_DENIED", `The "${v.protocol}" URL scheme is not allowed for network requests.`);
        if (r.allowedHosts && r.allowedHosts.length && !ix(v.hostname, r.allowedHosts)) throw new te("HMNG_PERMISSION_DENIED", `"${v.hostname}" is not in the allowed host list of this application.`);
        const b = {};
        if (g.headers && typeof g.headers == "object") for (const [x, T] of Object.entries(g.headers)) b[x] = String(T);
        const E = {
          method: String(g.method || "GET").toUpperCase(),
          headers: b,
          body: g.body === null || g.body === void 0 ? null : String(g.body)
        }, _ = r.fetch ? await r.fetch(v.href, E) : await sx(v.href, E), I = r.maxFetchBytes || nx;
        if (_.bytes.byteLength > I) throw new te("HMNG_BAD_REQUEST", "The network response is too large for a sandboxed application.");
        return {
          ok: _.ok,
          status: _.status,
          statusText: _.statusText,
          url: _.url,
          headers: _.headers,
          body: aa(_.bytes)
        };
      }
      case "dialog.message": {
        const v = String(g.title ?? "").slice(0, 120), b = String(g.text ?? "").slice(0, 2e3);
        return r.dialogMessage ? await r.dialogMessage(v, b) : t.notify(v || e.app.name, b), { ok: !0 };
      }
      default:
        throw new te("HMNG_BAD_REQUEST", `Unknown HummingOS SDK method: "${m}".`);
    }
  }, h = (m) => {
    if (a) return;
    const g = o();
    if (!g || m.source !== g) return;
    const v = m.data;
    if (!v || typeof v != "object" || v.__hummingos !== !0 || v.token !== i) return;
    const b = v.id, E = String(v.method || ""), _ = v.params && typeof v.params == "object" ? v.params : {};
    Promise.resolve().then(() => d(E, _)).then((I) => c({
      __hummingosReply: !0,
      token: i,
      id: b,
      ok: !0,
      result: I === void 0 ? null : I
    }), (I) => c({
      __hummingosReply: !0,
      token: i,
      id: b,
      ok: !1,
      error: {
        message: Ud(I),
        code: kg(I) ? I.code : "HMNG_ERROR"
      }
    }));
  };
  window.addEventListener("message", h);
  const p = [];
  try {
    if (typeof t.onThemeChange == "function") {
      const m = t.onThemeChange((g) => u("theme", { theme: g }));
      typeof m == "function" && p.push(m);
    }
  } catch {
  }
  try {
    if (t.messages && typeof t.messages.subscribe == "function") {
      const m = t.messages.subscribe((g, v) => u("app-message", {
        from: g,
        payload: v
      }));
      typeof m == "function" && p.push(m);
    }
  } catch {
  }
  return {
    attach(m, g) {
      n = m, i = g;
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
function ox(e) {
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
  return lx.replace("__HUMMINGOS_CONFIG__", r);
}
var lx = `(function () {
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
})();`, cx = /(\b(?:import|export)\s+(?:[^'";]*?\s+from\s+)?)(['"])([^'"\n]+)\2/g, ux = /(\bimport\s*\(\s*)(['"])([^'"\n]+)\2/g, fx = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
function sc(e, t, r) {
  const n = (s) => {
    if (!s) return s;
    if (s.startsWith("hmng:/")) return "hmng:/" + (s.slice(6).startsWith("app/") ? s.slice(6) : "app/" + s.slice(6).replace(/^\/+/, ""));
    if (!s.startsWith("./") && !s.startsWith("../") && !s.startsWith("/")) return s;
    const a = s.split("#")[0].split("?")[0], o = jh(t, a), c = [
      o,
      o + ".js",
      o + ".mjs",
      o + "/index.js"
    ];
    for (const u of c) if (u && r[u]) return "hmng:/" + u;
    return s;
  };
  let i = e.replace(cx, (s, a, o, c) => {
    const u = n(c);
    return u === c ? s : `${a}${o}${u}${o}`;
  });
  return i = i.replace(ux, (s, a, o, c) => {
    const u = n(c);
    return u === c ? s : `${a}${o}${u}${o}`;
  }), i;
}
function Ys(e, t) {
  return `data:${Fo(e)};base64,${aa(t[e])}`;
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
  return i.startsWith("app/") ? s = i : i.startsWith("/") ? s = "app/" + i.replace(/^\/+/, "") : s = jh(t, i), s && r[s] ? s : null;
}
function ac(e, t, r) {
  return e.replace(fx, (n, i, s) => {
    const a = hi(s, t, r);
    return a ? `url("${Ys(a, r)}")` : n;
  });
}
function dx(e, t, r) {
  return e.split(",").map((n) => {
    const i = n.trim();
    if (!i) return i;
    const s = i.split(/\s+/), a = hi(s[0], t, r);
    return a && (s[0] = Ys(a, r)), s.join(" ");
  }).join(", ");
}
function hx(e, t) {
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
var px = `(function () {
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
function pp() {
  const e = globalThis.crypto;
  if (e?.getRandomValues) {
    const t = /* @__PURE__ */ new Uint8Array(16);
    return e.getRandomValues(t), Array.from(t, (r) => r.toString(16).padStart(2, "0")).join("");
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function vx(e, t, r) {
  const n = Sf(e.name), i = "hmng:/" + r;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${n}</title><style>html,body{margin:0;height:100%;font-family:system-ui,sans-serif}#hmng-root{height:100%}</style></head>
<body data-hmng-entry="${t}"><div id="hmng-root"></div>
<script type="module">import '${Sf(i)}';<\/script>
</body>
</html>`;
}
function mx(e, t) {
  const r = e.head, n = r.querySelector("meta[charset]");
  let i = n || null;
  const s = n ? n.nextSibling : r.firstChild;
  for (const a of t)
    i ? r.insertBefore(a, i.nextSibling) : r.insertBefore(a, s), i = a;
}
function gx(e, t, r, n) {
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
    const m = p.getAttribute("href") || "", g = hi(m, o, r);
    if (!g) {
      /^(https?:)?\/\//i.test(m) && p.remove();
      continue;
    }
    const v = s.createElement("style"), b = p.getAttribute("media");
    b && v.setAttribute("media", b), v.setAttribute("data-hmng-href", m), v.textContent = ac(Or(r[g]), g, r), p.replaceWith(v);
  }
  for (const p of Array.from(s.querySelectorAll("style"))) p.textContent = ac(p.textContent || "", o, r);
  for (const p of Array.from(s.querySelectorAll("script"))) {
    const m = p.getAttribute("src");
    if (m) {
      const b = hi(m, o, r);
      if (!b) {
        /^(https?:)?\/\//i.test(m) && p.remove();
        continue;
      }
      const E = String(p.getAttribute("type") || "").toLowerCase(), _ = s.createElement("script");
      E === "module" && _.setAttribute("type", "module");
      const I = Or(r[b]);
      _.textContent = E === "module" || /^(text|application)\/(javascript|ecmascript)/.test(E) || !E ? sc(I, b, r) : I, p.replaceWith(_);
      continue;
    }
    const g = String(p.getAttribute("type") || "").toLowerCase(), v = p.textContent || "";
    (g === "module" || /\bimport\s*[({'"]/.test(v)) && (p.textContent = sc(v, o, r));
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
  ]) for (const g of Array.from(s.querySelectorAll(`${p}[${m}]`))) {
    const v = hi(g.getAttribute(m) || "", o, r);
    v && g.setAttribute(m, Ys(v, r));
  }
  for (const p of Array.from(s.querySelectorAll("link[href]"))) {
    if (String(p.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const m = hi(p.getAttribute("href") || "", o, r);
    m && p.setAttribute("href", Ys(m, r));
  }
  for (const p of Array.from(s.querySelectorAll("img[srcset], source[srcset]"))) {
    const m = p.getAttribute("srcset") || "";
    p.setAttribute("srcset", dx(m, o, r));
  }
  for (const p of Array.from(s.querySelectorAll("use, image"))) for (const m of ["href", "xlink:href"]) {
    const g = p.getAttribute(m);
    if (!g) continue;
    const v = g.indexOf("#"), b = v >= 0 ? g.slice(0, v) : g, E = v >= 0 ? g.slice(v) : "", _ = hi(b, o, r);
    _ && p.setAttribute(m, Ys(_, r) + E);
  }
  const c = s.createElement("meta");
  c.setAttribute("http-equiv", "Content-Security-Policy"), c.setAttribute("content", n.csp);
  const u = s.createElement("script");
  u.setAttribute("type", "application/json"), u.setAttribute("id", "hmng-vfs"), u.textContent = n.payloadJson;
  const f = s.createElement("style");
  f.setAttribute("data-hmng", "theme"), f.textContent = n.themeCss;
  const d = s.createElement("script");
  d.setAttribute("data-hmng", "bootstrap"), d.textContent = px;
  const h = s.createElement("script");
  return h.setAttribute("data-hmng", "sdk"), h.textContent = n.sdkSource, mx(s, [
    c,
    u,
    f,
    d,
    h
  ]), `<!doctype html>
` + s.documentElement.outerHTML;
}
function wx(e, t, r, n) {
  const i = {
    token: t,
    theme: n,
    files: {},
    imports: r
  };
  for (const s of Object.keys(e).filter((a) => a.startsWith("app/")).sort()) {
    const a = e[s], o = Fo(s), c = s.toLowerCase();
    c.endsWith(".css") ? i.files[s] = {
      encoding: "text",
      data: ac(Or(a), s, e),
      mime: o
    } : /\.m?js$/i.test(c) ? i.files[s] = {
      encoding: "text",
      data: sc(Or(a), s, e),
      mime: "text/javascript"
    } : l0(s) && o !== "application/wasm" ? i.files[s] = {
      encoding: "text",
      data: Or(a),
      mime: o
    } : i.files[s] = {
      encoding: "base64",
      data: aa(a),
      mime: o
    };
  }
  return i;
}
async function bx(e, t) {
  const r = {};
  for (const [n, i] of Object.entries(e.imports || {})) {
    let s = null;
    if (typeof t == "function" ? s = await t(i) : t && (s = t[i] ?? null), !s) throw new te("HMNG_UNSUPPORTED_RUNTIME", `This application needs the shared runtime module "${i}" for "${n}", but it is not available.`);
    r[n] = s;
  }
  return r;
}
function su(e, t) {
  if (!t) return e.slice();
  const r = new Set(e);
  return Array.from(new Set(t.filter((n) => r.has(n))));
}
function vp(e, t, r, n, i, s) {
  const { manifest: a, files: o, entry: c, features: u } = e, f = bi(Hf(t.host)), d = wx(o, n, i, f), h = JSON.stringify(d).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  let p;
  c.kind === "html" ? p = Or(o[c.path] || /* @__PURE__ */ new Uint8Array()) : p = vx(a, c.kind, c.path);
  const m = ox({
    token: n,
    app: {
      id: a.id,
      name: a.name,
      version: a.version
    },
    permissions: s,
    theme: f,
    wasmFeatures: { ...u }
  }), g = gx(p, c.path, o, {
    manifest: a,
    csp: hx(a, s),
    payloadJson: h,
    sdkSource: m,
    themeCss: hp
  }), v = document.createElement("iframe");
  v.className = "hmng-app-frame", v.title = t.title || a.name || a.id, v.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups allow-downloads"), v.setAttribute("allow", "fullscreen; autoplay; clipboard-read; clipboard-write"), v.dataset.hmngApp = a.id, v.style.cssText = `display:block;width:100%;height:100%;border:0;background:${_o(f)};color-scheme:${f}`, t.container.appendChild(v);
  const b = {
    ...t.host,
    app: {
      id: a.id,
      name: a.name,
      version: a.version
    },
    permissions: s,
    theme: () => bi(Hf(t.host)),
    onThemeChange: (T) => {
      if (typeof t.host.onThemeChange != "function") return () => {
      };
      const S = t.host.onThemeChange((j) => {
        const F = bi(j);
        try {
          v.style.background = _o(F), v.style.colorScheme = F;
        } catch {
        }
        T(F);
      });
      return typeof S == "function" ? S : () => {
      };
    }
  };
  let E;
  try {
    E = ax({
      iframe: v,
      token: n,
      app: b.app,
      host: b,
      permissions: s,
      extras: {
        wasmFeatures: () => ({ ...u }),
        fetch: t.fetch,
        dialogMessage: t.dialogMessage,
        allowedHosts: a.network?.allowedHosts,
        maxFetchBytes: t.maxFetchBytes
      }
    });
  } catch (T) {
    throw v.remove(), T;
  }
  const _ = (T) => {
    try {
      if (T.source !== v.contentWindow) return;
    } catch {
      return;
    }
    const S = T.data;
    if (!(!S || S.__hummingosRuntime !== !0 || S.token !== n)) {
      if (S.type === "error") {
        const j = String(S.message || "Application error");
        console.error(`[HMNG] ${a.name}: ${j}`), t.onError?.(j);
      }
      if (S.type === "homekey") {
        const j = String(S.phase || "");
        try {
          window.dispatchEvent(new CustomEvent("hummingos-home-key", { detail: {
            phase: j,
            repeat: S.repeat === !0
          } }));
        } catch {
        }
      }
    }
  };
  window.addEventListener("message", _);
  let I = !1;
  const x = {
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
    sendEvent(T, S) {
      E.sendEvent(T, S);
    },
    setPermissions(T) {
      const S = su(a.permissions, T);
      b.permissions = S, E.setPermissions(S);
    },
    dispose() {
      if (!I) {
        I = !0, window.removeEventListener("message", _), E.dispose();
        try {
          v.src = "about:blank";
        } catch {
        }
        v.remove(), t.onDispose?.();
      }
    }
  };
  try {
    v.srcdoc = g;
  } catch (T) {
    throw x.dispose(), new te("HMNG_LAUNCH", `The application page could not be created: ${Ud(T)}`);
  }
  return x;
}
function Hf(e) {
  try {
    return e.theme ? e.theme() : "light";
  } catch {
    return "light";
  }
}
async function mp(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || !(e.packageBytes instanceof Uint8Array)) throw new te("HMNG_BAD_REQUEST", "launchHmngApp needs package bytes.");
  if (!e.container) throw new te("HMNG_BAD_REQUEST", "launchHmngApp needs a container element.");
  const r = await wi(e.packageBytes), n = dp(), i = XS(r.manifest, n, r.moduleIndex);
  if (!i.ok) throw new te("HMNG_CAPABILITY", i.messages.join(" ") || "This application cannot run in this browser.");
  const s = KS(r.manifest.entry, n), a = await bx(r.manifest, e.sharedModules), o = {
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
  }, c = su(r.manifest.permissions, e.permissions);
  return vp(o, e, t, pp(), a, c);
}
async function _x(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || typeof e.html != "string") throw new te("HMNG_BAD_REQUEST", "launchHtmlApp needs HTML content.");
  if (!e.container) throw new te("HMNG_BAD_REQUEST", "launchHtmlApp needs a container element.");
  const r = jf(e.htmlBasePath || "app/index.html");
  if (!r.startsWith("app/")) throw new te("HMNG_UNSAFE_PATH", `HTML entry must be under app/: "${r}".`);
  const n = {};
  for (const [c, u] of Object.entries(e.files || {})) {
    const f = jf(c);
    f.startsWith("app/") && (n[f] = typeof u == "string" ? _f(u) : new Uint8Array(u));
  }
  n[r] = _f(e.html);
  const i = dp(), s = {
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
  }, o = su(s.permissions, e.permissions);
  return vp(a, e, t, pp(), {}, o);
}
async function yx(e, t) {
  return import(
    /* @vite-ignore */
    new URL(`./assets/platform/${e}.js?v=${encodeURIComponent(t)}`, document.baseURI).href
  );
}
var kx = /* @__PURE__ */ Z('<div class="hmng-overlay" role="status">Loading App Studio…</div>'), Sx = /* @__PURE__ */ Z('<div class="hmng-error" role="alert"><b>App Studio could not start</b> <p> </p> <button type="button">Close window</button></div>'), xx = /* @__PURE__ */ Z('<div class="studio-host-wrap"><div class="studio-host"></div> <!> <!></div>');
function Ax(e, t) {
  _t(t, !0);
  let r, n = /* @__PURE__ */ U(!0), i = /* @__PURE__ */ U(""), s = null, a = !1;
  const o = /* @__PURE__ */ new Set(), c = {
    browser: "HummingWeb",
    files: "Files",
    calculator: "Calculator",
    console: "Console",
    settings: "Settings",
    about: "About",
    appstudio: "Studio"
  };
  function u(x) {
    return {
      id: x.id,
      name: x.name,
      description: x.description,
      category: x.category,
      icon: x.icon || x.iconFallback || "",
      version: x.version,
      source: x.source === "builtin" ? "builtin" : x.source,
      runtime: x.runtime,
      editable: x.runtime === "html"
    };
  }
  function f(x) {
    return /\.(png|jpe?g|webp|gif|ico|svg)$/i.test(x) ? "image" : /\.(wasm|woff2?|ttf|mp3|mp4|wav|ogg)$/i.test(x) ? "binary" : "text";
  }
  function d(x) {
    return new TextDecoder().decode(x);
  }
  function h(x, T) {
    const S = /* @__PURE__ */ new Map(), j = /* @__PURE__ */ new Map();
    return {
      app: {
        id: x,
        name: T,
        version: "preview"
      },
      permissions: [],
      storage: {
        get: (F) => S.has(F) ? S.get(F) : null,
        set: (F, H) => {
          S.set(F, H);
        },
        delete: (F) => {
          S.delete(F);
        },
        keys: () => Array.from(S.keys()),
        clear: () => {
          S.clear();
        }
      },
      files: {
        read: (F) => j.get(F) || null,
        write: (F, H) => {
          j.set(F, typeof H == "string" ? new TextEncoder().encode(H) : H);
        },
        list: (F) => Array.from(j.keys()).filter((H) => !F || H.startsWith(F)),
        remove: (F) => {
          j.delete(F);
        }
      },
      notify: (F, H) => t.controller.notify(F, H),
      download: (F, H) => t.controller.downloadBlob(F, H),
      clipboard: {
        readText: async () => navigator.clipboard?.readText ? navigator.clipboard.readText() : "",
        writeText: async (F) => {
          navigator.clipboard?.writeText && await navigator.clipboard.writeText(String(F));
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
      openApp: (F) => t.controller.openApp(F),
      theme: () => t.controller.prefs.theme,
      onThemeChange: (F) => t.controller.onThemeChange(F),
      account: async () => null,
      messages: {
        send: () => {
        },
        subscribe: () => () => {
        }
      }
    };
  }
  function p(x) {
    let T = null, S = null, j = null, F = !1;
    const H = () => {
      if (T && (T.remove(), T = null), j) {
        try {
          j();
        } catch {
        }
        j = null;
      }
      if (S) {
        try {
          S.dispose();
        } catch {
        }
        S = null;
      }
      x.replaceChildren();
    }, q = {
      showHtml(ie) {
        if (F) return;
        H();
        const C = bi(t.controller.prefs.theme);
        T = document.createElement("iframe"), T.className = "aw-preview-frame", T.title = "App preview", T.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups"), T.style.cssText = `display:block;width:100%;height:100%;border:0;background:${_o(C)};color-scheme:${C}`;
        const oe = (le) => {
          const be = bi(le);
          if (T) {
            T.style.background = _o(be), T.style.colorScheme = be;
            try {
              T.contentWindow?.postMessage({
                __hummingosTheme: !0,
                theme: be
              }, "*");
            } catch {
            }
          }
        };
        T.srcdoc = rx(ie, C), T.addEventListener("load", () => oe(t.controller.prefs.theme)), j = t.controller.onThemeChange(oe), x.append(T);
      },
      async showHmng(ie) {
        if (!F) {
          H();
          try {
            const C = await wi(ie);
            if (F) return;
            const oe = h(C.manifest.id, C.manifest.name);
            oe.permissions = C.manifest.permissions.slice(), S = await mp({
              packageBytes: ie,
              container: x,
              appId: C.manifest.id,
              title: C.manifest.name,
              permissions: C.manifest.permissions.slice(),
              host: oe,
              sharedModules: t.controller.resolveSharedModule,
              dialogMessage: (le, be) => t.controller.notify(le, be),
              onError: (le) => console.error("[HummingOS App Studio preview] " + le)
            }), F && (S.dispose(), S = null);
          } catch (C) {
            throw C instanceof Error ? C : new Error(String(C));
          }
        }
      },
      dispose() {
        F = !0, H(), o.delete(he);
      }
    }, he = () => q.dispose();
    return o.add(he), q;
  }
  const m = {
    listApps: () => t.controller.apps.map(u),
    async readAppFiles(x) {
      const T = t.controller.appFor(x);
      if (!T) return null;
      const S = u(T);
      try {
        if (T.runtime === "html") {
          const F = [];
          for (const [H, q] of Object.entries(T.files || {})) typeof q == "string" && F.push({
            name: H,
            kind: f(H),
            content: q
          });
          return !F.length && typeof T.html == "string" && F.push({
            name: "index.html",
            kind: "text",
            content: T.html
          }), {
            info: S,
            files: F
          };
        }
        if (T.runtime === "hmng" && t.controller.storage?.appReadPackage) {
          const F = await t.controller.storage.appReadPackage(T.id);
          if (F) {
            const H = await wi(new Uint8Array(await F.arrayBuffer())), q = [];
            for (const [he, ie] of Object.entries(H.files)) {
              const C = he.replace(/^app\//, ""), oe = f(C);
              q.push(oe === "text" ? {
                name: C,
                kind: oe,
                content: d(ie)
              } : {
                name: C,
                kind: oe
              });
            }
            return {
              info: S,
              files: q
            };
          }
        }
        const j = c[T.id];
        if (j) {
          const F = await fetch(`./assets/apps/${j}/index.html?v=${encodeURIComponent(t.controller.version)}`, { cache: "no-cache" });
          if (!F.ok) return {
            info: S,
            files: []
          };
          const H = [{
            name: "index.html",
            kind: "text",
            content: await F.text()
          }], q = T.icon || T.iconFallback || "";
          if (q && !/^data:/i.test(q)) {
            const he = q.split("/").slice(-2).join("/");
            H.push({
              name: he,
              kind: "image",
              url: q
            });
          }
          return {
            info: S,
            files: H
          };
        }
        return {
          info: S,
          files: []
        };
      } catch (j) {
        return console.warn("[HummingOS App Studio] Could not read app files", x, j), {
          info: S,
          files: []
        };
      }
    },
    async saveWebApp(x) {
      const T = await t.controller.installer.installHtml({
        id: x.id,
        name: x.name,
        description: x.description,
        category: x.category,
        icon: x.icon,
        files: x.files
      }, { source: "custom" });
      return await t.controller.refreshApps(), u(t.controller.appFor(T.id) || T);
    },
    async deleteApp(x) {
      const T = t.controller.appFor(x);
      if (!T || T.source === "builtin") throw new Error("Built-in applications cannot be removed.");
      const S = t.controller.windows.find((j) => j.appId === x && j.id !== t.win.id);
      S && t.controller.closeWindow(S.id), await t.controller.installer.uninstall(x), await t.controller.refreshApps();
    },
    openApp(x) {
      t.controller.openApp(x);
    },
    async installHmng(x, T) {
      return t.controller.promptInstallHmng(x, T);
    },
    exportFile(x, T, S) {
      t.controller.downloadBytes(x, T, S);
    },
    createPreview: p,
    showToast(x) {
      t.controller.showToast(x);
    }
  };
  lr(async () => {
    try {
      const x = await yx("studio", t.controller.version);
      if (a) return;
      if (typeof x.mountAppStudio != "function") throw new Error("The App Studio module did not load correctly.");
      s = x.mountAppStudio(r, m), y(n, !1);
    } catch (x) {
      if (a) return;
      y(n, !1), y(i, x instanceof Error ? x.message : String(x), !0), console.error("[HummingOS] App Studio could not load", x);
    }
  }), es(() => {
    a = !0;
    for (const x of Array.from(o)) try {
      x();
    } catch {
    }
    o.clear();
    try {
      s?.destroy();
    } catch {
    }
    s = null;
  });
  var g = xx(), v = A(g);
  dt(v, (x) => r = x, () => r);
  var b = w(v, 2), E = (x) => {
    var T = kx();
    O(x, T);
  };
  ue(b, (x) => {
    l(n) && !l(i) && x(E);
  });
  var _ = w(b, 2), I = (x) => {
    var T = Sx(), S = w(A(T), 2), j = $(S, !0), F = w(S, 2);
    k(T), K(() => L(j, l(i))), D("click", F, () => t.controller.closeWindow(t.win.id)), O(x, T);
  };
  ue(_, (x) => {
    l(i) && x(I);
  }), k(g), O(e, g), yt();
}
Ft(["click"]);
var Ex = /* @__PURE__ */ Z('<div class="hmng-overlay" role="status"> </div>'), Tx = /* @__PURE__ */ Z('<div class="hmng-error" role="alert"><b> </b> <p> </p> <button type="button">Close window</button></div>'), Ix = /* @__PURE__ */ Z('<div class="hmng-app-wrap"><div class="hmng-host"></div> <!> <!></div>');
function Mx(e, t) {
  _t(t, !0);
  let r, n = /* @__PURE__ */ U(""), i = /* @__PURE__ */ U(!0), s = null, a = !1;
  const o = /* @__PURE__ */ ke(() => t.app.grantedPermissions || []);
  Yt(() => {
    const m = l(o);
    try {
      s?.setPermissions(m.slice());
    } catch {
    }
  }), lr(async () => {
    try {
      const m = t.controller.createHostBridge(t.app, l(o).slice(), t.win.id), g = (v) => {
        console.error("[HummingOS] " + t.app.name + " reported an error: " + v);
      };
      if (t.app.runtime === "hmng") {
        if (!t.controller.storage?.appReadPackage) throw new Error("Application storage is not available.");
        const v = await t.controller.storage.appReadPackage(t.app.id);
        if (!v) throw new Error("The application package is missing. Install the application again.");
        const b = new Uint8Array(await v.arrayBuffer());
        if (a) return;
        s = await mp({
          packageBytes: b,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          permissions: l(o).slice(),
          host: m,
          sharedModules: t.controller.resolveSharedModule,
          dialogMessage: (E, _) => t.controller.notify(E, _),
          onError: g
        });
      } else {
        const v = t.app.files && typeof t.app.files == "object" ? t.app.files : {}, b = String(t.app.entry || "app/index.html").replace(/^app\//, "") || "index.html", E = typeof v[b] == "string" ? v[b] : typeof t.app.html == "string" && t.app.html ? t.app.html : typeof v["index.html"] == "string" ? v["index.html"] : "";
        if (!E.trim()) throw new Error("This HTML application has no entry page.");
        const _ = {};
        for (const [I, x] of Object.entries(v))
          typeof x == "string" && (_["app/" + I.replace(/^\.?\//, "")] = x);
        if (_["app/" + b] = E, a) return;
        s = await _x({
          html: E,
          files: _,
          htmlBasePath: "app/" + b,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          window: t.app.window,
          host: m,
          dialogMessage: (I, x) => t.controller.notify(I, x),
          onError: g
        });
      }
      a ? (s?.dispose(), s = null) : y(i, !1);
    } catch (m) {
      if (a) return;
      y(i, !1), y(n, m instanceof Error ? m.message : String(m), !0), console.error("[HummingOS] " + t.app.name + " could not start", m);
    }
  }), es(() => {
    a = !0;
    try {
      s?.dispose();
    } catch {
    }
    s = null;
  });
  var c = Ix(), u = A(c);
  dt(u, (m) => r = m, () => r);
  var f = w(u, 2), d = (m) => {
    var g = Ex(), v = $(g);
    K(() => L(v, `Starting ${t.app.name ?? ""}…`)), O(m, g);
  };
  ue(f, (m) => {
    l(i) && !l(n) && m(d);
  });
  var h = w(f, 2), p = (m) => {
    var g = Tx(), v = A(g), b = $(v), E = w(v, 2), _ = $(E, !0), I = w(E, 2);
    k(g), K(() => {
      L(b, `${t.app.name ?? ""} could not start`), L(_, l(n));
    }), D("click", I, () => t.controller.closeWindow(t.win.id)), O(m, g);
  };
  ue(h, (m) => {
    l(n) && m(p);
  }), k(c), K(() => se(u, "data-hmng-host", t.app.id)), O(e, c), yt();
}
Ft(["click"]);
var Ox = /* @__PURE__ */ Z('<div class="os-app-missing">This application is not available.</div>');
function Px(e, t) {
  _t(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ U(0);
  Yt(() => {
    r().files.length, y(n, l(n) + 1);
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
    const g = p[m];
    return typeof g != "function" ? g : i.has(String(m)) ? async (...v) => {
      const b = await g.apply(p, v);
      return r().systemFilesChanged(), b;
    } : g.bind(p);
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
  Yt(() => {
    const h = r().storage;
    h && typeof h.readFile == "function" && (a.storage = s(h));
  });
  var o = Xr(), c = Lt(o), u = (h) => {
    var p = Xr(), m = Lt(p), g = (S) => {
      q1(S, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, v = (S) => {
      Y2(S, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, b = (S) => {
      iS(S, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, E = (S) => {
      oS(S, {});
    }, _ = (S) => {
      var j = Xr(), F = Lt(j);
      qm(F, () => t.win.id, (H) => {
        _S(H, { get api() {
          return a;
        } });
      }), O(S, j);
    }, I = (S) => {
      $S(S, { get controller() {
        return r();
      } });
    }, x = (S) => {
      HS(S, { get controller() {
        return r();
      } });
    }, T = (S) => {
      Ax(S, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    };
    ue(m, (S) => {
      t.app.component === "browser" ? S(g) : t.app.component === "files" ? S(v, 1) : t.app.component === "editor" ? S(b, 2) : t.app.component === "calculator" ? S(E, 3) : t.app.component === "console" ? S(_, 4) : t.app.component === "settings" ? S(I, 5) : t.app.component === "about" ? S(x, 6) : t.app.component === "studio" && S(T, 7);
    }), O(h, p);
  }, f = (h) => {
    Mx(h, {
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
    var p = Ox();
    O(h, p);
  };
  ue(c, (h) => {
    t.app?.runtime === "builtin" ? h(u) : t.app ? h(f, 1) : h(d, -1);
  }), O(e, o), yt();
}
var zx = /* @__PURE__ */ Z('<span class="os-window-app-icon"><!></span>'), Nx = /* @__PURE__ */ Z('<section role="dialog"><header class="os-window-titlebar"><div class="os-window-caption"><!> <strong> </strong></div> <div class="os-window-controls"><button type="button" data-window-action="minimize" title="Minimize" aria-label="Minimize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5h8" stroke="currentColor" stroke-width="1.4"></path></svg></button> <button type="button" data-window-action="maximize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.4"></rect></svg></button> <button type="button" data-window-action="close" class="close" title="Close" aria-label="Close"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.4"></path></svg></button></div></header> <div class="os-window-body"><!></div></section>');
function Cx(e, t) {
  _t(t, !0);
  const r = /* @__PURE__ */ ke(() => t.controller.appFor(t.win.appId));
  let n, i = /* @__PURE__ */ U(!1), s = null, a = {
    width: t.win.width,
    height: t.win.height
  };
  function o(S) {
    if (S.button !== 0 || t.win.maximized) return;
    const j = S.target;
    if (j.closest("button") || j.closest(".humming-browser-tab") || j.closest(".humming-browser-tabbar")) return;
    t.controller.focusWindow(t.win.id);
    const F = S.currentTarget, H = {
      x: S.clientX,
      y: S.clientY,
      left: t.win.left,
      top: t.win.top
    };
    y(i, !0);
    try {
      F.setPointerCapture(S.pointerId);
    } catch {
    }
    const q = (ie) => {
      if (ie.pointerId !== S.pointerId) return;
      const C = t.controller.uiScale || 1;
      t.controller.moveWindow(t.win.id, H.left + (ie.clientX - H.x) / C, H.top + (ie.clientY - H.y) / C);
    }, he = (ie) => {
      ie.pointerId === S.pointerId && (y(i, !1), F.removeEventListener("pointermove", q), F.removeEventListener("pointerup", he), F.removeEventListener("pointercancel", he));
    };
    F.addEventListener("pointermove", q), F.addEventListener("pointerup", he), F.addEventListener("pointercancel", he);
  }
  function c() {
    typeof ResizeObserver > "u" || !n || (s = new ResizeObserver(() => {
      if (!n || t.win.maximized) return;
      const S = n.getBoundingClientRect(), j = t.controller.uiScale || 1, F = Math.round(S.width / j), H = Math.round(S.height / j);
      Math.abs(F - t.win.width) < 2 && Math.abs(H - t.win.height) < 2 || F === a.width && H === a.height || (a = {
        width: F,
        height: H
      }, t.controller.resizeWindow(t.win.id, F, H));
    }), s.observe(n));
  }
  Yt(() => {
    n && !s && c();
  }), es(() => {
    s?.disconnect(), s = null;
  });
  var u = Nx();
  let f;
  var d = A(u), h = A(d), p = A(h), m = (S) => {
    var j = zx(), F = A(j);
    Si(F, { get app() {
      return l(r);
    } }), k(j), K(() => se(j, "data-app-icon", t.win.appId)), O(S, j);
  };
  ue(p, (S) => {
    l(r) && S(m);
  });
  var g = w(p, 2), v = $(g, !0);
  k(h);
  var b = w(h, 2), E = A(b), _ = w(E, 2), I = w(_, 2);
  k(b), k(d);
  var x = w(d, 2), T = A(x);
  Px(T, {
    get controller() {
      return t.controller;
    },
    get win() {
      return t.win;
    },
    get app() {
      return l(r);
    }
  }), k(x), k(u), dt(u, (S) => n = S, () => n), K((S) => {
    f = Je(u, 1, "os-window", null, f, {
      maximized: t.win.maximized,
      minimized: t.win.minimized,
      dragging: l(i)
    }), se(u, "data-app", t.win.appId), se(u, "data-window", t.win.id), se(u, "aria-label", t.win.title), Wn(u, S), L(v, t.win.title), se(_, "title", t.win.maximized ? "Restore" : "Maximize"), se(_, "aria-label", t.win.maximized ? "Restore" : "Maximize"), se(x, "id", `body-${t.win.id}`);
  }, [() => `left:${t.win.left}px;top:${t.win.top}px;width:${t.win.width}px;height:${t.win.height}px;z-index:${t.win.z};min-width:${Math.min(t.win.width, Math.max(290, l(r)?.window.minWidth || 0))}px;min-height:${Math.min(t.win.height, Math.max(210, l(r)?.window.minHeight || 0))}px`]), D("pointerdown", u, () => t.controller.focusWindow(t.win.id)), D("pointerdown", d, o), D("dblclick", d, (S) => {
    S.target.closest("button,.humming-browser-tab,.humming-browser-tabbar") || t.controller.toggleMaximize(t.win.id);
  }), D("click", E, (S) => {
    S.stopPropagation(), t.controller.minimizeWindow(t.win.id);
  }), D("click", _, (S) => {
    S.stopPropagation(), t.controller.toggleMaximize(t.win.id);
  }), D("click", I, (S) => {
    S.stopPropagation(), t.controller.closeWindow(t.win.id);
  }), O(e, u), yt();
}
Ft([
  "pointerdown",
  "dblclick",
  "click"
]);
var Dx = /* @__PURE__ */ Z('<img alt=""/>'), Lx = /* @__PURE__ */ Z('<button type="button"><span> </span><b> </b></button>'), Rx = /* @__PURE__ */ Z('<button class="os-launch-item" type="button"><span class="os-app-icon"><!></span> <b> </b> <small> </small></button>'), Fx = /* @__PURE__ */ Z('<p class="os-no-results"> </p>'), $x = /* @__PURE__ */ Z('<button type="button" data-action="logout" class="os-logout-button" title="Lock the desktop">Lock</button>'), jx = /* @__PURE__ */ Z('<section class="os-launcher" id="os-launcher" role="dialog" aria-label="Applications"><div class="os-menu-header"><button class="os-launch-user" id="os-user-button" type="button"><span class="os-user-avatar" id="os-user-avatar"><!></span> <span id="os-user-name"> </span></button> <label class="os-launch-search"><input type="search" id="os-launch-search" placeholder="Search..." autocomplete="off" spellcheck="false"/></label> <button class="os-menu-close" type="button" aria-label="Close">×</button></div> <div class="os-menu-content"><aside class="os-launch-categories" id="os-launch-categories"></aside> <div class="os-launch-main"><div class="os-launch-section-heading" id="os-launch-section-heading"> </div> <div class="os-launch-grid" id="os-launch-grid"><!></div></div></div> <div class="os-launch-footer"><span>Applications</span> <div class="os-launch-footer-actions"><!> <button type="button" data-action="startup">Startup</button></div></div></section>');
function Hx(e, t) {
  _t(t, !0);
  let r = bn(t, "controller", 7), n, i;
  const s = /* @__PURE__ */ ke(() => {
    const X = r().launcherQuery.trim().toLowerCase();
    return r().apps.filter((Q) => X ? `${Q.name} ${Q.description} ${Q.category}`.toLowerCase().includes(X) : r().launcherCategory === "Favorites" ? Q.favorite : r().launcherCategory === "All Applications" || Q.category === r().launcherCategory);
  }), a = /* @__PURE__ */ ke(() => r().launcherQuery.trim() ? "Search Results" : r().launcherCategory);
  function o() {
    requestAnimationFrame(() => {
      if (!r().launcherOpen || !n) return;
      n.focus({ preventScroll: !0 });
      const X = n.value.length;
      try {
        n.setSelectionRange(X, X);
      } catch {
      }
    });
  }
  function c(X) {
    r().launcherCategory = X, r().launcherQuery = "", o();
  }
  Yt(() => {
    r().launcherOpen && o();
  });
  var u = jx(), f = A(u), d = A(f), h = A(d), p = A(h), m = (X) => {
    var Q = Dx();
    K(() => se(Q, "src", r().avatar)), O(X, Q);
  }, g = (X) => {
    var Q = Mr();
    K((xe) => L(Q, xe), [() => (r().activeAccount?.name || "S").charAt(0).toUpperCase()]), O(X, Q);
  };
  ue(p, (X) => {
    r().avatar ? X(m) : X(g, -1);
  }), k(h);
  var v = w(h, 2), b = $(v, !0);
  k(d);
  var E = w(d, 2), _ = A(E);
  vt(_), dt(_, (X) => n = X, () => n), k(E);
  var I = w(E, 2);
  k(f);
  var x = w(f, 2), T = A(x);
  Ke(T, 21, () => T1, (X) => X.id, (X, Q) => {
    var xe = Lx();
    let ee;
    var re = A(xe), Ce = $(re, !0), fe = w(re), Te = $(fe, !0);
    k(xe), K((Pe) => {
      se(xe, "data-launch-category", l(Q).id), ee = Je(xe, 1, "", null, ee, { active: Pe }), L(Ce, l(Q).icon), L(Te, l(Q).label);
    }, [() => !r().launcherQuery.trim() && r().launcherCategory === l(Q).id]), D("click", xe, () => c(l(Q).id)), O(X, xe);
  }), k(T);
  var S = w(T, 2), j = A(S), F = $(j, !0), H = w(j, 2), q = A(H), he = (X) => {
    var Q = Xr(), xe = Lt(Q);
    Ke(xe, 17, () => l(s), (ee) => ee.id, (ee, re) => {
      var Ce = Rx(), fe = A(Ce), Te = A(fe);
      Si(Te, { get app() {
        return l(re);
      } }), k(fe);
      var Pe = w(fe, 2), Fe = $(Pe, !0), ve = w(Pe, 2), Ie = $(ve, !0);
      k(Ce), K(() => {
        se(Ce, "data-launch-app", l(re).id), se(fe, "data-app-icon", l(re).id), L(Fe, l(re).name), L(Ie, l(re).description);
      }), D("click", Ce, () => r().openApp(l(re).id)), O(ee, Ce);
    }), O(X, Q);
  }, ie = (X) => {
    var Q = Fx(), xe = $(Q, !0);
    K((ee) => L(xe, ee), [() => r().launcherQuery.trim() ? "No applications match your search." : "No applications in this category yet."]), O(X, Q);
  };
  ue(q, (X) => {
    l(s).length ? X(he) : X(ie, -1);
  }), k(H), k(S), k(x);
  var C = w(x, 2), oe = w(A(C), 2), le = A(oe), be = (X) => {
    var Q = $x();
    D("click", Q, () => r().logout()), O(X, Q);
  };
  ue(le, (X) => {
    r().activeAccount && X(be);
  });
  var ce = w(le, 2);
  k(oe), k(C), k(u), dt(u, (X) => i = X, () => i), K(() => {
    se(d, "title", r().activeAccount ? "Signed in as " + r().activeAccount.name : "Sign in"), L(b, r().activeAccount?.name || "Sign in"), L(F, l(a));
  }), D("click", d, () => r().openSignInPrompt()), en(_, () => r().launcherQuery, (X) => r().launcherQuery = X), D("click", I, () => r().toggleLauncher(!1)), D("click", ce, () => r().returnToStartup()), O(e, u), yt();
}
Ft(["click"]);
var Bf = /* @__PURE__ */ Z("<span> </span>"), Bx = /* @__PURE__ */ Z('<span class="blank"></span>'), Wx = /* @__PURE__ */ Z('<section class="os-quick-panel" id="os-quick" role="dialog" aria-label="Quick settings"><div class="os-panel-heading"><strong>Quick settings</strong> <small> </small></div> <div class="os-quick-clock"><span class="os-quick-time"> </span> <span class="os-quick-date"> </span></div> <div class="os-quick-grid"><button type="button"><span>◐</span><b>Appearance</b><small> </small></button> <button type="button"><span>▧</span><b>Settings</b><small>Desktop settings</small></button> <button type="button"><span>▣</span><b>Browser</b><small>Open a window</small></button> <button type="button"><span>&gt;_</span><b>Console</b><small>Run nano and commands</small></button></div> <div class="os-quick-section"><b>Calendar</b> <div class="os-quick-calendar"><div class="os-quick-calendar-head"><span> </span></div> <div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div> <div class="os-quick-section"><b>Network</b> <dl class="os-quick-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>State</dt><dd> </dd></div></dl></div> <div class="os-panel-foot"><span>JavaScript desktop</span><span> </span></div></section>');
function Ux(e, t) {
  _t(t, !0);
  let r = /* @__PURE__ */ U(We(/* @__PURE__ */ new Date())), n = null;
  lr(() => (y(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
    y(r, /* @__PURE__ */ new Date(), !0);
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
  ], s = /* @__PURE__ */ ke(() => l(r).toLocaleDateString(void 0, {
    month: "long",
    year: "numeric"
  })), a = /* @__PURE__ */ ke(() => {
    const P = l(r).getFullYear(), V = l(r).getMonth(), pe = (new Date(P, V, 1).getDay() + 6) % 7, $e = new Date(P, V + 1, 0).getDate(), tt = [];
    for (let Ze = 0; Ze < pe; Ze++) tt.push(null);
    for (let Ze = 1; Ze <= $e; Ze++) tt.push(Ze);
    for (; tt.length % 7; ) tt.push(null);
    return tt;
  }), o = /* @__PURE__ */ ke(() => l(r).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long"
  })), c = /* @__PURE__ */ ke(() => l(r).getDate()), u = /* @__PURE__ */ ke(() => t.controller.clock.time || l(r).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit"
  })), f = /* @__PURE__ */ ke(() => t.controller.prefs.theme === "light" ? "Light theme" : t.controller.prefs.theme === "night" ? "Dark theme" : t.controller.prefs.theme === "graphite" ? "Graphite theme" : "Forest theme");
  var d = Wx(), h = A(d), p = w(A(h), 2), m = $(p, !0);
  k(h);
  var g = w(h, 2), v = A(g), b = $(v, !0), E = w(v, 2), _ = $(E, !0);
  k(g);
  var I = w(g, 2), x = A(I), T = w(A(x), 2), S = $(T);
  k(x);
  var j = w(x, 2), F = w(j, 2), H = w(F, 2);
  k(I);
  var q = w(I, 2), he = w(A(q), 2), ie = A(he), C = A(ie), oe = $(C, !0);
  k(ie);
  var le = w(ie, 2);
  Ke(le, 21, () => i, so, (P, V) => {
    var pe = Bf(), $e = $(pe, !0);
    K(() => L($e, l(V))), O(P, pe);
  }), k(le);
  var be = w(le, 2);
  Ke(be, 21, () => l(a), so, (P, V) => {
    var pe = Xr(), $e = Lt(pe), tt = (rt) => {
      var Nt = Bx();
      O(rt, Nt);
    }, Ze = (rt) => {
      var Nt = Bf(), yr = $(Nt, !0);
      K(() => {
        Je(Nt, 1, Kt(l(V) === l(c) ? "today" : "")), L(yr, l(V));
      }), O(rt, Nt);
    };
    ue($e, (rt) => {
      l(V) === null ? rt(tt) : rt(Ze, -1);
    }), O(P, pe);
  }), k(be), k(he), k(q);
  var ce = w(q, 2), X = w(A(ce), 2), Q = A(X), xe = w(A(Q)), ee = $(xe);
  k(Q);
  var re = w(Q, 2), Ce = w(A(re)), fe = $(Ce, !0);
  k(re);
  var Te = w(re, 2), Pe = w(A(Te)), Fe = $(Pe, !0);
  k(Te);
  var ve = w(Te, 2), Ie = w(A(ve)), Qe = $(Ie, !0);
  k(ve);
  var Ue = w(ve, 2), et = w(A(Ue)), ct = $(et, !0);
  k(Ue), k(X), k(ce);
  var N = w(ce, 2), ne = w(A(N)), Ee = $(ne, !0);
  k(N), k(d), K(() => {
    L(m, t.controller.clock.date), L(b, l(u)), L(_, l(o)), L(S, `${l(f) ?? ""} · click to switch`), L(oe, l(s)), L(ee, `${t.controller.networkInfo.protocol ?? ""}${t.controller.networkInfo.secure ? " (secure)" : ""}`), L(fe, t.controller.networkInfo.host || "Local file"), L(Fe, t.controller.networkInfo.proxy), L(Qe, t.controller.networkInfo.webSocket), L(ct, t.controller.networkInfo.online ? "Online" : "Offline"), L(Ee, t.controller.networkInfo.origin);
  }), D("click", x, () => t.controller.toggleTheme()), D("click", j, () => t.controller.openApp("settings")), D("click", F, () => t.controller.openApp("browser")), D("click", H, () => t.controller.openApp("console")), O(e, d), yt();
}
Ft(["click"]);
var Zx = /* @__PURE__ */ Z('<section class="os-context-menu" id="os-context" role="menu"><button type="button" role="menuitem">Arrange icons to top</button> <button type="button" role="menuitem">Arrange icons to left</button> <button type="button" role="menuitem">Arrange icons to right</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Change wallpaper</button> <button type="button" role="menuitem">Refresh desktop</button></section>');
function qx(e, t) {
  _t(t, !0);
  let r, n = /* @__PURE__ */ U(0), i = /* @__PURE__ */ U(0);
  function s(h) {
    const p = t.controller.desktopIconIds;
    t.controller.saveIconPositions(up(p, h)), t.controller.closePanels();
  }
  lr(() => {
    const h = jo(), p = r?.offsetWidth || 200, m = r?.offsetHeight || 190;
    y(n, Math.round(Math.max(6, Math.min(t.controller.contextMenu.x, h.width - p - 6))), !0), y(i, Math.round(Math.max(6, Math.min(t.controller.contextMenu.y, h.height - m - 6))), !0);
  });
  var a = Zx(), o = A(a), c = w(o, 2), u = w(c, 2), f = w(u, 4), d = w(f, 2);
  k(a), dt(a, (h) => r = h, () => r), K(() => Wn(a, `left:${l(n)}px;top:${l(i)}px`)), D("click", o, () => s("top")), D("click", c, () => s("left")), D("click", u, () => s("right")), D("click", f, () => {
    t.controller.closePanels(), t.controller.openApp("settings");
  }), D("click", d, () => {
    t.controller.closePanels(), t.controller.refreshDesktopItems(), t.controller.showToast("Desktop refreshed");
  }), O(e, a), yt();
}
Ft(["click"]);
var Gx = /* @__PURE__ */ Z('<button type="button"><span class="os-pinned-icon"><!></span></button>'), Vx = /* @__PURE__ */ Z('<span class="os-task-icon"><!></span>'), Kx = /* @__PURE__ */ Z('<button type="button"><!> <small> </small></button>'), Jx = /* @__PURE__ */ Z('<nav class="os-taskbar" aria-label="Home taskbar"><button class="os-start-button" type="button" aria-label="Applications"><img src="./assets/humming.png" alt=""/></button> <span class="os-task-separator"></span> <div class="os-pinned-apps"></div> <span class="os-task-separator"></span> <div class="os-running-apps" id="os-running-apps"></div> <div class="os-tray"><button type="button" class="os-tray-clock" title="Quick settings and clock" aria-label="Quick settings and clock" data-quick-toggle=""><strong> </strong> <small><span class="os-tray-theme"> </span> </small></button></div></nav>');
function Yx(e, t) {
  _t(t, !0);
  const r = /* @__PURE__ */ ke(() => lp.find((g) => g.id === t.controller.prefs.theme)?.label || t.controller.prefs.theme);
  var n = Jx(), i = A(n), s = w(i, 4);
  Ke(s, 21, () => t.controller.pinnedApps, (g) => g.id, (g, v) => {
    var b = Gx(), E = A(b), _ = A(E);
    Si(_, { get app() {
      return l(v);
    } }), k(E), k(b), K(() => {
      se(b, "data-open-app", l(v).id), se(b, "title", l(v).name), se(b, "aria-label", l(v).name), se(E, "data-app-icon", l(v).id);
    }), D("click", b, () => t.controller.openApp(l(v).id)), O(g, b);
  }), k(s);
  var a = w(s, 4);
  Ke(a, 21, () => t.controller.windows, (g) => g.id, (g, v) => {
    const b = /* @__PURE__ */ ke(() => t.controller.appFor(l(v).appId));
    var E = Kx();
    let _;
    var I = A(E), x = (j) => {
      var F = Vx(), H = A(F);
      Si(H, { get app() {
        return l(b);
      } }), k(F), K(() => se(F, "data-app-icon", l(v).appId)), O(j, F);
    };
    ue(I, (j) => {
      l(b) && j(x);
    });
    var T = w(I, 2), S = $(T, !0);
    k(E), K(() => {
      _ = Je(E, 1, "os-running-item", null, _, {
        active: l(v).id === t.controller.focusedId,
        minimized: l(v).minimized
      }), se(E, "data-task-window", l(v).id), se(E, "title", l(v).title), L(S, l(v).title);
    }), D("click", E, () => t.controller.toggleTaskbarWindow(l(v).id)), O(g, E);
  }), k(a);
  var o = w(a, 2), c = A(o), u = A(c), f = $(u, !0), d = w(u, 2), h = A(d), p = $(h, !0), m = w(h);
  k(d), k(c), k(o), k(n), K((g) => {
    se(n, "data-mode", t.controller.prefs.taskbarMode), se(n, "data-liquid", g), L(f, t.controller.clock.time), L(p, l(r)), L(m, ` · ${t.controller.clock.date ?? ""}`);
  }, [() => String(t.controller.prefs.taskbarLiquidGlass)]), D("click", i, () => t.controller.toggleLauncher()), D("click", c, () => t.controller.toggleQuick()), O(e, n), yt();
}
Ft(["click"]);
var Wf = /* @__PURE__ */ Z('<img alt=""/>'), Xx = /* @__PURE__ */ Z('<button type="button"><span class="os-lock-account-avatar"><!></span> <b> </b></button>'), Qx = /* @__PURE__ */ Z('<div class="os-lock-accounts" aria-label="Saved accounts"><!> <button type="button" class="os-lock-account os-lock-account-other" title="Sign in with another name"><span class="os-lock-account-avatar">＋</span> <b>Other user</b></button></div>'), eA = /* @__PURE__ */ Z('<p class="os-lock-error" id="os-lock-error" role="alert"> </p>'), tA = /* @__PURE__ */ Z('<button type="button" class="os-lock-skip">Continue without signing in</button>'), rA = /* @__PURE__ */ Z('<section class="os-lock" id="os-lock" aria-label="Sign in"><div class="os-lock-brand"><img src="./assets/humminglogo.png" alt=""/><span>HummingOS</span></div> <div class="os-lock-clock"><strong> </strong><span> </span></div> <div class="os-lock-panel"><!> <div class="os-lock-avatar" id="os-lock-avatar" aria-hidden="true"><!></div> <h1 id="os-lock-title"> </h1> <p class="os-lock-subtitle" id="os-lock-subtitle"> </p> <form class="os-lock-form" id="os-lock-form" autocomplete="off"><label class="os-lock-field"><span>User name</span> <input id="os-lock-name" type="text" maxlength="40" placeholder="HummingOS user" autocomplete="off" spellcheck="false"/></label> <label class="os-lock-field"><span>Password</span> <input id="os-lock-password" type="password" maxlength="80" autocomplete="off"/></label> <!> <div class="os-lock-actions"><!> <button type="submit" class="os-lock-submit"> </button></div></form></div></section>');
function nA(e, t) {
  _t(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ U(We(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ U(""), s;
  const a = /* @__PURE__ */ ke(() => r().lock.reason), o = /* @__PURE__ */ ke(() => r().activeAccount), c = /* @__PURE__ */ ke(() => r().accounts.find((ve) => ve.name.toLowerCase() === l(n).trim().toLowerCase()) || null), u = /* @__PURE__ */ ke(() => l(c) || (l(n).trim() ? null : l(o))), f = /* @__PURE__ */ ke(() => l(a) === "startup" && l(o) || l(a) === "lock" && l(o) ? "Welcome back, " + l(o).name : "Sign in to HummingOS"), d = /* @__PURE__ */ ke(() => l(a) === "startup" ? "Sign in, or continue without an account." : l(a) === "lock" ? "The desktop is locked. Sign in to continue." : "Sign in with your local profile."), h = /* @__PURE__ */ ke(() => l(a) === "startup" || !r().activeAccount);
  async function p(ve) {
    if (ve.preventDefault(), r().lock.busy) return;
    const Ie = l(n).replace(/\s+/g, " ").trim();
    if (!Ie) {
      r().lock.error = "Enter a user name to sign in.", s?.focus({ preventScroll: !0 });
      return;
    }
    const Qe = r().accounts.find((Ue) => Ue.name.toLowerCase() === Ie.toLowerCase());
    Qe ? await r().signInAccount(Qe.id) : await r().signIn(Ie), y(i, "");
  }
  function m() {
    y(n, ""), r().lock.error = "", tr().then(() => s?.focus({ preventScroll: !0 }));
  }
  Yt(() => {
    !r().lock.visible || r().lock.ask || requestAnimationFrame(() => {
      !r().lock.visible || !s || (s.focus({ preventScroll: !0 }), s.value && s.select());
    });
  }), lr(() => {
    r().accounts.length === 0 && tr().then(() => s?.focus({ preventScroll: !0 }));
  });
  var g = rA(), v = w(A(g), 2), b = A(v), E = $(b, !0), _ = w(b), I = $(_, !0);
  k(v);
  var x = w(v, 2), T = A(x), S = (ve) => {
    var Ie = Qx(), Qe = A(Ie);
    Ke(Qe, 17, () => r().accounts, (et) => et.id, (et, ct) => {
      var N = Xx();
      let ne;
      var Ee = A(N), P = A(Ee), V = (Ze) => {
        var rt = Wf();
        K(() => se(rt, "src", l(ct).avatar)), O(Ze, rt);
      }, pe = (Ze) => {
        var rt = Mr();
        K((Nt) => L(rt, Nt), [() => Ws(l(ct).name)]), O(Ze, rt);
      };
      ue(P, (Ze) => {
        l(ct).avatar ? Ze(V) : Ze(pe, -1);
      }), k(Ee);
      var $e = w(Ee, 2), tt = $($e, !0);
      k(N), K(() => {
        ne = Je(N, 1, "os-lock-account", null, ne, { selected: l(ct).id === r().activeAccountId }), se(N, "title", "Sign in as " + l(ct).name), L(tt, l(ct).name);
      }), D("click", N, () => r().signInAccount(l(ct).id)), O(et, N);
    });
    var Ue = w(Qe, 2);
    k(Ie), D("click", Ue, m), O(ve, Ie);
  };
  ue(T, (ve) => {
    r().accounts.length && ve(S);
  });
  var j = w(T, 2), F = A(j), H = (ve) => {
    var Ie = Wf();
    K(() => se(Ie, "src", l(u).avatar)), O(ve, Ie);
  }, q = (ve) => {
    var Ie = Mr();
    K((Qe) => L(Ie, Qe), [() => Ws(l(u).name)]), O(ve, Ie);
  }, he = (ve) => {
    var Ie = Mr();
    K((Qe) => L(Ie, Qe), [() => Ws(l(n))]), O(ve, Ie);
  };
  ue(F, (ve) => {
    l(u)?.avatar ? ve(H) : l(u) ? ve(q, 1) : ve(he, -1);
  }), k(j);
  var ie = w(j, 2), C = $(ie, !0), oe = w(ie, 2), le = $(oe, !0), be = w(oe, 2), ce = A(be), X = w(A(ce), 2);
  vt(X), dt(X, (ve) => s = ve, () => s), k(ce);
  var Q = w(ce, 2), xe = w(A(Q), 2);
  vt(xe), k(Q);
  var ee = w(Q, 2), re = (ve) => {
    var Ie = eA(), Qe = $(Ie, !0);
    K(() => L(Qe, r().lock.error)), O(ve, Ie);
  };
  ue(ee, (ve) => {
    r().lock.error && ve(re);
  });
  var Ce = w(ee, 2), fe = A(Ce), Te = (ve) => {
    var Ie = tA();
    D("click", Ie, () => r().continueWithoutSignIn()), O(ve, Ie);
  };
  ue(fe, (ve) => {
    l(h) && ve(Te);
  });
  var Pe = w(fe, 2), Fe = $(Pe, !0);
  k(Ce), k(be), k(x), k(g), K(() => {
    L(E, r().clock.time), L(I, r().clock.date), L(C, l(f)), L(le, l(d)), X.disabled = r().lock.busy, xe.disabled = r().lock.busy, Pe.disabled = r().lock.busy, L(Fe, r().lock.busy ? "Signing in…" : "Sign in");
  }), Jt("submit", be, p), en(X, () => l(n), (ve) => y(n, ve)), en(xe, () => l(i), (ve) => y(i, ve)), O(e, g), yt();
}
Ft(["click"]);
var iA = /* @__PURE__ */ Z("<span> </span>"), sA = /* @__PURE__ */ Z('<div role="status"><div class="os-notification-copy"><b> </b> <!></div> <button type="button" aria-label="Dismiss notification">×</button></div>'), aA = /* @__PURE__ */ Z('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-desktop-file-dialog" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <pre class="os-desktop-file-content"> </pre> <div class="os-dialog-actions"><button type="button" class="os-dialog-primary">Close</button></div></section></div>'), oA = /* @__PURE__ */ Z('<label class="os-permission-row"><input type="checkbox"/> <span><b> </b> <small> </small></span></label>'), lA = /* @__PURE__ */ Z('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog" role="dialog" aria-modal="true" aria-label="Application permissions"><h2> </h2> <p class="os-dialog-sub"> </p> <dl class="os-dialog-meta"><div><dt>Version</dt><dd> </dd></div> <div><dt>Package size</dt><dd> </dd></div> <div><dt>Publisher</dt><dd> </dd></div> <div><dt>Signature</dt><dd> </dd></div></dl> <div class="os-permission-list"><strong>Permissions</strong> <!></div> <p class="os-dialog-note">Permissions you do not allow stay blocked. You can change them later in Settings → Applications. Applications run in a sandboxed frame and cannot read the desktop directly.</p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button" class="os-dialog-primary"> </button></div></section></div>'), cA = /* @__PURE__ */ Z('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-dialog-small" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button"> </button></div></section></div>'), uA = /* @__PURE__ */ Z('<div class="os-notifications" aria-live="polite"></div> <!> <!> <!>', 1);
function fA(e, t) {
  _t(t, !0);
  function r(d) {
    return !Number.isFinite(d) || d <= 0 ? "0 KB" : d < 1048576 ? Math.max(1, Math.round(d / 1024)) + " KB" : (d / 1048576).toFixed(2) + " MB";
  }
  var n = uA(), i = Lt(n);
  Ke(i, 21, () => t.controller.notifications, (d) => d.id, (d, h) => {
    var p = sA();
    let m;
    var g = A(p), v = A(g), b = $(v, !0), E = w(v, 2), _ = (x) => {
      var T = iA(), S = $(T, !0);
      K(() => L(S, l(h).body)), O(x, T);
    };
    ue(E, (x) => {
      l(h).body && x(_);
    }), k(g);
    var I = w(g, 2);
    k(p), K(() => {
      m = Je(p, 1, "os-notification", null, m, {
        success: l(h).tone === "success",
        error: l(h).tone === "error"
      }), L(b, l(h).title);
    }), D("click", I, () => t.controller.dismissNotification(l(h).id)), O(d, p);
  }), k(i);
  var s = w(i, 2), a = (d) => {
    const h = /* @__PURE__ */ ke(() => t.controller.desktopFileView);
    var p = aA(), m = A(p), g = A(m), v = $(g, !0), b = w(g, 2), E = $(b, !0), _ = w(b, 2), I = $(_, !0), x = w(_, 2), T = $(x);
    k(m), k(p), K((S) => {
      se(m, "aria-label", l(h).name), L(v, l(h).name), L(E, S), L(I, l(h).content || "This file is empty.");
    }, [() => l(h).source === "terminal" ? "~" + l(h).path.slice(17) : "/" + l(h).path]), D("click", p, (S) => {
      S.target === S.currentTarget && t.controller.closeDesktopFile();
    }), D("click", T, () => t.controller.closeDesktopFile()), O(d, p);
  };
  ue(s, (d) => {
    t.controller.desktopFileView && d(a);
  });
  var o = w(s, 2), c = (d) => {
    const h = /* @__PURE__ */ ke(() => t.controller.installPrompt);
    var p = lA(), m = A(p), g = A(m), v = $(g), b = w(g, 2), E = $(b, !0), _ = w(b, 2), I = A(_), x = w(A(I)), T = $(x);
    k(I);
    var S = w(I, 2), j = w(A(S)), F = $(j, !0);
    k(S);
    var H = w(S, 2), q = w(A(H)), he = $(q, !0);
    k(H);
    var ie = w(H, 2), C = w(A(ie)), oe = $(C, !0);
    k(ie), k(_);
    var le = w(_, 2), be = w(A(le), 2);
    Ke(be, 16, () => l(h).requested, (ee) => ee, (ee, re) => {
      const Ce = /* @__PURE__ */ ke(() => Xl(re)), fe = /* @__PURE__ */ ke(() => l(h).updating && (l(h).inspection.existing?.grantedPermissions || []).includes(re));
      var Te = oA(), Pe = A(Te);
      vt(Pe);
      var Fe = w(Pe, 2), ve = A(Fe), Ie = $(ve, !0), Qe = w(ve, 2), Ue = $(Qe);
      k(Fe), k(Te), K((et) => {
        Tr(Pe, et), Pe.disabled = l(fe), L(Ie, l(Ce)?.title || re), L(Ue, `${(l(Ce)?.description || "Access to this part of HummingOS.") ?? ""}${l(fe) ? " Already granted." : ""}`);
      }, [() => l(h).selected.includes(re) || l(fe)]), D("change", Pe, () => t.controller.toggleInstallPermission(re)), O(ee, Te);
    }), k(le);
    var ce = w(le, 4), X = A(ce), Q = w(X, 2), xe = $(Q, !0);
    k(ce), k(m), k(p), K((ee) => {
      L(v, `${l(h).updating ? "Update " : "Install "}${l(h).manifest.name ?? ""}?`), L(E, l(h).manifest.description || "This application asks for permission before it can use part of HummingOS."), L(T, `${l(h).updating && l(h).inspection.existing ? l(h).inspection.existing.version + " → " : ""}${l(h).manifest.version ?? ""}`), L(F, ee), L(he, l(h).manifest.author || l(h).inspection.publisher || "Not stated"), L(oe, l(h).inspection.signed && l(h).inspection.signatureValid ? "Signed and verified" : "Not signed"), L(xe, l(h).updating ? "Update" : "Install");
    }, [() => r(l(h).bytes.byteLength)]), D("click", X, () => t.controller.cancelInstallPrompt()), D("click", Q, () => t.controller.confirmInstallPrompt()), O(d, p);
  };
  ue(o, (d) => {
    t.controller.installPrompt && d(c);
  });
  var u = w(o, 2), f = (d) => {
    const h = /* @__PURE__ */ ke(() => t.controller.confirmPrompt);
    var p = cA(), m = A(p), g = A(m), v = $(g, !0), b = w(g, 2), E = $(b, !0), _ = w(b, 2), I = A(_), x = w(I, 2);
    let T;
    var S = $(x, !0);
    k(_), k(m), k(p), K(() => {
      se(m, "aria-label", l(h).title), L(v, l(h).title), L(E, l(h).message), T = Je(x, 1, "os-dialog-primary", null, T, { danger: l(h).danger }), L(S, l(h).confirmLabel);
    }), D("click", I, () => t.controller.resolveConfirm(!1)), D("click", x, () => t.controller.resolveConfirm(!0)), O(d, p);
  };
  ue(u, (d) => {
    t.controller.confirmPrompt && d(f);
  }), O(e, n), yt();
}
Ft(["click", "change"]);
var dA = /* @__PURE__ */ Z('<img alt=""/>'), hA = /* @__PURE__ */ Z('<button type="button"><span><!></span> <b> </b></button>'), pA = /* @__PURE__ */ Z('<div class="os-signin-accounts"></div>'), vA = /* @__PURE__ */ Z('<p class="os-lock-error" role="alert"> </p>'), mA = /* @__PURE__ */ Z('<div class="os-signin-scrim" role="presentation"><section class="os-dialog os-signin-dialog" role="dialog" aria-modal="true" aria-label="Sign in"><h2> </h2> <p class="os-dialog-sub"> </p> <!> <form class="os-signin-form" autocomplete="off"><label><span>User name</span> <input type="text" maxlength="40" placeholder="Your name" autocomplete="off" spellcheck="false"/></label> <label><span>Password</span> <input type="password" maxlength="80" autocomplete="off"/></label> <!> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel"> </button> <button type="submit" class="os-dialog-primary"> </button></div></form></section></div>');
function gA(e, t) {
  _t(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ U(We(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ U(""), s = /* @__PURE__ */ U(!1), a;
  async function o(ie) {
    if (ie.preventDefault(), l(s)) return;
    const C = l(n).replace(/\s+/g, " ").trim();
    if (!C) {
      r().lock.error = "Enter a user name to sign in.", a?.focus({ preventScroll: !0 });
      return;
    }
    y(s, !0);
    try {
      const oe = r().accounts.find((le) => le.name.toLowerCase() === C.toLowerCase());
      oe ? await r().signInAccount(oe.id) : await r().signIn(C), y(i, "");
    } finally {
      y(s, !1);
    }
  }
  async function c(ie) {
    if (!l(s)) {
      y(s, !0);
      try {
        await r().signInAccount(ie);
      } finally {
        y(s, !1);
      }
    }
  }
  Yt(() => {
    r().signInPromptOpen && requestAnimationFrame(() => {
      a && (a.focus({ preventScroll: !0 }), a.value && a.select());
    });
  });
  var u = mA(), f = A(u), d = A(f), h = $(d, !0), p = w(d, 2), m = $(p, !0), g = w(p, 2), v = (ie) => {
    var C = pA();
    Ke(C, 21, () => r().accounts, (oe) => oe.id, (oe, le) => {
      var be = hA();
      let ce;
      var X = A(be), Q = A(X), xe = (fe) => {
        var Te = dA();
        K(() => se(Te, "src", l(le).avatar)), O(fe, Te);
      }, ee = (fe) => {
        var Te = Mr();
        K((Pe) => L(Te, Pe), [() => Ws(l(le).name)]), O(fe, Te);
      };
      ue(Q, (fe) => {
        l(le).avatar ? fe(xe) : fe(ee, -1);
      }), k(X);
      var re = w(X, 2), Ce = $(re, !0);
      k(be), K(() => {
        se(be, "title", "Sign in as " + l(le).name), ce = Je(be, 1, "", null, ce, { selected: l(le).id === r().activeAccountId }), L(Ce, l(le).name);
      }), D("click", be, () => c(l(le).id)), O(oe, be);
    }), k(C), O(ie, C);
  };
  ue(g, (ie) => {
    r().accounts.length && ie(v);
  });
  var b = w(g, 2), E = A(b), _ = w(A(E), 2);
  vt(_), dt(_, (ie) => a = ie, () => a), k(E);
  var I = w(E, 2), x = w(A(I), 2);
  vt(x), k(I);
  var T = w(I, 2), S = (ie) => {
    var C = vA(), oe = $(C, !0);
    K(() => L(oe, r().lock.error)), O(ie, C);
  };
  ue(T, (ie) => {
    r().lock.error && ie(S);
  });
  var j = w(T, 2), F = A(j), H = $(F, !0), q = w(F, 2), he = $(q, !0);
  k(j), k(b), k(f), k(u), K(() => {
    L(h, r().activeAccount ? r().activeAccount.name : "Sign in to HummingOS"), L(m, r().activeAccount ? "Choose another profile below or sign in with a new name." : "Signing in is optional. A local profile keeps your own name, picture and settings."), _.disabled = l(s), x.disabled = l(s), L(H, r().activeAccount ? "Close" : "Continue without signing in"), q.disabled = l(s), L(he, l(s) ? "Signing in…" : "Sign in");
  }), D("click", u, (ie) => {
    ie.target === ie.currentTarget && r().continueWithoutSignIn();
  }), Jt("submit", b, o), en(_, () => l(n), (ie) => y(n, ie)), en(x, () => l(i), (ie) => y(i, ie)), D("click", F, () => r().continueWithoutSignIn()), O(e, u), yt();
}
Ft(["click"]);
var wA = /* @__PURE__ */ Z('<section><div class="os-wallpaper"></div> <!> <div class="os-workspace" id="os-workspace"><!> <div class="os-window-layer" id="os-window-layer"></div> <!> <!> <!></div> <!> <!> <!> <!> <div id="os-toast" role="status"> </div></section>');
function bA(e, t) {
  _t(t, !0);
  let r = bn(t, "controller", 7);
  vg(r());
  let n, i, s = /* @__PURE__ */ U(!1), a = !1, o = null;
  const c = /* @__PURE__ */ ke(() => nu(r().prefs.wallpaper).id);
  function u(N) {
    const ne = N.target;
    ne && (r().launcherOpen && !ne.closest("#os-launcher") && !ne.closest(".os-start-button") && (r().launcherOpen = !1), r().quickOpen && !ne.closest("#os-quick") && !ne.closest(".os-tray") && !ne.closest(".os-top-button") && (r().quickOpen = !1), r().contextMenu.open && !ne.closest("#os-context") && (r().contextMenu.open = !1));
  }
  function f(N) {
    const ne = N.target;
    if (!ne) return;
    if (ne.closest(".os-context-menu")) {
      N.preventDefault();
      return;
    }
    if (ne.closest(".os-window") || ne.closest(".os-desktop-icon") || ne.closest(".os-launcher") || ne.closest(".os-quick-panel")) return;
    N.preventDefault(), r().closePanels();
    const Ee = i.getBoundingClientRect(), P = r().uiScale;
    r().openContextMenu(Math.max(6, (N.clientX - Ee.left) / P), Math.max(6, (N.clientY - Ee.top) / P));
  }
  function d(N) {
    if (!r().prefs.taskbarAutoHide || r().prefs.taskbarMode === "floating") {
      l(s) && y(s, !1);
      return;
    }
    N.clientY >= window.innerHeight - 9 ? y(s, !0) : N.target?.closest(".os-taskbar") || y(s, !1);
  }
  function h(N) {
    const ne = String(N.key || "").toLowerCase();
    return [
      "meta",
      "os",
      "super",
      "hyper"
    ].includes(ne) || [
      "MetaLeft",
      "MetaRight",
      "OSLeft",
      "OSRight",
      "Super_L",
      "Super_R",
      "Hyper_L",
      "Hyper_R"
    ].includes(N.code);
  }
  function p(N) {
    return !N.ctrlKey || !N.altKey || N.metaKey ? !1 : String(N.key || "").toLowerCase() === "t" || N.code === "KeyT";
  }
  function m() {
    r().lock.visible || r().openApp("console");
  }
  const g = /* @__PURE__ */ new WeakMap();
  let v = null;
  function b(N) {
    if (r().lock.visible) {
      N || (a = !0);
      return;
    }
    N || (a = !0, r().toggleLauncher());
  }
  function E() {
    if (r().lock.visible) {
      a = !1;
      return;
    }
    a || r().toggleLauncher(), a = !1;
  }
  function _(N) {
    if (h(N)) {
      N.preventDefault(), N.stopPropagation(), N.stopImmediatePropagation(), b(N.repeat);
      return;
    }
    p(N) && (N.preventDefault(), N.stopPropagation(), N.stopImmediatePropagation(), m());
  }
  function I(N) {
    h(N) && (N.preventDefault(), N.stopPropagation(), N.stopImmediatePropagation(), E());
  }
  function x(N) {
    let ne;
    try {
      ne = N.document;
    } catch {
      return;
    }
    if (!(!ne || g.get(N) === ne)) {
      g.set(N, ne);
      try {
        N.addEventListener("keydown", _, !0), N.addEventListener("keyup", I, !0);
      } catch {
      }
    }
  }
  function T(N, ne = 0) {
    if (ne > 6) return;
    let Ee;
    try {
      Ee = Array.from(N.querySelectorAll("iframe"));
    } catch {
      return;
    }
    for (const P of Ee) {
      let V = null;
      try {
        V = P.contentWindow;
      } catch {
      }
      if (V) {
        x(V);
        try {
          const pe = V.document;
          pe && T(pe, ne + 1);
        } catch {
        }
      }
    }
  }
  function S(N) {
    const ne = N.detail;
    ne && (ne.phase === "down" ? b(!!ne.repeat) : ne.phase === "up" ? E() : ne.phase === "terminal" && m());
  }
  function j(N, ne) {
    const Ee = wl(N.id);
    if (!Ee) return;
    const P = String(ne.key || "").toLowerCase(), V = ne.ctrlKey || ne.metaKey;
    if (V && (P === "t" || P === "n")) {
      P === "t" && ne.shiftKey ? Ee.reopenTab() : Ee.newTab();
      return;
    }
    if (V && P === "w") {
      Ee.closeTab();
      return;
    }
    if (V && P === "l") {
      Ee.focusAddress();
      return;
    }
    if (V && P === "d") {
      Ee.bookmark();
      return;
    }
    if (V && P === "h") {
      Ee.history();
      return;
    }
    if (V && P === "r") {
      Ee.reload();
      return;
    }
    if (V && P === "tab") {
      Ee.cycle(ne.shiftKey ? -1 : 1);
      return;
    }
    if (ne.key === "F5") {
      Ee.reload();
      return;
    }
    if (ne.altKey && ne.key === "ArrowLeft") {
      Ee.back();
      return;
    }
    if (ne.altKey && ne.key === "ArrowRight") {
      Ee.forward();
      return;
    }
  }
  function F(N, ne) {
    o && clearInterval(o);
    let Ee = 0;
    o = setInterval(() => {
      Ee += 1;
      const P = wl(N);
      P ? (o && clearInterval(o), o = null, ne ? P.reopenTab() : P.newTab()) : Ee > 100 && (o && clearInterval(o), o = null);
    }, 100);
  }
  function H(N = !1) {
    const ne = r().windows.find((P) => P.appId === "browser");
    if (ne) {
      r().focusWindow(ne.id);
      const P = wl(ne.id);
      if (P) {
        N ? P.reopenTab() : P.newTab();
        return;
      }
      F(ne.id, N);
      return;
    }
    r().openApp("browser");
    const Ee = r().windows.find((P) => P.appId === "browser");
    Ee && F(Ee.id, N);
  }
  function q(N) {
    if (h(N)) {
      N.preventDefault(), N.stopPropagation(), N.stopImmediatePropagation(), b(N.repeat);
      return;
    }
    if (r().lock.visible) return;
    const ne = String(N.key || "").toLowerCase(), Ee = ne === "t" || N.code === "KeyT";
    if (p(N)) {
      N.preventDefault(), N.stopPropagation(), N.stopImmediatePropagation(), m();
      return;
    }
    if (N.target?.closest?.(".console-nano-shell")) return;
    if (N.key === "Escape") {
      r().closePanels();
      return;
    }
    const P = r().focusedWindow, V = N.ctrlKey || N.metaKey;
    if (V && Ee && !N.altKey) {
      N.preventDefault(), N.stopPropagation(), N.stopImmediatePropagation(), H(N.shiftKey);
      return;
    }
    const pe = /* @__PURE__ */ new Set([
      "n",
      "w",
      "l",
      "r",
      "tab",
      "d",
      "h"
    ]), $e = N.shiftKey && [
      "i",
      "j",
      "c"
    ].includes(ne);
    if (V && (pe.has(ne) || $e)) {
      N.preventDefault(), N.stopPropagation(), N.stopImmediatePropagation(), P?.appId === "browser" && j(P, N);
      return;
    }
    if (N.key === "F5" || N.key === "F12") {
      N.preventDefault(), N.stopPropagation(), N.stopImmediatePropagation(), P?.appId === "browser" && j(P, N);
      return;
    }
    if (N.altKey && (N.key === "ArrowLeft" || N.key === "ArrowRight")) {
      N.preventDefault(), N.stopPropagation(), N.stopImmediatePropagation(), P?.appId === "browser" && j(P, N);
      return;
    }
    N.altKey && N.key === "F4" && P && (N.preventDefault(), N.stopPropagation(), N.stopImmediatePropagation(), r().closeWindow(P.id));
  }
  function he(N) {
    h(N) && (N.preventDefault(), N.stopPropagation(), N.stopImmediatePropagation(), E());
  }
  function ie() {
    r().noteActivity();
  }
  lr(() => {
    document.addEventListener("keydown", q, !0), document.addEventListener("keyup", he, !0), window.addEventListener("pointerdown", ie, !0), window.addEventListener("hummingos-home-key", S);
    const N = () => T(document);
    return document.addEventListener("load", N, !0), v = setInterval(() => T(document), 400), T(document), () => {
      document.removeEventListener("keydown", q, !0), document.removeEventListener("keyup", he, !0), window.removeEventListener("pointerdown", ie, !0), window.removeEventListener("hummingos-home-key", S), document.removeEventListener("load", N, !0), v && clearInterval(v), v = null, o && clearInterval(o);
    };
  });
  var C = wA();
  let oe;
  var le = w(A(C), 2);
  R1(le, { get controller() {
    return r();
  } });
  var be = w(le, 2), ce = A(be);
  U1(ce, { get controller() {
    return r();
  } });
  var X = w(ce, 2);
  Ke(X, 21, () => r().windows, (N) => N.id, (N, ne) => {
    Cx(N, {
      get controller() {
        return r();
      },
      get win() {
        return l(ne);
      }
    });
  }), k(X);
  var Q = w(X, 2), xe = (N) => {
    Hx(N, { get controller() {
      return r();
    } });
  };
  ue(Q, (N) => {
    r().launcherOpen && N(xe);
  });
  var ee = w(Q, 2), re = (N) => {
    Ux(N, { get controller() {
      return r();
    } });
  };
  ue(ee, (N) => {
    r().quickOpen && N(re);
  });
  var Ce = w(ee, 2), fe = (N) => {
    qx(N, { get controller() {
      return r();
    } });
  };
  ue(Ce, (N) => {
    r().contextMenu.open && N(fe);
  }), k(be), dt(be, (N) => i = N, () => i);
  var Te = w(be, 2);
  Yx(Te, { get controller() {
    return r();
  } });
  var Pe = w(Te, 2), Fe = (N) => {
    nA(N, { get controller() {
      return r();
    } });
  };
  ue(Pe, (N) => {
    r().lock.visible && N(Fe);
  });
  var ve = w(Pe, 2), Ie = (N) => {
    gA(N, { get controller() {
      return r();
    } });
  };
  ue(ve, (N) => {
    r().signInPromptOpen && N(Ie);
  });
  var Qe = w(ve, 2);
  fA(Qe, { get controller() {
    return r();
  } });
  var Ue = w(Qe, 2);
  let et;
  var ct = $(Ue, !0);
  k(C), dt(C, (N) => n = N, () => n), K((N, ne, Ee, P, V) => {
    oe = Je(C, 1, "os-root", null, oe, { "os-taskbar-revealed": l(s) }), se(C, "data-theme", r().prefs.theme), se(C, "data-wallpaper", l(c)), se(C, "data-reduce-motion", N), se(C, "data-taskbar-autohide", ne), se(C, "data-taskbar-mode", r().prefs.taskbarMode), se(C, "data-taskbar-liquid", Ee), se(C, "data-taskbar-icons", r().prefs.taskbarIconSize), se(C, "data-desktop-icons", P), Wn(C, V), et = Je(Ue, 1, "os-toast", null, et, {
      visible: r().toast.visible,
      "os-toast-error": r().toast.tone === "error"
    }), L(ct, r().toast.message);
  }, [
    () => String(r().prefs.reduceMotion || !r().prefs.animations),
    () => String(r().prefs.taskbarAutoHide),
    () => String(r().prefs.taskbarLiquidGlass),
    () => String(r().prefs.showDesktopIcons),
    () => `--taskbar-alpha:${Math.max(0.1, 1 - r().prefs.taskbarTransparency / 100)};--accent:${r().prefs.accentColor};--ui-scale:${r().uiScale};--font-scale:${r().prefs.fontScale / 100};--wallpaper-image:url("${cp(r().prefs.wallpaper)}")`
  ]), Jt("pointerdown", C, u, !0), D("pointermove", C, d), Jt("pointerleave", C, () => {
    y(s, !1);
  }), D("keydown", C, ie), D("contextmenu", C, (N) => {
    r().lock.visible && N.preventDefault();
  }), D("contextmenu", be, f), O(e, C), yt();
}
Ft([
  "pointermove",
  "keydown",
  "contextmenu"
]);
function _A(e) {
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
function IA(e = {}) {
  const t = new N1(e);
  t.startClock();
  const r = document.querySelector("#app") || document.body;
  document.documentElement.classList.add("os-desktop-active");
  let n = null;
  try {
    r.replaceChildren(), n = Dc(bA, {
      target: r,
      props: { controller: t }
    });
  } catch (i) {
    throw console.error("[HummingOS] The desktop could not be mounted", i), i;
  }
  return _A(t), {
    controller: t,
    destroy() {
      try {
        n && Hd(n);
      } catch {
      }
      t.destroy(), document.documentElement.classList.remove("os-desktop-active");
    }
  };
}
export {
  N1 as DesktopController,
  IA as startDesktop
};
