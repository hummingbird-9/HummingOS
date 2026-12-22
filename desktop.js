var ua = Array.isArray, Up = Array.prototype.indexOf, qi = Array.prototype.includes, So = Array.from, gu = Object.keys, cc = Object.defineProperty, Br = Object.getOwnPropertyDescriptor, Zp = Object.getOwnPropertyDescriptors, wu = Object.prototype, qp = Array.prototype, Wf = Object.getPrototypeOf, Sl = Object.isExtensible, Gp = Object.prototype.hasOwnProperty, Vp = () => {
};
function Kp(e) {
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
var oA = 1 << 24, gr = 2048, nr = 4096, uc = 8192, Zf = 16384, qf = 32768, xl = 1 << 25, xo = 65536, Jp = 1 << 17, Gi = 1 << 19, hn = 1 << 28, lA = 1 << 20, bu = 1 << 21, fc = 1 << 22, mn = 1 << 23, Yp = 1 << 27, Dn = 1 << 26, fi = /* @__PURE__ */ Symbol("$state"), Gf = /* @__PURE__ */ Symbol("component"), Vf = /* @__PURE__ */ Symbol("legacy props"), Xp = /* @__PURE__ */ Symbol("proxy path"), Kf = /* @__PURE__ */ Symbol("attributes"), Al = /* @__PURE__ */ Symbol("class"), El = /* @__PURE__ */ Symbol("style"), Tl = /* @__PURE__ */ Symbol("text"), Fs = /* @__PURE__ */ Symbol("form reset"), Il = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Qp = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var em = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Ln = {}, zt = /* @__PURE__ */ Symbol("uninitialized");
function tm(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Ao(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function rm(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function nm(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var Ne = !1;
function Gr(e) {
  Ne = e;
}
var dc = !1;
function Ka(e) {
  dc = e;
}
var Be;
function Ut(e) {
  if (e === null)
    throw Ao(), Ln;
  return Be = e;
}
function fa() {
  return Ut(/* @__PURE__ */ en(Be));
}
function k(e) {
  if (Ne) {
    if (/* @__PURE__ */ en(Be) !== null)
      throw Ao(), Ln;
    Be = e;
  }
}
function Yr(e = 1) {
  if (Ne) {
    for (var t = e, r = Be; t--; ) r = /* @__PURE__ */ en(r);
    Be = r;
  }
}
function Ja(e = !0) {
  for (var t = 0, r = Be; ; ) {
    if (zr(r) === 8) {
      var n = ki(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ en(r);
    e && xc(r), r = i;
  }
}
function hc(e) {
  if (!e || zr(e) !== 8)
    throw Ao(), Ln;
  return ki(e) ?? "";
}
function Jf(e) {
  return e === this.v;
}
function im(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Yf(e) {
  return !im(e, this.v);
}
function pc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function mc(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function sm(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function am(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function om(e) {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function lm(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function cm(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function um(e) {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Xf(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function fm(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function dm(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function hm(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function pm(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function mm(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var ui = [];
function Qf() {
  var e = ui;
  ui = [], Kp(e);
}
function fn(e) {
  if (ui.length === 0 && !$s) {
    var t = ui;
    queueMicrotask(() => {
      t === ui && Qf();
    });
  }
  ui.push(e);
}
function vm() {
  for (; ui.length > 0; ) Qf();
}
var gm = ~(gr | nr);
function Mt(e, t) {
  e.f = e.f & gm | t;
}
function da(e) {
  (e.f & 512) !== 0 || e.edges === null ? Mt(e, 0) : Mt(e, nr);
}
function wm(e) {
  let t = e.p;
  for (; t !== null && t.c === null; ) t = t.p;
  return t?.c ?? null;
}
function bm(e, t) {
  return e === null && pc({ name: t }), e.c ??= new Map(wm(e) || void 0);
}
var Lt = null;
function Fi(e) {
  Lt = e;
}
function _m(e, t) {
  const r = bm(Lt, "setContext");
  if (0)
    var n;
  return r.set(e, t), t;
}
function _t(e, t = !1, r) {
  Lt = {
    p: Lt,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: Fe,
    l: null
  };
}
function yt(e) {
  var t = Lt, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) pd(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Lt = t.p, vc(e);
}
function vc(e = {}) {
  return cc(e, Gf, { value: !0 }), e;
}
function Vi() {
  return !0;
}
var ie = null;
function ym(e, t, r, n) {
  var i = Fe, s = t.map(Vi() ? ea : gc);
  {
    n(s);
    return;
  }
  var a = e.filter((f) => !f.settled);
  if (a.length > 0) {
    var o = km(Ne || dc), c = ed();
    (a.length === 1 ? a[0].promise : Promise.all(a.map((f) => f.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        o(a[0].run.get_batch());
        try {
          u();
        } catch (f) {
          Ur(f, i);
        } finally {
          Ol();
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
      var f = r.map((h) => /* @__PURE__ */ Am(h)), d = null;
      ha(() => {
        for (var h of f) if (Em(h)) {
          l(h);
          return;
        }
        d !== null ? De.revalidate_branch(d) : d = sr(() => {
          try {
            n([...s, ...f]);
          } catch (p) {
            Ur(p, i);
          }
        });
      }, xo);
    }
  }
}
function km(e = !1) {
  var t = Fe, r = je, n = Lt, i = De, s = null;
  if (0) var a;
  return function(c = i) {
    Xr(t), wr(r), Fi(n), Ka(e), c !== null && (t.f & 16384) === 0 && hr(c).activate();
  };
}
var Sm = !1;
function Ol(e = !0) {
  Sm = !1, Ka(!1), Xr(null), wr(null), Fi(null), e && De?.deactivate();
}
var xm = null;
function ed() {
  var e = Fe, t = e.b, r = hr(De);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), hr(r).decrement(e);
  };
}
function hr(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function ea(e) {
  var t = 2 | gr;
  return Fe !== null && (Fe.f |= Gi), {
    ctx: Lt,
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
    parent: Fe,
    ac: null
  };
}
var kn = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Am(e, t, r, n) {
  var i = ta(zt);
  i.f |= fc;
  var s = /* @__PURE__ */ new Set(), a = xm, o = a && De, c = a && [];
  function u(f = !1) {
    var d = c;
    if (d !== null) {
      c = f ? null : [], f && (o = null);
      for (const h of d) h();
    }
  }
  return wv(() => {
    var f = Fe, d = Uf();
    try {
      var h = e();
      if (h === zt) return;
      var p = Promise.resolve(h), m = Jt?.signal;
      p.then((S) => {
        Ol(), m?.aborted || d.resolve(S);
      }, (S) => {
        Ol(), !(m?.aborted || S === Il && a === null) && d.reject(S === Il ? kn : S);
      });
    } catch (S) {
      d.reject(S);
    }
    var w = De, v = ed();
    w.async_deriveds?.get(f)?.reject(kn), s.add(d), (w.async_deriveds ??= /* @__PURE__ */ new Map()).set(f, d);
    const y = (S, _ = void 0) => {
      if (c !== null && _ !== kn && (o ??= w, hr(w) !== hr(o))) {
        c.push(() => {
          var A = (f.f & 16384) !== 0 || (w.linked ? w.async_deriveds?.get(f) !== d : !hr(w).linked);
          y(S, A ? kn : _);
        });
        return;
      }
      if (v(), s.delete(d), _) {
        if (c !== null && o !== null && (s.size > 0 || _ === kn) && hr(o) === hr(w) && hr(w).async_deriveds?.get(f) === d) {
          o = null, u();
          return;
        } else if (_ === kn) return;
      }
      var T = i.equals(S) && !_ && (i.f & 8388608) === 0;
      hr(w).capture(i, _ ?? S, T, !!_), a !== null && (a.switch(w), a.continued.push(() => u(!0)), a = null), n?.(_), n = void 0;
    };
    d.promise.then(y, (S) => y(null, S || "unknown"));
  }), Ec(() => {
    n?.(kn), n = void 0;
    for (const f of s) f.reject(kn);
    c !== null && queueMicrotask(() => u(!0));
  }), i;
}
function Em(e) {
  return (Ze?.get(e) ?? e).v === zt;
}
// @__NO_SIDE_EFFECTS__
function ye(e) {
  const t = /* @__PURE__ */ ea(e);
  return kd(t), t;
}
// @__NO_SIDE_EFFECTS__
function gc(e) {
  const t = /* @__PURE__ */ ea(e);
  return t.equals = Yf, t;
}
function Tm(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) Zt(t[r]);
  }
}
function Eo(e) {
  var t = Fe, r = e.parent;
  if (!Cr && r !== null && e.v !== zt && (r.f & 24576) !== 0)
    return tm(), da(e), e.v;
  Xr(r);
  var n = jm;
  try {
    return Tm(e), Id(e);
  } finally {
    Xr(t);
  }
}
function Ya(e) {
  var t = e;
  if (Co(t)) {
    var r = Ot?.records, n = r?.get(t), i = n === void 0 ? null : Nc(t);
    if (n !== void 0 && sa(n.deps, n.dv, i)) {
      if (Rn(i)) return;
      r.delete(t), Md(t, n);
    } else Eo(t);
  }
}
function Xa(e) {
  return e;
  var t, r, n, i, s, a, o, c, u;
}
function Im(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), Cc(t), t.fn !== null && (t.teardown = Vp), Dc(t), Ic(t));
}
function td(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && aa(t);
}
var jt = null, ai = null, De = null, Oa = null, It = null;
function Pl(e) {
  It = e;
}
function Qa(e) {
  var t = It = {
    reverted_values: new Map(It?.reverted_values),
    derived_cache: null,
    parent: It
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function wc(e, t) {
  for (var r = It; r !== null; r = r.parent) {
    var n = r.reverted_values;
    if (t !== void 0) {
      var i = n.get(e);
      if (i === void 0 || i.v === Ms(e)) continue;
      n.set(t, {
        v: t.v,
        wv: zo(),
        e: !1,
        assigned: !1
      });
    }
    n.delete(e), r.derived_cache?.clear();
  }
}
var Ze = null;
function Ms(e) {
  return (Ze?.get(e) ?? e).v;
}
var On = null, Ot = null, Ml = null, Om = /* @__PURE__ */ new Set(), Pm = /* @__PURE__ */ new Set(), $s = !1, Hs = null, js = null, _u = 0, Ba = 0;
function bc() {
  return ++Ba;
}
var Mm = 1, Qo = null, yu = 0, Nl = [], eo = [];
function Nm(e) {
  for (let t = eo.length - 1; t >= 0; t--) e.wv >= eo[t] && Nl[t].push(e);
}
var pn = class zl {
  id = Mm++;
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
    ai === null ? jt = ai = this : (ai.next = this, this.prev = ai), ai = this;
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
      (n & 24576) === 0 && !this.#d(r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, nr), this.revalidate_branch(r));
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
    if (De = Oa = this, this.#e !== null && this.#a.length > 0) {
      for (const S of this.#a) {
        var t = this.#e.get(S) ?? 0;
        t <= 1 ? this.#e.delete(S) : this.#e.set(S, t - 1);
      }
      this.#a.length = 0;
    }
    if (It?.derived_cache?.clear(), this.started = !0, Qo = this.id, this.#s !== null) {
      for (const [S, _] of this.#s) this.#k(S, _);
      this.#s.clear();
    }
    this.activate();
    for (var r = Hs = [], n = [], i = js = [], s = yu + 1; this.#n.length > 0; ) {
      _u++ > 1e3 && (this.#g(), zm());
      var a = ++yu, o = this.#m(a);
      Nl.push(o), eo.push(a);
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
          for (const T of this.#n) Mt(T, 0);
          for (const T of i) Mt(T, 0);
        }
        this.#n = [];
        for (const T of o) id(T, 0);
        throw _ || this.discard(), S;
      } finally {
        Nl.pop(), eo.pop();
      }
      if (this.#n.length > 0) {
        for (const S of n) this.#n.push(S);
        for (const S of r) this.#n.push(S);
        n.length = 0, r.length = 0;
      }
    }
    if (De = null, i.length > 0) {
      var u = zl.ensure();
      for (const S of i) (S.f & 6144) !== 0 && u.schedule(S, nr);
    }
    if (Hs = null, js = null, this.merge_requests !== null && this.merge_requests.size > 0) {
      const S = Array.from(this.merge_requests, hr).filter((_) => _ !== this && _.linked && !_.is_fork).sort((_, T) => _.id - T.id);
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
    var m = Pa, w = Di;
    try {
      Pa = !0;
      var v = ku(n);
      ku(r, v);
    } finally {
      Pa = m, Di = w;
    }
    this.#i?.resolve();
    var y = De;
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
            (s & 6144) === 0 && Mt(c, nr), r.add(c);
            continue;
          }
          var a = c;
          n.has(a) || (n.add(a), (s & 155648) === 0 && !this.is_skipped(a) && this.schedule(a, nr));
        }
    }
  }
  #p(t, r, n, i) {
    t.wv = i - 1;
    for (var s = t.first; s !== null; ) {
      var a = s.f, o = (a & 96) !== 0;
      if (!(o && s.wv < i || (a & 139264) !== 0 || this.#d(s)) && s.fn !== null) {
        o ? (a & 64) !== 0 && (s.wv = i - 1) : (a & 4) !== 0 ? r.push(s) : (a & 1048576) !== 0 ? n.push(s) : Co(s) && aa(s);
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
      (this.records ??= /* @__PURE__ */ new Map()).set(i, s), t.records?.delete(i), io(i, r);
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
      var n = t[r], i = n.f & (gr | nr);
      i !== 0 && (this.#y(n, n.dv === null ? nr : i), Mt(n, 0));
    }
  }
  capture(t, r, n, i = !1, s = null) {
    var a = this.previous.get(t), o = Dm(this, t);
    a === void 0 && (a = o?.previous.get(t), a === void 0 && (t.v !== zt || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & mn) !== 0,
      assigned: (t.f & Dn) !== 0
    }), a !== void 0 && this.previous.set(t, a)), Cr ? wc(t) : a !== void 0 && (It?.reverted_values.set(t, a), It?.derived_cache?.clear());
    var c = {
      v: r,
      wv: n ? t.wv : zo(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & fc) !== 0
    };
    this.current.set(t, c), Pa && (Di ??= /* @__PURE__ */ new Set()).add(t), Ze?.set(t, c), n && No(), On?.delete(t), !this.is_fork && o !== null && o.previous.set(t, c), !this.is_fork && !n && o === null && Lm(t, c), n || (Ba++, this.mark(t, gr, s));
  }
  deactivate() {
    De = Oa = Ot = null;
  }
  flush() {
    var t = Qa(this.previous);
    try {
      this.#c();
    } finally {
      _u = 0, Ml = null, Hs = null, js = null, It = t.parent, this.deactivate();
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
          i && t ? s.discard() : r.length > 0 && (s.#v(r), Om.add(s));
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
    (this.#t ??= /* @__PURE__ */ new Map()).set(t, Pn?.size ? Pn : null);
  }
  ondiscard(t) {
    (this.#r ??= /* @__PURE__ */ new Map()).set(t, Pn?.size ? Pn : null);
  }
  #A(t) {
    t === null || t.size === 0 || (Si(() => {
      for (const [n, i] of t) {
        if (i === null) {
          n(this);
          continue;
        }
        var r = Qa();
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
    if (De === null) {
      const t = De = new zl();
      Oa === null && !$s && fn(() => {
        t.started || t.flush();
      });
    }
    return De;
  }
  activate() {
    De = this, Ot = this, Qo !== this.id && (Qo = null);
  }
  with_view(t) {
    return Ot === this ? t() : $m(() => (this.activate(), t()));
  }
  get_record(t) {
    var r = this.records?.get(t);
    return r;
    var n;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null)
      for (var s = Vi(), a = i.length, o = 0; o < a; o++) {
        var c = i[o], u = c.f;
        if (!(!s && c === Fe)) {
          var f = (u & gr) === 0;
          if (pv && (u & 131072) !== 0) {
            if (!this.is_fork) {
              f && Mt(c, r);
              var d = c;
              to.size === 0 && fn(Rm), to.set(d, this);
            }
          } else if ((u & 2) !== 0) {
            f && Mt(c, r);
            var h = c;
            On?.delete(h), h.mv !== Ba && (h.mv = Ba, this.mark(h, nr, n));
          } else if (f) {
            var p = c;
            (u & 16) !== 0 && cn !== null && (Mt(p, r), cn.add(p)), n !== null ? (Mt(p, r), n.push(p)) : this.schedule(p, r);
          }
        }
      }
  }
  schedule(t, r) {
    if (Ml = t, Oa === this || !this.started && !this.is_fork && t === je) {
      this.#k(t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && Ot === null) {
      this.#k(t, r);
      return;
    }
    (t.f & 2097152) === 0 && (r = nr), this.#y(t, r);
  }
  #k(t, r) {
    (t.f & 2048) === 0 && Mt(t, r), this.#n.push(t);
  }
  #E(t = !1) {
    var r = this.records;
    if (r !== null) {
      this.records = null;
      for (const [i, s] of r) {
        if ((i.f & 16386) === 0) {
          var n = !1;
          t && !n && Md(i, s), zv(i);
        }
        io(i, s);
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
      t === null ? jt = r : t.next = r, r === null ? ai = t : r.prev = t, this.linked = !1, this.#E();
    }
  }
};
function _c(e) {
  return rd(e);
}
function rd(e) {
  var t = $s, r = Ot !== De ? Ot : null;
  $s = !0;
  try {
    var n;
    for (e && (rd(), n = e()); ; ) {
      if (vm(), De === null) return n;
      De.flush();
    }
  } finally {
    $s = t, Ot = r;
  }
}
function zm() {
  if (0) {
    var e;
    for (const r of De.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    cm();
  } catch (r) {
    Ur(r, Ml);
  }
}
var Pa = !1, Di = null, cn = null, Pn = null;
function Cm(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function ku(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && !De?.is_skipped(i) && !Cm(i) && Co(i)) {
      cn = /* @__PURE__ */ new Set();
      var s = ia;
      if (aa(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Po(i), cn?.size > 0) {
        var a = It;
        t !== null && Qa(t);
        var o = Pn;
        Pn = new Map(t);
        try {
          for (const u of cn) {
            if ((u.f & 24576) !== 0 || De?.is_skipped(u)) continue;
            const f = [u];
            let d = u.parent;
            for (; d !== null; )
              cn.has(d) && (cn.delete(d), f.push(d)), d = d.parent;
            for (let h = f.length - 1; h >= 0; h--) {
              const p = f[h];
              (p.f & 24576) !== 0 || De?.is_skipped(p) || aa(p);
            }
          }
        } finally {
          Pn = o, cn?.clear(), It = a;
        }
      }
      if (ia !== s && De !== null && Di !== null) for (const u of Di) {
        var c = De.current.get(u);
        c !== void 0 && c.wv > s && (t ??= /* @__PURE__ */ new Map()).set(u, c);
      }
    }
    Di?.clear();
  }
  return cn = null, t;
}
function Dm(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function Lm(e, t) {
  No(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | mn : e.f & ~mn, (e.f & 2) !== 0 && (e.f |= Dn, da(e));
}
var to = /* @__PURE__ */ new Map(), nd = !1, Su = null;
function Rm() {
  _c(() => {
    const t = to;
    to = /* @__PURE__ */ new Map();
    for (const [r, n] of t) {
      const i = Fm.get(r);
      (r.f & 16384) === 0 && ((r.f & 10240) === 0 && ((r.f & 4096) === 0 && Mt(r, nr), Co(r) === !1) || Wm(i));
    }
  });
}
var Fm = /* @__PURE__ */ new WeakMap(), To = !1;
function $m(e) {
  var t = Ze, r = On, n = Ot;
  Ot = null;
  try {
    return e();
  } finally {
    Ot = n;
  }
}
function id(e, t) {
  if (!(t !== 0 && (e.f & 32) !== 0 && e.wv < t)) {
    Mt(e, 0);
    for (var r = e.first; r !== null; )
      id(r, t), r = r.next;
  }
}
function xu(e, t) {
  return e.label = t, Hm(e.v, t), e;
}
function Hm(e, t) {
  var r;
  try {
    r = e?.[Xp];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var jm = /* @__PURE__ */ new Set();
function ta(e, t) {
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
  const r = ta(e, t);
  return kd(r), r;
}
// @__NO_SIDE_EFFECTS__
function sd(e, t = !1, r = !0) {
  const n = ta(e);
  return t || (n.equals = Yf), n;
}
function Bs(e) {
  if (je !== null) {
    var t = Su && je === Su ? Jp : je.f;
    ((t & 131072) !== 0 || !Vr && (t & 4194322) !== 0) && Vi() && (Kr === null || !Kr.has(e)) && pm();
  }
}
function b(e, t, r = !1) {
  return Bs(e), Tn(e, t, r);
}
function Tn(e, t, r = !1) {
  let n = r ? We(t) : t;
  return ra(e, n, js);
}
function Bm(e, t) {
  return Bs(e), ra(e, t, js);
}
function ra(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = Ze?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = pn.ensure();
    (e.f & 67110914) === 2050 && Eo(e), s.capture(e, t, n, !1, r), Vi() && Fe !== null && (Fe.f & 6240) === 0 && xv(e);
  } else Cr && wc(e);
  return t;
}
function Wm(e) {
  Bm(e, e.v + 1);
}
function Au(e) {
  Tn(e, e.v + 1);
}
var Um = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function Eu(e) {
  return ((Cr && !To && e.wv <= Mo ? It?.reverted_values.get(e) : void 0) ?? Ze?.get(e) ?? e).v;
}
function We(e) {
  if (typeof e != "object" || e === null || fi in e || Gf in e) return e;
  const t = Wf(e);
  if (t !== wu && t !== qp) return e;
  var r = /* @__PURE__ */ new Map(), n = ua(e), i = /* @__PURE__ */ U(0), s = null, a = di, o = (p) => {
    if (di === a) return p();
    var m = je, w = di;
    wr(null), Pu(a);
    var v = p();
    return wr(m), Pu(w), v;
  }, c = e;
  n && r.set("length", /* @__PURE__ */ U(e.length, s));
  var u = "";
  let f = !1;
  function d(p) {
    if (!f) {
      f = !0, u = p, xu(i, `${u} version`);
      for (const [m, w] of r) xu(w, Zm(u, m));
      f = !1;
    }
  }
  var h = (p, m) => o(() => {
    var w = m?.writable ? m.value : zt, v = /* @__PURE__ */ U(w, s);
    try {
      v.v = We(w);
    } catch {
    }
    return v;
  });
  return new Proxy(c, {
    defineProperty(p, m, w) {
      (!("value" in w) || w.configurable === !1 || w.enumerable === !1 || w.writable === !1) && dm(), Bs(i);
      var v = r.get(m);
      return v === void 0 ? o(() => {
        var y = /* @__PURE__ */ U(w.value, s);
        return r.set(m, y), y;
      }) : Tn(v, w.value, !0), !0;
    },
    deleteProperty(p, m) {
      Bs(i);
      var w = r.get(m);
      if (w === void 0) {
        var v = Br(p, m);
        if (v === void 0) return !0;
        w = h(m, v), r.set(m, w);
      } else if (Ms(w) === zt)
        return Cr && wc(w, i), !0;
      return Tn(w, zt), Au(i), !0;
    },
    get(p, m, w) {
      if (m === fi) return e;
      var v = r.get(m);
      if (v === void 0) {
        var y = m in p, S = y ? Br(p, m) : void 0;
        (!y || S?.writable || !S && je !== null) && (v = o(() => {
          var T = S ? We(p[m]) : zt, A = /* @__PURE__ */ U(T, s);
          return A;
        }), r.set(m, v));
      }
      if (v !== void 0) {
        var _ = l(v);
        return _ !== zt ? _ : Reflect.get(t, m, w);
      }
      return Reflect.get(p, m, w);
    },
    getOwnPropertyDescriptor(p, m) {
      this.has?.(p, m);
      var w = Reflect.getOwnPropertyDescriptor(p, m), v = r.get(m);
      if (v === void 0 && w === void 0 && je !== null && (v = h(m, w), r.set(m, v)), v !== void 0) {
        var y = l(v);
        if (y === zt) return;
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
      if (m === fi) return !0;
      var w = r.get(m), v = w === void 0 && Reflect.has(p, m);
      return w !== void 0 || (Fe !== null || je !== null) && (!v || Br(p, m)?.writable) ? (w === void 0 && (w = o(() => {
        var y = v ? We(p[m]) : zt, S = /* @__PURE__ */ U(y, s);
        return S;
      }), r.set(m, w)), l(w) !== zt || m in t) : v;
    },
    set(p, m, w, v) {
      Bs(i);
      var y = r.get(m), S = Br(p, m), _ = y === void 0 ? S !== void 0 : Ms(y) !== zt;
      if (!_ && S === void 0 && m in p && (!(Br(t, m) ?? Br(wu, m))?.writable || !Sl(p)))
        return !0;
      if (n && m === "length") for (var T = w; T < Ms(y); T += 1) {
        var A = r.get(T + "");
        A === void 0 && T in p && (A = h(T + "", Br(p, T)), r.set(T + "", A)), A !== void 0 && Tn(A, zt);
      }
      if (y === void 0)
        (!_ || S?.writable) && (y = h(m, S), Tn(y, We(w)), r.set(m, y));
      else {
        var O = o(() => We(w));
        Tn(y, O);
      }
      if (S?.set && S.set.call(v, w), !_) {
        if (n && typeof m == "string") {
          var I = r.get("length"), j = Number(m);
          Number.isInteger(j) && j >= Ms(I) && Tn(I, j + 1);
        }
        Au(i);
      }
      return !0;
    },
    ownKeys(p) {
      l(i);
      var m = Reflect.ownKeys(p).filter((y) => {
        var S = r.get(y);
        return S === void 0 || Eu(S) !== zt;
      });
      for (var [w, v] of r) Eu(v) !== zt && !Gp.call(p, w) && m.push(w);
      return m;
    },
    setPrototypeOf() {
      hm();
    }
  });
}
function Zm(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : Um.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
function Cl(e) {
  try {
    if (e !== null && typeof e == "object" && fi in e) return e[fi];
  } catch {
  }
  return e;
}
function ad(e, t) {
  return Object.is(Cl(e), Cl(t));
}
var Tu, qm, od = Xf, ld = Xf;
function Gm() {
  if (Tu === void 0) {
    Tu = window, qm = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    od = Br(t, "firstChild").get, ld = Br(t, "nextSibling").get, Sl(e) && (e[Al] = void 0, e[Kf] = null, e[El] = void 0, e.__e = void 0), Sl(r) && (r[Tl] = void 0);
  }
}
function Vm(e) {
  return ie ? ie.createText(e) : document.createTextNode(e);
}
function na() {
  return ie ? ie.createText("") : document.createTextNode("");
}
function vi() {
  return ie ? ie.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function vn(e) {
  return ie ? ie.getFirstChild(e) : od.call(e);
}
// @__NO_SIDE_EFFECTS__
function en(e) {
  return ie ? ie.getNextSibling(e) : ld.call(e);
}
function x(e, t) {
  if (!Ne) return /* @__PURE__ */ vn(e);
  var r = /* @__PURE__ */ vn(Be);
  if (r === null) r = Or(Be, na());
  else if (t && zr(r) !== 3) {
    var n = na();
    return Zn(r, n), Ut(n), n;
  }
  return t && Io(r), Ut(r), r;
}
function Ct(e, t = !1) {
  if (!Ne) {
    var r = /* @__PURE__ */ vn(e);
    return Jm(r) && ki(r) === "" ? /* @__PURE__ */ en(r) : r;
  }
  if (t) {
    if (zr(Be) !== 3) {
      var n = na();
      return Be && Zn(Be, n), Ut(n), n;
    }
    Io(Be);
  }
  return Be;
}
function z(e, t = !1) {
  if (!Ne) return /* @__PURE__ */ vn(e);
  var r = x(e, t);
  return k(e), r;
}
function g(e, t = 1, r = !1) {
  let n = Ne ? Be : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ en(n);
  if (!Ne) return n;
  if (r) {
    if (zr(n) !== 3) {
      var s = na();
      return n === null ? i && Ym(i, s) : Zn(n, s), Ut(s), s;
    }
    Io(n);
  }
  return Ut(n), n;
}
function yc(e) {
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
  return Pn === null ? !1 : (Fe.f & qf) !== 0;
}
function ud(e, t, r) {
  return ie ? ie.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function gi() {
  return ie ? ie.createFragment() : document.createDocumentFragment();
}
function Km(e = "") {
  return ie ? ie.createComment(e) : document.createComment(e);
}
function kc(e, t, r = "") {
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
function Io(e) {
  if (ie || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && zr(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Jm(e) {
  return ie ? !!e && zr(e) === 8 : e instanceof Comment;
}
function zr(e) {
  if (e != null) {
    if (ie) {
      const t = ie.getNodeType(e);
      return em[t];
    }
    return e.nodeType;
  }
}
function Sc(e) {
  return ie ? "" : e.nodeName;
}
function fd(e) {
  return ie ? ie.getLastChild(e) : e.lastChild;
}
function dd(e) {
  return ie ? ie.getParent(e) : e.parentNode;
}
function Or(e, t) {
  return ie ? (ie.insert(e, t, null), t) : e.appendChild(t);
}
function Zn(e, t) {
  if (ie) {
    var r = ie.getParent(e);
    ie.insert(r, t, e);
    return;
  }
  e.before(t);
}
function Ym(e, t) {
  if (ie) {
    var r = ie.getParent(e), n = ie.getNextSibling(e);
    ie.insert(r, t, n);
    return;
  }
  e.after(t);
}
function xc(e) {
  if (ie) {
    ie.remove(e);
    return;
  }
  e.remove();
}
function Xm(e, t) {
  return ie ? (ie.remove(t), t) : e.removeChild(t);
}
function Qm(e, t) {
  if (ie) {
    ie.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function ki(e) {
  return ie ? ie.getText(e) : e.nodeValue;
}
function Ac(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function ev(e, t) {
  if (ie) {
    Ac(ie, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function tv(e, t) {
  if (ie) {
    Ac(ie, e, "checked", t);
    return;
  }
  e.checked = t;
}
function Oo(e, t) {
  return ie ? ie.getAttribute(e, t) : e.getAttribute(t);
}
function $i(e, t) {
  if (ie) {
    ie.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function Dl(e, t) {
  return ie ? ie.hasAttribute(e, t) : e.hasAttribute(t);
}
function rv(e, t) {
  ie && mc({ operation: "innerHTML" }), e.innerHTML = t;
}
function nv(e, t) {
  return ie && mc({ operation: "importNode" }), document.importNode(e, t);
}
function hd(e, t, r, n) {
  if (ie) {
    ie.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function iv(e, t, r, n) {
  if (ie) {
    ie.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function sv(e, t) {
  return ie && mc({ operation: "dispatchEvent" }), e.dispatchEvent(t);
}
function av(e, t, r, n) {
  e.style.setProperty(t, r, n);
}
function ov(e, t) {
  e.style.removeProperty(t);
}
function lv(e, t) {
  if (ie) {
    ie.setAttribute(e, "style", t);
    return;
  }
  e.style.cssText = t;
}
function cv(e, t, r) {
  e.classList.toggle(t, r);
}
function uv(e) {
  var t = Fe;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Ur(e, t);
}
function Ur(e, t) {
  if (e === Ln) throw e;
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
function fv(e) {
  Fe === null && (je === null && lm({ rune: e }), om()), Cr && am({ rune: e });
}
function dv(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function tn(e, t) {
  var r = Fe;
  r !== null && (r.f & 8192) !== 0 && (e |= uc);
  var n = {
    ctx: Lt,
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
    r: ie
  }, i = n;
  if ((e & 4) !== 0)
    Hs !== null ? Hs.push(n) : pn.ensure().schedule(n, gr);
  else if (t !== null) {
    try {
      aa(n);
    } catch (a) {
      throw Zt(n), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= xo));
  }
  if (i !== null && (i.parent = r, r !== null && dv(i, r), je !== null && (je.f & 2) !== 0 && (e & 64) === 0)) {
    var s = je;
    (s.effects ??= []).push(i);
  }
  return n;
}
function hv() {
  return je !== null && !Vr;
}
function Ec(e) {
  const t = tn(0, null);
  return Mt(t, 0), t.teardown = e, t;
}
function qt(e) {
  fv("$effect");
  var t = Fe.f;
  if (!je && (t & 32) !== 0 && Lt !== null && !Lt.i) {
    var r = Lt;
    (r.e ??= []).push(e);
  } else return pd(e);
}
function pd(e) {
  return tn(4, e);
}
var pv = !1;
function mv(e) {
  pn.ensure();
  const t = tn(64 | Gi, e);
  return () => {
    Zt(t);
  };
}
function vv(e) {
  pn.ensure();
  const t = tn(64 | Gi, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? Hi(t, () => {
      Zt(t), n(void 0);
    }) : (Zt(t), n(void 0));
  });
}
function gv(e) {
  return tn(4, e);
}
function wv(e) {
  return tn(fc | Gi, e);
}
function Tc(e, t = 0) {
  return tn(t, e);
}
function K(e, t = [], r = [], n = []) {
  ym(n, t, r, (i) => {
    tn(0, () => {
      e(...i.map(l));
    });
  });
}
function ha(e, t = 0) {
  var r = tn(16 | t, e);
  return r;
}
function sr(e) {
  return tn(32 | Gi, e);
}
function md(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = Cr, n = Mo, i = It, s = je;
    Ou(!0), wr(null);
    try {
      t.call(null);
    } catch (a) {
      Ur(a, e.parent);
    } finally {
      Ou(r, n), Pl(i), wr(s);
    }
  }
}
function Ic(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    Cc(n);
    var i = n.next;
    (n.f & 64) !== 0 ? (r !== null && Po(n), vd(n)) : Zt(n, t), n = i;
  }
}
function bv(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 64) !== 0 ? (Po(t), vd(t)) : (t.f & 32) === 0 && Zt(t), t = r;
  }
}
function vd(e) {
  e.parent = e.prev = e.next = null, Nm(e);
}
function Zt(e, t = !0) {
  var r = !1, n = null;
  t && e.nodes !== null && e.nodes.end !== null && (_v(e.nodes.start, e.nodes.end), r = !0), e.f |= xl, Ic(e, t && !r), Dc(e);
  var i = e.nodes && e.nodes.t;
  if (i !== null) for (const a of i) a.stop();
  md(e), e.f ^= xl, e.f |= Zf;
  var s = e.parent;
  s !== null && s.first !== null && Po(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function _v(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ en(e);
    xc(e), e = r;
  }
}
function Po(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function Hi(e, t, r = !0) {
  var n = [];
  e.f |= 256, gd(e, n, !0);
  var i = () => {
    r && Zt(e), t && t();
  }, s = n.length;
  if (s > 0) {
    var a = It, o = () => {
      if (!--s) {
        var u = It;
        try {
          a && (a.derived_cache?.clear(), Pl(a)), i();
        } finally {
          a && Pl(u);
        }
      }
    };
    for (var c of n) c.out(o);
  } else i();
}
function gd(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= uc;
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
function Mn(e) {
  if ((e.f & 8448) !== 0) {
    var t = (e.f & hn) === 0;
    t && (e.f &= -257), wd(e, !0, t);
  }
}
function wd(e, t, r) {
  e.f &= ~uc;
  var n = !1;
  ((e.f & 6144) !== 0 || n) && pn.ensure().schedule(e, nr);
  for (var i = e.first; i !== null; ) {
    var s = i.next, a = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
    (i.f & 268435776) === 0 && wd(i, a ? t : !1, r), i = s;
  }
  var o = e.nodes && e.nodes.t;
  if (r && o !== null)
    for (const c of o) (c.is_global || t) && c.in();
}
function Oc(e, t) {
  if (e.nodes)
    for (var r = null, n = e.nodes.start, i = e.nodes.end; n !== null; ) {
      var s = n === i ? null : /* @__PURE__ */ en(n);
      Or(t, n), n = s;
    }
}
var yv = null;
function kv(e) {
  Ne && /* @__PURE__ */ vn(e) !== null && yc(e);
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
        for (const i of n) i[Fs]?.();
      }
    });
  }, { capture: !0 }));
}
function ro(e) {
  var t = je, r = Fe;
  wr(null), Xr(null);
  try {
    return e();
  } finally {
    wr(t), Xr(r);
  }
}
function Sv(e, t, r, n = r) {
  e.addEventListener(t, () => ro(r));
  const i = e[Fs];
  i ? e[Fs] = () => {
    i(), n(!0);
  } : e[Fs] = () => n(!0), bd();
}
function _d(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || Cl(r) === t) : e.includes(t);
}
var Cr = !1, Mo = 0;
function Ou(e, t = ia) {
  Cr = e, Mo = t;
}
var yd = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, je = null, Wa = null, Vr = !1;
function wr(e) {
  je = e;
}
var Fe = null;
function Xr(e) {
  Fe = e;
}
var Kr = null;
function kd(e) {
  je !== null && ((je.f & 2097152) !== 0 || (je.f & 2) !== 0) && (Kr ??= /* @__PURE__ */ new Set()).add(e);
}
var Tt = null, Ws = null, Hr = null;
function xv(e) {
  Wa !== null && (Hr ??= []).push(e);
}
var ia = 1, Sd = [], mr = 1, Li = 1;
function Pc() {
  return Li - mr - (Tt === null ? 0 : Tt.length);
}
var Av = 0, di = 0;
function Pu(e) {
  di = e;
}
var Nn = 0, zn = null, no = 0, Ll = 0;
function No() {
  (Nn !== 0 || Ze !== null) && (zn?.clear(), Ll++, no = bc());
}
function Ev() {
  Nn = 0, zn = null;
}
function Tv(e) {
  if (zn !== null) {
    var t = zn.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function zo(e = !1) {
  return e || No(), ++ia;
}
function xd(e) {
  return Ze === null ? (Ya(e), e.wv) : (e.f & 2) !== 0 ? Xa(e).wv : (Ze.get(e) ?? e).wv;
}
function sa(e, t, r = null) {
  if (e !== null) {
    Nn !== 0 && Ze !== null && (Nn += t.length, Nn > 1e5 && (zn ??= /* @__PURE__ */ new Map()));
    for (var n = 0; n < t.length; n++) {
      var i = xd(e[n]);
      if (Rn(r)) return !0;
      if (i !== t[n]) return !1;
    }
  }
  return !0;
}
function Mc(e, t, r = null, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    if (Rn(r)) return !1;
    var s = e[i];
    if ((s.f & 2) === 0) {
      if (xd(s) > t) return !0;
      continue;
    }
    var a = s;
    if (Ze === null ? Ya(s) : a = Xa(s), Rn(r)) return !1;
    if (a.wv > t) {
      if (a === s ? (s.f & 67108864) !== 0 : !("dv" in a)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(a)) continue;
      if (Mc(a.deps, t, r, n)) return !0;
      n.add(a);
    }
  }
  return !1;
}
function Ad(e) {
  return (e.f & 4194320) !== 0 && Ot?.get_record(e) || e;
}
function Nc(e) {
  var t = (e.f & 2) !== 0 ? e.parent : e;
  return Rn(t) ? null : t;
}
function Rn(e) {
  return e !== null && (e.f & 16384) !== 0;
}
function Co(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67110912) === 2048) return !0;
  var r = Nc(e);
  if ((t & 67108864) !== 0) {
    if (Mc(e.deps, e.wv, r)) return !0;
  } else {
    var n = Ad(e), i = n.deps, s = n.dv;
    if (s === null) return !0;
    if (Nn !== 0 && (t & 514) === 2 && Ze === null) {
      var a = e, o = no;
      if (a.mv === o) return !1;
      if (!sa(i, s, r)) return !0;
      o === no && !Rn(r) && (a.mv = o);
    } else if (!sa(i, s, r)) return !0;
  }
  return Rn(r) || (t & 512) !== 0 && Mt(e, 0), !1;
}
function Ed(e, t, r, n = gr) {
  var i = e.reactions;
  if (i !== null && !(Kr !== null && Kr.has(e)))
    for (var s = 0; s < i.length; s++) {
      var a = i[s];
      if ((a.f & 2) !== 0) {
        var o = a;
        if (o.mv === r) continue;
        o.mv = r, Ed(o, t, r, nr);
      } else t === a && pn.ensure().schedule(t, n);
    }
}
var Jt = null, Pr = !1;
function Fn(e) {
  Pr && e && ro(() => e.abort(Il));
}
function io(e, t, r = !1) {
  if (!(!Pr || !t?.ac)) {
    for (var n = jt; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === Ot || zc(De, n)))) return;
    Fn(t.ac), t.ac = null;
  }
}
function Iv(e, t) {
  var r = De, n = (t & 2) !== 0;
  if (!(n && Cr && !To)) {
    var i = r === null || !r.is_fork;
    io(e, Ot?.records?.get(e), !0), (n ? Ze === null || i && Ov(e) : i) && Fn(e.ac);
    for (var s = jt; s !== null; s = s.next) zc(r, s) && io(e, s.records?.get(e), !0);
  }
}
function Td(e) {
  Fn(e.ac), e.ac = Jt;
}
function Ov({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function zc(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (Ze === null || t.previous.size === 0 || e.folded.includes(t));
}
function Cc(e) {
  if (!Pr || (e.f & 134217728) === 0) return !1;
  e.f ^= Yp, Fn(e.ac), e.ac = null;
  for (var t = jt; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (Fn(r.ac), r.ac = null);
  }
  return !0;
}
function Pv(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : Ot !== null && Ot === De;
}
function Id(e) {
  const t = De;
  var r = Tt, n = mr, i = Ws, s = Hr, a = je, o = Wa, c = Kr, u = Lt, f = Vr, d = di, h = e.f, p = e.deps;
  mr = Li, Tt = null, Ws = null, Hr = null, je = (h & 96) === 0 ? e : null, Kr = null, Wa = e, Fi(e.ctx), Vr = !1, di = ++Av;
  var m = Jt;
  Jt = null, Pr && (h & 134217728) !== 0 && Iv(e, h);
  try {
    e.f |= bu;
    var w = (0, e.fn)();
    if (e.f |= qf, Nu(e, h, w, !1), Hr !== null && Vi() && !Vr && Li > mr && (e.f & 6146) === 0)
      for (var v = bc(), y = 0; y < Hr.length; y++) Ed(Hr[y], e, v);
    return Hr !== null && a !== null && a === o && a !== e && (s === null ? s = Hr : s.push(...Hr)), w;
  } catch (T) {
    var S = T;
    try {
      if (nd && (h & 2) !== 0) throw T;
      S = uv(T);
    } finally {
      Nu(e, h, S, S === T);
    }
    return S;
  } finally {
    var _ = Jt?.signal;
    Pr && t !== null && _ !== void 0 && _.addEventListener("abort", () => {
      if (De !== null) {
        const T = hr(t);
        T !== De && T.linked && !T.is_fork && (De.merge_requests ??= /* @__PURE__ */ new Set()).add(T);
      }
    }), Tt !== null && Mu(Tt, Tt.length), p !== null && Mu(p, Pc()), e.f ^= bu, Li = mr, mr = n, Tt = r, Ws = i, Hr = s, je = a, Wa = o, Kr = c, Fi(u), Vr = f, di = d, Jt = m;
  }
}
function Mu(e, t) {
  if (mr === 1) for (let r = 0; r < t; r++) e[r].rv = 0;
  else for (let r = t - 1; r >= 0; r--) e[r].rv = Sd.pop();
}
function Nu(e, t, r, n) {
  var i = e.deps, s = Li - mr, a = e.dv;
  if ((e.f & 16384) !== 0) {
    Fn(Jt);
    return;
  }
  if (Pr && Jt !== null && (e.f & 134217728) === 0 && (Fn(Jt), Jt = null), (t & 2) !== 0 && Cr && !To) {
    Dv(i, s, t, r, n);
    return;
  }
  if ((t & 2) !== 0 && Ze === null && jt !== null && jt.next !== null && Pd(e, t), Tt === null && Ze === null && a !== null && s === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var o = 0; o < s; o++) a[o] = i[o].wv;
    a.length !== s && (a.length = s), (t & 2) !== 0 && Od(e, r, n), Pr && (e.ac || Jt) && Td(e);
    return;
  }
  Mv(e, t, s, r, n);
}
function Od(e, t, r) {
  if (nd && r) {
    e.dv = null, Mt(e, gr);
    return;
  }
  var n = e.f & ~Dn;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = zo(!0), n = r ? n | mn : n & ~mn), e.f = n, da(e);
}
function Mv(e, t, r, n, i) {
  var s = Pv(t), a = e.deps, o = a, c = Pc();
  (Tt !== null || c !== a?.length) && (o = c === 0 ? Tt : a.slice(0, c).concat(Tt ?? []));
  var u = (!s && Ze === null ? e.dv : Ws) ?? [];
  if (Ze === null) for (var f = 0; f < r; f++) u[f] = o[f].wv;
  else for (f = 0; f < r; f++) {
    var d = o[f];
    (d.f & 2) === 0 ? u[f] = (Ze.get(d) ?? d).wv : u[f] ??= -1;
  }
  if (Ze !== null && (t & 2) !== 0) {
    var h = e, p = Ze.get(h);
    for (s = p !== void 0 && p.wv !== h.wv, f = 0; !s && f < r; f++)
      d = o[f], s = u[f] !== d.wv || (d.f & 6144) !== 0;
    s || Pd(h, t);
  }
  u.length !== r && (u.length = r);
  var m = s || Nd(e), w = hv() && (e.f & 512) !== 0, v = e.edges;
  if (s && v !== null) {
    if (Tt !== null) {
      e.edges = v = v.slice();
      for (d of Tt) qi.call(v, d) || (v.push(d), w && (d.reactions ??= []).push(e));
    }
  } else if (!m && v === a) {
    if (v !== null) for (f = c; f < v.length; f++) so(e, v[f]);
    if (w && Tt !== null) for (d of Tt) (d.reactions ??= []).push(e);
    e.edges = o;
  } else {
    var y = new Set(o);
    if (m) for (var S = jt; S !== null; S = S.next) for (d of S.records?.get(e)?.deps ?? []) y.add(d);
    var _ = m ? Array.from(y) : o;
    for (d of v ?? []) y.delete(d) || so(e, d);
    if (w) for (d of y) (d.reactions ??= []).push(e);
    e.edges = _;
  }
  if (s) {
    var T = Ot;
    (T.records ??= /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: u,
      v: n,
      e: i,
      wv: Nv(e, T, n, i),
      ac: Jt
    } : {
      deps: o,
      dv: u,
      ac: Jt
    });
  } else
    e.deps = o, e.dv = u, Pr && (e.ac || Jt) && Td(e), (t & 2) !== 0 && (Od(e, n, i), Ot?.records?.delete(e));
}
function Pd(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = Pr ? e.ac : null, s = i !== null && De !== null && De.is_fork && !i.signal.aborted, a = jt; a !== null; a = a.next) a !== Ot && !a.records?.has(e) && (i === null || s || zc(De, a)) && (n ??= {
      deps: e.deps,
      dv: r.slice(),
      v: e.v,
      wv: e.wv,
      e: (t & mn) !== 0
    }, (a.records ??= /* @__PURE__ */ new Map()).set(e, n));
    s && n !== void 0 && (n.ac = i, e.ac = null);
  }
}
function Nv(e, t, r, n) {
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
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | mn : r.f & ~mn) & ~Dn, da(r);
  }
  Pr && Fn(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function Nd(e) {
  for (var t = jt; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function zv(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || Nd(e))) {
    for (var n of t) (r === null || !qi.call(r, n)) && so(e, n);
    e.edges = r;
  }
}
function zd(e, t) {
  var r = e.reactions ??= [];
  qi.call(r, t) || r.push(t);
}
function so(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Up.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (Tt === null || !qi.call(Tt, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, On?.delete(s)), s.v !== zt && da(s), Pr && Cc(s)) {
      No(), Mt(s, gr), s.dv = null;
      for (var a = jt; a !== null; a = a.next) a.records?.delete(s);
      On?.delete(s);
    }
    Im(s), Dc(s);
  }
}
function Dc(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) so(e, t[r]);
}
function aa(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    Mt(e, 0);
    var r = Fe;
    Fe = e;
    var n = null;
    if (0)
      var i, s;
    try {
      if ((t & 16777232) !== 0 ? bv(e) : Ic(e), md(e), (e.f & 16384) !== 0) return;
      var a = Id(e);
      if (e.teardown = typeof a == "function" ? a : null, (t & 96) === 0 && (e.wv = ia), 0)
        for (var o of e.edges) ;
    } finally {
      Fe = r;
    }
  }
}
async function Kt() {
  await Promise.resolve(), _c();
}
function l(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  yv?.add(e);
  var i = null, s = !1;
  if (je !== null && !Vr && !(Fe !== null && (Fe.f & 16384) !== 0) && (Kr === null || !Kr.has(e))) {
    n = r && (e.f & 512) === 0 && (je.f & 512) !== 0;
    var a = je.deps;
    if ((je.f & 2097152) !== 0)
      e.rv < mr && (mr !== 1 && Sd.push(e.rv), e.rv = Li++, Tt !== null ? Tt.push(e) : (a === null || a[e.rv - mr] !== e) && (Tt = [e])), s = !0;
    else {
      i = je;
      var o = je.edges;
      (o === null || !qi.call(o, e)) && (je.edges = o === null ? [e] : [...o, e]), zd(e, je);
    }
  }
  if (0) {
    if (!Vr && Ot === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (je === null || (je.f & 2097152) === 0) && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var c;
    if (0 && !e.trace) {
      if (c)
        var u, f;
    }
  }
  if (Cr && !To) {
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
      var w = Nn === 0;
      w && (Nn = 1, no = bc());
      try {
        Ze === null ? Ya(p) : h = Xa(p);
      } finally {
        w && Ev(), n && (td(p), Cd(p));
      }
    } else Ze === null ? Ya(p) : h = Xa(p);
    if (h !== void 0 && s) {
      var v = e.rv - mr, y = Ws ??= new Array(v + 1), S = y[v];
      S === void 0 ? y[v] = h.wv : S !== h.wv && (y[v] = -1);
    }
  } else Ze !== null && (h = Ze.get(e));
  if (i !== null && Cv(i, e, h === void 0 ? e.wv : h.wv), h !== void 0 && h !== e) {
    if (h.e) throw h.v;
    return h.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Cv(e, t, r) {
  var n = Ad(e), i = n.deps;
  n.dv !== null && (i === null || !qi.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function Cd(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      zd(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (td(t), Cd(t));
}
function Dv(e, t, r, n, i) {
  for (var s = 0, a = Pc(), o = 0; o < t; o++) {
    var c = o < a ? e[o] : Tt[o - a];
    s = Math.max(s, Ld(c));
  }
  yd = {
    v: n,
    wv: s,
    e: i,
    assigned: (r & Dn) !== 0
  };
}
function Dd(e) {
  var t = e.wv > Mo ? void 0 : It?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (It ?? Qa()).derived_cache ??= /* @__PURE__ */ new Map(), i = n.get(r);
  if (i !== void 0) return i;
  var s = t ?? Ze?.get(r), a = s === void 0 ? (r.f & Dn) !== 0 : s.assigned, o = s === void 0 && !a ? r.dv : null, c = r.deps ?? [], u = a || o !== null, f = o?.length ?? c.length;
  s ??= {
    v: r.v,
    wv: r.wv,
    e: (r.f & mn) !== 0,
    assigned: (r.f & Dn) !== 0
  };
  for (var d = 0; u && d < f; d++) {
    var h = Ld(c[d]);
    u = o === null ? h <= s.wv : h === o[d];
  }
  return u ? i = s : (Eo(r), i = yd, s.wv < i.wv && !s.e && !i.e && r.equals.call(s, i.v) && (i.wv = s.wv)), n.set(r, i), i;
}
function Ld(e) {
  return (Dd(e) ?? Ze?.get(e) ?? e).wv;
}
function Si(e) {
  var t = Vr;
  try {
    return Vr = !0, e();
  } finally {
    Vr = t;
  }
}
var Lv = [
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
], uA = [
  ...Lv,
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
], Rv = ["touchstart", "touchmove"];
function Fv(e) {
  return Rv.includes(e);
}
var $v = [
  "$state",
  "$state.raw",
  "$state.deep",
  "$derived",
  "$derived.deep",
  "$derived.by"
], fA = [
  ...$v,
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
], Ns = /* @__PURE__ */ Symbol("events"), Ua = /* @__PURE__ */ Symbol("propagation stopped at"), Rd = /* @__PURE__ */ new Set(), Rl = /* @__PURE__ */ new Set();
function Us(e) {
  if (!Ne) return;
  $i(e, "onload"), $i(e, "onerror");
  const t = e.__e;
  t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
    e.isConnected && sv(e, t);
  }));
}
function Hv(e, t, r, n = {}) {
  var i = ie != null;
  function s(...a) {
    if (i) return ro(() => r?.apply(this, a));
    var o = a[0];
    if (n.capture || Fl.call(t, o), n.capture || o[Ua] !== t) return ro(() => r?.call(this, o));
  }
  return hd(t, e, s, n), s;
}
function Wt(e, t, r, n, i) {
  var s = {
    capture: n,
    passive: i
  }, a = Hv(e, t, r, s);
  ie == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Ec(() => {
    iv(t, e, a, s);
  });
}
function D(e, t, r) {
  (t[Ns] ??= {})[e] = r;
}
function Rt(e) {
  for (var t = 0; t < e.length; t++) Rd.add(e[t]);
  for (var r of Rl) r(e);
}
var Ma = /* @__PURE__ */ new Map();
function jv(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if (!t.has(s)) {
        t.add(s);
        var a = Fv(s);
        for (const u of [e, document]) {
          var o = Ma.get(u);
          o === void 0 && (o = /* @__PURE__ */ new Map(), Ma.set(u, o));
          var c = o.get(s);
          c === void 0 ? (u.addEventListener(s, Fl, { passive: a }), o.set(s, 1)) : o.set(s, c + 1);
        }
      }
    }
  };
  return r(So(Rd)), Rl.add(r), () => {
    for (var n of t) for (const a of [e, document]) {
      var i = Ma.get(a), s = i.get(n);
      --s == 0 ? (a.removeEventListener(n, Fl), i.delete(n), i.size === 0 && Ma.delete(a)) : i.set(n, s);
    }
    Rl.delete(r);
  };
}
var el = null, tl = !1;
function Fl(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[Ua] === t)) {
    r || delete e[Ua];
    var n = t.ownerDocument, i = e.type, s = e.composedPath?.() || [], a = s[0] || e.target;
    el = e, tl || (tl = !0, setTimeout(() => {
      tl = !1, el = null;
    }));
    var o = 0, c = el === e && e[Ns];
    if (c) {
      var u = s.indexOf(c);
      if (u !== -1 && (t === document || t === window)) {
        e[Ns] = t;
        return;
      }
      var f = s.indexOf(t);
      if (f === -1) return;
      u <= f && (o = u);
    }
    if (a = s[o] || e.target, a !== t) {
      cc(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || n;
        }
      });
      var d = je, h = Fe;
      wr(null), Xr(null);
      try {
        for (var p, m = []; a !== null && a !== t; ) {
          try {
            var w = a[Ns]?.[i];
            w != null && (!a.disabled || e.target === a) && w.call(a, e);
          } catch (v) {
            p ? m.push(v) : p = v;
          }
          if (e.cancelBubble) {
            r || (e[Ua] = t);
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
        a = null, e[Ns] = t, delete e.currentTarget, wr(d), Xr(h);
      }
    }
  }
}
var Bv = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Wv(e) {
  return Bv?.createHTML(e) ?? e;
}
function Uv(e) {
  var t = ud("template");
  return rv(t, Wv(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Cn(e, t) {
  var r = Fe;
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
    if (Ne)
      return Cn(Be, null), Be;
    n === void 0 && (n = Uv(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ vn(n)));
    var s = nv(n, !0);
    return r ? Cn(/* @__PURE__ */ vn(s), fd(s)) : Cn(s, s), s;
  };
}
function Er(e = "") {
  if (!Ne) {
    var t = Vm(e + "");
    return Cn(t, t), t;
  }
  var r = Be;
  return zr(r) !== 3 ? (Zn(r, r = na()), Ut(r)) : Io(r), Cn(r, r), r;
}
function Jr() {
  if (Ne)
    return Cn(Be, null), Be;
  var e = gi(), t = Km(""), r = vi();
  return Or(e, t), Or(e, r), Cn(t, r), e;
}
function R(e, t) {
  if (Ne) {
    var r = Fe;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = Be), fa();
    return;
  }
  e !== null && Zn(e, t);
}
var Zv = xo | Gi, zu = !1, qv = class {
  parent;
  is_pending = !1;
  transform_error;
  #t;
  #r = Ne ? Be : null;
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
      var s = Fe;
      s.b = this, s.f |= 128, r(i);
    }, this.parent = Fe.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), this.#i = ha(() => {
      if (Ne) {
        const i = hc(this.#r);
        fa();
        const s = !1;
        if (i.startsWith("[?")) {
          const a = JSON.parse(i.slice(2));
          this.#d(a);
        } else s ? this.#b() : this.#w();
      } else this.#v();
    }, Zv), Ne && (this.#t = Be);
  }
  #w() {
    var e = Ne;
    try {
      this.#s = sr(() => this.#a(this.#t));
    } catch (t) {
      e && Gr(!0), this.error(t);
    }
  }
  #d(e) {
    const t = this.#e.failed, { reset: r, invoke_onerror: n } = this.#m(e);
    fn(n), t && (this.#o = sr(() => {
      t(this.#t, () => e, () => r);
    }));
  }
  #m(e) {
    var t = !1, r = !1;
    const n = () => {
      if (!this.#c()) {
        if (t) {
          nm();
          return;
        }
        t = !0, r && mm(), this.#o !== null && Hi(this.#o, () => {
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
            Ur(s, this.#i && this.#i.parent);
          }
      }
    };
  }
  #c() {
    return (this.#i.f & (Zf | xl)) !== 0;
  }
  #b() {
    const e = this.#e.pending;
  }
  #v() {
    try {
      this.local_pending_count = 0, this.#s = sr(() => {
        this.#a(this.#t);
      });
      const r = void 0;
      var e = pn.ensure();
      if (r && !this.is_ready(e)) {
        this.is_pending = !0;
        var t = this.#l = gi();
        Oc(this.#s, t), this.#n = sr(() => r(this.#t)), Pm.add(this);
      }
    } catch (r) {
      this.error(r);
    }
  }
  defer_effect(e) {
    this.#f.push(e);
  }
  #p(e) {
    var t = Fe, r = je, n = Lt;
    Xr(this.#i), wr(this.#i), Fi(this.#i.ctx);
    var i = null;
    try {
      return pn.ensure().with_view(e);
    } finally {
      Xr(t), wr(r), Fi(n);
    }
  }
  is_ready(e) {
    return e.is_boundary_ready(this.#s);
  }
  reveal() {
    if (this.is_pending = !1, this.#n && Hi(this.#n, () => {
      this.#n = null;
    }), this.#l) {
      var e = null;
      Zn(this.#t, this.#l), this.#l = null;
    }
  }
  queue_effects(e) {
    for (const t of this.#f)
      Mt(t, gr), e.push(t);
    this.#f.length = 0;
  }
  update_effect_pending(e) {
  }
  error(e) {
    if (e === Ln || !zu || !this.#e.onerror && !this.#e.failed) throw e;
    this.#_(e);
  }
  #_(e) {
    if (!zu) return;
    this.#s && (Zt(this.#s), this.#s = null), this.#n && (Zt(this.#n), this.#n = null), this.#o && (Zt(this.#o), this.#o = null), Ne && (Ut(this.#r), Yr(), Ut(Ja()));
    let t = this.#e.failed;
    const r = (n) => {
      if (this.#c()) return;
      const { reset: i, invoke_onerror: s } = this.#m(n);
      s(), t && !this.#c() && (this.#o = this.#p(() => {
        try {
          return sr(() => {
            var a = Fe;
            a.b = this, a.f |= 128, t(this.#t, () => n, () => i);
          });
        } catch (a) {
          return Ur(a, this.#i.parent), null;
        }
      }));
    };
    fn(() => {
      if (!this.#c()) {
        var n;
        try {
          n = this.transform_error(e);
        } catch (i) {
          Ur(i, this.#i && this.#i.parent);
          return;
        }
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(r, (i) => Ur(i, this.#i && this.#i.parent)) : r(n);
      }
    });
  }
}, Cu = !0;
function C(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[Tl] ??= ki(e)) && (e[Tl] = r, Qm(e, `${r}`));
}
function Lc(e, t) {
  return Fd(e, t);
}
function Gv(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = Ne, i = Be;
  try {
    for (var s = /* @__PURE__ */ vn(r); s && (zr(s) !== 8 || ki(s) !== "["); ) s = /* @__PURE__ */ en(s);
    if (!s) throw Ln;
    Gr(!0), Ut(s);
    const a = Fd(e, {
      ...t,
      anchor: s
    });
    return Gr(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== Ln && console.warn("Failed to hydrate: ", a), t.recover === !1 && um(), yc(r), Gr(!1), Lc(e, t);
  } finally {
    Gr(n), Ut(i);
  }
}
function Fd(e, t) {
  var r = void 0, n = dc;
  Ka(!1);
  try {
    return Vv(e, t);
  } finally {
    Ka(n);
  }
}
function Vv(e, { target: t, anchor: r, props: n = {}, events: i, context: s, intro: a = !0, transformError: o, renderer: c }) {
  var u = void 0, f = vv(() => {
    var d = r ?? Or(t, vi());
    new qv(d, { pending: () => {
    } }, (p) => {
      _t({});
      var m = Lt;
      if (s && (m.c = s), i && (n.$$events = i), Ne && Cn(p, null), Cu = a, u = e(p, n) || vc(), Cu = !0, Ne && (Fe.nodes.end = Be, Be === null || zr(Be) !== 8 || ki(Be) !== "]"))
        throw Ao(), Ln;
      yt();
    }, o);
    var h = c ? null : jv(t);
    return () => {
      if (h?.(), d !== r) {
        var p = dd(d);
        p && Xm(p, d);
      }
    };
  });
  return $l.set(u, f), u;
}
var $l = /* @__PURE__ */ new WeakMap();
function $d(e, t) {
  const r = $l.get(e);
  return r ? ($l.delete(e), r(t)) : Promise.resolve();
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
        Mt(e, gr), this.#l(t);
        return;
      }
      var r = null, n = this.#t.get(t), i = this.#r.get(n);
      if (i)
        Mn(i), this.#a.delete(n);
      else {
        var s = this.#e.get(n);
        s && (this.#r.set(n, s.effect), this.#e.delete(n), xc(fd(s.fragment)), Zn(this.anchor, s.fragment), i = s.effect, i.f &= ~hn, Mn(i));
      }
      this.#l(t);
      for (const [a, o] of this.#r) {
        if (a === n || this.#a.has(a)) continue;
        const c = () => {
          if (Array.from(this.#t.values()).includes(a)) {
            var u = gi();
            Oc(o, u), o.f |= hn, Mn(o), Or(u, vi()), this.#e.set(a, {
              effect: o,
              fragment: u
            });
          } else Zt(o);
          this.#a.delete(a), this.#r.delete(a);
        };
        this.#i || !i ? (this.#a.add(a), Hi(o, c, !1)) : c();
      }
    }
  }
  #l = (e) => {
    for (const r of this.#t.keys()) (r === e || !r.linked) && this.#t.delete(r);
    const t = Array.from(this.#t.values());
    for (const [r, n] of this.#e) t.includes(r) || (Zt(n.effect), this.#e.delete(r));
  };
  ensure(e, t) {
    var r = De, n = cd();
    if (t && !this.#r.has(e) && !this.#e.has(e))
      if (n) {
        var i = gi(), s = vi();
        Or(i, s);
        var a = sr(() => t(s));
        a.f |= hn, r.unskip_new_effect(a), this.#e.set(e, {
          effect: a,
          fragment: i
        });
      } else this.#r.set(e, sr(() => t(this.anchor)));
    if (this.#t.set(r, e), Ne && (this.anchor = Be), n) {
      for (const [c, u] of this.#r) c === e ? r.unskip_effect(u) : r.skip_effect(u);
      for (const [c, u] of this.#e) c === e ? r.unskip_effect(u.effect) : r.skip_effect(u.effect);
      this.#n ??= this.#o.bind(this, Fe), r.oncommit(this.#n), r.ondiscard(this.#l);
    } else if (this.#o(null, r), r !== null && r.has_skipped_branches) {
      var o = this.#r.get(e);
      o !== void 0 && r.unskip_effect(o);
    }
  }
};
function ce(e, t, r = !1) {
  var n;
  Ne && (n = Be, fa());
  var i = new Hd(e);
  function s(a, o) {
    if (Ne) {
      var c = hc(n);
      if (a !== parseInt(c.substring(1))) {
        var u = Ja();
        Ut(u), i.anchor = u, Gr(!1), i.ensure(a, o), Gr(!0);
        return;
      }
    }
    i.ensure(a, o);
  }
  ha(() => {
    var a = !1;
    t((o, c = 0) => {
      a = !0, s(c, o);
    }), a || s(-1, null);
  }, r ? xo : 0);
}
var Kv = /* @__PURE__ */ Symbol("NaN");
function Jv(e, t, r) {
  Ne && fa();
  var n = new Hd(e), i = !Vi();
  ha(() => {
    var s = t();
    s !== s && (s = Kv), i && s !== null && typeof s == "object" && (s = {}), n.ensure(s, r);
  });
}
function Yt(e) {
  return typeof e == "object" ? Yv(e) : e ?? "";
}
var ao = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function Yv(e) {
  var t = [], r = /* @__PURE__ */ new Map();
  function n(a) {
    var o = t.length;
    if (t.push(a), !ao.test(a)) {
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
      } else if (ua(a)) for (var c = 0; c < a.length; c++) s(a[c]);
      else if (typeof a == "object") for (var u in a) {
        var f = a[u];
        if (f && u) s(u);
        else if (f === !1) for (var d of u.split(ao)) {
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
function Xv(e, t) {
  for (var r = 0; (r = e.indexOf(t, r)) >= 0; ) {
    var n = r + t.length;
    if ((r === 0 || ao.test(e[r - 1])) && (n === e.length || ao.test(e[n]))) {
      if (n === e.length) return e.substring(0, r - 1);
      e = e.substring(0, r) + e.substring(n + 1);
    } else r = n;
  }
  return e;
}
function Qv(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r)
    for (var i of Object.keys(r)) r[i] ? n = n ? n + " " + i : i : n.length && (n = Xv(n, i));
  return n === "" ? null : n;
}
function Du(e, t = !1) {
  var r = t ? " !important;" : ";", n = "";
  for (var i of Object.keys(e)) {
    var s = e[i];
    s != null && s !== "" && (n += " " + i + ": " + s + r);
  }
  return n;
}
function rl(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function eg(e, t) {
  if (t) {
    var r = "", n, i;
    if (Array.isArray(t) ? (n = t[0], i = t[1]) : n = t, e) {
      e = String(e).trim();
      var s = !1, a = 0, o = [];
      n && o.push(...Object.keys(n).map(rl)), i && o.push(...Object.keys(i).map(rl));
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
        } else h === '"' || h === "'" ? s = h : h === "(" ? a++ : h === ")" ? a-- : a === 0 && (h === ":" && f === null ? f = rl((u + e.slice(c, d)).trim()) : (h === ";" || d === m) && (f !== null && !o.includes(f) && (u += e.slice(c, d), r += " " + u.trim() + ";"), c = d + 1, u = "", f = null));
      }
    }
    return n && (r += Du(n)), i && (r += Du(i, !0)), r = r.trim(), r === "" ? null : r;
  }
  return e == null ? null : String(e);
}
function oo(e, t) {
  return t;
}
function tg(e, t, r) {
  for (var n = [], i = t.length, s, a = 0; a < i; a++) {
    let f = t[a];
    Hi(f, () => {
      if (s) {
        if (s.pending.delete(f), s.done.add(f), s.pending.size === 0) {
          var d = e.outrogroups;
          Hl(e, So(s.done)), d.delete(s), d.size === 0 && (e.outrogroups = null);
        }
      } else n.push(f);
    }, !1);
  }
  if (n.length === i) {
    var o = r !== null && e.pending.size === 0;
    if (o) {
      var c = r, u = dd(c);
      yc(u), Or(u, c), e.items.clear();
    }
    Hl(e, t, !o);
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
function Hl(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? jd(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (n?.has(s)) {
      s.f |= hn;
      const a = gi();
      Oc(s, a), Mn(s), s !== e.effect.last && (Ar(e, s.prev, s.next), Ar(e, e.effect.last, s), Ar(e, s, null));
    } else Zt(t[i], r);
  }
}
function rg(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var Lu = /* @__PURE__ */ new WeakMap(), Ru = {};
function Fu() {
  var e = Lu.get(ie ?? Ru);
  if (e) return e;
  var t = vi();
  if (ie) {
    var r = gi();
    Or(r, t);
  }
  return Lu.set(ie ?? Ru, t), t;
}
function Ve(e, t, r, n, i, s = null) {
  var a = e, o = /* @__PURE__ */ new Map(), c = (t & 4) !== 0, u = ie;
  if (c) {
    var f = e;
    a = Ne ? Ut(/* @__PURE__ */ vn(f)) : Or(f, vi());
  }
  Ne && fa();
  var d = null, h = /* @__PURE__ */ gc(() => {
    var _ = r();
    return ua(_) ? _ : _ == null ? [] : So(_);
  }), p = /* @__PURE__ */ new Map(), m = 0;
  function w(_) {
    if ((S.effect.f & 16384) === 0) {
      var T = null;
      if (S.pending.delete(_), m !== 1) {
        var A = l(h);
        S.fallback = d, ng(S, A, a, t, n), d !== null && (A.length === 0 ? (d.f & 268435456) === 0 ? Mn(d) : (d.f ^= hn, zs(d, null, a)) : Hi(d, () => {
          d = null;
        })), y();
      }
    }
  }
  function v(_) {
    S.pending.delete(_), (S.effect.f & 16384) === 0 && y();
  }
  function y() {
    for (var _, T = S.effect.last; T !== null; ) {
      var A = T.prev;
      if ((T.f & 32) !== 0 && T !== d) {
        if ((T.f & 268435456) === 0) break;
        _ ??= jd(S), !_.has(T) && !rg(S, T) && Zt(T);
      }
      T = A;
    }
  }
  var S = {
    effect: ha(() => {
      var _ = ++m === 1, T = l(h), A = T.length;
      let O = !1;
      Ne && hc(a) === "[!" != (A === 0) && (a = Ja(), Ut(a), Gr(!1), O = !0);
      for (var I = /* @__PURE__ */ new Set(), j = De, F = cd() || !1, B = 0; B < A; B += 1) {
        Ne && zr(Be) === 8 && ki(Be) === "]" && (a = Be, O = !0, Gr(!1));
        var G = T[B], pe = n(G, B);
        if (0)
          var oe;
        var $ = _ ? null : o.get(pe);
        $ ? ($.v && ra($.v, G), $.i && ra($.i, B), F && j.unskip_effect($.e)) : ($ = ig(o, _ ? a : Fu(), G, pe, B, i, t, r), _ || ($.e.f |= hn), F && j.unskip_new_effect($.e), o.set(pe, $)), I.add(pe);
      }
      if (A === 0 && s && !d && (_ ? d = sr(() => s(a)) : (d = sr(() => s(Fu())), d.f |= hn, F && j.unskip_new_effect(d))), F && d !== null && (A === 0 ? j.unskip_effect(d) : j.skip_effect(d)), A > I.size && sm({
        a: "",
        b: "",
        value: ""
      }), Ne && A > 0 && Ut(Ja()), !_ || F) {
        if (p.set(j, I), F) {
          if (o.size !== I.size)
            for (const [fe, ke] of o) I.has(fe) || j.skip_effect(ke.e);
          j.oncommit(w), j.ondiscard(v);
        } else if (w(j), j !== null && j.has_skipped_branches) {
          for (const fe of I) {
            var le = o.get(fe);
            le !== void 0 && j.unskip_effect(le.e);
          }
          A === 0 && d !== null && j.unskip_effect(d);
        }
      }
      O && Gr(!0), l(h);
    }),
    flags: t,
    items: o,
    pending: p,
    outrogroups: null,
    fallback: d
  };
  Ne && (a = Be);
}
function Is(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function ng(e, t, r, n, i) {
  var s = (n & 8) !== 0, a = t.length, o = e.items, c = Is(e.effect.first), u, f = null, d, h = [], p = [], m, w, v, y;
  if (s) for (y = 0; y < a; y += 1)
    m = t[y], w = i(m, y), v = o.get(w).e, (v.f & 268435456) === 0 && (v.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(v));
  for (y = 0; y < a; y += 1) {
    if (m = t[y], w = i(m, y), v = o.get(w).e, e.outrogroups !== null) for (const G of e.outrogroups)
      G.pending.delete(v), G.done.delete(v);
    if ((v.f & 8192) !== 0 && (Mn(v), s && (v.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(v))), (v.f & 268435456) !== 0)
      if (v.f ^= hn, s && v.nodes?.a?.unfix(), v === c)
        zs(v, null, r), Mn(v);
      else {
        var S = f ? f.next : c;
        v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), Ar(e, f, v), Ar(e, v, S), zs(v, S, r), Mn(v), f = v, h = [], p = [], c = Is(f.next);
        continue;
      }
    if (v !== c) {
      if (u !== void 0 && u.has(v)) {
        if (h.length < p.length) {
          var _ = p[0], T;
          f = _.prev;
          var A = h[0], O = h[h.length - 1];
          for (T = 0; T < h.length; T += 1) zs(h[T], _, r);
          for (T = 0; T < p.length; T += 1) u.delete(p[T]);
          Ar(e, A.prev, O.next), Ar(e, f, A), Ar(e, O, _), c = _, f = O, y -= 1, h = [], p = [];
        } else
          u.delete(v), zs(v, c, r), Ar(e, v.prev, v.next), Ar(e, v, f === null ? e.effect.first : f.next), Ar(e, f, v), f = v;
        continue;
      }
      for (h = [], p = []; c !== null && c !== v; )
        (u ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = Is(c.next);
      if (c === null) continue;
    }
    (v.f & 268435456) === 0 && h.push(v), f = v, c = Is(v.next);
  }
  if (e.outrogroups !== null) {
    for (const G of e.outrogroups) G.pending.size === 0 && (Hl(e, So(G.done)), e.outrogroups?.delete(G));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var I = [];
    if (u !== void 0)
      for (v of u) (v.f & 8192) === 0 && I.push(v);
    for (; c !== null; )
      (c.f & 268443648) === 0 && c !== e.fallback && I.push(c), c = Is(c.next);
    var j = I.length;
    if (j > 0) {
      var F = (n & 4) !== 0 && a === 0 ? r : null;
      if (s) {
        for (y = 0; y < j; y += 1) {
          var B = I[y].nodes?.a;
          B?.measure(), B?.capture_size();
        }
        for (y = 0; y < j; y += 1) I[y].nodes?.a?.set_position();
        for (y = 0; y < j; y += 1) I[y].nodes?.a?.set_transform();
      }
      tg(e, I, F);
    }
  }
  s && fn(() => {
    if (d !== void 0)
      for (v of d) v.nodes?.a?.apply();
  });
}
function ig(e, t, r, n, i, s, a, o) {
  var c = (a & 1) !== 0 ? (a & 16) === 0 ? /* @__PURE__ */ sd(r, !1, !1) : ta(r) : null, u = (a & 2) !== 0 ? ta(i) : null;
  return {
    v: c,
    i: u,
    e: sr(() => (s(t, c ?? r, u ?? i, o), () => {
      e.delete(n);
    }))
  };
}
function zs(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, s = t && (t.f & 268435456) === 0 ? t.nodes.start : r; n !== null; ) {
      var a = /* @__PURE__ */ en(n);
      if (Zn(s, n), n === i) return;
      n = a;
    }
}
function Ar(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function qe(e, t, r, n, i, s) {
  var a = e[Al];
  if (Ne || a !== r || a === void 0) {
    var o = Qv(r, n, s);
    (!Ne || o !== Oo(e, "class")) && (o == null ? $i(e, "class") : t ? e.className = o : kc(e, "class", o)), e[Al] = r;
  } else if (s && i !== s) for (var c in s) {
    var u = !!s[c];
    (i == null || u !== !!i[c]) && cv(e, c, u);
  }
  return s;
}
function nl(e, t = {}, r, n) {
  for (var i in r) {
    var s = r[i];
    t[i] !== s && (r[i] == null ? ov(e, i) : av(e, i, s, n));
  }
}
function $n(e, t, r, n) {
  var i = e[El];
  if (Ne || i !== t) {
    var s = eg(t, n);
    (!Ne || s !== Oo(e, "style")) && (s == null ? $i(e, "style") : lv(e, s)), e[El] = t;
  } else n && (Array.isArray(n) ? (nl(e, r?.[0], n[0]), nl(e, r?.[1], n[1], "important")) : nl(e, r, n));
  return n;
}
function sg(e, t) {
  if (ie) {
    Ac(ie, e, "selected", t);
    return;
  }
  t ? Dl(e, "selected") || kc(e, "selected", "") : $i(e, "selected");
}
function ag(e, t) {
  var r = e.__defaultValue, n = e.multiple, i = n ? r ?? [] : null;
  if (!(n && !ua(i))) {
    var s = e.selectedIndex, a = t && n ? new Set(e.selectedOptions) : null;
    for (var o of e.options) {
      var c = jl(o);
      sg(o, n ? _d(i, c) : ad(c, r));
    }
    if (t)
      if (a !== null) for (o of e.options) {
        var u = a.has(o);
        o.selected !== u && (o.selected = u);
      }
      else e.selectedIndex !== s && (e.selectedIndex = s);
  }
}
function Ni(e, t, r = !1) {
  if (e.multiple) {
    if (t == null) return;
    if (!ua(t)) return rm();
    for (var n of e.options) n.selected = _d(t, jl(n));
    return;
  }
  for (n of e.options) {
    var i = jl(n);
    if (ad(i, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Os(e) {
  var t = new MutationObserver((r) => {
    r.every(og) || ("__defaultValue" in e && ag(e, !1), "__value" in e && Ni(e, e.__value));
  });
  t.observe(e, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["value"]
  }), Ec(() => {
    t.disconnect();
  });
}
function jl(e) {
  return "__value" in e ? e.__value : e.value;
}
function og(e) {
  if (e.target.closest("selectedcontent") !== null) return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((r) => r.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
var lg = /* @__PURE__ */ Symbol("is custom element"), cg = /* @__PURE__ */ Symbol("is html"), ug = Qp ? "link" : "LINK";
function Ge(e) {
  if (Ne) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, Dl(e, "value")) {
          var n = e.value;
          X(e, "value", null), e.value = n;
        }
        if (Dl(e, "checked")) {
          var i = e.checked;
          X(e, "checked", null), e.checked = i;
        }
      }
    };
    e[Fs] = r, fn(r), bd();
  }
}
function Cs(e, t) {
  var r = Rc(e);
  r.value === (r.value = t ?? void 0) || ie == null && typeof t == "string" && e.value === t || ev(e, t);
}
function dr(e, t) {
  var r = Rc(e);
  r.checked !== (r.checked = t ?? void 0) && tv(e, t);
}
function X(e, t, r, n) {
  var i = Rc(e);
  if (Ne && (i[t] = Oo(e, t), t === "src" || t === "srcset" || t === "href" && Sc(e) === ug)) {
    n || void 0;
    return;
  }
  var s = i[t];
  s !== (i[t] = r) && (r == null ? $i(e, t) : typeof r != "string" && dg(e).has(t) ? e[t] = r : Ne && (typeof r == "number" || typeof r == "boolean") && s === String(r) || kc(e, t, r));
}
function Rc(e) {
  return e[Kf] ??= {
    [lg]: Sc(e).includes("-"),
    [cg]: ie == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var $u = /* @__PURE__ */ new Map(), fg = /* @__PURE__ */ new Set();
function dg(e) {
  if (ie) return fg;
  var t = Oo(e, "is"), r = t || Sc(e), n = $u.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && $u.set(r, n);
  for (var i, s = e, a = Element.prototype; a !== s; ) {
    i = Zp(s);
    for (var o in i) i[o].set && o !== "innerHTML" && o !== "textContent" && o !== "innerText" && n.add(o);
    s = Wf(s);
  }
  return n;
}
function Xt(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  Sv(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = il(e) ? sl(s) : s, r(s), De !== null && n.add(De), await Kt(), s !== (s = t())) {
      var a = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = s ?? "", o !== null) {
        var u = e.value.length;
        a === o && o === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = a, e.selectionEnd = Math.min(o, u));
      }
    }
  }), (Ne && e.defaultValue !== e.value || Si(t) == null && e.value) && (r(il(e) ? sl(e.value) : e.value), De !== null && n.add(De)), Tc(() => {
    var i = t();
    e === document.activeElement && n.has(Ot) || il(e) && i === sl(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function il(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function sl(e) {
  return e === "" ? null : +e;
}
function al(e, t) {
  return e === t || e?.[fi] === t;
}
function st(e = vc(), t, r, n) {
  var i = Lt.r, s = Fe;
  return gv(() => {
    var a, o;
    return Tc(() => {
      a = o, o = n?.() || [], Si(() => {
        al(r(...o), e) || (t(e, ...o), a && al(r(...a), e) && t(null, ...a));
      });
    }), () => {
      let c = s;
      for (; c !== i && c.parent !== null && c.parent.f & 33554432; ) c = c.parent;
      const u = () => {
        o && al(r(...o), e) && t(null, ...o);
      }, f = c.teardown;
      c.teardown = () => {
        u(), f?.();
      };
    };
  }), e;
}
var Na = !1;
function hg(e) {
  var t = Na;
  try {
    return Na = !1, [e(), Na];
  } finally {
    Na = t;
  }
}
function qn(e, t, r, n) {
  var i = !0, s = (r & 8) !== 0, a = (r & 16) !== 0, o = n, c = !0, u = void 0, f = () => a && i ? (u ??= /* @__PURE__ */ ea(n), l(u)) : (c && (c = !1, o = a ? Si(n) : n), o);
  let d;
  if (s) {
    var h = fi in e || Vf in e;
    d = Br(e, t)?.set ?? (h && t in e ? (_) => e[t] = _ : void 0);
  }
  var p, m = !1;
  s ? [p, m] = hg(() => e[t]) : p = e[t], p === void 0 && n !== void 0 && (p = f(), d && (i && fm({ key: t }), d(p)));
  var w;
  if (i ? w = () => {
    var _ = e[t];
    return _ === void 0 ? f() : (c = !0, _);
  } : w = () => {
    var _ = e[t];
    return _ !== void 0 && (o = void 0), _ === void 0 ? o : _;
  }, i && (r & 4) === 0) return w;
  if (d) {
    var v = e.$$legacy;
    return (function(_, T) {
      return arguments.length > 0 ? ((!i || !T || v || m) && d(T ? w() : _), _) : w();
    });
  }
  var y = ((r & 1) !== 0 ? ea : gc)(w);
  s && l(y);
  var S = Fe;
  return (function(_, T) {
    if (arguments.length > 0) {
      const A = T ? l(y) : i && s ? We(_) : _;
      return b(y, A), o !== void 0 && (o = A), _;
    }
    return (S.f & 16384) !== 0 ? y.v : l(y);
  });
}
function pg(e) {
  return new mg(e);
}
var mg = class {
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
    this.#r = e.hydrate ? Gv(e.component, i) : Lc(e.component, i), (!e?.props?.$$host || e.sync === !1) && _c(), this.#t = n.$$events;
    for (const s of Object.keys(this.#r))
      s === "$set" || s === "$destroy" || s === "$on" || cc(this, s, {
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
}, vg;
typeof HTMLElement == "function" && (vg = class extends HTMLElement {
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
          n !== "default" && (s.name = n), R(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = gg(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = ol(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = pg({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = mv(() => {
        Tc(() => {
          this.$$r = !0;
          for (const n of gu(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const i = ol(n, this.$$d[n], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = ol(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return gu(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function ol(e, t, r, n) {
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
function gg(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
function cr(e) {
  Lt === null && pc({ name: "onMount" }), qt(() => {
    const t = Si(e);
    if (typeof t == "function") return t;
  });
}
function Ki(e) {
  Lt === null && pc({ name: "onDestroy" }), cr(() => () => Si(e));
}
Gm();
typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
var wg = /* @__PURE__ */ Symbol("hummingos-desktop-controller");
function bg(e) {
  _m(wg, e);
}
var ll = "accounts";
function _g() {
  const e = globalThis.crypto;
  return e?.randomUUID ? "acc-" + e.randomUUID() : "acc-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}
function Ds(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 40);
}
function Bd(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 80) || void 0;
}
function yg() {
  const e = /* @__PURE__ */ new Uint8Array(16);
  try {
    globalThis.crypto?.getRandomValues?.(e);
  } catch {
  }
  for (let t = 0; t < e.length; t += 1) e[t] || (e[t] = Math.floor(Math.random() * 256));
  return Array.from(e).map((t) => t.toString(16).padStart(2, "0")).join("");
}
function Hu(e, t) {
  const r = t + ":" + e;
  let n = 3735928559 ^ r.length, i = 1103547991 ^ r.length;
  for (let s = 0; s < r.length; s += 1) {
    const a = r.charCodeAt(s);
    n = Math.imul(n ^ a, 2654435761), i = Math.imul(i ^ a, 1597334677);
  }
  return n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(i ^ i >>> 13, 3266489909), i = Math.imul(i ^ i >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909), (i >>> 0).toString(16).padStart(8, "0") + (n >>> 0).toString(16).padStart(8, "0");
}
function kg(e) {
  if (!e || typeof e != "object") return null;
  const t = e, r = Ds(String(t.name || ""));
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
var Sg = class {
  storage;
  accounts = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.accounts = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(ll);
      this.accounts = e.map(kg).filter((t) => !!t);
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
    const t = Ds(e).toLowerCase();
    return t && this.accounts.find((r) => r.name.toLowerCase() === t) || null;
  }
  hasPassword(e) {
    return !!(e?.passwordHash && e?.passwordSalt);
  }
  verifyPassword(e, t) {
    return !e?.passwordHash || !e.passwordSalt ? !1 : Hu(String(t || ""), e.passwordSalt) === e.passwordHash;
  }
  async persist(e) {
    if (!this.storage?.storePut) throw new Error("Account storage is not available.");
    await this.storage.storePut(ll, e);
    const t = this.accounts.findIndex((r) => r.id === e.id);
    return t >= 0 ? this.accounts[t] = e : this.accounts.push(e), e;
  }
  async create(e) {
    const t = Ds(e);
    if (!t) throw new Error("Enter a user name first.");
    const r = this.findByName(t);
    if (r) return r;
    const n = Date.now();
    return this.persist({
      id: _g(),
      name: t,
      createdAt: n,
      updatedAt: n
    });
  }
  async ensure(e) {
    const t = Ds(e);
    if (!t) throw new Error("Enter a user name first.");
    return this.findByName(t) || this.create(t);
  }
  async rename(e, t) {
    const r = this.get(e), n = Ds(t);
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
    const i = yg();
    return this.persist({
      ...n,
      passwordSalt: i,
      passwordHash: Hu(String(t || ""), i),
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
    this.storage?.storeDelete && await this.storage.storeDelete(ll, e), this.accounts = this.accounts.filter((t) => t.id !== e);
  }
};
function xg(e) {
  return new Promise((t, r) => {
    const n = new FileReader();
    n.onload = () => t(String(n.result || "")), n.onerror = () => r(n.error || /* @__PURE__ */ new Error("Could not read the picture.")), n.readAsDataURL(e);
  });
}
async function Ag(e) {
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
function cl(e, t, r) {
  return new Promise((n) => e.toBlob((i) => n(i), t, r));
}
async function Eg(e, t = {}) {
  const r = Math.max(32, Math.min(512, Math.round(t.size || 256))), n = t.maxBytes || 12582912;
  if (!e || !e.size) throw new Error("Choose a picture file first.");
  if (e.type && !/^image\//i.test(e.type)) throw new Error("Choose an image file (PNG, JPEG, WebP, GIF or SVG).");
  if (e.size > n) throw new Error(`The picture is larger than ${Math.round(n / 1048576)} MB. Choose a smaller image.`);
  const i = await Ag(e);
  try {
    if (!i.width || !i.height) throw new Error("The picture has no visible size.");
    const s = document.createElement("canvas");
    s.width = r, s.height = r;
    const a = s.getContext("2d");
    if (!a) throw new Error("This browser cannot resize pictures.");
    const o = Math.min(i.width, i.height), c = Math.max(0, Math.floor((i.width - o) / 2)), u = Math.max(0, Math.floor((i.height - o) / 2));
    a.imageSmoothingEnabled = !0, a.imageSmoothingQuality = "high", a.drawImage(i.image, c, u, o, o, 0, 0, r, r);
    let f = await cl(s, "image/webp", 0.86), d = "image/webp";
    if (f || (a.globalCompositeOperation = "destination-over", a.fillStyle = "#ffffff", a.fillRect(0, 0, r, r), f = await cl(s, "image/jpeg", 0.86), d = "image/jpeg"), !f) throw new Error("The picture could not be saved.");
    if (f.size > 524288 && (f = await cl(s, d === "image/webp" ? "image/webp" : "image/jpeg", 0.65), !f))
      throw new Error("The picture could not be saved.");
    const h = await xg(f);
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
function Zs(e) {
  return (String(e || "").replace(/\s+/g, " ").trim().charAt(0) || "H").toUpperCase();
}
var te = class extends Error {
  code;
  details;
  constructor(e, t, r) {
    super(t), this.name = "HmngError", this.code = e, this.details = r;
  }
};
function Tg(e) {
  return !!(e && typeof e == "object" && e.name === "HmngError");
}
function Wd(e) {
  return e instanceof Error ? e.message : String(e);
}
function Bl(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, n]) => t.indexOf(+r) === -1).map(([r, n]) => n);
}
function ju(e, t = "|") {
  return e.map((r) => Kd(r)).join(t);
}
function Wl(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
var Ig = class {
  constructor(e) {
    this._getter = e, this._value = void 0;
  }
  get value() {
    const e = this._getter;
    return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
  }
};
function Fc(e) {
  return new Ig(e);
}
function Og(e) {
  return e == null;
}
function $c(e) {
  const t = e.startsWith("^") ? 1 : 0, r = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, r);
}
function Pg(e, t) {
  const r = e / t, n = Math.round(r), i = 4 * Number.EPSILON * Math.max(Math.abs(r), 1);
  return Math.abs(r - n) < i ? 0 : r - n;
}
function Gn(e, t, r) {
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
function gn(e) {
  return Ud(e._zod.def) ?? e._zod.def.shape;
}
function Zd(e, t, r) {
  Object.defineProperty(e, t, {
    get() {
      const n = r();
      return Gn(this, t, n), n;
    },
    enumerable: !0,
    configurable: !0
  });
}
function qd(e, t, r) {
  t in e ? Gn(e, t, r) : e[t] = r;
}
function wi(e, t, r, n) {
  const i = gn(t);
  for (const s of r) {
    const a = Object.getOwnPropertyDescriptor(i, s);
    a.enumerable && (a.get ? Zd(e, s, () => {
      const o = t._zod.def.shape[s];
      return n ? n(o, s) : o;
    }) : qd(e, s, n ? n(a.value, s) : a.value));
  }
}
function Mg(e, t) {
  for (const r of Reflect.ownKeys(t)) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.enumerable && (n.get ? Zd(e, r, () => t[r]) : qd(e, r, n.value));
  }
}
function ar(...e) {
  const t = {};
  for (const r of e) {
    const n = Object.getOwnPropertyDescriptors(r);
    Object.assign(t, n);
  }
  return Object.defineProperties({}, t);
}
function Ng(e) {
  return JSON.stringify(e);
}
function zg(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var Gd = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function lo(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
var Cg = /* @__PURE__ */ Fc(() => {
  if (Mr.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
  try {
    return new Function(""), !0;
  } catch {
    return !1;
  }
});
function ji(e) {
  if (lo(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  const r = t.prototype;
  return !(lo(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
function Vd(e) {
  return ji(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var Dg = /* @__PURE__ */ new Set([
  "string",
  "number",
  "symbol"
]);
function Bi(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Vn(e, t, r) {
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
function Lg(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var Jd = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, Rg = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function Fg(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const i = {};
  return wi(i, e, Do(e, t)), Vn(e, ar(r, {
    shape: i,
    checks: []
  }));
}
function Do(e, t) {
  const r = gn(e), n = [];
  for (const i of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(r, i)?.enumerable) throw new Error(`Unrecognized key: "${String(i)}"`);
    t[i] && n.push(i);
  }
  return n;
}
function $g(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
  const i = new Set(Do(e, t)), s = {};
  return wi(s, e, Reflect.ownKeys(gn(e)).filter((a) => !i.has(a))), Vn(e, ar(r, {
    shape: s,
    checks: []
  }));
}
function Hg(e, t) {
  if (!ji(t)) throw new Error("Invalid input to extend: expected a plain object");
  const r = e._zod.def.checks;
  if (r && r.length > 0) {
    const n = gn(e);
    for (const i of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, i) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return Vn(e, ar(e._zod.def, { shape: Yd(e, t) }));
}
function Yd(e, t) {
  const r = {};
  return wi(r, e, Reflect.ownKeys(gn(e))), Mg(r, t), r;
}
function jg(e, t) {
  if (!ji(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
  return Vn(e, ar(e._zod.def, { shape: Yd(e, t) }));
}
function Bg(e, t) {
  if (!t?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const r = {};
  return wi(r, e, Reflect.ownKeys(gn(e))), wi(r, t, Reflect.ownKeys(gn(t))), Vn(e, ar(e._zod.def, {
    shape: r,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  }));
}
function Bu(e, t, r, n = "partial") {
  const i = t._zod.def.checks;
  if (i && i.length > 0) throw new Error(`.${n}() cannot be used on object schemas containing refinements`);
  const s = r ? new Set(Do(t, r)) : void 0, a = {};
  return wi(a, t, Reflect.ownKeys(gn(t)), e && ((o, c) => s && !s.has(c) ? o : new e({
    type: "optional",
    innerType: o
  }))), Vn(t, ar(t._zod.def, {
    shape: a,
    checks: []
  }));
}
function Wg(e, t, r) {
  const n = r ? new Set(Do(t, r)) : void 0, i = {};
  return wi(i, t, Reflect.ownKeys(gn(t)), (s, a) => n && !n.has(a) ? s : new e({
    type: "nonoptional",
    innerType: s
  })), Vn(t, ar(t._zod.def, { shape: i }));
}
function dn(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue !== !0) return !0;
  return !1;
}
function Ug(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue === !1) return !0;
  return !1;
}
function zi(e, t) {
  return t.map((r) => {
    var n;
    return (n = r).path ?? (n.path = []), r.path.unshift(e), r;
  });
}
function Ps(e) {
  return typeof e == "string" ? e : e?.message;
}
function Wu(e) {
  const t = [];
  for (const r of e ?? []) {
    const n = r._zod.def;
    if (!/_(length|size)$|_equals$/.test(n.check)) break;
    const i = n.maximum ?? n.length ?? n.size;
    i >= 0 && t.push([i, r]);
  }
  return t;
}
function Ul(e, t, r) {
  var n;
  for (let i = t; i < e.length; i++) (n = e[i]).schema ?? (n.schema = r);
}
function Hn(e, t, r) {
  var n;
  const i = e.inst?._zod?.traits;
  i?.has("$ZodType") && (i.has("$ZodCheck") ? (n = e).schema ?? (n.schema = e.inst) : e.schema = e.inst);
  const s = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, a = e.message ? e.message : Ps(e.inst?._zod.def?.error?.(e)) ?? Ps(s?.(e)) ?? Ps(t?.error?.(e)) ?? Ps(r.customError?.(e)) ?? Ps(r.localeError?.(e)) ?? "Invalid input", o = {};
  for (const c of Object.keys(e))
    c === "inst" || c === "schema" || c === "continue" || c === "input" || c === "__proto__" || (o[c] = e[c]);
  return o.path ?? (o.path = []), o.message = a, t?.reportInput && (o.input = e.input), o;
}
var Zg = /[\uD800-\uDBFF]/;
function Hc(e) {
  const t = e.length;
  if (!Zg.test(e)) return t;
  let r = t;
  for (let n = 0; n < t - 1; n++) (e.charCodeAt(n) & 64512) === 55296 && (e.charCodeAt(n + 1) & 64512) === 56320 && (r--, n++);
  return r;
}
function jc(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function qg(e) {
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
function oa(...e) {
  const [t, r, n] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: r,
    inst: n
  } : { ...t };
}
function Gg(e, t) {
  for (const r in t) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.get ? Object.defineProperty(e, r, {
      ...n,
      enumerable: !1
    }) : Vg(e, r, n.value);
  }
}
function jn(e, t, r, n = !0) {
  return Object.defineProperty(e, t, {
    configurable: !0,
    writable: !0,
    enumerable: n,
    value: r
  }), r;
}
function Xd(e, t, r) {
  return jn(e, t, r, !1);
}
// @__NO_SIDE_EFFECTS__
function Qd(e, t) {
  for (const r in e) {
    const n = e[r];
    Object.defineProperty(t, r, {
      configurable: !0,
      enumerable: !0,
      get() {
        return jn(this, r, n(this));
      },
      set(i) {
        jn(this, r, i);
      }
    });
  }
  return t;
}
function Vg(e, t, r) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? r : jn(this, t, r.bind(this));
    },
    set(n) {
      jn(this, t, n);
    }
  });
}
function Kg(e, t) {
  const r = Object.getPrototypeOf(e);
  return t in r ? void 0 : r;
}
var ul, En = !1, Jg = {
  configurable: !0,
  get() {
    En = !0;
  }
};
function Je(e, t, r) {
  const n = Object.getPrototypeOf(e._zod);
  if (t in n && ul !== e._zod) {
    ul = void 0;
    return;
  }
  ul = e._zod, Object.defineProperty(n, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, Jg);
      const i = En;
      En = !1;
      try {
        const s = r(this);
        return En ? delete this[t] : Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          value: s
        }), En = En || i, s;
      } catch (s) {
        throw delete this[t], En = En || i, s;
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
function Yg(e, t, r, n) {
  const i = Kg(e, t);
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
var Xg = "~constantCatch";
function Qg(e) {
  const t = () => e;
  return t[Xg] = !0, t;
}
var Uu, fl = {
  value: void 0,
  enumerable: !1
}, Zu = "captureStackTrace" in Error ? Error : null;
function ew(e) {
  const t = Zu;
  if (t) {
    const r = t.stackTraceLimit;
    if (typeof r == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return Zu = null, new e();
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
      fl.value = new i(h);
      try {
        Object.defineProperty(d, "_zod", fl);
      } finally {
        fl.value = void 0;
      }
    }
    if (d._zod.traits.add(e), t(d, h), a) {
      const m = Object.getPrototypeOf(d), w = d._zod.constr.prototype;
      let v = m;
      for (; v && v !== w; ) v = Object.getPrototypeOf(v);
      const y = v ?? m;
      a.has(y) || (a.add(y), Gg(y, s));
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
    const h = n?.Parent ? ew(u) : this;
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
var hi = class extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}, eh = class extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
  }
};
(Uu = globalThis).__zod_globalConfig ?? (Uu.__zod_globalConfig = {});
var Mr = globalThis.__zod_globalConfig;
function Qr(e) {
  return e && Object.assign(Mr, e), Mr;
}
function tw() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, Wl, 2)), e.message;
}
function rw(e) {
  this._zod.message = e;
}
var nw = {
  get: tw,
  set: rw,
  enumerable: !0,
  configurable: !0
}, dl = {
  value: void 0,
  enumerable: !1
}, qu = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), iw = (e, t) => {
  e.name = "$ZodError", dl.value = t, Object.defineProperty(e, "issues", dl), dl.value = void 0, Object.defineProperty(e, "message", nw);
  const r = Object.getPrototypeOf(e);
  qu.has(r) || (qu.add(r), Object.defineProperty(r, "toString", {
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
}, sw = /* @__PURE__ */ q("$ZodError", iw);
function aw(e, t, r) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
    value: r(),
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[t] = r()), e[t];
}
function ow(e, t = (r) => r.message) {
  const r = {}, n = [];
  for (const i of e.issues) i.path.length > 0 ? aw(r, i.path[0], () => []).push(t(i)) : n.push(t(i));
  return {
    formErrors: n,
    fieldErrors: r
  };
}
function lw(e, t = (r) => r.message) {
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
function Lo(e, t) {
  return {
    callee: t?.callee ?? e,
    Err: t?.Err
  };
}
var Bc = (e) => {
  const t = (r, n, i, s) => {
    const a = i ? {
      ...i,
      async: !1
    } : { async: !1 }, o = r._zod.run({
      value: n,
      issues: []
    }, a);
    if (o instanceof Promise) throw new hi();
    if (o.issues.length) {
      const c = new (s?.Err ?? e)(o.issues.map((u) => Hn(u, a, Qr())));
      throw Gd(c, s?.callee ?? t), c;
    }
    return o.value;
  };
  return t;
}, Wc = (e) => {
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
      const c = new (s?.Err ?? e)(o.issues.map((u) => Hn(u, a, Qr())));
      throw Gd(c, s?.callee ?? t), c;
    }
    return o.value;
  };
  return t;
}, Uc = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    async: !1
  } : { async: !1 }, s = t._zod.run({
    value: r,
    issues: []
  }, i);
  if (s instanceof Promise) throw new hi();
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
      return n || (n = new e(t.map((i) => Hn(i, r, Qr()))), t = void 0, r = void 0), n;
    },
    set error(i) {
      n = i, t = void 0, r = void 0;
    }
  };
}
var Zc = (e) => async (t, r, n) => {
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
}, cw = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), uw = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), fw = ((e, t, r) => {
  const n = e._zod.bag.validator;
  if (n !== void 0) {
    if (n(t) !== cw) return !0;
    if (n.definite === !0 && r === void 0) return !1;
  }
  return dw(e, t, r);
});
function dw(e, t, r) {
  const n = r ? {
    ...r,
    async: !1,
    abortEarly: !0
  } : {
    async: !1,
    abortEarly: !0
  }, i = e._zod.bag.fallbackRun;
  let s;
  if (i ? (n[uw] = !0, s = i({
    value: t,
    issues: []
  }, n)) : s = e._zod.run({
    value: t,
    issues: []
  }, n), s instanceof Promise) throw new hi();
  return s.issues.length === 0;
}
var hw = async (e, t, r) => {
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
}, pw = (e) => {
  const t = Bc(e), r = (n, i, s, a) => {
    const o = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return t(n, i, o, Lo(r, a));
  };
  return r;
}, mw = (e) => {
  const t = Bc(e), r = (n, i, s, a) => t(n, i, s, Lo(r, a));
  return r;
}, vw = (e) => {
  const t = Wc(e), r = async (n, i, s, a) => {
    const o = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return await t(n, i, o, Lo(r, a));
  };
  return r;
}, gw = (e) => {
  const t = Wc(e), r = async (n, i, s, a) => await t(n, i, s, Lo(r, a));
  return r;
}, ww = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Uc(e)(t, r, i);
}, bw = (e) => (t, r, n) => Uc(e)(t, r, n), _w = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Zc(e)(t, r, i);
}, yw = (e) => async (t, r, n) => Zc(e)(t, r, n), kw = /^[cC][0-9a-z]{6,}$/, Sw = /^[0-9a-z]+$/, xw = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, Aw = /^[0-9a-vA-V]{20}$/, Ew = /^[A-Za-z0-9]{27}$/, Tw = /^[a-zA-Z0-9_-]{21}$/;
function Iw(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var Ow = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Pw = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Gu = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Mw = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Nw = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function zw() {
  return new RegExp(Nw, "u");
}
var Cw = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Dw = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Lw = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Rw = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Fw = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, $w = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, Hw = /^https?$/, jw = /^\+[1-9]\d{6,14}$/, rh = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function Bw(e) {
  return new RegExp(`^${e}$`);
}
var Ww = /* @__PURE__ */ Bw(rh);
function Zl(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Uw(e) {
  return new RegExp(`^${Zl(e)}$`);
}
function Zw(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${Zl({
    precision: e.precision,
    seconds: !0
  })}(?:${t.join("|")})`, n = e.local ? `${r}|${Zl({ precision: e.precision })}` : r;
  return new RegExp(`^${rh}T(?:${n})$`);
}
var qw = /^[\s\S]{0,}$/, Gw = /^-?\d+$/, qc = /^-?\d+(?:\.\d+)?$/, Vw = /^(?:true|false)$/i, Kw = /^[^A-Z]*$/, Jw = /^[^a-z]*$/, Qt = /* @__PURE__ */ q("$ZodCheck", (e, t) => {
  var r;
  e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
}), Gc = (e) => {
  const t = e.value;
  return !Og(t) && t.length !== void 0;
}, co = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, nh = /* @__PURE__ */ q("$ZodCheckLessThan", (e, t) => {
  Qt.init(e, t);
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
}), ih = /* @__PURE__ */ q("$ZodCheckGreaterThan", (e, t) => {
  Qt.init(e, t);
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
}), Yw = /* @__PURE__ */ q("$ZodCheckMultipleOf", (e, t) => {
  Qt.init(e, t), e._zod.check = (r) => {
    if (typeof r.value != typeof t.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof r.value == "bigint" ? t.value !== BigInt(0) && r.value % t.value === BigInt(0) : Pg(r.value, t.value) === 0) || r.issues.push({
      origin: typeof r.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Xw = /* @__PURE__ */ q("$ZodCheckNumberFormat", (e, t) => {
  Qt.init(e, t), t.format = t.format || "float64";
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
}), Qw = /* @__PURE__ */ q("$ZodCheckMaxLength", (e, t) => {
  var r;
  Qt.init(e, t), (r = e._zod.def).when ?? (r.when = Gc), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s > t.maximum ? Hc(i) : s) <= t.maximum) return;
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
}), eb = /* @__PURE__ */ q("$ZodCheckMinLength", (e, t) => {
  var r;
  Qt.init(e, t), (r = e._zod.def).when ?? (r.when = Gc), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s >= t.minimum && s < t.minimum * 2 ? Hc(i) : s) >= t.minimum) return;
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
}), tb = /* @__PURE__ */ q("$ZodCheckLengthEquals", (e, t) => {
  var r;
  Qt.init(e, t), (r = e._zod.def).when ?? (r.when = Gc), e._zod.check = (n) => {
    const i = n.value, s = i.length, a = typeof i == "string" && s >= t.length && s <= t.length * 2 ? Hc(i) : s;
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
}), Ro = /* @__PURE__ */ q("$ZodCheckStringFormat", (e, t) => {
  var r, n;
  Qt.init(e, t), t.pattern ? (r = e._zod).check ?? (r.check = (i) => {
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
}), rb = /* @__PURE__ */ q("$ZodCheckRegex", (e, t) => {
  Ro.init(e, t), e._zod.check = (r) => {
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
}), nb = /* @__PURE__ */ q("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = Kw), Ro.init(e, t);
}), ib = /* @__PURE__ */ q("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = Jw), Ro.init(e, t);
}), sb = /* @__PURE__ */ q("$ZodCheckIncludes", (e, t) => {
  Qt.init(e, t);
  const r = Bi(t.includes);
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
}), ab = /* @__PURE__ */ q("$ZodCheckStartsWith", (e, t) => {
  Qt.init(e, t);
  const r = new RegExp(`^${Bi(t.prefix)}.*`);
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
}), ob = /* @__PURE__ */ q("$ZodCheckEndsWith", (e, t) => {
  Qt.init(e, t);
  const r = new RegExp(`.*${Bi(t.suffix)}$`);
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
}), lb = /* @__PURE__ */ q("$ZodCheckOverwrite", (e, t) => {
  Qt.init(e, t), e._zod.check = (r) => {
    r.value = t.tx(r.value);
  };
}), cb = class {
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
}, ub = {
  major: 4,
  minor: 6,
  patch: 7
}, kt = /* @__PURE__ */ q("$ZodType", (e, t) => {
  var r;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = ub;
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
          if (Ug(o) || !h._zod.def.when(o)) continue;
        } else if (f) continue;
        const p = o.issues.length, m = h._zod.check(o);
        if (m instanceof Promise && u?.async === !1) throw new hi();
        if (d || m instanceof Promise) d = (d ?? Promise.resolve()).then(async () => {
          await m, o.issues.length !== p && (Ul(o.issues, p, e), f || (f = dn(o, p)));
        });
        else {
          if (o.issues.length === p) continue;
          Ul(o.issues, p, e), f || (f = dn(o, p));
        }
      }
      return d ? d.then(() => o) : o;
    }, a = (o, c, u) => {
      if (dn(o))
        return o.aborted = !0, o;
      const f = s(c, i, u);
      if (f instanceof Promise) {
        if (u.async === !1) throw new hi();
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
        if (c.async === !1) throw new hi();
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
    jn(this, "~standard", e);
  }
}), sh = (e, t) => e.issues.length ? { issues: e.issues.map((r) => Hn(r, t, Qr())) } : { value: e.value };
async function fb(e, t) {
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
      return fb(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
var Vc = /* @__PURE__ */ q("$ZodString", (e, t) => {
  kt.init(e, t), e._zod.pattern = t.pattern ?? qw, e._zod.parse = (r, n) => {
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
}), mt = /* @__PURE__ */ q("$ZodStringFormat", (e, t) => {
  Ro.init(e, t), Vc.init(e, t);
}), db = /* @__PURE__ */ q("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = Pw), mt.init(e, t);
}), hb = /* @__PURE__ */ q("$ZodUUID", (e, t) => {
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
    t.pattern ?? (t.pattern = Gu(r));
  } else t.pattern ?? (t.pattern = Gu());
  mt.init(e, t);
}), pb = /* @__PURE__ */ q("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = Mw), mt.init(e, t);
});
function oh(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function mb(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? oh(e) || 2 : vb(e, t);
}
function vb(e, t) {
  if (!t.normalize && t.protocol?.source === Hw.source && !/^https?:\/\//i.test(e)) return 1;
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
var gb = /[\t\n\r]/g;
function Vu(e) {
  return e.replace(gb, "");
}
function wb(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function bb(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var _b = /* @__PURE__ */ q("$ZodURL", (e, t) => {
  mt.init(e, t), e._zod.check = (r) => {
    try {
      const n = r.value.trim(), i = mb(n, t);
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
        r.value = Vu(n);
        return;
      }
      t.hostname && !wb(i, t.hostname) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !bb(i, t.protocol) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), r.value = t.normalize ? i.href : Vu(n);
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
}), yb = /* @__PURE__ */ q("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = zw()), mt.init(e, t);
}), kb = /* @__PURE__ */ q("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? Tw : Iw(t.length)), mt.init(e, t);
}), Sb = /* @__PURE__ */ q("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = kw), mt.init(e, t);
}), xb = /* @__PURE__ */ q("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = Sw), mt.init(e, t);
}), Ab = /* @__PURE__ */ q("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = xw), mt.init(e, t);
}), Eb = /* @__PURE__ */ q("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = Aw), mt.init(e, t);
}), Tb = /* @__PURE__ */ q("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = Ew), mt.init(e, t);
}), Ib = /* @__PURE__ */ q("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Zw(t)), mt.init(e, t);
}), Ob = /* @__PURE__ */ q("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Ww), mt.init(e, t);
}), Pb = /* @__PURE__ */ q("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = Uw(t)), mt.init(e, t);
}), Mb = /* @__PURE__ */ q("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = Ow), mt.init(e, t);
}), Nb = /* @__PURE__ */ q("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Cw), mt.init(e, t);
}), zb = /^[0-9a-fA-F:.]+$/;
function lh(e) {
  return zb.test(e) ? oh(`http://[${e}]`) : !1;
}
var Cb = /* @__PURE__ */ q("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = Dw), mt.init(e, t), e._zod.check = (r) => {
    lh(r.value) || r.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Db = /* @__PURE__ */ q("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = Lw), mt.init(e, t);
});
function Lb(e) {
  const t = e.split("/");
  if (t.length !== 2) return !1;
  const [r, n] = t;
  if (!n) return !1;
  const i = Number(n);
  return `${i}` !== n || i < 0 || i > 128 ? !1 : lh(r);
}
var Rb = /* @__PURE__ */ q("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = Rw), mt.init(e, t), e._zod.check = (r) => {
    Lb(r.value) || r.issues.push({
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
var uh = /^[0-9a-zA-Z+/]*={0,2}$/, Fb = /* @__PURE__ */ q("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = uh), mt.init(e, t), e._zod.check = (r) => {
    ch(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Kc = /^[A-Za-z0-9_-]*$/;
function $b(e) {
  if (!Kc.test(e)) return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/");
  return ch(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var Hb = /* @__PURE__ */ q("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = Kc), mt.init(e, t), e._zod.check = (r) => {
    $b(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), jb = /* @__PURE__ */ q("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = jw), mt.init(e, t);
});
function Bb(e, t = null) {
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
var Wb = /* @__PURE__ */ q("$ZodJWT", (e, t) => {
  mt.init(e, t), e._zod.check = (r) => {
    Bb(r.value, t.alg) || r.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), fh = /* @__PURE__ */ q("$ZodNumber", (e, t) => {
  kt.init(e, t), e._zod.pattern = qc, e._zod.parse = (r, n) => {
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
}), Ub = /* @__PURE__ */ q("$ZodNumberFormat", (e, t) => {
  Xw.init(e, t), fh.init(e, t);
}), Zb = /* @__PURE__ */ q("$ZodBoolean", (e, t) => {
  kt.init(e, t), e._zod.pattern = Vw, e._zod.parse = (r, n) => {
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
}), qb = /* @__PURE__ */ q("$ZodUnknown", (e, t) => {
  kt.init(e, t), e._zod.parse = (r) => r;
}), Gb = /* @__PURE__ */ q("$ZodNever", (e, t) => {
  kt.init(e, t), e._zod.parse = (r, n) => (r.issues.push({
    expected: "never",
    code: "invalid_type",
    input: r.value,
    inst: e
  }), r);
});
function Vb(e, t) {
  const r = Wu(e._zod.def.checks);
  if (!r.length) return;
  const n = Math.min(...r.map((s) => s[0])), i = e._zod.parse;
  e._zod.parse = (s, a) => {
    const o = t(s.value);
    if (o > n && !a?.skipChecks && a?.direction !== "backward") {
      for (const [c, u] of Wu(e._zod.def.checks)) if (o > c && u._zod.def.when(s)) {
        const f = s.issues.length;
        return u._zod.check(s), s.issues[f].continue = !1, Ul(s.issues, f, e), s;
      }
    }
    return i(s, a);
  };
}
var Kb = (e) => Array.isArray(e) ? e.length : -1;
function Ku(e, t, r) {
  e.issues.length && t.issues.push(...zi(r, e.issues)), t.value[r] = e.value;
}
var Jb = /* @__PURE__ */ q("$ZodArray", (e, t) => {
  kt.init(e, t);
  const r = Mr.memoizer;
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
      if (f instanceof Promise) a.push(f.then((d) => Ku(d, n, c)));
      else if (Ku(f, n, c), o && f.issues.length !== 0 && dn(f)) break;
    }
    return a.length ? Promise.all(a).then(() => n) : n;
  }, Vb(e, Kb);
});
function uo(e, t, r, n, i, s) {
  const a = r in n, o = s === "optional";
  if (!(!a && o && i === "optional")) {
    if (e.issues.length) {
      if (i !== void 0 && o && !a) return;
      t.issues.push(...zi(r, e.issues));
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
var Yb = [];
function dh(e) {
  const t = Object.keys(e.shape), r = Object.getOwnPropertySymbols(e.shape), n = r.length ? r : Yb, i = n.length ? [...t, ...n] : t;
  for (const a of i) if (!e.shape?.[a]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(a)}": expected a Zod schema`);
  const s = Lg(e.shape);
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
var Xb = /* @__PURE__ */ q("$ZodObject", (e, t) => {
  kt.init(e, t);
  const r = Object.getOwnPropertyDescriptor(t, "shape"), n = r?.get ? r.get.raw : t.shape ?? {};
  if (n) {
    const u = () => {
      const f = { ...n };
      return Object.defineProperty(t, "shape", { value: f }), u.raw = f, f;
    };
    u.raw = n, Object.defineProperty(t, "shape", { get: u });
  }
  const i = Fc(() => dh(t));
  Je(e, "propValues", (u) => {
    const f = u.def.shape, d = {};
    for (const h in f) {
      const p = f[h]._zod;
      if (p.values) {
        Object.prototype.hasOwnProperty.call(d, h) || Gn(d, h, /* @__PURE__ */ new Set());
        for (const m of p.values) d[h].add(m);
        p.optin !== void 0 && d[h].add(void 0);
      }
    }
    return d;
  });
  const s = lo, a = t.catchall;
  let o;
  const c = Mr.memoizer;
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
        if (dn(u, w)) break;
        w = u.issues.length;
      }
      if (v === "__proto__") continue;
      const y = p[v], S = y._zod.optin, _ = y._zod.optout, T = y._zod.run({
        value: d[v],
        issues: []
      }, f);
      T instanceof Promise ? h.push(T.then((A) => uo(A, u, v, d, S, _))) : uo(T, u, v, d, S, _);
    }
    return a ? hh(h, d, u, f, i.value, e, m === !0) : h.length ? Promise.all(h).then(() => u) : u;
  };
}), Qb = /* @__PURE__ */ q("$ZodObjectJIT", (e, t) => {
  Xb.init(e, t);
  const r = e._zod.parse, n = Fc(() => dh(t)), i = Mr.memoizer, s = (p) => {
    const m = n.value, w = m.symbolKeys, v = new cb(["payload", "ctx"], {
      shape: p,
      inst: e,
      memo: i,
      syms: w
    }), y = (A) => `shape[${A}]._zod.run({ value: input[${A}], issues: [] }, ctx)`, S = (A, O) => `
          let ${A}_ab = false;
          for (let i = 0; i < ${A}.issues.length; i++) {
            const iss = ${A}.issues[i];
            iss.path = iss.path ? [${O}, ...iss.path] : [${O}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${A}_ab = true;
          }
          if (${A}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    v.write("const input = payload.value;");
    const _ = /* @__PURE__ */ Object.create(null);
    let T = 0;
    for (const A of m.allKeys) _[A] = `key_${T++}`;
    v.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const A of m.allKeys) {
      if (A === "__proto__") continue;
      const O = _[A], I = typeof A == "symbol" ? `syms[${w.indexOf(A)}]` : Ng(A), j = `${I} in input`, F = p[A], B = F?._zod?.optin, G = B !== void 0, pe = F?._zod?.optout === "optional";
      if (v.write(`const ${O} = ${y(I)};`), G && pe) {
        const oe = B === "optional" ? `${O}_present` : `${O}.value !== undefined || ${O}_present`;
        v.write(`
        const ${O}_present = ${j};
        if (!${O}.issues.length || ${O}_present) {
          if (${O}.issues.length) {${S(O, I)}
          }

          if (${oe}) {
            newResult[${I}] = ${O}.value;
          }
        }

      `);
      } else G ? (v.write(`
        if (${O}.issues.length) {${S(O, I)}
        }
      `), B === "defaulted" ? v.write(`newResult[${I}] = ${O}.value;`) : v.write(`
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
  const o = lo, c = !Mr.jitless, f = c && Cg.value, d = t.catchall;
  let h;
  e._zod.parse = (p, m) => {
    h ?? (h = n.value);
    const w = p.value;
    return o(w) ? c && f && m?.async === !1 && m.jitless !== !0 ? (a || (a = s(t.shape)), p = a(p, m), d ? hh([], w, p, m, h, e, m?.abortEarly === !0) : p) : r(p, m) : (p.issues.push({
      expected: "object",
      code: "invalid_type",
      input: w,
      inst: e
    }), p);
  };
});
function Ju(e, t, r, n) {
  for (const s of e) if (s.issues.length === 0)
    return t.value = s.value, t;
  const i = e.filter((s) => !dn(s));
  return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: r,
    errors: e.map((s) => s.issues.map((a) => Hn(a, n, Qr())))
  }), t);
}
var e_ = /* @__PURE__ */ q("$ZodUnion", (e, t) => {
  kt.init(e, t), Je(e, "optin", (n) => n.def.options.some((i) => i._zod.optin === "defaulted") ? "defaulted" : n.def.options.some((i) => i._zod.optin !== void 0) ? "optional" : void 0), Je(e, "optout", (n) => n.def.options.some((i) => i._zod.optout === "optional") ? "optional" : void 0), Je(e, "values", (n) => {
    if (n.def.options.every((i) => i._zod.values)) return new Set(n.def.options.flatMap((i) => Array.from(i._zod.values)));
  }), Je(e, "pattern", (n) => {
    if (n.def.options.every((i) => i._zod.pattern)) {
      const i = n.def.options.map((s) => s._zod.pattern);
      return new RegExp(`^(${i.map((s) => $c(s.source)).join("|")})$`);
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
    return s ? Promise.all(a).then((o) => Ju(o, n, e, i)) : Ju(a, n, e, i);
  };
}), t_ = /* @__PURE__ */ q("$ZodIntersection", (e, t) => {
  kt.init(e, t), e._zod.parse = (r, n) => {
    const i = r.value, s = t.left._zod.run({
      value: i,
      issues: []
    }, n), a = t.right._zod.run({
      value: i,
      issues: []
    }, n);
    return s instanceof Promise || a instanceof Promise ? Promise.all([s, a]).then(([o, c]) => Yu(r, o, c)) : Yu(r, s, a);
  };
});
function ql(e, t) {
  if (e === t) return {
    valid: !0,
    data: e
  };
  if (e instanceof Date && t instanceof Date && +e == +t) return {
    valid: !0,
    data: e
  };
  if (ji(e) && ji(t)) {
    const r = Object.keys(t), n = Object.keys(e).filter((s) => r.indexOf(s) !== -1), i = {
      ...e,
      ...t
    };
    Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
    for (const s of n) {
      if (s === "__proto__") continue;
      const a = ql(e[s], t[s]);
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
      const i = ql(e[n], t[n]);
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
function Yu(e, t, r) {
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
  const c = ql(t.value, r.value);
  if (!c.valid) {
    if (dn(e)) return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
  }
  return e.value = c.data, e;
}
var r_ = /* @__PURE__ */ q("$ZodRecord", (e, t) => {
  kt.init(e, t);
  const r = Mr.memoizer;
  r?.attach(e), e._zod.parse = (n, i) => {
    const s = n.value;
    if (!ji(s))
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
            issues: d.issues.map((m) => Hn(m, i, Qr())),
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
          m.issues.length && n.issues.push(...zi(f, m.issues)), n.value[h] = m.value;
        })) : (p.issues.length && n.issues.push(...zi(f, p.issues)), n.value[h] = p.value);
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
        if (typeof u == "string" && qc.test(u) && f.issues.length) {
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
            issues: f.issues.map((p) => Hn(p, i, Qr())),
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
          p.issues.length && n.issues.push(...zi(u, p.issues)), n.value[d] = p.value;
        })) : (h.issues.length && n.issues.push(...zi(u, h.issues)), n.value[d] = h.value);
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
}), n_ = /* @__PURE__ */ q("$ZodEnum", (e, t) => {
  kt.init(e, t);
  const r = Bl(t.entries), n = new Set(r);
  e._zod.values = n, Je(e, "pattern", (i) => {
    const s = Bl(i.def.entries).filter((a) => Dg.has(typeof a));
    return new RegExp(s.length ? `^(${s.map((a) => Bi(a.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (i, s) => {
    const a = i.value;
    return n.has(a) || i.issues.push({
      code: "invalid_value",
      values: r,
      input: a,
      inst: e
    }), i;
  };
}), i_ = /* @__PURE__ */ q("$ZodLiteral", (e, t) => {
  kt.init(e, t);
  const r = new Set(t.values);
  e._zod.values = r, Je(e, "pattern", (n) => {
    const i = n.def.values;
    return new RegExp(i.length ? `^(${i.map((s) => typeof s == "string" ? Bi(s) : s ? Bi(s.toString()) : String(s)).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (n, i) => {
    const s = n.value;
    return r.has(s) || n.issues.push({
      code: "invalid_value",
      values: t.values,
      input: s,
      inst: e
    }), n;
  };
}), s_ = /* @__PURE__ */ q("$ZodTransform", (e, t) => {
  kt.init(e, t), e._zod.optin = "optional", Mr.memoizer?.guard(e), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new eh(e.constructor.name);
    const i = t.transform(r.value, r);
    if (n.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((s) => (r.value = s, r));
    if (i instanceof Promise) throw new hi();
    return r.value = i, r;
  };
});
function Xu(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
var ph = /* @__PURE__ */ q("$ZodOptional", (e, t) => {
  kt.init(e, t), Je(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", Je(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? /* @__PURE__ */ new Set([...n, void 0]) : void 0;
  }), Je(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${$c(n.source)})?$`) : void 0;
  }), e._zod.parse = (r, n) => {
    if (r.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted") return r;
      const i = t.innerType._zod.run({
        value: r.value,
        issues: []
      }, n);
      return i instanceof Promise ? i.then((s) => Xu(r, s)) : Xu(r, i);
    }
    return t.innerType._zod.run(r, n);
  };
}), a_ = /* @__PURE__ */ q("$ZodExactOptional", (e, t) => {
  ph.init(e, t), Je(e, "values", (r) => r.def.innerType._zod.values), Je(e, "pattern", (r) => r.def.innerType._zod.pattern), e._zod.parse = (r, n) => t.innerType._zod.run(r, n);
}), o_ = /* @__PURE__ */ q("$ZodNullable", (e, t) => {
  kt.init(e, t), Je(e, "optin", (r) => r.def.innerType._zod.optin), Je(e, "optout", (r) => r.def.innerType._zod.optout), Je(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${$c(n.source)}|null)$`) : void 0;
  }), Je(e, "values", (r) => r.def.innerType._zod.values ? /* @__PURE__ */ new Set([...r.def.innerType._zod.values, null]) : void 0), e._zod.parse = (r, n) => r.value === null ? r : t.innerType._zod.run(r, n);
}), l_ = /* @__PURE__ */ q("$ZodDefault", (e, t) => {
  kt.init(e, t), e._zod.optin = "defaulted", Je(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    if (r.value === void 0)
      return r.value = t.defaultValue, r;
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => Qu(s, t)) : Qu(i, t);
  };
});
function Qu(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
var c_ = /* @__PURE__ */ q("$ZodPrefault", (e, t) => {
  kt.init(e, t), e._zod.optin = "defaulted", Je(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => (n.direction === "backward" || r.value === void 0 && (r.value = t.defaultValue), t.innerType._zod.run(r, n));
}), u_ = /* @__PURE__ */ q("$ZodNonOptional", (e, t) => {
  kt.init(e, t), Je(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? new Set([...n].filter((i) => i !== void 0)) : void 0;
  }), e._zod.parse = (r, n) => {
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => ef(s, e)) : ef(i, e);
  };
});
function ef(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function tf(e, t, r, n) {
  return t.issues.length ? (e.value = r.catchValue({
    ...t,
    value: e.value,
    error: { issues: t.issues.map((i) => Hn(i, n, Qr())) },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var f_ = /* @__PURE__ */ q("$ZodCatch", (e, t) => {
  kt.init(e, t), Je(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), Je(e, "optout", (r) => r.def.innerType._zod.optout), Je(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run({
      value: r.value,
      issues: []
    }, n);
    return i instanceof Promise ? i.then((s) => tf(r, s, t, n)) : tf(r, i, t, n);
  };
}), d_ = /* @__PURE__ */ q("$ZodPipe", (e, t) => {
  kt.init(e, t), Je(e, "values", (r) => r.def.in._zod.values), Je(e, "optin", (r) => r.def.in._zod.optin), Je(e, "optout", (r) => r.def.out._zod.optout), Je(e, "propValues", (r) => r.def.in._zod.propValues), e._zod.parse = (r, n) => {
    if (n.direction === "backward") {
      const s = t.out._zod.run(r, n);
      return s instanceof Promise ? s.then((a) => za(a, t.in, n)) : za(s, t.in, n);
    }
    const i = t.in._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => za(s, t.out, n)) : za(i, t.out, n);
  };
});
function za(e, t, r) {
  return e.issues.some((n) => n.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
    value: e.value,
    issues: e.issues
  }, r);
}
var h_ = /* @__PURE__ */ q("$ZodReadonly", (e, t) => {
  kt.init(e, t), Je(e, "propValues", (r) => r.def.innerType._zod.propValues), Je(e, "values", (r) => r.def.innerType._zod.values), Je(e, "optin", (r) => r.def.innerType?._zod?.optin), Je(e, "optout", (r) => r.def.innerType?._zod?.optout), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then(rf) : rf(i);
  };
});
function rf(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
var p_ = /* @__PURE__ */ q("$ZodCustom", (e, t) => {
  Qt.init(e, t), kt.init(e, t), e._zod.parse = (r, n) => r, e._zod.check = (r) => {
    const n = r.value, i = t.fn(n);
    if (i instanceof Promise) return i.then((s) => nf(s, r, n, e));
    nf(i, r, n, e);
  };
});
function nf(e, t, r, n) {
  if (!e) {
    const i = {
      code: "custom",
      input: r,
      inst: n,
      path: [...n._zod.def.path ?? []],
      continue: !n._zod.def.abort
    };
    n._zod.def.params && (i.params = n._zod.def.params), t.issues.push(oa(i));
  }
}
var m_ = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, Gl = "~memo", sf = [];
function mh(e) {
  return e !== null && typeof e == "object";
}
function hl(e) {
  return e.map((t) => t.path ? {
    ...t,
    path: t.path.slice()
  } : { ...t });
}
var vh = /* @__PURE__ */ new WeakMap(), Ls = 0, Za = 1, qs = 2;
function qa(e, t, r) {
  const n = vh.get(e);
  if (n !== void 0) return n ? qs : Ls;
  if (t.has(e)) return qs;
  t.add(e);
  let i = Ls;
  const s = (u) => {
    if (i !== qs && u?._zod) {
      const f = qa(u, t, r);
      f > i && (i = f);
    }
  }, a = (u, f) => {
    let d = Ls;
    for (const h of Reflect.ownKeys(u)) {
      const p = Object.getOwnPropertyDescriptor(u, h);
      if (f && !p.enumerable) continue;
      const m = p.get ? Za : p.value?._zod ? qa(p.value, t, r) : Ls;
      m > d && (d = m);
    }
    return d;
  }, o = (u) => {
    u > i && (i = u);
  }, c = e._zod.def;
  switch (c.type) {
    case "object": {
      const u = Ud(c);
      o(u ? a(u, !0) : Za), s(c.catchall);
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
      o(u ? qa(u, t, !1) : Za);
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
  return t.delete(e), v_(e, i);
}
function v_(e, t) {
  return t !== Za && vh.set(e, t === qs), t;
}
function g_(e, t) {
  let r = e.buckets.get(t);
  return r || (r = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, r)), r;
}
var Ca, Da = [], w_ = {
  alloc(e, t, r) {
    const n = Ca;
    if (!n) return r;
    Ca = void 0;
    const i = {
      value: r,
      issues: null
    };
    return n.set(t.value, i), Da.push(i), r;
  },
  guard(e) {
    var t;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const r = e._zod.parse, n = (i, s) => {
        if (s.direction !== "backward" && __(s, i.value)) throw new m_();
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
          const y = qa(e, /* @__PURE__ */ new Set(), !1);
          if (y === Ls)
            return e._zod.parse = a, e._zod.run === o && (e._zod.run = a), a(c, u);
          y === qs || n ? r = !0 : n = !0;
        }
        const f = c.value;
        if (!mh(f)) return a(c, u);
        let d = u[Gl];
        d || (d = {
          buckets: /* @__PURE__ */ new WeakMap(),
          backEdges: void 0
        }, u[Gl] = d);
        let h;
        i === u ? h = s : (h = g_(d, e), i = u, s = h);
        const p = h.get(f);
        if (p)
          return c.value = p.value, p.issues ? p.issues.length && c.issues.push(...hl(p.issues)) : (c.memo = !0, d.backEdges ?? (d.backEdges = /* @__PURE__ */ new WeakSet()), d.backEdges.add(p.value)), c;
        Ca = h;
        const m = Da.length, w = a(c, u);
        Ca = void 0;
        const v = Da.length > m ? Da.pop() : void 0;
        return w instanceof Promise ? w.then((y) => (v && (v.issues = y.issues.length ? hl(y.issues) : sf), y)) : (v && (v.issues = w.issues.length ? hl(w.issues) : sf), w);
      };
      e._zod.parse = o, e._zod.run === a && (e._zod.run = o);
    });
  }
};
function b_() {
  return w_;
}
function __(e, t) {
  const r = e[Gl]?.backEdges;
  return r !== void 0 && mh(t) && r.has(t);
}
var y_ = () => {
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
        return `Invalid input: expected ${i(s.expected)}, received ${i(qg(s.input), s.input)}`;
      case "invalid_value":
        return s.values.length === 1 ? `Invalid input: expected ${Kd(s.values[0])}` : `Invalid option: expected one of ${ju(s.values, "|")}`;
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
        return `Unrecognized key${s.keys.length > 1 ? "s" : ""}: ${ju(s.keys, ", ")}`;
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
function k_() {
  return { localeError: y_() };
}
var af, S_ = class {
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
function x_() {
  return new S_();
}
(af = globalThis).__zod_globalRegistry ?? (af.__zod_globalRegistry = x_());
var Rs = globalThis.__zod_globalRegistry;
function gh(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function A_(e, t) {
  return new e(gh({
    type: "string",
    ..._e(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function E_(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function T_(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function I_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function O_(e, t) {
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
function P_(e, t) {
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
function M_(e, t) {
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
function N_(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function z_(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function C_(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function D_(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function L_(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function R_(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function F_(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $_(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function H_(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function j_(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function B_(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function W_(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function U_(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Z_(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function q_(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function G_(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function V_(e, t) {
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
function K_(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function J_(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Y_(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function X_(e, t) {
  return new e(gh({
    type: "number",
    checks: [],
    ..._e(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function Q_(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ey(e, t) {
  return new e({
    type: "boolean",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ty(e) {
  return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function ry(e, t) {
  return new e({
    type: "never",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function of(e, t) {
  return new nh({
    check: "less_than",
    ..._e(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function pl(e, t) {
  return new nh({
    check: "less_than",
    ..._e(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function lf(e, t) {
  return new ih({
    check: "greater_than",
    ..._e(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function ml(e, t) {
  return new ih({
    check: "greater_than",
    ..._e(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function cf(e, t) {
  return new Yw({
    check: "multiple_of",
    ..._e(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function wh(e, t) {
  return new Qw({
    check: "max_length",
    ..._e(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function fo(e, t) {
  return new eb({
    check: "min_length",
    ..._e(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function bh(e, t) {
  return new tb({
    check: "length_equals",
    ..._e(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function ny(e, t) {
  return new rb({
    check: "string_format",
    format: "regex",
    ..._e(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function iy(e) {
  return new nb({
    check: "string_format",
    format: "lowercase",
    ..._e(e)
  });
}
// @__NO_SIDE_EFFECTS__
function sy(e) {
  return new ib({
    check: "string_format",
    format: "uppercase",
    ..._e(e)
  });
}
// @__NO_SIDE_EFFECTS__
function ay(e, t) {
  return new sb({
    check: "string_format",
    format: "includes",
    ..._e(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function oy(e, t) {
  return new ab({
    check: "string_format",
    format: "starts_with",
    ..._e(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function ly(e, t) {
  return new ob({
    check: "string_format",
    format: "ends_with",
    ..._e(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function Ji(e) {
  return new lb({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function cy(e) {
  return /* @__PURE__ */ Ji((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function uy() {
  return /* @__PURE__ */ Ji((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function fy() {
  return /* @__PURE__ */ Ji((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function dy() {
  return /* @__PURE__ */ Ji((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function hy() {
  return /* @__PURE__ */ Ji((e) => zg(e));
}
// @__NO_SIDE_EFFECTS__
function py(e, t, r) {
  return new e({
    type: "array",
    element: t,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function my(e, t, r) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function vy(e, t) {
  const r = /* @__PURE__ */ gy((n) => (n.addIssue = (i) => {
    if (typeof i == "string") n.issues.push(oa(i, n.value, r._zod.def));
    else {
      const s = i;
      s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = n.value), s.inst ?? (s.inst = r), s.continue ?? (s.continue = !r._zod.def.abort), n.issues.push(oa(s));
    }
  }, e(n.value, n)), t);
  return r;
}
// @__NO_SIDE_EFFECTS__
function gy(e, t) {
  const r = new Qt({
    check: "custom",
    ..._e(t)
  });
  return r._zod.check = e, r;
}
function Gs(e, ...t) {
  for (const r of t) for (const n of Reflect.ownKeys(r)) Object.prototype.propertyIsEnumerable.call(r, n) && Gn(e, n, r[n]);
  return e;
}
function _h(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? Rs,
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
function Bn(e, t, r, n, i) {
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
  return c && Gs(a.schema, c), t.io === "input" && Bt(e) && (delete a.schema.examples, delete a.schema.default), t.io === "input" && "_prefault" in a.schema && ((n = a.schema).default ?? (n.default = a.schema._prefault)), delete a.schema._prefault, t.seen.get(e).schema;
}
function uf(e) {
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
        ref: `${h("__shared")}#/${o}/${uf(p)}`
      };
    }
    const c = "#", u = `${c}/${o}/`;
    if (a[1] === r && !a[1].schema.id) return { ref: c };
    const f = a[1].schema.id ?? `__schema${e.counter++}`;
    return {
      defId: f,
      ref: u + uf(f)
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
]), ff = ["oneOf", "anyOf"];
function df(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function Vl(e) {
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
        const f = u.properties?.[a] ?? df(u);
        f != null && (o.some((d) => JSON.stringify(d) === JSON.stringify(f)) || o.push(f));
      }
      const c = o.length === 1 ? o[0] : Vl(o) ?? { allOf: o };
      Gn(r, a, c);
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
      const o = df(a);
      o && !s.some((c) => JSON.stringify(c) === JSON.stringify(o)) && s.push(o);
    }
    s.length === 1 ? i.additionalProperties = s[0] : s.length > 1 && (i.additionalProperties = { allOf: s });
  }
  return i;
}
function wy(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (const i of Sh) if (i in e) return;
  const r = t.filter((i) => ff.some((s) => Array.isArray(i[s])));
  let n = null;
  if (!r.length) n = Vl(t);
  else {
    const i = r[0], s = ff.find((c) => Array.isArray(i[c]));
    if (Object.keys(i).length !== 1) return;
    const a = t.filter((c) => c !== i), o = i[s].map((c) => Vl([...a, c]));
    if (o.some((c) => !c)) return;
    n = { [s]: o };
  }
  n && (delete e.allOf, Gs(e, n));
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
      if (m.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (u.allOf = u.allOf ?? [], u.allOf.push(m)) : Gs(u, m), Gs(u, f), o._zod.parent === d) for (const w in u)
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
      for (const c of e.intersections) for (const u of o.get(c) ?? []) wy(u);
    }
  }
  const i = {};
  if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const o = e.external.registry.get(t)?.id;
    if (!o) throw new Error("Schema is missing an `id` property");
    i.$id = e.external.uri(o);
  }
  Gs(i, r.defId ? r.schema : r.def ?? r.schema);
  const s = e.metadataRegistry.get(t)?.id;
  s !== void 0 && i.id === s && delete i.id;
  const a = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external) for (const o of e.seen.entries()) {
    const c = o[1];
    c.def && c.defId && (c.def.id === c.defId && delete c.def.id, Gn(a, c.defId, c.def));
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
function Bt(e, t) {
  const r = t ?? { seen: /* @__PURE__ */ new Set() };
  if (r.seen.has(e)) return !1;
  r.seen.add(e);
  const n = e._zod.def;
  if (n.type === "transform") return !0;
  if (n.type === "array") return Bt(n.element, r);
  if (n.type === "set") return Bt(n.valueType, r);
  if (n.type === "lazy") return Bt(n.getter(), r);
  if (n.type === "promise" || n.type === "optional" || n.type === "nonoptional" || n.type === "nullable" || n.type === "readonly" || n.type === "default" || n.type === "prefault" || n.type === "catch") return Bt(n.innerType, r);
  if (n.type === "intersection") return Bt(n.left, r) || Bt(n.right, r);
  if (n.type === "record" || n.type === "map") return Bt(n.keyType, r) || Bt(n.valueType, r);
  if (n.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : Bt(n.in, r) || Bt(n.out, r);
  if (n.type === "object") {
    for (const i in n.shape) if (Bt(n.shape[i], r)) return !0;
    return !1;
  }
  if (n.type === "union") {
    for (const i of n.options) if (Bt(i, r)) return !0;
    return !1;
  }
  if (n.type === "tuple") {
    for (const i of n.items) if (Bt(i, r)) return !0;
    return !!(n.rest && Bt(n.rest, r));
  }
  return !1;
}
var by = (e, t = {}) => (r) => {
  const n = _h({
    ...r,
    processors: t
  });
  return Nt(e, n), yh(n, e), xh(n, e);
}, ho = (e, t, r = {}) => (n) => {
  const { libraryOptions: i, target: s } = n ?? {}, a = _h({
    ...i ?? {},
    target: s,
    io: t,
    processors: r
  });
  return Nt(e, a), yh(a, e), xh(a, e);
}, Wi = (e, t, r) => {
  (e[t] === void 0 || r > e[t]) && (e[t] = r);
}, Ui = (e, t, r) => {
  (e[t] === void 0 || r < e[t]) && (e[t] = r);
}, hf = (e, t) => {
  Wi(e, "minimum", t), Ui(e, "maximum", t);
}, Ah = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, Eh = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, Th = (e, t) => {
  e.mime = e.mime ? e.mime.filter((r) => t.includes(r)) : [...t];
}, Ih = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, pf = (e, t) => Wi(e, "minimum", t.minimum), mf = (e, t) => Ui(e, "maximum", t.maximum), vf = (e) => (t, r) => {
  Ih(t, r.format);
  const [n, i] = e[r.format];
  Wi(t, "minimum", n), Ui(t, "maximum", i);
}, _y = {
  greater_than: (e, t) => Wi(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => Ui(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => Ah(e, t.value),
  number_format: vf(Jd),
  bigint_format: vf(Rg),
  min_length: pf,
  max_length: mf,
  length_equals: (e, t) => hf(e, t.length),
  min_size: pf,
  max_size: mf,
  size_equals: (e, t) => hf(e, t.size),
  string_format: (e, t) => {
    Ih(e, t.format), t.pattern && Eh(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => Th(e, t.mime)
};
function Ir(e) {
  const t = {}, r = e._zod.def, n = e._zod.traits.has("$ZodCheck") ? [e, ...r.checks ?? []] : r.checks ?? [];
  for (const s of n) _y[s._zod.def.check]?.(t, s._zod.def);
  const i = e._zod.bag;
  i.minimum !== void 0 && Wi(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && Wi(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && Ui(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && Ui(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && Ah(t, i.multipleOf), i.format !== void 0 && (t.format ?? (t.format = i.format), i.format.includes("int") && (t.isInt = !0)), i.mime && Th(t, i.mime);
  for (const s of i.patterns ?? []) Eh(t, s);
  return t;
}
var yy = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
}, ky = /* @__PURE__ */ new Map([[uh, Fw], [Kc, $w]]), Oh = (e) => ky.get(e) ?? e, Sy = (e, t, r, n) => {
  const i = r;
  i.type = "string";
  const { minimum: s, maximum: a, format: o, patterns: c, contentEncoding: u, laxFormat: f } = Ir(e);
  if (typeof s == "number" && (i.minLength = s), typeof a == "number" && (i.maxLength = a), o && (i.format = yy[o] ?? o, i.format === "" && delete i.format, (o === "time" || f) && delete i.format), u && (i.contentEncoding = u), c && c.size > 0) {
    const d = [...c].map(Oh);
    d.length === 1 ? i.pattern = d[0].source : d.length > 1 && (i.allOf = [...d.map((h) => ({
      ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
      pattern: h.source
    }))]);
  }
}, xy = (e, t, r, n) => {
  const i = r, { minimum: s, maximum: a, multipleOf: o, exclusiveMaximum: c, exclusiveMinimum: u, isInt: f } = Ir(e);
  i.type = f ? "integer" : "number";
  const d = typeof u == "number" && u >= (s ?? Number.NEGATIVE_INFINITY), h = typeof c == "number" && c <= (a ?? Number.POSITIVE_INFINITY), p = t.target === "draft-04" || t.target === "openapi-3.0";
  if (d ? p ? (i.minimum = u, i.exclusiveMinimum = !0) : i.exclusiveMinimum = u : typeof s == "number" && (i.minimum = s), h ? p ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof a == "number" && (i.maximum = a), o) {
    const m = /* @__PURE__ */ new Set();
    for (const y of o) Number.isFinite(y) && y !== 0 ? m.add(Math.abs(y)) : Bn(e, t, i, n, `A multipleOf divisor of ${y} cannot be represented in JSON Schema`);
    const [w, ...v] = m;
    w !== void 0 && (i.multipleOf = w), v.length && (i.allOf = [...i.allOf ?? [], ...v.map((y) => ({ multipleOf: y }))]);
  }
}, Ay = (e, t, r, n) => {
  r.type = "boolean";
}, Ey = (e, t, r, n) => {
  r.not = {};
}, Ty = (e, t, r, n) => {
}, Iy = (e, t, r, n) => {
  const i = e._zod.def, s = Bl(i.entries);
  if (s.length === 0) {
    r.not = {};
    return;
  }
  s.every((a) => typeof a == "number") && (r.type = "number"), s.every((a) => typeof a == "string") && (r.type = "string"), r.enum = s;
}, Oy = (e, t, r, n) => {
  const i = e._zod.def;
  if (i.values.length === 0) {
    r.not = {};
    return;
  }
  const s = [];
  for (const a of i.values) if (a === void 0) {
    if (Bn(e, t, r, n, "Literal `undefined` cannot be represented in JSON Schema")) return;
  } else if (typeof a == "bigint") {
    if (Bn(e, t, r, n, "BigInt literals cannot be represented in JSON Schema")) return;
    s.push(Number(a));
  } else s.push(a);
  if (s.length !== 0)
    if (s.length === 1) {
      const a = s[0];
      r.type = a === null ? "null" : typeof a, t.target === "draft-04" || t.target === "openapi-3.0" ? r.enum = [a] : r.const = a;
    } else
      s.every((a) => typeof a == "number") && (r.type = "number"), s.every((a) => typeof a == "string") && (r.type = "string"), s.every((a) => typeof a == "boolean") && (r.type = "boolean"), s.every((a) => a === null) && (r.type = "null"), r.enum = s;
}, Py = (e, t, r, n) => {
  Bn(e, t, r, n, "Custom types cannot be represented in JSON Schema");
}, My = (e, t, r, n) => {
  Bn(e, t, r, n, "Transforms cannot be represented in JSON Schema");
}, Ny = (e, t, r, n) => {
  const i = r, s = e._zod.def, { minimum: a, maximum: o } = Ir(e);
  typeof a == "number" && (i.minItems = a), typeof o == "number" && (i.maxItems = o), i.type = "array", i.items = Nt(s.element, t, {
    ...n,
    path: [...n.path, "items"]
  });
};
function po(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? po(t.out) : t.type === "catch" ? po(t.innerType) : e._zod.optin;
}
var zy = (e, t, r, n) => {
  const i = r, s = e._zod.def, a = s.shape;
  if (Object.getOwnPropertySymbols(a).length && Bn(e, t, i, n, "Symbol keys cannot be represented in JSON Schema")) return;
  i.type = "object", i.properties = {};
  for (const c in a) Gn(i.properties, c, Nt(a[c], t, {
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
}, Cy = (e, t, r, n) => {
  const i = e._zod.def, s = i.inclusive === !1, a = i.options.map((o, c) => Nt(o, t, {
    ...n,
    path: [
      ...n.path,
      s ? "oneOf" : "anyOf",
      c
    ]
  }));
  s ? r.oneOf = a : r.anyOf = a;
}, Dy = (e, t, r, n) => {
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
function Kl(e, t, r) {
  if (t.$ref) {
    if (r.has(t)) return t;
    r.add(t);
    const m = e.get(t)?.def;
    if (!m) return t;
    const w = Kl(e, m, r);
    return w === m ? t : w;
  }
  for (const m of ["anyOf", "oneOf"]) {
    const w = t[m];
    if (!Array.isArray(w)) continue;
    const v = w.map((y) => Kl(e, y, r));
    v.some((y, S) => y !== w[S]) && (t = {
      ...t,
      [m]: v
    });
  }
  const n = Array.isArray(t.type) ? t.type : [t.type], i = !n.includes("string") && n.some((m) => m === "number" || m === "integer"), s = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!i && !s?.some((m) => typeof m == "number")) return t;
  const { minimum: a, maximum: o, exclusiveMinimum: c, exclusiveMaximum: u, multipleOf: f, format: d, id: h, ...p } = t;
  return p.enum ? p.enum = p.enum.map((m) => typeof m == "number" ? String(m) : m) : typeof p.const == "number" && (p.const = String(p.const)), i && (p.type = "string", s || (p.pattern = (n.includes("number") ? qc : Gw).source)), p;
}
var Jl = /* @__PURE__ */ new WeakMap();
function Ly(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
  const r = /* @__PURE__ */ new Map();
  for (const n of Jl.get(e) ?? []) {
    const i = e.seen.get(n), s = (i?.def ?? i?.schema)?.propertyNames;
    if (!s || s === !0 || r.has(s)) continue;
    const a = Kl(t, s, /* @__PURE__ */ new Set());
    a !== s && r.set(s, a);
  }
  if (r.size)
    for (const n of e.seen.values()) for (const i of [n.schema, n.def]) {
      const s = i && r.get(i.propertyNames);
      s && (i.propertyNames = s);
    }
}
var Ry = (e, t, r, n) => {
  const i = r, s = e._zod.def;
  i.type = "object";
  const a = s.keyType, o = Ir(a).patterns;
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
    for (const d of o) Gn(i.patternProperties, Oh(d).source, f);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      i.propertyNames = Nt(s.keyType, t, {
        ...n,
        path: [...n.path, "propertyNames"]
      });
      let f = Jl.get(t);
      f || (f = [], Jl.set(t, f), t.deferred.push(() => Ly(t))), f.push(e);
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
}, Fy = (e, t, r, n) => {
  const i = e._zod.def, s = Nt(i.innerType, t, n), a = t.seen.get(e);
  t.target === "openapi-3.0" ? (a.ref = i.innerType, r.nullable = !0) : r.anyOf = [s, { type: "null" }];
}, $y = (e, t, r, n) => {
  const i = e._zod.def;
  Nt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, Jc = /* @__PURE__ */ Symbol();
function Ph(e, t, r, n, i) {
  let s = !1;
  const a = JSON.stringify(e, (o, c) => typeof c != "bigint" ? c : (s = !0, null));
  return s ? (Bn(t, r, n, i, "BigInt defaults cannot be represented in JSON Schema"), Jc) : JSON.parse(a);
}
var Hy = (e, t, r, n) => {
  const i = e._zod.def;
  Nt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  const a = Ph(i.defaultValue, e, t, r, n);
  a !== Jc && (r.default = a);
}, jy = (e, t, r, n) => {
  const i = e._zod.def;
  Nt(i.innerType, t, n);
  const s = t.seen.get(e);
  if (s.ref = i.innerType, t.io !== "input") return;
  const a = Ph(i.defaultValue, e, t, r, n);
  a !== Jc && (r._prefault = a);
}, By = (e, t, r, n) => {
  const i = e._zod.def;
  Nt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  let a;
  try {
    a = i.catchValue(void 0);
  } catch {
    Bn(e, t, r, n, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  r.default = a;
}, Wy = (e, t, r, n) => {
  const i = e._zod.def, s = i.in._zod.traits.has("$ZodTransform"), a = t.io === "input" ? s ? i.out : i.in : i.out;
  Nt(a, t, n);
  const o = t.seen.get(e);
  o.ref = a;
}, Uy = (e, t, r, n) => {
  const i = e._zod.def;
  Nt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType, r.readOnly = !0;
}, Mh = (e, t, r, n) => {
  const i = e._zod.def;
  Nt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, gf = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function La(e, t, r) {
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
var Zy = (e, t) => {
  sw.init(e, t), e.name = "ZodError";
  const r = Object.getPrototypeOf(e);
  gf.has(r) || (gf.add(r), La(r, "format", (n) => (i) => lw(n, i)), La(r, "flatten", (n) => (i) => ow(n, i)), La(r, "addIssue", (n) => (i) => {
    n.issues.push(i), n.message = JSON.stringify(n.issues, Wl, 2);
  }), La(r, "addIssues", (n) => (i) => {
    n.issues.push(...i), n.message = JSON.stringify(n.issues, Wl, 2);
  }), Object.defineProperty(r, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, br = /* @__PURE__ */ q("ZodError", Zy, void 0, { Parent: Error }), qy = /* @__PURE__ */ Bc(br), Gy = /* @__PURE__ */ Wc(br), Vy = /* @__PURE__ */ Uc(br), Ky = /* @__PURE__ */ Zc(br), Jy = /* @__PURE__ */ pw(br), Yy = /* @__PURE__ */ mw(br), Xy = /* @__PURE__ */ vw(br), Qy = /* @__PURE__ */ gw(br), ek = /* @__PURE__ */ ww(br), tk = /* @__PURE__ */ bw(br), rk = /* @__PURE__ */ _w(br), nk = /* @__PURE__ */ yw(br);
function ik() {
  Mr.localeError || Qr(k_());
}
function Fo() {
  Mr.memoizer || Qr({ memoizer: b_() });
}
var St = /* @__PURE__ */ q("ZodType", (e, t) => (ik(), kt.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    const t = this.def;
    return this.clone(ar(t, { checks: [...t.checks ?? [], ...e.map((r) => typeof r == "function" ? { _zod: {
      check: r,
      def: { check: "custom" },
      onattach: []
    } } : r)] }), { parent: !0 });
  },
  with(...e) {
    return this.check(...e);
  },
  clone(e, t) {
    return Vn(this, e, t);
  },
  brand() {
    return this;
  },
  register(e, t) {
    return e.add(this, t), this;
  },
  refine(e, t) {
    return this.check(t0(e, t));
  },
  superRefine(e, t) {
    return this.check(r0(e, t));
  },
  overwrite(e) {
    return this.check(/* @__PURE__ */ Ji(e));
  },
  optional() {
    return _f(this);
  },
  exactOptional() {
    return Bk(this);
  },
  nullable() {
    return yf(this);
  },
  nullish() {
    return _f(yf(this));
  },
  nonoptional(e) {
    return Vk(this, e);
  },
  array() {
    return pr(this);
  },
  or(e) {
    return Lk([this, e]);
  },
  and(e) {
    return Fk(this, e);
  },
  transform(e) {
    return kf(this, jk(e));
  },
  default(e) {
    return Zk(this, e);
  },
  prefault(e) {
    return Gk(this, e);
  },
  catch(e) {
    return Jk(this, e);
  },
  pipe(e) {
    return kf(this, e);
  },
  readonly() {
    return Qk(this);
  },
  describe(e) {
    const t = this.clone();
    return Rs.add(t, { description: e }), t;
  },
  meta(...e) {
    if (e.length === 0) return Rs.get(this);
    const t = this.clone();
    return Rs.add(t, e[0]), t;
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
        input: ho(this, "input"),
        output: ho(this, "output")
      }
    });
  },
  set "~standard"(e) {
    jn(this, "~standard", e);
  },
  parse: function e(t, r) {
    return qy(this, t, r, { callee: e });
  },
  parseAsync: async function e(t, r) {
    return await Gy(this, t, r, { callee: e });
  },
  safeParse(e, t) {
    return Vy(this, e, t);
  },
  async safeParseAsync(e, t) {
    return Ky(this, e, t);
  },
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(e) {
    jn(this, "spa", e);
  },
  validate(e, t) {
    return fw(this, e, t);
  },
  validateAsync(e, t) {
    return hw(this, e, t);
  },
  encode: function e(t, r) {
    return Jy(this, t, r, { callee: e });
  },
  decode: function e(t, r) {
    return Yy(this, t, r, { callee: e });
  },
  encodeAsync: async function e(t, r) {
    return await Xy(this, t, r, { callee: e });
  },
  decodeAsync: async function e(t, r) {
    return await Qy(this, t, r, { callee: e });
  },
  safeEncode(e, t) {
    return ek(this, e, t);
  },
  safeDecode(e, t) {
    return tk(this, e, t);
  },
  async safeEncodeAsync(e, t) {
    return rk(this, e, t);
  },
  async safeDecodeAsync(e, t) {
    return nk(this, e, t);
  },
  toJSONSchema(e) {
    return by(this, {})(e);
  },
  get description() {
    return Rs.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
}), Nh = /* @__PURE__ */ q("_ZodString", (e, t) => {
  Vc.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Sy(e, r, n, i);
}, /* @__PURE__ */ Qd({
  format: (e) => Ir(e).format ?? null,
  minLength: (e) => Ir(e).minimum ?? null,
  maxLength: (e) => Ir(e).maximum ?? null
}, {
  regex(...e) {
    return this.check(/* @__PURE__ */ ny(...e));
  },
  includes(...e) {
    return this.check(/* @__PURE__ */ ay(...e));
  },
  startsWith(...e) {
    return this.check(/* @__PURE__ */ oy(...e));
  },
  endsWith(...e) {
    return this.check(/* @__PURE__ */ ly(...e));
  },
  min(...e) {
    return this.check(/* @__PURE__ */ fo(...e));
  },
  max(...e) {
    return this.check(/* @__PURE__ */ wh(...e));
  },
  length(...e) {
    return this.check(/* @__PURE__ */ bh(...e));
  },
  nonempty(...e) {
    return this.check(/* @__PURE__ */ fo(1, ...e));
  },
  lowercase(e) {
    return this.check(/* @__PURE__ */ iy(e));
  },
  uppercase(e) {
    return this.check(/* @__PURE__ */ sy(e));
  },
  trim() {
    return this.check(/* @__PURE__ */ uy());
  },
  normalize(...e) {
    return this.check(/* @__PURE__ */ cy(...e));
  },
  toLowerCase() {
    return this.check(/* @__PURE__ */ fy());
  },
  toUpperCase() {
    return this.check(/* @__PURE__ */ dy());
  },
  slugify() {
    return this.check(/* @__PURE__ */ hy());
  }
})), sk = /* @__PURE__ */ q("ZodString", (e, t) => {
  Vc.init(e, t), Nh.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ E_(uk, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ N_(dk, e));
  },
  jwt(e) {
    return this.check(/* @__PURE__ */ G_(Tk, e));
  },
  emoji(e) {
    return this.check(/* @__PURE__ */ z_(hk, e));
  },
  guid(e) {
    return this.check(/* @__PURE__ */ T_(fk, e));
  },
  uuid(e) {
    return this.check(/* @__PURE__ */ I_(Ra, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ O_(Ra, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ P_(Ra, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ M_(Ra, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ C_(pk, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ D_(mk, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ L_(vk, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ R_(gk, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ U_(xk, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ Z_(Ak, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ F_(wk, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ $_(bk, e));
  },
  ipv4(e) {
    return this.check(/* @__PURE__ */ H_(_k, e));
  },
  ipv6(e) {
    return this.check(/* @__PURE__ */ j_(yk, e));
  },
  cidrv4(e) {
    return this.check(/* @__PURE__ */ B_(kk, e));
  },
  cidrv6(e) {
    return this.check(/* @__PURE__ */ W_(Sk, e));
  },
  e164(e) {
    return this.check(/* @__PURE__ */ q_(Ek, e));
  },
  datetime(e) {
    return this.check(/* @__PURE__ */ V_(ak, e));
  },
  date(e) {
    return this.check(/* @__PURE__ */ K_(ok, e));
  },
  time(e) {
    return this.check(/* @__PURE__ */ J_(lk, e));
  },
  duration(e) {
    return this.check(/* @__PURE__ */ Y_(ck, e));
  }
});
function $e(e) {
  return /* @__PURE__ */ A_(sk, e);
}
var xt = /* @__PURE__ */ q("ZodStringFormat", (e, t) => {
  mt.init(e, t), Nh.init(e, t);
}), ak = /* @__PURE__ */ q("ZodISODateTime", (e, t) => {
  Ib.init(e, t), xt.init(e, t);
}), ok = /* @__PURE__ */ q("ZodISODate", (e, t) => {
  Ob.init(e, t), xt.init(e, t);
}), lk = /* @__PURE__ */ q("ZodISOTime", (e, t) => {
  Pb.init(e, t), xt.init(e, t);
}), ck = /* @__PURE__ */ q("ZodISODuration", (e, t) => {
  Mb.init(e, t), xt.init(e, t);
}), uk = /* @__PURE__ */ q("ZodEmail", (e, t) => {
  pb.init(e, t), xt.init(e, t);
}), fk = /* @__PURE__ */ q("ZodGUID", (e, t) => {
  db.init(e, t), xt.init(e, t);
}), Ra = /* @__PURE__ */ q("ZodUUID", (e, t) => {
  hb.init(e, t), xt.init(e, t);
}), dk = /* @__PURE__ */ q("ZodURL", (e, t) => {
  _b.init(e, t), xt.init(e, t);
}), hk = /* @__PURE__ */ q("ZodEmoji", (e, t) => {
  yb.init(e, t), xt.init(e, t);
}), pk = /* @__PURE__ */ q("ZodNanoID", (e, t) => {
  kb.init(e, t), xt.init(e, t);
}), mk = /* @__PURE__ */ q("ZodCUID", (e, t) => {
  Sb.init(e, t), xt.init(e, t);
}), vk = /* @__PURE__ */ q("ZodCUID2", (e, t) => {
  xb.init(e, t), xt.init(e, t);
}), gk = /* @__PURE__ */ q("ZodULID", (e, t) => {
  Ab.init(e, t), xt.init(e, t);
}), wk = /* @__PURE__ */ q("ZodXID", (e, t) => {
  Eb.init(e, t), xt.init(e, t);
}), bk = /* @__PURE__ */ q("ZodKSUID", (e, t) => {
  Tb.init(e, t), xt.init(e, t);
}), _k = /* @__PURE__ */ q("ZodIPv4", (e, t) => {
  Nb.init(e, t), xt.init(e, t);
}), yk = /* @__PURE__ */ q("ZodIPv6", (e, t) => {
  Cb.init(e, t), xt.init(e, t);
}), kk = /* @__PURE__ */ q("ZodCIDRv4", (e, t) => {
  Db.init(e, t), xt.init(e, t);
}), Sk = /* @__PURE__ */ q("ZodCIDRv6", (e, t) => {
  Rb.init(e, t), xt.init(e, t);
}), xk = /* @__PURE__ */ q("ZodBase64", (e, t) => {
  Fb.init(e, t), xt.init(e, t);
}), Ak = /* @__PURE__ */ q("ZodBase64URL", (e, t) => {
  Hb.init(e, t), xt.init(e, t);
}), Ek = /* @__PURE__ */ q("ZodE164", (e, t) => {
  jb.init(e, t), xt.init(e, t);
}), Tk = /* @__PURE__ */ q("ZodJWT", (e, t) => {
  Wb.init(e, t), xt.init(e, t);
}), zh = /* @__PURE__ */ q("ZodNumber", (e, t) => {
  fh.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => xy(e, r, n, i), e.isFinite = !0;
}, /* @__PURE__ */ Qd({
  minValue: (e) => {
    const { minimum: t, exclusiveMinimum: r } = Ir(e);
    return Math.max(t ?? Number.NEGATIVE_INFINITY, r ?? Number.NEGATIVE_INFINITY);
  },
  maxValue: (e) => {
    const { maximum: t, exclusiveMaximum: r } = Ir(e);
    return Math.min(t ?? Number.POSITIVE_INFINITY, r ?? Number.POSITIVE_INFINITY);
  },
  isInt: (e) => {
    const { isInt: t, multipleOf: r } = Ir(e);
    return !!t || !!r?.some(Number.isSafeInteger);
  },
  format: (e) => Ir(e).format ?? null
}, {
  gt(e, t) {
    return this.check(/* @__PURE__ */ lf(e, t));
  },
  gte(e, t) {
    return this.check(/* @__PURE__ */ ml(e, t));
  },
  min(e, t) {
    return this.check(/* @__PURE__ */ ml(e, t));
  },
  lt(e, t) {
    return this.check(/* @__PURE__ */ of(e, t));
  },
  lte(e, t) {
    return this.check(/* @__PURE__ */ pl(e, t));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ pl(e, t));
  },
  int(e) {
    return this.check(wf(e));
  },
  safe(e) {
    return this.check(wf(e));
  },
  positive(e) {
    return this.check(/* @__PURE__ */ lf(0, e));
  },
  nonnegative(e) {
    return this.check(/* @__PURE__ */ ml(0, e));
  },
  negative(e) {
    return this.check(/* @__PURE__ */ of(0, e));
  },
  nonpositive(e) {
    return this.check(/* @__PURE__ */ pl(0, e));
  },
  multipleOf(e, t) {
    return this.check(/* @__PURE__ */ cf(e, t));
  },
  step(e, t) {
    return this.check(/* @__PURE__ */ cf(e, t));
  },
  finite() {
    return this;
  }
}));
function In(e) {
  return /* @__PURE__ */ X_(zh, e);
}
var Ik = /* @__PURE__ */ q("ZodNumberFormat", (e, t) => {
  Ub.init(e, t), zh.init(e, t);
});
function wf(e) {
  return /* @__PURE__ */ Q_(Ik, e);
}
var Ok = /* @__PURE__ */ q("ZodBoolean", (e, t) => {
  Zb.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ay(e, r, n, i);
});
function jr(e) {
  return /* @__PURE__ */ ey(Ok, e);
}
var Pk = /* @__PURE__ */ q("ZodUnknown", (e, t) => {
  qb.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ty(e, r, n, i);
});
function mo() {
  return /* @__PURE__ */ ty(Pk);
}
var Mk = /* @__PURE__ */ q("ZodNever", (e, t) => {
  Gb.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ey(e, r, n, i);
});
function Nk(e) {
  return /* @__PURE__ */ ry(Mk, e);
}
var zk = /* @__PURE__ */ q("ZodArray", (e, t) => {
  Fo(), Jb.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ny(e, r, n, i), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ fo(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ fo(1, e));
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
function pr(e, t) {
  return /* @__PURE__ */ py(zk, e, t);
}
var Ck = /* @__PURE__ */ q("ZodObject", (e, t) => {
  Fo(), Qb.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => zy(e, r, n, i), Yg(e, "shape", (r) => r._zod.def.shape, !1);
}, {
  keyof() {
    return vo(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(ar(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(ar(this._zod.def, { catchall: mo() }));
  },
  loose() {
    return this.clone(ar(this._zod.def, { catchall: mo() }));
  },
  strict() {
    return this.clone(ar(this._zod.def, { catchall: Nk() }));
  },
  strip() {
    return this.clone(ar(this._zod.def, { catchall: void 0 }));
  },
  extend(e) {
    return Hg(this, e);
  },
  safeExtend(e) {
    return jg(this, e);
  },
  merge(e) {
    return Bg(this, e);
  },
  pick(e) {
    return Fg(this, e);
  },
  omit(e) {
    return $g(this, e);
  },
  partial(...e) {
    return Bu(Ch, this, e[0]);
  },
  exactPartial(...e) {
    return Bu(Dh, this, e[0], "exactPartial");
  },
  required(...e) {
    return Wg(Lh, this, e[0]);
  }
});
function Dt(e, t) {
  const r = {
    type: "object",
    shape: e ?? {},
    ..._e(t)
  };
  return new Ck(r);
}
var Dk = /* @__PURE__ */ q("ZodUnion", (e, t) => {
  e_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Cy(e, r, n, i), e.options = t.options;
});
function Lk(e, t) {
  return new Dk({
    type: "union",
    options: e,
    ..._e(t)
  });
}
var Rk = /* @__PURE__ */ q("ZodIntersection", (e, t) => {
  t_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Dy(e, r, n, i);
});
function Fk(e, t) {
  return new Rk({
    type: "intersection",
    left: e,
    right: t
  });
}
var bf = /* @__PURE__ */ q("ZodRecord", (e, t) => {
  Fo(), r_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ry(e, r, n, i), e.keyType = t.keyType, e.valueType = t.valueType;
});
function $o(e, t, r) {
  return !t || !t._zod ? new bf({
    type: "record",
    keyType: $e(),
    valueType: e,
    ..._e(t)
  }) : new bf({
    type: "record",
    keyType: e,
    valueType: t,
    ..._e(r)
  });
}
var Yl = /* @__PURE__ */ q("ZodEnum", (e, t) => {
  n_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (n, i, s) => Iy(e, n, i, s), e.enum = t.entries, e.options = [...e._zod.values];
  const r = new Set(Object.keys(t.entries));
  e.extract = (n, i) => {
    const s = {};
    for (const a of n) if (r.has(a)) s[a] = t.entries[a];
    else throw new Error(`Key ${a} not found in enum`);
    return new Yl({
      ...t,
      checks: [],
      ..._e(i),
      entries: s
    });
  }, e.exclude = (n, i) => {
    const s = { ...t.entries };
    for (const a of n) if (r.has(a)) delete s[a];
    else throw new Error(`Key ${a} not found in enum`);
    return new Yl({
      ...t,
      checks: [],
      ..._e(i),
      entries: s
    });
  };
});
function vo(e, t) {
  const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
  return new Yl({
    type: "enum",
    entries: r,
    ..._e(t)
  });
}
var $k = /* @__PURE__ */ q("ZodLiteral", (e, t) => {
  i_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Oy(e, r, n, i), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
    if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
    return t.values[0];
  } });
});
function Xl(e, t) {
  return new $k({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ..._e(t)
  });
}
var Hk = /* @__PURE__ */ q("ZodTransform", (e, t) => {
  Fo(), s_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => My(e, r, n, i), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new eh(e.constructor.name);
    r.addIssue = (s) => {
      if (typeof s == "string") r.issues.push(oa(s, r.value, t));
      else {
        const a = s;
        a.fatal && (a.continue = !1), a.code ?? (a.code = "custom"), "input" in a || (a.input = r.value), a.inst ?? (a.inst = e), r.issues.push(oa(a));
      }
    };
    const i = t.transform(r.value, r);
    return i instanceof Promise ? i.then((s) => (r.value = s, r)) : (r.value = i, r);
  };
});
function jk(e) {
  return new Hk({
    type: "transform",
    transform: e
  });
}
var Ch = /* @__PURE__ */ q("ZodOptional", (e, t) => {
  ph.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Mh(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function _f(e) {
  return new Ch({
    type: "optional",
    innerType: e
  });
}
var Dh = /* @__PURE__ */ q("ZodExactOptional", (e, t) => {
  a_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Mh(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Bk(e) {
  return new Dh({
    type: "optional",
    innerType: e
  });
}
var Wk = /* @__PURE__ */ q("ZodNullable", (e, t) => {
  o_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Fy(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function yf(e) {
  return new Wk({
    type: "nullable",
    innerType: e
  });
}
var Uk = /* @__PURE__ */ q("ZodDefault", (e, t) => {
  l_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Hy(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Zk(e, t) {
  return new Uk({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Vd(t);
    }
  });
}
var qk = /* @__PURE__ */ q("ZodPrefault", (e, t) => {
  c_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => jy(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Gk(e, t) {
  return new qk({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Vd(t);
    }
  });
}
var Lh = /* @__PURE__ */ q("ZodNonOptional", (e, t) => {
  u_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => $y(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Vk(e, t) {
  return new Lh({
    type: "nonoptional",
    innerType: e,
    ..._e(t)
  });
}
var Kk = /* @__PURE__ */ q("ZodCatch", (e, t) => {
  f_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => By(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function Jk(e, t) {
  return new Kk({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : Qg(t)
  });
}
var Yk = /* @__PURE__ */ q("ZodPipe", (e, t) => {
  d_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Wy(e, r, n, i), e.in = t.in, e.out = t.out;
});
function kf(e, t) {
  return new Yk({
    type: "pipe",
    in: e,
    out: t
  });
}
var Xk = /* @__PURE__ */ q("ZodReadonly", (e, t) => {
  h_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Uy(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Qk(e) {
  return new Xk({
    type: "readonly",
    innerType: e
  });
}
var e0 = /* @__PURE__ */ q("ZodCustom", (e, t) => {
  p_.init(e, t), St.init(e, t), e._zod.processJSONSchema = (r, n, i) => Py(e, r, n, i);
});
function t0(e, t = {}) {
  return /* @__PURE__ */ my(e0, e, t);
}
function r0(e, t) {
  return /* @__PURE__ */ vy(e, t);
}
var n0 = [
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
], i0 = [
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
], s0 = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
], a0 = [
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
function Ql(e) {
  return i0.find((t) => t.id === e) || null;
}
function Rh(e) {
  if (!e || e.length > 1024 || e.startsWith("/") || e.endsWith("/") || /[\u0000-\u001f\u007f\\]/.test(e) || /^[A-Za-z]:/.test(e)) return !1;
  for (const t of e.split("/"))
    if (!t || t === "." || t === ".." || new TextEncoder().encode(t).length > 255) return !1;
  return !0;
}
var un = $e().refine((e) => Rh(e), { message: "Path must be a safe relative package path." }).refine((e) => e.startsWith("app/"), { message: "Application paths must be under app/." }), Fh = Dt({
  html: un.optional(),
  module: un.optional(),
  worker: un.optional(),
  variant: $o($e().min(1).max(64), Dt({
    html: un.optional(),
    module: un.optional()
  })).optional()
}).refine((e) => !!(e.html || e.module || e.worker || e.variant && Object.keys(e.variant).length), { message: "Entry must define html, module, worker or at least one variant." }), o0 = Dt({
  format: Xl("hmng"),
  formatVersion: In().int().min(1),
  id: $e().regex(/^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/, "Invalid application id.").min(3).max(128),
  name: $e().min(1).max(60),
  version: $e().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, "Invalid semantic version."),
  description: $e().max(200).optional(),
  author: $e().max(80).optional(),
  license: $e().max(40).optional(),
  homepage: $e().url().optional(),
  icon: un.optional(),
  category: vo(s0).optional(),
  createdAt: $e().optional(),
  entry: Fh,
  runtimes: pr($e().min(1).max(48)).min(1),
  requiredRuntimes: pr($e().min(1).max(48)).optional(),
  window: Dt({
    width: In().int().min(160).max(8192).optional(),
    height: In().int().min(160).max(8192).optional(),
    minWidth: In().int().min(120).max(8192).optional(),
    minHeight: In().int().min(120).max(8192).optional(),
    resizable: jr().optional()
  }).optional(),
  permissions: pr(vo(n0)).default([]),
  network: Dt({ allowedHosts: pr($e().min(1).max(253)).max(64).optional() }).optional(),
  capabilities: Dt({ wasm: Dt({
    gc: jr().optional(),
    simd: jr().optional(),
    threads: jr().optional(),
    exceptions: jr().optional(),
    componentModel: jr().optional()
  }).optional() }).optional(),
  compatibility: Dt({ minRuntime: $e().optional() }).optional(),
  imports: $o($e().min(1).max(120), $e().min(1).max(120)).optional(),
  dependencies: pr(Dt({
    name: $e().min(1).max(120),
    version: $e().max(60).optional(),
    shared: jr().optional(),
    bundled: jr().optional()
  })).optional(),
  source: Dt({
    languages: pr($e()).optional(),
    adapters: pr($e()).optional()
  }).optional(),
  build: Dt({
    compiler: $e().optional(),
    compilerVersion: $e().optional(),
    builtAt: $e().optional()
  }).optional(),
  signature: Dt({ path: un.or(Xl("META-INF/signature.json")).optional() }).optional(),
  update: Dt({
    feed: $e().optional(),
    channel: $e().optional()
  }).optional()
}).catchall(mo()), l0 = Dt({
  id: $e().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/, "Invalid module id."),
  type: vo(a0),
  path: un,
  language: $e().max(40).optional(),
  entry: jr().optional(),
  dependencies: pr($e().min(1).max(120)).optional(),
  features: $o($e(), jr()).optional(),
  integrity: $e().regex(/^sha256-[0-9a-f]{64}$/).optional()
}).catchall(mo()), c0 = Dt({
  path: un,
  mediaType: $e().min(1).max(120),
  size: In().int().min(0).optional()
}), u0 = Dt({
  format: In().int().min(1),
  entry: Fh,
  modules: pr(l0).default([]),
  assets: pr(c0).default([]),
  packages: pr($e().min(1)).default([])
}), f0 = Dt({
  algorithm: Xl("sha256"),
  files: $o($e(), Dt({
    size: In().int().min(0),
    sha256: $e().regex(/^[0-9a-f]{64}$/)
  }))
});
function d0(e) {
  const t = o0.safeParse(e);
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
  return Ga(r.entry).length || n.push("entry: no entry path found."), r.icon && !r.icon.startsWith("app/") && n.push("icon: must be under app/."), r.signature?.path && !r.signature.path.startsWith("META-INF/") && n.push("signature.path: must be under META-INF/."), {
    ok: n.length === 0,
    manifest: n.length ? void 0 : r,
    errors: n
  };
}
function Ga(e) {
  const t = [];
  if (e.html && t.push(e.html), e.module && t.push(e.module), e.worker && t.push(e.worker), e.variant) for (const r of Object.values(e.variant))
    r.html && t.push(r.html), r.module && t.push(r.module);
  return Array.from(new Set(t));
}
function Ho(e) {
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
function h0(e) {
  const t = e.toLowerCase();
  if (/^(text\/|application\/(json|xml|javascript|x-javascript))/.test(t)) return !0;
  if (t.includes("/")) return t === "image/svg+xml";
  const r = Ho(t);
  return /^(text\/|application\/(json|xml|javascript))/.test(r) || r === "image/svg+xml";
}
var p0 = new TextEncoder(), m0 = new TextDecoder("utf-8", { fatal: !1 });
function Sf(e) {
  return p0.encode(e);
}
function Tr(e) {
  return m0.decode(e);
}
function v0(e) {
  let t = "";
  for (let r = 0; r < e.length; r++) t += e[r].toString(16).padStart(2, "0");
  return t;
}
function la(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode.apply(null, Array.from(e.subarray(n, n + 32768)));
  return btoa(t);
}
function go(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++) r[n] = t.charCodeAt(n);
  return r;
}
var dA = (() => {
  const e = /* @__PURE__ */ new Uint32Array(256);
  for (let t = 0; t < 256; t++) {
    let r = t;
    for (let n = 0; n < 8; n++) r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
    e[t] = r >>> 0;
  }
  return e;
})();
async function xf(e) {
  const t = globalThis.crypto?.subtle;
  if (!t) throw new te("HMNG_INTEGRITY", "SHA-256 is not available in this environment.");
  const r = new Uint8Array(e.byteLength);
  r.set(e);
  const n = await t.digest("SHA-256", r.buffer);
  return v0(new Uint8Array(n));
}
function g0(e, t = "path") {
  if (!Rh(e)) throw new te("HMNG_UNSAFE_PATH", `Unsafe ${t}: "${e}".`);
}
function Af(e) {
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
  if (t.startsWith("/")) return Af("app/" + t.replace(/^\/+/, ""));
  const r = e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "";
  return Af(r ? `${r}/${t}` : t);
}
function Ef(e) {
  return String(e).replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
function w0(e, t) {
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
var or = Uint8Array, Ci = Uint16Array, b0 = Int32Array, Hh = new or([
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
]), jh = new or([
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
]), _0 = new or([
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
  for (var r = new Ci(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
  for (var i = new b0(r[30]), n = 1; n < 30; ++n) for (var s = r[n]; s < r[n + 1]; ++s) i[s] = s - r[n] << 5 | n;
  return {
    b: r,
    r: i
  };
}, Wh = Bh(Hh, 2), Uh = Wh.b, y0 = Wh.r;
Uh[28] = 258, y0[258] = 28;
var Zh = Bh(jh, 0), k0 = Zh.b, hA = Zh.r, ec = new Ci(32768);
for (var ft = 0; ft < 32768; ++ft) {
  var Sn = (ft & 43690) >> 1 | (ft & 21845) << 1;
  Sn = (Sn & 52428) >> 2 | (Sn & 13107) << 2, Sn = (Sn & 61680) >> 4 | (Sn & 3855) << 4, ec[ft] = ((Sn & 65280) >> 8 | (Sn & 255) << 8) >> 1;
}
var Vs = (function(e, t, r) {
  for (var n = e.length, i = 0, s = new Ci(t); i < n; ++i) e[i] && ++s[e[i] - 1];
  var a = new Ci(t);
  for (i = 1; i < t; ++i) a[i] = a[i - 1] + s[i - 1] << 1;
  var o;
  if (r) {
    o = new Ci(1 << t);
    var c = 15 - t;
    for (i = 0; i < n; ++i) if (e[i])
      for (var u = i << 4 | e[i], f = t - e[i], d = a[e[i] - 1]++ << f, h = d | (1 << f) - 1; d <= h; ++d) o[ec[d] >> c] = u;
  } else
    for (o = new Ci(n), i = 0; i < n; ++i) e[i] && (o[i] = ec[a[e[i] - 1]++] >> 15 - e[i]);
  return o;
}), pa = new or(288);
for (var ft = 0; ft < 144; ++ft) pa[ft] = 8;
for (var ft = 144; ft < 256; ++ft) pa[ft] = 9;
for (var ft = 256; ft < 280; ++ft) pa[ft] = 7;
for (var ft = 280; ft < 288; ++ft) pa[ft] = 8;
var qh = new or(32);
for (var ft = 0; ft < 32; ++ft) qh[ft] = 5;
var S0 = /* @__PURE__ */ Vs(pa, 9, 1), x0 = /* @__PURE__ */ Vs(qh, 5, 1), vl = function(e) {
  for (var t = e[0], r = 1; r < e.length; ++r) e[r] > t && (t = e[r]);
  return t;
}, xr = function(e, t, r) {
  var n = t / 8 | 0;
  return (e[n] | e[n + 1] << 8) >> (t & 7) & r;
}, gl = function(e, t) {
  var r = t / 8 | 0;
  return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (t & 7);
}, A0 = function(e) {
  return (e + 7) / 8 | 0;
}, Yc = function(e, t, r) {
  return (t == null || t < 0) && (t = 0), (r == null || r > e.length) && (r = e.length), new or(e.subarray(t, r));
}, E0 = [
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
  var n = new Error(t || E0[e]);
  if (n.code = e, Error.captureStackTrace && Error.captureStackTrace(n, ir), !r) throw n;
  return n;
}, T0 = function(e, t, r, n) {
  var i = e.length, s = n ? n.length : 0, a = i * 8, o = !r, c = t.i, u = o || c != 2, f = t.f || 0, d = t.p || 0, h = t.b || 0, p = t.l, m = t.d, w = t.m, v = t.n;
  if (!i || f && !p) return o ? new or(0) : r.subarray(0, t.b || 0);
  o && (r = new or(i * 3));
  var y = function(dt) {
    var He = r.length;
    if (dt > He) {
      var ht = new or(Math.max(He * 2, dt));
      ht.set(r), r = ht;
    }
  };
  do {
    if (!p) {
      f = xr(e, d, 1);
      var S = xr(e, d + 1, 3);
      if (d += 3, S)
        if (S == 1) p = S0, m = x0, w = 9, v = 5;
        else if (S == 2) {
          var O = xr(e, d, 31) + 257, I = xr(e, d + 10, 15) + 4, j = O + xr(e, d + 5, 31) + 1;
          d += 14;
          for (var F = new or(j), B = new or(19), G = 0; G < I; ++G) B[_0[G]] = xr(e, d + G * 3, 7);
          d += I * 3;
          for (var pe = vl(B), oe = (1 << pe) - 1, $ = Vs(B, pe, 1), G = 0; G < j; ) {
            var le = $[xr(e, d, oe)];
            d += le & 15;
            var _ = le >> 4;
            if (_ < 16) F[G++] = _;
            else {
              var fe = 0, ke = 0;
              for (_ == 16 ? (ke = 3 + xr(e, d, 3), d += 2, fe = F[G - 1]) : _ == 17 ? (ke = 3 + xr(e, d, 7), d += 3) : _ == 18 && (ke = 11 + xr(e, d, 127), d += 7); ke--; ) F[G++] = fe;
            }
          }
          var Ee = F.subarray(0, O), ae = F.subarray(O);
          w = vl(Ee), v = vl(ae), p = Vs(Ee, w, 1), m = Vs(ae, v, 1);
        } else ir(1);
      else {
        var _ = A0(d) + 4, T = e[_ - 4] | e[_ - 3] << 8, A = _ + T;
        if (A > i) {
          c && ir(0);
          break;
        }
        u && y(h + T), r.set(e.subarray(_, Math.min(A, _ + r.length - h)), h), t.b = h += T, t.p = d = A * 8, t.f = f;
        continue;
      }
      if (d > a) {
        c && ir(0);
        break;
      }
    }
    u && y(h + 131072);
    for (var Z = (1 << w) - 1, ve = (1 << v) - 1, re = d; ; re = d) {
      var fe = p[gl(e, d) & Z], de = fe >> 4;
      if (d += fe & 15, d > a) {
        c && ir(0);
        break;
      }
      if (fe || ir(2), de < 256) r[h++] = de;
      else if (de == 256) {
        re = d, p = null;
        break;
      } else {
        var Te = de - 254;
        if (de > 264) {
          var G = de - 257, se = Hh[G];
          Te = xr(e, d, (1 << se) - 1) + Uh[G], d += se;
        }
        var Se = m[gl(e, d) & ve], Ae = Se >> 4;
        Se || ir(3), d += Se & 15;
        var ae = k0[Ae];
        if (Ae > 3) {
          var se = jh[Ae];
          ae += gl(e, d) & (1 << se) - 1, d += se;
        }
        if (d > a) {
          c && ir(0);
          break;
        }
        u && y(h + 131072);
        var Ce = h + Te;
        if (h < ae) {
          var Ue = s - ae, Ye = Math.min(ae, Ce);
          for (Ue + h < 0 && ir(3); h < Ye; ++h) r[h] = n[Ue + h];
        }
        for (; h < Ce; ++h) r[h] = r[h - ae];
      }
    }
    t.l = p, t.p = re, t.b = h, t.f = f, p && (f = 1, t.m = w, t.d = m, t.n = v);
  } while (!f && (u || h < r.length));
  return h != r.length && o ? Yc(r, 0, h) : r.subarray(0, h);
}, I0 = /* @__PURE__ */ new or(0), Zr = function(e, t) {
  return e[t] | e[t + 1] << 8;
}, vr = function(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, Ks = function(e, t) {
  return vr(e, t) + vr(e, t + 4) * 4294967296;
};
function O0(e, t) {
  return T0(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var tc = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), P0 = 0;
try {
  tc.decode(I0, { stream: !0 }), P0 = 1;
} catch {
}
var M0 = function(e) {
  for (var t = "", r = 0; ; ) {
    var n = e[r++], i = (n > 127) + (n > 223) + (n > 239);
    if (r + i > e.length) return {
      s: t,
      r: Yc(e, r - 1)
    };
    i ? i == 3 ? (n = ((n & 15) << 18 | (e[r++] & 63) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) - 65536, t += String.fromCharCode(55296 | n >> 10, 56320 | n & 1023)) : i & 1 ? t += String.fromCharCode((n & 31) << 6 | e[r++] & 63) : t += String.fromCharCode((n & 15) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) : t += String.fromCharCode(n);
  }
};
function Tf(e, t) {
  if (t) {
    for (var r = "", n = 0; n < e.length; n += 16384) r += String.fromCharCode.apply(null, e.subarray(n, n + 16384));
    return r;
  } else {
    if (tc) return tc.decode(e);
    var i = M0(e), s = i.s, r = i.r;
    return r.length && ir(8), s;
  }
}
var N0 = function(e, t) {
  return t + 30 + Zr(e, t + 26) + Zr(e, t + 28);
}, z0 = function(e, t, r) {
  return t ? Tf(e) : r ? r(e) : Tf(e, !0);
}, C0 = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
}, D0 = function(e, t, r) {
  var n = Zr(e, t + 28), i = Zr(e, t + 30), s = z0(e.subarray(t + 46, t + 46 + n), Zr(e, t + 8) & 2048, r), a = t + 46 + n, o = L0(e, a, i, vr(e, t + 20), vr(e, t + 24), vr(e, t + 42)), c = o[0], u = o[1], f = o[2];
  return [
    Zr(e, t + 10),
    C0(vr(e, t + 12)),
    c,
    u,
    s,
    a + i + Zr(e, t + 32),
    vr(e, t + 38),
    f
  ];
}, L0 = function(e, t, r, n, i, s) {
  var a = n == 4294967295, o = i == 4294967295, c = s == 4294967295, u = t + r;
  if (a + o + c) {
    for (; t + 4 < u; t += 4 + Zr(e, t + 2)) if (Zr(e, t) == 1) return [
      a ? Ks(e, t + 4 + 8 * o) : n,
      o ? Ks(e, t + 4) : i,
      c ? Ks(e, t + 4 + 8 * (o + a)) : s,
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
function R0(e, t) {
  for (var r = /* @__PURE__ */ Object.create(null), n = e.length, i = n - 22; vr(e, i) != 101010256; --i) (i < 0 || n - i > 65558) && ir(13);
  var s = Zr(e, i + 8), a = vr(e, i + 16);
  if (vr(e, i - 20) == 117853008) {
    var o = Ks(e, i - 12);
    vr(e, o) == 101075792 && (s = vr(e, o + 32), a = Ks(e, o + 48));
  }
  if (!s) return r;
  for (var c = t && t.filter, u = t && t.filenameDecoder, f = 0; f < s; ++f) {
    var d = D0(e, a, u), h = d[0], p = d[1], m = d[2], w = d[3], v = d[4], y = d[5], S = d[6], _ = N0(e, d[7]);
    a = y, (a > n || _ + m > n || h == 8 && w > m * 1032) && ir(13), (!c || c({
      name: v,
      compression: h,
      mtime: p,
      attrs: S,
      size: m,
      originalSize: w
    })) && (h ? h == 8 ? r[v] = O0(e.subarray(_, _ + m), { out: new or(w) }) : ir(14, "unknown compression type " + h) : r[v] = Yc(e, _, _ + m));
  }
  return r;
}
var Xc = {
  maxEntries: 4096,
  maxFileSize: 134217728,
  maxTotalSize: 402653184,
  maxRatio: 200,
  maxPackageSize: 536870912,
  maxManifestSize: 2097152
}, F0 = 101010256, $0 = 33639248, H0 = 67324752;
function Vt(e, t) {
  return e.getUint16(t, !0);
}
function xn(e, t) {
  return e.getUint32(t, !0);
}
function j0(e, t = Xc) {
  if (!(e instanceof Uint8Array)) throw new te("HMNG_BAD_ZIP", "The package is not a byte buffer.");
  if (e.length < 22) throw new te("HMNG_BAD_ZIP", "The file is too small to be an HMNG package.");
  if (e.length > t.maxPackageSize) throw new te("HMNG_TOO_LARGE", `The package is ${(e.length / 1048576).toFixed(1)} MB; the limit is ${Math.round(t.maxPackageSize / 1048576)} MB.`);
  const r = new DataView(e.buffer, e.byteOffset, e.byteLength), n = Math.max(0, e.length - 65557);
  let i = -1;
  for (let y = e.length - 22; y >= n; y--) if (r.getUint32(y, !0) === F0) {
    const S = Vt(r, y + 20);
    if (y + 22 + S === e.length) {
      i = y;
      break;
    }
  }
  if (i < 0) throw new te("HMNG_BAD_ZIP", "The file is not a ZIP-compatible HMNG package.");
  const s = Vt(r, i + 4), a = Vt(r, i + 6), o = Vt(r, i + 8), c = Vt(r, i + 10), u = xn(r, i + 12), f = xn(r, i + 16);
  if (s !== 0 || a !== 0 || o !== c) throw new te("HMNG_BAD_ZIP", "Multi-disk archives are not supported.");
  if (c === 65535 || f === 4294967295 || u === 4294967295) throw new te("HMNG_BAD_ZIP", "ZIP64 archives are not supported. Rebuild the package without ZIP64.");
  if (c > t.maxEntries) throw new te("HMNG_TOO_LARGE", `The package has ${c} entries; the limit is ${t.maxEntries}.`);
  if (f + u > i) throw new te("HMNG_BAD_ZIP", "The ZIP central directory is outside the file.");
  const d = [], h = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let m = f, w = 0;
  const v = new TextDecoder("utf-8", { fatal: !0 });
  for (let y = 0; y < c; y++) {
    if (m + 46 > e.length || xn(r, m) !== $0) throw new te("HMNG_BAD_ZIP", "The ZIP central directory is damaged.");
    const S = Vt(r, m + 8), _ = Vt(r, m + 10), T = xn(r, m + 16), A = xn(r, m + 20), O = xn(r, m + 24), I = Vt(r, m + 28), j = Vt(r, m + 30), F = Vt(r, m + 32), B = xn(r, m + 42);
    if (m + 46 + I + j + F > e.length) throw new te("HMNG_BAD_ZIP", "The ZIP central directory entry is truncated.");
    let G;
    try {
      G = v.decode(e.subarray(m + 46, m + 46 + I));
    } catch {
      throw new te("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (S & 1) throw new te("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${G}".`);
    if (_ !== 0 && _ !== 8) throw new te("HMNG_UNSUPPORTED_METHOD", `Unsupported compression method ${_} for "${G}".`);
    if (A === 4294967295 || O === 4294967295 || B === 4294967295) throw new te("HMNG_BAD_ZIP", "ZIP64 entries are not supported.");
    if (g0(G, "archive entry path"), h.has(G)) throw new te("HMNG_DUPLICATE_ENTRY", `Duplicate archive entry: "${G}".`);
    const pe = G.toLowerCase();
    if (p.has(pe)) throw new te("HMNG_DUPLICATE_ENTRY", `Archive entries differ only by case: "${G}".`);
    if (h.add(G), p.add(pe), O > t.maxFileSize) throw new te("HMNG_TOO_LARGE", `Entry "${G}" is too large (${O} bytes).`);
    if (A > e.length) throw new te("HMNG_BAD_ZIP", `Entry "${G}" has an invalid compressed size.`);
    if (_ !== 0 && O > 0) {
      const Ee = O / Math.max(A, 1);
      if (Ee > t.maxRatio) throw new te("HMNG_TOO_LARGE", `Entry "${G}" exceeds the maximum compression ratio (${Math.round(Ee)}:1).`);
    }
    if (w += O, w > t.maxTotalSize) throw new te("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
    if (B + 30 > e.length || xn(r, B) !== H0) throw new te("HMNG_BAD_ZIP", `The local header for "${G}" is damaged.`);
    const oe = Vt(r, B + 6), $ = Vt(r, B + 8), le = Vt(r, B + 26), fe = Vt(r, B + 28);
    if (oe & 1) throw new te("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${G}".`);
    if ($ !== _) throw new te("HMNG_BAD_ZIP", `Compression method mismatch for "${G}".`);
    if (B + 30 + le + fe > e.length) throw new te("HMNG_BAD_ZIP", `The local header for "${G}" is truncated.`);
    let ke;
    try {
      ke = v.decode(e.subarray(B + 30, B + 30 + le));
    } catch {
      throw new te("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (ke !== G) throw new te("HMNG_BAD_ZIP", `Local and central entry names differ for "${G}".`);
    if (B + 30 + le + fe + A > e.length) throw new te("HMNG_BAD_ZIP", `Entry "${G}" data extends past the end of the file.`);
    d.push({
      name: G,
      flags: S,
      method: _,
      crc32: T,
      compressedSize: A,
      uncompressedSize: O,
      localHeaderOffset: B
    }), m += 46 + I + j + F;
  }
  return {
    entries: d,
    totalUncompressed: w
  };
}
function B0(e, t, r = Xc) {
  let n;
  try {
    n = R0(e);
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
var W0 = /^(mimetype|hmng\.json|integrity\.json|index\/.*|META-INF\/.*|app\/.*)$/;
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
function U0(e, t) {
  return JSON.stringify(wo(e)) === JSON.stringify(wo(t));
}
async function pi(e, t = {}) {
  const r = {
    ...Xc,
    ...t.limits || {}
  }, n = j0(e, r), i = n.entries.map(($) => $.name);
  if (i[0] !== "mimetype") throw new te("HMNG_BAD_MIMETYPE", 'The first archive entry must be "mimetype".');
  if (n.entries[0].method !== 0) throw new te("HMNG_BAD_MIMETYPE", 'The "mimetype" entry must be stored without compression.');
  for (const $ of i) if (!W0.test($)) throw new te("HMNG_UNKNOWN_ENTRY", `Unknown top-level entry in package: "${$}".`);
  if (!i.includes("hmng.json")) throw new te("HMNG_MISSING_ENTRY", 'The package is missing "hmng.json".');
  if (!i.includes("index/modules.json")) throw new te("HMNG_MISSING_ENTRY", 'The package is missing "index/modules.json".');
  if (!i.includes("integrity.json")) throw new te("HMNG_MISSING_ENTRY", 'The package is missing "integrity.json".');
  const s = B0(e, n, r), a = s.mimetype;
  if (Tr(a) !== "application/x-hummingos-package") throw new te("HMNG_BAD_MIMETYPE", 'The "mimetype" entry does not match the HMNG media type.');
  const o = s["hmng.json"];
  if (o.byteLength > r.maxManifestSize) throw new te("HMNG_TOO_LARGE", "The manifest is larger than the allowed limit.");
  let c;
  try {
    c = JSON.parse(Tr(o));
  } catch ($) {
    throw new te("HMNG_MANIFEST_INVALID", `"hmng.json" is not valid JSON: ${$ instanceof Error ? $.message : String($)}`);
  }
  if (!c || typeof c != "object" || Array.isArray(c)) throw new te("HMNG_MANIFEST_INVALID", "The manifest must be a JSON object.");
  const u = Number(c.formatVersion);
  if (Number.isFinite(u) && u > 1) throw new te("HMNG_UNSUPPORTED_VERSION", `Unsupported HMNG format version ${u}. This runtime supports version 1.`);
  const f = d0(c);
  if (!f.ok || !f.manifest) throw new te("HMNG_MANIFEST_INVALID", `The manifest is not valid: ${f.errors.join("; ")}`);
  const d = f.manifest;
  for (const $ of Ga(d.entry)) if (!s[$]) throw new te("HMNG_MISSING_ENTRY", `The entry file is missing: "${$}".`);
  if (d.icon && !s[d.icon]) throw new te("HMNG_MISSING_ENTRY", `The icon file is missing: "${d.icon}".`);
  const h = s["index/modules.json"];
  let p;
  try {
    p = JSON.parse(Tr(h));
  } catch ($) {
    throw new te("HMNG_INDEX_INVALID", `"index/modules.json" is not valid JSON: ${$ instanceof Error ? $.message : String($)}`);
  }
  const m = u0.safeParse(p);
  if (!m.success) throw new te("HMNG_INDEX_INVALID", `The module index is not valid: ${m.error.issues.map(($) => $.message).join("; ")}`);
  const w = m.data;
  if (!U0(w.entry, d.entry)) throw new te("HMNG_INDEX_INVALID", "The module index entry does not match the manifest entry.");
  const v = /* @__PURE__ */ new Set();
  for (const $ of w.modules) {
    if (v.has($.id)) throw new te("HMNG_INDEX_INVALID", `Duplicate module id in the index: "${$.id}".`);
    if (v.add($.id), !s[$.path]) throw new te("HMNG_INDEX_INVALID", `Index module file is missing: "${$.path}".`);
  }
  for (const $ of w.assets) if (!s[$.path]) throw new te("HMNG_INDEX_INVALID", `Index asset file is missing: "${$.path}".`);
  const y = new Set(Ga(w.entry));
  for (const $ of Ga(d.entry)) if (!y.has($)) throw new te("HMNG_INDEX_INVALID", `The index does not list the entry file "${$}".`);
  const S = new Set(w.packages);
  for (const $ of Object.keys(d.imports || {})) if (!S.has($)) throw new te("HMNG_INDEX_INVALID", `The index packages list must include "${$}".`);
  const _ = s["integrity.json"];
  let T;
  try {
    T = JSON.parse(Tr(_));
  } catch ($) {
    throw new te("HMNG_INTEGRITY", `"integrity.json" is not valid JSON: ${$ instanceof Error ? $.message : String($)}`);
  }
  const A = f0.safeParse(T);
  if (!A.success) throw new te("HMNG_INTEGRITY", "The integrity record is not valid.");
  const O = A.data, I = i.filter(($) => $ !== "mimetype" && $ !== "integrity.json" && !$.startsWith("META-INF/"));
  for (const $ of I) {
    const le = O.files[$];
    if (!le) throw new te("HMNG_INTEGRITY", `No integrity record for "${$}".`);
    const fe = s[$];
    if (le.size !== fe.byteLength) throw new te("HMNG_INTEGRITY", `Size mismatch for "${$}".`);
    if (await xf(fe) !== le.sha256) throw new te("HMNG_INTEGRITY", `Checksum mismatch for "${$}". The package is corrupted or was changed.`);
  }
  for (const $ of Object.keys(O.files)) if (!I.includes($)) throw new te("HMNG_INTEGRITY", `The integrity record lists an unexpected file "${$}".`);
  const j = await xf(_), F = [];
  let B = !1, G = null, pe, oe;
  if (d.signature) {
    B = !0;
    const $ = d.signature.path || "META-INF/signature.json", le = s[$];
    if (!le) throw new te("HMNG_SIGNATURE_INVALID", `The signature file "${$}" is missing.`);
    let fe;
    try {
      fe = JSON.parse(Tr(le));
    } catch {
      throw new te("HMNG_SIGNATURE_INVALID", "The signature file is not valid JSON.");
    }
    if (fe.algorithm !== "Ed25519") throw new te("HMNG_SIGNATURE_INVALID", `Unsupported signature algorithm "${String(fe.algorithm)}".`);
    if (!fe.publicKey || !fe.signature) throw new te("HMNG_SIGNATURE_INVALID", "The signature record is incomplete.");
    if (pe = typeof fe.publisher == "string" ? fe.publisher : void 0, oe = typeof fe.keyId == "string" ? fe.keyId : void 0, t.verifySignature !== !1) {
      const ke = globalThis.crypto?.subtle;
      let Ee = null;
      try {
        if (!ke) throw new Error("WebCrypto is not available.");
        const ae = go(fe.publicKey), Z = go(fe.signature), ve = await ke.importKey("raw", ae, { name: "Ed25519" }, !1, ["verify"]);
        Ee = await ke.verify("Ed25519", ve, Z, _);
      } catch (ae) {
        const Z = ae instanceof Error ? ae.message : String(ae);
        if (/not supported|unsupported|NotSupported|unrecognized|invalid algorithm|unknown/i.test(Z) || !ke)
          Ee = null, F.push("Ed25519 signature verification is not supported by this browser. The package is signed but its publisher could not be verified here.");
        else throw new te("HMNG_SIGNATURE_INVALID", `The package signature is not valid: ${Z}`);
      }
      if (Ee === !1) throw new te("HMNG_SIGNATURE_INVALID", "The package signature is not valid.");
      G = Ee;
    }
  }
  return {
    manifest: d,
    files: s,
    moduleIndex: w,
    integrity: O,
    contentHash: j,
    signed: B,
    signatureValid: G,
    publisher: pe,
    keyId: oe,
    warnings: F
  };
}
var Qc = [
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
], Gh = new Set(Qc.map((e) => e.id)), If = [
  "browser",
  "files",
  "editor",
  "console"
], Z0 = [
  "browser",
  "files",
  "console",
  "settings"
], q0 = [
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
function rc(e, t = !1) {
  if (!e) return "";
  const r = e.icon || e.iconFallback || `./assets/apps/${Vh(e)}/img/icon.png`;
  return t && e.runtime === "builtin" && /\/icon\.png$/i.test(r) ? r.replace(/\/icon\.png$/i, "/icon-humming.png") : r;
}
function G0(e) {
  if (!e) return "";
  const t = e.icon || e.iconFallback || `./assets/apps/${Vh(e)}/img/icon.png`;
  return e.runtime === "builtin" && /\/icon-humming\.png$/i.test(t) ? t.replace(/\/icon-humming\.png$/i, "/icon.png") : t;
}
var V0 = "hummingos.custom-apps.v1", Of = "legacyCustomAppsMigratedV1", Kh = 524288, K0 = 4194304, J0 = 64;
function Pf(e) {
  return q0.includes(e) ? e : "Utilities";
}
function Mf(e, t) {
  const r = t[e];
  if (!r || r.byteLength > Kh) return "";
  const n = Ho(e);
  return /^image\//i.test(n) ? `data:${n};base64,${la(r)}` : "";
}
function Y0(e) {
  const t = {};
  let r = 0, n = 0;
  for (const [i, s] of Object.entries(e || {})) {
    if (typeof s != "string") continue;
    const a = String(i).replace(/\\/g, "/").replace(/^\.?\//, "");
    if (!(!a || a.includes("..") || a.startsWith("/") || /\0/.test(a)) && /\.(html?|css|js|mjs|json|txt|md|svg|png|jpe?g|webp|gif|ico|wasm)$/i.test(a)) {
      if (/\.(png|jpe?g|webp|gif|ico|wasm)$/i.test(a) && /^data:/i.test(s) ? r += Math.floor(s.length * 0.75) : r += s.length, ++n > J0) throw new Error("The app has too many files (maximum 64).");
      if (r > K0) throw new Error("The app files are larger than 4 MB. Use an HMNG package for larger apps.");
      t[a] = s;
    }
  }
  return t;
}
var X0 = class {
  registry;
  storage;
  constructor(e, t) {
    this.registry = e, this.storage = t;
  }
  async inspectHmng(e) {
    const t = await pi(e), r = t.manifest, n = this.registry.find(r.id) || null, i = new Set(n?.source === "installed" ? n.grantedPermissions || [] : []), s = n ? r.permissions.filter((a) => !i.has(a)) : [];
    return {
      manifest: r,
      declaredPermissions: r.permissions,
      icon: r.icon ? Mf(r.icon, t.files) : "",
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
      category: Pf(e.category),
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
    const r = await pi(e), n = r.manifest;
    if (Gh.has(n.id)) throw new te("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const i = this.registry.find(n.id) || null;
    if (i && i.source === "builtin") throw new te("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const s = n.permissions, a = t.permissions ? s.filter((f) => t.permissions.includes(f)) : i?.grantedPermissions ? s.filter((f) => i.grantedPermissions.includes(f)) : s, o = n.icon ? Mf(n.icon, r.files) : "", c = this.recordFromManifest(n, o, e.byteLength, a, i, r.signed && r.signatureValid === !0, r.publisher), u = {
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
    const n = Y0(e.files || {});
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
      category: Pf(e.category),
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
          const i = new Uint8Array(await n.arrayBuffer()), s = await pi(i), a = (r.grantedPermissions || []).filter((c) => s.manifest.permissions.includes(c)), o = this.recordFromManifest(s.manifest, r.icon || "", i.byteLength, a, r, s.signed && s.signatureValid === !0, s.publisher);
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
    if (!this.storage?.storePut || await this.storage.getSystemMetadata?.(Of, !1) === !0) return 0;
    let e = 0;
    try {
      const t = localStorage.getItem(V0), r = t ? JSON.parse(t) : [];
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
    return await this.storage.setSystemMetadata?.(Of, !0), e;
  }
}, Fa = "apps";
function Nf(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.id == "string" && typeof t.name == "string" && (t.runtime === "html" || t.runtime === "hmng");
}
var Q0 = class {
  storage;
  installed = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.installed = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(Fa);
      this.installed = e.filter(Nf).filter((t) => t.status !== "installing").sort((t, r) => t.name.localeCompare(r.name));
    } catch (e) {
      console.warn("[HummingOS] Installed application registry could not be read", e);
    }
    return this.installed;
  }
  getInstalled() {
    return this.installed.slice();
  }
  getAll() {
    return [...Qc, ...this.installed.filter((e) => !Gh.has(e.id))];
  }
  find(e) {
    return this.getAll().find((t) => t.id === e);
  }
  async saveInstalled(e) {
    if (!this.storage?.storePut) throw new Error("Application storage is not available.");
    await this.storage.storePut(Fa, e);
    const t = this.installed.findIndex((r) => r.id === e.id);
    t >= 0 ? this.installed[t] = e : this.installed.push(e), this.installed.sort((r, n) => r.name.localeCompare(n.name));
  }
  async removeInstalled(e) {
    this.storage?.storeDelete && await this.storage.storeDelete(Fa, e), this.installed = this.installed.filter((t) => t.id !== e);
  }
  async listIncomplete() {
    if (!this.storage?.storeGetAll) return [];
    try {
      return (await this.storage.storeGetAll(Fa)).filter(Nf).filter((e) => e.status === "installing");
    } catch {
      return [];
    }
  }
};
function e1(e) {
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
var t1 = `                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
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
                                                                      ..`, zf = "hummingos.terminal.fs.v1", $t = "/home/hummingbird", Va = $t + "/Workspace", Wr = [
  "/",
  "/home",
  $t,
  Va,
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
], Cf = [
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
], Df = 0;
function r1() {
  return Df += 1, Df;
}
function n1() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function Lf(e, t) {
  return {
    id: r1(),
    kind: e,
    text: t
  };
}
function i1(e) {
  return "[" + String(e?.time || "") + "] " + String(e?.level || "INFO").toUpperCase() + " " + String(e?.message || "") + (e?.detail ? "  " + String(e.detail) : "");
}
var s1 = class {
  api;
  home = $t;
  workspace = Va;
  baseDirs = Wr;
  commandNames = Cf;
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
    return Wr.includes(e) ? !0 : this.useSharedStorage() ? this.storageIndex.get(e) === "dir" || this.storageSynced === !1 && this.vfs.directories.includes(e) : this.vfs.directories.includes(e);
  }
  saveVfs() {
    if (this.vfs.history = this.vfs.history.slice(-300), this.useSharedStorage()) {
      const e = this.api.read("hummingos.terminal.fs.v1", {
        directories: [],
        files: {}
      }) || {}, t = Array.isArray(e.directories) ? e.directories : [], r = e.files && typeof e.files == "object" ? e.files : {};
      this.api.write(zf, {
        directories: t,
        files: r,
        history: this.vfs.history
      });
      return;
    }
    this.api.write(zf, {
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
      for (const n of Wr) this.parentPath(n) === e && t.set(this.baseName(n) + "/", "directory");
      for (const [n, i] of this.storageIndex)
        this.parentPath(n) === e && t.set(this.baseName(n) + (i === "dir" ? "/" : ""), i === "dir" ? "directory" : "file");
    } else
      for (const n of [...Wr, ...this.vfs.directories]) this.parentPath(n) === e && t.set(this.baseName(n) + "/", "directory");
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
          id: n1(),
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
    if (!Wr.includes(e) && e !== "/") {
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
    if (r === "which" || r === "whereis") return i.map((a) => Cf.includes(a) ? "/usr/bin/" + a : a + ": not found").join(`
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
        "Workspace: " + Va,
        "Applications: " + this.api.apps.length + " available",
        "Session: " + m,
        "Mode: JavaScript userspace"
      ], v = t1.split(`
`);
      for (; v.length && !v[0].trim(); ) v.shift();
      for (let S = 0; S < v.length; S++) v[S] = v[S].replace(/\s+$/, "");
      const y = Math.max(...v.map((S) => S.length)) + 4;
      return Array.from({ length: Math.max(v.length, w.length) }, (S, _) => (v[_] || "").padEnd(y) + (w[_] || "")).join(`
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
    const e = this.useSharedStorage(), t = new Set(Wr);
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
      const i = Va + "/" + n.name;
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
      u && c.push(Lf(a === "hummingfetch" || a === "neofetch" ? "hummingfetch" : "result", u));
    } catch (u) {
      return c.push(Lf("error", u instanceof Error ? u.message : String(u))), {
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
function a1(e) {
  return new s1(e);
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
]), o1 = /* @__PURE__ */ new Set([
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
]), l1 = /* @__PURE__ */ new Set([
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
]), c1 = /* @__PURE__ */ new Set([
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
]), u1 = /* @__PURE__ */ new Set([
  "mp4",
  "webm",
  "mkv",
  "mov",
  "avi",
  "m4v",
  "ogv",
  "mpg",
  "mpeg"
]), f1 = /* @__PURE__ */ new Set([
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
]), d1 = /* @__PURE__ */ new Set([
  "xls",
  "xlsx",
  "ods",
  "numbers"
]), h1 = /* @__PURE__ */ new Set([
  "ppt",
  "pptx",
  "odp",
  "key"
]), p1 = /* @__PURE__ */ new Set([
  "ttf",
  "otf",
  "woff",
  "woff2",
  "eot"
]), m1 = /* @__PURE__ */ new Set([
  "exe",
  "msi",
  "appimage",
  "deb",
  "rpm",
  "apk",
  "desktop"
]), v1 = /* @__PURE__ */ new Set([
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
]), g1 = {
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
function eu(e) {
  return String(e || "").replace(/\\/g, "/").split("/").filter(Boolean).pop() || "";
}
function ma(e) {
  const t = eu(e).toLowerCase();
  if (!t || t.startsWith(".") && t.indexOf(".", 1) === -1) return "";
  const r = t.lastIndexOf(".");
  return r > 0 ? t.slice(r + 1) : "";
}
function bi(e) {
  const t = eu(e).toLowerCase();
  return t ? t.startsWith(".") && [
    "env",
    "gitignore",
    "gitattributes",
    "dockerignore",
    "editorconfig",
    "profile",
    "bashrc",
    "zshrc"
  ].includes(t.slice(1)) || v1.has(t) || t.startsWith("readme.") || t.startsWith("license.") || t.startsWith("changelog.") ? !0 : Jh.has(ma(t)) : !1;
}
function w1(e) {
  return Yh.has(ma(e));
}
function tu(e, t = "file") {
  if (t === "dir") return "folder";
  const r = ma(e);
  if (m1.has(r)) return "app";
  if (Yh.has(r)) return "image";
  if (c1.has(r)) return "audio";
  if (u1.has(r)) return "video";
  if (f1.has(r)) return r === "hmng" ? "app" : "archive";
  if (r === "pdf") return "pdf";
  if (d1.has(r)) return "sheet";
  if (h1.has(r)) return "presentation";
  if (l1.has(r)) return "config";
  if (o1.has(r)) return "code";
  if (p1.has(r)) return "font";
  if (Jh.has(r)) return "text";
  const n = eu(e).toLowerCase();
  return n === "makefile" || n === "dockerfile" || n.endsWith(".txt") ? "text" : "file";
}
function li(e, t = "file") {
  const r = tu(e, t);
  return "./assets/apps/Files/img/" + (g1[r] || "unknown.png");
}
function b1(e, t = "file") {
  if (t === "dir") return "Folder";
  const r = ma(e);
  switch (tu(e, t)) {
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
function at(e) {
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
  }[ma(e)] || (bi(e) ? "text/plain" : "application/octet-stream");
}
function nc(e) {
  const t = Number(e) || 0;
  return t ? t < 1024 ? t + " B" : t < 1048576 ? (t / 1024).toFixed(1) + " KB" : t < 1073741824 ? (t / 1073741824 * 1024).toFixed(1) + " MB" : (t / 1073741824).toFixed(2) + " GB" : "";
}
var lt = "/home/hummingbird", bo = lt + "/Workspace", Xh = "hummingos.terminal.fs.v1", Qh = "hummingos.files.trash.v1", ep = "hummingos.files.recent.v1", _1 = /* @__PURE__ */ new Set([
  ".keep",
  ".DS_Store",
  "Thumbs.db"
]), tp = new Set(Wr.map((e) => Ke(e))), wl = /* @__PURE__ */ new WeakMap();
function Ke(e) {
  const t = [];
  for (const r of String(e ?? "").replace(/\\/g, "/").split("/"))
    !r || r === "." || (r === ".." ? t.pop() : t.push(r));
  return "/" + t.join("/");
}
function _o(e, t) {
  return Ke(e + "/" + t);
}
function Wn(e) {
  const t = Ke(e);
  if (t === "/") return "/";
  const r = t.lastIndexOf("/");
  return r <= 0 ? "/" : t.slice(0, r);
}
function lr(e) {
  const t = Ke(e);
  return t === "/" ? "/" : t.slice(t.lastIndexOf("/") + 1);
}
function Dr(e) {
  return e.storage;
}
function Un(e) {
  return !!(e && typeof e.vfsList == "function" && (typeof e.vfsWriteBlob == "function" || typeof e.vfsWriteText == "function"));
}
function Nr(e) {
  const t = e.readLocal(Xh, {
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
function va(e, t) {
  e.writeLocal(Xh, {
    directories: t.directories,
    files: t.files,
    history: t.history
  });
}
function y1(e) {
  return Array.from(/* @__PURE__ */ new Set([...Wr.map(Ke), ...e.directories.map(Ke)]));
}
function Js(e) {
  if (e === "/home/Workspace" || e.startsWith("/home/Workspace/") || e === "/system" || e.startsWith("/system/")) return !0;
  const t = lr(e);
  return _1.has(t);
}
function ru(e) {
  return Wn(e) === bo;
}
function nu(e, t, r) {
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
function k1(e) {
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
async function S1(e) {
  const t = Dr(e);
  if (!Un(t)) return;
  const r = Nr(e), n = Object.keys(r.files);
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
    if (ru(c)) {
      const h = lr(c);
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
    const f = bi(c), d = u.startsWith("data:") ? k1(u) : null;
    if (!f && !d && typeof t.vfsReadBlob == "function") try {
      const h = await t.vfsReadBlob(c);
      if (h && h.size > 0) {
        s.add(c);
        continue;
      }
    } catch {
    }
    try {
      const h = d?.type || at(c) || (f ? "text/plain" : "application/octet-stream"), p = d || new Blob([u], { type: f ? "text/plain" : h });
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
  (Object.keys(a).length !== n.length || o.length !== r.directories.length) && va(e, {
    directories: o,
    files: a,
    history: r.history
  });
}
function Kn(e) {
  const t = wl.get(e);
  if (t) return t;
  const r = Promise.resolve().then(() => S1(e)).catch((n) => {
    console.warn("[HummingOS] File storage migration failed", n), wl.delete(e);
  });
  return wl.set(e, r), r;
}
async function x1(e, t) {
  const r = Dr(e);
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
async function rp(e, t) {
  await Kn(e);
  const r = Ke(t), n = /* @__PURE__ */ new Map(), i = Dr(e), s = Un(i), a = Nr(e), o = (f, d, h) => {
    const p = Ke(f);
    p === r || Wn(p) !== r || Js(p) || n.has(p) || n.set(p, {
      key: d + ":dir:" + p,
      name: lr(p),
      kind: "dir",
      path: p,
      source: d,
      backend: h
    });
  }, c = (f) => {
    const d = Ke(f.path);
    Wn(d) !== r || Js(d) || n.set(d, {
      ...f,
      path: d
    });
  }, u = s ? i.opfsAvailable ? "opfs" : "indexeddb" : "shared";
  for (const f of Wr.map(Ke)) o(f, "vfs", u);
  if (s) for (const f of await x1(e, r))
    Js(f.path) || (f.kind === "dir" ? o(f.path, "vfs", f.backend || u) : c({
      key: "vfs:file:" + f.path,
      name: lr(f.path),
      kind: "file",
      path: f.path,
      source: "vfs",
      backend: f.backend || u,
      size: f.size || 0,
      updated: f.updated || 0,
      mime: at(f.path)
    }));
  else {
    for (const f of a.directories) o(f, "terminal", "terminal");
    for (const [f, d] of Object.entries(a.files)) c({
      key: "terminal:file:" + f,
      name: lr(f),
      kind: "file",
      path: f,
      source: "terminal",
      backend: "terminal",
      size: new Blob([d]).size,
      updated: 0,
      mime: at(f)
    });
  }
  if (r === "/home/hummingbird/Workspace") for (const f of e.files) c(nu(_o(r, f.name), f, i));
  else if (s) {
    for (const [f, d] of Object.entries(a.files))
      n.has(f) || c({
        key: "terminal:file:" + f,
        name: lr(f),
        kind: "file",
        path: f,
        source: "terminal",
        backend: "terminal",
        size: new Blob([d]).size,
        updated: 0,
        mime: at(f)
      });
    for (const f of a.directories) o(f, "terminal", "terminal");
  }
  return [...n.values()].sort((f, d) => f.kind !== d.kind ? f.kind === "dir" ? -1 : 1 : f.name.localeCompare(d.name, void 0, { sensitivity: "base" }));
}
async function Zi(e, t) {
  const r = Dr(e);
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
    const s = Nr(e);
    if (Object.prototype.hasOwnProperty.call(s.files, t.path)) return s.files[t.path];
    throw i;
  }
  const n = Nr(e);
  if (Object.prototype.hasOwnProperty.call(n.files, t.path)) return n.files[t.path];
  if (t.path === "/home/hummingbird/Workspace") return "";
  throw new Error("File not found: " + t.path);
}
async function yo(e, t) {
  const r = Dr(e);
  if (t.source === "workspace" && t.workspaceId) {
    const i = e.files.find((a) => a.id === t.workspaceId);
    if (r?.readFile) try {
      const a = await r.readFile(t.workspaceId);
      if (a instanceof Blob) return a;
      if (typeof a == "string") return new Blob([a], { type: t.mime || at(t.name) });
    } catch {
    }
    if (typeof i?.content == "string") return new Blob([i.content], { type: t.mime || at(t.name) });
    const s = await Zi(e, t);
    return new Blob([s], { type: t.mime || at(t.name) });
  }
  if (r?.vfsReadBlob) try {
    return await r.vfsReadBlob(t.path);
  } catch (i) {
    const s = Nr(e);
    if (Object.prototype.hasOwnProperty.call(s.files, t.path)) return new Blob([s.files[t.path]], { type: t.mime || at(t.name) });
    throw i;
  }
  const n = Nr(e);
  if (Object.prototype.hasOwnProperty.call(n.files, t.path)) return new Blob([n.files[t.path]], { type: t.mime || at(t.name) });
  throw new Error("File not found: " + t.path);
}
function jo(e, t, r = !1) {
  const n = Nr(e);
  let i = !1;
  if (Object.prototype.hasOwnProperty.call(n.files, t) && (delete n.files[t], i = !0), r) {
    for (const a of Object.keys(n.files)) a.startsWith(t + "/") && (delete n.files[a], i = !0);
    const s = n.directories.filter((a) => a !== t && !a.startsWith(t + "/"));
    s.length !== n.directories.length && (n.directories = s, i = !0);
  }
  i && va(e, n);
}
async function _i(e, t, r) {
  await Kn(e);
  const n = Ke(t.path), i = Dr(e);
  if (t.source === "workspace" || t.workspaceId || ru(n)) {
    const a = t.workspaceId ? e.files.find((o) => o.id === t.workspaceId) : e.files.find((o) => o.name === lr(n));
    return a ? await e.saveWorkspaceFile({
      id: a.id,
      name: a.name || lr(n),
      content: r,
      mime: t.mime || a.mime || at(n)
    }) : await e.createWorkspaceFile(lr(n), r), e.systemFilesChanged(), { backend: i?.opfsAvailable ? "opfs" : "indexeddb" };
  }
  if (Un(i)) {
    const a = t.mime || at(n) || "text/plain";
    let o;
    return typeof i.vfsWriteBlob == "function" ? o = await i.vfsWriteBlob(n, new Blob([r], { type: a })) : typeof i.vfsWriteText == "function" && (o = await i.vfsWriteText(n, r)), jo(e, n), e.systemFilesChanged(), { backend: String(o?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  const s = Nr(e);
  return s.files[n] = r, va(e, s), e.systemFilesChanged(), { backend: "terminal" };
}
async function np(e, t, r) {
  await Kn(e);
  const n = Ke(t), i = Dr(e);
  if (Un(i) && typeof i.vfsWriteBlob == "function") {
    const s = await i.vfsWriteBlob(n, r);
    return jo(e, n), e.systemFilesChanged(), { backend: String(s?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  if (Un(i) && typeof i.vfsWriteText == "function" && (r.type.startsWith("text/") || bi(n))) return _i(e, {
    path: n,
    mime: r.type || at(n)
  }, await r.text());
  if (typeof i?.vfsWriteText == "function" && (r.type.startsWith("text/") || bi(n))) return _i(e, {
    path: n,
    mime: r.type || at(n)
  }, await r.text());
  throw new Error("File storage is not available.");
}
async function ip(e, t, r = "") {
  await Kn(e);
  const n = Ke(t);
  if (Wn(n) === "/home/hummingbird/Workspace") {
    const s = await e.createWorkspaceFile(lr(n), r);
    return e.systemFilesChanged(), nu(n, s, Dr(e));
  }
  const i = await _i(e, { path: n }, r);
  return {
    key: (i.backend === "terminal" ? "terminal" : "vfs") + ":file:" + n,
    name: lr(n),
    kind: "file",
    path: n,
    source: i.backend === "terminal" ? "terminal" : "vfs",
    backend: i.backend,
    size: new Blob([r]).size,
    updated: Date.now(),
    mime: at(n)
  };
}
async function A1(e, t) {
  await Kn(e);
  const r = Ke(t);
  if (r === "/" || r === "/home/hummingbird") throw new Error("A folder name is required.");
  const n = Dr(e);
  if (Un(n) && typeof n.vfsMakeDir == "function") {
    await n.vfsMakeDir(r), jo(e, r, !0), e.systemFilesChanged();
    return;
  }
  const i = Nr(e), s = y1(i), a = [];
  let o = r;
  for (; o !== "/" && !s.includes(o); )
    a.unshift(o), o = Wn(o);
  for (const c of a) i.directories.includes(c) || i.directories.push(c);
  va(e, i), e.systemFilesChanged();
}
async function sp(e, t) {
  await Kn(e);
  const r = Ke(t.path);
  if (t.source === "workspace" && t.workspaceId) {
    await e.deleteWorkspaceFile(t.workspaceId), e.systemFilesChanged();
    return;
  }
  if (t.kind === "dir" && tp.has(r)) throw new Error("System folders cannot be deleted.");
  const n = Dr(e);
  if (Un(n) && typeof n.vfsDelete == "function") {
    await n.vfsDelete(r), jo(e, r, t.kind === "dir"), e.systemFilesChanged();
    return;
  }
  const i = Nr(e);
  if (t.kind === "dir") {
    if (Wr.map(Ke).includes(r)) throw new Error("System folders cannot be deleted.");
    i.directories = i.directories.filter((s) => s !== r && !s.startsWith(r + "/"));
    for (const s of Object.keys(i.files)) s.startsWith(r + "/") && delete i.files[s];
  } else delete i.files[r];
  va(e, i), e.systemFilesChanged();
}
function ca(e) {
  const t = e.readLocal(Qh, []);
  return Array.isArray(t) ? t.filter((r) => !!(r && typeof r == "object" && typeof r.originalPath == "string" && typeof r.content == "string")) : [];
}
function iu(e, t) {
  e.writeLocal(Qh, t);
}
function E1(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
function T1(e, t) {
  const r = atob(e), n = new Uint8Array(r.length);
  for (let i = 0; i < r.length; i += 1) n[i] = r.charCodeAt(i);
  return new Blob([n], { type: t || "application/octet-stream" });
}
async function I1(e, t) {
  if (t.kind !== "file") return !1;
  const r = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8), n = bi(t.name) || t.source === "workspace" || !!t.mime?.startsWith("text/");
  let i;
  if (n) i = {
    id: r,
    name: t.name,
    originalPath: t.path,
    source: t.source,
    workspaceId: t.workspaceId,
    mime: t.mime,
    encoding: "text",
    content: await Zi(e, t),
    deletedAt: Date.now()
  };
  else {
    const s = await yo(e, t);
    if (s.size > 2097152) return !1;
    i = {
      id: r,
      name: t.name,
      originalPath: t.path,
      source: t.source,
      workspaceId: t.workspaceId,
      mime: t.mime || s.type,
      encoding: "base64",
      content: E1(new Uint8Array(await s.arrayBuffer())),
      deletedAt: Date.now()
    };
  }
  return iu(e, [i, ...ca(e)]), await sp(e, t), !0;
}
async function O1(e, t) {
  if (t.encoding === "base64") await np(e, t.originalPath, T1(t.content, t.mime || at(t.name)));
  else if (ru(Ke(t.originalPath))) {
    const r = e.files.find((n) => n.name === t.name);
    r ? await e.saveWorkspaceFile({
      id: r.id,
      name: r.name,
      content: t.content,
      mime: t.mime || at(t.name)
    }) : await e.createWorkspaceFile(t.name, t.content), e.systemFilesChanged();
  } else await _i(e, { path: t.originalPath }, t.content);
  iu(e, ca(e).filter((r) => r.id !== t.id));
}
async function P1(e, t) {
  iu(e, ca(e).filter((r) => r.id !== t.id));
}
function ic(e) {
  const t = e.readLocal(ep, []);
  return Array.isArray(t) ? t.filter((r) => typeof r == "string").map(Ke) : [];
}
function M1(e, t) {
  const r = Ke(t), n = [r, ...ic(e).filter((i) => i !== r)].slice(0, 16);
  e.writeLocal(ep, n);
}
async function N1(e, t = 100) {
  await Kn(e);
  const r = /* @__PURE__ */ new Map(), n = Dr(e);
  if (Un(n) && n.vfsList) {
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
        Js(f) || (u.kind === "dir" ? await s(f, o + 1) : r.has(f) || r.set(f, {
          key: "vfs:file:" + f,
          name: lr(f),
          kind: "file",
          path: f,
          source: "vfs",
          backend: u.backend || "opfs",
          size: u.size || 0,
          updated: u.updated || 0,
          mime: at(f)
        }));
      }
    };
    await s("/", 0);
  }
  for (const s of e.files) {
    const a = _o(bo, s.name);
    r.set(a, nu(a, s, n));
  }
  const i = Nr(e);
  for (const [s, a] of Object.entries(i.files))
    r.has(s) || Js(s) || r.set(s, {
      key: "terminal:file:" + s,
      name: lr(s),
      kind: "file",
      path: s,
      source: "terminal",
      backend: "terminal",
      size: new Blob([a]).size,
      updated: 0,
      mime: at(s)
    });
  return [...r.values()].sort((s, a) => (Number(a.updated) || 0) - (Number(s.updated) || 0) || s.name.localeCompare(a.name)).slice(0, t);
}
function z1(e) {
  return e.kind === "file" && (e.source === "workspace" || bi(e.name) || !!e.mime?.startsWith("text/"));
}
function $r(e) {
  return e.kind === "file" && w1(e.name);
}
var Ys = [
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
], C1 = {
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
], D1 = [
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
], L1 = [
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
], R1 = {
  calculator: "Calculator",
  about: "About",
  console: "Console"
}, F1 = "hummingos.terminal.fs.v1", $1 = "/home/hummingbird/Desktop";
function sc() {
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
function H1(e) {
  const t = sc();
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
function su(e) {
  return Ys.find((t) => t.id === e) || Ys.find((t) => t.id === C1[e]) || Ys[0];
}
function lp(e) {
  return `./assets/wallpapers/${su(e).file}`;
}
function An(e) {
  return e && typeof e == "object" && "message" in e ? String(e.message || "Unknown error") : String(e);
}
function Rf(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
var j1 = class {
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
  #r = /* @__PURE__ */ U(We(sc()));
  get prefs() {
    return l(this.#r);
  }
  set prefs(e) {
    b(this.#r, e, !0);
  }
  #e = /* @__PURE__ */ U(We(Qc.slice()));
  get apps() {
    return l(this.#e);
  }
  set apps(e) {
    b(this.#e, e, !0);
  }
  #a = /* @__PURE__ */ U(We([]));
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
  #h = /* @__PURE__ */ U(We([]));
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
  #w = /* @__PURE__ */ U(We([]));
  get files() {
    return l(this.#w);
  }
  set files(e) {
    b(this.#w, e, !0);
  }
  #d = /* @__PURE__ */ U(We({}));
  get iconPositions() {
    return l(this.#d);
  }
  set iconPositions(e) {
    b(this.#d, e, !0);
  }
  #m = /* @__PURE__ */ U(We([]));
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
  #u = /* @__PURE__ */ U(We({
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
  #T = /* @__PURE__ */ U(We({
    visible: !1,
    reason: "signin",
    ask: !1,
    error: "",
    hint: "",
    attempts: 0,
    busy: !1
  }));
  get lock() {
    return l(this.#T);
  }
  set lock(e) {
    b(this.#T, e, !0);
  }
  #A = /* @__PURE__ */ U(null);
  get installPrompt() {
    return l(this.#A);
  }
  set installPrompt(e) {
    b(this.#A, e, !0);
  }
  #k = /* @__PURE__ */ U(null);
  get confirmPrompt() {
    return l(this.#k);
  }
  set confirmPrompt(e) {
    b(this.#k, e, !0);
  }
  #E = /* @__PURE__ */ U(We([]));
  get notifications() {
    return l(this.#E);
  }
  set notifications(e) {
    b(this.#E, e, !0);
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
    b(this.#I, e, !0);
  }
  #g = /* @__PURE__ */ U(We({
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
    }), this.bootLog = Array.isArray(e.bootLog) ? e.bootLog : [], this.mode = String(e.mode || "javascript"), this.version = String(e.version || "2.0.0"), this.registry = new Q0(this.storage), this.installer = new X0(this.registry, this.storage), this.accountService = new Sg(this.storage);
    const t = H1(e.initialState?.prefs);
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
      }, this.startupLock = !1)), this.storage?.opfsAvailable === !1 && console.info("[HummingOS] OPFS is not available. Application packages use IndexedDB storage."), this.startAutoLock(), await Kn(this), await this.refreshDesktopItems(), this.ready = !0;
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
    return Z0.map((e) => this.apps.find((t) => t.id === e)).filter((e) => !!e);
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
    const e = ++this.desktopRefreshSerial, t = await rp(this, $1);
    if (e !== this.desktopRefreshSerial) return;
    const r = [], n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
    for (const s of t) {
      if (s.kind !== "file" || !s.name || s.name.startsWith(".") || i.has(s.path)) continue;
      i.add(s.path);
      const a = s.source === "terminal" ? "terminal" : "vfs";
      if (/\.desktop$/i.test(s.name)) {
        let o;
        try {
          o = await Zi(this, s);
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
      return await Zi(this, {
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
        const i = await yo(this, r);
        await this.promptInstallHmng(new Uint8Array(await i.arrayBuffer()), e.name);
      } catch (i) {
        this.showToast("Could not install " + e.name + ": " + An(i), "error");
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
      mime: at(e.name),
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
      ...sc(),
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
    this.prefs.wallpaper = su(e).id, this.savePrefs();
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
    const t = R1[e.component];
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
      this.lock.error = An(a);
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
    const r = await Eg(t);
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
      return this.showToast("Could not import HTML app: " + An(r), "error"), null;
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
      const n = An(r);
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
        const r = An(t);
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
      this.showToast(An(r), "error");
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
        this.showToast(An(r), "error");
      }
  }
  async verifyPackage(e) {
    try {
      const t = await pi(e);
      return {
        ok: !0,
        message: t.manifest.name + " " + t.manifest.version + " is a valid HMNG package."
      };
    } catch (t) {
      return {
        ok: !1,
        message: An(t)
      };
    }
  }
  createHostBridge(e, t, r) {
    return e1({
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
          if (a) return "data:text/javascript;charset=utf-8;base64," + Rf(new TextEncoder().encode(a));
        } catch {
        }
        const i = await fetch(`./assets/platform/react.js?v=${encodeURIComponent(this.version)}`, { cache: "force-cache" });
        if (!i.ok) throw new Error("HTTP " + i.status);
        const s = await i.text();
        return "data:text/javascript;charset=utf-8;base64," + Rf(new TextEncoder().encode(s));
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
      return localStorage.setItem(e, JSON.stringify(t)), e === F1 && this.refreshDesktopItems(), !0;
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
function B1(e, t) {
  au.set(e, t);
}
function W1(e) {
  au.delete(e);
}
function bl(e) {
  return e ? au.get(e) : void 0;
}
var U1 = /* @__PURE__ */ W('<header class="os-topbar"><div class="os-top-left"><div class="os-brand"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/><span>HummingOS</span></div> <button class="os-top-button">Activities</button> <span class="os-top-separator"></span> <span class="os-workspace-label">Desktop</span></div> <div class="os-top-right"><button class="os-top-button os-status"><span>◖◗</span> <span> </span></button> <button class="os-clock" aria-label="Quick settings and clock"><strong> </strong> <small> </small></button></div></header>');
function Z1(e, t) {
  _t(t, !0);
  var r = U1(), n = x(r), i = g(x(n), 2);
  Yr(4), k(n);
  var s = g(n, 2), a = x(s), o = g(x(a), 2), c = z(o, !0);
  k(a);
  var u = g(a, 2), f = x(u), d = z(f, !0), h = g(f, 2), p = z(h, !0);
  k(u), k(s), k(r), K(() => {
    C(c, t.controller.networkInfo.protocol), C(d, t.controller.clock.time), C(p, t.controller.clock.date);
  }), D("click", i, () => t.controller.toggleLauncher()), D("click", a, () => t.controller.requestSignIn()), D("click", u, () => t.controller.toggleQuick()), R(e, r), yt();
}
Rt(["click"]);
var q1 = /* @__PURE__ */ W('<img alt="" draggable="false"/>');
function yi(e, t) {
  _t(t, !0);
  let r = qn(t, "hummingbird", 3, !1), n = /* @__PURE__ */ U(!1);
  const i = /* @__PURE__ */ ye(() => (r() && !l(n) ? rc(t.app, !0) : "") || rc(t.app, !1) || G0(t.app));
  qt(() => {
    r() || b(n, !1);
  });
  function s() {
    r() && !l(n) && b(n, !0);
  }
  var a = Jr(), o = Ct(a), c = (u) => {
    var f = q1();
    K(() => X(f, "src", l(i))), Wt("error", f, s), Us(f), R(u, f);
  };
  ce(o, (u) => {
    l(i) && u(c);
  }), R(e, a), yt();
}
function Bo() {
  const e = document.querySelector("#os-workspace");
  return e ? {
    width: e.clientWidth,
    height: e.clientHeight
  } : {
    width: window.innerWidth,
    height: Math.max(200, window.innerHeight - 44)
  };
}
function Ri(e, t, r = 82, n = 88) {
  const i = Bo(), s = 4, a = Math.max(s, i.width - r - s), o = Math.max(s, i.height - n - s);
  return {
    x: Math.round(Math.max(s, Math.min(a, e))),
    y: Math.round(Math.max(s, Math.min(o, t)))
  };
}
function cp(e, t) {
  const r = Bo(), n = 82, i = 88, s = Math.max(1, Math.floor((r.width - 36 + 12) / 94)), a = Math.max(1, Math.floor((r.height - 36 + 12) / 100)), o = {};
  return e.forEach((c, u) => {
    let f = 18, d = 18;
    t === "right" ? (f = r.width - 18 - n - Math.floor(u / a) * 94, d = 18 + u % a * 100) : t === "left" ? (f = 18 + Math.floor(u / a) * 94, d = 18 + u % a * 100) : (f = 18 + u % s * 94, d = 18 + Math.floor(u / s) * 100), o[c] = Ri(f, d, n, i);
  }), o;
}
function G1(e, t) {
  const r = {}, n = [], i = [];
  for (const d of e) {
    const h = t?.[d];
    if (h && Number.isFinite(Number(h.x)) && Number.isFinite(Number(h.y))) {
      const p = Ri(Number(h.x), Number(h.y));
      r[d] = p, n.push(p);
    } else i.push(d);
  }
  if (!Object.keys(r).length) return cp(e, "left");
  if (!i.length) return r;
  const s = Bo(), a = 94, o = 100, c = Math.max(1, Math.floor((s.width - 36 + 12) / a)), u = Math.max(1, Math.floor((s.height - 36 + 12) / o)), f = (d, h) => n.some((p) => Math.abs(p.x - d) < 82 * 0.7 && Math.abs(p.y - h) < 88 * 0.7);
  for (const d of i) {
    let h = null;
    for (let w = 0; w < 3 && !h; w++) for (let v = 0; v < c * u; v++) {
      let y = 0, S = 0;
      w === 0 ? (y = Math.floor(v / u), S = v % u) : w === 1 ? (S = Math.floor(v / c), y = v % c) : (y = (Math.floor(v / u) + 1) % c, S = v % u);
      const _ = 18 + y * a, T = 18 + S * o;
      if (!(_ + 82 > s.width || T + 88 > s.height) && !f(_, T)) {
        h = {
          x: _,
          y: T
        };
        break;
      }
    }
    const p = h || Ri(18 + c * a, 18), m = Ri(p.x, p.y);
    r[d] = m, n.push(m);
  }
  return r;
}
var V1 = /* @__PURE__ */ W('<button><span class="os-app-icon"><!></span> <small> </small></button>'), K1 = /* @__PURE__ */ W('<img class="os-desktop-file-image" alt="" draggable="false"/>'), J1 = /* @__PURE__ */ W('<button><span class="os-app-icon os-desktop-vfs-icon"><!></span> <small> </small></button>'), Y1 = /* @__PURE__ */ W('<div class="os-desktop-icons"><!> <!></div>');
function X1(e, t) {
  _t(t, !0);
  const r = /* @__PURE__ */ ye(() => t.controller.desktopIconIds);
  let n = /* @__PURE__ */ U(null), i = /* @__PURE__ */ U(We({})), s = /* @__PURE__ */ U(null), a = null, o = null, c;
  function u(_, T) {
    return l(r).every((A) => _[A] && T[A] && _[A].x === T[A].x && _[A].y === T[A].y);
  }
  qt(() => {
    const _ = G1(l(r), t.controller.iconPositions);
    u(_, l(i)) || b(i, _, !0);
  }), qt(() => {
    t.controller.prefs.zoomLevel, requestAnimationFrame(() => {
      l(s) || w();
    });
  });
  function f(_) {
    b(i, _, !0), t.controller.saveIconPositions(_);
  }
  function d(_, T) {
    if (_.button !== 0) return;
    _.stopPropagation();
    const A = l(i)[T] || {
      x: 18,
      y: 18
    };
    b(s, {
      id: T,
      pointerId: _.pointerId,
      startX: _.clientX,
      startY: _.clientY,
      originX: A.x,
      originY: A.y,
      moved: !1
    }, !0), b(n, T, !0);
    try {
      _.currentTarget.setPointerCapture(_.pointerId);
    } catch {
    }
  }
  function h(_) {
    if (!l(s) || _.pointerId !== l(s).pointerId) return;
    const T = t.controller.uiScale || 1, A = (_.clientX - l(s).startX) / T, O = (_.clientY - l(s).startY) / T;
    if (!l(s).moved && Math.hypot(A, O) < 5) return;
    l(s).moved || (b(s, {
      ...l(s),
      moved: !0
    }, !0), a = l(s).id), _.preventDefault();
    const I = Ri(l(s).originX + A, l(s).originY + O, 82, 88);
    b(i, {
      ...l(i),
      [l(s).id]: I
    }, !0);
  }
  function p(_) {
    if (!l(s) || _.pointerId !== l(s).pointerId) return;
    const T = l(s);
    b(s, null), b(n, null);
    try {
      _.currentTarget.releasePointerCapture(_.pointerId);
    } catch {
    }
    T.moved && (f({ ...l(i) }), o = setTimeout(() => {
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
  function w() {
    const _ = {};
    for (const T of l(r)) {
      const A = l(i)[T] || {
        x: 18,
        y: 18
      };
      _[T] = Ri(A.x, A.y, 82, 88);
    }
    u(_, l(i)) || f(_);
  }
  cr(() => {
    window.addEventListener("resize", w);
  }), Ki(() => {
    window.removeEventListener("resize", w), o && clearTimeout(o);
  });
  var v = Y1(), y = x(v);
  Ve(y, 17, () => t.controller.desktopApps, (_) => _.id, (_, T) => {
    const A = /* @__PURE__ */ ye(() => l(i)[l(T).id] || {
      x: 18,
      y: 18
    });
    var O = V1();
    let I;
    var j = x(O), F = x(j);
    yi(F, {
      get app() {
        return l(T);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), k(j);
    var B = g(j, 2), G = z(B, !0);
    k(O), K(() => {
      I = qe(O, 1, "os-desktop-icon", null, I, { dragging: l(n) === l(T).id }), X(O, "data-desktop-app", l(T).id), $n(O, `left:${l(A).x}px;top:${l(A).y}px`), X(O, "aria-label", l(T).name), X(j, "data-app-icon", l(T).id), C(G, l(T).name);
    }), D("pointerdown", O, (pe) => d(pe, l(T).id)), D("pointermove", O, h), D("pointerup", O, p), Wt("pointercancel", O, p), Wt("dragstart", O, (pe) => pe.preventDefault()), D("dblclick", O, () => m(l(T).id)), R(_, O);
  });
  var S = g(y, 2);
  Ve(S, 17, () => t.controller.desktopVfsItems, (_) => _.id, (_, T) => {
    const A = /* @__PURE__ */ ye(() => l(i)[l(T).id] || {
      x: 18,
      y: 18
    }), O = /* @__PURE__ */ ye(() => l(T).kind === "app" ? t.controller.appFor(l(T).appId || "") : void 0);
    var I = J1();
    let j;
    var F = x(I), B = x(F), G = (le) => {
      yi(le, {
        get app() {
          return l(O);
        },
        get hummingbird() {
          return t.controller.prefs.hummingbirdIcons;
        }
      });
    }, pe = (le) => {
      var fe = K1();
      K((ke) => X(fe, "src", ke), [() => li(l(T).name)]), R(le, fe);
    };
    ce(B, (le) => {
      l(O) ? le(G) : le(pe, -1);
    }), k(F);
    var oe = g(F, 2), $ = z(oe, !0);
    k(I), K(() => {
      j = qe(I, 1, "os-desktop-icon", null, j, { dragging: l(n) === l(T).id }), X(I, "data-desktop-file", l(T).path), X(I, "data-desktop-kind", l(T).kind), $n(I, `left:${l(A).x}px;top:${l(A).y}px`), X(I, "aria-label", l(T).name), X(F, "data-app-icon", l(T).kind === "app" ? l(T).appId : l(T).id), C($, l(T).name);
    }), D("pointerdown", I, (le) => d(le, l(T).id)), D("pointermove", I, h), D("pointerup", I, p), Wt("pointercancel", I, p), Wt("dragstart", I, (le) => le.preventDefault()), D("dblclick", I, () => {
      t.controller.openDesktopItem(l(T));
    }), R(_, I);
  }), k(v), st(v, (_) => c = _, () => c), R(e, v), yt();
}
Rt([
  "pointerdown",
  "pointermove",
  "pointerup",
  "dblclick"
]);
var Q1 = /* @__PURE__ */ W('<iframe class="hummingweb-app-frame" title="HummingWeb Browser" loading="eager" allow="fullscreen; autoplay; clipboard-read; clipboard-write"></iframe>');
function eS(e, t) {
  _t(t, !0);
  let r;
  const n = "hummingweb-theme-20261222-43";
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
    !f || typeof f != "object" || (f.type === "humming-extension-log" && console.debug("[HummingWeb extension]", f), f.type === "hummingos-theme-request" && a(), f.type === "hummingos-browser-close-window" && t.controller.closeWindow(t.win.id));
  }
  qt(() => {
    t.controller.prefs.theme, a();
  }), cr(() => {
    B1(t.win.id, s), window.addEventListener("message", o);
  }), Ki(() => {
    W1(t.win.id), window.removeEventListener("message", o);
    try {
      r && (r.src = "about:blank");
    } catch {
    }
  });
  var c = Q1();
  X(c, "src", `./assets/apps/HummingWeb/index.html?v=${n}`), st(c, (u) => r = u, () => r), Wt("load", c, a), Us(c), R(e, c), yt();
}
var tS = /* @__PURE__ */ W('<span class="files-crumb-sep">›</span>'), rS = /* @__PURE__ */ W('<!> <button type="button" class="files-crumb"> </button>', 1), nS = /* @__PURE__ */ W('<button type="button" class="files-nav" data-files-up="" title="Up one folder">↑</button> <div class="files-pathbar" aria-label="Current folder"></div>', 1), iS = /* @__PURE__ */ W('<strong class="files-view-title"> </strong>'), sS = /* @__PURE__ */ W('<input class="files-filter" type="search" placeholder="Find in folder" aria-label="Find in folder"/> <button type="button" data-files-new-file="">+ File</button> <button type="button" data-files-new-folder="">+ Folder</button> <button type="button" data-files-import="">Import</button> <input type="file" multiple="" hidden=""/>', 1), aS = /* @__PURE__ */ W('<div class="files-create-bar"><span> <b> </b></span> <input data-files-create-input="" type="text"/> <button type="button" class="editor-save" data-files-create-confirm="">Create</button> <button type="button">Cancel</button></div>'), $a = /* @__PURE__ */ W('<button type="button"><span class="files-nav-icon"><img alt="" draggable="false"/></span><span> </span></button>'), oS = /* @__PURE__ */ W('<div class="files-network" data-files-network=""><img class="files-network-icon" alt="" draggable="false"/> <h3> </h3> <dl><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Connection</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>Secure context</dt><dd> </dd></div></dl></div>'), lS = /* @__PURE__ */ W('<button type="button"><img class="files-recent-icon" alt="" draggable="false"/> <span><b> </b><small> </small></span></button>'), cS = /* @__PURE__ */ W('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>No recent locations yet</b><small>Folders you open will appear here.</small></div>'), uS = /* @__PURE__ */ W('<div class="files-recent-locations"><!></div>'), fS = /* @__PURE__ */ W('<div class="files-empty"><span class="files-spinner"></span><b>Loading folders and files…</b></div>'), dS = /* @__PURE__ */ W('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>Could not list this folder.</b><small> </small></div>'), hS = /* @__PURE__ */ W('<button type="button"><span class="files-tile-icon"><img class="files-file-icon" alt="" draggable="false"/></span> <span class="files-tile-name"> </span></button>'), Ff = /* @__PURE__ */ W('<div class="files-grid"></div>'), pS = /* @__PURE__ */ W('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>Wastebin is empty</b><small>Deleted files appear here.</small></div>'), mS = /* @__PURE__ */ W('<img class="files-folder-icon" alt="" draggable="false"/>'), vS = /* @__PURE__ */ W('<img class="files-thumb" alt="" draggable="false"/>'), gS = /* @__PURE__ */ W('<img class="files-file-icon" alt="" draggable="false"/>'), wS = /* @__PURE__ */ W('<button type="button"><span class="files-tile-icon"><!></span> <span class="files-tile-name"> </span></button>'), bS = /* @__PURE__ */ W('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/> <b> </b> <small> </small></div>'), _S = /* @__PURE__ */ W('<img class="files-detail-folder" alt="" draggable="false"/>'), yS = /* @__PURE__ */ W('<img class="files-detail-image"/>'), kS = /* @__PURE__ */ W('<small class="files-detail-note">Image preview is not available.</small>'), SS = /* @__PURE__ */ W('<img class="files-detail-file" alt="" draggable="false"/> <!>', 1), xS = /* @__PURE__ */ W("<div><dt>Size</dt><dd> </dd></div>"), AS = /* @__PURE__ */ W("<div><dt>Modified</dt><dd> </dd></div>"), ES = /* @__PURE__ */ W('<button type="button" data-files-download="">Download</button>'), TS = /* @__PURE__ */ W('<div class="files-detail-preview"><!></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Type</dt><dd> </dd></div> <!> <div><dt>Storage</dt><dd> </dd></div> <!></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-files-open=""> </button> <!> <button type="button" class="danger" data-files-delete="">Delete</button></div>', 1), IS = /* @__PURE__ */ W('<div class="files-detail-preview"><img class="files-detail-file" alt="" draggable="false"/></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Deleted</dt><dd> </dd></div> <div><dt>Size</dt><dd> </dd></div></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-trash-restore="">Restore</button> <button type="button" class="danger" data-trash-delete="">Delete forever</button></div>', 1), OS = /* @__PURE__ */ W('<div class="files-details-placeholder"><b>Details</b> <small>Select a file or folder to see its details.</small></div>'), PS = /* @__PURE__ */ W('<div class="files-viewer-backdrop" role="presentation"><section class="files-viewer" role="dialog" aria-modal="true"><header><b> </b> <button type="button" data-files-viewer-close="">Close</button></header> <div class="files-viewer-body"><img/></div> <footer><small> </small> <button type="button" data-files-viewer-download="">Download</button></footer></section></div>'), MS = /* @__PURE__ */ W('<div class="files-app files-browser"><div class="files-toolbar"><div class="files-breadcrumb"><button type="button" class="files-nav" data-files-back="" title="Back">‹</button> <button type="button" class="files-nav" data-files-forward="" title="Forward">›</button> <!></div> <div class="files-toolbar-actions"><!> <button type="button" class="files-icon-button" data-files-refresh="" title="Refresh">⟳</button> <button type="button" class="files-icon-button" data-files-open-files-home="" title="Home">⌂</button></div></div> <!> <div class="files-content files-dolphin"><aside class="files-sidebar"><b>Places</b> <!> <button type="button" data-files-place="trash"><span class="files-nav-icon"><img alt="" draggable="false"/></span><span> </span></button> <b>Remote</b> <!> <b>Recent</b> <!> <b>Devices</b> <!> <div class="files-sidebar-foot"><small>Storage</small> <em> </em></div></aside> <section class="files-main"><div class="files-stage"><!></div> <div data-files-details=""><!></div></section></div> <div class="files-foot"><span><!></span> <span> </span></div> <!></div>');
function NS(e, t) {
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
  function i(E) {
    return r + (n[Ke(E || "/home/hummingbird")] || "folder.png");
  }
  function s(E) {
    return r + E + ".png";
  }
  const a = [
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
  let u = /* @__PURE__ */ U(We(lt)), f = /* @__PURE__ */ U(""), d = /* @__PURE__ */ U("home"), h = /* @__PURE__ */ U(We([])), p = /* @__PURE__ */ U(We([])), m = /* @__PURE__ */ U(We([])), w = /* @__PURE__ */ U(!1), v = /* @__PURE__ */ U(""), y = /* @__PURE__ */ U(""), S = /* @__PURE__ */ U(null), _ = /* @__PURE__ */ U(We({})), T = /* @__PURE__ */ U(We({})), A = /* @__PURE__ */ U(null), O = /* @__PURE__ */ U(null), I = /* @__PURE__ */ U(We([lt])), j = /* @__PURE__ */ U(0), F = /* @__PURE__ */ U(""), B = /* @__PURE__ */ U(""), G = /* @__PURE__ */ U(void 0), pe = /* @__PURE__ */ U(void 0), oe = 0, $ = 0, le = [], fe = 0, ke = 0, Ee = {
    key: "",
    time: 0
  }, ae = !1;
  const Z = /* @__PURE__ */ ye(() => l(h).find((E) => E.key === l(S)) || null), ve = /* @__PURE__ */ ye(() => l(p).find((E) => "trash:" + E.id === l(S)) || null), re = /* @__PURE__ */ ye(() => l(y).trim() ? l(h).filter((E) => E.name.toLowerCase().includes(l(y).trim().toLowerCase())) : l(h)), de = /* @__PURE__ */ ye(() => l(j) > 0), Te = /* @__PURE__ */ ye(() => l(j) < l(I).length - 1), se = /* @__PURE__ */ ye(() => l(f) === ""), Se = /* @__PURE__ */ ye(() => Ye(l(u), l(f))), Ae = /* @__PURE__ */ ye(() => t.controller.networkInfo), Ce = /* @__PURE__ */ ye(() => [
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
      image: i(bo),
      path: bo
    },
    {
      id: "root",
      label: "Root file system",
      icon: "root",
      image: s("root"),
      path: "/"
    }
  ]), Ue = /* @__PURE__ */ ye(() => {
    const E = Ke(l(u)).split("/").filter(Boolean), M = [{
      label: "/",
      path: "/"
    }];
    let H = "";
    for (const ee of E)
      H += "/" + ee, M.push({
        label: ee,
        path: H
      });
    return M;
  });
  function Ye(E, M) {
    if (M === "network") return "Network";
    if (M === "recent-files") return "Recent Files";
    if (M === "recent-locations") return "Recent Locations";
    if (M === "trash") return "Wastebin";
    const H = Ke(E);
    if (H === "/home/hummingbird") return "Home";
    const ee = a.find((me) => me.path === H);
    return ee ? ee.label : H === "/home/hummingbird/Workspace" ? "Workspace" : H === "/" ? "Root file system" : H;
  }
  function dt(E) {
    const M = Ke(E);
    return [...a, ...l(Ce)].find((H) => H.path === M)?.id || "";
  }
  function He() {
    for (const E of le) try {
      URL.revokeObjectURL(E);
    } catch {
    }
    le = [];
  }
  function ht() {
    $ += 1, He(), b(_, {}, !0), b(T, {}, !0), b(A, null), b(O, null);
  }
  async function vt(E) {
    try {
      if (E.source === "terminal") {
        const me = await Zi(t.controller, E);
        if (me.startsWith("data:image/")) return me;
        const ge = new Blob([me], { type: at(E.name) || "image/svg+xml" });
        if (ge.size > 8388608) return null;
        const we = URL.createObjectURL(ge);
        return le.push(we), we;
      }
      const M = await yo(t.controller, E);
      if (M.size > 8388608) return null;
      const H = M.type ? M : new Blob([M], { type: at(E.name) || "application/octet-stream" }), ee = URL.createObjectURL(H);
      return le.push(ee), ee;
    } catch {
      return null;
    }
  }
  function N(E) {
    if (b(T, {
      ...l(T),
      [E]: !0
    }, !0), l(_)[E]) {
      const M = { ...l(_) };
      try {
        URL.revokeObjectURL(M[E]);
      } catch {
      }
      delete M[E], b(_, M, !0);
    }
    l(Z)?.key === E && b(A, null), l(O)?.entry.key === E && (b(O, null), t.controller.showToast("Could not show that image.", "error"));
  }
  async function ne(E) {
    if (E.kind !== "file" || !$r(E)) return null;
    if (l(_)[E.key] && !l(T)[E.key]) return l(_)[E.key];
    if (l(T)[E.key]) return null;
    if ((E.size || 0) > 8388608)
      return b(T, {
        ...l(T),
        [E.key]: !0
      }, !0), null;
    const M = await vt(E);
    return ae ? null : M ? (b(_, {
      ...l(_),
      [E.key]: M
    }, !0), M) : (b(T, {
      ...l(T),
      [E.key]: !0
    }, !0), null);
  }
  async function Oe(E) {
    const M = l(h).filter((H) => H.kind === "file" && $r(H));
    for (const H of M) {
      if (E !== oe) return;
      await ne(H);
    }
  }
  async function P(E) {
    const M = ++oe;
    ht(), b(w, !0), b(v, ""), E || b(S, null);
    try {
      if (l(f) === "trash")
        b(p, ca(t.controller), !0), b(h, [], !0);
      else if (l(f) === "recent-locations")
        b(m, ic(t.controller), !0), b(h, [], !0);
      else if (l(f) === "recent-files")
        b(h, await N1(t.controller), !0), b(p, [], !0);
      else if (l(f) === "network")
        b(h, [], !0), b(p, [], !0);
      else {
        const H = await rp(t.controller, l(u));
        if (M !== oe) return;
        b(h, H, !0), b(p, [], !0);
      }
      b(p, ca(t.controller), !0), b(m, ic(t.controller), !0);
    } catch (H) {
      if (M !== oe) return;
      b(v, H instanceof Error ? H.message : String(H), !0), b(h, [], !0);
    } finally {
      M === oe && b(w, !1);
    }
    if (M === oe) {
      if (E) {
        const H = l(h).find((ee) => ee.name === E);
        if (H && (b(S, H.key, !0), $r(H))) {
          const ee = await ne(H);
          l(S) === H.key && b(A, ee, !0);
        }
      } else if (l(S)) {
        const H = l(h).find((ee) => ee.key === l(S));
        H ? $r(H) && b(A, await ne(H), !0) : b(S, null);
      }
      Oe(M);
    }
  }
  async function V(E, M = {}) {
    const H = Ke(E);
    b(f, ""), b(u, H, !0), b(y, ""), b(F, ""), b(S, null), b(d, M.activeId !== void 0 ? M.activeId : dt(H), !0), M.record !== !1 && (b(I, [...l(I).slice(0, l(j) + 1), H], !0), b(j, l(I).length - 1), M1(t.controller, H)), t.controller.setWindowTitle(t.win.id, "Files — " + Ye(H, "")), await P(M.selectName);
  }
  async function J(E) {
    const M = l(j) + E;
    M < 0 || M >= l(I).length || (b(j, M), await V(l(I)[M], {
      record: !1,
      activeId: dt(l(I)[M])
    }));
  }
  async function he() {
    l(u) !== "/" && await V(Wn(l(u)));
  }
  async function Pe(E) {
    if (b(d, E.id, !0), E.special) {
      b(f, E.special, !0), b(S, null), b(y, ""), b(F, ""), t.controller.setWindowTitle(t.win.id, "Files — " + Ye(l(u), E.special)), await P();
      return;
    }
    E.path && await V(E.path, { activeId: E.id });
  }
  async function Le(E) {
    if (b(S, E.key, !0), b(v, ""), $r(E)) {
      const M = l(_)[E.key] || await ne(E);
      l(S) === E.key && b(A, M || null, !0);
    } else b(A, null);
  }
  async function pt(E) {
    const M = Date.now(), H = Ee.key === E.key && M - Ee.time < 450;
    if (Ee = {
      key: H ? "" : E.key,
      time: M
    }, H) {
      await gt(E);
      return;
    }
    await Le(E);
  }
  async function Xe(E) {
    const M = "trash:" + E.id, H = Date.now(), ee = Ee.key === M && H - Ee.time < 450;
    if (Ee = {
      key: ee ? "" : M,
      time: H
    }, ee) {
      await ze(E);
      return;
    }
    b(S, M);
  }
  async function gt(E) {
    if (E.kind === "dir") {
      await V(E.path);
      return;
    }
    if (await Le(E), z1(E)) {
      t.controller.openTextEditor({
        name: E.name,
        path: E.path,
        source: E.source,
        workspaceId: E.workspaceId,
        mime: E.mime
      });
      return;
    }
    if ($r(E)) {
      const M = l(_)[E.key] || await ne(E);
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
      mime: E.mime || at(E.name)
    });
  }
  function ur(E) {
    l(se) && (b(F, E, !0), b(B, E === "file" ? "untitled.txt" : "New folder", !0), requestAnimationFrame(() => {
      try {
        l(G)?.focus(), l(G)?.select();
      } catch {
      }
    }));
  }
  async function er() {
    const E = l(B).trim();
    if (!E || E === "." || E === ".." || /[\\/]/.test(E)) {
      t.controller.showToast("Enter a valid name without slashes.", "error");
      return;
    }
    const M = _o(l(u), E), H = l(F);
    try {
      if (H === "folder")
        await A1(t.controller, M), b(F, ""), b(B, ""), await P(E), t.controller.showToast("Created folder " + E);
      else {
        const ee = await ip(t.controller, M, "");
        b(F, ""), b(B, ""), await P(E), t.controller.openTextEditor({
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
  function Ht() {
    b(F, ""), b(B, "");
  }
  async function ct(E) {
    const M = E.currentTarget, H = Array.from(M.files || []);
    if (!H.length) return;
    if (!l(se)) {
      t.controller.showToast("Open a folder before importing files.", "error"), M.value = "";
      return;
    }
    let ee = 0;
    for (const me of H) try {
      const ge = _o(l(u), me.name);
      l(u) === "/home/hummingbird/Workspace" ? await t.controller.importWorkspaceFile(me) : me.type.startsWith("text/") || bi(me.name) ? await _i(t.controller, { path: ge }, await me.text()) : await np(t.controller, ge, me), ee += 1;
    } catch (ge) {
      t.controller.showToast("Could not import " + me.name + ": " + (ge instanceof Error ? ge.message : String(ge)), "error");
    }
    M.value = "", ee && (await P(), t.controller.showToast("Imported " + ee + " file" + (ee === 1 ? "" : "s")));
  }
  async function wt(E) {
    try {
      const M = await yo(t.controller, E);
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
        M || (H = await I1(t.controller, E)), H || await sp(t.controller, E), l(S) === E.key && b(S, null), await P(), t.controller.showToast(H ? "Moved to Wastebin: " + E.name : "Deleted " + E.name);
      } catch (H) {
        t.controller.showToast("Could not delete " + E.name + ": " + (H instanceof Error ? H.message : String(H)), "error");
      }
  }
  async function xe() {
    if (l(Z)) {
      await gt(l(Z));
      return;
    }
    l(ve) && await ze(l(ve));
  }
  async function ze(E) {
    try {
      await O1(t.controller, E), b(S, null), await P(), t.controller.showToast("Restored " + E.name);
    } catch (M) {
      t.controller.showToast("Could not restore " + E.name + ": " + (M instanceof Error ? M.message : String(M)), "error");
    }
  }
  async function ot(E) {
    await t.controller.confirm({
      title: "Delete " + E.name + " forever?",
      message: "This cannot be undone.",
      confirmLabel: "Delete forever",
      danger: !0
    }) && (await P1(t.controller, E), b(S, null), await P(), t.controller.showToast("Deleted " + E.name));
  }
  async function bt(E) {
    const M = Ke(E.path || "/home/hummingbird");
    await V(M, {
      activeId: dt(M),
      selectName: E.selectName
    });
  }
  cr(() => {
    fe = t.controller.systemFilesVersion;
    const E = t.controller.filesOpenRequest;
    E ? (ke = E.id, bt(E)) : (t.controller.setWindowTitle(t.win.id, "Files — Home"), P());
  }), qt(() => {
    const E = t.controller.systemFilesVersion;
    E !== fe && (fe = E, P(l(Z)?.name));
  }), qt(() => {
    const E = t.controller.filesOpenRequest;
    !E || E.id === ke || (ke = E.id, bt(E));
  }), Ki(() => {
    ae = !0, oe += 1, $ += 1, He();
  });
  var et = MS(), tr = x(et), rn = x(tr), nn = x(rn), rr = g(nn, 2), Jn = g(rr, 2), Xi = (E) => {
    var M = nS(), H = Ct(M), ee = g(H, 2);
    Ve(ee, 23, () => l(Ue), (me) => me.path, (me, ge, we) => {
      var Re = rS(), Ie = Ct(Re), Me = (rt) => {
        var At = tS();
        R(rt, At);
      };
      ce(Ie, (rt) => {
        l(we) > 0 && rt(Me);
      });
      var tt = g(Ie, 2), Pt = z(tt, !0);
      K(() => {
        X(tt, "data-files-crumb", l(ge).path), C(Pt, l(ge).label);
      }), D("click", tt, () => {
        V(l(ge).path);
      }), R(me, Re);
    }), k(ee), K(() => H.disabled = l(u) === "/"), D("click", H, () => {
      he();
    }), R(E, M);
  }, Qi = (E) => {
    var M = iS(), H = z(M, !0);
    K(() => C(H, l(Se))), R(E, M);
  };
  ce(Jn, (E) => {
    l(f) === "" ? E(Xi) : E(Qi, -1);
  }), k(rn);
  var es = g(rn, 2), Yn = x(es), ts = (E) => {
    var M = sS(), H = Ct(M);
    Ge(H);
    var ee = g(H, 2), me = g(ee, 2), ge = g(me, 2), we = g(ge, 2);
    st(we, (Re) => b(pe, Re), () => l(pe)), K(() => {
      ee.disabled = !l(se), me.disabled = !l(se), ge.disabled = !l(se);
    }), Xt(H, () => l(y), (Re) => b(y, Re)), D("click", ee, () => ur("file")), D("click", me, () => ur("folder")), D("click", ge, () => l(pe)?.click()), D("change", we, ct), R(E, M);
  };
  ce(Yn, (E) => {
    l(f) === "" && E(ts);
  });
  var Lr = g(Yn, 2), rs = g(Lr, 2);
  k(es), k(tr);
  var xi = g(tr, 2), ns = (E) => {
    var M = aS(), H = x(M), ee = x(H), me = g(ee), ge = z(me, !0);
    k(H);
    var we = g(H, 2);
    Ge(we), st(we, (Me) => b(G, Me), () => l(G));
    var Re = g(we, 2), Ie = g(Re, 2);
    k(M), K(() => {
      C(ee, `${l(F) === "file" ? "New file in" : "New folder in"} `), C(ge, l(u)), X(we, "aria-label", l(F) === "file" ? "New file name" : "New folder name");
    }), D("keydown", we, (Me) => {
      Me.key === "Enter" && (Me.preventDefault(), er()), Me.key === "Escape" && Ht();
    }), Xt(we, () => l(B), (Me) => b(B, Me)), D("click", Re, () => {
      er();
    }), D("click", Ie, Ht), R(E, M);
  };
  ce(xi, (E) => {
    l(F) && l(se) && E(ns);
  });
  var Xn = g(xi, 2), Qn = x(Xn), Ai = g(x(Qn), 2);
  Ve(Ai, 17, () => a, (E) => E.id, (E, M) => {
    var H = $a(), ee = x(H), me = z(ee), ge = g(ee), we = z(ge, !0);
    k(H), K(() => {
      qe(H, 1, Yt(l(d) === l(M).id ? "active" : "")), X(H, "data-files-place", l(M).id), X(me, "src", l(M).image), C(we, l(M).label);
    }), D("click", H, () => {
      Pe(l(M));
    }), R(E, H);
  });
  var wn = g(Ai, 2), ei = x(wn), is = z(ei), ss = g(ei), as = z(ss);
  k(wn);
  var bn = g(wn, 4);
  Ve(bn, 17, () => o, (E) => E.id, (E, M) => {
    var H = $a(), ee = x(H), me = z(ee), ge = g(ee), we = z(ge, !0);
    k(H), K(() => {
      qe(H, 1, Yt(l(d) === l(M).id ? "active" : "")), X(H, "data-files-place", l(M).id), X(me, "src", l(M).image), C(we, l(M).label);
    }), D("click", H, () => {
      Pe(l(M));
    }), R(E, H);
  });
  var ga = g(bn, 4);
  Ve(ga, 17, () => c, (E) => E.id, (E, M) => {
    var H = $a(), ee = x(H), me = z(ee), ge = g(ee), we = z(ge, !0);
    k(H), K(() => {
      qe(H, 1, Yt(l(d) === l(M).id ? "active" : "")), X(H, "data-files-place", l(M).id), X(me, "src", l(M).image), C(we, l(M).label);
    }), D("click", H, () => {
      Pe(l(M));
    }), R(E, H);
  });
  var wa = g(ga, 4);
  Ve(wa, 17, () => l(Ce), (E) => E.id, (E, M) => {
    var H = $a(), ee = x(H), me = z(ee), ge = g(ee), we = z(ge, !0);
    k(H), K(() => {
      qe(H, 1, Yt(l(d) === l(M).id ? "active" : "")), X(H, "data-files-place", l(M).id), X(me, "src", l(M).image), C(we, l(M).label);
    }), D("click", H, () => {
      Pe(l(M));
    }), R(E, H);
  });
  var os = g(wa, 2), ls = g(x(os), 2), cs = z(ls, !0);
  k(os), k(Qn);
  var Ei = g(Qn, 2), Ti = x(Ei), ba = x(Ti), Wo = (E) => {
    var M = oS(), H = x(M), ee = g(H, 2), me = z(ee, !0), ge = g(ee, 2), we = x(ge), Re = g(x(we)), Ie = z(Re, !0);
    k(we);
    var Me = g(we, 2), tt = g(x(Me)), Pt = z(tt, !0);
    k(Me);
    var rt = g(Me, 2), At = g(x(rt)), ut = z(At, !0);
    k(rt);
    var nt = g(rt, 2), Ft = g(x(nt)), _r = z(Ft, !0);
    k(nt);
    var Gt = g(nt, 2), an = g(x(Gt)), _n = z(an, !0);
    k(Gt), k(ge), k(M), K((Pi) => {
      X(H, "src", Pi), C(me, l(Ae).online ? "Network is online" : "Network is offline"), C(Ie, l(Ae).protocol), C(Pt, l(Ae).host || "Local device"), C(ut, l(Ae).proxy), C(_r, l(Ae).webSocket), C(_n, l(Ae).secure ? "Yes" : "No");
    }, [() => s("network")]), R(E, M);
  }, _a = (E) => {
    var M = uS(), H = x(M), ee = (ge) => {
      var we = Jr(), Re = Ct(we);
      Ve(Re, 16, () => l(m), (Ie) => Ie, (Ie, Me) => {
        var tt = lS(), Pt = x(tt), rt = g(Pt, 2), At = x(rt), ut = z(At, !0), nt = g(At), Ft = z(nt, !0);
        k(rt), k(tt), K((_r, Gt) => {
          X(tt, "data-files-recent-location", Me), X(Pt, "src", _r), C(ut, Gt), C(Ft, Me);
        }, [() => s("recent-locations"), () => Ye(Me, "")]), D("click", tt, () => {
          V(Me);
        }), R(Ie, tt);
      }), R(ge, we);
    }, me = (ge) => {
      var we = cS(), Re = x(we);
      Yr(2), k(we), K((Ie) => X(Re, "src", Ie), [() => s("recent-locations")]), R(ge, we);
    };
    ce(H, (ge) => {
      l(m).length ? ge(ee) : ge(me, -1);
    }), k(M), R(E, M);
  }, us = (E) => {
    var M = fS();
    R(E, M);
  }, fs = (E) => {
    var M = dS(), H = x(M), ee = g(H, 2), me = z(ee, !0);
    k(M), K((ge) => {
      X(H, "src", ge), C(me, l(v));
    }, [() => li("unknown.bin")]), R(E, M);
  }, ds = (E) => {
    var M = Jr(), H = Ct(M), ee = (ge) => {
      var we = Ff();
      Ve(we, 21, () => l(p), (Re) => Re.id, (Re, Ie) => {
        var Me = hS();
        let tt;
        var Pt = x(Me), rt = z(Pt), At = g(Pt, 2), ut = z(At, !0);
        k(Me), K((nt) => {
          tt = qe(Me, 1, "files-tile", null, tt, { selected: l(S) === "trash:" + l(Ie).id }), X(Me, "data-trash-item", l(Ie).id), X(Me, "title", l(Ie).originalPath), X(rt, "src", nt), C(ut, l(Ie).name);
        }, [() => li(l(Ie).name)]), D("click", Me, () => {
          Xe(l(Ie));
        }), R(Re, Me);
      }), k(we), R(ge, we);
    }, me = (ge) => {
      var we = pS(), Re = x(we);
      Yr(2), k(we), K((Ie) => X(Re, "src", Ie), [() => s("trash")]), R(ge, we);
    };
    ce(H, (ge) => {
      l(p).length ? ge(ee) : ge(me, -1);
    }), R(E, M);
  }, ya = (E) => {
    var M = Ff();
    Ve(M, 21, () => l(re), (H) => H.key, (H, ee) => {
      var me = wS();
      let ge;
      var we = x(me), Re = x(we), Ie = (ut) => {
        var nt = mS();
        K((Ft) => X(nt, "src", Ft), [() => i(l(ee).path)]), R(ut, nt);
      }, Me = (ut) => {
        var nt = vS();
        K(() => X(nt, "src", l(_)[l(ee).key])), Wt("error", nt, () => N(l(ee).key)), Us(nt), R(ut, nt);
      }, tt = /* @__PURE__ */ ye(() => $r(l(ee)) && l(_)[l(ee).key] && !l(T)[l(ee).key]), Pt = (ut) => {
        var nt = gS();
        K((Ft) => X(nt, "src", Ft), [() => li(l(ee).name)]), R(ut, nt);
      };
      ce(Re, (ut) => {
        l(ee).kind === "dir" ? ut(Ie) : l(tt) ? ut(Me, 1) : ut(Pt, -1);
      }), k(we);
      var rt = g(we, 2), At = z(rt, !0);
      k(me), K((ut) => {
        ge = qe(me, 1, "files-tile", null, ge, { selected: l(ee).key === l(S) }), X(me, "data-files-entry", l(ee).path), X(me, "data-files-kind", l(ee).kind), X(me, "data-files-type", ut), X(me, "title", l(ee).path), C(At, l(ee).name);
      }, [() => l(ee).kind === "dir" ? "folder" : tu(l(ee).name)]), D("click", me, () => {
        pt(l(ee));
      }), R(H, me);
    }), k(M), R(E, M);
  }, hs = (E) => {
    var M = bS(), H = x(M), ee = g(H, 2), me = z(ee, !0), ge = g(ee, 2), we = z(ge, !0);
    k(M), K((Re, Ie, Me) => {
      X(H, "src", Re), C(me, Ie), C(we, Me);
    }, [
      () => i(l(u)),
      () => l(y).trim() ? "No files match this search" : "This folder is empty",
      () => l(y).trim() ? "Try another name." : "Create a file, make a folder, or import files."
    ]), R(E, M);
  };
  ce(ba, (E) => {
    l(f) === "network" ? E(Wo) : l(f) === "recent-locations" ? E(_a, 1) : l(w) ? E(us, 2) : l(v) ? E(fs, 3) : l(f) === "trash" ? E(ds, 4) : l(re).length ? E(ya, 5) : E(hs, -1);
  }), k(Ti);
  var ti = g(Ti, 2);
  let Ii;
  var ps = x(ti), ms = (E) => {
    var M = TS(), H = Ct(M), ee = x(H), me = (it) => {
      var Qe = _S();
      K((Rr) => X(Qe, "src", Rr), [() => i(l(Z).path)]), R(it, Qe);
    }, ge = (it) => {
      var Qe = yS();
      K(() => {
        X(Qe, "src", l(A)), X(Qe, "alt", l(Z).name);
      }), Wt("error", Qe, () => N(l(Z).key)), Us(Qe), R(it, Qe);
    }, we = /* @__PURE__ */ ye(() => $r(l(Z)) && l(A)), Re = (it) => {
      var Qe = SS(), Rr = Ct(Qe), ii = g(Rr, 2), yn = (on) => {
        var Aa = kS();
        R(on, Aa);
      }, Go = /* @__PURE__ */ ye(() => $r(l(Z)) && l(T)[l(Z).key]);
      ce(ii, (on) => {
        l(Go) && on(yn);
      }), K((on) => X(Rr, "src", on), [() => li(l(Z).name)]), R(it, Qe);
    };
    ce(ee, (it) => {
      l(Z).kind === "dir" ? it(me) : l(we) ? it(ge, 1) : it(Re, -1);
    }), k(H);
    var Ie = g(H, 2), Me = z(Ie, !0), tt = g(Ie, 2), Pt = z(tt, !0), rt = g(tt, 2), At = x(rt), ut = g(x(At)), nt = z(ut, !0);
    k(At);
    var Ft = g(At, 2), _r = (it) => {
      var Qe = xS(), Rr = g(x(Qe)), ii = z(Rr, !0);
      k(Qe), K((yn) => C(ii, yn), [() => nc(l(Z).size) || "Empty"]), R(it, Qe);
    };
    ce(Ft, (it) => {
      l(Z).kind === "file" && it(_r);
    });
    var Gt = g(Ft, 2), an = g(x(Gt)), _n = z(an, !0);
    k(Gt);
    var Pi = g(Gt, 2), Zo = (it) => {
      var Qe = AS(), Rr = g(x(Qe)), ii = z(Rr, !0);
      k(Qe), K((yn) => C(ii, yn), [() => new Date(l(Z).updated).toLocaleDateString()]), R(it, Qe);
    };
    ce(Pi, (it) => {
      l(Z).updated && it(Zo);
    }), k(rt);
    var xa = g(rt, 2), Ss = x(xa), qo = z(Ss, !0), Mi = g(Ss, 2), xs = (it) => {
      var Qe = ES();
      D("click", Qe, () => {
        wt(l(Z));
      }), R(it, Qe);
    };
    ce(Mi, (it) => {
      l(Z).kind === "file" && it(xs);
    });
    var As = g(Mi, 2);
    k(xa), K((it, Qe) => {
      C(Me, l(Z).name), C(Pt, l(Z).path), C(nt, it), C(_n, l(Z).source === "workspace" ? "Workspace" : l(Z).backend === "opfs" ? "OPFS" : l(Z).backend === "indexeddb" ? "IndexedDB" : "Shared files"), C(qo, Qe);
    }, [() => l(Z).kind === "dir" ? "Folder" : b1(l(Z).name, l(Z).kind), () => l(Z).kind === "dir" ? "Open folder" : $r(l(Z)) ? "View image" : "Open in Text Editor"]), D("click", Ss, () => {
      xe();
    }), D("click", As, () => {
      Q(l(Z));
    }), R(E, M);
  }, ri = (E) => {
    var M = IS(), H = Ct(M), ee = z(H), me = g(H, 2), ge = z(me, !0), we = g(me, 2), Re = z(we, !0), Ie = g(we, 2), Me = x(Ie), tt = g(x(Me)), Pt = z(tt, !0);
    k(Me);
    var rt = g(Me, 2), At = g(x(rt)), ut = z(At, !0);
    k(rt), k(Ie);
    var nt = g(Ie, 2), Ft = x(nt), _r = g(Ft, 2);
    k(nt), K((Gt, an, _n) => {
      X(ee, "src", Gt), C(ge, l(ve).name), C(Re, l(ve).originalPath), C(Pt, an), C(ut, _n);
    }, [
      () => li(l(ve).name),
      () => new Date(l(ve).deletedAt).toLocaleString(),
      () => nc(l(ve).content.length) || "Empty"
    ]), D("click", Ft, () => {
      ze(l(ve));
    }), D("click", _r, () => {
      ot(l(ve));
    }), R(E, M);
  }, Uo = (E) => {
    var M = OS();
    R(E, M);
  };
  ce(ps, (E) => {
    l(Z) ? E(ms) : l(ve) ? E(ri, 1) : E(Uo, -1);
  }), k(ti), k(Ei), k(Xn);
  var vs = g(Xn, 2), ni = x(vs), sn = x(ni), gs = (E) => {
    var M = Er();
    K(() => C(M, `${l(p).length ?? ""} item${l(p).length === 1 ? "" : "s"} in Wastebin`)), R(E, M);
  }, ws = (E) => {
    var M = Er("Network information");
    R(E, M);
  }, ka = (E) => {
    var M = Er();
    K(() => C(M, `${l(h).length ?? ""} recent file${l(h).length === 1 ? "" : "s"}`)), R(E, M);
  }, Oi = (E) => {
    var M = Er();
    K(() => C(M, `${l(m).length ?? ""} recent location${l(m).length === 1 ? "" : "s"}`)), R(E, M);
  }, bs = (E) => {
    var M = Er();
    K(() => C(M, `${l(re).length ?? ""} item${l(re).length === 1 ? "" : "s"} in ${l(u) ?? ""}`)), R(E, M);
  };
  ce(sn, (E) => {
    l(f) === "trash" ? E(gs) : l(f) === "network" ? E(ws, 1) : l(f) === "recent-files" ? E(ka, 2) : l(f) === "recent-locations" ? E(Oi, 3) : E(bs, -1);
  }), k(ni);
  var _s = g(ni, 2), Sa = z(_s, !0);
  k(vs);
  var ys = g(vs, 2), ks = (E) => {
    var M = PS(), H = x(M), ee = x(H), me = x(ee), ge = z(me, !0), we = g(me, 2);
    k(ee);
    var Re = g(ee, 2), Ie = z(Re), Me = g(Re, 2), tt = x(Me), Pt = z(tt, !0), rt = g(tt, 2);
    k(Me), k(H), k(M), K(() => {
      X(H, "aria-label", l(O).entry.name), C(ge, l(O).entry.name), X(Ie, "src", l(O).url), X(Ie, "alt", l(O).entry.name), C(Pt, l(O).entry.path);
    }), D("click", M, (At) => {
      At.target === At.currentTarget && b(O, null);
    }), D("click", we, () => {
      b(O, null);
    }), Wt("error", Ie, () => N(l(O).entry.key)), Us(Ie), D("click", rt, () => {
      l(O) && wt(l(O).entry);
    }), R(E, M);
  };
  ce(ys, (E) => {
    l(O) && E(ks);
  }), k(et), K((E) => {
    nn.disabled = !l(de), rr.disabled = !l(Te), qe(wn, 1, Yt(l(d) === "trash" ? "active" : "")), X(is, "src", E), C(as, `Wastebin${l(p).length ? " (" + l(p).length + ")" : ""}`), C(cs, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), Ii = qe(ti, 1, "files-details", null, Ii, { empty: !l(Z) && !l(ve) }), C(Sa, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB");
  }, [() => s("trash")]), D("click", nn, () => {
    J(-1);
  }), D("click", rr, () => {
    J(1);
  }), D("click", Lr, () => {
    P(l(Z)?.name);
  }), D("click", rs, () => {
    V(lt, { activeId: "home" });
  }), D("click", wn, () => {
    Pe({
      id: "trash",
      label: "Wastebin",
      icon: "trash",
      image: s("trash"),
      special: "trash"
    });
  }), R(e, et), yt();
}
Rt([
  "click",
  "change",
  "keydown"
]);
var zS = /* @__PURE__ */ W("<em>•</em>"), CS = /* @__PURE__ */ W('<div class="editor-saveas"><span>Save as</span> <input type="text" data-editor-save-as-input="" aria-label="Save file path"/> <button type="button" class="editor-save" data-editor-save-as-confirm="">Save</button> <button type="button">Cancel</button></div>'), DS = /* @__PURE__ */ W('<div class="editor-error" role="alert"> </div>'), LS = /* @__PURE__ */ W('<div class="editor-loading">Loading file…</div>'), RS = /* @__PURE__ */ W('<textarea class="editor-textarea" data-editor-textarea="" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="Open a file from Files or start typing here."></textarea>'), FS = /* @__PURE__ */ W('<div class="editor-app"><div class="editor-toolbar"><div class="editor-file"><span class="editor-file-icon"><img alt="" draggable="false"/></span> <span class="editor-file-copy"><b> <!></b> <small> </small></span></div> <div class="editor-actions"><button type="button" data-editor-new="" title="New file">New</button> <button type="button" data-editor-open-files="" title="Open a file in Files">Open…</button> <button type="button" data-editor-reload="" title="Reload file">Reload</button> <button type="button" data-editor-download="" title="Download file">Download</button> <button type="button" class="editor-save" data-editor-save=""> </button></div></div> <!> <!> <div class="editor-body"><!></div> <div class="editor-status"><span> </span> <span> </span></div></div>');
function $S(e, t) {
  _t(t, !0);
  let r = qn(t, "controller", 7), n = /* @__PURE__ */ U("Untitled.txt"), i = /* @__PURE__ */ U(""), s = /* @__PURE__ */ U("terminal"), a = /* @__PURE__ */ U(void 0), o = /* @__PURE__ */ U(""), c = /* @__PURE__ */ U(""), u = /* @__PURE__ */ U(""), f = /* @__PURE__ */ U(!1), d = /* @__PURE__ */ U(!1), h = /* @__PURE__ */ U(""), p = /* @__PURE__ */ U(""), m = /* @__PURE__ */ U(!1), w = /* @__PURE__ */ U(""), v = /* @__PURE__ */ U(void 0), y = null, S = /* @__PURE__ */ U(1), _ = /* @__PURE__ */ U(1);
  const T = /* @__PURE__ */ ye(() => l(c) !== l(u)), A = /* @__PURE__ */ ye(() => l(c) ? l(c).split(`
`).length : 1), O = /* @__PURE__ */ ye(() => new TextEncoder().encode(l(c)).length);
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
  async function F(Q) {
    if (!Q) {
      y = null, j();
      return;
    }
    y = Q.id ?? null, b(f, !0), b(h, ""), b(p, ""), b(m, !1);
    try {
      const xe = typeof Q.content == "string" ? Q.content : await Zi(r(), {
        key: "",
        name: Q.name,
        kind: "file",
        path: Q.path,
        source: Q.source,
        backend: Q.source,
        workspaceId: Q.workspaceId,
        mime: Q.mime
      });
      b(n, Q.name, !0), b(i, Q.path, !0), b(s, Q.source, !0), b(a, Q.workspaceId, !0), b(o, Q.mime || at(Q.name), !0), b(c, xe, !0), b(u, xe, !0), r().setWindowTitle(t.win.id, Q.name + " — Text Editor"), b(p, "Opened " + Q.path), I();
    } catch (xe) {
      b(n, Q.name, !0), b(i, Q.path, !0), b(s, Q.source, !0), b(a, Q.workspaceId, !0), b(o, Q.mime || at(Q.name), !0), b(c, ""), b(u, ""), b(h, xe instanceof Error ? xe.message : String(xe), !0), r().setWindowTitle(t.win.id, Q.name + " — Text Editor");
    } finally {
      b(f, !1);
    }
  }
  function B() {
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
        pe();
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
        b(u, l(c), !0), b(p, "Saved · " + l(i) + " · " + Q.backend.toUpperCase()), B();
      } catch (Q) {
        b(h, Q instanceof Error ? Q.message : String(Q), !0);
      } finally {
        b(d, !1);
      }
    }
  }
  function pe() {
    b(w, l(i) || "/home/hummingbird/Workspace/" + (l(n) || "Untitled.txt"), !0), b(m, !0);
  }
  async function oe() {
    const Q = Ke(l(w));
    if (!Q || Q === "/") {
      b(h, "Enter a full file path.");
      return;
    }
    b(d, !0), b(h, "");
    try {
      const xe = Q.slice(Q.lastIndexOf("/") + 1) || "Untitled.txt";
      let ze, ot;
      if (Wn(Q) === "/home/hummingbird/Workspace") {
        const bt = r().files.find((et) => et.name === xe);
        if (bt)
          await r().saveWorkspaceFile({
            id: bt.id,
            name: xe,
            content: l(c),
            mime: at(xe)
          }), ze = "workspace", ot = bt.id;
        else {
          const et = await ip(r(), Q, l(c));
          ze = et.source, ot = et.workspaceId;
        }
      } else
        ze = (await _i(r(), { path: Q }, l(c))).backend === "terminal" ? "terminal" : "vfs", ot = void 0;
      b(n, xe, !0), b(i, Q, !0), b(s, ze, !0), b(a, ot, !0), b(o, at(xe), !0), b(u, l(c), !0), b(m, !1), b(p, "Saved · " + Q), r().setWindowTitle(t.win.id, xe + " — Text Editor"), B();
    } catch (xe) {
      b(h, xe instanceof Error ? xe.message : String(xe), !0);
    } finally {
      b(d, !1);
    }
  }
  async function $() {
    l(T) && !await r().confirm({
      title: "Discard changes?",
      message: "Unsaved changes in " + l(n) + " will be lost.",
      confirmLabel: "Discard",
      danger: !0
    }) || (j(), I());
  }
  async function le() {
    l(i) && (l(T) && !await r().confirm({
      title: "Reload file?",
      message: "Unsaved changes in " + l(n) + " will be lost.",
      confirmLabel: "Reload",
      danger: !0
    }) || await F({
      name: l(n),
      path: l(i),
      source: l(s),
      workspaceId: l(a),
      mime: l(o)
    }));
  }
  function fe() {
    r().openFilesAt(l(i) ? Wn(l(i)) : lt, l(n));
  }
  function ke() {
    r().downloadBlob(l(n), new Blob([l(c)], { type: l(o) || at(l(n)) }));
  }
  function Ee() {
    if (!l(v)) return;
    const Q = l(c).slice(0, l(v).selectionStart || 0).split(`
`);
    b(S, Q.length, !0), b(_, (Q[Q.length - 1]?.length || 0) + 1);
  }
  function ae(Q) {
    if ((Q.ctrlKey || Q.metaKey) && !Q.altKey && (Q.key === "s" || Q.key === "S")) {
      Q.preventDefault(), G();
      return;
    }
    if (Q.key === "Tab" && !Q.shiftKey && !Q.ctrlKey && !Q.metaKey && !Q.altKey) {
      if (Q.preventDefault(), !l(v)) return;
      const xe = l(v).selectionStart ?? l(c).length, ze = l(v).selectionEnd ?? l(c).length;
      b(c, l(c).slice(0, xe) + "  " + l(c).slice(ze)), requestAnimationFrame(() => {
        l(v) && (l(v).selectionStart = l(v).selectionEnd = xe + 2, Ee());
      });
    }
  }
  cr(() => {
    F(r().editorRequest);
  }), qt(() => {
    const Q = r().editorRequest;
    Q && (Q.id ?? null) !== y && F(Q);
  });
  var Z = FS(), ve = x(Z), re = x(ve), de = x(re), Te = z(de), se = g(de, 2), Se = x(se), Ae = x(Se, !0), Ce = g(Ae), Ue = (Q) => {
    var xe = zS();
    R(Q, xe);
  };
  ce(Ce, (Q) => {
    l(T) && Q(Ue);
  }), k(Se);
  var Ye = g(Se, 2), dt = z(Ye, !0);
  k(se), k(re);
  var He = g(re, 2), ht = x(He), vt = g(ht, 2), N = g(vt, 2), ne = g(N, 2), Oe = g(ne, 2), P = z(Oe, !0);
  k(He), k(ve);
  var V = g(ve, 2), J = (Q) => {
    var xe = CS(), ze = g(x(xe), 2);
    Ge(ze);
    var ot = g(ze, 2), bt = g(ot, 2);
    k(xe), K(() => ot.disabled = l(d)), D("keydown", ze, (et) => {
      et.key === "Enter" && (et.preventDefault(), oe()), et.key === "Escape" && b(m, !1);
    }), Xt(ze, () => l(w), (et) => b(w, et)), D("click", ot, () => {
      oe();
    }), D("click", bt, () => {
      b(m, !1), b(h, "");
    }), R(Q, xe);
  };
  ce(V, (Q) => {
    l(m) && Q(J);
  });
  var he = g(V, 2), Pe = (Q) => {
    var xe = DS(), ze = z(xe, !0);
    K(() => C(ze, l(h))), R(Q, xe);
  };
  ce(he, (Q) => {
    l(h) && Q(Pe);
  });
  var Le = g(he, 2), pt = x(Le), Xe = (Q) => {
    var xe = LS();
    R(Q, xe);
  }, gt = (Q) => {
    var xe = RS();
    kv(xe), st(xe, (ze) => b(v, ze), () => l(v)), K(() => X(xe, "aria-label", "Editing " + l(n))), D("keydown", xe, ae), D("keyup", xe, Ee), D("click", xe, Ee), D("input", xe, Ee), Xt(xe, () => l(c), (ze) => b(c, ze)), R(Q, xe);
  };
  ce(pt, (Q) => {
    l(f) ? Q(Xe) : Q(gt, -1);
  }), k(Le);
  var ur = g(Le, 2), er = x(ur), Ht = z(er, !0), ct = g(er, 2), wt = z(ct);
  k(ur), k(Z), K((Q, xe) => {
    X(Te, "src", Q), C(Ae, l(n)), C(dt, l(i) || "Not saved yet"), N.disabled = !l(i) || l(f), Oe.disabled = l(d) || l(f), C(P, l(d) ? "Saving…" : "Save"), C(Ht, l(p) || (l(T) ? "Unsaved changes" : l(i) ? "Ready" : "Start typing or open a file")), C(wt, `${l(A) ?? ""} lines · Ln ${l(S) ?? ""}, Col ${l(_) ?? ""} · ${xe ?? ""}${l(o) ? " · " + l(o) : ""}`);
  }, [() => li(l(n) || "Untitled.txt"), () => nc(l(O)) || "0 B"]), D("click", ht, () => {
    $();
  }), D("click", vt, fe), D("click", N, () => {
    le();
  }), D("click", ne, ke), D("click", Oe, () => {
    G();
  }), R(e, Z), yt();
}
Rt([
  "click",
  "keydown",
  "keyup",
  "input"
]);
var HS = /* @__PURE__ */ W('<button type="button"> </button>'), jS = /* @__PURE__ */ W('<div class="calculator-app"><input class="calculator-display" id="calc-display" readonly=""/> <div class="calculator-keys"></div></div>');
function BS(e, t) {
  _t(t, !0);
  let r = /* @__PURE__ */ U("");
  const n = /* @__PURE__ */ ye(() => l(r) || "0");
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
    const S = () => {
      const _ = w.pop();
      if (_ === "neg") {
        m.push(-m.pop());
        return;
      }
      const T = m.pop(), A = m.pop();
      if (A === void 0 || T === void 0) throw new Error("Incomplete expression");
      m.push(_ === "+" ? A + T : _ === "-" ? A - T : _ === "*" ? A * T : _ === "/" ? A / T : A % T);
    };
    for (const _ of p) if (/^\d/.test(_) || /^\.\d/.test(_))
      m.push(Number(_)), y = "value";
    else if (_ === "(")
      w.push(_), y = "open";
    else if (_ === ")") {
      for (; w.length && w.at(-1) !== "("; ) S();
      if (w.pop() !== "(") throw new Error("Mismatched parentheses");
      y = "value";
    } else {
      let T = _;
      if (T === "-" && [
        "start",
        "operator",
        "open"
      ].includes(y) && (T = "neg"), T !== "neg") for (; w.length && w.at(-1) !== "(" && (v[w.at(-1)] || 0) >= (v[T] || 0); ) S();
      w.push(T), y = "operator";
    }
    for (; w.length; ) {
      if (w.at(-1) === "(") throw new Error("Mismatched parentheses");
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
  var u = jS(), f = x(u);
  Ge(f);
  var d = g(f, 2);
  Ve(d, 21, () => c, (h) => h[0], (h, p) => {
    var m = HS(), w = z(m, !0);
    K(() => {
      qe(m, 1, Yt(l(p)[1])), X(m, "data-calc", l(p)[0]), C(w, l(p)[0]);
    }), D("click", m, () => s(l(p)[0])), R(h, m);
  }), k(d), k(u), K(() => Cs(f, l(a) || l(n))), R(e, u), yt();
}
Rt(["click"]);
function Xs(e) {
  return new URL(e, document.baseURI).href;
}
var Ha = null, ja = null;
function ac(e) {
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
function WS(e) {
  return new Promise((t) => {
    if (document.querySelector(`link[data-humming-asset="${e}"]`)) {
      t();
      return;
    }
    const r = document.createElement("link");
    r.rel = "stylesheet", r.href = e, r.dataset.hummingAsset = e, r.onload = () => t(), r.onerror = () => t(), document.head.append(r);
  });
}
function US() {
  return Ha || (Ha = (async () => {
    const e = WS(Xs("./assets/xterm/xterm.css"));
    if (await ac(Xs("./assets/xterm/xterm.js")), await ac(Xs("./assets/xterm/addon-fit.js")), await e, !window.Terminal) throw new Error("The terminal emulator did not load.");
  })().catch((e) => {
    throw Ha = null, e;
  })), Ha;
}
function up() {
  return ja || (ja = ac(Xs("./assets/nano/nano.js")).then(() => {
    if (!window.createNanoModule) throw new Error("The GNU nano module did not load.");
  }).catch((e) => {
    throw ja = null, e;
  })), ja;
}
var qr = null;
async function ZS() {
  return await up(), window.createNanoModule({
    nanoHooks: {
      readByte: () => qr ? qr.readByte() : Promise.resolve(-1),
      readPending: () => qr ? qr.readPending() : -1,
      write: (e, t) => qr?.write(e, t)
    },
    locateFile: (e) => Xs("./assets/nano/" + e)
  });
}
async function qS(e) {
  const { shell: t, mount: r, onExit: n } = e;
  await Promise.all([US(), up()]);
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
  const f = await ZS(), d = await t.nanoMirror(), h = t.nanoSyncRoots(), p = new Set(d.directories);
  try {
    f.FS.mkdirTree("/home/hummingbird");
  } catch {
  }
  for (const Z of d.directories) try {
    f.FS.mkdirTree(Z);
  } catch {
  }
  for (const [Z, ve] of Object.entries(d.files)) try {
    f.FS.readFile(Z, { encoding: "utf8" }) !== ve && f.FS.writeFile(Z, ve);
  } catch {
    try {
      f.FS.writeFile(Z, ve);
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
  let y = !1, S = !1, _ = !1, T = null, A = null;
  const O = new TextDecoder("utf-8"), I = new TextEncoder(), j = { dispose() {
  } }, F = { dispose() {
  } }, B = typeof ResizeObserver < "u" ? new ResizeObserver(() => pe()) : null;
  let G = 0;
  function pe() {
    y || (G && cancelAnimationFrame(G), G = requestAnimationFrame(() => {
      G = 0, u();
    }));
  }
  function oe(Z) {
    if (!y)
      for (const ve of I.encode(Z)) v.length ? v.shift()(ve) : w.push(ve);
  }
  function $() {
    v.length && v.shift()(-2);
  }
  const le = {
    readByte() {
      return w.length ? Promise.resolve(w.shift()) : y ? Promise.resolve(-1) : new Promise((Z) => v.push(Z));
    },
    readPending() {
      return w.length ? w.shift() : -1;
    },
    write(Z, ve) {
      const re = O.decode(ve, { stream: !0 });
      re && (re.includes("\x1B[?1049h") && (_ = !0), o.write(re), _ && re.includes("\x1B[?1049l") && !T && !y && (T = setTimeout(() => {
        ke(0, "");
      }, 60)));
    }
  };
  qr = le, j.dispose = o.onData((Z) => oe(Z)).dispose, F.dispose = o.onResize(() => {
    if (!(!S || y)) {
      try {
        f._nano_send_winch?.();
      } catch {
      }
      $();
    }
  }).dispose, B && B.observe(r);
  async function fe() {
    const Z = [], ve = [], re = /* @__PURE__ */ new Set(), de = /* @__PURE__ */ new Map(), Te = (se) => {
      let Se = [];
      try {
        Se = f.FS.readdir(se);
      } catch {
        return;
      }
      for (const Ae of Se) {
        if (Ae === "." || Ae === "..") continue;
        const Ce = se === "/" ? "/" + Ae : se + "/" + Ae;
        let Ue;
        try {
          Ue = f.FS.stat(Ce);
        } catch {
          continue;
        }
        if (f.FS.isDir(Ue.mode))
          re.has(Ce) || (re.add(Ce), Te(Ce));
        else try {
          const Ye = f.FS.readFile(Ce, { encoding: "utf8" });
          typeof Ye == "string" && de.set(Ce, Ye);
        } catch {
        }
      }
    };
    for (const se of h) try {
      f.FS.isDir(f.FS.stat(se).mode) && Te(se);
    } catch {
    }
    for (const se of re)
      p.has(se) || se === "/home/hummingbird" || se === "/home/hummingbird/Workspace" || se === "/tmp" || await t.nanoMakeDir(se);
    for (const [se, Se] of de)
      if (!(se.endsWith(".swp") || /\/\.[^/]+\.swp$/.test(se)) && !(Object.prototype.hasOwnProperty.call(d.files, se) && d.files[se] === Se))
        try {
          await t.nanoWrite(se, Se), Z.push(se);
        } catch {
        }
    for (const se of Object.keys(d.files))
      if (!de.has(se) && h.some((Se) => se === Se || se.startsWith(Se + "/")))
        try {
          await t.nanoDelete(se), ve.push(se);
        } catch {
        }
    return {
      changed: Z,
      removed: ve
    };
  }
  async function ke(Z, ve) {
    if (y) return;
    y = !0, S = !1, T && clearTimeout(T), A && clearTimeout(A), G && cancelAnimationFrame(G), B?.disconnect();
    try {
      j.dispose();
    } catch {
    }
    try {
      F.dispose();
    } catch {
    }
    for (const de of v.splice(0)) de(-1);
    qr === le && (qr = null);
    let re = [];
    try {
      const de = await fe();
      re = [...de.changed, ...de.removed];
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
      exitCode: Z,
      message: ve,
      changed: re
    });
  }
  try {
    o.focus();
  } catch {
  }
  const Ee = t.nanoResolveArgs(e.args);
  S = !0;
  try {
    f.callMain(Ee);
  } catch (Z) {
    return await ke(1, Z instanceof Error ? Z.message : String(Z)), {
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
  A = setTimeout(() => {
    y || ae() || ke(1, _ ? "" : "GNU nano exited before the interface opened.");
  }, 1200);
  function ae() {
    return _ ? !0 : v.length > 0 || w.length > 0;
  }
  return {
    focus() {
      try {
        o.focus();
      } catch {
      }
    },
    paste(Z) {
      try {
        o.paste(Z);
      } catch {
        oe(Z);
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
        for (const Z of v.splice(0)) Z(-1);
        qr === le && (qr = null), B?.disconnect(), fe().catch(() => {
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
var GS = /* @__PURE__ */ W('<p class="terminal-banner">HummingOS terminal</p>'), VS = /* @__PURE__ */ W('<p class="console-boot"> </p>'), KS = /* @__PURE__ */ W('<div class="terminal-command-line"><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <span class="terminal-command-text"> </span></div>'), JS = /* @__PURE__ */ W("<pre> </pre>"), YS = /* @__PURE__ */ W('<div class="console-output" id="console-output" role="log" aria-label="Terminal scrollback"><!> <!> <!> <form><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <input id="console-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"/></form></div>'), XS = /* @__PURE__ */ W('<div class="console-nano-loading" role="status">Starting GNU nano…</div>'), QS = /* @__PURE__ */ W('<div class="console-nano-shell" data-console-nano="true"><!> <div class="console-nano-terminal"></div></div>'), ex = /* @__PURE__ */ W('<div class="console-app" role="application" aria-label="Console"><!> <div class="terminal-context-menu" id="terminal-context-menu" role="menu" tabindex="-1"><button type="button" data-terminal-action="copy" role="menuitem">Copy selected text</button> <button type="button" data-terminal-action="paste" role="menuitem">Paste</button> <button type="button" data-terminal-action="select-all" role="menuitem">Select all</button> <div class="terminal-context-divider"></div> <button type="button" data-terminal-action="clear" role="menuitem">Clear scrollback</button> <button type="button" data-terminal-action="reset" role="menuitem">Reset terminal</button></div> <span aria-hidden="true"></span></div>');
function tx(e, t) {
  _t(t, !0);
  const r = a1(t.api), n = Si(() => Array.isArray(t.api.bootLog) ? t.api.bootLog : []);
  let i = /* @__PURE__ */ U(We([])), s = /* @__PURE__ */ U(!0), a = /* @__PURE__ */ U(!0), o = /* @__PURE__ */ U(!1), c = /* @__PURE__ */ U(""), u = /* @__PURE__ */ U(We(r.promptPath())), f = /* @__PURE__ */ U(!1), d = /* @__PURE__ */ U(0), h = /* @__PURE__ */ U(0), p = /* @__PURE__ */ U(!1), m = /* @__PURE__ */ U(null), w = /* @__PURE__ */ U(!1), v = /* @__PURE__ */ U(""), y = null, S, _, T, A, O, I, j = 0, F = !1;
  function B() {
    T && (T.scrollTop = T.scrollHeight);
  }
  function G() {
    b(f, !1);
  }
  function pe(P, V) {
    !I || !_ || (I.style.left = Math.max(0, Math.min(_.clientWidth - 9, P)) + "px", I.style.top = Math.max(0, Math.min(_.clientHeight - 18, V)) + "px", b(p, !0));
  }
  function oe() {
    const P = A;
    if (!P?.isConnected || !_) return;
    const V = document.createElement("canvas").getContext("2d");
    if (!V) return;
    V.font = getComputedStyle(P).font;
    const J = P.getBoundingClientRect(), he = _.getBoundingClientRect(), Pe = P.selectionStart ?? P.value.length, Le = P.value.slice(0, Pe);
    pe(J.left - he.left + V.measureText(Le).width - P.scrollLeft, J.top - he.top + 1);
  }
  function $() {
    const P = A;
    if (!P || P.disabled) return;
    P.focus({ preventScroll: !0 });
    const V = P.value.length;
    try {
      P.setSelectionRange(V, V);
    } catch {
    }
    requestAnimationFrame(() => {
      F || oe();
    });
  }
  function le(P) {
    P.length && b(i, [...l(i), ...P], !0);
  }
  async function fe(P) {
    if (P.preventDefault(), l(o) || F) return;
    G();
    const V = l(c).trim();
    if (!V) {
      b(c, ""), await Kt(), B(), $();
      return;
    }
    const J = r.promptPath();
    b(o, !0);
    const he = await r.submit(V);
    if (!F) {
      if (he.run?.kind === "nano") {
        j += 1, le([{
          id: -j,
          kind: "command",
          text: V,
          promptPath: J
        }]), b(u, r.promptPath(), !0), b(c, ""), b(o, !1), b(p, !1), G(), b(m, {
          args: he.run.args,
          cwd: he.run.cwd
        }, !0), b(w, !0), b(v, ""), await Kt(), B(), await ke();
        return;
      }
      he.clear ? (b(i, [], !0), b(s, !!he.showBanner, !0), b(a, !1)) : (j += 1, le([{
        id: -j,
        kind: "command",
        text: V,
        promptPath: J
      }, ...he.entries])), b(u, r.promptPath(), !0), b(c, ""), b(o, !1), await Kt(), B(), $();
    }
  }
  async function ke() {
    const P = l(m);
    if (!(!P || !S))
      try {
        y && (y.kill(), y = null);
        const V = await qS({
          shell: r,
          args: P.args,
          cwd: P.cwd,
          mount: S,
          onExit: (J) => {
            Ee(J);
          }
        });
        if (F || !l(m) || P !== l(m)) {
          V.kill();
          return;
        }
        y = V, b(w, !1), V.focus();
      } catch (V) {
        b(w, !1), y = null, await Ee({
          exitCode: 1,
          message: V instanceof Error ? V.message : String(V),
          changed: []
        });
      }
  }
  async function Ee(P) {
    if (y = null, b(m, null), b(w, !1), F) return;
    const V = P.changed.length ? " · " + P.changed.length + " file" + (P.changed.length === 1 ? "" : "s") + " saved" : "", J = P.message ? P.message : "GNU nano closed" + V;
    le([{
      id: -++j,
      kind: P.exitCode ? "error" : "muted",
      text: J
    }]), b(u, r.promptPath(), !0), await Kt(), B(), $();
  }
  async function ae(P) {
    if (P.key === "ArrowUp") {
      const V = r.historyUp();
      if (V !== null) {
        P.preventDefault(), b(c, V, !0), await Kt();
        const J = l(c).length;
        try {
          A.setSelectionRange(J, J);
        } catch {
        }
        requestAnimationFrame(() => oe());
      }
    } else if (P.key === "ArrowDown") {
      const V = r.historyDown();
      if (V !== null) {
        P.preventDefault(), b(c, V, !0), await Kt();
        const J = l(c).length;
        try {
          A.setSelectionRange(J, J);
        } catch {
        }
        requestAnimationFrame(() => oe());
      }
    } else if (P.key === "Tab") {
      P.preventDefault();
      const V = A?.selectionStart ?? l(c).length, J = r.complete(l(c), V);
      J.printed && le([{
        id: -++j,
        kind: "muted",
        text: J.printed
      }]), b(c, J.value, !0), await Kt();
      try {
        A.setSelectionRange(J.cursor, J.cursor);
      } catch {
      }
      B(), oe();
    } else (P.ctrlKey || P.metaKey) && P.key.toLowerCase() === "l" ? (P.preventDefault(), b(i, [], !0), b(s, !1), b(a, !1), await Kt(), B(), $()) : P.key === "Escape" && G();
  }
  function Z(P) {
    P.key === "Escape" && G();
  }
  async function ve(P) {
    if (O?.contains(P.target)) return;
    if (l(m)) {
      if (P.target?.closest(".terminal-context-menu")) return;
      y?.focus();
      return;
    }
    const V = A;
    if (!(!V || V.disabled)) {
      if (P.target === V) {
        requestAnimationFrame(() => oe());
        return;
      }
      window.getSelection()?.toString() || $();
    }
  }
  function re(P) {
    l(f) && O && !O.contains(P.target) && G();
  }
  function de() {
    oe();
  }
  function Te(P) {
    P.target === A && oe();
  }
  function se(P) {
    P.target === A && oe();
  }
  function Se(P) {
    if (P.preventDefault(), !_) return;
    const V = _.getBoundingClientRect();
    b(d, Math.max(4, Math.min(V.width - 196, P.clientX - V.left)), !0), b(h, Math.max(4, Math.min(V.height - 214, P.clientY - V.top)), !0), b(f, !0);
  }
  async function Ae() {
    let P = (l(m) && y ? y.getSelection() : "") || window.getSelection()?.toString() || "";
    const V = A;
    if (!P && V && V.selectionStart !== V.selectionEnd && (P = V.value.slice(V.selectionStart ?? 0, V.selectionEnd ?? 0)), !P) {
      t.api.showToast("Select terminal text to copy.");
      return;
    }
    try {
      await navigator.clipboard.writeText(P), t.api.showToast("Copied selected text.");
    } catch {
      const J = document.createElement("textarea");
      J.value = P, document.body.append(J), J.select();
      try {
        document.execCommand("copy"), t.api.showToast("Copied selected text.");
      } catch {
        t.api.showToast("Clipboard access was blocked.");
      }
      J.remove();
    }
  }
  async function Ce() {
    const P = A;
    if (!(!l(m) && !P))
      try {
        const V = await navigator.clipboard.readText();
        if (l(m) && y) {
          y.focus(), y.paste(V);
          return;
        }
        if (!P) return;
        P.focus();
        const J = P.selectionStart ?? P.value.length, he = P.selectionEnd ?? P.value.length;
        P.setRangeText(V, J, he, "end"), b(c, P.value, !0), requestAnimationFrame(() => oe());
      } catch {
        t.api.showToast("Clipboard access was blocked. Use Ctrl+V in the prompt.");
      }
  }
  function Ue() {
    if (!T) return;
    const P = document.createRange();
    P.selectNodeContents(T);
    const V = window.getSelection();
    V && (V.removeAllRanges(), V.addRange(P));
  }
  async function Ye(P) {
    G(), !(l(m) && (P === "clear" || P === "reset" || P === "select-all")) && (P === "copy" ? await Ae() : P === "paste" ? await Ce() : P === "select-all" ? Ue() : P === "clear" ? (b(i, [], !0), b(s, !1), b(a, !1)) : P === "reset" && (b(i, [], !0), b(a, !1), b(s, !0), await Kt(), B(), $()), (P === "copy" || P === "paste" || P === "select-all") && (await Kt(), oe()));
  }
  function dt(P) {
    const V = P.target.closest("[data-terminal-action]");
    V?.dataset.terminalAction && Ye(V.dataset.terminalAction);
  }
  cr(() => {
    const P = () => {
      A === document.activeElement && oe();
    };
    return window.addEventListener("resize", P), B(), $(), () => {
      F = !0, y && (y.kill(), y = null), window.removeEventListener("resize", P);
    };
  });
  var He = ex(), ht = x(He), vt = (P) => {
    var V = YS(), J = x(V), he = (ct) => {
      var wt = GS();
      R(ct, wt);
    };
    ce(J, (ct) => {
      l(s) && ct(he);
    });
    var Pe = g(J, 2), Le = (ct) => {
      var wt = Jr(), Q = Ct(wt);
      Ve(Q, 17, () => n, oo, (xe, ze) => {
        var ot = VS(), bt = z(ot, !0);
        K((et) => C(bt, et), [() => i1(l(ze))]), R(xe, ot);
      }), R(ct, wt);
    };
    ce(Pe, (ct) => {
      l(a) && ct(Le);
    });
    var pt = g(Pe, 2);
    Ve(pt, 17, () => l(i), (ct) => ct.id, (ct, wt) => {
      var Q = Jr(), xe = Ct(Q), ze = (bt) => {
        var et = KS(), tr = x(et), rn = g(x(tr), 2), nn = z(rn, !0);
        Yr(), k(tr);
        var rr = g(tr, 2), Jn = z(rr, !0);
        k(et), K(() => {
          C(nn, l(wt).promptPath), C(Jn, l(wt).text);
        }), R(bt, et);
      }, ot = (bt) => {
        var et = JS(), tr = z(et, !0);
        K(() => {
          qe(et, 1, "terminal-result" + (l(wt).kind === "error" ? " terminal-error" : l(wt).kind === "muted" ? " terminal-muted" : l(wt).kind === "hummingfetch" ? " hummingfetch-output" : "")), C(tr, l(wt).text);
        }), R(bt, et);
      };
      ce(xe, (bt) => {
        l(wt).kind === "command" ? bt(ze) : bt(ot, -1);
      }), R(ct, Q);
    });
    var Xe = g(pt, 2), gt = x(Xe), ur = g(x(gt), 2), er = z(ur, !0);
    Yr(), k(gt);
    var Ht = g(gt, 2);
    Ge(Ht), st(Ht, (ct) => A = ct, () => A), k(Xe), k(V), st(V, (ct) => T = ct, () => T), K(() => {
      qe(Xe, 1, Yt(l(o) ? "console-form terminal-submitted-line" : "console-form")), C(er, l(u)), Ht.disabled = l(o), qe(Ht, 1, Yt(l(o) ? "terminal-submitted-input" : void 0));
    }), Wt("submit", Xe, fe), D("keydown", Ht, ae), Xt(Ht, () => l(c), (ct) => b(c, ct)), R(P, V);
  }, N = (P) => {
    var V = QS(), J = x(V), he = (Le) => {
      var pt = XS();
      R(Le, pt);
    };
    ce(J, (Le) => {
      l(w) && Le(he);
    });
    var Pe = g(J, 2);
    st(Pe, (Le) => S = Le, () => S), k(V), R(P, V);
  };
  ce(ht, (P) => {
    l(m) ? P(N, -1) : P(vt);
  });
  var ne = g(ht, 2);
  st(ne, (P) => O = P, () => O);
  var Oe = g(ne, 2);
  st(Oe, (P) => I = P, () => I), k(He), st(He, (P) => _ = P, () => _), K(() => {
    X(ne, "hidden", !l(f)), $n(ne, `left:${l(d) ?? ""}px;top:${l(h) ?? ""}px`), qe(Oe, 1, Yt(l(p) ? "terminal-floating-cursor is-visible" : "terminal-floating-cursor"));
  }), D("contextmenu", He, Se), D("click", He, ve), D("pointerdown", He, re), D("keydown", He, Z), D("input", He, de), D("keyup", He, Te), D("focusin", He, se), D("click", ne, dt), D("keydown", ne, Z), R(e, He), yt();
}
Rt([
  "contextmenu",
  "click",
  "pointerdown",
  "keydown",
  "input",
  "keyup",
  "focusin"
]);
var _l = /* @__PURE__ */ new Map(), rx = /* @__PURE__ */ W('<button type="button"> </button>'), nx = /* @__PURE__ */ W('<img alt=""/>'), ix = /* @__PURE__ */ W('<button type="button" class="settings-picture-button">Remove picture</button>'), sx = /* @__PURE__ */ W('<small class="settings-inline-note">Sign in first to save a profile picture.</small>'), ax = /* @__PURE__ */ W('<p class="settings-avatar-error" role="alert"> </p>'), ox = /* @__PURE__ */ W("<option> </option>"), lx = /* @__PURE__ */ W('<button type="button"><i></i> </button>'), cx = /* @__PURE__ */ W('<button type="button"><img class="wall-swatch" alt="" loading="lazy" decoding="async"/> <b> </b></button>'), ux = /* @__PURE__ */ W('<div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small> <button type="button" class="settings-link">Refresh</button></div>'), fx = /* @__PURE__ */ W('<span class="settings-app-icon"><!></span>'), dx = /* @__PURE__ */ W('<label><input type="checkbox"/> <span> </span></label>'), hx = /* @__PURE__ */ W('<div class="settings-app-perms"></div>'), px = /* @__PURE__ */ W('<p class="settings-app-noperms">No permissions requested.</p>'), mx = /* @__PURE__ */ W('<div class="settings-app-card"><div class="settings-app-head"><!> <div class="settings-app-title"><b> </b> <small> </small></div></div> <p> </p> <!> <div class="settings-app-actions"><button type="button">Open</button> <button type="button" class="settings-uninstall">Uninstall</button></div></div>'), vx = /* @__PURE__ */ W('<div class="settings-apps"></div>'), gx = /* @__PURE__ */ W('<p class="settings-apps-empty">No installed applications yet.</p>'), wx = /* @__PURE__ */ W('<p class="settings-inline-note" id="disk-note"> </p>'), bx = /* @__PURE__ */ W('<div class="settings-app"><aside class="settings-sidebar"><b>Settings</b> <!></aside> <div class="settings-page"><section class="settings-account" id="settings-account"><h2>Account</h2> <div class="settings-account-row"><span class="settings-account-avatar" aria-hidden="true"><!></span> <div class="settings-account-info"><b> </b> <small> </small></div> <button type="button" class="settings-signin" data-action="signin"> </button></div> <div class="settings-picture-actions"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden=""/> <button type="button" class="settings-picture-button"> </button> <!> <!></div> <!> <label class="setting-check"><span><b>Login screen when HummingOS opens</b><small>Show the login screen at startup. You can still continue without an account.</small></span> <input id="lock-on-open" type="checkbox"/></label> <p>Signing in is optional. Use the sign-in button above, or press the Windows key and choose Sign in. Logging out locks the desktop.</p> <label class="setting-check settings-select-row"><span><b>Automatic locking</b><small>Lock the desktop to the login screen after this time without activity. Choose Off to disable automatic locking.</small></span> <select id="auto-lock-minutes"></select></label></section> <section id="settings-appearance"><h2>Appearance</h2> <p>Choose a theme.</p> <div class="theme-grid"></div> <label class="setting-range"><span><b>Accent color</b><small>Highlight color for buttons, links and selected items.</small></span> <input type="color" id="accent-color"/></label> <label class="setting-check settings-select-row"><span><b>Text size</b><small>Scale text in the desktop and apps.</small></span> <select id="font-scale"><option>Small (90%)</option><option>Normal (100%)</option><option>Large (110%)</option><option>Extra large (120%)</option></select></label> <label class="setting-check settings-select-row"><span><b>Desktop zoom</b><small>Scale the whole desktop.</small></span> <select id="zoom-level"><option>75%</option><option>80%</option><option>90%</option><option>100%</option><option>110%</option><option>125%</option><option>150%</option></select></label> <label class="setting-check"><span><b>Hummingbird app icons</b><small>Show the hummingbird version of app icons. Turn off to use the plain icons.</small></span> <input id="hummingbird-icons" type="checkbox"/></label> <label class="setting-range"><span><b>App corner roundness</b><small>Round the corners of app windows. 0 gives sharp corners.</small></span> <input id="app-corner-radius" type="range" min="0" max="32" step="1"/> <output id="app-corner-radius-value"> </output></label> <label class="setting-check"><span><b>Animations</b><small>Animate windows, menus and panels.</small></span> <input id="animations" type="checkbox"/></label></section> <section id="settings-background"><h2>Desktop background</h2> <p>Choose a desktop background.</p> <div class="wall-grid"></div> <div class="wall-apply-row"><span> </span> <button type="button" data-wall-apply="">Apply</button></div></section> <section id="settings-taskbar"><h2>Home taskbar</h2> <div class="theme-grid taskbar-mode-grid"><button type="button" data-taskbar-mode="docked"><i class="swatch docked"></i>Docked</button> <button type="button" data-taskbar-mode="floating"><i class="swatch floating"></i>Floating island</button></div> <label class="setting-check"><span><b>Liquid glass</b><small>Use a clear, blurred glass panel with a bright top edge.</small></span> <input id="taskbar-liquid-glass" type="checkbox"/></label> <label class="setting-check"><span><b>Automatically hide Home taskbar</b><small>Move the pointer to the bottom edge to reveal it.</small></span> <input id="taskbar-autohide" type="checkbox"/></label> <label class="setting-range"><span><b>Taskbar transparency</b><small>Drag right to make the taskbar panel more transparent. It works with docked, floating island and liquid glass modes.</small></span> <input id="taskbar-transparency" type="range" min="0" max="90" step="1"/> <output id="taskbar-transparency-value"> </output></label> <label class="setting-check settings-select-row"><span><b>Icon size</b><small>Change the size of taskbar icons.</small></span> <select id="taskbar-icon-size"><option>Small</option><option>Normal</option><option>Large</option></select></label> <label class="setting-check"><span><b>Show seconds in clock</b><small>Show seconds in the taskbar and lock screen clock.</small></span> <input id="taskbar-show-seconds" type="checkbox"/></label> <label class="setting-check"><span><b>24-hour clock</b><small>Use a 24-hour time format.</small></span> <input id="clock-24h" type="checkbox"/></label></section> <section id="settings-desktop"><h2>Desktop</h2> <label class="setting-check"><span><b>Show desktop icons</b><small>Show application icons on the desktop.</small></span> <input id="show-desktop-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Reduce motion</b><small>Shorten transitions and animations.</small></span> <input id="reduce-motion" type="checkbox"/></label> <div class="settings-action-row"><button type="button" class="settings-startup">Reset desktop settings</button></div></section> <section id="settings-browser"><h2>Browser opening</h2> <label class="field"><b>Open Browser in</b> <select id="browser-open-mode"><option>Normal page</option><option>about:blank</option><option>blob:</option></select></label> <label class="setting-check"><span><b>Automatically use this opening mode</b><small>Apply the selected wrapper every time Browser opens.</small></span> <input id="browser-auto-open" type="checkbox"/></label> <p>Changes apply the next time Browser opens.</p></section> <section id="settings-applications"><h2>Applications</h2> <p>Install <b>.hmng</b> executables or HTML apps. They appear in the launcher.</p> <div class="settings-app-actions"><input type="file" accept=".hmng,application/x-hummingos-package" hidden=""/> <input type="file" accept=".html,.htm,text/html" hidden=""/> <button type="button" class="settings-startup">Install .hmng package</button> <button type="button" class="settings-startup">Import HTML app</button></div> <!> <!></section> <section id="settings-files"><h2>Files &amp; disk</h2> <p>Open <b>Root file system</b> in Files to browse and edit desktop, app and cache files.</p> <label class="setting-range"><span><b>Disk size</b><small>Set the virtual disk size. The browser sets the real storage limit for this site.</small></span> <input id="disk-size" type="number" min="1" max="1024" step="1"/> <output>GB</output></label> <div class="settings-action-row"><button type="button" class="settings-startup" id="disk-apply"> </button> <button type="button" class="settings-startup">Refresh storage</button></div> <!> <div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small></div> <div class="settings-action-row"><button type="button" class="settings-startup settings-logout">Clear browser data</button></div></section> <section id="settings-network"><h2>Network</h2> <p>Connection details come from the browser.</p> <dl class="settings-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Origin</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div></dl></section> <section id="settings-about"><h2>About this desktop</h2> <p>HummingOS stores desktop files, apps, accounts, settings and caches in this browser. The browser provides the network connection and the application engine.</p> <div class="settings-action-row"><button type="button" data-action="logout" class="settings-startup settings-logout" title="Lock HummingOS and return to the login screen">Log out / Lock screen</button> <button type="button" data-action="startup" class="settings-startup">Return to startup</button></div></section></div></div>');
function _x(e, t) {
  _t(t, !0);
  let r = qn(t, "controller", 7), n = /* @__PURE__ */ U(null);
  const i = /* @__PURE__ */ ye(() => l(n) ?? r().prefs.wallpaper);
  let s = /* @__PURE__ */ U(We({})), a, o, c, u = /* @__PURE__ */ U(""), f = /* @__PURE__ */ U(!1), d = /* @__PURE__ */ U(null), h = /* @__PURE__ */ U(!1), p = /* @__PURE__ */ U(null), m = /* @__PURE__ */ U(10), w = /* @__PURE__ */ U(!1), v = /* @__PURE__ */ U(""), y = /* @__PURE__ */ U("#2f7fb8"), S, _ = /* @__PURE__ */ U("account");
  const T = [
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
  function A(L) {
    b(_, L, !0);
    const Y = document.getElementById("settings-" + L);
    if (!Y || !S) return;
    const ue = S.scrollTop + Y.getBoundingClientRect().top - S.getBoundingClientRect().top - 8;
    S.scrollTo({
      top: Math.max(0, ue),
      behavior: r().prefs.reduceMotion || !r().prefs.animations ? "auto" : "smooth"
    });
  }
  function O() {
    if (!S) return;
    const L = S.getBoundingClientRect().top;
    let Y = T[0];
    for (const ue of T) {
      const be = document.getElementById("settings-" + ue);
      be && be.getBoundingClientRect().top - L <= 30 && (Y = ue);
    }
    Y !== l(_) && b(_, Y, !0);
  }
  const I = /* @__PURE__ */ ye(() => r().activeAccount), j = /* @__PURE__ */ ye(() => r().apps.filter((L) => L.source !== "builtin")), F = /* @__PURE__ */ ye(() => !l(d)?.quota || !l(d)?.usage ? 0 : Math.min(100, Math.round(l(d).usage / l(d).quota * 1e3) / 10));
  function B(L) {
    const Y = Number(L) || 0;
    return Y < 1024 ? Y + " B" : Y < 1048576 ? (Y / 1024).toFixed(1) + " KB" : Y < 1073741824 ? (Y / 1048576).toFixed(1) + " MB" : (Y / 1073741824).toFixed(2) + " GB";
  }
  async function G(L, Y) {
    if (l(s)[L]) return;
    const ue = _l.get(L);
    if (ue) {
      b(s, {
        ...l(s),
        [L]: ue
      }, !0);
      return;
    }
    const be = lp(L);
    try {
      if (typeof createImageBitmap == "function") {
        const Et = await fetch(`./assets/wallpapers/${Y}`, { cache: "force-cache" });
        if (!Et.ok) throw new Error("HTTP " + Et.status);
        const yr = await Et.blob(), Fr = await createImageBitmap(yr, {
          resizeWidth: 360,
          resizeHeight: 204,
          resizeQuality: "low"
        }), kr = document.createElement("canvas");
        kr.width = Fr.width, kr.height = Fr.height;
        const Ea = kr.getContext("2d", { alpha: !1 });
        if (Ea) {
          Ea.drawImage(Fr, 0, 0, kr.width, kr.height), Fr.close?.();
          let si = await new Promise((ln) => kr.toBlob(ln, "image/webp", 0.58));
          if (si || (si = await new Promise((ln) => kr.toBlob(ln, "image/jpeg", 0.58))), si) {
            const ln = URL.createObjectURL(si);
            _l.set(L, ln), b(s, {
              ...l(s),
              [L]: ln
            }, !0);
            return;
          }
        }
        Fr.close?.();
      }
      _l.set(L, be), b(s, {
        ...l(s),
        [L]: be
      }, !0);
    } catch {
      b(s, {
        ...l(s),
        [L]: be
      }, !0);
    }
  }
  async function pe() {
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
      const L = Math.max(10, Math.round((l(d)?.quota || 0) / 1073741824 * 10) / 10);
      b(m, r().prefs.virtualDiskGb || L, !0);
    }
  }
  async function oe() {
    b(w, !0), b(v, "");
    const L = Math.max(1, Math.min(1024, Number(l(m)) || 10));
    b(m, L, !0);
    try {
      navigator.storage?.persist && await navigator.storage.persist(), b(p, await navigator.storage?.persisted?.() ?? l(p), !0);
      const Y = r().storage;
      Y?.setSystemMetadata && await Y.setSystemMetadata("virtualDiskGb", L), r().prefs.virtualDiskGb = L, r().savePrefs(), b(d, await r().storage?.storageEstimate?.() || l(d), !0);
      const ue = (l(d)?.quota || 0) / 1073741824;
      b(v, `Disk size set to ${L} GB in HummingOS. This browser allows about ${ue.toFixed(1)} GB of storage for this site, so the real limit is ${Math.min(L, ue).toFixed(1)} GB.`);
    } catch (Y) {
      b(v, Y instanceof Error ? Y.message : String(Y), !0);
    } finally {
      b(w, !1);
    }
  }
  async function $() {
    if (await r().confirm({
      title: "Clear all HummingOS data?",
      message: "This removes files, apps, accounts and settings stored in this browser.",
      confirmLabel: "Clear data",
      danger: !0
    }))
      try {
        if (navigator.storage?.getDirectory) {
          const L = await navigator.storage.getDirectory();
          for await (const [Y] of L.entries()) try {
            await L.removeEntry(Y, { recursive: !0 });
          } catch {
          }
        }
        r().showToast("Browser data cleared. Reload to start fresh.");
      } catch (L) {
        r().showToast(L instanceof Error ? L.message : String(L), "error");
      }
  }
  cr(() => {
    let L = !1;
    return (async () => {
      for (const Y of Ys) {
        if (L) return;
        await G(Y.id, Y.file);
      }
    })(), pe(), (async () => {
      try {
        const Y = r().storage, ue = Number(await Y?.getSystemMetadata?.("virtualDiskGb", 0));
        ue > 0 ? b(m, ue, !0) : b(m, r().prefs.virtualDiskGb || l(m), !0), b(y, r().prefs.accentColor || "#2f7fb8", !0);
      } catch {
      }
    })(), () => {
      L = !0;
    };
  });
  function le() {
    r().setWallpaper(l(i)), r().showToast("Desktop background applied");
  }
  async function fe(L) {
    const Y = L.currentTarget, ue = Y.files?.[0];
    if (Y.value = "", !(!ue || !l(I))) {
      b(u, ""), b(f, !0);
      try {
        await r().updateAvatar(l(I).id, ue);
      } catch (be) {
        b(u, be instanceof Error ? be.message : String(be), !0);
      } finally {
        b(f, !1);
      }
    }
  }
  async function ke() {
    if (l(I)) {
      b(u, "");
      try {
        await r().removeAvatar(l(I).id);
      } catch (L) {
        b(u, L instanceof Error ? L.message : String(L), !0);
      }
    }
  }
  async function Ee(L) {
    const Y = L.currentTarget, ue = Y.files?.[0];
    if (Y.value = "", !!ue) {
      b(h, !0);
      try {
        const be = new Uint8Array(await ue.arrayBuffer());
        await r().promptInstallHmng(be, ue.name);
      } catch (be) {
        r().showToast(be instanceof Error ? be.message : String(be), "error");
      } finally {
        b(h, !1);
      }
    }
  }
  async function ae(L) {
    const Y = L.currentTarget, ue = Y.files?.[0];
    if (Y.value = "", !!ue)
      try {
        if (ue.size > 4194304) throw new Error("HTML apps up to 4 MB can be imported here. Use an HMNG package for larger apps.");
        const be = await ue.text();
        await r().installHtmlText(be, ue.name);
      } catch (be) {
        r().showToast(be instanceof Error ? be.message : String(be), "error");
      }
  }
  function Z(L, Y) {
    const ue = L.grantedPermissions || [], be = ue.includes(Y) ? ue.filter((Et) => Et !== Y) : [...ue, Y];
    r().setAppPermissions(L.id, be);
  }
  function ve(L) {
    return L.runtime === "hmng" ? "HMNG executable" : "HTML application";
  }
  function re(L) {
    r().prefs.taskbarTransparency = Math.max(0, Math.min(90, Number(L) || 0));
  }
  function de(L) {
    r().prefs.appCornerRadius = Math.max(0, Math.min(32, Math.round(Number(L) || 0)));
  }
  var Te = bx(), se = x(Te), Se = g(x(se), 2);
  Ve(Se, 17, () => T, oo, (L, Y) => {
    var ue = rx();
    let be;
    var Et = z(ue, !0);
    K(() => {
      X(ue, "data-settings-jump", l(Y)), be = qe(ue, 1, "", null, be, { active: l(_) === l(Y) }), C(Et, l(Y) === "account" ? "Account" : l(Y) === "appearance" ? "Appearance" : l(Y) === "background" ? "Desktop background" : l(Y) === "taskbar" ? "Home taskbar" : l(Y) === "desktop" ? "Desktop" : l(Y) === "browser" ? "Browser opening" : l(Y) === "applications" ? "Applications" : l(Y) === "files" ? "Files & disk" : l(Y) === "network" ? "Network" : "About");
    }), D("click", ue, () => A(l(Y))), R(L, ue);
  }), k(se);
  var Ae = g(se, 2), Ce = x(Ae), Ue = g(x(Ce), 2), Ye = x(Ue), dt = x(Ye), He = (L) => {
    var Y = nx();
    K(() => X(Y, "src", r().avatar)), R(L, Y);
  }, ht = (L) => {
    var Y = Er();
    K((ue) => C(Y, ue), [() => Zs(r().displayName)]), R(L, Y);
  };
  ce(dt, (L) => {
    r().avatar ? L(He) : L(ht, -1);
  }), k(Ye);
  var vt = g(Ye, 2), N = x(vt), ne = z(N, !0), Oe = g(N, 2), P = z(Oe, !0);
  k(vt);
  var V = g(vt, 2), J = z(V, !0);
  k(Ue);
  var he = g(Ue, 2), Pe = x(he);
  st(Pe, (L) => a = L, () => a);
  var Le = g(Pe, 2), pt = z(Le, !0), Xe = g(Le, 2), gt = (L) => {
    var Y = ix();
    K(() => Y.disabled = l(f)), D("click", Y, ke), R(L, Y);
  };
  ce(Xe, (L) => {
    l(I)?.avatar && L(gt);
  });
  var ur = g(Xe, 2), er = (L) => {
    var Y = sx();
    R(L, Y);
  };
  ce(ur, (L) => {
    l(I) || L(er);
  }), k(he);
  var Ht = g(he, 2), ct = (L) => {
    var Y = ax(), ue = z(Y, !0);
    K(() => C(ue, l(u))), R(L, Y);
  };
  ce(Ht, (L) => {
    l(u) && L(ct);
  });
  var wt = g(Ht, 2), Q = g(x(wt), 2);
  Ge(Q), k(wt);
  var xe = g(wt, 4), ze = g(x(xe), 2);
  Ve(ze, 21, () => L1, (L) => L.value, (L, Y) => {
    var ue = ox(), be = z(ue, !0), Et = {};
    K((yr) => {
      C(be, l(Y).label), Et !== (Et = yr) && (ue.value = (ue.__value = Et) ?? "");
    }, [() => String(l(Y).value)]), R(L, ue);
  }), k(ze);
  var ot;
  Os(ze), k(xe), k(Ce);
  var bt = g(Ce, 2), et = g(x(bt), 4);
  Ve(et, 21, () => op, (L) => L.id, (L, Y) => {
    var ue = lx(), be = x(ue), Et = g(be, 1, !0);
    k(ue), K(() => {
      qe(ue, 1, Yt(r().prefs.theme === l(Y).id ? "selected" : "")), X(ue, "data-theme-choice", l(Y).id), qe(be, 1, `swatch ${l(Y).id ?? ""}`), C(Et, l(Y).label);
    }), D("click", ue, () => r().setTheme(l(Y).id)), R(L, ue);
  }), k(et);
  var tr = g(et, 2), rn = g(x(tr), 2);
  Ge(rn), k(tr);
  var nn = g(tr, 2), rr = g(x(nn), 2), Jn = x(rr);
  Jn.value = Jn.__value = "90";
  var Xi = g(Jn);
  Xi.value = Xi.__value = "100";
  var Qi = g(Xi);
  Qi.value = Qi.__value = "110";
  var es = g(Qi);
  es.value = es.__value = "120", k(rr);
  var Yn;
  Os(rr), k(nn);
  var ts = g(nn, 2), Lr = g(x(ts), 2), rs = x(Lr);
  rs.value = rs.__value = "75";
  var xi = g(rs);
  xi.value = xi.__value = "80";
  var ns = g(xi);
  ns.value = ns.__value = "90";
  var Xn = g(ns);
  Xn.value = Xn.__value = "100";
  var Qn = g(Xn);
  Qn.value = Qn.__value = "110";
  var Ai = g(Qn);
  Ai.value = Ai.__value = "125";
  var wn = g(Ai);
  wn.value = wn.__value = "150", k(Lr);
  var ei;
  Os(Lr), k(ts);
  var is = g(ts, 2), ss = g(x(is), 2);
  Ge(ss), k(is);
  var as = g(is, 2), bn = g(x(as), 2);
  Ge(bn);
  var ga = g(bn, 2), wa = z(ga);
  k(as);
  var os = g(as, 2), ls = g(x(os), 2);
  Ge(ls), k(os), k(bt);
  var cs = g(bt, 2), Ei = g(x(cs), 4);
  Ve(Ei, 21, () => Ys, (L) => L.id, (L, Y) => {
    var ue = cx(), be = x(ue), Et = g(be, 2), yr = z(Et, !0);
    k(ue), K(() => {
      qe(ue, 1, Yt(l(i) === l(Y).id ? "selected" : "")), X(ue, "data-wall-choice", l(Y).id), X(be, "src", l(s)[l(Y).id] || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="), X(be, "data-wallpaper-preview", l(Y).id), C(yr, l(Y).label);
    }), D("click", ue, () => {
      b(n, l(Y).id, !0);
    }), R(L, ue);
  }), k(Ei);
  var Ti = g(Ei, 2), ba = x(Ti), Wo = z(ba, !0), _a = g(ba, 2);
  k(Ti), k(cs);
  var us = g(cs, 2), fs = g(x(us), 2), ds = x(fs), ya = g(ds, 2);
  k(fs);
  var hs = g(fs, 2), ti = g(x(hs), 2);
  Ge(ti), k(hs);
  var Ii = g(hs, 2), ps = g(x(Ii), 2);
  Ge(ps), k(Ii);
  var ms = g(Ii, 2), ri = g(x(ms), 2);
  Ge(ri);
  var Uo = g(ri, 2), vs = z(Uo);
  k(ms);
  var ni = g(ms, 2), sn = g(x(ni), 2), gs = x(sn);
  gs.value = gs.__value = "small";
  var ws = g(gs);
  ws.value = ws.__value = "normal";
  var ka = g(ws);
  ka.value = ka.__value = "large", k(sn);
  var Oi;
  Os(sn), k(ni);
  var bs = g(ni, 2), _s = g(x(bs), 2);
  Ge(_s), k(bs);
  var Sa = g(bs, 2), ys = g(x(Sa), 2);
  Ge(ys), k(Sa), k(us);
  var ks = g(us, 2), E = g(x(ks), 2), M = g(x(E), 2);
  Ge(M), k(E);
  var H = g(E, 2), ee = g(x(H), 2);
  Ge(ee), k(H);
  var me = g(H, 2), ge = z(me);
  k(ks);
  var we = g(ks, 2), Re = g(x(we), 2), Ie = g(x(Re), 2), Me = x(Ie);
  Me.value = Me.__value = "normal";
  var tt = g(Me);
  tt.value = tt.__value = "about:blank";
  var Pt = g(tt);
  Pt.value = Pt.__value = "blob", k(Ie);
  var rt;
  Os(Ie), k(Re);
  var At = g(Re, 2), ut = g(x(At), 2);
  Ge(ut), k(At), Yr(2), k(we);
  var nt = g(we, 2), Ft = g(x(nt), 4), _r = x(Ft);
  st(_r, (L) => o = L, () => o);
  var Gt = g(_r, 2);
  st(Gt, (L) => c = L, () => c);
  var an = g(Gt, 2), _n = g(an, 2);
  k(Ft);
  var Pi = g(Ft, 2), Zo = (L) => {
    var Y = ux(), ue = x(Y), be = z(ue), Et = g(ue, 2), yr = z(Et, !0), Fr = g(Et, 2);
    k(Y), K((kr) => {
      $n(be, `width:${l(F)}%`), C(yr, kr);
    }, [() => l(d)?.quota ? `${B(l(d).usage)} used of ${B(l(d).quota)}` : "Storage usage is not available."]), D("click", Fr, () => {
      pe();
    }), R(L, Y);
  };
  ce(Pi, (L) => {
    r().storage?.storageEstimate && L(Zo);
  });
  var xa = g(Pi, 2), Ss = (L) => {
    var Y = vx();
    Ve(Y, 21, () => l(j), (ue) => ue.id, (ue, be) => {
      var Et = mx(), yr = x(Et), Fr = x(yr), kr = (fr) => {
        var Sr = fx(), Es = x(Sr);
        yi(Es, {
          get app() {
            return l(be);
          },
          get hummingbird() {
            return r().prefs.hummingbirdIcons;
          }
        }), k(Sr), R(fr, Sr);
      }, Ea = /* @__PURE__ */ ye(() => rc(l(be)));
      ce(Fr, (fr) => {
        l(Ea) && fr(kr);
      });
      var si = g(Fr, 2), ln = x(si), Np = z(ln, !0), zp = g(ln, 2), Cp = z(zp);
      k(si), k(yr);
      var hu = g(yr, 2), Dp = z(hu, !0), pu = g(hu, 2), Lp = (fr) => {
        var Sr = hx();
        Ve(Sr, 20, () => l(be).permissions, (Es) => Es, (Es, Ts) => {
          var Ta = dx(), Ia = x(Ta);
          Ge(Ia);
          var $p = g(Ia, 2), Hp = z($p, !0);
          k(Ta), K((jp, Bp, Wp) => {
            X(Ta, "title", jp), dr(Ia, Bp), C(Hp, Wp);
          }, [
            () => Ql(Ts)?.description || "",
            () => (l(be).grantedPermissions || []).includes(Ts),
            () => Ql(Ts)?.title || Ts
          ]), D("change", Ia, () => Z(l(be), Ts)), R(Es, Ta);
        }), k(Sr), R(fr, Sr);
      }, Rp = (fr) => {
        var Sr = px();
        R(fr, Sr);
      };
      ce(pu, (fr) => {
        l(be).permissions.length ? fr(Lp) : fr(Rp, -1);
      });
      var mu = g(pu, 2), vu = x(mu), Fp = g(vu, 2);
      k(mu), k(Et), K((fr, Sr) => {
        C(Np, l(be).name), C(Cp, `v${l(be).version ?? ""} · ${fr ?? ""} · ${Sr ?? ""}${l(be).signed ? " · signed" : ""}`), C(Dp, l(be).description);
      }, [() => ve(l(be)), () => l(be).source === "custom" ? "HTML/custom app" : l(be).packageSize ? B(l(be).packageSize) : "installed"]), D("click", vu, () => r().openApp(l(be).id)), D("click", Fp, () => {
        r().uninstallApp(l(be).id);
      }), R(ue, Et);
    }), k(Y), R(L, Y);
  }, qo = (L) => {
    var Y = gx();
    R(L, Y);
  };
  ce(xa, (L) => {
    l(j).length ? L(Ss) : L(qo, -1);
  }), k(nt);
  var Mi = g(nt, 2), xs = g(x(Mi), 4), As = g(x(xs), 2);
  Ge(As), Yr(2), k(xs);
  var it = g(xs, 2), Qe = x(it), Rr = z(Qe, !0), ii = g(Qe, 2);
  k(it);
  var yn = g(it, 2), Go = (L) => {
    var Y = wx(), ue = z(Y, !0);
    K(() => C(ue, l(v))), R(L, Y);
  };
  ce(yn, (L) => {
    l(v) && L(Go);
  });
  var on = g(yn, 2), Aa = x(on), vp = z(Aa), gp = g(Aa, 2), wp = z(gp);
  k(on);
  var bp = g(on, 2), _p = z(bp);
  k(Mi);
  var Vo = g(Mi, 2), lu = g(x(Vo), 4), Ko = x(lu), yp = g(x(Ko)), kp = z(yp, !0);
  k(Ko);
  var Jo = g(Ko, 2), Sp = g(x(Jo)), xp = z(Sp, !0);
  k(Jo);
  var Yo = g(Jo, 2), Ap = g(x(Yo)), Ep = z(Ap, !0);
  k(Yo);
  var Xo = g(Yo, 2), Tp = g(x(Xo)), Ip = z(Tp, !0);
  k(Xo);
  var cu = g(Xo, 2), Op = g(x(cu)), Pp = z(Op, !0);
  k(cu), k(lu), k(Vo);
  var uu = g(Vo, 2), fu = g(x(uu), 4), du = x(fu), Mp = g(du, 2);
  k(fu), k(uu), k(Ae), st(Ae, (L) => S = L, () => S), k(Te), K((L, Y, ue, be) => {
    C(ne, r().displayName), C(P, l(I) ? "Signed in on this browser" : "Not signed in"), C(J, l(I) ? "Switch account" : "Sign in"), Le.disabled = !l(I) || l(f), C(pt, l(f) ? "Saving picture…" : l(I)?.avatar ? "Change picture" : "Choose profile picture"), dr(Q, r().prefs.lockOnOpen), ot !== (ot = L) && (ze.value = (ze.__value = ot) ?? "", Ni(ze, ot)), Cs(rn, l(y)), Yn !== (Yn = Y) && (rr.value = (rr.__value = Yn) ?? "", Ni(rr, Yn)), ei !== (ei = ue) && (Lr.value = (Lr.__value = ei) ?? "", Ni(Lr, ei)), dr(ss, r().prefs.hummingbirdIcons), Cs(bn, r().prefs.appCornerRadius), C(wa, `${r().prefs.appCornerRadius ?? ""}px`), dr(ls, r().prefs.animations), C(Wo, l(i) === r().prefs.wallpaper ? "Current background" : "Background selected — not applied yet"), _a.disabled = l(i) === r().prefs.wallpaper, qe(ds, 1, Yt(r().prefs.taskbarMode === "docked" ? "selected" : "")), qe(ya, 1, Yt(r().prefs.taskbarMode === "floating" ? "selected" : "")), dr(ti, r().prefs.taskbarLiquidGlass), dr(ps, r().prefs.taskbarAutoHide), Cs(ri, r().prefs.taskbarTransparency), C(vs, `${r().prefs.taskbarTransparency ?? ""}%`), Oi !== (Oi = r().prefs.taskbarIconSize) && (sn.value = (sn.__value = Oi) ?? "", Ni(sn, Oi)), dr(_s, r().prefs.taskbarShowSeconds), dr(ys, r().prefs.clock24Hour), dr(M, r().prefs.showDesktopIcons), dr(ee, r().prefs.reduceMotion), rt !== (rt = r().prefs.browserOpenMode) && (Ie.value = (Ie.__value = rt) ?? "", Ni(Ie, rt)), dr(ut, r().prefs.browserAutoOpenMode), an.disabled = l(h), _n.disabled = l(h), Cs(As, l(m)), Qe.disabled = l(w), C(Rr, l(w) ? "Applying…" : "Set disk size"), $n(vp, `width:${l(F)}%`), C(wp, `${be ?? ""} · ${r().storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"}${l(p) === null ? "" : l(p) ? " · persistent" : " · best effort"}`), C(kp, r().networkInfo.protocol), C(xp, r().networkInfo.host || "Local file"), C(Ep, r().networkInfo.origin), C(Ip, r().networkInfo.proxy), C(Pp, r().networkInfo.webSocket);
  }, [
    () => String(r().prefs.autoLockMinutes),
    () => String(r().prefs.fontScale),
    () => String(r().prefs.zoomLevel),
    () => l(d)?.quota ? `${B(l(d).usage)} used of ${B(l(d).quota)} available (${l(F)}%)` : "Storage usage is not available in this browser."
  ]), Wt("scroll", Ae, O), D("click", V, () => r().openSignInPrompt()), D("change", Pe, fe), D("click", Le, () => a?.click()), D("change", Q, (L) => r().setLockOnOpen(L.currentTarget.checked)), D("change", ze, (L) => r().setAutoLockMinutes(Number(L.currentTarget.value))), D("input", rn, (L) => {
    b(y, L.currentTarget.value, !0), r().setPref("accentColor", l(y));
  }), D("change", rr, (L) => r().setPref("fontScale", Number(L.currentTarget.value))), D("change", Lr, (L) => r().setZoomLevel(Number(L.currentTarget.value))), D("change", ss, (L) => r().setPref("hummingbirdIcons", L.currentTarget.checked)), D("input", bn, (L) => de(Number(L.currentTarget.value))), D("change", bn, () => r().savePrefs()), D("change", ls, (L) => r().setPref("animations", L.currentTarget.checked)), D("click", _a, le), D("click", ds, () => r().setPref("taskbarMode", "docked")), D("click", ya, () => r().setPref("taskbarMode", "floating")), D("change", ti, (L) => r().setPref("taskbarLiquidGlass", L.currentTarget.checked)), D("change", ps, (L) => r().setPref("taskbarAutoHide", L.currentTarget.checked)), D("input", ri, (L) => re(Number(L.currentTarget.value))), D("change", ri, () => r().savePrefs()), D("change", sn, (L) => r().setPref("taskbarIconSize", L.currentTarget.value)), D("change", _s, (L) => r().setPref("taskbarShowSeconds", L.currentTarget.checked)), D("change", ys, (L) => r().setPref("clock24Hour", L.currentTarget.checked)), D("change", M, (L) => r().setPref("showDesktopIcons", L.currentTarget.checked)), D("change", ee, (L) => r().setReduceMotion(L.currentTarget.checked)), D("click", ge, () => {
    r().resetPrefs(), b(y, r().prefs.accentColor, !0), r().showToast("Desktop settings reset");
  }), D("change", Ie, (L) => {
    r().prefs.browserOpenMode = L.currentTarget.value, r().savePrefs();
  }), D("change", ut, (L) => {
    r().prefs.browserAutoOpenMode = L.currentTarget.checked, r().savePrefs();
  }), D("change", _r, Ee), D("change", Gt, ae), D("click", an, () => o?.click()), D("click", _n, () => c?.click()), D("input", As, (L) => {
    b(m, Number(L.currentTarget.value) || 10, !0);
  }), D("click", Qe, oe), D("click", ii, () => {
    pe();
  }), D("click", _p, () => {
    $();
  }), D("click", du, () => r().logout()), D("click", Mp, () => r().returnToStartup()), R(e, Te), yt();
}
Rt([
  "click",
  "change",
  "input"
]);
var yx = /* @__PURE__ */ W('<div class="about-app"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/> <h2>HummingOS</h2> <p>Browser desktop · JavaScript mode</p> <dl><div><dt>Environment</dt><dd>JavaScript only</dd></div> <div><dt>Platform</dt><dd> </dd></div> <div><dt>Storage</dt><dd> </dd></div> <div><dt>Desktop</dt><dd>HummingOS shell (Svelte 5)</dd></div> <div><dt>Applications</dt><dd> </dd></div> <div><dt>Executables</dt><dd>HMNG packages · HTML apps</dd></div></dl> <p class="about-credit">Original code and materials by humming[bird]Tech. Used and modified under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p></div>');
function kx(e, t) {
  _t(t, !0);
  var r = yx(), n = g(x(r), 6), i = g(x(n), 2), s = g(x(i)), a = z(s);
  k(i);
  var o = g(i, 2), c = g(x(o)), u = z(c, !0);
  k(o);
  var f = g(o, 4), d = g(x(f)), h = z(d);
  k(f), Yr(2), k(n), Yr(2), k(r), K(() => {
    C(a, `HummingOS ${t.controller.version ?? ""}`), C(u, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), C(h, `${t.controller.apps.length ?? ""} registered`);
  }), R(e, r), yt();
}
var Yi = [
  0,
  97,
  115,
  109,
  1,
  0,
  0,
  0
], Sx = [...Yi], xx = [
  ...Yi,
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
], Ax = [
  ...Yi,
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
], Ex = [
  ...Yi,
  5,
  4,
  1,
  3,
  1,
  1
], Tx = [
  ...Yi,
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
], Ix = [
  0,
  97,
  115,
  109,
  13,
  0,
  1,
  0
], Ox = [
  ...Yi,
  5,
  3,
  1,
  4,
  1
];
function oi(e) {
  try {
    return typeof WebAssembly > "u" || typeof WebAssembly.validate != "function" ? !1 : WebAssembly.validate(new Uint8Array(e));
  } catch {
    return !1;
  }
}
var yl = null;
function fp(e = !1) {
  if (yl && !e) return yl;
  const t = typeof WebAssembly < "u", r = typeof SharedArrayBuffer < "u", n = typeof globalThis < "u" && globalThis.crossOriginIsolated === !0, i = {
    core: t && oi(Sx),
    gc: t && oi(Ax),
    simd: t && oi(xx),
    threads: t && r && n && oi(Ex),
    exceptions: t && oi(Tx),
    componentModel: t && oi(Ix),
    memory64: t && oi(Ox),
    crossOriginIsolated: n
  };
  return yl = i, i;
}
function Px(e, t) {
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
var kl = {
  wasm: "core",
  "wasm-gc": "gc",
  "wasm-simd": "simd",
  "wasm-threads": "threads",
  "wasm-exceptions": "exceptions",
  "wasm-component": "componentModel"
}, Mx = /* @__PURE__ */ new Set([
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
function Nx(e, t) {
  if (e.requiredRuntimes?.length) return e.requiredRuntimes;
  const r = /* @__PURE__ */ new Set();
  if (e.entry.html && r.add("html"), (e.entry.module || e.entry.worker) && r.add("esm"), e.entry.worker && r.add("worker"), e.entry.variant) for (const n of Object.values(e.entry.variant))
    n.html && r.add("html"), n.module && r.add("esm");
  for (const n of t?.modules || [])
    n.type.startsWith("wasm") && r.add("wasm"), (n.type === "wasm-gc" || n.type === "wasmgc") && r.add("wasm-gc"), n.type === "wasm-component" && r.add("wasm-component"), n.type === "webcomponent" && r.add("webcomponents");
  return Array.from(r);
}
function zx(e, t, r) {
  const n = [], i = [], s = !!(e.entry.variant && (e.entry.variant.default || e.entry.variant["no-wasm-gc"]));
  e.compatibility?.minRuntime && w0("1.0.0", e.compatibility.minRuntime) < 0 && (n.push("runtime"), i.push(`This application needs HummingOS runtime ${e.compatibility.minRuntime} or newer.`));
  for (const o of Nx(e, r)) {
    if (o in kl) {
      if (!t[kl[o]]) {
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
    Mx.has(o) || (n.push(o), i.push(`This application needs the "${o}" runtime, which this version of HummingOS does not support.`));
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
      u && (t[kl[c]] || n.includes(c) || (s ? i.push(`${f} is not available in this browser; the fallback build will be used.`) : (n.push(c), i.push(`This application needs ${f}, which this browser does not support.`))));
  }
  return {
    ok: n.length === 0,
    missing: n,
    messages: i
  };
}
var Cx = [
  "app/",
  "index/",
  "META-INF/"
], Dx = /* @__PURE__ */ new Set([
  "mimetype",
  "hmng.json",
  "integrity.json"
]);
function $f(e) {
  let t = String(e || "").replace(/\\/g, "/");
  for (; t.startsWith("./"); ) t = t.slice(2);
  return t = t.replace(/^\/+/, ""), !t || Dx.has(t) || Cx.some((r) => t.startsWith(r)) ? t : "app/" + t;
}
var dp = `:root{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="light"]{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="dark"]{color-scheme:dark;--hummingos-bg:#1b2128;--hummingos-surface:#202730;--hummingos-surface-2:#252c35;--hummingos-text:#e7edf3;--hummingos-muted:#a9b5c0;--hummingos-border:#3a4652;--hummingos-accent:#5b9fd4;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#00000066}
html{background-color:var(--hummingos-bg);color:var(--hummingos-text)}`;
function mi(e) {
  const t = (typeof e == "string" ? e : e && typeof e == "object" && "theme" in e ? String(e.theme ?? "") : "").trim().toLowerCase();
  return t === "night" || t === "graphite" || t === "forest" || t === "dark" ? "dark" : "light";
}
function ko(e) {
  return mi(e) === "dark" ? "#1b2128" : "#f4f7fb";
}
var Lx = `(function () {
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
function Rx(e, t) {
  const r = mi(t), n = `<style id="hummingos-theme">${dp}</style><script data-hummingos-theme-bootstrap>window.__HUMMINGOS_THEME__=${JSON.stringify(r)};${Lx}<\/script>`, i = String(e ?? ""), s = /<head\b[^>]*>/i.exec(i);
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
var Fx = 33554432;
function $x(e, t) {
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
async function Hx(e, t) {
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
function jx(e) {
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
    if (!s.has(m)) throw new te("HMNG_PERMISSION_DENIED", `Permission "${m}" is not granted to "${e.app.name}". Enable it in HummingOS application settings.`);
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
        if (!Number.isFinite(v) || !Number.isFinite(y) || v <= 0 || y <= 0) throw new te("HMNG_BAD_REQUEST", "Window size must be a positive number.");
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
        return { data: la(y) };
      }
      case "fs.writeFile": {
        f("storage");
        const v = String(w.path ?? ""), y = w.data === void 0 || w.data === null ? "" : String(w.data), S = w.encoding === "base64" ? go(y) : y;
        return await t.files.write(v, S), !0;
      }
      case "fs.list":
        return f("storage"), { entries: await t.files.list(w.prefix ? String(w.prefix) : void 0) };
      case "fs.remove":
        return f("storage"), await t.files.remove(String(w.path ?? "")), !0;
      case "downloads.save": {
        f("downloads");
        const v = w.data === void 0 || w.data === null ? "" : String(w.data), y = w.encoding === "base64" ? go(v) : new TextEncoder().encode(v), S = new Blob([y], { type: String(w.mime || "application/octet-stream") });
        return t.download(String(w.name || "download").replace(/[\\/:*?"<>|]/g, "_"), S), !0;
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
          throw new te("HMNG_BAD_REQUEST", "Network requests need an absolute http or https URL.");
        }
        if (v.protocol !== "http:" && v.protocol !== "https:") throw new te("HMNG_PERMISSION_DENIED", `The "${v.protocol}" URL scheme is not allowed for network requests.`);
        if (r.allowedHosts && r.allowedHosts.length && !$x(v.hostname, r.allowedHosts)) throw new te("HMNG_PERMISSION_DENIED", `"${v.hostname}" is not in the allowed host list of this application.`);
        const y = {};
        if (w.headers && typeof w.headers == "object") for (const [A, O] of Object.entries(w.headers)) y[A] = String(O);
        const S = {
          method: String(w.method || "GET").toUpperCase(),
          headers: y,
          body: w.body === null || w.body === void 0 ? null : String(w.body)
        }, _ = r.fetch ? await r.fetch(v.href, S) : await Hx(v.href, S), T = r.maxFetchBytes || Fx;
        if (_.bytes.byteLength > T) throw new te("HMNG_BAD_REQUEST", "The network response is too large for a sandboxed application.");
        return {
          ok: _.ok,
          status: _.status,
          statusText: _.statusText,
          url: _.url,
          headers: _.headers,
          body: la(_.bytes)
        };
      }
      case "dialog.message": {
        const v = String(w.title ?? "").slice(0, 120), y = String(w.text ?? "").slice(0, 2e3);
        return r.dialogMessage ? await r.dialogMessage(v, y) : t.notify(v || e.app.name, y), { ok: !0 };
      }
      default:
        throw new te("HMNG_BAD_REQUEST", `Unknown HummingOS SDK method: "${m}".`);
    }
  }, h = (m) => {
    if (a) return;
    const w = o();
    if (!w || m.source !== w) return;
    const v = m.data;
    if (!v || typeof v != "object" || v.__hummingos !== !0 || v.token !== i) return;
    const y = v.id, S = String(v.method || ""), _ = v.params && typeof v.params == "object" ? v.params : {};
    Promise.resolve().then(() => d(S, _)).then((T) => c({
      __hummingosReply: !0,
      token: i,
      id: y,
      ok: !0,
      result: T === void 0 ? null : T
    }), (T) => c({
      __hummingosReply: !0,
      token: i,
      id: y,
      ok: !1,
      error: {
        message: Wd(T),
        code: Tg(T) ? T.code : "HMNG_ERROR"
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
function Bx(e) {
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
  return Wx.replace("__HUMMINGOS_CONFIG__", r);
}
var Wx = `(function () {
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
})();`, Ux = /(\b(?:import|export)\s+(?:[^'";]*?\s+from\s+)?)(['"])([^'"\n]+)\2/g, Zx = /(\bimport\s*\(\s*)(['"])([^'"\n]+)\2/g, qx = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
function oc(e, t, r) {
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
  let i = e.replace(Ux, (s, a, o, c) => {
    const u = n(c);
    return u === c ? s : `${a}${o}${u}${o}`;
  });
  return i = i.replace(Zx, (s, a, o, c) => {
    const u = n(c);
    return u === c ? s : `${a}${o}${u}${o}`;
  }), i;
}
function Qs(e, t) {
  return `data:${Ho(e)};base64,${la(t[e])}`;
}
function ci(e, t, r) {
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
function lc(e, t, r) {
  return e.replace(qx, (n, i, s) => {
    const a = ci(s, t, r);
    return a ? `url("${Qs(a, r)}")` : n;
  });
}
function Gx(e, t, r) {
  return e.split(",").map((n) => {
    const i = n.trim();
    if (!i) return i;
    const s = i.split(/\s+/), a = ci(s[0], t, r);
    return a && (s[0] = Qs(a, r)), s.join(" ");
  }).join(", ");
}
function Vx(e, t) {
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
var Kx = `(function () {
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
function Jx(e, t, r) {
  const n = Ef(e.name), i = "hmng:/" + r;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${n}</title><style>html,body{margin:0;height:100%;font-family:system-ui,sans-serif}#hmng-root{height:100%}</style></head>
<body data-hmng-entry="${t}"><div id="hmng-root"></div>
<script type="module">import '${Ef(i)}';<\/script>
</body>
</html>`;
}
function Yx(e, t) {
  const r = e.head, n = r.querySelector("meta[charset]");
  let i = n || null;
  const s = n ? n.nextSibling : r.firstChild;
  for (const a of t)
    i ? r.insertBefore(a, i.nextSibling) : r.insertBefore(a, s), i = a;
}
function Xx(e, t, r, n) {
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
    const m = p.getAttribute("href") || "", w = ci(m, o, r);
    if (!w) {
      /^(https?:)?\/\//i.test(m) && p.remove();
      continue;
    }
    const v = s.createElement("style"), y = p.getAttribute("media");
    y && v.setAttribute("media", y), v.setAttribute("data-hmng-href", m), v.textContent = lc(Tr(r[w]), w, r), p.replaceWith(v);
  }
  for (const p of Array.from(s.querySelectorAll("style"))) p.textContent = lc(p.textContent || "", o, r);
  for (const p of Array.from(s.querySelectorAll("script"))) {
    const m = p.getAttribute("src");
    if (m) {
      const y = ci(m, o, r);
      if (!y) {
        /^(https?:)?\/\//i.test(m) && p.remove();
        continue;
      }
      const S = String(p.getAttribute("type") || "").toLowerCase(), _ = s.createElement("script");
      S === "module" && _.setAttribute("type", "module");
      const T = Tr(r[y]);
      _.textContent = S === "module" || /^(text|application)\/(javascript|ecmascript)/.test(S) || !S ? oc(T, y, r) : T, p.replaceWith(_);
      continue;
    }
    const w = String(p.getAttribute("type") || "").toLowerCase(), v = p.textContent || "";
    (w === "module" || /\bimport\s*[({'"]/.test(v)) && (p.textContent = oc(v, o, r));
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
    const v = ci(w.getAttribute(m) || "", o, r);
    v && w.setAttribute(m, Qs(v, r));
  }
  for (const p of Array.from(s.querySelectorAll("link[href]"))) {
    if (String(p.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const m = ci(p.getAttribute("href") || "", o, r);
    m && p.setAttribute("href", Qs(m, r));
  }
  for (const p of Array.from(s.querySelectorAll("img[srcset], source[srcset]"))) {
    const m = p.getAttribute("srcset") || "";
    p.setAttribute("srcset", Gx(m, o, r));
  }
  for (const p of Array.from(s.querySelectorAll("use, image"))) for (const m of ["href", "xlink:href"]) {
    const w = p.getAttribute(m);
    if (!w) continue;
    const v = w.indexOf("#"), y = v >= 0 ? w.slice(0, v) : w, S = v >= 0 ? w.slice(v) : "", _ = ci(y, o, r);
    _ && p.setAttribute(m, Qs(_, r) + S);
  }
  const c = s.createElement("meta");
  c.setAttribute("http-equiv", "Content-Security-Policy"), c.setAttribute("content", n.csp);
  const u = s.createElement("script");
  u.setAttribute("type", "application/json"), u.setAttribute("id", "hmng-vfs"), u.textContent = n.payloadJson;
  const f = s.createElement("style");
  f.setAttribute("data-hmng", "theme"), f.textContent = n.themeCss;
  const d = s.createElement("script");
  d.setAttribute("data-hmng", "bootstrap"), d.textContent = Kx;
  const h = s.createElement("script");
  return h.setAttribute("data-hmng", "sdk"), h.textContent = n.sdkSource, Yx(s, [
    c,
    u,
    f,
    d,
    h
  ]), `<!doctype html>
` + s.documentElement.outerHTML;
}
function Qx(e, t, r, n) {
  const i = {
    token: t,
    theme: n,
    files: {},
    imports: r
  };
  for (const s of Object.keys(e).filter((a) => a.startsWith("app/")).sort()) {
    const a = e[s], o = Ho(s), c = s.toLowerCase();
    c.endsWith(".css") ? i.files[s] = {
      encoding: "text",
      data: lc(Tr(a), s, e),
      mime: o
    } : /\.m?js$/i.test(c) ? i.files[s] = {
      encoding: "text",
      data: oc(Tr(a), s, e),
      mime: "text/javascript"
    } : h0(s) && o !== "application/wasm" ? i.files[s] = {
      encoding: "text",
      data: Tr(a),
      mime: o
    } : i.files[s] = {
      encoding: "base64",
      data: la(a),
      mime: o
    };
  }
  return i;
}
async function e2(e, t) {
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
  const { manifest: a, files: o, entry: c, features: u } = e, f = mi(Hf(t.host)), d = Qx(o, n, i, f), h = JSON.stringify(d).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  let p;
  c.kind === "html" ? p = Tr(o[c.path] || /* @__PURE__ */ new Uint8Array()) : p = Jx(a, c.kind, c.path);
  const m = Bx({
    token: n,
    app: {
      id: a.id,
      name: a.name,
      version: a.version
    },
    permissions: s,
    theme: f,
    wasmFeatures: { ...u }
  }), w = Xx(p, c.path, o, {
    manifest: a,
    csp: Vx(a, s),
    payloadJson: h,
    sdkSource: m,
    themeCss: dp
  }), v = document.createElement("iframe");
  v.className = "hmng-app-frame", v.title = t.title || a.name || a.id, v.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups allow-downloads"), v.setAttribute("allow", "fullscreen; autoplay; clipboard-read; clipboard-write"), v.dataset.hmngApp = a.id, v.style.cssText = `display:block;width:100%;height:100%;border:0;background:${ko(f)};color-scheme:${f}`, t.container.appendChild(v);
  const y = {
    ...t.host,
    app: {
      id: a.id,
      name: a.name,
      version: a.version
    },
    permissions: s,
    theme: () => mi(Hf(t.host)),
    onThemeChange: (O) => {
      if (typeof t.host.onThemeChange != "function") return () => {
      };
      const I = t.host.onThemeChange((j) => {
        const F = mi(j);
        try {
          v.style.background = ko(F), v.style.colorScheme = F;
        } catch {
        }
        O(F);
      });
      return typeof I == "function" ? I : () => {
      };
    }
  };
  let S;
  try {
    S = jx({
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
  let T = !1;
  const A = {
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
      const I = ou(a.permissions, O);
      y.permissions = I, S.setPermissions(I);
    },
    dispose() {
      if (!T) {
        T = !0, window.removeEventListener("message", _), S.dispose();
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
    throw A.dispose(), new te("HMNG_LAUNCH", `The application page could not be created: ${Wd(O)}`);
  }
  return A;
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
  const r = await pi(e.packageBytes), n = fp(), i = zx(r.manifest, n, r.moduleIndex);
  if (!i.ok) throw new te("HMNG_CAPABILITY", i.messages.join(" ") || "This application cannot run in this browser.");
  const s = Px(r.manifest.entry, n), a = await e2(r.manifest, e.sharedModules), o = {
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
async function t2(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || typeof e.html != "string") throw new te("HMNG_BAD_REQUEST", "launchHtmlApp needs HTML content.");
  if (!e.container) throw new te("HMNG_BAD_REQUEST", "launchHtmlApp needs a container element.");
  const r = $f(e.htmlBasePath || "app/index.html");
  if (!r.startsWith("app/")) throw new te("HMNG_UNSAFE_PATH", `HTML entry must be under app/: "${r}".`);
  const n = {};
  for (const [c, u] of Object.entries(e.files || {})) {
    const f = $f(c);
    f.startsWith("app/") && (n[f] = typeof u == "string" ? Sf(u) : new Uint8Array(u));
  }
  n[r] = Sf(e.html);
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
async function r2(e, t) {
  return import(
    /* @vite-ignore */
    new URL(`./assets/platform/${e}.js?v=${encodeURIComponent(t)}`, document.baseURI).href
  );
}
var n2 = /* @__PURE__ */ W('<div class="hmng-overlay" role="status">Loading App Studio…</div>'), i2 = /* @__PURE__ */ W('<div class="hmng-error" role="alert"><b>App Studio could not start</b> <p> </p> <button type="button">Close window</button></div>'), s2 = /* @__PURE__ */ W('<div class="studio-host-wrap"><div class="studio-host"></div> <!> <!></div>');
function a2(e, t) {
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
  function u(A) {
    return {
      id: A.id,
      name: A.name,
      description: A.description,
      category: A.category,
      icon: A.icon || A.iconFallback || "",
      version: A.version,
      source: A.source === "builtin" ? "builtin" : A.source,
      runtime: A.runtime,
      editable: A.runtime === "html"
    };
  }
  function f(A) {
    return /\.(png|jpe?g|webp|gif|ico|svg)$/i.test(A) ? "image" : /\.(wasm|woff2?|ttf|mp3|mp4|wav|ogg)$/i.test(A) ? "binary" : "text";
  }
  function d(A) {
    return new TextDecoder().decode(A);
  }
  function h(A, O) {
    const I = /* @__PURE__ */ new Map(), j = /* @__PURE__ */ new Map();
    return {
      app: {
        id: A,
        name: O,
        version: "preview"
      },
      permissions: [],
      storage: {
        get: (F) => I.has(F) ? I.get(F) : null,
        set: (F, B) => {
          I.set(F, B);
        },
        delete: (F) => {
          I.delete(F);
        },
        keys: () => Array.from(I.keys()),
        clear: () => {
          I.clear();
        }
      },
      files: {
        read: (F) => j.get(F) || null,
        write: (F, B) => {
          j.set(F, typeof B == "string" ? new TextEncoder().encode(B) : B);
        },
        list: (F) => Array.from(j.keys()).filter((B) => !F || B.startsWith(F)),
        remove: (F) => {
          j.delete(F);
        }
      },
      notify: (F, B) => t.controller.notify(F, B),
      download: (F, B) => t.controller.downloadBlob(F, B),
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
  function p(A) {
    let O = null, I = null, j = null, F = !1;
    const B = () => {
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
      A.replaceChildren();
    }, G = {
      showHtml(oe) {
        if (F) return;
        B();
        const $ = mi(t.controller.prefs.theme);
        O = document.createElement("iframe"), O.className = "aw-preview-frame", O.title = "App preview", O.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups"), O.style.cssText = `display:block;width:100%;height:100%;border:0;background:${ko($)};color-scheme:${$}`;
        const le = (fe) => {
          const ke = mi(fe);
          if (O) {
            O.style.background = ko(ke), O.style.colorScheme = ke;
            try {
              O.contentWindow?.postMessage({
                __hummingosTheme: !0,
                theme: ke
              }, "*");
            } catch {
            }
          }
        };
        O.srcdoc = Rx(oe, $), O.addEventListener("load", () => le(t.controller.prefs.theme)), j = t.controller.onThemeChange(le), A.append(O);
      },
      async showHmng(oe) {
        if (!F) {
          B();
          try {
            const $ = await pi(oe);
            if (F) return;
            const le = h($.manifest.id, $.manifest.name);
            le.permissions = $.manifest.permissions.slice(), I = await mp({
              packageBytes: oe,
              container: A,
              appId: $.manifest.id,
              title: $.manifest.name,
              permissions: $.manifest.permissions.slice(),
              host: le,
              sharedModules: t.controller.resolveSharedModule,
              dialogMessage: (fe, ke) => t.controller.notify(fe, ke),
              onError: (fe) => console.error("[HummingOS App Studio preview] " + fe)
            }), F && (I.dispose(), I = null);
          } catch ($) {
            throw $ instanceof Error ? $ : new Error(String($));
          }
        }
      },
      dispose() {
        F = !0, B(), o.delete(pe);
      }
    }, pe = () => G.dispose();
    return o.add(pe), G;
  }
  const m = {
    listApps: () => t.controller.apps.map(u),
    async readAppFiles(A) {
      const O = t.controller.appFor(A);
      if (!O) return null;
      const I = u(O);
      try {
        if (O.runtime === "html") {
          const F = [];
          for (const [B, G] of Object.entries(O.files || {})) typeof G == "string" && F.push({
            name: B,
            kind: f(B),
            content: G
          });
          return !F.length && typeof O.html == "string" && F.push({
            name: "index.html",
            kind: "text",
            content: O.html
          }), {
            info: I,
            files: F
          };
        }
        if (O.runtime === "hmng" && t.controller.storage?.appReadPackage) {
          const F = await t.controller.storage.appReadPackage(O.id);
          if (F) {
            const B = await pi(new Uint8Array(await F.arrayBuffer())), G = [];
            for (const [pe, oe] of Object.entries(B.files)) {
              const $ = pe.replace(/^app\//, ""), le = f($);
              G.push(le === "text" ? {
                name: $,
                kind: le,
                content: d(oe)
              } : {
                name: $,
                kind: le
              });
            }
            return {
              info: I,
              files: G
            };
          }
        }
        const j = c[O.id];
        if (j) {
          const F = await fetch(`./assets/apps/${j}/index.html?v=${encodeURIComponent(t.controller.version)}`, { cache: "no-cache" });
          if (!F.ok) return {
            info: I,
            files: []
          };
          const B = [{
            name: "index.html",
            kind: "text",
            content: await F.text()
          }], G = O.icon || O.iconFallback || "";
          if (G && !/^data:/i.test(G)) {
            const pe = G.split("/").slice(-2).join("/");
            B.push({
              name: pe,
              kind: "image",
              url: G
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
      } catch (j) {
        return console.warn("[HummingOS App Studio] Could not read app files", A, j), {
          info: I,
          files: []
        };
      }
    },
    async saveWebApp(A) {
      const O = await t.controller.installer.installHtml({
        id: A.id,
        name: A.name,
        description: A.description,
        category: A.category,
        icon: A.icon,
        files: A.files
      }, { source: "custom" });
      return await t.controller.refreshApps(), u(t.controller.appFor(O.id) || O);
    },
    async deleteApp(A) {
      const O = t.controller.appFor(A);
      if (!O || O.source === "builtin") throw new Error("Built-in applications cannot be removed.");
      const I = t.controller.windows.find((j) => j.appId === A && j.id !== t.win.id);
      I && t.controller.closeWindow(I.id), await t.controller.installer.uninstall(A), await t.controller.refreshApps();
    },
    openApp(A) {
      t.controller.openApp(A);
    },
    async installHmng(A, O) {
      return t.controller.promptInstallHmng(A, O);
    },
    exportFile(A, O, I) {
      t.controller.downloadBytes(A, O, I);
    },
    createPreview: p,
    showToast(A) {
      t.controller.showToast(A);
    }
  };
  cr(async () => {
    try {
      const A = await r2("studio", t.controller.version);
      if (a) return;
      if (typeof A.mountAppStudio != "function") throw new Error("The App Studio module did not load correctly.");
      s = A.mountAppStudio(r, m), b(n, !1);
    } catch (A) {
      if (a) return;
      b(n, !1), b(i, A instanceof Error ? A.message : String(A), !0), console.error("[HummingOS] App Studio could not load", A);
    }
  }), Ki(() => {
    a = !0;
    for (const A of Array.from(o)) try {
      A();
    } catch {
    }
    o.clear();
    try {
      s?.destroy();
    } catch {
    }
    s = null;
  });
  var w = s2(), v = x(w);
  st(v, (A) => r = A, () => r);
  var y = g(v, 2), S = (A) => {
    var O = n2();
    R(A, O);
  };
  ce(y, (A) => {
    l(n) && !l(i) && A(S);
  });
  var _ = g(y, 2), T = (A) => {
    var O = i2(), I = g(x(O), 2), j = z(I, !0), F = g(I, 2);
    k(O), K(() => C(j, l(i))), D("click", F, () => t.controller.closeWindow(t.win.id)), R(A, O);
  };
  ce(_, (A) => {
    l(i) && A(T);
  }), k(w), R(e, w), yt();
}
Rt(["click"]);
var o2 = /* @__PURE__ */ W('<div class="hmng-overlay" role="status"> </div>'), l2 = /* @__PURE__ */ W('<div class="hmng-error" role="alert"><b> </b> <p> </p> <button type="button">Close window</button></div>'), c2 = /* @__PURE__ */ W('<div class="hmng-app-wrap"><div class="hmng-host"></div> <!> <!></div>');
function u2(e, t) {
  _t(t, !0);
  let r, n = /* @__PURE__ */ U(""), i = /* @__PURE__ */ U(!0), s = null, a = !1;
  const o = /* @__PURE__ */ ye(() => t.app.grantedPermissions || []);
  qt(() => {
    const m = l(o);
    try {
      s?.setPermissions(m.slice());
    } catch {
    }
  }), cr(async () => {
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
        s = await mp({
          packageBytes: y,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          permissions: l(o).slice(),
          host: m,
          sharedModules: t.controller.resolveSharedModule,
          dialogMessage: (S, _) => t.controller.notify(S, _),
          onError: w
        });
      } else {
        const v = t.app.files && typeof t.app.files == "object" ? t.app.files : {}, y = String(t.app.entry || "app/index.html").replace(/^app\//, "") || "index.html", S = typeof v[y] == "string" ? v[y] : typeof t.app.html == "string" && t.app.html ? t.app.html : typeof v["index.html"] == "string" ? v["index.html"] : "";
        if (!S.trim()) throw new Error("This HTML application has no entry page.");
        const _ = {};
        for (const [T, A] of Object.entries(v))
          typeof A == "string" && (_["app/" + T.replace(/^\.?\//, "")] = A);
        if (_["app/" + y] = S, a) return;
        s = await t2({
          html: S,
          files: _,
          htmlBasePath: "app/" + y,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          window: t.app.window,
          host: m,
          dialogMessage: (T, A) => t.controller.notify(T, A),
          onError: w
        });
      }
      a ? (s?.dispose(), s = null) : b(i, !1);
    } catch (m) {
      if (a) return;
      b(i, !1), b(n, m instanceof Error ? m.message : String(m), !0), console.error("[HummingOS] " + t.app.name + " could not start", m);
    }
  }), Ki(() => {
    a = !0;
    try {
      s?.dispose();
    } catch {
    }
    s = null;
  });
  var c = c2(), u = x(c);
  st(u, (m) => r = m, () => r);
  var f = g(u, 2), d = (m) => {
    var w = o2(), v = z(w);
    K(() => C(v, `Starting ${t.app.name ?? ""}…`)), R(m, w);
  };
  ce(f, (m) => {
    l(i) && !l(n) && m(d);
  });
  var h = g(f, 2), p = (m) => {
    var w = l2(), v = x(w), y = z(v), S = g(v, 2), _ = z(S, !0), T = g(S, 2);
    k(w), K(() => {
      C(y, `${t.app.name ?? ""} could not start`), C(_, l(n));
    }), D("click", T, () => t.controller.closeWindow(t.win.id)), R(m, w);
  };
  ce(h, (m) => {
    l(n) && m(p);
  }), k(c), K(() => X(u, "data-hmng-host", t.app.id)), R(e, c), yt();
}
Rt(["click"]);
var f2 = /* @__PURE__ */ W('<div class="os-app-missing">This application is not available.</div>');
function d2(e, t) {
  _t(t, !0);
  let r = qn(t, "controller", 7), n = /* @__PURE__ */ U(0);
  qt(() => {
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
  qt(() => {
    const h = r().storage;
    h && typeof h.readFile == "function" && (a.storage = s(h));
  });
  var o = Jr(), c = Ct(o), u = (h) => {
    var p = Jr(), m = Ct(p), w = (I) => {
      eS(I, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, v = (I) => {
      NS(I, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, y = (I) => {
      $S(I, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, S = (I) => {
      BS(I, {});
    }, _ = (I) => {
      var j = Jr(), F = Ct(j);
      Jv(F, () => t.win.id, (B) => {
        tx(B, { get api() {
          return a;
        } });
      }), R(I, j);
    }, T = (I) => {
      _x(I, { get controller() {
        return r();
      } });
    }, A = (I) => {
      kx(I, { get controller() {
        return r();
      } });
    }, O = (I) => {
      a2(I, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    };
    ce(m, (I) => {
      t.app.component === "browser" ? I(w) : t.app.component === "files" ? I(v, 1) : t.app.component === "editor" ? I(y, 2) : t.app.component === "calculator" ? I(S, 3) : t.app.component === "console" ? I(_, 4) : t.app.component === "settings" ? I(T, 5) : t.app.component === "about" ? I(A, 6) : t.app.component === "studio" && I(O, 7);
    }), R(h, p);
  }, f = (h) => {
    u2(h, {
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
    var p = f2();
    R(h, p);
  };
  ce(c, (h) => {
    t.app?.runtime === "builtin" ? h(u) : t.app ? h(f, 1) : h(d, -1);
  }), R(e, o), yt();
}
var h2 = /* @__PURE__ */ W('<span class="os-window-app-icon"><!></span>'), p2 = /* @__PURE__ */ W('<section role="dialog"><header class="os-window-titlebar"><div class="os-window-caption"><!> <strong> </strong></div> <div class="os-window-controls"><button type="button" data-window-action="minimize" title="Minimize" aria-label="Minimize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5h8" stroke="currentColor" stroke-width="1.4"></path></svg></button> <button type="button" data-window-action="maximize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.4"></rect></svg></button> <button type="button" data-window-action="close" class="close" title="Close" aria-label="Close"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.4"></path></svg></button></div></header> <div class="os-window-body"><!></div></section>');
function m2(e, t) {
  _t(t, !0);
  const r = /* @__PURE__ */ ye(() => t.controller.appFor(t.win.appId));
  let n, i = /* @__PURE__ */ U(!1), s = null, a = {
    width: t.win.width,
    height: t.win.height
  };
  function o(I) {
    if (I.button !== 0 || t.win.maximized) return;
    const j = I.target;
    if (j.closest("button") || j.closest(".humming-browser-tab") || j.closest(".humming-browser-tabbar")) return;
    t.controller.focusWindow(t.win.id);
    const F = I.currentTarget, B = {
      x: I.clientX,
      y: I.clientY,
      left: t.win.left,
      top: t.win.top
    };
    b(i, !0);
    try {
      F.setPointerCapture(I.pointerId);
    } catch {
    }
    const G = (oe) => {
      if (oe.pointerId !== I.pointerId) return;
      const $ = t.controller.uiScale || 1;
      t.controller.moveWindow(t.win.id, B.left + (oe.clientX - B.x) / $, B.top + (oe.clientY - B.y) / $);
    }, pe = (oe) => {
      oe.pointerId === I.pointerId && (b(i, !1), F.removeEventListener("pointermove", G), F.removeEventListener("pointerup", pe), F.removeEventListener("pointercancel", pe));
    };
    F.addEventListener("pointermove", G), F.addEventListener("pointerup", pe), F.addEventListener("pointercancel", pe);
  }
  function c() {
    typeof ResizeObserver > "u" || !n || (s = new ResizeObserver(() => {
      if (!n || t.win.maximized) return;
      const I = n.getBoundingClientRect(), j = t.controller.uiScale || 1, F = Math.round(I.width / j), B = Math.round(I.height / j);
      Math.abs(F - t.win.width) < 2 && Math.abs(B - t.win.height) < 2 || F === a.width && B === a.height || (a = {
        width: F,
        height: B
      }, t.controller.resizeWindow(t.win.id, F, B));
    }), s.observe(n));
  }
  qt(() => {
    n && !s && c();
  }), Ki(() => {
    s?.disconnect(), s = null;
  });
  var u = p2();
  let f;
  var d = x(u), h = x(d), p = x(h), m = (I) => {
    var j = h2(), F = x(j);
    yi(F, {
      get app() {
        return l(r);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), k(j), K(() => X(j, "data-app-icon", t.win.appId)), R(I, j);
  };
  ce(p, (I) => {
    l(r) && I(m);
  });
  var w = g(p, 2), v = z(w, !0);
  k(h);
  var y = g(h, 2), S = x(y), _ = g(S, 2), T = g(_, 2);
  k(y), k(d);
  var A = g(d, 2), O = x(A);
  d2(O, {
    get controller() {
      return t.controller;
    },
    get win() {
      return t.win;
    },
    get app() {
      return l(r);
    }
  }), k(A), k(u), st(u, (I) => n = I, () => n), K((I) => {
    f = qe(u, 1, "os-window", null, f, {
      maximized: t.win.maximized,
      minimized: t.win.minimized,
      dragging: l(i)
    }), X(u, "data-app", t.win.appId), X(u, "data-window", t.win.id), X(u, "aria-label", t.win.title), $n(u, I), C(v, t.win.title), X(_, "title", t.win.maximized ? "Restore" : "Maximize"), X(_, "aria-label", t.win.maximized ? "Restore" : "Maximize"), X(A, "id", `body-${t.win.id}`);
  }, [() => `left:${t.win.left}px;top:${t.win.top}px;width:${t.win.width}px;height:${t.win.height}px;z-index:${t.win.z};min-width:${Math.min(t.win.width, Math.max(290, l(r)?.window.minWidth || 0))}px;min-height:${Math.min(t.win.height, Math.max(210, l(r)?.window.minHeight || 0))}px`]), D("pointerdown", u, () => t.controller.focusWindow(t.win.id)), D("pointerdown", d, o), D("dblclick", d, (I) => {
    I.target.closest("button,.humming-browser-tab,.humming-browser-tabbar") || t.controller.toggleMaximize(t.win.id);
  }), D("click", S, (I) => {
    I.stopPropagation(), t.controller.minimizeWindow(t.win.id);
  }), D("click", _, (I) => {
    I.stopPropagation(), t.controller.toggleMaximize(t.win.id);
  }), D("click", T, (I) => {
    I.stopPropagation(), t.controller.closeWindow(t.win.id);
  }), R(e, u), yt();
}
Rt([
  "pointerdown",
  "dblclick",
  "click"
]);
var v2 = /* @__PURE__ */ W('<img alt=""/>'), g2 = /* @__PURE__ */ W('<button type="button"><span> </span><b> </b></button>'), w2 = /* @__PURE__ */ W('<button class="os-launch-item" type="button"><span class="os-app-icon"><!></span> <b> </b> <small> </small></button>'), b2 = /* @__PURE__ */ W('<p class="os-no-results"> </p>'), _2 = /* @__PURE__ */ W('<button type="button" data-action="logout" class="os-logout-button" title="Lock the desktop">Lock</button>'), y2 = /* @__PURE__ */ W('<section class="os-launcher" id="os-launcher" role="dialog" aria-label="Applications"><div class="os-menu-header"><button class="os-launch-user" id="os-user-button" type="button"><span class="os-user-avatar" id="os-user-avatar"><!></span> <span id="os-user-name"> </span></button> <label class="os-launch-search"><input type="search" id="os-launch-search" placeholder="Search..." autocomplete="off" spellcheck="false"/></label> <button class="os-menu-close" type="button" aria-label="Close">×</button></div> <div class="os-menu-content"><aside class="os-launch-categories" id="os-launch-categories"></aside> <div class="os-launch-main"><div class="os-launch-section-heading" id="os-launch-section-heading"> </div> <div class="os-launch-grid" id="os-launch-grid"><!></div></div></div> <div class="os-launch-footer"><span>Applications</span> <div class="os-launch-footer-actions"><!> <button type="button" data-action="startup">Startup</button></div></div></section>');
function k2(e, t) {
  _t(t, !0);
  let r = qn(t, "controller", 7), n, i;
  const s = /* @__PURE__ */ ye(() => {
    const ae = r().launcherQuery.trim().toLowerCase();
    return r().apps.filter((Z) => ae ? `${Z.name} ${Z.description} ${Z.category}`.toLowerCase().includes(ae) : r().launcherCategory === "Favorites" ? Z.favorite : r().launcherCategory === "All Applications" || Z.category === r().launcherCategory);
  }), a = /* @__PURE__ */ ye(() => r().launcherQuery.trim() ? "Search Results" : r().launcherCategory);
  function o() {
    requestAnimationFrame(() => {
      if (!r().launcherOpen || !n) return;
      n.focus({ preventScroll: !0 });
      const ae = n.value.length;
      try {
        n.setSelectionRange(ae, ae);
      } catch {
      }
    });
  }
  function c(ae) {
    r().launcherCategory = ae, r().launcherQuery = "", o();
  }
  qt(() => {
    r().launcherOpen && o();
  });
  var u = y2(), f = x(u), d = x(f), h = x(d), p = x(h), m = (ae) => {
    var Z = v2();
    K(() => X(Z, "src", r().avatar)), R(ae, Z);
  }, w = (ae) => {
    var Z = Er();
    K((ve) => C(Z, ve), [() => (r().activeAccount?.name || "S").charAt(0).toUpperCase()]), R(ae, Z);
  };
  ce(p, (ae) => {
    r().avatar ? ae(m) : ae(w, -1);
  }), k(h);
  var v = g(h, 2), y = z(v, !0);
  k(d);
  var S = g(d, 2), _ = x(S);
  Ge(_), st(_, (ae) => n = ae, () => n), k(S);
  var T = g(S, 2);
  k(f);
  var A = g(f, 2), O = x(A);
  Ve(O, 21, () => D1, (ae) => ae.id, (ae, Z) => {
    var ve = g2();
    let re;
    var de = x(ve), Te = z(de, !0), se = g(de), Se = z(se, !0);
    k(ve), K((Ae) => {
      X(ve, "data-launch-category", l(Z).id), re = qe(ve, 1, "", null, re, { active: Ae }), C(Te, l(Z).icon), C(Se, l(Z).label);
    }, [() => !r().launcherQuery.trim() && r().launcherCategory === l(Z).id]), D("click", ve, () => c(l(Z).id)), R(ae, ve);
  }), k(O);
  var I = g(O, 2), j = x(I), F = z(j, !0), B = g(j, 2), G = x(B), pe = (ae) => {
    var Z = Jr(), ve = Ct(Z);
    Ve(ve, 17, () => l(s), (re) => re.id, (re, de) => {
      var Te = w2(), se = x(Te), Se = x(se);
      yi(Se, {
        get app() {
          return l(de);
        },
        get hummingbird() {
          return r().prefs.hummingbirdIcons;
        }
      }), k(se);
      var Ae = g(se, 2), Ce = z(Ae, !0), Ue = g(Ae, 2), Ye = z(Ue, !0);
      k(Te), K(() => {
        X(Te, "data-launch-app", l(de).id), X(se, "data-app-icon", l(de).id), C(Ce, l(de).name), C(Ye, l(de).description);
      }), D("click", Te, () => r().openApp(l(de).id)), R(re, Te);
    }), R(ae, Z);
  }, oe = (ae) => {
    var Z = b2(), ve = z(Z, !0);
    K((re) => C(ve, re), [() => r().launcherQuery.trim() ? "No applications match your search." : "No applications in this category yet."]), R(ae, Z);
  };
  ce(G, (ae) => {
    l(s).length ? ae(pe) : ae(oe, -1);
  }), k(B), k(I), k(A);
  var $ = g(A, 2), le = g(x($), 2), fe = x(le), ke = (ae) => {
    var Z = _2();
    D("click", Z, () => r().logout()), R(ae, Z);
  };
  ce(fe, (ae) => {
    r().activeAccount && ae(ke);
  });
  var Ee = g(fe, 2);
  k(le), k($), k(u), st(u, (ae) => i = ae, () => i), K(() => {
    X(d, "title", r().activeAccount ? "Signed in as " + r().activeAccount.name : "Sign in"), C(y, r().activeAccount?.name || "Sign in"), C(F, l(a));
  }), D("click", d, () => r().openSignInPrompt()), Xt(_, () => r().launcherQuery, (ae) => r().launcherQuery = ae), D("click", T, () => r().toggleLauncher(!1)), D("click", Ee, () => r().returnToStartup()), R(e, u), yt();
}
Rt(["click"]);
var jf = /* @__PURE__ */ W("<span> </span>"), S2 = /* @__PURE__ */ W('<span class="blank"></span>'), x2 = /* @__PURE__ */ W('<section class="os-quick-panel" id="os-quick" role="dialog" aria-label="Quick settings"><div class="os-panel-heading"><strong>Quick settings</strong> <small> </small></div> <div class="os-quick-clock"><span class="os-quick-time"> </span> <span class="os-quick-date"> </span></div> <div class="os-quick-grid"><button type="button"><span>◐</span><b>Appearance</b><small> </small></button> <button type="button"><span>▧</span><b>Settings</b><small>Desktop settings</small></button> <button type="button"><span>▣</span><b>Browser</b><small>Open a window</small></button> <button type="button"><span>&gt;_</span><b>Console</b><small>Run nano and commands</small></button></div> <div class="os-quick-section"><b>Calendar</b> <div class="os-quick-calendar"><div class="os-quick-calendar-head"><span> </span></div> <div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div> <div class="os-quick-section"><b>Network</b> <dl class="os-quick-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>State</dt><dd> </dd></div></dl></div> <div class="os-panel-foot"><span>JavaScript desktop</span><span> </span></div></section>');
function A2(e, t) {
  _t(t, !0);
  let r = /* @__PURE__ */ U(We(/* @__PURE__ */ new Date())), n = null;
  cr(() => (b(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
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
  ], s = /* @__PURE__ */ ye(() => l(r).toLocaleDateString(void 0, {
    month: "long",
    year: "numeric"
  })), a = /* @__PURE__ */ ye(() => {
    const P = l(r).getFullYear(), V = l(r).getMonth(), J = (new Date(P, V, 1).getDay() + 6) % 7, he = new Date(P, V + 1, 0).getDate(), Pe = [];
    for (let Le = 0; Le < J; Le++) Pe.push(null);
    for (let Le = 1; Le <= he; Le++) Pe.push(Le);
    for (; Pe.length % 7; ) Pe.push(null);
    return Pe;
  }), o = /* @__PURE__ */ ye(() => l(r).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long"
  })), c = /* @__PURE__ */ ye(() => l(r).getDate()), u = /* @__PURE__ */ ye(() => t.controller.clock.time || l(r).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit"
  })), f = /* @__PURE__ */ ye(() => t.controller.prefs.theme === "light" ? "Light theme" : t.controller.prefs.theme === "night" ? "Dark theme" : t.controller.prefs.theme === "graphite" ? "Graphite theme" : "Forest theme");
  var d = x2(), h = x(d), p = g(x(h), 2), m = z(p, !0);
  k(h);
  var w = g(h, 2), v = x(w), y = z(v, !0), S = g(v, 2), _ = z(S, !0);
  k(w);
  var T = g(w, 2), A = x(T), O = g(x(A), 2), I = z(O);
  k(A);
  var j = g(A, 2), F = g(j, 2), B = g(F, 2);
  k(T);
  var G = g(T, 2), pe = g(x(G), 2), oe = x(pe), $ = x(oe), le = z($, !0);
  k(oe);
  var fe = g(oe, 2);
  Ve(fe, 21, () => i, oo, (P, V) => {
    var J = jf(), he = z(J, !0);
    K(() => C(he, l(V))), R(P, J);
  }), k(fe);
  var ke = g(fe, 2);
  Ve(ke, 21, () => l(a), oo, (P, V) => {
    var J = Jr(), he = Ct(J), Pe = (pt) => {
      var Xe = S2();
      R(pt, Xe);
    }, Le = (pt) => {
      var Xe = jf(), gt = z(Xe, !0);
      K(() => {
        qe(Xe, 1, Yt(l(V) === l(c) ? "today" : "")), C(gt, l(V));
      }), R(pt, Xe);
    };
    ce(he, (pt) => {
      l(V) === null ? pt(Pe) : pt(Le, -1);
    }), R(P, J);
  }), k(ke), k(pe), k(G);
  var Ee = g(G, 2), ae = g(x(Ee), 2), Z = x(ae), ve = g(x(Z)), re = z(ve);
  k(Z);
  var de = g(Z, 2), Te = g(x(de)), se = z(Te, !0);
  k(de);
  var Se = g(de, 2), Ae = g(x(Se)), Ce = z(Ae, !0);
  k(Se);
  var Ue = g(Se, 2), Ye = g(x(Ue)), dt = z(Ye, !0);
  k(Ue);
  var He = g(Ue, 2), ht = g(x(He)), vt = z(ht, !0);
  k(He), k(ae), k(Ee);
  var N = g(Ee, 2), ne = g(x(N)), Oe = z(ne, !0);
  k(N), k(d), K(() => {
    C(m, t.controller.clock.date), C(y, l(u)), C(_, l(o)), C(I, `${l(f) ?? ""} · click to switch`), C(le, l(s)), C(re, `${t.controller.networkInfo.protocol ?? ""}${t.controller.networkInfo.secure ? " (secure)" : ""}`), C(se, t.controller.networkInfo.host || "Local file"), C(Ce, t.controller.networkInfo.proxy), C(dt, t.controller.networkInfo.webSocket), C(vt, t.controller.networkInfo.online ? "Online" : "Offline"), C(Oe, t.controller.networkInfo.origin);
  }), D("click", A, () => t.controller.toggleTheme()), D("click", j, () => t.controller.openApp("settings")), D("click", F, () => t.controller.openApp("browser")), D("click", B, () => t.controller.openApp("console")), R(e, d), yt();
}
Rt(["click"]);
var E2 = /* @__PURE__ */ W('<section class="os-context-menu" id="os-context" role="menu"><button type="button" role="menuitem">Arrange icons to top</button> <button type="button" role="menuitem">Arrange icons to left</button> <button type="button" role="menuitem">Arrange icons to right</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Change wallpaper</button> <button type="button" role="menuitem">Refresh desktop</button></section>');
function T2(e, t) {
  _t(t, !0);
  let r, n = /* @__PURE__ */ U(0), i = /* @__PURE__ */ U(0);
  function s(h) {
    const p = t.controller.desktopIconIds;
    t.controller.saveIconPositions(cp(p, h)), t.controller.closePanels();
  }
  cr(() => {
    const h = Bo(), p = r?.offsetWidth || 200, m = r?.offsetHeight || 190;
    b(n, Math.round(Math.max(6, Math.min(t.controller.contextMenu.x, h.width - p - 6))), !0), b(i, Math.round(Math.max(6, Math.min(t.controller.contextMenu.y, h.height - m - 6))), !0);
  });
  var a = E2(), o = x(a), c = g(o, 2), u = g(c, 2), f = g(u, 4), d = g(f, 2);
  k(a), st(a, (h) => r = h, () => r), K(() => $n(a, `left:${l(n)}px;top:${l(i)}px`)), D("click", o, () => s("top")), D("click", c, () => s("left")), D("click", u, () => s("right")), D("click", f, () => {
    t.controller.closePanels(), t.controller.openApp("settings");
  }), D("click", d, () => {
    t.controller.closePanels(), t.controller.refreshDesktopItems(), t.controller.showToast("Desktop refreshed");
  }), R(e, a), yt();
}
Rt(["click"]);
var I2 = /* @__PURE__ */ W('<button type="button"><span class="os-pinned-icon"><!></span></button>'), O2 = /* @__PURE__ */ W('<span class="os-task-icon"><!></span>'), P2 = /* @__PURE__ */ W('<button type="button"><!> <small> </small></button>'), M2 = /* @__PURE__ */ W('<nav class="os-taskbar" aria-label="Home taskbar"><button class="os-start-button" type="button" aria-label="Applications"><img src="./assets/humming.png" alt=""/></button> <span class="os-task-separator"></span> <div class="os-pinned-apps"></div> <span class="os-task-separator"></span> <div class="os-running-apps" id="os-running-apps"></div> <div class="os-tray"><button type="button" class="os-tray-clock" title="Quick settings and clock" aria-label="Quick settings and clock" data-quick-toggle=""><strong> </strong> <small><span class="os-tray-theme"> </span> </small></button></div></nav>');
function N2(e, t) {
  _t(t, !0);
  const r = /* @__PURE__ */ ye(() => op.find((w) => w.id === t.controller.prefs.theme)?.label || t.controller.prefs.theme);
  var n = M2(), i = x(n), s = g(i, 4);
  Ve(s, 21, () => t.controller.pinnedApps, (w) => w.id, (w, v) => {
    var y = I2(), S = x(y), _ = x(S);
    yi(_, {
      get app() {
        return l(v);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), k(S), k(y), K(() => {
      X(y, "data-open-app", l(v).id), X(y, "title", l(v).name), X(y, "aria-label", l(v).name), X(S, "data-app-icon", l(v).id);
    }), D("click", y, () => t.controller.openApp(l(v).id)), R(w, y);
  }), k(s);
  var a = g(s, 4);
  Ve(a, 21, () => t.controller.windows, (w) => w.id, (w, v) => {
    const y = /* @__PURE__ */ ye(() => t.controller.appFor(l(v).appId));
    var S = P2();
    let _;
    var T = x(S), A = (j) => {
      var F = O2(), B = x(F);
      yi(B, {
        get app() {
          return l(y);
        },
        get hummingbird() {
          return t.controller.prefs.hummingbirdIcons;
        }
      }), k(F), K(() => X(F, "data-app-icon", l(v).appId)), R(j, F);
    };
    ce(T, (j) => {
      l(y) && j(A);
    });
    var O = g(T, 2), I = z(O, !0);
    k(S), K(() => {
      _ = qe(S, 1, "os-running-item", null, _, {
        active: l(v).id === t.controller.focusedId,
        minimized: l(v).minimized
      }), X(S, "data-task-window", l(v).id), X(S, "title", l(v).title), C(I, l(v).title);
    }), D("click", S, () => t.controller.toggleTaskbarWindow(l(v).id)), R(w, S);
  }), k(a);
  var o = g(a, 2), c = x(o), u = x(c), f = z(u, !0), d = g(u, 2), h = x(d), p = z(h, !0), m = g(h);
  k(d), k(c), k(o), k(n), K((w) => {
    X(n, "data-mode", t.controller.prefs.taskbarMode), X(n, "data-liquid", w), C(f, t.controller.clock.time), C(p, l(r)), C(m, ` · ${t.controller.clock.date ?? ""}`);
  }, [() => String(t.controller.prefs.taskbarLiquidGlass)]), D("click", i, () => t.controller.toggleLauncher()), D("click", c, () => t.controller.toggleQuick()), R(e, n), yt();
}
Rt(["click"]);
var Bf = /* @__PURE__ */ W('<img alt=""/>'), z2 = /* @__PURE__ */ W('<button type="button"><span class="os-lock-account-avatar"><!></span> <b> </b></button>'), C2 = /* @__PURE__ */ W('<div class="os-lock-accounts" aria-label="Saved accounts"><!> <button type="button" class="os-lock-account os-lock-account-other" title="Sign in with another name"><span class="os-lock-account-avatar">＋</span> <b>Other user</b></button></div>'), D2 = /* @__PURE__ */ W("<small> </small>"), L2 = /* @__PURE__ */ W('<label class="os-lock-field"><span>Confirm password</span> <input id="os-lock-password-confirm" type="password" maxlength="80" autocomplete="new-password"/></label> <label class="os-lock-field"><span>Password hint <small>optional</small></span> <input id="os-lock-password-hint" type="text" maxlength="80" autocomplete="off" spellcheck="false" placeholder="Shown after 3 wrong passwords"/></label>', 1), R2 = /* @__PURE__ */ W('<p class="os-lock-error" id="os-lock-error" role="alert"> </p>'), F2 = /* @__PURE__ */ W('<p class="os-lock-hint" id="os-lock-hint"> </p>'), $2 = /* @__PURE__ */ W('<button type="button" class="os-lock-skip">Continue without signing in</button>'), H2 = /* @__PURE__ */ W('<section class="os-lock" id="os-lock" aria-label="Sign in"><div class="os-lock-brand"><img src="./assets/humminglogo.png" alt=""/><span>HummingOS</span></div> <div class="os-lock-clock"><strong> </strong><span> </span></div> <div class="os-lock-panel"><!> <div class="os-lock-avatar" id="os-lock-avatar" aria-hidden="true"><!></div> <h1 id="os-lock-title"> </h1> <p class="os-lock-subtitle" id="os-lock-subtitle"> </p> <form class="os-lock-form" id="os-lock-form" autocomplete="off"><label class="os-lock-field"><span>User name</span> <input id="os-lock-name" type="text" maxlength="40" placeholder="HummingOS user" autocomplete="off" spellcheck="false"/></label> <label class="os-lock-field"><span>Password</span> <input id="os-lock-password" type="password" maxlength="80"/> <!></label> <!> <!> <!> <div class="os-lock-actions"><!> <button type="submit" class="os-lock-submit"> </button></div></form></div></section>');
function j2(e, t) {
  _t(t, !0);
  let r = qn(t, "controller", 7), n = /* @__PURE__ */ U(We(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ U(""), s = /* @__PURE__ */ U(""), a = /* @__PURE__ */ U(""), o, c;
  const u = /* @__PURE__ */ ye(() => r().lock.reason), f = /* @__PURE__ */ ye(() => r().activeAccount), d = /* @__PURE__ */ ye(() => r().accounts.find((J) => J.name.toLowerCase() === l(n).trim().toLowerCase()) || null), h = /* @__PURE__ */ ye(() => l(d) || (l(n).trim() ? null : l(f))), p = /* @__PURE__ */ ye(() => !l(d) || !l(d).passwordHash), m = /* @__PURE__ */ ye(() => l(u) === "startup" && l(f) || l(u) === "lock" && l(f) ? "Welcome back, " + l(f).name : "Sign in to HummingOS"), w = /* @__PURE__ */ ye(() => l(u) === "startup" ? "Sign in, or continue without an account." : l(u) === "lock" ? "The desktop is locked. Sign in to continue." : "Sign in with your local profile."), v = /* @__PURE__ */ ye(() => l(u) === "startup" && !r().activeAccount);
  function y(J) {
    b(n, J.name, !0), b(i, ""), b(s, ""), b(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, Kt().then(() => c?.focus({ preventScroll: !0 }));
  }
  async function S(J) {
    if (J.preventDefault(), r().lock.busy) return;
    const he = l(n).replace(/\s+/g, " ").trim();
    if (!he) {
      r().lock.error = "Enter a user name to sign in.", o?.focus({ preventScroll: !0 });
      return;
    }
    await r().signIn(he, l(i), l(s), l(a)), r().lock.error ? requestAnimationFrame(() => c?.focus({ preventScroll: !0 })) : (b(i, ""), b(s, ""));
  }
  function _() {
    b(n, ""), b(i, ""), b(s, ""), b(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, Kt().then(() => o?.focus({ preventScroll: !0 }));
  }
  qt(() => {
    !r().lock.visible || r().lock.ask || requestAnimationFrame(() => {
      if (r().lock.visible) {
        if (l(d) && !l(p)) {
          c?.focus({ preventScroll: !0 });
          return;
        }
        o && (o.focus({ preventScroll: !0 }), o.value && o.select());
      }
    });
  }), cr(() => {
    r().accounts.length === 0 && Kt().then(() => o?.focus({ preventScroll: !0 }));
  });
  var T = H2(), A = g(x(T), 2), O = x(A), I = z(O, !0), j = g(O), F = z(j, !0);
  k(A);
  var B = g(A, 2), G = x(B), pe = (J) => {
    var he = C2(), Pe = x(he);
    Ve(Pe, 17, () => r().accounts, (pt) => pt.id, (pt, Xe) => {
      var gt = z2();
      let ur;
      var er = x(gt), Ht = x(er), ct = (ze) => {
        var ot = Bf();
        K(() => X(ot, "src", l(Xe).avatar)), R(ze, ot);
      }, wt = (ze) => {
        var ot = Er();
        K((bt) => C(ot, bt), [() => Zs(l(Xe).name)]), R(ze, ot);
      };
      ce(Ht, (ze) => {
        l(Xe).avatar ? ze(ct) : ze(wt, -1);
      }), k(er);
      var Q = g(er, 2), xe = z(Q, !0);
      k(gt), K(() => {
        ur = qe(gt, 1, "os-lock-account", null, ur, { selected: l(d)?.id === l(Xe).id }), X(gt, "title", "Sign in as " + l(Xe).name), C(xe, l(Xe).name);
      }), D("click", gt, () => y(l(Xe))), R(pt, gt);
    });
    var Le = g(Pe, 2);
    k(he), D("click", Le, _), R(J, he);
  };
  ce(G, (J) => {
    r().accounts.length && J(pe);
  });
  var oe = g(G, 2), $ = x(oe), le = (J) => {
    var he = Bf();
    K(() => X(he, "src", l(h).avatar)), R(J, he);
  }, fe = (J) => {
    var he = Er();
    K((Pe) => C(he, Pe), [() => Zs(l(h).name)]), R(J, he);
  }, ke = (J) => {
    var he = Er();
    K((Pe) => C(he, Pe), [() => Zs(l(n))]), R(J, he);
  };
  ce($, (J) => {
    l(h)?.avatar ? J(le) : l(h) ? J(fe, 1) : J(ke, -1);
  }), k(oe);
  var Ee = g(oe, 2), ae = z(Ee, !0), Z = g(Ee, 2), ve = z(Z, !0), re = g(Z, 2), de = x(re), Te = g(x(de), 2);
  Ge(Te), st(Te, (J) => o = J, () => o), k(de);
  var se = g(de, 2), Se = g(x(se), 2);
  Ge(Se), st(Se, (J) => c = J, () => c);
  var Ae = g(Se, 2), Ce = (J) => {
    var he = D2(), Pe = z(he, !0);
    K(() => C(Pe, l(d) ? "Create a password for this account to sign in." : "New accounts need a password.")), R(J, he);
  };
  ce(Ae, (J) => {
    l(p) && J(Ce);
  }), k(se);
  var Ue = g(se, 2), Ye = (J) => {
    var he = L2(), Pe = Ct(he), Le = g(x(Pe), 2);
    Ge(Le), k(Pe);
    var pt = g(Pe, 2), Xe = g(x(pt), 2);
    Ge(Xe), k(pt), K(() => {
      Le.disabled = r().lock.busy, Xe.disabled = r().lock.busy;
    }), Xt(Le, () => l(s), (gt) => b(s, gt)), Xt(Xe, () => l(a), (gt) => b(a, gt)), R(J, he);
  };
  ce(Ue, (J) => {
    l(p) && J(Ye);
  });
  var dt = g(Ue, 2), He = (J) => {
    var he = R2(), Pe = z(he, !0);
    K(() => C(Pe, r().lock.error)), R(J, he);
  };
  ce(dt, (J) => {
    r().lock.error && J(He);
  });
  var ht = g(dt, 2), vt = (J) => {
    var he = F2(), Pe = z(he);
    K(() => C(Pe, `Hint: ${r().lock.hint ?? ""}`)), R(J, he);
  };
  ce(ht, (J) => {
    r().lock.hint && J(vt);
  });
  var N = g(ht, 2), ne = x(N), Oe = (J) => {
    var he = $2();
    D("click", he, () => r().continueWithoutSignIn()), R(J, he);
  };
  ce(ne, (J) => {
    l(v) && J(Oe);
  });
  var P = g(ne, 2), V = z(P, !0);
  k(N), k(re), k(B), k(T), K(() => {
    C(I, r().clock.time), C(F, r().clock.date), C(ae, l(m)), C(ve, l(w)), Te.disabled = r().lock.busy, X(Se, "autocomplete", l(p) ? "new-password" : "off"), Se.disabled = r().lock.busy, P.disabled = r().lock.busy, C(V, r().lock.busy ? "Signing in…" : "Sign in");
  }), Wt("submit", re, S), Xt(Te, () => l(n), (J) => b(n, J)), Xt(Se, () => l(i), (J) => b(i, J)), R(e, T), yt();
}
Rt(["click"]);
var B2 = /* @__PURE__ */ W("<span> </span>"), W2 = /* @__PURE__ */ W('<div role="status"><div class="os-notification-copy"><b> </b> <!></div> <button type="button" aria-label="Dismiss notification">×</button></div>'), U2 = /* @__PURE__ */ W('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-desktop-file-dialog" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <pre class="os-desktop-file-content"> </pre> <div class="os-dialog-actions"><button type="button" class="os-dialog-primary">Close</button></div></section></div>'), Z2 = /* @__PURE__ */ W('<label class="os-permission-row"><input type="checkbox"/> <span><b> </b> <small> </small></span></label>'), q2 = /* @__PURE__ */ W('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog" role="dialog" aria-modal="true" aria-label="Application permissions"><h2> </h2> <p class="os-dialog-sub"> </p> <dl class="os-dialog-meta"><div><dt>Version</dt><dd> </dd></div> <div><dt>Package size</dt><dd> </dd></div> <div><dt>Publisher</dt><dd> </dd></div> <div><dt>Signature</dt><dd> </dd></div></dl> <div class="os-permission-list"><strong>Permissions</strong> <!></div> <p class="os-dialog-note">Permissions you do not allow stay blocked. You can change them later in Settings → Applications. Applications run in a sandboxed frame and cannot read the desktop directly.</p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button" class="os-dialog-primary"> </button></div></section></div>'), G2 = /* @__PURE__ */ W('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-dialog-small" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button"> </button></div></section></div>'), V2 = /* @__PURE__ */ W('<div class="os-notifications" aria-live="polite"></div> <!> <!> <!>', 1);
function K2(e, t) {
  _t(t, !0);
  function r(d) {
    return !Number.isFinite(d) || d <= 0 ? "0 KB" : d < 1048576 ? Math.max(1, Math.round(d / 1024)) + " KB" : (d / 1048576).toFixed(2) + " MB";
  }
  var n = V2(), i = Ct(n);
  Ve(i, 21, () => t.controller.notifications, (d) => d.id, (d, h) => {
    var p = W2();
    let m;
    var w = x(p), v = x(w), y = z(v, !0), S = g(v, 2), _ = (A) => {
      var O = B2(), I = z(O, !0);
      K(() => C(I, l(h).body)), R(A, O);
    };
    ce(S, (A) => {
      l(h).body && A(_);
    }), k(w);
    var T = g(w, 2);
    k(p), K(() => {
      m = qe(p, 1, "os-notification", null, m, {
        success: l(h).tone === "success",
        error: l(h).tone === "error"
      }), C(y, l(h).title);
    }), D("click", T, () => t.controller.dismissNotification(l(h).id)), R(d, p);
  }), k(i);
  var s = g(i, 2), a = (d) => {
    const h = /* @__PURE__ */ ye(() => t.controller.desktopFileView);
    var p = U2(), m = x(p), w = x(m), v = z(w, !0), y = g(w, 2), S = z(y, !0), _ = g(y, 2), T = z(_, !0), A = g(_, 2), O = z(A);
    k(m), k(p), K((I) => {
      X(m, "aria-label", l(h).name), C(v, l(h).name), C(S, I), C(T, l(h).content || "This file is empty.");
    }, [() => l(h).source === "terminal" ? "~" + l(h).path.slice(17) : "/" + l(h).path]), D("click", p, (I) => {
      I.target === I.currentTarget && t.controller.closeDesktopFile();
    }), D("click", O, () => t.controller.closeDesktopFile()), R(d, p);
  };
  ce(s, (d) => {
    t.controller.desktopFileView && d(a);
  });
  var o = g(s, 2), c = (d) => {
    const h = /* @__PURE__ */ ye(() => t.controller.installPrompt);
    var p = q2(), m = x(p), w = x(m), v = z(w), y = g(w, 2), S = z(y, !0), _ = g(y, 2), T = x(_), A = g(x(T)), O = z(A);
    k(T);
    var I = g(T, 2), j = g(x(I)), F = z(j, !0);
    k(I);
    var B = g(I, 2), G = g(x(B)), pe = z(G, !0);
    k(B);
    var oe = g(B, 2), $ = g(x(oe)), le = z($, !0);
    k(oe), k(_);
    var fe = g(_, 2), ke = g(x(fe), 2);
    Ve(ke, 16, () => l(h).requested, (re) => re, (re, de) => {
      const Te = /* @__PURE__ */ ye(() => Ql(de)), se = /* @__PURE__ */ ye(() => l(h).updating && (l(h).inspection.existing?.grantedPermissions || []).includes(de));
      var Se = Z2(), Ae = x(Se);
      Ge(Ae);
      var Ce = g(Ae, 2), Ue = x(Ce), Ye = z(Ue, !0), dt = g(Ue, 2), He = z(dt);
      k(Ce), k(Se), K((ht) => {
        dr(Ae, ht), Ae.disabled = l(se), C(Ye, l(Te)?.title || de), C(He, `${(l(Te)?.description || "Access to this part of HummingOS.") ?? ""}${l(se) ? " Already granted." : ""}`);
      }, [() => l(h).selected.includes(de) || l(se)]), D("change", Ae, () => t.controller.toggleInstallPermission(de)), R(re, Se);
    }), k(fe);
    var Ee = g(fe, 4), ae = x(Ee), Z = g(ae, 2), ve = z(Z, !0);
    k(Ee), k(m), k(p), K((re) => {
      C(v, `${l(h).updating ? "Update " : "Install "}${l(h).manifest.name ?? ""}?`), C(S, l(h).manifest.description || "This application asks for permission before it can use part of HummingOS."), C(O, `${l(h).updating && l(h).inspection.existing ? l(h).inspection.existing.version + " → " : ""}${l(h).manifest.version ?? ""}`), C(F, re), C(pe, l(h).manifest.author || l(h).inspection.publisher || "Not stated"), C(le, l(h).inspection.signed && l(h).inspection.signatureValid ? "Signed and verified" : "Not signed"), C(ve, l(h).updating ? "Update" : "Install");
    }, [() => r(l(h).bytes.byteLength)]), D("click", ae, () => t.controller.cancelInstallPrompt()), D("click", Z, () => t.controller.confirmInstallPrompt()), R(d, p);
  };
  ce(o, (d) => {
    t.controller.installPrompt && d(c);
  });
  var u = g(o, 2), f = (d) => {
    const h = /* @__PURE__ */ ye(() => t.controller.confirmPrompt);
    var p = G2(), m = x(p), w = x(m), v = z(w, !0), y = g(w, 2), S = z(y, !0), _ = g(y, 2), T = x(_), A = g(T, 2);
    let O;
    var I = z(A, !0);
    k(_), k(m), k(p), K(() => {
      X(m, "aria-label", l(h).title), C(v, l(h).title), C(S, l(h).message), O = qe(A, 1, "os-dialog-primary", null, O, { danger: l(h).danger }), C(I, l(h).confirmLabel);
    }), D("click", T, () => t.controller.resolveConfirm(!1)), D("click", A, () => t.controller.resolveConfirm(!0)), R(d, p);
  };
  ce(u, (d) => {
    t.controller.confirmPrompt && d(f);
  }), R(e, n), yt();
}
Rt(["click", "change"]);
var J2 = /* @__PURE__ */ W('<img alt=""/>'), Y2 = /* @__PURE__ */ W('<button type="button"><span><!></span> <b> </b></button>'), X2 = /* @__PURE__ */ W('<div class="os-signin-accounts"></div>'), Q2 = /* @__PURE__ */ W('<label><span>Confirm password</span> <input type="password" maxlength="80" autocomplete="new-password"/></label> <label><span>Password hint (optional)</span> <input type="text" maxlength="80" autocomplete="off" spellcheck="false" placeholder="Shown after 3 wrong passwords"/></label>', 1), eA = /* @__PURE__ */ W('<p class="os-lock-error" role="alert"> </p>'), tA = /* @__PURE__ */ W('<p class="os-lock-hint"> </p>'), rA = /* @__PURE__ */ W('<div class="os-signin-scrim" role="presentation"><section class="os-dialog os-signin-dialog" role="dialog" aria-modal="true" aria-label="Sign in"><h2> </h2> <p class="os-dialog-sub"> </p> <!> <form class="os-signin-form" autocomplete="off"><label><span>User name</span> <input type="text" maxlength="40" placeholder="Your name" autocomplete="off" spellcheck="false"/></label> <label><span>Password</span> <input type="password" maxlength="80"/></label> <!> <!> <!> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel"> </button> <button type="submit" class="os-dialog-primary"> </button></div></form></section></div>');
function nA(e, t) {
  _t(t, !0);
  let r = qn(t, "controller", 7), n = /* @__PURE__ */ U(We(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ U(""), s = /* @__PURE__ */ U(""), a = /* @__PURE__ */ U(""), o = /* @__PURE__ */ U(!1), c, u;
  const f = /* @__PURE__ */ ye(() => r().accounts.find((re) => re.name.toLowerCase() === l(n).trim().toLowerCase()) || null), d = /* @__PURE__ */ ye(() => !l(f) || !l(f).passwordHash);
  async function h(re) {
    if (re.preventDefault(), l(o)) return;
    const de = l(n).replace(/\s+/g, " ").trim();
    if (!de) {
      r().lock.error = "Enter a user name to sign in.", c?.focus({ preventScroll: !0 });
      return;
    }
    b(o, !0);
    try {
      await r().signIn(de, l(i), l(s), l(a)), r().lock.error ? u?.focus({ preventScroll: !0 }) : (b(i, ""), b(s, ""));
    } finally {
      b(o, !1);
    }
  }
  function p(re) {
    l(o) || (b(n, re.name, !0), b(i, ""), b(s, ""), b(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, requestAnimationFrame(() => u?.focus({ preventScroll: !0 })));
  }
  qt(() => {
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
  var m = rA(), w = x(m), v = x(w), y = z(v, !0), S = g(v, 2), _ = z(S, !0), T = g(S, 2), A = (re) => {
    var de = X2();
    Ve(de, 21, () => r().accounts, (Te) => Te.id, (Te, se) => {
      var Se = Y2();
      let Ae;
      var Ce = x(Se), Ue = x(Ce), Ye = (vt) => {
        var N = J2();
        K(() => X(N, "src", l(se).avatar)), R(vt, N);
      }, dt = (vt) => {
        var N = Er();
        K((ne) => C(N, ne), [() => Zs(l(se).name)]), R(vt, N);
      };
      ce(Ue, (vt) => {
        l(se).avatar ? vt(Ye) : vt(dt, -1);
      }), k(Ce);
      var He = g(Ce, 2), ht = z(He, !0);
      k(Se), K(() => {
        X(Se, "title", "Sign in as " + l(se).name), Ae = qe(Se, 1, "", null, Ae, { selected: l(f)?.id === l(se).id }), C(ht, l(se).name);
      }), D("click", Se, () => p(l(se))), R(Te, Se);
    }), k(de), R(re, de);
  };
  ce(T, (re) => {
    r().accounts.length && re(A);
  });
  var O = g(T, 2), I = x(O), j = g(x(I), 2);
  Ge(j), st(j, (re) => c = re, () => c), k(I);
  var F = g(I, 2), B = g(x(F), 2);
  Ge(B), st(B, (re) => u = re, () => u), k(F);
  var G = g(F, 2), pe = (re) => {
    var de = Q2(), Te = Ct(de), se = g(x(Te), 2);
    Ge(se), k(Te);
    var Se = g(Te, 2), Ae = g(x(Se), 2);
    Ge(Ae), k(Se), K(() => {
      se.disabled = l(o), Ae.disabled = l(o);
    }), Xt(se, () => l(s), (Ce) => b(s, Ce)), Xt(Ae, () => l(a), (Ce) => b(a, Ce)), R(re, de);
  };
  ce(G, (re) => {
    l(d) && re(pe);
  });
  var oe = g(G, 2), $ = (re) => {
    var de = eA(), Te = z(de, !0);
    K(() => C(Te, r().lock.error)), R(re, de);
  };
  ce(oe, (re) => {
    r().lock.error && re($);
  });
  var le = g(oe, 2), fe = (re) => {
    var de = tA(), Te = z(de);
    K(() => C(Te, `Hint: ${r().lock.hint ?? ""}`)), R(re, de);
  };
  ce(le, (re) => {
    r().lock.hint && re(fe);
  });
  var ke = g(le, 2), Ee = x(ke), ae = z(Ee, !0), Z = g(Ee, 2), ve = z(Z, !0);
  k(ke), k(O), k(w), k(m), K(() => {
    C(y, r().activeAccount ? r().activeAccount.name : "Sign in to HummingOS"), C(_, r().activeAccount ? "Choose another profile below or sign in with a new name." : "Signing in is optional. A local profile keeps your own name, picture and settings."), j.disabled = l(o), X(B, "autocomplete", l(d) ? "new-password" : "off"), B.disabled = l(o), C(ae, r().activeAccount ? "Close" : "Continue without signing in"), Z.disabled = l(o), C(ve, l(o) ? "Signing in…" : "Sign in");
  }), D("click", m, (re) => {
    re.target === re.currentTarget && r().continueWithoutSignIn();
  }), Wt("submit", O, h), Xt(j, () => l(n), (re) => b(n, re)), Xt(B, () => l(i), (re) => b(i, re)), D("click", Ee, () => r().continueWithoutSignIn()), R(e, m), yt();
}
Rt(["click"]);
var iA = /* @__PURE__ */ W('<section><div class="os-wallpaper"></div> <!> <div class="os-workspace" id="os-workspace"><!> <div class="os-window-layer" id="os-window-layer"></div> <!> <!> <!></div> <!> <!> <!> <!> <div id="os-toast" role="status"> </div></section>');
function sA(e, t) {
  _t(t, !0);
  let r = qn(t, "controller", 7);
  bg(r());
  let n, i, s = /* @__PURE__ */ U(!1), a = !1, o = null;
  const c = /* @__PURE__ */ ye(() => su(r().prefs.wallpaper).id);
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
    const Oe = i.getBoundingClientRect(), P = r().uiScale;
    r().openContextMenu(Math.max(6, (N.clientX - Oe.left) / P), Math.max(6, (N.clientY - Oe.top) / P));
  }
  function d(N) {
    if (!r().prefs.taskbarAutoHide || r().prefs.taskbarMode === "floating") {
      l(s) && b(s, !1);
      return;
    }
    N.clientY >= window.innerHeight - 9 ? b(s, !0) : N.target?.closest(".os-taskbar") || b(s, !1);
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
  const w = /* @__PURE__ */ new WeakMap();
  let v = null;
  function y(N) {
    if (r().lock.visible) {
      N || (a = !0);
      return;
    }
    N || (a = !0, r().toggleLauncher());
  }
  function S() {
    if (r().lock.visible) {
      a = !1;
      return;
    }
    a || r().toggleLauncher(), a = !1;
  }
  function _(N) {
    if (h(N)) {
      N.preventDefault(), N.stopPropagation(), N.stopImmediatePropagation(), y(N.repeat);
      return;
    }
    p(N) && (N.preventDefault(), N.stopPropagation(), N.stopImmediatePropagation(), m());
  }
  function T(N) {
    h(N) && (N.preventDefault(), N.stopPropagation(), N.stopImmediatePropagation(), S());
  }
  function A(N) {
    let ne;
    try {
      ne = N.document;
    } catch {
      return;
    }
    if (!(!ne || w.get(N) === ne)) {
      w.set(N, ne);
      try {
        N.addEventListener("keydown", _, !0), N.addEventListener("keyup", T, !0);
      } catch {
      }
    }
  }
  function O(N, ne = 0) {
    if (ne > 6) return;
    let Oe;
    try {
      Oe = Array.from(N.querySelectorAll("iframe"));
    } catch {
      return;
    }
    for (const P of Oe) {
      let V = null;
      try {
        V = P.contentWindow;
      } catch {
      }
      if (V) {
        A(V);
        try {
          const J = V.document;
          J && O(J, ne + 1);
        } catch {
        }
      }
    }
  }
  function I(N) {
    const ne = N.detail;
    ne && (ne.phase === "down" ? y(!!ne.repeat) : ne.phase === "up" ? S() : ne.phase === "terminal" && m());
  }
  function j(N, ne) {
    const Oe = bl(N.id);
    if (!Oe) return;
    const P = String(ne.key || "").toLowerCase(), V = ne.ctrlKey || ne.metaKey;
    if (V && (P === "t" || P === "n")) {
      P === "t" && ne.shiftKey ? Oe.reopenTab() : Oe.newTab();
      return;
    }
    if (V && P === "w") {
      Oe.closeTab();
      return;
    }
    if (V && P === "l") {
      Oe.focusAddress();
      return;
    }
    if (V && P === "d") {
      Oe.bookmark();
      return;
    }
    if (V && P === "h") {
      Oe.history();
      return;
    }
    if (V && P === "r") {
      Oe.reload();
      return;
    }
    if (V && P === "tab") {
      Oe.cycle(ne.shiftKey ? -1 : 1);
      return;
    }
    if (ne.key === "F5") {
      Oe.reload();
      return;
    }
    if (ne.altKey && ne.key === "ArrowLeft") {
      Oe.back();
      return;
    }
    if (ne.altKey && ne.key === "ArrowRight") {
      Oe.forward();
      return;
    }
  }
  function F(N, ne) {
    o && clearInterval(o);
    let Oe = 0;
    o = setInterval(() => {
      Oe += 1;
      const P = bl(N);
      P ? (o && clearInterval(o), o = null, ne ? P.reopenTab() : P.newTab()) : Oe > 100 && (o && clearInterval(o), o = null);
    }, 100);
  }
  function B(N = !1) {
    const ne = r().windows.find((P) => P.appId === "browser");
    if (ne) {
      r().focusWindow(ne.id);
      const P = bl(ne.id);
      if (P) {
        N ? P.reopenTab() : P.newTab();
        return;
      }
      F(ne.id, N);
      return;
    }
    r().openApp("browser");
    const Oe = r().windows.find((P) => P.appId === "browser");
    Oe && F(Oe.id, N);
  }
  function G(N) {
    if (h(N)) {
      N.preventDefault(), N.stopPropagation(), N.stopImmediatePropagation(), y(N.repeat);
      return;
    }
    if (r().lock.visible) return;
    const ne = String(N.key || "").toLowerCase(), Oe = ne === "t" || N.code === "KeyT";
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
    if (V && Oe && !N.altKey) {
      N.preventDefault(), N.stopPropagation(), N.stopImmediatePropagation(), B(N.shiftKey);
      return;
    }
    const J = /* @__PURE__ */ new Set([
      "n",
      "w",
      "l",
      "r",
      "tab",
      "d",
      "h"
    ]), he = N.shiftKey && [
      "i",
      "j",
      "c"
    ].includes(ne);
    if (V && (J.has(ne) || he)) {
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
  function pe(N) {
    h(N) && (N.preventDefault(), N.stopPropagation(), N.stopImmediatePropagation(), S());
  }
  function oe() {
    r().noteActivity();
  }
  cr(() => {
    document.addEventListener("keydown", G, !0), document.addEventListener("keyup", pe, !0), window.addEventListener("pointerdown", oe, !0), window.addEventListener("hummingos-home-key", I);
    const N = () => O(document);
    return document.addEventListener("load", N, !0), v = setInterval(() => O(document), 400), O(document), () => {
      document.removeEventListener("keydown", G, !0), document.removeEventListener("keyup", pe, !0), window.removeEventListener("pointerdown", oe, !0), window.removeEventListener("hummingos-home-key", I), document.removeEventListener("load", N, !0), v && clearInterval(v), v = null, o && clearInterval(o);
    };
  });
  var $ = iA();
  let le;
  var fe = g(x($), 2);
  Z1(fe, { get controller() {
    return r();
  } });
  var ke = g(fe, 2), Ee = x(ke);
  X1(Ee, { get controller() {
    return r();
  } });
  var ae = g(Ee, 2);
  Ve(ae, 21, () => r().windows, (N) => N.id, (N, ne) => {
    m2(N, {
      get controller() {
        return r();
      },
      get win() {
        return l(ne);
      }
    });
  }), k(ae);
  var Z = g(ae, 2), ve = (N) => {
    k2(N, { get controller() {
      return r();
    } });
  };
  ce(Z, (N) => {
    r().launcherOpen && N(ve);
  });
  var re = g(Z, 2), de = (N) => {
    A2(N, { get controller() {
      return r();
    } });
  };
  ce(re, (N) => {
    r().quickOpen && N(de);
  });
  var Te = g(re, 2), se = (N) => {
    T2(N, { get controller() {
      return r();
    } });
  };
  ce(Te, (N) => {
    r().contextMenu.open && N(se);
  }), k(ke), st(ke, (N) => i = N, () => i);
  var Se = g(ke, 2);
  N2(Se, { get controller() {
    return r();
  } });
  var Ae = g(Se, 2), Ce = (N) => {
    j2(N, { get controller() {
      return r();
    } });
  };
  ce(Ae, (N) => {
    r().lock.visible && N(Ce);
  });
  var Ue = g(Ae, 2), Ye = (N) => {
    nA(N, { get controller() {
      return r();
    } });
  };
  ce(Ue, (N) => {
    r().signInPromptOpen && N(Ye);
  });
  var dt = g(Ue, 2);
  K2(dt, { get controller() {
    return r();
  } });
  var He = g(dt, 2);
  let ht;
  var vt = z(He, !0);
  k($), st($, (N) => n = N, () => n), K((N, ne, Oe, P, V) => {
    le = qe($, 1, "os-root", null, le, { "os-taskbar-revealed": l(s) }), X($, "data-theme", r().prefs.theme), X($, "data-wallpaper", l(c)), X($, "data-reduce-motion", N), X($, "data-taskbar-autohide", ne), X($, "data-taskbar-mode", r().prefs.taskbarMode), X($, "data-taskbar-liquid", Oe), X($, "data-taskbar-icons", r().prefs.taskbarIconSize), X($, "data-desktop-icons", P), $n($, V), ht = qe(He, 1, "os-toast", null, ht, {
      visible: r().toast.visible,
      "os-toast-error": r().toast.tone === "error"
    }), C(vt, r().toast.message);
  }, [
    () => String(r().prefs.reduceMotion || !r().prefs.animations),
    () => String(r().prefs.taskbarAutoHide),
    () => String(r().prefs.taskbarLiquidGlass),
    () => String(r().prefs.showDesktopIcons),
    () => `--taskbar-alpha:${Math.max(0.1, 1 - r().prefs.taskbarTransparency / 100)};--accent:${r().prefs.accentColor};--ui-scale:${r().uiScale};--font-scale:${r().prefs.fontScale / 100};--app-corner-radius:${Math.max(0, Math.min(32, Number(r().prefs.appCornerRadius) || 0))}px;--wallpaper-image:url("${lp(r().prefs.wallpaper)}")`
  ]), Wt("pointerdown", $, u, !0), D("pointermove", $, d), Wt("pointerleave", $, () => {
    b(s, !1);
  }), D("keydown", $, oe), D("contextmenu", $, (N) => {
    r().lock.visible && N.preventDefault();
  }), D("contextmenu", ke, f), R(e, $), yt();
}
Rt([
  "pointermove",
  "keydown",
  "contextmenu"
]);
function aA(e) {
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
function pA(e = {}) {
  const t = new j1(e);
  t.startClock();
  const r = document.querySelector("#app") || document.body;
  document.documentElement.classList.add("os-desktop-active");
  let n = null;
  try {
    r.replaceChildren(), n = Lc(sA, {
      target: r,
      props: { controller: t }
    });
  } catch (i) {
    throw console.error("[HummingOS] The desktop could not be mounted", i), i;
  }
  return aA(t), {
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
  j1 as DesktopController,
  pA as startDesktop
};
