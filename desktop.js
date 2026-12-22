var da = Array.isArray, $p = Array.prototype.indexOf, Xi = Array.prototype.includes, _o = Array.from, vu = Object.keys, uc = Object.defineProperty, Wr = Object.getOwnPropertyDescriptor, Hp = Object.getOwnPropertyDescriptors, gu = Object.prototype, jp = Array.prototype, Wf = Object.getPrototypeOf, xl = Object.isExtensible, Bp = Object.prototype.hasOwnProperty, Wp = () => {
};
function Up(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Uf() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
var cA = 1 << 24, _r = 2048, sr = 4096, fc = 8192, Zf = 16384, qf = 32768, Al = 1 << 25, yo = 65536, Zp = 1 << 17, Qi = 1 << 19, hn = 1 << 28, uA = 1 << 20, wu = 1 << 21, dc = 1 << 22, mn = 1 << 23, qp = 1 << 27, Fn = 1 << 26, di = /* @__PURE__ */ Symbol("$state"), Gf = /* @__PURE__ */ Symbol("component"), Vf = /* @__PURE__ */ Symbol("legacy props"), Gp = /* @__PURE__ */ Symbol("proxy path"), Kf = /* @__PURE__ */ Symbol("attributes"), El = /* @__PURE__ */ Symbol("class"), Il = /* @__PURE__ */ Symbol("style"), Tl = /* @__PURE__ */ Symbol("text"), Hs = /* @__PURE__ */ Symbol("form reset"), Ol = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Vp = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var Kp = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, $n = {}, zt = /* @__PURE__ */ Symbol("uninitialized");
function Jp(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function ko(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function Yp(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Xp(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var Me = !1;
function Vr(e) {
  Me = e;
}
var hc = !1;
function Ga(e) {
  hc = e;
}
var je;
function Gt(e) {
  if (e === null)
    throw ko(), $n;
  return je = e;
}
function ha() {
  return Gt(/* @__PURE__ */ Qr(je));
}
function k(e) {
  if (Me) {
    if (/* @__PURE__ */ Qr(je) !== null)
      throw ko(), $n;
    je = e;
  }
}
function vn(e = 1) {
  if (Me) {
    for (var t = e, r = je; t--; ) r = /* @__PURE__ */ Qr(r);
    je = r;
  }
}
function Va(e = !0) {
  for (var t = 0, r = je; ; ) {
    if (Lr(r) === 8) {
      var n = Si(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ Qr(r);
    e && Ac(r), r = i;
  }
}
function pc(e) {
  if (!e || Lr(e) !== 8)
    throw ko(), $n;
  return Si(e) ?? "";
}
function Jf(e) {
  return e === this.v;
}
function Qp(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Yf(e) {
  return !Qp(e, this.v);
}
function mc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function vc(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function em(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function tm(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function rm(e) {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function nm(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function im(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function sm(e) {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Xf(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function am(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function om(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function lm(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function cm(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function um(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var fi = [];
function Qf() {
  var e = fi;
  fi = [], Up(e);
}
function fn(e) {
  if (fi.length === 0 && !js) {
    var t = fi;
    queueMicrotask(() => {
      t === fi && Qf();
    });
  }
  fi.push(e);
}
function fm() {
  for (; fi.length > 0; ) Qf();
}
var dm = ~(_r | sr);
function Ot(e, t) {
  e.f = e.f & dm | t;
}
function pa(e) {
  (e.f & 512) !== 0 || e.edges === null ? Ot(e, 0) : Ot(e, sr);
}
function hm(e) {
  let t = e.p;
  for (; t !== null && t.c === null; ) t = t.p;
  return t?.c ?? null;
}
function pm(e, t) {
  return e === null && mc({ name: t }), e.c ??= new Map(hm(e) || void 0);
}
var Dt = null;
function Wi(e) {
  Dt = e;
}
function mm(e, t) {
  const r = pm(Dt, "setContext");
  if (0)
    var n;
  return r.set(e, t), t;
}
function ht(e, t = !1, r) {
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
function pt(e) {
  var t = Dt, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) pd(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Dt = t.p, gc(e);
}
function gc(e = {}) {
  return uc(e, Gf, { value: !0 }), e;
}
function es() {
  return !0;
}
var ie = null;
function vm(e, t, r, n) {
  var i = De, s = t.map(es() ? ra : wc);
  {
    n(s);
    return;
  }
  var a = e.filter((f) => !f.settled);
  if (a.length > 0) {
    var o = gm(Me || hc), c = ed();
    (a.length === 1 ? a[0].promise : Promise.all(a.map((f) => f.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        o(a[0].run.get_batch());
        try {
          u();
        } catch (f) {
          Zr(f, i);
        } finally {
          Pl();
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
      var f = r.map((h) => /* @__PURE__ */ _m(h)), d = null;
      ma(() => {
        for (var h of f) if (ym(h)) {
          l(h);
          return;
        }
        d !== null ? Ce.revalidate_branch(d) : d = or(() => {
          try {
            n([...s, ...f]);
          } catch (p) {
            Zr(p, i);
          }
        });
      }, yo);
    }
  }
}
function gm(e = !1) {
  var t = De, r = He, n = Dt, i = Ce, s = null;
  if (0) var a;
  return function(c = i) {
    Yr(t), yr(r), Wi(n), Ga(e), c !== null && (t.f & 16384) === 0 && vr(c).activate();
  };
}
var wm = !1;
function Pl(e = !0) {
  wm = !1, Ga(!1), Yr(null), yr(null), Wi(null), e && Ce?.deactivate();
}
var bm = null;
function ed() {
  var e = De, t = e.b, r = vr(Ce);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), vr(r).decrement(e);
  };
}
function vr(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function ra(e) {
  var t = 2 | _r;
  return De !== null && (De.f |= Qi), {
    ctx: Dt,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Jf,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: zt,
    wv: 0,
    parent: De,
    ac: null
  };
}
var An = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function _m(e, t, r, n) {
  var i = na(zt);
  i.f |= dc;
  var s = /* @__PURE__ */ new Set(), a = bm, o = a && Ce, c = a && [];
  function u(f = !1) {
    var d = c;
    if (d !== null) {
      c = f ? null : [], f && (o = null);
      for (const h of d) h();
    }
  }
  return hv(() => {
    var f = De, d = Uf();
    try {
      var h = e();
      if (h === zt) return;
      var p = Promise.resolve(h), m = Xt?.signal;
      p.then((S) => {
        Pl(), m?.aborted || d.resolve(S);
      }, (S) => {
        Pl(), !(m?.aborted || S === Ol && a === null) && d.reject(S === Ol ? An : S);
      });
    } catch (S) {
      d.reject(S);
    }
    var g = Ce, v = ed();
    g.async_deriveds?.get(f)?.reject(An), s.add(d), (g.async_deriveds ??= /* @__PURE__ */ new Map()).set(f, d);
    const y = (S, _ = void 0) => {
      if (c !== null && _ !== An && (o ??= g, vr(g) !== vr(o))) {
        c.push(() => {
          var x = (f.f & 16384) !== 0 || (g.linked ? g.async_deriveds?.get(f) !== d : !vr(g).linked);
          y(S, x ? An : _);
        });
        return;
      }
      if (v(), s.delete(d), _) {
        if (c !== null && o !== null && (s.size > 0 || _ === An) && vr(o) === vr(g) && vr(g).async_deriveds?.get(f) === d) {
          o = null, u();
          return;
        } else if (_ === An) return;
      }
      var I = i.equals(S) && !_ && (i.f & 8388608) === 0;
      vr(g).capture(i, _ ?? S, I, !!_), a !== null && (a.switch(g), a.continued.push(() => u(!0)), a = null), n?.(_), n = void 0;
    };
    d.promise.then(y, (S) => y(null, S || "unknown"));
  }), Ic(() => {
    n?.(An), n = void 0;
    for (const f of s) f.reject(An);
    c !== null && queueMicrotask(() => u(!0));
  }), i;
}
function ym(e) {
  return (Ge?.get(e) ?? e).v === zt;
}
// @__NO_SIDE_EFFECTS__
function be(e) {
  const t = /* @__PURE__ */ ra(e);
  return kd(t), t;
}
// @__NO_SIDE_EFFECTS__
function wc(e) {
  const t = /* @__PURE__ */ ra(e);
  return t.equals = Yf, t;
}
function km(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) Vt(t[r]);
  }
}
function So(e) {
  var t = De, r = e.parent;
  if (!Rr && r !== null && e.v !== zt && (r.f & 24576) !== 0)
    return Jp(), pa(e), e.v;
  Yr(r);
  var n = Lm;
  try {
    return km(e), Td(e);
  } finally {
    Yr(t);
  }
}
function Ka(e) {
  var t = e;
  if (Mo(t)) {
    var r = Tt?.records, n = r?.get(t), i = n === void 0 ? null : zc(t);
    if (n !== void 0 && oa(n.deps, n.dv, i)) {
      if (Hn(i)) return;
      r.delete(t), Md(t, n);
    } else So(t);
  }
}
function Ja(e) {
  return e;
  var t, r, n, i, s, a, o, c, u;
}
function Sm(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), Dc(t), t.fn !== null && (t.teardown = Wp), Lc(t), Oc(t));
}
function td(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && la(t);
}
var jt = null, oi = null, Ce = null, Ia = null, It = null;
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
function bc(e, t) {
  for (var r = It; r !== null; r = r.parent) {
    var n = r.reverted_values;
    if (t !== void 0) {
      var i = n.get(e);
      if (i === void 0 || i.v === zs(e)) continue;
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
var Ge = null;
function zs(e) {
  return (Ge?.get(e) ?? e).v;
}
var Nn = null, Tt = null, Nl = null, xm = /* @__PURE__ */ new Set(), Am = /* @__PURE__ */ new Set(), js = !1, Bs = null, Ws = null, bu = 0, Ha = 0;
function _c() {
  return ++Ha;
}
var Em = 1, el = null, _u = 0, zl = [], Xa = [];
function Im(e) {
  for (let t = Xa.length - 1; t >= 0; t--) e.wv >= Xa[t] && zl[t].push(e);
}
var pn = class Cl {
  id = Em++;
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
    oi === null ? jt = oi = this : (oi.next = this, this.prev = oi), oi = this;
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
      (n & 24576) === 0 && !this.#d(r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, sr), this.revalidate_branch(r));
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
    if (Ce = Ia = this, this.#e !== null && this.#a.length > 0) {
      for (const S of this.#a) {
        var t = this.#e.get(S) ?? 0;
        t <= 1 ? this.#e.delete(S) : this.#e.set(S, t - 1);
      }
      this.#a.length = 0;
    }
    if (It?.derived_cache?.clear(), this.started = !0, el = this.id, this.#s !== null) {
      for (const [S, _] of this.#s) this.#k(S, _);
      this.#s.clear();
    }
    this.activate();
    for (var r = Bs = [], n = [], i = Ws = [], s = _u + 1; this.#n.length > 0; ) {
      bu++ > 1e3 && (this.#g(), Tm());
      var a = ++_u, o = this.#m(a);
      zl.push(o), Xa.push(a);
      try {
        for (let S = 0; S < o.length; S++) {
          var c = o[S];
          (c.f & 16384) === 0 && this.#p(c, r, n, a);
        }
      } catch (S) {
        const _ = this.#w();
        if (_)
          this.#u(n), this.#u(r), this.#u(this.#n), this.#u(i);
        else {
          for (const I of this.#n) Ot(I, 0);
          for (const I of i) Ot(I, 0);
        }
        this.#n = [];
        for (const I of o) id(I, 0);
        throw _ || this.discard(), S;
      } finally {
        zl.pop(), Xa.pop();
      }
      if (this.#n.length > 0) {
        for (const S of n) this.#n.push(S);
        for (const S of r) this.#n.push(S);
        n.length = 0, r.length = 0;
      }
    }
    if (Ce = null, i.length > 0) {
      var u = Cl.ensure();
      for (const S of i) (S.f & 6144) !== 0 && u.schedule(S, sr);
    }
    if (Bs = null, Ws = null, this.merge_requests !== null && this.merge_requests.size > 0) {
      const S = Array.from(this.merge_requests, vr).filter((_) => _ !== this && _.linked && !_.is_fork).sort((_, I) => _.id - I.id);
      if (this.merge_requests.clear(), S.length > 0) {
        this.#u(n), this.#u(r);
        for (var f = this, d = S.length; d--; ) {
          var h = S[d];
          h !== f && (h.#x(f), f = h);
        }
        return f;
      }
    }
    const p = this.#_();
    if (p)
      return this.#u(n), this.#u(r), p.#x(this), p;
    this.#E(!0), this.#A(this.#t);
    var m = Ta, g = Hi;
    try {
      Ta = !0;
      var v = yu(n);
      yu(r, v);
    } finally {
      Ta = m, Hi = g;
    }
    this.#i?.resolve();
    var y = Ce;
    if (!this.#e?.size && (this.#n.length === 0 || y !== null) && this.#g(), y !== null && It !== null)
      for (const [S, _] of It.reverted_values) y.previous.get(S)?.wv !== _.wv && It.reverted_values.delete(S);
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
            (s & 6144) === 0 && Ot(c, sr), r.add(c);
            continue;
          }
          var a = c;
          n.has(a) || (n.add(a), (s & 155648) === 0 && !this.is_skipped(a) && this.schedule(a, sr));
        }
    }
  }
  #p(t, r, n, i) {
    t.wv = i - 1;
    for (var s = t.first; s !== null; ) {
      var a = s.f, o = (a & 96) !== 0;
      if (!(o && s.wv < i || (a & 139264) !== 0 || this.#d(s)) && s.fn !== null) {
        o ? (a & 64) !== 0 && (s.wv = i - 1) : (a & 4) !== 0 ? r.push(s) : (a & 1048576) !== 0 ? n.push(s) : Mo(s) && la(s);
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
      var n = t[r], i = n.f & (_r | sr);
      i !== 0 && (this.#y(n, n.dv === null ? sr : i), Ot(n, 0));
    }
  }
  capture(t, r, n, i = !1, s = null) {
    var a = this.previous.get(t), o = Pm(this, t);
    a === void 0 && (a = o?.previous.get(t), a === void 0 && (t.v !== zt || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & mn) !== 0,
      assigned: (t.f & Fn) !== 0
    }), a !== void 0 && this.previous.set(t, a)), Rr ? bc(t) : a !== void 0 && (It?.reverted_values.set(t, a), It?.derived_cache?.clear());
    var c = {
      v: r,
      wv: n ? t.wv : Po(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & dc) !== 0
    };
    this.current.set(t, c), Ta && (Hi ??= /* @__PURE__ */ new Set()).add(t), Ge?.set(t, c), n && Oo(), Nn?.delete(t), !this.is_fork && o !== null && o.previous.set(t, c), !this.is_fork && !n && o === null && Mm(t, c), n || (Ha++, this.mark(t, _r, s));
  }
  deactivate() {
    Ce = Ia = Tt = null;
  }
  flush() {
    var t = Ya(this.previous);
    try {
      this.#c();
    } finally {
      bu = 0, Nl = null, Bs = null, Ws = null, It = t.parent, this.deactivate();
    }
  }
  discard() {
    this.#A(this.#r), this.#g(), this.#i?.resolve();
  }
  #I() {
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
          i && t ? s.discard() : r.length > 0 && (s.#v(r), xm.add(s));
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
    (this.#t ??= /* @__PURE__ */ new Map()).set(t, zn?.size ? zn : null);
  }
  ondiscard(t) {
    (this.#r ??= /* @__PURE__ */ new Map()).set(t, zn?.size ? zn : null);
  }
  #A(t) {
    t === null || t.size === 0 || (xi(() => {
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
    return (this.#i ??= Uf()).promise;
  }
  static ensure() {
    if (Ce === null) {
      const t = Ce = new Cl();
      Ia === null && !js && fn(() => {
        t.started || t.flush();
      });
    }
    return Ce;
  }
  activate() {
    Ce = this, Tt = this, el !== this.id && (el = null);
  }
  with_view(t) {
    return Tt === this ? t() : Cm(() => (this.activate(), t()));
  }
  get_record(t) {
    var r = this.records?.get(t);
    return r;
    var n;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null)
      for (var s = es(), a = i.length, o = 0; o < a; o++) {
        var c = i[o], u = c.f;
        if (!(!s && c === De)) {
          var f = (u & _r) === 0;
          if (cv && (u & 131072) !== 0) {
            if (!this.is_fork) {
              f && Ot(c, r);
              var d = c;
              Qa.size === 0 && fn(Nm), Qa.set(d, this);
            }
          } else if ((u & 2) !== 0) {
            f && Ot(c, r);
            var h = c;
            Nn?.delete(h), h.mv !== Ha && (h.mv = Ha, this.mark(h, sr, n));
          } else if (f) {
            var p = c;
            (u & 16) !== 0 && cn !== null && (Ot(p, r), cn.add(p)), n !== null ? (Ot(p, r), n.push(p)) : this.schedule(p, r);
          }
        }
      }
  }
  schedule(t, r) {
    if (Nl = t, Ia === this || !this.started && !this.is_fork && t === He) {
      this.#k(t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && Tt === null) {
      this.#k(t, r);
      return;
    }
    (t.f & 2097152) === 0 && (r = sr), this.#y(t, r);
  }
  #k(t, r) {
    (t.f & 2048) === 0 && Ot(t, r), this.#n.push(t);
  }
  #E(t = !1) {
    var r = this.records;
    if (r !== null) {
      this.records = null;
      for (const [i, s] of r) {
        if ((i.f & 16386) === 0) {
          var n = !1;
          t && !n && Md(i, s), Tv(i);
        }
        ro(i, s);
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
      t === null ? jt = r : t.next = r, r === null ? oi = t : r.prev = t, this.linked = !1, this.#E();
    }
  }
};
function yc(e) {
  return rd(e);
}
function rd(e) {
  var t = js, r = Tt !== Ce ? Tt : null;
  js = !0;
  try {
    var n;
    for (e && (rd(), n = e()); ; ) {
      if (fm(), Ce === null) return n;
      Ce.flush();
    }
  } finally {
    js = t, Tt = r;
  }
}
function Tm() {
  if (0) {
    var e;
    for (const r of Ce.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    im();
  } catch (r) {
    Zr(r, Nl);
  }
}
var Ta = !1, Hi = null, cn = null, zn = null;
function Om(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function yu(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && !Ce?.is_skipped(i) && !Om(i) && Mo(i)) {
      cn = /* @__PURE__ */ new Set();
      var s = aa;
      if (la(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Io(i), cn?.size > 0) {
        var a = It;
        t !== null && Ya(t);
        var o = zn;
        zn = new Map(t);
        try {
          for (const u of cn) {
            if ((u.f & 24576) !== 0 || Ce?.is_skipped(u)) continue;
            const f = [u];
            let d = u.parent;
            for (; d !== null; )
              cn.has(d) && (cn.delete(d), f.push(d)), d = d.parent;
            for (let h = f.length - 1; h >= 0; h--) {
              const p = f[h];
              (p.f & 24576) !== 0 || Ce?.is_skipped(p) || la(p);
            }
          }
        } finally {
          zn = o, cn?.clear(), It = a;
        }
      }
      if (aa !== s && Ce !== null && Hi !== null) for (const u of Hi) {
        var c = Ce.current.get(u);
        c !== void 0 && c.wv > s && (t ??= /* @__PURE__ */ new Map()).set(u, c);
      }
    }
    Hi?.clear();
  }
  return cn = null, t;
}
function Pm(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function Mm(e, t) {
  Oo(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | mn : e.f & ~mn, (e.f & 2) !== 0 && (e.f |= Fn, pa(e));
}
var Qa = /* @__PURE__ */ new Map(), nd = !1, ku = null;
function Nm() {
  yc(() => {
    const t = Qa;
    Qa = /* @__PURE__ */ new Map();
    for (const [r, n] of t) {
      const i = zm.get(r);
      (r.f & 16384) === 0 && ((r.f & 10240) === 0 && ((r.f & 4096) === 0 && Ot(r, sr), Mo(r) === !1) || Fm(i));
    }
  });
}
var zm = /* @__PURE__ */ new WeakMap(), xo = !1;
function Cm(e) {
  var t = Ge, r = Nn, n = Tt;
  Tt = null;
  try {
    return e();
  } finally {
    Tt = n;
  }
}
function id(e, t) {
  if (!(t !== 0 && (e.f & 32) !== 0 && e.wv < t)) {
    Ot(e, 0);
    for (var r = e.first; r !== null; )
      id(r, t), r = r.next;
  }
}
function Su(e, t) {
  return e.label = t, Dm(e.v, t), e;
}
function Dm(e, t) {
  var r;
  try {
    r = e?.[Gp];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var Lm = /* @__PURE__ */ new Set();
function na(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: Jf,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function U(e, t) {
  const r = na(e, t);
  return kd(r), r;
}
// @__NO_SIDE_EFFECTS__
function sd(e, t = !1, r = !0) {
  const n = na(e);
  return t || (n.equals = Yf), n;
}
function Us(e) {
  if (He !== null) {
    var t = ku && He === ku ? Zp : He.f;
    ((t & 131072) !== 0 || !Kr && (t & 4194322) !== 0) && es() && (Jr === null || !Jr.has(e)) && cm();
  }
}
function b(e, t, r = !1) {
  return Us(e), Pn(e, t, r);
}
function Pn(e, t, r = !1) {
  let n = r ? $e(t) : t;
  return ia(e, n, Ws);
}
function Rm(e, t) {
  return Us(e), ia(e, t, Ws);
}
function ia(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = Ge?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = pn.ensure();
    (e.f & 67110914) === 2050 && So(e), s.capture(e, t, n, !1, r), es() && De !== null && (De.f & 6240) === 0 && bv(e);
  } else Rr && bc(e);
  return t;
}
function Fm(e) {
  Rm(e, e.v + 1);
}
function xu(e) {
  Pn(e, e.v + 1);
}
var $m = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function Au(e) {
  return ((Rr && !xo && e.wv <= To ? It?.reverted_values.get(e) : void 0) ?? Ge?.get(e) ?? e).v;
}
function $e(e) {
  if (typeof e != "object" || e === null || di in e || Gf in e) return e;
  const t = Wf(e);
  if (t !== gu && t !== jp) return e;
  var r = /* @__PURE__ */ new Map(), n = da(e), i = /* @__PURE__ */ U(0), s = null, a = hi, o = (p) => {
    if (hi === a) return p();
    var m = He, g = hi;
    yr(null), Ou(a);
    var v = p();
    return yr(m), Ou(g), v;
  }, c = e;
  n && r.set("length", /* @__PURE__ */ U(e.length, s));
  var u = "";
  let f = !1;
  function d(p) {
    if (!f) {
      f = !0, u = p, Su(i, `${u} version`);
      for (const [m, g] of r) Su(g, Hm(u, m));
      f = !1;
    }
  }
  var h = (p, m) => o(() => {
    var g = m?.writable ? m.value : zt, v = /* @__PURE__ */ U(g, s);
    try {
      v.v = $e(g);
    } catch {
    }
    return v;
  });
  return new Proxy(c, {
    defineProperty(p, m, g) {
      (!("value" in g) || g.configurable === !1 || g.enumerable === !1 || g.writable === !1) && om(), Us(i);
      var v = r.get(m);
      return v === void 0 ? o(() => {
        var y = /* @__PURE__ */ U(g.value, s);
        return r.set(m, y), y;
      }) : Pn(v, g.value, !0), !0;
    },
    deleteProperty(p, m) {
      Us(i);
      var g = r.get(m);
      if (g === void 0) {
        var v = Wr(p, m);
        if (v === void 0) return !0;
        g = h(m, v), r.set(m, g);
      } else if (zs(g) === zt)
        return Rr && bc(g, i), !0;
      return Pn(g, zt), xu(i), !0;
    },
    get(p, m, g) {
      if (m === di) return e;
      var v = r.get(m);
      if (v === void 0) {
        var y = m in p, S = y ? Wr(p, m) : void 0;
        (!y || S?.writable || !S && He !== null) && (v = o(() => {
          var I = S ? $e(p[m]) : zt, x = /* @__PURE__ */ U(I, s);
          return x;
        }), r.set(m, v));
      }
      if (v !== void 0) {
        var _ = l(v);
        return _ !== zt ? _ : Reflect.get(t, m, g);
      }
      return Reflect.get(p, m, g);
    },
    getOwnPropertyDescriptor(p, m) {
      this.has?.(p, m);
      var g = Reflect.getOwnPropertyDescriptor(p, m), v = r.get(m);
      if (v === void 0 && g === void 0 && He !== null && (v = h(m, g), r.set(m, v)), v !== void 0) {
        var y = l(v);
        if (y === zt) return;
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
    has(p, m) {
      if (m === di) return !0;
      var g = r.get(m), v = g === void 0 && Reflect.has(p, m);
      return g !== void 0 || (De !== null || He !== null) && (!v || Wr(p, m)?.writable) ? (g === void 0 && (g = o(() => {
        var y = v ? $e(p[m]) : zt, S = /* @__PURE__ */ U(y, s);
        return S;
      }), r.set(m, g)), l(g) !== zt || m in t) : v;
    },
    set(p, m, g, v) {
      Us(i);
      var y = r.get(m), S = Wr(p, m), _ = y === void 0 ? S !== void 0 : zs(y) !== zt;
      if (!_ && S === void 0 && m in p && (!(Wr(t, m) ?? Wr(gu, m))?.writable || !xl(p)))
        return !0;
      if (n && m === "length") for (var I = g; I < zs(y); I += 1) {
        var x = r.get(I + "");
        x === void 0 && I in p && (x = h(I + "", Wr(p, I)), r.set(I + "", x)), x !== void 0 && Pn(x, zt);
      }
      if (y === void 0)
        (!_ || S?.writable) && (y = h(m, S), Pn(y, $e(g)), r.set(m, y));
      else {
        var O = o(() => $e(g));
        Pn(y, O);
      }
      if (S?.set && S.set.call(v, g), !_) {
        if (n && typeof m == "string") {
          var T = r.get("length"), H = Number(m);
          Number.isInteger(H) && H >= zs(T) && Pn(T, H + 1);
        }
        xu(i);
      }
      return !0;
    },
    ownKeys(p) {
      l(i);
      var m = Reflect.ownKeys(p).filter((y) => {
        var S = r.get(y);
        return S === void 0 || Au(S) !== zt;
      });
      for (var [g, v] of r) Au(v) !== zt && !Bp.call(p, g) && m.push(g);
      return m;
    },
    setPrototypeOf() {
      lm();
    }
  });
}
function Hm(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : $m.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
function Dl(e) {
  try {
    if (e !== null && typeof e == "object" && di in e) return e[di];
  } catch {
  }
  return e;
}
function ad(e, t) {
  return Object.is(Dl(e), Dl(t));
}
var Eu, jm, od = Xf, ld = Xf;
function Bm() {
  if (Eu === void 0) {
    Eu = window, jm = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    od = Wr(t, "firstChild").get, ld = Wr(t, "nextSibling").get, xl(e) && (e[El] = void 0, e[Kf] = null, e[Il] = void 0, e.__e = void 0), xl(r) && (r[Tl] = void 0);
  }
}
function Wm(e) {
  return ie ? ie.createText(e) : document.createTextNode(e);
}
function sa() {
  return ie ? ie.createText("") : document.createTextNode("");
}
function gi() {
  return ie ? ie.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function gn(e) {
  return ie ? ie.getFirstChild(e) : od.call(e);
}
// @__NO_SIDE_EFFECTS__
function Qr(e) {
  return ie ? ie.getNextSibling(e) : ld.call(e);
}
function A(e, t) {
  if (!Me) return /* @__PURE__ */ gn(e);
  var r = /* @__PURE__ */ gn(je);
  if (r === null) r = Nr(je, sa());
  else if (t && Lr(r) !== 3) {
    var n = sa();
    return Vn(r, n), Gt(n), n;
  }
  return t && Ao(r), Gt(r), r;
}
function Pt(e, t = !1) {
  if (!Me) {
    var r = /* @__PURE__ */ gn(e);
    return Zm(r) && Si(r) === "" ? /* @__PURE__ */ Qr(r) : r;
  }
  if (t) {
    if (Lr(je) !== 3) {
      var n = sa();
      return je && Vn(je, n), Gt(n), n;
    }
    Ao(je);
  }
  return je;
}
function L(e, t = !1) {
  if (!Me) return /* @__PURE__ */ gn(e);
  var r = A(e, t);
  return k(e), r;
}
function w(e, t = 1, r = !1) {
  let n = Me ? je : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ Qr(n);
  if (!Me) return n;
  if (r) {
    if (Lr(n) !== 3) {
      var s = sa();
      return n === null ? i && qm(i, s) : Vn(n, s), Gt(s), s;
    }
    Ao(n);
  }
  return Gt(n), n;
}
function kc(e) {
  if (ie) {
    for (var t = ie.getFirstChild(e); t !== null; ) {
      var r = ie.getNextSibling(t);
      ie.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function cd() {
  return zn === null ? !1 : (De.f & qf) !== 0;
}
function ud(e, t, r) {
  return ie ? ie.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function wi() {
  return ie ? ie.createFragment() : document.createDocumentFragment();
}
function Um(e = "") {
  return ie ? ie.createComment(e) : document.createComment(e);
}
function Sc(e, t, r = "") {
  if (ie) {
    ie.setAttribute(e, t, r);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function Ao(e) {
  if (ie || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Lr(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Zm(e) {
  return ie ? !!e && Lr(e) === 8 : e instanceof Comment;
}
function Lr(e) {
  if (e != null) {
    if (ie) {
      const t = ie.getNodeType(e);
      return Kp[t];
    }
    return e.nodeType;
  }
}
function xc(e) {
  return ie ? "" : e.nodeName;
}
function fd(e) {
  return ie ? ie.getLastChild(e) : e.lastChild;
}
function dd(e) {
  return ie ? ie.getParent(e) : e.parentNode;
}
function Nr(e, t) {
  return ie ? (ie.insert(e, t, null), t) : e.appendChild(t);
}
function Vn(e, t) {
  if (ie) {
    var r = ie.getParent(e);
    ie.insert(r, t, e);
    return;
  }
  e.before(t);
}
function qm(e, t) {
  if (ie) {
    var r = ie.getParent(e), n = ie.getNextSibling(e);
    ie.insert(r, t, n);
    return;
  }
  e.after(t);
}
function Ac(e) {
  if (ie) {
    ie.remove(e);
    return;
  }
  e.remove();
}
function Gm(e, t) {
  return ie ? (ie.remove(t), t) : e.removeChild(t);
}
function Vm(e, t) {
  if (ie) {
    ie.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Si(e) {
  return ie ? ie.getText(e) : e.nodeValue;
}
function Ec(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function Km(e, t) {
  if (ie) {
    Ec(ie, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function Jm(e, t) {
  if (ie) {
    Ec(ie, e, "checked", t);
    return;
  }
  e.checked = t;
}
function Eo(e, t) {
  return ie ? ie.getAttribute(e, t) : e.getAttribute(t);
}
function Ui(e, t) {
  if (ie) {
    ie.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function Ll(e, t) {
  return ie ? ie.hasAttribute(e, t) : e.hasAttribute(t);
}
function Ym(e, t) {
  ie && vc({ operation: "innerHTML" }), e.innerHTML = t;
}
function Xm(e, t) {
  return ie && vc({ operation: "importNode" }), document.importNode(e, t);
}
function hd(e, t, r, n) {
  if (ie) {
    ie.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function Qm(e, t, r, n) {
  if (ie) {
    ie.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function ev(e, t) {
  return ie && vc({ operation: "dispatchEvent" }), e.dispatchEvent(t);
}
function tv(e, t, r, n) {
  e.style.setProperty(t, r, n);
}
function rv(e, t) {
  e.style.removeProperty(t);
}
function nv(e, t) {
  if (ie) {
    ie.setAttribute(e, "style", t);
    return;
  }
  e.style.cssText = t;
}
function iv(e, t, r) {
  e.classList.toggle(t, r);
}
function sv(e) {
  var t = De;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Zr(e, t);
}
function Zr(e, t) {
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
function av(e) {
  De === null && (He === null && nm({ rune: e }), rm()), Rr && tm({ rune: e });
}
function ov(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function en(e, t) {
  var r = De;
  r !== null && (r.f & 8192) !== 0 && (e |= fc);
  var n = {
    ctx: Dt,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | _r | 512,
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
    r: ie
  }, i = n;
  if ((e & 4) !== 0)
    Bs !== null ? Bs.push(n) : pn.ensure().schedule(n, _r);
  else if (t !== null) {
    try {
      la(n);
    } catch (a) {
      throw Vt(n), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= yo));
  }
  if (i !== null && (i.parent = r, r !== null && ov(i, r), He !== null && (He.f & 2) !== 0 && (e & 64) === 0)) {
    var s = He;
    (s.effects ??= []).push(i);
  }
  return n;
}
function lv() {
  return He !== null && !Kr;
}
function Ic(e) {
  const t = en(0, null);
  return Ot(t, 0), t.teardown = e, t;
}
function Bt(e) {
  av("$effect");
  var t = De.f;
  if (!He && (t & 32) !== 0 && Dt !== null && !Dt.i) {
    var r = Dt;
    (r.e ??= []).push(e);
  } else return pd(e);
}
function pd(e) {
  return en(4, e);
}
var cv = !1;
function uv(e) {
  pn.ensure();
  const t = en(64 | Qi, e);
  return () => {
    Vt(t);
  };
}
function fv(e) {
  pn.ensure();
  const t = en(64 | Qi, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? Zi(t, () => {
      Vt(t), n(void 0);
    }) : (Vt(t), n(void 0));
  });
}
function dv(e) {
  return en(4, e);
}
function hv(e) {
  return en(dc | Qi, e);
}
function Tc(e, t = 0) {
  return en(t, e);
}
function V(e, t = [], r = [], n = []) {
  vm(n, t, r, (i) => {
    en(0, () => {
      e(...i.map(l));
    });
  });
}
function ma(e, t = 0) {
  var r = en(16 | t, e);
  return r;
}
function or(e) {
  return en(32 | Qi, e);
}
function md(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = Rr, n = To, i = It, s = He;
    Tu(!0), yr(null);
    try {
      t.call(null);
    } catch (a) {
      Zr(a, e.parent);
    } finally {
      Tu(r, n), Ml(i), yr(s);
    }
  }
}
function Oc(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    Dc(n);
    var i = n.next;
    (n.f & 64) !== 0 ? (r !== null && Io(n), vd(n)) : Vt(n, t), n = i;
  }
}
function pv(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 64) !== 0 ? (Io(t), vd(t)) : (t.f & 32) === 0 && Vt(t), t = r;
  }
}
function vd(e) {
  e.parent = e.prev = e.next = null, Im(e);
}
function Vt(e, t = !0) {
  var r = !1, n = null;
  t && e.nodes !== null && e.nodes.end !== null && (mv(e.nodes.start, e.nodes.end), r = !0), e.f |= Al, Oc(e, t && !r), Lc(e);
  var i = e.nodes && e.nodes.t;
  if (i !== null) for (const a of i) a.stop();
  md(e), e.f ^= Al, e.f |= Zf;
  var s = e.parent;
  s !== null && s.first !== null && Io(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function mv(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Qr(e);
    Ac(e), e = r;
  }
}
function Io(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function Zi(e, t, r = !0) {
  var n = [];
  e.f |= 256, gd(e, n, !0);
  var i = () => {
    r && Vt(e), t && t();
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
function gd(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= fc;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const o of n) (o.is_global || r) && t.push(o);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 268435520) === 0) {
        var a = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        gd(i, t, a ? r : !1);
      }
      i = s;
    }
  }
}
function Cn(e) {
  if ((e.f & 8448) !== 0) {
    var t = (e.f & hn) === 0;
    t && (e.f &= -257), wd(e, !0, t);
  }
}
function wd(e, t, r) {
  e.f &= ~fc;
  var n = !1;
  ((e.f & 6144) !== 0 || n) && pn.ensure().schedule(e, sr);
  for (var i = e.first; i !== null; ) {
    var s = i.next, a = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
    (i.f & 268435776) === 0 && wd(i, a ? t : !1, r), i = s;
  }
  var o = e.nodes && e.nodes.t;
  if (r && o !== null)
    for (const c of o) (c.is_global || t) && c.in();
}
function Pc(e, t) {
  if (e.nodes)
    for (var r = null, n = e.nodes.start, i = e.nodes.end; n !== null; ) {
      var s = n === i ? null : /* @__PURE__ */ Qr(n);
      Nr(t, n), n = s;
    }
}
var vv = null;
function gv(e) {
  Me && /* @__PURE__ */ gn(e) !== null && kc(e);
}
var Iu = !1;
function bd() {
  Iu || (Iu = !0, hd(document, "reset", (e) => {
    if (!(e.target instanceof HTMLFormElement)) return;
    const t = e.target;
    Promise.resolve().then(function r() {
      if (e.eventPhase !== Event.NONE) {
        setTimeout(r);
        return;
      }
      if (!e.defaultPrevented) {
        var n = Reflect.get(HTMLFormElement.prototype, "elements", t);
        for (const i of n) i[Hs]?.();
      }
    });
  }, { capture: !0 }));
}
function eo(e) {
  var t = He, r = De;
  yr(null), Yr(null);
  try {
    return e();
  } finally {
    yr(t), Yr(r);
  }
}
function wv(e, t, r, n = r) {
  e.addEventListener(t, () => eo(r));
  const i = e[Hs];
  i ? e[Hs] = () => {
    i(), n(!0);
  } : e[Hs] = () => n(!0), bd();
}
function _d(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || Dl(r) === t) : e.includes(t);
}
var Rr = !1, To = 0;
function Tu(e, t = aa) {
  Rr = e, To = t;
}
var yd = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, He = null, ja = null, Kr = !1;
function yr(e) {
  He = e;
}
var De = null;
function Yr(e) {
  De = e;
}
var Jr = null;
function kd(e) {
  He !== null && ((He.f & 2097152) !== 0 || (He.f & 2) !== 0) && (Jr ??= /* @__PURE__ */ new Set()).add(e);
}
var xt = null, Zs = null, jr = null;
function bv(e) {
  ja !== null && (jr ??= []).push(e);
}
var aa = 1, Sd = [], wr = 1, ji = 1;
function Mc() {
  return ji - wr - (xt === null ? 0 : xt.length);
}
var _v = 0, hi = 0;
function Ou(e) {
  hi = e;
}
var Dn = 0, Ln = null, to = 0, Rl = 0;
function Oo() {
  (Dn !== 0 || Ge !== null) && (Ln?.clear(), Rl++, to = _c());
}
function yv() {
  Dn = 0, Ln = null;
}
function kv(e) {
  if (Ln !== null) {
    var t = Ln.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Po(e = !1) {
  return e || Oo(), ++aa;
}
function xd(e) {
  return Ge === null ? (Ka(e), e.wv) : (e.f & 2) !== 0 ? Ja(e).wv : (Ge.get(e) ?? e).wv;
}
function oa(e, t, r = null) {
  if (e !== null) {
    Dn !== 0 && Ge !== null && (Dn += t.length, Dn > 1e5 && (Ln ??= /* @__PURE__ */ new Map()));
    for (var n = 0; n < t.length; n++) {
      var i = xd(e[n]);
      if (Hn(r)) return !0;
      if (i !== t[n]) return !1;
    }
  }
  return !0;
}
function Nc(e, t, r = null, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    if (Hn(r)) return !1;
    var s = e[i];
    if ((s.f & 2) === 0) {
      if (xd(s) > t) return !0;
      continue;
    }
    var a = s;
    if (Ge === null ? Ka(s) : a = Ja(s), Hn(r)) return !1;
    if (a.wv > t) {
      if (a === s ? (s.f & 67108864) !== 0 : !("dv" in a)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(a)) continue;
      if (Nc(a.deps, t, r, n)) return !0;
      n.add(a);
    }
  }
  return !1;
}
function Ad(e) {
  return (e.f & 4194320) !== 0 && Tt?.get_record(e) || e;
}
function zc(e) {
  var t = (e.f & 2) !== 0 ? e.parent : e;
  return Hn(t) ? null : t;
}
function Hn(e) {
  return e !== null && (e.f & 16384) !== 0;
}
function Mo(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67110912) === 2048) return !0;
  var r = zc(e);
  if ((t & 67108864) !== 0) {
    if (Nc(e.deps, e.wv, r)) return !0;
  } else {
    var n = Ad(e), i = n.deps, s = n.dv;
    if (s === null) return !0;
    if (Dn !== 0 && (t & 514) === 2 && Ge === null) {
      var a = e, o = to;
      if (a.mv === o) return !1;
      if (!oa(i, s, r)) return !0;
      o === to && !Hn(r) && (a.mv = o);
    } else if (!oa(i, s, r)) return !0;
  }
  return Hn(r) || (t & 512) !== 0 && Ot(e, 0), !1;
}
function Ed(e, t, r, n = _r) {
  var i = e.reactions;
  if (i !== null && !(Jr !== null && Jr.has(e)))
    for (var s = 0; s < i.length; s++) {
      var a = i[s];
      if ((a.f & 2) !== 0) {
        var o = a;
        if (o.mv === r) continue;
        o.mv = r, Ed(o, t, r, sr);
      } else t === a && pn.ensure().schedule(t, n);
    }
}
var Xt = null, zr = !1;
function jn(e) {
  zr && e && eo(() => e.abort(Ol));
}
function ro(e, t, r = !1) {
  if (!(!zr || !t?.ac)) {
    for (var n = jt; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === Tt || Cc(Ce, n)))) return;
    jn(t.ac), t.ac = null;
  }
}
function Sv(e, t) {
  var r = Ce, n = (t & 2) !== 0;
  if (!(n && Rr && !xo)) {
    var i = r === null || !r.is_fork;
    ro(e, Tt?.records?.get(e), !0), (n ? Ge === null || i && xv(e) : i) && jn(e.ac);
    for (var s = jt; s !== null; s = s.next) Cc(r, s) && ro(e, s.records?.get(e), !0);
  }
}
function Id(e) {
  jn(e.ac), e.ac = Xt;
}
function xv({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function Cc(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (Ge === null || t.previous.size === 0 || e.folded.includes(t));
}
function Dc(e) {
  if (!zr || (e.f & 134217728) === 0) return !1;
  e.f ^= qp, jn(e.ac), e.ac = null;
  for (var t = jt; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (jn(r.ac), r.ac = null);
  }
  return !0;
}
function Av(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : Tt !== null && Tt === Ce;
}
function Td(e) {
  const t = Ce;
  var r = xt, n = wr, i = Zs, s = jr, a = He, o = ja, c = Jr, u = Dt, f = Kr, d = hi, h = e.f, p = e.deps;
  wr = ji, xt = null, Zs = null, jr = null, He = (h & 96) === 0 ? e : null, Jr = null, ja = e, Wi(e.ctx), Kr = !1, hi = ++_v;
  var m = Xt;
  Xt = null, zr && (h & 134217728) !== 0 && Sv(e, h);
  try {
    e.f |= wu;
    var g = (0, e.fn)();
    if (e.f |= qf, Mu(e, h, g, !1), jr !== null && es() && !Kr && ji > wr && (e.f & 6146) === 0)
      for (var v = _c(), y = 0; y < jr.length; y++) Ed(jr[y], e, v);
    return jr !== null && a !== null && a === o && a !== e && (s === null ? s = jr : s.push(...jr)), g;
  } catch (I) {
    var S = I;
    try {
      if (nd && (h & 2) !== 0) throw I;
      S = sv(I);
    } finally {
      Mu(e, h, S, S === I);
    }
    return S;
  } finally {
    var _ = Xt?.signal;
    zr && t !== null && _ !== void 0 && _.addEventListener("abort", () => {
      if (Ce !== null) {
        const I = vr(t);
        I !== Ce && I.linked && !I.is_fork && (Ce.merge_requests ??= /* @__PURE__ */ new Set()).add(I);
      }
    }), xt !== null && Pu(xt, xt.length), p !== null && Pu(p, Mc()), e.f ^= wu, ji = wr, wr = n, xt = r, Zs = i, jr = s, He = a, ja = o, Jr = c, Wi(u), Kr = f, hi = d, Xt = m;
  }
}
function Pu(e, t) {
  if (wr === 1) for (let r = 0; r < t; r++) e[r].rv = 0;
  else for (let r = t - 1; r >= 0; r--) e[r].rv = Sd.pop();
}
function Mu(e, t, r, n) {
  var i = e.deps, s = ji - wr, a = e.dv;
  if ((e.f & 16384) !== 0) {
    jn(Xt);
    return;
  }
  if (zr && Xt !== null && (e.f & 134217728) === 0 && (jn(Xt), Xt = null), (t & 2) !== 0 && Rr && !xo) {
    Pv(i, s, t, r, n);
    return;
  }
  if ((t & 2) !== 0 && Ge === null && jt !== null && jt.next !== null && Pd(e, t), xt === null && Ge === null && a !== null && s === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var o = 0; o < s; o++) a[o] = i[o].wv;
    a.length !== s && (a.length = s), (t & 2) !== 0 && Od(e, r, n), zr && (e.ac || Xt) && Id(e);
    return;
  }
  Ev(e, t, s, r, n);
}
function Od(e, t, r) {
  if (nd && r) {
    e.dv = null, Ot(e, _r);
    return;
  }
  var n = e.f & ~Fn;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Po(!0), n = r ? n | mn : n & ~mn), e.f = n, pa(e);
}
function Ev(e, t, r, n, i) {
  var s = Av(t), a = e.deps, o = a, c = Mc();
  (xt !== null || c !== a?.length) && (o = c === 0 ? xt : a.slice(0, c).concat(xt ?? []));
  var u = (!s && Ge === null ? e.dv : Zs) ?? [];
  if (Ge === null) for (var f = 0; f < r; f++) u[f] = o[f].wv;
  else for (f = 0; f < r; f++) {
    var d = o[f];
    (d.f & 2) === 0 ? u[f] = (Ge.get(d) ?? d).wv : u[f] ??= -1;
  }
  if (Ge !== null && (t & 2) !== 0) {
    var h = e, p = Ge.get(h);
    for (s = p !== void 0 && p.wv !== h.wv, f = 0; !s && f < r; f++)
      d = o[f], s = u[f] !== d.wv || (d.f & 6144) !== 0;
    s || Pd(h, t);
  }
  u.length !== r && (u.length = r);
  var m = s || Nd(e), g = lv() && (e.f & 512) !== 0, v = e.edges;
  if (s && v !== null) {
    if (xt !== null) {
      e.edges = v = v.slice();
      for (d of xt) Xi.call(v, d) || (v.push(d), g && (d.reactions ??= []).push(e));
    }
  } else if (!m && v === a) {
    if (v !== null) for (f = c; f < v.length; f++) no(e, v[f]);
    if (g && xt !== null) for (d of xt) (d.reactions ??= []).push(e);
    e.edges = o;
  } else {
    var y = new Set(o);
    if (m) for (var S = jt; S !== null; S = S.next) for (d of S.records?.get(e)?.deps ?? []) y.add(d);
    var _ = m ? Array.from(y) : o;
    for (d of v ?? []) y.delete(d) || no(e, d);
    if (g) for (d of y) (d.reactions ??= []).push(e);
    e.edges = _;
  }
  if (s) {
    var I = Tt;
    (I.records ??= /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: u,
      v: n,
      e: i,
      wv: Iv(e, I, n, i),
      ac: Xt
    } : {
      deps: o,
      dv: u,
      ac: Xt
    });
  } else
    e.deps = o, e.dv = u, zr && (e.ac || Xt) && Id(e), (t & 2) !== 0 && (Od(e, n, i), Tt?.records?.delete(e));
}
function Pd(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = zr ? e.ac : null, s = i !== null && Ce !== null && Ce.is_fork && !i.signal.aborted, a = jt; a !== null; a = a.next) a !== Tt && !a.records?.has(e) && (i === null || s || Cc(Ce, a)) && (n ??= {
      deps: e.deps,
      dv: r.slice(),
      v: e.v,
      wv: e.wv,
      e: (t & mn) !== 0
    }, (a.records ??= /* @__PURE__ */ new Map()).set(e, n));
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
function Md(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | mn : r.f & ~mn) & ~Fn, pa(r);
  }
  zr && jn(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function Nd(e) {
  for (var t = jt; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Tv(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || Nd(e))) {
    for (var n of t) (r === null || !Xi.call(r, n)) && no(e, n);
    e.edges = r;
  }
}
function zd(e, t) {
  var r = e.reactions ??= [];
  Xi.call(r, t) || r.push(t);
}
function no(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = $p.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (xt === null || !Xi.call(xt, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, Nn?.delete(s)), s.v !== zt && pa(s), zr && Dc(s)) {
      Oo(), Ot(s, _r), s.dv = null;
      for (var a = jt; a !== null; a = a.next) a.records?.delete(s);
      Nn?.delete(s);
    }
    Sm(s), Lc(s);
  }
}
function Lc(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) no(e, t[r]);
}
function la(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    Ot(e, 0);
    var r = De;
    De = e;
    var n = null;
    if (0)
      var i, s;
    try {
      if ((t & 16777232) !== 0 ? pv(e) : Oc(e), md(e), (e.f & 16384) !== 0) return;
      var a = Td(e);
      if (e.teardown = typeof a == "function" ? a : null, (t & 96) === 0 && (e.wv = aa), 0)
        for (var o of e.edges) ;
    } finally {
      De = r;
    }
  }
}
async function Yt() {
  await Promise.resolve(), yc();
}
function l(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  vv?.add(e);
  var i = null, s = !1;
  if (He !== null && !Kr && !(De !== null && (De.f & 16384) !== 0) && (Jr === null || !Jr.has(e))) {
    n = r && (e.f & 512) === 0 && (He.f & 512) !== 0;
    var a = He.deps;
    if ((He.f & 2097152) !== 0)
      e.rv < wr && (wr !== 1 && Sd.push(e.rv), e.rv = ji++, xt !== null ? xt.push(e) : (a === null || a[e.rv - wr] !== e) && (xt = [e])), s = !0;
    else {
      i = He;
      var o = He.edges;
      (o === null || !Xi.call(o, e)) && (He.edges = o === null ? [e] : [...o, e]), zd(e, He);
    }
  }
  if (0) {
    if (!Kr && Tt === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (He === null || (He.f & 2097152) === 0) && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var c;
    if (0 && !e.trace) {
      if (c)
        var u, f;
    }
  }
  if (Rr && !xo) {
    var d = Dd(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var h;
  if (r) {
    var p = e, m = (t & 32768) === 0 && p.edges === null;
    if (n && (p.f |= 512), (t & 512) === 0 && !m) {
      var g = Dn === 0;
      g && (Dn = 1, to = _c());
      try {
        Ge === null ? Ka(p) : h = Ja(p);
      } finally {
        g && yv(), n && (td(p), Cd(p));
      }
    } else Ge === null ? Ka(p) : h = Ja(p);
    if (h !== void 0 && s) {
      var v = e.rv - wr, y = Zs ??= new Array(v + 1), S = y[v];
      S === void 0 ? y[v] = h.wv : S !== h.wv && (y[v] = -1);
    }
  } else Ge !== null && (h = Ge.get(e));
  if (i !== null && Ov(i, e, h === void 0 ? e.wv : h.wv), h !== void 0 && h !== e) {
    if (h.e) throw h.v;
    return h.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Ov(e, t, r) {
  var n = Ad(e), i = n.deps;
  n.dv !== null && (i === null || !Xi.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function Cd(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      zd(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (td(t), Cd(t));
}
function Pv(e, t, r, n, i) {
  for (var s = 0, a = Mc(), o = 0; o < t; o++) {
    var c = o < a ? e[o] : xt[o - a];
    s = Math.max(s, Ld(c));
  }
  yd = {
    v: n,
    wv: s,
    e: i,
    assigned: (r & Fn) !== 0
  };
}
function Dd(e) {
  var t = e.wv > To ? void 0 : It?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (It ?? Ya()).derived_cache ??= /* @__PURE__ */ new Map(), i = n.get(r);
  if (i !== void 0) return i;
  var s = t ?? Ge?.get(r), a = s === void 0 ? (r.f & Fn) !== 0 : s.assigned, o = s === void 0 && !a ? r.dv : null, c = r.deps ?? [], u = a || o !== null, f = o?.length ?? c.length;
  s ??= {
    v: r.v,
    wv: r.wv,
    e: (r.f & mn) !== 0,
    assigned: (r.f & Fn) !== 0
  };
  for (var d = 0; u && d < f; d++) {
    var h = Ld(c[d]);
    u = o === null ? h <= s.wv : h === o[d];
  }
  return u ? i = s : (So(r), i = yd, s.wv < i.wv && !s.e && !i.e && r.equals.call(s, i.v) && (i.wv = s.wv)), n.set(r, i), i;
}
function Ld(e) {
  return (Dd(e) ?? Ge?.get(e) ?? e).wv;
}
function xi(e) {
  var t = Kr;
  try {
    return Kr = !0, e();
  } finally {
    Kr = t;
  }
}
var Mv = [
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
], dA = [
  ...Mv,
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
], Nv = ["touchstart", "touchmove"];
function zv(e) {
  return Nv.includes(e);
}
var Cv = [
  "$state",
  "$state.raw",
  "$state.deep",
  "$derived",
  "$derived.deep",
  "$derived.by"
], hA = [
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
], Cs = /* @__PURE__ */ Symbol("events"), Ba = /* @__PURE__ */ Symbol("propagation stopped at"), Rd = /* @__PURE__ */ new Set(), Fl = /* @__PURE__ */ new Set();
function qs(e) {
  if (!Me) return;
  Ui(e, "onload"), Ui(e, "onerror");
  const t = e.__e;
  t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
    e.isConnected && ev(e, t);
  }));
}
function Dv(e, t, r, n = {}) {
  var i = ie != null;
  function s(...a) {
    if (i) return eo(() => r?.apply(this, a));
    var o = a[0];
    if (n.capture || $l.call(t, o), n.capture || o[Ba] !== t) return eo(() => r?.call(this, o));
  }
  return hd(t, e, s, n), s;
}
function qt(e, t, r, n, i) {
  var s = {
    capture: n,
    passive: i
  }, a = Dv(e, t, r, s);
  ie == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Ic(() => {
    Qm(t, e, a, s);
  });
}
function C(e, t, r) {
  (t[Cs] ??= {})[e] = r;
}
function Lt(e) {
  for (var t = 0; t < e.length; t++) Rd.add(e[t]);
  for (var r of Fl) r(e);
}
var Oa = /* @__PURE__ */ new Map();
function Lv(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if (!t.has(s)) {
        t.add(s);
        var a = zv(s);
        for (const u of [e, document]) {
          var o = Oa.get(u);
          o === void 0 && (o = /* @__PURE__ */ new Map(), Oa.set(u, o));
          var c = o.get(s);
          c === void 0 ? (u.addEventListener(s, $l, { passive: a }), o.set(s, 1)) : o.set(s, c + 1);
        }
      }
    }
  };
  return r(_o(Rd)), Fl.add(r), () => {
    for (var n of t) for (const a of [e, document]) {
      var i = Oa.get(a), s = i.get(n);
      --s == 0 ? (a.removeEventListener(n, $l), i.delete(n), i.size === 0 && Oa.delete(a)) : i.set(n, s);
    }
    Fl.delete(r);
  };
}
var tl = null, rl = !1;
function $l(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[Ba] === t)) {
    r || delete e[Ba];
    var n = t.ownerDocument, i = e.type, s = e.composedPath?.() || [], a = s[0] || e.target;
    tl = e, rl || (rl = !0, setTimeout(() => {
      rl = !1, tl = null;
    }));
    var o = 0, c = tl === e && e[Cs];
    if (c) {
      var u = s.indexOf(c);
      if (u !== -1 && (t === document || t === window)) {
        e[Cs] = t;
        return;
      }
      var f = s.indexOf(t);
      if (f === -1) return;
      u <= f && (o = u);
    }
    if (a = s[o] || e.target, a !== t) {
      uc(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || n;
        }
      });
      var d = He, h = De;
      yr(null), Yr(null);
      try {
        for (var p, m = []; a !== null && a !== t; ) {
          try {
            var g = a[Cs]?.[i];
            g != null && (!a.disabled || e.target === a) && g.call(a, e);
          } catch (v) {
            p ? m.push(v) : p = v;
          }
          if (e.cancelBubble) {
            r || (e[Ba] = t);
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
        a = null, e[Cs] = t, delete e.currentTarget, yr(d), Yr(h);
      }
    }
  }
}
var Rv = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Fv(e) {
  return Rv?.createHTML(e) ?? e;
}
function $v(e) {
  var t = ud("template");
  return Ym(t, Fv(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Rn(e, t) {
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
      return Rn(je, null), je;
    n === void 0 && (n = $v(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ gn(n)));
    var s = Xm(n, !0);
    return r ? Rn(/* @__PURE__ */ gn(s), fd(s)) : Rn(s, s), s;
  };
}
function Tr(e = "") {
  if (!Me) {
    var t = Wm(e + "");
    return Rn(t, t), t;
  }
  var r = je;
  return Lr(r) !== 3 ? (Vn(r, r = sa()), Gt(r)) : Ao(r), Rn(r, r), r;
}
function Mr() {
  if (Me)
    return Rn(je, null), je;
  var e = wi(), t = Um(""), r = gi();
  return Nr(e, t), Nr(e, r), Rn(t, r), e;
}
function z(e, t) {
  if (Me) {
    var r = De;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = je), ha();
    return;
  }
  e !== null && Vn(e, t);
}
var Hv = yo | Qi, Nu = !1, jv = class {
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
    }, this.parent = De.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), this.#i = ma(() => {
      if (Me) {
        const i = pc(this.#r);
        ha();
        const s = !1;
        if (i.startsWith("[?")) {
          const a = JSON.parse(i.slice(2));
          this.#d(a);
        } else s ? this.#b() : this.#w();
      } else this.#v();
    }, Hv), Me && (this.#t = je);
  }
  #w() {
    var e = Me;
    try {
      this.#s = or(() => this.#a(this.#t));
    } catch (t) {
      e && Vr(!0), this.error(t);
    }
  }
  #d(e) {
    const t = this.#e.failed, { reset: r, invoke_onerror: n } = this.#m(e);
    fn(n), t && (this.#o = or(() => {
      t(this.#t, () => e, () => r);
    }));
  }
  #m(e) {
    var t = !1, r = !1;
    const n = () => {
      if (!this.#c()) {
        if (t) {
          Xp();
          return;
        }
        t = !0, r && um(), this.#o !== null && Zi(this.#o, () => {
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
            Zr(s, this.#i && this.#i.parent);
          }
      }
    };
  }
  #c() {
    return (this.#i.f & (Zf | Al)) !== 0;
  }
  #b() {
    const e = this.#e.pending;
  }
  #v() {
    try {
      this.local_pending_count = 0, this.#s = or(() => {
        this.#a(this.#t);
      });
      const r = void 0;
      var e = pn.ensure();
      if (r && !this.is_ready(e)) {
        this.is_pending = !0;
        var t = this.#l = wi();
        Pc(this.#s, t), this.#n = or(() => r(this.#t)), Am.add(this);
      }
    } catch (r) {
      this.error(r);
    }
  }
  defer_effect(e) {
    this.#f.push(e);
  }
  #p(e) {
    var t = De, r = He, n = Dt;
    Yr(this.#i), yr(this.#i), Wi(this.#i.ctx);
    var i = null;
    try {
      return pn.ensure().with_view(e);
    } finally {
      Yr(t), yr(r), Wi(n);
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
      Vn(this.#t, this.#l), this.#l = null;
    }
  }
  queue_effects(e) {
    for (const t of this.#f)
      Ot(t, _r), e.push(t);
    this.#f.length = 0;
  }
  update_effect_pending(e) {
  }
  error(e) {
    if (e === $n || !Nu || !this.#e.onerror && !this.#e.failed) throw e;
    this.#_(e);
  }
  #_(e) {
    if (!Nu) return;
    this.#s && (Vt(this.#s), this.#s = null), this.#n && (Vt(this.#n), this.#n = null), this.#o && (Vt(this.#o), this.#o = null), Me && (Gt(this.#r), vn(), Gt(Va()));
    let t = this.#e.failed;
    const r = (n) => {
      if (this.#c()) return;
      const { reset: i, invoke_onerror: s } = this.#m(n);
      s(), t && !this.#c() && (this.#o = this.#p(() => {
        try {
          return or(() => {
            var a = De;
            a.b = this, a.f |= 128, t(this.#t, () => n, () => i);
          });
        } catch (a) {
          return Zr(a, this.#i.parent), null;
        }
      }));
    };
    fn(() => {
      if (!this.#c()) {
        var n;
        try {
          n = this.transform_error(e);
        } catch (i) {
          Zr(i, this.#i && this.#i.parent);
          return;
        }
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(r, (i) => Zr(i, this.#i && this.#i.parent)) : r(n);
      }
    });
  }
}, zu = !0;
function R(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[Tl] ??= Si(e)) && (e[Tl] = r, Vm(e, `${r}`));
}
function Rc(e, t) {
  return Fd(e, t);
}
function Bv(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = Me, i = je;
  try {
    for (var s = /* @__PURE__ */ gn(r); s && (Lr(s) !== 8 || Si(s) !== "["); ) s = /* @__PURE__ */ Qr(s);
    if (!s) throw $n;
    Vr(!0), Gt(s);
    const a = Fd(e, {
      ...t,
      anchor: s
    });
    return Vr(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== $n && console.warn("Failed to hydrate: ", a), t.recover === !1 && sm(), kc(r), Vr(!1), Rc(e, t);
  } finally {
    Vr(n), Gt(i);
  }
}
function Fd(e, t) {
  var r = void 0, n = hc;
  Ga(!1);
  try {
    return Wv(e, t);
  } finally {
    Ga(n);
  }
}
function Wv(e, { target: t, anchor: r, props: n = {}, events: i, context: s, intro: a = !0, transformError: o, renderer: c }) {
  var u = void 0, f = fv(() => {
    var d = r ?? Nr(t, gi());
    new jv(d, { pending: () => {
    } }, (p) => {
      ht({});
      var m = Dt;
      if (s && (m.c = s), i && (n.$$events = i), Me && Rn(p, null), zu = a, u = e(p, n) || gc(), zu = !0, Me && (De.nodes.end = je, je === null || Lr(je) !== 8 || Si(je) !== "]"))
        throw ko(), $n;
      pt();
    }, o);
    var h = c ? null : Lv(t);
    return () => {
      if (h?.(), d !== r) {
        var p = dd(d);
        p && Gm(p, d);
      }
    };
  });
  return Hl.set(u, f), u;
}
var Hl = /* @__PURE__ */ new WeakMap();
function $d(e, t) {
  const r = Hl.get(e);
  return r ? (Hl.delete(e), r(t)) : Promise.resolve();
}
var Hd = class {
  anchor;
  #t = /* @__PURE__ */ new Map();
  #r = /* @__PURE__ */ new Map();
  #e = /* @__PURE__ */ new Map();
  #a = /* @__PURE__ */ new Set();
  #i = !0;
  #s = null;
  #n = null;
  constructor(e, t = !0) {
    this.anchor = e, this.#i = t, this.#s = ie;
  }
  #o(e, t) {
    if (this.#t.has(t)) {
      if (e && t.is_skipped(e)) {
        Ot(e, _r), this.#l(t);
        return;
      }
      var r = null, n = this.#t.get(t), i = this.#r.get(n);
      if (i)
        Cn(i), this.#a.delete(n);
      else {
        var s = this.#e.get(n);
        s && (this.#r.set(n, s.effect), this.#e.delete(n), Ac(fd(s.fragment)), Vn(this.anchor, s.fragment), i = s.effect, i.f &= ~hn, Cn(i));
      }
      this.#l(t);
      for (const [a, o] of this.#r) {
        if (a === n || this.#a.has(a)) continue;
        const c = () => {
          if (Array.from(this.#t.values()).includes(a)) {
            var u = wi();
            Pc(o, u), o.f |= hn, Cn(o), Nr(u, gi()), this.#e.set(a, {
              effect: o,
              fragment: u
            });
          } else Vt(o);
          this.#a.delete(a), this.#r.delete(a);
        };
        this.#i || !i ? (this.#a.add(a), Zi(o, c, !1)) : c();
      }
    }
  }
  #l = (e) => {
    for (const r of this.#t.keys()) (r === e || !r.linked) && this.#t.delete(r);
    const t = Array.from(this.#t.values());
    for (const [r, n] of this.#e) t.includes(r) || (Vt(n.effect), this.#e.delete(r));
  };
  ensure(e, t) {
    var r = Ce, n = cd();
    if (t && !this.#r.has(e) && !this.#e.has(e))
      if (n) {
        var i = wi(), s = gi();
        Nr(i, s);
        var a = or(() => t(s));
        a.f |= hn, r.unskip_new_effect(a), this.#e.set(e, {
          effect: a,
          fragment: i
        });
      } else this.#r.set(e, or(() => t(this.anchor)));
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
function ae(e, t, r = !1) {
  var n;
  Me && (n = je, ha());
  var i = new Hd(e);
  function s(a, o) {
    if (Me) {
      var c = pc(n);
      if (a !== parseInt(c.substring(1))) {
        var u = Va();
        Gt(u), i.anchor = u, Vr(!1), i.ensure(a, o), Vr(!0);
        return;
      }
    }
    i.ensure(a, o);
  }
  ma(() => {
    var a = !1;
    t((o, c = 0) => {
      a = !0, s(c, o);
    }), a || s(-1, null);
  }, r ? yo : 0);
}
var Uv = /* @__PURE__ */ Symbol("NaN");
function Zv(e, t, r) {
  Me && ha();
  var n = new Hd(e), i = !es();
  ma(() => {
    var s = t();
    s !== s && (s = Uv), i && s !== null && typeof s == "object" && (s = {}), n.ensure(s, r);
  });
}
function Zt(e) {
  return typeof e == "object" ? qv(e) : e ?? "";
}
var io = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function qv(e) {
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
      } else if (da(a)) for (var c = 0; c < a.length; c++) s(a[c]);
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
function Gv(e, t) {
  for (var r = 0; (r = e.indexOf(t, r)) >= 0; ) {
    var n = r + t.length;
    if ((r === 0 || io.test(e[r - 1])) && (n === e.length || io.test(e[n]))) {
      if (n === e.length) return e.substring(0, r - 1);
      e = e.substring(0, r) + e.substring(n + 1);
    } else r = n;
  }
  return e;
}
function Vv(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r)
    for (var i of Object.keys(r)) r[i] ? n = n ? n + " " + i : i : n.length && (n = Gv(n, i));
  return n === "" ? null : n;
}
function Cu(e, t = !1) {
  var r = t ? " !important;" : ";", n = "";
  for (var i of Object.keys(e)) {
    var s = e[i];
    s != null && s !== "" && (n += " " + i + ": " + s + r);
  }
  return n;
}
function nl(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Kv(e, t) {
  if (t) {
    var r = "", n, i;
    if (Array.isArray(t) ? (n = t[0], i = t[1]) : n = t, e) {
      e = String(e).trim();
      var s = !1, a = 0, o = [];
      n && o.push(...Object.keys(n).map(nl)), i && o.push(...Object.keys(i).map(nl));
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
        } else h === '"' || h === "'" ? s = h : h === "(" ? a++ : h === ")" ? a-- : a === 0 && (h === ":" && f === null ? f = nl((u + e.slice(c, d)).trim()) : (h === ";" || d === m) && (f !== null && !o.includes(f) && (u += e.slice(c, d), r += " " + u.trim() + ";"), c = d + 1, u = "", f = null));
      }
    }
    return n && (r += Cu(n)), i && (r += Cu(i, !0)), r = r.trim(), r === "" ? null : r;
  }
  return e == null ? null : String(e);
}
function qi(e, t) {
  return t;
}
function Jv(e, t, r) {
  for (var n = [], i = t.length, s, a = 0; a < i; a++) {
    let f = t[a];
    Zi(f, () => {
      if (s) {
        if (s.pending.delete(f), s.done.add(f), s.pending.size === 0) {
          var d = e.outrogroups;
          jl(e, _o(s.done)), d.delete(s), d.size === 0 && (e.outrogroups = null);
        }
      } else n.push(f);
    }, !1);
  }
  if (n.length === i) {
    var o = r !== null && e.pending.size === 0;
    if (o) {
      var c = r, u = dd(c);
      kc(u), Nr(u, c), e.items.clear();
    }
    jl(e, t, !o);
  } else {
    s = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const f of n) s.pending.delete(f);
    (e.outrogroups ??= /* @__PURE__ */ new Set()).add(s);
  }
}
function jd(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values()) for (const n of r) t.add(e.items.get(n).e);
  return t;
}
function jl(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? jd(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (n?.has(s)) {
      s.f |= hn;
      const a = wi();
      Pc(s, a), Cn(s), s !== e.effect.last && (Ir(e, s.prev, s.next), Ir(e, e.effect.last, s), Ir(e, s, null));
    } else Vt(t[i], r);
  }
}
function Yv(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var Du = /* @__PURE__ */ new WeakMap(), Lu = {};
function Ru() {
  var e = Du.get(ie ?? Lu);
  if (e) return e;
  var t = gi();
  if (ie) {
    var r = wi();
    Nr(r, t);
  }
  return Du.set(ie ?? Lu, t), t;
}
function qe(e, t, r, n, i, s = null) {
  var a = e, o = /* @__PURE__ */ new Map(), c = (t & 4) !== 0, u = ie;
  if (c) {
    var f = e;
    a = Me ? Gt(/* @__PURE__ */ gn(f)) : Nr(f, gi());
  }
  Me && ha();
  var d = null, h = /* @__PURE__ */ wc(() => {
    var _ = r();
    return da(_) ? _ : _ == null ? [] : _o(_);
  }), p = /* @__PURE__ */ new Map(), m = 0;
  function g(_) {
    if ((S.effect.f & 16384) === 0) {
      var I = null;
      if (S.pending.delete(_), m !== 1) {
        var x = l(h);
        S.fallback = d, Xv(S, x, a, t, n), d !== null && (x.length === 0 ? (d.f & 268435456) === 0 ? Cn(d) : (d.f ^= hn, Ds(d, null, a)) : Zi(d, () => {
          d = null;
        })), y();
      }
    }
  }
  function v(_) {
    S.pending.delete(_), (S.effect.f & 16384) === 0 && y();
  }
  function y() {
    for (var _, I = S.effect.last; I !== null; ) {
      var x = I.prev;
      if ((I.f & 32) !== 0 && I !== d) {
        if ((I.f & 268435456) === 0) break;
        _ ??= jd(S), !_.has(I) && !Yv(S, I) && Vt(I);
      }
      I = x;
    }
  }
  var S = {
    effect: ma(() => {
      var _ = ++m === 1, I = l(h), x = I.length;
      let O = !1;
      Me && pc(a) === "[!" != (x === 0) && (a = Va(), Gt(a), Vr(!1), O = !0);
      for (var T = /* @__PURE__ */ new Set(), H = Ce, D = cd() || !1, j = 0; j < x; j += 1) {
        Me && Lr(je) === 8 && Si(je) === "]" && (a = je, O = !0, Vr(!1));
        var G = I[j], he = n(G, j);
        if (0)
          var le;
        var Z = _ ? null : o.get(he);
        Z ? (Z.v && ia(Z.v, G), Z.i && ia(Z.i, j), D && H.unskip_effect(Z.e)) : (Z = Qv(o, _ ? a : Ru(), G, he, j, i, t, r), _ || (Z.e.f |= hn), D && H.unskip_new_effect(Z.e), o.set(he, Z)), T.add(he);
      }
      if (x === 0 && s && !d && (_ ? d = or(() => s(a)) : (d = or(() => s(Ru())), d.f |= hn, D && H.unskip_new_effect(d))), D && d !== null && (x === 0 ? H.unskip_effect(d) : H.skip_effect(d)), x > T.size && em({
        a: "",
        b: "",
        value: ""
      }), Me && x > 0 && Gt(Va()), !_ || D) {
        if (p.set(H, T), D) {
          if (o.size !== T.size)
            for (const [re, Ae] of o) T.has(re) || H.skip_effect(Ae.e);
          H.oncommit(g), H.ondiscard(v);
        } else if (g(H), H !== null && H.has_skipped_branches) {
          for (const re of T) {
            var oe = o.get(re);
            oe !== void 0 && H.unskip_effect(oe.e);
          }
          x === 0 && d !== null && H.unskip_effect(d);
        }
      }
      O && Vr(!0), l(h);
    }),
    flags: t,
    items: o,
    pending: p,
    outrogroups: null,
    fallback: d
  };
  Me && (a = je);
}
function Ps(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function Xv(e, t, r, n, i) {
  var s = (n & 8) !== 0, a = t.length, o = e.items, c = Ps(e.effect.first), u, f = null, d, h = [], p = [], m, g, v, y;
  if (s) for (y = 0; y < a; y += 1)
    m = t[y], g = i(m, y), v = o.get(g).e, (v.f & 268435456) === 0 && (v.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(v));
  for (y = 0; y < a; y += 1) {
    if (m = t[y], g = i(m, y), v = o.get(g).e, e.outrogroups !== null) for (const G of e.outrogroups)
      G.pending.delete(v), G.done.delete(v);
    if ((v.f & 8192) !== 0 && (Cn(v), s && (v.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(v))), (v.f & 268435456) !== 0)
      if (v.f ^= hn, s && v.nodes?.a?.unfix(), v === c)
        Ds(v, null, r), Cn(v);
      else {
        var S = f ? f.next : c;
        v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), Ir(e, f, v), Ir(e, v, S), Ds(v, S, r), Cn(v), f = v, h = [], p = [], c = Ps(f.next);
        continue;
      }
    if (v !== c) {
      if (u !== void 0 && u.has(v)) {
        if (h.length < p.length) {
          var _ = p[0], I;
          f = _.prev;
          var x = h[0], O = h[h.length - 1];
          for (I = 0; I < h.length; I += 1) Ds(h[I], _, r);
          for (I = 0; I < p.length; I += 1) u.delete(p[I]);
          Ir(e, x.prev, O.next), Ir(e, f, x), Ir(e, O, _), c = _, f = O, y -= 1, h = [], p = [];
        } else
          u.delete(v), Ds(v, c, r), Ir(e, v.prev, v.next), Ir(e, v, f === null ? e.effect.first : f.next), Ir(e, f, v), f = v;
        continue;
      }
      for (h = [], p = []; c !== null && c !== v; )
        (u ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = Ps(c.next);
      if (c === null) continue;
    }
    (v.f & 268435456) === 0 && h.push(v), f = v, c = Ps(v.next);
  }
  if (e.outrogroups !== null) {
    for (const G of e.outrogroups) G.pending.size === 0 && (jl(e, _o(G.done)), e.outrogroups?.delete(G));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var T = [];
    if (u !== void 0)
      for (v of u) (v.f & 8192) === 0 && T.push(v);
    for (; c !== null; )
      (c.f & 268443648) === 0 && c !== e.fallback && T.push(c), c = Ps(c.next);
    var H = T.length;
    if (H > 0) {
      var D = (n & 4) !== 0 && a === 0 ? r : null;
      if (s) {
        for (y = 0; y < H; y += 1) {
          var j = T[y].nodes?.a;
          j?.measure(), j?.capture_size();
        }
        for (y = 0; y < H; y += 1) T[y].nodes?.a?.set_position();
        for (y = 0; y < H; y += 1) T[y].nodes?.a?.set_transform();
      }
      Jv(e, T, D);
    }
  }
  s && fn(() => {
    if (d !== void 0)
      for (v of d) v.nodes?.a?.apply();
  });
}
function Qv(e, t, r, n, i, s, a, o) {
  var c = (a & 1) !== 0 ? (a & 16) === 0 ? /* @__PURE__ */ sd(r, !1, !1) : na(r) : null, u = (a & 2) !== 0 ? na(i) : null;
  return {
    v: c,
    i: u,
    e: or(() => (s(t, c ?? r, u ?? i, o), () => {
      e.delete(n);
    }))
  };
}
function Ds(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, s = t && (t.f & 268435456) === 0 ? t.nodes.start : r; n !== null; ) {
      var a = /* @__PURE__ */ Qr(n);
      if (Vn(s, n), n === i) return;
      n = a;
    }
}
function Ir(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Ue(e, t, r, n, i, s) {
  var a = e[El];
  if (Me || a !== r || a === void 0) {
    var o = Vv(r, n, s);
    (!Me || o !== Eo(e, "class")) && (o == null ? Ui(e, "class") : t ? e.className = o : Sc(e, "class", o)), e[El] = r;
  } else if (s && i !== s) for (var c in s) {
    var u = !!s[c];
    (i == null || u !== !!i[c]) && iv(e, c, u);
  }
  return s;
}
function il(e, t = {}, r, n) {
  for (var i in r) {
    var s = r[i];
    t[i] !== s && (r[i] == null ? rv(e, i) : tv(e, i, s, n));
  }
}
function Bn(e, t, r, n) {
  var i = e[Il];
  if (Me || i !== t) {
    var s = Kv(t, n);
    (!Me || s !== Eo(e, "style")) && (s == null ? Ui(e, "style") : nv(e, s)), e[Il] = t;
  } else n && (Array.isArray(n) ? (il(e, r?.[0], n[0]), il(e, r?.[1], n[1], "important")) : il(e, r, n));
  return n;
}
function eg(e, t) {
  if (ie) {
    Ec(ie, e, "selected", t);
    return;
  }
  t ? Ll(e, "selected") || Sc(e, "selected", "") : Ui(e, "selected");
}
function tg(e, t) {
  var r = e.__defaultValue, n = e.multiple, i = n ? r ?? [] : null;
  if (!(n && !da(i))) {
    var s = e.selectedIndex, a = t && n ? new Set(e.selectedOptions) : null;
    for (var o of e.options) {
      var c = Bl(o);
      eg(o, n ? _d(i, c) : ad(c, r));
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
    if (!da(t)) return Yp();
    for (var n of e.options) n.selected = _d(t, Bl(n));
    return;
  }
  for (n of e.options) {
    var i = Bl(n);
    if (ad(i, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Ms(e) {
  var t = new MutationObserver((r) => {
    r.every(rg) || ("__defaultValue" in e && tg(e, !1), "__value" in e && Ri(e, e.__value));
  });
  t.observe(e, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["value"]
  }), Ic(() => {
    t.disconnect();
  });
}
function Bl(e) {
  return "__value" in e ? e.__value : e.value;
}
function rg(e) {
  if (e.target.closest("selectedcontent") !== null) return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((r) => r.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
var ng = /* @__PURE__ */ Symbol("is custom element"), ig = /* @__PURE__ */ Symbol("is html"), sg = Vp ? "link" : "LINK";
function Ke(e) {
  if (Me) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, Ll(e, "value")) {
          var n = e.value;
          X(e, "value", null), e.value = n;
        }
        if (Ll(e, "checked")) {
          var i = e.checked;
          X(e, "checked", null), e.checked = i;
        }
      }
    };
    e[Hs] = r, fn(r), bd();
  }
}
function Ls(e, t) {
  var r = Fc(e);
  r.value === (r.value = t ?? void 0) || ie == null && typeof t == "string" && e.value === t || Km(e, t);
}
function mr(e, t) {
  var r = Fc(e);
  r.checked !== (r.checked = t ?? void 0) && Jm(e, t);
}
function X(e, t, r, n) {
  var i = Fc(e);
  if (Me && (i[t] = Eo(e, t), t === "src" || t === "srcset" || t === "href" && xc(e) === sg)) {
    n || void 0;
    return;
  }
  var s = i[t];
  s !== (i[t] = r) && (r == null ? Ui(e, t) : typeof r != "string" && og(e).has(t) ? e[t] = r : Me && (typeof r == "number" || typeof r == "boolean") && s === String(r) || Sc(e, t, r));
}
function Fc(e) {
  return e[Kf] ??= {
    [ng]: xc(e).includes("-"),
    [ig]: ie == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var Fu = /* @__PURE__ */ new Map(), ag = /* @__PURE__ */ new Set();
function og(e) {
  if (ie) return ag;
  var t = Eo(e, "is"), r = t || xc(e), n = Fu.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && Fu.set(r, n);
  for (var i, s = e, a = Element.prototype; a !== s; ) {
    i = Hp(s);
    for (var o in i) i[o].set && o !== "innerHTML" && o !== "textContent" && o !== "innerText" && n.add(o);
    s = Wf(s);
  }
  return n;
}
function Qt(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  wv(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = sl(e) ? al(s) : s, r(s), Ce !== null && n.add(Ce), await Yt(), s !== (s = t())) {
      var a = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = s ?? "", o !== null) {
        var u = e.value.length;
        a === o && o === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = a, e.selectionEnd = Math.min(o, u));
      }
    }
  }), (Me && e.defaultValue !== e.value || xi(t) == null && e.value) && (r(sl(e) ? al(e.value) : e.value), Ce !== null && n.add(Ce)), Tc(() => {
    var i = t();
    e === document.activeElement && n.has(Tt) || sl(e) && i === al(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function sl(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function al(e) {
  return e === "" ? null : +e;
}
function ol(e, t) {
  return e === t || e?.[di] === t;
}
function nt(e = gc(), t, r, n) {
  var i = Dt.r, s = De;
  return dv(() => {
    var a, o;
    return Tc(() => {
      a = o, o = n?.() || [], xi(() => {
        ol(r(...o), e) || (t(e, ...o), a && ol(r(...a), e) && t(null, ...a));
      });
    }), () => {
      let c = s;
      for (; c !== i && c.parent !== null && c.parent.f & 33554432; ) c = c.parent;
      const u = () => {
        o && ol(r(...o), e) && t(null, ...o);
      }, f = c.teardown;
      c.teardown = () => {
        u(), f?.();
      };
    };
  }), e;
}
var Pa = !1;
function lg(e) {
  var t = Pa;
  try {
    return Pa = !1, [e(), Pa];
  } finally {
    Pa = t;
  }
}
function bn(e, t, r, n) {
  var i = !0, s = (r & 8) !== 0, a = (r & 16) !== 0, o = n, c = !0, u = void 0, f = () => a && i ? (u ??= /* @__PURE__ */ ra(n), l(u)) : (c && (c = !1, o = a ? xi(n) : n), o);
  let d;
  if (s) {
    var h = di in e || Vf in e;
    d = Wr(e, t)?.set ?? (h && t in e ? (_) => e[t] = _ : void 0);
  }
  var p, m = !1;
  s ? [p, m] = lg(() => e[t]) : p = e[t], p === void 0 && n !== void 0 && (p = f(), d && (i && am({ key: t }), d(p)));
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
  var y = ((r & 1) !== 0 ? ra : wc)(g);
  s && l(y);
  var S = De;
  return (function(_, I) {
    if (arguments.length > 0) {
      const x = I ? l(y) : i && s ? $e(_) : _;
      return b(y, x), o !== void 0 && (o = x), _;
    }
    return (S.f & 16384) !== 0 ? y.v : l(y);
  });
}
function cg(e) {
  return new ug(e);
}
var ug = class {
  #t;
  #r;
  constructor(e) {
    var t = /* @__PURE__ */ new Map(), r = (s, a) => {
      var o = /* @__PURE__ */ sd(a, !1, !1);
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
        return a === Vf ? !0 : (l(t.get(a) ?? r(a, Reflect.get(s, a))), Reflect.has(s, a));
      },
      set(s, a, o) {
        return b(t.get(a) ?? r(a, o), o), Reflect.set(s, a, o);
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
    this.#r = e.hydrate ? Bv(e.component, i) : Rc(e.component, i), (!e?.props?.$$host || e.sync === !1) && yc(), this.#t = n.$$events;
    for (const s of Object.keys(this.#r))
      s === "$set" || s === "$destroy" || s === "$on" || uc(this, s, {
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
      $d(this.#r);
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
}, fg;
typeof HTMLElement == "function" && (fg = class extends HTMLElement {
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
          const s = ud("slot");
          n !== "default" && (s.name = n), z(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = dg(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = ll(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = cg({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = uv(() => {
        Tc(() => {
          this.$$r = !0;
          for (const n of vu(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const i = ll(n, this.$$d[n], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = ll(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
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
function ll(e, t, r, n) {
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
function dg(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
function er(e) {
  Dt === null && mc({ name: "onMount" }), Bt(() => {
    const t = xi(e);
    if (typeof t == "function") return t;
  });
}
function Ai(e) {
  Dt === null && mc({ name: "onDestroy" }), er(() => () => xi(e));
}
Bm();
typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
var hg = /* @__PURE__ */ Symbol("hummingos-desktop-controller");
function pg(e) {
  mm(hg, e);
}
var cl = "accounts";
function mg() {
  const e = globalThis.crypto;
  return e?.randomUUID ? "acc-" + e.randomUUID() : "acc-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}
function Rs(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 40);
}
function Bd(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 80) || void 0;
}
function vg() {
  const e = /* @__PURE__ */ new Uint8Array(16);
  try {
    globalThis.crypto?.getRandomValues?.(e);
  } catch {
  }
  for (let t = 0; t < e.length; t += 1) e[t] || (e[t] = Math.floor(Math.random() * 256));
  return Array.from(e).map((t) => t.toString(16).padStart(2, "0")).join("");
}
function $u(e, t) {
  const r = t + ":" + e;
  let n = 3735928559 ^ r.length, i = 1103547991 ^ r.length;
  for (let s = 0; s < r.length; s += 1) {
    const a = r.charCodeAt(s);
    n = Math.imul(n ^ a, 2654435761), i = Math.imul(i ^ a, 1597334677);
  }
  return n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(i ^ i >>> 13, 3266489909), i = Math.imul(i ^ i >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909), (i >>> 0).toString(16).padStart(8, "0") + (n >>> 0).toString(16).padStart(8, "0");
}
function gg(e) {
  if (!e || typeof e != "object") return null;
  const t = e, r = Rs(String(t.name || ""));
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
    passwordHint: Bd(t.passwordHint)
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
      const e = await this.storage.storeGetAll(cl);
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
    const t = Rs(e).toLowerCase();
    return t && this.accounts.find((r) => r.name.toLowerCase() === t) || null;
  }
  hasPassword(e) {
    return !!(e?.passwordHash && e?.passwordSalt);
  }
  verifyPassword(e, t) {
    return !e?.passwordHash || !e.passwordSalt ? !1 : $u(String(t || ""), e.passwordSalt) === e.passwordHash;
  }
  async persist(e) {
    if (!this.storage?.storePut) throw new Error("Account storage is not available.");
    await this.storage.storePut(cl, e);
    const t = this.accounts.findIndex((r) => r.id === e.id);
    return t >= 0 ? this.accounts[t] = e : this.accounts.push(e), e;
  }
  async create(e) {
    const t = Rs(e);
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
    const t = Rs(e);
    if (!t) throw new Error("Enter a user name first.");
    return this.findByName(t) || this.create(t);
  }
  async rename(e, t) {
    const r = this.get(e), n = Rs(t);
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
    const i = vg();
    return this.persist({
      ...n,
      passwordSalt: i,
      passwordHash: $u(String(t || ""), i),
      passwordHint: Bd(r),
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
    this.storage?.storeDelete && await this.storage.storeDelete(cl, e), this.accounts = this.accounts.filter((t) => t.id !== e);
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
function ul(e, t, r) {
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
    let f = await ul(s, "image/webp", 0.86), d = "image/webp";
    if (f || (a.globalCompositeOperation = "destination-over", a.fillStyle = "#ffffff", a.fillRect(0, 0, r, r), f = await ul(s, "image/jpeg", 0.86), d = "image/jpeg"), !f) throw new Error("The picture could not be saved.");
    if (f.size > 524288 && (f = await ul(s, d === "image/webp" ? "image/webp" : "image/jpeg", 0.65), !f))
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
function Gs(e) {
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
function Wd(e) {
  return e instanceof Error ? e.message : String(e);
}
function Wl(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, n]) => t.indexOf(+r) === -1).map(([r, n]) => n);
}
function Hu(e, t = "|") {
  return e.map((r) => Kd(r)).join(t);
}
function Ul(e, t) {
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
function $c(e) {
  return new Sg(e);
}
function xg(e) {
  return e == null;
}
function Hc(e) {
  const t = e.startsWith("^") ? 1 : 0, r = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, r);
}
function Ag(e, t) {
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
function Ud(e) {
  const t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function wn(e) {
  return Ud(e._zod.def) ?? e._zod.def.shape;
}
function Zd(e, t, r) {
  Object.defineProperty(e, t, {
    get() {
      const n = r();
      return Kn(this, t, n), n;
    },
    enumerable: !0,
    configurable: !0
  });
}
function qd(e, t, r) {
  t in e ? Kn(e, t, r) : e[t] = r;
}
function bi(e, t, r, n) {
  const i = wn(t);
  for (const s of r) {
    const a = Object.getOwnPropertyDescriptor(i, s);
    a.enumerable && (a.get ? Zd(e, s, () => {
      const o = t._zod.def.shape[s];
      return n ? n(o, s) : o;
    }) : qd(e, s, n ? n(a.value, s) : a.value));
  }
}
function Eg(e, t) {
  for (const r of Reflect.ownKeys(t)) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.enumerable && (n.get ? Zd(e, r, () => t[r]) : qd(e, r, n.value));
  }
}
function lr(...e) {
  const t = {};
  for (const r of e) {
    const n = Object.getOwnPropertyDescriptors(r);
    Object.assign(t, n);
  }
  return Object.defineProperties({}, t);
}
function Ig(e) {
  return JSON.stringify(e);
}
function Tg(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var Gd = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function so(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
var Og = /* @__PURE__ */ $c(() => {
  if (Cr.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
  try {
    return new Function(""), !0;
  } catch {
    return !1;
  }
});
function Gi(e) {
  if (so(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  const r = t.prototype;
  return !(so(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
function Vd(e) {
  return Gi(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var Pg = /* @__PURE__ */ new Set([
  "string",
  "number",
  "symbol"
]);
function Vi(e) {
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
function Kd(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function Mg(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var Jd = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, Ng = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function zg(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const i = {};
  return bi(i, e, No(e, t)), Jn(e, lr(r, {
    shape: i,
    checks: []
  }));
}
function No(e, t) {
  const r = wn(e), n = [];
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
  return bi(s, e, Reflect.ownKeys(wn(e)).filter((a) => !i.has(a))), Jn(e, lr(r, {
    shape: s,
    checks: []
  }));
}
function Dg(e, t) {
  if (!Gi(t)) throw new Error("Invalid input to extend: expected a plain object");
  const r = e._zod.def.checks;
  if (r && r.length > 0) {
    const n = wn(e);
    for (const i of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, i) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return Jn(e, lr(e._zod.def, { shape: Yd(e, t) }));
}
function Yd(e, t) {
  const r = {};
  return bi(r, e, Reflect.ownKeys(wn(e))), Eg(r, t), r;
}
function Lg(e, t) {
  if (!Gi(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
  return Jn(e, lr(e._zod.def, { shape: Yd(e, t) }));
}
function Rg(e, t) {
  if (!t?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const r = {};
  return bi(r, e, Reflect.ownKeys(wn(e))), bi(r, t, Reflect.ownKeys(wn(t))), Jn(e, lr(e._zod.def, {
    shape: r,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  }));
}
function ju(e, t, r, n = "partial") {
  const i = t._zod.def.checks;
  if (i && i.length > 0) throw new Error(`.${n}() cannot be used on object schemas containing refinements`);
  const s = r ? new Set(No(t, r)) : void 0, a = {};
  return bi(a, t, Reflect.ownKeys(wn(t)), e && ((o, c) => s && !s.has(c) ? o : new e({
    type: "optional",
    innerType: o
  }))), Jn(t, lr(t._zod.def, {
    shape: a,
    checks: []
  }));
}
function Fg(e, t, r) {
  const n = r ? new Set(No(t, r)) : void 0, i = {};
  return bi(i, t, Reflect.ownKeys(wn(t)), (s, a) => n && !n.has(a) ? s : new e({
    type: "nonoptional",
    innerType: s
  })), Jn(t, lr(t._zod.def, { shape: i }));
}
function dn(e, t = 0) {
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
function Ns(e) {
  return typeof e == "string" ? e : e?.message;
}
function Bu(e) {
  const t = [];
  for (const r of e ?? []) {
    const n = r._zod.def;
    if (!/_(length|size)$|_equals$/.test(n.check)) break;
    const i = n.maximum ?? n.length ?? n.size;
    i >= 0 && t.push([i, r]);
  }
  return t;
}
function Zl(e, t, r) {
  var n;
  for (let i = t; i < e.length; i++) (n = e[i]).schema ?? (n.schema = r);
}
function Wn(e, t, r) {
  var n;
  const i = e.inst?._zod?.traits;
  i?.has("$ZodType") && (i.has("$ZodCheck") ? (n = e).schema ?? (n.schema = e.inst) : e.schema = e.inst);
  const s = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, a = e.message ? e.message : Ns(e.inst?._zod.def?.error?.(e)) ?? Ns(s?.(e)) ?? Ns(t?.error?.(e)) ?? Ns(r.customError?.(e)) ?? Ns(r.localeError?.(e)) ?? "Invalid input", o = {};
  for (const c of Object.keys(e))
    c === "inst" || c === "schema" || c === "continue" || c === "input" || c === "__proto__" || (o[c] = e[c]);
  return o.path ?? (o.path = []), o.message = a, t?.reportInput && (o.input = e.input), o;
}
var Hg = /[\uD800-\uDBFF]/;
function jc(e) {
  const t = e.length;
  if (!Hg.test(e)) return t;
  let r = t;
  for (let n = 0; n < t - 1; n++) (e.charCodeAt(n) & 64512) === 55296 && (e.charCodeAt(n + 1) & 64512) === 56320 && (r--, n++);
  return r;
}
function Bc(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function jg(e) {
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
function ca(...e) {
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
function Un(e, t, r, n = !0) {
  return Object.defineProperty(e, t, {
    configurable: !0,
    writable: !0,
    enumerable: n,
    value: r
  }), r;
}
function Xd(e, t, r) {
  return Un(e, t, r, !1);
}
// @__NO_SIDE_EFFECTS__
function Qd(e, t) {
  for (const r in e) {
    const n = e[r];
    Object.defineProperty(t, r, {
      configurable: !0,
      enumerable: !0,
      get() {
        return Un(this, r, n(this));
      },
      set(i) {
        Un(this, r, i);
      }
    });
  }
  return t;
}
function Wg(e, t, r) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? r : Un(this, t, r.bind(this));
    },
    set(n) {
      Un(this, t, n);
    }
  });
}
function Ug(e, t) {
  const r = Object.getPrototypeOf(e);
  return t in r ? void 0 : r;
}
var fl, On = !1, Zg = {
  configurable: !0,
  get() {
    On = !0;
  }
};
function Ye(e, t, r) {
  const n = Object.getPrototypeOf(e._zod);
  if (t in n && fl !== e._zod) {
    fl = void 0;
    return;
  }
  fl = e._zod, Object.defineProperty(n, t, {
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
var Wu, dl = {
  value: void 0,
  enumerable: !1
}, Uu = "captureStackTrace" in Error ? Error : null;
function Kg(e) {
  const t = Uu;
  if (t) {
    const r = t.stackTraceLimit;
    if (typeof r == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return Uu = null, new e();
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
function q(e, t, r, n) {
  function i(d) {
    this.def = d, this.constr = f, this.traits = /* @__PURE__ */ new Set();
  }
  i.prototype = {};
  const s = r, a = s && /* @__PURE__ */ new WeakSet();
  function o(d, h) {
    if (d._zod) {
      if (d._zod.traits.has(e)) return;
    } else {
      dl.value = new i(h);
      try {
        Object.defineProperty(d, "_zod", dl);
      } finally {
        dl.value = void 0;
      }
    }
    if (d._zod.traits.add(e), t(d, h), a) {
      const m = Object.getPrototypeOf(d), g = d._zod.constr.prototype;
      let v = m;
      for (; v && v !== g; ) v = Object.getPrototypeOf(v);
      const y = v ?? m;
      a.has(y) || (a.add(y), Bg(y, s));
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
var pi = class extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}, eh = class extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
  }
};
(Wu = globalThis).__zod_globalConfig ?? (Wu.__zod_globalConfig = {});
var Cr = globalThis.__zod_globalConfig;
function Xr(e) {
  return e && Object.assign(Cr, e), Cr;
}
function Jg() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, Ul, 2)), e.message;
}
function Yg(e) {
  this._zod.message = e;
}
var Xg = {
  get: Jg,
  set: Yg,
  enumerable: !0,
  configurable: !0
}, hl = {
  value: void 0,
  enumerable: !1
}, Zu = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), Qg = (e, t) => {
  e.name = "$ZodError", hl.value = t, Object.defineProperty(e, "issues", hl), hl.value = void 0, Object.defineProperty(e, "message", Xg);
  const r = Object.getPrototypeOf(e);
  Zu.has(r) || (Zu.add(r), Object.defineProperty(r, "toString", {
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
}, ew = /* @__PURE__ */ q("$ZodError", Qg);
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
function zo(e, t) {
  return {
    callee: t?.callee ?? e,
    Err: t?.Err
  };
}
var Wc = (e) => {
  const t = (r, n, i, s) => {
    const a = i ? {
      ...i,
      async: !1
    } : { async: !1 }, o = r._zod.run({
      value: n,
      issues: []
    }, a);
    if (o instanceof Promise) throw new pi();
    if (o.issues.length) {
      const c = new (s?.Err ?? e)(o.issues.map((u) => Wn(u, a, Xr())));
      throw Gd(c, s?.callee ?? t), c;
    }
    return o.value;
  };
  return t;
}, Uc = (e) => {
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
      const c = new (s?.Err ?? e)(o.issues.map((u) => Wn(u, a, Xr())));
      throw Gd(c, s?.callee ?? t), c;
    }
    return o.value;
  };
  return t;
}, Zc = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    async: !1
  } : { async: !1 }, s = t._zod.run({
    value: r,
    issues: []
  }, i);
  if (s instanceof Promise) throw new pi();
  return s.issues.length ? th(e, s.issues, i) : {
    success: !0,
    data: s.value
  };
};
function th(e, t, r) {
  let n;
  return {
    success: !1,
    get error() {
      return n || (n = new e(t.map((i) => Wn(i, r, Xr()))), t = void 0, r = void 0), n;
    },
    set error(i) {
      n = i, t = void 0, r = void 0;
    }
  };
}
var qc = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    async: !0
  } : { async: !0 };
  let s = t._zod.run({
    value: r,
    issues: []
  }, i);
  return s instanceof Promise && (s = await s), s.issues.length ? th(e, s.issues, i) : {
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
  }, n), s instanceof Promise) throw new pi();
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
  const t = Wc(e), r = (n, i, s, a) => {
    const o = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return t(n, i, o, zo(r, a));
  };
  return r;
}, uw = (e) => {
  const t = Wc(e), r = (n, i, s, a) => t(n, i, s, zo(r, a));
  return r;
}, fw = (e) => {
  const t = Uc(e), r = async (n, i, s, a) => {
    const o = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return await t(n, i, o, zo(r, a));
  };
  return r;
}, dw = (e) => {
  const t = Uc(e), r = async (n, i, s, a) => await t(n, i, s, zo(r, a));
  return r;
}, hw = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Zc(e)(t, r, i);
}, pw = (e) => (t, r, n) => Zc(e)(t, r, n), mw = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return qc(e)(t, r, i);
}, vw = (e) => async (t, r, n) => qc(e)(t, r, n), gw = /^[cC][0-9a-z]{6,}$/, ww = /^[0-9a-z]+$/, bw = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, _w = /^[0-9a-vA-V]{20}$/, yw = /^[A-Za-z0-9]{27}$/, kw = /^[a-zA-Z0-9_-]{21}$/;
function Sw(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var xw = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Aw = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, qu = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Ew = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Iw = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function Tw() {
  return new RegExp(Iw, "u");
}
var Ow = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Pw = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Mw = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Nw = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, zw = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Cw = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, Dw = /^https?$/, Lw = /^\+[1-9]\d{6,14}$/, rh = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function Rw(e) {
  return new RegExp(`^${e}$`);
}
var Fw = /* @__PURE__ */ Rw(rh);
function ql(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function $w(e) {
  return new RegExp(`^${ql(e)}$`);
}
function Hw(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${ql({
    precision: e.precision,
    seconds: !0
  })}(?:${t.join("|")})`, n = e.local ? `${r}|${ql({ precision: e.precision })}` : r;
  return new RegExp(`^${rh}T(?:${n})$`);
}
var jw = /^[\s\S]{0,}$/, Bw = /^-?\d+$/, Gc = /^-?\d+(?:\.\d+)?$/, Ww = /^(?:true|false)$/i, Uw = /^[^A-Z]*$/, Zw = /^[^a-z]*$/, tr = /* @__PURE__ */ q("$ZodCheck", (e, t) => {
  var r;
  e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
}), Vc = (e) => {
  const t = e.value;
  return !xg(t) && t.length !== void 0;
}, ao = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, nh = /* @__PURE__ */ q("$ZodCheckLessThan", (e, t) => {
  tr.init(e, t);
  const r = ao[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value <= t.value : n.value < t.value) || n.issues.push({
      origin: ao[typeof n.value] ?? r,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), ih = /* @__PURE__ */ q("$ZodCheckGreaterThan", (e, t) => {
  tr.init(e, t);
  const r = ao[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value >= t.value : n.value > t.value) || n.issues.push({
      origin: ao[typeof n.value] ?? r,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), qw = /* @__PURE__ */ q("$ZodCheckMultipleOf", (e, t) => {
  tr.init(e, t), e._zod.check = (r) => {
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
}), Gw = /* @__PURE__ */ q("$ZodCheckNumberFormat", (e, t) => {
  tr.init(e, t), t.format = t.format || "float64";
  const r = t.format?.includes("int"), n = r ? "int" : "number", [i, s] = Jd[t.format];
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
}), Vw = /* @__PURE__ */ q("$ZodCheckMaxLength", (e, t) => {
  var r;
  tr.init(e, t), (r = e._zod.def).when ?? (r.when = Vc), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s > t.maximum ? jc(i) : s) <= t.maximum) return;
    const a = Bc(i);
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
}), Kw = /* @__PURE__ */ q("$ZodCheckMinLength", (e, t) => {
  var r;
  tr.init(e, t), (r = e._zod.def).when ?? (r.when = Vc), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s >= t.minimum && s < t.minimum * 2 ? jc(i) : s) >= t.minimum) return;
    const a = Bc(i);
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
}), Jw = /* @__PURE__ */ q("$ZodCheckLengthEquals", (e, t) => {
  var r;
  tr.init(e, t), (r = e._zod.def).when ?? (r.when = Vc), e._zod.check = (n) => {
    const i = n.value, s = i.length, a = typeof i == "string" && s >= t.length && s <= t.length * 2 ? jc(i) : s;
    if (a === t.length) return;
    const o = Bc(i), c = a > t.length;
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
}), Co = /* @__PURE__ */ q("$ZodCheckStringFormat", (e, t) => {
  var r, n;
  tr.init(e, t), t.pattern ? (r = e._zod).check ?? (r.check = (i) => {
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
}), Yw = /* @__PURE__ */ q("$ZodCheckRegex", (e, t) => {
  Co.init(e, t), e._zod.check = (r) => {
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
}), Xw = /* @__PURE__ */ q("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = Uw), Co.init(e, t);
}), Qw = /* @__PURE__ */ q("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = Zw), Co.init(e, t);
}), eb = /* @__PURE__ */ q("$ZodCheckIncludes", (e, t) => {
  tr.init(e, t);
  const r = Vi(t.includes);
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
}), tb = /* @__PURE__ */ q("$ZodCheckStartsWith", (e, t) => {
  tr.init(e, t);
  const r = new RegExp(`^${Vi(t.prefix)}.*`);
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
}), rb = /* @__PURE__ */ q("$ZodCheckEndsWith", (e, t) => {
  tr.init(e, t);
  const r = new RegExp(`.*${Vi(t.suffix)}$`);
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
}), nb = /* @__PURE__ */ q("$ZodCheckOverwrite", (e, t) => {
  tr.init(e, t), e._zod.check = (r) => {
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
}, bt = /* @__PURE__ */ q("$ZodType", (e, t) => {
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
      let f = dn(o), d;
      for (const h of c) {
        if (h._zod.def.when) {
          if ($g(o) || !h._zod.def.when(o)) continue;
        } else if (f) continue;
        const p = o.issues.length, m = h._zod.check(o);
        if (m instanceof Promise && u?.async === !1) throw new pi();
        if (d || m instanceof Promise) d = (d ?? Promise.resolve()).then(async () => {
          await m, o.issues.length !== p && (Zl(o.issues, p, e), f || (f = dn(o, p)));
        });
        else {
          if (o.issues.length === p) continue;
          Zl(o.issues, p, e), f || (f = dn(o, p));
        }
      }
      return d ? d.then(() => o) : o;
    }, a = (o, c, u) => {
      if (dn(o))
        return o.aborted = !0, o;
      const f = s(c, i, u);
      if (f instanceof Promise) {
        if (u.async === !1) throw new pi();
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
        if (c.async === !1) throw new pi();
        return u.then((f) => s(f, i, c));
      }
      return s(u, i, c);
    };
  }
}, {
  get "~standard"() {
    return Xd(this, "~standard", ah(this));
  },
  set "~standard"(e) {
    Un(this, "~standard", e);
  }
}), sh = (e, t) => e.issues.length ? { issues: e.issues.map((r) => Wn(r, t, Xr())) } : { value: e.value };
async function ab(e, t) {
  const r = { async: !0 };
  return sh(await e._zod.run({
    value: t,
    issues: []
  }, r), r);
}
function ah(e) {
  return {
    validate: (t) => {
      const r = { async: !1 };
      try {
        const n = e._zod.run({
          value: t,
          issues: []
        }, r);
        if (!(n instanceof Promise)) return sh(n, r);
      } catch {
      }
      return ab(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
var Kc = /* @__PURE__ */ q("$ZodString", (e, t) => {
  bt.init(e, t), e._zod.pattern = t.pattern ?? jw, e._zod.parse = (r, n) => {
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
}), vt = /* @__PURE__ */ q("$ZodStringFormat", (e, t) => {
  Co.init(e, t), Kc.init(e, t);
}), ob = /* @__PURE__ */ q("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = Aw), vt.init(e, t);
}), lb = /* @__PURE__ */ q("$ZodUUID", (e, t) => {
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
    t.pattern ?? (t.pattern = qu(r));
  } else t.pattern ?? (t.pattern = qu());
  vt.init(e, t);
}), cb = /* @__PURE__ */ q("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = Ew), vt.init(e, t);
});
function oh(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function ub(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? oh(e) || 2 : fb(e, t);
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
function Gu(e) {
  return e.replace(db, "");
}
function hb(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function pb(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var mb = /* @__PURE__ */ q("$ZodURL", (e, t) => {
  vt.init(e, t), e._zod.check = (r) => {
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
        r.value = Gu(n);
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
      }), r.value = t.normalize ? i.href : Gu(n);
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
}), vb = /* @__PURE__ */ q("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = Tw()), vt.init(e, t);
}), gb = /* @__PURE__ */ q("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? kw : Sw(t.length)), vt.init(e, t);
}), wb = /* @__PURE__ */ q("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = gw), vt.init(e, t);
}), bb = /* @__PURE__ */ q("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = ww), vt.init(e, t);
}), _b = /* @__PURE__ */ q("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = bw), vt.init(e, t);
}), yb = /* @__PURE__ */ q("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = _w), vt.init(e, t);
}), kb = /* @__PURE__ */ q("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = yw), vt.init(e, t);
}), Sb = /* @__PURE__ */ q("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Hw(t)), vt.init(e, t);
}), xb = /* @__PURE__ */ q("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Fw), vt.init(e, t);
}), Ab = /* @__PURE__ */ q("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = $w(t)), vt.init(e, t);
}), Eb = /* @__PURE__ */ q("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = xw), vt.init(e, t);
}), Ib = /* @__PURE__ */ q("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Ow), vt.init(e, t);
}), Tb = /^[0-9a-fA-F:.]+$/;
function lh(e) {
  return Tb.test(e) ? oh(`http://[${e}]`) : !1;
}
var Ob = /* @__PURE__ */ q("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = Pw), vt.init(e, t), e._zod.check = (r) => {
    lh(r.value) || r.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Pb = /* @__PURE__ */ q("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = Mw), vt.init(e, t);
});
function Mb(e) {
  const t = e.split("/");
  if (t.length !== 2) return !1;
  const [r, n] = t;
  if (!n) return !1;
  const i = Number(n);
  return `${i}` !== n || i < 0 || i > 128 ? !1 : lh(r);
}
var Nb = /* @__PURE__ */ q("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = Nw), vt.init(e, t), e._zod.check = (r) => {
    Mb(r.value) || r.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function ch(e) {
  if (e === "") return !0;
  if (/\s/.test(e) || e.length % 4 !== 0) return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
var uh = /^[0-9a-zA-Z+/]*={0,2}$/, zb = /* @__PURE__ */ q("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = uh), vt.init(e, t), e._zod.check = (r) => {
    ch(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Jc = /^[A-Za-z0-9_-]*$/;
function Cb(e) {
  if (!Jc.test(e)) return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/");
  return ch(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var Db = /* @__PURE__ */ q("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = Jc), vt.init(e, t), e._zod.check = (r) => {
    Cb(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Lb = /* @__PURE__ */ q("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = Lw), vt.init(e, t);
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
var Fb = /* @__PURE__ */ q("$ZodJWT", (e, t) => {
  vt.init(e, t), e._zod.check = (r) => {
    Rb(r.value, t.alg) || r.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), fh = /* @__PURE__ */ q("$ZodNumber", (e, t) => {
  bt.init(e, t), e._zod.pattern = Gc, e._zod.parse = (r, n) => {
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
}), $b = /* @__PURE__ */ q("$ZodNumberFormat", (e, t) => {
  Gw.init(e, t), fh.init(e, t);
}), Hb = /* @__PURE__ */ q("$ZodBoolean", (e, t) => {
  bt.init(e, t), e._zod.pattern = Ww, e._zod.parse = (r, n) => {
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
}), jb = /* @__PURE__ */ q("$ZodUnknown", (e, t) => {
  bt.init(e, t), e._zod.parse = (r) => r;
}), Bb = /* @__PURE__ */ q("$ZodNever", (e, t) => {
  bt.init(e, t), e._zod.parse = (r, n) => (r.issues.push({
    expected: "never",
    code: "invalid_type",
    input: r.value,
    inst: e
  }), r);
});
function Wb(e, t) {
  const r = Bu(e._zod.def.checks);
  if (!r.length) return;
  const n = Math.min(...r.map((s) => s[0])), i = e._zod.parse;
  e._zod.parse = (s, a) => {
    const o = t(s.value);
    if (o > n && !a?.skipChecks && a?.direction !== "backward") {
      for (const [c, u] of Bu(e._zod.def.checks)) if (o > c && u._zod.def.when(s)) {
        const f = s.issues.length;
        return u._zod.check(s), s.issues[f].continue = !1, Zl(s.issues, f, e), s;
      }
    }
    return i(s, a);
  };
}
var Ub = (e) => Array.isArray(e) ? e.length : -1;
function Vu(e, t, r) {
  e.issues.length && t.issues.push(...Fi(r, e.issues)), t.value[r] = e.value;
}
var Zb = /* @__PURE__ */ q("$ZodArray", (e, t) => {
  bt.init(e, t);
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
      if (f instanceof Promise) a.push(f.then((d) => Vu(d, n, c)));
      else if (Vu(f, n, c), o && f.issues.length !== 0 && dn(f)) break;
    }
    return a.length ? Promise.all(a).then(() => n) : n;
  }, Wb(e, Ub);
});
function oo(e, t, r, n, i, s) {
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
function dh(e) {
  const t = Object.keys(e.shape), r = Object.getOwnPropertySymbols(e.shape), n = r.length ? r : qb, i = n.length ? [...t, ...n] : t;
  for (const a of i) if (!e.shape?.[a]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(a)}": expected a Zod schema`);
  const s = Mg(e.shape);
  return {
    ...e,
    allKeys: i,
    symbolKeys: n,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(s)
  };
}
function hh(e, t, r, n, i, s, a) {
  const o = [], c = i.keySet, u = i.catchall._zod, f = u.def.type, d = u.optin, h = u.optout;
  let p = 0;
  for (const m in t) {
    if (a && r.issues.length !== p) {
      if (dn(r, p)) break;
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
    g instanceof Promise ? e.push(g.then((v) => oo(v, r, m, t, d, h))) : oo(g, r, m, t, d, h);
  }
  return o.length && r.issues.push({
    code: "unrecognized_keys",
    keys: o,
    input: t,
    inst: s,
    continue: !0
  }), e.length ? Promise.all(e).then(() => r) : r;
}
var Gb = /* @__PURE__ */ q("$ZodObject", (e, t) => {
  bt.init(e, t);
  const r = Object.getOwnPropertyDescriptor(t, "shape"), n = r?.get ? r.get.raw : t.shape ?? {};
  if (n) {
    const u = () => {
      const f = { ...n };
      return Object.defineProperty(t, "shape", { value: f }), u.raw = f, f;
    };
    u.raw = n, Object.defineProperty(t, "shape", { get: u });
  }
  const i = $c(() => dh(t));
  Ye(e, "propValues", (u) => {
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
  const s = so, a = t.catchall;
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
        if (dn(u, g)) break;
        g = u.issues.length;
      }
      if (v === "__proto__") continue;
      const y = p[v], S = y._zod.optin, _ = y._zod.optout, I = y._zod.run({
        value: d[v],
        issues: []
      }, f);
      I instanceof Promise ? h.push(I.then((x) => oo(x, u, v, d, S, _))) : oo(I, u, v, d, S, _);
    }
    return a ? hh(h, d, u, f, i.value, e, m === !0) : h.length ? Promise.all(h).then(() => u) : u;
  };
}), Vb = /* @__PURE__ */ q("$ZodObjectJIT", (e, t) => {
  Gb.init(e, t);
  const r = e._zod.parse, n = $c(() => dh(t)), i = Cr.memoizer, s = (p) => {
    const m = n.value, g = m.symbolKeys, v = new ib(["payload", "ctx"], {
      shape: p,
      inst: e,
      memo: i,
      syms: g
    }), y = (x) => `shape[${x}]._zod.run({ value: input[${x}], issues: [] }, ctx)`, S = (x, O) => `
          let ${x}_ab = false;
          for (let i = 0; i < ${x}.issues.length; i++) {
            const iss = ${x}.issues[i];
            iss.path = iss.path ? [${O}, ...iss.path] : [${O}];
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
      const O = _[x], T = typeof x == "symbol" ? `syms[${g.indexOf(x)}]` : Ig(x), H = `${T} in input`, D = p[x], j = D?._zod?.optin, G = j !== void 0, he = D?._zod?.optout === "optional";
      if (v.write(`const ${O} = ${y(T)};`), G && he) {
        const le = j === "optional" ? `${O}_present` : `${O}.value !== undefined || ${O}_present`;
        v.write(`
        const ${O}_present = ${H};
        if (!${O}.issues.length || ${O}_present) {
          if (${O}.issues.length) {${S(O, T)}
          }

          if (${le}) {
            newResult[${T}] = ${O}.value;
          }
        }

      `);
      } else G ? (v.write(`
        if (${O}.issues.length) {${S(O, T)}
        }
      `), j === "defaulted" ? v.write(`newResult[${T}] = ${O}.value;`) : v.write(`
        if (${O}.value !== undefined || ${H}) {
          newResult[${T}] = ${O}.value;
        }
      `)) : v.write(`
        const ${O}_present = ${H};
        if (${O}.issues.length) {${S(O, T)}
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
  const o = so, c = !Cr.jitless, f = c && Og.value, d = t.catchall;
  let h;
  e._zod.parse = (p, m) => {
    h ?? (h = n.value);
    const g = p.value;
    return o(g) ? c && f && m?.async === !1 && m.jitless !== !0 ? (a || (a = s(t.shape)), p = a(p, m), d ? hh([], g, p, m, h, e, m?.abortEarly === !0) : p) : r(p, m) : (p.issues.push({
      expected: "object",
      code: "invalid_type",
      input: g,
      inst: e
    }), p);
  };
});
function Ku(e, t, r, n) {
  for (const s of e) if (s.issues.length === 0)
    return t.value = s.value, t;
  const i = e.filter((s) => !dn(s));
  return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: r,
    errors: e.map((s) => s.issues.map((a) => Wn(a, n, Xr())))
  }), t);
}
var Kb = /* @__PURE__ */ q("$ZodUnion", (e, t) => {
  bt.init(e, t), Ye(e, "optin", (n) => n.def.options.some((i) => i._zod.optin === "defaulted") ? "defaulted" : n.def.options.some((i) => i._zod.optin !== void 0) ? "optional" : void 0), Ye(e, "optout", (n) => n.def.options.some((i) => i._zod.optout === "optional") ? "optional" : void 0), Ye(e, "values", (n) => {
    if (n.def.options.every((i) => i._zod.values)) return new Set(n.def.options.flatMap((i) => Array.from(i._zod.values)));
  }), Ye(e, "pattern", (n) => {
    if (n.def.options.every((i) => i._zod.pattern)) {
      const i = n.def.options.map((s) => s._zod.pattern);
      return new RegExp(`^(${i.map((s) => Hc(s.source)).join("|")})$`);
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
    return s ? Promise.all(a).then((o) => Ku(o, n, e, i)) : Ku(a, n, e, i);
  };
}), Jb = /* @__PURE__ */ q("$ZodIntersection", (e, t) => {
  bt.init(e, t), e._zod.parse = (r, n) => {
    const i = r.value, s = t.left._zod.run({
      value: i,
      issues: []
    }, n), a = t.right._zod.run({
      value: i,
      issues: []
    }, n);
    return s instanceof Promise || a instanceof Promise ? Promise.all([s, a]).then(([o, c]) => Ju(r, o, c)) : Ju(r, s, a);
  };
});
function Gl(e, t) {
  if (e === t) return {
    valid: !0,
    data: e
  };
  if (e instanceof Date && t instanceof Date && +e == +t) return {
    valid: !0,
    data: e
  };
  if (Gi(e) && Gi(t)) {
    const r = Object.keys(t), n = Object.keys(e).filter((s) => r.indexOf(s) !== -1), i = {
      ...e,
      ...t
    };
    Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
    for (const s of n) {
      if (s === "__proto__") continue;
      const a = Gl(e[s], t[s]);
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
      const i = Gl(e[n], t[n]);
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
function Ju(e, t, r) {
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
  const c = Gl(t.value, r.value);
  if (!c.valid) {
    if (dn(e)) return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
  }
  return e.value = c.data, e;
}
var Yb = /* @__PURE__ */ q("$ZodRecord", (e, t) => {
  bt.init(e, t);
  const r = Cr.memoizer;
  r?.attach(e), e._zod.parse = (n, i) => {
    const s = n.value;
    if (!Gi(s))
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
            issues: d.issues.map((m) => Wn(m, i, Xr())),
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
        if (typeof u == "string" && Gc.test(u) && f.issues.length) {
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
            issues: f.issues.map((p) => Wn(p, i, Xr())),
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
}), Xb = /* @__PURE__ */ q("$ZodEnum", (e, t) => {
  bt.init(e, t);
  const r = Wl(t.entries), n = new Set(r);
  e._zod.values = n, Ye(e, "pattern", (i) => {
    const s = Wl(i.def.entries).filter((a) => Pg.has(typeof a));
    return new RegExp(s.length ? `^(${s.map((a) => Vi(a.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (i, s) => {
    const a = i.value;
    return n.has(a) || i.issues.push({
      code: "invalid_value",
      values: r,
      input: a,
      inst: e
    }), i;
  };
}), Qb = /* @__PURE__ */ q("$ZodLiteral", (e, t) => {
  bt.init(e, t);
  const r = new Set(t.values);
  e._zod.values = r, Ye(e, "pattern", (n) => {
    const i = n.def.values;
    return new RegExp(i.length ? `^(${i.map((s) => typeof s == "string" ? Vi(s) : s ? Vi(s.toString()) : String(s)).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (n, i) => {
    const s = n.value;
    return r.has(s) || n.issues.push({
      code: "invalid_value",
      values: t.values,
      input: s,
      inst: e
    }), n;
  };
}), e_ = /* @__PURE__ */ q("$ZodTransform", (e, t) => {
  bt.init(e, t), e._zod.optin = "optional", Cr.memoizer?.guard(e), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new eh(e.constructor.name);
    const i = t.transform(r.value, r);
    if (n.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((s) => (r.value = s, r));
    if (i instanceof Promise) throw new pi();
    return r.value = i, r;
  };
});
function Yu(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
var ph = /* @__PURE__ */ q("$ZodOptional", (e, t) => {
  bt.init(e, t), Ye(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", Ye(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? /* @__PURE__ */ new Set([...n, void 0]) : void 0;
  }), Ye(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Hc(n.source)})?$`) : void 0;
  }), e._zod.parse = (r, n) => {
    if (r.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted") return r;
      const i = t.innerType._zod.run({
        value: r.value,
        issues: []
      }, n);
      return i instanceof Promise ? i.then((s) => Yu(r, s)) : Yu(r, i);
    }
    return t.innerType._zod.run(r, n);
  };
}), t_ = /* @__PURE__ */ q("$ZodExactOptional", (e, t) => {
  ph.init(e, t), Ye(e, "values", (r) => r.def.innerType._zod.values), Ye(e, "pattern", (r) => r.def.innerType._zod.pattern), e._zod.parse = (r, n) => t.innerType._zod.run(r, n);
}), r_ = /* @__PURE__ */ q("$ZodNullable", (e, t) => {
  bt.init(e, t), Ye(e, "optin", (r) => r.def.innerType._zod.optin), Ye(e, "optout", (r) => r.def.innerType._zod.optout), Ye(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Hc(n.source)}|null)$`) : void 0;
  }), Ye(e, "values", (r) => r.def.innerType._zod.values ? /* @__PURE__ */ new Set([...r.def.innerType._zod.values, null]) : void 0), e._zod.parse = (r, n) => r.value === null ? r : t.innerType._zod.run(r, n);
}), n_ = /* @__PURE__ */ q("$ZodDefault", (e, t) => {
  bt.init(e, t), e._zod.optin = "defaulted", Ye(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    if (r.value === void 0)
      return r.value = t.defaultValue, r;
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => Xu(s, t)) : Xu(i, t);
  };
});
function Xu(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
var i_ = /* @__PURE__ */ q("$ZodPrefault", (e, t) => {
  bt.init(e, t), e._zod.optin = "defaulted", Ye(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => (n.direction === "backward" || r.value === void 0 && (r.value = t.defaultValue), t.innerType._zod.run(r, n));
}), s_ = /* @__PURE__ */ q("$ZodNonOptional", (e, t) => {
  bt.init(e, t), Ye(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? new Set([...n].filter((i) => i !== void 0)) : void 0;
  }), e._zod.parse = (r, n) => {
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => Qu(s, e)) : Qu(i, e);
  };
});
function Qu(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function ef(e, t, r, n) {
  return t.issues.length ? (e.value = r.catchValue({
    ...t,
    value: e.value,
    error: { issues: t.issues.map((i) => Wn(i, n, Xr())) },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var a_ = /* @__PURE__ */ q("$ZodCatch", (e, t) => {
  bt.init(e, t), Ye(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), Ye(e, "optout", (r) => r.def.innerType._zod.optout), Ye(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run({
      value: r.value,
      issues: []
    }, n);
    return i instanceof Promise ? i.then((s) => ef(r, s, t, n)) : ef(r, i, t, n);
  };
}), o_ = /* @__PURE__ */ q("$ZodPipe", (e, t) => {
  bt.init(e, t), Ye(e, "values", (r) => r.def.in._zod.values), Ye(e, "optin", (r) => r.def.in._zod.optin), Ye(e, "optout", (r) => r.def.out._zod.optout), Ye(e, "propValues", (r) => r.def.in._zod.propValues), e._zod.parse = (r, n) => {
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
var l_ = /* @__PURE__ */ q("$ZodReadonly", (e, t) => {
  bt.init(e, t), Ye(e, "propValues", (r) => r.def.innerType._zod.propValues), Ye(e, "values", (r) => r.def.innerType._zod.values), Ye(e, "optin", (r) => r.def.innerType?._zod?.optin), Ye(e, "optout", (r) => r.def.innerType?._zod?.optout), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then(tf) : tf(i);
  };
});
function tf(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
var c_ = /* @__PURE__ */ q("$ZodCustom", (e, t) => {
  tr.init(e, t), bt.init(e, t), e._zod.parse = (r, n) => r, e._zod.check = (r) => {
    const n = r.value, i = t.fn(n);
    if (i instanceof Promise) return i.then((s) => rf(s, r, n, e));
    rf(i, r, n, e);
  };
});
function rf(e, t, r, n) {
  if (!e) {
    const i = {
      code: "custom",
      input: r,
      inst: n,
      path: [...n._zod.def.path ?? []],
      continue: !n._zod.def.abort
    };
    n._zod.def.params && (i.params = n._zod.def.params), t.issues.push(ca(i));
  }
}
var u_ = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, Vl = "~memo", nf = [];
function mh(e) {
  return e !== null && typeof e == "object";
}
function pl(e) {
  return e.map((t) => t.path ? {
    ...t,
    path: t.path.slice()
  } : { ...t });
}
var vh = /* @__PURE__ */ new WeakMap(), Fs = 0, Wa = 1, Vs = 2;
function Ua(e, t, r) {
  const n = vh.get(e);
  if (n !== void 0) return n ? Vs : Fs;
  if (t.has(e)) return Vs;
  t.add(e);
  let i = Fs;
  const s = (u) => {
    if (i !== Vs && u?._zod) {
      const f = Ua(u, t, r);
      f > i && (i = f);
    }
  }, a = (u, f) => {
    let d = Fs;
    for (const h of Reflect.ownKeys(u)) {
      const p = Object.getOwnPropertyDescriptor(u, h);
      if (f && !p.enumerable) continue;
      const m = p.get ? Wa : p.value?._zod ? Ua(p.value, t, r) : Fs;
      m > d && (d = m);
    }
    return d;
  }, o = (u) => {
    u > i && (i = u);
  }, c = e._zod.def;
  switch (c.type) {
    case "object": {
      const u = Ud(c);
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
  return t !== Wa && vh.set(e, t === Vs), t;
}
function d_(e, t) {
  let r = e.buckets.get(t);
  return r || (r = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, r)), r;
}
var Na, za = [], h_ = {
  alloc(e, t, r) {
    const n = Na;
    if (!n) return r;
    Na = void 0;
    const i = {
      value: r,
      issues: null
    };
    return n.set(t.value, i), za.push(i), r;
  },
  guard(e) {
    var t;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const r = e._zod.parse, n = (i, s) => {
        if (s.direction !== "backward" && m_(s, i.value)) throw new u_();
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
          const y = Ua(e, /* @__PURE__ */ new Set(), !1);
          if (y === Fs)
            return e._zod.parse = a, e._zod.run === o && (e._zod.run = a), a(c, u);
          y === Vs || n ? r = !0 : n = !0;
        }
        const f = c.value;
        if (!mh(f)) return a(c, u);
        let d = u[Vl];
        d || (d = {
          buckets: /* @__PURE__ */ new WeakMap(),
          backEdges: void 0
        }, u[Vl] = d);
        let h;
        i === u ? h = s : (h = d_(d, e), i = u, s = h);
        const p = h.get(f);
        if (p)
          return c.value = p.value, p.issues ? p.issues.length && c.issues.push(...pl(p.issues)) : (c.memo = !0, d.backEdges ?? (d.backEdges = /* @__PURE__ */ new WeakSet()), d.backEdges.add(p.value)), c;
        Na = h;
        const m = za.length, g = a(c, u);
        Na = void 0;
        const v = za.length > m ? za.pop() : void 0;
        return g instanceof Promise ? g.then((y) => (v && (v.issues = y.issues.length ? pl(y.issues) : nf), y)) : (v && (v.issues = g.issues.length ? pl(g.issues) : nf), g);
      };
      e._zod.parse = o, e._zod.run === a && (e._zod.run = o);
    });
  }
};
function p_() {
  return h_;
}
function m_(e, t) {
  const r = e[Vl]?.backEdges;
  return r !== void 0 && mh(t) && r.has(t);
}
var v_ = () => {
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
        return `Invalid input: expected ${i(s.expected)}, received ${i(jg(s.input), s.input)}`;
      case "invalid_value":
        return s.values.length === 1 ? `Invalid input: expected ${Kd(s.values[0])}` : `Invalid option: expected one of ${Hu(s.values, "|")}`;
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
        return `Unrecognized key${s.keys.length > 1 ? "s" : ""}: ${Hu(s.keys, ", ")}`;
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
  return { localeError: v_() };
}
var sf, w_ = class {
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
(sf = globalThis).__zod_globalRegistry ?? (sf.__zod_globalRegistry = b_());
var $s = globalThis.__zod_globalRegistry;
function gh(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function __(e, t) {
  return new e(gh({
    type: "string",
    ..._e(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function y_(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function k_(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function S_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ..._e(t)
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
    ..._e(t)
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
    ..._e(t)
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
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function I_(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function T_(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function O_(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function P_(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function M_(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function N_(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function z_(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function C_(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function D_(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function L_(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function R_(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function F_(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $_(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function H_(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function j_(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function B_(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ..._e(t)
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
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function U_(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Z_(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function q_(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function G_(e, t) {
  return new e(gh({
    type: "number",
    checks: [],
    ..._e(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function V_(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function K_(e, t) {
  return new e({
    type: "boolean",
    ..._e(t)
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
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function af(e, t) {
  return new nh({
    check: "less_than",
    ..._e(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function ml(e, t) {
  return new nh({
    check: "less_than",
    ..._e(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function of(e, t) {
  return new ih({
    check: "greater_than",
    ..._e(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function vl(e, t) {
  return new ih({
    check: "greater_than",
    ..._e(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function lf(e, t) {
  return new qw({
    check: "multiple_of",
    ..._e(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function wh(e, t) {
  return new Vw({
    check: "max_length",
    ..._e(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function lo(e, t) {
  return new Kw({
    check: "min_length",
    ..._e(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function bh(e, t) {
  return new Jw({
    check: "length_equals",
    ..._e(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function X_(e, t) {
  return new Yw({
    check: "string_format",
    format: "regex",
    ..._e(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function Q_(e) {
  return new Xw({
    check: "string_format",
    format: "lowercase",
    ..._e(e)
  });
}
// @__NO_SIDE_EFFECTS__
function ey(e) {
  return new Qw({
    check: "string_format",
    format: "uppercase",
    ..._e(e)
  });
}
// @__NO_SIDE_EFFECTS__
function ty(e, t) {
  return new eb({
    check: "string_format",
    format: "includes",
    ..._e(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function ry(e, t) {
  return new tb({
    check: "string_format",
    format: "starts_with",
    ..._e(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function ny(e, t) {
  return new rb({
    check: "string_format",
    format: "ends_with",
    ..._e(t),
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
  return /* @__PURE__ */ ts((e) => Tg(e));
}
// @__NO_SIDE_EFFECTS__
function cy(e, t, r) {
  return new e({
    type: "array",
    element: t,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function uy(e, t, r) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function fy(e, t) {
  const r = /* @__PURE__ */ dy((n) => (n.addIssue = (i) => {
    if (typeof i == "string") n.issues.push(ca(i, n.value, r._zod.def));
    else {
      const s = i;
      s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = n.value), s.inst ?? (s.inst = r), s.continue ?? (s.continue = !r._zod.def.abort), n.issues.push(ca(s));
    }
  }, e(n.value, n)), t);
  return r;
}
// @__NO_SIDE_EFFECTS__
function dy(e, t) {
  const r = new tr({
    check: "custom",
    ..._e(t)
  });
  return r._zod.check = e, r;
}
function Ks(e, ...t) {
  for (const r of t) for (const n of Reflect.ownKeys(r)) Object.prototype.propertyIsEnumerable.call(r, n) && Kn(e, n, r[n]);
  return e;
}
function _h(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? $s,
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
function Zn(e, t, r, n, i) {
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
    f && (a.ref || (a.ref = f), Mt(f, t, u), t.seen.get(f).isParent = !0);
  }
  const c = t.metadataRegistry.get(e);
  return c && Ks(a.schema, c), t.io === "input" && Ut(e) && (delete a.schema.examples, delete a.schema.default), t.io === "input" && "_prefault" in a.schema && ((n = a.schema).default ?? (n.default = a.schema._prefault)), delete a.schema._prefault, t.seen.get(e).schema;
}
function cf(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function yh(e, t) {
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
        ref: `${h("__shared")}#/${o}/${cf(p)}`
      };
    }
    const c = "#", u = `${c}/${o}/`;
    if (a[1] === r && !a[1].schema.id) return { ref: c };
    const f = a[1].schema.id ?? `__schema${e.counter++}`;
    return {
      defId: f,
      ref: u + cf(f)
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
function kh(e) {
  const t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  const r = [];
  for (const n of t) {
    if (!n || typeof n != "object") return;
    kh(n);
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
var Sh = /* @__PURE__ */ new Set([
  "type",
  "properties",
  "required",
  "additionalProperties"
]), uf = ["oneOf", "anyOf"];
function ff(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function Kl(e) {
  const t = [];
  for (const s of e) {
    if (typeof s != "object" || s.type !== "object") return null;
    for (const a in s) if (!Sh.has(a)) return null;
    t.push(s);
  }
  const r = {}, n = /* @__PURE__ */ new Set();
  for (const s of t) {
    for (const a in s.properties) {
      if (Object.prototype.hasOwnProperty.call(r, a)) continue;
      const o = [];
      for (const u of t) {
        const f = u.properties?.[a] ?? ff(u);
        f != null && (o.some((d) => JSON.stringify(d) === JSON.stringify(f)) || o.push(f));
      }
      const c = o.length === 1 ? o[0] : Kl(o) ?? { allOf: o };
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
      const o = ff(a);
      o && !s.some((c) => JSON.stringify(c) === JSON.stringify(o)) && s.push(o);
    }
    s.length === 1 ? i.additionalProperties = s[0] : s.length > 1 && (i.additionalProperties = { allOf: s });
  }
  return i;
}
function hy(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (const i of Sh) if (i in e) return;
  const r = t.filter((i) => uf.some((s) => Array.isArray(i[s])));
  let n = null;
  if (!r.length) n = Kl(t);
  else {
    const i = r[0], s = uf.find((c) => Array.isArray(i[c]));
    if (Object.keys(i).length !== 1) return;
    const a = t.filter((c) => c !== i), o = i[s].map((c) => Kl([...a, c]));
    if (o.some((c) => !c)) return;
    n = { [s]: o };
  }
  n && (delete e.allOf, Ks(e, n));
}
function xh(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const n = (o) => {
    const c = e.seen.get(o);
    if (c.ref === null) return;
    const u = c.def ?? c.schema, f = { ...u }, d = c.ref;
    if (c.ref = null, d) {
      n(d);
      const p = e.seen.get(d), m = p.schema;
      if (m.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (u.allOf = u.allOf ?? [], u.allOf.push(m)) : Ks(u, m), Ks(u, f), o._zod.parent === d) for (const g in u)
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
    if (e.target !== "openapi-3.0") for (const o of e.seen.entries()) kh(o[1].def ?? o[1].schema);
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
  Ks(i, r.defId ? r.schema : r.def ?? r.schema);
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
          input: co(t, "input", e.processors),
          output: co(t, "output", e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), o;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function Ut(e, t) {
  const r = t ?? { seen: /* @__PURE__ */ new Set() };
  if (r.seen.has(e)) return !1;
  r.seen.add(e);
  const n = e._zod.def;
  if (n.type === "transform") return !0;
  if (n.type === "array") return Ut(n.element, r);
  if (n.type === "set") return Ut(n.valueType, r);
  if (n.type === "lazy") return Ut(n.getter(), r);
  if (n.type === "promise" || n.type === "optional" || n.type === "nonoptional" || n.type === "nullable" || n.type === "readonly" || n.type === "default" || n.type === "prefault" || n.type === "catch") return Ut(n.innerType, r);
  if (n.type === "intersection") return Ut(n.left, r) || Ut(n.right, r);
  if (n.type === "record" || n.type === "map") return Ut(n.keyType, r) || Ut(n.valueType, r);
  if (n.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : Ut(n.in, r) || Ut(n.out, r);
  if (n.type === "object") {
    for (const i in n.shape) if (Ut(n.shape[i], r)) return !0;
    return !1;
  }
  if (n.type === "union") {
    for (const i of n.options) if (Ut(i, r)) return !0;
    return !1;
  }
  if (n.type === "tuple") {
    for (const i of n.items) if (Ut(i, r)) return !0;
    return !!(n.rest && Ut(n.rest, r));
  }
  return !1;
}
var py = (e, t = {}) => (r) => {
  const n = _h({
    ...r,
    processors: t
  });
  return Mt(e, n), yh(n, e), xh(n, e);
}, co = (e, t, r = {}) => (n) => {
  const { libraryOptions: i, target: s } = n ?? {}, a = _h({
    ...i ?? {},
    target: s,
    io: t,
    processors: r
  });
  return Mt(e, a), yh(a, e), xh(a, e);
}, Ki = (e, t, r) => {
  (e[t] === void 0 || r > e[t]) && (e[t] = r);
}, Ji = (e, t, r) => {
  (e[t] === void 0 || r < e[t]) && (e[t] = r);
}, df = (e, t) => {
  Ki(e, "minimum", t), Ji(e, "maximum", t);
}, Ah = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, Eh = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, Ih = (e, t) => {
  e.mime = e.mime ? e.mime.filter((r) => t.includes(r)) : [...t];
}, Th = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, hf = (e, t) => Ki(e, "minimum", t.minimum), pf = (e, t) => Ji(e, "maximum", t.maximum), mf = (e) => (t, r) => {
  Th(t, r.format);
  const [n, i] = e[r.format];
  Ki(t, "minimum", n), Ji(t, "maximum", i);
}, my = {
  greater_than: (e, t) => Ki(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => Ji(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => Ah(e, t.value),
  number_format: mf(Jd),
  bigint_format: mf(Ng),
  min_length: hf,
  max_length: pf,
  length_equals: (e, t) => df(e, t.length),
  min_size: hf,
  max_size: pf,
  size_equals: (e, t) => df(e, t.size),
  string_format: (e, t) => {
    Th(e, t.format), t.pattern && Eh(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => Ih(e, t.mime)
};
function Pr(e) {
  const t = {}, r = e._zod.def, n = e._zod.traits.has("$ZodCheck") ? [e, ...r.checks ?? []] : r.checks ?? [];
  for (const s of n) my[s._zod.def.check]?.(t, s._zod.def);
  const i = e._zod.bag;
  i.minimum !== void 0 && Ki(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && Ki(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && Ji(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && Ji(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && Ah(t, i.multipleOf), i.format !== void 0 && (t.format ?? (t.format = i.format), i.format.includes("int") && (t.isInt = !0)), i.mime && Ih(t, i.mime);
  for (const s of i.patterns ?? []) Eh(t, s);
  return t;
}
var vy = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
}, gy = /* @__PURE__ */ new Map([[uh, zw], [Jc, Cw]]), Oh = (e) => gy.get(e) ?? e, wy = (e, t, r, n) => {
  const i = r;
  i.type = "string";
  const { minimum: s, maximum: a, format: o, patterns: c, contentEncoding: u, laxFormat: f } = Pr(e);
  if (typeof s == "number" && (i.minLength = s), typeof a == "number" && (i.maxLength = a), o && (i.format = vy[o] ?? o, i.format === "" && delete i.format, (o === "time" || f) && delete i.format), u && (i.contentEncoding = u), c && c.size > 0) {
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
    for (const y of o) Number.isFinite(y) && y !== 0 ? m.add(Math.abs(y)) : Zn(e, t, i, n, `A multipleOf divisor of ${y} cannot be represented in JSON Schema`);
    const [g, ...v] = m;
    g !== void 0 && (i.multipleOf = g), v.length && (i.allOf = [...i.allOf ?? [], ...v.map((y) => ({ multipleOf: y }))]);
  }
}, _y = (e, t, r, n) => {
  r.type = "boolean";
}, yy = (e, t, r, n) => {
  r.not = {};
}, ky = (e, t, r, n) => {
}, Sy = (e, t, r, n) => {
  const i = e._zod.def, s = Wl(i.entries);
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
    if (Zn(e, t, r, n, "Literal `undefined` cannot be represented in JSON Schema")) return;
  } else if (typeof a == "bigint") {
    if (Zn(e, t, r, n, "BigInt literals cannot be represented in JSON Schema")) return;
    s.push(Number(a));
  } else s.push(a);
  if (s.length !== 0)
    if (s.length === 1) {
      const a = s[0];
      r.type = a === null ? "null" : typeof a, t.target === "draft-04" || t.target === "openapi-3.0" ? r.enum = [a] : r.const = a;
    } else
      s.every((a) => typeof a == "number") && (r.type = "number"), s.every((a) => typeof a == "string") && (r.type = "string"), s.every((a) => typeof a == "boolean") && (r.type = "boolean"), s.every((a) => a === null) && (r.type = "null"), r.enum = s;
}, Ay = (e, t, r, n) => {
  Zn(e, t, r, n, "Custom types cannot be represented in JSON Schema");
}, Ey = (e, t, r, n) => {
  Zn(e, t, r, n, "Transforms cannot be represented in JSON Schema");
}, Iy = (e, t, r, n) => {
  const i = r, s = e._zod.def, { minimum: a, maximum: o } = Pr(e);
  typeof a == "number" && (i.minItems = a), typeof o == "number" && (i.maxItems = o), i.type = "array", i.items = Mt(s.element, t, {
    ...n,
    path: [...n.path, "items"]
  });
};
function uo(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? uo(t.out) : t.type === "catch" ? uo(t.innerType) : e._zod.optin;
}
var Ty = (e, t, r, n) => {
  const i = r, s = e._zod.def, a = s.shape;
  if (Object.getOwnPropertySymbols(a).length && Zn(e, t, i, n, "Symbol keys cannot be represented in JSON Schema")) return;
  i.type = "object", i.properties = {};
  for (const c in a) Kn(i.properties, c, Mt(a[c], t, {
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
    (t.io === "input" ? uo(u) === void 0 : u._zod.optout === void 0) && o.push(c);
  }
  o.length > 0 && (i.required = o), s.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : s.catchall ? s.catchall && (i.additionalProperties = Mt(s.catchall, t, {
    ...n,
    path: [...n.path, "additionalProperties"]
  })) : t.io === "output" && (i.additionalProperties = !1);
}, Oy = (e, t, r, n) => {
  const i = e._zod.def, s = i.inclusive === !1, a = i.options.map((o, c) => Mt(o, t, {
    ...n,
    path: [
      ...n.path,
      s ? "oneOf" : "anyOf",
      c
    ]
  }));
  s ? r.oneOf = a : r.anyOf = a;
}, Py = (e, t, r, n) => {
  const i = e._zod.def, s = Mt(i.left, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      0
    ]
  }), a = Mt(i.right, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      1
    ]
  }), o = (u) => "allOf" in u && Object.keys(u).length === 1, c = [...o(s) ? s.allOf : [s], ...o(a) ? a.allOf : [a]];
  r.allOf = c, t.intersections.push(c);
};
function Jl(e, t, r) {
  if (t.$ref) {
    if (r.has(t)) return t;
    r.add(t);
    const m = e.get(t)?.def;
    if (!m) return t;
    const g = Jl(e, m, r);
    return g === m ? t : g;
  }
  for (const m of ["anyOf", "oneOf"]) {
    const g = t[m];
    if (!Array.isArray(g)) continue;
    const v = g.map((y) => Jl(e, y, r));
    v.some((y, S) => y !== g[S]) && (t = {
      ...t,
      [m]: v
    });
  }
  const n = Array.isArray(t.type) ? t.type : [t.type], i = !n.includes("string") && n.some((m) => m === "number" || m === "integer"), s = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!i && !s?.some((m) => typeof m == "number")) return t;
  const { minimum: a, maximum: o, exclusiveMinimum: c, exclusiveMaximum: u, multipleOf: f, format: d, id: h, ...p } = t;
  return p.enum ? p.enum = p.enum.map((m) => typeof m == "number" ? String(m) : m) : typeof p.const == "number" && (p.const = String(p.const)), i && (p.type = "string", s || (p.pattern = (n.includes("number") ? Gc : Bw).source)), p;
}
var Yl = /* @__PURE__ */ new WeakMap();
function My(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
  const r = /* @__PURE__ */ new Map();
  for (const n of Yl.get(e) ?? []) {
    const i = e.seen.get(n), s = (i?.def ?? i?.schema)?.propertyNames;
    if (!s || s === !0 || r.has(s)) continue;
    const a = Jl(t, s, /* @__PURE__ */ new Set());
    a !== s && r.set(s, a);
  }
  if (r.size)
    for (const n of e.seen.values()) for (const i of [n.schema, n.def]) {
      const s = i && r.get(i.propertyNames);
      s && (i.propertyNames = s);
    }
}
var Ny = (e, t, r, n) => {
  const i = r, s = e._zod.def;
  i.type = "object";
  const a = s.keyType, o = Pr(a).patterns;
  if (s.mode === "loose" && o && o.size > 0) {
    const f = Mt(s.valueType, t, {
      ...n,
      path: [
        ...n.path,
        "patternProperties",
        "*"
      ]
    });
    i.patternProperties = {};
    for (const d of o) Kn(i.patternProperties, Oh(d).source, f);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      i.propertyNames = Mt(s.keyType, t, {
        ...n,
        path: [...n.path, "propertyNames"]
      });
      let f = Yl.get(t);
      f || (f = [], Yl.set(t, f), t.deferred.push(() => My(t))), f.push(e);
    }
    i.additionalProperties = Mt(s.valueType, t, {
      ...n,
      path: [...n.path, "additionalProperties"]
    });
  }
  const c = a._zod.values, u = t.io === "input" && uo(s.valueType) !== void 0;
  if (c && !s.partial && !u) {
    const f = [...c].filter((d) => typeof d == "string" || typeof d == "number");
    f.length > 0 && (i.required = f.map(String));
  }
}, zy = (e, t, r, n) => {
  const i = e._zod.def, s = Mt(i.innerType, t, n), a = t.seen.get(e);
  t.target === "openapi-3.0" ? (a.ref = i.innerType, r.nullable = !0) : r.anyOf = [s, { type: "null" }];
}, Cy = (e, t, r, n) => {
  const i = e._zod.def;
  Mt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, Yc = /* @__PURE__ */ Symbol();
function Ph(e, t, r, n, i) {
  let s = !1;
  const a = JSON.stringify(e, (o, c) => typeof c != "bigint" ? c : (s = !0, null));
  return s ? (Zn(t, r, n, i, "BigInt defaults cannot be represented in JSON Schema"), Yc) : JSON.parse(a);
}
var Dy = (e, t, r, n) => {
  const i = e._zod.def;
  Mt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  const a = Ph(i.defaultValue, e, t, r, n);
  a !== Yc && (r.default = a);
}, Ly = (e, t, r, n) => {
  const i = e._zod.def;
  Mt(i.innerType, t, n);
  const s = t.seen.get(e);
  if (s.ref = i.innerType, t.io !== "input") return;
  const a = Ph(i.defaultValue, e, t, r, n);
  a !== Yc && (r._prefault = a);
}, Ry = (e, t, r, n) => {
  const i = e._zod.def;
  Mt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  let a;
  try {
    a = i.catchValue(void 0);
  } catch {
    Zn(e, t, r, n, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  r.default = a;
}, Fy = (e, t, r, n) => {
  const i = e._zod.def, s = i.in._zod.traits.has("$ZodTransform"), a = t.io === "input" ? s ? i.out : i.in : i.out;
  Mt(a, t, n);
  const o = t.seen.get(e);
  o.ref = a;
}, $y = (e, t, r, n) => {
  const i = e._zod.def;
  Mt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType, r.readOnly = !0;
}, Mh = (e, t, r, n) => {
  const i = e._zod.def;
  Mt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, vf = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function Ca(e, t, r) {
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
var Hy = (e, t) => {
  ew.init(e, t), e.name = "ZodError";
  const r = Object.getPrototypeOf(e);
  vf.has(r) || (vf.add(r), Ca(r, "format", (n) => (i) => nw(n, i)), Ca(r, "flatten", (n) => (i) => rw(n, i)), Ca(r, "addIssue", (n) => (i) => {
    n.issues.push(i), n.message = JSON.stringify(n.issues, Ul, 2);
  }), Ca(r, "addIssues", (n) => (i) => {
    n.issues.push(...i), n.message = JSON.stringify(n.issues, Ul, 2);
  }), Object.defineProperty(r, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, kr = /* @__PURE__ */ q("ZodError", Hy, void 0, { Parent: Error }), jy = /* @__PURE__ */ Wc(kr), By = /* @__PURE__ */ Uc(kr), Wy = /* @__PURE__ */ Zc(kr), Uy = /* @__PURE__ */ qc(kr), Zy = /* @__PURE__ */ cw(kr), qy = /* @__PURE__ */ uw(kr), Gy = /* @__PURE__ */ fw(kr), Vy = /* @__PURE__ */ dw(kr), Ky = /* @__PURE__ */ hw(kr), Jy = /* @__PURE__ */ pw(kr), Yy = /* @__PURE__ */ mw(kr), Xy = /* @__PURE__ */ vw(kr);
function Qy() {
  Cr.localeError || Xr(g_());
}
function Do() {
  Cr.memoizer || Xr({ memoizer: p_() });
}
var _t = /* @__PURE__ */ q("ZodType", (e, t) => (Qy(), bt.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    const t = this.def;
    return this.clone(lr(t, { checks: [...t.checks ?? [], ...e.map((r) => typeof r == "function" ? { _zod: {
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
    return this.check(Jk(e, t));
  },
  superRefine(e, t) {
    return this.check(Yk(e, t));
  },
  overwrite(e) {
    return this.check(/* @__PURE__ */ ts(e));
  },
  optional() {
    return bf(this);
  },
  exactOptional() {
    return Rk(this);
  },
  nullable() {
    return _f(this);
  },
  nullish() {
    return bf(_f(this));
  },
  nonoptional(e) {
    return Wk(this, e);
  },
  array() {
    return gr(this);
  },
  or(e) {
    return Mk([this, e]);
  },
  and(e) {
    return zk(this, e);
  },
  transform(e) {
    return yf(this, Lk(e));
  },
  default(e) {
    return Hk(this, e);
  },
  prefault(e) {
    return Bk(this, e);
  },
  catch(e) {
    return Zk(this, e);
  },
  pipe(e) {
    return yf(this, e);
  },
  readonly() {
    return Vk(this);
  },
  describe(e) {
    const t = this.clone();
    return $s.add(t, { description: e }), t;
  },
  meta(...e) {
    if (e.length === 0) return $s.get(this);
    const t = this.clone();
    return $s.add(t, e[0]), t;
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
    return Xd(this, "~standard", {
      ...ah(this),
      jsonSchema: {
        input: co(this, "input"),
        output: co(this, "output")
      }
    });
  },
  set "~standard"(e) {
    Un(this, "~standard", e);
  },
  parse: function e(t, r) {
    return jy(this, t, r, { callee: e });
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
    Un(this, "spa", e);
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
    return $s.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
}), Nh = /* @__PURE__ */ q("_ZodString", (e, t) => {
  Kc.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => wy(e, r, n, i);
}, /* @__PURE__ */ Qd({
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
    return this.check(/* @__PURE__ */ lo(...e));
  },
  max(...e) {
    return this.check(/* @__PURE__ */ wh(...e));
  },
  length(...e) {
    return this.check(/* @__PURE__ */ bh(...e));
  },
  nonempty(...e) {
    return this.check(/* @__PURE__ */ lo(1, ...e));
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
})), ek = /* @__PURE__ */ q("ZodString", (e, t) => {
  Kc.init(e, t), Nh.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ y_(sk, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ I_(ok, e));
  },
  jwt(e) {
    return this.check(/* @__PURE__ */ B_(kk, e));
  },
  emoji(e) {
    return this.check(/* @__PURE__ */ T_(lk, e));
  },
  guid(e) {
    return this.check(/* @__PURE__ */ k_(ak, e));
  },
  uuid(e) {
    return this.check(/* @__PURE__ */ S_(Da, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ x_(Da, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ A_(Da, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ E_(Da, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ O_(ck, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ P_(uk, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ M_(fk, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ N_(dk, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ $_(bk, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ H_(_k, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ z_(hk, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ C_(pk, e));
  },
  ipv4(e) {
    return this.check(/* @__PURE__ */ D_(mk, e));
  },
  ipv6(e) {
    return this.check(/* @__PURE__ */ L_(vk, e));
  },
  cidrv4(e) {
    return this.check(/* @__PURE__ */ R_(gk, e));
  },
  cidrv6(e) {
    return this.check(/* @__PURE__ */ F_(wk, e));
  },
  e164(e) {
    return this.check(/* @__PURE__ */ j_(yk, e));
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
function Fe(e) {
  return /* @__PURE__ */ __(ek, e);
}
var yt = /* @__PURE__ */ q("ZodStringFormat", (e, t) => {
  vt.init(e, t), Nh.init(e, t);
}), tk = /* @__PURE__ */ q("ZodISODateTime", (e, t) => {
  Sb.init(e, t), yt.init(e, t);
}), rk = /* @__PURE__ */ q("ZodISODate", (e, t) => {
  xb.init(e, t), yt.init(e, t);
}), nk = /* @__PURE__ */ q("ZodISOTime", (e, t) => {
  Ab.init(e, t), yt.init(e, t);
}), ik = /* @__PURE__ */ q("ZodISODuration", (e, t) => {
  Eb.init(e, t), yt.init(e, t);
}), sk = /* @__PURE__ */ q("ZodEmail", (e, t) => {
  cb.init(e, t), yt.init(e, t);
}), ak = /* @__PURE__ */ q("ZodGUID", (e, t) => {
  ob.init(e, t), yt.init(e, t);
}), Da = /* @__PURE__ */ q("ZodUUID", (e, t) => {
  lb.init(e, t), yt.init(e, t);
}), ok = /* @__PURE__ */ q("ZodURL", (e, t) => {
  mb.init(e, t), yt.init(e, t);
}), lk = /* @__PURE__ */ q("ZodEmoji", (e, t) => {
  vb.init(e, t), yt.init(e, t);
}), ck = /* @__PURE__ */ q("ZodNanoID", (e, t) => {
  gb.init(e, t), yt.init(e, t);
}), uk = /* @__PURE__ */ q("ZodCUID", (e, t) => {
  wb.init(e, t), yt.init(e, t);
}), fk = /* @__PURE__ */ q("ZodCUID2", (e, t) => {
  bb.init(e, t), yt.init(e, t);
}), dk = /* @__PURE__ */ q("ZodULID", (e, t) => {
  _b.init(e, t), yt.init(e, t);
}), hk = /* @__PURE__ */ q("ZodXID", (e, t) => {
  yb.init(e, t), yt.init(e, t);
}), pk = /* @__PURE__ */ q("ZodKSUID", (e, t) => {
  kb.init(e, t), yt.init(e, t);
}), mk = /* @__PURE__ */ q("ZodIPv4", (e, t) => {
  Ib.init(e, t), yt.init(e, t);
}), vk = /* @__PURE__ */ q("ZodIPv6", (e, t) => {
  Ob.init(e, t), yt.init(e, t);
}), gk = /* @__PURE__ */ q("ZodCIDRv4", (e, t) => {
  Pb.init(e, t), yt.init(e, t);
}), wk = /* @__PURE__ */ q("ZodCIDRv6", (e, t) => {
  Nb.init(e, t), yt.init(e, t);
}), bk = /* @__PURE__ */ q("ZodBase64", (e, t) => {
  zb.init(e, t), yt.init(e, t);
}), _k = /* @__PURE__ */ q("ZodBase64URL", (e, t) => {
  Db.init(e, t), yt.init(e, t);
}), yk = /* @__PURE__ */ q("ZodE164", (e, t) => {
  Lb.init(e, t), yt.init(e, t);
}), kk = /* @__PURE__ */ q("ZodJWT", (e, t) => {
  Fb.init(e, t), yt.init(e, t);
}), zh = /* @__PURE__ */ q("ZodNumber", (e, t) => {
  fh.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => by(e, r, n, i), e.isFinite = !0;
}, /* @__PURE__ */ Qd({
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
    return this.check(/* @__PURE__ */ of(e, t));
  },
  gte(e, t) {
    return this.check(/* @__PURE__ */ vl(e, t));
  },
  min(e, t) {
    return this.check(/* @__PURE__ */ vl(e, t));
  },
  lt(e, t) {
    return this.check(/* @__PURE__ */ af(e, t));
  },
  lte(e, t) {
    return this.check(/* @__PURE__ */ ml(e, t));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ ml(e, t));
  },
  int(e) {
    return this.check(gf(e));
  },
  safe(e) {
    return this.check(gf(e));
  },
  positive(e) {
    return this.check(/* @__PURE__ */ of(0, e));
  },
  nonnegative(e) {
    return this.check(/* @__PURE__ */ vl(0, e));
  },
  negative(e) {
    return this.check(/* @__PURE__ */ af(0, e));
  },
  nonpositive(e) {
    return this.check(/* @__PURE__ */ ml(0, e));
  },
  multipleOf(e, t) {
    return this.check(/* @__PURE__ */ lf(e, t));
  },
  step(e, t) {
    return this.check(/* @__PURE__ */ lf(e, t));
  },
  finite() {
    return this;
  }
}));
function Mn(e) {
  return /* @__PURE__ */ G_(zh, e);
}
var Sk = /* @__PURE__ */ q("ZodNumberFormat", (e, t) => {
  $b.init(e, t), zh.init(e, t);
});
function gf(e) {
  return /* @__PURE__ */ V_(Sk, e);
}
var xk = /* @__PURE__ */ q("ZodBoolean", (e, t) => {
  Hb.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => _y(e, r, n, i);
});
function Br(e) {
  return /* @__PURE__ */ K_(xk, e);
}
var Ak = /* @__PURE__ */ q("ZodUnknown", (e, t) => {
  jb.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => ky(e, r, n, i);
});
function fo() {
  return /* @__PURE__ */ J_(Ak);
}
var Ek = /* @__PURE__ */ q("ZodNever", (e, t) => {
  Bb.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => yy(e, r, n, i);
});
function Ik(e) {
  return /* @__PURE__ */ Y_(Ek, e);
}
var Tk = /* @__PURE__ */ q("ZodArray", (e, t) => {
  Do(), Zb.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => Iy(e, r, n, i), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ lo(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ lo(1, e));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ wh(e, t));
  },
  length(e, t) {
    return this.check(/* @__PURE__ */ bh(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function gr(e, t) {
  return /* @__PURE__ */ cy(Tk, e, t);
}
var Ok = /* @__PURE__ */ q("ZodObject", (e, t) => {
  Do(), Vb.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ty(e, r, n, i), qg(e, "shape", (r) => r._zod.def.shape, !1);
}, {
  keyof() {
    return ho(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(lr(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(lr(this._zod.def, { catchall: fo() }));
  },
  loose() {
    return this.clone(lr(this._zod.def, { catchall: fo() }));
  },
  strict() {
    return this.clone(lr(this._zod.def, { catchall: Ik() }));
  },
  strip() {
    return this.clone(lr(this._zod.def, { catchall: void 0 }));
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
    return zg(this, e);
  },
  omit(e) {
    return Cg(this, e);
  },
  partial(...e) {
    return ju(Ch, this, e[0]);
  },
  exactPartial(...e) {
    return ju(Dh, this, e[0], "exactPartial");
  },
  required(...e) {
    return Fg(Lh, this, e[0]);
  }
});
function Ct(e, t) {
  const r = {
    type: "object",
    shape: e ?? {},
    ..._e(t)
  };
  return new Ok(r);
}
var Pk = /* @__PURE__ */ q("ZodUnion", (e, t) => {
  Kb.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => Oy(e, r, n, i), e.options = t.options;
});
function Mk(e, t) {
  return new Pk({
    type: "union",
    options: e,
    ..._e(t)
  });
}
var Nk = /* @__PURE__ */ q("ZodIntersection", (e, t) => {
  Jb.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => Py(e, r, n, i);
});
function zk(e, t) {
  return new Nk({
    type: "intersection",
    left: e,
    right: t
  });
}
var wf = /* @__PURE__ */ q("ZodRecord", (e, t) => {
  Do(), Yb.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ny(e, r, n, i), e.keyType = t.keyType, e.valueType = t.valueType;
});
function Lo(e, t, r) {
  return !t || !t._zod ? new wf({
    type: "record",
    keyType: Fe(),
    valueType: e,
    ..._e(t)
  }) : new wf({
    type: "record",
    keyType: e,
    valueType: t,
    ..._e(r)
  });
}
var Xl = /* @__PURE__ */ q("ZodEnum", (e, t) => {
  Xb.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (n, i, s) => Sy(e, n, i, s), e.enum = t.entries, e.options = [...e._zod.values];
  const r = new Set(Object.keys(t.entries));
  e.extract = (n, i) => {
    const s = {};
    for (const a of n) if (r.has(a)) s[a] = t.entries[a];
    else throw new Error(`Key ${a} not found in enum`);
    return new Xl({
      ...t,
      checks: [],
      ..._e(i),
      entries: s
    });
  }, e.exclude = (n, i) => {
    const s = { ...t.entries };
    for (const a of n) if (r.has(a)) delete s[a];
    else throw new Error(`Key ${a} not found in enum`);
    return new Xl({
      ...t,
      checks: [],
      ..._e(i),
      entries: s
    });
  };
});
function ho(e, t) {
  const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
  return new Xl({
    type: "enum",
    entries: r,
    ..._e(t)
  });
}
var Ck = /* @__PURE__ */ q("ZodLiteral", (e, t) => {
  Qb.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => xy(e, r, n, i), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
    if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
    return t.values[0];
  } });
});
function Ql(e, t) {
  return new Ck({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ..._e(t)
  });
}
var Dk = /* @__PURE__ */ q("ZodTransform", (e, t) => {
  Do(), e_.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ey(e, r, n, i), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new eh(e.constructor.name);
    r.addIssue = (s) => {
      if (typeof s == "string") r.issues.push(ca(s, r.value, t));
      else {
        const a = s;
        a.fatal && (a.continue = !1), a.code ?? (a.code = "custom"), "input" in a || (a.input = r.value), a.inst ?? (a.inst = e), r.issues.push(ca(a));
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
var Ch = /* @__PURE__ */ q("ZodOptional", (e, t) => {
  ph.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => Mh(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function bf(e) {
  return new Ch({
    type: "optional",
    innerType: e
  });
}
var Dh = /* @__PURE__ */ q("ZodExactOptional", (e, t) => {
  t_.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => Mh(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Rk(e) {
  return new Dh({
    type: "optional",
    innerType: e
  });
}
var Fk = /* @__PURE__ */ q("ZodNullable", (e, t) => {
  r_.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => zy(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function _f(e) {
  return new Fk({
    type: "nullable",
    innerType: e
  });
}
var $k = /* @__PURE__ */ q("ZodDefault", (e, t) => {
  n_.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => Dy(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Hk(e, t) {
  return new $k({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Vd(t);
    }
  });
}
var jk = /* @__PURE__ */ q("ZodPrefault", (e, t) => {
  i_.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ly(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Bk(e, t) {
  return new jk({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Vd(t);
    }
  });
}
var Lh = /* @__PURE__ */ q("ZodNonOptional", (e, t) => {
  s_.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => Cy(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Wk(e, t) {
  return new Lh({
    type: "nonoptional",
    innerType: e,
    ..._e(t)
  });
}
var Uk = /* @__PURE__ */ q("ZodCatch", (e, t) => {
  a_.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ry(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function Zk(e, t) {
  return new Uk({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : Vg(t)
  });
}
var qk = /* @__PURE__ */ q("ZodPipe", (e, t) => {
  o_.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => Fy(e, r, n, i), e.in = t.in, e.out = t.out;
});
function yf(e, t) {
  return new qk({
    type: "pipe",
    in: e,
    out: t
  });
}
var Gk = /* @__PURE__ */ q("ZodReadonly", (e, t) => {
  l_.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => $y(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Vk(e) {
  return new Gk({
    type: "readonly",
    innerType: e
  });
}
var Kk = /* @__PURE__ */ q("ZodCustom", (e, t) => {
  c_.init(e, t), _t.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ay(e, r, n, i);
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
function ec(e) {
  return Qk.find((t) => t.id === e) || null;
}
function Rh(e) {
  if (!e || e.length > 1024 || e.startsWith("/") || e.endsWith("/") || /[\u0000-\u001f\u007f\\]/.test(e) || /^[A-Za-z]:/.test(e)) return !1;
  for (const t of e.split("/"))
    if (!t || t === "." || t === ".." || new TextEncoder().encode(t).length > 255) return !1;
  return !0;
}
var un = Fe().refine((e) => Rh(e), { message: "Path must be a safe relative package path." }).refine((e) => e.startsWith("app/"), { message: "Application paths must be under app/." }), Fh = Ct({
  html: un.optional(),
  module: un.optional(),
  worker: un.optional(),
  variant: Lo(Fe().min(1).max(64), Ct({
    html: un.optional(),
    module: un.optional()
  })).optional()
}).refine((e) => !!(e.html || e.module || e.worker || e.variant && Object.keys(e.variant).length), { message: "Entry must define html, module, worker or at least one variant." }), r0 = Ct({
  format: Ql("hmng"),
  formatVersion: Mn().int().min(1),
  id: Fe().regex(/^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/, "Invalid application id.").min(3).max(128),
  name: Fe().min(1).max(60),
  version: Fe().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, "Invalid semantic version."),
  description: Fe().max(200).optional(),
  author: Fe().max(80).optional(),
  license: Fe().max(40).optional(),
  homepage: Fe().url().optional(),
  icon: un.optional(),
  category: ho(e0).optional(),
  createdAt: Fe().optional(),
  entry: Fh,
  runtimes: gr(Fe().min(1).max(48)).min(1),
  requiredRuntimes: gr(Fe().min(1).max(48)).optional(),
  window: Ct({
    width: Mn().int().min(160).max(8192).optional(),
    height: Mn().int().min(160).max(8192).optional(),
    minWidth: Mn().int().min(120).max(8192).optional(),
    minHeight: Mn().int().min(120).max(8192).optional(),
    resizable: Br().optional()
  }).optional(),
  permissions: gr(ho(Xk)).default([]),
  network: Ct({ allowedHosts: gr(Fe().min(1).max(253)).max(64).optional() }).optional(),
  capabilities: Ct({ wasm: Ct({
    gc: Br().optional(),
    simd: Br().optional(),
    threads: Br().optional(),
    exceptions: Br().optional(),
    componentModel: Br().optional()
  }).optional() }).optional(),
  compatibility: Ct({ minRuntime: Fe().optional() }).optional(),
  imports: Lo(Fe().min(1).max(120), Fe().min(1).max(120)).optional(),
  dependencies: gr(Ct({
    name: Fe().min(1).max(120),
    version: Fe().max(60).optional(),
    shared: Br().optional(),
    bundled: Br().optional()
  })).optional(),
  source: Ct({
    languages: gr(Fe()).optional(),
    adapters: gr(Fe()).optional()
  }).optional(),
  build: Ct({
    compiler: Fe().optional(),
    compilerVersion: Fe().optional(),
    builtAt: Fe().optional()
  }).optional(),
  signature: Ct({ path: un.or(Ql("META-INF/signature.json")).optional() }).optional(),
  update: Ct({
    feed: Fe().optional(),
    channel: Fe().optional()
  }).optional()
}).catchall(fo()), n0 = Ct({
  id: Fe().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/, "Invalid module id."),
  type: ho(t0),
  path: un,
  language: Fe().max(40).optional(),
  entry: Br().optional(),
  dependencies: gr(Fe().min(1).max(120)).optional(),
  features: Lo(Fe(), Br()).optional(),
  integrity: Fe().regex(/^sha256-[0-9a-f]{64}$/).optional()
}).catchall(fo()), i0 = Ct({
  path: un,
  mediaType: Fe().min(1).max(120),
  size: Mn().int().min(0).optional()
}), s0 = Ct({
  format: Mn().int().min(1),
  entry: Fh,
  modules: gr(n0).default([]),
  assets: gr(i0).default([]),
  packages: gr(Fe().min(1)).default([])
}), a0 = Ct({
  algorithm: Ql("sha256"),
  files: Lo(Fe(), Ct({
    size: Mn().int().min(0),
    sha256: Fe().regex(/^[0-9a-f]{64}$/)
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
function Ro(e) {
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
  const r = Ro(t);
  return /^(text\/|application\/(json|xml|javascript))/.test(r) || r === "image/svg+xml";
}
var c0 = new TextEncoder(), u0 = new TextDecoder("utf-8", { fatal: !1 });
function kf(e) {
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
function ua(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode.apply(null, Array.from(e.subarray(n, n + 32768)));
  return btoa(t);
}
function po(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++) r[n] = t.charCodeAt(n);
  return r;
}
var pA = (() => {
  const e = /* @__PURE__ */ new Uint32Array(256);
  for (let t = 0; t < 256; t++) {
    let r = t;
    for (let n = 0; n < 8; n++) r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
    e[t] = r >>> 0;
  }
  return e;
})();
async function Sf(e) {
  const t = globalThis.crypto?.subtle;
  if (!t) throw new te("HMNG_INTEGRITY", "SHA-256 is not available in this environment.");
  const r = new Uint8Array(e.byteLength);
  r.set(e);
  const n = await t.digest("SHA-256", r.buffer);
  return f0(new Uint8Array(n));
}
function d0(e, t = "path") {
  if (!Rh(e)) throw new te("HMNG_UNSAFE_PATH", `Unsafe ${t}: "${e}".`);
}
function xf(e) {
  const t = [];
  for (const r of e.replace(/\\/g, "/").split("/"))
    if (!(!r || r === "."))
      if (r === "..") {
        if (!t.length) return "";
        t.pop();
      } else t.push(r);
  return t.join("/");
}
function $h(e, t) {
  if (t.startsWith("/")) return xf("app/" + t.replace(/^\/+/, ""));
  const r = e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "";
  return xf(r ? `${r}/${t}` : t);
}
function Af(e) {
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
var cr = Uint8Array, $i = Uint16Array, p0 = Int32Array, Hh = new cr([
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
]), jh = new cr([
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
]), m0 = new cr([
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
]), Bh = function(e, t) {
  for (var r = new $i(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
  for (var i = new p0(r[30]), n = 1; n < 30; ++n) for (var s = r[n]; s < r[n + 1]; ++s) i[s] = s - r[n] << 5 | n;
  return {
    b: r,
    r: i
  };
}, Wh = Bh(Hh, 2), Uh = Wh.b, v0 = Wh.r;
Uh[28] = 258, v0[258] = 28;
var Zh = Bh(jh, 0), g0 = Zh.b, mA = Zh.r, tc = new $i(32768);
for (var dt = 0; dt < 32768; ++dt) {
  var En = (dt & 43690) >> 1 | (dt & 21845) << 1;
  En = (En & 52428) >> 2 | (En & 13107) << 2, En = (En & 61680) >> 4 | (En & 3855) << 4, tc[dt] = ((En & 65280) >> 8 | (En & 255) << 8) >> 1;
}
var Js = (function(e, t, r) {
  for (var n = e.length, i = 0, s = new $i(t); i < n; ++i) e[i] && ++s[e[i] - 1];
  var a = new $i(t);
  for (i = 1; i < t; ++i) a[i] = a[i - 1] + s[i - 1] << 1;
  var o;
  if (r) {
    o = new $i(1 << t);
    var c = 15 - t;
    for (i = 0; i < n; ++i) if (e[i])
      for (var u = i << 4 | e[i], f = t - e[i], d = a[e[i] - 1]++ << f, h = d | (1 << f) - 1; d <= h; ++d) o[tc[d] >> c] = u;
  } else
    for (o = new $i(n), i = 0; i < n; ++i) e[i] && (o[i] = tc[a[e[i] - 1]++] >> 15 - e[i]);
  return o;
}), va = new cr(288);
for (var dt = 0; dt < 144; ++dt) va[dt] = 8;
for (var dt = 144; dt < 256; ++dt) va[dt] = 9;
for (var dt = 256; dt < 280; ++dt) va[dt] = 7;
for (var dt = 280; dt < 288; ++dt) va[dt] = 8;
var qh = new cr(32);
for (var dt = 0; dt < 32; ++dt) qh[dt] = 5;
var w0 = /* @__PURE__ */ Js(va, 9, 1), b0 = /* @__PURE__ */ Js(qh, 5, 1), gl = function(e) {
  for (var t = e[0], r = 1; r < e.length; ++r) e[r] > t && (t = e[r]);
  return t;
}, Er = function(e, t, r) {
  var n = t / 8 | 0;
  return (e[n] | e[n + 1] << 8) >> (t & 7) & r;
}, wl = function(e, t) {
  var r = t / 8 | 0;
  return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (t & 7);
}, _0 = function(e) {
  return (e + 7) / 8 | 0;
}, Xc = function(e, t, r) {
  return (t == null || t < 0) && (t = 0), (r == null || r > e.length) && (r = e.length), new cr(e.subarray(t, r));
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
], ar = function(e, t, r) {
  var n = new Error(t || y0[e]);
  if (n.code = e, Error.captureStackTrace && Error.captureStackTrace(n, ar), !r) throw n;
  return n;
}, k0 = function(e, t, r, n) {
  var i = e.length, s = n ? n.length : 0, a = i * 8, o = !r, c = t.i, u = o || c != 2, f = t.f || 0, d = t.p || 0, h = t.b || 0, p = t.l, m = t.d, g = t.m, v = t.n;
  if (!i || f && !p) return o ? new cr(0) : r.subarray(0, t.b || 0);
  o && (r = new cr(i * 3));
  var y = function(kt) {
    var Te = r.length;
    if (kt > Te) {
      var Re = new cr(Math.max(Te * 2, kt));
      Re.set(r), r = Re;
    }
  };
  do {
    if (!p) {
      f = Er(e, d, 1);
      var S = Er(e, d + 1, 3);
      if (d += 3, S)
        if (S == 1) p = w0, m = b0, g = 9, v = 5;
        else if (S == 2) {
          var O = Er(e, d, 31) + 257, T = Er(e, d + 10, 15) + 4, H = O + Er(e, d + 5, 31) + 1;
          d += 14;
          for (var D = new cr(H), j = new cr(19), G = 0; G < T; ++G) j[m0[G]] = Er(e, d + G * 3, 7);
          d += T * 3;
          for (var he = gl(j), le = (1 << he) - 1, Z = Js(j, he, 1), G = 0; G < H; ) {
            var oe = Z[Er(e, d, le)];
            d += oe & 15;
            var _ = oe >> 4;
            if (_ < 16) D[G++] = _;
            else {
              var re = 0, Ae = 0;
              for (_ == 16 ? (Ae = 3 + Er(e, d, 3), d += 2, re = D[G - 1]) : _ == 17 ? (Ae = 3 + Er(e, d, 7), d += 3) : _ == 18 && (Ae = 11 + Er(e, d, 127), d += 7); Ae--; ) D[G++] = re;
            }
          }
          var Ie = D.subarray(0, O), se = D.subarray(O);
          g = gl(Ie), v = gl(se), p = Js(Ie, g, 1), m = Js(se, v, 1);
        } else ar(1);
      else {
        var _ = _0(d) + 4, I = e[_ - 4] | e[_ - 3] << 8, x = _ + I;
        if (x > i) {
          c && ar(0);
          break;
        }
        u && y(h + I), r.set(e.subarray(_, Math.min(x, _ + r.length - h)), h), t.b = h += I, t.p = d = x * 8, t.f = f;
        continue;
      }
      if (d > a) {
        c && ar(0);
        break;
      }
    }
    u && y(h + 131072);
    for (var F = (1 << g) - 1, ne = (1 << v) - 1, me = d; ; me = d) {
      var re = p[wl(e, d) & F], de = re >> 4;
      if (d += re & 15, d > a) {
        c && ar(0);
        break;
      }
      if (re || ar(2), de < 256) r[h++] = de;
      else if (de == 256) {
        me = d, p = null;
        break;
      } else {
        var Oe = de - 254;
        if (de > 264) {
          var G = de - 257, ce = Hh[G];
          Oe = Er(e, d, (1 << ce) - 1) + Uh[G], d += ce;
        }
        var Ee = m[wl(e, d) & ne], Pe = Ee >> 4;
        Ee || ar(3), d += Ee & 15;
        var se = g0[Pe];
        if (Pe > 3) {
          var ce = jh[Pe];
          se += wl(e, d) & (1 << ce) - 1, d += ce;
        }
        if (d > a) {
          c && ar(0);
          break;
        }
        u && y(h + 131072);
        var Le = h + Oe;
        if (h < se) {
          var it = s - se, tt = Math.min(se, Le);
          for (it + h < 0 && ar(3); h < tt; ++h) r[h] = n[it + h];
        }
        for (; h < Le; ++h) r[h] = r[h - se];
      }
    }
    t.l = p, t.p = me, t.b = h, t.f = f, p && (f = 1, t.m = g, t.d = m, t.n = v);
  } while (!f && (u || h < r.length));
  return h != r.length && o ? Xc(r, 0, h) : r.subarray(0, h);
}, S0 = /* @__PURE__ */ new cr(0), qr = function(e, t) {
  return e[t] | e[t + 1] << 8;
}, br = function(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, Ys = function(e, t) {
  return br(e, t) + br(e, t + 4) * 4294967296;
};
function x0(e, t) {
  return k0(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var rc = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), A0 = 0;
try {
  rc.decode(S0, { stream: !0 }), A0 = 1;
} catch {
}
var E0 = function(e) {
  for (var t = "", r = 0; ; ) {
    var n = e[r++], i = (n > 127) + (n > 223) + (n > 239);
    if (r + i > e.length) return {
      s: t,
      r: Xc(e, r - 1)
    };
    i ? i == 3 ? (n = ((n & 15) << 18 | (e[r++] & 63) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) - 65536, t += String.fromCharCode(55296 | n >> 10, 56320 | n & 1023)) : i & 1 ? t += String.fromCharCode((n & 31) << 6 | e[r++] & 63) : t += String.fromCharCode((n & 15) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) : t += String.fromCharCode(n);
  }
};
function Ef(e, t) {
  if (t) {
    for (var r = "", n = 0; n < e.length; n += 16384) r += String.fromCharCode.apply(null, e.subarray(n, n + 16384));
    return r;
  } else {
    if (rc) return rc.decode(e);
    var i = E0(e), s = i.s, r = i.r;
    return r.length && ar(8), s;
  }
}
var I0 = function(e, t) {
  return t + 30 + qr(e, t + 26) + qr(e, t + 28);
}, T0 = function(e, t, r) {
  return t ? Ef(e) : r ? r(e) : Ef(e, !0);
}, O0 = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
}, P0 = function(e, t, r) {
  var n = qr(e, t + 28), i = qr(e, t + 30), s = T0(e.subarray(t + 46, t + 46 + n), qr(e, t + 8) & 2048, r), a = t + 46 + n, o = M0(e, a, i, br(e, t + 20), br(e, t + 24), br(e, t + 42)), c = o[0], u = o[1], f = o[2];
  return [
    qr(e, t + 10),
    O0(br(e, t + 12)),
    c,
    u,
    s,
    a + i + qr(e, t + 32),
    br(e, t + 38),
    f
  ];
}, M0 = function(e, t, r, n, i, s) {
  var a = n == 4294967295, o = i == 4294967295, c = s == 4294967295, u = t + r;
  if (a + o + c) {
    for (; t + 4 < u; t += 4 + qr(e, t + 2)) if (qr(e, t) == 1) return [
      a ? Ys(e, t + 4 + 8 * o) : n,
      o ? Ys(e, t + 4) : i,
      c ? Ys(e, t + 4 + 8 * (o + a)) : s,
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
function N0(e, t) {
  for (var r = /* @__PURE__ */ Object.create(null), n = e.length, i = n - 22; br(e, i) != 101010256; --i) (i < 0 || n - i > 65558) && ar(13);
  var s = qr(e, i + 8), a = br(e, i + 16);
  if (br(e, i - 20) == 117853008) {
    var o = Ys(e, i - 12);
    br(e, o) == 101075792 && (s = br(e, o + 32), a = Ys(e, o + 48));
  }
  if (!s) return r;
  for (var c = t && t.filter, u = t && t.filenameDecoder, f = 0; f < s; ++f) {
    var d = P0(e, a, u), h = d[0], p = d[1], m = d[2], g = d[3], v = d[4], y = d[5], S = d[6], _ = I0(e, d[7]);
    a = y, (a > n || _ + m > n || h == 8 && g > m * 1032) && ar(13), (!c || c({
      name: v,
      compression: h,
      mtime: p,
      attrs: S,
      size: m,
      originalSize: g
    })) && (h ? h == 8 ? r[v] = x0(e.subarray(_, _ + m), { out: new cr(g) }) : ar(14, "unknown compression type " + h) : r[v] = Xc(e, _, _ + m));
  }
  return r;
}
var Qc = {
  maxEntries: 4096,
  maxFileSize: 134217728,
  maxTotalSize: 402653184,
  maxRatio: 200,
  maxPackageSize: 536870912,
  maxManifestSize: 2097152
}, z0 = 101010256, C0 = 33639248, D0 = 67324752;
function Jt(e, t) {
  return e.getUint16(t, !0);
}
function In(e, t) {
  return e.getUint32(t, !0);
}
function L0(e, t = Qc) {
  if (!(e instanceof Uint8Array)) throw new te("HMNG_BAD_ZIP", "The package is not a byte buffer.");
  if (e.length < 22) throw new te("HMNG_BAD_ZIP", "The file is too small to be an HMNG package.");
  if (e.length > t.maxPackageSize) throw new te("HMNG_TOO_LARGE", `The package is ${(e.length / 1048576).toFixed(1)} MB; the limit is ${Math.round(t.maxPackageSize / 1048576)} MB.`);
  const r = new DataView(e.buffer, e.byteOffset, e.byteLength), n = Math.max(0, e.length - 65557);
  let i = -1;
  for (let y = e.length - 22; y >= n; y--) if (r.getUint32(y, !0) === z0) {
    const S = Jt(r, y + 20);
    if (y + 22 + S === e.length) {
      i = y;
      break;
    }
  }
  if (i < 0) throw new te("HMNG_BAD_ZIP", "The file is not a ZIP-compatible HMNG package.");
  const s = Jt(r, i + 4), a = Jt(r, i + 6), o = Jt(r, i + 8), c = Jt(r, i + 10), u = In(r, i + 12), f = In(r, i + 16);
  if (s !== 0 || a !== 0 || o !== c) throw new te("HMNG_BAD_ZIP", "Multi-disk archives are not supported.");
  if (c === 65535 || f === 4294967295 || u === 4294967295) throw new te("HMNG_BAD_ZIP", "ZIP64 archives are not supported. Rebuild the package without ZIP64.");
  if (c > t.maxEntries) throw new te("HMNG_TOO_LARGE", `The package has ${c} entries; the limit is ${t.maxEntries}.`);
  if (f + u > i) throw new te("HMNG_BAD_ZIP", "The ZIP central directory is outside the file.");
  const d = [], h = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let m = f, g = 0;
  const v = new TextDecoder("utf-8", { fatal: !0 });
  for (let y = 0; y < c; y++) {
    if (m + 46 > e.length || In(r, m) !== C0) throw new te("HMNG_BAD_ZIP", "The ZIP central directory is damaged.");
    const S = Jt(r, m + 8), _ = Jt(r, m + 10), I = In(r, m + 16), x = In(r, m + 20), O = In(r, m + 24), T = Jt(r, m + 28), H = Jt(r, m + 30), D = Jt(r, m + 32), j = In(r, m + 42);
    if (m + 46 + T + H + D > e.length) throw new te("HMNG_BAD_ZIP", "The ZIP central directory entry is truncated.");
    let G;
    try {
      G = v.decode(e.subarray(m + 46, m + 46 + T));
    } catch {
      throw new te("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (S & 1) throw new te("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${G}".`);
    if (_ !== 0 && _ !== 8) throw new te("HMNG_UNSUPPORTED_METHOD", `Unsupported compression method ${_} for "${G}".`);
    if (x === 4294967295 || O === 4294967295 || j === 4294967295) throw new te("HMNG_BAD_ZIP", "ZIP64 entries are not supported.");
    if (d0(G, "archive entry path"), h.has(G)) throw new te("HMNG_DUPLICATE_ENTRY", `Duplicate archive entry: "${G}".`);
    const he = G.toLowerCase();
    if (p.has(he)) throw new te("HMNG_DUPLICATE_ENTRY", `Archive entries differ only by case: "${G}".`);
    if (h.add(G), p.add(he), O > t.maxFileSize) throw new te("HMNG_TOO_LARGE", `Entry "${G}" is too large (${O} bytes).`);
    if (x > e.length) throw new te("HMNG_BAD_ZIP", `Entry "${G}" has an invalid compressed size.`);
    if (_ !== 0 && O > 0) {
      const Ie = O / Math.max(x, 1);
      if (Ie > t.maxRatio) throw new te("HMNG_TOO_LARGE", `Entry "${G}" exceeds the maximum compression ratio (${Math.round(Ie)}:1).`);
    }
    if (g += O, g > t.maxTotalSize) throw new te("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
    if (j + 30 > e.length || In(r, j) !== D0) throw new te("HMNG_BAD_ZIP", `The local header for "${G}" is damaged.`);
    const le = Jt(r, j + 6), Z = Jt(r, j + 8), oe = Jt(r, j + 26), re = Jt(r, j + 28);
    if (le & 1) throw new te("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${G}".`);
    if (Z !== _) throw new te("HMNG_BAD_ZIP", `Compression method mismatch for "${G}".`);
    if (j + 30 + oe + re > e.length) throw new te("HMNG_BAD_ZIP", `The local header for "${G}" is truncated.`);
    let Ae;
    try {
      Ae = v.decode(e.subarray(j + 30, j + 30 + oe));
    } catch {
      throw new te("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (Ae !== G) throw new te("HMNG_BAD_ZIP", `Local and central entry names differ for "${G}".`);
    if (j + 30 + oe + re + x > e.length) throw new te("HMNG_BAD_ZIP", `Entry "${G}" data extends past the end of the file.`);
    d.push({
      name: G,
      flags: S,
      method: _,
      crc32: I,
      compressedSize: x,
      uncompressedSize: O,
      localHeaderOffset: j
    }), m += 46 + T + H + D;
  }
  return {
    entries: d,
    totalUncompressed: g
  };
}
function R0(e, t, r = Qc) {
  let n;
  try {
    n = N0(e);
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
async function mi(e, t = {}) {
  const r = {
    ...Qc,
    ...t.limits || {}
  }, n = L0(e, r), i = n.entries.map((Z) => Z.name);
  if (i[0] !== "mimetype") throw new te("HMNG_BAD_MIMETYPE", 'The first archive entry must be "mimetype".');
  if (n.entries[0].method !== 0) throw new te("HMNG_BAD_MIMETYPE", 'The "mimetype" entry must be stored without compression.');
  for (const Z of i) if (!F0.test(Z)) throw new te("HMNG_UNKNOWN_ENTRY", `Unknown top-level entry in package: "${Z}".`);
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
  } catch (Z) {
    throw new te("HMNG_MANIFEST_INVALID", `"hmng.json" is not valid JSON: ${Z instanceof Error ? Z.message : String(Z)}`);
  }
  if (!c || typeof c != "object" || Array.isArray(c)) throw new te("HMNG_MANIFEST_INVALID", "The manifest must be a JSON object.");
  const u = Number(c.formatVersion);
  if (Number.isFinite(u) && u > 1) throw new te("HMNG_UNSUPPORTED_VERSION", `Unsupported HMNG format version ${u}. This runtime supports version 1.`);
  const f = o0(c);
  if (!f.ok || !f.manifest) throw new te("HMNG_MANIFEST_INVALID", `The manifest is not valid: ${f.errors.join("; ")}`);
  const d = f.manifest;
  for (const Z of Za(d.entry)) if (!s[Z]) throw new te("HMNG_MISSING_ENTRY", `The entry file is missing: "${Z}".`);
  if (d.icon && !s[d.icon]) throw new te("HMNG_MISSING_ENTRY", `The icon file is missing: "${d.icon}".`);
  const h = s["index/modules.json"];
  let p;
  try {
    p = JSON.parse(Or(h));
  } catch (Z) {
    throw new te("HMNG_INDEX_INVALID", `"index/modules.json" is not valid JSON: ${Z instanceof Error ? Z.message : String(Z)}`);
  }
  const m = s0.safeParse(p);
  if (!m.success) throw new te("HMNG_INDEX_INVALID", `The module index is not valid: ${m.error.issues.map((Z) => Z.message).join("; ")}`);
  const g = m.data;
  if (!$0(g.entry, d.entry)) throw new te("HMNG_INDEX_INVALID", "The module index entry does not match the manifest entry.");
  const v = /* @__PURE__ */ new Set();
  for (const Z of g.modules) {
    if (v.has(Z.id)) throw new te("HMNG_INDEX_INVALID", `Duplicate module id in the index: "${Z.id}".`);
    if (v.add(Z.id), !s[Z.path]) throw new te("HMNG_INDEX_INVALID", `Index module file is missing: "${Z.path}".`);
  }
  for (const Z of g.assets) if (!s[Z.path]) throw new te("HMNG_INDEX_INVALID", `Index asset file is missing: "${Z.path}".`);
  const y = new Set(Za(g.entry));
  for (const Z of Za(d.entry)) if (!y.has(Z)) throw new te("HMNG_INDEX_INVALID", `The index does not list the entry file "${Z}".`);
  const S = new Set(g.packages);
  for (const Z of Object.keys(d.imports || {})) if (!S.has(Z)) throw new te("HMNG_INDEX_INVALID", `The index packages list must include "${Z}".`);
  const _ = s["integrity.json"];
  let I;
  try {
    I = JSON.parse(Or(_));
  } catch (Z) {
    throw new te("HMNG_INTEGRITY", `"integrity.json" is not valid JSON: ${Z instanceof Error ? Z.message : String(Z)}`);
  }
  const x = a0.safeParse(I);
  if (!x.success) throw new te("HMNG_INTEGRITY", "The integrity record is not valid.");
  const O = x.data, T = i.filter((Z) => Z !== "mimetype" && Z !== "integrity.json" && !Z.startsWith("META-INF/"));
  for (const Z of T) {
    const oe = O.files[Z];
    if (!oe) throw new te("HMNG_INTEGRITY", `No integrity record for "${Z}".`);
    const re = s[Z];
    if (oe.size !== re.byteLength) throw new te("HMNG_INTEGRITY", `Size mismatch for "${Z}".`);
    if (await Sf(re) !== oe.sha256) throw new te("HMNG_INTEGRITY", `Checksum mismatch for "${Z}". The package is corrupted or was changed.`);
  }
  for (const Z of Object.keys(O.files)) if (!T.includes(Z)) throw new te("HMNG_INTEGRITY", `The integrity record lists an unexpected file "${Z}".`);
  const H = await Sf(_), D = [];
  let j = !1, G = null, he, le;
  if (d.signature) {
    j = !0;
    const Z = d.signature.path || "META-INF/signature.json", oe = s[Z];
    if (!oe) throw new te("HMNG_SIGNATURE_INVALID", `The signature file "${Z}" is missing.`);
    let re;
    try {
      re = JSON.parse(Or(oe));
    } catch {
      throw new te("HMNG_SIGNATURE_INVALID", "The signature file is not valid JSON.");
    }
    if (re.algorithm !== "Ed25519") throw new te("HMNG_SIGNATURE_INVALID", `Unsupported signature algorithm "${String(re.algorithm)}".`);
    if (!re.publicKey || !re.signature) throw new te("HMNG_SIGNATURE_INVALID", "The signature record is incomplete.");
    if (he = typeof re.publisher == "string" ? re.publisher : void 0, le = typeof re.keyId == "string" ? re.keyId : void 0, t.verifySignature !== !1) {
      const Ae = globalThis.crypto?.subtle;
      let Ie = null;
      try {
        if (!Ae) throw new Error("WebCrypto is not available.");
        const se = po(re.publicKey), F = po(re.signature), ne = await Ae.importKey("raw", se, { name: "Ed25519" }, !1, ["verify"]);
        Ie = await Ae.verify("Ed25519", ne, F, _);
      } catch (se) {
        const F = se instanceof Error ? se.message : String(se);
        if (/not supported|unsupported|NotSupported|unrecognized|invalid algorithm|unknown/i.test(F) || !Ae)
          Ie = null, D.push("Ed25519 signature verification is not supported by this browser. The package is signed but its publisher could not be verified here.");
        else throw new te("HMNG_SIGNATURE_INVALID", `The package signature is not valid: ${F}`);
      }
      if (Ie === !1) throw new te("HMNG_SIGNATURE_INVALID", "The package signature is not valid.");
      G = Ie;
    }
  }
  return {
    manifest: d,
    files: s,
    moduleIndex: g,
    integrity: O,
    contentHash: H,
    signed: j,
    signatureValid: G,
    publisher: he,
    keyId: le,
    warnings: D
  };
}
var eu = [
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
], Gh = new Set(eu.map((e) => e.id)), If = [
  "browser",
  "files",
  "editor",
  "console"
], H0 = [
  "browser",
  "files",
  "console",
  "settings"
], j0 = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
];
function Vh(e) {
  return e.runtime === "builtin" && e.component ? e.id === "browser" ? "HummingWeb" : e.component.charAt(0).toUpperCase() + e.component.slice(1) : e.id.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app";
}
function nc(e, t = !1) {
  if (!e) return "";
  const r = e.icon || e.iconFallback || `./assets/apps/${Vh(e)}/img/icon.png`;
  return t && e.runtime === "builtin" && /\/icon\.png$/i.test(r) ? r.replace(/\/icon\.png$/i, "/icon-humming.png") : r;
}
function B0(e) {
  if (!e) return "";
  const t = e.icon || e.iconFallback || `./assets/apps/${Vh(e)}/img/icon.png`;
  return e.runtime === "builtin" && /\/icon-humming\.png$/i.test(t) ? t.replace(/\/icon-humming\.png$/i, "/icon.png") : t;
}
var W0 = "hummingos.custom-apps.v1", Tf = "legacyCustomAppsMigratedV1", Kh = 524288, U0 = 4194304, Z0 = 64;
function Of(e) {
  return j0.includes(e) ? e : "Utilities";
}
function Pf(e, t) {
  const r = t[e];
  if (!r || r.byteLength > Kh) return "";
  const n = Ro(e);
  return /^image\//i.test(n) ? `data:${n};base64,${ua(r)}` : "";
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
    const t = await mi(e), r = t.manifest, n = this.registry.find(r.id) || null, i = new Set(n?.source === "installed" ? n.grantedPermissions || [] : []), s = n ? r.permissions.filter((a) => !i.has(a)) : [];
    return {
      manifest: r,
      declaredPermissions: r.permissions,
      icon: r.icon ? Pf(r.icon, t.files) : "",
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
      category: Of(e.category),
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
    const r = await mi(e), n = r.manifest;
    if (Gh.has(n.id)) throw new te("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const i = this.registry.find(n.id) || null;
    if (i && i.source === "builtin") throw new te("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const s = n.permissions, a = t.permissions ? s.filter((f) => t.permissions.includes(f)) : i?.grantedPermissions ? s.filter((f) => i.grantedPermissions.includes(f)) : s, o = n.icon ? Pf(n.icon, r.files) : "", c = this.recordFromManifest(n, o, e.byteLength, a, i, r.signed && r.signatureValid === !0, r.publisher), u = {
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
    const f = typeof e.icon == "string" && /^data:image\//i.test(e.icon) && e.icon.length < Kh ? e.icon : s?.icon || "", d = {
      id: c,
      name: r,
      description: String(e.description || "").trim().slice(0, 160) || "HTML application",
      icon: f,
      mark: r.charAt(0).toUpperCase() || "A",
      category: Of(e.category),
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
          const i = new Uint8Array(await n.arrayBuffer()), s = await mi(i), a = (r.grantedPermissions || []).filter((c) => s.manifest.permissions.includes(c)), o = this.recordFromManifest(s.manifest, r.icon || "", i.byteLength, a, r, s.signed && s.signatureValid === !0, s.publisher);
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
    if (!this.storage?.storePut || await this.storage.getSystemMetadata?.(Tf, !1) === !0) return 0;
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
    return await this.storage.setSystemMetadata?.(Tf, !0), e;
  }
}, La = "apps";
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
      const e = await this.storage.storeGetAll(La);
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
    return [...eu, ...this.installed.filter((e) => !Gh.has(e.id))];
  }
  find(e) {
    return this.getAll().find((t) => t.id === e);
  }
  async saveInstalled(e) {
    if (!this.storage?.storePut) throw new Error("Application storage is not available.");
    await this.storage.storePut(La, e);
    const t = this.installed.findIndex((r) => r.id === e.id);
    t >= 0 ? this.installed[t] = e : this.installed.push(e), this.installed.sort((r, n) => r.name.localeCompare(n.name));
  }
  async removeInstalled(e) {
    this.storage?.storeDelete && await this.storage.storeDelete(La, e), this.installed = this.installed.filter((t) => t.id !== e);
  }
  async listIncomplete() {
    if (!this.storage?.storeGetAll) return [];
    try {
      return (await this.storage.storeGetAll(La)).filter(Mf).filter((e) => e.status === "installing");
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
                                                                      ..`, Nf = "hummingos.terminal.fs.v1", Ft = "/home/hummingbird", qa = Ft + "/Workspace", Ur = [
  "/",
  "/home",
  Ft,
  qa,
  Ft + "/Downloads",
  Ft + "/Documents",
  Ft + "/Desktop",
  Ft + "/Pictures",
  Ft + "/Music",
  Ft + "/Videos",
  "/tmp",
  "/etc",
  "/usr",
  "/usr/bin",
  "/var",
  "/apps"
], zf = [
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
], Cf = 0;
function Y0() {
  return Cf += 1, Cf;
}
function X0() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function Df(e, t) {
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
  home = Ft;
  workspace = qa;
  baseDirs = Ur;
  commandNames = zf;
  startedAt = Date.now();
  vfs;
  environment;
  cwdPath = Ft;
  previousCwd = Ft;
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
      HOME: Ft,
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
    return Ur.includes(e) ? !0 : this.useSharedStorage() ? this.storageIndex.get(e) === "dir" || this.storageSynced === !1 && this.vfs.directories.includes(e) : this.vfs.directories.includes(e);
  }
  saveVfs() {
    if (this.vfs.history = this.vfs.history.slice(-300), this.useSharedStorage()) {
      const e = this.api.read("hummingos.terminal.fs.v1", {
        directories: [],
        files: {}
      }) || {}, t = Array.isArray(e.directories) ? e.directories : [], r = e.files && typeof e.files == "object" ? e.files : {};
      this.api.write(Nf, {
        directories: t,
        files: r,
        history: this.vfs.history
      });
      return;
    }
    this.api.write(Nf, {
      directories: this.vfs.directories,
      files: this.vfs.files,
      history: this.vfs.history
    });
  }
  resolvePath(e) {
    let t = String(e ?? "").trim() || this.cwdPath;
    t === "~" ? t = Ft : t.startsWith("~/") && (t = Ft + t.slice(1)), t = t.split("$HOME").join(Ft).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
      for (const n of Ur) this.parentPath(n) === e && t.set(this.baseName(n) + "/", "directory");
      for (const [n, i] of this.storageIndex)
        this.parentPath(n) === e && t.set(this.baseName(n) + (i === "dir" ? "/" : ""), i === "dir" ? "directory" : "file");
    } else
      for (const n of [...Ur, ...this.vfs.directories]) this.parentPath(n) === e && t.set(this.baseName(n) + "/", "directory");
    if (!r)
      for (const n of Object.keys(this.vfs.files)) this.parentPath(n) === e && t.set(this.baseName(n), "file");
    if (e === "/home/hummingbird/Workspace") for (const n of this.api.getFiles()) t.set(n.name, "file");
    return [...t].sort((n, i) => n[1] === i[1] ? n[0].localeCompare(i[0]) : n[1] === "directory" ? -1 : 1).map((n) => n[0]);
  }
  tokenize(e) {
    return (e.match(/"[^"]*"|'[^']*'|>>|>|[^\s]+/g) || []).map((t) => {
      let r = t;
      return (r.startsWith('"') && r.endsWith('"') || r.startsWith("'") && r.endsWith("'")) && (r = r.slice(1, -1)), r.split("$HOME").join(Ft).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
    if (!Ur.includes(e) && e !== "/") {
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
    if (r === "which" || r === "whereis") return i.map((a) => zf.includes(a) ? "/usr/bin/" + a : a + ": not found").join(`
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
      for (let S = 0; S < v.length; S++) v[S] = v[S].replace(/\s+$/, "");
      const y = Math.max(...v.map((S) => S.length)) + 4;
      return Array.from({ length: Math.max(v.length, g.length) }, (S, _) => (v[_] || "").padEnd(y) + (g[_] || "")).join(`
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
    const e = this.useSharedStorage(), t = new Set(Ur);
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
    const e = /* @__PURE__ */ new Set([Ft, "/tmp"]);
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
      u && c.push(Df(a === "hummingfetch" || a === "neofetch" ? "hummingfetch" : "result", u));
    } catch (u) {
      return c.push(Df("error", u instanceof Error ? u.message : String(u))), {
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
var Jh = /* @__PURE__ */ new Set([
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
]), Yh = /* @__PURE__ */ new Set([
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
]), d1 = {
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
function tu(e) {
  return String(e || "").replace(/\\/g, "/").split("/").filter(Boolean).pop() || "";
}
function ga(e) {
  const t = tu(e).toLowerCase();
  if (!t || t.startsWith(".") && t.indexOf(".", 1) === -1) return "";
  const r = t.lastIndexOf(".");
  return r > 0 ? t.slice(r + 1) : "";
}
function _i(e) {
  const t = tu(e).toLowerCase();
  return t ? t.startsWith(".") && [
    "env",
    "gitignore",
    "gitattributes",
    "dockerignore",
    "editorconfig",
    "profile",
    "bashrc",
    "zshrc"
  ].includes(t.slice(1)) || f1.has(t) || t.startsWith("readme.") || t.startsWith("license.") || t.startsWith("changelog.") ? !0 : Jh.has(ga(t)) : !1;
}
function h1(e) {
  return Yh.has(ga(e));
}
function ru(e, t = "file") {
  if (t === "dir") return "folder";
  const r = ga(e);
  if (u1.has(r)) return "app";
  if (Yh.has(r)) return "image";
  if (i1.has(r)) return "audio";
  if (s1.has(r)) return "video";
  if (a1.has(r)) return r === "hmng" ? "app" : "archive";
  if (r === "pdf") return "pdf";
  if (o1.has(r)) return "sheet";
  if (l1.has(r)) return "presentation";
  if (n1.has(r)) return "config";
  if (r1.has(r)) return "code";
  if (c1.has(r)) return "font";
  if (Jh.has(r)) return "text";
  const n = tu(e).toLowerCase();
  return n === "makefile" || n === "dockerfile" || n.endsWith(".txt") ? "text" : "file";
}
function ci(e, t = "file") {
  const r = ru(e, t);
  return "./assets/apps/Files/img/" + (d1[r] || "unknown.png");
}
function p1(e, t = "file") {
  if (t === "dir") return "Folder";
  const r = ga(e);
  switch (ru(e, t)) {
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
function ot(e) {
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
  }[ga(e)] || (_i(e) ? "text/plain" : "application/octet-stream");
}
function ic(e) {
  const t = Number(e) || 0;
  return t ? t < 1024 ? t + " B" : t < 1048576 ? (t / 1024).toFixed(1) + " KB" : t < 1073741824 ? (t / 1073741824 * 1024).toFixed(1) + " MB" : (t / 1073741824).toFixed(2) + " GB" : "";
}
var ut = "/home/hummingbird", vo = ut + "/Workspace", Xh = "hummingos.terminal.fs.v1", Qh = "hummingos.files.trash.v1", ep = "hummingos.files.recent.v1", m1 = /* @__PURE__ */ new Set([
  ".keep",
  ".DS_Store",
  "Thumbs.db"
]), tp = new Set(Ur.map((e) => Je(e))), bl = /* @__PURE__ */ new WeakMap();
function Je(e) {
  const t = [];
  for (const r of String(e ?? "").replace(/\\/g, "/").split("/"))
    !r || r === "." || (r === ".." ? t.pop() : t.push(r));
  return "/" + t.join("/");
}
function go(e, t) {
  return Je(e + "/" + t);
}
function qn(e) {
  const t = Je(e);
  if (t === "/") return "/";
  const r = t.lastIndexOf("/");
  return r <= 0 ? "/" : t.slice(0, r);
}
function ur(e) {
  const t = Je(e);
  return t === "/" ? "/" : t.slice(t.lastIndexOf("/") + 1);
}
function Fr(e) {
  return e.storage;
}
function Gn(e) {
  return !!(e && typeof e.vfsList == "function" && (typeof e.vfsWriteBlob == "function" || typeof e.vfsWriteText == "function"));
}
function Dr(e) {
  const t = e.readLocal(Xh, {
    directories: [],
    files: {},
    history: []
  }), r = [];
  if (Array.isArray(t?.directories)) for (const i of t.directories) {
    const s = Je(i);
    r.includes(s) || r.push(s);
  }
  const n = {};
  if (t?.files && typeof t.files == "object")
    for (const [i, s] of Object.entries(t.files)) typeof s == "string" && (n[Je(i)] = s);
  return {
    directories: r,
    files: n,
    history: Array.isArray(t?.history) ? t.history.map(String) : []
  };
}
function wa(e, t) {
  e.writeLocal(Xh, {
    directories: t.directories,
    files: t.files,
    history: t.history
  });
}
function v1(e) {
  return Array.from(/* @__PURE__ */ new Set([...Ur.map(Je), ...e.directories.map(Je)]));
}
function Xs(e) {
  if (e === "/home/Workspace" || e.startsWith("/home/Workspace/") || e === "/system" || e.startsWith("/system/")) return !0;
  const t = ur(e);
  return m1.has(t);
}
function nu(e) {
  return qn(e) === vo;
}
function iu(e, t, r) {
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
function g1(e) {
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
async function w1(e) {
  const t = Fr(e);
  if (!Gn(t)) return;
  const r = Dr(e), n = Object.keys(r.files);
  if (!n.length && !r.directories.length) return;
  const i = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  if (typeof t.vfsMakeDir == "function") for (const c of r.directories) {
    if (tp.has(c) || c === "/" || c === "/home/hummingbird/Workspace") {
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
    if (nu(c)) {
      const h = ur(c);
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
    const f = _i(c), d = u.startsWith("data:") ? g1(u) : null;
    if (!f && !d && typeof t.vfsReadBlob == "function") try {
      const h = await t.vfsReadBlob(c);
      if (h && h.size > 0) {
        s.add(c);
        continue;
      }
    } catch {
    }
    try {
      const h = d?.type || ot(c) || (f ? "text/plain" : "application/octet-stream"), p = d || new Blob([u], { type: f ? "text/plain" : h });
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
  (Object.keys(a).length !== n.length || o.length !== r.directories.length) && wa(e, {
    directories: o,
    files: a,
    history: r.history
  });
}
function Yn(e) {
  const t = bl.get(e);
  if (t) return t;
  const r = Promise.resolve().then(() => w1(e)).catch((n) => {
    console.warn("[HummingOS] File storage migration failed", n), bl.delete(e);
  });
  return bl.set(e, r), r;
}
async function b1(e, t) {
  const r = Fr(e);
  if (!r?.vfsList) return [];
  try {
    const n = t === "/" ? "" : t.slice(1);
    return (await r.vfsList(n) || []).map((i) => {
      const s = Je(i.path || (t === "/" ? i.name : t + "/" + i.name));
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
async function rp(e, t) {
  await Yn(e);
  const r = Je(t), n = /* @__PURE__ */ new Map(), i = Fr(e), s = Gn(i), a = Dr(e), o = (f, d, h) => {
    const p = Je(f);
    p === r || qn(p) !== r || Xs(p) || n.has(p) || n.set(p, {
      key: d + ":dir:" + p,
      name: ur(p),
      kind: "dir",
      path: p,
      source: d,
      backend: h
    });
  }, c = (f) => {
    const d = Je(f.path);
    qn(d) !== r || Xs(d) || n.set(d, {
      ...f,
      path: d
    });
  }, u = s ? i.opfsAvailable ? "opfs" : "indexeddb" : "shared";
  for (const f of Ur.map(Je)) o(f, "vfs", u);
  if (s) for (const f of await b1(e, r))
    Xs(f.path) || (f.kind === "dir" ? o(f.path, "vfs", f.backend || u) : c({
      key: "vfs:file:" + f.path,
      name: ur(f.path),
      kind: "file",
      path: f.path,
      source: "vfs",
      backend: f.backend || u,
      size: f.size || 0,
      updated: f.updated || 0,
      mime: ot(f.path)
    }));
  else {
    for (const f of a.directories) o(f, "terminal", "terminal");
    for (const [f, d] of Object.entries(a.files)) c({
      key: "terminal:file:" + f,
      name: ur(f),
      kind: "file",
      path: f,
      source: "terminal",
      backend: "terminal",
      size: new Blob([d]).size,
      updated: 0,
      mime: ot(f)
    });
  }
  if (r === "/home/hummingbird/Workspace") for (const f of e.files) c(iu(go(r, f.name), f, i));
  else if (s) {
    for (const [f, d] of Object.entries(a.files))
      n.has(f) || c({
        key: "terminal:file:" + f,
        name: ur(f),
        kind: "file",
        path: f,
        source: "terminal",
        backend: "terminal",
        size: new Blob([d]).size,
        updated: 0,
        mime: ot(f)
      });
    for (const f of a.directories) o(f, "terminal", "terminal");
  }
  return [...n.values()].sort((f, d) => f.kind !== d.kind ? f.kind === "dir" ? -1 : 1 : f.name.localeCompare(d.name, void 0, { sensitivity: "base" }));
}
async function Yi(e, t) {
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
async function wo(e, t) {
  const r = Fr(e);
  if (t.source === "workspace" && t.workspaceId) {
    const i = e.files.find((a) => a.id === t.workspaceId);
    if (r?.readFile) try {
      const a = await r.readFile(t.workspaceId);
      if (a instanceof Blob) return a;
      if (typeof a == "string") return new Blob([a], { type: t.mime || ot(t.name) });
    } catch {
    }
    if (typeof i?.content == "string") return new Blob([i.content], { type: t.mime || ot(t.name) });
    const s = await Yi(e, t);
    return new Blob([s], { type: t.mime || ot(t.name) });
  }
  if (r?.vfsReadBlob) try {
    return await r.vfsReadBlob(t.path);
  } catch (i) {
    const s = Dr(e);
    if (Object.prototype.hasOwnProperty.call(s.files, t.path)) return new Blob([s.files[t.path]], { type: t.mime || ot(t.name) });
    throw i;
  }
  const n = Dr(e);
  if (Object.prototype.hasOwnProperty.call(n.files, t.path)) return new Blob([n.files[t.path]], { type: t.mime || ot(t.name) });
  throw new Error("File not found: " + t.path);
}
function Fo(e, t, r = !1) {
  const n = Dr(e);
  let i = !1;
  if (Object.prototype.hasOwnProperty.call(n.files, t) && (delete n.files[t], i = !0), r) {
    for (const a of Object.keys(n.files)) a.startsWith(t + "/") && (delete n.files[a], i = !0);
    const s = n.directories.filter((a) => a !== t && !a.startsWith(t + "/"));
    s.length !== n.directories.length && (n.directories = s, i = !0);
  }
  i && wa(e, n);
}
async function yi(e, t, r) {
  await Yn(e);
  const n = Je(t.path), i = Fr(e);
  if (t.source === "workspace" || t.workspaceId || nu(n)) {
    const a = t.workspaceId ? e.files.find((o) => o.id === t.workspaceId) : e.files.find((o) => o.name === ur(n));
    return a ? await e.saveWorkspaceFile({
      id: a.id,
      name: a.name || ur(n),
      content: r,
      mime: t.mime || a.mime || ot(n)
    }) : await e.createWorkspaceFile(ur(n), r), e.systemFilesChanged(), { backend: i?.opfsAvailable ? "opfs" : "indexeddb" };
  }
  if (Gn(i)) {
    const a = t.mime || ot(n) || "text/plain";
    let o;
    return typeof i.vfsWriteBlob == "function" ? o = await i.vfsWriteBlob(n, new Blob([r], { type: a })) : typeof i.vfsWriteText == "function" && (o = await i.vfsWriteText(n, r)), Fo(e, n), e.systemFilesChanged(), { backend: String(o?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  const s = Dr(e);
  return s.files[n] = r, wa(e, s), e.systemFilesChanged(), { backend: "terminal" };
}
async function np(e, t, r) {
  await Yn(e);
  const n = Je(t), i = Fr(e);
  if (Gn(i) && typeof i.vfsWriteBlob == "function") {
    const s = await i.vfsWriteBlob(n, r);
    return Fo(e, n), e.systemFilesChanged(), { backend: String(s?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  if (Gn(i) && typeof i.vfsWriteText == "function" && (r.type.startsWith("text/") || _i(n))) return yi(e, {
    path: n,
    mime: r.type || ot(n)
  }, await r.text());
  if (typeof i?.vfsWriteText == "function" && (r.type.startsWith("text/") || _i(n))) return yi(e, {
    path: n,
    mime: r.type || ot(n)
  }, await r.text());
  throw new Error("File storage is not available.");
}
async function ip(e, t, r = "") {
  await Yn(e);
  const n = Je(t);
  if (qn(n) === "/home/hummingbird/Workspace") {
    const s = await e.createWorkspaceFile(ur(n), r);
    return e.systemFilesChanged(), iu(n, s, Fr(e));
  }
  const i = await yi(e, { path: n }, r);
  return {
    key: (i.backend === "terminal" ? "terminal" : "vfs") + ":file:" + n,
    name: ur(n),
    kind: "file",
    path: n,
    source: i.backend === "terminal" ? "terminal" : "vfs",
    backend: i.backend,
    size: new Blob([r]).size,
    updated: Date.now(),
    mime: ot(n)
  };
}
async function _1(e, t) {
  await Yn(e);
  const r = Je(t);
  if (r === "/" || r === "/home/hummingbird") throw new Error("A folder name is required.");
  const n = Fr(e);
  if (Gn(n) && typeof n.vfsMakeDir == "function") {
    await n.vfsMakeDir(r), Fo(e, r, !0), e.systemFilesChanged();
    return;
  }
  const i = Dr(e), s = v1(i), a = [];
  let o = r;
  for (; o !== "/" && !s.includes(o); )
    a.unshift(o), o = qn(o);
  for (const c of a) i.directories.includes(c) || i.directories.push(c);
  wa(e, i), e.systemFilesChanged();
}
async function sp(e, t) {
  await Yn(e);
  const r = Je(t.path);
  if (t.source === "workspace" && t.workspaceId) {
    await e.deleteWorkspaceFile(t.workspaceId), e.systemFilesChanged();
    return;
  }
  if (t.kind === "dir" && tp.has(r)) throw new Error("System folders cannot be deleted.");
  const n = Fr(e);
  if (Gn(n) && typeof n.vfsDelete == "function") {
    await n.vfsDelete(r), Fo(e, r, t.kind === "dir"), e.systemFilesChanged();
    return;
  }
  const i = Dr(e);
  if (t.kind === "dir") {
    if (Ur.map(Je).includes(r)) throw new Error("System folders cannot be deleted.");
    i.directories = i.directories.filter((s) => s !== r && !s.startsWith(r + "/"));
    for (const s of Object.keys(i.files)) s.startsWith(r + "/") && delete i.files[s];
  } else delete i.files[r];
  wa(e, i), e.systemFilesChanged();
}
function fa(e) {
  const t = e.readLocal(Qh, []);
  return Array.isArray(t) ? t.filter((r) => !!(r && typeof r == "object" && typeof r.originalPath == "string" && typeof r.content == "string")) : [];
}
function su(e, t) {
  e.writeLocal(Qh, t);
}
function y1(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
function k1(e, t) {
  const r = atob(e), n = new Uint8Array(r.length);
  for (let i = 0; i < r.length; i += 1) n[i] = r.charCodeAt(i);
  return new Blob([n], { type: t || "application/octet-stream" });
}
async function S1(e, t) {
  if (t.kind !== "file") return !1;
  const r = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8), n = _i(t.name) || t.source === "workspace" || !!t.mime?.startsWith("text/");
  let i;
  if (n) i = {
    id: r,
    name: t.name,
    originalPath: t.path,
    source: t.source,
    workspaceId: t.workspaceId,
    mime: t.mime,
    encoding: "text",
    content: await Yi(e, t),
    deletedAt: Date.now()
  };
  else {
    const s = await wo(e, t);
    if (s.size > 2097152) return !1;
    i = {
      id: r,
      name: t.name,
      originalPath: t.path,
      source: t.source,
      workspaceId: t.workspaceId,
      mime: t.mime || s.type,
      encoding: "base64",
      content: y1(new Uint8Array(await s.arrayBuffer())),
      deletedAt: Date.now()
    };
  }
  return su(e, [i, ...fa(e)]), await sp(e, t), !0;
}
async function x1(e, t) {
  if (t.encoding === "base64") await np(e, t.originalPath, k1(t.content, t.mime || ot(t.name)));
  else if (nu(Je(t.originalPath))) {
    const r = e.files.find((n) => n.name === t.name);
    r ? await e.saveWorkspaceFile({
      id: r.id,
      name: r.name,
      content: t.content,
      mime: t.mime || ot(t.name)
    }) : await e.createWorkspaceFile(t.name, t.content), e.systemFilesChanged();
  } else await yi(e, { path: t.originalPath }, t.content);
  su(e, fa(e).filter((r) => r.id !== t.id));
}
async function A1(e, t) {
  su(e, fa(e).filter((r) => r.id !== t.id));
}
function sc(e) {
  const t = e.readLocal(ep, []);
  return Array.isArray(t) ? t.filter((r) => typeof r == "string").map(Je) : [];
}
function E1(e, t) {
  const r = Je(t), n = [r, ...sc(e).filter((i) => i !== r)].slice(0, 16);
  e.writeLocal(ep, n);
}
async function I1(e, t = 100) {
  await Yn(e);
  const r = /* @__PURE__ */ new Map(), n = Fr(e);
  if (Gn(n) && n.vfsList) {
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
        const f = Je(u.path || (a === "/" ? u.name : a + "/" + u.name));
        Xs(f) || (u.kind === "dir" ? await s(f, o + 1) : r.has(f) || r.set(f, {
          key: "vfs:file:" + f,
          name: ur(f),
          kind: "file",
          path: f,
          source: "vfs",
          backend: u.backend || "opfs",
          size: u.size || 0,
          updated: u.updated || 0,
          mime: ot(f)
        }));
      }
    };
    await s("/", 0);
  }
  for (const s of e.files) {
    const a = go(vo, s.name);
    r.set(a, iu(a, s, n));
  }
  const i = Dr(e);
  for (const [s, a] of Object.entries(i.files))
    r.has(s) || Xs(s) || r.set(s, {
      key: "terminal:file:" + s,
      name: ur(s),
      kind: "file",
      path: s,
      source: "terminal",
      backend: "terminal",
      size: new Blob([a]).size,
      updated: 0,
      mime: ot(s)
    });
  return [...r.values()].sort((s, a) => (Number(a.updated) || 0) - (Number(s.updated) || 0) || s.name.localeCompare(a.name)).slice(0, t);
}
function T1(e) {
  return e.kind === "file" && (e.source === "workspace" || _i(e.name) || !!e.mime?.startsWith("text/"));
}
function Hr(e) {
  return e.kind === "file" && h1(e.name);
}
var Qs = [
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
], O1 = {
  "blue-hour": "blue-abstract",
  "mountain-dusk": "cloudy-lake-mountains",
  pine: "foggy-forest",
  plum: "sunset",
  slate: "ocean-horizon"
}, ap = [
  75,
  80,
  90,
  100,
  110,
  125,
  150
], op = [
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
], P1 = [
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
], M1 = [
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
], N1 = {
  calculator: "Calculator",
  about: "About",
  console: "Console"
}, z1 = "hummingos.terminal.fs.v1", C1 = "/home/hummingbird/Desktop";
function ac() {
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
    hummingbirdIcons: !1,
    appCornerRadius: 6,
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
function D1(e) {
  const t = ac();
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
    zoomLevel: ap.includes(Number(e.zoomLevel)) ? Number(e.zoomLevel) : 100,
    hummingbirdIcons: e.hummingbirdIcons === !0,
    appCornerRadius: Number.isFinite(Number(e.appCornerRadius)) ? Math.max(0, Math.min(32, Math.round(Number(e.appCornerRadius)))) : 6,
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
function $o(e) {
  return Qs.find((t) => t.id === e) || Qs.find((t) => t.id === O1[e]) || Qs[0];
}
function lp(e) {
  const t = $o(e);
  return t.file ? `./assets/wallpapers/${t.file}` : "";
}
function L1(e) {
  const t = $o(e);
  return t.file ? `url("${lp(t.id)}")` : "linear-gradient(160deg,#07101c,#020711 72%)";
}
function Tn(e) {
  return e && typeof e == "object" && "message" in e ? String(e.message || "Unknown error") : String(e);
}
function Lf(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
var R1 = class {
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
    b(this.#t, e, !0);
  }
  #r = /* @__PURE__ */ U($e(ac()));
  get prefs() {
    return l(this.#r);
  }
  set prefs(e) {
    b(this.#r, e, !0);
  }
  #e = /* @__PURE__ */ U($e(eu.slice()));
  get apps() {
    return l(this.#e);
  }
  set apps(e) {
    b(this.#e, e, !0);
  }
  #a = /* @__PURE__ */ U($e([]));
  get accounts() {
    return l(this.#a);
  }
  set accounts(e) {
    b(this.#a, e, !0);
  }
  #i = /* @__PURE__ */ U(null);
  get activeAccountId() {
    return l(this.#i);
  }
  set activeAccountId(e) {
    b(this.#i, e, !0);
  }
  #s = /* @__PURE__ */ U(!1);
  get signedIn() {
    return l(this.#s);
  }
  set signedIn(e) {
    b(this.#s, e, !0);
  }
  #n = /* @__PURE__ */ U(!1);
  get startupLock() {
    return l(this.#n);
  }
  set startupLock(e) {
    b(this.#n, e, !0);
  }
  #o = /* @__PURE__ */ U(!1);
  get signInRequired() {
    return l(this.#o);
  }
  set signInRequired(e) {
    b(this.#o, e, !0);
  }
  #l = /* @__PURE__ */ U(!1);
  get signInPromptOpen() {
    return l(this.#l);
  }
  set signInPromptOpen(e) {
    b(this.#l, e, !0);
  }
  #h = /* @__PURE__ */ U($e([]));
  get windows() {
    return l(this.#h);
  }
  set windows(e) {
    b(this.#h, e, !0);
  }
  #f = /* @__PURE__ */ U(null);
  get focusedId() {
    return l(this.#f);
  }
  set focusedId(e) {
    b(this.#f, e, !0);
  }
  #w = /* @__PURE__ */ U($e([]));
  get files() {
    return l(this.#w);
  }
  set files(e) {
    b(this.#w, e, !0);
  }
  #d = /* @__PURE__ */ U($e({}));
  get iconPositions() {
    return l(this.#d);
  }
  set iconPositions(e) {
    b(this.#d, e, !0);
  }
  #m = /* @__PURE__ */ U($e([]));
  get desktopVfsItems() {
    return l(this.#m);
  }
  set desktopVfsItems(e) {
    b(this.#m, e, !0);
  }
  #c = /* @__PURE__ */ U(null);
  get desktopFileView() {
    return l(this.#c);
  }
  set desktopFileView(e) {
    b(this.#c, e, !0);
  }
  #b = /* @__PURE__ */ U(null);
  get editorRequest() {
    return l(this.#b);
  }
  set editorRequest(e) {
    b(this.#b, e, !0);
  }
  #v = /* @__PURE__ */ U(null);
  get filesOpenRequest() {
    return l(this.#v);
  }
  set filesOpenRequest(e) {
    b(this.#v, e, !0);
  }
  #p = /* @__PURE__ */ U(0);
  get systemFilesVersion() {
    return l(this.#p);
  }
  set systemFilesVersion(e) {
    b(this.#p, e, !0);
  }
  #_ = /* @__PURE__ */ U(!1);
  get launcherOpen() {
    return l(this.#_);
  }
  set launcherOpen(e) {
    b(this.#_, e, !0);
  }
  #S = /* @__PURE__ */ U("Favorites");
  get launcherCategory() {
    return l(this.#S);
  }
  set launcherCategory(e) {
    b(this.#S, e, !0);
  }
  #x = /* @__PURE__ */ U("");
  get launcherQuery() {
    return l(this.#x);
  }
  set launcherQuery(e) {
    b(this.#x, e, !0);
  }
  #y = /* @__PURE__ */ U(!1);
  get quickOpen() {
    return l(this.#y);
  }
  set quickOpen(e) {
    b(this.#y, e, !0);
  }
  #u = /* @__PURE__ */ U(!1);
  get dateOpen() {
    return l(this.#u);
  }
  set dateOpen(e) {
    b(this.#u, e, !0);
  }
  #I = /* @__PURE__ */ U($e({
    open: !1,
    x: 0,
    y: 0
  }));
  get contextMenu() {
    return l(this.#I);
  }
  set contextMenu(e) {
    b(this.#I, e, !0);
  }
  #A = /* @__PURE__ */ U($e({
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
    b(this.#A, e, !0);
  }
  #k = /* @__PURE__ */ U(null);
  get installPrompt() {
    return l(this.#k);
  }
  set installPrompt(e) {
    b(this.#k, e, !0);
  }
  #E = /* @__PURE__ */ U(null);
  get confirmPrompt() {
    return l(this.#E);
  }
  set confirmPrompt(e) {
    b(this.#E, e, !0);
  }
  #T = /* @__PURE__ */ U($e([]));
  get notifications() {
    return l(this.#T);
  }
  set notifications(e) {
    b(this.#T, e, !0);
  }
  #g = /* @__PURE__ */ U($e({
    message: "",
    visible: !1,
    tone: "info"
  }));
  get toast() {
    return l(this.#g);
  }
  set toast(e) {
    b(this.#g, e, !0);
  }
  #O = /* @__PURE__ */ U($e({
    time: "",
    date: ""
  }));
  get clock() {
    return l(this.#O);
  }
  set clock(e) {
    b(this.#O, e, !0);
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
    const t = D1(e.initialState?.prefs);
    this.prefs = t, this.activeAccountId = t.activeAccountId, this.iconPositions = t.desktopIcons ? { ...t.desktopIcons } : {}, this.files = Array.isArray(e.initialFiles) ? e.initialFiles.map((r) => ({ ...r })) : [], t.lockOnOpen && (this.lock = {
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
    return H0.map((e) => this.apps.find((t) => t.id === e)).filter((e) => !!e);
  }
  get desktopApps() {
    return If.map((e) => this.apps.find((t) => t.id === e)).filter((e) => !!e);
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
    const e = ++this.desktopRefreshSerial, t = await rp(this, C1);
    if (e !== this.desktopRefreshSerial) return;
    const r = [], n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
    for (const s of t) {
      if (s.kind !== "file" || !s.name || s.name.startsWith(".") || i.has(s.path)) continue;
      i.add(s.path);
      const a = s.source === "terminal" ? "terminal" : "vfs";
      if (/\.desktop$/i.test(s.name)) {
        let o;
        try {
          o = await Yi(this, s);
        } catch {
        }
        const c = this.resolveDesktopShortcut(s.name, o);
        if (c) {
          if (If.includes(c.app.id) || n.has(c.app.id)) continue;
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
      return await Yi(this, {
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
        const i = await wo(this, r);
        await this.promptInstallHmng(new Uint8Array(await i.arrayBuffer()), e.name);
      } catch (i) {
        this.showToast("Could not install " + e.name + ": " + Tn(i), "error");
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
      mime: ot(e.name),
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
      taskbarMode: this.prefs.taskbarMode,
      taskbarLiquidGlass: this.prefs.taskbarLiquidGlass,
      taskbarShowSeconds: this.prefs.taskbarShowSeconds,
      taskbarIconSize: this.prefs.taskbarIconSize,
      accentColor: this.prefs.accentColor,
      fontScale: this.prefs.fontScale,
      zoomLevel: this.prefs.zoomLevel,
      hummingbirdIcons: this.prefs.hummingbirdIcons,
      appCornerRadius: this.prefs.appCornerRadius,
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
    const t = ap.includes(Number(e)) ? Number(e) : 100;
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
      ...ac(),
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
    this.prefs.wallpaper = $o(e).id, this.savePrefs();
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
    const t = N1[e.component];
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
      this.lock.error = Tn(a);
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
      return this.showToast("Could not import HTML app: " + Tn(r), "error"), null;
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
      const n = Tn(r);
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
        const r = Tn(t);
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
      this.showToast(Tn(r), "error");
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
        this.showToast(Tn(r), "error");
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
        message: Tn(t)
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
      return localStorage.setItem(e, JSON.stringify(t)), e === z1 && this.refreshDesktopItems(), !0;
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
}, au = /* @__PURE__ */ new Map();
function F1(e, t) {
  au.set(e, t);
}
function $1(e) {
  au.delete(e);
}
function _l(e) {
  return e ? au.get(e) : void 0;
}
var H1 = /* @__PURE__ */ W('<header class="os-topbar"><div class="os-top-left"><div class="os-brand"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/><span>HummingOS</span></div> <button class="os-top-button">Activities</button> <span class="os-top-separator"></span> <span class="os-workspace-label">Desktop</span></div> <div class="os-top-right"><button class="os-top-button os-status"><span>◖◗</span> <span> </span></button> <button class="os-clock" aria-label="Quick settings and clock"><strong> </strong> <small> </small></button></div></header>');
function j1(e, t) {
  ht(t, !0);
  var r = H1(), n = A(r), i = w(A(n), 2);
  vn(4), k(n);
  var s = w(n, 2), a = A(s), o = w(A(a), 2), c = L(o, !0);
  k(a);
  var u = w(a, 2), f = A(u), d = L(f, !0), h = w(f, 2), p = L(h, !0);
  k(u), k(s), k(r), V(() => {
    R(c, t.controller.networkInfo.protocol), R(d, t.controller.clock.time), R(p, t.controller.clock.date);
  }), C("click", i, () => t.controller.toggleLauncher()), C("click", a, () => t.controller.requestSignIn()), C("click", u, () => t.controller.toggleQuick()), z(e, r), pt();
}
Lt(["click"]);
var B1 = /* @__PURE__ */ W('<img alt="" draggable="false"/>');
function ki(e, t) {
  ht(t, !0);
  let r = bn(t, "hummingbird", 3, !1), n = /* @__PURE__ */ U(!1);
  const i = /* @__PURE__ */ be(() => (r() && !l(n) ? nc(t.app, !0) : "") || nc(t.app, !1) || B0(t.app));
  Bt(() => {
    r() || b(n, !1);
  });
  function s() {
    r() && !l(n) && b(n, !0);
  }
  var a = Mr(), o = Pt(a), c = (u) => {
    var f = B1();
    V(() => X(f, "src", l(i))), qt("error", f, s), qs(f), z(u, f);
  };
  ae(o, (u) => {
    l(i) && u(c);
  }), z(e, a), pt();
}
function Ho() {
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
  const i = Ho(), s = 4, a = Math.max(s, i.width - r - s), o = Math.max(s, i.height - n - s);
  return {
    x: Math.round(Math.max(s, Math.min(a, e))),
    y: Math.round(Math.max(s, Math.min(o, t)))
  };
}
function cp(e, t) {
  const r = Ho(), n = 82, i = 88, s = Math.max(1, Math.floor((r.width - 36 + 12) / 94)), a = Math.max(1, Math.floor((r.height - 36 + 12) / 100)), o = {};
  return e.forEach((c, u) => {
    let f = 18, d = 18;
    t === "right" ? (f = r.width - 18 - n - Math.floor(u / a) * 94, d = 18 + u % a * 100) : t === "left" ? (f = 18 + Math.floor(u / a) * 94, d = 18 + u % a * 100) : (f = 18 + u % s * 94, d = 18 + Math.floor(u / s) * 100), o[c] = Bi(f, d, n, i);
  }), o;
}
function W1(e, t) {
  const r = {}, n = [], i = [];
  for (const d of e) {
    const h = t?.[d];
    if (h && Number.isFinite(Number(h.x)) && Number.isFinite(Number(h.y))) {
      const p = Bi(Number(h.x), Number(h.y));
      r[d] = p, n.push(p);
    } else i.push(d);
  }
  if (!Object.keys(r).length) return cp(e, "left");
  if (!i.length) return r;
  const s = Ho(), a = 94, o = 100, c = Math.max(1, Math.floor((s.width - 36 + 12) / a)), u = Math.max(1, Math.floor((s.height - 36 + 12) / o)), f = (d, h) => n.some((p) => Math.abs(p.x - d) < 82 * 0.7 && Math.abs(p.y - h) < 88 * 0.7);
  for (const d of i) {
    let h = null;
    for (let g = 0; g < 3 && !h; g++) for (let v = 0; v < c * u; v++) {
      let y = 0, S = 0;
      g === 0 ? (y = Math.floor(v / u), S = v % u) : g === 1 ? (S = Math.floor(v / c), y = v % c) : (y = (Math.floor(v / u) + 1) % c, S = v % u);
      const _ = 18 + y * a, I = 18 + S * o;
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
var U1 = /* @__PURE__ */ W('<button><span class="os-app-icon"><!></span> <small> </small></button>'), Z1 = /* @__PURE__ */ W('<img class="os-desktop-file-image" alt="" draggable="false"/>'), q1 = /* @__PURE__ */ W('<button><span class="os-app-icon os-desktop-vfs-icon"><!></span> <small> </small></button>'), G1 = /* @__PURE__ */ W('<div class="os-desktop-icons"><!> <!></div>');
function V1(e, t) {
  ht(t, !0);
  const r = /* @__PURE__ */ be(() => t.controller.desktopIconIds);
  let n = /* @__PURE__ */ U(null), i = /* @__PURE__ */ U($e({})), s = /* @__PURE__ */ U(null), a = null, o = null, c;
  function u(_, I) {
    return l(r).every((x) => _[x] && I[x] && _[x].x === I[x].x && _[x].y === I[x].y);
  }
  Bt(() => {
    const _ = W1(l(r), t.controller.iconPositions);
    u(_, l(i)) || b(i, _, !0);
  }), Bt(() => {
    t.controller.prefs.zoomLevel, requestAnimationFrame(() => {
      l(s) || g();
    });
  });
  function f(_) {
    b(i, _, !0), t.controller.saveIconPositions(_);
  }
  function d(_, I) {
    if (_.button !== 0) return;
    _.stopPropagation();
    const x = l(i)[I] || {
      x: 18,
      y: 18
    };
    b(s, {
      id: I,
      pointerId: _.pointerId,
      startX: _.clientX,
      startY: _.clientY,
      originX: x.x,
      originY: x.y,
      moved: !1
    }, !0), b(n, I, !0);
    try {
      _.currentTarget.setPointerCapture(_.pointerId);
    } catch {
    }
  }
  function h(_) {
    if (!l(s) || _.pointerId !== l(s).pointerId) return;
    const I = t.controller.uiScale || 1, x = (_.clientX - l(s).startX) / I, O = (_.clientY - l(s).startY) / I;
    if (!l(s).moved && Math.hypot(x, O) < 5) return;
    l(s).moved || (b(s, {
      ...l(s),
      moved: !0
    }, !0), a = l(s).id), _.preventDefault();
    const T = Bi(l(s).originX + x, l(s).originY + O, 82, 88);
    b(i, {
      ...l(i),
      [l(s).id]: T
    }, !0);
  }
  function p(_) {
    if (!l(s) || _.pointerId !== l(s).pointerId) return;
    const I = l(s);
    b(s, null), b(n, null);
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
  er(() => {
    window.addEventListener("resize", g);
  }), Ai(() => {
    window.removeEventListener("resize", g), o && clearTimeout(o);
  });
  var v = G1(), y = A(v);
  qe(y, 17, () => t.controller.desktopApps, (_) => _.id, (_, I) => {
    const x = /* @__PURE__ */ be(() => l(i)[l(I).id] || {
      x: 18,
      y: 18
    });
    var O = U1();
    let T;
    var H = A(O), D = A(H);
    ki(D, {
      get app() {
        return l(I);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), k(H);
    var j = w(H, 2), G = L(j, !0);
    k(O), V(() => {
      T = Ue(O, 1, "os-desktop-icon", null, T, { dragging: l(n) === l(I).id }), X(O, "data-desktop-app", l(I).id), Bn(O, `left:${l(x).x}px;top:${l(x).y}px`), X(O, "aria-label", l(I).name), X(H, "data-app-icon", l(I).id), R(G, l(I).name);
    }), C("pointerdown", O, (he) => d(he, l(I).id)), C("pointermove", O, h), C("pointerup", O, p), qt("pointercancel", O, p), qt("dragstart", O, (he) => he.preventDefault()), C("dblclick", O, () => m(l(I).id)), z(_, O);
  });
  var S = w(y, 2);
  qe(S, 17, () => t.controller.desktopVfsItems, (_) => _.id, (_, I) => {
    const x = /* @__PURE__ */ be(() => l(i)[l(I).id] || {
      x: 18,
      y: 18
    }), O = /* @__PURE__ */ be(() => l(I).kind === "app" ? t.controller.appFor(l(I).appId || "") : void 0);
    var T = q1();
    let H;
    var D = A(T), j = A(D), G = (oe) => {
      ki(oe, {
        get app() {
          return l(O);
        },
        get hummingbird() {
          return t.controller.prefs.hummingbirdIcons;
        }
      });
    }, he = (oe) => {
      var re = Z1();
      V((Ae) => X(re, "src", Ae), [() => ci(l(I).name)]), z(oe, re);
    };
    ae(j, (oe) => {
      l(O) ? oe(G) : oe(he, -1);
    }), k(D);
    var le = w(D, 2), Z = L(le, !0);
    k(T), V(() => {
      H = Ue(T, 1, "os-desktop-icon", null, H, { dragging: l(n) === l(I).id }), X(T, "data-desktop-file", l(I).path), X(T, "data-desktop-kind", l(I).kind), Bn(T, `left:${l(x).x}px;top:${l(x).y}px`), X(T, "aria-label", l(I).name), X(D, "data-app-icon", l(I).kind === "app" ? l(I).appId : l(I).id), R(Z, l(I).name);
    }), C("pointerdown", T, (oe) => d(oe, l(I).id)), C("pointermove", T, h), C("pointerup", T, p), qt("pointercancel", T, p), qt("dragstart", T, (oe) => oe.preventDefault()), C("dblclick", T, () => {
      t.controller.openDesktopItem(l(I));
    }), z(_, T);
  }), k(v), nt(v, (_) => c = _, () => c), z(e, v), pt();
}
Lt([
  "pointerdown",
  "pointermove",
  "pointerup",
  "dblclick"
]);
var K1 = /* @__PURE__ */ W('<iframe class="hummingweb-app-frame" title="HummingWeb Browser" loading="eager" allow="fullscreen; autoplay; clipboard-read; clipboard-write"></iframe>');
function J1(e, t) {
  ht(t, !0);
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
  Bt(() => {
    t.controller.prefs.theme, a();
  }), er(() => {
    F1(t.win.id, s), window.addEventListener("message", o);
  }), Ai(() => {
    $1(t.win.id), window.removeEventListener("message", o);
    try {
      r && (r.src = "about:blank");
    } catch {
    }
  });
  var c = K1();
  X(c, "src", `./assets/apps/HummingWeb/index.html?v=${n}`), nt(c, (u) => r = u, () => r), qt("load", c, a), qs(c), z(e, c), pt();
}
var Y1 = /* @__PURE__ */ W('<span class="files-crumb-sep">›</span>'), X1 = /* @__PURE__ */ W('<!> <button type="button" class="files-crumb"> </button>', 1), Q1 = /* @__PURE__ */ W('<button type="button" class="files-nav" data-files-up="" title="Up one folder">↑</button> <div class="files-pathbar" aria-label="Current folder"></div>', 1), eS = /* @__PURE__ */ W('<strong class="files-view-title"> </strong>'), tS = /* @__PURE__ */ W('<input class="files-filter" type="search" placeholder="Find in folder" aria-label="Find in folder"/> <button type="button" data-files-new-file="">+ File</button> <button type="button" data-files-new-folder="">+ Folder</button> <button type="button" data-files-import="">Import</button> <input type="file" multiple="" hidden=""/>', 1), rS = /* @__PURE__ */ W('<div class="files-create-bar"><span> <b> </b></span> <input data-files-create-input="" type="text"/> <button type="button" class="editor-save" data-files-create-confirm="">Create</button> <button type="button">Cancel</button></div>'), Ra = /* @__PURE__ */ W('<button type="button"><span class="files-nav-icon"><img alt="" draggable="false"/></span><span> </span></button>'), nS = /* @__PURE__ */ W('<div class="files-network" data-files-network=""><img class="files-network-icon" alt="" draggable="false"/> <h3> </h3> <dl><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Connection</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>Secure context</dt><dd> </dd></div></dl></div>'), iS = /* @__PURE__ */ W('<button type="button"><img class="files-recent-icon" alt="" draggable="false"/> <span><b> </b><small> </small></span></button>'), sS = /* @__PURE__ */ W('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>No recent locations yet</b></div>'), aS = /* @__PURE__ */ W('<div class="files-recent-locations"><!></div>'), oS = /* @__PURE__ */ W('<div class="files-empty"><span class="files-spinner"></span><b>Loading folders and files…</b></div>'), lS = /* @__PURE__ */ W('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>Could not list this folder.</b><small> </small></div>'), cS = /* @__PURE__ */ W('<button type="button"><span class="files-tile-icon"><img class="files-file-icon" alt="" draggable="false"/></span> <span class="files-tile-name"> </span></button>'), Rf = /* @__PURE__ */ W('<div class="files-grid"></div>'), uS = /* @__PURE__ */ W('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>Wastebin is empty</b></div>'), fS = /* @__PURE__ */ W('<img class="files-folder-icon" alt="" draggable="false"/>'), dS = /* @__PURE__ */ W('<img class="files-thumb" alt="" draggable="false"/>'), hS = /* @__PURE__ */ W('<img class="files-file-icon" alt="" draggable="false"/>'), pS = /* @__PURE__ */ W('<button type="button"><span class="files-tile-icon"><!></span> <span class="files-tile-name"> </span></button>'), mS = /* @__PURE__ */ W('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/> <b> </b></div>'), vS = /* @__PURE__ */ W('<img class="files-detail-folder" alt="" draggable="false"/>'), gS = /* @__PURE__ */ W('<img class="files-detail-image"/>'), wS = /* @__PURE__ */ W('<small class="files-detail-note">Image preview is not available.</small>'), bS = /* @__PURE__ */ W('<img class="files-detail-file" alt="" draggable="false"/> <!>', 1), _S = /* @__PURE__ */ W("<div><dt>Size</dt><dd> </dd></div>"), yS = /* @__PURE__ */ W("<div><dt>Modified</dt><dd> </dd></div>"), kS = /* @__PURE__ */ W('<button type="button" data-files-download="">Download</button>'), SS = /* @__PURE__ */ W('<div class="files-detail-preview"><!></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Type</dt><dd> </dd></div> <!> <div><dt>Storage</dt><dd> </dd></div> <!></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-files-open=""> </button> <!> <button type="button" class="danger" data-files-delete="">Delete</button></div>', 1), xS = /* @__PURE__ */ W('<div class="files-detail-preview"><img class="files-detail-file" alt="" draggable="false"/></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Deleted</dt><dd> </dd></div> <div><dt>Size</dt><dd> </dd></div></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-trash-restore="">Restore</button> <button type="button" class="danger" data-trash-delete="">Delete forever</button></div>', 1), AS = /* @__PURE__ */ W('<div class="files-details-placeholder"><b>Details</b></div>'), ES = /* @__PURE__ */ W('<div class="files-viewer-backdrop" role="presentation"><section class="files-viewer" role="dialog" aria-modal="true"><header><b> </b> <button type="button" data-files-viewer-close="">Close</button></header> <div class="files-viewer-body"><img/></div> <footer><small> </small> <button type="button" data-files-viewer-download="">Download</button></footer></section></div>'), IS = /* @__PURE__ */ W('<div class="files-app files-browser"><div class="files-toolbar"><div class="files-breadcrumb"><button type="button" class="files-nav" data-files-back="" title="Back">‹</button> <button type="button" class="files-nav" data-files-forward="" title="Forward">›</button> <!></div> <div class="files-toolbar-actions"><!> <button type="button" class="files-icon-button" data-files-refresh="" title="Refresh">⟳</button> <button type="button" class="files-icon-button" data-files-open-files-home="" title="Home">⌂</button></div></div> <!> <div class="files-content files-dolphin"><aside class="files-sidebar"><b>Places</b> <!> <button type="button" data-files-place="trash"><span class="files-nav-icon"><img alt="" draggable="false"/></span><span> </span></button> <b>Remote</b> <!> <b>Recent</b> <!> <b>Devices</b> <!> <div class="files-sidebar-foot"><small>Storage</small> <em> </em></div></aside> <section class="files-main"><div class="files-stage"><!></div> <div data-files-details=""><!></div></section></div> <div class="files-foot"><span><!></span> <span> </span></div> <!></div>');
function TS(e, t) {
  ht(t, !0);
  const r = "./assets/apps/Files/img/", n = {
    [ut]: "home.png",
    [ut + "/Desktop"]: "desktop.png",
    [ut + "/Documents"]: "documents.png",
    [ut + "/Downloads"]: "downloads.png",
    [ut + "/Music"]: "music.png",
    [ut + "/Pictures"]: "pictures.png",
    [ut + "/Videos"]: "videos.png"
  };
  function i(E) {
    return r + (n[Je(E || "/home/hummingbird")] || "folder.png");
  }
  function s(E) {
    return r + E + ".png";
  }
  const a = [
    {
      id: "home",
      label: "Home",
      icon: "home",
      image: i(ut),
      path: ut
    },
    {
      id: "desktop",
      label: "Desktop",
      icon: "desktop",
      image: i(ut + "/Desktop"),
      path: ut + "/Desktop"
    },
    {
      id: "documents",
      label: "Documents",
      icon: "documents",
      image: i(ut + "/Documents"),
      path: ut + "/Documents"
    },
    {
      id: "downloads",
      label: "Downloads",
      icon: "downloads",
      image: i(ut + "/Downloads"),
      path: ut + "/Downloads"
    },
    {
      id: "music",
      label: "Music",
      icon: "music",
      image: i(ut + "/Music"),
      path: ut + "/Music"
    },
    {
      id: "pictures",
      label: "Pictures",
      icon: "pictures",
      image: i(ut + "/Pictures"),
      path: ut + "/Pictures"
    },
    {
      id: "videos",
      label: "Videos",
      icon: "videos",
      image: i(ut + "/Videos"),
      path: ut + "/Videos"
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
  let u = /* @__PURE__ */ U($e(ut)), f = /* @__PURE__ */ U(""), d = /* @__PURE__ */ U("home"), h = /* @__PURE__ */ U($e([])), p = /* @__PURE__ */ U($e([])), m = /* @__PURE__ */ U($e([])), g = /* @__PURE__ */ U(!1), v = /* @__PURE__ */ U(""), y = /* @__PURE__ */ U(""), S = /* @__PURE__ */ U(null), _ = /* @__PURE__ */ U($e({})), I = /* @__PURE__ */ U($e({})), x = /* @__PURE__ */ U(null), O = /* @__PURE__ */ U(null), T = /* @__PURE__ */ U($e([ut])), H = /* @__PURE__ */ U(0), D = /* @__PURE__ */ U(""), j = /* @__PURE__ */ U(""), G = /* @__PURE__ */ U(void 0), he = /* @__PURE__ */ U(void 0), le = 0, Z = 0, oe = [], re = 0, Ae = 0, Ie = {
    key: "",
    time: 0
  }, se = !1;
  const F = /* @__PURE__ */ be(() => l(h).find((E) => E.key === l(S)) || null), ne = /* @__PURE__ */ be(() => l(p).find((E) => "trash:" + E.id === l(S)) || null), me = /* @__PURE__ */ be(() => l(y).trim() ? l(h).filter((E) => E.name.toLowerCase().includes(l(y).trim().toLowerCase())) : l(h)), de = /* @__PURE__ */ be(() => l(H) > 0), Oe = /* @__PURE__ */ be(() => l(H) < l(T).length - 1), ce = /* @__PURE__ */ be(() => l(f) === ""), Ee = /* @__PURE__ */ be(() => tt(l(u), l(f))), Pe = /* @__PURE__ */ be(() => t.controller.networkInfo), Le = /* @__PURE__ */ be(() => [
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
      image: i(vo),
      path: vo
    },
    {
      id: "root",
      label: "Root file system",
      icon: "root",
      image: s("root"),
      path: "/"
    }
  ]), it = /* @__PURE__ */ be(() => {
    const E = Je(l(u)).split("/").filter(Boolean), M = [{
      label: "/",
      path: "/"
    }];
    let B = "";
    for (const ee of E)
      B += "/" + ee, M.push({
        label: ee,
        path: B
      });
    return M;
  });
  function tt(E, M) {
    if (M === "network") return "Network";
    if (M === "recent-files") return "Recent Files";
    if (M === "recent-locations") return "Recent Locations";
    if (M === "trash") return "Wastebin";
    const B = Je(E);
    if (B === "/home/hummingbird") return "Home";
    const ee = a.find((pe) => pe.path === B);
    return ee ? ee.label : B === "/home/hummingbird/Workspace" ? "Workspace" : B === "/" ? "Root file system" : B;
  }
  function kt(E) {
    const M = Je(E);
    return [...a, ...l(Le)].find((B) => B.path === M)?.id || "";
  }
  function Te() {
    for (const E of oe) try {
      URL.revokeObjectURL(E);
    } catch {
    }
    oe = [];
  }
  function Re() {
    Z += 1, Te(), b(_, {}, !0), b(I, {}, !0), b(x, null), b(O, null);
  }
  async function mt(E) {
    try {
      if (E.source === "terminal") {
        const pe = await Yi(t.controller, E);
        if (pe.startsWith("data:image/")) return pe;
        const ve = new Blob([pe], { type: ot(E.name) || "image/svg+xml" });
        if (ve.size > 8388608) return null;
        const we = URL.createObjectURL(ve);
        return oe.push(we), we;
      }
      const M = await wo(t.controller, E);
      if (M.size > 8388608) return null;
      const B = M.type ? M : new Blob([M], { type: ot(E.name) || "application/octet-stream" }), ee = URL.createObjectURL(B);
      return oe.push(ee), ee;
    } catch {
      return null;
    }
  }
  function gt(E) {
    if (b(I, {
      ...l(I),
      [E]: !0
    }, !0), l(_)[E]) {
      const M = { ...l(_) };
      try {
        URL.revokeObjectURL(M[E]);
      } catch {
      }
      delete M[E], b(_, M, !0);
    }
    l(F)?.key === E && b(x, null), l(O)?.entry.key === E && (b(O, null), t.controller.showToast("Could not show that image.", "error"));
  }
  async function Xe(E) {
    if (E.kind !== "file" || !Hr(E)) return null;
    if (l(_)[E.key] && !l(I)[E.key]) return l(_)[E.key];
    if (l(I)[E.key]) return null;
    if ((E.size || 0) > 8388608)
      return b(I, {
        ...l(I),
        [E.key]: !0
      }, !0), null;
    const M = await mt(E);
    return se ? null : M ? (b(_, {
      ...l(_),
      [E.key]: M
    }, !0), M) : (b(I, {
      ...l(I),
      [E.key]: !0
    }, !0), null);
  }
  async function ue(E) {
    const M = l(h).filter((B) => B.kind === "file" && Hr(B));
    for (const B of M) {
      if (E !== le) return;
      await Xe(B);
    }
  }
  async function N(E) {
    const M = ++le;
    Re(), b(g, !0), b(v, ""), E || b(S, null);
    try {
      if (l(f) === "trash")
        b(p, fa(t.controller), !0), b(h, [], !0);
      else if (l(f) === "recent-locations")
        b(m, sc(t.controller), !0), b(h, [], !0);
      else if (l(f) === "recent-files")
        b(h, await I1(t.controller), !0), b(p, [], !0);
      else if (l(f) === "network")
        b(h, [], !0), b(p, [], !0);
      else {
        const B = await rp(t.controller, l(u));
        if (M !== le) return;
        b(h, B, !0), b(p, [], !0);
      }
      b(p, fa(t.controller), !0), b(m, sc(t.controller), !0);
    } catch (B) {
      if (M !== le) return;
      b(v, B instanceof Error ? B.message : String(B), !0), b(h, [], !0);
    } finally {
      M === le && b(g, !1);
    }
    if (M === le) {
      if (E) {
        const B = l(h).find((ee) => ee.name === E);
        if (B && (b(S, B.key, !0), Hr(B))) {
          const ee = await Xe(B);
          l(S) === B.key && b(x, ee, !0);
        }
      } else if (l(S)) {
        const B = l(h).find((ee) => ee.key === l(S));
        B ? Hr(B) && b(x, await Xe(B), !0) : b(S, null);
      }
      ue(M);
    }
  }
  async function K(E, M = {}) {
    const B = Je(E);
    b(f, ""), b(u, B, !0), b(y, ""), b(D, ""), b(S, null), b(d, M.activeId !== void 0 ? M.activeId : kt(B), !0), M.record !== !1 && (b(T, [...l(T).slice(0, l(H) + 1), B], !0), b(H, l(T).length - 1), E1(t.controller, B)), t.controller.setWindowTitle(t.win.id, "Files — " + tt(B, "")), await N(M.selectName);
  }
  async function xe(E) {
    const M = l(H) + E;
    M < 0 || M >= l(T).length || (b(H, M), await K(l(T)[M], {
      record: !1,
      activeId: kt(l(T)[M])
    }));
  }
  async function P() {
    l(u) !== "/" && await K(qn(l(u)));
  }
  async function Q(E) {
    if (b(d, E.id, !0), E.special) {
      b(f, E.special, !0), b(S, null), b(y, ""), b(D, ""), t.controller.setWindowTitle(t.win.id, "Files — " + tt(l(u), E.special)), await N();
      return;
    }
    E.path && await K(E.path, { activeId: E.id });
  }
  async function ge(E) {
    if (b(S, E.key, !0), b(v, ""), Hr(E)) {
      const M = l(_)[E.key] || await Xe(E);
      l(S) === E.key && b(x, M || null, !0);
    } else b(x, null);
  }
  async function ke(E) {
    const M = Date.now(), B = Ie.key === E.key && M - Ie.time < 450;
    if (Ie = {
      key: B ? "" : E.key,
      time: M
    }, B) {
      await Rt(E);
      return;
    }
    await ge(E);
  }
  async function Be(E) {
    const M = "trash:" + E.id, B = Date.now(), ee = Ie.key === M && B - Ie.time < 450;
    if (Ie = {
      key: ee ? "" : M,
      time: B
    }, ee) {
      await et(E);
      return;
    }
    b(S, M);
  }
  async function Rt(E) {
    if (E.kind === "dir") {
      await K(E.path);
      return;
    }
    if (await ge(E), T1(E)) {
      t.controller.openTextEditor({
        name: E.name,
        path: E.path,
        source: E.source,
        workspaceId: E.workspaceId,
        mime: E.mime
      });
      return;
    }
    if (Hr(E)) {
      const M = l(_)[E.key] || await Xe(E);
      M ? b(O, {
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
      mime: E.mime || ot(E.name)
    });
  }
  function Wt(E) {
    l(ce) && (b(D, E, !0), b(j, E === "file" ? "untitled.txt" : "New folder", !0), requestAnimationFrame(() => {
      try {
        l(G)?.focus(), l(G)?.select();
      } catch {
      }
    }));
  }
  async function rr() {
    const E = l(j).trim();
    if (!E || E === "." || E === ".." || /[\\/]/.test(E)) {
      t.controller.showToast("Enter a valid name without slashes.", "error");
      return;
    }
    const M = go(l(u), E), B = l(D);
    try {
      if (B === "folder")
        await _1(t.controller, M), b(D, ""), b(j, ""), await N(E), t.controller.showToast("Created folder " + E);
      else {
        const ee = await ip(t.controller, M, "");
        b(D, ""), b(j, ""), await N(E), t.controller.openTextEditor({
          name: ee.name,
          path: ee.path,
          source: ee.source,
          workspaceId: ee.workspaceId,
          mime: ee.mime
        });
      }
    } catch (ee) {
      t.controller.showToast("Could not create " + E + ": " + (ee instanceof Error ? ee.message : String(ee)), "error");
    }
  }
  function $t() {
    b(D, ""), b(j, "");
  }
  async function Ve(E) {
    const M = E.currentTarget, B = Array.from(M.files || []);
    if (!B.length) return;
    if (!l(ce)) {
      t.controller.showToast("Open a folder before importing files.", "error"), M.value = "";
      return;
    }
    let ee = 0;
    for (const pe of B) try {
      const ve = go(l(u), pe.name);
      l(u) === "/home/hummingbird/Workspace" ? await t.controller.importWorkspaceFile(pe) : pe.type.startsWith("text/") || _i(pe.name) ? await yi(t.controller, { path: ve }, await pe.text()) : await np(t.controller, ve, pe), ee += 1;
    } catch (ve) {
      t.controller.showToast("Could not import " + pe.name + ": " + (ve instanceof Error ? ve.message : String(ve)), "error");
    }
    M.value = "", ee && (await N(), t.controller.showToast("Imported " + ee + " file" + (ee === 1 ? "" : "s")));
  }
  async function Qe(E) {
    try {
      const M = await wo(t.controller, E);
      t.controller.downloadBlob(E.name, M);
    } catch (M) {
      t.controller.showToast("Could not download " + E.name + ": " + (M instanceof Error ? M.message : String(M)), "error");
    }
  }
  async function Y(E) {
    const M = E.kind === "dir";
    if (await t.controller.confirm({
      title: "Delete " + E.name + "?",
      message: M ? "This folder and everything inside it will be removed." : "The file will be moved to the Wastebin when possible.",
      confirmLabel: "Delete",
      danger: !0
    }))
      try {
        let B = !1;
        M || (B = await S1(t.controller, E)), B || await sp(t.controller, E), l(S) === E.key && b(S, null), await N(), t.controller.showToast(B ? "Moved to Wastebin: " + E.name : "Deleted " + E.name);
      } catch (B) {
        t.controller.showToast("Could not delete " + E.name + ": " + (B instanceof Error ? B.message : String(B)), "error");
      }
  }
  async function Se() {
    if (l(F)) {
      await Rt(l(F));
      return;
    }
    l(ne) && await et(l(ne));
  }
  async function et(E) {
    try {
      await x1(t.controller, E), b(S, null), await N(), t.controller.showToast("Restored " + E.name);
    } catch (M) {
      t.controller.showToast("Could not restore " + E.name + ": " + (M instanceof Error ? M.message : String(M)), "error");
    }
  }
  async function Nt(E) {
    await t.controller.confirm({
      title: "Delete " + E.name + " forever?",
      message: "This cannot be undone.",
      confirmLabel: "Delete forever",
      danger: !0
    }) && (await A1(t.controller, E), b(S, null), await N(), t.controller.showToast("Deleted " + E.name));
  }
  async function At(E) {
    const M = Je(E.path || "/home/hummingbird");
    await K(M, {
      activeId: kt(M),
      selectName: E.selectName
    });
  }
  er(() => {
    re = t.controller.systemFilesVersion;
    const E = t.controller.filesOpenRequest;
    E ? (Ae = E.id, At(E)) : (t.controller.setWindowTitle(t.win.id, "Files — Home"), N());
  }), Bt(() => {
    const E = t.controller.systemFilesVersion;
    E !== re && (re = E, N(l(F)?.name));
  }), Bt(() => {
    const E = t.controller.filesOpenRequest;
    !E || E.id === Ae || (Ae = E.id, At(E));
  }), Ai(() => {
    se = !0, le += 1, Z += 1, Te();
  });
  var Ze = IS(), nr = A(Ze), tn = A(nr), rn = A(tn), _n = w(rn, 2), yn = w(_n, 2), ns = (E) => {
    var M = Q1(), B = Pt(M), ee = w(B, 2);
    qe(ee, 23, () => l(it), (pe) => pe.path, (pe, ve, we) => {
      var We = X1(), Ne = Pt(We), ze = (st) => {
        var wt = Y1();
        z(st, wt);
      };
      ae(Ne, (st) => {
        l(we) > 0 && st(ze);
      });
      var rt = w(Ne, 2), Et = L(rt, !0);
      V(() => {
        X(rt, "data-files-crumb", l(ve).path), R(Et, l(ve).label);
      }), C("click", rt, () => {
        K(l(ve).path);
      }), z(pe, We);
    }), k(ee), V(() => B.disabled = l(u) === "/"), C("click", B, () => {
      P();
    }), z(E, M);
  }, nn = (E) => {
    var M = eS(), B = L(M, !0);
    V(() => R(B, l(Ee))), z(E, M);
  };
  ae(yn, (E) => {
    l(f) === "" ? E(ns) : E(nn, -1);
  }), k(tn);
  var Ei = w(tn, 2), Ii = A(Ei), is = (E) => {
    var M = tS(), B = Pt(M);
    Ke(B);
    var ee = w(B, 2), pe = w(ee, 2), ve = w(pe, 2), we = w(ve, 2);
    nt(we, (We) => b(he, We), () => l(he)), V(() => {
      ee.disabled = !l(ce), pe.disabled = !l(ce), ve.disabled = !l(ce);
    }), Qt(B, () => l(y), (We) => b(y, We)), C("click", ee, () => Wt("file")), C("click", pe, () => Wt("folder")), C("click", ve, () => l(he)?.click()), C("change", we, Ve), z(E, M);
  };
  ae(Ii, (E) => {
    l(f) === "" && E(is);
  });
  var Ti = w(Ii, 2), ss = w(Ti, 2);
  k(Ei), k(nr);
  var Oi = w(nr, 2), ba = (E) => {
    var M = rS(), B = A(M), ee = A(B), pe = w(ee), ve = L(pe, !0);
    k(B);
    var we = w(B, 2);
    Ke(we), nt(we, (ze) => b(G, ze), () => l(G));
    var We = w(we, 2), Ne = w(We, 2);
    k(M), V(() => {
      R(ee, `${l(D) === "file" ? "New file in" : "New folder in"} `), R(ve, l(u)), X(we, "aria-label", l(D) === "file" ? "New file name" : "New folder name");
    }), C("keydown", we, (ze) => {
      ze.key === "Enter" && (ze.preventDefault(), rr()), ze.key === "Escape" && $t();
    }), Qt(we, () => l(j), (ze) => b(j, ze)), C("click", We, () => {
      rr();
    }), C("click", Ne, $t), z(E, M);
  };
  ae(Oi, (E) => {
    l(D) && l(ce) && E(ba);
  });
  var kn = w(Oi, 2), Xn = A(kn), Pi = w(A(Xn), 2);
  qe(Pi, 17, () => a, (E) => E.id, (E, M) => {
    var B = Ra(), ee = A(B), pe = L(ee), ve = w(ee), we = L(ve, !0);
    k(B), V(() => {
      Ue(B, 1, Zt(l(d) === l(M).id ? "active" : "")), X(B, "data-files-place", l(M).id), X(pe, "src", l(M).image), R(we, l(M).label);
    }), C("click", B, () => {
      Q(l(M));
    }), z(E, B);
  });
  var sn = w(Pi, 2), Sn = A(sn), jo = L(Sn), Bo = w(Sn), _a = L(Bo);
  k(sn);
  var Mi = w(sn, 4);
  qe(Mi, 17, () => o, (E) => E.id, (E, M) => {
    var B = Ra(), ee = A(B), pe = L(ee), ve = w(ee), we = L(ve, !0);
    k(B), V(() => {
      Ue(B, 1, Zt(l(d) === l(M).id ? "active" : "")), X(B, "data-files-place", l(M).id), X(pe, "src", l(M).image), R(we, l(M).label);
    }), C("click", B, () => {
      Q(l(M));
    }), z(E, B);
  });
  var Ni = w(Mi, 4);
  qe(Ni, 17, () => c, (E) => E.id, (E, M) => {
    var B = Ra(), ee = A(B), pe = L(ee), ve = w(ee), we = L(ve, !0);
    k(B), V(() => {
      Ue(B, 1, Zt(l(d) === l(M).id ? "active" : "")), X(B, "data-files-place", l(M).id), X(pe, "src", l(M).image), R(we, l(M).label);
    }), C("click", B, () => {
      Q(l(M));
    }), z(E, B);
  });
  var zi = w(Ni, 4);
  qe(zi, 17, () => l(Le), (E) => E.id, (E, M) => {
    var B = Ra(), ee = A(B), pe = L(ee), ve = w(ee), we = L(ve, !0);
    k(B), V(() => {
      Ue(B, 1, Zt(l(d) === l(M).id ? "active" : "")), X(B, "data-files-place", l(M).id), X(pe, "src", l(M).image), R(we, l(M).label);
    }), C("click", B, () => {
      Q(l(M));
    }), z(E, B);
  });
  var as = w(zi, 2), ya = w(A(as), 2), Wo = L(ya, !0);
  k(as), k(Xn);
  var os = w(Xn, 2), Qn = A(os), ls = A(Qn), cs = (E) => {
    var M = nS(), B = A(M), ee = w(B, 2), pe = L(ee, !0), ve = w(ee, 2), we = A(ve), We = w(A(we)), Ne = L(We, !0);
    k(we);
    var ze = w(we, 2), rt = w(A(ze)), Et = L(rt, !0);
    k(ze);
    var st = w(ze, 2), wt = w(A(st)), ft = L(wt, !0);
    k(st);
    var at = w(st, 2), Ht = w(A(at)), $r = L(Ht, !0);
    k(at);
    var fr = w(at, 2), ti = w(A(fr)), ri = L(ti, !0);
    k(fr), k(ve), k(M), V((As) => {
      X(B, "src", As), R(pe, l(Pe).online ? "Network is online" : "Network is offline"), R(Ne, l(Pe).protocol), R(Et, l(Pe).host || "Local device"), R(ft, l(Pe).proxy), R($r, l(Pe).webSocket), R(ri, l(Pe).secure ? "Yes" : "No");
    }, [() => s("network")]), z(E, M);
  }, ka = (E) => {
    var M = aS(), B = A(M), ee = (ve) => {
      var we = Mr(), We = Pt(we);
      qe(We, 16, () => l(m), (Ne) => Ne, (Ne, ze) => {
        var rt = iS(), Et = A(rt), st = w(Et, 2), wt = A(st), ft = L(wt, !0), at = w(wt), Ht = L(at, !0);
        k(st), k(rt), V(($r, fr) => {
          X(rt, "data-files-recent-location", ze), X(Et, "src", $r), R(ft, fr), R(Ht, ze);
        }, [() => s("recent-locations"), () => tt(ze, "")]), C("click", rt, () => {
          K(ze);
        }), z(Ne, rt);
      }), z(ve, we);
    }, pe = (ve) => {
      var we = sS(), We = A(we);
      vn(), k(we), V((Ne) => X(We, "src", Ne), [() => s("recent-locations")]), z(ve, we);
    };
    ae(B, (ve) => {
      l(m).length ? ve(ee) : ve(pe, -1);
    }), k(M), z(E, M);
  }, us = (E) => {
    var M = oS();
    z(E, M);
  }, fs = (E) => {
    var M = lS(), B = A(M), ee = w(B, 2), pe = L(ee, !0);
    k(M), V((ve) => {
      X(B, "src", ve), R(pe, l(v));
    }, [() => ci("unknown.bin")]), z(E, M);
  }, ds = (E) => {
    var M = Mr(), B = Pt(M), ee = (ve) => {
      var we = Rf();
      qe(we, 21, () => l(p), (We) => We.id, (We, Ne) => {
        var ze = cS();
        let rt;
        var Et = A(ze), st = L(Et), wt = w(Et, 2), ft = L(wt, !0);
        k(ze), V((at) => {
          rt = Ue(ze, 1, "files-tile", null, rt, { selected: l(S) === "trash:" + l(Ne).id }), X(ze, "data-trash-item", l(Ne).id), X(ze, "title", l(Ne).originalPath), X(st, "src", at), R(ft, l(Ne).name);
        }, [() => ci(l(Ne).name)]), C("click", ze, () => {
          Be(l(Ne));
        }), z(We, ze);
      }), k(we), z(ve, we);
    }, pe = (ve) => {
      var we = uS(), We = A(we);
      vn(), k(we), V((Ne) => X(We, "src", Ne), [() => s("trash")]), z(ve, we);
    };
    ae(B, (ve) => {
      l(p).length ? ve(ee) : ve(pe, -1);
    }), z(E, M);
  }, hs = (E) => {
    var M = Rf();
    qe(M, 21, () => l(me), (B) => B.key, (B, ee) => {
      var pe = pS();
      let ve;
      var we = A(pe), We = A(we), Ne = (ft) => {
        var at = fS();
        V((Ht) => X(at, "src", Ht), [() => i(l(ee).path)]), z(ft, at);
      }, ze = (ft) => {
        var at = dS();
        V(() => X(at, "src", l(_)[l(ee).key])), qt("error", at, () => gt(l(ee).key)), qs(at), z(ft, at);
      }, rt = /* @__PURE__ */ be(() => Hr(l(ee)) && l(_)[l(ee).key] && !l(I)[l(ee).key]), Et = (ft) => {
        var at = hS();
        V((Ht) => X(at, "src", Ht), [() => ci(l(ee).name)]), z(ft, at);
      };
      ae(We, (ft) => {
        l(ee).kind === "dir" ? ft(Ne) : l(rt) ? ft(ze, 1) : ft(Et, -1);
      }), k(we);
      var st = w(we, 2), wt = L(st, !0);
      k(pe), V((ft) => {
        ve = Ue(pe, 1, "files-tile", null, ve, { selected: l(ee).key === l(S) }), X(pe, "data-files-entry", l(ee).path), X(pe, "data-files-kind", l(ee).kind), X(pe, "data-files-type", ft), X(pe, "title", l(ee).path), R(wt, l(ee).name);
      }, [() => l(ee).kind === "dir" ? "folder" : ru(l(ee).name)]), C("click", pe, () => {
        ke(l(ee));
      }), z(B, pe);
    }), k(M), z(E, M);
  }, ps = (E) => {
    var M = mS(), B = A(M), ee = w(B, 2), pe = L(ee, !0);
    k(M), V((ve, we) => {
      X(B, "src", ve), R(pe, we);
    }, [() => i(l(u)), () => l(y).trim() ? "No files match this search" : "This folder is empty"]), z(E, M);
  };
  ae(ls, (E) => {
    l(f) === "network" ? E(cs) : l(f) === "recent-locations" ? E(ka, 1) : l(g) ? E(us, 2) : l(v) ? E(fs, 3) : l(f) === "trash" ? E(ds, 4) : l(me).length ? E(hs, 5) : E(ps, -1);
  }), k(Qn);
  var an = w(Qn, 2);
  let Sa;
  var Uo = A(an), ms = (E) => {
    var M = SS(), B = Pt(M), ee = A(B), pe = (lt) => {
      var ct = vS();
      V((dr) => X(ct, "src", dr), [() => i(l(F).path)]), z(lt, ct);
    }, ve = (lt) => {
      var ct = gS();
      V(() => {
        X(ct, "src", l(x)), X(ct, "alt", l(F).name);
      }), qt("error", ct, () => gt(l(F).key)), qs(ct), z(lt, ct);
    }, we = /* @__PURE__ */ be(() => Hr(l(F)) && l(x)), We = (lt) => {
      var ct = bS(), dr = Pt(ct), xn = w(dr, 2), si = (ai) => {
        var Vo = wS();
        z(ai, Vo);
      }, Go = /* @__PURE__ */ be(() => Hr(l(F)) && l(I)[l(F).key]);
      ae(xn, (ai) => {
        l(Go) && ai(si);
      }), V((ai) => X(dr, "src", ai), [() => ci(l(F).name)]), z(lt, ct);
    };
    ae(ee, (lt) => {
      l(F).kind === "dir" ? lt(pe) : l(we) ? lt(ve, 1) : lt(We, -1);
    }), k(B);
    var Ne = w(B, 2), ze = L(Ne, !0), rt = w(Ne, 2), Et = L(rt, !0), st = w(rt, 2), wt = A(st), ft = w(A(wt)), at = L(ft, !0);
    k(wt);
    var Ht = w(wt, 2), $r = (lt) => {
      var ct = _S(), dr = w(A(ct)), xn = L(dr, !0);
      k(ct), V((si) => R(xn, si), [() => ic(l(F).size) || "Empty"]), z(lt, ct);
    };
    ae(Ht, (lt) => {
      l(F).kind === "file" && lt($r);
    });
    var fr = w(Ht, 2), ti = w(A(fr)), ri = L(ti, !0);
    k(fr);
    var As = w(fr, 2), Es = (lt) => {
      var ct = yS(), dr = w(A(ct)), xn = L(dr, !0);
      k(ct), V((si) => R(xn, si), [() => new Date(l(F).updated).toLocaleDateString()]), z(lt, ct);
    };
    ae(As, (lt) => {
      l(F).updated && lt(Es);
    }), k(st);
    var Li = w(st, 2), ni = A(Li), Is = L(ni, !0), ii = w(ni, 2), Zo = (lt) => {
      var ct = kS();
      C("click", ct, () => {
        Qe(l(F));
      }), z(lt, ct);
    };
    ae(ii, (lt) => {
      l(F).kind === "file" && lt(Zo);
    });
    var qo = w(ii, 2);
    k(Li), V((lt, ct) => {
      R(ze, l(F).name), R(Et, l(F).path), R(at, lt), R(ri, l(F).source === "workspace" ? "Workspace" : l(F).backend === "opfs" ? "OPFS" : l(F).backend === "indexeddb" ? "IndexedDB" : "Shared files"), R(Is, ct);
    }, [() => l(F).kind === "dir" ? "Folder" : p1(l(F).name, l(F).kind), () => l(F).kind === "dir" ? "Open folder" : Hr(l(F)) ? "View image" : "Open in Text Editor"]), C("click", ni, () => {
      Se();
    }), C("click", qo, () => {
      Y(l(F));
    }), z(E, M);
  }, on = (E) => {
    var M = xS(), B = Pt(M), ee = L(B), pe = w(B, 2), ve = L(pe, !0), we = w(pe, 2), We = L(we, !0), Ne = w(we, 2), ze = A(Ne), rt = w(A(ze)), Et = L(rt, !0);
    k(ze);
    var st = w(ze, 2), wt = w(A(st)), ft = L(wt, !0);
    k(st), k(Ne);
    var at = w(Ne, 2), Ht = A(at), $r = w(Ht, 2);
    k(at), V((fr, ti, ri) => {
      X(ee, "src", fr), R(ve, l(ne).name), R(We, l(ne).originalPath), R(Et, ti), R(ft, ri);
    }, [
      () => ci(l(ne).name),
      () => new Date(l(ne).deletedAt).toLocaleString(),
      () => ic(l(ne).content.length) || "Empty"
    ]), C("click", Ht, () => {
      et(l(ne));
    }), C("click", $r, () => {
      Nt(l(ne));
    }), z(E, M);
  }, vs = (E) => {
    var M = AS();
    z(E, M);
  };
  ae(Uo, (E) => {
    l(F) ? E(ms) : l(ne) ? E(on, 1) : E(vs, -1);
  }), k(an), k(os), k(kn);
  var ei = w(kn, 2), Ci = A(ei), Di = A(Ci), gs = (E) => {
    var M = Tr();
    V(() => R(M, `${l(p).length ?? ""} item${l(p).length === 1 ? "" : "s"} in Wastebin`)), z(E, M);
  }, ws = (E) => {
    var M = Tr("Network information");
    z(E, M);
  }, xa = (E) => {
    var M = Tr();
    V(() => R(M, `${l(h).length ?? ""} recent file${l(h).length === 1 ? "" : "s"}`)), z(E, M);
  }, bs = (E) => {
    var M = Tr();
    V(() => R(M, `${l(m).length ?? ""} recent location${l(m).length === 1 ? "" : "s"}`)), z(E, M);
  }, _s = (E) => {
    var M = Tr();
    V(() => R(M, `${l(me).length ?? ""} item${l(me).length === 1 ? "" : "s"} in ${l(u) ?? ""}`)), z(E, M);
  };
  ae(Di, (E) => {
    l(f) === "trash" ? E(gs) : l(f) === "network" ? E(ws, 1) : l(f) === "recent-files" ? E(xa, 2) : l(f) === "recent-locations" ? E(bs, 3) : E(_s, -1);
  }), k(Ci);
  var ys = w(Ci, 2), ks = L(ys, !0);
  k(ei);
  var Ss = w(ei, 2), xs = (E) => {
    var M = ES(), B = A(M), ee = A(B), pe = A(ee), ve = L(pe, !0), we = w(pe, 2);
    k(ee);
    var We = w(ee, 2), Ne = L(We), ze = w(We, 2), rt = A(ze), Et = L(rt, !0), st = w(rt, 2);
    k(ze), k(B), k(M), V(() => {
      X(B, "aria-label", l(O).entry.name), R(ve, l(O).entry.name), X(Ne, "src", l(O).url), X(Ne, "alt", l(O).entry.name), R(Et, l(O).entry.path);
    }), C("click", M, (wt) => {
      wt.target === wt.currentTarget && b(O, null);
    }), C("click", we, () => {
      b(O, null);
    }), qt("error", Ne, () => gt(l(O).entry.key)), qs(Ne), C("click", st, () => {
      l(O) && Qe(l(O).entry);
    }), z(E, M);
  };
  ae(Ss, (E) => {
    l(O) && E(xs);
  }), k(Ze), V((E) => {
    rn.disabled = !l(de), _n.disabled = !l(Oe), Ue(sn, 1, Zt(l(d) === "trash" ? "active" : "")), X(jo, "src", E), R(_a, `Wastebin${l(p).length ? " (" + l(p).length + ")" : ""}`), R(Wo, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), Sa = Ue(an, 1, "files-details", null, Sa, { empty: !l(F) && !l(ne) }), R(ks, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB");
  }, [() => s("trash")]), C("click", rn, () => {
    xe(-1);
  }), C("click", _n, () => {
    xe(1);
  }), C("click", Ti, () => {
    N(l(F)?.name);
  }), C("click", ss, () => {
    K(ut, { activeId: "home" });
  }), C("click", sn, () => {
    Q({
      id: "trash",
      label: "Wastebin",
      icon: "trash",
      image: s("trash"),
      special: "trash"
    });
  }), z(e, Ze), pt();
}
Lt([
  "click",
  "change",
  "keydown"
]);
var OS = /* @__PURE__ */ W("<em>•</em>"), PS = /* @__PURE__ */ W('<div class="editor-saveas"><span>Save as</span> <input type="text" data-editor-save-as-input="" aria-label="Save file path"/> <button type="button" class="editor-save" data-editor-save-as-confirm="">Save</button> <button type="button">Cancel</button></div>'), MS = /* @__PURE__ */ W('<div class="editor-error" role="alert"> </div>'), NS = /* @__PURE__ */ W('<div class="editor-loading">Loading file…</div>'), zS = /* @__PURE__ */ W('<textarea class="editor-textarea" data-editor-textarea="" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="Open a file from Files or start typing here."></textarea>'), CS = /* @__PURE__ */ W('<div class="editor-app"><div class="editor-toolbar"><div class="editor-file"><span class="editor-file-icon"><img alt="" draggable="false"/></span> <span class="editor-file-copy"><b> <!></b> <small> </small></span></div> <div class="editor-actions"><button type="button" data-editor-new="" title="New file">New</button> <button type="button" data-editor-open-files="" title="Open a file in Files">Open…</button> <button type="button" data-editor-reload="" title="Reload file">Reload</button> <button type="button" data-editor-download="" title="Download file">Download</button> <button type="button" class="editor-save" data-editor-save=""> </button></div></div> <!> <!> <div class="editor-body"><!></div> <div class="editor-status"><span> </span> <span> </span></div></div>');
function DS(e, t) {
  ht(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ U("Untitled.txt"), i = /* @__PURE__ */ U(""), s = /* @__PURE__ */ U("terminal"), a = /* @__PURE__ */ U(void 0), o = /* @__PURE__ */ U(""), c = /* @__PURE__ */ U(""), u = /* @__PURE__ */ U(""), f = /* @__PURE__ */ U(!1), d = /* @__PURE__ */ U(!1), h = /* @__PURE__ */ U(""), p = /* @__PURE__ */ U(""), m = /* @__PURE__ */ U(!1), g = /* @__PURE__ */ U(""), v = /* @__PURE__ */ U(void 0), y = null, S = /* @__PURE__ */ U(1), _ = /* @__PURE__ */ U(1);
  const I = /* @__PURE__ */ be(() => l(c) !== l(u)), x = /* @__PURE__ */ be(() => l(c) ? l(c).split(`
`).length : 1), O = /* @__PURE__ */ be(() => new TextEncoder().encode(l(c)).length);
  function T() {
    requestAnimationFrame(() => {
      try {
        l(v)?.focus();
      } catch {
      }
    });
  }
  function H() {
    b(n, "Untitled.txt"), b(i, ""), b(s, "terminal"), b(a, void 0), b(o, "text/plain"), b(c, ""), b(u, ""), b(h, ""), b(p, ""), b(m, !1), r().setWindowTitle(t.win.id, "Text Editor");
  }
  async function D(Y) {
    if (!Y) {
      y = null, H();
      return;
    }
    y = Y.id ?? null, b(f, !0), b(h, ""), b(p, ""), b(m, !1);
    try {
      const Se = typeof Y.content == "string" ? Y.content : await Yi(r(), {
        key: "",
        name: Y.name,
        kind: "file",
        path: Y.path,
        source: Y.source,
        backend: Y.source,
        workspaceId: Y.workspaceId,
        mime: Y.mime
      });
      b(n, Y.name, !0), b(i, Y.path, !0), b(s, Y.source, !0), b(a, Y.workspaceId, !0), b(o, Y.mime || ot(Y.name), !0), b(c, Se, !0), b(u, Se, !0), r().setWindowTitle(t.win.id, Y.name + " — Text Editor"), b(p, "Opened " + Y.path), T();
    } catch (Se) {
      b(n, Y.name, !0), b(i, Y.path, !0), b(s, Y.source, !0), b(a, Y.workspaceId, !0), b(o, Y.mime || ot(Y.name), !0), b(c, ""), b(u, ""), b(h, Se instanceof Error ? Se.message : String(Se), !0), r().setWindowTitle(t.win.id, Y.name + " — Text Editor");
    } finally {
      b(f, !1);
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
  async function G() {
    if (!l(d)) {
      if (!l(i)) {
        he();
        return;
      }
      b(d, !0), b(h, "");
      try {
        const Y = await yi(r(), {
          path: l(i),
          source: l(s),
          workspaceId: l(a),
          mime: l(o)
        }, l(c));
        b(u, l(c), !0), b(p, "Saved · " + l(i) + " · " + Y.backend.toUpperCase()), j();
      } catch (Y) {
        b(h, Y instanceof Error ? Y.message : String(Y), !0);
      } finally {
        b(d, !1);
      }
    }
  }
  function he() {
    b(g, l(i) || "/home/hummingbird/Workspace/" + (l(n) || "Untitled.txt"), !0), b(m, !0);
  }
  async function le() {
    const Y = Je(l(g));
    if (!Y || Y === "/") {
      b(h, "Enter a full file path.");
      return;
    }
    b(d, !0), b(h, "");
    try {
      const Se = Y.slice(Y.lastIndexOf("/") + 1) || "Untitled.txt";
      let et, Nt;
      if (qn(Y) === "/home/hummingbird/Workspace") {
        const At = r().files.find((Ze) => Ze.name === Se);
        if (At)
          await r().saveWorkspaceFile({
            id: At.id,
            name: Se,
            content: l(c),
            mime: ot(Se)
          }), et = "workspace", Nt = At.id;
        else {
          const Ze = await ip(r(), Y, l(c));
          et = Ze.source, Nt = Ze.workspaceId;
        }
      } else
        et = (await yi(r(), { path: Y }, l(c))).backend === "terminal" ? "terminal" : "vfs", Nt = void 0;
      b(n, Se, !0), b(i, Y, !0), b(s, et, !0), b(a, Nt, !0), b(o, ot(Se), !0), b(u, l(c), !0), b(m, !1), b(p, "Saved · " + Y), r().setWindowTitle(t.win.id, Se + " — Text Editor"), j();
    } catch (Se) {
      b(h, Se instanceof Error ? Se.message : String(Se), !0);
    } finally {
      b(d, !1);
    }
  }
  async function Z() {
    l(I) && !await r().confirm({
      title: "Discard changes?",
      message: "Unsaved changes in " + l(n) + " will be lost.",
      confirmLabel: "Discard",
      danger: !0
    }) || (H(), T());
  }
  async function oe() {
    l(i) && (l(I) && !await r().confirm({
      title: "Reload file?",
      message: "Unsaved changes in " + l(n) + " will be lost.",
      confirmLabel: "Reload",
      danger: !0
    }) || await D({
      name: l(n),
      path: l(i),
      source: l(s),
      workspaceId: l(a),
      mime: l(o)
    }));
  }
  function re() {
    r().openFilesAt(l(i) ? qn(l(i)) : ut, l(n));
  }
  function Ae() {
    r().downloadBlob(l(n), new Blob([l(c)], { type: l(o) || ot(l(n)) }));
  }
  function Ie() {
    if (!l(v)) return;
    const Y = l(c).slice(0, l(v).selectionStart || 0).split(`
`);
    b(S, Y.length, !0), b(_, (Y[Y.length - 1]?.length || 0) + 1);
  }
  function se(Y) {
    if ((Y.ctrlKey || Y.metaKey) && !Y.altKey && (Y.key === "s" || Y.key === "S")) {
      Y.preventDefault(), G();
      return;
    }
    if (Y.key === "Tab" && !Y.shiftKey && !Y.ctrlKey && !Y.metaKey && !Y.altKey) {
      if (Y.preventDefault(), !l(v)) return;
      const Se = l(v).selectionStart ?? l(c).length, et = l(v).selectionEnd ?? l(c).length;
      b(c, l(c).slice(0, Se) + "  " + l(c).slice(et)), requestAnimationFrame(() => {
        l(v) && (l(v).selectionStart = l(v).selectionEnd = Se + 2, Ie());
      });
    }
  }
  er(() => {
    D(r().editorRequest);
  }), Bt(() => {
    const Y = r().editorRequest;
    Y && (Y.id ?? null) !== y && D(Y);
  });
  var F = CS(), ne = A(F), me = A(ne), de = A(me), Oe = L(de), ce = w(de, 2), Ee = A(ce), Pe = A(Ee, !0), Le = w(Pe), it = (Y) => {
    var Se = OS();
    z(Y, Se);
  };
  ae(Le, (Y) => {
    l(I) && Y(it);
  }), k(Ee);
  var tt = w(Ee, 2), kt = L(tt, !0);
  k(ce), k(me);
  var Te = w(me, 2), Re = A(Te), mt = w(Re, 2), gt = w(mt, 2), Xe = w(gt, 2), ue = w(Xe, 2), N = L(ue, !0);
  k(Te), k(ne);
  var K = w(ne, 2), xe = (Y) => {
    var Se = PS(), et = w(A(Se), 2);
    Ke(et);
    var Nt = w(et, 2), At = w(Nt, 2);
    k(Se), V(() => Nt.disabled = l(d)), C("keydown", et, (Ze) => {
      Ze.key === "Enter" && (Ze.preventDefault(), le()), Ze.key === "Escape" && b(m, !1);
    }), Qt(et, () => l(g), (Ze) => b(g, Ze)), C("click", Nt, () => {
      le();
    }), C("click", At, () => {
      b(m, !1), b(h, "");
    }), z(Y, Se);
  };
  ae(K, (Y) => {
    l(m) && Y(xe);
  });
  var P = w(K, 2), Q = (Y) => {
    var Se = MS(), et = L(Se, !0);
    V(() => R(et, l(h))), z(Y, Se);
  };
  ae(P, (Y) => {
    l(h) && Y(Q);
  });
  var ge = w(P, 2), ke = A(ge), Be = (Y) => {
    var Se = NS();
    z(Y, Se);
  }, Rt = (Y) => {
    var Se = zS();
    gv(Se), nt(Se, (et) => b(v, et), () => l(v)), V(() => X(Se, "aria-label", "Editing " + l(n))), C("keydown", Se, se), C("keyup", Se, Ie), C("click", Se, Ie), C("input", Se, Ie), Qt(Se, () => l(c), (et) => b(c, et)), z(Y, Se);
  };
  ae(ke, (Y) => {
    l(f) ? Y(Be) : Y(Rt, -1);
  }), k(ge);
  var Wt = w(ge, 2), rr = A(Wt), $t = L(rr, !0), Ve = w(rr, 2), Qe = L(Ve);
  k(Wt), k(F), V((Y, Se) => {
    X(Oe, "src", Y), R(Pe, l(n)), R(kt, l(i) || "Not saved yet"), gt.disabled = !l(i) || l(f), ue.disabled = l(d) || l(f), R(N, l(d) ? "Saving…" : "Save"), R($t, l(p) || (l(I) ? "Unsaved changes" : l(i) ? "Ready" : "Start typing or open a file")), R(Qe, `${l(x) ?? ""} lines · Ln ${l(S) ?? ""}, Col ${l(_) ?? ""} · ${Se ?? ""}${l(o) ? " · " + l(o) : ""}`);
  }, [() => ci(l(n) || "Untitled.txt"), () => ic(l(O)) || "0 B"]), C("click", Re, () => {
    Z();
  }), C("click", mt, re), C("click", gt, () => {
    oe();
  }), C("click", Xe, Ae), C("click", ue, () => {
    G();
  }), z(e, F), pt();
}
Lt([
  "click",
  "keydown",
  "keyup",
  "input"
]);
var LS = /* @__PURE__ */ W('<button type="button"> </button>'), RS = /* @__PURE__ */ W('<div class="calculator-app"><input class="calculator-display" id="calc-display" readonly=""/> <div class="calculator-keys"></div></div>');
function FS(e, t) {
  ht(t, !0);
  let r = /* @__PURE__ */ U("");
  const n = /* @__PURE__ */ be(() => l(r) || "0");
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
    let y = "start";
    const S = () => {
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
      m.push(Number(_)), y = "value";
    else if (_ === "(")
      g.push(_), y = "open";
    else if (_ === ")") {
      for (; g.length && g.at(-1) !== "("; ) S();
      if (g.pop() !== "(") throw new Error("Mismatched parentheses");
      y = "value";
    } else {
      let I = _;
      if (I === "-" && [
        "start",
        "operator",
        "open"
      ].includes(y) && (I = "neg"), I !== "neg") for (; g.length && g.at(-1) !== "(" && (v[g.at(-1)] || 0) >= (v[I] || 0); ) S();
      g.push(I), y = "operator";
    }
    for (; g.length; ) {
      if (g.at(-1) === "(") throw new Error("Mismatched parentheses");
      S();
    }
    if (m.length !== 1 || !Number.isFinite(m[0])) throw new Error("Cannot calculate");
    return Number(m[0].toPrecision(11)).toString();
  }
  function s(h) {
    if (h === "C") b(r, "");
    else if (h === "⌫") b(r, l(r).slice(0, -1), !0);
    else if (h === "=") try {
      b(r, i(l(r)), !0);
    } catch {
      o();
    }
    else h === "±" ? b(r, l(r).startsWith("-") ? l(r).slice(1) : "-" + l(r), !0) : b(r, l(r) + ({
      "÷": "/",
      "×": "*",
      "−": "-"
    }[h] || h));
  }
  let a = /* @__PURE__ */ U("");
  function o() {
    b(a, "Error"), b(r, ""), setTimeout(() => {
      b(a, "");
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
  var u = RS(), f = A(u);
  Ke(f);
  var d = w(f, 2);
  qe(d, 21, () => c, (h) => h[0], (h, p) => {
    var m = LS(), g = L(m, !0);
    V(() => {
      Ue(m, 1, Zt(l(p)[1])), X(m, "data-calc", l(p)[0]), R(g, l(p)[0]);
    }), C("click", m, () => s(l(p)[0])), z(h, m);
  }), k(d), k(u), V(() => Ls(f, l(a) || l(n))), z(e, u), pt();
}
Lt(["click"]);
function ea(e) {
  return new URL(e, document.baseURI).href;
}
var Fa = null, $a = null;
function oc(e) {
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
function $S(e) {
  return new Promise((t) => {
    if (document.querySelector(`link[data-humming-asset="${e}"]`)) {
      t();
      return;
    }
    const r = document.createElement("link");
    r.rel = "stylesheet", r.href = e, r.dataset.hummingAsset = e, r.onload = () => t(), r.onerror = () => t(), document.head.append(r);
  });
}
function HS() {
  return Fa || (Fa = (async () => {
    const e = $S(ea("./assets/xterm/xterm.css"));
    if (await oc(ea("./assets/xterm/xterm.js")), await oc(ea("./assets/xterm/addon-fit.js")), await e, !window.Terminal) throw new Error("The terminal emulator did not load.");
  })().catch((e) => {
    throw Fa = null, e;
  })), Fa;
}
function up() {
  return $a || ($a = oc(ea("./assets/nano/nano.js")).then(() => {
    if (!window.createNanoModule) throw new Error("The GNU nano module did not load.");
  }).catch((e) => {
    throw $a = null, e;
  })), $a;
}
var Gr = null;
async function jS() {
  return await up(), window.createNanoModule({
    nanoHooks: {
      readByte: () => Gr ? Gr.readByte() : Promise.resolve(-1),
      readPending: () => Gr ? Gr.readPending() : -1,
      write: (e, t) => Gr?.write(e, t)
    },
    locateFile: (e) => ea("./assets/nano/" + e)
  });
}
async function BS(e) {
  const { shell: t, mount: r, onExit: n } = e;
  await Promise.all([HS(), up()]);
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
  const f = await jS(), d = await t.nanoMirror(), h = t.nanoSyncRoots(), p = new Set(d.directories);
  try {
    f.FS.mkdirTree("/home/hummingbird");
  } catch {
  }
  for (const F of d.directories) try {
    f.FS.mkdirTree(F);
  } catch {
  }
  for (const [F, ne] of Object.entries(d.files)) try {
    f.FS.readFile(F, { encoding: "utf8" }) !== ne && f.FS.writeFile(F, ne);
  } catch {
    try {
      f.FS.writeFile(F, ne);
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
  let y = !1, S = !1, _ = !1, I = null, x = null;
  const O = new TextDecoder("utf-8"), T = new TextEncoder(), H = { dispose() {
  } }, D = { dispose() {
  } }, j = typeof ResizeObserver < "u" ? new ResizeObserver(() => he()) : null;
  let G = 0;
  function he() {
    y || (G && cancelAnimationFrame(G), G = requestAnimationFrame(() => {
      G = 0, u();
    }));
  }
  function le(F) {
    if (!y)
      for (const ne of T.encode(F)) v.length ? v.shift()(ne) : g.push(ne);
  }
  function Z() {
    v.length && v.shift()(-2);
  }
  const oe = {
    readByte() {
      return g.length ? Promise.resolve(g.shift()) : y ? Promise.resolve(-1) : new Promise((F) => v.push(F));
    },
    readPending() {
      return g.length ? g.shift() : -1;
    },
    write(F, ne) {
      const me = O.decode(ne, { stream: !0 });
      me && (me.includes("\x1B[?1049h") && (_ = !0), o.write(me), _ && me.includes("\x1B[?1049l") && !I && !y && (I = setTimeout(() => {
        Ae(0, "");
      }, 60)));
    }
  };
  Gr = oe, H.dispose = o.onData((F) => le(F)).dispose, D.dispose = o.onResize(() => {
    if (!(!S || y)) {
      try {
        f._nano_send_winch?.();
      } catch {
      }
      Z();
    }
  }).dispose, j && j.observe(r);
  async function re() {
    const F = [], ne = [], me = /* @__PURE__ */ new Set(), de = /* @__PURE__ */ new Map(), Oe = (ce) => {
      let Ee = [];
      try {
        Ee = f.FS.readdir(ce);
      } catch {
        return;
      }
      for (const Pe of Ee) {
        if (Pe === "." || Pe === "..") continue;
        const Le = ce === "/" ? "/" + Pe : ce + "/" + Pe;
        let it;
        try {
          it = f.FS.stat(Le);
        } catch {
          continue;
        }
        if (f.FS.isDir(it.mode))
          me.has(Le) || (me.add(Le), Oe(Le));
        else try {
          const tt = f.FS.readFile(Le, { encoding: "utf8" });
          typeof tt == "string" && de.set(Le, tt);
        } catch {
        }
      }
    };
    for (const ce of h) try {
      f.FS.isDir(f.FS.stat(ce).mode) && Oe(ce);
    } catch {
    }
    for (const ce of me)
      p.has(ce) || ce === "/home/hummingbird" || ce === "/home/hummingbird/Workspace" || ce === "/tmp" || await t.nanoMakeDir(ce);
    for (const [ce, Ee] of de)
      if (!(ce.endsWith(".swp") || /\/\.[^/]+\.swp$/.test(ce)) && !(Object.prototype.hasOwnProperty.call(d.files, ce) && d.files[ce] === Ee))
        try {
          await t.nanoWrite(ce, Ee), F.push(ce);
        } catch {
        }
    for (const ce of Object.keys(d.files))
      if (!de.has(ce) && h.some((Ee) => ce === Ee || ce.startsWith(Ee + "/")))
        try {
          await t.nanoDelete(ce), ne.push(ce);
        } catch {
        }
    return {
      changed: F,
      removed: ne
    };
  }
  async function Ae(F, ne) {
    if (y) return;
    y = !0, S = !1, I && clearTimeout(I), x && clearTimeout(x), G && cancelAnimationFrame(G), j?.disconnect();
    try {
      H.dispose();
    } catch {
    }
    try {
      D.dispose();
    } catch {
    }
    for (const de of v.splice(0)) de(-1);
    Gr === oe && (Gr = null);
    let me = [];
    try {
      const de = await re();
      me = [...de.changed, ...de.removed];
    } catch {
    }
    try {
      o.write(`\r
`);
    } catch {
    }
    await new Promise((de) => setTimeout(de, 30));
    try {
      o.dispose();
    } catch {
    }
    n({
      exitCode: F,
      message: ne,
      changed: me
    });
  }
  try {
    o.focus();
  } catch {
  }
  const Ie = t.nanoResolveArgs(e.args);
  S = !0;
  try {
    f.callMain(Ie);
  } catch (F) {
    return await Ae(1, F instanceof Error ? F.message : String(F)), {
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
    y || se() || Ae(1, _ ? "" : "GNU nano exited before the interface opened.");
  }, 1200);
  function se() {
    return _ ? !0 : v.length > 0 || g.length > 0;
  }
  return {
    focus() {
      try {
        o.focus();
      } catch {
      }
    },
    paste(F) {
      try {
        o.paste(F);
      } catch {
        le(F);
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
        y = !0, S = !1;
        for (const F of v.splice(0)) F(-1);
        Gr === oe && (Gr = null), j?.disconnect(), re().catch(() => {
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
var WS = /* @__PURE__ */ W('<p class="terminal-banner">HummingOS terminal</p>'), US = /* @__PURE__ */ W('<p class="console-boot"> </p>'), ZS = /* @__PURE__ */ W('<div class="terminal-command-line"><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <span class="terminal-command-text"> </span></div>'), qS = /* @__PURE__ */ W("<pre> </pre>"), GS = /* @__PURE__ */ W('<div class="console-output" id="console-output" role="log" aria-label="Terminal scrollback"><!> <!> <!> <form><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <input id="console-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"/></form></div>'), VS = /* @__PURE__ */ W('<div class="console-nano-loading" role="status">Starting GNU nano…</div>'), KS = /* @__PURE__ */ W('<div class="console-nano-shell" data-console-nano="true"><!> <div class="console-nano-terminal"></div></div>'), JS = /* @__PURE__ */ W('<div class="console-app" role="application" aria-label="Console"><!> <div class="terminal-context-menu" id="terminal-context-menu" role="menu" tabindex="-1"><button type="button" data-terminal-action="copy" role="menuitem">Copy selected text</button> <button type="button" data-terminal-action="paste" role="menuitem">Paste</button> <button type="button" data-terminal-action="select-all" role="menuitem">Select all</button> <div class="terminal-context-divider"></div> <button type="button" data-terminal-action="clear" role="menuitem">Clear scrollback</button> <button type="button" data-terminal-action="reset" role="menuitem">Reset terminal</button></div> <span aria-hidden="true"></span></div>');
function YS(e, t) {
  ht(t, !0);
  const r = t1(t.api), n = xi(() => Array.isArray(t.api.bootLog) ? t.api.bootLog : []);
  let i = /* @__PURE__ */ U($e([])), s = /* @__PURE__ */ U(!0), a = /* @__PURE__ */ U(!0), o = /* @__PURE__ */ U(!1), c = /* @__PURE__ */ U(""), u = /* @__PURE__ */ U($e(r.promptPath())), f = /* @__PURE__ */ U(!1), d = /* @__PURE__ */ U(0), h = /* @__PURE__ */ U(0), p = /* @__PURE__ */ U(!1), m = /* @__PURE__ */ U(null), g = /* @__PURE__ */ U(!1), v = /* @__PURE__ */ U(""), y = null, S, _, I, x, O, T, H = 0, D = !1;
  function j() {
    I && (I.scrollTop = I.scrollHeight);
  }
  function G() {
    b(f, !1);
  }
  function he(N, K) {
    !T || !_ || (T.style.left = Math.max(0, Math.min(_.clientWidth - 9, N)) + "px", T.style.top = Math.max(0, Math.min(_.clientHeight - 18, K)) + "px", b(p, !0));
  }
  function le() {
    const N = x;
    if (!N?.isConnected || !_) return;
    const K = document.createElement("canvas").getContext("2d");
    if (!K) return;
    K.font = getComputedStyle(N).font;
    const xe = N.getBoundingClientRect(), P = _.getBoundingClientRect(), Q = N.selectionStart ?? N.value.length, ge = N.value.slice(0, Q);
    he(xe.left - P.left + K.measureText(ge).width - N.scrollLeft, xe.top - P.top + 1);
  }
  function Z() {
    const N = x;
    if (!N || N.disabled) return;
    N.focus({ preventScroll: !0 });
    const K = N.value.length;
    try {
      N.setSelectionRange(K, K);
    } catch {
    }
    requestAnimationFrame(() => {
      D || le();
    });
  }
  function oe(N) {
    N.length && b(i, [...l(i), ...N], !0);
  }
  async function re(N) {
    if (N.preventDefault(), l(o) || D) return;
    G();
    const K = l(c).trim();
    if (!K) {
      b(c, ""), await Yt(), j(), Z();
      return;
    }
    const xe = r.promptPath();
    b(o, !0);
    const P = await r.submit(K);
    if (!D) {
      if (P.run?.kind === "nano") {
        H += 1, oe([{
          id: -H,
          kind: "command",
          text: K,
          promptPath: xe
        }]), b(u, r.promptPath(), !0), b(c, ""), b(o, !1), b(p, !1), G(), b(m, {
          args: P.run.args,
          cwd: P.run.cwd
        }, !0), b(g, !0), b(v, ""), await Yt(), j(), await Ae();
        return;
      }
      P.clear ? (b(i, [], !0), b(s, !!P.showBanner, !0), b(a, !1)) : (H += 1, oe([{
        id: -H,
        kind: "command",
        text: K,
        promptPath: xe
      }, ...P.entries])), b(u, r.promptPath(), !0), b(c, ""), b(o, !1), await Yt(), j(), Z();
    }
  }
  async function Ae() {
    const N = l(m);
    if (!(!N || !S))
      try {
        y && (y.kill(), y = null);
        const K = await BS({
          shell: r,
          args: N.args,
          cwd: N.cwd,
          mount: S,
          onExit: (xe) => {
            Ie(xe);
          }
        });
        if (D || !l(m) || N !== l(m)) {
          K.kill();
          return;
        }
        y = K, b(g, !1), K.focus();
      } catch (K) {
        b(g, !1), y = null, await Ie({
          exitCode: 1,
          message: K instanceof Error ? K.message : String(K),
          changed: []
        });
      }
  }
  async function Ie(N) {
    if (y = null, b(m, null), b(g, !1), D) return;
    const K = N.changed.length ? " · " + N.changed.length + " file" + (N.changed.length === 1 ? "" : "s") + " saved" : "", xe = N.message ? N.message : "GNU nano closed" + K;
    oe([{
      id: -++H,
      kind: N.exitCode ? "error" : "muted",
      text: xe
    }]), b(u, r.promptPath(), !0), await Yt(), j(), Z();
  }
  async function se(N) {
    if (N.key === "ArrowUp") {
      const K = r.historyUp();
      if (K !== null) {
        N.preventDefault(), b(c, K, !0), await Yt();
        const xe = l(c).length;
        try {
          x.setSelectionRange(xe, xe);
        } catch {
        }
        requestAnimationFrame(() => le());
      }
    } else if (N.key === "ArrowDown") {
      const K = r.historyDown();
      if (K !== null) {
        N.preventDefault(), b(c, K, !0), await Yt();
        const xe = l(c).length;
        try {
          x.setSelectionRange(xe, xe);
        } catch {
        }
        requestAnimationFrame(() => le());
      }
    } else if (N.key === "Tab") {
      N.preventDefault();
      const K = x?.selectionStart ?? l(c).length, xe = r.complete(l(c), K);
      xe.printed && oe([{
        id: -++H,
        kind: "muted",
        text: xe.printed
      }]), b(c, xe.value, !0), await Yt();
      try {
        x.setSelectionRange(xe.cursor, xe.cursor);
      } catch {
      }
      j(), le();
    } else (N.ctrlKey || N.metaKey) && N.key.toLowerCase() === "l" ? (N.preventDefault(), b(i, [], !0), b(s, !1), b(a, !1), await Yt(), j(), Z()) : N.key === "Escape" && G();
  }
  function F(N) {
    N.key === "Escape" && G();
  }
  async function ne(N) {
    if (O?.contains(N.target)) return;
    if (l(m)) {
      if (N.target?.closest(".terminal-context-menu")) return;
      y?.focus();
      return;
    }
    const K = x;
    if (!(!K || K.disabled)) {
      if (N.target === K) {
        requestAnimationFrame(() => le());
        return;
      }
      window.getSelection()?.toString() || Z();
    }
  }
  function me(N) {
    l(f) && O && !O.contains(N.target) && G();
  }
  function de() {
    le();
  }
  function Oe(N) {
    N.target === x && le();
  }
  function ce(N) {
    N.target === x && le();
  }
  function Ee(N) {
    if (N.preventDefault(), !_) return;
    const K = _.getBoundingClientRect();
    b(d, Math.max(4, Math.min(K.width - 196, N.clientX - K.left)), !0), b(h, Math.max(4, Math.min(K.height - 214, N.clientY - K.top)), !0), b(f, !0);
  }
  async function Pe() {
    let N = (l(m) && y ? y.getSelection() : "") || window.getSelection()?.toString() || "";
    const K = x;
    if (!N && K && K.selectionStart !== K.selectionEnd && (N = K.value.slice(K.selectionStart ?? 0, K.selectionEnd ?? 0)), !N) {
      t.api.showToast("Select terminal text to copy.");
      return;
    }
    try {
      await navigator.clipboard.writeText(N), t.api.showToast("Copied selected text.");
    } catch {
      const xe = document.createElement("textarea");
      xe.value = N, document.body.append(xe), xe.select();
      try {
        document.execCommand("copy"), t.api.showToast("Copied selected text.");
      } catch {
        t.api.showToast("Clipboard access was blocked.");
      }
      xe.remove();
    }
  }
  async function Le() {
    const N = x;
    if (!(!l(m) && !N))
      try {
        const K = await navigator.clipboard.readText();
        if (l(m) && y) {
          y.focus(), y.paste(K);
          return;
        }
        if (!N) return;
        N.focus();
        const xe = N.selectionStart ?? N.value.length, P = N.selectionEnd ?? N.value.length;
        N.setRangeText(K, xe, P, "end"), b(c, N.value, !0), requestAnimationFrame(() => le());
      } catch {
        t.api.showToast("Clipboard access was blocked. Use Ctrl+V in the prompt.");
      }
  }
  function it() {
    if (!I) return;
    const N = document.createRange();
    N.selectNodeContents(I);
    const K = window.getSelection();
    K && (K.removeAllRanges(), K.addRange(N));
  }
  async function tt(N) {
    G(), !(l(m) && (N === "clear" || N === "reset" || N === "select-all")) && (N === "copy" ? await Pe() : N === "paste" ? await Le() : N === "select-all" ? it() : N === "clear" ? (b(i, [], !0), b(s, !1), b(a, !1)) : N === "reset" && (b(i, [], !0), b(a, !1), b(s, !0), await Yt(), j(), Z()), (N === "copy" || N === "paste" || N === "select-all") && (await Yt(), le()));
  }
  function kt(N) {
    const K = N.target.closest("[data-terminal-action]");
    K?.dataset.terminalAction && tt(K.dataset.terminalAction);
  }
  er(() => {
    const N = () => {
      x === document.activeElement && le();
    };
    return window.addEventListener("resize", N), j(), Z(), () => {
      D = !0, y && (y.kill(), y = null), window.removeEventListener("resize", N);
    };
  });
  var Te = JS(), Re = A(Te), mt = (N) => {
    var K = GS(), xe = A(K), P = (Ve) => {
      var Qe = WS();
      z(Ve, Qe);
    };
    ae(xe, (Ve) => {
      l(s) && Ve(P);
    });
    var Q = w(xe, 2), ge = (Ve) => {
      var Qe = Mr(), Y = Pt(Qe);
      qe(Y, 17, () => n, qi, (Se, et) => {
        var Nt = US(), At = L(Nt, !0);
        V((Ze) => R(At, Ze), [() => Q0(l(et))]), z(Se, Nt);
      }), z(Ve, Qe);
    };
    ae(Q, (Ve) => {
      l(a) && Ve(ge);
    });
    var ke = w(Q, 2);
    qe(ke, 17, () => l(i), (Ve) => Ve.id, (Ve, Qe) => {
      var Y = Mr(), Se = Pt(Y), et = (At) => {
        var Ze = ZS(), nr = A(Ze), tn = w(A(nr), 2), rn = L(tn, !0);
        vn(), k(nr);
        var _n = w(nr, 2), yn = L(_n, !0);
        k(Ze), V(() => {
          R(rn, l(Qe).promptPath), R(yn, l(Qe).text);
        }), z(At, Ze);
      }, Nt = (At) => {
        var Ze = qS(), nr = L(Ze, !0);
        V(() => {
          Ue(Ze, 1, "terminal-result" + (l(Qe).kind === "error" ? " terminal-error" : l(Qe).kind === "muted" ? " terminal-muted" : l(Qe).kind === "hummingfetch" ? " hummingfetch-output" : "")), R(nr, l(Qe).text);
        }), z(At, Ze);
      };
      ae(Se, (At) => {
        l(Qe).kind === "command" ? At(et) : At(Nt, -1);
      }), z(Ve, Y);
    });
    var Be = w(ke, 2), Rt = A(Be), Wt = w(A(Rt), 2), rr = L(Wt, !0);
    vn(), k(Rt);
    var $t = w(Rt, 2);
    Ke($t), nt($t, (Ve) => x = Ve, () => x), k(Be), k(K), nt(K, (Ve) => I = Ve, () => I), V(() => {
      Ue(Be, 1, Zt(l(o) ? "console-form terminal-submitted-line" : "console-form")), R(rr, l(u)), $t.disabled = l(o), Ue($t, 1, Zt(l(o) ? "terminal-submitted-input" : void 0));
    }), qt("submit", Be, re), C("keydown", $t, se), Qt($t, () => l(c), (Ve) => b(c, Ve)), z(N, K);
  }, gt = (N) => {
    var K = KS(), xe = A(K), P = (ge) => {
      var ke = VS();
      z(ge, ke);
    };
    ae(xe, (ge) => {
      l(g) && ge(P);
    });
    var Q = w(xe, 2);
    nt(Q, (ge) => S = ge, () => S), k(K), z(N, K);
  };
  ae(Re, (N) => {
    l(m) ? N(gt, -1) : N(mt);
  });
  var Xe = w(Re, 2);
  nt(Xe, (N) => O = N, () => O);
  var ue = w(Xe, 2);
  nt(ue, (N) => T = N, () => T), k(Te), nt(Te, (N) => _ = N, () => _), V(() => {
    X(Xe, "hidden", !l(f)), Bn(Xe, `left:${l(d) ?? ""}px;top:${l(h) ?? ""}px`), Ue(ue, 1, Zt(l(p) ? "terminal-floating-cursor is-visible" : "terminal-floating-cursor"));
  }), C("contextmenu", Te, Ee), C("click", Te, ne), C("pointerdown", Te, me), C("keydown", Te, F), C("input", Te, de), C("keyup", Te, Oe), C("focusin", Te, ce), C("click", Xe, kt), C("keydown", Xe, F), z(e, Te), pt();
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
var yl = /* @__PURE__ */ new Map(), XS = /* @__PURE__ */ W('<button type="button"> </button>'), QS = /* @__PURE__ */ W('<img alt=""/>'), ex = /* @__PURE__ */ W('<button type="button" class="settings-picture-button">Remove picture</button>'), tx = /* @__PURE__ */ W('<p class="settings-avatar-error" role="alert"> </p>'), rx = /* @__PURE__ */ W("<option> </option>"), nx = /* @__PURE__ */ W('<button type="button"><i></i> </button>'), ix = /* @__PURE__ */ W('<img class="wall-swatch" alt="" loading="lazy" decoding="async"/>'), sx = /* @__PURE__ */ W('<span class="wall-swatch wall-swatch-flurry" aria-hidden="true"></span>'), ax = /* @__PURE__ */ W('<button type="button"><!> <b> </b></button>'), ox = /* @__PURE__ */ W('<div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small> <button type="button" class="settings-link">Refresh</button></div>'), lx = /* @__PURE__ */ W('<span class="settings-app-icon"><!></span>'), cx = /* @__PURE__ */ W('<label><input type="checkbox"/> <span> </span></label>'), ux = /* @__PURE__ */ W('<div class="settings-app-perms"></div>'), fx = /* @__PURE__ */ W('<p class="settings-app-noperms">No permissions requested.</p>'), dx = /* @__PURE__ */ W('<div class="settings-app-card"><div class="settings-app-head"><!> <div class="settings-app-title"><b> </b> <small> </small></div></div> <!> <div class="settings-app-actions"><button type="button">Open</button> <button type="button" class="settings-uninstall">Uninstall</button></div></div>'), hx = /* @__PURE__ */ W('<div class="settings-apps"></div>'), px = /* @__PURE__ */ W('<p class="settings-apps-empty">No installed applications yet.</p>'), mx = /* @__PURE__ */ W('<p class="settings-inline-note" id="disk-note"> </p>'), vx = /* @__PURE__ */ W('<div class="settings-app"><aside class="settings-sidebar"><b>Settings</b> <!></aside> <div class="settings-page"><section class="settings-account" id="settings-account"><h2>Account</h2> <div class="settings-account-row"><span class="settings-account-avatar" aria-hidden="true"><!></span> <div class="settings-account-info"><b> </b></div> <button type="button" class="settings-signin" data-action="signin"> </button></div> <div class="settings-picture-actions"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden=""/> <button type="button" class="settings-picture-button"> </button> <!></div> <!> <label class="setting-check"><span><b>Login screen when HummingOS opens</b></span> <input id="lock-on-open" type="checkbox"/></label> <label class="setting-check settings-select-row"><span><b>Automatic locking</b></span> <select id="auto-lock-minutes"></select></label></section> <section id="settings-appearance"><h2>Appearance</h2> <div class="theme-grid"></div> <label class="setting-range"><span><b>Accent color</b></span> <input type="color" id="accent-color"/></label> <label class="setting-check settings-select-row"><span><b>Text size</b></span> <select id="font-scale"><option>Small (90%)</option><option>Normal (100%)</option><option>Large (110%)</option><option>Extra large (120%)</option></select></label> <label class="setting-check settings-select-row"><span><b>Desktop zoom</b></span> <select id="zoom-level"><option>75%</option><option>80%</option><option>90%</option><option>100%</option><option>110%</option><option>125%</option><option>150%</option></select></label> <label class="setting-check"><span><b>Hummingbird app icons</b></span> <input id="hummingbird-icons" type="checkbox"/></label> <label class="setting-range"><span><b>App corner roundness</b></span> <input id="app-corner-radius" type="range" min="0" max="32" step="1"/> <output id="app-corner-radius-value"> </output></label> <label class="setting-check"><span><b>Animations</b></span> <input id="animations" type="checkbox"/></label></section> <section id="settings-background"><h2>Desktop background</h2> <div class="wall-grid"></div> <div class="wall-apply-row"><span> </span> <button type="button" data-wall-apply="">Apply</button></div></section> <section id="settings-taskbar"><h2>Home taskbar</h2> <div class="theme-grid taskbar-mode-grid"><button type="button" data-taskbar-mode="docked"><i class="swatch docked"></i>Docked</button> <button type="button" data-taskbar-mode="floating"><i class="swatch floating"></i>Floating island</button></div> <label class="setting-check"><span><b>Liquid glass</b></span> <input id="taskbar-liquid-glass" type="checkbox"/></label> <label class="setting-check"><span><b>Automatically hide Home taskbar</b></span> <input id="taskbar-autohide" type="checkbox"/></label> <label class="setting-range"><span><b>Taskbar transparency</b></span> <input id="taskbar-transparency" type="range" min="0" max="90" step="1"/> <output id="taskbar-transparency-value"> </output></label> <label class="setting-check settings-select-row"><span><b>Icon size</b></span> <select id="taskbar-icon-size"><option>Small</option><option>Normal</option><option>Large</option></select></label> <label class="setting-check"><span><b>Show seconds in clock</b></span> <input id="taskbar-show-seconds" type="checkbox"/></label> <label class="setting-check"><span><b>24-hour clock</b></span> <input id="clock-24h" type="checkbox"/></label></section> <section id="settings-desktop"><h2>Desktop</h2> <label class="setting-check"><span><b>Show desktop icons</b></span> <input id="show-desktop-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Reduce motion</b></span> <input id="reduce-motion" type="checkbox"/></label> <div class="settings-action-row"><button type="button" class="settings-startup">Reset desktop settings</button></div></section> <section id="settings-browser"><h2>Browser opening</h2> <label class="field"><b>Open Browser in</b> <select id="browser-open-mode"><option>Normal page</option><option>about:blank</option><option>blob:</option></select></label> <label class="setting-check"><span><b>Automatically use this opening mode</b></span> <input id="browser-auto-open" type="checkbox"/></label></section> <section id="settings-applications"><h2>Applications</h2> <div class="settings-app-actions"><input type="file" accept=".hmng,application/x-hummingos-package" hidden=""/> <input type="file" accept=".html,.htm,text/html" hidden=""/> <button type="button" class="settings-startup">Install .hmng package</button> <button type="button" class="settings-startup">Import HTML app</button></div> <!> <!></section> <section id="settings-files"><h2>Files &amp; disk</h2> <label class="setting-range"><span><b>Disk size</b></span> <input id="disk-size" type="number" min="1" max="1024" step="1"/> <output>GB</output></label> <div class="settings-action-row"><button type="button" class="settings-startup" id="disk-apply"> </button> <button type="button" class="settings-startup">Refresh storage</button></div> <!> <div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small></div> <div class="settings-action-row"><button type="button" class="settings-startup settings-logout">Clear browser data</button></div></section> <section id="settings-network"><h2>Network</h2> <dl class="settings-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Origin</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div></dl></section> <section id="settings-about"><h2>About this desktop</h2> <div class="settings-action-row"><button type="button" data-action="logout" class="settings-startup settings-logout" title="Lock HummingOS and return to the login screen">Log out / Lock screen</button> <button type="button" data-action="startup" class="settings-startup">Return to startup</button></div></section></div></div>');
function gx(e, t) {
  ht(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ U(null);
  const i = /* @__PURE__ */ be(() => l(n) ?? r().prefs.wallpaper);
  let s = /* @__PURE__ */ U($e({})), a, o, c, u = /* @__PURE__ */ U(""), f = /* @__PURE__ */ U(!1), d = /* @__PURE__ */ U(null), h = /* @__PURE__ */ U(!1), p = /* @__PURE__ */ U(null), m = /* @__PURE__ */ U(10), g = /* @__PURE__ */ U(!1), v = /* @__PURE__ */ U(""), y = /* @__PURE__ */ U("#2f7fb8"), S, _ = /* @__PURE__ */ U("account");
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
  function x($) {
    b(_, $, !0);
    const J = document.getElementById("settings-" + $);
    if (!J || !S) return;
    const fe = S.scrollTop + J.getBoundingClientRect().top - S.getBoundingClientRect().top - 8;
    S.scrollTo({
      top: Math.max(0, fe),
      behavior: r().prefs.reduceMotion || !r().prefs.animations ? "auto" : "smooth"
    });
  }
  function O() {
    if (!S) return;
    const $ = S.getBoundingClientRect().top;
    let J = I[0];
    for (const fe of I) {
      const ye = document.getElementById("settings-" + fe);
      ye && ye.getBoundingClientRect().top - $ <= 30 && (J = fe);
    }
    J !== l(_) && b(_, J, !0);
  }
  const T = /* @__PURE__ */ be(() => r().activeAccount), H = /* @__PURE__ */ be(() => r().apps.filter(($) => $.source !== "builtin")), D = /* @__PURE__ */ be(() => !l(d)?.quota || !l(d)?.usage ? 0 : Math.min(100, Math.round(l(d).usage / l(d).quota * 1e3) / 10));
  function j($) {
    const J = Number($) || 0;
    return J < 1024 ? J + " B" : J < 1048576 ? (J / 1024).toFixed(1) + " KB" : J < 1073741824 ? (J / 1048576).toFixed(1) + " MB" : (J / 1073741824).toFixed(2) + " GB";
  }
  async function G($, J) {
    if (l(s)[$]) return;
    const fe = yl.get($);
    if (fe) {
      b(s, {
        ...l(s),
        [$]: fe
      }, !0);
      return;
    }
    const ye = lp($);
    if (ye)
      try {
        if (typeof createImageBitmap == "function") {
          const St = await fetch(`./assets/wallpapers/${J}`, { cache: "force-cache" });
          if (!St.ok) throw new Error("HTTP " + St.status);
          const Sr = await St.blob(), hr = await createImageBitmap(Sr, {
            resizeWidth: 360,
            resizeHeight: 204,
            resizeQuality: "low"
          }), ir = document.createElement("canvas");
          ir.width = hr.width, ir.height = hr.height;
          const xr = ir.getContext("2d", { alpha: !1 });
          if (xr) {
            xr.drawImage(hr, 0, 0, ir.width, ir.height), hr.close?.();
            let Kt = await new Promise((ln) => ir.toBlob(ln, "image/webp", 0.58));
            if (Kt || (Kt = await new Promise((ln) => ir.toBlob(ln, "image/jpeg", 0.58))), Kt) {
              const ln = URL.createObjectURL(Kt);
              yl.set($, ln), b(s, {
                ...l(s),
                [$]: ln
              }, !0);
              return;
            }
          }
          hr.close?.();
        }
        yl.set($, ye), b(s, {
          ...l(s),
          [$]: ye
        }, !0);
      } catch {
        b(s, {
          ...l(s),
          [$]: ye
        }, !0);
      }
  }
  async function he() {
    try {
      b(d, await r().storage?.storageEstimate?.() || null, !0);
    } catch {
      b(d, null);
    }
    try {
      b(p, await navigator.storage?.persisted?.() ?? null, !0);
    } catch {
    }
    if (!l(v)) {
      const $ = Math.max(10, Math.round((l(d)?.quota || 0) / 1073741824 * 10) / 10);
      b(m, r().prefs.virtualDiskGb || $, !0);
    }
  }
  async function le() {
    b(g, !0), b(v, "");
    const $ = Math.max(1, Math.min(1024, Number(l(m)) || 10));
    b(m, $, !0);
    try {
      navigator.storage?.persist && await navigator.storage.persist(), b(p, await navigator.storage?.persisted?.() ?? l(p), !0);
      const J = r().storage;
      J?.setSystemMetadata && await J.setSystemMetadata("virtualDiskGb", $), r().prefs.virtualDiskGb = $, r().savePrefs(), b(d, await r().storage?.storageEstimate?.() || l(d), !0);
      const fe = (l(d)?.quota || 0) / 1073741824;
      b(v, `Disk size set to ${$} GB in HummingOS. This browser allows about ${fe.toFixed(1)} GB of storage for this site, so the real limit is ${Math.min($, fe).toFixed(1)} GB.`);
    } catch (J) {
      b(v, J instanceof Error ? J.message : String(J), !0);
    } finally {
      b(g, !1);
    }
  }
  async function Z() {
    if (await r().confirm({
      title: "Clear all HummingOS data?",
      message: "This removes files, apps, accounts and settings stored in this browser.",
      confirmLabel: "Clear data",
      danger: !0
    }))
      try {
        if (navigator.storage?.getDirectory) {
          const $ = await navigator.storage.getDirectory();
          for await (const [J] of $.entries()) try {
            await $.removeEntry(J, { recursive: !0 });
          } catch {
          }
        }
        r().showToast("Browser data cleared. Reload to start fresh.");
      } catch ($) {
        r().showToast($ instanceof Error ? $.message : String($), "error");
      }
  }
  er(() => {
    let $ = !1;
    return (async () => {
      for (const J of Qs) {
        if ($) return;
        J.file && await G(J.id, J.file);
      }
    })(), he(), (async () => {
      try {
        const J = r().storage, fe = Number(await J?.getSystemMetadata?.("virtualDiskGb", 0));
        fe > 0 ? b(m, fe, !0) : b(m, r().prefs.virtualDiskGb || l(m), !0), b(y, r().prefs.accentColor || "#2f7fb8", !0);
      } catch {
      }
    })(), () => {
      $ = !0;
    };
  });
  function oe() {
    r().setWallpaper(l(i)), r().showToast("Desktop background applied");
  }
  async function re($) {
    const J = $.currentTarget, fe = J.files?.[0];
    if (J.value = "", !(!fe || !l(T))) {
      b(u, ""), b(f, !0);
      try {
        await r().updateAvatar(l(T).id, fe);
      } catch (ye) {
        b(u, ye instanceof Error ? ye.message : String(ye), !0);
      } finally {
        b(f, !1);
      }
    }
  }
  async function Ae() {
    if (l(T)) {
      b(u, "");
      try {
        await r().removeAvatar(l(T).id);
      } catch ($) {
        b(u, $ instanceof Error ? $.message : String($), !0);
      }
    }
  }
  async function Ie($) {
    const J = $.currentTarget, fe = J.files?.[0];
    if (J.value = "", !!fe) {
      b(h, !0);
      try {
        const ye = new Uint8Array(await fe.arrayBuffer());
        await r().promptInstallHmng(ye, fe.name);
      } catch (ye) {
        r().showToast(ye instanceof Error ? ye.message : String(ye), "error");
      } finally {
        b(h, !1);
      }
    }
  }
  async function se($) {
    const J = $.currentTarget, fe = J.files?.[0];
    if (J.value = "", !!fe)
      try {
        if (fe.size > 4194304) throw new Error("HTML apps up to 4 MB can be imported here. Use an HMNG package for larger apps.");
        const ye = await fe.text();
        await r().installHtmlText(ye, fe.name);
      } catch (ye) {
        r().showToast(ye instanceof Error ? ye.message : String(ye), "error");
      }
  }
  function F($, J) {
    const fe = $.grantedPermissions || [], ye = fe.includes(J) ? fe.filter((St) => St !== J) : [...fe, J];
    r().setAppPermissions($.id, ye);
  }
  function ne($) {
    return $.runtime === "hmng" ? "HMNG executable" : "HTML application";
  }
  function me($) {
    r().prefs.taskbarTransparency = Math.max(0, Math.min(90, Number($) || 0));
  }
  function de($) {
    r().prefs.appCornerRadius = Math.max(0, Math.min(32, Math.round(Number($) || 0)));
  }
  var Oe = vx(), ce = A(Oe), Ee = w(A(ce), 2);
  qe(Ee, 17, () => I, qi, ($, J) => {
    var fe = XS();
    let ye;
    var St = L(fe, !0);
    V(() => {
      X(fe, "data-settings-jump", l(J)), ye = Ue(fe, 1, "", null, ye, { active: l(_) === l(J) }), R(St, l(J) === "account" ? "Account" : l(J) === "appearance" ? "Appearance" : l(J) === "background" ? "Desktop background" : l(J) === "taskbar" ? "Home taskbar" : l(J) === "desktop" ? "Desktop" : l(J) === "browser" ? "Browser opening" : l(J) === "applications" ? "Applications" : l(J) === "files" ? "Files & disk" : l(J) === "network" ? "Network" : "About");
    }), C("click", fe, () => x(l(J))), z($, fe);
  }), k(ce);
  var Pe = w(ce, 2), Le = A(Pe), it = w(A(Le), 2), tt = A(it), kt = A(tt), Te = ($) => {
    var J = QS();
    V(() => X(J, "src", r().avatar)), z($, J);
  }, Re = ($) => {
    var J = Tr();
    V((fe) => R(J, fe), [() => Gs(r().displayName)]), z($, J);
  };
  ae(kt, ($) => {
    r().avatar ? $(Te) : $(Re, -1);
  }), k(tt);
  var mt = w(tt, 2), gt = A(mt), Xe = L(gt, !0);
  k(mt);
  var ue = w(mt, 2), N = L(ue, !0);
  k(it);
  var K = w(it, 2), xe = A(K);
  nt(xe, ($) => a = $, () => a);
  var P = w(xe, 2), Q = L(P, !0), ge = w(P, 2), ke = ($) => {
    var J = ex();
    V(() => J.disabled = l(f)), C("click", J, Ae), z($, J);
  };
  ae(ge, ($) => {
    l(T)?.avatar && $(ke);
  }), k(K);
  var Be = w(K, 2), Rt = ($) => {
    var J = tx(), fe = L(J, !0);
    V(() => R(fe, l(u))), z($, J);
  };
  ae(Be, ($) => {
    l(u) && $(Rt);
  });
  var Wt = w(Be, 2), rr = w(A(Wt), 2);
  Ke(rr), k(Wt);
  var $t = w(Wt, 2), Ve = w(A($t), 2);
  qe(Ve, 21, () => M1, ($) => $.value, ($, J) => {
    var fe = rx(), ye = L(fe, !0), St = {};
    V((Sr) => {
      R(ye, l(J).label), St !== (St = Sr) && (fe.value = (fe.__value = St) ?? "");
    }, [() => String(l(J).value)]), z($, fe);
  }), k(Ve);
  var Qe;
  Ms(Ve), k($t), k(Le);
  var Y = w(Le, 2), Se = w(A(Y), 2);
  qe(Se, 21, () => op, ($) => $.id, ($, J) => {
    var fe = nx(), ye = A(fe), St = w(ye, 1, !0);
    k(fe), V(() => {
      Ue(fe, 1, Zt(r().prefs.theme === l(J).id ? "selected" : "")), X(fe, "data-theme-choice", l(J).id), Ue(ye, 1, `swatch ${l(J).id ?? ""}`), R(St, l(J).label);
    }), C("click", fe, () => r().setTheme(l(J).id)), z($, fe);
  }), k(Se);
  var et = w(Se, 2), Nt = w(A(et), 2);
  Ke(Nt), k(et);
  var At = w(et, 2), Ze = w(A(At), 2), nr = A(Ze);
  nr.value = nr.__value = "90";
  var tn = w(nr);
  tn.value = tn.__value = "100";
  var rn = w(tn);
  rn.value = rn.__value = "110";
  var _n = w(rn);
  _n.value = _n.__value = "120", k(Ze);
  var yn;
  Ms(Ze), k(At);
  var ns = w(At, 2), nn = w(A(ns), 2), Ei = A(nn);
  Ei.value = Ei.__value = "75";
  var Ii = w(Ei);
  Ii.value = Ii.__value = "80";
  var is = w(Ii);
  is.value = is.__value = "90";
  var Ti = w(is);
  Ti.value = Ti.__value = "100";
  var ss = w(Ti);
  ss.value = ss.__value = "110";
  var Oi = w(ss);
  Oi.value = Oi.__value = "125";
  var ba = w(Oi);
  ba.value = ba.__value = "150", k(nn);
  var kn;
  Ms(nn), k(ns);
  var Xn = w(ns, 2), Pi = w(A(Xn), 2);
  Ke(Pi), k(Xn);
  var sn = w(Xn, 2), Sn = w(A(sn), 2);
  Ke(Sn);
  var jo = w(Sn, 2), Bo = L(jo);
  k(sn);
  var _a = w(sn, 2), Mi = w(A(_a), 2);
  Ke(Mi), k(_a), k(Y);
  var Ni = w(Y, 2), zi = w(A(Ni), 2);
  qe(zi, 21, () => Qs, ($) => $.id, ($, J) => {
    var fe = ax(), ye = A(fe), St = (xr) => {
      var Kt = ix();
      V(() => {
        X(Kt, "src", l(s)[l(J).id] || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="), X(Kt, "data-wallpaper-preview", l(J).id);
      }), z(xr, Kt);
    }, Sr = (xr) => {
      var Kt = sx();
      V(() => X(Kt, "data-wallpaper-preview", l(J).id)), z(xr, Kt);
    };
    ae(ye, (xr) => {
      l(J).file ? xr(St) : xr(Sr, -1);
    });
    var hr = w(ye, 2), ir = L(hr, !0);
    k(fe), V(() => {
      Ue(fe, 1, Zt(l(i) === l(J).id ? "selected" : "")), X(fe, "data-wall-choice", l(J).id), R(ir, l(J).label);
    }), C("click", fe, () => {
      b(n, l(J).id, !0);
    }), z($, fe);
  }), k(zi);
  var as = w(zi, 2), ya = A(as), Wo = L(ya, !0), os = w(ya, 2);
  k(as), k(Ni);
  var Qn = w(Ni, 2), ls = w(A(Qn), 2), cs = A(ls), ka = w(cs, 2);
  k(ls);
  var us = w(ls, 2), fs = w(A(us), 2);
  Ke(fs), k(us);
  var ds = w(us, 2), hs = w(A(ds), 2);
  Ke(hs), k(ds);
  var ps = w(ds, 2), an = w(A(ps), 2);
  Ke(an);
  var Sa = w(an, 2), Uo = L(Sa);
  k(ps);
  var ms = w(ps, 2), on = w(A(ms), 2), vs = A(on);
  vs.value = vs.__value = "small";
  var ei = w(vs);
  ei.value = ei.__value = "normal";
  var Ci = w(ei);
  Ci.value = Ci.__value = "large", k(on);
  var Di;
  Ms(on), k(ms);
  var gs = w(ms, 2), ws = w(A(gs), 2);
  Ke(ws), k(gs);
  var xa = w(gs, 2), bs = w(A(xa), 2);
  Ke(bs), k(xa), k(Qn);
  var _s = w(Qn, 2), ys = w(A(_s), 2), ks = w(A(ys), 2);
  Ke(ks), k(ys);
  var Ss = w(ys, 2), xs = w(A(Ss), 2);
  Ke(xs), k(Ss);
  var E = w(Ss, 2), M = L(E);
  k(_s);
  var B = w(_s, 2), ee = w(A(B), 2), pe = w(A(ee), 2), ve = A(pe);
  ve.value = ve.__value = "normal";
  var we = w(ve);
  we.value = we.__value = "about:blank";
  var We = w(we);
  We.value = We.__value = "blob", k(pe);
  var Ne;
  Ms(pe), k(ee);
  var ze = w(ee, 2), rt = w(A(ze), 2);
  Ke(rt), k(ze), k(B);
  var Et = w(B, 2), st = w(A(Et), 2), wt = A(st);
  nt(wt, ($) => o = $, () => o);
  var ft = w(wt, 2);
  nt(ft, ($) => c = $, () => c);
  var at = w(ft, 2), Ht = w(at, 2);
  k(st);
  var $r = w(st, 2), fr = ($) => {
    var J = ox(), fe = A(J), ye = L(fe), St = w(fe, 2), Sr = L(St, !0), hr = w(St, 2);
    k(J), V((ir) => {
      Bn(ye, `width:${l(D)}%`), R(Sr, ir);
    }, [() => l(d)?.quota ? `${j(l(d).usage)} used of ${j(l(d).quota)}` : "Storage usage is not available."]), C("click", hr, () => {
      he();
    }), z($, J);
  };
  ae($r, ($) => {
    r().storage?.storageEstimate && $(fr);
  });
  var ti = w($r, 2), ri = ($) => {
    var J = hx();
    qe(J, 21, () => l(H), (fe) => fe.id, (fe, ye) => {
      var St = dx(), Sr = A(St), hr = A(Sr), ir = (pr) => {
        var Ar = lx(), Ts = A(Ar);
        ki(Ts, {
          get app() {
            return l(ye);
          },
          get hummingbird() {
            return r().prefs.hummingbirdIcons;
          }
        }), k(Ar), z(pr, Ar);
      }, xr = /* @__PURE__ */ be(() => nc(l(ye)));
      ae(hr, (pr) => {
        l(xr) && pr(ir);
      });
      var Kt = w(hr, 2), ln = A(Kt), Tp = L(ln, !0), Op = w(ln, 2), Pp = L(Op);
      k(Kt), k(Sr);
      var hu = w(Sr, 2), Mp = (pr) => {
        var Ar = ux();
        qe(Ar, 20, () => l(ye).permissions, (Ts) => Ts, (Ts, Os) => {
          var Aa = cx(), Ea = A(Aa);
          Ke(Ea);
          var Cp = w(Ea, 2), Dp = L(Cp, !0);
          k(Aa), V((Lp, Rp, Fp) => {
            X(Aa, "title", Lp), mr(Ea, Rp), R(Dp, Fp);
          }, [
            () => ec(Os)?.description || "",
            () => (l(ye).grantedPermissions || []).includes(Os),
            () => ec(Os)?.title || Os
          ]), C("change", Ea, () => F(l(ye), Os)), z(Ts, Aa);
        }), k(Ar), z(pr, Ar);
      }, Np = (pr) => {
        var Ar = fx();
        z(pr, Ar);
      };
      ae(hu, (pr) => {
        l(ye).permissions.length ? pr(Mp) : pr(Np, -1);
      });
      var pu = w(hu, 2), mu = A(pu), zp = w(mu, 2);
      k(pu), k(St), V((pr, Ar) => {
        R(Tp, l(ye).name), R(Pp, `v${l(ye).version ?? ""} · ${pr ?? ""} · ${Ar ?? ""}${l(ye).signed ? " · signed" : ""}`);
      }, [() => ne(l(ye)), () => l(ye).source === "custom" ? "HTML/custom app" : l(ye).packageSize ? j(l(ye).packageSize) : "installed"]), C("click", mu, () => r().openApp(l(ye).id)), C("click", zp, () => {
        r().uninstallApp(l(ye).id);
      }), z(fe, St);
    }), k(J), z($, J);
  }, As = ($) => {
    var J = px();
    z($, J);
  };
  ae(ti, ($) => {
    l(H).length ? $(ri) : $(As, -1);
  }), k(Et);
  var Es = w(Et, 2), Li = w(A(Es), 2), ni = w(A(Li), 2);
  Ke(ni), vn(2), k(Li);
  var Is = w(Li, 2), ii = A(Is), Zo = L(ii, !0), qo = w(ii, 2);
  k(Is);
  var lt = w(Is, 2), ct = ($) => {
    var J = mx(), fe = L(J, !0);
    V(() => R(fe, l(v))), z($, J);
  };
  ae(lt, ($) => {
    l(v) && $(ct);
  });
  var dr = w(lt, 2), xn = A(dr), si = L(xn), Go = w(xn, 2), ai = L(Go);
  k(dr);
  var Vo = w(dr, 2), vp = L(Vo);
  k(Es);
  var Ko = w(Es, 2), lu = w(A(Ko), 2), Jo = A(lu), gp = w(A(Jo)), wp = L(gp, !0);
  k(Jo);
  var Yo = w(Jo, 2), bp = w(A(Yo)), _p = L(bp, !0);
  k(Yo);
  var Xo = w(Yo, 2), yp = w(A(Xo)), kp = L(yp, !0);
  k(Xo);
  var Qo = w(Xo, 2), Sp = w(A(Qo)), xp = L(Sp, !0);
  k(Qo);
  var cu = w(Qo, 2), Ap = w(A(cu)), Ep = L(Ap, !0);
  k(cu), k(lu), k(Ko);
  var uu = w(Ko, 2), fu = w(A(uu), 2), du = A(fu), Ip = w(du, 2);
  k(fu), k(uu), k(Pe), nt(Pe, ($) => S = $, () => S), k(Oe), V(($, J, fe, ye) => {
    R(Xe, r().displayName), R(N, l(T) ? "Switch account" : "Sign in"), P.disabled = !l(T) || l(f), R(Q, l(f) ? "Saving picture…" : l(T)?.avatar ? "Change picture" : "Choose profile picture"), mr(rr, r().prefs.lockOnOpen), Qe !== (Qe = $) && (Ve.value = (Ve.__value = Qe) ?? "", Ri(Ve, Qe)), Ls(Nt, l(y)), yn !== (yn = J) && (Ze.value = (Ze.__value = yn) ?? "", Ri(Ze, yn)), kn !== (kn = fe) && (nn.value = (nn.__value = kn) ?? "", Ri(nn, kn)), mr(Pi, r().prefs.hummingbirdIcons), Ls(Sn, r().prefs.appCornerRadius), R(Bo, `${r().prefs.appCornerRadius ?? ""}px`), mr(Mi, r().prefs.animations), R(Wo, l(i) === r().prefs.wallpaper ? "Current background" : "Background selected — not applied yet"), os.disabled = l(i) === r().prefs.wallpaper, Ue(cs, 1, Zt(r().prefs.taskbarMode === "docked" ? "selected" : "")), Ue(ka, 1, Zt(r().prefs.taskbarMode === "floating" ? "selected" : "")), mr(fs, r().prefs.taskbarLiquidGlass), mr(hs, r().prefs.taskbarAutoHide), Ls(an, r().prefs.taskbarTransparency), R(Uo, `${r().prefs.taskbarTransparency ?? ""}%`), Di !== (Di = r().prefs.taskbarIconSize) && (on.value = (on.__value = Di) ?? "", Ri(on, Di)), mr(ws, r().prefs.taskbarShowSeconds), mr(bs, r().prefs.clock24Hour), mr(ks, r().prefs.showDesktopIcons), mr(xs, r().prefs.reduceMotion), Ne !== (Ne = r().prefs.browserOpenMode) && (pe.value = (pe.__value = Ne) ?? "", Ri(pe, Ne)), mr(rt, r().prefs.browserAutoOpenMode), at.disabled = l(h), Ht.disabled = l(h), Ls(ni, l(m)), ii.disabled = l(g), R(Zo, l(g) ? "Applying…" : "Set disk size"), Bn(si, `width:${l(D)}%`), R(ai, `${ye ?? ""} · ${r().storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"}${l(p) === null ? "" : l(p) ? " · persistent" : " · best effort"}`), R(wp, r().networkInfo.protocol), R(_p, r().networkInfo.host || "Local file"), R(kp, r().networkInfo.origin), R(xp, r().networkInfo.proxy), R(Ep, r().networkInfo.webSocket);
  }, [
    () => String(r().prefs.autoLockMinutes),
    () => String(r().prefs.fontScale),
    () => String(r().prefs.zoomLevel),
    () => l(d)?.quota ? `${j(l(d).usage)} used of ${j(l(d).quota)} available (${l(D)}%)` : "Storage usage is not available in this browser."
  ]), qt("scroll", Pe, O), C("click", ue, () => r().openSignInPrompt()), C("change", xe, re), C("click", P, () => a?.click()), C("change", rr, ($) => r().setLockOnOpen($.currentTarget.checked)), C("change", Ve, ($) => r().setAutoLockMinutes(Number($.currentTarget.value))), C("input", Nt, ($) => {
    b(y, $.currentTarget.value, !0), r().setPref("accentColor", l(y));
  }), C("change", Ze, ($) => r().setPref("fontScale", Number($.currentTarget.value))), C("change", nn, ($) => r().setZoomLevel(Number($.currentTarget.value))), C("change", Pi, ($) => r().setPref("hummingbirdIcons", $.currentTarget.checked)), C("input", Sn, ($) => de(Number($.currentTarget.value))), C("change", Sn, () => r().savePrefs()), C("change", Mi, ($) => r().setPref("animations", $.currentTarget.checked)), C("click", os, oe), C("click", cs, () => r().setPref("taskbarMode", "docked")), C("click", ka, () => r().setPref("taskbarMode", "floating")), C("change", fs, ($) => r().setPref("taskbarLiquidGlass", $.currentTarget.checked)), C("change", hs, ($) => r().setPref("taskbarAutoHide", $.currentTarget.checked)), C("input", an, ($) => me(Number($.currentTarget.value))), C("change", an, () => r().savePrefs()), C("change", on, ($) => r().setPref("taskbarIconSize", $.currentTarget.value)), C("change", ws, ($) => r().setPref("taskbarShowSeconds", $.currentTarget.checked)), C("change", bs, ($) => r().setPref("clock24Hour", $.currentTarget.checked)), C("change", ks, ($) => r().setPref("showDesktopIcons", $.currentTarget.checked)), C("change", xs, ($) => r().setReduceMotion($.currentTarget.checked)), C("click", M, () => {
    r().resetPrefs(), b(y, r().prefs.accentColor, !0), r().showToast("Desktop settings reset");
  }), C("change", pe, ($) => {
    r().prefs.browserOpenMode = $.currentTarget.value, r().savePrefs();
  }), C("change", rt, ($) => {
    r().prefs.browserAutoOpenMode = $.currentTarget.checked, r().savePrefs();
  }), C("change", wt, Ie), C("change", ft, se), C("click", at, () => o?.click()), C("click", Ht, () => c?.click()), C("input", ni, ($) => {
    b(m, Number($.currentTarget.value) || 10, !0);
  }), C("click", ii, le), C("click", qo, () => {
    he();
  }), C("click", vp, () => {
    Z();
  }), C("click", du, () => r().logout()), C("click", Ip, () => r().returnToStartup()), z(e, Oe), pt();
}
Lt([
  "click",
  "change",
  "input"
]);
var wx = /* @__PURE__ */ W('<div class="about-app"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/> <h2>HummingOS</h2> <dl><div><dt>Environment</dt><dd>JavaScript only</dd></div> <div><dt>Platform</dt><dd> </dd></div> <div><dt>Storage</dt><dd> </dd></div> <div><dt>Desktop</dt><dd>HummingOS shell (Svelte 5)</dd></div> <div><dt>Applications</dt><dd> </dd></div> <div><dt>Executables</dt><dd>HMNG packages · HTML apps</dd></div></dl> <p class="about-credit">Original code and materials by humming[bird]Tech. Used and modified under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p></div>');
function bx(e, t) {
  ht(t, !0);
  var r = wx(), n = w(A(r), 4), i = w(A(n), 2), s = w(A(i)), a = L(s);
  k(i);
  var o = w(i, 2), c = w(A(o)), u = L(c, !0);
  k(o);
  var f = w(o, 4), d = w(A(f)), h = L(d);
  k(f), vn(2), k(n), vn(2), k(r), V(() => {
    R(a, `HummingOS ${t.controller.version ?? ""}`), R(u, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), R(h, `${t.controller.apps.length ?? ""} registered`);
  }), z(e, r), pt();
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
], _x = [...rs], yx = [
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
], kx = [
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
], Sx = [
  ...rs,
  5,
  4,
  1,
  3,
  1,
  1
], xx = [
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
], Ax = [
  0,
  97,
  115,
  109,
  13,
  0,
  1,
  0
], Ex = [
  ...rs,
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
var kl = null;
function fp(e = !1) {
  if (kl && !e) return kl;
  const t = typeof WebAssembly < "u", r = typeof SharedArrayBuffer < "u", n = typeof globalThis < "u" && globalThis.crossOriginIsolated === !0, i = {
    core: t && li(_x),
    gc: t && li(kx),
    simd: t && li(yx),
    threads: t && r && n && li(Sx),
    exceptions: t && li(xx),
    componentModel: t && li(Ax),
    memory64: t && li(Ex),
    crossOriginIsolated: n
  };
  return kl = i, i;
}
function Ix(e, t) {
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
var Sl = {
  wasm: "core",
  "wasm-gc": "gc",
  "wasm-simd": "simd",
  "wasm-threads": "threads",
  "wasm-exceptions": "exceptions",
  "wasm-component": "componentModel"
}, Tx = /* @__PURE__ */ new Set([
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
function Ox(e, t) {
  if (e.requiredRuntimes?.length) return e.requiredRuntimes;
  const r = /* @__PURE__ */ new Set();
  if (e.entry.html && r.add("html"), (e.entry.module || e.entry.worker) && r.add("esm"), e.entry.worker && r.add("worker"), e.entry.variant) for (const n of Object.values(e.entry.variant))
    n.html && r.add("html"), n.module && r.add("esm");
  for (const n of t?.modules || [])
    n.type.startsWith("wasm") && r.add("wasm"), (n.type === "wasm-gc" || n.type === "wasmgc") && r.add("wasm-gc"), n.type === "wasm-component" && r.add("wasm-component"), n.type === "webcomponent" && r.add("webcomponents");
  return Array.from(r);
}
function Px(e, t, r) {
  const n = [], i = [], s = !!(e.entry.variant && (e.entry.variant.default || e.entry.variant["no-wasm-gc"]));
  e.compatibility?.minRuntime && h0("1.0.0", e.compatibility.minRuntime) < 0 && (n.push("runtime"), i.push(`This application needs HummingOS runtime ${e.compatibility.minRuntime} or newer.`));
  for (const o of Ox(e, r)) {
    if (o in Sl) {
      if (!t[Sl[o]]) {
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
    Tx.has(o) || (n.push(o), i.push(`This application needs the "${o}" runtime, which this version of HummingOS does not support.`));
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
      u && (t[Sl[c]] || n.includes(c) || (s ? i.push(`${f} is not available in this browser; the fallback build will be used.`) : (n.push(c), i.push(`This application needs ${f}, which this browser does not support.`))));
  }
  return {
    ok: n.length === 0,
    missing: n,
    messages: i
  };
}
var Mx = [
  "app/",
  "index/",
  "META-INF/"
], Nx = /* @__PURE__ */ new Set([
  "mimetype",
  "hmng.json",
  "integrity.json"
]);
function Ff(e) {
  let t = String(e || "").replace(/\\/g, "/");
  for (; t.startsWith("./"); ) t = t.slice(2);
  return t = t.replace(/^\/+/, ""), !t || Nx.has(t) || Mx.some((r) => t.startsWith(r)) ? t : "app/" + t;
}
var dp = `:root{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="light"]{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="dark"]{color-scheme:dark;--hummingos-bg:#1b2128;--hummingos-surface:#202730;--hummingos-surface-2:#252c35;--hummingos-text:#e7edf3;--hummingos-muted:#a9b5c0;--hummingos-border:#3a4652;--hummingos-accent:#5b9fd4;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#00000066}
html{background-color:var(--hummingos-bg);color:var(--hummingos-text)}`;
function vi(e) {
  const t = (typeof e == "string" ? e : e && typeof e == "object" && "theme" in e ? String(e.theme ?? "") : "").trim().toLowerCase();
  return t === "night" || t === "graphite" || t === "forest" || t === "dark" ? "dark" : "light";
}
function bo(e) {
  return vi(e) === "dark" ? "#1b2128" : "#f4f7fb";
}
var zx = `(function () {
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
function Cx(e, t) {
  const r = vi(t), n = `<style id="hummingos-theme">${dp}</style><script data-hummingos-theme-bootstrap>window.__HUMMINGOS_THEME__=${JSON.stringify(r)};${zx}<\/script>`, i = String(e ?? ""), s = /<head\b[^>]*>/i.exec(i);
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
var Dx = 33554432;
function Lx(e, t) {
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
async function Rx(e, t) {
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
function Fx(e) {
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
        const v = Math.max(160, Math.min(8192, Math.round(Number(g.width) || 0))), y = Math.max(160, Math.min(8192, Math.round(Number(g.height) || 0)));
        if (!Number.isFinite(v) || !Number.isFinite(y) || v <= 0 || y <= 0) throw new te("HMNG_BAD_REQUEST", "Window size must be a positive number.");
        return t.window.resize(v, y), !0;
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
        const y = v instanceof Uint8Array ? v : new Uint8Array(v);
        return { data: ua(y) };
      }
      case "fs.writeFile": {
        f("storage");
        const v = String(g.path ?? ""), y = g.data === void 0 || g.data === null ? "" : String(g.data), S = g.encoding === "base64" ? po(y) : y;
        return await t.files.write(v, S), !0;
      }
      case "fs.list":
        return f("storage"), { entries: await t.files.list(g.prefix ? String(g.prefix) : void 0) };
      case "fs.remove":
        return f("storage"), await t.files.remove(String(g.path ?? "")), !0;
      case "downloads.save": {
        f("downloads");
        const v = g.data === void 0 || g.data === null ? "" : String(g.data), y = g.encoding === "base64" ? po(v) : new TextEncoder().encode(v), S = new Blob([y], { type: String(g.mime || "application/octet-stream") });
        return t.download(String(g.name || "download").replace(/[\\/:*?"<>|]/g, "_"), S), !0;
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
        if (r.allowedHosts && r.allowedHosts.length && !Lx(v.hostname, r.allowedHosts)) throw new te("HMNG_PERMISSION_DENIED", `"${v.hostname}" is not in the allowed host list of this application.`);
        const y = {};
        if (g.headers && typeof g.headers == "object") for (const [x, O] of Object.entries(g.headers)) y[x] = String(O);
        const S = {
          method: String(g.method || "GET").toUpperCase(),
          headers: y,
          body: g.body === null || g.body === void 0 ? null : String(g.body)
        }, _ = r.fetch ? await r.fetch(v.href, S) : await Rx(v.href, S), I = r.maxFetchBytes || Dx;
        if (_.bytes.byteLength > I) throw new te("HMNG_BAD_REQUEST", "The network response is too large for a sandboxed application.");
        return {
          ok: _.ok,
          status: _.status,
          statusText: _.statusText,
          url: _.url,
          headers: _.headers,
          body: ua(_.bytes)
        };
      }
      case "dialog.message": {
        const v = String(g.title ?? "").slice(0, 120), y = String(g.text ?? "").slice(0, 2e3);
        return r.dialogMessage ? await r.dialogMessage(v, y) : t.notify(v || e.app.name, y), { ok: !0 };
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
    const y = v.id, S = String(v.method || ""), _ = v.params && typeof v.params == "object" ? v.params : {};
    Promise.resolve().then(() => d(S, _)).then((I) => c({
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
        message: Wd(I),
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
function $x(e) {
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
  return Hx.replace("__HUMMINGOS_CONFIG__", r);
}
var Hx = `(function () {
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
})();`, jx = /(\b(?:import|export)\s+(?:[^'";]*?\s+from\s+)?)(['"])([^'"\n]+)\2/g, Bx = /(\bimport\s*\(\s*)(['"])([^'"\n]+)\2/g, Wx = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
function lc(e, t, r) {
  const n = (s) => {
    if (!s) return s;
    if (s.startsWith("hmng:/")) return "hmng:/" + (s.slice(6).startsWith("app/") ? s.slice(6) : "app/" + s.slice(6).replace(/^\/+/, ""));
    if (!s.startsWith("./") && !s.startsWith("../") && !s.startsWith("/")) return s;
    const a = s.split("#")[0].split("?")[0], o = $h(t, a), c = [
      o,
      o + ".js",
      o + ".mjs",
      o + "/index.js"
    ];
    for (const u of c) if (u && r[u]) return "hmng:/" + u;
    return s;
  };
  let i = e.replace(jx, (s, a, o, c) => {
    const u = n(c);
    return u === c ? s : `${a}${o}${u}${o}`;
  });
  return i = i.replace(Bx, (s, a, o, c) => {
    const u = n(c);
    return u === c ? s : `${a}${o}${u}${o}`;
  }), i;
}
function ta(e, t) {
  return `data:${Ro(e)};base64,${ua(t[e])}`;
}
function ui(e, t, r) {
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
  return i.startsWith("app/") ? s = i : i.startsWith("/") ? s = "app/" + i.replace(/^\/+/, "") : s = $h(t, i), s && r[s] ? s : null;
}
function cc(e, t, r) {
  return e.replace(Wx, (n, i, s) => {
    const a = ui(s, t, r);
    return a ? `url("${ta(a, r)}")` : n;
  });
}
function Ux(e, t, r) {
  return e.split(",").map((n) => {
    const i = n.trim();
    if (!i) return i;
    const s = i.split(/\s+/), a = ui(s[0], t, r);
    return a && (s[0] = ta(a, r)), s.join(" ");
  }).join(", ");
}
function Zx(e, t) {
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
var qx = `(function () {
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
function hp() {
  const e = globalThis.crypto;
  if (e?.getRandomValues) {
    const t = /* @__PURE__ */ new Uint8Array(16);
    return e.getRandomValues(t), Array.from(t, (r) => r.toString(16).padStart(2, "0")).join("");
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function Gx(e, t, r) {
  const n = Af(e.name), i = "hmng:/" + r;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${n}</title><style>html,body{margin:0;height:100%;font-family:system-ui,sans-serif}#hmng-root{height:100%}</style></head>
<body data-hmng-entry="${t}"><div id="hmng-root"></div>
<script type="module">import '${Af(i)}';<\/script>
</body>
</html>`;
}
function Vx(e, t) {
  const r = e.head, n = r.querySelector("meta[charset]");
  let i = n || null;
  const s = n ? n.nextSibling : r.firstChild;
  for (const a of t)
    i ? r.insertBefore(a, i.nextSibling) : r.insertBefore(a, s), i = a;
}
function Kx(e, t, r, n) {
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
    const m = p.getAttribute("href") || "", g = ui(m, o, r);
    if (!g) {
      /^(https?:)?\/\//i.test(m) && p.remove();
      continue;
    }
    const v = s.createElement("style"), y = p.getAttribute("media");
    y && v.setAttribute("media", y), v.setAttribute("data-hmng-href", m), v.textContent = cc(Or(r[g]), g, r), p.replaceWith(v);
  }
  for (const p of Array.from(s.querySelectorAll("style"))) p.textContent = cc(p.textContent || "", o, r);
  for (const p of Array.from(s.querySelectorAll("script"))) {
    const m = p.getAttribute("src");
    if (m) {
      const y = ui(m, o, r);
      if (!y) {
        /^(https?:)?\/\//i.test(m) && p.remove();
        continue;
      }
      const S = String(p.getAttribute("type") || "").toLowerCase(), _ = s.createElement("script");
      S === "module" && _.setAttribute("type", "module");
      const I = Or(r[y]);
      _.textContent = S === "module" || /^(text|application)\/(javascript|ecmascript)/.test(S) || !S ? lc(I, y, r) : I, p.replaceWith(_);
      continue;
    }
    const g = String(p.getAttribute("type") || "").toLowerCase(), v = p.textContent || "";
    (g === "module" || /\bimport\s*[({'"]/.test(v)) && (p.textContent = lc(v, o, r));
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
    const v = ui(g.getAttribute(m) || "", o, r);
    v && g.setAttribute(m, ta(v, r));
  }
  for (const p of Array.from(s.querySelectorAll("link[href]"))) {
    if (String(p.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const m = ui(p.getAttribute("href") || "", o, r);
    m && p.setAttribute("href", ta(m, r));
  }
  for (const p of Array.from(s.querySelectorAll("img[srcset], source[srcset]"))) {
    const m = p.getAttribute("srcset") || "";
    p.setAttribute("srcset", Ux(m, o, r));
  }
  for (const p of Array.from(s.querySelectorAll("use, image"))) for (const m of ["href", "xlink:href"]) {
    const g = p.getAttribute(m);
    if (!g) continue;
    const v = g.indexOf("#"), y = v >= 0 ? g.slice(0, v) : g, S = v >= 0 ? g.slice(v) : "", _ = ui(y, o, r);
    _ && p.setAttribute(m, ta(_, r) + S);
  }
  const c = s.createElement("meta");
  c.setAttribute("http-equiv", "Content-Security-Policy"), c.setAttribute("content", n.csp);
  const u = s.createElement("script");
  u.setAttribute("type", "application/json"), u.setAttribute("id", "hmng-vfs"), u.textContent = n.payloadJson;
  const f = s.createElement("style");
  f.setAttribute("data-hmng", "theme"), f.textContent = n.themeCss;
  const d = s.createElement("script");
  d.setAttribute("data-hmng", "bootstrap"), d.textContent = qx;
  const h = s.createElement("script");
  return h.setAttribute("data-hmng", "sdk"), h.textContent = n.sdkSource, Vx(s, [
    c,
    u,
    f,
    d,
    h
  ]), `<!doctype html>
` + s.documentElement.outerHTML;
}
function Jx(e, t, r, n) {
  const i = {
    token: t,
    theme: n,
    files: {},
    imports: r
  };
  for (const s of Object.keys(e).filter((a) => a.startsWith("app/")).sort()) {
    const a = e[s], o = Ro(s), c = s.toLowerCase();
    c.endsWith(".css") ? i.files[s] = {
      encoding: "text",
      data: cc(Or(a), s, e),
      mime: o
    } : /\.m?js$/i.test(c) ? i.files[s] = {
      encoding: "text",
      data: lc(Or(a), s, e),
      mime: "text/javascript"
    } : l0(s) && o !== "application/wasm" ? i.files[s] = {
      encoding: "text",
      data: Or(a),
      mime: o
    } : i.files[s] = {
      encoding: "base64",
      data: ua(a),
      mime: o
    };
  }
  return i;
}
async function Yx(e, t) {
  const r = {};
  for (const [n, i] of Object.entries(e.imports || {})) {
    let s = null;
    if (typeof t == "function" ? s = await t(i) : t && (s = t[i] ?? null), !s) throw new te("HMNG_UNSUPPORTED_RUNTIME", `This application needs the shared runtime module "${i}" for "${n}", but it is not available.`);
    r[n] = s;
  }
  return r;
}
function ou(e, t) {
  if (!t) return e.slice();
  const r = new Set(e);
  return Array.from(new Set(t.filter((n) => r.has(n))));
}
function pp(e, t, r, n, i, s) {
  const { manifest: a, files: o, entry: c, features: u } = e, f = vi($f(t.host)), d = Jx(o, n, i, f), h = JSON.stringify(d).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  let p;
  c.kind === "html" ? p = Or(o[c.path] || /* @__PURE__ */ new Uint8Array()) : p = Gx(a, c.kind, c.path);
  const m = $x({
    token: n,
    app: {
      id: a.id,
      name: a.name,
      version: a.version
    },
    permissions: s,
    theme: f,
    wasmFeatures: { ...u }
  }), g = Kx(p, c.path, o, {
    manifest: a,
    csp: Zx(a, s),
    payloadJson: h,
    sdkSource: m,
    themeCss: dp
  }), v = document.createElement("iframe");
  v.className = "hmng-app-frame", v.title = t.title || a.name || a.id, v.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups allow-downloads"), v.setAttribute("allow", "fullscreen; autoplay; clipboard-read; clipboard-write"), v.dataset.hmngApp = a.id, v.style.cssText = `display:block;width:100%;height:100%;border:0;background:${bo(f)};color-scheme:${f}`, t.container.appendChild(v);
  const y = {
    ...t.host,
    app: {
      id: a.id,
      name: a.name,
      version: a.version
    },
    permissions: s,
    theme: () => vi($f(t.host)),
    onThemeChange: (O) => {
      if (typeof t.host.onThemeChange != "function") return () => {
      };
      const T = t.host.onThemeChange((H) => {
        const D = vi(H);
        try {
          v.style.background = bo(D), v.style.colorScheme = D;
        } catch {
        }
        O(D);
      });
      return typeof T == "function" ? T : () => {
      };
    }
  };
  let S;
  try {
    S = Fx({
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
  const _ = (O) => {
    try {
      if (O.source !== v.contentWindow) return;
    } catch {
      return;
    }
    const T = O.data;
    if (!(!T || T.__hummingosRuntime !== !0 || T.token !== n)) {
      if (T.type === "error") {
        const H = String(T.message || "Application error");
        console.error(`[HMNG] ${a.name}: ${H}`), t.onError?.(H);
      }
      if (T.type === "homekey") {
        const H = String(T.phase || "");
        try {
          window.dispatchEvent(new CustomEvent("hummingos-home-key", { detail: {
            phase: H,
            repeat: T.repeat === !0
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
    sendEvent(O, T) {
      S.sendEvent(O, T);
    },
    setPermissions(O) {
      const T = ou(a.permissions, O);
      y.permissions = T, S.setPermissions(T);
    },
    dispose() {
      if (!I) {
        I = !0, window.removeEventListener("message", _), S.dispose();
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
  } catch (O) {
    throw x.dispose(), new te("HMNG_LAUNCH", `The application page could not be created: ${Wd(O)}`);
  }
  return x;
}
function $f(e) {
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
  const r = await mi(e.packageBytes), n = fp(), i = Px(r.manifest, n, r.moduleIndex);
  if (!i.ok) throw new te("HMNG_CAPABILITY", i.messages.join(" ") || "This application cannot run in this browser.");
  const s = Ix(r.manifest.entry, n), a = await Yx(r.manifest, e.sharedModules), o = {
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
  }, c = ou(r.manifest.permissions, e.permissions);
  return pp(o, e, t, hp(), a, c);
}
async function Xx(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || typeof e.html != "string") throw new te("HMNG_BAD_REQUEST", "launchHtmlApp needs HTML content.");
  if (!e.container) throw new te("HMNG_BAD_REQUEST", "launchHtmlApp needs a container element.");
  const r = Ff(e.htmlBasePath || "app/index.html");
  if (!r.startsWith("app/")) throw new te("HMNG_UNSAFE_PATH", `HTML entry must be under app/: "${r}".`);
  const n = {};
  for (const [c, u] of Object.entries(e.files || {})) {
    const f = Ff(c);
    f.startsWith("app/") && (n[f] = typeof u == "string" ? kf(u) : new Uint8Array(u));
  }
  n[r] = kf(e.html);
  const i = fp(), s = {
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
  }, o = ou(s.permissions, e.permissions);
  return pp(a, e, t, hp(), {}, o);
}
async function Qx(e, t) {
  return import(
    /* @vite-ignore */
    new URL(`./assets/platform/${e}.js?v=${encodeURIComponent(t)}`, document.baseURI).href
  );
}
var e2 = /* @__PURE__ */ W('<div class="hmng-overlay" role="status">Loading App Studio…</div>'), t2 = /* @__PURE__ */ W('<div class="hmng-error" role="alert"><b>App Studio could not start</b> <p> </p> <button type="button">Close window</button></div>'), r2 = /* @__PURE__ */ W('<div class="studio-host-wrap"><div class="studio-host"></div> <!> <!></div>');
function n2(e, t) {
  ht(t, !0);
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
  function h(x, O) {
    const T = /* @__PURE__ */ new Map(), H = /* @__PURE__ */ new Map();
    return {
      app: {
        id: x,
        name: O,
        version: "preview"
      },
      permissions: [],
      storage: {
        get: (D) => T.has(D) ? T.get(D) : null,
        set: (D, j) => {
          T.set(D, j);
        },
        delete: (D) => {
          T.delete(D);
        },
        keys: () => Array.from(T.keys()),
        clear: () => {
          T.clear();
        }
      },
      files: {
        read: (D) => H.get(D) || null,
        write: (D, j) => {
          H.set(D, typeof j == "string" ? new TextEncoder().encode(j) : j);
        },
        list: (D) => Array.from(H.keys()).filter((j) => !D || j.startsWith(D)),
        remove: (D) => {
          H.delete(D);
        }
      },
      notify: (D, j) => t.controller.notify(D, j),
      download: (D, j) => t.controller.downloadBlob(D, j),
      clipboard: {
        readText: async () => navigator.clipboard?.readText ? navigator.clipboard.readText() : "",
        writeText: async (D) => {
          navigator.clipboard?.writeText && await navigator.clipboard.writeText(String(D));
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
      openApp: (D) => t.controller.openApp(D),
      theme: () => t.controller.prefs.theme,
      onThemeChange: (D) => t.controller.onThemeChange(D),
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
    let O = null, T = null, H = null, D = !1;
    const j = () => {
      if (O && (O.remove(), O = null), H) {
        try {
          H();
        } catch {
        }
        H = null;
      }
      if (T) {
        try {
          T.dispose();
        } catch {
        }
        T = null;
      }
      x.replaceChildren();
    }, G = {
      showHtml(le) {
        if (D) return;
        j();
        const Z = vi(t.controller.prefs.theme);
        O = document.createElement("iframe"), O.className = "aw-preview-frame", O.title = "App preview", O.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups"), O.style.cssText = `display:block;width:100%;height:100%;border:0;background:${bo(Z)};color-scheme:${Z}`;
        const oe = (re) => {
          const Ae = vi(re);
          if (O) {
            O.style.background = bo(Ae), O.style.colorScheme = Ae;
            try {
              O.contentWindow?.postMessage({
                __hummingosTheme: !0,
                theme: Ae
              }, "*");
            } catch {
            }
          }
        };
        O.srcdoc = Cx(le, Z), O.addEventListener("load", () => oe(t.controller.prefs.theme)), H = t.controller.onThemeChange(oe), x.append(O);
      },
      async showHmng(le) {
        if (!D) {
          j();
          try {
            const Z = await mi(le);
            if (D) return;
            const oe = h(Z.manifest.id, Z.manifest.name);
            oe.permissions = Z.manifest.permissions.slice(), T = await mp({
              packageBytes: le,
              container: x,
              appId: Z.manifest.id,
              title: Z.manifest.name,
              permissions: Z.manifest.permissions.slice(),
              host: oe,
              sharedModules: t.controller.resolveSharedModule,
              dialogMessage: (re, Ae) => t.controller.notify(re, Ae),
              onError: (re) => console.error("[HummingOS App Studio preview] " + re)
            }), D && (T.dispose(), T = null);
          } catch (Z) {
            throw Z instanceof Error ? Z : new Error(String(Z));
          }
        }
      },
      dispose() {
        D = !0, j(), o.delete(he);
      }
    }, he = () => G.dispose();
    return o.add(he), G;
  }
  const m = {
    listApps: () => t.controller.apps.map(u),
    async readAppFiles(x) {
      const O = t.controller.appFor(x);
      if (!O) return null;
      const T = u(O);
      try {
        if (O.runtime === "html") {
          const D = [];
          for (const [j, G] of Object.entries(O.files || {})) typeof G == "string" && D.push({
            name: j,
            kind: f(j),
            content: G
          });
          return !D.length && typeof O.html == "string" && D.push({
            name: "index.html",
            kind: "text",
            content: O.html
          }), {
            info: T,
            files: D
          };
        }
        if (O.runtime === "hmng" && t.controller.storage?.appReadPackage) {
          const D = await t.controller.storage.appReadPackage(O.id);
          if (D) {
            const j = await mi(new Uint8Array(await D.arrayBuffer())), G = [];
            for (const [he, le] of Object.entries(j.files)) {
              const Z = he.replace(/^app\//, ""), oe = f(Z);
              G.push(oe === "text" ? {
                name: Z,
                kind: oe,
                content: d(le)
              } : {
                name: Z,
                kind: oe
              });
            }
            return {
              info: T,
              files: G
            };
          }
        }
        const H = c[O.id];
        if (H) {
          const D = await fetch(`./assets/apps/${H}/index.html?v=${encodeURIComponent(t.controller.version)}`, { cache: "no-cache" });
          if (!D.ok) return {
            info: T,
            files: []
          };
          const j = [{
            name: "index.html",
            kind: "text",
            content: await D.text()
          }], G = O.icon || O.iconFallback || "";
          if (G && !/^data:/i.test(G)) {
            const he = G.split("/").slice(-2).join("/");
            j.push({
              name: he,
              kind: "image",
              url: G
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
      } catch (H) {
        return console.warn("[HummingOS App Studio] Could not read app files", x, H), {
          info: T,
          files: []
        };
      }
    },
    async saveWebApp(x) {
      const O = await t.controller.installer.installHtml({
        id: x.id,
        name: x.name,
        description: x.description,
        category: x.category,
        icon: x.icon,
        files: x.files
      }, { source: "custom" });
      return await t.controller.refreshApps(), u(t.controller.appFor(O.id) || O);
    },
    async deleteApp(x) {
      const O = t.controller.appFor(x);
      if (!O || O.source === "builtin") throw new Error("Built-in applications cannot be removed.");
      const T = t.controller.windows.find((H) => H.appId === x && H.id !== t.win.id);
      T && t.controller.closeWindow(T.id), await t.controller.installer.uninstall(x), await t.controller.refreshApps();
    },
    openApp(x) {
      t.controller.openApp(x);
    },
    async installHmng(x, O) {
      return t.controller.promptInstallHmng(x, O);
    },
    exportFile(x, O, T) {
      t.controller.downloadBytes(x, O, T);
    },
    createPreview: p,
    showToast(x) {
      t.controller.showToast(x);
    }
  };
  er(async () => {
    try {
      const x = await Qx("studio", t.controller.version);
      if (a) return;
      if (typeof x.mountAppStudio != "function") throw new Error("The App Studio module did not load correctly.");
      s = x.mountAppStudio(r, m), b(n, !1);
    } catch (x) {
      if (a) return;
      b(n, !1), b(i, x instanceof Error ? x.message : String(x), !0), console.error("[HummingOS] App Studio could not load", x);
    }
  }), Ai(() => {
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
  var g = r2(), v = A(g);
  nt(v, (x) => r = x, () => r);
  var y = w(v, 2), S = (x) => {
    var O = e2();
    z(x, O);
  };
  ae(y, (x) => {
    l(n) && !l(i) && x(S);
  });
  var _ = w(y, 2), I = (x) => {
    var O = t2(), T = w(A(O), 2), H = L(T, !0), D = w(T, 2);
    k(O), V(() => R(H, l(i))), C("click", D, () => t.controller.closeWindow(t.win.id)), z(x, O);
  };
  ae(_, (x) => {
    l(i) && x(I);
  }), k(g), z(e, g), pt();
}
Lt(["click"]);
var i2 = /* @__PURE__ */ W('<div class="hmng-overlay" role="status"> </div>'), s2 = /* @__PURE__ */ W('<div class="hmng-error" role="alert"><b> </b> <p> </p> <button type="button">Close window</button></div>'), a2 = /* @__PURE__ */ W('<div class="hmng-app-wrap"><div class="hmng-host"></div> <!> <!></div>');
function o2(e, t) {
  ht(t, !0);
  let r, n = /* @__PURE__ */ U(""), i = /* @__PURE__ */ U(!0), s = null, a = !1;
  const o = /* @__PURE__ */ be(() => t.app.grantedPermissions || []);
  Bt(() => {
    const m = l(o);
    try {
      s?.setPermissions(m.slice());
    } catch {
    }
  }), er(async () => {
    try {
      const m = t.controller.createHostBridge(t.app, l(o).slice(), t.win.id), g = (v) => {
        console.error("[HummingOS] " + t.app.name + " reported an error: " + v);
      };
      if (t.app.runtime === "hmng") {
        if (!t.controller.storage?.appReadPackage) throw new Error("Application storage is not available.");
        const v = await t.controller.storage.appReadPackage(t.app.id);
        if (!v) throw new Error("The application package is missing. Install the application again.");
        const y = new Uint8Array(await v.arrayBuffer());
        if (a) return;
        s = await mp({
          packageBytes: y,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          permissions: l(o).slice(),
          host: m,
          sharedModules: t.controller.resolveSharedModule,
          dialogMessage: (S, _) => t.controller.notify(S, _),
          onError: g
        });
      } else {
        const v = t.app.files && typeof t.app.files == "object" ? t.app.files : {}, y = String(t.app.entry || "app/index.html").replace(/^app\//, "") || "index.html", S = typeof v[y] == "string" ? v[y] : typeof t.app.html == "string" && t.app.html ? t.app.html : typeof v["index.html"] == "string" ? v["index.html"] : "";
        if (!S.trim()) throw new Error("This HTML application has no entry page.");
        const _ = {};
        for (const [I, x] of Object.entries(v))
          typeof x == "string" && (_["app/" + I.replace(/^\.?\//, "")] = x);
        if (_["app/" + y] = S, a) return;
        s = await Xx({
          html: S,
          files: _,
          htmlBasePath: "app/" + y,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          window: t.app.window,
          host: m,
          dialogMessage: (I, x) => t.controller.notify(I, x),
          onError: g
        });
      }
      a ? (s?.dispose(), s = null) : b(i, !1);
    } catch (m) {
      if (a) return;
      b(i, !1), b(n, m instanceof Error ? m.message : String(m), !0), console.error("[HummingOS] " + t.app.name + " could not start", m);
    }
  }), Ai(() => {
    a = !0;
    try {
      s?.dispose();
    } catch {
    }
    s = null;
  });
  var c = a2(), u = A(c);
  nt(u, (m) => r = m, () => r);
  var f = w(u, 2), d = (m) => {
    var g = i2(), v = L(g);
    V(() => R(v, `Starting ${t.app.name ?? ""}…`)), z(m, g);
  };
  ae(f, (m) => {
    l(i) && !l(n) && m(d);
  });
  var h = w(f, 2), p = (m) => {
    var g = s2(), v = A(g), y = L(v), S = w(v, 2), _ = L(S, !0), I = w(S, 2);
    k(g), V(() => {
      R(y, `${t.app.name ?? ""} could not start`), R(_, l(n));
    }), C("click", I, () => t.controller.closeWindow(t.win.id)), z(m, g);
  };
  ae(h, (m) => {
    l(n) && m(p);
  }), k(c), V(() => X(u, "data-hmng-host", t.app.id)), z(e, c), pt();
}
Lt(["click"]);
var l2 = /* @__PURE__ */ W('<div class="os-app-missing">This application is not available.</div>');
function c2(e, t) {
  ht(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ U(0);
  Bt(() => {
    r().files.length, b(n, l(n) + 1);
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
      const y = await g.apply(p, v);
      return r().systemFilesChanged(), y;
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
  Bt(() => {
    const h = r().storage;
    h && typeof h.readFile == "function" && (a.storage = s(h));
  });
  var o = Mr(), c = Pt(o), u = (h) => {
    var p = Mr(), m = Pt(p), g = (T) => {
      J1(T, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, v = (T) => {
      TS(T, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, y = (T) => {
      DS(T, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, S = (T) => {
      FS(T, {});
    }, _ = (T) => {
      var H = Mr(), D = Pt(H);
      Zv(D, () => t.win.id, (j) => {
        YS(j, { get api() {
          return a;
        } });
      }), z(T, H);
    }, I = (T) => {
      gx(T, { get controller() {
        return r();
      } });
    }, x = (T) => {
      bx(T, { get controller() {
        return r();
      } });
    }, O = (T) => {
      n2(T, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    };
    ae(m, (T) => {
      t.app.component === "browser" ? T(g) : t.app.component === "files" ? T(v, 1) : t.app.component === "editor" ? T(y, 2) : t.app.component === "calculator" ? T(S, 3) : t.app.component === "console" ? T(_, 4) : t.app.component === "settings" ? T(I, 5) : t.app.component === "about" ? T(x, 6) : t.app.component === "studio" && T(O, 7);
    }), z(h, p);
  }, f = (h) => {
    o2(h, {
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
    var p = l2();
    z(h, p);
  };
  ae(c, (h) => {
    t.app?.runtime === "builtin" ? h(u) : t.app ? h(f, 1) : h(d, -1);
  }), z(e, o), pt();
}
var u2 = /* @__PURE__ */ W('<span class="os-window-app-icon"><!></span>'), f2 = /* @__PURE__ */ W('<section role="dialog"><header class="os-window-titlebar"><div class="os-window-caption"><!> <strong> </strong></div> <div class="os-window-controls"><button type="button" data-window-action="minimize" title="Minimize" aria-label="Minimize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5h8" stroke="currentColor" stroke-width="1.4"></path></svg></button> <button type="button" data-window-action="maximize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.4"></rect></svg></button> <button type="button" data-window-action="close" class="close" title="Close" aria-label="Close"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.4"></path></svg></button></div></header> <div class="os-window-body"><!></div></section>');
function d2(e, t) {
  ht(t, !0);
  const r = /* @__PURE__ */ be(() => t.controller.appFor(t.win.appId));
  let n, i = /* @__PURE__ */ U(!1), s = null, a = {
    width: t.win.width,
    height: t.win.height
  };
  function o(T) {
    if (T.button !== 0 || t.win.maximized) return;
    const H = T.target;
    if (H.closest("button") || H.closest(".humming-browser-tab") || H.closest(".humming-browser-tabbar")) return;
    t.controller.focusWindow(t.win.id);
    const D = T.currentTarget, j = {
      x: T.clientX,
      y: T.clientY,
      left: t.win.left,
      top: t.win.top
    };
    b(i, !0);
    try {
      D.setPointerCapture(T.pointerId);
    } catch {
    }
    const G = (le) => {
      if (le.pointerId !== T.pointerId) return;
      const Z = t.controller.uiScale || 1;
      t.controller.moveWindow(t.win.id, j.left + (le.clientX - j.x) / Z, j.top + (le.clientY - j.y) / Z);
    }, he = (le) => {
      le.pointerId === T.pointerId && (b(i, !1), D.removeEventListener("pointermove", G), D.removeEventListener("pointerup", he), D.removeEventListener("pointercancel", he));
    };
    D.addEventListener("pointermove", G), D.addEventListener("pointerup", he), D.addEventListener("pointercancel", he);
  }
  function c() {
    typeof ResizeObserver > "u" || !n || (s = new ResizeObserver(() => {
      if (!n || t.win.maximized) return;
      const T = n.getBoundingClientRect(), H = t.controller.uiScale || 1, D = Math.round(T.width / H), j = Math.round(T.height / H);
      Math.abs(D - t.win.width) < 2 && Math.abs(j - t.win.height) < 2 || D === a.width && j === a.height || (a = {
        width: D,
        height: j
      }, t.controller.resizeWindow(t.win.id, D, j));
    }), s.observe(n));
  }
  Bt(() => {
    n && !s && c();
  }), Ai(() => {
    s?.disconnect(), s = null;
  });
  var u = f2();
  let f;
  var d = A(u), h = A(d), p = A(h), m = (T) => {
    var H = u2(), D = A(H);
    ki(D, {
      get app() {
        return l(r);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), k(H), V(() => X(H, "data-app-icon", t.win.appId)), z(T, H);
  };
  ae(p, (T) => {
    l(r) && T(m);
  });
  var g = w(p, 2), v = L(g, !0);
  k(h);
  var y = w(h, 2), S = A(y), _ = w(S, 2), I = w(_, 2);
  k(y), k(d);
  var x = w(d, 2), O = A(x);
  c2(O, {
    get controller() {
      return t.controller;
    },
    get win() {
      return t.win;
    },
    get app() {
      return l(r);
    }
  }), k(x), k(u), nt(u, (T) => n = T, () => n), V((T) => {
    f = Ue(u, 1, "os-window", null, f, {
      maximized: t.win.maximized,
      minimized: t.win.minimized,
      dragging: l(i)
    }), X(u, "data-app", t.win.appId), X(u, "data-window", t.win.id), X(u, "aria-label", t.win.title), Bn(u, T), R(v, t.win.title), X(_, "title", t.win.maximized ? "Restore" : "Maximize"), X(_, "aria-label", t.win.maximized ? "Restore" : "Maximize"), X(x, "id", `body-${t.win.id}`);
  }, [() => `left:${t.win.left}px;top:${t.win.top}px;width:${t.win.width}px;height:${t.win.height}px;z-index:${t.win.z};min-width:${Math.min(t.win.width, Math.max(290, l(r)?.window.minWidth || 0))}px;min-height:${Math.min(t.win.height, Math.max(210, l(r)?.window.minHeight || 0))}px`]), C("pointerdown", u, () => t.controller.focusWindow(t.win.id)), C("pointerdown", d, o), C("dblclick", d, (T) => {
    T.target.closest("button,.humming-browser-tab,.humming-browser-tabbar") || t.controller.toggleMaximize(t.win.id);
  }), C("click", S, (T) => {
    T.stopPropagation(), t.controller.minimizeWindow(t.win.id);
  }), C("click", _, (T) => {
    T.stopPropagation(), t.controller.toggleMaximize(t.win.id);
  }), C("click", I, (T) => {
    T.stopPropagation(), t.controller.closeWindow(t.win.id);
  }), z(e, u), pt();
}
Lt([
  "pointerdown",
  "dblclick",
  "click"
]);
var h2 = /* @__PURE__ */ W('<img alt=""/>'), p2 = /* @__PURE__ */ W('<button type="button"><span> </span><b> </b></button>'), m2 = /* @__PURE__ */ W('<button class="os-launch-item" type="button"><span class="os-app-icon"><!></span> <b> </b></button>'), v2 = /* @__PURE__ */ W('<p class="os-no-results"> </p>'), g2 = /* @__PURE__ */ W('<button type="button" data-action="logout" class="os-logout-button" title="Lock the desktop">Lock</button>'), w2 = /* @__PURE__ */ W('<section class="os-launcher" id="os-launcher" role="dialog" aria-label="Applications"><div class="os-menu-header"><button class="os-launch-user" id="os-user-button" type="button"><span class="os-user-avatar" id="os-user-avatar"><!></span> <span id="os-user-name"> </span></button> <label class="os-launch-search"><input type="search" id="os-launch-search" placeholder="Search..." autocomplete="off" spellcheck="false"/></label> <button class="os-menu-close" type="button" aria-label="Close">×</button></div> <div class="os-menu-content"><aside class="os-launch-categories" id="os-launch-categories"></aside> <div class="os-launch-main"><div class="os-launch-section-heading" id="os-launch-section-heading"> </div> <div class="os-launch-grid" id="os-launch-grid"><!></div></div></div> <div class="os-launch-footer"><span>Applications</span> <div class="os-launch-footer-actions"><!> <button type="button" data-action="startup">Startup</button></div></div></section>');
function b2(e, t) {
  ht(t, !0);
  let r = bn(t, "controller", 7), n, i;
  const s = /* @__PURE__ */ be(() => {
    const se = r().launcherQuery.trim().toLowerCase();
    return r().apps.filter((F) => se ? `${F.name} ${F.description} ${F.category}`.toLowerCase().includes(se) : r().launcherCategory === "Favorites" ? F.favorite : r().launcherCategory === "All Applications" || F.category === r().launcherCategory);
  }), a = /* @__PURE__ */ be(() => r().launcherQuery.trim() ? "Search Results" : r().launcherCategory);
  function o() {
    requestAnimationFrame(() => {
      if (!r().launcherOpen || !n) return;
      n.focus({ preventScroll: !0 });
      const se = n.value.length;
      try {
        n.setSelectionRange(se, se);
      } catch {
      }
    });
  }
  function c(se) {
    r().launcherCategory = se, r().launcherQuery = "", o();
  }
  Bt(() => {
    r().launcherOpen && o();
  });
  var u = w2(), f = A(u), d = A(f), h = A(d), p = A(h), m = (se) => {
    var F = h2();
    V(() => X(F, "src", r().avatar)), z(se, F);
  }, g = (se) => {
    var F = Tr();
    V((ne) => R(F, ne), [() => (r().activeAccount?.name || "S").charAt(0).toUpperCase()]), z(se, F);
  };
  ae(p, (se) => {
    r().avatar ? se(m) : se(g, -1);
  }), k(h);
  var v = w(h, 2), y = L(v, !0);
  k(d);
  var S = w(d, 2), _ = A(S);
  Ke(_), nt(_, (se) => n = se, () => n), k(S);
  var I = w(S, 2);
  k(f);
  var x = w(f, 2), O = A(x);
  qe(O, 21, () => P1, (se) => se.id, (se, F) => {
    var ne = p2();
    let me;
    var de = A(ne), Oe = L(de, !0), ce = w(de), Ee = L(ce, !0);
    k(ne), V((Pe) => {
      X(ne, "data-launch-category", l(F).id), me = Ue(ne, 1, "", null, me, { active: Pe }), R(Oe, l(F).icon), R(Ee, l(F).label);
    }, [() => !r().launcherQuery.trim() && r().launcherCategory === l(F).id]), C("click", ne, () => c(l(F).id)), z(se, ne);
  }), k(O);
  var T = w(O, 2), H = A(T), D = L(H, !0), j = w(H, 2), G = A(j), he = (se) => {
    var F = Mr(), ne = Pt(F);
    qe(ne, 17, () => l(s), (me) => me.id, (me, de) => {
      var Oe = m2(), ce = A(Oe), Ee = A(ce);
      ki(Ee, {
        get app() {
          return l(de);
        },
        get hummingbird() {
          return r().prefs.hummingbirdIcons;
        }
      }), k(ce);
      var Pe = w(ce, 2), Le = L(Pe, !0);
      k(Oe), V(() => {
        X(Oe, "data-launch-app", l(de).id), X(ce, "data-app-icon", l(de).id), R(Le, l(de).name);
      }), C("click", Oe, () => r().openApp(l(de).id)), z(me, Oe);
    }), z(se, F);
  }, le = (se) => {
    var F = v2(), ne = L(F, !0);
    V((me) => R(ne, me), [() => r().launcherQuery.trim() ? "No applications match your search." : "No applications in this category yet."]), z(se, F);
  };
  ae(G, (se) => {
    l(s).length ? se(he) : se(le, -1);
  }), k(j), k(T), k(x);
  var Z = w(x, 2), oe = w(A(Z), 2), re = A(oe), Ae = (se) => {
    var F = g2();
    C("click", F, () => r().logout()), z(se, F);
  };
  ae(re, (se) => {
    r().activeAccount && se(Ae);
  });
  var Ie = w(re, 2);
  k(oe), k(Z), k(u), nt(u, (se) => i = se, () => i), V(() => {
    X(d, "title", r().activeAccount ? "Signed in as " + r().activeAccount.name : "Sign in"), R(y, r().activeAccount?.name || "Sign in"), R(D, l(a));
  }), C("click", d, () => r().openSignInPrompt()), Qt(_, () => r().launcherQuery, (se) => r().launcherQuery = se), C("click", I, () => r().toggleLauncher(!1)), C("click", Ie, () => r().returnToStartup()), z(e, u), pt();
}
Lt(["click"]);
var Hf = /* @__PURE__ */ W("<span> </span>"), _2 = /* @__PURE__ */ W('<span class="blank"></span>'), y2 = /* @__PURE__ */ W('<section class="os-quick-panel" id="os-quick" role="dialog" aria-label="Quick settings"><div class="os-panel-heading"><strong>Quick settings</strong> <small> </small></div> <div class="os-quick-clock"><span class="os-quick-time"> </span> <span class="os-quick-date"> </span></div> <div class="os-quick-grid"><button type="button"><span>◐</span><b>Appearance</b></button> <button type="button"><span>▧</span><b>Settings</b></button> <button type="button"><span>▣</span><b>Browser</b></button> <button type="button"><span>&gt;_</span><b>Console</b></button></div> <div class="os-quick-section"><b>Calendar</b> <div class="os-quick-calendar"><div class="os-quick-calendar-head"><span> </span></div> <div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div> <div class="os-quick-section"><b>Network</b> <dl class="os-quick-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>State</dt><dd> </dd></div></dl></div></section>');
function k2(e, t) {
  ht(t, !0);
  let r = /* @__PURE__ */ U($e(/* @__PURE__ */ new Date())), n = null;
  er(() => (b(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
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
  ], s = /* @__PURE__ */ be(() => l(r).toLocaleDateString(void 0, {
    month: "long",
    year: "numeric"
  })), a = /* @__PURE__ */ be(() => {
    const Te = l(r).getFullYear(), Re = l(r).getMonth(), mt = (new Date(Te, Re, 1).getDay() + 6) % 7, gt = new Date(Te, Re + 1, 0).getDate(), Xe = [];
    for (let ue = 0; ue < mt; ue++) Xe.push(null);
    for (let ue = 1; ue <= gt; ue++) Xe.push(ue);
    for (; Xe.length % 7; ) Xe.push(null);
    return Xe;
  }), o = /* @__PURE__ */ be(() => l(r).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long"
  })), c = /* @__PURE__ */ be(() => l(r).getDate()), u = /* @__PURE__ */ be(() => t.controller.clock.time || l(r).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit"
  }));
  var f = y2(), d = A(f), h = w(A(d), 2), p = L(h, !0);
  k(d);
  var m = w(d, 2), g = A(m), v = L(g, !0), y = w(g, 2), S = L(y, !0);
  k(m);
  var _ = w(m, 2), I = A(_), x = w(I, 2), O = w(x, 2), T = w(O, 2);
  k(_);
  var H = w(_, 2), D = w(A(H), 2), j = A(D), G = A(j), he = L(G, !0);
  k(j);
  var le = w(j, 2);
  qe(le, 21, () => i, qi, (Te, Re) => {
    var mt = Hf(), gt = L(mt, !0);
    V(() => R(gt, l(Re))), z(Te, mt);
  }), k(le);
  var Z = w(le, 2);
  qe(Z, 21, () => l(a), qi, (Te, Re) => {
    var mt = Mr(), gt = Pt(mt), Xe = (N) => {
      var K = _2();
      z(N, K);
    }, ue = (N) => {
      var K = Hf(), xe = L(K, !0);
      V(() => {
        Ue(K, 1, Zt(l(Re) === l(c) ? "today" : "")), R(xe, l(Re));
      }), z(N, K);
    };
    ae(gt, (N) => {
      l(Re) === null ? N(Xe) : N(ue, -1);
    }), z(Te, mt);
  }), k(Z), k(D), k(H);
  var oe = w(H, 2), re = w(A(oe), 2), Ae = A(re), Ie = w(A(Ae)), se = L(Ie);
  k(Ae);
  var F = w(Ae, 2), ne = w(A(F)), me = L(ne, !0);
  k(F);
  var de = w(F, 2), Oe = w(A(de)), ce = L(Oe, !0);
  k(de);
  var Ee = w(de, 2), Pe = w(A(Ee)), Le = L(Pe, !0);
  k(Ee);
  var it = w(Ee, 2), tt = w(A(it)), kt = L(tt, !0);
  k(it), k(re), k(oe), k(f), V(() => {
    R(p, t.controller.clock.date), R(v, l(u)), R(S, l(o)), R(he, l(s)), R(se, `${t.controller.networkInfo.protocol ?? ""}${t.controller.networkInfo.secure ? " (secure)" : ""}`), R(me, t.controller.networkInfo.host || "Local file"), R(ce, t.controller.networkInfo.proxy), R(Le, t.controller.networkInfo.webSocket), R(kt, t.controller.networkInfo.online ? "Online" : "Offline");
  }), C("click", I, () => t.controller.toggleTheme()), C("click", x, () => t.controller.openApp("settings")), C("click", O, () => t.controller.openApp("browser")), C("click", T, () => t.controller.openApp("console")), z(e, f), pt();
}
Lt(["click"]);
var jf = /* @__PURE__ */ W("<span> </span>"), S2 = /* @__PURE__ */ W('<span class="blank"></span>'), x2 = /* @__PURE__ */ W('<section class="os-quick-panel os-date-panel" id="os-date" role="dialog" aria-label="Date"><div class="os-panel-heading"><strong>Date</strong> <small> </small></div> <div class="os-date-full"> </div> <div class="os-quick-section"><b> </b> <div class="os-quick-calendar"><div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div></section>');
function A2(e, t) {
  ht(t, !0);
  let r = /* @__PURE__ */ U($e(/* @__PURE__ */ new Date())), n = null;
  er(() => (b(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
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
  ], s = /* @__PURE__ */ be(() => l(r).toLocaleDateString(void 0, {
    month: "long",
    year: "numeric"
  })), a = /* @__PURE__ */ be(() => l(r).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  })), o = /* @__PURE__ */ be(() => l(r).getDate()), c = /* @__PURE__ */ be(() => {
    const x = l(r).getFullYear(), O = l(r).getMonth(), T = (new Date(x, O, 1).getDay() + 6) % 7, H = new Date(x, O + 1, 0).getDate(), D = [];
    for (let j = 0; j < T; j++) D.push(null);
    for (let j = 1; j <= H; j++) D.push(j);
    for (; D.length % 7; ) D.push(null);
    return D;
  });
  var u = x2(), f = A(u), d = w(A(f), 2), h = L(d, !0);
  k(f);
  var p = w(f, 2), m = L(p, !0), g = w(p, 2), v = A(g), y = L(v, !0), S = w(v, 2), _ = A(S);
  qe(_, 21, () => i, qi, (x, O) => {
    var T = jf(), H = L(T, !0);
    V(() => R(H, l(O))), z(x, T);
  }), k(_);
  var I = w(_, 2);
  qe(I, 21, () => l(c), qi, (x, O) => {
    var T = Mr(), H = Pt(T), D = (G) => {
      var he = S2();
      z(G, he);
    }, j = (G) => {
      var he = jf(), le = L(he, !0);
      V(() => {
        Ue(he, 1, Zt(l(O) === l(o) ? "today" : "")), R(le, l(O));
      }), z(G, he);
    };
    ae(H, (G) => {
      l(O) === null ? G(D) : G(j, -1);
    }), z(x, T);
  }), k(I), k(S), k(g), k(u), V(() => {
    R(h, t.controller.clock.time), R(m, l(a)), R(y, l(s));
  }), z(e, u), pt();
}
var E2 = /* @__PURE__ */ W('<div aria-hidden="true"><canvas></canvas></div>');
function I2(e, t) {
  ht(t, !0);
  let r = bn(t, "active", 3, !0), n = /* @__PURE__ */ U(void 0), i = null, s = !1;
  const a = "hummingos-flurry-script", o = "./assets/wallpapers/flurry/flurry-background.js?v=20261222-flurry-1";
  function c() {
    const g = window.HBFlurryRenderer;
    return typeof g == "function" ? g : null;
  }
  function u() {
    return new Promise((g) => {
      const v = document.getElementById(a);
      if (v) {
        if (v.dataset.loaded === "true" || c()) {
          g();
          return;
        }
        v.addEventListener("load", () => g(), { once: !0 }), v.addEventListener("error", () => g(), { once: !0 });
        return;
      }
      const y = document.createElement("script");
      y.id = a, y.src = o, y.async = !0, y.addEventListener("load", () => {
        y.dataset.loaded = "true", g();
      }, { once: !0 }), y.addEventListener("error", () => g(), { once: !0 }), document.head.appendChild(y);
    });
  }
  function f() {
    const g = i;
    if (i = null, !!g)
      try {
        g();
      } catch {
      }
  }
  async function d() {
    if (f(), await u(), !r() || s || !l(n)) return;
    const g = c();
    if (g)
      try {
        i = g(l(n));
      } catch {
        i = null;
      }
  }
  Bt(() => {
    if (!r()) {
      f();
      return;
    }
    return d(), () => {
      f();
    };
  }), Ai(() => {
    s = !0, f();
  });
  var h = E2();
  let p;
  var m = A(h);
  nt(m, (g) => b(n, g), () => l(n)), k(h), V(() => p = Ue(h, 1, "os-flurry", null, p, { "is-static": !r() })), z(e, h), pt();
}
var T2 = /* @__PURE__ */ W('<section class="os-context-menu" id="os-context" role="menu"><button type="button" role="menuitem">Arrange icons to top</button> <button type="button" role="menuitem">Arrange icons to left</button> <button type="button" role="menuitem">Arrange icons to right</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Change wallpaper</button> <button type="button" role="menuitem">Refresh desktop</button></section>');
function O2(e, t) {
  ht(t, !0);
  let r, n = /* @__PURE__ */ U(0), i = /* @__PURE__ */ U(0);
  function s(h) {
    const p = t.controller.desktopIconIds;
    t.controller.saveIconPositions(cp(p, h)), t.controller.closePanels();
  }
  er(() => {
    const h = Ho(), p = r?.offsetWidth || 200, m = r?.offsetHeight || 190;
    b(n, Math.round(Math.max(6, Math.min(t.controller.contextMenu.x, h.width - p - 6))), !0), b(i, Math.round(Math.max(6, Math.min(t.controller.contextMenu.y, h.height - m - 6))), !0);
  });
  var a = T2(), o = A(a), c = w(o, 2), u = w(c, 2), f = w(u, 4), d = w(f, 2);
  k(a), nt(a, (h) => r = h, () => r), V(() => Bn(a, `left:${l(n)}px;top:${l(i)}px`)), C("click", o, () => s("top")), C("click", c, () => s("left")), C("click", u, () => s("right")), C("click", f, () => {
    t.controller.closePanels(), t.controller.openApp("settings");
  }), C("click", d, () => {
    t.controller.closePanels(), t.controller.refreshDesktopItems(), t.controller.showToast("Desktop refreshed");
  }), z(e, a), pt();
}
Lt(["click"]);
var P2 = /* @__PURE__ */ W('<button type="button"><span class="os-pinned-icon"><!></span></button>'), M2 = /* @__PURE__ */ W('<span class="os-task-icon"><!></span>'), N2 = /* @__PURE__ */ W('<button type="button"><!> <small> </small></button>'), z2 = /* @__PURE__ */ W('<nav class="os-taskbar" aria-label="Home taskbar"><button class="os-start-button" type="button" aria-label="Applications"><img src="./assets/humming.png" alt=""/></button> <span class="os-task-separator"></span> <div class="os-pinned-apps"></div> <span class="os-task-separator"></span> <div class="os-running-apps" id="os-running-apps"></div> <div class="os-tray"><button type="button" class="os-tray-theme" title="Switch theme" aria-label="Switch theme" data-theme-toggle=""> </button> <button type="button" class="os-tray-date" title="Show date" aria-label="Show date" data-date-toggle=""> </button> <button type="button" class="os-tray-clock" title="Quick settings and clock" aria-label="Quick settings and clock" data-quick-toggle=""><strong> </strong></button></div></nav>');
function C2(e, t) {
  ht(t, !0);
  const r = /* @__PURE__ */ be(() => op.find((g) => g.id === t.controller.prefs.theme)?.label || t.controller.prefs.theme);
  var n = z2(), i = A(n), s = w(i, 4);
  qe(s, 21, () => t.controller.pinnedApps, (g) => g.id, (g, v) => {
    var y = P2(), S = A(y), _ = A(S);
    ki(_, {
      get app() {
        return l(v);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), k(S), k(y), V(() => {
      X(y, "data-open-app", l(v).id), X(y, "title", l(v).name), X(y, "aria-label", l(v).name), X(S, "data-app-icon", l(v).id);
    }), C("click", y, () => t.controller.openApp(l(v).id)), z(g, y);
  }), k(s);
  var a = w(s, 4);
  qe(a, 21, () => t.controller.windows, (g) => g.id, (g, v) => {
    const y = /* @__PURE__ */ be(() => t.controller.appFor(l(v).appId));
    var S = N2();
    let _;
    var I = A(S), x = (H) => {
      var D = M2(), j = A(D);
      ki(j, {
        get app() {
          return l(y);
        },
        get hummingbird() {
          return t.controller.prefs.hummingbirdIcons;
        }
      }), k(D), V(() => X(D, "data-app-icon", l(v).appId)), z(H, D);
    };
    ae(I, (H) => {
      l(y) && H(x);
    });
    var O = w(I, 2), T = L(O, !0);
    k(S), V(() => {
      _ = Ue(S, 1, "os-running-item", null, _, {
        active: l(v).id === t.controller.focusedId,
        minimized: l(v).minimized
      }), X(S, "data-task-window", l(v).id), X(S, "title", l(v).title), R(T, l(v).title);
    }), C("click", S, () => t.controller.toggleTaskbarWindow(l(v).id)), z(g, S);
  }), k(a);
  var o = w(a, 2), c = A(o), u = L(c, !0), f = w(c, 2), d = L(f, !0), h = w(f, 2), p = A(h), m = L(p, !0);
  k(h), k(o), k(n), V((g) => {
    X(n, "data-mode", t.controller.prefs.taskbarMode), X(n, "data-liquid", g), R(u, l(r)), R(d, t.controller.clock.date), R(m, t.controller.clock.time);
  }, [() => String(t.controller.prefs.taskbarLiquidGlass)]), C("click", i, () => t.controller.toggleLauncher()), C("click", c, () => t.controller.toggleTheme()), C("click", f, () => t.controller.toggleDate()), C("click", h, () => t.controller.toggleQuick()), z(e, n), pt();
}
Lt(["click"]);
var Bf = /* @__PURE__ */ W('<img alt=""/>'), D2 = /* @__PURE__ */ W('<button type="button"><span class="os-lock-account-avatar"><!></span> <b> </b></button>'), L2 = /* @__PURE__ */ W('<div class="os-lock-accounts" aria-label="Saved accounts"><!> <button type="button" class="os-lock-account os-lock-account-other" title="Sign in with another name"><span class="os-lock-account-avatar">＋</span> <b>Other user</b></button></div>'), R2 = /* @__PURE__ */ W("<small> </small>"), F2 = /* @__PURE__ */ W('<label class="os-lock-field"><span>Confirm password</span> <input id="os-lock-password-confirm" type="password" maxlength="80" autocomplete="new-password"/></label> <label class="os-lock-field"><span>Password hint <small>optional</small></span> <input id="os-lock-password-hint" type="text" maxlength="80" autocomplete="off" spellcheck="false" placeholder="Shown after 3 wrong passwords"/></label>', 1), $2 = /* @__PURE__ */ W('<p class="os-lock-error" id="os-lock-error" role="alert"> </p>'), H2 = /* @__PURE__ */ W('<p class="os-lock-hint" id="os-lock-hint"> </p>'), j2 = /* @__PURE__ */ W('<button type="button" class="os-lock-skip">Continue without signing in</button>'), B2 = /* @__PURE__ */ W('<section class="os-lock" id="os-lock" aria-label="Sign in"><div class="os-lock-brand"><img src="./assets/humminglogo.png" alt=""/><span>HummingOS</span></div> <div class="os-lock-clock"><strong> </strong><span> </span></div> <div class="os-lock-panel"><!> <div class="os-lock-avatar" id="os-lock-avatar" aria-hidden="true"><!></div> <h1 id="os-lock-title"> </h1> <form class="os-lock-form" id="os-lock-form" autocomplete="off"><label class="os-lock-field"><span>User name</span> <input id="os-lock-name" type="text" maxlength="40" placeholder="HummingOS user" autocomplete="off" spellcheck="false"/></label> <label class="os-lock-field"><span>Password</span> <input id="os-lock-password" type="password" maxlength="80"/> <!></label> <!> <!> <!> <div class="os-lock-actions"><!> <button type="submit" class="os-lock-submit"> </button></div></form></div></section>');
function W2(e, t) {
  ht(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ U($e(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ U(""), s = /* @__PURE__ */ U(""), a = /* @__PURE__ */ U(""), o, c;
  const u = /* @__PURE__ */ be(() => r().lock.reason), f = /* @__PURE__ */ be(() => r().activeAccount), d = /* @__PURE__ */ be(() => r().accounts.find((ue) => ue.name.toLowerCase() === l(n).trim().toLowerCase()) || null), h = /* @__PURE__ */ be(() => l(d) || (l(n).trim() ? null : l(f))), p = /* @__PURE__ */ be(() => !l(d) || !l(d).passwordHash), m = /* @__PURE__ */ be(() => l(u) === "startup" && l(f) || l(u) === "lock" && l(f) ? "Welcome back, " + l(f).name : "Sign in to HummingOS"), g = /* @__PURE__ */ be(() => l(u) === "startup" && !r().activeAccount);
  function v(ue) {
    b(n, ue.name, !0), b(i, ""), b(s, ""), b(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, Yt().then(() => c?.focus({ preventScroll: !0 }));
  }
  async function y(ue) {
    if (ue.preventDefault(), r().lock.busy) return;
    const N = l(n).replace(/\s+/g, " ").trim();
    if (!N) {
      r().lock.error = "Enter a user name to sign in.", o?.focus({ preventScroll: !0 });
      return;
    }
    await r().signIn(N, l(i), l(s), l(a)), r().lock.error ? requestAnimationFrame(() => c?.focus({ preventScroll: !0 })) : (b(i, ""), b(s, ""));
  }
  function S() {
    b(n, ""), b(i, ""), b(s, ""), b(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, Yt().then(() => o?.focus({ preventScroll: !0 }));
  }
  Bt(() => {
    !r().lock.visible || r().lock.ask || requestAnimationFrame(() => {
      if (r().lock.visible) {
        if (l(d) && !l(p)) {
          c?.focus({ preventScroll: !0 });
          return;
        }
        o && (o.focus({ preventScroll: !0 }), o.value && o.select());
      }
    });
  }), er(() => {
    r().accounts.length === 0 && Yt().then(() => o?.focus({ preventScroll: !0 }));
  });
  var _ = B2(), I = w(A(_), 2), x = A(I), O = L(x, !0), T = w(x), H = L(T, !0);
  k(I);
  var D = w(I, 2), j = A(D), G = (ue) => {
    var N = L2(), K = A(N);
    qe(K, 17, () => r().accounts, (P) => P.id, (P, Q) => {
      var ge = D2();
      let ke;
      var Be = A(ge), Rt = A(Be), Wt = (Qe) => {
        var Y = Bf();
        V(() => X(Y, "src", l(Q).avatar)), z(Qe, Y);
      }, rr = (Qe) => {
        var Y = Tr();
        V((Se) => R(Y, Se), [() => Gs(l(Q).name)]), z(Qe, Y);
      };
      ae(Rt, (Qe) => {
        l(Q).avatar ? Qe(Wt) : Qe(rr, -1);
      }), k(Be);
      var $t = w(Be, 2), Ve = L($t, !0);
      k(ge), V(() => {
        ke = Ue(ge, 1, "os-lock-account", null, ke, { selected: l(d)?.id === l(Q).id }), X(ge, "title", "Sign in as " + l(Q).name), R(Ve, l(Q).name);
      }), C("click", ge, () => v(l(Q))), z(P, ge);
    });
    var xe = w(K, 2);
    k(N), C("click", xe, S), z(ue, N);
  };
  ae(j, (ue) => {
    r().accounts.length && ue(G);
  });
  var he = w(j, 2), le = A(he), Z = (ue) => {
    var N = Bf();
    V(() => X(N, "src", l(h).avatar)), z(ue, N);
  }, oe = (ue) => {
    var N = Tr();
    V((K) => R(N, K), [() => Gs(l(h).name)]), z(ue, N);
  }, re = (ue) => {
    var N = Tr();
    V((K) => R(N, K), [() => Gs(l(n))]), z(ue, N);
  };
  ae(le, (ue) => {
    l(h)?.avatar ? ue(Z) : l(h) ? ue(oe, 1) : ue(re, -1);
  }), k(he);
  var Ae = w(he, 2), Ie = L(Ae, !0), se = w(Ae, 2), F = A(se), ne = w(A(F), 2);
  Ke(ne), nt(ne, (ue) => o = ue, () => o), k(F);
  var me = w(F, 2), de = w(A(me), 2);
  Ke(de), nt(de, (ue) => c = ue, () => c);
  var Oe = w(de, 2), ce = (ue) => {
    var N = R2(), K = L(N, !0);
    V(() => R(K, l(d) ? "Create a password for this account to sign in." : "New accounts need a password.")), z(ue, N);
  };
  ae(Oe, (ue) => {
    l(p) && ue(ce);
  }), k(me);
  var Ee = w(me, 2), Pe = (ue) => {
    var N = F2(), K = Pt(N), xe = w(A(K), 2);
    Ke(xe), k(K);
    var P = w(K, 2), Q = w(A(P), 2);
    Ke(Q), k(P), V(() => {
      xe.disabled = r().lock.busy, Q.disabled = r().lock.busy;
    }), Qt(xe, () => l(s), (ge) => b(s, ge)), Qt(Q, () => l(a), (ge) => b(a, ge)), z(ue, N);
  };
  ae(Ee, (ue) => {
    l(p) && ue(Pe);
  });
  var Le = w(Ee, 2), it = (ue) => {
    var N = $2(), K = L(N, !0);
    V(() => R(K, r().lock.error)), z(ue, N);
  };
  ae(Le, (ue) => {
    r().lock.error && ue(it);
  });
  var tt = w(Le, 2), kt = (ue) => {
    var N = H2(), K = L(N);
    V(() => R(K, `Hint: ${r().lock.hint ?? ""}`)), z(ue, N);
  };
  ae(tt, (ue) => {
    r().lock.hint && ue(kt);
  });
  var Te = w(tt, 2), Re = A(Te), mt = (ue) => {
    var N = j2();
    C("click", N, () => r().continueWithoutSignIn()), z(ue, N);
  };
  ae(Re, (ue) => {
    l(g) && ue(mt);
  });
  var gt = w(Re, 2), Xe = L(gt, !0);
  k(Te), k(se), k(D), k(_), V(() => {
    R(O, r().clock.time), R(H, r().clock.date), R(Ie, l(m)), ne.disabled = r().lock.busy, X(de, "autocomplete", l(p) ? "new-password" : "off"), de.disabled = r().lock.busy, gt.disabled = r().lock.busy, R(Xe, r().lock.busy ? "Signing in…" : "Sign in");
  }), qt("submit", se, y), Qt(ne, () => l(n), (ue) => b(n, ue)), Qt(de, () => l(i), (ue) => b(i, ue)), z(e, _), pt();
}
Lt(["click"]);
var U2 = /* @__PURE__ */ W("<span> </span>"), Z2 = /* @__PURE__ */ W('<div role="status"><div class="os-notification-copy"><b> </b> <!></div> <button type="button" aria-label="Dismiss notification">×</button></div>'), q2 = /* @__PURE__ */ W('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-desktop-file-dialog" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <pre class="os-desktop-file-content"> </pre> <div class="os-dialog-actions"><button type="button" class="os-dialog-primary">Close</button></div></section></div>'), G2 = /* @__PURE__ */ W('<label class="os-permission-row"><input type="checkbox"/> <span><b> </b> <small> </small></span></label>'), V2 = /* @__PURE__ */ W('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog" role="dialog" aria-modal="true" aria-label="Application permissions"><h2> </h2> <p class="os-dialog-sub"> </p> <dl class="os-dialog-meta"><div><dt>Version</dt><dd> </dd></div> <div><dt>Package size</dt><dd> </dd></div> <div><dt>Publisher</dt><dd> </dd></div> <div><dt>Signature</dt><dd> </dd></div></dl> <div class="os-permission-list"><strong>Permissions</strong> <!></div> <p class="os-dialog-note">Permissions you do not allow stay blocked. You can change them later in Settings → Applications. Applications run in a sandboxed frame and cannot read the desktop directly.</p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button" class="os-dialog-primary"> </button></div></section></div>'), K2 = /* @__PURE__ */ W('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-dialog-small" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button"> </button></div></section></div>'), J2 = /* @__PURE__ */ W('<div class="os-notifications" aria-live="polite"></div> <!> <!> <!>', 1);
function Y2(e, t) {
  ht(t, !0);
  function r(d) {
    return !Number.isFinite(d) || d <= 0 ? "0 KB" : d < 1048576 ? Math.max(1, Math.round(d / 1024)) + " KB" : (d / 1048576).toFixed(2) + " MB";
  }
  var n = J2(), i = Pt(n);
  qe(i, 21, () => t.controller.notifications, (d) => d.id, (d, h) => {
    var p = Z2();
    let m;
    var g = A(p), v = A(g), y = L(v, !0), S = w(v, 2), _ = (x) => {
      var O = U2(), T = L(O, !0);
      V(() => R(T, l(h).body)), z(x, O);
    };
    ae(S, (x) => {
      l(h).body && x(_);
    }), k(g);
    var I = w(g, 2);
    k(p), V(() => {
      m = Ue(p, 1, "os-notification", null, m, {
        success: l(h).tone === "success",
        error: l(h).tone === "error"
      }), R(y, l(h).title);
    }), C("click", I, () => t.controller.dismissNotification(l(h).id)), z(d, p);
  }), k(i);
  var s = w(i, 2), a = (d) => {
    const h = /* @__PURE__ */ be(() => t.controller.desktopFileView);
    var p = q2(), m = A(p), g = A(m), v = L(g, !0), y = w(g, 2), S = L(y, !0), _ = w(y, 2), I = L(_, !0), x = w(_, 2), O = L(x);
    k(m), k(p), V((T) => {
      X(m, "aria-label", l(h).name), R(v, l(h).name), R(S, T), R(I, l(h).content || "This file is empty.");
    }, [() => l(h).source === "terminal" ? "~" + l(h).path.slice(17) : "/" + l(h).path]), C("click", p, (T) => {
      T.target === T.currentTarget && t.controller.closeDesktopFile();
    }), C("click", O, () => t.controller.closeDesktopFile()), z(d, p);
  };
  ae(s, (d) => {
    t.controller.desktopFileView && d(a);
  });
  var o = w(s, 2), c = (d) => {
    const h = /* @__PURE__ */ be(() => t.controller.installPrompt);
    var p = V2(), m = A(p), g = A(m), v = L(g), y = w(g, 2), S = L(y, !0), _ = w(y, 2), I = A(_), x = w(A(I)), O = L(x);
    k(I);
    var T = w(I, 2), H = w(A(T)), D = L(H, !0);
    k(T);
    var j = w(T, 2), G = w(A(j)), he = L(G, !0);
    k(j);
    var le = w(j, 2), Z = w(A(le)), oe = L(Z, !0);
    k(le), k(_);
    var re = w(_, 2), Ae = w(A(re), 2);
    qe(Ae, 16, () => l(h).requested, (me) => me, (me, de) => {
      const Oe = /* @__PURE__ */ be(() => ec(de)), ce = /* @__PURE__ */ be(() => l(h).updating && (l(h).inspection.existing?.grantedPermissions || []).includes(de));
      var Ee = G2(), Pe = A(Ee);
      Ke(Pe);
      var Le = w(Pe, 2), it = A(Le), tt = L(it, !0), kt = w(it, 2), Te = L(kt);
      k(Le), k(Ee), V((Re) => {
        mr(Pe, Re), Pe.disabled = l(ce), R(tt, l(Oe)?.title || de), R(Te, `${(l(Oe)?.description || "Access to this part of HummingOS.") ?? ""}${l(ce) ? " Already granted." : ""}`);
      }, [() => l(h).selected.includes(de) || l(ce)]), C("change", Pe, () => t.controller.toggleInstallPermission(de)), z(me, Ee);
    }), k(re);
    var Ie = w(re, 4), se = A(Ie), F = w(se, 2), ne = L(F, !0);
    k(Ie), k(m), k(p), V((me) => {
      R(v, `${l(h).updating ? "Update " : "Install "}${l(h).manifest.name ?? ""}?`), R(S, l(h).manifest.description || "This application asks for permission before it can use part of HummingOS."), R(O, `${l(h).updating && l(h).inspection.existing ? l(h).inspection.existing.version + " → " : ""}${l(h).manifest.version ?? ""}`), R(D, me), R(he, l(h).manifest.author || l(h).inspection.publisher || "Not stated"), R(oe, l(h).inspection.signed && l(h).inspection.signatureValid ? "Signed and verified" : "Not signed"), R(ne, l(h).updating ? "Update" : "Install");
    }, [() => r(l(h).bytes.byteLength)]), C("click", se, () => t.controller.cancelInstallPrompt()), C("click", F, () => t.controller.confirmInstallPrompt()), z(d, p);
  };
  ae(o, (d) => {
    t.controller.installPrompt && d(c);
  });
  var u = w(o, 2), f = (d) => {
    const h = /* @__PURE__ */ be(() => t.controller.confirmPrompt);
    var p = K2(), m = A(p), g = A(m), v = L(g, !0), y = w(g, 2), S = L(y, !0), _ = w(y, 2), I = A(_), x = w(I, 2);
    let O;
    var T = L(x, !0);
    k(_), k(m), k(p), V(() => {
      X(m, "aria-label", l(h).title), R(v, l(h).title), R(S, l(h).message), O = Ue(x, 1, "os-dialog-primary", null, O, { danger: l(h).danger }), R(T, l(h).confirmLabel);
    }), C("click", I, () => t.controller.resolveConfirm(!1)), C("click", x, () => t.controller.resolveConfirm(!0)), z(d, p);
  };
  ae(u, (d) => {
    t.controller.confirmPrompt && d(f);
  }), z(e, n), pt();
}
Lt(["click", "change"]);
var X2 = /* @__PURE__ */ W('<img alt=""/>'), Q2 = /* @__PURE__ */ W('<button type="button"><span><!></span> <b> </b></button>'), eA = /* @__PURE__ */ W('<div class="os-signin-accounts"></div>'), tA = /* @__PURE__ */ W('<label><span>Confirm password</span> <input type="password" maxlength="80" autocomplete="new-password"/></label> <label><span>Password hint (optional)</span> <input type="text" maxlength="80" autocomplete="off" spellcheck="false" placeholder="Shown after 3 wrong passwords"/></label>', 1), rA = /* @__PURE__ */ W('<p class="os-lock-error" role="alert"> </p>'), nA = /* @__PURE__ */ W('<p class="os-lock-hint"> </p>'), iA = /* @__PURE__ */ W('<div class="os-signin-scrim" role="presentation"><section class="os-dialog os-signin-dialog" role="dialog" aria-modal="true" aria-label="Sign in"><h2> </h2> <!> <form class="os-signin-form" autocomplete="off"><label><span>User name</span> <input type="text" maxlength="40" placeholder="Your name" autocomplete="off" spellcheck="false"/></label> <label><span>Password</span> <input type="password" maxlength="80"/></label> <!> <!> <!> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel"> </button> <button type="submit" class="os-dialog-primary"> </button></div></form></section></div>');
function sA(e, t) {
  ht(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ U($e(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ U(""), s = /* @__PURE__ */ U(""), a = /* @__PURE__ */ U(""), o = /* @__PURE__ */ U(!1), c, u;
  const f = /* @__PURE__ */ be(() => r().accounts.find((F) => F.name.toLowerCase() === l(n).trim().toLowerCase()) || null), d = /* @__PURE__ */ be(() => !l(f) || !l(f).passwordHash);
  async function h(F) {
    if (F.preventDefault(), l(o)) return;
    const ne = l(n).replace(/\s+/g, " ").trim();
    if (!ne) {
      r().lock.error = "Enter a user name to sign in.", c?.focus({ preventScroll: !0 });
      return;
    }
    b(o, !0);
    try {
      await r().signIn(ne, l(i), l(s), l(a)), r().lock.error ? u?.focus({ preventScroll: !0 }) : (b(i, ""), b(s, ""));
    } finally {
      b(o, !1);
    }
  }
  function p(F) {
    l(o) || (b(n, F.name, !0), b(i, ""), b(s, ""), b(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, requestAnimationFrame(() => u?.focus({ preventScroll: !0 })));
  }
  Bt(() => {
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
  var m = iA(), g = A(m), v = A(g), y = L(v, !0), S = w(v, 2), _ = (F) => {
    var ne = eA();
    qe(ne, 21, () => r().accounts, (me) => me.id, (me, de) => {
      var Oe = Q2();
      let ce;
      var Ee = A(Oe), Pe = A(Ee), Le = (Te) => {
        var Re = X2();
        V(() => X(Re, "src", l(de).avatar)), z(Te, Re);
      }, it = (Te) => {
        var Re = Tr();
        V((mt) => R(Re, mt), [() => Gs(l(de).name)]), z(Te, Re);
      };
      ae(Pe, (Te) => {
        l(de).avatar ? Te(Le) : Te(it, -1);
      }), k(Ee);
      var tt = w(Ee, 2), kt = L(tt, !0);
      k(Oe), V(() => {
        X(Oe, "title", "Sign in as " + l(de).name), ce = Ue(Oe, 1, "", null, ce, { selected: l(f)?.id === l(de).id }), R(kt, l(de).name);
      }), C("click", Oe, () => p(l(de))), z(me, Oe);
    }), k(ne), z(F, ne);
  };
  ae(S, (F) => {
    r().accounts.length && F(_);
  });
  var I = w(S, 2), x = A(I), O = w(A(x), 2);
  Ke(O), nt(O, (F) => c = F, () => c), k(x);
  var T = w(x, 2), H = w(A(T), 2);
  Ke(H), nt(H, (F) => u = F, () => u), k(T);
  var D = w(T, 2), j = (F) => {
    var ne = tA(), me = Pt(ne), de = w(A(me), 2);
    Ke(de), k(me);
    var Oe = w(me, 2), ce = w(A(Oe), 2);
    Ke(ce), k(Oe), V(() => {
      de.disabled = l(o), ce.disabled = l(o);
    }), Qt(de, () => l(s), (Ee) => b(s, Ee)), Qt(ce, () => l(a), (Ee) => b(a, Ee)), z(F, ne);
  };
  ae(D, (F) => {
    l(d) && F(j);
  });
  var G = w(D, 2), he = (F) => {
    var ne = rA(), me = L(ne, !0);
    V(() => R(me, r().lock.error)), z(F, ne);
  };
  ae(G, (F) => {
    r().lock.error && F(he);
  });
  var le = w(G, 2), Z = (F) => {
    var ne = nA(), me = L(ne);
    V(() => R(me, `Hint: ${r().lock.hint ?? ""}`)), z(F, ne);
  };
  ae(le, (F) => {
    r().lock.hint && F(Z);
  });
  var oe = w(le, 2), re = A(oe), Ae = L(re, !0), Ie = w(re, 2), se = L(Ie, !0);
  k(oe), k(I), k(g), k(m), V(() => {
    R(y, r().activeAccount ? r().activeAccount.name : "Sign in to HummingOS"), O.disabled = l(o), X(H, "autocomplete", l(d) ? "new-password" : "off"), H.disabled = l(o), R(Ae, r().activeAccount ? "Close" : "Continue without signing in"), Ie.disabled = l(o), R(se, l(o) ? "Signing in…" : "Sign in");
  }), C("click", m, (F) => {
    F.target === F.currentTarget && r().continueWithoutSignIn();
  }), qt("submit", I, h), Qt(O, () => l(n), (F) => b(n, F)), Qt(H, () => l(i), (F) => b(i, F)), C("click", re, () => r().continueWithoutSignIn()), z(e, m), pt();
}
Lt(["click"]);
var aA = /* @__PURE__ */ W('<section><div class="os-wallpaper"></div> <!> <!> <div class="os-workspace" id="os-workspace"><!> <div class="os-window-layer" id="os-window-layer"></div> <!> <!> <!> <!></div> <!> <!> <!> <!> <div id="os-toast" role="status"> </div></section>');
function oA(e, t) {
  ht(t, !0);
  let r = bn(t, "controller", 7);
  pg(r());
  let n, i, s = /* @__PURE__ */ U(!1), a = !1, o = null;
  const c = /* @__PURE__ */ be(() => $o(r().prefs.wallpaper).id);
  function u(P) {
    const Q = P.target;
    Q && (r().launcherOpen && !Q.closest("#os-launcher") && !Q.closest(".os-start-button") && (r().launcherOpen = !1), r().quickOpen && !Q.closest("#os-quick") && !Q.closest(".os-tray") && !Q.closest(".os-top-button") && (r().quickOpen = !1), r().dateOpen && !Q.closest("#os-date") && !Q.closest(".os-tray") && (r().dateOpen = !1), r().contextMenu.open && !Q.closest("#os-context") && (r().contextMenu.open = !1));
  }
  function f(P) {
    const Q = P.target;
    if (!Q) return;
    if (Q.closest(".os-context-menu")) {
      P.preventDefault();
      return;
    }
    if (Q.closest(".os-window") || Q.closest(".os-desktop-icon") || Q.closest(".os-launcher") || Q.closest(".os-quick-panel")) return;
    P.preventDefault(), r().closePanels();
    const ge = i.getBoundingClientRect(), ke = r().uiScale;
    r().openContextMenu(Math.max(6, (P.clientX - ge.left) / ke), Math.max(6, (P.clientY - ge.top) / ke));
  }
  function d() {
    r().lock.visible || setTimeout(() => {
      const P = document.activeElement?.closest?.(".os-window")?.dataset.window;
      P && r().focusedId !== P && r().focusWindow(P);
    }, 0);
  }
  function h(P) {
    const Q = n?.querySelector(".os-taskbar")?.getBoundingClientRect(), ge = Q?.height || 48, ke = 4;
    return P.clientY < window.innerHeight - ge - ke ? !1 : r().prefs.taskbarMode === "floating" ? Q ? P.clientX >= Q.left - ke && P.clientX <= Q.right + ke : !1 : !0;
  }
  function p(P) {
    if (!r().prefs.taskbarAutoHide) {
      l(s) && b(s, !1);
      return;
    }
    h(P) ? b(s, !0) : P.target?.closest(".os-taskbar") || b(s, !1);
  }
  function m(P) {
    const Q = String(P.key || "").toLowerCase();
    return [
      "meta",
      "os",
      "super",
      "hyper"
    ].includes(Q) || [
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
  function g(P) {
    return !P.ctrlKey || !P.altKey || P.metaKey ? !1 : String(P.key || "").toLowerCase() === "t" || P.code === "KeyT";
  }
  function v() {
    r().lock.visible || r().openApp("console");
  }
  const y = /* @__PURE__ */ new WeakMap();
  let S = null;
  function _(P) {
    if (r().lock.visible) {
      P || (a = !0);
      return;
    }
    P || (a = !0, r().toggleLauncher());
  }
  function I() {
    if (r().lock.visible) {
      a = !1;
      return;
    }
    a || r().toggleLauncher(), a = !1;
  }
  function x(P) {
    if (m(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), _(P.repeat);
      return;
    }
    g(P) && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), v());
  }
  function O(P) {
    m(P) && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), I());
  }
  function T(P) {
    let Q;
    try {
      Q = P.document;
    } catch {
      return;
    }
    if (!(!Q || y.get(P) === Q)) {
      y.set(P, Q);
      try {
        P.addEventListener("keydown", x, !0), P.addEventListener("keyup", O, !0);
      } catch {
      }
    }
  }
  function H(P, Q = 0) {
    if (Q > 6) return;
    let ge;
    try {
      ge = Array.from(P.querySelectorAll("iframe"));
    } catch {
      return;
    }
    for (const ke of ge) {
      let Be = null;
      try {
        Be = ke.contentWindow;
      } catch {
      }
      if (Be) {
        T(Be);
        try {
          const Rt = Be.document;
          Rt && H(Rt, Q + 1);
        } catch {
        }
      }
    }
  }
  function D(P) {
    const Q = P.detail;
    Q && (Q.phase === "down" ? _(!!Q.repeat) : Q.phase === "up" ? I() : Q.phase === "terminal" && v());
  }
  function j(P, Q) {
    const ge = _l(P.id);
    if (!ge) return;
    const ke = String(Q.key || "").toLowerCase(), Be = Q.ctrlKey || Q.metaKey;
    if (Be && (ke === "t" || ke === "n")) {
      ke === "t" && Q.shiftKey ? ge.reopenTab() : ge.newTab();
      return;
    }
    if (Be && ke === "w") {
      ge.closeTab();
      return;
    }
    if (Be && ke === "l") {
      ge.focusAddress();
      return;
    }
    if (Be && ke === "d") {
      ge.bookmark();
      return;
    }
    if (Be && ke === "h") {
      ge.history();
      return;
    }
    if (Be && ke === "r") {
      ge.reload();
      return;
    }
    if (Be && ke === "tab") {
      ge.cycle(Q.shiftKey ? -1 : 1);
      return;
    }
    if (Q.key === "F5") {
      ge.reload();
      return;
    }
    if (Q.altKey && Q.key === "ArrowLeft") {
      ge.back();
      return;
    }
    if (Q.altKey && Q.key === "ArrowRight") {
      ge.forward();
      return;
    }
  }
  function G(P, Q) {
    o && clearInterval(o);
    let ge = 0;
    o = setInterval(() => {
      ge += 1;
      const ke = _l(P);
      ke ? (o && clearInterval(o), o = null, Q ? ke.reopenTab() : ke.newTab()) : ge > 100 && (o && clearInterval(o), o = null);
    }, 100);
  }
  function he(P = !1) {
    const Q = r().windows.find((ke) => ke.appId === "browser");
    if (Q) {
      r().focusWindow(Q.id);
      const ke = _l(Q.id);
      if (ke) {
        P ? ke.reopenTab() : ke.newTab();
        return;
      }
      G(Q.id, P);
      return;
    }
    r().openApp("browser");
    const ge = r().windows.find((ke) => ke.appId === "browser");
    ge && G(ge.id, P);
  }
  function le(P) {
    if (m(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), _(P.repeat);
      return;
    }
    if (r().lock.visible) return;
    const Q = String(P.key || "").toLowerCase(), ge = Q === "t" || P.code === "KeyT";
    if (g(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), v();
      return;
    }
    if (P.target?.closest?.(".console-nano-shell")) return;
    if (P.key === "Escape") {
      r().closePanels();
      return;
    }
    const ke = r().focusedWindow, Be = P.ctrlKey || P.metaKey;
    if (Be && ge && !P.altKey) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), he(P.shiftKey);
      return;
    }
    const Rt = /* @__PURE__ */ new Set([
      "n",
      "w",
      "l",
      "r",
      "tab",
      "d",
      "h"
    ]), Wt = P.shiftKey && [
      "i",
      "j",
      "c"
    ].includes(Q);
    if (Be && (Rt.has(Q) || Wt)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), ke?.appId === "browser" && j(ke, P);
      return;
    }
    if (P.key === "F5" || P.key === "F12") {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), ke?.appId === "browser" && j(ke, P);
      return;
    }
    if (P.altKey && (P.key === "ArrowLeft" || P.key === "ArrowRight")) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), ke?.appId === "browser" && j(ke, P);
      return;
    }
    P.altKey && P.key === "F4" && ke && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), r().closeWindow(ke.id));
  }
  function Z(P) {
    m(P) && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), I());
  }
  function oe() {
    r().noteActivity();
  }
  er(() => {
    document.addEventListener("keydown", le, !0), document.addEventListener("keyup", Z, !0), window.addEventListener("pointerdown", oe, !0), window.addEventListener("blur", d), window.addEventListener("hummingos-home-key", D);
    const P = () => H(document);
    return document.addEventListener("load", P, !0), S = setInterval(() => H(document), 400), H(document), () => {
      document.removeEventListener("keydown", le, !0), document.removeEventListener("keyup", Z, !0), window.removeEventListener("pointerdown", oe, !0), window.removeEventListener("blur", d), window.removeEventListener("hummingos-home-key", D), document.removeEventListener("load", P, !0), S && clearInterval(S), S = null, o && clearInterval(o);
    };
  });
  var re = aA();
  let Ae;
  var Ie = w(A(re), 2), se = (P) => {
    {
      let Q = /* @__PURE__ */ be(() => !r().prefs.reduceMotion && r().prefs.animations);
      I2(P, { get active() {
        return l(Q);
      } });
    }
  };
  ae(Ie, (P) => {
    l(c) === "flurry" && P(se);
  });
  var F = w(Ie, 2);
  j1(F, { get controller() {
    return r();
  } });
  var ne = w(F, 2), me = A(ne);
  V1(me, { get controller() {
    return r();
  } });
  var de = w(me, 2);
  qe(de, 21, () => r().windows, (P) => P.id, (P, Q) => {
    d2(P, {
      get controller() {
        return r();
      },
      get win() {
        return l(Q);
      }
    });
  }), k(de);
  var Oe = w(de, 2), ce = (P) => {
    b2(P, { get controller() {
      return r();
    } });
  };
  ae(Oe, (P) => {
    r().launcherOpen && P(ce);
  });
  var Ee = w(Oe, 2), Pe = (P) => {
    k2(P, { get controller() {
      return r();
    } });
  };
  ae(Ee, (P) => {
    r().quickOpen && P(Pe);
  });
  var Le = w(Ee, 2), it = (P) => {
    A2(P, { get controller() {
      return r();
    } });
  };
  ae(Le, (P) => {
    r().dateOpen && P(it);
  });
  var tt = w(Le, 2), kt = (P) => {
    O2(P, { get controller() {
      return r();
    } });
  };
  ae(tt, (P) => {
    r().contextMenu.open && P(kt);
  }), k(ne), nt(ne, (P) => i = P, () => i);
  var Te = w(ne, 2);
  C2(Te, { get controller() {
    return r();
  } });
  var Re = w(Te, 2), mt = (P) => {
    W2(P, { get controller() {
      return r();
    } });
  };
  ae(Re, (P) => {
    r().lock.visible && P(mt);
  });
  var gt = w(Re, 2), Xe = (P) => {
    sA(P, { get controller() {
      return r();
    } });
  };
  ae(gt, (P) => {
    r().signInPromptOpen && P(Xe);
  });
  var ue = w(gt, 2);
  Y2(ue, { get controller() {
    return r();
  } });
  var N = w(ue, 2);
  let K;
  var xe = L(N, !0);
  k(re), nt(re, (P) => n = P, () => n), V((P, Q, ge, ke, Be) => {
    Ae = Ue(re, 1, "os-root", null, Ae, { "os-taskbar-revealed": l(s) }), X(re, "data-theme", r().prefs.theme), X(re, "data-wallpaper", l(c)), X(re, "data-reduce-motion", P), X(re, "data-taskbar-autohide", Q), X(re, "data-taskbar-mode", r().prefs.taskbarMode), X(re, "data-taskbar-liquid", ge), X(re, "data-taskbar-icons", r().prefs.taskbarIconSize), X(re, "data-desktop-icons", ke), Bn(re, Be), K = Ue(N, 1, "os-toast", null, K, {
      visible: r().toast.visible,
      "os-toast-error": r().toast.tone === "error"
    }), R(xe, r().toast.message);
  }, [
    () => String(r().prefs.reduceMotion || !r().prefs.animations),
    () => String(r().prefs.taskbarAutoHide),
    () => String(r().prefs.taskbarLiquidGlass),
    () => String(r().prefs.showDesktopIcons),
    () => `--taskbar-alpha:${Math.max(0.1, 1 - r().prefs.taskbarTransparency / 100)};--accent:${r().prefs.accentColor};--ui-scale:${r().uiScale};--font-scale:${r().prefs.fontScale / 100};--app-corner-radius:${Math.max(0, Math.min(32, Number(r().prefs.appCornerRadius) || 0))}px;--wallpaper-image:${L1(r().prefs.wallpaper)}`
  ]), qt("pointerdown", re, u, !0), C("pointermove", re, p), qt("pointerleave", re, () => {
    b(s, !1);
  }), C("keydown", re, oe), C("contextmenu", re, (P) => {
    r().lock.visible && P.preventDefault();
  }), C("contextmenu", ne, f), z(e, re), pt();
}
Lt([
  "pointermove",
  "keydown",
  "contextmenu"
]);
function lA(e) {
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
function vA(e = {}) {
  const t = new R1(e);
  t.startClock();
  const r = document.querySelector("#app") || document.body;
  document.documentElement.classList.add("os-desktop-active");
  let n = null;
  try {
    r.replaceChildren(), n = Rc(oA, {
      target: r,
      props: { controller: t }
    });
  } catch (i) {
    throw console.error("[HummingOS] The desktop could not be mounted", i), i;
  }
  return lA(t), {
    controller: t,
    destroy() {
      try {
        n && $d(n);
      } catch {
      }
      t.destroy(), document.documentElement.classList.remove("os-desktop-active");
    }
  };
}
export {
  R1 as DesktopController,
  vA as startDesktop
};
