var vo = Array.isArray, Ym = Array.prototype.indexOf, Ro = Array.prototype.includes, Ls = Array.from, qu = Object.keys, Mc = Object.defineProperty, xn = Object.getOwnPropertyDescriptor, Xm = Object.getOwnPropertyDescriptors, Zu = Object.prototype, Qm = Array.prototype, yf = Object.getPrototypeOf, Gl = Object.isExtensible, ev = Object.prototype.hasOwnProperty, tv = () => {
};
function rv(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function kf() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
var hT = 1 << 24, Zr = 2048, Nr = 4096, Nc = 8192, xf = 16384, Sf = 32768, Vl = 1 << 25, Fs = 65536, nv = 1 << 17, Lo = 1 << 19, Kn = 1 << 28, mT = 1 << 20, Gu = 1 << 21, zc = 1 << 22, Yn = 1 << 23, iv = 1 << 27, wi = 1 << 26, oo = /* @__PURE__ */ Symbol("$state"), Af = /* @__PURE__ */ Symbol("component"), If = /* @__PURE__ */ Symbol("legacy props"), ov = /* @__PURE__ */ Symbol("proxy path"), Tf = /* @__PURE__ */ Symbol("attributes"), Kl = /* @__PURE__ */ Symbol("class"), Jl = /* @__PURE__ */ Symbol("style"), Yl = /* @__PURE__ */ Symbol("text"), ia = /* @__PURE__ */ Symbol("form reset"), Xl = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), av = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var sv = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, _i = {}, Xt = /* @__PURE__ */ Symbol("uninitialized");
function lv(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Hs(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function cv(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function uv(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var He = !1;
function qr(e) {
  He = e;
}
var Cc = !1;
function ss(e) {
  Cc = e;
}
var rt;
function cr(e) {
  if (e === null)
    throw Hs(), _i;
  return rt = e;
}
function Ma() {
  return cr(/* @__PURE__ */ Vr(rt));
}
function x(e) {
  if (He) {
    if (/* @__PURE__ */ Vr(rt) !== null)
      throw Hs(), _i;
    rt = e;
  }
}
function Or(e = 1) {
  if (He) {
    for (var t = e, r = rt; t--; ) r = /* @__PURE__ */ Vr(r);
    rt = r;
  }
}
function ls(e = !0) {
  for (var t = 0, r = rt; ; ) {
    if (Yr(r) === 8) {
      var n = Pi(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ Vr(r);
    e && Ws(r), r = i;
  }
}
function Dc(e) {
  if (!e || Yr(e) !== 8)
    throw Hs(), _i;
  return Pi(e) ?? "";
}
function Ef(e) {
  return e === this.v;
}
function dv(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Of(e) {
  return !dv(e, this.v);
}
function Rc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Lc(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function fv(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function pv(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function hv(e) {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function mv(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function vv(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function gv(e) {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Pf(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function bv(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function wv(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function _v(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function yv(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function kv(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var io = [];
function Mf() {
  var e = io;
  io = [], rv(e);
}
function Gn(e) {
  if (io.length === 0 && !oa) {
    var t = io;
    queueMicrotask(() => {
      t === io && Mf();
    });
  }
  io.push(e);
}
function xv() {
  for (; io.length > 0; ) Mf();
}
var Sv = ~(Zr | Nr);
function Kt(e, t) {
  e.f = e.f & Sv | t;
}
function Na(e) {
  (e.f & 512) !== 0 || e.edges === null ? Kt(e, 0) : Kt(e, Nr);
}
function Av(e) {
  let t = e.p;
  for (; t !== null && t.c === null; ) t = t.p;
  return t?.c ?? null;
}
function Iv(e, t) {
  return e === null && Rc({ name: t }), e.c ??= new Map(Av(e) || void 0);
}
var rr = null;
function To(e) {
  rr = e;
}
function Tv(e, t) {
  const r = Iv(rr, "setContext");
  if (0)
    var n;
  return r.set(e, t), t;
}
function It(e, t = !1, r) {
  rr = {
    p: rr,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: Xe,
    l: null
  };
}
function Tt(e) {
  var t = rr, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) qf(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, rr = t.p, Fc(e);
}
function Fc(e = {}) {
  return Mc(e, Af, { value: !0 }), e;
}
function Fo() {
  return !0;
}
var fe = null;
function Ev(e, t, r, n) {
  var i = Xe, o = t.map(Fo() ? _a : Hc);
  {
    n(o);
    return;
  }
  var a = e.filter((d) => !d.settled);
  if (a.length > 0) {
    var l = Ov(He || Cc), c = Nf();
    (a.length === 1 ? a[0].promise : Promise.all(a.map((d) => d.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        l(a[0].run.get_batch());
        try {
          u();
        } catch (d) {
          An(d, i);
        } finally {
          Ql();
        }
      }
    }).finally(c);
  } else u();
  function u() {
    if (!e.some((v) => v.failed)) {
      if (r.length === 0) {
        n(o);
        return;
      }
      var d = r.map((v) => /* @__PURE__ */ Nv(v)), f = null;
      Ho(() => {
        for (var v of d) if (zv(v)) {
          s(v);
          return;
        }
        f !== null ? Ze.revalidate_branch(f) : f = Tr(() => {
          try {
            n([...o, ...d]);
          } catch (p) {
            An(p, i);
          }
        });
      }, Fs);
    }
  }
}
function Ov(e = !1) {
  var t = Xe, r = nt, n = rr, i = Ze, o = null;
  if (0) var a;
  return function(c = i) {
    Nn(t), Jr(r), To(n), ss(e), c !== null && (t.f & 16384) === 0 && $r(c).activate();
  };
}
var Pv = !1;
function Ql(e = !0) {
  Pv = !1, ss(!1), Nn(null), Jr(null), To(null), e && Ze?.deactivate();
}
var Mv = null;
function Nf() {
  var e = Xe, t = e.b, r = $r(Ze);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), $r(r).decrement(e);
  };
}
function $r(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function _a(e) {
  var t = 2 | Zr;
  return Xe !== null && (Xe.f |= Lo), {
    ctx: rr,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Ef,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: Xt,
    wv: 0,
    parent: Xe,
    ac: null
  };
}
var oi = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Nv(e, t, r, n) {
  var i = ya(Xt);
  i.f |= zc;
  var o = /* @__PURE__ */ new Set(), a = Mv, l = a && Ze, c = a && [];
  function u(d = !1) {
    var f = c;
    if (f !== null) {
      c = d ? null : [], d && (l = null);
      for (const v of f) v();
    }
  }
  return Sg(() => {
    var d = Xe, f = kf();
    try {
      var v = e();
      if (v === Xt) return;
      var p = Promise.resolve(v), h = Er?.signal;
      p.then((I) => {
        Ql(), h?.aborted || f.resolve(I);
      }, (I) => {
        Ql(), !(h?.aborted || I === Xl && a === null) && f.reject(I === Xl ? oi : I);
      });
    } catch (I) {
      f.reject(I);
    }
    var g = Ze, b = Nf();
    g.async_deriveds?.get(d)?.reject(oi), o.add(f), (g.async_deriveds ??= /* @__PURE__ */ new Map()).set(d, f);
    const S = (I, k = void 0) => {
      if (c !== null && k !== oi && (l ??= g, $r(g) !== $r(l))) {
        c.push(() => {
          var _ = (d.f & 16384) !== 0 || (g.linked ? g.async_deriveds?.get(d) !== f : !$r(g).linked);
          S(I, _ ? oi : k);
        });
        return;
      }
      if (b(), o.delete(f), k) {
        if (c !== null && l !== null && (o.size > 0 || k === oi) && $r(l) === $r(g) && $r(g).async_deriveds?.get(d) === f) {
          l = null, u();
          return;
        } else if (k === oi) return;
      }
      var y = i.equals(I) && !k && (i.f & 8388608) === 0;
      $r(g).capture(i, k ?? I, y, !!k), a !== null && (a.switch(g), a.continued.push(() => u(!0)), a = null), n?.(k), n = void 0;
    };
    f.promise.then(S, (I) => S(null, I || "unknown"));
  }), qs(() => {
    n?.(oi), n = void 0;
    for (const d of o) d.reject(oi);
    c !== null && queueMicrotask(() => u(!0));
  }), i;
}
function zv(e) {
  return (at?.get(e) ?? e).v === Xt;
}
// @__NO_SIDE_EFFECTS__
function he(e) {
  const t = /* @__PURE__ */ _a(e);
  return rp(t), t;
}
// @__NO_SIDE_EFFECTS__
function Hc(e) {
  const t = /* @__PURE__ */ _a(e);
  return t.equals = Of, t;
}
function Cv(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) yr(t[r]);
  }
}
function js(e) {
  var t = Xe, r = e.parent;
  if (!fn && r !== null && e.v !== Xt && (r.f & 24576) !== 0)
    return lv(), Na(e), e.v;
  Nn(r);
  var n = Vv;
  try {
    return Cv(e), lp(e);
  } finally {
    Nn(t);
  }
}
function cs(e) {
  var t = e;
  if (Js(t)) {
    var r = Wt?.records, n = r?.get(t), i = n === void 0 ? null : Qc(t);
    if (n !== void 0 && Aa(n.deps, n.dv, i)) {
      if (ki(i)) return;
      r.delete(t), dp(t, n);
    } else js(t);
  }
}
function us(e) {
  return e;
  var t, r, n, i, o, a, l, c, u;
}
function Dv(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), tu(t), t.fn !== null && (t.teardown = tv), ru(t), Kc(t));
}
function zf(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && Ia(t);
}
var pr = null, Qi = null, Ze = null, $a = null, qt = null;
function ec(e) {
  qt = e;
}
function ds(e) {
  var t = qt = {
    reverted_values: new Map(qt?.reverted_values),
    derived_cache: null,
    parent: qt
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function jc(e, t) {
  for (var r = qt; r !== null; r = r.parent) {
    var n = r.reverted_values;
    if (t !== void 0) {
      var i = n.get(e);
      if (i === void 0 || i.v === Xo(e)) continue;
      n.set(t, {
        v: t.v,
        wv: Ks(),
        e: !1,
        assigned: !1
      });
    }
    n.delete(e), r.derived_cache?.clear();
  }
}
var at = null;
function Xo(e) {
  return (at?.get(e) ?? e).v;
}
var pi = null, Wt = null, tc = null, Rv = /* @__PURE__ */ new Set(), Lv = /* @__PURE__ */ new Set(), oa = !1, aa = null, sa = null, Vu = 0, es = 0;
function $c() {
  return ++es;
}
var Fv = 1, xl = null, Ku = 0, rc = [], fs = [];
function Hv(e) {
  for (let t = fs.length - 1; t >= 0; t--) e.wv >= fs[t] && rc[t].push(e);
}
var Jn = class nc {
  id = Fv++;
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
  #o = null;
  #n = [];
  #s = null;
  #l = null;
  is_fork = !1;
  merged = null;
  merge_requests = null;
  #p = !1;
  #d = !1;
  constructor() {
    Qi === null ? pr = Qi = this : (Qi.next = this, this.prev = Qi), Qi = this;
  }
  #b() {
    return !1;
  }
  #f(t) {
    if (this.#s?.has(t)) return !0;
    if (this.#l?.has(t)) return !1;
    if ((t.f & 268435456) !== 0) return !0;
    for (var r = this.folded.length - 1; r >= 0; r--) {
      var n = this.folded[r];
      if (n.#s?.has(t)) return !0;
      if (n.#l?.has(t)) return !1;
    }
    return !1;
  }
  is_skipped(t) {
    for (var r = t; r !== null; r = r.parent) if (this.#f(r)) return !0;
    return !1;
  }
  is_blocked_by(t, r = null) {
    return !1;
    for (var n; n !== null && n !== r; n = n.parent)
      if (this.#f(n) || (n.f & 16512) === 128 && n.b.is_pending) return !1;
  }
  is_boundary_ready(t) {
    return !0;
    for (var r; r !== null; r = r.parent) if ((r.f & 24576) !== 0 || this.#f(r)) return !1;
    for (var n; n !== null; n = n.next)
      if (!(n !== this && !n.#p || n.#e === null)) {
        for (const i of n.#e.keys()) if (this.is_blocked_by(i, t)) return !1;
      }
  }
  skip_effect(t) {
    (this.#s ??= /* @__PURE__ */ new Set()).add(t), this.#l?.delete(t);
  }
  unskip_effect(t) {
    (this.#s?.delete(t) || !this.#l?.has(t) && (t.f & 268435456) !== 0) && this.revalidate_branch(t), (this.#l ??= /* @__PURE__ */ new Set()).add(t);
  }
  get has_skipped_branches() {
    return this.#s !== null && this.#s.size > 0;
  }
  unskip_new_effect(t) {
    (this.#l ??= /* @__PURE__ */ new Set()).add(t);
  }
  revalidate_branch(t) {
    for (var r = t.first; r !== null; r = r.next) {
      var n = r.f;
      (n & 24576) === 0 && !this.#f(r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, Nr), this.revalidate_branch(r));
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
    for (var t = this; t !== null; ) t = t.#w();
  }
  #w() {
    if (Ze = $a = this, this.#e !== null && this.#a.length > 0) {
      for (const I of this.#a) {
        var t = this.#e.get(I) ?? 0;
        t <= 1 ? this.#e.delete(I) : this.#e.set(I, t - 1);
      }
      this.#a.length = 0;
    }
    if (qt?.derived_cache?.clear(), this.started = !0, xl = this.id, this.#o !== null) {
      for (const [I, k] of this.#o) this.#k(I, k);
      this.#o.clear();
    }
    this.activate();
    for (var r = aa = [], n = [], i = sa = [], o = Ku + 1; this.#n.length > 0; ) {
      Vu++ > 1e3 && (this.#g(), jv());
      var a = ++Ku, l = this.#m(a);
      rc.push(l), fs.push(a);
      try {
        for (let I = 0; I < l.length; I++) {
          var c = l[I];
          (c.f & 16384) === 0 && this.#h(c, r, n, a);
        }
      } catch (I) {
        const k = this.#b();
        if (k)
          this.#u(n), this.#u(r), this.#u(this.#n), this.#u(i);
        else {
          for (const y of this.#n) Kt(y, 0);
          for (const y of i) Kt(y, 0);
        }
        this.#n = [];
        for (const y of l) Rf(y, 0);
        throw k || this.discard(), I;
      } finally {
        rc.pop(), fs.pop();
      }
      if (this.#n.length > 0) {
        for (const I of n) this.#n.push(I);
        for (const I of r) this.#n.push(I);
        n.length = 0, r.length = 0;
      }
    }
    if (Ze = null, i.length > 0) {
      var u = nc.ensure();
      for (const I of i) (I.f & 6144) !== 0 && u.schedule(I, Nr);
    }
    if (aa = null, sa = null, this.merge_requests !== null && this.merge_requests.size > 0) {
      const I = Array.from(this.merge_requests, $r).filter((k) => k !== this && k.linked && !k.is_fork).sort((k, y) => k.id - y.id);
      if (this.merge_requests.clear(), I.length > 0) {
        this.#u(n), this.#u(r);
        for (var d = this, f = I.length; f--; ) {
          var v = I[f];
          v !== d && (v.#S(d), d = v);
        }
        return d;
      }
    }
    const p = this.#_();
    if (p)
      return this.#u(n), this.#u(r), p.#S(this), p;
    this.#I(!0), this.#A(this.#t);
    var h = Ba, g = So;
    try {
      Ba = !0;
      var b = Ju(n);
      Ju(r, b);
    } finally {
      Ba = h, So = g;
    }
    this.#i?.resolve();
    var S = Ze;
    if (!this.#e?.size && (this.#n.length === 0 || S !== null) && this.#g(), S !== null && qt !== null)
      for (const [I, k] of qt.reverted_values) S.previous.get(I)?.wv !== k.wv && qt.reverted_values.delete(I);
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
            (o & 6144) === 0 && Kt(c, Nr), r.add(c);
            continue;
          }
          var a = c;
          n.has(a) || (n.add(a), (o & 155648) === 0 && !this.is_skipped(a) && this.schedule(a, Nr));
        }
    }
  }
  #h(t, r, n, i) {
    t.wv = i - 1;
    for (var o = t.first; o !== null; ) {
      var a = o.f, l = (a & 96) !== 0;
      if (!(l && o.wv < i || (a & 139264) !== 0 || this.#f(o)) && o.fn !== null) {
        l ? (a & 64) !== 0 && (o.wv = i - 1) : (a & 4) !== 0 ? r.push(o) : (a & 1048576) !== 0 ? n.push(o) : Js(o) && Ia(o);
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
    for (var t = this.prev; t !== null; t = t.prev) if (!t.is_fork && this.#x(t)) return t;
    return null;
  }
  #x(t) {
    for (const r of this.current.keys()) if (t.current.has(r)) return !0;
    return !1;
  }
  #S(t) {
    if (t.merge_requests !== null) {
      for (const i of t.merge_requests) (this.merge_requests ??= /* @__PURE__ */ new Set()).add(i);
      t.merge_requests.clear();
    }
    for (const [i, o] of t.current) {
      if (!this.previous.has(i)) {
        const a = t.previous.get(i);
        a && this.previous.set(i, a);
      }
      this.current.set(i, o);
    }
    for (const [i, o] of t.records ?? []) if ((i.f & 16) === 0) {
      var r = this.records?.get(i);
      (this.records ??= /* @__PURE__ */ new Map()).set(i, o), t.records?.delete(i), gs(i, r);
    }
    if (t.#a.length > 0) {
      for (const i of t.#a) this.#a.push(i);
      t.#a.length = 0;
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
      var n = t[r], i = n.f & (Zr | Nr);
      i !== 0 && (this.#y(n, n.dv === null ? Nr : i), Kt(n, 0));
    }
  }
  capture(t, r, n, i = !1, o = null) {
    var a = this.previous.get(t), l = Bv(this, t);
    a === void 0 && (a = l?.previous.get(t), a === void 0 && (t.v !== Xt || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Yn) !== 0,
      assigned: (t.f & wi) !== 0
    }), a !== void 0 && this.previous.set(t, a)), fn ? jc(t) : a !== void 0 && (qt?.reverted_values.set(t, a), qt?.derived_cache?.clear());
    var c = {
      v: r,
      wv: n ? t.wv : Ks(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & zc) !== 0
    };
    this.current.set(t, c), Ba && (So ??= /* @__PURE__ */ new Set()).add(t), at?.set(t, c), n && Vs(), pi?.delete(t), !this.is_fork && l !== null && l.previous.set(t, c), !this.is_fork && !n && l === null && Wv(t, c), n || (es++, this.mark(t, Zr, o));
  }
  deactivate() {
    Ze = $a = Wt = null;
  }
  flush() {
    var t = ds(this.previous);
    try {
      this.#c();
    } finally {
      Vu = 0, tc = null, aa = null, sa = null, qt = t.parent, this.deactivate();
    }
  }
  discard() {
    this.#A(this.#r), this.#g(), this.#i?.resolve();
  }
  #T() {
    return;
    for (let o = pr; o !== null; o = o.next)
      if (o !== this) {
        var t, r;
        for (const [a, l] of this.current) {
          var n = o.current.get(a);
          if (n !== void 0)
            if (t && l.v !== n.v && !n.async) o.current.set(a, l);
            else continue;
          r.push(a);
        }
        if (!(!o.started || o.current.size === 0)) {
          var i = !0;
          for (const a of o.current.keys()) if (!this.current.has(a)) {
            i = !1;
            break;
          }
          i && t ? o.discard() : r.length > 0 && (o.#v(r), Rv.add(o));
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
    (this.#t ??= /* @__PURE__ */ new Map()).set(t, hi?.size ? hi : null);
  }
  ondiscard(t) {
    (this.#r ??= /* @__PURE__ */ new Map()).set(t, hi?.size ? hi : null);
  }
  #A(t) {
    t === null || t.size === 0 || (Mi(() => {
      for (const [n, i] of t) {
        if (i === null) {
          n(this);
          continue;
        }
        var r = ds();
        for (const [o, a] of i) r.reverted_values.has(o) && r.reverted_values.set(o, a);
        try {
          n(this);
        } finally {
          qt = r.parent;
        }
      }
    }), t.clear());
  }
  settled() {
    return (this.#i ??= kf()).promise;
  }
  static ensure() {
    if (Ze === null) {
      const t = Ze = new nc();
      $a === null && !oa && Gn(() => {
        t.started || t.flush();
      });
    }
    return Ze;
  }
  activate() {
    Ze = this, Wt = this, xl !== this.id && (xl = null);
  }
  with_view(t) {
    return Wt === this ? t() : Zv(() => (this.activate(), t()));
  }
  get_record(t) {
    var r = this.records?.get(t);
    return r;
    var n;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null)
      for (var o = Fo(), a = i.length, l = 0; l < a; l++) {
        var c = i[l], u = c.f;
        if (!(!o && c === Xe)) {
          var d = (u & Zr) === 0;
          if (yg && (u & 131072) !== 0) {
            if (!this.is_fork) {
              d && Kt(c, r);
              var f = c;
              ps.size === 0 && Gn(Uv), ps.set(f, this);
            }
          } else if ((u & 2) !== 0) {
            d && Kt(c, r);
            var v = c;
            pi?.delete(v), v.mv !== es && (v.mv = es, this.mark(v, Nr, n));
          } else if (d) {
            var p = c;
            (u & 16) !== 0 && qn !== null && (Kt(p, r), qn.add(p)), n !== null ? (Kt(p, r), n.push(p)) : this.schedule(p, r);
          }
        }
      }
  }
  schedule(t, r) {
    if (tc = t, $a === this || !this.started && !this.is_fork && t === nt) {
      this.#k(t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && Wt === null) {
      this.#k(t, r);
      return;
    }
    (t.f & 2097152) === 0 && (r = Nr), this.#y(t, r);
  }
  #k(t, r) {
    (t.f & 2048) === 0 && Kt(t, r), this.#n.push(t);
  }
  #I(t = !1) {
    var r = this.records;
    if (r !== null) {
      this.records = null;
      for (const [i, o] of r) {
        if ((i.f & 16386) === 0) {
          var n = !1;
          t && !n && dp(i, o), Fg(i);
        }
        gs(i, o);
      }
    }
  }
  #E() {
    return;
    var t, r;
  }
  #g() {
    if (this.linked) {
      var t = this.prev, r = this.next;
      t === null ? pr = r : t.next = r, r === null ? Qi = t : r.prev = t, this.linked = !1, this.#I();
    }
  }
};
function Bc(e) {
  return Cf(e);
}
function Cf(e) {
  var t = oa, r = Wt !== Ze ? Wt : null;
  oa = !0;
  try {
    var n;
    for (e && (Cf(), n = e()); ; ) {
      if (xv(), Ze === null) return n;
      Ze.flush();
    }
  } finally {
    oa = t, Wt = r;
  }
}
function jv() {
  if (0) {
    var e;
    for (const r of Ze.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    vv();
  } catch (r) {
    An(r, tc);
  }
}
var Ba = !1, So = null, qn = null, hi = null;
function $v(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function Ju(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && !Ze?.is_skipped(i) && !$v(i) && Js(i)) {
      qn = /* @__PURE__ */ new Set();
      var o = Sa;
      if (Ia(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Zs(i), qn?.size > 0) {
        var a = qt;
        t !== null && ds(t);
        var l = hi;
        hi = new Map(t);
        try {
          for (const u of qn) {
            if ((u.f & 24576) !== 0 || Ze?.is_skipped(u)) continue;
            const d = [u];
            let f = u.parent;
            for (; f !== null; )
              qn.has(f) && (qn.delete(f), d.push(f)), f = f.parent;
            for (let v = d.length - 1; v >= 0; v--) {
              const p = d[v];
              (p.f & 24576) !== 0 || Ze?.is_skipped(p) || Ia(p);
            }
          }
        } finally {
          hi = l, qn?.clear(), qt = a;
        }
      }
      if (Sa !== o && Ze !== null && So !== null) for (const u of So) {
        var c = Ze.current.get(u);
        c !== void 0 && c.wv > o && (t ??= /* @__PURE__ */ new Map()).set(u, c);
      }
    }
    So?.clear();
  }
  return qn = null, t;
}
function Bv(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function Wv(e, t) {
  Vs(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Yn : e.f & ~Yn, (e.f & 2) !== 0 && (e.f |= wi, Na(e));
}
var ps = /* @__PURE__ */ new Map(), Df = !1, Yu = null;
function Uv() {
  Bc(() => {
    const t = ps;
    ps = /* @__PURE__ */ new Map();
    for (const [r, n] of t) {
      const i = qv.get(r);
      (r.f & 16384) === 0 && ((r.f & 10240) === 0 && ((r.f & 4096) === 0 && Kt(r, Nr), Js(r) === !1) || Jv(i));
    }
  });
}
var qv = /* @__PURE__ */ new WeakMap(), $s = !1;
function Zv(e) {
  var t = at, r = pi, n = Wt;
  Wt = null;
  try {
    return e();
  } finally {
    Wt = n;
  }
}
function Rf(e, t) {
  if (!(t !== 0 && (e.f & 32) !== 0 && e.wv < t)) {
    Kt(e, 0);
    for (var r = e.first; r !== null; )
      Rf(r, t), r = r.next;
  }
}
function Xu(e, t) {
  return e.label = t, Gv(e.v, t), e;
}
function Gv(e, t) {
  var r;
  try {
    r = e?.[ov];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var Vv = /* @__PURE__ */ new Set();
function ya(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: Ef,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function B(e, t) {
  const r = ya(e, t);
  return rp(r), r;
}
// @__NO_SIDE_EFFECTS__
function Lf(e, t = !1, r = !0) {
  const n = ya(e);
  return t || (n.equals = Of), n;
}
function la(e) {
  if (nt !== null) {
    var t = Yu && nt === Yu ? nv : nt.f;
    ((t & 131072) !== 0 || !En && (t & 4194322) !== 0) && Fo() && (On === null || !On.has(e)) && yv();
  }
}
function w(e, t, r = !1) {
  return la(e), ui(e, t, r);
}
function ui(e, t, r = !1) {
  let n = r ? We(t) : t;
  return ka(e, n, sa);
}
function Kv(e, t) {
  return la(e), ka(e, t, sa);
}
function ka(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = at?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var o = Jn.ensure();
    (e.f & 67110914) === 2050 && js(e), o.capture(e, t, n, !1, r), Fo() && Xe !== null && (Xe.f & 6240) === 0 && Og(e);
  } else fn && jc(e);
  return t;
}
function Jv(e) {
  Kv(e, e.v + 1);
}
function Qu(e) {
  ui(e, e.v + 1);
}
var Yv = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function ed(e) {
  return ((fn && !$s && e.wv <= Gs ? qt?.reverted_values.get(e) : void 0) ?? at?.get(e) ?? e).v;
}
function We(e) {
  if (typeof e != "object" || e === null || oo in e || Af in e) return e;
  const t = yf(e);
  if (t !== Zu && t !== Qm) return e;
  var r = /* @__PURE__ */ new Map(), n = vo(e), i = /* @__PURE__ */ B(0), o = null, a = ao, l = (p) => {
    if (ao === a) return p();
    var h = nt, g = ao;
    Jr(null), id(a);
    var b = p();
    return Jr(h), id(g), b;
  }, c = e;
  n && r.set("length", /* @__PURE__ */ B(e.length, o));
  var u = "";
  let d = !1;
  function f(p) {
    if (!d) {
      d = !0, u = p, Xu(i, `${u} version`);
      for (const [h, g] of r) Xu(g, Xv(u, h));
      d = !1;
    }
  }
  var v = (p, h) => l(() => {
    var g = h?.writable ? h.value : Xt, b = /* @__PURE__ */ B(g, o);
    try {
      b.v = We(g);
    } catch {
    }
    return b;
  });
  return new Proxy(c, {
    defineProperty(p, h, g) {
      (!("value" in g) || g.configurable === !1 || g.enumerable === !1 || g.writable === !1) && wv(), la(i);
      var b = r.get(h);
      return b === void 0 ? l(() => {
        var S = /* @__PURE__ */ B(g.value, o);
        return r.set(h, S), S;
      }) : ui(b, g.value, !0), !0;
    },
    deleteProperty(p, h) {
      la(i);
      var g = r.get(h);
      if (g === void 0) {
        var b = xn(p, h);
        if (b === void 0) return !0;
        g = v(h, b), r.set(h, g);
      } else if (Xo(g) === Xt)
        return fn && jc(g, i), !0;
      return ui(g, Xt), Qu(i), !0;
    },
    get(p, h, g) {
      if (h === oo) return e;
      var b = r.get(h);
      if (b === void 0) {
        var S = h in p, I = S ? xn(p, h) : void 0;
        (!S || I?.writable || !I && nt !== null) && (b = l(() => {
          var y = I ? We(p[h]) : Xt, _ = /* @__PURE__ */ B(y, o);
          return _;
        }), r.set(h, b));
      }
      if (b !== void 0) {
        var k = s(b);
        return k !== Xt ? k : Reflect.get(t, h, g);
      }
      return Reflect.get(p, h, g);
    },
    getOwnPropertyDescriptor(p, h) {
      this.has?.(p, h);
      var g = Reflect.getOwnPropertyDescriptor(p, h), b = r.get(h);
      if (b === void 0 && g === void 0 && nt !== null && (b = v(h, g), r.set(h, b)), b !== void 0) {
        var S = s(b);
        if (S === Xt) return;
        if (g && "value" in g) g.value = S;
        else return {
          enumerable: !0,
          configurable: !0,
          value: S,
          writable: !0
        };
      }
      return g;
    },
    has(p, h) {
      if (h === oo) return !0;
      var g = r.get(h), b = g === void 0 && Reflect.has(p, h);
      return g !== void 0 || (Xe !== null || nt !== null) && (!b || xn(p, h)?.writable) ? (g === void 0 && (g = l(() => {
        var S = b ? We(p[h]) : Xt, I = /* @__PURE__ */ B(S, o);
        return I;
      }), r.set(h, g)), s(g) !== Xt || h in t) : b;
    },
    set(p, h, g, b) {
      la(i);
      var S = r.get(h), I = xn(p, h), k = S === void 0 ? I !== void 0 : Xo(S) !== Xt;
      if (!k && I === void 0 && h in p && (!(xn(t, h) ?? xn(Zu, h))?.writable || !Gl(p)))
        return !0;
      if (n && h === "length") for (var y = g; y < Xo(S); y += 1) {
        var _ = r.get(y + "");
        _ === void 0 && y in p && (_ = v(y + "", xn(p, y)), r.set(y + "", _)), _ !== void 0 && ui(_, Xt);
      }
      if (S === void 0)
        (!k || I?.writable) && (S = v(h, I), ui(S, We(g)), r.set(h, S));
      else {
        var E = l(() => We(g));
        ui(S, E);
      }
      if (I?.set && I.set.call(b, g), !k) {
        if (n && typeof h == "string") {
          var T = r.get("length"), N = Number(h);
          Number.isInteger(N) && N >= Xo(T) && ui(T, N + 1);
        }
        Qu(i);
      }
      return !0;
    },
    ownKeys(p) {
      s(i);
      var h = Reflect.ownKeys(p).filter((S) => {
        var I = r.get(S);
        return I === void 0 || ed(I) !== Xt;
      });
      for (var [g, b] of r) ed(b) !== Xt && !ev.call(p, g) && h.push(g);
      return h;
    },
    setPrototypeOf() {
      _v();
    }
  });
}
function Xv(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : Yv.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
function hs(e) {
  try {
    if (e !== null && typeof e == "object" && oo in e) return e[oo];
  } catch {
  }
  return e;
}
function Ff(e, t) {
  return Object.is(hs(e), hs(t));
}
var td, Qv, Hf = Pf, jf = Pf;
function eg() {
  if (td === void 0) {
    td = window, Qv = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Hf = xn(t, "firstChild").get, jf = xn(t, "nextSibling").get, Gl(e) && (e[Kl] = void 0, e[Tf] = null, e[Jl] = void 0, e.__e = void 0), Gl(r) && (r[Yl] = void 0);
  }
}
function tg(e) {
  return fe ? fe.createText(e) : document.createTextNode(e);
}
function xa() {
  return fe ? fe.createText("") : document.createTextNode("");
}
function yi() {
  return fe ? fe.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Mn(e) {
  return fe ? fe.getFirstChild(e) : Hf.call(e);
}
// @__NO_SIDE_EFFECTS__
function Vr(e) {
  return fe ? fe.getNextSibling(e) : jf.call(e);
}
function A(e, t) {
  if (!He) return /* @__PURE__ */ Mn(e);
  var r = /* @__PURE__ */ Mn(rt);
  if (r === null) r = Kr(rt, xa());
  else if (t && Yr(r) !== 3) {
    var n = xa();
    return Oi(r, n), cr(n), n;
  }
  return t && Bs(r), cr(r), r;
}
function At(e, t = !1) {
  if (!He) {
    var r = /* @__PURE__ */ Mn(e);
    return ng(r) && Pi(r) === "" ? /* @__PURE__ */ Vr(r) : r;
  }
  if (t) {
    if (Yr(rt) !== 3) {
      var n = xa();
      return rt && Oi(rt, n), cr(n), n;
    }
    Bs(rt);
  }
  return rt;
}
function R(e, t = !1) {
  if (!He) return /* @__PURE__ */ Mn(e);
  var r = A(e, t);
  return x(e), r;
}
function m(e, t = 1, r = !1) {
  let n = He ? rt : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ Vr(n);
  if (!He) return n;
  if (r) {
    if (Yr(n) !== 3) {
      var o = xa();
      return n === null ? i && ig(i, o) : Oi(n, o), cr(o), o;
    }
    Bs(n);
  }
  return cr(n), n;
}
function Wc(e) {
  if (fe) {
    for (var t = fe.getFirstChild(e); t !== null; ) {
      var r = fe.getNextSibling(t);
      fe.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function $f() {
  return hi === null ? !1 : (Xe.f & Sf) !== 0;
}
function Bf(e, t, r) {
  return fe ? fe.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function fo() {
  return fe ? fe.createFragment() : document.createDocumentFragment();
}
function rg(e = "") {
  return fe ? fe.createComment(e) : document.createComment(e);
}
function Uc(e, t, r = "") {
  if (fe) {
    fe.setAttribute(e, t, r);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function Bs(e) {
  if (fe || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Yr(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function ng(e) {
  return fe ? !!e && Yr(e) === 8 : e instanceof Comment;
}
function Yr(e) {
  if (e != null) {
    if (fe) {
      const t = fe.getNodeType(e);
      return sv[t];
    }
    return e.nodeType;
  }
}
function qc(e) {
  return fe ? "" : e.nodeName;
}
function Wf(e) {
  return fe ? fe.getLastChild(e) : e.lastChild;
}
function Zc(e) {
  return fe ? fe.getParent(e) : e.parentNode;
}
function Kr(e, t) {
  return fe ? (fe.insert(e, t, null), t) : e.appendChild(t);
}
function Oi(e, t) {
  if (fe) {
    var r = fe.getParent(e);
    fe.insert(r, t, e);
    return;
  }
  e.before(t);
}
function ig(e, t) {
  if (fe) {
    var r = fe.getParent(e), n = fe.getNextSibling(e);
    fe.insert(r, t, n);
    return;
  }
  e.after(t);
}
function Ws(e) {
  if (fe) {
    fe.remove(e);
    return;
  }
  e.remove();
}
function og(e, t) {
  return fe ? (fe.remove(t), t) : e.removeChild(t);
}
function ag(e, t) {
  if (fe) {
    fe.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Pi(e) {
  return fe ? fe.getText(e) : e.nodeValue;
}
function Gc(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function sg(e, t) {
  if (fe) {
    Gc(fe, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function lg(e, t) {
  if (fe) {
    Gc(fe, e, "checked", t);
    return;
  }
  e.checked = t;
}
function Us(e, t) {
  return fe ? fe.getAttribute(e, t) : e.getAttribute(t);
}
function Eo(e, t) {
  if (fe) {
    fe.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function ic(e, t) {
  return fe ? fe.hasAttribute(e, t) : e.hasAttribute(t);
}
function cg(e, t) {
  fe && Lc({ operation: "innerHTML" }), e.innerHTML = t;
}
function ug(e, t) {
  return fe && Lc({ operation: "importNode" }), document.importNode(e, t);
}
function Uf(e, t, r, n) {
  if (fe) {
    fe.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function dg(e, t, r, n) {
  if (fe) {
    fe.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function fg(e, t) {
  return fe && Lc({ operation: "dispatchEvent" }), e.dispatchEvent(t);
}
function pg(e, t, r, n) {
  e.style.setProperty(t, r, n);
}
function hg(e, t) {
  e.style.removeProperty(t);
}
function mg(e, t) {
  if (fe) {
    fe.setAttribute(e, "style", t);
    return;
  }
  e.style.cssText = t;
}
function vg(e, t, r) {
  e.classList.toggle(t, r);
}
function gg(e) {
  var t = Xe;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  An(e, t);
}
function An(e, t) {
  if (e === _i) throw e;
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
function bg(e) {
  Xe === null && (nt === null && mv({ rune: e }), hv()), fn && pv({ rune: e });
}
function wg(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Cn(e, t) {
  var r = Xe;
  r !== null && (r.f & 8192) !== 0 && (e |= Nc);
  var n = {
    ctx: rr,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | Zr | 512,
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
    r: fe
  }, i = n;
  if ((e & 4) !== 0)
    aa !== null ? aa.push(n) : Jn.ensure().schedule(n, Zr);
  else if (t !== null) {
    try {
      Ia(n);
    } catch (a) {
      throw yr(n), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= Fs));
  }
  if (i !== null && (i.parent = r, r !== null && wg(i, r), nt !== null && (nt.f & 2) !== 0 && (e & 64) === 0)) {
    var o = nt;
    (o.effects ??= []).push(i);
  }
  return n;
}
function _g() {
  return nt !== null && !En;
}
function qs(e) {
  const t = Cn(0, null);
  return Kt(t, 0), t.teardown = e, t;
}
function nr(e) {
  bg("$effect");
  var t = Xe.f;
  if (!nt && (t & 32) !== 0 && rr !== null && !rr.i) {
    var r = rr;
    (r.e ??= []).push(e);
  } else return qf(e);
}
function qf(e) {
  return Cn(4, e);
}
var yg = !1;
function kg(e) {
  Jn.ensure();
  const t = Cn(64 | Lo, e);
  return () => {
    yr(t);
  };
}
function xg(e) {
  Jn.ensure();
  const t = Cn(64 | Lo, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? Oo(t, () => {
      yr(t), n(void 0);
    }) : (yr(t), n(void 0));
  });
}
function Zf(e) {
  return Cn(4, e);
}
function Sg(e) {
  return Cn(zc | Lo, e);
}
function Vc(e, t = 0) {
  return Cn(t, e);
}
function q(e, t = [], r = [], n = []) {
  Ev(n, t, r, (i) => {
    Cn(0, () => {
      e(...i.map(s));
    });
  });
}
function Ho(e, t = 0) {
  var r = Cn(16 | t, e);
  return r;
}
function Tr(e) {
  return Cn(32 | Lo, e);
}
function Gf(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = fn, n = Gs, i = qt, o = nt;
    nd(!0), Jr(null);
    try {
      t.call(null);
    } catch (a) {
      An(a, e.parent);
    } finally {
      nd(r, n), ec(i), Jr(o);
    }
  }
}
function Kc(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    tu(n);
    var i = n.next;
    (n.f & 64) !== 0 ? (r !== null && Zs(n), Vf(n)) : yr(n, t), n = i;
  }
}
function Ag(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 64) !== 0 ? (Zs(t), Vf(t)) : (t.f & 32) === 0 && yr(t), t = r;
  }
}
function Vf(e) {
  e.parent = e.prev = e.next = null, Hv(e);
}
function yr(e, t = !0) {
  var r = !1, n = null;
  t && e.nodes !== null && e.nodes.end !== null && (Kf(e.nodes.start, e.nodes.end), r = !0), e.f |= Vl, Kc(e, t && !r), ru(e);
  var i = e.nodes && e.nodes.t;
  if (i !== null) for (const a of i) a.stop();
  Gf(e), e.f ^= Vl, e.f |= xf;
  var o = e.parent;
  o !== null && o.first !== null && Zs(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Kf(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Vr(e);
    Ws(e), e = r;
  }
}
function Zs(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function Oo(e, t, r = !0) {
  var n = [];
  e.f |= 256, Jf(e, n, !0);
  var i = () => {
    r && yr(e), t && t();
  }, o = n.length;
  if (o > 0) {
    var a = qt, l = () => {
      if (!--o) {
        var u = qt;
        try {
          a && (a.derived_cache?.clear(), ec(a)), i();
        } finally {
          a && ec(u);
        }
      }
    };
    for (var c of n) c.out(l);
  } else i();
}
function Jf(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= Nc;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const l of n) (l.is_global || r) && t.push(l);
    for (var i = e.first; i !== null; ) {
      var o = i.next;
      if ((i.f & 268435520) === 0) {
        var a = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        Jf(i, t, a ? r : !1);
      }
      i = o;
    }
  }
}
function mi(e) {
  if ((e.f & 8448) !== 0) {
    var t = (e.f & Kn) === 0;
    t && (e.f &= -257), Yf(e, !0, t);
  }
}
function Yf(e, t, r) {
  e.f &= ~Nc;
  var n = !1;
  ((e.f & 6144) !== 0 || n) && Jn.ensure().schedule(e, Nr);
  for (var i = e.first; i !== null; ) {
    var o = i.next, a = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
    (i.f & 268435776) === 0 && Yf(i, a ? t : !1, r), i = o;
  }
  var l = e.nodes && e.nodes.t;
  if (r && l !== null)
    for (const c of l) (c.is_global || t) && c.in();
}
function Jc(e, t) {
  if (e.nodes)
    for (var r = null, n = e.nodes.start, i = e.nodes.end; n !== null; ) {
      var o = n === i ? null : /* @__PURE__ */ Vr(n);
      Kr(t, n), n = o;
    }
}
var Ig = null;
function Tg(e) {
  He && /* @__PURE__ */ Mn(e) !== null && Wc(e);
}
var rd = !1;
function Xf() {
  rd || (rd = !0, Uf(document, "reset", (e) => {
    if (!(e.target instanceof HTMLFormElement)) return;
    const t = e.target;
    Promise.resolve().then(function r() {
      if (e.eventPhase !== Event.NONE) {
        setTimeout(r);
        return;
      }
      if (!e.defaultPrevented) {
        var n = Reflect.get(HTMLFormElement.prototype, "elements", t);
        for (const i of n) i[ia]?.();
      }
    });
  }, { capture: !0 }));
}
function ms(e) {
  var t = nt, r = Xe;
  Jr(null), Nn(null);
  try {
    return e();
  } finally {
    Jr(t), Nn(r);
  }
}
function Qf(e, t, r, n = r) {
  e.addEventListener(t, () => ms(r));
  const i = e[ia];
  i ? e[ia] = () => {
    i(), n(!0);
  } : e[ia] = () => n(!0), Xf();
}
function ep(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || hs(r) === t) : e.includes(t);
}
function Eg(e, t) {
  if (vo(e) && t.some((a) => a !== null && typeof a == "object")) {
    var r = /* @__PURE__ */ new Map();
    for (var n of e) {
      var i = hs(n);
      i !== n && r.set(i, n);
    }
    for (var o = 0; o < t.length; o++) t[o] = r.get(t[o]) ?? t[o];
  }
  return We(t);
}
var fn = !1, Gs = 0;
function nd(e, t = Sa) {
  fn = e, Gs = t;
}
var tp = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, nt = null, ts = null, En = !1;
function Jr(e) {
  nt = e;
}
var Xe = null;
function Nn(e) {
  Xe = e;
}
var On = null;
function rp(e) {
  nt !== null && ((nt.f & 2097152) !== 0 || (nt.f & 2) !== 0) && (On ??= /* @__PURE__ */ new Set()).add(e);
}
var Bt = null, ca = null, _n = null;
function Og(e) {
  ts !== null && (_n ??= []).push(e);
}
var Sa = 1, np = [], Wr = 1, Ao = 1;
function Yc() {
  return Ao - Wr - (Bt === null ? 0 : Bt.length);
}
var Pg = 0, ao = 0;
function id(e) {
  ao = e;
}
var vi = 0, gi = null, vs = 0, oc = 0;
function Vs() {
  (vi !== 0 || at !== null) && (gi?.clear(), oc++, vs = $c());
}
function Mg() {
  vi = 0, gi = null;
}
function Ng(e) {
  if (gi !== null) {
    var t = gi.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Ks(e = !1) {
  return e || Vs(), ++Sa;
}
function ip(e) {
  return at === null ? (cs(e), e.wv) : (e.f & 2) !== 0 ? us(e).wv : (at.get(e) ?? e).wv;
}
function Aa(e, t, r = null) {
  if (e !== null) {
    vi !== 0 && at !== null && (vi += t.length, vi > 1e5 && (gi ??= /* @__PURE__ */ new Map()));
    for (var n = 0; n < t.length; n++) {
      var i = ip(e[n]);
      if (ki(r)) return !0;
      if (i !== t[n]) return !1;
    }
  }
  return !0;
}
function Xc(e, t, r = null, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    if (ki(r)) return !1;
    var o = e[i];
    if ((o.f & 2) === 0) {
      if (ip(o) > t) return !0;
      continue;
    }
    var a = o;
    if (at === null ? cs(o) : a = us(o), ki(r)) return !1;
    if (a.wv > t) {
      if (a === o ? (o.f & 67108864) !== 0 : !("dv" in a)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(a)) continue;
      if (Xc(a.deps, t, r, n)) return !0;
      n.add(a);
    }
  }
  return !1;
}
function op(e) {
  return (e.f & 4194320) !== 0 && Wt?.get_record(e) || e;
}
function Qc(e) {
  var t = (e.f & 2) !== 0 ? e.parent : e;
  return ki(t) ? null : t;
}
function ki(e) {
  return e !== null && (e.f & 16384) !== 0;
}
function Js(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67110912) === 2048) return !0;
  var r = Qc(e);
  if ((t & 67108864) !== 0) {
    if (Xc(e.deps, e.wv, r)) return !0;
  } else {
    var n = op(e), i = n.deps, o = n.dv;
    if (o === null) return !0;
    if (vi !== 0 && (t & 514) === 2 && at === null) {
      var a = e, l = vs;
      if (a.mv === l) return !1;
      if (!Aa(i, o, r)) return !0;
      l === vs && !ki(r) && (a.mv = l);
    } else if (!Aa(i, o, r)) return !0;
  }
  return ki(r) || (t & 512) !== 0 && Kt(e, 0), !1;
}
function ap(e, t, r, n = Zr) {
  var i = e.reactions;
  if (i !== null && !(On !== null && On.has(e)))
    for (var o = 0; o < i.length; o++) {
      var a = i[o];
      if ((a.f & 2) !== 0) {
        var l = a;
        if (l.mv === r) continue;
        l.mv = r, ap(l, t, r, Nr);
      } else t === a && Jn.ensure().schedule(t, n);
    }
}
var Er = null, cn = !1;
function xi(e) {
  cn && e && ms(() => e.abort(Xl));
}
function gs(e, t, r = !1) {
  if (!(!cn || !t?.ac)) {
    for (var n = pr; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === Wt || eu(Ze, n)))) return;
    xi(t.ac), t.ac = null;
  }
}
function zg(e, t) {
  var r = Ze, n = (t & 2) !== 0;
  if (!(n && fn && !$s)) {
    var i = r === null || !r.is_fork;
    gs(e, Wt?.records?.get(e), !0), (n ? at === null || i && Cg(e) : i) && xi(e.ac);
    for (var o = pr; o !== null; o = o.next) eu(r, o) && gs(e, o.records?.get(e), !0);
  }
}
function sp(e) {
  xi(e.ac), e.ac = Er;
}
function Cg({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function eu(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (at === null || t.previous.size === 0 || e.folded.includes(t));
}
function tu(e) {
  if (!cn || (e.f & 134217728) === 0) return !1;
  e.f ^= iv, xi(e.ac), e.ac = null;
  for (var t = pr; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (xi(r.ac), r.ac = null);
  }
  return !0;
}
function Dg(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : Wt !== null && Wt === Ze;
}
function lp(e) {
  const t = Ze;
  var r = Bt, n = Wr, i = ca, o = _n, a = nt, l = ts, c = On, u = rr, d = En, f = ao, v = e.f, p = e.deps;
  Wr = Ao, Bt = null, ca = null, _n = null, nt = (v & 96) === 0 ? e : null, On = null, ts = e, To(e.ctx), En = !1, ao = ++Pg;
  var h = Er;
  Er = null, cn && (v & 134217728) !== 0 && zg(e, v);
  try {
    e.f |= Gu;
    var g = (0, e.fn)();
    if (e.f |= Sf, ad(e, v, g, !1), _n !== null && Fo() && !En && Ao > Wr && (e.f & 6146) === 0)
      for (var b = $c(), S = 0; S < _n.length; S++) ap(_n[S], e, b);
    return _n !== null && a !== null && a === l && a !== e && (o === null ? o = _n : o.push(..._n)), g;
  } catch (y) {
    var I = y;
    try {
      if (Df && (v & 2) !== 0) throw y;
      I = gg(y);
    } finally {
      ad(e, v, I, I === y);
    }
    return I;
  } finally {
    var k = Er?.signal;
    cn && t !== null && k !== void 0 && k.addEventListener("abort", () => {
      if (Ze !== null) {
        const y = $r(t);
        y !== Ze && y.linked && !y.is_fork && (Ze.merge_requests ??= /* @__PURE__ */ new Set()).add(y);
      }
    }), Bt !== null && od(Bt, Bt.length), p !== null && od(p, Yc()), e.f ^= Gu, Ao = Wr, Wr = n, Bt = r, ca = i, _n = o, nt = a, ts = l, On = c, To(u), En = d, ao = f, Er = h;
  }
}
function od(e, t) {
  if (Wr === 1) for (let r = 0; r < t; r++) e[r].rv = 0;
  else for (let r = t - 1; r >= 0; r--) e[r].rv = np.pop();
}
function ad(e, t, r, n) {
  var i = e.deps, o = Ao - Wr, a = e.dv;
  if ((e.f & 16384) !== 0) {
    xi(Er);
    return;
  }
  if (cn && Er !== null && (e.f & 134217728) === 0 && (xi(Er), Er = null), (t & 2) !== 0 && fn && !$s) {
    jg(i, o, t, r, n);
    return;
  }
  if ((t & 2) !== 0 && at === null && pr !== null && pr.next !== null && up(e, t), Bt === null && at === null && a !== null && o === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var l = 0; l < o; l++) a[l] = i[l].wv;
    a.length !== o && (a.length = o), (t & 2) !== 0 && cp(e, r, n), cn && (e.ac || Er) && sp(e);
    return;
  }
  Rg(e, t, o, r, n);
}
function cp(e, t, r) {
  if (Df && r) {
    e.dv = null, Kt(e, Zr);
    return;
  }
  var n = e.f & ~wi;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Ks(!0), n = r ? n | Yn : n & ~Yn), e.f = n, Na(e);
}
function Rg(e, t, r, n, i) {
  var o = Dg(t), a = e.deps, l = a, c = Yc();
  (Bt !== null || c !== a?.length) && (l = c === 0 ? Bt : a.slice(0, c).concat(Bt ?? []));
  var u = (!o && at === null ? e.dv : ca) ?? [];
  if (at === null) for (var d = 0; d < r; d++) u[d] = l[d].wv;
  else for (d = 0; d < r; d++) {
    var f = l[d];
    (f.f & 2) === 0 ? u[d] = (at.get(f) ?? f).wv : u[d] ??= -1;
  }
  if (at !== null && (t & 2) !== 0) {
    var v = e, p = at.get(v);
    for (o = p !== void 0 && p.wv !== v.wv, d = 0; !o && d < r; d++)
      f = l[d], o = u[d] !== f.wv || (f.f & 6144) !== 0;
    o || up(v, t);
  }
  u.length !== r && (u.length = r);
  var h = o || fp(e), g = _g() && (e.f & 512) !== 0, b = e.edges;
  if (o && b !== null) {
    if (Bt !== null) {
      e.edges = b = b.slice();
      for (f of Bt) Ro.call(b, f) || (b.push(f), g && (f.reactions ??= []).push(e));
    }
  } else if (!h && b === a) {
    if (b !== null) for (d = c; d < b.length; d++) bs(e, b[d]);
    if (g && Bt !== null) for (f of Bt) (f.reactions ??= []).push(e);
    e.edges = l;
  } else {
    var S = new Set(l);
    if (h) for (var I = pr; I !== null; I = I.next) for (f of I.records?.get(e)?.deps ?? []) S.add(f);
    var k = h ? Array.from(S) : l;
    for (f of b ?? []) S.delete(f) || bs(e, f);
    if (g) for (f of S) (f.reactions ??= []).push(e);
    e.edges = k;
  }
  if (o) {
    var y = Wt;
    (y.records ??= /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: l,
      dv: u,
      v: n,
      e: i,
      wv: Lg(e, y, n, i),
      ac: Er
    } : {
      deps: l,
      dv: u,
      ac: Er
    });
  } else
    e.deps = l, e.dv = u, cn && (e.ac || Er) && sp(e), (t & 2) !== 0 && (cp(e, n, i), Wt?.records?.delete(e));
}
function up(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = cn ? e.ac : null, o = i !== null && Ze !== null && Ze.is_fork && !i.signal.aborted, a = pr; a !== null; a = a.next) a !== Wt && !a.records?.has(e) && (i === null || o || eu(Ze, a)) && (n ??= {
      deps: e.deps,
      dv: r.slice(),
      v: e.v,
      wv: e.wv,
      e: (t & Yn) !== 0
    }, (a.records ??= /* @__PURE__ */ new Map()).set(e, n));
    o && n !== void 0 && (n.ac = i, e.ac = null);
  }
}
function Lg(e, t, r, n) {
  return e.wv;
  if (!n) {
    var i;
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
}
function dp(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | Yn : r.f & ~Yn) & ~wi, Na(r);
  }
  cn && xi(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function fp(e) {
  for (var t = pr; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Fg(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || fp(e))) {
    for (var n of t) (r === null || !Ro.call(r, n)) && bs(e, n);
    e.edges = r;
  }
}
function pp(e, t) {
  var r = e.reactions ??= [];
  Ro.call(r, t) || r.push(t);
}
function bs(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Ym.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (Bt === null || !Ro.call(Bt, t))) {
    var o = t;
    if ((o.f & 512) !== 0 && (o.f ^= 512, pi?.delete(o)), o.v !== Xt && Na(o), cn && tu(o)) {
      Vs(), Kt(o, Zr), o.dv = null;
      for (var a = pr; a !== null; a = a.next) a.records?.delete(o);
      pi?.delete(o);
    }
    Dv(o), ru(o);
  }
}
function ru(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) bs(e, t[r]);
}
function Ia(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    Kt(e, 0);
    var r = Xe;
    Xe = e;
    var n = null;
    if (0)
      var i, o;
    try {
      if ((t & 16777232) !== 0 ? Ag(e) : Kc(e), Gf(e), (e.f & 16384) !== 0) return;
      var a = lp(e);
      if (e.teardown = typeof a == "function" ? a : null, (t & 96) === 0 && (e.wv = Sa), 0)
        for (var l of e.edges) ;
    } finally {
      Xe = r;
    }
  }
}
async function wr() {
  await Promise.resolve(), Bc();
}
function s(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  Ig?.add(e);
  var i = null, o = !1;
  if (nt !== null && !En && !(Xe !== null && (Xe.f & 16384) !== 0) && (On === null || !On.has(e))) {
    n = r && (e.f & 512) === 0 && (nt.f & 512) !== 0;
    var a = nt.deps;
    if ((nt.f & 2097152) !== 0)
      e.rv < Wr && (Wr !== 1 && np.push(e.rv), e.rv = Ao++, Bt !== null ? Bt.push(e) : (a === null || a[e.rv - Wr] !== e) && (Bt = [e])), o = !0;
    else {
      i = nt;
      var l = nt.edges;
      (l === null || !Ro.call(l, e)) && (nt.edges = l === null ? [e] : [...l, e]), pp(e, nt);
    }
  }
  if (0) {
    if (!En && Wt === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (nt === null || (nt.f & 2097152) === 0) && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var c;
    if (0 && !e.trace) {
      if (c)
        var u, d;
    }
  }
  if (fn && !$s) {
    var f = mp(e);
    if (f !== void 0) {
      if (f.e) throw f.v;
      return f.v;
    }
  }
  var v;
  if (r) {
    var p = e, h = (t & 32768) === 0 && p.edges === null;
    if (n && (p.f |= 512), (t & 512) === 0 && !h) {
      var g = vi === 0;
      g && (vi = 1, vs = $c());
      try {
        at === null ? cs(p) : v = us(p);
      } finally {
        g && Mg(), n && (zf(p), hp(p));
      }
    } else at === null ? cs(p) : v = us(p);
    if (v !== void 0 && o) {
      var b = e.rv - Wr, S = ca ??= new Array(b + 1), I = S[b];
      I === void 0 ? S[b] = v.wv : I !== v.wv && (S[b] = -1);
    }
  } else at !== null && (v = at.get(e));
  if (i !== null && Hg(i, e, v === void 0 ? e.wv : v.wv), v !== void 0 && v !== e) {
    if (v.e) throw v.v;
    return v.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Hg(e, t, r) {
  var n = op(e), i = n.deps;
  n.dv !== null && (i === null || !Ro.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function hp(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      pp(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (zf(t), hp(t));
}
function jg(e, t, r, n, i) {
  for (var o = 0, a = Yc(), l = 0; l < t; l++) {
    var c = l < a ? e[l] : Bt[l - a];
    o = Math.max(o, vp(c));
  }
  tp = {
    v: n,
    wv: o,
    e: i,
    assigned: (r & wi) !== 0
  };
}
function mp(e) {
  var t = e.wv > Gs ? void 0 : qt?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (qt ?? ds()).derived_cache ??= /* @__PURE__ */ new Map(), i = n.get(r);
  if (i !== void 0) return i;
  var o = t ?? at?.get(r), a = o === void 0 ? (r.f & wi) !== 0 : o.assigned, l = o === void 0 && !a ? r.dv : null, c = r.deps ?? [], u = a || l !== null, d = l?.length ?? c.length;
  o ??= {
    v: r.v,
    wv: r.wv,
    e: (r.f & Yn) !== 0,
    assigned: (r.f & wi) !== 0
  };
  for (var f = 0; u && f < d; f++) {
    var v = vp(c[f]);
    u = l === null ? v <= o.wv : v === l[f];
  }
  return u ? i = o : (js(r), i = tp, o.wv < i.wv && !o.e && !i.e && r.equals.call(o, i.v) && (i.wv = o.wv)), n.set(r, i), i;
}
function vp(e) {
  return (mp(e) ?? at?.get(e) ?? e).wv;
}
function Mi(e) {
  var t = En;
  try {
    return En = !0, e();
  } finally {
    En = t;
  }
}
var $g = [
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
], gT = [
  ...$g,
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
], Bg = ["touchstart", "touchmove"];
function Wg(e) {
  return Bg.includes(e);
}
var Ug = [
  "$state",
  "$state.raw",
  "$state.deep",
  "$derived",
  "$derived.deep",
  "$derived.by"
], bT = [
  ...Ug,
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
], Qo = /* @__PURE__ */ Symbol("events"), rs = /* @__PURE__ */ Symbol("propagation stopped at"), gp = /* @__PURE__ */ new Set(), ac = /* @__PURE__ */ new Set();
function ua(e) {
  if (!He) return;
  Eo(e, "onload"), Eo(e, "onerror");
  const t = e.__e;
  t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
    e.isConnected && fg(e, t);
  }));
}
function qg(e, t, r, n = {}) {
  var i = fe != null;
  function o(...a) {
    if (i) return ms(() => r?.apply(this, a));
    var l = a[0];
    if (n.capture || sc.call(t, l), n.capture || l[rs] !== t) return ms(() => r?.call(this, l));
  }
  return Uf(t, e, o, n), o;
}
function lr(e, t, r, n, i) {
  var o = {
    capture: n,
    passive: i
  }, a = qg(e, t, r, o);
  fe == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && qs(() => {
    dg(t, e, a, o);
  });
}
function M(e, t, r) {
  (t[Qo] ??= {})[e] = r;
}
function Qt(e) {
  for (var t = 0; t < e.length; t++) gp.add(e[t]);
  for (var r of ac) r(e);
}
var Wa = /* @__PURE__ */ new Map();
function Zg(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var o = n[i];
      if (!t.has(o)) {
        t.add(o);
        var a = Wg(o);
        for (const u of [e, document]) {
          var l = Wa.get(u);
          l === void 0 && (l = /* @__PURE__ */ new Map(), Wa.set(u, l));
          var c = l.get(o);
          c === void 0 ? (u.addEventListener(o, sc, { passive: a }), l.set(o, 1)) : l.set(o, c + 1);
        }
      }
    }
  };
  return r(Ls(gp)), ac.add(r), () => {
    for (var n of t) for (const a of [e, document]) {
      var i = Wa.get(a), o = i.get(n);
      --o == 0 ? (a.removeEventListener(n, sc), i.delete(n), i.size === 0 && Wa.delete(a)) : i.set(n, o);
    }
    ac.delete(r);
  };
}
var Sl = null, Al = !1;
function sc(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[rs] === t)) {
    r || delete e[rs];
    var n = t.ownerDocument, i = e.type, o = e.composedPath?.() || [], a = o[0] || e.target;
    Sl = e, Al || (Al = !0, setTimeout(() => {
      Al = !1, Sl = null;
    }));
    var l = 0, c = Sl === e && e[Qo];
    if (c) {
      var u = o.indexOf(c);
      if (u !== -1 && (t === document || t === window)) {
        e[Qo] = t;
        return;
      }
      var d = o.indexOf(t);
      if (d === -1) return;
      u <= d && (l = u);
    }
    if (a = o[l] || e.target, a !== t) {
      Mc(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || n;
        }
      });
      var f = nt, v = Xe;
      Jr(null), Nn(null);
      try {
        for (var p, h = []; a !== null && a !== t; ) {
          try {
            var g = a[Qo]?.[i];
            g != null && (!a.disabled || e.target === a) && g.call(a, e);
          } catch (b) {
            p ? h.push(b) : p = b;
          }
          if (e.cancelBubble) {
            r || (e[rs] = t);
            break;
          }
          l++, a = l < o.length ? o[l] : null;
        }
        if (p) {
          for (let b of h) queueMicrotask(() => {
            throw b;
          });
          throw p;
        }
      } finally {
        a = null, e[Qo] = t, delete e.currentTarget, Jr(f), Nn(v);
      }
    }
  }
}
var Gg = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Vg(e) {
  return Gg?.createHTML(e) ?? e;
}
function Kg(e) {
  var t = Bf("template");
  return cg(t, Vg(e.replaceAll("<!>", "<!---->"))), t.content;
}
function bi(e, t) {
  var r = Xe;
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
    if (He)
      return bi(rt, null), rt;
    n === void 0 && (n = Kg(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ Mn(n)));
    var o = ug(n, !0);
    return r ? bi(/* @__PURE__ */ Mn(o), Wf(o)) : bi(o, o), o;
  };
}
function on(e = "") {
  if (!He) {
    var t = tg(e + "");
    return bi(t, t), t;
  }
  var r = rt;
  return Yr(r) !== 3 ? (Oi(r, r = xa()), cr(r)) : Bs(r), bi(r, r), r;
}
function Gr() {
  if (He)
    return bi(rt, null), rt;
  var e = fo(), t = rg(""), r = yi();
  return Kr(e, t), Kr(e, r), bi(t, r), e;
}
function C(e, t) {
  if (He) {
    var r = Xe;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = rt), Ma();
    return;
  }
  e !== null && Oi(e, t);
}
var Jg = Fs | Lo, sd = !1, Yg = class {
  parent;
  is_pending = !1;
  transform_error;
  #t;
  #r = He ? rt : null;
  #e;
  #a;
  #i;
  #o = null;
  #n = null;
  #s = null;
  #l = null;
  local_pending_count = 0;
  #p = !1;
  #d = [];
  effect_pending = null;
  effect_pending_subscriber = null;
  constructor(e, t, r, n) {
    this.#t = e, this.#e = t, this.#a = (i) => {
      var o = Xe;
      o.b = this, o.f |= 128, r(i);
    }, this.parent = Xe.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), this.#i = Ho(() => {
      if (He) {
        const i = Dc(this.#r);
        Ma();
        const o = !1;
        if (i.startsWith("[?")) {
          const a = JSON.parse(i.slice(2));
          this.#f(a);
        } else o ? this.#w() : this.#b();
      } else this.#v();
    }, Jg), He && (this.#t = rt);
  }
  #b() {
    var e = He;
    try {
      this.#o = Tr(() => this.#a(this.#t));
    } catch (t) {
      e && qr(!0), this.error(t);
    }
  }
  #f(e) {
    const t = this.#e.failed, { reset: r, invoke_onerror: n } = this.#m(e);
    Gn(n), t && (this.#s = Tr(() => {
      t(this.#t, () => e, () => r);
    }));
  }
  #m(e) {
    var t = !1, r = !1;
    const n = () => {
      if (!this.#c()) {
        if (t) {
          uv();
          return;
        }
        t = !0, r && kv(), this.#s !== null && Oo(this.#s, () => {
          this.#s = null;
        }), this.#h(() => {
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
            An(o, this.#i && this.#i.parent);
          }
      }
    };
  }
  #c() {
    return (this.#i.f & (xf | Vl)) !== 0;
  }
  #w() {
    const e = this.#e.pending;
  }
  #v() {
    try {
      this.local_pending_count = 0, this.#o = Tr(() => {
        this.#a(this.#t);
      });
      const r = void 0;
      var e = Jn.ensure();
      if (r && !this.is_ready(e)) {
        this.is_pending = !0;
        var t = this.#l = fo();
        Jc(this.#o, t), this.#n = Tr(() => r(this.#t)), Lv.add(this);
      }
    } catch (r) {
      this.error(r);
    }
  }
  defer_effect(e) {
    this.#d.push(e);
  }
  #h(e) {
    var t = Xe, r = nt, n = rr;
    Nn(this.#i), Jr(this.#i), To(this.#i.ctx);
    var i = null;
    try {
      return Jn.ensure().with_view(e);
    } finally {
      Nn(t), Jr(r), To(n);
    }
  }
  is_ready(e) {
    return e.is_boundary_ready(this.#o);
  }
  reveal() {
    if (this.is_pending = !1, this.#n && Oo(this.#n, () => {
      this.#n = null;
    }), this.#l) {
      var e = null;
      Oi(this.#t, this.#l), this.#l = null;
    }
  }
  queue_effects(e) {
    for (const t of this.#d)
      Kt(t, Zr), e.push(t);
    this.#d.length = 0;
  }
  update_effect_pending(e) {
  }
  error(e) {
    if (e === _i || !sd || !this.#e.onerror && !this.#e.failed) throw e;
    this.#_(e);
  }
  #_(e) {
    if (!sd) return;
    this.#o && (yr(this.#o), this.#o = null), this.#n && (yr(this.#n), this.#n = null), this.#s && (yr(this.#s), this.#s = null), He && (cr(this.#r), Or(), cr(ls()));
    let t = this.#e.failed;
    const r = (n) => {
      if (this.#c()) return;
      const { reset: i, invoke_onerror: o } = this.#m(n);
      o(), t && !this.#c() && (this.#s = this.#h(() => {
        try {
          return Tr(() => {
            var a = Xe;
            a.b = this, a.f |= 128, t(this.#t, () => n, () => i);
          });
        } catch (a) {
          return An(a, this.#i.parent), null;
        }
      }));
    };
    Gn(() => {
      if (!this.#c()) {
        var n;
        try {
          n = this.transform_error(e);
        } catch (i) {
          An(i, this.#i && this.#i.parent);
          return;
        }
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(r, (i) => An(i, this.#i && this.#i.parent)) : r(n);
      }
    });
  }
}, ld = !0;
function F(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[Yl] ??= Pi(e)) && (e[Yl] = r, ag(e, `${r}`));
}
function nu(e, t) {
  return bp(e, t);
}
function Xg(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = He, i = rt;
  try {
    for (var o = /* @__PURE__ */ Mn(r); o && (Yr(o) !== 8 || Pi(o) !== "["); ) o = /* @__PURE__ */ Vr(o);
    if (!o) throw _i;
    qr(!0), cr(o);
    const a = bp(e, {
      ...t,
      anchor: o
    });
    return qr(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((l) => l.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== _i && console.warn("Failed to hydrate: ", a), t.recover === !1 && gv(), Wc(r), qr(!1), nu(e, t);
  } finally {
    qr(n), cr(i);
  }
}
function bp(e, t) {
  var r = void 0, n = Cc;
  ss(!1);
  try {
    return Qg(e, t);
  } finally {
    ss(n);
  }
}
function Qg(e, { target: t, anchor: r, props: n = {}, events: i, context: o, intro: a = !0, transformError: l, renderer: c }) {
  var u = void 0, d = xg(() => {
    var f = r ?? Kr(t, yi());
    new Yg(f, { pending: () => {
    } }, (p) => {
      It({});
      var h = rr;
      if (o && (h.c = o), i && (n.$$events = i), He && bi(p, null), ld = a, u = e(p, n) || Fc(), ld = !0, He && (Xe.nodes.end = rt, rt === null || Yr(rt) !== 8 || Pi(rt) !== "]"))
        throw Hs(), _i;
      Tt();
    }, l);
    var v = c ? null : Zg(t);
    return () => {
      if (v?.(), f !== r) {
        var p = Zc(f);
        p && og(p, f);
      }
    };
  });
  return lc.set(u, d), u;
}
var lc = /* @__PURE__ */ new WeakMap();
function wp(e, t) {
  const r = lc.get(e);
  return r ? (lc.delete(e), r(t)) : Promise.resolve();
}
var _p = class {
  anchor;
  #t = /* @__PURE__ */ new Map();
  #r = /* @__PURE__ */ new Map();
  #e = /* @__PURE__ */ new Map();
  #a = /* @__PURE__ */ new Set();
  #i = !0;
  #o = null;
  #n = null;
  constructor(e, t = !0) {
    this.anchor = e, this.#i = t, this.#o = fe;
  }
  #s(e, t) {
    if (this.#t.has(t)) {
      if (e && t.is_skipped(e)) {
        Kt(e, Zr), this.#l(t);
        return;
      }
      var r = null, n = this.#t.get(t), i = this.#r.get(n);
      if (i)
        mi(i), this.#a.delete(n);
      else {
        var o = this.#e.get(n);
        o && (this.#r.set(n, o.effect), this.#e.delete(n), Ws(Wf(o.fragment)), Oi(this.anchor, o.fragment), i = o.effect, i.f &= ~Kn, mi(i));
      }
      this.#l(t);
      for (const [a, l] of this.#r) {
        if (a === n || this.#a.has(a)) continue;
        const c = () => {
          if (Array.from(this.#t.values()).includes(a)) {
            var u = fo();
            Jc(l, u), l.f |= Kn, mi(l), Kr(u, yi()), this.#e.set(a, {
              effect: l,
              fragment: u
            });
          } else yr(l);
          this.#a.delete(a), this.#r.delete(a);
        };
        this.#i || !i ? (this.#a.add(a), Oo(l, c, !1)) : c();
      }
    }
  }
  #l = (e) => {
    for (const r of this.#t.keys()) (r === e || !r.linked) && this.#t.delete(r);
    const t = Array.from(this.#t.values());
    for (const [r, n] of this.#e) t.includes(r) || (yr(n.effect), this.#e.delete(r));
  };
  ensure(e, t) {
    var r = Ze, n = $f();
    if (t && !this.#r.has(e) && !this.#e.has(e))
      if (n) {
        var i = fo(), o = yi();
        Kr(i, o);
        var a = Tr(() => t(o));
        a.f |= Kn, r.unskip_new_effect(a), this.#e.set(e, {
          effect: a,
          fragment: i
        });
      } else this.#r.set(e, Tr(() => t(this.anchor)));
    if (this.#t.set(r, e), He && (this.anchor = rt), n) {
      for (const [c, u] of this.#r) c === e ? r.unskip_effect(u) : r.skip_effect(u);
      for (const [c, u] of this.#e) c === e ? r.unskip_effect(u.effect) : r.skip_effect(u.effect);
      this.#n ??= this.#s.bind(this, Xe), r.oncommit(this.#n), r.ondiscard(this.#l);
    } else if (this.#s(null, r), r !== null && r.has_skipped_branches) {
      var l = this.#r.get(e);
      l !== void 0 && r.unskip_effect(l);
    }
  }
};
function oe(e, t, r = !1) {
  var n;
  He && (n = rt, Ma());
  var i = new _p(e);
  function o(a, l) {
    if (He) {
      var c = Dc(n);
      if (a !== parseInt(c.substring(1))) {
        var u = ls();
        cr(u), i.anchor = u, qr(!1), i.ensure(a, l), qr(!0);
        return;
      }
    }
    i.ensure(a, l);
  }
  Ho(() => {
    var a = !1;
    t((l, c = 0) => {
      a = !0, o(c, l);
    }), a || o(-1, null);
  }, r ? Fs : 0);
}
var eb = /* @__PURE__ */ Symbol("NaN");
function yp(e, t, r) {
  He && Ma();
  var n = new _p(e), i = !Fo();
  Ho(() => {
    var o = t();
    o !== o && (o = eb), i && o !== null && typeof o == "object" && (o = {}), n.ensure(o, r);
  });
}
function _r(e) {
  return typeof e == "object" ? tb(e) : e ?? "";
}
var ws = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function tb(e) {
  var t = [], r = /* @__PURE__ */ new Map();
  function n(a) {
    var l = t.length;
    if (t.push(a), !ws.test(a)) {
      var c = r.get(a);
      c ? c.push(l) : r.set(a, [l]);
    }
  }
  function i() {
    for (t.pop(); t[t.length - 1] === ""; ) t.pop();
  }
  function o(a) {
    if (a) {
      if (typeof a == "string" || typeof a == "number") {
        t.length && n(" ");
        for (var l of ("" + a).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g) || []) n(l);
      } else if (vo(a)) for (var c = 0; c < a.length; c++) o(a[c]);
      else if (typeof a == "object") for (var u in a) {
        var d = a[u];
        if (d && u) o(u);
        else if (d === !1) for (var f of u.split(ws)) {
          var v = r.get(f);
          if (v) {
            r.delete(f);
            for (var p of v) p < t.length - 2 ? t[p] = t[p + 1] = "" : (i(), i());
          }
        }
      }
    }
  }
  return o(e), t.join("");
}
function rb(e, t) {
  for (var r = 0; (r = e.indexOf(t, r)) >= 0; ) {
    var n = r + t.length;
    if ((r === 0 || ws.test(e[r - 1])) && (n === e.length || ws.test(e[n]))) {
      if (n === e.length) return e.substring(0, r - 1);
      e = e.substring(0, r) + e.substring(n + 1);
    } else r = n;
  }
  return e;
}
function nb(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r)
    for (var i of Object.keys(r)) r[i] ? n = n ? n + " " + i : i : n.length && (n = rb(n, i));
  return n === "" ? null : n;
}
function cd(e, t = !1) {
  var r = t ? " !important;" : ";", n = "";
  for (var i of Object.keys(e)) {
    var o = e[i];
    o != null && o !== "" && (n += " " + i + ": " + o + r);
  }
  return n;
}
function Il(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function ib(e, t) {
  if (t) {
    var r = "", n, i;
    if (Array.isArray(t) ? (n = t[0], i = t[1]) : n = t, e) {
      e = String(e).trim();
      var o = !1, a = 0, l = [];
      n && l.push(...Object.keys(n).map(Il)), i && l.push(...Object.keys(i).map(Il));
      var c = 0, u = "", d = null;
      const h = e.length;
      for (var f = 0; f <= h; f++) {
        var v = e[f];
        if (o)
          o === v && (o = !1);
        else if (v === "/" && e[f + 1] === "*") {
          var p = e.indexOf("*/", f + 2);
          if (p === -1) break;
          u += e.slice(c, f), f = p + 1, c = f + 1;
        } else v === '"' || v === "'" ? o = v : v === "(" ? a++ : v === ")" ? a-- : a === 0 && (v === ":" && d === null ? d = Il((u + e.slice(c, f)).trim()) : (v === ";" || f === h) && (d !== null && !l.includes(d) && (u += e.slice(c, f), r += " " + u.trim() + ";"), c = f + 1, u = "", d = null));
      }
    }
    return n && (r += cd(n)), i && (r += cd(i, !0)), r = r.trim(), r === "" ? null : r;
  }
  return e == null ? null : String(e);
}
function Po(e, t) {
  return t;
}
function ob(e, t, r) {
  for (var n = [], i = t.length, o, a = 0; a < i; a++) {
    let d = t[a];
    Oo(d, () => {
      if (o) {
        if (o.pending.delete(d), o.done.add(d), o.pending.size === 0) {
          var f = e.outrogroups;
          cc(e, Ls(o.done)), f.delete(o), f.size === 0 && (e.outrogroups = null);
        }
      } else n.push(d);
    }, !1);
  }
  if (n.length === i) {
    var l = r !== null && e.pending.size === 0;
    if (l) {
      var c = r, u = Zc(c);
      Wc(u), Kr(u, c), e.items.clear();
    }
    cc(e, t, !l);
  } else {
    o = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const d of n) o.pending.delete(d);
    (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
  }
}
function kp(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values()) for (const n of r) t.add(e.items.get(n).e);
  return t;
}
function cc(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? kp(e) : void 0, i = 0; i < t.length; i++) {
    var o = t[i];
    if (n?.has(o)) {
      o.f |= Kn;
      const a = fo();
      Jc(o, a), mi(o), o !== e.effect.last && (nn(e, o.prev, o.next), nn(e, e.effect.last, o), nn(e, o, null));
    } else yr(t[i], r);
  }
}
function ab(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var ud = /* @__PURE__ */ new WeakMap(), dd = {};
function fd() {
  var e = ud.get(fe ?? dd);
  if (e) return e;
  var t = yi();
  if (fe) {
    var r = fo();
    Kr(r, t);
  }
  return ud.set(fe ?? dd, t), t;
}
function tt(e, t, r, n, i, o = null) {
  var a = e, l = /* @__PURE__ */ new Map(), c = (t & 4) !== 0, u = fe;
  if (c) {
    var d = e;
    a = He ? cr(/* @__PURE__ */ Mn(d)) : Kr(d, yi());
  }
  He && Ma();
  var f = null, v = /* @__PURE__ */ Hc(() => {
    var k = r();
    return vo(k) ? k : k == null ? [] : Ls(k);
  }), p = /* @__PURE__ */ new Map(), h = 0;
  function g(k) {
    if ((I.effect.f & 16384) === 0) {
      var y = null;
      if (I.pending.delete(k), h !== 1) {
        var _ = s(v);
        I.fallback = f, sb(I, _, a, t, n), f !== null && (_.length === 0 ? (f.f & 268435456) === 0 ? mi(f) : (f.f ^= Kn, ea(f, null, a)) : Oo(f, () => {
          f = null;
        })), S();
      }
    }
  }
  function b(k) {
    I.pending.delete(k), (I.effect.f & 16384) === 0 && S();
  }
  function S() {
    for (var k, y = I.effect.last; y !== null; ) {
      var _ = y.prev;
      if ((y.f & 32) !== 0 && y !== f) {
        if ((y.f & 268435456) === 0) break;
        k ??= kp(I), !k.has(y) && !ab(I, y) && yr(y);
      }
      y = _;
    }
  }
  var I = {
    effect: Ho(() => {
      var k = ++h === 1, y = s(v), _ = y.length;
      let E = !1;
      He && Dc(a) === "[!" != (_ === 0) && (a = ls(), cr(a), qr(!1), E = !0);
      for (var T = /* @__PURE__ */ new Set(), N = Ze, D = $f() || !1, W = 0; W < _; W += 1) {
        He && Yr(rt) === 8 && Pi(rt) === "]" && (a = rt, E = !0, qr(!1));
        var Z = y[W], ue = n(Z, W);
        if (0)
          var ie;
        var U = k ? null : l.get(ue);
        U ? (U.v && ka(U.v, Z), U.i && ka(U.i, W), D && N.unskip_effect(U.e)) : (U = lb(l, k ? a : fd(), Z, ue, W, i, t, r), k || (U.e.f |= Kn), D && N.unskip_new_effect(U.e), l.set(ue, U)), T.add(ue);
      }
      if (_ === 0 && o && !f && (k ? f = Tr(() => o(a)) : (f = Tr(() => o(fd())), f.f |= Kn, D && N.unskip_new_effect(f))), D && f !== null && (_ === 0 ? N.unskip_effect(f) : N.skip_effect(f)), _ > T.size && fv({
        a: "",
        b: "",
        value: ""
      }), He && _ > 0 && cr(ls()), !k || D) {
        if (p.set(N, T), D) {
          if (l.size !== T.size)
            for (const [de, Pe] of l) T.has(de) || N.skip_effect(Pe.e);
          N.oncommit(g), N.ondiscard(b);
        } else if (g(N), N !== null && N.has_skipped_branches) {
          for (const de of T) {
            var ke = l.get(de);
            ke !== void 0 && N.unskip_effect(ke.e);
          }
          _ === 0 && f !== null && N.unskip_effect(f);
        }
      }
      E && qr(!0), s(v);
    }),
    flags: t,
    items: l,
    pending: p,
    outrogroups: null,
    fallback: f
  };
  He && (a = rt);
}
function Ko(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function sb(e, t, r, n, i) {
  var o = (n & 8) !== 0, a = t.length, l = e.items, c = Ko(e.effect.first), u, d = null, f, v = [], p = [], h, g, b, S;
  if (o) for (S = 0; S < a; S += 1)
    h = t[S], g = i(h, S), b = l.get(g).e, (b.f & 268435456) === 0 && (b.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(b));
  for (S = 0; S < a; S += 1) {
    if (h = t[S], g = i(h, S), b = l.get(g).e, e.outrogroups !== null) for (const Z of e.outrogroups)
      Z.pending.delete(b), Z.done.delete(b);
    if ((b.f & 8192) !== 0 && (mi(b), o && (b.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(b))), (b.f & 268435456) !== 0)
      if (b.f ^= Kn, o && b.nodes?.a?.unfix(), b === c)
        ea(b, null, r), mi(b);
      else {
        var I = d ? d.next : c;
        b === e.effect.last && (e.effect.last = b.prev), b.prev && (b.prev.next = b.next), b.next && (b.next.prev = b.prev), nn(e, d, b), nn(e, b, I), ea(b, I, r), mi(b), d = b, v = [], p = [], c = Ko(d.next);
        continue;
      }
    if (b !== c) {
      if (u !== void 0 && u.has(b)) {
        if (v.length < p.length) {
          var k = p[0], y;
          d = k.prev;
          var _ = v[0], E = v[v.length - 1];
          for (y = 0; y < v.length; y += 1) ea(v[y], k, r);
          for (y = 0; y < p.length; y += 1) u.delete(p[y]);
          nn(e, _.prev, E.next), nn(e, d, _), nn(e, E, k), c = k, d = E, S -= 1, v = [], p = [];
        } else
          u.delete(b), ea(b, c, r), nn(e, b.prev, b.next), nn(e, b, d === null ? e.effect.first : d.next), nn(e, d, b), d = b;
        continue;
      }
      for (v = [], p = []; c !== null && c !== b; )
        (u ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = Ko(c.next);
      if (c === null) continue;
    }
    (b.f & 268435456) === 0 && v.push(b), d = b, c = Ko(b.next);
  }
  if (e.outrogroups !== null) {
    for (const Z of e.outrogroups) Z.pending.size === 0 && (cc(e, Ls(Z.done)), e.outrogroups?.delete(Z));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var T = [];
    if (u !== void 0)
      for (b of u) (b.f & 8192) === 0 && T.push(b);
    for (; c !== null; )
      (c.f & 268443648) === 0 && c !== e.fallback && T.push(c), c = Ko(c.next);
    var N = T.length;
    if (N > 0) {
      var D = (n & 4) !== 0 && a === 0 ? r : null;
      if (o) {
        for (S = 0; S < N; S += 1) {
          var W = T[S].nodes?.a;
          W?.measure(), W?.capture_size();
        }
        for (S = 0; S < N; S += 1) T[S].nodes?.a?.set_position();
        for (S = 0; S < N; S += 1) T[S].nodes?.a?.set_transform();
      }
      ob(e, T, D);
    }
  }
  o && Gn(() => {
    if (f !== void 0)
      for (b of f) b.nodes?.a?.apply();
  });
}
function lb(e, t, r, n, i, o, a, l) {
  var c = (a & 1) !== 0 ? (a & 16) === 0 ? /* @__PURE__ */ Lf(r, !1, !1) : ya(r) : null, u = (a & 2) !== 0 ? ya(i) : null;
  return {
    v: c,
    i: u,
    e: Tr(() => (o(t, c ?? r, u ?? i, l), () => {
      e.delete(n);
    }))
  };
}
function ea(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, o = t && (t.f & 268435456) === 0 ? t.nodes.start : r; n !== null; ) {
      var a = /* @__PURE__ */ Vr(n);
      if (Oi(o, n), n === i) return;
      n = a;
    }
}
function nn(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function xp(e, t) {
  let r = null, n = He;
  var i;
  if (He) {
    r = rt;
    for (var o = /* @__PURE__ */ Mn(document.head); o !== null && (Yr(o) !== 8 || Pi(o) !== e); ) o = /* @__PURE__ */ Vr(o);
    if (o === null) qr(!1);
    else {
      var a = /* @__PURE__ */ Vr(o);
      Ws(o), cr(a);
    }
  }
  He || (i = Kr(document.head, yi()));
  try {
    Ho(() => {
      var l = Tr(() => {
        qs(() => {
          var c = l?.nodes;
          c?.end && Zc(c.start) && Kf(c.start, c.end);
        }), t(i);
      });
      He || (l.nodes === null ? l.nodes = {
        start: i,
        end: i,
        a: null,
        t: null
      } : l.nodes.end = i);
    });
  } finally {
    n && (qr(!0), cr(r));
  }
}
function Ge(e, t, r, n, i, o) {
  var a = e[Kl];
  if (He || a !== r || a === void 0) {
    var l = nb(r, n, o);
    (!He || l !== Us(e, "class")) && (l == null ? Eo(e, "class") : t ? e.className = l : Uc(e, "class", l)), e[Kl] = r;
  } else if (o && i !== o) for (var c in o) {
    var u = !!o[c];
    (i == null || u !== !!i[c]) && vg(e, c, u);
  }
  return o;
}
function Tl(e, t = {}, r, n) {
  for (var i in r) {
    var o = r[i];
    t[i] !== o && (r[i] == null ? hg(e, i) : pg(e, i, o, n));
  }
}
function ln(e, t, r, n) {
  var i = e[Jl];
  if (He || i !== t) {
    var o = ib(t, n);
    (!He || o !== Us(e, "style")) && (o == null ? Eo(e, "style") : mg(e, o)), e[Jl] = t;
  } else n && (Array.isArray(n) ? (Tl(e, r?.[0], n[0]), Tl(e, r?.[1], n[1], "important")) : Tl(e, r, n));
  return n;
}
function cb(e, t) {
  if (fe) {
    Gc(fe, e, "selected", t);
    return;
  }
  t ? ic(e, "selected") || Uc(e, "selected", "") : Eo(e, "selected");
}
function ub(e, t) {
  var r = e.__defaultValue, n = e.multiple, i = n ? r ?? [] : null;
  if (!(n && !vo(i))) {
    var o = e.selectedIndex, a = t && n ? new Set(e.selectedOptions) : null;
    for (var l of e.options) {
      var c = Io(l);
      cb(l, n ? ep(i, c) : Ff(c, r));
    }
    if (t)
      if (a !== null) for (l of e.options) {
        var u = a.has(l);
        l.selected !== u && (l.selected = u);
      }
      else e.selectedIndex !== o && (e.selectedIndex = o);
  }
}
function di(e, t, r = !1) {
  if (e.multiple) {
    if (t == null) return;
    if (!vo(t)) return cv();
    for (var n of e.options) n.selected = ep(t, Io(n));
    return;
  }
  for (n of e.options) {
    var i = Io(n);
    if (Ff(i, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function to(e) {
  var t = new MutationObserver((r) => {
    r.every(fb) || ("__defaultValue" in e && ub(e, !1), "__value" in e && di(e, e.__value));
  });
  t.observe(e, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["value"]
  }), qs(() => {
    t.disconnect();
  });
}
function db(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet(), i = !0;
  Qf(e, "change", (o) => {
    var a = o ? "[selected]" : ":checked", l;
    if (e.multiple) l = [].map.call(e.querySelectorAll(a), Io);
    else {
      var c = e.querySelector(a) ?? e.querySelector("option:not([disabled])");
      l = c && Io(c);
    }
    r(l), e.__value = l, Ze !== null && n.add(Ze);
  }), Zf(() => {
    var o = t();
    if (e === document.activeElement && n.has(Wt)) {
      if (e.multiple && vo(o)) for (let l = 0; l < o.length; l++) o[l];
      return;
    }
    if (di(e, o, i), i && o === void 0) {
      var a = e.querySelector(":checked");
      a !== null && (o = Io(a), r(o));
    }
    e.__value = o, i = !1;
  });
}
function Io(e) {
  return "__value" in e ? e.__value : e.value;
}
function fb(e) {
  if (e.target.closest("selectedcontent") !== null) return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((r) => r.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
var pb = /* @__PURE__ */ Symbol("is custom element"), hb = /* @__PURE__ */ Symbol("is html"), mb = av ? "link" : "LINK";
function qe(e) {
  if (He) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, ic(e, "value")) {
          var n = e.value;
          K(e, "value", null), e.value = n;
        }
        if (ic(e, "checked")) {
          var i = e.checked;
          K(e, "checked", null), e.checked = i;
        }
      }
    };
    e[ia] = r, Gn(r), Xf();
  }
}
function yn(e, t) {
  var r = iu(e);
  r.value === (r.value = t ?? void 0) || fe == null && typeof t == "string" && e.value === t || sg(e, t);
}
function gr(e, t) {
  var r = iu(e);
  r.checked !== (r.checked = t ?? void 0) && lg(e, t);
}
function K(e, t, r, n) {
  var i = iu(e);
  if (He && (i[t] = Us(e, t), t === "src" || t === "srcset" || t === "href" && qc(e) === mb)) {
    n || void 0;
    return;
  }
  var o = i[t];
  o !== (i[t] = r) && (r == null ? Eo(e, t) : typeof r != "string" && gb(e).has(t) ? e[t] = r : He && (typeof r == "number" || typeof r == "boolean") && o === String(r) || Uc(e, t, r));
}
function iu(e) {
  return e[Tf] ??= {
    [pb]: qc(e).includes("-"),
    [hb]: fe == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var pd = /* @__PURE__ */ new Map(), vb = /* @__PURE__ */ new Set();
function gb(e) {
  if (fe) return vb;
  var t = Us(e, "is"), r = t || qc(e), n = pd.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && pd.set(r, n);
  for (var i, o = e, a = Element.prototype; a !== o; ) {
    i = Xm(o);
    for (var l in i) i[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && n.add(l);
    o = yf(o);
  }
  return n;
}
function hr(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  Qf(e, "input", async (i) => {
    var o = i ? e.defaultValue : e.value;
    if (o = El(e) ? Ol(o) : o, r(o), Ze !== null && n.add(Ze), await wr(), o !== (o = t())) {
      var a = e.selectionStart, l = e.selectionEnd, c = e.value.length;
      if (e.value = o ?? "", l !== null) {
        var u = e.value.length;
        a === l && l === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = a, e.selectionEnd = Math.min(l, u));
      }
    }
  }), (He && e.defaultValue !== e.value || Mi(t) == null && e.value) && (r(El(e) ? Ol(e.value) : e.value), Ze !== null && n.add(Ze)), Vc(() => {
    var i = t();
    e === document.activeElement && n.has(Wt) || El(e) && i === Ol(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function El(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Ol(e) {
  return e === "" ? null : +e;
}
function Pl(e, t) {
  return e === t || e?.[oo] === t;
}
function dt(e = Fc(), t, r, n) {
  var i = rr.r, o = Xe;
  return Zf(() => {
    var a, l;
    return Vc(() => {
      a = l, l = n?.() || [], Mi(() => {
        Pl(r(...l), e) || (t(e, ...l), a && Pl(r(...a), e) && t(null, ...a));
      });
    }), () => {
      let c = o;
      for (; c !== i && c.parent !== null && c.parent.f & 33554432; ) c = c.parent;
      const u = () => {
        l && Pl(r(...l), e) && t(null, ...l);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
var Ua = !1;
function bb(e) {
  var t = Ua;
  try {
    return Ua = !1, [e(), Ua];
  } finally {
    Ua = t;
  }
}
function Qn(e, t, r, n) {
  var i = !0, o = (r & 8) !== 0, a = (r & 16) !== 0, l = n, c = !0, u = void 0, d = () => a && i ? (u ??= /* @__PURE__ */ _a(n), s(u)) : (c && (c = !1, l = a ? Mi(n) : n), l);
  let f;
  if (o) {
    var v = oo in e || If in e;
    f = xn(e, t)?.set ?? (v && t in e ? (k) => e[t] = k : void 0);
  }
  var p, h = !1;
  o ? [p, h] = bb(() => e[t]) : p = e[t], p === void 0 && n !== void 0 && (p = d(), f && (i && bv({ key: t }), f(p)));
  var g;
  if (i ? g = () => {
    var k = e[t];
    return k === void 0 ? d() : (c = !0, k);
  } : g = () => {
    var k = e[t];
    return k !== void 0 && (l = void 0), k === void 0 ? l : k;
  }, i && (r & 4) === 0) return g;
  if (f) {
    var b = e.$$legacy;
    return (function(k, y) {
      return arguments.length > 0 ? ((!i || !y || b || h) && f(y ? g() : k), k) : g();
    });
  }
  var S = ((r & 1) !== 0 ? _a : Hc)(g);
  o && s(S);
  var I = Xe;
  return (function(k, y) {
    if (arguments.length > 0) {
      const _ = y ? s(S) : i && o ? We(k) : k;
      return w(S, _), l !== void 0 && (l = _), k;
    }
    return (I.f & 16384) !== 0 ? S.v : s(S);
  });
}
function wb(e) {
  return new _b(e);
}
var _b = class {
  #t;
  #r;
  constructor(e) {
    var t = /* @__PURE__ */ new Map(), r = (o, a) => {
      var l = /* @__PURE__ */ Lf(a, !1, !1);
      return t.set(o, l), l;
    };
    const n = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(o, a) {
        return s(t.get(a) ?? r(a, Reflect.get(o, a)));
      },
      has(o, a) {
        return a === If ? !0 : (s(t.get(a) ?? r(a, Reflect.get(o, a))), Reflect.has(o, a));
      },
      set(o, a, l) {
        return w(t.get(a) ?? r(a, l), l), Reflect.set(o, a, l);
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
    this.#r = e.hydrate ? Xg(e.component, i) : nu(e.component, i), (!e?.props?.$$host || e.sync === !1) && Bc(), this.#t = n.$$events;
    for (const o of Object.keys(this.#r))
      o === "$set" || o === "$destroy" || o === "$on" || Mc(this, o, {
        get() {
          return this.#r[o];
        },
        set(a) {
          this.#r[o] = a;
        },
        enumerable: !0
      });
    this.#r.$set = (o) => {
      Object.assign(n, o);
    }, this.#r.$destroy = () => {
      wp(this.#r);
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
}, yb;
typeof HTMLElement == "function" && (yb = class extends HTMLElement {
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
          const o = Bf("slot");
          n !== "default" && (o.name = n), C(i, o);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = kb(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = Ml(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = wb({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = kg(() => {
        Vc(() => {
          this.$$r = !0;
          for (const n of qu(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const i = Ml(n, this.$$d[n], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Ml(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return qu(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Ml(e, t, r, n) {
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
function kb(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
function kr(e) {
  rr === null && Rc({ name: "onMount" }), nr(() => {
    const t = Mi(e);
    if (typeof t == "function") return t;
  });
}
function Ni(e) {
  rr === null && Rc({ name: "onDestroy" }), kr(() => () => Mi(e));
}
eg();
typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
var xb = /* @__PURE__ */ Symbol("hummingos-desktop-controller");
function Sb(e) {
  Tv(xb, e);
}
var Nl = "accounts";
function Ab() {
  const e = globalThis.crypto;
  return e?.randomUUID ? "acc-" + e.randomUUID() : "acc-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}
function ta(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 40);
}
function Sp(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 80) || void 0;
}
function Ib() {
  const e = /* @__PURE__ */ new Uint8Array(16);
  try {
    globalThis.crypto?.getRandomValues?.(e);
  } catch {
  }
  for (let t = 0; t < e.length; t += 1) e[t] || (e[t] = Math.floor(Math.random() * 256));
  return Array.from(e).map((t) => t.toString(16).padStart(2, "0")).join("");
}
function hd(e, t) {
  const r = t + ":" + e;
  let n = 3735928559 ^ r.length, i = 1103547991 ^ r.length;
  for (let o = 0; o < r.length; o += 1) {
    const a = r.charCodeAt(o);
    n = Math.imul(n ^ a, 2654435761), i = Math.imul(i ^ a, 1597334677);
  }
  return n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(i ^ i >>> 13, 3266489909), i = Math.imul(i ^ i >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909), (i >>> 0).toString(16).padStart(8, "0") + (n >>> 0).toString(16).padStart(8, "0");
}
function Tb(e) {
  if (!e || typeof e != "object") return null;
  const t = e, r = ta(String(t.name || ""));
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
    passwordHint: Sp(t.passwordHint)
  };
}
var Eb = class {
  storage;
  accounts = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.accounts = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(Nl);
      this.accounts = e.map(Tb).filter((t) => !!t);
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
    const t = ta(e).toLowerCase();
    return t && this.accounts.find((r) => r.name.toLowerCase() === t) || null;
  }
  hasPassword(e) {
    return !!(e?.passwordHash && e?.passwordSalt);
  }
  verifyPassword(e, t) {
    return !e?.passwordHash || !e.passwordSalt ? !1 : hd(String(t || ""), e.passwordSalt) === e.passwordHash;
  }
  async persist(e) {
    if (!this.storage?.storePut) throw new Error("Account storage is not available.");
    await this.storage.storePut(Nl, e);
    const t = this.accounts.findIndex((r) => r.id === e.id);
    return t >= 0 ? this.accounts[t] = e : this.accounts.push(e), e;
  }
  async create(e) {
    const t = ta(e);
    if (!t) throw new Error("Enter a user name first.");
    const r = this.findByName(t);
    if (r) return r;
    const n = Date.now();
    return this.persist({
      id: Ab(),
      name: t,
      createdAt: n,
      updatedAt: n
    });
  }
  async ensure(e) {
    const t = ta(e);
    if (!t) throw new Error("Enter a user name first.");
    return this.findByName(t) || this.create(t);
  }
  async rename(e, t) {
    const r = this.get(e), n = ta(t);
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
    const i = Ib();
    return this.persist({
      ...n,
      passwordSalt: i,
      passwordHash: hd(String(t || ""), i),
      passwordHint: Sp(r),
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
    this.storage?.storeDelete && await this.storage.storeDelete(Nl, e), this.accounts = this.accounts.filter((t) => t.id !== e);
  }
};
function Ob(e) {
  return new Promise((t, r) => {
    const n = new FileReader();
    n.onload = () => t(String(n.result || "")), n.onerror = () => r(n.error || /* @__PURE__ */ new Error("Could not read the picture.")), n.readAsDataURL(e);
  });
}
async function Pb(e) {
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
function zl(e, t, r) {
  return new Promise((n) => e.toBlob((i) => n(i), t, r));
}
async function Mb(e, t = {}) {
  const r = Math.max(32, Math.min(512, Math.round(t.size || 256))), n = t.maxBytes || 12582912;
  if (!e || !e.size) throw new Error("Choose a picture file first.");
  if (e.type && !/^image\//i.test(e.type)) throw new Error("Choose an image file (PNG, JPEG, WebP, GIF or SVG).");
  if (e.size > n) throw new Error(`The picture is larger than ${Math.round(n / 1048576)} MB. Choose a smaller image.`);
  const i = await Pb(e);
  try {
    if (!i.width || !i.height) throw new Error("The picture has no visible size.");
    const o = document.createElement("canvas");
    o.width = r, o.height = r;
    const a = o.getContext("2d");
    if (!a) throw new Error("This browser cannot resize pictures.");
    const l = Math.min(i.width, i.height), c = Math.max(0, Math.floor((i.width - l) / 2)), u = Math.max(0, Math.floor((i.height - l) / 2));
    a.imageSmoothingEnabled = !0, a.imageSmoothingQuality = "high", a.drawImage(i.image, c, u, l, l, 0, 0, r, r);
    let d = await zl(o, "image/webp", 0.86), f = "image/webp";
    if (d || (a.globalCompositeOperation = "destination-over", a.fillStyle = "#ffffff", a.fillRect(0, 0, r, r), d = await zl(o, "image/jpeg", 0.86), f = "image/jpeg"), !d) throw new Error("The picture could not be saved.");
    if (d.size > 524288 && (d = await zl(o, f === "image/webp" ? "image/webp" : "image/jpeg", 0.65), !d))
      throw new Error("The picture could not be saved.");
    const v = await Ob(d);
    return {
      blob: d,
      dataUrl: v,
      width: r,
      height: r,
      bytes: d.size,
      mime: d.type || f
    };
  } finally {
    i.close();
  }
}
function da(e) {
  return (String(e || "").replace(/\s+/g, " ").trim().charAt(0) || "H").toUpperCase();
}
var le = class extends Error {
  code;
  details;
  constructor(e, t, r) {
    super(t), this.name = "HmngError", this.code = e, this.details = r;
  }
};
function Nb(e) {
  return !!(e && typeof e == "object" && e.name === "HmngError");
}
function Ap(e) {
  return e instanceof Error ? e.message : String(e);
}
function uc(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, n]) => t.indexOf(+r) === -1).map(([r, n]) => n);
}
function md(e, t = "|") {
  return e.map((r) => Mp(r)).join(t);
}
function dc(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
var zb = class {
  constructor(e) {
    this._getter = e, this._value = void 0;
  }
  get value() {
    const e = this._getter;
    return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
  }
};
function ou(e) {
  return new zb(e);
}
function Cb(e) {
  return e == null;
}
function au(e) {
  const t = e.startsWith("^") ? 1 : 0, r = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, r);
}
function Db(e, t) {
  const r = e / t, n = Math.round(r), i = 4 * Number.EPSILON * Math.max(Math.abs(r), 1);
  return Math.abs(r - n) < i ? 0 : r - n;
}
function zi(e, t, r) {
  Object.defineProperty(e, t, {
    value: r,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function Ip(e) {
  const t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function Xn(e) {
  return Ip(e._zod.def) ?? e._zod.def.shape;
}
function Tp(e, t, r) {
  Object.defineProperty(e, t, {
    get() {
      const n = r();
      return zi(this, t, n), n;
    },
    enumerable: !0,
    configurable: !0
  });
}
function Ep(e, t, r) {
  t in e ? zi(e, t, r) : e[t] = r;
}
function po(e, t, r, n) {
  const i = Xn(t);
  for (const o of r) {
    const a = Object.getOwnPropertyDescriptor(i, o);
    a.enumerable && (a.get ? Tp(e, o, () => {
      const l = t._zod.def.shape[o];
      return n ? n(l, o) : l;
    }) : Ep(e, o, n ? n(a.value, o) : a.value));
  }
}
function Rb(e, t) {
  for (const r of Reflect.ownKeys(t)) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.enumerable && (n.get ? Tp(e, r, () => t[r]) : Ep(e, r, n.value));
  }
}
function Cr(...e) {
  const t = {};
  for (const r of e) {
    const n = Object.getOwnPropertyDescriptors(r);
    Object.assign(t, n);
  }
  return Object.defineProperties({}, t);
}
function Lb(e) {
  return JSON.stringify(e);
}
function Fb(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var Op = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function _s(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
var Hb = /* @__PURE__ */ ou(() => {
  if (un.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
  try {
    return new Function(""), !0;
  } catch {
    return !1;
  }
});
function Mo(e) {
  if (_s(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  const r = t.prototype;
  return !(_s(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
function Pp(e) {
  return Mo(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var jb = /* @__PURE__ */ new Set([
  "string",
  "number",
  "symbol"
]);
function No(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Ci(e, t, r) {
  const n = new e._zod.constr(t ?? e._zod.def);
  return (!t || r?.parent) && (n._zod.parent = e), n;
}
function Oe(e) {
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
function Mp(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function $b(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var Np = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, Bb = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function Wb(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const i = {};
  return po(i, e, Ys(e, t)), Ci(e, Cr(r, {
    shape: i,
    checks: []
  }));
}
function Ys(e, t) {
  const r = Xn(e), n = [];
  for (const i of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(r, i)?.enumerable) throw new Error(`Unrecognized key: "${String(i)}"`);
    t[i] && n.push(i);
  }
  return n;
}
function Ub(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
  const i = new Set(Ys(e, t)), o = {};
  return po(o, e, Reflect.ownKeys(Xn(e)).filter((a) => !i.has(a))), Ci(e, Cr(r, {
    shape: o,
    checks: []
  }));
}
function qb(e, t) {
  if (!Mo(t)) throw new Error("Invalid input to extend: expected a plain object");
  const r = e._zod.def.checks;
  if (r && r.length > 0) {
    const n = Xn(e);
    for (const i of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, i) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return Ci(e, Cr(e._zod.def, { shape: zp(e, t) }));
}
function zp(e, t) {
  const r = {};
  return po(r, e, Reflect.ownKeys(Xn(e))), Rb(r, t), r;
}
function Zb(e, t) {
  if (!Mo(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
  return Ci(e, Cr(e._zod.def, { shape: zp(e, t) }));
}
function Gb(e, t) {
  if (!t?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const r = {};
  return po(r, e, Reflect.ownKeys(Xn(e))), po(r, t, Reflect.ownKeys(Xn(t))), Ci(e, Cr(e._zod.def, {
    shape: r,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  }));
}
function vd(e, t, r, n = "partial") {
  const i = t._zod.def.checks;
  if (i && i.length > 0) throw new Error(`.${n}() cannot be used on object schemas containing refinements`);
  const o = r ? new Set(Ys(t, r)) : void 0, a = {};
  return po(a, t, Reflect.ownKeys(Xn(t)), e && ((l, c) => o && !o.has(c) ? l : new e({
    type: "optional",
    innerType: l
  }))), Ci(t, Cr(t._zod.def, {
    shape: a,
    checks: []
  }));
}
function Vb(e, t, r) {
  const n = r ? new Set(Ys(t, r)) : void 0, i = {};
  return po(i, t, Reflect.ownKeys(Xn(t)), (o, a) => n && !n.has(a) ? o : new e({
    type: "nonoptional",
    innerType: o
  })), Ci(t, Cr(t._zod.def, { shape: i }));
}
function Vn(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue !== !0) return !0;
  return !1;
}
function Kb(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue === !1) return !0;
  return !1;
}
function ko(e, t) {
  return t.map((r) => {
    var n;
    return (n = r).path ?? (n.path = []), r.path.unshift(e), r;
  });
}
function Jo(e) {
  return typeof e == "string" ? e : e?.message;
}
function gd(e) {
  const t = [];
  for (const r of e ?? []) {
    const n = r._zod.def;
    if (!/_(length|size)$|_equals$/.test(n.check)) break;
    const i = n.maximum ?? n.length ?? n.size;
    i >= 0 && t.push([i, r]);
  }
  return t;
}
function fc(e, t, r) {
  var n;
  for (let i = t; i < e.length; i++) (n = e[i]).schema ?? (n.schema = r);
}
function Si(e, t, r) {
  var n;
  const i = e.inst?._zod?.traits;
  i?.has("$ZodType") && (i.has("$ZodCheck") ? (n = e).schema ?? (n.schema = e.inst) : e.schema = e.inst);
  const o = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, a = e.message ? e.message : Jo(e.inst?._zod.def?.error?.(e)) ?? Jo(o?.(e)) ?? Jo(t?.error?.(e)) ?? Jo(r.customError?.(e)) ?? Jo(r.localeError?.(e)) ?? "Invalid input", l = {};
  for (const c of Object.keys(e))
    c === "inst" || c === "schema" || c === "continue" || c === "input" || c === "__proto__" || (l[c] = e[c]);
  return l.path ?? (l.path = []), l.message = a, t?.reportInput && (l.input = e.input), l;
}
var Jb = /[\uD800-\uDBFF]/;
function su(e) {
  const t = e.length;
  if (!Jb.test(e)) return t;
  let r = t;
  for (let n = 0; n < t - 1; n++) (e.charCodeAt(n) & 64512) === 55296 && (e.charCodeAt(n + 1) & 64512) === 56320 && (r--, n++);
  return r;
}
function lu(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Yb(e) {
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
function Ta(...e) {
  const [t, r, n] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: r,
    inst: n
  } : { ...t };
}
function Xb(e, t) {
  for (const r in t) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.get ? Object.defineProperty(e, r, {
      ...n,
      enumerable: !1
    }) : Qb(e, r, n.value);
  }
}
function Ai(e, t, r, n = !0) {
  return Object.defineProperty(e, t, {
    configurable: !0,
    writable: !0,
    enumerable: n,
    value: r
  }), r;
}
function Cp(e, t, r) {
  return Ai(e, t, r, !1);
}
// @__NO_SIDE_EFFECTS__
function Dp(e, t) {
  for (const r in e) {
    const n = e[r];
    Object.defineProperty(t, r, {
      configurable: !0,
      enumerable: !0,
      get() {
        return Ai(this, r, n(this));
      },
      set(i) {
        Ai(this, r, i);
      }
    });
  }
  return t;
}
function Qb(e, t, r) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? r : Ai(this, t, r.bind(this));
    },
    set(n) {
      Ai(this, t, n);
    }
  });
}
function ew(e, t) {
  const r = Object.getPrototypeOf(e);
  return t in r ? void 0 : r;
}
var Cl, ci = !1, tw = {
  configurable: !0,
  get() {
    ci = !0;
  }
};
function pt(e, t, r) {
  const n = Object.getPrototypeOf(e._zod);
  if (t in n && Cl !== e._zod) {
    Cl = void 0;
    return;
  }
  Cl = e._zod, Object.defineProperty(n, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, tw);
      const i = ci;
      ci = !1;
      try {
        const o = r(this);
        return ci ? delete this[t] : Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          value: o
        }), ci = ci || i, o;
      } catch (o) {
        throw delete this[t], ci = ci || i, o;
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
function rw(e, t, r, n) {
  const i = ew(e, t);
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
var nw = "~constantCatch";
function iw(e) {
  const t = () => e;
  return t[nw] = !0, t;
}
var bd, Dl = {
  value: void 0,
  enumerable: !1
}, wd = "captureStackTrace" in Error ? Error : null;
function ow(e) {
  const t = wd;
  if (t) {
    const r = t.stackTraceLimit;
    if (typeof r == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return wd = null, new e();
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
function J(e, t, r, n) {
  function i(f) {
    this.def = f, this.constr = d, this.traits = /* @__PURE__ */ new Set();
  }
  i.prototype = {};
  const o = r, a = o && /* @__PURE__ */ new WeakSet();
  function l(f, v) {
    if (f._zod) {
      if (f._zod.traits.has(e)) return;
    } else {
      Dl.value = new i(v);
      try {
        Object.defineProperty(f, "_zod", Dl);
      } finally {
        Dl.value = void 0;
      }
    }
    if (f._zod.traits.add(e), t(f, v), a) {
      const h = Object.getPrototypeOf(f), g = f._zod.constr.prototype;
      let b = h;
      for (; b && b !== g; ) b = Object.getPrototypeOf(b);
      const S = b ?? h;
      a.has(S) || (a.add(S), Xb(S, o));
    }
    const p = d.prototype;
    for (const h in p)
      Object.prototype.hasOwnProperty.call(p, h) && (h in f || (f[h] = p[h].bind(f)));
  }
  const c = n?.Parent ?? Object;
  class u extends c {
  }
  Object.defineProperty(u, "name", { value: e });
  function d(f) {
    const v = n?.Parent ? ow(u) : this;
    l(v, f);
    const p = v._zod.deferred;
    if (p) {
      for (const g of p) g();
      v._zod.deferred = void 0;
    }
    const h = globalThis.__zod_globalConfig?.postProcessor;
    return h && h(v), v;
  }
  return Object.defineProperty(d, "init", { value: l }), Object.defineProperty(d, Symbol.hasInstance, { value: (f) => n?.Parent && f instanceof n.Parent ? !0 : f?._zod?.traits?.has(e) }), Object.defineProperty(d, "name", { value: e }), d;
}
var so = class extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}, Rp = class extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
  }
};
(bd = globalThis).__zod_globalConfig ?? (bd.__zod_globalConfig = {});
var un = globalThis.__zod_globalConfig;
function zn(e) {
  return e && Object.assign(un, e), un;
}
function aw() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, dc, 2)), e.message;
}
function sw(e) {
  this._zod.message = e;
}
var lw = {
  get: aw,
  set: sw,
  enumerable: !0,
  configurable: !0
}, Rl = {
  value: void 0,
  enumerable: !1
}, _d = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), cw = (e, t) => {
  e.name = "$ZodError", Rl.value = t, Object.defineProperty(e, "issues", Rl), Rl.value = void 0, Object.defineProperty(e, "message", lw);
  const r = Object.getPrototypeOf(e);
  _d.has(r) || (_d.add(r), Object.defineProperty(r, "toString", {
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
}, uw = /* @__PURE__ */ J("$ZodError", cw);
function dw(e, t, r) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
    value: r(),
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[t] = r()), e[t];
}
function fw(e, t = (r) => r.message) {
  const r = {}, n = [];
  for (const i of e.issues) i.path.length > 0 ? dw(r, i.path[0], () => []).push(t(i)) : n.push(t(i));
  return {
    formErrors: n,
    fieldErrors: r
  };
}
function pw(e, t = (r) => r.message) {
  const r = { _errors: [] }, n = (i, o = []) => {
    for (const a of i.issues) if (a.code === "invalid_union" && a.errors.length) a.errors.map((l) => n({ issues: l }, [...o, ...a.path]));
    else if (a.code === "invalid_key") n({ issues: a.issues }, [...o, ...a.path]);
    else if (a.code === "invalid_element") n({ issues: a.issues }, [...o, ...a.path]);
    else {
      const l = [...o, ...a.path];
      if (l.length === 0) r._errors.push(t(a));
      else {
        let c = r, u = 0;
        for (; u < l.length; ) {
          const d = l[u], f = u === l.length - 1;
          if (d === "_errors") {
            f && c._errors.push(t(a)), u++;
            continue;
          }
          Object.prototype.hasOwnProperty.call(c, d) || Object.defineProperty(c, d, {
            value: { _errors: [] },
            enumerable: !0,
            writable: !0,
            configurable: !0
          });
          const v = c[d];
          f && v._errors.push(t(a)), c = v, u++;
        }
      }
    }
  };
  return n(e), r;
}
function Xs(e, t) {
  return {
    callee: t?.callee ?? e,
    Err: t?.Err
  };
}
var cu = (e) => {
  const t = (r, n, i, o) => {
    const a = i ? {
      ...i,
      async: !1
    } : { async: !1 }, l = r._zod.run({
      value: n,
      issues: []
    }, a);
    if (l instanceof Promise) throw new so();
    if (l.issues.length) {
      const c = new (o?.Err ?? e)(l.issues.map((u) => Si(u, a, zn())));
      throw Op(c, o?.callee ?? t), c;
    }
    return l.value;
  };
  return t;
}, uu = (e) => {
  const t = async (r, n, i, o) => {
    const a = i ? {
      ...i,
      async: !0
    } : { async: !0 };
    let l = r._zod.run({
      value: n,
      issues: []
    }, a);
    if (l instanceof Promise && (l = await l), l.issues.length) {
      const c = new (o?.Err ?? e)(l.issues.map((u) => Si(u, a, zn())));
      throw Op(c, o?.callee ?? t), c;
    }
    return l.value;
  };
  return t;
}, du = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    async: !1
  } : { async: !1 }, o = t._zod.run({
    value: r,
    issues: []
  }, i);
  if (o instanceof Promise) throw new so();
  return o.issues.length ? Lp(e, o.issues, i) : {
    success: !0,
    data: o.value
  };
};
function Lp(e, t, r) {
  let n;
  return {
    success: !1,
    get error() {
      return n || (n = new e(t.map((i) => Si(i, r, zn()))), t = void 0, r = void 0), n;
    },
    set error(i) {
      n = i, t = void 0, r = void 0;
    }
  };
}
var fu = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    async: !0
  } : { async: !0 };
  let o = t._zod.run({
    value: r,
    issues: []
  }, i);
  return o instanceof Promise && (o = await o), o.issues.length ? Lp(e, o.issues, i) : {
    success: !0,
    data: o.value
  };
}, hw = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), mw = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), vw = ((e, t, r) => {
  const n = e._zod.bag.validator;
  if (n !== void 0) {
    if (n(t) !== hw) return !0;
    if (n.definite === !0 && r === void 0) return !1;
  }
  return gw(e, t, r);
});
function gw(e, t, r) {
  const n = r ? {
    ...r,
    async: !1,
    abortEarly: !0
  } : {
    async: !1,
    abortEarly: !0
  }, i = e._zod.bag.fallbackRun;
  let o;
  if (i ? (n[mw] = !0, o = i({
    value: t,
    issues: []
  }, n)) : o = e._zod.run({
    value: t,
    issues: []
  }, n), o instanceof Promise) throw new so();
  return o.issues.length === 0;
}
var bw = async (e, t, r) => {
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
}, ww = (e) => {
  const t = cu(e), r = (n, i, o, a) => {
    const l = o ? {
      ...o,
      direction: "backward"
    } : { direction: "backward" };
    return t(n, i, l, Xs(r, a));
  };
  return r;
}, _w = (e) => {
  const t = cu(e), r = (n, i, o, a) => t(n, i, o, Xs(r, a));
  return r;
}, yw = (e) => {
  const t = uu(e), r = async (n, i, o, a) => {
    const l = o ? {
      ...o,
      direction: "backward"
    } : { direction: "backward" };
    return await t(n, i, l, Xs(r, a));
  };
  return r;
}, kw = (e) => {
  const t = uu(e), r = async (n, i, o, a) => await t(n, i, o, Xs(r, a));
  return r;
}, xw = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return du(e)(t, r, i);
}, Sw = (e) => (t, r, n) => du(e)(t, r, n), Aw = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return fu(e)(t, r, i);
}, Iw = (e) => async (t, r, n) => fu(e)(t, r, n), Tw = /^[cC][0-9a-z]{6,}$/, Ew = /^[0-9a-z]+$/, Ow = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, Pw = /^[0-9a-vA-V]{20}$/, Mw = /^[A-Za-z0-9]{27}$/, Nw = /^[a-zA-Z0-9_-]{21}$/;
function zw(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var Cw = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Dw = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, yd = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Rw = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Lw = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function Fw() {
  return new RegExp(Lw, "u");
}
var Hw = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, jw = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, $w = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Bw = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Ww = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Uw = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, qw = /^https?$/, Zw = /^\+[1-9]\d{6,14}$/, Fp = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function Gw(e) {
  return new RegExp(`^${e}$`);
}
var Vw = /* @__PURE__ */ Gw(Fp);
function pc(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Kw(e) {
  return new RegExp(`^${pc(e)}$`);
}
function Jw(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${pc({
    precision: e.precision,
    seconds: !0
  })}(?:${t.join("|")})`, n = e.local ? `${r}|${pc({ precision: e.precision })}` : r;
  return new RegExp(`^${Fp}T(?:${n})$`);
}
var Yw = /^[\s\S]{0,}$/, Xw = /^-?\d+$/, pu = /^-?\d+(?:\.\d+)?$/, Qw = /^(?:true|false)$/i, e_ = /^[^A-Z]*$/, t_ = /^[^a-z]*$/, Pr = /* @__PURE__ */ J("$ZodCheck", (e, t) => {
  var r;
  e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
}), hu = (e) => {
  const t = e.value;
  return !Cb(t) && t.length !== void 0;
}, ys = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, Hp = /* @__PURE__ */ J("$ZodCheckLessThan", (e, t) => {
  Pr.init(e, t);
  const r = ys[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value <= t.value : n.value < t.value) || n.issues.push({
      origin: ys[typeof n.value] ?? r,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), jp = /* @__PURE__ */ J("$ZodCheckGreaterThan", (e, t) => {
  Pr.init(e, t);
  const r = ys[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value >= t.value : n.value > t.value) || n.issues.push({
      origin: ys[typeof n.value] ?? r,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), r_ = /* @__PURE__ */ J("$ZodCheckMultipleOf", (e, t) => {
  Pr.init(e, t), e._zod.check = (r) => {
    if (typeof r.value != typeof t.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof r.value == "bigint" ? t.value !== BigInt(0) && r.value % t.value === BigInt(0) : Db(r.value, t.value) === 0) || r.issues.push({
      origin: typeof r.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), n_ = /* @__PURE__ */ J("$ZodCheckNumberFormat", (e, t) => {
  Pr.init(e, t), t.format = t.format || "float64";
  const r = t.format?.includes("int"), n = r ? "int" : "number", [i, o] = Np[t.format];
  e._zod.check = (a) => {
    const l = a.value;
    if (r) {
      if (!Number.isInteger(l)) {
        a.issues.push({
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
        l > 0 ? a.issues.push({
          input: l,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: n,
          inclusive: !0,
          continue: !t.abort
        }) : a.issues.push({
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
    l < i && a.issues.push({
      origin: "number",
      input: l,
      code: "too_small",
      minimum: i,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    }), l > o && a.issues.push({
      origin: "number",
      input: l,
      code: "too_big",
      maximum: o,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    });
  };
}), i_ = /* @__PURE__ */ J("$ZodCheckMaxLength", (e, t) => {
  var r;
  Pr.init(e, t), (r = e._zod.def).when ?? (r.when = hu), e._zod.check = (n) => {
    const i = n.value, o = i.length;
    if ((typeof i == "string" && o > t.maximum ? su(i) : o) <= t.maximum) return;
    const a = lu(i);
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
}), o_ = /* @__PURE__ */ J("$ZodCheckMinLength", (e, t) => {
  var r;
  Pr.init(e, t), (r = e._zod.def).when ?? (r.when = hu), e._zod.check = (n) => {
    const i = n.value, o = i.length;
    if ((typeof i == "string" && o >= t.minimum && o < t.minimum * 2 ? su(i) : o) >= t.minimum) return;
    const a = lu(i);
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
}), a_ = /* @__PURE__ */ J("$ZodCheckLengthEquals", (e, t) => {
  var r;
  Pr.init(e, t), (r = e._zod.def).when ?? (r.when = hu), e._zod.check = (n) => {
    const i = n.value, o = i.length, a = typeof i == "string" && o >= t.length && o <= t.length * 2 ? su(i) : o;
    if (a === t.length) return;
    const l = lu(i), c = a > t.length;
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
}), Qs = /* @__PURE__ */ J("$ZodCheckStringFormat", (e, t) => {
  var r, n;
  Pr.init(e, t), t.pattern ? (r = e._zod).check ?? (r.check = (i) => {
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
}), s_ = /* @__PURE__ */ J("$ZodCheckRegex", (e, t) => {
  Qs.init(e, t), e._zod.check = (r) => {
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
}), l_ = /* @__PURE__ */ J("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = e_), Qs.init(e, t);
}), c_ = /* @__PURE__ */ J("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = t_), Qs.init(e, t);
}), u_ = /* @__PURE__ */ J("$ZodCheckIncludes", (e, t) => {
  Pr.init(e, t);
  const r = No(t.includes);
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
}), d_ = /* @__PURE__ */ J("$ZodCheckStartsWith", (e, t) => {
  Pr.init(e, t);
  const r = new RegExp(`^${No(t.prefix)}.*`);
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
}), f_ = /* @__PURE__ */ J("$ZodCheckEndsWith", (e, t) => {
  Pr.init(e, t);
  const r = new RegExp(`.*${No(t.suffix)}$`);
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
}), p_ = /* @__PURE__ */ J("$ZodCheckOverwrite", (e, t) => {
  Pr.init(e, t), e._zod.check = (r) => {
    r.value = t.tx(r.value);
  };
}), h_ = class {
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
}, m_ = {
  major: 4,
  minor: 6,
  patch: 7
}, Rt = /* @__PURE__ */ J("$ZodType", (e, t) => {
  var r;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = m_;
  const n = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...n ?? []] : n?.length ? [...n] : [];
  for (const o of i) for (const a of o._zod.onattach) a(e);
  if (i.length === 0)
    (r = e._zod).deferred ?? (r.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const o = (l, c, u) => {
      if (l.memo) return l;
      let d = Vn(l), f;
      for (const v of c) {
        if (v._zod.def.when) {
          if (Kb(l) || !v._zod.def.when(l)) continue;
        } else if (d) continue;
        const p = l.issues.length, h = v._zod.check(l);
        if (h instanceof Promise && u?.async === !1) throw new so();
        if (f || h instanceof Promise) f = (f ?? Promise.resolve()).then(async () => {
          await h, l.issues.length !== p && (fc(l.issues, p, e), d || (d = Vn(l, p)));
        });
        else {
          if (l.issues.length === p) continue;
          fc(l.issues, p, e), d || (d = Vn(l, p));
        }
      }
      return f ? f.then(() => l) : l;
    }, a = (l, c, u) => {
      if (Vn(l))
        return l.aborted = !0, l;
      const d = o(c, i, u);
      if (d instanceof Promise) {
        if (u.async === !1) throw new so();
        return d.then((f) => e._zod.parse(f, u));
      }
      return e._zod.parse(d, u);
    };
    e._zod.run = (l, c) => {
      if (c.skipChecks) return e._zod.parse(l, c);
      if (c.direction === "backward") {
        const d = e._zod.parse({
          value: l.value,
          issues: []
        }, {
          ...c,
          skipChecks: !0
        });
        return d instanceof Promise ? d.then((f) => a(f, l, c)) : a(d, l, c);
      }
      const u = e._zod.parse(l, c);
      if (u instanceof Promise) {
        if (c.async === !1) throw new so();
        return u.then((d) => o(d, i, c));
      }
      return o(u, i, c);
    };
  }
}, {
  get "~standard"() {
    return Cp(this, "~standard", Bp(this));
  },
  set "~standard"(e) {
    Ai(this, "~standard", e);
  }
}), $p = (e, t) => e.issues.length ? { issues: e.issues.map((r) => Si(r, t, zn())) } : { value: e.value };
async function v_(e, t) {
  const r = { async: !0 };
  return $p(await e._zod.run({
    value: t,
    issues: []
  }, r), r);
}
function Bp(e) {
  return {
    validate: (t) => {
      const r = { async: !1 };
      try {
        const n = e._zod.run({
          value: t,
          issues: []
        }, r);
        if (!(n instanceof Promise)) return $p(n, r);
      } catch {
      }
      return v_(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
var mu = /* @__PURE__ */ J("$ZodString", (e, t) => {
  Rt.init(e, t), e._zod.pattern = t.pattern ?? Yw, e._zod.parse = (r, n) => {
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
}), Mt = /* @__PURE__ */ J("$ZodStringFormat", (e, t) => {
  Qs.init(e, t), mu.init(e, t);
}), g_ = /* @__PURE__ */ J("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = Dw), Mt.init(e, t);
}), b_ = /* @__PURE__ */ J("$ZodUUID", (e, t) => {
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
    t.pattern ?? (t.pattern = yd(r));
  } else t.pattern ?? (t.pattern = yd());
  Mt.init(e, t);
}), w_ = /* @__PURE__ */ J("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = Rw), Mt.init(e, t);
});
function Wp(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function __(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? Wp(e) || 2 : y_(e, t);
}
function y_(e, t) {
  if (!t.normalize && t.protocol?.source === qw.source && !/^https?:\/\//i.test(e)) return 1;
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
var k_ = /[\t\n\r]/g;
function kd(e) {
  return e.replace(k_, "");
}
function x_(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function S_(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var A_ = /* @__PURE__ */ J("$ZodURL", (e, t) => {
  Mt.init(e, t), e._zod.check = (r) => {
    try {
      const n = r.value.trim(), i = __(n, t);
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
        r.value = kd(n);
        return;
      }
      t.hostname && !x_(i, t.hostname) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !S_(i, t.protocol) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), r.value = t.normalize ? i.href : kd(n);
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
}), I_ = /* @__PURE__ */ J("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = Fw()), Mt.init(e, t);
}), T_ = /* @__PURE__ */ J("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? Nw : zw(t.length)), Mt.init(e, t);
}), E_ = /* @__PURE__ */ J("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = Tw), Mt.init(e, t);
}), O_ = /* @__PURE__ */ J("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = Ew), Mt.init(e, t);
}), P_ = /* @__PURE__ */ J("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = Ow), Mt.init(e, t);
}), M_ = /* @__PURE__ */ J("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = Pw), Mt.init(e, t);
}), N_ = /* @__PURE__ */ J("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = Mw), Mt.init(e, t);
}), z_ = /* @__PURE__ */ J("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Jw(t)), Mt.init(e, t);
}), C_ = /* @__PURE__ */ J("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Vw), Mt.init(e, t);
}), D_ = /* @__PURE__ */ J("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = Kw(t)), Mt.init(e, t);
}), R_ = /* @__PURE__ */ J("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = Cw), Mt.init(e, t);
}), L_ = /* @__PURE__ */ J("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Hw), Mt.init(e, t);
}), F_ = /^[0-9a-fA-F:.]+$/;
function Up(e) {
  return F_.test(e) ? Wp(`http://[${e}]`) : !1;
}
var H_ = /* @__PURE__ */ J("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = jw), Mt.init(e, t), e._zod.check = (r) => {
    Up(r.value) || r.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), j_ = /* @__PURE__ */ J("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = $w), Mt.init(e, t);
});
function $_(e) {
  const t = e.split("/");
  if (t.length !== 2) return !1;
  const [r, n] = t;
  if (!n) return !1;
  const i = Number(n);
  return `${i}` !== n || i < 0 || i > 128 ? !1 : Up(r);
}
var B_ = /* @__PURE__ */ J("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = Bw), Mt.init(e, t), e._zod.check = (r) => {
    $_(r.value) || r.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function qp(e) {
  if (e === "") return !0;
  if (/\s/.test(e) || e.length % 4 !== 0) return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
var Zp = /^[0-9a-zA-Z+/]*={0,2}$/, W_ = /* @__PURE__ */ J("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = Zp), Mt.init(e, t), e._zod.check = (r) => {
    qp(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), vu = /^[A-Za-z0-9_-]*$/;
function U_(e) {
  if (!vu.test(e)) return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/");
  return qp(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var q_ = /* @__PURE__ */ J("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = vu), Mt.init(e, t), e._zod.check = (r) => {
    U_(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Z_ = /* @__PURE__ */ J("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = Zw), Mt.init(e, t);
});
function G_(e, t = null) {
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
var V_ = /* @__PURE__ */ J("$ZodJWT", (e, t) => {
  Mt.init(e, t), e._zod.check = (r) => {
    G_(r.value, t.alg) || r.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Gp = /* @__PURE__ */ J("$ZodNumber", (e, t) => {
  Rt.init(e, t), e._zod.pattern = pu, e._zod.parse = (r, n) => {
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
}), K_ = /* @__PURE__ */ J("$ZodNumberFormat", (e, t) => {
  n_.init(e, t), Gp.init(e, t);
}), J_ = /* @__PURE__ */ J("$ZodBoolean", (e, t) => {
  Rt.init(e, t), e._zod.pattern = Qw, e._zod.parse = (r, n) => {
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
}), Y_ = /* @__PURE__ */ J("$ZodUnknown", (e, t) => {
  Rt.init(e, t), e._zod.parse = (r) => r;
}), X_ = /* @__PURE__ */ J("$ZodNever", (e, t) => {
  Rt.init(e, t), e._zod.parse = (r, n) => (r.issues.push({
    expected: "never",
    code: "invalid_type",
    input: r.value,
    inst: e
  }), r);
});
function Q_(e, t) {
  const r = gd(e._zod.def.checks);
  if (!r.length) return;
  const n = Math.min(...r.map((o) => o[0])), i = e._zod.parse;
  e._zod.parse = (o, a) => {
    const l = t(o.value);
    if (l > n && !a?.skipChecks && a?.direction !== "backward") {
      for (const [c, u] of gd(e._zod.def.checks)) if (l > c && u._zod.def.when(o)) {
        const d = o.issues.length;
        return u._zod.check(o), o.issues[d].continue = !1, fc(o.issues, d, e), o;
      }
    }
    return i(o, a);
  };
}
var ey = (e) => Array.isArray(e) ? e.length : -1;
function xd(e, t, r) {
  e.issues.length && t.issues.push(...ko(r, e.issues)), t.value[r] = e.value;
}
var ty = /* @__PURE__ */ J("$ZodArray", (e, t) => {
  Rt.init(e, t);
  const r = un.memoizer;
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
    const a = [], l = i?.abortEarly;
    for (let c = 0; c < o.length; c++) {
      const u = o[c], d = t.element._zod.run({
        value: u,
        issues: []
      }, i);
      if (d instanceof Promise) a.push(d.then((f) => xd(f, n, c)));
      else if (xd(d, n, c), l && d.issues.length !== 0 && Vn(d)) break;
    }
    return a.length ? Promise.all(a).then(() => n) : n;
  }, Q_(e, ey);
});
function ks(e, t, r, n, i, o) {
  const a = r in n, l = o === "optional";
  if (!(!a && l && i === "optional")) {
    if (e.issues.length) {
      if (i !== void 0 && l && !a) return;
      t.issues.push(...ko(r, e.issues));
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
    e.value === void 0 ? (a || i === "defaulted" && !l) && (t.value[r] = void 0) : t.value[r] = e.value;
  }
}
var ry = [];
function Vp(e) {
  const t = Object.keys(e.shape), r = Object.getOwnPropertySymbols(e.shape), n = r.length ? r : ry, i = n.length ? [...t, ...n] : t;
  for (const a of i) if (!e.shape?.[a]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(a)}": expected a Zod schema`);
  const o = $b(e.shape);
  return {
    ...e,
    allKeys: i,
    symbolKeys: n,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(o)
  };
}
function Kp(e, t, r, n, i, o, a) {
  const l = [], c = i.keySet, u = i.catchall._zod, d = u.def.type, f = u.optin, v = u.optout;
  let p = 0;
  for (const h in t) {
    if (a && r.issues.length !== p) {
      if (Vn(r, p)) break;
      p = r.issues.length;
    }
    if (c.has(h)) continue;
    if (h === "__proto__") {
      d === "never" && l.push(h);
      continue;
    }
    if (d === "never") {
      l.push(h);
      continue;
    }
    const g = u.run({
      value: t[h],
      issues: []
    }, n);
    g instanceof Promise ? e.push(g.then((b) => ks(b, r, h, t, f, v))) : ks(g, r, h, t, f, v);
  }
  return l.length && r.issues.push({
    code: "unrecognized_keys",
    keys: l,
    input: t,
    inst: o,
    continue: !0
  }), e.length ? Promise.all(e).then(() => r) : r;
}
var ny = /* @__PURE__ */ J("$ZodObject", (e, t) => {
  Rt.init(e, t);
  const r = Object.getOwnPropertyDescriptor(t, "shape"), n = r?.get ? r.get.raw : t.shape ?? {};
  if (n) {
    const u = () => {
      const d = { ...n };
      return Object.defineProperty(t, "shape", { value: d }), u.raw = d, d;
    };
    u.raw = n, Object.defineProperty(t, "shape", { get: u });
  }
  const i = ou(() => Vp(t));
  pt(e, "propValues", (u) => {
    const d = u.def.shape, f = {};
    for (const v in d) {
      const p = d[v]._zod;
      if (p.values) {
        Object.prototype.hasOwnProperty.call(f, v) || zi(f, v, /* @__PURE__ */ new Set());
        for (const h of p.values) f[v].add(h);
        p.optin !== void 0 && f[v].add(void 0);
      }
    }
    return f;
  });
  const o = _s, a = t.catchall;
  let l;
  const c = un.memoizer;
  c?.attach(e), e._zod.parse = (u, d) => {
    l ?? (l = i.value);
    const f = u.value;
    if (!o(f))
      return u.issues.push({
        expected: "object",
        code: "invalid_type",
        input: f,
        inst: e
      }), u;
    u.value = c ? c.alloc(e, u, {}, d) : {};
    const v = [], p = l.shape, h = d?.abortEarly;
    let g = u.issues.length;
    for (const b of l.allKeys) {
      if (h && u.issues.length !== g) {
        if (Vn(u, g)) break;
        g = u.issues.length;
      }
      if (b === "__proto__") continue;
      const S = p[b], I = S._zod.optin, k = S._zod.optout, y = S._zod.run({
        value: f[b],
        issues: []
      }, d);
      y instanceof Promise ? v.push(y.then((_) => ks(_, u, b, f, I, k))) : ks(y, u, b, f, I, k);
    }
    return a ? Kp(v, f, u, d, i.value, e, h === !0) : v.length ? Promise.all(v).then(() => u) : u;
  };
}), iy = /* @__PURE__ */ J("$ZodObjectJIT", (e, t) => {
  ny.init(e, t);
  const r = e._zod.parse, n = ou(() => Vp(t)), i = un.memoizer, o = (p) => {
    const h = n.value, g = h.symbolKeys, b = new h_(["payload", "ctx"], {
      shape: p,
      inst: e,
      memo: i,
      syms: g
    }), S = (_) => `shape[${_}]._zod.run({ value: input[${_}], issues: [] }, ctx)`, I = (_, E) => `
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
    b.write("const input = payload.value;");
    const k = /* @__PURE__ */ Object.create(null);
    let y = 0;
    for (const _ of h.allKeys) k[_] = `key_${y++}`;
    b.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const _ of h.allKeys) {
      if (_ === "__proto__") continue;
      const E = k[_], T = typeof _ == "symbol" ? `syms[${g.indexOf(_)}]` : Lb(_), N = `${T} in input`, D = p[_], W = D?._zod?.optin, Z = W !== void 0, ue = D?._zod?.optout === "optional";
      if (b.write(`const ${E} = ${S(T)};`), Z && ue) {
        const ie = W === "optional" ? `${E}_present` : `${E}.value !== undefined || ${E}_present`;
        b.write(`
        const ${E}_present = ${N};
        if (!${E}.issues.length || ${E}_present) {
          if (${E}.issues.length) {${I(E, T)}
          }

          if (${ie}) {
            newResult[${T}] = ${E}.value;
          }
        }

      `);
      } else Z ? (b.write(`
        if (${E}.issues.length) {${I(E, T)}
        }
      `), W === "defaulted" ? b.write(`newResult[${T}] = ${E}.value;`) : b.write(`
        if (${E}.value !== undefined || ${N}) {
          newResult[${T}] = ${E}.value;
        }
      `)) : b.write(`
        const ${E}_present = ${N};
        if (${E}.issues.length) {${I(E, T)}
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
    return b.write("payload.value = newResult;"), b.write("return payload;"), b.compile();
  };
  let a;
  const l = _s, c = !un.jitless, d = c && Hb.value, f = t.catchall;
  let v;
  e._zod.parse = (p, h) => {
    v ?? (v = n.value);
    const g = p.value;
    return l(g) ? c && d && h?.async === !1 && h.jitless !== !0 ? (a || (a = o(t.shape)), p = a(p, h), f ? Kp([], g, p, h, v, e, h?.abortEarly === !0) : p) : r(p, h) : (p.issues.push({
      expected: "object",
      code: "invalid_type",
      input: g,
      inst: e
    }), p);
  };
});
function Sd(e, t, r, n) {
  for (const o of e) if (o.issues.length === 0)
    return t.value = o.value, t;
  const i = e.filter((o) => !Vn(o));
  return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: r,
    errors: e.map((o) => o.issues.map((a) => Si(a, n, zn())))
  }), t);
}
var oy = /* @__PURE__ */ J("$ZodUnion", (e, t) => {
  Rt.init(e, t), pt(e, "optin", (n) => n.def.options.some((i) => i._zod.optin === "defaulted") ? "defaulted" : n.def.options.some((i) => i._zod.optin !== void 0) ? "optional" : void 0), pt(e, "optout", (n) => n.def.options.some((i) => i._zod.optout === "optional") ? "optional" : void 0), pt(e, "values", (n) => {
    if (n.def.options.every((i) => i._zod.values)) return new Set(n.def.options.flatMap((i) => Array.from(i._zod.values)));
  }), pt(e, "pattern", (n) => {
    if (n.def.options.every((i) => i._zod.pattern)) {
      const i = n.def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${i.map((o) => au(o.source)).join("|")})$`);
    }
  });
  const r = t.options.length === 1 ? t.options[0]._zod.run : null;
  e._zod.parse = (n, i) => {
    if (r) return r(n, i);
    let o = !1;
    const a = [];
    for (const l of t.options) {
      const c = l._zod.run({
        value: n.value,
        issues: []
      }, i);
      if (c instanceof Promise)
        a.push(c), o = !0;
      else {
        if (c.issues.length === 0) return c;
        a.push(c);
      }
    }
    return o ? Promise.all(a).then((l) => Sd(l, n, e, i)) : Sd(a, n, e, i);
  };
}), ay = /* @__PURE__ */ J("$ZodIntersection", (e, t) => {
  Rt.init(e, t), e._zod.parse = (r, n) => {
    const i = r.value, o = t.left._zod.run({
      value: i,
      issues: []
    }, n), a = t.right._zod.run({
      value: i,
      issues: []
    }, n);
    return o instanceof Promise || a instanceof Promise ? Promise.all([o, a]).then(([l, c]) => Ad(r, l, c)) : Ad(r, o, a);
  };
});
function hc(e, t) {
  if (e === t) return {
    valid: !0,
    data: e
  };
  if (e instanceof Date && t instanceof Date && +e == +t) return {
    valid: !0,
    data: e
  };
  if (Mo(e) && Mo(t)) {
    const r = Object.keys(t), n = Object.keys(e).filter((o) => r.indexOf(o) !== -1), i = {
      ...e,
      ...t
    };
    Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
    for (const o of n) {
      if (o === "__proto__") continue;
      const a = hc(e[o], t[o]);
      if (!a.valid) return {
        valid: !1,
        mergeErrorPath: [o, ...a.mergeErrorPath]
      };
      i[o] = a.data;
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
      const i = hc(e[n], t[n]);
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
function Ad(e, t, r) {
  const n = /* @__PURE__ */ new Map();
  let i;
  const o = /* @__PURE__ */ new Map(), a = (u, d) => {
    let f;
    if (u.code === "unrecognized_keys" && !u.path?.length)
      i ?? (i = u), f = u.keys;
    else if (u.code === "invalid_key" && u.origin === "record" && u.path?.length === 1) {
      const v = String(u.path[0]);
      o.has(v) || o.set(v, u), f = [v];
    } else return !1;
    for (const v of f)
      n.has(v) || n.set(v, {}), n.get(v)[d] = !0;
    return !0;
  };
  for (const u of t.issues) a(u, "l") || e.issues.push(u);
  for (const u of r.issues) a(u, "r") || e.issues.push(u);
  const l = [...n].filter(([, u]) => u.l && u.r).map(([u]) => u);
  if (l.length) {
    const u = i ? l.filter((d) => i.keys.includes(d)) : [];
    u.length && e.issues.push({
      ...i,
      keys: u
    });
    for (const d of l) !u.includes(d) && o.has(d) && e.issues.push(o.get(d));
  }
  const c = hc(t.value, r.value);
  if (!c.valid) {
    if (Vn(e)) return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
  }
  return e.value = c.data, e;
}
var sy = /* @__PURE__ */ J("$ZodRecord", (e, t) => {
  Rt.init(e, t);
  const r = un.memoizer;
  r?.attach(e), e._zod.parse = (n, i) => {
    const o = n.value;
    if (!Mo(o))
      return n.issues.push({
        expected: "record",
        code: "invalid_type",
        input: o,
        inst: e
      }), n;
    const a = [], l = t.keyType._zod.values;
    if (l && !t.partial) {
      n.value = r ? r.alloc(e, n, {}, i) : {};
      const c = /* @__PURE__ */ new Set();
      for (const d of l) if (typeof d == "string" || typeof d == "number" || typeof d == "symbol") {
        if (c.add(typeof d == "number" ? d.toString() : d), d === "__proto__") continue;
        const f = t.keyType._zod.run({
          value: d,
          issues: []
        }, i);
        if (f instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
        if (f.issues.length) {
          n.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: f.issues.map((h) => Si(h, i, zn())),
            input: d,
            path: [d],
            inst: e
          });
          continue;
        }
        const v = f.value;
        if (v === "__proto__") continue;
        const p = t.valueType._zod.run({
          value: o[d],
          issues: []
        }, i);
        p instanceof Promise ? a.push(p.then((h) => {
          h.issues.length && n.issues.push(...ko(d, h.issues)), n.value[v] = h.value;
        })) : (p.issues.length && n.issues.push(...ko(d, p.issues)), n.value[v] = p.value);
      }
      let u;
      for (const d in o) if (!c.has(d))
        if (t.mode === "loose") {
          if (d === "__proto__") continue;
          n.value[d] = o[d];
        } else
          u = u ?? [], u.push(d);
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
        let d = t.keyType._zod.run({
          value: u,
          issues: []
        }, i);
        if (d instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
        if (typeof u == "string" && pu.test(u) && d.issues.length) {
          const p = t.keyType._zod.run({
            value: Number(u),
            issues: []
          }, i);
          if (p instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
          p.issues.length === 0 && (d = p);
        }
        if (d.issues.length) {
          t.mode === "loose" ? n.value[u] = o[u] : l ? (c = c ?? [], c.push(u)) : n.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: d.issues.map((p) => Si(p, i, zn())),
            input: u,
            path: [u],
            inst: e
          });
          continue;
        }
        const f = d.value;
        if (f === "__proto__") continue;
        const v = t.valueType._zod.run({
          value: o[u],
          issues: []
        }, i);
        v instanceof Promise ? a.push(v.then((p) => {
          p.issues.length && n.issues.push(...ko(u, p.issues)), n.value[f] = p.value;
        })) : (v.issues.length && n.issues.push(...ko(u, v.issues)), n.value[f] = v.value);
      }
      c && c.length > 0 && n.issues.push({
        code: "unrecognized_keys",
        input: o,
        inst: e,
        keys: c,
        continue: !0
      });
    }
    return a.length ? Promise.all(a).then(() => n) : n;
  };
}), ly = /* @__PURE__ */ J("$ZodEnum", (e, t) => {
  Rt.init(e, t);
  const r = uc(t.entries), n = new Set(r);
  e._zod.values = n, pt(e, "pattern", (i) => {
    const o = uc(i.def.entries).filter((a) => jb.has(typeof a));
    return new RegExp(o.length ? `^(${o.map((a) => No(a.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (i, o) => {
    const a = i.value;
    return n.has(a) || i.issues.push({
      code: "invalid_value",
      values: r,
      input: a,
      inst: e
    }), i;
  };
}), cy = /* @__PURE__ */ J("$ZodLiteral", (e, t) => {
  Rt.init(e, t);
  const r = new Set(t.values);
  e._zod.values = r, pt(e, "pattern", (n) => {
    const i = n.def.values;
    return new RegExp(i.length ? `^(${i.map((o) => typeof o == "string" ? No(o) : o ? No(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (n, i) => {
    const o = n.value;
    return r.has(o) || n.issues.push({
      code: "invalid_value",
      values: t.values,
      input: o,
      inst: e
    }), n;
  };
}), uy = /* @__PURE__ */ J("$ZodTransform", (e, t) => {
  Rt.init(e, t), e._zod.optin = "optional", un.memoizer?.guard(e), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new Rp(e.constructor.name);
    const i = t.transform(r.value, r);
    if (n.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((o) => (r.value = o, r));
    if (i instanceof Promise) throw new so();
    return r.value = i, r;
  };
});
function Id(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
var Jp = /* @__PURE__ */ J("$ZodOptional", (e, t) => {
  Rt.init(e, t), pt(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", pt(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? /* @__PURE__ */ new Set([...n, void 0]) : void 0;
  }), pt(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${au(n.source)})?$`) : void 0;
  }), e._zod.parse = (r, n) => {
    if (r.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted") return r;
      const i = t.innerType._zod.run({
        value: r.value,
        issues: []
      }, n);
      return i instanceof Promise ? i.then((o) => Id(r, o)) : Id(r, i);
    }
    return t.innerType._zod.run(r, n);
  };
}), dy = /* @__PURE__ */ J("$ZodExactOptional", (e, t) => {
  Jp.init(e, t), pt(e, "values", (r) => r.def.innerType._zod.values), pt(e, "pattern", (r) => r.def.innerType._zod.pattern), e._zod.parse = (r, n) => t.innerType._zod.run(r, n);
}), fy = /* @__PURE__ */ J("$ZodNullable", (e, t) => {
  Rt.init(e, t), pt(e, "optin", (r) => r.def.innerType._zod.optin), pt(e, "optout", (r) => r.def.innerType._zod.optout), pt(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${au(n.source)}|null)$`) : void 0;
  }), pt(e, "values", (r) => r.def.innerType._zod.values ? /* @__PURE__ */ new Set([...r.def.innerType._zod.values, null]) : void 0), e._zod.parse = (r, n) => r.value === null ? r : t.innerType._zod.run(r, n);
}), py = /* @__PURE__ */ J("$ZodDefault", (e, t) => {
  Rt.init(e, t), e._zod.optin = "defaulted", pt(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    if (r.value === void 0)
      return r.value = t.defaultValue, r;
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((o) => Td(o, t)) : Td(i, t);
  };
});
function Td(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
var hy = /* @__PURE__ */ J("$ZodPrefault", (e, t) => {
  Rt.init(e, t), e._zod.optin = "defaulted", pt(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => (n.direction === "backward" || r.value === void 0 && (r.value = t.defaultValue), t.innerType._zod.run(r, n));
}), my = /* @__PURE__ */ J("$ZodNonOptional", (e, t) => {
  Rt.init(e, t), pt(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? new Set([...n].filter((i) => i !== void 0)) : void 0;
  }), e._zod.parse = (r, n) => {
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((o) => Ed(o, e)) : Ed(i, e);
  };
});
function Ed(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function Od(e, t, r, n) {
  return t.issues.length ? (e.value = r.catchValue({
    ...t,
    value: e.value,
    error: { issues: t.issues.map((i) => Si(i, n, zn())) },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var vy = /* @__PURE__ */ J("$ZodCatch", (e, t) => {
  Rt.init(e, t), pt(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), pt(e, "optout", (r) => r.def.innerType._zod.optout), pt(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run({
      value: r.value,
      issues: []
    }, n);
    return i instanceof Promise ? i.then((o) => Od(r, o, t, n)) : Od(r, i, t, n);
  };
}), gy = /* @__PURE__ */ J("$ZodPipe", (e, t) => {
  Rt.init(e, t), pt(e, "values", (r) => r.def.in._zod.values), pt(e, "optin", (r) => r.def.in._zod.optin), pt(e, "optout", (r) => r.def.out._zod.optout), pt(e, "propValues", (r) => r.def.in._zod.propValues), e._zod.parse = (r, n) => {
    if (n.direction === "backward") {
      const o = t.out._zod.run(r, n);
      return o instanceof Promise ? o.then((a) => qa(a, t.in, n)) : qa(o, t.in, n);
    }
    const i = t.in._zod.run(r, n);
    return i instanceof Promise ? i.then((o) => qa(o, t.out, n)) : qa(i, t.out, n);
  };
});
function qa(e, t, r) {
  return e.issues.some((n) => n.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
    value: e.value,
    issues: e.issues
  }, r);
}
var by = /* @__PURE__ */ J("$ZodReadonly", (e, t) => {
  Rt.init(e, t), pt(e, "propValues", (r) => r.def.innerType._zod.propValues), pt(e, "values", (r) => r.def.innerType._zod.values), pt(e, "optin", (r) => r.def.innerType?._zod?.optin), pt(e, "optout", (r) => r.def.innerType?._zod?.optout), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then(Pd) : Pd(i);
  };
});
function Pd(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
var wy = /* @__PURE__ */ J("$ZodCustom", (e, t) => {
  Pr.init(e, t), Rt.init(e, t), e._zod.parse = (r, n) => r, e._zod.check = (r) => {
    const n = r.value, i = t.fn(n);
    if (i instanceof Promise) return i.then((o) => Md(o, r, n, e));
    Md(i, r, n, e);
  };
});
function Md(e, t, r, n) {
  if (!e) {
    const i = {
      code: "custom",
      input: r,
      inst: n,
      path: [...n._zod.def.path ?? []],
      continue: !n._zod.def.abort
    };
    n._zod.def.params && (i.params = n._zod.def.params), t.issues.push(Ta(i));
  }
}
var _y = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, mc = "~memo", Nd = [];
function Yp(e) {
  return e !== null && typeof e == "object";
}
function Ll(e) {
  return e.map((t) => t.path ? {
    ...t,
    path: t.path.slice()
  } : { ...t });
}
var Xp = /* @__PURE__ */ new WeakMap(), ra = 0, ns = 1, fa = 2;
function is(e, t, r) {
  const n = Xp.get(e);
  if (n !== void 0) return n ? fa : ra;
  if (t.has(e)) return fa;
  t.add(e);
  let i = ra;
  const o = (u) => {
    if (i !== fa && u?._zod) {
      const d = is(u, t, r);
      d > i && (i = d);
    }
  }, a = (u, d) => {
    let f = ra;
    for (const v of Reflect.ownKeys(u)) {
      const p = Object.getOwnPropertyDescriptor(u, v);
      if (d && !p.enumerable) continue;
      const h = p.get ? ns : p.value?._zod ? is(p.value, t, r) : ra;
      h > f && (f = h);
    }
    return f;
  }, l = (u) => {
    u > i && (i = u);
  }, c = e._zod.def;
  switch (c.type) {
    case "object": {
      const u = Ip(c);
      l(u ? a(u, !0) : ns), o(c.catchall);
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
      l(u ? is(u, t, !1) : ns);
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
        const d = Object.getOwnPropertyDescriptor(c, u);
        if (!d || d.get) continue;
        const f = d.value;
        if (!(!f || typeof f != "object")) {
          if (f._zod) o(f);
          else if (Array.isArray(f)) for (const v of f) o(v);
        }
      }
  }
  return t.delete(e), yy(e, i);
}
function yy(e, t) {
  return t !== ns && Xp.set(e, t === fa), t;
}
function ky(e, t) {
  let r = e.buckets.get(t);
  return r || (r = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, r)), r;
}
var Za, Ga = [], xy = {
  alloc(e, t, r) {
    const n = Za;
    if (!n) return r;
    Za = void 0;
    const i = {
      value: r,
      issues: null
    };
    return n.set(t.value, i), Ga.push(i), r;
  },
  guard(e) {
    var t;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const r = e._zod.parse, n = (i, o) => {
        if (o.direction !== "backward" && Ay(o, i.value)) throw new _y();
        return r(i, o);
      };
      e._zod.parse = n, e._zod.run === r && (e._zod.run = n);
    });
  },
  attach(e) {
    var t;
    let r, n = !1, i, o;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const a = e._zod.parse, l = (c, u) => {
        if (r === void 0) {
          const S = is(e, /* @__PURE__ */ new Set(), !1);
          if (S === ra)
            return e._zod.parse = a, e._zod.run === l && (e._zod.run = a), a(c, u);
          S === fa || n ? r = !0 : n = !0;
        }
        const d = c.value;
        if (!Yp(d)) return a(c, u);
        let f = u[mc];
        f || (f = {
          buckets: /* @__PURE__ */ new WeakMap(),
          backEdges: void 0
        }, u[mc] = f);
        let v;
        i === u ? v = o : (v = ky(f, e), i = u, o = v);
        const p = v.get(d);
        if (p)
          return c.value = p.value, p.issues ? p.issues.length && c.issues.push(...Ll(p.issues)) : (c.memo = !0, f.backEdges ?? (f.backEdges = /* @__PURE__ */ new WeakSet()), f.backEdges.add(p.value)), c;
        Za = v;
        const h = Ga.length, g = a(c, u);
        Za = void 0;
        const b = Ga.length > h ? Ga.pop() : void 0;
        return g instanceof Promise ? g.then((S) => (b && (b.issues = S.issues.length ? Ll(S.issues) : Nd), S)) : (b && (b.issues = g.issues.length ? Ll(g.issues) : Nd), g);
      };
      e._zod.parse = l, e._zod.run === a && (e._zod.run = l);
    });
  }
};
function Sy() {
  return xy;
}
function Ay(e, t) {
  const r = e[mc]?.backEdges;
  return r !== void 0 && Yp(t) && r.has(t);
}
var Iy = () => {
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
  function i(o, a) {
    return o === "number" && typeof a == "number" && !Number.isFinite(a) ? String(a) : n[o] ?? o;
  }
  return (o) => {
    switch (o.code) {
      case "invalid_type":
        return `Invalid input: expected ${i(o.expected)}, received ${i(Yb(o.input), o.input)}`;
      case "invalid_value":
        return o.values.length === 1 ? `Invalid input: expected ${Mp(o.values[0])}` : `Invalid option: expected one of ${md(o.values, "|")}`;
      case "too_big": {
        const a = o.exact ? "exactly " : o.inclusive ? "<=" : "<", l = t(o.origin);
        return l ? `Too big: expected ${o.origin ?? "value"} to have ${a}${o.maximum.toString()} ${l.unit ?? "elements"}` : `Too big: expected ${o.origin ?? "value"} to be ${a}${o.maximum.toString()}`;
      }
      case "too_small": {
        const a = o.exact ? "exactly " : o.inclusive ? ">=" : ">", l = t(o.origin);
        return l ? `Too small: expected ${o.origin} to have ${a}${o.minimum.toString()} ${l.unit}` : `Too small: expected ${o.origin} to be ${a}${o.minimum.toString()}`;
      }
      case "invalid_format": {
        const a = o;
        return a.format === "starts_with" ? `Invalid string: must start with "${a.prefix}"` : a.format === "ends_with" ? `Invalid string: must end with "${a.suffix}"` : a.format === "includes" ? `Invalid string: must include "${a.includes}"` : a.format === "regex" ? `Invalid string: must match pattern ${a.pattern}` : `Invalid ${r[a.format] ?? o.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${o.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${o.keys.length > 1 ? "s" : ""}: ${md(o.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${o.origin}`;
      case "invalid_union":
        return o.options && Array.isArray(o.options) && o.options.length > 0 ? `Invalid discriminator value. Expected ${o.options.map((a) => `'${a}'`).join(" | ")}` : o.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
      case "invalid_element":
        return `Invalid value in ${o.origin}`;
      default:
        return "Invalid input";
    }
  };
};
function Ty() {
  return { localeError: Iy() };
}
var zd, Ey = class {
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
function Oy() {
  return new Ey();
}
(zd = globalThis).__zod_globalRegistry ?? (zd.__zod_globalRegistry = Oy());
var na = globalThis.__zod_globalRegistry;
function Qp(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function Py(e, t) {
  return new e(Qp({
    type: "string",
    ...Oe(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function My(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ny(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function zy(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Cy(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Dy(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ry(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ly(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Fy(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Hy(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function jy(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $y(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function By(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Wy(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Uy(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function qy(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Zy(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Gy(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Vy(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ky(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Jy(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Yy(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Xy(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Qy(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ek(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function tk(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function rk(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function nk(e, t) {
  return new e(Qp({
    type: "number",
    checks: [],
    ...Oe(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function ik(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ok(e, t) {
  return new e({
    type: "boolean",
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ak(e) {
  return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function sk(e, t) {
  return new e({
    type: "never",
    ...Oe(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Cd(e, t) {
  return new Hp({
    check: "less_than",
    ...Oe(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Fl(e, t) {
  return new Hp({
    check: "less_than",
    ...Oe(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Dd(e, t) {
  return new jp({
    check: "greater_than",
    ...Oe(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Hl(e, t) {
  return new jp({
    check: "greater_than",
    ...Oe(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Rd(e, t) {
  return new r_({
    check: "multiple_of",
    ...Oe(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function eh(e, t) {
  return new i_({
    check: "max_length",
    ...Oe(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function xs(e, t) {
  return new o_({
    check: "min_length",
    ...Oe(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function th(e, t) {
  return new a_({
    check: "length_equals",
    ...Oe(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function lk(e, t) {
  return new s_({
    check: "string_format",
    format: "regex",
    ...Oe(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function ck(e) {
  return new l_({
    check: "string_format",
    format: "lowercase",
    ...Oe(e)
  });
}
// @__NO_SIDE_EFFECTS__
function uk(e) {
  return new c_({
    check: "string_format",
    format: "uppercase",
    ...Oe(e)
  });
}
// @__NO_SIDE_EFFECTS__
function dk(e, t) {
  return new u_({
    check: "string_format",
    format: "includes",
    ...Oe(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function fk(e, t) {
  return new d_({
    check: "string_format",
    format: "starts_with",
    ...Oe(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function pk(e, t) {
  return new f_({
    check: "string_format",
    format: "ends_with",
    ...Oe(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function jo(e) {
  return new p_({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function hk(e) {
  return /* @__PURE__ */ jo((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function mk() {
  return /* @__PURE__ */ jo((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function vk() {
  return /* @__PURE__ */ jo((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function gk() {
  return /* @__PURE__ */ jo((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function bk() {
  return /* @__PURE__ */ jo((e) => Fb(e));
}
// @__NO_SIDE_EFFECTS__
function wk(e, t, r) {
  return new e({
    type: "array",
    element: t,
    ...Oe(r)
  });
}
// @__NO_SIDE_EFFECTS__
function _k(e, t, r) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...Oe(r)
  });
}
// @__NO_SIDE_EFFECTS__
function yk(e, t) {
  const r = /* @__PURE__ */ kk((n) => (n.addIssue = (i) => {
    if (typeof i == "string") n.issues.push(Ta(i, n.value, r._zod.def));
    else {
      const o = i;
      o.fatal && (o.continue = !1), o.code ?? (o.code = "custom"), "input" in o || (o.input = n.value), o.inst ?? (o.inst = r), o.continue ?? (o.continue = !r._zod.def.abort), n.issues.push(Ta(o));
    }
  }, e(n.value, n)), t);
  return r;
}
// @__NO_SIDE_EFFECTS__
function kk(e, t) {
  const r = new Pr({
    check: "custom",
    ...Oe(t)
  });
  return r._zod.check = e, r;
}
function pa(e, ...t) {
  for (const r of t) for (const n of Reflect.ownKeys(r)) Object.prototype.propertyIsEnumerable.call(r, n) && zi(e, n, r[n]);
  return e;
}
function rh(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? na,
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
function Ii(e, t, r, n, i) {
  const o = typeof t.unrepresentable == "function" ? t.unrepresentable({
    zodSchema: e,
    path: n.path,
    message: i
  }) : t.unrepresentable;
  if (o === "any") return !1;
  if (o === void 0 || o === "throw") throw new Error(i);
  return Object.assign(r, o), !0;
}
function Jt(e, t, r = {
  path: [],
  schemaPath: []
}) {
  var n;
  const i = e._zod.def, o = t.seen.get(e);
  if (o)
    return o.count++, r.schemaPath.includes(e) && (o.cycle = r.path), o.schema;
  const a = {
    schema: {},
    count: 1,
    cycle: void 0,
    path: r.path
  };
  t.seen.set(e, a), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
  const l = e._zod.toJSONSchema?.();
  if (l) a.schema = l;
  else {
    const u = {
      ...r,
      schemaPath: [...r.schemaPath, e],
      path: r.path
    };
    if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, a.schema, u);
    else {
      const f = a.schema, v = t.processors[i.type];
      if (!v) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
      v(e, t, f, u);
    }
    const d = e._zod.parent;
    d && (a.ref || (a.ref = d), Jt(d, t, u), t.seen.get(d).isParent = !0);
  }
  const c = t.metadataRegistry.get(e);
  return c && pa(a.schema, c), t.io === "input" && br(e) && (delete a.schema.examples, delete a.schema.default), t.io === "input" && "_prefault" in a.schema && ((n = a.schema).default ?? (n.default = a.schema._prefault)), delete a.schema._prefault, t.seen.get(e).schema;
}
function Ld(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function nh(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (e.external && e.sharedDefsExtractedFor === e.external) return;
  const n = /* @__PURE__ */ new Map();
  for (const a of e.seen.entries()) {
    const l = e.metadataRegistry.get(a[0])?.id;
    if (l) {
      const c = n.get(l);
      if (c && c !== a[0]) throw new Error(`Duplicate schema id "${l}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      n.set(l, a[0]);
    }
  }
  const i = (a) => {
    const l = e.target === "draft-2020-12" ? "$defs" : "definitions";
    if (e.external) {
      const f = e.external.registry.get(a[0])?.id, v = e.external.uri ?? ((h) => h);
      if (f) return { ref: v(f) };
      const p = a[1].defId ?? a[1].schema.id ?? `schema${e.counter++}`;
      return a[1].defId = p, {
        defId: p,
        ref: `${v("__shared")}#/${l}/${Ld(p)}`
      };
    }
    const c = "#", u = `${c}/${l}/`;
    if (a[1] === r && !a[1].schema.id) return { ref: c };
    const d = a[1].schema.id ?? `__schema${e.counter++}`;
    return {
      defId: d,
      ref: u + Ld(d)
    };
  }, o = (a) => {
    if (a[1].schema.$ref) return;
    const l = a[1], { ref: c, defId: u } = i(a);
    l.def = { ...l.schema }, u && (l.defId = u);
    const d = l.schema;
    for (const f in d) delete d[f];
    d.$ref = c;
  };
  if (e.cycles === "throw") for (const a of e.seen.entries()) {
    const l = a[1];
    if (l.cycle) throw new Error(`Cycle detected: #/${l.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
  }
  for (const a of e.seen.entries()) {
    const l = a[1];
    if (t === a[0]) {
      o(a);
      continue;
    }
    if (e.external) {
      const c = e.external.registry.get(a[0])?.id;
      if (t !== a[0] && c) {
        o(a);
        continue;
      }
    }
    if (e.metadataRegistry.get(a[0])?.id) {
      o(a);
      continue;
    }
    if (l.cycle) {
      o(a);
      continue;
    }
    l.count > 1 && e.reused === "ref" && o(a);
  }
  e.external && (e.sharedDefsExtractedFor = e.external);
}
function ih(e) {
  const t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  const r = [];
  for (const n of t) {
    if (!n || typeof n != "object") return;
    ih(n);
    const i = Object.keys(n);
    if (i.length !== 1 || i[0] !== "type") return;
    const o = n.type;
    for (const a of Array.isArray(o) ? o : [o]) {
      if (typeof a != "string") return;
      r.includes(a) || r.push(a);
    }
  }
  delete e.anyOf, e.type = r.length === 1 ? r[0] : r;
}
var oh = /* @__PURE__ */ new Set([
  "type",
  "properties",
  "required",
  "additionalProperties"
]), Fd = ["oneOf", "anyOf"];
function Hd(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function vc(e) {
  const t = [];
  for (const o of e) {
    if (typeof o != "object" || o.type !== "object") return null;
    for (const a in o) if (!oh.has(a)) return null;
    t.push(o);
  }
  const r = {}, n = /* @__PURE__ */ new Set();
  for (const o of t) {
    for (const a in o.properties) {
      if (Object.prototype.hasOwnProperty.call(r, a)) continue;
      const l = [];
      for (const u of t) {
        const d = u.properties?.[a] ?? Hd(u);
        d != null && (l.some((f) => JSON.stringify(f) === JSON.stringify(d)) || l.push(d));
      }
      const c = l.length === 1 ? l[0] : vc(l) ?? { allOf: l };
      zi(r, a, c);
    }
    for (const a of o.required ?? []) n.add(a);
  }
  const i = {
    type: "object",
    properties: r
  };
  if (n.size && (i.required = [...n]), t.every((o) => o.additionalProperties === !1)) i.additionalProperties = !1;
  else {
    const o = [];
    for (const a of t) {
      const l = Hd(a);
      l && !o.some((c) => JSON.stringify(c) === JSON.stringify(l)) && o.push(l);
    }
    o.length === 1 ? i.additionalProperties = o[0] : o.length > 1 && (i.additionalProperties = { allOf: o });
  }
  return i;
}
function xk(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (const i of oh) if (i in e) return;
  const r = t.filter((i) => Fd.some((o) => Array.isArray(i[o])));
  let n = null;
  if (!r.length) n = vc(t);
  else {
    const i = r[0], o = Fd.find((c) => Array.isArray(i[c]));
    if (Object.keys(i).length !== 1) return;
    const a = t.filter((c) => c !== i), l = i[o].map((c) => vc([...a, c]));
    if (l.some((c) => !c)) return;
    n = { [o]: l };
  }
  n && (delete e.allOf, pa(e, n));
}
function ah(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const n = (l) => {
    const c = e.seen.get(l);
    if (c.ref === null) return;
    const u = c.def ?? c.schema, d = { ...u }, f = c.ref;
    if (c.ref = null, f) {
      n(f);
      const p = e.seen.get(f), h = p.schema;
      if (h.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (u.allOf = u.allOf ?? [], u.allOf.push(h)) : pa(u, h), pa(u, d), l._zod.parent === f) for (const g in u)
        g === "$ref" || g === "allOf" || g in d || delete u[g];
      if (h.$ref && p.def) for (const g in u)
        g === "$ref" || g === "allOf" || g in p.def && JSON.stringify(u[g]) === JSON.stringify(p.def[g]) && delete u[g];
    }
    const v = l._zod.parent;
    if (v && v !== f) {
      n(v);
      const p = e.seen.get(v);
      if (p?.schema.$ref && (u.$ref = p.schema.$ref, p.def))
        for (const h in u)
          h === "$ref" || h === "allOf" || h in p.def && JSON.stringify(u[h]) === JSON.stringify(p.def[h]) && delete u[h];
    }
    e.override({
      zodSchema: l,
      jsonSchema: u,
      path: c.path ?? []
    });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (const l of [...e.seen.entries()].reverse()) n(l[0]);
    if (e.target !== "openapi-3.0") for (const l of e.seen.entries()) ih(l[1].def ?? l[1].schema);
    for (const l of e.deferred) l();
    if (e.intersections.length) {
      const l = /* @__PURE__ */ new Map();
      for (const c of e.seen.values()) for (const u of [c.schema, c.def]) {
        const d = u?.allOf;
        if (!Array.isArray(d)) continue;
        const f = l.get(d);
        f ? f.push(u) : l.set(d, [u]);
      }
      for (const c of e.intersections) for (const u of l.get(c) ?? []) xk(u);
    }
  }
  const i = {};
  if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const l = e.external.registry.get(t)?.id;
    if (!l) throw new Error("Schema is missing an `id` property");
    i.$id = e.external.uri(l);
  }
  pa(i, r.defId ? r.schema : r.def ?? r.schema);
  const o = e.metadataRegistry.get(t)?.id;
  o !== void 0 && i.id === o && delete i.id;
  const a = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external) for (const l of e.seen.entries()) {
    const c = l[1];
    c.def && c.defId && (c.def.id === c.defId && delete c.def.id, zi(a, c.defId, c.def));
  }
  e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(a).length > 0 && (e.target === "draft-2020-12" ? i.$defs = a : i.definitions = a);
  try {
    const l = JSON.parse(JSON.stringify(i));
    return Object.defineProperty(l, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: Ss(t, "input", e.processors),
          output: Ss(t, "output", e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), l;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function br(e, t) {
  const r = t ?? { seen: /* @__PURE__ */ new Set() };
  if (r.seen.has(e)) return !1;
  r.seen.add(e);
  const n = e._zod.def;
  if (n.type === "transform") return !0;
  if (n.type === "array") return br(n.element, r);
  if (n.type === "set") return br(n.valueType, r);
  if (n.type === "lazy") return br(n.getter(), r);
  if (n.type === "promise" || n.type === "optional" || n.type === "nonoptional" || n.type === "nullable" || n.type === "readonly" || n.type === "default" || n.type === "prefault" || n.type === "catch") return br(n.innerType, r);
  if (n.type === "intersection") return br(n.left, r) || br(n.right, r);
  if (n.type === "record" || n.type === "map") return br(n.keyType, r) || br(n.valueType, r);
  if (n.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : br(n.in, r) || br(n.out, r);
  if (n.type === "object") {
    for (const i in n.shape) if (br(n.shape[i], r)) return !0;
    return !1;
  }
  if (n.type === "union") {
    for (const i of n.options) if (br(i, r)) return !0;
    return !1;
  }
  if (n.type === "tuple") {
    for (const i of n.items) if (br(i, r)) return !0;
    return !!(n.rest && br(n.rest, r));
  }
  return !1;
}
var Sk = (e, t = {}) => (r) => {
  const n = rh({
    ...r,
    processors: t
  });
  return Jt(e, n), nh(n, e), ah(n, e);
}, Ss = (e, t, r = {}) => (n) => {
  const { libraryOptions: i, target: o } = n ?? {}, a = rh({
    ...i ?? {},
    target: o,
    io: t,
    processors: r
  });
  return Jt(e, a), nh(a, e), ah(a, e);
}, zo = (e, t, r) => {
  (e[t] === void 0 || r > e[t]) && (e[t] = r);
}, Co = (e, t, r) => {
  (e[t] === void 0 || r < e[t]) && (e[t] = r);
}, jd = (e, t) => {
  zo(e, "minimum", t), Co(e, "maximum", t);
}, sh = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, lh = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, ch = (e, t) => {
  e.mime = e.mime ? e.mime.filter((r) => t.includes(r)) : [...t];
}, uh = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, $d = (e, t) => zo(e, "minimum", t.minimum), Bd = (e, t) => Co(e, "maximum", t.maximum), Wd = (e) => (t, r) => {
  uh(t, r.format);
  const [n, i] = e[r.format];
  zo(t, "minimum", n), Co(t, "maximum", i);
}, Ak = {
  greater_than: (e, t) => zo(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => Co(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => sh(e, t.value),
  number_format: Wd(Np),
  bigint_format: Wd(Bb),
  min_length: $d,
  max_length: Bd,
  length_equals: (e, t) => jd(e, t.length),
  min_size: $d,
  max_size: Bd,
  size_equals: (e, t) => jd(e, t.size),
  string_format: (e, t) => {
    uh(e, t.format), t.pattern && lh(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => ch(e, t.mime)
};
function sn(e) {
  const t = {}, r = e._zod.def, n = e._zod.traits.has("$ZodCheck") ? [e, ...r.checks ?? []] : r.checks ?? [];
  for (const o of n) Ak[o._zod.def.check]?.(t, o._zod.def);
  const i = e._zod.bag;
  i.minimum !== void 0 && zo(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && zo(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && Co(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && Co(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && sh(t, i.multipleOf), i.format !== void 0 && (t.format ?? (t.format = i.format), i.format.includes("int") && (t.isInt = !0)), i.mime && ch(t, i.mime);
  for (const o of i.patterns ?? []) lh(t, o);
  return t;
}
var Ik = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
}, Tk = /* @__PURE__ */ new Map([[Zp, Ww], [vu, Uw]]), dh = (e) => Tk.get(e) ?? e, Ek = (e, t, r, n) => {
  const i = r;
  i.type = "string";
  const { minimum: o, maximum: a, format: l, patterns: c, contentEncoding: u, laxFormat: d } = sn(e);
  if (typeof o == "number" && (i.minLength = o), typeof a == "number" && (i.maxLength = a), l && (i.format = Ik[l] ?? l, i.format === "" && delete i.format, (l === "time" || d) && delete i.format), u && (i.contentEncoding = u), c && c.size > 0) {
    const f = [...c].map(dh);
    f.length === 1 ? i.pattern = f[0].source : f.length > 1 && (i.allOf = [...f.map((v) => ({
      ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
      pattern: v.source
    }))]);
  }
}, Ok = (e, t, r, n) => {
  const i = r, { minimum: o, maximum: a, multipleOf: l, exclusiveMaximum: c, exclusiveMinimum: u, isInt: d } = sn(e);
  i.type = d ? "integer" : "number";
  const f = typeof u == "number" && u >= (o ?? Number.NEGATIVE_INFINITY), v = typeof c == "number" && c <= (a ?? Number.POSITIVE_INFINITY), p = t.target === "draft-04" || t.target === "openapi-3.0";
  if (f ? p ? (i.minimum = u, i.exclusiveMinimum = !0) : i.exclusiveMinimum = u : typeof o == "number" && (i.minimum = o), v ? p ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof a == "number" && (i.maximum = a), l) {
    const h = /* @__PURE__ */ new Set();
    for (const S of l) Number.isFinite(S) && S !== 0 ? h.add(Math.abs(S)) : Ii(e, t, i, n, `A multipleOf divisor of ${S} cannot be represented in JSON Schema`);
    const [g, ...b] = h;
    g !== void 0 && (i.multipleOf = g), b.length && (i.allOf = [...i.allOf ?? [], ...b.map((S) => ({ multipleOf: S }))]);
  }
}, Pk = (e, t, r, n) => {
  r.type = "boolean";
}, Mk = (e, t, r, n) => {
  r.not = {};
}, Nk = (e, t, r, n) => {
}, zk = (e, t, r, n) => {
  const i = e._zod.def, o = uc(i.entries);
  if (o.length === 0) {
    r.not = {};
    return;
  }
  o.every((a) => typeof a == "number") && (r.type = "number"), o.every((a) => typeof a == "string") && (r.type = "string"), r.enum = o;
}, Ck = (e, t, r, n) => {
  const i = e._zod.def;
  if (i.values.length === 0) {
    r.not = {};
    return;
  }
  const o = [];
  for (const a of i.values) if (a === void 0) {
    if (Ii(e, t, r, n, "Literal `undefined` cannot be represented in JSON Schema")) return;
  } else if (typeof a == "bigint") {
    if (Ii(e, t, r, n, "BigInt literals cannot be represented in JSON Schema")) return;
    o.push(Number(a));
  } else o.push(a);
  if (o.length !== 0)
    if (o.length === 1) {
      const a = o[0];
      r.type = a === null ? "null" : typeof a, t.target === "draft-04" || t.target === "openapi-3.0" ? r.enum = [a] : r.const = a;
    } else
      o.every((a) => typeof a == "number") && (r.type = "number"), o.every((a) => typeof a == "string") && (r.type = "string"), o.every((a) => typeof a == "boolean") && (r.type = "boolean"), o.every((a) => a === null) && (r.type = "null"), r.enum = o;
}, Dk = (e, t, r, n) => {
  Ii(e, t, r, n, "Custom types cannot be represented in JSON Schema");
}, Rk = (e, t, r, n) => {
  Ii(e, t, r, n, "Transforms cannot be represented in JSON Schema");
}, Lk = (e, t, r, n) => {
  const i = r, o = e._zod.def, { minimum: a, maximum: l } = sn(e);
  typeof a == "number" && (i.minItems = a), typeof l == "number" && (i.maxItems = l), i.type = "array", i.items = Jt(o.element, t, {
    ...n,
    path: [...n.path, "items"]
  });
};
function As(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? As(t.out) : t.type === "catch" ? As(t.innerType) : e._zod.optin;
}
var Fk = (e, t, r, n) => {
  const i = r, o = e._zod.def, a = o.shape;
  if (Object.getOwnPropertySymbols(a).length && Ii(e, t, i, n, "Symbol keys cannot be represented in JSON Schema")) return;
  i.type = "object", i.properties = {};
  for (const c in a) zi(i.properties, c, Jt(a[c], t, {
    ...n,
    path: [
      ...n.path,
      "properties",
      c
    ]
  }));
  const l = [];
  for (const c of Object.keys(a)) {
    const u = o.shape[c];
    (t.io === "input" ? As(u) === void 0 : u._zod.optout === void 0) && l.push(c);
  }
  l.length > 0 && (i.required = l), o.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : o.catchall ? o.catchall && (i.additionalProperties = Jt(o.catchall, t, {
    ...n,
    path: [...n.path, "additionalProperties"]
  })) : t.io === "output" && (i.additionalProperties = !1);
}, Hk = (e, t, r, n) => {
  const i = e._zod.def, o = i.inclusive === !1, a = i.options.map((l, c) => Jt(l, t, {
    ...n,
    path: [
      ...n.path,
      o ? "oneOf" : "anyOf",
      c
    ]
  }));
  o ? r.oneOf = a : r.anyOf = a;
}, jk = (e, t, r, n) => {
  const i = e._zod.def, o = Jt(i.left, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      0
    ]
  }), a = Jt(i.right, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      1
    ]
  }), l = (u) => "allOf" in u && Object.keys(u).length === 1, c = [...l(o) ? o.allOf : [o], ...l(a) ? a.allOf : [a]];
  r.allOf = c, t.intersections.push(c);
};
function gc(e, t, r) {
  if (t.$ref) {
    if (r.has(t)) return t;
    r.add(t);
    const h = e.get(t)?.def;
    if (!h) return t;
    const g = gc(e, h, r);
    return g === h ? t : g;
  }
  for (const h of ["anyOf", "oneOf"]) {
    const g = t[h];
    if (!Array.isArray(g)) continue;
    const b = g.map((S) => gc(e, S, r));
    b.some((S, I) => S !== g[I]) && (t = {
      ...t,
      [h]: b
    });
  }
  const n = Array.isArray(t.type) ? t.type : [t.type], i = !n.includes("string") && n.some((h) => h === "number" || h === "integer"), o = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!i && !o?.some((h) => typeof h == "number")) return t;
  const { minimum: a, maximum: l, exclusiveMinimum: c, exclusiveMaximum: u, multipleOf: d, format: f, id: v, ...p } = t;
  return p.enum ? p.enum = p.enum.map((h) => typeof h == "number" ? String(h) : h) : typeof p.const == "number" && (p.const = String(p.const)), i && (p.type = "string", o || (p.pattern = (n.includes("number") ? pu : Xw).source)), p;
}
var bc = /* @__PURE__ */ new WeakMap();
function $k(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
  const r = /* @__PURE__ */ new Map();
  for (const n of bc.get(e) ?? []) {
    const i = e.seen.get(n), o = (i?.def ?? i?.schema)?.propertyNames;
    if (!o || o === !0 || r.has(o)) continue;
    const a = gc(t, o, /* @__PURE__ */ new Set());
    a !== o && r.set(o, a);
  }
  if (r.size)
    for (const n of e.seen.values()) for (const i of [n.schema, n.def]) {
      const o = i && r.get(i.propertyNames);
      o && (i.propertyNames = o);
    }
}
var Bk = (e, t, r, n) => {
  const i = r, o = e._zod.def;
  i.type = "object";
  const a = o.keyType, l = sn(a).patterns;
  if (o.mode === "loose" && l && l.size > 0) {
    const d = Jt(o.valueType, t, {
      ...n,
      path: [
        ...n.path,
        "patternProperties",
        "*"
      ]
    });
    i.patternProperties = {};
    for (const f of l) zi(i.patternProperties, dh(f).source, d);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      i.propertyNames = Jt(o.keyType, t, {
        ...n,
        path: [...n.path, "propertyNames"]
      });
      let d = bc.get(t);
      d || (d = [], bc.set(t, d), t.deferred.push(() => $k(t))), d.push(e);
    }
    i.additionalProperties = Jt(o.valueType, t, {
      ...n,
      path: [...n.path, "additionalProperties"]
    });
  }
  const c = a._zod.values, u = t.io === "input" && As(o.valueType) !== void 0;
  if (c && !o.partial && !u) {
    const d = [...c].filter((f) => typeof f == "string" || typeof f == "number");
    d.length > 0 && (i.required = d.map(String));
  }
}, Wk = (e, t, r, n) => {
  const i = e._zod.def, o = Jt(i.innerType, t, n), a = t.seen.get(e);
  t.target === "openapi-3.0" ? (a.ref = i.innerType, r.nullable = !0) : r.anyOf = [o, { type: "null" }];
}, Uk = (e, t, r, n) => {
  const i = e._zod.def;
  Jt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType;
}, gu = /* @__PURE__ */ Symbol();
function fh(e, t, r, n, i) {
  let o = !1;
  const a = JSON.stringify(e, (l, c) => typeof c != "bigint" ? c : (o = !0, null));
  return o ? (Ii(t, r, n, i, "BigInt defaults cannot be represented in JSON Schema"), gu) : JSON.parse(a);
}
var qk = (e, t, r, n) => {
  const i = e._zod.def;
  Jt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType;
  const a = fh(i.defaultValue, e, t, r, n);
  a !== gu && (r.default = a);
}, Zk = (e, t, r, n) => {
  const i = e._zod.def;
  Jt(i.innerType, t, n);
  const o = t.seen.get(e);
  if (o.ref = i.innerType, t.io !== "input") return;
  const a = fh(i.defaultValue, e, t, r, n);
  a !== gu && (r._prefault = a);
}, Gk = (e, t, r, n) => {
  const i = e._zod.def;
  Jt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType;
  let a;
  try {
    a = i.catchValue(void 0);
  } catch {
    Ii(e, t, r, n, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  r.default = a;
}, Vk = (e, t, r, n) => {
  const i = e._zod.def, o = i.in._zod.traits.has("$ZodTransform"), a = t.io === "input" ? o ? i.out : i.in : i.out;
  Jt(a, t, n);
  const l = t.seen.get(e);
  l.ref = a;
}, Kk = (e, t, r, n) => {
  const i = e._zod.def;
  Jt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType, r.readOnly = !0;
}, ph = (e, t, r, n) => {
  const i = e._zod.def;
  Jt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType;
}, Ud = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function Va(e, t, r) {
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
var Jk = (e, t) => {
  uw.init(e, t), e.name = "ZodError";
  const r = Object.getPrototypeOf(e);
  Ud.has(r) || (Ud.add(r), Va(r, "format", (n) => (i) => pw(n, i)), Va(r, "flatten", (n) => (i) => fw(n, i)), Va(r, "addIssue", (n) => (i) => {
    n.issues.push(i), n.message = JSON.stringify(n.issues, dc, 2);
  }), Va(r, "addIssues", (n) => (i) => {
    n.issues.push(...i), n.message = JSON.stringify(n.issues, dc, 2);
  }), Object.defineProperty(r, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, Xr = /* @__PURE__ */ J("ZodError", Jk, void 0, { Parent: Error }), Yk = /* @__PURE__ */ cu(Xr), Xk = /* @__PURE__ */ uu(Xr), Qk = /* @__PURE__ */ du(Xr), e0 = /* @__PURE__ */ fu(Xr), t0 = /* @__PURE__ */ ww(Xr), r0 = /* @__PURE__ */ _w(Xr), n0 = /* @__PURE__ */ yw(Xr), i0 = /* @__PURE__ */ kw(Xr), o0 = /* @__PURE__ */ xw(Xr), a0 = /* @__PURE__ */ Sw(Xr), s0 = /* @__PURE__ */ Aw(Xr), l0 = /* @__PURE__ */ Iw(Xr);
function c0() {
  un.localeError || zn(Ty());
}
function el() {
  un.memoizer || zn({ memoizer: Sy() });
}
var Lt = /* @__PURE__ */ J("ZodType", (e, t) => (c0(), Rt.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    const t = this.def;
    return this.clone(Cr(t, { checks: [...t.checks ?? [], ...e.map((r) => typeof r == "function" ? { _zod: {
      check: r,
      def: { check: "custom" },
      onattach: []
    } } : r)] }), { parent: !0 });
  },
  with(...e) {
    return this.check(...e);
  },
  clone(e, t) {
    return Ci(this, e, t);
  },
  brand() {
    return this;
  },
  register(e, t) {
    return e.add(this, t), this;
  },
  refine(e, t) {
    return this.check(a1(e, t));
  },
  superRefine(e, t) {
    return this.check(s1(e, t));
  },
  overwrite(e) {
    return this.check(/* @__PURE__ */ jo(e));
  },
  optional() {
    return Gd(this);
  },
  exactOptional() {
    return G0(this);
  },
  nullable() {
    return Vd(this);
  },
  nullish() {
    return Gd(Vd(this));
  },
  nonoptional(e) {
    return Q0(this, e);
  },
  array() {
    return Br(this);
  },
  or(e) {
    return $0([this, e]);
  },
  and(e) {
    return W0(this, e);
  },
  transform(e) {
    return Kd(this, Z0(e));
  },
  default(e) {
    return J0(this, e);
  },
  prefault(e) {
    return X0(this, e);
  },
  catch(e) {
    return t1(this, e);
  },
  pipe(e) {
    return Kd(this, e);
  },
  readonly() {
    return i1(this);
  },
  describe(e) {
    const t = this.clone();
    return na.add(t, { description: e }), t;
  },
  meta(...e) {
    if (e.length === 0) return na.get(this);
    const t = this.clone();
    return na.add(t, e[0]), t;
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
    return Cp(this, "~standard", {
      ...Bp(this),
      jsonSchema: {
        input: Ss(this, "input"),
        output: Ss(this, "output")
      }
    });
  },
  set "~standard"(e) {
    Ai(this, "~standard", e);
  },
  parse: function e(t, r) {
    return Yk(this, t, r, { callee: e });
  },
  parseAsync: async function e(t, r) {
    return await Xk(this, t, r, { callee: e });
  },
  safeParse(e, t) {
    return Qk(this, e, t);
  },
  async safeParseAsync(e, t) {
    return e0(this, e, t);
  },
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(e) {
    Ai(this, "spa", e);
  },
  validate(e, t) {
    return vw(this, e, t);
  },
  validateAsync(e, t) {
    return bw(this, e, t);
  },
  encode: function e(t, r) {
    return t0(this, t, r, { callee: e });
  },
  decode: function e(t, r) {
    return r0(this, t, r, { callee: e });
  },
  encodeAsync: async function e(t, r) {
    return await n0(this, t, r, { callee: e });
  },
  decodeAsync: async function e(t, r) {
    return await i0(this, t, r, { callee: e });
  },
  safeEncode(e, t) {
    return o0(this, e, t);
  },
  safeDecode(e, t) {
    return a0(this, e, t);
  },
  async safeEncodeAsync(e, t) {
    return s0(this, e, t);
  },
  async safeDecodeAsync(e, t) {
    return l0(this, e, t);
  },
  toJSONSchema(e) {
    return Sk(this, {})(e);
  },
  get description() {
    return na.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
}), hh = /* @__PURE__ */ J("_ZodString", (e, t) => {
  mu.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ek(e, r, n, i);
}, /* @__PURE__ */ Dp({
  format: (e) => sn(e).format ?? null,
  minLength: (e) => sn(e).minimum ?? null,
  maxLength: (e) => sn(e).maximum ?? null
}, {
  regex(...e) {
    return this.check(/* @__PURE__ */ lk(...e));
  },
  includes(...e) {
    return this.check(/* @__PURE__ */ dk(...e));
  },
  startsWith(...e) {
    return this.check(/* @__PURE__ */ fk(...e));
  },
  endsWith(...e) {
    return this.check(/* @__PURE__ */ pk(...e));
  },
  min(...e) {
    return this.check(/* @__PURE__ */ xs(...e));
  },
  max(...e) {
    return this.check(/* @__PURE__ */ eh(...e));
  },
  length(...e) {
    return this.check(/* @__PURE__ */ th(...e));
  },
  nonempty(...e) {
    return this.check(/* @__PURE__ */ xs(1, ...e));
  },
  lowercase(e) {
    return this.check(/* @__PURE__ */ ck(e));
  },
  uppercase(e) {
    return this.check(/* @__PURE__ */ uk(e));
  },
  trim() {
    return this.check(/* @__PURE__ */ mk());
  },
  normalize(...e) {
    return this.check(/* @__PURE__ */ hk(...e));
  },
  toLowerCase() {
    return this.check(/* @__PURE__ */ vk());
  },
  toUpperCase() {
    return this.check(/* @__PURE__ */ gk());
  },
  slugify() {
    return this.check(/* @__PURE__ */ bk());
  }
})), u0 = /* @__PURE__ */ J("ZodString", (e, t) => {
  mu.init(e, t), hh.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ My(m0, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ Ly(g0, e));
  },
  jwt(e) {
    return this.check(/* @__PURE__ */ Xy(N0, e));
  },
  emoji(e) {
    return this.check(/* @__PURE__ */ Fy(b0, e));
  },
  guid(e) {
    return this.check(/* @__PURE__ */ Ny(v0, e));
  },
  uuid(e) {
    return this.check(/* @__PURE__ */ zy(Ka, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ Cy(Ka, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ Dy(Ka, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ Ry(Ka, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ Hy(w0, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ jy(_0, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ $y(y0, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ By(k0, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ Ky(O0, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ Jy(P0, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ Wy(x0, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ Uy(S0, e));
  },
  ipv4(e) {
    return this.check(/* @__PURE__ */ qy(A0, e));
  },
  ipv6(e) {
    return this.check(/* @__PURE__ */ Zy(I0, e));
  },
  cidrv4(e) {
    return this.check(/* @__PURE__ */ Gy(T0, e));
  },
  cidrv6(e) {
    return this.check(/* @__PURE__ */ Vy(E0, e));
  },
  e164(e) {
    return this.check(/* @__PURE__ */ Yy(M0, e));
  },
  datetime(e) {
    return this.check(/* @__PURE__ */ Qy(d0, e));
  },
  date(e) {
    return this.check(/* @__PURE__ */ ek(f0, e));
  },
  time(e) {
    return this.check(/* @__PURE__ */ tk(p0, e));
  },
  duration(e) {
    return this.check(/* @__PURE__ */ rk(h0, e));
  }
});
function et(e) {
  return /* @__PURE__ */ Py(u0, e);
}
var Ft = /* @__PURE__ */ J("ZodStringFormat", (e, t) => {
  Mt.init(e, t), hh.init(e, t);
}), d0 = /* @__PURE__ */ J("ZodISODateTime", (e, t) => {
  z_.init(e, t), Ft.init(e, t);
}), f0 = /* @__PURE__ */ J("ZodISODate", (e, t) => {
  C_.init(e, t), Ft.init(e, t);
}), p0 = /* @__PURE__ */ J("ZodISOTime", (e, t) => {
  D_.init(e, t), Ft.init(e, t);
}), h0 = /* @__PURE__ */ J("ZodISODuration", (e, t) => {
  R_.init(e, t), Ft.init(e, t);
}), m0 = /* @__PURE__ */ J("ZodEmail", (e, t) => {
  w_.init(e, t), Ft.init(e, t);
}), v0 = /* @__PURE__ */ J("ZodGUID", (e, t) => {
  g_.init(e, t), Ft.init(e, t);
}), Ka = /* @__PURE__ */ J("ZodUUID", (e, t) => {
  b_.init(e, t), Ft.init(e, t);
}), g0 = /* @__PURE__ */ J("ZodURL", (e, t) => {
  A_.init(e, t), Ft.init(e, t);
}), b0 = /* @__PURE__ */ J("ZodEmoji", (e, t) => {
  I_.init(e, t), Ft.init(e, t);
}), w0 = /* @__PURE__ */ J("ZodNanoID", (e, t) => {
  T_.init(e, t), Ft.init(e, t);
}), _0 = /* @__PURE__ */ J("ZodCUID", (e, t) => {
  E_.init(e, t), Ft.init(e, t);
}), y0 = /* @__PURE__ */ J("ZodCUID2", (e, t) => {
  O_.init(e, t), Ft.init(e, t);
}), k0 = /* @__PURE__ */ J("ZodULID", (e, t) => {
  P_.init(e, t), Ft.init(e, t);
}), x0 = /* @__PURE__ */ J("ZodXID", (e, t) => {
  M_.init(e, t), Ft.init(e, t);
}), S0 = /* @__PURE__ */ J("ZodKSUID", (e, t) => {
  N_.init(e, t), Ft.init(e, t);
}), A0 = /* @__PURE__ */ J("ZodIPv4", (e, t) => {
  L_.init(e, t), Ft.init(e, t);
}), I0 = /* @__PURE__ */ J("ZodIPv6", (e, t) => {
  H_.init(e, t), Ft.init(e, t);
}), T0 = /* @__PURE__ */ J("ZodCIDRv4", (e, t) => {
  j_.init(e, t), Ft.init(e, t);
}), E0 = /* @__PURE__ */ J("ZodCIDRv6", (e, t) => {
  B_.init(e, t), Ft.init(e, t);
}), O0 = /* @__PURE__ */ J("ZodBase64", (e, t) => {
  W_.init(e, t), Ft.init(e, t);
}), P0 = /* @__PURE__ */ J("ZodBase64URL", (e, t) => {
  q_.init(e, t), Ft.init(e, t);
}), M0 = /* @__PURE__ */ J("ZodE164", (e, t) => {
  Z_.init(e, t), Ft.init(e, t);
}), N0 = /* @__PURE__ */ J("ZodJWT", (e, t) => {
  V_.init(e, t), Ft.init(e, t);
}), mh = /* @__PURE__ */ J("ZodNumber", (e, t) => {
  Gp.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ok(e, r, n, i), e.isFinite = !0;
}, /* @__PURE__ */ Dp({
  minValue: (e) => {
    const { minimum: t, exclusiveMinimum: r } = sn(e);
    return Math.max(t ?? Number.NEGATIVE_INFINITY, r ?? Number.NEGATIVE_INFINITY);
  },
  maxValue: (e) => {
    const { maximum: t, exclusiveMaximum: r } = sn(e);
    return Math.min(t ?? Number.POSITIVE_INFINITY, r ?? Number.POSITIVE_INFINITY);
  },
  isInt: (e) => {
    const { isInt: t, multipleOf: r } = sn(e);
    return !!t || !!r?.some(Number.isSafeInteger);
  },
  format: (e) => sn(e).format ?? null
}, {
  gt(e, t) {
    return this.check(/* @__PURE__ */ Dd(e, t));
  },
  gte(e, t) {
    return this.check(/* @__PURE__ */ Hl(e, t));
  },
  min(e, t) {
    return this.check(/* @__PURE__ */ Hl(e, t));
  },
  lt(e, t) {
    return this.check(/* @__PURE__ */ Cd(e, t));
  },
  lte(e, t) {
    return this.check(/* @__PURE__ */ Fl(e, t));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ Fl(e, t));
  },
  int(e) {
    return this.check(qd(e));
  },
  safe(e) {
    return this.check(qd(e));
  },
  positive(e) {
    return this.check(/* @__PURE__ */ Dd(0, e));
  },
  nonnegative(e) {
    return this.check(/* @__PURE__ */ Hl(0, e));
  },
  negative(e) {
    return this.check(/* @__PURE__ */ Cd(0, e));
  },
  nonpositive(e) {
    return this.check(/* @__PURE__ */ Fl(0, e));
  },
  multipleOf(e, t) {
    return this.check(/* @__PURE__ */ Rd(e, t));
  },
  step(e, t) {
    return this.check(/* @__PURE__ */ Rd(e, t));
  },
  finite() {
    return this;
  }
}));
function fi(e) {
  return /* @__PURE__ */ nk(mh, e);
}
var z0 = /* @__PURE__ */ J("ZodNumberFormat", (e, t) => {
  K_.init(e, t), mh.init(e, t);
});
function qd(e) {
  return /* @__PURE__ */ ik(z0, e);
}
var C0 = /* @__PURE__ */ J("ZodBoolean", (e, t) => {
  J_.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Pk(e, r, n, i);
});
function kn(e) {
  return /* @__PURE__ */ ok(C0, e);
}
var D0 = /* @__PURE__ */ J("ZodUnknown", (e, t) => {
  Y_.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Nk(e, r, n, i);
});
function Is() {
  return /* @__PURE__ */ ak(D0);
}
var R0 = /* @__PURE__ */ J("ZodNever", (e, t) => {
  X_.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Mk(e, r, n, i);
});
function L0(e) {
  return /* @__PURE__ */ sk(R0, e);
}
var F0 = /* @__PURE__ */ J("ZodArray", (e, t) => {
  el(), ty.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Lk(e, r, n, i), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ xs(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ xs(1, e));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ eh(e, t));
  },
  length(e, t) {
    return this.check(/* @__PURE__ */ th(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function Br(e, t) {
  return /* @__PURE__ */ wk(F0, e, t);
}
var H0 = /* @__PURE__ */ J("ZodObject", (e, t) => {
  el(), iy.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Fk(e, r, n, i), rw(e, "shape", (r) => r._zod.def.shape, !1);
}, {
  keyof() {
    return Ts(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(Cr(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(Cr(this._zod.def, { catchall: Is() }));
  },
  loose() {
    return this.clone(Cr(this._zod.def, { catchall: Is() }));
  },
  strict() {
    return this.clone(Cr(this._zod.def, { catchall: L0() }));
  },
  strip() {
    return this.clone(Cr(this._zod.def, { catchall: void 0 }));
  },
  extend(e) {
    return qb(this, e);
  },
  safeExtend(e) {
    return Zb(this, e);
  },
  merge(e) {
    return Gb(this, e);
  },
  pick(e) {
    return Wb(this, e);
  },
  omit(e) {
    return Ub(this, e);
  },
  partial(...e) {
    return vd(vh, this, e[0]);
  },
  exactPartial(...e) {
    return vd(gh, this, e[0], "exactPartial");
  },
  required(...e) {
    return Vb(bh, this, e[0]);
  }
});
function tr(e, t) {
  const r = {
    type: "object",
    shape: e ?? {},
    ...Oe(t)
  };
  return new H0(r);
}
var j0 = /* @__PURE__ */ J("ZodUnion", (e, t) => {
  oy.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Hk(e, r, n, i), e.options = t.options;
});
function $0(e, t) {
  return new j0({
    type: "union",
    options: e,
    ...Oe(t)
  });
}
var B0 = /* @__PURE__ */ J("ZodIntersection", (e, t) => {
  ay.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => jk(e, r, n, i);
});
function W0(e, t) {
  return new B0({
    type: "intersection",
    left: e,
    right: t
  });
}
var Zd = /* @__PURE__ */ J("ZodRecord", (e, t) => {
  el(), sy.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Bk(e, r, n, i), e.keyType = t.keyType, e.valueType = t.valueType;
});
function tl(e, t, r) {
  return !t || !t._zod ? new Zd({
    type: "record",
    keyType: et(),
    valueType: e,
    ...Oe(t)
  }) : new Zd({
    type: "record",
    keyType: e,
    valueType: t,
    ...Oe(r)
  });
}
var wc = /* @__PURE__ */ J("ZodEnum", (e, t) => {
  ly.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (n, i, o) => zk(e, n, i, o), e.enum = t.entries, e.options = [...e._zod.values];
  const r = new Set(Object.keys(t.entries));
  e.extract = (n, i) => {
    const o = {};
    for (const a of n) if (r.has(a)) o[a] = t.entries[a];
    else throw new Error(`Key ${a} not found in enum`);
    return new wc({
      ...t,
      checks: [],
      ...Oe(i),
      entries: o
    });
  }, e.exclude = (n, i) => {
    const o = { ...t.entries };
    for (const a of n) if (r.has(a)) delete o[a];
    else throw new Error(`Key ${a} not found in enum`);
    return new wc({
      ...t,
      checks: [],
      ...Oe(i),
      entries: o
    });
  };
});
function Ts(e, t) {
  const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
  return new wc({
    type: "enum",
    entries: r,
    ...Oe(t)
  });
}
var U0 = /* @__PURE__ */ J("ZodLiteral", (e, t) => {
  cy.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ck(e, r, n, i), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
    if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
    return t.values[0];
  } });
});
function _c(e, t) {
  return new U0({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...Oe(t)
  });
}
var q0 = /* @__PURE__ */ J("ZodTransform", (e, t) => {
  el(), uy.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Rk(e, r, n, i), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new Rp(e.constructor.name);
    r.addIssue = (o) => {
      if (typeof o == "string") r.issues.push(Ta(o, r.value, t));
      else {
        const a = o;
        a.fatal && (a.continue = !1), a.code ?? (a.code = "custom"), "input" in a || (a.input = r.value), a.inst ?? (a.inst = e), r.issues.push(Ta(a));
      }
    };
    const i = t.transform(r.value, r);
    return i instanceof Promise ? i.then((o) => (r.value = o, r)) : (r.value = i, r);
  };
});
function Z0(e) {
  return new q0({
    type: "transform",
    transform: e
  });
}
var vh = /* @__PURE__ */ J("ZodOptional", (e, t) => {
  Jp.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => ph(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Gd(e) {
  return new vh({
    type: "optional",
    innerType: e
  });
}
var gh = /* @__PURE__ */ J("ZodExactOptional", (e, t) => {
  dy.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => ph(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function G0(e) {
  return new gh({
    type: "optional",
    innerType: e
  });
}
var V0 = /* @__PURE__ */ J("ZodNullable", (e, t) => {
  fy.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Wk(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Vd(e) {
  return new V0({
    type: "nullable",
    innerType: e
  });
}
var K0 = /* @__PURE__ */ J("ZodDefault", (e, t) => {
  py.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => qk(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function J0(e, t) {
  return new K0({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Pp(t);
    }
  });
}
var Y0 = /* @__PURE__ */ J("ZodPrefault", (e, t) => {
  hy.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Zk(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function X0(e, t) {
  return new Y0({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Pp(t);
    }
  });
}
var bh = /* @__PURE__ */ J("ZodNonOptional", (e, t) => {
  my.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Uk(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Q0(e, t) {
  return new bh({
    type: "nonoptional",
    innerType: e,
    ...Oe(t)
  });
}
var e1 = /* @__PURE__ */ J("ZodCatch", (e, t) => {
  vy.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Gk(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function t1(e, t) {
  return new e1({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : iw(t)
  });
}
var r1 = /* @__PURE__ */ J("ZodPipe", (e, t) => {
  gy.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Vk(e, r, n, i), e.in = t.in, e.out = t.out;
});
function Kd(e, t) {
  return new r1({
    type: "pipe",
    in: e,
    out: t
  });
}
var n1 = /* @__PURE__ */ J("ZodReadonly", (e, t) => {
  by.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Kk(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function i1(e) {
  return new n1({
    type: "readonly",
    innerType: e
  });
}
var o1 = /* @__PURE__ */ J("ZodCustom", (e, t) => {
  wy.init(e, t), Lt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Dk(e, r, n, i);
});
function a1(e, t = {}) {
  return /* @__PURE__ */ _k(o1, e, t);
}
function s1(e, t) {
  return /* @__PURE__ */ yk(e, t);
}
var l1 = [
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
], c1 = [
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
], u1 = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
], d1 = [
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
function yc(e) {
  return c1.find((t) => t.id === e) || null;
}
function wh(e) {
  if (!e || e.length > 1024 || e.startsWith("/") || e.endsWith("/") || /[\u0000-\u001f\u007f\\]/.test(e) || /^[A-Za-z]:/.test(e)) return !1;
  for (const t of e.split("/"))
    if (!t || t === "." || t === ".." || new TextEncoder().encode(t).length > 255) return !1;
  return !0;
}
var Zn = et().refine((e) => wh(e), { message: "Path must be a safe relative package path." }).refine((e) => e.startsWith("app/"), { message: "Application paths must be under app/." }), _h = tr({
  html: Zn.optional(),
  module: Zn.optional(),
  worker: Zn.optional(),
  variant: tl(et().min(1).max(64), tr({
    html: Zn.optional(),
    module: Zn.optional()
  })).optional()
}).refine((e) => !!(e.html || e.module || e.worker || e.variant && Object.keys(e.variant).length), { message: "Entry must define html, module, worker or at least one variant." }), f1 = tr({
  format: _c("hmng"),
  formatVersion: fi().int().min(1),
  id: et().regex(/^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/, "Invalid application id.").min(3).max(128),
  name: et().min(1).max(60),
  version: et().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, "Invalid semantic version."),
  description: et().max(200).optional(),
  author: et().max(80).optional(),
  license: et().max(40).optional(),
  homepage: et().url().optional(),
  icon: Zn.optional(),
  category: Ts(u1).optional(),
  createdAt: et().optional(),
  entry: _h,
  runtimes: Br(et().min(1).max(48)).min(1),
  requiredRuntimes: Br(et().min(1).max(48)).optional(),
  window: tr({
    width: fi().int().min(160).max(8192).optional(),
    height: fi().int().min(160).max(8192).optional(),
    minWidth: fi().int().min(120).max(8192).optional(),
    minHeight: fi().int().min(120).max(8192).optional(),
    resizable: kn().optional()
  }).optional(),
  permissions: Br(Ts(l1)).default([]),
  network: tr({ allowedHosts: Br(et().min(1).max(253)).max(64).optional() }).optional(),
  capabilities: tr({ wasm: tr({
    gc: kn().optional(),
    simd: kn().optional(),
    threads: kn().optional(),
    exceptions: kn().optional(),
    componentModel: kn().optional()
  }).optional() }).optional(),
  compatibility: tr({ minRuntime: et().optional() }).optional(),
  imports: tl(et().min(1).max(120), et().min(1).max(120)).optional(),
  dependencies: Br(tr({
    name: et().min(1).max(120),
    version: et().max(60).optional(),
    shared: kn().optional(),
    bundled: kn().optional()
  })).optional(),
  source: tr({
    languages: Br(et()).optional(),
    adapters: Br(et()).optional()
  }).optional(),
  build: tr({
    compiler: et().optional(),
    compilerVersion: et().optional(),
    builtAt: et().optional()
  }).optional(),
  signature: tr({ path: Zn.or(_c("META-INF/signature.json")).optional() }).optional(),
  update: tr({
    feed: et().optional(),
    channel: et().optional()
  }).optional()
}).catchall(Is()), p1 = tr({
  id: et().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/, "Invalid module id."),
  type: Ts(d1),
  path: Zn,
  language: et().max(40).optional(),
  entry: kn().optional(),
  dependencies: Br(et().min(1).max(120)).optional(),
  features: tl(et(), kn()).optional(),
  integrity: et().regex(/^sha256-[0-9a-f]{64}$/).optional()
}).catchall(Is()), h1 = tr({
  path: Zn,
  mediaType: et().min(1).max(120),
  size: fi().int().min(0).optional()
}), m1 = tr({
  format: fi().int().min(1),
  entry: _h,
  modules: Br(p1).default([]),
  assets: Br(h1).default([]),
  packages: Br(et().min(1)).default([])
}), v1 = tr({
  algorithm: _c("sha256"),
  files: tl(et(), tr({
    size: fi().int().min(0),
    sha256: et().regex(/^[0-9a-f]{64}$/)
  }))
});
function g1(e) {
  const t = f1.safeParse(e);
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
  return os(r.entry).length || n.push("entry: no entry path found."), r.icon && !r.icon.startsWith("app/") && n.push("icon: must be under app/."), r.signature?.path && !r.signature.path.startsWith("META-INF/") && n.push("signature.path: must be under META-INF/."), {
    ok: n.length === 0,
    manifest: n.length ? void 0 : r,
    errors: n
  };
}
function os(e) {
  const t = [];
  if (e.html && t.push(e.html), e.module && t.push(e.module), e.worker && t.push(e.worker), e.variant) for (const r of Object.values(e.variant))
    r.html && t.push(r.html), r.module && t.push(r.module);
  return Array.from(new Set(t));
}
function rl(e) {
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
function b1(e) {
  const t = e.toLowerCase();
  if (/^(text\/|application\/(json|xml|javascript|x-javascript))/.test(t)) return !0;
  if (t.includes("/")) return t === "image/svg+xml";
  const r = rl(t);
  return /^(text\/|application\/(json|xml|javascript))/.test(r) || r === "image/svg+xml";
}
var w1 = new TextEncoder(), _1 = new TextDecoder("utf-8", { fatal: !1 });
function Jd(e) {
  return w1.encode(e);
}
function an(e) {
  return _1.decode(e);
}
function y1(e) {
  let t = "";
  for (let r = 0; r < e.length; r++) t += e[r].toString(16).padStart(2, "0");
  return t;
}
function Ea(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode.apply(null, Array.from(e.subarray(n, n + 32768)));
  return btoa(t);
}
function Es(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++) r[n] = t.charCodeAt(n);
  return r;
}
var wT = (() => {
  const e = /* @__PURE__ */ new Uint32Array(256);
  for (let t = 0; t < 256; t++) {
    let r = t;
    for (let n = 0; n < 8; n++) r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
    e[t] = r >>> 0;
  }
  return e;
})();
async function Yd(e) {
  const t = globalThis.crypto?.subtle;
  if (!t) throw new le("HMNG_INTEGRITY", "SHA-256 is not available in this environment.");
  const r = new Uint8Array(e.byteLength);
  r.set(e);
  const n = await t.digest("SHA-256", r.buffer);
  return y1(new Uint8Array(n));
}
function k1(e, t = "path") {
  if (!wh(e)) throw new le("HMNG_UNSAFE_PATH", `Unsafe ${t}: "${e}".`);
}
function Xd(e) {
  const t = [];
  for (const r of e.replace(/\\/g, "/").split("/"))
    if (!(!r || r === "."))
      if (r === "..") {
        if (!t.length) return "";
        t.pop();
      } else t.push(r);
  return t.join("/");
}
function yh(e, t) {
  if (t.startsWith("/")) return Xd("app/" + t.replace(/^\/+/, ""));
  const r = e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "";
  return Xd(r ? `${r}/${t}` : t);
}
function Qd(e) {
  return String(e).replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
function x1(e, t) {
  const r = (o) => {
    const [a] = String(o).split(/[+-]/);
    return a.split(".").map((l) => Number.parseInt(l, 10) || 0);
  }, n = r(e), i = r(t);
  for (let o = 0; o < 3; o++) {
    const a = (n[o] || 0) - (i[o] || 0);
    if (a !== 0) return a > 0 ? 1 : -1;
  }
  return 0;
}
var Dr = Uint8Array, xo = Uint16Array, S1 = Int32Array, kh = new Dr([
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
]), xh = new Dr([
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
]), A1 = new Dr([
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
]), Sh = function(e, t) {
  for (var r = new xo(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
  for (var i = new S1(r[30]), n = 1; n < 30; ++n) for (var o = r[n]; o < r[n + 1]; ++o) i[o] = o - r[n] << 5 | n;
  return {
    b: r,
    r: i
  };
}, Ah = Sh(kh, 2), Ih = Ah.b, I1 = Ah.r;
Ih[28] = 258, I1[258] = 28;
var Th = Sh(xh, 0), T1 = Th.b, _T = Th.r, kc = new xo(32768);
for (var Et = 0; Et < 32768; ++Et) {
  var ai = (Et & 43690) >> 1 | (Et & 21845) << 1;
  ai = (ai & 52428) >> 2 | (ai & 13107) << 2, ai = (ai & 61680) >> 4 | (ai & 3855) << 4, kc[Et] = ((ai & 65280) >> 8 | (ai & 255) << 8) >> 1;
}
var ha = (function(e, t, r) {
  for (var n = e.length, i = 0, o = new xo(t); i < n; ++i) e[i] && ++o[e[i] - 1];
  var a = new xo(t);
  for (i = 1; i < t; ++i) a[i] = a[i - 1] + o[i - 1] << 1;
  var l;
  if (r) {
    l = new xo(1 << t);
    var c = 15 - t;
    for (i = 0; i < n; ++i) if (e[i])
      for (var u = i << 4 | e[i], d = t - e[i], f = a[e[i] - 1]++ << d, v = f | (1 << d) - 1; f <= v; ++f) l[kc[f] >> c] = u;
  } else
    for (l = new xo(n), i = 0; i < n; ++i) e[i] && (l[i] = kc[a[e[i] - 1]++] >> 15 - e[i]);
  return l;
}), za = new Dr(288);
for (var Et = 0; Et < 144; ++Et) za[Et] = 8;
for (var Et = 144; Et < 256; ++Et) za[Et] = 9;
for (var Et = 256; Et < 280; ++Et) za[Et] = 7;
for (var Et = 280; Et < 288; ++Et) za[Et] = 8;
var Eh = new Dr(32);
for (var Et = 0; Et < 32; ++Et) Eh[Et] = 5;
var E1 = /* @__PURE__ */ ha(za, 9, 1), O1 = /* @__PURE__ */ ha(Eh, 5, 1), jl = function(e) {
  for (var t = e[0], r = 1; r < e.length; ++r) e[r] > t && (t = e[r]);
  return t;
}, rn = function(e, t, r) {
  var n = t / 8 | 0;
  return (e[n] | e[n + 1] << 8) >> (t & 7) & r;
}, $l = function(e, t) {
  var r = t / 8 | 0;
  return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (t & 7);
}, P1 = function(e) {
  return (e + 7) / 8 | 0;
}, bu = function(e, t, r) {
  return (t == null || t < 0) && (t = 0), (r == null || r > e.length) && (r = e.length), new Dr(e.subarray(t, r));
}, M1 = [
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
], zr = function(e, t, r) {
  var n = new Error(t || M1[e]);
  if (n.code = e, Error.captureStackTrace && Error.captureStackTrace(n, zr), !r) throw n;
  return n;
}, N1 = function(e, t, r, n) {
  var i = e.length, o = n ? n.length : 0, a = i * 8, l = !r, c = t.i, u = l || c != 2, d = t.f || 0, f = t.p || 0, v = t.b || 0, p = t.l, h = t.d, g = t.m, b = t.n;
  if (!i || d && !p) return l ? new Dr(0) : r.subarray(0, t.b || 0);
  l && (r = new Dr(i * 3));
  var S = function(st) {
    var Ke = r.length;
    if (st > Ke) {
      var lt = new Dr(Math.max(Ke * 2, st));
      lt.set(r), r = lt;
    }
  };
  do {
    if (!p) {
      d = rn(e, f, 1);
      var I = rn(e, f + 1, 3);
      if (f += 3, I)
        if (I == 1) p = E1, h = O1, g = 9, b = 5;
        else if (I == 2) {
          var E = rn(e, f, 31) + 257, T = rn(e, f + 10, 15) + 4, N = E + rn(e, f + 5, 31) + 1;
          f += 14;
          for (var D = new Dr(N), W = new Dr(19), Z = 0; Z < T; ++Z) W[A1[Z]] = rn(e, f + Z * 3, 7);
          f += T * 3;
          for (var ue = jl(W), ie = (1 << ue) - 1, U = ha(W, ue, 1), Z = 0; Z < N; ) {
            var ke = U[rn(e, f, ie)];
            f += ke & 15;
            var k = ke >> 4;
            if (k < 16) D[Z++] = k;
            else {
              var de = 0, Pe = 0;
              for (k == 16 ? (Pe = 3 + rn(e, f, 3), f += 2, de = D[Z - 1]) : k == 17 ? (Pe = 3 + rn(e, f, 7), f += 3) : k == 18 && (Pe = 11 + rn(e, f, 127), f += 7); Pe--; ) D[Z++] = de;
            }
          }
          var ze = D.subarray(0, E), Re = D.subarray(E);
          g = jl(ze), b = jl(Re), p = ha(ze, g, 1), h = ha(Re, b, 1);
        } else zr(1);
      else {
        var k = P1(f) + 4, y = e[k - 4] | e[k - 3] << 8, _ = k + y;
        if (_ > i) {
          c && zr(0);
          break;
        }
        u && S(v + y), r.set(e.subarray(k, Math.min(_, k + r.length - v)), v), t.b = v += y, t.p = f = _ * 8, t.f = d;
        continue;
      }
      if (f > a) {
        c && zr(0);
        break;
      }
    }
    u && S(v + 131072);
    for (var $ = (1 << g) - 1, be = (1 << b) - 1, ne = f; ; ne = f) {
      var de = p[$l(e, f) & $], ce = de >> 4;
      if (f += de & 15, f > a) {
        c && zr(0);
        break;
      }
      if (de || zr(2), ce < 256) r[v++] = ce;
      else if (ce == 256) {
        ne = f, p = null;
        break;
      } else {
        var xe = ce - 254;
        if (ce > 264) {
          var Z = ce - 257, pe = kh[Z];
          xe = rn(e, f, (1 << pe) - 1) + Ih[Z], f += pe;
        }
        var Ae = h[$l(e, f) & be], De = Ae >> 4;
        Ae || zr(3), f += Ae & 15;
        var Re = T1[De];
        if (De > 3) {
          var pe = xh[De];
          Re += $l(e, f) & (1 << pe) - 1, f += pe;
        }
        if (f > a) {
          c && zr(0);
          break;
        }
        u && S(v + 131072);
        var $e = v + xe;
        if (v < Re) {
          var Ve = o - Re, Qe = Math.min(Re, $e);
          for (Ve + v < 0 && zr(3); v < Qe; ++v) r[v] = n[Ve + v];
        }
        for (; v < $e; ++v) r[v] = r[v - Re];
      }
    }
    t.l = p, t.p = ne, t.b = v, t.f = d, p && (d = 1, t.m = g, t.d = h, t.n = b);
  } while (!d && (u || v < r.length));
  return v != r.length && l ? bu(r, 0, v) : r.subarray(0, v);
}, z1 = /* @__PURE__ */ new Dr(0), In = function(e, t) {
  return e[t] | e[t + 1] << 8;
}, Ur = function(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, ma = function(e, t) {
  return Ur(e, t) + Ur(e, t + 4) * 4294967296;
};
function C1(e, t) {
  return N1(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var xc = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), D1 = 0;
try {
  xc.decode(z1, { stream: !0 }), D1 = 1;
} catch {
}
var R1 = function(e) {
  for (var t = "", r = 0; ; ) {
    var n = e[r++], i = (n > 127) + (n > 223) + (n > 239);
    if (r + i > e.length) return {
      s: t,
      r: bu(e, r - 1)
    };
    i ? i == 3 ? (n = ((n & 15) << 18 | (e[r++] & 63) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) - 65536, t += String.fromCharCode(55296 | n >> 10, 56320 | n & 1023)) : i & 1 ? t += String.fromCharCode((n & 31) << 6 | e[r++] & 63) : t += String.fromCharCode((n & 15) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) : t += String.fromCharCode(n);
  }
};
function ef(e, t) {
  if (t) {
    for (var r = "", n = 0; n < e.length; n += 16384) r += String.fromCharCode.apply(null, e.subarray(n, n + 16384));
    return r;
  } else {
    if (xc) return xc.decode(e);
    var i = R1(e), o = i.s, r = i.r;
    return r.length && zr(8), o;
  }
}
var L1 = function(e, t) {
  return t + 30 + In(e, t + 26) + In(e, t + 28);
}, F1 = function(e, t, r) {
  return t ? ef(e) : r ? r(e) : ef(e, !0);
}, H1 = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
}, j1 = function(e, t, r) {
  var n = In(e, t + 28), i = In(e, t + 30), o = F1(e.subarray(t + 46, t + 46 + n), In(e, t + 8) & 2048, r), a = t + 46 + n, l = $1(e, a, i, Ur(e, t + 20), Ur(e, t + 24), Ur(e, t + 42)), c = l[0], u = l[1], d = l[2];
  return [
    In(e, t + 10),
    H1(Ur(e, t + 12)),
    c,
    u,
    o,
    a + i + In(e, t + 32),
    Ur(e, t + 38),
    d
  ];
}, $1 = function(e, t, r, n, i, o) {
  var a = n == 4294967295, l = i == 4294967295, c = o == 4294967295, u = t + r;
  if (a + l + c) {
    for (; t + 4 < u; t += 4 + In(e, t + 2)) if (In(e, t) == 1) return [
      a ? ma(e, t + 4 + 8 * l) : n,
      l ? ma(e, t + 4) : i,
      c ? ma(e, t + 4 + 8 * (l + a)) : o,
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
function B1(e, t) {
  for (var r = /* @__PURE__ */ Object.create(null), n = e.length, i = n - 22; Ur(e, i) != 101010256; --i) (i < 0 || n - i > 65558) && zr(13);
  var o = In(e, i + 8), a = Ur(e, i + 16);
  if (Ur(e, i - 20) == 117853008) {
    var l = ma(e, i - 12);
    Ur(e, l) == 101075792 && (o = Ur(e, l + 32), a = ma(e, l + 48));
  }
  if (!o) return r;
  for (var c = t && t.filter, u = t && t.filenameDecoder, d = 0; d < o; ++d) {
    var f = j1(e, a, u), v = f[0], p = f[1], h = f[2], g = f[3], b = f[4], S = f[5], I = f[6], k = L1(e, f[7]);
    a = S, (a > n || k + h > n || v == 8 && g > h * 1032) && zr(13), (!c || c({
      name: b,
      compression: v,
      mtime: p,
      attrs: I,
      size: h,
      originalSize: g
    })) && (v ? v == 8 ? r[b] = C1(e.subarray(k, k + h), { out: new Dr(g) }) : zr(14, "unknown compression type " + v) : r[b] = bu(e, k, k + h));
  }
  return r;
}
var wu = {
  maxEntries: 4096,
  maxFileSize: 134217728,
  maxTotalSize: 402653184,
  maxRatio: 200,
  maxPackageSize: 536870912,
  maxManifestSize: 2097152
}, W1 = 101010256, U1 = 33639248, q1 = 67324752;
function Ir(e, t) {
  return e.getUint16(t, !0);
}
function si(e, t) {
  return e.getUint32(t, !0);
}
function Z1(e, t = wu) {
  if (!(e instanceof Uint8Array)) throw new le("HMNG_BAD_ZIP", "The package is not a byte buffer.");
  if (e.length < 22) throw new le("HMNG_BAD_ZIP", "The file is too small to be an HMNG package.");
  if (e.length > t.maxPackageSize) throw new le("HMNG_TOO_LARGE", `The package is ${(e.length / 1048576).toFixed(1)} MB; the limit is ${Math.round(t.maxPackageSize / 1048576)} MB.`);
  const r = new DataView(e.buffer, e.byteOffset, e.byteLength), n = Math.max(0, e.length - 65557);
  let i = -1;
  for (let S = e.length - 22; S >= n; S--) if (r.getUint32(S, !0) === W1) {
    const I = Ir(r, S + 20);
    if (S + 22 + I === e.length) {
      i = S;
      break;
    }
  }
  if (i < 0) throw new le("HMNG_BAD_ZIP", "The file is not a ZIP-compatible HMNG package.");
  const o = Ir(r, i + 4), a = Ir(r, i + 6), l = Ir(r, i + 8), c = Ir(r, i + 10), u = si(r, i + 12), d = si(r, i + 16);
  if (o !== 0 || a !== 0 || l !== c) throw new le("HMNG_BAD_ZIP", "Multi-disk archives are not supported.");
  if (c === 65535 || d === 4294967295 || u === 4294967295) throw new le("HMNG_BAD_ZIP", "ZIP64 archives are not supported. Rebuild the package without ZIP64.");
  if (c > t.maxEntries) throw new le("HMNG_TOO_LARGE", `The package has ${c} entries; the limit is ${t.maxEntries}.`);
  if (d + u > i) throw new le("HMNG_BAD_ZIP", "The ZIP central directory is outside the file.");
  const f = [], v = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let h = d, g = 0;
  const b = new TextDecoder("utf-8", { fatal: !0 });
  for (let S = 0; S < c; S++) {
    if (h + 46 > e.length || si(r, h) !== U1) throw new le("HMNG_BAD_ZIP", "The ZIP central directory is damaged.");
    const I = Ir(r, h + 8), k = Ir(r, h + 10), y = si(r, h + 16), _ = si(r, h + 20), E = si(r, h + 24), T = Ir(r, h + 28), N = Ir(r, h + 30), D = Ir(r, h + 32), W = si(r, h + 42);
    if (h + 46 + T + N + D > e.length) throw new le("HMNG_BAD_ZIP", "The ZIP central directory entry is truncated.");
    let Z;
    try {
      Z = b.decode(e.subarray(h + 46, h + 46 + T));
    } catch {
      throw new le("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (I & 1) throw new le("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${Z}".`);
    if (k !== 0 && k !== 8) throw new le("HMNG_UNSUPPORTED_METHOD", `Unsupported compression method ${k} for "${Z}".`);
    if (_ === 4294967295 || E === 4294967295 || W === 4294967295) throw new le("HMNG_BAD_ZIP", "ZIP64 entries are not supported.");
    if (k1(Z, "archive entry path"), v.has(Z)) throw new le("HMNG_DUPLICATE_ENTRY", `Duplicate archive entry: "${Z}".`);
    const ue = Z.toLowerCase();
    if (p.has(ue)) throw new le("HMNG_DUPLICATE_ENTRY", `Archive entries differ only by case: "${Z}".`);
    if (v.add(Z), p.add(ue), E > t.maxFileSize) throw new le("HMNG_TOO_LARGE", `Entry "${Z}" is too large (${E} bytes).`);
    if (_ > e.length) throw new le("HMNG_BAD_ZIP", `Entry "${Z}" has an invalid compressed size.`);
    if (k !== 0 && E > 0) {
      const ze = E / Math.max(_, 1);
      if (ze > t.maxRatio) throw new le("HMNG_TOO_LARGE", `Entry "${Z}" exceeds the maximum compression ratio (${Math.round(ze)}:1).`);
    }
    if (g += E, g > t.maxTotalSize) throw new le("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
    if (W + 30 > e.length || si(r, W) !== q1) throw new le("HMNG_BAD_ZIP", `The local header for "${Z}" is damaged.`);
    const ie = Ir(r, W + 6), U = Ir(r, W + 8), ke = Ir(r, W + 26), de = Ir(r, W + 28);
    if (ie & 1) throw new le("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${Z}".`);
    if (U !== k) throw new le("HMNG_BAD_ZIP", `Compression method mismatch for "${Z}".`);
    if (W + 30 + ke + de > e.length) throw new le("HMNG_BAD_ZIP", `The local header for "${Z}" is truncated.`);
    let Pe;
    try {
      Pe = b.decode(e.subarray(W + 30, W + 30 + ke));
    } catch {
      throw new le("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (Pe !== Z) throw new le("HMNG_BAD_ZIP", `Local and central entry names differ for "${Z}".`);
    if (W + 30 + ke + de + _ > e.length) throw new le("HMNG_BAD_ZIP", `Entry "${Z}" data extends past the end of the file.`);
    f.push({
      name: Z,
      flags: I,
      method: k,
      crc32: y,
      compressedSize: _,
      uncompressedSize: E,
      localHeaderOffset: W
    }), h += 46 + T + N + D;
  }
  return {
    entries: f,
    totalUncompressed: g
  };
}
function G1(e, t, r = wu) {
  let n;
  try {
    n = B1(e);
  } catch (o) {
    throw new le("HMNG_BAD_ZIP", `The package could not be decompressed: ${o instanceof Error ? o.message : String(o)}`);
  }
  if (Object.keys(n).length !== t.entries.length) throw new le("HMNG_BAD_ZIP", "The archive entry count changed while reading.");
  let i = 0;
  for (const o of t.entries) {
    const a = n[o.name];
    if (!(a instanceof Uint8Array)) throw new le("HMNG_BAD_ZIP", `Entry "${o.name}" is missing after extraction.`);
    if (a.byteLength !== o.uncompressedSize) throw new le("HMNG_BAD_ZIP", `Entry "${o.name}" has an unexpected size.`);
    if (i += a.byteLength, i > r.maxTotalSize) throw new le("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
  }
  return n;
}
var V1 = /^(mimetype|hmng\.json|integrity\.json|index\/.*|META-INF\/.*|app\/.*)$/;
function Os(e) {
  if (Array.isArray(e)) return e.map(Os);
  if (e && typeof e == "object") {
    const t = {};
    for (const r of Object.keys(e).sort()) {
      const n = e[r];
      n !== void 0 && (t[r] = Os(n));
    }
    return t;
  }
  return e;
}
function K1(e, t) {
  return JSON.stringify(Os(e)) === JSON.stringify(Os(t));
}
async function lo(e, t = {}) {
  const r = {
    ...wu,
    ...t.limits || {}
  }, n = Z1(e, r), i = n.entries.map((U) => U.name);
  if (i[0] !== "mimetype") throw new le("HMNG_BAD_MIMETYPE", 'The first archive entry must be "mimetype".');
  if (n.entries[0].method !== 0) throw new le("HMNG_BAD_MIMETYPE", 'The "mimetype" entry must be stored without compression.');
  for (const U of i) if (!V1.test(U)) throw new le("HMNG_UNKNOWN_ENTRY", `Unknown top-level entry in package: "${U}".`);
  if (!i.includes("hmng.json")) throw new le("HMNG_MISSING_ENTRY", 'The package is missing "hmng.json".');
  if (!i.includes("index/modules.json")) throw new le("HMNG_MISSING_ENTRY", 'The package is missing "index/modules.json".');
  if (!i.includes("integrity.json")) throw new le("HMNG_MISSING_ENTRY", 'The package is missing "integrity.json".');
  const o = G1(e, n, r), a = o.mimetype;
  if (an(a) !== "application/x-hummingos-package") throw new le("HMNG_BAD_MIMETYPE", 'The "mimetype" entry does not match the HMNG media type.');
  const l = o["hmng.json"];
  if (l.byteLength > r.maxManifestSize) throw new le("HMNG_TOO_LARGE", "The manifest is larger than the allowed limit.");
  let c;
  try {
    c = JSON.parse(an(l));
  } catch (U) {
    throw new le("HMNG_MANIFEST_INVALID", `"hmng.json" is not valid JSON: ${U instanceof Error ? U.message : String(U)}`);
  }
  if (!c || typeof c != "object" || Array.isArray(c)) throw new le("HMNG_MANIFEST_INVALID", "The manifest must be a JSON object.");
  const u = Number(c.formatVersion);
  if (Number.isFinite(u) && u > 1) throw new le("HMNG_UNSUPPORTED_VERSION", `Unsupported HMNG format version ${u}. This runtime supports version 1.`);
  const d = g1(c);
  if (!d.ok || !d.manifest) throw new le("HMNG_MANIFEST_INVALID", `The manifest is not valid: ${d.errors.join("; ")}`);
  const f = d.manifest;
  for (const U of os(f.entry)) if (!o[U]) throw new le("HMNG_MISSING_ENTRY", `The entry file is missing: "${U}".`);
  if (f.icon && !o[f.icon]) throw new le("HMNG_MISSING_ENTRY", `The icon file is missing: "${f.icon}".`);
  const v = o["index/modules.json"];
  let p;
  try {
    p = JSON.parse(an(v));
  } catch (U) {
    throw new le("HMNG_INDEX_INVALID", `"index/modules.json" is not valid JSON: ${U instanceof Error ? U.message : String(U)}`);
  }
  const h = m1.safeParse(p);
  if (!h.success) throw new le("HMNG_INDEX_INVALID", `The module index is not valid: ${h.error.issues.map((U) => U.message).join("; ")}`);
  const g = h.data;
  if (!K1(g.entry, f.entry)) throw new le("HMNG_INDEX_INVALID", "The module index entry does not match the manifest entry.");
  const b = /* @__PURE__ */ new Set();
  for (const U of g.modules) {
    if (b.has(U.id)) throw new le("HMNG_INDEX_INVALID", `Duplicate module id in the index: "${U.id}".`);
    if (b.add(U.id), !o[U.path]) throw new le("HMNG_INDEX_INVALID", `Index module file is missing: "${U.path}".`);
  }
  for (const U of g.assets) if (!o[U.path]) throw new le("HMNG_INDEX_INVALID", `Index asset file is missing: "${U.path}".`);
  const S = new Set(os(g.entry));
  for (const U of os(f.entry)) if (!S.has(U)) throw new le("HMNG_INDEX_INVALID", `The index does not list the entry file "${U}".`);
  const I = new Set(g.packages);
  for (const U of Object.keys(f.imports || {})) if (!I.has(U)) throw new le("HMNG_INDEX_INVALID", `The index packages list must include "${U}".`);
  const k = o["integrity.json"];
  let y;
  try {
    y = JSON.parse(an(k));
  } catch (U) {
    throw new le("HMNG_INTEGRITY", `"integrity.json" is not valid JSON: ${U instanceof Error ? U.message : String(U)}`);
  }
  const _ = v1.safeParse(y);
  if (!_.success) throw new le("HMNG_INTEGRITY", "The integrity record is not valid.");
  const E = _.data, T = i.filter((U) => U !== "mimetype" && U !== "integrity.json" && !U.startsWith("META-INF/"));
  for (const U of T) {
    const ke = E.files[U];
    if (!ke) throw new le("HMNG_INTEGRITY", `No integrity record for "${U}".`);
    const de = o[U];
    if (ke.size !== de.byteLength) throw new le("HMNG_INTEGRITY", `Size mismatch for "${U}".`);
    if (await Yd(de) !== ke.sha256) throw new le("HMNG_INTEGRITY", `Checksum mismatch for "${U}". The package is corrupted or was changed.`);
  }
  for (const U of Object.keys(E.files)) if (!T.includes(U)) throw new le("HMNG_INTEGRITY", `The integrity record lists an unexpected file "${U}".`);
  const N = await Yd(k), D = [];
  let W = !1, Z = null, ue, ie;
  if (f.signature) {
    W = !0;
    const U = f.signature.path || "META-INF/signature.json", ke = o[U];
    if (!ke) throw new le("HMNG_SIGNATURE_INVALID", `The signature file "${U}" is missing.`);
    let de;
    try {
      de = JSON.parse(an(ke));
    } catch {
      throw new le("HMNG_SIGNATURE_INVALID", "The signature file is not valid JSON.");
    }
    if (de.algorithm !== "Ed25519") throw new le("HMNG_SIGNATURE_INVALID", `Unsupported signature algorithm "${String(de.algorithm)}".`);
    if (!de.publicKey || !de.signature) throw new le("HMNG_SIGNATURE_INVALID", "The signature record is incomplete.");
    if (ue = typeof de.publisher == "string" ? de.publisher : void 0, ie = typeof de.keyId == "string" ? de.keyId : void 0, t.verifySignature !== !1) {
      const Pe = globalThis.crypto?.subtle;
      let ze = null;
      try {
        if (!Pe) throw new Error("WebCrypto is not available.");
        const Re = Es(de.publicKey), $ = Es(de.signature), be = await Pe.importKey("raw", Re, { name: "Ed25519" }, !1, ["verify"]);
        ze = await Pe.verify("Ed25519", be, $, k);
      } catch (Re) {
        const $ = Re instanceof Error ? Re.message : String(Re);
        if (/not supported|unsupported|NotSupported|unrecognized|invalid algorithm|unknown/i.test($) || !Pe)
          ze = null, D.push("Ed25519 signature verification is not supported by this browser. The package is signed but its publisher could not be verified here.");
        else throw new le("HMNG_SIGNATURE_INVALID", `The package signature is not valid: ${$}`);
      }
      if (ze === !1) throw new le("HMNG_SIGNATURE_INVALID", "The package signature is not valid.");
      Z = ze;
    }
  }
  return {
    manifest: f,
    files: o,
    moduleIndex: g,
    integrity: E,
    contentHash: N,
    signed: W,
    signatureValid: Z,
    publisher: ue,
    keyId: ie,
    warnings: D
  };
}
var _u = [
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
    description: "Play games online or offline from the game CDN",
    icon: "./assets/apps/Games/img/icon.png",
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
], Oh = new Set(_u.map((e) => e.id)), yu = [
  "browser",
  "files",
  "editor",
  "console"
], Ph = [
  "browser",
  "files",
  "console",
  "games",
  "settings"
], J1 = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
];
function Mh(e) {
  return e.runtime === "builtin" && e.component ? e.id === "browser" ? "HummingWeb" : e.component.charAt(0).toUpperCase() + e.component.slice(1) : e.id.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app";
}
function Ps(e, t = !1) {
  if (!e) return "";
  const r = e.icon || e.iconFallback || `./assets/apps/${Mh(e)}/img/icon.png`;
  return t && e.runtime === "builtin" && /\/icon\.png$/i.test(r) ? r.replace(/\/icon\.png$/i, "/icon-humming.png") : r;
}
function Nh(e) {
  if (!e) return "";
  const t = e.icon || e.iconFallback || `./assets/apps/${Mh(e)}/img/icon.png`;
  return e.runtime === "builtin" && /\/icon-humming\.png$/i.test(t) ? t.replace(/\/icon-humming\.png$/i, "/icon.png") : t;
}
var Y1 = "hummingos.custom-apps.v1", tf = "legacyCustomAppsMigratedV1", zh = 524288, X1 = 4194304, Q1 = 64;
function rf(e) {
  return J1.includes(e) ? e : "Utilities";
}
function nf(e, t) {
  const r = t[e];
  if (!r || r.byteLength > zh) return "";
  const n = rl(e);
  return /^image\//i.test(n) ? `data:${n};base64,${Ea(r)}` : "";
}
function ex(e) {
  const t = {};
  let r = 0, n = 0;
  for (const [i, o] of Object.entries(e || {})) {
    if (typeof o != "string") continue;
    const a = String(i).replace(/\\/g, "/").replace(/^\.?\//, "");
    if (!(!a || a.includes("..") || a.startsWith("/") || /\0/.test(a)) && /\.(html?|css|js|mjs|json|txt|md|svg|png|jpe?g|webp|gif|ico|wasm)$/i.test(a)) {
      if (/\.(png|jpe?g|webp|gif|ico|wasm)$/i.test(a) && /^data:/i.test(o) ? r += Math.floor(o.length * 0.75) : r += o.length, ++n > Q1) throw new Error("The app has too many files (maximum 64).");
      if (r > X1) throw new Error("The app files are larger than 4 MB. Use an HMNG package for larger apps.");
      t[a] = o;
    }
  }
  return t;
}
var tx = class {
  registry;
  storage;
  constructor(e, t) {
    this.registry = e, this.storage = t;
  }
  async inspectHmng(e) {
    const t = await lo(e), r = t.manifest, n = this.registry.find(r.id) || null, i = new Set(n?.source === "installed" ? n.grantedPermissions || [] : []), o = n ? r.permissions.filter((a) => !i.has(a)) : [];
    return {
      manifest: r,
      declaredPermissions: r.permissions,
      icon: r.icon ? nf(r.icon, t.files) : "",
      size: e.byteLength,
      signed: t.signed,
      signatureValid: t.signatureValid,
      publisher: t.publisher,
      warnings: t.warnings,
      existing: n,
      updateAddsPermissions: o
    };
  }
  recordFromManifest(e, t, r, n, i, o, a) {
    return {
      id: e.id,
      name: e.name,
      description: e.description || "Installed HMNG application",
      icon: t || "",
      mark: (e.name.trim().charAt(0) || "A").toUpperCase(),
      category: rf(e.category),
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
      publisher: a,
      signed: o,
      manifest: e,
      status: "installed"
    };
  }
  async installHmng(e, t = {}) {
    if (!(e instanceof Uint8Array)) throw new le("HMNG_BAD_REQUEST", "The package data is missing.");
    if (!this.storage) throw new le("HMNG_INSTALL_FAILED", "Application storage is not available.");
    const r = await lo(e), n = r.manifest;
    if (Oh.has(n.id)) throw new le("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const i = this.registry.find(n.id) || null;
    if (i && i.source === "builtin") throw new le("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const o = n.permissions, a = t.permissions ? o.filter((d) => t.permissions.includes(d)) : i?.grantedPermissions ? o.filter((d) => i.grantedPermissions.includes(d)) : o, l = n.icon ? nf(n.icon, r.files) : "", c = this.recordFromManifest(n, l, e.byteLength, a, i, r.signed && r.signatureValid === !0, r.publisher), u = {
      ...c,
      status: "installing"
    };
    i || await this.registry.saveInstalled(u);
    try {
      await this.storage.appWritePackage(n.id, e);
    } catch (d) {
      throw i || await this.registry.removeInstalled(n.id), new le("HMNG_INSTALL_FAILED", "The application package could not be saved: " + (d instanceof Error ? d.message : String(d)));
    }
    return await this.registry.saveInstalled(c), i && await this.storage.setSystemMetadata?.("appUpdated:" + n.id, Date.now()), c;
  }
  async installHtml(e, t = {}) {
    const r = String(e.name || "").trim().slice(0, 60);
    if (!r) throw new Error("Enter an app name first.");
    const n = ex(e.files || {});
    e.html && !n["index.html"] && (n["index.html"] = e.html);
    const i = e.entry && n[e.entry] ? e.entry : n["index.html"] ? "index.html" : Object.keys(n).find((v) => /\.html?$/i.test(v));
    if (!i || !n[i]) throw new Error("An HTML application needs an index.html file.");
    const o = e.id ? this.registry.find(e.id) : null, a = new Set(this.registry.getAll().map((v) => v.id)), l = e.id && /^(custom-[a-z0-9-]+|[a-z0-9][a-z0-9-]*(?:\.[a-z0-9][a-z0-9-]*)+)$/i.test(e.id) ? e.id : "custom-" + (r.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app");
    let c = l, u = 2;
    for (; !o && a.has(c); ) c = l + "-" + u++;
    const d = typeof e.icon == "string" && /^data:image\//i.test(e.icon) && e.icon.length < zh ? e.icon : o?.icon || "", f = {
      id: c,
      name: r,
      description: String(e.description || "").trim().slice(0, 160) || "HTML application",
      icon: d,
      mark: r.charAt(0).toUpperCase() || "A",
      category: rf(e.category),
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
    return await this.registry.saveInstalled(f), f;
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
          const i = new Uint8Array(await n.arrayBuffer()), o = await lo(i), a = (r.grantedPermissions || []).filter((c) => o.manifest.permissions.includes(c)), l = this.recordFromManifest(o.manifest, r.icon || "", i.byteLength, a, r, o.signed && o.signatureValid === !0, o.publisher);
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
    if (!this.storage?.storePut || await this.storage.getSystemMetadata?.(tf, !1) === !0) return 0;
    let e = 0;
    try {
      const t = localStorage.getItem(Y1), r = t ? JSON.parse(t) : [];
      if (Array.isArray(r)) for (const n of r) {
        if (!n || typeof n.id != "string" || !/^custom-[a-z0-9-]+$/i.test(n.id) || typeof n.name != "string" || this.registry.find(n.id)) continue;
        const i = {};
        for (const [o, a] of Object.entries(n.files || {})) typeof a == "string" && (i[String(o).replace(/\\/g, "/").replace(/^\.?\//, "")] = a);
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
    return await this.storage.setSystemMetadata?.(tf, !0), e;
  }
}, Ja = "apps";
function of(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.id == "string" && typeof t.name == "string" && (t.runtime === "html" || t.runtime === "hmng");
}
var rx = class {
  storage;
  installed = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.installed = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(Ja);
      this.installed = e.filter(of).filter((t) => t.status !== "installing").sort((t, r) => t.name.localeCompare(r.name));
    } catch (e) {
      console.warn("[HummingOS] Installed application registry could not be read", e);
    }
    return this.installed;
  }
  getInstalled() {
    return this.installed.slice();
  }
  getAll() {
    return [..._u, ...this.installed.filter((e) => !Oh.has(e.id))];
  }
  find(e) {
    return this.getAll().find((t) => t.id === e);
  }
  async saveInstalled(e) {
    if (!this.storage?.storePut) throw new Error("Application storage is not available.");
    await this.storage.storePut(Ja, e);
    const t = this.installed.findIndex((r) => r.id === e.id);
    t >= 0 ? this.installed[t] = e : this.installed.push(e), this.installed.sort((r, n) => r.name.localeCompare(n.name));
  }
  async removeInstalled(e) {
    this.storage?.storeDelete && await this.storage.storeDelete(Ja, e), this.installed = this.installed.filter((t) => t.id !== e);
  }
  async listIncomplete() {
    if (!this.storage?.storeGetAll) return [];
    try {
      return (await this.storage.storeGetAll(Ja)).filter(of).filter((e) => e.status === "installing");
    } catch {
      return [];
    }
  }
};
function nx(e) {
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
        return o ? i.filter((a) => a.startsWith(o)) : i;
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
var ix = `                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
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
                                                                      ..`, af = "hummingos.terminal.fs.v1", sr = "/home/hummingbird", as = sr + "/Workspace", Sn = [
  "/",
  "/home",
  sr,
  as,
  sr + "/Downloads",
  sr + "/Documents",
  sr + "/Desktop",
  sr + "/Pictures",
  sr + "/Music",
  sr + "/Videos",
  "/tmp",
  "/etc",
  "/usr",
  "/usr/bin",
  "/var",
  "/apps"
], sf = [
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
], lf = 0;
function ox() {
  return lf += 1, lf;
}
function ax() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function cf(e, t) {
  return {
    id: ox(),
    kind: e,
    text: t
  };
}
function sx(e) {
  return "[" + String(e?.time || "") + "] " + String(e?.level || "INFO").toUpperCase() + " " + String(e?.message || "") + (e?.detail ? "  " + String(e.detail) : "");
}
var lx = class {
  api;
  home = sr;
  workspace = as;
  baseDirs = Sn;
  commandNames = sf;
  startedAt = Date.now();
  vfs;
  environment;
  cwdPath = sr;
  previousCwd = sr;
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
      HOME: sr,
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
      let a = [];
      try {
        a = await e.vfsList(i === "/" ? "" : i.slice(1));
      } catch {
        return;
      }
      for (const l of a || []) {
        if (!l || !l.name) continue;
        const c = String(l.name);
        if (c === ".keep" || c === ".DS_Store" || c === "Thumbs.db") continue;
        const u = this.normalizePath(l.path || (i === "/" ? c : i + "/" + c));
        if (!u || u === "/system" || u.startsWith("/system/")) continue;
        const d = l.kind === "dir" ? "dir" : "file";
        t.set(u, d), d === "file" && r.set(u, Number(l.size) || 0), d === "dir" && await n(u, o + 1);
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
    return Sn.includes(e) ? !0 : this.useSharedStorage() ? this.storageIndex.get(e) === "dir" || this.storageSynced === !1 && this.vfs.directories.includes(e) : this.vfs.directories.includes(e);
  }
  saveVfs() {
    if (this.vfs.history = this.vfs.history.slice(-300), this.useSharedStorage()) {
      const e = this.api.read("hummingos.terminal.fs.v1", {
        directories: [],
        files: {}
      }) || {}, t = Array.isArray(e.directories) ? e.directories : [], r = e.files && typeof e.files == "object" ? e.files : {};
      this.api.write(af, {
        directories: t,
        files: r,
        history: this.vfs.history
      });
      return;
    }
    this.api.write(af, {
      directories: this.vfs.directories,
      files: this.vfs.files,
      history: this.vfs.history
    });
  }
  resolvePath(e) {
    let t = String(e ?? "").trim() || this.cwdPath;
    t === "~" ? t = sr : t.startsWith("~/") && (t = sr + t.slice(1)), t = t.split("$HOME").join(sr).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
      for (const n of Sn) this.parentPath(n) === e && t.set(this.baseName(n) + "/", "directory");
      for (const [n, i] of this.storageIndex)
        this.parentPath(n) === e && t.set(this.baseName(n) + (i === "dir" ? "/" : ""), i === "dir" ? "directory" : "file");
    } else
      for (const n of [...Sn, ...this.vfs.directories]) this.parentPath(n) === e && t.set(this.baseName(n) + "/", "directory");
    if (!r)
      for (const n of Object.keys(this.vfs.files)) this.parentPath(n) === e && t.set(this.baseName(n), "file");
    if (e === "/home/hummingbird/Workspace") for (const n of this.api.getFiles()) t.set(n.name, "file");
    return [...t].sort((n, i) => n[1] === i[1] ? n[0].localeCompare(i[0]) : n[1] === "directory" ? -1 : 1).map((n) => n[0]);
  }
  tokenize(e) {
    return (e.match(/"[^"]*"|'[^']*'|>>|>|[^\s]+/g) || []).map((t) => {
      let r = t;
      return (r.startsWith('"') && r.endsWith('"') || r.startsWith("'") && r.endsWith("'")) && (r = r.slice(1, -1)), r.split("$HOME").join(sr).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
      const i = this.api.getFiles(), o = i.find((l) => l.name === this.baseName(e)) || null, a = this.api.storage;
      if (o && a) {
        const l = await a.writeFile({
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
        const l = a ? await a.createFile(this.baseName(e), n) : {
          id: ax(),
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
    if (!Sn.includes(e) && e !== "/") {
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
    const r = t.shift(), n = t.filter((a) => a.startsWith("-")).join(""), i = t.filter((a) => !a.startsWith("-")), o = i[0];
    if (r === "help" || r === "man") return `Navigation: cd [dir], pwd, ls [-la] [path], tree [path]
Files: cat, head, tail, wc, grep, find, touch, mkdir [-p], rm [-r], rmdir, cp, mv
Editor: nano [options] [file...] (GNU nano 9.4, WebAssembly)
Shell: echo, printf, history, clear, redirection (>, >>)
System: date, cal, whoami, hostname, uname, env, export, uptime, df, free, hummingfetch
Apps: apps, open [app], files, version, exit
Workspace files are stored in ~/Workspace. This browser terminal does not execute host binaries.`;
    if (r === "pwd") return this.cwdPath;
    if (r === "cd") {
      const a = t[0], l = a === "-" ? this.previousCwd : this.resolvePath(a || "/home/hummingbird");
      return this.isDirectory(l) ? (this.previousCwd = this.cwdPath, this.cwdPath = l, "") : "cd: " + (a || "/home/hummingbird") + ": No such file or directory";
    }
    if (r === "ls") {
      const a = i.length ? i.map((l) => this.resolvePath(l)) : [this.cwdPath];
      return a.map((l) => {
        const c = this.directoryEntries(l);
        return n.includes("a") && c.unshift("../", "./"), a.length > 1 ? l + `:
` + c.join("  ") : c.join("  ");
      }).join(`
`);
    }
    if (r === "tree") {
      const a = this.resolvePath(o || this.cwdPath), l = [a], c = (u, d, f) => {
        if (f > 5) return;
        const v = this.directoryEntries(u);
        v.forEach((p, h) => {
          const g = h === v.length - 1, b = p.endsWith("/");
          l.push(d + (g ? "└── " : "├── ") + p), b && c(this.resolvePath(u === "/" ? "/" + p.slice(0, -1) : u + "/" + p.slice(0, -1)), d + (g ? "    " : "│   "), f + 1);
        });
      };
      return c(a, "", 0), l.join(`
`);
    }
    if (r === "cat" || r === "less") {
      if (!i.length) return r + ": missing file operand";
      const a = [];
      for (const l of i) a.push(await this.readVirtualFile(this.resolvePath(l)));
      return a.join(`
`);
    }
    if (r === "head" || r === "tail" || r === "wc") {
      if (!o) return r + ": missing file operand";
      const a = await this.readVirtualFile(this.resolvePath(o)), l = a.split(`
`);
      return r === "head" ? l.slice(0, 10).join(`
`) : r === "tail" ? l.slice(-10).join(`
`) : l.length + " lines  " + a.split(/\s+/).filter(Boolean).length + " words  " + a.length + " bytes  " + o;
    }
    if (r === "grep")
      return i.length < 2 ? "grep: usage: grep [pattern] [file]" : (await this.readVirtualFile(this.resolvePath(i[1]))).split(`
`).filter((a) => a.includes(i[0])).join(`
`);
    if (r === "find") {
      const a = this.resolvePath(i[0] || this.cwdPath), l = t.indexOf("-name"), c = l >= 0 && t[l + 1] || "*", u = [], d = (f) => {
        for (const v of this.directoryEntries(f)) {
          const p = v.endsWith("/"), h = v.replace(/\/$/, ""), g = this.resolvePath(f === "/" ? "/" + h : f + "/" + h);
          (c === "*" || h.includes(c.replace(/\*/g, ""))) && u.push(g), p && d(g);
        }
      };
      return d(a), u.join(`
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
        const l = this.resolvePath(a);
        this.exists(l) || await this.writeVirtualFile(l, "", !1);
      }
      return "";
    }
    if (r === "rm" || r === "rmdir") {
      if (!i.length) return r + ": missing operand";
      for (const a of i) {
        const l = this.resolvePath(a);
        if (l === "/" || l === "/home" || l === "/home/hummingbird") throw new Error("refusing to remove protected directory " + l);
        if (this.isDirectory(l)) {
          const c = this.directoryEntries(l);
          if (c.length && !n.includes("r")) throw new Error("rm: cannot remove '" + a + "': Is a directory (use -r)");
          if (r === "rmdir" && c.length) throw new Error("rmdir: failed to remove '" + a + "': Directory not empty");
          if (this.useSharedStorage()) await this.removeDirectoryTree(l);
          else {
            for (const u of c) {
              const d = this.resolvePath(l === "/" ? "/" + u.replace(/\/$/, "") : l + "/" + u.replace(/\/$/, ""));
              if (this.isDirectory(d)) {
                if (this.directoryEntries(d).length) throw new Error("rm: nested directory removal is not supported by this virtual shell");
                this.vfs.directories = this.vfs.directories.filter((f) => f !== d);
              } else await this.removeVirtualFile(d);
            }
            this.vfs.directories = this.vfs.directories.filter((u) => u !== l);
          }
        } else if (this.exists(l)) await this.removeVirtualFile(l);
        else if (!n.includes("f")) throw new Error("rm: cannot remove '" + a + "': No such file or directory");
      }
      return this.saveVfs(), "";
    }
    if (r === "cp" || r === "mv") {
      if (i.length < 2) return r + ": missing file operand";
      const a = this.resolvePath(i[0]), l = this.resolvePath(i[1]), c = this.isDirectory(l) ? this.resolvePath(l + "/" + this.baseName(a)) : l;
      return await this.writeVirtualFile(c, await this.readVirtualFile(a), !1), r === "mv" && await this.removeVirtualFile(a), "";
    }
    if (r === "echo") return t.join(" ");
    if (r === "printf") return t.join(" ").split("\\n").join(`
`).split("\\t").join("	");
    if (r === "clear" || r === "reset") return "__CLEAR__";
    if (r === "date") return (/* @__PURE__ */ new Date()).toString();
    if (r === "cal") {
      const a = /* @__PURE__ */ new Date(), l = a.getFullYear(), c = a.getMonth(), u = new Date(l, c, 1).getDay(), d = new Date(l, c + 1, 0).getDate();
      let f = `Su Mo Tu We Th Fr Sa
` + "   ".repeat(u);
      for (let v = 1; v <= d; v++)
        f += String(v).padStart(2, " ") + " ", (u + v) % 7 === 0 && (f += `
`);
      return a.toLocaleString(void 0, {
        month: "long",
        year: "numeric"
      }) + `
` + f;
    }
    if (r === "whoami") return "hummingbird";
    if (r === "hostname") return "hummingos";
    if (r === "uname") return t.includes("-a") ? "HummingOS hummingos browser-runtime x86_64 JavaScript-userspace" : "HummingOS";
    if (r === "env") return Object.entries({
      ...this.environment,
      PWD: this.cwdPath
    }).map(([a, l]) => a + "=" + l).join(`
`);
    if (r === "export") {
      for (const a of t) {
        const l = a.indexOf("=");
        l > 0 && (this.environment[a.slice(0, l)] = a.slice(l + 1));
      }
      return "";
    }
    if (r === "history") return this.vfs.history.map((a, l) => String(l + 1).padStart(4, " ") + "  " + a).join(`
`);
    if (r === "which" || r === "whereis") return i.map((a) => sf.includes(a) ? "/usr/bin/" + a : a + ": not found").join(`
`);
    if (r === "apps") return this.api.apps.map((a) => a.id + "  " + a.name).join(`
`);
    if (r === "files") return this.api.getFiles().map((a) => a.name).join(`
`) || "No workspace files.";
    if (r === "open")
      return o ? this.api.apps.some((a) => a.id === o) ? (this.api.openApp(o), "Opening " + o) : "open: application not found: " + o : "open: missing application name";
    if (r === "version") return "HummingOS JavaScript desktop";
    if (r === "uptime") {
      const a = Math.floor((Date.now() - this.startedAt) / 1e3);
      return "up " + Math.floor(a / 3600) + " hours, " + Math.floor(a % 3600 / 60) + " minutes";
    }
    if (r === "hummingfetch" || r === "neofetch") {
      const a = typeof navigator < "u" ? navigator : {}, l = String(a.userAgent || ""), c = /Edg\//.test(l) ? "Microsoft Edge" : /Firefox\//.test(l) ? "Firefox" : /Chrome\//.test(l) ? "Chromium" : /Safari\//.test(l) ? "Safari" : "Unknown browser", u = typeof screen < "u", d = ((u ? screen.width : void 0) || "unknown") + " × " + ((u ? screen.height : void 0) || "unknown") + " CSS px", f = a.hardwareConcurrency ? a.hardwareConcurrency + " logical threads" : "not exposed", v = a.deviceMemory ? a.deviceMemory + " GiB reported" : "not exposed", p = Math.max(0, Math.floor((Date.now() - this.startedAt) / 1e3)), h = p < 60 ? p + " seconds" : Math.floor(p / 60) + "m " + p % 60 + "s", g = [
        "hummingbird@hummingos",
        "----------------------",
        "OS: HummingOS JavaScript Desktop",
        "Release: Browser-hosted desktop",
        "Host: " + (a.userAgentData?.platform || a.platform || "Browser device"),
        "Kernel: Browser JavaScript runtime",
        "Shell: HummingOS virtual shell",
        "Terminal: HummingOS Console",
        "Display: " + d,
        "Browser: " + c,
        "CPU: " + f,
        "Memory: " + v,
        "Desktop: HummingOS window manager",
        "Theme: " + this.api.getTheme(),
        "Storage: OPFS + IndexedDB",
        "Filesystem: Virtual shell + Workspace",
        "Workspace: " + as,
        "Applications: " + this.api.apps.length + " available",
        "Session: " + h,
        "Mode: JavaScript userspace"
      ], b = ix.split(`
`);
      for (; b.length && !b[0].trim(); ) b.shift();
      for (let I = 0; I < b.length; I++) b[I] = b[I].replace(/\s+$/, "");
      const S = Math.max(...b.map((I) => I.length)) + 4;
      return Array.from({ length: Math.max(b.length, g.length) }, (I, k) => (b[k] || "").padEnd(S) + (g[k] || "")).join(`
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
      const l = (c) => (Number(c || 0) / 1048576).toFixed(1) + " MiB";
      return "Origin storage used: " + l(a.usage) + " / " + l(a.quota);
    }
    if (r === "file") return i.map((a) => {
      const l = this.resolvePath(a);
      return this.exists(l) ? (this.isDirectory(l) ? "directory: " : "regular file: ") + l : "cannot open '" + a + "': No such file";
    }).join(`
`);
    if (r === "stat") {
      const a = [];
      for (const l of i) {
        const c = this.resolvePath(l), u = this.workspaceMetadata(c);
        if (!this.exists(c)) {
          a.push("stat: cannot stat '" + l + "': No such file or directory");
          continue;
        }
        let d = u?.size ?? (this.vfs.files[c] || "").length;
        if (!this.isDirectory(c) && this.useSharedStorage()) {
          const f = this.storageSizes.get(c);
          if (f != null) d = f;
          else try {
            d = new Blob([await this.readVirtualFile(c)]).size;
          } catch {
          }
        }
        a.push("  File: " + c + `
  Type: ` + (this.isDirectory(c) ? "directory" : "regular file") + `
  Size: ` + d + " bytes");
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
    const e = this.useSharedStorage(), t = new Set(Sn);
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
      const i = as + "/" + n.name;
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
    const e = /* @__PURE__ */ new Set([sr, "/tmp"]);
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
    const l = a === "clear" || a === "reset", c = [];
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
      u && c.push(cf(a === "hummingfetch" || a === "neofetch" ? "hummingfetch" : "result", u));
    } catch (u) {
      return c.push(cf("error", u instanceof Error ? u.message : String(u))), {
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
function cx(e) {
  return new lx(e);
}
var Ch = /* @__PURE__ */ new Set([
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
]), ux = /* @__PURE__ */ new Set([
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
]), dx = /* @__PURE__ */ new Set([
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
]), Dh = /* @__PURE__ */ new Set([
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
]), fx = /* @__PURE__ */ new Set([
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
]), px = /* @__PURE__ */ new Set([
  "mp4",
  "webm",
  "mkv",
  "mov",
  "avi",
  "m4v",
  "ogv",
  "mpg",
  "mpeg"
]), hx = /* @__PURE__ */ new Set([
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
]), mx = /* @__PURE__ */ new Set([
  "xls",
  "xlsx",
  "ods",
  "numbers"
]), vx = /* @__PURE__ */ new Set([
  "ppt",
  "pptx",
  "odp",
  "key"
]), gx = /* @__PURE__ */ new Set([
  "ttf",
  "otf",
  "woff",
  "woff2",
  "eot"
]), bx = /* @__PURE__ */ new Set([
  "exe",
  "msi",
  "appimage",
  "deb",
  "rpm",
  "apk",
  "desktop"
]), wx = /* @__PURE__ */ new Set([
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
]), _x = {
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
function ku(e) {
  return String(e || "").replace(/\\/g, "/").split("/").filter(Boolean).pop() || "";
}
function Ca(e) {
  const t = ku(e).toLowerCase();
  if (!t || t.startsWith(".") && t.indexOf(".", 1) === -1) return "";
  const r = t.lastIndexOf(".");
  return r > 0 ? t.slice(r + 1) : "";
}
function ho(e) {
  const t = ku(e).toLowerCase();
  return t ? t.startsWith(".") && [
    "env",
    "gitignore",
    "gitattributes",
    "dockerignore",
    "editorconfig",
    "profile",
    "bashrc",
    "zshrc"
  ].includes(t.slice(1)) || wx.has(t) || t.startsWith("readme.") || t.startsWith("license.") || t.startsWith("changelog.") ? !0 : Ch.has(Ca(t)) : !1;
}
function yx(e) {
  return Dh.has(Ca(e));
}
function xu(e, t = "file") {
  if (t === "dir") return "folder";
  const r = Ca(e);
  if (bx.has(r)) return "app";
  if (Dh.has(r)) return "image";
  if (fx.has(r)) return "audio";
  if (px.has(r)) return "video";
  if (hx.has(r)) return r === "hmng" ? "app" : "archive";
  if (r === "pdf") return "pdf";
  if (mx.has(r)) return "sheet";
  if (vx.has(r)) return "presentation";
  if (dx.has(r)) return "config";
  if (ux.has(r)) return "code";
  if (gx.has(r)) return "font";
  if (Ch.has(r)) return "text";
  const n = ku(e).toLowerCase();
  return n === "makefile" || n === "dockerfile" || n.endsWith(".txt") ? "text" : "file";
}
function ro(e, t = "file") {
  const r = xu(e, t);
  return "./assets/apps/Files/img/" + (_x[r] || "unknown.png");
}
function kx(e, t = "file") {
  if (t === "dir") return "Folder";
  const r = Ca(e);
  switch (xu(e, t)) {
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
function kt(e) {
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
  }[Ca(e)] || (ho(e) ? "text/plain" : "application/octet-stream");
}
function Sc(e) {
  const t = Number(e) || 0;
  return t ? t < 1024 ? t + " B" : t < 1048576 ? (t / 1024).toFixed(1) + " KB" : t < 1073741824 ? (t / 1073741824 * 1024).toFixed(1) + " MB" : (t / 1073741824).toFixed(2) + " GB" : "";
}
var St = "/home/hummingbird", Ms = St + "/Workspace", Rh = "hummingos.terminal.fs.v1", Lh = "hummingos.files.trash.v1", Fh = "hummingos.files.recent.v1", xx = /* @__PURE__ */ new Set([
  ".keep",
  ".DS_Store",
  "Thumbs.db"
]), Hh = new Set(Sn.map((e) => ft(e))), Bl = /* @__PURE__ */ new WeakMap();
function ft(e) {
  const t = [];
  for (const r of String(e ?? "").replace(/\\/g, "/").split("/"))
    !r || r === "." || (r === ".." ? t.pop() : t.push(r));
  return "/" + t.join("/");
}
function Ns(e, t) {
  return ft(e + "/" + t);
}
function Ti(e) {
  const t = ft(e);
  if (t === "/") return "/";
  const r = t.lastIndexOf("/");
  return r <= 0 ? "/" : t.slice(0, r);
}
function Rr(e) {
  const t = ft(e);
  return t === "/" ? "/" : t.slice(t.lastIndexOf("/") + 1);
}
function pn(e) {
  return e.storage;
}
function Ei(e) {
  return !!(e && typeof e.vfsList == "function" && (typeof e.vfsWriteBlob == "function" || typeof e.vfsWriteText == "function"));
}
function dn(e) {
  const t = e.readLocal(Rh, {
    directories: [],
    files: {},
    history: []
  }), r = [];
  if (Array.isArray(t?.directories)) for (const i of t.directories) {
    const o = ft(i);
    r.includes(o) || r.push(o);
  }
  const n = {};
  if (t?.files && typeof t.files == "object")
    for (const [i, o] of Object.entries(t.files)) typeof o == "string" && (n[ft(i)] = o);
  return {
    directories: r,
    files: n,
    history: Array.isArray(t?.history) ? t.history.map(String) : []
  };
}
function Da(e, t) {
  e.writeLocal(Rh, {
    directories: t.directories,
    files: t.files,
    history: t.history
  });
}
function Sx(e) {
  return Array.from(/* @__PURE__ */ new Set([...Sn.map(ft), ...e.directories.map(ft)]));
}
function va(e) {
  if (e === "/home/Workspace" || e.startsWith("/home/Workspace/") || e === "/system" || e.startsWith("/system/")) return !0;
  const t = Rr(e);
  return xx.has(t);
}
function Su(e) {
  return Ti(e) === Ms;
}
function Au(e, t, r) {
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
function Ax(e) {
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
async function Ix(e) {
  const t = pn(e);
  if (!Ei(t)) return;
  const r = dn(e), n = Object.keys(r.files);
  if (!n.length && !r.directories.length) return;
  const i = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  if (typeof t.vfsMakeDir == "function") for (const c of r.directories) {
    if (Hh.has(c) || c === "/" || c === "/home/hummingbird/Workspace") {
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
    if (Su(c)) {
      const v = Rr(c);
      if (!v || v === "/") {
        o.add(c);
        continue;
      }
      if (e.files.find((p) => p.name === v)) {
        o.add(c);
        continue;
      }
      try {
        await e.createWorkspaceFile(v, u), o.add(c);
      } catch {
      }
      continue;
    }
    const d = ho(c), f = u.startsWith("data:") ? Ax(u) : null;
    if (!d && !f && typeof t.vfsReadBlob == "function") try {
      const v = await t.vfsReadBlob(c);
      if (v && v.size > 0) {
        o.add(c);
        continue;
      }
    } catch {
    }
    try {
      const v = f?.type || kt(c) || (d ? "text/plain" : "application/octet-stream"), p = f || new Blob([u], { type: d ? "text/plain" : v });
      if (typeof t.vfsWriteBlob == "function") await t.vfsWriteBlob(c, p);
      else if (typeof t.vfsWriteText == "function") await t.vfsWriteText(c, u);
      else continue;
      o.add(c);
    } catch {
    }
  }
  const a = {};
  for (const [c, u] of Object.entries(r.files)) o.has(c) || (a[c] = u);
  const l = r.directories.filter((c) => !i.has(c));
  (Object.keys(a).length !== n.length || l.length !== r.directories.length) && Da(e, {
    directories: l,
    files: a,
    history: r.history
  });
}
function Di(e) {
  const t = Bl.get(e);
  if (t) return t;
  const r = Promise.resolve().then(() => Ix(e)).catch((n) => {
    console.warn("[HummingOS] File storage migration failed", n), Bl.delete(e);
  });
  return Bl.set(e, r), r;
}
async function Tx(e, t) {
  const r = pn(e);
  if (!r?.vfsList) return [];
  try {
    const n = t === "/" ? "" : t.slice(1);
    return (await r.vfsList(n) || []).map((i) => {
      const o = ft(i.path || (t === "/" ? i.name : t + "/" + i.name));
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
async function jh(e, t) {
  await Di(e);
  const r = ft(t), n = /* @__PURE__ */ new Map(), i = pn(e), o = Ei(i), a = dn(e), l = (d, f, v) => {
    const p = ft(d);
    p === r || Ti(p) !== r || va(p) || n.has(p) || n.set(p, {
      key: f + ":dir:" + p,
      name: Rr(p),
      kind: "dir",
      path: p,
      source: f,
      backend: v
    });
  }, c = (d) => {
    const f = ft(d.path);
    Ti(f) !== r || va(f) || n.set(f, {
      ...d,
      path: f
    });
  }, u = o ? i.opfsAvailable ? "opfs" : "indexeddb" : "shared";
  for (const d of Sn.map(ft)) l(d, "vfs", u);
  if (o) for (const d of await Tx(e, r))
    va(d.path) || (d.kind === "dir" ? l(d.path, "vfs", d.backend || u) : c({
      key: "vfs:file:" + d.path,
      name: Rr(d.path),
      kind: "file",
      path: d.path,
      source: "vfs",
      backend: d.backend || u,
      size: d.size || 0,
      updated: d.updated || 0,
      mime: kt(d.path)
    }));
  else {
    for (const d of a.directories) l(d, "terminal", "terminal");
    for (const [d, f] of Object.entries(a.files)) c({
      key: "terminal:file:" + d,
      name: Rr(d),
      kind: "file",
      path: d,
      source: "terminal",
      backend: "terminal",
      size: new Blob([f]).size,
      updated: 0,
      mime: kt(d)
    });
  }
  if (r === "/home/hummingbird/Workspace") for (const d of e.files) c(Au(Ns(r, d.name), d, i));
  else if (o) {
    for (const [d, f] of Object.entries(a.files))
      n.has(d) || c({
        key: "terminal:file:" + d,
        name: Rr(d),
        kind: "file",
        path: d,
        source: "terminal",
        backend: "terminal",
        size: new Blob([f]).size,
        updated: 0,
        mime: kt(d)
      });
    for (const d of a.directories) l(d, "terminal", "terminal");
  }
  return [...n.values()].sort((d, f) => d.kind !== f.kind ? d.kind === "dir" ? -1 : 1 : d.name.localeCompare(f.name, void 0, { sensitivity: "base" }));
}
async function Do(e, t) {
  const r = pn(e);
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
    const o = dn(e);
    if (Object.prototype.hasOwnProperty.call(o.files, t.path)) return o.files[t.path];
    throw i;
  }
  const n = dn(e);
  if (Object.prototype.hasOwnProperty.call(n.files, t.path)) return n.files[t.path];
  if (t.path === "/home/hummingbird/Workspace") return "";
  throw new Error("File not found: " + t.path);
}
async function zs(e, t) {
  const r = pn(e);
  if (t.source === "workspace" && t.workspaceId) {
    const i = e.files.find((a) => a.id === t.workspaceId);
    if (r?.readFile) try {
      const a = await r.readFile(t.workspaceId);
      if (a instanceof Blob) return a;
      if (typeof a == "string") return new Blob([a], { type: t.mime || kt(t.name) });
    } catch {
    }
    if (typeof i?.content == "string") return new Blob([i.content], { type: t.mime || kt(t.name) });
    const o = await Do(e, t);
    return new Blob([o], { type: t.mime || kt(t.name) });
  }
  if (r?.vfsReadBlob) try {
    return await r.vfsReadBlob(t.path);
  } catch (i) {
    const o = dn(e);
    if (Object.prototype.hasOwnProperty.call(o.files, t.path)) return new Blob([o.files[t.path]], { type: t.mime || kt(t.name) });
    throw i;
  }
  const n = dn(e);
  if (Object.prototype.hasOwnProperty.call(n.files, t.path)) return new Blob([n.files[t.path]], { type: t.mime || kt(t.name) });
  throw new Error("File not found: " + t.path);
}
function nl(e, t, r = !1) {
  const n = dn(e);
  let i = !1;
  if (Object.prototype.hasOwnProperty.call(n.files, t) && (delete n.files[t], i = !0), r) {
    for (const a of Object.keys(n.files)) a.startsWith(t + "/") && (delete n.files[a], i = !0);
    const o = n.directories.filter((a) => a !== t && !a.startsWith(t + "/"));
    o.length !== n.directories.length && (n.directories = o, i = !0);
  }
  i && Da(e, n);
}
async function mo(e, t, r) {
  await Di(e);
  const n = ft(t.path), i = pn(e);
  if (t.source === "workspace" || t.workspaceId || Su(n)) {
    const a = t.workspaceId ? e.files.find((l) => l.id === t.workspaceId) : e.files.find((l) => l.name === Rr(n));
    return a ? await e.saveWorkspaceFile({
      id: a.id,
      name: a.name || Rr(n),
      content: r,
      mime: t.mime || a.mime || kt(n)
    }) : await e.createWorkspaceFile(Rr(n), r), e.systemFilesChanged(), { backend: i?.opfsAvailable ? "opfs" : "indexeddb" };
  }
  if (Ei(i)) {
    const a = t.mime || kt(n) || "text/plain";
    let l;
    return typeof i.vfsWriteBlob == "function" ? l = await i.vfsWriteBlob(n, new Blob([r], { type: a })) : typeof i.vfsWriteText == "function" && (l = await i.vfsWriteText(n, r)), nl(e, n), e.systemFilesChanged(), { backend: String(l?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  const o = dn(e);
  return o.files[n] = r, Da(e, o), e.systemFilesChanged(), { backend: "terminal" };
}
async function $h(e, t, r) {
  await Di(e);
  const n = ft(t), i = pn(e);
  if (Ei(i) && typeof i.vfsWriteBlob == "function") {
    const o = await i.vfsWriteBlob(n, r);
    return nl(e, n), e.systemFilesChanged(), { backend: String(o?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  if (Ei(i) && typeof i.vfsWriteText == "function" && (r.type.startsWith("text/") || ho(n))) return mo(e, {
    path: n,
    mime: r.type || kt(n)
  }, await r.text());
  if (typeof i?.vfsWriteText == "function" && (r.type.startsWith("text/") || ho(n))) return mo(e, {
    path: n,
    mime: r.type || kt(n)
  }, await r.text());
  throw new Error("File storage is not available.");
}
async function Bh(e, t, r = "") {
  await Di(e);
  const n = ft(t);
  if (Ti(n) === "/home/hummingbird/Workspace") {
    const o = await e.createWorkspaceFile(Rr(n), r);
    return e.systemFilesChanged(), Au(n, o, pn(e));
  }
  const i = await mo(e, { path: n }, r);
  return {
    key: (i.backend === "terminal" ? "terminal" : "vfs") + ":file:" + n,
    name: Rr(n),
    kind: "file",
    path: n,
    source: i.backend === "terminal" ? "terminal" : "vfs",
    backend: i.backend,
    size: new Blob([r]).size,
    updated: Date.now(),
    mime: kt(n)
  };
}
async function Ex(e, t) {
  await Di(e);
  const r = ft(t);
  if (r === "/" || r === "/home/hummingbird") throw new Error("A folder name is required.");
  const n = pn(e);
  if (Ei(n) && typeof n.vfsMakeDir == "function") {
    await n.vfsMakeDir(r), nl(e, r, !0), e.systemFilesChanged();
    return;
  }
  const i = dn(e), o = Sx(i), a = [];
  let l = r;
  for (; l !== "/" && !o.includes(l); )
    a.unshift(l), l = Ti(l);
  for (const c of a) i.directories.includes(c) || i.directories.push(c);
  Da(e, i), e.systemFilesChanged();
}
async function Wh(e, t) {
  await Di(e);
  const r = ft(t.path);
  if (t.source === "workspace" && t.workspaceId) {
    await e.deleteWorkspaceFile(t.workspaceId), e.systemFilesChanged();
    return;
  }
  if (t.kind === "dir" && Hh.has(r)) throw new Error("System folders cannot be deleted.");
  const n = pn(e);
  if (Ei(n) && typeof n.vfsDelete == "function") {
    await n.vfsDelete(r), nl(e, r, t.kind === "dir"), e.systemFilesChanged();
    return;
  }
  const i = dn(e);
  if (t.kind === "dir") {
    if (Sn.map(ft).includes(r)) throw new Error("System folders cannot be deleted.");
    i.directories = i.directories.filter((o) => o !== r && !o.startsWith(r + "/"));
    for (const o of Object.keys(i.files)) o.startsWith(r + "/") && delete i.files[o];
  } else delete i.files[r];
  Da(e, i), e.systemFilesChanged();
}
function Oa(e) {
  const t = e.readLocal(Lh, []);
  return Array.isArray(t) ? t.filter((r) => !!(r && typeof r == "object" && typeof r.originalPath == "string" && typeof r.content == "string")) : [];
}
function Iu(e, t) {
  e.writeLocal(Lh, t);
}
function Ox(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
function Px(e, t) {
  const r = atob(e), n = new Uint8Array(r.length);
  for (let i = 0; i < r.length; i += 1) n[i] = r.charCodeAt(i);
  return new Blob([n], { type: t || "application/octet-stream" });
}
async function Mx(e, t) {
  if (t.kind !== "file") return !1;
  const r = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8), n = ho(t.name) || t.source === "workspace" || !!t.mime?.startsWith("text/");
  let i;
  if (n) i = {
    id: r,
    name: t.name,
    originalPath: t.path,
    source: t.source,
    workspaceId: t.workspaceId,
    mime: t.mime,
    encoding: "text",
    content: await Do(e, t),
    deletedAt: Date.now()
  };
  else {
    const o = await zs(e, t);
    if (o.size > 2097152) return !1;
    i = {
      id: r,
      name: t.name,
      originalPath: t.path,
      source: t.source,
      workspaceId: t.workspaceId,
      mime: t.mime || o.type,
      encoding: "base64",
      content: Ox(new Uint8Array(await o.arrayBuffer())),
      deletedAt: Date.now()
    };
  }
  return Iu(e, [i, ...Oa(e)]), await Wh(e, t), !0;
}
async function Nx(e, t) {
  if (t.encoding === "base64") await $h(e, t.originalPath, Px(t.content, t.mime || kt(t.name)));
  else if (Su(ft(t.originalPath))) {
    const r = e.files.find((n) => n.name === t.name);
    r ? await e.saveWorkspaceFile({
      id: r.id,
      name: r.name,
      content: t.content,
      mime: t.mime || kt(t.name)
    }) : await e.createWorkspaceFile(t.name, t.content), e.systemFilesChanged();
  } else await mo(e, { path: t.originalPath }, t.content);
  Iu(e, Oa(e).filter((r) => r.id !== t.id));
}
async function zx(e, t) {
  Iu(e, Oa(e).filter((r) => r.id !== t.id));
}
function Ac(e) {
  const t = e.readLocal(Fh, []);
  return Array.isArray(t) ? t.filter((r) => typeof r == "string").map(ft) : [];
}
function Cx(e, t) {
  const r = ft(t), n = [r, ...Ac(e).filter((i) => i !== r)].slice(0, 16);
  e.writeLocal(Fh, n);
}
async function Dx(e, t = 100) {
  await Di(e);
  const r = /* @__PURE__ */ new Map(), n = pn(e);
  if (Ei(n) && n.vfsList) {
    const o = async (a, l) => {
      if (l > 6) return;
      let c = [];
      try {
        c = await n.vfsList(a === "/" ? "" : a.slice(1));
      } catch {
        return;
      }
      for (const u of c || []) {
        if (!u || !u.name) continue;
        const d = ft(u.path || (a === "/" ? u.name : a + "/" + u.name));
        va(d) || (u.kind === "dir" ? await o(d, l + 1) : r.has(d) || r.set(d, {
          key: "vfs:file:" + d,
          name: Rr(d),
          kind: "file",
          path: d,
          source: "vfs",
          backend: u.backend || "opfs",
          size: u.size || 0,
          updated: u.updated || 0,
          mime: kt(d)
        }));
      }
    };
    await o("/", 0);
  }
  for (const o of e.files) {
    const a = Ns(Ms, o.name);
    r.set(a, Au(a, o, n));
  }
  const i = dn(e);
  for (const [o, a] of Object.entries(i.files))
    r.has(o) || va(o) || r.set(o, {
      key: "terminal:file:" + o,
      name: Rr(o),
      kind: "file",
      path: o,
      source: "terminal",
      backend: "terminal",
      size: new Blob([a]).size,
      updated: 0,
      mime: kt(o)
    });
  return [...r.values()].sort((o, a) => (Number(a.updated) || 0) - (Number(o.updated) || 0) || o.name.localeCompare(a.name)).slice(0, t);
}
function Rx(e) {
  return e.kind === "file" && (e.source === "workspace" || ho(e.name) || !!e.mime?.startsWith("text/"));
}
function wn(e) {
  return e.kind === "file" && yx(e.name);
}
var ga = [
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
], Lx = {
  "blue-hour": "blue-abstract",
  "mountain-dusk": "cloudy-lake-mountains",
  pine: "foggy-forest",
  plum: "sunset",
  slate: "ocean-horizon"
}, Uh = [
  75,
  80,
  90,
  100,
  110,
  125,
  150
], Tu = [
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
], Fx = [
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
], Hx = [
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
], jx = {
  calculator: "Calculator",
  about: "About",
  console: "Console"
}, $x = "hummingos.terminal.fs.v1", Bx = "/home/hummingbird/Desktop";
function Ic() {
  return {
    theme: "light",
    wallpaper: "hummingbird",
    reduceMotion: !1,
    browserOpenMode: "normal",
    browserAutoOpenMode: !1,
    taskbarAutoHide: !1,
    taskbarTransparency: 45,
    taskbarTransparencyCustom: !1,
    taskbarMode: "docked",
    taskbarLiquidGlass: !1,
    taskbarShowSeconds: !0,
    taskbarIconSize: "normal",
    taskbarDragTransparent: !0,
    islandTopBar: !1,
    topBarTransparency: 45,
    accentColor: "#2f7fb8",
    fontScale: 100,
    zoomLevel: 100,
    hummingbirdIcons: !1,
    monochromeIcons: !1,
    monochromeIconTint: !1,
    monochromeIconColor: "#2f9f62",
    appCornerRadius: 3,
    appIconRadius: 12,
    appIconSize: 38,
    desktopAppIds: yu.slice(),
    pinnedAppIds: Ph.slice(),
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
function uf(e, t) {
  if (!Array.isArray(e)) return t.slice();
  const r = [];
  for (const n of e) typeof n == "string" && n && !r.includes(n) && r.push(n);
  return r;
}
function Wx(e) {
  const t = Ic();
  if (!e || typeof e != "object") return t;
  const r = [
    "light",
    "night",
    "graphite",
    "forest"
  ], n = Number(e.taskbarTransparency), i = Number(e.taskbarDefaultsRevision) || 0, o = Number.isFinite(n) ? i < 3 && (n === 12 || n === 36) ? 45 : Math.max(0, Math.min(90, Math.round(n))) : t.taskbarTransparency, a = Number(e.appCornerRadius), l = Number(e.appCornerRevision) || 0, c = Math.round(a), u = Number.isFinite(a) ? l < 5 && (c === 9 || l < 4 && [
    3,
    5,
    6
  ].includes(c)) ? t.appCornerRadius : Math.max(0, Math.min(24, c)) : t.appCornerRadius, d = Number(e.appIconRadius), f = Number.isFinite(d) ? e.appIconRevision !== 2 && Math.round(d) === 22 ? 12 : Math.max(0, Math.min(50, Math.round(d))) : t.appIconRadius, v = Number(e.appIconSize), p = Number.isFinite(v) ? Math.max(24, Math.min(64, Math.round(v))) : t.appIconSize;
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
    taskbarTransparency: o,
    taskbarTransparencyCustom: e.taskbarTransparencyCustom === !0 || e.taskbarTransparencyCustom === void 0 && o !== 45,
    taskbarMode: e.taskbarMode === "floating" ? "floating" : "docked",
    taskbarLiquidGlass: e.taskbarLiquidGlass === !0,
    taskbarShowSeconds: i < 2 ? !0 : e.taskbarShowSeconds === !0,
    taskbarIconSize: [
      "small",
      "normal",
      "large"
    ].includes(e.taskbarIconSize) ? e.taskbarIconSize : "normal",
    taskbarDragTransparent: e.taskbarDragTransparent !== !1,
    islandTopBar: e.islandTopBar === !0,
    topBarTransparency: Number.isFinite(Number(e.topBarTransparency)) ? Math.max(0, Math.min(90, Math.round(Number(e.topBarTransparency)))) : t.topBarTransparency,
    accentColor: typeof e.accentColor == "string" && /^#[0-9a-fA-F]{6}$/.test(e.accentColor) ? e.accentColor : t.accentColor,
    fontScale: [
      90,
      100,
      110,
      120
    ].includes(Number(e.fontScale)) ? Number(e.fontScale) : 100,
    zoomLevel: Uh.includes(Number(e.zoomLevel)) ? Number(e.zoomLevel) : 100,
    hummingbirdIcons: e.hummingbirdIcons === !0,
    monochromeIcons: e.monochromeIcons === !0,
    monochromeIconTint: e.monochromeIconTint === !0,
    monochromeIconColor: typeof e.monochromeIconColor == "string" && /^#[0-9a-fA-F]{6}$/.test(e.monochromeIconColor) ? e.monochromeIconColor : t.monochromeIconColor,
    appCornerRadius: u,
    appIconRadius: f,
    appIconSize: p,
    desktopAppIds: uf(e.desktopAppIds, yu),
    pinnedAppIds: uf(e.pinnedAppIds, Ph),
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
function il(e) {
  return ga.find((t) => t.id === e) || ga.find((t) => t.id === Lx[e]) || ga[0];
}
function qh(e) {
  const t = il(e);
  return t.file ? `./assets/wallpapers/${t.file}` : "";
}
function Ux(e) {
  const t = il(e);
  return t.file ? `url("${qh(t.id)}")` : "linear-gradient(160deg,#07101c,#020711 72%)";
}
function li(e) {
  return e && typeof e == "object" && "message" in e ? String(e.message || "Unknown error") : String(e);
}
function df(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
var qx = class {
  storage;
  onExit;
  bootLog;
  mode;
  version;
  registry;
  installer;
  accountService;
  #t = /* @__PURE__ */ B(!1);
  get ready() {
    return s(this.#t);
  }
  set ready(e) {
    w(this.#t, e, !0);
  }
  #r = /* @__PURE__ */ B(We(Ic()));
  get prefs() {
    return s(this.#r);
  }
  set prefs(e) {
    w(this.#r, e, !0);
  }
  #e = /* @__PURE__ */ B(We(_u.slice()));
  get apps() {
    return s(this.#e);
  }
  set apps(e) {
    w(this.#e, e, !0);
  }
  #a = /* @__PURE__ */ B(We([]));
  get accounts() {
    return s(this.#a);
  }
  set accounts(e) {
    w(this.#a, e, !0);
  }
  #i = /* @__PURE__ */ B(null);
  get activeAccountId() {
    return s(this.#i);
  }
  set activeAccountId(e) {
    w(this.#i, e, !0);
  }
  #o = /* @__PURE__ */ B(!1);
  get signedIn() {
    return s(this.#o);
  }
  set signedIn(e) {
    w(this.#o, e, !0);
  }
  #n = /* @__PURE__ */ B(!1);
  get startupLock() {
    return s(this.#n);
  }
  set startupLock(e) {
    w(this.#n, e, !0);
  }
  #s = /* @__PURE__ */ B(!1);
  get signInRequired() {
    return s(this.#s);
  }
  set signInRequired(e) {
    w(this.#s, e, !0);
  }
  #l = /* @__PURE__ */ B(!1);
  get signInPromptOpen() {
    return s(this.#l);
  }
  set signInPromptOpen(e) {
    w(this.#l, e, !0);
  }
  #p = /* @__PURE__ */ B(We([]));
  get windows() {
    return s(this.#p);
  }
  set windows(e) {
    w(this.#p, e, !0);
  }
  #d = /* @__PURE__ */ B(null);
  get focusedId() {
    return s(this.#d);
  }
  set focusedId(e) {
    w(this.#d, e, !0);
  }
  #b = /* @__PURE__ */ B(We([]));
  get files() {
    return s(this.#b);
  }
  set files(e) {
    w(this.#b, e, !0);
  }
  #f = /* @__PURE__ */ B(We({}));
  get iconPositions() {
    return s(this.#f);
  }
  set iconPositions(e) {
    w(this.#f, e, !0);
  }
  #m = /* @__PURE__ */ B(We([]));
  get desktopVfsItems() {
    return s(this.#m);
  }
  set desktopVfsItems(e) {
    w(this.#m, e, !0);
  }
  #c = /* @__PURE__ */ B(null);
  get desktopFileView() {
    return s(this.#c);
  }
  set desktopFileView(e) {
    w(this.#c, e, !0);
  }
  #w = /* @__PURE__ */ B(null);
  get editorRequest() {
    return s(this.#w);
  }
  set editorRequest(e) {
    w(this.#w, e, !0);
  }
  #v = /* @__PURE__ */ B(null);
  get filesOpenRequest() {
    return s(this.#v);
  }
  set filesOpenRequest(e) {
    w(this.#v, e, !0);
  }
  #h = /* @__PURE__ */ B(0);
  get systemFilesVersion() {
    return s(this.#h);
  }
  set systemFilesVersion(e) {
    w(this.#h, e, !0);
  }
  #_ = /* @__PURE__ */ B(!1);
  get launcherOpen() {
    return s(this.#_);
  }
  set launcherOpen(e) {
    w(this.#_, e, !0);
  }
  #x = /* @__PURE__ */ B("Favorites");
  get launcherCategory() {
    return s(this.#x);
  }
  set launcherCategory(e) {
    w(this.#x, e, !0);
  }
  #S = /* @__PURE__ */ B("");
  get launcherQuery() {
    return s(this.#S);
  }
  set launcherQuery(e) {
    w(this.#S, e, !0);
  }
  #y = /* @__PURE__ */ B(!1);
  get quickOpen() {
    return s(this.#y);
  }
  set quickOpen(e) {
    w(this.#y, e, !0);
  }
  #u = /* @__PURE__ */ B(!1);
  get dateOpen() {
    return s(this.#u);
  }
  set dateOpen(e) {
    w(this.#u, e, !0);
  }
  #T = /* @__PURE__ */ B(We({
    open: !1,
    x: 0,
    y: 0
  }));
  get contextMenu() {
    return s(this.#T);
  }
  set contextMenu(e) {
    w(this.#T, e, !0);
  }
  #A = /* @__PURE__ */ B(!1);
  get aboutOpen() {
    return s(this.#A);
  }
  set aboutOpen(e) {
    w(this.#A, e, !0);
  }
  #k = /* @__PURE__ */ B(We({
    visible: !1,
    reason: "signin",
    ask: !1,
    error: "",
    hint: "",
    attempts: 0,
    busy: !1
  }));
  get lock() {
    return s(this.#k);
  }
  set lock(e) {
    w(this.#k, e, !0);
  }
  #I = /* @__PURE__ */ B(null);
  get installPrompt() {
    return s(this.#I);
  }
  set installPrompt(e) {
    w(this.#I, e, !0);
  }
  #E = /* @__PURE__ */ B(null);
  get confirmPrompt() {
    return s(this.#E);
  }
  set confirmPrompt(e) {
    w(this.#E, e, !0);
  }
  #g = /* @__PURE__ */ B(We([]));
  get notifications() {
    return s(this.#g);
  }
  set notifications(e) {
    w(this.#g, e, !0);
  }
  #O = /* @__PURE__ */ B(We({
    message: "",
    visible: !1,
    tone: "info"
  }));
  get toast() {
    return s(this.#O);
  }
  set toast(e) {
    w(this.#O, e, !0);
  }
  #P = /* @__PURE__ */ B(We({
    time: "",
    date: ""
  }));
  get clock() {
    return s(this.#P);
  }
  set clock(e) {
    w(this.#P, e, !0);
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
    }), this.bootLog = Array.isArray(e.bootLog) ? e.bootLog : [], this.mode = String(e.mode || "javascript"), this.version = String(e.version || "2.0.0"), this.registry = new rx(this.storage), this.installer = new tx(this.registry, this.storage), this.accountService = new Eb(this.storage);
    const t = Wx(e.initialState?.prefs);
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
      }, this.startupLock = !1)), this.storage?.opfsAvailable === !1 && console.info("[HummingOS] OPFS is not available. Application packages use IndexedDB storage."), this.startAutoLock(), await Di(this), await this.refreshDesktopItems(), this.ready = !0;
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
  get taskbarTransparencyEffective() {
    return this.prefs.taskbarTransparencyCustom ? this.prefs.taskbarTransparency : this.prefs.taskbarMode === "floating" ? 45 : this.prefs.theme === "light" ? 0 : 45;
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
      const l = /^\s*(?:Exec|App|Application|Id|Target)\s*=\s*(.+?)\s*$/i.exec(a);
      l && l[1] && !r && (r = l[1]);
      const c = /^\s*Name\s*=\s*(.+?)\s*$/i.exec(a);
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
    const e = ++this.desktopRefreshSerial, t = await jh(this, Bx);
    if (e !== this.desktopRefreshSerial) return;
    const r = [], n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
    for (const o of t) {
      if (o.kind !== "file" || !o.name || o.name.startsWith(".") || i.has(o.path)) continue;
      i.add(o.path);
      const a = o.source === "terminal" ? "terminal" : "vfs";
      if (/\.desktop$/i.test(o.name)) {
        let l;
        try {
          l = await Do(this, o);
        } catch {
        }
        const c = this.resolveDesktopShortcut(o.name, l);
        if (c) {
          if (yu.includes(c.app.id) || n.has(c.app.id)) continue;
          n.add(c.app.id), r.push({
            id: "desk:app:" + o.path,
            kind: "app",
            name: c.label,
            path: o.path,
            source: a,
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
        source: a,
        ...o.size ? { size: o.size } : {}
      });
    }
    e === this.desktopRefreshSerial && (r.sort((o, a) => o.name.localeCompare(a.name)), this.desktopVfsItems = r);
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
      return await Do(this, {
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
        const i = await zs(this, r);
        await this.promptInstallHmng(new Uint8Array(await i.arrayBuffer()), e.name);
      } catch (i) {
        this.showToast("Could not install " + e.name + ": " + li(i), "error");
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
      mime: kt(e.name),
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
      taskbarTransparencyCustom: this.prefs.taskbarTransparencyCustom,
      taskbarDefaultsRevision: 4,
      taskbarMode: this.prefs.taskbarMode,
      taskbarLiquidGlass: this.prefs.taskbarLiquidGlass,
      taskbarShowSeconds: this.prefs.taskbarShowSeconds,
      taskbarIconSize: this.prefs.taskbarIconSize,
      taskbarDragTransparent: this.prefs.taskbarDragTransparent,
      islandTopBar: this.prefs.islandTopBar,
      topBarTransparency: this.prefs.topBarTransparency,
      accentColor: this.prefs.accentColor,
      fontScale: this.prefs.fontScale,
      zoomLevel: this.prefs.zoomLevel,
      hummingbirdIcons: this.prefs.hummingbirdIcons,
      monochromeIcons: this.prefs.monochromeIcons,
      monochromeIconTint: this.prefs.monochromeIconTint,
      monochromeIconColor: this.prefs.monochromeIconColor,
      appCornerRadius: this.prefs.appCornerRadius,
      appCornerRevision: 5,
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
    e === "taskbarTransparency" && (this.prefs.taskbarTransparencyCustom = !0), this.prefs[e] = t, this.savePrefs();
  }
  setZoomLevel(e) {
    const t = Uh.includes(Number(e)) ? Number(e) : 100;
    if (t === this.prefs.zoomLevel) return;
    const r = this.viewportWidth, n = this.viewportHeight;
    this.prefs.zoomLevel = t, this.fitWindows({
      oldWidth: r,
      oldHeight: n
    }), this.savePrefs();
  }
  fitWindows(e) {
    const t = this.viewportWidth, r = this.viewportHeight, n = e ? t / e.oldWidth : 1, i = e ? r / e.oldHeight : 1, o = Math.max(260, t - 8), a = Math.max(200, r - 50), l = (c) => {
      c.width = Math.max(260, Math.min(o, c.width)), c.height = Math.max(200, Math.min(a, c.height)), c.left = Math.max(4, Math.min(Math.max(4, t - c.width - 4), c.left)), c.top = Math.max(30, Math.min(Math.max(30, r - 48 - c.height), c.top));
    };
    for (const c of this.windows)
      c.maximized || (e && (c.left *= n, c.top *= i, c.width *= n, c.height *= i), l(c), c.restore && (e && (c.restore.left *= n, c.restore.top *= i, c.restore.width *= n, c.restore.height *= i), l(c.restore)));
  }
  resetPrefs() {
    const e = this.prefs.userName, t = this.activeAccountId, r = this.viewportWidth, n = this.viewportHeight;
    this.prefs = {
      ...Ic(),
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
    this.prefs.wallpaper = il(e).id, this.savePrefs();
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
      const d = [...this.prefs.desktopAppIds], f = d.indexOf(e), v = f + r;
      if (f < 0 || v < 0 || v >= d.length) return;
      [d[f], d[v]] = [d[v], d[f]], this.prefs.desktopAppIds = d;
      const p = this.iconPositions[d[f]], h = this.iconPositions[d[v]];
      p && h && (this.iconPositions = {
        ...this.iconPositions,
        [d[f]]: {
          x: h.x,
          y: h.y
        },
        [d[v]]: {
          x: p.x,
          y: p.y
        }
      }), this.savePrefs();
      return;
    }
    const i = [...this.prefs.pinnedAppIds], o = i.indexOf(e);
    if (o >= 0) {
      const d = o + r;
      if (d < 0 || d >= i.length) return;
      [i[o], i[d]] = [i[d], i[o]], this.prefs.pinnedAppIds = i, this.savePrefs();
      return;
    }
    const a = this.windows.find((d) => d.id === n) || this.windows.find((d) => d.appId === e);
    if (!a) return;
    const l = [...this.windows], c = l.findIndex((d) => d.id === a.id), u = c + r;
    c < 0 || u < 0 || u >= l.length || ([l[c], l[u]] = [l[u], l[c]], this.windows = l);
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
    const i = this.viewportWidth, o = this.viewportHeight, a = Math.max(300, i - 28), l = Math.max(220, o - 100), c = Math.min(n.window.width || 760, a), u = Math.min(n.window.height || 540, l), d = this.windows.length % 5 * 14, f = Math.max(44, Math.min(o - u - 65, (o - u - 44) / 2 + 34 + d)), v = {
      id: "w" + ++this.serial,
      appId: n.id,
      title: n.name,
      left: Math.max(10, (i - c) / 2 + d),
      top: f,
      width: c,
      height: u,
      minimized: !1,
      maximized: !1,
      z: ++this.topZ
    };
    this.windows = [...this.windows, v], this.focusedId = v.id, this.ensureBuiltinStyles(n);
  }
  ensureBuiltinStyles(e) {
    if (e.runtime !== "builtin" || !e.component) return Promise.resolve();
    const t = jx[e.component];
    if (!t) return Promise.resolve();
    const r = "hummingos-app-style-" + e.component;
    if (document.getElementById(r)) return Promise.resolve();
    const n = this.stylePromises.get(r);
    if (n) return n;
    const i = (async () => {
      try {
        const o = await fetch(`./assets/apps/${t}/index.html?v=${encodeURIComponent(this.version)}`, { cache: "no-cache" });
        if (!o.ok) return;
        const a = await o.text(), l = new DOMParser().parseFromString(a, "text/html"), c = Array.from(l.querySelectorAll("style")).map((d) => d.textContent || "").join(`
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
      const a = o || await this.accountService.ensure(i), l = await this.accountService.setPassword(a.id, t, n);
      this.accounts = this.accountService.list(), this.activeAccountId = l.id, this.prefs.userName = l.name, this.prefs.activeAccountId = l.id, this.savePrefs(), this.finishSignIn(l);
    } catch (a) {
      this.lock.error = li(a);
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
    const r = await Mb(t);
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
      return this.showToast("Could not import HTML app: " + li(r), "error"), null;
    }
  }
  async promptInstallHmng(e, t = "application.hmng") {
    try {
      const r = await this.installer.inspectHmng(e), n = r.manifest, i = !!r.existing, o = i ? r.updateAddsPermissions : n.permissions;
      if (!o.length) {
        const a = i ? r.existing?.grantedPermissions || [] : n.permissions, l = await this.installer.installHmng(e, {
          permissions: a,
          fileName: t
        });
        return await this.refreshApps(), this.showToast((i ? "Updated " : "Installed ") + l.name), {
          installed: !0,
          id: l.id,
          name: l.name
        };
      }
      return await new Promise((a) => {
        this.installPrompt = {
          manifest: n,
          inspection: r,
          bytes: e,
          fileName: t,
          requested: n.permissions,
          selected: o.slice(),
          updating: i,
          resolve: a
        };
      });
    } catch (r) {
      const n = li(r);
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
        const r = li(t);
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
      this.showToast(li(r), "error");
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
        this.showToast(li(r), "error");
      }
  }
  async verifyPackage(e) {
    try {
      const t = await lo(e);
      return {
        ok: !0,
        message: t.manifest.name + " " + t.manifest.version + " is a valid HMNG package."
      };
    } catch (t) {
      return {
        ok: !1,
        message: li(t)
      };
    }
  }
  createHostBridge(e, t, r) {
    return nx({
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
          if (a) return "data:text/javascript;charset=utf-8;base64," + df(new TextEncoder().encode(a));
        } catch {
        }
        const i = await fetch(`./assets/platform/react.js?v=${encodeURIComponent(this.version)}`, { cache: "force-cache" });
        if (!i.ok) throw new Error("HTTP " + i.status);
        const o = await i.text();
        return "data:text/javascript;charset=utf-8;base64," + df(new TextEncoder().encode(o));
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
      return localStorage.setItem(e, JSON.stringify(t)), e === $x && this.refreshDesktopItems(), !0;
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
}, Eu = /* @__PURE__ */ new Map();
function Zx(e, t) {
  Eu.set(e, t);
}
function Gx(e) {
  Eu.delete(e);
}
function Yo(e) {
  return e ? Eu.get(e) : void 0;
}
var Vx = /* @__PURE__ */ j('<header class="os-island-topbar" role="toolbar" aria-label="Top bar"><button type="button" class="os-island-brand" aria-label="About HummingOS" title="About HummingOS" data-about-toggle=""><img src="./assets/humming.png" alt=""/> <span>HummingOS</span></button> <button type="button" class="os-island-search" aria-label="Search apps" title="Search apps" data-island-search=""><svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="7" r="4.4"></circle><path d="M10.4 10.4L14 14" stroke-linecap="round"></path></svg></button> <span class="os-task-separator"></span> <div class="os-island-spacer"></div> <button type="button" class="os-island-theme" title="Switch theme" aria-label="Switch theme" data-island-theme=""> </button> <button type="button" class="os-island-date" title="Show date" aria-label="Show date" data-island-date=""> </button> <button type="button" class="os-island-clock" title="Quick settings and clock" aria-label="Quick settings and clock" data-island-clock=""><strong> </strong></button></header>');
function Kx(e, t) {
  It(t, !0);
  const r = /* @__PURE__ */ he(() => Tu.find((p) => p.id === t.controller.prefs.theme)?.label || t.controller.prefs.theme);
  var n = Vx(), i = A(n), o = m(i, 2), a = m(o, 6), l = R(a, !0), c = m(a, 2), u = R(c, !0), d = m(c, 2), f = A(d), v = R(f, !0);
  x(d), x(n), q(() => {
    F(l, s(r)), F(u, t.controller.clock.date), F(v, t.controller.clock.time);
  }), M("click", i, () => t.controller.openAbout()), M("click", o, () => t.controller.toggleLauncher(!0)), M("click", a, () => t.controller.toggleTheme()), M("click", c, () => t.controller.toggleDate()), M("click", d, () => t.controller.toggleQuick()), C(e, n), Tt();
}
Qt(["click"]);
var Jx = /* @__PURE__ */ j('<img class="os-app-icon-img" draggable="false"/>');
function Pn(e, t) {
  It(t, !0);
  let r = Qn(t, "hummingbird", 3, !1), n = /* @__PURE__ */ B(!1);
  const i = /* @__PURE__ */ he(() => Ps(t.app, !1) || Nh(t.app)), o = /* @__PURE__ */ he(() => r() && !s(n) && Ps(t.app, !0) || s(i));
  nr(() => {
    r() || w(n, !1);
  });
  function a() {
    r() && !s(n) && w(n, !0);
  }
  var l = Gr(), c = At(l), u = (d) => {
    var f = Jx();
    q(() => {
      K(f, "src", s(o)), K(f, "alt", t.app?.name || "App icon");
    }), lr("error", f, a), ua(f), C(d, f);
  };
  oe(c, (d) => {
    s(o) && d(u);
  }), C(e, l), Tt();
}
function ol() {
  const e = document.querySelector("#os-workspace");
  return e ? {
    width: e.clientWidth,
    height: e.clientHeight
  } : {
    width: window.innerWidth,
    height: Math.max(200, window.innerHeight - 44)
  };
}
function co(e, t, r = 70, n = 76) {
  const i = ol(), o = 4, a = Math.max(o, i.width - r - o), l = Math.max(o, i.height - n - o);
  return {
    x: Math.round(Math.max(o, Math.min(a, e))),
    y: Math.round(Math.max(o, Math.min(l, t)))
  };
}
function Zh(e, t) {
  const r = ol(), n = 70, i = 76, o = Math.max(1, Math.floor((r.width - 28 + 8) / 78)), a = Math.max(1, Math.floor((r.height - 28 + 8) / 84)), l = {};
  return e.forEach((c, u) => {
    let d = 14, f = 14;
    t === "right" ? (d = r.width - 14 - n - Math.floor(u / a) * 78, f = 14 + u % a * 84) : t === "left" ? (d = 14 + Math.floor(u / a) * 78, f = 14 + u % a * 84) : (d = 14 + u % o * 78, f = 14 + Math.floor(u / o) * 84), l[c] = co(d, f, n, i);
  }), l;
}
function Yx(e, t) {
  const r = {}, n = [], i = [];
  for (const f of e) {
    const v = t?.[f];
    if (v && Number.isFinite(Number(v.x)) && Number.isFinite(Number(v.y))) {
      const p = co(Number(v.x), Number(v.y));
      r[f] = p, n.push(p);
    } else i.push(f);
  }
  if (!Object.keys(r).length) return Zh(e, "left");
  if (!i.length) return r;
  const o = ol(), a = 78, l = 84, c = Math.max(1, Math.floor((o.width - 28 + 8) / a)), u = Math.max(1, Math.floor((o.height - 28 + 8) / l)), d = (f, v) => n.some((p) => Math.abs(p.x - f) < 70 * 0.7 && Math.abs(p.y - v) < 76 * 0.7);
  for (const f of i) {
    let v = null;
    for (let g = 0; g < 3 && !v; g++) for (let b = 0; b < c * u; b++) {
      let S = 0, I = 0;
      g === 0 ? (S = Math.floor(b / u), I = b % u) : g === 1 ? (I = Math.floor(b / c), S = b % c) : (S = (Math.floor(b / u) + 1) % c, I = b % u);
      const k = 14 + S * a, y = 14 + I * l;
      if (!(k + 70 > o.width || y + 76 > o.height) && !d(k, y)) {
        v = {
          x: k,
          y
        };
        break;
      }
    }
    const p = v || co(14 + c * a, 14), h = co(p.x, p.y);
    r[f] = h, n.push(h);
  }
  return r;
}
var Xx = /* @__PURE__ */ j('<button><span class="os-app-icon"><!></span> <small> </small></button>'), Qx = /* @__PURE__ */ j('<img class="os-desktop-file-image" draggable="false"/>'), eS = /* @__PURE__ */ j('<button><span class="os-app-icon os-desktop-vfs-icon"><!></span> <small> </small></button>'), tS = /* @__PURE__ */ j('<div class="os-desktop-icons"><!> <!></div>');
function rS(e, t) {
  It(t, !0);
  const r = /* @__PURE__ */ he(() => t.controller.desktopIconIds);
  let n = /* @__PURE__ */ B(null), i = /* @__PURE__ */ B(We({})), o = /* @__PURE__ */ B(null), a = null, l = null, c;
  function u(y, _) {
    return s(r).every((E) => y[E] && _[E] && y[E].x === _[E].x && y[E].y === _[E].y);
  }
  nr(() => {
    const y = Yx(s(r), t.controller.iconPositions);
    u(y, Mi(() => s(i))) || w(i, y, !0);
  }), nr(() => {
    t.controller.prefs.zoomLevel, requestAnimationFrame(() => {
      s(o) || b();
    });
  });
  function d(y) {
    w(i, y, !0), t.controller.saveIconPositions(y);
  }
  function f(y, _) {
    if (y.button !== 0) return;
    y.stopPropagation();
    const E = s(i)[_] || {
      x: 16,
      y: 16
    };
    w(o, {
      id: _,
      pointerId: y.pointerId,
      startX: y.clientX,
      startY: y.clientY,
      originX: E.x,
      originY: E.y,
      moved: !1
    }, !0), w(n, _, !0);
    try {
      y.currentTarget.setPointerCapture(y.pointerId);
    } catch {
    }
  }
  function v(y) {
    if (!s(o) || y.pointerId !== s(o).pointerId) return;
    const _ = t.controller.uiScale || 1, E = (y.clientX - s(o).startX) / _, T = (y.clientY - s(o).startY) / _;
    if (!s(o).moved && Math.hypot(E, T) < 5) return;
    s(o).moved || w(o, {
      ...s(o),
      moved: !0
    }, !0), y.preventDefault();
    const N = co(s(o).originX + E, s(o).originY + T, 70, 76);
    w(i, {
      ...s(i),
      [s(o).id]: N
    }, !0);
  }
  function p(y) {
    if (!s(o) || y.pointerId !== s(o).pointerId) return;
    const _ = s(o);
    w(o, null), w(n, null);
    try {
      y.currentTarget.releasePointerCapture(y.pointerId);
    } catch {
    }
    _.moved && (d({ ...s(i) }), a = _.id, l && clearTimeout(l), l = setTimeout(() => {
      a = null;
    }, 450));
  }
  function h(y, _, E = !1) {
    if (a === _) {
      y.preventDefault(), y.stopPropagation(), a = null, l && (clearTimeout(l), l = null);
      return;
    }
    if (E) {
      const T = t.controller.desktopVfsItems.find((N) => N.id === _);
      T && t.controller.openDesktopItem(T);
      return;
    }
    t.controller.openApp(_);
  }
  function g(y, _) {
    y.preventDefault(), y.stopPropagation();
    const E = document.querySelector("#os-workspace")?.getBoundingClientRect(), T = t.controller.uiScale || 1;
    t.controller.openIconContextMenu(_, "desktop", E ? (y.clientX - E.left) / T : y.clientX, E ? (y.clientY - E.top) / T : y.clientY);
  }
  function b() {
    const y = {};
    for (const _ of s(r)) {
      const E = s(i)[_] || {
        x: 16,
        y: 16
      };
      y[_] = co(E.x, E.y, 70, 76);
    }
    u(y, s(i)) || d(y);
  }
  kr(() => {
    window.addEventListener("resize", b);
  }), Ni(() => {
    window.removeEventListener("resize", b), l && clearTimeout(l);
  });
  var S = tS(), I = A(S);
  tt(I, 17, () => t.controller.desktopApps, (y) => y.id, (y, _) => {
    const E = /* @__PURE__ */ he(() => s(i)[s(_).id] || {
      x: 16,
      y: 16
    });
    var T = Xx();
    let N;
    var D = A(T), W = A(D);
    Pn(W, {
      get app() {
        return s(_);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), x(D);
    var Z = m(D, 2), ue = R(Z, !0);
    x(T), q(() => {
      N = Ge(T, 1, "os-desktop-icon", null, N, { dragging: s(n) === s(_).id }), K(T, "data-desktop-app", s(_).id), ln(T, `left:${s(E).x}px;top:${s(E).y}px`), K(T, "aria-label", s(_).name), K(D, "data-app-icon", s(_).id), F(ue, s(_).name);
    }), M("pointerdown", T, (ie) => f(ie, s(_).id)), M("pointermove", T, v), M("pointerup", T, p), lr("pointercancel", T, p), lr("dragstart", T, (ie) => ie.preventDefault()), M("click", T, (ie) => h(ie, s(_).id)), M("contextmenu", T, (ie) => g(ie, s(_).id)), C(y, T);
  });
  var k = m(I, 2);
  tt(k, 17, () => t.controller.desktopVfsItems, (y) => y.id, (y, _) => {
    const E = /* @__PURE__ */ he(() => s(i)[s(_).id] || {
      x: 16,
      y: 16
    }), T = /* @__PURE__ */ he(() => s(_).kind === "app" ? t.controller.appFor(s(_).appId || "") : void 0);
    var N = eS();
    let D;
    var W = A(N), Z = A(W), ue = (de) => {
      Pn(de, {
        get app() {
          return s(T);
        },
        get hummingbird() {
          return t.controller.prefs.hummingbirdIcons;
        }
      });
    }, ie = (de) => {
      var Pe = Qx();
      q((ze) => {
        K(Pe, "src", ze), K(Pe, "alt", s(_).name);
      }, [() => ro(s(_).name)]), C(de, Pe);
    };
    oe(Z, (de) => {
      s(T) ? de(ue) : de(ie, -1);
    }), x(W);
    var U = m(W, 2), ke = R(U, !0);
    x(N), q(() => {
      D = Ge(N, 1, "os-desktop-icon", null, D, { dragging: s(n) === s(_).id }), K(N, "data-desktop-file", s(_).path), K(N, "data-desktop-kind", s(_).kind), ln(N, `left:${s(E).x}px;top:${s(E).y}px`), K(N, "aria-label", s(_).name), K(W, "data-app-icon", s(_).kind === "app" ? s(_).appId : s(_).id), F(ke, s(_).name);
    }), M("pointerdown", N, (de) => f(de, s(_).id)), M("pointermove", N, v), M("pointerup", N, p), lr("pointercancel", N, p), lr("dragstart", N, (de) => de.preventDefault()), M("click", N, (de) => h(de, s(_).id, !0)), C(y, N);
  }), x(S), dt(S, (y) => c = y, () => c), C(e, S), Tt();
}
Qt([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "contextmenu"
]);
var nS = /* @__PURE__ */ j('<iframe class="hummingweb-app-frame" title="HummingWeb Browser" loading="eager" allow="fullscreen; autoplay; clipboard-read; clipboard-write"></iframe>');
function iS(e, t) {
  It(t, !0);
  let r;
  const n = "hummingweb-20261223-4";
  function i(u, ...d) {
    try {
      const f = r?.contentWindow;
      if (f && typeof f[u] == "function")
        return f[u](...d), !0;
    } catch {
    }
    try {
      r?.contentWindow?.postMessage({
        type: "hummingos-browser-command",
        action: u,
        detail: d[0]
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
  function a() {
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
    const d = u.data;
    !d || typeof d != "object" || (d.type === "humming-extension-log" && console.debug("[HummingWeb extension]", d), d.type === "hummingos-theme-request" && a(), d.type === "hummingos-browser-focus" && t.controller.focusWindow(t.win.id), d.type === "hummingos-browser-close-window" && t.controller.closeWindow(t.win.id));
  }
  nr(() => {
    t.controller.prefs.theme, a();
  }), kr(() => {
    Zx(t.win.id, o), window.addEventListener("message", l);
  }), Ni(() => {
    Gx(t.win.id), window.removeEventListener("message", l);
    try {
      r && (r.src = "about:blank");
    } catch {
    }
  });
  var c = nS();
  K(c, "src", `./assets/apps/HummingWeb/index.html?v=${n}`), dt(c, (u) => r = u, () => r), lr("load", c, a), ua(c), C(e, c), Tt();
}
var oS = /* @__PURE__ */ j('<span class="files-crumb-sep">›</span>'), aS = /* @__PURE__ */ j('<!> <button type="button" class="files-crumb"> </button>', 1), sS = /* @__PURE__ */ j('<button type="button" class="files-nav" data-files-up="" title="Up one folder">↑</button> <div class="files-pathbar" aria-label="Current folder"></div>', 1), lS = /* @__PURE__ */ j('<strong class="files-view-title"> </strong>'), cS = /* @__PURE__ */ j('<input class="files-filter" type="search" placeholder="Find in folder" aria-label="Find in folder"/> <button type="button" data-files-new-file="">+ File</button> <button type="button" data-files-new-folder="">+ Folder</button> <button type="button" data-files-import="">Import</button> <input type="file" multiple="" hidden=""/>', 1), uS = /* @__PURE__ */ j('<div class="files-create-bar"><span> <b> </b></span> <input data-files-create-input="" type="text"/> <button type="button" class="editor-save" data-files-create-confirm="">Create</button> <button type="button">Cancel</button></div>'), Ya = /* @__PURE__ */ j('<button type="button"><span class="files-nav-icon"><img draggable="false"/></span><span> </span></button>'), dS = /* @__PURE__ */ j('<div class="files-network" data-files-network=""><img class="files-network-icon" alt="Network" draggable="false"/> <h3> </h3> <dl><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Connection</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>Secure context</dt><dd> </dd></div></dl></div>'), fS = /* @__PURE__ */ j('<button type="button"><img class="files-recent-icon" alt="Recent locations" draggable="false"/> <span><b> </b><small> </small></span></button>'), pS = /* @__PURE__ */ j('<div class="files-empty"><img class="files-empty-folder" alt="Recent locations" draggable="false"/><b>No recent locations yet</b></div>'), hS = /* @__PURE__ */ j('<div class="files-recent-locations"><!></div>'), mS = /* @__PURE__ */ j('<div class="files-empty"><span class="files-spinner"></span><b>Loading folders and files…</b></div>'), vS = /* @__PURE__ */ j('<div class="files-empty"><img class="files-empty-folder" alt="File" draggable="false"/><b>Could not list this folder.</b><small> </small></div>'), gS = /* @__PURE__ */ j('<button type="button"><span class="files-tile-icon"><img class="files-file-icon" draggable="false"/></span> <span class="files-tile-name"> </span></button>'), ff = /* @__PURE__ */ j('<div class="files-grid"></div>'), bS = /* @__PURE__ */ j('<div class="files-empty"><img class="files-empty-folder" alt="Wastebin" draggable="false"/><b>Wastebin is empty</b></div>'), wS = /* @__PURE__ */ j('<img class="files-folder-icon" draggable="false"/>'), _S = /* @__PURE__ */ j('<img class="files-thumb" draggable="false"/>'), yS = /* @__PURE__ */ j('<img class="files-file-icon" draggable="false"/>'), kS = /* @__PURE__ */ j('<button type="button"><span class="files-tile-icon"><!></span> <span class="files-tile-name"> </span></button>'), xS = /* @__PURE__ */ j('<div class="files-empty"><img class="files-empty-folder" alt="Folder" draggable="false"/> <b> </b></div>'), SS = /* @__PURE__ */ j('<img class="files-detail-folder" draggable="false"/>'), AS = /* @__PURE__ */ j('<img class="files-detail-image"/>'), IS = /* @__PURE__ */ j('<small class="files-detail-note">Image preview is not available.</small>'), TS = /* @__PURE__ */ j('<img class="files-detail-file" draggable="false"/> <!>', 1), ES = /* @__PURE__ */ j("<div><dt>Size</dt><dd> </dd></div>"), OS = /* @__PURE__ */ j("<div><dt>Modified</dt><dd> </dd></div>"), PS = /* @__PURE__ */ j('<button type="button" data-files-download="">Download</button>'), MS = /* @__PURE__ */ j('<div class="files-detail-preview"><!></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Type</dt><dd> </dd></div> <!> <div><dt>Storage</dt><dd> </dd></div> <!></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-files-open=""> </button> <!> <button type="button" class="danger" data-files-delete="">Delete</button></div>', 1), NS = /* @__PURE__ */ j('<div class="files-detail-preview"><img class="files-detail-file" draggable="false"/></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Deleted</dt><dd> </dd></div> <div><dt>Size</dt><dd> </dd></div></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-trash-restore="">Restore</button> <button type="button" class="danger" data-trash-delete="">Delete forever</button></div>', 1), zS = /* @__PURE__ */ j('<div class="files-details-placeholder"><b>Details</b></div>'), CS = /* @__PURE__ */ j('<div class="files-viewer-backdrop" role="presentation"><section class="files-viewer" role="dialog" aria-modal="true"><header><b> </b> <button type="button" data-files-viewer-close="">Close</button></header> <div class="files-viewer-body"><img/></div> <footer><small> </small> <button type="button" data-files-viewer-download="">Download</button></footer></section></div>'), DS = /* @__PURE__ */ j('<div class="files-app files-browser"><div class="files-toolbar"><div class="files-breadcrumb"><button type="button" class="files-nav" data-files-back="" title="Back">‹</button> <button type="button" class="files-nav" data-files-forward="" title="Forward">›</button> <!></div> <div class="files-toolbar-actions"><!> <button type="button" class="files-icon-button" data-files-refresh="" title="Refresh">⟳</button> <button type="button" class="files-icon-button" data-files-open-files-home="" title="Home">⌂</button></div></div> <!> <div class="files-content files-dolphin"><aside class="files-sidebar"><b>Places</b> <!> <button type="button" data-files-place="trash"><span class="files-nav-icon"><img alt="Wastebin" draggable="false"/></span><span> </span></button> <b>Remote</b> <!> <b>Recent</b> <!> <b>Devices</b> <!> <div class="files-sidebar-foot"><small>Storage</small> <em> </em></div></aside> <section class="files-main"><div class="files-stage"><!></div> <div data-files-details=""><!></div></section></div> <div class="files-foot"><span><!></span> <span> </span></div> <!></div>');
function RS(e, t) {
  It(t, !0);
  const r = "./assets/apps/Files/img/", n = {
    [St]: "home.png",
    [St + "/Desktop"]: "desktop.png",
    [St + "/Documents"]: "documents.png",
    [St + "/Downloads"]: "downloads.png",
    [St + "/Music"]: "music.png",
    [St + "/Pictures"]: "pictures.png",
    [St + "/Videos"]: "videos.png"
  };
  function i(O) {
    return r + (n[ft(O || "/home/hummingbird")] || "folder.png");
  }
  function o(O) {
    return r + O + ".png";
  }
  const a = [
    {
      id: "home",
      label: "Home",
      icon: "home",
      image: i(St),
      path: St
    },
    {
      id: "desktop",
      label: "Desktop",
      icon: "desktop",
      image: i(St + "/Desktop"),
      path: St + "/Desktop"
    },
    {
      id: "documents",
      label: "Documents",
      icon: "documents",
      image: i(St + "/Documents"),
      path: St + "/Documents"
    },
    {
      id: "downloads",
      label: "Downloads",
      icon: "downloads",
      image: i(St + "/Downloads"),
      path: St + "/Downloads"
    },
    {
      id: "music",
      label: "Music",
      icon: "music",
      image: i(St + "/Music"),
      path: St + "/Music"
    },
    {
      id: "pictures",
      label: "Pictures",
      icon: "pictures",
      image: i(St + "/Pictures"),
      path: St + "/Pictures"
    },
    {
      id: "videos",
      label: "Videos",
      icon: "videos",
      image: i(St + "/Videos"),
      path: St + "/Videos"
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
  let u = /* @__PURE__ */ B(We(St)), d = /* @__PURE__ */ B(""), f = /* @__PURE__ */ B("home"), v = /* @__PURE__ */ B(We([])), p = /* @__PURE__ */ B(We([])), h = /* @__PURE__ */ B(We([])), g = /* @__PURE__ */ B(!1), b = /* @__PURE__ */ B(""), S = /* @__PURE__ */ B(""), I = /* @__PURE__ */ B(null), k = /* @__PURE__ */ B(We({})), y = /* @__PURE__ */ B(We({})), _ = /* @__PURE__ */ B(null), E = /* @__PURE__ */ B(null), T = /* @__PURE__ */ B(We([St])), N = /* @__PURE__ */ B(0), D = /* @__PURE__ */ B(""), W = /* @__PURE__ */ B(""), Z = /* @__PURE__ */ B(void 0), ue = /* @__PURE__ */ B(void 0), ie = 0, U = 0, ke = [], de = 0, Pe = 0, ze = {
    key: "",
    time: 0
  }, Re = !1;
  const $ = /* @__PURE__ */ he(() => s(v).find((O) => O.key === s(I)) || null), be = /* @__PURE__ */ he(() => s(p).find((O) => "trash:" + O.id === s(I)) || null), ne = /* @__PURE__ */ he(() => s(S).trim() ? s(v).filter((O) => O.name.toLowerCase().includes(s(S).trim().toLowerCase())) : s(v)), ce = /* @__PURE__ */ he(() => s(N) > 0), xe = /* @__PURE__ */ he(() => s(N) < s(T).length - 1), pe = /* @__PURE__ */ he(() => s(d) === ""), Ae = /* @__PURE__ */ he(() => Qe(s(u), s(d))), De = /* @__PURE__ */ he(() => t.controller.networkInfo), $e = /* @__PURE__ */ he(() => [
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
      image: i(Ms),
      path: Ms
    },
    {
      id: "root",
      label: "Root file system",
      icon: "root",
      image: o("root"),
      path: "/"
    }
  ]), Ve = /* @__PURE__ */ he(() => {
    const O = ft(s(u)).split("/").filter(Boolean), L = [{
      label: "/",
      path: "/"
    }];
    let G = "";
    for (const re of O)
      G += "/" + re, L.push({
        label: re,
        path: G
      });
    return L;
  });
  function Qe(O, L) {
    if (L === "network") return "Network";
    if (L === "recent-files") return "Recent Files";
    if (L === "recent-locations") return "Recent Locations";
    if (L === "trash") return "Wastebin";
    const G = ft(O);
    if (G === "/home/hummingbird") return "Home";
    const re = a.find((we) => we.path === G);
    return re ? re.label : G === "/home/hummingbird/Workspace" ? "Workspace" : G === "/" ? "Root file system" : G;
  }
  function st(O) {
    const L = ft(O);
    return [...a, ...s($e)].find((G) => G.path === L)?.id || "";
  }
  function Ke() {
    for (const O of ke) try {
      URL.revokeObjectURL(O);
    } catch {
    }
    ke = [];
  }
  function lt() {
    U += 1, Ke(), w(k, {}, !0), w(y, {}, !0), w(_, null), w(E, null);
  }
  async function Ht(O) {
    try {
      if (O.source === "terminal") {
        const we = await Do(t.controller, O);
        if (we.startsWith("data:image/")) return we;
        const Te = new Blob([we], { type: kt(O.name) || "image/svg+xml" });
        if (Te.size > 8388608) return null;
        const se = URL.createObjectURL(Te);
        return ke.push(se), se;
      }
      const L = await zs(t.controller, O);
      if (L.size > 8388608) return null;
      const G = L.type ? L : new Blob([L], { type: kt(O.name) || "application/octet-stream" }), re = URL.createObjectURL(G);
      return ke.push(re), re;
    } catch {
      return null;
    }
  }
  function Ot(O) {
    if (w(y, {
      ...s(y),
      [O]: !0
    }, !0), s(k)[O]) {
      const L = { ...s(k) };
      try {
        URL.revokeObjectURL(L[O]);
      } catch {
      }
      delete L[O], w(k, L, !0);
    }
    s($)?.key === O && w(_, null), s(E)?.entry.key === O && (w(E, null), t.controller.showToast("Could not show that image.", "error"));
  }
  async function bt(O) {
    if (O.kind !== "file" || !wn(O)) return null;
    if (s(k)[O.key] && !s(y)[O.key]) return s(k)[O.key];
    if (s(y)[O.key]) return null;
    if ((O.size || 0) > 8388608)
      return w(y, {
        ...s(y),
        [O.key]: !0
      }, !0), null;
    const L = await Ht(O);
    return Re ? null : L ? (w(k, {
      ...s(k),
      [O.key]: L
    }, !0), L) : (w(y, {
      ...s(y),
      [O.key]: !0
    }, !0), null);
  }
  async function me(O) {
    const L = s(v).filter((G) => G.kind === "file" && wn(G));
    for (const G of L) {
      if (O !== ie) return;
      await bt(G);
    }
  }
  async function _e(O) {
    const L = ++ie;
    lt(), w(g, !0), w(b, ""), O || w(I, null);
    try {
      if (s(d) === "trash")
        w(p, Oa(t.controller), !0), w(v, [], !0);
      else if (s(d) === "recent-locations")
        w(h, Ac(t.controller), !0), w(v, [], !0);
      else if (s(d) === "recent-files")
        w(v, await Dx(t.controller), !0), w(p, [], !0);
      else if (s(d) === "network")
        w(v, [], !0), w(p, [], !0);
      else {
        const G = await jh(t.controller, s(u));
        if (L !== ie) return;
        w(v, G, !0), w(p, [], !0);
      }
      w(p, Oa(t.controller), !0), w(h, Ac(t.controller), !0);
    } catch (G) {
      if (L !== ie) return;
      w(b, G instanceof Error ? G.message : String(G), !0), w(v, [], !0);
    } finally {
      L === ie && w(g, !1);
    }
    if (L === ie) {
      if (O) {
        const G = s(v).find((re) => re.name === O);
        if (G && (w(I, G.key, !0), wn(G))) {
          const re = await bt(G);
          s(I) === G.key && w(_, re, !0);
        }
      } else if (s(I)) {
        const G = s(v).find((re) => re.key === s(I));
        G ? wn(G) && w(_, await bt(G), !0) : w(I, null);
      }
      me(L);
    }
  }
  async function Le(O, L = {}) {
    const G = ft(O);
    w(d, ""), w(u, G, !0), w(S, ""), w(D, ""), w(I, null), w(f, L.activeId !== void 0 ? L.activeId : st(G), !0), L.record !== !1 && (w(T, [...s(T).slice(0, s(N) + 1), G], !0), w(N, s(T).length - 1), Cx(t.controller, G)), t.controller.setWindowTitle(t.win.id, "Files — " + Qe(G, "")), await _e(L.selectName);
  }
  async function ht(O) {
    const L = s(N) + O;
    L < 0 || L >= s(T).length || (w(N, L), await Le(s(T)[L], {
      record: !1,
      activeId: st(s(T)[L])
    }));
  }
  async function ee() {
    s(u) !== "/" && await Le(Ti(s(u)));
  }
  async function te(O) {
    if (w(f, O.id, !0), O.special) {
      w(d, O.special, !0), w(I, null), w(S, ""), w(D, ""), t.controller.setWindowTitle(t.win.id, "Files — " + Qe(s(u), O.special)), await _e();
      return;
    }
    O.path && await Le(O.path, { activeId: O.id });
  }
  async function z(O) {
    if (w(I, O.key, !0), w(b, ""), wn(O)) {
      const L = s(k)[O.key] || await bt(O);
      s(I) === O.key && w(_, L || null, !0);
    } else w(_, null);
  }
  async function V(O) {
    const L = Date.now(), G = ze.key === O.key && L - ze.time < 450;
    if (ze = {
      key: G ? "" : O.key,
      time: L
    }, G) {
      await P(O);
      return;
    }
    await z(O);
  }
  async function ge(O) {
    const L = "trash:" + O.id, G = Date.now(), re = ze.key === L && G - ze.time < 450;
    if (ze = {
      key: re ? "" : L,
      time: G
    }, re) {
      await je(O);
      return;
    }
    w(I, L);
  }
  async function P(O) {
    if (O.kind === "dir") {
      await Le(O.path);
      return;
    }
    if (await z(O), Rx(O)) {
      t.controller.openTextEditor({
        name: O.name,
        path: O.path,
        source: O.source,
        workspaceId: O.workspaceId,
        mime: O.mime
      });
      return;
    }
    if (wn(O)) {
      const L = s(k)[O.key] || await bt(O);
      L ? w(E, {
        entry: O,
        url: L
      }, !0) : t.controller.showToast("Could not show that image.", "error");
      return;
    }
    t.controller.openTextEditor({
      name: O.name,
      path: O.path,
      source: O.source,
      workspaceId: O.workspaceId,
      mime: O.mime || kt(O.name)
    });
  }
  function Y(O) {
    s(pe) && (w(D, O, !0), w(W, O === "file" ? "untitled.txt" : "New folder", !0), requestAnimationFrame(() => {
      try {
        s(Z)?.focus(), s(Z)?.select();
      } catch {
      }
    }));
  }
  async function ye() {
    const O = s(W).trim();
    if (!O || O === "." || O === ".." || /[\\/]/.test(O)) {
      t.controller.showToast("Enter a valid name without slashes.", "error");
      return;
    }
    const L = Ns(s(u), O), G = s(D);
    try {
      if (G === "folder")
        await Ex(t.controller, L), w(D, ""), w(W, ""), await _e(O), t.controller.showToast("Created folder " + O);
      else {
        const re = await Bh(t.controller, L, "");
        w(D, ""), w(W, ""), await _e(O), t.controller.openTextEditor({
          name: re.name,
          path: re.path,
          source: re.source,
          workspaceId: re.workspaceId,
          mime: re.mime
        });
      }
    } catch (re) {
      t.controller.showToast("Could not create " + O + ": " + (re instanceof Error ? re.message : String(re)), "error");
    }
  }
  function ae() {
    w(D, ""), w(W, "");
  }
  async function Ne(O) {
    const L = O.currentTarget, G = Array.from(L.files || []);
    if (!G.length) return;
    if (!s(pe)) {
      t.controller.showToast("Open a folder before importing files.", "error"), L.value = "";
      return;
    }
    let re = 0;
    for (const we of G) try {
      const Te = Ns(s(u), we.name);
      s(u) === "/home/hummingbird/Workspace" ? await t.controller.importWorkspaceFile(we) : we.type.startsWith("text/") || ho(we.name) ? await mo(t.controller, { path: Te }, await we.text()) : await $h(t.controller, Te, we), re += 1;
    } catch (Te) {
      t.controller.showToast("Could not import " + we.name + ": " + (Te instanceof Error ? Te.message : String(Te)), "error");
    }
    L.value = "", re && (await _e(), t.controller.showToast("Imported " + re + " file" + (re === 1 ? "" : "s")));
  }
  async function Be(O) {
    try {
      const L = await zs(t.controller, O);
      t.controller.downloadBlob(O.name, L);
    } catch (L) {
      t.controller.showToast("Could not download " + O.name + ": " + (L instanceof Error ? L.message : String(L)), "error");
    }
  }
  async function Q(O) {
    const L = O.kind === "dir";
    if (await t.controller.confirm({
      title: "Delete " + O.name + "?",
      message: L ? "This folder and everything inside it will be removed." : "The file will be moved to the Wastebin when possible.",
      confirmLabel: "Delete",
      danger: !0
    }))
      try {
        let G = !1;
        L || (G = await Mx(t.controller, O)), G || await Wh(t.controller, O), s(I) === O.key && w(I, null), await _e(), t.controller.showToast(G ? "Moved to Wastebin: " + O.name : "Deleted " + O.name);
      } catch (G) {
        t.controller.showToast("Could not delete " + O.name + ": " + (G instanceof Error ? G.message : String(G)), "error");
      }
  }
  async function Se() {
    if (s($)) {
      await P(s($));
      return;
    }
    s(be) && await je(s(be));
  }
  async function je(O) {
    try {
      await Nx(t.controller, O), w(I, null), await _e(), t.controller.showToast("Restored " + O.name);
    } catch (L) {
      t.controller.showToast("Could not restore " + O.name + ": " + (L instanceof Error ? L.message : String(L)), "error");
    }
  }
  async function Je(O) {
    await t.controller.confirm({
      title: "Delete " + O.name + " forever?",
      message: "This cannot be undone.",
      confirmLabel: "Delete forever",
      danger: !0
    }) && (await zx(t.controller, O), w(I, null), await _e(), t.controller.showToast("Deleted " + O.name));
  }
  async function mt(O) {
    const L = ft(O.path || "/home/hummingbird");
    await Le(L, {
      activeId: st(L),
      selectName: O.selectName
    });
  }
  kr(() => {
    de = t.controller.systemFilesVersion;
    const O = t.controller.filesOpenRequest;
    O ? (Pe = O.id, mt(O)) : (t.controller.setWindowTitle(t.win.id, "Files — Home"), _e());
  }), nr(() => {
    const O = t.controller.systemFilesVersion;
    O !== de && (de = O, _e(s($)?.name));
  }), nr(() => {
    const O = t.controller.filesOpenRequest;
    !O || O.id === Pe || (Pe = O.id, mt(O));
  }), Ni(() => {
    Re = !0, ie += 1, U += 1, Ke();
  });
  var gt = DS(), ur = A(gt), dr = A(ur), jt = A(dr), Nt = m(jt, 2), Zt = m(Nt, 2), ir = (O) => {
    var L = sS(), G = At(L), re = m(G, 2);
    tt(re, 23, () => s(Ve), (we) => we.path, (we, Te, se) => {
      var Ee = aS(), Ce = At(Ee), Fe = (ot) => {
        var Ct = oS();
        C(ot, Ct);
      };
      oe(Ce, (ot) => {
        s(se) > 0 && ot(Fe);
      });
      var ct = m(Ce, 2), zt = R(ct, !0);
      q(() => {
        K(ct, "data-files-crumb", s(Te).path), F(zt, s(Te).label);
      }), M("click", ct, () => {
        Le(s(Te).path);
      }), C(we, Ee);
    }), x(re), q(() => G.disabled = s(u) === "/"), M("click", G, () => {
      ee();
    }), C(O, L);
  }, Ye = (O) => {
    var L = lS(), G = R(L, !0);
    q(() => F(G, s(Ae))), C(O, L);
  };
  oe(Zt, (O) => {
    s(d) === "" ? O(ir) : O(Ye, -1);
  }), x(dr);
  var Ue = m(dr, 2), xt = A(Ue), wt = (O) => {
    var L = cS(), G = At(L);
    qe(G);
    var re = m(G, 2), we = m(re, 2), Te = m(we, 2), se = m(Te, 2);
    dt(se, (Ee) => w(ue, Ee), () => s(ue)), q(() => {
      re.disabled = !s(pe), we.disabled = !s(pe), Te.disabled = !s(pe);
    }), hr(G, () => s(S), (Ee) => w(S, Ee)), M("click", re, () => Y("file")), M("click", we, () => Y("folder")), M("click", Te, () => s(ue)?.click()), M("change", se, Ne), C(O, L);
  };
  oe(xt, (O) => {
    s(d) === "" && O(wt);
  });
  var Gt = m(xt, 2), xr = m(Gt, 2);
  x(Ue), x(ur);
  var hn = m(ur, 2), mn = (O) => {
    var L = uS(), G = A(L), re = A(G), we = m(re), Te = R(we, !0);
    x(G);
    var se = m(G, 2);
    qe(se), dt(se, (Fe) => w(Z, Fe), () => s(Z));
    var Ee = m(se, 2), Ce = m(Ee, 2);
    x(L), q(() => {
      F(re, `${s(D) === "file" ? "New file in" : "New folder in"} `), F(Te, s(u)), K(se, "aria-label", s(D) === "file" ? "New file name" : "New folder name");
    }), M("keydown", se, (Fe) => {
      Fe.key === "Enter" && (Fe.preventDefault(), ye()), Fe.key === "Escape" && ae();
    }), hr(se, () => s(W), (Fe) => w(W, Fe)), M("click", Ee, () => {
      ye();
    }), M("click", Ce, ae), C(O, L);
  };
  oe(hn, (O) => {
    s(D) && s(pe) && O(mn);
  });
  var vn = m(hn, 2), gn = A(vn), mr = m(A(gn), 2);
  tt(mr, 17, () => a, (O) => O.id, (O, L) => {
    var G = Ya(), re = A(G), we = R(re), Te = m(re), se = R(Te, !0);
    x(G), q(() => {
      Ge(G, 1, _r(s(f) === s(L).id ? "active" : "")), K(G, "data-files-place", s(L).id), K(we, "src", s(L).image), K(we, "alt", s(L).label), F(se, s(L).label);
    }), M("click", G, () => {
      te(s(L));
    }), C(O, G);
  });
  var Lr = m(mr, 2), Dn = A(Lr), Ri = R(Dn), ei = m(Dn), Li = R(ei);
  x(Lr);
  var Rn = m(Lr, 4);
  tt(Rn, 17, () => l, (O) => O.id, (O, L) => {
    var G = Ya(), re = A(G), we = R(re), Te = m(re), se = R(Te, !0);
    x(G), q(() => {
      Ge(G, 1, _r(s(f) === s(L).id ? "active" : "")), K(G, "data-files-place", s(L).id), K(we, "src", s(L).image), K(we, "alt", s(L).label), F(se, s(L).label);
    }), M("click", G, () => {
      te(s(L));
    }), C(O, G);
  });
  var Fi = m(Rn, 4);
  tt(Fi, 17, () => c, (O) => O.id, (O, L) => {
    var G = Ya(), re = A(G), we = R(re), Te = m(re), se = R(Te, !0);
    x(G), q(() => {
      Ge(G, 1, _r(s(f) === s(L).id ? "active" : "")), K(G, "data-files-place", s(L).id), K(we, "src", s(L).image), K(we, "alt", s(L).label), F(se, s(L).label);
    }), M("click", G, () => {
      te(s(L));
    }), C(O, G);
  });
  var Ln = m(Fi, 4);
  tt(Ln, 17, () => s($e), (O) => O.id, (O, L) => {
    var G = Ya(), re = A(G), we = R(re), Te = m(re), se = R(Te, !0);
    x(G), q(() => {
      Ge(G, 1, _r(s(f) === s(L).id ? "active" : "")), K(G, "data-files-place", s(L).id), K(we, "src", s(L).image), K(we, "alt", s(L).label), F(se, s(L).label);
    }), M("click", G, () => {
      te(s(L));
    }), C(O, G);
  });
  var ti = m(Ln, 2), Fn = m(A(ti), 2), ri = R(Fn, !0);
  x(ti), x(gn);
  var ni = m(gn, 2), Hn = A(ni), Hi = A(Hn), go = (O) => {
    var L = dS(), G = A(L), re = m(G, 2), we = R(re, !0), Te = m(re, 2), se = A(Te), Ee = m(A(se)), Ce = R(Ee, !0);
    x(se);
    var Fe = m(se, 2), ct = m(A(Fe)), zt = R(ct, !0);
    x(Fe);
    var ot = m(Fe, 2), Ct = m(A(ot)), Dt = R(Ct, !0);
    x(ot);
    var ut = m(ot, 2), or = m(A(ut)), en = R(or, !0);
    x(ut);
    var er = m(ut, 2), Bn = m(A(er)), Wn = R(Bn, !0);
    x(er), x(Te), x(L), q((bo) => {
      K(G, "src", bo), F(we, s(De).online ? "Network is online" : "Network is offline"), F(Ce, s(De).protocol), F(zt, s(De).host || "Local device"), F(Dt, s(De).proxy), F(en, s(De).webSocket), F(Wn, s(De).secure ? "Yes" : "No");
    }, [() => o("network")]), C(O, L);
  }, Bo = (O) => {
    var L = hS(), G = A(L), re = (Te) => {
      var se = Gr(), Ee = At(se);
      tt(Ee, 16, () => s(h), (Ce) => Ce, (Ce, Fe) => {
        var ct = fS(), zt = A(ct), ot = m(zt, 2), Ct = A(ot), Dt = R(Ct, !0), ut = m(Ct), or = R(ut, !0);
        x(ot), x(ct), q((en, er) => {
          K(ct, "data-files-recent-location", Fe), K(zt, "src", en), F(Dt, er), F(or, Fe);
        }, [() => o("recent-locations"), () => Qe(Fe, "")]), M("click", ct, () => {
          Le(Fe);
        }), C(Ce, ct);
      }), C(Te, se);
    }, we = (Te) => {
      var se = pS(), Ee = A(se);
      Or(), x(se), q((Ce) => K(Ee, "src", Ce), [() => o("recent-locations")]), C(Te, se);
    };
    oe(G, (Te) => {
      s(h).length ? Te(re) : Te(we, -1);
    }), x(L), C(O, L);
  }, ji = (O) => {
    var L = mS();
    C(O, L);
  }, Me = (O) => {
    var L = vS(), G = A(L), re = m(G, 2), we = R(re, !0);
    x(L), q((Te) => {
      K(G, "src", Te), F(we, s(b));
    }, [() => ro("unknown.bin")]), C(O, L);
  }, it = (O) => {
    var L = Gr(), G = At(L), re = (Te) => {
      var se = ff();
      tt(se, 21, () => s(p), (Ee) => Ee.id, (Ee, Ce) => {
        var Fe = gS();
        let ct;
        var zt = A(Fe), ot = R(zt), Ct = m(zt, 2), Dt = R(Ct, !0);
        x(Fe), q((ut) => {
          ct = Ge(Fe, 1, "files-tile", null, ct, { selected: s(I) === "trash:" + s(Ce).id }), K(Fe, "data-trash-item", s(Ce).id), K(Fe, "title", s(Ce).originalPath), K(ot, "src", ut), K(ot, "alt", s(Ce).name), F(Dt, s(Ce).name);
        }, [() => ro(s(Ce).name)]), M("click", Fe, () => {
          ge(s(Ce));
        }), C(Ee, Fe);
      }), x(se), C(Te, se);
    }, we = (Te) => {
      var se = bS(), Ee = A(se);
      Or(), x(se), q((Ce) => K(Ee, "src", Ce), [() => o("trash")]), C(Te, se);
    };
    oe(G, (Te) => {
      s(p).length ? Te(re) : Te(we, -1);
    }), C(O, L);
  }, Ut = (O) => {
    var L = ff();
    tt(L, 21, () => s(ne), (G) => G.key, (G, re) => {
      var we = kS();
      let Te;
      var se = A(we), Ee = A(se), Ce = (Dt) => {
        var ut = wS();
        q((or) => {
          K(ut, "src", or), K(ut, "alt", s(re).name);
        }, [() => i(s(re).path)]), C(Dt, ut);
      }, Fe = (Dt) => {
        var ut = _S();
        q(() => {
          K(ut, "src", s(k)[s(re).key]), K(ut, "alt", s(re).name);
        }), lr("error", ut, () => Ot(s(re).key)), ua(ut), C(Dt, ut);
      }, ct = /* @__PURE__ */ he(() => wn(s(re)) && s(k)[s(re).key] && !s(y)[s(re).key]), zt = (Dt) => {
        var ut = yS();
        q((or) => {
          K(ut, "src", or), K(ut, "alt", s(re).name);
        }, [() => ro(s(re).name)]), C(Dt, ut);
      };
      oe(Ee, (Dt) => {
        s(re).kind === "dir" ? Dt(Ce) : s(ct) ? Dt(Fe, 1) : Dt(zt, -1);
      }), x(se);
      var ot = m(se, 2), Ct = R(ot, !0);
      x(we), q((Dt) => {
        Te = Ge(we, 1, "files-tile", null, Te, { selected: s(re).key === s(I) }), K(we, "data-files-entry", s(re).path), K(we, "data-files-kind", s(re).kind), K(we, "data-files-type", Dt), K(we, "title", s(re).path), F(Ct, s(re).name);
      }, [() => s(re).kind === "dir" ? "folder" : xu(s(re).name)]), M("click", we, () => {
        V(s(re));
      }), C(G, we);
    }), x(L), C(O, L);
  }, Sr = (O) => {
    var L = xS(), G = A(L), re = m(G, 2), we = R(re, !0);
    x(L), q((Te, se) => {
      K(G, "src", Te), F(we, se);
    }, [() => i(s(u)), () => s(S).trim() ? "No files match this search" : "This folder is empty"]), C(O, L);
  };
  oe(Hi, (O) => {
    s(d) === "network" ? O(go) : s(d) === "recent-locations" ? O(Bo, 1) : s(g) ? O(ji, 2) : s(b) ? O(Me, 3) : s(d) === "trash" ? O(it, 4) : s(ne).length ? O(Ut, 5) : O(Sr, -1);
  }), x(Hn);
  var $t = m(Hn, 2);
  let Pt;
  var Yt = A($t), Qr = (O) => {
    var L = MS(), G = At(L), re = A(G), we = (_t) => {
      var vt = SS();
      q((Mr) => {
        K(vt, "src", Mr), K(vt, "alt", s($).name);
      }, [() => i(s($).path)]), C(_t, vt);
    }, Te = (_t) => {
      var vt = AS();
      q(() => {
        K(vt, "src", s(_)), K(vt, "alt", s($).name);
      }), lr("error", vt, () => Ot(s($).key)), ua(vt), C(_t, vt);
    }, se = /* @__PURE__ */ he(() => wn(s($)) && s(_)), Ee = (_t) => {
      var vt = TS(), Mr = At(vt), Yi = m(Mr, 2), Xi = (ii) => {
        var Un = IS();
        C(ii, Un);
      }, Zo = /* @__PURE__ */ he(() => wn(s($)) && s(y)[s($).key]);
      oe(Yi, (ii) => {
        s(Zo) && ii(Xi);
      }), q((ii) => {
        K(Mr, "src", ii), K(Mr, "alt", s($).name);
      }, [() => ro(s($).name)]), C(_t, vt);
    };
    oe(re, (_t) => {
      s($).kind === "dir" ? _t(we) : s(se) ? _t(Te, 1) : _t(Ee, -1);
    }), x(G);
    var Ce = m(G, 2), Fe = R(Ce, !0), ct = m(Ce, 2), zt = R(ct, !0), ot = m(ct, 2), Ct = A(ot), Dt = m(A(Ct)), ut = R(Dt, !0);
    x(Ct);
    var or = m(Ct, 2), en = (_t) => {
      var vt = ES(), Mr = m(A(vt)), Yi = R(Mr, !0);
      x(vt), q((Xi) => F(Yi, Xi), [() => Sc(s($).size) || "Empty"]), C(_t, vt);
    };
    oe(or, (_t) => {
      s($).kind === "file" && _t(en);
    });
    var er = m(or, 2), Bn = m(A(er)), Wn = R(Bn, !0);
    x(er);
    var bo = m(er, 2), wo = (_t) => {
      var vt = OS(), Mr = m(A(vt)), Yi = R(Mr, !0);
      x(vt), q((Xi) => F(Yi, Xi), [() => new Date(s($).updated).toLocaleDateString()]), C(_t, vt);
    };
    oe(bo, (_t) => {
      s($).updated && _t(wo);
    }), x(ot);
    var _o = m(ot, 2), Ji = A(_o), Ra = R(Ji, !0), yo = m(Ji, 2), Uo = (_t) => {
      var vt = PS();
      M("click", vt, () => {
        Be(s($));
      }), C(_t, vt);
    };
    oe(yo, (_t) => {
      s($).kind === "file" && _t(Uo);
    });
    var qo = m(yo, 2);
    x(_o), q((_t, vt) => {
      F(Fe, s($).name), F(zt, s($).path), F(ut, _t), F(Wn, s($).source === "workspace" ? "Workspace" : s($).backend === "opfs" ? "OPFS" : s($).backend === "indexeddb" ? "IndexedDB" : "Shared files"), F(Ra, vt);
    }, [() => s($).kind === "dir" ? "Folder" : kx(s($).name, s($).kind), () => s($).kind === "dir" ? "Open folder" : wn(s($)) ? "View image" : "Open in Text Editor"]), M("click", Ji, () => {
      Se();
    }), M("click", qo, () => {
      Q(s($));
    }), C(O, L);
  }, bn = (O) => {
    var L = NS(), G = At(L), re = R(G), we = m(G, 2), Te = R(we, !0), se = m(we, 2), Ee = R(se, !0), Ce = m(se, 2), Fe = A(Ce), ct = m(A(Fe)), zt = R(ct, !0);
    x(Fe);
    var ot = m(Fe, 2), Ct = m(A(ot)), Dt = R(Ct, !0);
    x(ot), x(Ce);
    var ut = m(Ce, 2), or = A(ut), en = m(or, 2);
    x(ut), q((er, Bn, Wn) => {
      K(re, "src", er), K(re, "alt", s(be).name), F(Te, s(be).name), F(Ee, s(be).originalPath), F(zt, Bn), F(Dt, Wn);
    }, [
      () => ro(s(be).name),
      () => new Date(s(be).deletedAt).toLocaleString(),
      () => Sc(s(be).content.length) || "Empty"
    ]), M("click", or, () => {
      je(s(be));
    }), M("click", en, () => {
      Je(s(be));
    }), C(O, L);
  }, $i = (O) => {
    var L = zS();
    C(O, L);
  };
  oe(Yt, (O) => {
    s($) ? O(Qr) : s(be) ? O(bn, 1) : O($i, -1);
  }), x($t), x(ni), x(vn);
  var Fr = m(vn, 2), jn = A(Fr), Bi = A(jn), Wi = (O) => {
    var L = on();
    q(() => F(L, `${s(p).length ?? ""} item${s(p).length === 1 ? "" : "s"} in Wastebin`)), C(O, L);
  }, Ui = (O) => {
    var L = on("Network information");
    C(O, L);
  }, qi = (O) => {
    var L = on();
    q(() => F(L, `${s(v).length ?? ""} recent file${s(v).length === 1 ? "" : "s"}`)), C(O, L);
  }, $n = (O) => {
    var L = on();
    q(() => F(L, `${s(h).length ?? ""} recent location${s(h).length === 1 ? "" : "s"}`)), C(O, L);
  }, Wo = (O) => {
    var L = on();
    q(() => F(L, `${s(ne).length ?? ""} item${s(ne).length === 1 ? "" : "s"} in ${s(u) ?? ""}`)), C(O, L);
  };
  oe(Bi, (O) => {
    s(d) === "trash" ? O(Wi) : s(d) === "network" ? O(Ui, 1) : s(d) === "recent-files" ? O(qi, 2) : s(d) === "recent-locations" ? O($n, 3) : O(Wo, -1);
  }), x(jn);
  var Zi = m(jn, 2), Gi = R(Zi, !0);
  x(Fr);
  var Vi = m(Fr, 2), Ki = (O) => {
    var L = CS(), G = A(L), re = A(G), we = A(re), Te = R(we, !0), se = m(we, 2);
    x(re);
    var Ee = m(re, 2), Ce = R(Ee), Fe = m(Ee, 2), ct = A(Fe), zt = R(ct, !0), ot = m(ct, 2);
    x(Fe), x(G), x(L), q(() => {
      K(G, "aria-label", s(E).entry.name), F(Te, s(E).entry.name), K(Ce, "src", s(E).url), K(Ce, "alt", s(E).entry.name), F(zt, s(E).entry.path);
    }), M("click", L, (Ct) => {
      Ct.target === Ct.currentTarget && w(E, null);
    }), M("click", se, () => {
      w(E, null);
    }), lr("error", Ce, () => Ot(s(E).entry.key)), ua(Ce), M("click", ot, () => {
      s(E) && Be(s(E).entry);
    }), C(O, L);
  };
  oe(Vi, (O) => {
    s(E) && O(Ki);
  }), x(gt), q((O) => {
    jt.disabled = !s(ce), Nt.disabled = !s(xe), Ge(Lr, 1, _r(s(f) === "trash" ? "active" : "")), K(Ri, "src", O), F(Li, `Wastebin${s(p).length ? " (" + s(p).length + ")" : ""}`), F(ri, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), Pt = Ge($t, 1, "files-details", null, Pt, { empty: !s($) && !s(be) }), F(Gi, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB");
  }, [() => o("trash")]), M("click", jt, () => {
    ht(-1);
  }), M("click", Nt, () => {
    ht(1);
  }), M("click", Gt, () => {
    _e(s($)?.name);
  }), M("click", xr, () => {
    Le(St, { activeId: "home" });
  }), M("click", Lr, () => {
    te({
      id: "trash",
      label: "Wastebin",
      icon: "trash",
      image: o("trash"),
      special: "trash"
    });
  }), C(e, gt), Tt();
}
Qt([
  "click",
  "change",
  "keydown"
]);
var LS = /* @__PURE__ */ j("<em>•</em>"), FS = /* @__PURE__ */ j('<div class="editor-saveas"><span>Save as</span> <input type="text" data-editor-save-as-input="" aria-label="Save file path"/> <button type="button" class="editor-save" data-editor-save-as-confirm="">Save</button> <button type="button">Cancel</button></div>'), HS = /* @__PURE__ */ j('<div class="editor-error" role="alert"> </div>'), jS = /* @__PURE__ */ j('<div class="editor-loading">Loading file…</div>'), $S = /* @__PURE__ */ j('<textarea class="editor-textarea" data-editor-textarea="" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="Open a file from Files or start typing here."></textarea>'), BS = /* @__PURE__ */ j('<div class="editor-app"><div class="editor-toolbar"><div class="editor-file"><span class="editor-file-icon"><img draggable="false"/></span> <span class="editor-file-copy"><b> <!></b> <small> </small></span></div> <div class="editor-actions"><button type="button" data-editor-new="" title="New file">New</button> <button type="button" data-editor-open-files="" title="Open a file in Files">Open…</button> <button type="button" data-editor-reload="" title="Reload file">Reload</button> <button type="button" data-editor-download="" title="Download file">Download</button> <button type="button" class="editor-save" data-editor-save=""> </button></div></div> <!> <!> <div class="editor-body"><!></div> <div class="editor-status"><span> </span> <span> </span></div></div>');
function WS(e, t) {
  It(t, !0);
  let r = Qn(t, "controller", 7), n = /* @__PURE__ */ B("Untitled.txt"), i = /* @__PURE__ */ B(""), o = /* @__PURE__ */ B("terminal"), a = /* @__PURE__ */ B(void 0), l = /* @__PURE__ */ B(""), c = /* @__PURE__ */ B(""), u = /* @__PURE__ */ B(""), d = /* @__PURE__ */ B(!1), f = /* @__PURE__ */ B(!1), v = /* @__PURE__ */ B(""), p = /* @__PURE__ */ B(""), h = /* @__PURE__ */ B(!1), g = /* @__PURE__ */ B(""), b = /* @__PURE__ */ B(void 0), S = null, I = /* @__PURE__ */ B(1), k = /* @__PURE__ */ B(1);
  const y = /* @__PURE__ */ he(() => s(c) !== s(u)), _ = /* @__PURE__ */ he(() => s(c) ? s(c).split(`
`).length : 1), E = /* @__PURE__ */ he(() => new TextEncoder().encode(s(c)).length);
  function T() {
    requestAnimationFrame(() => {
      try {
        s(b)?.focus();
      } catch {
      }
    });
  }
  function N() {
    w(n, "Untitled.txt"), w(i, ""), w(o, "terminal"), w(a, void 0), w(l, "text/plain"), w(c, ""), w(u, ""), w(v, ""), w(p, ""), w(h, !1), r().setWindowTitle(t.win.id, "Text Editor");
  }
  async function D(Q) {
    if (!Q) {
      S = null, N();
      return;
    }
    S = Q.id ?? null, w(d, !0), w(v, ""), w(p, ""), w(h, !1);
    try {
      const Se = typeof Q.content == "string" ? Q.content : await Do(r(), {
        key: "",
        name: Q.name,
        kind: "file",
        path: Q.path,
        source: Q.source,
        backend: Q.source,
        workspaceId: Q.workspaceId,
        mime: Q.mime
      });
      w(n, Q.name, !0), w(i, Q.path, !0), w(o, Q.source, !0), w(a, Q.workspaceId, !0), w(l, Q.mime || kt(Q.name), !0), w(c, Se, !0), w(u, Se, !0), r().setWindowTitle(t.win.id, Q.name + " — Text Editor"), w(p, "Opened " + Q.path), T();
    } catch (Se) {
      w(n, Q.name, !0), w(i, Q.path, !0), w(o, Q.source, !0), w(a, Q.workspaceId, !0), w(l, Q.mime || kt(Q.name), !0), w(c, ""), w(u, ""), w(v, Se instanceof Error ? Se.message : String(Se), !0), r().setWindowTitle(t.win.id, Q.name + " — Text Editor");
    } finally {
      w(d, !1);
    }
  }
  function W() {
    r().editorRequest = {
      id: r().editorRequest?.id,
      name: s(n),
      path: s(i),
      source: s(o),
      workspaceId: s(a),
      mime: s(l),
      content: s(u)
    };
  }
  async function Z() {
    if (!s(f)) {
      if (!s(i)) {
        ue();
        return;
      }
      w(f, !0), w(v, "");
      try {
        const Q = await mo(r(), {
          path: s(i),
          source: s(o),
          workspaceId: s(a),
          mime: s(l)
        }, s(c));
        w(u, s(c), !0), w(p, "Saved · " + s(i) + " · " + Q.backend.toUpperCase()), W();
      } catch (Q) {
        w(v, Q instanceof Error ? Q.message : String(Q), !0);
      } finally {
        w(f, !1);
      }
    }
  }
  function ue() {
    w(g, s(i) || "/home/hummingbird/Workspace/" + (s(n) || "Untitled.txt"), !0), w(h, !0);
  }
  async function ie() {
    const Q = ft(s(g));
    if (!Q || Q === "/") {
      w(v, "Enter a full file path.");
      return;
    }
    w(f, !0), w(v, "");
    try {
      const Se = Q.slice(Q.lastIndexOf("/") + 1) || "Untitled.txt";
      let je, Je;
      if (Ti(Q) === "/home/hummingbird/Workspace") {
        const mt = r().files.find((gt) => gt.name === Se);
        if (mt)
          await r().saveWorkspaceFile({
            id: mt.id,
            name: Se,
            content: s(c),
            mime: kt(Se)
          }), je = "workspace", Je = mt.id;
        else {
          const gt = await Bh(r(), Q, s(c));
          je = gt.source, Je = gt.workspaceId;
        }
      } else
        je = (await mo(r(), { path: Q }, s(c))).backend === "terminal" ? "terminal" : "vfs", Je = void 0;
      w(n, Se, !0), w(i, Q, !0), w(o, je, !0), w(a, Je, !0), w(l, kt(Se), !0), w(u, s(c), !0), w(h, !1), w(p, "Saved · " + Q), r().setWindowTitle(t.win.id, Se + " — Text Editor"), W();
    } catch (Se) {
      w(v, Se instanceof Error ? Se.message : String(Se), !0);
    } finally {
      w(f, !1);
    }
  }
  async function U() {
    s(y) && !await r().confirm({
      title: "Discard changes?",
      message: "Unsaved changes in " + s(n) + " will be lost.",
      confirmLabel: "Discard",
      danger: !0
    }) || (N(), T());
  }
  async function ke() {
    s(i) && (s(y) && !await r().confirm({
      title: "Reload file?",
      message: "Unsaved changes in " + s(n) + " will be lost.",
      confirmLabel: "Reload",
      danger: !0
    }) || await D({
      name: s(n),
      path: s(i),
      source: s(o),
      workspaceId: s(a),
      mime: s(l)
    }));
  }
  function de() {
    r().openFilesAt(s(i) ? Ti(s(i)) : St, s(n));
  }
  function Pe() {
    r().downloadBlob(s(n), new Blob([s(c)], { type: s(l) || kt(s(n)) }));
  }
  function ze() {
    if (!s(b)) return;
    const Q = s(c).slice(0, s(b).selectionStart || 0).split(`
`);
    w(I, Q.length, !0), w(k, (Q[Q.length - 1]?.length || 0) + 1);
  }
  function Re(Q) {
    if ((Q.ctrlKey || Q.metaKey) && !Q.altKey && (Q.key === "s" || Q.key === "S")) {
      Q.preventDefault(), Z();
      return;
    }
    if (Q.key === "Tab" && !Q.shiftKey && !Q.ctrlKey && !Q.metaKey && !Q.altKey) {
      if (Q.preventDefault(), !s(b)) return;
      const Se = s(b).selectionStart ?? s(c).length, je = s(b).selectionEnd ?? s(c).length;
      w(c, s(c).slice(0, Se) + "  " + s(c).slice(je)), requestAnimationFrame(() => {
        s(b) && (s(b).selectionStart = s(b).selectionEnd = Se + 2, ze());
      });
    }
  }
  kr(() => {
    D(r().editorRequest);
  }), nr(() => {
    const Q = r().editorRequest;
    Q && (Q.id ?? null) !== S && D(Q);
  });
  var $ = BS(), be = A($), ne = A(be), ce = A(ne), xe = R(ce), pe = m(ce, 2), Ae = A(pe), De = A(Ae, !0), $e = m(De), Ve = (Q) => {
    var Se = LS();
    C(Q, Se);
  };
  oe($e, (Q) => {
    s(y) && Q(Ve);
  }), x(Ae);
  var Qe = m(Ae, 2), st = R(Qe, !0);
  x(pe), x(ne);
  var Ke = m(ne, 2), lt = A(Ke), Ht = m(lt, 2), Ot = m(Ht, 2), bt = m(Ot, 2), me = m(bt, 2), _e = R(me, !0);
  x(Ke), x(be);
  var Le = m(be, 2), ht = (Q) => {
    var Se = FS(), je = m(A(Se), 2);
    qe(je);
    var Je = m(je, 2), mt = m(Je, 2);
    x(Se), q(() => Je.disabled = s(f)), M("keydown", je, (gt) => {
      gt.key === "Enter" && (gt.preventDefault(), ie()), gt.key === "Escape" && w(h, !1);
    }), hr(je, () => s(g), (gt) => w(g, gt)), M("click", Je, () => {
      ie();
    }), M("click", mt, () => {
      w(h, !1), w(v, "");
    }), C(Q, Se);
  };
  oe(Le, (Q) => {
    s(h) && Q(ht);
  });
  var ee = m(Le, 2), te = (Q) => {
    var Se = HS(), je = R(Se, !0);
    q(() => F(je, s(v))), C(Q, Se);
  };
  oe(ee, (Q) => {
    s(v) && Q(te);
  });
  var z = m(ee, 2), V = A(z), ge = (Q) => {
    var Se = jS();
    C(Q, Se);
  }, P = (Q) => {
    var Se = $S();
    Tg(Se), dt(Se, (je) => w(b, je), () => s(b)), q(() => K(Se, "aria-label", "Editing " + s(n))), M("keydown", Se, Re), M("keyup", Se, ze), M("click", Se, ze), M("input", Se, ze), hr(Se, () => s(c), (je) => w(c, je)), C(Q, Se);
  };
  oe(V, (Q) => {
    s(d) ? Q(ge) : Q(P, -1);
  }), x(z);
  var Y = m(z, 2), ye = A(Y), ae = R(ye, !0), Ne = m(ye, 2), Be = R(Ne);
  x(Y), x($), q((Q, Se) => {
    K(xe, "src", Q), K(xe, "alt", s(n) || "File"), F(De, s(n)), F(st, s(i) || "Not saved yet"), Ot.disabled = !s(i) || s(d), me.disabled = s(f) || s(d), F(_e, s(f) ? "Saving…" : "Save"), F(ae, s(p) || (s(y) ? "Unsaved changes" : s(i) ? "Ready" : "Start typing or open a file")), F(Be, `${s(_) ?? ""} lines · Ln ${s(I) ?? ""}, Col ${s(k) ?? ""} · ${Se ?? ""}${s(l) ? " · " + s(l) : ""}`);
  }, [() => ro(s(n) || "Untitled.txt"), () => Sc(s(E)) || "0 B"]), M("click", lt, () => {
    U();
  }), M("click", Ht, de), M("click", Ot, () => {
    ke();
  }), M("click", bt, Pe), M("click", me, () => {
    Z();
  }), C(e, $), Tt();
}
Qt([
  "click",
  "keydown",
  "keyup",
  "input"
]);
var US = /* @__PURE__ */ j('<button type="button"> </button>'), qS = /* @__PURE__ */ j('<div class="calculator-app"><input class="calculator-display" id="calc-display" readonly=""/> <div class="calculator-keys"></div></div>');
function ZS(e, t) {
  It(t, !0);
  let r = /* @__PURE__ */ B("");
  const n = /* @__PURE__ */ he(() => s(r) || "0");
  function i(v) {
    if (!/^[\d\s()+\-*/%.]+$/.test(v)) throw new Error("Invalid input");
    const p = v.match(/(?:\d+\.?\d*|\.\d+)|[()+\-*/%]/g);
    if (!p || p.join("") !== v.replace(/\s+/g, "")) throw new Error("Invalid input");
    const h = [], g = [], b = {
      "+": 1,
      "-": 1,
      "*": 2,
      "/": 2,
      "%": 2,
      neg: 3
    };
    let S = "start";
    const I = () => {
      const k = g.pop();
      if (k === "neg") {
        h.push(-h.pop());
        return;
      }
      const y = h.pop(), _ = h.pop();
      if (_ === void 0 || y === void 0) throw new Error("Incomplete expression");
      h.push(k === "+" ? _ + y : k === "-" ? _ - y : k === "*" ? _ * y : k === "/" ? _ / y : _ % y);
    };
    for (const k of p) if (/^\d/.test(k) || /^\.\d/.test(k))
      h.push(Number(k)), S = "value";
    else if (k === "(")
      g.push(k), S = "open";
    else if (k === ")") {
      for (; g.length && g.at(-1) !== "("; ) I();
      if (g.pop() !== "(") throw new Error("Mismatched parentheses");
      S = "value";
    } else {
      let y = k;
      if (y === "-" && [
        "start",
        "operator",
        "open"
      ].includes(S) && (y = "neg"), y !== "neg") for (; g.length && g.at(-1) !== "(" && (b[g.at(-1)] || 0) >= (b[y] || 0); ) I();
      g.push(y), S = "operator";
    }
    for (; g.length; ) {
      if (g.at(-1) === "(") throw new Error("Mismatched parentheses");
      I();
    }
    if (h.length !== 1 || !Number.isFinite(h[0])) throw new Error("Cannot calculate");
    return Number(h[0].toPrecision(11)).toString();
  }
  function o(v) {
    if (v === "C") w(r, "");
    else if (v === "⌫") w(r, s(r).slice(0, -1), !0);
    else if (v === "=") try {
      w(r, i(s(r)), !0);
    } catch {
      l();
    }
    else v === "±" ? w(r, s(r).startsWith("-") ? s(r).slice(1) : "-" + s(r), !0) : w(r, s(r) + ({
      "÷": "/",
      "×": "*",
      "−": "-"
    }[v] || v));
  }
  let a = /* @__PURE__ */ B("");
  function l() {
    w(a, "Error"), w(r, ""), setTimeout(() => {
      w(a, "");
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
  var u = qS(), d = A(u);
  qe(d);
  var f = m(d, 2);
  tt(f, 21, () => c, (v) => v[0], (v, p) => {
    var h = US(), g = R(h, !0);
    q(() => {
      Ge(h, 1, _r(s(p)[1])), K(h, "data-calc", s(p)[0]), F(g, s(p)[0]);
    }), M("click", h, () => o(s(p)[0])), C(v, h);
  }), x(f), x(u), q(() => yn(d, s(a) || s(n))), C(e, u), Tt();
}
Qt(["click"]);
function ba(e) {
  return new URL(e, document.baseURI).href;
}
var Xa = null, Qa = null;
function Tc(e) {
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
function GS(e) {
  return new Promise((t) => {
    if (document.querySelector(`link[data-humming-asset="${e}"]`)) {
      t();
      return;
    }
    const r = document.createElement("link");
    r.rel = "stylesheet", r.href = e, r.dataset.hummingAsset = e, r.onload = () => t(), r.onerror = () => t(), document.head.append(r);
  });
}
function VS() {
  return Xa || (Xa = (async () => {
    const e = GS(ba("./assets/xterm/xterm.css"));
    if (await Tc(ba("./assets/xterm/xterm.js")), await Tc(ba("./assets/xterm/addon-fit.js")), await e, !window.Terminal) throw new Error("The terminal emulator did not load.");
  })().catch((e) => {
    throw Xa = null, e;
  })), Xa;
}
function Gh() {
  return Qa || (Qa = Tc(ba("./assets/nano/nano.js")).then(() => {
    if (!window.createNanoModule) throw new Error("The GNU nano module did not load.");
  }).catch((e) => {
    throw Qa = null, e;
  })), Qa;
}
var Tn = null;
async function KS() {
  return await Gh(), window.createNanoModule({
    nanoHooks: {
      readByte: () => Tn ? Tn.readByte() : Promise.resolve(-1),
      readPending: () => Tn ? Tn.readPending() : -1,
      write: (e, t) => Tn?.write(e, t)
    },
    locateFile: (e) => ba("./assets/nano/" + e)
  });
}
async function JS(e) {
  const { shell: t, mount: r, onExit: n } = e;
  await Promise.all([VS(), Gh()]);
  const i = window.Terminal;
  if (!i) throw new Error("The terminal emulator did not load.");
  const o = window.FitAddon, a = typeof o == "function" ? o : o?.FitAddon;
  if (!a) throw new Error("The terminal fit add-on did not load.");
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
  }), c = new a();
  l.loadAddon(c), l.open(r);
  const u = () => {
    try {
      c.fit();
    } catch {
    }
  };
  u(), requestAnimationFrame(u);
  const d = await KS(), f = await t.nanoMirror(), v = t.nanoSyncRoots(), p = new Set(f.directories);
  try {
    d.FS.mkdirTree("/home/hummingbird");
  } catch {
  }
  for (const $ of f.directories) try {
    d.FS.mkdirTree($);
  } catch {
  }
  for (const [$, be] of Object.entries(f.files)) try {
    d.FS.readFile($, { encoding: "utf8" }) !== be && d.FS.writeFile($, be);
  } catch {
    try {
      d.FS.writeFile($, be);
    } catch {
    }
  }
  let h = e.cwd || "/home/hummingbird";
  try {
    d.FS.chdir(h);
  } catch {
    h = "/home/hummingbird";
    try {
      d.FS.chdir(h);
    } catch {
    }
  }
  d.TTY?.default_tty_ops && (d.TTY.default_tty_ops.ioctl_tiocgwinsz = () => [l.rows, l.cols]);
  const g = [], b = [];
  let S = !1, I = !1, k = !1, y = null, _ = null;
  const E = new TextDecoder("utf-8"), T = new TextEncoder(), N = { dispose() {
  } }, D = { dispose() {
  } }, W = typeof ResizeObserver < "u" ? new ResizeObserver(() => ue()) : null;
  let Z = 0;
  function ue() {
    S || (Z && cancelAnimationFrame(Z), Z = requestAnimationFrame(() => {
      Z = 0, u();
    }));
  }
  function ie($) {
    if (!S)
      for (const be of T.encode($)) b.length ? b.shift()(be) : g.push(be);
  }
  function U() {
    b.length && b.shift()(-2);
  }
  const ke = {
    readByte() {
      return g.length ? Promise.resolve(g.shift()) : S ? Promise.resolve(-1) : new Promise(($) => b.push($));
    },
    readPending() {
      return g.length ? g.shift() : -1;
    },
    write($, be) {
      const ne = E.decode(be, { stream: !0 });
      ne && (ne.includes("\x1B[?1049h") && (k = !0), l.write(ne), k && ne.includes("\x1B[?1049l") && !y && !S && (y = setTimeout(() => {
        Pe(0, "");
      }, 60)));
    }
  };
  Tn = ke, N.dispose = l.onData(($) => ie($)).dispose, D.dispose = l.onResize(() => {
    if (!(!I || S)) {
      try {
        d._nano_send_winch?.();
      } catch {
      }
      U();
    }
  }).dispose, W && W.observe(r);
  async function de() {
    const $ = [], be = [], ne = /* @__PURE__ */ new Set(), ce = /* @__PURE__ */ new Map(), xe = (pe) => {
      let Ae = [];
      try {
        Ae = d.FS.readdir(pe);
      } catch {
        return;
      }
      for (const De of Ae) {
        if (De === "." || De === "..") continue;
        const $e = pe === "/" ? "/" + De : pe + "/" + De;
        let Ve;
        try {
          Ve = d.FS.stat($e);
        } catch {
          continue;
        }
        if (d.FS.isDir(Ve.mode))
          ne.has($e) || (ne.add($e), xe($e));
        else try {
          const Qe = d.FS.readFile($e, { encoding: "utf8" });
          typeof Qe == "string" && ce.set($e, Qe);
        } catch {
        }
      }
    };
    for (const pe of v) try {
      d.FS.isDir(d.FS.stat(pe).mode) && xe(pe);
    } catch {
    }
    for (const pe of ne)
      p.has(pe) || pe === "/home/hummingbird" || pe === "/home/hummingbird/Workspace" || pe === "/tmp" || await t.nanoMakeDir(pe);
    for (const [pe, Ae] of ce)
      if (!(pe.endsWith(".swp") || /\/\.[^/]+\.swp$/.test(pe)) && !(Object.prototype.hasOwnProperty.call(f.files, pe) && f.files[pe] === Ae))
        try {
          await t.nanoWrite(pe, Ae), $.push(pe);
        } catch {
        }
    for (const pe of Object.keys(f.files))
      if (!ce.has(pe) && v.some((Ae) => pe === Ae || pe.startsWith(Ae + "/")))
        try {
          await t.nanoDelete(pe), be.push(pe);
        } catch {
        }
    return {
      changed: $,
      removed: be
    };
  }
  async function Pe($, be) {
    if (S) return;
    S = !0, I = !1, y && clearTimeout(y), _ && clearTimeout(_), Z && cancelAnimationFrame(Z), W?.disconnect();
    try {
      N.dispose();
    } catch {
    }
    try {
      D.dispose();
    } catch {
    }
    for (const ce of b.splice(0)) ce(-1);
    Tn === ke && (Tn = null);
    let ne = [];
    try {
      const ce = await de();
      ne = [...ce.changed, ...ce.removed];
    } catch {
    }
    try {
      l.write(`\r
`);
    } catch {
    }
    await new Promise((ce) => setTimeout(ce, 30));
    try {
      l.dispose();
    } catch {
    }
    n({
      exitCode: $,
      message: be,
      changed: ne
    });
  }
  try {
    l.focus();
  } catch {
  }
  const ze = t.nanoResolveArgs(e.args);
  I = !0;
  try {
    d.callMain(ze);
  } catch ($) {
    return await Pe(1, $ instanceof Error ? $.message : String($)), {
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
    S || Re() || Pe(1, k ? "" : "GNU nano exited before the interface opened.");
  }, 1200);
  function Re() {
    return k ? !0 : b.length > 0 || g.length > 0;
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
        ie($);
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
        S = !0, I = !1;
        for (const $ of b.splice(0)) $(-1);
        Tn === ke && (Tn = null), W?.disconnect(), de().catch(() => {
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
var YS = /* @__PURE__ */ j(`<style>.os-root .os-window .console-app .terminal-floating-cursor {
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
    }</style>`), XS = /* @__PURE__ */ j('<p class="terminal-banner">HummingOS terminal</p>'), QS = /* @__PURE__ */ j('<p class="console-boot"> </p>'), e2 = /* @__PURE__ */ j('<div class="terminal-command-line"><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <span class="terminal-command-text"> </span></div>'), t2 = /* @__PURE__ */ j("<pre> </pre>"), r2 = /* @__PURE__ */ j('<div class="console-output" id="console-output" role="log" aria-label="Terminal scrollback"><!> <!> <!> <form><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <input id="console-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"/></form></div>'), n2 = /* @__PURE__ */ j('<div class="console-nano-loading" role="status">Starting GNU nano…</div>'), i2 = /* @__PURE__ */ j('<div class="console-nano-shell" data-console-nano="true"><!> <div class="console-nano-terminal"></div></div>'), o2 = /* @__PURE__ */ j('<div class="console-app" role="application" aria-label="Console"><!> <div class="terminal-context-menu" id="terminal-context-menu" role="menu" tabindex="-1"><button type="button" data-terminal-action="copy" role="menuitem">Copy selected text</button> <button type="button" data-terminal-action="paste" role="menuitem">Paste</button> <button type="button" data-terminal-action="select-all" role="menuitem">Select all</button> <div class="terminal-context-divider"></div> <button type="button" data-terminal-action="clear" role="menuitem">Clear scrollback</button> <button type="button" data-terminal-action="reset" role="menuitem">Reset terminal</button></div> <span aria-hidden="true"></span></div>');
function a2(e, t) {
  It(t, !0);
  const r = cx(t.api), n = Mi(() => Array.isArray(t.api.bootLog) ? t.api.bootLog : []);
  let i = /* @__PURE__ */ B(We([])), o = /* @__PURE__ */ B(!0), a = /* @__PURE__ */ B(!0), l = /* @__PURE__ */ B(!1), c = /* @__PURE__ */ B(""), u = /* @__PURE__ */ B(We(r.promptPath())), d = /* @__PURE__ */ B(!1), f = /* @__PURE__ */ B(0), v = /* @__PURE__ */ B(0), p = /* @__PURE__ */ B(!1), h = /* @__PURE__ */ B(null), g = /* @__PURE__ */ B(!1), b = /* @__PURE__ */ B(""), S = null, I, k, y, _, E, T, N = 0, D = !1;
  function W() {
    y && (y.scrollTop = y.scrollHeight);
  }
  function Z() {
    w(d, !1);
  }
  function ue(z, V) {
    if (!T || !k) return;
    const ge = 7, P = 2;
    T.style.left = Math.max(0, Math.min(Math.max(0, k.clientWidth - ge - 1), z)) + "px", T.style.top = Math.max(0, Math.min(Math.max(0, k.clientHeight - P), V)) + "px", w(p, !0);
  }
  function ie() {
    const z = _;
    if (!z?.isConnected || !k) {
      w(p, !1);
      return;
    }
    if (document.activeElement !== z) {
      w(p, !1);
      return;
    }
    const V = document.createElement("canvas").getContext("2d");
    if (!V) return;
    const ge = getComputedStyle(z);
    V.font = `${ge.fontStyle} ${ge.fontWeight} ${ge.fontSize} ${ge.fontFamily}`;
    const P = z.getBoundingClientRect(), Y = k.getBoundingClientRect(), ye = z.selectionStart ?? z.value.length, ae = z.value.slice(0, ye), Ne = parseFloat(ge.paddingLeft) || 0, Be = parseFloat(ge.fontSize) || 13;
    ue(P.left - Y.left + Ne + V.measureText(ae).width - z.scrollLeft, P.top - Y.top + P.height - Math.max(3, Math.round(Be * 0.28)));
  }
  function U() {
    const z = _;
    if (!z || z.disabled || s(h)) return;
    z.focus({ preventScroll: !0 });
    const V = z.value.length;
    try {
      z.setSelectionRange(V, V);
    } catch {
    }
    requestAnimationFrame(() => {
      D || ie();
    });
  }
  function ke(z) {
    z.length && w(i, [...s(i), ...z], !0);
  }
  async function de(z) {
    if (z.preventDefault(), s(l) || D) return;
    Z();
    const V = s(c).trim();
    if (!V) {
      w(c, ""), await wr(), W(), U();
      return;
    }
    const ge = r.promptPath();
    w(l, !0);
    let P;
    try {
      P = await r.submit(V);
    } catch (Y) {
      if (D) return;
      w(l, !1), N += 1, ke([{
        id: -N,
        kind: "error",
        text: Y instanceof Error ? Y.message : String(Y)
      }]), w(u, r.promptPath(), !0), w(c, ""), await wr(), W(), U();
      return;
    }
    if (!D) {
      if (P.run?.kind === "nano") {
        N += 1, ke([{
          id: -N,
          kind: "command",
          text: V,
          promptPath: ge
        }]), w(u, r.promptPath(), !0), w(c, ""), w(l, !1), w(p, !1), Z(), w(h, {
          args: P.run.args,
          cwd: P.run.cwd
        }, !0), w(g, !0), w(b, ""), await wr(), W(), await Pe();
        return;
      }
      P.clear ? (w(i, [], !0), w(o, !!P.showBanner, !0), w(a, !1)) : (N += 1, ke([{
        id: -N,
        kind: "command",
        text: V,
        promptPath: ge
      }, ...P.entries])), w(u, r.promptPath(), !0), w(c, ""), w(l, !1), await wr(), W(), U();
    }
  }
  async function Pe() {
    const z = s(h);
    if (!(!z || !I))
      try {
        S && (S.kill(), S = null);
        const V = await JS({
          shell: r,
          args: z.args,
          cwd: z.cwd,
          mount: I,
          onExit: (ge) => {
            ze(ge);
          }
        });
        if (D || !s(h) || z !== s(h)) {
          V.kill();
          return;
        }
        S = V, w(g, !1), V.focus();
      } catch (V) {
        w(g, !1), S = null, await ze({
          exitCode: 1,
          message: V instanceof Error ? V.message : String(V),
          changed: []
        });
      }
  }
  async function ze(z) {
    if (S = null, w(h, null), w(g, !1), D) return;
    const V = z.changed.length ? " · " + z.changed.length + " file" + (z.changed.length === 1 ? "" : "s") + " saved" : "", ge = z.message ? z.message : "GNU nano closed" + V;
    ke([{
      id: -++N,
      kind: z.exitCode ? "error" : "muted",
      text: ge
    }]), w(u, r.promptPath(), !0), await wr(), W(), U();
  }
  async function Re(z) {
    if (requestAnimationFrame(() => {
      D || ie();
    }), z.key === "ArrowUp") {
      const V = r.historyUp();
      if (V !== null) {
        z.preventDefault(), w(c, V, !0), await wr();
        const ge = s(c).length;
        try {
          _.setSelectionRange(ge, ge);
        } catch {
        }
        requestAnimationFrame(() => ie());
      }
    } else if (z.key === "ArrowDown") {
      const V = r.historyDown();
      if (V !== null) {
        z.preventDefault(), w(c, V, !0), await wr();
        const ge = s(c).length;
        try {
          _.setSelectionRange(ge, ge);
        } catch {
        }
        requestAnimationFrame(() => ie());
      }
    } else if (z.key === "Tab") {
      z.preventDefault();
      const V = _?.selectionStart ?? s(c).length, ge = r.complete(s(c), V);
      ge.printed && ke([{
        id: -++N,
        kind: "muted",
        text: ge.printed
      }]), w(c, ge.value, !0), await wr();
      try {
        _.setSelectionRange(ge.cursor, ge.cursor);
      } catch {
      }
      W(), ie();
    } else (z.ctrlKey || z.metaKey) && z.key.toLowerCase() === "l" ? (z.preventDefault(), w(i, [], !0), w(o, !1), w(a, !1), await wr(), W(), U()) : z.key === "Escape" && Z();
  }
  function $(z) {
    z.key === "Escape" && Z();
  }
  async function be(z) {
    if (E?.contains(z.target)) return;
    if (s(h)) {
      if (z.target?.closest(".terminal-context-menu")) return;
      S?.focus();
      return;
    }
    const V = _;
    if (!(!V || V.disabled)) {
      if (z.target === V) {
        V.focus({ preventScroll: !0 }), requestAnimationFrame(() => ie());
        return;
      }
      window.getSelection()?.toString() || U();
    }
  }
  function ne(z) {
    if (s(d) && E && !E.contains(z.target) && Z(), z.button !== 0 || s(h)) return;
    const V = z.target;
    !V || E?.contains(V) || V === _ && requestAnimationFrame(() => {
      D || ie();
    });
  }
  function ce() {
    ie();
  }
  function xe(z) {
    z.target === _ && ie();
  }
  function pe(z) {
    z.target === _ && ie();
  }
  function Ae(z) {
    const V = z.relatedTarget;
    V && k?.contains(V) || w(p, !1);
  }
  function De() {
    document.activeElement === _ && requestAnimationFrame(() => {
      D || ie();
    });
  }
  function $e() {
    document.activeElement === _ && requestAnimationFrame(() => {
      D || ie();
    });
  }
  function Ve() {
    if (D || s(h)) return;
    const z = _;
    !z || z.disabled || (document.activeElement === z || document.activeElement === document.body ? U() : requestAnimationFrame(() => {
      D || ie();
    }));
  }
  function Qe() {
    w(p, !1);
  }
  function st(z) {
    if (z.preventDefault(), !k) return;
    const V = k.getBoundingClientRect();
    w(f, Math.max(4, Math.min(V.width - 196, z.clientX - V.left)), !0), w(v, Math.max(4, Math.min(V.height - 214, z.clientY - V.top)), !0), w(d, !0);
  }
  async function Ke() {
    let z = (s(h) && S ? S.getSelection() : "") || window.getSelection()?.toString() || "";
    const V = _;
    if (!z && V && V.selectionStart !== V.selectionEnd && (z = V.value.slice(V.selectionStart ?? 0, V.selectionEnd ?? 0)), !z) {
      t.api.showToast("Select terminal text to copy.");
      return;
    }
    try {
      await navigator.clipboard.writeText(z), t.api.showToast("Copied selected text.");
    } catch {
      const ge = document.createElement("textarea");
      ge.value = z, document.body.append(ge), ge.select();
      try {
        document.execCommand("copy"), t.api.showToast("Copied selected text.");
      } catch {
        t.api.showToast("Clipboard access was blocked.");
      }
      ge.remove();
    }
  }
  async function lt() {
    const z = _;
    if (!(!s(h) && !z))
      try {
        const V = await navigator.clipboard.readText();
        if (s(h) && S) {
          S.focus(), S.paste(V);
          return;
        }
        if (!z) return;
        z.focus();
        const ge = z.selectionStart ?? z.value.length, P = z.selectionEnd ?? z.value.length;
        z.setRangeText(V, ge, P, "end"), w(c, z.value, !0), requestAnimationFrame(() => ie());
      } catch {
        t.api.showToast("Clipboard access was blocked. Use Ctrl+V in the prompt.");
      }
  }
  function Ht() {
    if (!y) return;
    const z = document.createRange();
    z.selectNodeContents(y);
    const V = window.getSelection();
    V && (V.removeAllRanges(), V.addRange(z));
  }
  async function Ot(z) {
    Z(), !(s(h) && (z === "clear" || z === "reset" || z === "select-all")) && (z === "copy" ? await Ke() : z === "paste" ? await lt() : z === "select-all" ? Ht() : z === "clear" ? (w(i, [], !0), w(o, !1), w(a, !1)) : z === "reset" && (w(i, [], !0), w(a, !1), w(o, !0), await wr(), W(), U()), (z === "copy" || z === "paste" || z === "select-all") && (await wr(), ie()));
  }
  function bt(z) {
    const V = z.target.closest("[data-terminal-action]");
    V?.dataset.terminalAction && Ot(V.dataset.terminalAction);
  }
  kr(() => {
    const z = () => {
      _ === document.activeElement && ie();
    }, V = () => {
      _ === document.activeElement && ie();
    };
    return window.addEventListener("resize", z), window.addEventListener("focus", Ve), window.addEventListener("blur", Qe), document.addEventListener("selectionchange", De), _?.addEventListener("scroll", V, { passive: !0 }), W(), U(), () => {
      D = !0, S && (S.kill(), S = null), window.removeEventListener("resize", z), window.removeEventListener("focus", Ve), window.removeEventListener("blur", Qe), document.removeEventListener("selectionchange", De), _?.removeEventListener("scroll", V);
    };
  });
  var me = o2();
  xp("sg1c37", (z) => {
    var V = YS();
    C(z, V);
  });
  var _e = A(me), Le = (z) => {
    var V = r2(), ge = A(V), P = (Je) => {
      var mt = XS();
      C(Je, mt);
    };
    oe(ge, (Je) => {
      s(o) && Je(P);
    });
    var Y = m(ge, 2), ye = (Je) => {
      var mt = Gr(), gt = At(mt);
      tt(gt, 17, () => n, Po, (ur, dr) => {
        var jt = QS(), Nt = R(jt, !0);
        q((Zt) => F(Nt, Zt), [() => sx(s(dr))]), C(ur, jt);
      }), C(Je, mt);
    };
    oe(Y, (Je) => {
      s(a) && Je(ye);
    });
    var ae = m(Y, 2);
    tt(ae, 17, () => s(i), (Je) => Je.id, (Je, mt) => {
      var gt = Gr(), ur = At(gt), dr = (Nt) => {
        var Zt = e2(), ir = A(Zt), Ye = m(A(ir), 2), Ue = R(Ye, !0);
        Or(), x(ir);
        var xt = m(ir, 2), wt = R(xt, !0);
        x(Zt), q(() => {
          F(Ue, s(mt).promptPath), F(wt, s(mt).text);
        }), C(Nt, Zt);
      }, jt = (Nt) => {
        var Zt = t2(), ir = R(Zt, !0);
        q(() => {
          Ge(Zt, 1, "terminal-result" + (s(mt).kind === "error" ? " terminal-error" : s(mt).kind === "muted" ? " terminal-muted" : s(mt).kind === "hummingfetch" ? " hummingfetch-output" : "")), F(ir, s(mt).text);
        }), C(Nt, Zt);
      };
      oe(ur, (Nt) => {
        s(mt).kind === "command" ? Nt(dr) : Nt(jt, -1);
      }), C(Je, gt);
    });
    var Ne = m(ae, 2), Be = A(Ne), Q = m(A(Be), 2), Se = R(Q, !0);
    Or(), x(Be);
    var je = m(Be, 2);
    qe(je), dt(je, (Je) => _ = Je, () => _), x(Ne), x(V), dt(V, (Je) => y = Je, () => y), q(() => {
      Ge(Ne, 1, _r(s(l) ? "console-form terminal-submitted-line" : "console-form")), F(Se, s(u)), je.disabled = s(l), Ge(je, 1, _r(s(l) ? "terminal-submitted-input" : void 0));
    }), lr("scroll", V, $e), lr("submit", Ne, de), M("keydown", je, Re), lr("select", je, ce), hr(je, () => s(c), (Je) => w(c, Je)), C(z, V);
  }, ht = (z) => {
    var V = i2(), ge = A(V), P = (ye) => {
      var ae = n2();
      C(ye, ae);
    };
    oe(ge, (ye) => {
      s(g) && ye(P);
    });
    var Y = m(ge, 2);
    dt(Y, (ye) => I = ye, () => I), x(V), C(z, V);
  };
  oe(_e, (z) => {
    s(h) ? z(ht, -1) : z(Le);
  });
  var ee = m(_e, 2);
  dt(ee, (z) => E = z, () => E);
  var te = m(ee, 2);
  dt(te, (z) => T = z, () => T), x(me), dt(me, (z) => k = z, () => k), q(() => {
    K(ee, "hidden", !s(d)), ln(ee, `left:${s(f) ?? ""}px;top:${s(v) ?? ""}px`), Ge(te, 1, _r(s(p) ? "terminal-floating-cursor is-visible" : "terminal-floating-cursor"));
  }), M("contextmenu", me, st), M("click", me, be), M("pointerdown", me, ne), M("keydown", me, $), M("input", me, ce), M("keyup", me, xe), M("focusin", me, pe), M("focusout", me, Ae), M("click", ee, bt), M("keydown", ee, $), C(e, me), Tt();
}
Qt([
  "contextmenu",
  "click",
  "pointerdown",
  "keydown",
  "input",
  "keyup",
  "focusin",
  "focusout"
]);
var Wl = /* @__PURE__ */ new Map(), s2 = /* @__PURE__ */ j('<button type="button"> </button>'), l2 = /* @__PURE__ */ j('<img alt=""/>'), c2 = /* @__PURE__ */ j('<button type="button" class="settings-picture-button">Remove picture</button>'), u2 = /* @__PURE__ */ j('<p class="settings-avatar-error" role="alert"> </p>'), d2 = /* @__PURE__ */ j("<option> </option>"), f2 = /* @__PURE__ */ j('<button type="button"><i></i> </button>'), p2 = /* @__PURE__ */ j('<label class="setting-range"><span><b>Monochrome icon color</b></span> <input id="monochrome-icon-color" type="color"/> <output> </output></label>'), h2 = /* @__PURE__ */ j('<img class="wall-swatch" alt="" loading="lazy" decoding="async"/>'), m2 = /* @__PURE__ */ j('<span class="wall-swatch wall-swatch-flurry" aria-hidden="true"></span>'), v2 = /* @__PURE__ */ j('<button type="button"><!> <b> </b></button>'), g2 = /* @__PURE__ */ j('<div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small> <button type="button" class="settings-link">Refresh</button></div>'), b2 = /* @__PURE__ */ j('<span class="settings-app-icon"><!></span>'), w2 = /* @__PURE__ */ j('<label><input type="checkbox"/> <span> </span></label>'), _2 = /* @__PURE__ */ j('<div class="settings-app-perms"></div>'), y2 = /* @__PURE__ */ j('<p class="settings-app-noperms">No permissions requested.</p>'), k2 = /* @__PURE__ */ j('<div class="settings-app-card"><div class="settings-app-head"><!> <div class="settings-app-title"><b> </b> <small> </small></div></div> <!> <div class="settings-app-actions"><button type="button">Open</button> <button type="button" class="settings-uninstall">Uninstall</button></div></div>'), x2 = /* @__PURE__ */ j('<div class="settings-apps"></div>'), S2 = /* @__PURE__ */ j('<p class="settings-apps-empty">No installed applications yet.</p>'), A2 = /* @__PURE__ */ j('<p class="settings-inline-note" id="disk-note"> </p>'), I2 = /* @__PURE__ */ j('<div class="settings-app"><aside class="settings-sidebar"><b>Settings</b> <label class="settings-search"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.6" fill="none" stroke="currentColor" stroke-width="1.5"></circle><path d="M10.5 10.5L14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg> <input id="settings-search" type="search" placeholder="Search settings" aria-label="Search settings" autocomplete="off" spellcheck="false"/></label> <!></aside> <div class="settings-page"><p class="settings-search-empty" id="settings-search-empty">No settings match your search.</p> <section class="settings-account" id="settings-account"><h2>Account</h2> <div class="settings-account-row"><span class="settings-account-avatar" aria-hidden="true"><!></span> <div class="settings-account-info"><b> </b></div> <button type="button" class="settings-signin" data-action="signin"> </button></div> <div class="settings-picture-actions"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden=""/> <button type="button" class="settings-picture-button"> </button> <!></div> <!> <label class="setting-check"><span><b>Login screen when HummingOS opens</b></span> <input id="lock-on-open" type="checkbox"/></label> <label class="setting-check settings-select-row"><span><b>Automatic locking</b></span> <select id="auto-lock-minutes"></select></label></section> <section id="settings-appearance"><h2>Appearance</h2> <div class="theme-grid"></div> <label class="setting-range"><span><b>Accent color</b></span> <input type="color" id="accent-color"/></label> <label class="setting-check settings-select-row"><span><b>Text size</b></span> <select id="font-scale"><option>Small (90%)</option><option>Normal (100%)</option><option>Large (110%)</option><option>Extra large (120%)</option></select></label> <label class="setting-check settings-select-row"><span><b>Desktop zoom</b></span> <select id="zoom-level"><option>75%</option><option>80%</option><option>90%</option><option>100%</option><option>110%</option><option>125%</option><option>150%</option></select></label> <label class="setting-check"><span><b>Hummingbird app icons</b></span> <input id="hummingbird-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Monochrome app icons</b></span> <input id="monochrome-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Colorize monochrome icons</b></span> <input id="monochrome-icon-tint" type="checkbox"/></label> <!> <label class="setting-range"><span><b>App icon size</b></span> <input id="app-icon-size" type="range" min="24" max="64" step="1"/> <output id="app-icon-size-value"> </output></label> <label class="setting-range"><span><b>App corner roundness</b></span> <input id="app-corner-radius" type="range" min="0" max="24" step="1"/> <output id="app-corner-radius-value"> </output></label> <label class="setting-range"><span><b>App icon roundness</b></span> <input id="app-icon-radius" type="range" min="0" max="50" step="1"/> <output id="app-icon-radius-value"> </output></label> <label class="setting-check"><span><b>Animations</b></span> <input id="animations" type="checkbox"/></label></section> <section id="settings-background"><h2>Desktop background</h2> <div class="wall-grid"></div> <div class="wall-apply-row"><span> </span> <button type="button" data-wall-apply="">Apply</button></div></section> <section id="settings-taskbar"><h2>Home taskbar</h2> <div class="theme-grid taskbar-mode-grid"><button type="button" data-taskbar-mode="docked"><i class="swatch docked"></i>Docked</button> <button type="button" data-taskbar-mode="floating"><i class="swatch floating"></i>Floating island</button></div> <label class="setting-check"><span><b>Island top bar</b><small>Show the clock, search and About bird in a full-width macOS-style bar at the top when the taskbar is a floating island.</small></span> <input id="island-top-bar" type="checkbox"/></label> <label class="setting-range"><span><b>Top bar transparency</b><small>Used by the full-width top bar.</small></span> <input id="top-bar-transparency" type="range" min="0" max="90" step="1"/> <output id="top-bar-transparency-value"> </output></label> <label class="setting-check"><span><b>Liquid glass</b><small>Applies to the Home taskbar and the top bar.</small></span> <input id="taskbar-liquid-glass" type="checkbox"/></label> <label class="setting-check"><span><b>Automatically hide Home taskbar</b></span> <input id="taskbar-autohide" type="checkbox"/></label> <label class="setting-range"><span><b>Taskbar transparency</b><small>Light theme starts solid white. Floating island and dark themes start at 45%.</small></span> <input id="taskbar-transparency" type="range" min="0" max="90" step="1"/> <output id="taskbar-transparency-value"> </output></label> <label class="setting-check"><span><b>Transparent app while dragging</b><small>The dragged app icon or window becomes transparent. The taskbar stays normal.</small></span> <input id="taskbar-drag-transparent" type="checkbox"/></label> <label class="setting-check settings-select-row"><span><b>Icon size</b></span> <select id="taskbar-icon-size"><option>Small</option><option>Normal</option><option>Large</option></select></label> <label class="setting-check"><span><b>Show seconds in clock</b></span> <input id="taskbar-show-seconds" type="checkbox"/></label> <label class="setting-check"><span><b>24-hour clock</b></span> <input id="clock-24h" type="checkbox"/></label></section> <section id="settings-desktop"><h2>Desktop</h2> <label class="setting-check"><span><b>Show desktop icons</b></span> <input id="show-desktop-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Reduce motion</b></span> <input id="reduce-motion" type="checkbox"/></label> <div class="settings-action-row"><button type="button" class="settings-startup">Reset desktop settings</button></div></section> <section id="settings-browser"><h2>Launch tab</h2> <label class="field"><b>Open HummingOS in</b> <select id="hummingos-launch-mode"><option>Normal page</option><option>about:blank</option><option>blob:</option></select></label> <p>When you revisit the HummingOS page, it shows a launch button for this mode. The button opens HummingOS in a new browser tab with a blob or about:blank address. Each launch gets a new blob address.</p></section> <section id="settings-applications"><h2>Applications</h2> <div class="settings-app-actions"><input type="file" accept=".hmng,application/x-hummingos-package" hidden=""/> <input type="file" accept=".html,.htm,text/html" hidden=""/> <button type="button" class="settings-startup">Install .hmng package</button> <button type="button" class="settings-startup">Import HTML app</button></div> <!> <!></section> <section id="settings-files"><h2>Files &amp; disk</h2> <label class="setting-range"><span><b>Disk size</b></span> <input id="disk-size" type="number" min="1" max="1024" step="1"/> <output>GB</output></label> <div class="settings-action-row"><button type="button" class="settings-startup" id="disk-apply"> </button> <button type="button" class="settings-startup">Refresh storage</button></div> <!> <div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small></div> <div class="settings-action-row"><button type="button" class="settings-startup settings-logout">Clear browser data</button></div></section> <section id="settings-network"><h2>Network</h2> <dl class="settings-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Origin</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div></dl> <p>Lightweight mode is in HummingWeb → Customize HummingProxy → Browsing mode. It loads sites directly with your internet connection and no proxy.</p></section> <section id="settings-about"><h2>About this desktop</h2> <div class="settings-action-row"><button type="button" data-action="logout" class="settings-startup settings-logout" title="Lock HummingOS and return to the login screen">Log out / Lock screen</button> <button type="button" data-action="startup" class="settings-startup">Return to startup</button></div></section></div></div>');
function T2(e, t) {
  It(t, !0);
  let r = Qn(t, "controller", 7), n = /* @__PURE__ */ B(null);
  const i = /* @__PURE__ */ he(() => s(n) ?? r().prefs.wallpaper);
  let o = /* @__PURE__ */ B(We({})), a, l, c, u = /* @__PURE__ */ B(""), d = /* @__PURE__ */ B(!1), f = /* @__PURE__ */ B(null), v = /* @__PURE__ */ B(!1), p = /* @__PURE__ */ B(null), h = /* @__PURE__ */ B(10), g = /* @__PURE__ */ B(!1), b = /* @__PURE__ */ B(""), S = /* @__PURE__ */ B("#2f7fb8"), I, k = /* @__PURE__ */ B("account"), y = /* @__PURE__ */ B(""), _ = /* @__PURE__ */ B(!1);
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
  function N(H) {
    if (!I) return;
    const X = H.trim().toLowerCase();
    let ve = !1;
    for (const Ie of Array.from(I.querySelectorAll(":scope > section"))) {
      const yt = Ie.querySelector("h2"), fr = !!(X && (yt?.textContent || "").toLowerCase().includes(X));
      let ar = !X || fr;
      for (const Vt of Array.from(Ie.children)) {
        if (Vt === yt) {
          Vt.hidden = !1;
          continue;
        }
        if (!(Vt instanceof HTMLElement)) continue;
        const Hr = !X || fr || (Vt.textContent || "").toLowerCase().includes(X);
        Vt.hidden = !Hr, Hr && (ar = !0);
      }
      Ie.hidden = !ar, ar && (ve = !0);
      const vr = Ie.id.replace(/^settings-/, ""), Ar = document.querySelector(`[data-settings-jump="${vr}"]`);
      Ar && (Ar.hidden = !!X && !ar);
    }
    w(_, !!X && !ve, !0);
  }
  nr(() => {
    N(s(y));
  });
  function D(H) {
    w(k, H, !0);
    const X = document.getElementById("settings-" + H);
    if (!X || !I) return;
    const ve = I.scrollTop + X.getBoundingClientRect().top - I.getBoundingClientRect().top - 8;
    I.scrollTo({
      top: Math.max(0, ve),
      behavior: r().prefs.reduceMotion || !r().prefs.animations ? "auto" : "smooth"
    });
  }
  function W() {
    if (!I) return;
    const H = I.getBoundingClientRect().top;
    let X = E[0];
    for (const ve of E) {
      const Ie = document.getElementById("settings-" + ve);
      Ie && Ie.getBoundingClientRect().top - H <= 30 && (X = ve);
    }
    X !== s(k) && w(k, X, !0);
  }
  const Z = /* @__PURE__ */ he(() => r().activeAccount), ue = /* @__PURE__ */ he(() => r().apps.filter((H) => H.source !== "builtin")), ie = /* @__PURE__ */ he(() => !s(f)?.quota || !s(f)?.usage ? 0 : Math.min(100, Math.round(s(f).usage / s(f).quota * 1e3) / 10));
  function U(H) {
    const X = Number(H) || 0;
    return X < 1024 ? X + " B" : X < 1048576 ? (X / 1024).toFixed(1) + " KB" : X < 1073741824 ? (X / 1048576).toFixed(1) + " MB" : (X / 1073741824).toFixed(2) + " GB";
  }
  async function ke(H, X) {
    if (s(o)[H]) return;
    const ve = Wl.get(H);
    if (ve) {
      w(o, {
        ...s(o),
        [H]: ve
      }, !0);
      return;
    }
    const Ie = qh(H);
    if (Ie)
      try {
        if (typeof createImageBitmap == "function") {
          const yt = await fetch(`./assets/wallpapers/${X}`, { cache: "force-cache" });
          if (!yt.ok) throw new Error("HTTP " + yt.status);
          const fr = await yt.blob(), ar = await createImageBitmap(fr, {
            resizeWidth: 360,
            resizeHeight: 204,
            resizeQuality: "low"
          }), vr = document.createElement("canvas");
          vr.width = ar.width, vr.height = ar.height;
          const Ar = vr.getContext("2d", { alpha: !1 });
          if (Ar) {
            Ar.drawImage(ar, 0, 0, vr.width, vr.height), ar.close?.();
            let Vt = await new Promise((Hr) => vr.toBlob(Hr, "image/webp", 0.58));
            if (Vt || (Vt = await new Promise((Hr) => vr.toBlob(Hr, "image/jpeg", 0.58))), Vt) {
              const Hr = URL.createObjectURL(Vt);
              Wl.set(H, Hr), w(o, {
                ...s(o),
                [H]: Hr
              }, !0);
              return;
            }
          }
          ar.close?.();
        }
        Wl.set(H, Ie), w(o, {
          ...s(o),
          [H]: Ie
        }, !0);
      } catch {
        w(o, {
          ...s(o),
          [H]: Ie
        }, !0);
      }
  }
  async function de() {
    try {
      w(f, await r().storage?.storageEstimate?.() || null, !0);
    } catch {
      w(f, null);
    }
    try {
      w(p, await navigator.storage?.persisted?.() ?? null, !0);
    } catch {
    }
    if (!s(b)) {
      const H = Math.max(10, Math.round((s(f)?.quota || 0) / 1073741824 * 10) / 10);
      w(h, r().prefs.virtualDiskGb || H, !0);
    }
  }
  async function Pe() {
    w(g, !0), w(b, "");
    const H = Math.max(1, Math.min(1024, Number(s(h)) || 10));
    w(h, H, !0);
    try {
      navigator.storage?.persist && await navigator.storage.persist(), w(p, await navigator.storage?.persisted?.() ?? s(p), !0);
      const X = r().storage;
      X?.setSystemMetadata && await X.setSystemMetadata("virtualDiskGb", H), r().prefs.virtualDiskGb = H, r().savePrefs(), w(f, await r().storage?.storageEstimate?.() || s(f), !0);
      const ve = (s(f)?.quota || 0) / 1073741824;
      w(b, `Disk size set to ${H} GB in HummingOS. This browser allows about ${ve.toFixed(1)} GB of storage for this site, so the real limit is ${Math.min(H, ve).toFixed(1)} GB.`);
    } catch (X) {
      w(b, X instanceof Error ? X.message : String(X), !0);
    } finally {
      w(g, !1);
    }
  }
  async function ze() {
    if (await r().confirm({
      title: "Clear all HummingOS data?",
      message: "This removes files, apps, accounts and settings stored in this browser.",
      confirmLabel: "Clear data",
      danger: !0
    }))
      try {
        if (navigator.storage?.getDirectory) {
          const H = await navigator.storage.getDirectory();
          for await (const [X] of H.entries()) try {
            await H.removeEntry(X, { recursive: !0 });
          } catch {
          }
        }
        r().showToast("Browser data cleared. Reload to start fresh.");
      } catch (H) {
        r().showToast(H instanceof Error ? H.message : String(H), "error");
      }
  }
  kr(() => {
    let H = !1;
    return (async () => {
      for (const X of ga) {
        if (H) return;
        X.file && await ke(X.id, X.file);
      }
    })(), de(), (async () => {
      try {
        const X = r().storage, ve = Number(await X?.getSystemMetadata?.("virtualDiskGb", 0));
        ve > 0 ? w(h, ve, !0) : w(h, r().prefs.virtualDiskGb || s(h), !0), w(S, r().prefs.accentColor || "#2f7fb8", !0);
      } catch {
      }
    })(), () => {
      H = !0;
    };
  });
  function Re() {
    r().setWallpaper(s(i)), r().showToast("Desktop background applied");
  }
  async function $(H) {
    const X = H.currentTarget, ve = X.files?.[0];
    if (X.value = "", !(!ve || !s(Z))) {
      w(u, ""), w(d, !0);
      try {
        await r().updateAvatar(s(Z).id, ve);
      } catch (Ie) {
        w(u, Ie instanceof Error ? Ie.message : String(Ie), !0);
      } finally {
        w(d, !1);
      }
    }
  }
  async function be() {
    if (s(Z)) {
      w(u, "");
      try {
        await r().removeAvatar(s(Z).id);
      } catch (H) {
        w(u, H instanceof Error ? H.message : String(H), !0);
      }
    }
  }
  async function ne(H) {
    const X = H.currentTarget, ve = X.files?.[0];
    if (X.value = "", !!ve) {
      w(v, !0);
      try {
        const Ie = new Uint8Array(await ve.arrayBuffer());
        await r().promptInstallHmng(Ie, ve.name);
      } catch (Ie) {
        r().showToast(Ie instanceof Error ? Ie.message : String(Ie), "error");
      } finally {
        w(v, !1);
      }
    }
  }
  async function ce(H) {
    const X = H.currentTarget, ve = X.files?.[0];
    if (X.value = "", !!ve)
      try {
        if (ve.size > 4194304) throw new Error("HTML apps up to 4 MB can be imported here. Use an HMNG package for larger apps.");
        const Ie = await ve.text();
        await r().installHtmlText(Ie, ve.name);
      } catch (Ie) {
        r().showToast(Ie instanceof Error ? Ie.message : String(Ie), "error");
      }
  }
  function xe(H, X) {
    const ve = H.grantedPermissions || [], Ie = ve.includes(X) ? ve.filter((yt) => yt !== X) : [...ve, X];
    r().setAppPermissions(H.id, Ie);
  }
  function pe(H) {
    return H.runtime === "hmng" ? "HMNG executable" : "HTML application";
  }
  function Ae(H) {
    r().prefs.taskbarTransparencyCustom = !0, r().prefs.taskbarTransparency = Math.max(0, Math.min(90, Number(H) || 0));
  }
  function De(H) {
    r().prefs.topBarTransparency = Math.max(0, Math.min(90, Number(H) || 0));
  }
  function $e(H) {
    r().prefs.appCornerRadius = Math.max(0, Math.min(24, Math.round(Number(H) || 0)));
  }
  function Ve(H) {
    r().prefs.appIconRadius = Math.max(0, Math.min(50, Math.round(Number(H) || 0)));
  }
  function Qe(H) {
    r().prefs.appIconSize = Math.max(24, Math.min(64, Math.round(Number(H) || 0)));
  }
  var st = I2(), Ke = A(st), lt = m(A(Ke), 2), Ht = m(A(lt), 2);
  qe(Ht), x(lt);
  var Ot = m(lt, 2);
  tt(Ot, 17, () => E, Po, (H, X) => {
    var ve = s2();
    let Ie;
    var yt = R(ve, !0);
    q(() => {
      K(ve, "data-settings-jump", s(X)), Ie = Ge(ve, 1, "", null, Ie, { active: s(k) === s(X) }), F(yt, T[s(X)] || s(X));
    }), M("click", ve, () => D(s(X))), C(H, ve);
  }), x(Ke);
  var bt = m(Ke, 2), me = A(bt), _e = m(me, 2), Le = m(A(_e), 2), ht = A(Le), ee = A(ht), te = (H) => {
    var X = l2();
    q(() => K(X, "src", r().avatar)), C(H, X);
  }, z = (H) => {
    var X = on();
    q((ve) => F(X, ve), [() => da(r().displayName)]), C(H, X);
  };
  oe(ee, (H) => {
    r().avatar ? H(te) : H(z, -1);
  }), x(ht);
  var V = m(ht, 2), ge = A(V), P = R(ge, !0);
  x(V);
  var Y = m(V, 2), ye = R(Y, !0);
  x(Le);
  var ae = m(Le, 2), Ne = A(ae);
  dt(Ne, (H) => a = H, () => a);
  var Be = m(Ne, 2), Q = R(Be, !0), Se = m(Be, 2), je = (H) => {
    var X = c2();
    q(() => X.disabled = s(d)), M("click", X, be), C(H, X);
  };
  oe(Se, (H) => {
    s(Z)?.avatar && H(je);
  }), x(ae);
  var Je = m(ae, 2), mt = (H) => {
    var X = u2(), ve = R(X, !0);
    q(() => F(ve, s(u))), C(H, X);
  };
  oe(Je, (H) => {
    s(u) && H(mt);
  });
  var gt = m(Je, 2), ur = m(A(gt), 2);
  qe(ur), x(gt);
  var dr = m(gt, 2), jt = m(A(dr), 2);
  tt(jt, 21, () => Hx, (H) => H.value, (H, X) => {
    var ve = d2(), Ie = R(ve, !0), yt = {};
    q((fr) => {
      F(Ie, s(X).label), yt !== (yt = fr) && (ve.value = (ve.__value = yt) ?? "");
    }, [() => String(s(X).value)]), C(H, ve);
  }), x(jt);
  var Nt;
  to(jt), x(dr), x(_e);
  var Zt = m(_e, 2), ir = m(A(Zt), 2);
  tt(ir, 21, () => Tu, (H) => H.id, (H, X) => {
    var ve = f2(), Ie = A(ve), yt = m(Ie, 1, !0);
    x(ve), q(() => {
      Ge(ve, 1, _r(r().prefs.theme === s(X).id ? "selected" : "")), K(ve, "data-theme-choice", s(X).id), Ge(Ie, 1, `swatch ${s(X).id ?? ""}`), F(yt, s(X).label);
    }), M("click", ve, () => r().setTheme(s(X).id)), C(H, ve);
  }), x(ir);
  var Ye = m(ir, 2), Ue = m(A(Ye), 2);
  qe(Ue), x(Ye);
  var xt = m(Ye, 2), wt = m(A(xt), 2), Gt = A(wt);
  Gt.value = Gt.__value = "90";
  var xr = m(Gt);
  xr.value = xr.__value = "100";
  var hn = m(xr);
  hn.value = hn.__value = "110";
  var mn = m(hn);
  mn.value = mn.__value = "120", x(wt);
  var vn;
  to(wt), x(xt);
  var gn = m(xt, 2), mr = m(A(gn), 2), Lr = A(mr);
  Lr.value = Lr.__value = "75";
  var Dn = m(Lr);
  Dn.value = Dn.__value = "80";
  var Ri = m(Dn);
  Ri.value = Ri.__value = "90";
  var ei = m(Ri);
  ei.value = ei.__value = "100";
  var Li = m(ei);
  Li.value = Li.__value = "110";
  var Rn = m(Li);
  Rn.value = Rn.__value = "125";
  var Fi = m(Rn);
  Fi.value = Fi.__value = "150", x(mr);
  var Ln;
  to(mr), x(gn);
  var ti = m(gn, 2), Fn = m(A(ti), 2);
  qe(Fn), x(ti);
  var ri = m(ti, 2), ni = m(A(ri), 2);
  qe(ni), x(ri);
  var Hn = m(ri, 2), Hi = m(A(Hn), 2);
  qe(Hi), x(Hn);
  var go = m(Hn, 2), Bo = (H) => {
    var X = p2(), ve = m(A(X), 2);
    qe(ve);
    var Ie = m(ve, 2), yt = R(Ie, !0);
    x(X), q(() => {
      yn(ve, r().prefs.monochromeIconColor), F(yt, r().prefs.monochromeIconColor);
    }), M("input", ve, (fr) => r().setPref("monochromeIconColor", fr.currentTarget.value)), C(H, X);
  };
  oe(go, (H) => {
    r().prefs.monochromeIconTint && H(Bo);
  });
  var ji = m(go, 2), Me = m(A(ji), 2);
  qe(Me);
  var it = m(Me, 2), Ut = R(it);
  x(ji);
  var Sr = m(ji, 2), $t = m(A(Sr), 2);
  qe($t);
  var Pt = m($t, 2), Yt = R(Pt);
  x(Sr);
  var Qr = m(Sr, 2), bn = m(A(Qr), 2);
  qe(bn);
  var $i = m(bn, 2), Fr = R($i);
  x(Qr);
  var jn = m(Qr, 2), Bi = m(A(jn), 2);
  qe(Bi), x(jn), x(Zt);
  var Wi = m(Zt, 2), Ui = m(A(Wi), 2);
  tt(Ui, 21, () => ga, (H) => H.id, (H, X) => {
    var ve = v2(), Ie = A(ve), yt = (Ar) => {
      var Vt = h2();
      q(() => {
        K(Vt, "src", s(o)[s(X).id] || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="), K(Vt, "data-wallpaper-preview", s(X).id);
      }), C(Ar, Vt);
    }, fr = (Ar) => {
      var Vt = m2();
      q(() => K(Vt, "data-wallpaper-preview", s(X).id)), C(Ar, Vt);
    };
    oe(Ie, (Ar) => {
      s(X).file ? Ar(yt) : Ar(fr, -1);
    });
    var ar = m(Ie, 2), vr = R(ar, !0);
    x(ve), q(() => {
      Ge(ve, 1, _r(s(i) === s(X).id ? "selected" : "")), K(ve, "data-wall-choice", s(X).id), F(vr, s(X).label);
    }), M("click", ve, () => {
      w(n, s(X).id, !0);
    }), C(H, ve);
  }), x(Ui);
  var qi = m(Ui, 2), $n = A(qi), Wo = R($n, !0), Zi = m($n, 2);
  x(qi), x(Wi);
  var Gi = m(Wi, 2), Vi = m(A(Gi), 2), Ki = A(Vi), O = m(Ki, 2);
  x(Vi);
  var L = m(Vi, 2), G = m(A(L), 2);
  qe(G), x(L);
  var re = m(L, 2), we = m(A(re), 2);
  qe(we);
  var Te = m(we, 2), se = R(Te);
  x(re);
  var Ee = m(re, 2), Ce = m(A(Ee), 2);
  qe(Ce), x(Ee);
  var Fe = m(Ee, 2), ct = m(A(Fe), 2);
  qe(ct), x(Fe);
  var zt = m(Fe, 2), ot = m(A(zt), 2);
  qe(ot);
  var Ct = m(ot, 2), Dt = R(Ct);
  x(zt);
  var ut = m(zt, 2), or = m(A(ut), 2);
  qe(or), x(ut);
  var en = m(ut, 2), er = m(A(en), 2), Bn = A(er);
  Bn.value = Bn.__value = "small";
  var Wn = m(Bn);
  Wn.value = Wn.__value = "normal";
  var bo = m(Wn);
  bo.value = bo.__value = "large", x(er);
  var wo;
  to(er), x(en);
  var _o = m(en, 2), Ji = m(A(_o), 2);
  qe(Ji), x(_o);
  var Ra = m(_o, 2), yo = m(A(Ra), 2);
  qe(yo), x(Ra), x(Gi);
  var Uo = m(Gi, 2), qo = m(A(Uo), 2), _t = m(A(qo), 2);
  qe(_t), x(qo);
  var vt = m(qo, 2), Mr = m(A(vt), 2);
  qe(Mr), x(vt);
  var Yi = m(vt, 2), Xi = R(Yi);
  x(Uo);
  var Zo = m(Uo, 2), ii = m(A(Zo), 2), Un = m(A(ii), 2), al = A(Un);
  al.value = al.__value = "normal";
  var sl = m(al);
  sl.value = sl.__value = "about:blank";
  var Nu = m(sl);
  Nu.value = Nu.__value = "blob", x(Un);
  var La;
  to(Un), x(ii), Or(2), x(Zo);
  var ll = m(Zo, 2), cl = m(A(ll), 2), ul = A(cl);
  dt(ul, (H) => l = H, () => l);
  var dl = m(ul, 2);
  dt(dl, (H) => c = H, () => c);
  var fl = m(dl, 2), zu = m(fl, 2);
  x(cl);
  var Cu = m(cl, 2), gm = (H) => {
    var X = g2(), ve = A(X), Ie = R(ve), yt = m(ve, 2), fr = R(yt, !0), ar = m(yt, 2);
    x(X), q((vr) => {
      ln(Ie, `width:${s(ie)}%`), F(fr, vr);
    }, [() => s(f)?.quota ? `${U(s(f).usage)} used of ${U(s(f).quota)}` : "Storage usage is not available."]), M("click", ar, () => {
      de();
    }), C(H, X);
  };
  oe(Cu, (H) => {
    r().storage?.storageEstimate && H(gm);
  });
  var bm = m(Cu, 2), wm = (H) => {
    var X = x2();
    tt(X, 21, () => s(ue), (ve) => ve.id, (ve, Ie) => {
      var yt = k2(), fr = A(yt), ar = A(fr), vr = (jr) => {
        var tn = b2(), Go = A(tn);
        Pn(Go, {
          get app() {
            return s(Ie);
          },
          get hummingbird() {
            return r().prefs.hummingbirdIcons;
          }
        }), x(tn), C(jr, tn);
      }, Ar = /* @__PURE__ */ he(() => Ps(s(Ie)));
      oe(ar, (jr) => {
        s(Ar) && jr(vr);
      });
      var Vt = m(ar, 2), Hr = A(Vt), jm = R(Hr, !0), $m = m(Hr, 2), Bm = R($m);
      x(Vt), x(fr);
      var Bu = m(fr, 2), Wm = (jr) => {
        var tn = _2();
        tt(tn, 20, () => s(Ie).permissions, (Go) => Go, (Go, Vo) => {
          var Ha = w2(), ja = A(Ha);
          qe(ja);
          var Zm = m(ja, 2), Gm = R(Zm, !0);
          x(Ha), q((Vm, Km, Jm) => {
            K(Ha, "title", Vm), gr(ja, Km), F(Gm, Jm);
          }, [
            () => yc(Vo)?.description || "",
            () => (s(Ie).grantedPermissions || []).includes(Vo),
            () => yc(Vo)?.title || Vo
          ]), M("change", ja, () => xe(s(Ie), Vo)), C(Go, Ha);
        }), x(tn), C(jr, tn);
      }, Um = (jr) => {
        var tn = y2();
        C(jr, tn);
      };
      oe(Bu, (jr) => {
        s(Ie).permissions.length ? jr(Wm) : jr(Um, -1);
      });
      var Wu = m(Bu, 2), Uu = A(Wu), qm = m(Uu, 2);
      x(Wu), x(yt), q((jr, tn) => {
        F(jm, s(Ie).name), F(Bm, `v${s(Ie).version ?? ""} · ${jr ?? ""} · ${tn ?? ""}${s(Ie).signed ? " · signed" : ""}`);
      }, [() => pe(s(Ie)), () => s(Ie).source === "custom" ? "HTML/custom app" : s(Ie).packageSize ? U(s(Ie).packageSize) : "installed"]), M("click", Uu, () => r().openApp(s(Ie).id)), M("click", qm, () => {
        r().uninstallApp(s(Ie).id);
      }), C(ve, yt);
    }), x(X), C(H, X);
  }, _m = (H) => {
    var X = S2();
    C(H, X);
  };
  oe(bm, (H) => {
    s(ue).length ? H(wm) : H(_m, -1);
  }), x(ll);
  var pl = m(ll, 2), hl = m(A(pl), 2), ml = m(A(hl), 2);
  qe(ml), Or(2), x(hl);
  var vl = m(hl, 2), Fa = A(vl), ym = R(Fa, !0), km = m(Fa, 2);
  x(vl);
  var Du = m(vl, 2), xm = (H) => {
    var X = A2(), ve = R(X, !0);
    q(() => F(ve, s(b))), C(H, X);
  };
  oe(Du, (H) => {
    s(b) && H(xm);
  });
  var gl = m(Du, 2), Ru = A(gl), Sm = R(Ru), Am = m(Ru, 2), Im = R(Am);
  x(gl);
  var Tm = m(gl, 2), Em = R(Tm);
  x(pl);
  var bl = m(pl, 2), Lu = m(A(bl), 2), wl = A(Lu), Om = m(A(wl)), Pm = R(Om, !0);
  x(wl);
  var _l = m(wl, 2), Mm = m(A(_l)), Nm = R(Mm, !0);
  x(_l);
  var yl = m(_l, 2), zm = m(A(yl)), Cm = R(zm, !0);
  x(yl);
  var kl = m(yl, 2), Dm = m(A(kl)), Rm = R(Dm, !0);
  x(kl);
  var Fu = m(kl, 2), Lm = m(A(Fu)), Fm = R(Lm, !0);
  x(Fu), x(Lu), Or(2), x(bl);
  var Hu = m(bl, 2), ju = m(A(Hu), 2), $u = A(ju), Hm = m($u, 2);
  x(ju), x(Hu), x(bt), dt(bt, (H) => I = H, () => I), x(st), q((H, X, ve, Ie) => {
    K(me, "hidden", !s(_)), F(P, r().displayName), F(ye, s(Z) ? "Switch account" : "Sign in"), Be.disabled = !s(Z) || s(d), F(Q, s(d) ? "Saving picture…" : s(Z)?.avatar ? "Change picture" : "Choose profile picture"), gr(ur, r().prefs.lockOnOpen), Nt !== (Nt = H) && (jt.value = (jt.__value = Nt) ?? "", di(jt, Nt)), yn(Ue, s(S)), vn !== (vn = X) && (wt.value = (wt.__value = vn) ?? "", di(wt, vn)), Ln !== (Ln = ve) && (mr.value = (mr.__value = Ln) ?? "", di(mr, Ln)), gr(Fn, r().prefs.hummingbirdIcons), gr(ni, r().prefs.monochromeIcons), gr(Hi, r().prefs.monochromeIconTint), yn(Me, r().prefs.appIconSize), F(Ut, `${r().prefs.appIconSize ?? ""}px`), yn($t, r().prefs.appCornerRadius), F(Yt, `${r().prefs.appCornerRadius ?? ""}px`), yn(bn, r().prefs.appIconRadius), F(Fr, `${r().prefs.appIconRadius ?? ""}%`), gr(Bi, r().prefs.animations), F(Wo, s(i) === r().prefs.wallpaper ? "Current background" : "Background selected — not applied yet"), Zi.disabled = s(i) === r().prefs.wallpaper, Ge(Ki, 1, _r(r().prefs.taskbarMode === "docked" ? "selected" : "")), Ge(O, 1, _r(r().prefs.taskbarMode === "floating" ? "selected" : "")), gr(G, r().prefs.islandTopBar), yn(we, r().prefs.topBarTransparency), F(se, `${r().prefs.topBarTransparency ?? ""}%`), gr(Ce, r().prefs.taskbarLiquidGlass), gr(ct, r().prefs.taskbarAutoHide), yn(ot, r().taskbarTransparencyEffective), F(Dt, `${r().taskbarTransparencyEffective ?? ""}%`), gr(or, r().prefs.taskbarDragTransparent), wo !== (wo = r().prefs.taskbarIconSize) && (er.value = (er.__value = wo) ?? "", di(er, wo)), gr(Ji, r().prefs.taskbarShowSeconds), gr(yo, r().prefs.clock24Hour), gr(_t, r().prefs.showDesktopIcons), gr(Mr, r().prefs.reduceMotion), La !== (La = r().prefs.browserOpenMode) && (Un.value = (Un.__value = La) ?? "", di(Un, La)), fl.disabled = s(v), zu.disabled = s(v), yn(ml, s(h)), Fa.disabled = s(g), F(ym, s(g) ? "Applying…" : "Set disk size"), ln(Sm, `width:${s(ie)}%`), F(Im, `${Ie ?? ""} · ${r().storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"}${s(p) === null ? "" : s(p) ? " · persistent" : " · best effort"}`), F(Pm, r().networkInfo.protocol), F(Nm, r().networkInfo.host || "Local file"), F(Cm, r().networkInfo.origin), F(Rm, r().networkInfo.proxy), F(Fm, r().networkInfo.webSocket);
  }, [
    () => String(r().prefs.autoLockMinutes),
    () => String(r().prefs.fontScale),
    () => String(r().prefs.zoomLevel),
    () => s(f)?.quota ? `${U(s(f).usage)} used of ${U(s(f).quota)} available (${s(ie)}%)` : "Storage usage is not available in this browser."
  ]), hr(Ht, () => s(y), (H) => w(y, H)), lr("scroll", bt, W), M("click", Y, () => r().openSignInPrompt()), M("change", Ne, $), M("click", Be, () => a?.click()), M("change", ur, (H) => r().setLockOnOpen(H.currentTarget.checked)), M("change", jt, (H) => r().setAutoLockMinutes(Number(H.currentTarget.value))), M("input", Ue, (H) => {
    w(S, H.currentTarget.value, !0), r().setPref("accentColor", s(S));
  }), M("change", wt, (H) => r().setPref("fontScale", Number(H.currentTarget.value))), M("change", mr, (H) => r().setZoomLevel(Number(H.currentTarget.value))), M("change", Fn, (H) => r().setPref("hummingbirdIcons", H.currentTarget.checked)), M("change", ni, (H) => r().setPref("monochromeIcons", H.currentTarget.checked)), M("change", Hi, (H) => r().setPref("monochromeIconTint", H.currentTarget.checked)), M("input", Me, (H) => Qe(Number(H.currentTarget.value))), M("change", Me, () => r().savePrefs()), M("input", $t, (H) => $e(Number(H.currentTarget.value))), M("change", $t, () => r().savePrefs()), M("input", bn, (H) => Ve(Number(H.currentTarget.value))), M("change", bn, () => r().savePrefs()), M("change", Bi, (H) => r().setPref("animations", H.currentTarget.checked)), M("click", Zi, Re), M("click", Ki, () => r().setPref("taskbarMode", "docked")), M("click", O, () => r().setPref("taskbarMode", "floating")), M("change", G, (H) => r().setPref("islandTopBar", H.currentTarget.checked)), M("input", we, (H) => De(Number(H.currentTarget.value))), M("change", we, () => r().savePrefs()), M("change", Ce, (H) => r().setPref("taskbarLiquidGlass", H.currentTarget.checked)), M("change", ct, (H) => r().setPref("taskbarAutoHide", H.currentTarget.checked)), M("input", ot, (H) => Ae(Number(H.currentTarget.value))), M("change", ot, () => r().savePrefs()), M("change", or, (H) => r().setPref("taskbarDragTransparent", H.currentTarget.checked)), M("change", er, (H) => r().setPref("taskbarIconSize", H.currentTarget.value)), M("change", Ji, (H) => r().setPref("taskbarShowSeconds", H.currentTarget.checked)), M("change", yo, (H) => r().setPref("clock24Hour", H.currentTarget.checked)), M("change", _t, (H) => r().setPref("showDesktopIcons", H.currentTarget.checked)), M("change", Mr, (H) => r().setReduceMotion(H.currentTarget.checked)), M("click", Xi, () => {
    r().resetPrefs(), w(S, r().prefs.accentColor, !0), r().showToast("Desktop settings reset");
  }), M("change", Un, (H) => {
    r().prefs.browserOpenMode = H.currentTarget.value, r().savePrefs();
  }), M("change", ul, ne), M("change", dl, ce), M("click", fl, () => l?.click()), M("click", zu, () => c?.click()), M("input", ml, (H) => {
    w(h, Number(H.currentTarget.value) || 10, !0);
  }), M("click", Fa, Pe), M("click", km, () => {
    de();
  }), M("click", Em, () => {
    ze();
  }), M("click", $u, () => r().logout()), M("click", Hm, () => r().returnToStartup()), C(e, st), Tt();
}
Qt([
  "click",
  "change",
  "input"
]);
var E2 = "https://cdn.humming6ird-9.workers.dev/.cdn/catalog.json", Vh = "https://cdn.humming6ird-9.workers.dev/", Ou = Array.from({ length: 12 }, (e, t) => `https://cdn-pt${t + 1}.humming6ird-9.workers.dev/`), pf = { krillion: "https://proxy-games.humming6ird-9.workers.dev/" }, Kh = "hummingos.games.catalog.v1", O2 = /* @__PURE__ */ new Set(["cloudflare", "PolyTrack  0.6.3 Ranked"]);
function Pa(e) {
  return String(e || "").split("/").map((t) => encodeURIComponent(t)).join("/");
}
function Jh(e) {
  const t = Number(String(e ?? "").replace(/^pt/i, ""));
  return Number.isInteger(t) && t >= 1 && t <= Ou.length ? t : null;
}
function Yh(e) {
  const t = e.cdnPart, r = Jh(t);
  return (e.cdnPartReady === !0 || e.cdnPartReady == null && t != null) && r ? Ou[r - 1] : Vh;
}
function Xh(e) {
  return e.proxyWorker && pf[e.proxyWorker] ? pf[e.proxyWorker] : "";
}
function Qh(e, t) {
  const r = String(t || "").split("/").filter(Boolean).join("/"), n = Xh(e);
  return n ? n + Pa(r) : Yh(e) + Pa(e.folder + "/" + r);
}
function Cs(e) {
  const t = Array.isArray(e.htmlFiles) ? e.htmlFiles : [];
  return t.includes("index.html") ? "index.html" : t[0] || "index.html";
}
function hf(e, t) {
  const r = t || Cs(e), n = Xh(e);
  return n ? n + (r === "index.html" ? "" : Pa(r)) : Qh(e, r);
}
function em(e) {
  const t = e.coverPath || "cover.png", r = Jh(e.coverPart);
  return (e.coverPartReady === !0 && r ? Ou[r - 1] : Vh) + Pa(e.folder + "/" + t);
}
function tm(e) {
  if (!Array.isArray(e)) return [];
  const t = [], r = /* @__PURE__ */ new Set();
  for (const n of e) {
    if (!n || typeof n != "object") continue;
    const i = n, o = typeof i.folder == "string" ? i.folder : "";
    if (!o || O2.has(o) || r.has(o)) continue;
    const a = Array.isArray(i.htmlFiles) ? i.htmlFiles.filter((l) => typeof l == "string" && !!l.trim()).map((l) => l.trim()) : [];
    r.add(o), t.push({
      folder: o,
      title: typeof i.title == "string" && i.title.trim() ? i.title.trim() : o.replace(/[-_]+/g, " ").trim(),
      htmlFiles: a.length ? a : ["index.html"],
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
function P2() {
  try {
    const e = localStorage.getItem(Kh);
    if (!e) return [];
    const t = JSON.parse(e);
    return tm(Array.isArray(t) ? t : t?.games);
  } catch {
    return [];
  }
}
function M2(e) {
  try {
    localStorage.setItem(Kh, JSON.stringify({
      savedAt: Date.now(),
      games: e
    }));
  } catch {
  }
}
async function N2() {
  const e = P2();
  try {
    const t = await fetch(E2, {
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
    if (!t.ok) throw new Error("HTTP " + t.status);
    const r = await t.json(), n = tm(Array.isArray(r) ? r : r?.games);
    if (!n.length) throw new Error("The game catalog is empty.");
    return M2(n), {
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
var z2 = "./assets/apps/Games/file-index.json", Ul = null;
function C2() {
  return Ul || (Ul = fetch(z2, { cache: "force-cache" }).then((e) => e.ok ? e.json() : null).catch(() => null)), Ul;
}
async function D2(e) {
  const t = await C2(), r = t && Array.isArray(t[e]) ? t[e] : [], n = [];
  for (const i of r)
    !Array.isArray(i) || typeof i[0] != "string" || !i[0].trim() || n.push({
      path: i[0].trim(),
      size: typeof i[1] == "number" ? i[1] : void 0
    });
  return n;
}
async function R2(e) {
  const t = await D2(e.folder);
  if (t.length) return t;
  const r = Yh(e) + ".cdn/file-list/" + encodeURIComponent(e.folder);
  let n = null;
  for (let i = 0; i < 4; i++) try {
    const o = await fetch(r, {
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
    if (!o.ok) throw new Error("HTTP " + o.status);
    const a = await o.json();
    if (!a || !Array.isArray(a.files)) throw new Error("Unexpected game file list.");
    const l = a.files.filter((c) => c && typeof c.path == "string" && c.path.trim()).map((c) => {
      let u = c.path.trim();
      return u.startsWith(e.folder + "/") && (u = u.slice(e.folder.length + 1)), {
        path: u,
        size: typeof c.size == "number" ? c.size : void 0
      };
    }).filter((c) => !!c.path);
    if (!l.length) throw new Error("No files were found in this game folder.");
    return l;
  } catch (o) {
    n = o, await new Promise((a) => setTimeout(a, 450 * (i + 1)));
  }
  throw new Error(n instanceof Error ? n.message : "Could not load the game file list from the game CDN.");
}
var rm = "hummingos-games-v1", nm = "hummingos.games.downloads.v1", L2 = "__hummingos_games__";
function im() {
  return new URL(`./${L2}/`, document.baseURI || window.location.href).href;
}
function Ds(e, t) {
  return im() + encodeURIComponent(e) + "/" + Pa(t);
}
function om(e) {
  return Ds(e.folder, e.coverPath || "cover.png");
}
function Pu() {
  try {
    const e = localStorage.getItem(nm), t = e ? JSON.parse(e) : {};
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
function am(e) {
  try {
    localStorage.setItem(nm, JSON.stringify(e));
  } catch {
  }
}
function sm() {
  return typeof caches < "u" && typeof window < "u";
}
async function lm() {
  if (!("serviceWorker" in navigator)) return !1;
  try {
    return await navigator.serviceWorker.getRegistration("./") || await navigator.serviceWorker.register(new URL("./sw.js", window.location.href).href, { scope: "./" }), await navigator.serviceWorker.ready, !0;
  } catch {
    return !1;
  }
}
function F2(e) {
  return im() + encodeURIComponent(e) + "/";
}
async function H2(e) {
  const t = Pu();
  if (sm()) try {
    const r = await caches.open(rm), n = F2(e), i = await r.keys();
    await Promise.all(i.filter((o) => o.url.startsWith(n)).map((o) => r.delete(o)));
  } catch {
  }
  return delete t[e], am(t), t;
}
async function j2(e, t) {
  if (!sm()) throw new Error("Offline storage is not available in this browser.");
  const r = await R2(e);
  if (!r.length) throw new Error("No files were found in this game folder.");
  if (!await lm()) throw new Error("Offline service worker could not start.");
  const n = await caches.open(rm), i = [];
  let o = 0, a = 0, l = 0, c = null;
  const u = async () => {
    for (; !c; ) {
      const v = l++;
      if (v >= r.length) return;
      const p = r[v], h = Ds(e.folder, p.path);
      try {
        const g = await fetch(Qh(e, p.path), { cache: "no-store" });
        if (!g.ok) throw new Error("HTTP " + g.status);
        const b = g.clone();
        await n.put(h, b), i.push(h), a += Number(p.size) || Number(g.headers.get("content-length")) || 0;
      } catch (g) {
        c = c || `${p.path}: ${g instanceof Error ? g.message : String(g)}`;
        return;
      }
      o += 1, t?.({
        folder: e.folder,
        completed: o,
        total: r.length,
        current: p.path,
        bytes: a
      });
    }
  };
  try {
    if (await Promise.all(Array.from({ length: Math.min(4, r.length) }, () => u())), c) throw new Error(c);
    const v = em(e);
    if (v && !r.some((p) => p.path === (e.coverPath || "cover.png"))) try {
      const p = await fetch(v, { cache: "no-store" });
      p.ok && await n.put(om(e), p.clone());
    } catch {
    }
  } catch (v) {
    throw await Promise.all(i.map((p) => n.delete(p).catch(() => !1))), v;
  }
  t?.({
    folder: e.folder,
    completed: r.length,
    total: r.length,
    current: "",
    bytes: a
  });
  const d = {
    folder: e.folder,
    title: e.title,
    downloadedAt: Date.now(),
    fileCount: r.length,
    bytes: a,
    htmlFiles: e.htmlFiles.length ? e.htmlFiles : [Cs(e)]
  }, f = Pu();
  return f[e.folder] = d, am(f), d;
}
function $2(e) {
  const t = Number(e) || 0;
  return t < 1024 ? t + " B" : t < 1048576 ? (t / 1024).toFixed(1) + " KB" : t < 1073741824 ? (t / 1048576).toFixed(1) + " MB" : (t / 1073741824).toFixed(2) + " GB";
}
var B2 = /* @__PURE__ */ j(`<style>.games-app{position:relative;display:flex;flex-direction:column;height:100%;min-height:0;background:var(--desk-panel, #f6f8fa);background-size:cover;background-position:center;color:var(--desk-text, #1d2731);font:12px/1.4 system-ui, -apple-system, "Segoe UI", Arial, sans-serif}
    .games-app *{box-sizing:border-box}
    .games-app.games-bg-active .games-header{background:rgba(10,18,28,.44);border-bottom-color:rgba(255,255,255,.14);backdrop-filter:blur(18px) saturate(1.18);-webkit-backdrop-filter:blur(18px) saturate(1.18)}
    .games-app.games-bg-active.games-bg-light .games-header{background:rgba(255,255,255,.58);border-bottom-color:rgba(20,40,55,.12)}
    .games-app.games-bg-active .games-banner{background:rgba(10,18,28,.34);border-bottom-color:rgba(255,255,255,.1)}
    .games-app.games-bg-active.games-bg-light .games-banner{background:rgba(255,255,255,.5);border-bottom-color:rgba(20,40,55,.1)}
    .games-app.games-bg-dark{color:#f2f7fb}
    .games-app.games-bg-dark .games-title small{opacity:.78}
    .games-app.games-bg-animated{background-size:220% 220%!important;animation:games-bg-pan 24s ease-in-out infinite alternate}
    @keyframes games-bg-pan{from{background-position:0% 50%}to{background-position:100% 50%}}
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
    .games-body{flex:1 1 auto;min-height:0;overflow:auto;padding:14px 16px 20px;background:transparent}
    .games-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(152px,1fr));gap:14px}
    .games-card{position:relative;display:flex;flex-direction:column;min-width:0;border:1px solid color-mix(in srgb, currentColor 13%, transparent);border-radius:12px;background:color-mix(in srgb, currentColor 4%, transparent);overflow:hidden;backdrop-filter:blur(10px) saturate(1.12);-webkit-backdrop-filter:blur(10px) saturate(1.12);box-shadow:0 4px 14px color-mix(in srgb, currentColor 8%, transparent);transition:transform .18s ease,border-color .18s ease,box-shadow .18s ease}
    .games-card:hover{transform:translateY(-3px);border-color:color-mix(in srgb, #58c985 58%, transparent);box-shadow:0 12px 28px color-mix(in srgb, currentColor 18%, transparent)}
    .games-app.games-bg-active .games-card{background:rgba(13,22,33,.55);border-color:rgba(255,255,255,.17);box-shadow:0 10px 26px rgba(0,0,0,.22)}
    .games-app.games-bg-active.games-bg-light .games-card{background:rgba(255,255,255,.62);border-color:rgba(20,40,55,.12);box-shadow:0 10px 26px rgba(20,40,55,.12)}
    .games-app.games-bg-active .games-card:hover{border-color:rgba(126,226,160,.72);box-shadow:0 14px 32px rgba(0,0,0,.3)}
    .games-app.games-bg-active.games-bg-light .games-card:hover{border-color:rgba(46,158,91,.55);box-shadow:0 14px 32px rgba(20,40,55,.16)}
    .games-cover{position:relative;display:flex;align-items:center;justify-content:center;aspect-ratio:4/3;background:color-mix(in srgb, currentColor 9%, transparent);cursor:pointer;overflow:hidden}
    .games-cover img{width:100%;height:100%;object-fit:cover;display:block}
    .games-offline-badge{position:absolute;top:6px;right:6px;padding:2px 6px;border-radius:999px;background:#2e9e5b;color:#fff;font-size:9px;font-weight:700;letter-spacing:.02em}
    .games-card-info{display:flex;flex-direction:column;gap:7px;padding:10px}
    .games-card-title{font-size:12px;font-weight:650;line-height:1.25;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;min-height:30px;cursor:pointer}
    .games-card-actions{display:flex;gap:5px}
    .games-card-actions button{flex:1;height:28px;padding:0 6px;border:1px solid color-mix(in srgb, currentColor 16%, transparent);border-radius:7px;background:color-mix(in srgb, currentColor 6%, transparent);color:inherit;font-size:10px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .games-card-actions button:hover:not(:disabled){background:color-mix(in srgb, #2e9e5b 16%, transparent)}
    .games-card-actions button:disabled{opacity:.6;cursor:default}
    .games-card-actions .play{background:#2e9e5b;border-color:#2e9e5b;color:#fff;font-weight:600}
    .games-card-actions .play:hover{background:#278750}
    .games-progress{height:3px;background:color-mix(in srgb, currentColor 12%, transparent);overflow:hidden}
    .games-progress i{display:block;height:100%;background:#2e9e5b;transition:width .2s ease}
    .games-error{color:#b3261e;font-size:9px;line-height:1.25;word-break:break-word}
    .games-empty,.games-loading{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:180px;padding:20px;text-align:center;opacity:.8;font-size:12px}
    .games-sentinel{width:100%;height:1px}
    .games-viewer{display:flex;flex-direction:column;flex:1 1 auto;min-height:0}
    .games-viewer-bar{display:flex;align-items:center;gap:6px;padding:6px 10px;border-bottom:1px solid color-mix(in srgb, currentColor 15%, transparent);flex:0 0 auto;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}
    .games-viewer-bar::-webkit-scrollbar{display:none}
    .games-viewer-bar .games-btn{height:28px;padding:0 8px;font-size:10px;white-space:nowrap;flex:0 0 auto}
    .games-viewer-title{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1 1 70px;margin-right:auto}
    .games-viewer-title b{font-size:11px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .games-viewer-title small{font-size:8px;opacity:.68;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .games-viewer-bar select{height:28px;border:1px solid color-mix(in srgb, currentColor 18%, transparent);border-radius:8px;background:color-mix(in srgb, currentColor 6%, transparent);color:inherit;padding:0 8px;font-size:10px;cursor:pointer;flex:0 0 auto}
    .games-viewer-frame{flex:1 1 auto;min-height:0;background:#000;position:relative}
    .games-viewer-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;background:#000}
    .games-offline-note{display:flex;align-items:center;gap:7px;padding:10px 12px;border:1px dashed color-mix(in srgb, currentColor 20%, transparent);border-radius:8px;margin-bottom:10px;font-size:10px;opacity:.85}
    .games-offline-note b{font-weight:650}
    .games-bg-picker{position:relative;flex:0 0 auto}
    .games-bg-picker summary{display:flex;align-items:center;gap:6px;height:30px;padding:0 10px;border:1px solid color-mix(in srgb, currentColor 18%, transparent);border-radius:8px;background:color-mix(in srgb, currentColor 6%, transparent);color:inherit;font-size:11px;cursor:pointer;list-style:none;user-select:none;white-space:nowrap}
    .games-bg-picker summary::-webkit-details-marker{display:none}
    .games-bg-picker summary::before{content:'';width:11px;height:11px;border-radius:50%;background:conic-gradient(#2e9e5b,#3b82f6,#a855f7,#f59e0b,#2e9e5b);box-shadow:0 0 0 1px color-mix(in srgb, currentColor 22%, transparent)}
    .games-bg-picker summary:hover{background:color-mix(in srgb, #2e9e5b 16%, transparent);border-color:color-mix(in srgb, #2e9e5b 45%, transparent)}
    .games-bg-panel{position:absolute;z-index:40;top:calc(100% + 6px);right:0;width:252px;max-width:calc(100vw - 32px);padding:11px;border:1px solid color-mix(in srgb, currentColor 18%, transparent);border-radius:12px;background:var(--desk-panel, #f6f8fa);color:var(--desk-text, #1d2731);box-shadow:0 16px 40px rgba(0,0,0,.35);backdrop-filter:blur(22px) saturate(1.15);-webkit-backdrop-filter:blur(22px) saturate(1.15)}
    .games-bg-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;font-size:10px}
    .games-bg-head button{height:22px;padding:0 8px;border:1px solid color-mix(in srgb, currentColor 18%, transparent);border-radius:6px;background:color-mix(in srgb, currentColor 6%, transparent);color:inherit;font-size:9px;cursor:pointer}
    .games-bg-head button:disabled{opacity:.45;cursor:default}
    .games-bg-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-bottom:9px}
    .games-bg-grid button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:4px;border:1px solid color-mix(in srgb, currentColor 15%, transparent);border-radius:8px;background:transparent;color:inherit;font-size:8px;line-height:1.1;cursor:pointer}
    .games-bg-grid button.active{border-color:#2e9e5b;box-shadow:0 0 0 1px #2e9e5b;background:color-mix(in srgb, #2e9e5b 12%, transparent)}
    .games-bg-grid button i{display:block;width:100%;height:30px;border-radius:6px;border:1px solid rgba(0,0,0,.18)}
    .games-bg-grid .games-bg-default{background:linear-gradient(135deg,#f6f8fa,#dfe7ee)}
    .games-bg-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:7px;font-size:9px}
    .games-bg-row input[type="color"]{width:42px;height:26px;padding:1px;border:1px solid color-mix(in srgb, currentColor 18%, transparent);border-radius:6px;background:transparent;cursor:pointer}
    .games-bg-upload input{max-width:126px;font-size:8px;color:inherit}
    .games-bg-clear{width:100%;height:24px;margin-top:7px;border:1px solid color-mix(in srgb, currentColor 18%, transparent);border-radius:6px;background:color-mix(in srgb, currentColor 6%, transparent);color:inherit;font-size:9px;cursor:pointer}
    .games-bg-panel small{display:block;margin-top:8px;font-size:8px;opacity:.6;line-height:1.3}
    @media (prefers-reduced-motion: reduce){.games-card{transition:none}.games-card:hover{transform:none}.games-app.games-bg-animated{animation:none}}</style>`), W2 = /* @__PURE__ */ j("<option> </option>"), U2 = /* @__PURE__ */ j('<select aria-label="Game HTML file"></select>'), q2 = /* @__PURE__ */ j('<button type="button" class="games-btn" disabled=""> </button>'), Z2 = /* @__PURE__ */ j('<button type="button" class="games-btn danger">Remove download</button>'), G2 = /* @__PURE__ */ j('<button type="button" class="games-btn primary">Download offline</button>'), V2 = /* @__PURE__ */ j('<div class="games-error" style="padding:6px 12px"> </div>'), K2 = /* @__PURE__ */ j('<iframe allow="fullscreen; autoplay; gamepad; clipboard-read; clipboard-write; pointer-lock" allowfullscreen=""></iframe>'), J2 = /* @__PURE__ */ j('<div class="games-empty"><b> </b> <span>Turn on internet and download this game to play it offline.</span> <button type="button" class="games-btn">Back to games</button></div>'), Y2 = /* @__PURE__ */ j('<div class="games-viewer"><div class="games-viewer-bar"><button type="button" class="games-btn">← Back</button> <div class="games-viewer-title"><b> </b> <small> </small></div> <!> <button type="button" class="games-btn">Reload</button> <button type="button" class="games-btn">Run through proxy</button> <!></div> <!> <div class="games-viewer-frame"><!></div></div>'), X2 = /* @__PURE__ */ j('<button type="button"><i></i><span> </span></button>'), Q2 = /* @__PURE__ */ j('<button type="button" class="games-bg-clear">Remove image</button>'), eA = /* @__PURE__ */ j("<span>· saved list</span>"), tA = /* @__PURE__ */ j("<span> </span>"), rA = /* @__PURE__ */ j("<span>· offline player starting…</span>"), nA = /* @__PURE__ */ j('<div class="games-offline-note"><b>Offline play:</b> <span>Press Download on any game. It stays in this browser and works without internet.</span></div>'), iA = /* @__PURE__ */ j('<div class="games-loading">Loading games…</div>'), oA = /* @__PURE__ */ j('<div class="games-empty"><b>Could not load games</b> <span> </span> <button type="button" class="games-btn">Try again</button></div>'), aA = /* @__PURE__ */ j('<div class="games-empty"><b> </b> <span> </span></div>'), sA = /* @__PURE__ */ j('<img loading="lazy" decoding="async"/>'), lA = /* @__PURE__ */ j('<span class="games-offline-badge">Offline</span>'), cA = /* @__PURE__ */ j('<div class="games-progress" aria-label="Download progress"><i></i></div> <small> </small>', 1), uA = /* @__PURE__ */ j('<div class="games-error"> </div>'), dA = /* @__PURE__ */ j("<small> </small>"), fA = /* @__PURE__ */ j('<button type="button" disabled=""> </button>'), pA = /* @__PURE__ */ j('<button type="button" title="Remove offline download">Remove</button>'), hA = /* @__PURE__ */ j('<button type="button">Download</button>'), mA = /* @__PURE__ */ j('<article class="games-card"><div class="games-cover" role="button" tabindex="0"><!> <!></div> <div class="games-card-info"><div class="games-card-title" role="button" tabindex="0"> </div> <!> <div class="games-card-actions"><button type="button" class="play">Play</button> <!></div></div></article>'), vA = /* @__PURE__ */ j('<div class="games-grid"></div> <div class="games-sentinel" aria-hidden="true"></div>', 1), gA = /* @__PURE__ */ j('<div class="games-header"><div class="games-title"><b>Games</b> <small> </small></div> <div class="games-controls"><label class="games-search"><span aria-hidden="true">⌕</span> <input type="search" placeholder="Search games" aria-label="Search games" autocomplete="off" spellcheck="false"/></label> <select aria-label="Sort games"><option>A to Z</option><option>Z to A</option></select> <div class="games-filter" role="group" aria-label="Filter games"><button type="button">All</button> <button type="button"> </button></div> <details class="games-bg-picker"><summary title="Change collection background">Background</summary> <div class="games-bg-panel"><div class="games-bg-head"><b>Collection background</b><button type="button">Reset</button></div> <div class="games-bg-grid"><button type="button"><i class="games-bg-default"></i><span>Default</span></button> <!></div> <label class="games-bg-row"><span>Custom color</span><input type="color"/></label> <label class="games-bg-row games-bg-upload"><span>Custom image</span><input type="file" accept="image/*"/></label> <!> <small>Saved in this browser. Images up to 4 MB.</small></div></details> <button type="button" class="games-btn" title="Refresh game list">Refresh</button></div></div> <div><span> </span> <!> <!> <!></div> <div class="games-body"><!> <!></div>', 1), bA = /* @__PURE__ */ j('<div role="application" aria-label="Games"><!></div>');
function wA(e, t) {
  It(t, !0);
  const r = "hummingos.games.background.v1", n = [
    {
      id: "liquid",
      label: "Liquid glass",
      tone: "dark",
      css: "linear-gradient(125deg,#071923 0%,#123b52 24%,#21566b 44%,#3d2c6d 68%,#0f766e 100%)"
    },
    {
      id: "midnight",
      label: "Midnight",
      tone: "dark",
      css: "radial-gradient(circle at 20% 10%,#1d3b5c 0%,#0a1220 65%)"
    },
    {
      id: "ocean",
      label: "Ocean",
      tone: "dark",
      css: "linear-gradient(140deg,#082f49 0%,#0c4a6e 45%,#0d9488 100%)"
    },
    {
      id: "forest",
      label: "Forest",
      tone: "dark",
      css: "linear-gradient(140deg,#0b2b25 0%,#14532d 50%,#3f6212 100%)"
    },
    {
      id: "sunset",
      label: "Sunset",
      tone: "dark",
      css: "linear-gradient(140deg,#3b1c32 0%,#7c2d4a 45%,#d97706 100%)"
    },
    {
      id: "light",
      label: "Light glass",
      tone: "light",
      css: "linear-gradient(140deg,#dceaf4 0%,#f7fbff 50%,#c9dfee 100%)"
    }
  ];
  let i = /* @__PURE__ */ B(We([])), o = /* @__PURE__ */ B(!0), a = /* @__PURE__ */ B(""), l = /* @__PURE__ */ B(!1), c = /* @__PURE__ */ B(""), u = /* @__PURE__ */ B("az"), d = /* @__PURE__ */ B("all"), f = /* @__PURE__ */ B(60), v = /* @__PURE__ */ B(We(typeof navigator > "u" ? !0 : navigator.onLine)), p = /* @__PURE__ */ B(We({})), h = /* @__PURE__ */ B(We({})), g = /* @__PURE__ */ B(We({})), b = /* @__PURE__ */ B(!1), S = /* @__PURE__ */ B(""), I = /* @__PURE__ */ B("index.html"), k = /* @__PURE__ */ B(0), y = /* @__PURE__ */ B(We({ type: "default" })), _ = /* @__PURE__ */ B("grid"), E = /* @__PURE__ */ B(void 0), T = /* @__PURE__ */ B(void 0);
  const N = /* @__PURE__ */ he(() => s(i).find((ee) => ee.folder === s(S)) || null), D = /* @__PURE__ */ he(() => s(S) ? s(p)[s(S)] : void 0), W = /* @__PURE__ */ he(() => Object.keys(s(p)).length), Z = /* @__PURE__ */ he(() => {
    const ee = s(c).trim().toLowerCase(), te = s(i).filter((z) => s(d) === "offline" && !s(p)[z.folder] ? !1 : ee ? `${z.title} ${z.folder} ${z.searchText || ""}`.toLowerCase().includes(ee) : !0);
    return s(u) === "az" ? te : [...te].sort((z, V) => V.title.localeCompare(z.title, void 0, {
      sensitivity: "base",
      numeric: !0
    }));
  }), ue = /* @__PURE__ */ he(() => s(Z).slice(0, s(f))), ie = /* @__PURE__ */ he(() => s(y).type === "preset" ? s(y).id : ""), U = /* @__PURE__ */ he(() => s(ie) && n.find((ee) => ee.id === s(ie)) || null), ke = /* @__PURE__ */ he(() => s(y).type === "default" ? "default" : s(y).type === "color" ? Pe(s(y).color) ? "light" : "dark" : s(y).type === "preset" && s(U)?.tone || "dark"), de = /* @__PURE__ */ he(() => s(_) !== "grid" ? "" : s(y).type === "preset" && s(U) ? `background:${s(U).css};` : s(y).type === "color" ? `background:${s(y).color};` : s(y).type === "image" ? `background:#08111c url("${s(y).image}") center / cover no-repeat;` : "");
  function Pe(ee) {
    const te = /^#([0-9a-f]{6})$/i.exec(ee);
    if (!te) return !1;
    const z = parseInt(te[1], 16), V = (z >> 16 & 255) / 255, ge = (z >> 8 & 255) / 255, P = (z & 255) / 255;
    return 0.2126 * V + 0.7152 * ge + 0.0722 * P > 0.6;
  }
  function ze() {
    try {
      const ee = localStorage.getItem(r);
      if (!ee) return { type: "default" };
      const te = JSON.parse(ee);
      if (!te || typeof te != "object") return { type: "default" };
      if (te.type === "preset" && n.some((z) => z.id === te.id)) return {
        type: "preset",
        id: te.id
      };
      if (te.type === "color" && /^#[0-9a-f]{6}$/i.test(te.color)) return {
        type: "color",
        color: te.color
      };
      if (te.type === "image" && typeof te.image == "string" && te.image.startsWith("data:image/")) return {
        type: "image",
        image: te.image
      };
    } catch {
    }
    return { type: "default" };
  }
  function Re(ee = s(y)) {
    try {
      return localStorage.setItem(r, JSON.stringify(ee)), !0;
    } catch {
      return !1;
    }
  }
  function $(ee, te = !0) {
    w(y, ee, !0), te && !Re(ee) && xe("Could not save that background. Try a smaller image.", "error");
  }
  function be(ee) {
    return new Promise((te, z) => {
      const V = new FileReader();
      V.onload = () => te(String(V.result || "")), V.onerror = () => z(V.error || /* @__PURE__ */ new Error("Could not read the image.")), V.readAsDataURL(ee);
    });
  }
  async function ne(ee) {
    const te = ee.currentTarget, z = te.files?.[0];
    if (te.value = "", !!z) {
      if (!z.type.startsWith("image/")) {
        xe("Choose an image file.", "error");
        return;
      }
      if (z.size > 4194304) {
        xe("Choose an image smaller than 4 MB.", "error");
        return;
      }
      try {
        const V = await be(z);
        V && $({
          type: "image",
          image: V
        });
      } catch {
        xe("Could not read that image.", "error");
      }
    }
  }
  function ce() {
    s(f) < s(Z).length && w(f, Math.min(s(Z).length, s(f) + 60), !0);
  }
  nr(() => {
    const ee = s(E), te = s(T);
    if (!ee || !te || typeof IntersectionObserver > "u") return;
    const z = new IntersectionObserver((V) => {
      V.some((ge) => ge.isIntersecting) && ce();
    }, {
      root: ee,
      rootMargin: "0px 0px 220px 0px",
      threshold: 0.01
    });
    return z.observe(te), () => z.disconnect();
  });
  function xe(ee, te = "info") {
    t.controller.showToast(ee, te);
  }
  async function pe(ee = !1) {
    w(o, !0), w(a, "");
    try {
      const te = await N2();
      w(i, te.games, !0), w(l, te.fromCache, !0), w(f, 60), ee && xe(te.fromCache ? "Loaded the saved game list" : `Loaded ${te.games.length} games`);
    } catch (te) {
      w(a, te instanceof Error ? te.message : String(te), !0), ee && xe("Could not refresh games: " + s(a), "error");
    } finally {
      w(o, !1);
    }
  }
  function Ae(ee, te) {
    w(S, ee.folder, !0);
    const z = te || Cs(ee);
    w(I, ee.htmlFiles.includes(z) ? z : Cs(ee), !0), w(_, "viewer"), w(k, s(k) + 1);
  }
  function De() {
    w(_, "grid"), w(S, "");
  }
  function $e(ee, te) {
    return s(p)[ee.folder] && s(b) || s(p)[ee.folder] && !s(v) ? Ds(ee.folder, te) : s(v) ? hf(ee, te) : "";
  }
  const Ve = /* @__PURE__ */ he(() => s(N) ? $e(s(N), s(I)) : "");
  async function Qe(ee) {
    if (!s(h)[ee.folder]) {
      w(g, {
        ...s(g),
        [ee.folder]: ""
      }, !0), w(h, {
        ...s(h),
        [ee.folder]: {
          folder: ee.folder,
          completed: 0,
          total: 0,
          current: "",
          bytes: 0
        }
      }, !0);
      try {
        const te = await j2(ee, (z) => {
          w(h, {
            ...s(h),
            [ee.folder]: z
          }, !0);
        });
        w(p, {
          ...s(p),
          [ee.folder]: te
        }, !0), xe(`${ee.title} is ready offline (${te.fileCount} files)`);
      } catch (te) {
        const z = te instanceof Error ? te.message : String(te);
        w(g, {
          ...s(g),
          [ee.folder]: z
        }, !0), xe(`Could not download ${ee.title}: ${z}`, "error");
      } finally {
        const te = { ...s(h) };
        delete te[ee.folder], w(h, te, !0);
      }
    }
  }
  async function st(ee) {
    s(h)[ee.folder] || (w(p, await H2(ee.folder), !0), xe(`${ee.title} removed from offline games`));
  }
  function Ke(ee) {
    return s(p)[ee.folder] ? om(ee) : em(ee);
  }
  function lt() {
    if (!s(N)) return;
    if (!s(v)) {
      xe("Connect to the internet to run games through the proxy.", "error");
      return;
    }
    const ee = hf(s(N), s(I));
    if (!ee) return;
    t.controller.openApp("browser");
    let te = 0;
    const z = setInterval(() => {
      const V = document.querySelector(".hummingweb-app-frame");
      let ge = null;
      try {
        ge = V?.contentWindow;
      } catch {
      }
      ge && typeof ge.HummingWebOpenThroughProxy == "function" ? (clearInterval(z), ge.HummingWebOpenThroughProxy(ee), xe(`${s(N).title} opened in HummingWeb through the proxy`)) : ++te > 80 && (clearInterval(z), xe("HummingWeb did not become ready. Try again.", "error"));
    }, 150);
  }
  let Ht = () => {
    w(v, !0);
  }, Ot = () => {
    w(v, !1);
  };
  kr(() => {
    w(y, ze(), !0), w(p, Pu(), !0), window.addEventListener("online", Ht), window.addEventListener("offline", Ot), pe(), lm().then((ee) => {
      w(b, ee, !0), ee && w(k, s(k) + 1);
    });
  }), Ni(() => {
    window.removeEventListener("online", Ht), window.removeEventListener("offline", Ot);
  });
  var bt = bA();
  xp("l21uzv", (ee) => {
    var te = B2();
    C(ee, te);
  });
  let me;
  var _e = A(bt), Le = (ee) => {
    var te = Y2(), z = A(te), V = A(z), ge = m(V, 2), P = A(ge), Y = R(P, !0), ye = m(P, 2), ae = R(ye, !0);
    x(ge);
    var Ne = m(ge, 2), Be = (Ye) => {
      var Ue = U2();
      tt(Ue, 20, () => s(N).htmlFiles, (wt) => wt, (wt, Gt) => {
        var xr = W2(), hn = R(xr, !0), mn = {};
        q(() => {
          F(hn, Gt), mn !== (mn = Gt) && (xr.value = (xr.__value = mn) ?? "");
        }), C(wt, xr);
      }), x(Ue);
      var xt;
      to(Ue), q(() => {
        xt !== (xt = s(I)) && (Ue.value = (Ue.__value = xt) ?? "", di(Ue, xt));
      }), M("change", Ue, (wt) => {
        w(I, wt.currentTarget.value, !0), w(k, s(k) + 1);
      }), C(Ye, Ue);
    };
    oe(Ne, (Ye) => {
      s(N).htmlFiles.length > 1 && Ye(Be);
    });
    var Q = m(Ne, 2), Se = m(Q, 2), je = m(Se, 2), Je = (Ye) => {
      var Ue = q2(), xt = R(Ue, !0);
      q((wt) => F(xt, wt), [() => s(h)[s(N).folder].total ? Math.round(s(h)[s(N).folder].completed / s(h)[s(N).folder].total * 100) + "%" : "Starting…"]), C(Ye, Ue);
    }, mt = (Ye) => {
      var Ue = Z2();
      M("click", Ue, () => {
        st(s(N));
      }), C(Ye, Ue);
    }, gt = (Ye) => {
      var Ue = G2();
      q((xt) => Ue.disabled = xt, [() => !s(v) || !!s(g)[s(N).folder]]), M("click", Ue, () => {
        Qe(s(N));
      }), C(Ye, Ue);
    };
    oe(je, (Ye) => {
      s(h)[s(N).folder] ? Ye(Je) : s(D) ? Ye(mt, 1) : Ye(gt, -1);
    }), x(z);
    var ur = m(z, 2), dr = (Ye) => {
      var Ue = V2(), xt = R(Ue, !0);
      q(() => F(xt, s(g)[s(N).folder])), C(Ye, Ue);
    };
    oe(ur, (Ye) => {
      s(g)[s(N).folder] && Ye(dr);
    });
    var jt = m(ur, 2), Nt = A(jt), Zt = (Ye) => {
      var Ue = Gr(), xt = At(Ue);
      yp(xt, () => `${s(N).folder}:${s(I)}:${s(D)?.downloadedAt || 0}:${s(k)}`, (wt) => {
        var Gt = K2();
        q(() => {
          K(Gt, "title", s(N).title), K(Gt, "src", s(Ve));
        }), C(wt, Gt);
      }), C(Ye, Ue);
    }, ir = (Ye) => {
      var Ue = J2(), xt = A(Ue), wt = R(xt), Gt = m(xt, 4);
      x(Ue), q(() => F(wt, `${s(N).title ?? ""} is not downloaded.`)), M("click", Gt, De), C(Ye, Ue);
    };
    oe(Nt, (Ye) => {
      s(Ve) ? Ye(Zt) : Ye(ir, -1);
    }), x(jt), x(te), q(() => {
      F(Y, s(N).title), F(ae, s(D) ? "Playing downloaded copy" : s(v) ? "Playing from the game CDN" : "Not downloaded"), Se.disabled = !s(v), K(Se, "title", s(v) ? "Open this game in HummingWeb through the proxy" : "Connect to the internet to run games through the proxy");
    }), M("click", V, De), M("click", Q, () => {
      w(k, s(k) + 1);
    }), M("click", Se, lt), C(ee, te);
  }, ht = (ee) => {
    var te = gA(), z = At(te), V = A(z), ge = m(A(V), 2), P = R(ge, !0);
    x(V);
    var Y = m(V, 2), ye = A(Y), ae = m(A(ye), 2);
    qe(ae), x(ye);
    var Ne = m(ye, 2), Be = A(Ne);
    Be.value = Be.__value = "az";
    var Q = m(Be);
    Q.value = Q.__value = "za", x(Ne), to(Ne);
    var Se = m(Ne, 2), je = A(Se);
    let Je;
    var mt = m(je, 2);
    let gt;
    var ur = R(mt);
    x(Se);
    var dr = m(Se, 2), jt = m(A(dr), 2), Nt = A(jt), Zt = m(A(Nt));
    x(Nt);
    var ir = m(Nt, 2), Ye = A(ir);
    let Ue;
    var xt = m(Ye, 2);
    tt(xt, 17, () => n, (Me) => Me.id, (Me, it) => {
      var Ut = X2();
      let Sr;
      var $t = A(Ut), Pt = m($t), Yt = R(Pt, !0);
      x(Ut), q(() => {
        Sr = Ge(Ut, 1, "", null, Sr, { active: s(ie) === s(it).id }), ln($t, `background:${s(it).css}`), F(Yt, s(it).label);
      }), M("click", Ut, () => $({
        type: "preset",
        id: s(it).id
      })), C(Me, Ut);
    }), x(ir);
    var wt = m(ir, 2), Gt = m(A(wt));
    qe(Gt), x(wt);
    var xr = m(wt, 2), hn = m(A(xr));
    x(xr);
    var mn = m(xr, 2), vn = (Me) => {
      var it = Q2();
      M("click", it, () => $({ type: "default" })), C(Me, it);
    };
    oe(mn, (Me) => {
      s(y).type === "image" && Me(vn);
    }), Or(2), x(jt), x(dr);
    var gn = m(dr, 2);
    x(Y), x(z);
    var mr = m(z, 2);
    let Lr;
    var Dn = A(mr), Ri = R(Dn, !0), ei = m(Dn, 2), Li = (Me) => {
      var it = eA();
      C(Me, it);
    };
    oe(ei, (Me) => {
      s(l) && Me(Li);
    });
    var Rn = m(ei, 2), Fi = (Me) => {
      var it = tA(), Ut = R(it);
      q(() => F(Ut, `· ${s(W) ?? ""} offline`)), C(Me, it);
    };
    oe(Rn, (Me) => {
      s(W) && Me(Fi);
    });
    var Ln = m(Rn, 2), ti = (Me) => {
      var it = rA();
      C(Me, it);
    };
    oe(Ln, (Me) => {
      !s(b) && s(W) && Me(ti);
    }), x(mr);
    var Fn = m(mr, 2), ri = A(Fn), ni = (Me) => {
      var it = nA();
      C(Me, it);
    };
    oe(ri, (Me) => {
      s(W) === 0 && s(v) && Me(ni);
    });
    var Hn = m(ri, 2), Hi = (Me) => {
      var it = iA();
      C(Me, it);
    }, go = (Me) => {
      var it = oA(), Ut = m(A(it), 2), Sr = R(Ut, !0), $t = m(Ut, 2);
      x(it), q(() => F(Sr, s(a))), M("click", $t, () => {
        pe(!0);
      }), C(Me, it);
    }, Bo = (Me) => {
      var it = aA(), Ut = A(it), Sr = R(Ut, !0), $t = m(Ut, 2), Pt = R($t, !0);
      x(it), q(() => {
        F(Sr, s(d) === "offline" ? "No offline games yet" : "No games match your search"), F(Pt, s(d) === "offline" ? "Download a game while online so it appears here." : "Try another name.");
      }), C(Me, it);
    }, ji = (Me) => {
      var it = vA(), Ut = At(it);
      tt(Ut, 21, () => s(ue), ($t) => $t.folder, ($t, Pt) => {
        const Yt = /* @__PURE__ */ he(() => s(h)[s(Pt).folder]), Qr = /* @__PURE__ */ he(() => s(p)[s(Pt).folder]), bn = /* @__PURE__ */ he(() => Ke(s(Pt)));
        var $i = mA(), Fr = A($i), jn = A(Fr), Bi = (se) => {
          var Ee = sA();
          q(() => {
            K(Ee, "src", s(bn)), K(Ee, "alt", s(Pt).title);
          }), C(se, Ee);
        };
        oe(jn, (se) => {
          s(bn) && se(Bi);
        });
        var Wi = m(jn, 2), Ui = (se) => {
          var Ee = lA();
          C(se, Ee);
        };
        oe(Wi, (se) => {
          s(Qr) && se(Ui);
        }), x(Fr);
        var qi = m(Fr, 2), $n = A(qi), Wo = R($n, !0), Zi = m($n, 2), Gi = (se) => {
          var Ee = cA(), Ce = At(Ee), Fe = R(Ce), ct = m(Ce, 2), zt = R(ct);
          q((ot, Ct) => {
            ln(Fe, ot), F(zt, `${s(Yt).total ? `Files ${s(Yt).completed}/${s(Yt).total}` : "Preparing…"}${Ct ?? ""}`);
          }, [() => `width:${s(Yt).total ? Math.round(s(Yt).completed / s(Yt).total * 100) : 0}%`, () => s(Yt).current ? ` · ${s(Yt).current.split("/").pop()}` : ""]), C(se, Ee);
        }, Vi = (se) => {
          var Ee = uA(), Ce = R(Ee, !0);
          q(() => F(Ce, s(g)[s(Pt).folder])), C(se, Ee);
        }, Ki = (se) => {
          var Ee = dA(), Ce = R(Ee);
          q((Fe) => F(Ce, `${s(Qr).fileCount ?? ""} files · ${Fe ?? ""} saved`), [() => $2(s(Qr).bytes)]), C(se, Ee);
        };
        oe(Zi, (se) => {
          s(Yt) ? se(Gi) : s(g)[s(Pt).folder] ? se(Vi, 1) : s(Qr) && se(Ki, 2);
        });
        var O = m(Zi, 2), L = A(O), G = m(L, 2), re = (se) => {
          var Ee = fA(), Ce = R(Ee, !0);
          q((Fe) => F(Ce, Fe), [() => s(Yt).total ? Math.round(s(Yt).completed / s(Yt).total * 100) + "%" : "…"]), C(se, Ee);
        }, we = (se) => {
          var Ee = pA();
          M("click", Ee, () => {
            st(s(Pt));
          }), C(se, Ee);
        }, Te = (se) => {
          var Ee = hA();
          q(() => {
            K(Ee, "title", s(v) ? "Download this game for offline play" : "Connect to the internet to download"), Ee.disabled = !s(v);
          }), M("click", Ee, () => {
            Qe(s(Pt));
          }), C(se, Ee);
        };
        oe(G, (se) => {
          s(Yt) ? se(re) : s(Qr) ? se(we, 1) : se(Te, -1);
        }), x(O), x(qi), x($i), q(() => {
          K(Fr, "aria-label", `Play ${s(Pt).title}`), F(Wo, s(Pt).title);
        }), M("click", Fr, () => Ae(s(Pt))), M("keydown", Fr, (se) => {
          (se.key === "Enter" || se.key === " ") && (se.preventDefault(), Ae(s(Pt)));
        }), M("click", $n, () => Ae(s(Pt))), M("keydown", $n, (se) => {
          se.key === "Enter" && Ae(s(Pt));
        }), M("click", L, () => Ae(s(Pt))), C($t, $i);
      }), x(Ut);
      var Sr = m(Ut, 2);
      dt(Sr, ($t) => w(T, $t), () => s(T)), C(Me, it);
    };
    oe(Hn, (Me) => {
      s(o) && !s(i).length ? Me(Hi) : s(a) && !s(i).length ? Me(go, 1) : s(Z).length ? Me(ji, -1) : Me(Bo, 2);
    }), x(Fn), dt(Fn, (Me) => w(E, Me), () => s(E)), q(() => {
      F(P, s(i).length ? `${s(i).length} games found` : "Loading games…"), Je = Ge(je, 1, "", null, Je, { active: s(d) === "all" }), gt = Ge(mt, 1, "", null, gt, { active: s(d) === "offline" }), F(ur, `Offline${s(W) ? ` (${s(W)})` : ""}`), Zt.disabled = s(y).type === "default", Ue = Ge(Ye, 1, "", null, Ue, { active: s(y).type === "default" }), yn(Gt, s(y).type === "color" ? s(y).color : "#16324a"), gn.disabled = s(o), Lr = Ge(mr, 1, "games-banner", null, Lr, { offline: !s(v) }), F(Ri, s(v) ? "Download a game to play it without internet." : "You are offline. Downloaded games still work.");
    }), M("input", ae, () => {
      w(f, 60);
    }), hr(ae, () => s(c), (Me) => w(c, Me)), M("change", Ne, () => {
      w(f, 60);
    }), db(Ne, () => s(u), (Me) => w(u, Ne.multiple ? Eg(s(u), Me) : Me)), M("click", je, () => {
      w(d, "all"), w(f, 60);
    }), M("click", mt, () => {
      w(d, "offline"), w(f, 60);
    }), M("click", Zt, () => $({ type: "default" })), M("click", Ye, () => $({ type: "default" })), M("input", Gt, (Me) => $({
      type: "color",
      color: Me.currentTarget.value
    }, !1)), M("change", Gt, () => {
      Re() || xe("Could not save that background.", "error");
    }), M("change", hn, ne), M("click", gn, () => {
      pe(!0);
    }), C(ee, te);
  };
  oe(_e, (ee) => {
    s(_) === "viewer" && s(N) ? ee(Le) : ee(ht, -1);
  }), x(bt), q(() => {
    me = Ge(bt, 1, "games-app", null, me, {
      "games-bg-active": s(_) === "grid" && s(ke) !== "default",
      "games-bg-dark": s(_) === "grid" && s(ke) === "dark",
      "games-bg-light": s(_) === "grid" && s(ke) === "light",
      "games-bg-animated": s(_) === "grid" && s(ie) === "liquid"
    }), ln(bt, s(de));
  }), C(e, bt), Tt();
}
Qt([
  "click",
  "change",
  "input",
  "keydown"
]);
var $o = [
  0,
  97,
  115,
  109,
  1,
  0,
  0,
  0
], _A = [...$o], yA = [
  ...$o,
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
], kA = [
  ...$o,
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
], xA = [
  ...$o,
  5,
  4,
  1,
  3,
  1,
  1
], SA = [
  ...$o,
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
], AA = [
  0,
  97,
  115,
  109,
  13,
  0,
  1,
  0
], IA = [
  ...$o,
  5,
  3,
  1,
  4,
  1
];
function eo(e) {
  try {
    return typeof WebAssembly > "u" || typeof WebAssembly.validate != "function" ? !1 : WebAssembly.validate(new Uint8Array(e));
  } catch {
    return !1;
  }
}
var ql = null;
function cm(e = !1) {
  if (ql && !e) return ql;
  const t = typeof WebAssembly < "u", r = typeof SharedArrayBuffer < "u", n = typeof globalThis < "u" && globalThis.crossOriginIsolated === !0, i = {
    core: t && eo(_A),
    gc: t && eo(kA),
    simd: t && eo(yA),
    threads: t && r && n && eo(xA),
    exceptions: t && eo(SA),
    componentModel: t && eo(AA),
    memory64: t && eo(IA),
    crossOriginIsolated: n
  };
  return ql = i, i;
}
function TA(e, t) {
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
    throw new le("HMNG_CAPABILITY", "No entry variant matches the capabilities of this browser.");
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
  throw new le("HMNG_MANIFEST_INVALID", "The manifest does not define an entry point.");
}
var Zl = {
  wasm: "core",
  "wasm-gc": "gc",
  "wasm-simd": "simd",
  "wasm-threads": "threads",
  "wasm-exceptions": "exceptions",
  "wasm-component": "componentModel"
}, EA = /* @__PURE__ */ new Set([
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
function OA(e, t) {
  if (e.requiredRuntimes?.length) return e.requiredRuntimes;
  const r = /* @__PURE__ */ new Set();
  if (e.entry.html && r.add("html"), (e.entry.module || e.entry.worker) && r.add("esm"), e.entry.worker && r.add("worker"), e.entry.variant) for (const n of Object.values(e.entry.variant))
    n.html && r.add("html"), n.module && r.add("esm");
  for (const n of t?.modules || [])
    n.type.startsWith("wasm") && r.add("wasm"), (n.type === "wasm-gc" || n.type === "wasmgc") && r.add("wasm-gc"), n.type === "wasm-component" && r.add("wasm-component"), n.type === "webcomponent" && r.add("webcomponents");
  return Array.from(r);
}
function PA(e, t, r) {
  const n = [], i = [], o = !!(e.entry.variant && (e.entry.variant.default || e.entry.variant["no-wasm-gc"]));
  e.compatibility?.minRuntime && x1("1.0.0", e.compatibility.minRuntime) < 0 && (n.push("runtime"), i.push(`This application needs HummingOS runtime ${e.compatibility.minRuntime} or newer.`));
  for (const l of OA(e, r)) {
    if (l in Zl) {
      if (!t[Zl[l]]) {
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
    EA.has(l) || (n.push(l), i.push(`This application needs the "${l}" runtime, which this version of HummingOS does not support.`));
  }
  const a = e.capabilities?.wasm;
  if (a) {
    const l = [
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
    for (const [c, u, d] of l)
      u && (t[Zl[c]] || n.includes(c) || (o ? i.push(`${d} is not available in this browser; the fallback build will be used.`) : (n.push(c), i.push(`This application needs ${d}, which this browser does not support.`))));
  }
  return {
    ok: n.length === 0,
    missing: n,
    messages: i
  };
}
var MA = [
  "app/",
  "index/",
  "META-INF/"
], NA = /* @__PURE__ */ new Set([
  "mimetype",
  "hmng.json",
  "integrity.json"
]);
function mf(e) {
  let t = String(e || "").replace(/\\/g, "/");
  for (; t.startsWith("./"); ) t = t.slice(2);
  return t = t.replace(/^\/+/, ""), !t || NA.has(t) || MA.some((r) => t.startsWith(r)) ? t : "app/" + t;
}
var um = `:root{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="light"]{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="dark"]{color-scheme:dark;--hummingos-bg:#1b2128;--hummingos-surface:#202730;--hummingos-surface-2:#252c35;--hummingos-text:#e7edf3;--hummingos-muted:#a9b5c0;--hummingos-border:#3a4652;--hummingos-accent:#5b9fd4;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#00000066}
html{background-color:var(--hummingos-bg);color:var(--hummingos-text)}`;
function uo(e) {
  const t = (typeof e == "string" ? e : e && typeof e == "object" && "theme" in e ? String(e.theme ?? "") : "").trim().toLowerCase();
  return t === "night" || t === "graphite" || t === "forest" || t === "dark" ? "dark" : "light";
}
function Rs(e) {
  return uo(e) === "dark" ? "#1b2128" : "#f4f7fb";
}
var zA = `(function () {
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
function CA(e, t) {
  const r = uo(t), n = `<style id="hummingos-theme">${um}</style><script data-hummingos-theme-bootstrap>window.__HUMMINGOS_THEME__=${JSON.stringify(r)};${zA}<\/script>`, i = String(e ?? ""), o = /<head\b[^>]*>/i.exec(i);
  if (o) {
    const l = o.index + o[0].length;
    return i.slice(0, l) + n + i.slice(l);
  }
  const a = /<html\b[^>]*>/i.exec(i);
  if (a) {
    const l = a.index + a[0].length;
    return i.slice(0, l) + n + i.slice(l);
  }
  return n + i;
}
var DA = 33554432;
function RA(e, t) {
  const r = String(e || "").toLowerCase();
  return t.some((n) => {
    const i = String(n || "").toLowerCase().trim();
    if (!i) return !1;
    if (i.startsWith("*.")) {
      const o = i.slice(1), a = i.slice(2);
      return r.endsWith(o) || r === a;
    }
    return r === i;
  });
}
async function LA(e, t) {
  const r = (t.method || "GET").toUpperCase(), n = await fetch(e, {
    method: r,
    headers: t.headers,
    body: r === "GET" || r === "HEAD" ? void 0 : t.body ?? void 0
  }), i = new Uint8Array(await n.arrayBuffer()), o = [];
  return n.headers.forEach((a, l) => o.push([l, a])), {
    ok: n.ok,
    status: n.status,
    statusText: n.statusText,
    url: n.url || e,
    headers: o,
    bytes: i
  };
}
function FA(e) {
  const { host: t } = e, r = e.extras || {};
  let n = e.iframe, i = e.token, o = new Set(e.permissions || []), a = !1;
  const l = () => {
    try {
      return n.contentWindow;
    } catch {
      return null;
    }
  }, c = (h) => {
    if (a) return;
    const g = l();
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
  }, d = (h) => {
    if (!o.has(h)) throw new le("HMNG_PERMISSION_DENIED", `Permission "${h}" is not granted to "${e.app.name}". Enable it in HummingOS application settings.`);
  }, f = async (h, g) => {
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
        const b = Math.max(160, Math.min(8192, Math.round(Number(g.width) || 0))), S = Math.max(160, Math.min(8192, Math.round(Number(g.height) || 0)));
        if (!Number.isFinite(b) || !Number.isFinite(S) || b <= 0 || S <= 0) throw new le("HMNG_BAD_REQUEST", "Window size must be a positive number.");
        return t.window.resize(b, S), !0;
      }
      case "notify":
        return d("notifications"), t.notify(String(g.title ?? "").slice(0, 120), g.body === void 0 || g.body === null ? void 0 : String(g.body).slice(0, 400)), !0;
      case "storage.get": {
        d("storage");
        const b = await t.storage.get(String(g.key ?? ""));
        return { value: b === void 0 ? null : b };
      }
      case "storage.set":
        return d("storage"), await t.storage.set(String(g.key ?? ""), g.value === void 0 ? null : g.value), !0;
      case "storage.delete":
        return d("storage"), await t.storage.delete(String(g.key ?? "")), !0;
      case "storage.keys":
        return d("storage"), { keys: await t.storage.keys() };
      case "storage.clear":
        return d("storage"), await t.storage.clear(), !0;
      case "fs.readFile": {
        d("storage");
        const b = await t.files.read(String(g.path ?? ""));
        if (b == null) return { data: null };
        const S = b instanceof Uint8Array ? b : new Uint8Array(b);
        return { data: Ea(S) };
      }
      case "fs.writeFile": {
        d("storage");
        const b = String(g.path ?? ""), S = g.data === void 0 || g.data === null ? "" : String(g.data), I = g.encoding === "base64" ? Es(S) : S;
        return await t.files.write(b, I), !0;
      }
      case "fs.list":
        return d("storage"), { entries: await t.files.list(g.prefix ? String(g.prefix) : void 0) };
      case "fs.remove":
        return d("storage"), await t.files.remove(String(g.path ?? "")), !0;
      case "downloads.save": {
        d("downloads");
        const b = g.data === void 0 || g.data === null ? "" : String(g.data), S = g.encoding === "base64" ? Es(b) : new TextEncoder().encode(b), I = new Blob([S], { type: String(g.mime || "application/octet-stream") });
        return t.download(String(g.name || "download").replace(/[\\/:*?"<>|]/g, "_"), I), !0;
      }
      case "clipboard.readText":
        return d("clipboard.read"), { text: await t.clipboard.readText() };
      case "clipboard.writeText":
        return d("clipboard.write"), await t.clipboard.writeText(String(g.text ?? "")), !0;
      case "apps.open":
        return d("apps"), t.openApp(String(g.appId ?? "")), !0;
      case "apps.send":
        return d("apps"), t.messages.send(String(g.targetAppId ?? ""), g.payload === void 0 ? null : g.payload), !0;
      case "account.get":
        return d("account"), { account: await t.account() };
      case "theme.get":
        return { theme: t.theme() };
      case "permissions.request": {
        const b = String(g.permission || "");
        return o.has(b) ? { granted: !0 } : {
          granted: !1,
          reason: "Permissions are granted by the user when the application is installed. Enable this permission in HummingOS application settings."
        };
      }
      case "wasm.features":
        return { features: r.wasmFeatures ? await r.wasmFeatures() : { core: typeof WebAssembly < "u" } };
      case "network.fetch": {
        d("network");
        let b;
        try {
          b = new URL(String(g.url ?? ""));
        } catch {
          throw new le("HMNG_BAD_REQUEST", "Network requests need an absolute http or https URL.");
        }
        if (b.protocol !== "http:" && b.protocol !== "https:") throw new le("HMNG_PERMISSION_DENIED", `The "${b.protocol}" URL scheme is not allowed for network requests.`);
        if (r.allowedHosts && r.allowedHosts.length && !RA(b.hostname, r.allowedHosts)) throw new le("HMNG_PERMISSION_DENIED", `"${b.hostname}" is not in the allowed host list of this application.`);
        const S = {};
        if (g.headers && typeof g.headers == "object") for (const [_, E] of Object.entries(g.headers)) S[_] = String(E);
        const I = {
          method: String(g.method || "GET").toUpperCase(),
          headers: S,
          body: g.body === null || g.body === void 0 ? null : String(g.body)
        }, k = r.fetch ? await r.fetch(b.href, I) : await LA(b.href, I), y = r.maxFetchBytes || DA;
        if (k.bytes.byteLength > y) throw new le("HMNG_BAD_REQUEST", "The network response is too large for a sandboxed application.");
        return {
          ok: k.ok,
          status: k.status,
          statusText: k.statusText,
          url: k.url,
          headers: k.headers,
          body: Ea(k.bytes)
        };
      }
      case "dialog.message": {
        const b = String(g.title ?? "").slice(0, 120), S = String(g.text ?? "").slice(0, 2e3);
        return r.dialogMessage ? await r.dialogMessage(b, S) : t.notify(b || e.app.name, S), { ok: !0 };
      }
      default:
        throw new le("HMNG_BAD_REQUEST", `Unknown HummingOS SDK method: "${h}".`);
    }
  }, v = (h) => {
    if (a) return;
    const g = l();
    if (!g || h.source !== g) return;
    const b = h.data;
    if (!b || typeof b != "object" || b.__hummingos !== !0 || b.token !== i) return;
    const S = b.id, I = String(b.method || ""), k = b.params && typeof b.params == "object" ? b.params : {};
    Promise.resolve().then(() => f(I, k)).then((y) => c({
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
        message: Ap(y),
        code: Nb(y) ? y.code : "HMNG_ERROR"
      }
    }));
  };
  window.addEventListener("message", v);
  const p = [];
  try {
    if (typeof t.onThemeChange == "function") {
      const h = t.onThemeChange((g) => u("theme", { theme: g }));
      typeof h == "function" && p.push(h);
    }
  } catch {
  }
  try {
    if (t.messages && typeof t.messages.subscribe == "function") {
      const h = t.messages.subscribe((g, b) => u("app-message", {
        from: g,
        payload: b
      }));
      typeof h == "function" && p.push(h);
    }
  } catch {
  }
  return {
    attach(h, g) {
      n = h, i = g;
    },
    setPermissions(h) {
      o = new Set(h || []), u("permissions", { permissions: Array.from(o) });
    },
    sendEvent: u,
    dispose() {
      if (!a) {
        a = !0, window.removeEventListener("message", v);
        for (const h of p.splice(0)) try {
          h();
        } catch {
        }
      }
    }
  };
}
function HA(e) {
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
  return jA.replace("__HUMMINGOS_CONFIG__", r);
}
var jA = `(function () {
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
})();`, $A = /(\b(?:import|export)\s+(?:[^'";]*?\s+from\s+)?)(['"])([^'"\n]+)\2/g, BA = /(\bimport\s*\(\s*)(['"])([^'"\n]+)\2/g, WA = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
function Ec(e, t, r) {
  const n = (o) => {
    if (!o) return o;
    if (o.startsWith("hmng:/")) return "hmng:/" + (o.slice(6).startsWith("app/") ? o.slice(6) : "app/" + o.slice(6).replace(/^\/+/, ""));
    if (!o.startsWith("./") && !o.startsWith("../") && !o.startsWith("/")) return o;
    const a = o.split("#")[0].split("?")[0], l = yh(t, a), c = [
      l,
      l + ".js",
      l + ".mjs",
      l + "/index.js"
    ];
    for (const u of c) if (u && r[u]) return "hmng:/" + u;
    return o;
  };
  let i = e.replace($A, (o, a, l, c) => {
    const u = n(c);
    return u === c ? o : `${a}${l}${u}${l}`;
  });
  return i = i.replace(BA, (o, a, l, c) => {
    const u = n(c);
    return u === c ? o : `${a}${l}${u}${l}`;
  }), i;
}
function wa(e, t) {
  return `data:${rl(e)};base64,${Ea(t[e])}`;
}
function no(e, t, r) {
  if (!e) return null;
  const n = e.trim();
  if (!n || /^(data:|blob:|https?:|mailto:|javascript:|about:|#|\/\/)/i.test(n)) return null;
  if (n.startsWith("hmng:/")) {
    const a = n.slice(6).replace(/^\/+/, ""), l = a.startsWith("app/") ? a : "app/" + a;
    return r[l] ? l : null;
  }
  const i = n.split("#")[0].split("?")[0];
  if (!i) return null;
  let o;
  return i.startsWith("app/") ? o = i : i.startsWith("/") ? o = "app/" + i.replace(/^\/+/, "") : o = yh(t, i), o && r[o] ? o : null;
}
function Oc(e, t, r) {
  return e.replace(WA, (n, i, o) => {
    const a = no(o, t, r);
    return a ? `url("${wa(a, r)}")` : n;
  });
}
function UA(e, t, r) {
  return e.split(",").map((n) => {
    const i = n.trim();
    if (!i) return i;
    const o = i.split(/\s+/), a = no(o[0], t, r);
    return a && (o[0] = wa(a, r)), o.join(" ");
  }).join(", ");
}
function qA(e, t) {
  const r = t.includes("network"), n = e.network?.allowedHosts || [], i = r ? ["https:"] : [], o = [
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
  ], d = ["blob:", "data:"];
  let f;
  if (r && n.length) {
    f = ["blob:", "data:"];
    for (const p of n) f.push(`https://${p}`, `http://${p}`);
  } else r ? f = [
    "blob:",
    "data:",
    "https:",
    "http:"
  ] : f = ["blob:", "data:"];
  const v = [
    "blob:",
    "data:",
    ...r ? ["https:"] : []
  ];
  return [
    "default-src 'none'",
    `script-src ${o.join(" ")}`,
    `style-src ${a.join(" ")}`,
    `img-src ${l.join(" ")}`,
    `media-src ${c.join(" ")}`,
    `font-src ${u.join(" ")}`,
    `connect-src ${f.join(" ")}`,
    `worker-src ${d.join(" ")}`,
    `child-src ${d.join(" ")}`,
    `frame-src ${v.join(" ")}`,
    "object-src 'none'"
  ].join("; ");
}
var ZA = `(function () {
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
function dm() {
  const e = globalThis.crypto;
  if (e?.getRandomValues) {
    const t = /* @__PURE__ */ new Uint8Array(16);
    return e.getRandomValues(t), Array.from(t, (r) => r.toString(16).padStart(2, "0")).join("");
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function GA(e, t, r) {
  const n = Qd(e.name), i = "hmng:/" + r;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${n}</title><style>html,body{margin:0;height:100%;font-family:system-ui,sans-serif}#hmng-root{height:100%}</style></head>
<body data-hmng-entry="${t}"><div id="hmng-root"></div>
<script type="module">import '${Qd(i)}';<\/script>
</body>
</html>`;
}
function VA(e, t) {
  const r = e.head, n = r.querySelector("meta[charset]");
  let i = n || null;
  const o = n ? n.nextSibling : r.firstChild;
  for (const a of t)
    i ? r.insertBefore(a, i.nextSibling) : r.insertBefore(a, o), i = a;
}
function KA(e, t, r, n) {
  const i = new DOMParser();
  let o;
  try {
    o = i.parseFromString(e || "<!doctype html><html><head></head><body></body></html>", "text/html");
  } catch {
    o = i.parseFromString("<!doctype html><html><head></head><body></body></html>", "text/html");
  }
  if (o.head || o.documentElement, !o.head) {
    const p = o.createElement("head");
    o.documentElement.insertBefore(p, o.documentElement.firstChild);
  }
  const a = o.head;
  if (a.querySelectorAll("meta[http-equiv]").forEach((p) => {
    String(p.getAttribute("http-equiv")).toLowerCase() === "content-security-policy" && p.remove();
  }), o.querySelectorAll("base").forEach((p) => p.remove()), !a.querySelector("meta[charset]")) {
    const p = o.createElement("meta");
    p.setAttribute("charset", "utf-8"), a.insertBefore(p, a.firstChild);
  }
  if (!o.querySelector("title")) {
    const p = o.createElement("title");
    p.textContent = n.manifest.name || n.manifest.id, a.appendChild(p);
  }
  const l = t;
  for (const p of Array.from(o.querySelectorAll("link[href]"))) {
    if (!String(p.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const h = p.getAttribute("href") || "", g = no(h, l, r);
    if (!g) {
      /^(https?:)?\/\//i.test(h) && p.remove();
      continue;
    }
    const b = o.createElement("style"), S = p.getAttribute("media");
    S && b.setAttribute("media", S), b.setAttribute("data-hmng-href", h), b.textContent = Oc(an(r[g]), g, r), p.replaceWith(b);
  }
  for (const p of Array.from(o.querySelectorAll("style"))) p.textContent = Oc(p.textContent || "", l, r);
  for (const p of Array.from(o.querySelectorAll("script"))) {
    const h = p.getAttribute("src");
    if (h) {
      const S = no(h, l, r);
      if (!S) {
        /^(https?:)?\/\//i.test(h) && p.remove();
        continue;
      }
      const I = String(p.getAttribute("type") || "").toLowerCase(), k = o.createElement("script");
      I === "module" && k.setAttribute("type", "module");
      const y = an(r[S]);
      k.textContent = I === "module" || /^(text|application)\/(javascript|ecmascript)/.test(I) || !I ? Ec(y, S, r) : y, p.replaceWith(k);
      continue;
    }
    const g = String(p.getAttribute("type") || "").toLowerCase(), b = p.textContent || "";
    (g === "module" || /\bimport\s*[({'"]/.test(b)) && (p.textContent = Ec(b, l, r));
  }
  for (const [p, h] of [
    ["img", "src"],
    ["source", "src"],
    ["audio", "src"],
    ["video", "src"],
    ["video", "poster"],
    ["track", "src"],
    ["input", "src"],
    ["embed", "src"],
    ["object", "data"]
  ]) for (const g of Array.from(o.querySelectorAll(`${p}[${h}]`))) {
    const b = no(g.getAttribute(h) || "", l, r);
    b && g.setAttribute(h, wa(b, r));
  }
  for (const p of Array.from(o.querySelectorAll("link[href]"))) {
    if (String(p.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const h = no(p.getAttribute("href") || "", l, r);
    h && p.setAttribute("href", wa(h, r));
  }
  for (const p of Array.from(o.querySelectorAll("img[srcset], source[srcset]"))) {
    const h = p.getAttribute("srcset") || "";
    p.setAttribute("srcset", UA(h, l, r));
  }
  for (const p of Array.from(o.querySelectorAll("use, image"))) for (const h of ["href", "xlink:href"]) {
    const g = p.getAttribute(h);
    if (!g) continue;
    const b = g.indexOf("#"), S = b >= 0 ? g.slice(0, b) : g, I = b >= 0 ? g.slice(b) : "", k = no(S, l, r);
    k && p.setAttribute(h, wa(k, r) + I);
  }
  const c = o.createElement("meta");
  c.setAttribute("http-equiv", "Content-Security-Policy"), c.setAttribute("content", n.csp);
  const u = o.createElement("script");
  u.setAttribute("type", "application/json"), u.setAttribute("id", "hmng-vfs"), u.textContent = n.payloadJson;
  const d = o.createElement("style");
  d.setAttribute("data-hmng", "theme"), d.textContent = n.themeCss;
  const f = o.createElement("script");
  f.setAttribute("data-hmng", "bootstrap"), f.textContent = ZA;
  const v = o.createElement("script");
  return v.setAttribute("data-hmng", "sdk"), v.textContent = n.sdkSource, VA(o, [
    c,
    u,
    d,
    f,
    v
  ]), `<!doctype html>
` + o.documentElement.outerHTML;
}
function JA(e, t, r, n) {
  const i = {
    token: t,
    theme: n,
    files: {},
    imports: r
  };
  for (const o of Object.keys(e).filter((a) => a.startsWith("app/")).sort()) {
    const a = e[o], l = rl(o), c = o.toLowerCase();
    c.endsWith(".css") ? i.files[o] = {
      encoding: "text",
      data: Oc(an(a), o, e),
      mime: l
    } : /\.m?js$/i.test(c) ? i.files[o] = {
      encoding: "text",
      data: Ec(an(a), o, e),
      mime: "text/javascript"
    } : b1(o) && l !== "application/wasm" ? i.files[o] = {
      encoding: "text",
      data: an(a),
      mime: l
    } : i.files[o] = {
      encoding: "base64",
      data: Ea(a),
      mime: l
    };
  }
  return i;
}
async function YA(e, t) {
  const r = {};
  for (const [n, i] of Object.entries(e.imports || {})) {
    let o = null;
    if (typeof t == "function" ? o = await t(i) : t && (o = t[i] ?? null), !o) throw new le("HMNG_UNSUPPORTED_RUNTIME", `This application needs the shared runtime module "${i}" for "${n}", but it is not available.`);
    r[n] = o;
  }
  return r;
}
function Mu(e, t) {
  if (!t) return e.slice();
  const r = new Set(e);
  return Array.from(new Set(t.filter((n) => r.has(n))));
}
function fm(e, t, r, n, i, o) {
  const { manifest: a, files: l, entry: c, features: u } = e, d = uo(vf(t.host)), f = JA(l, n, i, d), v = JSON.stringify(f).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  let p;
  c.kind === "html" ? p = an(l[c.path] || /* @__PURE__ */ new Uint8Array()) : p = GA(a, c.kind, c.path);
  const h = HA({
    token: n,
    app: {
      id: a.id,
      name: a.name,
      version: a.version
    },
    permissions: o,
    theme: d,
    wasmFeatures: { ...u }
  }), g = KA(p, c.path, l, {
    manifest: a,
    csp: qA(a, o),
    payloadJson: v,
    sdkSource: h,
    themeCss: um
  }), b = document.createElement("iframe");
  b.className = "hmng-app-frame", b.title = t.title || a.name || a.id, b.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups allow-downloads"), b.setAttribute("allow", "fullscreen; autoplay; clipboard-read; clipboard-write"), b.dataset.hmngApp = a.id, b.style.cssText = `display:block;width:100%;height:100%;border:0;background:${Rs(d)};color-scheme:${d}`, t.container.appendChild(b);
  const S = {
    ...t.host,
    app: {
      id: a.id,
      name: a.name,
      version: a.version
    },
    permissions: o,
    theme: () => uo(vf(t.host)),
    onThemeChange: (E) => {
      if (typeof t.host.onThemeChange != "function") return () => {
      };
      const T = t.host.onThemeChange((N) => {
        const D = uo(N);
        try {
          b.style.background = Rs(D), b.style.colorScheme = D;
        } catch {
        }
        E(D);
      });
      return typeof T == "function" ? T : () => {
      };
    }
  };
  let I;
  try {
    I = FA({
      iframe: b,
      token: n,
      app: S.app,
      host: S,
      permissions: o,
      extras: {
        wasmFeatures: () => ({ ...u }),
        fetch: t.fetch,
        dialogMessage: t.dialogMessage,
        allowedHosts: a.network?.allowedHosts,
        maxFetchBytes: t.maxFetchBytes
      }
    });
  } catch (E) {
    throw b.remove(), E;
  }
  const k = (E) => {
    try {
      if (E.source !== b.contentWindow) return;
    } catch {
      return;
    }
    const T = E.data;
    if (!(!T || T.__hummingosRuntime !== !0 || T.token !== n)) {
      if (T.type === "error") {
        const N = String(T.message || "Application error");
        console.error(`[HMNG] ${a.name}: ${N}`), t.onError?.(N);
      }
      if (T.type === "homekey") {
        const N = String(T.phase || "");
        try {
          window.dispatchEvent(new CustomEvent("hummingos-home-key", { detail: {
            phase: N,
            repeat: T.repeat === !0
          } }));
        } catch {
        }
      }
    }
  };
  window.addEventListener("message", k);
  let y = !1;
  const _ = {
    iframe: b,
    manifest: a,
    features: u,
    launchTimeMs: Math.round((typeof performance < "u" ? performance.now() : Date.now()) - r),
    signed: e.signed,
    signatureValid: e.signatureValid,
    publisher: e.publisher,
    keyId: e.keyId,
    warnings: e.warnings.slice(),
    contentHash: e.contentHash,
    sendEvent(E, T) {
      I.sendEvent(E, T);
    },
    setPermissions(E) {
      const T = Mu(a.permissions, E);
      S.permissions = T, I.setPermissions(T);
    },
    dispose() {
      if (!y) {
        y = !0, window.removeEventListener("message", k), I.dispose();
        try {
          b.src = "about:blank";
        } catch {
        }
        b.remove(), t.onDispose?.();
      }
    }
  };
  try {
    b.srcdoc = g;
  } catch (E) {
    throw _.dispose(), new le("HMNG_LAUNCH", `The application page could not be created: ${Ap(E)}`);
  }
  return _;
}
function vf(e) {
  try {
    return e.theme ? e.theme() : "light";
  } catch {
    return "light";
  }
}
async function pm(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || !(e.packageBytes instanceof Uint8Array)) throw new le("HMNG_BAD_REQUEST", "launchHmngApp needs package bytes.");
  if (!e.container) throw new le("HMNG_BAD_REQUEST", "launchHmngApp needs a container element.");
  const r = await lo(e.packageBytes), n = cm(), i = PA(r.manifest, n, r.moduleIndex);
  if (!i.ok) throw new le("HMNG_CAPABILITY", i.messages.join(" ") || "This application cannot run in this browser.");
  const o = TA(r.manifest.entry, n), a = await YA(r.manifest, e.sharedModules), l = {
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
  }, c = Mu(r.manifest.permissions, e.permissions);
  return fm(l, e, t, dm(), a, c);
}
async function XA(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || typeof e.html != "string") throw new le("HMNG_BAD_REQUEST", "launchHtmlApp needs HTML content.");
  if (!e.container) throw new le("HMNG_BAD_REQUEST", "launchHtmlApp needs a container element.");
  const r = mf(e.htmlBasePath || "app/index.html");
  if (!r.startsWith("app/")) throw new le("HMNG_UNSAFE_PATH", `HTML entry must be under app/: "${r}".`);
  const n = {};
  for (const [c, u] of Object.entries(e.files || {})) {
    const d = mf(c);
    d.startsWith("app/") && (n[d] = typeof u == "string" ? Jd(u) : new Uint8Array(u));
  }
  n[r] = Jd(e.html);
  const i = cm(), o = {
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
  }, l = Mu(o.permissions, e.permissions);
  return fm(a, e, t, dm(), {}, l);
}
async function QA(e, t) {
  return import(
    /* @vite-ignore */
    new URL(`./assets/platform/${e}.js?v=${encodeURIComponent(t)}`, document.baseURI).href
  );
}
var eI = /* @__PURE__ */ j('<div class="hmng-overlay" role="status">Loading App Studio…</div>'), tI = /* @__PURE__ */ j('<div class="hmng-error" role="alert"><b>App Studio could not start</b> <p> </p> <button type="button">Close window</button></div>'), rI = /* @__PURE__ */ j('<div class="studio-host-wrap"><div class="studio-host"></div> <!> <!></div>');
function nI(e, t) {
  It(t, !0);
  let r, n = /* @__PURE__ */ B(!0), i = /* @__PURE__ */ B(""), o = null, a = !1;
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
  function d(_) {
    return /\.(png|jpe?g|webp|gif|ico|svg)$/i.test(_) ? "image" : /\.(wasm|woff2?|ttf|mp3|mp4|wav|ogg)$/i.test(_) ? "binary" : "text";
  }
  function f(_) {
    return new TextDecoder().decode(_);
  }
  function v(_, E) {
    const T = /* @__PURE__ */ new Map(), N = /* @__PURE__ */ new Map();
    return {
      app: {
        id: _,
        name: E,
        version: "preview"
      },
      permissions: [],
      storage: {
        get: (D) => T.has(D) ? T.get(D) : null,
        set: (D, W) => {
          T.set(D, W);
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
        read: (D) => N.get(D) || null,
        write: (D, W) => {
          N.set(D, typeof W == "string" ? new TextEncoder().encode(W) : W);
        },
        list: (D) => Array.from(N.keys()).filter((W) => !D || W.startsWith(D)),
        remove: (D) => {
          N.delete(D);
        }
      },
      notify: (D, W) => t.controller.notify(D, W),
      download: (D, W) => t.controller.downloadBlob(D, W),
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
  function p(_) {
    let E = null, T = null, N = null, D = !1;
    const W = () => {
      if (E && (E.remove(), E = null), N) {
        try {
          N();
        } catch {
        }
        N = null;
      }
      if (T) {
        try {
          T.dispose();
        } catch {
        }
        T = null;
      }
      _.replaceChildren();
    }, Z = {
      showHtml(ie) {
        if (D) return;
        W();
        const U = uo(t.controller.prefs.theme);
        E = document.createElement("iframe"), E.className = "aw-preview-frame", E.title = "App preview", E.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups"), E.style.cssText = `display:block;width:100%;height:100%;border:0;background:${Rs(U)};color-scheme:${U}`;
        const ke = (de) => {
          const Pe = uo(de);
          if (E) {
            E.style.background = Rs(Pe), E.style.colorScheme = Pe;
            try {
              E.contentWindow?.postMessage({
                __hummingosTheme: !0,
                theme: Pe
              }, "*");
            } catch {
            }
          }
        };
        E.srcdoc = CA(ie, U), E.addEventListener("load", () => ke(t.controller.prefs.theme)), N = t.controller.onThemeChange(ke), _.append(E);
      },
      async showHmng(ie) {
        if (!D) {
          W();
          try {
            const U = await lo(ie);
            if (D) return;
            const ke = v(U.manifest.id, U.manifest.name);
            ke.permissions = U.manifest.permissions.slice(), T = await pm({
              packageBytes: ie,
              container: _,
              appId: U.manifest.id,
              title: U.manifest.name,
              permissions: U.manifest.permissions.slice(),
              host: ke,
              sharedModules: t.controller.resolveSharedModule,
              dialogMessage: (de, Pe) => t.controller.notify(de, Pe),
              onError: (de) => console.error("[HummingOS App Studio preview] " + de)
            }), D && (T.dispose(), T = null);
          } catch (U) {
            throw U instanceof Error ? U : new Error(String(U));
          }
        }
      },
      dispose() {
        D = !0, W(), l.delete(ue);
      }
    }, ue = () => Z.dispose();
    return l.add(ue), Z;
  }
  const h = {
    listApps: () => t.controller.apps.map(u),
    async readAppFiles(_) {
      const E = t.controller.appFor(_);
      if (!E) return null;
      const T = u(E);
      try {
        if (E.runtime === "html") {
          const D = [];
          for (const [W, Z] of Object.entries(E.files || {})) typeof Z == "string" && D.push({
            name: W,
            kind: d(W),
            content: Z
          });
          return !D.length && typeof E.html == "string" && D.push({
            name: "index.html",
            kind: "text",
            content: E.html
          }), {
            info: T,
            files: D
          };
        }
        if (E.runtime === "hmng" && t.controller.storage?.appReadPackage) {
          const D = await t.controller.storage.appReadPackage(E.id);
          if (D) {
            const W = await lo(new Uint8Array(await D.arrayBuffer())), Z = [];
            for (const [ue, ie] of Object.entries(W.files)) {
              const U = ue.replace(/^app\//, ""), ke = d(U);
              Z.push(ke === "text" ? {
                name: U,
                kind: ke,
                content: f(ie)
              } : {
                name: U,
                kind: ke
              });
            }
            return {
              info: T,
              files: Z
            };
          }
        }
        const N = c[E.id];
        if (N) {
          const D = await fetch(`./assets/apps/${N}/index.html?v=${encodeURIComponent(t.controller.version)}`, { cache: "no-cache" });
          if (!D.ok) return {
            info: T,
            files: []
          };
          const W = [{
            name: "index.html",
            kind: "text",
            content: await D.text()
          }], Z = E.icon || E.iconFallback || "";
          if (Z && !/^data:/i.test(Z)) {
            const ue = Z.split("/").slice(-2).join("/");
            W.push({
              name: ue,
              kind: "image",
              url: Z
            });
          }
          return {
            info: T,
            files: W
          };
        }
        return {
          info: T,
          files: []
        };
      } catch (N) {
        return console.warn("[HummingOS App Studio] Could not read app files", _, N), {
          info: T,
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
      const T = t.controller.windows.find((N) => N.appId === _ && N.id !== t.win.id);
      T && t.controller.closeWindow(T.id), await t.controller.installer.uninstall(_), await t.controller.refreshApps();
    },
    openApp(_) {
      t.controller.openApp(_);
    },
    async installHmng(_, E) {
      return t.controller.promptInstallHmng(_, E);
    },
    exportFile(_, E, T) {
      t.controller.downloadBytes(_, E, T);
    },
    createPreview: p,
    showToast(_) {
      t.controller.showToast(_);
    }
  };
  kr(async () => {
    try {
      const _ = await QA("studio", t.controller.version);
      if (a) return;
      if (typeof _.mountAppStudio != "function") throw new Error("The App Studio module did not load correctly.");
      o = _.mountAppStudio(r, h), w(n, !1);
    } catch (_) {
      if (a) return;
      w(n, !1), w(i, _ instanceof Error ? _.message : String(_), !0), console.error("[HummingOS] App Studio could not load", _);
    }
  }), Ni(() => {
    a = !0;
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
  var g = rI(), b = A(g);
  dt(b, (_) => r = _, () => r);
  var S = m(b, 2), I = (_) => {
    var E = eI();
    C(_, E);
  };
  oe(S, (_) => {
    s(n) && !s(i) && _(I);
  });
  var k = m(S, 2), y = (_) => {
    var E = tI(), T = m(A(E), 2), N = R(T, !0), D = m(T, 2);
    x(E), q(() => F(N, s(i))), M("click", D, () => t.controller.closeWindow(t.win.id)), C(_, E);
  };
  oe(k, (_) => {
    s(i) && _(y);
  }), x(g), C(e, g), Tt();
}
Qt(["click"]);
var iI = /* @__PURE__ */ j('<div class="hmng-overlay" role="status"> </div>'), oI = /* @__PURE__ */ j('<div class="hmng-error" role="alert"><b> </b> <p> </p> <button type="button">Close window</button></div>'), aI = /* @__PURE__ */ j('<div class="hmng-app-wrap"><div class="hmng-host"></div> <!> <!></div>');
function sI(e, t) {
  It(t, !0);
  let r, n = /* @__PURE__ */ B(""), i = /* @__PURE__ */ B(!0), o = null, a = !1;
  const l = /* @__PURE__ */ he(() => t.app.grantedPermissions || []);
  nr(() => {
    const h = s(l);
    try {
      o?.setPermissions(h.slice());
    } catch {
    }
  }), kr(async () => {
    try {
      const h = t.controller.createHostBridge(t.app, s(l).slice(), t.win.id), g = (b) => {
        console.error("[HummingOS] " + t.app.name + " reported an error: " + b);
      };
      if (t.app.runtime === "hmng") {
        if (!t.controller.storage?.appReadPackage) throw new Error("Application storage is not available.");
        const b = await t.controller.storage.appReadPackage(t.app.id);
        if (!b) throw new Error("The application package is missing. Install the application again.");
        const S = new Uint8Array(await b.arrayBuffer());
        if (a) return;
        o = await pm({
          packageBytes: S,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          permissions: s(l).slice(),
          host: h,
          sharedModules: t.controller.resolveSharedModule,
          dialogMessage: (I, k) => t.controller.notify(I, k),
          onError: g
        });
      } else {
        const b = t.app.files && typeof t.app.files == "object" ? t.app.files : {}, S = String(t.app.entry || "app/index.html").replace(/^app\//, "") || "index.html", I = typeof b[S] == "string" ? b[S] : typeof t.app.html == "string" && t.app.html ? t.app.html : typeof b["index.html"] == "string" ? b["index.html"] : "";
        if (!I.trim()) throw new Error("This HTML application has no entry page.");
        const k = {};
        for (const [y, _] of Object.entries(b))
          typeof _ == "string" && (k["app/" + y.replace(/^\.?\//, "")] = _);
        if (k["app/" + S] = I, a) return;
        o = await XA({
          html: I,
          files: k,
          htmlBasePath: "app/" + S,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          window: t.app.window,
          host: h,
          dialogMessage: (y, _) => t.controller.notify(y, _),
          onError: g
        });
      }
      a ? (o?.dispose(), o = null) : w(i, !1);
    } catch (h) {
      if (a) return;
      w(i, !1), w(n, h instanceof Error ? h.message : String(h), !0), console.error("[HummingOS] " + t.app.name + " could not start", h);
    }
  }), Ni(() => {
    a = !0;
    try {
      o?.dispose();
    } catch {
    }
    o = null;
  });
  var c = aI(), u = A(c);
  dt(u, (h) => r = h, () => r);
  var d = m(u, 2), f = (h) => {
    var g = iI(), b = R(g);
    q(() => F(b, `Starting ${t.app.name ?? ""}…`)), C(h, g);
  };
  oe(d, (h) => {
    s(i) && !s(n) && h(f);
  });
  var v = m(d, 2), p = (h) => {
    var g = oI(), b = A(g), S = R(b), I = m(b, 2), k = R(I, !0), y = m(I, 2);
    x(g), q(() => {
      F(S, `${t.app.name ?? ""} could not start`), F(k, s(n));
    }), M("click", y, () => t.controller.closeWindow(t.win.id)), C(h, g);
  };
  oe(v, (h) => {
    s(n) && h(p);
  }), x(c), q(() => K(u, "data-hmng-host", t.app.id)), C(e, c), Tt();
}
Qt(["click"]);
var lI = /* @__PURE__ */ j('<div class="os-app-missing">This application is not available.</div>');
function cI(e, t) {
  It(t, !0);
  let r = Qn(t, "controller", 7), n = /* @__PURE__ */ B(0);
  nr(() => {
    r().files.length, w(n, s(n) + 1);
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
  ]), o = (v) => new Proxy(v, { get(p, h) {
    const g = p[h];
    return typeof g != "function" ? g : i.has(String(h)) ? async (...b) => {
      const S = await g.apply(p, b);
      return r().systemFilesChanged(), S;
    } : g.bind(p);
  } }), a = {
    storage: null,
    getFiles: () => r().files.map((v) => ({
      id: v.id,
      name: v.name,
      mime: v.mime,
      size: v.size,
      updated: v.updated,
      content: v.content
    })),
    setFiles: (v) => {
      r().files = v.map((p) => ({ ...p })), r().systemFilesChanged();
    },
    get apps() {
      return r().apps.map((v) => ({
        id: v.id,
        name: v.name
      }));
    },
    bootLog: r().bootLog,
    mode: r().mode,
    openApp: (v) => r().openApp(v),
    minimizeSelf: () => r().minimizeWindow(t.win.id),
    showToast: (v) => r().showToast(v),
    getTheme: () => r().prefs.theme,
    read: (v, p) => r().readLocal(v, p),
    write: (v, p) => r().writeLocal(v, p),
    download: (v, p) => r().downloadBlob(v, new Blob([p], { type: "text/plain;charset=utf-8" }))
  };
  nr(() => {
    const v = r().storage;
    v && typeof v.readFile == "function" && (a.storage = o(v));
  });
  var l = Gr(), c = At(l), u = (v) => {
    var p = Gr(), h = At(p), g = (T) => {
      iS(T, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, b = (T) => {
      RS(T, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, S = (T) => {
      WS(T, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, I = (T) => {
      ZS(T, {});
    }, k = (T) => {
      var N = Gr(), D = At(N);
      yp(D, () => t.win.id, (W) => {
        a2(W, { get api() {
          return a;
        } });
      }), C(T, N);
    }, y = (T) => {
      T2(T, { get controller() {
        return r();
      } });
    }, _ = (T) => {
      wA(T, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, E = (T) => {
      nI(T, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    };
    oe(h, (T) => {
      t.app.component === "browser" ? T(g) : t.app.component === "files" ? T(b, 1) : t.app.component === "editor" ? T(S, 2) : t.app.component === "calculator" ? T(I, 3) : t.app.component === "console" ? T(k, 4) : t.app.component === "settings" ? T(y, 5) : t.app.component === "games" ? T(_, 6) : t.app.component === "studio" && T(E, 7);
    }), C(v, p);
  }, d = (v) => {
    sI(v, {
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
  }, f = (v) => {
    var p = lI();
    C(v, p);
  };
  oe(c, (v) => {
    t.app?.runtime === "builtin" ? v(u) : t.app ? v(d, 1) : v(f, -1);
  }), C(e, l), Tt();
}
var uI = /* @__PURE__ */ j('<span class="os-window-app-icon"><!></span>'), dI = /* @__PURE__ */ j('<section role="dialog"><header class="os-window-titlebar"><div class="os-window-caption"><!> <strong> </strong></div> <div class="os-window-controls"><button type="button" data-window-action="minimize" title="Minimize" aria-label="Minimize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5h8" stroke="currentColor" stroke-width="1.4"></path></svg></button> <button type="button" data-window-action="maximize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.4"></rect></svg></button> <button type="button" data-window-action="close" class="close" title="Close" aria-label="Close"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.4"></path></svg></button></div></header> <div class="os-window-body"><!></div></section>');
function fI(e, t) {
  It(t, !0);
  const r = /* @__PURE__ */ he(() => t.controller.appFor(t.win.appId));
  let n, i = /* @__PURE__ */ B(!1), o = null, a = {
    width: t.win.width,
    height: t.win.height
  };
  function l(T) {
    if (T.button !== 0 || t.win.maximized) return;
    const N = T.target;
    if (N.closest("button") || N.closest(".humming-browser-tab") || N.closest(".humming-browser-tabbar")) return;
    t.controller.focusWindow(t.win.id);
    const D = T.currentTarget, W = {
      x: T.clientX,
      y: T.clientY,
      left: t.win.left,
      top: t.win.top
    };
    w(i, !0);
    try {
      D.setPointerCapture(T.pointerId);
    } catch {
    }
    const Z = (ie) => {
      if (ie.pointerId !== T.pointerId) return;
      const U = t.controller.uiScale || 1;
      t.controller.moveWindow(t.win.id, W.left + (ie.clientX - W.x) / U, W.top + (ie.clientY - W.y) / U);
    }, ue = (ie) => {
      ie.pointerId === T.pointerId && (w(i, !1), D.removeEventListener("pointermove", Z), D.removeEventListener("pointerup", ue), D.removeEventListener("pointercancel", ue));
    };
    D.addEventListener("pointermove", Z), D.addEventListener("pointerup", ue), D.addEventListener("pointercancel", ue);
  }
  function c() {
    typeof ResizeObserver > "u" || !n || (o = new ResizeObserver(() => {
      if (!n || t.win.maximized) return;
      const T = n.getBoundingClientRect(), N = t.controller.uiScale || 1, D = Math.round(T.width / N), W = Math.round(T.height / N);
      Math.abs(D - t.win.width) < 2 && Math.abs(W - t.win.height) < 2 || D === a.width && W === a.height || (a = {
        width: D,
        height: W
      }, t.controller.resizeWindow(t.win.id, D, W));
    }), o.observe(n));
  }
  nr(() => {
    n && !o && c();
  }), Ni(() => {
    o?.disconnect(), o = null;
  });
  var u = dI();
  let d;
  var f = A(u), v = A(f), p = A(v), h = (T) => {
    var N = uI(), D = A(N);
    Pn(D, {
      get app() {
        return s(r);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), x(N), q(() => K(N, "data-app-icon", t.win.appId)), C(T, N);
  };
  oe(p, (T) => {
    s(r) && T(h);
  });
  var g = m(p, 2), b = R(g, !0);
  x(v);
  var S = m(v, 2), I = A(S), k = m(I, 2), y = m(k, 2);
  x(S), x(f);
  var _ = m(f, 2), E = A(_);
  cI(E, {
    get controller() {
      return t.controller;
    },
    get win() {
      return t.win;
    },
    get app() {
      return s(r);
    }
  }), x(_), x(u), dt(u, (T) => n = T, () => n), q((T) => {
    d = Ge(u, 1, "os-window", null, d, {
      maximized: t.win.maximized,
      minimized: t.win.minimized,
      dragging: s(i)
    }), K(u, "data-app", t.win.appId), K(u, "data-window", t.win.id), K(u, "aria-label", t.win.title), ln(u, T), F(b, t.win.title), K(k, "title", t.win.maximized ? "Restore" : "Maximize"), K(k, "aria-label", t.win.maximized ? "Restore" : "Maximize"), K(_, "id", `body-${t.win.id}`);
  }, [() => `left:${t.win.left}px;top:${t.win.top}px;width:${t.win.width}px;height:${t.win.height}px;z-index:${t.win.z};min-width:${Math.min(t.win.width, Math.max(290, s(r)?.window.minWidth || 0))}px;min-height:${Math.min(t.win.height, Math.max(210, s(r)?.window.minHeight || 0))}px`]), M("pointerdown", u, () => t.controller.focusWindow(t.win.id)), M("pointerdown", f, l), M("dblclick", f, (T) => {
    T.target.closest("button,.humming-browser-tab,.humming-browser-tabbar") || t.controller.toggleMaximize(t.win.id);
  }), M("click", I, (T) => {
    T.stopPropagation(), t.controller.minimizeWindow(t.win.id);
  }), M("click", k, (T) => {
    T.stopPropagation(), t.controller.toggleMaximize(t.win.id);
  }), M("click", y, (T) => {
    T.stopPropagation(), t.controller.closeWindow(t.win.id);
  }), C(e, u), Tt();
}
Qt([
  "pointerdown",
  "dblclick",
  "click"
]);
var Pc = 0;
function hm() {
  return performance.now() - Pc >= 400 ? !1 : (Pc = 0, !0);
}
function gf(e, t, r) {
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
function mm(e, t, r) {
  const n = document.querySelector("#os-workspace")?.getBoundingClientRect(), i = e.uiScale || 1, o = n ? n.left : 0, a = n ? n.top : 0;
  return co((t - o) / i - 70 / 2, (r - a) / i - 76 / 2, 70, 76);
}
function vm(e, t, r, n) {
  if (e.button !== 0) return;
  const i = e.clientX, o = e.clientY, a = e.pointerId;
  let l = null, c = !1;
  function u(g) {
    document.querySelector(".os-root")?.classList.toggle("os-app-dragging", g);
  }
  function d(g) {
    document.querySelector(".os-taskbar")?.classList.toggle("os-app-drop-target", g && n.source === "launcher");
  }
  function f(g) {
    if (g.pointerId !== a || !c && Math.hypot(g.clientX - i, g.clientY - o) < 6) return;
    if (!c) {
      c = !0, u(!0);
      const S = Ps(t, r.prefs.hummingbirdIcons) || Nh(t);
      l = document.createElement("div"), l.className = "os-app-drag-ghost" + (r.prefs.taskbarDragTransparent ? " is-transparent" : "");
      const I = document.createElement("img");
      I.src = S, I.alt = "", I.draggable = !1, l.append(I), document.body.append(l);
    }
    g.preventDefault(), l && (l.style.left = g.clientX + "px", l.style.top = g.clientY + "px");
    const b = gf(g.clientX, g.clientY, n.source);
    d(b === "taskbar"), n.onMove?.(b, g.clientX, g.clientY);
  }
  function v(g, b) {
    g.pointerId === a && (window.removeEventListener("pointermove", f, !0), window.removeEventListener("pointerup", p, !0), window.removeEventListener("pointercancel", h, !0), u(!1), c && (Pc = performance.now(), d(!1), l?.remove(), l = null, b || n.onDrop?.(gf(g.clientX, g.clientY, n.source), g.clientX, g.clientY)));
  }
  function p(g) {
    v(g, !1);
  }
  function h(g) {
    v(g, !0);
  }
  window.addEventListener("pointermove", f, !0), window.addEventListener("pointerup", p, !0), window.addEventListener("pointercancel", h, !0);
}
var pI = /* @__PURE__ */ j('<img alt=""/>'), hI = /* @__PURE__ */ j('<button type="button"><span> </span><b> </b></button>'), mI = /* @__PURE__ */ j('<button class="os-launch-item" type="button"><span class="os-app-icon"><!></span> <b> </b></button>'), vI = /* @__PURE__ */ j('<p class="os-no-results"> </p>'), gI = /* @__PURE__ */ j('<button type="button" data-action="logout" class="os-logout-button" title="Lock the desktop">Lock</button>'), bI = /* @__PURE__ */ j('<section class="os-launcher" id="os-launcher" role="dialog" aria-label="Applications"><div class="os-menu-header"><button class="os-launch-user" id="os-user-button" type="button"><span class="os-user-avatar" id="os-user-avatar"><!></span> <span id="os-user-name"> </span></button> <label class="os-launch-search"><input type="search" id="os-launch-search" placeholder="Search..." autocomplete="off" spellcheck="false"/></label> <button class="os-menu-close" type="button" aria-label="Close">×</button></div> <div class="os-menu-content"><aside class="os-launch-categories" id="os-launch-categories"></aside> <div class="os-launch-main"><div class="os-launch-section-heading" id="os-launch-section-heading"> </div> <div class="os-launch-grid" id="os-launch-grid"><!></div></div></div> <div class="os-launch-footer"><button type="button" class="os-launch-brand" aria-label="About HummingOS" title="About HummingOS"><img src="./assets/humming.png" alt=""/></button> <div class="os-launch-footer-actions"><!> <button type="button" data-action="startup">Startup</button></div></div></section>');
function wI(e, t) {
  It(t, !0);
  let r = Qn(t, "controller", 7), n, i;
  const o = /* @__PURE__ */ he(() => {
    const ne = r().launcherQuery.trim().toLowerCase();
    return r().apps.filter((ce) => ne ? `${ce.name} ${ce.description} ${ce.category}`.toLowerCase().includes(ne) : r().launcherCategory === "Favorites" ? ce.favorite : r().launcherCategory === "All Applications" || ce.category === r().launcherCategory);
  }), a = /* @__PURE__ */ he(() => r().launcherQuery.trim() ? "Search Results" : r().launcherCategory);
  function l() {
    requestAnimationFrame(() => {
      if (!r().launcherOpen || !n) return;
      n.focus({ preventScroll: !0 });
      const ne = n.value.length;
      try {
        n.setSelectionRange(ne, ne);
      } catch {
      }
    });
  }
  function c(ne) {
    r().launcherCategory = ne, r().launcherQuery = "", l();
  }
  function u(ne, ce) {
    if (ne.button === 0) {
      try {
        ne.currentTarget.setPointerCapture(ne.pointerId);
      } catch {
      }
      vm(ne, ce, r(), {
        source: "launcher",
        onDrop: (xe, pe, Ae) => {
          xe === "taskbar" ? (r().pinApp(ce.id), r().toggleLauncher(!1), r().showToast(ce.name + " added to taskbar")) : xe === "desktop" && (r().addDesktopApp(ce.id, mm(r(), pe, Ae)), r().toggleLauncher(!1), r().showToast(ce.name + " added to desktop"));
        }
      });
    }
  }
  function d(ne) {
    hm() || r().openApp(ne.id);
  }
  nr(() => {
    r().launcherOpen && l();
  });
  var f = bI(), v = A(f), p = A(v), h = A(p), g = A(h), b = (ne) => {
    var ce = pI();
    q(() => K(ce, "src", r().avatar)), C(ne, ce);
  }, S = (ne) => {
    var ce = on();
    q((xe) => F(ce, xe), [() => (r().activeAccount?.name || "S").charAt(0).toUpperCase()]), C(ne, ce);
  };
  oe(g, (ne) => {
    r().avatar ? ne(b) : ne(S, -1);
  }), x(h);
  var I = m(h, 2), k = R(I, !0);
  x(p);
  var y = m(p, 2), _ = A(y);
  qe(_), dt(_, (ne) => n = ne, () => n), x(y);
  var E = m(y, 2);
  x(v);
  var T = m(v, 2), N = A(T);
  tt(N, 21, () => Fx, (ne) => ne.id, (ne, ce) => {
    var xe = hI();
    let pe;
    var Ae = A(xe), De = R(Ae, !0), $e = m(Ae), Ve = R($e, !0);
    x(xe), q((Qe) => {
      K(xe, "data-launch-category", s(ce).id), pe = Ge(xe, 1, "", null, pe, { active: Qe }), F(De, s(ce).icon), F(Ve, s(ce).label);
    }, [() => !r().launcherQuery.trim() && r().launcherCategory === s(ce).id]), M("click", xe, () => c(s(ce).id)), C(ne, xe);
  }), x(N);
  var D = m(N, 2), W = A(D), Z = R(W, !0), ue = m(W, 2), ie = A(ue), U = (ne) => {
    var ce = Gr(), xe = At(ce);
    tt(xe, 17, () => s(o), (pe) => pe.id, (pe, Ae) => {
      var De = mI(), $e = A(De), Ve = A($e);
      Pn(Ve, {
        get app() {
          return s(Ae);
        },
        get hummingbird() {
          return r().prefs.hummingbirdIcons;
        }
      }), x($e);
      var Qe = m($e, 2), st = R(Qe, !0);
      x(De), q(() => {
        K(De, "data-launch-app", s(Ae).id), K($e, "data-app-icon", s(Ae).id), F(st, s(Ae).name);
      }), M("pointerdown", De, (Ke) => u(Ke, s(Ae))), M("click", De, () => d(s(Ae))), C(pe, De);
    }), C(ne, ce);
  }, ke = (ne) => {
    var ce = vI(), xe = R(ce, !0);
    q((pe) => F(xe, pe), [() => r().launcherQuery.trim() ? "No applications match your search." : "No applications in this category yet."]), C(ne, ce);
  };
  oe(ie, (ne) => {
    s(o).length ? ne(U) : ne(ke, -1);
  }), x(ue), x(D), x(T);
  var de = m(T, 2), Pe = A(de), ze = m(Pe, 2), Re = A(ze), $ = (ne) => {
    var ce = gI();
    M("click", ce, () => r().logout()), C(ne, ce);
  };
  oe(Re, (ne) => {
    r().activeAccount && ne($);
  });
  var be = m(Re, 2);
  x(ze), x(de), x(f), dt(f, (ne) => i = ne, () => i), q(() => {
    K(p, "title", r().activeAccount ? "Signed in as " + r().activeAccount.name : "Sign in"), F(k, r().activeAccount?.name || "Sign in"), F(Z, s(a));
  }), M("click", p, () => r().openSignInPrompt()), hr(_, () => r().launcherQuery, (ne) => r().launcherQuery = ne), M("click", E, () => r().toggleLauncher(!1)), M("click", Pe, () => {
    r().toggleLauncher(!1), r().openAbout();
  }), M("click", be, () => r().returnToStartup()), C(e, f), Tt();
}
Qt(["click", "pointerdown"]);
var bf = /* @__PURE__ */ j("<span> </span>"), _I = /* @__PURE__ */ j('<span class="blank"></span>'), yI = /* @__PURE__ */ j('<section class="os-quick-panel" id="os-quick" role="dialog" aria-label="Quick settings"><div class="os-panel-heading"><strong>Quick settings</strong> <small> </small></div> <div class="os-quick-clock"><span class="os-quick-time"> </span> <span class="os-quick-date"> </span></div> <div class="os-quick-grid"><button type="button"><span class="os-quick-icon os-quick-theme-glyph" aria-hidden="true"></span><b>Appearance</b></button> <button type="button"><span class="os-quick-icon" aria-hidden="true"><!></span><b>Games</b></button> <button type="button"><span class="os-quick-icon" aria-hidden="true"><!></span><b>Browser</b></button> <button type="button"><span class="os-quick-icon" aria-hidden="true"><!></span><b>Settings</b></button></div> <div class="os-quick-section"><b>Calendar</b> <div class="os-quick-calendar"><div class="os-quick-calendar-head"><span> </span></div> <div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div> <div class="os-quick-section"><b>Network</b> <dl class="os-quick-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>State</dt><dd> </dd></div></dl></div></section>');
function kI(e, t) {
  It(t, !0);
  let r = /* @__PURE__ */ B(We(/* @__PURE__ */ new Date())), n = null;
  kr(() => (w(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
    w(r, /* @__PURE__ */ new Date(), !0);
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
  ], o = /* @__PURE__ */ he(() => s(r).toLocaleDateString(void 0, {
    month: "long",
    year: "numeric"
  })), a = /* @__PURE__ */ he(() => {
    const _e = s(r).getFullYear(), Le = s(r).getMonth(), ht = (new Date(_e, Le, 1).getDay() + 6) % 7, ee = new Date(_e, Le + 1, 0).getDate(), te = [];
    for (let z = 0; z < ht; z++) te.push(null);
    for (let z = 1; z <= ee; z++) te.push(z);
    for (; te.length % 7; ) te.push(null);
    return te;
  }), l = /* @__PURE__ */ he(() => s(r).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long"
  })), c = /* @__PURE__ */ he(() => s(r).getDate()), u = /* @__PURE__ */ he(() => t.controller.clock.time || s(r).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit"
  }));
  var d = yI(), f = A(d), v = m(A(f), 2), p = R(v, !0);
  x(f);
  var h = m(f, 2), g = A(h), b = R(g, !0), S = m(g, 2), I = R(S, !0);
  x(h);
  var k = m(h, 2), y = A(k), _ = m(y, 2), E = A(_), T = A(E);
  {
    let _e = /* @__PURE__ */ he(() => t.controller.appFor("games"));
    Pn(T, {
      get app() {
        return s(_e);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    });
  }
  x(E), Or(), x(_);
  var N = m(_, 2), D = A(N), W = A(D);
  {
    let _e = /* @__PURE__ */ he(() => t.controller.appFor("browser"));
    Pn(W, {
      get app() {
        return s(_e);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    });
  }
  x(D), Or(), x(N);
  var Z = m(N, 2), ue = A(Z), ie = A(ue);
  {
    let _e = /* @__PURE__ */ he(() => t.controller.appFor("settings"));
    Pn(ie, {
      get app() {
        return s(_e);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    });
  }
  x(ue), Or(), x(Z), x(k);
  var U = m(k, 2), ke = m(A(U), 2), de = A(ke), Pe = A(de), ze = R(Pe, !0);
  x(de);
  var Re = m(de, 2);
  tt(Re, 21, () => i, Po, (_e, Le) => {
    var ht = bf(), ee = R(ht, !0);
    q(() => F(ee, s(Le))), C(_e, ht);
  }), x(Re);
  var $ = m(Re, 2);
  tt($, 21, () => s(a), Po, (_e, Le) => {
    var ht = Gr(), ee = At(ht), te = (V) => {
      var ge = _I();
      C(V, ge);
    }, z = (V) => {
      var ge = bf(), P = R(ge, !0);
      q(() => {
        Ge(ge, 1, _r(s(Le) === s(c) ? "today" : "")), F(P, s(Le));
      }), C(V, ge);
    };
    oe(ee, (V) => {
      s(Le) === null ? V(te) : V(z, -1);
    }), C(_e, ht);
  }), x($), x(ke), x(U);
  var be = m(U, 2), ne = m(A(be), 2), ce = A(ne), xe = m(A(ce)), pe = R(xe);
  x(ce);
  var Ae = m(ce, 2), De = m(A(Ae)), $e = R(De, !0);
  x(Ae);
  var Ve = m(Ae, 2), Qe = m(A(Ve)), st = R(Qe, !0);
  x(Ve);
  var Ke = m(Ve, 2), lt = m(A(Ke)), Ht = R(lt, !0);
  x(Ke);
  var Ot = m(Ke, 2), bt = m(A(Ot)), me = R(bt, !0);
  x(Ot), x(ne), x(be), x(d), q(() => {
    F(p, t.controller.clock.date), F(b, s(u)), F(I, s(l)), F(ze, s(o)), F(pe, `${t.controller.networkInfo.protocol ?? ""}${t.controller.networkInfo.secure ? " (secure)" : ""}`), F($e, t.controller.networkInfo.host || "Local file"), F(st, t.controller.networkInfo.proxy), F(Ht, t.controller.networkInfo.webSocket), F(me, t.controller.networkInfo.online ? "Online" : "Offline");
  }), M("click", y, () => t.controller.toggleTheme()), M("click", _, () => t.controller.openApp("games")), M("click", N, () => t.controller.openApp("browser")), M("click", Z, () => t.controller.openApp("settings")), C(e, d), Tt();
}
Qt(["click"]);
var wf = /* @__PURE__ */ j("<span> </span>"), xI = /* @__PURE__ */ j('<span class="blank"></span>'), SI = /* @__PURE__ */ j('<section class="os-quick-panel os-date-panel" id="os-date" role="dialog" aria-label="Date"><div class="os-panel-heading"><strong>Date</strong> <small> </small></div> <div class="os-date-full"> </div> <div class="os-quick-section"><b> </b> <div class="os-quick-calendar"><div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div></section>');
function AI(e, t) {
  It(t, !0);
  let r = /* @__PURE__ */ B(We(/* @__PURE__ */ new Date())), n = null;
  kr(() => (w(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
    w(r, /* @__PURE__ */ new Date(), !0);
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
  ], o = /* @__PURE__ */ he(() => s(r).toLocaleDateString(void 0, {
    month: "long",
    year: "numeric"
  })), a = /* @__PURE__ */ he(() => s(r).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  })), l = /* @__PURE__ */ he(() => s(r).getDate()), c = /* @__PURE__ */ he(() => {
    const _ = s(r).getFullYear(), E = s(r).getMonth(), T = (new Date(_, E, 1).getDay() + 6) % 7, N = new Date(_, E + 1, 0).getDate(), D = [];
    for (let W = 0; W < T; W++) D.push(null);
    for (let W = 1; W <= N; W++) D.push(W);
    for (; D.length % 7; ) D.push(null);
    return D;
  });
  var u = SI(), d = A(u), f = m(A(d), 2), v = R(f, !0);
  x(d);
  var p = m(d, 2), h = R(p, !0), g = m(p, 2), b = A(g), S = R(b, !0), I = m(b, 2), k = A(I);
  tt(k, 21, () => i, Po, (_, E) => {
    var T = wf(), N = R(T, !0);
    q(() => F(N, s(E))), C(_, T);
  }), x(k);
  var y = m(k, 2);
  tt(y, 21, () => s(c), Po, (_, E) => {
    var T = Gr(), N = At(T), D = (Z) => {
      var ue = xI();
      C(Z, ue);
    }, W = (Z) => {
      var ue = wf(), ie = R(ue, !0);
      q(() => {
        Ge(ue, 1, _r(s(E) === s(l) ? "today" : "")), F(ie, s(E));
      }), C(Z, ue);
    };
    oe(N, (Z) => {
      s(E) === null ? Z(D) : Z(W, -1);
    }), C(_, T);
  }), x(y), x(I), x(g), x(u), q(() => {
    F(v, t.controller.clock.time), F(h, s(a)), F(S, s(o));
  }), C(e, u), Tt();
}
var II = /* @__PURE__ */ j('<div aria-hidden="true"><canvas></canvas></div>');
function TI(e, t) {
  It(t, !0);
  let r = Qn(t, "active", 3, !0), n = /* @__PURE__ */ B(void 0), i = null, o = 0, a = !1;
  const l = "hummingos-flurry-script", c = "./assets/wallpapers/flurry/flurry-background.js?v=20261222-flurry-2";
  function u() {
    const b = window.HBFlurryRenderer;
    return typeof b == "function" ? b : null;
  }
  function d() {
    return new Promise((b) => {
      const S = document.getElementById(l);
      if (S) {
        if (S.dataset.loaded === "true" || u()) {
          b();
          return;
        }
        S.addEventListener("load", () => b(), { once: !0 }), S.addEventListener("error", () => b(), { once: !0 });
        return;
      }
      const I = document.createElement("script");
      I.id = l, I.src = c, I.async = !0, I.addEventListener("load", () => {
        I.dataset.loaded = "true", b();
      }, { once: !0 }), I.addEventListener("error", () => b(), { once: !0 }), document.head.appendChild(I);
    });
  }
  function f() {
    o += 1;
    const b = i;
    if (i = null, b) try {
      b();
    } catch {
    }
  }
  async function v() {
    f();
    const b = o;
    if (await d(), b !== o || !r() || a || !s(n)) return;
    const S = s(n), I = u();
    if (!I) return;
    const k = (y) => {
      y.preventDefault(), b === o && (i = null);
    };
    S.addEventListener("webglcontextlost", k);
    try {
      const y = I(S);
      typeof y == "function" ? i = () => {
        S.removeEventListener("webglcontextlost", k), y();
      } : S.removeEventListener("webglcontextlost", k);
    } catch (y) {
      console.warn("[HummingOS] Flurry WebGL could not start.", y), S.removeEventListener("webglcontextlost", k);
    }
  }
  nr(() => {
    if (!r()) {
      f();
      return;
    }
    return v(), () => {
      f();
    };
  }), Ni(() => {
    a = !0, f();
  });
  var p = II();
  let h;
  var g = A(p);
  dt(g, (b) => w(n, b), () => s(n)), x(p), q(() => h = Ge(p, 1, "os-flurry", null, h, { "is-static": !r() })), C(e, p), Tt();
}
var EI = /* @__PURE__ */ j('<div class="os-context-title"> </div> <button type="button" role="menuitem">Open app</button> <button type="button" role="menuitem">Open app in fullscreen</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Move left</button> <button type="button" role="menuitem">Move right</button> <button type="button" role="menuitem">Refresh</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Remove from taskbar</button> <button type="button" role="menuitem" class="os-context-danger">Move to trash</button>', 1), OI = /* @__PURE__ */ j('<button type="button" role="menuitem">Arrange icons to top</button> <button type="button" role="menuitem">Arrange icons to left</button> <button type="button" role="menuitem">Arrange icons to right</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Change wallpaper</button> <button type="button" role="menuitem">Refresh desktop</button>', 1), PI = /* @__PURE__ */ j('<section class="os-context-menu" id="os-context" role="menu"><!></section>');
function MI(e, t) {
  It(t, !0);
  let r, n = /* @__PURE__ */ B(0), i = /* @__PURE__ */ B(0);
  const o = /* @__PURE__ */ he(() => t.controller.contextMenu), a = /* @__PURE__ */ he(() => s(o).appId ? t.controller.appFor(s(o).appId) : void 0), l = /* @__PURE__ */ he(() => !!(s(o).appId && t.controller.prefs.pinnedAppIds.includes(s(o).appId)));
  function c(k) {
    const y = t.controller.desktopIconIds;
    t.controller.saveIconPositions(Zh(y, k)), t.controller.closePanels();
  }
  function u(k) {
    const y = s(o).appId;
    if (!y) return !1;
    if (s(o).source === "desktop") {
      const T = t.controller.prefs.desktopAppIds.indexOf(y), N = T + k;
      return T >= 0 && N >= 0 && N < t.controller.prefs.desktopAppIds.length;
    }
    if (s(l)) {
      const T = t.controller.prefs.pinnedAppIds.indexOf(y), N = T + k;
      return T >= 0 && N >= 0 && N < t.controller.prefs.pinnedAppIds.length;
    }
    const _ = t.controller.windows.findIndex((T) => T.id === s(o).windowId || T.appId === y), E = _ + k;
    return _ >= 0 && E >= 0 && E < t.controller.windows.length;
  }
  function d(k) {
    const y = s(o).appId;
    y && t.controller.moveAppIcon(y, s(o).source || "desktop", k, s(o).windowId || "");
  }
  function f() {
    const k = s(o).appId;
    k && (t.controller.unpinApp(k), t.controller.closePanels(), t.controller.showToast((s(a)?.name || "App") + " removed from taskbar"));
  }
  function v() {
    t.controller.closePanels(), t.controller.refreshDesktopItems(), t.controller.showToast("Refreshed");
  }
  function p() {
    s(o).appId && t.controller.openApp(s(o).appId);
  }
  function h() {
    s(o).appId && t.controller.openAppFullscreen(s(o).appId);
  }
  kr(() => {
    const k = ol(), y = r?.offsetWidth || 210, _ = r?.offsetHeight || 260;
    w(n, Math.round(Math.max(6, Math.min(s(o).x, k.width - y - 6))), !0), w(i, Math.round(Math.max(6, Math.min(s(o).y, k.height - _ - 6))), !0);
  });
  var g = PI(), b = A(g), S = (k) => {
    var y = EI(), _ = At(y), E = R(_, !0), T = m(_, 2), N = m(T, 2), D = m(N, 4), W = m(D, 2), Z = m(W, 2), ue = m(Z, 4), ie = m(ue, 2);
    q((U, ke) => {
      F(E, s(a).name), D.disabled = U, W.disabled = ke, ue.disabled = !s(l);
    }, [() => !u(-1), () => !u(1)]), M("click", T, p), M("click", N, h), M("click", D, () => d(-1)), M("click", W, () => d(1)), M("click", Z, v), M("click", ue, f), M("click", ie, () => t.controller.moveAppToTrash(s(o).appId)), C(k, y);
  }, I = (k) => {
    var y = OI(), _ = At(y), E = m(_, 2), T = m(E, 2), N = m(T, 4), D = m(N, 2);
    M("click", _, () => c("top")), M("click", E, () => c("left")), M("click", T, () => c("right")), M("click", N, () => {
      t.controller.closePanels(), t.controller.openApp("settings");
    }), M("click", D, v), C(k, y);
  };
  oe(b, (k) => {
    s(o).appId && s(a) ? k(S) : k(I, -1);
  }), x(g), dt(g, (k) => r = k, () => r), q(() => ln(g, `left:${s(n)}px;top:${s(i)}px`)), C(e, g), Tt();
}
Qt(["click"]);
var NI = /* @__PURE__ */ j('<button type="button"><span class="os-pinned-icon"><!></span></button>'), zI = /* @__PURE__ */ j('<span class="os-task-icon"><!></span>'), CI = /* @__PURE__ */ j('<button type="button"><!> <small> </small></button>'), DI = /* @__PURE__ */ j('<nav class="os-taskbar" aria-label="Home taskbar"><button class="os-start-button" type="button" aria-label="Applications"><img src="./assets/humming.png" alt=""/></button> <span class="os-task-separator"></span> <div class="os-pinned-apps"></div> <span class="os-task-separator"></span> <div class="os-running-apps" id="os-running-apps"></div> <div class="os-tray"><button type="button" class="os-tray-theme" title="Switch theme" aria-label="Switch theme" data-theme-toggle=""> </button> <button type="button" class="os-tray-date" title="Show date" aria-label="Show date" data-date-toggle=""> </button> <button type="button" class="os-tray-clock" title="Quick settings and clock" aria-label="Quick settings and clock" data-quick-toggle=""><strong> </strong></button></div></nav>');
function RI(e, t) {
  It(t, !0);
  const r = /* @__PURE__ */ he(() => Tu.find((k) => k.id === t.controller.prefs.theme)?.label || t.controller.prefs.theme);
  function n(k, y) {
    const _ = Array.from(document.querySelectorAll(".os-pinned-apps button[data-open-app]")).filter((D) => D.dataset.openApp !== k);
    let E = _.findIndex((D) => {
      const W = D.getBoundingClientRect();
      return y < W.left + W.width / 2;
    });
    E < 0 && (E = _.length);
    const T = t.controller.prefs.pinnedAppIds.filter((D) => D !== k), N = [
      ...T.slice(0, E),
      k,
      ...T.slice(E)
    ];
    t.controller.reorderPinnedApps(N, !1);
  }
  function i(k, y) {
    if (k.button === 0) {
      try {
        k.currentTarget.setPointerCapture(k.pointerId);
      } catch {
      }
      vm(k, y, t.controller, {
        source: "taskbar",
        onMove: (_, E, T) => {
          const N = document.querySelector(".os-taskbar")?.getBoundingClientRect();
          N && T >= N.top - 16 && T <= N.bottom + 10 && n(y.id, E);
        },
        onDrop: (_, E, T) => {
          t.controller.reorderPinnedApps(t.controller.prefs.pinnedAppIds, !0), _ === "desktop" && (t.controller.addDesktopApp(y.id, mm(t.controller, E, T)), t.controller.showToast(y.name + " added to desktop"));
        }
      });
    }
  }
  function o(k) {
    hm() || t.controller.openApp(k.id);
  }
  function a(k, y, _ = "") {
    k.preventDefault(), k.stopPropagation();
    const E = document.querySelector("#os-workspace")?.getBoundingClientRect(), T = t.controller.uiScale || 1;
    t.controller.openIconContextMenu(y, "taskbar", E ? (k.clientX - E.left) / T : k.clientX, E ? (k.clientY - E.top) / T : k.clientY, _);
  }
  var l = DI(), c = A(l), u = m(c, 4);
  tt(u, 21, () => t.controller.pinnedApps, (k) => k.id, (k, y) => {
    var _ = NI(), E = A(_), T = A(E);
    Pn(T, {
      get app() {
        return s(y);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), x(E), x(_), q(() => {
      K(_, "data-open-app", s(y).id), K(_, "title", s(y).name), K(_, "aria-label", s(y).name), K(E, "data-app-icon", s(y).id);
    }), M("pointerdown", _, (N) => i(N, s(y))), M("click", _, () => o(s(y))), M("contextmenu", _, (N) => a(N, s(y).id)), C(k, _);
  }), x(u);
  var d = m(u, 4);
  tt(d, 21, () => t.controller.windows, (k) => k.id, (k, y) => {
    const _ = /* @__PURE__ */ he(() => t.controller.appFor(s(y).appId));
    var E = CI();
    let T;
    var N = A(E), D = (ue) => {
      var ie = zI(), U = A(ie);
      Pn(U, {
        get app() {
          return s(_);
        },
        get hummingbird() {
          return t.controller.prefs.hummingbirdIcons;
        }
      }), x(ie), q(() => K(ie, "data-app-icon", s(y).appId)), C(ue, ie);
    };
    oe(N, (ue) => {
      s(_) && ue(D);
    });
    var W = m(N, 2), Z = R(W, !0);
    x(E), q(() => {
      T = Ge(E, 1, "os-running-item", null, T, {
        active: s(y).id === t.controller.focusedId,
        minimized: s(y).minimized
      }), K(E, "data-task-window", s(y).id), K(E, "title", s(y).title), F(Z, s(y).title);
    }), M("click", E, () => t.controller.toggleTaskbarWindow(s(y).id)), M("contextmenu", E, (ue) => a(ue, s(y).appId, s(y).id)), C(k, E);
  }), x(d);
  var f = m(d, 2), v = A(f), p = R(v, !0), h = m(v, 2), g = R(h, !0), b = m(h, 2), S = A(b), I = R(S, !0);
  x(b), x(f), x(l), q((k) => {
    K(l, "data-mode", t.controller.prefs.taskbarMode), K(l, "data-liquid", k), F(p, s(r)), F(g, t.controller.clock.date), F(I, t.controller.clock.time);
  }, [() => String(t.controller.prefs.taskbarLiquidGlass)]), M("click", c, () => t.controller.toggleLauncher()), M("click", v, () => t.controller.toggleTheme()), M("click", h, () => t.controller.toggleDate()), M("click", b, () => t.controller.toggleQuick()), C(e, l), Tt();
}
Qt([
  "click",
  "pointerdown",
  "contextmenu"
]);
var _f = /* @__PURE__ */ j('<img alt=""/>'), LI = /* @__PURE__ */ j('<button type="button"><span class="os-lock-account-avatar"><!></span> <b> </b></button>'), FI = /* @__PURE__ */ j('<div class="os-lock-accounts" aria-label="Saved accounts"><!> <button type="button" class="os-lock-account os-lock-account-other" title="Sign in with another name"><span class="os-lock-account-avatar">＋</span> <b>Other user</b></button></div>'), HI = /* @__PURE__ */ j("<small> </small>"), jI = /* @__PURE__ */ j('<label class="os-lock-field"><span>Confirm password</span> <input id="os-lock-password-confirm" type="password" maxlength="80" autocomplete="new-password"/></label> <label class="os-lock-field"><span>Password hint <small>optional</small></span> <input id="os-lock-password-hint" type="text" maxlength="80" autocomplete="off" spellcheck="false" placeholder="Shown after 3 wrong passwords"/></label>', 1), $I = /* @__PURE__ */ j('<p class="os-lock-error" id="os-lock-error" role="alert"> </p>'), BI = /* @__PURE__ */ j('<p class="os-lock-hint" id="os-lock-hint"> </p>'), WI = /* @__PURE__ */ j('<button type="button" class="os-lock-skip">Continue without signing in</button>'), UI = /* @__PURE__ */ j('<section class="os-lock" id="os-lock" aria-label="Sign in"><div class="os-lock-brand"><img src="./assets/humminglogo.png" alt=""/><span>HummingOS</span></div> <div class="os-lock-clock"><strong> </strong><span> </span></div> <div class="os-lock-panel"><!> <div class="os-lock-avatar" id="os-lock-avatar" aria-hidden="true"><!></div> <h1 id="os-lock-title"> </h1> <form class="os-lock-form" id="os-lock-form" autocomplete="off"><label class="os-lock-field"><span>User name</span> <input id="os-lock-name" type="text" maxlength="40" placeholder="HummingOS user" autocomplete="off" spellcheck="false"/></label> <label class="os-lock-field"><span>Password</span> <input id="os-lock-password" type="password" maxlength="80"/> <!></label> <!> <!> <!> <div class="os-lock-actions"><!> <button type="submit" class="os-lock-submit"> </button></div></form></div></section>');
function qI(e, t) {
  It(t, !0);
  let r = Qn(t, "controller", 7), n = /* @__PURE__ */ B(We(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ B(""), o = /* @__PURE__ */ B(""), a = /* @__PURE__ */ B(""), l, c;
  const u = /* @__PURE__ */ he(() => r().lock.reason), d = /* @__PURE__ */ he(() => r().activeAccount), f = /* @__PURE__ */ he(() => r().accounts.find((me) => me.name.toLowerCase() === s(n).trim().toLowerCase()) || null), v = /* @__PURE__ */ he(() => s(f) || (s(n).trim() ? null : s(d))), p = /* @__PURE__ */ he(() => !s(f) || !s(f).passwordHash), h = /* @__PURE__ */ he(() => s(u) === "startup" && s(d) || s(u) === "lock" && s(d) ? "Welcome back, " + s(d).name : "Sign in to HummingOS"), g = /* @__PURE__ */ he(() => s(u) === "startup" && !r().activeAccount);
  function b(me) {
    w(n, me.name, !0), w(i, ""), w(o, ""), w(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, wr().then(() => c?.focus({ preventScroll: !0 }));
  }
  async function S(me) {
    if (me.preventDefault(), r().lock.busy) return;
    const _e = s(n).replace(/\s+/g, " ").trim();
    if (!_e) {
      r().lock.error = "Enter a user name to sign in.", l?.focus({ preventScroll: !0 });
      return;
    }
    await r().signIn(_e, s(i), s(o), s(a)), r().lock.error ? requestAnimationFrame(() => c?.focus({ preventScroll: !0 })) : (w(i, ""), w(o, ""));
  }
  function I() {
    w(n, ""), w(i, ""), w(o, ""), w(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, wr().then(() => l?.focus({ preventScroll: !0 }));
  }
  nr(() => {
    !r().lock.visible || r().lock.ask || requestAnimationFrame(() => {
      if (r().lock.visible) {
        if (s(f) && !s(p)) {
          c?.focus({ preventScroll: !0 });
          return;
        }
        l && (l.focus({ preventScroll: !0 }), l.value && l.select());
      }
    });
  }), kr(() => {
    r().accounts.length === 0 && wr().then(() => l?.focus({ preventScroll: !0 }));
  });
  var k = UI(), y = m(A(k), 2), _ = A(y), E = R(_, !0), T = m(_), N = R(T, !0);
  x(y);
  var D = m(y, 2), W = A(D), Z = (me) => {
    var _e = FI(), Le = A(_e);
    tt(Le, 17, () => r().accounts, (ee) => ee.id, (ee, te) => {
      var z = LI();
      let V;
      var ge = A(z), P = A(ge), Y = (Be) => {
        var Q = _f();
        q(() => K(Q, "src", s(te).avatar)), C(Be, Q);
      }, ye = (Be) => {
        var Q = on();
        q((Se) => F(Q, Se), [() => da(s(te).name)]), C(Be, Q);
      };
      oe(P, (Be) => {
        s(te).avatar ? Be(Y) : Be(ye, -1);
      }), x(ge);
      var ae = m(ge, 2), Ne = R(ae, !0);
      x(z), q(() => {
        V = Ge(z, 1, "os-lock-account", null, V, { selected: s(f)?.id === s(te).id }), K(z, "title", "Sign in as " + s(te).name), F(Ne, s(te).name);
      }), M("click", z, () => b(s(te))), C(ee, z);
    });
    var ht = m(Le, 2);
    x(_e), M("click", ht, I), C(me, _e);
  };
  oe(W, (me) => {
    r().accounts.length && me(Z);
  });
  var ue = m(W, 2), ie = A(ue), U = (me) => {
    var _e = _f();
    q(() => K(_e, "src", s(v).avatar)), C(me, _e);
  }, ke = (me) => {
    var _e = on();
    q((Le) => F(_e, Le), [() => da(s(v).name)]), C(me, _e);
  }, de = (me) => {
    var _e = on();
    q((Le) => F(_e, Le), [() => da(s(n))]), C(me, _e);
  };
  oe(ie, (me) => {
    s(v)?.avatar ? me(U) : s(v) ? me(ke, 1) : me(de, -1);
  }), x(ue);
  var Pe = m(ue, 2), ze = R(Pe, !0), Re = m(Pe, 2), $ = A(Re), be = m(A($), 2);
  qe(be), dt(be, (me) => l = me, () => l), x($);
  var ne = m($, 2), ce = m(A(ne), 2);
  qe(ce), dt(ce, (me) => c = me, () => c);
  var xe = m(ce, 2), pe = (me) => {
    var _e = HI(), Le = R(_e, !0);
    q(() => F(Le, s(f) ? "Create a password for this account to sign in." : "New accounts need a password.")), C(me, _e);
  };
  oe(xe, (me) => {
    s(p) && me(pe);
  }), x(ne);
  var Ae = m(ne, 2), De = (me) => {
    var _e = jI(), Le = At(_e), ht = m(A(Le), 2);
    qe(ht), x(Le);
    var ee = m(Le, 2), te = m(A(ee), 2);
    qe(te), x(ee), q(() => {
      ht.disabled = r().lock.busy, te.disabled = r().lock.busy;
    }), hr(ht, () => s(o), (z) => w(o, z)), hr(te, () => s(a), (z) => w(a, z)), C(me, _e);
  };
  oe(Ae, (me) => {
    s(p) && me(De);
  });
  var $e = m(Ae, 2), Ve = (me) => {
    var _e = $I(), Le = R(_e, !0);
    q(() => F(Le, r().lock.error)), C(me, _e);
  };
  oe($e, (me) => {
    r().lock.error && me(Ve);
  });
  var Qe = m($e, 2), st = (me) => {
    var _e = BI(), Le = R(_e);
    q(() => F(Le, `Hint: ${r().lock.hint ?? ""}`)), C(me, _e);
  };
  oe(Qe, (me) => {
    r().lock.hint && me(st);
  });
  var Ke = m(Qe, 2), lt = A(Ke), Ht = (me) => {
    var _e = WI();
    M("click", _e, () => r().continueWithoutSignIn()), C(me, _e);
  };
  oe(lt, (me) => {
    s(g) && me(Ht);
  });
  var Ot = m(lt, 2), bt = R(Ot, !0);
  x(Ke), x(Re), x(D), x(k), q(() => {
    F(E, r().clock.time), F(N, r().clock.date), F(ze, s(h)), be.disabled = r().lock.busy, K(ce, "autocomplete", s(p) ? "new-password" : "off"), ce.disabled = r().lock.busy, Ot.disabled = r().lock.busy, F(bt, r().lock.busy ? "Signing in…" : "Sign in");
  }), lr("submit", Re, S), hr(be, () => s(n), (me) => w(n, me)), hr(ce, () => s(i), (me) => w(i, me)), C(e, k), Tt();
}
Qt(["click"]);
var ZI = /* @__PURE__ */ j('<div class="about-app"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/> <h2>HummingOS</h2> <dl><div><dt>Environment</dt><dd>JavaScript only</dd></div> <div><dt>Platform</dt><dd> </dd></div> <div><dt>Storage</dt><dd> </dd></div> <div><dt>Desktop</dt><dd>HummingOS shell (Svelte 5)</dd></div> <div><dt>Applications</dt><dd> </dd></div> <div><dt>Executables</dt><dd>HMNG packages · HTML apps</dd></div></dl> <p class="about-credit">Original code and materials by humming[bird]Tech. Used and modified under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p></div>');
function GI(e, t) {
  It(t, !0);
  var r = ZI(), n = m(A(r), 4), i = m(A(n), 2), o = m(A(i)), a = R(o);
  x(i);
  var l = m(i, 2), c = m(A(l)), u = R(c, !0);
  x(l);
  var d = m(l, 4), f = m(A(d)), v = R(f);
  x(d), Or(2), x(n), Or(2), x(r), q(() => {
    F(a, `HummingOS ${t.controller.version ?? ""}`), F(u, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), F(v, `${t.controller.apps.length ?? ""} registered`);
  }), C(e, r), Tt();
}
var VI = /* @__PURE__ */ j("<span> </span>"), KI = /* @__PURE__ */ j('<div role="status"><div class="os-notification-copy"><b> </b> <!></div> <button type="button" aria-label="Dismiss notification">×</button></div>'), JI = /* @__PURE__ */ j('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-desktop-file-dialog" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <pre class="os-desktop-file-content"> </pre> <div class="os-dialog-actions"><button type="button" class="os-dialog-primary">Close</button></div></section></div>'), YI = /* @__PURE__ */ j('<label class="os-permission-row"><input type="checkbox"/> <span><b> </b> <small> </small></span></label>'), XI = /* @__PURE__ */ j('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog" role="dialog" aria-modal="true" aria-label="Application permissions"><h2> </h2> <p class="os-dialog-sub"> </p> <dl class="os-dialog-meta"><div><dt>Version</dt><dd> </dd></div> <div><dt>Package size</dt><dd> </dd></div> <div><dt>Publisher</dt><dd> </dd></div> <div><dt>Signature</dt><dd> </dd></div></dl> <div class="os-permission-list"><strong>Permissions</strong> <!></div> <p class="os-dialog-note">Permissions you do not allow stay blocked. You can change them later in Settings → Applications. Applications run in a sandboxed frame and cannot read the desktop directly.</p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button" class="os-dialog-primary"> </button></div></section></div>'), QI = /* @__PURE__ */ j('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-about-dialog" role="dialog" aria-modal="true" aria-label="About HummingOS"><!> <div class="os-dialog-actions"><button type="button" class="os-dialog-primary">Close</button></div></section></div>'), eT = /* @__PURE__ */ j('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-dialog-small" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button"> </button></div></section></div>'), tT = /* @__PURE__ */ j('<div class="os-notifications" aria-live="polite"></div> <!> <!> <!> <!>', 1);
function rT(e, t) {
  It(t, !0);
  function r(p) {
    return !Number.isFinite(p) || p <= 0 ? "0 KB" : p < 1048576 ? Math.max(1, Math.round(p / 1024)) + " KB" : (p / 1048576).toFixed(2) + " MB";
  }
  var n = tT(), i = At(n);
  tt(i, 21, () => t.controller.notifications, (p) => p.id, (p, h) => {
    var g = KI();
    let b;
    var S = A(g), I = A(S), k = R(I, !0), y = m(I, 2), _ = (T) => {
      var N = VI(), D = R(N, !0);
      q(() => F(D, s(h).body)), C(T, N);
    };
    oe(y, (T) => {
      s(h).body && T(_);
    }), x(S);
    var E = m(S, 2);
    x(g), q(() => {
      b = Ge(g, 1, "os-notification", null, b, {
        success: s(h).tone === "success",
        error: s(h).tone === "error"
      }), F(k, s(h).title);
    }), M("click", E, () => t.controller.dismissNotification(s(h).id)), C(p, g);
  }), x(i);
  var o = m(i, 2), a = (p) => {
    const h = /* @__PURE__ */ he(() => t.controller.desktopFileView);
    var g = JI(), b = A(g), S = A(b), I = R(S, !0), k = m(S, 2), y = R(k, !0), _ = m(k, 2), E = R(_, !0), T = m(_, 2), N = R(T);
    x(b), x(g), q((D) => {
      K(b, "aria-label", s(h).name), F(I, s(h).name), F(y, D), F(E, s(h).content || "This file is empty.");
    }, [() => s(h).source === "terminal" ? "~" + s(h).path.slice(17) : "/" + s(h).path]), M("click", g, (D) => {
      D.target === D.currentTarget && t.controller.closeDesktopFile();
    }), M("click", N, () => t.controller.closeDesktopFile()), C(p, g);
  };
  oe(o, (p) => {
    t.controller.desktopFileView && p(a);
  });
  var l = m(o, 2), c = (p) => {
    const h = /* @__PURE__ */ he(() => t.controller.installPrompt);
    var g = XI(), b = A(g), S = A(b), I = R(S), k = m(S, 2), y = R(k, !0), _ = m(k, 2), E = A(_), T = m(A(E)), N = R(T);
    x(E);
    var D = m(E, 2), W = m(A(D)), Z = R(W, !0);
    x(D);
    var ue = m(D, 2), ie = m(A(ue)), U = R(ie, !0);
    x(ue);
    var ke = m(ue, 2), de = m(A(ke)), Pe = R(de, !0);
    x(ke), x(_);
    var ze = m(_, 2), Re = m(A(ze), 2);
    tt(Re, 16, () => s(h).requested, (xe) => xe, (xe, pe) => {
      const Ae = /* @__PURE__ */ he(() => yc(pe)), De = /* @__PURE__ */ he(() => s(h).updating && (s(h).inspection.existing?.grantedPermissions || []).includes(pe));
      var $e = YI(), Ve = A($e);
      qe(Ve);
      var Qe = m(Ve, 2), st = A(Qe), Ke = R(st, !0), lt = m(st, 2), Ht = R(lt);
      x(Qe), x($e), q((Ot) => {
        gr(Ve, Ot), Ve.disabled = s(De), F(Ke, s(Ae)?.title || pe), F(Ht, `${(s(Ae)?.description || "Access to this part of HummingOS.") ?? ""}${s(De) ? " Already granted." : ""}`);
      }, [() => s(h).selected.includes(pe) || s(De)]), M("change", Ve, () => t.controller.toggleInstallPermission(pe)), C(xe, $e);
    }), x(ze);
    var $ = m(ze, 4), be = A($), ne = m(be, 2), ce = R(ne, !0);
    x($), x(b), x(g), q((xe) => {
      F(I, `${s(h).updating ? "Update " : "Install "}${s(h).manifest.name ?? ""}?`), F(y, s(h).manifest.description || "This application asks for permission before it can use part of HummingOS."), F(N, `${s(h).updating && s(h).inspection.existing ? s(h).inspection.existing.version + " → " : ""}${s(h).manifest.version ?? ""}`), F(Z, xe), F(U, s(h).manifest.author || s(h).inspection.publisher || "Not stated"), F(Pe, s(h).inspection.signed && s(h).inspection.signatureValid ? "Signed and verified" : "Not signed"), F(ce, s(h).updating ? "Update" : "Install");
    }, [() => r(s(h).bytes.byteLength)]), M("click", be, () => t.controller.cancelInstallPrompt()), M("click", ne, () => t.controller.confirmInstallPrompt()), C(p, g);
  };
  oe(l, (p) => {
    t.controller.installPrompt && p(c);
  });
  var u = m(l, 2), d = (p) => {
    var h = QI(), g = A(h), b = A(g);
    GI(b, { get controller() {
      return t.controller;
    } });
    var S = m(b, 2), I = R(S);
    x(g), x(h), M("click", h, (k) => {
      k.target === k.currentTarget && t.controller.closeAbout();
    }), M("click", I, () => t.controller.closeAbout()), C(p, h);
  };
  oe(u, (p) => {
    t.controller.aboutOpen && p(d);
  });
  var f = m(u, 2), v = (p) => {
    const h = /* @__PURE__ */ he(() => t.controller.confirmPrompt);
    var g = eT(), b = A(g), S = A(b), I = R(S, !0), k = m(S, 2), y = R(k, !0), _ = m(k, 2), E = A(_), T = m(E, 2);
    let N;
    var D = R(T, !0);
    x(_), x(b), x(g), q(() => {
      K(b, "aria-label", s(h).title), F(I, s(h).title), F(y, s(h).message), N = Ge(T, 1, "os-dialog-primary", null, N, { danger: s(h).danger }), F(D, s(h).confirmLabel);
    }), M("click", E, () => t.controller.resolveConfirm(!1)), M("click", T, () => t.controller.resolveConfirm(!0)), C(p, g);
  };
  oe(f, (p) => {
    t.controller.confirmPrompt && p(v);
  }), C(e, n), Tt();
}
Qt(["click", "change"]);
var nT = /* @__PURE__ */ j('<img alt=""/>'), iT = /* @__PURE__ */ j('<button type="button"><span><!></span> <b> </b></button>'), oT = /* @__PURE__ */ j('<div class="os-signin-accounts"></div>'), aT = /* @__PURE__ */ j('<label><span>Confirm password</span> <input type="password" maxlength="80" autocomplete="new-password"/></label> <label><span>Password hint (optional)</span> <input type="text" maxlength="80" autocomplete="off" spellcheck="false" placeholder="Shown after 3 wrong passwords"/></label>', 1), sT = /* @__PURE__ */ j('<p class="os-lock-error" role="alert"> </p>'), lT = /* @__PURE__ */ j('<p class="os-lock-hint"> </p>'), cT = /* @__PURE__ */ j('<div class="os-signin-scrim" role="presentation"><section class="os-dialog os-signin-dialog" role="dialog" aria-modal="true" aria-label="Sign in"><h2> </h2> <!> <form class="os-signin-form" autocomplete="off"><label><span>User name</span> <input type="text" maxlength="40" placeholder="Your name" autocomplete="off" spellcheck="false"/></label> <label><span>Password</span> <input type="password" maxlength="80"/></label> <!> <!> <!> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel"> </button> <button type="submit" class="os-dialog-primary"> </button></div></form></section></div>');
function uT(e, t) {
  It(t, !0);
  let r = Qn(t, "controller", 7), n = /* @__PURE__ */ B(We(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ B(""), o = /* @__PURE__ */ B(""), a = /* @__PURE__ */ B(""), l = /* @__PURE__ */ B(!1), c, u;
  const d = /* @__PURE__ */ he(() => r().accounts.find(($) => $.name.toLowerCase() === s(n).trim().toLowerCase()) || null), f = /* @__PURE__ */ he(() => !s(d) || !s(d).passwordHash);
  async function v($) {
    if ($.preventDefault(), s(l)) return;
    const be = s(n).replace(/\s+/g, " ").trim();
    if (!be) {
      r().lock.error = "Enter a user name to sign in.", c?.focus({ preventScroll: !0 });
      return;
    }
    w(l, !0);
    try {
      await r().signIn(be, s(i), s(o), s(a)), r().lock.error ? u?.focus({ preventScroll: !0 }) : (w(i, ""), w(o, ""));
    } finally {
      w(l, !1);
    }
  }
  function p($) {
    s(l) || (w(n, $.name, !0), w(i, ""), w(o, ""), w(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, requestAnimationFrame(() => u?.focus({ preventScroll: !0 })));
  }
  nr(() => {
    r().signInPromptOpen && requestAnimationFrame(() => {
      if (r().signInPromptOpen) {
        if (s(d) && !s(f)) {
          u?.focus({ preventScroll: !0 });
          return;
        }
        c && (c.focus({ preventScroll: !0 }), c.value && c.select());
      }
    });
  });
  var h = cT(), g = A(h), b = A(g), S = R(b, !0), I = m(b, 2), k = ($) => {
    var be = oT();
    tt(be, 21, () => r().accounts, (ne) => ne.id, (ne, ce) => {
      var xe = iT();
      let pe;
      var Ae = A(xe), De = A(Ae), $e = (Ke) => {
        var lt = nT();
        q(() => K(lt, "src", s(ce).avatar)), C(Ke, lt);
      }, Ve = (Ke) => {
        var lt = on();
        q((Ht) => F(lt, Ht), [() => da(s(ce).name)]), C(Ke, lt);
      };
      oe(De, (Ke) => {
        s(ce).avatar ? Ke($e) : Ke(Ve, -1);
      }), x(Ae);
      var Qe = m(Ae, 2), st = R(Qe, !0);
      x(xe), q(() => {
        K(xe, "title", "Sign in as " + s(ce).name), pe = Ge(xe, 1, "", null, pe, { selected: s(d)?.id === s(ce).id }), F(st, s(ce).name);
      }), M("click", xe, () => p(s(ce))), C(ne, xe);
    }), x(be), C($, be);
  };
  oe(I, ($) => {
    r().accounts.length && $(k);
  });
  var y = m(I, 2), _ = A(y), E = m(A(_), 2);
  qe(E), dt(E, ($) => c = $, () => c), x(_);
  var T = m(_, 2), N = m(A(T), 2);
  qe(N), dt(N, ($) => u = $, () => u), x(T);
  var D = m(T, 2), W = ($) => {
    var be = aT(), ne = At(be), ce = m(A(ne), 2);
    qe(ce), x(ne);
    var xe = m(ne, 2), pe = m(A(xe), 2);
    qe(pe), x(xe), q(() => {
      ce.disabled = s(l), pe.disabled = s(l);
    }), hr(ce, () => s(o), (Ae) => w(o, Ae)), hr(pe, () => s(a), (Ae) => w(a, Ae)), C($, be);
  };
  oe(D, ($) => {
    s(f) && $(W);
  });
  var Z = m(D, 2), ue = ($) => {
    var be = sT(), ne = R(be, !0);
    q(() => F(ne, r().lock.error)), C($, be);
  };
  oe(Z, ($) => {
    r().lock.error && $(ue);
  });
  var ie = m(Z, 2), U = ($) => {
    var be = lT(), ne = R(be);
    q(() => F(ne, `Hint: ${r().lock.hint ?? ""}`)), C($, be);
  };
  oe(ie, ($) => {
    r().lock.hint && $(U);
  });
  var ke = m(ie, 2), de = A(ke), Pe = R(de, !0), ze = m(de, 2), Re = R(ze, !0);
  x(ke), x(y), x(g), x(h), q(() => {
    F(S, r().activeAccount ? r().activeAccount.name : "Sign in to HummingOS"), E.disabled = s(l), K(N, "autocomplete", s(f) ? "new-password" : "off"), N.disabled = s(l), F(Pe, r().activeAccount ? "Close" : "Continue without signing in"), ze.disabled = s(l), F(Re, s(l) ? "Signing in…" : "Sign in");
  }), M("click", h, ($) => {
    $.target === $.currentTarget && r().continueWithoutSignIn();
  }), lr("submit", y, v), hr(E, () => s(n), ($) => w(n, $)), hr(N, () => s(i), ($) => w(i, $)), M("click", de, () => r().continueWithoutSignIn()), C(e, h), Tt();
}
Qt(["click"]);
var dT = /* @__PURE__ */ j('<section><div class="os-wallpaper"></div> <!> <!> <div class="os-workspace" id="os-workspace"><!> <div class="os-window-layer" id="os-window-layer"></div> <!> <!> <!> <!></div> <!> <!> <!> <!> <div id="os-toast" role="status"> </div></section>');
function fT(e, t) {
  It(t, !0);
  let r = Qn(t, "controller", 7);
  Sb(r());
  let n, i, o = /* @__PURE__ */ B(!1), a = !1, l = null;
  const c = /* @__PURE__ */ he(() => il(r().prefs.wallpaper).id);
  function u(P) {
    const Y = P.target;
    Y && (r().launcherOpen && !Y.closest("#os-launcher") && !Y.closest(".os-start-button") && (r().launcherOpen = !1), r().quickOpen && !Y.closest("#os-quick") && !Y.closest(".os-tray") && !Y.closest(".os-island-topbar") && !Y.closest(".os-top-button") && (r().quickOpen = !1), r().dateOpen && !Y.closest("#os-date") && !Y.closest(".os-tray") && !Y.closest(".os-island-topbar") && (r().dateOpen = !1), r().contextMenu.open && !Y.closest("#os-context") && (r().contextMenu.open = !1));
  }
  function d(P) {
    const Y = P.target;
    if (!Y) return;
    if (Y.closest(".os-context-menu")) {
      P.preventDefault();
      return;
    }
    if (Y.closest(".os-window") || Y.closest(".os-desktop-icon") || Y.closest(".os-launcher") || Y.closest(".os-quick-panel")) return;
    P.preventDefault(), r().closePanels();
    const ye = i.getBoundingClientRect(), ae = r().uiScale;
    r().openContextMenu(Math.max(6, (P.clientX - ye.left) / ae), Math.max(6, (P.clientY - ye.top) / ae));
  }
  function f() {
    r().lock.visible || setTimeout(() => {
      const P = document.activeElement?.closest?.(".os-window")?.dataset.window;
      P && r().focusedId !== P && r().focusWindow(P);
    }, 0);
  }
  function v(P) {
    const Y = n?.querySelector(".os-taskbar")?.getBoundingClientRect(), ye = Y?.height || 48, ae = 4;
    return P.clientY < window.innerHeight - ye - ae ? !1 : r().prefs.taskbarMode === "floating" ? Y ? P.clientX >= Y.left - ae && P.clientX <= Y.right + ae : !1 : !0;
  }
  function p(P) {
    if (!r().prefs.taskbarAutoHide) {
      s(o) && w(o, !1);
      return;
    }
    v(P) ? w(o, !0) : P.target?.closest(".os-taskbar") || w(o, !1);
  }
  function h(P) {
    const Y = /^#([0-9a-f]{6})$/i.exec(String(P || ""));
    if (!Y) return 140;
    const ye = parseInt(Y[1], 16), ae = (ye >> 16 & 255) / 255, Ne = (ye >> 8 & 255) / 255, Be = (ye & 255) / 255, Q = Math.max(ae, Ne, Be), Se = Q - Math.min(ae, Ne, Be);
    if (!Se) return 140;
    let je = 0;
    return Q === ae ? je = (Ne - Be) / Se % 6 : Q === Ne ? je = (Be - ae) / Se + 2 : je = (ae - Ne) / Se + 4, Math.round((je * 60 + 360) % 360);
  }
  function g(P) {
    const Y = String(P.key || "").toLowerCase(), ye = P.ctrlKey || P.metaKey;
    return !!(ye && [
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
    ].includes(Y) || ye && /^[1-9]$/.test(Y) || ye && P.shiftKey && [
      "i",
      "j",
      "c"
    ].includes(Y) || P.key === "F5" || P.key === "F12" || P.altKey && [
      "ArrowLeft",
      "ArrowRight",
      "F4"
    ].includes(P.key));
  }
  function b(P) {
    const Y = String(P.key || "").toLowerCase();
    return [
      "meta",
      "os",
      "super",
      "hyper"
    ].includes(Y) || [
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
  function S(P) {
    return !P.ctrlKey || !P.altKey || P.metaKey ? !1 : String(P.key || "").toLowerCase() === "t" || P.code === "KeyT";
  }
  function I() {
    r().lock.visible || r().openApp("console");
  }
  const k = /* @__PURE__ */ new WeakMap();
  let y = null;
  function _(P) {
    if (r().lock.visible) {
      P || (a = !0);
      return;
    }
    P || (a = !0, r().toggleLauncher());
  }
  function E() {
    if (r().lock.visible) {
      a = !1;
      return;
    }
    a || r().toggleLauncher(), a = !1;
  }
  function T(P) {
    if (b(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), _(P.repeat);
      return;
    }
    if (S(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), I();
      return;
    }
    g(P) && (P.preventDefault(), P.stopImmediatePropagation(), Pe(P));
  }
  function N(P) {
    b(P) && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), E());
  }
  function D(P) {
    let Y;
    try {
      Y = P.document;
    } catch {
      return;
    }
    if (!(!Y || k.get(P) === Y)) {
      k.set(P, Y);
      try {
        P.addEventListener("keydown", T, !0), P.addEventListener("keyup", N, !0);
      } catch {
      }
    }
  }
  function W(P, Y = 0) {
    if (Y > 6) return;
    let ye;
    try {
      ye = Array.from(P.querySelectorAll("iframe"));
    } catch {
      return;
    }
    for (const ae of ye) {
      let Ne = null;
      try {
        Ne = ae.contentWindow;
      } catch {
      }
      if (Ne) {
        D(Ne);
        try {
          const Be = Ne.document;
          Be && W(Be, Y + 1);
        } catch {
        }
      }
    }
  }
  function Z(P) {
    const Y = P.detail;
    Y && (Y.phase === "down" ? _(!!Y.repeat) : Y.phase === "up" ? E() : Y.phase === "terminal" && I());
  }
  function ue(P, Y) {
    const ye = Yo(P.id);
    if (!ye) return;
    const ae = String(Y.key || "").toLowerCase(), Ne = Y.ctrlKey || Y.metaKey;
    if (Ne && (ae === "t" || ae === "n")) {
      ae === "t" && Y.shiftKey ? ye.reopenTab() : ye.newTab();
      return;
    }
    if (Ne && ae === "w") {
      ye.closeTab();
      return;
    }
    if (Ne && ae === "l") {
      ye.focusAddress();
      return;
    }
    if (Ne && ae === "d") {
      ye.bookmark();
      return;
    }
    if (Ne && ae === "h") {
      ye.history();
      return;
    }
    if (Ne && ae === "r") {
      ye.reload();
      return;
    }
    if (Ne && ae === "tab") {
      ye.cycle(Y.shiftKey ? -1 : 1);
      return;
    }
    if (Y.key === "F5") {
      ye.reload();
      return;
    }
    if (Y.altKey && Y.key === "ArrowLeft") {
      ye.back();
      return;
    }
    if (Y.altKey && Y.key === "ArrowRight") {
      ye.forward();
      return;
    }
  }
  function ie(P, Y) {
    l && clearInterval(l);
    let ye = 0;
    l = setInterval(() => {
      ye += 1;
      const ae = Yo(P);
      ae ? (l && clearInterval(l), l = null, Y ? ae.reopenTab() : ae.newTab()) : ye > 100 && (l && clearInterval(l), l = null);
    }, 100);
  }
  function U(P = !1) {
    const Y = r().windows.find((ae) => ae.appId === "browser");
    if (Y) {
      r().focusWindow(Y.id);
      const ae = Yo(Y.id);
      if (ae) {
        P ? ae.reopenTab() : ae.newTab();
        return;
      }
      ie(Y.id, P);
      return;
    }
    r().openApp("browser");
    const ye = r().windows.find((ae) => ae.appId === "browser");
    ye && ie(ye.id, P);
  }
  function ke() {
    const P = r().windows.find((ae) => ae.appId === "browser");
    if (P) {
      r().focusWindow(P.id);
      const ae = Yo(P.id);
      if (ae) {
        ae.focusAddress();
        return;
      }
    }
    r().openApp("browser");
    const Y = r().windows.find((ae) => ae.appId === "browser");
    if (!Y) return;
    let ye = 0;
    l && clearInterval(l), l = setInterval(() => {
      ye += 1;
      const ae = Yo(Y.id);
      ae ? (l && clearInterval(l), l = null, ae.focusAddress()) : ye > 100 && (l && clearInterval(l), l = null);
    }, 100);
  }
  function de() {
    r().refreshDesktopItems(), r().showToast("Desktop refreshed");
  }
  function Pe(P) {
    if (b(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), _(P.repeat);
      return;
    }
    if (r().lock.visible) return;
    const Y = String(P.key || "").toLowerCase(), ye = Y === "t" || P.code === "KeyT";
    if (S(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), I();
      return;
    }
    if (P.target?.closest?.(".console-nano-shell")) return;
    if (P.key === "Escape") {
      r().aboutOpen && r().closeAbout(), r().closePanels();
      return;
    }
    const ae = r().focusedWindow, Ne = P.ctrlKey || P.metaKey;
    if (Ne && ye && !P.altKey) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), U(P.shiftKey);
      return;
    }
    if (Ne && !P.altKey && Y === "n") {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), ae?.appId === "browser" ? ue(ae, P) : U(!1);
      return;
    }
    const Be = P.shiftKey && [
      "i",
      "j",
      "c"
    ].includes(Y);
    if (Ne && (g(P) || Be)) {
      if (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), Y === "w") {
        ae?.appId === "browser" ? ue(ae, P) : ae && r().closeWindow(ae.id);
        return;
      }
      if (Y === "l") {
        ae?.appId === "browser" ? ue(ae, P) : ke();
        return;
      }
      if (Y === "r") {
        ae?.appId === "browser" ? ue(ae, P) : de();
        return;
      }
      if (Be) return;
      ae?.appId === "browser" && ue(ae, P);
      return;
    }
    if (P.key === "F5") {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), ae?.appId === "browser" ? ue(ae, P) : de();
      return;
    }
    if (P.key === "F12") {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation();
      return;
    }
    if (P.altKey && (P.key === "ArrowLeft" || P.key === "ArrowRight")) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), ae?.appId === "browser" && ue(ae, P);
      return;
    }
    P.altKey && P.key === "F4" && ae && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), r().closeWindow(ae.id));
  }
  function ze(P) {
    b(P) && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), E());
  }
  function Re() {
    r().noteActivity();
  }
  kr(() => {
    try {
      if ("serviceWorker" in navigator) {
        const Y = new URL("./sw.js", document.baseURI).href, ye = new URL("./", document.baseURI).href;
        navigator.serviceWorker.register(Y, { scope: ye }).catch(() => {
        });
      }
    } catch {
    }
    document.addEventListener("keydown", Pe, !0), document.addEventListener("keyup", ze, !0), window.addEventListener("pointerdown", Re, !0), window.addEventListener("blur", f), window.addEventListener("hummingos-home-key", Z);
    const P = () => W(document);
    return document.addEventListener("load", P, !0), y = setInterval(() => W(document), 400), W(document), () => {
      document.removeEventListener("keydown", Pe, !0), document.removeEventListener("keyup", ze, !0), window.removeEventListener("pointerdown", Re, !0), window.removeEventListener("blur", f), window.removeEventListener("hummingos-home-key", Z), document.removeEventListener("load", P, !0), y && clearInterval(y), y = null, l && clearInterval(l);
    };
  });
  var $ = dT();
  let be;
  var ne = m(A($), 2), ce = (P) => {
    {
      let Y = /* @__PURE__ */ he(() => !r().prefs.reduceMotion && r().prefs.animations);
      TI(P, { get active() {
        return s(Y);
      } });
    }
  };
  oe(ne, (P) => {
    s(c) === "flurry" && P(ce);
  });
  var xe = m(ne, 2), pe = (P) => {
    Kx(P, { get controller() {
      return r();
    } });
  };
  oe(xe, (P) => {
    r().prefs.taskbarMode === "floating" && r().prefs.islandTopBar && P(pe);
  });
  var Ae = m(xe, 2), De = A(Ae);
  rS(De, { get controller() {
    return r();
  } });
  var $e = m(De, 2);
  tt($e, 21, () => r().windows, (P) => P.id, (P, Y) => {
    fI(P, {
      get controller() {
        return r();
      },
      get win() {
        return s(Y);
      }
    });
  }), x($e);
  var Ve = m($e, 2), Qe = (P) => {
    wI(P, { get controller() {
      return r();
    } });
  };
  oe(Ve, (P) => {
    r().launcherOpen && P(Qe);
  });
  var st = m(Ve, 2), Ke = (P) => {
    kI(P, { get controller() {
      return r();
    } });
  };
  oe(st, (P) => {
    r().quickOpen && P(Ke);
  });
  var lt = m(st, 2), Ht = (P) => {
    AI(P, { get controller() {
      return r();
    } });
  };
  oe(lt, (P) => {
    r().dateOpen && P(Ht);
  });
  var Ot = m(lt, 2), bt = (P) => {
    MI(P, { get controller() {
      return r();
    } });
  };
  oe(Ot, (P) => {
    r().contextMenu.open && P(bt);
  }), x(Ae), dt(Ae, (P) => i = P, () => i);
  var me = m(Ae, 2);
  RI(me, { get controller() {
    return r();
  } });
  var _e = m(me, 2), Le = (P) => {
    qI(P, { get controller() {
      return r();
    } });
  };
  oe(_e, (P) => {
    r().lock.visible && P(Le);
  });
  var ht = m(_e, 2), ee = (P) => {
    uT(P, { get controller() {
      return r();
    } });
  };
  oe(ht, (P) => {
    r().signInPromptOpen && P(ee);
  });
  var te = m(ht, 2);
  rT(te, { get controller() {
    return r();
  } });
  var z = m(te, 2);
  let V;
  var ge = R(z, !0);
  x($), dt($, (P) => n = P, () => n), q((P, Y, ye, ae, Ne, Be, Q, Se, je) => {
    be = Ge($, 1, "os-root", null, be, { "os-taskbar-revealed": s(o) }), K($, "data-theme", r().prefs.theme), K($, "data-wallpaper", s(c)), K($, "data-reduce-motion", P), K($, "data-taskbar-autohide", Y), K($, "data-taskbar-mode", r().prefs.taskbarMode), K($, "data-taskbar-liquid", ye), K($, "data-taskbar-icons", r().prefs.taskbarIconSize), K($, "data-taskbar-drag-transparent", ae), K($, "data-island-topbar", Ne), K($, "data-desktop-icons", Be), K($, "data-monochrome-icons", Q), K($, "data-monochrome-tint", Se), ln($, je), V = Ge(z, 1, "os-toast", null, V, {
      visible: r().toast.visible,
      "os-toast-error": r().toast.tone === "error"
    }), F(ge, r().toast.message);
  }, [
    () => String(r().prefs.reduceMotion || !r().prefs.animations),
    () => String(r().prefs.taskbarAutoHide),
    () => String(r().prefs.taskbarLiquidGlass),
    () => String(r().prefs.taskbarDragTransparent),
    () => String(r().prefs.taskbarMode === "floating" && r().prefs.islandTopBar),
    () => String(r().prefs.showDesktopIcons),
    () => String(r().prefs.monochromeIcons),
    () => String(r().prefs.monochromeIcons && r().prefs.monochromeIconTint),
    () => `--taskbar-alpha:${Math.max(0.1, 1 - r().taskbarTransparencyEffective / 100)};--topbar-alpha:${Math.max(0.1, 1 - r().prefs.topBarTransparency / 100)};--accent:${r().prefs.accentColor};--ui-scale:${r().uiScale};--font-scale:${r().prefs.fontScale / 100};--app-corner-radius:${Math.max(0, Math.min(24, Number(r().prefs.appCornerRadius) || 0))}px;--app-icon-radius:${Math.max(0, Math.min(50, Math.round(Number(r().prefs.appIconRadius) || 0)))}%;--app-icon-size:${Math.max(24, Math.min(64, Math.round(Number(r().prefs.appIconSize) || 38)))}px;--mono-icon-hue:${h(r().prefs.monochromeIconColor)}deg;--wallpaper-image:${Ux(r().prefs.wallpaper)}`
  ]), lr("pointerdown", $, u, !0), M("pointermove", $, p), lr("pointerleave", $, () => {
    w(o, !1);
  }), M("keydown", $, Re), M("contextmenu", $, (P) => {
    r().lock.visible && P.preventDefault();
  }), M("contextmenu", Ae, d), C(e, $), Tt();
}
Qt([
  "pointermove",
  "keydown",
  "contextmenu"
]);
function pT(e) {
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
function yT(e = {}) {
  const t = new qx(e);
  t.startClock();
  const r = document.querySelector("#app") || document.body;
  document.documentElement.classList.add("os-desktop-active");
  let n = null;
  try {
    r.replaceChildren(), n = nu(fT, {
      target: r,
      props: { controller: t }
    });
  } catch (i) {
    throw console.error("[HummingOS] The desktop could not be mounted", i), i;
  }
  return pT(t), {
    controller: t,
    destroy() {
      try {
        n && wp(n);
      } catch {
      }
      t.destroy(), document.documentElement.classList.remove("os-desktop-active");
    }
  };
}
export {
  qx as DesktopController,
  yT as startDesktop
};
