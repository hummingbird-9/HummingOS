var aa = Array.isArray, Lp = Array.prototype.indexOf, Ki = Array.prototype.includes, yo = Array.from, pu = Object.keys, ac = Object.defineProperty, Hr = Object.getOwnPropertyDescriptor, Rp = Object.getOwnPropertyDescriptors, mu = Object.prototype, Fp = Array.prototype, Hf = Object.getPrototypeOf, yl = Object.isExtensible, $p = Object.prototype.hasOwnProperty, jp = () => {
};
function Hp(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Bf() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
var Z2 = 1 << 24, hr = 2048, Qt = 4096, oc = 8192, Wf = 16384, Uf = 32768, kl = 1 << 25, ko = 65536, Bp = 1 << 17, Ji = 1 << 19, dn = 1 << 28, q2 = 1 << 20, vu = 1 << 21, lc = 1 << 22, pn = 1 << 23, Wp = 1 << 27, Nn = 1 << 26, di = /* @__PURE__ */ Symbol("$state"), Zf = /* @__PURE__ */ Symbol("component"), qf = /* @__PURE__ */ Symbol("legacy props"), Up = /* @__PURE__ */ Symbol("proxy path"), Gf = /* @__PURE__ */ Symbol("attributes"), Sl = /* @__PURE__ */ Symbol("class"), xl = /* @__PURE__ */ Symbol("style"), Al = /* @__PURE__ */ Symbol("text"), Ds = /* @__PURE__ */ Symbol("form reset"), El = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Zp = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var qp = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, zn = {}, Nt = /* @__PURE__ */ Symbol("uninitialized");
function Gp(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function So(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function Vp(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Kp(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var Me = !1;
function qr(e) {
  Me = e;
}
var cc = !1;
function Ga(e) {
  cc = e;
}
var je;
function Ht(e) {
  if (e === null)
    throw So(), zn;
  return je = e;
}
function oa() {
  return Ht(/* @__PURE__ */ en(je));
}
function k(e) {
  if (Me) {
    if (/* @__PURE__ */ en(je) !== null)
      throw So(), zn;
    je = e;
  }
}
function Jr(e = 1) {
  if (Me) {
    for (var t = e, r = je; t--; ) r = /* @__PURE__ */ en(r);
    je = r;
  }
}
function Va(e = !0) {
  for (var t = 0, r = je; ; ) {
    if (Mr(r) === 8) {
      var n = ki(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ en(r);
    e && yc(r), r = i;
  }
}
function uc(e) {
  if (!e || Mr(e) !== 8)
    throw So(), zn;
  return ki(e) ?? "";
}
function Vf(e) {
  return e === this.v;
}
function Jp(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Kf(e) {
  return !Jp(e, this.v);
}
function fc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function dc(e) {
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
function em(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function tm(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function rm(e) {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Jf(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function nm(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function im(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function sm(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function am(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function om(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var fi = [];
function Yf() {
  var e = fi;
  fi = [], Hp(e);
}
function un(e) {
  if (fi.length === 0 && !Ls) {
    var t = fi;
    queueMicrotask(() => {
      t === fi && Yf();
    });
  }
  fi.push(e);
}
function lm() {
  for (; fi.length > 0; ) Yf();
}
var cm = ~(hr | Qt);
function Ot(e, t) {
  e.f = e.f & cm | t;
}
function la(e) {
  (e.f & 512) !== 0 || e.edges === null ? Ot(e, 0) : Ot(e, Qt);
}
function um(e) {
  let t = e.p;
  for (; t !== null && t.c === null; ) t = t.p;
  return t?.c ?? null;
}
function fm(e, t) {
  return e === null && fc({ name: t }), e.c ??= new Map(um(e) || void 0);
}
var Ct = null;
function Hi(e) {
  Ct = e;
}
function dm(e, t) {
  const r = fm(Ct, "setContext");
  if (0)
    var n;
  return r.set(e, t), t;
}
function vt(e, t = !1, r) {
  Ct = {
    p: Ct,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: Le,
    l: null
  };
}
function gt(e) {
  var t = Ct, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) dd(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Ct = t.p, hc(e);
}
function hc(e = {}) {
  return ac(e, Zf, { value: !0 }), e;
}
function Yi() {
  return !0;
}
var ne = null;
function hm(e, t, r, n) {
  var i = Le, s = t.map(Yi() ? Js : pc);
  {
    n(s);
    return;
  }
  var a = e.filter((f) => !f.settled);
  if (a.length > 0) {
    var o = pm(Me || cc), c = Xf();
    (a.length === 1 ? a[0].promise : Promise.all(a.map((f) => f.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        o(a[0].run.get_batch());
        try {
          u();
        } catch (f) {
          Wr(f, i);
        } finally {
          Tl();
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
      var f = r.map((h) => /* @__PURE__ */ gm(h)), d = null;
      ca(() => {
        for (var h of f) if (wm(h)) {
          l(h);
          return;
        }
        d !== null ? De.revalidate_branch(d) : d = tr(() => {
          try {
            n([...s, ...f]);
          } catch (p) {
            Wr(p, i);
          }
        });
      }, ko);
    }
  }
}
function pm(e = !1) {
  var t = Le, r = $e, n = Ct, i = De, s = null;
  if (0) var a;
  return function(c = i) {
    Yr(t), pr(r), Hi(n), Ga(e), c !== null && (t.f & 16384) === 0 && cr(c).activate();
  };
}
var mm = !1;
function Tl(e = !0) {
  mm = !1, Ga(!1), Yr(null), pr(null), Hi(null), e && De?.deactivate();
}
var vm = null;
function Xf() {
  var e = Le, t = e.b, r = cr(De);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), cr(r).decrement(e);
  };
}
function cr(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function Js(e) {
  var t = 2 | hr;
  return Le !== null && (Le.f |= Ji), {
    ctx: Ct,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Vf,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: Nt,
    wv: 0,
    parent: Le,
    ac: null
  };
}
var bn = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function gm(e, t, r, n) {
  var i = Ys(Nt);
  i.f |= lc;
  var s = /* @__PURE__ */ new Set(), a = vm, o = a && De, c = a && [];
  function u(f = !1) {
    var d = c;
    if (d !== null) {
      c = f ? null : [], f && (o = null);
      for (const h of d) h();
    }
  }
  return uv(() => {
    var f = Le, d = Bf();
    try {
      var h = e();
      if (h === Nt) return;
      var p = Promise.resolve(h), m = qt?.signal;
      p.then((S) => {
        Tl(), m?.aborted || d.resolve(S);
      }, (S) => {
        Tl(), !(m?.aborted || S === El && a === null) && d.reject(S === El ? bn : S);
      });
    } catch (S) {
      d.reject(S);
    }
    var g = De, v = Xf();
    g.async_deriveds?.get(f)?.reject(bn), s.add(d), (g.async_deriveds ??= /* @__PURE__ */ new Map()).set(f, d);
    const y = (S, _ = void 0) => {
      if (c !== null && _ !== bn && (o ??= g, cr(g) !== cr(o))) {
        c.push(() => {
          var x = (f.f & 16384) !== 0 || (g.linked ? g.async_deriveds?.get(f) !== d : !cr(g).linked);
          y(S, x ? bn : _);
        });
        return;
      }
      if (v(), s.delete(d), _) {
        if (c !== null && o !== null && (s.size > 0 || _ === bn) && cr(o) === cr(g) && cr(g).async_deriveds?.get(f) === d) {
          o = null, u();
          return;
        } else if (_ === bn) return;
      }
      var E = i.equals(S) && !_ && (i.f & 8388608) === 0;
      cr(g).capture(i, _ ?? S, E, !!_), a !== null && (a.switch(g), a.continued.push(() => u(!0)), a = null), n?.(_), n = void 0;
    };
    d.promise.then(y, (S) => y(null, S || "unknown"));
  }), Sc(() => {
    n?.(bn), n = void 0;
    for (const f of s) f.reject(bn);
    c !== null && queueMicrotask(() => u(!0));
  }), i;
}
function wm(e) {
  return (We?.get(e) ?? e).v === Nt;
}
// @__NO_SIDE_EFFECTS__
function xe(e) {
  const t = /* @__PURE__ */ Js(e);
  return _d(t), t;
}
// @__NO_SIDE_EFFECTS__
function pc(e) {
  const t = /* @__PURE__ */ Js(e);
  return t.equals = Kf, t;
}
function bm(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) Bt(t[r]);
  }
}
function xo(e) {
  var t = Le, r = e.parent;
  if (!Nr && r !== null && e.v !== Nt && (r.f & 24576) !== 0)
    return Gp(), la(e), e.v;
  Yr(r);
  var n = zm;
  try {
    return bm(e), Ed(e);
  } finally {
    Yr(t);
  }
}
function Ka(e) {
  var t = e;
  if (No(t)) {
    var r = It?.records, n = r?.get(t), i = n === void 0 ? null : Oc(t);
    if (n !== void 0 && ta(n.deps, n.dv, i)) {
      if (Cn(i)) return;
      r.delete(t), Od(t, n);
    } else xo(t);
  }
}
function Ja(e) {
  return e;
  var t, r, n, i, s, a, o, c, u;
}
function _m(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), Mc(t), t.fn !== null && (t.teardown = jp), Nc(t), Ac(t));
}
function Qf(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && ra(t);
}
var Ft = null, oi = null, De = null, Aa = null, Tt = null;
function Il(e) {
  Tt = e;
}
function Ya(e) {
  var t = Tt = {
    reverted_values: new Map(Tt?.reverted_values),
    derived_cache: null,
    parent: Tt
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function mc(e, t) {
  for (var r = Tt; r !== null; r = r.parent) {
    var n = r.reverted_values;
    if (t !== void 0) {
      var i = n.get(e);
      if (i === void 0 || i.v === Os(e)) continue;
      n.set(t, {
        v: t.v,
        wv: Mo(),
        e: !1,
        assigned: !1
      });
    }
    n.delete(e), r.derived_cache?.clear();
  }
}
var We = null;
function Os(e) {
  return (We?.get(e) ?? e).v;
}
var En = null, It = null, Ol = null, ym = /* @__PURE__ */ new Set(), km = /* @__PURE__ */ new Set(), Ls = !1, Rs = null, Fs = null, gu = 0, Fa = 0;
function vc() {
  return ++Fa;
}
var Sm = 1, Yo = null, wu = 0, Pl = [], Xa = [];
function xm(e) {
  for (let t = Xa.length - 1; t >= 0; t--) e.wv >= Xa[t] && Pl[t].push(e);
}
var hn = class Ml {
  id = Sm++;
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
    oi === null ? Ft = oi = this : (oi.next = this, this.prev = oi), oi = this;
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
      (n & 24576) === 0 && !this.#d(r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, Qt), this.revalidate_branch(r));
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
    if (De = Aa = this, this.#e !== null && this.#a.length > 0) {
      for (const S of this.#a) {
        var t = this.#e.get(S) ?? 0;
        t <= 1 ? this.#e.delete(S) : this.#e.set(S, t - 1);
      }
      this.#a.length = 0;
    }
    if (Tt?.derived_cache?.clear(), this.started = !0, Yo = this.id, this.#s !== null) {
      for (const [S, _] of this.#s) this.#k(S, _);
      this.#s.clear();
    }
    this.activate();
    for (var r = Rs = [], n = [], i = Fs = [], s = wu + 1; this.#n.length > 0; ) {
      gu++ > 1e3 && (this.#g(), Am());
      var a = ++wu, o = this.#m(a);
      Pl.push(o), Xa.push(a);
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
          for (const E of this.#n) Ot(E, 0);
          for (const E of i) Ot(E, 0);
        }
        this.#n = [];
        for (const E of o) rd(E, 0);
        throw _ || this.discard(), S;
      } finally {
        Pl.pop(), Xa.pop();
      }
      if (this.#n.length > 0) {
        for (const S of n) this.#n.push(S);
        for (const S of r) this.#n.push(S);
        n.length = 0, r.length = 0;
      }
    }
    if (De = null, i.length > 0) {
      var u = Ml.ensure();
      for (const S of i) (S.f & 6144) !== 0 && u.schedule(S, Qt);
    }
    if (Rs = null, Fs = null, this.merge_requests !== null && this.merge_requests.size > 0) {
      const S = Array.from(this.merge_requests, cr).filter((_) => _ !== this && _.linked && !_.is_fork).sort((_, E) => _.id - E.id);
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
    var m = Ea, g = Fi;
    try {
      Ea = !0;
      var v = bu(n);
      bu(r, v);
    } finally {
      Ea = m, Fi = g;
    }
    this.#i?.resolve();
    var y = De;
    if (!this.#e?.size && (this.#n.length === 0 || y !== null) && this.#g(), y !== null && Tt !== null)
      for (const [S, _] of Tt.reverted_values) y.previous.get(S)?.wv !== _.wv && Tt.reverted_values.delete(S);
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
            (s & 6144) === 0 && Ot(c, Qt), r.add(c);
            continue;
          }
          var a = c;
          n.has(a) || (n.add(a), (s & 155648) === 0 && !this.is_skipped(a) && this.schedule(a, Qt));
        }
    }
  }
  #p(t, r, n, i) {
    t.wv = i - 1;
    for (var s = t.first; s !== null; ) {
      var a = s.f, o = (a & 96) !== 0;
      if (!(o && s.wv < i || (a & 139264) !== 0 || this.#d(s)) && s.fn !== null) {
        o ? (a & 64) !== 0 && (s.wv = i - 1) : (a & 4) !== 0 ? r.push(s) : (a & 1048576) !== 0 ? n.push(s) : No(s) && ra(s);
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
      var n = t[r], i = n.f & (hr | Qt);
      i !== 0 && (this.#y(n, n.dv === null ? Qt : i), Ot(n, 0));
    }
  }
  capture(t, r, n, i = !1, s = null) {
    var a = this.previous.get(t), o = Tm(this, t);
    a === void 0 && (a = o?.previous.get(t), a === void 0 && (t.v !== Nt || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & pn) !== 0,
      assigned: (t.f & Nn) !== 0
    }), a !== void 0 && this.previous.set(t, a)), Nr ? mc(t) : a !== void 0 && (Tt?.reverted_values.set(t, a), Tt?.derived_cache?.clear());
    var c = {
      v: r,
      wv: n ? t.wv : Mo(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & lc) !== 0
    };
    this.current.set(t, c), Ea && (Fi ??= /* @__PURE__ */ new Set()).add(t), We?.set(t, c), n && Po(), En?.delete(t), !this.is_fork && o !== null && o.previous.set(t, c), !this.is_fork && !n && o === null && Im(t, c), n || (Fa++, this.mark(t, hr, s));
  }
  deactivate() {
    De = Aa = It = null;
  }
  flush() {
    var t = Ya(this.previous);
    try {
      this.#c();
    } finally {
      gu = 0, Ol = null, Rs = null, Fs = null, Tt = t.parent, this.deactivate();
    }
  }
  discard() {
    this.#A(this.#r), this.#g(), this.#i?.resolve();
  }
  #T() {
    return;
    for (let s = Ft; s !== null; s = s.next)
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
          i && t ? s.discard() : r.length > 0 && (s.#v(r), ym.add(s));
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
    (this.#t ??= /* @__PURE__ */ new Map()).set(t, Tn?.size ? Tn : null);
  }
  ondiscard(t) {
    (this.#r ??= /* @__PURE__ */ new Map()).set(t, Tn?.size ? Tn : null);
  }
  #A(t) {
    t === null || t.size === 0 || (Si(() => {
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
          Tt = r.parent;
        }
      }
    }), t.clear());
  }
  settled() {
    return (this.#i ??= Bf()).promise;
  }
  static ensure() {
    if (De === null) {
      const t = De = new Ml();
      Aa === null && !Ls && un(() => {
        t.started || t.flush();
      });
    }
    return De;
  }
  activate() {
    De = this, It = this, Yo !== this.id && (Yo = null);
  }
  with_view(t) {
    return It === this ? t() : Mm(() => (this.activate(), t()));
  }
  get_record(t) {
    var r = this.records?.get(t);
    return r;
    var n;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null)
      for (var s = Yi(), a = i.length, o = 0; o < a; o++) {
        var c = i[o], u = c.f;
        if (!(!s && c === Le)) {
          var f = (u & hr) === 0;
          if (av && (u & 131072) !== 0) {
            if (!this.is_fork) {
              f && Ot(c, r);
              var d = c;
              Qa.size === 0 && un(Om), Qa.set(d, this);
            }
          } else if ((u & 2) !== 0) {
            f && Ot(c, r);
            var h = c;
            En?.delete(h), h.mv !== Fa && (h.mv = Fa, this.mark(h, Qt, n));
          } else if (f) {
            var p = c;
            (u & 16) !== 0 && ln !== null && (Ot(p, r), ln.add(p)), n !== null ? (Ot(p, r), n.push(p)) : this.schedule(p, r);
          }
        }
      }
  }
  schedule(t, r) {
    if (Ol = t, Aa === this || !this.started && !this.is_fork && t === $e) {
      this.#k(t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && It === null) {
      this.#k(t, r);
      return;
    }
    (t.f & 2097152) === 0 && (r = Qt), this.#y(t, r);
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
          t && !n && Od(i, s), Av(i);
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
      t === null ? Ft = r : t.next = r, r === null ? oi = t : r.prev = t, this.linked = !1, this.#E();
    }
  }
};
function gc(e) {
  return ed(e);
}
function ed(e) {
  var t = Ls, r = It !== De ? It : null;
  Ls = !0;
  try {
    var n;
    for (e && (ed(), n = e()); ; ) {
      if (lm(), De === null) return n;
      De.flush();
    }
  } finally {
    Ls = t, It = r;
  }
}
function Am() {
  if (0) {
    var e;
    for (const r of De.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    tm();
  } catch (r) {
    Wr(r, Ol);
  }
}
var Ea = !1, Fi = null, ln = null, Tn = null;
function Em(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function bu(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && !De?.is_skipped(i) && !Em(i) && No(i)) {
      ln = /* @__PURE__ */ new Set();
      var s = ea;
      if (ra(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Io(i), ln?.size > 0) {
        var a = Tt;
        t !== null && Ya(t);
        var o = Tn;
        Tn = new Map(t);
        try {
          for (const u of ln) {
            if ((u.f & 24576) !== 0 || De?.is_skipped(u)) continue;
            const f = [u];
            let d = u.parent;
            for (; d !== null; )
              ln.has(d) && (ln.delete(d), f.push(d)), d = d.parent;
            for (let h = f.length - 1; h >= 0; h--) {
              const p = f[h];
              (p.f & 24576) !== 0 || De?.is_skipped(p) || ra(p);
            }
          }
        } finally {
          Tn = o, ln?.clear(), Tt = a;
        }
      }
      if (ea !== s && De !== null && Fi !== null) for (const u of Fi) {
        var c = De.current.get(u);
        c !== void 0 && c.wv > s && (t ??= /* @__PURE__ */ new Map()).set(u, c);
      }
    }
    Fi?.clear();
  }
  return ln = null, t;
}
function Tm(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function Im(e, t) {
  Po(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | pn : e.f & ~pn, (e.f & 2) !== 0 && (e.f |= Nn, la(e));
}
var Qa = /* @__PURE__ */ new Map(), td = !1, _u = null;
function Om() {
  gc(() => {
    const t = Qa;
    Qa = /* @__PURE__ */ new Map();
    for (const [r, n] of t) {
      const i = Pm.get(r);
      (r.f & 16384) === 0 && ((r.f & 10240) === 0 && ((r.f & 4096) === 0 && Ot(r, Qt), No(r) === !1) || Dm(i));
    }
  });
}
var Pm = /* @__PURE__ */ new WeakMap(), Ao = !1;
function Mm(e) {
  var t = We, r = En, n = It;
  It = null;
  try {
    return e();
  } finally {
    It = n;
  }
}
function rd(e, t) {
  if (!(t !== 0 && (e.f & 32) !== 0 && e.wv < t)) {
    Ot(e, 0);
    for (var r = e.first; r !== null; )
      rd(r, t), r = r.next;
  }
}
function yu(e, t) {
  return e.label = t, Nm(e.v, t), e;
}
function Nm(e, t) {
  var r;
  try {
    r = e?.[Up];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var zm = /* @__PURE__ */ new Set();
function Ys(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: Vf,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function Z(e, t) {
  const r = Ys(e, t);
  return _d(r), r;
}
// @__NO_SIDE_EFFECTS__
function nd(e, t = !1, r = !0) {
  const n = Ys(e);
  return t || (n.equals = Kf), n;
}
function $s(e) {
  if ($e !== null) {
    var t = _u && $e === _u ? Bp : $e.f;
    ((t & 131072) !== 0 || !Gr && (t & 4194322) !== 0) && Yi() && (Vr === null || !Vr.has(e)) && am();
  }
}
function b(e, t, r = !1) {
  return $s(e), xn(e, t, r);
}
function xn(e, t, r = !1) {
  let n = r ? Be(t) : t;
  return Xs(e, n, Fs);
}
function Cm(e, t) {
  return $s(e), Xs(e, t, Fs);
}
function Xs(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = We?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = hn.ensure();
    (e.f & 67110914) === 2050 && xo(e), s.capture(e, t, n, !1, r), Yi() && Le !== null && (Le.f & 6240) === 0 && vv(e);
  } else Nr && mc(e);
  return t;
}
function Dm(e) {
  Cm(e, e.v + 1);
}
function ku(e) {
  xn(e, e.v + 1);
}
var Lm = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function Su(e) {
  return ((Nr && !Ao && e.wv <= Oo ? Tt?.reverted_values.get(e) : void 0) ?? We?.get(e) ?? e).v;
}
function Be(e) {
  if (typeof e != "object" || e === null || di in e || Zf in e) return e;
  const t = Hf(e);
  if (t !== mu && t !== Fp) return e;
  var r = /* @__PURE__ */ new Map(), n = aa(e), i = /* @__PURE__ */ Z(0), s = null, a = hi, o = (p) => {
    if (hi === a) return p();
    var m = $e, g = hi;
    pr(null), Tu(a);
    var v = p();
    return pr(m), Tu(g), v;
  }, c = e;
  n && r.set("length", /* @__PURE__ */ Z(e.length, s));
  var u = "";
  let f = !1;
  function d(p) {
    if (!f) {
      f = !0, u = p, yu(i, `${u} version`);
      for (const [m, g] of r) yu(g, Rm(u, m));
      f = !1;
    }
  }
  var h = (p, m) => o(() => {
    var g = m?.writable ? m.value : Nt, v = /* @__PURE__ */ Z(g, s);
    try {
      v.v = Be(g);
    } catch {
    }
    return v;
  });
  return new Proxy(c, {
    defineProperty(p, m, g) {
      (!("value" in g) || g.configurable === !1 || g.enumerable === !1 || g.writable === !1) && im(), $s(i);
      var v = r.get(m);
      return v === void 0 ? o(() => {
        var y = /* @__PURE__ */ Z(g.value, s);
        return r.set(m, y), y;
      }) : xn(v, g.value, !0), !0;
    },
    deleteProperty(p, m) {
      $s(i);
      var g = r.get(m);
      if (g === void 0) {
        var v = Hr(p, m);
        if (v === void 0) return !0;
        g = h(m, v), r.set(m, g);
      } else if (Os(g) === Nt)
        return Nr && mc(g, i), !0;
      return xn(g, Nt), ku(i), !0;
    },
    get(p, m, g) {
      if (m === di) return e;
      var v = r.get(m);
      if (v === void 0) {
        var y = m in p, S = y ? Hr(p, m) : void 0;
        (!y || S?.writable || !S && $e !== null) && (v = o(() => {
          var E = S ? Be(p[m]) : Nt, x = /* @__PURE__ */ Z(E, s);
          return x;
        }), r.set(m, v));
      }
      if (v !== void 0) {
        var _ = l(v);
        return _ !== Nt ? _ : Reflect.get(t, m, g);
      }
      return Reflect.get(p, m, g);
    },
    getOwnPropertyDescriptor(p, m) {
      this.has?.(p, m);
      var g = Reflect.getOwnPropertyDescriptor(p, m), v = r.get(m);
      if (v === void 0 && g === void 0 && $e !== null && (v = h(m, g), r.set(m, v)), v !== void 0) {
        var y = l(v);
        if (y === Nt) return;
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
      return g !== void 0 || (Le !== null || $e !== null) && (!v || Hr(p, m)?.writable) ? (g === void 0 && (g = o(() => {
        var y = v ? Be(p[m]) : Nt, S = /* @__PURE__ */ Z(y, s);
        return S;
      }), r.set(m, g)), l(g) !== Nt || m in t) : v;
    },
    set(p, m, g, v) {
      $s(i);
      var y = r.get(m), S = Hr(p, m), _ = y === void 0 ? S !== void 0 : Os(y) !== Nt;
      if (!_ && S === void 0 && m in p && (!(Hr(t, m) ?? Hr(mu, m))?.writable || !yl(p)))
        return !0;
      if (n && m === "length") for (var E = g; E < Os(y); E += 1) {
        var x = r.get(E + "");
        x === void 0 && E in p && (x = h(E + "", Hr(p, E)), r.set(E + "", x)), x !== void 0 && xn(x, Nt);
      }
      if (y === void 0)
        (!_ || S?.writable) && (y = h(m, S), xn(y, Be(g)), r.set(m, y));
      else {
        var O = o(() => Be(g));
        xn(y, O);
      }
      if (S?.set && S.set.call(v, g), !_) {
        if (n && typeof m == "string") {
          var I = r.get("length"), j = Number(m);
          Number.isInteger(j) && j >= Os(I) && xn(I, j + 1);
        }
        ku(i);
      }
      return !0;
    },
    ownKeys(p) {
      l(i);
      var m = Reflect.ownKeys(p).filter((y) => {
        var S = r.get(y);
        return S === void 0 || Su(S) !== Nt;
      });
      for (var [g, v] of r) Su(v) !== Nt && !$p.call(p, g) && m.push(g);
      return m;
    },
    setPrototypeOf() {
      sm();
    }
  });
}
function Rm(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : Lm.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
function Nl(e) {
  try {
    if (e !== null && typeof e == "object" && di in e) return e[di];
  } catch {
  }
  return e;
}
function id(e, t) {
  return Object.is(Nl(e), Nl(t));
}
var xu, Fm, sd = Jf, ad = Jf;
function $m() {
  if (xu === void 0) {
    xu = window, Fm = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    sd = Hr(t, "firstChild").get, ad = Hr(t, "nextSibling").get, yl(e) && (e[Sl] = void 0, e[Gf] = null, e[xl] = void 0, e.__e = void 0), yl(r) && (r[Al] = void 0);
  }
}
function jm(e) {
  return ne ? ne.createText(e) : document.createTextNode(e);
}
function Qs() {
  return ne ? ne.createText("") : document.createTextNode("");
}
function gi() {
  return ne ? ne.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function mn(e) {
  return ne ? ne.getFirstChild(e) : sd.call(e);
}
// @__NO_SIDE_EFFECTS__
function en(e) {
  return ne ? ne.getNextSibling(e) : ad.call(e);
}
function A(e, t) {
  if (!Me) return /* @__PURE__ */ mn(e);
  var r = /* @__PURE__ */ mn(je);
  if (r === null) r = Tr(je, Qs());
  else if (t && Mr(r) !== 3) {
    var n = Qs();
    return Wn(r, n), Ht(n), n;
  }
  return t && Eo(r), Ht(r), r;
}
function Rt(e, t = !1) {
  if (!Me) {
    var r = /* @__PURE__ */ mn(e);
    return Bm(r) && ki(r) === "" ? /* @__PURE__ */ en(r) : r;
  }
  if (t) {
    if (Mr(je) !== 3) {
      var n = Qs();
      return je && Wn(je, n), Ht(n), n;
    }
    Eo(je);
  }
  return je;
}
function C(e, t = !1) {
  if (!Me) return /* @__PURE__ */ mn(e);
  var r = A(e, t);
  return k(e), r;
}
function w(e, t = 1, r = !1) {
  let n = Me ? je : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ en(n);
  if (!Me) return n;
  if (r) {
    if (Mr(n) !== 3) {
      var s = Qs();
      return n === null ? i && Wm(i, s) : Wn(n, s), Ht(s), s;
    }
    Eo(n);
  }
  return Ht(n), n;
}
function wc(e) {
  if (ne) {
    for (var t = ne.getFirstChild(e); t !== null; ) {
      var r = ne.getNextSibling(t);
      ne.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function od() {
  return Tn === null ? !1 : (Le.f & Uf) !== 0;
}
function ld(e, t, r) {
  return ne ? ne.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function wi() {
  return ne ? ne.createFragment() : document.createDocumentFragment();
}
function Hm(e = "") {
  return ne ? ne.createComment(e) : document.createComment(e);
}
function bc(e, t, r = "") {
  if (ne) {
    ne.setAttribute(e, t, r);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function Eo(e) {
  if (ne || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Mr(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Bm(e) {
  return ne ? !!e && Mr(e) === 8 : e instanceof Comment;
}
function Mr(e) {
  if (e != null) {
    if (ne) {
      const t = ne.getNodeType(e);
      return qp[t];
    }
    return e.nodeType;
  }
}
function _c(e) {
  return ne ? "" : e.nodeName;
}
function cd(e) {
  return ne ? ne.getLastChild(e) : e.lastChild;
}
function ud(e) {
  return ne ? ne.getParent(e) : e.parentNode;
}
function Tr(e, t) {
  return ne ? (ne.insert(e, t, null), t) : e.appendChild(t);
}
function Wn(e, t) {
  if (ne) {
    var r = ne.getParent(e);
    ne.insert(r, t, e);
    return;
  }
  e.before(t);
}
function Wm(e, t) {
  if (ne) {
    var r = ne.getParent(e), n = ne.getNextSibling(e);
    ne.insert(r, t, n);
    return;
  }
  e.after(t);
}
function yc(e) {
  if (ne) {
    ne.remove(e);
    return;
  }
  e.remove();
}
function Um(e, t) {
  return ne ? (ne.remove(t), t) : e.removeChild(t);
}
function Zm(e, t) {
  if (ne) {
    ne.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function ki(e) {
  return ne ? ne.getText(e) : e.nodeValue;
}
function kc(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function qm(e, t) {
  if (ne) {
    kc(ne, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function Gm(e, t) {
  if (ne) {
    kc(ne, e, "checked", t);
    return;
  }
  e.checked = t;
}
function To(e, t) {
  return ne ? ne.getAttribute(e, t) : e.getAttribute(t);
}
function Bi(e, t) {
  if (ne) {
    ne.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function zl(e, t) {
  return ne ? ne.hasAttribute(e, t) : e.hasAttribute(t);
}
function Vm(e, t) {
  ne && dc({ operation: "innerHTML" }), e.innerHTML = t;
}
function Km(e, t) {
  return ne && dc({ operation: "importNode" }), document.importNode(e, t);
}
function fd(e, t, r, n) {
  if (ne) {
    ne.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function Jm(e, t, r, n) {
  if (ne) {
    ne.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function Ym(e, t) {
  return ne && dc({ operation: "dispatchEvent" }), e.dispatchEvent(t);
}
function Xm(e, t, r, n) {
  e.style.setProperty(t, r, n);
}
function Qm(e, t) {
  e.style.removeProperty(t);
}
function ev(e, t) {
  if (ne) {
    ne.setAttribute(e, "style", t);
    return;
  }
  e.style.cssText = t;
}
function tv(e, t, r) {
  e.classList.toggle(t, r);
}
function rv(e) {
  var t = Le;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Wr(e, t);
}
function Wr(e, t) {
  if (e === zn) throw e;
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
function nv(e) {
  Le === null && ($e === null && em({ rune: e }), Qp()), Nr && Xp({ rune: e });
}
function iv(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function tn(e, t) {
  var r = Le;
  r !== null && (r.f & 8192) !== 0 && (e |= oc);
  var n = {
    ctx: Ct,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | hr | 512,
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
    r: ne
  }, i = n;
  if ((e & 4) !== 0)
    Rs !== null ? Rs.push(n) : hn.ensure().schedule(n, hr);
  else if (t !== null) {
    try {
      ra(n);
    } catch (a) {
      throw Bt(n), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= ko));
  }
  if (i !== null && (i.parent = r, r !== null && iv(i, r), $e !== null && ($e.f & 2) !== 0 && (e & 64) === 0)) {
    var s = $e;
    (s.effects ??= []).push(i);
  }
  return n;
}
function sv() {
  return $e !== null && !Gr;
}
function Sc(e) {
  const t = tn(0, null);
  return Ot(t, 0), t.teardown = e, t;
}
function Kt(e) {
  nv("$effect");
  var t = Le.f;
  if (!$e && (t & 32) !== 0 && Ct !== null && !Ct.i) {
    var r = Ct;
    (r.e ??= []).push(e);
  } else return dd(e);
}
function dd(e) {
  return tn(4, e);
}
var av = !1;
function ov(e) {
  hn.ensure();
  const t = tn(64 | Ji, e);
  return () => {
    Bt(t);
  };
}
function lv(e) {
  hn.ensure();
  const t = tn(64 | Ji, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? Wi(t, () => {
      Bt(t), n(void 0);
    }) : (Bt(t), n(void 0));
  });
}
function cv(e) {
  return tn(4, e);
}
function uv(e) {
  return tn(lc | Ji, e);
}
function xc(e, t = 0) {
  return tn(t, e);
}
function K(e, t = [], r = [], n = []) {
  hm(n, t, r, (i) => {
    tn(0, () => {
      e(...i.map(l));
    });
  });
}
function ca(e, t = 0) {
  var r = tn(16 | t, e);
  return r;
}
function tr(e) {
  return tn(32 | Ji, e);
}
function hd(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = Nr, n = Oo, i = Tt, s = $e;
    Eu(!0), pr(null);
    try {
      t.call(null);
    } catch (a) {
      Wr(a, e.parent);
    } finally {
      Eu(r, n), Il(i), pr(s);
    }
  }
}
function Ac(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    Mc(n);
    var i = n.next;
    (n.f & 64) !== 0 ? (r !== null && Io(n), pd(n)) : Bt(n, t), n = i;
  }
}
function fv(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 64) !== 0 ? (Io(t), pd(t)) : (t.f & 32) === 0 && Bt(t), t = r;
  }
}
function pd(e) {
  e.parent = e.prev = e.next = null, xm(e);
}
function Bt(e, t = !0) {
  var r = !1, n = null;
  t && e.nodes !== null && e.nodes.end !== null && (dv(e.nodes.start, e.nodes.end), r = !0), e.f |= kl, Ac(e, t && !r), Nc(e);
  var i = e.nodes && e.nodes.t;
  if (i !== null) for (const a of i) a.stop();
  hd(e), e.f ^= kl, e.f |= Wf;
  var s = e.parent;
  s !== null && s.first !== null && Io(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function dv(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ en(e);
    yc(e), e = r;
  }
}
function Io(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function Wi(e, t, r = !0) {
  var n = [];
  e.f |= 256, md(e, n, !0);
  var i = () => {
    r && Bt(e), t && t();
  }, s = n.length;
  if (s > 0) {
    var a = Tt, o = () => {
      if (!--s) {
        var u = Tt;
        try {
          a && (a.derived_cache?.clear(), Il(a)), i();
        } finally {
          a && Il(u);
        }
      }
    };
    for (var c of n) c.out(o);
  } else i();
}
function md(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= oc;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const o of n) (o.is_global || r) && t.push(o);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 268435520) === 0) {
        var a = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        md(i, t, a ? r : !1);
      }
      i = s;
    }
  }
}
function In(e) {
  if ((e.f & 8448) !== 0) {
    var t = (e.f & dn) === 0;
    t && (e.f &= -257), vd(e, !0, t);
  }
}
function vd(e, t, r) {
  e.f &= ~oc;
  var n = !1;
  ((e.f & 6144) !== 0 || n) && hn.ensure().schedule(e, Qt);
  for (var i = e.first; i !== null; ) {
    var s = i.next, a = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
    (i.f & 268435776) === 0 && vd(i, a ? t : !1, r), i = s;
  }
  var o = e.nodes && e.nodes.t;
  if (r && o !== null)
    for (const c of o) (c.is_global || t) && c.in();
}
function Ec(e, t) {
  if (e.nodes)
    for (var r = null, n = e.nodes.start, i = e.nodes.end; n !== null; ) {
      var s = n === i ? null : /* @__PURE__ */ en(n);
      Tr(t, n), n = s;
    }
}
var hv = null;
function pv(e) {
  Me && /* @__PURE__ */ mn(e) !== null && wc(e);
}
var Au = !1;
function gd() {
  Au || (Au = !0, fd(document, "reset", (e) => {
    if (!(e.target instanceof HTMLFormElement)) return;
    const t = e.target;
    Promise.resolve().then(function r() {
      if (e.eventPhase !== Event.NONE) {
        setTimeout(r);
        return;
      }
      if (!e.defaultPrevented) {
        var n = Reflect.get(HTMLFormElement.prototype, "elements", t);
        for (const i of n) i[Ds]?.();
      }
    });
  }, { capture: !0 }));
}
function eo(e) {
  var t = $e, r = Le;
  pr(null), Yr(null);
  try {
    return e();
  } finally {
    pr(t), Yr(r);
  }
}
function mv(e, t, r, n = r) {
  e.addEventListener(t, () => eo(r));
  const i = e[Ds];
  i ? e[Ds] = () => {
    i(), n(!0);
  } : e[Ds] = () => n(!0), gd();
}
function wd(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || Nl(r) === t) : e.includes(t);
}
var Nr = !1, Oo = 0;
function Eu(e, t = ea) {
  Nr = e, Oo = t;
}
var bd = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, $e = null, $a = null, Gr = !1;
function pr(e) {
  $e = e;
}
var Le = null;
function Yr(e) {
  Le = e;
}
var Vr = null;
function _d(e) {
  $e !== null && (($e.f & 2097152) !== 0 || ($e.f & 2) !== 0) && (Vr ??= /* @__PURE__ */ new Set()).add(e);
}
var xt = null, js = null, $r = null;
function vv(e) {
  $a !== null && ($r ??= []).push(e);
}
var ea = 1, yd = [], fr = 1, $i = 1;
function Tc() {
  return $i - fr - (xt === null ? 0 : xt.length);
}
var gv = 0, hi = 0;
function Tu(e) {
  hi = e;
}
var On = 0, Pn = null, to = 0, Cl = 0;
function Po() {
  (On !== 0 || We !== null) && (Pn?.clear(), Cl++, to = vc());
}
function wv() {
  On = 0, Pn = null;
}
function bv(e) {
  if (Pn !== null) {
    var t = Pn.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Mo(e = !1) {
  return e || Po(), ++ea;
}
function kd(e) {
  return We === null ? (Ka(e), e.wv) : (e.f & 2) !== 0 ? Ja(e).wv : (We.get(e) ?? e).wv;
}
function ta(e, t, r = null) {
  if (e !== null) {
    On !== 0 && We !== null && (On += t.length, On > 1e5 && (Pn ??= /* @__PURE__ */ new Map()));
    for (var n = 0; n < t.length; n++) {
      var i = kd(e[n]);
      if (Cn(r)) return !0;
      if (i !== t[n]) return !1;
    }
  }
  return !0;
}
function Ic(e, t, r = null, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    if (Cn(r)) return !1;
    var s = e[i];
    if ((s.f & 2) === 0) {
      if (kd(s) > t) return !0;
      continue;
    }
    var a = s;
    if (We === null ? Ka(s) : a = Ja(s), Cn(r)) return !1;
    if (a.wv > t) {
      if (a === s ? (s.f & 67108864) !== 0 : !("dv" in a)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(a)) continue;
      if (Ic(a.deps, t, r, n)) return !0;
      n.add(a);
    }
  }
  return !1;
}
function Sd(e) {
  return (e.f & 4194320) !== 0 && It?.get_record(e) || e;
}
function Oc(e) {
  var t = (e.f & 2) !== 0 ? e.parent : e;
  return Cn(t) ? null : t;
}
function Cn(e) {
  return e !== null && (e.f & 16384) !== 0;
}
function No(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67110912) === 2048) return !0;
  var r = Oc(e);
  if ((t & 67108864) !== 0) {
    if (Ic(e.deps, e.wv, r)) return !0;
  } else {
    var n = Sd(e), i = n.deps, s = n.dv;
    if (s === null) return !0;
    if (On !== 0 && (t & 514) === 2 && We === null) {
      var a = e, o = to;
      if (a.mv === o) return !1;
      if (!ta(i, s, r)) return !0;
      o === to && !Cn(r) && (a.mv = o);
    } else if (!ta(i, s, r)) return !0;
  }
  return Cn(r) || (t & 512) !== 0 && Ot(e, 0), !1;
}
function xd(e, t, r, n = hr) {
  var i = e.reactions;
  if (i !== null && !(Vr !== null && Vr.has(e)))
    for (var s = 0; s < i.length; s++) {
      var a = i[s];
      if ((a.f & 2) !== 0) {
        var o = a;
        if (o.mv === r) continue;
        o.mv = r, xd(o, t, r, Qt);
      } else t === a && hn.ensure().schedule(t, n);
    }
}
var qt = null, Ir = !1;
function Dn(e) {
  Ir && e && eo(() => e.abort(El));
}
function ro(e, t, r = !1) {
  if (!(!Ir || !t?.ac)) {
    for (var n = Ft; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === It || Pc(De, n)))) return;
    Dn(t.ac), t.ac = null;
  }
}
function _v(e, t) {
  var r = De, n = (t & 2) !== 0;
  if (!(n && Nr && !Ao)) {
    var i = r === null || !r.is_fork;
    ro(e, It?.records?.get(e), !0), (n ? We === null || i && yv(e) : i) && Dn(e.ac);
    for (var s = Ft; s !== null; s = s.next) Pc(r, s) && ro(e, s.records?.get(e), !0);
  }
}
function Ad(e) {
  Dn(e.ac), e.ac = qt;
}
function yv({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function Pc(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (We === null || t.previous.size === 0 || e.folded.includes(t));
}
function Mc(e) {
  if (!Ir || (e.f & 134217728) === 0) return !1;
  e.f ^= Wp, Dn(e.ac), e.ac = null;
  for (var t = Ft; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (Dn(r.ac), r.ac = null);
  }
  return !0;
}
function kv(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : It !== null && It === De;
}
function Ed(e) {
  const t = De;
  var r = xt, n = fr, i = js, s = $r, a = $e, o = $a, c = Vr, u = Ct, f = Gr, d = hi, h = e.f, p = e.deps;
  fr = $i, xt = null, js = null, $r = null, $e = (h & 96) === 0 ? e : null, Vr = null, $a = e, Hi(e.ctx), Gr = !1, hi = ++gv;
  var m = qt;
  qt = null, Ir && (h & 134217728) !== 0 && _v(e, h);
  try {
    e.f |= vu;
    var g = (0, e.fn)();
    if (e.f |= Uf, Ou(e, h, g, !1), $r !== null && Yi() && !Gr && $i > fr && (e.f & 6146) === 0)
      for (var v = vc(), y = 0; y < $r.length; y++) xd($r[y], e, v);
    return $r !== null && a !== null && a === o && a !== e && (s === null ? s = $r : s.push(...$r)), g;
  } catch (E) {
    var S = E;
    try {
      if (td && (h & 2) !== 0) throw E;
      S = rv(E);
    } finally {
      Ou(e, h, S, S === E);
    }
    return S;
  } finally {
    var _ = qt?.signal;
    Ir && t !== null && _ !== void 0 && _.addEventListener("abort", () => {
      if (De !== null) {
        const E = cr(t);
        E !== De && E.linked && !E.is_fork && (De.merge_requests ??= /* @__PURE__ */ new Set()).add(E);
      }
    }), xt !== null && Iu(xt, xt.length), p !== null && Iu(p, Tc()), e.f ^= vu, $i = fr, fr = n, xt = r, js = i, $r = s, $e = a, $a = o, Vr = c, Hi(u), Gr = f, hi = d, qt = m;
  }
}
function Iu(e, t) {
  if (fr === 1) for (let r = 0; r < t; r++) e[r].rv = 0;
  else for (let r = t - 1; r >= 0; r--) e[r].rv = yd.pop();
}
function Ou(e, t, r, n) {
  var i = e.deps, s = $i - fr, a = e.dv;
  if ((e.f & 16384) !== 0) {
    Dn(qt);
    return;
  }
  if (Ir && qt !== null && (e.f & 134217728) === 0 && (Dn(qt), qt = null), (t & 2) !== 0 && Nr && !Ao) {
    Tv(i, s, t, r, n);
    return;
  }
  if ((t & 2) !== 0 && We === null && Ft !== null && Ft.next !== null && Id(e, t), xt === null && We === null && a !== null && s === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var o = 0; o < s; o++) a[o] = i[o].wv;
    a.length !== s && (a.length = s), (t & 2) !== 0 && Td(e, r, n), Ir && (e.ac || qt) && Ad(e);
    return;
  }
  Sv(e, t, s, r, n);
}
function Td(e, t, r) {
  if (td && r) {
    e.dv = null, Ot(e, hr);
    return;
  }
  var n = e.f & ~Nn;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Mo(!0), n = r ? n | pn : n & ~pn), e.f = n, la(e);
}
function Sv(e, t, r, n, i) {
  var s = kv(t), a = e.deps, o = a, c = Tc();
  (xt !== null || c !== a?.length) && (o = c === 0 ? xt : a.slice(0, c).concat(xt ?? []));
  var u = (!s && We === null ? e.dv : js) ?? [];
  if (We === null) for (var f = 0; f < r; f++) u[f] = o[f].wv;
  else for (f = 0; f < r; f++) {
    var d = o[f];
    (d.f & 2) === 0 ? u[f] = (We.get(d) ?? d).wv : u[f] ??= -1;
  }
  if (We !== null && (t & 2) !== 0) {
    var h = e, p = We.get(h);
    for (s = p !== void 0 && p.wv !== h.wv, f = 0; !s && f < r; f++)
      d = o[f], s = u[f] !== d.wv || (d.f & 6144) !== 0;
    s || Id(h, t);
  }
  u.length !== r && (u.length = r);
  var m = s || Pd(e), g = sv() && (e.f & 512) !== 0, v = e.edges;
  if (s && v !== null) {
    if (xt !== null) {
      e.edges = v = v.slice();
      for (d of xt) Ki.call(v, d) || (v.push(d), g && (d.reactions ??= []).push(e));
    }
  } else if (!m && v === a) {
    if (v !== null) for (f = c; f < v.length; f++) no(e, v[f]);
    if (g && xt !== null) for (d of xt) (d.reactions ??= []).push(e);
    e.edges = o;
  } else {
    var y = new Set(o);
    if (m) for (var S = Ft; S !== null; S = S.next) for (d of S.records?.get(e)?.deps ?? []) y.add(d);
    var _ = m ? Array.from(y) : o;
    for (d of v ?? []) y.delete(d) || no(e, d);
    if (g) for (d of y) (d.reactions ??= []).push(e);
    e.edges = _;
  }
  if (s) {
    var E = It;
    (E.records ??= /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: u,
      v: n,
      e: i,
      wv: xv(e, E, n, i),
      ac: qt
    } : {
      deps: o,
      dv: u,
      ac: qt
    });
  } else
    e.deps = o, e.dv = u, Ir && (e.ac || qt) && Ad(e), (t & 2) !== 0 && (Td(e, n, i), It?.records?.delete(e));
}
function Id(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = Ir ? e.ac : null, s = i !== null && De !== null && De.is_fork && !i.signal.aborted, a = Ft; a !== null; a = a.next) a !== It && !a.records?.has(e) && (i === null || s || Pc(De, a)) && (n ??= {
      deps: e.deps,
      dv: r.slice(),
      v: e.v,
      wv: e.wv,
      e: (t & pn) !== 0
    }, (a.records ??= /* @__PURE__ */ new Map()).set(e, n));
    s && n !== void 0 && (n.ac = i, e.ac = null);
  }
}
function xv(e, t, r, n) {
  return e.wv;
  if (!n) {
    var i;
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
}
function Od(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | pn : r.f & ~pn) & ~Nn, la(r);
  }
  Ir && Dn(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function Pd(e) {
  for (var t = Ft; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Av(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || Pd(e))) {
    for (var n of t) (r === null || !Ki.call(r, n)) && no(e, n);
    e.edges = r;
  }
}
function Md(e, t) {
  var r = e.reactions ??= [];
  Ki.call(r, t) || r.push(t);
}
function no(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Lp.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (xt === null || !Ki.call(xt, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, En?.delete(s)), s.v !== Nt && la(s), Ir && Mc(s)) {
      Po(), Ot(s, hr), s.dv = null;
      for (var a = Ft; a !== null; a = a.next) a.records?.delete(s);
      En?.delete(s);
    }
    _m(s), Nc(s);
  }
}
function Nc(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) no(e, t[r]);
}
function ra(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    Ot(e, 0);
    var r = Le;
    Le = e;
    var n = null;
    if (0)
      var i, s;
    try {
      if ((t & 16777232) !== 0 ? fv(e) : Ac(e), hd(e), (e.f & 16384) !== 0) return;
      var a = Ed(e);
      if (e.teardown = typeof a == "function" ? a : null, (t & 96) === 0 && (e.wv = ea), 0)
        for (var o of e.edges) ;
    } finally {
      Le = r;
    }
  }
}
async function Xt() {
  await Promise.resolve(), gc();
}
function l(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  hv?.add(e);
  var i = null, s = !1;
  if ($e !== null && !Gr && !(Le !== null && (Le.f & 16384) !== 0) && (Vr === null || !Vr.has(e))) {
    n = r && (e.f & 512) === 0 && ($e.f & 512) !== 0;
    var a = $e.deps;
    if (($e.f & 2097152) !== 0)
      e.rv < fr && (fr !== 1 && yd.push(e.rv), e.rv = $i++, xt !== null ? xt.push(e) : (a === null || a[e.rv - fr] !== e) && (xt = [e])), s = !0;
    else {
      i = $e;
      var o = $e.edges;
      (o === null || !Ki.call(o, e)) && ($e.edges = o === null ? [e] : [...o, e]), Md(e, $e);
    }
  }
  if (0) {
    if (!Gr && It === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && ($e === null || ($e.f & 2097152) === 0) && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var c;
    if (0 && !e.trace) {
      if (c)
        var u, f;
    }
  }
  if (Nr && !Ao) {
    var d = zd(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var h;
  if (r) {
    var p = e, m = (t & 32768) === 0 && p.edges === null;
    if (n && (p.f |= 512), (t & 512) === 0 && !m) {
      var g = On === 0;
      g && (On = 1, to = vc());
      try {
        We === null ? Ka(p) : h = Ja(p);
      } finally {
        g && wv(), n && (Qf(p), Nd(p));
      }
    } else We === null ? Ka(p) : h = Ja(p);
    if (h !== void 0 && s) {
      var v = e.rv - fr, y = js ??= new Array(v + 1), S = y[v];
      S === void 0 ? y[v] = h.wv : S !== h.wv && (y[v] = -1);
    }
  } else We !== null && (h = We.get(e));
  if (i !== null && Ev(i, e, h === void 0 ? e.wv : h.wv), h !== void 0 && h !== e) {
    if (h.e) throw h.v;
    return h.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Ev(e, t, r) {
  var n = Sd(e), i = n.deps;
  n.dv !== null && (i === null || !Ki.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function Nd(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Md(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Qf(t), Nd(t));
}
function Tv(e, t, r, n, i) {
  for (var s = 0, a = Tc(), o = 0; o < t; o++) {
    var c = o < a ? e[o] : xt[o - a];
    s = Math.max(s, Cd(c));
  }
  bd = {
    v: n,
    wv: s,
    e: i,
    assigned: (r & Nn) !== 0
  };
}
function zd(e) {
  var t = e.wv > Oo ? void 0 : Tt?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (Tt ?? Ya()).derived_cache ??= /* @__PURE__ */ new Map(), i = n.get(r);
  if (i !== void 0) return i;
  var s = t ?? We?.get(r), a = s === void 0 ? (r.f & Nn) !== 0 : s.assigned, o = s === void 0 && !a ? r.dv : null, c = r.deps ?? [], u = a || o !== null, f = o?.length ?? c.length;
  s ??= {
    v: r.v,
    wv: r.wv,
    e: (r.f & pn) !== 0,
    assigned: (r.f & Nn) !== 0
  };
  for (var d = 0; u && d < f; d++) {
    var h = Cd(c[d]);
    u = o === null ? h <= s.wv : h === o[d];
  }
  return u ? i = s : (xo(r), i = bd, s.wv < i.wv && !s.e && !i.e && r.equals.call(s, i.v) && (i.wv = s.wv)), n.set(r, i), i;
}
function Cd(e) {
  return (zd(e) ?? We?.get(e) ?? e).wv;
}
function Si(e) {
  var t = Gr;
  try {
    return Gr = !0, e();
  } finally {
    Gr = t;
  }
}
var Iv = [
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
], V2 = [
  ...Iv,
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
], Ov = ["touchstart", "touchmove"];
function Pv(e) {
  return Ov.includes(e);
}
var Mv = [
  "$state",
  "$state.raw",
  "$state.deep",
  "$derived",
  "$derived.deep",
  "$derived.by"
], K2 = [
  ...Mv,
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
], Ps = /* @__PURE__ */ Symbol("events"), ja = /* @__PURE__ */ Symbol("propagation stopped at"), Dd = /* @__PURE__ */ new Set(), Dl = /* @__PURE__ */ new Set();
function Ha(e) {
  if (!Me) return;
  Bi(e, "onload"), Bi(e, "onerror");
  const t = e.__e;
  t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
    e.isConnected && Ym(e, t);
  }));
}
function Nv(e, t, r, n = {}) {
  var i = ne != null;
  function s(...a) {
    if (i) return eo(() => r?.apply(this, a));
    var o = a[0];
    if (n.capture || Ll.call(t, o), n.capture || o[ja] !== t) return eo(() => r?.call(this, o));
  }
  return fd(t, e, s, n), s;
}
function Vt(e, t, r, n, i) {
  var s = {
    capture: n,
    passive: i
  }, a = Nv(e, t, r, s);
  ne == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Sc(() => {
    Jm(t, e, a, s);
  });
}
function z(e, t, r) {
  (t[Ps] ??= {})[e] = r;
}
function Dt(e) {
  for (var t = 0; t < e.length; t++) Dd.add(e[t]);
  for (var r of Dl) r(e);
}
var Ta = /* @__PURE__ */ new Map();
function zv(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if (!t.has(s)) {
        t.add(s);
        var a = Pv(s);
        for (const u of [e, document]) {
          var o = Ta.get(u);
          o === void 0 && (o = /* @__PURE__ */ new Map(), Ta.set(u, o));
          var c = o.get(s);
          c === void 0 ? (u.addEventListener(s, Ll, { passive: a }), o.set(s, 1)) : o.set(s, c + 1);
        }
      }
    }
  };
  return r(yo(Dd)), Dl.add(r), () => {
    for (var n of t) for (const a of [e, document]) {
      var i = Ta.get(a), s = i.get(n);
      --s == 0 ? (a.removeEventListener(n, Ll), i.delete(n), i.size === 0 && Ta.delete(a)) : i.set(n, s);
    }
    Dl.delete(r);
  };
}
var Xo = null, Qo = !1;
function Ll(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[ja] === t)) {
    r || delete e[ja];
    var n = t.ownerDocument, i = e.type, s = e.composedPath?.() || [], a = s[0] || e.target;
    Xo = e, Qo || (Qo = !0, setTimeout(() => {
      Qo = !1, Xo = null;
    }));
    var o = 0, c = Xo === e && e[Ps];
    if (c) {
      var u = s.indexOf(c);
      if (u !== -1 && (t === document || t === window)) {
        e[Ps] = t;
        return;
      }
      var f = s.indexOf(t);
      if (f === -1) return;
      u <= f && (o = u);
    }
    if (a = s[o] || e.target, a !== t) {
      ac(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || n;
        }
      });
      var d = $e, h = Le;
      pr(null), Yr(null);
      try {
        for (var p, m = []; a !== null && a !== t; ) {
          try {
            var g = a[Ps]?.[i];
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
        a = null, e[Ps] = t, delete e.currentTarget, pr(d), Yr(h);
      }
    }
  }
}
var Cv = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Dv(e) {
  return Cv?.createHTML(e) ?? e;
}
function Lv(e) {
  var t = ld("template");
  return Vm(t, Dv(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Mn(e, t) {
  var r = Le;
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
    if (Me)
      return Mn(je, null), je;
    n === void 0 && (n = Lv(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ mn(n)));
    var s = Km(n, !0);
    return r ? Mn(/* @__PURE__ */ mn(s), cd(s)) : Mn(s, s), s;
  };
}
function xr(e = "") {
  if (!Me) {
    var t = jm(e + "");
    return Mn(t, t), t;
  }
  var r = je;
  return Mr(r) !== 3 ? (Wn(r, r = Qs()), Ht(r)) : Eo(r), Mn(r, r), r;
}
function Kr() {
  if (Me)
    return Mn(je, null), je;
  var e = wi(), t = Hm(""), r = gi();
  return Tr(e, t), Tr(e, r), Mn(t, r), e;
}
function $(e, t) {
  if (Me) {
    var r = Le;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = je), oa();
    return;
  }
  e !== null && Wn(e, t);
}
var Rv = ko | Ji, Pu = !1, Fv = class {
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
      var s = Le;
      s.b = this, s.f |= 128, r(i);
    }, this.parent = Le.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), this.#i = ca(() => {
      if (Me) {
        const i = uc(this.#r);
        oa();
        const s = !1;
        if (i.startsWith("[?")) {
          const a = JSON.parse(i.slice(2));
          this.#d(a);
        } else s ? this.#b() : this.#w();
      } else this.#v();
    }, Rv), Me && (this.#t = je);
  }
  #w() {
    var e = Me;
    try {
      this.#s = tr(() => this.#a(this.#t));
    } catch (t) {
      e && qr(!0), this.error(t);
    }
  }
  #d(e) {
    const t = this.#e.failed, { reset: r, invoke_onerror: n } = this.#m(e);
    un(n), t && (this.#o = tr(() => {
      t(this.#t, () => e, () => r);
    }));
  }
  #m(e) {
    var t = !1, r = !1;
    const n = () => {
      if (!this.#c()) {
        if (t) {
          Kp();
          return;
        }
        t = !0, r && om(), this.#o !== null && Wi(this.#o, () => {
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
            Wr(s, this.#i && this.#i.parent);
          }
      }
    };
  }
  #c() {
    return (this.#i.f & (Wf | kl)) !== 0;
  }
  #b() {
    const e = this.#e.pending;
  }
  #v() {
    try {
      this.local_pending_count = 0, this.#s = tr(() => {
        this.#a(this.#t);
      });
      const r = void 0;
      var e = hn.ensure();
      if (r && !this.is_ready(e)) {
        this.is_pending = !0;
        var t = this.#l = wi();
        Ec(this.#s, t), this.#n = tr(() => r(this.#t)), km.add(this);
      }
    } catch (r) {
      this.error(r);
    }
  }
  defer_effect(e) {
    this.#f.push(e);
  }
  #p(e) {
    var t = Le, r = $e, n = Ct;
    Yr(this.#i), pr(this.#i), Hi(this.#i.ctx);
    var i = null;
    try {
      return hn.ensure().with_view(e);
    } finally {
      Yr(t), pr(r), Hi(n);
    }
  }
  is_ready(e) {
    return e.is_boundary_ready(this.#s);
  }
  reveal() {
    if (this.is_pending = !1, this.#n && Wi(this.#n, () => {
      this.#n = null;
    }), this.#l) {
      var e = null;
      Wn(this.#t, this.#l), this.#l = null;
    }
  }
  queue_effects(e) {
    for (const t of this.#f)
      Ot(t, hr), e.push(t);
    this.#f.length = 0;
  }
  update_effect_pending(e) {
  }
  error(e) {
    if (e === zn || !Pu || !this.#e.onerror && !this.#e.failed) throw e;
    this.#_(e);
  }
  #_(e) {
    if (!Pu) return;
    this.#s && (Bt(this.#s), this.#s = null), this.#n && (Bt(this.#n), this.#n = null), this.#o && (Bt(this.#o), this.#o = null), Me && (Ht(this.#r), Jr(), Ht(Va()));
    let t = this.#e.failed;
    const r = (n) => {
      if (this.#c()) return;
      const { reset: i, invoke_onerror: s } = this.#m(n);
      s(), t && !this.#c() && (this.#o = this.#p(() => {
        try {
          return tr(() => {
            var a = Le;
            a.b = this, a.f |= 128, t(this.#t, () => n, () => i);
          });
        } catch (a) {
          return Wr(a, this.#i.parent), null;
        }
      }));
    };
    un(() => {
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
}, Mu = !0;
function D(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[Al] ??= ki(e)) && (e[Al] = r, Zm(e, `${r}`));
}
function zc(e, t) {
  return Ld(e, t);
}
function $v(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = Me, i = je;
  try {
    for (var s = /* @__PURE__ */ mn(r); s && (Mr(s) !== 8 || ki(s) !== "["); ) s = /* @__PURE__ */ en(s);
    if (!s) throw zn;
    qr(!0), Ht(s);
    const a = Ld(e, {
      ...t,
      anchor: s
    });
    return qr(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== zn && console.warn("Failed to hydrate: ", a), t.recover === !1 && rm(), wc(r), qr(!1), zc(e, t);
  } finally {
    qr(n), Ht(i);
  }
}
function Ld(e, t) {
  var r = void 0, n = cc;
  Ga(!1);
  try {
    return jv(e, t);
  } finally {
    Ga(n);
  }
}
function jv(e, { target: t, anchor: r, props: n = {}, events: i, context: s, intro: a = !0, transformError: o, renderer: c }) {
  var u = void 0, f = lv(() => {
    var d = r ?? Tr(t, gi());
    new Fv(d, { pending: () => {
    } }, (p) => {
      vt({});
      var m = Ct;
      if (s && (m.c = s), i && (n.$$events = i), Me && Mn(p, null), Mu = a, u = e(p, n) || hc(), Mu = !0, Me && (Le.nodes.end = je, je === null || Mr(je) !== 8 || ki(je) !== "]"))
        throw So(), zn;
      gt();
    }, o);
    var h = c ? null : zv(t);
    return () => {
      if (h?.(), d !== r) {
        var p = ud(d);
        p && Um(p, d);
      }
    };
  });
  return Rl.set(u, f), u;
}
var Rl = /* @__PURE__ */ new WeakMap();
function Rd(e, t) {
  const r = Rl.get(e);
  return r ? (Rl.delete(e), r(t)) : Promise.resolve();
}
var Fd = class {
  anchor;
  #t = /* @__PURE__ */ new Map();
  #r = /* @__PURE__ */ new Map();
  #e = /* @__PURE__ */ new Map();
  #a = /* @__PURE__ */ new Set();
  #i = !0;
  #s = null;
  #n = null;
  constructor(e, t = !0) {
    this.anchor = e, this.#i = t, this.#s = ne;
  }
  #o(e, t) {
    if (this.#t.has(t)) {
      if (e && t.is_skipped(e)) {
        Ot(e, hr), this.#l(t);
        return;
      }
      var r = null, n = this.#t.get(t), i = this.#r.get(n);
      if (i)
        In(i), this.#a.delete(n);
      else {
        var s = this.#e.get(n);
        s && (this.#r.set(n, s.effect), this.#e.delete(n), yc(cd(s.fragment)), Wn(this.anchor, s.fragment), i = s.effect, i.f &= ~dn, In(i));
      }
      this.#l(t);
      for (const [a, o] of this.#r) {
        if (a === n || this.#a.has(a)) continue;
        const c = () => {
          if (Array.from(this.#t.values()).includes(a)) {
            var u = wi();
            Ec(o, u), o.f |= dn, In(o), Tr(u, gi()), this.#e.set(a, {
              effect: o,
              fragment: u
            });
          } else Bt(o);
          this.#a.delete(a), this.#r.delete(a);
        };
        this.#i || !i ? (this.#a.add(a), Wi(o, c, !1)) : c();
      }
    }
  }
  #l = (e) => {
    for (const r of this.#t.keys()) (r === e || !r.linked) && this.#t.delete(r);
    const t = Array.from(this.#t.values());
    for (const [r, n] of this.#e) t.includes(r) || (Bt(n.effect), this.#e.delete(r));
  };
  ensure(e, t) {
    var r = De, n = od();
    if (t && !this.#r.has(e) && !this.#e.has(e))
      if (n) {
        var i = wi(), s = gi();
        Tr(i, s);
        var a = tr(() => t(s));
        a.f |= dn, r.unskip_new_effect(a), this.#e.set(e, {
          effect: a,
          fragment: i
        });
      } else this.#r.set(e, tr(() => t(this.anchor)));
    if (this.#t.set(r, e), Me && (this.anchor = je), n) {
      for (const [c, u] of this.#r) c === e ? r.unskip_effect(u) : r.skip_effect(u);
      for (const [c, u] of this.#e) c === e ? r.unskip_effect(u.effect) : r.skip_effect(u.effect);
      this.#n ??= this.#o.bind(this, Le), r.oncommit(this.#n), r.ondiscard(this.#l);
    } else if (this.#o(null, r), r !== null && r.has_skipped_branches) {
      var o = this.#r.get(e);
      o !== void 0 && r.unskip_effect(o);
    }
  }
};
function le(e, t, r = !1) {
  var n;
  Me && (n = je, oa());
  var i = new Fd(e);
  function s(a, o) {
    if (Me) {
      var c = uc(n);
      if (a !== parseInt(c.substring(1))) {
        var u = Va();
        Ht(u), i.anchor = u, qr(!1), i.ensure(a, o), qr(!0);
        return;
      }
    }
    i.ensure(a, o);
  }
  ca(() => {
    var a = !1;
    t((o, c = 0) => {
      a = !0, s(c, o);
    }), a || s(-1, null);
  }, r ? ko : 0);
}
var Hv = /* @__PURE__ */ Symbol("NaN");
function Bv(e, t, r) {
  Me && oa();
  var n = new Fd(e), i = !Yi();
  ca(() => {
    var s = t();
    s !== s && (s = Hv), i && s !== null && typeof s == "object" && (s = {}), n.ensure(s, r);
  });
}
function Gt(e) {
  return typeof e == "object" ? Wv(e) : e ?? "";
}
var io = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function Wv(e) {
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
      } else if (aa(a)) for (var c = 0; c < a.length; c++) s(a[c]);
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
function Uv(e, t) {
  for (var r = 0; (r = e.indexOf(t, r)) >= 0; ) {
    var n = r + t.length;
    if ((r === 0 || io.test(e[r - 1])) && (n === e.length || io.test(e[n]))) {
      if (n === e.length) return e.substring(0, r - 1);
      e = e.substring(0, r) + e.substring(n + 1);
    } else r = n;
  }
  return e;
}
function Zv(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r)
    for (var i of Object.keys(r)) r[i] ? n = n ? n + " " + i : i : n.length && (n = Uv(n, i));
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
function el(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function qv(e, t) {
  if (t) {
    var r = "", n, i;
    if (Array.isArray(t) ? (n = t[0], i = t[1]) : n = t, e) {
      e = String(e).trim();
      var s = !1, a = 0, o = [];
      n && o.push(...Object.keys(n).map(el)), i && o.push(...Object.keys(i).map(el));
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
        } else h === '"' || h === "'" ? s = h : h === "(" ? a++ : h === ")" ? a-- : a === 0 && (h === ":" && f === null ? f = el((u + e.slice(c, d)).trim()) : (h === ";" || d === m) && (f !== null && !o.includes(f) && (u += e.slice(c, d), r += " " + u.trim() + ";"), c = d + 1, u = "", f = null));
      }
    }
    return n && (r += Nu(n)), i && (r += Nu(i, !0)), r = r.trim(), r === "" ? null : r;
  }
  return e == null ? null : String(e);
}
function so(e, t) {
  return t;
}
function Gv(e, t, r) {
  for (var n = [], i = t.length, s, a = 0; a < i; a++) {
    let f = t[a];
    Wi(f, () => {
      if (s) {
        if (s.pending.delete(f), s.done.add(f), s.pending.size === 0) {
          var d = e.outrogroups;
          Fl(e, yo(s.done)), d.delete(s), d.size === 0 && (e.outrogroups = null);
        }
      } else n.push(f);
    }, !1);
  }
  if (n.length === i) {
    var o = r !== null && e.pending.size === 0;
    if (o) {
      var c = r, u = ud(c);
      wc(u), Tr(u, c), e.items.clear();
    }
    Fl(e, t, !o);
  } else {
    s = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const f of n) s.pending.delete(f);
    (e.outrogroups ??= /* @__PURE__ */ new Set()).add(s);
  }
}
function $d(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values()) for (const n of r) t.add(e.items.get(n).e);
  return t;
}
function Fl(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? $d(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (n?.has(s)) {
      s.f |= dn;
      const a = wi();
      Ec(s, a), In(s), s !== e.effect.last && (Sr(e, s.prev, s.next), Sr(e, e.effect.last, s), Sr(e, s, null));
    } else Bt(t[i], r);
  }
}
function Vv(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var zu = /* @__PURE__ */ new WeakMap(), Cu = {};
function Du() {
  var e = zu.get(ne ?? Cu);
  if (e) return e;
  var t = gi();
  if (ne) {
    var r = wi();
    Tr(r, t);
  }
  return zu.set(ne ?? Cu, t), t;
}
function Ge(e, t, r, n, i, s = null) {
  var a = e, o = /* @__PURE__ */ new Map(), c = (t & 4) !== 0, u = ne;
  if (c) {
    var f = e;
    a = Me ? Ht(/* @__PURE__ */ mn(f)) : Tr(f, gi());
  }
  Me && oa();
  var d = null, h = /* @__PURE__ */ pc(() => {
    var _ = r();
    return aa(_) ? _ : _ == null ? [] : yo(_);
  }), p = /* @__PURE__ */ new Map(), m = 0;
  function g(_) {
    if ((S.effect.f & 16384) === 0) {
      var E = null;
      if (S.pending.delete(_), m !== 1) {
        var x = l(h);
        S.fallback = d, Kv(S, x, a, t, n), d !== null && (x.length === 0 ? (d.f & 268435456) === 0 ? In(d) : (d.f ^= dn, Ms(d, null, a)) : Wi(d, () => {
          d = null;
        })), y();
      }
    }
  }
  function v(_) {
    S.pending.delete(_), (S.effect.f & 16384) === 0 && y();
  }
  function y() {
    for (var _, E = S.effect.last; E !== null; ) {
      var x = E.prev;
      if ((E.f & 32) !== 0 && E !== d) {
        if ((E.f & 268435456) === 0) break;
        _ ??= $d(S), !_.has(E) && !Vv(S, E) && Bt(E);
      }
      E = x;
    }
  }
  var S = {
    effect: ca(() => {
      var _ = ++m === 1, E = l(h), x = E.length;
      let O = !1;
      Me && uc(a) === "[!" != (x === 0) && (a = Va(), Ht(a), qr(!1), O = !0);
      for (var I = /* @__PURE__ */ new Set(), j = De, R = od() || !1, H = 0; H < x; H += 1) {
        Me && Mr(je) === 8 && ki(je) === "]" && (a = je, O = !0, qr(!1));
        var q = E[H], de = n(q, H);
        if (0)
          var re;
        var L = _ ? null : o.get(de);
        L ? (L.v && Xs(L.v, q), L.i && Xs(L.i, H), R && j.unskip_effect(L.e)) : (L = Jv(o, _ ? a : Du(), q, de, H, i, t, r), _ || (L.e.f |= dn), R && j.unskip_new_effect(L.e), o.set(de, L)), I.add(de);
      }
      if (x === 0 && s && !d && (_ ? d = tr(() => s(a)) : (d = tr(() => s(Du())), d.f |= dn, R && j.unskip_new_effect(d))), R && d !== null && (x === 0 ? j.unskip_effect(d) : j.skip_effect(d)), x > I.size && Yp({
        a: "",
        b: "",
        value: ""
      }), Me && x > 0 && Ht(Va()), !_ || R) {
        if (p.set(j, I), R) {
          if (o.size !== I.size)
            for (const [se, he] of o) I.has(se) || j.skip_effect(he.e);
          j.oncommit(g), j.ondiscard(v);
        } else if (g(j), j !== null && j.has_skipped_branches) {
          for (const se of I) {
            var ie = o.get(se);
            ie !== void 0 && j.unskip_effect(ie.e);
          }
          x === 0 && d !== null && j.unskip_effect(d);
        }
      }
      O && qr(!0), l(h);
    }),
    flags: t,
    items: o,
    pending: p,
    outrogroups: null,
    fallback: d
  };
  Me && (a = je);
}
function Es(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function Kv(e, t, r, n, i) {
  var s = (n & 8) !== 0, a = t.length, o = e.items, c = Es(e.effect.first), u, f = null, d, h = [], p = [], m, g, v, y;
  if (s) for (y = 0; y < a; y += 1)
    m = t[y], g = i(m, y), v = o.get(g).e, (v.f & 268435456) === 0 && (v.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(v));
  for (y = 0; y < a; y += 1) {
    if (m = t[y], g = i(m, y), v = o.get(g).e, e.outrogroups !== null) for (const q of e.outrogroups)
      q.pending.delete(v), q.done.delete(v);
    if ((v.f & 8192) !== 0 && (In(v), s && (v.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(v))), (v.f & 268435456) !== 0)
      if (v.f ^= dn, s && v.nodes?.a?.unfix(), v === c)
        Ms(v, null, r), In(v);
      else {
        var S = f ? f.next : c;
        v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), Sr(e, f, v), Sr(e, v, S), Ms(v, S, r), In(v), f = v, h = [], p = [], c = Es(f.next);
        continue;
      }
    if (v !== c) {
      if (u !== void 0 && u.has(v)) {
        if (h.length < p.length) {
          var _ = p[0], E;
          f = _.prev;
          var x = h[0], O = h[h.length - 1];
          for (E = 0; E < h.length; E += 1) Ms(h[E], _, r);
          for (E = 0; E < p.length; E += 1) u.delete(p[E]);
          Sr(e, x.prev, O.next), Sr(e, f, x), Sr(e, O, _), c = _, f = O, y -= 1, h = [], p = [];
        } else
          u.delete(v), Ms(v, c, r), Sr(e, v.prev, v.next), Sr(e, v, f === null ? e.effect.first : f.next), Sr(e, f, v), f = v;
        continue;
      }
      for (h = [], p = []; c !== null && c !== v; )
        (u ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = Es(c.next);
      if (c === null) continue;
    }
    (v.f & 268435456) === 0 && h.push(v), f = v, c = Es(v.next);
  }
  if (e.outrogroups !== null) {
    for (const q of e.outrogroups) q.pending.size === 0 && (Fl(e, yo(q.done)), e.outrogroups?.delete(q));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var I = [];
    if (u !== void 0)
      for (v of u) (v.f & 8192) === 0 && I.push(v);
    for (; c !== null; )
      (c.f & 268443648) === 0 && c !== e.fallback && I.push(c), c = Es(c.next);
    var j = I.length;
    if (j > 0) {
      var R = (n & 4) !== 0 && a === 0 ? r : null;
      if (s) {
        for (y = 0; y < j; y += 1) {
          var H = I[y].nodes?.a;
          H?.measure(), H?.capture_size();
        }
        for (y = 0; y < j; y += 1) I[y].nodes?.a?.set_position();
        for (y = 0; y < j; y += 1) I[y].nodes?.a?.set_transform();
      }
      Gv(e, I, R);
    }
  }
  s && un(() => {
    if (d !== void 0)
      for (v of d) v.nodes?.a?.apply();
  });
}
function Jv(e, t, r, n, i, s, a, o) {
  var c = (a & 1) !== 0 ? (a & 16) === 0 ? /* @__PURE__ */ nd(r, !1, !1) : Ys(r) : null, u = (a & 2) !== 0 ? Ys(i) : null;
  return {
    v: c,
    i: u,
    e: tr(() => (s(t, c ?? r, u ?? i, o), () => {
      e.delete(n);
    }))
  };
}
function Ms(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, s = t && (t.f & 268435456) === 0 ? t.nodes.start : r; n !== null; ) {
      var a = /* @__PURE__ */ en(n);
      if (Wn(s, n), n === i) return;
      n = a;
    }
}
function Sr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Ve(e, t, r, n, i, s) {
  var a = e[Sl];
  if (Me || a !== r || a === void 0) {
    var o = Zv(r, n, s);
    (!Me || o !== To(e, "class")) && (o == null ? Bi(e, "class") : t ? e.className = o : bc(e, "class", o)), e[Sl] = r;
  } else if (s && i !== s) for (var c in s) {
    var u = !!s[c];
    (i == null || u !== !!i[c]) && tv(e, c, u);
  }
  return s;
}
function tl(e, t = {}, r, n) {
  for (var i in r) {
    var s = r[i];
    t[i] !== s && (r[i] == null ? Qm(e, i) : Xm(e, i, s, n));
  }
}
function Ln(e, t, r, n) {
  var i = e[xl];
  if (Me || i !== t) {
    var s = qv(t, n);
    (!Me || s !== To(e, "style")) && (s == null ? Bi(e, "style") : ev(e, s)), e[xl] = t;
  } else n && (Array.isArray(n) ? (tl(e, r?.[0], n[0]), tl(e, r?.[1], n[1], "important")) : tl(e, r, n));
  return n;
}
function Yv(e, t) {
  if (ne) {
    kc(ne, e, "selected", t);
    return;
  }
  t ? zl(e, "selected") || bc(e, "selected", "") : Bi(e, "selected");
}
function Xv(e, t) {
  var r = e.__defaultValue, n = e.multiple, i = n ? r ?? [] : null;
  if (!(n && !aa(i))) {
    var s = e.selectedIndex, a = t && n ? new Set(e.selectedOptions) : null;
    for (var o of e.options) {
      var c = $l(o);
      Yv(o, n ? wd(i, c) : id(c, r));
    }
    if (t)
      if (a !== null) for (o of e.options) {
        var u = a.has(o);
        o.selected !== u && (o.selected = u);
      }
      else e.selectedIndex !== s && (e.selectedIndex = s);
  }
}
function Di(e, t, r = !1) {
  if (e.multiple) {
    if (t == null) return;
    if (!aa(t)) return Vp();
    for (var n of e.options) n.selected = wd(t, $l(n));
    return;
  }
  for (n of e.options) {
    var i = $l(n);
    if (id(i, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Ts(e) {
  var t = new MutationObserver((r) => {
    r.every(Qv) || ("__defaultValue" in e && Xv(e, !1), "__value" in e && Di(e, e.__value));
  });
  t.observe(e, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["value"]
  }), Sc(() => {
    t.disconnect();
  });
}
function $l(e) {
  return "__value" in e ? e.__value : e.value;
}
function Qv(e) {
  if (e.target.closest("selectedcontent") !== null) return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((r) => r.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
var eg = /* @__PURE__ */ Symbol("is custom element"), tg = /* @__PURE__ */ Symbol("is html"), rg = Zp ? "link" : "LINK";
function dt(e) {
  if (Me) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, zl(e, "value")) {
          var n = e.value;
          X(e, "value", null), e.value = n;
        }
        if (zl(e, "checked")) {
          var i = e.checked;
          X(e, "checked", null), e.checked = i;
        }
      }
    };
    e[Ds] = r, un(r), gd();
  }
}
function Ba(e, t) {
  var r = Cc(e);
  r.value === (r.value = t ?? void 0) || ne == null && typeof t == "string" && e.value === t || qm(e, t);
}
function kr(e, t) {
  var r = Cc(e);
  r.checked !== (r.checked = t ?? void 0) && Gm(e, t);
}
function X(e, t, r, n) {
  var i = Cc(e);
  if (Me && (i[t] = To(e, t), t === "src" || t === "srcset" || t === "href" && _c(e) === rg)) {
    n || void 0;
    return;
  }
  var s = i[t];
  s !== (i[t] = r) && (r == null ? Bi(e, t) : typeof r != "string" && ig(e).has(t) ? e[t] = r : Me && (typeof r == "number" || typeof r == "boolean") && s === String(r) || bc(e, t, r));
}
function Cc(e) {
  return e[Gf] ??= {
    [eg]: _c(e).includes("-"),
    [tg]: ne == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var Lu = /* @__PURE__ */ new Map(), ng = /* @__PURE__ */ new Set();
function ig(e) {
  if (ne) return ng;
  var t = To(e, "is"), r = t || _c(e), n = Lu.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && Lu.set(r, n);
  for (var i, s = e, a = Element.prototype; a !== s; ) {
    i = Rp(s);
    for (var o in i) i[o].set && o !== "innerHTML" && o !== "textContent" && o !== "innerText" && n.add(o);
    s = Hf(s);
  }
  return n;
}
function Xr(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  mv(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = rl(e) ? nl(s) : s, r(s), De !== null && n.add(De), await Xt(), s !== (s = t())) {
      var a = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = s ?? "", o !== null) {
        var u = e.value.length;
        a === o && o === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = a, e.selectionEnd = Math.min(o, u));
      }
    }
  }), (Me && e.defaultValue !== e.value || Si(t) == null && e.value) && (r(rl(e) ? nl(e.value) : e.value), De !== null && n.add(De)), xc(() => {
    var i = t();
    e === document.activeElement && n.has(It) || rl(e) && i === nl(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function rl(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function nl(e) {
  return e === "" ? null : +e;
}
function il(e, t) {
  return e === t || e?.[di] === t;
}
function ct(e = hc(), t, r, n) {
  var i = Ct.r, s = Le;
  return cv(() => {
    var a, o;
    return xc(() => {
      a = o, o = n?.() || [], Si(() => {
        il(r(...o), e) || (t(e, ...o), a && il(r(...a), e) && t(null, ...a));
      });
    }), () => {
      let c = s;
      for (; c !== i && c.parent !== null && c.parent.f & 33554432; ) c = c.parent;
      const u = () => {
        o && il(r(...o), e) && t(null, ...o);
      }, f = c.teardown;
      c.teardown = () => {
        u(), f?.();
      };
    };
  }), e;
}
var Ia = !1;
function sg(e) {
  var t = Ia;
  try {
    return Ia = !1, [e(), Ia];
  } finally {
    Ia = t;
  }
}
function xi(e, t, r, n) {
  var i = !0, s = (r & 8) !== 0, a = (r & 16) !== 0, o = n, c = !0, u = void 0, f = () => a && i ? (u ??= /* @__PURE__ */ Js(n), l(u)) : (c && (c = !1, o = a ? Si(n) : n), o);
  let d;
  if (s) {
    var h = di in e || qf in e;
    d = Hr(e, t)?.set ?? (h && t in e ? (_) => e[t] = _ : void 0);
  }
  var p, m = !1;
  s ? [p, m] = sg(() => e[t]) : p = e[t], p === void 0 && n !== void 0 && (p = f(), d && (i && nm({ key: t }), d(p)));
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
    return (function(_, E) {
      return arguments.length > 0 ? ((!i || !E || v || m) && d(E ? g() : _), _) : g();
    });
  }
  var y = ((r & 1) !== 0 ? Js : pc)(g);
  s && l(y);
  var S = Le;
  return (function(_, E) {
    if (arguments.length > 0) {
      const x = E ? l(y) : i && s ? Be(_) : _;
      return b(y, x), o !== void 0 && (o = x), _;
    }
    return (S.f & 16384) !== 0 ? y.v : l(y);
  });
}
function ag(e) {
  return new og(e);
}
var og = class {
  #t;
  #r;
  constructor(e) {
    var t = /* @__PURE__ */ new Map(), r = (s, a) => {
      var o = /* @__PURE__ */ nd(a, !1, !1);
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
        return a === qf ? !0 : (l(t.get(a) ?? r(a, Reflect.get(s, a))), Reflect.has(s, a));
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
    this.#r = e.hydrate ? $v(e.component, i) : zc(e.component, i), (!e?.props?.$$host || e.sync === !1) && gc(), this.#t = n.$$events;
    for (const s of Object.keys(this.#r))
      s === "$set" || s === "$destroy" || s === "$on" || ac(this, s, {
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
      Rd(this.#r);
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
}, lg;
typeof HTMLElement == "function" && (lg = class extends HTMLElement {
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
          const s = ld("slot");
          n !== "default" && (s.name = n), $(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = cg(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = sl(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = ag({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = ov(() => {
        xc(() => {
          this.$$r = !0;
          for (const n of pu(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const i = sl(n, this.$$d[n], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = sl(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return pu(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function sl(e, t, r, n) {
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
function cg(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
function sr(e) {
  Ct === null && fc({ name: "onMount" }), Kt(() => {
    const t = Si(e);
    if (typeof t == "function") return t;
  });
}
function Xi(e) {
  Ct === null && fc({ name: "onDestroy" }), sr(() => () => Si(e));
}
$m();
typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
var ug = /* @__PURE__ */ Symbol("hummingos-desktop-controller");
function fg(e) {
  dm(ug, e);
}
var al = "accounts";
function dg() {
  const e = globalThis.crypto;
  return e?.randomUUID ? "acc-" + e.randomUUID() : "acc-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}
function Ns(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 40);
}
function hg(e) {
  if (!e || typeof e != "object") return null;
  const t = e, r = Ns(String(t.name || ""));
  return !r || typeof t.id != "string" || !t.id ? null : {
    id: t.id,
    name: r,
    createdAt: Number(t.createdAt) || Date.now(),
    updatedAt: Number(t.updatedAt) || Number(t.createdAt) || Date.now(),
    avatar: typeof t.avatar == "string" && /^data:image\//i.test(t.avatar) ? t.avatar : void 0
  };
}
var pg = class {
  storage;
  accounts = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.accounts = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(al);
      this.accounts = e.map(hg).filter((t) => !!t);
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
    const t = Ns(e).toLowerCase();
    return t && this.accounts.find((r) => r.name.toLowerCase() === t) || null;
  }
  async persist(e) {
    if (!this.storage?.storePut) throw new Error("Account storage is not available.");
    await this.storage.storePut(al, e);
    const t = this.accounts.findIndex((r) => r.id === e.id);
    return t >= 0 ? this.accounts[t] = e : this.accounts.push(e), e;
  }
  async create(e) {
    const t = Ns(e);
    if (!t) throw new Error("Enter a user name first.");
    const r = this.findByName(t);
    if (r) return r;
    const n = Date.now();
    return this.persist({
      id: dg(),
      name: t,
      createdAt: n,
      updatedAt: n
    });
  }
  async ensure(e) {
    const t = Ns(e);
    if (!t) throw new Error("Enter a user name first.");
    return this.findByName(t) || this.create(t);
  }
  async rename(e, t) {
    const r = this.get(e), n = Ns(t);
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
    this.storage?.storeDelete && await this.storage.storeDelete(al, e), this.accounts = this.accounts.filter((t) => t.id !== e);
  }
};
function mg(e) {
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
function ol(e, t, r) {
  return new Promise((n) => e.toBlob((i) => n(i), t, r));
}
async function gg(e, t = {}) {
  const r = Math.max(32, Math.min(512, Math.round(t.size || 256))), n = t.maxBytes || 12582912;
  if (!e || !e.size) throw new Error("Choose a picture file first.");
  if (e.type && !/^image\//i.test(e.type)) throw new Error("Choose an image file (PNG, JPEG, WebP, GIF or SVG).");
  if (e.size > n) throw new Error(`The picture is larger than ${Math.round(n / 1048576)} MB. Choose a smaller image.`);
  const i = await vg(e);
  try {
    if (!i.width || !i.height) throw new Error("The picture has no visible size.");
    const s = document.createElement("canvas");
    s.width = r, s.height = r;
    const a = s.getContext("2d");
    if (!a) throw new Error("This browser cannot resize pictures.");
    const o = Math.min(i.width, i.height), c = Math.max(0, Math.floor((i.width - o) / 2)), u = Math.max(0, Math.floor((i.height - o) / 2));
    a.imageSmoothingEnabled = !0, a.imageSmoothingQuality = "high", a.drawImage(i.image, c, u, o, o, 0, 0, r, r);
    let f = await ol(s, "image/webp", 0.86), d = "image/webp";
    if (f || (a.globalCompositeOperation = "destination-over", a.fillStyle = "#ffffff", a.fillRect(0, 0, r, r), f = await ol(s, "image/jpeg", 0.86), d = "image/jpeg"), !f) throw new Error("The picture could not be saved.");
    if (f.size > 524288 && (f = await ol(s, d === "image/webp" ? "image/webp" : "image/jpeg", 0.65), !f))
      throw new Error("The picture could not be saved.");
    const h = await mg(f);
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
function Hs(e) {
  return (String(e || "").replace(/\s+/g, " ").trim().charAt(0) || "H").toUpperCase();
}
var te = class extends Error {
  code;
  details;
  constructor(e, t, r) {
    super(t), this.name = "HmngError", this.code = e, this.details = r;
  }
};
function wg(e) {
  return !!(e && typeof e == "object" && e.name === "HmngError");
}
function jd(e) {
  return e instanceof Error ? e.message : String(e);
}
function jl(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, n]) => t.indexOf(+r) === -1).map(([r, n]) => n);
}
function Ru(e, t = "|") {
  return e.map((r) => qd(r)).join(t);
}
function Hl(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
var bg = class {
  constructor(e) {
    this._getter = e, this._value = void 0;
  }
  get value() {
    const e = this._getter;
    return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
  }
};
function Dc(e) {
  return new bg(e);
}
function _g(e) {
  return e == null;
}
function Lc(e) {
  const t = e.startsWith("^") ? 1 : 0, r = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, r);
}
function yg(e, t) {
  const r = e / t, n = Math.round(r), i = 4 * Number.EPSILON * Math.max(Math.abs(r), 1);
  return Math.abs(r - n) < i ? 0 : r - n;
}
function Un(e, t, r) {
  Object.defineProperty(e, t, {
    value: r,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function Hd(e) {
  const t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function vn(e) {
  return Hd(e._zod.def) ?? e._zod.def.shape;
}
function Bd(e, t, r) {
  Object.defineProperty(e, t, {
    get() {
      const n = r();
      return Un(this, t, n), n;
    },
    enumerable: !0,
    configurable: !0
  });
}
function Wd(e, t, r) {
  t in e ? Un(e, t, r) : e[t] = r;
}
function bi(e, t, r, n) {
  const i = vn(t);
  for (const s of r) {
    const a = Object.getOwnPropertyDescriptor(i, s);
    a.enumerable && (a.get ? Bd(e, s, () => {
      const o = t._zod.def.shape[s];
      return n ? n(o, s) : o;
    }) : Wd(e, s, n ? n(a.value, s) : a.value));
  }
}
function kg(e, t) {
  for (const r of Reflect.ownKeys(t)) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.enumerable && (n.get ? Bd(e, r, () => t[r]) : Wd(e, r, n.value));
  }
}
function rr(...e) {
  const t = {};
  for (const r of e) {
    const n = Object.getOwnPropertyDescriptors(r);
    Object.assign(t, n);
  }
  return Object.defineProperties({}, t);
}
function Sg(e) {
  return JSON.stringify(e);
}
function xg(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var Ud = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function ao(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
var Ag = /* @__PURE__ */ Dc(() => {
  if (Or.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
  try {
    return new Function(""), !0;
  } catch {
    return !1;
  }
});
function Ui(e) {
  if (ao(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  const r = t.prototype;
  return !(ao(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
function Zd(e) {
  return Ui(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var Eg = /* @__PURE__ */ new Set([
  "string",
  "number",
  "symbol"
]);
function Zi(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Zn(e, t, r) {
  const n = new e._zod.constr(t ?? e._zod.def);
  return (!t || r?.parent) && (n._zod.parent = e), n;
}
function be(e) {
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
function qd(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function Tg(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var Gd = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, Ig = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function Og(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const i = {};
  return bi(i, e, zo(e, t)), Zn(e, rr(r, {
    shape: i,
    checks: []
  }));
}
function zo(e, t) {
  const r = vn(e), n = [];
  for (const i of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(r, i)?.enumerable) throw new Error(`Unrecognized key: "${String(i)}"`);
    t[i] && n.push(i);
  }
  return n;
}
function Pg(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
  const i = new Set(zo(e, t)), s = {};
  return bi(s, e, Reflect.ownKeys(vn(e)).filter((a) => !i.has(a))), Zn(e, rr(r, {
    shape: s,
    checks: []
  }));
}
function Mg(e, t) {
  if (!Ui(t)) throw new Error("Invalid input to extend: expected a plain object");
  const r = e._zod.def.checks;
  if (r && r.length > 0) {
    const n = vn(e);
    for (const i of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, i) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return Zn(e, rr(e._zod.def, { shape: Vd(e, t) }));
}
function Vd(e, t) {
  const r = {};
  return bi(r, e, Reflect.ownKeys(vn(e))), kg(r, t), r;
}
function Ng(e, t) {
  if (!Ui(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
  return Zn(e, rr(e._zod.def, { shape: Vd(e, t) }));
}
function zg(e, t) {
  if (!t?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const r = {};
  return bi(r, e, Reflect.ownKeys(vn(e))), bi(r, t, Reflect.ownKeys(vn(t))), Zn(e, rr(e._zod.def, {
    shape: r,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  }));
}
function Fu(e, t, r, n = "partial") {
  const i = t._zod.def.checks;
  if (i && i.length > 0) throw new Error(`.${n}() cannot be used on object schemas containing refinements`);
  const s = r ? new Set(zo(t, r)) : void 0, a = {};
  return bi(a, t, Reflect.ownKeys(vn(t)), e && ((o, c) => s && !s.has(c) ? o : new e({
    type: "optional",
    innerType: o
  }))), Zn(t, rr(t._zod.def, {
    shape: a,
    checks: []
  }));
}
function Cg(e, t, r) {
  const n = r ? new Set(zo(t, r)) : void 0, i = {};
  return bi(i, t, Reflect.ownKeys(vn(t)), (s, a) => n && !n.has(a) ? s : new e({
    type: "nonoptional",
    innerType: s
  })), Zn(t, rr(t._zod.def, { shape: i }));
}
function fn(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue !== !0) return !0;
  return !1;
}
function Dg(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue === !1) return !0;
  return !1;
}
function Li(e, t) {
  return t.map((r) => {
    var n;
    return (n = r).path ?? (n.path = []), r.path.unshift(e), r;
  });
}
function Is(e) {
  return typeof e == "string" ? e : e?.message;
}
function $u(e) {
  const t = [];
  for (const r of e ?? []) {
    const n = r._zod.def;
    if (!/_(length|size)$|_equals$/.test(n.check)) break;
    const i = n.maximum ?? n.length ?? n.size;
    i >= 0 && t.push([i, r]);
  }
  return t;
}
function Bl(e, t, r) {
  var n;
  for (let i = t; i < e.length; i++) (n = e[i]).schema ?? (n.schema = r);
}
function Rn(e, t, r) {
  var n;
  const i = e.inst?._zod?.traits;
  i?.has("$ZodType") && (i.has("$ZodCheck") ? (n = e).schema ?? (n.schema = e.inst) : e.schema = e.inst);
  const s = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, a = e.message ? e.message : Is(e.inst?._zod.def?.error?.(e)) ?? Is(s?.(e)) ?? Is(t?.error?.(e)) ?? Is(r.customError?.(e)) ?? Is(r.localeError?.(e)) ?? "Invalid input", o = {};
  for (const c of Object.keys(e))
    c === "inst" || c === "schema" || c === "continue" || c === "input" || c === "__proto__" || (o[c] = e[c]);
  return o.path ?? (o.path = []), o.message = a, t?.reportInput && (o.input = e.input), o;
}
var Lg = /[\uD800-\uDBFF]/;
function Rc(e) {
  const t = e.length;
  if (!Lg.test(e)) return t;
  let r = t;
  for (let n = 0; n < t - 1; n++) (e.charCodeAt(n) & 64512) === 55296 && (e.charCodeAt(n + 1) & 64512) === 56320 && (r--, n++);
  return r;
}
function Fc(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Rg(e) {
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
function na(...e) {
  const [t, r, n] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: r,
    inst: n
  } : { ...t };
}
function Fg(e, t) {
  for (const r in t) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.get ? Object.defineProperty(e, r, {
      ...n,
      enumerable: !1
    }) : $g(e, r, n.value);
  }
}
function Fn(e, t, r, n = !0) {
  return Object.defineProperty(e, t, {
    configurable: !0,
    writable: !0,
    enumerable: n,
    value: r
  }), r;
}
function Kd(e, t, r) {
  return Fn(e, t, r, !1);
}
// @__NO_SIDE_EFFECTS__
function Jd(e, t) {
  for (const r in e) {
    const n = e[r];
    Object.defineProperty(t, r, {
      configurable: !0,
      enumerable: !0,
      get() {
        return Fn(this, r, n(this));
      },
      set(i) {
        Fn(this, r, i);
      }
    });
  }
  return t;
}
function $g(e, t, r) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? r : Fn(this, t, r.bind(this));
    },
    set(n) {
      Fn(this, t, n);
    }
  });
}
function jg(e, t) {
  const r = Object.getPrototypeOf(e);
  return t in r ? void 0 : r;
}
var ll, Sn = !1, Hg = {
  configurable: !0,
  get() {
    Sn = !0;
  }
};
function Je(e, t, r) {
  const n = Object.getPrototypeOf(e._zod);
  if (t in n && ll !== e._zod) {
    ll = void 0;
    return;
  }
  ll = e._zod, Object.defineProperty(n, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, Hg);
      const i = Sn;
      Sn = !1;
      try {
        const s = r(this);
        return Sn ? delete this[t] : Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          value: s
        }), Sn = Sn || i, s;
      } catch (s) {
        throw delete this[t], Sn = Sn || i, s;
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
function Bg(e, t, r, n) {
  const i = jg(e, t);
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
var Wg = "~constantCatch";
function Ug(e) {
  const t = () => e;
  return t[Wg] = !0, t;
}
var ju, cl = {
  value: void 0,
  enumerable: !1
}, Hu = "captureStackTrace" in Error ? Error : null;
function Zg(e) {
  const t = Hu;
  if (t) {
    const r = t.stackTraceLimit;
    if (typeof r == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return Hu = null, new e();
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
      cl.value = new i(h);
      try {
        Object.defineProperty(d, "_zod", cl);
      } finally {
        cl.value = void 0;
      }
    }
    if (d._zod.traits.add(e), t(d, h), a) {
      const m = Object.getPrototypeOf(d), g = d._zod.constr.prototype;
      let v = m;
      for (; v && v !== g; ) v = Object.getPrototypeOf(v);
      const y = v ?? m;
      a.has(y) || (a.add(y), Fg(y, s));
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
    const h = n?.Parent ? Zg(u) : this;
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
}, Yd = class extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
  }
};
(ju = globalThis).__zod_globalConfig ?? (ju.__zod_globalConfig = {});
var Or = globalThis.__zod_globalConfig;
function Qr(e) {
  return e && Object.assign(Or, e), Or;
}
function qg() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, Hl, 2)), e.message;
}
function Gg(e) {
  this._zod.message = e;
}
var Vg = {
  get: qg,
  set: Gg,
  enumerable: !0,
  configurable: !0
}, ul = {
  value: void 0,
  enumerable: !1
}, Bu = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), Kg = (e, t) => {
  e.name = "$ZodError", ul.value = t, Object.defineProperty(e, "issues", ul), ul.value = void 0, Object.defineProperty(e, "message", Vg);
  const r = Object.getPrototypeOf(e);
  Bu.has(r) || (Bu.add(r), Object.defineProperty(r, "toString", {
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
}, Jg = /* @__PURE__ */ W("$ZodError", Kg);
function Yg(e, t, r) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
    value: r(),
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[t] = r()), e[t];
}
function Xg(e, t = (r) => r.message) {
  const r = {}, n = [];
  for (const i of e.issues) i.path.length > 0 ? Yg(r, i.path[0], () => []).push(t(i)) : n.push(t(i));
  return {
    formErrors: n,
    fieldErrors: r
  };
}
function Qg(e, t = (r) => r.message) {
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
var $c = (e) => {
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
      const c = new (s?.Err ?? e)(o.issues.map((u) => Rn(u, a, Qr())));
      throw Ud(c, s?.callee ?? t), c;
    }
    return o.value;
  };
  return t;
}, jc = (e) => {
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
      const c = new (s?.Err ?? e)(o.issues.map((u) => Rn(u, a, Qr())));
      throw Ud(c, s?.callee ?? t), c;
    }
    return o.value;
  };
  return t;
}, Hc = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    async: !1
  } : { async: !1 }, s = t._zod.run({
    value: r,
    issues: []
  }, i);
  if (s instanceof Promise) throw new pi();
  return s.issues.length ? Xd(e, s.issues, i) : {
    success: !0,
    data: s.value
  };
};
function Xd(e, t, r) {
  let n;
  return {
    success: !1,
    get error() {
      return n || (n = new e(t.map((i) => Rn(i, r, Qr()))), t = void 0, r = void 0), n;
    },
    set error(i) {
      n = i, t = void 0, r = void 0;
    }
  };
}
var Bc = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    async: !0
  } : { async: !0 };
  let s = t._zod.run({
    value: r,
    issues: []
  }, i);
  return s instanceof Promise && (s = await s), s.issues.length ? Xd(e, s.issues, i) : {
    success: !0,
    data: s.value
  };
}, ew = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), tw = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), rw = ((e, t, r) => {
  const n = e._zod.bag.validator;
  if (n !== void 0) {
    if (n(t) !== ew) return !0;
    if (n.definite === !0 && r === void 0) return !1;
  }
  return nw(e, t, r);
});
function nw(e, t, r) {
  const n = r ? {
    ...r,
    async: !1,
    abortEarly: !0
  } : {
    async: !1,
    abortEarly: !0
  }, i = e._zod.bag.fallbackRun;
  let s;
  if (i ? (n[tw] = !0, s = i({
    value: t,
    issues: []
  }, n)) : s = e._zod.run({
    value: t,
    issues: []
  }, n), s instanceof Promise) throw new pi();
  return s.issues.length === 0;
}
var iw = async (e, t, r) => {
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
}, sw = (e) => {
  const t = $c(e), r = (n, i, s, a) => {
    const o = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return t(n, i, o, Co(r, a));
  };
  return r;
}, aw = (e) => {
  const t = $c(e), r = (n, i, s, a) => t(n, i, s, Co(r, a));
  return r;
}, ow = (e) => {
  const t = jc(e), r = async (n, i, s, a) => {
    const o = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return await t(n, i, o, Co(r, a));
  };
  return r;
}, lw = (e) => {
  const t = jc(e), r = async (n, i, s, a) => await t(n, i, s, Co(r, a));
  return r;
}, cw = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Hc(e)(t, r, i);
}, uw = (e) => (t, r, n) => Hc(e)(t, r, n), fw = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Bc(e)(t, r, i);
}, dw = (e) => async (t, r, n) => Bc(e)(t, r, n), hw = /^[cC][0-9a-z]{6,}$/, pw = /^[0-9a-z]+$/, mw = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, vw = /^[0-9a-vA-V]{20}$/, gw = /^[A-Za-z0-9]{27}$/, ww = /^[a-zA-Z0-9_-]{21}$/;
function bw(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var _w = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, yw = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Wu = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, kw = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Sw = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function xw() {
  return new RegExp(Sw, "u");
}
var Aw = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Ew = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Tw = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Iw = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Ow = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Pw = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, Mw = /^https?$/, Nw = /^\+[1-9]\d{6,14}$/, Qd = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function zw(e) {
  return new RegExp(`^${e}$`);
}
var Cw = /* @__PURE__ */ zw(Qd);
function Wl(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Dw(e) {
  return new RegExp(`^${Wl(e)}$`);
}
function Lw(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${Wl({
    precision: e.precision,
    seconds: !0
  })}(?:${t.join("|")})`, n = e.local ? `${r}|${Wl({ precision: e.precision })}` : r;
  return new RegExp(`^${Qd}T(?:${n})$`);
}
var Rw = /^[\s\S]{0,}$/, Fw = /^-?\d+$/, Wc = /^-?\d+(?:\.\d+)?$/, $w = /^(?:true|false)$/i, jw = /^[^A-Z]*$/, Hw = /^[^a-z]*$/, Jt = /* @__PURE__ */ W("$ZodCheck", (e, t) => {
  var r;
  e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
}), Uc = (e) => {
  const t = e.value;
  return !_g(t) && t.length !== void 0;
}, oo = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, eh = /* @__PURE__ */ W("$ZodCheckLessThan", (e, t) => {
  Jt.init(e, t);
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
}), th = /* @__PURE__ */ W("$ZodCheckGreaterThan", (e, t) => {
  Jt.init(e, t);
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
}), Bw = /* @__PURE__ */ W("$ZodCheckMultipleOf", (e, t) => {
  Jt.init(e, t), e._zod.check = (r) => {
    if (typeof r.value != typeof t.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof r.value == "bigint" ? t.value !== BigInt(0) && r.value % t.value === BigInt(0) : yg(r.value, t.value) === 0) || r.issues.push({
      origin: typeof r.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Ww = /* @__PURE__ */ W("$ZodCheckNumberFormat", (e, t) => {
  Jt.init(e, t), t.format = t.format || "float64";
  const r = t.format?.includes("int"), n = r ? "int" : "number", [i, s] = Gd[t.format];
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
}), Uw = /* @__PURE__ */ W("$ZodCheckMaxLength", (e, t) => {
  var r;
  Jt.init(e, t), (r = e._zod.def).when ?? (r.when = Uc), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s > t.maximum ? Rc(i) : s) <= t.maximum) return;
    const a = Fc(i);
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
}), Zw = /* @__PURE__ */ W("$ZodCheckMinLength", (e, t) => {
  var r;
  Jt.init(e, t), (r = e._zod.def).when ?? (r.when = Uc), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s >= t.minimum && s < t.minimum * 2 ? Rc(i) : s) >= t.minimum) return;
    const a = Fc(i);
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
}), qw = /* @__PURE__ */ W("$ZodCheckLengthEquals", (e, t) => {
  var r;
  Jt.init(e, t), (r = e._zod.def).when ?? (r.when = Uc), e._zod.check = (n) => {
    const i = n.value, s = i.length, a = typeof i == "string" && s >= t.length && s <= t.length * 2 ? Rc(i) : s;
    if (a === t.length) return;
    const o = Fc(i), c = a > t.length;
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
  Jt.init(e, t), t.pattern ? (r = e._zod).check ?? (r.check = (i) => {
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
}), Gw = /* @__PURE__ */ W("$ZodCheckRegex", (e, t) => {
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
}), Vw = /* @__PURE__ */ W("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = jw), Do.init(e, t);
}), Kw = /* @__PURE__ */ W("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = Hw), Do.init(e, t);
}), Jw = /* @__PURE__ */ W("$ZodCheckIncludes", (e, t) => {
  Jt.init(e, t);
  const r = Zi(t.includes);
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
}), Yw = /* @__PURE__ */ W("$ZodCheckStartsWith", (e, t) => {
  Jt.init(e, t);
  const r = new RegExp(`^${Zi(t.prefix)}.*`);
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
}), Xw = /* @__PURE__ */ W("$ZodCheckEndsWith", (e, t) => {
  Jt.init(e, t);
  const r = new RegExp(`.*${Zi(t.suffix)}$`);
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
}), Qw = /* @__PURE__ */ W("$ZodCheckOverwrite", (e, t) => {
  Jt.init(e, t), e._zod.check = (r) => {
    r.value = t.tx(r.value);
  };
}), eb = class {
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
}, tb = {
  major: 4,
  minor: 6,
  patch: 7
}, wt = /* @__PURE__ */ W("$ZodType", (e, t) => {
  var r;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = tb;
  const n = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...n ?? []] : n?.length ? [...n] : [];
  for (const s of i) for (const a of s._zod.onattach) a(e);
  if (i.length === 0)
    (r = e._zod).deferred ?? (r.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const s = (o, c, u) => {
      if (o.memo) return o;
      let f = fn(o), d;
      for (const h of c) {
        if (h._zod.def.when) {
          if (Dg(o) || !h._zod.def.when(o)) continue;
        } else if (f) continue;
        const p = o.issues.length, m = h._zod.check(o);
        if (m instanceof Promise && u?.async === !1) throw new pi();
        if (d || m instanceof Promise) d = (d ?? Promise.resolve()).then(async () => {
          await m, o.issues.length !== p && (Bl(o.issues, p, e), f || (f = fn(o, p)));
        });
        else {
          if (o.issues.length === p) continue;
          Bl(o.issues, p, e), f || (f = fn(o, p));
        }
      }
      return d ? d.then(() => o) : o;
    }, a = (o, c, u) => {
      if (fn(o))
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
    return Kd(this, "~standard", nh(this));
  },
  set "~standard"(e) {
    Fn(this, "~standard", e);
  }
}), rh = (e, t) => e.issues.length ? { issues: e.issues.map((r) => Rn(r, t, Qr())) } : { value: e.value };
async function rb(e, t) {
  const r = { async: !0 };
  return rh(await e._zod.run({
    value: t,
    issues: []
  }, r), r);
}
function nh(e) {
  return {
    validate: (t) => {
      const r = { async: !1 };
      try {
        const n = e._zod.run({
          value: t,
          issues: []
        }, r);
        if (!(n instanceof Promise)) return rh(n, r);
      } catch {
      }
      return rb(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
var Zc = /* @__PURE__ */ W("$ZodString", (e, t) => {
  wt.init(e, t), e._zod.pattern = t.pattern ?? Rw, e._zod.parse = (r, n) => {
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
}), ht = /* @__PURE__ */ W("$ZodStringFormat", (e, t) => {
  Do.init(e, t), Zc.init(e, t);
}), nb = /* @__PURE__ */ W("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = yw), ht.init(e, t);
}), ib = /* @__PURE__ */ W("$ZodUUID", (e, t) => {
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
    t.pattern ?? (t.pattern = Wu(r));
  } else t.pattern ?? (t.pattern = Wu());
  ht.init(e, t);
}), sb = /* @__PURE__ */ W("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = kw), ht.init(e, t);
});
function ih(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function ab(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? ih(e) || 2 : ob(e, t);
}
function ob(e, t) {
  if (!t.normalize && t.protocol?.source === Mw.source && !/^https?:\/\//i.test(e)) return 1;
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
var lb = /[\t\n\r]/g;
function Uu(e) {
  return e.replace(lb, "");
}
function cb(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function ub(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var fb = /* @__PURE__ */ W("$ZodURL", (e, t) => {
  ht.init(e, t), e._zod.check = (r) => {
    try {
      const n = r.value.trim(), i = ab(n, t);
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
        r.value = Uu(n);
        return;
      }
      t.hostname && !cb(i, t.hostname) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !ub(i, t.protocol) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), r.value = t.normalize ? i.href : Uu(n);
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
}), db = /* @__PURE__ */ W("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = xw()), ht.init(e, t);
}), hb = /* @__PURE__ */ W("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? ww : bw(t.length)), ht.init(e, t);
}), pb = /* @__PURE__ */ W("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = hw), ht.init(e, t);
}), mb = /* @__PURE__ */ W("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = pw), ht.init(e, t);
}), vb = /* @__PURE__ */ W("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = mw), ht.init(e, t);
}), gb = /* @__PURE__ */ W("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = vw), ht.init(e, t);
}), wb = /* @__PURE__ */ W("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = gw), ht.init(e, t);
}), bb = /* @__PURE__ */ W("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Lw(t)), ht.init(e, t);
}), _b = /* @__PURE__ */ W("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Cw), ht.init(e, t);
}), yb = /* @__PURE__ */ W("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = Dw(t)), ht.init(e, t);
}), kb = /* @__PURE__ */ W("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = _w), ht.init(e, t);
}), Sb = /* @__PURE__ */ W("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Aw), ht.init(e, t);
}), xb = /^[0-9a-fA-F:.]+$/;
function sh(e) {
  return xb.test(e) ? ih(`http://[${e}]`) : !1;
}
var Ab = /* @__PURE__ */ W("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = Ew), ht.init(e, t), e._zod.check = (r) => {
    sh(r.value) || r.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Eb = /* @__PURE__ */ W("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = Tw), ht.init(e, t);
});
function Tb(e) {
  const t = e.split("/");
  if (t.length !== 2) return !1;
  const [r, n] = t;
  if (!n) return !1;
  const i = Number(n);
  return `${i}` !== n || i < 0 || i > 128 ? !1 : sh(r);
}
var Ib = /* @__PURE__ */ W("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = Iw), ht.init(e, t), e._zod.check = (r) => {
    Tb(r.value) || r.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function ah(e) {
  if (e === "") return !0;
  if (/\s/.test(e) || e.length % 4 !== 0) return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
var oh = /^[0-9a-zA-Z+/]*={0,2}$/, Ob = /* @__PURE__ */ W("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = oh), ht.init(e, t), e._zod.check = (r) => {
    ah(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), qc = /^[A-Za-z0-9_-]*$/;
function Pb(e) {
  if (!qc.test(e)) return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/");
  return ah(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var Mb = /* @__PURE__ */ W("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = qc), ht.init(e, t), e._zod.check = (r) => {
    Pb(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Nb = /* @__PURE__ */ W("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = Nw), ht.init(e, t);
});
function zb(e, t = null) {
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
var Cb = /* @__PURE__ */ W("$ZodJWT", (e, t) => {
  ht.init(e, t), e._zod.check = (r) => {
    zb(r.value, t.alg) || r.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), lh = /* @__PURE__ */ W("$ZodNumber", (e, t) => {
  wt.init(e, t), e._zod.pattern = Wc, e._zod.parse = (r, n) => {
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
}), Db = /* @__PURE__ */ W("$ZodNumberFormat", (e, t) => {
  Ww.init(e, t), lh.init(e, t);
}), Lb = /* @__PURE__ */ W("$ZodBoolean", (e, t) => {
  wt.init(e, t), e._zod.pattern = $w, e._zod.parse = (r, n) => {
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
}), Rb = /* @__PURE__ */ W("$ZodUnknown", (e, t) => {
  wt.init(e, t), e._zod.parse = (r) => r;
}), Fb = /* @__PURE__ */ W("$ZodNever", (e, t) => {
  wt.init(e, t), e._zod.parse = (r, n) => (r.issues.push({
    expected: "never",
    code: "invalid_type",
    input: r.value,
    inst: e
  }), r);
});
function $b(e, t) {
  const r = $u(e._zod.def.checks);
  if (!r.length) return;
  const n = Math.min(...r.map((s) => s[0])), i = e._zod.parse;
  e._zod.parse = (s, a) => {
    const o = t(s.value);
    if (o > n && !a?.skipChecks && a?.direction !== "backward") {
      for (const [c, u] of $u(e._zod.def.checks)) if (o > c && u._zod.def.when(s)) {
        const f = s.issues.length;
        return u._zod.check(s), s.issues[f].continue = !1, Bl(s.issues, f, e), s;
      }
    }
    return i(s, a);
  };
}
var jb = (e) => Array.isArray(e) ? e.length : -1;
function Zu(e, t, r) {
  e.issues.length && t.issues.push(...Li(r, e.issues)), t.value[r] = e.value;
}
var Hb = /* @__PURE__ */ W("$ZodArray", (e, t) => {
  wt.init(e, t);
  const r = Or.memoizer;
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
      if (f instanceof Promise) a.push(f.then((d) => Zu(d, n, c)));
      else if (Zu(f, n, c), o && f.issues.length !== 0 && fn(f)) break;
    }
    return a.length ? Promise.all(a).then(() => n) : n;
  }, $b(e, jb);
});
function lo(e, t, r, n, i, s) {
  const a = r in n, o = s === "optional";
  if (!(!a && o && i === "optional")) {
    if (e.issues.length) {
      if (i !== void 0 && o && !a) return;
      t.issues.push(...Li(r, e.issues));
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
var Bb = [];
function ch(e) {
  const t = Object.keys(e.shape), r = Object.getOwnPropertySymbols(e.shape), n = r.length ? r : Bb, i = n.length ? [...t, ...n] : t;
  for (const a of i) if (!e.shape?.[a]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(a)}": expected a Zod schema`);
  const s = Tg(e.shape);
  return {
    ...e,
    allKeys: i,
    symbolKeys: n,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(s)
  };
}
function uh(e, t, r, n, i, s, a) {
  const o = [], c = i.keySet, u = i.catchall._zod, f = u.def.type, d = u.optin, h = u.optout;
  let p = 0;
  for (const m in t) {
    if (a && r.issues.length !== p) {
      if (fn(r, p)) break;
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
var Wb = /* @__PURE__ */ W("$ZodObject", (e, t) => {
  wt.init(e, t);
  const r = Object.getOwnPropertyDescriptor(t, "shape"), n = r?.get ? r.get.raw : t.shape ?? {};
  if (n) {
    const u = () => {
      const f = { ...n };
      return Object.defineProperty(t, "shape", { value: f }), u.raw = f, f;
    };
    u.raw = n, Object.defineProperty(t, "shape", { get: u });
  }
  const i = Dc(() => ch(t));
  Je(e, "propValues", (u) => {
    const f = u.def.shape, d = {};
    for (const h in f) {
      const p = f[h]._zod;
      if (p.values) {
        Object.prototype.hasOwnProperty.call(d, h) || Un(d, h, /* @__PURE__ */ new Set());
        for (const m of p.values) d[h].add(m);
        p.optin !== void 0 && d[h].add(void 0);
      }
    }
    return d;
  });
  const s = ao, a = t.catchall;
  let o;
  const c = Or.memoizer;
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
        if (fn(u, g)) break;
        g = u.issues.length;
      }
      if (v === "__proto__") continue;
      const y = p[v], S = y._zod.optin, _ = y._zod.optout, E = y._zod.run({
        value: d[v],
        issues: []
      }, f);
      E instanceof Promise ? h.push(E.then((x) => lo(x, u, v, d, S, _))) : lo(E, u, v, d, S, _);
    }
    return a ? uh(h, d, u, f, i.value, e, m === !0) : h.length ? Promise.all(h).then(() => u) : u;
  };
}), Ub = /* @__PURE__ */ W("$ZodObjectJIT", (e, t) => {
  Wb.init(e, t);
  const r = e._zod.parse, n = Dc(() => ch(t)), i = Or.memoizer, s = (p) => {
    const m = n.value, g = m.symbolKeys, v = new eb(["payload", "ctx"], {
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
    let E = 0;
    for (const x of m.allKeys) _[x] = `key_${E++}`;
    v.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const x of m.allKeys) {
      if (x === "__proto__") continue;
      const O = _[x], I = typeof x == "symbol" ? `syms[${g.indexOf(x)}]` : Sg(x), j = `${I} in input`, R = p[x], H = R?._zod?.optin, q = H !== void 0, de = R?._zod?.optout === "optional";
      if (v.write(`const ${O} = ${y(I)};`), q && de) {
        const re = H === "optional" ? `${O}_present` : `${O}.value !== undefined || ${O}_present`;
        v.write(`
        const ${O}_present = ${j};
        if (!${O}.issues.length || ${O}_present) {
          if (${O}.issues.length) {${S(O, I)}
          }

          if (${re}) {
            newResult[${I}] = ${O}.value;
          }
        }

      `);
      } else q ? (v.write(`
        if (${O}.issues.length) {${S(O, I)}
        }
      `), H === "defaulted" ? v.write(`newResult[${I}] = ${O}.value;`) : v.write(`
        if (${O}.value !== undefined || ${j}) {
          newResult[${I}] = ${O}.value;
        }
      `)) : v.write(`
        const ${O}_present = ${j};
        if (${O}.issues.length) {${S(O, I)}
        }
        if (!${O}_present && !${O}.issues.length) {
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

        if (${O}_present) {
          newResult[${I}] = ${O}.value;
        }

      `);
    }
    return v.write("payload.value = newResult;"), v.write("return payload;"), v.compile();
  };
  let a;
  const o = ao, c = !Or.jitless, f = c && Ag.value, d = t.catchall;
  let h;
  e._zod.parse = (p, m) => {
    h ?? (h = n.value);
    const g = p.value;
    return o(g) ? c && f && m?.async === !1 && m.jitless !== !0 ? (a || (a = s(t.shape)), p = a(p, m), d ? uh([], g, p, m, h, e, m?.abortEarly === !0) : p) : r(p, m) : (p.issues.push({
      expected: "object",
      code: "invalid_type",
      input: g,
      inst: e
    }), p);
  };
});
function qu(e, t, r, n) {
  for (const s of e) if (s.issues.length === 0)
    return t.value = s.value, t;
  const i = e.filter((s) => !fn(s));
  return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: r,
    errors: e.map((s) => s.issues.map((a) => Rn(a, n, Qr())))
  }), t);
}
var Zb = /* @__PURE__ */ W("$ZodUnion", (e, t) => {
  wt.init(e, t), Je(e, "optin", (n) => n.def.options.some((i) => i._zod.optin === "defaulted") ? "defaulted" : n.def.options.some((i) => i._zod.optin !== void 0) ? "optional" : void 0), Je(e, "optout", (n) => n.def.options.some((i) => i._zod.optout === "optional") ? "optional" : void 0), Je(e, "values", (n) => {
    if (n.def.options.every((i) => i._zod.values)) return new Set(n.def.options.flatMap((i) => Array.from(i._zod.values)));
  }), Je(e, "pattern", (n) => {
    if (n.def.options.every((i) => i._zod.pattern)) {
      const i = n.def.options.map((s) => s._zod.pattern);
      return new RegExp(`^(${i.map((s) => Lc(s.source)).join("|")})$`);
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
    return s ? Promise.all(a).then((o) => qu(o, n, e, i)) : qu(a, n, e, i);
  };
}), qb = /* @__PURE__ */ W("$ZodIntersection", (e, t) => {
  wt.init(e, t), e._zod.parse = (r, n) => {
    const i = r.value, s = t.left._zod.run({
      value: i,
      issues: []
    }, n), a = t.right._zod.run({
      value: i,
      issues: []
    }, n);
    return s instanceof Promise || a instanceof Promise ? Promise.all([s, a]).then(([o, c]) => Gu(r, o, c)) : Gu(r, s, a);
  };
});
function Ul(e, t) {
  if (e === t) return {
    valid: !0,
    data: e
  };
  if (e instanceof Date && t instanceof Date && +e == +t) return {
    valid: !0,
    data: e
  };
  if (Ui(e) && Ui(t)) {
    const r = Object.keys(t), n = Object.keys(e).filter((s) => r.indexOf(s) !== -1), i = {
      ...e,
      ...t
    };
    Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
    for (const s of n) {
      if (s === "__proto__") continue;
      const a = Ul(e[s], t[s]);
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
      const i = Ul(e[n], t[n]);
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
function Gu(e, t, r) {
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
  const c = Ul(t.value, r.value);
  if (!c.valid) {
    if (fn(e)) return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
  }
  return e.value = c.data, e;
}
var Gb = /* @__PURE__ */ W("$ZodRecord", (e, t) => {
  wt.init(e, t);
  const r = Or.memoizer;
  r?.attach(e), e._zod.parse = (n, i) => {
    const s = n.value;
    if (!Ui(s))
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
            issues: d.issues.map((m) => Rn(m, i, Qr())),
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
          m.issues.length && n.issues.push(...Li(f, m.issues)), n.value[h] = m.value;
        })) : (p.issues.length && n.issues.push(...Li(f, p.issues)), n.value[h] = p.value);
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
        if (typeof u == "string" && Wc.test(u) && f.issues.length) {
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
            issues: f.issues.map((p) => Rn(p, i, Qr())),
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
          p.issues.length && n.issues.push(...Li(u, p.issues)), n.value[d] = p.value;
        })) : (h.issues.length && n.issues.push(...Li(u, h.issues)), n.value[d] = h.value);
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
}), Vb = /* @__PURE__ */ W("$ZodEnum", (e, t) => {
  wt.init(e, t);
  const r = jl(t.entries), n = new Set(r);
  e._zod.values = n, Je(e, "pattern", (i) => {
    const s = jl(i.def.entries).filter((a) => Eg.has(typeof a));
    return new RegExp(s.length ? `^(${s.map((a) => Zi(a.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (i, s) => {
    const a = i.value;
    return n.has(a) || i.issues.push({
      code: "invalid_value",
      values: r,
      input: a,
      inst: e
    }), i;
  };
}), Kb = /* @__PURE__ */ W("$ZodLiteral", (e, t) => {
  wt.init(e, t);
  const r = new Set(t.values);
  e._zod.values = r, Je(e, "pattern", (n) => {
    const i = n.def.values;
    return new RegExp(i.length ? `^(${i.map((s) => typeof s == "string" ? Zi(s) : s ? Zi(s.toString()) : String(s)).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (n, i) => {
    const s = n.value;
    return r.has(s) || n.issues.push({
      code: "invalid_value",
      values: t.values,
      input: s,
      inst: e
    }), n;
  };
}), Jb = /* @__PURE__ */ W("$ZodTransform", (e, t) => {
  wt.init(e, t), e._zod.optin = "optional", Or.memoizer?.guard(e), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new Yd(e.constructor.name);
    const i = t.transform(r.value, r);
    if (n.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((s) => (r.value = s, r));
    if (i instanceof Promise) throw new pi();
    return r.value = i, r;
  };
});
function Vu(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
var fh = /* @__PURE__ */ W("$ZodOptional", (e, t) => {
  wt.init(e, t), Je(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", Je(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? /* @__PURE__ */ new Set([...n, void 0]) : void 0;
  }), Je(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Lc(n.source)})?$`) : void 0;
  }), e._zod.parse = (r, n) => {
    if (r.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted") return r;
      const i = t.innerType._zod.run({
        value: r.value,
        issues: []
      }, n);
      return i instanceof Promise ? i.then((s) => Vu(r, s)) : Vu(r, i);
    }
    return t.innerType._zod.run(r, n);
  };
}), Yb = /* @__PURE__ */ W("$ZodExactOptional", (e, t) => {
  fh.init(e, t), Je(e, "values", (r) => r.def.innerType._zod.values), Je(e, "pattern", (r) => r.def.innerType._zod.pattern), e._zod.parse = (r, n) => t.innerType._zod.run(r, n);
}), Xb = /* @__PURE__ */ W("$ZodNullable", (e, t) => {
  wt.init(e, t), Je(e, "optin", (r) => r.def.innerType._zod.optin), Je(e, "optout", (r) => r.def.innerType._zod.optout), Je(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Lc(n.source)}|null)$`) : void 0;
  }), Je(e, "values", (r) => r.def.innerType._zod.values ? /* @__PURE__ */ new Set([...r.def.innerType._zod.values, null]) : void 0), e._zod.parse = (r, n) => r.value === null ? r : t.innerType._zod.run(r, n);
}), Qb = /* @__PURE__ */ W("$ZodDefault", (e, t) => {
  wt.init(e, t), e._zod.optin = "defaulted", Je(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    if (r.value === void 0)
      return r.value = t.defaultValue, r;
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => Ku(s, t)) : Ku(i, t);
  };
});
function Ku(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
var e_ = /* @__PURE__ */ W("$ZodPrefault", (e, t) => {
  wt.init(e, t), e._zod.optin = "defaulted", Je(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => (n.direction === "backward" || r.value === void 0 && (r.value = t.defaultValue), t.innerType._zod.run(r, n));
}), t_ = /* @__PURE__ */ W("$ZodNonOptional", (e, t) => {
  wt.init(e, t), Je(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? new Set([...n].filter((i) => i !== void 0)) : void 0;
  }), e._zod.parse = (r, n) => {
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => Ju(s, e)) : Ju(i, e);
  };
});
function Ju(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function Yu(e, t, r, n) {
  return t.issues.length ? (e.value = r.catchValue({
    ...t,
    value: e.value,
    error: { issues: t.issues.map((i) => Rn(i, n, Qr())) },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var r_ = /* @__PURE__ */ W("$ZodCatch", (e, t) => {
  wt.init(e, t), Je(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), Je(e, "optout", (r) => r.def.innerType._zod.optout), Je(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run({
      value: r.value,
      issues: []
    }, n);
    return i instanceof Promise ? i.then((s) => Yu(r, s, t, n)) : Yu(r, i, t, n);
  };
}), n_ = /* @__PURE__ */ W("$ZodPipe", (e, t) => {
  wt.init(e, t), Je(e, "values", (r) => r.def.in._zod.values), Je(e, "optin", (r) => r.def.in._zod.optin), Je(e, "optout", (r) => r.def.out._zod.optout), Je(e, "propValues", (r) => r.def.in._zod.propValues), e._zod.parse = (r, n) => {
    if (n.direction === "backward") {
      const s = t.out._zod.run(r, n);
      return s instanceof Promise ? s.then((a) => Oa(a, t.in, n)) : Oa(s, t.in, n);
    }
    const i = t.in._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => Oa(s, t.out, n)) : Oa(i, t.out, n);
  };
});
function Oa(e, t, r) {
  return e.issues.some((n) => n.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
    value: e.value,
    issues: e.issues
  }, r);
}
var i_ = /* @__PURE__ */ W("$ZodReadonly", (e, t) => {
  wt.init(e, t), Je(e, "propValues", (r) => r.def.innerType._zod.propValues), Je(e, "values", (r) => r.def.innerType._zod.values), Je(e, "optin", (r) => r.def.innerType?._zod?.optin), Je(e, "optout", (r) => r.def.innerType?._zod?.optout), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then(Xu) : Xu(i);
  };
});
function Xu(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
var s_ = /* @__PURE__ */ W("$ZodCustom", (e, t) => {
  Jt.init(e, t), wt.init(e, t), e._zod.parse = (r, n) => r, e._zod.check = (r) => {
    const n = r.value, i = t.fn(n);
    if (i instanceof Promise) return i.then((s) => Qu(s, r, n, e));
    Qu(i, r, n, e);
  };
});
function Qu(e, t, r, n) {
  if (!e) {
    const i = {
      code: "custom",
      input: r,
      inst: n,
      path: [...n._zod.def.path ?? []],
      continue: !n._zod.def.abort
    };
    n._zod.def.params && (i.params = n._zod.def.params), t.issues.push(na(i));
  }
}
var a_ = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, Zl = "~memo", ef = [];
function dh(e) {
  return e !== null && typeof e == "object";
}
function fl(e) {
  return e.map((t) => t.path ? {
    ...t,
    path: t.path.slice()
  } : { ...t });
}
var hh = /* @__PURE__ */ new WeakMap(), zs = 0, Wa = 1, Bs = 2;
function Ua(e, t, r) {
  const n = hh.get(e);
  if (n !== void 0) return n ? Bs : zs;
  if (t.has(e)) return Bs;
  t.add(e);
  let i = zs;
  const s = (u) => {
    if (i !== Bs && u?._zod) {
      const f = Ua(u, t, r);
      f > i && (i = f);
    }
  }, a = (u, f) => {
    let d = zs;
    for (const h of Reflect.ownKeys(u)) {
      const p = Object.getOwnPropertyDescriptor(u, h);
      if (f && !p.enumerable) continue;
      const m = p.get ? Wa : p.value?._zod ? Ua(p.value, t, r) : zs;
      m > d && (d = m);
    }
    return d;
  }, o = (u) => {
    u > i && (i = u);
  }, c = e._zod.def;
  switch (c.type) {
    case "object": {
      const u = Hd(c);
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
  return t.delete(e), o_(e, i);
}
function o_(e, t) {
  return t !== Wa && hh.set(e, t === Bs), t;
}
function l_(e, t) {
  let r = e.buckets.get(t);
  return r || (r = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, r)), r;
}
var Pa, Ma = [], c_ = {
  alloc(e, t, r) {
    const n = Pa;
    if (!n) return r;
    Pa = void 0;
    const i = {
      value: r,
      issues: null
    };
    return n.set(t.value, i), Ma.push(i), r;
  },
  guard(e) {
    var t;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const r = e._zod.parse, n = (i, s) => {
        if (s.direction !== "backward" && f_(s, i.value)) throw new a_();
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
          if (y === zs)
            return e._zod.parse = a, e._zod.run === o && (e._zod.run = a), a(c, u);
          y === Bs || n ? r = !0 : n = !0;
        }
        const f = c.value;
        if (!dh(f)) return a(c, u);
        let d = u[Zl];
        d || (d = {
          buckets: /* @__PURE__ */ new WeakMap(),
          backEdges: void 0
        }, u[Zl] = d);
        let h;
        i === u ? h = s : (h = l_(d, e), i = u, s = h);
        const p = h.get(f);
        if (p)
          return c.value = p.value, p.issues ? p.issues.length && c.issues.push(...fl(p.issues)) : (c.memo = !0, d.backEdges ?? (d.backEdges = /* @__PURE__ */ new WeakSet()), d.backEdges.add(p.value)), c;
        Pa = h;
        const m = Ma.length, g = a(c, u);
        Pa = void 0;
        const v = Ma.length > m ? Ma.pop() : void 0;
        return g instanceof Promise ? g.then((y) => (v && (v.issues = y.issues.length ? fl(y.issues) : ef), y)) : (v && (v.issues = g.issues.length ? fl(g.issues) : ef), g);
      };
      e._zod.parse = o, e._zod.run === a && (e._zod.run = o);
    });
  }
};
function u_() {
  return c_;
}
function f_(e, t) {
  const r = e[Zl]?.backEdges;
  return r !== void 0 && dh(t) && r.has(t);
}
var d_ = () => {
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
        return `Invalid input: expected ${i(s.expected)}, received ${i(Rg(s.input), s.input)}`;
      case "invalid_value":
        return s.values.length === 1 ? `Invalid input: expected ${qd(s.values[0])}` : `Invalid option: expected one of ${Ru(s.values, "|")}`;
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
        return `Unrecognized key${s.keys.length > 1 ? "s" : ""}: ${Ru(s.keys, ", ")}`;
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
function h_() {
  return { localeError: d_() };
}
var tf, p_ = class {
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
function m_() {
  return new p_();
}
(tf = globalThis).__zod_globalRegistry ?? (tf.__zod_globalRegistry = m_());
var Cs = globalThis.__zod_globalRegistry;
function ph(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function v_(e, t) {
  return new e(ph({
    type: "string",
    ...be(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function g_(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function w_(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function b_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function __(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function y_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function k_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function S_(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function x_(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function A_(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function E_(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function T_(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function I_(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function O_(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function P_(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function M_(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function N_(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function z_(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function C_(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function D_(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function L_(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function R_(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function F_(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $_(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function j_(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function H_(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function B_(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function W_(e, t) {
  return new e(ph({
    type: "number",
    checks: [],
    ...be(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function U_(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Z_(e, t) {
  return new e({
    type: "boolean",
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function q_(e) {
  return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function G_(e, t) {
  return new e({
    type: "never",
    ...be(t)
  });
}
// @__NO_SIDE_EFFECTS__
function rf(e, t) {
  return new eh({
    check: "less_than",
    ...be(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function dl(e, t) {
  return new eh({
    check: "less_than",
    ...be(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function nf(e, t) {
  return new th({
    check: "greater_than",
    ...be(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function hl(e, t) {
  return new th({
    check: "greater_than",
    ...be(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function sf(e, t) {
  return new Bw({
    check: "multiple_of",
    ...be(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function mh(e, t) {
  return new Uw({
    check: "max_length",
    ...be(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function co(e, t) {
  return new Zw({
    check: "min_length",
    ...be(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function vh(e, t) {
  return new qw({
    check: "length_equals",
    ...be(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function V_(e, t) {
  return new Gw({
    check: "string_format",
    format: "regex",
    ...be(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function K_(e) {
  return new Vw({
    check: "string_format",
    format: "lowercase",
    ...be(e)
  });
}
// @__NO_SIDE_EFFECTS__
function J_(e) {
  return new Kw({
    check: "string_format",
    format: "uppercase",
    ...be(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Y_(e, t) {
  return new Jw({
    check: "string_format",
    format: "includes",
    ...be(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function X_(e, t) {
  return new Yw({
    check: "string_format",
    format: "starts_with",
    ...be(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function Q_(e, t) {
  return new Xw({
    check: "string_format",
    format: "ends_with",
    ...be(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function Qi(e) {
  return new Qw({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function ey(e) {
  return /* @__PURE__ */ Qi((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function ty() {
  return /* @__PURE__ */ Qi((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function ry() {
  return /* @__PURE__ */ Qi((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function ny() {
  return /* @__PURE__ */ Qi((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function iy() {
  return /* @__PURE__ */ Qi((e) => xg(e));
}
// @__NO_SIDE_EFFECTS__
function sy(e, t, r) {
  return new e({
    type: "array",
    element: t,
    ...be(r)
  });
}
// @__NO_SIDE_EFFECTS__
function ay(e, t, r) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...be(r)
  });
}
// @__NO_SIDE_EFFECTS__
function oy(e, t) {
  const r = /* @__PURE__ */ ly((n) => (n.addIssue = (i) => {
    if (typeof i == "string") n.issues.push(na(i, n.value, r._zod.def));
    else {
      const s = i;
      s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = n.value), s.inst ?? (s.inst = r), s.continue ?? (s.continue = !r._zod.def.abort), n.issues.push(na(s));
    }
  }, e(n.value, n)), t);
  return r;
}
// @__NO_SIDE_EFFECTS__
function ly(e, t) {
  const r = new Jt({
    check: "custom",
    ...be(t)
  });
  return r._zod.check = e, r;
}
function Ws(e, ...t) {
  for (const r of t) for (const n of Reflect.ownKeys(r)) Object.prototype.propertyIsEnumerable.call(r, n) && Un(e, n, r[n]);
  return e;
}
function gh(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? Cs,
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
function $n(e, t, r, n, i) {
  const s = typeof t.unrepresentable == "function" ? t.unrepresentable({
    zodSchema: e,
    path: n.path,
    message: i
  }) : t.unrepresentable;
  if (s === "any") return !1;
  if (s === void 0 || s === "throw") throw new Error(i);
  return Object.assign(r, s), !0;
}
function Pt(e, t, r = {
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
    f && (a.ref || (a.ref = f), Pt(f, t, u), t.seen.get(f).isParent = !0);
  }
  const c = t.metadataRegistry.get(e);
  return c && Ws(a.schema, c), t.io === "input" && jt(e) && (delete a.schema.examples, delete a.schema.default), t.io === "input" && "_prefault" in a.schema && ((n = a.schema).default ?? (n.default = a.schema._prefault)), delete a.schema._prefault, t.seen.get(e).schema;
}
function af(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function wh(e, t) {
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
        ref: `${h("__shared")}#/${o}/${af(p)}`
      };
    }
    const c = "#", u = `${c}/${o}/`;
    if (a[1] === r && !a[1].schema.id) return { ref: c };
    const f = a[1].schema.id ?? `__schema${e.counter++}`;
    return {
      defId: f,
      ref: u + af(f)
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
function bh(e) {
  const t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  const r = [];
  for (const n of t) {
    if (!n || typeof n != "object") return;
    bh(n);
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
var _h = /* @__PURE__ */ new Set([
  "type",
  "properties",
  "required",
  "additionalProperties"
]), of = ["oneOf", "anyOf"];
function lf(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function ql(e) {
  const t = [];
  for (const s of e) {
    if (typeof s != "object" || s.type !== "object") return null;
    for (const a in s) if (!_h.has(a)) return null;
    t.push(s);
  }
  const r = {}, n = /* @__PURE__ */ new Set();
  for (const s of t) {
    for (const a in s.properties) {
      if (Object.prototype.hasOwnProperty.call(r, a)) continue;
      const o = [];
      for (const u of t) {
        const f = u.properties?.[a] ?? lf(u);
        f != null && (o.some((d) => JSON.stringify(d) === JSON.stringify(f)) || o.push(f));
      }
      const c = o.length === 1 ? o[0] : ql(o) ?? { allOf: o };
      Un(r, a, c);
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
      const o = lf(a);
      o && !s.some((c) => JSON.stringify(c) === JSON.stringify(o)) && s.push(o);
    }
    s.length === 1 ? i.additionalProperties = s[0] : s.length > 1 && (i.additionalProperties = { allOf: s });
  }
  return i;
}
function cy(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (const i of _h) if (i in e) return;
  const r = t.filter((i) => of.some((s) => Array.isArray(i[s])));
  let n = null;
  if (!r.length) n = ql(t);
  else {
    const i = r[0], s = of.find((c) => Array.isArray(i[c]));
    if (Object.keys(i).length !== 1) return;
    const a = t.filter((c) => c !== i), o = i[s].map((c) => ql([...a, c]));
    if (o.some((c) => !c)) return;
    n = { [s]: o };
  }
  n && (delete e.allOf, Ws(e, n));
}
function yh(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const n = (o) => {
    const c = e.seen.get(o);
    if (c.ref === null) return;
    const u = c.def ?? c.schema, f = { ...u }, d = c.ref;
    if (c.ref = null, d) {
      n(d);
      const p = e.seen.get(d), m = p.schema;
      if (m.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (u.allOf = u.allOf ?? [], u.allOf.push(m)) : Ws(u, m), Ws(u, f), o._zod.parent === d) for (const g in u)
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
    if (e.target !== "openapi-3.0") for (const o of e.seen.entries()) bh(o[1].def ?? o[1].schema);
    for (const o of e.deferred) o();
    if (e.intersections.length) {
      const o = /* @__PURE__ */ new Map();
      for (const c of e.seen.values()) for (const u of [c.schema, c.def]) {
        const f = u?.allOf;
        if (!Array.isArray(f)) continue;
        const d = o.get(f);
        d ? d.push(u) : o.set(f, [u]);
      }
      for (const c of e.intersections) for (const u of o.get(c) ?? []) cy(u);
    }
  }
  const i = {};
  if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const o = e.external.registry.get(t)?.id;
    if (!o) throw new Error("Schema is missing an `id` property");
    i.$id = e.external.uri(o);
  }
  Ws(i, r.defId ? r.schema : r.def ?? r.schema);
  const s = e.metadataRegistry.get(t)?.id;
  s !== void 0 && i.id === s && delete i.id;
  const a = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external) for (const o of e.seen.entries()) {
    const c = o[1];
    c.def && c.defId && (c.def.id === c.defId && delete c.def.id, Un(a, c.defId, c.def));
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
var uy = (e, t = {}) => (r) => {
  const n = gh({
    ...r,
    processors: t
  });
  return Pt(e, n), wh(n, e), yh(n, e);
}, uo = (e, t, r = {}) => (n) => {
  const { libraryOptions: i, target: s } = n ?? {}, a = gh({
    ...i ?? {},
    target: s,
    io: t,
    processors: r
  });
  return Pt(e, a), wh(a, e), yh(a, e);
}, qi = (e, t, r) => {
  (e[t] === void 0 || r > e[t]) && (e[t] = r);
}, Gi = (e, t, r) => {
  (e[t] === void 0 || r < e[t]) && (e[t] = r);
}, cf = (e, t) => {
  qi(e, "minimum", t), Gi(e, "maximum", t);
}, kh = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, Sh = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, xh = (e, t) => {
  e.mime = e.mime ? e.mime.filter((r) => t.includes(r)) : [...t];
}, Ah = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, uf = (e, t) => qi(e, "minimum", t.minimum), ff = (e, t) => Gi(e, "maximum", t.maximum), df = (e) => (t, r) => {
  Ah(t, r.format);
  const [n, i] = e[r.format];
  qi(t, "minimum", n), Gi(t, "maximum", i);
}, fy = {
  greater_than: (e, t) => qi(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => Gi(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => kh(e, t.value),
  number_format: df(Gd),
  bigint_format: df(Ig),
  min_length: uf,
  max_length: ff,
  length_equals: (e, t) => cf(e, t.length),
  min_size: uf,
  max_size: ff,
  size_equals: (e, t) => cf(e, t.size),
  string_format: (e, t) => {
    Ah(e, t.format), t.pattern && Sh(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => xh(e, t.mime)
};
function Er(e) {
  const t = {}, r = e._zod.def, n = e._zod.traits.has("$ZodCheck") ? [e, ...r.checks ?? []] : r.checks ?? [];
  for (const s of n) fy[s._zod.def.check]?.(t, s._zod.def);
  const i = e._zod.bag;
  i.minimum !== void 0 && qi(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && qi(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && Gi(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && Gi(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && kh(t, i.multipleOf), i.format !== void 0 && (t.format ?? (t.format = i.format), i.format.includes("int") && (t.isInt = !0)), i.mime && xh(t, i.mime);
  for (const s of i.patterns ?? []) Sh(t, s);
  return t;
}
var dy = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
}, hy = /* @__PURE__ */ new Map([[oh, Ow], [qc, Pw]]), Eh = (e) => hy.get(e) ?? e, py = (e, t, r, n) => {
  const i = r;
  i.type = "string";
  const { minimum: s, maximum: a, format: o, patterns: c, contentEncoding: u, laxFormat: f } = Er(e);
  if (typeof s == "number" && (i.minLength = s), typeof a == "number" && (i.maxLength = a), o && (i.format = dy[o] ?? o, i.format === "" && delete i.format, (o === "time" || f) && delete i.format), u && (i.contentEncoding = u), c && c.size > 0) {
    const d = [...c].map(Eh);
    d.length === 1 ? i.pattern = d[0].source : d.length > 1 && (i.allOf = [...d.map((h) => ({
      ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
      pattern: h.source
    }))]);
  }
}, my = (e, t, r, n) => {
  const i = r, { minimum: s, maximum: a, multipleOf: o, exclusiveMaximum: c, exclusiveMinimum: u, isInt: f } = Er(e);
  i.type = f ? "integer" : "number";
  const d = typeof u == "number" && u >= (s ?? Number.NEGATIVE_INFINITY), h = typeof c == "number" && c <= (a ?? Number.POSITIVE_INFINITY), p = t.target === "draft-04" || t.target === "openapi-3.0";
  if (d ? p ? (i.minimum = u, i.exclusiveMinimum = !0) : i.exclusiveMinimum = u : typeof s == "number" && (i.minimum = s), h ? p ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof a == "number" && (i.maximum = a), o) {
    const m = /* @__PURE__ */ new Set();
    for (const y of o) Number.isFinite(y) && y !== 0 ? m.add(Math.abs(y)) : $n(e, t, i, n, `A multipleOf divisor of ${y} cannot be represented in JSON Schema`);
    const [g, ...v] = m;
    g !== void 0 && (i.multipleOf = g), v.length && (i.allOf = [...i.allOf ?? [], ...v.map((y) => ({ multipleOf: y }))]);
  }
}, vy = (e, t, r, n) => {
  r.type = "boolean";
}, gy = (e, t, r, n) => {
  r.not = {};
}, wy = (e, t, r, n) => {
}, by = (e, t, r, n) => {
  const i = e._zod.def, s = jl(i.entries);
  if (s.length === 0) {
    r.not = {};
    return;
  }
  s.every((a) => typeof a == "number") && (r.type = "number"), s.every((a) => typeof a == "string") && (r.type = "string"), r.enum = s;
}, _y = (e, t, r, n) => {
  const i = e._zod.def;
  if (i.values.length === 0) {
    r.not = {};
    return;
  }
  const s = [];
  for (const a of i.values) if (a === void 0) {
    if ($n(e, t, r, n, "Literal `undefined` cannot be represented in JSON Schema")) return;
  } else if (typeof a == "bigint") {
    if ($n(e, t, r, n, "BigInt literals cannot be represented in JSON Schema")) return;
    s.push(Number(a));
  } else s.push(a);
  if (s.length !== 0)
    if (s.length === 1) {
      const a = s[0];
      r.type = a === null ? "null" : typeof a, t.target === "draft-04" || t.target === "openapi-3.0" ? r.enum = [a] : r.const = a;
    } else
      s.every((a) => typeof a == "number") && (r.type = "number"), s.every((a) => typeof a == "string") && (r.type = "string"), s.every((a) => typeof a == "boolean") && (r.type = "boolean"), s.every((a) => a === null) && (r.type = "null"), r.enum = s;
}, yy = (e, t, r, n) => {
  $n(e, t, r, n, "Custom types cannot be represented in JSON Schema");
}, ky = (e, t, r, n) => {
  $n(e, t, r, n, "Transforms cannot be represented in JSON Schema");
}, Sy = (e, t, r, n) => {
  const i = r, s = e._zod.def, { minimum: a, maximum: o } = Er(e);
  typeof a == "number" && (i.minItems = a), typeof o == "number" && (i.maxItems = o), i.type = "array", i.items = Pt(s.element, t, {
    ...n,
    path: [...n.path, "items"]
  });
};
function fo(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? fo(t.out) : t.type === "catch" ? fo(t.innerType) : e._zod.optin;
}
var xy = (e, t, r, n) => {
  const i = r, s = e._zod.def, a = s.shape;
  if (Object.getOwnPropertySymbols(a).length && $n(e, t, i, n, "Symbol keys cannot be represented in JSON Schema")) return;
  i.type = "object", i.properties = {};
  for (const c in a) Un(i.properties, c, Pt(a[c], t, {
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
  o.length > 0 && (i.required = o), s.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : s.catchall ? s.catchall && (i.additionalProperties = Pt(s.catchall, t, {
    ...n,
    path: [...n.path, "additionalProperties"]
  })) : t.io === "output" && (i.additionalProperties = !1);
}, Ay = (e, t, r, n) => {
  const i = e._zod.def, s = i.inclusive === !1, a = i.options.map((o, c) => Pt(o, t, {
    ...n,
    path: [
      ...n.path,
      s ? "oneOf" : "anyOf",
      c
    ]
  }));
  s ? r.oneOf = a : r.anyOf = a;
}, Ey = (e, t, r, n) => {
  const i = e._zod.def, s = Pt(i.left, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      0
    ]
  }), a = Pt(i.right, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      1
    ]
  }), o = (u) => "allOf" in u && Object.keys(u).length === 1, c = [...o(s) ? s.allOf : [s], ...o(a) ? a.allOf : [a]];
  r.allOf = c, t.intersections.push(c);
};
function Gl(e, t, r) {
  if (t.$ref) {
    if (r.has(t)) return t;
    r.add(t);
    const m = e.get(t)?.def;
    if (!m) return t;
    const g = Gl(e, m, r);
    return g === m ? t : g;
  }
  for (const m of ["anyOf", "oneOf"]) {
    const g = t[m];
    if (!Array.isArray(g)) continue;
    const v = g.map((y) => Gl(e, y, r));
    v.some((y, S) => y !== g[S]) && (t = {
      ...t,
      [m]: v
    });
  }
  const n = Array.isArray(t.type) ? t.type : [t.type], i = !n.includes("string") && n.some((m) => m === "number" || m === "integer"), s = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!i && !s?.some((m) => typeof m == "number")) return t;
  const { minimum: a, maximum: o, exclusiveMinimum: c, exclusiveMaximum: u, multipleOf: f, format: d, id: h, ...p } = t;
  return p.enum ? p.enum = p.enum.map((m) => typeof m == "number" ? String(m) : m) : typeof p.const == "number" && (p.const = String(p.const)), i && (p.type = "string", s || (p.pattern = (n.includes("number") ? Wc : Fw).source)), p;
}
var Vl = /* @__PURE__ */ new WeakMap();
function Ty(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
  const r = /* @__PURE__ */ new Map();
  for (const n of Vl.get(e) ?? []) {
    const i = e.seen.get(n), s = (i?.def ?? i?.schema)?.propertyNames;
    if (!s || s === !0 || r.has(s)) continue;
    const a = Gl(t, s, /* @__PURE__ */ new Set());
    a !== s && r.set(s, a);
  }
  if (r.size)
    for (const n of e.seen.values()) for (const i of [n.schema, n.def]) {
      const s = i && r.get(i.propertyNames);
      s && (i.propertyNames = s);
    }
}
var Iy = (e, t, r, n) => {
  const i = r, s = e._zod.def;
  i.type = "object";
  const a = s.keyType, o = Er(a).patterns;
  if (s.mode === "loose" && o && o.size > 0) {
    const f = Pt(s.valueType, t, {
      ...n,
      path: [
        ...n.path,
        "patternProperties",
        "*"
      ]
    });
    i.patternProperties = {};
    for (const d of o) Un(i.patternProperties, Eh(d).source, f);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      i.propertyNames = Pt(s.keyType, t, {
        ...n,
        path: [...n.path, "propertyNames"]
      });
      let f = Vl.get(t);
      f || (f = [], Vl.set(t, f), t.deferred.push(() => Ty(t))), f.push(e);
    }
    i.additionalProperties = Pt(s.valueType, t, {
      ...n,
      path: [...n.path, "additionalProperties"]
    });
  }
  const c = a._zod.values, u = t.io === "input" && fo(s.valueType) !== void 0;
  if (c && !s.partial && !u) {
    const f = [...c].filter((d) => typeof d == "string" || typeof d == "number");
    f.length > 0 && (i.required = f.map(String));
  }
}, Oy = (e, t, r, n) => {
  const i = e._zod.def, s = Pt(i.innerType, t, n), a = t.seen.get(e);
  t.target === "openapi-3.0" ? (a.ref = i.innerType, r.nullable = !0) : r.anyOf = [s, { type: "null" }];
}, Py = (e, t, r, n) => {
  const i = e._zod.def;
  Pt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, Gc = /* @__PURE__ */ Symbol();
function Th(e, t, r, n, i) {
  let s = !1;
  const a = JSON.stringify(e, (o, c) => typeof c != "bigint" ? c : (s = !0, null));
  return s ? ($n(t, r, n, i, "BigInt defaults cannot be represented in JSON Schema"), Gc) : JSON.parse(a);
}
var My = (e, t, r, n) => {
  const i = e._zod.def;
  Pt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  const a = Th(i.defaultValue, e, t, r, n);
  a !== Gc && (r.default = a);
}, Ny = (e, t, r, n) => {
  const i = e._zod.def;
  Pt(i.innerType, t, n);
  const s = t.seen.get(e);
  if (s.ref = i.innerType, t.io !== "input") return;
  const a = Th(i.defaultValue, e, t, r, n);
  a !== Gc && (r._prefault = a);
}, zy = (e, t, r, n) => {
  const i = e._zod.def;
  Pt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  let a;
  try {
    a = i.catchValue(void 0);
  } catch {
    $n(e, t, r, n, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  r.default = a;
}, Cy = (e, t, r, n) => {
  const i = e._zod.def, s = i.in._zod.traits.has("$ZodTransform"), a = t.io === "input" ? s ? i.out : i.in : i.out;
  Pt(a, t, n);
  const o = t.seen.get(e);
  o.ref = a;
}, Dy = (e, t, r, n) => {
  const i = e._zod.def;
  Pt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType, r.readOnly = !0;
}, Ih = (e, t, r, n) => {
  const i = e._zod.def;
  Pt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, hf = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function Na(e, t, r) {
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
var Ly = (e, t) => {
  Jg.init(e, t), e.name = "ZodError";
  const r = Object.getPrototypeOf(e);
  hf.has(r) || (hf.add(r), Na(r, "format", (n) => (i) => Qg(n, i)), Na(r, "flatten", (n) => (i) => Xg(n, i)), Na(r, "addIssue", (n) => (i) => {
    n.issues.push(i), n.message = JSON.stringify(n.issues, Hl, 2);
  }), Na(r, "addIssues", (n) => (i) => {
    n.issues.push(...i), n.message = JSON.stringify(n.issues, Hl, 2);
  }), Object.defineProperty(r, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, mr = /* @__PURE__ */ W("ZodError", Ly, void 0, { Parent: Error }), Ry = /* @__PURE__ */ $c(mr), Fy = /* @__PURE__ */ jc(mr), $y = /* @__PURE__ */ Hc(mr), jy = /* @__PURE__ */ Bc(mr), Hy = /* @__PURE__ */ sw(mr), By = /* @__PURE__ */ aw(mr), Wy = /* @__PURE__ */ ow(mr), Uy = /* @__PURE__ */ lw(mr), Zy = /* @__PURE__ */ cw(mr), qy = /* @__PURE__ */ uw(mr), Gy = /* @__PURE__ */ fw(mr), Vy = /* @__PURE__ */ dw(mr);
function Ky() {
  Or.localeError || Qr(h_());
}
function Lo() {
  Or.memoizer || Qr({ memoizer: u_() });
}
var bt = /* @__PURE__ */ W("ZodType", (e, t) => (Ky(), wt.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    const t = this.def;
    return this.clone(rr(t, { checks: [...t.checks ?? [], ...e.map((r) => typeof r == "function" ? { _zod: {
      check: r,
      def: { check: "custom" },
      onattach: []
    } } : r)] }), { parent: !0 });
  },
  with(...e) {
    return this.check(...e);
  },
  clone(e, t) {
    return Zn(this, e, t);
  },
  brand() {
    return this;
  },
  register(e, t) {
    return e.add(this, t), this;
  },
  refine(e, t) {
    return this.check(qk(e, t));
  },
  superRefine(e, t) {
    return this.check(Gk(e, t));
  },
  overwrite(e) {
    return this.check(/* @__PURE__ */ Qi(e));
  },
  optional() {
    return vf(this);
  },
  exactOptional() {
    return zk(this);
  },
  nullable() {
    return gf(this);
  },
  nullish() {
    return vf(gf(this));
  },
  nonoptional(e) {
    return $k(this, e);
  },
  array() {
    return ur(this);
  },
  or(e) {
    return Tk([this, e]);
  },
  and(e) {
    return Ok(this, e);
  },
  transform(e) {
    return wf(this, Nk(e));
  },
  default(e) {
    return Lk(this, e);
  },
  prefault(e) {
    return Fk(this, e);
  },
  catch(e) {
    return Hk(this, e);
  },
  pipe(e) {
    return wf(this, e);
  },
  readonly() {
    return Uk(this);
  },
  describe(e) {
    const t = this.clone();
    return Cs.add(t, { description: e }), t;
  },
  meta(...e) {
    if (e.length === 0) return Cs.get(this);
    const t = this.clone();
    return Cs.add(t, e[0]), t;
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
    return Kd(this, "~standard", {
      ...nh(this),
      jsonSchema: {
        input: uo(this, "input"),
        output: uo(this, "output")
      }
    });
  },
  set "~standard"(e) {
    Fn(this, "~standard", e);
  },
  parse: function e(t, r) {
    return Ry(this, t, r, { callee: e });
  },
  parseAsync: async function e(t, r) {
    return await Fy(this, t, r, { callee: e });
  },
  safeParse(e, t) {
    return $y(this, e, t);
  },
  async safeParseAsync(e, t) {
    return jy(this, e, t);
  },
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(e) {
    Fn(this, "spa", e);
  },
  validate(e, t) {
    return rw(this, e, t);
  },
  validateAsync(e, t) {
    return iw(this, e, t);
  },
  encode: function e(t, r) {
    return Hy(this, t, r, { callee: e });
  },
  decode: function e(t, r) {
    return By(this, t, r, { callee: e });
  },
  encodeAsync: async function e(t, r) {
    return await Wy(this, t, r, { callee: e });
  },
  decodeAsync: async function e(t, r) {
    return await Uy(this, t, r, { callee: e });
  },
  safeEncode(e, t) {
    return Zy(this, e, t);
  },
  safeDecode(e, t) {
    return qy(this, e, t);
  },
  async safeEncodeAsync(e, t) {
    return Gy(this, e, t);
  },
  async safeDecodeAsync(e, t) {
    return Vy(this, e, t);
  },
  toJSONSchema(e) {
    return uy(this, {})(e);
  },
  get description() {
    return Cs.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
}), Oh = /* @__PURE__ */ W("_ZodString", (e, t) => {
  Zc.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => py(e, r, n, i);
}, /* @__PURE__ */ Jd({
  format: (e) => Er(e).format ?? null,
  minLength: (e) => Er(e).minimum ?? null,
  maxLength: (e) => Er(e).maximum ?? null
}, {
  regex(...e) {
    return this.check(/* @__PURE__ */ V_(...e));
  },
  includes(...e) {
    return this.check(/* @__PURE__ */ Y_(...e));
  },
  startsWith(...e) {
    return this.check(/* @__PURE__ */ X_(...e));
  },
  endsWith(...e) {
    return this.check(/* @__PURE__ */ Q_(...e));
  },
  min(...e) {
    return this.check(/* @__PURE__ */ co(...e));
  },
  max(...e) {
    return this.check(/* @__PURE__ */ mh(...e));
  },
  length(...e) {
    return this.check(/* @__PURE__ */ vh(...e));
  },
  nonempty(...e) {
    return this.check(/* @__PURE__ */ co(1, ...e));
  },
  lowercase(e) {
    return this.check(/* @__PURE__ */ K_(e));
  },
  uppercase(e) {
    return this.check(/* @__PURE__ */ J_(e));
  },
  trim() {
    return this.check(/* @__PURE__ */ ty());
  },
  normalize(...e) {
    return this.check(/* @__PURE__ */ ey(...e));
  },
  toLowerCase() {
    return this.check(/* @__PURE__ */ ry());
  },
  toUpperCase() {
    return this.check(/* @__PURE__ */ ny());
  },
  slugify() {
    return this.check(/* @__PURE__ */ iy());
  }
})), Jy = /* @__PURE__ */ W("ZodString", (e, t) => {
  Zc.init(e, t), Oh.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ g_(tk, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ S_(nk, e));
  },
  jwt(e) {
    return this.check(/* @__PURE__ */ F_(wk, e));
  },
  emoji(e) {
    return this.check(/* @__PURE__ */ x_(ik, e));
  },
  guid(e) {
    return this.check(/* @__PURE__ */ w_(rk, e));
  },
  uuid(e) {
    return this.check(/* @__PURE__ */ b_(za, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ __(za, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ y_(za, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ k_(za, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ A_(sk, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ E_(ak, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ T_(ok, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ I_(lk, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ D_(mk, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ L_(vk, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ O_(ck, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ P_(uk, e));
  },
  ipv4(e) {
    return this.check(/* @__PURE__ */ M_(fk, e));
  },
  ipv6(e) {
    return this.check(/* @__PURE__ */ N_(dk, e));
  },
  cidrv4(e) {
    return this.check(/* @__PURE__ */ z_(hk, e));
  },
  cidrv6(e) {
    return this.check(/* @__PURE__ */ C_(pk, e));
  },
  e164(e) {
    return this.check(/* @__PURE__ */ R_(gk, e));
  },
  datetime(e) {
    return this.check(/* @__PURE__ */ $_(Yy, e));
  },
  date(e) {
    return this.check(/* @__PURE__ */ j_(Xy, e));
  },
  time(e) {
    return this.check(/* @__PURE__ */ H_(Qy, e));
  },
  duration(e) {
    return this.check(/* @__PURE__ */ B_(ek, e));
  }
});
function Re(e) {
  return /* @__PURE__ */ v_(Jy, e);
}
var _t = /* @__PURE__ */ W("ZodStringFormat", (e, t) => {
  ht.init(e, t), Oh.init(e, t);
}), Yy = /* @__PURE__ */ W("ZodISODateTime", (e, t) => {
  bb.init(e, t), _t.init(e, t);
}), Xy = /* @__PURE__ */ W("ZodISODate", (e, t) => {
  _b.init(e, t), _t.init(e, t);
}), Qy = /* @__PURE__ */ W("ZodISOTime", (e, t) => {
  yb.init(e, t), _t.init(e, t);
}), ek = /* @__PURE__ */ W("ZodISODuration", (e, t) => {
  kb.init(e, t), _t.init(e, t);
}), tk = /* @__PURE__ */ W("ZodEmail", (e, t) => {
  sb.init(e, t), _t.init(e, t);
}), rk = /* @__PURE__ */ W("ZodGUID", (e, t) => {
  nb.init(e, t), _t.init(e, t);
}), za = /* @__PURE__ */ W("ZodUUID", (e, t) => {
  ib.init(e, t), _t.init(e, t);
}), nk = /* @__PURE__ */ W("ZodURL", (e, t) => {
  fb.init(e, t), _t.init(e, t);
}), ik = /* @__PURE__ */ W("ZodEmoji", (e, t) => {
  db.init(e, t), _t.init(e, t);
}), sk = /* @__PURE__ */ W("ZodNanoID", (e, t) => {
  hb.init(e, t), _t.init(e, t);
}), ak = /* @__PURE__ */ W("ZodCUID", (e, t) => {
  pb.init(e, t), _t.init(e, t);
}), ok = /* @__PURE__ */ W("ZodCUID2", (e, t) => {
  mb.init(e, t), _t.init(e, t);
}), lk = /* @__PURE__ */ W("ZodULID", (e, t) => {
  vb.init(e, t), _t.init(e, t);
}), ck = /* @__PURE__ */ W("ZodXID", (e, t) => {
  gb.init(e, t), _t.init(e, t);
}), uk = /* @__PURE__ */ W("ZodKSUID", (e, t) => {
  wb.init(e, t), _t.init(e, t);
}), fk = /* @__PURE__ */ W("ZodIPv4", (e, t) => {
  Sb.init(e, t), _t.init(e, t);
}), dk = /* @__PURE__ */ W("ZodIPv6", (e, t) => {
  Ab.init(e, t), _t.init(e, t);
}), hk = /* @__PURE__ */ W("ZodCIDRv4", (e, t) => {
  Eb.init(e, t), _t.init(e, t);
}), pk = /* @__PURE__ */ W("ZodCIDRv6", (e, t) => {
  Ib.init(e, t), _t.init(e, t);
}), mk = /* @__PURE__ */ W("ZodBase64", (e, t) => {
  Ob.init(e, t), _t.init(e, t);
}), vk = /* @__PURE__ */ W("ZodBase64URL", (e, t) => {
  Mb.init(e, t), _t.init(e, t);
}), gk = /* @__PURE__ */ W("ZodE164", (e, t) => {
  Nb.init(e, t), _t.init(e, t);
}), wk = /* @__PURE__ */ W("ZodJWT", (e, t) => {
  Cb.init(e, t), _t.init(e, t);
}), Ph = /* @__PURE__ */ W("ZodNumber", (e, t) => {
  lh.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => my(e, r, n, i), e.isFinite = !0;
}, /* @__PURE__ */ Jd({
  minValue: (e) => {
    const { minimum: t, exclusiveMinimum: r } = Er(e);
    return Math.max(t ?? Number.NEGATIVE_INFINITY, r ?? Number.NEGATIVE_INFINITY);
  },
  maxValue: (e) => {
    const { maximum: t, exclusiveMaximum: r } = Er(e);
    return Math.min(t ?? Number.POSITIVE_INFINITY, r ?? Number.POSITIVE_INFINITY);
  },
  isInt: (e) => {
    const { isInt: t, multipleOf: r } = Er(e);
    return !!t || !!r?.some(Number.isSafeInteger);
  },
  format: (e) => Er(e).format ?? null
}, {
  gt(e, t) {
    return this.check(/* @__PURE__ */ nf(e, t));
  },
  gte(e, t) {
    return this.check(/* @__PURE__ */ hl(e, t));
  },
  min(e, t) {
    return this.check(/* @__PURE__ */ hl(e, t));
  },
  lt(e, t) {
    return this.check(/* @__PURE__ */ rf(e, t));
  },
  lte(e, t) {
    return this.check(/* @__PURE__ */ dl(e, t));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ dl(e, t));
  },
  int(e) {
    return this.check(pf(e));
  },
  safe(e) {
    return this.check(pf(e));
  },
  positive(e) {
    return this.check(/* @__PURE__ */ nf(0, e));
  },
  nonnegative(e) {
    return this.check(/* @__PURE__ */ hl(0, e));
  },
  negative(e) {
    return this.check(/* @__PURE__ */ rf(0, e));
  },
  nonpositive(e) {
    return this.check(/* @__PURE__ */ dl(0, e));
  },
  multipleOf(e, t) {
    return this.check(/* @__PURE__ */ sf(e, t));
  },
  step(e, t) {
    return this.check(/* @__PURE__ */ sf(e, t));
  },
  finite() {
    return this;
  }
}));
function An(e) {
  return /* @__PURE__ */ W_(Ph, e);
}
var bk = /* @__PURE__ */ W("ZodNumberFormat", (e, t) => {
  Db.init(e, t), Ph.init(e, t);
});
function pf(e) {
  return /* @__PURE__ */ U_(bk, e);
}
var _k = /* @__PURE__ */ W("ZodBoolean", (e, t) => {
  Lb.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => vy(e, r, n, i);
});
function jr(e) {
  return /* @__PURE__ */ Z_(_k, e);
}
var yk = /* @__PURE__ */ W("ZodUnknown", (e, t) => {
  Rb.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => wy(e, r, n, i);
});
function ho() {
  return /* @__PURE__ */ q_(yk);
}
var kk = /* @__PURE__ */ W("ZodNever", (e, t) => {
  Fb.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => gy(e, r, n, i);
});
function Sk(e) {
  return /* @__PURE__ */ G_(kk, e);
}
var xk = /* @__PURE__ */ W("ZodArray", (e, t) => {
  Lo(), Hb.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Sy(e, r, n, i), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ co(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ co(1, e));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ mh(e, t));
  },
  length(e, t) {
    return this.check(/* @__PURE__ */ vh(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function ur(e, t) {
  return /* @__PURE__ */ sy(xk, e, t);
}
var Ak = /* @__PURE__ */ W("ZodObject", (e, t) => {
  Lo(), Ub.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => xy(e, r, n, i), Bg(e, "shape", (r) => r._zod.def.shape, !1);
}, {
  keyof() {
    return po(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(rr(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(rr(this._zod.def, { catchall: ho() }));
  },
  loose() {
    return this.clone(rr(this._zod.def, { catchall: ho() }));
  },
  strict() {
    return this.clone(rr(this._zod.def, { catchall: Sk() }));
  },
  strip() {
    return this.clone(rr(this._zod.def, { catchall: void 0 }));
  },
  extend(e) {
    return Mg(this, e);
  },
  safeExtend(e) {
    return Ng(this, e);
  },
  merge(e) {
    return zg(this, e);
  },
  pick(e) {
    return Og(this, e);
  },
  omit(e) {
    return Pg(this, e);
  },
  partial(...e) {
    return Fu(Mh, this, e[0]);
  },
  exactPartial(...e) {
    return Fu(Nh, this, e[0], "exactPartial");
  },
  required(...e) {
    return Cg(zh, this, e[0]);
  }
});
function zt(e, t) {
  const r = {
    type: "object",
    shape: e ?? {},
    ...be(t)
  };
  return new Ak(r);
}
var Ek = /* @__PURE__ */ W("ZodUnion", (e, t) => {
  Zb.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ay(e, r, n, i), e.options = t.options;
});
function Tk(e, t) {
  return new Ek({
    type: "union",
    options: e,
    ...be(t)
  });
}
var Ik = /* @__PURE__ */ W("ZodIntersection", (e, t) => {
  qb.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ey(e, r, n, i);
});
function Ok(e, t) {
  return new Ik({
    type: "intersection",
    left: e,
    right: t
  });
}
var mf = /* @__PURE__ */ W("ZodRecord", (e, t) => {
  Lo(), Gb.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Iy(e, r, n, i), e.keyType = t.keyType, e.valueType = t.valueType;
});
function Ro(e, t, r) {
  return !t || !t._zod ? new mf({
    type: "record",
    keyType: Re(),
    valueType: e,
    ...be(t)
  }) : new mf({
    type: "record",
    keyType: e,
    valueType: t,
    ...be(r)
  });
}
var Kl = /* @__PURE__ */ W("ZodEnum", (e, t) => {
  Vb.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (n, i, s) => by(e, n, i, s), e.enum = t.entries, e.options = [...e._zod.values];
  const r = new Set(Object.keys(t.entries));
  e.extract = (n, i) => {
    const s = {};
    for (const a of n) if (r.has(a)) s[a] = t.entries[a];
    else throw new Error(`Key ${a} not found in enum`);
    return new Kl({
      ...t,
      checks: [],
      ...be(i),
      entries: s
    });
  }, e.exclude = (n, i) => {
    const s = { ...t.entries };
    for (const a of n) if (r.has(a)) delete s[a];
    else throw new Error(`Key ${a} not found in enum`);
    return new Kl({
      ...t,
      checks: [],
      ...be(i),
      entries: s
    });
  };
});
function po(e, t) {
  const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
  return new Kl({
    type: "enum",
    entries: r,
    ...be(t)
  });
}
var Pk = /* @__PURE__ */ W("ZodLiteral", (e, t) => {
  Kb.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => _y(e, r, n, i), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
    if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
    return t.values[0];
  } });
});
function Jl(e, t) {
  return new Pk({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...be(t)
  });
}
var Mk = /* @__PURE__ */ W("ZodTransform", (e, t) => {
  Lo(), Jb.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => ky(e, r, n, i), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new Yd(e.constructor.name);
    r.addIssue = (s) => {
      if (typeof s == "string") r.issues.push(na(s, r.value, t));
      else {
        const a = s;
        a.fatal && (a.continue = !1), a.code ?? (a.code = "custom"), "input" in a || (a.input = r.value), a.inst ?? (a.inst = e), r.issues.push(na(a));
      }
    };
    const i = t.transform(r.value, r);
    return i instanceof Promise ? i.then((s) => (r.value = s, r)) : (r.value = i, r);
  };
});
function Nk(e) {
  return new Mk({
    type: "transform",
    transform: e
  });
}
var Mh = /* @__PURE__ */ W("ZodOptional", (e, t) => {
  fh.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ih(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function vf(e) {
  return new Mh({
    type: "optional",
    innerType: e
  });
}
var Nh = /* @__PURE__ */ W("ZodExactOptional", (e, t) => {
  Yb.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ih(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function zk(e) {
  return new Nh({
    type: "optional",
    innerType: e
  });
}
var Ck = /* @__PURE__ */ W("ZodNullable", (e, t) => {
  Xb.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Oy(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function gf(e) {
  return new Ck({
    type: "nullable",
    innerType: e
  });
}
var Dk = /* @__PURE__ */ W("ZodDefault", (e, t) => {
  Qb.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => My(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Lk(e, t) {
  return new Dk({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Zd(t);
    }
  });
}
var Rk = /* @__PURE__ */ W("ZodPrefault", (e, t) => {
  e_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ny(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Fk(e, t) {
  return new Rk({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Zd(t);
    }
  });
}
var zh = /* @__PURE__ */ W("ZodNonOptional", (e, t) => {
  t_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Py(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function $k(e, t) {
  return new zh({
    type: "nonoptional",
    innerType: e,
    ...be(t)
  });
}
var jk = /* @__PURE__ */ W("ZodCatch", (e, t) => {
  r_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => zy(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function Hk(e, t) {
  return new jk({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : Ug(t)
  });
}
var Bk = /* @__PURE__ */ W("ZodPipe", (e, t) => {
  n_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Cy(e, r, n, i), e.in = t.in, e.out = t.out;
});
function wf(e, t) {
  return new Bk({
    type: "pipe",
    in: e,
    out: t
  });
}
var Wk = /* @__PURE__ */ W("ZodReadonly", (e, t) => {
  i_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Dy(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Uk(e) {
  return new Wk({
    type: "readonly",
    innerType: e
  });
}
var Zk = /* @__PURE__ */ W("ZodCustom", (e, t) => {
  s_.init(e, t), bt.init(e, t), e._zod.processJSONSchema = (r, n, i) => yy(e, r, n, i);
});
function qk(e, t = {}) {
  return /* @__PURE__ */ ay(Zk, e, t);
}
function Gk(e, t) {
  return /* @__PURE__ */ oy(e, t);
}
var Vk = [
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
], Kk = [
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
], Jk = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
], Yk = [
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
function Yl(e) {
  return Kk.find((t) => t.id === e) || null;
}
function Ch(e) {
  if (!e || e.length > 1024 || e.startsWith("/") || e.endsWith("/") || /[\u0000-\u001f\u007f\\]/.test(e) || /^[A-Za-z]:/.test(e)) return !1;
  for (const t of e.split("/"))
    if (!t || t === "." || t === ".." || new TextEncoder().encode(t).length > 255) return !1;
  return !0;
}
var cn = Re().refine((e) => Ch(e), { message: "Path must be a safe relative package path." }).refine((e) => e.startsWith("app/"), { message: "Application paths must be under app/." }), Dh = zt({
  html: cn.optional(),
  module: cn.optional(),
  worker: cn.optional(),
  variant: Ro(Re().min(1).max(64), zt({
    html: cn.optional(),
    module: cn.optional()
  })).optional()
}).refine((e) => !!(e.html || e.module || e.worker || e.variant && Object.keys(e.variant).length), { message: "Entry must define html, module, worker or at least one variant." }), Xk = zt({
  format: Jl("hmng"),
  formatVersion: An().int().min(1),
  id: Re().regex(/^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/, "Invalid application id.").min(3).max(128),
  name: Re().min(1).max(60),
  version: Re().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, "Invalid semantic version."),
  description: Re().max(200).optional(),
  author: Re().max(80).optional(),
  license: Re().max(40).optional(),
  homepage: Re().url().optional(),
  icon: cn.optional(),
  category: po(Jk).optional(),
  createdAt: Re().optional(),
  entry: Dh,
  runtimes: ur(Re().min(1).max(48)).min(1),
  requiredRuntimes: ur(Re().min(1).max(48)).optional(),
  window: zt({
    width: An().int().min(160).max(8192).optional(),
    height: An().int().min(160).max(8192).optional(),
    minWidth: An().int().min(120).max(8192).optional(),
    minHeight: An().int().min(120).max(8192).optional(),
    resizable: jr().optional()
  }).optional(),
  permissions: ur(po(Vk)).default([]),
  network: zt({ allowedHosts: ur(Re().min(1).max(253)).max(64).optional() }).optional(),
  capabilities: zt({ wasm: zt({
    gc: jr().optional(),
    simd: jr().optional(),
    threads: jr().optional(),
    exceptions: jr().optional(),
    componentModel: jr().optional()
  }).optional() }).optional(),
  compatibility: zt({ minRuntime: Re().optional() }).optional(),
  imports: Ro(Re().min(1).max(120), Re().min(1).max(120)).optional(),
  dependencies: ur(zt({
    name: Re().min(1).max(120),
    version: Re().max(60).optional(),
    shared: jr().optional(),
    bundled: jr().optional()
  })).optional(),
  source: zt({
    languages: ur(Re()).optional(),
    adapters: ur(Re()).optional()
  }).optional(),
  build: zt({
    compiler: Re().optional(),
    compilerVersion: Re().optional(),
    builtAt: Re().optional()
  }).optional(),
  signature: zt({ path: cn.or(Jl("META-INF/signature.json")).optional() }).optional(),
  update: zt({
    feed: Re().optional(),
    channel: Re().optional()
  }).optional()
}).catchall(ho()), Qk = zt({
  id: Re().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/, "Invalid module id."),
  type: po(Yk),
  path: cn,
  language: Re().max(40).optional(),
  entry: jr().optional(),
  dependencies: ur(Re().min(1).max(120)).optional(),
  features: Ro(Re(), jr()).optional(),
  integrity: Re().regex(/^sha256-[0-9a-f]{64}$/).optional()
}).catchall(ho()), e0 = zt({
  path: cn,
  mediaType: Re().min(1).max(120),
  size: An().int().min(0).optional()
}), t0 = zt({
  format: An().int().min(1),
  entry: Dh,
  modules: ur(Qk).default([]),
  assets: ur(e0).default([]),
  packages: ur(Re().min(1)).default([])
}), r0 = zt({
  algorithm: Jl("sha256"),
  files: Ro(Re(), zt({
    size: An().int().min(0),
    sha256: Re().regex(/^[0-9a-f]{64}$/)
  }))
});
function n0(e) {
  const t = Xk.safeParse(e);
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
function i0(e) {
  const t = e.toLowerCase();
  if (/^(text\/|application\/(json|xml|javascript|x-javascript))/.test(t)) return !0;
  if (t.includes("/")) return t === "image/svg+xml";
  const r = Fo(t);
  return /^(text\/|application\/(json|xml|javascript))/.test(r) || r === "image/svg+xml";
}
var s0 = new TextEncoder(), a0 = new TextDecoder("utf-8", { fatal: !1 });
function bf(e) {
  return s0.encode(e);
}
function Ar(e) {
  return a0.decode(e);
}
function o0(e) {
  let t = "";
  for (let r = 0; r < e.length; r++) t += e[r].toString(16).padStart(2, "0");
  return t;
}
function ia(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode.apply(null, Array.from(e.subarray(n, n + 32768)));
  return btoa(t);
}
function mo(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++) r[n] = t.charCodeAt(n);
  return r;
}
var J2 = (() => {
  const e = /* @__PURE__ */ new Uint32Array(256);
  for (let t = 0; t < 256; t++) {
    let r = t;
    for (let n = 0; n < 8; n++) r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
    e[t] = r >>> 0;
  }
  return e;
})();
async function _f(e) {
  const t = globalThis.crypto?.subtle;
  if (!t) throw new te("HMNG_INTEGRITY", "SHA-256 is not available in this environment.");
  const r = new Uint8Array(e.byteLength);
  r.set(e);
  const n = await t.digest("SHA-256", r.buffer);
  return o0(new Uint8Array(n));
}
function l0(e, t = "path") {
  if (!Ch(e)) throw new te("HMNG_UNSAFE_PATH", `Unsafe ${t}: "${e}".`);
}
function yf(e) {
  const t = [];
  for (const r of e.replace(/\\/g, "/").split("/"))
    if (!(!r || r === "."))
      if (r === "..") {
        if (!t.length) return "";
        t.pop();
      } else t.push(r);
  return t.join("/");
}
function Lh(e, t) {
  if (t.startsWith("/")) return yf("app/" + t.replace(/^\/+/, ""));
  const r = e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "";
  return yf(r ? `${r}/${t}` : t);
}
function kf(e) {
  return String(e).replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
function c0(e, t) {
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
var nr = Uint8Array, Ri = Uint16Array, u0 = Int32Array, Rh = new nr([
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
]), Fh = new nr([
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
]), f0 = new nr([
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
]), $h = function(e, t) {
  for (var r = new Ri(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
  for (var i = new u0(r[30]), n = 1; n < 30; ++n) for (var s = r[n]; s < r[n + 1]; ++s) i[s] = s - r[n] << 5 | n;
  return {
    b: r,
    r: i
  };
}, jh = $h(Rh, 2), Hh = jh.b, d0 = jh.r;
Hh[28] = 258, d0[258] = 28;
var Bh = $h(Fh, 0), h0 = Bh.b, Y2 = Bh.r, Xl = new Ri(32768);
for (var ut = 0; ut < 32768; ++ut) {
  var _n = (ut & 43690) >> 1 | (ut & 21845) << 1;
  _n = (_n & 52428) >> 2 | (_n & 13107) << 2, _n = (_n & 61680) >> 4 | (_n & 3855) << 4, Xl[ut] = ((_n & 65280) >> 8 | (_n & 255) << 8) >> 1;
}
var Us = (function(e, t, r) {
  for (var n = e.length, i = 0, s = new Ri(t); i < n; ++i) e[i] && ++s[e[i] - 1];
  var a = new Ri(t);
  for (i = 1; i < t; ++i) a[i] = a[i - 1] + s[i - 1] << 1;
  var o;
  if (r) {
    o = new Ri(1 << t);
    var c = 15 - t;
    for (i = 0; i < n; ++i) if (e[i])
      for (var u = i << 4 | e[i], f = t - e[i], d = a[e[i] - 1]++ << f, h = d | (1 << f) - 1; d <= h; ++d) o[Xl[d] >> c] = u;
  } else
    for (o = new Ri(n), i = 0; i < n; ++i) e[i] && (o[i] = Xl[a[e[i] - 1]++] >> 15 - e[i]);
  return o;
}), ua = new nr(288);
for (var ut = 0; ut < 144; ++ut) ua[ut] = 8;
for (var ut = 144; ut < 256; ++ut) ua[ut] = 9;
for (var ut = 256; ut < 280; ++ut) ua[ut] = 7;
for (var ut = 280; ut < 288; ++ut) ua[ut] = 8;
var Wh = new nr(32);
for (var ut = 0; ut < 32; ++ut) Wh[ut] = 5;
var p0 = /* @__PURE__ */ Us(ua, 9, 1), m0 = /* @__PURE__ */ Us(Wh, 5, 1), pl = function(e) {
  for (var t = e[0], r = 1; r < e.length; ++r) e[r] > t && (t = e[r]);
  return t;
}, yr = function(e, t, r) {
  var n = t / 8 | 0;
  return (e[n] | e[n + 1] << 8) >> (t & 7) & r;
}, ml = function(e, t) {
  var r = t / 8 | 0;
  return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (t & 7);
}, v0 = function(e) {
  return (e + 7) / 8 | 0;
}, Vc = function(e, t, r) {
  return (t == null || t < 0) && (t = 0), (r == null || r > e.length) && (r = e.length), new nr(e.subarray(t, r));
}, g0 = [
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
], er = function(e, t, r) {
  var n = new Error(t || g0[e]);
  if (n.code = e, Error.captureStackTrace && Error.captureStackTrace(n, er), !r) throw n;
  return n;
}, w0 = function(e, t, r, n) {
  var i = e.length, s = n ? n.length : 0, a = i * 8, o = !r, c = t.i, u = o || c != 2, f = t.f || 0, d = t.p || 0, h = t.b || 0, p = t.l, m = t.d, g = t.m, v = t.n;
  if (!i || f && !p) return o ? new nr(0) : r.subarray(0, t.b || 0);
  o && (r = new nr(i * 3));
  var y = function(Ze) {
    var He = r.length;
    if (Ze > He) {
      var it = new nr(Math.max(He * 2, Ze));
      it.set(r), r = it;
    }
  };
  do {
    if (!p) {
      f = yr(e, d, 1);
      var S = yr(e, d + 1, 3);
      if (d += 3, S)
        if (S == 1) p = p0, m = m0, g = 9, v = 5;
        else if (S == 2) {
          var O = yr(e, d, 31) + 257, I = yr(e, d + 10, 15) + 4, j = O + yr(e, d + 5, 31) + 1;
          d += 14;
          for (var R = new nr(j), H = new nr(19), q = 0; q < I; ++q) H[f0[q]] = yr(e, d + q * 3, 7);
          d += I * 3;
          for (var de = pl(H), re = (1 << de) - 1, L = Us(H, de, 1), q = 0; q < j; ) {
            var ie = L[yr(e, d, re)];
            d += ie & 15;
            var _ = ie >> 4;
            if (_ < 16) R[q++] = _;
            else {
              var se = 0, he = 0;
              for (_ == 16 ? (he = 3 + yr(e, d, 3), d += 2, se = R[q - 1]) : _ == 17 ? (he = 3 + yr(e, d, 7), d += 3) : _ == 18 && (he = 11 + yr(e, d, 127), d += 7); he--; ) R[q++] = se;
            }
          }
          var Te = R.subarray(0, O), G = R.subarray(O);
          g = pl(Te), v = pl(G), p = Us(Te, g, 1), m = Us(G, v, 1);
        } else er(1);
      else {
        var _ = v0(d) + 4, E = e[_ - 4] | e[_ - 3] << 8, x = _ + E;
        if (x > i) {
          c && er(0);
          break;
        }
        u && y(h + E), r.set(e.subarray(_, Math.min(x, _ + r.length - h)), h), t.b = h += E, t.p = d = x * 8, t.f = f;
        continue;
      }
      if (d > a) {
        c && er(0);
        break;
      }
    }
    u && y(h + 131072);
    for (var Y = (1 << g) - 1, _e = (1 << v) - 1, Ae = d; ; Ae = d) {
      var se = p[ml(e, d) & Y], ke = se >> 4;
      if (d += se & 15, d > a) {
        c && er(0);
        break;
      }
      if (se || er(2), ke < 256) r[h++] = ke;
      else if (ke == 256) {
        Ae = d, p = null;
        break;
      } else {
        var Ne = ke - 254;
        if (ke > 264) {
          var q = ke - 257, ce = Rh[q];
          Ne = yr(e, d, (1 << ce) - 1) + Hh[q], d += ce;
        }
        var Se = m[ml(e, d) & _e], Pe = Se >> 4;
        Se || er(3), d += Se & 15;
        var G = h0[Pe];
        if (Pe > 3) {
          var ce = Fh[Pe];
          G += ml(e, d) & (1 << ce) - 1, d += ce;
        }
        if (d > a) {
          c && er(0);
          break;
        }
        u && y(h + 131072);
        var Ue = h + Ne;
        if (h < G) {
          var ue = s - G, Ee = Math.min(G, Ue);
          for (ue + h < 0 && er(3); h < Ee; ++h) r[h] = n[ue + h];
        }
        for (; h < Ue; ++h) r[h] = r[h - G];
      }
    }
    t.l = p, t.p = Ae, t.b = h, t.f = f, p && (f = 1, t.m = g, t.d = m, t.n = v);
  } while (!f && (u || h < r.length));
  return h != r.length && o ? Vc(r, 0, h) : r.subarray(0, h);
}, b0 = /* @__PURE__ */ new nr(0), Ur = function(e, t) {
  return e[t] | e[t + 1] << 8;
}, dr = function(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, Zs = function(e, t) {
  return dr(e, t) + dr(e, t + 4) * 4294967296;
};
function _0(e, t) {
  return w0(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var Ql = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), y0 = 0;
try {
  Ql.decode(b0, { stream: !0 }), y0 = 1;
} catch {
}
var k0 = function(e) {
  for (var t = "", r = 0; ; ) {
    var n = e[r++], i = (n > 127) + (n > 223) + (n > 239);
    if (r + i > e.length) return {
      s: t,
      r: Vc(e, r - 1)
    };
    i ? i == 3 ? (n = ((n & 15) << 18 | (e[r++] & 63) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) - 65536, t += String.fromCharCode(55296 | n >> 10, 56320 | n & 1023)) : i & 1 ? t += String.fromCharCode((n & 31) << 6 | e[r++] & 63) : t += String.fromCharCode((n & 15) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) : t += String.fromCharCode(n);
  }
};
function Sf(e, t) {
  if (t) {
    for (var r = "", n = 0; n < e.length; n += 16384) r += String.fromCharCode.apply(null, e.subarray(n, n + 16384));
    return r;
  } else {
    if (Ql) return Ql.decode(e);
    var i = k0(e), s = i.s, r = i.r;
    return r.length && er(8), s;
  }
}
var S0 = function(e, t) {
  return t + 30 + Ur(e, t + 26) + Ur(e, t + 28);
}, x0 = function(e, t, r) {
  return t ? Sf(e) : r ? r(e) : Sf(e, !0);
}, A0 = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
}, E0 = function(e, t, r) {
  var n = Ur(e, t + 28), i = Ur(e, t + 30), s = x0(e.subarray(t + 46, t + 46 + n), Ur(e, t + 8) & 2048, r), a = t + 46 + n, o = T0(e, a, i, dr(e, t + 20), dr(e, t + 24), dr(e, t + 42)), c = o[0], u = o[1], f = o[2];
  return [
    Ur(e, t + 10),
    A0(dr(e, t + 12)),
    c,
    u,
    s,
    a + i + Ur(e, t + 32),
    dr(e, t + 38),
    f
  ];
}, T0 = function(e, t, r, n, i, s) {
  var a = n == 4294967295, o = i == 4294967295, c = s == 4294967295, u = t + r;
  if (a + o + c) {
    for (; t + 4 < u; t += 4 + Ur(e, t + 2)) if (Ur(e, t) == 1) return [
      a ? Zs(e, t + 4 + 8 * o) : n,
      o ? Zs(e, t + 4) : i,
      c ? Zs(e, t + 4 + 8 * (o + a)) : s,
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
function I0(e, t) {
  for (var r = /* @__PURE__ */ Object.create(null), n = e.length, i = n - 22; dr(e, i) != 101010256; --i) (i < 0 || n - i > 65558) && er(13);
  var s = Ur(e, i + 8), a = dr(e, i + 16);
  if (dr(e, i - 20) == 117853008) {
    var o = Zs(e, i - 12);
    dr(e, o) == 101075792 && (s = dr(e, o + 32), a = Zs(e, o + 48));
  }
  if (!s) return r;
  for (var c = t && t.filter, u = t && t.filenameDecoder, f = 0; f < s; ++f) {
    var d = E0(e, a, u), h = d[0], p = d[1], m = d[2], g = d[3], v = d[4], y = d[5], S = d[6], _ = S0(e, d[7]);
    a = y, (a > n || _ + m > n || h == 8 && g > m * 1032) && er(13), (!c || c({
      name: v,
      compression: h,
      mtime: p,
      attrs: S,
      size: m,
      originalSize: g
    })) && (h ? h == 8 ? r[v] = _0(e.subarray(_, _ + m), { out: new nr(g) }) : er(14, "unknown compression type " + h) : r[v] = Vc(e, _, _ + m));
  }
  return r;
}
var Kc = {
  maxEntries: 4096,
  maxFileSize: 134217728,
  maxTotalSize: 402653184,
  maxRatio: 200,
  maxPackageSize: 536870912,
  maxManifestSize: 2097152
}, O0 = 101010256, P0 = 33639248, M0 = 67324752;
function Zt(e, t) {
  return e.getUint16(t, !0);
}
function yn(e, t) {
  return e.getUint32(t, !0);
}
function N0(e, t = Kc) {
  if (!(e instanceof Uint8Array)) throw new te("HMNG_BAD_ZIP", "The package is not a byte buffer.");
  if (e.length < 22) throw new te("HMNG_BAD_ZIP", "The file is too small to be an HMNG package.");
  if (e.length > t.maxPackageSize) throw new te("HMNG_TOO_LARGE", `The package is ${(e.length / 1048576).toFixed(1)} MB; the limit is ${Math.round(t.maxPackageSize / 1048576)} MB.`);
  const r = new DataView(e.buffer, e.byteOffset, e.byteLength), n = Math.max(0, e.length - 65557);
  let i = -1;
  for (let y = e.length - 22; y >= n; y--) if (r.getUint32(y, !0) === O0) {
    const S = Zt(r, y + 20);
    if (y + 22 + S === e.length) {
      i = y;
      break;
    }
  }
  if (i < 0) throw new te("HMNG_BAD_ZIP", "The file is not a ZIP-compatible HMNG package.");
  const s = Zt(r, i + 4), a = Zt(r, i + 6), o = Zt(r, i + 8), c = Zt(r, i + 10), u = yn(r, i + 12), f = yn(r, i + 16);
  if (s !== 0 || a !== 0 || o !== c) throw new te("HMNG_BAD_ZIP", "Multi-disk archives are not supported.");
  if (c === 65535 || f === 4294967295 || u === 4294967295) throw new te("HMNG_BAD_ZIP", "ZIP64 archives are not supported. Rebuild the package without ZIP64.");
  if (c > t.maxEntries) throw new te("HMNG_TOO_LARGE", `The package has ${c} entries; the limit is ${t.maxEntries}.`);
  if (f + u > i) throw new te("HMNG_BAD_ZIP", "The ZIP central directory is outside the file.");
  const d = [], h = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let m = f, g = 0;
  const v = new TextDecoder("utf-8", { fatal: !0 });
  for (let y = 0; y < c; y++) {
    if (m + 46 > e.length || yn(r, m) !== P0) throw new te("HMNG_BAD_ZIP", "The ZIP central directory is damaged.");
    const S = Zt(r, m + 8), _ = Zt(r, m + 10), E = yn(r, m + 16), x = yn(r, m + 20), O = yn(r, m + 24), I = Zt(r, m + 28), j = Zt(r, m + 30), R = Zt(r, m + 32), H = yn(r, m + 42);
    if (m + 46 + I + j + R > e.length) throw new te("HMNG_BAD_ZIP", "The ZIP central directory entry is truncated.");
    let q;
    try {
      q = v.decode(e.subarray(m + 46, m + 46 + I));
    } catch {
      throw new te("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (S & 1) throw new te("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${q}".`);
    if (_ !== 0 && _ !== 8) throw new te("HMNG_UNSUPPORTED_METHOD", `Unsupported compression method ${_} for "${q}".`);
    if (x === 4294967295 || O === 4294967295 || H === 4294967295) throw new te("HMNG_BAD_ZIP", "ZIP64 entries are not supported.");
    if (l0(q, "archive entry path"), h.has(q)) throw new te("HMNG_DUPLICATE_ENTRY", `Duplicate archive entry: "${q}".`);
    const de = q.toLowerCase();
    if (p.has(de)) throw new te("HMNG_DUPLICATE_ENTRY", `Archive entries differ only by case: "${q}".`);
    if (h.add(q), p.add(de), O > t.maxFileSize) throw new te("HMNG_TOO_LARGE", `Entry "${q}" is too large (${O} bytes).`);
    if (x > e.length) throw new te("HMNG_BAD_ZIP", `Entry "${q}" has an invalid compressed size.`);
    if (_ !== 0 && O > 0) {
      const Te = O / Math.max(x, 1);
      if (Te > t.maxRatio) throw new te("HMNG_TOO_LARGE", `Entry "${q}" exceeds the maximum compression ratio (${Math.round(Te)}:1).`);
    }
    if (g += O, g > t.maxTotalSize) throw new te("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
    if (H + 30 > e.length || yn(r, H) !== M0) throw new te("HMNG_BAD_ZIP", `The local header for "${q}" is damaged.`);
    const re = Zt(r, H + 6), L = Zt(r, H + 8), ie = Zt(r, H + 26), se = Zt(r, H + 28);
    if (re & 1) throw new te("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${q}".`);
    if (L !== _) throw new te("HMNG_BAD_ZIP", `Compression method mismatch for "${q}".`);
    if (H + 30 + ie + se > e.length) throw new te("HMNG_BAD_ZIP", `The local header for "${q}" is truncated.`);
    let he;
    try {
      he = v.decode(e.subarray(H + 30, H + 30 + ie));
    } catch {
      throw new te("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (he !== q) throw new te("HMNG_BAD_ZIP", `Local and central entry names differ for "${q}".`);
    if (H + 30 + ie + se + x > e.length) throw new te("HMNG_BAD_ZIP", `Entry "${q}" data extends past the end of the file.`);
    d.push({
      name: q,
      flags: S,
      method: _,
      crc32: E,
      compressedSize: x,
      uncompressedSize: O,
      localHeaderOffset: H
    }), m += 46 + I + j + R;
  }
  return {
    entries: d,
    totalUncompressed: g
  };
}
function z0(e, t, r = Kc) {
  let n;
  try {
    n = I0(e);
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
var C0 = /^(mimetype|hmng\.json|integrity\.json|index\/.*|META-INF\/.*|app\/.*)$/;
function vo(e) {
  if (Array.isArray(e)) return e.map(vo);
  if (e && typeof e == "object") {
    const t = {};
    for (const r of Object.keys(e).sort()) {
      const n = e[r];
      n !== void 0 && (t[r] = vo(n));
    }
    return t;
  }
  return e;
}
function D0(e, t) {
  return JSON.stringify(vo(e)) === JSON.stringify(vo(t));
}
async function mi(e, t = {}) {
  const r = {
    ...Kc,
    ...t.limits || {}
  }, n = N0(e, r), i = n.entries.map((L) => L.name);
  if (i[0] !== "mimetype") throw new te("HMNG_BAD_MIMETYPE", 'The first archive entry must be "mimetype".');
  if (n.entries[0].method !== 0) throw new te("HMNG_BAD_MIMETYPE", 'The "mimetype" entry must be stored without compression.');
  for (const L of i) if (!C0.test(L)) throw new te("HMNG_UNKNOWN_ENTRY", `Unknown top-level entry in package: "${L}".`);
  if (!i.includes("hmng.json")) throw new te("HMNG_MISSING_ENTRY", 'The package is missing "hmng.json".');
  if (!i.includes("index/modules.json")) throw new te("HMNG_MISSING_ENTRY", 'The package is missing "index/modules.json".');
  if (!i.includes("integrity.json")) throw new te("HMNG_MISSING_ENTRY", 'The package is missing "integrity.json".');
  const s = z0(e, n, r), a = s.mimetype;
  if (Ar(a) !== "application/x-hummingos-package") throw new te("HMNG_BAD_MIMETYPE", 'The "mimetype" entry does not match the HMNG media type.');
  const o = s["hmng.json"];
  if (o.byteLength > r.maxManifestSize) throw new te("HMNG_TOO_LARGE", "The manifest is larger than the allowed limit.");
  let c;
  try {
    c = JSON.parse(Ar(o));
  } catch (L) {
    throw new te("HMNG_MANIFEST_INVALID", `"hmng.json" is not valid JSON: ${L instanceof Error ? L.message : String(L)}`);
  }
  if (!c || typeof c != "object" || Array.isArray(c)) throw new te("HMNG_MANIFEST_INVALID", "The manifest must be a JSON object.");
  const u = Number(c.formatVersion);
  if (Number.isFinite(u) && u > 1) throw new te("HMNG_UNSUPPORTED_VERSION", `Unsupported HMNG format version ${u}. This runtime supports version 1.`);
  const f = n0(c);
  if (!f.ok || !f.manifest) throw new te("HMNG_MANIFEST_INVALID", `The manifest is not valid: ${f.errors.join("; ")}`);
  const d = f.manifest;
  for (const L of Za(d.entry)) if (!s[L]) throw new te("HMNG_MISSING_ENTRY", `The entry file is missing: "${L}".`);
  if (d.icon && !s[d.icon]) throw new te("HMNG_MISSING_ENTRY", `The icon file is missing: "${d.icon}".`);
  const h = s["index/modules.json"];
  let p;
  try {
    p = JSON.parse(Ar(h));
  } catch (L) {
    throw new te("HMNG_INDEX_INVALID", `"index/modules.json" is not valid JSON: ${L instanceof Error ? L.message : String(L)}`);
  }
  const m = t0.safeParse(p);
  if (!m.success) throw new te("HMNG_INDEX_INVALID", `The module index is not valid: ${m.error.issues.map((L) => L.message).join("; ")}`);
  const g = m.data;
  if (!D0(g.entry, d.entry)) throw new te("HMNG_INDEX_INVALID", "The module index entry does not match the manifest entry.");
  const v = /* @__PURE__ */ new Set();
  for (const L of g.modules) {
    if (v.has(L.id)) throw new te("HMNG_INDEX_INVALID", `Duplicate module id in the index: "${L.id}".`);
    if (v.add(L.id), !s[L.path]) throw new te("HMNG_INDEX_INVALID", `Index module file is missing: "${L.path}".`);
  }
  for (const L of g.assets) if (!s[L.path]) throw new te("HMNG_INDEX_INVALID", `Index asset file is missing: "${L.path}".`);
  const y = new Set(Za(g.entry));
  for (const L of Za(d.entry)) if (!y.has(L)) throw new te("HMNG_INDEX_INVALID", `The index does not list the entry file "${L}".`);
  const S = new Set(g.packages);
  for (const L of Object.keys(d.imports || {})) if (!S.has(L)) throw new te("HMNG_INDEX_INVALID", `The index packages list must include "${L}".`);
  const _ = s["integrity.json"];
  let E;
  try {
    E = JSON.parse(Ar(_));
  } catch (L) {
    throw new te("HMNG_INTEGRITY", `"integrity.json" is not valid JSON: ${L instanceof Error ? L.message : String(L)}`);
  }
  const x = r0.safeParse(E);
  if (!x.success) throw new te("HMNG_INTEGRITY", "The integrity record is not valid.");
  const O = x.data, I = i.filter((L) => L !== "mimetype" && L !== "integrity.json" && !L.startsWith("META-INF/"));
  for (const L of I) {
    const ie = O.files[L];
    if (!ie) throw new te("HMNG_INTEGRITY", `No integrity record for "${L}".`);
    const se = s[L];
    if (ie.size !== se.byteLength) throw new te("HMNG_INTEGRITY", `Size mismatch for "${L}".`);
    if (await _f(se) !== ie.sha256) throw new te("HMNG_INTEGRITY", `Checksum mismatch for "${L}". The package is corrupted or was changed.`);
  }
  for (const L of Object.keys(O.files)) if (!I.includes(L)) throw new te("HMNG_INTEGRITY", `The integrity record lists an unexpected file "${L}".`);
  const j = await _f(_), R = [];
  let H = !1, q = null, de, re;
  if (d.signature) {
    H = !0;
    const L = d.signature.path || "META-INF/signature.json", ie = s[L];
    if (!ie) throw new te("HMNG_SIGNATURE_INVALID", `The signature file "${L}" is missing.`);
    let se;
    try {
      se = JSON.parse(Ar(ie));
    } catch {
      throw new te("HMNG_SIGNATURE_INVALID", "The signature file is not valid JSON.");
    }
    if (se.algorithm !== "Ed25519") throw new te("HMNG_SIGNATURE_INVALID", `Unsupported signature algorithm "${String(se.algorithm)}".`);
    if (!se.publicKey || !se.signature) throw new te("HMNG_SIGNATURE_INVALID", "The signature record is incomplete.");
    if (de = typeof se.publisher == "string" ? se.publisher : void 0, re = typeof se.keyId == "string" ? se.keyId : void 0, t.verifySignature !== !1) {
      const he = globalThis.crypto?.subtle;
      let Te = null;
      try {
        if (!he) throw new Error("WebCrypto is not available.");
        const G = mo(se.publicKey), Y = mo(se.signature), _e = await he.importKey("raw", G, { name: "Ed25519" }, !1, ["verify"]);
        Te = await he.verify("Ed25519", _e, Y, _);
      } catch (G) {
        const Y = G instanceof Error ? G.message : String(G);
        if (/not supported|unsupported|NotSupported|unrecognized|invalid algorithm|unknown/i.test(Y) || !he)
          Te = null, R.push("Ed25519 signature verification is not supported by this browser. The package is signed but its publisher could not be verified here.");
        else throw new te("HMNG_SIGNATURE_INVALID", `The package signature is not valid: ${Y}`);
      }
      if (Te === !1) throw new te("HMNG_SIGNATURE_INVALID", "The package signature is not valid.");
      q = Te;
    }
  }
  return {
    manifest: d,
    files: s,
    moduleIndex: g,
    integrity: O,
    contentHash: j,
    signed: H,
    signatureValid: q,
    publisher: de,
    keyId: re,
    warnings: R
  };
}
var Jc = [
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
    icon: "./assets/apps/Editor/img/icon.png",
    iconFallback: "./assets/apps/Editor/img/baked-icon.png",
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
], Uh = new Set(Jc.map((e) => e.id)), xf = [
  "browser",
  "files",
  "editor",
  "console"
], L0 = [
  "browser",
  "files",
  "console",
  "settings"
], R0 = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
];
function F0(e) {
  return e.runtime === "builtin" && e.component ? e.id === "browser" ? "HummingWeb" : e.component.charAt(0).toUpperCase() + e.component.slice(1) : e.id.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app";
}
function Zh(e) {
  return e ? e.icon || e.iconFallback || `./assets/apps/${F0(e)}/img/icon.png` : "";
}
var $0 = "hummingos.custom-apps.v1", Af = "legacyCustomAppsMigratedV1", qh = 524288, j0 = 4194304, H0 = 64;
function Ef(e) {
  return R0.includes(e) ? e : "Utilities";
}
function Tf(e, t) {
  const r = t[e];
  if (!r || r.byteLength > qh) return "";
  const n = Fo(e);
  return /^image\//i.test(n) ? `data:${n};base64,${ia(r)}` : "";
}
function B0(e) {
  const t = {};
  let r = 0, n = 0;
  for (const [i, s] of Object.entries(e || {})) {
    if (typeof s != "string") continue;
    const a = String(i).replace(/\\/g, "/").replace(/^\.?\//, "");
    if (!(!a || a.includes("..") || a.startsWith("/") || /\0/.test(a)) && /\.(html?|css|js|mjs|json|txt|md|svg|png|jpe?g|webp|gif|ico|wasm)$/i.test(a)) {
      if (/\.(png|jpe?g|webp|gif|ico|wasm)$/i.test(a) && /^data:/i.test(s) ? r += Math.floor(s.length * 0.75) : r += s.length, ++n > H0) throw new Error("The app has too many files (maximum 64).");
      if (r > j0) throw new Error("The app files are larger than 4 MB. Use an HMNG package for larger apps.");
      t[a] = s;
    }
  }
  return t;
}
var W0 = class {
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
      icon: r.icon ? Tf(r.icon, t.files) : "",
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
      category: Ef(e.category),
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
    if (Uh.has(n.id)) throw new te("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const i = this.registry.find(n.id) || null;
    if (i && i.source === "builtin") throw new te("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const s = n.permissions, a = t.permissions ? s.filter((f) => t.permissions.includes(f)) : i?.grantedPermissions ? s.filter((f) => i.grantedPermissions.includes(f)) : s, o = n.icon ? Tf(n.icon, r.files) : "", c = this.recordFromManifest(n, o, e.byteLength, a, i, r.signed && r.signatureValid === !0, r.publisher), u = {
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
    const n = B0(e.files || {});
    e.html && !n["index.html"] && (n["index.html"] = e.html);
    const i = e.entry && n[e.entry] ? e.entry : n["index.html"] ? "index.html" : Object.keys(n).find((h) => /\.html?$/i.test(h));
    if (!i || !n[i]) throw new Error("An HTML application needs an index.html file.");
    const s = e.id ? this.registry.find(e.id) : null, a = new Set(this.registry.getAll().map((h) => h.id)), o = e.id && /^(custom-[a-z0-9-]+|[a-z0-9][a-z0-9-]*(?:\.[a-z0-9][a-z0-9-]*)+)$/i.test(e.id) ? e.id : "custom-" + (r.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app");
    let c = o, u = 2;
    for (; !s && a.has(c); ) c = o + "-" + u++;
    const f = typeof e.icon == "string" && /^data:image\//i.test(e.icon) && e.icon.length < qh ? e.icon : s?.icon || "", d = {
      id: c,
      name: r,
      description: String(e.description || "").trim().slice(0, 160) || "HTML application",
      icon: f,
      mark: r.charAt(0).toUpperCase() || "A",
      category: Ef(e.category),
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
    if (!this.storage?.storePut || await this.storage.getSystemMetadata?.(Af, !1) === !0) return 0;
    let e = 0;
    try {
      const t = localStorage.getItem($0), r = t ? JSON.parse(t) : [];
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
    return await this.storage.setSystemMetadata?.(Af, !0), e;
  }
}, Ca = "apps";
function If(e) {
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
      const e = await this.storage.storeGetAll(Ca);
      this.installed = e.filter(If).filter((t) => t.status !== "installing").sort((t, r) => t.name.localeCompare(r.name));
    } catch (e) {
      console.warn("[HummingOS] Installed application registry could not be read", e);
    }
    return this.installed;
  }
  getInstalled() {
    return this.installed.slice();
  }
  getAll() {
    return [...Jc, ...this.installed.filter((e) => !Uh.has(e.id))];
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
      return (await this.storage.storeGetAll(Ca)).filter(If).filter((e) => e.status === "installing");
    } catch {
      return [];
    }
  }
};
function Z0(e) {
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
var q0 = `                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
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
                                                                      ..`, Of = "hummingos.terminal.fs.v1", Lt = "/home/hummingbird", qa = Lt + "/Workspace", Br = [
  "/",
  "/home",
  Lt,
  qa,
  Lt + "/Downloads",
  Lt + "/Documents",
  Lt + "/Desktop",
  Lt + "/Pictures",
  Lt + "/Music",
  Lt + "/Videos",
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
], Mf = 0;
function G0() {
  return Mf += 1, Mf;
}
function V0() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function Nf(e, t) {
  return {
    id: G0(),
    kind: e,
    text: t
  };
}
function K0(e) {
  return "[" + String(e?.time || "") + "] " + String(e?.level || "INFO").toUpperCase() + " " + String(e?.message || "") + (e?.detail ? "  " + String(e.detail) : "");
}
var J0 = class {
  api;
  home = Lt;
  workspace = qa;
  baseDirs = Br;
  commandNames = Pf;
  startedAt = Date.now();
  vfs;
  environment;
  cwdPath = Lt;
  previousCwd = Lt;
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
      HOME: Lt,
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
    return Br.includes(e) ? !0 : this.useSharedStorage() ? this.storageIndex.get(e) === "dir" || this.storageSynced === !1 && this.vfs.directories.includes(e) : this.vfs.directories.includes(e);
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
    t === "~" ? t = Lt : t.startsWith("~/") && (t = Lt + t.slice(1)), t = t.split("$HOME").join(Lt).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
      for (const n of Br) this.parentPath(n) === e && t.set(this.baseName(n) + "/", "directory");
      for (const [n, i] of this.storageIndex)
        this.parentPath(n) === e && t.set(this.baseName(n) + (i === "dir" ? "/" : ""), i === "dir" ? "directory" : "file");
    } else
      for (const n of [...Br, ...this.vfs.directories]) this.parentPath(n) === e && t.set(this.baseName(n) + "/", "directory");
    if (!r)
      for (const n of Object.keys(this.vfs.files)) this.parentPath(n) === e && t.set(this.baseName(n), "file");
    if (e === "/home/hummingbird/Workspace") for (const n of this.api.getFiles()) t.set(n.name, "file");
    return [...t].sort((n, i) => n[1] === i[1] ? n[0].localeCompare(i[0]) : n[1] === "directory" ? -1 : 1).map((n) => n[0]);
  }
  tokenize(e) {
    return (e.match(/"[^"]*"|'[^']*'|>>|>|[^\s]+/g) || []).map((t) => {
      let r = t;
      return (r.startsWith('"') && r.endsWith('"') || r.startsWith("'") && r.endsWith("'")) && (r = r.slice(1, -1)), r.split("$HOME").join(Lt).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
          id: V0(),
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
    if (!Br.includes(e) && e !== "/") {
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
      ], v = q0.split(`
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
    const e = this.useSharedStorage(), t = new Set(Br);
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
    const e = /* @__PURE__ */ new Set([Lt, "/tmp"]);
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
function Y0(e) {
  return new J0(e);
}
var Gh = /* @__PURE__ */ new Set([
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
]), X0 = /* @__PURE__ */ new Set([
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
]), Q0 = /* @__PURE__ */ new Set([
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
]), Vh = /* @__PURE__ */ new Set([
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
]), e1 = /* @__PURE__ */ new Set([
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
]), t1 = /* @__PURE__ */ new Set([
  "mp4",
  "webm",
  "mkv",
  "mov",
  "avi",
  "m4v",
  "ogv",
  "mpg",
  "mpeg"
]), r1 = /* @__PURE__ */ new Set([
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
]), n1 = /* @__PURE__ */ new Set([
  "xls",
  "xlsx",
  "ods",
  "numbers"
]), i1 = /* @__PURE__ */ new Set([
  "ppt",
  "pptx",
  "odp",
  "key"
]), s1 = /* @__PURE__ */ new Set([
  "ttf",
  "otf",
  "woff",
  "woff2",
  "eot"
]), a1 = /* @__PURE__ */ new Set([
  "exe",
  "msi",
  "appimage",
  "deb",
  "rpm",
  "apk",
  "desktop"
]), o1 = /* @__PURE__ */ new Set([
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
]), l1 = {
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
function Yc(e) {
  return String(e || "").replace(/\\/g, "/").split("/").filter(Boolean).pop() || "";
}
function fa(e) {
  const t = Yc(e).toLowerCase();
  if (!t || t.startsWith(".") && t.indexOf(".", 1) === -1) return "";
  const r = t.lastIndexOf(".");
  return r > 0 ? t.slice(r + 1) : "";
}
function jn(e) {
  const t = Yc(e).toLowerCase();
  return t ? t.startsWith(".") && [
    "env",
    "gitignore",
    "gitattributes",
    "dockerignore",
    "editorconfig",
    "profile",
    "bashrc",
    "zshrc"
  ].includes(t.slice(1)) || o1.has(t) || t.startsWith("readme.") || t.startsWith("license.") || t.startsWith("changelog.") ? !0 : Gh.has(fa(t)) : !1;
}
function c1(e) {
  return Vh.has(fa(e));
}
function Xc(e, t = "file") {
  if (t === "dir") return "folder";
  const r = fa(e);
  if (a1.has(r)) return "app";
  if (Vh.has(r)) return "image";
  if (e1.has(r)) return "audio";
  if (t1.has(r)) return "video";
  if (r1.has(r)) return r === "hmng" ? "app" : "archive";
  if (r === "pdf") return "pdf";
  if (n1.has(r)) return "sheet";
  if (i1.has(r)) return "presentation";
  if (Q0.has(r)) return "config";
  if (X0.has(r)) return "code";
  if (s1.has(r)) return "font";
  if (Gh.has(r)) return "text";
  const n = Yc(e).toLowerCase();
  return n === "makefile" || n === "dockerfile" || n.endsWith(".txt") ? "text" : "file";
}
function ci(e, t = "file") {
  const r = Xc(e, t);
  return "./assets/apps/Files/img/" + (l1[r] || "unknown.png");
}
function zf(e, t = "file") {
  if (t === "dir") return "Folder";
  const r = fa(e);
  switch (Xc(e, t)) {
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
function ft(e) {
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
  }[fa(e)] || (jn(e) ? "text/plain" : "application/octet-stream");
}
function ec(e) {
  const t = Number(e) || 0;
  return t ? t < 1024 ? t + " B" : t < 1048576 ? (t / 1024).toFixed(1) + " KB" : t < 1073741824 ? (t / 1073741824 * 1024).toFixed(1) + " MB" : (t / 1073741824).toFixed(2) + " GB" : "";
}
var nt = "/home/hummingbird", go = nt + "/Workspace", Kh = "hummingos.terminal.fs.v1", Jh = "hummingos.files.trash.v1", Yh = "hummingos.files.recent.v1", u1 = /* @__PURE__ */ new Set([
  ".keep",
  ".DS_Store",
  "Thumbs.db"
]), Xh = new Set(Br.map((e) => Ke(e))), vl = /* @__PURE__ */ new WeakMap();
function Ke(e) {
  const t = [];
  for (const r of String(e ?? "").replace(/\\/g, "/").split("/"))
    !r || r === "." || (r === ".." ? t.pop() : t.push(r));
  return "/" + t.join("/");
}
function wo(e, t) {
  return Ke(e + "/" + t);
}
function Hn(e) {
  const t = Ke(e);
  if (t === "/") return "/";
  const r = t.lastIndexOf("/");
  return r <= 0 ? "/" : t.slice(0, r);
}
function ir(e) {
  const t = Ke(e);
  return t === "/" ? "/" : t.slice(t.lastIndexOf("/") + 1);
}
function zr(e) {
  return e.storage;
}
function Bn(e) {
  return !!(e && typeof e.vfsList == "function" && (typeof e.vfsWriteBlob == "function" || typeof e.vfsWriteText == "function"));
}
function Pr(e) {
  const t = e.readLocal(Kh, {
    directories: [],
    files: {},
    history: []
  }), r = [];
  if (Array.isArray(t?.directories)) for (const i of t.directories) {
    const s = Ke(i);
    r.includes(s) || r.push(s);
  }
  const n = {};
  if (t?.files && typeof t.files == "object")
    for (const [i, s] of Object.entries(t.files)) typeof s == "string" && (n[Ke(i)] = s);
  return {
    directories: r,
    files: n,
    history: Array.isArray(t?.history) ? t.history.map(String) : []
  };
}
function da(e, t) {
  e.writeLocal(Kh, {
    directories: t.directories,
    files: t.files,
    history: t.history
  });
}
function f1(e) {
  return Array.from(/* @__PURE__ */ new Set([...Br.map(Ke), ...e.directories.map(Ke)]));
}
function qs(e) {
  if (e === "/home/Workspace" || e.startsWith("/home/Workspace/") || e === "/system" || e.startsWith("/system/")) return !0;
  const t = ir(e);
  return u1.has(t);
}
function Qc(e) {
  return Hn(e) === go;
}
function eu(e, t, r) {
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
function d1(e) {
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
async function h1(e) {
  const t = zr(e);
  if (!Bn(t)) return;
  const r = Pr(e), n = Object.keys(r.files);
  if (!n.length && !r.directories.length) return;
  const i = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  if (typeof t.vfsMakeDir == "function") for (const c of r.directories) {
    if (Xh.has(c) || c === "/" || c === "/home/hummingbird/Workspace") {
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
    if (Qc(c)) {
      const h = ir(c);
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
    const f = jn(c), d = u.startsWith("data:") ? d1(u) : null;
    if (!f && !d && typeof t.vfsReadBlob == "function") try {
      const h = await t.vfsReadBlob(c);
      if (h && h.size > 0) {
        s.add(c);
        continue;
      }
    } catch {
    }
    try {
      const h = d?.type || ft(c) || (f ? "text/plain" : "application/octet-stream"), p = d || new Blob([u], { type: f ? "text/plain" : h });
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
  (Object.keys(a).length !== n.length || o.length !== r.directories.length) && da(e, {
    directories: o,
    files: a,
    history: r.history
  });
}
function qn(e) {
  const t = vl.get(e);
  if (t) return t;
  const r = Promise.resolve().then(() => h1(e)).catch((n) => {
    console.warn("[HummingOS] File storage migration failed", n), vl.delete(e);
  });
  return vl.set(e, r), r;
}
async function p1(e, t) {
  const r = zr(e);
  if (!r?.vfsList) return [];
  try {
    const n = t === "/" ? "" : t.slice(1);
    return (await r.vfsList(n) || []).map((i) => {
      const s = Ke(i.path || (t === "/" ? i.name : t + "/" + i.name));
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
async function Qh(e, t) {
  await qn(e);
  const r = Ke(t), n = /* @__PURE__ */ new Map(), i = zr(e), s = Bn(i), a = Pr(e), o = (f, d, h) => {
    const p = Ke(f);
    p === r || Hn(p) !== r || qs(p) || n.has(p) || n.set(p, {
      key: d + ":dir:" + p,
      name: ir(p),
      kind: "dir",
      path: p,
      source: d,
      backend: h
    });
  }, c = (f) => {
    const d = Ke(f.path);
    Hn(d) !== r || qs(d) || n.set(d, {
      ...f,
      path: d
    });
  }, u = s ? i.opfsAvailable ? "opfs" : "indexeddb" : "shared";
  for (const f of Br.map(Ke)) o(f, "vfs", u);
  if (s) for (const f of await p1(e, r))
    qs(f.path) || (f.kind === "dir" ? o(f.path, "vfs", f.backend || u) : c({
      key: "vfs:file:" + f.path,
      name: ir(f.path),
      kind: "file",
      path: f.path,
      source: "vfs",
      backend: f.backend || u,
      size: f.size || 0,
      updated: f.updated || 0,
      mime: ft(f.path)
    }));
  else {
    for (const f of a.directories) o(f, "terminal", "terminal");
    for (const [f, d] of Object.entries(a.files)) c({
      key: "terminal:file:" + f,
      name: ir(f),
      kind: "file",
      path: f,
      source: "terminal",
      backend: "terminal",
      size: new Blob([d]).size,
      updated: 0,
      mime: ft(f)
    });
  }
  if (r === "/home/hummingbird/Workspace") for (const f of e.files) c(eu(wo(r, f.name), f, i));
  else if (s) {
    for (const [f, d] of Object.entries(a.files))
      n.has(f) || c({
        key: "terminal:file:" + f,
        name: ir(f),
        kind: "file",
        path: f,
        source: "terminal",
        backend: "terminal",
        size: new Blob([d]).size,
        updated: 0,
        mime: ft(f)
      });
    for (const f of a.directories) o(f, "terminal", "terminal");
  }
  return [...n.values()].sort((f, d) => f.kind !== d.kind ? f.kind === "dir" ? -1 : 1 : f.name.localeCompare(d.name, void 0, { sensitivity: "base" }));
}
async function Vi(e, t) {
  const r = zr(e);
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
    const s = Pr(e);
    if (Object.prototype.hasOwnProperty.call(s.files, t.path)) return s.files[t.path];
    throw i;
  }
  const n = Pr(e);
  if (Object.prototype.hasOwnProperty.call(n.files, t.path)) return n.files[t.path];
  if (t.path === "/home/hummingbird/Workspace") return "";
  throw new Error("File not found: " + t.path);
}
async function bo(e, t) {
  const r = zr(e);
  if (t.source === "workspace" && t.workspaceId) {
    const i = e.files.find((a) => a.id === t.workspaceId);
    if (r?.readFile) try {
      const a = await r.readFile(t.workspaceId);
      if (a instanceof Blob) return a;
      if (typeof a == "string") return new Blob([a], { type: t.mime || ft(t.name) });
    } catch {
    }
    if (typeof i?.content == "string") return new Blob([i.content], { type: t.mime || ft(t.name) });
    const s = await Vi(e, t);
    return new Blob([s], { type: t.mime || ft(t.name) });
  }
  if (r?.vfsReadBlob) try {
    return await r.vfsReadBlob(t.path);
  } catch (i) {
    const s = Pr(e);
    if (Object.prototype.hasOwnProperty.call(s.files, t.path)) return new Blob([s.files[t.path]], { type: t.mime || ft(t.name) });
    throw i;
  }
  const n = Pr(e);
  if (Object.prototype.hasOwnProperty.call(n.files, t.path)) return new Blob([n.files[t.path]], { type: t.mime || ft(t.name) });
  throw new Error("File not found: " + t.path);
}
function $o(e, t, r = !1) {
  const n = Pr(e);
  let i = !1;
  if (Object.prototype.hasOwnProperty.call(n.files, t) && (delete n.files[t], i = !0), r) {
    for (const a of Object.keys(n.files)) a.startsWith(t + "/") && (delete n.files[a], i = !0);
    const s = n.directories.filter((a) => a !== t && !a.startsWith(t + "/"));
    s.length !== n.directories.length && (n.directories = s, i = !0);
  }
  i && da(e, n);
}
async function _i(e, t, r) {
  await qn(e);
  const n = Ke(t.path), i = zr(e);
  if (t.source === "workspace" || t.workspaceId || Qc(n)) {
    const a = t.workspaceId ? e.files.find((o) => o.id === t.workspaceId) : e.files.find((o) => o.name === ir(n));
    return a ? await e.saveWorkspaceFile({
      id: a.id,
      name: a.name || ir(n),
      content: r,
      mime: t.mime || a.mime || ft(n)
    }) : await e.createWorkspaceFile(ir(n), r), e.systemFilesChanged(), { backend: i?.opfsAvailable ? "opfs" : "indexeddb" };
  }
  if (Bn(i)) {
    const a = t.mime || ft(n) || "text/plain";
    let o;
    return typeof i.vfsWriteBlob == "function" ? o = await i.vfsWriteBlob(n, new Blob([r], { type: a })) : typeof i.vfsWriteText == "function" && (o = await i.vfsWriteText(n, r)), $o(e, n), e.systemFilesChanged(), { backend: String(o?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  const s = Pr(e);
  return s.files[n] = r, da(e, s), e.systemFilesChanged(), { backend: "terminal" };
}
async function ep(e, t, r) {
  await qn(e);
  const n = Ke(t), i = zr(e);
  if (Bn(i) && typeof i.vfsWriteBlob == "function") {
    const s = await i.vfsWriteBlob(n, r);
    return $o(e, n), e.systemFilesChanged(), { backend: String(s?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  if (Bn(i) && typeof i.vfsWriteText == "function" && (r.type.startsWith("text/") || jn(n))) return _i(e, {
    path: n,
    mime: r.type || ft(n)
  }, await r.text());
  if (typeof i?.vfsWriteText == "function" && (r.type.startsWith("text/") || jn(n))) return _i(e, {
    path: n,
    mime: r.type || ft(n)
  }, await r.text());
  throw new Error("File storage is not available.");
}
async function tp(e, t, r = "") {
  await qn(e);
  const n = Ke(t);
  if (Hn(n) === "/home/hummingbird/Workspace") {
    const s = await e.createWorkspaceFile(ir(n), r);
    return e.systemFilesChanged(), eu(n, s, zr(e));
  }
  const i = await _i(e, { path: n }, r);
  return {
    key: (i.backend === "terminal" ? "terminal" : "vfs") + ":file:" + n,
    name: ir(n),
    kind: "file",
    path: n,
    source: i.backend === "terminal" ? "terminal" : "vfs",
    backend: i.backend,
    size: new Blob([r]).size,
    updated: Date.now(),
    mime: ft(n)
  };
}
async function m1(e, t) {
  await qn(e);
  const r = Ke(t);
  if (r === "/" || r === "/home/hummingbird") throw new Error("A folder name is required.");
  const n = zr(e);
  if (Bn(n) && typeof n.vfsMakeDir == "function") {
    await n.vfsMakeDir(r), $o(e, r, !0), e.systemFilesChanged();
    return;
  }
  const i = Pr(e), s = f1(i), a = [];
  let o = r;
  for (; o !== "/" && !s.includes(o); )
    a.unshift(o), o = Hn(o);
  for (const c of a) i.directories.includes(c) || i.directories.push(c);
  da(e, i), e.systemFilesChanged();
}
async function rp(e, t) {
  await qn(e);
  const r = Ke(t.path);
  if (t.source === "workspace" && t.workspaceId) {
    await e.deleteWorkspaceFile(t.workspaceId), e.systemFilesChanged();
    return;
  }
  if (t.kind === "dir" && Xh.has(r)) throw new Error("System folders cannot be deleted.");
  const n = zr(e);
  if (Bn(n) && typeof n.vfsDelete == "function") {
    await n.vfsDelete(r), $o(e, r, t.kind === "dir"), e.systemFilesChanged();
    return;
  }
  const i = Pr(e);
  if (t.kind === "dir") {
    if (Br.map(Ke).includes(r)) throw new Error("System folders cannot be deleted.");
    i.directories = i.directories.filter((s) => s !== r && !s.startsWith(r + "/"));
    for (const s of Object.keys(i.files)) s.startsWith(r + "/") && delete i.files[s];
  } else delete i.files[r];
  da(e, i), e.systemFilesChanged();
}
function sa(e) {
  const t = e.readLocal(Jh, []);
  return Array.isArray(t) ? t.filter((r) => !!(r && typeof r == "object" && typeof r.originalPath == "string" && typeof r.content == "string")) : [];
}
function tu(e, t) {
  e.writeLocal(Jh, t);
}
function v1(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
function g1(e, t) {
  const r = atob(e), n = new Uint8Array(r.length);
  for (let i = 0; i < r.length; i += 1) n[i] = r.charCodeAt(i);
  return new Blob([n], { type: t || "application/octet-stream" });
}
async function w1(e, t) {
  if (t.kind !== "file") return !1;
  const r = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8), n = jn(t.name) || t.source === "workspace" || !!t.mime?.startsWith("text/");
  let i;
  if (n) i = {
    id: r,
    name: t.name,
    originalPath: t.path,
    source: t.source,
    workspaceId: t.workspaceId,
    mime: t.mime,
    encoding: "text",
    content: await Vi(e, t),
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
      content: v1(new Uint8Array(await s.arrayBuffer())),
      deletedAt: Date.now()
    };
  }
  return tu(e, [i, ...sa(e)]), await rp(e, t), !0;
}
async function b1(e, t) {
  if (t.encoding === "base64") await ep(e, t.originalPath, g1(t.content, t.mime || ft(t.name)));
  else if (Qc(Ke(t.originalPath))) {
    const r = e.files.find((n) => n.name === t.name);
    r ? await e.saveWorkspaceFile({
      id: r.id,
      name: r.name,
      content: t.content,
      mime: t.mime || ft(t.name)
    }) : await e.createWorkspaceFile(t.name, t.content), e.systemFilesChanged();
  } else await _i(e, { path: t.originalPath }, t.content);
  tu(e, sa(e).filter((r) => r.id !== t.id));
}
async function _1(e, t) {
  tu(e, sa(e).filter((r) => r.id !== t.id));
}
function tc(e) {
  const t = e.readLocal(Yh, []);
  return Array.isArray(t) ? t.filter((r) => typeof r == "string").map(Ke) : [];
}
function y1(e, t) {
  const r = Ke(t), n = [r, ...tc(e).filter((i) => i !== r)].slice(0, 16);
  e.writeLocal(Yh, n);
}
async function k1(e, t = 100) {
  await qn(e);
  const r = /* @__PURE__ */ new Map(), n = zr(e);
  if (Bn(n) && n.vfsList) {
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
        const f = Ke(u.path || (a === "/" ? u.name : a + "/" + u.name));
        qs(f) || (u.kind === "dir" ? await s(f, o + 1) : r.has(f) || r.set(f, {
          key: "vfs:file:" + f,
          name: ir(f),
          kind: "file",
          path: f,
          source: "vfs",
          backend: u.backend || "opfs",
          size: u.size || 0,
          updated: u.updated || 0,
          mime: ft(f)
        }));
      }
    };
    await s("/", 0);
  }
  for (const s of e.files) {
    const a = wo(go, s.name);
    r.set(a, eu(a, s, n));
  }
  const i = Pr(e);
  for (const [s, a] of Object.entries(i.files))
    r.has(s) || qs(s) || r.set(s, {
      key: "terminal:file:" + s,
      name: ir(s),
      kind: "file",
      path: s,
      source: "terminal",
      backend: "terminal",
      size: new Blob([a]).size,
      updated: 0,
      mime: ft(s)
    });
  return [...r.values()].sort((s, a) => (Number(a.updated) || 0) - (Number(s.updated) || 0) || s.name.localeCompare(a.name)).slice(0, t);
}
function Cf(e) {
  return e.kind === "file" && (e.source === "workspace" || jn(e.name) || !!e.mime?.startsWith("text/"));
}
function Fr(e) {
  return e.kind === "file" && c1(e.name);
}
var Gs = [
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
], S1 = {
  "blue-hour": "blue-abstract",
  "mountain-dusk": "cloudy-lake-mountains",
  pine: "foggy-forest",
  plum: "sunset",
  slate: "ocean-horizon"
}, np = [
  75,
  80,
  90,
  100,
  110,
  125,
  150
], ip = [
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
], x1 = [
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
], A1 = [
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
], E1 = {
  settings: "Settings",
  calculator: "Calculator",
  about: "About",
  console: "Console"
}, T1 = "hummingos.terminal.fs.v1", I1 = "/home/hummingbird/Desktop";
function rc() {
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
function O1(e) {
  const t = rc();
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
    zoomLevel: np.includes(Number(e.zoomLevel)) ? Number(e.zoomLevel) : 100,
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
function ru(e) {
  return Gs.find((t) => t.id === e) || Gs.find((t) => t.id === S1[e]) || Gs[0];
}
function sp(e) {
  return `./assets/wallpapers/${ru(e).file}`;
}
function kn(e) {
  return e && typeof e == "object" && "message" in e ? String(e.message || "Unknown error") : String(e);
}
function Df(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
var P1 = class {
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
    b(this.#t, e, !0);
  }
  #r = /* @__PURE__ */ Z(Be(rc()));
  get prefs() {
    return l(this.#r);
  }
  set prefs(e) {
    b(this.#r, e, !0);
  }
  #e = /* @__PURE__ */ Z(Be(Jc.slice()));
  get apps() {
    return l(this.#e);
  }
  set apps(e) {
    b(this.#e, e, !0);
  }
  #a = /* @__PURE__ */ Z(Be([]));
  get accounts() {
    return l(this.#a);
  }
  set accounts(e) {
    b(this.#a, e, !0);
  }
  #i = /* @__PURE__ */ Z(null);
  get activeAccountId() {
    return l(this.#i);
  }
  set activeAccountId(e) {
    b(this.#i, e, !0);
  }
  #s = /* @__PURE__ */ Z(!1);
  get signedIn() {
    return l(this.#s);
  }
  set signedIn(e) {
    b(this.#s, e, !0);
  }
  #n = /* @__PURE__ */ Z(!1);
  get startupLock() {
    return l(this.#n);
  }
  set startupLock(e) {
    b(this.#n, e, !0);
  }
  #o = /* @__PURE__ */ Z(!1);
  get signInRequired() {
    return l(this.#o);
  }
  set signInRequired(e) {
    b(this.#o, e, !0);
  }
  #l = /* @__PURE__ */ Z(!1);
  get signInPromptOpen() {
    return l(this.#l);
  }
  set signInPromptOpen(e) {
    b(this.#l, e, !0);
  }
  #h = /* @__PURE__ */ Z(Be([]));
  get windows() {
    return l(this.#h);
  }
  set windows(e) {
    b(this.#h, e, !0);
  }
  #f = /* @__PURE__ */ Z(null);
  get focusedId() {
    return l(this.#f);
  }
  set focusedId(e) {
    b(this.#f, e, !0);
  }
  #w = /* @__PURE__ */ Z(Be([]));
  get files() {
    return l(this.#w);
  }
  set files(e) {
    b(this.#w, e, !0);
  }
  #d = /* @__PURE__ */ Z(Be({}));
  get iconPositions() {
    return l(this.#d);
  }
  set iconPositions(e) {
    b(this.#d, e, !0);
  }
  #m = /* @__PURE__ */ Z(Be([]));
  get desktopVfsItems() {
    return l(this.#m);
  }
  set desktopVfsItems(e) {
    b(this.#m, e, !0);
  }
  #c = /* @__PURE__ */ Z(null);
  get desktopFileView() {
    return l(this.#c);
  }
  set desktopFileView(e) {
    b(this.#c, e, !0);
  }
  #b = /* @__PURE__ */ Z(null);
  get editorRequest() {
    return l(this.#b);
  }
  set editorRequest(e) {
    b(this.#b, e, !0);
  }
  #v = /* @__PURE__ */ Z(null);
  get filesOpenRequest() {
    return l(this.#v);
  }
  set filesOpenRequest(e) {
    b(this.#v, e, !0);
  }
  #p = /* @__PURE__ */ Z(0);
  get systemFilesVersion() {
    return l(this.#p);
  }
  set systemFilesVersion(e) {
    b(this.#p, e, !0);
  }
  #_ = /* @__PURE__ */ Z(!1);
  get launcherOpen() {
    return l(this.#_);
  }
  set launcherOpen(e) {
    b(this.#_, e, !0);
  }
  #S = /* @__PURE__ */ Z("Favorites");
  get launcherCategory() {
    return l(this.#S);
  }
  set launcherCategory(e) {
    b(this.#S, e, !0);
  }
  #x = /* @__PURE__ */ Z("");
  get launcherQuery() {
    return l(this.#x);
  }
  set launcherQuery(e) {
    b(this.#x, e, !0);
  }
  #y = /* @__PURE__ */ Z(!1);
  get quickOpen() {
    return l(this.#y);
  }
  set quickOpen(e) {
    b(this.#y, e, !0);
  }
  #u = /* @__PURE__ */ Z(Be({
    open: !1,
    x: 0,
    y: 0
  }));
  get contextMenu() {
    return l(this.#u);
  }
  set contextMenu(e) {
    b(this.#u, e, !0);
  }
  #T = /* @__PURE__ */ Z(Be({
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
    b(this.#T, e, !0);
  }
  #A = /* @__PURE__ */ Z(null);
  get installPrompt() {
    return l(this.#A);
  }
  set installPrompt(e) {
    b(this.#A, e, !0);
  }
  #k = /* @__PURE__ */ Z(null);
  get confirmPrompt() {
    return l(this.#k);
  }
  set confirmPrompt(e) {
    b(this.#k, e, !0);
  }
  #E = /* @__PURE__ */ Z(Be([]));
  get notifications() {
    return l(this.#E);
  }
  set notifications(e) {
    b(this.#E, e, !0);
  }
  #I = /* @__PURE__ */ Z(Be({
    message: "",
    visible: !1,
    tone: "info"
  }));
  get toast() {
    return l(this.#I);
  }
  set toast(e) {
    b(this.#I, e, !0);
  }
  #g = /* @__PURE__ */ Z(Be({
    time: "",
    date: ""
  }));
  get clock() {
    return l(this.#g);
  }
  set clock(e) {
    b(this.#g, e, !0);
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
    }), this.bootLog = Array.isArray(e.bootLog) ? e.bootLog : [], this.mode = String(e.mode || "javascript"), this.version = String(e.version || "2.0.0"), this.registry = new U0(this.storage), this.installer = new W0(this.registry, this.storage), this.accountService = new pg(this.storage);
    const t = O1(e.initialState?.prefs);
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
      }, this.startupLock = !1)), this.storage?.opfsAvailable === !1 && console.info("[HummingOS] OPFS is not available. Application packages use IndexedDB storage."), this.startAutoLock(), await qn(this), await this.refreshDesktopItems(), this.ready = !0;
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
    return L0.map((e) => this.apps.find((t) => t.id === e)).filter((e) => !!e);
  }
  get desktopApps() {
    return xf.map((e) => this.apps.find((t) => t.id === e)).filter((e) => !!e);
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
    const e = ++this.desktopRefreshSerial, t = await Qh(this, I1);
    if (e !== this.desktopRefreshSerial) return;
    const r = [], n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
    for (const s of t) {
      if (s.kind !== "file" || !s.name || s.name.startsWith(".") || i.has(s.path)) continue;
      i.add(s.path);
      const a = s.source === "terminal" ? "terminal" : "vfs";
      if (/\.desktop$/i.test(s.name)) {
        let o;
        try {
          o = await Vi(this, s);
        } catch {
        }
        const c = this.resolveDesktopShortcut(s.name, o);
        if (c) {
          if (xf.includes(c.app.id) || n.has(c.app.id)) continue;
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
      return await Vi(this, {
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
        this.showToast("Could not install " + e.name + ": " + kn(n), "error");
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
    if (e.source === "terminal" || jn(e.name)) {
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
    const t = np.includes(Number(e)) ? Number(e) : 100;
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
      ...rc(),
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
    this.prefs.wallpaper = ru(e).id, this.savePrefs();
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
    const t = E1[e.component];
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
      this.lock.error = kn(r);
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
    const r = await gg(t);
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
      return this.showToast("Could not import HTML app: " + kn(r), "error"), null;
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
      const n = kn(r);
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
        const r = kn(t);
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
      this.showToast(kn(r), "error");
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
        this.showToast(kn(r), "error");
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
        message: kn(t)
      };
    }
  }
  createHostBridge(e, t, r) {
    return Z0({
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
          if (a) return "data:text/javascript;charset=utf-8;base64," + Df(new TextEncoder().encode(a));
        } catch {
        }
        const i = await fetch(`./assets/platform/react.js?v=${encodeURIComponent(this.version)}`, { cache: "force-cache" });
        if (!i.ok) throw new Error("HTTP " + i.status);
        const s = await i.text();
        return "data:text/javascript;charset=utf-8;base64," + Df(new TextEncoder().encode(s));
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
      return localStorage.setItem(e, JSON.stringify(t)), e === T1 && this.refreshDesktopItems(), !0;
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
}, nu = /* @__PURE__ */ new Map();
function M1(e, t) {
  nu.set(e, t);
}
function N1(e) {
  nu.delete(e);
}
function gl(e) {
  return e ? nu.get(e) : void 0;
}
var z1 = /* @__PURE__ */ U('<header class="os-topbar"><div class="os-top-left"><div class="os-brand"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/><span>HummingOS</span></div> <button class="os-top-button">Activities</button> <span class="os-top-separator"></span> <span class="os-workspace-label">Desktop</span></div> <div class="os-top-right"><button class="os-top-button os-status"><span>◖◗</span> <span> </span></button> <button class="os-clock" aria-label="Quick settings and clock"><strong> </strong> <small> </small></button></div></header>');
function C1(e, t) {
  vt(t, !0);
  var r = z1(), n = A(r), i = w(A(n), 2);
  Jr(4), k(n);
  var s = w(n, 2), a = A(s), o = w(A(a), 2), c = C(o, !0);
  k(a);
  var u = w(a, 2), f = A(u), d = C(f, !0), h = w(f, 2), p = C(h, !0);
  k(u), k(s), k(r), K(() => {
    D(c, t.controller.networkInfo.protocol), D(d, t.controller.clock.time), D(p, t.controller.clock.date);
  }), z("click", i, () => t.controller.toggleLauncher()), z("click", a, () => t.controller.requestSignIn()), z("click", u, () => t.controller.toggleQuick()), $(e, r), gt();
}
Dt(["click"]);
var D1 = /* @__PURE__ */ U('<img alt="" draggable="false"/>');
function yi(e, t) {
  vt(t, !0);
  const r = /* @__PURE__ */ xe(() => Zh(t.app));
  var n = Kr(), i = Rt(n), s = (a) => {
    var o = D1();
    K(() => X(o, "src", l(r))), $(a, o);
  };
  le(i, (a) => {
    l(r) && a(s);
  }), $(e, n), gt();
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
function ji(e, t, r = 82, n = 88) {
  const i = jo(), s = 4, a = Math.max(s, i.width - r - s), o = Math.max(s, i.height - n - s);
  return {
    x: Math.round(Math.max(s, Math.min(a, e))),
    y: Math.round(Math.max(s, Math.min(o, t)))
  };
}
function ap(e, t) {
  const r = jo(), n = 82, i = 88, s = Math.max(1, Math.floor((r.width - 36 + 12) / 94)), a = Math.max(1, Math.floor((r.height - 36 + 12) / 100)), o = {};
  return e.forEach((c, u) => {
    let f = 18, d = 18;
    t === "right" ? (f = r.width - 18 - n - Math.floor(u / a) * 94, d = 18 + u % a * 100) : t === "left" ? (f = 18 + Math.floor(u / a) * 94, d = 18 + u % a * 100) : (f = 18 + u % s * 94, d = 18 + Math.floor(u / s) * 100), o[c] = ji(f, d, n, i);
  }), o;
}
function L1(e, t) {
  const r = {}, n = [], i = [];
  for (const d of e) {
    const h = t?.[d];
    if (h && Number.isFinite(Number(h.x)) && Number.isFinite(Number(h.y))) {
      const p = ji(Number(h.x), Number(h.y));
      r[d] = p, n.push(p);
    } else i.push(d);
  }
  if (!Object.keys(r).length) return ap(e, "left");
  if (!i.length) return r;
  const s = jo(), a = 94, o = 100, c = Math.max(1, Math.floor((s.width - 36 + 12) / a)), u = Math.max(1, Math.floor((s.height - 36 + 12) / o)), f = (d, h) => n.some((p) => Math.abs(p.x - d) < 82 * 0.7 && Math.abs(p.y - h) < 88 * 0.7);
  for (const d of i) {
    let h = null;
    for (let g = 0; g < 3 && !h; g++) for (let v = 0; v < c * u; v++) {
      let y = 0, S = 0;
      g === 0 ? (y = Math.floor(v / u), S = v % u) : g === 1 ? (S = Math.floor(v / c), y = v % c) : (y = (Math.floor(v / u) + 1) % c, S = v % u);
      const _ = 18 + y * a, E = 18 + S * o;
      if (!(_ + 82 > s.width || E + 88 > s.height) && !f(_, E)) {
        h = {
          x: _,
          y: E
        };
        break;
      }
    }
    const p = h || ji(18 + c * a, 18), m = ji(p.x, p.y);
    r[d] = m, n.push(m);
  }
  return r;
}
var R1 = /* @__PURE__ */ U('<button><span class="os-app-icon"><!></span> <small> </small></button>'), F1 = /* @__PURE__ */ U('<img class="os-desktop-file-image" alt="" draggable="false"/>'), $1 = /* @__PURE__ */ U('<button><span class="os-app-icon os-desktop-vfs-icon"><!></span> <small> </small></button>'), j1 = /* @__PURE__ */ U('<div class="os-desktop-icons"><!> <!></div>');
function H1(e, t) {
  vt(t, !0);
  const r = /* @__PURE__ */ xe(() => t.controller.desktopIconIds);
  let n = /* @__PURE__ */ Z(null), i = /* @__PURE__ */ Z(Be({})), s = /* @__PURE__ */ Z(null), a = null, o = null, c;
  function u(_, E) {
    return l(r).every((x) => _[x] && E[x] && _[x].x === E[x].x && _[x].y === E[x].y);
  }
  Kt(() => {
    const _ = L1(l(r), t.controller.iconPositions);
    u(_, l(i)) || b(i, _, !0);
  }), Kt(() => {
    t.controller.prefs.zoomLevel, requestAnimationFrame(() => {
      l(s) || g();
    });
  });
  function f(_) {
    b(i, _, !0), t.controller.saveIconPositions(_);
  }
  function d(_, E) {
    if (_.button !== 0) return;
    _.stopPropagation();
    const x = l(i)[E] || {
      x: 18,
      y: 18
    };
    b(s, {
      id: E,
      pointerId: _.pointerId,
      startX: _.clientX,
      startY: _.clientY,
      originX: x.x,
      originY: x.y,
      moved: !1
    }, !0), b(n, E, !0);
    try {
      _.currentTarget.setPointerCapture(_.pointerId);
    } catch {
    }
  }
  function h(_) {
    if (!l(s) || _.pointerId !== l(s).pointerId) return;
    const E = t.controller.uiScale || 1, x = (_.clientX - l(s).startX) / E, O = (_.clientY - l(s).startY) / E;
    if (!l(s).moved && Math.hypot(x, O) < 5) return;
    l(s).moved || (b(s, {
      ...l(s),
      moved: !0
    }, !0), a = l(s).id), _.preventDefault();
    const I = ji(l(s).originX + x, l(s).originY + O, 82, 88);
    b(i, {
      ...l(i),
      [l(s).id]: I
    }, !0);
  }
  function p(_) {
    if (!l(s) || _.pointerId !== l(s).pointerId) return;
    const E = l(s);
    b(s, null), b(n, null);
    try {
      _.currentTarget.releasePointerCapture(_.pointerId);
    } catch {
    }
    E.moved && (f({ ...l(i) }), o = setTimeout(() => {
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
    for (const E of l(r)) {
      const x = l(i)[E] || {
        x: 18,
        y: 18
      };
      _[E] = ji(x.x, x.y, 82, 88);
    }
    u(_, l(i)) || f(_);
  }
  sr(() => {
    window.addEventListener("resize", g);
  }), Xi(() => {
    window.removeEventListener("resize", g), o && clearTimeout(o);
  });
  var v = j1(), y = A(v);
  Ge(y, 17, () => t.controller.desktopApps, (_) => _.id, (_, E) => {
    const x = /* @__PURE__ */ xe(() => l(i)[l(E).id] || {
      x: 18,
      y: 18
    });
    var O = R1();
    let I;
    var j = A(O), R = A(j);
    yi(R, { get app() {
      return l(E);
    } }), k(j);
    var H = w(j, 2), q = C(H, !0);
    k(O), K(() => {
      I = Ve(O, 1, "os-desktop-icon", null, I, { dragging: l(n) === l(E).id }), X(O, "data-desktop-app", l(E).id), Ln(O, `left:${l(x).x}px;top:${l(x).y}px`), X(O, "aria-label", l(E).name), X(j, "data-app-icon", l(E).id), D(q, l(E).name);
    }), z("pointerdown", O, (de) => d(de, l(E).id)), z("pointermove", O, h), z("pointerup", O, p), Vt("pointercancel", O, p), Vt("dragstart", O, (de) => de.preventDefault()), z("dblclick", O, () => m(l(E).id)), $(_, O);
  });
  var S = w(y, 2);
  Ge(S, 17, () => t.controller.desktopVfsItems, (_) => _.id, (_, E) => {
    const x = /* @__PURE__ */ xe(() => l(i)[l(E).id] || {
      x: 18,
      y: 18
    }), O = /* @__PURE__ */ xe(() => l(E).kind === "app" ? t.controller.appFor(l(E).appId || "") : void 0);
    var I = $1();
    let j;
    var R = A(I), H = A(R), q = (ie) => {
      yi(ie, { get app() {
        return l(O);
      } });
    }, de = (ie) => {
      var se = F1();
      K((he) => X(se, "src", he), [() => ci(l(E).name)]), $(ie, se);
    };
    le(H, (ie) => {
      l(O) ? ie(q) : ie(de, -1);
    }), k(R);
    var re = w(R, 2), L = C(re, !0);
    k(I), K(() => {
      j = Ve(I, 1, "os-desktop-icon", null, j, { dragging: l(n) === l(E).id }), X(I, "data-desktop-file", l(E).path), X(I, "data-desktop-kind", l(E).kind), Ln(I, `left:${l(x).x}px;top:${l(x).y}px`), X(I, "aria-label", l(E).name), X(R, "data-app-icon", l(E).kind === "app" ? l(E).appId : l(E).id), D(L, l(E).name);
    }), z("pointerdown", I, (ie) => d(ie, l(E).id)), z("pointermove", I, h), z("pointerup", I, p), Vt("pointercancel", I, p), Vt("dragstart", I, (ie) => ie.preventDefault()), z("dblclick", I, () => {
      t.controller.openDesktopItem(l(E));
    }), $(_, I);
  }), k(v), ct(v, (_) => c = _, () => c), $(e, v), gt();
}
Dt([
  "pointerdown",
  "pointermove",
  "pointerup",
  "dblclick"
]);
var B1 = /* @__PURE__ */ U('<iframe class="hummingweb-app-frame" title="HummingWeb Browser" loading="eager" allow="fullscreen; autoplay; clipboard-read; clipboard-write"></iframe>');
function W1(e, t) {
  vt(t, !0);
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
  Kt(() => {
    t.controller.prefs.theme, a();
  }), sr(() => {
    M1(t.win.id, s), window.addEventListener("message", o);
  }), Xi(() => {
    N1(t.win.id), window.removeEventListener("message", o);
    try {
      r && (r.src = "about:blank");
    } catch {
    }
  });
  var c = B1();
  X(c, "src", `./assets/apps/HummingWeb/index.html?v=${n}`), ct(c, (u) => r = u, () => r), Vt("load", c, a), Ha(c), $(e, c), gt();
}
var U1 = /* @__PURE__ */ U('<span class="files-crumb-sep">›</span>'), Z1 = /* @__PURE__ */ U('<!> <button type="button" class="files-crumb"> </button>', 1), q1 = /* @__PURE__ */ U('<button type="button" class="files-nav" data-files-up="" title="Up one folder">↑</button> <div class="files-pathbar" aria-label="Current folder"></div>', 1), G1 = /* @__PURE__ */ U('<strong class="files-view-title"> </strong>'), V1 = /* @__PURE__ */ U('<input class="files-filter" type="search" placeholder="Find in folder" aria-label="Find in folder"/> <button type="button" data-files-new-file="">+ File</button> <button type="button" data-files-new-folder="">+ Folder</button> <button type="button" data-files-import="">Import</button> <input type="file" multiple="" hidden=""/>', 1), K1 = /* @__PURE__ */ U('<div class="files-create-bar"><span> <b> </b></span> <input data-files-create-input="" type="text"/> <button type="button" class="editor-save" data-files-create-confirm="">Create</button> <button type="button">Cancel</button></div>'), Da = /* @__PURE__ */ U('<button type="button"><span class="files-nav-icon"><img alt="" draggable="false"/></span><span> </span></button>'), J1 = /* @__PURE__ */ U('<div class="files-network" data-files-network=""><img class="files-network-icon" alt="" draggable="false"/> <h3> </h3> <dl><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Connection</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>Secure context</dt><dd> </dd></div></dl></div>'), Y1 = /* @__PURE__ */ U('<button type="button"><img class="files-recent-icon" alt="" draggable="false"/> <span><b> </b><small> </small></span></button>'), X1 = /* @__PURE__ */ U('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>No recent locations yet</b><small>Folders you open will appear here.</small></div>'), Q1 = /* @__PURE__ */ U('<div class="files-recent-locations"><!></div>'), eS = /* @__PURE__ */ U('<div class="files-empty"><span class="files-spinner"></span><b>Loading folders and files…</b></div>'), tS = /* @__PURE__ */ U('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>Could not list this folder.</b><small> </small></div>'), rS = /* @__PURE__ */ U('<button type="button"><span class="files-tile-icon"><img class="files-file-icon" alt="" draggable="false"/></span> <span class="files-tile-name"> </span></button>'), Lf = /* @__PURE__ */ U('<div class="files-grid"></div>'), nS = /* @__PURE__ */ U('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>Wastebin is empty</b><small>Deleted files appear here.</small></div>'), iS = /* @__PURE__ */ U('<img class="files-folder-icon" alt="" draggable="false"/>'), sS = /* @__PURE__ */ U('<img class="files-thumb" alt="" draggable="false"/>'), aS = /* @__PURE__ */ U('<img class="files-file-icon" alt="" draggable="false"/>'), oS = /* @__PURE__ */ U('<button type="button"><span class="files-tile-icon"><!></span> <span class="files-tile-name"> </span></button>'), lS = /* @__PURE__ */ U('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/> <b> </b> <small> </small></div>'), cS = /* @__PURE__ */ U('<img class="files-detail-folder" alt="" draggable="false"/>'), uS = /* @__PURE__ */ U('<img class="files-detail-image"/>'), fS = /* @__PURE__ */ U('<small class="files-detail-note">Image preview is not available.</small>'), dS = /* @__PURE__ */ U('<img class="files-detail-file" alt="" draggable="false"/> <!>', 1), hS = /* @__PURE__ */ U("<div><dt>Size</dt><dd> </dd></div>"), pS = /* @__PURE__ */ U("<div><dt>Modified</dt><dd> </dd></div>"), mS = /* @__PURE__ */ U('<button type="button" data-files-download="">Download</button>'), vS = /* @__PURE__ */ U('<div class="files-detail-preview"><!></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Type</dt><dd> </dd></div> <!> <div><dt>Storage</dt><dd> </dd></div> <!></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-files-open=""> </button> <!> <button type="button" class="danger" data-files-delete="">Delete</button></div>', 1), gS = /* @__PURE__ */ U('<div class="files-detail-preview"><img class="files-detail-file" alt="" draggable="false"/></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Deleted</dt><dd> </dd></div> <div><dt>Size</dt><dd> </dd></div></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-trash-restore="">Restore</button> <button type="button" class="danger" data-trash-delete="">Delete forever</button></div>', 1), wS = /* @__PURE__ */ U('<div class="files-details" data-files-details=""><!></div>'), bS = /* @__PURE__ */ U('<div class="files-viewer-backdrop" role="presentation"><section class="files-viewer" role="dialog" aria-modal="true"><header><b> </b> <button type="button" data-files-viewer-close="">Close</button></header> <div class="files-viewer-body"><img/></div> <footer><small> </small> <button type="button" data-files-viewer-download="">Download</button></footer></section></div>'), _S = /* @__PURE__ */ U('<div class="files-app files-browser"><div class="files-toolbar"><div class="files-breadcrumb"><button type="button" class="files-nav" data-files-back="" title="Back">‹</button> <button type="button" class="files-nav" data-files-forward="" title="Forward">›</button> <!></div> <div class="files-toolbar-actions"><!> <button type="button" class="files-icon-button" data-files-refresh="" title="Refresh">⟳</button> <button type="button" class="files-icon-button" data-files-open-files-home="" title="Home">⌂</button></div></div> <!> <div class="files-content files-dolphin"><aside class="files-sidebar"><b>Places</b> <!> <button type="button" data-files-place="trash"><span class="files-nav-icon"><img alt="" draggable="false"/></span><span> </span></button> <b>Remote</b> <!> <b>Recent</b> <!> <b>Devices</b> <!> <div class="files-sidebar-foot"><small>Storage</small> <em> </em></div></aside> <section class="files-main"><div class="files-stage"><!></div> <!></section></div> <div class="files-foot"><span><!></span> <span> </span></div> <!></div>');
function yS(e, t) {
  vt(t, !0);
  const r = "./assets/apps/Files/img/", n = {
    [nt]: "home.png",
    [nt + "/Desktop"]: "desktop.png",
    [nt + "/Documents"]: "documents.png",
    [nt + "/Downloads"]: "downloads.png",
    [nt + "/Music"]: "music.png",
    [nt + "/Pictures"]: "pictures.png",
    [nt + "/Videos"]: "videos.png"
  };
  function i(T) {
    return r + (n[Ke(T || "/home/hummingbird")] || "folder.png");
  }
  function s(T) {
    return r + T + ".png";
  }
  const a = [
    {
      id: "home",
      label: "Home",
      icon: "home",
      image: i(nt),
      path: nt
    },
    {
      id: "desktop",
      label: "Desktop",
      icon: "desktop",
      image: i(nt + "/Desktop"),
      path: nt + "/Desktop"
    },
    {
      id: "documents",
      label: "Documents",
      icon: "documents",
      image: i(nt + "/Documents"),
      path: nt + "/Documents"
    },
    {
      id: "downloads",
      label: "Downloads",
      icon: "downloads",
      image: i(nt + "/Downloads"),
      path: nt + "/Downloads"
    },
    {
      id: "music",
      label: "Music",
      icon: "music",
      image: i(nt + "/Music"),
      path: nt + "/Music"
    },
    {
      id: "pictures",
      label: "Pictures",
      icon: "pictures",
      image: i(nt + "/Pictures"),
      path: nt + "/Pictures"
    },
    {
      id: "videos",
      label: "Videos",
      icon: "videos",
      image: i(nt + "/Videos"),
      path: nt + "/Videos"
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
  let u = /* @__PURE__ */ Z(Be(nt)), f = /* @__PURE__ */ Z(""), d = /* @__PURE__ */ Z("home"), h = /* @__PURE__ */ Z(Be([])), p = /* @__PURE__ */ Z(Be([])), m = /* @__PURE__ */ Z(Be([])), g = /* @__PURE__ */ Z(!1), v = /* @__PURE__ */ Z(""), y = /* @__PURE__ */ Z(""), S = /* @__PURE__ */ Z(null), _ = /* @__PURE__ */ Z(Be({})), E = /* @__PURE__ */ Z(Be({})), x = /* @__PURE__ */ Z(null), O = /* @__PURE__ */ Z(null), I = /* @__PURE__ */ Z(Be([nt])), j = /* @__PURE__ */ Z(0), R = /* @__PURE__ */ Z(""), H = /* @__PURE__ */ Z(""), q = /* @__PURE__ */ Z(void 0), de = /* @__PURE__ */ Z(void 0), re = 0, L = 0, ie = [], se = 0, he = 0, Te = !1;
  const G = /* @__PURE__ */ xe(() => l(h).find((T) => T.key === l(S)) || null), Y = /* @__PURE__ */ xe(() => l(p).find((T) => "trash:" + T.id === l(S)) || null), _e = /* @__PURE__ */ xe(() => l(y).trim() ? l(h).filter((T) => T.name.toLowerCase().includes(l(y).trim().toLowerCase())) : l(h)), Ae = /* @__PURE__ */ xe(() => l(j) > 0), ke = /* @__PURE__ */ xe(() => l(j) < l(I).length - 1), Ne = /* @__PURE__ */ xe(() => l(f) === ""), ce = /* @__PURE__ */ xe(() => ue(l(u), l(f))), Se = /* @__PURE__ */ xe(() => t.controller.networkInfo), Pe = /* @__PURE__ */ xe(() => [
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
      image: i(go),
      path: go
    },
    {
      id: "root",
      label: "Root file system",
      icon: "root",
      image: s("root"),
      path: "/"
    }
  ]), Ue = /* @__PURE__ */ xe(() => {
    const T = Ke(l(u)).split("/").filter(Boolean), N = [{
      label: "/",
      path: "/"
    }];
    let B = "";
    for (const ee of T)
      B += "/" + ee, N.push({
        label: ee,
        path: B
      });
    return N;
  });
  function ue(T, N) {
    if (N === "network") return "Network";
    if (N === "recent-files") return "Recent Files";
    if (N === "recent-locations") return "Recent Locations";
    if (N === "trash") return "Wastebin";
    const B = Ke(T);
    if (B === "/home/hummingbird") return "Home";
    const ee = a.find((pe) => pe.path === B);
    return ee ? ee.label : B === "/home/hummingbird/Workspace" ? "Workspace" : B === "/" ? "Root file system" : B;
  }
  function Ee(T) {
    const N = Ke(T);
    return [...a, ...l(Pe)].find((B) => B.path === N)?.id || "";
  }
  function Ze() {
    for (const T of ie) try {
      URL.revokeObjectURL(T);
    } catch {
    }
    ie = [];
  }
  function He() {
    L += 1, Ze(), b(_, {}, !0), b(E, {}, !0), b(x, null), b(O, null);
  }
  async function it(T) {
    try {
      if (T.source === "terminal") {
        const pe = await Vi(t.controller, T);
        if (pe.startsWith("data:image/")) return pe;
        const fe = new Blob([pe], { type: ft(T.name) || "image/svg+xml" });
        if (fe.size > 8388608) return null;
        const me = URL.createObjectURL(fe);
        return ie.push(me), me;
      }
      const N = await bo(t.controller, T);
      if (N.size > 8388608) return null;
      const B = N.type ? N : new Blob([N], { type: ft(T.name) || "application/octet-stream" }), ee = URL.createObjectURL(B);
      return ie.push(ee), ee;
    } catch {
      return null;
    }
  }
  function pt(T) {
    if (b(E, {
      ...l(E),
      [T]: !0
    }, !0), l(_)[T]) {
      const N = { ...l(_) };
      try {
        URL.revokeObjectURL(N[T]);
      } catch {
      }
      delete N[T], b(_, N, !0);
    }
    l(G)?.key === T && b(x, null), l(O)?.entry.key === T && (b(O, null), t.controller.showToast("Could not show that image.", "error"));
  }
  async function M(T) {
    if (T.kind !== "file" || !Fr(T)) return null;
    if (l(_)[T.key] && !l(E)[T.key]) return l(_)[T.key];
    if (l(E)[T.key]) return null;
    if ((T.size || 0) > 8388608)
      return b(E, {
        ...l(E),
        [T.key]: !0
      }, !0), null;
    const N = await it(T);
    return Te ? null : N ? (b(_, {
      ...l(_),
      [T.key]: N
    }, !0), N) : (b(E, {
      ...l(E),
      [T.key]: !0
    }, !0), null);
  }
  async function ae(T) {
    const N = l(h).filter((B) => B.kind === "file" && Fr(B));
    for (const B of N) {
      if (T !== re) return;
      await M(B);
    }
  }
  async function ye(T) {
    const N = ++re;
    He(), b(g, !0), b(v, ""), T || b(S, null);
    try {
      if (l(f) === "trash")
        b(p, sa(t.controller), !0), b(h, [], !0);
      else if (l(f) === "recent-locations")
        b(m, tc(t.controller), !0), b(h, [], !0);
      else if (l(f) === "recent-files")
        b(h, await k1(t.controller), !0), b(p, [], !0);
      else if (l(f) === "network")
        b(h, [], !0), b(p, [], !0);
      else {
        const B = await Qh(t.controller, l(u));
        if (N !== re) return;
        b(h, B, !0), b(p, [], !0);
      }
      b(p, sa(t.controller), !0), b(m, tc(t.controller), !0);
    } catch (B) {
      if (N !== re) return;
      b(v, B instanceof Error ? B.message : String(B), !0), b(h, [], !0);
    } finally {
      N === re && b(g, !1);
    }
    if (N === re) {
      if (T) {
        const B = l(h).find((ee) => ee.name === T);
        if (B && (b(S, B.key, !0), Fr(B))) {
          const ee = await M(B);
          l(S) === B.key && b(x, ee, !0);
        }
      } else if (l(S)) {
        const B = l(h).find((ee) => ee.key === l(S));
        B ? Fr(B) && b(x, await M(B), !0) : b(S, null);
      }
      ae(N);
    }
  }
  async function P(T, N = {}) {
    const B = Ke(T);
    b(f, ""), b(u, B, !0), b(y, ""), b(R, ""), b(S, null), b(d, N.activeId !== void 0 ? N.activeId : Ee(B), !0), N.record !== !1 && (b(I, [...l(I).slice(0, l(j) + 1), B], !0), b(j, l(I).length - 1), y1(t.controller, B)), t.controller.setWindowTitle(t.win.id, "Files — " + ue(B, "")), await ye(N.selectName);
  }
  async function V(T) {
    const N = l(j) + T;
    N < 0 || N >= l(I).length || (b(j, N), await P(l(I)[N], {
      record: !1,
      activeId: Ee(l(I)[N])
    }));
  }
  async function ge() {
    l(u) !== "/" && await P(Hn(l(u)));
  }
  async function Ce(T) {
    if (b(d, T.id, !0), T.special) {
      b(f, T.special, !0), b(S, null), b(y, ""), b(R, ""), t.controller.setWindowTitle(t.win.id, "Files — " + ue(l(u), T.special)), await ye();
      return;
    }
    T.path && await P(T.path, { activeId: T.id });
  }
  async function rt(T) {
    if (b(S, T.key, !0), b(v, ""), Fr(T)) {
      const N = l(_)[T.key] || await M(T);
      l(S) === T.key && b(x, N || null, !0);
    } else b(x, null);
  }
  async function Fe(T) {
    if (T.kind === "dir") {
      await P(T.path);
      return;
    }
    if (await rt(T), Cf(T)) {
      t.controller.openTextEditor({
        name: T.name,
        path: T.path,
        source: T.source,
        workspaceId: T.workspaceId,
        mime: T.mime
      });
      return;
    }
    if (Fr(T)) {
      const N = l(_)[T.key] || await M(T);
      N ? b(O, {
        entry: T,
        url: N
      }, !0) : t.controller.showToast("Could not show that image.", "error");
      return;
    }
    t.controller.showToast(zf(T.name, T.kind) + " cannot be opened in the text editor.");
  }
  function st(T) {
    l(Ne) && (b(R, T, !0), b(H, T === "file" ? "untitled.txt" : "New folder", !0), requestAnimationFrame(() => {
      try {
        l(q)?.focus(), l(q)?.select();
      } catch {
      }
    }));
  }
  async function Mt() {
    const T = l(H).trim();
    if (!T || T === "." || T === ".." || /[\\/]/.test(T)) {
      t.controller.showToast("Enter a valid name without slashes.", "error");
      return;
    }
    const N = wo(l(u), T), B = l(R);
    try {
      if (B === "folder")
        await m1(t.controller, N), b(R, ""), b(H, ""), await ye(T), t.controller.showToast("Created folder " + T);
      else {
        const ee = await tp(t.controller, N, "");
        b(R, ""), b(H, ""), await ye(T), t.controller.openTextEditor({
          name: ee.name,
          path: ee.path,
          source: ee.source,
          workspaceId: ee.workspaceId,
          mime: ee.mime
        });
      }
    } catch (ee) {
      t.controller.showToast("Could not create " + T + ": " + (ee instanceof Error ? ee.message : String(ee)), "error");
    }
  }
  function ar() {
    b(R, ""), b(H, "");
  }
  async function gn(T) {
    const N = T.currentTarget, B = Array.from(N.files || []);
    if (!B.length) return;
    if (!l(Ne)) {
      t.controller.showToast("Open a folder before importing files.", "error"), N.value = "";
      return;
    }
    let ee = 0;
    for (const pe of B) try {
      const fe = wo(l(u), pe.name);
      l(u) === "/home/hummingbird/Workspace" ? await t.controller.importWorkspaceFile(pe) : pe.type.startsWith("text/") || jn(pe.name) ? await _i(t.controller, { path: fe }, await pe.text()) : await ep(t.controller, fe, pe), ee += 1;
    } catch (fe) {
      t.controller.showToast("Could not import " + pe.name + ": " + (fe instanceof Error ? fe.message : String(fe)), "error");
    }
    N.value = "", ee && (await ye(), t.controller.showToast("Imported " + ee + " file" + (ee === 1 ? "" : "s")));
  }
  async function Cr(T) {
    try {
      const N = await bo(t.controller, T);
      t.controller.downloadBlob(T.name, N);
    } catch (N) {
      t.controller.showToast("Could not download " + T.name + ": " + (N instanceof Error ? N.message : String(N)), "error");
    }
  }
  async function or(T) {
    const N = T.kind === "dir";
    if (await t.controller.confirm({
      title: "Delete " + T.name + "?",
      message: N ? "This folder and everything inside it will be removed." : "The file will be moved to the Wastebin when possible.",
      confirmLabel: "Delete",
      danger: !0
    }))
      try {
        let B = !1;
        N || (B = await w1(t.controller, T)), B || await rp(t.controller, T), l(S) === T.key && b(S, null), await ye(), t.controller.showToast(B ? "Moved to Wastebin: " + T.name : "Deleted " + T.name);
      } catch (B) {
        t.controller.showToast("Could not delete " + T.name + ": " + (B instanceof Error ? B.message : String(B)), "error");
      }
  }
  async function at() {
    if (l(G)) {
      await Fe(l(G));
      return;
    }
    l(Y) && await yt(l(Y));
  }
  async function yt(T) {
    try {
      await b1(t.controller, T), b(S, null), await ye(), t.controller.showToast("Restored " + T.name);
    } catch (N) {
      t.controller.showToast("Could not restore " + T.name + ": " + (N instanceof Error ? N.message : String(N)), "error");
    }
  }
  async function Q(T) {
    await t.controller.confirm({
      title: "Delete " + T.name + " forever?",
      message: "This cannot be undone.",
      confirmLabel: "Delete forever",
      danger: !0
    }) && (await _1(t.controller, T), b(S, null), await ye(), t.controller.showToast("Deleted " + T.name));
  }
  async function ve(T) {
    const N = Ke(T.path || "/home/hummingbird");
    await P(N, {
      activeId: Ee(N),
      selectName: T.selectName
    });
  }
  sr(() => {
    se = t.controller.systemFilesVersion;
    const T = t.controller.filesOpenRequest;
    T ? (he = T.id, ve(T)) : (t.controller.setWindowTitle(t.win.id, "Files — Home"), ye());
  }), Kt(() => {
    const T = t.controller.systemFilesVersion;
    T !== se && (se = T, ye(l(G)?.name));
  }), Kt(() => {
    const T = t.controller.filesOpenRequest;
    !T || T.id === he || (he = T.id, ve(T));
  }), Xi(() => {
    Te = !0, re += 1, L += 1, Ze();
  });
  var qe = _S(), At = A(qe), kt = A(At), Ye = A(kt), Yt = w(Ye, 2), Gn = w(Yt, 2), vr = (T) => {
    var N = q1(), B = Rt(N), ee = w(B, 2);
    Ge(ee, 23, () => l(Ue), (pe) => pe.path, (pe, fe, me) => {
      var ze = Z1(), Ie = Rt(ze), Oe = (ot) => {
        var mt = U1();
        $(ot, mt);
      };
      le(Ie, (ot) => {
        l(me) > 0 && ot(Oe);
      });
      var Qe = w(Ie, 2), Et = C(Qe, !0);
      K(() => {
        X(Qe, "data-files-crumb", l(fe).path), D(Et, l(fe).label);
      }), z("click", Qe, () => {
        P(l(fe).path);
      }), $(pe, ze);
    }), k(ee), K(() => B.disabled = l(u) === "/"), z("click", B, () => {
      ge();
    }), $(T, N);
  }, Vn = (T) => {
    var N = G1(), B = C(N, !0);
    K(() => D(B, l(ce))), $(T, N);
  };
  le(Gn, (T) => {
    l(f) === "" ? T(vr) : T(Vn, -1);
  }), k(kt);
  var wn = w(kt, 2), Ai = A(wn), ha = (T) => {
    var N = V1(), B = Rt(N);
    dt(B);
    var ee = w(B, 2), pe = w(ee, 2), fe = w(pe, 2), me = w(fe, 2);
    ct(me, (ze) => b(de, ze), () => l(de)), K(() => {
      ee.disabled = !l(Ne), pe.disabled = !l(Ne), fe.disabled = !l(Ne);
    }), Xr(B, () => l(y), (ze) => b(y, ze)), z("click", ee, () => st("file")), z("click", pe, () => st("folder")), z("click", fe, () => l(de)?.click()), z("change", me, gn), $(T, N);
  };
  le(Ai, (T) => {
    l(f) === "" && T(ha);
  });
  var Kn = w(Ai, 2), ts = w(Kn, 2);
  k(wn), k(At);
  var Dr = w(At, 2), rs = (T) => {
    var N = K1(), B = A(N), ee = A(B), pe = w(ee), fe = C(pe, !0);
    k(B);
    var me = w(B, 2);
    dt(me), ct(me, (Oe) => b(q, Oe), () => l(q));
    var ze = w(me, 2), Ie = w(ze, 2);
    k(N), K(() => {
      D(ee, `${l(R) === "file" ? "New file in" : "New folder in"} `), D(fe, l(u)), X(me, "aria-label", l(R) === "file" ? "New file name" : "New folder name");
    }), z("keydown", me, (Oe) => {
      Oe.key === "Enter" && (Oe.preventDefault(), Mt()), Oe.key === "Escape" && ar();
    }), Xr(me, () => l(H), (Oe) => b(H, Oe)), z("click", ze, () => {
      Mt();
    }), z("click", Ie, ar), $(T, N);
  };
  le(Dr, (T) => {
    l(R) && l(Ne) && T(rs);
  });
  var Jn = w(Dr, 2), Yn = A(Jn), Ei = w(A(Yn), 2);
  Ge(Ei, 17, () => a, (T) => T.id, (T, N) => {
    var B = Da(), ee = A(B), pe = C(ee), fe = w(ee), me = C(fe, !0);
    k(B), K(() => {
      Ve(B, 1, Gt(l(d) === l(N).id ? "active" : "")), X(B, "data-files-place", l(N).id), X(pe, "src", l(N).image), D(me, l(N).label);
    }), z("click", B, () => {
      Ce(l(N));
    }), $(T, B);
  });
  var rn = w(Ei, 2), Ti = A(rn), pa = C(Ti), Ii = w(Ti), ma = C(Ii);
  k(rn);
  var Oi = w(rn, 4);
  Ge(Oi, 17, () => o, (T) => T.id, (T, N) => {
    var B = Da(), ee = A(B), pe = C(ee), fe = w(ee), me = C(fe, !0);
    k(B), K(() => {
      Ve(B, 1, Gt(l(d) === l(N).id ? "active" : "")), X(B, "data-files-place", l(N).id), X(pe, "src", l(N).image), D(me, l(N).label);
    }), z("click", B, () => {
      Ce(l(N));
    }), $(T, B);
  });
  var Pi = w(Oi, 4);
  Ge(Pi, 17, () => c, (T) => T.id, (T, N) => {
    var B = Da(), ee = A(B), pe = C(ee), fe = w(ee), me = C(fe, !0);
    k(B), K(() => {
      Ve(B, 1, Gt(l(d) === l(N).id ? "active" : "")), X(B, "data-files-place", l(N).id), X(pe, "src", l(N).image), D(me, l(N).label);
    }), z("click", B, () => {
      Ce(l(N));
    }), $(T, B);
  });
  var Mi = w(Pi, 4);
  Ge(Mi, 17, () => l(Pe), (T) => T.id, (T, N) => {
    var B = Da(), ee = A(B), pe = C(ee), fe = w(ee), me = C(fe, !0);
    k(B), K(() => {
      Ve(B, 1, Gt(l(d) === l(N).id ? "active" : "")), X(B, "data-files-place", l(N).id), X(pe, "src", l(N).image), D(me, l(N).label);
    }), z("click", B, () => {
      Ce(l(N));
    }), $(T, B);
  });
  var ns = w(Mi, 2), va = w(A(ns), 2), Ho = C(va, !0);
  k(ns), k(Yn);
  var is = w(Yn, 2), Xn = A(is), ss = A(Xn), as = (T) => {
    var N = J1(), B = A(N), ee = w(B, 2), pe = C(ee, !0), fe = w(ee, 2), me = A(fe), ze = w(A(me)), Ie = C(ze, !0);
    k(me);
    var Oe = w(me, 2), Qe = w(A(Oe)), Et = C(Qe, !0);
    k(Oe);
    var ot = w(Oe, 2), mt = w(A(ot)), et = C(mt, !0);
    k(ot);
    var tt = w(ot, 2), $t = w(A(tt)), Wt = C($t, !0);
    k(tt);
    var Ut = w(tt, 2), sn = w(A(Ut)), an = C(sn, !0);
    k(Ut), k(fe), k(N), K((Lr) => {
      X(B, "src", Lr), D(pe, l(Se).online ? "Network is online" : "Network is offline"), D(Ie, l(Se).protocol), D(Et, l(Se).host || "Local device"), D(et, l(Se).proxy), D(Wt, l(Se).webSocket), D(an, l(Se).secure ? "Yes" : "No");
    }, [() => s("network")]), $(T, N);
  }, ga = (T) => {
    var N = Q1(), B = A(N), ee = (fe) => {
      var me = Kr(), ze = Rt(me);
      Ge(ze, 16, () => l(m), (Ie) => Ie, (Ie, Oe) => {
        var Qe = Y1(), Et = A(Qe), ot = w(Et, 2), mt = A(ot), et = C(mt, !0), tt = w(mt), $t = C(tt, !0);
        k(ot), k(Qe), K((Wt, Ut) => {
          X(Qe, "data-files-recent-location", Oe), X(Et, "src", Wt), D(et, Ut), D($t, Oe);
        }, [() => s("recent-locations"), () => ue(Oe, "")]), z("click", Qe, () => {
          P(Oe);
        }), $(Ie, Qe);
      }), $(fe, me);
    }, pe = (fe) => {
      var me = X1(), ze = A(me);
      Jr(2), k(me), K((Ie) => X(ze, "src", Ie), [() => s("recent-locations")]), $(fe, me);
    };
    le(B, (fe) => {
      l(m).length ? fe(ee) : fe(pe, -1);
    }), k(N), $(T, N);
  }, os = (T) => {
    var N = eS();
    $(T, N);
  }, ls = (T) => {
    var N = tS(), B = A(N), ee = w(B, 2), pe = C(ee, !0);
    k(N), K((fe) => {
      X(B, "src", fe), D(pe, l(v));
    }, [() => ci("unknown.bin")]), $(T, N);
  }, cs = (T) => {
    var N = Kr(), B = Rt(N), ee = (fe) => {
      var me = Lf();
      Ge(me, 21, () => l(p), (ze) => ze.id, (ze, Ie) => {
        var Oe = rS();
        let Qe;
        var Et = A(Oe), ot = C(Et), mt = w(Et, 2), et = C(mt, !0);
        k(Oe), K((tt) => {
          Qe = Ve(Oe, 1, "files-tile", null, Qe, { selected: l(S) === "trash:" + l(Ie).id }), X(Oe, "data-trash-item", l(Ie).id), X(Oe, "title", l(Ie).originalPath), X(ot, "src", tt), D(et, l(Ie).name);
        }, [() => ci(l(Ie).name)]), z("click", Oe, () => {
          b(S, "trash:" + l(Ie).id);
        }), z("dblclick", Oe, () => {
          yt(l(Ie));
        }), $(ze, Oe);
      }), k(me), $(fe, me);
    }, pe = (fe) => {
      var me = nS(), ze = A(me);
      Jr(2), k(me), K((Ie) => X(ze, "src", Ie), [() => s("trash")]), $(fe, me);
    };
    le(B, (fe) => {
      l(p).length ? fe(ee) : fe(pe, -1);
    }), $(T, N);
  }, us = (T) => {
    var N = Lf();
    Ge(N, 21, () => l(_e), (B) => B.key, (B, ee) => {
      var pe = oS();
      let fe;
      var me = A(pe), ze = A(me), Ie = (et) => {
        var tt = iS();
        K(($t) => X(tt, "src", $t), [() => i(l(ee).path)]), $(et, tt);
      }, Oe = (et) => {
        var tt = sS();
        K(() => X(tt, "src", l(_)[l(ee).key])), Vt("error", tt, () => pt(l(ee).key)), Ha(tt), $(et, tt);
      }, Qe = /* @__PURE__ */ xe(() => Fr(l(ee)) && l(_)[l(ee).key] && !l(E)[l(ee).key]), Et = (et) => {
        var tt = aS();
        K(($t) => X(tt, "src", $t), [() => ci(l(ee).name)]), $(et, tt);
      };
      le(ze, (et) => {
        l(ee).kind === "dir" ? et(Ie) : l(Qe) ? et(Oe, 1) : et(Et, -1);
      }), k(me);
      var ot = w(me, 2), mt = C(ot, !0);
      k(pe), K((et) => {
        fe = Ve(pe, 1, "files-tile", null, fe, { selected: l(ee).key === l(S) }), X(pe, "data-files-entry", l(ee).path), X(pe, "data-files-kind", l(ee).kind), X(pe, "data-files-type", et), X(pe, "title", l(ee).path), D(mt, l(ee).name);
      }, [() => l(ee).kind === "dir" ? "folder" : Xc(l(ee).name)]), z("click", pe, () => {
        rt(l(ee));
      }), z("dblclick", pe, () => {
        Fe(l(ee));
      }), $(B, pe);
    }), k(N), $(T, N);
  }, fs = (T) => {
    var N = lS(), B = A(N), ee = w(B, 2), pe = C(ee, !0), fe = w(ee, 2), me = C(fe, !0);
    k(N), K((ze, Ie, Oe) => {
      X(B, "src", ze), D(pe, Ie), D(me, Oe);
    }, [
      () => i(l(u)),
      () => l(y).trim() ? "No files match this search" : "This folder is empty",
      () => l(y).trim() ? "Try another name." : "Create a file, make a folder, or import files."
    ]), $(T, N);
  };
  le(ss, (T) => {
    l(f) === "network" ? T(as) : l(f) === "recent-locations" ? T(ga, 1) : l(g) ? T(os, 2) : l(v) ? T(ls, 3) : l(f) === "trash" ? T(cs, 4) : l(_e).length ? T(us, 5) : T(fs, -1);
  }), k(Xn);
  var Qn = w(Xn, 2), Bo = (T) => {
    var N = wS(), B = A(N), ee = (fe) => {
      var me = vS(), ze = Rt(me), Ie = A(ze), Oe = (lt) => {
        var Xe = cS();
        K((gr) => X(Xe, "src", gr), [() => i(l(G).path)]), $(lt, Xe);
      }, Qe = (lt) => {
        var Xe = uS();
        K(() => {
          X(Xe, "src", l(x)), X(Xe, "alt", l(G).name);
        }), Vt("error", Xe, () => pt(l(G).key)), Ha(Xe), $(lt, Xe);
      }, Et = /* @__PURE__ */ xe(() => Fr(l(G)) && l(x)), ot = (lt) => {
        var Xe = dS(), gr = Rt(Xe), ni = w(gr, 2), ii = (si) => {
          var Zo = fS();
          $(si, Zo);
        }, Uo = /* @__PURE__ */ xe(() => Fr(l(G)) && l(E)[l(G).key]);
        le(ni, (si) => {
          l(Uo) && si(ii);
        }), K((si) => X(gr, "src", si), [() => ci(l(G).name)]), $(lt, Xe);
      };
      le(Ie, (lt) => {
        l(G).kind === "dir" ? lt(Oe) : l(Et) ? lt(Qe, 1) : lt(ot, -1);
      }), k(ze);
      var mt = w(ze, 2), et = C(mt, !0), tt = w(mt, 2), $t = C(tt, !0), Wt = w(tt, 2), Ut = A(Wt), sn = w(A(Ut)), an = C(sn, !0);
      k(Ut);
      var Lr = w(Ut, 2), bs = (lt) => {
        var Xe = hS(), gr = w(A(Xe)), ni = C(gr, !0);
        k(Xe), K((ii) => D(ni, ii), [() => ec(l(G).size) || "Empty"]), $(lt, Xe);
      };
      le(Lr, (lt) => {
        l(G).kind === "file" && lt(bs);
      });
      var ti = w(Lr, 2), _s = w(A(ti)), ys = C(_s, !0);
      k(ti);
      var ks = w(ti, 2), Ss = (lt) => {
        var Xe = pS(), gr = w(A(Xe)), ni = C(gr, !0);
        k(Xe), K((ii) => D(ni, ii), [() => new Date(l(G).updated).toLocaleDateString()]), $(lt, Xe);
      };
      le(ks, (lt) => {
        l(G).updated && lt(Ss);
      }), k(Wt);
      var zi = w(Wt, 2), ri = A(zi), Ci = C(ri, !0), _a = w(ri, 2), Wo = (lt) => {
        var Xe = mS();
        z("click", Xe, () => {
          Cr(l(G));
        }), $(lt, Xe);
      };
      le(_a, (lt) => {
        l(G).kind === "file" && lt(Wo);
      });
      var ya = w(_a, 2);
      k(zi), K((lt, Xe) => {
        D(et, l(G).name), D($t, l(G).path), D(an, lt), D(ys, l(G).source === "workspace" ? "Workspace" : l(G).backend === "opfs" ? "OPFS" : l(G).backend === "indexeddb" ? "IndexedDB" : "Shared files"), D(Ci, Xe);
      }, [() => l(G).kind === "dir" ? "Folder" : zf(l(G).name, l(G).kind), () => l(G).kind === "dir" ? "Open folder" : Cf(l(G)) ? "Open in Text Editor" : Fr(l(G)) ? "View image" : "Open"]), z("click", ri, () => {
        at();
      }), z("click", ya, () => {
        or(l(G));
      }), $(fe, me);
    }, pe = (fe) => {
      var me = gS(), ze = Rt(me), Ie = C(ze), Oe = w(ze, 2), Qe = C(Oe, !0), Et = w(Oe, 2), ot = C(Et, !0), mt = w(Et, 2), et = A(mt), tt = w(A(et)), $t = C(tt, !0);
      k(et);
      var Wt = w(et, 2), Ut = w(A(Wt)), sn = C(Ut, !0);
      k(Wt), k(mt);
      var an = w(mt, 2), Lr = A(an), bs = w(Lr, 2);
      k(an), K((ti, _s, ys) => {
        X(Ie, "src", ti), D(Qe, l(Y).name), D(ot, l(Y).originalPath), D($t, _s), D(sn, ys);
      }, [
        () => ci(l(Y).name),
        () => new Date(l(Y).deletedAt).toLocaleString(),
        () => ec(l(Y).content.length) || "Empty"
      ]), z("click", Lr, () => {
        yt(l(Y));
      }), z("click", bs, () => {
        Q(l(Y));
      }), $(fe, me);
    };
    le(B, (fe) => {
      l(G) ? fe(ee) : l(Y) && fe(pe, 1);
    }), k(N), $(T, N);
  };
  le(Qn, (T) => {
    (l(G) || l(Y)) && T(Bo);
  }), k(is), k(Jn);
  var ds = w(Jn, 2), ei = A(ds), nn = A(ei), hs = (T) => {
    var N = xr();
    K(() => D(N, `${l(p).length ?? ""} item${l(p).length === 1 ? "" : "s"} in Wastebin`)), $(T, N);
  }, ps = (T) => {
    var N = xr("Network information");
    $(T, N);
  }, wa = (T) => {
    var N = xr();
    K(() => D(N, `${l(h).length ?? ""} recent file${l(h).length === 1 ? "" : "s"}`)), $(T, N);
  }, Ni = (T) => {
    var N = xr();
    K(() => D(N, `${l(m).length ?? ""} recent location${l(m).length === 1 ? "" : "s"}`)), $(T, N);
  }, ms = (T) => {
    var N = xr();
    K(() => D(N, `${l(_e).length ?? ""} item${l(_e).length === 1 ? "" : "s"} in ${l(u) ?? ""}`)), $(T, N);
  };
  le(nn, (T) => {
    l(f) === "trash" ? T(hs) : l(f) === "network" ? T(ps, 1) : l(f) === "recent-files" ? T(wa, 2) : l(f) === "recent-locations" ? T(Ni, 3) : T(ms, -1);
  }), k(ei);
  var vs = w(ei, 2), ba = C(vs, !0);
  k(ds);
  var gs = w(ds, 2), ws = (T) => {
    var N = bS(), B = A(N), ee = A(B), pe = A(ee), fe = C(pe, !0), me = w(pe, 2);
    k(ee);
    var ze = w(ee, 2), Ie = C(ze), Oe = w(ze, 2), Qe = A(Oe), Et = C(Qe, !0), ot = w(Qe, 2);
    k(Oe), k(B), k(N), K(() => {
      X(B, "aria-label", l(O).entry.name), D(fe, l(O).entry.name), X(Ie, "src", l(O).url), X(Ie, "alt", l(O).entry.name), D(Et, l(O).entry.path);
    }), z("click", N, (mt) => {
      mt.target === mt.currentTarget && b(O, null);
    }), z("click", me, () => {
      b(O, null);
    }), Vt("error", Ie, () => pt(l(O).entry.key)), Ha(Ie), z("click", ot, () => {
      l(O) && Cr(l(O).entry);
    }), $(T, N);
  };
  le(gs, (T) => {
    l(O) && T(ws);
  }), k(qe), K((T) => {
    Ye.disabled = !l(Ae), Yt.disabled = !l(ke), Ve(rn, 1, Gt(l(d) === "trash" ? "active" : "")), X(pa, "src", T), D(ma, `Wastebin${l(p).length ? " (" + l(p).length + ")" : ""}`), D(Ho, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), D(ba, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB");
  }, [() => s("trash")]), z("click", Ye, () => {
    V(-1);
  }), z("click", Yt, () => {
    V(1);
  }), z("click", Kn, () => {
    ye(l(G)?.name);
  }), z("click", ts, () => {
    P(nt, { activeId: "home" });
  }), z("click", rn, () => {
    Ce({
      id: "trash",
      label: "Wastebin",
      icon: "trash",
      image: s("trash"),
      special: "trash"
    });
  }), $(e, qe), gt();
}
Dt([
  "click",
  "change",
  "keydown",
  "dblclick"
]);
var kS = /* @__PURE__ */ U("<em>•</em>"), SS = /* @__PURE__ */ U('<div class="editor-saveas"><span>Save as</span> <input type="text" data-editor-save-as-input="" aria-label="Save file path"/> <button type="button" class="editor-save" data-editor-save-as-confirm="">Save</button> <button type="button">Cancel</button></div>'), xS = /* @__PURE__ */ U('<div class="editor-error" role="alert"> </div>'), AS = /* @__PURE__ */ U('<div class="editor-loading">Loading file…</div>'), ES = /* @__PURE__ */ U('<textarea class="editor-textarea" data-editor-textarea="" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="Open a file from Files or start typing here."></textarea>'), TS = /* @__PURE__ */ U('<div class="editor-app"><div class="editor-toolbar"><div class="editor-file"><span class="editor-file-icon"><img alt="" draggable="false"/></span> <span class="editor-file-copy"><b> <!></b> <small> </small></span></div> <div class="editor-actions"><button type="button" data-editor-new="" title="New file">New</button> <button type="button" data-editor-open-files="" title="Open a file in Files">Open…</button> <button type="button" data-editor-reload="" title="Reload file">Reload</button> <button type="button" data-editor-download="" title="Download file">Download</button> <button type="button" class="editor-save" data-editor-save=""> </button></div></div> <!> <!> <div class="editor-body"><!></div> <div class="editor-status"><span> </span> <span> </span></div></div>');
function IS(e, t) {
  vt(t, !0);
  let r = xi(t, "controller", 7), n = /* @__PURE__ */ Z("Untitled.txt"), i = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z("terminal"), a = /* @__PURE__ */ Z(void 0), o = /* @__PURE__ */ Z(""), c = /* @__PURE__ */ Z(""), u = /* @__PURE__ */ Z(""), f = /* @__PURE__ */ Z(!1), d = /* @__PURE__ */ Z(!1), h = /* @__PURE__ */ Z(""), p = /* @__PURE__ */ Z(""), m = /* @__PURE__ */ Z(!1), g = /* @__PURE__ */ Z(""), v = /* @__PURE__ */ Z(void 0), y = null, S = /* @__PURE__ */ Z(1), _ = /* @__PURE__ */ Z(1);
  const E = /* @__PURE__ */ xe(() => l(c) !== l(u)), x = /* @__PURE__ */ xe(() => l(c) ? l(c).split(`
`).length : 1), O = /* @__PURE__ */ xe(() => new TextEncoder().encode(l(c)).length);
  function I() {
    requestAnimationFrame(() => {
      try {
        l(v)?.focus();
      } catch {
      }
    });
  }
  function j() {
    b(n, "Untitled.txt"), b(i, ""), b(s, "terminal"), b(a, void 0), b(o, "text/plain"), b(c, ""), b(u, ""), b(h, ""), b(p, ""), b(m, !1), r().setWindowTitle(t.win.id, "Text Editor");
  }
  async function R(Q) {
    if (!Q) {
      y = null, j();
      return;
    }
    y = Q.id ?? null, b(f, !0), b(h, ""), b(p, ""), b(m, !1);
    try {
      const ve = typeof Q.content == "string" ? Q.content : await Vi(r(), {
        key: "",
        name: Q.name,
        kind: "file",
        path: Q.path,
        source: Q.source,
        backend: Q.source,
        workspaceId: Q.workspaceId,
        mime: Q.mime
      });
      b(n, Q.name, !0), b(i, Q.path, !0), b(s, Q.source, !0), b(a, Q.workspaceId, !0), b(o, Q.mime || ft(Q.name), !0), b(c, ve, !0), b(u, ve, !0), r().setWindowTitle(t.win.id, Q.name + " — Text Editor"), b(p, "Opened " + Q.path), I();
    } catch (ve) {
      b(n, Q.name, !0), b(i, Q.path, !0), b(s, Q.source, !0), b(a, Q.workspaceId, !0), b(o, Q.mime || ft(Q.name), !0), b(c, ""), b(u, ""), b(h, ve instanceof Error ? ve.message : String(ve), !0), r().setWindowTitle(t.win.id, Q.name + " — Text Editor");
    } finally {
      b(f, !1);
    }
  }
  function H() {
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
  async function q() {
    if (!l(d)) {
      if (!l(i)) {
        de();
        return;
      }
      b(d, !0), b(h, "");
      try {
        const Q = await _i(r(), {
          path: l(i),
          source: l(s),
          workspaceId: l(a),
          mime: l(o)
        }, l(c));
        b(u, l(c), !0), b(p, "Saved · " + l(i) + " · " + Q.backend.toUpperCase()), H();
      } catch (Q) {
        b(h, Q instanceof Error ? Q.message : String(Q), !0);
      } finally {
        b(d, !1);
      }
    }
  }
  function de() {
    b(g, l(i) || "/home/hummingbird/Workspace/" + (l(n) || "Untitled.txt"), !0), b(m, !0);
  }
  async function re() {
    const Q = Ke(l(g));
    if (!Q || Q === "/") {
      b(h, "Enter a full file path.");
      return;
    }
    b(d, !0), b(h, "");
    try {
      const ve = Q.slice(Q.lastIndexOf("/") + 1) || "Untitled.txt";
      let qe, At;
      if (Hn(Q) === "/home/hummingbird/Workspace") {
        const kt = r().files.find((Ye) => Ye.name === ve);
        if (kt)
          await r().saveWorkspaceFile({
            id: kt.id,
            name: ve,
            content: l(c),
            mime: ft(ve)
          }), qe = "workspace", At = kt.id;
        else {
          const Ye = await tp(r(), Q, l(c));
          qe = Ye.source, At = Ye.workspaceId;
        }
      } else
        qe = (await _i(r(), { path: Q }, l(c))).backend === "terminal" ? "terminal" : "vfs", At = void 0;
      b(n, ve, !0), b(i, Q, !0), b(s, qe, !0), b(a, At, !0), b(o, ft(ve), !0), b(u, l(c), !0), b(m, !1), b(p, "Saved · " + Q), r().setWindowTitle(t.win.id, ve + " — Text Editor"), H();
    } catch (ve) {
      b(h, ve instanceof Error ? ve.message : String(ve), !0);
    } finally {
      b(d, !1);
    }
  }
  async function L() {
    l(E) && !await r().confirm({
      title: "Discard changes?",
      message: "Unsaved changes in " + l(n) + " will be lost.",
      confirmLabel: "Discard",
      danger: !0
    }) || (j(), I());
  }
  async function ie() {
    l(i) && (l(E) && !await r().confirm({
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
  function se() {
    r().openFilesAt(l(i) ? Hn(l(i)) : nt, l(n));
  }
  function he() {
    r().downloadBlob(l(n), new Blob([l(c)], { type: l(o) || ft(l(n)) }));
  }
  function Te() {
    if (!l(v)) return;
    const Q = l(c).slice(0, l(v).selectionStart || 0).split(`
`);
    b(S, Q.length, !0), b(_, (Q[Q.length - 1]?.length || 0) + 1);
  }
  function G(Q) {
    if ((Q.ctrlKey || Q.metaKey) && !Q.altKey && (Q.key === "s" || Q.key === "S")) {
      Q.preventDefault(), q();
      return;
    }
    if (Q.key === "Tab" && !Q.shiftKey && !Q.ctrlKey && !Q.metaKey && !Q.altKey) {
      if (Q.preventDefault(), !l(v)) return;
      const ve = l(v).selectionStart ?? l(c).length, qe = l(v).selectionEnd ?? l(c).length;
      b(c, l(c).slice(0, ve) + "  " + l(c).slice(qe)), requestAnimationFrame(() => {
        l(v) && (l(v).selectionStart = l(v).selectionEnd = ve + 2, Te());
      });
    }
  }
  sr(() => {
    R(r().editorRequest);
  }), Kt(() => {
    const Q = r().editorRequest;
    Q && (Q.id ?? null) !== y && R(Q);
  });
  var Y = TS(), _e = A(Y), Ae = A(_e), ke = A(Ae), Ne = C(ke), ce = w(ke, 2), Se = A(ce), Pe = A(Se, !0), Ue = w(Pe), ue = (Q) => {
    var ve = kS();
    $(Q, ve);
  };
  le(Ue, (Q) => {
    l(E) && Q(ue);
  }), k(Se);
  var Ee = w(Se, 2), Ze = C(Ee, !0);
  k(ce), k(Ae);
  var He = w(Ae, 2), it = A(He), pt = w(it, 2), M = w(pt, 2), ae = w(M, 2), ye = w(ae, 2), P = C(ye, !0);
  k(He), k(_e);
  var V = w(_e, 2), ge = (Q) => {
    var ve = SS(), qe = w(A(ve), 2);
    dt(qe);
    var At = w(qe, 2), kt = w(At, 2);
    k(ve), K(() => At.disabled = l(d)), z("keydown", qe, (Ye) => {
      Ye.key === "Enter" && (Ye.preventDefault(), re()), Ye.key === "Escape" && b(m, !1);
    }), Xr(qe, () => l(g), (Ye) => b(g, Ye)), z("click", At, () => {
      re();
    }), z("click", kt, () => {
      b(m, !1), b(h, "");
    }), $(Q, ve);
  };
  le(V, (Q) => {
    l(m) && Q(ge);
  });
  var Ce = w(V, 2), rt = (Q) => {
    var ve = xS(), qe = C(ve, !0);
    K(() => D(qe, l(h))), $(Q, ve);
  };
  le(Ce, (Q) => {
    l(h) && Q(rt);
  });
  var Fe = w(Ce, 2), st = A(Fe), Mt = (Q) => {
    var ve = AS();
    $(Q, ve);
  }, ar = (Q) => {
    var ve = ES();
    pv(ve), ct(ve, (qe) => b(v, qe), () => l(v)), K(() => X(ve, "aria-label", "Editing " + l(n))), z("keydown", ve, G), z("keyup", ve, Te), z("click", ve, Te), z("input", ve, Te), Xr(ve, () => l(c), (qe) => b(c, qe)), $(Q, ve);
  };
  le(st, (Q) => {
    l(f) ? Q(Mt) : Q(ar, -1);
  }), k(Fe);
  var gn = w(Fe, 2), Cr = A(gn), or = C(Cr, !0), at = w(Cr, 2), yt = C(at);
  k(gn), k(Y), K((Q, ve) => {
    X(Ne, "src", Q), D(Pe, l(n)), D(Ze, l(i) || "Not saved yet"), M.disabled = !l(i) || l(f), ye.disabled = l(d) || l(f), D(P, l(d) ? "Saving…" : "Save"), D(or, l(p) || (l(E) ? "Unsaved changes" : l(i) ? "Ready" : "Start typing or open a file")), D(yt, `${l(x) ?? ""} lines · Ln ${l(S) ?? ""}, Col ${l(_) ?? ""} · ${ve ?? ""}${l(o) ? " · " + l(o) : ""}`);
  }, [() => ci(l(n) || "Untitled.txt"), () => ec(l(O)) || "0 B"]), z("click", it, () => {
    L();
  }), z("click", pt, se), z("click", M, () => {
    ie();
  }), z("click", ae, he), z("click", ye, () => {
    q();
  }), $(e, Y), gt();
}
Dt([
  "click",
  "keydown",
  "keyup",
  "input"
]);
var OS = /* @__PURE__ */ U('<button type="button"> </button>'), PS = /* @__PURE__ */ U('<div class="calculator-app"><input class="calculator-display" id="calc-display" readonly=""/> <div class="calculator-keys"></div></div>');
function MS(e, t) {
  vt(t, !0);
  let r = /* @__PURE__ */ Z("");
  const n = /* @__PURE__ */ xe(() => l(r) || "0");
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
      const E = m.pop(), x = m.pop();
      if (x === void 0 || E === void 0) throw new Error("Incomplete expression");
      m.push(_ === "+" ? x + E : _ === "-" ? x - E : _ === "*" ? x * E : _ === "/" ? x / E : x % E);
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
      let E = _;
      if (E === "-" && [
        "start",
        "operator",
        "open"
      ].includes(y) && (E = "neg"), E !== "neg") for (; g.length && g.at(-1) !== "(" && (v[g.at(-1)] || 0) >= (v[E] || 0); ) S();
      g.push(E), y = "operator";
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
  let a = /* @__PURE__ */ Z("");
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
  var u = PS(), f = A(u);
  dt(f);
  var d = w(f, 2);
  Ge(d, 21, () => c, (h) => h[0], (h, p) => {
    var m = OS(), g = C(m, !0);
    K(() => {
      Ve(m, 1, Gt(l(p)[1])), X(m, "data-calc", l(p)[0]), D(g, l(p)[0]);
    }), z("click", m, () => s(l(p)[0])), $(h, m);
  }), k(d), k(u), K(() => Ba(f, l(a) || l(n))), $(e, u), gt();
}
Dt(["click"]);
function Vs(e) {
  return new URL(e, document.baseURI).href;
}
var La = null, Ra = null;
function nc(e) {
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
function NS(e) {
  return new Promise((t) => {
    if (document.querySelector(`link[data-humming-asset="${e}"]`)) {
      t();
      return;
    }
    const r = document.createElement("link");
    r.rel = "stylesheet", r.href = e, r.dataset.hummingAsset = e, r.onload = () => t(), r.onerror = () => t(), document.head.append(r);
  });
}
function zS() {
  return La || (La = (async () => {
    const e = NS(Vs("./assets/xterm/xterm.css"));
    if (await nc(Vs("./assets/xterm/xterm.js")), await nc(Vs("./assets/xterm/addon-fit.js")), await e, !window.Terminal) throw new Error("The terminal emulator did not load.");
  })().catch((e) => {
    throw La = null, e;
  })), La;
}
function op() {
  return Ra || (Ra = nc(Vs("./assets/nano/nano.js")).then(() => {
    if (!window.createNanoModule) throw new Error("The GNU nano module did not load.");
  }).catch((e) => {
    throw Ra = null, e;
  })), Ra;
}
var Zr = null;
async function CS() {
  return await op(), window.createNanoModule({
    nanoHooks: {
      readByte: () => Zr ? Zr.readByte() : Promise.resolve(-1),
      readPending: () => Zr ? Zr.readPending() : -1,
      write: (e, t) => Zr?.write(e, t)
    },
    locateFile: (e) => Vs("./assets/nano/" + e)
  });
}
async function DS(e) {
  const { shell: t, mount: r, onExit: n } = e;
  await Promise.all([zS(), op()]);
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
  const f = await CS(), d = await t.nanoMirror(), h = t.nanoSyncRoots(), p = new Set(d.directories);
  try {
    f.FS.mkdirTree("/home/hummingbird");
  } catch {
  }
  for (const Y of d.directories) try {
    f.FS.mkdirTree(Y);
  } catch {
  }
  for (const [Y, _e] of Object.entries(d.files)) try {
    f.FS.readFile(Y, { encoding: "utf8" }) !== _e && f.FS.writeFile(Y, _e);
  } catch {
    try {
      f.FS.writeFile(Y, _e);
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
  let y = !1, S = !1, _ = !1, E = null, x = null;
  const O = new TextDecoder("utf-8"), I = new TextEncoder(), j = { dispose() {
  } }, R = { dispose() {
  } }, H = typeof ResizeObserver < "u" ? new ResizeObserver(() => de()) : null;
  let q = 0;
  function de() {
    y || (q && cancelAnimationFrame(q), q = requestAnimationFrame(() => {
      q = 0, u();
    }));
  }
  function re(Y) {
    if (!y)
      for (const _e of I.encode(Y)) v.length ? v.shift()(_e) : g.push(_e);
  }
  function L() {
    v.length && v.shift()(-2);
  }
  const ie = {
    readByte() {
      return g.length ? Promise.resolve(g.shift()) : y ? Promise.resolve(-1) : new Promise((Y) => v.push(Y));
    },
    readPending() {
      return g.length ? g.shift() : -1;
    },
    write(Y, _e) {
      const Ae = O.decode(_e, { stream: !0 });
      Ae && (Ae.includes("\x1B[?1049h") && (_ = !0), o.write(Ae), _ && Ae.includes("\x1B[?1049l") && !E && !y && (E = setTimeout(() => {
        he(0, "");
      }, 60)));
    }
  };
  Zr = ie, j.dispose = o.onData((Y) => re(Y)).dispose, R.dispose = o.onResize(() => {
    if (!(!S || y)) {
      try {
        f._nano_send_winch?.();
      } catch {
      }
      L();
    }
  }).dispose, H && H.observe(r);
  async function se() {
    const Y = [], _e = [], Ae = /* @__PURE__ */ new Set(), ke = /* @__PURE__ */ new Map(), Ne = (ce) => {
      let Se = [];
      try {
        Se = f.FS.readdir(ce);
      } catch {
        return;
      }
      for (const Pe of Se) {
        if (Pe === "." || Pe === "..") continue;
        const Ue = ce === "/" ? "/" + Pe : ce + "/" + Pe;
        let ue;
        try {
          ue = f.FS.stat(Ue);
        } catch {
          continue;
        }
        if (f.FS.isDir(ue.mode))
          Ae.has(Ue) || (Ae.add(Ue), Ne(Ue));
        else try {
          const Ee = f.FS.readFile(Ue, { encoding: "utf8" });
          typeof Ee == "string" && ke.set(Ue, Ee);
        } catch {
        }
      }
    };
    for (const ce of h) try {
      f.FS.isDir(f.FS.stat(ce).mode) && Ne(ce);
    } catch {
    }
    for (const ce of Ae)
      p.has(ce) || ce === "/home/hummingbird" || ce === "/home/hummingbird/Workspace" || ce === "/tmp" || await t.nanoMakeDir(ce);
    for (const [ce, Se] of ke)
      if (!(ce.endsWith(".swp") || /\/\.[^/]+\.swp$/.test(ce)) && !(Object.prototype.hasOwnProperty.call(d.files, ce) && d.files[ce] === Se))
        try {
          await t.nanoWrite(ce, Se), Y.push(ce);
        } catch {
        }
    for (const ce of Object.keys(d.files))
      if (!ke.has(ce) && h.some((Se) => ce === Se || ce.startsWith(Se + "/")))
        try {
          await t.nanoDelete(ce), _e.push(ce);
        } catch {
        }
    return {
      changed: Y,
      removed: _e
    };
  }
  async function he(Y, _e) {
    if (y) return;
    y = !0, S = !1, E && clearTimeout(E), x && clearTimeout(x), q && cancelAnimationFrame(q), H?.disconnect();
    try {
      j.dispose();
    } catch {
    }
    try {
      R.dispose();
    } catch {
    }
    for (const ke of v.splice(0)) ke(-1);
    Zr === ie && (Zr = null);
    let Ae = [];
    try {
      const ke = await se();
      Ae = [...ke.changed, ...ke.removed];
    } catch {
    }
    try {
      o.write(`\r
`);
    } catch {
    }
    await new Promise((ke) => setTimeout(ke, 30));
    try {
      o.dispose();
    } catch {
    }
    n({
      exitCode: Y,
      message: _e,
      changed: Ae
    });
  }
  try {
    o.focus();
  } catch {
  }
  const Te = t.nanoResolveArgs(e.args);
  S = !0;
  try {
    f.callMain(Te);
  } catch (Y) {
    return await he(1, Y instanceof Error ? Y.message : String(Y)), {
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
    y || G() || he(1, _ ? "" : "GNU nano exited before the interface opened.");
  }, 1200);
  function G() {
    return _ ? !0 : v.length > 0 || g.length > 0;
  }
  return {
    focus() {
      try {
        o.focus();
      } catch {
      }
    },
    paste(Y) {
      try {
        o.paste(Y);
      } catch {
        re(Y);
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
        for (const Y of v.splice(0)) Y(-1);
        Zr === ie && (Zr = null), H?.disconnect(), se().catch(() => {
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
var LS = /* @__PURE__ */ U('<p class="terminal-banner">HummingOS terminal</p>'), RS = /* @__PURE__ */ U('<p class="console-boot"> </p>'), FS = /* @__PURE__ */ U('<div class="terminal-command-line"><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <span class="terminal-command-text"> </span></div>'), $S = /* @__PURE__ */ U("<pre> </pre>"), jS = /* @__PURE__ */ U('<div class="console-output" id="console-output" role="log" aria-label="Terminal scrollback"><!> <!> <!> <form><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <input id="console-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"/></form></div>'), HS = /* @__PURE__ */ U('<div class="console-nano-loading" role="status">Starting GNU nano…</div>'), BS = /* @__PURE__ */ U('<div class="console-nano-shell" data-console-nano="true"><!> <div class="console-nano-terminal"></div></div>'), WS = /* @__PURE__ */ U('<div class="console-app" role="application" aria-label="Console"><!> <div class="terminal-context-menu" id="terminal-context-menu" role="menu" tabindex="-1"><button type="button" data-terminal-action="copy" role="menuitem">Copy selected text</button> <button type="button" data-terminal-action="paste" role="menuitem">Paste</button> <button type="button" data-terminal-action="select-all" role="menuitem">Select all</button> <div class="terminal-context-divider"></div> <button type="button" data-terminal-action="clear" role="menuitem">Clear scrollback</button> <button type="button" data-terminal-action="reset" role="menuitem">Reset terminal</button></div> <span aria-hidden="true"></span></div>');
function US(e, t) {
  vt(t, !0);
  const r = Y0(t.api), n = Si(() => Array.isArray(t.api.bootLog) ? t.api.bootLog : []);
  let i = /* @__PURE__ */ Z(Be([])), s = /* @__PURE__ */ Z(!0), a = /* @__PURE__ */ Z(!0), o = /* @__PURE__ */ Z(!1), c = /* @__PURE__ */ Z(""), u = /* @__PURE__ */ Z(Be(r.promptPath())), f = /* @__PURE__ */ Z(!1), d = /* @__PURE__ */ Z(0), h = /* @__PURE__ */ Z(0), p = /* @__PURE__ */ Z(!1), m = /* @__PURE__ */ Z(null), g = /* @__PURE__ */ Z(!1), v = /* @__PURE__ */ Z(""), y = null, S, _, E, x, O, I, j = 0, R = !1;
  function H() {
    E && (E.scrollTop = E.scrollHeight);
  }
  function q() {
    b(f, !1);
  }
  function de(P, V) {
    !I || !_ || (I.style.left = Math.max(0, Math.min(_.clientWidth - 9, P)) + "px", I.style.top = Math.max(0, Math.min(_.clientHeight - 18, V)) + "px", b(p, !0));
  }
  function re() {
    const P = x;
    if (!P?.isConnected || !_) return;
    const V = document.createElement("canvas").getContext("2d");
    if (!V) return;
    V.font = getComputedStyle(P).font;
    const ge = P.getBoundingClientRect(), Ce = _.getBoundingClientRect(), rt = P.selectionStart ?? P.value.length, Fe = P.value.slice(0, rt);
    de(ge.left - Ce.left + V.measureText(Fe).width - P.scrollLeft, ge.top - Ce.top + 1);
  }
  function L() {
    const P = x;
    if (!P || P.disabled) return;
    P.focus({ preventScroll: !0 });
    const V = P.value.length;
    try {
      P.setSelectionRange(V, V);
    } catch {
    }
    requestAnimationFrame(() => {
      R || re();
    });
  }
  function ie(P) {
    P.length && b(i, [...l(i), ...P], !0);
  }
  async function se(P) {
    if (P.preventDefault(), l(o) || R) return;
    q();
    const V = l(c).trim();
    if (!V) {
      b(c, ""), await Xt(), H(), L();
      return;
    }
    const ge = r.promptPath();
    b(o, !0);
    const Ce = await r.submit(V);
    if (!R) {
      if (Ce.run?.kind === "nano") {
        j += 1, ie([{
          id: -j,
          kind: "command",
          text: V,
          promptPath: ge
        }]), b(u, r.promptPath(), !0), b(c, ""), b(o, !1), b(p, !1), q(), b(m, {
          args: Ce.run.args,
          cwd: Ce.run.cwd
        }, !0), b(g, !0), b(v, ""), await Xt(), H(), await he();
        return;
      }
      Ce.clear ? (b(i, [], !0), b(s, !!Ce.showBanner, !0), b(a, !1)) : (j += 1, ie([{
        id: -j,
        kind: "command",
        text: V,
        promptPath: ge
      }, ...Ce.entries])), b(u, r.promptPath(), !0), b(c, ""), b(o, !1), await Xt(), H(), L();
    }
  }
  async function he() {
    const P = l(m);
    if (!(!P || !S))
      try {
        y && (y.kill(), y = null);
        const V = await DS({
          shell: r,
          args: P.args,
          cwd: P.cwd,
          mount: S,
          onExit: (ge) => {
            Te(ge);
          }
        });
        if (R || !l(m) || P !== l(m)) {
          V.kill();
          return;
        }
        y = V, b(g, !1), V.focus();
      } catch (V) {
        b(g, !1), y = null, await Te({
          exitCode: 1,
          message: V instanceof Error ? V.message : String(V),
          changed: []
        });
      }
  }
  async function Te(P) {
    if (y = null, b(m, null), b(g, !1), R) return;
    const V = P.changed.length ? " · " + P.changed.length + " file" + (P.changed.length === 1 ? "" : "s") + " saved" : "", ge = P.message ? P.message : "GNU nano closed" + V;
    ie([{
      id: -++j,
      kind: P.exitCode ? "error" : "muted",
      text: ge
    }]), b(u, r.promptPath(), !0), await Xt(), H(), L();
  }
  async function G(P) {
    if (P.key === "ArrowUp") {
      const V = r.historyUp();
      if (V !== null) {
        P.preventDefault(), b(c, V, !0), await Xt();
        const ge = l(c).length;
        try {
          x.setSelectionRange(ge, ge);
        } catch {
        }
        requestAnimationFrame(() => re());
      }
    } else if (P.key === "ArrowDown") {
      const V = r.historyDown();
      if (V !== null) {
        P.preventDefault(), b(c, V, !0), await Xt();
        const ge = l(c).length;
        try {
          x.setSelectionRange(ge, ge);
        } catch {
        }
        requestAnimationFrame(() => re());
      }
    } else if (P.key === "Tab") {
      P.preventDefault();
      const V = x?.selectionStart ?? l(c).length, ge = r.complete(l(c), V);
      ge.printed && ie([{
        id: -++j,
        kind: "muted",
        text: ge.printed
      }]), b(c, ge.value, !0), await Xt();
      try {
        x.setSelectionRange(ge.cursor, ge.cursor);
      } catch {
      }
      H(), re();
    } else (P.ctrlKey || P.metaKey) && P.key.toLowerCase() === "l" ? (P.preventDefault(), b(i, [], !0), b(s, !1), b(a, !1), await Xt(), H(), L()) : P.key === "Escape" && q();
  }
  function Y(P) {
    P.key === "Escape" && q();
  }
  async function _e(P) {
    if (O?.contains(P.target)) return;
    if (l(m)) {
      if (P.target?.closest(".terminal-context-menu")) return;
      y?.focus();
      return;
    }
    const V = x;
    if (!(!V || V.disabled)) {
      if (P.target === V) {
        requestAnimationFrame(() => re());
        return;
      }
      window.getSelection()?.toString() || L();
    }
  }
  function Ae(P) {
    l(f) && O && !O.contains(P.target) && q();
  }
  function ke() {
    re();
  }
  function Ne(P) {
    P.target === x && re();
  }
  function ce(P) {
    P.target === x && re();
  }
  function Se(P) {
    if (P.preventDefault(), !_) return;
    const V = _.getBoundingClientRect();
    b(d, Math.max(4, Math.min(V.width - 196, P.clientX - V.left)), !0), b(h, Math.max(4, Math.min(V.height - 214, P.clientY - V.top)), !0), b(f, !0);
  }
  async function Pe() {
    let P = (l(m) && y ? y.getSelection() : "") || window.getSelection()?.toString() || "";
    const V = x;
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
  async function Ue() {
    const P = x;
    if (!(!l(m) && !P))
      try {
        const V = await navigator.clipboard.readText();
        if (l(m) && y) {
          y.focus(), y.paste(V);
          return;
        }
        if (!P) return;
        P.focus();
        const ge = P.selectionStart ?? P.value.length, Ce = P.selectionEnd ?? P.value.length;
        P.setRangeText(V, ge, Ce, "end"), b(c, P.value, !0), requestAnimationFrame(() => re());
      } catch {
        t.api.showToast("Clipboard access was blocked. Use Ctrl+V in the prompt.");
      }
  }
  function ue() {
    if (!E) return;
    const P = document.createRange();
    P.selectNodeContents(E);
    const V = window.getSelection();
    V && (V.removeAllRanges(), V.addRange(P));
  }
  async function Ee(P) {
    q(), !(l(m) && (P === "clear" || P === "reset" || P === "select-all")) && (P === "copy" ? await Pe() : P === "paste" ? await Ue() : P === "select-all" ? ue() : P === "clear" ? (b(i, [], !0), b(s, !1), b(a, !1)) : P === "reset" && (b(i, [], !0), b(a, !1), b(s, !0), await Xt(), H(), L()), (P === "copy" || P === "paste" || P === "select-all") && (await Xt(), re()));
  }
  function Ze(P) {
    const V = P.target.closest("[data-terminal-action]");
    V?.dataset.terminalAction && Ee(V.dataset.terminalAction);
  }
  sr(() => {
    const P = () => {
      x === document.activeElement && re();
    };
    return window.addEventListener("resize", P), H(), L(), () => {
      R = !0, y && (y.kill(), y = null), window.removeEventListener("resize", P);
    };
  });
  var He = WS(), it = A(He), pt = (P) => {
    var V = jS(), ge = A(V), Ce = (at) => {
      var yt = LS();
      $(at, yt);
    };
    le(ge, (at) => {
      l(s) && at(Ce);
    });
    var rt = w(ge, 2), Fe = (at) => {
      var yt = Kr(), Q = Rt(yt);
      Ge(Q, 17, () => n, so, (ve, qe) => {
        var At = RS(), kt = C(At, !0);
        K((Ye) => D(kt, Ye), [() => K0(l(qe))]), $(ve, At);
      }), $(at, yt);
    };
    le(rt, (at) => {
      l(a) && at(Fe);
    });
    var st = w(rt, 2);
    Ge(st, 17, () => l(i), (at) => at.id, (at, yt) => {
      var Q = Kr(), ve = Rt(Q), qe = (kt) => {
        var Ye = FS(), Yt = A(Ye), Gn = w(A(Yt), 2), vr = C(Gn, !0);
        Jr(), k(Yt);
        var Vn = w(Yt, 2), wn = C(Vn, !0);
        k(Ye), K(() => {
          D(vr, l(yt).promptPath), D(wn, l(yt).text);
        }), $(kt, Ye);
      }, At = (kt) => {
        var Ye = $S(), Yt = C(Ye, !0);
        K(() => {
          Ve(Ye, 1, "terminal-result" + (l(yt).kind === "error" ? " terminal-error" : l(yt).kind === "muted" ? " terminal-muted" : l(yt).kind === "hummingfetch" ? " hummingfetch-output" : "")), D(Yt, l(yt).text);
        }), $(kt, Ye);
      };
      le(ve, (kt) => {
        l(yt).kind === "command" ? kt(qe) : kt(At, -1);
      }), $(at, Q);
    });
    var Mt = w(st, 2), ar = A(Mt), gn = w(A(ar), 2), Cr = C(gn, !0);
    Jr(), k(ar);
    var or = w(ar, 2);
    dt(or), ct(or, (at) => x = at, () => x), k(Mt), k(V), ct(V, (at) => E = at, () => E), K(() => {
      Ve(Mt, 1, Gt(l(o) ? "console-form terminal-submitted-line" : "console-form")), D(Cr, l(u)), or.disabled = l(o), Ve(or, 1, Gt(l(o) ? "terminal-submitted-input" : void 0));
    }), Vt("submit", Mt, se), z("keydown", or, G), Xr(or, () => l(c), (at) => b(c, at)), $(P, V);
  }, M = (P) => {
    var V = BS(), ge = A(V), Ce = (Fe) => {
      var st = HS();
      $(Fe, st);
    };
    le(ge, (Fe) => {
      l(g) && Fe(Ce);
    });
    var rt = w(ge, 2);
    ct(rt, (Fe) => S = Fe, () => S), k(V), $(P, V);
  };
  le(it, (P) => {
    l(m) ? P(M, -1) : P(pt);
  });
  var ae = w(it, 2);
  ct(ae, (P) => O = P, () => O);
  var ye = w(ae, 2);
  ct(ye, (P) => I = P, () => I), k(He), ct(He, (P) => _ = P, () => _), K(() => {
    X(ae, "hidden", !l(f)), Ln(ae, `left:${l(d) ?? ""}px;top:${l(h) ?? ""}px`), Ve(ye, 1, Gt(l(p) ? "terminal-floating-cursor is-visible" : "terminal-floating-cursor"));
  }), z("contextmenu", He, Se), z("click", He, _e), z("pointerdown", He, Ae), z("keydown", He, Y), z("input", He, ke), z("keyup", He, Ne), z("focusin", He, ce), z("click", ae, Ze), z("keydown", ae, Y), $(e, He), gt();
}
Dt([
  "contextmenu",
  "click",
  "pointerdown",
  "keydown",
  "input",
  "keyup",
  "focusin"
]);
var wl = /* @__PURE__ */ new Map(), ZS = /* @__PURE__ */ U('<button type="button"> </button>'), qS = /* @__PURE__ */ U('<img alt=""/>'), GS = /* @__PURE__ */ U('<button type="button" class="settings-picture-button">Remove picture</button>'), VS = /* @__PURE__ */ U('<small class="settings-inline-note">Sign in first to save a profile picture.</small>'), KS = /* @__PURE__ */ U('<p class="settings-avatar-error" role="alert"> </p>'), JS = /* @__PURE__ */ U("<option> </option>"), YS = /* @__PURE__ */ U('<button type="button"><i></i> </button>'), XS = /* @__PURE__ */ U('<button type="button"><img class="wall-swatch" alt="" loading="lazy" decoding="async"/> <b> </b></button>'), QS = /* @__PURE__ */ U('<div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small> <button type="button" class="settings-link">Refresh</button></div>'), ex = /* @__PURE__ */ U('<span class="settings-app-icon"><!></span>'), tx = /* @__PURE__ */ U('<label><input type="checkbox"/> <span> </span></label>'), rx = /* @__PURE__ */ U('<div class="settings-app-perms"></div>'), nx = /* @__PURE__ */ U('<p class="settings-app-noperms">No permissions requested.</p>'), ix = /* @__PURE__ */ U('<div class="settings-app-card"><div class="settings-app-head"><!> <div class="settings-app-title"><b> </b> <small> </small></div></div> <p> </p> <!> <div class="settings-app-actions"><button type="button">Open</button> <button type="button" class="settings-uninstall">Uninstall</button></div></div>'), sx = /* @__PURE__ */ U('<div class="settings-apps"></div>'), ax = /* @__PURE__ */ U('<p class="settings-apps-empty">No installed applications yet.</p>'), ox = /* @__PURE__ */ U('<p class="settings-inline-note" id="disk-note"> </p>'), lx = /* @__PURE__ */ U('<div class="settings-app"><aside class="settings-sidebar"><b>Settings</b> <!></aside> <div class="settings-page"><section class="settings-account" id="settings-account"><h2>Account</h2> <div class="settings-account-row"><span class="settings-account-avatar" aria-hidden="true"><!></span> <div class="settings-account-info"><b> </b> <small> </small></div> <button type="button" class="settings-signin" data-action="signin"> </button></div> <div class="settings-picture-actions"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden=""/> <button type="button" class="settings-picture-button"> </button> <!> <!></div> <!> <label class="setting-check"><span><b>Login screen when HummingOS opens</b><small>Show the login screen at startup. You can still continue without an account.</small></span> <input id="lock-on-open" type="checkbox"/></label> <p>Signing in is optional. Use the sign-in button above, or press the Windows key and choose Sign in. Logging out locks the desktop.</p> <label class="setting-check settings-select-row"><span><b>Automatic locking</b><small>Lock the desktop to the login screen after this time without activity. Choose Off to disable automatic locking.</small></span> <select id="auto-lock-minutes"></select></label></section> <section id="settings-appearance"><h2>Appearance</h2> <p>Choose a theme.</p> <div class="theme-grid"></div> <label class="setting-range"><span><b>Accent color</b><small>Highlight color for buttons, links and selected items.</small></span> <input type="color" id="accent-color"/></label> <label class="setting-check settings-select-row"><span><b>Text size</b><small>Scale text in the desktop and apps.</small></span> <select id="font-scale"><option>Small (90%)</option><option>Normal (100%)</option><option>Large (110%)</option><option>Extra large (120%)</option></select></label> <label class="setting-check settings-select-row"><span><b>Desktop zoom</b><small>Scale the whole desktop.</small></span> <select id="zoom-level"><option>75%</option><option>80%</option><option>90%</option><option>100%</option><option>110%</option><option>125%</option><option>150%</option></select></label> <label class="setting-check"><span><b>Animations</b><small>Animate windows, menus and panels.</small></span> <input id="animations" type="checkbox"/></label></section> <section id="settings-background"><h2>Desktop background</h2> <p>Choose a desktop background.</p> <div class="wall-grid"></div> <div class="wall-apply-row"><span> </span> <button type="button" data-wall-apply="">Apply</button></div></section> <section id="settings-taskbar"><h2>Home taskbar</h2> <div class="theme-grid taskbar-mode-grid"><button type="button" data-taskbar-mode="docked"><i class="swatch docked"></i>Docked</button> <button type="button" data-taskbar-mode="floating"><i class="swatch floating"></i>Floating island</button></div> <label class="setting-check"><span><b>Liquid glass</b><small>Use a clear, blurred glass panel with a bright top edge.</small></span> <input id="taskbar-liquid-glass" type="checkbox"/></label> <label class="setting-check"><span><b>Automatically hide Home taskbar</b><small>Move the pointer to the bottom edge to reveal it.</small></span> <input id="taskbar-autohide" type="checkbox"/></label> <label class="setting-range"><span><b>Taskbar transparency</b><small>Drag right to make the taskbar panel more transparent. It works with docked, floating island and liquid glass modes.</small></span> <input id="taskbar-transparency" type="range" min="0" max="90" step="1"/> <output id="taskbar-transparency-value"> </output></label> <label class="setting-check settings-select-row"><span><b>Icon size</b><small>Change the size of taskbar icons.</small></span> <select id="taskbar-icon-size"><option>Small</option><option>Normal</option><option>Large</option></select></label> <label class="setting-check"><span><b>Show seconds in clock</b><small>Show seconds in the taskbar and lock screen clock.</small></span> <input id="taskbar-show-seconds" type="checkbox"/></label> <label class="setting-check"><span><b>24-hour clock</b><small>Use a 24-hour time format.</small></span> <input id="clock-24h" type="checkbox"/></label></section> <section id="settings-desktop"><h2>Desktop</h2> <label class="setting-check"><span><b>Show desktop icons</b><small>Show application icons on the desktop.</small></span> <input id="show-desktop-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Reduce motion</b><small>Shorten transitions and animations.</small></span> <input id="reduce-motion" type="checkbox"/></label> <div class="settings-action-row"><button type="button" class="settings-startup">Reset desktop settings</button></div></section> <section id="settings-browser"><h2>Browser opening</h2> <label class="field"><b>Open Browser in</b> <select id="browser-open-mode"><option>Normal page</option><option>about:blank</option><option>blob:</option></select></label> <label class="setting-check"><span><b>Automatically use this opening mode</b><small>Apply the selected wrapper every time Browser opens.</small></span> <input id="browser-auto-open" type="checkbox"/></label> <p>Changes apply the next time Browser opens.</p></section> <section id="settings-applications"><h2>Applications</h2> <p>Install <b>.hmng</b> executables or HTML apps. They appear in the launcher.</p> <div class="settings-app-actions"><input type="file" accept=".hmng,application/x-hummingos-package" hidden=""/> <input type="file" accept=".html,.htm,text/html" hidden=""/> <button type="button" class="settings-startup">Install .hmng package</button> <button type="button" class="settings-startup">Import HTML app</button></div> <!> <!></section> <section id="settings-files"><h2>Files &amp; disk</h2> <p>Open <b>Root file system</b> in Files to browse and edit desktop, app and cache files.</p> <label class="setting-range"><span><b>Disk size</b><small>Set the virtual disk size. The browser sets the real storage limit for this site.</small></span> <input id="disk-size" type="number" min="1" max="1024" step="1"/> <output>GB</output></label> <div class="settings-action-row"><button type="button" class="settings-startup" id="disk-apply"> </button> <button type="button" class="settings-startup">Refresh storage</button></div> <!> <div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small></div> <div class="settings-action-row"><button type="button" class="settings-startup settings-logout">Clear browser data</button></div></section> <section id="settings-network"><h2>Network</h2> <p>Connection details come from the browser.</p> <dl class="settings-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Origin</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div></dl></section> <section id="settings-about"><h2>About this desktop</h2> <p>HummingOS stores desktop files, apps, accounts, settings and caches in this browser. The browser provides the network connection and the application engine.</p> <div class="settings-action-row"><button type="button" data-action="logout" class="settings-startup settings-logout" title="Lock HummingOS and return to the login screen">Log out / Lock screen</button> <button type="button" data-action="startup" class="settings-startup">Return to startup</button></div></section></div></div>');
function cx(e, t) {
  vt(t, !0);
  let r = xi(t, "controller", 7), n = /* @__PURE__ */ Z(null);
  const i = /* @__PURE__ */ xe(() => l(n) ?? r().prefs.wallpaper);
  let s = /* @__PURE__ */ Z(Be({})), a, o, c, u = /* @__PURE__ */ Z(""), f = /* @__PURE__ */ Z(!1), d = /* @__PURE__ */ Z(null), h = /* @__PURE__ */ Z(!1), p = /* @__PURE__ */ Z(null), m = /* @__PURE__ */ Z(10), g = /* @__PURE__ */ Z(!1), v = /* @__PURE__ */ Z(""), y = /* @__PURE__ */ Z("#2f7fb8"), S, _ = /* @__PURE__ */ Z("account");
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
  ];
  function x(F) {
    b(_, F, !0);
    const J = document.getElementById("settings-" + F);
    if (!J || !S) return;
    const oe = S.scrollTop + J.getBoundingClientRect().top - S.getBoundingClientRect().top - 8;
    S.scrollTo({
      top: Math.max(0, oe),
      behavior: r().prefs.reduceMotion || !r().prefs.animations ? "auto" : "smooth"
    });
  }
  function O() {
    if (!S) return;
    const F = S.getBoundingClientRect().top;
    let J = E[0];
    for (const oe of E) {
      const we = document.getElementById("settings-" + oe);
      we && we.getBoundingClientRect().top - F <= 30 && (J = oe);
    }
    J !== l(_) && b(_, J, !0);
  }
  const I = /* @__PURE__ */ xe(() => r().activeAccount), j = /* @__PURE__ */ xe(() => r().apps.filter((F) => F.source !== "builtin")), R = /* @__PURE__ */ xe(() => !l(d)?.quota || !l(d)?.usage ? 0 : Math.min(100, Math.round(l(d).usage / l(d).quota * 1e3) / 10));
  function H(F) {
    const J = Number(F) || 0;
    return J < 1024 ? J + " B" : J < 1048576 ? (J / 1024).toFixed(1) + " KB" : J < 1073741824 ? (J / 1048576).toFixed(1) + " MB" : (J / 1073741824).toFixed(2) + " GB";
  }
  async function q(F, J) {
    if (l(s)[F]) return;
    const oe = wl.get(F);
    if (oe) {
      b(s, {
        ...l(s),
        [F]: oe
      }, !0);
      return;
    }
    const we = sp(F);
    try {
      if (typeof createImageBitmap == "function") {
        const St = await fetch(`./assets/wallpapers/${J}`, { cache: "force-cache" });
        if (!St.ok) throw new Error("HTTP " + St.status);
        const wr = await St.blob(), Rr = await createImageBitmap(wr, {
          resizeWidth: 360,
          resizeHeight: 204,
          resizeQuality: "low"
        }), br = document.createElement("canvas");
        br.width = Rr.width, br.height = Rr.height;
        const ka = br.getContext("2d", { alpha: !1 });
        if (ka) {
          ka.drawImage(Rr, 0, 0, br.width, br.height), Rr.close?.();
          let ai = await new Promise((on) => br.toBlob(on, "image/webp", 0.58));
          if (ai || (ai = await new Promise((on) => br.toBlob(on, "image/jpeg", 0.58))), ai) {
            const on = URL.createObjectURL(ai);
            wl.set(F, on), b(s, {
              ...l(s),
              [F]: on
            }, !0);
            return;
          }
        }
        Rr.close?.();
      }
      wl.set(F, we), b(s, {
        ...l(s),
        [F]: we
      }, !0);
    } catch {
      b(s, {
        ...l(s),
        [F]: we
      }, !0);
    }
  }
  async function de() {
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
      const F = Math.max(10, Math.round((l(d)?.quota || 0) / 1073741824 * 10) / 10);
      b(m, r().prefs.virtualDiskGb || F, !0);
    }
  }
  async function re() {
    b(g, !0), b(v, "");
    const F = Math.max(1, Math.min(1024, Number(l(m)) || 10));
    b(m, F, !0);
    try {
      navigator.storage?.persist && await navigator.storage.persist(), b(p, await navigator.storage?.persisted?.() ?? l(p), !0);
      const J = r().storage;
      J?.setSystemMetadata && await J.setSystemMetadata("virtualDiskGb", F), r().prefs.virtualDiskGb = F, r().savePrefs(), b(d, await r().storage?.storageEstimate?.() || l(d), !0);
      const oe = (l(d)?.quota || 0) / 1073741824;
      b(v, `Disk size set to ${F} GB in HummingOS. This browser allows about ${oe.toFixed(1)} GB of storage for this site, so the real limit is ${Math.min(F, oe).toFixed(1)} GB.`);
    } catch (J) {
      b(v, J instanceof Error ? J.message : String(J), !0);
    } finally {
      b(g, !1);
    }
  }
  async function L() {
    if (await r().confirm({
      title: "Clear all HummingOS data?",
      message: "This removes files, apps, accounts and settings stored in this browser.",
      confirmLabel: "Clear data",
      danger: !0
    }))
      try {
        if (navigator.storage?.getDirectory) {
          const F = await navigator.storage.getDirectory();
          for await (const [J] of F.entries()) try {
            await F.removeEntry(J, { recursive: !0 });
          } catch {
          }
        }
        r().showToast("Browser data cleared. Reload to start fresh.");
      } catch (F) {
        r().showToast(F instanceof Error ? F.message : String(F), "error");
      }
  }
  sr(() => {
    let F = !1;
    return (async () => {
      for (const J of Gs) {
        if (F) return;
        await q(J.id, J.file);
      }
    })(), de(), (async () => {
      try {
        const J = r().storage, oe = Number(await J?.getSystemMetadata?.("virtualDiskGb", 0));
        oe > 0 ? b(m, oe, !0) : b(m, r().prefs.virtualDiskGb || l(m), !0), b(y, r().prefs.accentColor || "#2f7fb8", !0);
      } catch {
      }
    })(), () => {
      F = !0;
    };
  });
  function ie() {
    r().setWallpaper(l(i)), r().showToast("Desktop background applied");
  }
  async function se(F) {
    const J = F.currentTarget, oe = J.files?.[0];
    if (J.value = "", !(!oe || !l(I))) {
      b(u, ""), b(f, !0);
      try {
        await r().updateAvatar(l(I).id, oe);
      } catch (we) {
        b(u, we instanceof Error ? we.message : String(we), !0);
      } finally {
        b(f, !1);
      }
    }
  }
  async function he() {
    if (l(I)) {
      b(u, "");
      try {
        await r().removeAvatar(l(I).id);
      } catch (F) {
        b(u, F instanceof Error ? F.message : String(F), !0);
      }
    }
  }
  async function Te(F) {
    const J = F.currentTarget, oe = J.files?.[0];
    if (J.value = "", !!oe) {
      b(h, !0);
      try {
        const we = new Uint8Array(await oe.arrayBuffer());
        await r().promptInstallHmng(we, oe.name);
      } catch (we) {
        r().showToast(we instanceof Error ? we.message : String(we), "error");
      } finally {
        b(h, !1);
      }
    }
  }
  async function G(F) {
    const J = F.currentTarget, oe = J.files?.[0];
    if (J.value = "", !!oe)
      try {
        if (oe.size > 4194304) throw new Error("HTML apps up to 4 MB can be imported here. Use an HMNG package for larger apps.");
        const we = await oe.text();
        await r().installHtmlText(we, oe.name);
      } catch (we) {
        r().showToast(we instanceof Error ? we.message : String(we), "error");
      }
  }
  function Y(F, J) {
    const oe = F.grantedPermissions || [], we = oe.includes(J) ? oe.filter((St) => St !== J) : [...oe, J];
    r().setAppPermissions(F.id, we);
  }
  function _e(F) {
    return F.runtime === "hmng" ? "HMNG executable" : "HTML application";
  }
  function Ae(F) {
    r().prefs.taskbarTransparency = Math.max(0, Math.min(90, Number(F) || 0));
  }
  var ke = lx(), Ne = A(ke), ce = w(A(Ne), 2);
  Ge(ce, 17, () => E, so, (F, J) => {
    var oe = ZS();
    let we;
    var St = C(oe, !0);
    K(() => {
      X(oe, "data-settings-jump", l(J)), we = Ve(oe, 1, "", null, we, { active: l(_) === l(J) }), D(St, l(J) === "account" ? "Account" : l(J) === "appearance" ? "Appearance" : l(J) === "background" ? "Desktop background" : l(J) === "taskbar" ? "Home taskbar" : l(J) === "desktop" ? "Desktop" : l(J) === "browser" ? "Browser opening" : l(J) === "applications" ? "Applications" : l(J) === "files" ? "Files & disk" : l(J) === "network" ? "Network" : "About");
    }), z("click", oe, () => x(l(J))), $(F, oe);
  }), k(Ne);
  var Se = w(Ne, 2), Pe = A(Se), Ue = w(A(Pe), 2), ue = A(Ue), Ee = A(ue), Ze = (F) => {
    var J = qS();
    K(() => X(J, "src", r().avatar)), $(F, J);
  }, He = (F) => {
    var J = xr();
    K((oe) => D(J, oe), [() => Hs(r().displayName)]), $(F, J);
  };
  le(Ee, (F) => {
    r().avatar ? F(Ze) : F(He, -1);
  }), k(ue);
  var it = w(ue, 2), pt = A(it), M = C(pt, !0), ae = w(pt, 2), ye = C(ae, !0);
  k(it);
  var P = w(it, 2), V = C(P, !0);
  k(Ue);
  var ge = w(Ue, 2), Ce = A(ge);
  ct(Ce, (F) => a = F, () => a);
  var rt = w(Ce, 2), Fe = C(rt, !0), st = w(rt, 2), Mt = (F) => {
    var J = GS();
    K(() => J.disabled = l(f)), z("click", J, he), $(F, J);
  };
  le(st, (F) => {
    l(I)?.avatar && F(Mt);
  });
  var ar = w(st, 2), gn = (F) => {
    var J = VS();
    $(F, J);
  };
  le(ar, (F) => {
    l(I) || F(gn);
  }), k(ge);
  var Cr = w(ge, 2), or = (F) => {
    var J = KS(), oe = C(J, !0);
    K(() => D(oe, l(u))), $(F, J);
  };
  le(Cr, (F) => {
    l(u) && F(or);
  });
  var at = w(Cr, 2), yt = w(A(at), 2);
  dt(yt), k(at);
  var Q = w(at, 4), ve = w(A(Q), 2);
  Ge(ve, 21, () => A1, (F) => F.value, (F, J) => {
    var oe = JS(), we = C(oe, !0), St = {};
    K((wr) => {
      D(we, l(J).label), St !== (St = wr) && (oe.value = (oe.__value = St) ?? "");
    }, [() => String(l(J).value)]), $(F, oe);
  }), k(ve);
  var qe;
  Ts(ve), k(Q), k(Pe);
  var At = w(Pe, 2), kt = w(A(At), 4);
  Ge(kt, 21, () => ip, (F) => F.id, (F, J) => {
    var oe = YS(), we = A(oe), St = w(we, 1, !0);
    k(oe), K(() => {
      Ve(oe, 1, Gt(r().prefs.theme === l(J).id ? "selected" : "")), X(oe, "data-theme-choice", l(J).id), Ve(we, 1, `swatch ${l(J).id ?? ""}`), D(St, l(J).label);
    }), z("click", oe, () => r().setTheme(l(J).id)), $(F, oe);
  }), k(kt);
  var Ye = w(kt, 2), Yt = w(A(Ye), 2);
  dt(Yt), k(Ye);
  var Gn = w(Ye, 2), vr = w(A(Gn), 2), Vn = A(vr);
  Vn.value = Vn.__value = "90";
  var wn = w(Vn);
  wn.value = wn.__value = "100";
  var Ai = w(wn);
  Ai.value = Ai.__value = "110";
  var ha = w(Ai);
  ha.value = ha.__value = "120", k(vr);
  var Kn;
  Ts(vr), k(Gn);
  var ts = w(Gn, 2), Dr = w(A(ts), 2), rs = A(Dr);
  rs.value = rs.__value = "75";
  var Jn = w(rs);
  Jn.value = Jn.__value = "80";
  var Yn = w(Jn);
  Yn.value = Yn.__value = "90";
  var Ei = w(Yn);
  Ei.value = Ei.__value = "100";
  var rn = w(Ei);
  rn.value = rn.__value = "110";
  var Ti = w(rn);
  Ti.value = Ti.__value = "125";
  var pa = w(Ti);
  pa.value = pa.__value = "150", k(Dr);
  var Ii;
  Ts(Dr), k(ts);
  var ma = w(ts, 2), Oi = w(A(ma), 2);
  dt(Oi), k(ma), k(At);
  var Pi = w(At, 2), Mi = w(A(Pi), 4);
  Ge(Mi, 21, () => Gs, (F) => F.id, (F, J) => {
    var oe = XS(), we = A(oe), St = w(we, 2), wr = C(St, !0);
    k(oe), K(() => {
      Ve(oe, 1, Gt(l(i) === l(J).id ? "selected" : "")), X(oe, "data-wall-choice", l(J).id), X(we, "src", l(s)[l(J).id] || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="), X(we, "data-wallpaper-preview", l(J).id), D(wr, l(J).label);
    }), z("click", oe, () => {
      b(n, l(J).id, !0);
    }), $(F, oe);
  }), k(Mi);
  var ns = w(Mi, 2), va = A(ns), Ho = C(va, !0), is = w(va, 2);
  k(ns), k(Pi);
  var Xn = w(Pi, 2), ss = w(A(Xn), 2), as = A(ss), ga = w(as, 2);
  k(ss);
  var os = w(ss, 2), ls = w(A(os), 2);
  dt(ls), k(os);
  var cs = w(os, 2), us = w(A(cs), 2);
  dt(us), k(cs);
  var fs = w(cs, 2), Qn = w(A(fs), 2);
  dt(Qn);
  var Bo = w(Qn, 2), ds = C(Bo);
  k(fs);
  var ei = w(fs, 2), nn = w(A(ei), 2), hs = A(nn);
  hs.value = hs.__value = "small";
  var ps = w(hs);
  ps.value = ps.__value = "normal";
  var wa = w(ps);
  wa.value = wa.__value = "large", k(nn);
  var Ni;
  Ts(nn), k(ei);
  var ms = w(ei, 2), vs = w(A(ms), 2);
  dt(vs), k(ms);
  var ba = w(ms, 2), gs = w(A(ba), 2);
  dt(gs), k(ba), k(Xn);
  var ws = w(Xn, 2), T = w(A(ws), 2), N = w(A(T), 2);
  dt(N), k(T);
  var B = w(T, 2), ee = w(A(B), 2);
  dt(ee), k(B);
  var pe = w(B, 2), fe = C(pe);
  k(ws);
  var me = w(ws, 2), ze = w(A(me), 2), Ie = w(A(ze), 2), Oe = A(Ie);
  Oe.value = Oe.__value = "normal";
  var Qe = w(Oe);
  Qe.value = Qe.__value = "about:blank";
  var Et = w(Qe);
  Et.value = Et.__value = "blob", k(Ie);
  var ot;
  Ts(Ie), k(ze);
  var mt = w(ze, 2), et = w(A(mt), 2);
  dt(et), k(mt), Jr(2), k(me);
  var tt = w(me, 2), $t = w(A(tt), 4), Wt = A($t);
  ct(Wt, (F) => o = F, () => o);
  var Ut = w(Wt, 2);
  ct(Ut, (F) => c = F, () => c);
  var sn = w(Ut, 2), an = w(sn, 2);
  k($t);
  var Lr = w($t, 2), bs = (F) => {
    var J = QS(), oe = A(J), we = C(oe), St = w(oe, 2), wr = C(St, !0), Rr = w(St, 2);
    k(J), K((br) => {
      Ln(we, `width:${l(R)}%`), D(wr, br);
    }, [() => l(d)?.quota ? `${H(l(d).usage)} used of ${H(l(d).quota)}` : "Storage usage is not available."]), z("click", Rr, () => {
      de();
    }), $(F, J);
  };
  le(Lr, (F) => {
    r().storage?.storageEstimate && F(bs);
  });
  var ti = w(Lr, 2), _s = (F) => {
    var J = sx();
    Ge(J, 21, () => l(j), (oe) => oe.id, (oe, we) => {
      var St = ix(), wr = A(St), Rr = A(wr), br = (lr) => {
        var _r = ex(), xs = A(_r);
        yi(xs, { get app() {
          return l(we);
        } }), k(_r), $(lr, _r);
      }, ka = /* @__PURE__ */ xe(() => Zh(l(we)));
      le(Rr, (lr) => {
        l(ka) && lr(br);
      });
      var ai = w(Rr, 2), on = A(ai), xp = C(on, !0), Ap = w(on, 2), Ep = C(Ap);
      k(ai), k(wr);
      var uu = w(wr, 2), Tp = C(uu, !0), fu = w(uu, 2), Ip = (lr) => {
        var _r = rx();
        Ge(_r, 20, () => l(we).permissions, (xs) => xs, (xs, As) => {
          var Sa = tx(), xa = A(Sa);
          dt(xa);
          var Mp = w(xa, 2), Np = C(Mp, !0);
          k(Sa), K((zp, Cp, Dp) => {
            X(Sa, "title", zp), kr(xa, Cp), D(Np, Dp);
          }, [
            () => Yl(As)?.description || "",
            () => (l(we).grantedPermissions || []).includes(As),
            () => Yl(As)?.title || As
          ]), z("change", xa, () => Y(l(we), As)), $(xs, Sa);
        }), k(_r), $(lr, _r);
      }, Op = (lr) => {
        var _r = nx();
        $(lr, _r);
      };
      le(fu, (lr) => {
        l(we).permissions.length ? lr(Ip) : lr(Op, -1);
      });
      var du = w(fu, 2), hu = A(du), Pp = w(hu, 2);
      k(du), k(St), K((lr, _r) => {
        D(xp, l(we).name), D(Ep, `v${l(we).version ?? ""} · ${lr ?? ""} · ${_r ?? ""}${l(we).signed ? " · signed" : ""}`), D(Tp, l(we).description);
      }, [() => _e(l(we)), () => l(we).source === "custom" ? "HTML/custom app" : l(we).packageSize ? H(l(we).packageSize) : "installed"]), z("click", hu, () => r().openApp(l(we).id)), z("click", Pp, () => {
        r().uninstallApp(l(we).id);
      }), $(oe, St);
    }), k(J), $(F, J);
  }, ys = (F) => {
    var J = ax();
    $(F, J);
  };
  le(ti, (F) => {
    l(j).length ? F(_s) : F(ys, -1);
  }), k(tt);
  var ks = w(tt, 2), Ss = w(A(ks), 4), zi = w(A(Ss), 2);
  dt(zi), Jr(2), k(Ss);
  var ri = w(Ss, 2), Ci = A(ri), _a = C(Ci, !0), Wo = w(Ci, 2);
  k(ri);
  var ya = w(ri, 2), lt = (F) => {
    var J = ox(), oe = C(J, !0);
    K(() => D(oe, l(v))), $(F, J);
  };
  le(ya, (F) => {
    l(v) && F(lt);
  });
  var Xe = w(ya, 2), gr = A(Xe), ni = C(gr), ii = w(gr, 2), Uo = C(ii);
  k(Xe);
  var si = w(Xe, 2), Zo = C(si);
  k(ks);
  var qo = w(ks, 2), su = w(A(qo), 4), Go = A(su), hp = w(A(Go)), pp = C(hp, !0);
  k(Go);
  var Vo = w(Go, 2), mp = w(A(Vo)), vp = C(mp, !0);
  k(Vo);
  var Ko = w(Vo, 2), gp = w(A(Ko)), wp = C(gp, !0);
  k(Ko);
  var Jo = w(Ko, 2), bp = w(A(Jo)), _p = C(bp, !0);
  k(Jo);
  var au = w(Jo, 2), yp = w(A(au)), kp = C(yp, !0);
  k(au), k(su), k(qo);
  var ou = w(qo, 2), lu = w(A(ou), 4), cu = A(lu), Sp = w(cu, 2);
  k(lu), k(ou), k(Se), ct(Se, (F) => S = F, () => S), k(ke), K((F, J, oe, we) => {
    D(M, r().displayName), D(ye, l(I) ? "Signed in on this browser" : "Not signed in"), D(V, l(I) ? "Switch account" : "Sign in"), rt.disabled = !l(I) || l(f), D(Fe, l(f) ? "Saving picture…" : l(I)?.avatar ? "Change picture" : "Choose profile picture"), kr(yt, r().prefs.lockOnOpen), qe !== (qe = F) && (ve.value = (ve.__value = qe) ?? "", Di(ve, qe)), Ba(Yt, l(y)), Kn !== (Kn = J) && (vr.value = (vr.__value = Kn) ?? "", Di(vr, Kn)), Ii !== (Ii = oe) && (Dr.value = (Dr.__value = Ii) ?? "", Di(Dr, Ii)), kr(Oi, r().prefs.animations), D(Ho, l(i) === r().prefs.wallpaper ? "Current background" : "Background selected — not applied yet"), is.disabled = l(i) === r().prefs.wallpaper, Ve(as, 1, Gt(r().prefs.taskbarMode === "docked" ? "selected" : "")), Ve(ga, 1, Gt(r().prefs.taskbarMode === "floating" ? "selected" : "")), kr(ls, r().prefs.taskbarLiquidGlass), kr(us, r().prefs.taskbarAutoHide), Ba(Qn, r().prefs.taskbarTransparency), D(ds, `${r().prefs.taskbarTransparency ?? ""}%`), Ni !== (Ni = r().prefs.taskbarIconSize) && (nn.value = (nn.__value = Ni) ?? "", Di(nn, Ni)), kr(vs, r().prefs.taskbarShowSeconds), kr(gs, r().prefs.clock24Hour), kr(N, r().prefs.showDesktopIcons), kr(ee, r().prefs.reduceMotion), ot !== (ot = r().prefs.browserOpenMode) && (Ie.value = (Ie.__value = ot) ?? "", Di(Ie, ot)), kr(et, r().prefs.browserAutoOpenMode), sn.disabled = l(h), an.disabled = l(h), Ba(zi, l(m)), Ci.disabled = l(g), D(_a, l(g) ? "Applying…" : "Set disk size"), Ln(ni, `width:${l(R)}%`), D(Uo, `${we ?? ""} · ${r().storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"}${l(p) === null ? "" : l(p) ? " · persistent" : " · best effort"}`), D(pp, r().networkInfo.protocol), D(vp, r().networkInfo.host || "Local file"), D(wp, r().networkInfo.origin), D(_p, r().networkInfo.proxy), D(kp, r().networkInfo.webSocket);
  }, [
    () => String(r().prefs.autoLockMinutes),
    () => String(r().prefs.fontScale),
    () => String(r().prefs.zoomLevel),
    () => l(d)?.quota ? `${H(l(d).usage)} used of ${H(l(d).quota)} available (${l(R)}%)` : "Storage usage is not available in this browser."
  ]), Vt("scroll", Se, O), z("click", P, () => r().openSignInPrompt()), z("change", Ce, se), z("click", rt, () => a?.click()), z("change", yt, (F) => r().setLockOnOpen(F.currentTarget.checked)), z("change", ve, (F) => r().setAutoLockMinutes(Number(F.currentTarget.value))), z("input", Yt, (F) => {
    b(y, F.currentTarget.value, !0), r().setPref("accentColor", l(y));
  }), z("change", vr, (F) => r().setPref("fontScale", Number(F.currentTarget.value))), z("change", Dr, (F) => r().setZoomLevel(Number(F.currentTarget.value))), z("change", Oi, (F) => r().setPref("animations", F.currentTarget.checked)), z("click", is, ie), z("click", as, () => r().setPref("taskbarMode", "docked")), z("click", ga, () => r().setPref("taskbarMode", "floating")), z("change", ls, (F) => r().setPref("taskbarLiquidGlass", F.currentTarget.checked)), z("change", us, (F) => r().setPref("taskbarAutoHide", F.currentTarget.checked)), z("input", Qn, (F) => Ae(Number(F.currentTarget.value))), z("change", Qn, () => r().savePrefs()), z("change", nn, (F) => r().setPref("taskbarIconSize", F.currentTarget.value)), z("change", vs, (F) => r().setPref("taskbarShowSeconds", F.currentTarget.checked)), z("change", gs, (F) => r().setPref("clock24Hour", F.currentTarget.checked)), z("change", N, (F) => r().setPref("showDesktopIcons", F.currentTarget.checked)), z("change", ee, (F) => r().setReduceMotion(F.currentTarget.checked)), z("click", fe, () => {
    r().resetPrefs(), b(y, r().prefs.accentColor, !0), r().showToast("Desktop settings reset");
  }), z("change", Ie, (F) => {
    r().prefs.browserOpenMode = F.currentTarget.value, r().savePrefs();
  }), z("change", et, (F) => {
    r().prefs.browserAutoOpenMode = F.currentTarget.checked, r().savePrefs();
  }), z("change", Wt, Te), z("change", Ut, G), z("click", sn, () => o?.click()), z("click", an, () => c?.click()), z("input", zi, (F) => {
    b(m, Number(F.currentTarget.value) || 10, !0);
  }), z("click", Ci, re), z("click", Wo, () => {
    de();
  }), z("click", Zo, () => {
    L();
  }), z("click", cu, () => r().logout()), z("click", Sp, () => r().returnToStartup()), $(e, ke), gt();
}
Dt([
  "click",
  "change",
  "input"
]);
var ux = /* @__PURE__ */ U('<div class="about-app"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/> <h2>HummingOS</h2> <p>Browser desktop · JavaScript mode</p> <dl><div><dt>Environment</dt><dd>JavaScript only</dd></div> <div><dt>Platform</dt><dd> </dd></div> <div><dt>Storage</dt><dd> </dd></div> <div><dt>Desktop</dt><dd>HummingOS shell (Svelte 5)</dd></div> <div><dt>Applications</dt><dd> </dd></div> <div><dt>Executables</dt><dd>HMNG packages · HTML apps</dd></div></dl> <p class="about-credit">Original code and materials by humming[bird]Tech. Used and modified under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p></div>');
function fx(e, t) {
  vt(t, !0);
  var r = ux(), n = w(A(r), 6), i = w(A(n), 2), s = w(A(i)), a = C(s);
  k(i);
  var o = w(i, 2), c = w(A(o)), u = C(c, !0);
  k(o);
  var f = w(o, 4), d = w(A(f)), h = C(d);
  k(f), Jr(2), k(n), Jr(2), k(r), K(() => {
    D(a, `HummingOS ${t.controller.version ?? ""}`), D(u, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), D(h, `${t.controller.apps.length ?? ""} registered`);
  }), $(e, r), gt();
}
var es = [
  0,
  97,
  115,
  109,
  1,
  0,
  0,
  0
], dx = [...es], hx = [
  ...es,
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
], px = [
  ...es,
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
], mx = [
  ...es,
  5,
  4,
  1,
  3,
  1,
  1
], vx = [
  ...es,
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
], gx = [
  0,
  97,
  115,
  109,
  13,
  0,
  1,
  0
], wx = [
  ...es,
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
var bl = null;
function lp(e = !1) {
  if (bl && !e) return bl;
  const t = typeof WebAssembly < "u", r = typeof SharedArrayBuffer < "u", n = typeof globalThis < "u" && globalThis.crossOriginIsolated === !0, i = {
    core: t && li(dx),
    gc: t && li(px),
    simd: t && li(hx),
    threads: t && r && n && li(mx),
    exceptions: t && li(vx),
    componentModel: t && li(gx),
    memory64: t && li(wx),
    crossOriginIsolated: n
  };
  return bl = i, i;
}
function bx(e, t) {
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
var _l = {
  wasm: "core",
  "wasm-gc": "gc",
  "wasm-simd": "simd",
  "wasm-threads": "threads",
  "wasm-exceptions": "exceptions",
  "wasm-component": "componentModel"
}, _x = /* @__PURE__ */ new Set([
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
function yx(e, t) {
  if (e.requiredRuntimes?.length) return e.requiredRuntimes;
  const r = /* @__PURE__ */ new Set();
  if (e.entry.html && r.add("html"), (e.entry.module || e.entry.worker) && r.add("esm"), e.entry.worker && r.add("worker"), e.entry.variant) for (const n of Object.values(e.entry.variant))
    n.html && r.add("html"), n.module && r.add("esm");
  for (const n of t?.modules || [])
    n.type.startsWith("wasm") && r.add("wasm"), (n.type === "wasm-gc" || n.type === "wasmgc") && r.add("wasm-gc"), n.type === "wasm-component" && r.add("wasm-component"), n.type === "webcomponent" && r.add("webcomponents");
  return Array.from(r);
}
function kx(e, t, r) {
  const n = [], i = [], s = !!(e.entry.variant && (e.entry.variant.default || e.entry.variant["no-wasm-gc"]));
  e.compatibility?.minRuntime && c0("1.0.0", e.compatibility.minRuntime) < 0 && (n.push("runtime"), i.push(`This application needs HummingOS runtime ${e.compatibility.minRuntime} or newer.`));
  for (const o of yx(e, r)) {
    if (o in _l) {
      if (!t[_l[o]]) {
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
    _x.has(o) || (n.push(o), i.push(`This application needs the "${o}" runtime, which this version of HummingOS does not support.`));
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
      u && (t[_l[c]] || n.includes(c) || (s ? i.push(`${f} is not available in this browser; the fallback build will be used.`) : (n.push(c), i.push(`This application needs ${f}, which this browser does not support.`))));
  }
  return {
    ok: n.length === 0,
    missing: n,
    messages: i
  };
}
var Sx = [
  "app/",
  "index/",
  "META-INF/"
], xx = /* @__PURE__ */ new Set([
  "mimetype",
  "hmng.json",
  "integrity.json"
]);
function Rf(e) {
  let t = String(e || "").replace(/\\/g, "/");
  for (; t.startsWith("./"); ) t = t.slice(2);
  return t = t.replace(/^\/+/, ""), !t || xx.has(t) || Sx.some((r) => t.startsWith(r)) ? t : "app/" + t;
}
var cp = `:root{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="light"]{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="dark"]{color-scheme:dark;--hummingos-bg:#1b2128;--hummingos-surface:#202730;--hummingos-surface-2:#252c35;--hummingos-text:#e7edf3;--hummingos-muted:#a9b5c0;--hummingos-border:#3a4652;--hummingos-accent:#5b9fd4;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#00000066}
html{background-color:var(--hummingos-bg);color:var(--hummingos-text)}`;
function vi(e) {
  const t = (typeof e == "string" ? e : e && typeof e == "object" && "theme" in e ? String(e.theme ?? "") : "").trim().toLowerCase();
  return t === "night" || t === "graphite" || t === "forest" || t === "dark" ? "dark" : "light";
}
function _o(e) {
  return vi(e) === "dark" ? "#1b2128" : "#f4f7fb";
}
var Ax = `(function () {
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
function Ex(e, t) {
  const r = vi(t), n = `<style id="hummingos-theme">${cp}</style><script data-hummingos-theme-bootstrap>window.__HUMMINGOS_THEME__=${JSON.stringify(r)};${Ax}<\/script>`, i = String(e ?? ""), s = /<head\b[^>]*>/i.exec(i);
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
var Tx = 33554432;
function Ix(e, t) {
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
async function Ox(e, t) {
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
function Px(e) {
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
        return { data: ia(y) };
      }
      case "fs.writeFile": {
        f("storage");
        const v = String(g.path ?? ""), y = g.data === void 0 || g.data === null ? "" : String(g.data), S = g.encoding === "base64" ? mo(y) : y;
        return await t.files.write(v, S), !0;
      }
      case "fs.list":
        return f("storage"), { entries: await t.files.list(g.prefix ? String(g.prefix) : void 0) };
      case "fs.remove":
        return f("storage"), await t.files.remove(String(g.path ?? "")), !0;
      case "downloads.save": {
        f("downloads");
        const v = g.data === void 0 || g.data === null ? "" : String(g.data), y = g.encoding === "base64" ? mo(v) : new TextEncoder().encode(v), S = new Blob([y], { type: String(g.mime || "application/octet-stream") });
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
        if (r.allowedHosts && r.allowedHosts.length && !Ix(v.hostname, r.allowedHosts)) throw new te("HMNG_PERMISSION_DENIED", `"${v.hostname}" is not in the allowed host list of this application.`);
        const y = {};
        if (g.headers && typeof g.headers == "object") for (const [x, O] of Object.entries(g.headers)) y[x] = String(O);
        const S = {
          method: String(g.method || "GET").toUpperCase(),
          headers: y,
          body: g.body === null || g.body === void 0 ? null : String(g.body)
        }, _ = r.fetch ? await r.fetch(v.href, S) : await Ox(v.href, S), E = r.maxFetchBytes || Tx;
        if (_.bytes.byteLength > E) throw new te("HMNG_BAD_REQUEST", "The network response is too large for a sandboxed application.");
        return {
          ok: _.ok,
          status: _.status,
          statusText: _.statusText,
          url: _.url,
          headers: _.headers,
          body: ia(_.bytes)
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
    Promise.resolve().then(() => d(S, _)).then((E) => c({
      __hummingosReply: !0,
      token: i,
      id: y,
      ok: !0,
      result: E === void 0 ? null : E
    }), (E) => c({
      __hummingosReply: !0,
      token: i,
      id: y,
      ok: !1,
      error: {
        message: jd(E),
        code: wg(E) ? E.code : "HMNG_ERROR"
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
function Mx(e) {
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
  return Nx.replace("__HUMMINGOS_CONFIG__", r);
}
var Nx = `(function () {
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
})();`, zx = /(\b(?:import|export)\s+(?:[^'";]*?\s+from\s+)?)(['"])([^'"\n]+)\2/g, Cx = /(\bimport\s*\(\s*)(['"])([^'"\n]+)\2/g, Dx = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
function ic(e, t, r) {
  const n = (s) => {
    if (!s) return s;
    if (s.startsWith("hmng:/")) return "hmng:/" + (s.slice(6).startsWith("app/") ? s.slice(6) : "app/" + s.slice(6).replace(/^\/+/, ""));
    if (!s.startsWith("./") && !s.startsWith("../") && !s.startsWith("/")) return s;
    const a = s.split("#")[0].split("?")[0], o = Lh(t, a), c = [
      o,
      o + ".js",
      o + ".mjs",
      o + "/index.js"
    ];
    for (const u of c) if (u && r[u]) return "hmng:/" + u;
    return s;
  };
  let i = e.replace(zx, (s, a, o, c) => {
    const u = n(c);
    return u === c ? s : `${a}${o}${u}${o}`;
  });
  return i = i.replace(Cx, (s, a, o, c) => {
    const u = n(c);
    return u === c ? s : `${a}${o}${u}${o}`;
  }), i;
}
function Ks(e, t) {
  return `data:${Fo(e)};base64,${ia(t[e])}`;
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
  return i.startsWith("app/") ? s = i : i.startsWith("/") ? s = "app/" + i.replace(/^\/+/, "") : s = Lh(t, i), s && r[s] ? s : null;
}
function sc(e, t, r) {
  return e.replace(Dx, (n, i, s) => {
    const a = ui(s, t, r);
    return a ? `url("${Ks(a, r)}")` : n;
  });
}
function Lx(e, t, r) {
  return e.split(",").map((n) => {
    const i = n.trim();
    if (!i) return i;
    const s = i.split(/\s+/), a = ui(s[0], t, r);
    return a && (s[0] = Ks(a, r)), s.join(" ");
  }).join(", ");
}
function Rx(e, t) {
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
var Fx = `(function () {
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
function up() {
  const e = globalThis.crypto;
  if (e?.getRandomValues) {
    const t = /* @__PURE__ */ new Uint8Array(16);
    return e.getRandomValues(t), Array.from(t, (r) => r.toString(16).padStart(2, "0")).join("");
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function $x(e, t, r) {
  const n = kf(e.name), i = "hmng:/" + r;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${n}</title><style>html,body{margin:0;height:100%;font-family:system-ui,sans-serif}#hmng-root{height:100%}</style></head>
<body data-hmng-entry="${t}"><div id="hmng-root"></div>
<script type="module">import '${kf(i)}';<\/script>
</body>
</html>`;
}
function jx(e, t) {
  const r = e.head, n = r.querySelector("meta[charset]");
  let i = n || null;
  const s = n ? n.nextSibling : r.firstChild;
  for (const a of t)
    i ? r.insertBefore(a, i.nextSibling) : r.insertBefore(a, s), i = a;
}
function Hx(e, t, r, n) {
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
    y && v.setAttribute("media", y), v.setAttribute("data-hmng-href", m), v.textContent = sc(Ar(r[g]), g, r), p.replaceWith(v);
  }
  for (const p of Array.from(s.querySelectorAll("style"))) p.textContent = sc(p.textContent || "", o, r);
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
      const E = Ar(r[y]);
      _.textContent = S === "module" || /^(text|application)\/(javascript|ecmascript)/.test(S) || !S ? ic(E, y, r) : E, p.replaceWith(_);
      continue;
    }
    const g = String(p.getAttribute("type") || "").toLowerCase(), v = p.textContent || "";
    (g === "module" || /\bimport\s*[({'"]/.test(v)) && (p.textContent = ic(v, o, r));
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
    v && g.setAttribute(m, Ks(v, r));
  }
  for (const p of Array.from(s.querySelectorAll("link[href]"))) {
    if (String(p.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const m = ui(p.getAttribute("href") || "", o, r);
    m && p.setAttribute("href", Ks(m, r));
  }
  for (const p of Array.from(s.querySelectorAll("img[srcset], source[srcset]"))) {
    const m = p.getAttribute("srcset") || "";
    p.setAttribute("srcset", Lx(m, o, r));
  }
  for (const p of Array.from(s.querySelectorAll("use, image"))) for (const m of ["href", "xlink:href"]) {
    const g = p.getAttribute(m);
    if (!g) continue;
    const v = g.indexOf("#"), y = v >= 0 ? g.slice(0, v) : g, S = v >= 0 ? g.slice(v) : "", _ = ui(y, o, r);
    _ && p.setAttribute(m, Ks(_, r) + S);
  }
  const c = s.createElement("meta");
  c.setAttribute("http-equiv", "Content-Security-Policy"), c.setAttribute("content", n.csp);
  const u = s.createElement("script");
  u.setAttribute("type", "application/json"), u.setAttribute("id", "hmng-vfs"), u.textContent = n.payloadJson;
  const f = s.createElement("style");
  f.setAttribute("data-hmng", "theme"), f.textContent = n.themeCss;
  const d = s.createElement("script");
  d.setAttribute("data-hmng", "bootstrap"), d.textContent = Fx;
  const h = s.createElement("script");
  return h.setAttribute("data-hmng", "sdk"), h.textContent = n.sdkSource, jx(s, [
    c,
    u,
    f,
    d,
    h
  ]), `<!doctype html>
` + s.documentElement.outerHTML;
}
function Bx(e, t, r, n) {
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
      data: sc(Ar(a), s, e),
      mime: o
    } : /\.m?js$/i.test(c) ? i.files[s] = {
      encoding: "text",
      data: ic(Ar(a), s, e),
      mime: "text/javascript"
    } : i0(s) && o !== "application/wasm" ? i.files[s] = {
      encoding: "text",
      data: Ar(a),
      mime: o
    } : i.files[s] = {
      encoding: "base64",
      data: ia(a),
      mime: o
    };
  }
  return i;
}
async function Wx(e, t) {
  const r = {};
  for (const [n, i] of Object.entries(e.imports || {})) {
    let s = null;
    if (typeof t == "function" ? s = await t(i) : t && (s = t[i] ?? null), !s) throw new te("HMNG_UNSUPPORTED_RUNTIME", `This application needs the shared runtime module "${i}" for "${n}", but it is not available.`);
    r[n] = s;
  }
  return r;
}
function iu(e, t) {
  if (!t) return e.slice();
  const r = new Set(e);
  return Array.from(new Set(t.filter((n) => r.has(n))));
}
function fp(e, t, r, n, i, s) {
  const { manifest: a, files: o, entry: c, features: u } = e, f = vi(Ff(t.host)), d = Bx(o, n, i, f), h = JSON.stringify(d).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  let p;
  c.kind === "html" ? p = Ar(o[c.path] || /* @__PURE__ */ new Uint8Array()) : p = $x(a, c.kind, c.path);
  const m = Mx({
    token: n,
    app: {
      id: a.id,
      name: a.name,
      version: a.version
    },
    permissions: s,
    theme: f,
    wasmFeatures: { ...u }
  }), g = Hx(p, c.path, o, {
    manifest: a,
    csp: Rx(a, s),
    payloadJson: h,
    sdkSource: m,
    themeCss: cp
  }), v = document.createElement("iframe");
  v.className = "hmng-app-frame", v.title = t.title || a.name || a.id, v.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups allow-downloads"), v.setAttribute("allow", "fullscreen; autoplay; clipboard-read; clipboard-write"), v.dataset.hmngApp = a.id, v.style.cssText = `display:block;width:100%;height:100%;border:0;background:${_o(f)};color-scheme:${f}`, t.container.appendChild(v);
  const y = {
    ...t.host,
    app: {
      id: a.id,
      name: a.name,
      version: a.version
    },
    permissions: s,
    theme: () => vi(Ff(t.host)),
    onThemeChange: (O) => {
      if (typeof t.host.onThemeChange != "function") return () => {
      };
      const I = t.host.onThemeChange((j) => {
        const R = vi(j);
        try {
          v.style.background = _o(R), v.style.colorScheme = R;
        } catch {
        }
        O(R);
      });
      return typeof I == "function" ? I : () => {
      };
    }
  };
  let S;
  try {
    S = Px({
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
    const I = O.data;
    if (!(!I || I.__hummingosRuntime !== !0 || I.token !== n)) {
      if (I.type === "error") {
        const j = String(I.message || "Application error");
        console.error(`[HMNG] ${a.name}: ${j}`), t.onError?.(j);
      }
      if (I.type === "homekey") {
        const j = String(I.phase || "");
        try {
          window.dispatchEvent(new CustomEvent("hummingos-home-key", { detail: {
            phase: j,
            repeat: I.repeat === !0
          } }));
        } catch {
        }
      }
    }
  };
  window.addEventListener("message", _);
  let E = !1;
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
    sendEvent(O, I) {
      S.sendEvent(O, I);
    },
    setPermissions(O) {
      const I = iu(a.permissions, O);
      y.permissions = I, S.setPermissions(I);
    },
    dispose() {
      if (!E) {
        E = !0, window.removeEventListener("message", _), S.dispose();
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
    throw x.dispose(), new te("HMNG_LAUNCH", `The application page could not be created: ${jd(O)}`);
  }
  return x;
}
function Ff(e) {
  try {
    return e.theme ? e.theme() : "light";
  } catch {
    return "light";
  }
}
async function dp(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || !(e.packageBytes instanceof Uint8Array)) throw new te("HMNG_BAD_REQUEST", "launchHmngApp needs package bytes.");
  if (!e.container) throw new te("HMNG_BAD_REQUEST", "launchHmngApp needs a container element.");
  const r = await mi(e.packageBytes), n = lp(), i = kx(r.manifest, n, r.moduleIndex);
  if (!i.ok) throw new te("HMNG_CAPABILITY", i.messages.join(" ") || "This application cannot run in this browser.");
  const s = bx(r.manifest.entry, n), a = await Wx(r.manifest, e.sharedModules), o = {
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
  }, c = iu(r.manifest.permissions, e.permissions);
  return fp(o, e, t, up(), a, c);
}
async function Ux(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || typeof e.html != "string") throw new te("HMNG_BAD_REQUEST", "launchHtmlApp needs HTML content.");
  if (!e.container) throw new te("HMNG_BAD_REQUEST", "launchHtmlApp needs a container element.");
  const r = Rf(e.htmlBasePath || "app/index.html");
  if (!r.startsWith("app/")) throw new te("HMNG_UNSAFE_PATH", `HTML entry must be under app/: "${r}".`);
  const n = {};
  for (const [c, u] of Object.entries(e.files || {})) {
    const f = Rf(c);
    f.startsWith("app/") && (n[f] = typeof u == "string" ? bf(u) : new Uint8Array(u));
  }
  n[r] = bf(e.html);
  const i = lp(), s = {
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
  }, o = iu(s.permissions, e.permissions);
  return fp(a, e, t, up(), {}, o);
}
async function Zx(e, t) {
  return import(
    /* @vite-ignore */
    new URL(`./assets/platform/${e}.js?v=${encodeURIComponent(t)}`, document.baseURI).href
  );
}
var qx = /* @__PURE__ */ U('<div class="hmng-overlay" role="status">Loading App Studio…</div>'), Gx = /* @__PURE__ */ U('<div class="hmng-error" role="alert"><b>App Studio could not start</b> <p> </p> <button type="button">Close window</button></div>'), Vx = /* @__PURE__ */ U('<div class="studio-host-wrap"><div class="studio-host"></div> <!> <!></div>');
function Kx(e, t) {
  vt(t, !0);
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
    const I = /* @__PURE__ */ new Map(), j = /* @__PURE__ */ new Map();
    return {
      app: {
        id: x,
        name: O,
        version: "preview"
      },
      permissions: [],
      storage: {
        get: (R) => I.has(R) ? I.get(R) : null,
        set: (R, H) => {
          I.set(R, H);
        },
        delete: (R) => {
          I.delete(R);
        },
        keys: () => Array.from(I.keys()),
        clear: () => {
          I.clear();
        }
      },
      files: {
        read: (R) => j.get(R) || null,
        write: (R, H) => {
          j.set(R, typeof H == "string" ? new TextEncoder().encode(H) : H);
        },
        list: (R) => Array.from(j.keys()).filter((H) => !R || H.startsWith(R)),
        remove: (R) => {
          j.delete(R);
        }
      },
      notify: (R, H) => t.controller.notify(R, H),
      download: (R, H) => t.controller.downloadBlob(R, H),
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
  function p(x) {
    let O = null, I = null, j = null, R = !1;
    const H = () => {
      if (O && (O.remove(), O = null), j) {
        try {
          j();
        } catch {
        }
        j = null;
      }
      if (I) {
        try {
          I.dispose();
        } catch {
        }
        I = null;
      }
      x.replaceChildren();
    }, q = {
      showHtml(re) {
        if (R) return;
        H();
        const L = vi(t.controller.prefs.theme);
        O = document.createElement("iframe"), O.className = "aw-preview-frame", O.title = "App preview", O.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups"), O.style.cssText = `display:block;width:100%;height:100%;border:0;background:${_o(L)};color-scheme:${L}`;
        const ie = (se) => {
          const he = vi(se);
          if (O) {
            O.style.background = _o(he), O.style.colorScheme = he;
            try {
              O.contentWindow?.postMessage({
                __hummingosTheme: !0,
                theme: he
              }, "*");
            } catch {
            }
          }
        };
        O.srcdoc = Ex(re, L), O.addEventListener("load", () => ie(t.controller.prefs.theme)), j = t.controller.onThemeChange(ie), x.append(O);
      },
      async showHmng(re) {
        if (!R) {
          H();
          try {
            const L = await mi(re);
            if (R) return;
            const ie = h(L.manifest.id, L.manifest.name);
            ie.permissions = L.manifest.permissions.slice(), I = await dp({
              packageBytes: re,
              container: x,
              appId: L.manifest.id,
              title: L.manifest.name,
              permissions: L.manifest.permissions.slice(),
              host: ie,
              sharedModules: t.controller.resolveSharedModule,
              dialogMessage: (se, he) => t.controller.notify(se, he),
              onError: (se) => console.error("[HummingOS App Studio preview] " + se)
            }), R && (I.dispose(), I = null);
          } catch (L) {
            throw L instanceof Error ? L : new Error(String(L));
          }
        }
      },
      dispose() {
        R = !0, H(), o.delete(de);
      }
    }, de = () => q.dispose();
    return o.add(de), q;
  }
  const m = {
    listApps: () => t.controller.apps.map(u),
    async readAppFiles(x) {
      const O = t.controller.appFor(x);
      if (!O) return null;
      const I = u(O);
      try {
        if (O.runtime === "html") {
          const R = [];
          for (const [H, q] of Object.entries(O.files || {})) typeof q == "string" && R.push({
            name: H,
            kind: f(H),
            content: q
          });
          return !R.length && typeof O.html == "string" && R.push({
            name: "index.html",
            kind: "text",
            content: O.html
          }), {
            info: I,
            files: R
          };
        }
        if (O.runtime === "hmng" && t.controller.storage?.appReadPackage) {
          const R = await t.controller.storage.appReadPackage(O.id);
          if (R) {
            const H = await mi(new Uint8Array(await R.arrayBuffer())), q = [];
            for (const [de, re] of Object.entries(H.files)) {
              const L = de.replace(/^app\//, ""), ie = f(L);
              q.push(ie === "text" ? {
                name: L,
                kind: ie,
                content: d(re)
              } : {
                name: L,
                kind: ie
              });
            }
            return {
              info: I,
              files: q
            };
          }
        }
        const j = c[O.id];
        if (j) {
          const R = await fetch(`./assets/apps/${j}/index.html?v=${encodeURIComponent(t.controller.version)}`, { cache: "no-cache" });
          if (!R.ok) return {
            info: I,
            files: []
          };
          const H = [{
            name: "index.html",
            kind: "text",
            content: await R.text()
          }], q = O.icon || O.iconFallback || "";
          if (q && !/^data:/i.test(q)) {
            const de = q.split("/").slice(-2).join("/");
            H.push({
              name: de,
              kind: "image",
              url: q
            });
          }
          return {
            info: I,
            files: H
          };
        }
        return {
          info: I,
          files: []
        };
      } catch (j) {
        return console.warn("[HummingOS App Studio] Could not read app files", x, j), {
          info: I,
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
      const I = t.controller.windows.find((j) => j.appId === x && j.id !== t.win.id);
      I && t.controller.closeWindow(I.id), await t.controller.installer.uninstall(x), await t.controller.refreshApps();
    },
    openApp(x) {
      t.controller.openApp(x);
    },
    async installHmng(x, O) {
      return t.controller.promptInstallHmng(x, O);
    },
    exportFile(x, O, I) {
      t.controller.downloadBytes(x, O, I);
    },
    createPreview: p,
    showToast(x) {
      t.controller.showToast(x);
    }
  };
  sr(async () => {
    try {
      const x = await Zx("studio", t.controller.version);
      if (a) return;
      if (typeof x.mountAppStudio != "function") throw new Error("The App Studio module did not load correctly.");
      s = x.mountAppStudio(r, m), b(n, !1);
    } catch (x) {
      if (a) return;
      b(n, !1), b(i, x instanceof Error ? x.message : String(x), !0), console.error("[HummingOS] App Studio could not load", x);
    }
  }), Xi(() => {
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
  var g = Vx(), v = A(g);
  ct(v, (x) => r = x, () => r);
  var y = w(v, 2), S = (x) => {
    var O = qx();
    $(x, O);
  };
  le(y, (x) => {
    l(n) && !l(i) && x(S);
  });
  var _ = w(y, 2), E = (x) => {
    var O = Gx(), I = w(A(O), 2), j = C(I, !0), R = w(I, 2);
    k(O), K(() => D(j, l(i))), z("click", R, () => t.controller.closeWindow(t.win.id)), $(x, O);
  };
  le(_, (x) => {
    l(i) && x(E);
  }), k(g), $(e, g), gt();
}
Dt(["click"]);
var Jx = /* @__PURE__ */ U('<div class="hmng-overlay" role="status"> </div>'), Yx = /* @__PURE__ */ U('<div class="hmng-error" role="alert"><b> </b> <p> </p> <button type="button">Close window</button></div>'), Xx = /* @__PURE__ */ U('<div class="hmng-app-wrap"><div class="hmng-host"></div> <!> <!></div>');
function Qx(e, t) {
  vt(t, !0);
  let r, n = /* @__PURE__ */ Z(""), i = /* @__PURE__ */ Z(!0), s = null, a = !1;
  const o = /* @__PURE__ */ xe(() => t.app.grantedPermissions || []);
  Kt(() => {
    const m = l(o);
    try {
      s?.setPermissions(m.slice());
    } catch {
    }
  }), sr(async () => {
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
        s = await dp({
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
        for (const [E, x] of Object.entries(v))
          typeof x == "string" && (_["app/" + E.replace(/^\.?\//, "")] = x);
        if (_["app/" + y] = S, a) return;
        s = await Ux({
          html: S,
          files: _,
          htmlBasePath: "app/" + y,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          window: t.app.window,
          host: m,
          dialogMessage: (E, x) => t.controller.notify(E, x),
          onError: g
        });
      }
      a ? (s?.dispose(), s = null) : b(i, !1);
    } catch (m) {
      if (a) return;
      b(i, !1), b(n, m instanceof Error ? m.message : String(m), !0), console.error("[HummingOS] " + t.app.name + " could not start", m);
    }
  }), Xi(() => {
    a = !0;
    try {
      s?.dispose();
    } catch {
    }
    s = null;
  });
  var c = Xx(), u = A(c);
  ct(u, (m) => r = m, () => r);
  var f = w(u, 2), d = (m) => {
    var g = Jx(), v = C(g);
    K(() => D(v, `Starting ${t.app.name ?? ""}…`)), $(m, g);
  };
  le(f, (m) => {
    l(i) && !l(n) && m(d);
  });
  var h = w(f, 2), p = (m) => {
    var g = Yx(), v = A(g), y = C(v), S = w(v, 2), _ = C(S, !0), E = w(S, 2);
    k(g), K(() => {
      D(y, `${t.app.name ?? ""} could not start`), D(_, l(n));
    }), z("click", E, () => t.controller.closeWindow(t.win.id)), $(m, g);
  };
  le(h, (m) => {
    l(n) && m(p);
  }), k(c), K(() => X(u, "data-hmng-host", t.app.id)), $(e, c), gt();
}
Dt(["click"]);
var e2 = /* @__PURE__ */ U('<div class="os-app-missing">This application is not available.</div>');
function t2(e, t) {
  vt(t, !0);
  let r = xi(t, "controller", 7), n = /* @__PURE__ */ Z(0);
  Kt(() => {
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
  Kt(() => {
    const h = r().storage;
    h && typeof h.readFile == "function" && (a.storage = s(h));
  });
  var o = Kr(), c = Rt(o), u = (h) => {
    var p = Kr(), m = Rt(p), g = (I) => {
      W1(I, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, v = (I) => {
      yS(I, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, y = (I) => {
      IS(I, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, S = (I) => {
      MS(I, {});
    }, _ = (I) => {
      var j = Kr(), R = Rt(j);
      Bv(R, () => t.win.id, (H) => {
        US(H, { get api() {
          return a;
        } });
      }), $(I, j);
    }, E = (I) => {
      cx(I, { get controller() {
        return r();
      } });
    }, x = (I) => {
      fx(I, { get controller() {
        return r();
      } });
    }, O = (I) => {
      Kx(I, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    };
    le(m, (I) => {
      t.app.component === "browser" ? I(g) : t.app.component === "files" ? I(v, 1) : t.app.component === "editor" ? I(y, 2) : t.app.component === "calculator" ? I(S, 3) : t.app.component === "console" ? I(_, 4) : t.app.component === "settings" ? I(E, 5) : t.app.component === "about" ? I(x, 6) : t.app.component === "studio" && I(O, 7);
    }), $(h, p);
  }, f = (h) => {
    Qx(h, {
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
    var p = e2();
    $(h, p);
  };
  le(c, (h) => {
    t.app?.runtime === "builtin" ? h(u) : t.app ? h(f, 1) : h(d, -1);
  }), $(e, o), gt();
}
var r2 = /* @__PURE__ */ U('<span class="os-window-app-icon"><!></span>'), n2 = /* @__PURE__ */ U('<section role="dialog"><header class="os-window-titlebar"><div class="os-window-caption"><!> <strong> </strong></div> <div class="os-window-controls"><button type="button" data-window-action="minimize" title="Minimize" aria-label="Minimize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5h8" stroke="currentColor" stroke-width="1.4"></path></svg></button> <button type="button" data-window-action="maximize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.4"></rect></svg></button> <button type="button" data-window-action="close" class="close" title="Close" aria-label="Close"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.4"></path></svg></button></div></header> <div class="os-window-body"><!></div></section>');
function i2(e, t) {
  vt(t, !0);
  const r = /* @__PURE__ */ xe(() => t.controller.appFor(t.win.appId));
  let n, i = /* @__PURE__ */ Z(!1), s = null, a = {
    width: t.win.width,
    height: t.win.height
  };
  function o(I) {
    if (I.button !== 0 || t.win.maximized) return;
    const j = I.target;
    if (j.closest("button") || j.closest(".humming-browser-tab") || j.closest(".humming-browser-tabbar")) return;
    t.controller.focusWindow(t.win.id);
    const R = I.currentTarget, H = {
      x: I.clientX,
      y: I.clientY,
      left: t.win.left,
      top: t.win.top
    };
    b(i, !0);
    try {
      R.setPointerCapture(I.pointerId);
    } catch {
    }
    const q = (re) => {
      if (re.pointerId !== I.pointerId) return;
      const L = t.controller.uiScale || 1;
      t.controller.moveWindow(t.win.id, H.left + (re.clientX - H.x) / L, H.top + (re.clientY - H.y) / L);
    }, de = (re) => {
      re.pointerId === I.pointerId && (b(i, !1), R.removeEventListener("pointermove", q), R.removeEventListener("pointerup", de), R.removeEventListener("pointercancel", de));
    };
    R.addEventListener("pointermove", q), R.addEventListener("pointerup", de), R.addEventListener("pointercancel", de);
  }
  function c() {
    typeof ResizeObserver > "u" || !n || (s = new ResizeObserver(() => {
      if (!n || t.win.maximized) return;
      const I = n.getBoundingClientRect(), j = t.controller.uiScale || 1, R = Math.round(I.width / j), H = Math.round(I.height / j);
      Math.abs(R - t.win.width) < 2 && Math.abs(H - t.win.height) < 2 || R === a.width && H === a.height || (a = {
        width: R,
        height: H
      }, t.controller.resizeWindow(t.win.id, R, H));
    }), s.observe(n));
  }
  Kt(() => {
    n && !s && c();
  }), Xi(() => {
    s?.disconnect(), s = null;
  });
  var u = n2();
  let f;
  var d = A(u), h = A(d), p = A(h), m = (I) => {
    var j = r2(), R = A(j);
    yi(R, { get app() {
      return l(r);
    } }), k(j), K(() => X(j, "data-app-icon", t.win.appId)), $(I, j);
  };
  le(p, (I) => {
    l(r) && I(m);
  });
  var g = w(p, 2), v = C(g, !0);
  k(h);
  var y = w(h, 2), S = A(y), _ = w(S, 2), E = w(_, 2);
  k(y), k(d);
  var x = w(d, 2), O = A(x);
  t2(O, {
    get controller() {
      return t.controller;
    },
    get win() {
      return t.win;
    },
    get app() {
      return l(r);
    }
  }), k(x), k(u), ct(u, (I) => n = I, () => n), K((I) => {
    f = Ve(u, 1, "os-window", null, f, {
      maximized: t.win.maximized,
      minimized: t.win.minimized,
      dragging: l(i)
    }), X(u, "data-app", t.win.appId), X(u, "data-window", t.win.id), X(u, "aria-label", t.win.title), Ln(u, I), D(v, t.win.title), X(_, "title", t.win.maximized ? "Restore" : "Maximize"), X(_, "aria-label", t.win.maximized ? "Restore" : "Maximize"), X(x, "id", `body-${t.win.id}`);
  }, [() => `left:${t.win.left}px;top:${t.win.top}px;width:${t.win.width}px;height:${t.win.height}px;z-index:${t.win.z};min-width:${Math.min(t.win.width, Math.max(290, l(r)?.window.minWidth || 0))}px;min-height:${Math.min(t.win.height, Math.max(210, l(r)?.window.minHeight || 0))}px`]), z("pointerdown", u, () => t.controller.focusWindow(t.win.id)), z("pointerdown", d, o), z("dblclick", d, (I) => {
    I.target.closest("button,.humming-browser-tab,.humming-browser-tabbar") || t.controller.toggleMaximize(t.win.id);
  }), z("click", S, (I) => {
    I.stopPropagation(), t.controller.minimizeWindow(t.win.id);
  }), z("click", _, (I) => {
    I.stopPropagation(), t.controller.toggleMaximize(t.win.id);
  }), z("click", E, (I) => {
    I.stopPropagation(), t.controller.closeWindow(t.win.id);
  }), $(e, u), gt();
}
Dt([
  "pointerdown",
  "dblclick",
  "click"
]);
var s2 = /* @__PURE__ */ U('<img alt=""/>'), a2 = /* @__PURE__ */ U('<button type="button"><span> </span><b> </b></button>'), o2 = /* @__PURE__ */ U('<button class="os-launch-item" type="button"><span class="os-app-icon"><!></span> <b> </b> <small> </small></button>'), l2 = /* @__PURE__ */ U('<p class="os-no-results"> </p>'), c2 = /* @__PURE__ */ U('<button type="button" data-action="logout" class="os-logout-button" title="Lock the desktop">Lock</button>'), u2 = /* @__PURE__ */ U('<section class="os-launcher" id="os-launcher" role="dialog" aria-label="Applications"><div class="os-menu-header"><button class="os-launch-user" id="os-user-button" type="button"><span class="os-user-avatar" id="os-user-avatar"><!></span> <span id="os-user-name"> </span></button> <label class="os-launch-search"><input type="search" id="os-launch-search" placeholder="Search..." autocomplete="off" spellcheck="false"/></label> <button class="os-menu-close" type="button" aria-label="Close">×</button></div> <div class="os-menu-content"><aside class="os-launch-categories" id="os-launch-categories"></aside> <div class="os-launch-main"><div class="os-launch-section-heading" id="os-launch-section-heading"> </div> <div class="os-launch-grid" id="os-launch-grid"><!></div></div></div> <div class="os-launch-footer"><span>Applications</span> <div class="os-launch-footer-actions"><!> <button type="button" data-action="startup">Startup</button></div></div></section>');
function f2(e, t) {
  vt(t, !0);
  let r = xi(t, "controller", 7), n, i;
  const s = /* @__PURE__ */ xe(() => {
    const G = r().launcherQuery.trim().toLowerCase();
    return r().apps.filter((Y) => G ? `${Y.name} ${Y.description} ${Y.category}`.toLowerCase().includes(G) : r().launcherCategory === "Favorites" ? Y.favorite : r().launcherCategory === "All Applications" || Y.category === r().launcherCategory);
  }), a = /* @__PURE__ */ xe(() => r().launcherQuery.trim() ? "Search Results" : r().launcherCategory);
  function o() {
    requestAnimationFrame(() => {
      if (!r().launcherOpen || !n) return;
      n.focus({ preventScroll: !0 });
      const G = n.value.length;
      try {
        n.setSelectionRange(G, G);
      } catch {
      }
    });
  }
  function c(G) {
    r().launcherCategory = G, r().launcherQuery = "", o();
  }
  Kt(() => {
    r().launcherOpen && o();
  });
  var u = u2(), f = A(u), d = A(f), h = A(d), p = A(h), m = (G) => {
    var Y = s2();
    K(() => X(Y, "src", r().avatar)), $(G, Y);
  }, g = (G) => {
    var Y = xr();
    K((_e) => D(Y, _e), [() => (r().activeAccount?.name || "S").charAt(0).toUpperCase()]), $(G, Y);
  };
  le(p, (G) => {
    r().avatar ? G(m) : G(g, -1);
  }), k(h);
  var v = w(h, 2), y = C(v, !0);
  k(d);
  var S = w(d, 2), _ = A(S);
  dt(_), ct(_, (G) => n = G, () => n), k(S);
  var E = w(S, 2);
  k(f);
  var x = w(f, 2), O = A(x);
  Ge(O, 21, () => x1, (G) => G.id, (G, Y) => {
    var _e = a2();
    let Ae;
    var ke = A(_e), Ne = C(ke, !0), ce = w(ke), Se = C(ce, !0);
    k(_e), K((Pe) => {
      X(_e, "data-launch-category", l(Y).id), Ae = Ve(_e, 1, "", null, Ae, { active: Pe }), D(Ne, l(Y).icon), D(Se, l(Y).label);
    }, [() => !r().launcherQuery.trim() && r().launcherCategory === l(Y).id]), z("click", _e, () => c(l(Y).id)), $(G, _e);
  }), k(O);
  var I = w(O, 2), j = A(I), R = C(j, !0), H = w(j, 2), q = A(H), de = (G) => {
    var Y = Kr(), _e = Rt(Y);
    Ge(_e, 17, () => l(s), (Ae) => Ae.id, (Ae, ke) => {
      var Ne = o2(), ce = A(Ne), Se = A(ce);
      yi(Se, { get app() {
        return l(ke);
      } }), k(ce);
      var Pe = w(ce, 2), Ue = C(Pe, !0), ue = w(Pe, 2), Ee = C(ue, !0);
      k(Ne), K(() => {
        X(Ne, "data-launch-app", l(ke).id), X(ce, "data-app-icon", l(ke).id), D(Ue, l(ke).name), D(Ee, l(ke).description);
      }), z("click", Ne, () => r().openApp(l(ke).id)), $(Ae, Ne);
    }), $(G, Y);
  }, re = (G) => {
    var Y = l2(), _e = C(Y, !0);
    K((Ae) => D(_e, Ae), [() => r().launcherQuery.trim() ? "No applications match your search." : "No applications in this category yet."]), $(G, Y);
  };
  le(q, (G) => {
    l(s).length ? G(de) : G(re, -1);
  }), k(H), k(I), k(x);
  var L = w(x, 2), ie = w(A(L), 2), se = A(ie), he = (G) => {
    var Y = c2();
    z("click", Y, () => r().logout()), $(G, Y);
  };
  le(se, (G) => {
    r().activeAccount && G(he);
  });
  var Te = w(se, 2);
  k(ie), k(L), k(u), ct(u, (G) => i = G, () => i), K(() => {
    X(d, "title", r().activeAccount ? "Signed in as " + r().activeAccount.name : "Sign in"), D(y, r().activeAccount?.name || "Sign in"), D(R, l(a));
  }), z("click", d, () => r().openSignInPrompt()), Xr(_, () => r().launcherQuery, (G) => r().launcherQuery = G), z("click", E, () => r().toggleLauncher(!1)), z("click", Te, () => r().returnToStartup()), $(e, u), gt();
}
Dt(["click"]);
var $f = /* @__PURE__ */ U("<span> </span>"), d2 = /* @__PURE__ */ U('<span class="blank"></span>'), h2 = /* @__PURE__ */ U('<section class="os-quick-panel" id="os-quick" role="dialog" aria-label="Quick settings"><div class="os-panel-heading"><strong>Quick settings</strong> <small> </small></div> <div class="os-quick-clock"><span class="os-quick-time"> </span> <span class="os-quick-date"> </span></div> <div class="os-quick-grid"><button type="button"><span>◐</span><b>Appearance</b><small> </small></button> <button type="button"><span>▧</span><b>Settings</b><small>Desktop settings</small></button> <button type="button"><span>▣</span><b>Browser</b><small>Open a window</small></button> <button type="button"><span>&gt;_</span><b>Console</b><small>Run nano and commands</small></button></div> <div class="os-quick-section"><b>Calendar</b> <div class="os-quick-calendar"><div class="os-quick-calendar-head"><span> </span></div> <div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div> <div class="os-quick-section"><b>Network</b> <dl class="os-quick-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>State</dt><dd> </dd></div></dl></div> <div class="os-panel-foot"><span>JavaScript desktop</span><span> </span></div></section>');
function p2(e, t) {
  vt(t, !0);
  let r = /* @__PURE__ */ Z(Be(/* @__PURE__ */ new Date())), n = null;
  sr(() => (b(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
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
  ], s = /* @__PURE__ */ xe(() => l(r).toLocaleDateString(void 0, {
    month: "long",
    year: "numeric"
  })), a = /* @__PURE__ */ xe(() => {
    const P = l(r).getFullYear(), V = l(r).getMonth(), ge = (new Date(P, V, 1).getDay() + 6) % 7, Ce = new Date(P, V + 1, 0).getDate(), rt = [];
    for (let Fe = 0; Fe < ge; Fe++) rt.push(null);
    for (let Fe = 1; Fe <= Ce; Fe++) rt.push(Fe);
    for (; rt.length % 7; ) rt.push(null);
    return rt;
  }), o = /* @__PURE__ */ xe(() => l(r).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long"
  })), c = /* @__PURE__ */ xe(() => l(r).getDate()), u = /* @__PURE__ */ xe(() => t.controller.clock.time || l(r).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit"
  })), f = /* @__PURE__ */ xe(() => t.controller.prefs.theme === "light" ? "Light theme" : t.controller.prefs.theme === "night" ? "Dark theme" : t.controller.prefs.theme === "graphite" ? "Graphite theme" : "Forest theme");
  var d = h2(), h = A(d), p = w(A(h), 2), m = C(p, !0);
  k(h);
  var g = w(h, 2), v = A(g), y = C(v, !0), S = w(v, 2), _ = C(S, !0);
  k(g);
  var E = w(g, 2), x = A(E), O = w(A(x), 2), I = C(O);
  k(x);
  var j = w(x, 2), R = w(j, 2), H = w(R, 2);
  k(E);
  var q = w(E, 2), de = w(A(q), 2), re = A(de), L = A(re), ie = C(L, !0);
  k(re);
  var se = w(re, 2);
  Ge(se, 21, () => i, so, (P, V) => {
    var ge = $f(), Ce = C(ge, !0);
    K(() => D(Ce, l(V))), $(P, ge);
  }), k(se);
  var he = w(se, 2);
  Ge(he, 21, () => l(a), so, (P, V) => {
    var ge = Kr(), Ce = Rt(ge), rt = (st) => {
      var Mt = d2();
      $(st, Mt);
    }, Fe = (st) => {
      var Mt = $f(), ar = C(Mt, !0);
      K(() => {
        Ve(Mt, 1, Gt(l(V) === l(c) ? "today" : "")), D(ar, l(V));
      }), $(st, Mt);
    };
    le(Ce, (st) => {
      l(V) === null ? st(rt) : st(Fe, -1);
    }), $(P, ge);
  }), k(he), k(de), k(q);
  var Te = w(q, 2), G = w(A(Te), 2), Y = A(G), _e = w(A(Y)), Ae = C(_e);
  k(Y);
  var ke = w(Y, 2), Ne = w(A(ke)), ce = C(Ne, !0);
  k(ke);
  var Se = w(ke, 2), Pe = w(A(Se)), Ue = C(Pe, !0);
  k(Se);
  var ue = w(Se, 2), Ee = w(A(ue)), Ze = C(Ee, !0);
  k(ue);
  var He = w(ue, 2), it = w(A(He)), pt = C(it, !0);
  k(He), k(G), k(Te);
  var M = w(Te, 2), ae = w(A(M)), ye = C(ae, !0);
  k(M), k(d), K(() => {
    D(m, t.controller.clock.date), D(y, l(u)), D(_, l(o)), D(I, `${l(f) ?? ""} · click to switch`), D(ie, l(s)), D(Ae, `${t.controller.networkInfo.protocol ?? ""}${t.controller.networkInfo.secure ? " (secure)" : ""}`), D(ce, t.controller.networkInfo.host || "Local file"), D(Ue, t.controller.networkInfo.proxy), D(Ze, t.controller.networkInfo.webSocket), D(pt, t.controller.networkInfo.online ? "Online" : "Offline"), D(ye, t.controller.networkInfo.origin);
  }), z("click", x, () => t.controller.toggleTheme()), z("click", j, () => t.controller.openApp("settings")), z("click", R, () => t.controller.openApp("browser")), z("click", H, () => t.controller.openApp("console")), $(e, d), gt();
}
Dt(["click"]);
var m2 = /* @__PURE__ */ U('<section class="os-context-menu" id="os-context" role="menu"><button type="button" role="menuitem">Arrange icons to top</button> <button type="button" role="menuitem">Arrange icons to left</button> <button type="button" role="menuitem">Arrange icons to right</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Change wallpaper</button> <button type="button" role="menuitem">Refresh desktop</button></section>');
function v2(e, t) {
  vt(t, !0);
  let r, n = /* @__PURE__ */ Z(0), i = /* @__PURE__ */ Z(0);
  function s(h) {
    const p = t.controller.desktopIconIds;
    t.controller.saveIconPositions(ap(p, h)), t.controller.closePanels();
  }
  sr(() => {
    const h = jo(), p = r?.offsetWidth || 200, m = r?.offsetHeight || 190;
    b(n, Math.round(Math.max(6, Math.min(t.controller.contextMenu.x, h.width - p - 6))), !0), b(i, Math.round(Math.max(6, Math.min(t.controller.contextMenu.y, h.height - m - 6))), !0);
  });
  var a = m2(), o = A(a), c = w(o, 2), u = w(c, 2), f = w(u, 4), d = w(f, 2);
  k(a), ct(a, (h) => r = h, () => r), K(() => Ln(a, `left:${l(n)}px;top:${l(i)}px`)), z("click", o, () => s("top")), z("click", c, () => s("left")), z("click", u, () => s("right")), z("click", f, () => {
    t.controller.closePanels(), t.controller.openApp("settings");
  }), z("click", d, () => {
    t.controller.closePanels(), t.controller.refreshDesktopItems(), t.controller.showToast("Desktop refreshed");
  }), $(e, a), gt();
}
Dt(["click"]);
var g2 = /* @__PURE__ */ U('<button type="button"><span class="os-pinned-icon"><!></span></button>'), w2 = /* @__PURE__ */ U('<span class="os-task-icon"><!></span>'), b2 = /* @__PURE__ */ U('<button type="button"><!> <small> </small></button>'), _2 = /* @__PURE__ */ U('<nav class="os-taskbar" aria-label="Home taskbar"><button class="os-start-button" type="button" aria-label="Applications"><img src="./assets/humming.png" alt=""/></button> <span class="os-task-separator"></span> <div class="os-pinned-apps"></div> <span class="os-task-separator"></span> <div class="os-running-apps" id="os-running-apps"></div> <div class="os-tray"><button type="button" class="os-tray-clock" title="Quick settings and clock" aria-label="Quick settings and clock" data-quick-toggle=""><strong> </strong> <small><span class="os-tray-theme"> </span> </small></button></div></nav>');
function y2(e, t) {
  vt(t, !0);
  const r = /* @__PURE__ */ xe(() => ip.find((g) => g.id === t.controller.prefs.theme)?.label || t.controller.prefs.theme);
  var n = _2(), i = A(n), s = w(i, 4);
  Ge(s, 21, () => t.controller.pinnedApps, (g) => g.id, (g, v) => {
    var y = g2(), S = A(y), _ = A(S);
    yi(_, { get app() {
      return l(v);
    } }), k(S), k(y), K(() => {
      X(y, "data-open-app", l(v).id), X(y, "title", l(v).name), X(y, "aria-label", l(v).name), X(S, "data-app-icon", l(v).id);
    }), z("click", y, () => t.controller.openApp(l(v).id)), $(g, y);
  }), k(s);
  var a = w(s, 4);
  Ge(a, 21, () => t.controller.windows, (g) => g.id, (g, v) => {
    const y = /* @__PURE__ */ xe(() => t.controller.appFor(l(v).appId));
    var S = b2();
    let _;
    var E = A(S), x = (j) => {
      var R = w2(), H = A(R);
      yi(H, { get app() {
        return l(y);
      } }), k(R), K(() => X(R, "data-app-icon", l(v).appId)), $(j, R);
    };
    le(E, (j) => {
      l(y) && j(x);
    });
    var O = w(E, 2), I = C(O, !0);
    k(S), K(() => {
      _ = Ve(S, 1, "os-running-item", null, _, {
        active: l(v).id === t.controller.focusedId,
        minimized: l(v).minimized
      }), X(S, "data-task-window", l(v).id), X(S, "title", l(v).title), D(I, l(v).title);
    }), z("click", S, () => t.controller.toggleTaskbarWindow(l(v).id)), $(g, S);
  }), k(a);
  var o = w(a, 2), c = A(o), u = A(c), f = C(u, !0), d = w(u, 2), h = A(d), p = C(h, !0), m = w(h);
  k(d), k(c), k(o), k(n), K((g) => {
    X(n, "data-mode", t.controller.prefs.taskbarMode), X(n, "data-liquid", g), D(f, t.controller.clock.time), D(p, l(r)), D(m, ` · ${t.controller.clock.date ?? ""}`);
  }, [() => String(t.controller.prefs.taskbarLiquidGlass)]), z("click", i, () => t.controller.toggleLauncher()), z("click", c, () => t.controller.toggleQuick()), $(e, n), gt();
}
Dt(["click"]);
var jf = /* @__PURE__ */ U('<img alt=""/>'), k2 = /* @__PURE__ */ U('<button type="button"><span class="os-lock-account-avatar"><!></span> <b> </b></button>'), S2 = /* @__PURE__ */ U('<div class="os-lock-accounts" aria-label="Saved accounts"><!> <button type="button" class="os-lock-account os-lock-account-other" title="Sign in with another name"><span class="os-lock-account-avatar">＋</span> <b>Other user</b></button></div>'), x2 = /* @__PURE__ */ U('<p class="os-lock-error" id="os-lock-error" role="alert"> </p>'), A2 = /* @__PURE__ */ U('<button type="button" class="os-lock-skip">Continue without signing in</button>'), E2 = /* @__PURE__ */ U('<section class="os-lock" id="os-lock" aria-label="Sign in"><div class="os-lock-brand"><img src="./assets/humminglogo.png" alt=""/><span>HummingOS</span></div> <div class="os-lock-clock"><strong> </strong><span> </span></div> <div class="os-lock-panel"><!> <div class="os-lock-avatar" id="os-lock-avatar" aria-hidden="true"><!></div> <h1 id="os-lock-title"> </h1> <p class="os-lock-subtitle" id="os-lock-subtitle"> </p> <form class="os-lock-form" id="os-lock-form" autocomplete="off"><label class="os-lock-field"><span>User name</span> <input id="os-lock-name" type="text" maxlength="40" placeholder="HummingOS user" autocomplete="off" spellcheck="false"/></label> <label class="os-lock-field"><span>Password</span> <input id="os-lock-password" type="password" maxlength="80" autocomplete="off"/></label> <!> <div class="os-lock-actions"><!> <button type="submit" class="os-lock-submit"> </button></div></form></div></section>');
function T2(e, t) {
  vt(t, !0);
  let r = xi(t, "controller", 7), n = /* @__PURE__ */ Z(Be(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ Z(""), s;
  const a = /* @__PURE__ */ xe(() => r().lock.reason), o = /* @__PURE__ */ xe(() => r().activeAccount), c = /* @__PURE__ */ xe(() => r().accounts.find((ue) => ue.name.toLowerCase() === l(n).trim().toLowerCase()) || null), u = /* @__PURE__ */ xe(() => l(c) || (l(n).trim() ? null : l(o))), f = /* @__PURE__ */ xe(() => l(a) === "startup" && l(o) || l(a) === "lock" && l(o) ? "Welcome back, " + l(o).name : "Sign in to HummingOS"), d = /* @__PURE__ */ xe(() => l(a) === "startup" ? "Sign in, or continue without an account." : l(a) === "lock" ? "The desktop is locked. Sign in to continue." : "Sign in with your local profile."), h = /* @__PURE__ */ xe(() => l(a) === "startup" || !r().activeAccount);
  async function p(ue) {
    if (ue.preventDefault(), r().lock.busy) return;
    const Ee = l(n).replace(/\s+/g, " ").trim();
    if (!Ee) {
      r().lock.error = "Enter a user name to sign in.", s?.focus({ preventScroll: !0 });
      return;
    }
    const Ze = r().accounts.find((He) => He.name.toLowerCase() === Ee.toLowerCase());
    Ze ? await r().signInAccount(Ze.id) : await r().signIn(Ee), b(i, "");
  }
  function m() {
    b(n, ""), r().lock.error = "", Xt().then(() => s?.focus({ preventScroll: !0 }));
  }
  Kt(() => {
    !r().lock.visible || r().lock.ask || requestAnimationFrame(() => {
      !r().lock.visible || !s || (s.focus({ preventScroll: !0 }), s.value && s.select());
    });
  }), sr(() => {
    r().accounts.length === 0 && Xt().then(() => s?.focus({ preventScroll: !0 }));
  });
  var g = E2(), v = w(A(g), 2), y = A(v), S = C(y, !0), _ = w(y), E = C(_, !0);
  k(v);
  var x = w(v, 2), O = A(x), I = (ue) => {
    var Ee = S2(), Ze = A(Ee);
    Ge(Ze, 17, () => r().accounts, (it) => it.id, (it, pt) => {
      var M = k2();
      let ae;
      var ye = A(M), P = A(ye), V = (Fe) => {
        var st = jf();
        K(() => X(st, "src", l(pt).avatar)), $(Fe, st);
      }, ge = (Fe) => {
        var st = xr();
        K((Mt) => D(st, Mt), [() => Hs(l(pt).name)]), $(Fe, st);
      };
      le(P, (Fe) => {
        l(pt).avatar ? Fe(V) : Fe(ge, -1);
      }), k(ye);
      var Ce = w(ye, 2), rt = C(Ce, !0);
      k(M), K(() => {
        ae = Ve(M, 1, "os-lock-account", null, ae, { selected: l(pt).id === r().activeAccountId }), X(M, "title", "Sign in as " + l(pt).name), D(rt, l(pt).name);
      }), z("click", M, () => r().signInAccount(l(pt).id)), $(it, M);
    });
    var He = w(Ze, 2);
    k(Ee), z("click", He, m), $(ue, Ee);
  };
  le(O, (ue) => {
    r().accounts.length && ue(I);
  });
  var j = w(O, 2), R = A(j), H = (ue) => {
    var Ee = jf();
    K(() => X(Ee, "src", l(u).avatar)), $(ue, Ee);
  }, q = (ue) => {
    var Ee = xr();
    K((Ze) => D(Ee, Ze), [() => Hs(l(u).name)]), $(ue, Ee);
  }, de = (ue) => {
    var Ee = xr();
    K((Ze) => D(Ee, Ze), [() => Hs(l(n))]), $(ue, Ee);
  };
  le(R, (ue) => {
    l(u)?.avatar ? ue(H) : l(u) ? ue(q, 1) : ue(de, -1);
  }), k(j);
  var re = w(j, 2), L = C(re, !0), ie = w(re, 2), se = C(ie, !0), he = w(ie, 2), Te = A(he), G = w(A(Te), 2);
  dt(G), ct(G, (ue) => s = ue, () => s), k(Te);
  var Y = w(Te, 2), _e = w(A(Y), 2);
  dt(_e), k(Y);
  var Ae = w(Y, 2), ke = (ue) => {
    var Ee = x2(), Ze = C(Ee, !0);
    K(() => D(Ze, r().lock.error)), $(ue, Ee);
  };
  le(Ae, (ue) => {
    r().lock.error && ue(ke);
  });
  var Ne = w(Ae, 2), ce = A(Ne), Se = (ue) => {
    var Ee = A2();
    z("click", Ee, () => r().continueWithoutSignIn()), $(ue, Ee);
  };
  le(ce, (ue) => {
    l(h) && ue(Se);
  });
  var Pe = w(ce, 2), Ue = C(Pe, !0);
  k(Ne), k(he), k(x), k(g), K(() => {
    D(S, r().clock.time), D(E, r().clock.date), D(L, l(f)), D(se, l(d)), G.disabled = r().lock.busy, _e.disabled = r().lock.busy, Pe.disabled = r().lock.busy, D(Ue, r().lock.busy ? "Signing in…" : "Sign in");
  }), Vt("submit", he, p), Xr(G, () => l(n), (ue) => b(n, ue)), Xr(_e, () => l(i), (ue) => b(i, ue)), $(e, g), gt();
}
Dt(["click"]);
var I2 = /* @__PURE__ */ U("<span> </span>"), O2 = /* @__PURE__ */ U('<div role="status"><div class="os-notification-copy"><b> </b> <!></div> <button type="button" aria-label="Dismiss notification">×</button></div>'), P2 = /* @__PURE__ */ U('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-desktop-file-dialog" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <pre class="os-desktop-file-content"> </pre> <div class="os-dialog-actions"><button type="button" class="os-dialog-primary">Close</button></div></section></div>'), M2 = /* @__PURE__ */ U('<label class="os-permission-row"><input type="checkbox"/> <span><b> </b> <small> </small></span></label>'), N2 = /* @__PURE__ */ U('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog" role="dialog" aria-modal="true" aria-label="Application permissions"><h2> </h2> <p class="os-dialog-sub"> </p> <dl class="os-dialog-meta"><div><dt>Version</dt><dd> </dd></div> <div><dt>Package size</dt><dd> </dd></div> <div><dt>Publisher</dt><dd> </dd></div> <div><dt>Signature</dt><dd> </dd></div></dl> <div class="os-permission-list"><strong>Permissions</strong> <!></div> <p class="os-dialog-note">Permissions you do not allow stay blocked. You can change them later in Settings → Applications. Applications run in a sandboxed frame and cannot read the desktop directly.</p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button" class="os-dialog-primary"> </button></div></section></div>'), z2 = /* @__PURE__ */ U('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-dialog-small" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button"> </button></div></section></div>'), C2 = /* @__PURE__ */ U('<div class="os-notifications" aria-live="polite"></div> <!> <!> <!>', 1);
function D2(e, t) {
  vt(t, !0);
  function r(d) {
    return !Number.isFinite(d) || d <= 0 ? "0 KB" : d < 1048576 ? Math.max(1, Math.round(d / 1024)) + " KB" : (d / 1048576).toFixed(2) + " MB";
  }
  var n = C2(), i = Rt(n);
  Ge(i, 21, () => t.controller.notifications, (d) => d.id, (d, h) => {
    var p = O2();
    let m;
    var g = A(p), v = A(g), y = C(v, !0), S = w(v, 2), _ = (x) => {
      var O = I2(), I = C(O, !0);
      K(() => D(I, l(h).body)), $(x, O);
    };
    le(S, (x) => {
      l(h).body && x(_);
    }), k(g);
    var E = w(g, 2);
    k(p), K(() => {
      m = Ve(p, 1, "os-notification", null, m, {
        success: l(h).tone === "success",
        error: l(h).tone === "error"
      }), D(y, l(h).title);
    }), z("click", E, () => t.controller.dismissNotification(l(h).id)), $(d, p);
  }), k(i);
  var s = w(i, 2), a = (d) => {
    const h = /* @__PURE__ */ xe(() => t.controller.desktopFileView);
    var p = P2(), m = A(p), g = A(m), v = C(g, !0), y = w(g, 2), S = C(y, !0), _ = w(y, 2), E = C(_, !0), x = w(_, 2), O = C(x);
    k(m), k(p), K((I) => {
      X(m, "aria-label", l(h).name), D(v, l(h).name), D(S, I), D(E, l(h).content || "This file is empty.");
    }, [() => l(h).source === "terminal" ? "~" + l(h).path.slice(17) : "/" + l(h).path]), z("click", p, (I) => {
      I.target === I.currentTarget && t.controller.closeDesktopFile();
    }), z("click", O, () => t.controller.closeDesktopFile()), $(d, p);
  };
  le(s, (d) => {
    t.controller.desktopFileView && d(a);
  });
  var o = w(s, 2), c = (d) => {
    const h = /* @__PURE__ */ xe(() => t.controller.installPrompt);
    var p = N2(), m = A(p), g = A(m), v = C(g), y = w(g, 2), S = C(y, !0), _ = w(y, 2), E = A(_), x = w(A(E)), O = C(x);
    k(E);
    var I = w(E, 2), j = w(A(I)), R = C(j, !0);
    k(I);
    var H = w(I, 2), q = w(A(H)), de = C(q, !0);
    k(H);
    var re = w(H, 2), L = w(A(re)), ie = C(L, !0);
    k(re), k(_);
    var se = w(_, 2), he = w(A(se), 2);
    Ge(he, 16, () => l(h).requested, (Ae) => Ae, (Ae, ke) => {
      const Ne = /* @__PURE__ */ xe(() => Yl(ke)), ce = /* @__PURE__ */ xe(() => l(h).updating && (l(h).inspection.existing?.grantedPermissions || []).includes(ke));
      var Se = M2(), Pe = A(Se);
      dt(Pe);
      var Ue = w(Pe, 2), ue = A(Ue), Ee = C(ue, !0), Ze = w(ue, 2), He = C(Ze);
      k(Ue), k(Se), K((it) => {
        kr(Pe, it), Pe.disabled = l(ce), D(Ee, l(Ne)?.title || ke), D(He, `${(l(Ne)?.description || "Access to this part of HummingOS.") ?? ""}${l(ce) ? " Already granted." : ""}`);
      }, [() => l(h).selected.includes(ke) || l(ce)]), z("change", Pe, () => t.controller.toggleInstallPermission(ke)), $(Ae, Se);
    }), k(se);
    var Te = w(se, 4), G = A(Te), Y = w(G, 2), _e = C(Y, !0);
    k(Te), k(m), k(p), K((Ae) => {
      D(v, `${l(h).updating ? "Update " : "Install "}${l(h).manifest.name ?? ""}?`), D(S, l(h).manifest.description || "This application asks for permission before it can use part of HummingOS."), D(O, `${l(h).updating && l(h).inspection.existing ? l(h).inspection.existing.version + " → " : ""}${l(h).manifest.version ?? ""}`), D(R, Ae), D(de, l(h).manifest.author || l(h).inspection.publisher || "Not stated"), D(ie, l(h).inspection.signed && l(h).inspection.signatureValid ? "Signed and verified" : "Not signed"), D(_e, l(h).updating ? "Update" : "Install");
    }, [() => r(l(h).bytes.byteLength)]), z("click", G, () => t.controller.cancelInstallPrompt()), z("click", Y, () => t.controller.confirmInstallPrompt()), $(d, p);
  };
  le(o, (d) => {
    t.controller.installPrompt && d(c);
  });
  var u = w(o, 2), f = (d) => {
    const h = /* @__PURE__ */ xe(() => t.controller.confirmPrompt);
    var p = z2(), m = A(p), g = A(m), v = C(g, !0), y = w(g, 2), S = C(y, !0), _ = w(y, 2), E = A(_), x = w(E, 2);
    let O;
    var I = C(x, !0);
    k(_), k(m), k(p), K(() => {
      X(m, "aria-label", l(h).title), D(v, l(h).title), D(S, l(h).message), O = Ve(x, 1, "os-dialog-primary", null, O, { danger: l(h).danger }), D(I, l(h).confirmLabel);
    }), z("click", E, () => t.controller.resolveConfirm(!1)), z("click", x, () => t.controller.resolveConfirm(!0)), $(d, p);
  };
  le(u, (d) => {
    t.controller.confirmPrompt && d(f);
  }), $(e, n), gt();
}
Dt(["click", "change"]);
var L2 = /* @__PURE__ */ U('<img alt=""/>'), R2 = /* @__PURE__ */ U('<button type="button"><span><!></span> <b> </b></button>'), F2 = /* @__PURE__ */ U('<div class="os-signin-accounts"></div>'), $2 = /* @__PURE__ */ U('<p class="os-lock-error" role="alert"> </p>'), j2 = /* @__PURE__ */ U('<div class="os-signin-scrim" role="presentation"><section class="os-dialog os-signin-dialog" role="dialog" aria-modal="true" aria-label="Sign in"><h2> </h2> <p class="os-dialog-sub"> </p> <!> <form class="os-signin-form" autocomplete="off"><label><span>User name</span> <input type="text" maxlength="40" placeholder="Your name" autocomplete="off" spellcheck="false"/></label> <label><span>Password</span> <input type="password" maxlength="80" autocomplete="off"/></label> <!> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel"> </button> <button type="submit" class="os-dialog-primary"> </button></div></form></section></div>');
function H2(e, t) {
  vt(t, !0);
  let r = xi(t, "controller", 7), n = /* @__PURE__ */ Z(Be(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z(!1), a;
  async function o(re) {
    if (re.preventDefault(), l(s)) return;
    const L = l(n).replace(/\s+/g, " ").trim();
    if (!L) {
      r().lock.error = "Enter a user name to sign in.", a?.focus({ preventScroll: !0 });
      return;
    }
    b(s, !0);
    try {
      const ie = r().accounts.find((se) => se.name.toLowerCase() === L.toLowerCase());
      ie ? await r().signInAccount(ie.id) : await r().signIn(L), b(i, "");
    } finally {
      b(s, !1);
    }
  }
  async function c(re) {
    if (!l(s)) {
      b(s, !0);
      try {
        await r().signInAccount(re);
      } finally {
        b(s, !1);
      }
    }
  }
  Kt(() => {
    r().signInPromptOpen && requestAnimationFrame(() => {
      a && (a.focus({ preventScroll: !0 }), a.value && a.select());
    });
  });
  var u = j2(), f = A(u), d = A(f), h = C(d, !0), p = w(d, 2), m = C(p, !0), g = w(p, 2), v = (re) => {
    var L = F2();
    Ge(L, 21, () => r().accounts, (ie) => ie.id, (ie, se) => {
      var he = R2();
      let Te;
      var G = A(he), Y = A(G), _e = (ce) => {
        var Se = L2();
        K(() => X(Se, "src", l(se).avatar)), $(ce, Se);
      }, Ae = (ce) => {
        var Se = xr();
        K((Pe) => D(Se, Pe), [() => Hs(l(se).name)]), $(ce, Se);
      };
      le(Y, (ce) => {
        l(se).avatar ? ce(_e) : ce(Ae, -1);
      }), k(G);
      var ke = w(G, 2), Ne = C(ke, !0);
      k(he), K(() => {
        X(he, "title", "Sign in as " + l(se).name), Te = Ve(he, 1, "", null, Te, { selected: l(se).id === r().activeAccountId }), D(Ne, l(se).name);
      }), z("click", he, () => c(l(se).id)), $(ie, he);
    }), k(L), $(re, L);
  };
  le(g, (re) => {
    r().accounts.length && re(v);
  });
  var y = w(g, 2), S = A(y), _ = w(A(S), 2);
  dt(_), ct(_, (re) => a = re, () => a), k(S);
  var E = w(S, 2), x = w(A(E), 2);
  dt(x), k(E);
  var O = w(E, 2), I = (re) => {
    var L = $2(), ie = C(L, !0);
    K(() => D(ie, r().lock.error)), $(re, L);
  };
  le(O, (re) => {
    r().lock.error && re(I);
  });
  var j = w(O, 2), R = A(j), H = C(R, !0), q = w(R, 2), de = C(q, !0);
  k(j), k(y), k(f), k(u), K(() => {
    D(h, r().activeAccount ? r().activeAccount.name : "Sign in to HummingOS"), D(m, r().activeAccount ? "Choose another profile below or sign in with a new name." : "Signing in is optional. A local profile keeps your own name, picture and settings."), _.disabled = l(s), x.disabled = l(s), D(H, r().activeAccount ? "Close" : "Continue without signing in"), q.disabled = l(s), D(de, l(s) ? "Signing in…" : "Sign in");
  }), z("click", u, (re) => {
    re.target === re.currentTarget && r().continueWithoutSignIn();
  }), Vt("submit", y, o), Xr(_, () => l(n), (re) => b(n, re)), Xr(x, () => l(i), (re) => b(i, re)), z("click", R, () => r().continueWithoutSignIn()), $(e, u), gt();
}
Dt(["click"]);
var B2 = /* @__PURE__ */ U('<section><div class="os-wallpaper"></div> <!> <div class="os-workspace" id="os-workspace"><!> <div class="os-window-layer" id="os-window-layer"></div> <!> <!> <!></div> <!> <!> <!> <!> <div id="os-toast" role="status"> </div></section>');
function W2(e, t) {
  vt(t, !0);
  let r = xi(t, "controller", 7);
  fg(r());
  let n, i, s = /* @__PURE__ */ Z(!1), a = !1, o = null;
  const c = /* @__PURE__ */ xe(() => ru(r().prefs.wallpaper).id);
  function u(M) {
    const ae = M.target;
    ae && (r().launcherOpen && !ae.closest("#os-launcher") && !ae.closest(".os-start-button") && (r().launcherOpen = !1), r().quickOpen && !ae.closest("#os-quick") && !ae.closest(".os-tray") && !ae.closest(".os-top-button") && (r().quickOpen = !1), r().contextMenu.open && !ae.closest("#os-context") && (r().contextMenu.open = !1));
  }
  function f(M) {
    const ae = M.target;
    if (!ae) return;
    if (ae.closest(".os-context-menu")) {
      M.preventDefault();
      return;
    }
    if (ae.closest(".os-window") || ae.closest(".os-desktop-icon") || ae.closest(".os-launcher") || ae.closest(".os-quick-panel")) return;
    M.preventDefault(), r().closePanels();
    const ye = i.getBoundingClientRect(), P = r().uiScale;
    r().openContextMenu(Math.max(6, (M.clientX - ye.left) / P), Math.max(6, (M.clientY - ye.top) / P));
  }
  function d(M) {
    if (!r().prefs.taskbarAutoHide || r().prefs.taskbarMode === "floating") {
      l(s) && b(s, !1);
      return;
    }
    M.clientY >= window.innerHeight - 9 ? b(s, !0) : M.target?.closest(".os-taskbar") || b(s, !1);
  }
  function h(M) {
    const ae = String(M.key || "").toLowerCase();
    return [
      "meta",
      "os",
      "super",
      "hyper"
    ].includes(ae) || [
      "MetaLeft",
      "MetaRight",
      "OSLeft",
      "OSRight",
      "Super_L",
      "Super_R",
      "Hyper_L",
      "Hyper_R"
    ].includes(M.code);
  }
  function p(M) {
    return !M.ctrlKey || !M.altKey || M.metaKey ? !1 : String(M.key || "").toLowerCase() === "t" || M.code === "KeyT";
  }
  function m() {
    r().lock.visible || r().openApp("console");
  }
  const g = /* @__PURE__ */ new WeakMap();
  let v = null;
  function y(M) {
    if (r().lock.visible) {
      M || (a = !0);
      return;
    }
    M || (a = !0, r().toggleLauncher());
  }
  function S() {
    if (r().lock.visible) {
      a = !1;
      return;
    }
    a || r().toggleLauncher(), a = !1;
  }
  function _(M) {
    if (h(M)) {
      M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), y(M.repeat);
      return;
    }
    p(M) && (M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), m());
  }
  function E(M) {
    h(M) && (M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), S());
  }
  function x(M) {
    let ae;
    try {
      ae = M.document;
    } catch {
      return;
    }
    if (!(!ae || g.get(M) === ae)) {
      g.set(M, ae);
      try {
        M.addEventListener("keydown", _, !0), M.addEventListener("keyup", E, !0);
      } catch {
      }
    }
  }
  function O(M, ae = 0) {
    if (ae > 6) return;
    let ye;
    try {
      ye = Array.from(M.querySelectorAll("iframe"));
    } catch {
      return;
    }
    for (const P of ye) {
      let V = null;
      try {
        V = P.contentWindow;
      } catch {
      }
      if (V) {
        x(V);
        try {
          const ge = V.document;
          ge && O(ge, ae + 1);
        } catch {
        }
      }
    }
  }
  function I(M) {
    const ae = M.detail;
    ae && (ae.phase === "down" ? y(!!ae.repeat) : ae.phase === "up" ? S() : ae.phase === "terminal" && m());
  }
  function j(M, ae) {
    const ye = gl(M.id);
    if (!ye) return;
    const P = String(ae.key || "").toLowerCase(), V = ae.ctrlKey || ae.metaKey;
    if (V && (P === "t" || P === "n")) {
      P === "t" && ae.shiftKey ? ye.reopenTab() : ye.newTab();
      return;
    }
    if (V && P === "w") {
      ye.closeTab();
      return;
    }
    if (V && P === "l") {
      ye.focusAddress();
      return;
    }
    if (V && P === "d") {
      ye.bookmark();
      return;
    }
    if (V && P === "h") {
      ye.history();
      return;
    }
    if (V && P === "r") {
      ye.reload();
      return;
    }
    if (V && P === "tab") {
      ye.cycle(ae.shiftKey ? -1 : 1);
      return;
    }
    if (ae.key === "F5") {
      ye.reload();
      return;
    }
    if (ae.altKey && ae.key === "ArrowLeft") {
      ye.back();
      return;
    }
    if (ae.altKey && ae.key === "ArrowRight") {
      ye.forward();
      return;
    }
  }
  function R(M, ae) {
    o && clearInterval(o);
    let ye = 0;
    o = setInterval(() => {
      ye += 1;
      const P = gl(M);
      P ? (o && clearInterval(o), o = null, ae ? P.reopenTab() : P.newTab()) : ye > 100 && (o && clearInterval(o), o = null);
    }, 100);
  }
  function H(M = !1) {
    const ae = r().windows.find((P) => P.appId === "browser");
    if (ae) {
      r().focusWindow(ae.id);
      const P = gl(ae.id);
      if (P) {
        M ? P.reopenTab() : P.newTab();
        return;
      }
      R(ae.id, M);
      return;
    }
    r().openApp("browser");
    const ye = r().windows.find((P) => P.appId === "browser");
    ye && R(ye.id, M);
  }
  function q(M) {
    if (h(M)) {
      M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), y(M.repeat);
      return;
    }
    if (r().lock.visible) return;
    const ae = String(M.key || "").toLowerCase(), ye = ae === "t" || M.code === "KeyT";
    if (p(M)) {
      M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), m();
      return;
    }
    if (M.target?.closest?.(".console-nano-shell")) return;
    if (M.key === "Escape") {
      r().closePanels();
      return;
    }
    const P = r().focusedWindow, V = M.ctrlKey || M.metaKey;
    if (V && ye && !M.altKey) {
      M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), H(M.shiftKey);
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
    ]), Ce = M.shiftKey && [
      "i",
      "j",
      "c"
    ].includes(ae);
    if (V && (ge.has(ae) || Ce)) {
      M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), P?.appId === "browser" && j(P, M);
      return;
    }
    if (M.key === "F5" || M.key === "F12") {
      M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), P?.appId === "browser" && j(P, M);
      return;
    }
    if (M.altKey && (M.key === "ArrowLeft" || M.key === "ArrowRight")) {
      M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), P?.appId === "browser" && j(P, M);
      return;
    }
    M.altKey && M.key === "F4" && P && (M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), r().closeWindow(P.id));
  }
  function de(M) {
    h(M) && (M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), S());
  }
  function re() {
    r().noteActivity();
  }
  sr(() => {
    document.addEventListener("keydown", q, !0), document.addEventListener("keyup", de, !0), window.addEventListener("pointerdown", re, !0), window.addEventListener("hummingos-home-key", I);
    const M = () => O(document);
    return document.addEventListener("load", M, !0), v = setInterval(() => O(document), 400), O(document), () => {
      document.removeEventListener("keydown", q, !0), document.removeEventListener("keyup", de, !0), window.removeEventListener("pointerdown", re, !0), window.removeEventListener("hummingos-home-key", I), document.removeEventListener("load", M, !0), v && clearInterval(v), v = null, o && clearInterval(o);
    };
  });
  var L = B2();
  let ie;
  var se = w(A(L), 2);
  C1(se, { get controller() {
    return r();
  } });
  var he = w(se, 2), Te = A(he);
  H1(Te, { get controller() {
    return r();
  } });
  var G = w(Te, 2);
  Ge(G, 21, () => r().windows, (M) => M.id, (M, ae) => {
    i2(M, {
      get controller() {
        return r();
      },
      get win() {
        return l(ae);
      }
    });
  }), k(G);
  var Y = w(G, 2), _e = (M) => {
    f2(M, { get controller() {
      return r();
    } });
  };
  le(Y, (M) => {
    r().launcherOpen && M(_e);
  });
  var Ae = w(Y, 2), ke = (M) => {
    p2(M, { get controller() {
      return r();
    } });
  };
  le(Ae, (M) => {
    r().quickOpen && M(ke);
  });
  var Ne = w(Ae, 2), ce = (M) => {
    v2(M, { get controller() {
      return r();
    } });
  };
  le(Ne, (M) => {
    r().contextMenu.open && M(ce);
  }), k(he), ct(he, (M) => i = M, () => i);
  var Se = w(he, 2);
  y2(Se, { get controller() {
    return r();
  } });
  var Pe = w(Se, 2), Ue = (M) => {
    T2(M, { get controller() {
      return r();
    } });
  };
  le(Pe, (M) => {
    r().lock.visible && M(Ue);
  });
  var ue = w(Pe, 2), Ee = (M) => {
    H2(M, { get controller() {
      return r();
    } });
  };
  le(ue, (M) => {
    r().signInPromptOpen && M(Ee);
  });
  var Ze = w(ue, 2);
  D2(Ze, { get controller() {
    return r();
  } });
  var He = w(Ze, 2);
  let it;
  var pt = C(He, !0);
  k(L), ct(L, (M) => n = M, () => n), K((M, ae, ye, P, V) => {
    ie = Ve(L, 1, "os-root", null, ie, { "os-taskbar-revealed": l(s) }), X(L, "data-theme", r().prefs.theme), X(L, "data-wallpaper", l(c)), X(L, "data-reduce-motion", M), X(L, "data-taskbar-autohide", ae), X(L, "data-taskbar-mode", r().prefs.taskbarMode), X(L, "data-taskbar-liquid", ye), X(L, "data-taskbar-icons", r().prefs.taskbarIconSize), X(L, "data-desktop-icons", P), Ln(L, V), it = Ve(He, 1, "os-toast", null, it, {
      visible: r().toast.visible,
      "os-toast-error": r().toast.tone === "error"
    }), D(pt, r().toast.message);
  }, [
    () => String(r().prefs.reduceMotion || !r().prefs.animations),
    () => String(r().prefs.taskbarAutoHide),
    () => String(r().prefs.taskbarLiquidGlass),
    () => String(r().prefs.showDesktopIcons),
    () => `--taskbar-alpha:${Math.max(0.1, 1 - r().prefs.taskbarTransparency / 100)};--accent:${r().prefs.accentColor};--ui-scale:${r().uiScale};--font-scale:${r().prefs.fontScale / 100};--wallpaper-image:url("${sp(r().prefs.wallpaper)}")`
  ]), Vt("pointerdown", L, u, !0), z("pointermove", L, d), Vt("pointerleave", L, () => {
    b(s, !1);
  }), z("keydown", L, re), z("contextmenu", L, (M) => {
    r().lock.visible && M.preventDefault();
  }), z("contextmenu", he, f), $(e, L), gt();
}
Dt([
  "pointermove",
  "keydown",
  "contextmenu"
]);
function U2(e) {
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
function X2(e = {}) {
  const t = new P1(e);
  t.startClock();
  const r = document.querySelector("#app") || document.body;
  document.documentElement.classList.add("os-desktop-active");
  let n = null;
  try {
    r.replaceChildren(), n = zc(W2, {
      target: r,
      props: { controller: t }
    });
  } catch (i) {
    throw console.error("[HummingOS] The desktop could not be mounted", i), i;
  }
  return U2(t), {
    controller: t,
    destroy() {
      try {
        n && Rd(n);
      } catch {
      }
      t.destroy(), document.documentElement.classList.remove("os-desktop-active");
    }
  };
}
export {
  P1 as DesktopController,
  X2 as startDesktop
};
