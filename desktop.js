var is = Array.isArray, jh = Array.prototype.indexOf, vi = Array.prototype.includes, ao = Array.from, bc = Object.keys, ll = Object.defineProperty, Ir = Object.getOwnPropertyDescriptor, Bh = Object.getOwnPropertyDescriptors, yc = Object.prototype, Zh = Array.prototype, Bu = Object.getPrototypeOf, Aa = Object.isExtensible, Uh = Object.prototype.hasOwnProperty, Wh = () => {
};
function Gh(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Zu() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
var s2 = 1 << 24, Qt = 2048, Ht = 4096, cl = 8192, Uu = 16384, Wu = 32768, Ea = 1 << 25, lo = 65536, qh = 1 << 17, mi = 1 << 19, qr = 1 << 28, o2 = 1 << 20, kc = 1 << 21, ul = 1 << 22, Jr = 1 << 23, Vh = 1 << 27, gn = 1 << 26, Zn = /* @__PURE__ */ Symbol("$state"), Gu = /* @__PURE__ */ Symbol("component"), qu = /* @__PURE__ */ Symbol("legacy props"), Jh = /* @__PURE__ */ Symbol("proxy path"), Vu = /* @__PURE__ */ Symbol("attributes"), Ta = /* @__PURE__ */ Symbol("class"), Ia = /* @__PURE__ */ Symbol("style"), Oa = /* @__PURE__ */ Symbol("text"), Ci = /* @__PURE__ */ Symbol("form reset"), Pa = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Kh = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var Yh = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, wn = {}, gt = /* @__PURE__ */ Symbol("uninitialized");
function Xh(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function co(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function Qh(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function ep(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var ye = !1;
function Nr(e) {
  ye = e;
}
var fl = !1;
function Ls(e) {
  fl = e;
}
var Me;
function Pt(e) {
  if (e === null)
    throw co(), wn;
  return Me = e;
}
function ss() {
  return Pt(/* @__PURE__ */ Lr(Me));
}
function S(e) {
  if (ye) {
    if (/* @__PURE__ */ Lr(Me) !== null)
      throw co(), wn;
    Me = e;
  }
}
function Xt(e = 1) {
  if (ye) {
    for (var t = e, r = Me; t--; ) r = /* @__PURE__ */ Lr(r);
    Me = r;
  }
}
function Rs(e = !0) {
  for (var t = 0, r = Me; ; ) {
    if (wr(r) === 8) {
      var n = Yn(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ Lr(r);
    e && Sl(r), r = i;
  }
}
function dl(e) {
  if (!e || wr(e) !== 8)
    throw co(), wn;
  return Yn(e) ?? "";
}
function Ju(e) {
  return e === this.v;
}
function tp(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Ku(e) {
  return !tp(e, this.v);
}
function hl(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function pl(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function rp(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function np(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function ip(e) {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function sp(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function op(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ap(e) {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Yu(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function lp(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function cp(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function up(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function fp(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function dp(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var Bn = [];
function Xu() {
  var e = Bn;
  Bn = [], Gh(e);
}
function Ur(e) {
  if (Bn.length === 0 && !Di) {
    var t = Bn;
    queueMicrotask(() => {
      t === Bn && Xu();
    });
  }
  Bn.push(e);
}
function hp() {
  for (; Bn.length > 0; ) Xu();
}
var pp = ~(Qt | Ht);
function pt(e, t) {
  e.f = e.f & pp | t;
}
function os(e) {
  (e.f & 512) !== 0 || e.edges === null ? pt(e, 0) : pt(e, Ht);
}
function vp(e) {
  let t = e.p;
  for (; t !== null && t.c === null; ) t = t.p;
  return t?.c ?? null;
}
function mp(e, t) {
  return e === null && hl({ name: t }), e.c ??= new Map(vp(e) || void 0);
}
var yt = null;
function ai(e) {
  yt = e;
}
function gp(e, t) {
  const r = mp(yt, "setContext");
  if (0)
    var n;
  return r.set(e, t), t;
}
function ot(e, t = !1, r) {
  yt = {
    p: yt,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: Ee,
    l: null
  };
}
function at(e) {
  var t = yt, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) pf(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, yt = t.p, vl(e);
}
function vl(e = {}) {
  return ll(e, Gu, { value: !0 }), e;
}
function gi() {
  return !0;
}
var Y = null;
function wp(e, t, r, n) {
  var i = Ee, s = t.map(gi() ? Ji : ml);
  {
    n(s);
    return;
  }
  var o = e.filter((u) => !u.settled);
  if (o.length > 0) {
    var a = _p(ye || fl), l = Qu();
    (o.length === 1 ? o[0].promise : Promise.all(o.map((u) => u.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        a(o[0].run.get_batch());
        try {
          c();
        } catch (u) {
          Or(u, i);
        } finally {
          Ma();
        }
      }
    }).finally(l);
  } else c();
  function c() {
    if (!e.some((h) => h.failed)) {
      if (r.length === 0) {
        n(s);
        return;
      }
      var u = r.map((h) => /* @__PURE__ */ kp(h)), d = null;
      as(() => {
        for (var h of u) if (Sp(h)) {
          f(h);
          return;
        }
        d !== null ? xe.revalidate_branch(d) : d = Bt(() => {
          try {
            n([...s, ...u]);
          } catch (m) {
            Or(m, i);
          }
        });
      }, lo);
    }
  }
}
function _p(e = !1) {
  var t = Ee, r = Pe, n = yt, i = xe, s = null;
  if (0) var o;
  return function(l = i) {
    Cr(t), er(r), ai(n), Ls(e), l !== null && (t.f & 16384) === 0 && Vt(l).activate();
  };
}
var bp = !1;
function Ma(e = !0) {
  bp = !1, Ls(!1), Cr(null), er(null), ai(null), e && xe?.deactivate();
}
var yp = null;
function Qu() {
  var e = Ee, t = e.b, r = Vt(xe);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), Vt(r).decrement(e);
  };
}
function Vt(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function Ji(e) {
  var t = 2 | Qt;
  return Ee !== null && (Ee.f |= mi), {
    ctx: yt,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Ju,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: gt,
    wv: 0,
    parent: Ee,
    ac: null
  };
}
var nn = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function kp(e, t, r, n) {
  var i = Ki(gt);
  i.f |= ul;
  var s = /* @__PURE__ */ new Set(), o = yp, a = o && xe, l = o && [];
  function c(u = !1) {
    var d = l;
    if (d !== null) {
      l = u ? null : [], u && (a = null);
      for (const h of d) h();
    }
  }
  return vv(() => {
    var u = Ee, d = Zu();
    try {
      var h = e();
      if (h === gt) return;
      var m = Promise.resolve(h), v = $t?.signal;
      m.then((b) => {
        Ma(), v?.aborted || d.resolve(b);
      }, (b) => {
        Ma(), !(v?.aborted || b === Pa && o === null) && d.reject(b === Pa ? nn : b);
      });
    } catch (b) {
      d.reject(b);
    }
    var p = xe, g = Qu();
    p.async_deriveds?.get(u)?.reject(nn), s.add(d), (p.async_deriveds ??= /* @__PURE__ */ new Map()).set(u, d);
    const w = (b, y = void 0) => {
      if (l !== null && y !== nn && (a ??= p, Vt(p) !== Vt(a))) {
        l.push(() => {
          var k = (u.f & 16384) !== 0 || (p.linked ? p.async_deriveds?.get(u) !== d : !Vt(p).linked);
          w(b, k ? nn : y);
        });
        return;
      }
      if (g(), s.delete(d), y) {
        if (l !== null && a !== null && (s.size > 0 || y === nn) && Vt(a) === Vt(p) && Vt(p).async_deriveds?.get(u) === d) {
          a = null, c();
          return;
        } else if (y === nn) return;
      }
      var x = i.equals(b) && !y && (i.f & 8388608) === 0;
      Vt(p).capture(i, y ?? b, x, !!y), o !== null && (o.switch(p), o.continued.push(() => c(!0)), o = null), n?.(y), n = void 0;
    };
    d.promise.then(w, (b) => w(null, b || "unknown"));
  }), Al(() => {
    n?.(nn), n = void 0;
    for (const u of s) u.reject(nn);
    l !== null && queueMicrotask(() => c(!0));
  }), i;
}
function Sp(e) {
  return (ze?.get(e) ?? e).v === gt;
}
// @__NO_SIDE_EFFECTS__
function Ae(e) {
  const t = /* @__PURE__ */ Ji(e);
  return kf(t), t;
}
// @__NO_SIDE_EFFECTS__
function ml(e) {
  const t = /* @__PURE__ */ Ji(e);
  return t.equals = Ku, t;
}
function xp(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) Mt(t[r]);
  }
}
function uo(e) {
  var t = Ee, r = e.parent;
  if (!_r && r !== null && e.v !== gt && (r.f & 24576) !== 0)
    return Xh(), os(e), e.v;
  Cr(r);
  var n = Rp;
  try {
    return xp(e), If(e);
  } finally {
    Cr(t);
  }
}
function Fs(e) {
  var t = e;
  if (_o(t)) {
    var r = ut?.records, n = r?.get(t), i = n === void 0 ? null : Ml(t);
    if (n !== void 0 && es(n.deps, n.dv, i)) {
      if (_n(i)) return;
      r.delete(t), Mf(t, n);
    } else uo(t);
  }
}
function Hs(e) {
  return e;
  var t, r, n, i, s, o, a, l, c;
}
function Ap(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), zl(t), t.fn !== null && (t.teardown = Wh), $l(t), Tl(t));
}
function ef(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && ts(t);
}
var At = null, Rn = null, xe = null, ms = null, ct = null;
function Na(e) {
  ct = e;
}
function js(e) {
  var t = ct = {
    reverted_values: new Map(ct?.reverted_values),
    derived_cache: null,
    parent: ct
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function gl(e, t) {
  for (var r = ct; r !== null; r = r.parent) {
    var n = r.reverted_values;
    if (t !== void 0) {
      var i = n.get(e);
      if (i === void 0 || i.v === Oi(e)) continue;
      n.set(t, {
        v: t.v,
        wv: wo(),
        e: !1,
        assigned: !1
      });
    }
    n.delete(e), r.derived_cache?.clear();
  }
}
var ze = null;
function Oi(e) {
  return (ze?.get(e) ?? e).v;
}
var un = null, ut = null, za = null, Ep = /* @__PURE__ */ new Set(), Tp = /* @__PURE__ */ new Set(), Di = !1, Li = null, Ri = null, Sc = 0, Os = 0;
function wl() {
  return ++Os;
}
var Ip = 1, ra = null, xc = 0, $a = [], Bs = [];
function Op(e) {
  for (let t = Bs.length - 1; t >= 0; t--) e.wv >= Bs[t] && $a[t].push(e);
}
var Vr = class Ca {
  id = Ip++;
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
  #o = [];
  #i = null;
  #s = null;
  #n = [];
  #a = null;
  #l = null;
  is_fork = !1;
  merged = null;
  merge_requests = null;
  #h = !1;
  #f = !1;
  constructor() {
    Rn === null ? At = Rn = this : (Rn.next = this, this.prev = Rn), Rn = this;
  }
  #g() {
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
      (n & 24576) === 0 && !this.#d(r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, Ht), this.revalidate_branch(r));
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
    for (var t = this; t !== null; ) t = t.#w();
  }
  #w() {
    if (xe = ms = this, this.#e !== null && this.#o.length > 0) {
      for (const b of this.#o) {
        var t = this.#e.get(b) ?? 0;
        t <= 1 ? this.#e.delete(b) : this.#e.set(b, t - 1);
      }
      this.#o.length = 0;
    }
    if (ct?.derived_cache?.clear(), this.started = !0, ra = this.id, this.#s !== null) {
      for (const [b, y] of this.#s) this.#A(b, y);
      this.#s.clear();
    }
    this.activate();
    for (var r = Li = [], n = [], i = Ri = [], s = xc + 1; this.#n.length > 0; ) {
      Sc++ > 1e3 && (this.#x(), Pp());
      var o = ++xc, a = this.#v(o);
      $a.push(a), Bs.push(o);
      try {
        for (let b = 0; b < a.length; b++) {
          var l = a[b];
          (l.f & 16384) === 0 && this.#p(l, r, n, o);
        }
      } catch (b) {
        const y = this.#g();
        if (y)
          this.#u(n), this.#u(r), this.#u(this.#n), this.#u(i);
        else {
          for (const x of this.#n) pt(x, 0);
          for (const x of i) pt(x, 0);
        }
        this.#n = [];
        for (const x of a) nf(x, 0);
        throw y || this.discard(), b;
      } finally {
        $a.pop(), Bs.pop();
      }
      if (this.#n.length > 0) {
        for (const b of n) this.#n.push(b);
        for (const b of r) this.#n.push(b);
        n.length = 0, r.length = 0;
      }
    }
    if (xe = null, i.length > 0) {
      var c = Ca.ensure();
      for (const b of i) (b.f & 6144) !== 0 && c.schedule(b, Ht);
    }
    if (Li = null, Ri = null, this.merge_requests !== null && this.merge_requests.size > 0) {
      const b = Array.from(this.merge_requests, Vt).filter((y) => y !== this && y.linked && !y.is_fork).sort((y, x) => y.id - x.id);
      if (this.merge_requests.clear(), b.length > 0) {
        this.#u(n), this.#u(r);
        for (var u = this, d = b.length; d--; ) {
          var h = b[d];
          h !== u && (h.#k(u), u = h);
        }
        return u;
      }
    }
    const m = this.#_();
    if (m)
      return this.#u(n), this.#u(r), m.#k(this), m;
    this.#T(!0), this.#E(this.#t);
    var v = gs, p = ii;
    try {
      gs = !0;
      var g = Ac(n);
      Ac(r, g);
    } finally {
      gs = v, ii = p;
    }
    this.#i?.resolve();
    var w = xe;
    if (!this.#e?.size && (this.#n.length === 0 || w !== null) && this.#x(), w !== null && ct !== null)
      for (const [b, y] of ct.reverted_values) w.previous.get(b)?.wv !== y.wv && ct.reverted_values.delete(b);
    return w;
  }
  #m(t) {
    return;
    var r, n;
    for (const a of r) {
      var i;
      if (i !== null)
        for (const l of i) {
          var s = l.f;
          if ((s & 2) !== 0) {
            (s & 6144) === 0 && pt(l, Ht), r.add(l);
            continue;
          }
          var o = l;
          n.has(o) || (n.add(o), (s & 155648) === 0 && !this.is_skipped(o) && this.schedule(o, Ht));
        }
    }
  }
  #p(t, r, n, i) {
    t.wv = i - 1;
    for (var s = t.first; s !== null; ) {
      var o = s.f, a = (o & 96) !== 0;
      if (!(a && s.wv < i || (o & 139264) !== 0 || this.#d(s)) && s.fn !== null) {
        a ? (o & 64) !== 0 && (s.wv = i - 1) : (o & 4) !== 0 ? r.push(s) : (o & 1048576) !== 0 ? n.push(s) : _o(s) && ts(s);
        var l = s.first;
        if (l !== null) {
          s = l;
          continue;
        }
      }
      for (; s !== null; ) {
        var c = s.next;
        if (c !== null) {
          s = c;
          break;
        }
        s = s.parent;
      }
    }
  }
  #_() {
    for (var t = this.prev; t !== null; t = t.prev) if (!t.is_fork && this.#y(t)) return t;
    return null;
  }
  #y(t) {
    for (const r of this.current.keys()) if (t.current.has(r)) return !0;
    return !1;
  }
  #k(t) {
    if (t.merge_requests !== null) {
      for (const i of t.merge_requests) (this.merge_requests ??= /* @__PURE__ */ new Set()).add(i);
      t.merge_requests.clear();
    }
    for (const [i, s] of t.current) {
      if (!this.previous.has(i)) {
        const o = t.previous.get(i);
        o && this.previous.set(i, o);
      }
      this.current.set(i, s);
    }
    for (const [i, s] of t.records ?? []) if ((i.f & 16) === 0) {
      var r = this.records?.get(i);
      (this.records ??= /* @__PURE__ */ new Map()).set(i, s), t.records?.delete(i), Gs(i, r);
    }
    if (t.#o.length > 0) {
      for (const i of t.#o) this.#o.push(i);
      t.#o.length = 0;
    }
    if (t.#s !== null) {
      for (const [i, s] of t.#s) this.#b(i, s);
      t.#s.clear();
    }
    const n = () => t.discard();
    this.oncommit(n), this.ondiscard(n), t.merged = this, t.#x();
  }
  #b(t, r) {
    (r === 2048 || this.#s?.get(t) !== 2048) && (this.#s ??= /* @__PURE__ */ new Map()).set(t, r);
  }
  #u(t) {
    for (var r = 0; r < t.length; r += 1) {
      var n = t[r], i = n.f & (Qt | Ht);
      i !== 0 && (this.#b(n, n.dv === null ? Ht : i), pt(n, 0));
    }
  }
  capture(t, r, n, i = !1, s = null) {
    var o = this.previous.get(t), a = Np(this, t);
    o === void 0 && (o = a?.previous.get(t), o === void 0 && (t.v !== gt || (t.f & 4194306) === 0) && (o = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Jr) !== 0,
      assigned: (t.f & gn) !== 0
    }), o !== void 0 && this.previous.set(t, o)), _r ? gl(t) : o !== void 0 && (ct?.reverted_values.set(t, o), ct?.derived_cache?.clear());
    var l = {
      v: r,
      wv: n ? t.wv : wo(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & ul) !== 0
    };
    this.current.set(t, l), gs && (ii ??= /* @__PURE__ */ new Set()).add(t), ze?.set(t, l), n && go(), un?.delete(t), !this.is_fork && a !== null && a.previous.set(t, l), !this.is_fork && !n && a === null && zp(t, l), n || (Os++, this.mark(t, Qt, s));
  }
  deactivate() {
    xe = ms = ut = null;
  }
  flush() {
    var t = js(this.previous);
    try {
      this.#c();
    } finally {
      Sc = 0, za = null, Li = null, Ri = null, ct = t.parent, this.deactivate();
    }
  }
  discard() {
    this.#E(this.#r), this.#x(), this.#i?.resolve();
  }
  #S() {
    return;
    for (let s = At; s !== null; s = s.next)
      if (s !== this) {
        var t, r;
        for (const [o, a] of this.current) {
          var n = s.current.get(o);
          if (n !== void 0)
            if (t && a.v !== n.v && !n.async) s.current.set(o, a);
            else continue;
          r.push(o);
        }
        if (!(!s.started || s.current.size === 0)) {
          var i = !0;
          for (const o of s.current.keys()) if (!this.current.has(o)) {
            i = !1;
            break;
          }
          i && t ? s.discard() : r.length > 0 && (s.#m(r), Ep.add(s));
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
    (this.#t ??= /* @__PURE__ */ new Map()).set(t, fn?.size ? fn : null);
  }
  ondiscard(t) {
    (this.#r ??= /* @__PURE__ */ new Map()).set(t, fn?.size ? fn : null);
  }
  #E(t) {
    t === null || t.size === 0 || (Xn(() => {
      for (const [n, i] of t) {
        if (i === null) {
          n(this);
          continue;
        }
        var r = js();
        for (const [s, o] of i) r.reverted_values.has(s) && r.reverted_values.set(s, o);
        try {
          n(this);
        } finally {
          ct = r.parent;
        }
      }
    }), t.clear());
  }
  settled() {
    return (this.#i ??= Zu()).promise;
  }
  static ensure() {
    if (xe === null) {
      const t = xe = new Ca();
      ms === null && !Di && Ur(() => {
        t.started || t.flush();
      });
    }
    return xe;
  }
  activate() {
    xe = this, ut = this, ra !== this.id && (ra = null);
  }
  with_view(t) {
    return ut === this ? t() : Dp(() => (this.activate(), t()));
  }
  get_record(t) {
    var r = this.records?.get(t);
    return r;
    var n;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null)
      for (var s = gi(), o = i.length, a = 0; a < o; a++) {
        var l = i[a], c = l.f;
        if (!(!s && l === Ee)) {
          var u = (c & Qt) === 0;
          if (fv && (c & 131072) !== 0) {
            if (!this.is_fork) {
              u && pt(l, r);
              var d = l;
              Zs.size === 0 && Ur($p), Zs.set(d, this);
            }
          } else if ((c & 2) !== 0) {
            u && pt(l, r);
            var h = l;
            un?.delete(h), h.mv !== Os && (h.mv = Os, this.mark(h, Ht, n));
          } else if (u) {
            var m = l;
            (c & 16) !== 0 && Br !== null && (pt(m, r), Br.add(m)), n !== null ? (pt(m, r), n.push(m)) : this.schedule(m, r);
          }
        }
      }
  }
  schedule(t, r) {
    if (za = t, ms === this || !this.started && !this.is_fork && t === Pe) {
      this.#A(t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && ut === null) {
      this.#A(t, r);
      return;
    }
    (t.f & 2097152) === 0 && (r = Ht), this.#b(t, r);
  }
  #A(t, r) {
    (t.f & 2048) === 0 && pt(t, r), this.#n.push(t);
  }
  #T(t = !1) {
    var r = this.records;
    if (r !== null) {
      this.records = null;
      for (const [i, s] of r) {
        if ((i.f & 16386) === 0) {
          var n = !1;
          t && !n && Mf(i, s), Ov(i);
        }
        Gs(i, s);
      }
    }
  }
  #I() {
    return;
    var t, r;
  }
  #x() {
    if (this.linked) {
      var t = this.prev, r = this.next;
      t === null ? At = r : t.next = r, r === null ? Rn = t : r.prev = t, this.linked = !1, this.#T();
    }
  }
};
function _l(e) {
  return tf(e);
}
function tf(e) {
  var t = Di, r = ut !== xe ? ut : null;
  Di = !0;
  try {
    var n;
    for (e && (tf(), n = e()); ; ) {
      if (hp(), xe === null) return n;
      xe.flush();
    }
  } finally {
    Di = t, ut = r;
  }
}
function Pp() {
  if (0) {
    var e;
    for (const r of xe.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    op();
  } catch (r) {
    Or(r, za);
  }
}
var gs = !1, ii = null, Br = null, fn = null;
function Mp(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function Ac(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && !xe?.is_skipped(i) && !Mp(i) && _o(i)) {
      Br = /* @__PURE__ */ new Set();
      var s = Qi;
      if (ts(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && vo(i), Br?.size > 0) {
        var o = ct;
        t !== null && js(t);
        var a = fn;
        fn = new Map(t);
        try {
          for (const c of Br) {
            if ((c.f & 24576) !== 0 || xe?.is_skipped(c)) continue;
            const u = [c];
            let d = c.parent;
            for (; d !== null; )
              Br.has(d) && (Br.delete(d), u.push(d)), d = d.parent;
            for (let h = u.length - 1; h >= 0; h--) {
              const m = u[h];
              (m.f & 24576) !== 0 || xe?.is_skipped(m) || ts(m);
            }
          }
        } finally {
          fn = a, Br?.clear(), ct = o;
        }
      }
      if (Qi !== s && xe !== null && ii !== null) for (const c of ii) {
        var l = xe.current.get(c);
        l !== void 0 && l.wv > s && (t ??= /* @__PURE__ */ new Map()).set(c, l);
      }
    }
    ii?.clear();
  }
  return Br = null, t;
}
function Np(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function zp(e, t) {
  go(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Jr : e.f & ~Jr, (e.f & 2) !== 0 && (e.f |= gn, os(e));
}
var Zs = /* @__PURE__ */ new Map(), rf = !1, Ec = null;
function $p() {
  _l(() => {
    const t = Zs;
    Zs = /* @__PURE__ */ new Map();
    for (const [r, n] of t) {
      const i = Cp.get(r);
      (r.f & 16384) === 0 && ((r.f & 10240) === 0 && ((r.f & 4096) === 0 && pt(r, Ht), _o(r) === !1) || Hp(i));
    }
  });
}
var Cp = /* @__PURE__ */ new WeakMap(), fo = !1;
function Dp(e) {
  var t = ze, r = un, n = ut;
  ut = null;
  try {
    return e();
  } finally {
    ut = n;
  }
}
function nf(e, t) {
  if (!(t !== 0 && (e.f & 32) !== 0 && e.wv < t)) {
    pt(e, 0);
    for (var r = e.first; r !== null; )
      nf(r, t), r = r.next;
  }
}
function Tc(e, t) {
  return e.label = t, Lp(e.v, t), e;
}
function Lp(e, t) {
  var r;
  try {
    r = e?.[Jh];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var Rp = /* @__PURE__ */ new Set();
function Ki(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: Ju,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function W(e, t) {
  const r = Ki(e, t);
  return kf(r), r;
}
// @__NO_SIDE_EFFECTS__
function sf(e, t = !1, r = !0) {
  const n = Ki(e);
  return t || (n.equals = Ku), n;
}
function Fi(e) {
  if (Pe !== null) {
    var t = Ec && Pe === Ec ? qh : Pe.f;
    ((t & 131072) !== 0 || !zr && (t & 4194322) !== 0) && gi() && ($r === null || !$r.has(e)) && fp();
  }
}
function A(e, t, r = !1) {
  return Fi(e), ln(e, t, r);
}
function ln(e, t, r = !1) {
  let n = r ? Ze(t) : t;
  return Yi(e, n, Ri);
}
function Fp(e, t) {
  return Fi(e), Yi(e, t, Ri);
}
function Yi(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = ze?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = Vr.ensure();
    (e.f & 67110914) === 2050 && uo(e), s.capture(e, t, n, !1, r), gi() && Ee !== null && (Ee.f & 6240) === 0 && bv(e);
  } else _r && gl(e);
  return t;
}
function Hp(e) {
  Fp(e, e.v + 1);
}
function Ic(e) {
  ln(e, e.v + 1);
}
var jp = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function Oc(e) {
  return ((_r && !fo && e.wv <= mo ? ct?.reverted_values.get(e) : void 0) ?? ze?.get(e) ?? e).v;
}
function Ze(e) {
  if (typeof e != "object" || e === null || Zn in e || Gu in e) return e;
  const t = Bu(e);
  if (t !== yc && t !== Zh) return e;
  var r = /* @__PURE__ */ new Map(), n = is(e), i = /* @__PURE__ */ W(0), s = null, o = Un, a = (m) => {
    if (Un === o) return m();
    var v = Pe, p = Un;
    er(null), $c(o);
    var g = m();
    return er(v), $c(p), g;
  }, l = e;
  n && r.set("length", /* @__PURE__ */ W(e.length, s));
  var c = "";
  let u = !1;
  function d(m) {
    if (!u) {
      u = !0, c = m, Tc(i, `${c} version`);
      for (const [v, p] of r) Tc(p, Bp(c, v));
      u = !1;
    }
  }
  var h = (m, v) => a(() => {
    var p = v?.writable ? v.value : gt, g = /* @__PURE__ */ W(p, s);
    try {
      g.v = Ze(p);
    } catch {
    }
    return g;
  });
  return new Proxy(l, {
    defineProperty(m, v, p) {
      (!("value" in p) || p.configurable === !1 || p.enumerable === !1 || p.writable === !1) && cp(), Fi(i);
      var g = r.get(v);
      return g === void 0 ? a(() => {
        var w = /* @__PURE__ */ W(p.value, s);
        return r.set(v, w), w;
      }) : ln(g, p.value, !0), !0;
    },
    deleteProperty(m, v) {
      Fi(i);
      var p = r.get(v);
      if (p === void 0) {
        var g = Ir(m, v);
        if (g === void 0) return !0;
        p = h(v, g), r.set(v, p);
      } else if (Oi(p) === gt)
        return _r && gl(p, i), !0;
      return ln(p, gt), Ic(i), !0;
    },
    get(m, v, p) {
      if (v === Zn) return e;
      var g = r.get(v);
      if (g === void 0) {
        var w = v in m, b = w ? Ir(m, v) : void 0;
        (!w || b?.writable || !b && Pe !== null) && (g = a(() => {
          var x = b ? Ze(m[v]) : gt, k = /* @__PURE__ */ W(x, s);
          return k;
        }), r.set(v, g));
      }
      if (g !== void 0) {
        var y = f(g);
        return y !== gt ? y : Reflect.get(t, v, p);
      }
      return Reflect.get(m, v, p);
    },
    getOwnPropertyDescriptor(m, v) {
      this.has?.(m, v);
      var p = Reflect.getOwnPropertyDescriptor(m, v), g = r.get(v);
      if (g === void 0 && p === void 0 && Pe !== null && (g = h(v, p), r.set(v, g)), g !== void 0) {
        var w = f(g);
        if (w === gt) return;
        if (p && "value" in p) p.value = w;
        else return {
          enumerable: !0,
          configurable: !0,
          value: w,
          writable: !0
        };
      }
      return p;
    },
    has(m, v) {
      if (v === Zn) return !0;
      var p = r.get(v), g = p === void 0 && Reflect.has(m, v);
      return p !== void 0 || (Ee !== null || Pe !== null) && (!g || Ir(m, v)?.writable) ? (p === void 0 && (p = a(() => {
        var w = g ? Ze(m[v]) : gt, b = /* @__PURE__ */ W(w, s);
        return b;
      }), r.set(v, p)), f(p) !== gt || v in t) : g;
    },
    set(m, v, p, g) {
      Fi(i);
      var w = r.get(v), b = Ir(m, v), y = w === void 0 ? b !== void 0 : Oi(w) !== gt;
      if (!y && b === void 0 && v in m && (!(Ir(t, v) ?? Ir(yc, v))?.writable || !Aa(m)))
        return !0;
      if (n && v === "length") for (var x = p; x < Oi(w); x += 1) {
        var k = r.get(x + "");
        k === void 0 && x in m && (k = h(x + "", Ir(m, x)), r.set(x + "", k)), k !== void 0 && ln(k, gt);
      }
      if (w === void 0)
        (!y || b?.writable) && (w = h(v, b), ln(w, Ze(p)), r.set(v, w));
      else {
        var T = a(() => Ze(p));
        ln(w, T);
      }
      if (b?.set && b.set.call(g, p), !y) {
        if (n && typeof v == "string") {
          var P = r.get("length"), H = Number(v);
          Number.isInteger(H) && H >= Oi(P) && ln(P, H + 1);
        }
        Ic(i);
      }
      return !0;
    },
    ownKeys(m) {
      f(i);
      var v = Reflect.ownKeys(m).filter((w) => {
        var b = r.get(w);
        return b === void 0 || Oc(b) !== gt;
      });
      for (var [p, g] of r) Oc(g) !== gt && !Uh.call(m, p) && v.push(p);
      return v;
    },
    setPrototypeOf() {
      up();
    }
  });
}
function Bp(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : jp.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
function Da(e) {
  try {
    if (e !== null && typeof e == "object" && Zn in e) return e[Zn];
  } catch {
  }
  return e;
}
function of(e, t) {
  return Object.is(Da(e), Da(t));
}
var Pc, Zp, af = Yu, lf = Yu;
function Up() {
  if (Pc === void 0) {
    Pc = window, Zp = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    af = Ir(t, "firstChild").get, lf = Ir(t, "nextSibling").get, Aa(e) && (e[Ta] = void 0, e[Vu] = null, e[Ia] = void 0, e.__e = void 0), Aa(r) && (r[Oa] = void 0);
  }
}
function Wp(e) {
  return Y ? Y.createText(e) : document.createTextNode(e);
}
function Xi() {
  return Y ? Y.createText("") : document.createTextNode("");
}
function qn() {
  return Y ? Y.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Kr(e) {
  return Y ? Y.getFirstChild(e) : af.call(e);
}
// @__NO_SIDE_EFFECTS__
function Lr(e) {
  return Y ? Y.getNextSibling(e) : lf.call(e);
}
function E(e, t) {
  if (!ye) return /* @__PURE__ */ Kr(e);
  var r = /* @__PURE__ */ Kr(Me);
  if (r === null) r = pr(Me, Xi());
  else if (t && wr(r) !== 3) {
    var n = Xi();
    return xn(r, n), Pt(n), n;
  }
  return t && ho(r), Pt(r), r;
}
function ht(e, t = !1) {
  if (!ye) {
    var r = /* @__PURE__ */ Kr(e);
    return qp(r) && Yn(r) === "" ? /* @__PURE__ */ Lr(r) : r;
  }
  if (t) {
    if (wr(Me) !== 3) {
      var n = Xi();
      return Me && xn(Me, n), Pt(n), n;
    }
    ho(Me);
  }
  return Me;
}
function R(e, t = !1) {
  if (!ye) return /* @__PURE__ */ Kr(e);
  var r = E(e, t);
  return S(e), r;
}
function _(e, t = 1, r = !1) {
  let n = ye ? Me : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ Lr(n);
  if (!ye) return n;
  if (r) {
    if (wr(n) !== 3) {
      var s = Xi();
      return n === null ? i && Vp(i, s) : xn(n, s), Pt(s), s;
    }
    ho(n);
  }
  return Pt(n), n;
}
function bl(e) {
  if (Y) {
    for (var t = Y.getFirstChild(e); t !== null; ) {
      var r = Y.getNextSibling(t);
      Y.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function cf() {
  return fn === null ? !1 : (Ee.f & Wu) !== 0;
}
function uf(e, t, r) {
  return Y ? Y.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function Vn() {
  return Y ? Y.createFragment() : document.createDocumentFragment();
}
function Gp(e = "") {
  return Y ? Y.createComment(e) : document.createComment(e);
}
function yl(e, t, r = "") {
  if (Y) {
    Y.setAttribute(e, t, r);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function ho(e) {
  if (Y || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && wr(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function qp(e) {
  return Y ? !!e && wr(e) === 8 : e instanceof Comment;
}
function wr(e) {
  if (e != null) {
    if (Y) {
      const t = Y.getNodeType(e);
      return Yh[t];
    }
    return e.nodeType;
  }
}
function kl(e) {
  return Y ? "" : e.nodeName;
}
function ff(e) {
  return Y ? Y.getLastChild(e) : e.lastChild;
}
function df(e) {
  return Y ? Y.getParent(e) : e.parentNode;
}
function pr(e, t) {
  return Y ? (Y.insert(e, t, null), t) : e.appendChild(t);
}
function xn(e, t) {
  if (Y) {
    var r = Y.getParent(e);
    Y.insert(r, t, e);
    return;
  }
  e.before(t);
}
function Vp(e, t) {
  if (Y) {
    var r = Y.getParent(e), n = Y.getNextSibling(e);
    Y.insert(r, t, n);
    return;
  }
  e.after(t);
}
function Sl(e) {
  if (Y) {
    Y.remove(e);
    return;
  }
  e.remove();
}
function Jp(e, t) {
  return Y ? (Y.remove(t), t) : e.removeChild(t);
}
function Kp(e, t) {
  if (Y) {
    Y.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Yn(e) {
  return Y ? Y.getText(e) : e.nodeValue;
}
function xl(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function Yp(e, t) {
  if (Y) {
    xl(Y, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function Xp(e, t) {
  if (Y) {
    xl(Y, e, "checked", t);
    return;
  }
  e.checked = t;
}
function po(e, t) {
  return Y ? Y.getAttribute(e, t) : e.getAttribute(t);
}
function li(e, t) {
  if (Y) {
    Y.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function La(e, t) {
  return Y ? Y.hasAttribute(e, t) : e.hasAttribute(t);
}
function Qp(e, t) {
  Y && pl({ operation: "innerHTML" }), e.innerHTML = t;
}
function ev(e, t) {
  return Y && pl({ operation: "importNode" }), document.importNode(e, t);
}
function hf(e, t, r, n) {
  if (Y) {
    Y.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function tv(e, t, r, n) {
  if (Y) {
    Y.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function rv(e, t) {
  return Y && pl({ operation: "dispatchEvent" }), e.dispatchEvent(t);
}
function nv(e, t, r, n) {
  e.style.setProperty(t, r, n);
}
function iv(e, t) {
  e.style.removeProperty(t);
}
function sv(e, t) {
  if (Y) {
    Y.setAttribute(e, "style", t);
    return;
  }
  e.style.cssText = t;
}
function ov(e, t, r) {
  e.classList.toggle(t, r);
}
function av(e) {
  var t = Ee;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Or(e, t);
}
function Or(e, t) {
  if (e === wn) throw e;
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
function lv(e) {
  Ee === null && (Pe === null && sp({ rune: e }), ip()), _r && np({ rune: e });
}
function cv(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Rr(e, t) {
  var r = Ee;
  r !== null && (r.f & 8192) !== 0 && (e |= cl);
  var n = {
    ctx: yt,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | Qt | 512,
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
    r: Y
  }, i = n;
  if ((e & 4) !== 0)
    Li !== null ? Li.push(n) : Vr.ensure().schedule(n, Qt);
  else if (t !== null) {
    try {
      ts(n);
    } catch (o) {
      throw Mt(n), o;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= lo));
  }
  if (i !== null && (i.parent = r, r !== null && cv(i, r), Pe !== null && (Pe.f & 2) !== 0 && (e & 64) === 0)) {
    var s = Pe;
    (s.effects ??= []).push(i);
  }
  return n;
}
function uv() {
  return Pe !== null && !zr;
}
function Al(e) {
  const t = Rr(0, null);
  return pt(t, 0), t.teardown = e, t;
}
function vr(e) {
  lv("$effect");
  var t = Ee.f;
  if (!Pe && (t & 32) !== 0 && yt !== null && !yt.i) {
    var r = yt;
    (r.e ??= []).push(e);
  } else return pf(e);
}
function pf(e) {
  return Rr(4, e);
}
var fv = !1;
function dv(e) {
  Vr.ensure();
  const t = Rr(64 | mi, e);
  return () => {
    Mt(t);
  };
}
function hv(e) {
  Vr.ensure();
  const t = Rr(64 | mi, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? ci(t, () => {
      Mt(t), n(void 0);
    }) : (Mt(t), n(void 0));
  });
}
function pv(e) {
  return Rr(4, e);
}
function vv(e) {
  return Rr(ul | mi, e);
}
function El(e, t = 0) {
  return Rr(t, e);
}
function ee(e, t = [], r = [], n = []) {
  wp(n, t, r, (i) => {
    Rr(0, () => {
      e(...i.map(f));
    });
  });
}
function as(e, t = 0) {
  var r = Rr(16 | t, e);
  return r;
}
function Bt(e) {
  return Rr(32 | mi, e);
}
function vf(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = _r, n = mo, i = ct, s = Pe;
    zc(!0), er(null);
    try {
      t.call(null);
    } catch (o) {
      Or(o, e.parent);
    } finally {
      zc(r, n), Na(i), er(s);
    }
  }
}
function Tl(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    zl(n);
    var i = n.next;
    (n.f & 64) !== 0 ? (r !== null && vo(n), mf(n)) : Mt(n, t), n = i;
  }
}
function mv(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 64) !== 0 ? (vo(t), mf(t)) : (t.f & 32) === 0 && Mt(t), t = r;
  }
}
function mf(e) {
  e.parent = e.prev = e.next = null, Op(e);
}
function Mt(e, t = !0) {
  var r = !1, n = null;
  t && e.nodes !== null && e.nodes.end !== null && (gv(e.nodes.start, e.nodes.end), r = !0), e.f |= Ea, Tl(e, t && !r), $l(e);
  var i = e.nodes && e.nodes.t;
  if (i !== null) for (const o of i) o.stop();
  vf(e), e.f ^= Ea, e.f |= Uu;
  var s = e.parent;
  s !== null && s.first !== null && vo(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function gv(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Lr(e);
    Sl(e), e = r;
  }
}
function vo(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function ci(e, t, r = !0) {
  var n = [];
  e.f |= 256, gf(e, n, !0);
  var i = () => {
    r && Mt(e), t && t();
  }, s = n.length;
  if (s > 0) {
    var o = ct, a = () => {
      if (!--s) {
        var c = ct;
        try {
          o && (o.derived_cache?.clear(), Na(o)), i();
        } finally {
          o && Na(c);
        }
      }
    };
    for (var l of n) l.out(a);
  } else i();
}
function gf(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= cl;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const a of n) (a.is_global || r) && t.push(a);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 268435520) === 0) {
        var o = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        gf(i, t, o ? r : !1);
      }
      i = s;
    }
  }
}
function dn(e) {
  if ((e.f & 8448) !== 0) {
    var t = (e.f & qr) === 0;
    t && (e.f &= -257), wf(e, !0, t);
  }
}
function wf(e, t, r) {
  e.f &= ~cl;
  var n = !1;
  ((e.f & 6144) !== 0 || n) && Vr.ensure().schedule(e, Ht);
  for (var i = e.first; i !== null; ) {
    var s = i.next, o = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
    (i.f & 268435776) === 0 && wf(i, o ? t : !1, r), i = s;
  }
  var a = e.nodes && e.nodes.t;
  if (r && a !== null)
    for (const l of a) (l.is_global || t) && l.in();
}
function Il(e, t) {
  if (e.nodes)
    for (var r = null, n = e.nodes.start, i = e.nodes.end; n !== null; ) {
      var s = n === i ? null : /* @__PURE__ */ Lr(n);
      pr(t, n), n = s;
    }
}
var wv = null;
function Mc(e) {
  ye && /* @__PURE__ */ Kr(e) !== null && bl(e);
}
var Nc = !1;
function _f() {
  Nc || (Nc = !0, hf(document, "reset", (e) => {
    if (!(e.target instanceof HTMLFormElement)) return;
    const t = e.target;
    Promise.resolve().then(function r() {
      if (e.eventPhase !== Event.NONE) {
        setTimeout(r);
        return;
      }
      if (!e.defaultPrevented) {
        var n = Reflect.get(HTMLFormElement.prototype, "elements", t);
        for (const i of n) i[Ci]?.();
      }
    });
  }, { capture: !0 }));
}
function Us(e) {
  var t = Pe, r = Ee;
  er(null), Cr(null);
  try {
    return e();
  } finally {
    er(t), Cr(r);
  }
}
function _v(e, t, r, n = r) {
  e.addEventListener(t, () => Us(r));
  const i = e[Ci];
  i ? e[Ci] = () => {
    i(), n(!0);
  } : e[Ci] = () => n(!0), _f();
}
function bf(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || Da(r) === t) : e.includes(t);
}
var _r = !1, mo = 0;
function zc(e, t = Qi) {
  _r = e, mo = t;
}
var yf = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, Pe = null, Ps = null, zr = !1;
function er(e) {
  Pe = e;
}
var Ee = null;
function Cr(e) {
  Ee = e;
}
var $r = null;
function kf(e) {
  Pe !== null && ((Pe.f & 2097152) !== 0 || (Pe.f & 2) !== 0) && ($r ??= /* @__PURE__ */ new Set()).add(e);
}
var st = null, Hi = null, Er = null;
function bv(e) {
  Ps !== null && (Er ??= []).push(e);
}
var Qi = 1, Sf = [], Kt = 1, si = 1;
function Ol() {
  return si - Kt - (st === null ? 0 : st.length);
}
var yv = 0, Un = 0;
function $c(e) {
  Un = e;
}
var hn = 0, pn = null, Ws = 0, Ra = 0;
function go() {
  (hn !== 0 || ze !== null) && (pn?.clear(), Ra++, Ws = wl());
}
function kv() {
  hn = 0, pn = null;
}
function Sv(e) {
  if (pn !== null) {
    var t = pn.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function wo(e = !1) {
  return e || go(), ++Qi;
}
function xf(e) {
  return ze === null ? (Fs(e), e.wv) : (e.f & 2) !== 0 ? Hs(e).wv : (ze.get(e) ?? e).wv;
}
function es(e, t, r = null) {
  if (e !== null) {
    hn !== 0 && ze !== null && (hn += t.length, hn > 1e5 && (pn ??= /* @__PURE__ */ new Map()));
    for (var n = 0; n < t.length; n++) {
      var i = xf(e[n]);
      if (_n(r)) return !0;
      if (i !== t[n]) return !1;
    }
  }
  return !0;
}
function Pl(e, t, r = null, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    if (_n(r)) return !1;
    var s = e[i];
    if ((s.f & 2) === 0) {
      if (xf(s) > t) return !0;
      continue;
    }
    var o = s;
    if (ze === null ? Fs(s) : o = Hs(s), _n(r)) return !1;
    if (o.wv > t) {
      if (o === s ? (s.f & 67108864) !== 0 : !("dv" in o)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(o)) continue;
      if (Pl(o.deps, t, r, n)) return !0;
      n.add(o);
    }
  }
  return !1;
}
function Af(e) {
  return (e.f & 4194320) !== 0 && ut?.get_record(e) || e;
}
function Ml(e) {
  var t = (e.f & 2) !== 0 ? e.parent : e;
  return _n(t) ? null : t;
}
function _n(e) {
  return e !== null && (e.f & 16384) !== 0;
}
function _o(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67110912) === 2048) return !0;
  var r = Ml(e);
  if ((t & 67108864) !== 0) {
    if (Pl(e.deps, e.wv, r)) return !0;
  } else {
    var n = Af(e), i = n.deps, s = n.dv;
    if (s === null) return !0;
    if (hn !== 0 && (t & 514) === 2 && ze === null) {
      var o = e, a = Ws;
      if (o.mv === a) return !1;
      if (!es(i, s, r)) return !0;
      a === Ws && !_n(r) && (o.mv = a);
    } else if (!es(i, s, r)) return !0;
  }
  return _n(r) || (t & 512) !== 0 && pt(e, 0), !1;
}
function Ef(e, t, r, n = Qt) {
  var i = e.reactions;
  if (i !== null && !($r !== null && $r.has(e)))
    for (var s = 0; s < i.length; s++) {
      var o = i[s];
      if ((o.f & 2) !== 0) {
        var a = o;
        if (a.mv === r) continue;
        a.mv = r, Ef(a, t, r, Ht);
      } else t === o && Vr.ensure().schedule(t, n);
    }
}
var $t = null, mr = !1;
function bn(e) {
  mr && e && Us(() => e.abort(Pa));
}
function Gs(e, t, r = !1) {
  if (!(!mr || !t?.ac)) {
    for (var n = At; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === ut || Nl(xe, n)))) return;
    bn(t.ac), t.ac = null;
  }
}
function xv(e, t) {
  var r = xe, n = (t & 2) !== 0;
  if (!(n && _r && !fo)) {
    var i = r === null || !r.is_fork;
    Gs(e, ut?.records?.get(e), !0), (n ? ze === null || i && Av(e) : i) && bn(e.ac);
    for (var s = At; s !== null; s = s.next) Nl(r, s) && Gs(e, s.records?.get(e), !0);
  }
}
function Tf(e) {
  bn(e.ac), e.ac = $t;
}
function Av({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function Nl(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (ze === null || t.previous.size === 0 || e.folded.includes(t));
}
function zl(e) {
  if (!mr || (e.f & 134217728) === 0) return !1;
  e.f ^= Vh, bn(e.ac), e.ac = null;
  for (var t = At; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (bn(r.ac), r.ac = null);
  }
  return !0;
}
function Ev(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : ut !== null && ut === xe;
}
function If(e) {
  const t = xe;
  var r = st, n = Kt, i = Hi, s = Er, o = Pe, a = Ps, l = $r, c = yt, u = zr, d = Un, h = e.f, m = e.deps;
  Kt = si, st = null, Hi = null, Er = null, Pe = (h & 96) === 0 ? e : null, $r = null, Ps = e, ai(e.ctx), zr = !1, Un = ++yv;
  var v = $t;
  $t = null, mr && (h & 134217728) !== 0 && xv(e, h);
  try {
    e.f |= kc;
    var p = (0, e.fn)();
    if (e.f |= Wu, Dc(e, h, p, !1), Er !== null && gi() && !zr && si > Kt && (e.f & 6146) === 0)
      for (var g = wl(), w = 0; w < Er.length; w++) Ef(Er[w], e, g);
    return Er !== null && o !== null && o === a && o !== e && (s === null ? s = Er : s.push(...Er)), p;
  } catch (x) {
    var b = x;
    try {
      if (rf && (h & 2) !== 0) throw x;
      b = av(x);
    } finally {
      Dc(e, h, b, b === x);
    }
    return b;
  } finally {
    var y = $t?.signal;
    mr && t !== null && y !== void 0 && y.addEventListener("abort", () => {
      if (xe !== null) {
        const x = Vt(t);
        x !== xe && x.linked && !x.is_fork && (xe.merge_requests ??= /* @__PURE__ */ new Set()).add(x);
      }
    }), st !== null && Cc(st, st.length), m !== null && Cc(m, Ol()), e.f ^= kc, si = Kt, Kt = n, st = r, Hi = i, Er = s, Pe = o, Ps = a, $r = l, ai(c), zr = u, Un = d, $t = v;
  }
}
function Cc(e, t) {
  if (Kt === 1) for (let r = 0; r < t; r++) e[r].rv = 0;
  else for (let r = t - 1; r >= 0; r--) e[r].rv = Sf.pop();
}
function Dc(e, t, r, n) {
  var i = e.deps, s = si - Kt, o = e.dv;
  if ((e.f & 16384) !== 0) {
    bn($t);
    return;
  }
  if (mr && $t !== null && (e.f & 134217728) === 0 && (bn($t), $t = null), (t & 2) !== 0 && _r && !fo) {
    Mv(i, s, t, r, n);
    return;
  }
  if ((t & 2) !== 0 && ze === null && At !== null && At.next !== null && Pf(e, t), st === null && ze === null && o !== null && s === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var a = 0; a < s; a++) o[a] = i[a].wv;
    o.length !== s && (o.length = s), (t & 2) !== 0 && Of(e, r, n), mr && (e.ac || $t) && Tf(e);
    return;
  }
  Tv(e, t, s, r, n);
}
function Of(e, t, r) {
  if (rf && r) {
    e.dv = null, pt(e, Qt);
    return;
  }
  var n = e.f & ~gn;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = wo(!0), n = r ? n | Jr : n & ~Jr), e.f = n, os(e);
}
function Tv(e, t, r, n, i) {
  var s = Ev(t), o = e.deps, a = o, l = Ol();
  (st !== null || l !== o?.length) && (a = l === 0 ? st : o.slice(0, l).concat(st ?? []));
  var c = (!s && ze === null ? e.dv : Hi) ?? [];
  if (ze === null) for (var u = 0; u < r; u++) c[u] = a[u].wv;
  else for (u = 0; u < r; u++) {
    var d = a[u];
    (d.f & 2) === 0 ? c[u] = (ze.get(d) ?? d).wv : c[u] ??= -1;
  }
  if (ze !== null && (t & 2) !== 0) {
    var h = e, m = ze.get(h);
    for (s = m !== void 0 && m.wv !== h.wv, u = 0; !s && u < r; u++)
      d = a[u], s = c[u] !== d.wv || (d.f & 6144) !== 0;
    s || Pf(h, t);
  }
  c.length !== r && (c.length = r);
  var v = s || Nf(e), p = uv() && (e.f & 512) !== 0, g = e.edges;
  if (s && g !== null) {
    if (st !== null) {
      e.edges = g = g.slice();
      for (d of st) vi.call(g, d) || (g.push(d), p && (d.reactions ??= []).push(e));
    }
  } else if (!v && g === o) {
    if (g !== null) for (u = l; u < g.length; u++) qs(e, g[u]);
    if (p && st !== null) for (d of st) (d.reactions ??= []).push(e);
    e.edges = a;
  } else {
    var w = new Set(a);
    if (v) for (var b = At; b !== null; b = b.next) for (d of b.records?.get(e)?.deps ?? []) w.add(d);
    var y = v ? Array.from(w) : a;
    for (d of g ?? []) w.delete(d) || qs(e, d);
    if (p) for (d of w) (d.reactions ??= []).push(e);
    e.edges = y;
  }
  if (s) {
    var x = ut;
    (x.records ??= /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: a,
      dv: c,
      v: n,
      e: i,
      wv: Iv(e, x, n, i),
      ac: $t
    } : {
      deps: a,
      dv: c,
      ac: $t
    });
  } else
    e.deps = a, e.dv = c, mr && (e.ac || $t) && Tf(e), (t & 2) !== 0 && (Of(e, n, i), ut?.records?.delete(e));
}
function Pf(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = mr ? e.ac : null, s = i !== null && xe !== null && xe.is_fork && !i.signal.aborted, o = At; o !== null; o = o.next) o !== ut && !o.records?.has(e) && (i === null || s || Nl(xe, o)) && (n ??= {
      deps: e.deps,
      dv: r.slice(),
      v: e.v,
      wv: e.wv,
      e: (t & Jr) !== 0
    }, (o.records ??= /* @__PURE__ */ new Map()).set(e, n));
    s && n !== void 0 && (n.ac = i, e.ac = null);
  }
}
function Iv(e, t, r, n) {
  return e.wv;
  if (!n) {
    var i;
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
}
function Mf(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | Jr : r.f & ~Jr) & ~gn, os(r);
  }
  mr && bn(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function Nf(e) {
  for (var t = At; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Ov(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || Nf(e))) {
    for (var n of t) (r === null || !vi.call(r, n)) && qs(e, n);
    e.edges = r;
  }
}
function zf(e, t) {
  var r = e.reactions ??= [];
  vi.call(r, t) || r.push(t);
}
function qs(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = jh.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (st === null || !vi.call(st, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, un?.delete(s)), s.v !== gt && os(s), mr && zl(s)) {
      go(), pt(s, Qt), s.dv = null;
      for (var o = At; o !== null; o = o.next) o.records?.delete(s);
      un?.delete(s);
    }
    Ap(s), $l(s);
  }
}
function $l(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) qs(e, t[r]);
}
function ts(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    pt(e, 0);
    var r = Ee;
    Ee = e;
    var n = null;
    if (0)
      var i, s;
    try {
      if ((t & 16777232) !== 0 ? mv(e) : Tl(e), vf(e), (e.f & 16384) !== 0) return;
      var o = If(e);
      if (e.teardown = typeof o == "function" ? o : null, (t & 96) === 0 && (e.wv = Qi), 0)
        for (var a of e.edges) ;
    } finally {
      Ee = r;
    }
  }
}
async function Ft() {
  await Promise.resolve(), _l();
}
function f(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  wv?.add(e);
  var i = null, s = !1;
  if (Pe !== null && !zr && !(Ee !== null && (Ee.f & 16384) !== 0) && ($r === null || !$r.has(e))) {
    n = r && (e.f & 512) === 0 && (Pe.f & 512) !== 0;
    var o = Pe.deps;
    if ((Pe.f & 2097152) !== 0)
      e.rv < Kt && (Kt !== 1 && Sf.push(e.rv), e.rv = si++, st !== null ? st.push(e) : (o === null || o[e.rv - Kt] !== e) && (st = [e])), s = !0;
    else {
      i = Pe;
      var a = Pe.edges;
      (a === null || !vi.call(a, e)) && (Pe.edges = a === null ? [e] : [...a, e]), zf(e, Pe);
    }
  }
  if (0) {
    if (!zr && ut === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (Pe === null || (Pe.f & 2097152) === 0) && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (0 && !e.trace) {
      if (l)
        var c, u;
    }
  }
  if (_r && !fo) {
    var d = Cf(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var h;
  if (r) {
    var m = e, v = (t & 32768) === 0 && m.edges === null;
    if (n && (m.f |= 512), (t & 512) === 0 && !v) {
      var p = hn === 0;
      p && (hn = 1, Ws = wl());
      try {
        ze === null ? Fs(m) : h = Hs(m);
      } finally {
        p && kv(), n && (ef(m), $f(m));
      }
    } else ze === null ? Fs(m) : h = Hs(m);
    if (h !== void 0 && s) {
      var g = e.rv - Kt, w = Hi ??= new Array(g + 1), b = w[g];
      b === void 0 ? w[g] = h.wv : b !== h.wv && (w[g] = -1);
    }
  } else ze !== null && (h = ze.get(e));
  if (i !== null && Pv(i, e, h === void 0 ? e.wv : h.wv), h !== void 0 && h !== e) {
    if (h.e) throw h.v;
    return h.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Pv(e, t, r) {
  var n = Af(e), i = n.deps;
  n.dv !== null && (i === null || !vi.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function $f(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      zf(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (ef(t), $f(t));
}
function Mv(e, t, r, n, i) {
  for (var s = 0, o = Ol(), a = 0; a < t; a++) {
    var l = a < o ? e[a] : st[a - o];
    s = Math.max(s, Df(l));
  }
  yf = {
    v: n,
    wv: s,
    e: i,
    assigned: (r & gn) !== 0
  };
}
function Cf(e) {
  var t = e.wv > mo ? void 0 : ct?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (ct ?? js()).derived_cache ??= /* @__PURE__ */ new Map(), i = n.get(r);
  if (i !== void 0) return i;
  var s = t ?? ze?.get(r), o = s === void 0 ? (r.f & gn) !== 0 : s.assigned, a = s === void 0 && !o ? r.dv : null, l = r.deps ?? [], c = o || a !== null, u = a?.length ?? l.length;
  s ??= {
    v: r.v,
    wv: r.wv,
    e: (r.f & Jr) !== 0,
    assigned: (r.f & gn) !== 0
  };
  for (var d = 0; c && d < u; d++) {
    var h = Df(l[d]);
    c = a === null ? h <= s.wv : h === a[d];
  }
  return c ? i = s : (uo(r), i = yf, s.wv < i.wv && !s.e && !i.e && r.equals.call(s, i.v) && (i.wv = s.wv)), n.set(r, i), i;
}
function Df(e) {
  return (Cf(e) ?? ze?.get(e) ?? e).wv;
}
function Xn(e) {
  var t = zr;
  try {
    return zr = !0, e();
  } finally {
    zr = t;
  }
}
var Nv = [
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
], l2 = [
  ...Nv,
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
], zv = ["touchstart", "touchmove"];
function $v(e) {
  return zv.includes(e);
}
var Cv = [
  "$state",
  "$state.raw",
  "$state.deep",
  "$derived",
  "$derived.deep",
  "$derived.by"
], c2 = [
  ...Cv,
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
], Pi = /* @__PURE__ */ Symbol("events"), Ms = /* @__PURE__ */ Symbol("propagation stopped at"), Lf = /* @__PURE__ */ new Set(), Fa = /* @__PURE__ */ new Set();
function Dv(e) {
  if (!ye) return;
  li(e, "onload"), li(e, "onerror");
  const t = e.__e;
  t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
    e.isConnected && rv(e, t);
  }));
}
function Lv(e, t, r, n = {}) {
  var i = Y != null;
  function s(...o) {
    if (i) return Us(() => r?.apply(this, o));
    var a = o[0];
    if (n.capture || Ha.call(t, a), n.capture || a[Ms] !== t) return Us(() => r?.call(this, a));
  }
  return hf(t, e, s, n), s;
}
function Yr(e, t, r, n, i) {
  var s = {
    capture: n,
    passive: i
  }, o = Lv(e, t, r, s);
  Y == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Al(() => {
    tv(t, e, o, s);
  });
}
function z(e, t, r) {
  (t[Pi] ??= {})[e] = r;
}
function xt(e) {
  for (var t = 0; t < e.length; t++) Lf.add(e[t]);
  for (var r of Fa) r(e);
}
var ws = /* @__PURE__ */ new Map();
function Rv(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if (!t.has(s)) {
        t.add(s);
        var o = $v(s);
        for (const c of [e, document]) {
          var a = ws.get(c);
          a === void 0 && (a = /* @__PURE__ */ new Map(), ws.set(c, a));
          var l = a.get(s);
          l === void 0 ? (c.addEventListener(s, Ha, { passive: o }), a.set(s, 1)) : a.set(s, l + 1);
        }
      }
    }
  };
  return r(ao(Lf)), Fa.add(r), () => {
    for (var n of t) for (const o of [e, document]) {
      var i = ws.get(o), s = i.get(n);
      --s == 0 ? (o.removeEventListener(n, Ha), i.delete(n), i.size === 0 && ws.delete(o)) : i.set(n, s);
    }
    Fa.delete(r);
  };
}
var na = null, ia = !1;
function Ha(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[Ms] === t)) {
    r || delete e[Ms];
    var n = t.ownerDocument, i = e.type, s = e.composedPath?.() || [], o = s[0] || e.target;
    na = e, ia || (ia = !0, setTimeout(() => {
      ia = !1, na = null;
    }));
    var a = 0, l = na === e && e[Pi];
    if (l) {
      var c = s.indexOf(l);
      if (c !== -1 && (t === document || t === window)) {
        e[Pi] = t;
        return;
      }
      var u = s.indexOf(t);
      if (u === -1) return;
      c <= u && (a = c);
    }
    if (o = s[a] || e.target, o !== t) {
      ll(e, "currentTarget", {
        configurable: !0,
        get() {
          return o || n;
        }
      });
      var d = Pe, h = Ee;
      er(null), Cr(null);
      try {
        for (var m, v = []; o !== null && o !== t; ) {
          try {
            var p = o[Pi]?.[i];
            p != null && (!o.disabled || e.target === o) && p.call(o, e);
          } catch (g) {
            m ? v.push(g) : m = g;
          }
          if (e.cancelBubble) {
            r || (e[Ms] = t);
            break;
          }
          a++, o = a < s.length ? s[a] : null;
        }
        if (m) {
          for (let g of v) queueMicrotask(() => {
            throw g;
          });
          throw m;
        }
      } finally {
        o = null, e[Pi] = t, delete e.currentTarget, er(d), Cr(h);
      }
    }
  }
}
var Fv = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Hv(e) {
  return Fv?.createHTML(e) ?? e;
}
function jv(e) {
  var t = uf("template");
  return Qp(t, Hv(e.replaceAll("<!>", "<!---->"))), t.content;
}
function vn(e, t) {
  var r = Ee;
  r.nodes === null && (r.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function U(e, t) {
  var r = (t & 1) !== 0, n, i = !e.startsWith("<!>");
  return () => {
    if (ye)
      return vn(Me, null), Me;
    n === void 0 && (n = jv(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ Kr(n)));
    var s = ev(n, !0);
    return r ? vn(/* @__PURE__ */ Kr(s), ff(s)) : vn(s, s), s;
  };
}
function oi(e = "") {
  if (!ye) {
    var t = Wp(e + "");
    return vn(t, t), t;
  }
  var r = Me;
  return wr(r) !== 3 ? (xn(r, r = Xi()), Pt(r)) : ho(r), vn(r, r), r;
}
function mn() {
  if (ye)
    return vn(Me, null), Me;
  var e = Vn(), t = Gp(""), r = qn();
  return pr(e, t), pr(e, r), vn(t, r), e;
}
function F(e, t) {
  if (ye) {
    var r = Ee;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = Me), ss();
    return;
  }
  e !== null && xn(e, t);
}
var Bv = lo | mi, Lc = !1, Zv = class {
  parent;
  is_pending = !1;
  transform_error;
  #t;
  #r = ye ? Me : null;
  #e;
  #o;
  #i;
  #s = null;
  #n = null;
  #a = null;
  #l = null;
  local_pending_count = 0;
  #h = !1;
  #f = [];
  effect_pending = null;
  effect_pending_subscriber = null;
  constructor(e, t, r, n) {
    this.#t = e, this.#e = t, this.#o = (i) => {
      var s = Ee;
      s.b = this, s.f |= 128, r(i);
    }, this.parent = Ee.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), this.#i = as(() => {
      if (ye) {
        const i = dl(this.#r);
        ss();
        const s = !1;
        if (i.startsWith("[?")) {
          const o = JSON.parse(i.slice(2));
          this.#d(o);
        } else s ? this.#w() : this.#g();
      } else this.#m();
    }, Bv), ye && (this.#t = Me);
  }
  #g() {
    var e = ye;
    try {
      this.#s = Bt(() => this.#o(this.#t));
    } catch (t) {
      e && Nr(!0), this.error(t);
    }
  }
  #d(e) {
    const t = this.#e.failed, { reset: r, invoke_onerror: n } = this.#v(e);
    Ur(n), t && (this.#a = Bt(() => {
      t(this.#t, () => e, () => r);
    }));
  }
  #v(e) {
    var t = !1, r = !1;
    const n = () => {
      if (!this.#c()) {
        if (t) {
          ep();
          return;
        }
        t = !0, r && dp(), this.#a !== null && ci(this.#a, () => {
          this.#a = null;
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
            Or(s, this.#i && this.#i.parent);
          }
      }
    };
  }
  #c() {
    return (this.#i.f & (Uu | Ea)) !== 0;
  }
  #w() {
    const e = this.#e.pending;
  }
  #m() {
    try {
      this.local_pending_count = 0, this.#s = Bt(() => {
        this.#o(this.#t);
      });
      const r = void 0;
      var e = Vr.ensure();
      if (r && !this.is_ready(e)) {
        this.is_pending = !0;
        var t = this.#l = Vn();
        Il(this.#s, t), this.#n = Bt(() => r(this.#t)), Tp.add(this);
      }
    } catch (r) {
      this.error(r);
    }
  }
  defer_effect(e) {
    this.#f.push(e);
  }
  #p(e) {
    var t = Ee, r = Pe, n = yt;
    Cr(this.#i), er(this.#i), ai(this.#i.ctx);
    var i = null;
    try {
      return Vr.ensure().with_view(e);
    } finally {
      Cr(t), er(r), ai(n);
    }
  }
  is_ready(e) {
    return e.is_boundary_ready(this.#s);
  }
  reveal() {
    if (this.is_pending = !1, this.#n && ci(this.#n, () => {
      this.#n = null;
    }), this.#l) {
      var e = null;
      xn(this.#t, this.#l), this.#l = null;
    }
  }
  queue_effects(e) {
    for (const t of this.#f)
      pt(t, Qt), e.push(t);
    this.#f.length = 0;
  }
  update_effect_pending(e) {
  }
  error(e) {
    if (e === wn || !Lc || !this.#e.onerror && !this.#e.failed) throw e;
    this.#_(e);
  }
  #_(e) {
    if (!Lc) return;
    this.#s && (Mt(this.#s), this.#s = null), this.#n && (Mt(this.#n), this.#n = null), this.#a && (Mt(this.#a), this.#a = null), ye && (Pt(this.#r), Xt(), Pt(Rs()));
    let t = this.#e.failed;
    const r = (n) => {
      if (this.#c()) return;
      const { reset: i, invoke_onerror: s } = this.#v(n);
      s(), t && !this.#c() && (this.#a = this.#p(() => {
        try {
          return Bt(() => {
            var o = Ee;
            o.b = this, o.f |= 128, t(this.#t, () => n, () => i);
          });
        } catch (o) {
          return Or(o, this.#i.parent), null;
        }
      }));
    };
    Ur(() => {
      if (!this.#c()) {
        var n;
        try {
          n = this.transform_error(e);
        } catch (i) {
          Or(i, this.#i && this.#i.parent);
          return;
        }
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(r, (i) => Or(i, this.#i && this.#i.parent)) : r(n);
      }
    });
  }
}, Rc = !0;
function C(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[Oa] ??= Yn(e)) && (e[Oa] = r, Kp(e, `${r}`));
}
function Cl(e, t) {
  return Rf(e, t);
}
function Uv(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = ye, i = Me;
  try {
    for (var s = /* @__PURE__ */ Kr(r); s && (wr(s) !== 8 || Yn(s) !== "["); ) s = /* @__PURE__ */ Lr(s);
    if (!s) throw wn;
    Nr(!0), Pt(s);
    const o = Rf(e, {
      ...t,
      anchor: s
    });
    return Nr(!1), o;
  } catch (o) {
    if (o instanceof Error && o.message.split(`
`).some((a) => a.startsWith("https://svelte.dev/e/"))) throw o;
    return o !== wn && console.warn("Failed to hydrate: ", o), t.recover === !1 && ap(), bl(r), Nr(!1), Cl(e, t);
  } finally {
    Nr(n), Pt(i);
  }
}
function Rf(e, t) {
  var r = void 0, n = fl;
  Ls(!1);
  try {
    return Wv(e, t);
  } finally {
    Ls(n);
  }
}
function Wv(e, { target: t, anchor: r, props: n = {}, events: i, context: s, intro: o = !0, transformError: a, renderer: l }) {
  var c = void 0, u = hv(() => {
    var d = r ?? pr(t, qn());
    new Zv(d, { pending: () => {
    } }, (m) => {
      ot({});
      var v = yt;
      if (s && (v.c = s), i && (n.$$events = i), ye && vn(m, null), Rc = o, c = e(m, n) || vl(), Rc = !0, ye && (Ee.nodes.end = Me, Me === null || wr(Me) !== 8 || Yn(Me) !== "]"))
        throw co(), wn;
      at();
    }, a);
    var h = l ? null : Rv(t);
    return () => {
      if (h?.(), d !== r) {
        var m = df(d);
        m && Jp(m, d);
      }
    };
  });
  return ja.set(c, u), c;
}
var ja = /* @__PURE__ */ new WeakMap();
function Ff(e, t) {
  const r = ja.get(e);
  return r ? (ja.delete(e), r(t)) : Promise.resolve();
}
var Hf = class {
  anchor;
  #t = /* @__PURE__ */ new Map();
  #r = /* @__PURE__ */ new Map();
  #e = /* @__PURE__ */ new Map();
  #o = /* @__PURE__ */ new Set();
  #i = !0;
  #s = null;
  #n = null;
  constructor(e, t = !0) {
    this.anchor = e, this.#i = t, this.#s = Y;
  }
  #a(e, t) {
    if (this.#t.has(t)) {
      if (e && t.is_skipped(e)) {
        pt(e, Qt), this.#l(t);
        return;
      }
      var r = null, n = this.#t.get(t), i = this.#r.get(n);
      if (i)
        dn(i), this.#o.delete(n);
      else {
        var s = this.#e.get(n);
        s && (this.#r.set(n, s.effect), this.#e.delete(n), Sl(ff(s.fragment)), xn(this.anchor, s.fragment), i = s.effect, i.f &= ~qr, dn(i));
      }
      this.#l(t);
      for (const [o, a] of this.#r) {
        if (o === n || this.#o.has(o)) continue;
        const l = () => {
          if (Array.from(this.#t.values()).includes(o)) {
            var c = Vn();
            Il(a, c), a.f |= qr, dn(a), pr(c, qn()), this.#e.set(o, {
              effect: a,
              fragment: c
            });
          } else Mt(a);
          this.#o.delete(o), this.#r.delete(o);
        };
        this.#i || !i ? (this.#o.add(o), ci(a, l, !1)) : l();
      }
    }
  }
  #l = (e) => {
    for (const r of this.#t.keys()) (r === e || !r.linked) && this.#t.delete(r);
    const t = Array.from(this.#t.values());
    for (const [r, n] of this.#e) t.includes(r) || (Mt(n.effect), this.#e.delete(r));
  };
  ensure(e, t) {
    var r = xe, n = cf();
    if (t && !this.#r.has(e) && !this.#e.has(e))
      if (n) {
        var i = Vn(), s = qn();
        pr(i, s);
        var o = Bt(() => t(s));
        o.f |= qr, r.unskip_new_effect(o), this.#e.set(e, {
          effect: o,
          fragment: i
        });
      } else this.#r.set(e, Bt(() => t(this.anchor)));
    if (this.#t.set(r, e), ye && (this.anchor = Me), n) {
      for (const [l, c] of this.#r) l === e ? r.unskip_effect(c) : r.skip_effect(c);
      for (const [l, c] of this.#e) l === e ? r.unskip_effect(c.effect) : r.skip_effect(c.effect);
      this.#n ??= this.#a.bind(this, Ee), r.oncommit(this.#n), r.ondiscard(this.#l);
    } else if (this.#a(null, r), r !== null && r.has_skipped_branches) {
      var a = this.#r.get(e);
      a !== void 0 && r.unskip_effect(a);
    }
  }
};
function fe(e, t, r = !1) {
  var n;
  ye && (n = Me, ss());
  var i = new Hf(e);
  function s(o, a) {
    if (ye) {
      var l = dl(n);
      if (o !== parseInt(l.substring(1))) {
        var c = Rs();
        Pt(c), i.anchor = c, Nr(!1), i.ensure(o, a), Nr(!0);
        return;
      }
    }
    i.ensure(o, a);
  }
  as(() => {
    var o = !1;
    t((a, l = 0) => {
      o = !0, s(l, a);
    }), o || s(-1, null);
  }, r ? lo : 0);
}
var Gv = /* @__PURE__ */ Symbol("NaN");
function qv(e, t, r) {
  ye && ss();
  var n = new Hf(e), i = !gi();
  as(() => {
    var s = t();
    s !== s && (s = Gv), i && s !== null && typeof s == "object" && (s = {}), n.ensure(s, r);
  });
}
function Wr(e) {
  return typeof e == "object" ? Vv(e) : e ?? "";
}
var Vs = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function Vv(e) {
  var t = [], r = /* @__PURE__ */ new Map();
  function n(o) {
    var a = t.length;
    if (t.push(o), !Vs.test(o)) {
      var l = r.get(o);
      l ? l.push(a) : r.set(o, [a]);
    }
  }
  function i() {
    for (t.pop(); t[t.length - 1] === ""; ) t.pop();
  }
  function s(o) {
    if (o) {
      if (typeof o == "string" || typeof o == "number") {
        t.length && n(" ");
        for (var a of ("" + o).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g) || []) n(a);
      } else if (is(o)) for (var l = 0; l < o.length; l++) s(o[l]);
      else if (typeof o == "object") for (var c in o) {
        var u = o[c];
        if (u && c) s(c);
        else if (u === !1) for (var d of c.split(Vs)) {
          var h = r.get(d);
          if (h) {
            r.delete(d);
            for (var m of h) m < t.length - 2 ? t[m] = t[m + 1] = "" : (i(), i());
          }
        }
      }
    }
  }
  return s(e), t.join("");
}
function Jv(e, t) {
  for (var r = 0; (r = e.indexOf(t, r)) >= 0; ) {
    var n = r + t.length;
    if ((r === 0 || Vs.test(e[r - 1])) && (n === e.length || Vs.test(e[n]))) {
      if (n === e.length) return e.substring(0, r - 1);
      e = e.substring(0, r) + e.substring(n + 1);
    } else r = n;
  }
  return e;
}
function Kv(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r)
    for (var i of Object.keys(r)) r[i] ? n = n ? n + " " + i : i : n.length && (n = Jv(n, i));
  return n === "" ? null : n;
}
function Fc(e, t = !1) {
  var r = t ? " !important;" : ";", n = "";
  for (var i of Object.keys(e)) {
    var s = e[i];
    s != null && s !== "" && (n += " " + i + ": " + s + r);
  }
  return n;
}
function sa(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Yv(e, t) {
  if (t) {
    var r = "", n, i;
    if (Array.isArray(t) ? (n = t[0], i = t[1]) : n = t, e) {
      e = String(e).trim();
      var s = !1, o = 0, a = [];
      n && a.push(...Object.keys(n).map(sa)), i && a.push(...Object.keys(i).map(sa));
      var l = 0, c = "", u = null;
      const v = e.length;
      for (var d = 0; d <= v; d++) {
        var h = e[d];
        if (s)
          s === h && (s = !1);
        else if (h === "/" && e[d + 1] === "*") {
          var m = e.indexOf("*/", d + 2);
          if (m === -1) break;
          c += e.slice(l, d), d = m + 1, l = d + 1;
        } else h === '"' || h === "'" ? s = h : h === "(" ? o++ : h === ")" ? o-- : o === 0 && (h === ":" && u === null ? u = sa((c + e.slice(l, d)).trim()) : (h === ";" || d === v) && (u !== null && !a.includes(u) && (c += e.slice(l, d), r += " " + c.trim() + ";"), l = d + 1, c = "", u = null));
      }
    }
    return n && (r += Fc(n)), i && (r += Fc(i, !0)), r = r.trim(), r === "" ? null : r;
  }
  return e == null ? null : String(e);
}
function Js(e, t) {
  return t;
}
function Xv(e, t, r) {
  for (var n = [], i = t.length, s, o = 0; o < i; o++) {
    let u = t[o];
    ci(u, () => {
      if (s) {
        if (s.pending.delete(u), s.done.add(u), s.pending.size === 0) {
          var d = e.outrogroups;
          Ba(e, ao(s.done)), d.delete(s), d.size === 0 && (e.outrogroups = null);
        }
      } else n.push(u);
    }, !1);
  }
  if (n.length === i) {
    var a = r !== null && e.pending.size === 0;
    if (a) {
      var l = r, c = df(l);
      bl(c), pr(c, l), e.items.clear();
    }
    Ba(e, t, !a);
  } else {
    s = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const u of n) s.pending.delete(u);
    (e.outrogroups ??= /* @__PURE__ */ new Set()).add(s);
  }
}
function jf(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values()) for (const n of r) t.add(e.items.get(n).e);
  return t;
}
function Ba(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? jf(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (n?.has(s)) {
      s.f |= qr;
      const o = Vn();
      Il(s, o), dn(s), s !== e.effect.last && (ur(e, s.prev, s.next), ur(e, e.effect.last, s), ur(e, s, null));
    } else Mt(t[i], r);
  }
}
function Qv(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var Hc = /* @__PURE__ */ new WeakMap(), jc = {};
function Bc() {
  var e = Hc.get(Y ?? jc);
  if (e) return e;
  var t = qn();
  if (Y) {
    var r = Vn();
    pr(r, t);
  }
  return Hc.set(Y ?? jc, t), t;
}
function Xe(e, t, r, n, i, s = null) {
  var o = e, a = /* @__PURE__ */ new Map(), l = (t & 4) !== 0, c = Y;
  if (l) {
    var u = e;
    o = ye ? Pt(/* @__PURE__ */ Kr(u)) : pr(u, qn());
  }
  ye && ss();
  var d = null, h = /* @__PURE__ */ ml(() => {
    var y = r();
    return is(y) ? y : y == null ? [] : ao(y);
  }), m = /* @__PURE__ */ new Map(), v = 0;
  function p(y) {
    if ((b.effect.f & 16384) === 0) {
      var x = null;
      if (b.pending.delete(y), v !== 1) {
        var k = f(h);
        b.fallback = d, em(b, k, o, t, n), d !== null && (k.length === 0 ? (d.f & 268435456) === 0 ? dn(d) : (d.f ^= qr, Mi(d, null, o)) : ci(d, () => {
          d = null;
        })), w();
      }
    }
  }
  function g(y) {
    b.pending.delete(y), (b.effect.f & 16384) === 0 && w();
  }
  function w() {
    for (var y, x = b.effect.last; x !== null; ) {
      var k = x.prev;
      if ((x.f & 32) !== 0 && x !== d) {
        if ((x.f & 268435456) === 0) break;
        y ??= jf(b), !y.has(x) && !Qv(b, x) && Mt(x);
      }
      x = k;
    }
  }
  var b = {
    effect: as(() => {
      var y = ++v === 1, x = f(h), k = x.length;
      let T = !1;
      ye && dl(o) === "[!" != (k === 0) && (o = Rs(), Pt(o), Nr(!1), T = !0);
      for (var P = /* @__PURE__ */ new Set(), H = xe, $ = cf() || !1, D = 0; D < k; D += 1) {
        ye && wr(Me) === 8 && Yn(Me) === "]" && (o = Me, T = !0, Nr(!1));
        var B = x[D], Q = n(B, D);
        if (0)
          var J;
        var N = y ? null : a.get(Q);
        N ? (N.v && Yi(N.v, B), N.i && Yi(N.i, D), $ && H.unskip_effect(N.e)) : (N = tm(a, y ? o : Bc(), B, Q, D, i, t, r), y || (N.e.f |= qr), $ && H.unskip_new_effect(N.e), a.set(Q, N)), P.add(Q);
      }
      if (k === 0 && s && !d && (y ? d = Bt(() => s(o)) : (d = Bt(() => s(Bc())), d.f |= qr, $ && H.unskip_new_effect(d))), $ && d !== null && (k === 0 ? H.unskip_effect(d) : H.skip_effect(d)), k > P.size && rp({
        a: "",
        b: "",
        value: ""
      }), ye && k > 0 && Pt(Rs()), !y || $) {
        if (m.set(H, P), $) {
          if (a.size !== P.size)
            for (const [ie, pe] of a) P.has(ie) || H.skip_effect(pe.e);
          H.oncommit(p), H.ondiscard(g);
        } else if (p(H), H !== null && H.has_skipped_branches) {
          for (const ie of P) {
            var se = a.get(ie);
            se !== void 0 && H.unskip_effect(se.e);
          }
          k === 0 && d !== null && H.unskip_effect(d);
        }
      }
      T && Nr(!0), f(h);
    }),
    flags: t,
    items: a,
    pending: m,
    outrogroups: null,
    fallback: d
  };
  ye && (o = Me);
}
function Ei(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function em(e, t, r, n, i) {
  var s = (n & 8) !== 0, o = t.length, a = e.items, l = Ei(e.effect.first), c, u = null, d, h = [], m = [], v, p, g, w;
  if (s) for (w = 0; w < o; w += 1)
    v = t[w], p = i(v, w), g = a.get(p).e, (g.f & 268435456) === 0 && (g.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(g));
  for (w = 0; w < o; w += 1) {
    if (v = t[w], p = i(v, w), g = a.get(p).e, e.outrogroups !== null) for (const B of e.outrogroups)
      B.pending.delete(g), B.done.delete(g);
    if ((g.f & 8192) !== 0 && (dn(g), s && (g.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & 268435456) !== 0)
      if (g.f ^= qr, s && g.nodes?.a?.unfix(), g === l)
        Mi(g, null, r), dn(g);
      else {
        var b = u ? u.next : l;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), ur(e, u, g), ur(e, g, b), Mi(g, b, r), dn(g), u = g, h = [], m = [], l = Ei(u.next);
        continue;
      }
    if (g !== l) {
      if (c !== void 0 && c.has(g)) {
        if (h.length < m.length) {
          var y = m[0], x;
          u = y.prev;
          var k = h[0], T = h[h.length - 1];
          for (x = 0; x < h.length; x += 1) Mi(h[x], y, r);
          for (x = 0; x < m.length; x += 1) c.delete(m[x]);
          ur(e, k.prev, T.next), ur(e, u, k), ur(e, T, y), l = y, u = T, w -= 1, h = [], m = [];
        } else
          c.delete(g), Mi(g, l, r), ur(e, g.prev, g.next), ur(e, g, u === null ? e.effect.first : u.next), ur(e, u, g), u = g;
        continue;
      }
      for (h = [], m = []; l !== null && l !== g; )
        (c ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = Ei(l.next);
      if (l === null) continue;
    }
    (g.f & 268435456) === 0 && h.push(g), u = g, l = Ei(g.next);
  }
  if (e.outrogroups !== null) {
    for (const B of e.outrogroups) B.pending.size === 0 && (Ba(e, ao(B.done)), e.outrogroups?.delete(B));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (l !== null || c !== void 0) {
    var P = [];
    if (c !== void 0)
      for (g of c) (g.f & 8192) === 0 && P.push(g);
    for (; l !== null; )
      (l.f & 268443648) === 0 && l !== e.fallback && P.push(l), l = Ei(l.next);
    var H = P.length;
    if (H > 0) {
      var $ = (n & 4) !== 0 && o === 0 ? r : null;
      if (s) {
        for (w = 0; w < H; w += 1) {
          var D = P[w].nodes?.a;
          D?.measure(), D?.capture_size();
        }
        for (w = 0; w < H; w += 1) P[w].nodes?.a?.set_position();
        for (w = 0; w < H; w += 1) P[w].nodes?.a?.set_transform();
      }
      Xv(e, P, $);
    }
  }
  s && Ur(() => {
    if (d !== void 0)
      for (g of d) g.nodes?.a?.apply();
  });
}
function tm(e, t, r, n, i, s, o, a) {
  var l = (o & 1) !== 0 ? (o & 16) === 0 ? /* @__PURE__ */ sf(r, !1, !1) : Ki(r) : null, c = (o & 2) !== 0 ? Ki(i) : null;
  return {
    v: l,
    i: c,
    e: Bt(() => (s(t, l ?? r, c ?? i, a), () => {
      e.delete(n);
    }))
  };
}
function Mi(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, s = t && (t.f & 268435456) === 0 ? t.nodes.start : r; n !== null; ) {
      var o = /* @__PURE__ */ Lr(n);
      if (xn(s, n), n === i) return;
      n = o;
    }
}
function ur(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function He(e, t, r, n, i, s) {
  var o = e[Ta];
  if (ye || o !== r || o === void 0) {
    var a = Kv(r, n, s);
    (!ye || a !== po(e, "class")) && (a == null ? li(e, "class") : t ? e.className = a : yl(e, "class", a)), e[Ta] = r;
  } else if (s && i !== s) for (var l in s) {
    var c = !!s[l];
    (i == null || c !== !!i[l]) && ov(e, l, c);
  }
  return s;
}
function oa(e, t = {}, r, n) {
  for (var i in r) {
    var s = r[i];
    t[i] !== s && (r[i] == null ? iv(e, i) : nv(e, i, s, n));
  }
}
function Jn(e, t, r, n) {
  var i = e[Ia];
  if (ye || i !== t) {
    var s = Yv(t, n);
    (!ye || s !== po(e, "style")) && (s == null ? li(e, "style") : sv(e, s)), e[Ia] = t;
  } else n && (Array.isArray(n) ? (oa(e, r?.[0], n[0]), oa(e, r?.[1], n[1], "important")) : oa(e, r, n));
  return n;
}
function rm(e, t) {
  if (Y) {
    xl(Y, e, "selected", t);
    return;
  }
  t ? La(e, "selected") || yl(e, "selected", "") : li(e, "selected");
}
function nm(e, t) {
  var r = e.__defaultValue, n = e.multiple, i = n ? r ?? [] : null;
  if (!(n && !is(i))) {
    var s = e.selectedIndex, o = t && n ? new Set(e.selectedOptions) : null;
    for (var a of e.options) {
      var l = Za(a);
      rm(a, n ? bf(i, l) : of(l, r));
    }
    if (t)
      if (o !== null) for (a of e.options) {
        var c = o.has(a);
        a.selected !== c && (a.selected = c);
      }
      else e.selectedIndex !== s && (e.selectedIndex = s);
  }
}
function ti(e, t, r = !1) {
  if (e.multiple) {
    if (t == null) return;
    if (!is(t)) return Qh();
    for (var n of e.options) n.selected = bf(t, Za(n));
    return;
  }
  for (n of e.options) {
    var i = Za(n);
    if (of(i, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Ti(e) {
  var t = new MutationObserver((r) => {
    r.every(im) || ("__defaultValue" in e && nm(e, !1), "__value" in e && ti(e, e.__value));
  });
  t.observe(e, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["value"]
  }), Al(() => {
    t.disconnect();
  });
}
function Za(e) {
  return "__value" in e ? e.__value : e.value;
}
function im(e) {
  if (e.target.closest("selectedcontent") !== null) return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((r) => r.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
var sm = /* @__PURE__ */ Symbol("is custom element"), om = /* @__PURE__ */ Symbol("is html"), am = Kh ? "link" : "LINK";
function Je(e) {
  if (ye) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, La(e, "value")) {
          var n = e.value;
          ce(e, "value", null), e.value = n;
        }
        if (La(e, "checked")) {
          var i = e.checked;
          ce(e, "checked", null), e.checked = i;
        }
      }
    };
    e[Ci] = r, Ur(r), _f();
  }
}
function Ns(e, t) {
  var r = Dl(e);
  r.value === (r.value = t ?? void 0) || Y == null && typeof t == "string" && e.value === t || Yp(e, t);
}
function cr(e, t) {
  var r = Dl(e);
  r.checked !== (r.checked = t ?? void 0) && Xp(e, t);
}
function ce(e, t, r, n) {
  var i = Dl(e);
  if (ye && (i[t] = po(e, t), t === "src" || t === "srcset" || t === "href" && kl(e) === am)) {
    n || void 0;
    return;
  }
  var s = i[t];
  s !== (i[t] = r) && (r == null ? li(e, t) : typeof r != "string" && cm(e).has(t) ? e[t] = r : ye && (typeof r == "number" || typeof r == "boolean") && s === String(r) || yl(e, t, r));
}
function Dl(e) {
  return e[Vu] ??= {
    [sm]: kl(e).includes("-"),
    [om]: Y == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var Zc = /* @__PURE__ */ new Map(), lm = /* @__PURE__ */ new Set();
function cm(e) {
  if (Y) return lm;
  var t = po(e, "is"), r = t || kl(e), n = Zc.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && Zc.set(r, n);
  for (var i, s = e, o = Element.prototype; o !== s; ) {
    i = Bh(s);
    for (var a in i) i[a].set && a !== "innerHTML" && a !== "textContent" && a !== "innerText" && n.add(a);
    s = Bu(s);
  }
  return n;
}
function fr(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  _v(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = aa(e) ? la(s) : s, r(s), xe !== null && n.add(xe), await Ft(), s !== (s = t())) {
      var o = e.selectionStart, a = e.selectionEnd, l = e.value.length;
      if (e.value = s ?? "", a !== null) {
        var c = e.value.length;
        o === a && a === l && c > l ? (e.selectionStart = c, e.selectionEnd = c) : (e.selectionStart = o, e.selectionEnd = Math.min(a, c));
      }
    }
  }), (ye && e.defaultValue !== e.value || Xn(t) == null && e.value) && (r(aa(e) ? la(e.value) : e.value), xe !== null && n.add(xe)), El(() => {
    var i = t();
    e === document.activeElement && n.has(ut) || aa(e) && i === la(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function aa(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function la(e) {
  return e === "" ? null : +e;
}
function ca(e, t) {
  return e === t || e?.[Zn] === t;
}
function Qe(e = vl(), t, r, n) {
  var i = yt.r, s = Ee;
  return pv(() => {
    var o, a;
    return El(() => {
      o = a, a = n?.() || [], Xn(() => {
        ca(r(...a), e) || (t(e, ...a), o && ca(r(...o), e) && t(null, ...o));
      });
    }), () => {
      let l = s;
      for (; l !== i && l.parent !== null && l.parent.f & 33554432; ) l = l.parent;
      const c = () => {
        a && ca(r(...a), e) && t(null, ...a);
      }, u = l.teardown;
      l.teardown = () => {
        c(), u?.();
      };
    };
  }), e;
}
var _s = !1;
function um(e) {
  var t = _s;
  try {
    return _s = !1, [e(), _s];
  } finally {
    _s = t;
  }
}
function wi(e, t, r, n) {
  var i = !0, s = (r & 8) !== 0, o = (r & 16) !== 0, a = n, l = !0, c = void 0, u = () => o && i ? (c ??= /* @__PURE__ */ Ji(n), f(c)) : (l && (l = !1, a = o ? Xn(n) : n), a);
  let d;
  if (s) {
    var h = Zn in e || qu in e;
    d = Ir(e, t)?.set ?? (h && t in e ? (y) => e[t] = y : void 0);
  }
  var m, v = !1;
  s ? [m, v] = um(() => e[t]) : m = e[t], m === void 0 && n !== void 0 && (m = u(), d && (i && lp({ key: t }), d(m)));
  var p;
  if (i ? p = () => {
    var y = e[t];
    return y === void 0 ? u() : (l = !0, y);
  } : p = () => {
    var y = e[t];
    return y !== void 0 && (a = void 0), y === void 0 ? a : y;
  }, i && (r & 4) === 0) return p;
  if (d) {
    var g = e.$$legacy;
    return (function(y, x) {
      return arguments.length > 0 ? ((!i || !x || g || v) && d(x ? p() : y), y) : p();
    });
  }
  var w = ((r & 1) !== 0 ? Ji : ml)(p);
  s && f(w);
  var b = Ee;
  return (function(y, x) {
    if (arguments.length > 0) {
      const k = x ? f(w) : i && s ? Ze(y) : y;
      return A(w, k), a !== void 0 && (a = k), y;
    }
    return (b.f & 16384) !== 0 ? w.v : f(w);
  });
}
function fm(e) {
  return new dm(e);
}
var dm = class {
  #t;
  #r;
  constructor(e) {
    var t = /* @__PURE__ */ new Map(), r = (s, o) => {
      var a = /* @__PURE__ */ sf(o, !1, !1);
      return t.set(s, a), a;
    };
    const n = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(s, o) {
        return f(t.get(o) ?? r(o, Reflect.get(s, o)));
      },
      has(s, o) {
        return o === qu ? !0 : (f(t.get(o) ?? r(o, Reflect.get(s, o))), Reflect.has(s, o));
      },
      set(s, o, a) {
        return A(t.get(o) ?? r(o, a), a), Reflect.set(s, o, a);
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
    this.#r = e.hydrate ? Uv(e.component, i) : Cl(e.component, i), (!e?.props?.$$host || e.sync === !1) && _l(), this.#t = n.$$events;
    for (const s of Object.keys(this.#r))
      s === "$set" || s === "$destroy" || s === "$on" || ll(this, s, {
        get() {
          return this.#r[s];
        },
        set(o) {
          this.#r[s] = o;
        },
        enumerable: !0
      });
    this.#r.$set = (s) => {
      Object.assign(n, s);
    }, this.#r.$destroy = () => {
      Ff(this.#r);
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
}, hm;
typeof HTMLElement == "function" && (hm = class extends HTMLElement {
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
          const s = uf("slot");
          n !== "default" && (s.name = n), F(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = pm(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = ua(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = fm({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = dv(() => {
        El(() => {
          this.$$r = !0;
          for (const n of bc(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const i = ua(n, this.$$d[n], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = ua(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return bc(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function ua(e, t, r, n) {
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
function pm(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
function br(e) {
  yt === null && hl({ name: "onMount" }), vr(() => {
    const t = Xn(e);
    if (typeof t == "function") return t;
  });
}
function _i(e) {
  yt === null && hl({ name: "onDestroy" }), br(() => () => Xn(e));
}
Up();
typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
var vm = /* @__PURE__ */ Symbol("hummingos-desktop-controller");
function mm(e) {
  gp(vm, e);
}
var fa = "accounts";
function gm() {
  const e = globalThis.crypto;
  return e?.randomUUID ? "acc-" + e.randomUUID() : "acc-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}
function Ni(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 40);
}
function wm(e) {
  if (!e || typeof e != "object") return null;
  const t = e, r = Ni(String(t.name || ""));
  return !r || typeof t.id != "string" || !t.id ? null : {
    id: t.id,
    name: r,
    createdAt: Number(t.createdAt) || Date.now(),
    updatedAt: Number(t.updatedAt) || Number(t.createdAt) || Date.now(),
    avatar: typeof t.avatar == "string" && /^data:image\//i.test(t.avatar) ? t.avatar : void 0
  };
}
var _m = class {
  storage;
  accounts = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.accounts = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(fa);
      this.accounts = e.map(wm).filter((t) => !!t);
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
    const t = Ni(e).toLowerCase();
    return t && this.accounts.find((r) => r.name.toLowerCase() === t) || null;
  }
  async persist(e) {
    if (!this.storage?.storePut) throw new Error("Account storage is not available.");
    await this.storage.storePut(fa, e);
    const t = this.accounts.findIndex((r) => r.id === e.id);
    return t >= 0 ? this.accounts[t] = e : this.accounts.push(e), e;
  }
  async create(e) {
    const t = Ni(e);
    if (!t) throw new Error("Enter a user name first.");
    const r = this.findByName(t);
    if (r) return r;
    const n = Date.now();
    return this.persist({
      id: gm(),
      name: t,
      createdAt: n,
      updatedAt: n
    });
  }
  async ensure(e) {
    const t = Ni(e);
    if (!t) throw new Error("Enter a user name first.");
    return this.findByName(t) || this.create(t);
  }
  async rename(e, t) {
    const r = this.get(e), n = Ni(t);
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
    this.storage?.storeDelete && await this.storage.storeDelete(fa, e), this.accounts = this.accounts.filter((t) => t.id !== e);
  }
};
function bm(e) {
  return new Promise((t, r) => {
    const n = new FileReader();
    n.onload = () => t(String(n.result || "")), n.onerror = () => r(n.error || /* @__PURE__ */ new Error("Could not read the picture.")), n.readAsDataURL(e);
  });
}
async function ym(e) {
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
function da(e, t, r) {
  return new Promise((n) => e.toBlob((i) => n(i), t, r));
}
async function km(e, t = {}) {
  const r = Math.max(32, Math.min(512, Math.round(t.size || 256))), n = t.maxBytes || 12582912;
  if (!e || !e.size) throw new Error("Choose a picture file first.");
  if (e.type && !/^image\//i.test(e.type)) throw new Error("Choose an image file (PNG, JPEG, WebP, GIF or SVG).");
  if (e.size > n) throw new Error(`The picture is larger than ${Math.round(n / 1048576)} MB. Choose a smaller image.`);
  const i = await ym(e);
  try {
    if (!i.width || !i.height) throw new Error("The picture has no visible size.");
    const s = document.createElement("canvas");
    s.width = r, s.height = r;
    const o = s.getContext("2d");
    if (!o) throw new Error("This browser cannot resize pictures.");
    const a = Math.min(i.width, i.height), l = Math.max(0, Math.floor((i.width - a) / 2)), c = Math.max(0, Math.floor((i.height - a) / 2));
    o.imageSmoothingEnabled = !0, o.imageSmoothingQuality = "high", o.drawImage(i.image, l, c, a, a, 0, 0, r, r);
    let u = await da(s, "image/webp", 0.86), d = "image/webp";
    if (u || (o.globalCompositeOperation = "destination-over", o.fillStyle = "#ffffff", o.fillRect(0, 0, r, r), u = await da(s, "image/jpeg", 0.86), d = "image/jpeg"), !u) throw new Error("The picture could not be saved.");
    if (u.size > 524288 && (u = await da(s, d === "image/webp" ? "image/webp" : "image/jpeg", 0.65), !u))
      throw new Error("The picture could not be saved.");
    const h = await bm(u);
    return {
      blob: u,
      dataUrl: h,
      width: r,
      height: r,
      bytes: u.size,
      mime: u.type || d
    };
  } finally {
    i.close();
  }
}
function ji(e) {
  return (String(e || "").replace(/\s+/g, " ").trim().charAt(0) || "H").toUpperCase();
}
var G = class extends Error {
  code;
  details;
  constructor(e, t, r) {
    super(t), this.name = "HmngError", this.code = e, this.details = r;
  }
};
function Sm(e) {
  return !!(e && typeof e == "object" && e.name === "HmngError");
}
function Bf(e) {
  return e instanceof Error ? e.message : String(e);
}
function Ua(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, n]) => t.indexOf(+r) === -1).map(([r, n]) => n);
}
function Uc(e, t = "|") {
  return e.map((r) => Vf(r)).join(t);
}
function Wa(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
var xm = class {
  constructor(e) {
    this._getter = e, this._value = void 0;
  }
  get value() {
    const e = this._getter;
    return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
  }
};
function Ll(e) {
  return new xm(e);
}
function Am(e) {
  return e == null;
}
function Rl(e) {
  const t = e.startsWith("^") ? 1 : 0, r = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, r);
}
function Em(e, t) {
  const r = e / t, n = Math.round(r), i = 4 * Number.EPSILON * Math.max(Math.abs(r), 1);
  return Math.abs(r - n) < i ? 0 : r - n;
}
function An(e, t, r) {
  Object.defineProperty(e, t, {
    value: r,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function Zf(e) {
  const t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function Xr(e) {
  return Zf(e._zod.def) ?? e._zod.def.shape;
}
function Uf(e, t, r) {
  Object.defineProperty(e, t, {
    get() {
      const n = r();
      return An(this, t, n), n;
    },
    enumerable: !0,
    configurable: !0
  });
}
function Wf(e, t, r) {
  t in e ? An(e, t, r) : e[t] = r;
}
function Kn(e, t, r, n) {
  const i = Xr(t);
  for (const s of r) {
    const o = Object.getOwnPropertyDescriptor(i, s);
    o.enumerable && (o.get ? Uf(e, s, () => {
      const a = t._zod.def.shape[s];
      return n ? n(a, s) : a;
    }) : Wf(e, s, n ? n(o.value, s) : o.value));
  }
}
function Tm(e, t) {
  for (const r of Reflect.ownKeys(t)) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.enumerable && (n.get ? Uf(e, r, () => t[r]) : Wf(e, r, n.value));
  }
}
function Zt(...e) {
  const t = {};
  for (const r of e) {
    const n = Object.getOwnPropertyDescriptors(r);
    Object.assign(t, n);
  }
  return Object.defineProperties({}, t);
}
function Im(e) {
  return JSON.stringify(e);
}
function Om(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var Gf = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function Ks(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
var Pm = /* @__PURE__ */ Ll(() => {
  if (gr.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
  try {
    return new Function(""), !0;
  } catch {
    return !1;
  }
});
function ui(e) {
  if (Ks(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  const r = t.prototype;
  return !(Ks(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
function qf(e) {
  return ui(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var Mm = /* @__PURE__ */ new Set([
  "string",
  "number",
  "symbol"
]);
function fi(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function En(e, t, r) {
  const n = new e._zod.constr(t ?? e._zod.def);
  return (!t || r?.parent) && (n._zod.parent = e), n;
}
function le(e) {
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
function Vf(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function Nm(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var Jf = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, zm = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function $m(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const i = {};
  return Kn(i, e, bo(e, t)), En(e, Zt(r, {
    shape: i,
    checks: []
  }));
}
function bo(e, t) {
  const r = Xr(e), n = [];
  for (const i of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(r, i)?.enumerable) throw new Error(`Unrecognized key: "${String(i)}"`);
    t[i] && n.push(i);
  }
  return n;
}
function Cm(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
  const i = new Set(bo(e, t)), s = {};
  return Kn(s, e, Reflect.ownKeys(Xr(e)).filter((o) => !i.has(o))), En(e, Zt(r, {
    shape: s,
    checks: []
  }));
}
function Dm(e, t) {
  if (!ui(t)) throw new Error("Invalid input to extend: expected a plain object");
  const r = e._zod.def.checks;
  if (r && r.length > 0) {
    const n = Xr(e);
    for (const i of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, i) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return En(e, Zt(e._zod.def, { shape: Kf(e, t) }));
}
function Kf(e, t) {
  const r = {};
  return Kn(r, e, Reflect.ownKeys(Xr(e))), Tm(r, t), r;
}
function Lm(e, t) {
  if (!ui(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
  return En(e, Zt(e._zod.def, { shape: Kf(e, t) }));
}
function Rm(e, t) {
  if (!t?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const r = {};
  return Kn(r, e, Reflect.ownKeys(Xr(e))), Kn(r, t, Reflect.ownKeys(Xr(t))), En(e, Zt(e._zod.def, {
    shape: r,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  }));
}
function Wc(e, t, r, n = "partial") {
  const i = t._zod.def.checks;
  if (i && i.length > 0) throw new Error(`.${n}() cannot be used on object schemas containing refinements`);
  const s = r ? new Set(bo(t, r)) : void 0, o = {};
  return Kn(o, t, Reflect.ownKeys(Xr(t)), e && ((a, l) => s && !s.has(l) ? a : new e({
    type: "optional",
    innerType: a
  }))), En(t, Zt(t._zod.def, {
    shape: o,
    checks: []
  }));
}
function Fm(e, t, r) {
  const n = r ? new Set(bo(t, r)) : void 0, i = {};
  return Kn(i, t, Reflect.ownKeys(Xr(t)), (s, o) => n && !n.has(o) ? s : new e({
    type: "nonoptional",
    innerType: s
  })), En(t, Zt(t._zod.def, { shape: i }));
}
function Gr(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue !== !0) return !0;
  return !1;
}
function Hm(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue === !1) return !0;
  return !1;
}
function ri(e, t) {
  return t.map((r) => {
    var n;
    return (n = r).path ?? (n.path = []), r.path.unshift(e), r;
  });
}
function Ii(e) {
  return typeof e == "string" ? e : e?.message;
}
function Gc(e) {
  const t = [];
  for (const r of e ?? []) {
    const n = r._zod.def;
    if (!/_(length|size)$|_equals$/.test(n.check)) break;
    const i = n.maximum ?? n.length ?? n.size;
    i >= 0 && t.push([i, r]);
  }
  return t;
}
function Ga(e, t, r) {
  var n;
  for (let i = t; i < e.length; i++) (n = e[i]).schema ?? (n.schema = r);
}
function yn(e, t, r) {
  var n;
  const i = e.inst?._zod?.traits;
  i?.has("$ZodType") && (i.has("$ZodCheck") ? (n = e).schema ?? (n.schema = e.inst) : e.schema = e.inst);
  const s = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, o = e.message ? e.message : Ii(e.inst?._zod.def?.error?.(e)) ?? Ii(s?.(e)) ?? Ii(t?.error?.(e)) ?? Ii(r.customError?.(e)) ?? Ii(r.localeError?.(e)) ?? "Invalid input", a = {};
  for (const l of Object.keys(e))
    l === "inst" || l === "schema" || l === "continue" || l === "input" || l === "__proto__" || (a[l] = e[l]);
  return a.path ?? (a.path = []), a.message = o, t?.reportInput && (a.input = e.input), a;
}
var jm = /[\uD800-\uDBFF]/;
function Fl(e) {
  const t = e.length;
  if (!jm.test(e)) return t;
  let r = t;
  for (let n = 0; n < t - 1; n++) (e.charCodeAt(n) & 64512) === 55296 && (e.charCodeAt(n + 1) & 64512) === 56320 && (r--, n++);
  return r;
}
function Hl(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Bm(e) {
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
function rs(...e) {
  const [t, r, n] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: r,
    inst: n
  } : { ...t };
}
function Zm(e, t) {
  for (const r in t) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.get ? Object.defineProperty(e, r, {
      ...n,
      enumerable: !1
    }) : Um(e, r, n.value);
  }
}
function kn(e, t, r, n = !0) {
  return Object.defineProperty(e, t, {
    configurable: !0,
    writable: !0,
    enumerable: n,
    value: r
  }), r;
}
function Yf(e, t, r) {
  return kn(e, t, r, !1);
}
// @__NO_SIDE_EFFECTS__
function Xf(e, t) {
  for (const r in e) {
    const n = e[r];
    Object.defineProperty(t, r, {
      configurable: !0,
      enumerable: !0,
      get() {
        return kn(this, r, n(this));
      },
      set(i) {
        kn(this, r, i);
      }
    });
  }
  return t;
}
function Um(e, t, r) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? r : kn(this, t, r.bind(this));
    },
    set(n) {
      kn(this, t, n);
    }
  });
}
function Wm(e, t) {
  const r = Object.getPrototypeOf(e);
  return t in r ? void 0 : r;
}
var ha, an = !1, Gm = {
  configurable: !0,
  get() {
    an = !0;
  }
};
function Le(e, t, r) {
  const n = Object.getPrototypeOf(e._zod);
  if (t in n && ha !== e._zod) {
    ha = void 0;
    return;
  }
  ha = e._zod, Object.defineProperty(n, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, Gm);
      const i = an;
      an = !1;
      try {
        const s = r(this);
        return an ? delete this[t] : Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          value: s
        }), an = an || i, s;
      } catch (s) {
        throw delete this[t], an = an || i, s;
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
function qm(e, t, r, n) {
  const i = Wm(e, t);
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
var Vm = "~constantCatch";
function Jm(e) {
  const t = () => e;
  return t[Vm] = !0, t;
}
var qc, pa = {
  value: void 0,
  enumerable: !1
}, Vc = "captureStackTrace" in Error ? Error : null;
function Km(e) {
  const t = Vc;
  if (t) {
    const r = t.stackTraceLimit;
    if (typeof r == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return Vc = null, new e();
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
function L(e, t, r, n) {
  function i(d) {
    this.def = d, this.constr = u, this.traits = /* @__PURE__ */ new Set();
  }
  i.prototype = {};
  const s = r, o = s && /* @__PURE__ */ new WeakSet();
  function a(d, h) {
    if (d._zod) {
      if (d._zod.traits.has(e)) return;
    } else {
      pa.value = new i(h);
      try {
        Object.defineProperty(d, "_zod", pa);
      } finally {
        pa.value = void 0;
      }
    }
    if (d._zod.traits.add(e), t(d, h), o) {
      const v = Object.getPrototypeOf(d), p = d._zod.constr.prototype;
      let g = v;
      for (; g && g !== p; ) g = Object.getPrototypeOf(g);
      const w = g ?? v;
      o.has(w) || (o.add(w), Zm(w, s));
    }
    const m = u.prototype;
    for (const v in m)
      Object.prototype.hasOwnProperty.call(m, v) && (v in d || (d[v] = m[v].bind(d)));
  }
  const l = n?.Parent ?? Object;
  class c extends l {
  }
  Object.defineProperty(c, "name", { value: e });
  function u(d) {
    const h = n?.Parent ? Km(c) : this;
    a(h, d);
    const m = h._zod.deferred;
    if (m) {
      for (const p of m) p();
      h._zod.deferred = void 0;
    }
    const v = globalThis.__zod_globalConfig?.postProcessor;
    return v && v(h), h;
  }
  return Object.defineProperty(u, "init", { value: a }), Object.defineProperty(u, Symbol.hasInstance, { value: (d) => n?.Parent && d instanceof n.Parent ? !0 : d?._zod?.traits?.has(e) }), Object.defineProperty(u, "name", { value: e }), u;
}
var Wn = class extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}, Qf = class extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
  }
};
(qc = globalThis).__zod_globalConfig ?? (qc.__zod_globalConfig = {});
var gr = globalThis.__zod_globalConfig;
function Dr(e) {
  return e && Object.assign(gr, e), gr;
}
function Ym() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, Wa, 2)), e.message;
}
function Xm(e) {
  this._zod.message = e;
}
var Qm = {
  get: Ym,
  set: Xm,
  enumerable: !0,
  configurable: !0
}, va = {
  value: void 0,
  enumerable: !1
}, Jc = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), eg = (e, t) => {
  e.name = "$ZodError", va.value = t, Object.defineProperty(e, "issues", va), va.value = void 0, Object.defineProperty(e, "message", Qm);
  const r = Object.getPrototypeOf(e);
  Jc.has(r) || (Jc.add(r), Object.defineProperty(r, "toString", {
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
}, tg = /* @__PURE__ */ L("$ZodError", eg);
function rg(e, t, r) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
    value: r(),
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[t] = r()), e[t];
}
function ng(e, t = (r) => r.message) {
  const r = {}, n = [];
  for (const i of e.issues) i.path.length > 0 ? rg(r, i.path[0], () => []).push(t(i)) : n.push(t(i));
  return {
    formErrors: n,
    fieldErrors: r
  };
}
function ig(e, t = (r) => r.message) {
  const r = { _errors: [] }, n = (i, s = []) => {
    for (const o of i.issues) if (o.code === "invalid_union" && o.errors.length) o.errors.map((a) => n({ issues: a }, [...s, ...o.path]));
    else if (o.code === "invalid_key") n({ issues: o.issues }, [...s, ...o.path]);
    else if (o.code === "invalid_element") n({ issues: o.issues }, [...s, ...o.path]);
    else {
      const a = [...s, ...o.path];
      if (a.length === 0) r._errors.push(t(o));
      else {
        let l = r, c = 0;
        for (; c < a.length; ) {
          const u = a[c], d = c === a.length - 1;
          if (u === "_errors") {
            d && l._errors.push(t(o)), c++;
            continue;
          }
          Object.prototype.hasOwnProperty.call(l, u) || Object.defineProperty(l, u, {
            value: { _errors: [] },
            enumerable: !0,
            writable: !0,
            configurable: !0
          });
          const h = l[u];
          d && h._errors.push(t(o)), l = h, c++;
        }
      }
    }
  };
  return n(e), r;
}
function yo(e, t) {
  return {
    callee: t?.callee ?? e,
    Err: t?.Err
  };
}
var jl = (e) => {
  const t = (r, n, i, s) => {
    const o = i ? {
      ...i,
      async: !1
    } : { async: !1 }, a = r._zod.run({
      value: n,
      issues: []
    }, o);
    if (a instanceof Promise) throw new Wn();
    if (a.issues.length) {
      const l = new (s?.Err ?? e)(a.issues.map((c) => yn(c, o, Dr())));
      throw Gf(l, s?.callee ?? t), l;
    }
    return a.value;
  };
  return t;
}, Bl = (e) => {
  const t = async (r, n, i, s) => {
    const o = i ? {
      ...i,
      async: !0
    } : { async: !0 };
    let a = r._zod.run({
      value: n,
      issues: []
    }, o);
    if (a instanceof Promise && (a = await a), a.issues.length) {
      const l = new (s?.Err ?? e)(a.issues.map((c) => yn(c, o, Dr())));
      throw Gf(l, s?.callee ?? t), l;
    }
    return a.value;
  };
  return t;
}, Zl = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    async: !1
  } : { async: !1 }, s = t._zod.run({
    value: r,
    issues: []
  }, i);
  if (s instanceof Promise) throw new Wn();
  return s.issues.length ? ed(e, s.issues, i) : {
    success: !0,
    data: s.value
  };
};
function ed(e, t, r) {
  let n;
  return {
    success: !1,
    get error() {
      return n || (n = new e(t.map((i) => yn(i, r, Dr()))), t = void 0, r = void 0), n;
    },
    set error(i) {
      n = i, t = void 0, r = void 0;
    }
  };
}
var Ul = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    async: !0
  } : { async: !0 };
  let s = t._zod.run({
    value: r,
    issues: []
  }, i);
  return s instanceof Promise && (s = await s), s.issues.length ? ed(e, s.issues, i) : {
    success: !0,
    data: s.value
  };
}, sg = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), og = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), ag = ((e, t, r) => {
  const n = e._zod.bag.validator;
  if (n !== void 0) {
    if (n(t) !== sg) return !0;
    if (n.definite === !0 && r === void 0) return !1;
  }
  return lg(e, t, r);
});
function lg(e, t, r) {
  const n = r ? {
    ...r,
    async: !1,
    abortEarly: !0
  } : {
    async: !1,
    abortEarly: !0
  }, i = e._zod.bag.fallbackRun;
  let s;
  if (i ? (n[og] = !0, s = i({
    value: t,
    issues: []
  }, n)) : s = e._zod.run({
    value: t,
    issues: []
  }, n), s instanceof Promise) throw new Wn();
  return s.issues.length === 0;
}
var cg = async (e, t, r) => {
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
}, ug = (e) => {
  const t = jl(e), r = (n, i, s, o) => {
    const a = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return t(n, i, a, yo(r, o));
  };
  return r;
}, fg = (e) => {
  const t = jl(e), r = (n, i, s, o) => t(n, i, s, yo(r, o));
  return r;
}, dg = (e) => {
  const t = Bl(e), r = async (n, i, s, o) => {
    const a = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return await t(n, i, a, yo(r, o));
  };
  return r;
}, hg = (e) => {
  const t = Bl(e), r = async (n, i, s, o) => await t(n, i, s, yo(r, o));
  return r;
}, pg = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Zl(e)(t, r, i);
}, vg = (e) => (t, r, n) => Zl(e)(t, r, n), mg = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Ul(e)(t, r, i);
}, gg = (e) => async (t, r, n) => Ul(e)(t, r, n), wg = /^[cC][0-9a-z]{6,}$/, _g = /^[0-9a-z]+$/, bg = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, yg = /^[0-9a-vA-V]{20}$/, kg = /^[A-Za-z0-9]{27}$/, Sg = /^[a-zA-Z0-9_-]{21}$/;
function xg(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var Ag = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Eg = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Kc = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Tg = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Ig = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function Og() {
  return new RegExp(Ig, "u");
}
var Pg = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Mg = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Ng = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, zg = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, $g = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Cg = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, Dg = /^https?$/, Lg = /^\+[1-9]\d{6,14}$/, td = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function Rg(e) {
  return new RegExp(`^${e}$`);
}
var Fg = /* @__PURE__ */ Rg(td);
function qa(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Hg(e) {
  return new RegExp(`^${qa(e)}$`);
}
function jg(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${qa({
    precision: e.precision,
    seconds: !0
  })}(?:${t.join("|")})`, n = e.local ? `${r}|${qa({ precision: e.precision })}` : r;
  return new RegExp(`^${td}T(?:${n})$`);
}
var Bg = /^[\s\S]{0,}$/, Zg = /^-?\d+$/, Wl = /^-?\d+(?:\.\d+)?$/, Ug = /^(?:true|false)$/i, Wg = /^[^A-Z]*$/, Gg = /^[^a-z]*$/, Ct = /* @__PURE__ */ L("$ZodCheck", (e, t) => {
  var r;
  e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
}), Gl = (e) => {
  const t = e.value;
  return !Am(t) && t.length !== void 0;
}, Ys = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, rd = /* @__PURE__ */ L("$ZodCheckLessThan", (e, t) => {
  Ct.init(e, t);
  const r = Ys[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value <= t.value : n.value < t.value) || n.issues.push({
      origin: Ys[typeof n.value] ?? r,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), nd = /* @__PURE__ */ L("$ZodCheckGreaterThan", (e, t) => {
  Ct.init(e, t);
  const r = Ys[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value >= t.value : n.value > t.value) || n.issues.push({
      origin: Ys[typeof n.value] ?? r,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), qg = /* @__PURE__ */ L("$ZodCheckMultipleOf", (e, t) => {
  Ct.init(e, t), e._zod.check = (r) => {
    if (typeof r.value != typeof t.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof r.value == "bigint" ? t.value !== BigInt(0) && r.value % t.value === BigInt(0) : Em(r.value, t.value) === 0) || r.issues.push({
      origin: typeof r.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Vg = /* @__PURE__ */ L("$ZodCheckNumberFormat", (e, t) => {
  Ct.init(e, t), t.format = t.format || "float64";
  const r = t.format?.includes("int"), n = r ? "int" : "number", [i, s] = Jf[t.format];
  e._zod.check = (o) => {
    const a = o.value;
    if (r) {
      if (!Number.isInteger(a)) {
        o.issues.push({
          expected: n,
          format: t.format,
          code: "invalid_type",
          continue: !1,
          input: a,
          inst: e
        });
        return;
      }
      if (!Number.isSafeInteger(a)) {
        a > 0 ? o.issues.push({
          input: a,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: n,
          inclusive: !0,
          continue: !t.abort
        }) : o.issues.push({
          input: a,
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
    a < i && o.issues.push({
      origin: "number",
      input: a,
      code: "too_small",
      minimum: i,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    }), a > s && o.issues.push({
      origin: "number",
      input: a,
      code: "too_big",
      maximum: s,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    });
  };
}), Jg = /* @__PURE__ */ L("$ZodCheckMaxLength", (e, t) => {
  var r;
  Ct.init(e, t), (r = e._zod.def).when ?? (r.when = Gl), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s > t.maximum ? Fl(i) : s) <= t.maximum) return;
    const o = Hl(i);
    n.issues.push({
      origin: o,
      code: "too_big",
      maximum: t.maximum,
      inclusive: !0,
      input: i,
      inst: e,
      continue: !t.abort
    });
  };
}), Kg = /* @__PURE__ */ L("$ZodCheckMinLength", (e, t) => {
  var r;
  Ct.init(e, t), (r = e._zod.def).when ?? (r.when = Gl), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s >= t.minimum && s < t.minimum * 2 ? Fl(i) : s) >= t.minimum) return;
    const o = Hl(i);
    n.issues.push({
      origin: o,
      code: "too_small",
      minimum: t.minimum,
      inclusive: !0,
      input: i,
      inst: e,
      continue: !t.abort
    });
  };
}), Yg = /* @__PURE__ */ L("$ZodCheckLengthEquals", (e, t) => {
  var r;
  Ct.init(e, t), (r = e._zod.def).when ?? (r.when = Gl), e._zod.check = (n) => {
    const i = n.value, s = i.length, o = typeof i == "string" && s >= t.length && s <= t.length * 2 ? Fl(i) : s;
    if (o === t.length) return;
    const a = Hl(i), l = o > t.length;
    n.issues.push({
      origin: a,
      ...l ? {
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
}), ko = /* @__PURE__ */ L("$ZodCheckStringFormat", (e, t) => {
  var r, n;
  Ct.init(e, t), t.pattern ? (r = e._zod).check ?? (r.check = (i) => {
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
}), Xg = /* @__PURE__ */ L("$ZodCheckRegex", (e, t) => {
  ko.init(e, t), e._zod.check = (r) => {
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
}), Qg = /* @__PURE__ */ L("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = Wg), ko.init(e, t);
}), ew = /* @__PURE__ */ L("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = Gg), ko.init(e, t);
}), tw = /* @__PURE__ */ L("$ZodCheckIncludes", (e, t) => {
  Ct.init(e, t);
  const r = fi(t.includes);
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
}), rw = /* @__PURE__ */ L("$ZodCheckStartsWith", (e, t) => {
  Ct.init(e, t);
  const r = new RegExp(`^${fi(t.prefix)}.*`);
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
}), nw = /* @__PURE__ */ L("$ZodCheckEndsWith", (e, t) => {
  Ct.init(e, t);
  const r = new RegExp(`.*${fi(t.suffix)}$`);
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
}), iw = /* @__PURE__ */ L("$ZodCheckOverwrite", (e, t) => {
  Ct.init(e, t), e._zod.check = (r) => {
    r.value = t.tx(r.value);
  };
}), sw = class {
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
}, ow = {
  major: 4,
  minor: 6,
  patch: 7
}, et = /* @__PURE__ */ L("$ZodType", (e, t) => {
  var r;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = ow;
  const n = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...n ?? []] : n?.length ? [...n] : [];
  for (const s of i) for (const o of s._zod.onattach) o(e);
  if (i.length === 0)
    (r = e._zod).deferred ?? (r.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const s = (a, l, c) => {
      if (a.memo) return a;
      let u = Gr(a), d;
      for (const h of l) {
        if (h._zod.def.when) {
          if (Hm(a) || !h._zod.def.when(a)) continue;
        } else if (u) continue;
        const m = a.issues.length, v = h._zod.check(a);
        if (v instanceof Promise && c?.async === !1) throw new Wn();
        if (d || v instanceof Promise) d = (d ?? Promise.resolve()).then(async () => {
          await v, a.issues.length !== m && (Ga(a.issues, m, e), u || (u = Gr(a, m)));
        });
        else {
          if (a.issues.length === m) continue;
          Ga(a.issues, m, e), u || (u = Gr(a, m));
        }
      }
      return d ? d.then(() => a) : a;
    }, o = (a, l, c) => {
      if (Gr(a))
        return a.aborted = !0, a;
      const u = s(l, i, c);
      if (u instanceof Promise) {
        if (c.async === !1) throw new Wn();
        return u.then((d) => e._zod.parse(d, c));
      }
      return e._zod.parse(u, c);
    };
    e._zod.run = (a, l) => {
      if (l.skipChecks) return e._zod.parse(a, l);
      if (l.direction === "backward") {
        const u = e._zod.parse({
          value: a.value,
          issues: []
        }, {
          ...l,
          skipChecks: !0
        });
        return u instanceof Promise ? u.then((d) => o(d, a, l)) : o(u, a, l);
      }
      const c = e._zod.parse(a, l);
      if (c instanceof Promise) {
        if (l.async === !1) throw new Wn();
        return c.then((u) => s(u, i, l));
      }
      return s(c, i, l);
    };
  }
}, {
  get "~standard"() {
    return Yf(this, "~standard", sd(this));
  },
  set "~standard"(e) {
    kn(this, "~standard", e);
  }
}), id = (e, t) => e.issues.length ? { issues: e.issues.map((r) => yn(r, t, Dr())) } : { value: e.value };
async function aw(e, t) {
  const r = { async: !0 };
  return id(await e._zod.run({
    value: t,
    issues: []
  }, r), r);
}
function sd(e) {
  return {
    validate: (t) => {
      const r = { async: !1 };
      try {
        const n = e._zod.run({
          value: t,
          issues: []
        }, r);
        if (!(n instanceof Promise)) return id(n, r);
      } catch {
      }
      return aw(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
var ql = /* @__PURE__ */ L("$ZodString", (e, t) => {
  et.init(e, t), e._zod.pattern = t.pattern ?? Bg, e._zod.parse = (r, n) => {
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
}), Ke = /* @__PURE__ */ L("$ZodStringFormat", (e, t) => {
  ko.init(e, t), ql.init(e, t);
}), lw = /* @__PURE__ */ L("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = Eg), Ke.init(e, t);
}), cw = /* @__PURE__ */ L("$ZodUUID", (e, t) => {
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
    t.pattern ?? (t.pattern = Kc(r));
  } else t.pattern ?? (t.pattern = Kc());
  Ke.init(e, t);
}), uw = /* @__PURE__ */ L("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = Tg), Ke.init(e, t);
});
function od(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function fw(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? od(e) || 2 : dw(e, t);
}
function dw(e, t) {
  if (!t.normalize && t.protocol?.source === Dg.source && !/^https?:\/\//i.test(e)) return 1;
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
var hw = /[\t\n\r]/g;
function Yc(e) {
  return e.replace(hw, "");
}
function pw(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function vw(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var mw = /* @__PURE__ */ L("$ZodURL", (e, t) => {
  Ke.init(e, t), e._zod.check = (r) => {
    try {
      const n = r.value.trim(), i = fw(n, t);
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
        r.value = Yc(n);
        return;
      }
      t.hostname && !pw(i, t.hostname) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !vw(i, t.protocol) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), r.value = t.normalize ? i.href : Yc(n);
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
}), gw = /* @__PURE__ */ L("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = Og()), Ke.init(e, t);
}), ww = /* @__PURE__ */ L("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? Sg : xg(t.length)), Ke.init(e, t);
}), _w = /* @__PURE__ */ L("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = wg), Ke.init(e, t);
}), bw = /* @__PURE__ */ L("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = _g), Ke.init(e, t);
}), yw = /* @__PURE__ */ L("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = bg), Ke.init(e, t);
}), kw = /* @__PURE__ */ L("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = yg), Ke.init(e, t);
}), Sw = /* @__PURE__ */ L("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = kg), Ke.init(e, t);
}), xw = /* @__PURE__ */ L("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = jg(t)), Ke.init(e, t);
}), Aw = /* @__PURE__ */ L("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Fg), Ke.init(e, t);
}), Ew = /* @__PURE__ */ L("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = Hg(t)), Ke.init(e, t);
}), Tw = /* @__PURE__ */ L("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = Ag), Ke.init(e, t);
}), Iw = /* @__PURE__ */ L("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Pg), Ke.init(e, t);
}), Ow = /^[0-9a-fA-F:.]+$/;
function ad(e) {
  return Ow.test(e) ? od(`http://[${e}]`) : !1;
}
var Pw = /* @__PURE__ */ L("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = Mg), Ke.init(e, t), e._zod.check = (r) => {
    ad(r.value) || r.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Mw = /* @__PURE__ */ L("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = Ng), Ke.init(e, t);
});
function Nw(e) {
  const t = e.split("/");
  if (t.length !== 2) return !1;
  const [r, n] = t;
  if (!n) return !1;
  const i = Number(n);
  return `${i}` !== n || i < 0 || i > 128 ? !1 : ad(r);
}
var zw = /* @__PURE__ */ L("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = zg), Ke.init(e, t), e._zod.check = (r) => {
    Nw(r.value) || r.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function ld(e) {
  if (e === "") return !0;
  if (/\s/.test(e) || e.length % 4 !== 0) return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
var cd = /^[0-9a-zA-Z+/]*={0,2}$/, $w = /* @__PURE__ */ L("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = cd), Ke.init(e, t), e._zod.check = (r) => {
    ld(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Vl = /^[A-Za-z0-9_-]*$/;
function Cw(e) {
  if (!Vl.test(e)) return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/");
  return ld(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var Dw = /* @__PURE__ */ L("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = Vl), Ke.init(e, t), e._zod.check = (r) => {
    Cw(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Lw = /* @__PURE__ */ L("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = Lg), Ke.init(e, t);
});
function Rw(e, t = null) {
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
var Fw = /* @__PURE__ */ L("$ZodJWT", (e, t) => {
  Ke.init(e, t), e._zod.check = (r) => {
    Rw(r.value, t.alg) || r.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), ud = /* @__PURE__ */ L("$ZodNumber", (e, t) => {
  et.init(e, t), e._zod.pattern = Wl, e._zod.parse = (r, n) => {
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
}), Hw = /* @__PURE__ */ L("$ZodNumberFormat", (e, t) => {
  Vg.init(e, t), ud.init(e, t);
}), jw = /* @__PURE__ */ L("$ZodBoolean", (e, t) => {
  et.init(e, t), e._zod.pattern = Ug, e._zod.parse = (r, n) => {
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
}), Bw = /* @__PURE__ */ L("$ZodUnknown", (e, t) => {
  et.init(e, t), e._zod.parse = (r) => r;
}), Zw = /* @__PURE__ */ L("$ZodNever", (e, t) => {
  et.init(e, t), e._zod.parse = (r, n) => (r.issues.push({
    expected: "never",
    code: "invalid_type",
    input: r.value,
    inst: e
  }), r);
});
function Uw(e, t) {
  const r = Gc(e._zod.def.checks);
  if (!r.length) return;
  const n = Math.min(...r.map((s) => s[0])), i = e._zod.parse;
  e._zod.parse = (s, o) => {
    const a = t(s.value);
    if (a > n && !o?.skipChecks && o?.direction !== "backward") {
      for (const [l, c] of Gc(e._zod.def.checks)) if (a > l && c._zod.def.when(s)) {
        const u = s.issues.length;
        return c._zod.check(s), s.issues[u].continue = !1, Ga(s.issues, u, e), s;
      }
    }
    return i(s, o);
  };
}
var Ww = (e) => Array.isArray(e) ? e.length : -1;
function Xc(e, t, r) {
  e.issues.length && t.issues.push(...ri(r, e.issues)), t.value[r] = e.value;
}
var Gw = /* @__PURE__ */ L("$ZodArray", (e, t) => {
  et.init(e, t);
  const r = gr.memoizer;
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
    const o = [], a = i?.abortEarly;
    for (let l = 0; l < s.length; l++) {
      const c = s[l], u = t.element._zod.run({
        value: c,
        issues: []
      }, i);
      if (u instanceof Promise) o.push(u.then((d) => Xc(d, n, l)));
      else if (Xc(u, n, l), a && u.issues.length !== 0 && Gr(u)) break;
    }
    return o.length ? Promise.all(o).then(() => n) : n;
  }, Uw(e, Ww);
});
function Xs(e, t, r, n, i, s) {
  const o = r in n, a = s === "optional";
  if (!(!o && a && i === "optional")) {
    if (e.issues.length) {
      if (i !== void 0 && a && !o) return;
      t.issues.push(...ri(r, e.issues));
    }
    if (!o && i === void 0) {
      e.issues.length || t.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [r]
      });
      return;
    }
    e.value === void 0 ? (o || i === "defaulted" && !a) && (t.value[r] = void 0) : t.value[r] = e.value;
  }
}
var qw = [];
function fd(e) {
  const t = Object.keys(e.shape), r = Object.getOwnPropertySymbols(e.shape), n = r.length ? r : qw, i = n.length ? [...t, ...n] : t;
  for (const o of i) if (!e.shape?.[o]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(o)}": expected a Zod schema`);
  const s = Nm(e.shape);
  return {
    ...e,
    allKeys: i,
    symbolKeys: n,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(s)
  };
}
function dd(e, t, r, n, i, s, o) {
  const a = [], l = i.keySet, c = i.catchall._zod, u = c.def.type, d = c.optin, h = c.optout;
  let m = 0;
  for (const v in t) {
    if (o && r.issues.length !== m) {
      if (Gr(r, m)) break;
      m = r.issues.length;
    }
    if (l.has(v)) continue;
    if (v === "__proto__") {
      u === "never" && a.push(v);
      continue;
    }
    if (u === "never") {
      a.push(v);
      continue;
    }
    const p = c.run({
      value: t[v],
      issues: []
    }, n);
    p instanceof Promise ? e.push(p.then((g) => Xs(g, r, v, t, d, h))) : Xs(p, r, v, t, d, h);
  }
  return a.length && r.issues.push({
    code: "unrecognized_keys",
    keys: a,
    input: t,
    inst: s,
    continue: !0
  }), e.length ? Promise.all(e).then(() => r) : r;
}
var Vw = /* @__PURE__ */ L("$ZodObject", (e, t) => {
  et.init(e, t);
  const r = Object.getOwnPropertyDescriptor(t, "shape"), n = r?.get ? r.get.raw : t.shape ?? {};
  if (n) {
    const c = () => {
      const u = { ...n };
      return Object.defineProperty(t, "shape", { value: u }), c.raw = u, u;
    };
    c.raw = n, Object.defineProperty(t, "shape", { get: c });
  }
  const i = Ll(() => fd(t));
  Le(e, "propValues", (c) => {
    const u = c.def.shape, d = {};
    for (const h in u) {
      const m = u[h]._zod;
      if (m.values) {
        Object.prototype.hasOwnProperty.call(d, h) || An(d, h, /* @__PURE__ */ new Set());
        for (const v of m.values) d[h].add(v);
        m.optin !== void 0 && d[h].add(void 0);
      }
    }
    return d;
  });
  const s = Ks, o = t.catchall;
  let a;
  const l = gr.memoizer;
  l?.attach(e), e._zod.parse = (c, u) => {
    a ?? (a = i.value);
    const d = c.value;
    if (!s(d))
      return c.issues.push({
        expected: "object",
        code: "invalid_type",
        input: d,
        inst: e
      }), c;
    c.value = l ? l.alloc(e, c, {}, u) : {};
    const h = [], m = a.shape, v = u?.abortEarly;
    let p = c.issues.length;
    for (const g of a.allKeys) {
      if (v && c.issues.length !== p) {
        if (Gr(c, p)) break;
        p = c.issues.length;
      }
      if (g === "__proto__") continue;
      const w = m[g], b = w._zod.optin, y = w._zod.optout, x = w._zod.run({
        value: d[g],
        issues: []
      }, u);
      x instanceof Promise ? h.push(x.then((k) => Xs(k, c, g, d, b, y))) : Xs(x, c, g, d, b, y);
    }
    return o ? dd(h, d, c, u, i.value, e, v === !0) : h.length ? Promise.all(h).then(() => c) : c;
  };
}), Jw = /* @__PURE__ */ L("$ZodObjectJIT", (e, t) => {
  Vw.init(e, t);
  const r = e._zod.parse, n = Ll(() => fd(t)), i = gr.memoizer, s = (m) => {
    const v = n.value, p = v.symbolKeys, g = new sw(["payload", "ctx"], {
      shape: m,
      inst: e,
      memo: i,
      syms: p
    }), w = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`, b = (k, T) => `
          let ${k}_ab = false;
          for (let i = 0; i < ${k}.issues.length; i++) {
            const iss = ${k}.issues[i];
            iss.path = iss.path ? [${T}, ...iss.path] : [${T}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${k}_ab = true;
          }
          if (${k}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    g.write("const input = payload.value;");
    const y = /* @__PURE__ */ Object.create(null);
    let x = 0;
    for (const k of v.allKeys) y[k] = `key_${x++}`;
    g.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const k of v.allKeys) {
      if (k === "__proto__") continue;
      const T = y[k], P = typeof k == "symbol" ? `syms[${p.indexOf(k)}]` : Im(k), H = `${P} in input`, $ = m[k], D = $?._zod?.optin, B = D !== void 0, Q = $?._zod?.optout === "optional";
      if (g.write(`const ${T} = ${w(P)};`), B && Q) {
        const J = D === "optional" ? `${T}_present` : `${T}.value !== undefined || ${T}_present`;
        g.write(`
        const ${T}_present = ${H};
        if (!${T}.issues.length || ${T}_present) {
          if (${T}.issues.length) {${b(T, P)}
          }

          if (${J}) {
            newResult[${P}] = ${T}.value;
          }
        }

      `);
      } else B ? (g.write(`
        if (${T}.issues.length) {${b(T, P)}
        }
      `), D === "defaulted" ? g.write(`newResult[${P}] = ${T}.value;`) : g.write(`
        if (${T}.value !== undefined || ${H}) {
          newResult[${P}] = ${T}.value;
        }
      `)) : g.write(`
        const ${T}_present = ${H};
        if (${T}.issues.length) {${b(T, P)}
        }
        if (!${T}_present && !${T}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${P}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${T}_present) {
          newResult[${P}] = ${T}.value;
        }

      `);
    }
    return g.write("payload.value = newResult;"), g.write("return payload;"), g.compile();
  };
  let o;
  const a = Ks, l = !gr.jitless, u = l && Pm.value, d = t.catchall;
  let h;
  e._zod.parse = (m, v) => {
    h ?? (h = n.value);
    const p = m.value;
    return a(p) ? l && u && v?.async === !1 && v.jitless !== !0 ? (o || (o = s(t.shape)), m = o(m, v), d ? dd([], p, m, v, h, e, v?.abortEarly === !0) : m) : r(m, v) : (m.issues.push({
      expected: "object",
      code: "invalid_type",
      input: p,
      inst: e
    }), m);
  };
});
function Qc(e, t, r, n) {
  for (const s of e) if (s.issues.length === 0)
    return t.value = s.value, t;
  const i = e.filter((s) => !Gr(s));
  return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: r,
    errors: e.map((s) => s.issues.map((o) => yn(o, n, Dr())))
  }), t);
}
var Kw = /* @__PURE__ */ L("$ZodUnion", (e, t) => {
  et.init(e, t), Le(e, "optin", (n) => n.def.options.some((i) => i._zod.optin === "defaulted") ? "defaulted" : n.def.options.some((i) => i._zod.optin !== void 0) ? "optional" : void 0), Le(e, "optout", (n) => n.def.options.some((i) => i._zod.optout === "optional") ? "optional" : void 0), Le(e, "values", (n) => {
    if (n.def.options.every((i) => i._zod.values)) return new Set(n.def.options.flatMap((i) => Array.from(i._zod.values)));
  }), Le(e, "pattern", (n) => {
    if (n.def.options.every((i) => i._zod.pattern)) {
      const i = n.def.options.map((s) => s._zod.pattern);
      return new RegExp(`^(${i.map((s) => Rl(s.source)).join("|")})$`);
    }
  });
  const r = t.options.length === 1 ? t.options[0]._zod.run : null;
  e._zod.parse = (n, i) => {
    if (r) return r(n, i);
    let s = !1;
    const o = [];
    for (const a of t.options) {
      const l = a._zod.run({
        value: n.value,
        issues: []
      }, i);
      if (l instanceof Promise)
        o.push(l), s = !0;
      else {
        if (l.issues.length === 0) return l;
        o.push(l);
      }
    }
    return s ? Promise.all(o).then((a) => Qc(a, n, e, i)) : Qc(o, n, e, i);
  };
}), Yw = /* @__PURE__ */ L("$ZodIntersection", (e, t) => {
  et.init(e, t), e._zod.parse = (r, n) => {
    const i = r.value, s = t.left._zod.run({
      value: i,
      issues: []
    }, n), o = t.right._zod.run({
      value: i,
      issues: []
    }, n);
    return s instanceof Promise || o instanceof Promise ? Promise.all([s, o]).then(([a, l]) => eu(r, a, l)) : eu(r, s, o);
  };
});
function Va(e, t) {
  if (e === t) return {
    valid: !0,
    data: e
  };
  if (e instanceof Date && t instanceof Date && +e == +t) return {
    valid: !0,
    data: e
  };
  if (ui(e) && ui(t)) {
    const r = Object.keys(t), n = Object.keys(e).filter((s) => r.indexOf(s) !== -1), i = {
      ...e,
      ...t
    };
    Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
    for (const s of n) {
      if (s === "__proto__") continue;
      const o = Va(e[s], t[s]);
      if (!o.valid) return {
        valid: !1,
        mergeErrorPath: [s, ...o.mergeErrorPath]
      };
      i[s] = o.data;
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
      const i = Va(e[n], t[n]);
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
function eu(e, t, r) {
  const n = /* @__PURE__ */ new Map();
  let i;
  const s = /* @__PURE__ */ new Map(), o = (c, u) => {
    let d;
    if (c.code === "unrecognized_keys" && !c.path?.length)
      i ?? (i = c), d = c.keys;
    else if (c.code === "invalid_key" && c.origin === "record" && c.path?.length === 1) {
      const h = String(c.path[0]);
      s.has(h) || s.set(h, c), d = [h];
    } else return !1;
    for (const h of d)
      n.has(h) || n.set(h, {}), n.get(h)[u] = !0;
    return !0;
  };
  for (const c of t.issues) o(c, "l") || e.issues.push(c);
  for (const c of r.issues) o(c, "r") || e.issues.push(c);
  const a = [...n].filter(([, c]) => c.l && c.r).map(([c]) => c);
  if (a.length) {
    const c = i ? a.filter((u) => i.keys.includes(u)) : [];
    c.length && e.issues.push({
      ...i,
      keys: c
    });
    for (const u of a) !c.includes(u) && s.has(u) && e.issues.push(s.get(u));
  }
  const l = Va(t.value, r.value);
  if (!l.valid) {
    if (Gr(e)) return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(l.mergeErrorPath)}`);
  }
  return e.value = l.data, e;
}
var Xw = /* @__PURE__ */ L("$ZodRecord", (e, t) => {
  et.init(e, t);
  const r = gr.memoizer;
  r?.attach(e), e._zod.parse = (n, i) => {
    const s = n.value;
    if (!ui(s))
      return n.issues.push({
        expected: "record",
        code: "invalid_type",
        input: s,
        inst: e
      }), n;
    const o = [], a = t.keyType._zod.values;
    if (a && !t.partial) {
      n.value = r ? r.alloc(e, n, {}, i) : {};
      const l = /* @__PURE__ */ new Set();
      for (const u of a) if (typeof u == "string" || typeof u == "number" || typeof u == "symbol") {
        if (l.add(typeof u == "number" ? u.toString() : u), u === "__proto__") continue;
        const d = t.keyType._zod.run({
          value: u,
          issues: []
        }, i);
        if (d instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
        if (d.issues.length) {
          n.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: d.issues.map((v) => yn(v, i, Dr())),
            input: u,
            path: [u],
            inst: e
          });
          continue;
        }
        const h = d.value;
        if (h === "__proto__") continue;
        const m = t.valueType._zod.run({
          value: s[u],
          issues: []
        }, i);
        m instanceof Promise ? o.push(m.then((v) => {
          v.issues.length && n.issues.push(...ri(u, v.issues)), n.value[h] = v.value;
        })) : (m.issues.length && n.issues.push(...ri(u, m.issues)), n.value[h] = m.value);
      }
      let c;
      for (const u in s) if (!l.has(u))
        if (t.mode === "loose") {
          if (u === "__proto__") continue;
          n.value[u] = s[u];
        } else
          c = c ?? [], c.push(u);
      c && c.length > 0 && n.issues.push({
        code: "unrecognized_keys",
        input: s,
        inst: e,
        keys: c,
        continue: !0
      });
    } else {
      n.value = r ? r.alloc(e, n, {}, i) : {};
      let l;
      for (const c of Reflect.ownKeys(s)) {
        if (c === "__proto__" || !Object.prototype.propertyIsEnumerable.call(s, c)) continue;
        let u = t.keyType._zod.run({
          value: c,
          issues: []
        }, i);
        if (u instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
        if (typeof c == "string" && Wl.test(c) && u.issues.length) {
          const m = t.keyType._zod.run({
            value: Number(c),
            issues: []
          }, i);
          if (m instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
          m.issues.length === 0 && (u = m);
        }
        if (u.issues.length) {
          t.mode === "loose" ? n.value[c] = s[c] : a ? (l = l ?? [], l.push(c)) : n.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: u.issues.map((m) => yn(m, i, Dr())),
            input: c,
            path: [c],
            inst: e
          });
          continue;
        }
        const d = u.value;
        if (d === "__proto__") continue;
        const h = t.valueType._zod.run({
          value: s[c],
          issues: []
        }, i);
        h instanceof Promise ? o.push(h.then((m) => {
          m.issues.length && n.issues.push(...ri(c, m.issues)), n.value[d] = m.value;
        })) : (h.issues.length && n.issues.push(...ri(c, h.issues)), n.value[d] = h.value);
      }
      l && l.length > 0 && n.issues.push({
        code: "unrecognized_keys",
        input: s,
        inst: e,
        keys: l,
        continue: !0
      });
    }
    return o.length ? Promise.all(o).then(() => n) : n;
  };
}), Qw = /* @__PURE__ */ L("$ZodEnum", (e, t) => {
  et.init(e, t);
  const r = Ua(t.entries), n = new Set(r);
  e._zod.values = n, Le(e, "pattern", (i) => {
    const s = Ua(i.def.entries).filter((o) => Mm.has(typeof o));
    return new RegExp(s.length ? `^(${s.map((o) => fi(o.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (i, s) => {
    const o = i.value;
    return n.has(o) || i.issues.push({
      code: "invalid_value",
      values: r,
      input: o,
      inst: e
    }), i;
  };
}), e_ = /* @__PURE__ */ L("$ZodLiteral", (e, t) => {
  et.init(e, t);
  const r = new Set(t.values);
  e._zod.values = r, Le(e, "pattern", (n) => {
    const i = n.def.values;
    return new RegExp(i.length ? `^(${i.map((s) => typeof s == "string" ? fi(s) : s ? fi(s.toString()) : String(s)).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (n, i) => {
    const s = n.value;
    return r.has(s) || n.issues.push({
      code: "invalid_value",
      values: t.values,
      input: s,
      inst: e
    }), n;
  };
}), t_ = /* @__PURE__ */ L("$ZodTransform", (e, t) => {
  et.init(e, t), e._zod.optin = "optional", gr.memoizer?.guard(e), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new Qf(e.constructor.name);
    const i = t.transform(r.value, r);
    if (n.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((s) => (r.value = s, r));
    if (i instanceof Promise) throw new Wn();
    return r.value = i, r;
  };
});
function tu(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
var hd = /* @__PURE__ */ L("$ZodOptional", (e, t) => {
  et.init(e, t), Le(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", Le(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? /* @__PURE__ */ new Set([...n, void 0]) : void 0;
  }), Le(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Rl(n.source)})?$`) : void 0;
  }), e._zod.parse = (r, n) => {
    if (r.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted") return r;
      const i = t.innerType._zod.run({
        value: r.value,
        issues: []
      }, n);
      return i instanceof Promise ? i.then((s) => tu(r, s)) : tu(r, i);
    }
    return t.innerType._zod.run(r, n);
  };
}), r_ = /* @__PURE__ */ L("$ZodExactOptional", (e, t) => {
  hd.init(e, t), Le(e, "values", (r) => r.def.innerType._zod.values), Le(e, "pattern", (r) => r.def.innerType._zod.pattern), e._zod.parse = (r, n) => t.innerType._zod.run(r, n);
}), n_ = /* @__PURE__ */ L("$ZodNullable", (e, t) => {
  et.init(e, t), Le(e, "optin", (r) => r.def.innerType._zod.optin), Le(e, "optout", (r) => r.def.innerType._zod.optout), Le(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Rl(n.source)}|null)$`) : void 0;
  }), Le(e, "values", (r) => r.def.innerType._zod.values ? /* @__PURE__ */ new Set([...r.def.innerType._zod.values, null]) : void 0), e._zod.parse = (r, n) => r.value === null ? r : t.innerType._zod.run(r, n);
}), i_ = /* @__PURE__ */ L("$ZodDefault", (e, t) => {
  et.init(e, t), e._zod.optin = "defaulted", Le(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    if (r.value === void 0)
      return r.value = t.defaultValue, r;
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => ru(s, t)) : ru(i, t);
  };
});
function ru(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
var s_ = /* @__PURE__ */ L("$ZodPrefault", (e, t) => {
  et.init(e, t), e._zod.optin = "defaulted", Le(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => (n.direction === "backward" || r.value === void 0 && (r.value = t.defaultValue), t.innerType._zod.run(r, n));
}), o_ = /* @__PURE__ */ L("$ZodNonOptional", (e, t) => {
  et.init(e, t), Le(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? new Set([...n].filter((i) => i !== void 0)) : void 0;
  }), e._zod.parse = (r, n) => {
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => nu(s, e)) : nu(i, e);
  };
});
function nu(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function iu(e, t, r, n) {
  return t.issues.length ? (e.value = r.catchValue({
    ...t,
    value: e.value,
    error: { issues: t.issues.map((i) => yn(i, n, Dr())) },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var a_ = /* @__PURE__ */ L("$ZodCatch", (e, t) => {
  et.init(e, t), Le(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), Le(e, "optout", (r) => r.def.innerType._zod.optout), Le(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run({
      value: r.value,
      issues: []
    }, n);
    return i instanceof Promise ? i.then((s) => iu(r, s, t, n)) : iu(r, i, t, n);
  };
}), l_ = /* @__PURE__ */ L("$ZodPipe", (e, t) => {
  et.init(e, t), Le(e, "values", (r) => r.def.in._zod.values), Le(e, "optin", (r) => r.def.in._zod.optin), Le(e, "optout", (r) => r.def.out._zod.optout), Le(e, "propValues", (r) => r.def.in._zod.propValues), e._zod.parse = (r, n) => {
    if (n.direction === "backward") {
      const s = t.out._zod.run(r, n);
      return s instanceof Promise ? s.then((o) => bs(o, t.in, n)) : bs(s, t.in, n);
    }
    const i = t.in._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => bs(s, t.out, n)) : bs(i, t.out, n);
  };
});
function bs(e, t, r) {
  return e.issues.some((n) => n.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
    value: e.value,
    issues: e.issues
  }, r);
}
var c_ = /* @__PURE__ */ L("$ZodReadonly", (e, t) => {
  et.init(e, t), Le(e, "propValues", (r) => r.def.innerType._zod.propValues), Le(e, "values", (r) => r.def.innerType._zod.values), Le(e, "optin", (r) => r.def.innerType?._zod?.optin), Le(e, "optout", (r) => r.def.innerType?._zod?.optout), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then(su) : su(i);
  };
});
function su(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
var u_ = /* @__PURE__ */ L("$ZodCustom", (e, t) => {
  Ct.init(e, t), et.init(e, t), e._zod.parse = (r, n) => r, e._zod.check = (r) => {
    const n = r.value, i = t.fn(n);
    if (i instanceof Promise) return i.then((s) => ou(s, r, n, e));
    ou(i, r, n, e);
  };
});
function ou(e, t, r, n) {
  if (!e) {
    const i = {
      code: "custom",
      input: r,
      inst: n,
      path: [...n._zod.def.path ?? []],
      continue: !n._zod.def.abort
    };
    n._zod.def.params && (i.params = n._zod.def.params), t.issues.push(rs(i));
  }
}
var f_ = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, Ja = "~memo", au = [];
function pd(e) {
  return e !== null && typeof e == "object";
}
function ma(e) {
  return e.map((t) => t.path ? {
    ...t,
    path: t.path.slice()
  } : { ...t });
}
var vd = /* @__PURE__ */ new WeakMap(), zi = 0, zs = 1, Bi = 2;
function $s(e, t, r) {
  const n = vd.get(e);
  if (n !== void 0) return n ? Bi : zi;
  if (t.has(e)) return Bi;
  t.add(e);
  let i = zi;
  const s = (c) => {
    if (i !== Bi && c?._zod) {
      const u = $s(c, t, r);
      u > i && (i = u);
    }
  }, o = (c, u) => {
    let d = zi;
    for (const h of Reflect.ownKeys(c)) {
      const m = Object.getOwnPropertyDescriptor(c, h);
      if (u && !m.enumerable) continue;
      const v = m.get ? zs : m.value?._zod ? $s(m.value, t, r) : zi;
      v > d && (d = v);
    }
    return d;
  }, a = (c) => {
    c > i && (i = c);
  }, l = e._zod.def;
  switch (l.type) {
    case "object": {
      const c = Zf(l);
      a(c ? o(c, !0) : zs), s(l.catchall);
      break;
    }
    case "array":
      s(l.element);
      break;
    case "tuple":
      for (const c of l.items) s(c);
      s(l.rest);
      break;
    case "record":
    case "map":
      s(l.keyType), s(l.valueType);
      break;
    case "set":
      s(l.valueType);
      break;
    case "union":
      for (const c of l.options) s(c);
      break;
    case "intersection":
      s(l.left), s(l.right);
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
      s(l.innerType);
      break;
    case "pipe":
      s(l.in), s(l.out);
      break;
    case "function":
      s(l.input), s(l.output);
      break;
    case "lazy": {
      const c = l._cachedInner ?? (r ? e._zod.innerType : void 0);
      a(c ? $s(c, t, !1) : zs);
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
      for (const c in l) {
        const u = Object.getOwnPropertyDescriptor(l, c);
        if (!u || u.get) continue;
        const d = u.value;
        if (!(!d || typeof d != "object")) {
          if (d._zod) s(d);
          else if (Array.isArray(d)) for (const h of d) s(h);
        }
      }
  }
  return t.delete(e), d_(e, i);
}
function d_(e, t) {
  return t !== zs && vd.set(e, t === Bi), t;
}
function h_(e, t) {
  let r = e.buckets.get(t);
  return r || (r = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, r)), r;
}
var ys, ks = [], p_ = {
  alloc(e, t, r) {
    const n = ys;
    if (!n) return r;
    ys = void 0;
    const i = {
      value: r,
      issues: null
    };
    return n.set(t.value, i), ks.push(i), r;
  },
  guard(e) {
    var t;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const r = e._zod.parse, n = (i, s) => {
        if (s.direction !== "backward" && m_(s, i.value)) throw new f_();
        return r(i, s);
      };
      e._zod.parse = n, e._zod.run === r && (e._zod.run = n);
    });
  },
  attach(e) {
    var t;
    let r, n = !1, i, s;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const o = e._zod.parse, a = (l, c) => {
        if (r === void 0) {
          const w = $s(e, /* @__PURE__ */ new Set(), !1);
          if (w === zi)
            return e._zod.parse = o, e._zod.run === a && (e._zod.run = o), o(l, c);
          w === Bi || n ? r = !0 : n = !0;
        }
        const u = l.value;
        if (!pd(u)) return o(l, c);
        let d = c[Ja];
        d || (d = {
          buckets: /* @__PURE__ */ new WeakMap(),
          backEdges: void 0
        }, c[Ja] = d);
        let h;
        i === c ? h = s : (h = h_(d, e), i = c, s = h);
        const m = h.get(u);
        if (m)
          return l.value = m.value, m.issues ? m.issues.length && l.issues.push(...ma(m.issues)) : (l.memo = !0, d.backEdges ?? (d.backEdges = /* @__PURE__ */ new WeakSet()), d.backEdges.add(m.value)), l;
        ys = h;
        const v = ks.length, p = o(l, c);
        ys = void 0;
        const g = ks.length > v ? ks.pop() : void 0;
        return p instanceof Promise ? p.then((w) => (g && (g.issues = w.issues.length ? ma(w.issues) : au), w)) : (g && (g.issues = p.issues.length ? ma(p.issues) : au), p);
      };
      e._zod.parse = a, e._zod.run === o && (e._zod.run = a);
    });
  }
};
function v_() {
  return p_;
}
function m_(e, t) {
  const r = e[Ja]?.backEdges;
  return r !== void 0 && pd(t) && r.has(t);
}
var g_ = () => {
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
  function i(s, o) {
    return s === "number" && typeof o == "number" && !Number.isFinite(o) ? String(o) : n[s] ?? s;
  }
  return (s) => {
    switch (s.code) {
      case "invalid_type":
        return `Invalid input: expected ${i(s.expected)}, received ${i(Bm(s.input), s.input)}`;
      case "invalid_value":
        return s.values.length === 1 ? `Invalid input: expected ${Vf(s.values[0])}` : `Invalid option: expected one of ${Uc(s.values, "|")}`;
      case "too_big": {
        const o = s.exact ? "exactly " : s.inclusive ? "<=" : "<", a = t(s.origin);
        return a ? `Too big: expected ${s.origin ?? "value"} to have ${o}${s.maximum.toString()} ${a.unit ?? "elements"}` : `Too big: expected ${s.origin ?? "value"} to be ${o}${s.maximum.toString()}`;
      }
      case "too_small": {
        const o = s.exact ? "exactly " : s.inclusive ? ">=" : ">", a = t(s.origin);
        return a ? `Too small: expected ${s.origin} to have ${o}${s.minimum.toString()} ${a.unit}` : `Too small: expected ${s.origin} to be ${o}${s.minimum.toString()}`;
      }
      case "invalid_format": {
        const o = s;
        return o.format === "starts_with" ? `Invalid string: must start with "${o.prefix}"` : o.format === "ends_with" ? `Invalid string: must end with "${o.suffix}"` : o.format === "includes" ? `Invalid string: must include "${o.includes}"` : o.format === "regex" ? `Invalid string: must match pattern ${o.pattern}` : `Invalid ${r[o.format] ?? s.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${s.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${s.keys.length > 1 ? "s" : ""}: ${Uc(s.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${s.origin}`;
      case "invalid_union":
        return s.options && Array.isArray(s.options) && s.options.length > 0 ? `Invalid discriminator value. Expected ${s.options.map((o) => `'${o}'`).join(" | ")}` : s.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
      case "invalid_element":
        return `Invalid value in ${s.origin}`;
      default:
        return "Invalid input";
    }
  };
};
function w_() {
  return { localeError: g_() };
}
var lu, __ = class {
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
  return new __();
}
(lu = globalThis).__zod_globalRegistry ?? (lu.__zod_globalRegistry = b_());
var $i = globalThis.__zod_globalRegistry;
function md(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function y_(e, t) {
  return new e(md({
    type: "string",
    ...le(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function k_(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function S_(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function x_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function A_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function E_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function T_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function I_(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function O_(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function P_(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function M_(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function N_(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function z_(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $_(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function C_(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function D_(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function L_(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function R_(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function F_(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function H_(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function j_(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function B_(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Z_(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function U_(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function W_(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function G_(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function q_(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function V_(e, t) {
  return new e(md({
    type: "number",
    checks: [],
    ...le(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function J_(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function K_(e, t) {
  return new e({
    type: "boolean",
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Y_(e) {
  return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function X_(e, t) {
  return new e({
    type: "never",
    ...le(t)
  });
}
// @__NO_SIDE_EFFECTS__
function cu(e, t) {
  return new rd({
    check: "less_than",
    ...le(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function ga(e, t) {
  return new rd({
    check: "less_than",
    ...le(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function uu(e, t) {
  return new nd({
    check: "greater_than",
    ...le(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function wa(e, t) {
  return new nd({
    check: "greater_than",
    ...le(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function fu(e, t) {
  return new qg({
    check: "multiple_of",
    ...le(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function gd(e, t) {
  return new Jg({
    check: "max_length",
    ...le(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function Qs(e, t) {
  return new Kg({
    check: "min_length",
    ...le(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function wd(e, t) {
  return new Yg({
    check: "length_equals",
    ...le(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function Q_(e, t) {
  return new Xg({
    check: "string_format",
    format: "regex",
    ...le(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function eb(e) {
  return new Qg({
    check: "string_format",
    format: "lowercase",
    ...le(e)
  });
}
// @__NO_SIDE_EFFECTS__
function tb(e) {
  return new ew({
    check: "string_format",
    format: "uppercase",
    ...le(e)
  });
}
// @__NO_SIDE_EFFECTS__
function rb(e, t) {
  return new tw({
    check: "string_format",
    format: "includes",
    ...le(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function nb(e, t) {
  return new rw({
    check: "string_format",
    format: "starts_with",
    ...le(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function ib(e, t) {
  return new nw({
    check: "string_format",
    format: "ends_with",
    ...le(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function bi(e) {
  return new iw({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function sb(e) {
  return /* @__PURE__ */ bi((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function ob() {
  return /* @__PURE__ */ bi((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function ab() {
  return /* @__PURE__ */ bi((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function lb() {
  return /* @__PURE__ */ bi((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function cb() {
  return /* @__PURE__ */ bi((e) => Om(e));
}
// @__NO_SIDE_EFFECTS__
function ub(e, t, r) {
  return new e({
    type: "array",
    element: t,
    ...le(r)
  });
}
// @__NO_SIDE_EFFECTS__
function fb(e, t, r) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...le(r)
  });
}
// @__NO_SIDE_EFFECTS__
function db(e, t) {
  const r = /* @__PURE__ */ hb((n) => (n.addIssue = (i) => {
    if (typeof i == "string") n.issues.push(rs(i, n.value, r._zod.def));
    else {
      const s = i;
      s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = n.value), s.inst ?? (s.inst = r), s.continue ?? (s.continue = !r._zod.def.abort), n.issues.push(rs(s));
    }
  }, e(n.value, n)), t);
  return r;
}
// @__NO_SIDE_EFFECTS__
function hb(e, t) {
  const r = new Ct({
    check: "custom",
    ...le(t)
  });
  return r._zod.check = e, r;
}
function Zi(e, ...t) {
  for (const r of t) for (const n of Reflect.ownKeys(r)) Object.prototype.propertyIsEnumerable.call(r, n) && An(e, n, r[n]);
  return e;
}
function _d(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? $i,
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
function Sn(e, t, r, n, i) {
  const s = typeof t.unrepresentable == "function" ? t.unrepresentable({
    zodSchema: e,
    path: n.path,
    message: i
  }) : t.unrepresentable;
  if (s === "any") return !1;
  if (s === void 0 || s === "throw") throw new Error(i);
  return Object.assign(r, s), !0;
}
function vt(e, t, r = {
  path: [],
  schemaPath: []
}) {
  var n;
  const i = e._zod.def, s = t.seen.get(e);
  if (s)
    return s.count++, r.schemaPath.includes(e) && (s.cycle = r.path), s.schema;
  const o = {
    schema: {},
    count: 1,
    cycle: void 0,
    path: r.path
  };
  t.seen.set(e, o), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
  const a = e._zod.toJSONSchema?.();
  if (a) o.schema = a;
  else {
    const c = {
      ...r,
      schemaPath: [...r.schemaPath, e],
      path: r.path
    };
    if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, c);
    else {
      const d = o.schema, h = t.processors[i.type];
      if (!h) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
      h(e, t, d, c);
    }
    const u = e._zod.parent;
    u && (o.ref || (o.ref = u), vt(u, t, c), t.seen.get(u).isParent = !0);
  }
  const l = t.metadataRegistry.get(e);
  return l && Zi(o.schema, l), t.io === "input" && Ot(e) && (delete o.schema.examples, delete o.schema.default), t.io === "input" && "_prefault" in o.schema && ((n = o.schema).default ?? (n.default = o.schema._prefault)), delete o.schema._prefault, t.seen.get(e).schema;
}
function du(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function bd(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (e.external && e.sharedDefsExtractedFor === e.external) return;
  const n = /* @__PURE__ */ new Map();
  for (const o of e.seen.entries()) {
    const a = e.metadataRegistry.get(o[0])?.id;
    if (a) {
      const l = n.get(a);
      if (l && l !== o[0]) throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      n.set(a, o[0]);
    }
  }
  const i = (o) => {
    const a = e.target === "draft-2020-12" ? "$defs" : "definitions";
    if (e.external) {
      const d = e.external.registry.get(o[0])?.id, h = e.external.uri ?? ((v) => v);
      if (d) return { ref: h(d) };
      const m = o[1].defId ?? o[1].schema.id ?? `schema${e.counter++}`;
      return o[1].defId = m, {
        defId: m,
        ref: `${h("__shared")}#/${a}/${du(m)}`
      };
    }
    const l = "#", c = `${l}/${a}/`;
    if (o[1] === r && !o[1].schema.id) return { ref: l };
    const u = o[1].schema.id ?? `__schema${e.counter++}`;
    return {
      defId: u,
      ref: c + du(u)
    };
  }, s = (o) => {
    if (o[1].schema.$ref) return;
    const a = o[1], { ref: l, defId: c } = i(o);
    a.def = { ...a.schema }, c && (a.defId = c);
    const u = a.schema;
    for (const d in u) delete u[d];
    u.$ref = l;
  };
  if (e.cycles === "throw") for (const o of e.seen.entries()) {
    const a = o[1];
    if (a.cycle) throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
  }
  for (const o of e.seen.entries()) {
    const a = o[1];
    if (t === o[0]) {
      s(o);
      continue;
    }
    if (e.external) {
      const l = e.external.registry.get(o[0])?.id;
      if (t !== o[0] && l) {
        s(o);
        continue;
      }
    }
    if (e.metadataRegistry.get(o[0])?.id) {
      s(o);
      continue;
    }
    if (a.cycle) {
      s(o);
      continue;
    }
    a.count > 1 && e.reused === "ref" && s(o);
  }
  e.external && (e.sharedDefsExtractedFor = e.external);
}
function yd(e) {
  const t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  const r = [];
  for (const n of t) {
    if (!n || typeof n != "object") return;
    yd(n);
    const i = Object.keys(n);
    if (i.length !== 1 || i[0] !== "type") return;
    const s = n.type;
    for (const o of Array.isArray(s) ? s : [s]) {
      if (typeof o != "string") return;
      r.includes(o) || r.push(o);
    }
  }
  delete e.anyOf, e.type = r.length === 1 ? r[0] : r;
}
var kd = /* @__PURE__ */ new Set([
  "type",
  "properties",
  "required",
  "additionalProperties"
]), hu = ["oneOf", "anyOf"];
function pu(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function Ka(e) {
  const t = [];
  for (const s of e) {
    if (typeof s != "object" || s.type !== "object") return null;
    for (const o in s) if (!kd.has(o)) return null;
    t.push(s);
  }
  const r = {}, n = /* @__PURE__ */ new Set();
  for (const s of t) {
    for (const o in s.properties) {
      if (Object.prototype.hasOwnProperty.call(r, o)) continue;
      const a = [];
      for (const c of t) {
        const u = c.properties?.[o] ?? pu(c);
        u != null && (a.some((d) => JSON.stringify(d) === JSON.stringify(u)) || a.push(u));
      }
      const l = a.length === 1 ? a[0] : Ka(a) ?? { allOf: a };
      An(r, o, l);
    }
    for (const o of s.required ?? []) n.add(o);
  }
  const i = {
    type: "object",
    properties: r
  };
  if (n.size && (i.required = [...n]), t.every((s) => s.additionalProperties === !1)) i.additionalProperties = !1;
  else {
    const s = [];
    for (const o of t) {
      const a = pu(o);
      a && !s.some((l) => JSON.stringify(l) === JSON.stringify(a)) && s.push(a);
    }
    s.length === 1 ? i.additionalProperties = s[0] : s.length > 1 && (i.additionalProperties = { allOf: s });
  }
  return i;
}
function pb(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (const i of kd) if (i in e) return;
  const r = t.filter((i) => hu.some((s) => Array.isArray(i[s])));
  let n = null;
  if (!r.length) n = Ka(t);
  else {
    const i = r[0], s = hu.find((l) => Array.isArray(i[l]));
    if (Object.keys(i).length !== 1) return;
    const o = t.filter((l) => l !== i), a = i[s].map((l) => Ka([...o, l]));
    if (a.some((l) => !l)) return;
    n = { [s]: a };
  }
  n && (delete e.allOf, Zi(e, n));
}
function Sd(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const n = (a) => {
    const l = e.seen.get(a);
    if (l.ref === null) return;
    const c = l.def ?? l.schema, u = { ...c }, d = l.ref;
    if (l.ref = null, d) {
      n(d);
      const m = e.seen.get(d), v = m.schema;
      if (v.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (c.allOf = c.allOf ?? [], c.allOf.push(v)) : Zi(c, v), Zi(c, u), a._zod.parent === d) for (const p in c)
        p === "$ref" || p === "allOf" || p in u || delete c[p];
      if (v.$ref && m.def) for (const p in c)
        p === "$ref" || p === "allOf" || p in m.def && JSON.stringify(c[p]) === JSON.stringify(m.def[p]) && delete c[p];
    }
    const h = a._zod.parent;
    if (h && h !== d) {
      n(h);
      const m = e.seen.get(h);
      if (m?.schema.$ref && (c.$ref = m.schema.$ref, m.def))
        for (const v in c)
          v === "$ref" || v === "allOf" || v in m.def && JSON.stringify(c[v]) === JSON.stringify(m.def[v]) && delete c[v];
    }
    e.override({
      zodSchema: a,
      jsonSchema: c,
      path: l.path ?? []
    });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (const a of [...e.seen.entries()].reverse()) n(a[0]);
    if (e.target !== "openapi-3.0") for (const a of e.seen.entries()) yd(a[1].def ?? a[1].schema);
    for (const a of e.deferred) a();
    if (e.intersections.length) {
      const a = /* @__PURE__ */ new Map();
      for (const l of e.seen.values()) for (const c of [l.schema, l.def]) {
        const u = c?.allOf;
        if (!Array.isArray(u)) continue;
        const d = a.get(u);
        d ? d.push(c) : a.set(u, [c]);
      }
      for (const l of e.intersections) for (const c of a.get(l) ?? []) pb(c);
    }
  }
  const i = {};
  if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const a = e.external.registry.get(t)?.id;
    if (!a) throw new Error("Schema is missing an `id` property");
    i.$id = e.external.uri(a);
  }
  Zi(i, r.defId ? r.schema : r.def ?? r.schema);
  const s = e.metadataRegistry.get(t)?.id;
  s !== void 0 && i.id === s && delete i.id;
  const o = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external) for (const a of e.seen.entries()) {
    const l = a[1];
    l.def && l.defId && (l.def.id === l.defId && delete l.def.id, An(o, l.defId, l.def));
  }
  e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(o).length > 0 && (e.target === "draft-2020-12" ? i.$defs = o : i.definitions = o);
  try {
    const a = JSON.parse(JSON.stringify(i));
    return Object.defineProperty(a, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: eo(t, "input", e.processors),
          output: eo(t, "output", e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), a;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function Ot(e, t) {
  const r = t ?? { seen: /* @__PURE__ */ new Set() };
  if (r.seen.has(e)) return !1;
  r.seen.add(e);
  const n = e._zod.def;
  if (n.type === "transform") return !0;
  if (n.type === "array") return Ot(n.element, r);
  if (n.type === "set") return Ot(n.valueType, r);
  if (n.type === "lazy") return Ot(n.getter(), r);
  if (n.type === "promise" || n.type === "optional" || n.type === "nonoptional" || n.type === "nullable" || n.type === "readonly" || n.type === "default" || n.type === "prefault" || n.type === "catch") return Ot(n.innerType, r);
  if (n.type === "intersection") return Ot(n.left, r) || Ot(n.right, r);
  if (n.type === "record" || n.type === "map") return Ot(n.keyType, r) || Ot(n.valueType, r);
  if (n.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : Ot(n.in, r) || Ot(n.out, r);
  if (n.type === "object") {
    for (const i in n.shape) if (Ot(n.shape[i], r)) return !0;
    return !1;
  }
  if (n.type === "union") {
    for (const i of n.options) if (Ot(i, r)) return !0;
    return !1;
  }
  if (n.type === "tuple") {
    for (const i of n.items) if (Ot(i, r)) return !0;
    return !!(n.rest && Ot(n.rest, r));
  }
  return !1;
}
var vb = (e, t = {}) => (r) => {
  const n = _d({
    ...r,
    processors: t
  });
  return vt(e, n), bd(n, e), Sd(n, e);
}, eo = (e, t, r = {}) => (n) => {
  const { libraryOptions: i, target: s } = n ?? {}, o = _d({
    ...i ?? {},
    target: s,
    io: t,
    processors: r
  });
  return vt(e, o), bd(o, e), Sd(o, e);
}, di = (e, t, r) => {
  (e[t] === void 0 || r > e[t]) && (e[t] = r);
}, hi = (e, t, r) => {
  (e[t] === void 0 || r < e[t]) && (e[t] = r);
}, vu = (e, t) => {
  di(e, "minimum", t), hi(e, "maximum", t);
}, xd = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, Ad = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, Ed = (e, t) => {
  e.mime = e.mime ? e.mime.filter((r) => t.includes(r)) : [...t];
}, Td = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, mu = (e, t) => di(e, "minimum", t.minimum), gu = (e, t) => hi(e, "maximum", t.maximum), wu = (e) => (t, r) => {
  Td(t, r.format);
  const [n, i] = e[r.format];
  di(t, "minimum", n), hi(t, "maximum", i);
}, mb = {
  greater_than: (e, t) => di(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => hi(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => xd(e, t.value),
  number_format: wu(Jf),
  bigint_format: wu(zm),
  min_length: mu,
  max_length: gu,
  length_equals: (e, t) => vu(e, t.length),
  min_size: mu,
  max_size: gu,
  size_equals: (e, t) => vu(e, t.size),
  string_format: (e, t) => {
    Td(e, t.format), t.pattern && Ad(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => Ed(e, t.mime)
};
function hr(e) {
  const t = {}, r = e._zod.def, n = e._zod.traits.has("$ZodCheck") ? [e, ...r.checks ?? []] : r.checks ?? [];
  for (const s of n) mb[s._zod.def.check]?.(t, s._zod.def);
  const i = e._zod.bag;
  i.minimum !== void 0 && di(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && di(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && hi(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && hi(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && xd(t, i.multipleOf), i.format !== void 0 && (t.format ?? (t.format = i.format), i.format.includes("int") && (t.isInt = !0)), i.mime && Ed(t, i.mime);
  for (const s of i.patterns ?? []) Ad(t, s);
  return t;
}
var gb = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
}, wb = /* @__PURE__ */ new Map([[cd, $g], [Vl, Cg]]), Id = (e) => wb.get(e) ?? e, _b = (e, t, r, n) => {
  const i = r;
  i.type = "string";
  const { minimum: s, maximum: o, format: a, patterns: l, contentEncoding: c, laxFormat: u } = hr(e);
  if (typeof s == "number" && (i.minLength = s), typeof o == "number" && (i.maxLength = o), a && (i.format = gb[a] ?? a, i.format === "" && delete i.format, (a === "time" || u) && delete i.format), c && (i.contentEncoding = c), l && l.size > 0) {
    const d = [...l].map(Id);
    d.length === 1 ? i.pattern = d[0].source : d.length > 1 && (i.allOf = [...d.map((h) => ({
      ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
      pattern: h.source
    }))]);
  }
}, bb = (e, t, r, n) => {
  const i = r, { minimum: s, maximum: o, multipleOf: a, exclusiveMaximum: l, exclusiveMinimum: c, isInt: u } = hr(e);
  i.type = u ? "integer" : "number";
  const d = typeof c == "number" && c >= (s ?? Number.NEGATIVE_INFINITY), h = typeof l == "number" && l <= (o ?? Number.POSITIVE_INFINITY), m = t.target === "draft-04" || t.target === "openapi-3.0";
  if (d ? m ? (i.minimum = c, i.exclusiveMinimum = !0) : i.exclusiveMinimum = c : typeof s == "number" && (i.minimum = s), h ? m ? (i.maximum = l, i.exclusiveMaximum = !0) : i.exclusiveMaximum = l : typeof o == "number" && (i.maximum = o), a) {
    const v = /* @__PURE__ */ new Set();
    for (const w of a) Number.isFinite(w) && w !== 0 ? v.add(Math.abs(w)) : Sn(e, t, i, n, `A multipleOf divisor of ${w} cannot be represented in JSON Schema`);
    const [p, ...g] = v;
    p !== void 0 && (i.multipleOf = p), g.length && (i.allOf = [...i.allOf ?? [], ...g.map((w) => ({ multipleOf: w }))]);
  }
}, yb = (e, t, r, n) => {
  r.type = "boolean";
}, kb = (e, t, r, n) => {
  r.not = {};
}, Sb = (e, t, r, n) => {
}, xb = (e, t, r, n) => {
  const i = e._zod.def, s = Ua(i.entries);
  if (s.length === 0) {
    r.not = {};
    return;
  }
  s.every((o) => typeof o == "number") && (r.type = "number"), s.every((o) => typeof o == "string") && (r.type = "string"), r.enum = s;
}, Ab = (e, t, r, n) => {
  const i = e._zod.def;
  if (i.values.length === 0) {
    r.not = {};
    return;
  }
  const s = [];
  for (const o of i.values) if (o === void 0) {
    if (Sn(e, t, r, n, "Literal `undefined` cannot be represented in JSON Schema")) return;
  } else if (typeof o == "bigint") {
    if (Sn(e, t, r, n, "BigInt literals cannot be represented in JSON Schema")) return;
    s.push(Number(o));
  } else s.push(o);
  if (s.length !== 0)
    if (s.length === 1) {
      const o = s[0];
      r.type = o === null ? "null" : typeof o, t.target === "draft-04" || t.target === "openapi-3.0" ? r.enum = [o] : r.const = o;
    } else
      s.every((o) => typeof o == "number") && (r.type = "number"), s.every((o) => typeof o == "string") && (r.type = "string"), s.every((o) => typeof o == "boolean") && (r.type = "boolean"), s.every((o) => o === null) && (r.type = "null"), r.enum = s;
}, Eb = (e, t, r, n) => {
  Sn(e, t, r, n, "Custom types cannot be represented in JSON Schema");
}, Tb = (e, t, r, n) => {
  Sn(e, t, r, n, "Transforms cannot be represented in JSON Schema");
}, Ib = (e, t, r, n) => {
  const i = r, s = e._zod.def, { minimum: o, maximum: a } = hr(e);
  typeof o == "number" && (i.minItems = o), typeof a == "number" && (i.maxItems = a), i.type = "array", i.items = vt(s.element, t, {
    ...n,
    path: [...n.path, "items"]
  });
};
function to(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? to(t.out) : t.type === "catch" ? to(t.innerType) : e._zod.optin;
}
var Ob = (e, t, r, n) => {
  const i = r, s = e._zod.def, o = s.shape;
  if (Object.getOwnPropertySymbols(o).length && Sn(e, t, i, n, "Symbol keys cannot be represented in JSON Schema")) return;
  i.type = "object", i.properties = {};
  for (const l in o) An(i.properties, l, vt(o[l], t, {
    ...n,
    path: [
      ...n.path,
      "properties",
      l
    ]
  }));
  const a = [];
  for (const l of Object.keys(o)) {
    const c = s.shape[l];
    (t.io === "input" ? to(c) === void 0 : c._zod.optout === void 0) && a.push(l);
  }
  a.length > 0 && (i.required = a), s.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : s.catchall ? s.catchall && (i.additionalProperties = vt(s.catchall, t, {
    ...n,
    path: [...n.path, "additionalProperties"]
  })) : t.io === "output" && (i.additionalProperties = !1);
}, Pb = (e, t, r, n) => {
  const i = e._zod.def, s = i.inclusive === !1, o = i.options.map((a, l) => vt(a, t, {
    ...n,
    path: [
      ...n.path,
      s ? "oneOf" : "anyOf",
      l
    ]
  }));
  s ? r.oneOf = o : r.anyOf = o;
}, Mb = (e, t, r, n) => {
  const i = e._zod.def, s = vt(i.left, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      0
    ]
  }), o = vt(i.right, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      1
    ]
  }), a = (c) => "allOf" in c && Object.keys(c).length === 1, l = [...a(s) ? s.allOf : [s], ...a(o) ? o.allOf : [o]];
  r.allOf = l, t.intersections.push(l);
};
function Ya(e, t, r) {
  if (t.$ref) {
    if (r.has(t)) return t;
    r.add(t);
    const v = e.get(t)?.def;
    if (!v) return t;
    const p = Ya(e, v, r);
    return p === v ? t : p;
  }
  for (const v of ["anyOf", "oneOf"]) {
    const p = t[v];
    if (!Array.isArray(p)) continue;
    const g = p.map((w) => Ya(e, w, r));
    g.some((w, b) => w !== p[b]) && (t = {
      ...t,
      [v]: g
    });
  }
  const n = Array.isArray(t.type) ? t.type : [t.type], i = !n.includes("string") && n.some((v) => v === "number" || v === "integer"), s = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!i && !s?.some((v) => typeof v == "number")) return t;
  const { minimum: o, maximum: a, exclusiveMinimum: l, exclusiveMaximum: c, multipleOf: u, format: d, id: h, ...m } = t;
  return m.enum ? m.enum = m.enum.map((v) => typeof v == "number" ? String(v) : v) : typeof m.const == "number" && (m.const = String(m.const)), i && (m.type = "string", s || (m.pattern = (n.includes("number") ? Wl : Zg).source)), m;
}
var Xa = /* @__PURE__ */ new WeakMap();
function Nb(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
  const r = /* @__PURE__ */ new Map();
  for (const n of Xa.get(e) ?? []) {
    const i = e.seen.get(n), s = (i?.def ?? i?.schema)?.propertyNames;
    if (!s || s === !0 || r.has(s)) continue;
    const o = Ya(t, s, /* @__PURE__ */ new Set());
    o !== s && r.set(s, o);
  }
  if (r.size)
    for (const n of e.seen.values()) for (const i of [n.schema, n.def]) {
      const s = i && r.get(i.propertyNames);
      s && (i.propertyNames = s);
    }
}
var zb = (e, t, r, n) => {
  const i = r, s = e._zod.def;
  i.type = "object";
  const o = s.keyType, a = hr(o).patterns;
  if (s.mode === "loose" && a && a.size > 0) {
    const u = vt(s.valueType, t, {
      ...n,
      path: [
        ...n.path,
        "patternProperties",
        "*"
      ]
    });
    i.patternProperties = {};
    for (const d of a) An(i.patternProperties, Id(d).source, u);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      i.propertyNames = vt(s.keyType, t, {
        ...n,
        path: [...n.path, "propertyNames"]
      });
      let u = Xa.get(t);
      u || (u = [], Xa.set(t, u), t.deferred.push(() => Nb(t))), u.push(e);
    }
    i.additionalProperties = vt(s.valueType, t, {
      ...n,
      path: [...n.path, "additionalProperties"]
    });
  }
  const l = o._zod.values, c = t.io === "input" && to(s.valueType) !== void 0;
  if (l && !s.partial && !c) {
    const u = [...l].filter((d) => typeof d == "string" || typeof d == "number");
    u.length > 0 && (i.required = u.map(String));
  }
}, $b = (e, t, r, n) => {
  const i = e._zod.def, s = vt(i.innerType, t, n), o = t.seen.get(e);
  t.target === "openapi-3.0" ? (o.ref = i.innerType, r.nullable = !0) : r.anyOf = [s, { type: "null" }];
}, Cb = (e, t, r, n) => {
  const i = e._zod.def;
  vt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, Jl = /* @__PURE__ */ Symbol();
function Od(e, t, r, n, i) {
  let s = !1;
  const o = JSON.stringify(e, (a, l) => typeof l != "bigint" ? l : (s = !0, null));
  return s ? (Sn(t, r, n, i, "BigInt defaults cannot be represented in JSON Schema"), Jl) : JSON.parse(o);
}
var Db = (e, t, r, n) => {
  const i = e._zod.def;
  vt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  const o = Od(i.defaultValue, e, t, r, n);
  o !== Jl && (r.default = o);
}, Lb = (e, t, r, n) => {
  const i = e._zod.def;
  vt(i.innerType, t, n);
  const s = t.seen.get(e);
  if (s.ref = i.innerType, t.io !== "input") return;
  const o = Od(i.defaultValue, e, t, r, n);
  o !== Jl && (r._prefault = o);
}, Rb = (e, t, r, n) => {
  const i = e._zod.def;
  vt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  let o;
  try {
    o = i.catchValue(void 0);
  } catch {
    Sn(e, t, r, n, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  r.default = o;
}, Fb = (e, t, r, n) => {
  const i = e._zod.def, s = i.in._zod.traits.has("$ZodTransform"), o = t.io === "input" ? s ? i.out : i.in : i.out;
  vt(o, t, n);
  const a = t.seen.get(e);
  a.ref = o;
}, Hb = (e, t, r, n) => {
  const i = e._zod.def;
  vt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType, r.readOnly = !0;
}, Pd = (e, t, r, n) => {
  const i = e._zod.def;
  vt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, _u = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function Ss(e, t, r) {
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
var jb = (e, t) => {
  tg.init(e, t), e.name = "ZodError";
  const r = Object.getPrototypeOf(e);
  _u.has(r) || (_u.add(r), Ss(r, "format", (n) => (i) => ig(n, i)), Ss(r, "flatten", (n) => (i) => ng(n, i)), Ss(r, "addIssue", (n) => (i) => {
    n.issues.push(i), n.message = JSON.stringify(n.issues, Wa, 2);
  }), Ss(r, "addIssues", (n) => (i) => {
    n.issues.push(...i), n.message = JSON.stringify(n.issues, Wa, 2);
  }), Object.defineProperty(r, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, tr = /* @__PURE__ */ L("ZodError", jb, void 0, { Parent: Error }), Bb = /* @__PURE__ */ jl(tr), Zb = /* @__PURE__ */ Bl(tr), Ub = /* @__PURE__ */ Zl(tr), Wb = /* @__PURE__ */ Ul(tr), Gb = /* @__PURE__ */ ug(tr), qb = /* @__PURE__ */ fg(tr), Vb = /* @__PURE__ */ dg(tr), Jb = /* @__PURE__ */ hg(tr), Kb = /* @__PURE__ */ pg(tr), Yb = /* @__PURE__ */ vg(tr), Xb = /* @__PURE__ */ mg(tr), Qb = /* @__PURE__ */ gg(tr);
function ey() {
  gr.localeError || Dr(w_());
}
function So() {
  gr.memoizer || Dr({ memoizer: v_() });
}
var tt = /* @__PURE__ */ L("ZodType", (e, t) => (ey(), et.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    const t = this.def;
    return this.clone(Zt(t, { checks: [...t.checks ?? [], ...e.map((r) => typeof r == "function" ? { _zod: {
      check: r,
      def: { check: "custom" },
      onattach: []
    } } : r)] }), { parent: !0 });
  },
  with(...e) {
    return this.check(...e);
  },
  clone(e, t) {
    return En(this, e, t);
  },
  brand() {
    return this;
  },
  register(e, t) {
    return e.add(this, t), this;
  },
  refine(e, t) {
    return this.check(Yy(e, t));
  },
  superRefine(e, t) {
    return this.check(Xy(e, t));
  },
  overwrite(e) {
    return this.check(/* @__PURE__ */ bi(e));
  },
  optional() {
    return ku(this);
  },
  exactOptional() {
    return Ry(this);
  },
  nullable() {
    return Su(this);
  },
  nullish() {
    return ku(Su(this));
  },
  nonoptional(e) {
    return Uy(this, e);
  },
  array() {
    return Jt(this);
  },
  or(e) {
    return Ny([this, e]);
  },
  and(e) {
    return $y(this, e);
  },
  transform(e) {
    return xu(this, Ly(e));
  },
  default(e) {
    return jy(this, e);
  },
  prefault(e) {
    return Zy(this, e);
  },
  catch(e) {
    return Gy(this, e);
  },
  pipe(e) {
    return xu(this, e);
  },
  readonly() {
    return Jy(this);
  },
  describe(e) {
    const t = this.clone();
    return $i.add(t, { description: e }), t;
  },
  meta(...e) {
    if (e.length === 0) return $i.get(this);
    const t = this.clone();
    return $i.add(t, e[0]), t;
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
    return Yf(this, "~standard", {
      ...sd(this),
      jsonSchema: {
        input: eo(this, "input"),
        output: eo(this, "output")
      }
    });
  },
  set "~standard"(e) {
    kn(this, "~standard", e);
  },
  parse: function e(t, r) {
    return Bb(this, t, r, { callee: e });
  },
  parseAsync: async function e(t, r) {
    return await Zb(this, t, r, { callee: e });
  },
  safeParse(e, t) {
    return Ub(this, e, t);
  },
  async safeParseAsync(e, t) {
    return Wb(this, e, t);
  },
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(e) {
    kn(this, "spa", e);
  },
  validate(e, t) {
    return ag(this, e, t);
  },
  validateAsync(e, t) {
    return cg(this, e, t);
  },
  encode: function e(t, r) {
    return Gb(this, t, r, { callee: e });
  },
  decode: function e(t, r) {
    return qb(this, t, r, { callee: e });
  },
  encodeAsync: async function e(t, r) {
    return await Vb(this, t, r, { callee: e });
  },
  decodeAsync: async function e(t, r) {
    return await Jb(this, t, r, { callee: e });
  },
  safeEncode(e, t) {
    return Kb(this, e, t);
  },
  safeDecode(e, t) {
    return Yb(this, e, t);
  },
  async safeEncodeAsync(e, t) {
    return Xb(this, e, t);
  },
  async safeDecodeAsync(e, t) {
    return Qb(this, e, t);
  },
  toJSONSchema(e) {
    return vb(this, {})(e);
  },
  get description() {
    return $i.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
}), Md = /* @__PURE__ */ L("_ZodString", (e, t) => {
  ql.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => _b(e, r, n, i);
}, /* @__PURE__ */ Xf({
  format: (e) => hr(e).format ?? null,
  minLength: (e) => hr(e).minimum ?? null,
  maxLength: (e) => hr(e).maximum ?? null
}, {
  regex(...e) {
    return this.check(/* @__PURE__ */ Q_(...e));
  },
  includes(...e) {
    return this.check(/* @__PURE__ */ rb(...e));
  },
  startsWith(...e) {
    return this.check(/* @__PURE__ */ nb(...e));
  },
  endsWith(...e) {
    return this.check(/* @__PURE__ */ ib(...e));
  },
  min(...e) {
    return this.check(/* @__PURE__ */ Qs(...e));
  },
  max(...e) {
    return this.check(/* @__PURE__ */ gd(...e));
  },
  length(...e) {
    return this.check(/* @__PURE__ */ wd(...e));
  },
  nonempty(...e) {
    return this.check(/* @__PURE__ */ Qs(1, ...e));
  },
  lowercase(e) {
    return this.check(/* @__PURE__ */ eb(e));
  },
  uppercase(e) {
    return this.check(/* @__PURE__ */ tb(e));
  },
  trim() {
    return this.check(/* @__PURE__ */ ob());
  },
  normalize(...e) {
    return this.check(/* @__PURE__ */ sb(...e));
  },
  toLowerCase() {
    return this.check(/* @__PURE__ */ ab());
  },
  toUpperCase() {
    return this.check(/* @__PURE__ */ lb());
  },
  slugify() {
    return this.check(/* @__PURE__ */ cb());
  }
})), ty = /* @__PURE__ */ L("ZodString", (e, t) => {
  ql.init(e, t), Md.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ k_(oy, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ I_(ly, e));
  },
  jwt(e) {
    return this.check(/* @__PURE__ */ Z_(Sy, e));
  },
  emoji(e) {
    return this.check(/* @__PURE__ */ O_(cy, e));
  },
  guid(e) {
    return this.check(/* @__PURE__ */ S_(ay, e));
  },
  uuid(e) {
    return this.check(/* @__PURE__ */ x_(xs, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ A_(xs, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ E_(xs, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ T_(xs, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ P_(uy, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ M_(fy, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ N_(dy, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ z_(hy, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ H_(by, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ j_(yy, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ $_(py, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ C_(vy, e));
  },
  ipv4(e) {
    return this.check(/* @__PURE__ */ D_(my, e));
  },
  ipv6(e) {
    return this.check(/* @__PURE__ */ L_(gy, e));
  },
  cidrv4(e) {
    return this.check(/* @__PURE__ */ R_(wy, e));
  },
  cidrv6(e) {
    return this.check(/* @__PURE__ */ F_(_y, e));
  },
  e164(e) {
    return this.check(/* @__PURE__ */ B_(ky, e));
  },
  datetime(e) {
    return this.check(/* @__PURE__ */ U_(ry, e));
  },
  date(e) {
    return this.check(/* @__PURE__ */ W_(ny, e));
  },
  time(e) {
    return this.check(/* @__PURE__ */ G_(iy, e));
  },
  duration(e) {
    return this.check(/* @__PURE__ */ q_(sy, e));
  }
});
function Ie(e) {
  return /* @__PURE__ */ y_(ty, e);
}
var rt = /* @__PURE__ */ L("ZodStringFormat", (e, t) => {
  Ke.init(e, t), Md.init(e, t);
}), ry = /* @__PURE__ */ L("ZodISODateTime", (e, t) => {
  xw.init(e, t), rt.init(e, t);
}), ny = /* @__PURE__ */ L("ZodISODate", (e, t) => {
  Aw.init(e, t), rt.init(e, t);
}), iy = /* @__PURE__ */ L("ZodISOTime", (e, t) => {
  Ew.init(e, t), rt.init(e, t);
}), sy = /* @__PURE__ */ L("ZodISODuration", (e, t) => {
  Tw.init(e, t), rt.init(e, t);
}), oy = /* @__PURE__ */ L("ZodEmail", (e, t) => {
  uw.init(e, t), rt.init(e, t);
}), ay = /* @__PURE__ */ L("ZodGUID", (e, t) => {
  lw.init(e, t), rt.init(e, t);
}), xs = /* @__PURE__ */ L("ZodUUID", (e, t) => {
  cw.init(e, t), rt.init(e, t);
}), ly = /* @__PURE__ */ L("ZodURL", (e, t) => {
  mw.init(e, t), rt.init(e, t);
}), cy = /* @__PURE__ */ L("ZodEmoji", (e, t) => {
  gw.init(e, t), rt.init(e, t);
}), uy = /* @__PURE__ */ L("ZodNanoID", (e, t) => {
  ww.init(e, t), rt.init(e, t);
}), fy = /* @__PURE__ */ L("ZodCUID", (e, t) => {
  _w.init(e, t), rt.init(e, t);
}), dy = /* @__PURE__ */ L("ZodCUID2", (e, t) => {
  bw.init(e, t), rt.init(e, t);
}), hy = /* @__PURE__ */ L("ZodULID", (e, t) => {
  yw.init(e, t), rt.init(e, t);
}), py = /* @__PURE__ */ L("ZodXID", (e, t) => {
  kw.init(e, t), rt.init(e, t);
}), vy = /* @__PURE__ */ L("ZodKSUID", (e, t) => {
  Sw.init(e, t), rt.init(e, t);
}), my = /* @__PURE__ */ L("ZodIPv4", (e, t) => {
  Iw.init(e, t), rt.init(e, t);
}), gy = /* @__PURE__ */ L("ZodIPv6", (e, t) => {
  Pw.init(e, t), rt.init(e, t);
}), wy = /* @__PURE__ */ L("ZodCIDRv4", (e, t) => {
  Mw.init(e, t), rt.init(e, t);
}), _y = /* @__PURE__ */ L("ZodCIDRv6", (e, t) => {
  zw.init(e, t), rt.init(e, t);
}), by = /* @__PURE__ */ L("ZodBase64", (e, t) => {
  $w.init(e, t), rt.init(e, t);
}), yy = /* @__PURE__ */ L("ZodBase64URL", (e, t) => {
  Dw.init(e, t), rt.init(e, t);
}), ky = /* @__PURE__ */ L("ZodE164", (e, t) => {
  Lw.init(e, t), rt.init(e, t);
}), Sy = /* @__PURE__ */ L("ZodJWT", (e, t) => {
  Fw.init(e, t), rt.init(e, t);
}), Nd = /* @__PURE__ */ L("ZodNumber", (e, t) => {
  ud.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => bb(e, r, n, i), e.isFinite = !0;
}, /* @__PURE__ */ Xf({
  minValue: (e) => {
    const { minimum: t, exclusiveMinimum: r } = hr(e);
    return Math.max(t ?? Number.NEGATIVE_INFINITY, r ?? Number.NEGATIVE_INFINITY);
  },
  maxValue: (e) => {
    const { maximum: t, exclusiveMaximum: r } = hr(e);
    return Math.min(t ?? Number.POSITIVE_INFINITY, r ?? Number.POSITIVE_INFINITY);
  },
  isInt: (e) => {
    const { isInt: t, multipleOf: r } = hr(e);
    return !!t || !!r?.some(Number.isSafeInteger);
  },
  format: (e) => hr(e).format ?? null
}, {
  gt(e, t) {
    return this.check(/* @__PURE__ */ uu(e, t));
  },
  gte(e, t) {
    return this.check(/* @__PURE__ */ wa(e, t));
  },
  min(e, t) {
    return this.check(/* @__PURE__ */ wa(e, t));
  },
  lt(e, t) {
    return this.check(/* @__PURE__ */ cu(e, t));
  },
  lte(e, t) {
    return this.check(/* @__PURE__ */ ga(e, t));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ ga(e, t));
  },
  int(e) {
    return this.check(bu(e));
  },
  safe(e) {
    return this.check(bu(e));
  },
  positive(e) {
    return this.check(/* @__PURE__ */ uu(0, e));
  },
  nonnegative(e) {
    return this.check(/* @__PURE__ */ wa(0, e));
  },
  negative(e) {
    return this.check(/* @__PURE__ */ cu(0, e));
  },
  nonpositive(e) {
    return this.check(/* @__PURE__ */ ga(0, e));
  },
  multipleOf(e, t) {
    return this.check(/* @__PURE__ */ fu(e, t));
  },
  step(e, t) {
    return this.check(/* @__PURE__ */ fu(e, t));
  },
  finite() {
    return this;
  }
}));
function cn(e) {
  return /* @__PURE__ */ V_(Nd, e);
}
var xy = /* @__PURE__ */ L("ZodNumberFormat", (e, t) => {
  Hw.init(e, t), Nd.init(e, t);
});
function bu(e) {
  return /* @__PURE__ */ J_(xy, e);
}
var Ay = /* @__PURE__ */ L("ZodBoolean", (e, t) => {
  jw.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => yb(e, r, n, i);
});
function Tr(e) {
  return /* @__PURE__ */ K_(Ay, e);
}
var Ey = /* @__PURE__ */ L("ZodUnknown", (e, t) => {
  Bw.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Sb(e, r, n, i);
});
function ro() {
  return /* @__PURE__ */ Y_(Ey);
}
var Ty = /* @__PURE__ */ L("ZodNever", (e, t) => {
  Zw.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => kb(e, r, n, i);
});
function Iy(e) {
  return /* @__PURE__ */ X_(Ty, e);
}
var Oy = /* @__PURE__ */ L("ZodArray", (e, t) => {
  So(), Gw.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ib(e, r, n, i), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ Qs(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ Qs(1, e));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ gd(e, t));
  },
  length(e, t) {
    return this.check(/* @__PURE__ */ wd(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function Jt(e, t) {
  return /* @__PURE__ */ ub(Oy, e, t);
}
var Py = /* @__PURE__ */ L("ZodObject", (e, t) => {
  So(), Jw.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ob(e, r, n, i), qm(e, "shape", (r) => r._zod.def.shape, !1);
}, {
  keyof() {
    return no(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(Zt(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(Zt(this._zod.def, { catchall: ro() }));
  },
  loose() {
    return this.clone(Zt(this._zod.def, { catchall: ro() }));
  },
  strict() {
    return this.clone(Zt(this._zod.def, { catchall: Iy() }));
  },
  strip() {
    return this.clone(Zt(this._zod.def, { catchall: void 0 }));
  },
  extend(e) {
    return Dm(this, e);
  },
  safeExtend(e) {
    return Lm(this, e);
  },
  merge(e) {
    return Rm(this, e);
  },
  pick(e) {
    return $m(this, e);
  },
  omit(e) {
    return Cm(this, e);
  },
  partial(...e) {
    return Wc(zd, this, e[0]);
  },
  exactPartial(...e) {
    return Wc($d, this, e[0], "exactPartial");
  },
  required(...e) {
    return Fm(Cd, this, e[0]);
  }
});
function bt(e, t) {
  const r = {
    type: "object",
    shape: e ?? {},
    ...le(t)
  };
  return new Py(r);
}
var My = /* @__PURE__ */ L("ZodUnion", (e, t) => {
  Kw.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Pb(e, r, n, i), e.options = t.options;
});
function Ny(e, t) {
  return new My({
    type: "union",
    options: e,
    ...le(t)
  });
}
var zy = /* @__PURE__ */ L("ZodIntersection", (e, t) => {
  Yw.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Mb(e, r, n, i);
});
function $y(e, t) {
  return new zy({
    type: "intersection",
    left: e,
    right: t
  });
}
var yu = /* @__PURE__ */ L("ZodRecord", (e, t) => {
  So(), Xw.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => zb(e, r, n, i), e.keyType = t.keyType, e.valueType = t.valueType;
});
function xo(e, t, r) {
  return !t || !t._zod ? new yu({
    type: "record",
    keyType: Ie(),
    valueType: e,
    ...le(t)
  }) : new yu({
    type: "record",
    keyType: e,
    valueType: t,
    ...le(r)
  });
}
var Qa = /* @__PURE__ */ L("ZodEnum", (e, t) => {
  Qw.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (n, i, s) => xb(e, n, i, s), e.enum = t.entries, e.options = [...e._zod.values];
  const r = new Set(Object.keys(t.entries));
  e.extract = (n, i) => {
    const s = {};
    for (const o of n) if (r.has(o)) s[o] = t.entries[o];
    else throw new Error(`Key ${o} not found in enum`);
    return new Qa({
      ...t,
      checks: [],
      ...le(i),
      entries: s
    });
  }, e.exclude = (n, i) => {
    const s = { ...t.entries };
    for (const o of n) if (r.has(o)) delete s[o];
    else throw new Error(`Key ${o} not found in enum`);
    return new Qa({
      ...t,
      checks: [],
      ...le(i),
      entries: s
    });
  };
});
function no(e, t) {
  const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
  return new Qa({
    type: "enum",
    entries: r,
    ...le(t)
  });
}
var Cy = /* @__PURE__ */ L("ZodLiteral", (e, t) => {
  e_.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ab(e, r, n, i), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
    if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
    return t.values[0];
  } });
});
function el(e, t) {
  return new Cy({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...le(t)
  });
}
var Dy = /* @__PURE__ */ L("ZodTransform", (e, t) => {
  So(), t_.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Tb(e, r, n, i), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new Qf(e.constructor.name);
    r.addIssue = (s) => {
      if (typeof s == "string") r.issues.push(rs(s, r.value, t));
      else {
        const o = s;
        o.fatal && (o.continue = !1), o.code ?? (o.code = "custom"), "input" in o || (o.input = r.value), o.inst ?? (o.inst = e), r.issues.push(rs(o));
      }
    };
    const i = t.transform(r.value, r);
    return i instanceof Promise ? i.then((s) => (r.value = s, r)) : (r.value = i, r);
  };
});
function Ly(e) {
  return new Dy({
    type: "transform",
    transform: e
  });
}
var zd = /* @__PURE__ */ L("ZodOptional", (e, t) => {
  hd.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Pd(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function ku(e) {
  return new zd({
    type: "optional",
    innerType: e
  });
}
var $d = /* @__PURE__ */ L("ZodExactOptional", (e, t) => {
  r_.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Pd(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Ry(e) {
  return new $d({
    type: "optional",
    innerType: e
  });
}
var Fy = /* @__PURE__ */ L("ZodNullable", (e, t) => {
  n_.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => $b(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Su(e) {
  return new Fy({
    type: "nullable",
    innerType: e
  });
}
var Hy = /* @__PURE__ */ L("ZodDefault", (e, t) => {
  i_.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Db(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function jy(e, t) {
  return new Hy({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : qf(t);
    }
  });
}
var By = /* @__PURE__ */ L("ZodPrefault", (e, t) => {
  s_.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Lb(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Zy(e, t) {
  return new By({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : qf(t);
    }
  });
}
var Cd = /* @__PURE__ */ L("ZodNonOptional", (e, t) => {
  o_.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Cb(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Uy(e, t) {
  return new Cd({
    type: "nonoptional",
    innerType: e,
    ...le(t)
  });
}
var Wy = /* @__PURE__ */ L("ZodCatch", (e, t) => {
  a_.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Rb(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function Gy(e, t) {
  return new Wy({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : Jm(t)
  });
}
var qy = /* @__PURE__ */ L("ZodPipe", (e, t) => {
  l_.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Fb(e, r, n, i), e.in = t.in, e.out = t.out;
});
function xu(e, t) {
  return new qy({
    type: "pipe",
    in: e,
    out: t
  });
}
var Vy = /* @__PURE__ */ L("ZodReadonly", (e, t) => {
  c_.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Hb(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Jy(e) {
  return new Vy({
    type: "readonly",
    innerType: e
  });
}
var Ky = /* @__PURE__ */ L("ZodCustom", (e, t) => {
  u_.init(e, t), tt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Eb(e, r, n, i);
});
function Yy(e, t = {}) {
  return /* @__PURE__ */ fb(Ky, e, t);
}
function Xy(e, t) {
  return /* @__PURE__ */ db(e, t);
}
var Qy = [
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
], e0 = [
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
], t0 = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
], r0 = [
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
function tl(e) {
  return e0.find((t) => t.id === e) || null;
}
function Dd(e) {
  if (!e || e.length > 1024 || e.startsWith("/") || e.endsWith("/") || /[\u0000-\u001f\u007f\\]/.test(e) || /^[A-Za-z]:/.test(e)) return !1;
  for (const t of e.split("/"))
    if (!t || t === "." || t === ".." || new TextEncoder().encode(t).length > 255) return !1;
  return !0;
}
var Zr = Ie().refine((e) => Dd(e), { message: "Path must be a safe relative package path." }).refine((e) => e.startsWith("app/"), { message: "Application paths must be under app/." }), Ld = bt({
  html: Zr.optional(),
  module: Zr.optional(),
  worker: Zr.optional(),
  variant: xo(Ie().min(1).max(64), bt({
    html: Zr.optional(),
    module: Zr.optional()
  })).optional()
}).refine((e) => !!(e.html || e.module || e.worker || e.variant && Object.keys(e.variant).length), { message: "Entry must define html, module, worker or at least one variant." }), n0 = bt({
  format: el("hmng"),
  formatVersion: cn().int().min(1),
  id: Ie().regex(/^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/, "Invalid application id.").min(3).max(128),
  name: Ie().min(1).max(60),
  version: Ie().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, "Invalid semantic version."),
  description: Ie().max(200).optional(),
  author: Ie().max(80).optional(),
  license: Ie().max(40).optional(),
  homepage: Ie().url().optional(),
  icon: Zr.optional(),
  category: no(t0).optional(),
  createdAt: Ie().optional(),
  entry: Ld,
  runtimes: Jt(Ie().min(1).max(48)).min(1),
  requiredRuntimes: Jt(Ie().min(1).max(48)).optional(),
  window: bt({
    width: cn().int().min(160).max(8192).optional(),
    height: cn().int().min(160).max(8192).optional(),
    minWidth: cn().int().min(120).max(8192).optional(),
    minHeight: cn().int().min(120).max(8192).optional(),
    resizable: Tr().optional()
  }).optional(),
  permissions: Jt(no(Qy)).default([]),
  network: bt({ allowedHosts: Jt(Ie().min(1).max(253)).max(64).optional() }).optional(),
  capabilities: bt({ wasm: bt({
    gc: Tr().optional(),
    simd: Tr().optional(),
    threads: Tr().optional(),
    exceptions: Tr().optional(),
    componentModel: Tr().optional()
  }).optional() }).optional(),
  compatibility: bt({ minRuntime: Ie().optional() }).optional(),
  imports: xo(Ie().min(1).max(120), Ie().min(1).max(120)).optional(),
  dependencies: Jt(bt({
    name: Ie().min(1).max(120),
    version: Ie().max(60).optional(),
    shared: Tr().optional(),
    bundled: Tr().optional()
  })).optional(),
  source: bt({
    languages: Jt(Ie()).optional(),
    adapters: Jt(Ie()).optional()
  }).optional(),
  build: bt({
    compiler: Ie().optional(),
    compilerVersion: Ie().optional(),
    builtAt: Ie().optional()
  }).optional(),
  signature: bt({ path: Zr.or(el("META-INF/signature.json")).optional() }).optional(),
  update: bt({
    feed: Ie().optional(),
    channel: Ie().optional()
  }).optional()
}).catchall(ro()), i0 = bt({
  id: Ie().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/, "Invalid module id."),
  type: no(r0),
  path: Zr,
  language: Ie().max(40).optional(),
  entry: Tr().optional(),
  dependencies: Jt(Ie().min(1).max(120)).optional(),
  features: xo(Ie(), Tr()).optional(),
  integrity: Ie().regex(/^sha256-[0-9a-f]{64}$/).optional()
}).catchall(ro()), s0 = bt({
  path: Zr,
  mediaType: Ie().min(1).max(120),
  size: cn().int().min(0).optional()
}), o0 = bt({
  format: cn().int().min(1),
  entry: Ld,
  modules: Jt(i0).default([]),
  assets: Jt(s0).default([]),
  packages: Jt(Ie().min(1)).default([])
}), a0 = bt({
  algorithm: el("sha256"),
  files: xo(Ie(), bt({
    size: cn().int().min(0),
    sha256: Ie().regex(/^[0-9a-f]{64}$/)
  }))
});
function l0(e) {
  const t = n0.safeParse(e);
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
  return Cs(r.entry).length || n.push("entry: no entry path found."), r.icon && !r.icon.startsWith("app/") && n.push("icon: must be under app/."), r.signature?.path && !r.signature.path.startsWith("META-INF/") && n.push("signature.path: must be under META-INF/."), {
    ok: n.length === 0,
    manifest: n.length ? void 0 : r,
    errors: n
  };
}
function Cs(e) {
  const t = [];
  if (e.html && t.push(e.html), e.module && t.push(e.module), e.worker && t.push(e.worker), e.variant) for (const r of Object.values(e.variant))
    r.html && t.push(r.html), r.module && t.push(r.module);
  return Array.from(new Set(t));
}
function Ao(e) {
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
function c0(e) {
  const t = e.toLowerCase();
  if (/^(text\/|application\/(json|xml|javascript|x-javascript))/.test(t)) return !0;
  if (t.includes("/")) return t === "image/svg+xml";
  const r = Ao(t);
  return /^(text\/|application\/(json|xml|javascript))/.test(r) || r === "image/svg+xml";
}
var u0 = new TextEncoder(), f0 = new TextDecoder("utf-8", { fatal: !1 });
function Au(e) {
  return u0.encode(e);
}
function dr(e) {
  return f0.decode(e);
}
function d0(e) {
  let t = "";
  for (let r = 0; r < e.length; r++) t += e[r].toString(16).padStart(2, "0");
  return t;
}
function ns(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode.apply(null, Array.from(e.subarray(n, n + 32768)));
  return btoa(t);
}
function io(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++) r[n] = t.charCodeAt(n);
  return r;
}
var u2 = (() => {
  const e = /* @__PURE__ */ new Uint32Array(256);
  for (let t = 0; t < 256; t++) {
    let r = t;
    for (let n = 0; n < 8; n++) r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
    e[t] = r >>> 0;
  }
  return e;
})();
async function Eu(e) {
  const t = globalThis.crypto?.subtle;
  if (!t) throw new G("HMNG_INTEGRITY", "SHA-256 is not available in this environment.");
  const r = new Uint8Array(e.byteLength);
  r.set(e);
  const n = await t.digest("SHA-256", r.buffer);
  return d0(new Uint8Array(n));
}
function h0(e, t = "path") {
  if (!Dd(e)) throw new G("HMNG_UNSAFE_PATH", `Unsafe ${t}: "${e}".`);
}
function Tu(e) {
  const t = [];
  for (const r of e.replace(/\\/g, "/").split("/"))
    if (!(!r || r === "."))
      if (r === "..") {
        if (!t.length) return "";
        t.pop();
      } else t.push(r);
  return t.join("/");
}
function Rd(e, t) {
  if (t.startsWith("/")) return Tu("app/" + t.replace(/^\/+/, ""));
  const r = e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "";
  return Tu(r ? `${r}/${t}` : t);
}
function Iu(e) {
  return String(e).replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
function p0(e, t) {
  const r = (s) => {
    const [o] = String(s).split(/[+-]/);
    return o.split(".").map((a) => Number.parseInt(a, 10) || 0);
  }, n = r(e), i = r(t);
  for (let s = 0; s < 3; s++) {
    const o = (n[s] || 0) - (i[s] || 0);
    if (o !== 0) return o > 0 ? 1 : -1;
  }
  return 0;
}
var Ut = Uint8Array, ni = Uint16Array, v0 = Int32Array, Fd = new Ut([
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
]), Hd = new Ut([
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
]), m0 = new Ut([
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
]), jd = function(e, t) {
  for (var r = new ni(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
  for (var i = new v0(r[30]), n = 1; n < 30; ++n) for (var s = r[n]; s < r[n + 1]; ++s) i[s] = s - r[n] << 5 | n;
  return {
    b: r,
    r: i
  };
}, Bd = jd(Fd, 2), Zd = Bd.b, g0 = Bd.r;
Zd[28] = 258, g0[258] = 28;
var Ud = jd(Hd, 0), w0 = Ud.b, f2 = Ud.r, rl = new ni(32768);
for (var We = 0; We < 32768; ++We) {
  var sn = (We & 43690) >> 1 | (We & 21845) << 1;
  sn = (sn & 52428) >> 2 | (sn & 13107) << 2, sn = (sn & 61680) >> 4 | (sn & 3855) << 4, rl[We] = ((sn & 65280) >> 8 | (sn & 255) << 8) >> 1;
}
var Ui = (function(e, t, r) {
  for (var n = e.length, i = 0, s = new ni(t); i < n; ++i) e[i] && ++s[e[i] - 1];
  var o = new ni(t);
  for (i = 1; i < t; ++i) o[i] = o[i - 1] + s[i - 1] << 1;
  var a;
  if (r) {
    a = new ni(1 << t);
    var l = 15 - t;
    for (i = 0; i < n; ++i) if (e[i])
      for (var c = i << 4 | e[i], u = t - e[i], d = o[e[i] - 1]++ << u, h = d | (1 << u) - 1; d <= h; ++d) a[rl[d] >> l] = c;
  } else
    for (a = new ni(n), i = 0; i < n; ++i) e[i] && (a[i] = rl[o[e[i] - 1]++] >> 15 - e[i]);
  return a;
}), ls = new Ut(288);
for (var We = 0; We < 144; ++We) ls[We] = 8;
for (var We = 144; We < 256; ++We) ls[We] = 9;
for (var We = 256; We < 280; ++We) ls[We] = 7;
for (var We = 280; We < 288; ++We) ls[We] = 8;
var Wd = new Ut(32);
for (var We = 0; We < 32; ++We) Wd[We] = 5;
var _0 = /* @__PURE__ */ Ui(ls, 9, 1), b0 = /* @__PURE__ */ Ui(Wd, 5, 1), _a = function(e) {
  for (var t = e[0], r = 1; r < e.length; ++r) e[r] > t && (t = e[r]);
  return t;
}, lr = function(e, t, r) {
  var n = t / 8 | 0;
  return (e[n] | e[n + 1] << 8) >> (t & 7) & r;
}, ba = function(e, t) {
  var r = t / 8 | 0;
  return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (t & 7);
}, y0 = function(e) {
  return (e + 7) / 8 | 0;
}, Kl = function(e, t, r) {
  return (t == null || t < 0) && (t = 0), (r == null || r > e.length) && (r = e.length), new Ut(e.subarray(t, r));
}, k0 = [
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
], jt = function(e, t, r) {
  var n = new Error(t || k0[e]);
  if (n.code = e, Error.captureStackTrace && Error.captureStackTrace(n, jt), !r) throw n;
  return n;
}, S0 = function(e, t, r, n) {
  var i = e.length, s = n ? n.length : 0, o = i * 8, a = !r, l = t.i, c = a || l != 2, u = t.f || 0, d = t.p || 0, h = t.b || 0, m = t.l, v = t.d, p = t.m, g = t.n;
  if (!i || u && !m) return a ? new Ut(0) : r.subarray(0, t.b || 0);
  a && (r = new Ut(i * 3));
  var w = function(Re) {
    var Fe = r.length;
    if (Re > Fe) {
      var I = new Ut(Math.max(Fe * 2, Re));
      I.set(r), r = I;
    }
  };
  do {
    if (!m) {
      u = lr(e, d, 1);
      var b = lr(e, d + 1, 3);
      if (d += 3, b)
        if (b == 1) m = _0, v = b0, p = 9, g = 5;
        else if (b == 2) {
          var T = lr(e, d, 31) + 257, P = lr(e, d + 10, 15) + 4, H = T + lr(e, d + 5, 31) + 1;
          d += 14;
          for (var $ = new Ut(H), D = new Ut(19), B = 0; B < P; ++B) D[m0[B]] = lr(e, d + B * 3, 7);
          d += P * 3;
          for (var Q = _a(D), J = (1 << Q) - 1, N = Ui(D, Q, 1), B = 0; B < H; ) {
            var se = N[lr(e, d, J)];
            d += se & 15;
            var y = se >> 4;
            if (y < 16) $[B++] = y;
            else {
              var ie = 0, pe = 0;
              for (y == 16 ? (pe = 3 + lr(e, d, 3), d += 2, ie = $[B - 1]) : y == 17 ? (pe = 3 + lr(e, d, 7), d += 3) : y == 18 && (pe = 11 + lr(e, d, 127), d += 7); pe--; ) $[B++] = ie;
            }
          }
          var Se = $.subarray(0, T), te = $.subarray(T);
          p = _a(Se), g = _a(te), m = Ui(Se, p, 1), v = Ui(te, g, 1);
        } else jt(1);
      else {
        var y = y0(d) + 4, x = e[y - 4] | e[y - 3] << 8, k = y + x;
        if (k > i) {
          l && jt(0);
          break;
        }
        c && w(h + x), r.set(e.subarray(y, Math.min(k, y + r.length - h)), h), t.b = h += x, t.p = d = k * 8, t.f = u;
        continue;
      }
      if (d > o) {
        l && jt(0);
        break;
      }
    }
    c && w(h + 131072);
    for (var V = (1 << p) - 1, ue = (1 << g) - 1, ge = d; ; ge = d) {
      var ie = m[ba(e, d) & V], he = ie >> 4;
      if (d += ie & 15, d > o) {
        l && jt(0);
        break;
      }
      if (ie || jt(2), he < 256) r[h++] = he;
      else if (he == 256) {
        ge = d, m = null;
        break;
      } else {
        var Te = he - 254;
        if (he > 264) {
          var B = he - 257, ne = Fd[B];
          Te = lr(e, d, (1 << ne) - 1) + Zd[B], d += ne;
        }
        var _e = v[ba(e, d) & ue], Oe = _e >> 4;
        _e || jt(3), d += _e & 15;
        var te = w0[Oe];
        if (Oe > 3) {
          var ne = Hd[Oe];
          te += ba(e, d) & (1 << ne) - 1, d += ne;
        }
        if (d > o) {
          l && jt(0);
          break;
        }
        c && w(h + 131072);
        var je = h + Te;
        if (h < te) {
          var oe = s - te, we = Math.min(te, je);
          for (oe + h < 0 && jt(3); h < we; ++h) r[h] = n[oe + h];
        }
        for (; h < je; ++h) r[h] = r[h - te];
      }
    }
    t.l = m, t.p = ge, t.b = h, t.f = u, m && (u = 1, t.m = p, t.d = v, t.n = g);
  } while (!u && (c || h < r.length));
  return h != r.length && a ? Kl(r, 0, h) : r.subarray(0, h);
}, x0 = /* @__PURE__ */ new Ut(0), Pr = function(e, t) {
  return e[t] | e[t + 1] << 8;
}, Yt = function(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, Wi = function(e, t) {
  return Yt(e, t) + Yt(e, t + 4) * 4294967296;
};
function A0(e, t) {
  return S0(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var nl = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), E0 = 0;
try {
  nl.decode(x0, { stream: !0 }), E0 = 1;
} catch {
}
var T0 = function(e) {
  for (var t = "", r = 0; ; ) {
    var n = e[r++], i = (n > 127) + (n > 223) + (n > 239);
    if (r + i > e.length) return {
      s: t,
      r: Kl(e, r - 1)
    };
    i ? i == 3 ? (n = ((n & 15) << 18 | (e[r++] & 63) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) - 65536, t += String.fromCharCode(55296 | n >> 10, 56320 | n & 1023)) : i & 1 ? t += String.fromCharCode((n & 31) << 6 | e[r++] & 63) : t += String.fromCharCode((n & 15) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) : t += String.fromCharCode(n);
  }
};
function Ou(e, t) {
  if (t) {
    for (var r = "", n = 0; n < e.length; n += 16384) r += String.fromCharCode.apply(null, e.subarray(n, n + 16384));
    return r;
  } else {
    if (nl) return nl.decode(e);
    var i = T0(e), s = i.s, r = i.r;
    return r.length && jt(8), s;
  }
}
var I0 = function(e, t) {
  return t + 30 + Pr(e, t + 26) + Pr(e, t + 28);
}, O0 = function(e, t, r) {
  return t ? Ou(e) : r ? r(e) : Ou(e, !0);
}, P0 = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
}, M0 = function(e, t, r) {
  var n = Pr(e, t + 28), i = Pr(e, t + 30), s = O0(e.subarray(t + 46, t + 46 + n), Pr(e, t + 8) & 2048, r), o = t + 46 + n, a = N0(e, o, i, Yt(e, t + 20), Yt(e, t + 24), Yt(e, t + 42)), l = a[0], c = a[1], u = a[2];
  return [
    Pr(e, t + 10),
    P0(Yt(e, t + 12)),
    l,
    c,
    s,
    o + i + Pr(e, t + 32),
    Yt(e, t + 38),
    u
  ];
}, N0 = function(e, t, r, n, i, s) {
  var o = n == 4294967295, a = i == 4294967295, l = s == 4294967295, c = t + r;
  if (o + a + l) {
    for (; t + 4 < c; t += 4 + Pr(e, t + 2)) if (Pr(e, t) == 1) return [
      o ? Wi(e, t + 4 + 8 * a) : n,
      a ? Wi(e, t + 4) : i,
      l ? Wi(e, t + 4 + 8 * (a + o)) : s,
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
  for (var r = /* @__PURE__ */ Object.create(null), n = e.length, i = n - 22; Yt(e, i) != 101010256; --i) (i < 0 || n - i > 65558) && jt(13);
  var s = Pr(e, i + 8), o = Yt(e, i + 16);
  if (Yt(e, i - 20) == 117853008) {
    var a = Wi(e, i - 12);
    Yt(e, a) == 101075792 && (s = Yt(e, a + 32), o = Wi(e, a + 48));
  }
  if (!s) return r;
  for (var l = t && t.filter, c = t && t.filenameDecoder, u = 0; u < s; ++u) {
    var d = M0(e, o, c), h = d[0], m = d[1], v = d[2], p = d[3], g = d[4], w = d[5], b = d[6], y = I0(e, d[7]);
    o = w, (o > n || y + v > n || h == 8 && p > v * 1032) && jt(13), (!l || l({
      name: g,
      compression: h,
      mtime: m,
      attrs: b,
      size: v,
      originalSize: p
    })) && (h ? h == 8 ? r[g] = A0(e.subarray(y, y + v), { out: new Ut(p) }) : jt(14, "unknown compression type " + h) : r[g] = Kl(e, y, y + v));
  }
  return r;
}
var Yl = {
  maxEntries: 4096,
  maxFileSize: 134217728,
  maxTotalSize: 402653184,
  maxRatio: 200,
  maxPackageSize: 536870912,
  maxManifestSize: 2097152
}, $0 = 101010256, C0 = 33639248, D0 = 67324752;
function zt(e, t) {
  return e.getUint16(t, !0);
}
function on(e, t) {
  return e.getUint32(t, !0);
}
function L0(e, t = Yl) {
  if (!(e instanceof Uint8Array)) throw new G("HMNG_BAD_ZIP", "The package is not a byte buffer.");
  if (e.length < 22) throw new G("HMNG_BAD_ZIP", "The file is too small to be an HMNG package.");
  if (e.length > t.maxPackageSize) throw new G("HMNG_TOO_LARGE", `The package is ${(e.length / 1048576).toFixed(1)} MB; the limit is ${Math.round(t.maxPackageSize / 1048576)} MB.`);
  const r = new DataView(e.buffer, e.byteOffset, e.byteLength), n = Math.max(0, e.length - 65557);
  let i = -1;
  for (let w = e.length - 22; w >= n; w--) if (r.getUint32(w, !0) === $0) {
    const b = zt(r, w + 20);
    if (w + 22 + b === e.length) {
      i = w;
      break;
    }
  }
  if (i < 0) throw new G("HMNG_BAD_ZIP", "The file is not a ZIP-compatible HMNG package.");
  const s = zt(r, i + 4), o = zt(r, i + 6), a = zt(r, i + 8), l = zt(r, i + 10), c = on(r, i + 12), u = on(r, i + 16);
  if (s !== 0 || o !== 0 || a !== l) throw new G("HMNG_BAD_ZIP", "Multi-disk archives are not supported.");
  if (l === 65535 || u === 4294967295 || c === 4294967295) throw new G("HMNG_BAD_ZIP", "ZIP64 archives are not supported. Rebuild the package without ZIP64.");
  if (l > t.maxEntries) throw new G("HMNG_TOO_LARGE", `The package has ${l} entries; the limit is ${t.maxEntries}.`);
  if (u + c > i) throw new G("HMNG_BAD_ZIP", "The ZIP central directory is outside the file.");
  const d = [], h = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set();
  let v = u, p = 0;
  const g = new TextDecoder("utf-8", { fatal: !0 });
  for (let w = 0; w < l; w++) {
    if (v + 46 > e.length || on(r, v) !== C0) throw new G("HMNG_BAD_ZIP", "The ZIP central directory is damaged.");
    const b = zt(r, v + 8), y = zt(r, v + 10), x = on(r, v + 16), k = on(r, v + 20), T = on(r, v + 24), P = zt(r, v + 28), H = zt(r, v + 30), $ = zt(r, v + 32), D = on(r, v + 42);
    if (v + 46 + P + H + $ > e.length) throw new G("HMNG_BAD_ZIP", "The ZIP central directory entry is truncated.");
    let B;
    try {
      B = g.decode(e.subarray(v + 46, v + 46 + P));
    } catch {
      throw new G("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (b & 1) throw new G("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${B}".`);
    if (y !== 0 && y !== 8) throw new G("HMNG_UNSUPPORTED_METHOD", `Unsupported compression method ${y} for "${B}".`);
    if (k === 4294967295 || T === 4294967295 || D === 4294967295) throw new G("HMNG_BAD_ZIP", "ZIP64 entries are not supported.");
    if (h0(B, "archive entry path"), h.has(B)) throw new G("HMNG_DUPLICATE_ENTRY", `Duplicate archive entry: "${B}".`);
    const Q = B.toLowerCase();
    if (m.has(Q)) throw new G("HMNG_DUPLICATE_ENTRY", `Archive entries differ only by case: "${B}".`);
    if (h.add(B), m.add(Q), T > t.maxFileSize) throw new G("HMNG_TOO_LARGE", `Entry "${B}" is too large (${T} bytes).`);
    if (k > e.length) throw new G("HMNG_BAD_ZIP", `Entry "${B}" has an invalid compressed size.`);
    if (y !== 0 && T > 0) {
      const Se = T / Math.max(k, 1);
      if (Se > t.maxRatio) throw new G("HMNG_TOO_LARGE", `Entry "${B}" exceeds the maximum compression ratio (${Math.round(Se)}:1).`);
    }
    if (p += T, p > t.maxTotalSize) throw new G("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
    if (D + 30 > e.length || on(r, D) !== D0) throw new G("HMNG_BAD_ZIP", `The local header for "${B}" is damaged.`);
    const J = zt(r, D + 6), N = zt(r, D + 8), se = zt(r, D + 26), ie = zt(r, D + 28);
    if (J & 1) throw new G("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${B}".`);
    if (N !== y) throw new G("HMNG_BAD_ZIP", `Compression method mismatch for "${B}".`);
    if (D + 30 + se + ie > e.length) throw new G("HMNG_BAD_ZIP", `The local header for "${B}" is truncated.`);
    let pe;
    try {
      pe = g.decode(e.subarray(D + 30, D + 30 + se));
    } catch {
      throw new G("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (pe !== B) throw new G("HMNG_BAD_ZIP", `Local and central entry names differ for "${B}".`);
    if (D + 30 + se + ie + k > e.length) throw new G("HMNG_BAD_ZIP", `Entry "${B}" data extends past the end of the file.`);
    d.push({
      name: B,
      flags: b,
      method: y,
      crc32: x,
      compressedSize: k,
      uncompressedSize: T,
      localHeaderOffset: D
    }), v += 46 + P + H + $;
  }
  return {
    entries: d,
    totalUncompressed: p
  };
}
function R0(e, t, r = Yl) {
  let n;
  try {
    n = z0(e);
  } catch (s) {
    throw new G("HMNG_BAD_ZIP", `The package could not be decompressed: ${s instanceof Error ? s.message : String(s)}`);
  }
  if (Object.keys(n).length !== t.entries.length) throw new G("HMNG_BAD_ZIP", "The archive entry count changed while reading.");
  let i = 0;
  for (const s of t.entries) {
    const o = n[s.name];
    if (!(o instanceof Uint8Array)) throw new G("HMNG_BAD_ZIP", `Entry "${s.name}" is missing after extraction.`);
    if (o.byteLength !== s.uncompressedSize) throw new G("HMNG_BAD_ZIP", `Entry "${s.name}" has an unexpected size.`);
    if (i += o.byteLength, i > r.maxTotalSize) throw new G("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
  }
  return n;
}
var F0 = /^(mimetype|hmng\.json|integrity\.json|index\/.*|META-INF\/.*|app\/.*)$/;
function so(e) {
  if (Array.isArray(e)) return e.map(so);
  if (e && typeof e == "object") {
    const t = {};
    for (const r of Object.keys(e).sort()) {
      const n = e[r];
      n !== void 0 && (t[r] = so(n));
    }
    return t;
  }
  return e;
}
function H0(e, t) {
  return JSON.stringify(so(e)) === JSON.stringify(so(t));
}
async function Gn(e, t = {}) {
  const r = {
    ...Yl,
    ...t.limits || {}
  }, n = L0(e, r), i = n.entries.map((N) => N.name);
  if (i[0] !== "mimetype") throw new G("HMNG_BAD_MIMETYPE", 'The first archive entry must be "mimetype".');
  if (n.entries[0].method !== 0) throw new G("HMNG_BAD_MIMETYPE", 'The "mimetype" entry must be stored without compression.');
  for (const N of i) if (!F0.test(N)) throw new G("HMNG_UNKNOWN_ENTRY", `Unknown top-level entry in package: "${N}".`);
  if (!i.includes("hmng.json")) throw new G("HMNG_MISSING_ENTRY", 'The package is missing "hmng.json".');
  if (!i.includes("index/modules.json")) throw new G("HMNG_MISSING_ENTRY", 'The package is missing "index/modules.json".');
  if (!i.includes("integrity.json")) throw new G("HMNG_MISSING_ENTRY", 'The package is missing "integrity.json".');
  const s = R0(e, n, r), o = s.mimetype;
  if (dr(o) !== "application/x-hummingos-package") throw new G("HMNG_BAD_MIMETYPE", 'The "mimetype" entry does not match the HMNG media type.');
  const a = s["hmng.json"];
  if (a.byteLength > r.maxManifestSize) throw new G("HMNG_TOO_LARGE", "The manifest is larger than the allowed limit.");
  let l;
  try {
    l = JSON.parse(dr(a));
  } catch (N) {
    throw new G("HMNG_MANIFEST_INVALID", `"hmng.json" is not valid JSON: ${N instanceof Error ? N.message : String(N)}`);
  }
  if (!l || typeof l != "object" || Array.isArray(l)) throw new G("HMNG_MANIFEST_INVALID", "The manifest must be a JSON object.");
  const c = Number(l.formatVersion);
  if (Number.isFinite(c) && c > 1) throw new G("HMNG_UNSUPPORTED_VERSION", `Unsupported HMNG format version ${c}. This runtime supports version 1.`);
  const u = l0(l);
  if (!u.ok || !u.manifest) throw new G("HMNG_MANIFEST_INVALID", `The manifest is not valid: ${u.errors.join("; ")}`);
  const d = u.manifest;
  for (const N of Cs(d.entry)) if (!s[N]) throw new G("HMNG_MISSING_ENTRY", `The entry file is missing: "${N}".`);
  if (d.icon && !s[d.icon]) throw new G("HMNG_MISSING_ENTRY", `The icon file is missing: "${d.icon}".`);
  const h = s["index/modules.json"];
  let m;
  try {
    m = JSON.parse(dr(h));
  } catch (N) {
    throw new G("HMNG_INDEX_INVALID", `"index/modules.json" is not valid JSON: ${N instanceof Error ? N.message : String(N)}`);
  }
  const v = o0.safeParse(m);
  if (!v.success) throw new G("HMNG_INDEX_INVALID", `The module index is not valid: ${v.error.issues.map((N) => N.message).join("; ")}`);
  const p = v.data;
  if (!H0(p.entry, d.entry)) throw new G("HMNG_INDEX_INVALID", "The module index entry does not match the manifest entry.");
  const g = /* @__PURE__ */ new Set();
  for (const N of p.modules) {
    if (g.has(N.id)) throw new G("HMNG_INDEX_INVALID", `Duplicate module id in the index: "${N.id}".`);
    if (g.add(N.id), !s[N.path]) throw new G("HMNG_INDEX_INVALID", `Index module file is missing: "${N.path}".`);
  }
  for (const N of p.assets) if (!s[N.path]) throw new G("HMNG_INDEX_INVALID", `Index asset file is missing: "${N.path}".`);
  const w = new Set(Cs(p.entry));
  for (const N of Cs(d.entry)) if (!w.has(N)) throw new G("HMNG_INDEX_INVALID", `The index does not list the entry file "${N}".`);
  const b = new Set(p.packages);
  for (const N of Object.keys(d.imports || {})) if (!b.has(N)) throw new G("HMNG_INDEX_INVALID", `The index packages list must include "${N}".`);
  const y = s["integrity.json"];
  let x;
  try {
    x = JSON.parse(dr(y));
  } catch (N) {
    throw new G("HMNG_INTEGRITY", `"integrity.json" is not valid JSON: ${N instanceof Error ? N.message : String(N)}`);
  }
  const k = a0.safeParse(x);
  if (!k.success) throw new G("HMNG_INTEGRITY", "The integrity record is not valid.");
  const T = k.data, P = i.filter((N) => N !== "mimetype" && N !== "integrity.json" && !N.startsWith("META-INF/"));
  for (const N of P) {
    const se = T.files[N];
    if (!se) throw new G("HMNG_INTEGRITY", `No integrity record for "${N}".`);
    const ie = s[N];
    if (se.size !== ie.byteLength) throw new G("HMNG_INTEGRITY", `Size mismatch for "${N}".`);
    if (await Eu(ie) !== se.sha256) throw new G("HMNG_INTEGRITY", `Checksum mismatch for "${N}". The package is corrupted or was changed.`);
  }
  for (const N of Object.keys(T.files)) if (!P.includes(N)) throw new G("HMNG_INTEGRITY", `The integrity record lists an unexpected file "${N}".`);
  const H = await Eu(y), $ = [];
  let D = !1, B = null, Q, J;
  if (d.signature) {
    D = !0;
    const N = d.signature.path || "META-INF/signature.json", se = s[N];
    if (!se) throw new G("HMNG_SIGNATURE_INVALID", `The signature file "${N}" is missing.`);
    let ie;
    try {
      ie = JSON.parse(dr(se));
    } catch {
      throw new G("HMNG_SIGNATURE_INVALID", "The signature file is not valid JSON.");
    }
    if (ie.algorithm !== "Ed25519") throw new G("HMNG_SIGNATURE_INVALID", `Unsupported signature algorithm "${String(ie.algorithm)}".`);
    if (!ie.publicKey || !ie.signature) throw new G("HMNG_SIGNATURE_INVALID", "The signature record is incomplete.");
    if (Q = typeof ie.publisher == "string" ? ie.publisher : void 0, J = typeof ie.keyId == "string" ? ie.keyId : void 0, t.verifySignature !== !1) {
      const pe = globalThis.crypto?.subtle;
      let Se = null;
      try {
        if (!pe) throw new Error("WebCrypto is not available.");
        const te = io(ie.publicKey), V = io(ie.signature), ue = await pe.importKey("raw", te, { name: "Ed25519" }, !1, ["verify"]);
        Se = await pe.verify("Ed25519", ue, V, y);
      } catch (te) {
        const V = te instanceof Error ? te.message : String(te);
        if (/not supported|unsupported|NotSupported|unrecognized|invalid algorithm|unknown/i.test(V) || !pe)
          Se = null, $.push("Ed25519 signature verification is not supported by this browser. The package is signed but its publisher could not be verified here.");
        else throw new G("HMNG_SIGNATURE_INVALID", `The package signature is not valid: ${V}`);
      }
      if (Se === !1) throw new G("HMNG_SIGNATURE_INVALID", "The package signature is not valid.");
      B = Se;
    }
  }
  return {
    manifest: d,
    files: s,
    moduleIndex: p,
    integrity: T,
    contentHash: H,
    signed: D,
    signatureValid: B,
    publisher: Q,
    keyId: J,
    warnings: $
  };
}
var Xl = [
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
      width: 790,
      height: 545,
      minWidth: 360,
      minHeight: 280
    },
    version: "1.2.0",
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
    iconFallback: "./assets/apps/Calculator/img/baked-icon.png",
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
    icon: "./assets/apps/About/img/icon.png",
    iconFallback: "./assets/apps/About/img/baked-icon.png",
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
    iconFallback: "./assets/apps/Studio/img/baked-icon.png",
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
], Gd = new Set(Xl.map((e) => e.id)), j0 = [
  "browser",
  "files",
  "console"
], B0 = [
  "browser",
  "files",
  "console",
  "settings"
], Z0 = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
];
function U0(e) {
  return e.runtime === "builtin" && e.component ? e.id === "browser" ? "HummingWeb" : e.component.charAt(0).toUpperCase() + e.component.slice(1) : e.id.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app";
}
function qd(e) {
  return e ? e.icon || e.iconFallback || `./assets/apps/${U0(e)}/img/icon.png` : "";
}
var W0 = "hummingos.custom-apps.v1", Pu = "legacyCustomAppsMigratedV1", Vd = 524288, G0 = 4194304, q0 = 64;
function Mu(e) {
  return Z0.includes(e) ? e : "Utilities";
}
function Nu(e, t) {
  const r = t[e];
  if (!r || r.byteLength > Vd) return "";
  const n = Ao(e);
  return /^image\//i.test(n) ? `data:${n};base64,${ns(r)}` : "";
}
function V0(e) {
  const t = {};
  let r = 0, n = 0;
  for (const [i, s] of Object.entries(e || {})) {
    if (typeof s != "string") continue;
    const o = String(i).replace(/\\/g, "/").replace(/^\.?\//, "");
    if (!(!o || o.includes("..") || o.startsWith("/") || /\0/.test(o)) && /\.(html?|css|js|mjs|json|txt|md|svg|png|jpe?g|webp|gif|ico|wasm)$/i.test(o)) {
      if (/\.(png|jpe?g|webp|gif|ico|wasm)$/i.test(o) && /^data:/i.test(s) ? r += Math.floor(s.length * 0.75) : r += s.length, ++n > q0) throw new Error("The app has too many files (maximum 64).");
      if (r > G0) throw new Error("The app files are larger than 4 MB. Use an HMNG package for larger apps.");
      t[o] = s;
    }
  }
  return t;
}
var J0 = class {
  registry;
  storage;
  constructor(e, t) {
    this.registry = e, this.storage = t;
  }
  async inspectHmng(e) {
    const t = await Gn(e), r = t.manifest, n = this.registry.find(r.id) || null, i = new Set(n?.source === "installed" ? n.grantedPermissions || [] : []), s = n ? r.permissions.filter((o) => !i.has(o)) : [];
    return {
      manifest: r,
      declaredPermissions: r.permissions,
      icon: r.icon ? Nu(r.icon, t.files) : "",
      size: e.byteLength,
      signed: t.signed,
      signatureValid: t.signatureValid,
      publisher: t.publisher,
      warnings: t.warnings,
      existing: n,
      updateAddsPermissions: s
    };
  }
  recordFromManifest(e, t, r, n, i, s, o) {
    return {
      id: e.id,
      name: e.name,
      description: e.description || "Installed HMNG application",
      icon: t || "",
      mark: (e.name.trim().charAt(0) || "A").toUpperCase(),
      category: Mu(e.category),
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
      grantedPermissions: e.permissions.filter((a) => n.includes(a)),
      source: "installed",
      favorite: i?.favorite ?? !1,
      packageSize: r,
      installedAt: i?.installedAt || Date.now(),
      updatedAt: Date.now(),
      publisher: o,
      signed: s,
      manifest: e,
      status: "installed"
    };
  }
  async installHmng(e, t = {}) {
    if (!(e instanceof Uint8Array)) throw new G("HMNG_BAD_REQUEST", "The package data is missing.");
    if (!this.storage) throw new G("HMNG_INSTALL_FAILED", "Application storage is not available.");
    const r = await Gn(e), n = r.manifest;
    if (Gd.has(n.id)) throw new G("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const i = this.registry.find(n.id) || null;
    if (i && i.source === "builtin") throw new G("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const s = n.permissions, o = t.permissions ? s.filter((u) => t.permissions.includes(u)) : i?.grantedPermissions ? s.filter((u) => i.grantedPermissions.includes(u)) : s, a = n.icon ? Nu(n.icon, r.files) : "", l = this.recordFromManifest(n, a, e.byteLength, o, i, r.signed && r.signatureValid === !0, r.publisher), c = {
      ...l,
      status: "installing"
    };
    i || await this.registry.saveInstalled(c);
    try {
      await this.storage.appWritePackage(n.id, e);
    } catch (u) {
      throw i || await this.registry.removeInstalled(n.id), new G("HMNG_INSTALL_FAILED", "The application package could not be saved: " + (u instanceof Error ? u.message : String(u)));
    }
    return await this.registry.saveInstalled(l), i && await this.storage.setSystemMetadata?.("appUpdated:" + n.id, Date.now()), l;
  }
  async installHtml(e, t = {}) {
    const r = String(e.name || "").trim().slice(0, 60);
    if (!r) throw new Error("Enter an app name first.");
    const n = V0(e.files || {});
    e.html && !n["index.html"] && (n["index.html"] = e.html);
    const i = e.entry && n[e.entry] ? e.entry : n["index.html"] ? "index.html" : Object.keys(n).find((h) => /\.html?$/i.test(h));
    if (!i || !n[i]) throw new Error("An HTML application needs an index.html file.");
    const s = e.id ? this.registry.find(e.id) : null, o = new Set(this.registry.getAll().map((h) => h.id)), a = e.id && /^(custom-[a-z0-9-]+|[a-z0-9][a-z0-9-]*(?:\.[a-z0-9][a-z0-9-]*)+)$/i.test(e.id) ? e.id : "custom-" + (r.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app");
    let l = a, c = 2;
    for (; !s && o.has(l); ) l = a + "-" + c++;
    const u = typeof e.icon == "string" && /^data:image\//i.test(e.icon) && e.icon.length < Vd ? e.icon : s?.icon || "", d = {
      id: l,
      name: r,
      description: String(e.description || "").trim().slice(0, 160) || "HTML application",
      icon: u,
      mark: r.charAt(0).toUpperCase() || "A",
      category: Mu(e.category),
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
          const i = new Uint8Array(await n.arrayBuffer()), s = await Gn(i), o = (r.grantedPermissions || []).filter((l) => s.manifest.permissions.includes(l)), a = this.recordFromManifest(s.manifest, r.icon || "", i.byteLength, o, r, s.signed && s.signatureValid === !0, s.publisher);
          await this.registry.saveInstalled(a), e += 1;
          continue;
        }
      } catch {
      }
      await this.registry.removeInstalled(r.id), await this.storage?.appRemoveAll(r.id);
    }
    return e;
  }
  async migrateLegacyCustomApps() {
    if (!this.storage?.storePut || await this.storage.getSystemMetadata?.(Pu, !1) === !0) return 0;
    let e = 0;
    try {
      const t = localStorage.getItem(W0), r = t ? JSON.parse(t) : [];
      if (Array.isArray(r)) for (const n of r) {
        if (!n || typeof n.id != "string" || !/^custom-[a-z0-9-]+$/i.test(n.id) || typeof n.name != "string" || this.registry.find(n.id)) continue;
        const i = {};
        for (const [s, o] of Object.entries(n.files || {})) typeof o == "string" && (i[String(s).replace(/\\/g, "/").replace(/^\.?\//, "")] = o);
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
    return await this.storage.setSystemMetadata?.(Pu, !0), e;
  }
}, As = "apps";
function zu(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.id == "string" && typeof t.name == "string" && (t.runtime === "html" || t.runtime === "hmng");
}
var K0 = class {
  storage;
  installed = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.installed = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(As);
      this.installed = e.filter(zu).filter((t) => t.status !== "installing").sort((t, r) => t.name.localeCompare(r.name));
    } catch (e) {
      console.warn("[HummingOS] Installed application registry could not be read", e);
    }
    return this.installed;
  }
  getInstalled() {
    return this.installed.slice();
  }
  getAll() {
    return [...Xl, ...this.installed.filter((e) => !Gd.has(e.id))];
  }
  find(e) {
    return this.getAll().find((t) => t.id === e);
  }
  async saveInstalled(e) {
    if (!this.storage?.storePut) throw new Error("Application storage is not available.");
    await this.storage.storePut(As, e);
    const t = this.installed.findIndex((r) => r.id === e.id);
    t >= 0 ? this.installed[t] = e : this.installed.push(e), this.installed.sort((r, n) => r.name.localeCompare(n.name));
  }
  async removeInstalled(e) {
    this.storage?.storeDelete && await this.storage.storeDelete(As, e), this.installed = this.installed.filter((t) => t.id !== e);
  }
  async listIncomplete() {
    if (!this.storage?.storeGetAll) return [];
    try {
      return (await this.storage.storeGetAll(As)).filter(zu).filter((e) => e.status === "installing");
    } catch {
      return [];
    }
  }
};
function Y0(e) {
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
        return s ? i.filter((o) => o.startsWith(s)) : i;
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
var Gi = [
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
], X0 = {
  "blue-hour": "blue-abstract",
  "mountain-dusk": "cloudy-lake-mountains",
  pine: "foggy-forest",
  plum: "sunset",
  slate: "ocean-horizon"
}, Jd = [
  75,
  80,
  90,
  100,
  110,
  125,
  150
], Kd = [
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
], Q0 = [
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
], ek = [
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
], tk = {
  settings: "Settings",
  files: "Files",
  calculator: "Calculator",
  about: "About",
  console: "Console"
};
function il() {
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
function rk(e) {
  const t = il();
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
    zoomLevel: Jd.includes(Number(e.zoomLevel)) ? Number(e.zoomLevel) : 100,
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
function Ql(e) {
  return Gi.find((t) => t.id === e) || Gi.find((t) => t.id === X0[e]) || Gi[0];
}
function Yd(e) {
  return `./assets/wallpapers/${Ql(e).file}`;
}
function Fn(e) {
  return e && typeof e == "object" && "message" in e ? String(e.message || "Unknown error") : String(e);
}
function $u(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
var nk = class {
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
    return f(this.#t);
  }
  set ready(e) {
    A(this.#t, e, !0);
  }
  #r = /* @__PURE__ */ W(Ze(il()));
  get prefs() {
    return f(this.#r);
  }
  set prefs(e) {
    A(this.#r, e, !0);
  }
  #e = /* @__PURE__ */ W(Ze(Xl.slice()));
  get apps() {
    return f(this.#e);
  }
  set apps(e) {
    A(this.#e, e, !0);
  }
  #o = /* @__PURE__ */ W(Ze([]));
  get accounts() {
    return f(this.#o);
  }
  set accounts(e) {
    A(this.#o, e, !0);
  }
  #i = /* @__PURE__ */ W(null);
  get activeAccountId() {
    return f(this.#i);
  }
  set activeAccountId(e) {
    A(this.#i, e, !0);
  }
  #s = /* @__PURE__ */ W(!1);
  get signedIn() {
    return f(this.#s);
  }
  set signedIn(e) {
    A(this.#s, e, !0);
  }
  #n = /* @__PURE__ */ W(!1);
  get startupLock() {
    return f(this.#n);
  }
  set startupLock(e) {
    A(this.#n, e, !0);
  }
  #a = /* @__PURE__ */ W(!1);
  get signInRequired() {
    return f(this.#a);
  }
  set signInRequired(e) {
    A(this.#a, e, !0);
  }
  #l = /* @__PURE__ */ W(!1);
  get signInPromptOpen() {
    return f(this.#l);
  }
  set signInPromptOpen(e) {
    A(this.#l, e, !0);
  }
  #h = /* @__PURE__ */ W(Ze([]));
  get windows() {
    return f(this.#h);
  }
  set windows(e) {
    A(this.#h, e, !0);
  }
  #f = /* @__PURE__ */ W(null);
  get focusedId() {
    return f(this.#f);
  }
  set focusedId(e) {
    A(this.#f, e, !0);
  }
  #g = /* @__PURE__ */ W(Ze([]));
  get files() {
    return f(this.#g);
  }
  set files(e) {
    A(this.#g, e, !0);
  }
  #d = /* @__PURE__ */ W(Ze({}));
  get iconPositions() {
    return f(this.#d);
  }
  set iconPositions(e) {
    A(this.#d, e, !0);
  }
  #v = /* @__PURE__ */ W(!1);
  get launcherOpen() {
    return f(this.#v);
  }
  set launcherOpen(e) {
    A(this.#v, e, !0);
  }
  #c = /* @__PURE__ */ W("Favorites");
  get launcherCategory() {
    return f(this.#c);
  }
  set launcherCategory(e) {
    A(this.#c, e, !0);
  }
  #w = /* @__PURE__ */ W("");
  get launcherQuery() {
    return f(this.#w);
  }
  set launcherQuery(e) {
    A(this.#w, e, !0);
  }
  #m = /* @__PURE__ */ W(!1);
  get quickOpen() {
    return f(this.#m);
  }
  set quickOpen(e) {
    A(this.#m, e, !0);
  }
  #p = /* @__PURE__ */ W(Ze({
    open: !1,
    x: 0,
    y: 0
  }));
  get contextMenu() {
    return f(this.#p);
  }
  set contextMenu(e) {
    A(this.#p, e, !0);
  }
  #_ = /* @__PURE__ */ W(Ze({
    visible: !1,
    reason: "signin",
    ask: !1,
    error: "",
    busy: !1
  }));
  get lock() {
    return f(this.#_);
  }
  set lock(e) {
    A(this.#_, e, !0);
  }
  #y = /* @__PURE__ */ W(null);
  get installPrompt() {
    return f(this.#y);
  }
  set installPrompt(e) {
    A(this.#y, e, !0);
  }
  #k = /* @__PURE__ */ W(null);
  get confirmPrompt() {
    return f(this.#k);
  }
  set confirmPrompt(e) {
    A(this.#k, e, !0);
  }
  #b = /* @__PURE__ */ W(Ze([]));
  get notifications() {
    return f(this.#b);
  }
  set notifications(e) {
    A(this.#b, e, !0);
  }
  #u = /* @__PURE__ */ W(Ze({
    message: "",
    visible: !1,
    tone: "info"
  }));
  get toast() {
    return f(this.#u);
  }
  set toast(e) {
    A(this.#u, e, !0);
  }
  #S = /* @__PURE__ */ W(Ze({
    time: "",
    date: ""
  }));
  get clock() {
    return f(this.#S);
  }
  set clock(e) {
    A(this.#S, e, !0);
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
  constructor(e = {}) {
    this.storage = e.storage || null, this.onExit = e.onExit || (() => {
    }), this.bootLog = Array.isArray(e.bootLog) ? e.bootLog : [], this.mode = String(e.mode || "javascript"), this.version = String(e.version || "2.0.0"), this.registry = new K0(this.storage), this.installer = new J0(this.registry, this.storage), this.accountService = new _m(this.storage);
    const t = rk(e.initialState?.prefs);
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
      }, this.startupLock = !1)), this.storage?.opfsAvailable === !1 && console.info("[HummingOS] OPFS is not available. Application packages use IndexedDB storage."), this.startAutoLock(), this.ready = !0;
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
    return B0.map((e) => this.apps.find((t) => t.id === e)).filter((e) => !!e);
  }
  get desktopApps() {
    return j0.map((e) => this.apps.find((t) => t.id === e)).filter((e) => !!e);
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
    return this.apps.find((t) => t.id === e);
  }
  async refreshApps() {
    await this.registry.load(), this.apps = this.registry.getAll();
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
    const t = Jd.includes(Number(e)) ? Number(e) : 100;
    if (t === this.prefs.zoomLevel) return;
    const r = this.viewportWidth, n = this.viewportHeight;
    this.prefs.zoomLevel = t, this.fitWindows({
      oldWidth: r,
      oldHeight: n
    }), this.savePrefs();
  }
  fitWindows(e) {
    const t = this.viewportWidth, r = this.viewportHeight, n = e ? t / e.oldWidth : 1, i = e ? r / e.oldHeight : 1, s = Math.max(260, t - 8), o = Math.max(200, r - 50), a = (l) => {
      l.width = Math.max(260, Math.min(s, l.width)), l.height = Math.max(200, Math.min(o, l.height)), l.left = Math.max(4, Math.min(Math.max(4, t - l.width - 4), l.left)), l.top = Math.max(30, Math.min(Math.max(30, r - 48 - l.height), l.top));
    };
    for (const l of this.windows)
      l.maximized || (e && (l.left *= n, l.top *= i, l.width *= n, l.height *= i), a(l), l.restore && (e && (l.restore.left *= n, l.restore.top *= i, l.restore.width *= n, l.restore.height *= i), a(l.restore)));
  }
  resetPrefs() {
    const e = this.prefs.userName, t = this.activeAccountId, r = this.viewportWidth, n = this.viewportHeight;
    this.prefs = {
      ...il(),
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
    this.prefs.wallpaper = Ql(e).id, this.savePrefs();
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
    const t = e === "computer" ? "files" : e === "appwriter" ? "appstudio" : e, r = this.windows.find((m) => m.appId === t);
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
    const i = this.viewportWidth, s = this.viewportHeight, o = Math.max(300, i - 28), a = Math.max(220, s - 100), l = Math.min(n.window.width || 760, o), c = Math.min(n.window.height || 540, a), u = this.windows.length % 5 * 14, d = Math.max(44, Math.min(s - c - 65, (s - c - 44) / 2 + 34 + u)), h = {
      id: "w" + ++this.serial,
      appId: n.id,
      title: n.name,
      left: Math.max(10, (i - l) / 2 + u),
      top: d,
      width: l,
      height: c,
      minimized: !1,
      maximized: !1,
      z: ++this.topZ
    };
    this.windows = [...this.windows, h], this.focusedId = h.id, this.ensureBuiltinStyles(n);
  }
  ensureBuiltinStyles(e) {
    if (e.runtime !== "builtin" || !e.component) return Promise.resolve();
    const t = tk[e.component];
    if (!t) return Promise.resolve();
    const r = "hummingos-app-style-" + e.component;
    if (document.getElementById(r)) return Promise.resolve();
    const n = this.stylePromises.get(r);
    if (n) return n;
    const i = (async () => {
      try {
        const s = await fetch(`./assets/apps/${t}/index.html?v=${encodeURIComponent(this.version)}`, { cache: "no-cache" });
        if (!s.ok) return;
        const o = await s.text(), a = new DOMParser().parseFromString(o, "text/html"), l = Array.from(a.querySelectorAll("style")).map((u) => u.textContent || "").join(`
`);
        if (!l.trim()) return;
        const c = document.createElement("style");
        c.id = r, c.textContent = l, document.head.append(c);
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
      this.lock.error = Fn(r);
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
    const r = await km(t);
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
      return this.showToast("Could not import HTML app: " + Fn(r), "error"), null;
    }
  }
  async promptInstallHmng(e, t = "application.hmng") {
    try {
      const r = await this.installer.inspectHmng(e), n = r.manifest, i = !!r.existing, s = i ? r.updateAddsPermissions : n.permissions;
      if (!s.length) {
        const o = i ? r.existing?.grantedPermissions || [] : n.permissions, a = await this.installer.installHmng(e, {
          permissions: o,
          fileName: t
        });
        return await this.refreshApps(), this.showToast((i ? "Updated " : "Installed ") + a.name), {
          installed: !0,
          id: a.id,
          name: a.name
        };
      }
      return await new Promise((o) => {
        this.installPrompt = {
          manifest: n,
          inspection: r,
          bytes: e,
          fileName: t,
          requested: n.permissions,
          selected: s.slice(),
          updating: i,
          resolve: o
        };
      });
    } catch (r) {
      const n = Fn(r);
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
        const r = Fn(t);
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
      this.showToast(Fn(r), "error");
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
        this.showToast(Fn(r), "error");
      }
  }
  async verifyPackage(e) {
    try {
      const t = await Gn(e);
      return {
        ok: !0,
        message: t.manifest.name + " " + t.manifest.version + " is a valid HMNG package."
      };
    } catch (t) {
      return {
        ok: !1,
        message: Fn(t)
      };
    }
  }
  createHostBridge(e, t, r) {
    return Y0({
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
          const o = await (await n.getCachedAsset("assets/platform/react.js", this.version)).text();
          if (o) return "data:text/javascript;charset=utf-8;base64," + $u(new TextEncoder().encode(o));
        } catch {
        }
        const i = await fetch(`./assets/platform/react.js?v=${encodeURIComponent(this.version)}`, { cache: "force-cache" });
        if (!i.ok) throw new Error("HTTP " + i.status);
        const s = await i.text();
        return "data:text/javascript;charset=utf-8;base64," + $u(new TextEncoder().encode(s));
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
      return localStorage.setItem(e, JSON.stringify(t)), !0;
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
}, ec = /* @__PURE__ */ new Map();
function ik(e, t) {
  ec.set(e, t);
}
function sk(e) {
  ec.delete(e);
}
function ya(e) {
  return e ? ec.get(e) : void 0;
}
var ok = /* @__PURE__ */ U('<header class="os-topbar"><div class="os-top-left"><div class="os-brand"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/><span>HummingOS</span></div> <button class="os-top-button">Activities</button> <span class="os-top-separator"></span> <span class="os-workspace-label">Desktop</span></div> <div class="os-top-right"><button class="os-top-button os-status"><span>◖◗</span> <span> </span></button> <button class="os-clock" aria-label="Quick settings and clock"><strong> </strong> <small> </small></button></div></header>');
function ak(e, t) {
  ot(t, !0);
  var r = ok(), n = E(r), i = _(E(n), 2);
  Xt(4), S(n);
  var s = _(n, 2), o = E(s), a = _(E(o), 2), l = R(a, !0);
  S(o);
  var c = _(o, 2), u = E(c), d = R(u, !0), h = _(u, 2), m = R(h, !0);
  S(c), S(s), S(r), ee(() => {
    C(l, t.controller.networkInfo.protocol), C(d, t.controller.clock.time), C(m, t.controller.clock.date);
  }), z("click", i, () => t.controller.toggleLauncher()), z("click", o, () => t.controller.requestSignIn()), z("click", c, () => t.controller.toggleQuick()), F(e, r), at();
}
xt(["click"]);
var lk = /* @__PURE__ */ U('<img alt="" draggable="false"/>');
function pi(e, t) {
  ot(t, !0);
  const r = /* @__PURE__ */ Ae(() => qd(t.app));
  var n = mn(), i = ht(n), s = (o) => {
    var a = lk();
    ee(() => ce(a, "src", f(r))), F(o, a);
  };
  fe(i, (o) => {
    f(r) && o(s);
  }), F(e, n), at();
}
function tc() {
  const e = document.querySelector("#os-workspace");
  return e ? {
    width: e.clientWidth,
    height: e.clientHeight
  } : {
    width: window.innerWidth,
    height: Math.max(200, window.innerHeight - 44)
  };
}
function oo(e, t, r = 82, n = 88) {
  const i = tc(), s = 4, o = Math.max(s, i.width - r - s), a = Math.max(s, i.height - n - s);
  return {
    x: Math.round(Math.max(s, Math.min(o, e))),
    y: Math.round(Math.max(s, Math.min(a, t)))
  };
}
function Xd(e, t) {
  const r = tc(), n = 82, i = 88, s = Math.max(1, Math.floor((r.width - 36 + 12) / 94)), o = Math.max(1, Math.floor((r.height - 36 + 12) / 100)), a = {};
  return e.forEach((l, c) => {
    let u = 18, d = 18;
    t === "right" ? (u = r.width - 18 - n - Math.floor(c / o) * 94, d = 18 + c % o * 100) : t === "left" ? (u = 18 + Math.floor(c / o) * 94, d = 18 + c % o * 100) : (u = 18 + c % s * 94, d = 18 + Math.floor(c / s) * 100), a[l] = oo(u, d, n, i);
  }), a;
}
function ck(e, t) {
  if (!(t && e.every((n) => t[n] && Number.isFinite(Number(t[n].x)) && Number.isFinite(Number(t[n].y))))) return Xd(e, "left");
  const r = {};
  for (const n of e) r[n] = oo(Number(t[n].x), Number(t[n].y));
  return r;
}
var uk = /* @__PURE__ */ U('<button><span class="os-app-icon"><!></span> <small> </small></button>'), fk = /* @__PURE__ */ U('<div class="os-desktop-icons"></div>');
function dk(e, t) {
  ot(t, !0);
  const r = /* @__PURE__ */ Ae(() => t.controller.desktopApps.map((w) => w.id));
  let n = /* @__PURE__ */ W(null), i = /* @__PURE__ */ W(Ze({})), s = /* @__PURE__ */ W(null), o = null, a = null, l;
  function c(w, b) {
    return f(r).every((y) => w[y] && b[y] && w[y].x === b[y].x && w[y].y === b[y].y);
  }
  vr(() => {
    const w = ck(f(r), t.controller.iconPositions);
    c(w, f(i)) || A(i, w, !0);
  }), vr(() => {
    t.controller.prefs.zoomLevel, requestAnimationFrame(() => {
      f(s) || p();
    });
  });
  function u(w) {
    A(i, w, !0), t.controller.saveIconPositions(w);
  }
  function d(w, b) {
    if (w.button !== 0) return;
    w.stopPropagation();
    const y = f(i)[b] || {
      x: 18,
      y: 18
    };
    A(s, {
      id: b,
      pointerId: w.pointerId,
      startX: w.clientX,
      startY: w.clientY,
      originX: y.x,
      originY: y.y,
      moved: !1
    }, !0), A(n, b, !0);
    try {
      w.currentTarget.setPointerCapture(w.pointerId);
    } catch {
    }
  }
  function h(w) {
    if (!f(s) || w.pointerId !== f(s).pointerId) return;
    const b = t.controller.uiScale || 1, y = (w.clientX - f(s).startX) / b, x = (w.clientY - f(s).startY) / b;
    if (!f(s).moved && Math.hypot(y, x) < 5) return;
    f(s).moved || (A(s, {
      ...f(s),
      moved: !0
    }, !0), o = f(s).id), w.preventDefault();
    const k = oo(f(s).originX + y, f(s).originY + x, 82, 88);
    A(i, {
      ...f(i),
      [f(s).id]: k
    }, !0);
  }
  function m(w) {
    if (!f(s) || w.pointerId !== f(s).pointerId) return;
    const b = f(s);
    A(s, null), A(n, null);
    try {
      w.currentTarget.releasePointerCapture(w.pointerId);
    } catch {
    }
    b.moved && (u({ ...f(i) }), a = setTimeout(() => {
      o = null;
    }, 500));
  }
  function v(w) {
    if (o === w) {
      o = null;
      return;
    }
    t.controller.openApp(w);
  }
  function p() {
    const w = {};
    for (const b of f(r)) {
      const y = f(i)[b] || {
        x: 18,
        y: 18
      };
      w[b] = oo(y.x, y.y, 82, 88);
    }
    c(w, f(i)) || u(w);
  }
  br(() => {
    window.addEventListener("resize", p);
  }), _i(() => {
    window.removeEventListener("resize", p), a && clearTimeout(a);
  });
  var g = fk();
  Xe(g, 21, () => t.controller.desktopApps, (w) => w.id, (w, b) => {
    const y = /* @__PURE__ */ Ae(() => f(i)[f(b).id] || {
      x: 18,
      y: 18
    });
    var x = uk();
    let k;
    var T = E(x), P = E(T);
    pi(P, { get app() {
      return f(b);
    } }), S(T);
    var H = _(T, 2), $ = R(H, !0);
    S(x), ee(() => {
      k = He(x, 1, "os-desktop-icon", null, k, { dragging: f(n) === f(b).id }), ce(x, "data-desktop-app", f(b).id), Jn(x, `left:${f(y).x}px;top:${f(y).y}px`), ce(x, "aria-label", f(b).name), ce(T, "data-app-icon", f(b).id), C($, f(b).name);
    }), z("pointerdown", x, (D) => d(D, f(b).id)), z("pointermove", x, h), z("pointerup", x, m), Yr("pointercancel", x, m), Yr("dragstart", x, (D) => D.preventDefault()), z("dblclick", x, () => v(f(b).id)), F(w, x);
  }), S(g), Qe(g, (w) => l = w, () => l), F(e, g), at();
}
xt([
  "pointerdown",
  "pointermove",
  "pointerup",
  "dblclick"
]);
var hk = /* @__PURE__ */ U('<iframe class="hummingweb-app-frame" title="HummingWeb Browser" loading="eager" allow="fullscreen; autoplay; clipboard-read; clipboard-write"></iframe>');
function pk(e, t) {
  ot(t, !0);
  let r;
  const n = "hummingweb-theme-20261221-42";
  function i(c, ...u) {
    try {
      const d = r?.contentWindow;
      if (d && typeof d[c] == "function")
        return d[c](...u), !0;
    } catch {
    }
    try {
      r?.contentWindow?.postMessage({
        type: "hummingos-browser-command",
        action: c,
        detail: u[0]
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
    cycle: (c) => i("HummingWebCycleTab", c)
  };
  function o() {
    try {
      r?.contentWindow?.postMessage?.({
        type: "hummingos-theme",
        theme: t.controller.prefs.theme
      }, location.origin);
    } catch {
    }
  }
  function a(c) {
    if (c.source !== r?.contentWindow) return;
    const u = c.data;
    !u || typeof u != "object" || (u.type === "humming-extension-log" && console.debug("[HummingWeb extension]", u), u.type === "hummingos-theme-request" && o());
  }
  vr(() => {
    t.controller.prefs.theme, o();
  }), br(() => {
    ik(t.win.id, s), window.addEventListener("message", a);
  }), _i(() => {
    sk(t.win.id), window.removeEventListener("message", a);
    try {
      r && (r.src = "about:blank");
    } catch {
    }
  });
  var l = hk();
  ce(l, "src", `./assets/apps/HummingWeb/index.html?v=${n}`), Qe(l, (c) => r = c, () => r), Yr("load", l, o), Dv(l), F(e, l), at();
}
var vk = /* @__PURE__ */ U("<span>⌂　Home</span>"), mk = /* @__PURE__ */ U('<button type="button" class="files-up" title="Up one folder">↑</button> <span class="files-path"> </span> <button type="button" class="files-refresh" title="Refresh">⟳</button>', 1), gk = /* @__PURE__ */ U('<input class="files-search" type="search" placeholder="Search workspace" aria-label="Search workspace"/> <button type="button" data-file-new="">New file</button>', 1), wk = /* @__PURE__ */ U('<input class="files-new-name" type="text" placeholder="Name" aria-label="New file name"/> <button type="button" data-root-new-file="">New file</button> <input class="files-new-name" type="text" placeholder="Folder" aria-label="New folder name"/> <button type="button" data-root-new-folder="">New folder</button>', 1), Cu = /* @__PURE__ */ U('<button type="button"><span> </span> <small> </small></button>'), _k = /* @__PURE__ */ U('<div class="file-row-head"><span>Name</span><span>Modified</span></div> <!>', 1), bk = /* @__PURE__ */ U('<div class="files-empty"><span>▱</span><b>No files yet</b><small>Create a text file or import one from your device.</small></div>'), yk = /* @__PURE__ */ U("<span>▤</span> <p>Select a file to preview it.</p>", 1), kk = /* @__PURE__ */ U("<span>◌</span> <p>Loading file from virtual storage…</p>", 1), Sk = /* @__PURE__ */ U("<span>⚠</span> <p>Could not read this file.</p> <small> </small>", 1), xk = /* @__PURE__ */ U('<div class="file-detail-top"><b> </b> <span><button type="button" data-file-download="">↓ Download</button> <button type="button" data-file-delete="">Delete</button></span></div> <textarea id="file-text" spellcheck="false"></textarea> <div class="file-detail-bottom"><small id="file-status"> </small> <button type="button" data-file-save="">Save</button></div>', 1), Ak = /* @__PURE__ */ U('<section class="files-list" id="files-list"><!></section> <section id="file-detail"><!></section>', 1), Ek = /* @__PURE__ */ U('<div class="files-empty"><span>◌</span><b>Loading file system…</b></div>'), Tk = /* @__PURE__ */ U('<div class="files-empty"><span>⚠</span><b>Could not list this folder.</b><small> </small></div>'), Ik = /* @__PURE__ */ U('<div class="file-row-head"><span>Name</span><span>Size / Type</span></div> <!>', 1), Ok = /* @__PURE__ */ U('<div class="files-empty"><span>▱</span><b>This folder is empty</b></div>'), Pk = /* @__PURE__ */ U("<span>▤</span> <p>Select a file to view or edit it. Open files include the HummingOS desktop files and application files.</p>", 1), Mk = /* @__PURE__ */ U("<span>◌</span> <p>Loading file…</p>", 1), Nk = /* @__PURE__ */ U('<div class="file-detail-top"><b> </b> <span><button type="button" data-root-download="">↓ Download</button> <button type="button" data-root-delete="">Delete</button></span></div> <p class="files-binary-note"> </p>', 1), zk = /* @__PURE__ */ U('<p class="files-root-error" role="alert"> </p>'), $k = /* @__PURE__ */ U('<div class="file-detail-top"><b> </b> <span><button type="button" data-root-download="">↓ Download</button> <button type="button" data-root-delete="">Delete</button></span></div> <!> <textarea id="root-file-text" spellcheck="false"></textarea> <div class="file-detail-bottom"><small id="root-file-status"> </small> <button type="button" data-root-save=""> </button></div>', 1), Ck = /* @__PURE__ */ U('<section class="files-list files-root-list" id="files-root-list"><!></section> <section><!></section>', 1), Dk = /* @__PURE__ */ U('<div class="files-app"><div class="files-toolbar"><div class="files-breadcrumb"><!></div> <div class="files-toolbar-actions"><!> <button type="button" data-file-import="">Import</button> <input id="file-import" type="file" multiple="" hidden=""/></div></div> <div class="files-content"><aside><b>Places</b> <button type="button" data-files-view="workspace">Home</button> <button type="button" data-files-view="root">Root file system</button> <small>Storage</small> <em> </em> <small> </small> <em> </em></aside> <!></div> <div class="files-foot"><span> </span><span> </span></div></div>');
function Lk(e, t) {
  ot(t, !0);
  let r = /* @__PURE__ */ W(null), n = /* @__PURE__ */ W(null), i = /* @__PURE__ */ W(""), s = /* @__PURE__ */ W(!1), o = /* @__PURE__ */ W(""), a = /* @__PURE__ */ W(""), l = /* @__PURE__ */ W(""), c, u = null, d = /* @__PURE__ */ W("workspace"), h = /* @__PURE__ */ W(Ze([])), m = /* @__PURE__ */ W(""), v = /* @__PURE__ */ W(!1), p = /* @__PURE__ */ W(""), g = /* @__PURE__ */ W(null), w = /* @__PURE__ */ W(""), b = /* @__PURE__ */ W(!1), y = /* @__PURE__ */ W(""), x = /* @__PURE__ */ W(!1), k = /* @__PURE__ */ W(""), T = /* @__PURE__ */ W("");
  const P = /* @__PURE__ */ Ae(() => f(n) ?? t.controller.files), H = /* @__PURE__ */ Ae(() => t.controller.files.find((j) => j.id === f(r)) || null), $ = /* @__PURE__ */ Ae(() => t.controller.storage?.opfsAvailable ? "OPFS file contents" : "IndexedDB file contents"), D = /* @__PURE__ */ Ae(() => f(h).find((j) => j.key === f(g)) || null);
  function B(j) {
    const q = String(j || "").replace(/\.cache$/i, "");
    return /\.(txt|md|json|html?|css|js|mjs|cjs|ts|tsx|jsx|csv|xml|svg|log|yaml|yml|toml|ini|conf|cfg|sh|map|webmanifest)$/i.test(q);
  }
  function Q() {
    return t.controller.storage;
  }
  function J(j, q) {
    return (j ? j.replace(/\/+$/, "") + "/" : "") + q;
  }
  async function N(j = f(m)) {
    const q = Q();
    if (A(m, j, !0), A(g, null), A(w, ""), A(p, ""), A(b, !1), !q?.vfsList) {
      A(p, "The file system is not ready yet."), A(h, [], !0);
      return;
    }
    A(v, !0);
    try {
      A(h, await q.vfsList(j), !0);
    } catch (be) {
      A(p, be instanceof Error ? be.message : String(be), !0), A(h, [], !0);
    } finally {
      A(v, !1);
    }
  }
  async function se(j) {
    if (j.kind === "dir") {
      await N(j.path);
      return;
    }
    if (A(g, j.key, !0), A(w, ""), A(p, ""), A(y, ""), A(b, !B(j.name)), !f(b)) {
      A(s, !0);
      try {
        const q = await Q().vfsReadText(j.path);
        f(g) === j.key && A(w, q, !0);
      } catch (q) {
        f(g) === j.key && A(p, q instanceof Error ? q.message : String(q), !0);
      } finally {
        f(g) === j.key && A(s, !1);
      }
    }
  }
  async function ie() {
    const j = f(D);
    if (!(!j || j.kind !== "file")) {
      A(x, !0);
      try {
        const q = await Q().vfsWriteText(j.path, f(w));
        j.indexedId && await t.controller.saveWorkspaceFile({
          id: j.indexedId,
          name: j.name,
          content: f(w),
          mime: "text/plain"
        }), A(y, "Saved · " + String(q?.backend || j.backend).toUpperCase()), await N(f(m)), A(g, j.key, !0);
      } catch (q) {
        A(p, q instanceof Error ? q.message : String(q), !0), A(y, "");
      } finally {
        A(x, !1);
      }
    }
  }
  async function pe() {
    const j = f(D);
    if (j && await t.controller.confirm({
      title: "Delete " + j.name + "?",
      message: "This removes the item from the virtual file system.",
      confirmLabel: "Delete",
      danger: !0
    }))
      try {
        await Q().vfsDelete(j.path), await N(f(m));
      } catch (q) {
        A(p, q instanceof Error ? q.message : String(q), !0);
      }
  }
  async function Se() {
    const j = f(k).trim();
    if (j)
      try {
        await Q().vfsWriteText(J(f(m), j), ""), A(k, ""), await N(f(m));
      } catch (q) {
        A(p, q instanceof Error ? q.message : String(q), !0);
      }
  }
  async function te() {
    const j = f(T).trim();
    if (j)
      try {
        await Q().vfsMakeDir(J(f(m), j)), A(T, ""), await N(f(m));
      } catch (q) {
        A(p, q instanceof Error ? q.message : String(q), !0);
      }
  }
  async function V() {
    const j = f(D);
    if (j)
      try {
        const q = await Q().vfsReadBlob(j.path);
        t.controller.downloadBlob(j.name, q);
      } catch (q) {
        A(p, q instanceof Error ? q.message : String(q), !0);
      }
  }
  function ue() {
    if (!f(m)) return;
    const j = f(m).split("/").filter(Boolean);
    j.pop(), N(j.join("/"));
  }
  async function ge(j) {
    A(r, j, !0), A(i, ""), A(o, "");
    const q = t.controller.files.find((be) => be.id === j);
    if (q) {
      if (typeof q.content == "string") {
        A(i, q.content, !0);
        return;
      }
      A(s, !0);
      try {
        const be = await t.controller.readWorkspaceContent(j);
        f(r) === j && A(i, be, !0);
      } catch (be) {
        f(r) === j && A(o, be instanceof Error ? be.message : String(be), !0);
      } finally {
        f(r) === j && A(s, !1);
      }
    }
  }
  async function he() {
    try {
      const j = await t.controller.createWorkspaceFile("Untitled " + (t.controller.files.length + 1) + ".txt", "");
      A(n, null), A(l, ""), await ge(j.id);
    } catch (j) {
      t.controller.showToast("Could not create the file: " + (j instanceof Error ? j.message : String(j)), "error");
    }
  }
  async function Te(j) {
    const q = j.currentTarget, be = Array.from(q.files || []);
    if (be.length) {
      for (const kt of be) try {
        const Ue = await t.controller.importWorkspaceFile(kt);
        A(n, null), await ge(Ue.id);
      } catch (Ue) {
        t.controller.showToast(Ue instanceof Error ? Ue.message : String(Ue), "error");
      }
      q.value = "";
    }
  }
  function ne() {
    u && clearTimeout(u);
    const j = f(l);
    u = setTimeout(async () => {
      if (f(l) === j)
        try {
          const q = await t.controller.searchWorkspace(j);
          A(n, j.trim() ? q : null, !0);
        } catch {
          A(n, t.controller.files.filter((q) => q.name.toLowerCase().includes(j.toLowerCase())), !0);
        }
    }, 110);
  }
  async function _e() {
    const j = f(H);
    if (j)
      try {
        await t.controller.saveWorkspaceFile({
          id: j.id,
          name: j.name,
          content: f(i),
          mime: j.mime || "text/plain"
        }), A(a, "Saved · " + (t.controller.storage?.opfsAvailable ? "OPFS" : "IndexedDB"));
      } catch (q) {
        t.controller.showToast("Could not save the file: " + (q instanceof Error ? q.message : String(q)), "error");
      }
  }
  async function Oe() {
    const j = f(H);
    if (j)
      try {
        await t.controller.deleteWorkspaceFile(j.id), A(r, null), A(n, null), A(a, "");
      } catch (q) {
        t.controller.showToast("Could not delete the file: " + (q instanceof Error ? q.message : String(q)), "error");
      }
  }
  async function je() {
    const j = f(H);
    if (j)
      try {
        const q = typeof j.content == "string" ? j.content : f(i) || await t.controller.readWorkspaceContent(j.id), be = j.mime || "text/plain";
        t.controller.downloadBlob(j.name, new Blob([q], { type: be }));
      } catch (q) {
        t.controller.showToast("Could not download the file: " + (q instanceof Error ? q.message : String(q)), "error");
      }
  }
  function oe(j) {
    const q = Number(j) || 0;
    return q ? q < 1024 ? q + " B" : q < 1048576 ? (q / 1024).toFixed(1) + " KB" : (q / 1048576).toFixed(1) + " MB" : "";
  }
  function we(j) {
    A(d, j, !0), j === "root" && N();
  }
  _i(() => {
    u && clearTimeout(u);
  });
  var Re = Dk(), Fe = E(Re), I = E(Fe), X = E(I), me = (j) => {
    var q = vk();
    F(j, q);
  }, ve = (j) => {
    var q = mk(), be = ht(q), kt = _(be, 2), Ue = R(kt), ir = _(kt, 2);
    ee(() => {
      be.disabled = !f(m), C(Ue, `/${f(m) ?? ""}`);
    }), z("click", be, ue), z("click", ir, () => N(f(m))), F(j, q);
  };
  fe(X, (j) => {
    f(d) === "workspace" ? j(me) : j(ve, -1);
  }), S(I);
  var $e = _(I, 2), M = E($e), K = (j) => {
    var q = gk(), be = ht(q);
    Je(be);
    var kt = _(be, 2);
    z("input", be, ne), fr(be, () => f(l), (Ue) => A(l, Ue)), z("click", kt, he), F(j, q);
  }, de = (j) => {
    var q = wk(), be = ht(q);
    Je(be);
    var kt = _(be, 2), Ue = _(kt, 2);
    Je(Ue);
    var ir = _(Ue, 2);
    fr(be, () => f(k), (Lt) => A(k, Lt)), z("click", kt, Se), fr(Ue, () => f(T), (Lt) => A(T, Lt)), z("click", ir, te), F(j, q);
  };
  fe(M, (j) => {
    f(d) === "workspace" ? j(K) : j(de, -1);
  });
  var De = _(M, 2), Ge = _(De, 2);
  Qe(Ge, (j) => c = j, () => c), S($e), S(Fe);
  var Ce = _(Fe, 2), qe = E(Ce), wt = _(E(qe), 2);
  let yr;
  var Tn = _(wt, 2);
  let In;
  var rr = _(Tn, 4), Ye = R(rr, !0), mt = _(rr, 2), Fr = R(mt, !0), Dt = _(mt, 2), kr = R(Dt);
  S(qe);
  var Sr = _(qe, 2), Nt = (j) => {
    var q = Ak(), be = ht(q), kt = E(be), Ue = (Be) => {
      var ft = _k(), ke = _(ht(ft), 2);
      Xe(ke, 17, () => f(P), (Ne) => Ne.id, (Ne, nt) => {
        var Ve = Cu();
        let lt;
        var dt = E(Ve), _t = R(dt), Tt = _(dt, 2), It = R(Tt, !0);
        S(Ve), ee((Gt) => {
          lt = He(Ve, 1, "file-row", null, lt, { selected: f(nt).id === f(r) }), ce(Ve, "data-file-select", f(nt).id), C(_t, `▤　${f(nt).name ?? ""}`), C(It, Gt);
        }, [() => new Date(f(nt).updated || Date.now()).toLocaleDateString()]), z("click", Ve, () => ge(f(nt).id)), F(Ne, Ve);
      }), F(Be, ft);
    }, ir = (Be) => {
      var ft = bk();
      F(Be, ft);
    };
    fe(kt, (Be) => {
      f(P).length ? Be(Ue) : Be(ir, -1);
    }), S(be);
    var Lt = _(be, 2);
    let en;
    var Hr = E(Lt), tn = (Be) => {
      var ft = yk();
      Xt(2), F(Be, ft);
    }, Mn = (Be) => {
      var ft = kk();
      Xt(2), F(Be, ft);
    }, Qn = (Be) => {
      var ft = Sk(), ke = _(ht(ft), 4), Ne = R(ke, !0);
      ee(() => C(Ne, f(o))), F(Be, ft);
    }, rn = (Be) => {
      var ft = xk(), ke = ht(ft), Ne = E(ke), nt = R(Ne, !0), Ve = _(Ne, 2), lt = E(Ve), dt = _(lt, 2);
      S(Ve), S(ke);
      var _t = _(ke, 2);
      Mc(_t);
      var Tt = _(_t, 2), It = E(Tt), Gt = R(It, !0), Rt = _(It, 2);
      S(Tt), ee(() => {
        C(nt, f(H).name), C(Gt, f(a) || "Saved in " + (t.controller.storage?.opfsAvailable ? "OPFS" : "IndexedDB"));
      }), z("click", lt, je), z("click", dt, Oe), fr(_t, () => f(i), (xr) => A(i, xr)), z("click", Rt, _e), F(Be, ft);
    };
    fe(Hr, (Be) => {
      f(H) ? f(s) ? Be(Mn, 1) : f(o) ? Be(Qn, 2) : Be(rn, -1) : Be(tn);
    }), S(Lt), ee((Be) => en = He(Lt, 1, "file-detail", null, en, { "has-file": Be }), [() => !!f(H)]), F(j, q);
  }, Et = (j) => {
    var q = Ck(), be = ht(q), kt = E(be), Ue = (ke) => {
      var Ne = Ek();
      F(ke, Ne);
    }, ir = (ke) => {
      var Ne = Tk(), nt = _(E(Ne), 2), Ve = R(nt, !0);
      S(Ne), ee(() => C(Ve, f(p))), F(ke, Ne);
    }, Lt = (ke) => {
      var Ne = Ik(), nt = _(ht(Ne), 2);
      Xe(nt, 17, () => f(h), (Ve) => Ve.key, (Ve, lt) => {
        var dt = Cu();
        let _t;
        var Tt = E(dt), It = R(Tt, !0), Gt = _(Tt, 2), Rt = R(Gt, !0);
        S(dt), ee((xr) => {
          _t = He(dt, 1, "file-row", null, _t, { selected: f(lt).key === f(g) }), ce(dt, "data-root-entry", f(lt).path), C(It, f(lt).kind === "dir" ? "▸　" + f(lt).name + "/" : "▤　" + f(lt).name), C(Rt, xr);
        }, [() => f(lt).kind === "dir" ? "Folder" : oe(f(lt).size) || f(lt).backend || ""]), z("click", dt, () => se(f(lt))), F(Ve, dt);
      }), F(ke, Ne);
    }, en = (ke) => {
      var Ne = Ok();
      F(ke, Ne);
    };
    fe(kt, (ke) => {
      f(v) ? ke(Ue) : f(p) ? ke(ir, 1) : f(h).length ? ke(Lt, 2) : ke(en, -1);
    }), S(be);
    var Hr = _(be, 2);
    let tn;
    var Mn = E(Hr), Qn = (ke) => {
      var Ne = Pk();
      Xt(2), F(ke, Ne);
    }, rn = (ke) => {
      var Ne = Mk();
      Xt(2), F(ke, Ne);
    }, Be = (ke) => {
      var Ne = Nk(), nt = ht(Ne), Ve = E(nt), lt = R(Ve, !0), dt = _(Ve, 2), _t = E(dt), Tt = _(_t, 2);
      S(dt), S(nt);
      var It = _(nt, 2), Gt = R(It);
      ee((Rt) => {
        C(lt, f(D).name), C(Gt, `This is a binary file and cannot be edited as text. Size: ${Rt ?? ""}.`);
      }, [() => oe(f(D).size)]), z("click", _t, V), z("click", Tt, pe), F(ke, Ne);
    }, ft = (ke) => {
      var Ne = $k(), nt = ht(Ne), Ve = E(nt), lt = R(Ve, !0), dt = _(Ve, 2), _t = E(dt), Tt = _(_t, 2);
      S(dt), S(nt);
      var It = _(nt, 2), Gt = ($n) => {
        var cs = zk(), Si = R(cs, !0);
        ee(() => C(Si, f(p))), F($n, cs);
      };
      fe(It, ($n) => {
        f(p) && $n(Gt);
      });
      var Rt = _(It, 2);
      Mc(Rt);
      var xr = _(Rt, 2), ei = E(xr), ki = R(ei, !0), Nn = _(ei, 2), zn = R(Nn, !0);
      S(xr), ee(() => {
        C(lt, f(D).name), C(ki, f(y) || "Path: /" + f(D).path), Nn.disabled = f(x), C(zn, f(x) ? "Saving…" : "Save");
      }), z("click", _t, V), z("click", Tt, pe), fr(Rt, () => f(w), ($n) => A(w, $n)), z("click", Nn, ie), F(ke, Ne);
    };
    fe(Mn, (ke) => {
      !f(D) || f(D).kind !== "file" ? ke(Qn) : f(s) ? ke(rn, 1) : f(b) ? ke(Be, 2) : ke(ft, -1);
    }), S(Hr), ee((ke) => tn = He(Hr, 1, "file-detail", null, tn, { "has-file": ke }), [() => !!(f(D) && f(D).kind === "file")]), F(j, q);
  };
  fe(Sr, (j) => {
    f(d) === "workspace" ? j(Nt) : j(Et, -1);
  }), S(Ce);
  var Wt = _(Ce, 2), Qr = E(Wt), nr = R(Qr, !0), On = _(Qr), Pn = R(On, !0);
  S(Wt), S(Re), ee(() => {
    yr = He(wt, 1, "", null, yr, { active: f(d) === "workspace" }), In = He(Tn, 1, "", null, In, { active: f(d) === "root" }), C(Ye, f($)), C(Fr, t.controller.storage?.opfsAvailable ? "OPFS root: /" : "IndexedDB VFS: /"), C(kr, `${t.controller.files.length ?? ""} workspace files`), C(nr, f(d) === "workspace" ? t.controller.files.length + " workspace files" : f(h).length + " items in /" + f(m)), C(Pn, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB");
  }), z("click", De, () => c?.click()), z("change", Ge, Te), z("click", wt, () => we("workspace")), z("click", Tn, () => we("root")), F(e, Re), at();
}
xt([
  "click",
  "input",
  "change"
]);
var Rk = /* @__PURE__ */ U('<button type="button"> </button>'), Fk = /* @__PURE__ */ U('<div class="calculator-app"><input class="calculator-display" id="calc-display" readonly=""/> <div class="calculator-keys"></div></div>');
function Hk(e, t) {
  ot(t, !0);
  let r = /* @__PURE__ */ W("");
  const n = /* @__PURE__ */ Ae(() => f(r) || "0");
  function i(h) {
    if (!/^[\d\s()+\-*/%.]+$/.test(h)) throw new Error("Invalid input");
    const m = h.match(/(?:\d+\.?\d*|\.\d+)|[()+\-*/%]/g);
    if (!m || m.join("") !== h.replace(/\s+/g, "")) throw new Error("Invalid input");
    const v = [], p = [], g = {
      "+": 1,
      "-": 1,
      "*": 2,
      "/": 2,
      "%": 2,
      neg: 3
    };
    let w = "start";
    const b = () => {
      const y = p.pop();
      if (y === "neg") {
        v.push(-v.pop());
        return;
      }
      const x = v.pop(), k = v.pop();
      if (k === void 0 || x === void 0) throw new Error("Incomplete expression");
      v.push(y === "+" ? k + x : y === "-" ? k - x : y === "*" ? k * x : y === "/" ? k / x : k % x);
    };
    for (const y of m) if (/^\d/.test(y) || /^\.\d/.test(y))
      v.push(Number(y)), w = "value";
    else if (y === "(")
      p.push(y), w = "open";
    else if (y === ")") {
      for (; p.length && p.at(-1) !== "("; ) b();
      if (p.pop() !== "(") throw new Error("Mismatched parentheses");
      w = "value";
    } else {
      let x = y;
      if (x === "-" && [
        "start",
        "operator",
        "open"
      ].includes(w) && (x = "neg"), x !== "neg") for (; p.length && p.at(-1) !== "(" && (g[p.at(-1)] || 0) >= (g[x] || 0); ) b();
      p.push(x), w = "operator";
    }
    for (; p.length; ) {
      if (p.at(-1) === "(") throw new Error("Mismatched parentheses");
      b();
    }
    if (v.length !== 1 || !Number.isFinite(v[0])) throw new Error("Cannot calculate");
    return Number(v[0].toPrecision(11)).toString();
  }
  function s(h) {
    if (h === "C") A(r, "");
    else if (h === "⌫") A(r, f(r).slice(0, -1), !0);
    else if (h === "=") try {
      A(r, i(f(r)), !0);
    } catch {
      a();
    }
    else h === "±" ? A(r, f(r).startsWith("-") ? f(r).slice(1) : "-" + f(r), !0) : A(r, f(r) + ({
      "÷": "/",
      "×": "*",
      "−": "-"
    }[h] || h));
  }
  let o = /* @__PURE__ */ W("");
  function a() {
    A(o, "Error"), A(r, ""), setTimeout(() => {
      A(o, "");
    }, 1200);
  }
  const l = [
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
  var c = Fk(), u = E(c);
  Je(u);
  var d = _(u, 2);
  Xe(d, 21, () => l, (h) => h[0], (h, m) => {
    var v = Rk(), p = R(v, !0);
    ee(() => {
      He(v, 1, Wr(f(m)[1])), ce(v, "data-calc", f(m)[0]), C(p, f(m)[0]);
    }), z("click", v, () => s(f(m)[0])), F(h, v);
  }), S(d), S(c), ee(() => Ns(u, f(o) || f(n))), F(e, c), at();
}
xt(["click"]);
var jk = `                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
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
                                                                      ..`, Bk = "hummingos.terminal.fs.v1", St = "/home/hummingbird", Ds = St + "/Workspace", Es = [
  "/",
  "/home",
  St,
  Ds,
  St + "/Downloads",
  St + "/Documents",
  St + "/Desktop",
  St + "/Pictures",
  St + "/Music",
  St + "/Videos",
  "/tmp",
  "/etc",
  "/usr",
  "/usr/bin",
  "/var",
  "/apps"
], Du = [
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
], Lu = 0;
function Zk() {
  return Lu += 1, Lu;
}
function Uk() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function Ru(e, t) {
  return {
    id: Zk(),
    kind: e,
    text: t
  };
}
function Wk(e) {
  return "[" + String(e?.time || "") + "] " + String(e?.level || "INFO").toUpperCase() + " " + String(e?.message || "") + (e?.detail ? "  " + String(e.detail) : "");
}
var Gk = class {
  api;
  home = St;
  workspace = Ds;
  baseDirs = Es;
  commandNames = Du;
  startedAt = Date.now();
  vfs;
  environment;
  cwdPath = St;
  previousCwd = St;
  historyIndex = 0;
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
      HOME: St,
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
  isDirectory(e) {
    return Es.includes(e) || this.vfs.directories.includes(e);
  }
  saveVfs() {
    this.vfs.history = this.vfs.history.slice(-300), this.api.write(Bk, {
      directories: this.vfs.directories,
      files: this.vfs.files,
      history: this.vfs.history
    });
  }
  resolvePath(e) {
    let t = String(e ?? "").trim() || this.cwdPath;
    t === "~" ? t = St : t.startsWith("~/") && (t = St + t.slice(1)), t = t.split("$HOME").join(St).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
    const r = t.startsWith("/") ? [] : this.cwdPath.split("/").filter(Boolean);
    for (const n of t.split("/"))
      !n || n === "." || (n === ".." ? r.pop() : r.push(n));
    return "/" + r.join("/");
  }
  workspaceMetadata(e) {
    return this.parentPath(e) !== "/home/hummingbird/Workspace" ? null : this.api.getFiles().find((t) => t.name === this.baseName(e)) || null;
  }
  exists(e) {
    return this.isDirectory(e) || Object.prototype.hasOwnProperty.call(this.vfs.files, e) || !!this.workspaceMetadata(e);
  }
  directoryEntries(e) {
    if (!this.isDirectory(e)) throw new Error("ls: cannot access '" + e + "': No such file or directory");
    const t = /* @__PURE__ */ new Map();
    for (const r of [...Es, ...this.vfs.directories]) this.parentPath(r) === e && t.set(this.baseName(r) + "/", "directory");
    for (const r of Object.keys(this.vfs.files)) this.parentPath(r) === e && t.set(this.baseName(r), "file");
    if (e === "/home/hummingbird/Workspace") for (const r of this.api.getFiles()) t.set(r.name, "file");
    return [...t].sort((r, n) => r[1] === n[1] ? r[0].localeCompare(n[0]) : r[1] === "directory" ? -1 : 1).map((r) => r[0]);
  }
  tokenize(e) {
    return (e.match(/"[^"]*"|'[^']*'|>>|>|[^\s]+/g) || []).map((t) => {
      let r = t;
      return (r.startsWith('"') && r.endsWith('"') || r.startsWith("'") && r.endsWith("'")) && (r = r.slice(1, -1)), r.split("$HOME").join(St).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
    });
  }
  historyUp() {
    return this.vfs.history.length ? (this.historyIndex = Math.max(0, this.historyIndex - 1), this.vfs.history[this.historyIndex] || "") : null;
  }
  historyDown() {
    return this.vfs.history.length ? (this.historyIndex = Math.min(this.vfs.history.length, this.historyIndex + 1), this.vfs.history[this.historyIndex] || "") : null;
  }
  complete(e, t) {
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
    if (Object.prototype.hasOwnProperty.call(this.vfs.files, e)) return String(this.vfs.files[e]);
    const t = this.workspaceMetadata(e);
    if (!t) throw new Error("cat: " + e + ": No such file or directory");
    if (typeof t.content == "string") return t.content;
    const r = this.api.storage;
    if (r) {
      const n = await r.readFile(t.id);
      return typeof n == "string" ? n : await n.text();
    }
    return "";
  }
  async writeVirtualFile(e, t, r = !1) {
    if (this.isDirectory(e)) throw new Error(e + ": Is a directory");
    const n = (r && this.exists(e) ? await this.readVirtualFile(e) : "") + String(t);
    if (this.parentPath(e) === "/home/hummingbird/Workspace") {
      const i = this.api.getFiles(), s = this.workspaceMetadata(e), o = this.api.storage;
      if (s && o) {
        const a = await o.writeFile({
          id: s.id,
          name: s.name,
          content: n,
          mime: s.mime || "text/plain",
          updated: Date.now()
        });
        Object.assign(s, a, { content: n });
      } else if (s)
        s.content = n, s.updated = Date.now(), this.api.write("hummingos.desktop.files.v1", i);
      else {
        const a = o ? await o.createFile(this.baseName(e), n) : {
          id: Uk(),
          name: this.baseName(e),
          content: n,
          mime: "text/plain",
          updated: Date.now()
        };
        a.content = n, i.unshift(a);
      }
      this.api.setFiles(i);
    } else
      this.vfs.files[e] = n, this.saveVfs();
  }
  async removeVirtualFile(e) {
    const t = this.workspaceMetadata(e);
    if (t) {
      const r = this.api.getFiles(), n = r.findIndex((i) => i.id === t.id);
      n >= 0 && r.splice(n, 1), this.api.setFiles(r), this.api.storage ? await this.api.storage.deleteFile(t.id) : this.api.write("hummingos.desktop.files.v1", r);
    } else delete this.vfs.files[e];
    this.saveVfs();
  }
  makeDirectory(e, t) {
    let r = "";
    const n = e.split("/").filter(Boolean);
    for (let i = 0; i < n.length; i++) {
      if (r += "/" + n[i], this.isDirectory(r)) continue;
      if (this.exists(r)) throw new Error("mkdir: cannot create directory '" + r + "': File exists");
      if (!t && i !== n.length - 1) throw new Error("mkdir: cannot create directory '" + e + "': No such file or directory");
      const s = this.parentPath(r);
      if (!s || !this.isDirectory(s)) throw new Error("mkdir: cannot create directory '" + e + "': No such file or directory");
      this.vfs.directories.push(r);
    }
    this.saveVfs();
  }
  async executeCommand(e) {
    const t = [...e];
    if (!t.length) return "";
    const r = t.shift(), n = t.filter((o) => o.startsWith("-")).join(""), i = t.filter((o) => !o.startsWith("-")), s = i[0];
    if (r === "help" || r === "man") return `Navigation: cd [dir], pwd, ls [-la] [path], tree [path]
Files: cat, head, tail, wc, grep, find, touch, mkdir [-p], rm [-r], rmdir, cp, mv
Editor: nano [options] [file...] (GNU nano 9.4, WebAssembly)
Shell: echo, printf, history, clear, redirection (>, >>)
System: date, cal, whoami, hostname, uname, env, export, uptime, df, free, hummingfetch
Apps: apps, open [app], files, version, exit
Workspace files are stored in ~/Workspace. This browser terminal does not execute host binaries.`;
    if (r === "pwd") return this.cwdPath;
    if (r === "cd") {
      const o = t[0], a = o === "-" ? this.previousCwd : this.resolvePath(o || "/home/hummingbird");
      return this.isDirectory(a) ? (this.previousCwd = this.cwdPath, this.cwdPath = a, "") : "cd: " + (o || "/home/hummingbird") + ": No such file or directory";
    }
    if (r === "ls") {
      const o = i.length ? i.map((a) => this.resolvePath(a)) : [this.cwdPath];
      return o.map((a) => {
        const l = this.directoryEntries(a);
        return n.includes("a") && l.unshift("../", "./"), o.length > 1 ? a + `:
` + l.join("  ") : l.join("  ");
      }).join(`
`);
    }
    if (r === "tree") {
      const o = this.resolvePath(s || this.cwdPath), a = [o], l = (c, u, d) => {
        if (d > 5) return;
        const h = this.directoryEntries(c);
        h.forEach((m, v) => {
          const p = v === h.length - 1, g = m.endsWith("/");
          a.push(u + (p ? "└── " : "├── ") + m), g && l(this.resolvePath(c === "/" ? "/" + m.slice(0, -1) : c + "/" + m.slice(0, -1)), u + (p ? "    " : "│   "), d + 1);
        });
      };
      return l(o, "", 0), a.join(`
`);
    }
    if (r === "cat" || r === "less") {
      if (!i.length) return r + ": missing file operand";
      const o = [];
      for (const a of i) o.push(await this.readVirtualFile(this.resolvePath(a)));
      return o.join(`
`);
    }
    if (r === "head" || r === "tail" || r === "wc") {
      if (!s) return r + ": missing file operand";
      const o = await this.readVirtualFile(this.resolvePath(s)), a = o.split(`
`);
      return r === "head" ? a.slice(0, 10).join(`
`) : r === "tail" ? a.slice(-10).join(`
`) : a.length + " lines  " + o.split(/\s+/).filter(Boolean).length + " words  " + o.length + " bytes  " + s;
    }
    if (r === "grep")
      return i.length < 2 ? "grep: usage: grep [pattern] [file]" : (await this.readVirtualFile(this.resolvePath(i[1]))).split(`
`).filter((o) => o.includes(i[0])).join(`
`);
    if (r === "find") {
      const o = this.resolvePath(i[0] || this.cwdPath), a = t.indexOf("-name"), l = a >= 0 && t[a + 1] || "*", c = [], u = (d) => {
        for (const h of this.directoryEntries(d)) {
          const m = h.endsWith("/"), v = h.replace(/\/$/, ""), p = this.resolvePath(d === "/" ? "/" + v : d + "/" + v);
          (l === "*" || v.includes(l.replace(/\*/g, ""))) && c.push(p), m && u(p);
        }
      };
      return u(o), c.join(`
`);
    }
    if (r === "mkdir") {
      if (!i.length) return "mkdir: missing operand";
      for (const o of i) this.makeDirectory(this.resolvePath(o), n.includes("p"));
      return "";
    }
    if (r === "touch") {
      if (!i.length) return "touch: missing file operand";
      for (const o of i) {
        const a = this.resolvePath(o);
        this.exists(a) || await this.writeVirtualFile(a, "", !1);
      }
      return "";
    }
    if (r === "rm" || r === "rmdir") {
      if (!i.length) return r + ": missing operand";
      for (const o of i) {
        const a = this.resolvePath(o);
        if (a === "/" || a === "/home" || a === "/home/hummingbird") throw new Error("refusing to remove protected directory " + a);
        if (this.isDirectory(a)) {
          const l = this.directoryEntries(a);
          if (l.length && !n.includes("r")) throw new Error("rm: cannot remove '" + o + "': Is a directory (use -r)");
          if (r === "rmdir" && l.length) throw new Error("rmdir: failed to remove '" + o + "': Directory not empty");
          for (const c of l) {
            const u = this.resolvePath(a === "/" ? "/" + c.replace(/\/$/, "") : a + "/" + c.replace(/\/$/, ""));
            if (this.isDirectory(u)) {
              if (this.directoryEntries(u).length) throw new Error("rm: nested directory removal is not supported by this virtual shell");
              this.vfs.directories = this.vfs.directories.filter((d) => d !== u);
            } else await this.removeVirtualFile(u);
          }
          this.vfs.directories = this.vfs.directories.filter((c) => c !== a);
        } else if (this.exists(a)) await this.removeVirtualFile(a);
        else if (!n.includes("f")) throw new Error("rm: cannot remove '" + o + "': No such file or directory");
      }
      return this.saveVfs(), "";
    }
    if (r === "cp" || r === "mv") {
      if (i.length < 2) return r + ": missing file operand";
      const o = this.resolvePath(i[0]), a = this.resolvePath(i[1]), l = this.isDirectory(a) ? this.resolvePath(a + "/" + this.baseName(o)) : a;
      return await this.writeVirtualFile(l, await this.readVirtualFile(o), !1), r === "mv" && await this.removeVirtualFile(o), "";
    }
    if (r === "echo") return t.join(" ");
    if (r === "printf") return t.join(" ").split("\\n").join(`
`).split("\\t").join("	");
    if (r === "clear" || r === "reset") return "__CLEAR__";
    if (r === "date") return (/* @__PURE__ */ new Date()).toString();
    if (r === "cal") {
      const o = /* @__PURE__ */ new Date(), a = o.getFullYear(), l = o.getMonth(), c = new Date(a, l, 1).getDay(), u = new Date(a, l + 1, 0).getDate();
      let d = `Su Mo Tu We Th Fr Sa
` + "   ".repeat(c);
      for (let h = 1; h <= u; h++)
        d += String(h).padStart(2, " ") + " ", (c + h) % 7 === 0 && (d += `
`);
      return o.toLocaleString(void 0, {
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
    }).map(([o, a]) => o + "=" + a).join(`
`);
    if (r === "export") {
      for (const o of t) {
        const a = o.indexOf("=");
        a > 0 && (this.environment[o.slice(0, a)] = o.slice(a + 1));
      }
      return "";
    }
    if (r === "history") return this.vfs.history.map((o, a) => String(a + 1).padStart(4, " ") + "  " + o).join(`
`);
    if (r === "which" || r === "whereis") return i.map((o) => Du.includes(o) ? "/usr/bin/" + o : o + ": not found").join(`
`);
    if (r === "apps") return this.api.apps.map((o) => o.id + "  " + o.name).join(`
`);
    if (r === "files") return this.api.getFiles().map((o) => o.name).join(`
`) || "No workspace files.";
    if (r === "open")
      return s ? this.api.apps.some((o) => o.id === s) ? (this.api.openApp(s), "Opening " + s) : "open: application not found: " + s : "open: missing application name";
    if (r === "version") return "HummingOS JavaScript desktop";
    if (r === "uptime") {
      const o = Math.floor((Date.now() - this.startedAt) / 1e3);
      return "up " + Math.floor(o / 3600) + " hours, " + Math.floor(o % 3600 / 60) + " minutes";
    }
    if (r === "hummingfetch" || r === "neofetch") {
      const o = typeof navigator < "u" ? navigator : {}, a = String(o.userAgent || ""), l = /Edg\//.test(a) ? "Microsoft Edge" : /Firefox\//.test(a) ? "Firefox" : /Chrome\//.test(a) ? "Chromium" : /Safari\//.test(a) ? "Safari" : "Unknown browser", c = typeof screen < "u", u = ((c ? screen.width : void 0) || "unknown") + " × " + ((c ? screen.height : void 0) || "unknown") + " CSS px", d = o.hardwareConcurrency ? o.hardwareConcurrency + " logical threads" : "not exposed", h = o.deviceMemory ? o.deviceMemory + " GiB reported" : "not exposed", m = Math.max(0, Math.floor((Date.now() - this.startedAt) / 1e3)), v = m < 60 ? m + " seconds" : Math.floor(m / 60) + "m " + m % 60 + "s", p = [
        "hummingbird@hummingos",
        "----------------------",
        "OS: HummingOS JavaScript Desktop",
        "Release: Browser-hosted desktop",
        "Host: " + (o.userAgentData?.platform || o.platform || "Browser device"),
        "Kernel: Browser JavaScript runtime",
        "Shell: HummingOS virtual shell",
        "Terminal: HummingOS Console",
        "Display: " + u,
        "Browser: " + l,
        "CPU: " + d,
        "Memory: " + h,
        "Desktop: HummingOS window manager",
        "Theme: " + this.api.getTheme(),
        "Storage: OPFS + IndexedDB",
        "Filesystem: Virtual shell + Workspace",
        "Workspace: " + Ds,
        "Applications: " + this.api.apps.length + " available",
        "Session: " + v,
        "Mode: JavaScript userspace"
      ], g = jk.split(`
`);
      for (; g.length && !g[0].trim(); ) g.shift();
      for (let b = 0; b < g.length; b++) g[b] = g[b].replace(/\s+$/, "");
      const w = Math.max(...g.map((b) => b.length)) + 4;
      return Array.from({ length: Math.max(g.length, p.length) }, (b, y) => (g[y] || "").padEnd(w) + (p[y] || "")).join(`
`);
    }
    if (r === "df" || r === "du" || r === "free") {
      let o = null;
      try {
        o = await (typeof navigator < "u" ? navigator : null)?.storage?.estimate?.() || null;
      } catch {
        o = null;
      }
      if (!o) return "Browser storage estimate is unavailable.";
      const a = (l) => (Number(l || 0) / 1048576).toFixed(1) + " MiB";
      return "Origin storage used: " + a(o.usage) + " / " + a(o.quota);
    }
    return r === "file" ? i.map((o) => {
      const a = this.resolvePath(o);
      return this.exists(a) ? (this.isDirectory(a) ? "directory: " : "regular file: ") + a : "cannot open '" + o + "': No such file";
    }).join(`
`) : r === "stat" ? i.map((o) => {
      const a = this.resolvePath(o), l = this.workspaceMetadata(a);
      return this.exists(a) ? "  File: " + a + `
  Type: ` + (this.isDirectory(a) ? "directory" : "regular file") + `
  Size: ` + (l?.size ?? (this.vfs.files[a] || "").length) + " bytes" : "stat: cannot stat '" + o + "': No such file or directory";
    }).join(`

`) : r === "ping" ? "ping: raw ICMP sockets are unavailable in browser JavaScript mode" : r === "sudo" ? "sudo: elevated host access is not available in the HummingOS JavaScript runtime" : r === "pacman" ? "pacman: package management is not connected in the JavaScript desktop" : r === "git" ? "git: Git is not installed in this JavaScript shell" : r === "exit" ? (this.api.minimizeSelf(), "Leaving terminal.") : r + ": command not found. Type 'help' for available commands.";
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
    const e = Array.from(/* @__PURE__ */ new Set([...Es, ...this.vfs.directories])), t = {};
    for (const [r, n] of Object.entries(this.vfs.files)) t[r] = String(n);
    for (const r of this.api.getFiles()) {
      if (!(typeof r.content == "string" || /^text\//i.test(r.mime || "") || /\.(txt|md|json|html?|css|js|mjs|ts|csv|xml|svg|log|yaml|yml|toml|ini|conf|sh|py|c|h|cpp|rs|go|nanorc)$/i.test(r.name || ""))) continue;
      const n = Ds + "/" + r.name;
      if (!Object.prototype.hasOwnProperty.call(t, n))
        try {
          t[n] = typeof r.content == "string" ? r.content : await this.readVirtualFile(n);
        } catch {
        }
    }
    return {
      directories: e,
      files: t
    };
  }
  nanoSyncRoots() {
    const e = /* @__PURE__ */ new Set([St, "/tmp"]);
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
  nanoMakeDir(e) {
    this.isDirectory(e) || this.makeDirectory(e, !0);
  }
  async submit(e) {
    const t = String(e ?? "").trim();
    if (!t) return {
      entries: [],
      clear: !1,
      empty: !0
    };
    this.vfs.history.push(t), this.historyIndex = this.vfs.history.length, this.saveVfs();
    const r = this.tokenize(t), n = r.findIndex((c) => c === ">" || c === ">>");
    let i = "", s = !1;
    n >= 0 && (s = r[n] === ">>", i = r[n + 1] || "", r.splice(n));
    const o = r[0];
    if (o === "nano") return {
      entries: [],
      clear: !1,
      run: {
        kind: "nano",
        args: r.slice(1),
        cwd: this.cwdPath
      }
    };
    const a = o === "clear" || o === "reset", l = [];
    try {
      let c = await this.executeCommand(r);
      if (n >= 0) {
        if (!i) throw new Error("syntax error: missing file name after redirection");
        await this.writeVirtualFile(this.resolvePath(i), c, s), c = "";
      }
      if (c === "__CLEAR__") return {
        entries: [],
        clear: !0
      };
      c && l.push(Ru(o === "hummingfetch" || o === "neofetch" ? "hummingfetch" : "result", c));
    } catch (c) {
      return l.push(Ru("error", c instanceof Error ? c.message : String(c))), {
        entries: l,
        clear: !1,
        error: !0
      };
    }
    return {
      entries: l,
      clear: a
    };
  }
};
function qk(e) {
  return new Gk(e);
}
function qi(e) {
  return new URL(e, document.baseURI).href;
}
var Ts = null, Is = null;
function sl(e) {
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
function Vk(e) {
  return new Promise((t) => {
    if (document.querySelector(`link[data-humming-asset="${e}"]`)) {
      t();
      return;
    }
    const r = document.createElement("link");
    r.rel = "stylesheet", r.href = e, r.dataset.hummingAsset = e, r.onload = () => t(), r.onerror = () => t(), document.head.append(r);
  });
}
function Jk() {
  return Ts || (Ts = (async () => {
    const e = Vk(qi("./assets/xterm/xterm.css"));
    if (await sl(qi("./assets/xterm/xterm.js")), await sl(qi("./assets/xterm/addon-fit.js")), await e, !window.Terminal) throw new Error("The terminal emulator did not load.");
  })().catch((e) => {
    throw Ts = null, e;
  })), Ts;
}
function Qd() {
  return Is || (Is = sl(qi("./assets/nano/nano.js")).then(() => {
    if (!window.createNanoModule) throw new Error("The GNU nano module did not load.");
  }).catch((e) => {
    throw Is = null, e;
  })), Is;
}
var Mr = null;
async function Kk() {
  return await Qd(), window.createNanoModule({
    nanoHooks: {
      readByte: () => Mr ? Mr.readByte() : Promise.resolve(-1),
      readPending: () => Mr ? Mr.readPending() : -1,
      write: (e, t) => Mr?.write(e, t)
    },
    locateFile: (e) => qi("./assets/nano/" + e)
  });
}
async function Yk(e) {
  const { shell: t, mount: r, onExit: n } = e;
  await Promise.all([Jk(), Qd()]);
  const i = window.Terminal;
  if (!i) throw new Error("The terminal emulator did not load.");
  const s = window.FitAddon, o = typeof s == "function" ? s : s?.FitAddon;
  if (!o) throw new Error("The terminal fit add-on did not load.");
  const a = new i({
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
  }), l = new o();
  a.loadAddon(l), a.open(r);
  const c = () => {
    try {
      l.fit();
    } catch {
    }
  };
  c(), requestAnimationFrame(c);
  const u = await Kk(), d = await t.nanoMirror(), h = t.nanoSyncRoots(), m = new Set(d.directories);
  try {
    u.FS.mkdirTree("/home/hummingbird");
  } catch {
  }
  for (const V of d.directories) try {
    u.FS.mkdirTree(V);
  } catch {
  }
  for (const [V, ue] of Object.entries(d.files)) try {
    u.FS.readFile(V, { encoding: "utf8" }) !== ue && u.FS.writeFile(V, ue);
  } catch {
    try {
      u.FS.writeFile(V, ue);
    } catch {
    }
  }
  let v = e.cwd || "/home/hummingbird";
  try {
    u.FS.chdir(v);
  } catch {
    v = "/home/hummingbird";
    try {
      u.FS.chdir(v);
    } catch {
    }
  }
  u.TTY?.default_tty_ops && (u.TTY.default_tty_ops.ioctl_tiocgwinsz = () => [a.rows, a.cols]);
  const p = [], g = [];
  let w = !1, b = !1, y = !1, x = null, k = null;
  const T = new TextDecoder("utf-8"), P = new TextEncoder(), H = { dispose() {
  } }, $ = { dispose() {
  } }, D = typeof ResizeObserver < "u" ? new ResizeObserver(() => Q()) : null;
  let B = 0;
  function Q() {
    w || (B && cancelAnimationFrame(B), B = requestAnimationFrame(() => {
      B = 0, c();
    }));
  }
  function J(V) {
    if (!w)
      for (const ue of P.encode(V)) g.length ? g.shift()(ue) : p.push(ue);
  }
  function N() {
    g.length && g.shift()(-2);
  }
  const se = {
    readByte() {
      return p.length ? Promise.resolve(p.shift()) : w ? Promise.resolve(-1) : new Promise((V) => g.push(V));
    },
    readPending() {
      return p.length ? p.shift() : -1;
    },
    write(V, ue) {
      const ge = T.decode(ue, { stream: !0 });
      ge && (ge.includes("\x1B[?1049h") && (y = !0), a.write(ge), y && ge.includes("\x1B[?1049l") && !x && !w && (x = setTimeout(() => {
        pe(0, "");
      }, 60)));
    }
  };
  Mr = se, H.dispose = a.onData((V) => J(V)).dispose, $.dispose = a.onResize(() => {
    if (!(!b || w)) {
      try {
        u._nano_send_winch?.();
      } catch {
      }
      N();
    }
  }).dispose, D && D.observe(r);
  async function ie() {
    const V = [], ue = [], ge = /* @__PURE__ */ new Set(), he = /* @__PURE__ */ new Map(), Te = (ne) => {
      let _e = [];
      try {
        _e = u.FS.readdir(ne);
      } catch {
        return;
      }
      for (const Oe of _e) {
        if (Oe === "." || Oe === "..") continue;
        const je = ne === "/" ? "/" + Oe : ne + "/" + Oe;
        let oe;
        try {
          oe = u.FS.stat(je);
        } catch {
          continue;
        }
        if (u.FS.isDir(oe.mode))
          ge.has(je) || (ge.add(je), Te(je));
        else try {
          const we = u.FS.readFile(je, { encoding: "utf8" });
          typeof we == "string" && he.set(je, we);
        } catch {
        }
      }
    };
    for (const ne of h) try {
      u.FS.isDir(u.FS.stat(ne).mode) && Te(ne);
    } catch {
    }
    for (const ne of ge)
      m.has(ne) || ne === "/home/hummingbird" || ne === "/home/hummingbird/Workspace" || ne === "/tmp" || t.nanoMakeDir(ne);
    for (const [ne, _e] of he)
      if (!(ne.endsWith(".swp") || /\/\.[^/]+\.swp$/.test(ne)) && !(Object.prototype.hasOwnProperty.call(d.files, ne) && d.files[ne] === _e))
        try {
          await t.nanoWrite(ne, _e), V.push(ne);
        } catch {
        }
    for (const ne of Object.keys(d.files))
      if (!he.has(ne) && h.some((_e) => ne === _e || ne.startsWith(_e + "/")))
        try {
          await t.nanoDelete(ne), ue.push(ne);
        } catch {
        }
    return {
      changed: V,
      removed: ue
    };
  }
  async function pe(V, ue) {
    if (w) return;
    w = !0, b = !1, x && clearTimeout(x), k && clearTimeout(k), B && cancelAnimationFrame(B), D?.disconnect();
    try {
      H.dispose();
    } catch {
    }
    try {
      $.dispose();
    } catch {
    }
    for (const he of g.splice(0)) he(-1);
    Mr === se && (Mr = null);
    let ge = [];
    try {
      const he = await ie();
      ge = [...he.changed, ...he.removed];
    } catch {
    }
    try {
      a.write(`\r
`);
    } catch {
    }
    await new Promise((he) => setTimeout(he, 30));
    try {
      a.dispose();
    } catch {
    }
    n({
      exitCode: V,
      message: ue,
      changed: ge
    });
  }
  try {
    a.focus();
  } catch {
  }
  const Se = t.nanoResolveArgs(e.args);
  b = !0;
  try {
    u.callMain(Se);
  } catch (V) {
    return await pe(1, V instanceof Error ? V.message : String(V)), {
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
  k = setTimeout(() => {
    w || te() || pe(1, y ? "" : "GNU nano exited before the interface opened.");
  }, 1200);
  function te() {
    return y ? !0 : g.length > 0 || p.length > 0;
  }
  return {
    focus() {
      try {
        a.focus();
      } catch {
      }
    },
    paste(V) {
      try {
        a.paste(V);
      } catch {
        J(V);
      }
    },
    getSelection() {
      try {
        return a.getSelection();
      } catch {
        return "";
      }
    },
    kill() {
      if (!w) {
        w = !0, b = !1;
        for (const V of g.splice(0)) V(-1);
        Mr === se && (Mr = null), D?.disconnect(), ie().catch(() => {
        }).finally(() => {
          try {
            a.dispose();
          } catch {
          }
        });
      }
    }
  };
}
var Xk = /* @__PURE__ */ U('<p class="terminal-banner">HummingOS terminal</p>'), Qk = /* @__PURE__ */ U('<p class="console-boot"> </p>'), e1 = /* @__PURE__ */ U('<div class="terminal-command-line"><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <span class="terminal-command-text"> </span></div>'), t1 = /* @__PURE__ */ U("<pre> </pre>"), r1 = /* @__PURE__ */ U('<div class="console-output" id="console-output" role="log" aria-label="Terminal scrollback"><!> <!> <!> <form><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <input id="console-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"/></form></div>'), n1 = /* @__PURE__ */ U('<div class="console-nano-loading" role="status">Starting GNU nano…</div>'), i1 = /* @__PURE__ */ U('<div class="console-nano-shell" data-console-nano="true"><!> <div class="console-nano-terminal"></div></div>'), s1 = /* @__PURE__ */ U('<div class="console-app" role="application" aria-label="Console"><!> <div class="terminal-context-menu" id="terminal-context-menu" role="menu" tabindex="-1"><button type="button" data-terminal-action="copy" role="menuitem">Copy selected text</button> <button type="button" data-terminal-action="paste" role="menuitem">Paste</button> <button type="button" data-terminal-action="select-all" role="menuitem">Select all</button> <div class="terminal-context-divider"></div> <button type="button" data-terminal-action="clear" role="menuitem">Clear scrollback</button> <button type="button" data-terminal-action="reset" role="menuitem">Reset terminal</button></div> <span aria-hidden="true"></span></div>');
function o1(e, t) {
  ot(t, !0);
  const r = qk(t.api), n = Xn(() => Array.isArray(t.api.bootLog) ? t.api.bootLog : []);
  let i = /* @__PURE__ */ W(Ze([])), s = /* @__PURE__ */ W(!0), o = /* @__PURE__ */ W(!0), a = /* @__PURE__ */ W(!1), l = /* @__PURE__ */ W(""), c = /* @__PURE__ */ W(Ze(r.promptPath())), u = /* @__PURE__ */ W(!1), d = /* @__PURE__ */ W(0), h = /* @__PURE__ */ W(0), m = /* @__PURE__ */ W(!1), v = /* @__PURE__ */ W(null), p = /* @__PURE__ */ W(!1), g = /* @__PURE__ */ W(""), w = null, b, y, x, k, T, P, H = 0, $ = !1;
  function D() {
    x && (x.scrollTop = x.scrollHeight);
  }
  function B() {
    A(u, !1);
  }
  function Q(M, K) {
    !P || !y || (P.style.left = Math.max(0, Math.min(y.clientWidth - 9, M)) + "px", P.style.top = Math.max(0, Math.min(y.clientHeight - 18, K)) + "px", A(m, !0));
  }
  function J() {
    const M = k;
    if (!M?.isConnected || !y) return;
    const K = document.createElement("canvas").getContext("2d");
    if (!K) return;
    K.font = getComputedStyle(M).font;
    const de = M.getBoundingClientRect(), De = y.getBoundingClientRect(), Ge = M.selectionStart ?? M.value.length, Ce = M.value.slice(0, Ge);
    Q(de.left - De.left + K.measureText(Ce).width - M.scrollLeft, de.top - De.top + 1);
  }
  function N() {
    const M = k;
    if (!M || M.disabled) return;
    M.focus({ preventScroll: !0 });
    const K = M.value.length;
    try {
      M.setSelectionRange(K, K);
    } catch {
    }
    requestAnimationFrame(() => {
      $ || J();
    });
  }
  function se(M) {
    M.length && A(i, [...f(i), ...M], !0);
  }
  async function ie(M) {
    if (M.preventDefault(), f(a) || $) return;
    B();
    const K = f(l).trim();
    if (!K) {
      A(l, ""), await Ft(), D(), N();
      return;
    }
    const de = r.promptPath();
    A(a, !0);
    const De = await r.submit(K);
    if (!$) {
      if (De.run?.kind === "nano") {
        H += 1, se([{
          id: -H,
          kind: "command",
          text: K,
          promptPath: de
        }]), A(c, r.promptPath(), !0), A(l, ""), A(a, !1), A(m, !1), B(), A(v, {
          args: De.run.args,
          cwd: De.run.cwd
        }, !0), A(p, !0), A(g, ""), await Ft(), D(), await pe();
        return;
      }
      De.clear ? (A(i, [], !0), A(s, !!De.showBanner, !0), A(o, !1)) : (H += 1, se([{
        id: -H,
        kind: "command",
        text: K,
        promptPath: de
      }, ...De.entries])), A(c, r.promptPath(), !0), A(l, ""), A(a, !1), await Ft(), D(), N();
    }
  }
  async function pe() {
    const M = f(v);
    if (!(!M || !b))
      try {
        w && (w.kill(), w = null);
        const K = await Yk({
          shell: r,
          args: M.args,
          cwd: M.cwd,
          mount: b,
          onExit: (de) => {
            Se(de);
          }
        });
        if ($ || !f(v) || M !== f(v)) {
          K.kill();
          return;
        }
        w = K, A(p, !1), K.focus();
      } catch (K) {
        A(p, !1), w = null, await Se({
          exitCode: 1,
          message: K instanceof Error ? K.message : String(K),
          changed: []
        });
      }
  }
  async function Se(M) {
    if (w = null, A(v, null), A(p, !1), $) return;
    const K = M.changed.length ? " · " + M.changed.length + " file" + (M.changed.length === 1 ? "" : "s") + " saved" : "", de = M.message ? M.message : "GNU nano closed" + K;
    se([{
      id: -++H,
      kind: M.exitCode ? "error" : "muted",
      text: de
    }]), A(c, r.promptPath(), !0), await Ft(), D(), N();
  }
  async function te(M) {
    if (M.key === "ArrowUp") {
      const K = r.historyUp();
      if (K !== null) {
        M.preventDefault(), A(l, K, !0), await Ft();
        const de = f(l).length;
        try {
          k.setSelectionRange(de, de);
        } catch {
        }
        requestAnimationFrame(() => J());
      }
    } else if (M.key === "ArrowDown") {
      const K = r.historyDown();
      if (K !== null) {
        M.preventDefault(), A(l, K, !0), await Ft();
        const de = f(l).length;
        try {
          k.setSelectionRange(de, de);
        } catch {
        }
        requestAnimationFrame(() => J());
      }
    } else if (M.key === "Tab") {
      M.preventDefault();
      const K = k?.selectionStart ?? f(l).length, de = r.complete(f(l), K);
      de.printed && se([{
        id: -++H,
        kind: "muted",
        text: de.printed
      }]), A(l, de.value, !0), await Ft();
      try {
        k.setSelectionRange(de.cursor, de.cursor);
      } catch {
      }
      D(), J();
    } else (M.ctrlKey || M.metaKey) && M.key.toLowerCase() === "l" ? (M.preventDefault(), A(i, [], !0), A(s, !1), A(o, !1), await Ft(), D(), N()) : M.key === "Escape" && B();
  }
  function V(M) {
    M.key === "Escape" && B();
  }
  async function ue(M) {
    if (T?.contains(M.target)) return;
    if (f(v)) {
      if (M.target?.closest(".terminal-context-menu")) return;
      w?.focus();
      return;
    }
    const K = k;
    if (!(!K || K.disabled)) {
      if (M.target === K) {
        requestAnimationFrame(() => J());
        return;
      }
      window.getSelection()?.toString() || N();
    }
  }
  function ge(M) {
    f(u) && T && !T.contains(M.target) && B();
  }
  function he() {
    J();
  }
  function Te(M) {
    M.target === k && J();
  }
  function ne(M) {
    M.target === k && J();
  }
  function _e(M) {
    if (M.preventDefault(), !y) return;
    const K = y.getBoundingClientRect();
    A(d, Math.max(4, Math.min(K.width - 196, M.clientX - K.left)), !0), A(h, Math.max(4, Math.min(K.height - 214, M.clientY - K.top)), !0), A(u, !0);
  }
  async function Oe() {
    let M = (f(v) && w ? w.getSelection() : "") || window.getSelection()?.toString() || "";
    const K = k;
    if (!M && K && K.selectionStart !== K.selectionEnd && (M = K.value.slice(K.selectionStart ?? 0, K.selectionEnd ?? 0)), !M) {
      t.api.showToast("Select terminal text to copy.");
      return;
    }
    try {
      await navigator.clipboard.writeText(M), t.api.showToast("Copied selected text.");
    } catch {
      const de = document.createElement("textarea");
      de.value = M, document.body.append(de), de.select();
      try {
        document.execCommand("copy"), t.api.showToast("Copied selected text.");
      } catch {
        t.api.showToast("Clipboard access was blocked.");
      }
      de.remove();
    }
  }
  async function je() {
    const M = k;
    if (!(!f(v) && !M))
      try {
        const K = await navigator.clipboard.readText();
        if (f(v) && w) {
          w.focus(), w.paste(K);
          return;
        }
        if (!M) return;
        M.focus();
        const de = M.selectionStart ?? M.value.length, De = M.selectionEnd ?? M.value.length;
        M.setRangeText(K, de, De, "end"), A(l, M.value, !0), requestAnimationFrame(() => J());
      } catch {
        t.api.showToast("Clipboard access was blocked. Use Ctrl+V in the prompt.");
      }
  }
  function oe() {
    if (!x) return;
    const M = document.createRange();
    M.selectNodeContents(x);
    const K = window.getSelection();
    K && (K.removeAllRanges(), K.addRange(M));
  }
  async function we(M) {
    B(), !(f(v) && (M === "clear" || M === "reset" || M === "select-all")) && (M === "copy" ? await Oe() : M === "paste" ? await je() : M === "select-all" ? oe() : M === "clear" ? (A(i, [], !0), A(s, !1), A(o, !1)) : M === "reset" && (A(i, [], !0), A(o, !1), A(s, !0), await Ft(), D(), N()), (M === "copy" || M === "paste" || M === "select-all") && (await Ft(), J()));
  }
  function Re(M) {
    const K = M.target.closest("[data-terminal-action]");
    K?.dataset.terminalAction && we(K.dataset.terminalAction);
  }
  br(() => {
    const M = () => {
      k === document.activeElement && J();
    };
    return window.addEventListener("resize", M), D(), N(), () => {
      $ = !0, w && (w.kill(), w = null), window.removeEventListener("resize", M);
    };
  });
  var Fe = s1(), I = E(Fe), X = (M) => {
    var K = r1(), de = E(K), De = (Ye) => {
      var mt = Xk();
      F(Ye, mt);
    };
    fe(de, (Ye) => {
      f(s) && Ye(De);
    });
    var Ge = _(de, 2), Ce = (Ye) => {
      var mt = mn(), Fr = ht(mt);
      Xe(Fr, 17, () => n, Js, (Dt, kr) => {
        var Sr = Qk(), Nt = R(Sr, !0);
        ee((Et) => C(Nt, Et), [() => Wk(f(kr))]), F(Dt, Sr);
      }), F(Ye, mt);
    };
    fe(Ge, (Ye) => {
      f(o) && Ye(Ce);
    });
    var qe = _(Ge, 2);
    Xe(qe, 17, () => f(i), (Ye) => Ye.id, (Ye, mt) => {
      var Fr = mn(), Dt = ht(Fr), kr = (Nt) => {
        var Et = e1(), Wt = E(Et), Qr = _(E(Wt), 2), nr = R(Qr, !0);
        Xt(), S(Wt);
        var On = _(Wt, 2), Pn = R(On, !0);
        S(Et), ee(() => {
          C(nr, f(mt).promptPath), C(Pn, f(mt).text);
        }), F(Nt, Et);
      }, Sr = (Nt) => {
        var Et = t1(), Wt = R(Et, !0);
        ee(() => {
          He(Et, 1, "terminal-result" + (f(mt).kind === "error" ? " terminal-error" : f(mt).kind === "muted" ? " terminal-muted" : f(mt).kind === "hummingfetch" ? " hummingfetch-output" : "")), C(Wt, f(mt).text);
        }), F(Nt, Et);
      };
      fe(Dt, (Nt) => {
        f(mt).kind === "command" ? Nt(kr) : Nt(Sr, -1);
      }), F(Ye, Fr);
    });
    var wt = _(qe, 2), yr = E(wt), Tn = _(E(yr), 2), In = R(Tn, !0);
    Xt(), S(yr);
    var rr = _(yr, 2);
    Je(rr), Qe(rr, (Ye) => k = Ye, () => k), S(wt), S(K), Qe(K, (Ye) => x = Ye, () => x), ee(() => {
      He(wt, 1, Wr(f(a) ? "console-form terminal-submitted-line" : "console-form")), C(In, f(c)), rr.disabled = f(a), He(rr, 1, Wr(f(a) ? "terminal-submitted-input" : void 0));
    }), Yr("submit", wt, ie), z("keydown", rr, te), fr(rr, () => f(l), (Ye) => A(l, Ye)), F(M, K);
  }, me = (M) => {
    var K = i1(), de = E(K), De = (Ce) => {
      var qe = n1();
      F(Ce, qe);
    };
    fe(de, (Ce) => {
      f(p) && Ce(De);
    });
    var Ge = _(de, 2);
    Qe(Ge, (Ce) => b = Ce, () => b), S(K), F(M, K);
  };
  fe(I, (M) => {
    f(v) ? M(me, -1) : M(X);
  });
  var ve = _(I, 2);
  Qe(ve, (M) => T = M, () => T);
  var $e = _(ve, 2);
  Qe($e, (M) => P = M, () => P), S(Fe), Qe(Fe, (M) => y = M, () => y), ee(() => {
    ce(ve, "hidden", !f(u)), Jn(ve, `left:${f(d) ?? ""}px;top:${f(h) ?? ""}px`), He($e, 1, Wr(f(m) ? "terminal-floating-cursor is-visible" : "terminal-floating-cursor"));
  }), z("contextmenu", Fe, _e), z("click", Fe, ue), z("pointerdown", Fe, ge), z("keydown", Fe, V), z("input", Fe, he), z("keyup", Fe, Te), z("focusin", Fe, ne), z("click", ve, Re), z("keydown", ve, V), F(e, Fe), at();
}
xt([
  "contextmenu",
  "click",
  "pointerdown",
  "keydown",
  "input",
  "keyup",
  "focusin"
]);
var ka = /* @__PURE__ */ new Map(), a1 = /* @__PURE__ */ U('<button type="button"> </button>'), l1 = /* @__PURE__ */ U('<img alt=""/>'), c1 = /* @__PURE__ */ U('<button type="button" class="settings-picture-button">Remove picture</button>'), u1 = /* @__PURE__ */ U('<small class="settings-inline-note">Sign in first to save a profile picture.</small>'), f1 = /* @__PURE__ */ U('<p class="settings-avatar-error" role="alert"> </p>'), d1 = /* @__PURE__ */ U("<option> </option>"), h1 = /* @__PURE__ */ U('<button type="button"><i></i> </button>'), p1 = /* @__PURE__ */ U('<button type="button"><img class="wall-swatch" alt="" loading="lazy" decoding="async"/> <b> </b></button>'), v1 = /* @__PURE__ */ U('<div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small> <button type="button" class="settings-link">Refresh</button></div>'), m1 = /* @__PURE__ */ U('<span class="settings-app-icon"><!></span>'), g1 = /* @__PURE__ */ U('<label><input type="checkbox"/> <span> </span></label>'), w1 = /* @__PURE__ */ U('<div class="settings-app-perms"></div>'), _1 = /* @__PURE__ */ U('<p class="settings-app-noperms">No permissions requested.</p>'), b1 = /* @__PURE__ */ U('<div class="settings-app-card"><div class="settings-app-head"><!> <div class="settings-app-title"><b> </b> <small> </small></div></div> <p> </p> <!> <div class="settings-app-actions"><button type="button">Open</button> <button type="button" class="settings-uninstall">Uninstall</button></div></div>'), y1 = /* @__PURE__ */ U('<div class="settings-apps"></div>'), k1 = /* @__PURE__ */ U('<p class="settings-apps-empty">No installed applications yet.</p>'), S1 = /* @__PURE__ */ U('<p class="settings-inline-note" id="disk-note"> </p>'), x1 = /* @__PURE__ */ U('<div class="settings-app"><aside class="settings-sidebar"><b>Settings</b> <!></aside> <div class="settings-page"><section class="settings-account" id="settings-account"><h2>Account</h2> <div class="settings-account-row"><span class="settings-account-avatar" aria-hidden="true"><!></span> <div class="settings-account-info"><b> </b> <small> </small></div> <button type="button" class="settings-signin" data-action="signin"> </button></div> <div class="settings-picture-actions"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden=""/> <button type="button" class="settings-picture-button"> </button> <!> <!></div> <!> <label class="setting-check"><span><b>Login screen when HummingOS opens</b><small>Show the login screen at startup. You can still continue without an account.</small></span> <input id="lock-on-open" type="checkbox"/></label> <p>Signing in is optional. Use the sign-in button above, or press the Windows key and choose Sign in. Logging out locks the desktop.</p> <label class="setting-check settings-select-row"><span><b>Automatic locking</b><small>Lock the desktop to the login screen after this time without activity. Choose Off to disable automatic locking.</small></span> <select id="auto-lock-minutes"></select></label></section> <section id="settings-appearance"><h2>Appearance</h2> <p>Choose a theme.</p> <div class="theme-grid"></div> <label class="setting-range"><span><b>Accent color</b><small>Highlight color for buttons, links and selected items.</small></span> <input type="color" id="accent-color"/></label> <label class="setting-check settings-select-row"><span><b>Text size</b><small>Scale text in the desktop and apps.</small></span> <select id="font-scale"><option>Small (90%)</option><option>Normal (100%)</option><option>Large (110%)</option><option>Extra large (120%)</option></select></label> <label class="setting-check settings-select-row"><span><b>Desktop zoom</b><small>Scale the whole desktop.</small></span> <select id="zoom-level"><option>75%</option><option>80%</option><option>90%</option><option>100%</option><option>110%</option><option>125%</option><option>150%</option></select></label> <label class="setting-check"><span><b>Animations</b><small>Animate windows, menus and panels.</small></span> <input id="animations" type="checkbox"/></label></section> <section id="settings-background"><h2>Desktop background</h2> <p>Choose a desktop background.</p> <div class="wall-grid"></div> <div class="wall-apply-row"><span> </span> <button type="button" data-wall-apply="">Apply</button></div></section> <section id="settings-taskbar"><h2>Home taskbar</h2> <div class="theme-grid taskbar-mode-grid"><button type="button" data-taskbar-mode="docked"><i class="swatch docked"></i>Docked</button> <button type="button" data-taskbar-mode="floating"><i class="swatch floating"></i>Floating island</button></div> <label class="setting-check"><span><b>Liquid glass</b><small>Use a clear, blurred glass panel with a bright top edge.</small></span> <input id="taskbar-liquid-glass" type="checkbox"/></label> <label class="setting-check"><span><b>Automatically hide Home taskbar</b><small>Move the pointer to the bottom edge to reveal it.</small></span> <input id="taskbar-autohide" type="checkbox"/></label> <label class="setting-range"><span><b>Taskbar transparency</b><small>Drag right to make the taskbar panel more transparent. It works with docked, floating island and liquid glass modes.</small></span> <input id="taskbar-transparency" type="range" min="0" max="90" step="1"/> <output id="taskbar-transparency-value"> </output></label> <label class="setting-check settings-select-row"><span><b>Icon size</b><small>Change the size of taskbar icons.</small></span> <select id="taskbar-icon-size"><option>Small</option><option>Normal</option><option>Large</option></select></label> <label class="setting-check"><span><b>Show seconds in clock</b><small>Show seconds in the taskbar and lock screen clock.</small></span> <input id="taskbar-show-seconds" type="checkbox"/></label> <label class="setting-check"><span><b>24-hour clock</b><small>Use a 24-hour time format.</small></span> <input id="clock-24h" type="checkbox"/></label></section> <section id="settings-desktop"><h2>Desktop</h2> <label class="setting-check"><span><b>Show desktop icons</b><small>Show application icons on the desktop.</small></span> <input id="show-desktop-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Reduce motion</b><small>Shorten transitions and animations.</small></span> <input id="reduce-motion" type="checkbox"/></label> <div class="settings-action-row"><button type="button" class="settings-startup">Reset desktop settings</button></div></section> <section id="settings-browser"><h2>Browser opening</h2> <label class="field"><b>Open Browser in</b> <select id="browser-open-mode"><option>Normal page</option><option>about:blank</option><option>blob:</option></select></label> <label class="setting-check"><span><b>Automatically use this opening mode</b><small>Apply the selected wrapper every time Browser opens.</small></span> <input id="browser-auto-open" type="checkbox"/></label> <p>Changes apply the next time Browser opens.</p></section> <section id="settings-applications"><h2>Applications</h2> <p>Install <b>.hmng</b> executables or HTML apps. They appear in the launcher.</p> <div class="settings-app-actions"><input type="file" accept=".hmng,application/x-hummingos-package" hidden=""/> <input type="file" accept=".html,.htm,text/html" hidden=""/> <button type="button" class="settings-startup">Install .hmng package</button> <button type="button" class="settings-startup">Import HTML app</button></div> <!> <!></section> <section id="settings-files"><h2>Files &amp; disk</h2> <p>Open <b>Root file system</b> in Files to browse and edit desktop, app and cache files.</p> <label class="setting-range"><span><b>Disk size</b><small>Set the virtual disk size. The browser sets the real storage limit for this site.</small></span> <input id="disk-size" type="number" min="1" max="1024" step="1"/> <output>GB</output></label> <div class="settings-action-row"><button type="button" class="settings-startup" id="disk-apply"> </button> <button type="button" class="settings-startup">Refresh storage</button></div> <!> <div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small></div> <div class="settings-action-row"><button type="button" class="settings-startup settings-logout">Clear browser data</button></div></section> <section id="settings-network"><h2>Network</h2> <p>Connection details come from the browser.</p> <dl class="settings-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Origin</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div></dl></section> <section id="settings-about"><h2>About this desktop</h2> <p>HummingOS stores desktop files, apps, accounts, settings and caches in this browser. The browser provides the network connection and the application engine.</p> <div class="settings-action-row"><button type="button" data-action="logout" class="settings-startup settings-logout" title="Lock HummingOS and return to the login screen">Log out / Lock screen</button> <button type="button" data-action="startup" class="settings-startup">Return to startup</button></div></section></div></div>');
function A1(e, t) {
  ot(t, !0);
  let r = wi(t, "controller", 7), n = /* @__PURE__ */ W(null);
  const i = /* @__PURE__ */ Ae(() => f(n) ?? r().prefs.wallpaper);
  let s = /* @__PURE__ */ W(Ze({})), o, a, l, c = /* @__PURE__ */ W(""), u = /* @__PURE__ */ W(!1), d = /* @__PURE__ */ W(null), h = /* @__PURE__ */ W(!1), m = /* @__PURE__ */ W(null), v = /* @__PURE__ */ W(10), p = /* @__PURE__ */ W(!1), g = /* @__PURE__ */ W(""), w = /* @__PURE__ */ W("#2f7fb8"), b, y = /* @__PURE__ */ W("account");
  const x = [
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
  function k(O) {
    A(y, O, !0);
    const Z = document.getElementById("settings-" + O);
    if (!Z || !b) return;
    const re = b.scrollTop + Z.getBoundingClientRect().top - b.getBoundingClientRect().top - 8;
    b.scrollTo({
      top: Math.max(0, re),
      behavior: r().prefs.reduceMotion || !r().prefs.animations ? "auto" : "smooth"
    });
  }
  function T() {
    if (!b) return;
    const O = b.getBoundingClientRect().top;
    let Z = x[0];
    for (const re of x) {
      const ae = document.getElementById("settings-" + re);
      ae && ae.getBoundingClientRect().top - O <= 30 && (Z = re);
    }
    Z !== f(y) && A(y, Z, !0);
  }
  const P = /* @__PURE__ */ Ae(() => r().activeAccount), H = /* @__PURE__ */ Ae(() => r().apps.filter((O) => O.source !== "builtin")), $ = /* @__PURE__ */ Ae(() => !f(d)?.quota || !f(d)?.usage ? 0 : Math.min(100, Math.round(f(d).usage / f(d).quota * 1e3) / 10));
  function D(O) {
    const Z = Number(O) || 0;
    return Z < 1024 ? Z + " B" : Z < 1048576 ? (Z / 1024).toFixed(1) + " KB" : Z < 1073741824 ? (Z / 1048576).toFixed(1) + " MB" : (Z / 1073741824).toFixed(2) + " GB";
  }
  async function B(O, Z) {
    if (f(s)[O]) return;
    const re = ka.get(O);
    if (re) {
      A(s, {
        ...f(s),
        [O]: re
      }, !0);
      return;
    }
    const ae = Yd(O);
    try {
      if (typeof createImageBitmap == "function") {
        const it = await fetch(`./assets/wallpapers/${Z}`, { cache: "force-cache" });
        if (!it.ok) throw new Error("HTTP " + it.status);
        const sr = await it.blob(), Ar = await createImageBitmap(sr, {
          resizeWidth: 360,
          resizeHeight: 204,
          resizeQuality: "low"
        }), or = document.createElement("canvas");
        or.width = Ar.width, or.height = Ar.height;
        const hs = or.getContext("2d", { alpha: !1 });
        if (hs) {
          hs.drawImage(Ar, 0, 0, or.width, or.height), Ar.close?.();
          let Ln = await new Promise((jr) => or.toBlob(jr, "image/webp", 0.58));
          if (Ln || (Ln = await new Promise((jr) => or.toBlob(jr, "image/jpeg", 0.58))), Ln) {
            const jr = URL.createObjectURL(Ln);
            ka.set(O, jr), A(s, {
              ...f(s),
              [O]: jr
            }, !0);
            return;
          }
        }
        Ar.close?.();
      }
      ka.set(O, ae), A(s, {
        ...f(s),
        [O]: ae
      }, !0);
    } catch {
      A(s, {
        ...f(s),
        [O]: ae
      }, !0);
    }
  }
  async function Q() {
    try {
      A(d, await r().storage?.storageEstimate?.() || null, !0);
    } catch {
      A(d, null);
    }
    try {
      A(m, await navigator.storage?.persisted?.() ?? null, !0);
    } catch {
    }
    if (!f(g)) {
      const O = Math.max(10, Math.round((f(d)?.quota || 0) / 1073741824 * 10) / 10);
      A(v, r().prefs.virtualDiskGb || O, !0);
    }
  }
  async function J() {
    A(p, !0), A(g, "");
    const O = Math.max(1, Math.min(1024, Number(f(v)) || 10));
    A(v, O, !0);
    try {
      navigator.storage?.persist && await navigator.storage.persist(), A(m, await navigator.storage?.persisted?.() ?? f(m), !0);
      const Z = r().storage;
      Z?.setSystemMetadata && await Z.setSystemMetadata("virtualDiskGb", O), r().prefs.virtualDiskGb = O, r().savePrefs(), A(d, await r().storage?.storageEstimate?.() || f(d), !0);
      const re = (f(d)?.quota || 0) / 1073741824;
      A(g, `Disk size set to ${O} GB in HummingOS. This browser allows about ${re.toFixed(1)} GB of storage for this site, so the real limit is ${Math.min(O, re).toFixed(1)} GB.`);
    } catch (Z) {
      A(g, Z instanceof Error ? Z.message : String(Z), !0);
    } finally {
      A(p, !1);
    }
  }
  async function N() {
    if (await r().confirm({
      title: "Clear all HummingOS data?",
      message: "This removes files, apps, accounts and settings stored in this browser.",
      confirmLabel: "Clear data",
      danger: !0
    }))
      try {
        if (navigator.storage?.getDirectory) {
          const O = await navigator.storage.getDirectory();
          for await (const [Z] of O.entries()) try {
            await O.removeEntry(Z, { recursive: !0 });
          } catch {
          }
        }
        r().showToast("Browser data cleared. Reload to start fresh.");
      } catch (O) {
        r().showToast(O instanceof Error ? O.message : String(O), "error");
      }
  }
  br(() => {
    let O = !1;
    return (async () => {
      for (const Z of Gi) {
        if (O) return;
        await B(Z.id, Z.file);
      }
    })(), Q(), (async () => {
      try {
        const Z = r().storage, re = Number(await Z?.getSystemMetadata?.("virtualDiskGb", 0));
        re > 0 ? A(v, re, !0) : A(v, r().prefs.virtualDiskGb || f(v), !0), A(w, r().prefs.accentColor || "#2f7fb8", !0);
      } catch {
      }
    })(), () => {
      O = !0;
    };
  });
  function se() {
    r().setWallpaper(f(i)), r().showToast("Desktop background applied");
  }
  async function ie(O) {
    const Z = O.currentTarget, re = Z.files?.[0];
    if (Z.value = "", !(!re || !f(P))) {
      A(c, ""), A(u, !0);
      try {
        await r().updateAvatar(f(P).id, re);
      } catch (ae) {
        A(c, ae instanceof Error ? ae.message : String(ae), !0);
      } finally {
        A(u, !1);
      }
    }
  }
  async function pe() {
    if (f(P)) {
      A(c, "");
      try {
        await r().removeAvatar(f(P).id);
      } catch (O) {
        A(c, O instanceof Error ? O.message : String(O), !0);
      }
    }
  }
  async function Se(O) {
    const Z = O.currentTarget, re = Z.files?.[0];
    if (Z.value = "", !!re) {
      A(h, !0);
      try {
        const ae = new Uint8Array(await re.arrayBuffer());
        await r().promptInstallHmng(ae, re.name);
      } catch (ae) {
        r().showToast(ae instanceof Error ? ae.message : String(ae), "error");
      } finally {
        A(h, !1);
      }
    }
  }
  async function te(O) {
    const Z = O.currentTarget, re = Z.files?.[0];
    if (Z.value = "", !!re)
      try {
        if (re.size > 4194304) throw new Error("HTML apps up to 4 MB can be imported here. Use an HMNG package for larger apps.");
        const ae = await re.text();
        await r().installHtmlText(ae, re.name);
      } catch (ae) {
        r().showToast(ae instanceof Error ? ae.message : String(ae), "error");
      }
  }
  function V(O, Z) {
    const re = O.grantedPermissions || [], ae = re.includes(Z) ? re.filter((it) => it !== Z) : [...re, Z];
    r().setAppPermissions(O.id, ae);
  }
  function ue(O) {
    return O.runtime === "hmng" ? "HMNG executable" : "HTML application";
  }
  function ge(O) {
    r().prefs.taskbarTransparency = Math.max(0, Math.min(90, Number(O) || 0));
  }
  var he = x1(), Te = E(he), ne = _(E(Te), 2);
  Xe(ne, 17, () => x, Js, (O, Z) => {
    var re = a1();
    let ae;
    var it = R(re, !0);
    ee(() => {
      ce(re, "data-settings-jump", f(Z)), ae = He(re, 1, "", null, ae, { active: f(y) === f(Z) }), C(it, f(Z) === "account" ? "Account" : f(Z) === "appearance" ? "Appearance" : f(Z) === "background" ? "Desktop background" : f(Z) === "taskbar" ? "Home taskbar" : f(Z) === "desktop" ? "Desktop" : f(Z) === "browser" ? "Browser opening" : f(Z) === "applications" ? "Applications" : f(Z) === "files" ? "Files & disk" : f(Z) === "network" ? "Network" : "About");
    }), z("click", re, () => k(f(Z))), F(O, re);
  }), S(Te);
  var _e = _(Te, 2), Oe = E(_e), je = _(E(Oe), 2), oe = E(je), we = E(oe), Re = (O) => {
    var Z = l1();
    ee(() => ce(Z, "src", r().avatar)), F(O, Z);
  }, Fe = (O) => {
    var Z = oi();
    ee((re) => C(Z, re), [() => ji(r().displayName)]), F(O, Z);
  };
  fe(we, (O) => {
    r().avatar ? O(Re) : O(Fe, -1);
  }), S(oe);
  var I = _(oe, 2), X = E(I), me = R(X, !0), ve = _(X, 2), $e = R(ve, !0);
  S(I);
  var M = _(I, 2), K = R(M, !0);
  S(je);
  var de = _(je, 2), De = E(de);
  Qe(De, (O) => o = O, () => o);
  var Ge = _(De, 2), Ce = R(Ge, !0), qe = _(Ge, 2), wt = (O) => {
    var Z = c1();
    ee(() => Z.disabled = f(u)), z("click", Z, pe), F(O, Z);
  };
  fe(qe, (O) => {
    f(P)?.avatar && O(wt);
  });
  var yr = _(qe, 2), Tn = (O) => {
    var Z = u1();
    F(O, Z);
  };
  fe(yr, (O) => {
    f(P) || O(Tn);
  }), S(de);
  var In = _(de, 2), rr = (O) => {
    var Z = f1(), re = R(Z, !0);
    ee(() => C(re, f(c))), F(O, Z);
  };
  fe(In, (O) => {
    f(c) && O(rr);
  });
  var Ye = _(In, 2), mt = _(E(Ye), 2);
  Je(mt), S(Ye);
  var Fr = _(Ye, 4), Dt = _(E(Fr), 2);
  Xe(Dt, 21, () => ek, (O) => O.value, (O, Z) => {
    var re = d1(), ae = R(re, !0), it = {};
    ee((sr) => {
      C(ae, f(Z).label), it !== (it = sr) && (re.value = (re.__value = it) ?? "");
    }, [() => String(f(Z).value)]), F(O, re);
  }), S(Dt);
  var kr;
  Ti(Dt), S(Fr), S(Oe);
  var Sr = _(Oe, 2), Nt = _(E(Sr), 4);
  Xe(Nt, 21, () => Kd, (O) => O.id, (O, Z) => {
    var re = h1(), ae = E(re), it = _(ae, 1, !0);
    S(re), ee(() => {
      He(re, 1, Wr(r().prefs.theme === f(Z).id ? "selected" : "")), ce(re, "data-theme-choice", f(Z).id), He(ae, 1, `swatch ${f(Z).id ?? ""}`), C(it, f(Z).label);
    }), z("click", re, () => r().setTheme(f(Z).id)), F(O, re);
  }), S(Nt);
  var Et = _(Nt, 2), Wt = _(E(Et), 2);
  Je(Wt), S(Et);
  var Qr = _(Et, 2), nr = _(E(Qr), 2), On = E(nr);
  On.value = On.__value = "90";
  var Pn = _(On);
  Pn.value = Pn.__value = "100";
  var j = _(Pn);
  j.value = j.__value = "110";
  var q = _(j);
  q.value = q.__value = "120", S(nr);
  var be;
  Ti(nr), S(Qr);
  var kt = _(Qr, 2), Ue = _(E(kt), 2), ir = E(Ue);
  ir.value = ir.__value = "75";
  var Lt = _(ir);
  Lt.value = Lt.__value = "80";
  var en = _(Lt);
  en.value = en.__value = "90";
  var Hr = _(en);
  Hr.value = Hr.__value = "100";
  var tn = _(Hr);
  tn.value = tn.__value = "110";
  var Mn = _(tn);
  Mn.value = Mn.__value = "125";
  var Qn = _(Mn);
  Qn.value = Qn.__value = "150", S(Ue);
  var rn;
  Ti(Ue), S(kt);
  var Be = _(kt, 2), ft = _(E(Be), 2);
  Je(ft), S(Be), S(Sr);
  var ke = _(Sr, 2), Ne = _(E(ke), 4);
  Xe(Ne, 21, () => Gi, (O) => O.id, (O, Z) => {
    var re = p1(), ae = E(re), it = _(ae, 2), sr = R(it, !0);
    S(re), ee(() => {
      He(re, 1, Wr(f(i) === f(Z).id ? "selected" : "")), ce(re, "data-wall-choice", f(Z).id), ce(ae, "src", f(s)[f(Z).id] || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="), ce(ae, "data-wallpaper-preview", f(Z).id), C(sr, f(Z).label);
    }), z("click", re, () => {
      A(n, f(Z).id, !0);
    }), F(O, re);
  }), S(Ne);
  var nt = _(Ne, 2), Ve = E(nt), lt = R(Ve, !0), dt = _(Ve, 2);
  S(nt), S(ke);
  var _t = _(ke, 2), Tt = _(E(_t), 2), It = E(Tt), Gt = _(It, 2);
  S(Tt);
  var Rt = _(Tt, 2), xr = _(E(Rt), 2);
  Je(xr), S(Rt);
  var ei = _(Rt, 2), ki = _(E(ei), 2);
  Je(ki), S(ei);
  var Nn = _(ei, 2), zn = _(E(Nn), 2);
  Je(zn);
  var $n = _(zn, 2), cs = R($n);
  S(Nn);
  var Si = _(Nn, 2), Cn = _(E(Si), 2), Eo = E(Cn);
  Eo.value = Eo.__value = "small";
  var To = _(Eo);
  To.value = To.__value = "normal";
  var nc = _(To);
  nc.value = nc.__value = "large", S(Cn);
  var us;
  Ti(Cn), S(Si);
  var Io = _(Si, 2), Oo = _(E(Io), 2);
  Je(Oo), S(Io);
  var ic = _(Io, 2), Po = _(E(ic), 2);
  Je(Po), S(ic), S(_t);
  var Mo = _(_t, 2), No = _(E(Mo), 2), zo = _(E(No), 2);
  Je(zo), S(No);
  var $o = _(No, 2), Co = _(E($o), 2);
  Je(Co), S($o);
  var ih = _($o, 2), sh = R(ih);
  S(Mo);
  var Do = _(Mo, 2), Lo = _(E(Do), 2), Dn = _(E(Lo), 2), Ro = E(Dn);
  Ro.value = Ro.__value = "normal";
  var Fo = _(Ro);
  Fo.value = Fo.__value = "about:blank";
  var sc = _(Fo);
  sc.value = sc.__value = "blob", S(Dn);
  var fs;
  Ti(Dn), S(Lo);
  var oc = _(Lo, 2), Ho = _(E(oc), 2);
  Je(Ho), S(oc), Xt(2), S(Do);
  var jo = _(Do, 2), Bo = _(E(jo), 4), Zo = E(Bo);
  Qe(Zo, (O) => a = O, () => a);
  var Uo = _(Zo, 2);
  Qe(Uo, (O) => l = O, () => l);
  var Wo = _(Uo, 2), ac = _(Wo, 2);
  S(Bo);
  var lc = _(Bo, 2), oh = (O) => {
    var Z = v1(), re = E(Z), ae = R(re), it = _(re, 2), sr = R(it, !0), Ar = _(it, 2);
    S(Z), ee((or) => {
      Jn(ae, `width:${f($)}%`), C(sr, or);
    }, [() => f(d)?.quota ? `${D(f(d).usage)} used of ${D(f(d).quota)}` : "Storage usage is not available."]), z("click", Ar, () => {
      Q();
    }), F(O, Z);
  };
  fe(lc, (O) => {
    r().storage?.storageEstimate && O(oh);
  });
  var ah = _(lc, 2), lh = (O) => {
    var Z = y1();
    Xe(Z, 21, () => f(H), (re) => re.id, (re, ae) => {
      var it = b1(), sr = E(it), Ar = E(sr), or = (qt) => {
        var ar = m1(), xi = E(ar);
        pi(xi, { get app() {
          return f(ae);
        } }), S(ar), F(qt, ar);
      }, hs = /* @__PURE__ */ Ae(() => qd(f(ae)));
      fe(Ar, (qt) => {
        f(hs) && qt(or);
      });
      var Ln = _(Ar, 2), jr = E(Ln), Oh = R(jr, !0), Ph = _(jr, 2), Mh = R(Ph);
      S(Ln), S(sr);
      var mc = _(sr, 2), Nh = R(mc, !0), gc = _(mc, 2), zh = (qt) => {
        var ar = w1();
        Xe(ar, 20, () => f(ae).permissions, (xi) => xi, (xi, Ai) => {
          var ps = g1(), vs = E(ps);
          Je(vs);
          var Dh = _(vs, 2), Lh = R(Dh, !0);
          S(ps), ee((Rh, Fh, Hh) => {
            ce(ps, "title", Rh), cr(vs, Fh), C(Lh, Hh);
          }, [
            () => tl(Ai)?.description || "",
            () => (f(ae).grantedPermissions || []).includes(Ai),
            () => tl(Ai)?.title || Ai
          ]), z("change", vs, () => V(f(ae), Ai)), F(xi, ps);
        }), S(ar), F(qt, ar);
      }, $h = (qt) => {
        var ar = _1();
        F(qt, ar);
      };
      fe(gc, (qt) => {
        f(ae).permissions.length ? qt(zh) : qt($h, -1);
      });
      var wc = _(gc, 2), _c = E(wc), Ch = _(_c, 2);
      S(wc), S(it), ee((qt, ar) => {
        C(Oh, f(ae).name), C(Mh, `v${f(ae).version ?? ""} · ${qt ?? ""} · ${ar ?? ""}${f(ae).signed ? " · signed" : ""}`), C(Nh, f(ae).description);
      }, [() => ue(f(ae)), () => f(ae).source === "custom" ? "HTML/custom app" : f(ae).packageSize ? D(f(ae).packageSize) : "installed"]), z("click", _c, () => r().openApp(f(ae).id)), z("click", Ch, () => {
        r().uninstallApp(f(ae).id);
      }), F(re, it);
    }), S(Z), F(O, Z);
  }, ch = (O) => {
    var Z = k1();
    F(O, Z);
  };
  fe(ah, (O) => {
    f(H).length ? O(lh) : O(ch, -1);
  }), S(jo);
  var Go = _(jo, 2), qo = _(E(Go), 4), Vo = _(E(qo), 2);
  Je(Vo), Xt(2), S(qo);
  var Jo = _(qo, 2), ds = E(Jo), uh = R(ds, !0), fh = _(ds, 2);
  S(Jo);
  var cc = _(Jo, 2), dh = (O) => {
    var Z = S1(), re = R(Z, !0);
    ee(() => C(re, f(g))), F(O, Z);
  };
  fe(cc, (O) => {
    f(g) && O(dh);
  });
  var Ko = _(cc, 2), uc = E(Ko), hh = R(uc), ph = _(uc, 2), vh = R(ph);
  S(Ko);
  var mh = _(Ko, 2), gh = R(mh);
  S(Go);
  var Yo = _(Go, 2), fc = _(E(Yo), 4), Xo = E(fc), wh = _(E(Xo)), _h = R(wh, !0);
  S(Xo);
  var Qo = _(Xo, 2), bh = _(E(Qo)), yh = R(bh, !0);
  S(Qo);
  var ea = _(Qo, 2), kh = _(E(ea)), Sh = R(kh, !0);
  S(ea);
  var ta = _(ea, 2), xh = _(E(ta)), Ah = R(xh, !0);
  S(ta);
  var dc = _(ta, 2), Eh = _(E(dc)), Th = R(Eh, !0);
  S(dc), S(fc), S(Yo);
  var hc = _(Yo, 2), pc = _(E(hc), 4), vc = E(pc), Ih = _(vc, 2);
  S(pc), S(hc), S(_e), Qe(_e, (O) => b = O, () => b), S(he), ee((O, Z, re, ae) => {
    C(me, r().displayName), C($e, f(P) ? "Signed in on this browser" : "Not signed in"), C(K, f(P) ? "Switch account" : "Sign in"), Ge.disabled = !f(P) || f(u), C(Ce, f(u) ? "Saving picture…" : f(P)?.avatar ? "Change picture" : "Choose profile picture"), cr(mt, r().prefs.lockOnOpen), kr !== (kr = O) && (Dt.value = (Dt.__value = kr) ?? "", ti(Dt, kr)), Ns(Wt, f(w)), be !== (be = Z) && (nr.value = (nr.__value = be) ?? "", ti(nr, be)), rn !== (rn = re) && (Ue.value = (Ue.__value = rn) ?? "", ti(Ue, rn)), cr(ft, r().prefs.animations), C(lt, f(i) === r().prefs.wallpaper ? "Current background" : "Background selected — not applied yet"), dt.disabled = f(i) === r().prefs.wallpaper, He(It, 1, Wr(r().prefs.taskbarMode === "docked" ? "selected" : "")), He(Gt, 1, Wr(r().prefs.taskbarMode === "floating" ? "selected" : "")), cr(xr, r().prefs.taskbarLiquidGlass), cr(ki, r().prefs.taskbarAutoHide), Ns(zn, r().prefs.taskbarTransparency), C(cs, `${r().prefs.taskbarTransparency ?? ""}%`), us !== (us = r().prefs.taskbarIconSize) && (Cn.value = (Cn.__value = us) ?? "", ti(Cn, us)), cr(Oo, r().prefs.taskbarShowSeconds), cr(Po, r().prefs.clock24Hour), cr(zo, r().prefs.showDesktopIcons), cr(Co, r().prefs.reduceMotion), fs !== (fs = r().prefs.browserOpenMode) && (Dn.value = (Dn.__value = fs) ?? "", ti(Dn, fs)), cr(Ho, r().prefs.browserAutoOpenMode), Wo.disabled = f(h), ac.disabled = f(h), Ns(Vo, f(v)), ds.disabled = f(p), C(uh, f(p) ? "Applying…" : "Set disk size"), Jn(hh, `width:${f($)}%`), C(vh, `${ae ?? ""} · ${r().storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"}${f(m) === null ? "" : f(m) ? " · persistent" : " · best effort"}`), C(_h, r().networkInfo.protocol), C(yh, r().networkInfo.host || "Local file"), C(Sh, r().networkInfo.origin), C(Ah, r().networkInfo.proxy), C(Th, r().networkInfo.webSocket);
  }, [
    () => String(r().prefs.autoLockMinutes),
    () => String(r().prefs.fontScale),
    () => String(r().prefs.zoomLevel),
    () => f(d)?.quota ? `${D(f(d).usage)} used of ${D(f(d).quota)} available (${f($)}%)` : "Storage usage is not available in this browser."
  ]), Yr("scroll", _e, T), z("click", M, () => r().openSignInPrompt()), z("change", De, ie), z("click", Ge, () => o?.click()), z("change", mt, (O) => r().setLockOnOpen(O.currentTarget.checked)), z("change", Dt, (O) => r().setAutoLockMinutes(Number(O.currentTarget.value))), z("input", Wt, (O) => {
    A(w, O.currentTarget.value, !0), r().setPref("accentColor", f(w));
  }), z("change", nr, (O) => r().setPref("fontScale", Number(O.currentTarget.value))), z("change", Ue, (O) => r().setZoomLevel(Number(O.currentTarget.value))), z("change", ft, (O) => r().setPref("animations", O.currentTarget.checked)), z("click", dt, se), z("click", It, () => r().setPref("taskbarMode", "docked")), z("click", Gt, () => r().setPref("taskbarMode", "floating")), z("change", xr, (O) => r().setPref("taskbarLiquidGlass", O.currentTarget.checked)), z("change", ki, (O) => r().setPref("taskbarAutoHide", O.currentTarget.checked)), z("input", zn, (O) => ge(Number(O.currentTarget.value))), z("change", zn, () => r().savePrefs()), z("change", Cn, (O) => r().setPref("taskbarIconSize", O.currentTarget.value)), z("change", Oo, (O) => r().setPref("taskbarShowSeconds", O.currentTarget.checked)), z("change", Po, (O) => r().setPref("clock24Hour", O.currentTarget.checked)), z("change", zo, (O) => r().setPref("showDesktopIcons", O.currentTarget.checked)), z("change", Co, (O) => r().setReduceMotion(O.currentTarget.checked)), z("click", sh, () => {
    r().resetPrefs(), A(w, r().prefs.accentColor, !0), r().showToast("Desktop settings reset");
  }), z("change", Dn, (O) => {
    r().prefs.browserOpenMode = O.currentTarget.value, r().savePrefs();
  }), z("change", Ho, (O) => {
    r().prefs.browserAutoOpenMode = O.currentTarget.checked, r().savePrefs();
  }), z("change", Zo, Se), z("change", Uo, te), z("click", Wo, () => a?.click()), z("click", ac, () => l?.click()), z("input", Vo, (O) => {
    A(v, Number(O.currentTarget.value) || 10, !0);
  }), z("click", ds, J), z("click", fh, () => {
    Q();
  }), z("click", gh, () => {
    N();
  }), z("click", vc, () => r().logout()), z("click", Ih, () => r().returnToStartup()), F(e, he), at();
}
xt([
  "click",
  "change",
  "input"
]);
var E1 = /* @__PURE__ */ U('<div class="about-app"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/> <h2>HummingOS</h2> <p>Browser desktop · JavaScript mode</p> <dl><div><dt>Environment</dt><dd>JavaScript only</dd></div> <div><dt>Platform</dt><dd> </dd></div> <div><dt>Storage</dt><dd> </dd></div> <div><dt>Desktop</dt><dd>HummingOS shell (Svelte 5)</dd></div> <div><dt>Applications</dt><dd> </dd></div> <div><dt>Executables</dt><dd>HMNG packages · HTML apps</dd></div></dl> <p class="about-credit">Original code and materials by humming[bird]Tech. Used and modified under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p></div>');
function T1(e, t) {
  ot(t, !0);
  var r = E1(), n = _(E(r), 6), i = _(E(n), 2), s = _(E(i)), o = R(s);
  S(i);
  var a = _(i, 2), l = _(E(a)), c = R(l, !0);
  S(a);
  var u = _(a, 4), d = _(E(u)), h = R(d);
  S(u), Xt(2), S(n), Xt(2), S(r), ee(() => {
    C(o, `HummingOS ${t.controller.version ?? ""}`), C(c, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), C(h, `${t.controller.apps.length ?? ""} registered`);
  }), F(e, r), at();
}
var yi = [
  0,
  97,
  115,
  109,
  1,
  0,
  0,
  0
], I1 = [...yi], O1 = [
  ...yi,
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
], P1 = [
  ...yi,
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
], M1 = [
  ...yi,
  5,
  4,
  1,
  3,
  1,
  1
], N1 = [
  ...yi,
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
], z1 = [
  0,
  97,
  115,
  109,
  13,
  0,
  1,
  0
], $1 = [
  ...yi,
  5,
  3,
  1,
  4,
  1
];
function Hn(e) {
  try {
    return typeof WebAssembly > "u" || typeof WebAssembly.validate != "function" ? !1 : WebAssembly.validate(new Uint8Array(e));
  } catch {
    return !1;
  }
}
var Sa = null;
function eh(e = !1) {
  if (Sa && !e) return Sa;
  const t = typeof WebAssembly < "u", r = typeof SharedArrayBuffer < "u", n = typeof globalThis < "u" && globalThis.crossOriginIsolated === !0, i = {
    core: t && Hn(I1),
    gc: t && Hn(P1),
    simd: t && Hn(O1),
    threads: t && r && n && Hn(M1),
    exceptions: t && Hn(N1),
    componentModel: t && Hn(z1),
    memory64: t && Hn($1),
    crossOriginIsolated: n
  };
  return Sa = i, i;
}
function C1(e, t) {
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
    throw new G("HMNG_CAPABILITY", "No entry variant matches the capabilities of this browser.");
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
  throw new G("HMNG_MANIFEST_INVALID", "The manifest does not define an entry point.");
}
var xa = {
  wasm: "core",
  "wasm-gc": "gc",
  "wasm-simd": "simd",
  "wasm-threads": "threads",
  "wasm-exceptions": "exceptions",
  "wasm-component": "componentModel"
}, D1 = /* @__PURE__ */ new Set([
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
function L1(e, t) {
  if (e.requiredRuntimes?.length) return e.requiredRuntimes;
  const r = /* @__PURE__ */ new Set();
  if (e.entry.html && r.add("html"), (e.entry.module || e.entry.worker) && r.add("esm"), e.entry.worker && r.add("worker"), e.entry.variant) for (const n of Object.values(e.entry.variant))
    n.html && r.add("html"), n.module && r.add("esm");
  for (const n of t?.modules || [])
    n.type.startsWith("wasm") && r.add("wasm"), (n.type === "wasm-gc" || n.type === "wasmgc") && r.add("wasm-gc"), n.type === "wasm-component" && r.add("wasm-component"), n.type === "webcomponent" && r.add("webcomponents");
  return Array.from(r);
}
function R1(e, t, r) {
  const n = [], i = [], s = !!(e.entry.variant && (e.entry.variant.default || e.entry.variant["no-wasm-gc"]));
  e.compatibility?.minRuntime && p0("1.0.0", e.compatibility.minRuntime) < 0 && (n.push("runtime"), i.push(`This application needs HummingOS runtime ${e.compatibility.minRuntime} or newer.`));
  for (const a of L1(e, r)) {
    if (a in xa) {
      if (!t[xa[a]]) {
        const l = a === "wasm" ? "WebAssembly" : a.replace("wasm-", "WebAssembly ").toUpperCase();
        if (s && a !== "wasm") {
          i.push(`${l} is not available in this browser; the fallback build will be used.`);
          continue;
        }
        n.push(a);
        const c = a === "wasm-threads" && !t.crossOriginIsolated ? "it needs a cross-origin isolated page for shared memory" : "this browser does not support it";
        i.push(`This application needs ${l}, but ${c}.`);
      }
      continue;
    }
    D1.has(a) || (n.push(a), i.push(`This application needs the "${a}" runtime, which this version of HummingOS does not support.`));
  }
  const o = e.capabilities?.wasm;
  if (o) {
    const a = [
      [
        "wasm-gc",
        o.gc,
        "WebAssembly GC"
      ],
      [
        "wasm-simd",
        o.simd,
        "WebAssembly SIMD"
      ],
      [
        "wasm-threads",
        o.threads,
        "WebAssembly threads"
      ],
      [
        "wasm-exceptions",
        o.exceptions,
        "WebAssembly exception handling"
      ],
      [
        "wasm-component",
        o.componentModel,
        "WebAssembly component model"
      ]
    ];
    for (const [l, c, u] of a)
      c && (t[xa[l]] || n.includes(l) || (s ? i.push(`${u} is not available in this browser; the fallback build will be used.`) : (n.push(l), i.push(`This application needs ${u}, which this browser does not support.`))));
  }
  return {
    ok: n.length === 0,
    missing: n,
    messages: i
  };
}
var F1 = [
  "app/",
  "index/",
  "META-INF/"
], H1 = /* @__PURE__ */ new Set([
  "mimetype",
  "hmng.json",
  "integrity.json"
]);
function Fu(e) {
  let t = String(e || "").replace(/\\/g, "/");
  for (; t.startsWith("./"); ) t = t.slice(2);
  return t = t.replace(/^\/+/, ""), !t || H1.has(t) || F1.some((r) => t.startsWith(r)) ? t : "app/" + t;
}
var j1 = 33554432;
function B1(e, t) {
  const r = String(e || "").toLowerCase();
  return t.some((n) => {
    const i = String(n || "").toLowerCase().trim();
    if (!i) return !1;
    if (i.startsWith("*.")) {
      const s = i.slice(1), o = i.slice(2);
      return r.endsWith(s) || r === o;
    }
    return r === i;
  });
}
async function Z1(e, t) {
  const r = (t.method || "GET").toUpperCase(), n = await fetch(e, {
    method: r,
    headers: t.headers,
    body: r === "GET" || r === "HEAD" ? void 0 : t.body ?? void 0
  }), i = new Uint8Array(await n.arrayBuffer()), s = [];
  return n.headers.forEach((o, a) => s.push([a, o])), {
    ok: n.ok,
    status: n.status,
    statusText: n.statusText,
    url: n.url || e,
    headers: s,
    bytes: i
  };
}
function U1(e) {
  const { host: t } = e, r = e.extras || {};
  let n = e.iframe, i = e.token, s = new Set(e.permissions || []), o = !1;
  const a = () => {
    try {
      return n.contentWindow;
    } catch {
      return null;
    }
  }, l = (v) => {
    if (o) return;
    const p = a();
    if (p)
      try {
        p.postMessage(v, "*");
      } catch {
      }
  }, c = (v, p) => {
    l({
      __hummingosEvent: !0,
      token: i,
      name: v,
      detail: p === void 0 ? null : p
    });
  }, u = (v) => {
    if (!s.has(v)) throw new G("HMNG_PERMISSION_DENIED", `Permission "${v}" is not granted to "${e.app.name}". Enable it in HummingOS application settings.`);
  }, d = async (v, p) => {
    switch (v) {
      case "window.setTitle":
        return t.window.setTitle(String(p.title ?? "").slice(0, 120)), !0;
      case "window.minimize":
        return t.window.minimize(), !0;
      case "window.maximize":
        return t.window.maximize(), !0;
      case "window.restore":
        return t.window.restore(), !0;
      case "window.close":
        return t.window.close(), !0;
      case "window.resize": {
        const g = Math.max(160, Math.min(8192, Math.round(Number(p.width) || 0))), w = Math.max(160, Math.min(8192, Math.round(Number(p.height) || 0)));
        if (!Number.isFinite(g) || !Number.isFinite(w) || g <= 0 || w <= 0) throw new G("HMNG_BAD_REQUEST", "Window size must be a positive number.");
        return t.window.resize(g, w), !0;
      }
      case "notify":
        return u("notifications"), t.notify(String(p.title ?? "").slice(0, 120), p.body === void 0 || p.body === null ? void 0 : String(p.body).slice(0, 400)), !0;
      case "storage.get": {
        u("storage");
        const g = await t.storage.get(String(p.key ?? ""));
        return { value: g === void 0 ? null : g };
      }
      case "storage.set":
        return u("storage"), await t.storage.set(String(p.key ?? ""), p.value === void 0 ? null : p.value), !0;
      case "storage.delete":
        return u("storage"), await t.storage.delete(String(p.key ?? "")), !0;
      case "storage.keys":
        return u("storage"), { keys: await t.storage.keys() };
      case "storage.clear":
        return u("storage"), await t.storage.clear(), !0;
      case "fs.readFile": {
        u("storage");
        const g = await t.files.read(String(p.path ?? ""));
        if (g == null) return { data: null };
        const w = g instanceof Uint8Array ? g : new Uint8Array(g);
        return { data: ns(w) };
      }
      case "fs.writeFile": {
        u("storage");
        const g = String(p.path ?? ""), w = p.data === void 0 || p.data === null ? "" : String(p.data), b = p.encoding === "base64" ? io(w) : w;
        return await t.files.write(g, b), !0;
      }
      case "fs.list":
        return u("storage"), { entries: await t.files.list(p.prefix ? String(p.prefix) : void 0) };
      case "fs.remove":
        return u("storage"), await t.files.remove(String(p.path ?? "")), !0;
      case "downloads.save": {
        u("downloads");
        const g = p.data === void 0 || p.data === null ? "" : String(p.data), w = p.encoding === "base64" ? io(g) : new TextEncoder().encode(g), b = new Blob([w], { type: String(p.mime || "application/octet-stream") });
        return t.download(String(p.name || "download").replace(/[\\/:*?"<>|]/g, "_"), b), !0;
      }
      case "clipboard.readText":
        return u("clipboard.read"), { text: await t.clipboard.readText() };
      case "clipboard.writeText":
        return u("clipboard.write"), await t.clipboard.writeText(String(p.text ?? "")), !0;
      case "apps.open":
        return u("apps"), t.openApp(String(p.appId ?? "")), !0;
      case "apps.send":
        return u("apps"), t.messages.send(String(p.targetAppId ?? ""), p.payload === void 0 ? null : p.payload), !0;
      case "account.get":
        return u("account"), { account: await t.account() };
      case "theme.get":
        return { theme: t.theme() };
      case "permissions.request": {
        const g = String(p.permission || "");
        return s.has(g) ? { granted: !0 } : {
          granted: !1,
          reason: "Permissions are granted by the user when the application is installed. Enable this permission in HummingOS application settings."
        };
      }
      case "wasm.features":
        return { features: r.wasmFeatures ? await r.wasmFeatures() : { core: typeof WebAssembly < "u" } };
      case "network.fetch": {
        u("network");
        let g;
        try {
          g = new URL(String(p.url ?? ""));
        } catch {
          throw new G("HMNG_BAD_REQUEST", "Network requests need an absolute http or https URL.");
        }
        if (g.protocol !== "http:" && g.protocol !== "https:") throw new G("HMNG_PERMISSION_DENIED", `The "${g.protocol}" URL scheme is not allowed for network requests.`);
        if (r.allowedHosts && r.allowedHosts.length && !B1(g.hostname, r.allowedHosts)) throw new G("HMNG_PERMISSION_DENIED", `"${g.hostname}" is not in the allowed host list of this application.`);
        const w = {};
        if (p.headers && typeof p.headers == "object") for (const [k, T] of Object.entries(p.headers)) w[k] = String(T);
        const b = {
          method: String(p.method || "GET").toUpperCase(),
          headers: w,
          body: p.body === null || p.body === void 0 ? null : String(p.body)
        }, y = r.fetch ? await r.fetch(g.href, b) : await Z1(g.href, b), x = r.maxFetchBytes || j1;
        if (y.bytes.byteLength > x) throw new G("HMNG_BAD_REQUEST", "The network response is too large for a sandboxed application.");
        return {
          ok: y.ok,
          status: y.status,
          statusText: y.statusText,
          url: y.url,
          headers: y.headers,
          body: ns(y.bytes)
        };
      }
      case "dialog.message": {
        const g = String(p.title ?? "").slice(0, 120), w = String(p.text ?? "").slice(0, 2e3);
        return r.dialogMessage ? await r.dialogMessage(g, w) : t.notify(g || e.app.name, w), { ok: !0 };
      }
      default:
        throw new G("HMNG_BAD_REQUEST", `Unknown HummingOS SDK method: "${v}".`);
    }
  }, h = (v) => {
    if (o) return;
    const p = a();
    if (!p || v.source !== p) return;
    const g = v.data;
    if (!g || typeof g != "object" || g.__hummingos !== !0 || g.token !== i) return;
    const w = g.id, b = String(g.method || ""), y = g.params && typeof g.params == "object" ? g.params : {};
    Promise.resolve().then(() => d(b, y)).then((x) => l({
      __hummingosReply: !0,
      token: i,
      id: w,
      ok: !0,
      result: x === void 0 ? null : x
    }), (x) => l({
      __hummingosReply: !0,
      token: i,
      id: w,
      ok: !1,
      error: {
        message: Bf(x),
        code: Sm(x) ? x.code : "HMNG_ERROR"
      }
    }));
  };
  window.addEventListener("message", h);
  const m = [];
  try {
    if (typeof t.onThemeChange == "function") {
      const v = t.onThemeChange((p) => c("theme", { theme: p }));
      typeof v == "function" && m.push(v);
    }
  } catch {
  }
  try {
    if (t.messages && typeof t.messages.subscribe == "function") {
      const v = t.messages.subscribe((p, g) => c("app-message", {
        from: p,
        payload: g
      }));
      typeof v == "function" && m.push(v);
    }
  } catch {
  }
  return {
    attach(v, p) {
      n = v, i = p;
    },
    setPermissions(v) {
      s = new Set(v || []), c("permissions", { permissions: Array.from(s) });
    },
    sendEvent: c,
    dispose() {
      if (!o) {
        o = !0, window.removeEventListener("message", h);
        for (const v of m.splice(0)) try {
          v();
        } catch {
        }
      }
    }
  };
}
function W1(e) {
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
  return G1.replace("__HUMMINGOS_CONFIG__", r);
}
var G1 = `(function () {
  'use strict';
  var CONFIG = __HUMMINGOS_CONFIG__;
  var pending = new Map();
  var nextId = 1;
  var listeners = { event: [], theme: [], resize: [], message: [], permissions: [] };
  var currentTheme = CONFIG.theme || 'light';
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
        currentTheme = typeof detail === 'string' ? detail : (detail && detail.theme) || currentTheme;
        listeners.theme.forEach(function (callback) { try { callback(currentTheme); } catch (error) { console.error(error); } });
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
})();`, q1 = /(\b(?:import|export)\s+(?:[^'";]*?\s+from\s+)?)(['"])([^'"\n]+)\2/g, V1 = /(\bimport\s*\(\s*)(['"])([^'"\n]+)\2/g, J1 = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
function ol(e, t, r) {
  const n = (s) => {
    if (!s) return s;
    if (s.startsWith("hmng:/")) return "hmng:/" + (s.slice(6).startsWith("app/") ? s.slice(6) : "app/" + s.slice(6).replace(/^\/+/, ""));
    if (!s.startsWith("./") && !s.startsWith("../") && !s.startsWith("/")) return s;
    const o = s.split("#")[0].split("?")[0], a = Rd(t, o), l = [
      a,
      a + ".js",
      a + ".mjs",
      a + "/index.js"
    ];
    for (const c of l) if (c && r[c]) return "hmng:/" + c;
    return s;
  };
  let i = e.replace(q1, (s, o, a, l) => {
    const c = n(l);
    return c === l ? s : `${o}${a}${c}${a}`;
  });
  return i = i.replace(V1, (s, o, a, l) => {
    const c = n(l);
    return c === l ? s : `${o}${a}${c}${a}`;
  }), i;
}
function Vi(e, t) {
  return `data:${Ao(e)};base64,${ns(t[e])}`;
}
function jn(e, t, r) {
  if (!e) return null;
  const n = e.trim();
  if (!n || /^(data:|blob:|https?:|mailto:|javascript:|about:|#|\/\/)/i.test(n)) return null;
  if (n.startsWith("hmng:/")) {
    const o = n.slice(6).replace(/^\/+/, ""), a = o.startsWith("app/") ? o : "app/" + o;
    return r[a] ? a : null;
  }
  const i = n.split("#")[0].split("?")[0];
  if (!i) return null;
  let s;
  return i.startsWith("app/") ? s = i : i.startsWith("/") ? s = "app/" + i.replace(/^\/+/, "") : s = Rd(t, i), s && r[s] ? s : null;
}
function al(e, t, r) {
  return e.replace(J1, (n, i, s) => {
    const o = jn(s, t, r);
    return o ? `url("${Vi(o, r)}")` : n;
  });
}
function K1(e, t, r) {
  return e.split(",").map((n) => {
    const i = n.trim();
    if (!i) return i;
    const s = i.split(/\s+/), o = jn(s[0], t, r);
    return o && (s[0] = Vi(o, r)), s.join(" ");
  }).join(", ");
}
function Y1(e, t) {
  const r = t.includes("network"), n = e.network?.allowedHosts || [], i = r ? ["https:"] : [], s = [
    "'unsafe-inline'",
    "'unsafe-eval'",
    "'wasm-unsafe-eval'",
    "blob:",
    "data:"
  ], o = [
    "'unsafe-inline'",
    "blob:",
    "data:",
    ...r ? ["https:"] : []
  ], a = [
    "blob:",
    "data:",
    ...i
  ], l = [
    "blob:",
    "data:",
    ...i
  ], c = [
    "blob:",
    "data:",
    ...i
  ], u = ["blob:", "data:"];
  let d;
  if (r && n.length) {
    d = ["blob:", "data:"];
    for (const m of n) d.push(`https://${m}`, `http://${m}`);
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
    `style-src ${o.join(" ")}`,
    `img-src ${a.join(" ")}`,
    `media-src ${l.join(" ")}`,
    `font-src ${c.join(" ")}`,
    `connect-src ${d.join(" ")}`,
    `worker-src ${u.join(" ")}`,
    `child-src ${u.join(" ")}`,
    `frame-src ${h.join(" ")}`,
    "object-src 'none'"
  ].join("; ");
}
var X1 = `(function () {
  'use strict';
  var payload = JSON.parse(document.getElementById('hmng-vfs').textContent);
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
  function forwardHomeKey(event, phase) {
    if (!isHomeKey(event)) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.stopImmediatePropagation) event.stopImmediatePropagation();
    try {
      parent.postMessage({ __hummingosRuntime: true, token: payload.token, type: 'homekey', phase: phase, repeat: Boolean(event.repeat) }, '*');
    } catch (error) {}
  }
  window.addEventListener('keydown', function (event) { forwardHomeKey(event, 'down'); }, true);
  window.addEventListener('keyup', function (event) { forwardHomeKey(event, 'up'); }, true);
})();`;
function th() {
  const e = globalThis.crypto;
  if (e?.getRandomValues) {
    const t = /* @__PURE__ */ new Uint8Array(16);
    return e.getRandomValues(t), Array.from(t, (r) => r.toString(16).padStart(2, "0")).join("");
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function Q1(e, t, r) {
  const n = Iu(e.name), i = "hmng:/" + r;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${n}</title><style>html,body{margin:0;height:100%;font-family:system-ui,sans-serif}#hmng-root{height:100%}</style></head>
<body data-hmng-entry="${t}"><div id="hmng-root"></div>
<script type="module">import '${Iu(i)}';<\/script>
</body>
</html>`;
}
function eS(e, t) {
  const r = e.head, n = r.querySelector("meta[charset]");
  let i = n || null;
  const s = n ? n.nextSibling : r.firstChild;
  for (const o of t)
    i ? r.insertBefore(o, i.nextSibling) : r.insertBefore(o, s), i = o;
}
function tS(e, t, r, n) {
  const i = new DOMParser();
  let s;
  try {
    s = i.parseFromString(e || "<!doctype html><html><head></head><body></body></html>", "text/html");
  } catch {
    s = i.parseFromString("<!doctype html><html><head></head><body></body></html>", "text/html");
  }
  if (s.head || s.documentElement, !s.head) {
    const h = s.createElement("head");
    s.documentElement.insertBefore(h, s.documentElement.firstChild);
  }
  const o = s.head;
  if (o.querySelectorAll("meta[http-equiv]").forEach((h) => {
    String(h.getAttribute("http-equiv")).toLowerCase() === "content-security-policy" && h.remove();
  }), s.querySelectorAll("base").forEach((h) => h.remove()), !o.querySelector("meta[charset]")) {
    const h = s.createElement("meta");
    h.setAttribute("charset", "utf-8"), o.insertBefore(h, o.firstChild);
  }
  if (!s.querySelector("title")) {
    const h = s.createElement("title");
    h.textContent = n.manifest.name || n.manifest.id, o.appendChild(h);
  }
  const a = t;
  for (const h of Array.from(s.querySelectorAll("link[href]"))) {
    if (!String(h.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const m = h.getAttribute("href") || "", v = jn(m, a, r);
    if (!v) {
      /^(https?:)?\/\//i.test(m) && h.remove();
      continue;
    }
    const p = s.createElement("style"), g = h.getAttribute("media");
    g && p.setAttribute("media", g), p.setAttribute("data-hmng-href", m), p.textContent = al(dr(r[v]), v, r), h.replaceWith(p);
  }
  for (const h of Array.from(s.querySelectorAll("style"))) h.textContent = al(h.textContent || "", a, r);
  for (const h of Array.from(s.querySelectorAll("script"))) {
    const m = h.getAttribute("src");
    if (m) {
      const g = jn(m, a, r);
      if (!g) {
        /^(https?:)?\/\//i.test(m) && h.remove();
        continue;
      }
      const w = String(h.getAttribute("type") || "").toLowerCase(), b = s.createElement("script");
      w === "module" && b.setAttribute("type", "module");
      const y = dr(r[g]);
      b.textContent = w === "module" || /^(text|application)\/(javascript|ecmascript)/.test(w) || !w ? ol(y, g, r) : y, h.replaceWith(b);
      continue;
    }
    const v = String(h.getAttribute("type") || "").toLowerCase(), p = h.textContent || "";
    (v === "module" || /\bimport\s*[({'"]/.test(p)) && (h.textContent = ol(p, a, r));
  }
  for (const [h, m] of [
    ["img", "src"],
    ["source", "src"],
    ["audio", "src"],
    ["video", "src"],
    ["video", "poster"],
    ["track", "src"],
    ["input", "src"],
    ["embed", "src"],
    ["object", "data"]
  ]) for (const v of Array.from(s.querySelectorAll(`${h}[${m}]`))) {
    const p = jn(v.getAttribute(m) || "", a, r);
    p && v.setAttribute(m, Vi(p, r));
  }
  for (const h of Array.from(s.querySelectorAll("link[href]"))) {
    if (String(h.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const m = jn(h.getAttribute("href") || "", a, r);
    m && h.setAttribute("href", Vi(m, r));
  }
  for (const h of Array.from(s.querySelectorAll("img[srcset], source[srcset]"))) {
    const m = h.getAttribute("srcset") || "";
    h.setAttribute("srcset", K1(m, a, r));
  }
  for (const h of Array.from(s.querySelectorAll("use, image"))) for (const m of ["href", "xlink:href"]) {
    const v = h.getAttribute(m);
    if (!v) continue;
    const p = v.indexOf("#"), g = p >= 0 ? v.slice(0, p) : v, w = p >= 0 ? v.slice(p) : "", b = jn(g, a, r);
    b && h.setAttribute(m, Vi(b, r) + w);
  }
  const l = s.createElement("meta");
  l.setAttribute("http-equiv", "Content-Security-Policy"), l.setAttribute("content", n.csp);
  const c = s.createElement("script");
  c.setAttribute("type", "application/json"), c.setAttribute("id", "hmng-vfs"), c.textContent = n.payloadJson;
  const u = s.createElement("script");
  u.setAttribute("data-hmng", "bootstrap"), u.textContent = X1;
  const d = s.createElement("script");
  return d.setAttribute("data-hmng", "sdk"), d.textContent = n.sdkSource, eS(s, [
    l,
    c,
    u,
    d
  ]), `<!doctype html>
` + s.documentElement.outerHTML;
}
function rS(e, t, r) {
  const n = {
    token: t,
    files: {},
    imports: r
  };
  for (const i of Object.keys(e).filter((s) => s.startsWith("app/")).sort()) {
    const s = e[i], o = Ao(i), a = i.toLowerCase();
    a.endsWith(".css") ? n.files[i] = {
      encoding: "text",
      data: al(dr(s), i, e),
      mime: o
    } : /\.m?js$/i.test(a) ? n.files[i] = {
      encoding: "text",
      data: ol(dr(s), i, e),
      mime: "text/javascript"
    } : c0(i) && o !== "application/wasm" ? n.files[i] = {
      encoding: "text",
      data: dr(s),
      mime: o
    } : n.files[i] = {
      encoding: "base64",
      data: ns(s),
      mime: o
    };
  }
  return n;
}
async function nS(e, t) {
  const r = {};
  for (const [n, i] of Object.entries(e.imports || {})) {
    let s = null;
    if (typeof t == "function" ? s = await t(i) : t && (s = t[i] ?? null), !s) throw new G("HMNG_UNSUPPORTED_RUNTIME", `This application needs the shared runtime module "${i}" for "${n}", but it is not available.`);
    r[n] = s;
  }
  return r;
}
function rc(e, t) {
  if (!t) return e.slice();
  const r = new Set(e);
  return Array.from(new Set(t.filter((n) => r.has(n))));
}
function rh(e, t, r, n, i, s) {
  const { manifest: o, files: a, entry: l, features: c } = e, u = rS(a, n, i), d = JSON.stringify(u).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  let h;
  l.kind === "html" ? h = dr(a[l.path] || /* @__PURE__ */ new Uint8Array()) : h = Q1(o, l.kind, l.path);
  const m = W1({
    token: n,
    app: {
      id: o.id,
      name: o.name,
      version: o.version
    },
    permissions: s,
    theme: iS(t.host),
    wasmFeatures: { ...c }
  }), v = tS(h, l.path, a, {
    manifest: o,
    csp: Y1(o, s),
    payloadJson: d,
    sdkSource: m
  }), p = document.createElement("iframe");
  p.className = "hmng-app-frame", p.title = t.title || o.name || o.id, p.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups allow-downloads"), p.setAttribute("allow", "fullscreen; autoplay; clipboard-read; clipboard-write"), p.dataset.hmngApp = o.id, p.style.cssText = "display:block;width:100%;height:100%;border:0;background:#fff;color-scheme:normal", t.container.appendChild(p);
  const g = {
    ...t.host,
    app: {
      id: o.id,
      name: o.name,
      version: o.version
    },
    permissions: s
  };
  let w;
  try {
    w = U1({
      iframe: p,
      token: n,
      app: g.app,
      host: g,
      permissions: s,
      extras: {
        wasmFeatures: () => ({ ...c }),
        fetch: t.fetch,
        dialogMessage: t.dialogMessage,
        allowedHosts: o.network?.allowedHosts,
        maxFetchBytes: t.maxFetchBytes
      }
    });
  } catch (k) {
    throw p.remove(), k;
  }
  const b = (k) => {
    try {
      if (k.source !== p.contentWindow) return;
    } catch {
      return;
    }
    const T = k.data;
    if (!(!T || T.__hummingosRuntime !== !0 || T.token !== n)) {
      if (T.type === "error") {
        const P = String(T.message || "Application error");
        console.error(`[HMNG] ${o.name}: ${P}`), t.onError?.(P);
      }
      if (T.type === "homekey") try {
        window.dispatchEvent(new CustomEvent("hummingos-home-key", { detail: {
          phase: String(T.phase || ""),
          repeat: T.repeat === !0
        } }));
      } catch {
      }
    }
  };
  window.addEventListener("message", b);
  let y = !1;
  const x = {
    iframe: p,
    manifest: o,
    features: c,
    launchTimeMs: Math.round((typeof performance < "u" ? performance.now() : Date.now()) - r),
    signed: e.signed,
    signatureValid: e.signatureValid,
    publisher: e.publisher,
    keyId: e.keyId,
    warnings: e.warnings.slice(),
    contentHash: e.contentHash,
    sendEvent(k, T) {
      w.sendEvent(k, T);
    },
    setPermissions(k) {
      const T = rc(o.permissions, k);
      g.permissions = T, w.setPermissions(T);
    },
    dispose() {
      if (!y) {
        y = !0, window.removeEventListener("message", b), w.dispose();
        try {
          p.src = "about:blank";
        } catch {
        }
        p.remove(), t.onDispose?.();
      }
    }
  };
  try {
    p.srcdoc = v;
  } catch (k) {
    throw x.dispose(), new G("HMNG_LAUNCH", `The application page could not be created: ${Bf(k)}`);
  }
  return x;
}
function iS(e) {
  try {
    return e.theme ? e.theme() : "light";
  } catch {
    return "light";
  }
}
async function nh(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || !(e.packageBytes instanceof Uint8Array)) throw new G("HMNG_BAD_REQUEST", "launchHmngApp needs package bytes.");
  if (!e.container) throw new G("HMNG_BAD_REQUEST", "launchHmngApp needs a container element.");
  const r = await Gn(e.packageBytes), n = eh(), i = R1(r.manifest, n, r.moduleIndex);
  if (!i.ok) throw new G("HMNG_CAPABILITY", i.messages.join(" ") || "This application cannot run in this browser.");
  const s = C1(r.manifest.entry, n), o = await nS(r.manifest, e.sharedModules), a = {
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
  }, l = rc(r.manifest.permissions, e.permissions);
  return rh(a, e, t, th(), o, l);
}
async function sS(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || typeof e.html != "string") throw new G("HMNG_BAD_REQUEST", "launchHtmlApp needs HTML content.");
  if (!e.container) throw new G("HMNG_BAD_REQUEST", "launchHtmlApp needs a container element.");
  const r = Fu(e.htmlBasePath || "app/index.html");
  if (!r.startsWith("app/")) throw new G("HMNG_UNSAFE_PATH", `HTML entry must be under app/: "${r}".`);
  const n = {};
  for (const [l, c] of Object.entries(e.files || {})) {
    const u = Fu(l);
    u.startsWith("app/") && (n[u] = typeof c == "string" ? Au(c) : new Uint8Array(c));
  }
  n[r] = Au(e.html);
  const i = eh(), s = {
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
  }, o = {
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
  }, a = rc(s.permissions, e.permissions);
  return rh(o, e, t, th(), {}, a);
}
async function oS(e, t) {
  return import(
    /* @vite-ignore */
    new URL(`./assets/platform/${e}.js?v=${encodeURIComponent(t)}`, document.baseURI).href
  );
}
var aS = /* @__PURE__ */ U('<div class="hmng-overlay" role="status">Loading App Studio…</div>'), lS = /* @__PURE__ */ U('<div class="hmng-error" role="alert"><b>App Studio could not start</b> <p> </p> <button type="button">Close window</button></div>'), cS = /* @__PURE__ */ U('<div class="studio-host-wrap"><div class="studio-host"></div> <!> <!></div>');
function uS(e, t) {
  ot(t, !0);
  let r, n = /* @__PURE__ */ W(!0), i = /* @__PURE__ */ W(""), s = null, o = !1;
  const a = /* @__PURE__ */ new Set(), l = {
    browser: "HummingWeb",
    files: "Files",
    calculator: "Calculator",
    console: "Console",
    settings: "Settings",
    about: "About",
    appstudio: "Studio"
  };
  function c(k) {
    return {
      id: k.id,
      name: k.name,
      description: k.description,
      category: k.category,
      icon: k.icon || k.iconFallback || "",
      version: k.version,
      source: k.source === "builtin" ? "builtin" : k.source,
      runtime: k.runtime,
      editable: k.runtime === "html"
    };
  }
  function u(k) {
    return /\.(png|jpe?g|webp|gif|ico|svg)$/i.test(k) ? "image" : /\.(wasm|woff2?|ttf|mp3|mp4|wav|ogg)$/i.test(k) ? "binary" : "text";
  }
  function d(k) {
    return new TextDecoder().decode(k);
  }
  function h(k, T) {
    const P = /* @__PURE__ */ new Map(), H = /* @__PURE__ */ new Map();
    return {
      app: {
        id: k,
        name: T,
        version: "preview"
      },
      permissions: [],
      storage: {
        get: ($) => P.has($) ? P.get($) : null,
        set: ($, D) => {
          P.set($, D);
        },
        delete: ($) => {
          P.delete($);
        },
        keys: () => Array.from(P.keys()),
        clear: () => {
          P.clear();
        }
      },
      files: {
        read: ($) => H.get($) || null,
        write: ($, D) => {
          H.set($, typeof D == "string" ? new TextEncoder().encode(D) : D);
        },
        list: ($) => Array.from(H.keys()).filter((D) => !$ || D.startsWith($)),
        remove: ($) => {
          H.delete($);
        }
      },
      notify: ($, D) => t.controller.notify($, D),
      download: ($, D) => t.controller.downloadBlob($, D),
      clipboard: {
        readText: async () => navigator.clipboard?.readText ? navigator.clipboard.readText() : "",
        writeText: async ($) => {
          navigator.clipboard?.writeText && await navigator.clipboard.writeText(String($));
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
      openApp: ($) => t.controller.openApp($),
      theme: () => t.controller.prefs.theme,
      onThemeChange: ($) => t.controller.onThemeChange($),
      account: async () => null,
      messages: {
        send: () => {
        },
        subscribe: () => () => {
        }
      }
    };
  }
  function m(k) {
    let T = null, P = null, H = !1;
    const $ = () => {
      if (T && (T.remove(), T = null), P) {
        try {
          P.dispose();
        } catch {
        }
        P = null;
      }
      k.replaceChildren();
    }, D = {
      showHtml(Q) {
        H || ($(), T = document.createElement("iframe"), T.className = "aw-preview-frame", T.title = "App preview", T.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups"), T.style.cssText = "display:block;width:100%;height:100%;border:0;background:#fff", T.srcdoc = Q, k.append(T));
      },
      async showHmng(Q) {
        if (!H) {
          $();
          try {
            const J = await Gn(Q);
            if (H) return;
            const N = h(J.manifest.id, J.manifest.name);
            N.permissions = J.manifest.permissions.slice(), P = await nh({
              packageBytes: Q,
              container: k,
              appId: J.manifest.id,
              title: J.manifest.name,
              permissions: J.manifest.permissions.slice(),
              host: N,
              sharedModules: t.controller.resolveSharedModule,
              dialogMessage: (se, ie) => t.controller.notify(se, ie),
              onError: (se) => console.error("[HummingOS App Studio preview] " + se)
            }), H && (P.dispose(), P = null);
          } catch (J) {
            throw J instanceof Error ? J : new Error(String(J));
          }
        }
      },
      dispose() {
        H = !0, $(), a.delete(B);
      }
    }, B = () => D.dispose();
    return a.add(B), D;
  }
  const v = {
    listApps: () => t.controller.apps.map(c),
    async readAppFiles(k) {
      const T = t.controller.appFor(k);
      if (!T) return null;
      const P = c(T);
      try {
        if (T.runtime === "html") {
          const $ = [];
          for (const [D, B] of Object.entries(T.files || {})) typeof B == "string" && $.push({
            name: D,
            kind: u(D),
            content: B
          });
          return !$.length && typeof T.html == "string" && $.push({
            name: "index.html",
            kind: "text",
            content: T.html
          }), {
            info: P,
            files: $
          };
        }
        if (T.runtime === "hmng" && t.controller.storage?.appReadPackage) {
          const $ = await t.controller.storage.appReadPackage(T.id);
          if ($) {
            const D = await Gn(new Uint8Array(await $.arrayBuffer())), B = [];
            for (const [Q, J] of Object.entries(D.files)) {
              const N = Q.replace(/^app\//, ""), se = u(N);
              B.push(se === "text" ? {
                name: N,
                kind: se,
                content: d(J)
              } : {
                name: N,
                kind: se
              });
            }
            return {
              info: P,
              files: B
            };
          }
        }
        const H = l[T.id];
        if (H) {
          const $ = await fetch(`./assets/apps/${H}/index.html?v=${encodeURIComponent(t.controller.version)}`, { cache: "no-cache" });
          if (!$.ok) return {
            info: P,
            files: []
          };
          const D = [{
            name: "index.html",
            kind: "text",
            content: await $.text()
          }], B = T.icon || T.iconFallback || "";
          if (B && !/^data:/i.test(B)) {
            const Q = B.split("/").slice(-2).join("/");
            D.push({
              name: Q,
              kind: "image",
              url: B
            });
          }
          return {
            info: P,
            files: D
          };
        }
        return {
          info: P,
          files: []
        };
      } catch (H) {
        return console.warn("[HummingOS App Studio] Could not read app files", k, H), {
          info: P,
          files: []
        };
      }
    },
    async saveWebApp(k) {
      const T = await t.controller.installer.installHtml({
        id: k.id,
        name: k.name,
        description: k.description,
        category: k.category,
        icon: k.icon,
        files: k.files
      }, { source: "custom" });
      return await t.controller.refreshApps(), c(t.controller.appFor(T.id) || T);
    },
    async deleteApp(k) {
      const T = t.controller.appFor(k);
      if (!T || T.source === "builtin") throw new Error("Built-in applications cannot be removed.");
      const P = t.controller.windows.find((H) => H.appId === k && H.id !== t.win.id);
      P && t.controller.closeWindow(P.id), await t.controller.installer.uninstall(k), await t.controller.refreshApps();
    },
    openApp(k) {
      t.controller.openApp(k);
    },
    async installHmng(k, T) {
      return t.controller.promptInstallHmng(k, T);
    },
    exportFile(k, T, P) {
      t.controller.downloadBytes(k, T, P);
    },
    createPreview: m,
    showToast(k) {
      t.controller.showToast(k);
    }
  };
  br(async () => {
    try {
      const k = await oS("studio", t.controller.version);
      if (o) return;
      if (typeof k.mountAppStudio != "function") throw new Error("The App Studio module did not load correctly.");
      s = k.mountAppStudio(r, v), A(n, !1);
    } catch (k) {
      if (o) return;
      A(n, !1), A(i, k instanceof Error ? k.message : String(k), !0), console.error("[HummingOS] App Studio could not load", k);
    }
  }), _i(() => {
    o = !0;
    for (const k of Array.from(a)) try {
      k();
    } catch {
    }
    a.clear();
    try {
      s?.destroy();
    } catch {
    }
    s = null;
  });
  var p = cS(), g = E(p);
  Qe(g, (k) => r = k, () => r);
  var w = _(g, 2), b = (k) => {
    var T = aS();
    F(k, T);
  };
  fe(w, (k) => {
    f(n) && !f(i) && k(b);
  });
  var y = _(w, 2), x = (k) => {
    var T = lS(), P = _(E(T), 2), H = R(P, !0), $ = _(P, 2);
    S(T), ee(() => C(H, f(i))), z("click", $, () => t.controller.closeWindow(t.win.id)), F(k, T);
  };
  fe(y, (k) => {
    f(i) && k(x);
  }), S(p), F(e, p), at();
}
xt(["click"]);
var fS = /* @__PURE__ */ U('<div class="hmng-overlay" role="status"> </div>'), dS = /* @__PURE__ */ U('<div class="hmng-error" role="alert"><b> </b> <p> </p> <button type="button">Close window</button></div>'), hS = /* @__PURE__ */ U('<div class="hmng-app-wrap"><div class="hmng-host"></div> <!> <!></div>');
function pS(e, t) {
  ot(t, !0);
  let r, n = /* @__PURE__ */ W(""), i = /* @__PURE__ */ W(!0), s = null, o = !1;
  const a = /* @__PURE__ */ Ae(() => t.app.grantedPermissions || []);
  vr(() => {
    const v = f(a);
    try {
      s?.setPermissions(v.slice());
    } catch {
    }
  }), br(async () => {
    try {
      const v = t.controller.createHostBridge(t.app, f(a).slice(), t.win.id), p = (g) => {
        console.error("[HummingOS] " + t.app.name + " reported an error: " + g);
      };
      if (t.app.runtime === "hmng") {
        if (!t.controller.storage?.appReadPackage) throw new Error("Application storage is not available.");
        const g = await t.controller.storage.appReadPackage(t.app.id);
        if (!g) throw new Error("The application package is missing. Install the application again.");
        const w = new Uint8Array(await g.arrayBuffer());
        if (o) return;
        s = await nh({
          packageBytes: w,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          permissions: f(a).slice(),
          host: v,
          sharedModules: t.controller.resolveSharedModule,
          dialogMessage: (b, y) => t.controller.notify(b, y),
          onError: p
        });
      } else {
        const g = t.app.files && typeof t.app.files == "object" ? t.app.files : {}, w = String(t.app.entry || "app/index.html").replace(/^app\//, "") || "index.html", b = typeof g[w] == "string" ? g[w] : typeof t.app.html == "string" && t.app.html ? t.app.html : typeof g["index.html"] == "string" ? g["index.html"] : "";
        if (!b.trim()) throw new Error("This HTML application has no entry page.");
        const y = {};
        for (const [x, k] of Object.entries(g))
          typeof k == "string" && (y["app/" + x.replace(/^\.?\//, "")] = k);
        if (y["app/" + w] = b, o) return;
        s = await sS({
          html: b,
          files: y,
          htmlBasePath: "app/" + w,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          window: t.app.window,
          host: v,
          dialogMessage: (x, k) => t.controller.notify(x, k),
          onError: p
        });
      }
      o ? (s?.dispose(), s = null) : A(i, !1);
    } catch (v) {
      if (o) return;
      A(i, !1), A(n, v instanceof Error ? v.message : String(v), !0), console.error("[HummingOS] " + t.app.name + " could not start", v);
    }
  }), _i(() => {
    o = !0;
    try {
      s?.dispose();
    } catch {
    }
    s = null;
  });
  var l = hS(), c = E(l);
  Qe(c, (v) => r = v, () => r);
  var u = _(c, 2), d = (v) => {
    var p = fS(), g = R(p);
    ee(() => C(g, `Starting ${t.app.name ?? ""}…`)), F(v, p);
  };
  fe(u, (v) => {
    f(i) && !f(n) && v(d);
  });
  var h = _(u, 2), m = (v) => {
    var p = dS(), g = E(p), w = R(g), b = _(g, 2), y = R(b, !0), x = _(b, 2);
    S(p), ee(() => {
      C(w, `${t.app.name ?? ""} could not start`), C(y, f(n));
    }), z("click", x, () => t.controller.closeWindow(t.win.id)), F(v, p);
  };
  fe(h, (v) => {
    f(n) && v(m);
  }), S(l), ee(() => ce(c, "data-hmng-host", t.app.id)), F(e, l), at();
}
xt(["click"]);
var vS = /* @__PURE__ */ U('<div class="os-app-missing">This application is not available.</div>');
function mS(e, t) {
  ot(t, !0);
  let r = wi(t, "controller", 7), n = /* @__PURE__ */ W(0);
  vr(() => {
    r().files.length, A(n, f(n) + 1);
  });
  const i = {
    storage: null,
    getFiles: () => r().files.map((u) => ({
      id: u.id,
      name: u.name,
      mime: u.mime,
      size: u.size,
      updated: u.updated,
      content: u.content
    })),
    setFiles: (u) => {
      r().files = u.map((d) => ({ ...d }));
    },
    get apps() {
      return r().apps.map((u) => ({
        id: u.id,
        name: u.name
      }));
    },
    bootLog: r().bootLog,
    mode: r().mode,
    openApp: (u) => r().openApp(u),
    minimizeSelf: () => r().minimizeWindow(t.win.id),
    showToast: (u) => r().showToast(u),
    getTheme: () => r().prefs.theme,
    read: (u, d) => r().readLocal(u, d),
    write: (u, d) => r().writeLocal(u, d),
    download: (u, d) => r().downloadBlob(u, new Blob([d], { type: "text/plain;charset=utf-8" }))
  };
  vr(() => {
    const u = r().storage;
    u && typeof u.readFile == "function" && (i.storage = u);
  });
  var s = mn(), o = ht(s), a = (u) => {
    var d = mn(), h = ht(d), m = (x) => {
      pk(x, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, v = (x) => {
      Lk(x, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, p = (x) => {
      Hk(x, {});
    }, g = (x) => {
      var k = mn(), T = ht(k);
      qv(T, () => t.win.id, (P) => {
        o1(P, { get api() {
          return i;
        } });
      }), F(x, k);
    }, w = (x) => {
      A1(x, { get controller() {
        return r();
      } });
    }, b = (x) => {
      T1(x, { get controller() {
        return r();
      } });
    }, y = (x) => {
      uS(x, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    };
    fe(h, (x) => {
      t.app.component === "browser" ? x(m) : t.app.component === "files" ? x(v, 1) : t.app.component === "calculator" ? x(p, 2) : t.app.component === "console" ? x(g, 3) : t.app.component === "settings" ? x(w, 4) : t.app.component === "about" ? x(b, 5) : t.app.component === "studio" && x(y, 6);
    }), F(u, d);
  }, l = (u) => {
    pS(u, {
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
  }, c = (u) => {
    var d = vS();
    F(u, d);
  };
  fe(o, (u) => {
    t.app?.runtime === "builtin" ? u(a) : t.app ? u(l, 1) : u(c, -1);
  }), F(e, s), at();
}
var gS = /* @__PURE__ */ U('<span class="os-window-app-icon"><!></span>'), wS = /* @__PURE__ */ U('<section role="dialog"><header class="os-window-titlebar"><div class="os-window-caption"><!> <strong> </strong></div> <div class="os-window-controls"><button type="button" data-window-action="minimize" title="Minimize" aria-label="Minimize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5h8" stroke="currentColor" stroke-width="1.4"></path></svg></button> <button type="button" data-window-action="maximize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.4"></rect></svg></button> <button type="button" data-window-action="close" class="close" title="Close" aria-label="Close"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.4"></path></svg></button></div></header> <div class="os-window-body"><!></div></section>');
function _S(e, t) {
  ot(t, !0);
  const r = /* @__PURE__ */ Ae(() => t.controller.appFor(t.win.appId));
  let n, i = /* @__PURE__ */ W(!1), s = null, o = {
    width: t.win.width,
    height: t.win.height
  };
  function a(P) {
    if (P.button !== 0 || t.win.maximized) return;
    const H = P.target;
    if (H.closest("button") || H.closest(".humming-browser-tab") || H.closest(".humming-browser-tabbar")) return;
    t.controller.focusWindow(t.win.id);
    const $ = P.currentTarget, D = {
      x: P.clientX,
      y: P.clientY,
      left: t.win.left,
      top: t.win.top
    };
    A(i, !0);
    try {
      $.setPointerCapture(P.pointerId);
    } catch {
    }
    const B = (J) => {
      if (J.pointerId !== P.pointerId) return;
      const N = t.controller.uiScale || 1;
      t.controller.moveWindow(t.win.id, D.left + (J.clientX - D.x) / N, D.top + (J.clientY - D.y) / N);
    }, Q = (J) => {
      J.pointerId === P.pointerId && (A(i, !1), $.removeEventListener("pointermove", B), $.removeEventListener("pointerup", Q), $.removeEventListener("pointercancel", Q));
    };
    $.addEventListener("pointermove", B), $.addEventListener("pointerup", Q), $.addEventListener("pointercancel", Q);
  }
  function l() {
    typeof ResizeObserver > "u" || !n || (s = new ResizeObserver(() => {
      if (!n || t.win.maximized) return;
      const P = n.getBoundingClientRect(), H = t.controller.uiScale || 1, $ = Math.round(P.width / H), D = Math.round(P.height / H);
      Math.abs($ - t.win.width) < 2 && Math.abs(D - t.win.height) < 2 || $ === o.width && D === o.height || (o = {
        width: $,
        height: D
      }, t.controller.resizeWindow(t.win.id, $, D));
    }), s.observe(n));
  }
  vr(() => {
    n && !s && l();
  }), _i(() => {
    s?.disconnect(), s = null;
  });
  var c = wS();
  let u;
  var d = E(c), h = E(d), m = E(h), v = (P) => {
    var H = gS(), $ = E(H);
    pi($, { get app() {
      return f(r);
    } }), S(H), ee(() => ce(H, "data-app-icon", t.win.appId)), F(P, H);
  };
  fe(m, (P) => {
    f(r) && P(v);
  });
  var p = _(m, 2), g = R(p, !0);
  S(h);
  var w = _(h, 2), b = E(w), y = _(b, 2), x = _(y, 2);
  S(w), S(d);
  var k = _(d, 2), T = E(k);
  mS(T, {
    get controller() {
      return t.controller;
    },
    get win() {
      return t.win;
    },
    get app() {
      return f(r);
    }
  }), S(k), S(c), Qe(c, (P) => n = P, () => n), ee((P) => {
    u = He(c, 1, "os-window", null, u, {
      maximized: t.win.maximized,
      minimized: t.win.minimized,
      dragging: f(i)
    }), ce(c, "data-app", t.win.appId), ce(c, "data-window", t.win.id), ce(c, "aria-label", t.win.title), Jn(c, P), C(g, t.win.title), ce(y, "title", t.win.maximized ? "Restore" : "Maximize"), ce(y, "aria-label", t.win.maximized ? "Restore" : "Maximize"), ce(k, "id", `body-${t.win.id}`);
  }, [() => `left:${t.win.left}px;top:${t.win.top}px;width:${t.win.width}px;height:${t.win.height}px;z-index:${t.win.z};min-width:${Math.min(t.win.width, Math.max(290, f(r)?.window.minWidth || 0))}px;min-height:${Math.min(t.win.height, Math.max(210, f(r)?.window.minHeight || 0))}px`]), z("pointerdown", c, () => t.controller.focusWindow(t.win.id)), z("pointerdown", d, a), z("dblclick", d, (P) => {
    P.target.closest("button,.humming-browser-tab,.humming-browser-tabbar") || t.controller.toggleMaximize(t.win.id);
  }), z("click", b, (P) => {
    P.stopPropagation(), t.controller.minimizeWindow(t.win.id);
  }), z("click", y, (P) => {
    P.stopPropagation(), t.controller.toggleMaximize(t.win.id);
  }), z("click", x, (P) => {
    P.stopPropagation(), t.controller.closeWindow(t.win.id);
  }), F(e, c), at();
}
xt([
  "pointerdown",
  "dblclick",
  "click"
]);
var bS = /* @__PURE__ */ U('<img alt=""/>'), yS = /* @__PURE__ */ U('<button type="button"><span> </span><b> </b></button>'), kS = /* @__PURE__ */ U('<button class="os-launch-item" type="button"><span class="os-app-icon"><!></span> <b> </b> <small> </small></button>'), SS = /* @__PURE__ */ U('<p class="os-no-results"> </p>'), xS = /* @__PURE__ */ U('<button type="button" data-action="logout" class="os-logout-button" title="Lock the desktop">Lock</button>'), AS = /* @__PURE__ */ U('<section class="os-launcher" id="os-launcher" role="dialog" aria-label="Applications"><div class="os-menu-header"><button class="os-launch-user" id="os-user-button" type="button"><span class="os-user-avatar" id="os-user-avatar"><!></span> <span id="os-user-name"> </span></button> <label class="os-launch-search"><span>⌕</span> <input type="search" id="os-launch-search" placeholder="Search..." autocomplete="off" spellcheck="false"/></label> <button class="os-menu-close" type="button" aria-label="Close">×</button></div> <div class="os-menu-content"><aside class="os-launch-categories" id="os-launch-categories"></aside> <div class="os-launch-main"><div class="os-launch-section-heading" id="os-launch-section-heading"> </div> <div class="os-launch-grid" id="os-launch-grid"><!></div></div></div> <div class="os-launch-footer"><span>Applications</span> <div class="os-launch-footer-actions"><!> <button type="button" data-action="startup">Startup</button></div></div></section>');
function ES(e, t) {
  ot(t, !0);
  let r = wi(t, "controller", 7), n, i;
  const s = /* @__PURE__ */ Ae(() => {
    const te = r().launcherQuery.trim().toLowerCase();
    return r().apps.filter((V) => te ? `${V.name} ${V.description} ${V.category}`.toLowerCase().includes(te) : r().launcherCategory === "Favorites" ? V.favorite : r().launcherCategory === "All Applications" || V.category === r().launcherCategory);
  }), o = /* @__PURE__ */ Ae(() => r().launcherQuery.trim() ? "Search Results" : r().launcherCategory);
  function a() {
    requestAnimationFrame(() => {
      if (!r().launcherOpen || !n) return;
      n.focus({ preventScroll: !0 });
      const te = n.value.length;
      try {
        n.setSelectionRange(te, te);
      } catch {
      }
    });
  }
  function l(te) {
    r().launcherCategory = te, r().launcherQuery = "", a();
  }
  vr(() => {
    r().launcherOpen && a();
  });
  var c = AS(), u = E(c), d = E(u), h = E(d), m = E(h), v = (te) => {
    var V = bS();
    ee(() => ce(V, "src", r().avatar)), F(te, V);
  }, p = (te) => {
    var V = oi();
    ee((ue) => C(V, ue), [() => (r().activeAccount?.name || "S").charAt(0).toUpperCase()]), F(te, V);
  };
  fe(m, (te) => {
    r().avatar ? te(v) : te(p, -1);
  }), S(h);
  var g = _(h, 2), w = R(g, !0);
  S(d);
  var b = _(d, 2), y = _(E(b), 2);
  Je(y), Qe(y, (te) => n = te, () => n), S(b);
  var x = _(b, 2);
  S(u);
  var k = _(u, 2), T = E(k);
  Xe(T, 21, () => Q0, (te) => te.id, (te, V) => {
    var ue = yS();
    let ge;
    var he = E(ue), Te = R(he, !0), ne = _(he), _e = R(ne, !0);
    S(ue), ee((Oe) => {
      ce(ue, "data-launch-category", f(V).id), ge = He(ue, 1, "", null, ge, { active: Oe }), C(Te, f(V).icon), C(_e, f(V).label);
    }, [() => !r().launcherQuery.trim() && r().launcherCategory === f(V).id]), z("click", ue, () => l(f(V).id)), F(te, ue);
  }), S(T);
  var P = _(T, 2), H = E(P), $ = R(H, !0), D = _(H, 2), B = E(D), Q = (te) => {
    var V = mn(), ue = ht(V);
    Xe(ue, 17, () => f(s), (ge) => ge.id, (ge, he) => {
      var Te = kS(), ne = E(Te), _e = E(ne);
      pi(_e, { get app() {
        return f(he);
      } }), S(ne);
      var Oe = _(ne, 2), je = R(Oe, !0), oe = _(Oe, 2), we = R(oe, !0);
      S(Te), ee(() => {
        ce(Te, "data-launch-app", f(he).id), ce(ne, "data-app-icon", f(he).id), C(je, f(he).name), C(we, f(he).description);
      }), z("click", Te, () => r().openApp(f(he).id)), F(ge, Te);
    }), F(te, V);
  }, J = (te) => {
    var V = SS(), ue = R(V, !0);
    ee((ge) => C(ue, ge), [() => r().launcherQuery.trim() ? "No applications match your search." : "No applications in this category yet."]), F(te, V);
  };
  fe(B, (te) => {
    f(s).length ? te(Q) : te(J, -1);
  }), S(D), S(P), S(k);
  var N = _(k, 2), se = _(E(N), 2), ie = E(se), pe = (te) => {
    var V = xS();
    z("click", V, () => r().logout()), F(te, V);
  };
  fe(ie, (te) => {
    r().activeAccount && te(pe);
  });
  var Se = _(ie, 2);
  S(se), S(N), S(c), Qe(c, (te) => i = te, () => i), ee(() => {
    ce(d, "title", r().activeAccount ? "Signed in as " + r().activeAccount.name : "Sign in"), C(w, r().activeAccount?.name || "Sign in"), C($, f(o));
  }), z("click", d, () => r().openSignInPrompt()), fr(y, () => r().launcherQuery, (te) => r().launcherQuery = te), z("click", x, () => r().toggleLauncher(!1)), z("click", Se, () => r().returnToStartup()), F(e, c), at();
}
xt(["click"]);
var Hu = /* @__PURE__ */ U("<span> </span>"), TS = /* @__PURE__ */ U('<span class="blank"></span>'), IS = /* @__PURE__ */ U('<section class="os-quick-panel" id="os-quick" role="dialog" aria-label="Quick settings"><div class="os-panel-heading"><strong>Quick settings</strong> <small> </small></div> <div class="os-quick-clock"><span class="os-quick-time"> </span> <span class="os-quick-date"> </span></div> <div class="os-quick-grid"><button type="button"><span>◐</span><b>Appearance</b><small> </small></button> <button type="button"><span>▧</span><b>Settings</b><small>Desktop settings</small></button> <button type="button"><span>▣</span><b>Browser</b><small>Open a window</small></button> <button type="button"><span>&gt;_</span><b>Console</b><small>Run nano and commands</small></button></div> <div class="os-quick-section"><b>Calendar</b> <div class="os-quick-calendar"><div class="os-quick-calendar-head"><span> </span></div> <div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div> <div class="os-quick-section"><b>Network</b> <dl class="os-quick-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>State</dt><dd> </dd></div></dl></div> <div class="os-panel-foot"><span>JavaScript desktop</span><span> </span></div></section>');
function OS(e, t) {
  ot(t, !0);
  let r = /* @__PURE__ */ W(Ze(/* @__PURE__ */ new Date())), n = null;
  br(() => (A(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
    A(r, /* @__PURE__ */ new Date(), !0);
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
  ], s = /* @__PURE__ */ Ae(() => f(r).toLocaleDateString(void 0, {
    month: "long",
    year: "numeric"
  })), o = /* @__PURE__ */ Ae(() => {
    const M = f(r).getFullYear(), K = f(r).getMonth(), de = (new Date(M, K, 1).getDay() + 6) % 7, De = new Date(M, K + 1, 0).getDate(), Ge = [];
    for (let Ce = 0; Ce < de; Ce++) Ge.push(null);
    for (let Ce = 1; Ce <= De; Ce++) Ge.push(Ce);
    for (; Ge.length % 7; ) Ge.push(null);
    return Ge;
  }), a = /* @__PURE__ */ Ae(() => f(r).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long"
  })), l = /* @__PURE__ */ Ae(() => f(r).getDate()), c = /* @__PURE__ */ Ae(() => t.controller.clock.time || f(r).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit"
  })), u = /* @__PURE__ */ Ae(() => t.controller.prefs.theme === "light" ? "Light theme" : t.controller.prefs.theme === "night" ? "Dark theme" : t.controller.prefs.theme === "graphite" ? "Graphite theme" : "Forest theme");
  var d = IS(), h = E(d), m = _(E(h), 2), v = R(m, !0);
  S(h);
  var p = _(h, 2), g = E(p), w = R(g, !0), b = _(g, 2), y = R(b, !0);
  S(p);
  var x = _(p, 2), k = E(x), T = _(E(k), 2), P = R(T);
  S(k);
  var H = _(k, 2), $ = _(H, 2), D = _($, 2);
  S(x);
  var B = _(x, 2), Q = _(E(B), 2), J = E(Q), N = E(J), se = R(N, !0);
  S(J);
  var ie = _(J, 2);
  Xe(ie, 21, () => i, Js, (M, K) => {
    var de = Hu(), De = R(de, !0);
    ee(() => C(De, f(K))), F(M, de);
  }), S(ie);
  var pe = _(ie, 2);
  Xe(pe, 21, () => f(o), Js, (M, K) => {
    var de = mn(), De = ht(de), Ge = (qe) => {
      var wt = TS();
      F(qe, wt);
    }, Ce = (qe) => {
      var wt = Hu(), yr = R(wt, !0);
      ee(() => {
        He(wt, 1, Wr(f(K) === f(l) ? "today" : "")), C(yr, f(K));
      }), F(qe, wt);
    };
    fe(De, (qe) => {
      f(K) === null ? qe(Ge) : qe(Ce, -1);
    }), F(M, de);
  }), S(pe), S(Q), S(B);
  var Se = _(B, 2), te = _(E(Se), 2), V = E(te), ue = _(E(V)), ge = R(ue);
  S(V);
  var he = _(V, 2), Te = _(E(he)), ne = R(Te, !0);
  S(he);
  var _e = _(he, 2), Oe = _(E(_e)), je = R(Oe, !0);
  S(_e);
  var oe = _(_e, 2), we = _(E(oe)), Re = R(we, !0);
  S(oe);
  var Fe = _(oe, 2), I = _(E(Fe)), X = R(I, !0);
  S(Fe), S(te), S(Se);
  var me = _(Se, 2), ve = _(E(me)), $e = R(ve, !0);
  S(me), S(d), ee(() => {
    C(v, t.controller.clock.date), C(w, f(c)), C(y, f(a)), C(P, `${f(u) ?? ""} · click to switch`), C(se, f(s)), C(ge, `${t.controller.networkInfo.protocol ?? ""}${t.controller.networkInfo.secure ? " (secure)" : ""}`), C(ne, t.controller.networkInfo.host || "Local file"), C(je, t.controller.networkInfo.proxy), C(Re, t.controller.networkInfo.webSocket), C(X, t.controller.networkInfo.online ? "Online" : "Offline"), C($e, t.controller.networkInfo.origin);
  }), z("click", k, () => t.controller.toggleTheme()), z("click", H, () => t.controller.openApp("settings")), z("click", $, () => t.controller.openApp("browser")), z("click", D, () => t.controller.openApp("console")), F(e, d), at();
}
xt(["click"]);
var PS = /* @__PURE__ */ U('<section class="os-context-menu" id="os-context" role="menu"><button type="button" role="menuitem">Arrange icons to top</button> <button type="button" role="menuitem">Arrange icons to left</button> <button type="button" role="menuitem">Arrange icons to right</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Change wallpaper</button> <button type="button" role="menuitem">Refresh desktop</button></section>');
function MS(e, t) {
  ot(t, !0);
  let r, n = /* @__PURE__ */ W(0), i = /* @__PURE__ */ W(0);
  function s(h) {
    const m = t.controller.desktopApps.map((v) => v.id);
    t.controller.saveIconPositions(Xd(m, h)), t.controller.closePanels();
  }
  br(() => {
    const h = tc(), m = r?.offsetWidth || 200, v = r?.offsetHeight || 190;
    A(n, Math.round(Math.max(6, Math.min(t.controller.contextMenu.x, h.width - m - 6))), !0), A(i, Math.round(Math.max(6, Math.min(t.controller.contextMenu.y, h.height - v - 6))), !0);
  });
  var o = PS(), a = E(o), l = _(a, 2), c = _(l, 2), u = _(c, 4), d = _(u, 2);
  S(o), Qe(o, (h) => r = h, () => r), ee(() => Jn(o, `left:${f(n)}px;top:${f(i)}px`)), z("click", a, () => s("top")), z("click", l, () => s("left")), z("click", c, () => s("right")), z("click", u, () => {
    t.controller.closePanels(), t.controller.openApp("settings");
  }), z("click", d, () => {
    t.controller.closePanels(), t.controller.showToast("Desktop refreshed");
  }), F(e, o), at();
}
xt(["click"]);
var NS = /* @__PURE__ */ U('<button type="button"><span class="os-pinned-icon"><!></span></button>'), zS = /* @__PURE__ */ U('<span class="os-task-icon"><!></span>'), $S = /* @__PURE__ */ U('<button type="button"><!> <small> </small></button>'), CS = /* @__PURE__ */ U('<nav class="os-taskbar" aria-label="Home taskbar"><button class="os-start-button" type="button" aria-label="Applications"><img src="./assets/humming.png" alt=""/></button> <span class="os-task-separator"></span> <div class="os-pinned-apps"></div> <span class="os-task-separator"></span> <div class="os-running-apps" id="os-running-apps"></div> <div class="os-tray"><button type="button" class="os-tray-clock" title="Quick settings and clock" aria-label="Quick settings and clock" data-quick-toggle=""><strong> </strong> <small><span class="os-tray-theme"> </span> </small></button></div></nav>');
function DS(e, t) {
  ot(t, !0);
  const r = /* @__PURE__ */ Ae(() => Kd.find((p) => p.id === t.controller.prefs.theme)?.label || t.controller.prefs.theme);
  var n = CS(), i = E(n), s = _(i, 4);
  Xe(s, 21, () => t.controller.pinnedApps, (p) => p.id, (p, g) => {
    var w = NS(), b = E(w), y = E(b);
    pi(y, { get app() {
      return f(g);
    } }), S(b), S(w), ee(() => {
      ce(w, "data-open-app", f(g).id), ce(w, "title", f(g).name), ce(w, "aria-label", f(g).name), ce(b, "data-app-icon", f(g).id);
    }), z("click", w, () => t.controller.openApp(f(g).id)), F(p, w);
  }), S(s);
  var o = _(s, 4);
  Xe(o, 21, () => t.controller.windows, (p) => p.id, (p, g) => {
    const w = /* @__PURE__ */ Ae(() => t.controller.appFor(f(g).appId));
    var b = $S();
    let y;
    var x = E(b), k = (H) => {
      var $ = zS(), D = E($);
      pi(D, { get app() {
        return f(w);
      } }), S($), ee(() => ce($, "data-app-icon", f(g).appId)), F(H, $);
    };
    fe(x, (H) => {
      f(w) && H(k);
    });
    var T = _(x, 2), P = R(T, !0);
    S(b), ee(() => {
      y = He(b, 1, "os-running-item", null, y, {
        active: f(g).id === t.controller.focusedId,
        minimized: f(g).minimized
      }), ce(b, "data-task-window", f(g).id), ce(b, "title", f(g).title), C(P, f(g).title);
    }), z("click", b, () => t.controller.toggleTaskbarWindow(f(g).id)), F(p, b);
  }), S(o);
  var a = _(o, 2), l = E(a), c = E(l), u = R(c, !0), d = _(c, 2), h = E(d), m = R(h, !0), v = _(h);
  S(d), S(l), S(a), S(n), ee((p) => {
    ce(n, "data-mode", t.controller.prefs.taskbarMode), ce(n, "data-liquid", p), C(u, t.controller.clock.time), C(m, f(r)), C(v, ` · ${t.controller.clock.date ?? ""}`);
  }, [() => String(t.controller.prefs.taskbarLiquidGlass)]), z("click", i, () => t.controller.toggleLauncher()), z("click", l, () => t.controller.toggleQuick()), F(e, n), at();
}
xt(["click"]);
var ju = /* @__PURE__ */ U('<img alt=""/>'), LS = /* @__PURE__ */ U('<button type="button"><span class="os-lock-account-avatar"><!></span> <b> </b></button>'), RS = /* @__PURE__ */ U('<div class="os-lock-accounts" aria-label="Saved accounts"><!> <button type="button" class="os-lock-account os-lock-account-other" title="Sign in with another name"><span class="os-lock-account-avatar">＋</span> <b>Other user</b></button></div>'), FS = /* @__PURE__ */ U('<p class="os-lock-error" id="os-lock-error" role="alert"> </p>'), HS = /* @__PURE__ */ U('<button type="button" class="os-lock-skip">Continue without signing in</button>'), jS = /* @__PURE__ */ U('<section class="os-lock" id="os-lock" aria-label="Sign in"><div class="os-lock-brand"><img src="./assets/humminglogo.png" alt=""/><span>HummingOS</span></div> <div class="os-lock-clock"><strong> </strong><span> </span></div> <div class="os-lock-panel"><!> <div class="os-lock-avatar" id="os-lock-avatar" aria-hidden="true"><!></div> <h1 id="os-lock-title"> </h1> <p class="os-lock-subtitle" id="os-lock-subtitle"> </p> <form class="os-lock-form" id="os-lock-form" autocomplete="off"><label class="os-lock-field"><span>User name</span> <input id="os-lock-name" type="text" maxlength="40" placeholder="HummingOS user" autocomplete="off" spellcheck="false"/></label> <label class="os-lock-field"><span>Password</span> <input id="os-lock-password" type="password" maxlength="80" autocomplete="off"/></label> <!> <div class="os-lock-actions"><!> <button type="submit" class="os-lock-submit"> </button></div></form></div></section>');
function BS(e, t) {
  ot(t, !0);
  let r = wi(t, "controller", 7), n = /* @__PURE__ */ W(Ze(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ W(""), s;
  const o = /* @__PURE__ */ Ae(() => r().lock.reason), a = /* @__PURE__ */ Ae(() => r().activeAccount), l = /* @__PURE__ */ Ae(() => r().accounts.find((oe) => oe.name.toLowerCase() === f(n).trim().toLowerCase()) || null), c = /* @__PURE__ */ Ae(() => f(l) || (f(n).trim() ? null : f(a))), u = /* @__PURE__ */ Ae(() => f(o) === "startup" && f(a) || f(o) === "lock" && f(a) ? "Welcome back, " + f(a).name : "Sign in to HummingOS"), d = /* @__PURE__ */ Ae(() => f(o) === "startup" ? "Sign in, or continue without an account." : f(o) === "lock" ? "The desktop is locked. Sign in to continue." : "Sign in with your local profile."), h = /* @__PURE__ */ Ae(() => f(o) === "startup" || !r().activeAccount);
  async function m(oe) {
    if (oe.preventDefault(), r().lock.busy) return;
    const we = f(n).replace(/\s+/g, " ").trim();
    if (!we) {
      r().lock.error = "Enter a user name to sign in.", s?.focus({ preventScroll: !0 });
      return;
    }
    const Re = r().accounts.find((Fe) => Fe.name.toLowerCase() === we.toLowerCase());
    Re ? await r().signInAccount(Re.id) : await r().signIn(we), A(i, "");
  }
  function v() {
    A(n, ""), r().lock.error = "", Ft().then(() => s?.focus({ preventScroll: !0 }));
  }
  vr(() => {
    !r().lock.visible || r().lock.ask || requestAnimationFrame(() => {
      !r().lock.visible || !s || (s.focus({ preventScroll: !0 }), s.value && s.select());
    });
  }), br(() => {
    r().accounts.length === 0 && Ft().then(() => s?.focus({ preventScroll: !0 }));
  });
  var p = jS(), g = _(E(p), 2), w = E(g), b = R(w, !0), y = _(w), x = R(y, !0);
  S(g);
  var k = _(g, 2), T = E(k), P = (oe) => {
    var we = RS(), Re = E(we);
    Xe(Re, 17, () => r().accounts, (I) => I.id, (I, X) => {
      var me = LS();
      let ve;
      var $e = E(me), M = E($e), K = (Ce) => {
        var qe = ju();
        ee(() => ce(qe, "src", f(X).avatar)), F(Ce, qe);
      }, de = (Ce) => {
        var qe = oi();
        ee((wt) => C(qe, wt), [() => ji(f(X).name)]), F(Ce, qe);
      };
      fe(M, (Ce) => {
        f(X).avatar ? Ce(K) : Ce(de, -1);
      }), S($e);
      var De = _($e, 2), Ge = R(De, !0);
      S(me), ee(() => {
        ve = He(me, 1, "os-lock-account", null, ve, { selected: f(X).id === r().activeAccountId }), ce(me, "title", "Sign in as " + f(X).name), C(Ge, f(X).name);
      }), z("click", me, () => r().signInAccount(f(X).id)), F(I, me);
    });
    var Fe = _(Re, 2);
    S(we), z("click", Fe, v), F(oe, we);
  };
  fe(T, (oe) => {
    r().accounts.length && oe(P);
  });
  var H = _(T, 2), $ = E(H), D = (oe) => {
    var we = ju();
    ee(() => ce(we, "src", f(c).avatar)), F(oe, we);
  }, B = (oe) => {
    var we = oi();
    ee((Re) => C(we, Re), [() => ji(f(c).name)]), F(oe, we);
  }, Q = (oe) => {
    var we = oi();
    ee((Re) => C(we, Re), [() => ji(f(n))]), F(oe, we);
  };
  fe($, (oe) => {
    f(c)?.avatar ? oe(D) : f(c) ? oe(B, 1) : oe(Q, -1);
  }), S(H);
  var J = _(H, 2), N = R(J, !0), se = _(J, 2), ie = R(se, !0), pe = _(se, 2), Se = E(pe), te = _(E(Se), 2);
  Je(te), Qe(te, (oe) => s = oe, () => s), S(Se);
  var V = _(Se, 2), ue = _(E(V), 2);
  Je(ue), S(V);
  var ge = _(V, 2), he = (oe) => {
    var we = FS(), Re = R(we, !0);
    ee(() => C(Re, r().lock.error)), F(oe, we);
  };
  fe(ge, (oe) => {
    r().lock.error && oe(he);
  });
  var Te = _(ge, 2), ne = E(Te), _e = (oe) => {
    var we = HS();
    z("click", we, () => r().continueWithoutSignIn()), F(oe, we);
  };
  fe(ne, (oe) => {
    f(h) && oe(_e);
  });
  var Oe = _(ne, 2), je = R(Oe, !0);
  S(Te), S(pe), S(k), S(p), ee(() => {
    C(b, r().clock.time), C(x, r().clock.date), C(N, f(u)), C(ie, f(d)), te.disabled = r().lock.busy, ue.disabled = r().lock.busy, Oe.disabled = r().lock.busy, C(je, r().lock.busy ? "Signing in…" : "Sign in");
  }), Yr("submit", pe, m), fr(te, () => f(n), (oe) => A(n, oe)), fr(ue, () => f(i), (oe) => A(i, oe)), F(e, p), at();
}
xt(["click"]);
var ZS = /* @__PURE__ */ U("<span> </span>"), US = /* @__PURE__ */ U('<div role="status"><div class="os-notification-copy"><b> </b> <!></div> <button type="button" aria-label="Dismiss notification">×</button></div>'), WS = /* @__PURE__ */ U('<label class="os-permission-row"><input type="checkbox"/> <span><b> </b> <small> </small></span></label>'), GS = /* @__PURE__ */ U('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog" role="dialog" aria-modal="true" aria-label="Application permissions"><h2> </h2> <p class="os-dialog-sub"> </p> <dl class="os-dialog-meta"><div><dt>Version</dt><dd> </dd></div> <div><dt>Package size</dt><dd> </dd></div> <div><dt>Publisher</dt><dd> </dd></div> <div><dt>Signature</dt><dd> </dd></div></dl> <div class="os-permission-list"><strong>Permissions</strong> <!></div> <p class="os-dialog-note">Permissions you do not allow stay blocked. You can change them later in Settings → Applications. Applications run in a sandboxed frame and cannot read the desktop directly.</p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button" class="os-dialog-primary"> </button></div></section></div>'), qS = /* @__PURE__ */ U('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-dialog-small" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button"> </button></div></section></div>'), VS = /* @__PURE__ */ U('<div class="os-notifications" aria-live="polite"></div> <!> <!>', 1);
function JS(e, t) {
  ot(t, !0);
  function r(c) {
    return !Number.isFinite(c) || c <= 0 ? "0 KB" : c < 1048576 ? Math.max(1, Math.round(c / 1024)) + " KB" : (c / 1048576).toFixed(2) + " MB";
  }
  var n = VS(), i = ht(n);
  Xe(i, 21, () => t.controller.notifications, (c) => c.id, (c, u) => {
    var d = US();
    let h;
    var m = E(d), v = E(m), p = R(v, !0), g = _(v, 2), w = (y) => {
      var x = ZS(), k = R(x, !0);
      ee(() => C(k, f(u).body)), F(y, x);
    };
    fe(g, (y) => {
      f(u).body && y(w);
    }), S(m);
    var b = _(m, 2);
    S(d), ee(() => {
      h = He(d, 1, "os-notification", null, h, {
        success: f(u).tone === "success",
        error: f(u).tone === "error"
      }), C(p, f(u).title);
    }), z("click", b, () => t.controller.dismissNotification(f(u).id)), F(c, d);
  }), S(i);
  var s = _(i, 2), o = (c) => {
    const u = /* @__PURE__ */ Ae(() => t.controller.installPrompt);
    var d = GS(), h = E(d), m = E(h), v = R(m), p = _(m, 2), g = R(p, !0), w = _(p, 2), b = E(w), y = _(E(b)), x = R(y);
    S(b);
    var k = _(b, 2), T = _(E(k)), P = R(T, !0);
    S(k);
    var H = _(k, 2), $ = _(E(H)), D = R($, !0);
    S(H);
    var B = _(H, 2), Q = _(E(B)), J = R(Q, !0);
    S(B), S(w);
    var N = _(w, 2), se = _(E(N), 2);
    Xe(se, 16, () => f(u).requested, (V) => V, (V, ue) => {
      const ge = /* @__PURE__ */ Ae(() => tl(ue)), he = /* @__PURE__ */ Ae(() => f(u).updating && (f(u).inspection.existing?.grantedPermissions || []).includes(ue));
      var Te = WS(), ne = E(Te);
      Je(ne);
      var _e = _(ne, 2), Oe = E(_e), je = R(Oe, !0), oe = _(Oe, 2), we = R(oe);
      S(_e), S(Te), ee((Re) => {
        cr(ne, Re), ne.disabled = f(he), C(je, f(ge)?.title || ue), C(we, `${(f(ge)?.description || "Access to this part of HummingOS.") ?? ""}${f(he) ? " Already granted." : ""}`);
      }, [() => f(u).selected.includes(ue) || f(he)]), z("change", ne, () => t.controller.toggleInstallPermission(ue)), F(V, Te);
    }), S(N);
    var ie = _(N, 4), pe = E(ie), Se = _(pe, 2), te = R(Se, !0);
    S(ie), S(h), S(d), ee((V) => {
      C(v, `${f(u).updating ? "Update " : "Install "}${f(u).manifest.name ?? ""}?`), C(g, f(u).manifest.description || "This application asks for permission before it can use part of HummingOS."), C(x, `${f(u).updating && f(u).inspection.existing ? f(u).inspection.existing.version + " → " : ""}${f(u).manifest.version ?? ""}`), C(P, V), C(D, f(u).manifest.author || f(u).inspection.publisher || "Not stated"), C(J, f(u).inspection.signed && f(u).inspection.signatureValid ? "Signed and verified" : "Not signed"), C(te, f(u).updating ? "Update" : "Install");
    }, [() => r(f(u).bytes.byteLength)]), z("click", pe, () => t.controller.cancelInstallPrompt()), z("click", Se, () => t.controller.confirmInstallPrompt()), F(c, d);
  };
  fe(s, (c) => {
    t.controller.installPrompt && c(o);
  });
  var a = _(s, 2), l = (c) => {
    const u = /* @__PURE__ */ Ae(() => t.controller.confirmPrompt);
    var d = qS(), h = E(d), m = E(h), v = R(m, !0), p = _(m, 2), g = R(p, !0), w = _(p, 2), b = E(w), y = _(b, 2);
    let x;
    var k = R(y, !0);
    S(w), S(h), S(d), ee(() => {
      ce(h, "aria-label", f(u).title), C(v, f(u).title), C(g, f(u).message), x = He(y, 1, "os-dialog-primary", null, x, { danger: f(u).danger }), C(k, f(u).confirmLabel);
    }), z("click", b, () => t.controller.resolveConfirm(!1)), z("click", y, () => t.controller.resolveConfirm(!0)), F(c, d);
  };
  fe(a, (c) => {
    t.controller.confirmPrompt && c(l);
  }), F(e, n), at();
}
xt(["click", "change"]);
var KS = /* @__PURE__ */ U('<img alt=""/>'), YS = /* @__PURE__ */ U('<button type="button"><span><!></span> <b> </b></button>'), XS = /* @__PURE__ */ U('<div class="os-signin-accounts"></div>'), QS = /* @__PURE__ */ U('<p class="os-lock-error" role="alert"> </p>'), e2 = /* @__PURE__ */ U('<div class="os-signin-scrim" role="presentation"><section class="os-dialog os-signin-dialog" role="dialog" aria-modal="true" aria-label="Sign in"><h2> </h2> <p class="os-dialog-sub"> </p> <!> <form class="os-signin-form" autocomplete="off"><label><span>User name</span> <input type="text" maxlength="40" placeholder="Your name" autocomplete="off" spellcheck="false"/></label> <label><span>Password</span> <input type="password" maxlength="80" autocomplete="off"/></label> <!> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel"> </button> <button type="submit" class="os-dialog-primary"> </button></div></form></section></div>');
function t2(e, t) {
  ot(t, !0);
  let r = wi(t, "controller", 7), n = /* @__PURE__ */ W(Ze(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ W(""), s = /* @__PURE__ */ W(!1), o;
  async function a(J) {
    if (J.preventDefault(), f(s)) return;
    const N = f(n).replace(/\s+/g, " ").trim();
    if (!N) {
      r().lock.error = "Enter a user name to sign in.", o?.focus({ preventScroll: !0 });
      return;
    }
    A(s, !0);
    try {
      const se = r().accounts.find((ie) => ie.name.toLowerCase() === N.toLowerCase());
      se ? await r().signInAccount(se.id) : await r().signIn(N), A(i, "");
    } finally {
      A(s, !1);
    }
  }
  async function l(J) {
    if (!f(s)) {
      A(s, !0);
      try {
        await r().signInAccount(J);
      } finally {
        A(s, !1);
      }
    }
  }
  vr(() => {
    r().signInPromptOpen && requestAnimationFrame(() => {
      o && (o.focus({ preventScroll: !0 }), o.value && o.select());
    });
  });
  var c = e2(), u = E(c), d = E(u), h = R(d, !0), m = _(d, 2), v = R(m, !0), p = _(m, 2), g = (J) => {
    var N = XS();
    Xe(N, 21, () => r().accounts, (se) => se.id, (se, ie) => {
      var pe = YS();
      let Se;
      var te = E(pe), V = E(te), ue = (ne) => {
        var _e = KS();
        ee(() => ce(_e, "src", f(ie).avatar)), F(ne, _e);
      }, ge = (ne) => {
        var _e = oi();
        ee((Oe) => C(_e, Oe), [() => ji(f(ie).name)]), F(ne, _e);
      };
      fe(V, (ne) => {
        f(ie).avatar ? ne(ue) : ne(ge, -1);
      }), S(te);
      var he = _(te, 2), Te = R(he, !0);
      S(pe), ee(() => {
        ce(pe, "title", "Sign in as " + f(ie).name), Se = He(pe, 1, "", null, Se, { selected: f(ie).id === r().activeAccountId }), C(Te, f(ie).name);
      }), z("click", pe, () => l(f(ie).id)), F(se, pe);
    }), S(N), F(J, N);
  };
  fe(p, (J) => {
    r().accounts.length && J(g);
  });
  var w = _(p, 2), b = E(w), y = _(E(b), 2);
  Je(y), Qe(y, (J) => o = J, () => o), S(b);
  var x = _(b, 2), k = _(E(x), 2);
  Je(k), S(x);
  var T = _(x, 2), P = (J) => {
    var N = QS(), se = R(N, !0);
    ee(() => C(se, r().lock.error)), F(J, N);
  };
  fe(T, (J) => {
    r().lock.error && J(P);
  });
  var H = _(T, 2), $ = E(H), D = R($, !0), B = _($, 2), Q = R(B, !0);
  S(H), S(w), S(u), S(c), ee(() => {
    C(h, r().activeAccount ? r().activeAccount.name : "Sign in to HummingOS"), C(v, r().activeAccount ? "Choose another profile below or sign in with a new name." : "Signing in is optional. A local profile keeps your own name, picture and settings."), y.disabled = f(s), k.disabled = f(s), C(D, r().activeAccount ? "Close" : "Continue without signing in"), B.disabled = f(s), C(Q, f(s) ? "Signing in…" : "Sign in");
  }), z("click", c, (J) => {
    J.target === J.currentTarget && r().continueWithoutSignIn();
  }), Yr("submit", w, a), fr(y, () => f(n), (J) => A(n, J)), fr(k, () => f(i), (J) => A(i, J)), z("click", $, () => r().continueWithoutSignIn()), F(e, c), at();
}
xt(["click"]);
var r2 = /* @__PURE__ */ U('<section><div class="os-wallpaper"></div> <!> <div class="os-workspace" id="os-workspace"><!> <div class="os-window-layer" id="os-window-layer"></div> <!> <!> <!></div> <!> <!> <!> <!> <div id="os-toast" role="status"> </div></section>');
function n2(e, t) {
  ot(t, !0);
  let r = wi(t, "controller", 7);
  mm(r());
  let n, i, s = /* @__PURE__ */ W(!1), o = !1, a = null;
  const l = /* @__PURE__ */ Ae(() => Ql(r().prefs.wallpaper).id);
  function c(I) {
    const X = I.target;
    X && (r().launcherOpen && !X.closest("#os-launcher") && !X.closest(".os-start-button") && (r().launcherOpen = !1), r().quickOpen && !X.closest("#os-quick") && !X.closest(".os-tray") && !X.closest(".os-top-button") && (r().quickOpen = !1), r().contextMenu.open && !X.closest("#os-context") && (r().contextMenu.open = !1));
  }
  function u(I) {
    const X = I.target;
    if (!X) return;
    if (X.closest(".os-context-menu")) {
      I.preventDefault();
      return;
    }
    if (X.closest(".os-window") || X.closest(".os-desktop-icon") || X.closest(".os-launcher") || X.closest(".os-quick-panel")) return;
    I.preventDefault(), r().closePanels();
    const me = i.getBoundingClientRect(), ve = r().uiScale;
    r().openContextMenu(Math.max(6, (I.clientX - me.left) / ve), Math.max(6, (I.clientY - me.top) / ve));
  }
  function d(I) {
    if (!r().prefs.taskbarAutoHide || r().prefs.taskbarMode === "floating") {
      f(s) && A(s, !1);
      return;
    }
    I.clientY >= window.innerHeight - 9 ? A(s, !0) : I.target?.closest(".os-taskbar") || A(s, !1);
  }
  function h(I) {
    const X = String(I.key || "").toLowerCase();
    return [
      "meta",
      "os",
      "super",
      "hyper"
    ].includes(X) || [
      "MetaLeft",
      "MetaRight",
      "OSLeft",
      "OSRight",
      "Super_L",
      "Super_R",
      "Hyper_L",
      "Hyper_R"
    ].includes(I.code);
  }
  const m = /* @__PURE__ */ new WeakMap();
  let v = null;
  function p(I) {
    if (r().lock.visible) {
      I || (o = !0);
      return;
    }
    I || (o = !0, r().toggleLauncher());
  }
  function g() {
    if (r().lock.visible) {
      o = !1;
      return;
    }
    o || r().toggleLauncher(), o = !1;
  }
  function w(I) {
    h(I) && (I.preventDefault(), I.stopPropagation(), I.stopImmediatePropagation(), p(I.repeat));
  }
  function b(I) {
    h(I) && (I.preventDefault(), I.stopPropagation(), I.stopImmediatePropagation(), g());
  }
  function y(I) {
    let X;
    try {
      X = I.document;
    } catch {
      return;
    }
    if (!(!X || m.get(I) === X)) {
      m.set(I, X);
      try {
        I.addEventListener("keydown", w, !0), I.addEventListener("keyup", b, !0);
      } catch {
      }
    }
  }
  function x(I, X = 0) {
    if (X > 6) return;
    let me;
    try {
      me = Array.from(I.querySelectorAll("iframe"));
    } catch {
      return;
    }
    for (const ve of me) {
      let $e = null;
      try {
        $e = ve.contentWindow;
      } catch {
      }
      if ($e) {
        y($e);
        try {
          const M = $e.document;
          M && x(M, X + 1);
        } catch {
        }
      }
    }
  }
  function k(I) {
    const X = I.detail;
    X && (X.phase === "down" ? p(!!X.repeat) : X.phase === "up" && g());
  }
  function T(I, X) {
    const me = ya(I.id);
    if (!me) return;
    const ve = String(X.key || "").toLowerCase(), $e = X.ctrlKey || X.metaKey;
    if ($e && (ve === "t" || ve === "n")) {
      ve === "t" && X.shiftKey ? me.reopenTab() : me.newTab();
      return;
    }
    if ($e && ve === "w") {
      me.closeTab();
      return;
    }
    if ($e && ve === "l") {
      me.focusAddress();
      return;
    }
    if ($e && ve === "d") {
      me.bookmark();
      return;
    }
    if ($e && ve === "h") {
      me.history();
      return;
    }
    if ($e && ve === "r") {
      me.reload();
      return;
    }
    if ($e && ve === "tab") {
      me.cycle(X.shiftKey ? -1 : 1);
      return;
    }
    if (X.key === "F5") {
      me.reload();
      return;
    }
    if (X.altKey && X.key === "ArrowLeft") {
      me.back();
      return;
    }
    if (X.altKey && X.key === "ArrowRight") {
      me.forward();
      return;
    }
  }
  function P(I, X) {
    a && clearInterval(a);
    let me = 0;
    a = setInterval(() => {
      me += 1;
      const ve = ya(I);
      ve ? (a && clearInterval(a), a = null, X ? ve.reopenTab() : ve.newTab()) : me > 100 && (a && clearInterval(a), a = null);
    }, 100);
  }
  function H(I = !1) {
    const X = r().windows.find((ve) => ve.appId === "browser");
    if (X) {
      r().focusWindow(X.id);
      const ve = ya(X.id);
      if (ve) {
        I ? ve.reopenTab() : ve.newTab();
        return;
      }
      P(X.id, I);
      return;
    }
    r().openApp("browser");
    const me = r().windows.find((ve) => ve.appId === "browser");
    me && P(me.id, I);
  }
  function $(I) {
    if (h(I)) {
      I.preventDefault(), I.stopPropagation(), I.stopImmediatePropagation(), p(I.repeat);
      return;
    }
    if (r().lock.visible || I.target?.closest?.(".console-nano-shell")) return;
    if (I.key === "Escape") {
      r().closePanels();
      return;
    }
    const X = r().focusedWindow, me = I.ctrlKey || I.metaKey, ve = String(I.key || "").toLowerCase(), $e = ve === "t" || I.code === "KeyT";
    if (I.ctrlKey && I.altKey && $e && !I.metaKey) {
      I.preventDefault(), I.stopPropagation(), I.stopImmediatePropagation(), r().openApp("console");
      return;
    }
    if (me && $e && !I.altKey) {
      I.preventDefault(), I.stopPropagation(), I.stopImmediatePropagation(), H(I.shiftKey);
      return;
    }
    const M = /* @__PURE__ */ new Set([
      "n",
      "w",
      "l",
      "r",
      "tab",
      "d",
      "h"
    ]), K = I.shiftKey && [
      "i",
      "j",
      "c"
    ].includes(ve);
    if (me && (M.has(ve) || K)) {
      I.preventDefault(), I.stopPropagation(), I.stopImmediatePropagation(), X?.appId === "browser" && T(X, I);
      return;
    }
    if (I.key === "F5" || I.key === "F12") {
      I.preventDefault(), I.stopPropagation(), I.stopImmediatePropagation(), X?.appId === "browser" && T(X, I);
      return;
    }
    if (I.altKey && (I.key === "ArrowLeft" || I.key === "ArrowRight")) {
      I.preventDefault(), I.stopPropagation(), I.stopImmediatePropagation(), X?.appId === "browser" && T(X, I);
      return;
    }
    I.altKey && I.key === "F4" && X && (I.preventDefault(), I.stopPropagation(), I.stopImmediatePropagation(), r().closeWindow(X.id));
  }
  function D(I) {
    h(I) && (I.preventDefault(), I.stopPropagation(), I.stopImmediatePropagation(), g());
  }
  function B() {
    r().noteActivity();
  }
  br(() => {
    document.addEventListener("keydown", $, !0), document.addEventListener("keyup", D, !0), window.addEventListener("pointerdown", B, !0), window.addEventListener("hummingos-home-key", k);
    const I = () => x(document);
    return document.addEventListener("load", I, !0), v = setInterval(() => x(document), 400), x(document), () => {
      document.removeEventListener("keydown", $, !0), document.removeEventListener("keyup", D, !0), window.removeEventListener("pointerdown", B, !0), window.removeEventListener("hummingos-home-key", k), document.removeEventListener("load", I, !0), v && clearInterval(v), v = null, a && clearInterval(a);
    };
  });
  var Q = r2();
  let J;
  var N = _(E(Q), 2);
  ak(N, { get controller() {
    return r();
  } });
  var se = _(N, 2), ie = E(se);
  dk(ie, { get controller() {
    return r();
  } });
  var pe = _(ie, 2);
  Xe(pe, 21, () => r().windows, (I) => I.id, (I, X) => {
    _S(I, {
      get controller() {
        return r();
      },
      get win() {
        return f(X);
      }
    });
  }), S(pe);
  var Se = _(pe, 2), te = (I) => {
    ES(I, { get controller() {
      return r();
    } });
  };
  fe(Se, (I) => {
    r().launcherOpen && I(te);
  });
  var V = _(Se, 2), ue = (I) => {
    OS(I, { get controller() {
      return r();
    } });
  };
  fe(V, (I) => {
    r().quickOpen && I(ue);
  });
  var ge = _(V, 2), he = (I) => {
    MS(I, { get controller() {
      return r();
    } });
  };
  fe(ge, (I) => {
    r().contextMenu.open && I(he);
  }), S(se), Qe(se, (I) => i = I, () => i);
  var Te = _(se, 2);
  DS(Te, { get controller() {
    return r();
  } });
  var ne = _(Te, 2), _e = (I) => {
    BS(I, { get controller() {
      return r();
    } });
  };
  fe(ne, (I) => {
    r().lock.visible && I(_e);
  });
  var Oe = _(ne, 2), je = (I) => {
    t2(I, { get controller() {
      return r();
    } });
  };
  fe(Oe, (I) => {
    r().signInPromptOpen && I(je);
  });
  var oe = _(Oe, 2);
  JS(oe, { get controller() {
    return r();
  } });
  var we = _(oe, 2);
  let Re;
  var Fe = R(we, !0);
  S(Q), Qe(Q, (I) => n = I, () => n), ee((I, X, me, ve, $e) => {
    J = He(Q, 1, "os-root", null, J, { "os-taskbar-revealed": f(s) }), ce(Q, "data-theme", r().prefs.theme), ce(Q, "data-wallpaper", f(l)), ce(Q, "data-reduce-motion", I), ce(Q, "data-taskbar-autohide", X), ce(Q, "data-taskbar-mode", r().prefs.taskbarMode), ce(Q, "data-taskbar-liquid", me), ce(Q, "data-taskbar-icons", r().prefs.taskbarIconSize), ce(Q, "data-desktop-icons", ve), Jn(Q, $e), Re = He(we, 1, "os-toast", null, Re, {
      visible: r().toast.visible,
      "os-toast-error": r().toast.tone === "error"
    }), C(Fe, r().toast.message);
  }, [
    () => String(r().prefs.reduceMotion || !r().prefs.animations),
    () => String(r().prefs.taskbarAutoHide),
    () => String(r().prefs.taskbarLiquidGlass),
    () => String(r().prefs.showDesktopIcons),
    () => `--taskbar-alpha:${Math.max(0.1, 1 - r().prefs.taskbarTransparency / 100)};--accent:${r().prefs.accentColor};--ui-scale:${r().uiScale};--font-scale:${r().prefs.fontScale / 100};--wallpaper-image:url("${Yd(r().prefs.wallpaper)}")`
  ]), Yr("pointerdown", Q, c, !0), z("pointermove", Q, d), Yr("pointerleave", Q, () => {
    A(s, !1);
  }), z("keydown", Q, B), z("contextmenu", Q, (I) => {
    r().lock.visible && I.preventDefault();
  }), z("contextmenu", se, u), F(e, Q), at();
}
xt([
  "pointermove",
  "keydown",
  "contextmenu"
]);
function i2(e) {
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
function d2(e = {}) {
  const t = new nk(e);
  t.startClock();
  const r = document.querySelector("#app") || document.body;
  document.documentElement.classList.add("os-desktop-active");
  let n = null;
  try {
    r.replaceChildren(), n = Cl(n2, {
      target: r,
      props: { controller: t }
    });
  } catch (i) {
    throw console.error("[HummingOS] The desktop could not be mounted", i), i;
  }
  return i2(t), {
    controller: t,
    destroy() {
      try {
        n && Ff(n);
      } catch {
      }
      t.destroy(), document.documentElement.classList.remove("os-desktop-active");
    }
  };
}
export {
  nk as DesktopController,
  d2 as startDesktop
};
