var Qs = Array.isArray, Lp = Array.prototype.indexOf, Wi = Array.prototype.includes, da = Array.from, cu = Object.keys, Xl = Object.defineProperty, Ur = Object.getOwnPropertyDescriptor, Rp = Object.getOwnPropertyDescriptors, uu = Object.prototype, Fp = Array.prototype, Rf = Object.getPrototypeOf, dl = Object.isExtensible, $p = Object.prototype.hasOwnProperty, jp = () => {
};
function Hp(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Ff() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
var pA = 1 << 24, pr = 2048, nr = 4096, Ql = 8192, $f = 16384, jf = 32768, hl = 1 << 25, ha = 65536, Bp = 1 << 17, Zi = 1 << 19, mn = 1 << 28, vA = 1 << 20, fu = 1 << 21, ec = 1 << 22, _n = 1 << 23, Up = 1 << 27, jn = 1 << 26, hi = /* @__PURE__ */ Symbol("$state"), Hf = /* @__PURE__ */ Symbol("component"), Bf = /* @__PURE__ */ Symbol("legacy props"), Wp = /* @__PURE__ */ Symbol("proxy path"), Uf = /* @__PURE__ */ Symbol("attributes"), pl = /* @__PURE__ */ Symbol("class"), vl = /* @__PURE__ */ Symbol("style"), ml = /* @__PURE__ */ Symbol("text"), Is = /* @__PURE__ */ Symbol("form reset"), gl = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Zp = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var qp = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Hn = {}, Ot = /* @__PURE__ */ Symbol("uninitialized");
function Gp(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function pa(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function Vp(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Kp(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var Me = !1;
function Gr(e) {
  Me = e;
}
var tc = !1;
function Ho(e) {
  tc = e;
}
var Ce;
function Ht(e) {
  if (e === null)
    throw pa(), Hn;
  return Ce = e;
}
function eo() {
  return Ht(/* @__PURE__ */ en(Ce));
}
function S(e) {
  if (Me) {
    if (/* @__PURE__ */ en(Ce) !== null)
      throw pa(), Hn;
    Ce = e;
  }
}
function $e(e = 1) {
  if (Me) {
    for (var t = e, r = Ce; t--; ) r = /* @__PURE__ */ en(r);
    Ce = r;
  }
}
function Bo(e = !0) {
  for (var t = 0, r = Ce; ; ) {
    if (Cr(r) === 8) {
      var n = yi(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ en(r);
    e && pc(r), r = i;
  }
}
function rc(e) {
  if (!e || Cr(e) !== 8)
    throw pa(), Hn;
  return yi(e) ?? "";
}
function Wf(e) {
  return e === this.v;
}
function Jp(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Zf(e) {
  return !Jp(e, this.v);
}
function nc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function ic(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function Yp(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Xp(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Qp(e) {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function ev(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function tv(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function rv(e) {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function qf(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function nv(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function iv(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function sv(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function ov(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function av(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var fi = [];
function Gf() {
  var e = fi;
  fi = [], Hp(e);
}
function pn(e) {
  if (fi.length === 0 && !Ms) {
    var t = fi;
    queueMicrotask(() => {
      t === fi && Gf();
    });
  }
  fi.push(e);
}
function lv() {
  for (; fi.length > 0; ) Gf();
}
var cv = ~(pr | nr);
function It(e, t) {
  e.f = e.f & cv | t;
}
function to(e) {
  (e.f & 512) !== 0 || e.edges === null ? It(e, 0) : It(e, nr);
}
function uv(e) {
  let t = e.p;
  for (; t !== null && t.c === null; ) t = t.p;
  return t?.c ?? null;
}
function fv(e, t) {
  return e === null && nc({ name: t }), e.c ??= new Map(uv(e) || void 0);
}
var Dt = null;
function Li(e) {
  Dt = e;
}
function dv(e, t) {
  const r = fv(Dt, "setContext");
  if (0)
    var n;
  return r.set(e, t), t;
}
function gt(e, t = !1, r) {
  Dt = {
    p: Dt,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: De,
    l: null
  };
}
function wt(e) {
  var t = Dt, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) ld(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Dt = t.p, sc(e);
}
function sc(e = {}) {
  return Xl(e, Hf, { value: !0 }), e;
}
function qi() {
  return !0;
}
var oe = null;
function hv(e, t, r, n) {
  var i = De, s = t.map(qi() ? Bs : oc);
  {
    n(s);
    return;
  }
  var o = e.filter((f) => !f.settled);
  if (o.length > 0) {
    var a = pv(Me || tc), c = Vf();
    (o.length === 1 ? o[0].promise : Promise.all(o.map((f) => f.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        a(o[0].run.get_batch());
        try {
          u();
        } catch (f) {
          Wr(f, i);
        } finally {
          wl();
        }
      }
    }).finally(c);
  } else u();
  function u() {
    if (!e.some((p) => p.failed)) {
      if (r.length === 0) {
        n(s);
        return;
      }
      var f = r.map((p) => /* @__PURE__ */ gv(p)), d = null;
      ro(() => {
        for (var p of f) if (wv(p)) {
          l(p);
          return;
        }
        d !== null ? ze.revalidate_branch(d) : d = sr(() => {
          try {
            n([...s, ...f]);
          } catch (v) {
            Wr(v, i);
          }
        });
      }, ha);
    }
  }
}
function pv(e = !1) {
  var t = De, r = je, n = Dt, i = ze, s = null;
  if (0) var o;
  return function(c = i) {
    Yr(t), mr(r), Li(n), Ho(e), c !== null && (t.f & 16384) === 0 && ur(c).activate();
  };
}
var vv = !1;
function wl(e = !0) {
  vv = !1, Ho(!1), Yr(null), mr(null), Li(null), e && ze?.deactivate();
}
var mv = null;
function Vf() {
  var e = De, t = e.b, r = ur(ze);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), ur(r).decrement(e);
  };
}
function ur(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function Bs(e) {
  var t = 2 | pr;
  return De !== null && (De.f |= Zi), {
    ctx: Dt,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Wf,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: Ot,
    wv: 0,
    parent: De,
    ac: null
  };
}
var In = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function gv(e, t, r, n) {
  var i = Us(Ot);
  i.f |= ec;
  var s = /* @__PURE__ */ new Set(), o = mv, a = o && ze, c = o && [];
  function u(f = !1) {
    var d = c;
    if (d !== null) {
      c = f ? null : [], f && (a = null);
      for (const p of d) p();
    }
  }
  return cm(() => {
    var f = De, d = Ff();
    try {
      var p = e();
      if (p === Ot) return;
      var v = Promise.resolve(p), h = Vt?.signal;
      v.then((A) => {
        wl(), h?.aborted || d.resolve(A);
      }, (A) => {
        wl(), !(h?.aborted || A === gl && o === null) && d.reject(A === gl ? In : A);
      });
    } catch (A) {
      d.reject(A);
    }
    var g = ze, m = Vf();
    g.async_deriveds?.get(f)?.reject(In), s.add(d), (g.async_deriveds ??= /* @__PURE__ */ new Map()).set(f, d);
    const y = (A, b = void 0) => {
      if (c !== null && b !== In && (a ??= g, ur(g) !== ur(a))) {
        c.push(() => {
          var k = (f.f & 16384) !== 0 || (g.linked ? g.async_deriveds?.get(f) !== d : !ur(g).linked);
          y(A, k ? In : b);
        });
        return;
      }
      if (m(), s.delete(d), b) {
        if (c !== null && a !== null && (s.size > 0 || b === In) && ur(a) === ur(g) && ur(g).async_deriveds?.get(f) === d) {
          a = null, u();
          return;
        } else if (b === In) return;
      }
      var I = i.equals(A) && !b && (i.f & 8388608) === 0;
      ur(g).capture(i, b ?? A, I, !!b), o !== null && (o.switch(g), o.continued.push(() => u(!0)), o = null), n?.(b), n = void 0;
    };
    d.promise.then(y, (A) => y(null, A || "unknown"));
  }), mc(() => {
    n?.(In), n = void 0;
    for (const f of s) f.reject(In);
    c !== null && queueMicrotask(() => u(!0));
  }), i;
}
function wv(e) {
  return (Ze?.get(e) ?? e).v === Ot;
}
// @__NO_SIDE_EFFECTS__
function be(e) {
  const t = /* @__PURE__ */ Bs(e);
  return md(t), t;
}
// @__NO_SIDE_EFFECTS__
function oc(e) {
  const t = /* @__PURE__ */ Bs(e);
  return t.equals = Zf, t;
}
function _v(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) Bt(t[r]);
  }
}
function va(e) {
  var t = De, r = e.parent;
  if (!Dr && r !== null && e.v !== Ot && (r.f & 24576) !== 0)
    return Gp(), to(e), e.v;
  Yr(r);
  var n = Nv;
  try {
    return _v(e), kd(e);
  } finally {
    Yr(t);
  }
}
function Uo(e) {
  var t = e;
  if (Sa(t)) {
    var r = Tt?.records, n = r?.get(t), i = n === void 0 ? null : kc(t);
    if (n !== void 0 && Gs(n.deps, n.dv, i)) {
      if (Un(i)) return;
      r.delete(t), Ad(t, n);
    } else va(t);
  }
}
function Wo(e) {
  return e;
  var t, r, n, i, s, o, a, c, u;
}
function bv(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), xc(t), t.fn !== null && (t.teardown = jp), Ac(t), wc(t));
}
function Kf(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && Vs(t);
}
var $t = null, ai = null, ze = null, wo = null, Et = null;
function _l(e) {
  Et = e;
}
function Zo(e) {
  var t = Et = {
    reverted_values: new Map(Et?.reverted_values),
    derived_cache: null,
    parent: Et
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function ac(e, t) {
  for (var r = Et; r !== null; r = r.parent) {
    var n = r.reverted_values;
    if (t !== void 0) {
      var i = n.get(e);
      if (i === void 0 || i.v === ks(e)) continue;
      n.set(t, {
        v: t.v,
        wv: ka(),
        e: !1,
        assigned: !1
      });
    }
    n.delete(e), r.derived_cache?.clear();
  }
}
var Ze = null;
function ks(e) {
  return (Ze?.get(e) ?? e).v;
}
var Dn = null, Tt = null, bl = null, yv = /* @__PURE__ */ new Set(), kv = /* @__PURE__ */ new Set(), Ms = !1, Os = null, Ps = null, du = 0, Po = 0;
function lc() {
  return ++Po;
}
var Sv = 1, Ba = null, hu = 0, yl = [], qo = [];
function xv(e) {
  for (let t = qo.length - 1; t >= 0; t--) e.wv >= qo[t] && yl[t].push(e);
}
var gn = class kl {
  id = Sv++;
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
    ai === null ? $t = ai = this : (ai.next = this, this.prev = ai), ai = this;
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
      (n & 24576) === 0 && !this.#d(r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, nr), this.revalidate_branch(r));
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
    for (var t = this; t !== null; ) t = t.#_();
  }
  #_() {
    if (ze = wo = this, this.#e !== null && this.#o.length > 0) {
      for (const A of this.#o) {
        var t = this.#e.get(A) ?? 0;
        t <= 1 ? this.#e.delete(A) : this.#e.set(A, t - 1);
      }
      this.#o.length = 0;
    }
    if (Et?.derived_cache?.clear(), this.started = !0, Ba = this.id, this.#s !== null) {
      for (const [A, b] of this.#s) this.#k(A, b);
      this.#s.clear();
    }
    this.activate();
    for (var r = Os = [], n = [], i = Ps = [], s = hu + 1; this.#n.length > 0; ) {
      du++ > 1e3 && (this.#g(), Av());
      var o = ++hu, a = this.#v(o);
      yl.push(a), qo.push(o);
      try {
        for (let A = 0; A < a.length; A++) {
          var c = a[A];
          (c.f & 16384) === 0 && this.#p(c, r, n, o);
        }
      } catch (A) {
        const b = this.#w();
        if (b)
          this.#u(n), this.#u(r), this.#u(this.#n), this.#u(i);
        else {
          for (const I of this.#n) It(I, 0);
          for (const I of i) It(I, 0);
        }
        this.#n = [];
        for (const I of a) Xf(I, 0);
        throw b || this.discard(), A;
      } finally {
        yl.pop(), qo.pop();
      }
      if (this.#n.length > 0) {
        for (const A of n) this.#n.push(A);
        for (const A of r) this.#n.push(A);
        n.length = 0, r.length = 0;
      }
    }
    if (ze = null, i.length > 0) {
      var u = kl.ensure();
      for (const A of i) (A.f & 6144) !== 0 && u.schedule(A, nr);
    }
    if (Os = null, Ps = null, this.merge_requests !== null && this.merge_requests.size > 0) {
      const A = Array.from(this.merge_requests, ur).filter((b) => b !== this && b.linked && !b.is_fork).sort((b, I) => b.id - I.id);
      if (this.merge_requests.clear(), A.length > 0) {
        this.#u(n), this.#u(r);
        for (var f = this, d = A.length; d--; ) {
          var p = A[d];
          p !== f && (p.#x(f), f = p);
        }
        return f;
      }
    }
    const v = this.#b();
    if (v)
      return this.#u(n), this.#u(r), v.#x(this), v;
    this.#E(!0), this.#A(this.#t);
    var h = _o, g = Ni;
    try {
      _o = !0;
      var m = pu(n);
      pu(r, m);
    } finally {
      _o = h, Ni = g;
    }
    this.#i?.resolve();
    var y = ze;
    if (!this.#e?.size && (this.#n.length === 0 || y !== null) && this.#g(), y !== null && Et !== null)
      for (const [A, b] of Et.reverted_values) y.previous.get(A)?.wv !== b.wv && Et.reverted_values.delete(A);
    return y;
  }
  #m(t) {
    return;
    var r, n;
    for (const a of r) {
      var i;
      if (i !== null)
        for (const c of i) {
          var s = c.f;
          if ((s & 2) !== 0) {
            (s & 6144) === 0 && It(c, nr), r.add(c);
            continue;
          }
          var o = c;
          n.has(o) || (n.add(o), (s & 155648) === 0 && !this.is_skipped(o) && this.schedule(o, nr));
        }
    }
  }
  #p(t, r, n, i) {
    t.wv = i - 1;
    for (var s = t.first; s !== null; ) {
      var o = s.f, a = (o & 96) !== 0;
      if (!(a && s.wv < i || (o & 139264) !== 0 || this.#d(s)) && s.fn !== null) {
        a ? (o & 64) !== 0 && (s.wv = i - 1) : (o & 4) !== 0 ? r.push(s) : (o & 1048576) !== 0 ? n.push(s) : Sa(s) && Vs(s);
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
  #b() {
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
        const o = t.previous.get(i);
        o && this.previous.set(i, o);
      }
      this.current.set(i, s);
    }
    for (const [i, s] of t.records ?? []) if ((i.f & 16) === 0) {
      var r = this.records?.get(i);
      (this.records ??= /* @__PURE__ */ new Map()).set(i, s), t.records?.delete(i), Jo(i, r);
    }
    if (t.#o.length > 0) {
      for (const i of t.#o) this.#o.push(i);
      t.#o.length = 0;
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
      var n = t[r], i = n.f & (pr | nr);
      i !== 0 && (this.#y(n, n.dv === null ? nr : i), It(n, 0));
    }
  }
  capture(t, r, n, i = !1, s = null) {
    var o = this.previous.get(t), a = Tv(this, t);
    o === void 0 && (o = a?.previous.get(t), o === void 0 && (t.v !== Ot || (t.f & 4194306) === 0) && (o = {
      v: t.v,
      wv: t.wv,
      e: (t.f & _n) !== 0,
      assigned: (t.f & jn) !== 0
    }), o !== void 0 && this.previous.set(t, o)), Dr ? ac(t) : o !== void 0 && (Et?.reverted_values.set(t, o), Et?.derived_cache?.clear());
    var c = {
      v: r,
      wv: n ? t.wv : ka(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & ec) !== 0
    };
    this.current.set(t, c), _o && (Ni ??= /* @__PURE__ */ new Set()).add(t), Ze?.set(t, c), n && ya(), Dn?.delete(t), !this.is_fork && a !== null && a.previous.set(t, c), !this.is_fork && !n && a === null && Iv(t, c), n || (Po++, this.mark(t, pr, s));
  }
  deactivate() {
    ze = wo = Tt = null;
  }
  flush() {
    var t = Zo(this.previous);
    try {
      this.#c();
    } finally {
      du = 0, bl = null, Os = null, Ps = null, Et = t.parent, this.deactivate();
    }
  }
  discard() {
    this.#A(this.#r), this.#g(), this.#i?.resolve();
  }
  #T() {
    return;
    for (let s = $t; s !== null; s = s.next)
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
          i && t ? s.discard() : r.length > 0 && (s.#m(r), yv.add(s));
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
    (this.#t ??= /* @__PURE__ */ new Map()).set(t, Ln?.size ? Ln : null);
  }
  ondiscard(t) {
    (this.#r ??= /* @__PURE__ */ new Map()).set(t, Ln?.size ? Ln : null);
  }
  #A(t) {
    t === null || t.size === 0 || (ki(() => {
      for (const [n, i] of t) {
        if (i === null) {
          n(this);
          continue;
        }
        var r = Zo();
        for (const [s, o] of i) r.reverted_values.has(s) && r.reverted_values.set(s, o);
        try {
          n(this);
        } finally {
          Et = r.parent;
        }
      }
    }), t.clear());
  }
  settled() {
    return (this.#i ??= Ff()).promise;
  }
  static ensure() {
    if (ze === null) {
      const t = ze = new kl();
      wo === null && !Ms && pn(() => {
        t.started || t.flush();
      });
    }
    return ze;
  }
  activate() {
    ze = this, Tt = this, Ba !== this.id && (Ba = null);
  }
  with_view(t) {
    return Tt === this ? t() : Pv(() => (this.activate(), t()));
  }
  get_record(t) {
    var r = this.records?.get(t);
    return r;
    var n;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null)
      for (var s = qi(), o = i.length, a = 0; a < o; a++) {
        var c = i[a], u = c.f;
        if (!(!s && c === De)) {
          var f = (u & pr) === 0;
          if (sm && (u & 131072) !== 0) {
            if (!this.is_fork) {
              f && It(c, r);
              var d = c;
              Go.size === 0 && pn(Mv), Go.set(d, this);
            }
          } else if ((u & 2) !== 0) {
            f && It(c, r);
            var p = c;
            Dn?.delete(p), p.mv !== Po && (p.mv = Po, this.mark(p, nr, n));
          } else if (f) {
            var v = c;
            (u & 16) !== 0 && dn !== null && (It(v, r), dn.add(v)), n !== null ? (It(v, r), n.push(v)) : this.schedule(v, r);
          }
        }
      }
  }
  schedule(t, r) {
    if (bl = t, wo === this || !this.started && !this.is_fork && t === je) {
      this.#k(t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && Tt === null) {
      this.#k(t, r);
      return;
    }
    (t.f & 2097152) === 0 && (r = nr), this.#y(t, r);
  }
  #k(t, r) {
    (t.f & 2048) === 0 && It(t, r), this.#n.push(t);
  }
  #E(t = !1) {
    var r = this.records;
    if (r !== null) {
      this.records = null;
      for (const [i, s] of r) {
        if ((i.f & 16386) === 0) {
          var n = !1;
          t && !n && Ad(i, s), xm(i);
        }
        Jo(i, s);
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
      t === null ? $t = r : t.next = r, r === null ? ai = t : r.prev = t, this.linked = !1, this.#E();
    }
  }
};
function cc(e) {
  return Jf(e);
}
function Jf(e) {
  var t = Ms, r = Tt !== ze ? Tt : null;
  Ms = !0;
  try {
    var n;
    for (e && (Jf(), n = e()); ; ) {
      if (lv(), ze === null) return n;
      ze.flush();
    }
  } finally {
    Ms = t, Tt = r;
  }
}
function Av() {
  if (0) {
    var e;
    for (const r of ze.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    tv();
  } catch (r) {
    Wr(r, bl);
  }
}
var _o = !1, Ni = null, dn = null, Ln = null;
function Ev(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function pu(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && !ze?.is_skipped(i) && !Ev(i) && Sa(i)) {
      dn = /* @__PURE__ */ new Set();
      var s = qs;
      if (Vs(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && _a(i), dn?.size > 0) {
        var o = Et;
        t !== null && Zo(t);
        var a = Ln;
        Ln = new Map(t);
        try {
          for (const u of dn) {
            if ((u.f & 24576) !== 0 || ze?.is_skipped(u)) continue;
            const f = [u];
            let d = u.parent;
            for (; d !== null; )
              dn.has(d) && (dn.delete(d), f.push(d)), d = d.parent;
            for (let p = f.length - 1; p >= 0; p--) {
              const v = f[p];
              (v.f & 24576) !== 0 || ze?.is_skipped(v) || Vs(v);
            }
          }
        } finally {
          Ln = a, dn?.clear(), Et = o;
        }
      }
      if (qs !== s && ze !== null && Ni !== null) for (const u of Ni) {
        var c = ze.current.get(u);
        c !== void 0 && c.wv > s && (t ??= /* @__PURE__ */ new Map()).set(u, c);
      }
    }
    Ni?.clear();
  }
  return dn = null, t;
}
function Tv(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function Iv(e, t) {
  ya(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | _n : e.f & ~_n, (e.f & 2) !== 0 && (e.f |= jn, to(e));
}
var Go = /* @__PURE__ */ new Map(), Yf = !1, vu = null;
function Mv() {
  cc(() => {
    const t = Go;
    Go = /* @__PURE__ */ new Map();
    for (const [r, n] of t) {
      const i = Ov.get(r);
      (r.f & 16384) === 0 && ((r.f & 10240) === 0 && ((r.f & 4096) === 0 && It(r, nr), Sa(r) === !1) || Dv(i));
    }
  });
}
var Ov = /* @__PURE__ */ new WeakMap(), ma = !1;
function Pv(e) {
  var t = Ze, r = Dn, n = Tt;
  Tt = null;
  try {
    return e();
  } finally {
    Tt = n;
  }
}
function Xf(e, t) {
  if (!(t !== 0 && (e.f & 32) !== 0 && e.wv < t)) {
    It(e, 0);
    for (var r = e.first; r !== null; )
      Xf(r, t), r = r.next;
  }
}
function mu(e, t) {
  return e.label = t, zv(e.v, t), e;
}
function zv(e, t) {
  var r;
  try {
    r = e?.[Wp];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var Nv = /* @__PURE__ */ new Set();
function Us(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: Wf,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function W(e, t) {
  const r = Us(e, t);
  return md(r), r;
}
// @__NO_SIDE_EFFECTS__
function Qf(e, t = !1, r = !0) {
  const n = Us(e);
  return t || (n.equals = Zf), n;
}
function zs(e) {
  if (je !== null) {
    var t = vu && je === vu ? Bp : je.f;
    ((t & 131072) !== 0 || !Vr && (t & 4194322) !== 0) && qi() && (Kr === null || !Kr.has(e)) && ov();
  }
}
function _(e, t, r = !1) {
  return zs(e), Nn(e, t, r);
}
function Nn(e, t, r = !1) {
  let n = r ? Ue(t) : t;
  return Ws(e, n, Ps);
}
function Cv(e, t) {
  return zs(e), Ws(e, t, Ps);
}
function Ws(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = Ze?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = gn.ensure();
    (e.f & 67110914) === 2050 && va(e), s.capture(e, t, n, !1, r), qi() && De !== null && (De.f & 6240) === 0 && vm(e);
  } else Dr && ac(e);
  return t;
}
function Dv(e) {
  Cv(e, e.v + 1);
}
function gu(e) {
  Nn(e, e.v + 1);
}
var Lv = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function wu(e) {
  return ((Dr && !ma && e.wv <= ba ? Et?.reverted_values.get(e) : void 0) ?? Ze?.get(e) ?? e).v;
}
function Ue(e) {
  if (typeof e != "object" || e === null || hi in e || Hf in e) return e;
  const t = Rf(e);
  if (t !== uu && t !== Fp) return e;
  var r = /* @__PURE__ */ new Map(), n = Qs(e), i = /* @__PURE__ */ W(0), s = null, o = pi, a = (v) => {
    if (pi === o) return v();
    var h = je, g = pi;
    mr(null), ku(o);
    var m = v();
    return mr(h), ku(g), m;
  }, c = e;
  n && r.set("length", /* @__PURE__ */ W(e.length, s));
  var u = "";
  let f = !1;
  function d(v) {
    if (!f) {
      f = !0, u = v, mu(i, `${u} version`);
      for (const [h, g] of r) mu(g, Rv(u, h));
      f = !1;
    }
  }
  var p = (v, h) => a(() => {
    var g = h?.writable ? h.value : Ot, m = /* @__PURE__ */ W(g, s);
    try {
      m.v = Ue(g);
    } catch {
    }
    return m;
  });
  return new Proxy(c, {
    defineProperty(v, h, g) {
      (!("value" in g) || g.configurable === !1 || g.enumerable === !1 || g.writable === !1) && iv(), zs(i);
      var m = r.get(h);
      return m === void 0 ? a(() => {
        var y = /* @__PURE__ */ W(g.value, s);
        return r.set(h, y), y;
      }) : Nn(m, g.value, !0), !0;
    },
    deleteProperty(v, h) {
      zs(i);
      var g = r.get(h);
      if (g === void 0) {
        var m = Ur(v, h);
        if (m === void 0) return !0;
        g = p(h, m), r.set(h, g);
      } else if (ks(g) === Ot)
        return Dr && ac(g, i), !0;
      return Nn(g, Ot), gu(i), !0;
    },
    get(v, h, g) {
      if (h === hi) return e;
      var m = r.get(h);
      if (m === void 0) {
        var y = h in v, A = y ? Ur(v, h) : void 0;
        (!y || A?.writable || !A && je !== null) && (m = a(() => {
          var I = A ? Ue(v[h]) : Ot, k = /* @__PURE__ */ W(I, s);
          return k;
        }), r.set(h, m));
      }
      if (m !== void 0) {
        var b = l(m);
        return b !== Ot ? b : Reflect.get(t, h, g);
      }
      return Reflect.get(v, h, g);
    },
    getOwnPropertyDescriptor(v, h) {
      this.has?.(v, h);
      var g = Reflect.getOwnPropertyDescriptor(v, h), m = r.get(h);
      if (m === void 0 && g === void 0 && je !== null && (m = p(h, g), r.set(h, m)), m !== void 0) {
        var y = l(m);
        if (y === Ot) return;
        if (g && "value" in g) g.value = y;
        else return {
          enumerable: !0,
          configurable: !0,
          value: y,
          writable: !0
        };
      }
      return g;
    },
    has(v, h) {
      if (h === hi) return !0;
      var g = r.get(h), m = g === void 0 && Reflect.has(v, h);
      return g !== void 0 || (De !== null || je !== null) && (!m || Ur(v, h)?.writable) ? (g === void 0 && (g = a(() => {
        var y = m ? Ue(v[h]) : Ot, A = /* @__PURE__ */ W(y, s);
        return A;
      }), r.set(h, g)), l(g) !== Ot || h in t) : m;
    },
    set(v, h, g, m) {
      zs(i);
      var y = r.get(h), A = Ur(v, h), b = y === void 0 ? A !== void 0 : ks(y) !== Ot;
      if (!b && A === void 0 && h in v && (!(Ur(t, h) ?? Ur(uu, h))?.writable || !dl(v)))
        return !0;
      if (n && h === "length") for (var I = g; I < ks(y); I += 1) {
        var k = r.get(I + "");
        k === void 0 && I in v && (k = p(I + "", Ur(v, I)), r.set(I + "", k)), k !== void 0 && Nn(k, Ot);
      }
      if (y === void 0)
        (!b || A?.writable) && (y = p(h, A), Nn(y, Ue(g)), r.set(h, y));
      else {
        var E = a(() => Ue(g));
        Nn(y, E);
      }
      if (A?.set && A.set.call(m, g), !b) {
        if (n && typeof h == "string") {
          var T = r.get("length"), j = Number(h);
          Number.isInteger(j) && j >= ks(T) && Nn(T, j + 1);
        }
        gu(i);
      }
      return !0;
    },
    ownKeys(v) {
      l(i);
      var h = Reflect.ownKeys(v).filter((y) => {
        var A = r.get(y);
        return A === void 0 || wu(A) !== Ot;
      });
      for (var [g, m] of r) wu(m) !== Ot && !$p.call(v, g) && h.push(g);
      return h;
    },
    setPrototypeOf() {
      sv();
    }
  });
}
function Rv(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : Lv.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
function Sl(e) {
  try {
    if (e !== null && typeof e == "object" && hi in e) return e[hi];
  } catch {
  }
  return e;
}
function ed(e, t) {
  return Object.is(Sl(e), Sl(t));
}
var _u, Fv, td = qf, rd = qf;
function $v() {
  if (_u === void 0) {
    _u = window, Fv = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    td = Ur(t, "firstChild").get, rd = Ur(t, "nextSibling").get, dl(e) && (e[pl] = void 0, e[Uf] = null, e[vl] = void 0, e.__e = void 0), dl(r) && (r[ml] = void 0);
  }
}
function jv(e) {
  return oe ? oe.createText(e) : document.createTextNode(e);
}
function Zs() {
  return oe ? oe.createText("") : document.createTextNode("");
}
function wi() {
  return oe ? oe.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Gt(e) {
  return oe ? oe.getFirstChild(e) : td.call(e);
}
// @__NO_SIDE_EFFECTS__
function en(e) {
  return oe ? oe.getNextSibling(e) : rd.call(e);
}
function x(e, t) {
  if (!Me) return /* @__PURE__ */ Gt(e);
  var r = /* @__PURE__ */ Gt(Ce);
  if (r === null) r = vr(Ce, Zs());
  else if (t && Cr(r) !== 3) {
    var n = Zs();
    return Kn(r, n), Ht(n), n;
  }
  return t && ga(r), Ht(r), r;
}
function Nt(e, t = !1) {
  if (!Me) {
    var r = /* @__PURE__ */ Gt(e);
    return Bv(r) && yi(r) === "" ? /* @__PURE__ */ en(r) : r;
  }
  if (t) {
    if (Cr(Ce) !== 3) {
      var n = Zs();
      return Ce && Kn(Ce, n), Ht(n), n;
    }
    ga(Ce);
  }
  return Ce;
}
function F(e, t = !1) {
  if (!Me) return /* @__PURE__ */ Gt(e);
  var r = x(e, t);
  return S(e), r;
}
function w(e, t = 1, r = !1) {
  let n = Me ? Ce : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ en(n);
  if (!Me) return n;
  if (r) {
    if (Cr(n) !== 3) {
      var s = Zs();
      return n === null ? i && Uv(i, s) : Kn(n, s), Ht(s), s;
    }
    ga(n);
  }
  return Ht(n), n;
}
function uc(e) {
  if (oe) {
    for (var t = oe.getFirstChild(e); t !== null; ) {
      var r = oe.getNextSibling(t);
      oe.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function nd() {
  return Ln === null ? !1 : (De.f & jf) !== 0;
}
function id(e, t, r) {
  return oe ? oe.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function Bn() {
  return oe ? oe.createFragment() : document.createDocumentFragment();
}
function Hv(e = "") {
  return oe ? oe.createComment(e) : document.createComment(e);
}
function fc(e, t, r = "") {
  if (oe) {
    oe.setAttribute(e, t, r);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function ga(e) {
  if (oe || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Cr(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Bv(e) {
  return oe ? !!e && Cr(e) === 8 : e instanceof Comment;
}
function Cr(e) {
  if (e != null) {
    if (oe) {
      const t = oe.getNodeType(e);
      return qp[t];
    }
    return e.nodeType;
  }
}
function dc(e) {
  return oe ? "" : e.nodeName;
}
function hc(e) {
  return oe ? oe.getLastChild(e) : e.lastChild;
}
function sd(e) {
  return oe ? oe.getParent(e) : e.parentNode;
}
function vr(e, t) {
  return oe ? (oe.insert(e, t, null), t) : e.appendChild(t);
}
function Kn(e, t) {
  if (oe) {
    var r = oe.getParent(e);
    oe.insert(r, t, e);
    return;
  }
  e.before(t);
}
function Uv(e, t) {
  if (oe) {
    var r = oe.getParent(e), n = oe.getNextSibling(e);
    oe.insert(r, t, n);
    return;
  }
  e.after(t);
}
function pc(e) {
  if (oe) {
    oe.remove(e);
    return;
  }
  e.remove();
}
function Wv(e, t) {
  return oe ? (oe.remove(t), t) : e.removeChild(t);
}
function Zv(e, t) {
  if (oe) {
    oe.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function yi(e) {
  return oe ? oe.getText(e) : e.nodeValue;
}
function vc(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function qv(e, t) {
  if (oe) {
    vc(oe, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function Gv(e, t) {
  if (oe) {
    vc(oe, e, "checked", t);
    return;
  }
  e.checked = t;
}
function wa(e, t) {
  return oe ? oe.getAttribute(e, t) : e.getAttribute(t);
}
function Ri(e, t) {
  if (oe) {
    oe.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function xl(e, t) {
  return oe ? oe.hasAttribute(e, t) : e.hasAttribute(t);
}
function Vv(e, t) {
  oe && ic({ operation: "innerHTML" }), e.innerHTML = t;
}
function od(e, t) {
  return oe && ic({ operation: "importNode" }), document.importNode(e, t);
}
function ad(e, t, r, n) {
  if (oe) {
    oe.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function Kv(e, t, r, n) {
  if (oe) {
    oe.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function Jv(e, t) {
  return oe && ic({ operation: "dispatchEvent" }), e.dispatchEvent(t);
}
function Yv(e, t, r, n) {
  e.style.setProperty(t, r, n);
}
function Xv(e, t) {
  e.style.removeProperty(t);
}
function Qv(e, t) {
  if (oe) {
    oe.setAttribute(e, "style", t);
    return;
  }
  e.style.cssText = t;
}
function em(e, t, r) {
  e.classList.toggle(t, r);
}
function tm(e) {
  var t = De;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Wr(e, t);
}
function Wr(e, t) {
  if (e === Hn) throw e;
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
function rm(e) {
  De === null && (je === null && ev({ rune: e }), Qp()), Dr && Xp({ rune: e });
}
function nm(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function tn(e, t) {
  var r = De;
  r !== null && (r.f & 8192) !== 0 && (e |= Ql);
  var n = {
    ctx: Dt,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | pr | 512,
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
    r: oe
  }, i = n;
  if ((e & 4) !== 0)
    Os !== null ? Os.push(n) : gn.ensure().schedule(n, pr);
  else if (t !== null) {
    try {
      Vs(n);
    } catch (o) {
      throw Bt(n), o;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= ha));
  }
  if (i !== null && (i.parent = r, r !== null && nm(i, r), je !== null && (je.f & 2) !== 0 && (e & 64) === 0)) {
    var s = je;
    (s.effects ??= []).push(i);
  }
  return n;
}
function im() {
  return je !== null && !Vr;
}
function mc(e) {
  const t = tn(0, null);
  return It(t, 0), t.teardown = e, t;
}
function Yt(e) {
  rm("$effect");
  var t = De.f;
  if (!je && (t & 32) !== 0 && Dt !== null && !Dt.i) {
    var r = Dt;
    (r.e ??= []).push(e);
  } else return ld(e);
}
function ld(e) {
  return tn(4, e);
}
var sm = !1;
function om(e) {
  gn.ensure();
  const t = tn(64 | Zi, e);
  return () => {
    Bt(t);
  };
}
function am(e) {
  gn.ensure();
  const t = tn(64 | Zi, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? Fi(t, () => {
      Bt(t), n(void 0);
    }) : (Bt(t), n(void 0));
  });
}
function lm(e) {
  return tn(4, e);
}
function cm(e) {
  return tn(ec | Zi, e);
}
function gc(e, t = 0) {
  return tn(t, e);
}
function Y(e, t = [], r = [], n = []) {
  hv(n, t, r, (i) => {
    tn(0, () => {
      e(...i.map(l));
    });
  });
}
function ro(e, t = 0) {
  var r = tn(16 | t, e);
  return r;
}
function sr(e) {
  return tn(32 | Zi, e);
}
function cd(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = Dr, n = ba, i = Et, s = je;
    yu(!0), mr(null);
    try {
      t.call(null);
    } catch (o) {
      Wr(o, e.parent);
    } finally {
      yu(r, n), _l(i), mr(s);
    }
  }
}
function wc(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    xc(n);
    var i = n.next;
    (n.f & 64) !== 0 ? (r !== null && _a(n), ud(n)) : Bt(n, t), n = i;
  }
}
function um(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 64) !== 0 ? (_a(t), ud(t)) : (t.f & 32) === 0 && Bt(t), t = r;
  }
}
function ud(e) {
  e.parent = e.prev = e.next = null, xv(e);
}
function Bt(e, t = !0) {
  var r = !1, n = null;
  t && e.nodes !== null && e.nodes.end !== null && (fm(e.nodes.start, e.nodes.end), r = !0), e.f |= hl, wc(e, t && !r), Ac(e);
  var i = e.nodes && e.nodes.t;
  if (i !== null) for (const o of i) o.stop();
  cd(e), e.f ^= hl, e.f |= $f;
  var s = e.parent;
  s !== null && s.first !== null && _a(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function fm(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ en(e);
    pc(e), e = r;
  }
}
function _a(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function Fi(e, t, r = !0) {
  var n = [];
  e.f |= 256, fd(e, n, !0);
  var i = () => {
    r && Bt(e), t && t();
  }, s = n.length;
  if (s > 0) {
    var o = Et, a = () => {
      if (!--s) {
        var u = Et;
        try {
          o && (o.derived_cache?.clear(), _l(o)), i();
        } finally {
          o && _l(u);
        }
      }
    };
    for (var c of n) c.out(a);
  } else i();
}
function fd(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= Ql;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const a of n) (a.is_global || r) && t.push(a);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 268435520) === 0) {
        var o = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        fd(i, t, o ? r : !1);
      }
      i = s;
    }
  }
}
function Rn(e) {
  if ((e.f & 8448) !== 0) {
    var t = (e.f & mn) === 0;
    t && (e.f &= -257), dd(e, !0, t);
  }
}
function dd(e, t, r) {
  e.f &= ~Ql;
  var n = !1;
  ((e.f & 6144) !== 0 || n) && gn.ensure().schedule(e, nr);
  for (var i = e.first; i !== null; ) {
    var s = i.next, o = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
    (i.f & 268435776) === 0 && dd(i, o ? t : !1, r), i = s;
  }
  var a = e.nodes && e.nodes.t;
  if (r && a !== null)
    for (const c of a) (c.is_global || t) && c.in();
}
function _c(e, t) {
  if (e.nodes)
    for (var r = null, n = e.nodes.start, i = e.nodes.end; n !== null; ) {
      var s = n === i ? null : /* @__PURE__ */ en(n);
      vr(t, n), n = s;
    }
}
var dm = null;
function hm(e) {
  Me && /* @__PURE__ */ Gt(e) !== null && uc(e);
}
var bu = !1;
function hd() {
  bu || (bu = !0, ad(document, "reset", (e) => {
    if (!(e.target instanceof HTMLFormElement)) return;
    const t = e.target;
    Promise.resolve().then(function r() {
      if (e.eventPhase !== Event.NONE) {
        setTimeout(r);
        return;
      }
      if (!e.defaultPrevented) {
        var n = Reflect.get(HTMLFormElement.prototype, "elements", t);
        for (const i of n) i[Is]?.();
      }
    });
  }, { capture: !0 }));
}
function Vo(e) {
  var t = je, r = De;
  mr(null), Yr(null);
  try {
    return e();
  } finally {
    mr(t), Yr(r);
  }
}
function pm(e, t, r, n = r) {
  e.addEventListener(t, () => Vo(r));
  const i = e[Is];
  i ? e[Is] = () => {
    i(), n(!0);
  } : e[Is] = () => n(!0), hd();
}
function pd(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || Sl(r) === t) : e.includes(t);
}
var Dr = !1, ba = 0;
function yu(e, t = qs) {
  Dr = e, ba = t;
}
var vd = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, je = null, zo = null, Vr = !1;
function mr(e) {
  je = e;
}
var De = null;
function Yr(e) {
  De = e;
}
var Kr = null;
function md(e) {
  je !== null && ((je.f & 2097152) !== 0 || (je.f & 2) !== 0) && (Kr ??= /* @__PURE__ */ new Set()).add(e);
}
var xt = null, Ns = null, Hr = null;
function vm(e) {
  zo !== null && (Hr ??= []).push(e);
}
var qs = 1, gd = [], dr = 1, Ci = 1;
function bc() {
  return Ci - dr - (xt === null ? 0 : xt.length);
}
var mm = 0, pi = 0;
function ku(e) {
  pi = e;
}
var Fn = 0, $n = null, Ko = 0, Al = 0;
function ya() {
  (Fn !== 0 || Ze !== null) && ($n?.clear(), Al++, Ko = lc());
}
function gm() {
  Fn = 0, $n = null;
}
function wm(e) {
  if ($n !== null) {
    var t = $n.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function ka(e = !1) {
  return e || ya(), ++qs;
}
function wd(e) {
  return Ze === null ? (Uo(e), e.wv) : (e.f & 2) !== 0 ? Wo(e).wv : (Ze.get(e) ?? e).wv;
}
function Gs(e, t, r = null) {
  if (e !== null) {
    Fn !== 0 && Ze !== null && (Fn += t.length, Fn > 1e5 && ($n ??= /* @__PURE__ */ new Map()));
    for (var n = 0; n < t.length; n++) {
      var i = wd(e[n]);
      if (Un(r)) return !0;
      if (i !== t[n]) return !1;
    }
  }
  return !0;
}
function yc(e, t, r = null, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    if (Un(r)) return !1;
    var s = e[i];
    if ((s.f & 2) === 0) {
      if (wd(s) > t) return !0;
      continue;
    }
    var o = s;
    if (Ze === null ? Uo(s) : o = Wo(s), Un(r)) return !1;
    if (o.wv > t) {
      if (o === s ? (s.f & 67108864) !== 0 : !("dv" in o)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(o)) continue;
      if (yc(o.deps, t, r, n)) return !0;
      n.add(o);
    }
  }
  return !1;
}
function _d(e) {
  return (e.f & 4194320) !== 0 && Tt?.get_record(e) || e;
}
function kc(e) {
  var t = (e.f & 2) !== 0 ? e.parent : e;
  return Un(t) ? null : t;
}
function Un(e) {
  return e !== null && (e.f & 16384) !== 0;
}
function Sa(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67110912) === 2048) return !0;
  var r = kc(e);
  if ((t & 67108864) !== 0) {
    if (yc(e.deps, e.wv, r)) return !0;
  } else {
    var n = _d(e), i = n.deps, s = n.dv;
    if (s === null) return !0;
    if (Fn !== 0 && (t & 514) === 2 && Ze === null) {
      var o = e, a = Ko;
      if (o.mv === a) return !1;
      if (!Gs(i, s, r)) return !0;
      a === Ko && !Un(r) && (o.mv = a);
    } else if (!Gs(i, s, r)) return !0;
  }
  return Un(r) || (t & 512) !== 0 && It(e, 0), !1;
}
function bd(e, t, r, n = pr) {
  var i = e.reactions;
  if (i !== null && !(Kr !== null && Kr.has(e)))
    for (var s = 0; s < i.length; s++) {
      var o = i[s];
      if ((o.f & 2) !== 0) {
        var a = o;
        if (a.mv === r) continue;
        a.mv = r, bd(a, t, r, nr);
      } else t === o && gn.ensure().schedule(t, n);
    }
}
var Vt = null, Pr = !1;
function Wn(e) {
  Pr && e && Vo(() => e.abort(gl));
}
function Jo(e, t, r = !1) {
  if (!(!Pr || !t?.ac)) {
    for (var n = $t; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === Tt || Sc(ze, n)))) return;
    Wn(t.ac), t.ac = null;
  }
}
function _m(e, t) {
  var r = ze, n = (t & 2) !== 0;
  if (!(n && Dr && !ma)) {
    var i = r === null || !r.is_fork;
    Jo(e, Tt?.records?.get(e), !0), (n ? Ze === null || i && bm(e) : i) && Wn(e.ac);
    for (var s = $t; s !== null; s = s.next) Sc(r, s) && Jo(e, s.records?.get(e), !0);
  }
}
function yd(e) {
  Wn(e.ac), e.ac = Vt;
}
function bm({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function Sc(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (Ze === null || t.previous.size === 0 || e.folded.includes(t));
}
function xc(e) {
  if (!Pr || (e.f & 134217728) === 0) return !1;
  e.f ^= Up, Wn(e.ac), e.ac = null;
  for (var t = $t; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (Wn(r.ac), r.ac = null);
  }
  return !0;
}
function ym(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : Tt !== null && Tt === ze;
}
function kd(e) {
  const t = ze;
  var r = xt, n = dr, i = Ns, s = Hr, o = je, a = zo, c = Kr, u = Dt, f = Vr, d = pi, p = e.f, v = e.deps;
  dr = Ci, xt = null, Ns = null, Hr = null, je = (p & 96) === 0 ? e : null, Kr = null, zo = e, Li(e.ctx), Vr = !1, pi = ++mm;
  var h = Vt;
  Vt = null, Pr && (p & 134217728) !== 0 && _m(e, p);
  try {
    e.f |= fu;
    var g = (0, e.fn)();
    if (e.f |= jf, xu(e, p, g, !1), Hr !== null && qi() && !Vr && Ci > dr && (e.f & 6146) === 0)
      for (var m = lc(), y = 0; y < Hr.length; y++) bd(Hr[y], e, m);
    return Hr !== null && o !== null && o === a && o !== e && (s === null ? s = Hr : s.push(...Hr)), g;
  } catch (I) {
    var A = I;
    try {
      if (Yf && (p & 2) !== 0) throw I;
      A = tm(I);
    } finally {
      xu(e, p, A, A === I);
    }
    return A;
  } finally {
    var b = Vt?.signal;
    Pr && t !== null && b !== void 0 && b.addEventListener("abort", () => {
      if (ze !== null) {
        const I = ur(t);
        I !== ze && I.linked && !I.is_fork && (ze.merge_requests ??= /* @__PURE__ */ new Set()).add(I);
      }
    }), xt !== null && Su(xt, xt.length), v !== null && Su(v, bc()), e.f ^= fu, Ci = dr, dr = n, xt = r, Ns = i, Hr = s, je = o, zo = a, Kr = c, Li(u), Vr = f, pi = d, Vt = h;
  }
}
function Su(e, t) {
  if (dr === 1) for (let r = 0; r < t; r++) e[r].rv = 0;
  else for (let r = t - 1; r >= 0; r--) e[r].rv = gd.pop();
}
function xu(e, t, r, n) {
  var i = e.deps, s = Ci - dr, o = e.dv;
  if ((e.f & 16384) !== 0) {
    Wn(Vt);
    return;
  }
  if (Pr && Vt !== null && (e.f & 134217728) === 0 && (Wn(Vt), Vt = null), (t & 2) !== 0 && Dr && !ma) {
    Em(i, s, t, r, n);
    return;
  }
  if ((t & 2) !== 0 && Ze === null && $t !== null && $t.next !== null && xd(e, t), xt === null && Ze === null && o !== null && s === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var a = 0; a < s; a++) o[a] = i[a].wv;
    o.length !== s && (o.length = s), (t & 2) !== 0 && Sd(e, r, n), Pr && (e.ac || Vt) && yd(e);
    return;
  }
  km(e, t, s, r, n);
}
function Sd(e, t, r) {
  if (Yf && r) {
    e.dv = null, It(e, pr);
    return;
  }
  var n = e.f & ~jn;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = ka(!0), n = r ? n | _n : n & ~_n), e.f = n, to(e);
}
function km(e, t, r, n, i) {
  var s = ym(t), o = e.deps, a = o, c = bc();
  (xt !== null || c !== o?.length) && (a = c === 0 ? xt : o.slice(0, c).concat(xt ?? []));
  var u = (!s && Ze === null ? e.dv : Ns) ?? [];
  if (Ze === null) for (var f = 0; f < r; f++) u[f] = a[f].wv;
  else for (f = 0; f < r; f++) {
    var d = a[f];
    (d.f & 2) === 0 ? u[f] = (Ze.get(d) ?? d).wv : u[f] ??= -1;
  }
  if (Ze !== null && (t & 2) !== 0) {
    var p = e, v = Ze.get(p);
    for (s = v !== void 0 && v.wv !== p.wv, f = 0; !s && f < r; f++)
      d = a[f], s = u[f] !== d.wv || (d.f & 6144) !== 0;
    s || xd(p, t);
  }
  u.length !== r && (u.length = r);
  var h = s || Ed(e), g = im() && (e.f & 512) !== 0, m = e.edges;
  if (s && m !== null) {
    if (xt !== null) {
      e.edges = m = m.slice();
      for (d of xt) Wi.call(m, d) || (m.push(d), g && (d.reactions ??= []).push(e));
    }
  } else if (!h && m === o) {
    if (m !== null) for (f = c; f < m.length; f++) Yo(e, m[f]);
    if (g && xt !== null) for (d of xt) (d.reactions ??= []).push(e);
    e.edges = a;
  } else {
    var y = new Set(a);
    if (h) for (var A = $t; A !== null; A = A.next) for (d of A.records?.get(e)?.deps ?? []) y.add(d);
    var b = h ? Array.from(y) : a;
    for (d of m ?? []) y.delete(d) || Yo(e, d);
    if (g) for (d of y) (d.reactions ??= []).push(e);
    e.edges = b;
  }
  if (s) {
    var I = Tt;
    (I.records ??= /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: a,
      dv: u,
      v: n,
      e: i,
      wv: Sm(e, I, n, i),
      ac: Vt
    } : {
      deps: a,
      dv: u,
      ac: Vt
    });
  } else
    e.deps = a, e.dv = u, Pr && (e.ac || Vt) && yd(e), (t & 2) !== 0 && (Sd(e, n, i), Tt?.records?.delete(e));
}
function xd(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = Pr ? e.ac : null, s = i !== null && ze !== null && ze.is_fork && !i.signal.aborted, o = $t; o !== null; o = o.next) o !== Tt && !o.records?.has(e) && (i === null || s || Sc(ze, o)) && (n ??= {
      deps: e.deps,
      dv: r.slice(),
      v: e.v,
      wv: e.wv,
      e: (t & _n) !== 0
    }, (o.records ??= /* @__PURE__ */ new Map()).set(e, n));
    s && n !== void 0 && (n.ac = i, e.ac = null);
  }
}
function Sm(e, t, r, n) {
  return e.wv;
  if (!n) {
    var i;
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
}
function Ad(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | _n : r.f & ~_n) & ~jn, to(r);
  }
  Pr && Wn(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function Ed(e) {
  for (var t = $t; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function xm(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || Ed(e))) {
    for (var n of t) (r === null || !Wi.call(r, n)) && Yo(e, n);
    e.edges = r;
  }
}
function Td(e, t) {
  var r = e.reactions ??= [];
  Wi.call(r, t) || r.push(t);
}
function Yo(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Lp.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (xt === null || !Wi.call(xt, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, Dn?.delete(s)), s.v !== Ot && to(s), Pr && xc(s)) {
      ya(), It(s, pr), s.dv = null;
      for (var o = $t; o !== null; o = o.next) o.records?.delete(s);
      Dn?.delete(s);
    }
    bv(s), Ac(s);
  }
}
function Ac(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) Yo(e, t[r]);
}
function Vs(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    It(e, 0);
    var r = De;
    De = e;
    var n = null;
    if (0)
      var i, s;
    try {
      if ((t & 16777232) !== 0 ? um(e) : wc(e), cd(e), (e.f & 16384) !== 0) return;
      var o = kd(e);
      if (e.teardown = typeof o == "function" ? o : null, (t & 96) === 0 && (e.wv = qs), 0)
        for (var a of e.edges) ;
    } finally {
      De = r;
    }
  }
}
async function tr() {
  await Promise.resolve(), cc();
}
function l(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  dm?.add(e);
  var i = null, s = !1;
  if (je !== null && !Vr && !(De !== null && (De.f & 16384) !== 0) && (Kr === null || !Kr.has(e))) {
    n = r && (e.f & 512) === 0 && (je.f & 512) !== 0;
    var o = je.deps;
    if ((je.f & 2097152) !== 0)
      e.rv < dr && (dr !== 1 && gd.push(e.rv), e.rv = Ci++, xt !== null ? xt.push(e) : (o === null || o[e.rv - dr] !== e) && (xt = [e])), s = !0;
    else {
      i = je;
      var a = je.edges;
      (a === null || !Wi.call(a, e)) && (je.edges = a === null ? [e] : [...a, e]), Td(e, je);
    }
  }
  if (0) {
    if (!Vr && Tt === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (je === null || (je.f & 2097152) === 0) && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var c;
    if (0 && !e.trace) {
      if (c)
        var u, f;
    }
  }
  if (Dr && !ma) {
    var d = Md(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var p;
  if (r) {
    var v = e, h = (t & 32768) === 0 && v.edges === null;
    if (n && (v.f |= 512), (t & 512) === 0 && !h) {
      var g = Fn === 0;
      g && (Fn = 1, Ko = lc());
      try {
        Ze === null ? Uo(v) : p = Wo(v);
      } finally {
        g && gm(), n && (Kf(v), Id(v));
      }
    } else Ze === null ? Uo(v) : p = Wo(v);
    if (p !== void 0 && s) {
      var m = e.rv - dr, y = Ns ??= new Array(m + 1), A = y[m];
      A === void 0 ? y[m] = p.wv : A !== p.wv && (y[m] = -1);
    }
  } else Ze !== null && (p = Ze.get(e));
  if (i !== null && Am(i, e, p === void 0 ? e.wv : p.wv), p !== void 0 && p !== e) {
    if (p.e) throw p.v;
    return p.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Am(e, t, r) {
  var n = _d(e), i = n.deps;
  n.dv !== null && (i === null || !Wi.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function Id(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Td(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Kf(t), Id(t));
}
function Em(e, t, r, n, i) {
  for (var s = 0, o = bc(), a = 0; a < t; a++) {
    var c = a < o ? e[a] : xt[a - o];
    s = Math.max(s, Od(c));
  }
  vd = {
    v: n,
    wv: s,
    e: i,
    assigned: (r & jn) !== 0
  };
}
function Md(e) {
  var t = e.wv > ba ? void 0 : Et?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (Et ?? Zo()).derived_cache ??= /* @__PURE__ */ new Map(), i = n.get(r);
  if (i !== void 0) return i;
  var s = t ?? Ze?.get(r), o = s === void 0 ? (r.f & jn) !== 0 : s.assigned, a = s === void 0 && !o ? r.dv : null, c = r.deps ?? [], u = o || a !== null, f = a?.length ?? c.length;
  s ??= {
    v: r.v,
    wv: r.wv,
    e: (r.f & _n) !== 0,
    assigned: (r.f & jn) !== 0
  };
  for (var d = 0; u && d < f; d++) {
    var p = Od(c[d]);
    u = a === null ? p <= s.wv : p === a[d];
  }
  return u ? i = s : (va(r), i = vd, s.wv < i.wv && !s.e && !i.e && r.equals.call(s, i.v) && (i.wv = s.wv)), n.set(r, i), i;
}
function Od(e) {
  return (Md(e) ?? Ze?.get(e) ?? e).wv;
}
function ki(e) {
  var t = Vr;
  try {
    return Vr = !0, e();
  } finally {
    Vr = t;
  }
}
var Tm = [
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
], gA = [
  ...Tm,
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
], Im = ["touchstart", "touchmove"];
function Mm(e) {
  return Im.includes(e);
}
var Om = [
  "$state",
  "$state.raw",
  "$state.deep",
  "$derived",
  "$derived.deep",
  "$derived.by"
], wA = [
  ...Om,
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
], Ss = /* @__PURE__ */ Symbol("events"), No = /* @__PURE__ */ Symbol("propagation stopped at"), Pd = /* @__PURE__ */ new Set(), El = /* @__PURE__ */ new Set();
function Co(e) {
  if (!Me) return;
  Ri(e, "onload"), Ri(e, "onerror");
  const t = e.__e;
  t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
    e.isConnected && Jv(e, t);
  }));
}
function Pm(e, t, r, n = {}) {
  var i = oe != null;
  function s(...o) {
    if (i) return Vo(() => r?.apply(this, o));
    var a = o[0];
    if (n.capture || Tl.call(t, a), n.capture || a[No] !== t) return Vo(() => r?.call(this, a));
  }
  return ad(t, e, s, n), s;
}
function Jt(e, t, r, n, i) {
  var s = {
    capture: n,
    passive: i
  }, o = Pm(e, t, r, s);
  oe == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && mc(() => {
    Kv(t, e, o, s);
  });
}
function C(e, t, r) {
  (t[Ss] ??= {})[e] = r;
}
function Lt(e) {
  for (var t = 0; t < e.length; t++) Pd.add(e[t]);
  for (var r of El) r(e);
}
var bo = /* @__PURE__ */ new Map();
function zm(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if (!t.has(s)) {
        t.add(s);
        var o = Mm(s);
        for (const u of [e, document]) {
          var a = bo.get(u);
          a === void 0 && (a = /* @__PURE__ */ new Map(), bo.set(u, a));
          var c = a.get(s);
          c === void 0 ? (u.addEventListener(s, Tl, { passive: o }), a.set(s, 1)) : a.set(s, c + 1);
        }
      }
    }
  };
  return r(da(Pd)), El.add(r), () => {
    for (var n of t) for (const o of [e, document]) {
      var i = bo.get(o), s = i.get(n);
      --s == 0 ? (o.removeEventListener(n, Tl), i.delete(n), i.size === 0 && bo.delete(o)) : i.set(n, s);
    }
    El.delete(r);
  };
}
var Ua = null, Wa = !1;
function Tl(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[No] === t)) {
    r || delete e[No];
    var n = t.ownerDocument, i = e.type, s = e.composedPath?.() || [], o = s[0] || e.target;
    Ua = e, Wa || (Wa = !0, setTimeout(() => {
      Wa = !1, Ua = null;
    }));
    var a = 0, c = Ua === e && e[Ss];
    if (c) {
      var u = s.indexOf(c);
      if (u !== -1 && (t === document || t === window)) {
        e[Ss] = t;
        return;
      }
      var f = s.indexOf(t);
      if (f === -1) return;
      u <= f && (a = u);
    }
    if (o = s[a] || e.target, o !== t) {
      Xl(e, "currentTarget", {
        configurable: !0,
        get() {
          return o || n;
        }
      });
      var d = je, p = De;
      mr(null), Yr(null);
      try {
        for (var v, h = []; o !== null && o !== t; ) {
          try {
            var g = o[Ss]?.[i];
            g != null && (!o.disabled || e.target === o) && g.call(o, e);
          } catch (m) {
            v ? h.push(m) : v = m;
          }
          if (e.cancelBubble) {
            r || (e[No] = t);
            break;
          }
          a++, o = a < s.length ? s[a] : null;
        }
        if (v) {
          for (let m of h) queueMicrotask(() => {
            throw m;
          });
          throw v;
        }
      } finally {
        o = null, e[Ss] = t, delete e.currentTarget, mr(d), Yr(p);
      }
    }
  }
}
var Nm = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Cm(e) {
  return Nm?.createHTML(e) ?? e;
}
function zd(e) {
  var t = id("template");
  return Vv(t, Cm(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Or(e, t) {
  var r = De;
  r.nodes === null && (r.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function q(e, t) {
  var r = (t & 1) !== 0, n, i = !e.startsWith("<!>");
  return () => {
    if (Me)
      return Or(Ce, null), Ce;
    n === void 0 && (n = zd(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ Gt(n)));
    var s = od(n, !0);
    return r ? Or(/* @__PURE__ */ Gt(s), hc(s)) : Or(s, s), s;
  };
}
// @__NO_SIDE_EFFECTS__
function Dm(e, t, r = "svg") {
  var n = !e.startsWith("<!>"), i = (t & 1) !== 0, s = `<${r}>${n ? e : "<!>" + e}</${r}>`, o;
  return () => {
    if (Me)
      return Or(Ce, null), Ce;
    if (!o) {
      var a = zd(s), c = /* @__PURE__ */ Gt(a);
      if (i)
        for (o = Bn(); /* @__PURE__ */ Gt(c); ) vr(o, /* @__PURE__ */ Gt(c));
      else o = /* @__PURE__ */ Gt(c);
    }
    var u = od(o, !0);
    return i ? Or(/* @__PURE__ */ Gt(u), hc(u)) : Or(u, u), u;
  };
}
// @__NO_SIDE_EFFECTS__
function Ve(e, t) {
  return /* @__PURE__ */ Dm(e, t, "svg");
}
function Tr(e = "") {
  if (!Me) {
    var t = jv(e + "");
    return Or(t, t), t;
  }
  var r = Ce;
  return Cr(r) !== 3 ? (Kn(r, r = Zs()), Ht(r)) : ga(r), Or(r, r), r;
}
function Jr() {
  if (Me)
    return Or(Ce, null), Ce;
  var e = Bn(), t = Hv(""), r = wi();
  return vr(e, t), vr(e, r), Or(t, r), e;
}
function O(e, t) {
  if (Me) {
    var r = De;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = Ce), eo();
    return;
  }
  e !== null && Kn(e, t);
}
var Lm = ha | Zi, Au = !1, Rm = class {
  parent;
  is_pending = !1;
  transform_error;
  #t;
  #r = Me ? Ce : null;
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
      var s = De;
      s.b = this, s.f |= 128, r(i);
    }, this.parent = De.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), this.#i = ro(() => {
      if (Me) {
        const i = rc(this.#r);
        eo();
        const s = !1;
        if (i.startsWith("[?")) {
          const o = JSON.parse(i.slice(2));
          this.#d(o);
        } else s ? this.#_() : this.#w();
      } else this.#m();
    }, Lm), Me && (this.#t = Ce);
  }
  #w() {
    var e = Me;
    try {
      this.#s = sr(() => this.#o(this.#t));
    } catch (t) {
      e && Gr(!0), this.error(t);
    }
  }
  #d(e) {
    const t = this.#e.failed, { reset: r, invoke_onerror: n } = this.#v(e);
    pn(n), t && (this.#a = sr(() => {
      t(this.#t, () => e, () => r);
    }));
  }
  #v(e) {
    var t = !1, r = !1;
    const n = () => {
      if (!this.#c()) {
        if (t) {
          Kp();
          return;
        }
        t = !0, r && av(), this.#a !== null && Fi(this.#a, () => {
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
            Wr(s, this.#i && this.#i.parent);
          }
      }
    };
  }
  #c() {
    return (this.#i.f & ($f | hl)) !== 0;
  }
  #_() {
    const e = this.#e.pending;
  }
  #m() {
    try {
      this.local_pending_count = 0, this.#s = sr(() => {
        this.#o(this.#t);
      });
      const r = void 0;
      var e = gn.ensure();
      if (r && !this.is_ready(e)) {
        this.is_pending = !0;
        var t = this.#l = Bn();
        _c(this.#s, t), this.#n = sr(() => r(this.#t)), kv.add(this);
      }
    } catch (r) {
      this.error(r);
    }
  }
  defer_effect(e) {
    this.#f.push(e);
  }
  #p(e) {
    var t = De, r = je, n = Dt;
    Yr(this.#i), mr(this.#i), Li(this.#i.ctx);
    var i = null;
    try {
      return gn.ensure().with_view(e);
    } finally {
      Yr(t), mr(r), Li(n);
    }
  }
  is_ready(e) {
    return e.is_boundary_ready(this.#s);
  }
  reveal() {
    if (this.is_pending = !1, this.#n && Fi(this.#n, () => {
      this.#n = null;
    }), this.#l) {
      var e = null;
      Kn(this.#t, this.#l), this.#l = null;
    }
  }
  queue_effects(e) {
    for (const t of this.#f)
      It(t, pr), e.push(t);
    this.#f.length = 0;
  }
  update_effect_pending(e) {
  }
  error(e) {
    if (e === Hn || !Au || !this.#e.onerror && !this.#e.failed) throw e;
    this.#b(e);
  }
  #b(e) {
    if (!Au) return;
    this.#s && (Bt(this.#s), this.#s = null), this.#n && (Bt(this.#n), this.#n = null), this.#a && (Bt(this.#a), this.#a = null), Me && (Ht(this.#r), $e(), Ht(Bo()));
    let t = this.#e.failed;
    const r = (n) => {
      if (this.#c()) return;
      const { reset: i, invoke_onerror: s } = this.#v(n);
      s(), t && !this.#c() && (this.#a = this.#p(() => {
        try {
          return sr(() => {
            var o = De;
            o.b = this, o.f |= 128, t(this.#t, () => n, () => i);
          });
        } catch (o) {
          return Wr(o, this.#i.parent), null;
        }
      }));
    };
    pn(() => {
      if (!this.#c()) {
        var n;
        try {
          n = this.transform_error(e);
        } catch (i) {
          Wr(i, this.#i && this.#i.parent);
          return;
        }
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(r, (i) => Wr(i, this.#i && this.#i.parent)) : r(n);
      }
    });
  }
}, Eu = !0;
function L(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[ml] ??= yi(e)) && (e[ml] = r, Zv(e, `${r}`));
}
function Ec(e, t) {
  return Nd(e, t);
}
function Fm(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = Me, i = Ce;
  try {
    for (var s = /* @__PURE__ */ Gt(r); s && (Cr(s) !== 8 || yi(s) !== "["); ) s = /* @__PURE__ */ en(s);
    if (!s) throw Hn;
    Gr(!0), Ht(s);
    const o = Nd(e, {
      ...t,
      anchor: s
    });
    return Gr(!1), o;
  } catch (o) {
    if (o instanceof Error && o.message.split(`
`).some((a) => a.startsWith("https://svelte.dev/e/"))) throw o;
    return o !== Hn && console.warn("Failed to hydrate: ", o), t.recover === !1 && rv(), uc(r), Gr(!1), Ec(e, t);
  } finally {
    Gr(n), Ht(i);
  }
}
function Nd(e, t) {
  var r = void 0, n = tc;
  Ho(!1);
  try {
    return $m(e, t);
  } finally {
    Ho(n);
  }
}
function $m(e, { target: t, anchor: r, props: n = {}, events: i, context: s, intro: o = !0, transformError: a, renderer: c }) {
  var u = void 0, f = am(() => {
    var d = r ?? vr(t, wi());
    new Rm(d, { pending: () => {
    } }, (v) => {
      gt({});
      var h = Dt;
      if (s && (h.c = s), i && (n.$$events = i), Me && Or(v, null), Eu = o, u = e(v, n) || sc(), Eu = !0, Me && (De.nodes.end = Ce, Ce === null || Cr(Ce) !== 8 || yi(Ce) !== "]"))
        throw pa(), Hn;
      wt();
    }, a);
    var p = c ? null : zm(t);
    return () => {
      if (p?.(), d !== r) {
        var v = sd(d);
        v && Wv(v, d);
      }
    };
  });
  return Il.set(u, f), u;
}
var Il = /* @__PURE__ */ new WeakMap();
function Cd(e, t) {
  const r = Il.get(e);
  return r ? (Il.delete(e), r(t)) : Promise.resolve();
}
var Dd = class {
  anchor;
  #t = /* @__PURE__ */ new Map();
  #r = /* @__PURE__ */ new Map();
  #e = /* @__PURE__ */ new Map();
  #o = /* @__PURE__ */ new Set();
  #i = !0;
  #s = null;
  #n = null;
  constructor(e, t = !0) {
    this.anchor = e, this.#i = t, this.#s = oe;
  }
  #a(e, t) {
    if (this.#t.has(t)) {
      if (e && t.is_skipped(e)) {
        It(e, pr), this.#l(t);
        return;
      }
      var r = null, n = this.#t.get(t), i = this.#r.get(n);
      if (i)
        Rn(i), this.#o.delete(n);
      else {
        var s = this.#e.get(n);
        s && (this.#r.set(n, s.effect), this.#e.delete(n), pc(hc(s.fragment)), Kn(this.anchor, s.fragment), i = s.effect, i.f &= ~mn, Rn(i));
      }
      this.#l(t);
      for (const [o, a] of this.#r) {
        if (o === n || this.#o.has(o)) continue;
        const c = () => {
          if (Array.from(this.#t.values()).includes(o)) {
            var u = Bn();
            _c(a, u), a.f |= mn, Rn(a), vr(u, wi()), this.#e.set(o, {
              effect: a,
              fragment: u
            });
          } else Bt(a);
          this.#o.delete(o), this.#r.delete(o);
        };
        this.#i || !i ? (this.#o.add(o), Fi(a, c, !1)) : c();
      }
    }
  }
  #l = (e) => {
    for (const r of this.#t.keys()) (r === e || !r.linked) && this.#t.delete(r);
    const t = Array.from(this.#t.values());
    for (const [r, n] of this.#e) t.includes(r) || (Bt(n.effect), this.#e.delete(r));
  };
  ensure(e, t) {
    var r = ze, n = nd();
    if (t && !this.#r.has(e) && !this.#e.has(e))
      if (n) {
        var i = Bn(), s = wi();
        vr(i, s);
        var o = sr(() => t(s));
        o.f |= mn, r.unskip_new_effect(o), this.#e.set(e, {
          effect: o,
          fragment: i
        });
      } else this.#r.set(e, sr(() => t(this.anchor)));
    if (this.#t.set(r, e), Me && (this.anchor = Ce), n) {
      for (const [c, u] of this.#r) c === e ? r.unskip_effect(u) : r.skip_effect(u);
      for (const [c, u] of this.#e) c === e ? r.unskip_effect(u.effect) : r.skip_effect(u.effect);
      this.#n ??= this.#a.bind(this, De), r.oncommit(this.#n), r.ondiscard(this.#l);
    } else if (this.#a(null, r), r !== null && r.has_skipped_branches) {
      var a = this.#r.get(e);
      a !== void 0 && r.unskip_effect(a);
    }
  }
};
function ue(e, t, r = !1) {
  var n;
  Me && (n = Ce, eo());
  var i = new Dd(e);
  function s(o, a) {
    if (Me) {
      var c = rc(n);
      if (o !== parseInt(c.substring(1))) {
        var u = Bo();
        Ht(u), i.anchor = u, Gr(!1), i.ensure(o, a), Gr(!0);
        return;
      }
    }
    i.ensure(o, a);
  }
  ro(() => {
    var o = !1;
    t((a, c = 0) => {
      o = !0, s(c, a);
    }), o || s(-1, null);
  }, r ? ha : 0);
}
var jm = /* @__PURE__ */ Symbol("NaN");
function Hm(e, t, r) {
  Me && eo();
  var n = new Dd(e), i = !qi();
  ro(() => {
    var s = t();
    s !== s && (s = jm), i && s !== null && typeof s == "object" && (s = {}), n.ensure(s, r);
  });
}
function Kt(e) {
  return typeof e == "object" ? Bm(e) : e ?? "";
}
var Xo = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function Bm(e) {
  var t = [], r = /* @__PURE__ */ new Map();
  function n(o) {
    var a = t.length;
    if (t.push(o), !Xo.test(o)) {
      var c = r.get(o);
      c ? c.push(a) : r.set(o, [a]);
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
      } else if (Qs(o)) for (var c = 0; c < o.length; c++) s(o[c]);
      else if (typeof o == "object") for (var u in o) {
        var f = o[u];
        if (f && u) s(u);
        else if (f === !1) for (var d of u.split(Xo)) {
          var p = r.get(d);
          if (p) {
            r.delete(d);
            for (var v of p) v < t.length - 2 ? t[v] = t[v + 1] = "" : (i(), i());
          }
        }
      }
    }
  }
  return s(e), t.join("");
}
function Um(e, t) {
  for (var r = 0; (r = e.indexOf(t, r)) >= 0; ) {
    var n = r + t.length;
    if ((r === 0 || Xo.test(e[r - 1])) && (n === e.length || Xo.test(e[n]))) {
      if (n === e.length) return e.substring(0, r - 1);
      e = e.substring(0, r) + e.substring(n + 1);
    } else r = n;
  }
  return e;
}
function Wm(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r)
    for (var i of Object.keys(r)) r[i] ? n = n ? n + " " + i : i : n.length && (n = Um(n, i));
  return n === "" ? null : n;
}
function Tu(e, t = !1) {
  var r = t ? " !important;" : ";", n = "";
  for (var i of Object.keys(e)) {
    var s = e[i];
    s != null && s !== "" && (n += " " + i + ": " + s + r);
  }
  return n;
}
function Za(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Zm(e, t) {
  if (t) {
    var r = "", n, i;
    if (Array.isArray(t) ? (n = t[0], i = t[1]) : n = t, e) {
      e = String(e).trim();
      var s = !1, o = 0, a = [];
      n && a.push(...Object.keys(n).map(Za)), i && a.push(...Object.keys(i).map(Za));
      var c = 0, u = "", f = null;
      const h = e.length;
      for (var d = 0; d <= h; d++) {
        var p = e[d];
        if (s)
          s === p && (s = !1);
        else if (p === "/" && e[d + 1] === "*") {
          var v = e.indexOf("*/", d + 2);
          if (v === -1) break;
          u += e.slice(c, d), d = v + 1, c = d + 1;
        } else p === '"' || p === "'" ? s = p : p === "(" ? o++ : p === ")" ? o-- : o === 0 && (p === ":" && f === null ? f = Za((u + e.slice(c, d)).trim()) : (p === ";" || d === h) && (f !== null && !a.includes(f) && (u += e.slice(c, d), r += " " + u.trim() + ";"), c = d + 1, u = "", f = null));
      }
    }
    return n && (r += Tu(n)), i && (r += Tu(i, !0)), r = r.trim(), r === "" ? null : r;
  }
  return e == null ? null : String(e);
}
function Qo(e, t) {
  return t;
}
function qm(e, t, r) {
  for (var n = [], i = t.length, s, o = 0; o < i; o++) {
    let f = t[o];
    Fi(f, () => {
      if (s) {
        if (s.pending.delete(f), s.done.add(f), s.pending.size === 0) {
          var d = e.outrogroups;
          Ml(e, da(s.done)), d.delete(s), d.size === 0 && (e.outrogroups = null);
        }
      } else n.push(f);
    }, !1);
  }
  if (n.length === i) {
    var a = r !== null && e.pending.size === 0;
    if (a) {
      var c = r, u = sd(c);
      uc(u), vr(u, c), e.items.clear();
    }
    Ml(e, t, !a);
  } else {
    s = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const f of n) s.pending.delete(f);
    (e.outrogroups ??= /* @__PURE__ */ new Set()).add(s);
  }
}
function Ld(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values()) for (const n of r) t.add(e.items.get(n).e);
  return t;
}
function Ml(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? Ld(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (n?.has(s)) {
      s.f |= mn;
      const o = Bn();
      _c(s, o), Rn(s), s !== e.effect.last && (Er(e, s.prev, s.next), Er(e, e.effect.last, s), Er(e, s, null));
    } else Bt(t[i], r);
  }
}
function Gm(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var Iu = /* @__PURE__ */ new WeakMap(), Mu = {};
function Ou() {
  var e = Iu.get(oe ?? Mu);
  if (e) return e;
  var t = wi();
  if (oe) {
    var r = Bn();
    vr(r, t);
  }
  return Iu.set(oe ?? Mu, t), t;
}
function Je(e, t, r, n, i, s = null) {
  var o = e, a = /* @__PURE__ */ new Map(), c = (t & 4) !== 0, u = oe;
  if (c) {
    var f = e;
    o = Me ? Ht(/* @__PURE__ */ Gt(f)) : vr(f, wi());
  }
  Me && eo();
  var d = null, p = /* @__PURE__ */ oc(() => {
    var b = r();
    return Qs(b) ? b : b == null ? [] : da(b);
  }), v = /* @__PURE__ */ new Map(), h = 0;
  function g(b) {
    if ((A.effect.f & 16384) === 0) {
      var I = null;
      if (A.pending.delete(b), h !== 1) {
        var k = l(p);
        A.fallback = d, Vm(A, k, o, t, n), d !== null && (k.length === 0 ? (d.f & 268435456) === 0 ? Rn(d) : (d.f ^= mn, xs(d, null, o)) : Fi(d, () => {
          d = null;
        })), y();
      }
    }
  }
  function m(b) {
    A.pending.delete(b), (A.effect.f & 16384) === 0 && y();
  }
  function y() {
    for (var b, I = A.effect.last; I !== null; ) {
      var k = I.prev;
      if ((I.f & 32) !== 0 && I !== d) {
        if ((I.f & 268435456) === 0) break;
        b ??= Ld(A), !b.has(I) && !Gm(A, I) && Bt(I);
      }
      I = k;
    }
  }
  var A = {
    effect: ro(() => {
      var b = ++h === 1, I = l(p), k = I.length;
      let E = !1;
      Me && rc(o) === "[!" != (k === 0) && (o = Bo(), Ht(o), Gr(!1), E = !0);
      for (var T = /* @__PURE__ */ new Set(), j = ze, $ = nd() || !1, U = 0; U < k; U += 1) {
        Me && Cr(Ce) === 8 && yi(Ce) === "]" && (o = Ce, E = !0, Gr(!1));
        var Z = I[U], de = n(Z, U);
        if (0)
          var re;
        var D = b ? null : a.get(de);
        D ? (D.v && Ws(D.v, Z), D.i && Ws(D.i, U), $ && j.unskip_effect(D.e)) : (D = Km(a, b ? o : Ou(), Z, de, U, i, t, r), b || (D.e.f |= mn), $ && j.unskip_new_effect(D.e), a.set(de, D)), T.add(de);
      }
      if (k === 0 && s && !d && (b ? d = sr(() => s(o)) : (d = sr(() => s(Ou())), d.f |= mn, $ && j.unskip_new_effect(d))), $ && d !== null && (k === 0 ? j.unskip_effect(d) : j.skip_effect(d)), k > T.size && Yp({
        a: "",
        b: "",
        value: ""
      }), Me && k > 0 && Ht(Bo()), !b || $) {
        if (v.set(j, T), $) {
          if (a.size !== T.size)
            for (const [ne, pe] of a) T.has(ne) || j.skip_effect(pe.e);
          j.oncommit(g), j.ondiscard(m);
        } else if (g(j), j !== null && j.has_skipped_branches) {
          for (const ne of T) {
            var G = a.get(ne);
            G !== void 0 && j.unskip_effect(G.e);
          }
          k === 0 && d !== null && j.unskip_effect(d);
        }
      }
      E && Gr(!0), l(p);
    }),
    flags: t,
    items: a,
    pending: v,
    outrogroups: null,
    fallback: d
  };
  Me && (o = Ce);
}
function _s(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function Vm(e, t, r, n, i) {
  var s = (n & 8) !== 0, o = t.length, a = e.items, c = _s(e.effect.first), u, f = null, d, p = [], v = [], h, g, m, y;
  if (s) for (y = 0; y < o; y += 1)
    h = t[y], g = i(h, y), m = a.get(g).e, (m.f & 268435456) === 0 && (m.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(m));
  for (y = 0; y < o; y += 1) {
    if (h = t[y], g = i(h, y), m = a.get(g).e, e.outrogroups !== null) for (const Z of e.outrogroups)
      Z.pending.delete(m), Z.done.delete(m);
    if ((m.f & 8192) !== 0 && (Rn(m), s && (m.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & 268435456) !== 0)
      if (m.f ^= mn, s && m.nodes?.a?.unfix(), m === c)
        xs(m, null, r), Rn(m);
      else {
        var A = f ? f.next : c;
        m === e.effect.last && (e.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), Er(e, f, m), Er(e, m, A), xs(m, A, r), Rn(m), f = m, p = [], v = [], c = _s(f.next);
        continue;
      }
    if (m !== c) {
      if (u !== void 0 && u.has(m)) {
        if (p.length < v.length) {
          var b = v[0], I;
          f = b.prev;
          var k = p[0], E = p[p.length - 1];
          for (I = 0; I < p.length; I += 1) xs(p[I], b, r);
          for (I = 0; I < v.length; I += 1) u.delete(v[I]);
          Er(e, k.prev, E.next), Er(e, f, k), Er(e, E, b), c = b, f = E, y -= 1, p = [], v = [];
        } else
          u.delete(m), xs(m, c, r), Er(e, m.prev, m.next), Er(e, m, f === null ? e.effect.first : f.next), Er(e, f, m), f = m;
        continue;
      }
      for (p = [], v = []; c !== null && c !== m; )
        (u ??= /* @__PURE__ */ new Set()).add(c), v.push(c), c = _s(c.next);
      if (c === null) continue;
    }
    (m.f & 268435456) === 0 && p.push(m), f = m, c = _s(m.next);
  }
  if (e.outrogroups !== null) {
    for (const Z of e.outrogroups) Z.pending.size === 0 && (Ml(e, da(Z.done)), e.outrogroups?.delete(Z));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var T = [];
    if (u !== void 0)
      for (m of u) (m.f & 8192) === 0 && T.push(m);
    for (; c !== null; )
      (c.f & 268443648) === 0 && c !== e.fallback && T.push(c), c = _s(c.next);
    var j = T.length;
    if (j > 0) {
      var $ = (n & 4) !== 0 && o === 0 ? r : null;
      if (s) {
        for (y = 0; y < j; y += 1) {
          var U = T[y].nodes?.a;
          U?.measure(), U?.capture_size();
        }
        for (y = 0; y < j; y += 1) T[y].nodes?.a?.set_position();
        for (y = 0; y < j; y += 1) T[y].nodes?.a?.set_transform();
      }
      qm(e, T, $);
    }
  }
  s && pn(() => {
    if (d !== void 0)
      for (m of d) m.nodes?.a?.apply();
  });
}
function Km(e, t, r, n, i, s, o, a) {
  var c = (o & 1) !== 0 ? (o & 16) === 0 ? /* @__PURE__ */ Qf(r, !1, !1) : Us(r) : null, u = (o & 2) !== 0 ? Us(i) : null;
  return {
    v: c,
    i: u,
    e: sr(() => (s(t, c ?? r, u ?? i, a), () => {
      e.delete(n);
    }))
  };
}
function xs(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, s = t && (t.f & 268435456) === 0 ? t.nodes.start : r; n !== null; ) {
      var o = /* @__PURE__ */ en(n);
      if (Kn(s, n), n === i) return;
      n = o;
    }
}
function Er(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Ye(e, t, r, n, i, s) {
  var o = e[pl];
  if (Me || o !== r || o === void 0) {
    var a = Wm(r, n, s);
    (!Me || a !== wa(e, "class")) && (a == null ? Ri(e, "class") : t ? e.className = a : fc(e, "class", a)), e[pl] = r;
  } else if (s && i !== s) for (var c in s) {
    var u = !!s[c];
    (i == null || u !== !!i[c]) && em(e, c, u);
  }
  return s;
}
function qa(e, t = {}, r, n) {
  for (var i in r) {
    var s = r[i];
    t[i] !== s && (r[i] == null ? Xv(e, i) : Yv(e, i, s, n));
  }
}
function Zn(e, t, r, n) {
  var i = e[vl];
  if (Me || i !== t) {
    var s = Zm(t, n);
    (!Me || s !== wa(e, "style")) && (s == null ? Ri(e, "style") : Qv(e, s)), e[vl] = t;
  } else n && (Array.isArray(n) ? (qa(e, r?.[0], n[0]), qa(e, r?.[1], n[1], "important")) : qa(e, r, n));
  return n;
}
function Jm(e, t) {
  if (oe) {
    vc(oe, e, "selected", t);
    return;
  }
  t ? xl(e, "selected") || fc(e, "selected", "") : Ri(e, "selected");
}
function Ym(e, t) {
  var r = e.__defaultValue, n = e.multiple, i = n ? r ?? [] : null;
  if (!(n && !Qs(i))) {
    var s = e.selectedIndex, o = t && n ? new Set(e.selectedOptions) : null;
    for (var a of e.options) {
      var c = Ol(a);
      Jm(a, n ? pd(i, c) : ed(c, r));
    }
    if (t)
      if (o !== null) for (a of e.options) {
        var u = o.has(a);
        a.selected !== u && (a.selected = u);
      }
      else e.selectedIndex !== s && (e.selectedIndex = s);
  }
}
function Oi(e, t, r = !1) {
  if (e.multiple) {
    if (t == null) return;
    if (!Qs(t)) return Vp();
    for (var n of e.options) n.selected = pd(t, Ol(n));
    return;
  }
  for (n of e.options) {
    var i = Ol(n);
    if (ed(i, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function bs(e) {
  var t = new MutationObserver((r) => {
    r.every(Xm) || ("__defaultValue" in e && Ym(e, !1), "__value" in e && Oi(e, e.__value));
  });
  t.observe(e, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["value"]
  }), mc(() => {
    t.disconnect();
  });
}
function Ol(e) {
  return "__value" in e ? e.__value : e.value;
}
function Xm(e) {
  if (e.target.closest("selectedcontent") !== null) return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((r) => r.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
var Qm = /* @__PURE__ */ Symbol("is custom element"), eg = /* @__PURE__ */ Symbol("is html"), tg = Zp ? "link" : "LINK";
function ft(e) {
  if (Me) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, xl(e, "value")) {
          var n = e.value;
          ae(e, "value", null), e.value = n;
        }
        if (xl(e, "checked")) {
          var i = e.checked;
          ae(e, "checked", null), e.checked = i;
        }
      }
    };
    e[Is] = r, pn(r), hd();
  }
}
function Do(e, t) {
  var r = Tc(e);
  r.value === (r.value = t ?? void 0) || oe == null && typeof t == "string" && e.value === t || qv(e, t);
}
function Ar(e, t) {
  var r = Tc(e);
  r.checked !== (r.checked = t ?? void 0) && Gv(e, t);
}
function ae(e, t, r, n) {
  var i = Tc(e);
  if (Me && (i[t] = wa(e, t), t === "src" || t === "srcset" || t === "href" && dc(e) === tg)) {
    n || void 0;
    return;
  }
  var s = i[t];
  s !== (i[t] = r) && (r == null ? Ri(e, t) : typeof r != "string" && ng(e).has(t) ? e[t] = r : Me && (typeof r == "number" || typeof r == "boolean") && s === String(r) || fc(e, t, r));
}
function Tc(e) {
  return e[Uf] ??= {
    [Qm]: dc(e).includes("-"),
    [eg]: oe == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var Pu = /* @__PURE__ */ new Map(), rg = /* @__PURE__ */ new Set();
function ng(e) {
  if (oe) return rg;
  var t = wa(e, "is"), r = t || dc(e), n = Pu.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && Pu.set(r, n);
  for (var i, s = e, o = Element.prototype; o !== s; ) {
    i = Rp(s);
    for (var a in i) i[a].set && a !== "innerHTML" && a !== "textContent" && a !== "innerText" && n.add(a);
    s = Rf(s);
  }
  return n;
}
function Xr(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  pm(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = Ga(e) ? Va(s) : s, r(s), ze !== null && n.add(ze), await tr(), s !== (s = t())) {
      var o = e.selectionStart, a = e.selectionEnd, c = e.value.length;
      if (e.value = s ?? "", a !== null) {
        var u = e.value.length;
        o === a && a === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = o, e.selectionEnd = Math.min(a, u));
      }
    }
  }), (Me && e.defaultValue !== e.value || ki(t) == null && e.value) && (r(Ga(e) ? Va(e.value) : e.value), ze !== null && n.add(ze)), gc(() => {
    var i = t();
    e === document.activeElement && n.has(Tt) || Ga(e) && i === Va(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function Ga(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Va(e) {
  return e === "" ? null : +e;
}
function Ka(e, t) {
  return e === t || e?.[hi] === t;
}
function lt(e = sc(), t, r, n) {
  var i = Dt.r, s = De;
  return lm(() => {
    var o, a;
    return gc(() => {
      o = a, a = n?.() || [], ki(() => {
        Ka(r(...a), e) || (t(e, ...a), o && Ka(r(...o), e) && t(null, ...o));
      });
    }), () => {
      let c = s;
      for (; c !== i && c.parent !== null && c.parent.f & 33554432; ) c = c.parent;
      const u = () => {
        a && Ka(r(...a), e) && t(null, ...a);
      }, f = c.teardown;
      c.teardown = () => {
        u(), f?.();
      };
    };
  }), e;
}
var yo = !1;
function ig(e) {
  var t = yo;
  try {
    return yo = !1, [e(), yo];
  } finally {
    yo = t;
  }
}
function bn(e, t, r, n) {
  var i = !0, s = (r & 8) !== 0, o = (r & 16) !== 0, a = n, c = !0, u = void 0, f = () => o && i ? (u ??= /* @__PURE__ */ Bs(n), l(u)) : (c && (c = !1, a = o ? ki(n) : n), a);
  let d;
  if (s) {
    var p = hi in e || Bf in e;
    d = Ur(e, t)?.set ?? (p && t in e ? (b) => e[t] = b : void 0);
  }
  var v, h = !1;
  s ? [v, h] = ig(() => e[t]) : v = e[t], v === void 0 && n !== void 0 && (v = f(), d && (i && nv({ key: t }), d(v)));
  var g;
  if (i ? g = () => {
    var b = e[t];
    return b === void 0 ? f() : (c = !0, b);
  } : g = () => {
    var b = e[t];
    return b !== void 0 && (a = void 0), b === void 0 ? a : b;
  }, i && (r & 4) === 0) return g;
  if (d) {
    var m = e.$$legacy;
    return (function(b, I) {
      return arguments.length > 0 ? ((!i || !I || m || h) && d(I ? g() : b), b) : g();
    });
  }
  var y = ((r & 1) !== 0 ? Bs : oc)(g);
  s && l(y);
  var A = De;
  return (function(b, I) {
    if (arguments.length > 0) {
      const k = I ? l(y) : i && s ? Ue(b) : b;
      return _(y, k), a !== void 0 && (a = k), b;
    }
    return (A.f & 16384) !== 0 ? y.v : l(y);
  });
}
function sg(e) {
  return new og(e);
}
var og = class {
  #t;
  #r;
  constructor(e) {
    var t = /* @__PURE__ */ new Map(), r = (s, o) => {
      var a = /* @__PURE__ */ Qf(o, !1, !1);
      return t.set(s, a), a;
    };
    const n = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(s, o) {
        return l(t.get(o) ?? r(o, Reflect.get(s, o)));
      },
      has(s, o) {
        return o === Bf ? !0 : (l(t.get(o) ?? r(o, Reflect.get(s, o))), Reflect.has(s, o));
      },
      set(s, o, a) {
        return _(t.get(o) ?? r(o, a), a), Reflect.set(s, o, a);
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
    this.#r = e.hydrate ? Fm(e.component, i) : Ec(e.component, i), (!e?.props?.$$host || e.sync === !1) && cc(), this.#t = n.$$events;
    for (const s of Object.keys(this.#r))
      s === "$set" || s === "$destroy" || s === "$on" || Xl(this, s, {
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
      Cd(this.#r);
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
}, ag;
typeof HTMLElement == "function" && (ag = class extends HTMLElement {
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
          const s = id("slot");
          n !== "default" && (s.name = n), O(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = lg(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = Ja(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = sg({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = om(() => {
        gc(() => {
          this.$$r = !0;
          for (const n of cu(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const i = Ja(n, this.$$d[n], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Ja(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return cu(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Ja(e, t, r, n) {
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
function lg(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
function lr(e) {
  Dt === null && nc({ name: "onMount" }), Yt(() => {
    const t = ki(e);
    if (typeof t == "function") return t;
  });
}
function Gi(e) {
  Dt === null && nc({ name: "onDestroy" }), lr(() => () => ki(e));
}
$v();
typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
var cg = /* @__PURE__ */ Symbol("hummingos-desktop-controller");
function ug(e) {
  dv(cg, e);
}
var Ya = "accounts";
function fg() {
  const e = globalThis.crypto;
  return e?.randomUUID ? "acc-" + e.randomUUID() : "acc-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}
function As(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 40);
}
function dg(e) {
  if (!e || typeof e != "object") return null;
  const t = e, r = As(String(t.name || ""));
  return !r || typeof t.id != "string" || !t.id ? null : {
    id: t.id,
    name: r,
    createdAt: Number(t.createdAt) || Date.now(),
    updatedAt: Number(t.updatedAt) || Number(t.createdAt) || Date.now(),
    avatar: typeof t.avatar == "string" && /^data:image\//i.test(t.avatar) ? t.avatar : void 0
  };
}
var hg = class {
  storage;
  accounts = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.accounts = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(Ya);
      this.accounts = e.map(dg).filter((t) => !!t);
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
    const t = As(e).toLowerCase();
    return t && this.accounts.find((r) => r.name.toLowerCase() === t) || null;
  }
  async persist(e) {
    if (!this.storage?.storePut) throw new Error("Account storage is not available.");
    await this.storage.storePut(Ya, e);
    const t = this.accounts.findIndex((r) => r.id === e.id);
    return t >= 0 ? this.accounts[t] = e : this.accounts.push(e), e;
  }
  async create(e) {
    const t = As(e);
    if (!t) throw new Error("Enter a user name first.");
    const r = this.findByName(t);
    if (r) return r;
    const n = Date.now();
    return this.persist({
      id: fg(),
      name: t,
      createdAt: n,
      updatedAt: n
    });
  }
  async ensure(e) {
    const t = As(e);
    if (!t) throw new Error("Enter a user name first.");
    return this.findByName(t) || this.create(t);
  }
  async rename(e, t) {
    const r = this.get(e), n = As(t);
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
    this.storage?.storeDelete && await this.storage.storeDelete(Ya, e), this.accounts = this.accounts.filter((t) => t.id !== e);
  }
};
function pg(e) {
  return new Promise((t, r) => {
    const n = new FileReader();
    n.onload = () => t(String(n.result || "")), n.onerror = () => r(n.error || /* @__PURE__ */ new Error("Could not read the picture.")), n.readAsDataURL(e);
  });
}
async function vg(e) {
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
function Xa(e, t, r) {
  return new Promise((n) => e.toBlob((i) => n(i), t, r));
}
async function mg(e, t = {}) {
  const r = Math.max(32, Math.min(512, Math.round(t.size || 256))), n = t.maxBytes || 12582912;
  if (!e || !e.size) throw new Error("Choose a picture file first.");
  if (e.type && !/^image\//i.test(e.type)) throw new Error("Choose an image file (PNG, JPEG, WebP, GIF or SVG).");
  if (e.size > n) throw new Error(`The picture is larger than ${Math.round(n / 1048576)} MB. Choose a smaller image.`);
  const i = await vg(e);
  try {
    if (!i.width || !i.height) throw new Error("The picture has no visible size.");
    const s = document.createElement("canvas");
    s.width = r, s.height = r;
    const o = s.getContext("2d");
    if (!o) throw new Error("This browser cannot resize pictures.");
    const a = Math.min(i.width, i.height), c = Math.max(0, Math.floor((i.width - a) / 2)), u = Math.max(0, Math.floor((i.height - a) / 2));
    o.imageSmoothingEnabled = !0, o.imageSmoothingQuality = "high", o.drawImage(i.image, c, u, a, a, 0, 0, r, r);
    let f = await Xa(s, "image/webp", 0.86), d = "image/webp";
    if (f || (o.globalCompositeOperation = "destination-over", o.fillStyle = "#ffffff", o.fillRect(0, 0, r, r), f = await Xa(s, "image/jpeg", 0.86), d = "image/jpeg"), !f) throw new Error("The picture could not be saved.");
    if (f.size > 524288 && (f = await Xa(s, d === "image/webp" ? "image/webp" : "image/jpeg", 0.65), !f))
      throw new Error("The picture could not be saved.");
    const p = await pg(f);
    return {
      blob: f,
      dataUrl: p,
      width: r,
      height: r,
      bytes: f.size,
      mime: f.type || d
    };
  } finally {
    i.close();
  }
}
function Cs(e) {
  return (String(e || "").replace(/\s+/g, " ").trim().charAt(0) || "H").toUpperCase();
}
var te = class extends Error {
  code;
  details;
  constructor(e, t, r) {
    super(t), this.name = "HmngError", this.code = e, this.details = r;
  }
};
function gg(e) {
  return !!(e && typeof e == "object" && e.name === "HmngError");
}
function Rd(e) {
  return e instanceof Error ? e.message : String(e);
}
function Pl(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, n]) => t.indexOf(+r) === -1).map(([r, n]) => n);
}
function zu(e, t = "|") {
  return e.map((r) => Ud(r)).join(t);
}
function zl(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
var wg = class {
  constructor(e) {
    this._getter = e, this._value = void 0;
  }
  get value() {
    const e = this._getter;
    return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
  }
};
function Ic(e) {
  return new wg(e);
}
function _g(e) {
  return e == null;
}
function Mc(e) {
  const t = e.startsWith("^") ? 1 : 0, r = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, r);
}
function bg(e, t) {
  const r = e / t, n = Math.round(r), i = 4 * Number.EPSILON * Math.max(Math.abs(r), 1);
  return Math.abs(r - n) < i ? 0 : r - n;
}
function Jn(e, t, r) {
  Object.defineProperty(e, t, {
    value: r,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function Fd(e) {
  const t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function yn(e) {
  return Fd(e._zod.def) ?? e._zod.def.shape;
}
function $d(e, t, r) {
  Object.defineProperty(e, t, {
    get() {
      const n = r();
      return Jn(this, t, n), n;
    },
    enumerable: !0,
    configurable: !0
  });
}
function jd(e, t, r) {
  t in e ? Jn(e, t, r) : e[t] = r;
}
function _i(e, t, r, n) {
  const i = yn(t);
  for (const s of r) {
    const o = Object.getOwnPropertyDescriptor(i, s);
    o.enumerable && (o.get ? $d(e, s, () => {
      const a = t._zod.def.shape[s];
      return n ? n(a, s) : a;
    }) : jd(e, s, n ? n(o.value, s) : o.value));
  }
}
function yg(e, t) {
  for (const r of Reflect.ownKeys(t)) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.enumerable && (n.get ? $d(e, r, () => t[r]) : jd(e, r, n.value));
  }
}
function or(...e) {
  const t = {};
  for (const r of e) {
    const n = Object.getOwnPropertyDescriptors(r);
    Object.assign(t, n);
  }
  return Object.defineProperties({}, t);
}
function kg(e) {
  return JSON.stringify(e);
}
function Sg(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var Hd = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function ea(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
var xg = /* @__PURE__ */ Ic(() => {
  if (zr.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
  try {
    return new Function(""), !0;
  } catch {
    return !1;
  }
});
function $i(e) {
  if (ea(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  const r = t.prototype;
  return !(ea(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
function Bd(e) {
  return $i(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var Ag = /* @__PURE__ */ new Set([
  "string",
  "number",
  "symbol"
]);
function ji(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Yn(e, t, r) {
  const n = new e._zod.constr(t ?? e._zod.def);
  return (!t || r?.parent) && (n._zod.parent = e), n;
}
function ye(e) {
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
function Ud(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function Eg(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var Wd = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, Tg = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function Ig(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const i = {};
  return _i(i, e, xa(e, t)), Yn(e, or(r, {
    shape: i,
    checks: []
  }));
}
function xa(e, t) {
  const r = yn(e), n = [];
  for (const i of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(r, i)?.enumerable) throw new Error(`Unrecognized key: "${String(i)}"`);
    t[i] && n.push(i);
  }
  return n;
}
function Mg(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
  const i = new Set(xa(e, t)), s = {};
  return _i(s, e, Reflect.ownKeys(yn(e)).filter((o) => !i.has(o))), Yn(e, or(r, {
    shape: s,
    checks: []
  }));
}
function Og(e, t) {
  if (!$i(t)) throw new Error("Invalid input to extend: expected a plain object");
  const r = e._zod.def.checks;
  if (r && r.length > 0) {
    const n = yn(e);
    for (const i of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, i) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return Yn(e, or(e._zod.def, { shape: Zd(e, t) }));
}
function Zd(e, t) {
  const r = {};
  return _i(r, e, Reflect.ownKeys(yn(e))), yg(r, t), r;
}
function Pg(e, t) {
  if (!$i(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
  return Yn(e, or(e._zod.def, { shape: Zd(e, t) }));
}
function zg(e, t) {
  if (!t?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const r = {};
  return _i(r, e, Reflect.ownKeys(yn(e))), _i(r, t, Reflect.ownKeys(yn(t))), Yn(e, or(e._zod.def, {
    shape: r,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  }));
}
function Nu(e, t, r, n = "partial") {
  const i = t._zod.def.checks;
  if (i && i.length > 0) throw new Error(`.${n}() cannot be used on object schemas containing refinements`);
  const s = r ? new Set(xa(t, r)) : void 0, o = {};
  return _i(o, t, Reflect.ownKeys(yn(t)), e && ((a, c) => s && !s.has(c) ? a : new e({
    type: "optional",
    innerType: a
  }))), Yn(t, or(t._zod.def, {
    shape: o,
    checks: []
  }));
}
function Ng(e, t, r) {
  const n = r ? new Set(xa(t, r)) : void 0, i = {};
  return _i(i, t, Reflect.ownKeys(yn(t)), (s, o) => n && !n.has(o) ? s : new e({
    type: "nonoptional",
    innerType: s
  })), Yn(t, or(t._zod.def, { shape: i }));
}
function vn(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue !== !0) return !0;
  return !1;
}
function Cg(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue === !1) return !0;
  return !1;
}
function Pi(e, t) {
  return t.map((r) => {
    var n;
    return (n = r).path ?? (n.path = []), r.path.unshift(e), r;
  });
}
function ys(e) {
  return typeof e == "string" ? e : e?.message;
}
function Cu(e) {
  const t = [];
  for (const r of e ?? []) {
    const n = r._zod.def;
    if (!/_(length|size)$|_equals$/.test(n.check)) break;
    const i = n.maximum ?? n.length ?? n.size;
    i >= 0 && t.push([i, r]);
  }
  return t;
}
function Nl(e, t, r) {
  var n;
  for (let i = t; i < e.length; i++) (n = e[i]).schema ?? (n.schema = r);
}
function qn(e, t, r) {
  var n;
  const i = e.inst?._zod?.traits;
  i?.has("$ZodType") && (i.has("$ZodCheck") ? (n = e).schema ?? (n.schema = e.inst) : e.schema = e.inst);
  const s = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, o = e.message ? e.message : ys(e.inst?._zod.def?.error?.(e)) ?? ys(s?.(e)) ?? ys(t?.error?.(e)) ?? ys(r.customError?.(e)) ?? ys(r.localeError?.(e)) ?? "Invalid input", a = {};
  for (const c of Object.keys(e))
    c === "inst" || c === "schema" || c === "continue" || c === "input" || c === "__proto__" || (a[c] = e[c]);
  return a.path ?? (a.path = []), a.message = o, t?.reportInput && (a.input = e.input), a;
}
var Dg = /[\uD800-\uDBFF]/;
function Oc(e) {
  const t = e.length;
  if (!Dg.test(e)) return t;
  let r = t;
  for (let n = 0; n < t - 1; n++) (e.charCodeAt(n) & 64512) === 55296 && (e.charCodeAt(n + 1) & 64512) === 56320 && (r--, n++);
  return r;
}
function Pc(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Lg(e) {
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
function Ks(...e) {
  const [t, r, n] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: r,
    inst: n
  } : { ...t };
}
function Rg(e, t) {
  for (const r in t) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.get ? Object.defineProperty(e, r, {
      ...n,
      enumerable: !1
    }) : Fg(e, r, n.value);
  }
}
function Gn(e, t, r, n = !0) {
  return Object.defineProperty(e, t, {
    configurable: !0,
    writable: !0,
    enumerable: n,
    value: r
  }), r;
}
function qd(e, t, r) {
  return Gn(e, t, r, !1);
}
// @__NO_SIDE_EFFECTS__
function Gd(e, t) {
  for (const r in e) {
    const n = e[r];
    Object.defineProperty(t, r, {
      configurable: !0,
      enumerable: !0,
      get() {
        return Gn(this, r, n(this));
      },
      set(i) {
        Gn(this, r, i);
      }
    });
  }
  return t;
}
function Fg(e, t, r) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? r : Gn(this, t, r.bind(this));
    },
    set(n) {
      Gn(this, t, n);
    }
  });
}
function $g(e, t) {
  const r = Object.getPrototypeOf(e);
  return t in r ? void 0 : r;
}
var Qa, zn = !1, jg = {
  configurable: !0,
  get() {
    zn = !0;
  }
};
function Xe(e, t, r) {
  const n = Object.getPrototypeOf(e._zod);
  if (t in n && Qa !== e._zod) {
    Qa = void 0;
    return;
  }
  Qa = e._zod, Object.defineProperty(n, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, jg);
      const i = zn;
      zn = !1;
      try {
        const s = r(this);
        return zn ? delete this[t] : Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          value: s
        }), zn = zn || i, s;
      } catch (s) {
        throw delete this[t], zn = zn || i, s;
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
function Hg(e, t, r, n) {
  const i = $g(e, t);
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
var Bg = "~constantCatch";
function Ug(e) {
  const t = () => e;
  return t[Bg] = !0, t;
}
var Du, el = {
  value: void 0,
  enumerable: !1
}, Lu = "captureStackTrace" in Error ? Error : null;
function Wg(e) {
  const t = Lu;
  if (t) {
    const r = t.stackTraceLimit;
    if (typeof r == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return Lu = null, new e();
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
function B(e, t, r, n) {
  function i(d) {
    this.def = d, this.constr = f, this.traits = /* @__PURE__ */ new Set();
  }
  i.prototype = {};
  const s = r, o = s && /* @__PURE__ */ new WeakSet();
  function a(d, p) {
    if (d._zod) {
      if (d._zod.traits.has(e)) return;
    } else {
      el.value = new i(p);
      try {
        Object.defineProperty(d, "_zod", el);
      } finally {
        el.value = void 0;
      }
    }
    if (d._zod.traits.add(e), t(d, p), o) {
      const h = Object.getPrototypeOf(d), g = d._zod.constr.prototype;
      let m = h;
      for (; m && m !== g; ) m = Object.getPrototypeOf(m);
      const y = m ?? h;
      o.has(y) || (o.add(y), Rg(y, s));
    }
    const v = f.prototype;
    for (const h in v)
      Object.prototype.hasOwnProperty.call(v, h) && (h in d || (d[h] = v[h].bind(d)));
  }
  const c = n?.Parent ?? Object;
  class u extends c {
  }
  Object.defineProperty(u, "name", { value: e });
  function f(d) {
    const p = n?.Parent ? Wg(u) : this;
    a(p, d);
    const v = p._zod.deferred;
    if (v) {
      for (const g of v) g();
      p._zod.deferred = void 0;
    }
    const h = globalThis.__zod_globalConfig?.postProcessor;
    return h && h(p), p;
  }
  return Object.defineProperty(f, "init", { value: a }), Object.defineProperty(f, Symbol.hasInstance, { value: (d) => n?.Parent && d instanceof n.Parent ? !0 : d?._zod?.traits?.has(e) }), Object.defineProperty(f, "name", { value: e }), f;
}
var vi = class extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}, Vd = class extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
  }
};
(Du = globalThis).__zod_globalConfig ?? (Du.__zod_globalConfig = {});
var zr = globalThis.__zod_globalConfig;
function Qr(e) {
  return e && Object.assign(zr, e), zr;
}
function Zg() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, zl, 2)), e.message;
}
function qg(e) {
  this._zod.message = e;
}
var Gg = {
  get: Zg,
  set: qg,
  enumerable: !0,
  configurable: !0
}, tl = {
  value: void 0,
  enumerable: !1
}, Ru = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), Vg = (e, t) => {
  e.name = "$ZodError", tl.value = t, Object.defineProperty(e, "issues", tl), tl.value = void 0, Object.defineProperty(e, "message", Gg);
  const r = Object.getPrototypeOf(e);
  Ru.has(r) || (Ru.add(r), Object.defineProperty(r, "toString", {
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
}, Kg = /* @__PURE__ */ B("$ZodError", Vg);
function Jg(e, t, r) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
    value: r(),
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[t] = r()), e[t];
}
function Yg(e, t = (r) => r.message) {
  const r = {}, n = [];
  for (const i of e.issues) i.path.length > 0 ? Jg(r, i.path[0], () => []).push(t(i)) : n.push(t(i));
  return {
    formErrors: n,
    fieldErrors: r
  };
}
function Xg(e, t = (r) => r.message) {
  const r = { _errors: [] }, n = (i, s = []) => {
    for (const o of i.issues) if (o.code === "invalid_union" && o.errors.length) o.errors.map((a) => n({ issues: a }, [...s, ...o.path]));
    else if (o.code === "invalid_key") n({ issues: o.issues }, [...s, ...o.path]);
    else if (o.code === "invalid_element") n({ issues: o.issues }, [...s, ...o.path]);
    else {
      const a = [...s, ...o.path];
      if (a.length === 0) r._errors.push(t(o));
      else {
        let c = r, u = 0;
        for (; u < a.length; ) {
          const f = a[u], d = u === a.length - 1;
          if (f === "_errors") {
            d && c._errors.push(t(o)), u++;
            continue;
          }
          Object.prototype.hasOwnProperty.call(c, f) || Object.defineProperty(c, f, {
            value: { _errors: [] },
            enumerable: !0,
            writable: !0,
            configurable: !0
          });
          const p = c[f];
          d && p._errors.push(t(o)), c = p, u++;
        }
      }
    }
  };
  return n(e), r;
}
function Aa(e, t) {
  return {
    callee: t?.callee ?? e,
    Err: t?.Err
  };
}
var zc = (e) => {
  const t = (r, n, i, s) => {
    const o = i ? {
      ...i,
      async: !1
    } : { async: !1 }, a = r._zod.run({
      value: n,
      issues: []
    }, o);
    if (a instanceof Promise) throw new vi();
    if (a.issues.length) {
      const c = new (s?.Err ?? e)(a.issues.map((u) => qn(u, o, Qr())));
      throw Hd(c, s?.callee ?? t), c;
    }
    return a.value;
  };
  return t;
}, Nc = (e) => {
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
      const c = new (s?.Err ?? e)(a.issues.map((u) => qn(u, o, Qr())));
      throw Hd(c, s?.callee ?? t), c;
    }
    return a.value;
  };
  return t;
}, Cc = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    async: !1
  } : { async: !1 }, s = t._zod.run({
    value: r,
    issues: []
  }, i);
  if (s instanceof Promise) throw new vi();
  return s.issues.length ? Kd(e, s.issues, i) : {
    success: !0,
    data: s.value
  };
};
function Kd(e, t, r) {
  let n;
  return {
    success: !1,
    get error() {
      return n || (n = new e(t.map((i) => qn(i, r, Qr()))), t = void 0, r = void 0), n;
    },
    set error(i) {
      n = i, t = void 0, r = void 0;
    }
  };
}
var Dc = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    async: !0
  } : { async: !0 };
  let s = t._zod.run({
    value: r,
    issues: []
  }, i);
  return s instanceof Promise && (s = await s), s.issues.length ? Kd(e, s.issues, i) : {
    success: !0,
    data: s.value
  };
}, Qg = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), ew = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), tw = ((e, t, r) => {
  const n = e._zod.bag.validator;
  if (n !== void 0) {
    if (n(t) !== Qg) return !0;
    if (n.definite === !0 && r === void 0) return !1;
  }
  return rw(e, t, r);
});
function rw(e, t, r) {
  const n = r ? {
    ...r,
    async: !1,
    abortEarly: !0
  } : {
    async: !1,
    abortEarly: !0
  }, i = e._zod.bag.fallbackRun;
  let s;
  if (i ? (n[ew] = !0, s = i({
    value: t,
    issues: []
  }, n)) : s = e._zod.run({
    value: t,
    issues: []
  }, n), s instanceof Promise) throw new vi();
  return s.issues.length === 0;
}
var nw = async (e, t, r) => {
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
}, iw = (e) => {
  const t = zc(e), r = (n, i, s, o) => {
    const a = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return t(n, i, a, Aa(r, o));
  };
  return r;
}, sw = (e) => {
  const t = zc(e), r = (n, i, s, o) => t(n, i, s, Aa(r, o));
  return r;
}, ow = (e) => {
  const t = Nc(e), r = async (n, i, s, o) => {
    const a = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return await t(n, i, a, Aa(r, o));
  };
  return r;
}, aw = (e) => {
  const t = Nc(e), r = async (n, i, s, o) => await t(n, i, s, Aa(r, o));
  return r;
}, lw = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Cc(e)(t, r, i);
}, cw = (e) => (t, r, n) => Cc(e)(t, r, n), uw = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Dc(e)(t, r, i);
}, fw = (e) => async (t, r, n) => Dc(e)(t, r, n), dw = /^[cC][0-9a-z]{6,}$/, hw = /^[0-9a-z]+$/, pw = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, vw = /^[0-9a-vA-V]{20}$/, mw = /^[A-Za-z0-9]{27}$/, gw = /^[a-zA-Z0-9_-]{21}$/;
function ww(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var _w = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, bw = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Fu = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, yw = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, kw = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function Sw() {
  return new RegExp(kw, "u");
}
var xw = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Aw = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Ew = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Tw = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Iw = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Mw = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, Ow = /^https?$/, Pw = /^\+[1-9]\d{6,14}$/, Jd = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function zw(e) {
  return new RegExp(`^${e}$`);
}
var Nw = /* @__PURE__ */ zw(Jd);
function Cl(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Cw(e) {
  return new RegExp(`^${Cl(e)}$`);
}
function Dw(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${Cl({
    precision: e.precision,
    seconds: !0
  })}(?:${t.join("|")})`, n = e.local ? `${r}|${Cl({ precision: e.precision })}` : r;
  return new RegExp(`^${Jd}T(?:${n})$`);
}
var Lw = /^[\s\S]{0,}$/, Rw = /^-?\d+$/, Lc = /^-?\d+(?:\.\d+)?$/, Fw = /^(?:true|false)$/i, $w = /^[^A-Z]*$/, jw = /^[^a-z]*$/, Xt = /* @__PURE__ */ B("$ZodCheck", (e, t) => {
  var r;
  e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
}), Rc = (e) => {
  const t = e.value;
  return !_g(t) && t.length !== void 0;
}, ta = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, Yd = /* @__PURE__ */ B("$ZodCheckLessThan", (e, t) => {
  Xt.init(e, t);
  const r = ta[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value <= t.value : n.value < t.value) || n.issues.push({
      origin: ta[typeof n.value] ?? r,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), Xd = /* @__PURE__ */ B("$ZodCheckGreaterThan", (e, t) => {
  Xt.init(e, t);
  const r = ta[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value >= t.value : n.value > t.value) || n.issues.push({
      origin: ta[typeof n.value] ?? r,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), Hw = /* @__PURE__ */ B("$ZodCheckMultipleOf", (e, t) => {
  Xt.init(e, t), e._zod.check = (r) => {
    if (typeof r.value != typeof t.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof r.value == "bigint" ? t.value !== BigInt(0) && r.value % t.value === BigInt(0) : bg(r.value, t.value) === 0) || r.issues.push({
      origin: typeof r.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Bw = /* @__PURE__ */ B("$ZodCheckNumberFormat", (e, t) => {
  Xt.init(e, t), t.format = t.format || "float64";
  const r = t.format?.includes("int"), n = r ? "int" : "number", [i, s] = Wd[t.format];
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
}), Uw = /* @__PURE__ */ B("$ZodCheckMaxLength", (e, t) => {
  var r;
  Xt.init(e, t), (r = e._zod.def).when ?? (r.when = Rc), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s > t.maximum ? Oc(i) : s) <= t.maximum) return;
    const o = Pc(i);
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
}), Ww = /* @__PURE__ */ B("$ZodCheckMinLength", (e, t) => {
  var r;
  Xt.init(e, t), (r = e._zod.def).when ?? (r.when = Rc), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s >= t.minimum && s < t.minimum * 2 ? Oc(i) : s) >= t.minimum) return;
    const o = Pc(i);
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
}), Zw = /* @__PURE__ */ B("$ZodCheckLengthEquals", (e, t) => {
  var r;
  Xt.init(e, t), (r = e._zod.def).when ?? (r.when = Rc), e._zod.check = (n) => {
    const i = n.value, s = i.length, o = typeof i == "string" && s >= t.length && s <= t.length * 2 ? Oc(i) : s;
    if (o === t.length) return;
    const a = Pc(i), c = o > t.length;
    n.issues.push({
      origin: a,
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
}), Ea = /* @__PURE__ */ B("$ZodCheckStringFormat", (e, t) => {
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
}), qw = /* @__PURE__ */ B("$ZodCheckRegex", (e, t) => {
  Ea.init(e, t), e._zod.check = (r) => {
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
}), Gw = /* @__PURE__ */ B("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = $w), Ea.init(e, t);
}), Vw = /* @__PURE__ */ B("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = jw), Ea.init(e, t);
}), Kw = /* @__PURE__ */ B("$ZodCheckIncludes", (e, t) => {
  Xt.init(e, t);
  const r = ji(t.includes);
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
}), Jw = /* @__PURE__ */ B("$ZodCheckStartsWith", (e, t) => {
  Xt.init(e, t);
  const r = new RegExp(`^${ji(t.prefix)}.*`);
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
}), Yw = /* @__PURE__ */ B("$ZodCheckEndsWith", (e, t) => {
  Xt.init(e, t);
  const r = new RegExp(`.*${ji(t.suffix)}$`);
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
}), Xw = /* @__PURE__ */ B("$ZodCheckOverwrite", (e, t) => {
  Xt.init(e, t), e._zod.check = (r) => {
    r.value = t.tx(r.value);
  };
}), Qw = class {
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
}, e_ = {
  major: 4,
  minor: 6,
  patch: 7
}, _t = /* @__PURE__ */ B("$ZodType", (e, t) => {
  var r;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = e_;
  const n = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...n ?? []] : n?.length ? [...n] : [];
  for (const s of i) for (const o of s._zod.onattach) o(e);
  if (i.length === 0)
    (r = e._zod).deferred ?? (r.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const s = (a, c, u) => {
      if (a.memo) return a;
      let f = vn(a), d;
      for (const p of c) {
        if (p._zod.def.when) {
          if (Cg(a) || !p._zod.def.when(a)) continue;
        } else if (f) continue;
        const v = a.issues.length, h = p._zod.check(a);
        if (h instanceof Promise && u?.async === !1) throw new vi();
        if (d || h instanceof Promise) d = (d ?? Promise.resolve()).then(async () => {
          await h, a.issues.length !== v && (Nl(a.issues, v, e), f || (f = vn(a, v)));
        });
        else {
          if (a.issues.length === v) continue;
          Nl(a.issues, v, e), f || (f = vn(a, v));
        }
      }
      return d ? d.then(() => a) : a;
    }, o = (a, c, u) => {
      if (vn(a))
        return a.aborted = !0, a;
      const f = s(c, i, u);
      if (f instanceof Promise) {
        if (u.async === !1) throw new vi();
        return f.then((d) => e._zod.parse(d, u));
      }
      return e._zod.parse(f, u);
    };
    e._zod.run = (a, c) => {
      if (c.skipChecks) return e._zod.parse(a, c);
      if (c.direction === "backward") {
        const f = e._zod.parse({
          value: a.value,
          issues: []
        }, {
          ...c,
          skipChecks: !0
        });
        return f instanceof Promise ? f.then((d) => o(d, a, c)) : o(f, a, c);
      }
      const u = e._zod.parse(a, c);
      if (u instanceof Promise) {
        if (c.async === !1) throw new vi();
        return u.then((f) => s(f, i, c));
      }
      return s(u, i, c);
    };
  }
}, {
  get "~standard"() {
    return qd(this, "~standard", eh(this));
  },
  set "~standard"(e) {
    Gn(this, "~standard", e);
  }
}), Qd = (e, t) => e.issues.length ? { issues: e.issues.map((r) => qn(r, t, Qr())) } : { value: e.value };
async function t_(e, t) {
  const r = { async: !0 };
  return Qd(await e._zod.run({
    value: t,
    issues: []
  }, r), r);
}
function eh(e) {
  return {
    validate: (t) => {
      const r = { async: !1 };
      try {
        const n = e._zod.run({
          value: t,
          issues: []
        }, r);
        if (!(n instanceof Promise)) return Qd(n, r);
      } catch {
      }
      return t_(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
var Fc = /* @__PURE__ */ B("$ZodString", (e, t) => {
  _t.init(e, t), e._zod.pattern = t.pattern ?? Lw, e._zod.parse = (r, n) => {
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
}), dt = /* @__PURE__ */ B("$ZodStringFormat", (e, t) => {
  Ea.init(e, t), Fc.init(e, t);
}), r_ = /* @__PURE__ */ B("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = bw), dt.init(e, t);
}), n_ = /* @__PURE__ */ B("$ZodUUID", (e, t) => {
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
    t.pattern ?? (t.pattern = Fu(r));
  } else t.pattern ?? (t.pattern = Fu());
  dt.init(e, t);
}), i_ = /* @__PURE__ */ B("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = yw), dt.init(e, t);
});
function th(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function s_(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? th(e) || 2 : o_(e, t);
}
function o_(e, t) {
  if (!t.normalize && t.protocol?.source === Ow.source && !/^https?:\/\//i.test(e)) return 1;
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
var a_ = /[\t\n\r]/g;
function $u(e) {
  return e.replace(a_, "");
}
function l_(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function c_(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var u_ = /* @__PURE__ */ B("$ZodURL", (e, t) => {
  dt.init(e, t), e._zod.check = (r) => {
    try {
      const n = r.value.trim(), i = s_(n, t);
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
        r.value = $u(n);
        return;
      }
      t.hostname && !l_(i, t.hostname) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !c_(i, t.protocol) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), r.value = t.normalize ? i.href : $u(n);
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
}), f_ = /* @__PURE__ */ B("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = Sw()), dt.init(e, t);
}), d_ = /* @__PURE__ */ B("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? gw : ww(t.length)), dt.init(e, t);
}), h_ = /* @__PURE__ */ B("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = dw), dt.init(e, t);
}), p_ = /* @__PURE__ */ B("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = hw), dt.init(e, t);
}), v_ = /* @__PURE__ */ B("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = pw), dt.init(e, t);
}), m_ = /* @__PURE__ */ B("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = vw), dt.init(e, t);
}), g_ = /* @__PURE__ */ B("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = mw), dt.init(e, t);
}), w_ = /* @__PURE__ */ B("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Dw(t)), dt.init(e, t);
}), __ = /* @__PURE__ */ B("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Nw), dt.init(e, t);
}), b_ = /* @__PURE__ */ B("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = Cw(t)), dt.init(e, t);
}), y_ = /* @__PURE__ */ B("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = _w), dt.init(e, t);
}), k_ = /* @__PURE__ */ B("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = xw), dt.init(e, t);
}), S_ = /^[0-9a-fA-F:.]+$/;
function rh(e) {
  return S_.test(e) ? th(`http://[${e}]`) : !1;
}
var x_ = /* @__PURE__ */ B("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = Aw), dt.init(e, t), e._zod.check = (r) => {
    rh(r.value) || r.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), A_ = /* @__PURE__ */ B("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = Ew), dt.init(e, t);
});
function E_(e) {
  const t = e.split("/");
  if (t.length !== 2) return !1;
  const [r, n] = t;
  if (!n) return !1;
  const i = Number(n);
  return `${i}` !== n || i < 0 || i > 128 ? !1 : rh(r);
}
var T_ = /* @__PURE__ */ B("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = Tw), dt.init(e, t), e._zod.check = (r) => {
    E_(r.value) || r.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function nh(e) {
  if (e === "") return !0;
  if (/\s/.test(e) || e.length % 4 !== 0) return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
var ih = /^[0-9a-zA-Z+/]*={0,2}$/, I_ = /* @__PURE__ */ B("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = ih), dt.init(e, t), e._zod.check = (r) => {
    nh(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), $c = /^[A-Za-z0-9_-]*$/;
function M_(e) {
  if (!$c.test(e)) return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/");
  return nh(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var O_ = /* @__PURE__ */ B("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = $c), dt.init(e, t), e._zod.check = (r) => {
    M_(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), P_ = /* @__PURE__ */ B("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = Pw), dt.init(e, t);
});
function z_(e, t = null) {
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
var N_ = /* @__PURE__ */ B("$ZodJWT", (e, t) => {
  dt.init(e, t), e._zod.check = (r) => {
    z_(r.value, t.alg) || r.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), sh = /* @__PURE__ */ B("$ZodNumber", (e, t) => {
  _t.init(e, t), e._zod.pattern = Lc, e._zod.parse = (r, n) => {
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
}), C_ = /* @__PURE__ */ B("$ZodNumberFormat", (e, t) => {
  Bw.init(e, t), sh.init(e, t);
}), D_ = /* @__PURE__ */ B("$ZodBoolean", (e, t) => {
  _t.init(e, t), e._zod.pattern = Fw, e._zod.parse = (r, n) => {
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
}), L_ = /* @__PURE__ */ B("$ZodUnknown", (e, t) => {
  _t.init(e, t), e._zod.parse = (r) => r;
}), R_ = /* @__PURE__ */ B("$ZodNever", (e, t) => {
  _t.init(e, t), e._zod.parse = (r, n) => (r.issues.push({
    expected: "never",
    code: "invalid_type",
    input: r.value,
    inst: e
  }), r);
});
function F_(e, t) {
  const r = Cu(e._zod.def.checks);
  if (!r.length) return;
  const n = Math.min(...r.map((s) => s[0])), i = e._zod.parse;
  e._zod.parse = (s, o) => {
    const a = t(s.value);
    if (a > n && !o?.skipChecks && o?.direction !== "backward") {
      for (const [c, u] of Cu(e._zod.def.checks)) if (a > c && u._zod.def.when(s)) {
        const f = s.issues.length;
        return u._zod.check(s), s.issues[f].continue = !1, Nl(s.issues, f, e), s;
      }
    }
    return i(s, o);
  };
}
var $_ = (e) => Array.isArray(e) ? e.length : -1;
function ju(e, t, r) {
  e.issues.length && t.issues.push(...Pi(r, e.issues)), t.value[r] = e.value;
}
var j_ = /* @__PURE__ */ B("$ZodArray", (e, t) => {
  _t.init(e, t);
  const r = zr.memoizer;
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
    for (let c = 0; c < s.length; c++) {
      const u = s[c], f = t.element._zod.run({
        value: u,
        issues: []
      }, i);
      if (f instanceof Promise) o.push(f.then((d) => ju(d, n, c)));
      else if (ju(f, n, c), a && f.issues.length !== 0 && vn(f)) break;
    }
    return o.length ? Promise.all(o).then(() => n) : n;
  }, F_(e, $_);
});
function ra(e, t, r, n, i, s) {
  const o = r in n, a = s === "optional";
  if (!(!o && a && i === "optional")) {
    if (e.issues.length) {
      if (i !== void 0 && a && !o) return;
      t.issues.push(...Pi(r, e.issues));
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
var H_ = [];
function oh(e) {
  const t = Object.keys(e.shape), r = Object.getOwnPropertySymbols(e.shape), n = r.length ? r : H_, i = n.length ? [...t, ...n] : t;
  for (const o of i) if (!e.shape?.[o]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(o)}": expected a Zod schema`);
  const s = Eg(e.shape);
  return {
    ...e,
    allKeys: i,
    symbolKeys: n,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(s)
  };
}
function ah(e, t, r, n, i, s, o) {
  const a = [], c = i.keySet, u = i.catchall._zod, f = u.def.type, d = u.optin, p = u.optout;
  let v = 0;
  for (const h in t) {
    if (o && r.issues.length !== v) {
      if (vn(r, v)) break;
      v = r.issues.length;
    }
    if (c.has(h)) continue;
    if (h === "__proto__") {
      f === "never" && a.push(h);
      continue;
    }
    if (f === "never") {
      a.push(h);
      continue;
    }
    const g = u.run({
      value: t[h],
      issues: []
    }, n);
    g instanceof Promise ? e.push(g.then((m) => ra(m, r, h, t, d, p))) : ra(g, r, h, t, d, p);
  }
  return a.length && r.issues.push({
    code: "unrecognized_keys",
    keys: a,
    input: t,
    inst: s,
    continue: !0
  }), e.length ? Promise.all(e).then(() => r) : r;
}
var B_ = /* @__PURE__ */ B("$ZodObject", (e, t) => {
  _t.init(e, t);
  const r = Object.getOwnPropertyDescriptor(t, "shape"), n = r?.get ? r.get.raw : t.shape ?? {};
  if (n) {
    const u = () => {
      const f = { ...n };
      return Object.defineProperty(t, "shape", { value: f }), u.raw = f, f;
    };
    u.raw = n, Object.defineProperty(t, "shape", { get: u });
  }
  const i = Ic(() => oh(t));
  Xe(e, "propValues", (u) => {
    const f = u.def.shape, d = {};
    for (const p in f) {
      const v = f[p]._zod;
      if (v.values) {
        Object.prototype.hasOwnProperty.call(d, p) || Jn(d, p, /* @__PURE__ */ new Set());
        for (const h of v.values) d[p].add(h);
        v.optin !== void 0 && d[p].add(void 0);
      }
    }
    return d;
  });
  const s = ea, o = t.catchall;
  let a;
  const c = zr.memoizer;
  c?.attach(e), e._zod.parse = (u, f) => {
    a ?? (a = i.value);
    const d = u.value;
    if (!s(d))
      return u.issues.push({
        expected: "object",
        code: "invalid_type",
        input: d,
        inst: e
      }), u;
    u.value = c ? c.alloc(e, u, {}, f) : {};
    const p = [], v = a.shape, h = f?.abortEarly;
    let g = u.issues.length;
    for (const m of a.allKeys) {
      if (h && u.issues.length !== g) {
        if (vn(u, g)) break;
        g = u.issues.length;
      }
      if (m === "__proto__") continue;
      const y = v[m], A = y._zod.optin, b = y._zod.optout, I = y._zod.run({
        value: d[m],
        issues: []
      }, f);
      I instanceof Promise ? p.push(I.then((k) => ra(k, u, m, d, A, b))) : ra(I, u, m, d, A, b);
    }
    return o ? ah(p, d, u, f, i.value, e, h === !0) : p.length ? Promise.all(p).then(() => u) : u;
  };
}), U_ = /* @__PURE__ */ B("$ZodObjectJIT", (e, t) => {
  B_.init(e, t);
  const r = e._zod.parse, n = Ic(() => oh(t)), i = zr.memoizer, s = (v) => {
    const h = n.value, g = h.symbolKeys, m = new Qw(["payload", "ctx"], {
      shape: v,
      inst: e,
      memo: i,
      syms: g
    }), y = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`, A = (k, E) => `
          let ${k}_ab = false;
          for (let i = 0; i < ${k}.issues.length; i++) {
            const iss = ${k}.issues[i];
            iss.path = iss.path ? [${E}, ...iss.path] : [${E}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${k}_ab = true;
          }
          if (${k}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    m.write("const input = payload.value;");
    const b = /* @__PURE__ */ Object.create(null);
    let I = 0;
    for (const k of h.allKeys) b[k] = `key_${I++}`;
    m.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const k of h.allKeys) {
      if (k === "__proto__") continue;
      const E = b[k], T = typeof k == "symbol" ? `syms[${g.indexOf(k)}]` : kg(k), j = `${T} in input`, $ = v[k], U = $?._zod?.optin, Z = U !== void 0, de = $?._zod?.optout === "optional";
      if (m.write(`const ${E} = ${y(T)};`), Z && de) {
        const re = U === "optional" ? `${E}_present` : `${E}.value !== undefined || ${E}_present`;
        m.write(`
        const ${E}_present = ${j};
        if (!${E}.issues.length || ${E}_present) {
          if (${E}.issues.length) {${A(E, T)}
          }

          if (${re}) {
            newResult[${T}] = ${E}.value;
          }
        }

      `);
      } else Z ? (m.write(`
        if (${E}.issues.length) {${A(E, T)}
        }
      `), U === "defaulted" ? m.write(`newResult[${T}] = ${E}.value;`) : m.write(`
        if (${E}.value !== undefined || ${j}) {
          newResult[${T}] = ${E}.value;
        }
      `)) : m.write(`
        const ${E}_present = ${j};
        if (${E}.issues.length) {${A(E, T)}
        }
        if (!${E}_present && !${E}.issues.length) {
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

        if (${E}_present) {
          newResult[${T}] = ${E}.value;
        }

      `);
    }
    return m.write("payload.value = newResult;"), m.write("return payload;"), m.compile();
  };
  let o;
  const a = ea, c = !zr.jitless, f = c && xg.value, d = t.catchall;
  let p;
  e._zod.parse = (v, h) => {
    p ?? (p = n.value);
    const g = v.value;
    return a(g) ? c && f && h?.async === !1 && h.jitless !== !0 ? (o || (o = s(t.shape)), v = o(v, h), d ? ah([], g, v, h, p, e, h?.abortEarly === !0) : v) : r(v, h) : (v.issues.push({
      expected: "object",
      code: "invalid_type",
      input: g,
      inst: e
    }), v);
  };
});
function Hu(e, t, r, n) {
  for (const s of e) if (s.issues.length === 0)
    return t.value = s.value, t;
  const i = e.filter((s) => !vn(s));
  return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: r,
    errors: e.map((s) => s.issues.map((o) => qn(o, n, Qr())))
  }), t);
}
var W_ = /* @__PURE__ */ B("$ZodUnion", (e, t) => {
  _t.init(e, t), Xe(e, "optin", (n) => n.def.options.some((i) => i._zod.optin === "defaulted") ? "defaulted" : n.def.options.some((i) => i._zod.optin !== void 0) ? "optional" : void 0), Xe(e, "optout", (n) => n.def.options.some((i) => i._zod.optout === "optional") ? "optional" : void 0), Xe(e, "values", (n) => {
    if (n.def.options.every((i) => i._zod.values)) return new Set(n.def.options.flatMap((i) => Array.from(i._zod.values)));
  }), Xe(e, "pattern", (n) => {
    if (n.def.options.every((i) => i._zod.pattern)) {
      const i = n.def.options.map((s) => s._zod.pattern);
      return new RegExp(`^(${i.map((s) => Mc(s.source)).join("|")})$`);
    }
  });
  const r = t.options.length === 1 ? t.options[0]._zod.run : null;
  e._zod.parse = (n, i) => {
    if (r) return r(n, i);
    let s = !1;
    const o = [];
    for (const a of t.options) {
      const c = a._zod.run({
        value: n.value,
        issues: []
      }, i);
      if (c instanceof Promise)
        o.push(c), s = !0;
      else {
        if (c.issues.length === 0) return c;
        o.push(c);
      }
    }
    return s ? Promise.all(o).then((a) => Hu(a, n, e, i)) : Hu(o, n, e, i);
  };
}), Z_ = /* @__PURE__ */ B("$ZodIntersection", (e, t) => {
  _t.init(e, t), e._zod.parse = (r, n) => {
    const i = r.value, s = t.left._zod.run({
      value: i,
      issues: []
    }, n), o = t.right._zod.run({
      value: i,
      issues: []
    }, n);
    return s instanceof Promise || o instanceof Promise ? Promise.all([s, o]).then(([a, c]) => Bu(r, a, c)) : Bu(r, s, o);
  };
});
function Dl(e, t) {
  if (e === t) return {
    valid: !0,
    data: e
  };
  if (e instanceof Date && t instanceof Date && +e == +t) return {
    valid: !0,
    data: e
  };
  if ($i(e) && $i(t)) {
    const r = Object.keys(t), n = Object.keys(e).filter((s) => r.indexOf(s) !== -1), i = {
      ...e,
      ...t
    };
    Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
    for (const s of n) {
      if (s === "__proto__") continue;
      const o = Dl(e[s], t[s]);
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
      const i = Dl(e[n], t[n]);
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
function Bu(e, t, r) {
  const n = /* @__PURE__ */ new Map();
  let i;
  const s = /* @__PURE__ */ new Map(), o = (u, f) => {
    let d;
    if (u.code === "unrecognized_keys" && !u.path?.length)
      i ?? (i = u), d = u.keys;
    else if (u.code === "invalid_key" && u.origin === "record" && u.path?.length === 1) {
      const p = String(u.path[0]);
      s.has(p) || s.set(p, u), d = [p];
    } else return !1;
    for (const p of d)
      n.has(p) || n.set(p, {}), n.get(p)[f] = !0;
    return !0;
  };
  for (const u of t.issues) o(u, "l") || e.issues.push(u);
  for (const u of r.issues) o(u, "r") || e.issues.push(u);
  const a = [...n].filter(([, u]) => u.l && u.r).map(([u]) => u);
  if (a.length) {
    const u = i ? a.filter((f) => i.keys.includes(f)) : [];
    u.length && e.issues.push({
      ...i,
      keys: u
    });
    for (const f of a) !u.includes(f) && s.has(f) && e.issues.push(s.get(f));
  }
  const c = Dl(t.value, r.value);
  if (!c.valid) {
    if (vn(e)) return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
  }
  return e.value = c.data, e;
}
var q_ = /* @__PURE__ */ B("$ZodRecord", (e, t) => {
  _t.init(e, t);
  const r = zr.memoizer;
  r?.attach(e), e._zod.parse = (n, i) => {
    const s = n.value;
    if (!$i(s))
      return n.issues.push({
        expected: "record",
        code: "invalid_type",
        input: s,
        inst: e
      }), n;
    const o = [], a = t.keyType._zod.values;
    if (a && !t.partial) {
      n.value = r ? r.alloc(e, n, {}, i) : {};
      const c = /* @__PURE__ */ new Set();
      for (const f of a) if (typeof f == "string" || typeof f == "number" || typeof f == "symbol") {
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
            issues: d.issues.map((h) => qn(h, i, Qr())),
            input: f,
            path: [f],
            inst: e
          });
          continue;
        }
        const p = d.value;
        if (p === "__proto__") continue;
        const v = t.valueType._zod.run({
          value: s[f],
          issues: []
        }, i);
        v instanceof Promise ? o.push(v.then((h) => {
          h.issues.length && n.issues.push(...Pi(f, h.issues)), n.value[p] = h.value;
        })) : (v.issues.length && n.issues.push(...Pi(f, v.issues)), n.value[p] = v.value);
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
        if (typeof u == "string" && Lc.test(u) && f.issues.length) {
          const v = t.keyType._zod.run({
            value: Number(u),
            issues: []
          }, i);
          if (v instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
          v.issues.length === 0 && (f = v);
        }
        if (f.issues.length) {
          t.mode === "loose" ? n.value[u] = s[u] : a ? (c = c ?? [], c.push(u)) : n.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: f.issues.map((v) => qn(v, i, Qr())),
            input: u,
            path: [u],
            inst: e
          });
          continue;
        }
        const d = f.value;
        if (d === "__proto__") continue;
        const p = t.valueType._zod.run({
          value: s[u],
          issues: []
        }, i);
        p instanceof Promise ? o.push(p.then((v) => {
          v.issues.length && n.issues.push(...Pi(u, v.issues)), n.value[d] = v.value;
        })) : (p.issues.length && n.issues.push(...Pi(u, p.issues)), n.value[d] = p.value);
      }
      c && c.length > 0 && n.issues.push({
        code: "unrecognized_keys",
        input: s,
        inst: e,
        keys: c,
        continue: !0
      });
    }
    return o.length ? Promise.all(o).then(() => n) : n;
  };
}), G_ = /* @__PURE__ */ B("$ZodEnum", (e, t) => {
  _t.init(e, t);
  const r = Pl(t.entries), n = new Set(r);
  e._zod.values = n, Xe(e, "pattern", (i) => {
    const s = Pl(i.def.entries).filter((o) => Ag.has(typeof o));
    return new RegExp(s.length ? `^(${s.map((o) => ji(o.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (i, s) => {
    const o = i.value;
    return n.has(o) || i.issues.push({
      code: "invalid_value",
      values: r,
      input: o,
      inst: e
    }), i;
  };
}), V_ = /* @__PURE__ */ B("$ZodLiteral", (e, t) => {
  _t.init(e, t);
  const r = new Set(t.values);
  e._zod.values = r, Xe(e, "pattern", (n) => {
    const i = n.def.values;
    return new RegExp(i.length ? `^(${i.map((s) => typeof s == "string" ? ji(s) : s ? ji(s.toString()) : String(s)).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (n, i) => {
    const s = n.value;
    return r.has(s) || n.issues.push({
      code: "invalid_value",
      values: t.values,
      input: s,
      inst: e
    }), n;
  };
}), K_ = /* @__PURE__ */ B("$ZodTransform", (e, t) => {
  _t.init(e, t), e._zod.optin = "optional", zr.memoizer?.guard(e), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new Vd(e.constructor.name);
    const i = t.transform(r.value, r);
    if (n.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((s) => (r.value = s, r));
    if (i instanceof Promise) throw new vi();
    return r.value = i, r;
  };
});
function Uu(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
var lh = /* @__PURE__ */ B("$ZodOptional", (e, t) => {
  _t.init(e, t), Xe(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", Xe(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? /* @__PURE__ */ new Set([...n, void 0]) : void 0;
  }), Xe(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Mc(n.source)})?$`) : void 0;
  }), e._zod.parse = (r, n) => {
    if (r.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted") return r;
      const i = t.innerType._zod.run({
        value: r.value,
        issues: []
      }, n);
      return i instanceof Promise ? i.then((s) => Uu(r, s)) : Uu(r, i);
    }
    return t.innerType._zod.run(r, n);
  };
}), J_ = /* @__PURE__ */ B("$ZodExactOptional", (e, t) => {
  lh.init(e, t), Xe(e, "values", (r) => r.def.innerType._zod.values), Xe(e, "pattern", (r) => r.def.innerType._zod.pattern), e._zod.parse = (r, n) => t.innerType._zod.run(r, n);
}), Y_ = /* @__PURE__ */ B("$ZodNullable", (e, t) => {
  _t.init(e, t), Xe(e, "optin", (r) => r.def.innerType._zod.optin), Xe(e, "optout", (r) => r.def.innerType._zod.optout), Xe(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Mc(n.source)}|null)$`) : void 0;
  }), Xe(e, "values", (r) => r.def.innerType._zod.values ? /* @__PURE__ */ new Set([...r.def.innerType._zod.values, null]) : void 0), e._zod.parse = (r, n) => r.value === null ? r : t.innerType._zod.run(r, n);
}), X_ = /* @__PURE__ */ B("$ZodDefault", (e, t) => {
  _t.init(e, t), e._zod.optin = "defaulted", Xe(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    if (r.value === void 0)
      return r.value = t.defaultValue, r;
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => Wu(s, t)) : Wu(i, t);
  };
});
function Wu(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
var Q_ = /* @__PURE__ */ B("$ZodPrefault", (e, t) => {
  _t.init(e, t), e._zod.optin = "defaulted", Xe(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => (n.direction === "backward" || r.value === void 0 && (r.value = t.defaultValue), t.innerType._zod.run(r, n));
}), eb = /* @__PURE__ */ B("$ZodNonOptional", (e, t) => {
  _t.init(e, t), Xe(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? new Set([...n].filter((i) => i !== void 0)) : void 0;
  }), e._zod.parse = (r, n) => {
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => Zu(s, e)) : Zu(i, e);
  };
});
function Zu(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function qu(e, t, r, n) {
  return t.issues.length ? (e.value = r.catchValue({
    ...t,
    value: e.value,
    error: { issues: t.issues.map((i) => qn(i, n, Qr())) },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var tb = /* @__PURE__ */ B("$ZodCatch", (e, t) => {
  _t.init(e, t), Xe(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), Xe(e, "optout", (r) => r.def.innerType._zod.optout), Xe(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run({
      value: r.value,
      issues: []
    }, n);
    return i instanceof Promise ? i.then((s) => qu(r, s, t, n)) : qu(r, i, t, n);
  };
}), rb = /* @__PURE__ */ B("$ZodPipe", (e, t) => {
  _t.init(e, t), Xe(e, "values", (r) => r.def.in._zod.values), Xe(e, "optin", (r) => r.def.in._zod.optin), Xe(e, "optout", (r) => r.def.out._zod.optout), Xe(e, "propValues", (r) => r.def.in._zod.propValues), e._zod.parse = (r, n) => {
    if (n.direction === "backward") {
      const s = t.out._zod.run(r, n);
      return s instanceof Promise ? s.then((o) => ko(o, t.in, n)) : ko(s, t.in, n);
    }
    const i = t.in._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => ko(s, t.out, n)) : ko(i, t.out, n);
  };
});
function ko(e, t, r) {
  return e.issues.some((n) => n.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
    value: e.value,
    issues: e.issues
  }, r);
}
var nb = /* @__PURE__ */ B("$ZodReadonly", (e, t) => {
  _t.init(e, t), Xe(e, "propValues", (r) => r.def.innerType._zod.propValues), Xe(e, "values", (r) => r.def.innerType._zod.values), Xe(e, "optin", (r) => r.def.innerType?._zod?.optin), Xe(e, "optout", (r) => r.def.innerType?._zod?.optout), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then(Gu) : Gu(i);
  };
});
function Gu(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
var ib = /* @__PURE__ */ B("$ZodCustom", (e, t) => {
  Xt.init(e, t), _t.init(e, t), e._zod.parse = (r, n) => r, e._zod.check = (r) => {
    const n = r.value, i = t.fn(n);
    if (i instanceof Promise) return i.then((s) => Vu(s, r, n, e));
    Vu(i, r, n, e);
  };
});
function Vu(e, t, r, n) {
  if (!e) {
    const i = {
      code: "custom",
      input: r,
      inst: n,
      path: [...n._zod.def.path ?? []],
      continue: !n._zod.def.abort
    };
    n._zod.def.params && (i.params = n._zod.def.params), t.issues.push(Ks(i));
  }
}
var sb = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, Ll = "~memo", Ku = [];
function ch(e) {
  return e !== null && typeof e == "object";
}
function rl(e) {
  return e.map((t) => t.path ? {
    ...t,
    path: t.path.slice()
  } : { ...t });
}
var uh = /* @__PURE__ */ new WeakMap(), Es = 0, Lo = 1, Ds = 2;
function Ro(e, t, r) {
  const n = uh.get(e);
  if (n !== void 0) return n ? Ds : Es;
  if (t.has(e)) return Ds;
  t.add(e);
  let i = Es;
  const s = (u) => {
    if (i !== Ds && u?._zod) {
      const f = Ro(u, t, r);
      f > i && (i = f);
    }
  }, o = (u, f) => {
    let d = Es;
    for (const p of Reflect.ownKeys(u)) {
      const v = Object.getOwnPropertyDescriptor(u, p);
      if (f && !v.enumerable) continue;
      const h = v.get ? Lo : v.value?._zod ? Ro(v.value, t, r) : Es;
      h > d && (d = h);
    }
    return d;
  }, a = (u) => {
    u > i && (i = u);
  }, c = e._zod.def;
  switch (c.type) {
    case "object": {
      const u = Fd(c);
      a(u ? o(u, !0) : Lo), s(c.catchall);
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
      a(u ? Ro(u, t, !1) : Lo);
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
          else if (Array.isArray(d)) for (const p of d) s(p);
        }
      }
  }
  return t.delete(e), ob(e, i);
}
function ob(e, t) {
  return t !== Lo && uh.set(e, t === Ds), t;
}
function ab(e, t) {
  let r = e.buckets.get(t);
  return r || (r = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, r)), r;
}
var So, xo = [], lb = {
  alloc(e, t, r) {
    const n = So;
    if (!n) return r;
    So = void 0;
    const i = {
      value: r,
      issues: null
    };
    return n.set(t.value, i), xo.push(i), r;
  },
  guard(e) {
    var t;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const r = e._zod.parse, n = (i, s) => {
        if (s.direction !== "backward" && ub(s, i.value)) throw new sb();
        return r(i, s);
      };
      e._zod.parse = n, e._zod.run === r && (e._zod.run = n);
    });
  },
  attach(e) {
    var t;
    let r, n = !1, i, s;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const o = e._zod.parse, a = (c, u) => {
        if (r === void 0) {
          const y = Ro(e, /* @__PURE__ */ new Set(), !1);
          if (y === Es)
            return e._zod.parse = o, e._zod.run === a && (e._zod.run = o), o(c, u);
          y === Ds || n ? r = !0 : n = !0;
        }
        const f = c.value;
        if (!ch(f)) return o(c, u);
        let d = u[Ll];
        d || (d = {
          buckets: /* @__PURE__ */ new WeakMap(),
          backEdges: void 0
        }, u[Ll] = d);
        let p;
        i === u ? p = s : (p = ab(d, e), i = u, s = p);
        const v = p.get(f);
        if (v)
          return c.value = v.value, v.issues ? v.issues.length && c.issues.push(...rl(v.issues)) : (c.memo = !0, d.backEdges ?? (d.backEdges = /* @__PURE__ */ new WeakSet()), d.backEdges.add(v.value)), c;
        So = p;
        const h = xo.length, g = o(c, u);
        So = void 0;
        const m = xo.length > h ? xo.pop() : void 0;
        return g instanceof Promise ? g.then((y) => (m && (m.issues = y.issues.length ? rl(y.issues) : Ku), y)) : (m && (m.issues = g.issues.length ? rl(g.issues) : Ku), g);
      };
      e._zod.parse = a, e._zod.run === o && (e._zod.run = a);
    });
  }
};
function cb() {
  return lb;
}
function ub(e, t) {
  const r = e[Ll]?.backEdges;
  return r !== void 0 && ch(t) && r.has(t);
}
var fb = () => {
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
        return `Invalid input: expected ${i(s.expected)}, received ${i(Lg(s.input), s.input)}`;
      case "invalid_value":
        return s.values.length === 1 ? `Invalid input: expected ${Ud(s.values[0])}` : `Invalid option: expected one of ${zu(s.values, "|")}`;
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
        return `Unrecognized key${s.keys.length > 1 ? "s" : ""}: ${zu(s.keys, ", ")}`;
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
function db() {
  return { localeError: fb() };
}
var Ju, hb = class {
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
function pb() {
  return new hb();
}
(Ju = globalThis).__zod_globalRegistry ?? (Ju.__zod_globalRegistry = pb());
var Ts = globalThis.__zod_globalRegistry;
function fh(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function vb(e, t) {
  return new e(fh({
    type: "string",
    ...ye(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function mb(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function gb(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function wb(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function _b(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function bb(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function yb(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function kb(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Sb(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function xb(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ab(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Eb(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Tb(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ib(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Mb(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ob(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Pb(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function zb(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Nb(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Cb(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Db(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Lb(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Rb(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Fb(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $b(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function jb(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Hb(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Bb(e, t) {
  return new e(fh({
    type: "number",
    checks: [],
    ...ye(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function Ub(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Wb(e, t) {
  return new e({
    type: "boolean",
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Zb(e) {
  return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function qb(e, t) {
  return new e({
    type: "never",
    ...ye(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Yu(e, t) {
  return new Yd({
    check: "less_than",
    ...ye(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function nl(e, t) {
  return new Yd({
    check: "less_than",
    ...ye(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Xu(e, t) {
  return new Xd({
    check: "greater_than",
    ...ye(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function il(e, t) {
  return new Xd({
    check: "greater_than",
    ...ye(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Qu(e, t) {
  return new Hw({
    check: "multiple_of",
    ...ye(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function dh(e, t) {
  return new Uw({
    check: "max_length",
    ...ye(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function na(e, t) {
  return new Ww({
    check: "min_length",
    ...ye(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function hh(e, t) {
  return new Zw({
    check: "length_equals",
    ...ye(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function Gb(e, t) {
  return new qw({
    check: "string_format",
    format: "regex",
    ...ye(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function Vb(e) {
  return new Gw({
    check: "string_format",
    format: "lowercase",
    ...ye(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Kb(e) {
  return new Vw({
    check: "string_format",
    format: "uppercase",
    ...ye(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Jb(e, t) {
  return new Kw({
    check: "string_format",
    format: "includes",
    ...ye(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function Yb(e, t) {
  return new Jw({
    check: "string_format",
    format: "starts_with",
    ...ye(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function Xb(e, t) {
  return new Yw({
    check: "string_format",
    format: "ends_with",
    ...ye(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function Vi(e) {
  return new Xw({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function Qb(e) {
  return /* @__PURE__ */ Vi((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function ey() {
  return /* @__PURE__ */ Vi((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function ty() {
  return /* @__PURE__ */ Vi((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function ry() {
  return /* @__PURE__ */ Vi((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function ny() {
  return /* @__PURE__ */ Vi((e) => Sg(e));
}
// @__NO_SIDE_EFFECTS__
function iy(e, t, r) {
  return new e({
    type: "array",
    element: t,
    ...ye(r)
  });
}
// @__NO_SIDE_EFFECTS__
function sy(e, t, r) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...ye(r)
  });
}
// @__NO_SIDE_EFFECTS__
function oy(e, t) {
  const r = /* @__PURE__ */ ay((n) => (n.addIssue = (i) => {
    if (typeof i == "string") n.issues.push(Ks(i, n.value, r._zod.def));
    else {
      const s = i;
      s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = n.value), s.inst ?? (s.inst = r), s.continue ?? (s.continue = !r._zod.def.abort), n.issues.push(Ks(s));
    }
  }, e(n.value, n)), t);
  return r;
}
// @__NO_SIDE_EFFECTS__
function ay(e, t) {
  const r = new Xt({
    check: "custom",
    ...ye(t)
  });
  return r._zod.check = e, r;
}
function Ls(e, ...t) {
  for (const r of t) for (const n of Reflect.ownKeys(r)) Object.prototype.propertyIsEnumerable.call(r, n) && Jn(e, n, r[n]);
  return e;
}
function ph(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? Ts,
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
function Vn(e, t, r, n, i) {
  const s = typeof t.unrepresentable == "function" ? t.unrepresentable({
    zodSchema: e,
    path: n.path,
    message: i
  }) : t.unrepresentable;
  if (s === "any") return !1;
  if (s === void 0 || s === "throw") throw new Error(i);
  return Object.assign(r, s), !0;
}
function Mt(e, t, r = {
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
    const u = {
      ...r,
      schemaPath: [...r.schemaPath, e],
      path: r.path
    };
    if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, u);
    else {
      const d = o.schema, p = t.processors[i.type];
      if (!p) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
      p(e, t, d, u);
    }
    const f = e._zod.parent;
    f && (o.ref || (o.ref = f), Mt(f, t, u), t.seen.get(f).isParent = !0);
  }
  const c = t.metadataRegistry.get(e);
  return c && Ls(o.schema, c), t.io === "input" && jt(e) && (delete o.schema.examples, delete o.schema.default), t.io === "input" && "_prefault" in o.schema && ((n = o.schema).default ?? (n.default = o.schema._prefault)), delete o.schema._prefault, t.seen.get(e).schema;
}
function ef(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function vh(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (e.external && e.sharedDefsExtractedFor === e.external) return;
  const n = /* @__PURE__ */ new Map();
  for (const o of e.seen.entries()) {
    const a = e.metadataRegistry.get(o[0])?.id;
    if (a) {
      const c = n.get(a);
      if (c && c !== o[0]) throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      n.set(a, o[0]);
    }
  }
  const i = (o) => {
    const a = e.target === "draft-2020-12" ? "$defs" : "definitions";
    if (e.external) {
      const d = e.external.registry.get(o[0])?.id, p = e.external.uri ?? ((h) => h);
      if (d) return { ref: p(d) };
      const v = o[1].defId ?? o[1].schema.id ?? `schema${e.counter++}`;
      return o[1].defId = v, {
        defId: v,
        ref: `${p("__shared")}#/${a}/${ef(v)}`
      };
    }
    const c = "#", u = `${c}/${a}/`;
    if (o[1] === r && !o[1].schema.id) return { ref: c };
    const f = o[1].schema.id ?? `__schema${e.counter++}`;
    return {
      defId: f,
      ref: u + ef(f)
    };
  }, s = (o) => {
    if (o[1].schema.$ref) return;
    const a = o[1], { ref: c, defId: u } = i(o);
    a.def = { ...a.schema }, u && (a.defId = u);
    const f = a.schema;
    for (const d in f) delete f[d];
    f.$ref = c;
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
      const c = e.external.registry.get(o[0])?.id;
      if (t !== o[0] && c) {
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
function mh(e) {
  const t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  const r = [];
  for (const n of t) {
    if (!n || typeof n != "object") return;
    mh(n);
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
var gh = /* @__PURE__ */ new Set([
  "type",
  "properties",
  "required",
  "additionalProperties"
]), tf = ["oneOf", "anyOf"];
function rf(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function Rl(e) {
  const t = [];
  for (const s of e) {
    if (typeof s != "object" || s.type !== "object") return null;
    for (const o in s) if (!gh.has(o)) return null;
    t.push(s);
  }
  const r = {}, n = /* @__PURE__ */ new Set();
  for (const s of t) {
    for (const o in s.properties) {
      if (Object.prototype.hasOwnProperty.call(r, o)) continue;
      const a = [];
      for (const u of t) {
        const f = u.properties?.[o] ?? rf(u);
        f != null && (a.some((d) => JSON.stringify(d) === JSON.stringify(f)) || a.push(f));
      }
      const c = a.length === 1 ? a[0] : Rl(a) ?? { allOf: a };
      Jn(r, o, c);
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
      const a = rf(o);
      a && !s.some((c) => JSON.stringify(c) === JSON.stringify(a)) && s.push(a);
    }
    s.length === 1 ? i.additionalProperties = s[0] : s.length > 1 && (i.additionalProperties = { allOf: s });
  }
  return i;
}
function ly(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (const i of gh) if (i in e) return;
  const r = t.filter((i) => tf.some((s) => Array.isArray(i[s])));
  let n = null;
  if (!r.length) n = Rl(t);
  else {
    const i = r[0], s = tf.find((c) => Array.isArray(i[c]));
    if (Object.keys(i).length !== 1) return;
    const o = t.filter((c) => c !== i), a = i[s].map((c) => Rl([...o, c]));
    if (a.some((c) => !c)) return;
    n = { [s]: a };
  }
  n && (delete e.allOf, Ls(e, n));
}
function wh(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const n = (a) => {
    const c = e.seen.get(a);
    if (c.ref === null) return;
    const u = c.def ?? c.schema, f = { ...u }, d = c.ref;
    if (c.ref = null, d) {
      n(d);
      const v = e.seen.get(d), h = v.schema;
      if (h.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (u.allOf = u.allOf ?? [], u.allOf.push(h)) : Ls(u, h), Ls(u, f), a._zod.parent === d) for (const g in u)
        g === "$ref" || g === "allOf" || g in f || delete u[g];
      if (h.$ref && v.def) for (const g in u)
        g === "$ref" || g === "allOf" || g in v.def && JSON.stringify(u[g]) === JSON.stringify(v.def[g]) && delete u[g];
    }
    const p = a._zod.parent;
    if (p && p !== d) {
      n(p);
      const v = e.seen.get(p);
      if (v?.schema.$ref && (u.$ref = v.schema.$ref, v.def))
        for (const h in u)
          h === "$ref" || h === "allOf" || h in v.def && JSON.stringify(u[h]) === JSON.stringify(v.def[h]) && delete u[h];
    }
    e.override({
      zodSchema: a,
      jsonSchema: u,
      path: c.path ?? []
    });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (const a of [...e.seen.entries()].reverse()) n(a[0]);
    if (e.target !== "openapi-3.0") for (const a of e.seen.entries()) mh(a[1].def ?? a[1].schema);
    for (const a of e.deferred) a();
    if (e.intersections.length) {
      const a = /* @__PURE__ */ new Map();
      for (const c of e.seen.values()) for (const u of [c.schema, c.def]) {
        const f = u?.allOf;
        if (!Array.isArray(f)) continue;
        const d = a.get(f);
        d ? d.push(u) : a.set(f, [u]);
      }
      for (const c of e.intersections) for (const u of a.get(c) ?? []) ly(u);
    }
  }
  const i = {};
  if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const a = e.external.registry.get(t)?.id;
    if (!a) throw new Error("Schema is missing an `id` property");
    i.$id = e.external.uri(a);
  }
  Ls(i, r.defId ? r.schema : r.def ?? r.schema);
  const s = e.metadataRegistry.get(t)?.id;
  s !== void 0 && i.id === s && delete i.id;
  const o = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external) for (const a of e.seen.entries()) {
    const c = a[1];
    c.def && c.defId && (c.def.id === c.defId && delete c.def.id, Jn(o, c.defId, c.def));
  }
  e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(o).length > 0 && (e.target === "draft-2020-12" ? i.$defs = o : i.definitions = o);
  try {
    const a = JSON.parse(JSON.stringify(i));
    return Object.defineProperty(a, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: ia(t, "input", e.processors),
          output: ia(t, "output", e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), a;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function jt(e, t) {
  const r = t ?? { seen: /* @__PURE__ */ new Set() };
  if (r.seen.has(e)) return !1;
  r.seen.add(e);
  const n = e._zod.def;
  if (n.type === "transform") return !0;
  if (n.type === "array") return jt(n.element, r);
  if (n.type === "set") return jt(n.valueType, r);
  if (n.type === "lazy") return jt(n.getter(), r);
  if (n.type === "promise" || n.type === "optional" || n.type === "nonoptional" || n.type === "nullable" || n.type === "readonly" || n.type === "default" || n.type === "prefault" || n.type === "catch") return jt(n.innerType, r);
  if (n.type === "intersection") return jt(n.left, r) || jt(n.right, r);
  if (n.type === "record" || n.type === "map") return jt(n.keyType, r) || jt(n.valueType, r);
  if (n.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : jt(n.in, r) || jt(n.out, r);
  if (n.type === "object") {
    for (const i in n.shape) if (jt(n.shape[i], r)) return !0;
    return !1;
  }
  if (n.type === "union") {
    for (const i of n.options) if (jt(i, r)) return !0;
    return !1;
  }
  if (n.type === "tuple") {
    for (const i of n.items) if (jt(i, r)) return !0;
    return !!(n.rest && jt(n.rest, r));
  }
  return !1;
}
var cy = (e, t = {}) => (r) => {
  const n = ph({
    ...r,
    processors: t
  });
  return Mt(e, n), vh(n, e), wh(n, e);
}, ia = (e, t, r = {}) => (n) => {
  const { libraryOptions: i, target: s } = n ?? {}, o = ph({
    ...i ?? {},
    target: s,
    io: t,
    processors: r
  });
  return Mt(e, o), vh(o, e), wh(o, e);
}, Hi = (e, t, r) => {
  (e[t] === void 0 || r > e[t]) && (e[t] = r);
}, Bi = (e, t, r) => {
  (e[t] === void 0 || r < e[t]) && (e[t] = r);
}, nf = (e, t) => {
  Hi(e, "minimum", t), Bi(e, "maximum", t);
}, _h = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, bh = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, yh = (e, t) => {
  e.mime = e.mime ? e.mime.filter((r) => t.includes(r)) : [...t];
}, kh = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, sf = (e, t) => Hi(e, "minimum", t.minimum), of = (e, t) => Bi(e, "maximum", t.maximum), af = (e) => (t, r) => {
  kh(t, r.format);
  const [n, i] = e[r.format];
  Hi(t, "minimum", n), Bi(t, "maximum", i);
}, uy = {
  greater_than: (e, t) => Hi(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => Bi(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => _h(e, t.value),
  number_format: af(Wd),
  bigint_format: af(Tg),
  min_length: sf,
  max_length: of,
  length_equals: (e, t) => nf(e, t.length),
  min_size: sf,
  max_size: of,
  size_equals: (e, t) => nf(e, t.size),
  string_format: (e, t) => {
    kh(e, t.format), t.pattern && bh(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => yh(e, t.mime)
};
function Mr(e) {
  const t = {}, r = e._zod.def, n = e._zod.traits.has("$ZodCheck") ? [e, ...r.checks ?? []] : r.checks ?? [];
  for (const s of n) uy[s._zod.def.check]?.(t, s._zod.def);
  const i = e._zod.bag;
  i.minimum !== void 0 && Hi(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && Hi(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && Bi(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && Bi(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && _h(t, i.multipleOf), i.format !== void 0 && (t.format ?? (t.format = i.format), i.format.includes("int") && (t.isInt = !0)), i.mime && yh(t, i.mime);
  for (const s of i.patterns ?? []) bh(t, s);
  return t;
}
var fy = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
}, dy = /* @__PURE__ */ new Map([[ih, Iw], [$c, Mw]]), Sh = (e) => dy.get(e) ?? e, hy = (e, t, r, n) => {
  const i = r;
  i.type = "string";
  const { minimum: s, maximum: o, format: a, patterns: c, contentEncoding: u, laxFormat: f } = Mr(e);
  if (typeof s == "number" && (i.minLength = s), typeof o == "number" && (i.maxLength = o), a && (i.format = fy[a] ?? a, i.format === "" && delete i.format, (a === "time" || f) && delete i.format), u && (i.contentEncoding = u), c && c.size > 0) {
    const d = [...c].map(Sh);
    d.length === 1 ? i.pattern = d[0].source : d.length > 1 && (i.allOf = [...d.map((p) => ({
      ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
      pattern: p.source
    }))]);
  }
}, py = (e, t, r, n) => {
  const i = r, { minimum: s, maximum: o, multipleOf: a, exclusiveMaximum: c, exclusiveMinimum: u, isInt: f } = Mr(e);
  i.type = f ? "integer" : "number";
  const d = typeof u == "number" && u >= (s ?? Number.NEGATIVE_INFINITY), p = typeof c == "number" && c <= (o ?? Number.POSITIVE_INFINITY), v = t.target === "draft-04" || t.target === "openapi-3.0";
  if (d ? v ? (i.minimum = u, i.exclusiveMinimum = !0) : i.exclusiveMinimum = u : typeof s == "number" && (i.minimum = s), p ? v ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof o == "number" && (i.maximum = o), a) {
    const h = /* @__PURE__ */ new Set();
    for (const y of a) Number.isFinite(y) && y !== 0 ? h.add(Math.abs(y)) : Vn(e, t, i, n, `A multipleOf divisor of ${y} cannot be represented in JSON Schema`);
    const [g, ...m] = h;
    g !== void 0 && (i.multipleOf = g), m.length && (i.allOf = [...i.allOf ?? [], ...m.map((y) => ({ multipleOf: y }))]);
  }
}, vy = (e, t, r, n) => {
  r.type = "boolean";
}, my = (e, t, r, n) => {
  r.not = {};
}, gy = (e, t, r, n) => {
}, wy = (e, t, r, n) => {
  const i = e._zod.def, s = Pl(i.entries);
  if (s.length === 0) {
    r.not = {};
    return;
  }
  s.every((o) => typeof o == "number") && (r.type = "number"), s.every((o) => typeof o == "string") && (r.type = "string"), r.enum = s;
}, _y = (e, t, r, n) => {
  const i = e._zod.def;
  if (i.values.length === 0) {
    r.not = {};
    return;
  }
  const s = [];
  for (const o of i.values) if (o === void 0) {
    if (Vn(e, t, r, n, "Literal `undefined` cannot be represented in JSON Schema")) return;
  } else if (typeof o == "bigint") {
    if (Vn(e, t, r, n, "BigInt literals cannot be represented in JSON Schema")) return;
    s.push(Number(o));
  } else s.push(o);
  if (s.length !== 0)
    if (s.length === 1) {
      const o = s[0];
      r.type = o === null ? "null" : typeof o, t.target === "draft-04" || t.target === "openapi-3.0" ? r.enum = [o] : r.const = o;
    } else
      s.every((o) => typeof o == "number") && (r.type = "number"), s.every((o) => typeof o == "string") && (r.type = "string"), s.every((o) => typeof o == "boolean") && (r.type = "boolean"), s.every((o) => o === null) && (r.type = "null"), r.enum = s;
}, by = (e, t, r, n) => {
  Vn(e, t, r, n, "Custom types cannot be represented in JSON Schema");
}, yy = (e, t, r, n) => {
  Vn(e, t, r, n, "Transforms cannot be represented in JSON Schema");
}, ky = (e, t, r, n) => {
  const i = r, s = e._zod.def, { minimum: o, maximum: a } = Mr(e);
  typeof o == "number" && (i.minItems = o), typeof a == "number" && (i.maxItems = a), i.type = "array", i.items = Mt(s.element, t, {
    ...n,
    path: [...n.path, "items"]
  });
};
function sa(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? sa(t.out) : t.type === "catch" ? sa(t.innerType) : e._zod.optin;
}
var Sy = (e, t, r, n) => {
  const i = r, s = e._zod.def, o = s.shape;
  if (Object.getOwnPropertySymbols(o).length && Vn(e, t, i, n, "Symbol keys cannot be represented in JSON Schema")) return;
  i.type = "object", i.properties = {};
  for (const c in o) Jn(i.properties, c, Mt(o[c], t, {
    ...n,
    path: [
      ...n.path,
      "properties",
      c
    ]
  }));
  const a = [];
  for (const c of Object.keys(o)) {
    const u = s.shape[c];
    (t.io === "input" ? sa(u) === void 0 : u._zod.optout === void 0) && a.push(c);
  }
  a.length > 0 && (i.required = a), s.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : s.catchall ? s.catchall && (i.additionalProperties = Mt(s.catchall, t, {
    ...n,
    path: [...n.path, "additionalProperties"]
  })) : t.io === "output" && (i.additionalProperties = !1);
}, xy = (e, t, r, n) => {
  const i = e._zod.def, s = i.inclusive === !1, o = i.options.map((a, c) => Mt(a, t, {
    ...n,
    path: [
      ...n.path,
      s ? "oneOf" : "anyOf",
      c
    ]
  }));
  s ? r.oneOf = o : r.anyOf = o;
}, Ay = (e, t, r, n) => {
  const i = e._zod.def, s = Mt(i.left, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      0
    ]
  }), o = Mt(i.right, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      1
    ]
  }), a = (u) => "allOf" in u && Object.keys(u).length === 1, c = [...a(s) ? s.allOf : [s], ...a(o) ? o.allOf : [o]];
  r.allOf = c, t.intersections.push(c);
};
function Fl(e, t, r) {
  if (t.$ref) {
    if (r.has(t)) return t;
    r.add(t);
    const h = e.get(t)?.def;
    if (!h) return t;
    const g = Fl(e, h, r);
    return g === h ? t : g;
  }
  for (const h of ["anyOf", "oneOf"]) {
    const g = t[h];
    if (!Array.isArray(g)) continue;
    const m = g.map((y) => Fl(e, y, r));
    m.some((y, A) => y !== g[A]) && (t = {
      ...t,
      [h]: m
    });
  }
  const n = Array.isArray(t.type) ? t.type : [t.type], i = !n.includes("string") && n.some((h) => h === "number" || h === "integer"), s = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!i && !s?.some((h) => typeof h == "number")) return t;
  const { minimum: o, maximum: a, exclusiveMinimum: c, exclusiveMaximum: u, multipleOf: f, format: d, id: p, ...v } = t;
  return v.enum ? v.enum = v.enum.map((h) => typeof h == "number" ? String(h) : h) : typeof v.const == "number" && (v.const = String(v.const)), i && (v.type = "string", s || (v.pattern = (n.includes("number") ? Lc : Rw).source)), v;
}
var $l = /* @__PURE__ */ new WeakMap();
function Ey(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
  const r = /* @__PURE__ */ new Map();
  for (const n of $l.get(e) ?? []) {
    const i = e.seen.get(n), s = (i?.def ?? i?.schema)?.propertyNames;
    if (!s || s === !0 || r.has(s)) continue;
    const o = Fl(t, s, /* @__PURE__ */ new Set());
    o !== s && r.set(s, o);
  }
  if (r.size)
    for (const n of e.seen.values()) for (const i of [n.schema, n.def]) {
      const s = i && r.get(i.propertyNames);
      s && (i.propertyNames = s);
    }
}
var Ty = (e, t, r, n) => {
  const i = r, s = e._zod.def;
  i.type = "object";
  const o = s.keyType, a = Mr(o).patterns;
  if (s.mode === "loose" && a && a.size > 0) {
    const f = Mt(s.valueType, t, {
      ...n,
      path: [
        ...n.path,
        "patternProperties",
        "*"
      ]
    });
    i.patternProperties = {};
    for (const d of a) Jn(i.patternProperties, Sh(d).source, f);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      i.propertyNames = Mt(s.keyType, t, {
        ...n,
        path: [...n.path, "propertyNames"]
      });
      let f = $l.get(t);
      f || (f = [], $l.set(t, f), t.deferred.push(() => Ey(t))), f.push(e);
    }
    i.additionalProperties = Mt(s.valueType, t, {
      ...n,
      path: [...n.path, "additionalProperties"]
    });
  }
  const c = o._zod.values, u = t.io === "input" && sa(s.valueType) !== void 0;
  if (c && !s.partial && !u) {
    const f = [...c].filter((d) => typeof d == "string" || typeof d == "number");
    f.length > 0 && (i.required = f.map(String));
  }
}, Iy = (e, t, r, n) => {
  const i = e._zod.def, s = Mt(i.innerType, t, n), o = t.seen.get(e);
  t.target === "openapi-3.0" ? (o.ref = i.innerType, r.nullable = !0) : r.anyOf = [s, { type: "null" }];
}, My = (e, t, r, n) => {
  const i = e._zod.def;
  Mt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, jc = /* @__PURE__ */ Symbol();
function xh(e, t, r, n, i) {
  let s = !1;
  const o = JSON.stringify(e, (a, c) => typeof c != "bigint" ? c : (s = !0, null));
  return s ? (Vn(t, r, n, i, "BigInt defaults cannot be represented in JSON Schema"), jc) : JSON.parse(o);
}
var Oy = (e, t, r, n) => {
  const i = e._zod.def;
  Mt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  const o = xh(i.defaultValue, e, t, r, n);
  o !== jc && (r.default = o);
}, Py = (e, t, r, n) => {
  const i = e._zod.def;
  Mt(i.innerType, t, n);
  const s = t.seen.get(e);
  if (s.ref = i.innerType, t.io !== "input") return;
  const o = xh(i.defaultValue, e, t, r, n);
  o !== jc && (r._prefault = o);
}, zy = (e, t, r, n) => {
  const i = e._zod.def;
  Mt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  let o;
  try {
    o = i.catchValue(void 0);
  } catch {
    Vn(e, t, r, n, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  r.default = o;
}, Ny = (e, t, r, n) => {
  const i = e._zod.def, s = i.in._zod.traits.has("$ZodTransform"), o = t.io === "input" ? s ? i.out : i.in : i.out;
  Mt(o, t, n);
  const a = t.seen.get(e);
  a.ref = o;
}, Cy = (e, t, r, n) => {
  const i = e._zod.def;
  Mt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType, r.readOnly = !0;
}, Ah = (e, t, r, n) => {
  const i = e._zod.def;
  Mt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, lf = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function Ao(e, t, r) {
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
var Dy = (e, t) => {
  Kg.init(e, t), e.name = "ZodError";
  const r = Object.getPrototypeOf(e);
  lf.has(r) || (lf.add(r), Ao(r, "format", (n) => (i) => Xg(n, i)), Ao(r, "flatten", (n) => (i) => Yg(n, i)), Ao(r, "addIssue", (n) => (i) => {
    n.issues.push(i), n.message = JSON.stringify(n.issues, zl, 2);
  }), Ao(r, "addIssues", (n) => (i) => {
    n.issues.push(...i), n.message = JSON.stringify(n.issues, zl, 2);
  }), Object.defineProperty(r, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, gr = /* @__PURE__ */ B("ZodError", Dy, void 0, { Parent: Error }), Ly = /* @__PURE__ */ zc(gr), Ry = /* @__PURE__ */ Nc(gr), Fy = /* @__PURE__ */ Cc(gr), $y = /* @__PURE__ */ Dc(gr), jy = /* @__PURE__ */ iw(gr), Hy = /* @__PURE__ */ sw(gr), By = /* @__PURE__ */ ow(gr), Uy = /* @__PURE__ */ aw(gr), Wy = /* @__PURE__ */ lw(gr), Zy = /* @__PURE__ */ cw(gr), qy = /* @__PURE__ */ uw(gr), Gy = /* @__PURE__ */ fw(gr);
function Vy() {
  zr.localeError || Qr(db());
}
function Ta() {
  zr.memoizer || Qr({ memoizer: cb() });
}
var bt = /* @__PURE__ */ B("ZodType", (e, t) => (Vy(), _t.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    const t = this.def;
    return this.clone(or(t, { checks: [...t.checks ?? [], ...e.map((r) => typeof r == "function" ? { _zod: {
      check: r,
      def: { check: "custom" },
      onattach: []
    } } : r)] }), { parent: !0 });
  },
  with(...e) {
    return this.check(...e);
  },
  clone(e, t) {
    return Yn(this, e, t);
  },
  brand() {
    return this;
  },
  register(e, t) {
    return e.add(this, t), this;
  },
  refine(e, t) {
    return this.check(Zk(e, t));
  },
  superRefine(e, t) {
    return this.check(qk(e, t));
  },
  overwrite(e) {
    return this.check(/* @__PURE__ */ Vi(e));
  },
  optional() {
    return ff(this);
  },
  exactOptional() {
    return zk(this);
  },
  nullable() {
    return df(this);
  },
  nullish() {
    return ff(df(this));
  },
  nonoptional(e) {
    return Fk(this, e);
  },
  array() {
    return fr(this);
  },
  or(e) {
    return Ek([this, e]);
  },
  and(e) {
    return Ik(this, e);
  },
  transform(e) {
    return hf(this, Pk(e));
  },
  default(e) {
    return Dk(this, e);
  },
  prefault(e) {
    return Rk(this, e);
  },
  catch(e) {
    return jk(this, e);
  },
  pipe(e) {
    return hf(this, e);
  },
  readonly() {
    return Uk(this);
  },
  describe(e) {
    const t = this.clone();
    return Ts.add(t, { description: e }), t;
  },
  meta(...e) {
    if (e.length === 0) return Ts.get(this);
    const t = this.clone();
    return Ts.add(t, e[0]), t;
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
    return qd(this, "~standard", {
      ...eh(this),
      jsonSchema: {
        input: ia(this, "input"),
        output: ia(this, "output")
      }
    });
  },
  set "~standard"(e) {
    Gn(this, "~standard", e);
  },
  parse: function e(t, r) {
    return Ly(this, t, r, { callee: e });
  },
  parseAsync: async function e(t, r) {
    return await Ry(this, t, r, { callee: e });
  },
  safeParse(e, t) {
    return Fy(this, e, t);
  },
  async safeParseAsync(e, t) {
    return $y(this, e, t);
  },
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(e) {
    Gn(this, "spa", e);
  },
  validate(e, t) {
    return tw(this, e, t);
  },
  validateAsync(e, t) {
    return nw(this, e, t);
  },
  encode: function e(t, r) {
    return jy(this, t, r, { callee: e });
  },
  decode: function e(t, r) {
    return Hy(this, t, r, { callee: e });
  },
  encodeAsync: async function e(t, r) {
    return await By(this, t, r, { callee: e });
  },
  decodeAsync: async function e(t, r) {
    return await Uy(this, t, r, { callee: e });
  },
  safeEncode(e, t) {
    return Wy(this, e, t);
  },
  safeDecode(e, t) {
    return Zy(this, e, t);
  },
  async safeEncodeAsync(e, t) {
    return qy(this, e, t);
  },
  async safeDecodeAsync(e, t) {
    return Gy(this, e, t);
  },
  toJSONSchema(e) {
    return cy(this, {})(e);
  },
  get description() {
    return Ts.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
}), Eh = /* @__PURE__ */ B("_ZodString", (e, t) => {
  Fc.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => hy(e, r, n, i);
}, /* @__PURE__ */ Gd({
  format: (e) => Mr(e).format ?? null,
  minLength: (e) => Mr(e).minimum ?? null,
  maxLength: (e) => Mr(e).maximum ?? null
}, {
  regex(...e) {
    return this.check(/* @__PURE__ */ Gb(...e));
  },
  includes(...e) {
    return this.check(/* @__PURE__ */ Jb(...e));
  },
  startsWith(...e) {
    return this.check(/* @__PURE__ */ Yb(...e));
  },
  endsWith(...e) {
    return this.check(/* @__PURE__ */ Xb(...e));
  },
  min(...e) {
    return this.check(/* @__PURE__ */ na(...e));
  },
  max(...e) {
    return this.check(/* @__PURE__ */ dh(...e));
  },
  length(...e) {
    return this.check(/* @__PURE__ */ hh(...e));
  },
  nonempty(...e) {
    return this.check(/* @__PURE__ */ na(1, ...e));
  },
  lowercase(e) {
    return this.check(/* @__PURE__ */ Vb(e));
  },
  uppercase(e) {
    return this.check(/* @__PURE__ */ Kb(e));
  },
  trim() {
    return this.check(/* @__PURE__ */ ey());
  },
  normalize(...e) {
    return this.check(/* @__PURE__ */ Qb(...e));
  },
  toLowerCase() {
    return this.check(/* @__PURE__ */ ty());
  },
  toUpperCase() {
    return this.check(/* @__PURE__ */ ry());
  },
  slugify() {
    return this.check(/* @__PURE__ */ ny());
  }
})), Ky = /* @__PURE__ */ B("ZodString", (e, t) => {
  Fc.init(e, t), Eh.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ mb(ek, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ kb(rk, e));
  },
  jwt(e) {
    return this.check(/* @__PURE__ */ Rb(gk, e));
  },
  emoji(e) {
    return this.check(/* @__PURE__ */ Sb(nk, e));
  },
  guid(e) {
    return this.check(/* @__PURE__ */ gb(tk, e));
  },
  uuid(e) {
    return this.check(/* @__PURE__ */ wb(Eo, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ _b(Eo, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ bb(Eo, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ yb(Eo, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ xb(ik, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ Ab(sk, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ Eb(ok, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ Tb(ak, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ Cb(pk, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ Db(vk, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ Ib(lk, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ Mb(ck, e));
  },
  ipv4(e) {
    return this.check(/* @__PURE__ */ Ob(uk, e));
  },
  ipv6(e) {
    return this.check(/* @__PURE__ */ Pb(fk, e));
  },
  cidrv4(e) {
    return this.check(/* @__PURE__ */ zb(dk, e));
  },
  cidrv6(e) {
    return this.check(/* @__PURE__ */ Nb(hk, e));
  },
  e164(e) {
    return this.check(/* @__PURE__ */ Lb(mk, e));
  },
  datetime(e) {
    return this.check(/* @__PURE__ */ Fb(Jy, e));
  },
  date(e) {
    return this.check(/* @__PURE__ */ $b(Yy, e));
  },
  time(e) {
    return this.check(/* @__PURE__ */ jb(Xy, e));
  },
  duration(e) {
    return this.check(/* @__PURE__ */ Hb(Qy, e));
  }
});
function Re(e) {
  return /* @__PURE__ */ vb(Ky, e);
}
var yt = /* @__PURE__ */ B("ZodStringFormat", (e, t) => {
  dt.init(e, t), Eh.init(e, t);
}), Jy = /* @__PURE__ */ B("ZodISODateTime", (e, t) => {
  w_.init(e, t), yt.init(e, t);
}), Yy = /* @__PURE__ */ B("ZodISODate", (e, t) => {
  __.init(e, t), yt.init(e, t);
}), Xy = /* @__PURE__ */ B("ZodISOTime", (e, t) => {
  b_.init(e, t), yt.init(e, t);
}), Qy = /* @__PURE__ */ B("ZodISODuration", (e, t) => {
  y_.init(e, t), yt.init(e, t);
}), ek = /* @__PURE__ */ B("ZodEmail", (e, t) => {
  i_.init(e, t), yt.init(e, t);
}), tk = /* @__PURE__ */ B("ZodGUID", (e, t) => {
  r_.init(e, t), yt.init(e, t);
}), Eo = /* @__PURE__ */ B("ZodUUID", (e, t) => {
  n_.init(e, t), yt.init(e, t);
}), rk = /* @__PURE__ */ B("ZodURL", (e, t) => {
  u_.init(e, t), yt.init(e, t);
}), nk = /* @__PURE__ */ B("ZodEmoji", (e, t) => {
  f_.init(e, t), yt.init(e, t);
}), ik = /* @__PURE__ */ B("ZodNanoID", (e, t) => {
  d_.init(e, t), yt.init(e, t);
}), sk = /* @__PURE__ */ B("ZodCUID", (e, t) => {
  h_.init(e, t), yt.init(e, t);
}), ok = /* @__PURE__ */ B("ZodCUID2", (e, t) => {
  p_.init(e, t), yt.init(e, t);
}), ak = /* @__PURE__ */ B("ZodULID", (e, t) => {
  v_.init(e, t), yt.init(e, t);
}), lk = /* @__PURE__ */ B("ZodXID", (e, t) => {
  m_.init(e, t), yt.init(e, t);
}), ck = /* @__PURE__ */ B("ZodKSUID", (e, t) => {
  g_.init(e, t), yt.init(e, t);
}), uk = /* @__PURE__ */ B("ZodIPv4", (e, t) => {
  k_.init(e, t), yt.init(e, t);
}), fk = /* @__PURE__ */ B("ZodIPv6", (e, t) => {
  x_.init(e, t), yt.init(e, t);
}), dk = /* @__PURE__ */ B("ZodCIDRv4", (e, t) => {
  A_.init(e, t), yt.init(e, t);
}), hk = /* @__PURE__ */ B("ZodCIDRv6", (e, t) => {
  T_.init(e, t), yt.init(e, t);
}), pk = /* @__PURE__ */ B("ZodBase64", (e, t) => {
  I_.init(e, t), yt.init(e, t);
}), vk = /* @__PURE__ */ B("ZodBase64URL", (e, t) => {
  O_.init(e, t), yt.init(e, t);
}), mk = /* @__PURE__ */ B("ZodE164", (e, t) => {
  P_.init(e, t), yt.init(e, t);
}), gk = /* @__PURE__ */ B("ZodJWT", (e, t) => {
  N_.init(e, t), yt.init(e, t);
}), Th = /* @__PURE__ */ B("ZodNumber", (e, t) => {
  sh.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => py(e, r, n, i), e.isFinite = !0;
}, /* @__PURE__ */ Gd({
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
    return this.check(/* @__PURE__ */ Xu(e, t));
  },
  gte(e, t) {
    return this.check(/* @__PURE__ */ il(e, t));
  },
  min(e, t) {
    return this.check(/* @__PURE__ */ il(e, t));
  },
  lt(e, t) {
    return this.check(/* @__PURE__ */ Yu(e, t));
  },
  lte(e, t) {
    return this.check(/* @__PURE__ */ nl(e, t));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ nl(e, t));
  },
  int(e) {
    return this.check(cf(e));
  },
  safe(e) {
    return this.check(cf(e));
  },
  positive(e) {
    return this.check(/* @__PURE__ */ Xu(0, e));
  },
  nonnegative(e) {
    return this.check(/* @__PURE__ */ il(0, e));
  },
  negative(e) {
    return this.check(/* @__PURE__ */ Yu(0, e));
  },
  nonpositive(e) {
    return this.check(/* @__PURE__ */ nl(0, e));
  },
  multipleOf(e, t) {
    return this.check(/* @__PURE__ */ Qu(e, t));
  },
  step(e, t) {
    return this.check(/* @__PURE__ */ Qu(e, t));
  },
  finite() {
    return this;
  }
}));
function Cn(e) {
  return /* @__PURE__ */ Bb(Th, e);
}
var wk = /* @__PURE__ */ B("ZodNumberFormat", (e, t) => {
  C_.init(e, t), Th.init(e, t);
});
function cf(e) {
  return /* @__PURE__ */ Ub(wk, e);
}
var _k = /* @__PURE__ */ B("ZodBoolean", (e, t) => {
  D_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => vy(e, r, n, i);
});
function Br(e) {
  return /* @__PURE__ */ Wb(_k, e);
}
var bk = /* @__PURE__ */ B("ZodUnknown", (e, t) => {
  L_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => gy(e, r, n, i);
});
function oa() {
  return /* @__PURE__ */ Zb(bk);
}
var yk = /* @__PURE__ */ B("ZodNever", (e, t) => {
  R_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => my(e, r, n, i);
});
function kk(e) {
  return /* @__PURE__ */ qb(yk, e);
}
var Sk = /* @__PURE__ */ B("ZodArray", (e, t) => {
  Ta(), j_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => ky(e, r, n, i), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ na(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ na(1, e));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ dh(e, t));
  },
  length(e, t) {
    return this.check(/* @__PURE__ */ hh(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function fr(e, t) {
  return /* @__PURE__ */ iy(Sk, e, t);
}
var xk = /* @__PURE__ */ B("ZodObject", (e, t) => {
  Ta(), U_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Sy(e, r, n, i), Hg(e, "shape", (r) => r._zod.def.shape, !1);
}, {
  keyof() {
    return aa(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(or(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(or(this._zod.def, { catchall: oa() }));
  },
  loose() {
    return this.clone(or(this._zod.def, { catchall: oa() }));
  },
  strict() {
    return this.clone(or(this._zod.def, { catchall: kk() }));
  },
  strip() {
    return this.clone(or(this._zod.def, { catchall: void 0 }));
  },
  extend(e) {
    return Og(this, e);
  },
  safeExtend(e) {
    return Pg(this, e);
  },
  merge(e) {
    return zg(this, e);
  },
  pick(e) {
    return Ig(this, e);
  },
  omit(e) {
    return Mg(this, e);
  },
  partial(...e) {
    return Nu(Ih, this, e[0]);
  },
  exactPartial(...e) {
    return Nu(Mh, this, e[0], "exactPartial");
  },
  required(...e) {
    return Ng(Oh, this, e[0]);
  }
});
function zt(e, t) {
  const r = {
    type: "object",
    shape: e ?? {},
    ...ye(t)
  };
  return new xk(r);
}
var Ak = /* @__PURE__ */ B("ZodUnion", (e, t) => {
  W_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => xy(e, r, n, i), e.options = t.options;
});
function Ek(e, t) {
  return new Ak({
    type: "union",
    options: e,
    ...ye(t)
  });
}
var Tk = /* @__PURE__ */ B("ZodIntersection", (e, t) => {
  Z_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ay(e, r, n, i);
});
function Ik(e, t) {
  return new Tk({
    type: "intersection",
    left: e,
    right: t
  });
}
var uf = /* @__PURE__ */ B("ZodRecord", (e, t) => {
  Ta(), q_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ty(e, r, n, i), e.keyType = t.keyType, e.valueType = t.valueType;
});
function Ia(e, t, r) {
  return !t || !t._zod ? new uf({
    type: "record",
    keyType: Re(),
    valueType: e,
    ...ye(t)
  }) : new uf({
    type: "record",
    keyType: e,
    valueType: t,
    ...ye(r)
  });
}
var jl = /* @__PURE__ */ B("ZodEnum", (e, t) => {
  G_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (n, i, s) => wy(e, n, i, s), e.enum = t.entries, e.options = [...e._zod.values];
  const r = new Set(Object.keys(t.entries));
  e.extract = (n, i) => {
    const s = {};
    for (const o of n) if (r.has(o)) s[o] = t.entries[o];
    else throw new Error(`Key ${o} not found in enum`);
    return new jl({
      ...t,
      checks: [],
      ...ye(i),
      entries: s
    });
  }, e.exclude = (n, i) => {
    const s = { ...t.entries };
    for (const o of n) if (r.has(o)) delete s[o];
    else throw new Error(`Key ${o} not found in enum`);
    return new jl({
      ...t,
      checks: [],
      ...ye(i),
      entries: s
    });
  };
});
function aa(e, t) {
  const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
  return new jl({
    type: "enum",
    entries: r,
    ...ye(t)
  });
}
var Mk = /* @__PURE__ */ B("ZodLiteral", (e, t) => {
  V_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => _y(e, r, n, i), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
    if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
    return t.values[0];
  } });
});
function Hl(e, t) {
  return new Mk({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...ye(t)
  });
}
var Ok = /* @__PURE__ */ B("ZodTransform", (e, t) => {
  Ta(), K_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => yy(e, r, n, i), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new Vd(e.constructor.name);
    r.addIssue = (s) => {
      if (typeof s == "string") r.issues.push(Ks(s, r.value, t));
      else {
        const o = s;
        o.fatal && (o.continue = !1), o.code ?? (o.code = "custom"), "input" in o || (o.input = r.value), o.inst ?? (o.inst = e), r.issues.push(Ks(o));
      }
    };
    const i = t.transform(r.value, r);
    return i instanceof Promise ? i.then((s) => (r.value = s, r)) : (r.value = i, r);
  };
});
function Pk(e) {
  return new Ok({
    type: "transform",
    transform: e
  });
}
var Ih = /* @__PURE__ */ B("ZodOptional", (e, t) => {
  lh.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ah(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function ff(e) {
  return new Ih({
    type: "optional",
    innerType: e
  });
}
var Mh = /* @__PURE__ */ B("ZodExactOptional", (e, t) => {
  J_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ah(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function zk(e) {
  return new Mh({
    type: "optional",
    innerType: e
  });
}
var Nk = /* @__PURE__ */ B("ZodNullable", (e, t) => {
  Y_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Iy(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function df(e) {
  return new Nk({
    type: "nullable",
    innerType: e
  });
}
var Ck = /* @__PURE__ */ B("ZodDefault", (e, t) => {
  X_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Oy(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Dk(e, t) {
  return new Ck({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Bd(t);
    }
  });
}
var Lk = /* @__PURE__ */ B("ZodPrefault", (e, t) => {
  Q_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Py(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Rk(e, t) {
  return new Lk({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Bd(t);
    }
  });
}
var Oh = /* @__PURE__ */ B("ZodNonOptional", (e, t) => {
  eb.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => My(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Fk(e, t) {
  return new Oh({
    type: "nonoptional",
    innerType: e,
    ...ye(t)
  });
}
var $k = /* @__PURE__ */ B("ZodCatch", (e, t) => {
  tb.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => zy(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function jk(e, t) {
  return new $k({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : Ug(t)
  });
}
var Hk = /* @__PURE__ */ B("ZodPipe", (e, t) => {
  rb.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ny(e, r, n, i), e.in = t.in, e.out = t.out;
});
function hf(e, t) {
  return new Hk({
    type: "pipe",
    in: e,
    out: t
  });
}
var Bk = /* @__PURE__ */ B("ZodReadonly", (e, t) => {
  nb.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Cy(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Uk(e) {
  return new Bk({
    type: "readonly",
    innerType: e
  });
}
var Wk = /* @__PURE__ */ B("ZodCustom", (e, t) => {
  ib.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => by(e, r, n, i);
});
function Zk(e, t = {}) {
  return /* @__PURE__ */ sy(Wk, e, t);
}
function qk(e, t) {
  return /* @__PURE__ */ oy(e, t);
}
var Gk = [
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
], Vk = [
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
], Kk = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
], Jk = [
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
function Bl(e) {
  return Vk.find((t) => t.id === e) || null;
}
function Ph(e) {
  if (!e || e.length > 1024 || e.startsWith("/") || e.endsWith("/") || /[\u0000-\u001f\u007f\\]/.test(e) || /^[A-Za-z]:/.test(e)) return !1;
  for (const t of e.split("/"))
    if (!t || t === "." || t === ".." || new TextEncoder().encode(t).length > 255) return !1;
  return !0;
}
var hn = Re().refine((e) => Ph(e), { message: "Path must be a safe relative package path." }).refine((e) => e.startsWith("app/"), { message: "Application paths must be under app/." }), zh = zt({
  html: hn.optional(),
  module: hn.optional(),
  worker: hn.optional(),
  variant: Ia(Re().min(1).max(64), zt({
    html: hn.optional(),
    module: hn.optional()
  })).optional()
}).refine((e) => !!(e.html || e.module || e.worker || e.variant && Object.keys(e.variant).length), { message: "Entry must define html, module, worker or at least one variant." }), Yk = zt({
  format: Hl("hmng"),
  formatVersion: Cn().int().min(1),
  id: Re().regex(/^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/, "Invalid application id.").min(3).max(128),
  name: Re().min(1).max(60),
  version: Re().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, "Invalid semantic version."),
  description: Re().max(200).optional(),
  author: Re().max(80).optional(),
  license: Re().max(40).optional(),
  homepage: Re().url().optional(),
  icon: hn.optional(),
  category: aa(Kk).optional(),
  createdAt: Re().optional(),
  entry: zh,
  runtimes: fr(Re().min(1).max(48)).min(1),
  requiredRuntimes: fr(Re().min(1).max(48)).optional(),
  window: zt({
    width: Cn().int().min(160).max(8192).optional(),
    height: Cn().int().min(160).max(8192).optional(),
    minWidth: Cn().int().min(120).max(8192).optional(),
    minHeight: Cn().int().min(120).max(8192).optional(),
    resizable: Br().optional()
  }).optional(),
  permissions: fr(aa(Gk)).default([]),
  network: zt({ allowedHosts: fr(Re().min(1).max(253)).max(64).optional() }).optional(),
  capabilities: zt({ wasm: zt({
    gc: Br().optional(),
    simd: Br().optional(),
    threads: Br().optional(),
    exceptions: Br().optional(),
    componentModel: Br().optional()
  }).optional() }).optional(),
  compatibility: zt({ minRuntime: Re().optional() }).optional(),
  imports: Ia(Re().min(1).max(120), Re().min(1).max(120)).optional(),
  dependencies: fr(zt({
    name: Re().min(1).max(120),
    version: Re().max(60).optional(),
    shared: Br().optional(),
    bundled: Br().optional()
  })).optional(),
  source: zt({
    languages: fr(Re()).optional(),
    adapters: fr(Re()).optional()
  }).optional(),
  build: zt({
    compiler: Re().optional(),
    compilerVersion: Re().optional(),
    builtAt: Re().optional()
  }).optional(),
  signature: zt({ path: hn.or(Hl("META-INF/signature.json")).optional() }).optional(),
  update: zt({
    feed: Re().optional(),
    channel: Re().optional()
  }).optional()
}).catchall(oa()), Xk = zt({
  id: Re().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/, "Invalid module id."),
  type: aa(Jk),
  path: hn,
  language: Re().max(40).optional(),
  entry: Br().optional(),
  dependencies: fr(Re().min(1).max(120)).optional(),
  features: Ia(Re(), Br()).optional(),
  integrity: Re().regex(/^sha256-[0-9a-f]{64}$/).optional()
}).catchall(oa()), Qk = zt({
  path: hn,
  mediaType: Re().min(1).max(120),
  size: Cn().int().min(0).optional()
}), e0 = zt({
  format: Cn().int().min(1),
  entry: zh,
  modules: fr(Xk).default([]),
  assets: fr(Qk).default([]),
  packages: fr(Re().min(1)).default([])
}), t0 = zt({
  algorithm: Hl("sha256"),
  files: Ia(Re(), zt({
    size: Cn().int().min(0),
    sha256: Re().regex(/^[0-9a-f]{64}$/)
  }))
});
function r0(e) {
  const t = Yk.safeParse(e);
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
  return Fo(r.entry).length || n.push("entry: no entry path found."), r.icon && !r.icon.startsWith("app/") && n.push("icon: must be under app/."), r.signature?.path && !r.signature.path.startsWith("META-INF/") && n.push("signature.path: must be under META-INF/."), {
    ok: n.length === 0,
    manifest: n.length ? void 0 : r,
    errors: n
  };
}
function Fo(e) {
  const t = [];
  if (e.html && t.push(e.html), e.module && t.push(e.module), e.worker && t.push(e.worker), e.variant) for (const r of Object.values(e.variant))
    r.html && t.push(r.html), r.module && t.push(r.module);
  return Array.from(new Set(t));
}
function Ma(e) {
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
function n0(e) {
  const t = e.toLowerCase();
  if (/^(text\/|application\/(json|xml|javascript|x-javascript))/.test(t)) return !0;
  if (t.includes("/")) return t === "image/svg+xml";
  const r = Ma(t);
  return /^(text\/|application\/(json|xml|javascript))/.test(r) || r === "image/svg+xml";
}
var i0 = new TextEncoder(), s0 = new TextDecoder("utf-8", { fatal: !1 });
function pf(e) {
  return i0.encode(e);
}
function Ir(e) {
  return s0.decode(e);
}
function o0(e) {
  let t = "";
  for (let r = 0; r < e.length; r++) t += e[r].toString(16).padStart(2, "0");
  return t;
}
function Js(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode.apply(null, Array.from(e.subarray(n, n + 32768)));
  return btoa(t);
}
function la(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++) r[n] = t.charCodeAt(n);
  return r;
}
var _A = (() => {
  const e = /* @__PURE__ */ new Uint32Array(256);
  for (let t = 0; t < 256; t++) {
    let r = t;
    for (let n = 0; n < 8; n++) r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
    e[t] = r >>> 0;
  }
  return e;
})();
async function vf(e) {
  const t = globalThis.crypto?.subtle;
  if (!t) throw new te("HMNG_INTEGRITY", "SHA-256 is not available in this environment.");
  const r = new Uint8Array(e.byteLength);
  r.set(e);
  const n = await t.digest("SHA-256", r.buffer);
  return o0(new Uint8Array(n));
}
function a0(e, t = "path") {
  if (!Ph(e)) throw new te("HMNG_UNSAFE_PATH", `Unsafe ${t}: "${e}".`);
}
function mf(e) {
  const t = [];
  for (const r of e.replace(/\\/g, "/").split("/"))
    if (!(!r || r === "."))
      if (r === "..") {
        if (!t.length) return "";
        t.pop();
      } else t.push(r);
  return t.join("/");
}
function Nh(e, t) {
  if (t.startsWith("/")) return mf("app/" + t.replace(/^\/+/, ""));
  const r = e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "";
  return mf(r ? `${r}/${t}` : t);
}
function gf(e) {
  return String(e).replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
function l0(e, t) {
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
var ar = Uint8Array, zi = Uint16Array, c0 = Int32Array, Ch = new ar([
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
]), Dh = new ar([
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
]), u0 = new ar([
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
]), Lh = function(e, t) {
  for (var r = new zi(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
  for (var i = new c0(r[30]), n = 1; n < 30; ++n) for (var s = r[n]; s < r[n + 1]; ++s) i[s] = s - r[n] << 5 | n;
  return {
    b: r,
    r: i
  };
}, Rh = Lh(Ch, 2), Fh = Rh.b, f0 = Rh.r;
Fh[28] = 258, f0[258] = 28;
var $h = Lh(Dh, 0), d0 = $h.b, bA = $h.r, Ul = new zi(32768);
for (var ct = 0; ct < 32768; ++ct) {
  var Mn = (ct & 43690) >> 1 | (ct & 21845) << 1;
  Mn = (Mn & 52428) >> 2 | (Mn & 13107) << 2, Mn = (Mn & 61680) >> 4 | (Mn & 3855) << 4, Ul[ct] = ((Mn & 65280) >> 8 | (Mn & 255) << 8) >> 1;
}
var Rs = (function(e, t, r) {
  for (var n = e.length, i = 0, s = new zi(t); i < n; ++i) e[i] && ++s[e[i] - 1];
  var o = new zi(t);
  for (i = 1; i < t; ++i) o[i] = o[i - 1] + s[i - 1] << 1;
  var a;
  if (r) {
    a = new zi(1 << t);
    var c = 15 - t;
    for (i = 0; i < n; ++i) if (e[i])
      for (var u = i << 4 | e[i], f = t - e[i], d = o[e[i] - 1]++ << f, p = d | (1 << f) - 1; d <= p; ++d) a[Ul[d] >> c] = u;
  } else
    for (a = new zi(n), i = 0; i < n; ++i) e[i] && (a[i] = Ul[o[e[i] - 1]++] >> 15 - e[i]);
  return a;
}), no = new ar(288);
for (var ct = 0; ct < 144; ++ct) no[ct] = 8;
for (var ct = 144; ct < 256; ++ct) no[ct] = 9;
for (var ct = 256; ct < 280; ++ct) no[ct] = 7;
for (var ct = 280; ct < 288; ++ct) no[ct] = 8;
var jh = new ar(32);
for (var ct = 0; ct < 32; ++ct) jh[ct] = 5;
var h0 = /* @__PURE__ */ Rs(no, 9, 1), p0 = /* @__PURE__ */ Rs(jh, 5, 1), sl = function(e) {
  for (var t = e[0], r = 1; r < e.length; ++r) e[r] > t && (t = e[r]);
  return t;
}, xr = function(e, t, r) {
  var n = t / 8 | 0;
  return (e[n] | e[n + 1] << 8) >> (t & 7) & r;
}, ol = function(e, t) {
  var r = t / 8 | 0;
  return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (t & 7);
}, v0 = function(e) {
  return (e + 7) / 8 | 0;
}, Hc = function(e, t, r) {
  return (t == null || t < 0) && (t = 0), (r == null || r > e.length) && (r = e.length), new ar(e.subarray(t, r));
}, m0 = [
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
], ir = function(e, t, r) {
  var n = new Error(t || m0[e]);
  if (n.code = e, Error.captureStackTrace && Error.captureStackTrace(n, ir), !r) throw n;
  return n;
}, g0 = function(e, t, r, n) {
  var i = e.length, s = n ? n.length : 0, o = i * 8, a = !r, c = t.i, u = a || c != 2, f = t.f || 0, d = t.p || 0, p = t.b || 0, v = t.l, h = t.d, g = t.m, m = t.n;
  if (!i || f && !v) return a ? new ar(0) : r.subarray(0, t.b || 0);
  a && (r = new ar(i * 3));
  var y = function(He) {
    var We = r.length;
    if (He > We) {
      var Le = new ar(Math.max(We * 2, He));
      Le.set(r), r = Le;
    }
  };
  do {
    if (!v) {
      f = xr(e, d, 1);
      var A = xr(e, d + 1, 3);
      if (d += 3, A)
        if (A == 1) v = h0, h = p0, g = 9, m = 5;
        else if (A == 2) {
          var E = xr(e, d, 31) + 257, T = xr(e, d + 10, 15) + 4, j = E + xr(e, d + 5, 31) + 1;
          d += 14;
          for (var $ = new ar(j), U = new ar(19), Z = 0; Z < T; ++Z) U[u0[Z]] = xr(e, d + Z * 3, 7);
          d += T * 3;
          for (var de = sl(U), re = (1 << de) - 1, D = Rs(U, de, 1), Z = 0; Z < j; ) {
            var G = D[xr(e, d, re)];
            d += G & 15;
            var b = G >> 4;
            if (b < 16) $[Z++] = b;
            else {
              var ne = 0, pe = 0;
              for (b == 16 ? (pe = 3 + xr(e, d, 3), d += 2, ne = $[Z - 1]) : b == 17 ? (pe = 3 + xr(e, d, 7), d += 3) : b == 18 && (pe = 11 + xr(e, d, 127), d += 7); pe--; ) $[Z++] = ne;
            }
          }
          var Te = $.subarray(0, E), ie = $.subarray(E);
          g = sl(Te), m = sl(ie), v = Rs(Te, g, 1), h = Rs(ie, m, 1);
        } else ir(1);
      else {
        var b = v0(d) + 4, I = e[b - 4] | e[b - 3] << 8, k = b + I;
        if (k > i) {
          c && ir(0);
          break;
        }
        u && y(p + I), r.set(e.subarray(b, Math.min(k, b + r.length - p)), p), t.b = p += I, t.p = d = k * 8, t.f = f;
        continue;
      }
      if (d > o) {
        c && ir(0);
        break;
      }
    }
    u && y(p + 131072);
    for (var ee = (1 << g) - 1, ke = (1 << m) - 1, X = d; ; X = d) {
      var ne = v[ol(e, d) & ee], se = ne >> 4;
      if (d += ne & 15, d > o) {
        c && ir(0);
        break;
      }
      if (ne || ir(2), se < 256) r[p++] = se;
      else if (se == 256) {
        X = d, v = null;
        break;
      } else {
        var Ne = se - 254;
        if (se > 264) {
          var Z = se - 257, fe = Ch[Z];
          Ne = xr(e, d, (1 << fe) - 1) + Fh[Z], d += fe;
        }
        var xe = h[ol(e, d) & ke], Ie = xe >> 4;
        xe || ir(3), d += xe & 15;
        var ie = d0[Ie];
        if (Ie > 3) {
          var fe = Dh[Ie];
          ie += ol(e, d) & (1 << fe) - 1, d += fe;
        }
        if (d > o) {
          c && ir(0);
          break;
        }
        u && y(p + 131072);
        var qe = p + Ne;
        if (p < ie) {
          var me = s - ie, Ee = Math.min(ie, qe);
          for (me + p < 0 && ir(3); p < Ee; ++p) r[p] = n[me + p];
        }
        for (; p < qe; ++p) r[p] = r[p - ie];
      }
    }
    t.l = v, t.p = X, t.b = p, t.f = f, v && (f = 1, t.m = g, t.d = h, t.n = m);
  } while (!f && (u || p < r.length));
  return p != r.length && a ? Hc(r, 0, p) : r.subarray(0, p);
}, w0 = /* @__PURE__ */ new ar(0), Zr = function(e, t) {
  return e[t] | e[t + 1] << 8;
}, hr = function(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, Fs = function(e, t) {
  return hr(e, t) + hr(e, t + 4) * 4294967296;
};
function _0(e, t) {
  return g0(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var Wl = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), b0 = 0;
try {
  Wl.decode(w0, { stream: !0 }), b0 = 1;
} catch {
}
var y0 = function(e) {
  for (var t = "", r = 0; ; ) {
    var n = e[r++], i = (n > 127) + (n > 223) + (n > 239);
    if (r + i > e.length) return {
      s: t,
      r: Hc(e, r - 1)
    };
    i ? i == 3 ? (n = ((n & 15) << 18 | (e[r++] & 63) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) - 65536, t += String.fromCharCode(55296 | n >> 10, 56320 | n & 1023)) : i & 1 ? t += String.fromCharCode((n & 31) << 6 | e[r++] & 63) : t += String.fromCharCode((n & 15) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) : t += String.fromCharCode(n);
  }
};
function wf(e, t) {
  if (t) {
    for (var r = "", n = 0; n < e.length; n += 16384) r += String.fromCharCode.apply(null, e.subarray(n, n + 16384));
    return r;
  } else {
    if (Wl) return Wl.decode(e);
    var i = y0(e), s = i.s, r = i.r;
    return r.length && ir(8), s;
  }
}
var k0 = function(e, t) {
  return t + 30 + Zr(e, t + 26) + Zr(e, t + 28);
}, S0 = function(e, t, r) {
  return t ? wf(e) : r ? r(e) : wf(e, !0);
}, x0 = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
}, A0 = function(e, t, r) {
  var n = Zr(e, t + 28), i = Zr(e, t + 30), s = S0(e.subarray(t + 46, t + 46 + n), Zr(e, t + 8) & 2048, r), o = t + 46 + n, a = E0(e, o, i, hr(e, t + 20), hr(e, t + 24), hr(e, t + 42)), c = a[0], u = a[1], f = a[2];
  return [
    Zr(e, t + 10),
    x0(hr(e, t + 12)),
    c,
    u,
    s,
    o + i + Zr(e, t + 32),
    hr(e, t + 38),
    f
  ];
}, E0 = function(e, t, r, n, i, s) {
  var o = n == 4294967295, a = i == 4294967295, c = s == 4294967295, u = t + r;
  if (o + a + c) {
    for (; t + 4 < u; t += 4 + Zr(e, t + 2)) if (Zr(e, t) == 1) return [
      o ? Fs(e, t + 4 + 8 * a) : n,
      a ? Fs(e, t + 4) : i,
      c ? Fs(e, t + 4 + 8 * (a + o)) : s,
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
function T0(e, t) {
  for (var r = /* @__PURE__ */ Object.create(null), n = e.length, i = n - 22; hr(e, i) != 101010256; --i) (i < 0 || n - i > 65558) && ir(13);
  var s = Zr(e, i + 8), o = hr(e, i + 16);
  if (hr(e, i - 20) == 117853008) {
    var a = Fs(e, i - 12);
    hr(e, a) == 101075792 && (s = hr(e, a + 32), o = Fs(e, a + 48));
  }
  if (!s) return r;
  for (var c = t && t.filter, u = t && t.filenameDecoder, f = 0; f < s; ++f) {
    var d = A0(e, o, u), p = d[0], v = d[1], h = d[2], g = d[3], m = d[4], y = d[5], A = d[6], b = k0(e, d[7]);
    o = y, (o > n || b + h > n || p == 8 && g > h * 1032) && ir(13), (!c || c({
      name: m,
      compression: p,
      mtime: v,
      attrs: A,
      size: h,
      originalSize: g
    })) && (p ? p == 8 ? r[m] = _0(e.subarray(b, b + h), { out: new ar(g) }) : ir(14, "unknown compression type " + p) : r[m] = Hc(e, b, b + h));
  }
  return r;
}
var Bc = {
  maxEntries: 4096,
  maxFileSize: 134217728,
  maxTotalSize: 402653184,
  maxRatio: 200,
  maxPackageSize: 536870912,
  maxManifestSize: 2097152
}, I0 = 101010256, M0 = 33639248, O0 = 67324752;
function qt(e, t) {
  return e.getUint16(t, !0);
}
function On(e, t) {
  return e.getUint32(t, !0);
}
function P0(e, t = Bc) {
  if (!(e instanceof Uint8Array)) throw new te("HMNG_BAD_ZIP", "The package is not a byte buffer.");
  if (e.length < 22) throw new te("HMNG_BAD_ZIP", "The file is too small to be an HMNG package.");
  if (e.length > t.maxPackageSize) throw new te("HMNG_TOO_LARGE", `The package is ${(e.length / 1048576).toFixed(1)} MB; the limit is ${Math.round(t.maxPackageSize / 1048576)} MB.`);
  const r = new DataView(e.buffer, e.byteOffset, e.byteLength), n = Math.max(0, e.length - 65557);
  let i = -1;
  for (let y = e.length - 22; y >= n; y--) if (r.getUint32(y, !0) === I0) {
    const A = qt(r, y + 20);
    if (y + 22 + A === e.length) {
      i = y;
      break;
    }
  }
  if (i < 0) throw new te("HMNG_BAD_ZIP", "The file is not a ZIP-compatible HMNG package.");
  const s = qt(r, i + 4), o = qt(r, i + 6), a = qt(r, i + 8), c = qt(r, i + 10), u = On(r, i + 12), f = On(r, i + 16);
  if (s !== 0 || o !== 0 || a !== c) throw new te("HMNG_BAD_ZIP", "Multi-disk archives are not supported.");
  if (c === 65535 || f === 4294967295 || u === 4294967295) throw new te("HMNG_BAD_ZIP", "ZIP64 archives are not supported. Rebuild the package without ZIP64.");
  if (c > t.maxEntries) throw new te("HMNG_TOO_LARGE", `The package has ${c} entries; the limit is ${t.maxEntries}.`);
  if (f + u > i) throw new te("HMNG_BAD_ZIP", "The ZIP central directory is outside the file.");
  const d = [], p = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set();
  let h = f, g = 0;
  const m = new TextDecoder("utf-8", { fatal: !0 });
  for (let y = 0; y < c; y++) {
    if (h + 46 > e.length || On(r, h) !== M0) throw new te("HMNG_BAD_ZIP", "The ZIP central directory is damaged.");
    const A = qt(r, h + 8), b = qt(r, h + 10), I = On(r, h + 16), k = On(r, h + 20), E = On(r, h + 24), T = qt(r, h + 28), j = qt(r, h + 30), $ = qt(r, h + 32), U = On(r, h + 42);
    if (h + 46 + T + j + $ > e.length) throw new te("HMNG_BAD_ZIP", "The ZIP central directory entry is truncated.");
    let Z;
    try {
      Z = m.decode(e.subarray(h + 46, h + 46 + T));
    } catch {
      throw new te("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (A & 1) throw new te("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${Z}".`);
    if (b !== 0 && b !== 8) throw new te("HMNG_UNSUPPORTED_METHOD", `Unsupported compression method ${b} for "${Z}".`);
    if (k === 4294967295 || E === 4294967295 || U === 4294967295) throw new te("HMNG_BAD_ZIP", "ZIP64 entries are not supported.");
    if (a0(Z, "archive entry path"), p.has(Z)) throw new te("HMNG_DUPLICATE_ENTRY", `Duplicate archive entry: "${Z}".`);
    const de = Z.toLowerCase();
    if (v.has(de)) throw new te("HMNG_DUPLICATE_ENTRY", `Archive entries differ only by case: "${Z}".`);
    if (p.add(Z), v.add(de), E > t.maxFileSize) throw new te("HMNG_TOO_LARGE", `Entry "${Z}" is too large (${E} bytes).`);
    if (k > e.length) throw new te("HMNG_BAD_ZIP", `Entry "${Z}" has an invalid compressed size.`);
    if (b !== 0 && E > 0) {
      const Te = E / Math.max(k, 1);
      if (Te > t.maxRatio) throw new te("HMNG_TOO_LARGE", `Entry "${Z}" exceeds the maximum compression ratio (${Math.round(Te)}:1).`);
    }
    if (g += E, g > t.maxTotalSize) throw new te("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
    if (U + 30 > e.length || On(r, U) !== O0) throw new te("HMNG_BAD_ZIP", `The local header for "${Z}" is damaged.`);
    const re = qt(r, U + 6), D = qt(r, U + 8), G = qt(r, U + 26), ne = qt(r, U + 28);
    if (re & 1) throw new te("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${Z}".`);
    if (D !== b) throw new te("HMNG_BAD_ZIP", `Compression method mismatch for "${Z}".`);
    if (U + 30 + G + ne > e.length) throw new te("HMNG_BAD_ZIP", `The local header for "${Z}" is truncated.`);
    let pe;
    try {
      pe = m.decode(e.subarray(U + 30, U + 30 + G));
    } catch {
      throw new te("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (pe !== Z) throw new te("HMNG_BAD_ZIP", `Local and central entry names differ for "${Z}".`);
    if (U + 30 + G + ne + k > e.length) throw new te("HMNG_BAD_ZIP", `Entry "${Z}" data extends past the end of the file.`);
    d.push({
      name: Z,
      flags: A,
      method: b,
      crc32: I,
      compressedSize: k,
      uncompressedSize: E,
      localHeaderOffset: U
    }), h += 46 + T + j + $;
  }
  return {
    entries: d,
    totalUncompressed: g
  };
}
function z0(e, t, r = Bc) {
  let n;
  try {
    n = T0(e);
  } catch (s) {
    throw new te("HMNG_BAD_ZIP", `The package could not be decompressed: ${s instanceof Error ? s.message : String(s)}`);
  }
  if (Object.keys(n).length !== t.entries.length) throw new te("HMNG_BAD_ZIP", "The archive entry count changed while reading.");
  let i = 0;
  for (const s of t.entries) {
    const o = n[s.name];
    if (!(o instanceof Uint8Array)) throw new te("HMNG_BAD_ZIP", `Entry "${s.name}" is missing after extraction.`);
    if (o.byteLength !== s.uncompressedSize) throw new te("HMNG_BAD_ZIP", `Entry "${s.name}" has an unexpected size.`);
    if (i += o.byteLength, i > r.maxTotalSize) throw new te("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
  }
  return n;
}
var N0 = /^(mimetype|hmng\.json|integrity\.json|index\/.*|META-INF\/.*|app\/.*)$/;
function ca(e) {
  if (Array.isArray(e)) return e.map(ca);
  if (e && typeof e == "object") {
    const t = {};
    for (const r of Object.keys(e).sort()) {
      const n = e[r];
      n !== void 0 && (t[r] = ca(n));
    }
    return t;
  }
  return e;
}
function C0(e, t) {
  return JSON.stringify(ca(e)) === JSON.stringify(ca(t));
}
async function mi(e, t = {}) {
  const r = {
    ...Bc,
    ...t.limits || {}
  }, n = P0(e, r), i = n.entries.map((D) => D.name);
  if (i[0] !== "mimetype") throw new te("HMNG_BAD_MIMETYPE", 'The first archive entry must be "mimetype".');
  if (n.entries[0].method !== 0) throw new te("HMNG_BAD_MIMETYPE", 'The "mimetype" entry must be stored without compression.');
  for (const D of i) if (!N0.test(D)) throw new te("HMNG_UNKNOWN_ENTRY", `Unknown top-level entry in package: "${D}".`);
  if (!i.includes("hmng.json")) throw new te("HMNG_MISSING_ENTRY", 'The package is missing "hmng.json".');
  if (!i.includes("index/modules.json")) throw new te("HMNG_MISSING_ENTRY", 'The package is missing "index/modules.json".');
  if (!i.includes("integrity.json")) throw new te("HMNG_MISSING_ENTRY", 'The package is missing "integrity.json".');
  const s = z0(e, n, r), o = s.mimetype;
  if (Ir(o) !== "application/x-hummingos-package") throw new te("HMNG_BAD_MIMETYPE", 'The "mimetype" entry does not match the HMNG media type.');
  const a = s["hmng.json"];
  if (a.byteLength > r.maxManifestSize) throw new te("HMNG_TOO_LARGE", "The manifest is larger than the allowed limit.");
  let c;
  try {
    c = JSON.parse(Ir(a));
  } catch (D) {
    throw new te("HMNG_MANIFEST_INVALID", `"hmng.json" is not valid JSON: ${D instanceof Error ? D.message : String(D)}`);
  }
  if (!c || typeof c != "object" || Array.isArray(c)) throw new te("HMNG_MANIFEST_INVALID", "The manifest must be a JSON object.");
  const u = Number(c.formatVersion);
  if (Number.isFinite(u) && u > 1) throw new te("HMNG_UNSUPPORTED_VERSION", `Unsupported HMNG format version ${u}. This runtime supports version 1.`);
  const f = r0(c);
  if (!f.ok || !f.manifest) throw new te("HMNG_MANIFEST_INVALID", `The manifest is not valid: ${f.errors.join("; ")}`);
  const d = f.manifest;
  for (const D of Fo(d.entry)) if (!s[D]) throw new te("HMNG_MISSING_ENTRY", `The entry file is missing: "${D}".`);
  if (d.icon && !s[d.icon]) throw new te("HMNG_MISSING_ENTRY", `The icon file is missing: "${d.icon}".`);
  const p = s["index/modules.json"];
  let v;
  try {
    v = JSON.parse(Ir(p));
  } catch (D) {
    throw new te("HMNG_INDEX_INVALID", `"index/modules.json" is not valid JSON: ${D instanceof Error ? D.message : String(D)}`);
  }
  const h = e0.safeParse(v);
  if (!h.success) throw new te("HMNG_INDEX_INVALID", `The module index is not valid: ${h.error.issues.map((D) => D.message).join("; ")}`);
  const g = h.data;
  if (!C0(g.entry, d.entry)) throw new te("HMNG_INDEX_INVALID", "The module index entry does not match the manifest entry.");
  const m = /* @__PURE__ */ new Set();
  for (const D of g.modules) {
    if (m.has(D.id)) throw new te("HMNG_INDEX_INVALID", `Duplicate module id in the index: "${D.id}".`);
    if (m.add(D.id), !s[D.path]) throw new te("HMNG_INDEX_INVALID", `Index module file is missing: "${D.path}".`);
  }
  for (const D of g.assets) if (!s[D.path]) throw new te("HMNG_INDEX_INVALID", `Index asset file is missing: "${D.path}".`);
  const y = new Set(Fo(g.entry));
  for (const D of Fo(d.entry)) if (!y.has(D)) throw new te("HMNG_INDEX_INVALID", `The index does not list the entry file "${D}".`);
  const A = new Set(g.packages);
  for (const D of Object.keys(d.imports || {})) if (!A.has(D)) throw new te("HMNG_INDEX_INVALID", `The index packages list must include "${D}".`);
  const b = s["integrity.json"];
  let I;
  try {
    I = JSON.parse(Ir(b));
  } catch (D) {
    throw new te("HMNG_INTEGRITY", `"integrity.json" is not valid JSON: ${D instanceof Error ? D.message : String(D)}`);
  }
  const k = t0.safeParse(I);
  if (!k.success) throw new te("HMNG_INTEGRITY", "The integrity record is not valid.");
  const E = k.data, T = i.filter((D) => D !== "mimetype" && D !== "integrity.json" && !D.startsWith("META-INF/"));
  for (const D of T) {
    const G = E.files[D];
    if (!G) throw new te("HMNG_INTEGRITY", `No integrity record for "${D}".`);
    const ne = s[D];
    if (G.size !== ne.byteLength) throw new te("HMNG_INTEGRITY", `Size mismatch for "${D}".`);
    if (await vf(ne) !== G.sha256) throw new te("HMNG_INTEGRITY", `Checksum mismatch for "${D}". The package is corrupted or was changed.`);
  }
  for (const D of Object.keys(E.files)) if (!T.includes(D)) throw new te("HMNG_INTEGRITY", `The integrity record lists an unexpected file "${D}".`);
  const j = await vf(b), $ = [];
  let U = !1, Z = null, de, re;
  if (d.signature) {
    U = !0;
    const D = d.signature.path || "META-INF/signature.json", G = s[D];
    if (!G) throw new te("HMNG_SIGNATURE_INVALID", `The signature file "${D}" is missing.`);
    let ne;
    try {
      ne = JSON.parse(Ir(G));
    } catch {
      throw new te("HMNG_SIGNATURE_INVALID", "The signature file is not valid JSON.");
    }
    if (ne.algorithm !== "Ed25519") throw new te("HMNG_SIGNATURE_INVALID", `Unsupported signature algorithm "${String(ne.algorithm)}".`);
    if (!ne.publicKey || !ne.signature) throw new te("HMNG_SIGNATURE_INVALID", "The signature record is incomplete.");
    if (de = typeof ne.publisher == "string" ? ne.publisher : void 0, re = typeof ne.keyId == "string" ? ne.keyId : void 0, t.verifySignature !== !1) {
      const pe = globalThis.crypto?.subtle;
      let Te = null;
      try {
        if (!pe) throw new Error("WebCrypto is not available.");
        const ie = la(ne.publicKey), ee = la(ne.signature), ke = await pe.importKey("raw", ie, { name: "Ed25519" }, !1, ["verify"]);
        Te = await pe.verify("Ed25519", ke, ee, b);
      } catch (ie) {
        const ee = ie instanceof Error ? ie.message : String(ie);
        if (/not supported|unsupported|NotSupported|unrecognized|invalid algorithm|unknown/i.test(ee) || !pe)
          Te = null, $.push("Ed25519 signature verification is not supported by this browser. The package is signed but its publisher could not be verified here.");
        else throw new te("HMNG_SIGNATURE_INVALID", `The package signature is not valid: ${ee}`);
      }
      if (Te === !1) throw new te("HMNG_SIGNATURE_INVALID", "The package signature is not valid.");
      Z = Te;
    }
  }
  return {
    manifest: d,
    files: s,
    moduleIndex: g,
    integrity: E,
    contentHash: j,
    signed: U,
    signatureValid: Z,
    publisher: de,
    keyId: re,
    warnings: $
  };
}
var Uc = [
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
], Hh = new Set(Uc.map((e) => e.id)), _f = [
  "browser",
  "files",
  "editor",
  "console"
], D0 = [
  "browser",
  "files",
  "console",
  "settings"
], L0 = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
];
function R0(e) {
  return e.runtime === "builtin" && e.component ? e.id === "browser" ? "HummingWeb" : e.component.charAt(0).toUpperCase() + e.component.slice(1) : e.id.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app";
}
function Bh(e) {
  return e ? e.icon || e.iconFallback || `./assets/apps/${R0(e)}/img/icon.png` : "";
}
var F0 = "hummingos.custom-apps.v1", bf = "legacyCustomAppsMigratedV1", Uh = 524288, $0 = 4194304, j0 = 64;
function yf(e) {
  return L0.includes(e) ? e : "Utilities";
}
function kf(e, t) {
  const r = t[e];
  if (!r || r.byteLength > Uh) return "";
  const n = Ma(e);
  return /^image\//i.test(n) ? `data:${n};base64,${Js(r)}` : "";
}
function H0(e) {
  const t = {};
  let r = 0, n = 0;
  for (const [i, s] of Object.entries(e || {})) {
    if (typeof s != "string") continue;
    const o = String(i).replace(/\\/g, "/").replace(/^\.?\//, "");
    if (!(!o || o.includes("..") || o.startsWith("/") || /\0/.test(o)) && /\.(html?|css|js|mjs|json|txt|md|svg|png|jpe?g|webp|gif|ico|wasm)$/i.test(o)) {
      if (/\.(png|jpe?g|webp|gif|ico|wasm)$/i.test(o) && /^data:/i.test(s) ? r += Math.floor(s.length * 0.75) : r += s.length, ++n > j0) throw new Error("The app has too many files (maximum 64).");
      if (r > $0) throw new Error("The app files are larger than 4 MB. Use an HMNG package for larger apps.");
      t[o] = s;
    }
  }
  return t;
}
var B0 = class {
  registry;
  storage;
  constructor(e, t) {
    this.registry = e, this.storage = t;
  }
  async inspectHmng(e) {
    const t = await mi(e), r = t.manifest, n = this.registry.find(r.id) || null, i = new Set(n?.source === "installed" ? n.grantedPermissions || [] : []), s = n ? r.permissions.filter((o) => !i.has(o)) : [];
    return {
      manifest: r,
      declaredPermissions: r.permissions,
      icon: r.icon ? kf(r.icon, t.files) : "",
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
      category: yf(e.category),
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
    if (!(e instanceof Uint8Array)) throw new te("HMNG_BAD_REQUEST", "The package data is missing.");
    if (!this.storage) throw new te("HMNG_INSTALL_FAILED", "Application storage is not available.");
    const r = await mi(e), n = r.manifest;
    if (Hh.has(n.id)) throw new te("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const i = this.registry.find(n.id) || null;
    if (i && i.source === "builtin") throw new te("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const s = n.permissions, o = t.permissions ? s.filter((f) => t.permissions.includes(f)) : i?.grantedPermissions ? s.filter((f) => i.grantedPermissions.includes(f)) : s, a = n.icon ? kf(n.icon, r.files) : "", c = this.recordFromManifest(n, a, e.byteLength, o, i, r.signed && r.signatureValid === !0, r.publisher), u = {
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
    const n = H0(e.files || {});
    e.html && !n["index.html"] && (n["index.html"] = e.html);
    const i = e.entry && n[e.entry] ? e.entry : n["index.html"] ? "index.html" : Object.keys(n).find((p) => /\.html?$/i.test(p));
    if (!i || !n[i]) throw new Error("An HTML application needs an index.html file.");
    const s = e.id ? this.registry.find(e.id) : null, o = new Set(this.registry.getAll().map((p) => p.id)), a = e.id && /^(custom-[a-z0-9-]+|[a-z0-9][a-z0-9-]*(?:\.[a-z0-9][a-z0-9-]*)+)$/i.test(e.id) ? e.id : "custom-" + (r.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app");
    let c = a, u = 2;
    for (; !s && o.has(c); ) c = a + "-" + u++;
    const f = typeof e.icon == "string" && /^data:image\//i.test(e.icon) && e.icon.length < Uh ? e.icon : s?.icon || "", d = {
      id: c,
      name: r,
      description: String(e.description || "").trim().slice(0, 160) || "HTML application",
      icon: f,
      mark: r.charAt(0).toUpperCase() || "A",
      category: yf(e.category),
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
          const i = new Uint8Array(await n.arrayBuffer()), s = await mi(i), o = (r.grantedPermissions || []).filter((c) => s.manifest.permissions.includes(c)), a = this.recordFromManifest(s.manifest, r.icon || "", i.byteLength, o, r, s.signed && s.signatureValid === !0, s.publisher);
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
    if (!this.storage?.storePut || await this.storage.getSystemMetadata?.(bf, !1) === !0) return 0;
    let e = 0;
    try {
      const t = localStorage.getItem(F0), r = t ? JSON.parse(t) : [];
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
    return await this.storage.setSystemMetadata?.(bf, !0), e;
  }
}, To = "apps";
function Sf(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.id == "string" && typeof t.name == "string" && (t.runtime === "html" || t.runtime === "hmng");
}
var U0 = class {
  storage;
  installed = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.installed = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(To);
      this.installed = e.filter(Sf).filter((t) => t.status !== "installing").sort((t, r) => t.name.localeCompare(r.name));
    } catch (e) {
      console.warn("[HummingOS] Installed application registry could not be read", e);
    }
    return this.installed;
  }
  getInstalled() {
    return this.installed.slice();
  }
  getAll() {
    return [...Uc, ...this.installed.filter((e) => !Hh.has(e.id))];
  }
  find(e) {
    return this.getAll().find((t) => t.id === e);
  }
  async saveInstalled(e) {
    if (!this.storage?.storePut) throw new Error("Application storage is not available.");
    await this.storage.storePut(To, e);
    const t = this.installed.findIndex((r) => r.id === e.id);
    t >= 0 ? this.installed[t] = e : this.installed.push(e), this.installed.sort((r, n) => r.name.localeCompare(n.name));
  }
  async removeInstalled(e) {
    this.storage?.storeDelete && await this.storage.storeDelete(To, e), this.installed = this.installed.filter((t) => t.id !== e);
  }
  async listIncomplete() {
    if (!this.storage?.storeGetAll) return [];
    try {
      return (await this.storage.storeGetAll(To)).filter(Sf).filter((e) => e.status === "installing");
    } catch {
      return [];
    }
  }
};
function W0(e) {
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
var $s = [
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
], Z0 = {
  "blue-hour": "blue-abstract",
  "mountain-dusk": "cloudy-lake-mountains",
  pine: "foggy-forest",
  plum: "sunset",
  slate: "ocean-horizon"
}, Wh = [
  75,
  80,
  90,
  100,
  110,
  125,
  150
], Zh = [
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
], q0 = [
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
], G0 = [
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
], V0 = {
  settings: "Settings",
  calculator: "Calculator",
  about: "About",
  console: "Console"
}, al = "hummingos.terminal.fs.v1", xf = /\.(txt|md|json|css|js|mjs|csv|xml|svg|log|ya?ml|toml|ini|conf|sh|desktop)$/i;
function Zl() {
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
function K0(e) {
  const t = Zl();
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
    zoomLevel: Wh.includes(Number(e.zoomLevel)) ? Number(e.zoomLevel) : 100,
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
function Wc(e) {
  return $s.find((t) => t.id === e) || $s.find((t) => t.id === Z0[e]) || $s[0];
}
function qh(e) {
  return `./assets/wallpapers/${Wc(e).file}`;
}
function Pn(e) {
  return e && typeof e == "object" && "message" in e ? String(e.message || "Unknown error") : String(e);
}
function Af(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
var J0 = class {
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
    return l(this.#t);
  }
  set ready(e) {
    _(this.#t, e, !0);
  }
  #r = /* @__PURE__ */ W(Ue(Zl()));
  get prefs() {
    return l(this.#r);
  }
  set prefs(e) {
    _(this.#r, e, !0);
  }
  #e = /* @__PURE__ */ W(Ue(Uc.slice()));
  get apps() {
    return l(this.#e);
  }
  set apps(e) {
    _(this.#e, e, !0);
  }
  #o = /* @__PURE__ */ W(Ue([]));
  get accounts() {
    return l(this.#o);
  }
  set accounts(e) {
    _(this.#o, e, !0);
  }
  #i = /* @__PURE__ */ W(null);
  get activeAccountId() {
    return l(this.#i);
  }
  set activeAccountId(e) {
    _(this.#i, e, !0);
  }
  #s = /* @__PURE__ */ W(!1);
  get signedIn() {
    return l(this.#s);
  }
  set signedIn(e) {
    _(this.#s, e, !0);
  }
  #n = /* @__PURE__ */ W(!1);
  get startupLock() {
    return l(this.#n);
  }
  set startupLock(e) {
    _(this.#n, e, !0);
  }
  #a = /* @__PURE__ */ W(!1);
  get signInRequired() {
    return l(this.#a);
  }
  set signInRequired(e) {
    _(this.#a, e, !0);
  }
  #l = /* @__PURE__ */ W(!1);
  get signInPromptOpen() {
    return l(this.#l);
  }
  set signInPromptOpen(e) {
    _(this.#l, e, !0);
  }
  #h = /* @__PURE__ */ W(Ue([]));
  get windows() {
    return l(this.#h);
  }
  set windows(e) {
    _(this.#h, e, !0);
  }
  #f = /* @__PURE__ */ W(null);
  get focusedId() {
    return l(this.#f);
  }
  set focusedId(e) {
    _(this.#f, e, !0);
  }
  #w = /* @__PURE__ */ W(Ue([]));
  get files() {
    return l(this.#w);
  }
  set files(e) {
    _(this.#w, e, !0);
  }
  #d = /* @__PURE__ */ W(Ue({}));
  get iconPositions() {
    return l(this.#d);
  }
  set iconPositions(e) {
    _(this.#d, e, !0);
  }
  #v = /* @__PURE__ */ W(Ue([]));
  get desktopVfsItems() {
    return l(this.#v);
  }
  set desktopVfsItems(e) {
    _(this.#v, e, !0);
  }
  #c = /* @__PURE__ */ W(null);
  get desktopFileView() {
    return l(this.#c);
  }
  set desktopFileView(e) {
    _(this.#c, e, !0);
  }
  #_ = /* @__PURE__ */ W(null);
  get editorRequest() {
    return l(this.#_);
  }
  set editorRequest(e) {
    _(this.#_, e, !0);
  }
  #m = /* @__PURE__ */ W(null);
  get filesOpenRequest() {
    return l(this.#m);
  }
  set filesOpenRequest(e) {
    _(this.#m, e, !0);
  }
  #p = /* @__PURE__ */ W(0);
  get systemFilesVersion() {
    return l(this.#p);
  }
  set systemFilesVersion(e) {
    _(this.#p, e, !0);
  }
  #b = /* @__PURE__ */ W(!1);
  get launcherOpen() {
    return l(this.#b);
  }
  set launcherOpen(e) {
    _(this.#b, e, !0);
  }
  #S = /* @__PURE__ */ W("Favorites");
  get launcherCategory() {
    return l(this.#S);
  }
  set launcherCategory(e) {
    _(this.#S, e, !0);
  }
  #x = /* @__PURE__ */ W("");
  get launcherQuery() {
    return l(this.#x);
  }
  set launcherQuery(e) {
    _(this.#x, e, !0);
  }
  #y = /* @__PURE__ */ W(!1);
  get quickOpen() {
    return l(this.#y);
  }
  set quickOpen(e) {
    _(this.#y, e, !0);
  }
  #u = /* @__PURE__ */ W(Ue({
    open: !1,
    x: 0,
    y: 0
  }));
  get contextMenu() {
    return l(this.#u);
  }
  set contextMenu(e) {
    _(this.#u, e, !0);
  }
  #T = /* @__PURE__ */ W(Ue({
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
    _(this.#T, e, !0);
  }
  #A = /* @__PURE__ */ W(null);
  get installPrompt() {
    return l(this.#A);
  }
  set installPrompt(e) {
    _(this.#A, e, !0);
  }
  #k = /* @__PURE__ */ W(null);
  get confirmPrompt() {
    return l(this.#k);
  }
  set confirmPrompt(e) {
    _(this.#k, e, !0);
  }
  #E = /* @__PURE__ */ W(Ue([]));
  get notifications() {
    return l(this.#E);
  }
  set notifications(e) {
    _(this.#E, e, !0);
  }
  #I = /* @__PURE__ */ W(Ue({
    message: "",
    visible: !1,
    tone: "info"
  }));
  get toast() {
    return l(this.#I);
  }
  set toast(e) {
    _(this.#I, e, !0);
  }
  #g = /* @__PURE__ */ W(Ue({
    time: "",
    date: ""
  }));
  get clock() {
    return l(this.#g);
  }
  set clock(e) {
    _(this.#g, e, !0);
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
    }), this.bootLog = Array.isArray(e.bootLog) ? e.bootLog : [], this.mode = String(e.mode || "javascript"), this.version = String(e.version || "2.0.0"), this.registry = new U0(this.storage), this.installer = new B0(this.registry, this.storage), this.accountService = new hg(this.storage);
    const t = K0(e.initialState?.prefs);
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
      }, this.startupLock = !1)), this.storage?.opfsAvailable === !1 && console.info("[HummingOS] OPFS is not available. Application packages use IndexedDB storage."), this.startAutoLock(), await this.refreshDesktopItems(), this.ready = !0;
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
    return D0.map((e) => this.apps.find((t) => t.id === e)).filter((e) => !!e);
  }
  get desktopApps() {
    return _f.map((e) => this.apps.find((t) => t.id === e)).filter((e) => !!e);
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
    for (const o of String(t || "").split(/\r?\n/)) {
      const a = /^\s*(?:Exec|App|Application|Id|Target)\s*=\s*(.+?)\s*$/i.exec(o);
      a && a[1] && !r && (r = a[1]);
      const c = /^\s*Name\s*=\s*(.+?)\s*$/i.exec(o);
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
    const e = ++this.desktopRefreshSerial, t = [], r = this.readLocal(al, { files: {} }), n = r && typeof r == "object" && r.files && typeof r.files == "object" ? r.files : {};
    for (const [a, c] of Object.entries(n)) {
      if (typeof c != "string" || !a.startsWith("/home/hummingbird/Desktop/")) continue;
      const u = a.slice(26);
      !u || u.includes("/") || t.push({
        source: "terminal",
        path: a,
        name: u,
        content: c
      });
    }
    const i = this.storage;
    if (i?.directory) try {
      const a = await i.directory([
        "home",
        "hummingbird",
        "Desktop"
      ], !1);
      if (a && typeof a.entries == "function") for await (const c of a.entries()) {
        const u = String(c?.[0] || ""), f = c?.[1];
        if (!u || f?.kind === "directory") continue;
        const d = "/home/hummingbird/Desktop/" + u;
        let p;
        try {
          p = Number((await f?.getFile?.())?.size) || void 0;
        } catch {
        }
        let v;
        if ((/\.(desktop|html?)$/i.test(u) || xf.test(u)) && i.vfsReadText)
          try {
            v = await i.vfsReadText(d);
          } catch {
          }
        t.push({
          source: "vfs",
          path: d,
          name: u,
          content: v,
          size: p
        });
      }
    } catch {
    }
    if (e !== this.desktopRefreshSerial) return;
    const s = [], o = /* @__PURE__ */ new Set();
    for (const a of t)
      if (!(!a.name || a.name.startsWith("."))) {
        if (/\.desktop$/i.test(a.name)) {
          const c = this.resolveDesktopShortcut(a.name, a.content);
          if (c) {
            if (_f.includes(c.app.id) || o.has(c.app.id)) continue;
            o.add(c.app.id), s.push({
              id: "desk:app:" + a.source + ":" + a.path,
              kind: "app",
              name: c.label,
              path: a.path,
              source: a.source,
              appId: c.app.id
            });
            continue;
          }
        }
        s.push({
          id: "desk:file:" + a.source + ":" + a.path,
          kind: "file",
          name: a.name,
          path: a.path,
          source: a.source,
          ...a.size ? { size: a.size } : {}
        });
      }
    s.sort((a, c) => a.name.localeCompare(c.name)), this.desktopVfsItems = s;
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
    if (e.source === "terminal") {
      const r = this.readLocal(al, { files: {} }), n = r && typeof r == "object" && r.files && typeof r.files == "object" ? r.files : {};
      return typeof n[e.path] == "string" ? n[e.path] : null;
    }
    const t = this.storage;
    if (!t?.vfsReadText) return null;
    try {
      return await t.vfsReadText(e.path);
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
    const t = e.name.toLowerCase();
    if (t.endsWith(".hmng")) {
      const n = this.storage;
      if (e.source === "vfs" && n?.vfsReadBlob) try {
        const i = await n.vfsReadBlob(e.path);
        await this.promptInstallHmng(new Uint8Array(await i.arrayBuffer()), e.name);
      } catch (i) {
        this.showToast("Could not install " + e.name + ": " + Pn(i), "error");
      }
      else this.showToast("Could not install " + e.name + " from this folder.", "error");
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
    if (e.source === "terminal" || xf.test(t)) {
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
    const r = e.path.includes("/") && e.path.slice(0, e.path.lastIndexOf("/")) || "/";
    if (/\.(png|jpe?g|gif|webp|bmp|avif|ico|svg)$/i.test(t)) {
      const n = r.startsWith("/") ? r : "/" + r;
      this.openFilesAt(n, e.name);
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
    const t = Wh.includes(Number(e)) ? Number(e) : 100;
    if (t === this.prefs.zoomLevel) return;
    const r = this.viewportWidth, n = this.viewportHeight;
    this.prefs.zoomLevel = t, this.fitWindows({
      oldWidth: r,
      oldHeight: n
    }), this.savePrefs();
  }
  fitWindows(e) {
    const t = this.viewportWidth, r = this.viewportHeight, n = e ? t / e.oldWidth : 1, i = e ? r / e.oldHeight : 1, s = Math.max(260, t - 8), o = Math.max(200, r - 50), a = (c) => {
      c.width = Math.max(260, Math.min(s, c.width)), c.height = Math.max(200, Math.min(o, c.height)), c.left = Math.max(4, Math.min(Math.max(4, t - c.width - 4), c.left)), c.top = Math.max(30, Math.min(Math.max(30, r - 48 - c.height), c.top));
    };
    for (const c of this.windows)
      c.maximized || (e && (c.left *= n, c.top *= i, c.width *= n, c.height *= i), a(c), c.restore && (e && (c.restore.left *= n, c.restore.top *= i, c.restore.width *= n, c.restore.height *= i), a(c.restore)));
  }
  resetPrefs() {
    const e = this.prefs.userName, t = this.activeAccountId, r = this.viewportWidth, n = this.viewportHeight;
    this.prefs = {
      ...Zl(),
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
    this.prefs.wallpaper = Wc(e).id, this.savePrefs();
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
    const t = e === "computer" ? "files" : e === "appwriter" ? "appstudio" : e, r = this.windows.find((v) => v.appId === t);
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
    const i = this.viewportWidth, s = this.viewportHeight, o = Math.max(300, i - 28), a = Math.max(220, s - 100), c = Math.min(n.window.width || 760, o), u = Math.min(n.window.height || 540, a), f = this.windows.length % 5 * 14, d = Math.max(44, Math.min(s - u - 65, (s - u - 44) / 2 + 34 + f)), p = {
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
    this.windows = [...this.windows, p], this.focusedId = p.id, this.ensureBuiltinStyles(n);
  }
  ensureBuiltinStyles(e) {
    if (e.runtime !== "builtin" || !e.component) return Promise.resolve();
    const t = V0[e.component];
    if (!t) return Promise.resolve();
    const r = "hummingos-app-style-" + e.component;
    if (document.getElementById(r)) return Promise.resolve();
    const n = this.stylePromises.get(r);
    if (n) return n;
    const i = (async () => {
      try {
        const s = await fetch(`./assets/apps/${t}/index.html?v=${encodeURIComponent(this.version)}`, { cache: "no-cache" });
        if (!s.ok) return;
        const o = await s.text(), a = new DOMParser().parseFromString(o, "text/html"), c = Array.from(a.querySelectorAll("style")).map((f) => f.textContent || "").join(`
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
      this.lock.error = Pn(r);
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
    const r = await mg(t);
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
      return this.showToast("Could not import HTML app: " + Pn(r), "error"), null;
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
      const n = Pn(r);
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
        const r = Pn(t);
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
      this.showToast(Pn(r), "error");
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
        this.showToast(Pn(r), "error");
      }
  }
  async verifyPackage(e) {
    try {
      const t = await mi(e);
      return {
        ok: !0,
        message: t.manifest.name + " " + t.manifest.version + " is a valid HMNG package."
      };
    } catch (t) {
      return {
        ok: !1,
        message: Pn(t)
      };
    }
  }
  createHostBridge(e, t, r) {
    return W0({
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
          if (o) return "data:text/javascript;charset=utf-8;base64," + Af(new TextEncoder().encode(o));
        } catch {
        }
        const i = await fetch(`./assets/platform/react.js?v=${encodeURIComponent(this.version)}`, { cache: "force-cache" });
        if (!i.ok) throw new Error("HTTP " + i.status);
        const s = await i.text();
        return "data:text/javascript;charset=utf-8;base64," + Af(new TextEncoder().encode(s));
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
      return localStorage.setItem(e, JSON.stringify(t)), e === al && this.refreshDesktopItems(), !0;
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
}, Zc = /* @__PURE__ */ new Map();
function Y0(e, t) {
  Zc.set(e, t);
}
function X0(e) {
  Zc.delete(e);
}
function ll(e) {
  return e ? Zc.get(e) : void 0;
}
var Q0 = /* @__PURE__ */ q('<header class="os-topbar"><div class="os-top-left"><div class="os-brand"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/><span>HummingOS</span></div> <button class="os-top-button">Activities</button> <span class="os-top-separator"></span> <span class="os-workspace-label">Desktop</span></div> <div class="os-top-right"><button class="os-top-button os-status"><span>◖◗</span> <span> </span></button> <button class="os-clock" aria-label="Quick settings and clock"><strong> </strong> <small> </small></button></div></header>');
function e1(e, t) {
  gt(t, !0);
  var r = Q0(), n = x(r), i = w(x(n), 2);
  $e(4), S(n);
  var s = w(n, 2), o = x(s), a = w(x(o), 2), c = F(a, !0);
  S(o);
  var u = w(o, 2), f = x(u), d = F(f, !0), p = w(f, 2), v = F(p, !0);
  S(u), S(s), S(r), Y(() => {
    L(c, t.controller.networkInfo.protocol), L(d, t.controller.clock.time), L(v, t.controller.clock.date);
  }), C("click", i, () => t.controller.toggleLauncher()), C("click", o, () => t.controller.requestSignIn()), C("click", u, () => t.controller.toggleQuick()), O(e, r), wt();
}
Lt(["click"]);
var t1 = /* @__PURE__ */ q('<img alt="" draggable="false"/>');
function bi(e, t) {
  gt(t, !0);
  const r = /* @__PURE__ */ be(() => Bh(t.app));
  var n = Jr(), i = Nt(n), s = (o) => {
    var a = t1();
    Y(() => ae(a, "src", l(r))), O(o, a);
  };
  ue(i, (o) => {
    l(r) && o(s);
  }), O(e, n), wt();
}
function Oa() {
  const e = document.querySelector("#os-workspace");
  return e ? {
    width: e.clientWidth,
    height: e.clientHeight
  } : {
    width: window.innerWidth,
    height: Math.max(200, window.innerHeight - 44)
  };
}
function Di(e, t, r = 82, n = 88) {
  const i = Oa(), s = 4, o = Math.max(s, i.width - r - s), a = Math.max(s, i.height - n - s);
  return {
    x: Math.round(Math.max(s, Math.min(o, e))),
    y: Math.round(Math.max(s, Math.min(a, t)))
  };
}
function Gh(e, t) {
  const r = Oa(), n = 82, i = 88, s = Math.max(1, Math.floor((r.width - 36 + 12) / 94)), o = Math.max(1, Math.floor((r.height - 36 + 12) / 100)), a = {};
  return e.forEach((c, u) => {
    let f = 18, d = 18;
    t === "right" ? (f = r.width - 18 - n - Math.floor(u / o) * 94, d = 18 + u % o * 100) : t === "left" ? (f = 18 + Math.floor(u / o) * 94, d = 18 + u % o * 100) : (f = 18 + u % s * 94, d = 18 + Math.floor(u / s) * 100), a[c] = Di(f, d, n, i);
  }), a;
}
function r1(e, t) {
  const r = {}, n = [], i = [];
  for (const d of e) {
    const p = t?.[d];
    if (p && Number.isFinite(Number(p.x)) && Number.isFinite(Number(p.y))) {
      const v = Di(Number(p.x), Number(p.y));
      r[d] = v, n.push(v);
    } else i.push(d);
  }
  if (!Object.keys(r).length) return Gh(e, "left");
  if (!i.length) return r;
  const s = Oa(), o = 94, a = 100, c = Math.max(1, Math.floor((s.width - 36 + 12) / o)), u = Math.max(1, Math.floor((s.height - 36 + 12) / a)), f = (d, p) => n.some((v) => Math.abs(v.x - d) < 82 * 0.7 && Math.abs(v.y - p) < 88 * 0.7);
  for (const d of i) {
    let p = null;
    for (let g = 0; g < 3 && !p; g++) for (let m = 0; m < c * u; m++) {
      let y = 0, A = 0;
      g === 0 ? (y = Math.floor(m / u), A = m % u) : g === 1 ? (A = Math.floor(m / c), y = m % c) : (y = (Math.floor(m / u) + 1) % c, A = m % u);
      const b = 18 + y * o, I = 18 + A * a;
      if (!(b + 82 > s.width || I + 88 > s.height) && !f(b, I)) {
        p = {
          x: b,
          y: I
        };
        break;
      }
    }
    const v = p || Di(18 + c * o, 18), h = Di(v.x, v.y);
    r[d] = h, n.push(h);
  }
  return r;
}
var n1 = /* @__PURE__ */ q('<button><span class="os-app-icon"><!></span> <small> </small></button>'), i1 = /* @__PURE__ */ Ve('<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 3h10l6 6v19a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"></path><path d="M18 3v6h6"></path></svg>'), s1 = /* @__PURE__ */ q('<button><span class="os-app-icon os-desktop-vfs-icon"><!></span> <small> </small></button>'), o1 = /* @__PURE__ */ q('<div class="os-desktop-icons"><!> <!></div>');
function a1(e, t) {
  gt(t, !0);
  const r = /* @__PURE__ */ be(() => t.controller.desktopIconIds);
  let n = /* @__PURE__ */ W(null), i = /* @__PURE__ */ W(Ue({})), s = /* @__PURE__ */ W(null), o = null, a = null, c;
  function u(b, I) {
    return l(r).every((k) => b[k] && I[k] && b[k].x === I[k].x && b[k].y === I[k].y);
  }
  Yt(() => {
    const b = r1(l(r), t.controller.iconPositions);
    u(b, l(i)) || _(i, b, !0);
  }), Yt(() => {
    t.controller.prefs.zoomLevel, requestAnimationFrame(() => {
      l(s) || g();
    });
  });
  function f(b) {
    _(i, b, !0), t.controller.saveIconPositions(b);
  }
  function d(b, I) {
    if (b.button !== 0) return;
    b.stopPropagation();
    const k = l(i)[I] || {
      x: 18,
      y: 18
    };
    _(s, {
      id: I,
      pointerId: b.pointerId,
      startX: b.clientX,
      startY: b.clientY,
      originX: k.x,
      originY: k.y,
      moved: !1
    }, !0), _(n, I, !0);
    try {
      b.currentTarget.setPointerCapture(b.pointerId);
    } catch {
    }
  }
  function p(b) {
    if (!l(s) || b.pointerId !== l(s).pointerId) return;
    const I = t.controller.uiScale || 1, k = (b.clientX - l(s).startX) / I, E = (b.clientY - l(s).startY) / I;
    if (!l(s).moved && Math.hypot(k, E) < 5) return;
    l(s).moved || (_(s, {
      ...l(s),
      moved: !0
    }, !0), o = l(s).id), b.preventDefault();
    const T = Di(l(s).originX + k, l(s).originY + E, 82, 88);
    _(i, {
      ...l(i),
      [l(s).id]: T
    }, !0);
  }
  function v(b) {
    if (!l(s) || b.pointerId !== l(s).pointerId) return;
    const I = l(s);
    _(s, null), _(n, null);
    try {
      b.currentTarget.releasePointerCapture(b.pointerId);
    } catch {
    }
    I.moved && (f({ ...l(i) }), a = setTimeout(() => {
      o = null;
    }, 500));
  }
  function h(b) {
    if (o === b) {
      o = null;
      return;
    }
    t.controller.openApp(b);
  }
  function g() {
    const b = {};
    for (const I of l(r)) {
      const k = l(i)[I] || {
        x: 18,
        y: 18
      };
      b[I] = Di(k.x, k.y, 82, 88);
    }
    u(b, l(i)) || f(b);
  }
  lr(() => {
    window.addEventListener("resize", g);
  }), Gi(() => {
    window.removeEventListener("resize", g), a && clearTimeout(a);
  });
  var m = o1(), y = x(m);
  Je(y, 17, () => t.controller.desktopApps, (b) => b.id, (b, I) => {
    const k = /* @__PURE__ */ be(() => l(i)[l(I).id] || {
      x: 18,
      y: 18
    });
    var E = n1();
    let T;
    var j = x(E), $ = x(j);
    bi($, { get app() {
      return l(I);
    } }), S(j);
    var U = w(j, 2), Z = F(U, !0);
    S(E), Y(() => {
      T = Ye(E, 1, "os-desktop-icon", null, T, { dragging: l(n) === l(I).id }), ae(E, "data-desktop-app", l(I).id), Zn(E, `left:${l(k).x}px;top:${l(k).y}px`), ae(E, "aria-label", l(I).name), ae(j, "data-app-icon", l(I).id), L(Z, l(I).name);
    }), C("pointerdown", E, (de) => d(de, l(I).id)), C("pointermove", E, p), C("pointerup", E, v), Jt("pointercancel", E, v), Jt("dragstart", E, (de) => de.preventDefault()), C("dblclick", E, () => h(l(I).id)), O(b, E);
  });
  var A = w(y, 2);
  Je(A, 17, () => t.controller.desktopVfsItems, (b) => b.id, (b, I) => {
    const k = /* @__PURE__ */ be(() => l(i)[l(I).id] || {
      x: 18,
      y: 18
    }), E = /* @__PURE__ */ be(() => l(I).kind === "app" ? t.controller.appFor(l(I).appId || "") : void 0);
    var T = s1();
    let j;
    var $ = x(T), U = x($), Z = (G) => {
      bi(G, { get app() {
        return l(E);
      } });
    }, de = (G) => {
      var ne = i1();
      O(G, ne);
    };
    ue(U, (G) => {
      l(E) ? G(Z) : G(de, -1);
    }), S($);
    var re = w($, 2), D = F(re, !0);
    S(T), Y(() => {
      j = Ye(T, 1, "os-desktop-icon", null, j, { dragging: l(n) === l(I).id }), ae(T, "data-desktop-file", l(I).path), ae(T, "data-desktop-kind", l(I).kind), Zn(T, `left:${l(k).x}px;top:${l(k).y}px`), ae(T, "aria-label", l(I).name), ae($, "data-app-icon", l(I).kind === "app" ? l(I).appId : l(I).id), L(D, l(I).name);
    }), C("pointerdown", T, (G) => d(G, l(I).id)), C("pointermove", T, p), C("pointerup", T, v), Jt("pointercancel", T, v), Jt("dragstart", T, (G) => G.preventDefault()), C("dblclick", T, () => {
      t.controller.openDesktopItem(l(I));
    }), O(b, T);
  }), S(m), lt(m, (b) => c = b, () => c), O(e, m), wt();
}
Lt([
  "pointerdown",
  "pointermove",
  "pointerup",
  "dblclick"
]);
var l1 = /* @__PURE__ */ q('<iframe class="hummingweb-app-frame" title="HummingWeb Browser" loading="eager" allow="fullscreen; autoplay; clipboard-read; clipboard-write"></iframe>');
function c1(e, t) {
  gt(t, !0);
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
  function o() {
    try {
      r?.contentWindow?.postMessage?.({
        type: "hummingos-theme",
        theme: t.controller.prefs.theme
      }, location.origin);
    } catch {
    }
  }
  function a(u) {
    if (u.source !== r?.contentWindow) return;
    const f = u.data;
    !f || typeof f != "object" || (f.type === "humming-extension-log" && console.debug("[HummingWeb extension]", f), f.type === "hummingos-theme-request" && o());
  }
  Yt(() => {
    t.controller.prefs.theme, o();
  }), lr(() => {
    Y0(t.win.id, s), window.addEventListener("message", a);
  }), Gi(() => {
    X0(t.win.id), window.removeEventListener("message", a);
    try {
      r && (r.src = "about:blank");
    } catch {
    }
  });
  var c = l1();
  ae(c, "src", `./assets/apps/HummingWeb/index.html?v=${n}`), lt(c, (u) => r = u, () => r), Jt("load", c, o), Co(c), O(e, c), wt();
}
var u1 = /* @__PURE__ */ Ve('<path d="M4 11a3 3 0 0 1 3-3h11l4 4h19a3 3 0 0 1 3 3v5H4z" fill="#2f7fc4"></path><path d="M4 15h40a2 2 0 0 1 2 2.2l-2.4 21A3 3 0 0 1 40.6 41H7.4a3 3 0 0 1-3-2.8L2 17.2A2 2 0 0 1 4 15z" fill="#4da3e8"></path><path d="M5 18h38l-2.2 19.5a1 1 0 0 1-1 .5H8.2a1 1 0 0 1-1-.5z" fill="#62b4f2" opacity=".45"></path>', 1), f1 = /* @__PURE__ */ Ve('<path d="M6 22 24 7l18 15v18a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" fill="#4da3e8"></path><path d="M4 23 24 6l20 17" fill="none" stroke="#1e5d94" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path><path d="M19 42V29h10v13" fill="#e8f4fd" stroke="#1e5d94" stroke-width="2"></path>', 1), d1 = /* @__PURE__ */ Ve('<rect x="4" y="8" width="40" height="27" rx="3" fill="#4da3e8" stroke="#1e5d94" stroke-width="2"></rect><rect x="8" y="12" width="32" height="19" rx="1.5" fill="#d9efff"></rect><path d="M17 42h14M24 35v7" stroke="#1e5d94" stroke-width="3" stroke-linecap="round"></path>', 1), h1 = /* @__PURE__ */ Ve('<path d="M10 4h19l9 9v29a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#eef6fd" stroke="#6e94b5" stroke-width="2"></path><path d="M29 4v9h9" fill="#cfe5f6" stroke="#6e94b5" stroke-width="2" stroke-linejoin="round"></path><path d="M15 21h18M15 27h18M15 33h12" stroke="#3f86c4" stroke-width="2.4" stroke-linecap="round"></path>', 1), p1 = /* @__PURE__ */ Ve('<path d="M24 6v23m0 0-8-8m8 8 8-8" fill="none" stroke="#2f7fc4" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M7 31v8a3 3 0 0 0 3 3h28a3 3 0 0 0 3-3v-8" fill="none" stroke="#1e5d94" stroke-width="3.4" stroke-linecap="round"></path>', 1), v1 = /* @__PURE__ */ Ve('<path d="M18 34V10l21-4v23" fill="none" stroke="#2f7fc4" stroke-width="3.5" stroke-linejoin="round"></path><ellipse cx="13" cy="35" rx="6" ry="4.5" fill="#4da3e8" stroke="#1e5d94" stroke-width="2"></ellipse><ellipse cx="34" cy="30" rx="6" ry="4.5" fill="#4da3e8" stroke="#1e5d94" stroke-width="2"></ellipse><path d="M18 16l21-4" stroke="#4da3e8" stroke-width="3"></path>', 1), m1 = /* @__PURE__ */ Ve('<rect x="5" y="8" width="38" height="32" rx="3" fill="#d9efff" stroke="#1e5d94" stroke-width="2.4"></rect><circle cx="33" cy="17" r="4" fill="#f5b83d"></circle><path d="M8 35l11-13 8 9 5-5 8 9z" fill="#3f9b6e"></path><path d="M8 35l11-13 4 4.7L15 35z" fill="#56b884"></path>', 1), g1 = /* @__PURE__ */ Ve('<rect x="5" y="7" width="38" height="34" rx="3" fill="#2f6f9f" stroke="#183f5d" stroke-width="2"></rect><path d="M11 7v34M37 7v34" stroke="#9ad0f5" stroke-width="2" opacity=".7"></path><path d="M21 16l11 8-11 8z" fill="#eef8ff"></path><path d="M5 15h6M5 24h6M5 33h6M37 15h6M37 24h6M37 33h6" stroke="#9ad0f5" stroke-width="2"></path>', 1), w1 = /* @__PURE__ */ Ve('<path d="M14 13h20l-2 28a3 3 0 0 1-3 2.6H19a3 3 0 0 1-3-2.6z" fill="#c9d4dd" stroke="#62717d" stroke-width="2.2"></path><path d="M10 12h28M19 7h10" stroke="#62717d" stroke-width="3" stroke-linecap="round"></path><path d="M20 20v16M28 20v16" stroke="#7f8e9a" stroke-width="2.2" stroke-linecap="round"></path>', 1), _1 = /* @__PURE__ */ Ve('<circle cx="24" cy="24" r="18" fill="#d9efff" stroke="#1e5d94" stroke-width="2.4"></circle><ellipse cx="24" cy="24" rx="8" ry="18" fill="none" stroke="#2f7fc4" stroke-width="2.2"></ellipse><path d="M6 24h36M10 14h28M10 34h28" fill="none" stroke="#2f7fc4" stroke-width="2.2"></path>', 1), b1 = /* @__PURE__ */ Ve('<path d="M10 4h19l9 9v29a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#eef6fd" stroke="#6e94b5" stroke-width="2"></path><path d="M29 4v9h9" fill="#cfe5f6" stroke="#6e94b5" stroke-width="2" stroke-linejoin="round"></path><circle cx="24" cy="27" r="8" fill="#fff" stroke="#2f7fc4" stroke-width="2.4"></circle><path d="M24 22v5l4 2" fill="none" stroke="#2f7fc4" stroke-width="2.4" stroke-linecap="round"></path>', 1), y1 = /* @__PURE__ */ Ve('<path d="M24 4c-8 0-14 6-14 14 0 10 14 26 14 26s14-16 14-26c0-8-6-14-14-14z" fill="#4da3e8" stroke="#1e5d94" stroke-width="2.4"></path><circle cx="24" cy="18" r="5" fill="#f2f9ff"></circle><path d="M12 39a18 18 0 0 0 24 0" fill="none" stroke="#6e94b5" stroke-width="2.4" stroke-linecap="round"></path>', 1), k1 = /* @__PURE__ */ Ve('<rect x="4" y="12" width="40" height="24" rx="4" fill="#d8e3ec" stroke="#5b7083" stroke-width="2.4"></rect><rect x="9" y="20" width="24" height="8" rx="1.5" fill="#f8fbfd" stroke="#8aa0b4" stroke-width="1.6"></rect><circle cx="38" cy="24" r="2.2" fill="#3f9b6e"></circle><path d="M8 36h32" stroke="#5b7083" stroke-width="2" stroke-linecap="round"></path>', 1), S1 = /* @__PURE__ */ Ve('<path d="M4 15a3 3 0 0 1 3-3h11l4 4h19a3 3 0 0 1 3 3v5H4z" fill="#8a6fd4"></path><path d="M4 19h40a2 2 0 0 1 2 2.2l-2.4 17A3 3 0 0 1 40.6 41H7.4a3 3 0 0 1-3-2.8L2 21.2A2 2 0 0 1 4 19z" fill="#a58ee8"></path><rect x="17" y="24" width="14" height="10" rx="2" fill="#f2eeff" stroke="#5d45a8" stroke-width="2"></rect><path d="M20 24v-2a4 4 0 0 1 8 0v2" fill="none" stroke="#5d45a8" stroke-width="2"></path>', 1), x1 = /* @__PURE__ */ Ve('<rect x="10" y="10" width="28" height="28" rx="5" fill="#39536b" stroke="#1c2b38" stroke-width="2.4"></rect><rect x="17" y="17" width="14" height="14" rx="2.5" fill="#9ed0f5" stroke="#1c2b38" stroke-width="1.8"></rect><path d="M16 4v6M24 4v6M32 4v6M16 38v6M24 38v6M32 38v6M4 16h6M4 24h6M4 32h6M38 16h6M38 24h6M38 32h6" stroke="#5b7083" stroke-width="2.6" stroke-linecap="round"></path>', 1), A1 = /* @__PURE__ */ Ve('<path d="M15 21h18M15 27h18M15 33h12" stroke="#6e94b5" stroke-width="2.4" stroke-linecap="round"></path>'), E1 = /* @__PURE__ */ Ve('<path d="M19 21l-6 6 6 6M29 21l6 6-6 6M26 18l-4 18" fill="none" stroke="#2f7fc4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path>'), T1 = /* @__PURE__ */ Ve('<rect x="14" y="20" width="20" height="15" rx="1.5" fill="#d9efff" stroke="#2f7fc4" stroke-width="1.8"></rect><circle cx="29" cy="24.5" r="2" fill="#f5b83d"></circle><path d="M15 34l6-7 4 4 3-3 5 6z" fill="#3f9b6e"></path>', 1), I1 = /* @__PURE__ */ Ve('<path d="M21 32V18l11-2v13" fill="none" stroke="#2f7fc4" stroke-width="2.4" stroke-linejoin="round"></path><circle cx="18" cy="32" r="3.4" fill="#4da3e8"></circle><circle cx="29" cy="29" r="3.4" fill="#4da3e8"></circle>', 1), M1 = /* @__PURE__ */ Ve('<rect x="14" y="20" width="20" height="15" rx="2" fill="#2f6f9f"></rect><path d="M21 24l7 4-7 4z" fill="#eef8ff"></path>', 1), O1 = /* @__PURE__ */ Ve('<rect x="13" y="19" width="22" height="18" rx="2" fill="#d9534f"></rect><path d="M17 24h14M17 29h11M17 34h8" stroke="#fff" stroke-width="2.2" stroke-linecap="round"></path>', 1), P1 = /* @__PURE__ */ Ve('<rect x="14" y="19" width="20" height="18" rx="2" fill="#c9985b" stroke="#7d5a2e" stroke-width="1.8"></rect><path d="M24 19v18" stroke="#7d5a2e" stroke-width="1.8" stroke-dasharray="3 2.5"></path><rect x="21.5" y="25" width="5" height="6" rx="1" fill="#f5e3c8" stroke="#7d5a2e" stroke-width="1.4"></rect>', 1), z1 = /* @__PURE__ */ Ve('<rect x="14" y="19" width="20" height="18" rx="2" fill="#e9f7ef" stroke="#3f9b6e" stroke-width="1.8"></rect><path d="M14 25h20M14 31h20M21 19v18M28 19v18" stroke="#58b381" stroke-width="1.4"></path>', 1), N1 = /* @__PURE__ */ Ve('<rect x="13" y="19" width="22" height="16" rx="2" fill="#f3efff" stroke="#8a6fd4" stroke-width="1.8"></rect><path d="M18 28l4-4 3 3 4-5" fill="none" stroke="#8a6fd4" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M20 39l4-4 4 4" fill="none" stroke="#8a6fd4" stroke-width="2" stroke-linecap="round"></path>', 1), C1 = /* @__PURE__ */ Ve('<circle cx="24" cy="27" r="5" fill="none" stroke="#5b7083" stroke-width="2.4"></circle><path d="M24 18v3M24 33v3M15 27h3M30 27h3M17.6 20.6l2.1 2.1M28.3 31.3l2.1 2.1M30.4 20.6l-2.1 2.1M19.7 31.3l-2.1 2.1" stroke="#5b7083" stroke-width="2.4" stroke-linecap="round"></path>', 1), D1 = /* @__PURE__ */ Ve('<rect x="14" y="19" width="20" height="19" rx="3" fill="#2f7fc4"></rect><path d="M21 23l8 5.5-8 5.5z" fill="#eef8ff"></path>', 1), L1 = /* @__PURE__ */ Ve('<path d="M16 35l8-18 8 18M19 29h10" fill="none" stroke="#6b5bc4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>'), R1 = /* @__PURE__ */ Ve('<path d="M15 21h18M15 27h18M15 33h10" stroke="#8aa0b4" stroke-width="2.4" stroke-linecap="round"></path>'), F1 = /* @__PURE__ */ Ve('<path d="M10 4h19l9 9v29a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#f8fafc" stroke="#8aa0b4" stroke-width="2"></path><path d="M29 4v9h9" fill="#dbe7f0" stroke="#8aa0b4" stroke-width="2" stroke-linejoin="round"></path><!>', 1), $1 = /* @__PURE__ */ Ve('<svg class="file-icon" viewBox="0 0 48 48" aria-hidden="true"><!></svg>');
function Ft(e, t) {
  let r = bn(t, "icon", 3, "file"), n = bn(t, "size", 3, 44);
  var i = $1(), s = x(i), o = (E) => {
    var T = u1();
    $e(2), O(E, T);
  }, a = (E) => {
    var T = f1();
    $e(2), O(E, T);
  }, c = (E) => {
    var T = d1();
    $e(2), O(E, T);
  }, u = (E) => {
    var T = h1();
    $e(2), O(E, T);
  }, f = (E) => {
    var T = p1();
    $e(), O(E, T);
  }, d = (E) => {
    var T = v1();
    $e(3), O(E, T);
  }, p = (E) => {
    var T = m1();
    $e(3), O(E, T);
  }, v = (E) => {
    var T = g1();
    $e(3), O(E, T);
  }, h = (E) => {
    var T = w1();
    $e(2), O(E, T);
  }, g = (E) => {
    var T = _1();
    $e(2), O(E, T);
  }, m = (E) => {
    var T = b1();
    $e(3), O(E, T);
  }, y = (E) => {
    var T = y1();
    $e(2), O(E, T);
  }, A = (E) => {
    var T = k1();
    $e(3), O(E, T);
  }, b = (E) => {
    var T = S1();
    $e(3), O(E, T);
  }, I = (E) => {
    var T = x1();
    $e(2), O(E, T);
  }, k = (E) => {
    var T = F1(), j = w(Nt(T), 2), $ = (X) => {
      var se = A1();
      O(X, se);
    }, U = (X) => {
      var se = E1();
      O(X, se);
    }, Z = (X) => {
      var se = T1();
      $e(2), O(X, se);
    }, de = (X) => {
      var se = I1();
      $e(2), O(X, se);
    }, re = (X) => {
      var se = M1();
      $e(), O(X, se);
    }, D = (X) => {
      var se = O1();
      $e(), O(X, se);
    }, G = (X) => {
      var se = P1();
      $e(2), O(X, se);
    }, ne = (X) => {
      var se = z1();
      $e(), O(X, se);
    }, pe = (X) => {
      var se = N1();
      $e(2), O(X, se);
    }, Te = (X) => {
      var se = C1();
      $e(), O(X, se);
    }, ie = (X) => {
      var se = D1();
      $e(), O(X, se);
    }, ee = (X) => {
      var se = L1();
      O(X, se);
    }, ke = (X) => {
      var se = R1();
      O(X, se);
    };
    ue(j, (X) => {
      r() === "text" ? X($) : r() === "code" ? X(U, 1) : r() === "image" ? X(Z, 2) : r() === "audio" ? X(de, 3) : r() === "video" ? X(re, 4) : r() === "pdf" ? X(D, 5) : r() === "archive" ? X(G, 6) : r() === "sheet" ? X(ne, 7) : r() === "presentation" ? X(pe, 8) : r() === "config" ? X(Te, 9) : r() === "app" ? X(ie, 10) : r() === "font" ? X(ee, 11) : X(ke, -1);
    }), O(E, T);
  };
  ue(s, (E) => {
    r() === "folder" ? E(o) : r() === "home" ? E(a, 1) : r() === "desktop" ? E(c, 2) : r() === "documents" ? E(u, 3) : r() === "downloads" ? E(f, 4) : r() === "music" ? E(d, 5) : r() === "pictures" ? E(p, 6) : r() === "videos" ? E(v, 7) : r() === "trash" ? E(h, 8) : r() === "network" ? E(g, 9) : r() === "recent-files" ? E(m, 10) : r() === "recent-locations" ? E(y, 11) : r() === "drive" ? E(A, 12) : r() === "workspace" ? E(b, 13) : r() === "root" ? E(I, 14) : E(k, -1);
  }), S(i), Y(() => {
    ae(i, "width", n()), ae(i, "height", n());
  }), O(e, i);
}
var Vh = /* @__PURE__ */ new Set([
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
]), j1 = /* @__PURE__ */ new Set([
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
]), H1 = /* @__PURE__ */ new Set([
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
]), Kh = /* @__PURE__ */ new Set([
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
]), B1 = /* @__PURE__ */ new Set([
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
]), U1 = /* @__PURE__ */ new Set([
  "mp4",
  "webm",
  "mkv",
  "mov",
  "avi",
  "m4v",
  "ogv",
  "mpg",
  "mpeg"
]), W1 = /* @__PURE__ */ new Set([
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
]), Z1 = /* @__PURE__ */ new Set([
  "xls",
  "xlsx",
  "ods",
  "numbers"
]), q1 = /* @__PURE__ */ new Set([
  "ppt",
  "pptx",
  "odp",
  "key"
]), G1 = /* @__PURE__ */ new Set([
  "ttf",
  "otf",
  "woff",
  "woff2",
  "eot"
]), V1 = /* @__PURE__ */ new Set([
  "exe",
  "msi",
  "appimage",
  "deb",
  "rpm",
  "apk",
  "desktop"
]), K1 = /* @__PURE__ */ new Set([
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
function qc(e) {
  return String(e || "").replace(/\\/g, "/").split("/").filter(Boolean).pop() || "";
}
function io(e) {
  const t = qc(e).toLowerCase();
  if (!t || t.startsWith(".") && t.indexOf(".", 1) === -1) return "";
  const r = t.lastIndexOf(".");
  return r > 0 ? t.slice(r + 1) : "";
}
function so(e) {
  const t = qc(e).toLowerCase();
  return t ? t.startsWith(".") && [
    "env",
    "gitignore",
    "gitattributes",
    "dockerignore",
    "editorconfig",
    "profile",
    "bashrc",
    "zshrc"
  ].includes(t.slice(1)) || K1.has(t) || t.startsWith("readme.") || t.startsWith("license.") || t.startsWith("changelog.") ? !0 : Vh.has(io(t)) : !1;
}
function J1(e) {
  return Kh.has(io(e));
}
function ci(e, t = "file") {
  if (t === "dir") return "folder";
  const r = io(e);
  if (V1.has(r)) return "app";
  if (Kh.has(r)) return "image";
  if (B1.has(r)) return "audio";
  if (U1.has(r)) return "video";
  if (W1.has(r)) return r === "hmng" ? "app" : "archive";
  if (r === "pdf") return "pdf";
  if (Z1.has(r)) return "sheet";
  if (q1.has(r)) return "presentation";
  if (H1.has(r)) return "config";
  if (j1.has(r)) return "code";
  if (G1.has(r)) return "font";
  if (Vh.has(r)) return "text";
  const n = qc(e).toLowerCase();
  return n === "makefile" || n === "dockerfile" || n.endsWith(".txt") ? "text" : "file";
}
function Ef(e, t = "file") {
  if (t === "dir") return "Folder";
  const r = io(e);
  switch (ci(e, t)) {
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
function Ct(e) {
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
  }[io(e)] || (so(e) ? "text/plain" : "application/octet-stream");
}
function ql(e) {
  const t = Number(e) || 0;
  return t ? t < 1024 ? t + " B" : t < 1048576 ? (t / 1024).toFixed(1) + " KB" : t < 1073741824 ? (t / 1073741824 * 1024).toFixed(1) + " MB" : (t / 1073741824).toFixed(2) + " GB" : "";
}
var Y1 = `                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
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
                                                                      ..`, X1 = "hummingos.terminal.fs.v1", Rt = "/home/hummingbird", $o = Rt + "/Workspace", di = [
  "/",
  "/home",
  Rt,
  $o,
  Rt + "/Downloads",
  Rt + "/Documents",
  Rt + "/Desktop",
  Rt + "/Pictures",
  Rt + "/Music",
  Rt + "/Videos",
  "/tmp",
  "/etc",
  "/usr",
  "/usr/bin",
  "/var",
  "/apps"
], Tf = [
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
], If = 0;
function Q1() {
  return If += 1, If;
}
function e2() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function Mf(e, t) {
  return {
    id: Q1(),
    kind: e,
    text: t
  };
}
function t2(e) {
  return "[" + String(e?.time || "") + "] " + String(e?.level || "INFO").toUpperCase() + " " + String(e?.message || "") + (e?.detail ? "  " + String(e.detail) : "");
}
var r2 = class {
  api;
  home = Rt;
  workspace = $o;
  baseDirs = di;
  commandNames = Tf;
  startedAt = Date.now();
  vfs;
  environment;
  cwdPath = Rt;
  previousCwd = Rt;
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
      HOME: Rt,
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
    return di.includes(e) || this.vfs.directories.includes(e);
  }
  saveVfs() {
    this.vfs.history = this.vfs.history.slice(-300), this.api.write(X1, {
      directories: this.vfs.directories,
      files: this.vfs.files,
      history: this.vfs.history
    });
  }
  resolvePath(e) {
    let t = String(e ?? "").trim() || this.cwdPath;
    t === "~" ? t = Rt : t.startsWith("~/") && (t = Rt + t.slice(1)), t = t.split("$HOME").join(Rt).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
    for (const r of [...di, ...this.vfs.directories]) this.parentPath(r) === e && t.set(this.baseName(r) + "/", "directory");
    for (const r of Object.keys(this.vfs.files)) this.parentPath(r) === e && t.set(this.baseName(r), "file");
    if (e === "/home/hummingbird/Workspace") for (const r of this.api.getFiles()) t.set(r.name, "file");
    return [...t].sort((r, n) => r[1] === n[1] ? r[0].localeCompare(n[0]) : r[1] === "directory" ? -1 : 1).map((r) => r[0]);
  }
  tokenize(e) {
    return (e.match(/"[^"]*"|'[^']*'|>>|>|[^\s]+/g) || []).map((t) => {
      let r = t;
      return (r.startsWith('"') && r.endsWith('"') || r.startsWith("'") && r.endsWith("'")) && (r = r.slice(1, -1)), r.split("$HOME").join(Rt).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
          id: e2(),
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
        const c = this.directoryEntries(a);
        return n.includes("a") && c.unshift("../", "./"), o.length > 1 ? a + `:
` + c.join("  ") : c.join("  ");
      }).join(`
`);
    }
    if (r === "tree") {
      const o = this.resolvePath(s || this.cwdPath), a = [o], c = (u, f, d) => {
        if (d > 5) return;
        const p = this.directoryEntries(u);
        p.forEach((v, h) => {
          const g = h === p.length - 1, m = v.endsWith("/");
          a.push(f + (g ? "└── " : "├── ") + v), m && c(this.resolvePath(u === "/" ? "/" + v.slice(0, -1) : u + "/" + v.slice(0, -1)), f + (g ? "    " : "│   "), d + 1);
        });
      };
      return c(o, "", 0), a.join(`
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
      const o = this.resolvePath(i[0] || this.cwdPath), a = t.indexOf("-name"), c = a >= 0 && t[a + 1] || "*", u = [], f = (d) => {
        for (const p of this.directoryEntries(d)) {
          const v = p.endsWith("/"), h = p.replace(/\/$/, ""), g = this.resolvePath(d === "/" ? "/" + h : d + "/" + h);
          (c === "*" || h.includes(c.replace(/\*/g, ""))) && u.push(g), v && f(g);
        }
      };
      return f(o), u.join(`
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
          const c = this.directoryEntries(a);
          if (c.length && !n.includes("r")) throw new Error("rm: cannot remove '" + o + "': Is a directory (use -r)");
          if (r === "rmdir" && c.length) throw new Error("rmdir: failed to remove '" + o + "': Directory not empty");
          for (const u of c) {
            const f = this.resolvePath(a === "/" ? "/" + u.replace(/\/$/, "") : a + "/" + u.replace(/\/$/, ""));
            if (this.isDirectory(f)) {
              if (this.directoryEntries(f).length) throw new Error("rm: nested directory removal is not supported by this virtual shell");
              this.vfs.directories = this.vfs.directories.filter((d) => d !== f);
            } else await this.removeVirtualFile(f);
          }
          this.vfs.directories = this.vfs.directories.filter((u) => u !== a);
        } else if (this.exists(a)) await this.removeVirtualFile(a);
        else if (!n.includes("f")) throw new Error("rm: cannot remove '" + o + "': No such file or directory");
      }
      return this.saveVfs(), "";
    }
    if (r === "cp" || r === "mv") {
      if (i.length < 2) return r + ": missing file operand";
      const o = this.resolvePath(i[0]), a = this.resolvePath(i[1]), c = this.isDirectory(a) ? this.resolvePath(a + "/" + this.baseName(o)) : a;
      return await this.writeVirtualFile(c, await this.readVirtualFile(o), !1), r === "mv" && await this.removeVirtualFile(o), "";
    }
    if (r === "echo") return t.join(" ");
    if (r === "printf") return t.join(" ").split("\\n").join(`
`).split("\\t").join("	");
    if (r === "clear" || r === "reset") return "__CLEAR__";
    if (r === "date") return (/* @__PURE__ */ new Date()).toString();
    if (r === "cal") {
      const o = /* @__PURE__ */ new Date(), a = o.getFullYear(), c = o.getMonth(), u = new Date(a, c, 1).getDay(), f = new Date(a, c + 1, 0).getDate();
      let d = `Su Mo Tu We Th Fr Sa
` + "   ".repeat(u);
      for (let p = 1; p <= f; p++)
        d += String(p).padStart(2, " ") + " ", (u + p) % 7 === 0 && (d += `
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
    if (r === "which" || r === "whereis") return i.map((o) => Tf.includes(o) ? "/usr/bin/" + o : o + ": not found").join(`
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
      const o = typeof navigator < "u" ? navigator : {}, a = String(o.userAgent || ""), c = /Edg\//.test(a) ? "Microsoft Edge" : /Firefox\//.test(a) ? "Firefox" : /Chrome\//.test(a) ? "Chromium" : /Safari\//.test(a) ? "Safari" : "Unknown browser", u = typeof screen < "u", f = ((u ? screen.width : void 0) || "unknown") + " × " + ((u ? screen.height : void 0) || "unknown") + " CSS px", d = o.hardwareConcurrency ? o.hardwareConcurrency + " logical threads" : "not exposed", p = o.deviceMemory ? o.deviceMemory + " GiB reported" : "not exposed", v = Math.max(0, Math.floor((Date.now() - this.startedAt) / 1e3)), h = v < 60 ? v + " seconds" : Math.floor(v / 60) + "m " + v % 60 + "s", g = [
        "hummingbird@hummingos",
        "----------------------",
        "OS: HummingOS JavaScript Desktop",
        "Release: Browser-hosted desktop",
        "Host: " + (o.userAgentData?.platform || o.platform || "Browser device"),
        "Kernel: Browser JavaScript runtime",
        "Shell: HummingOS virtual shell",
        "Terminal: HummingOS Console",
        "Display: " + f,
        "Browser: " + c,
        "CPU: " + d,
        "Memory: " + p,
        "Desktop: HummingOS window manager",
        "Theme: " + this.api.getTheme(),
        "Storage: OPFS + IndexedDB",
        "Filesystem: Virtual shell + Workspace",
        "Workspace: " + $o,
        "Applications: " + this.api.apps.length + " available",
        "Session: " + h,
        "Mode: JavaScript userspace"
      ], m = Y1.split(`
`);
      for (; m.length && !m[0].trim(); ) m.shift();
      for (let A = 0; A < m.length; A++) m[A] = m[A].replace(/\s+$/, "");
      const y = Math.max(...m.map((A) => A.length)) + 4;
      return Array.from({ length: Math.max(m.length, g.length) }, (A, b) => (m[b] || "").padEnd(y) + (g[b] || "")).join(`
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
      const a = (c) => (Number(c || 0) / 1048576).toFixed(1) + " MiB";
      return "Origin storage used: " + a(o.usage) + " / " + a(o.quota);
    }
    return r === "file" ? i.map((o) => {
      const a = this.resolvePath(o);
      return this.exists(a) ? (this.isDirectory(a) ? "directory: " : "regular file: ") + a : "cannot open '" + o + "': No such file";
    }).join(`
`) : r === "stat" ? i.map((o) => {
      const a = this.resolvePath(o), c = this.workspaceMetadata(a);
      return this.exists(a) ? "  File: " + a + `
  Type: ` + (this.isDirectory(a) ? "directory" : "regular file") + `
  Size: ` + (c?.size ?? (this.vfs.files[a] || "").length) + " bytes" : "stat: cannot stat '" + o + "': No such file or directory";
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
    const e = Array.from(/* @__PURE__ */ new Set([...di, ...this.vfs.directories])), t = {};
    for (const [r, n] of Object.entries(this.vfs.files)) t[r] = String(n);
    for (const r of this.api.getFiles()) {
      if (!(typeof r.content == "string" || /^text\//i.test(r.mime || "") || /\.(txt|md|json|html?|css|js|mjs|ts|csv|xml|svg|log|yaml|yml|toml|ini|conf|sh|py|c|h|cpp|rs|go|nanorc)$/i.test(r.name || ""))) continue;
      const n = $o + "/" + r.name;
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
    const e = /* @__PURE__ */ new Set([Rt, "/tmp"]);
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
    const r = this.tokenize(t), n = r.findIndex((u) => u === ">" || u === ">>");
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
    const a = o === "clear" || o === "reset", c = [];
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
      u && c.push(Mf(o === "hummingfetch" || o === "neofetch" ? "hummingfetch" : "result", u));
    } catch (u) {
      return c.push(Mf("error", u instanceof Error ? u.message : String(u))), {
        entries: c,
        clear: !1,
        error: !0
      };
    }
    return {
      entries: c,
      clear: a
    };
  }
};
function n2(e) {
  return new r2(e);
}
var rr = "/home/hummingbird", Gc = rr + "/Workspace", Jh = "hummingos.terminal.fs.v1", Yh = "hummingos.files.trash.v1", Xh = "hummingos.files.recent.v1", i2 = [
  rr,
  "/tmp",
  "/etc",
  "/usr",
  "/var"
], s2 = /* @__PURE__ */ new Set([
  ".keep",
  ".DS_Store",
  "Thumbs.db"
]);
function et(e) {
  const t = [];
  for (const r of String(e ?? "").replace(/\\/g, "/").split("/"))
    !r || r === "." || (r === ".." ? t.pop() : t.push(r));
  return "/" + t.join("/");
}
function ua(e, t) {
  return et(e + "/" + t);
}
function Nr(e) {
  const t = et(e);
  if (t === "/") return "/";
  const r = t.lastIndexOf("/");
  return r <= 0 ? "/" : t.slice(0, r);
}
function wn(e) {
  const t = et(e);
  return t === "/" ? "/" : t.slice(t.lastIndexOf("/") + 1);
}
function kn(e) {
  return e.storage;
}
function Ki(e) {
  const t = e.readLocal(Jh, {
    directories: [],
    files: {},
    history: []
  }), r = [];
  if (Array.isArray(t?.directories)) for (const i of t.directories) {
    const s = et(i);
    r.includes(s) || r.push(s);
  }
  const n = {};
  if (t?.files && typeof t.files == "object")
    for (const [i, s] of Object.entries(t.files)) typeof s == "string" && (n[et(i)] = s);
  return {
    directories: r,
    files: n,
    history: Array.isArray(t?.history) ? t.history.map(String) : []
  };
}
function Vc(e, t) {
  e.writeLocal(Jh, {
    directories: t.directories,
    files: t.files,
    history: t.history
  });
}
function Kc(e) {
  return Array.from(/* @__PURE__ */ new Set([...di.map(et), ...e.directories.map(et)]));
}
function o2(e) {
  return et(e) === Gc;
}
function a2(e) {
  const t = et(e);
  return i2.some((r) => t === r || t.startsWith(r + "/"));
}
var Jc = a2;
function Yc(e, t, r) {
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
function jo(e) {
  if (e === "/home/Workspace" || e.startsWith("/home/Workspace/") || e === "/system" || e.startsWith("/system/")) return !0;
  const t = wn(e);
  return s2.has(t);
}
async function l2(e, t) {
  const r = et(t), n = /* @__PURE__ */ new Map(), i = Ki(e), s = kn(e), o = (c, u, f) => {
    const d = et(c);
    d === r || Nr(d) !== r || jo(d) || n.set(d, {
      key: u + ":dir:" + d,
      name: wn(d),
      kind: "dir",
      path: d,
      source: u,
      backend: f
    });
  }, a = (c) => {
    const u = et(c.path);
    Nr(u) !== r || jo(u) || n.set(u, {
      ...c,
      path: u
    });
  };
  for (const c of Kc(i)) o(c, "terminal", "terminal");
  for (const [c, u] of Object.entries(i.files)) a({
    key: "terminal:file:" + c,
    name: wn(c),
    kind: "file",
    path: c,
    source: "terminal",
    backend: "terminal",
    size: new Blob([u]).size,
    updated: 0,
    mime: Ct(c)
  });
  if (s?.vfsList) try {
    const c = r === "/" ? "" : r.slice(1), u = await s.vfsList(c);
    for (const f of u || []) {
      if (!f || !f.name) continue;
      const d = et(f.path || (r === "/" ? f.name : r + "/" + f.name));
      jo(d) || (f.kind === "dir" ? o(d, "vfs", f.backend || (s.opfsAvailable ? "opfs" : "indexeddb")) : n.has(d) || a({
        key: "vfs:file:" + d,
        name: wn(d),
        kind: "file",
        path: d,
        source: "vfs",
        backend: f.backend || (s.opfsAvailable ? "opfs" : "indexeddb"),
        size: f.size || 0,
        updated: f.updated || 0,
        mime: Ct(d)
      }));
    }
  } catch {
  }
  if (o2(r)) for (const c of e.files) a(Yc(ua(r, c.name), c, s));
  return [...n.values()].sort((c, u) => c.kind !== u.kind ? c.kind === "dir" ? -1 : 1 : c.name.localeCompare(u.name, void 0, { sensitivity: "base" }));
}
async function Ys(e, t) {
  const r = kn(e);
  if (t.source === "workspace" && t.workspaceId) {
    const n = e.files.find((i) => i.id === t.workspaceId);
    if (typeof n?.content == "string") return n.content;
    if (r?.readFile) try {
      const i = await r.readFile(t.workspaceId);
      if (typeof i == "string") return i;
      if (i instanceof Blob) return i.text();
    } catch {
    }
    return e.readWorkspaceContent(t.workspaceId);
  }
  if (t.source === "terminal") {
    const n = Ki(e);
    if (Object.prototype.hasOwnProperty.call(n.files, t.path)) return n.files[t.path];
    throw new Error("File not found: " + t.path);
  }
  if (!r?.vfsReadText) throw new Error("File storage is not available.");
  return r.vfsReadText(t.path);
}
async function Gl(e, t) {
  const r = kn(e);
  if (t.source === "workspace" && t.workspaceId) {
    const n = e.files.find((s) => s.id === t.workspaceId);
    if (r?.readFile) try {
      const s = await r.readFile(t.workspaceId);
      if (s instanceof Blob) return s;
      if (typeof s == "string") return new Blob([s], { type: t.mime || Ct(t.name) });
    } catch {
    }
    if (typeof n?.content == "string") return new Blob([n.content], { type: t.mime || Ct(t.name) });
    const i = await Ys(e, t);
    return new Blob([i], { type: t.mime || Ct(t.name) });
  }
  if (t.source === "terminal") return new Blob([await Ys(e, t)], { type: t.mime || Ct(t.name) });
  if (!r?.vfsReadBlob) throw new Error("File storage is not available.");
  return r.vfsReadBlob(t.path);
}
async function c2(e, t) {
  const r = Kc(e), n = [];
  let i = Nr(t);
  for (; i !== "/" && !r.includes(i); )
    n.unshift(i), i = Nr(i);
  for (const s of n) e.directories.includes(s) || e.directories.push(s);
}
async function Ui(e, t, r) {
  const n = et(t.path), i = kn(e);
  if (t.source === "workspace" && t.workspaceId) {
    const o = e.files.find((a) => a.id === t.workspaceId);
    return await e.saveWorkspaceFile({
      id: t.workspaceId,
      name: o?.name || wn(n),
      content: r,
      mime: t.mime || o?.mime || Ct(n)
    }), e.systemFilesChanged(), { backend: i?.opfsAvailable ? "opfs" : "indexeddb" };
  }
  if (t.source === "terminal" || t.source !== "vfs" && Jc(n)) {
    const o = Ki(e);
    return await c2(o, n), o.files[n] = r, Vc(e, o), e.systemFilesChanged(), { backend: "terminal" };
  }
  if (!i?.vfsWriteText) throw new Error("File storage is not available.");
  const s = await i.vfsWriteText(n, r);
  return e.systemFilesChanged(), { backend: String(s?.backend || "vfs") };
}
async function Qh(e, t, r) {
  const n = et(t), i = kn(e);
  if (!i?.vfsWriteBlob) {
    if (i?.vfsWriteText && (r.type.startsWith("text/") || so(n))) return Ui(e, {
      path: n,
      source: "vfs"
    }, await r.text());
    throw new Error("Binary storage is not available.");
  }
  const s = await i.vfsWriteBlob(n, r);
  return e.systemFilesChanged(), { backend: String(s?.backend || "vfs") };
}
async function ep(e, t, r = "") {
  const n = et(t);
  if (Nr(n) === "/home/hummingbird/Workspace") {
    const s = await e.createWorkspaceFile(wn(n), r);
    return e.systemFilesChanged(), Yc(n, s, kn(e));
  }
  const i = await Ui(e, { path: n }, r);
  return {
    key: (i.backend === "terminal" ? "terminal" : "vfs") + ":file:" + n,
    name: wn(n),
    kind: "file",
    path: n,
    source: i.backend === "terminal" ? "terminal" : "vfs",
    backend: i.backend,
    size: new Blob([r]).size,
    updated: Date.now(),
    mime: Ct(n)
  };
}
async function u2(e, t) {
  const r = et(t);
  if (r === "/") throw new Error("A folder name is required.");
  const n = kn(e);
  if (Jc(r) || di.map(et).includes(Nr(r))) {
    const i = Ki(e), s = Kc(i), o = [];
    let a = r;
    for (; a !== "/" && !s.includes(a); )
      o.unshift(a), a = Nr(a);
    for (const c of o) i.directories.includes(c) || i.directories.push(c);
    Vc(e, i), e.systemFilesChanged();
    return;
  }
  if (!n?.vfsMakeDir) throw new Error("File storage is not available.");
  await n.vfsMakeDir(r), e.systemFilesChanged();
}
async function tp(e, t) {
  const r = et(t.path);
  if (t.source === "workspace" && t.workspaceId) {
    await e.deleteWorkspaceFile(t.workspaceId), e.systemFilesChanged();
    return;
  }
  if (t.source === "terminal" || t.kind === "dir" && Jc(r)) {
    const i = Ki(e);
    if (t.kind === "dir") {
      if (di.map(et).includes(r)) throw new Error("System folders cannot be deleted.");
      i.directories = i.directories.filter((s) => s !== r && !s.startsWith(r + "/"));
      for (const s of Object.keys(i.files)) s.startsWith(r + "/") && delete i.files[s];
    } else delete i.files[r];
    Vc(e, i), e.systemFilesChanged();
    return;
  }
  const n = kn(e);
  if (!n?.vfsDelete) throw new Error("File storage is not available.");
  await n.vfsDelete(r), e.systemFilesChanged();
}
function Xs(e) {
  const t = e.readLocal(Yh, []);
  return Array.isArray(t) ? t.filter((r) => !!(r && typeof r == "object" && typeof r.originalPath == "string" && typeof r.content == "string")) : [];
}
function Xc(e, t) {
  e.writeLocal(Yh, t);
}
function f2(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
function d2(e, t) {
  const r = atob(e), n = new Uint8Array(r.length);
  for (let i = 0; i < r.length; i += 1) n[i] = r.charCodeAt(i);
  return new Blob([n], { type: t || "application/octet-stream" });
}
async function h2(e, t) {
  if (t.kind !== "file") return !1;
  const r = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8), n = so(t.name) || t.source === "workspace" || !!t.mime?.startsWith("text/");
  let i;
  if (n) i = {
    id: r,
    name: t.name,
    originalPath: t.path,
    source: t.source,
    workspaceId: t.workspaceId,
    mime: t.mime,
    encoding: "text",
    content: await Ys(e, t),
    deletedAt: Date.now()
  };
  else {
    const s = await Gl(e, t);
    if (s.size > 2097152) return !1;
    i = {
      id: r,
      name: t.name,
      originalPath: t.path,
      source: t.source,
      workspaceId: t.workspaceId,
      mime: t.mime || s.type,
      encoding: "base64",
      content: f2(new Uint8Array(await s.arrayBuffer())),
      deletedAt: Date.now()
    };
  }
  return Xc(e, [i, ...Xs(e)]), await tp(e, t), !0;
}
async function p2(e, t) {
  t.encoding === "base64" ? await Qh(e, t.originalPath, d2(t.content, t.mime || Ct(t.name))) : Nr(t.originalPath) === "/home/hummingbird/Workspace" ? (await e.createWorkspaceFile(t.name, t.content), e.systemFilesChanged()) : await Ui(e, {
    path: t.originalPath,
    source: t.source === "vfs" ? "vfs" : void 0
  }, t.content), Xc(e, Xs(e).filter((r) => r.id !== t.id));
}
async function v2(e, t) {
  Xc(e, Xs(e).filter((r) => r.id !== t.id));
}
function Vl(e) {
  const t = e.readLocal(Xh, []);
  return Array.isArray(t) ? t.filter((r) => typeof r == "string").map(et) : [];
}
function m2(e, t) {
  const r = et(t), n = [r, ...Vl(e).filter((i) => i !== r)].slice(0, 16);
  e.writeLocal(Xh, n);
}
async function g2(e, t = 100) {
  const r = /* @__PURE__ */ new Map(), n = Ki(e);
  for (const [s, o] of Object.entries(n.files)) r.set(s, {
    key: "terminal:file:" + s,
    name: wn(s),
    kind: "file",
    path: s,
    source: "terminal",
    backend: "terminal",
    size: new Blob([o]).size,
    updated: 0,
    mime: Ct(s)
  });
  const i = kn(e);
  for (const s of e.files) {
    const o = ua(Gc, s.name);
    r.set(o, Yc(o, s, i));
  }
  if (i?.vfsList) {
    const s = async (o, a) => {
      if (a > 4) return;
      let c = [];
      try {
        c = await i.vfsList(o === "/" ? "" : o.slice(1));
      } catch {
        return;
      }
      for (const u of c || []) {
        if (!u || !u.name) continue;
        const f = et(u.path || (o === "/" ? u.name : o + "/" + u.name));
        jo(f) || (u.kind === "dir" ? await s(f, a + 1) : r.has(f) || r.set(f, {
          key: "vfs:file:" + f,
          name: wn(f),
          kind: "file",
          path: f,
          source: "vfs",
          backend: u.backend || "opfs",
          size: u.size || 0,
          updated: u.updated || 0,
          mime: Ct(f)
        }));
      }
    };
    await s("/", 0);
  }
  return [...r.values()].sort((s, o) => (Number(o.updated) || 0) - (Number(s.updated) || 0) || s.name.localeCompare(o.name)).slice(0, t);
}
function Of(e) {
  return e.kind === "file" && (e.source === "workspace" || so(e.name) || !!e.mime?.startsWith("text/"));
}
function jr(e) {
  return e.kind === "file" && J1(e.name);
}
var w2 = /* @__PURE__ */ q('<span class="files-crumb-sep">›</span>'), _2 = /* @__PURE__ */ q('<!> <button type="button" class="files-crumb"> </button>', 1), b2 = /* @__PURE__ */ q('<button type="button" class="files-nav" data-files-up="" title="Up one folder">↑</button> <div class="files-pathbar" aria-label="Current folder"></div>', 1), y2 = /* @__PURE__ */ q('<strong class="files-view-title"> </strong>'), k2 = /* @__PURE__ */ q('<input class="files-filter" type="search" placeholder="Find in folder" aria-label="Find in folder"/> <button type="button" data-files-new-file="">+ File</button> <button type="button" data-files-new-folder="">+ Folder</button> <button type="button" data-files-import="">Import</button> <input type="file" multiple="" hidden=""/>', 1), S2 = /* @__PURE__ */ q('<div class="files-create-bar"><span> <b> </b></span> <input data-files-create-input="" type="text"/> <button type="button" class="editor-save" data-files-create-confirm="">Create</button> <button type="button">Cancel</button></div>'), Io = /* @__PURE__ */ q('<button type="button"><span class="files-nav-icon"><!></span><span> </span></button>'), x2 = /* @__PURE__ */ q('<div class="files-network" data-files-network=""><!> <h3> </h3> <dl><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Connection</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>Secure context</dt><dd> </dd></div></dl></div>'), A2 = /* @__PURE__ */ q('<button type="button"><!> <span><b> </b><small> </small></span></button>'), E2 = /* @__PURE__ */ q('<div class="files-empty"><!><b>No recent locations yet</b><small>Folders you open will appear here.</small></div>'), T2 = /* @__PURE__ */ q('<div class="files-recent-locations"><!></div>'), I2 = /* @__PURE__ */ q('<div class="files-empty"><span class="files-spinner"></span><b>Loading folders and files…</b></div>'), M2 = /* @__PURE__ */ q('<div class="files-empty"><!><b>Could not list this folder.</b><small> </small></div>'), Pf = /* @__PURE__ */ q('<button type="button"><span class="files-tile-icon"><!></span> <span class="files-tile-name"> </span></button>'), zf = /* @__PURE__ */ q('<div class="files-grid"></div>'), O2 = /* @__PURE__ */ q('<div class="files-empty"><!><b>Wastebin is empty</b><small>Deleted files appear here.</small></div>'), P2 = /* @__PURE__ */ q('<img class="files-thumb" alt="" draggable="false"/>'), z2 = /* @__PURE__ */ q('<div class="files-empty"><!> <b> </b> <small> </small></div>'), N2 = /* @__PURE__ */ q('<img class="files-detail-image"/>'), C2 = /* @__PURE__ */ q('<small class="files-detail-note">Image preview is not available.</small>'), D2 = /* @__PURE__ */ q("<!> <!>", 1), L2 = /* @__PURE__ */ q("<div><dt>Size</dt><dd> </dd></div>"), R2 = /* @__PURE__ */ q("<div><dt>Modified</dt><dd> </dd></div>"), F2 = /* @__PURE__ */ q('<button type="button" data-files-download="">Download</button>'), $2 = /* @__PURE__ */ q('<div class="files-detail-preview"><!></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Type</dt><dd> </dd></div> <!> <div><dt>Storage</dt><dd> </dd></div> <!></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-files-open=""> </button> <!> <button type="button" class="danger" data-files-delete="">Delete</button></div>', 1), j2 = /* @__PURE__ */ q('<div class="files-detail-preview"><!></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Deleted</dt><dd> </dd></div> <div><dt>Size</dt><dd> </dd></div></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-trash-restore="">Restore</button> <button type="button" class="danger" data-trash-delete="">Delete forever</button></div>', 1), H2 = /* @__PURE__ */ q('<div class="files-details" data-files-details=""><!></div>'), B2 = /* @__PURE__ */ q('<div class="files-viewer-backdrop" role="presentation"><section class="files-viewer" role="dialog" aria-modal="true"><header><b> </b> <button type="button" data-files-viewer-close="">Close</button></header> <div class="files-viewer-body"><img/></div> <footer><small> </small> <button type="button" data-files-viewer-download="">Download</button></footer></section></div>'), U2 = /* @__PURE__ */ q('<div class="files-app files-browser"><div class="files-toolbar"><div class="files-breadcrumb"><button type="button" class="files-nav" data-files-back="" title="Back">‹</button> <button type="button" class="files-nav" data-files-forward="" title="Forward">›</button> <!></div> <div class="files-toolbar-actions"><!> <button type="button" class="files-icon-button" data-files-refresh="" title="Refresh">⟳</button> <button type="button" class="files-icon-button" data-files-open-files-home="" title="Home">⌂</button></div></div> <!> <div class="files-content files-dolphin"><aside class="files-sidebar"><b>Places</b> <!> <button type="button" data-files-place="trash"><span class="files-nav-icon"><!></span><span> </span></button> <b>Remote</b> <!> <b>Recent</b> <!> <b>Devices</b> <!> <div class="files-sidebar-foot"><small>Storage</small> <em> </em></div></aside> <section class="files-main"><div class="files-stage"><!></div> <!></section></div> <div class="files-foot"><span><!></span> <span> </span></div> <!></div>');
function W2(e, t) {
  gt(t, !0);
  const r = [
    {
      id: "home",
      label: "Home",
      icon: "home",
      path: rr
    },
    {
      id: "desktop",
      label: "Desktop",
      icon: "desktop",
      path: rr + "/Desktop"
    },
    {
      id: "documents",
      label: "Documents",
      icon: "documents",
      path: rr + "/Documents"
    },
    {
      id: "downloads",
      label: "Downloads",
      icon: "downloads",
      path: rr + "/Downloads"
    },
    {
      id: "music",
      label: "Music",
      icon: "music",
      path: rr + "/Music"
    },
    {
      id: "pictures",
      label: "Pictures",
      icon: "pictures",
      path: rr + "/Pictures"
    },
    {
      id: "videos",
      label: "Videos",
      icon: "videos",
      path: rr + "/Videos"
    }
  ], n = [{
    id: "network",
    label: "Network",
    icon: "network",
    special: "network"
  }], i = [{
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
  let s = /* @__PURE__ */ W(Ue(rr)), o = /* @__PURE__ */ W(""), a = /* @__PURE__ */ W("home"), c = /* @__PURE__ */ W(Ue([])), u = /* @__PURE__ */ W(Ue([])), f = /* @__PURE__ */ W(Ue([])), d = /* @__PURE__ */ W(!1), p = /* @__PURE__ */ W(""), v = /* @__PURE__ */ W(""), h = /* @__PURE__ */ W(null), g = /* @__PURE__ */ W(Ue({})), m = /* @__PURE__ */ W(Ue({})), y = /* @__PURE__ */ W(null), A = /* @__PURE__ */ W(null), b = /* @__PURE__ */ W(Ue([rr])), I = /* @__PURE__ */ W(0), k = /* @__PURE__ */ W(""), E = /* @__PURE__ */ W(""), T = /* @__PURE__ */ W(void 0), j = /* @__PURE__ */ W(void 0), $ = 0, U = 0, Z = [], de = 0, re = 0, D = !1;
  const G = /* @__PURE__ */ be(() => l(c).find((M) => M.key === l(h)) || null), ne = /* @__PURE__ */ be(() => l(u).find((M) => "trash:" + M.id === l(h)) || null), pe = /* @__PURE__ */ be(() => l(v).trim() ? l(c).filter((M) => M.name.toLowerCase().includes(l(v).trim().toLowerCase())) : l(c)), Te = /* @__PURE__ */ be(() => l(I) > 0), ie = /* @__PURE__ */ be(() => l(I) < l(b).length - 1), ee = /* @__PURE__ */ be(() => l(o) === ""), ke = /* @__PURE__ */ be(() => fe(l(s), l(o))), X = /* @__PURE__ */ be(() => t.controller.networkInfo), se = /* @__PURE__ */ be(() => [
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
      path: Gc
    },
    {
      id: "root",
      label: "Root file system",
      icon: "root",
      path: "/"
    }
  ]), Ne = /* @__PURE__ */ be(() => {
    const M = et(l(s)).split("/").filter(Boolean), N = [{
      label: "/",
      path: "/"
    }];
    let H = "";
    for (const Q of M)
      H += "/" + Q, N.push({
        label: Q,
        path: H
      });
    return N;
  });
  function fe(M, N) {
    if (N === "network") return "Network";
    if (N === "recent-files") return "Recent Files";
    if (N === "recent-locations") return "Recent Locations";
    if (N === "trash") return "Wastebin";
    const H = et(M);
    if (H === "/home/hummingbird") return "Home";
    const Q = r.find((ve) => ve.path === H);
    return Q ? Q.label : H === "/home/hummingbird/Workspace" ? "Workspace" : H === "/" ? "Root file system" : H;
  }
  function xe(M) {
    const N = et(M);
    return [...r, ...l(se)].find((H) => H.path === N)?.id || "";
  }
  function Ie() {
    for (const M of Z) try {
      URL.revokeObjectURL(M);
    } catch {
    }
    Z = [];
  }
  function qe() {
    U += 1, Ie(), _(g, {}, !0), _(m, {}, !0), _(y, null), _(A, null);
  }
  async function me(M) {
    try {
      if (M.source === "terminal") {
        const ve = await Ys(t.controller, M);
        if (ve.startsWith("data:image/")) return ve;
        const he = new Blob([ve], { type: Ct(M.name) || "image/svg+xml" });
        if (he.size > 8388608) return null;
        const we = URL.createObjectURL(he);
        return Z.push(we), we;
      }
      const N = await Gl(t.controller, M);
      if (N.size > 8388608) return null;
      const H = N.type ? N : new Blob([N], { type: Ct(M.name) || "application/octet-stream" }), Q = URL.createObjectURL(H);
      return Z.push(Q), Q;
    } catch {
      return null;
    }
  }
  function Ee(M) {
    if (_(m, {
      ...l(m),
      [M]: !0
    }, !0), l(g)[M]) {
      const N = { ...l(g) };
      try {
        URL.revokeObjectURL(N[M]);
      } catch {
      }
      delete N[M], _(g, N, !0);
    }
    l(G)?.key === M && _(y, null), l(A)?.entry.key === M && (_(A, null), t.controller.showToast("Could not show that image.", "error"));
  }
  async function He(M) {
    if (M.kind !== "file" || !jr(M)) return null;
    if (l(g)[M.key] && !l(m)[M.key]) return l(g)[M.key];
    if (l(m)[M.key]) return null;
    if ((M.size || 0) > 8388608)
      return _(m, {
        ...l(m),
        [M.key]: !0
      }, !0), null;
    const N = await me(M);
    return D ? null : N ? (_(g, {
      ...l(g),
      [M.key]: N
    }, !0), N) : (_(m, {
      ...l(m),
      [M.key]: !0
    }, !0), null);
  }
  async function We(M) {
    const N = l(c).filter((H) => H.kind === "file" && jr(H));
    for (const H of N) {
      if (M !== $) return;
      await He(H);
    }
  }
  async function Le(M) {
    const N = ++$;
    qe(), _(d, !0), _(p, ""), M || _(h, null);
    try {
      if (l(o) === "trash")
        _(u, Xs(t.controller), !0), _(c, [], !0);
      else if (l(o) === "recent-locations")
        _(f, Vl(t.controller), !0), _(c, [], !0);
      else if (l(o) === "recent-files")
        _(c, await g2(t.controller), !0), _(u, [], !0);
      else if (l(o) === "network")
        _(c, [], !0), _(u, [], !0);
      else {
        const H = await l2(t.controller, l(s));
        if (N !== $) return;
        _(c, H, !0), _(u, [], !0);
      }
      _(u, Xs(t.controller), !0), _(f, Vl(t.controller), !0);
    } catch (H) {
      if (N !== $) return;
      _(p, H instanceof Error ? H.message : String(H), !0), _(c, [], !0);
    } finally {
      N === $ && _(d, !1);
    }
    if (N === $) {
      if (M) {
        const H = l(c).find((Q) => Q.name === M);
        if (H && (_(h, H.key, !0), jr(H))) {
          const Q = await He(H);
          l(h) === H.key && _(y, Q, !0);
        }
      } else if (l(h)) {
        const H = l(c).find((Q) => Q.key === l(h));
        H ? jr(H) && _(y, await He(H), !0) : _(h, null);
      }
      We(N);
    }
  }
  async function tt(M, N = {}) {
    const H = et(M);
    _(o, ""), _(s, H, !0), _(v, ""), _(k, ""), _(h, null), _(a, N.activeId !== void 0 ? N.activeId : xe(H), !0), N.record !== !1 && (_(b, [...l(b).slice(0, l(I) + 1), H], !0), _(I, l(b).length - 1), m2(t.controller, H)), t.controller.setWindowTitle(t.win.id, "Files — " + fe(H, "")), await Le(N.selectName);
  }
  async function z(M) {
    const N = l(I) + M;
    N < 0 || N >= l(b).length || (_(I, N), await tt(l(b)[N], {
      record: !1,
      activeId: xe(l(b)[N])
    }));
  }
  async function le() {
    l(s) !== "/" && await tt(Nr(l(s)));
  }
  async function Ae(M) {
    if (_(a, M.id, !0), M.special) {
      _(o, M.special, !0), _(h, null), _(v, ""), _(k, ""), t.controller.setWindowTitle(t.win.id, "Files — " + fe(l(s), M.special)), await Le();
      return;
    }
    M.path && await tt(M.path, { activeId: M.id });
  }
  async function P(M) {
    if (_(h, M.key, !0), _(p, ""), jr(M)) {
      const N = l(g)[M.key] || await He(M);
      l(h) === M.key && _(y, N || null, !0);
    } else _(y, null);
  }
  async function V(M) {
    if (M.kind === "dir") {
      await tt(M.path);
      return;
    }
    if (await P(M), Of(M)) {
      t.controller.openTextEditor({
        name: M.name,
        path: M.path,
        source: M.source,
        workspaceId: M.workspaceId,
        mime: M.mime
      });
      return;
    }
    if (jr(M)) {
      const N = l(g)[M.key] || await He(M);
      N ? _(A, {
        entry: M,
        url: N
      }, !0) : t.controller.showToast("Could not show that image.", "error");
      return;
    }
    t.controller.showToast(Ef(M.name, M.kind) + " cannot be opened in the text editor.");
  }
  function ge(M) {
    l(ee) && (_(k, M, !0), _(E, M === "file" ? "untitled.txt" : "New folder", !0), requestAnimationFrame(() => {
      try {
        l(T)?.focus(), l(T)?.select();
      } catch {
      }
    }));
  }
  async function Fe() {
    const M = l(E).trim();
    if (!M || M === "." || M === ".." || /[\\/]/.test(M)) {
      t.controller.showToast("Enter a valid name without slashes.", "error");
      return;
    }
    const N = ua(l(s), M), H = l(k);
    try {
      if (H === "folder")
        await u2(t.controller, N), _(k, ""), _(E, ""), await Le(M), t.controller.showToast("Created folder " + M);
      else {
        const Q = await ep(t.controller, N, "");
        _(k, ""), _(E, ""), await Le(M), t.controller.openTextEditor({
          name: Q.name,
          path: Q.path,
          source: Q.source,
          workspaceId: Q.workspaceId,
          mime: Q.mime
        });
      }
    } catch (Q) {
      t.controller.showToast("Could not create " + M + ": " + (Q instanceof Error ? Q.message : String(Q)), "error");
    }
  }
  function nt() {
    _(k, ""), _(E, "");
  }
  async function Ge(M) {
    const N = M.currentTarget, H = Array.from(N.files || []);
    if (!H.length) return;
    if (!l(ee)) {
      t.controller.showToast("Open a folder before importing files.", "error"), N.value = "";
      return;
    }
    let Q = 0;
    for (const ve of H) try {
      const he = ua(l(s), ve.name);
      l(s) === "/home/hummingbird/Workspace" ? await t.controller.importWorkspaceFile(ve) : ve.type.startsWith("text/") || so(ve.name) ? await Ui(t.controller, { path: he }, await ve.text()) : await Qh(t.controller, he, ve), Q += 1;
    } catch (he) {
      t.controller.showToast("Could not import " + ve.name + ": " + (he instanceof Error ? he.message : String(he)), "error");
    }
    N.value = "", Q && (await Le(), t.controller.showToast("Imported " + Q + " file" + (Q === 1 ? "" : "s")));
  }
  async function it(M) {
    try {
      const N = await Gl(t.controller, M);
      t.controller.downloadBlob(M.name, N);
    } catch (N) {
      t.controller.showToast("Could not download " + M.name + ": " + (N instanceof Error ? N.message : String(N)), "error");
    }
  }
  async function Pt(M) {
    const N = M.kind === "dir";
    if (await t.controller.confirm({
      title: "Delete " + M.name + "?",
      message: N ? "This folder and everything inside it will be removed." : "The file will be moved to the Wastebin when possible.",
      confirmLabel: "Delete",
      danger: !0
    }))
      try {
        let H = !1;
        N || (H = await h2(t.controller, M)), H || await tp(t.controller, M), l(h) === M.key && _(h, null), await Le(), t.controller.showToast(H ? "Moved to Wastebin: " + M.name : "Deleted " + M.name);
      } catch (H) {
        t.controller.showToast("Could not delete " + M.name + ": " + (H instanceof Error ? H.message : String(H)), "error");
      }
  }
  async function wr() {
    if (l(G)) {
      await V(l(G));
      return;
    }
    l(ne) && await rn(l(ne));
  }
  async function rn(M) {
    try {
      await p2(t.controller, M), _(h, null), await Le(), t.controller.showToast("Restored " + M.name);
    } catch (N) {
      t.controller.showToast("Could not restore " + M.name + ": " + (N instanceof Error ? N.message : String(N)), "error");
    }
  }
  async function nn(M) {
    await t.controller.confirm({
      title: "Delete " + M.name + " forever?",
      message: "This cannot be undone.",
      confirmLabel: "Delete forever",
      danger: !0
    }) && (await v2(t.controller, M), _(h, null), await Le(), t.controller.showToast("Deleted " + M.name));
  }
  async function Ut(M) {
    const N = et(M.path || "/home/hummingbird");
    await tt(N, {
      activeId: xe(N),
      selectName: M.selectName
    });
  }
  lr(() => {
    de = t.controller.systemFilesVersion;
    const M = t.controller.filesOpenRequest;
    M ? (re = M.id, Ut(M)) : (t.controller.setWindowTitle(t.win.id, "Files — Home"), Le());
  }), Yt(() => {
    const M = t.controller.systemFilesVersion;
    M !== de && (de = M, Le(l(G)?.name));
  }), Yt(() => {
    const M = t.controller.filesOpenRequest;
    !M || M.id === re || (re = M.id, Ut(M));
  }), Gi(() => {
    D = !0, $ += 1, U += 1, Ie();
  });
  var st = U2(), kt = x(st), Qt = x(kt), J = x(Qt), Se = w(J, 2), rt = w(Se, 2), ht = (M) => {
    var N = b2(), H = Nt(N), Q = w(H, 2);
    Je(Q, 23, () => l(Ne), (ve) => ve.path, (ve, he, we) => {
      var Oe = _2(), Be = Nt(Oe), Pe = (Qe) => {
        var Ke = w2();
        O(Qe, Ke);
      };
      ue(Be, (Qe) => {
        l(we) > 0 && Qe(Pe);
      });
      var ot = w(Be, 2), vt = F(ot, !0);
      Y(() => {
        ae(ot, "data-files-crumb", l(he).path), L(vt, l(he).label);
      }), C("click", ot, () => {
        tt(l(he).path);
      }), O(ve, Oe);
    }), S(Q), Y(() => H.disabled = l(s) === "/"), C("click", H, () => {
      le();
    }), O(M, N);
  }, At = (M) => {
    var N = y2(), H = F(N, !0);
    Y(() => L(H, l(ke))), O(M, N);
  };
  ue(rt, (M) => {
    l(o) === "" ? M(ht) : M(At, -1);
  }), S(Qt);
  var pt = w(Qt, 2), Sn = x(pt), _r = (M) => {
    var N = k2(), H = Nt(N);
    ft(H);
    var Q = w(H, 2), ve = w(Q, 2), he = w(ve, 2), we = w(he, 2);
    lt(we, (Oe) => _(j, Oe), () => l(j)), Y(() => {
      Q.disabled = !l(ee), ve.disabled = !l(ee), he.disabled = !l(ee);
    }), Xr(H, () => l(v), (Oe) => _(v, Oe)), C("click", Q, () => ge("file")), C("click", ve, () => ge("folder")), C("click", he, () => l(j)?.click()), C("change", we, Ge), O(M, N);
  };
  ue(Sn, (M) => {
    l(o) === "" && M(_r);
  });
  var xn = w(Sn, 2), Xn = w(xn, 2);
  S(pt), S(kt);
  var Si = w(kt, 2), oo = (M) => {
    var N = S2(), H = x(N), Q = x(H), ve = w(Q), he = F(ve, !0);
    S(H);
    var we = w(H, 2);
    ft(we), lt(we, (Pe) => _(T, Pe), () => l(T));
    var Oe = w(we, 2), Be = w(Oe, 2);
    S(N), Y(() => {
      L(Q, `${l(k) === "file" ? "New file in" : "New folder in"} `), L(he, l(s)), ae(we, "aria-label", l(k) === "file" ? "New file name" : "New folder name");
    }), C("keydown", we, (Pe) => {
      Pe.key === "Enter" && (Pe.preventDefault(), Fe()), Pe.key === "Escape" && nt();
    }), Xr(we, () => l(E), (Pe) => _(E, Pe)), C("click", Oe, () => {
      Fe();
    }), C("click", Be, nt), O(M, N);
  };
  ue(Si, (M) => {
    l(k) && l(ee) && M(oo);
  });
  var An = w(Si, 2), Qn = x(An), Lr = w(x(Qn), 2);
  Je(Lr, 17, () => r, (M) => M.id, (M, N) => {
    var H = Io(), Q = x(H), ve = x(Q);
    Ft(ve, {
      get icon() {
        return l(N).icon;
      },
      size: 18
    }), S(Q);
    var he = w(Q), we = F(he, !0);
    S(H), Y(() => {
      Ye(H, 1, Kt(l(a) === l(N).id ? "active" : "")), ae(H, "data-files-place", l(N).id), L(we, l(N).label);
    }), C("click", H, () => {
      Ae(l(N));
    }), O(M, H);
  });
  var sn = w(Lr, 2), ei = x(sn), Yi = x(ei);
  Ft(Yi, {
    icon: "trash",
    size: 18
  }), S(ei);
  var Xi = w(ei), Qi = F(Xi);
  S(sn);
  var xi = w(sn, 4);
  Je(xi, 17, () => n, (M) => M.id, (M, N) => {
    var H = Io(), Q = x(H), ve = x(Q);
    Ft(ve, {
      get icon() {
        return l(N).icon;
      },
      size: 18
    }), S(Q);
    var he = w(Q), we = F(he, !0);
    S(H), Y(() => {
      Ye(H, 1, Kt(l(a) === l(N).id ? "active" : "")), ae(H, "data-files-place", l(N).id), L(we, l(N).label);
    }), C("click", H, () => {
      Ae(l(N));
    }), O(M, H);
  });
  var es = w(xi, 4);
  Je(es, 17, () => i, (M) => M.id, (M, N) => {
    var H = Io(), Q = x(H), ve = x(Q);
    Ft(ve, {
      get icon() {
        return l(N).icon;
      },
      size: 18
    }), S(Q);
    var he = w(Q), we = F(he, !0);
    S(H), Y(() => {
      Ye(H, 1, Kt(l(a) === l(N).id ? "active" : "")), ae(H, "data-files-place", l(N).id), L(we, l(N).label);
    }), C("click", H, () => {
      Ae(l(N));
    }), O(M, H);
  });
  var ti = w(es, 4);
  Je(ti, 17, () => l(se), (M) => M.id, (M, N) => {
    var H = Io(), Q = x(H), ve = x(Q);
    Ft(ve, {
      get icon() {
        return l(N).icon;
      },
      size: 18
    }), S(Q);
    var he = w(Q), we = F(he, !0);
    S(H), Y(() => {
      Ye(H, 1, Kt(l(a) === l(N).id ? "active" : "")), ae(H, "data-files-place", l(N).id), L(we, l(N).label);
    }), C("click", H, () => {
      Ae(l(N));
    }), O(M, H);
  });
  var ts = w(ti, 2), rs = w(x(ts), 2), ns = F(rs, !0);
  S(ts), S(Qn);
  var Ai = w(Qn, 2), Ei = x(Ai), ao = x(Ei), Pa = (M) => {
    var N = x2(), H = x(N);
    Ft(H, {
      icon: "network",
      size: 64
    });
    var Q = w(H, 2), ve = F(Q, !0), he = w(Q, 2), we = x(he), Oe = w(x(we)), Be = F(Oe, !0);
    S(we);
    var Pe = w(we, 2), ot = w(x(Pe)), vt = F(ot, !0);
    S(Pe);
    var Qe = w(Pe, 2), Ke = w(x(Qe)), mt = F(Ke, !0);
    S(Qe);
    var Wt = w(Qe, 2), Zt = w(x(Wt)), er = F(Zt, !0);
    S(Wt);
    var Rr = w(Wt, 2), an = w(x(Rr)), br = F(an, !0);
    S(Rr), S(he), S(N), Y(() => {
      L(ve, l(X).online ? "Network is online" : "Network is offline"), L(Be, l(X).protocol), L(vt, l(X).host || "Local device"), L(mt, l(X).proxy), L(er, l(X).webSocket), L(br, l(X).secure ? "Yes" : "No");
    }), O(M, N);
  }, lo = (M) => {
    var N = T2(), H = x(N), Q = (he) => {
      var we = Jr(), Oe = Nt(we);
      Je(Oe, 16, () => l(f), (Be) => Be, (Be, Pe) => {
        var ot = A2(), vt = x(ot);
        Ft(vt, {
          icon: "recent-locations",
          size: 26
        });
        var Qe = w(vt, 2), Ke = x(Qe), mt = F(Ke, !0), Wt = w(Ke), Zt = F(Wt, !0);
        S(Qe), S(ot), Y((er) => {
          ae(ot, "data-files-recent-location", Pe), L(mt, er), L(Zt, Pe);
        }, [() => fe(Pe, "")]), C("click", ot, () => {
          tt(Pe);
        }), O(Be, ot);
      }), O(he, we);
    }, ve = (he) => {
      var we = E2(), Oe = x(we);
      Ft(Oe, {
        icon: "recent-locations",
        size: 58
      }), $e(2), S(we), O(he, we);
    };
    ue(H, (he) => {
      l(f).length ? he(Q) : he(ve, -1);
    }), S(N), O(M, N);
  }, is = (M) => {
    var N = I2();
    O(M, N);
  }, ss = (M) => {
    var N = M2(), H = x(N);
    Ft(H, {
      icon: "file",
      size: 54
    });
    var Q = w(H, 2), ve = F(Q, !0);
    S(N), Y(() => L(ve, l(p))), O(M, N);
  }, os = (M) => {
    var N = Jr(), H = Nt(N), Q = (he) => {
      var we = zf();
      Je(we, 21, () => l(u), (Oe) => Oe.id, (Oe, Be) => {
        var Pe = Pf();
        let ot;
        var vt = x(Pe), Qe = x(vt);
        {
          let Wt = /* @__PURE__ */ be(() => ci(l(Be).name));
          Ft(Qe, {
            get icon() {
              return l(Wt);
            },
            size: 52
          });
        }
        S(vt);
        var Ke = w(vt, 2), mt = F(Ke, !0);
        S(Pe), Y(() => {
          ot = Ye(Pe, 1, "files-tile", null, ot, { selected: l(h) === "trash:" + l(Be).id }), ae(Pe, "data-trash-item", l(Be).id), ae(Pe, "title", l(Be).originalPath), L(mt, l(Be).name);
        }), C("click", Pe, () => {
          _(h, "trash:" + l(Be).id);
        }), C("dblclick", Pe, () => {
          rn(l(Be));
        }), O(Oe, Pe);
      }), S(we), O(he, we);
    }, ve = (he) => {
      var we = O2(), Oe = x(we);
      Ft(Oe, {
        icon: "trash",
        size: 58
      }), $e(2), S(we), O(he, we);
    };
    ue(H, (he) => {
      l(u).length ? he(Q) : he(ve, -1);
    }), O(M, N);
  }, co = (M) => {
    var N = zf();
    Je(N, 21, () => l(pe), (H) => H.key, (H, Q) => {
      var ve = Pf();
      let he;
      var we = x(ve), Oe = x(we), Be = (Ke) => {
        var mt = P2();
        Y(() => ae(mt, "src", l(g)[l(Q).key])), Jt("error", mt, () => Ee(l(Q).key)), Co(mt), O(Ke, mt);
      }, Pe = /* @__PURE__ */ be(() => l(Q).kind === "file" && jr(l(Q)) && l(g)[l(Q).key] && !l(m)[l(Q).key]), ot = (Ke) => {
        {
          let mt = /* @__PURE__ */ be(() => l(Q).kind === "dir" ? "folder" : ci(l(Q).name));
          Ft(Ke, {
            get icon() {
              return l(mt);
            },
            size: 52
          });
        }
      };
      ue(Oe, (Ke) => {
        l(Pe) ? Ke(Be) : Ke(ot, -1);
      }), S(we);
      var vt = w(we, 2), Qe = F(vt, !0);
      S(ve), Y((Ke) => {
        he = Ye(ve, 1, "files-tile", null, he, { selected: l(Q).key === l(h) }), ae(ve, "data-files-entry", l(Q).path), ae(ve, "data-files-kind", l(Q).kind), ae(ve, "data-files-type", Ke), ae(ve, "title", l(Q).path), L(Qe, l(Q).name);
      }, [() => l(Q).kind === "dir" ? "folder" : ci(l(Q).name)]), C("click", ve, () => {
        P(l(Q));
      }), C("dblclick", ve, () => {
        V(l(Q));
      }), O(H, ve);
    }), S(N), O(M, N);
  }, as = (M) => {
    var N = z2(), H = x(N);
    Ft(H, {
      icon: "folder",
      size: 58
    });
    var Q = w(H, 2), ve = F(Q, !0), he = w(Q, 2), we = F(he, !0);
    S(N), Y((Oe, Be) => {
      L(ve, Oe), L(we, Be);
    }, [() => l(v).trim() ? "No files match this search" : "This folder is empty", () => l(v).trim() ? "Try another name." : "Create a file, make a folder, or import files."]), O(M, N);
  };
  ue(ao, (M) => {
    l(o) === "network" ? M(Pa) : l(o) === "recent-locations" ? M(lo, 1) : l(d) ? M(is, 2) : l(p) ? M(ss, 3) : l(o) === "trash" ? M(os, 4) : l(pe).length ? M(co, 5) : M(as, -1);
  }), S(Ei);
  var ls = w(Ei, 2), cs = (M) => {
    var N = H2(), H = x(N), Q = (he) => {
      var we = $2(), Oe = Nt(we), Be = x(Oe), Pe = (ut) => {
        var at = N2();
        Y(() => {
          ae(at, "src", l(y)), ae(at, "alt", l(G).name);
        }), Jt("error", at, () => Ee(l(G).key)), Co(at), O(ut, at);
      }, ot = /* @__PURE__ */ be(() => jr(l(G)) && l(y)), vt = (ut) => {
        var at = D2(), Fr = Nt(at);
        {
          let un = /* @__PURE__ */ be(() => l(G).kind === "dir" ? "folder" : ci(l(G).name));
          Ft(Fr, {
            get icon() {
              return l(un);
            },
            size: 76
          });
        }
        var si = w(Fr, 2), Tn = (un) => {
          var po = C2();
          O(un, po);
        }, La = /* @__PURE__ */ be(() => jr(l(G)) && l(m)[l(G).key]);
        ue(si, (un) => {
          l(La) && un(Tn);
        }), O(ut, at);
      };
      ue(Be, (ut) => {
        l(ot) ? ut(Pe) : ut(vt, -1);
      }), S(Oe);
      var Qe = w(Oe, 2), Ke = F(Qe, !0), mt = w(Qe, 2), Wt = F(mt, !0), Zt = w(mt, 2), er = x(Zt), Rr = w(x(er)), an = F(Rr, !0);
      S(er);
      var br = w(er, 2), En = (ut) => {
        var at = L2(), Fr = w(x(at)), si = F(Fr, !0);
        S(at), Y((Tn) => L(si, Tn), [() => ql(l(G).size) || "Empty"]), O(ut, at);
      };
      ue(br, (ut) => {
        l(G).kind === "file" && ut(En);
      });
      var ln = w(br, 2), cn = w(x(ln)), Ii = F(cn, !0);
      S(ln);
      var fo = w(ln, 2), Ca = (ut) => {
        var at = R2(), Fr = w(x(at)), si = F(Fr, !0);
        S(at), Y((Tn) => L(si, Tn), [() => new Date(l(G).updated).toLocaleDateString()]), O(ut, at);
      };
      ue(fo, (ut) => {
        l(G).updated && ut(Ca);
      }), S(Zt);
      var ho = w(Zt, 2), ps = x(ho), Da = F(ps, !0), Mi = w(ps, 2), vs = (ut) => {
        var at = F2();
        C("click", at, () => {
          it(l(G));
        }), O(ut, at);
      };
      ue(Mi, (ut) => {
        l(G).kind === "file" && ut(vs);
      });
      var ms = w(Mi, 2);
      S(ho), Y((ut, at, Fr) => {
        L(Ke, l(G).name), L(Wt, l(G).path), L(an, ut), L(Ii, at), L(Da, Fr);
      }, [
        () => l(G).kind === "dir" ? "Folder" : Ef(l(G).name, l(G).kind),
        () => l(G).source === "workspace" ? "Workspace" : l(G).source === "terminal" ? "Terminal VFS" : (l(G).backend || "OPFS").toUpperCase(),
        () => l(G).kind === "dir" ? "Open folder" : Of(l(G)) ? "Open in Text Editor" : jr(l(G)) ? "View image" : "Open"
      ]), C("click", ps, () => {
        wr();
      }), C("click", ms, () => {
        Pt(l(G));
      }), O(he, we);
    }, ve = (he) => {
      var we = j2(), Oe = Nt(we), Be = x(Oe);
      {
        let cn = /* @__PURE__ */ be(() => ci(l(ne).name));
        Ft(Be, {
          get icon() {
            return l(cn);
          },
          size: 76
        });
      }
      S(Oe);
      var Pe = w(Oe, 2), ot = F(Pe, !0), vt = w(Pe, 2), Qe = F(vt, !0), Ke = w(vt, 2), mt = x(Ke), Wt = w(x(mt)), Zt = F(Wt, !0);
      S(mt);
      var er = w(mt, 2), Rr = w(x(er)), an = F(Rr, !0);
      S(er), S(Ke);
      var br = w(Ke, 2), En = x(br), ln = w(En, 2);
      S(br), Y((cn, Ii) => {
        L(ot, l(ne).name), L(Qe, l(ne).originalPath), L(Zt, cn), L(an, Ii);
      }, [() => new Date(l(ne).deletedAt).toLocaleString(), () => ql(l(ne).content.length) || "Empty"]), C("click", En, () => {
        rn(l(ne));
      }), C("click", ln, () => {
        nn(l(ne));
      }), O(he, we);
    };
    ue(H, (he) => {
      l(G) ? he(Q) : l(ne) && he(ve, 1);
    }), S(N), O(M, N);
  };
  ue(ls, (M) => {
    (l(G) || l(ne)) && M(cs);
  }), S(Ai), S(An);
  var ri = w(An, 2), ni = x(ri), ii = x(ni), za = (M) => {
    var N = Tr();
    Y(() => L(N, `${l(u).length ?? ""} item${l(u).length === 1 ? "" : "s"} in Wastebin`)), O(M, N);
  }, Na = (M) => {
    var N = Tr("Network information");
    O(M, N);
  }, us = (M) => {
    var N = Tr();
    Y(() => L(N, `${l(c).length ?? ""} recent file${l(c).length === 1 ? "" : "s"}`)), O(M, N);
  }, on = (M) => {
    var N = Tr();
    Y(() => L(N, `${l(f).length ?? ""} recent location${l(f).length === 1 ? "" : "s"}`)), O(M, N);
  }, fs = (M) => {
    var N = Tr();
    Y(() => L(N, `${l(pe).length ?? ""} item${l(pe).length === 1 ? "" : "s"} in ${l(s) ?? ""}`)), O(M, N);
  };
  ue(ii, (M) => {
    l(o) === "trash" ? M(za) : l(o) === "network" ? M(Na, 1) : l(o) === "recent-files" ? M(us, 2) : l(o) === "recent-locations" ? M(on, 3) : M(fs, -1);
  }), S(ni);
  var ds = w(ni, 2), uo = F(ds, !0);
  S(ri);
  var Ti = w(ri, 2), hs = (M) => {
    var N = B2(), H = x(N), Q = x(H), ve = x(Q), he = F(ve, !0), we = w(ve, 2);
    S(Q);
    var Oe = w(Q, 2), Be = F(Oe), Pe = w(Oe, 2), ot = x(Pe), vt = F(ot, !0), Qe = w(ot, 2);
    S(Pe), S(H), S(N), Y(() => {
      ae(H, "aria-label", l(A).entry.name), L(he, l(A).entry.name), ae(Be, "src", l(A).url), ae(Be, "alt", l(A).entry.name), L(vt, l(A).entry.path);
    }), C("click", N, (Ke) => {
      Ke.target === Ke.currentTarget && _(A, null);
    }), C("click", we, () => {
      _(A, null);
    }), Jt("error", Be, () => Ee(l(A).entry.key)), Co(Be), C("click", Qe, () => {
      l(A) && it(l(A).entry);
    }), O(M, N);
  };
  ue(Ti, (M) => {
    l(A) && M(hs);
  }), S(st), Y(() => {
    J.disabled = !l(Te), Se.disabled = !l(ie), Ye(sn, 1, Kt(l(a) === "trash" ? "active" : "")), L(Qi, `Wastebin${l(u).length ? " (" + l(u).length + ")" : ""}`), L(ns, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), L(uo, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB");
  }), C("click", J, () => {
    z(-1);
  }), C("click", Se, () => {
    z(1);
  }), C("click", xn, () => {
    Le(l(G)?.name);
  }), C("click", Xn, () => {
    tt(rr, { activeId: "home" });
  }), C("click", sn, () => {
    Ae({
      id: "trash",
      label: "Wastebin",
      icon: "trash",
      special: "trash"
    });
  }), O(e, st), wt();
}
Lt([
  "click",
  "change",
  "keydown",
  "dblclick"
]);
var Z2 = /* @__PURE__ */ q("<em>•</em>"), q2 = /* @__PURE__ */ q('<div class="editor-saveas"><span>Save as</span> <input type="text" data-editor-save-as-input="" aria-label="Save file path"/> <button type="button" class="editor-save" data-editor-save-as-confirm="">Save</button> <button type="button">Cancel</button></div>'), G2 = /* @__PURE__ */ q('<div class="editor-error" role="alert"> </div>'), V2 = /* @__PURE__ */ q('<div class="editor-loading">Loading file…</div>'), K2 = /* @__PURE__ */ q('<textarea class="editor-textarea" data-editor-textarea="" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="Open a file from Files or start typing here."></textarea>'), J2 = /* @__PURE__ */ q('<div class="editor-app"><div class="editor-toolbar"><div class="editor-file"><span class="editor-file-icon"><!></span> <span class="editor-file-copy"><b> <!></b> <small> </small></span></div> <div class="editor-actions"><button type="button" data-editor-new="" title="New file">New</button> <button type="button" data-editor-open-files="" title="Open a file in Files">Open…</button> <button type="button" data-editor-reload="" title="Reload file">Reload</button> <button type="button" data-editor-download="" title="Download file">Download</button> <button type="button" class="editor-save" data-editor-save=""> </button></div></div> <!> <!> <div class="editor-body"><!></div> <div class="editor-status"><span> </span> <span> </span></div></div>');
function Y2(e, t) {
  gt(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ W("Untitled.txt"), i = /* @__PURE__ */ W(""), s = /* @__PURE__ */ W("terminal"), o = /* @__PURE__ */ W(void 0), a = /* @__PURE__ */ W(""), c = /* @__PURE__ */ W(""), u = /* @__PURE__ */ W(""), f = /* @__PURE__ */ W(!1), d = /* @__PURE__ */ W(!1), p = /* @__PURE__ */ W(""), v = /* @__PURE__ */ W(""), h = /* @__PURE__ */ W(!1), g = /* @__PURE__ */ W(""), m = /* @__PURE__ */ W(void 0), y = null, A = /* @__PURE__ */ W(1), b = /* @__PURE__ */ W(1);
  const I = /* @__PURE__ */ be(() => l(c) !== l(u)), k = /* @__PURE__ */ be(() => l(c) ? l(c).split(`
`).length : 1), E = /* @__PURE__ */ be(() => new TextEncoder().encode(l(c)).length), T = /* @__PURE__ */ be(() => ci(l(n) || "Untitled.txt"));
  function j() {
    requestAnimationFrame(() => {
      try {
        l(m)?.focus();
      } catch {
      }
    });
  }
  function $() {
    _(n, "Untitled.txt"), _(i, ""), _(s, "terminal"), _(o, void 0), _(a, "text/plain"), _(c, ""), _(u, ""), _(p, ""), _(v, ""), _(h, !1), r().setWindowTitle(t.win.id, "Text Editor");
  }
  async function U(J) {
    if (!J) {
      y = null, $();
      return;
    }
    y = J.id ?? null, _(f, !0), _(p, ""), _(v, ""), _(h, !1);
    try {
      const Se = typeof J.content == "string" ? J.content : await Ys(r(), {
        key: "",
        name: J.name,
        kind: "file",
        path: J.path,
        source: J.source,
        backend: J.source,
        workspaceId: J.workspaceId,
        mime: J.mime
      });
      _(n, J.name, !0), _(i, J.path, !0), _(s, J.source, !0), _(o, J.workspaceId, !0), _(a, J.mime || Ct(J.name), !0), _(c, Se, !0), _(u, Se, !0), r().setWindowTitle(t.win.id, J.name + " — Text Editor"), _(v, "Opened " + J.path), j();
    } catch (Se) {
      _(n, J.name, !0), _(i, J.path, !0), _(s, J.source, !0), _(o, J.workspaceId, !0), _(a, J.mime || Ct(J.name), !0), _(c, ""), _(u, ""), _(p, Se instanceof Error ? Se.message : String(Se), !0), r().setWindowTitle(t.win.id, J.name + " — Text Editor");
    } finally {
      _(f, !1);
    }
  }
  function Z() {
    r().editorRequest = {
      id: r().editorRequest?.id,
      name: l(n),
      path: l(i),
      source: l(s),
      workspaceId: l(o),
      mime: l(a),
      content: l(u)
    };
  }
  async function de() {
    if (!l(d)) {
      if (!l(i)) {
        re();
        return;
      }
      _(d, !0), _(p, "");
      try {
        const J = await Ui(r(), {
          path: l(i),
          source: l(s),
          workspaceId: l(o),
          mime: l(a)
        }, l(c));
        _(u, l(c), !0), _(v, "Saved · " + l(i) + " · " + J.backend.toUpperCase()), Z();
      } catch (J) {
        _(p, J instanceof Error ? J.message : String(J), !0);
      } finally {
        _(d, !1);
      }
    }
  }
  function re() {
    _(g, l(i) || "/home/hummingbird/Workspace/" + (l(n) || "Untitled.txt"), !0), _(h, !0);
  }
  async function D() {
    const J = et(l(g));
    if (!J || J === "/") {
      _(p, "Enter a full file path.");
      return;
    }
    _(d, !0), _(p, "");
    try {
      const Se = J.slice(J.lastIndexOf("/") + 1) || "Untitled.txt";
      let rt, ht;
      if (Nr(J) === "/home/hummingbird/Workspace") {
        const At = r().files.find((pt) => pt.name === Se);
        if (At)
          await r().saveWorkspaceFile({
            id: At.id,
            name: Se,
            content: l(c),
            mime: Ct(Se)
          }), rt = "workspace", ht = At.id;
        else {
          const pt = await ep(r(), J, l(c));
          rt = pt.source, ht = pt.workspaceId;
        }
      } else
        rt = (await Ui(r(), { path: J }, l(c))).backend === "terminal" ? "terminal" : "vfs", ht = void 0;
      _(n, Se, !0), _(i, J, !0), _(s, rt, !0), _(o, ht, !0), _(a, Ct(Se), !0), _(u, l(c), !0), _(h, !1), _(v, "Saved · " + J), r().setWindowTitle(t.win.id, Se + " — Text Editor"), Z();
    } catch (Se) {
      _(p, Se instanceof Error ? Se.message : String(Se), !0);
    } finally {
      _(d, !1);
    }
  }
  async function G() {
    l(I) && !await r().confirm({
      title: "Discard changes?",
      message: "Unsaved changes in " + l(n) + " will be lost.",
      confirmLabel: "Discard",
      danger: !0
    }) || ($(), j());
  }
  async function ne() {
    l(i) && (l(I) && !await r().confirm({
      title: "Reload file?",
      message: "Unsaved changes in " + l(n) + " will be lost.",
      confirmLabel: "Reload",
      danger: !0
    }) || await U({
      name: l(n),
      path: l(i),
      source: l(s),
      workspaceId: l(o),
      mime: l(a)
    }));
  }
  function pe() {
    r().openFilesAt(l(i) ? Nr(l(i)) : rr, l(n));
  }
  function Te() {
    r().downloadBlob(l(n), new Blob([l(c)], { type: l(a) || Ct(l(n)) }));
  }
  function ie() {
    if (!l(m)) return;
    const J = l(c).slice(0, l(m).selectionStart || 0).split(`
`);
    _(A, J.length, !0), _(b, (J[J.length - 1]?.length || 0) + 1);
  }
  function ee(J) {
    if ((J.ctrlKey || J.metaKey) && !J.altKey && (J.key === "s" || J.key === "S")) {
      J.preventDefault(), de();
      return;
    }
    if (J.key === "Tab" && !J.shiftKey && !J.ctrlKey && !J.metaKey && !J.altKey) {
      if (J.preventDefault(), !l(m)) return;
      const Se = l(m).selectionStart ?? l(c).length, rt = l(m).selectionEnd ?? l(c).length;
      _(c, l(c).slice(0, Se) + "  " + l(c).slice(rt)), requestAnimationFrame(() => {
        l(m) && (l(m).selectionStart = l(m).selectionEnd = Se + 2, ie());
      });
    }
  }
  lr(() => {
    U(r().editorRequest);
  }), Yt(() => {
    const J = r().editorRequest;
    J && (J.id ?? null) !== y && U(J);
  });
  var ke = J2(), X = x(ke), se = x(X), Ne = x(se), fe = x(Ne);
  Ft(fe, {
    get icon() {
      return l(T);
    },
    size: 30
  }), S(Ne);
  var xe = w(Ne, 2), Ie = x(xe), qe = x(Ie, !0), me = w(qe), Ee = (J) => {
    var Se = Z2();
    O(J, Se);
  };
  ue(me, (J) => {
    l(I) && J(Ee);
  }), S(Ie);
  var He = w(Ie, 2), We = F(He, !0);
  S(xe), S(se);
  var Le = w(se, 2), tt = x(Le), z = w(tt, 2), le = w(z, 2), Ae = w(le, 2), P = w(Ae, 2), V = F(P, !0);
  S(Le), S(X);
  var ge = w(X, 2), Fe = (J) => {
    var Se = q2(), rt = w(x(Se), 2);
    ft(rt);
    var ht = w(rt, 2), At = w(ht, 2);
    S(Se), Y(() => ht.disabled = l(d)), C("keydown", rt, (pt) => {
      pt.key === "Enter" && (pt.preventDefault(), D()), pt.key === "Escape" && _(h, !1);
    }), Xr(rt, () => l(g), (pt) => _(g, pt)), C("click", ht, () => {
      D();
    }), C("click", At, () => {
      _(h, !1), _(p, "");
    }), O(J, Se);
  };
  ue(ge, (J) => {
    l(h) && J(Fe);
  });
  var nt = w(ge, 2), Ge = (J) => {
    var Se = G2(), rt = F(Se, !0);
    Y(() => L(rt, l(p))), O(J, Se);
  };
  ue(nt, (J) => {
    l(p) && J(Ge);
  });
  var it = w(nt, 2), Pt = x(it), wr = (J) => {
    var Se = V2();
    O(J, Se);
  }, rn = (J) => {
    var Se = K2();
    hm(Se), lt(Se, (rt) => _(m, rt), () => l(m)), Y(() => ae(Se, "aria-label", "Editing " + l(n))), C("keydown", Se, ee), C("keyup", Se, ie), C("click", Se, ie), C("input", Se, ie), Xr(Se, () => l(c), (rt) => _(c, rt)), O(J, Se);
  };
  ue(Pt, (J) => {
    l(f) ? J(wr) : J(rn, -1);
  }), S(it);
  var nn = w(it, 2), Ut = x(nn), st = F(Ut, !0), kt = w(Ut, 2), Qt = F(kt);
  S(nn), S(ke), Y((J) => {
    L(qe, l(n)), L(We, l(i) || "Not saved yet"), le.disabled = !l(i) || l(f), P.disabled = l(d) || l(f), L(V, l(d) ? "Saving…" : "Save"), L(st, l(v) || (l(I) ? "Unsaved changes" : l(i) ? "Ready" : "Start typing or open a file")), L(Qt, `${l(k) ?? ""} lines · Ln ${l(A) ?? ""}, Col ${l(b) ?? ""} · ${J ?? ""}${l(a) ? " · " + l(a) : ""}`);
  }, [() => ql(l(E)) || "0 B"]), C("click", tt, () => {
    G();
  }), C("click", z, pe), C("click", le, () => {
    ne();
  }), C("click", Ae, Te), C("click", P, () => {
    de();
  }), O(e, ke), wt();
}
Lt([
  "click",
  "keydown",
  "keyup",
  "input"
]);
var X2 = /* @__PURE__ */ q('<button type="button"> </button>'), Q2 = /* @__PURE__ */ q('<div class="calculator-app"><input class="calculator-display" id="calc-display" readonly=""/> <div class="calculator-keys"></div></div>');
function eS(e, t) {
  gt(t, !0);
  let r = /* @__PURE__ */ W("");
  const n = /* @__PURE__ */ be(() => l(r) || "0");
  function i(p) {
    if (!/^[\d\s()+\-*/%.]+$/.test(p)) throw new Error("Invalid input");
    const v = p.match(/(?:\d+\.?\d*|\.\d+)|[()+\-*/%]/g);
    if (!v || v.join("") !== p.replace(/\s+/g, "")) throw new Error("Invalid input");
    const h = [], g = [], m = {
      "+": 1,
      "-": 1,
      "*": 2,
      "/": 2,
      "%": 2,
      neg: 3
    };
    let y = "start";
    const A = () => {
      const b = g.pop();
      if (b === "neg") {
        h.push(-h.pop());
        return;
      }
      const I = h.pop(), k = h.pop();
      if (k === void 0 || I === void 0) throw new Error("Incomplete expression");
      h.push(b === "+" ? k + I : b === "-" ? k - I : b === "*" ? k * I : b === "/" ? k / I : k % I);
    };
    for (const b of v) if (/^\d/.test(b) || /^\.\d/.test(b))
      h.push(Number(b)), y = "value";
    else if (b === "(")
      g.push(b), y = "open";
    else if (b === ")") {
      for (; g.length && g.at(-1) !== "("; ) A();
      if (g.pop() !== "(") throw new Error("Mismatched parentheses");
      y = "value";
    } else {
      let I = b;
      if (I === "-" && [
        "start",
        "operator",
        "open"
      ].includes(y) && (I = "neg"), I !== "neg") for (; g.length && g.at(-1) !== "(" && (m[g.at(-1)] || 0) >= (m[I] || 0); ) A();
      g.push(I), y = "operator";
    }
    for (; g.length; ) {
      if (g.at(-1) === "(") throw new Error("Mismatched parentheses");
      A();
    }
    if (h.length !== 1 || !Number.isFinite(h[0])) throw new Error("Cannot calculate");
    return Number(h[0].toPrecision(11)).toString();
  }
  function s(p) {
    if (p === "C") _(r, "");
    else if (p === "⌫") _(r, l(r).slice(0, -1), !0);
    else if (p === "=") try {
      _(r, i(l(r)), !0);
    } catch {
      a();
    }
    else p === "±" ? _(r, l(r).startsWith("-") ? l(r).slice(1) : "-" + l(r), !0) : _(r, l(r) + ({
      "÷": "/",
      "×": "*",
      "−": "-"
    }[p] || p));
  }
  let o = /* @__PURE__ */ W("");
  function a() {
    _(o, "Error"), _(r, ""), setTimeout(() => {
      _(o, "");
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
  var u = Q2(), f = x(u);
  ft(f);
  var d = w(f, 2);
  Je(d, 21, () => c, (p) => p[0], (p, v) => {
    var h = X2(), g = F(h, !0);
    Y(() => {
      Ye(h, 1, Kt(l(v)[1])), ae(h, "data-calc", l(v)[0]), L(g, l(v)[0]);
    }), C("click", h, () => s(l(v)[0])), O(p, h);
  }), S(d), S(u), Y(() => Do(f, l(o) || l(n))), O(e, u), wt();
}
Lt(["click"]);
function js(e) {
  return new URL(e, document.baseURI).href;
}
var Mo = null, Oo = null;
function Kl(e) {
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
function tS(e) {
  return new Promise((t) => {
    if (document.querySelector(`link[data-humming-asset="${e}"]`)) {
      t();
      return;
    }
    const r = document.createElement("link");
    r.rel = "stylesheet", r.href = e, r.dataset.hummingAsset = e, r.onload = () => t(), r.onerror = () => t(), document.head.append(r);
  });
}
function rS() {
  return Mo || (Mo = (async () => {
    const e = tS(js("./assets/xterm/xterm.css"));
    if (await Kl(js("./assets/xterm/xterm.js")), await Kl(js("./assets/xterm/addon-fit.js")), await e, !window.Terminal) throw new Error("The terminal emulator did not load.");
  })().catch((e) => {
    throw Mo = null, e;
  })), Mo;
}
function rp() {
  return Oo || (Oo = Kl(js("./assets/nano/nano.js")).then(() => {
    if (!window.createNanoModule) throw new Error("The GNU nano module did not load.");
  }).catch((e) => {
    throw Oo = null, e;
  })), Oo;
}
var qr = null;
async function nS() {
  return await rp(), window.createNanoModule({
    nanoHooks: {
      readByte: () => qr ? qr.readByte() : Promise.resolve(-1),
      readPending: () => qr ? qr.readPending() : -1,
      write: (e, t) => qr?.write(e, t)
    },
    locateFile: (e) => js("./assets/nano/" + e)
  });
}
async function iS(e) {
  const { shell: t, mount: r, onExit: n } = e;
  await Promise.all([rS(), rp()]);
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
  }), c = new o();
  a.loadAddon(c), a.open(r);
  const u = () => {
    try {
      c.fit();
    } catch {
    }
  };
  u(), requestAnimationFrame(u);
  const f = await nS(), d = await t.nanoMirror(), p = t.nanoSyncRoots(), v = new Set(d.directories);
  try {
    f.FS.mkdirTree("/home/hummingbird");
  } catch {
  }
  for (const ee of d.directories) try {
    f.FS.mkdirTree(ee);
  } catch {
  }
  for (const [ee, ke] of Object.entries(d.files)) try {
    f.FS.readFile(ee, { encoding: "utf8" }) !== ke && f.FS.writeFile(ee, ke);
  } catch {
    try {
      f.FS.writeFile(ee, ke);
    } catch {
    }
  }
  let h = e.cwd || "/home/hummingbird";
  try {
    f.FS.chdir(h);
  } catch {
    h = "/home/hummingbird";
    try {
      f.FS.chdir(h);
    } catch {
    }
  }
  f.TTY?.default_tty_ops && (f.TTY.default_tty_ops.ioctl_tiocgwinsz = () => [a.rows, a.cols]);
  const g = [], m = [];
  let y = !1, A = !1, b = !1, I = null, k = null;
  const E = new TextDecoder("utf-8"), T = new TextEncoder(), j = { dispose() {
  } }, $ = { dispose() {
  } }, U = typeof ResizeObserver < "u" ? new ResizeObserver(() => de()) : null;
  let Z = 0;
  function de() {
    y || (Z && cancelAnimationFrame(Z), Z = requestAnimationFrame(() => {
      Z = 0, u();
    }));
  }
  function re(ee) {
    if (!y)
      for (const ke of T.encode(ee)) m.length ? m.shift()(ke) : g.push(ke);
  }
  function D() {
    m.length && m.shift()(-2);
  }
  const G = {
    readByte() {
      return g.length ? Promise.resolve(g.shift()) : y ? Promise.resolve(-1) : new Promise((ee) => m.push(ee));
    },
    readPending() {
      return g.length ? g.shift() : -1;
    },
    write(ee, ke) {
      const X = E.decode(ke, { stream: !0 });
      X && (X.includes("\x1B[?1049h") && (b = !0), a.write(X), b && X.includes("\x1B[?1049l") && !I && !y && (I = setTimeout(() => {
        pe(0, "");
      }, 60)));
    }
  };
  qr = G, j.dispose = a.onData((ee) => re(ee)).dispose, $.dispose = a.onResize(() => {
    if (!(!A || y)) {
      try {
        f._nano_send_winch?.();
      } catch {
      }
      D();
    }
  }).dispose, U && U.observe(r);
  async function ne() {
    const ee = [], ke = [], X = /* @__PURE__ */ new Set(), se = /* @__PURE__ */ new Map(), Ne = (fe) => {
      let xe = [];
      try {
        xe = f.FS.readdir(fe);
      } catch {
        return;
      }
      for (const Ie of xe) {
        if (Ie === "." || Ie === "..") continue;
        const qe = fe === "/" ? "/" + Ie : fe + "/" + Ie;
        let me;
        try {
          me = f.FS.stat(qe);
        } catch {
          continue;
        }
        if (f.FS.isDir(me.mode))
          X.has(qe) || (X.add(qe), Ne(qe));
        else try {
          const Ee = f.FS.readFile(qe, { encoding: "utf8" });
          typeof Ee == "string" && se.set(qe, Ee);
        } catch {
        }
      }
    };
    for (const fe of p) try {
      f.FS.isDir(f.FS.stat(fe).mode) && Ne(fe);
    } catch {
    }
    for (const fe of X)
      v.has(fe) || fe === "/home/hummingbird" || fe === "/home/hummingbird/Workspace" || fe === "/tmp" || t.nanoMakeDir(fe);
    for (const [fe, xe] of se)
      if (!(fe.endsWith(".swp") || /\/\.[^/]+\.swp$/.test(fe)) && !(Object.prototype.hasOwnProperty.call(d.files, fe) && d.files[fe] === xe))
        try {
          await t.nanoWrite(fe, xe), ee.push(fe);
        } catch {
        }
    for (const fe of Object.keys(d.files))
      if (!se.has(fe) && p.some((xe) => fe === xe || fe.startsWith(xe + "/")))
        try {
          await t.nanoDelete(fe), ke.push(fe);
        } catch {
        }
    return {
      changed: ee,
      removed: ke
    };
  }
  async function pe(ee, ke) {
    if (y) return;
    y = !0, A = !1, I && clearTimeout(I), k && clearTimeout(k), Z && cancelAnimationFrame(Z), U?.disconnect();
    try {
      j.dispose();
    } catch {
    }
    try {
      $.dispose();
    } catch {
    }
    for (const se of m.splice(0)) se(-1);
    qr === G && (qr = null);
    let X = [];
    try {
      const se = await ne();
      X = [...se.changed, ...se.removed];
    } catch {
    }
    try {
      a.write(`\r
`);
    } catch {
    }
    await new Promise((se) => setTimeout(se, 30));
    try {
      a.dispose();
    } catch {
    }
    n({
      exitCode: ee,
      message: ke,
      changed: X
    });
  }
  try {
    a.focus();
  } catch {
  }
  const Te = t.nanoResolveArgs(e.args);
  A = !0;
  try {
    f.callMain(Te);
  } catch (ee) {
    return await pe(1, ee instanceof Error ? ee.message : String(ee)), {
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
    y || ie() || pe(1, b ? "" : "GNU nano exited before the interface opened.");
  }, 1200);
  function ie() {
    return b ? !0 : m.length > 0 || g.length > 0;
  }
  return {
    focus() {
      try {
        a.focus();
      } catch {
      }
    },
    paste(ee) {
      try {
        a.paste(ee);
      } catch {
        re(ee);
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
      if (!y) {
        y = !0, A = !1;
        for (const ee of m.splice(0)) ee(-1);
        qr === G && (qr = null), U?.disconnect(), ne().catch(() => {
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
var sS = /* @__PURE__ */ q('<p class="terminal-banner">HummingOS terminal</p>'), oS = /* @__PURE__ */ q('<p class="console-boot"> </p>'), aS = /* @__PURE__ */ q('<div class="terminal-command-line"><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <span class="terminal-command-text"> </span></div>'), lS = /* @__PURE__ */ q("<pre> </pre>"), cS = /* @__PURE__ */ q('<div class="console-output" id="console-output" role="log" aria-label="Terminal scrollback"><!> <!> <!> <form><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <input id="console-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"/></form></div>'), uS = /* @__PURE__ */ q('<div class="console-nano-loading" role="status">Starting GNU nano…</div>'), fS = /* @__PURE__ */ q('<div class="console-nano-shell" data-console-nano="true"><!> <div class="console-nano-terminal"></div></div>'), dS = /* @__PURE__ */ q('<div class="console-app" role="application" aria-label="Console"><!> <div class="terminal-context-menu" id="terminal-context-menu" role="menu" tabindex="-1"><button type="button" data-terminal-action="copy" role="menuitem">Copy selected text</button> <button type="button" data-terminal-action="paste" role="menuitem">Paste</button> <button type="button" data-terminal-action="select-all" role="menuitem">Select all</button> <div class="terminal-context-divider"></div> <button type="button" data-terminal-action="clear" role="menuitem">Clear scrollback</button> <button type="button" data-terminal-action="reset" role="menuitem">Reset terminal</button></div> <span aria-hidden="true"></span></div>');
function hS(e, t) {
  gt(t, !0);
  const r = n2(t.api), n = ki(() => Array.isArray(t.api.bootLog) ? t.api.bootLog : []);
  let i = /* @__PURE__ */ W(Ue([])), s = /* @__PURE__ */ W(!0), o = /* @__PURE__ */ W(!0), a = /* @__PURE__ */ W(!1), c = /* @__PURE__ */ W(""), u = /* @__PURE__ */ W(Ue(r.promptPath())), f = /* @__PURE__ */ W(!1), d = /* @__PURE__ */ W(0), p = /* @__PURE__ */ W(0), v = /* @__PURE__ */ W(!1), h = /* @__PURE__ */ W(null), g = /* @__PURE__ */ W(!1), m = /* @__PURE__ */ W(""), y = null, A, b, I, k, E, T, j = 0, $ = !1;
  function U() {
    I && (I.scrollTop = I.scrollHeight);
  }
  function Z() {
    _(f, !1);
  }
  function de(P, V) {
    !T || !b || (T.style.left = Math.max(0, Math.min(b.clientWidth - 9, P)) + "px", T.style.top = Math.max(0, Math.min(b.clientHeight - 18, V)) + "px", _(v, !0));
  }
  function re() {
    const P = k;
    if (!P?.isConnected || !b) return;
    const V = document.createElement("canvas").getContext("2d");
    if (!V) return;
    V.font = getComputedStyle(P).font;
    const ge = P.getBoundingClientRect(), Fe = b.getBoundingClientRect(), nt = P.selectionStart ?? P.value.length, Ge = P.value.slice(0, nt);
    de(ge.left - Fe.left + V.measureText(Ge).width - P.scrollLeft, ge.top - Fe.top + 1);
  }
  function D() {
    const P = k;
    if (!P || P.disabled) return;
    P.focus({ preventScroll: !0 });
    const V = P.value.length;
    try {
      P.setSelectionRange(V, V);
    } catch {
    }
    requestAnimationFrame(() => {
      $ || re();
    });
  }
  function G(P) {
    P.length && _(i, [...l(i), ...P], !0);
  }
  async function ne(P) {
    if (P.preventDefault(), l(a) || $) return;
    Z();
    const V = l(c).trim();
    if (!V) {
      _(c, ""), await tr(), U(), D();
      return;
    }
    const ge = r.promptPath();
    _(a, !0);
    const Fe = await r.submit(V);
    if (!$) {
      if (Fe.run?.kind === "nano") {
        j += 1, G([{
          id: -j,
          kind: "command",
          text: V,
          promptPath: ge
        }]), _(u, r.promptPath(), !0), _(c, ""), _(a, !1), _(v, !1), Z(), _(h, {
          args: Fe.run.args,
          cwd: Fe.run.cwd
        }, !0), _(g, !0), _(m, ""), await tr(), U(), await pe();
        return;
      }
      Fe.clear ? (_(i, [], !0), _(s, !!Fe.showBanner, !0), _(o, !1)) : (j += 1, G([{
        id: -j,
        kind: "command",
        text: V,
        promptPath: ge
      }, ...Fe.entries])), _(u, r.promptPath(), !0), _(c, ""), _(a, !1), await tr(), U(), D();
    }
  }
  async function pe() {
    const P = l(h);
    if (!(!P || !A))
      try {
        y && (y.kill(), y = null);
        const V = await iS({
          shell: r,
          args: P.args,
          cwd: P.cwd,
          mount: A,
          onExit: (ge) => {
            Te(ge);
          }
        });
        if ($ || !l(h) || P !== l(h)) {
          V.kill();
          return;
        }
        y = V, _(g, !1), V.focus();
      } catch (V) {
        _(g, !1), y = null, await Te({
          exitCode: 1,
          message: V instanceof Error ? V.message : String(V),
          changed: []
        });
      }
  }
  async function Te(P) {
    if (y = null, _(h, null), _(g, !1), $) return;
    const V = P.changed.length ? " · " + P.changed.length + " file" + (P.changed.length === 1 ? "" : "s") + " saved" : "", ge = P.message ? P.message : "GNU nano closed" + V;
    G([{
      id: -++j,
      kind: P.exitCode ? "error" : "muted",
      text: ge
    }]), _(u, r.promptPath(), !0), await tr(), U(), D();
  }
  async function ie(P) {
    if (P.key === "ArrowUp") {
      const V = r.historyUp();
      if (V !== null) {
        P.preventDefault(), _(c, V, !0), await tr();
        const ge = l(c).length;
        try {
          k.setSelectionRange(ge, ge);
        } catch {
        }
        requestAnimationFrame(() => re());
      }
    } else if (P.key === "ArrowDown") {
      const V = r.historyDown();
      if (V !== null) {
        P.preventDefault(), _(c, V, !0), await tr();
        const ge = l(c).length;
        try {
          k.setSelectionRange(ge, ge);
        } catch {
        }
        requestAnimationFrame(() => re());
      }
    } else if (P.key === "Tab") {
      P.preventDefault();
      const V = k?.selectionStart ?? l(c).length, ge = r.complete(l(c), V);
      ge.printed && G([{
        id: -++j,
        kind: "muted",
        text: ge.printed
      }]), _(c, ge.value, !0), await tr();
      try {
        k.setSelectionRange(ge.cursor, ge.cursor);
      } catch {
      }
      U(), re();
    } else (P.ctrlKey || P.metaKey) && P.key.toLowerCase() === "l" ? (P.preventDefault(), _(i, [], !0), _(s, !1), _(o, !1), await tr(), U(), D()) : P.key === "Escape" && Z();
  }
  function ee(P) {
    P.key === "Escape" && Z();
  }
  async function ke(P) {
    if (E?.contains(P.target)) return;
    if (l(h)) {
      if (P.target?.closest(".terminal-context-menu")) return;
      y?.focus();
      return;
    }
    const V = k;
    if (!(!V || V.disabled)) {
      if (P.target === V) {
        requestAnimationFrame(() => re());
        return;
      }
      window.getSelection()?.toString() || D();
    }
  }
  function X(P) {
    l(f) && E && !E.contains(P.target) && Z();
  }
  function se() {
    re();
  }
  function Ne(P) {
    P.target === k && re();
  }
  function fe(P) {
    P.target === k && re();
  }
  function xe(P) {
    if (P.preventDefault(), !b) return;
    const V = b.getBoundingClientRect();
    _(d, Math.max(4, Math.min(V.width - 196, P.clientX - V.left)), !0), _(p, Math.max(4, Math.min(V.height - 214, P.clientY - V.top)), !0), _(f, !0);
  }
  async function Ie() {
    let P = (l(h) && y ? y.getSelection() : "") || window.getSelection()?.toString() || "";
    const V = k;
    if (!P && V && V.selectionStart !== V.selectionEnd && (P = V.value.slice(V.selectionStart ?? 0, V.selectionEnd ?? 0)), !P) {
      t.api.showToast("Select terminal text to copy.");
      return;
    }
    try {
      await navigator.clipboard.writeText(P), t.api.showToast("Copied selected text.");
    } catch {
      const ge = document.createElement("textarea");
      ge.value = P, document.body.append(ge), ge.select();
      try {
        document.execCommand("copy"), t.api.showToast("Copied selected text.");
      } catch {
        t.api.showToast("Clipboard access was blocked.");
      }
      ge.remove();
    }
  }
  async function qe() {
    const P = k;
    if (!(!l(h) && !P))
      try {
        const V = await navigator.clipboard.readText();
        if (l(h) && y) {
          y.focus(), y.paste(V);
          return;
        }
        if (!P) return;
        P.focus();
        const ge = P.selectionStart ?? P.value.length, Fe = P.selectionEnd ?? P.value.length;
        P.setRangeText(V, ge, Fe, "end"), _(c, P.value, !0), requestAnimationFrame(() => re());
      } catch {
        t.api.showToast("Clipboard access was blocked. Use Ctrl+V in the prompt.");
      }
  }
  function me() {
    if (!I) return;
    const P = document.createRange();
    P.selectNodeContents(I);
    const V = window.getSelection();
    V && (V.removeAllRanges(), V.addRange(P));
  }
  async function Ee(P) {
    Z(), !(l(h) && (P === "clear" || P === "reset" || P === "select-all")) && (P === "copy" ? await Ie() : P === "paste" ? await qe() : P === "select-all" ? me() : P === "clear" ? (_(i, [], !0), _(s, !1), _(o, !1)) : P === "reset" && (_(i, [], !0), _(o, !1), _(s, !0), await tr(), U(), D()), (P === "copy" || P === "paste" || P === "select-all") && (await tr(), re()));
  }
  function He(P) {
    const V = P.target.closest("[data-terminal-action]");
    V?.dataset.terminalAction && Ee(V.dataset.terminalAction);
  }
  lr(() => {
    const P = () => {
      k === document.activeElement && re();
    };
    return window.addEventListener("resize", P), U(), D(), () => {
      $ = !0, y && (y.kill(), y = null), window.removeEventListener("resize", P);
    };
  });
  var We = dS(), Le = x(We), tt = (P) => {
    var V = cS(), ge = x(V), Fe = (st) => {
      var kt = sS();
      O(st, kt);
    };
    ue(ge, (st) => {
      l(s) && st(Fe);
    });
    var nt = w(ge, 2), Ge = (st) => {
      var kt = Jr(), Qt = Nt(kt);
      Je(Qt, 17, () => n, Qo, (J, Se) => {
        var rt = oS(), ht = F(rt, !0);
        Y((At) => L(ht, At), [() => t2(l(Se))]), O(J, rt);
      }), O(st, kt);
    };
    ue(nt, (st) => {
      l(o) && st(Ge);
    });
    var it = w(nt, 2);
    Je(it, 17, () => l(i), (st) => st.id, (st, kt) => {
      var Qt = Jr(), J = Nt(Qt), Se = (ht) => {
        var At = aS(), pt = x(At), Sn = w(x(pt), 2), _r = F(Sn, !0);
        $e(), S(pt);
        var xn = w(pt, 2), Xn = F(xn, !0);
        S(At), Y(() => {
          L(_r, l(kt).promptPath), L(Xn, l(kt).text);
        }), O(ht, At);
      }, rt = (ht) => {
        var At = lS(), pt = F(At, !0);
        Y(() => {
          Ye(At, 1, "terminal-result" + (l(kt).kind === "error" ? " terminal-error" : l(kt).kind === "muted" ? " terminal-muted" : l(kt).kind === "hummingfetch" ? " hummingfetch-output" : "")), L(pt, l(kt).text);
        }), O(ht, At);
      };
      ue(J, (ht) => {
        l(kt).kind === "command" ? ht(Se) : ht(rt, -1);
      }), O(st, Qt);
    });
    var Pt = w(it, 2), wr = x(Pt), rn = w(x(wr), 2), nn = F(rn, !0);
    $e(), S(wr);
    var Ut = w(wr, 2);
    ft(Ut), lt(Ut, (st) => k = st, () => k), S(Pt), S(V), lt(V, (st) => I = st, () => I), Y(() => {
      Ye(Pt, 1, Kt(l(a) ? "console-form terminal-submitted-line" : "console-form")), L(nn, l(u)), Ut.disabled = l(a), Ye(Ut, 1, Kt(l(a) ? "terminal-submitted-input" : void 0));
    }), Jt("submit", Pt, ne), C("keydown", Ut, ie), Xr(Ut, () => l(c), (st) => _(c, st)), O(P, V);
  }, z = (P) => {
    var V = fS(), ge = x(V), Fe = (Ge) => {
      var it = uS();
      O(Ge, it);
    };
    ue(ge, (Ge) => {
      l(g) && Ge(Fe);
    });
    var nt = w(ge, 2);
    lt(nt, (Ge) => A = Ge, () => A), S(V), O(P, V);
  };
  ue(Le, (P) => {
    l(h) ? P(z, -1) : P(tt);
  });
  var le = w(Le, 2);
  lt(le, (P) => E = P, () => E);
  var Ae = w(le, 2);
  lt(Ae, (P) => T = P, () => T), S(We), lt(We, (P) => b = P, () => b), Y(() => {
    ae(le, "hidden", !l(f)), Zn(le, `left:${l(d) ?? ""}px;top:${l(p) ?? ""}px`), Ye(Ae, 1, Kt(l(v) ? "terminal-floating-cursor is-visible" : "terminal-floating-cursor"));
  }), C("contextmenu", We, xe), C("click", We, ke), C("pointerdown", We, X), C("keydown", We, ee), C("input", We, se), C("keyup", We, Ne), C("focusin", We, fe), C("click", le, He), C("keydown", le, ee), O(e, We), wt();
}
Lt([
  "contextmenu",
  "click",
  "pointerdown",
  "keydown",
  "input",
  "keyup",
  "focusin"
]);
var cl = /* @__PURE__ */ new Map(), pS = /* @__PURE__ */ q('<button type="button"> </button>'), vS = /* @__PURE__ */ q('<img alt=""/>'), mS = /* @__PURE__ */ q('<button type="button" class="settings-picture-button">Remove picture</button>'), gS = /* @__PURE__ */ q('<small class="settings-inline-note">Sign in first to save a profile picture.</small>'), wS = /* @__PURE__ */ q('<p class="settings-avatar-error" role="alert"> </p>'), _S = /* @__PURE__ */ q("<option> </option>"), bS = /* @__PURE__ */ q('<button type="button"><i></i> </button>'), yS = /* @__PURE__ */ q('<button type="button"><img class="wall-swatch" alt="" loading="lazy" decoding="async"/> <b> </b></button>'), kS = /* @__PURE__ */ q('<div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small> <button type="button" class="settings-link">Refresh</button></div>'), SS = /* @__PURE__ */ q('<span class="settings-app-icon"><!></span>'), xS = /* @__PURE__ */ q('<label><input type="checkbox"/> <span> </span></label>'), AS = /* @__PURE__ */ q('<div class="settings-app-perms"></div>'), ES = /* @__PURE__ */ q('<p class="settings-app-noperms">No permissions requested.</p>'), TS = /* @__PURE__ */ q('<div class="settings-app-card"><div class="settings-app-head"><!> <div class="settings-app-title"><b> </b> <small> </small></div></div> <p> </p> <!> <div class="settings-app-actions"><button type="button">Open</button> <button type="button" class="settings-uninstall">Uninstall</button></div></div>'), IS = /* @__PURE__ */ q('<div class="settings-apps"></div>'), MS = /* @__PURE__ */ q('<p class="settings-apps-empty">No installed applications yet.</p>'), OS = /* @__PURE__ */ q('<p class="settings-inline-note" id="disk-note"> </p>'), PS = /* @__PURE__ */ q('<div class="settings-app"><aside class="settings-sidebar"><b>Settings</b> <!></aside> <div class="settings-page"><section class="settings-account" id="settings-account"><h2>Account</h2> <div class="settings-account-row"><span class="settings-account-avatar" aria-hidden="true"><!></span> <div class="settings-account-info"><b> </b> <small> </small></div> <button type="button" class="settings-signin" data-action="signin"> </button></div> <div class="settings-picture-actions"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden=""/> <button type="button" class="settings-picture-button"> </button> <!> <!></div> <!> <label class="setting-check"><span><b>Login screen when HummingOS opens</b><small>Show the login screen at startup. You can still continue without an account.</small></span> <input id="lock-on-open" type="checkbox"/></label> <p>Signing in is optional. Use the sign-in button above, or press the Windows key and choose Sign in. Logging out locks the desktop.</p> <label class="setting-check settings-select-row"><span><b>Automatic locking</b><small>Lock the desktop to the login screen after this time without activity. Choose Off to disable automatic locking.</small></span> <select id="auto-lock-minutes"></select></label></section> <section id="settings-appearance"><h2>Appearance</h2> <p>Choose a theme.</p> <div class="theme-grid"></div> <label class="setting-range"><span><b>Accent color</b><small>Highlight color for buttons, links and selected items.</small></span> <input type="color" id="accent-color"/></label> <label class="setting-check settings-select-row"><span><b>Text size</b><small>Scale text in the desktop and apps.</small></span> <select id="font-scale"><option>Small (90%)</option><option>Normal (100%)</option><option>Large (110%)</option><option>Extra large (120%)</option></select></label> <label class="setting-check settings-select-row"><span><b>Desktop zoom</b><small>Scale the whole desktop.</small></span> <select id="zoom-level"><option>75%</option><option>80%</option><option>90%</option><option>100%</option><option>110%</option><option>125%</option><option>150%</option></select></label> <label class="setting-check"><span><b>Animations</b><small>Animate windows, menus and panels.</small></span> <input id="animations" type="checkbox"/></label></section> <section id="settings-background"><h2>Desktop background</h2> <p>Choose a desktop background.</p> <div class="wall-grid"></div> <div class="wall-apply-row"><span> </span> <button type="button" data-wall-apply="">Apply</button></div></section> <section id="settings-taskbar"><h2>Home taskbar</h2> <div class="theme-grid taskbar-mode-grid"><button type="button" data-taskbar-mode="docked"><i class="swatch docked"></i>Docked</button> <button type="button" data-taskbar-mode="floating"><i class="swatch floating"></i>Floating island</button></div> <label class="setting-check"><span><b>Liquid glass</b><small>Use a clear, blurred glass panel with a bright top edge.</small></span> <input id="taskbar-liquid-glass" type="checkbox"/></label> <label class="setting-check"><span><b>Automatically hide Home taskbar</b><small>Move the pointer to the bottom edge to reveal it.</small></span> <input id="taskbar-autohide" type="checkbox"/></label> <label class="setting-range"><span><b>Taskbar transparency</b><small>Drag right to make the taskbar panel more transparent. It works with docked, floating island and liquid glass modes.</small></span> <input id="taskbar-transparency" type="range" min="0" max="90" step="1"/> <output id="taskbar-transparency-value"> </output></label> <label class="setting-check settings-select-row"><span><b>Icon size</b><small>Change the size of taskbar icons.</small></span> <select id="taskbar-icon-size"><option>Small</option><option>Normal</option><option>Large</option></select></label> <label class="setting-check"><span><b>Show seconds in clock</b><small>Show seconds in the taskbar and lock screen clock.</small></span> <input id="taskbar-show-seconds" type="checkbox"/></label> <label class="setting-check"><span><b>24-hour clock</b><small>Use a 24-hour time format.</small></span> <input id="clock-24h" type="checkbox"/></label></section> <section id="settings-desktop"><h2>Desktop</h2> <label class="setting-check"><span><b>Show desktop icons</b><small>Show application icons on the desktop.</small></span> <input id="show-desktop-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Reduce motion</b><small>Shorten transitions and animations.</small></span> <input id="reduce-motion" type="checkbox"/></label> <div class="settings-action-row"><button type="button" class="settings-startup">Reset desktop settings</button></div></section> <section id="settings-browser"><h2>Browser opening</h2> <label class="field"><b>Open Browser in</b> <select id="browser-open-mode"><option>Normal page</option><option>about:blank</option><option>blob:</option></select></label> <label class="setting-check"><span><b>Automatically use this opening mode</b><small>Apply the selected wrapper every time Browser opens.</small></span> <input id="browser-auto-open" type="checkbox"/></label> <p>Changes apply the next time Browser opens.</p></section> <section id="settings-applications"><h2>Applications</h2> <p>Install <b>.hmng</b> executables or HTML apps. They appear in the launcher.</p> <div class="settings-app-actions"><input type="file" accept=".hmng,application/x-hummingos-package" hidden=""/> <input type="file" accept=".html,.htm,text/html" hidden=""/> <button type="button" class="settings-startup">Install .hmng package</button> <button type="button" class="settings-startup">Import HTML app</button></div> <!> <!></section> <section id="settings-files"><h2>Files &amp; disk</h2> <p>Open <b>Root file system</b> in Files to browse and edit desktop, app and cache files.</p> <label class="setting-range"><span><b>Disk size</b><small>Set the virtual disk size. The browser sets the real storage limit for this site.</small></span> <input id="disk-size" type="number" min="1" max="1024" step="1"/> <output>GB</output></label> <div class="settings-action-row"><button type="button" class="settings-startup" id="disk-apply"> </button> <button type="button" class="settings-startup">Refresh storage</button></div> <!> <div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small></div> <div class="settings-action-row"><button type="button" class="settings-startup settings-logout">Clear browser data</button></div></section> <section id="settings-network"><h2>Network</h2> <p>Connection details come from the browser.</p> <dl class="settings-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Origin</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div></dl></section> <section id="settings-about"><h2>About this desktop</h2> <p>HummingOS stores desktop files, apps, accounts, settings and caches in this browser. The browser provides the network connection and the application engine.</p> <div class="settings-action-row"><button type="button" data-action="logout" class="settings-startup settings-logout" title="Lock HummingOS and return to the login screen">Log out / Lock screen</button> <button type="button" data-action="startup" class="settings-startup">Return to startup</button></div></section></div></div>');
function zS(e, t) {
  gt(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ W(null);
  const i = /* @__PURE__ */ be(() => l(n) ?? r().prefs.wallpaper);
  let s = /* @__PURE__ */ W(Ue({})), o, a, c, u = /* @__PURE__ */ W(""), f = /* @__PURE__ */ W(!1), d = /* @__PURE__ */ W(null), p = /* @__PURE__ */ W(!1), v = /* @__PURE__ */ W(null), h = /* @__PURE__ */ W(10), g = /* @__PURE__ */ W(!1), m = /* @__PURE__ */ W(""), y = /* @__PURE__ */ W("#2f7fb8"), A, b = /* @__PURE__ */ W("account");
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
  function k(R) {
    _(b, R, !0);
    const K = document.getElementById("settings-" + R);
    if (!K || !A) return;
    const ce = A.scrollTop + K.getBoundingClientRect().top - A.getBoundingClientRect().top - 8;
    A.scrollTo({
      top: Math.max(0, ce),
      behavior: r().prefs.reduceMotion || !r().prefs.animations ? "auto" : "smooth"
    });
  }
  function E() {
    if (!A) return;
    const R = A.getBoundingClientRect().top;
    let K = I[0];
    for (const ce of I) {
      const _e = document.getElementById("settings-" + ce);
      _e && _e.getBoundingClientRect().top - R <= 30 && (K = ce);
    }
    K !== l(b) && _(b, K, !0);
  }
  const T = /* @__PURE__ */ be(() => r().activeAccount), j = /* @__PURE__ */ be(() => r().apps.filter((R) => R.source !== "builtin")), $ = /* @__PURE__ */ be(() => !l(d)?.quota || !l(d)?.usage ? 0 : Math.min(100, Math.round(l(d).usage / l(d).quota * 1e3) / 10));
  function U(R) {
    const K = Number(R) || 0;
    return K < 1024 ? K + " B" : K < 1048576 ? (K / 1024).toFixed(1) + " KB" : K < 1073741824 ? (K / 1048576).toFixed(1) + " MB" : (K / 1073741824).toFixed(2) + " GB";
  }
  async function Z(R, K) {
    if (l(s)[R]) return;
    const ce = cl.get(R);
    if (ce) {
      _(s, {
        ...l(s),
        [R]: ce
      }, !0);
      return;
    }
    const _e = qh(R);
    try {
      if (typeof createImageBitmap == "function") {
        const St = await fetch(`./assets/wallpapers/${K}`, { cache: "force-cache" });
        if (!St.ok) throw new Error("HTTP " + St.status);
        const yr = await St.blob(), $r = await createImageBitmap(yr, {
          resizeWidth: 360,
          resizeHeight: 204,
          resizeQuality: "low"
        }), kr = document.createElement("canvas");
        kr.width = $r.width, kr.height = $r.height;
        const vo = kr.getContext("2d", { alpha: !1 });
        if (vo) {
          vo.drawImage($r, 0, 0, kr.width, kr.height), $r.close?.();
          let oi = await new Promise((fn) => kr.toBlob(fn, "image/webp", 0.58));
          if (oi || (oi = await new Promise((fn) => kr.toBlob(fn, "image/jpeg", 0.58))), oi) {
            const fn = URL.createObjectURL(oi);
            cl.set(R, fn), _(s, {
              ...l(s),
              [R]: fn
            }, !0);
            return;
          }
        }
        $r.close?.();
      }
      cl.set(R, _e), _(s, {
        ...l(s),
        [R]: _e
      }, !0);
    } catch {
      _(s, {
        ...l(s),
        [R]: _e
      }, !0);
    }
  }
  async function de() {
    try {
      _(d, await r().storage?.storageEstimate?.() || null, !0);
    } catch {
      _(d, null);
    }
    try {
      _(v, await navigator.storage?.persisted?.() ?? null, !0);
    } catch {
    }
    if (!l(m)) {
      const R = Math.max(10, Math.round((l(d)?.quota || 0) / 1073741824 * 10) / 10);
      _(h, r().prefs.virtualDiskGb || R, !0);
    }
  }
  async function re() {
    _(g, !0), _(m, "");
    const R = Math.max(1, Math.min(1024, Number(l(h)) || 10));
    _(h, R, !0);
    try {
      navigator.storage?.persist && await navigator.storage.persist(), _(v, await navigator.storage?.persisted?.() ?? l(v), !0);
      const K = r().storage;
      K?.setSystemMetadata && await K.setSystemMetadata("virtualDiskGb", R), r().prefs.virtualDiskGb = R, r().savePrefs(), _(d, await r().storage?.storageEstimate?.() || l(d), !0);
      const ce = (l(d)?.quota || 0) / 1073741824;
      _(m, `Disk size set to ${R} GB in HummingOS. This browser allows about ${ce.toFixed(1)} GB of storage for this site, so the real limit is ${Math.min(R, ce).toFixed(1)} GB.`);
    } catch (K) {
      _(m, K instanceof Error ? K.message : String(K), !0);
    } finally {
      _(g, !1);
    }
  }
  async function D() {
    if (await r().confirm({
      title: "Clear all HummingOS data?",
      message: "This removes files, apps, accounts and settings stored in this browser.",
      confirmLabel: "Clear data",
      danger: !0
    }))
      try {
        if (navigator.storage?.getDirectory) {
          const R = await navigator.storage.getDirectory();
          for await (const [K] of R.entries()) try {
            await R.removeEntry(K, { recursive: !0 });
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
      for (const K of $s) {
        if (R) return;
        await Z(K.id, K.file);
      }
    })(), de(), (async () => {
      try {
        const K = r().storage, ce = Number(await K?.getSystemMetadata?.("virtualDiskGb", 0));
        ce > 0 ? _(h, ce, !0) : _(h, r().prefs.virtualDiskGb || l(h), !0), _(y, r().prefs.accentColor || "#2f7fb8", !0);
      } catch {
      }
    })(), () => {
      R = !0;
    };
  });
  function G() {
    r().setWallpaper(l(i)), r().showToast("Desktop background applied");
  }
  async function ne(R) {
    const K = R.currentTarget, ce = K.files?.[0];
    if (K.value = "", !(!ce || !l(T))) {
      _(u, ""), _(f, !0);
      try {
        await r().updateAvatar(l(T).id, ce);
      } catch (_e) {
        _(u, _e instanceof Error ? _e.message : String(_e), !0);
      } finally {
        _(f, !1);
      }
    }
  }
  async function pe() {
    if (l(T)) {
      _(u, "");
      try {
        await r().removeAvatar(l(T).id);
      } catch (R) {
        _(u, R instanceof Error ? R.message : String(R), !0);
      }
    }
  }
  async function Te(R) {
    const K = R.currentTarget, ce = K.files?.[0];
    if (K.value = "", !!ce) {
      _(p, !0);
      try {
        const _e = new Uint8Array(await ce.arrayBuffer());
        await r().promptInstallHmng(_e, ce.name);
      } catch (_e) {
        r().showToast(_e instanceof Error ? _e.message : String(_e), "error");
      } finally {
        _(p, !1);
      }
    }
  }
  async function ie(R) {
    const K = R.currentTarget, ce = K.files?.[0];
    if (K.value = "", !!ce)
      try {
        if (ce.size > 4194304) throw new Error("HTML apps up to 4 MB can be imported here. Use an HMNG package for larger apps.");
        const _e = await ce.text();
        await r().installHtmlText(_e, ce.name);
      } catch (_e) {
        r().showToast(_e instanceof Error ? _e.message : String(_e), "error");
      }
  }
  function ee(R, K) {
    const ce = R.grantedPermissions || [], _e = ce.includes(K) ? ce.filter((St) => St !== K) : [...ce, K];
    r().setAppPermissions(R.id, _e);
  }
  function ke(R) {
    return R.runtime === "hmng" ? "HMNG executable" : "HTML application";
  }
  function X(R) {
    r().prefs.taskbarTransparency = Math.max(0, Math.min(90, Number(R) || 0));
  }
  var se = PS(), Ne = x(se), fe = w(x(Ne), 2);
  Je(fe, 17, () => I, Qo, (R, K) => {
    var ce = pS();
    let _e;
    var St = F(ce, !0);
    Y(() => {
      ae(ce, "data-settings-jump", l(K)), _e = Ye(ce, 1, "", null, _e, { active: l(b) === l(K) }), L(St, l(K) === "account" ? "Account" : l(K) === "appearance" ? "Appearance" : l(K) === "background" ? "Desktop background" : l(K) === "taskbar" ? "Home taskbar" : l(K) === "desktop" ? "Desktop" : l(K) === "browser" ? "Browser opening" : l(K) === "applications" ? "Applications" : l(K) === "files" ? "Files & disk" : l(K) === "network" ? "Network" : "About");
    }), C("click", ce, () => k(l(K))), O(R, ce);
  }), S(Ne);
  var xe = w(Ne, 2), Ie = x(xe), qe = w(x(Ie), 2), me = x(qe), Ee = x(me), He = (R) => {
    var K = vS();
    Y(() => ae(K, "src", r().avatar)), O(R, K);
  }, We = (R) => {
    var K = Tr();
    Y((ce) => L(K, ce), [() => Cs(r().displayName)]), O(R, K);
  };
  ue(Ee, (R) => {
    r().avatar ? R(He) : R(We, -1);
  }), S(me);
  var Le = w(me, 2), tt = x(Le), z = F(tt, !0), le = w(tt, 2), Ae = F(le, !0);
  S(Le);
  var P = w(Le, 2), V = F(P, !0);
  S(qe);
  var ge = w(qe, 2), Fe = x(ge);
  lt(Fe, (R) => o = R, () => o);
  var nt = w(Fe, 2), Ge = F(nt, !0), it = w(nt, 2), Pt = (R) => {
    var K = mS();
    Y(() => K.disabled = l(f)), C("click", K, pe), O(R, K);
  };
  ue(it, (R) => {
    l(T)?.avatar && R(Pt);
  });
  var wr = w(it, 2), rn = (R) => {
    var K = gS();
    O(R, K);
  };
  ue(wr, (R) => {
    l(T) || R(rn);
  }), S(ge);
  var nn = w(ge, 2), Ut = (R) => {
    var K = wS(), ce = F(K, !0);
    Y(() => L(ce, l(u))), O(R, K);
  };
  ue(nn, (R) => {
    l(u) && R(Ut);
  });
  var st = w(nn, 2), kt = w(x(st), 2);
  ft(kt), S(st);
  var Qt = w(st, 4), J = w(x(Qt), 2);
  Je(J, 21, () => G0, (R) => R.value, (R, K) => {
    var ce = _S(), _e = F(ce, !0), St = {};
    Y((yr) => {
      L(_e, l(K).label), St !== (St = yr) && (ce.value = (ce.__value = St) ?? "");
    }, [() => String(l(K).value)]), O(R, ce);
  }), S(J);
  var Se;
  bs(J), S(Qt), S(Ie);
  var rt = w(Ie, 2), ht = w(x(rt), 4);
  Je(ht, 21, () => Zh, (R) => R.id, (R, K) => {
    var ce = bS(), _e = x(ce), St = w(_e, 1, !0);
    S(ce), Y(() => {
      Ye(ce, 1, Kt(r().prefs.theme === l(K).id ? "selected" : "")), ae(ce, "data-theme-choice", l(K).id), Ye(_e, 1, `swatch ${l(K).id ?? ""}`), L(St, l(K).label);
    }), C("click", ce, () => r().setTheme(l(K).id)), O(R, ce);
  }), S(ht);
  var At = w(ht, 2), pt = w(x(At), 2);
  ft(pt), S(At);
  var Sn = w(At, 2), _r = w(x(Sn), 2), xn = x(_r);
  xn.value = xn.__value = "90";
  var Xn = w(xn);
  Xn.value = Xn.__value = "100";
  var Si = w(Xn);
  Si.value = Si.__value = "110";
  var oo = w(Si);
  oo.value = oo.__value = "120", S(_r);
  var An;
  bs(_r), S(Sn);
  var Qn = w(Sn, 2), Lr = w(x(Qn), 2), sn = x(Lr);
  sn.value = sn.__value = "75";
  var ei = w(sn);
  ei.value = ei.__value = "80";
  var Yi = w(ei);
  Yi.value = Yi.__value = "90";
  var Xi = w(Yi);
  Xi.value = Xi.__value = "100";
  var Qi = w(Xi);
  Qi.value = Qi.__value = "110";
  var xi = w(Qi);
  xi.value = xi.__value = "125";
  var es = w(xi);
  es.value = es.__value = "150", S(Lr);
  var ti;
  bs(Lr), S(Qn);
  var ts = w(Qn, 2), rs = w(x(ts), 2);
  ft(rs), S(ts), S(rt);
  var ns = w(rt, 2), Ai = w(x(ns), 4);
  Je(Ai, 21, () => $s, (R) => R.id, (R, K) => {
    var ce = yS(), _e = x(ce), St = w(_e, 2), yr = F(St, !0);
    S(ce), Y(() => {
      Ye(ce, 1, Kt(l(i) === l(K).id ? "selected" : "")), ae(ce, "data-wall-choice", l(K).id), ae(_e, "src", l(s)[l(K).id] || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="), ae(_e, "data-wallpaper-preview", l(K).id), L(yr, l(K).label);
    }), C("click", ce, () => {
      _(n, l(K).id, !0);
    }), O(R, ce);
  }), S(Ai);
  var Ei = w(Ai, 2), ao = x(Ei), Pa = F(ao, !0), lo = w(ao, 2);
  S(Ei), S(ns);
  var is = w(ns, 2), ss = w(x(is), 2), os = x(ss), co = w(os, 2);
  S(ss);
  var as = w(ss, 2), ls = w(x(as), 2);
  ft(ls), S(as);
  var cs = w(as, 2), ri = w(x(cs), 2);
  ft(ri), S(cs);
  var ni = w(cs, 2), ii = w(x(ni), 2);
  ft(ii);
  var za = w(ii, 2), Na = F(za);
  S(ni);
  var us = w(ni, 2), on = w(x(us), 2), fs = x(on);
  fs.value = fs.__value = "small";
  var ds = w(fs);
  ds.value = ds.__value = "normal";
  var uo = w(ds);
  uo.value = uo.__value = "large", S(on);
  var Ti;
  bs(on), S(us);
  var hs = w(us, 2), M = w(x(hs), 2);
  ft(M), S(hs);
  var N = w(hs, 2), H = w(x(N), 2);
  ft(H), S(N), S(is);
  var Q = w(is, 2), ve = w(x(Q), 2), he = w(x(ve), 2);
  ft(he), S(ve);
  var we = w(ve, 2), Oe = w(x(we), 2);
  ft(Oe), S(we);
  var Be = w(we, 2), Pe = F(Be);
  S(Q);
  var ot = w(Q, 2), vt = w(x(ot), 2), Qe = w(x(vt), 2), Ke = x(Qe);
  Ke.value = Ke.__value = "normal";
  var mt = w(Ke);
  mt.value = mt.__value = "about:blank";
  var Wt = w(mt);
  Wt.value = Wt.__value = "blob", S(Qe);
  var Zt;
  bs(Qe), S(vt);
  var er = w(vt, 2), Rr = w(x(er), 2);
  ft(Rr), S(er), $e(2), S(ot);
  var an = w(ot, 2), br = w(x(an), 4), En = x(br);
  lt(En, (R) => a = R, () => a);
  var ln = w(En, 2);
  lt(ln, (R) => c = R, () => c);
  var cn = w(ln, 2), Ii = w(cn, 2);
  S(br);
  var fo = w(br, 2), Ca = (R) => {
    var K = kS(), ce = x(K), _e = F(ce), St = w(ce, 2), yr = F(St, !0), $r = w(St, 2);
    S(K), Y((kr) => {
      Zn(_e, `width:${l($)}%`), L(yr, kr);
    }, [() => l(d)?.quota ? `${U(l(d).usage)} used of ${U(l(d).quota)}` : "Storage usage is not available."]), C("click", $r, () => {
      de();
    }), O(R, K);
  };
  ue(fo, (R) => {
    r().storage?.storageEstimate && R(Ca);
  });
  var ho = w(fo, 2), ps = (R) => {
    var K = IS();
    Je(K, 21, () => l(j), (ce) => ce.id, (ce, _e) => {
      var St = TS(), yr = x(St), $r = x(yr), kr = (cr) => {
        var Sr = SS(), gs = x(Sr);
        bi(gs, { get app() {
          return l(_e);
        } }), S(Sr), O(cr, Sr);
      }, vo = /* @__PURE__ */ be(() => Bh(l(_e)));
      ue($r, (cr) => {
        l(vo) && cr(kr);
      });
      var oi = w($r, 2), fn = x(oi), xp = F(fn, !0), Ap = w(fn, 2), Ep = F(Ap);
      S(oi), S(yr);
      var su = w(yr, 2), Tp = F(su, !0), ou = w(su, 2), Ip = (cr) => {
        var Sr = AS();
        Je(Sr, 20, () => l(_e).permissions, (gs) => gs, (gs, ws) => {
          var mo = xS(), go = x(mo);
          ft(go);
          var Pp = w(go, 2), zp = F(Pp, !0);
          S(mo), Y((Np, Cp, Dp) => {
            ae(mo, "title", Np), Ar(go, Cp), L(zp, Dp);
          }, [
            () => Bl(ws)?.description || "",
            () => (l(_e).grantedPermissions || []).includes(ws),
            () => Bl(ws)?.title || ws
          ]), C("change", go, () => ee(l(_e), ws)), O(gs, mo);
        }), S(Sr), O(cr, Sr);
      }, Mp = (cr) => {
        var Sr = ES();
        O(cr, Sr);
      };
      ue(ou, (cr) => {
        l(_e).permissions.length ? cr(Ip) : cr(Mp, -1);
      });
      var au = w(ou, 2), lu = x(au), Op = w(lu, 2);
      S(au), S(St), Y((cr, Sr) => {
        L(xp, l(_e).name), L(Ep, `v${l(_e).version ?? ""} · ${cr ?? ""} · ${Sr ?? ""}${l(_e).signed ? " · signed" : ""}`), L(Tp, l(_e).description);
      }, [() => ke(l(_e)), () => l(_e).source === "custom" ? "HTML/custom app" : l(_e).packageSize ? U(l(_e).packageSize) : "installed"]), C("click", lu, () => r().openApp(l(_e).id)), C("click", Op, () => {
        r().uninstallApp(l(_e).id);
      }), O(ce, St);
    }), S(K), O(R, K);
  }, Da = (R) => {
    var K = MS();
    O(R, K);
  };
  ue(ho, (R) => {
    l(j).length ? R(ps) : R(Da, -1);
  }), S(an);
  var Mi = w(an, 2), vs = w(x(Mi), 4), ms = w(x(vs), 2);
  ft(ms), $e(2), S(vs);
  var ut = w(vs, 2), at = x(ut), Fr = F(at, !0), si = w(at, 2);
  S(ut);
  var Tn = w(ut, 2), La = (R) => {
    var K = OS(), ce = F(K, !0);
    Y(() => L(ce, l(m))), O(R, K);
  };
  ue(Tn, (R) => {
    l(m) && R(La);
  });
  var un = w(Tn, 2), po = x(un), lp = F(po), cp = w(po, 2), up = F(cp);
  S(un);
  var fp = w(un, 2), dp = F(fp);
  S(Mi);
  var Ra = w(Mi, 2), eu = w(x(Ra), 4), Fa = x(eu), hp = w(x(Fa)), pp = F(hp, !0);
  S(Fa);
  var $a = w(Fa, 2), vp = w(x($a)), mp = F(vp, !0);
  S($a);
  var ja = w($a, 2), gp = w(x(ja)), wp = F(gp, !0);
  S(ja);
  var Ha = w(ja, 2), _p = w(x(Ha)), bp = F(_p, !0);
  S(Ha);
  var tu = w(Ha, 2), yp = w(x(tu)), kp = F(yp, !0);
  S(tu), S(eu), S(Ra);
  var ru = w(Ra, 2), nu = w(x(ru), 4), iu = x(nu), Sp = w(iu, 2);
  S(nu), S(ru), S(xe), lt(xe, (R) => A = R, () => A), S(se), Y((R, K, ce, _e) => {
    L(z, r().displayName), L(Ae, l(T) ? "Signed in on this browser" : "Not signed in"), L(V, l(T) ? "Switch account" : "Sign in"), nt.disabled = !l(T) || l(f), L(Ge, l(f) ? "Saving picture…" : l(T)?.avatar ? "Change picture" : "Choose profile picture"), Ar(kt, r().prefs.lockOnOpen), Se !== (Se = R) && (J.value = (J.__value = Se) ?? "", Oi(J, Se)), Do(pt, l(y)), An !== (An = K) && (_r.value = (_r.__value = An) ?? "", Oi(_r, An)), ti !== (ti = ce) && (Lr.value = (Lr.__value = ti) ?? "", Oi(Lr, ti)), Ar(rs, r().prefs.animations), L(Pa, l(i) === r().prefs.wallpaper ? "Current background" : "Background selected — not applied yet"), lo.disabled = l(i) === r().prefs.wallpaper, Ye(os, 1, Kt(r().prefs.taskbarMode === "docked" ? "selected" : "")), Ye(co, 1, Kt(r().prefs.taskbarMode === "floating" ? "selected" : "")), Ar(ls, r().prefs.taskbarLiquidGlass), Ar(ri, r().prefs.taskbarAutoHide), Do(ii, r().prefs.taskbarTransparency), L(Na, `${r().prefs.taskbarTransparency ?? ""}%`), Ti !== (Ti = r().prefs.taskbarIconSize) && (on.value = (on.__value = Ti) ?? "", Oi(on, Ti)), Ar(M, r().prefs.taskbarShowSeconds), Ar(H, r().prefs.clock24Hour), Ar(he, r().prefs.showDesktopIcons), Ar(Oe, r().prefs.reduceMotion), Zt !== (Zt = r().prefs.browserOpenMode) && (Qe.value = (Qe.__value = Zt) ?? "", Oi(Qe, Zt)), Ar(Rr, r().prefs.browserAutoOpenMode), cn.disabled = l(p), Ii.disabled = l(p), Do(ms, l(h)), at.disabled = l(g), L(Fr, l(g) ? "Applying…" : "Set disk size"), Zn(lp, `width:${l($)}%`), L(up, `${_e ?? ""} · ${r().storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"}${l(v) === null ? "" : l(v) ? " · persistent" : " · best effort"}`), L(pp, r().networkInfo.protocol), L(mp, r().networkInfo.host || "Local file"), L(wp, r().networkInfo.origin), L(bp, r().networkInfo.proxy), L(kp, r().networkInfo.webSocket);
  }, [
    () => String(r().prefs.autoLockMinutes),
    () => String(r().prefs.fontScale),
    () => String(r().prefs.zoomLevel),
    () => l(d)?.quota ? `${U(l(d).usage)} used of ${U(l(d).quota)} available (${l($)}%)` : "Storage usage is not available in this browser."
  ]), Jt("scroll", xe, E), C("click", P, () => r().openSignInPrompt()), C("change", Fe, ne), C("click", nt, () => o?.click()), C("change", kt, (R) => r().setLockOnOpen(R.currentTarget.checked)), C("change", J, (R) => r().setAutoLockMinutes(Number(R.currentTarget.value))), C("input", pt, (R) => {
    _(y, R.currentTarget.value, !0), r().setPref("accentColor", l(y));
  }), C("change", _r, (R) => r().setPref("fontScale", Number(R.currentTarget.value))), C("change", Lr, (R) => r().setZoomLevel(Number(R.currentTarget.value))), C("change", rs, (R) => r().setPref("animations", R.currentTarget.checked)), C("click", lo, G), C("click", os, () => r().setPref("taskbarMode", "docked")), C("click", co, () => r().setPref("taskbarMode", "floating")), C("change", ls, (R) => r().setPref("taskbarLiquidGlass", R.currentTarget.checked)), C("change", ri, (R) => r().setPref("taskbarAutoHide", R.currentTarget.checked)), C("input", ii, (R) => X(Number(R.currentTarget.value))), C("change", ii, () => r().savePrefs()), C("change", on, (R) => r().setPref("taskbarIconSize", R.currentTarget.value)), C("change", M, (R) => r().setPref("taskbarShowSeconds", R.currentTarget.checked)), C("change", H, (R) => r().setPref("clock24Hour", R.currentTarget.checked)), C("change", he, (R) => r().setPref("showDesktopIcons", R.currentTarget.checked)), C("change", Oe, (R) => r().setReduceMotion(R.currentTarget.checked)), C("click", Pe, () => {
    r().resetPrefs(), _(y, r().prefs.accentColor, !0), r().showToast("Desktop settings reset");
  }), C("change", Qe, (R) => {
    r().prefs.browserOpenMode = R.currentTarget.value, r().savePrefs();
  }), C("change", Rr, (R) => {
    r().prefs.browserAutoOpenMode = R.currentTarget.checked, r().savePrefs();
  }), C("change", En, Te), C("change", ln, ie), C("click", cn, () => a?.click()), C("click", Ii, () => c?.click()), C("input", ms, (R) => {
    _(h, Number(R.currentTarget.value) || 10, !0);
  }), C("click", at, re), C("click", si, () => {
    de();
  }), C("click", dp, () => {
    D();
  }), C("click", iu, () => r().logout()), C("click", Sp, () => r().returnToStartup()), O(e, se), wt();
}
Lt([
  "click",
  "change",
  "input"
]);
var NS = /* @__PURE__ */ q('<div class="about-app"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/> <h2>HummingOS</h2> <p>Browser desktop · JavaScript mode</p> <dl><div><dt>Environment</dt><dd>JavaScript only</dd></div> <div><dt>Platform</dt><dd> </dd></div> <div><dt>Storage</dt><dd> </dd></div> <div><dt>Desktop</dt><dd>HummingOS shell (Svelte 5)</dd></div> <div><dt>Applications</dt><dd> </dd></div> <div><dt>Executables</dt><dd>HMNG packages · HTML apps</dd></div></dl> <p class="about-credit">Original code and materials by humming[bird]Tech. Used and modified under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p></div>');
function CS(e, t) {
  gt(t, !0);
  var r = NS(), n = w(x(r), 6), i = w(x(n), 2), s = w(x(i)), o = F(s);
  S(i);
  var a = w(i, 2), c = w(x(a)), u = F(c, !0);
  S(a);
  var f = w(a, 4), d = w(x(f)), p = F(d);
  S(f), $e(2), S(n), $e(2), S(r), Y(() => {
    L(o, `HummingOS ${t.controller.version ?? ""}`), L(u, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), L(p, `${t.controller.apps.length ?? ""} registered`);
  }), O(e, r), wt();
}
var Ji = [
  0,
  97,
  115,
  109,
  1,
  0,
  0,
  0
], DS = [...Ji], LS = [
  ...Ji,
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
], RS = [
  ...Ji,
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
], FS = [
  ...Ji,
  5,
  4,
  1,
  3,
  1,
  1
], $S = [
  ...Ji,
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
], jS = [
  0,
  97,
  115,
  109,
  13,
  0,
  1,
  0
], HS = [
  ...Ji,
  5,
  3,
  1,
  4,
  1
];
function li(e) {
  try {
    return typeof WebAssembly > "u" || typeof WebAssembly.validate != "function" ? !1 : WebAssembly.validate(new Uint8Array(e));
  } catch {
    return !1;
  }
}
var ul = null;
function np(e = !1) {
  if (ul && !e) return ul;
  const t = typeof WebAssembly < "u", r = typeof SharedArrayBuffer < "u", n = typeof globalThis < "u" && globalThis.crossOriginIsolated === !0, i = {
    core: t && li(DS),
    gc: t && li(RS),
    simd: t && li(LS),
    threads: t && r && n && li(FS),
    exceptions: t && li($S),
    componentModel: t && li(jS),
    memory64: t && li(HS),
    crossOriginIsolated: n
  };
  return ul = i, i;
}
function BS(e, t) {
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
var fl = {
  wasm: "core",
  "wasm-gc": "gc",
  "wasm-simd": "simd",
  "wasm-threads": "threads",
  "wasm-exceptions": "exceptions",
  "wasm-component": "componentModel"
}, US = /* @__PURE__ */ new Set([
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
function WS(e, t) {
  if (e.requiredRuntimes?.length) return e.requiredRuntimes;
  const r = /* @__PURE__ */ new Set();
  if (e.entry.html && r.add("html"), (e.entry.module || e.entry.worker) && r.add("esm"), e.entry.worker && r.add("worker"), e.entry.variant) for (const n of Object.values(e.entry.variant))
    n.html && r.add("html"), n.module && r.add("esm");
  for (const n of t?.modules || [])
    n.type.startsWith("wasm") && r.add("wasm"), (n.type === "wasm-gc" || n.type === "wasmgc") && r.add("wasm-gc"), n.type === "wasm-component" && r.add("wasm-component"), n.type === "webcomponent" && r.add("webcomponents");
  return Array.from(r);
}
function ZS(e, t, r) {
  const n = [], i = [], s = !!(e.entry.variant && (e.entry.variant.default || e.entry.variant["no-wasm-gc"]));
  e.compatibility?.minRuntime && l0("1.0.0", e.compatibility.minRuntime) < 0 && (n.push("runtime"), i.push(`This application needs HummingOS runtime ${e.compatibility.minRuntime} or newer.`));
  for (const a of WS(e, r)) {
    if (a in fl) {
      if (!t[fl[a]]) {
        const c = a === "wasm" ? "WebAssembly" : a.replace("wasm-", "WebAssembly ").toUpperCase();
        if (s && a !== "wasm") {
          i.push(`${c} is not available in this browser; the fallback build will be used.`);
          continue;
        }
        n.push(a);
        const u = a === "wasm-threads" && !t.crossOriginIsolated ? "it needs a cross-origin isolated page for shared memory" : "this browser does not support it";
        i.push(`This application needs ${c}, but ${u}.`);
      }
      continue;
    }
    US.has(a) || (n.push(a), i.push(`This application needs the "${a}" runtime, which this version of HummingOS does not support.`));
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
    for (const [c, u, f] of a)
      u && (t[fl[c]] || n.includes(c) || (s ? i.push(`${f} is not available in this browser; the fallback build will be used.`) : (n.push(c), i.push(`This application needs ${f}, which this browser does not support.`))));
  }
  return {
    ok: n.length === 0,
    missing: n,
    messages: i
  };
}
var qS = [
  "app/",
  "index/",
  "META-INF/"
], GS = /* @__PURE__ */ new Set([
  "mimetype",
  "hmng.json",
  "integrity.json"
]);
function Nf(e) {
  let t = String(e || "").replace(/\\/g, "/");
  for (; t.startsWith("./"); ) t = t.slice(2);
  return t = t.replace(/^\/+/, ""), !t || GS.has(t) || qS.some((r) => t.startsWith(r)) ? t : "app/" + t;
}
var ip = `:root{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="light"]{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="dark"]{color-scheme:dark;--hummingos-bg:#1b2128;--hummingos-surface:#202730;--hummingos-surface-2:#252c35;--hummingos-text:#e7edf3;--hummingos-muted:#a9b5c0;--hummingos-border:#3a4652;--hummingos-accent:#5b9fd4;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#00000066}
html{background-color:var(--hummingos-bg);color:var(--hummingos-text)}`;
function gi(e) {
  const t = (typeof e == "string" ? e : e && typeof e == "object" && "theme" in e ? String(e.theme ?? "") : "").trim().toLowerCase();
  return t === "night" || t === "graphite" || t === "forest" || t === "dark" ? "dark" : "light";
}
function fa(e) {
  return gi(e) === "dark" ? "#1b2128" : "#f4f7fb";
}
var VS = `(function () {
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
function KS(e, t) {
  const r = gi(t), n = `<style id="hummingos-theme">${ip}</style><script data-hummingos-theme-bootstrap>window.__HUMMINGOS_THEME__=${JSON.stringify(r)};${VS}<\/script>`, i = String(e ?? ""), s = /<head\b[^>]*>/i.exec(i);
  if (s) {
    const a = s.index + s[0].length;
    return i.slice(0, a) + n + i.slice(a);
  }
  const o = /<html\b[^>]*>/i.exec(i);
  if (o) {
    const a = o.index + o[0].length;
    return i.slice(0, a) + n + i.slice(a);
  }
  return n + i;
}
var JS = 33554432;
function YS(e, t) {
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
async function XS(e, t) {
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
function QS(e) {
  const { host: t } = e, r = e.extras || {};
  let n = e.iframe, i = e.token, s = new Set(e.permissions || []), o = !1;
  const a = () => {
    try {
      return n.contentWindow;
    } catch {
      return null;
    }
  }, c = (h) => {
    if (o) return;
    const g = a();
    if (g)
      try {
        g.postMessage(h, "*");
      } catch {
      }
  }, u = (h, g) => {
    c({
      __hummingosEvent: !0,
      token: i,
      name: h,
      detail: g === void 0 ? null : g
    });
  }, f = (h) => {
    if (!s.has(h)) throw new te("HMNG_PERMISSION_DENIED", `Permission "${h}" is not granted to "${e.app.name}". Enable it in HummingOS application settings.`);
  }, d = async (h, g) => {
    switch (h) {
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
        const m = Math.max(160, Math.min(8192, Math.round(Number(g.width) || 0))), y = Math.max(160, Math.min(8192, Math.round(Number(g.height) || 0)));
        if (!Number.isFinite(m) || !Number.isFinite(y) || m <= 0 || y <= 0) throw new te("HMNG_BAD_REQUEST", "Window size must be a positive number.");
        return t.window.resize(m, y), !0;
      }
      case "notify":
        return f("notifications"), t.notify(String(g.title ?? "").slice(0, 120), g.body === void 0 || g.body === null ? void 0 : String(g.body).slice(0, 400)), !0;
      case "storage.get": {
        f("storage");
        const m = await t.storage.get(String(g.key ?? ""));
        return { value: m === void 0 ? null : m };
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
        const m = await t.files.read(String(g.path ?? ""));
        if (m == null) return { data: null };
        const y = m instanceof Uint8Array ? m : new Uint8Array(m);
        return { data: Js(y) };
      }
      case "fs.writeFile": {
        f("storage");
        const m = String(g.path ?? ""), y = g.data === void 0 || g.data === null ? "" : String(g.data), A = g.encoding === "base64" ? la(y) : y;
        return await t.files.write(m, A), !0;
      }
      case "fs.list":
        return f("storage"), { entries: await t.files.list(g.prefix ? String(g.prefix) : void 0) };
      case "fs.remove":
        return f("storage"), await t.files.remove(String(g.path ?? "")), !0;
      case "downloads.save": {
        f("downloads");
        const m = g.data === void 0 || g.data === null ? "" : String(g.data), y = g.encoding === "base64" ? la(m) : new TextEncoder().encode(m), A = new Blob([y], { type: String(g.mime || "application/octet-stream") });
        return t.download(String(g.name || "download").replace(/[\\/:*?"<>|]/g, "_"), A), !0;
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
        const m = String(g.permission || "");
        return s.has(m) ? { granted: !0 } : {
          granted: !1,
          reason: "Permissions are granted by the user when the application is installed. Enable this permission in HummingOS application settings."
        };
      }
      case "wasm.features":
        return { features: r.wasmFeatures ? await r.wasmFeatures() : { core: typeof WebAssembly < "u" } };
      case "network.fetch": {
        f("network");
        let m;
        try {
          m = new URL(String(g.url ?? ""));
        } catch {
          throw new te("HMNG_BAD_REQUEST", "Network requests need an absolute http or https URL.");
        }
        if (m.protocol !== "http:" && m.protocol !== "https:") throw new te("HMNG_PERMISSION_DENIED", `The "${m.protocol}" URL scheme is not allowed for network requests.`);
        if (r.allowedHosts && r.allowedHosts.length && !YS(m.hostname, r.allowedHosts)) throw new te("HMNG_PERMISSION_DENIED", `"${m.hostname}" is not in the allowed host list of this application.`);
        const y = {};
        if (g.headers && typeof g.headers == "object") for (const [k, E] of Object.entries(g.headers)) y[k] = String(E);
        const A = {
          method: String(g.method || "GET").toUpperCase(),
          headers: y,
          body: g.body === null || g.body === void 0 ? null : String(g.body)
        }, b = r.fetch ? await r.fetch(m.href, A) : await XS(m.href, A), I = r.maxFetchBytes || JS;
        if (b.bytes.byteLength > I) throw new te("HMNG_BAD_REQUEST", "The network response is too large for a sandboxed application.");
        return {
          ok: b.ok,
          status: b.status,
          statusText: b.statusText,
          url: b.url,
          headers: b.headers,
          body: Js(b.bytes)
        };
      }
      case "dialog.message": {
        const m = String(g.title ?? "").slice(0, 120), y = String(g.text ?? "").slice(0, 2e3);
        return r.dialogMessage ? await r.dialogMessage(m, y) : t.notify(m || e.app.name, y), { ok: !0 };
      }
      default:
        throw new te("HMNG_BAD_REQUEST", `Unknown HummingOS SDK method: "${h}".`);
    }
  }, p = (h) => {
    if (o) return;
    const g = a();
    if (!g || h.source !== g) return;
    const m = h.data;
    if (!m || typeof m != "object" || m.__hummingos !== !0 || m.token !== i) return;
    const y = m.id, A = String(m.method || ""), b = m.params && typeof m.params == "object" ? m.params : {};
    Promise.resolve().then(() => d(A, b)).then((I) => c({
      __hummingosReply: !0,
      token: i,
      id: y,
      ok: !0,
      result: I === void 0 ? null : I
    }), (I) => c({
      __hummingosReply: !0,
      token: i,
      id: y,
      ok: !1,
      error: {
        message: Rd(I),
        code: gg(I) ? I.code : "HMNG_ERROR"
      }
    }));
  };
  window.addEventListener("message", p);
  const v = [];
  try {
    if (typeof t.onThemeChange == "function") {
      const h = t.onThemeChange((g) => u("theme", { theme: g }));
      typeof h == "function" && v.push(h);
    }
  } catch {
  }
  try {
    if (t.messages && typeof t.messages.subscribe == "function") {
      const h = t.messages.subscribe((g, m) => u("app-message", {
        from: g,
        payload: m
      }));
      typeof h == "function" && v.push(h);
    }
  } catch {
  }
  return {
    attach(h, g) {
      n = h, i = g;
    },
    setPermissions(h) {
      s = new Set(h || []), u("permissions", { permissions: Array.from(s) });
    },
    sendEvent: u,
    dispose() {
      if (!o) {
        o = !0, window.removeEventListener("message", p);
        for (const h of v.splice(0)) try {
          h();
        } catch {
        }
      }
    }
  };
}
function ex(e) {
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
  return tx.replace("__HUMMINGOS_CONFIG__", r);
}
var tx = `(function () {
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
})();`, rx = /(\b(?:import|export)\s+(?:[^'";]*?\s+from\s+)?)(['"])([^'"\n]+)\2/g, nx = /(\bimport\s*\(\s*)(['"])([^'"\n]+)\2/g, ix = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
function Jl(e, t, r) {
  const n = (s) => {
    if (!s) return s;
    if (s.startsWith("hmng:/")) return "hmng:/" + (s.slice(6).startsWith("app/") ? s.slice(6) : "app/" + s.slice(6).replace(/^\/+/, ""));
    if (!s.startsWith("./") && !s.startsWith("../") && !s.startsWith("/")) return s;
    const o = s.split("#")[0].split("?")[0], a = Nh(t, o), c = [
      a,
      a + ".js",
      a + ".mjs",
      a + "/index.js"
    ];
    for (const u of c) if (u && r[u]) return "hmng:/" + u;
    return s;
  };
  let i = e.replace(rx, (s, o, a, c) => {
    const u = n(c);
    return u === c ? s : `${o}${a}${u}${a}`;
  });
  return i = i.replace(nx, (s, o, a, c) => {
    const u = n(c);
    return u === c ? s : `${o}${a}${u}${a}`;
  }), i;
}
function Hs(e, t) {
  return `data:${Ma(e)};base64,${Js(t[e])}`;
}
function ui(e, t, r) {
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
  return i.startsWith("app/") ? s = i : i.startsWith("/") ? s = "app/" + i.replace(/^\/+/, "") : s = Nh(t, i), s && r[s] ? s : null;
}
function Yl(e, t, r) {
  return e.replace(ix, (n, i, s) => {
    const o = ui(s, t, r);
    return o ? `url("${Hs(o, r)}")` : n;
  });
}
function sx(e, t, r) {
  return e.split(",").map((n) => {
    const i = n.trim();
    if (!i) return i;
    const s = i.split(/\s+/), o = ui(s[0], t, r);
    return o && (s[0] = Hs(o, r)), s.join(" ");
  }).join(", ");
}
function ox(e, t) {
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
    for (const v of n) d.push(`https://${v}`, `http://${v}`);
  } else r ? d = [
    "blob:",
    "data:",
    "https:",
    "http:"
  ] : d = ["blob:", "data:"];
  const p = [
    "blob:",
    "data:",
    ...r ? ["https:"] : []
  ];
  return [
    "default-src 'none'",
    `script-src ${s.join(" ")}`,
    `style-src ${o.join(" ")}`,
    `img-src ${a.join(" ")}`,
    `media-src ${c.join(" ")}`,
    `font-src ${u.join(" ")}`,
    `connect-src ${d.join(" ")}`,
    `worker-src ${f.join(" ")}`,
    `child-src ${f.join(" ")}`,
    `frame-src ${p.join(" ")}`,
    "object-src 'none'"
  ].join("; ");
}
var ax = `(function () {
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
function sp() {
  const e = globalThis.crypto;
  if (e?.getRandomValues) {
    const t = /* @__PURE__ */ new Uint8Array(16);
    return e.getRandomValues(t), Array.from(t, (r) => r.toString(16).padStart(2, "0")).join("");
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function lx(e, t, r) {
  const n = gf(e.name), i = "hmng:/" + r;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${n}</title><style>html,body{margin:0;height:100%;font-family:system-ui,sans-serif}#hmng-root{height:100%}</style></head>
<body data-hmng-entry="${t}"><div id="hmng-root"></div>
<script type="module">import '${gf(i)}';<\/script>
</body>
</html>`;
}
function cx(e, t) {
  const r = e.head, n = r.querySelector("meta[charset]");
  let i = n || null;
  const s = n ? n.nextSibling : r.firstChild;
  for (const o of t)
    i ? r.insertBefore(o, i.nextSibling) : r.insertBefore(o, s), i = o;
}
function ux(e, t, r, n) {
  const i = new DOMParser();
  let s;
  try {
    s = i.parseFromString(e || "<!doctype html><html><head></head><body></body></html>", "text/html");
  } catch {
    s = i.parseFromString("<!doctype html><html><head></head><body></body></html>", "text/html");
  }
  if (s.head || s.documentElement, !s.head) {
    const v = s.createElement("head");
    s.documentElement.insertBefore(v, s.documentElement.firstChild);
  }
  const o = s.head;
  if (o.querySelectorAll("meta[http-equiv]").forEach((v) => {
    String(v.getAttribute("http-equiv")).toLowerCase() === "content-security-policy" && v.remove();
  }), s.querySelectorAll("base").forEach((v) => v.remove()), !o.querySelector("meta[charset]")) {
    const v = s.createElement("meta");
    v.setAttribute("charset", "utf-8"), o.insertBefore(v, o.firstChild);
  }
  if (!s.querySelector("title")) {
    const v = s.createElement("title");
    v.textContent = n.manifest.name || n.manifest.id, o.appendChild(v);
  }
  const a = t;
  for (const v of Array.from(s.querySelectorAll("link[href]"))) {
    if (!String(v.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const h = v.getAttribute("href") || "", g = ui(h, a, r);
    if (!g) {
      /^(https?:)?\/\//i.test(h) && v.remove();
      continue;
    }
    const m = s.createElement("style"), y = v.getAttribute("media");
    y && m.setAttribute("media", y), m.setAttribute("data-hmng-href", h), m.textContent = Yl(Ir(r[g]), g, r), v.replaceWith(m);
  }
  for (const v of Array.from(s.querySelectorAll("style"))) v.textContent = Yl(v.textContent || "", a, r);
  for (const v of Array.from(s.querySelectorAll("script"))) {
    const h = v.getAttribute("src");
    if (h) {
      const y = ui(h, a, r);
      if (!y) {
        /^(https?:)?\/\//i.test(h) && v.remove();
        continue;
      }
      const A = String(v.getAttribute("type") || "").toLowerCase(), b = s.createElement("script");
      A === "module" && b.setAttribute("type", "module");
      const I = Ir(r[y]);
      b.textContent = A === "module" || /^(text|application)\/(javascript|ecmascript)/.test(A) || !A ? Jl(I, y, r) : I, v.replaceWith(b);
      continue;
    }
    const g = String(v.getAttribute("type") || "").toLowerCase(), m = v.textContent || "";
    (g === "module" || /\bimport\s*[({'"]/.test(m)) && (v.textContent = Jl(m, a, r));
  }
  for (const [v, h] of [
    ["img", "src"],
    ["source", "src"],
    ["audio", "src"],
    ["video", "src"],
    ["video", "poster"],
    ["track", "src"],
    ["input", "src"],
    ["embed", "src"],
    ["object", "data"]
  ]) for (const g of Array.from(s.querySelectorAll(`${v}[${h}]`))) {
    const m = ui(g.getAttribute(h) || "", a, r);
    m && g.setAttribute(h, Hs(m, r));
  }
  for (const v of Array.from(s.querySelectorAll("link[href]"))) {
    if (String(v.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const h = ui(v.getAttribute("href") || "", a, r);
    h && v.setAttribute("href", Hs(h, r));
  }
  for (const v of Array.from(s.querySelectorAll("img[srcset], source[srcset]"))) {
    const h = v.getAttribute("srcset") || "";
    v.setAttribute("srcset", sx(h, a, r));
  }
  for (const v of Array.from(s.querySelectorAll("use, image"))) for (const h of ["href", "xlink:href"]) {
    const g = v.getAttribute(h);
    if (!g) continue;
    const m = g.indexOf("#"), y = m >= 0 ? g.slice(0, m) : g, A = m >= 0 ? g.slice(m) : "", b = ui(y, a, r);
    b && v.setAttribute(h, Hs(b, r) + A);
  }
  const c = s.createElement("meta");
  c.setAttribute("http-equiv", "Content-Security-Policy"), c.setAttribute("content", n.csp);
  const u = s.createElement("script");
  u.setAttribute("type", "application/json"), u.setAttribute("id", "hmng-vfs"), u.textContent = n.payloadJson;
  const f = s.createElement("style");
  f.setAttribute("data-hmng", "theme"), f.textContent = n.themeCss;
  const d = s.createElement("script");
  d.setAttribute("data-hmng", "bootstrap"), d.textContent = ax;
  const p = s.createElement("script");
  return p.setAttribute("data-hmng", "sdk"), p.textContent = n.sdkSource, cx(s, [
    c,
    u,
    f,
    d,
    p
  ]), `<!doctype html>
` + s.documentElement.outerHTML;
}
function fx(e, t, r, n) {
  const i = {
    token: t,
    theme: n,
    files: {},
    imports: r
  };
  for (const s of Object.keys(e).filter((o) => o.startsWith("app/")).sort()) {
    const o = e[s], a = Ma(s), c = s.toLowerCase();
    c.endsWith(".css") ? i.files[s] = {
      encoding: "text",
      data: Yl(Ir(o), s, e),
      mime: a
    } : /\.m?js$/i.test(c) ? i.files[s] = {
      encoding: "text",
      data: Jl(Ir(o), s, e),
      mime: "text/javascript"
    } : n0(s) && a !== "application/wasm" ? i.files[s] = {
      encoding: "text",
      data: Ir(o),
      mime: a
    } : i.files[s] = {
      encoding: "base64",
      data: Js(o),
      mime: a
    };
  }
  return i;
}
async function dx(e, t) {
  const r = {};
  for (const [n, i] of Object.entries(e.imports || {})) {
    let s = null;
    if (typeof t == "function" ? s = await t(i) : t && (s = t[i] ?? null), !s) throw new te("HMNG_UNSUPPORTED_RUNTIME", `This application needs the shared runtime module "${i}" for "${n}", but it is not available.`);
    r[n] = s;
  }
  return r;
}
function Qc(e, t) {
  if (!t) return e.slice();
  const r = new Set(e);
  return Array.from(new Set(t.filter((n) => r.has(n))));
}
function op(e, t, r, n, i, s) {
  const { manifest: o, files: a, entry: c, features: u } = e, f = gi(Cf(t.host)), d = fx(a, n, i, f), p = JSON.stringify(d).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  let v;
  c.kind === "html" ? v = Ir(a[c.path] || /* @__PURE__ */ new Uint8Array()) : v = lx(o, c.kind, c.path);
  const h = ex({
    token: n,
    app: {
      id: o.id,
      name: o.name,
      version: o.version
    },
    permissions: s,
    theme: f,
    wasmFeatures: { ...u }
  }), g = ux(v, c.path, a, {
    manifest: o,
    csp: ox(o, s),
    payloadJson: p,
    sdkSource: h,
    themeCss: ip
  }), m = document.createElement("iframe");
  m.className = "hmng-app-frame", m.title = t.title || o.name || o.id, m.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups allow-downloads"), m.setAttribute("allow", "fullscreen; autoplay; clipboard-read; clipboard-write"), m.dataset.hmngApp = o.id, m.style.cssText = `display:block;width:100%;height:100%;border:0;background:${fa(f)};color-scheme:${f}`, t.container.appendChild(m);
  const y = {
    ...t.host,
    app: {
      id: o.id,
      name: o.name,
      version: o.version
    },
    permissions: s,
    theme: () => gi(Cf(t.host)),
    onThemeChange: (E) => {
      if (typeof t.host.onThemeChange != "function") return () => {
      };
      const T = t.host.onThemeChange((j) => {
        const $ = gi(j);
        try {
          m.style.background = fa($), m.style.colorScheme = $;
        } catch {
        }
        E($);
      });
      return typeof T == "function" ? T : () => {
      };
    }
  };
  let A;
  try {
    A = QS({
      iframe: m,
      token: n,
      app: y.app,
      host: y,
      permissions: s,
      extras: {
        wasmFeatures: () => ({ ...u }),
        fetch: t.fetch,
        dialogMessage: t.dialogMessage,
        allowedHosts: o.network?.allowedHosts,
        maxFetchBytes: t.maxFetchBytes
      }
    });
  } catch (E) {
    throw m.remove(), E;
  }
  const b = (E) => {
    try {
      if (E.source !== m.contentWindow) return;
    } catch {
      return;
    }
    const T = E.data;
    if (!(!T || T.__hummingosRuntime !== !0 || T.token !== n)) {
      if (T.type === "error") {
        const j = String(T.message || "Application error");
        console.error(`[HMNG] ${o.name}: ${j}`), t.onError?.(j);
      }
      if (T.type === "homekey") {
        const j = String(T.phase || "");
        try {
          window.dispatchEvent(new CustomEvent("hummingos-home-key", { detail: {
            phase: j,
            repeat: T.repeat === !0
          } }));
        } catch {
        }
      }
    }
  };
  window.addEventListener("message", b);
  let I = !1;
  const k = {
    iframe: m,
    manifest: o,
    features: u,
    launchTimeMs: Math.round((typeof performance < "u" ? performance.now() : Date.now()) - r),
    signed: e.signed,
    signatureValid: e.signatureValid,
    publisher: e.publisher,
    keyId: e.keyId,
    warnings: e.warnings.slice(),
    contentHash: e.contentHash,
    sendEvent(E, T) {
      A.sendEvent(E, T);
    },
    setPermissions(E) {
      const T = Qc(o.permissions, E);
      y.permissions = T, A.setPermissions(T);
    },
    dispose() {
      if (!I) {
        I = !0, window.removeEventListener("message", b), A.dispose();
        try {
          m.src = "about:blank";
        } catch {
        }
        m.remove(), t.onDispose?.();
      }
    }
  };
  try {
    m.srcdoc = g;
  } catch (E) {
    throw k.dispose(), new te("HMNG_LAUNCH", `The application page could not be created: ${Rd(E)}`);
  }
  return k;
}
function Cf(e) {
  try {
    return e.theme ? e.theme() : "light";
  } catch {
    return "light";
  }
}
async function ap(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || !(e.packageBytes instanceof Uint8Array)) throw new te("HMNG_BAD_REQUEST", "launchHmngApp needs package bytes.");
  if (!e.container) throw new te("HMNG_BAD_REQUEST", "launchHmngApp needs a container element.");
  const r = await mi(e.packageBytes), n = np(), i = ZS(r.manifest, n, r.moduleIndex);
  if (!i.ok) throw new te("HMNG_CAPABILITY", i.messages.join(" ") || "This application cannot run in this browser.");
  const s = BS(r.manifest.entry, n), o = await dx(r.manifest, e.sharedModules), a = {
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
  }, c = Qc(r.manifest.permissions, e.permissions);
  return op(a, e, t, sp(), o, c);
}
async function hx(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || typeof e.html != "string") throw new te("HMNG_BAD_REQUEST", "launchHtmlApp needs HTML content.");
  if (!e.container) throw new te("HMNG_BAD_REQUEST", "launchHtmlApp needs a container element.");
  const r = Nf(e.htmlBasePath || "app/index.html");
  if (!r.startsWith("app/")) throw new te("HMNG_UNSAFE_PATH", `HTML entry must be under app/: "${r}".`);
  const n = {};
  for (const [c, u] of Object.entries(e.files || {})) {
    const f = Nf(c);
    f.startsWith("app/") && (n[f] = typeof u == "string" ? pf(u) : new Uint8Array(u));
  }
  n[r] = pf(e.html);
  const i = np(), s = {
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
  }, a = Qc(s.permissions, e.permissions);
  return op(o, e, t, sp(), {}, a);
}
async function px(e, t) {
  return import(
    /* @vite-ignore */
    new URL(`./assets/platform/${e}.js?v=${encodeURIComponent(t)}`, document.baseURI).href
  );
}
var vx = /* @__PURE__ */ q('<div class="hmng-overlay" role="status">Loading App Studio…</div>'), mx = /* @__PURE__ */ q('<div class="hmng-error" role="alert"><b>App Studio could not start</b> <p> </p> <button type="button">Close window</button></div>'), gx = /* @__PURE__ */ q('<div class="studio-host-wrap"><div class="studio-host"></div> <!> <!></div>');
function wx(e, t) {
  gt(t, !0);
  let r, n = /* @__PURE__ */ W(!0), i = /* @__PURE__ */ W(""), s = null, o = !1;
  const a = /* @__PURE__ */ new Set(), c = {
    browser: "HummingWeb",
    files: "Files",
    calculator: "Calculator",
    console: "Console",
    settings: "Settings",
    about: "About",
    appstudio: "Studio"
  };
  function u(k) {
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
  function f(k) {
    return /\.(png|jpe?g|webp|gif|ico|svg)$/i.test(k) ? "image" : /\.(wasm|woff2?|ttf|mp3|mp4|wav|ogg)$/i.test(k) ? "binary" : "text";
  }
  function d(k) {
    return new TextDecoder().decode(k);
  }
  function p(k, E) {
    const T = /* @__PURE__ */ new Map(), j = /* @__PURE__ */ new Map();
    return {
      app: {
        id: k,
        name: E,
        version: "preview"
      },
      permissions: [],
      storage: {
        get: ($) => T.has($) ? T.get($) : null,
        set: ($, U) => {
          T.set($, U);
        },
        delete: ($) => {
          T.delete($);
        },
        keys: () => Array.from(T.keys()),
        clear: () => {
          T.clear();
        }
      },
      files: {
        read: ($) => j.get($) || null,
        write: ($, U) => {
          j.set($, typeof U == "string" ? new TextEncoder().encode(U) : U);
        },
        list: ($) => Array.from(j.keys()).filter((U) => !$ || U.startsWith($)),
        remove: ($) => {
          j.delete($);
        }
      },
      notify: ($, U) => t.controller.notify($, U),
      download: ($, U) => t.controller.downloadBlob($, U),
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
  function v(k) {
    let E = null, T = null, j = null, $ = !1;
    const U = () => {
      if (E && (E.remove(), E = null), j) {
        try {
          j();
        } catch {
        }
        j = null;
      }
      if (T) {
        try {
          T.dispose();
        } catch {
        }
        T = null;
      }
      k.replaceChildren();
    }, Z = {
      showHtml(re) {
        if ($) return;
        U();
        const D = gi(t.controller.prefs.theme);
        E = document.createElement("iframe"), E.className = "aw-preview-frame", E.title = "App preview", E.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups"), E.style.cssText = `display:block;width:100%;height:100%;border:0;background:${fa(D)};color-scheme:${D}`;
        const G = (ne) => {
          const pe = gi(ne);
          if (E) {
            E.style.background = fa(pe), E.style.colorScheme = pe;
            try {
              E.contentWindow?.postMessage({
                __hummingosTheme: !0,
                theme: pe
              }, "*");
            } catch {
            }
          }
        };
        E.srcdoc = KS(re, D), E.addEventListener("load", () => G(t.controller.prefs.theme)), j = t.controller.onThemeChange(G), k.append(E);
      },
      async showHmng(re) {
        if (!$) {
          U();
          try {
            const D = await mi(re);
            if ($) return;
            const G = p(D.manifest.id, D.manifest.name);
            G.permissions = D.manifest.permissions.slice(), T = await ap({
              packageBytes: re,
              container: k,
              appId: D.manifest.id,
              title: D.manifest.name,
              permissions: D.manifest.permissions.slice(),
              host: G,
              sharedModules: t.controller.resolveSharedModule,
              dialogMessage: (ne, pe) => t.controller.notify(ne, pe),
              onError: (ne) => console.error("[HummingOS App Studio preview] " + ne)
            }), $ && (T.dispose(), T = null);
          } catch (D) {
            throw D instanceof Error ? D : new Error(String(D));
          }
        }
      },
      dispose() {
        $ = !0, U(), a.delete(de);
      }
    }, de = () => Z.dispose();
    return a.add(de), Z;
  }
  const h = {
    listApps: () => t.controller.apps.map(u),
    async readAppFiles(k) {
      const E = t.controller.appFor(k);
      if (!E) return null;
      const T = u(E);
      try {
        if (E.runtime === "html") {
          const $ = [];
          for (const [U, Z] of Object.entries(E.files || {})) typeof Z == "string" && $.push({
            name: U,
            kind: f(U),
            content: Z
          });
          return !$.length && typeof E.html == "string" && $.push({
            name: "index.html",
            kind: "text",
            content: E.html
          }), {
            info: T,
            files: $
          };
        }
        if (E.runtime === "hmng" && t.controller.storage?.appReadPackage) {
          const $ = await t.controller.storage.appReadPackage(E.id);
          if ($) {
            const U = await mi(new Uint8Array(await $.arrayBuffer())), Z = [];
            for (const [de, re] of Object.entries(U.files)) {
              const D = de.replace(/^app\//, ""), G = f(D);
              Z.push(G === "text" ? {
                name: D,
                kind: G,
                content: d(re)
              } : {
                name: D,
                kind: G
              });
            }
            return {
              info: T,
              files: Z
            };
          }
        }
        const j = c[E.id];
        if (j) {
          const $ = await fetch(`./assets/apps/${j}/index.html?v=${encodeURIComponent(t.controller.version)}`, { cache: "no-cache" });
          if (!$.ok) return {
            info: T,
            files: []
          };
          const U = [{
            name: "index.html",
            kind: "text",
            content: await $.text()
          }], Z = E.icon || E.iconFallback || "";
          if (Z && !/^data:/i.test(Z)) {
            const de = Z.split("/").slice(-2).join("/");
            U.push({
              name: de,
              kind: "image",
              url: Z
            });
          }
          return {
            info: T,
            files: U
          };
        }
        return {
          info: T,
          files: []
        };
      } catch (j) {
        return console.warn("[HummingOS App Studio] Could not read app files", k, j), {
          info: T,
          files: []
        };
      }
    },
    async saveWebApp(k) {
      const E = await t.controller.installer.installHtml({
        id: k.id,
        name: k.name,
        description: k.description,
        category: k.category,
        icon: k.icon,
        files: k.files
      }, { source: "custom" });
      return await t.controller.refreshApps(), u(t.controller.appFor(E.id) || E);
    },
    async deleteApp(k) {
      const E = t.controller.appFor(k);
      if (!E || E.source === "builtin") throw new Error("Built-in applications cannot be removed.");
      const T = t.controller.windows.find((j) => j.appId === k && j.id !== t.win.id);
      T && t.controller.closeWindow(T.id), await t.controller.installer.uninstall(k), await t.controller.refreshApps();
    },
    openApp(k) {
      t.controller.openApp(k);
    },
    async installHmng(k, E) {
      return t.controller.promptInstallHmng(k, E);
    },
    exportFile(k, E, T) {
      t.controller.downloadBytes(k, E, T);
    },
    createPreview: v,
    showToast(k) {
      t.controller.showToast(k);
    }
  };
  lr(async () => {
    try {
      const k = await px("studio", t.controller.version);
      if (o) return;
      if (typeof k.mountAppStudio != "function") throw new Error("The App Studio module did not load correctly.");
      s = k.mountAppStudio(r, h), _(n, !1);
    } catch (k) {
      if (o) return;
      _(n, !1), _(i, k instanceof Error ? k.message : String(k), !0), console.error("[HummingOS] App Studio could not load", k);
    }
  }), Gi(() => {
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
  var g = gx(), m = x(g);
  lt(m, (k) => r = k, () => r);
  var y = w(m, 2), A = (k) => {
    var E = vx();
    O(k, E);
  };
  ue(y, (k) => {
    l(n) && !l(i) && k(A);
  });
  var b = w(y, 2), I = (k) => {
    var E = mx(), T = w(x(E), 2), j = F(T, !0), $ = w(T, 2);
    S(E), Y(() => L(j, l(i))), C("click", $, () => t.controller.closeWindow(t.win.id)), O(k, E);
  };
  ue(b, (k) => {
    l(i) && k(I);
  }), S(g), O(e, g), wt();
}
Lt(["click"]);
var _x = /* @__PURE__ */ q('<div class="hmng-overlay" role="status"> </div>'), bx = /* @__PURE__ */ q('<div class="hmng-error" role="alert"><b> </b> <p> </p> <button type="button">Close window</button></div>'), yx = /* @__PURE__ */ q('<div class="hmng-app-wrap"><div class="hmng-host"></div> <!> <!></div>');
function kx(e, t) {
  gt(t, !0);
  let r, n = /* @__PURE__ */ W(""), i = /* @__PURE__ */ W(!0), s = null, o = !1;
  const a = /* @__PURE__ */ be(() => t.app.grantedPermissions || []);
  Yt(() => {
    const h = l(a);
    try {
      s?.setPermissions(h.slice());
    } catch {
    }
  }), lr(async () => {
    try {
      const h = t.controller.createHostBridge(t.app, l(a).slice(), t.win.id), g = (m) => {
        console.error("[HummingOS] " + t.app.name + " reported an error: " + m);
      };
      if (t.app.runtime === "hmng") {
        if (!t.controller.storage?.appReadPackage) throw new Error("Application storage is not available.");
        const m = await t.controller.storage.appReadPackage(t.app.id);
        if (!m) throw new Error("The application package is missing. Install the application again.");
        const y = new Uint8Array(await m.arrayBuffer());
        if (o) return;
        s = await ap({
          packageBytes: y,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          permissions: l(a).slice(),
          host: h,
          sharedModules: t.controller.resolveSharedModule,
          dialogMessage: (A, b) => t.controller.notify(A, b),
          onError: g
        });
      } else {
        const m = t.app.files && typeof t.app.files == "object" ? t.app.files : {}, y = String(t.app.entry || "app/index.html").replace(/^app\//, "") || "index.html", A = typeof m[y] == "string" ? m[y] : typeof t.app.html == "string" && t.app.html ? t.app.html : typeof m["index.html"] == "string" ? m["index.html"] : "";
        if (!A.trim()) throw new Error("This HTML application has no entry page.");
        const b = {};
        for (const [I, k] of Object.entries(m))
          typeof k == "string" && (b["app/" + I.replace(/^\.?\//, "")] = k);
        if (b["app/" + y] = A, o) return;
        s = await hx({
          html: A,
          files: b,
          htmlBasePath: "app/" + y,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          window: t.app.window,
          host: h,
          dialogMessage: (I, k) => t.controller.notify(I, k),
          onError: g
        });
      }
      o ? (s?.dispose(), s = null) : _(i, !1);
    } catch (h) {
      if (o) return;
      _(i, !1), _(n, h instanceof Error ? h.message : String(h), !0), console.error("[HummingOS] " + t.app.name + " could not start", h);
    }
  }), Gi(() => {
    o = !0;
    try {
      s?.dispose();
    } catch {
    }
    s = null;
  });
  var c = yx(), u = x(c);
  lt(u, (h) => r = h, () => r);
  var f = w(u, 2), d = (h) => {
    var g = _x(), m = F(g);
    Y(() => L(m, `Starting ${t.app.name ?? ""}…`)), O(h, g);
  };
  ue(f, (h) => {
    l(i) && !l(n) && h(d);
  });
  var p = w(f, 2), v = (h) => {
    var g = bx(), m = x(g), y = F(m), A = w(m, 2), b = F(A, !0), I = w(A, 2);
    S(g), Y(() => {
      L(y, `${t.app.name ?? ""} could not start`), L(b, l(n));
    }), C("click", I, () => t.controller.closeWindow(t.win.id)), O(h, g);
  };
  ue(p, (h) => {
    l(n) && h(v);
  }), S(c), Y(() => ae(u, "data-hmng-host", t.app.id)), O(e, c), wt();
}
Lt(["click"]);
var Sx = /* @__PURE__ */ q('<div class="os-app-missing">This application is not available.</div>');
function xx(e, t) {
  gt(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ W(0);
  Yt(() => {
    r().files.length, _(n, l(n) + 1);
  });
  const i = {
    storage: null,
    getFiles: () => r().files.map((f) => ({
      id: f.id,
      name: f.name,
      mime: f.mime,
      size: f.size,
      updated: f.updated,
      content: f.content
    })),
    setFiles: (f) => {
      r().files = f.map((d) => ({ ...d }));
    },
    get apps() {
      return r().apps.map((f) => ({
        id: f.id,
        name: f.name
      }));
    },
    bootLog: r().bootLog,
    mode: r().mode,
    openApp: (f) => r().openApp(f),
    minimizeSelf: () => r().minimizeWindow(t.win.id),
    showToast: (f) => r().showToast(f),
    getTheme: () => r().prefs.theme,
    read: (f, d) => r().readLocal(f, d),
    write: (f, d) => r().writeLocal(f, d),
    download: (f, d) => r().downloadBlob(f, new Blob([d], { type: "text/plain;charset=utf-8" }))
  };
  Yt(() => {
    const f = r().storage;
    f && typeof f.readFile == "function" && (i.storage = f);
  });
  var s = Jr(), o = Nt(s), a = (f) => {
    var d = Jr(), p = Nt(d), v = (k) => {
      c1(k, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, h = (k) => {
      W2(k, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, g = (k) => {
      Y2(k, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, m = (k) => {
      eS(k, {});
    }, y = (k) => {
      var E = Jr(), T = Nt(E);
      Hm(T, () => t.win.id, (j) => {
        hS(j, { get api() {
          return i;
        } });
      }), O(k, E);
    }, A = (k) => {
      zS(k, { get controller() {
        return r();
      } });
    }, b = (k) => {
      CS(k, { get controller() {
        return r();
      } });
    }, I = (k) => {
      wx(k, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    };
    ue(p, (k) => {
      t.app.component === "browser" ? k(v) : t.app.component === "files" ? k(h, 1) : t.app.component === "editor" ? k(g, 2) : t.app.component === "calculator" ? k(m, 3) : t.app.component === "console" ? k(y, 4) : t.app.component === "settings" ? k(A, 5) : t.app.component === "about" ? k(b, 6) : t.app.component === "studio" && k(I, 7);
    }), O(f, d);
  }, c = (f) => {
    kx(f, {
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
  }, u = (f) => {
    var d = Sx();
    O(f, d);
  };
  ue(o, (f) => {
    t.app?.runtime === "builtin" ? f(a) : t.app ? f(c, 1) : f(u, -1);
  }), O(e, s), wt();
}
var Ax = /* @__PURE__ */ q('<span class="os-window-app-icon"><!></span>'), Ex = /* @__PURE__ */ q('<section role="dialog"><header class="os-window-titlebar"><div class="os-window-caption"><!> <strong> </strong></div> <div class="os-window-controls"><button type="button" data-window-action="minimize" title="Minimize" aria-label="Minimize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5h8" stroke="currentColor" stroke-width="1.4"></path></svg></button> <button type="button" data-window-action="maximize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.4"></rect></svg></button> <button type="button" data-window-action="close" class="close" title="Close" aria-label="Close"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.4"></path></svg></button></div></header> <div class="os-window-body"><!></div></section>');
function Tx(e, t) {
  gt(t, !0);
  const r = /* @__PURE__ */ be(() => t.controller.appFor(t.win.appId));
  let n, i = /* @__PURE__ */ W(!1), s = null, o = {
    width: t.win.width,
    height: t.win.height
  };
  function a(T) {
    if (T.button !== 0 || t.win.maximized) return;
    const j = T.target;
    if (j.closest("button") || j.closest(".humming-browser-tab") || j.closest(".humming-browser-tabbar")) return;
    t.controller.focusWindow(t.win.id);
    const $ = T.currentTarget, U = {
      x: T.clientX,
      y: T.clientY,
      left: t.win.left,
      top: t.win.top
    };
    _(i, !0);
    try {
      $.setPointerCapture(T.pointerId);
    } catch {
    }
    const Z = (re) => {
      if (re.pointerId !== T.pointerId) return;
      const D = t.controller.uiScale || 1;
      t.controller.moveWindow(t.win.id, U.left + (re.clientX - U.x) / D, U.top + (re.clientY - U.y) / D);
    }, de = (re) => {
      re.pointerId === T.pointerId && (_(i, !1), $.removeEventListener("pointermove", Z), $.removeEventListener("pointerup", de), $.removeEventListener("pointercancel", de));
    };
    $.addEventListener("pointermove", Z), $.addEventListener("pointerup", de), $.addEventListener("pointercancel", de);
  }
  function c() {
    typeof ResizeObserver > "u" || !n || (s = new ResizeObserver(() => {
      if (!n || t.win.maximized) return;
      const T = n.getBoundingClientRect(), j = t.controller.uiScale || 1, $ = Math.round(T.width / j), U = Math.round(T.height / j);
      Math.abs($ - t.win.width) < 2 && Math.abs(U - t.win.height) < 2 || $ === o.width && U === o.height || (o = {
        width: $,
        height: U
      }, t.controller.resizeWindow(t.win.id, $, U));
    }), s.observe(n));
  }
  Yt(() => {
    n && !s && c();
  }), Gi(() => {
    s?.disconnect(), s = null;
  });
  var u = Ex();
  let f;
  var d = x(u), p = x(d), v = x(p), h = (T) => {
    var j = Ax(), $ = x(j);
    bi($, { get app() {
      return l(r);
    } }), S(j), Y(() => ae(j, "data-app-icon", t.win.appId)), O(T, j);
  };
  ue(v, (T) => {
    l(r) && T(h);
  });
  var g = w(v, 2), m = F(g, !0);
  S(p);
  var y = w(p, 2), A = x(y), b = w(A, 2), I = w(b, 2);
  S(y), S(d);
  var k = w(d, 2), E = x(k);
  xx(E, {
    get controller() {
      return t.controller;
    },
    get win() {
      return t.win;
    },
    get app() {
      return l(r);
    }
  }), S(k), S(u), lt(u, (T) => n = T, () => n), Y((T) => {
    f = Ye(u, 1, "os-window", null, f, {
      maximized: t.win.maximized,
      minimized: t.win.minimized,
      dragging: l(i)
    }), ae(u, "data-app", t.win.appId), ae(u, "data-window", t.win.id), ae(u, "aria-label", t.win.title), Zn(u, T), L(m, t.win.title), ae(b, "title", t.win.maximized ? "Restore" : "Maximize"), ae(b, "aria-label", t.win.maximized ? "Restore" : "Maximize"), ae(k, "id", `body-${t.win.id}`);
  }, [() => `left:${t.win.left}px;top:${t.win.top}px;width:${t.win.width}px;height:${t.win.height}px;z-index:${t.win.z};min-width:${Math.min(t.win.width, Math.max(290, l(r)?.window.minWidth || 0))}px;min-height:${Math.min(t.win.height, Math.max(210, l(r)?.window.minHeight || 0))}px`]), C("pointerdown", u, () => t.controller.focusWindow(t.win.id)), C("pointerdown", d, a), C("dblclick", d, (T) => {
    T.target.closest("button,.humming-browser-tab,.humming-browser-tabbar") || t.controller.toggleMaximize(t.win.id);
  }), C("click", A, (T) => {
    T.stopPropagation(), t.controller.minimizeWindow(t.win.id);
  }), C("click", b, (T) => {
    T.stopPropagation(), t.controller.toggleMaximize(t.win.id);
  }), C("click", I, (T) => {
    T.stopPropagation(), t.controller.closeWindow(t.win.id);
  }), O(e, u), wt();
}
Lt([
  "pointerdown",
  "dblclick",
  "click"
]);
var Ix = /* @__PURE__ */ q('<img alt=""/>'), Mx = /* @__PURE__ */ q('<button type="button"><span> </span><b> </b></button>'), Ox = /* @__PURE__ */ q('<button class="os-launch-item" type="button"><span class="os-app-icon"><!></span> <b> </b> <small> </small></button>'), Px = /* @__PURE__ */ q('<p class="os-no-results"> </p>'), zx = /* @__PURE__ */ q('<button type="button" data-action="logout" class="os-logout-button" title="Lock the desktop">Lock</button>'), Nx = /* @__PURE__ */ q('<section class="os-launcher" id="os-launcher" role="dialog" aria-label="Applications"><div class="os-menu-header"><button class="os-launch-user" id="os-user-button" type="button"><span class="os-user-avatar" id="os-user-avatar"><!></span> <span id="os-user-name"> </span></button> <label class="os-launch-search"><input type="search" id="os-launch-search" placeholder="Search..." autocomplete="off" spellcheck="false"/></label> <button class="os-menu-close" type="button" aria-label="Close">×</button></div> <div class="os-menu-content"><aside class="os-launch-categories" id="os-launch-categories"></aside> <div class="os-launch-main"><div class="os-launch-section-heading" id="os-launch-section-heading"> </div> <div class="os-launch-grid" id="os-launch-grid"><!></div></div></div> <div class="os-launch-footer"><span>Applications</span> <div class="os-launch-footer-actions"><!> <button type="button" data-action="startup">Startup</button></div></div></section>');
function Cx(e, t) {
  gt(t, !0);
  let r = bn(t, "controller", 7), n, i;
  const s = /* @__PURE__ */ be(() => {
    const ie = r().launcherQuery.trim().toLowerCase();
    return r().apps.filter((ee) => ie ? `${ee.name} ${ee.description} ${ee.category}`.toLowerCase().includes(ie) : r().launcherCategory === "Favorites" ? ee.favorite : r().launcherCategory === "All Applications" || ee.category === r().launcherCategory);
  }), o = /* @__PURE__ */ be(() => r().launcherQuery.trim() ? "Search Results" : r().launcherCategory);
  function a() {
    requestAnimationFrame(() => {
      if (!r().launcherOpen || !n) return;
      n.focus({ preventScroll: !0 });
      const ie = n.value.length;
      try {
        n.setSelectionRange(ie, ie);
      } catch {
      }
    });
  }
  function c(ie) {
    r().launcherCategory = ie, r().launcherQuery = "", a();
  }
  Yt(() => {
    r().launcherOpen && a();
  });
  var u = Nx(), f = x(u), d = x(f), p = x(d), v = x(p), h = (ie) => {
    var ee = Ix();
    Y(() => ae(ee, "src", r().avatar)), O(ie, ee);
  }, g = (ie) => {
    var ee = Tr();
    Y((ke) => L(ee, ke), [() => (r().activeAccount?.name || "S").charAt(0).toUpperCase()]), O(ie, ee);
  };
  ue(v, (ie) => {
    r().avatar ? ie(h) : ie(g, -1);
  }), S(p);
  var m = w(p, 2), y = F(m, !0);
  S(d);
  var A = w(d, 2), b = x(A);
  ft(b), lt(b, (ie) => n = ie, () => n), S(A);
  var I = w(A, 2);
  S(f);
  var k = w(f, 2), E = x(k);
  Je(E, 21, () => q0, (ie) => ie.id, (ie, ee) => {
    var ke = Mx();
    let X;
    var se = x(ke), Ne = F(se, !0), fe = w(se), xe = F(fe, !0);
    S(ke), Y((Ie) => {
      ae(ke, "data-launch-category", l(ee).id), X = Ye(ke, 1, "", null, X, { active: Ie }), L(Ne, l(ee).icon), L(xe, l(ee).label);
    }, [() => !r().launcherQuery.trim() && r().launcherCategory === l(ee).id]), C("click", ke, () => c(l(ee).id)), O(ie, ke);
  }), S(E);
  var T = w(E, 2), j = x(T), $ = F(j, !0), U = w(j, 2), Z = x(U), de = (ie) => {
    var ee = Jr(), ke = Nt(ee);
    Je(ke, 17, () => l(s), (X) => X.id, (X, se) => {
      var Ne = Ox(), fe = x(Ne), xe = x(fe);
      bi(xe, { get app() {
        return l(se);
      } }), S(fe);
      var Ie = w(fe, 2), qe = F(Ie, !0), me = w(Ie, 2), Ee = F(me, !0);
      S(Ne), Y(() => {
        ae(Ne, "data-launch-app", l(se).id), ae(fe, "data-app-icon", l(se).id), L(qe, l(se).name), L(Ee, l(se).description);
      }), C("click", Ne, () => r().openApp(l(se).id)), O(X, Ne);
    }), O(ie, ee);
  }, re = (ie) => {
    var ee = Px(), ke = F(ee, !0);
    Y((X) => L(ke, X), [() => r().launcherQuery.trim() ? "No applications match your search." : "No applications in this category yet."]), O(ie, ee);
  };
  ue(Z, (ie) => {
    l(s).length ? ie(de) : ie(re, -1);
  }), S(U), S(T), S(k);
  var D = w(k, 2), G = w(x(D), 2), ne = x(G), pe = (ie) => {
    var ee = zx();
    C("click", ee, () => r().logout()), O(ie, ee);
  };
  ue(ne, (ie) => {
    r().activeAccount && ie(pe);
  });
  var Te = w(ne, 2);
  S(G), S(D), S(u), lt(u, (ie) => i = ie, () => i), Y(() => {
    ae(d, "title", r().activeAccount ? "Signed in as " + r().activeAccount.name : "Sign in"), L(y, r().activeAccount?.name || "Sign in"), L($, l(o));
  }), C("click", d, () => r().openSignInPrompt()), Xr(b, () => r().launcherQuery, (ie) => r().launcherQuery = ie), C("click", I, () => r().toggleLauncher(!1)), C("click", Te, () => r().returnToStartup()), O(e, u), wt();
}
Lt(["click"]);
var Df = /* @__PURE__ */ q("<span> </span>"), Dx = /* @__PURE__ */ q('<span class="blank"></span>'), Lx = /* @__PURE__ */ q('<section class="os-quick-panel" id="os-quick" role="dialog" aria-label="Quick settings"><div class="os-panel-heading"><strong>Quick settings</strong> <small> </small></div> <div class="os-quick-clock"><span class="os-quick-time"> </span> <span class="os-quick-date"> </span></div> <div class="os-quick-grid"><button type="button"><span>◐</span><b>Appearance</b><small> </small></button> <button type="button"><span>▧</span><b>Settings</b><small>Desktop settings</small></button> <button type="button"><span>▣</span><b>Browser</b><small>Open a window</small></button> <button type="button"><span>&gt;_</span><b>Console</b><small>Run nano and commands</small></button></div> <div class="os-quick-section"><b>Calendar</b> <div class="os-quick-calendar"><div class="os-quick-calendar-head"><span> </span></div> <div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div> <div class="os-quick-section"><b>Network</b> <dl class="os-quick-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>State</dt><dd> </dd></div></dl></div> <div class="os-panel-foot"><span>JavaScript desktop</span><span> </span></div></section>');
function Rx(e, t) {
  gt(t, !0);
  let r = /* @__PURE__ */ W(Ue(/* @__PURE__ */ new Date())), n = null;
  lr(() => (_(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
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
  })), o = /* @__PURE__ */ be(() => {
    const P = l(r).getFullYear(), V = l(r).getMonth(), ge = (new Date(P, V, 1).getDay() + 6) % 7, Fe = new Date(P, V + 1, 0).getDate(), nt = [];
    for (let Ge = 0; Ge < ge; Ge++) nt.push(null);
    for (let Ge = 1; Ge <= Fe; Ge++) nt.push(Ge);
    for (; nt.length % 7; ) nt.push(null);
    return nt;
  }), a = /* @__PURE__ */ be(() => l(r).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long"
  })), c = /* @__PURE__ */ be(() => l(r).getDate()), u = /* @__PURE__ */ be(() => t.controller.clock.time || l(r).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit"
  })), f = /* @__PURE__ */ be(() => t.controller.prefs.theme === "light" ? "Light theme" : t.controller.prefs.theme === "night" ? "Dark theme" : t.controller.prefs.theme === "graphite" ? "Graphite theme" : "Forest theme");
  var d = Lx(), p = x(d), v = w(x(p), 2), h = F(v, !0);
  S(p);
  var g = w(p, 2), m = x(g), y = F(m, !0), A = w(m, 2), b = F(A, !0);
  S(g);
  var I = w(g, 2), k = x(I), E = w(x(k), 2), T = F(E);
  S(k);
  var j = w(k, 2), $ = w(j, 2), U = w($, 2);
  S(I);
  var Z = w(I, 2), de = w(x(Z), 2), re = x(de), D = x(re), G = F(D, !0);
  S(re);
  var ne = w(re, 2);
  Je(ne, 21, () => i, Qo, (P, V) => {
    var ge = Df(), Fe = F(ge, !0);
    Y(() => L(Fe, l(V))), O(P, ge);
  }), S(ne);
  var pe = w(ne, 2);
  Je(pe, 21, () => l(o), Qo, (P, V) => {
    var ge = Jr(), Fe = Nt(ge), nt = (it) => {
      var Pt = Dx();
      O(it, Pt);
    }, Ge = (it) => {
      var Pt = Df(), wr = F(Pt, !0);
      Y(() => {
        Ye(Pt, 1, Kt(l(V) === l(c) ? "today" : "")), L(wr, l(V));
      }), O(it, Pt);
    };
    ue(Fe, (it) => {
      l(V) === null ? it(nt) : it(Ge, -1);
    }), O(P, ge);
  }), S(pe), S(de), S(Z);
  var Te = w(Z, 2), ie = w(x(Te), 2), ee = x(ie), ke = w(x(ee)), X = F(ke);
  S(ee);
  var se = w(ee, 2), Ne = w(x(se)), fe = F(Ne, !0);
  S(se);
  var xe = w(se, 2), Ie = w(x(xe)), qe = F(Ie, !0);
  S(xe);
  var me = w(xe, 2), Ee = w(x(me)), He = F(Ee, !0);
  S(me);
  var We = w(me, 2), Le = w(x(We)), tt = F(Le, !0);
  S(We), S(ie), S(Te);
  var z = w(Te, 2), le = w(x(z)), Ae = F(le, !0);
  S(z), S(d), Y(() => {
    L(h, t.controller.clock.date), L(y, l(u)), L(b, l(a)), L(T, `${l(f) ?? ""} · click to switch`), L(G, l(s)), L(X, `${t.controller.networkInfo.protocol ?? ""}${t.controller.networkInfo.secure ? " (secure)" : ""}`), L(fe, t.controller.networkInfo.host || "Local file"), L(qe, t.controller.networkInfo.proxy), L(He, t.controller.networkInfo.webSocket), L(tt, t.controller.networkInfo.online ? "Online" : "Offline"), L(Ae, t.controller.networkInfo.origin);
  }), C("click", k, () => t.controller.toggleTheme()), C("click", j, () => t.controller.openApp("settings")), C("click", $, () => t.controller.openApp("browser")), C("click", U, () => t.controller.openApp("console")), O(e, d), wt();
}
Lt(["click"]);
var Fx = /* @__PURE__ */ q('<section class="os-context-menu" id="os-context" role="menu"><button type="button" role="menuitem">Arrange icons to top</button> <button type="button" role="menuitem">Arrange icons to left</button> <button type="button" role="menuitem">Arrange icons to right</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Change wallpaper</button> <button type="button" role="menuitem">Refresh desktop</button></section>');
function $x(e, t) {
  gt(t, !0);
  let r, n = /* @__PURE__ */ W(0), i = /* @__PURE__ */ W(0);
  function s(p) {
    const v = t.controller.desktopIconIds;
    t.controller.saveIconPositions(Gh(v, p)), t.controller.closePanels();
  }
  lr(() => {
    const p = Oa(), v = r?.offsetWidth || 200, h = r?.offsetHeight || 190;
    _(n, Math.round(Math.max(6, Math.min(t.controller.contextMenu.x, p.width - v - 6))), !0), _(i, Math.round(Math.max(6, Math.min(t.controller.contextMenu.y, p.height - h - 6))), !0);
  });
  var o = Fx(), a = x(o), c = w(a, 2), u = w(c, 2), f = w(u, 4), d = w(f, 2);
  S(o), lt(o, (p) => r = p, () => r), Y(() => Zn(o, `left:${l(n)}px;top:${l(i)}px`)), C("click", a, () => s("top")), C("click", c, () => s("left")), C("click", u, () => s("right")), C("click", f, () => {
    t.controller.closePanels(), t.controller.openApp("settings");
  }), C("click", d, () => {
    t.controller.closePanels(), t.controller.refreshDesktopItems(), t.controller.showToast("Desktop refreshed");
  }), O(e, o), wt();
}
Lt(["click"]);
var jx = /* @__PURE__ */ q('<button type="button"><span class="os-pinned-icon"><!></span></button>'), Hx = /* @__PURE__ */ q('<span class="os-task-icon"><!></span>'), Bx = /* @__PURE__ */ q('<button type="button"><!> <small> </small></button>'), Ux = /* @__PURE__ */ q('<nav class="os-taskbar" aria-label="Home taskbar"><button class="os-start-button" type="button" aria-label="Applications"><img src="./assets/humming.png" alt=""/></button> <span class="os-task-separator"></span> <div class="os-pinned-apps"></div> <span class="os-task-separator"></span> <div class="os-running-apps" id="os-running-apps"></div> <div class="os-tray"><button type="button" class="os-tray-clock" title="Quick settings and clock" aria-label="Quick settings and clock" data-quick-toggle=""><strong> </strong> <small><span class="os-tray-theme"> </span> </small></button></div></nav>');
function Wx(e, t) {
  gt(t, !0);
  const r = /* @__PURE__ */ be(() => Zh.find((g) => g.id === t.controller.prefs.theme)?.label || t.controller.prefs.theme);
  var n = Ux(), i = x(n), s = w(i, 4);
  Je(s, 21, () => t.controller.pinnedApps, (g) => g.id, (g, m) => {
    var y = jx(), A = x(y), b = x(A);
    bi(b, { get app() {
      return l(m);
    } }), S(A), S(y), Y(() => {
      ae(y, "data-open-app", l(m).id), ae(y, "title", l(m).name), ae(y, "aria-label", l(m).name), ae(A, "data-app-icon", l(m).id);
    }), C("click", y, () => t.controller.openApp(l(m).id)), O(g, y);
  }), S(s);
  var o = w(s, 4);
  Je(o, 21, () => t.controller.windows, (g) => g.id, (g, m) => {
    const y = /* @__PURE__ */ be(() => t.controller.appFor(l(m).appId));
    var A = Bx();
    let b;
    var I = x(A), k = (j) => {
      var $ = Hx(), U = x($);
      bi(U, { get app() {
        return l(y);
      } }), S($), Y(() => ae($, "data-app-icon", l(m).appId)), O(j, $);
    };
    ue(I, (j) => {
      l(y) && j(k);
    });
    var E = w(I, 2), T = F(E, !0);
    S(A), Y(() => {
      b = Ye(A, 1, "os-running-item", null, b, {
        active: l(m).id === t.controller.focusedId,
        minimized: l(m).minimized
      }), ae(A, "data-task-window", l(m).id), ae(A, "title", l(m).title), L(T, l(m).title);
    }), C("click", A, () => t.controller.toggleTaskbarWindow(l(m).id)), O(g, A);
  }), S(o);
  var a = w(o, 2), c = x(a), u = x(c), f = F(u, !0), d = w(u, 2), p = x(d), v = F(p, !0), h = w(p);
  S(d), S(c), S(a), S(n), Y((g) => {
    ae(n, "data-mode", t.controller.prefs.taskbarMode), ae(n, "data-liquid", g), L(f, t.controller.clock.time), L(v, l(r)), L(h, ` · ${t.controller.clock.date ?? ""}`);
  }, [() => String(t.controller.prefs.taskbarLiquidGlass)]), C("click", i, () => t.controller.toggleLauncher()), C("click", c, () => t.controller.toggleQuick()), O(e, n), wt();
}
Lt(["click"]);
var Lf = /* @__PURE__ */ q('<img alt=""/>'), Zx = /* @__PURE__ */ q('<button type="button"><span class="os-lock-account-avatar"><!></span> <b> </b></button>'), qx = /* @__PURE__ */ q('<div class="os-lock-accounts" aria-label="Saved accounts"><!> <button type="button" class="os-lock-account os-lock-account-other" title="Sign in with another name"><span class="os-lock-account-avatar">＋</span> <b>Other user</b></button></div>'), Gx = /* @__PURE__ */ q('<p class="os-lock-error" id="os-lock-error" role="alert"> </p>'), Vx = /* @__PURE__ */ q('<button type="button" class="os-lock-skip">Continue without signing in</button>'), Kx = /* @__PURE__ */ q('<section class="os-lock" id="os-lock" aria-label="Sign in"><div class="os-lock-brand"><img src="./assets/humminglogo.png" alt=""/><span>HummingOS</span></div> <div class="os-lock-clock"><strong> </strong><span> </span></div> <div class="os-lock-panel"><!> <div class="os-lock-avatar" id="os-lock-avatar" aria-hidden="true"><!></div> <h1 id="os-lock-title"> </h1> <p class="os-lock-subtitle" id="os-lock-subtitle"> </p> <form class="os-lock-form" id="os-lock-form" autocomplete="off"><label class="os-lock-field"><span>User name</span> <input id="os-lock-name" type="text" maxlength="40" placeholder="HummingOS user" autocomplete="off" spellcheck="false"/></label> <label class="os-lock-field"><span>Password</span> <input id="os-lock-password" type="password" maxlength="80" autocomplete="off"/></label> <!> <div class="os-lock-actions"><!> <button type="submit" class="os-lock-submit"> </button></div></form></div></section>');
function Jx(e, t) {
  gt(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ W(Ue(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ W(""), s;
  const o = /* @__PURE__ */ be(() => r().lock.reason), a = /* @__PURE__ */ be(() => r().activeAccount), c = /* @__PURE__ */ be(() => r().accounts.find((me) => me.name.toLowerCase() === l(n).trim().toLowerCase()) || null), u = /* @__PURE__ */ be(() => l(c) || (l(n).trim() ? null : l(a))), f = /* @__PURE__ */ be(() => l(o) === "startup" && l(a) || l(o) === "lock" && l(a) ? "Welcome back, " + l(a).name : "Sign in to HummingOS"), d = /* @__PURE__ */ be(() => l(o) === "startup" ? "Sign in, or continue without an account." : l(o) === "lock" ? "The desktop is locked. Sign in to continue." : "Sign in with your local profile."), p = /* @__PURE__ */ be(() => l(o) === "startup" || !r().activeAccount);
  async function v(me) {
    if (me.preventDefault(), r().lock.busy) return;
    const Ee = l(n).replace(/\s+/g, " ").trim();
    if (!Ee) {
      r().lock.error = "Enter a user name to sign in.", s?.focus({ preventScroll: !0 });
      return;
    }
    const He = r().accounts.find((We) => We.name.toLowerCase() === Ee.toLowerCase());
    He ? await r().signInAccount(He.id) : await r().signIn(Ee), _(i, "");
  }
  function h() {
    _(n, ""), r().lock.error = "", tr().then(() => s?.focus({ preventScroll: !0 }));
  }
  Yt(() => {
    !r().lock.visible || r().lock.ask || requestAnimationFrame(() => {
      !r().lock.visible || !s || (s.focus({ preventScroll: !0 }), s.value && s.select());
    });
  }), lr(() => {
    r().accounts.length === 0 && tr().then(() => s?.focus({ preventScroll: !0 }));
  });
  var g = Kx(), m = w(x(g), 2), y = x(m), A = F(y, !0), b = w(y), I = F(b, !0);
  S(m);
  var k = w(m, 2), E = x(k), T = (me) => {
    var Ee = qx(), He = x(Ee);
    Je(He, 17, () => r().accounts, (Le) => Le.id, (Le, tt) => {
      var z = Zx();
      let le;
      var Ae = x(z), P = x(Ae), V = (Ge) => {
        var it = Lf();
        Y(() => ae(it, "src", l(tt).avatar)), O(Ge, it);
      }, ge = (Ge) => {
        var it = Tr();
        Y((Pt) => L(it, Pt), [() => Cs(l(tt).name)]), O(Ge, it);
      };
      ue(P, (Ge) => {
        l(tt).avatar ? Ge(V) : Ge(ge, -1);
      }), S(Ae);
      var Fe = w(Ae, 2), nt = F(Fe, !0);
      S(z), Y(() => {
        le = Ye(z, 1, "os-lock-account", null, le, { selected: l(tt).id === r().activeAccountId }), ae(z, "title", "Sign in as " + l(tt).name), L(nt, l(tt).name);
      }), C("click", z, () => r().signInAccount(l(tt).id)), O(Le, z);
    });
    var We = w(He, 2);
    S(Ee), C("click", We, h), O(me, Ee);
  };
  ue(E, (me) => {
    r().accounts.length && me(T);
  });
  var j = w(E, 2), $ = x(j), U = (me) => {
    var Ee = Lf();
    Y(() => ae(Ee, "src", l(u).avatar)), O(me, Ee);
  }, Z = (me) => {
    var Ee = Tr();
    Y((He) => L(Ee, He), [() => Cs(l(u).name)]), O(me, Ee);
  }, de = (me) => {
    var Ee = Tr();
    Y((He) => L(Ee, He), [() => Cs(l(n))]), O(me, Ee);
  };
  ue($, (me) => {
    l(u)?.avatar ? me(U) : l(u) ? me(Z, 1) : me(de, -1);
  }), S(j);
  var re = w(j, 2), D = F(re, !0), G = w(re, 2), ne = F(G, !0), pe = w(G, 2), Te = x(pe), ie = w(x(Te), 2);
  ft(ie), lt(ie, (me) => s = me, () => s), S(Te);
  var ee = w(Te, 2), ke = w(x(ee), 2);
  ft(ke), S(ee);
  var X = w(ee, 2), se = (me) => {
    var Ee = Gx(), He = F(Ee, !0);
    Y(() => L(He, r().lock.error)), O(me, Ee);
  };
  ue(X, (me) => {
    r().lock.error && me(se);
  });
  var Ne = w(X, 2), fe = x(Ne), xe = (me) => {
    var Ee = Vx();
    C("click", Ee, () => r().continueWithoutSignIn()), O(me, Ee);
  };
  ue(fe, (me) => {
    l(p) && me(xe);
  });
  var Ie = w(fe, 2), qe = F(Ie, !0);
  S(Ne), S(pe), S(k), S(g), Y(() => {
    L(A, r().clock.time), L(I, r().clock.date), L(D, l(f)), L(ne, l(d)), ie.disabled = r().lock.busy, ke.disabled = r().lock.busy, Ie.disabled = r().lock.busy, L(qe, r().lock.busy ? "Signing in…" : "Sign in");
  }), Jt("submit", pe, v), Xr(ie, () => l(n), (me) => _(n, me)), Xr(ke, () => l(i), (me) => _(i, me)), O(e, g), wt();
}
Lt(["click"]);
var Yx = /* @__PURE__ */ q("<span> </span>"), Xx = /* @__PURE__ */ q('<div role="status"><div class="os-notification-copy"><b> </b> <!></div> <button type="button" aria-label="Dismiss notification">×</button></div>'), Qx = /* @__PURE__ */ q('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-desktop-file-dialog" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <pre class="os-desktop-file-content"> </pre> <div class="os-dialog-actions"><button type="button" class="os-dialog-primary">Close</button></div></section></div>'), eA = /* @__PURE__ */ q('<label class="os-permission-row"><input type="checkbox"/> <span><b> </b> <small> </small></span></label>'), tA = /* @__PURE__ */ q('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog" role="dialog" aria-modal="true" aria-label="Application permissions"><h2> </h2> <p class="os-dialog-sub"> </p> <dl class="os-dialog-meta"><div><dt>Version</dt><dd> </dd></div> <div><dt>Package size</dt><dd> </dd></div> <div><dt>Publisher</dt><dd> </dd></div> <div><dt>Signature</dt><dd> </dd></div></dl> <div class="os-permission-list"><strong>Permissions</strong> <!></div> <p class="os-dialog-note">Permissions you do not allow stay blocked. You can change them later in Settings → Applications. Applications run in a sandboxed frame and cannot read the desktop directly.</p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button" class="os-dialog-primary"> </button></div></section></div>'), rA = /* @__PURE__ */ q('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-dialog-small" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button"> </button></div></section></div>'), nA = /* @__PURE__ */ q('<div class="os-notifications" aria-live="polite"></div> <!> <!> <!>', 1);
function iA(e, t) {
  gt(t, !0);
  function r(d) {
    return !Number.isFinite(d) || d <= 0 ? "0 KB" : d < 1048576 ? Math.max(1, Math.round(d / 1024)) + " KB" : (d / 1048576).toFixed(2) + " MB";
  }
  var n = nA(), i = Nt(n);
  Je(i, 21, () => t.controller.notifications, (d) => d.id, (d, p) => {
    var v = Xx();
    let h;
    var g = x(v), m = x(g), y = F(m, !0), A = w(m, 2), b = (k) => {
      var E = Yx(), T = F(E, !0);
      Y(() => L(T, l(p).body)), O(k, E);
    };
    ue(A, (k) => {
      l(p).body && k(b);
    }), S(g);
    var I = w(g, 2);
    S(v), Y(() => {
      h = Ye(v, 1, "os-notification", null, h, {
        success: l(p).tone === "success",
        error: l(p).tone === "error"
      }), L(y, l(p).title);
    }), C("click", I, () => t.controller.dismissNotification(l(p).id)), O(d, v);
  }), S(i);
  var s = w(i, 2), o = (d) => {
    const p = /* @__PURE__ */ be(() => t.controller.desktopFileView);
    var v = Qx(), h = x(v), g = x(h), m = F(g, !0), y = w(g, 2), A = F(y, !0), b = w(y, 2), I = F(b, !0), k = w(b, 2), E = F(k);
    S(h), S(v), Y((T) => {
      ae(h, "aria-label", l(p).name), L(m, l(p).name), L(A, T), L(I, l(p).content || "This file is empty.");
    }, [() => l(p).source === "terminal" ? "~" + l(p).path.slice(17) : "/" + l(p).path]), C("click", v, (T) => {
      T.target === T.currentTarget && t.controller.closeDesktopFile();
    }), C("click", E, () => t.controller.closeDesktopFile()), O(d, v);
  };
  ue(s, (d) => {
    t.controller.desktopFileView && d(o);
  });
  var a = w(s, 2), c = (d) => {
    const p = /* @__PURE__ */ be(() => t.controller.installPrompt);
    var v = tA(), h = x(v), g = x(h), m = F(g), y = w(g, 2), A = F(y, !0), b = w(y, 2), I = x(b), k = w(x(I)), E = F(k);
    S(I);
    var T = w(I, 2), j = w(x(T)), $ = F(j, !0);
    S(T);
    var U = w(T, 2), Z = w(x(U)), de = F(Z, !0);
    S(U);
    var re = w(U, 2), D = w(x(re)), G = F(D, !0);
    S(re), S(b);
    var ne = w(b, 2), pe = w(x(ne), 2);
    Je(pe, 16, () => l(p).requested, (X) => X, (X, se) => {
      const Ne = /* @__PURE__ */ be(() => Bl(se)), fe = /* @__PURE__ */ be(() => l(p).updating && (l(p).inspection.existing?.grantedPermissions || []).includes(se));
      var xe = eA(), Ie = x(xe);
      ft(Ie);
      var qe = w(Ie, 2), me = x(qe), Ee = F(me, !0), He = w(me, 2), We = F(He);
      S(qe), S(xe), Y((Le) => {
        Ar(Ie, Le), Ie.disabled = l(fe), L(Ee, l(Ne)?.title || se), L(We, `${(l(Ne)?.description || "Access to this part of HummingOS.") ?? ""}${l(fe) ? " Already granted." : ""}`);
      }, [() => l(p).selected.includes(se) || l(fe)]), C("change", Ie, () => t.controller.toggleInstallPermission(se)), O(X, xe);
    }), S(ne);
    var Te = w(ne, 4), ie = x(Te), ee = w(ie, 2), ke = F(ee, !0);
    S(Te), S(h), S(v), Y((X) => {
      L(m, `${l(p).updating ? "Update " : "Install "}${l(p).manifest.name ?? ""}?`), L(A, l(p).manifest.description || "This application asks for permission before it can use part of HummingOS."), L(E, `${l(p).updating && l(p).inspection.existing ? l(p).inspection.existing.version + " → " : ""}${l(p).manifest.version ?? ""}`), L($, X), L(de, l(p).manifest.author || l(p).inspection.publisher || "Not stated"), L(G, l(p).inspection.signed && l(p).inspection.signatureValid ? "Signed and verified" : "Not signed"), L(ke, l(p).updating ? "Update" : "Install");
    }, [() => r(l(p).bytes.byteLength)]), C("click", ie, () => t.controller.cancelInstallPrompt()), C("click", ee, () => t.controller.confirmInstallPrompt()), O(d, v);
  };
  ue(a, (d) => {
    t.controller.installPrompt && d(c);
  });
  var u = w(a, 2), f = (d) => {
    const p = /* @__PURE__ */ be(() => t.controller.confirmPrompt);
    var v = rA(), h = x(v), g = x(h), m = F(g, !0), y = w(g, 2), A = F(y, !0), b = w(y, 2), I = x(b), k = w(I, 2);
    let E;
    var T = F(k, !0);
    S(b), S(h), S(v), Y(() => {
      ae(h, "aria-label", l(p).title), L(m, l(p).title), L(A, l(p).message), E = Ye(k, 1, "os-dialog-primary", null, E, { danger: l(p).danger }), L(T, l(p).confirmLabel);
    }), C("click", I, () => t.controller.resolveConfirm(!1)), C("click", k, () => t.controller.resolveConfirm(!0)), O(d, v);
  };
  ue(u, (d) => {
    t.controller.confirmPrompt && d(f);
  }), O(e, n), wt();
}
Lt(["click", "change"]);
var sA = /* @__PURE__ */ q('<img alt=""/>'), oA = /* @__PURE__ */ q('<button type="button"><span><!></span> <b> </b></button>'), aA = /* @__PURE__ */ q('<div class="os-signin-accounts"></div>'), lA = /* @__PURE__ */ q('<p class="os-lock-error" role="alert"> </p>'), cA = /* @__PURE__ */ q('<div class="os-signin-scrim" role="presentation"><section class="os-dialog os-signin-dialog" role="dialog" aria-modal="true" aria-label="Sign in"><h2> </h2> <p class="os-dialog-sub"> </p> <!> <form class="os-signin-form" autocomplete="off"><label><span>User name</span> <input type="text" maxlength="40" placeholder="Your name" autocomplete="off" spellcheck="false"/></label> <label><span>Password</span> <input type="password" maxlength="80" autocomplete="off"/></label> <!> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel"> </button> <button type="submit" class="os-dialog-primary"> </button></div></form></section></div>');
function uA(e, t) {
  gt(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ W(Ue(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ W(""), s = /* @__PURE__ */ W(!1), o;
  async function a(re) {
    if (re.preventDefault(), l(s)) return;
    const D = l(n).replace(/\s+/g, " ").trim();
    if (!D) {
      r().lock.error = "Enter a user name to sign in.", o?.focus({ preventScroll: !0 });
      return;
    }
    _(s, !0);
    try {
      const G = r().accounts.find((ne) => ne.name.toLowerCase() === D.toLowerCase());
      G ? await r().signInAccount(G.id) : await r().signIn(D), _(i, "");
    } finally {
      _(s, !1);
    }
  }
  async function c(re) {
    if (!l(s)) {
      _(s, !0);
      try {
        await r().signInAccount(re);
      } finally {
        _(s, !1);
      }
    }
  }
  Yt(() => {
    r().signInPromptOpen && requestAnimationFrame(() => {
      o && (o.focus({ preventScroll: !0 }), o.value && o.select());
    });
  });
  var u = cA(), f = x(u), d = x(f), p = F(d, !0), v = w(d, 2), h = F(v, !0), g = w(v, 2), m = (re) => {
    var D = aA();
    Je(D, 21, () => r().accounts, (G) => G.id, (G, ne) => {
      var pe = oA();
      let Te;
      var ie = x(pe), ee = x(ie), ke = (fe) => {
        var xe = sA();
        Y(() => ae(xe, "src", l(ne).avatar)), O(fe, xe);
      }, X = (fe) => {
        var xe = Tr();
        Y((Ie) => L(xe, Ie), [() => Cs(l(ne).name)]), O(fe, xe);
      };
      ue(ee, (fe) => {
        l(ne).avatar ? fe(ke) : fe(X, -1);
      }), S(ie);
      var se = w(ie, 2), Ne = F(se, !0);
      S(pe), Y(() => {
        ae(pe, "title", "Sign in as " + l(ne).name), Te = Ye(pe, 1, "", null, Te, { selected: l(ne).id === r().activeAccountId }), L(Ne, l(ne).name);
      }), C("click", pe, () => c(l(ne).id)), O(G, pe);
    }), S(D), O(re, D);
  };
  ue(g, (re) => {
    r().accounts.length && re(m);
  });
  var y = w(g, 2), A = x(y), b = w(x(A), 2);
  ft(b), lt(b, (re) => o = re, () => o), S(A);
  var I = w(A, 2), k = w(x(I), 2);
  ft(k), S(I);
  var E = w(I, 2), T = (re) => {
    var D = lA(), G = F(D, !0);
    Y(() => L(G, r().lock.error)), O(re, D);
  };
  ue(E, (re) => {
    r().lock.error && re(T);
  });
  var j = w(E, 2), $ = x(j), U = F($, !0), Z = w($, 2), de = F(Z, !0);
  S(j), S(y), S(f), S(u), Y(() => {
    L(p, r().activeAccount ? r().activeAccount.name : "Sign in to HummingOS"), L(h, r().activeAccount ? "Choose another profile below or sign in with a new name." : "Signing in is optional. A local profile keeps your own name, picture and settings."), b.disabled = l(s), k.disabled = l(s), L(U, r().activeAccount ? "Close" : "Continue without signing in"), Z.disabled = l(s), L(de, l(s) ? "Signing in…" : "Sign in");
  }), C("click", u, (re) => {
    re.target === re.currentTarget && r().continueWithoutSignIn();
  }), Jt("submit", y, a), Xr(b, () => l(n), (re) => _(n, re)), Xr(k, () => l(i), (re) => _(i, re)), C("click", $, () => r().continueWithoutSignIn()), O(e, u), wt();
}
Lt(["click"]);
var fA = /* @__PURE__ */ q('<section><div class="os-wallpaper"></div> <!> <div class="os-workspace" id="os-workspace"><!> <div class="os-window-layer" id="os-window-layer"></div> <!> <!> <!></div> <!> <!> <!> <!> <div id="os-toast" role="status"> </div></section>');
function dA(e, t) {
  gt(t, !0);
  let r = bn(t, "controller", 7);
  ug(r());
  let n, i, s = /* @__PURE__ */ W(!1), o = !1, a = null;
  const c = /* @__PURE__ */ be(() => Wc(r().prefs.wallpaper).id);
  function u(z) {
    const le = z.target;
    le && (r().launcherOpen && !le.closest("#os-launcher") && !le.closest(".os-start-button") && (r().launcherOpen = !1), r().quickOpen && !le.closest("#os-quick") && !le.closest(".os-tray") && !le.closest(".os-top-button") && (r().quickOpen = !1), r().contextMenu.open && !le.closest("#os-context") && (r().contextMenu.open = !1));
  }
  function f(z) {
    const le = z.target;
    if (!le) return;
    if (le.closest(".os-context-menu")) {
      z.preventDefault();
      return;
    }
    if (le.closest(".os-window") || le.closest(".os-desktop-icon") || le.closest(".os-launcher") || le.closest(".os-quick-panel")) return;
    z.preventDefault(), r().closePanels();
    const Ae = i.getBoundingClientRect(), P = r().uiScale;
    r().openContextMenu(Math.max(6, (z.clientX - Ae.left) / P), Math.max(6, (z.clientY - Ae.top) / P));
  }
  function d(z) {
    if (!r().prefs.taskbarAutoHide || r().prefs.taskbarMode === "floating") {
      l(s) && _(s, !1);
      return;
    }
    z.clientY >= window.innerHeight - 9 ? _(s, !0) : z.target?.closest(".os-taskbar") || _(s, !1);
  }
  function p(z) {
    const le = String(z.key || "").toLowerCase();
    return [
      "meta",
      "os",
      "super",
      "hyper"
    ].includes(le) || [
      "MetaLeft",
      "MetaRight",
      "OSLeft",
      "OSRight",
      "Super_L",
      "Super_R",
      "Hyper_L",
      "Hyper_R"
    ].includes(z.code);
  }
  function v(z) {
    return !z.ctrlKey || !z.altKey || z.metaKey ? !1 : String(z.key || "").toLowerCase() === "t" || z.code === "KeyT";
  }
  function h() {
    r().lock.visible || r().openApp("console");
  }
  const g = /* @__PURE__ */ new WeakMap();
  let m = null;
  function y(z) {
    if (r().lock.visible) {
      z || (o = !0);
      return;
    }
    z || (o = !0, r().toggleLauncher());
  }
  function A() {
    if (r().lock.visible) {
      o = !1;
      return;
    }
    o || r().toggleLauncher(), o = !1;
  }
  function b(z) {
    if (p(z)) {
      z.preventDefault(), z.stopPropagation(), z.stopImmediatePropagation(), y(z.repeat);
      return;
    }
    v(z) && (z.preventDefault(), z.stopPropagation(), z.stopImmediatePropagation(), h());
  }
  function I(z) {
    p(z) && (z.preventDefault(), z.stopPropagation(), z.stopImmediatePropagation(), A());
  }
  function k(z) {
    let le;
    try {
      le = z.document;
    } catch {
      return;
    }
    if (!(!le || g.get(z) === le)) {
      g.set(z, le);
      try {
        z.addEventListener("keydown", b, !0), z.addEventListener("keyup", I, !0);
      } catch {
      }
    }
  }
  function E(z, le = 0) {
    if (le > 6) return;
    let Ae;
    try {
      Ae = Array.from(z.querySelectorAll("iframe"));
    } catch {
      return;
    }
    for (const P of Ae) {
      let V = null;
      try {
        V = P.contentWindow;
      } catch {
      }
      if (V) {
        k(V);
        try {
          const ge = V.document;
          ge && E(ge, le + 1);
        } catch {
        }
      }
    }
  }
  function T(z) {
    const le = z.detail;
    le && (le.phase === "down" ? y(!!le.repeat) : le.phase === "up" ? A() : le.phase === "terminal" && h());
  }
  function j(z, le) {
    const Ae = ll(z.id);
    if (!Ae) return;
    const P = String(le.key || "").toLowerCase(), V = le.ctrlKey || le.metaKey;
    if (V && (P === "t" || P === "n")) {
      P === "t" && le.shiftKey ? Ae.reopenTab() : Ae.newTab();
      return;
    }
    if (V && P === "w") {
      Ae.closeTab();
      return;
    }
    if (V && P === "l") {
      Ae.focusAddress();
      return;
    }
    if (V && P === "d") {
      Ae.bookmark();
      return;
    }
    if (V && P === "h") {
      Ae.history();
      return;
    }
    if (V && P === "r") {
      Ae.reload();
      return;
    }
    if (V && P === "tab") {
      Ae.cycle(le.shiftKey ? -1 : 1);
      return;
    }
    if (le.key === "F5") {
      Ae.reload();
      return;
    }
    if (le.altKey && le.key === "ArrowLeft") {
      Ae.back();
      return;
    }
    if (le.altKey && le.key === "ArrowRight") {
      Ae.forward();
      return;
    }
  }
  function $(z, le) {
    a && clearInterval(a);
    let Ae = 0;
    a = setInterval(() => {
      Ae += 1;
      const P = ll(z);
      P ? (a && clearInterval(a), a = null, le ? P.reopenTab() : P.newTab()) : Ae > 100 && (a && clearInterval(a), a = null);
    }, 100);
  }
  function U(z = !1) {
    const le = r().windows.find((P) => P.appId === "browser");
    if (le) {
      r().focusWindow(le.id);
      const P = ll(le.id);
      if (P) {
        z ? P.reopenTab() : P.newTab();
        return;
      }
      $(le.id, z);
      return;
    }
    r().openApp("browser");
    const Ae = r().windows.find((P) => P.appId === "browser");
    Ae && $(Ae.id, z);
  }
  function Z(z) {
    if (p(z)) {
      z.preventDefault(), z.stopPropagation(), z.stopImmediatePropagation(), y(z.repeat);
      return;
    }
    if (r().lock.visible) return;
    const le = String(z.key || "").toLowerCase(), Ae = le === "t" || z.code === "KeyT";
    if (v(z)) {
      z.preventDefault(), z.stopPropagation(), z.stopImmediatePropagation(), h();
      return;
    }
    if (z.target?.closest?.(".console-nano-shell")) return;
    if (z.key === "Escape") {
      r().closePanels();
      return;
    }
    const P = r().focusedWindow, V = z.ctrlKey || z.metaKey;
    if (V && Ae && !z.altKey) {
      z.preventDefault(), z.stopPropagation(), z.stopImmediatePropagation(), U(z.shiftKey);
      return;
    }
    const ge = /* @__PURE__ */ new Set([
      "n",
      "w",
      "l",
      "r",
      "tab",
      "d",
      "h"
    ]), Fe = z.shiftKey && [
      "i",
      "j",
      "c"
    ].includes(le);
    if (V && (ge.has(le) || Fe)) {
      z.preventDefault(), z.stopPropagation(), z.stopImmediatePropagation(), P?.appId === "browser" && j(P, z);
      return;
    }
    if (z.key === "F5" || z.key === "F12") {
      z.preventDefault(), z.stopPropagation(), z.stopImmediatePropagation(), P?.appId === "browser" && j(P, z);
      return;
    }
    if (z.altKey && (z.key === "ArrowLeft" || z.key === "ArrowRight")) {
      z.preventDefault(), z.stopPropagation(), z.stopImmediatePropagation(), P?.appId === "browser" && j(P, z);
      return;
    }
    z.altKey && z.key === "F4" && P && (z.preventDefault(), z.stopPropagation(), z.stopImmediatePropagation(), r().closeWindow(P.id));
  }
  function de(z) {
    p(z) && (z.preventDefault(), z.stopPropagation(), z.stopImmediatePropagation(), A());
  }
  function re() {
    r().noteActivity();
  }
  lr(() => {
    document.addEventListener("keydown", Z, !0), document.addEventListener("keyup", de, !0), window.addEventListener("pointerdown", re, !0), window.addEventListener("hummingos-home-key", T);
    const z = () => E(document);
    return document.addEventListener("load", z, !0), m = setInterval(() => E(document), 400), E(document), () => {
      document.removeEventListener("keydown", Z, !0), document.removeEventListener("keyup", de, !0), window.removeEventListener("pointerdown", re, !0), window.removeEventListener("hummingos-home-key", T), document.removeEventListener("load", z, !0), m && clearInterval(m), m = null, a && clearInterval(a);
    };
  });
  var D = fA();
  let G;
  var ne = w(x(D), 2);
  e1(ne, { get controller() {
    return r();
  } });
  var pe = w(ne, 2), Te = x(pe);
  a1(Te, { get controller() {
    return r();
  } });
  var ie = w(Te, 2);
  Je(ie, 21, () => r().windows, (z) => z.id, (z, le) => {
    Tx(z, {
      get controller() {
        return r();
      },
      get win() {
        return l(le);
      }
    });
  }), S(ie);
  var ee = w(ie, 2), ke = (z) => {
    Cx(z, { get controller() {
      return r();
    } });
  };
  ue(ee, (z) => {
    r().launcherOpen && z(ke);
  });
  var X = w(ee, 2), se = (z) => {
    Rx(z, { get controller() {
      return r();
    } });
  };
  ue(X, (z) => {
    r().quickOpen && z(se);
  });
  var Ne = w(X, 2), fe = (z) => {
    $x(z, { get controller() {
      return r();
    } });
  };
  ue(Ne, (z) => {
    r().contextMenu.open && z(fe);
  }), S(pe), lt(pe, (z) => i = z, () => i);
  var xe = w(pe, 2);
  Wx(xe, { get controller() {
    return r();
  } });
  var Ie = w(xe, 2), qe = (z) => {
    Jx(z, { get controller() {
      return r();
    } });
  };
  ue(Ie, (z) => {
    r().lock.visible && z(qe);
  });
  var me = w(Ie, 2), Ee = (z) => {
    uA(z, { get controller() {
      return r();
    } });
  };
  ue(me, (z) => {
    r().signInPromptOpen && z(Ee);
  });
  var He = w(me, 2);
  iA(He, { get controller() {
    return r();
  } });
  var We = w(He, 2);
  let Le;
  var tt = F(We, !0);
  S(D), lt(D, (z) => n = z, () => n), Y((z, le, Ae, P, V) => {
    G = Ye(D, 1, "os-root", null, G, { "os-taskbar-revealed": l(s) }), ae(D, "data-theme", r().prefs.theme), ae(D, "data-wallpaper", l(c)), ae(D, "data-reduce-motion", z), ae(D, "data-taskbar-autohide", le), ae(D, "data-taskbar-mode", r().prefs.taskbarMode), ae(D, "data-taskbar-liquid", Ae), ae(D, "data-taskbar-icons", r().prefs.taskbarIconSize), ae(D, "data-desktop-icons", P), Zn(D, V), Le = Ye(We, 1, "os-toast", null, Le, {
      visible: r().toast.visible,
      "os-toast-error": r().toast.tone === "error"
    }), L(tt, r().toast.message);
  }, [
    () => String(r().prefs.reduceMotion || !r().prefs.animations),
    () => String(r().prefs.taskbarAutoHide),
    () => String(r().prefs.taskbarLiquidGlass),
    () => String(r().prefs.showDesktopIcons),
    () => `--taskbar-alpha:${Math.max(0.1, 1 - r().prefs.taskbarTransparency / 100)};--accent:${r().prefs.accentColor};--ui-scale:${r().uiScale};--font-scale:${r().prefs.fontScale / 100};--wallpaper-image:url("${qh(r().prefs.wallpaper)}")`
  ]), Jt("pointerdown", D, u, !0), C("pointermove", D, d), Jt("pointerleave", D, () => {
    _(s, !1);
  }), C("keydown", D, re), C("contextmenu", D, (z) => {
    r().lock.visible && z.preventDefault();
  }), C("contextmenu", pe, f), O(e, D), wt();
}
Lt([
  "pointermove",
  "keydown",
  "contextmenu"
]);
function hA(e) {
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
function yA(e = {}) {
  const t = new J0(e);
  t.startClock();
  const r = document.querySelector("#app") || document.body;
  document.documentElement.classList.add("os-desktop-active");
  let n = null;
  try {
    r.replaceChildren(), n = Ec(dA, {
      target: r,
      props: { controller: t }
    });
  } catch (i) {
    throw console.error("[HummingOS] The desktop could not be mounted", i), i;
  }
  return hA(t), {
    controller: t,
    destroy() {
      try {
        n && Cd(n);
      } catch {
      }
      t.destroy(), document.documentElement.classList.remove("os-desktop-active");
    }
  };
}
export {
  J0 as DesktopController,
  yA as startDesktop
};
