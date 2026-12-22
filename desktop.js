var da = Array.isArray, Kp = Array.prototype.indexOf, Xi = Array.prototype.includes, xo = Array.from, wu = Object.keys, fc = Object.defineProperty, Ur = Object.getOwnPropertyDescriptor, Jp = Object.getOwnPropertyDescriptors, bu = Object.prototype, Yp = Array.prototype, qf = Object.getPrototypeOf, Al = Object.isExtensible, Xp = Object.prototype.hasOwnProperty, Qp = () => {
};
function em(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Gf() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
var wA = 1 << 24, br = 2048, or = 4096, dc = 8192, Vf = 16384, Kf = 32768, El = 1 << 25, Ao = 65536, tm = 1 << 17, Qi = 1 << 19, hn = 1 << 28, bA = 1 << 20, _u = 1 << 21, hc = 1 << 22, mn = 1 << 23, rm = 1 << 27, Rn = 1 << 26, di = /* @__PURE__ */ Symbol("$state"), Jf = /* @__PURE__ */ Symbol("component"), Yf = /* @__PURE__ */ Symbol("legacy props"), nm = /* @__PURE__ */ Symbol("proxy path"), Xf = /* @__PURE__ */ Symbol("attributes"), Il = /* @__PURE__ */ Symbol("class"), Tl = /* @__PURE__ */ Symbol("style"), Ol = /* @__PURE__ */ Symbol("text"), $s = /* @__PURE__ */ Symbol("form reset"), Pl = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), im = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var sm = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Fn = {}, Ct = /* @__PURE__ */ Symbol("uninitialized");
function am(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Eo(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function om(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function lm(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var Me = !1;
function Kr(e) {
  Me = e;
}
var pc = !1;
function Ja(e) {
  pc = e;
}
var Be;
function Gt(e) {
  if (e === null)
    throw Eo(), Fn;
  return Be = e;
}
function ha() {
  return Gt(/* @__PURE__ */ en(Be));
}
function x(e) {
  if (Me) {
    if (/* @__PURE__ */ en(Be) !== null)
      throw Eo(), Fn;
    Be = e;
  }
}
function vn(e = 1) {
  if (Me) {
    for (var t = e, r = Be; t--; ) r = /* @__PURE__ */ en(r);
    Be = r;
  }
}
function Ya(e = !0) {
  for (var t = 0, r = Be; ; ) {
    if (Fr(r) === 8) {
      var n = xi(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ en(r);
    e && Ec(r), r = i;
  }
}
function mc(e) {
  if (!e || Fr(e) !== 8)
    throw Eo(), Fn;
  return xi(e) ?? "";
}
function Qf(e) {
  return e === this.v;
}
function cm(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function ed(e) {
  return !cm(e, this.v);
}
function vc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function gc(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function um(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function fm(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function dm(e) {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function hm(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function pm(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function mm(e) {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function td(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function vm(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function gm(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function wm(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function bm(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function _m(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var fi = [];
function rd() {
  var e = fi;
  fi = [], em(e);
}
function fn(e) {
  if (fi.length === 0 && !js) {
    var t = fi;
    queueMicrotask(() => {
      t === fi && rd();
    });
  }
  fi.push(e);
}
function ym() {
  for (; fi.length > 0; ) rd();
}
var km = ~(br | or);
function Ot(e, t) {
  e.f = e.f & km | t;
}
function pa(e) {
  (e.f & 512) !== 0 || e.edges === null ? Ot(e, 0) : Ot(e, or);
}
function Sm(e) {
  let t = e.p;
  for (; t !== null && t.c === null; ) t = t.p;
  return t?.c ?? null;
}
function xm(e, t) {
  return e === null && vc({ name: t }), e.c ??= new Map(Sm(e) || void 0);
}
var Lt = null;
function Wi(e) {
  Lt = e;
}
function Am(e, t) {
  const r = xm(Lt, "setContext");
  if (0)
    var n;
  return r.set(e, t), t;
}
function ht(e, t = !1, r) {
  Lt = {
    p: Lt,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: Le,
    l: null
  };
}
function pt(e) {
  var t = Lt, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) gd(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Lt = t.p, wc(e);
}
function wc(e = {}) {
  return fc(e, Jf, { value: !0 }), e;
}
function es() {
  return !0;
}
var oe = null;
function Em(e, t, r, n) {
  var i = Le, s = t.map(es() ? ra : bc);
  {
    n(s);
    return;
  }
  var a = e.filter((f) => !f.settled);
  if (a.length > 0) {
    var o = Im(Me || pc), c = nd();
    (a.length === 1 ? a[0].promise : Promise.all(a.map((f) => f.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        o(a[0].run.get_batch());
        try {
          u();
        } catch (f) {
          qr(f, i);
        } finally {
          Ml();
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
      var f = r.map((h) => /* @__PURE__ */ Pm(h)), d = null;
      ma(() => {
        for (var h of f) if (Mm(h)) {
          l(h);
          return;
        }
        d !== null ? Ce.revalidate_branch(d) : d = cr(() => {
          try {
            n([...s, ...f]);
          } catch (p) {
            qr(p, i);
          }
        });
      }, Ao);
    }
  }
}
function Im(e = !1) {
  var t = Le, r = je, n = Lt, i = Ce, s = null;
  if (0) var a;
  return function(c = i) {
    Xr(t), _r(r), Wi(n), Ja(e), c !== null && (t.f & 16384) === 0 && mr(c).activate();
  };
}
var Tm = !1;
function Ml(e = !0) {
  Tm = !1, Ja(!1), Xr(null), _r(null), Wi(null), e && Ce?.deactivate();
}
var Om = null;
function nd() {
  var e = Le, t = e.b, r = mr(Ce);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), mr(r).decrement(e);
  };
}
function mr(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function ra(e) {
  var t = 2 | br;
  return Le !== null && (Le.f |= Qi), {
    ctx: Lt,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Qf,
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
var xn = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Pm(e, t, r, n) {
  var i = na(Ct);
  i.f |= hc;
  var s = /* @__PURE__ */ new Set(), a = Om, o = a && Ce, c = a && [];
  function u(f = !1) {
    var d = c;
    if (d !== null) {
      c = f ? null : [], f && (o = null);
      for (const h of d) h();
    }
  }
  return Sv(() => {
    var f = Le, d = Gf();
    try {
      var h = e();
      if (h === Ct) return;
      var p = Promise.resolve(h), m = Xt?.signal;
      p.then((A) => {
        Ml(), m?.aborted || d.resolve(A);
      }, (A) => {
        Ml(), !(m?.aborted || A === Pl && a === null) && d.reject(A === Pl ? xn : A);
      });
    } catch (A) {
      d.reject(A);
    }
    var w = Ce, g = nd();
    w.async_deriveds?.get(f)?.reject(xn), s.add(d), (w.async_deriveds ??= /* @__PURE__ */ new Map()).set(f, d);
    const k = (A, b = void 0) => {
      if (c !== null && b !== xn && (o ??= w, mr(w) !== mr(o))) {
        c.push(() => {
          var y = (f.f & 16384) !== 0 || (w.linked ? w.async_deriveds?.get(f) !== d : !mr(w).linked);
          k(A, y ? xn : b);
        });
        return;
      }
      if (g(), s.delete(d), b) {
        if (c !== null && o !== null && (s.size > 0 || b === xn) && mr(o) === mr(w) && mr(w).async_deriveds?.get(f) === d) {
          o = null, u();
          return;
        } else if (b === xn) return;
      }
      var S = i.equals(A) && !b && (i.f & 8388608) === 0;
      mr(w).capture(i, b ?? A, S, !!b), a !== null && (a.switch(w), a.continued.push(() => u(!0)), a = null), n?.(b), n = void 0;
    };
    d.promise.then(k, (A) => k(null, A || "unknown"));
  }), Tc(() => {
    n?.(xn), n = void 0;
    for (const f of s) f.reject(xn);
    c !== null && queueMicrotask(() => u(!0));
  }), i;
}
function Mm(e) {
  return (Ge?.get(e) ?? e).v === Ct;
}
// @__NO_SIDE_EFFECTS__
function be(e) {
  const t = /* @__PURE__ */ ra(e);
  return Ad(t), t;
}
// @__NO_SIDE_EFFECTS__
function bc(e) {
  const t = /* @__PURE__ */ ra(e);
  return t.equals = ed, t;
}
function Nm(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) Vt(t[r]);
  }
}
function Io(e) {
  var t = Le, r = e.parent;
  if (!Hr && r !== null && e.v !== Ct && (r.f & 24576) !== 0)
    return am(), pa(e), e.v;
  Xr(r);
  var n = qm;
  try {
    return Nm(e), Md(e);
  } finally {
    Xr(t);
  }
}
function Xa(e) {
  var t = e;
  if (Do(t)) {
    var r = It?.records, n = r?.get(t), i = n === void 0 ? null : Cc(t);
    if (n !== void 0 && oa(n.deps, n.dv, i)) {
      if (Hn(i)) return;
      r.delete(t), Cd(t, n);
    } else Io(t);
  }
}
function Qa(e) {
  return e;
  var t, r, n, i, s, a, o, c, u;
}
function zm(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), Lc(t), t.fn !== null && (t.teardown = Qp), Rc(t), Pc(t));
}
function id(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && la(t);
}
var jt = null, oi = null, Ce = null, Pa = null, Et = null;
function Nl(e) {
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
function _c(e, t) {
  for (var r = Et; r !== null; r = r.parent) {
    var n = r.reverted_values;
    if (t !== void 0) {
      var i = n.get(e);
      if (i === void 0 || i.v === zs(e)) continue;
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
function zs(e) {
  return (Ge?.get(e) ?? e).v;
}
var Mn = null, It = null, zl = null, Cm = /* @__PURE__ */ new Set(), Dm = /* @__PURE__ */ new Set(), js = !1, Bs = null, Ws = null, yu = 0, Wa = 0;
function yc() {
  return ++Wa;
}
var Lm = 1, tl = null, ku = 0, Cl = [], to = [];
function Rm(e) {
  for (let t = to.length - 1; t >= 0; t--) e.wv >= to[t] && Cl[t].push(e);
}
var pn = class Dl {
  id = Lm++;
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
      (n & 24576) === 0 && !this.#d(r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, or), this.revalidate_branch(r));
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
      for (const A of this.#a) {
        var t = this.#e.get(A) ?? 0;
        t <= 1 ? this.#e.delete(A) : this.#e.set(A, t - 1);
      }
      this.#a.length = 0;
    }
    if (Et?.derived_cache?.clear(), this.started = !0, tl = this.id, this.#s !== null) {
      for (const [A, b] of this.#s) this.#k(A, b);
      this.#s.clear();
    }
    this.activate();
    for (var r = Bs = [], n = [], i = Ws = [], s = ku + 1; this.#n.length > 0; ) {
      yu++ > 1e3 && (this.#g(), Fm());
      var a = ++ku, o = this.#m(a);
      Cl.push(o), to.push(a);
      try {
        for (let A = 0; A < o.length; A++) {
          var c = o[A];
          (c.f & 16384) === 0 && this.#p(c, r, n, a);
        }
      } catch (A) {
        const b = this.#w();
        if (b)
          this.#u(n), this.#u(r), this.#u(this.#n), this.#u(i);
        else {
          for (const S of this.#n) Ot(S, 0);
          for (const S of i) Ot(S, 0);
        }
        this.#n = [];
        for (const S of o) od(S, 0);
        throw b || this.discard(), A;
      } finally {
        Cl.pop(), to.pop();
      }
      if (this.#n.length > 0) {
        for (const A of n) this.#n.push(A);
        for (const A of r) this.#n.push(A);
        n.length = 0, r.length = 0;
      }
    }
    if (Ce = null, i.length > 0) {
      var u = Dl.ensure();
      for (const A of i) (A.f & 6144) !== 0 && u.schedule(A, or);
    }
    if (Bs = null, Ws = null, this.merge_requests !== null && this.merge_requests.size > 0) {
      const A = Array.from(this.merge_requests, mr).filter((b) => b !== this && b.linked && !b.is_fork).sort((b, S) => b.id - S.id);
      if (this.merge_requests.clear(), A.length > 0) {
        this.#u(n), this.#u(r);
        for (var f = this, d = A.length; d--; ) {
          var h = A[d];
          h !== f && (h.#x(f), f = h);
        }
        return f;
      }
    }
    const p = this.#_();
    if (p)
      return this.#u(n), this.#u(r), p.#x(this), p;
    this.#E(!0), this.#A(this.#t);
    var m = Ma, w = ji;
    try {
      Ma = !0;
      var g = Su(n);
      Su(r, g);
    } finally {
      Ma = m, ji = w;
    }
    this.#i?.resolve();
    var k = Ce;
    if (!this.#e?.size && (this.#n.length === 0 || k !== null) && this.#g(), k !== null && Et !== null)
      for (const [A, b] of Et.reverted_values) k.previous.get(A)?.wv !== b.wv && Et.reverted_values.delete(A);
    return k;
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
            (s & 6144) === 0 && Ot(c, or), r.add(c);
            continue;
          }
          var a = c;
          n.has(a) || (n.add(a), (s & 155648) === 0 && !this.is_skipped(a) && this.schedule(a, or));
        }
    }
  }
  #p(t, r, n, i) {
    t.wv = i - 1;
    for (var s = t.first; s !== null; ) {
      var a = s.f, o = (a & 96) !== 0;
      if (!(o && s.wv < i || (a & 139264) !== 0 || this.#d(s)) && s.fn !== null) {
        o ? (a & 64) !== 0 && (s.wv = i - 1) : (a & 4) !== 0 ? r.push(s) : (a & 1048576) !== 0 ? n.push(s) : Do(s) && la(s);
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
      var n = t[r], i = n.f & (br | or);
      i !== 0 && (this.#y(n, n.dv === null ? or : i), Ot(n, 0));
    }
  }
  capture(t, r, n, i = !1, s = null) {
    var a = this.previous.get(t), o = $m(this, t);
    a === void 0 && (a = o?.previous.get(t), a === void 0 && (t.v !== Ct || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & mn) !== 0,
      assigned: (t.f & Rn) !== 0
    }), a !== void 0 && this.previous.set(t, a)), Hr ? _c(t) : a !== void 0 && (Et?.reverted_values.set(t, a), Et?.derived_cache?.clear());
    var c = {
      v: r,
      wv: n ? t.wv : Co(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & hc) !== 0
    };
    this.current.set(t, c), Ma && (ji ??= /* @__PURE__ */ new Set()).add(t), Ge?.set(t, c), n && zo(), Mn?.delete(t), !this.is_fork && o !== null && o.previous.set(t, c), !this.is_fork && !n && o === null && jm(t, c), n || (Wa++, this.mark(t, br, s));
  }
  deactivate() {
    Ce = Pa = It = null;
  }
  flush() {
    var t = eo(this.previous);
    try {
      this.#c();
    } finally {
      yu = 0, zl = null, Bs = null, Ws = null, Et = t.parent, this.deactivate();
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
          i && t ? s.discard() : r.length > 0 && (s.#v(r), Cm.add(s));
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
    return (this.#i ??= Gf()).promise;
  }
  static ensure() {
    if (Ce === null) {
      const t = Ce = new Dl();
      Pa === null && !js && fn(() => {
        t.started || t.flush();
      });
    }
    return Ce;
  }
  activate() {
    Ce = this, It = this, tl !== this.id && (tl = null);
  }
  with_view(t) {
    return It === this ? t() : Um(() => (this.activate(), t()));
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
        if (!(!s && c === Le)) {
          var f = (u & br) === 0;
          if (bv && (u & 131072) !== 0) {
            if (!this.is_fork) {
              f && Ot(c, r);
              var d = c;
              ro.size === 0 && fn(Bm), ro.set(d, this);
            }
          } else if ((u & 2) !== 0) {
            f && Ot(c, r);
            var h = c;
            Mn?.delete(h), h.mv !== Wa && (h.mv = Wa, this.mark(h, or, n));
          } else if (f) {
            var p = c;
            (u & 16) !== 0 && cn !== null && (Ot(p, r), cn.add(p)), n !== null ? (Ot(p, r), n.push(p)) : this.schedule(p, r);
          }
        }
      }
  }
  schedule(t, r) {
    if (zl = t, Pa === this || !this.started && !this.is_fork && t === je) {
      this.#k(t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && It === null) {
      this.#k(t, r);
      return;
    }
    (t.f & 2097152) === 0 && (r = or), this.#y(t, r);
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
          t && !n && Cd(i, s), Fv(i);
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
      t === null ? jt = r : t.next = r, r === null ? oi = t : r.prev = t, this.linked = !1, this.#E();
    }
  }
};
function kc(e) {
  return sd(e);
}
function sd(e) {
  var t = js, r = It !== Ce ? It : null;
  js = !0;
  try {
    var n;
    for (e && (sd(), n = e()); ; ) {
      if (ym(), Ce === null) return n;
      Ce.flush();
    }
  } finally {
    js = t, It = r;
  }
}
function Fm() {
  if (0) {
    var e;
    for (const r of Ce.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    pm();
  } catch (r) {
    qr(r, zl);
  }
}
var Ma = !1, ji = null, cn = null, Nn = null;
function Hm(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function Su(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && !Ce?.is_skipped(i) && !Hm(i) && Do(i)) {
      cn = /* @__PURE__ */ new Set();
      var s = aa;
      if (la(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Mo(i), cn?.size > 0) {
        var a = Et;
        t !== null && eo(t);
        var o = Nn;
        Nn = new Map(t);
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
          Nn = o, cn?.clear(), Et = a;
        }
      }
      if (aa !== s && Ce !== null && ji !== null) for (const u of ji) {
        var c = Ce.current.get(u);
        c !== void 0 && c.wv > s && (t ??= /* @__PURE__ */ new Map()).set(u, c);
      }
    }
    ji?.clear();
  }
  return cn = null, t;
}
function $m(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function jm(e, t) {
  zo(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | mn : e.f & ~mn, (e.f & 2) !== 0 && (e.f |= Rn, pa(e));
}
var ro = /* @__PURE__ */ new Map(), ad = !1, xu = null;
function Bm() {
  kc(() => {
    const t = ro;
    ro = /* @__PURE__ */ new Map();
    for (const [r, n] of t) {
      const i = Wm.get(r);
      (r.f & 16384) === 0 && ((r.f & 10240) === 0 && ((r.f & 4096) === 0 && Ot(r, or), Do(r) === !1) || Vm(i));
    }
  });
}
var Wm = /* @__PURE__ */ new WeakMap(), To = !1;
function Um(e) {
  var t = Ge, r = Mn, n = It;
  It = null;
  try {
    return e();
  } finally {
    It = n;
  }
}
function od(e, t) {
  if (!(t !== 0 && (e.f & 32) !== 0 && e.wv < t)) {
    Ot(e, 0);
    for (var r = e.first; r !== null; )
      od(r, t), r = r.next;
  }
}
function Au(e, t) {
  return e.label = t, Zm(e.v, t), e;
}
function Zm(e, t) {
  var r;
  try {
    r = e?.[nm];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var qm = /* @__PURE__ */ new Set();
function na(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: Qf,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function U(e, t) {
  const r = na(e, t);
  return Ad(r), r;
}
// @__NO_SIDE_EFFECTS__
function ld(e, t = !1, r = !0) {
  const n = na(e);
  return t || (n.equals = ed), n;
}
function Us(e) {
  if (je !== null) {
    var t = xu && je === xu ? tm : je.f;
    ((t & 131072) !== 0 || !Jr && (t & 4194322) !== 0) && es() && (Yr === null || !Yr.has(e)) && bm();
  }
}
function _(e, t, r = !1) {
  return Us(e), On(e, t, r);
}
function On(e, t, r = !1) {
  let n = r ? $e(t) : t;
  return ia(e, n, Ws);
}
function Gm(e, t) {
  return Us(e), ia(e, t, Ws);
}
function ia(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = Ge?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = pn.ensure();
    (e.f & 67110914) === 2050 && Io(e), s.capture(e, t, n, !1, r), es() && Le !== null && (Le.f & 6240) === 0 && Ov(e);
  } else Hr && _c(e);
  return t;
}
function Vm(e) {
  Gm(e, e.v + 1);
}
function Eu(e) {
  On(e, e.v + 1);
}
var Km = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function Iu(e) {
  return ((Hr && !To && e.wv <= No ? Et?.reverted_values.get(e) : void 0) ?? Ge?.get(e) ?? e).v;
}
function $e(e) {
  if (typeof e != "object" || e === null || di in e || Jf in e) return e;
  const t = qf(e);
  if (t !== bu && t !== Yp) return e;
  var r = /* @__PURE__ */ new Map(), n = da(e), i = /* @__PURE__ */ U(0), s = null, a = hi, o = (p) => {
    if (hi === a) return p();
    var m = je, w = hi;
    _r(null), Mu(a);
    var g = p();
    return _r(m), Mu(w), g;
  }, c = e;
  n && r.set("length", /* @__PURE__ */ U(e.length, s));
  var u = "";
  let f = !1;
  function d(p) {
    if (!f) {
      f = !0, u = p, Au(i, `${u} version`);
      for (const [m, w] of r) Au(w, Jm(u, m));
      f = !1;
    }
  }
  var h = (p, m) => o(() => {
    var w = m?.writable ? m.value : Ct, g = /* @__PURE__ */ U(w, s);
    try {
      g.v = $e(w);
    } catch {
    }
    return g;
  });
  return new Proxy(c, {
    defineProperty(p, m, w) {
      (!("value" in w) || w.configurable === !1 || w.enumerable === !1 || w.writable === !1) && gm(), Us(i);
      var g = r.get(m);
      return g === void 0 ? o(() => {
        var k = /* @__PURE__ */ U(w.value, s);
        return r.set(m, k), k;
      }) : On(g, w.value, !0), !0;
    },
    deleteProperty(p, m) {
      Us(i);
      var w = r.get(m);
      if (w === void 0) {
        var g = Ur(p, m);
        if (g === void 0) return !0;
        w = h(m, g), r.set(m, w);
      } else if (zs(w) === Ct)
        return Hr && _c(w, i), !0;
      return On(w, Ct), Eu(i), !0;
    },
    get(p, m, w) {
      if (m === di) return e;
      var g = r.get(m);
      if (g === void 0) {
        var k = m in p, A = k ? Ur(p, m) : void 0;
        (!k || A?.writable || !A && je !== null) && (g = o(() => {
          var S = A ? $e(p[m]) : Ct, y = /* @__PURE__ */ U(S, s);
          return y;
        }), r.set(m, g));
      }
      if (g !== void 0) {
        var b = l(g);
        return b !== Ct ? b : Reflect.get(t, m, w);
      }
      return Reflect.get(p, m, w);
    },
    getOwnPropertyDescriptor(p, m) {
      this.has?.(p, m);
      var w = Reflect.getOwnPropertyDescriptor(p, m), g = r.get(m);
      if (g === void 0 && w === void 0 && je !== null && (g = h(m, w), r.set(m, g)), g !== void 0) {
        var k = l(g);
        if (k === Ct) return;
        if (w && "value" in w) w.value = k;
        else return {
          enumerable: !0,
          configurable: !0,
          value: k,
          writable: !0
        };
      }
      return w;
    },
    has(p, m) {
      if (m === di) return !0;
      var w = r.get(m), g = w === void 0 && Reflect.has(p, m);
      return w !== void 0 || (Le !== null || je !== null) && (!g || Ur(p, m)?.writable) ? (w === void 0 && (w = o(() => {
        var k = g ? $e(p[m]) : Ct, A = /* @__PURE__ */ U(k, s);
        return A;
      }), r.set(m, w)), l(w) !== Ct || m in t) : g;
    },
    set(p, m, w, g) {
      Us(i);
      var k = r.get(m), A = Ur(p, m), b = k === void 0 ? A !== void 0 : zs(k) !== Ct;
      if (!b && A === void 0 && m in p && (!(Ur(t, m) ?? Ur(bu, m))?.writable || !Al(p)))
        return !0;
      if (n && m === "length") for (var S = w; S < zs(k); S += 1) {
        var y = r.get(S + "");
        y === void 0 && S in p && (y = h(S + "", Ur(p, S)), r.set(S + "", y)), y !== void 0 && On(y, Ct);
      }
      if (k === void 0)
        (!b || A?.writable) && (k = h(m, A), On(k, $e(w)), r.set(m, k));
      else {
        var O = o(() => $e(w));
        On(k, O);
      }
      if (A?.set && A.set.call(g, w), !b) {
        if (n && typeof m == "string") {
          var E = r.get("length"), L = Number(m);
          Number.isInteger(L) && L >= zs(E) && On(E, L + 1);
        }
        Eu(i);
      }
      return !0;
    },
    ownKeys(p) {
      l(i);
      var m = Reflect.ownKeys(p).filter((k) => {
        var A = r.get(k);
        return A === void 0 || Iu(A) !== Ct;
      });
      for (var [w, g] of r) Iu(g) !== Ct && !Xp.call(p, w) && m.push(w);
      return m;
    },
    setPrototypeOf() {
      wm();
    }
  });
}
function Jm(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : Km.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
function Ll(e) {
  try {
    if (e !== null && typeof e == "object" && di in e) return e[di];
  } catch {
  }
  return e;
}
function cd(e, t) {
  return Object.is(Ll(e), Ll(t));
}
var Tu, Ym, ud = td, fd = td;
function Xm() {
  if (Tu === void 0) {
    Tu = window, Ym = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    ud = Ur(t, "firstChild").get, fd = Ur(t, "nextSibling").get, Al(e) && (e[Il] = void 0, e[Xf] = null, e[Tl] = void 0, e.__e = void 0), Al(r) && (r[Ol] = void 0);
  }
}
function Qm(e) {
  return oe ? oe.createText(e) : document.createTextNode(e);
}
function sa() {
  return oe ? oe.createText("") : document.createTextNode("");
}
function wi() {
  return oe ? oe.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function gn(e) {
  return oe ? oe.getFirstChild(e) : ud.call(e);
}
// @__NO_SIDE_EFFECTS__
function en(e) {
  return oe ? oe.getNextSibling(e) : fd.call(e);
}
function I(e, t) {
  if (!Me) return /* @__PURE__ */ gn(e);
  var r = /* @__PURE__ */ gn(Be);
  if (r === null) r = Cr(Be, sa());
  else if (t && Fr(r) !== 3) {
    var n = sa();
    return Gn(r, n), Gt(n), n;
  }
  return t && Oo(r), Gt(r), r;
}
function Pt(e, t = !1) {
  if (!Me) {
    var r = /* @__PURE__ */ gn(e);
    return tv(r) && xi(r) === "" ? /* @__PURE__ */ en(r) : r;
  }
  if (t) {
    if (Fr(Be) !== 3) {
      var n = sa();
      return Be && Gn(Be, n), Gt(n), n;
    }
    Oo(Be);
  }
  return Be;
}
function R(e, t = !1) {
  if (!Me) return /* @__PURE__ */ gn(e);
  var r = I(e, t);
  return x(e), r;
}
function v(e, t = 1, r = !1) {
  let n = Me ? Be : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ en(n);
  if (!Me) return n;
  if (r) {
    if (Fr(n) !== 3) {
      var s = sa();
      return n === null ? i && rv(i, s) : Gn(n, s), Gt(s), s;
    }
    Oo(n);
  }
  return Gt(n), n;
}
function Sc(e) {
  if (oe) {
    for (var t = oe.getFirstChild(e); t !== null; ) {
      var r = oe.getNextSibling(t);
      oe.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function dd() {
  return Nn === null ? !1 : (Le.f & Kf) !== 0;
}
function hd(e, t, r) {
  return oe ? oe.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function bi() {
  return oe ? oe.createFragment() : document.createDocumentFragment();
}
function ev(e = "") {
  return oe ? oe.createComment(e) : document.createComment(e);
}
function xc(e, t, r = "") {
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
function Oo(e) {
  if (oe || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Fr(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function tv(e) {
  return oe ? !!e && Fr(e) === 8 : e instanceof Comment;
}
function Fr(e) {
  if (e != null) {
    if (oe) {
      const t = oe.getNodeType(e);
      return sm[t];
    }
    return e.nodeType;
  }
}
function Ac(e) {
  return oe ? "" : e.nodeName;
}
function pd(e) {
  return oe ? oe.getLastChild(e) : e.lastChild;
}
function md(e) {
  return oe ? oe.getParent(e) : e.parentNode;
}
function Cr(e, t) {
  return oe ? (oe.insert(e, t, null), t) : e.appendChild(t);
}
function Gn(e, t) {
  if (oe) {
    var r = oe.getParent(e);
    oe.insert(r, t, e);
    return;
  }
  e.before(t);
}
function rv(e, t) {
  if (oe) {
    var r = oe.getParent(e), n = oe.getNextSibling(e);
    oe.insert(r, t, n);
    return;
  }
  e.after(t);
}
function Ec(e) {
  if (oe) {
    oe.remove(e);
    return;
  }
  e.remove();
}
function nv(e, t) {
  return oe ? (oe.remove(t), t) : e.removeChild(t);
}
function iv(e, t) {
  if (oe) {
    oe.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function xi(e) {
  return oe ? oe.getText(e) : e.nodeValue;
}
function Ic(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function sv(e, t) {
  if (oe) {
    Ic(oe, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function av(e, t) {
  if (oe) {
    Ic(oe, e, "checked", t);
    return;
  }
  e.checked = t;
}
function Po(e, t) {
  return oe ? oe.getAttribute(e, t) : e.getAttribute(t);
}
function Ui(e, t) {
  if (oe) {
    oe.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function Rl(e, t) {
  return oe ? oe.hasAttribute(e, t) : e.hasAttribute(t);
}
function ov(e, t) {
  oe && gc({ operation: "innerHTML" }), e.innerHTML = t;
}
function lv(e, t) {
  return oe && gc({ operation: "importNode" }), document.importNode(e, t);
}
function vd(e, t, r, n) {
  if (oe) {
    oe.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function cv(e, t, r, n) {
  if (oe) {
    oe.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function uv(e, t) {
  return oe && gc({ operation: "dispatchEvent" }), e.dispatchEvent(t);
}
function fv(e, t, r, n) {
  e.style.setProperty(t, r, n);
}
function dv(e, t) {
  e.style.removeProperty(t);
}
function hv(e, t) {
  if (oe) {
    oe.setAttribute(e, "style", t);
    return;
  }
  e.style.cssText = t;
}
function pv(e, t, r) {
  e.classList.toggle(t, r);
}
function mv(e) {
  var t = Le;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  qr(e, t);
}
function qr(e, t) {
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
function vv(e) {
  Le === null && (je === null && hm({ rune: e }), dm()), Hr && fm({ rune: e });
}
function gv(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function tn(e, t) {
  var r = Le;
  r !== null && (r.f & 8192) !== 0 && (e |= dc);
  var n = {
    ctx: Lt,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | br | 512,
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
    Bs !== null ? Bs.push(n) : pn.ensure().schedule(n, br);
  else if (t !== null) {
    try {
      la(n);
    } catch (a) {
      throw Vt(n), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= Ao));
  }
  if (i !== null && (i.parent = r, r !== null && gv(i, r), je !== null && (je.f & 2) !== 0 && (e & 64) === 0)) {
    var s = je;
    (s.effects ??= []).push(i);
  }
  return n;
}
function wv() {
  return je !== null && !Jr;
}
function Tc(e) {
  const t = tn(0, null);
  return Ot(t, 0), t.teardown = e, t;
}
function Bt(e) {
  vv("$effect");
  var t = Le.f;
  if (!je && (t & 32) !== 0 && Lt !== null && !Lt.i) {
    var r = Lt;
    (r.e ??= []).push(e);
  } else return gd(e);
}
function gd(e) {
  return tn(4, e);
}
var bv = !1;
function _v(e) {
  pn.ensure();
  const t = tn(64 | Qi, e);
  return () => {
    Vt(t);
  };
}
function yv(e) {
  pn.ensure();
  const t = tn(64 | Qi, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? Zi(t, () => {
      Vt(t), n(void 0);
    }) : (Vt(t), n(void 0));
  });
}
function kv(e) {
  return tn(4, e);
}
function Sv(e) {
  return tn(hc | Qi, e);
}
function Oc(e, t = 0) {
  return tn(t, e);
}
function V(e, t = [], r = [], n = []) {
  Em(n, t, r, (i) => {
    tn(0, () => {
      e(...i.map(l));
    });
  });
}
function ma(e, t = 0) {
  var r = tn(16 | t, e);
  return r;
}
function cr(e) {
  return tn(32 | Qi, e);
}
function wd(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = Hr, n = No, i = Et, s = je;
    Pu(!0), _r(null);
    try {
      t.call(null);
    } catch (a) {
      qr(a, e.parent);
    } finally {
      Pu(r, n), Nl(i), _r(s);
    }
  }
}
function Pc(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    Lc(n);
    var i = n.next;
    (n.f & 64) !== 0 ? (r !== null && Mo(n), bd(n)) : Vt(n, t), n = i;
  }
}
function xv(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 64) !== 0 ? (Mo(t), bd(t)) : (t.f & 32) === 0 && Vt(t), t = r;
  }
}
function bd(e) {
  e.parent = e.prev = e.next = null, Rm(e);
}
function Vt(e, t = !0) {
  var r = !1, n = null;
  t && e.nodes !== null && e.nodes.end !== null && (Av(e.nodes.start, e.nodes.end), r = !0), e.f |= El, Pc(e, t && !r), Rc(e);
  var i = e.nodes && e.nodes.t;
  if (i !== null) for (const a of i) a.stop();
  wd(e), e.f ^= El, e.f |= Vf;
  var s = e.parent;
  s !== null && s.first !== null && Mo(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Av(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ en(e);
    Ec(e), e = r;
  }
}
function Mo(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function Zi(e, t, r = !0) {
  var n = [];
  e.f |= 256, _d(e, n, !0);
  var i = () => {
    r && Vt(e), t && t();
  }, s = n.length;
  if (s > 0) {
    var a = Et, o = () => {
      if (!--s) {
        var u = Et;
        try {
          a && (a.derived_cache?.clear(), Nl(a)), i();
        } finally {
          a && Nl(u);
        }
      }
    };
    for (var c of n) c.out(o);
  } else i();
}
function _d(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= dc;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const o of n) (o.is_global || r) && t.push(o);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 268435520) === 0) {
        var a = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        _d(i, t, a ? r : !1);
      }
      i = s;
    }
  }
}
function zn(e) {
  if ((e.f & 8448) !== 0) {
    var t = (e.f & hn) === 0;
    t && (e.f &= -257), yd(e, !0, t);
  }
}
function yd(e, t, r) {
  e.f &= ~dc;
  var n = !1;
  ((e.f & 6144) !== 0 || n) && pn.ensure().schedule(e, or);
  for (var i = e.first; i !== null; ) {
    var s = i.next, a = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
    (i.f & 268435776) === 0 && yd(i, a ? t : !1, r), i = s;
  }
  var o = e.nodes && e.nodes.t;
  if (r && o !== null)
    for (const c of o) (c.is_global || t) && c.in();
}
function Mc(e, t) {
  if (e.nodes)
    for (var r = null, n = e.nodes.start, i = e.nodes.end; n !== null; ) {
      var s = n === i ? null : /* @__PURE__ */ en(n);
      Cr(t, n), n = s;
    }
}
var Ev = null;
function Iv(e) {
  Me && /* @__PURE__ */ gn(e) !== null && Sc(e);
}
var Ou = !1;
function kd() {
  Ou || (Ou = !0, vd(document, "reset", (e) => {
    if (!(e.target instanceof HTMLFormElement)) return;
    const t = e.target;
    Promise.resolve().then(function r() {
      if (e.eventPhase !== Event.NONE) {
        setTimeout(r);
        return;
      }
      if (!e.defaultPrevented) {
        var n = Reflect.get(HTMLFormElement.prototype, "elements", t);
        for (const i of n) i[$s]?.();
      }
    });
  }, { capture: !0 }));
}
function no(e) {
  var t = je, r = Le;
  _r(null), Xr(null);
  try {
    return e();
  } finally {
    _r(t), Xr(r);
  }
}
function Tv(e, t, r, n = r) {
  e.addEventListener(t, () => no(r));
  const i = e[$s];
  i ? e[$s] = () => {
    i(), n(!0);
  } : e[$s] = () => n(!0), kd();
}
function Sd(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || Ll(r) === t) : e.includes(t);
}
var Hr = !1, No = 0;
function Pu(e, t = aa) {
  Hr = e, No = t;
}
var xd = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, je = null, Ua = null, Jr = !1;
function _r(e) {
  je = e;
}
var Le = null;
function Xr(e) {
  Le = e;
}
var Yr = null;
function Ad(e) {
  je !== null && ((je.f & 2097152) !== 0 || (je.f & 2) !== 0) && (Yr ??= /* @__PURE__ */ new Set()).add(e);
}
var xt = null, Zs = null, Br = null;
function Ov(e) {
  Ua !== null && (Br ??= []).push(e);
}
var aa = 1, Ed = [], gr = 1, Bi = 1;
function Nc() {
  return Bi - gr - (xt === null ? 0 : xt.length);
}
var Pv = 0, hi = 0;
function Mu(e) {
  hi = e;
}
var Cn = 0, Dn = null, io = 0, Fl = 0;
function zo() {
  (Cn !== 0 || Ge !== null) && (Dn?.clear(), Fl++, io = yc());
}
function Mv() {
  Cn = 0, Dn = null;
}
function Nv(e) {
  if (Dn !== null) {
    var t = Dn.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Co(e = !1) {
  return e || zo(), ++aa;
}
function Id(e) {
  return Ge === null ? (Xa(e), e.wv) : (e.f & 2) !== 0 ? Qa(e).wv : (Ge.get(e) ?? e).wv;
}
function oa(e, t, r = null) {
  if (e !== null) {
    Cn !== 0 && Ge !== null && (Cn += t.length, Cn > 1e5 && (Dn ??= /* @__PURE__ */ new Map()));
    for (var n = 0; n < t.length; n++) {
      var i = Id(e[n]);
      if (Hn(r)) return !0;
      if (i !== t[n]) return !1;
    }
  }
  return !0;
}
function zc(e, t, r = null, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    if (Hn(r)) return !1;
    var s = e[i];
    if ((s.f & 2) === 0) {
      if (Id(s) > t) return !0;
      continue;
    }
    var a = s;
    if (Ge === null ? Xa(s) : a = Qa(s), Hn(r)) return !1;
    if (a.wv > t) {
      if (a === s ? (s.f & 67108864) !== 0 : !("dv" in a)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(a)) continue;
      if (zc(a.deps, t, r, n)) return !0;
      n.add(a);
    }
  }
  return !1;
}
function Td(e) {
  return (e.f & 4194320) !== 0 && It?.get_record(e) || e;
}
function Cc(e) {
  var t = (e.f & 2) !== 0 ? e.parent : e;
  return Hn(t) ? null : t;
}
function Hn(e) {
  return e !== null && (e.f & 16384) !== 0;
}
function Do(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67110912) === 2048) return !0;
  var r = Cc(e);
  if ((t & 67108864) !== 0) {
    if (zc(e.deps, e.wv, r)) return !0;
  } else {
    var n = Td(e), i = n.deps, s = n.dv;
    if (s === null) return !0;
    if (Cn !== 0 && (t & 514) === 2 && Ge === null) {
      var a = e, o = io;
      if (a.mv === o) return !1;
      if (!oa(i, s, r)) return !0;
      o === io && !Hn(r) && (a.mv = o);
    } else if (!oa(i, s, r)) return !0;
  }
  return Hn(r) || (t & 512) !== 0 && Ot(e, 0), !1;
}
function Od(e, t, r, n = br) {
  var i = e.reactions;
  if (i !== null && !(Yr !== null && Yr.has(e)))
    for (var s = 0; s < i.length; s++) {
      var a = i[s];
      if ((a.f & 2) !== 0) {
        var o = a;
        if (o.mv === r) continue;
        o.mv = r, Od(o, t, r, or);
      } else t === a && pn.ensure().schedule(t, n);
    }
}
var Xt = null, Dr = !1;
function $n(e) {
  Dr && e && no(() => e.abort(Pl));
}
function so(e, t, r = !1) {
  if (!(!Dr || !t?.ac)) {
    for (var n = jt; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === It || Dc(Ce, n)))) return;
    $n(t.ac), t.ac = null;
  }
}
function zv(e, t) {
  var r = Ce, n = (t & 2) !== 0;
  if (!(n && Hr && !To)) {
    var i = r === null || !r.is_fork;
    so(e, It?.records?.get(e), !0), (n ? Ge === null || i && Cv(e) : i) && $n(e.ac);
    for (var s = jt; s !== null; s = s.next) Dc(r, s) && so(e, s.records?.get(e), !0);
  }
}
function Pd(e) {
  $n(e.ac), e.ac = Xt;
}
function Cv({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function Dc(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (Ge === null || t.previous.size === 0 || e.folded.includes(t));
}
function Lc(e) {
  if (!Dr || (e.f & 134217728) === 0) return !1;
  e.f ^= rm, $n(e.ac), e.ac = null;
  for (var t = jt; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && ($n(r.ac), r.ac = null);
  }
  return !0;
}
function Dv(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : It !== null && It === Ce;
}
function Md(e) {
  const t = Ce;
  var r = xt, n = gr, i = Zs, s = Br, a = je, o = Ua, c = Yr, u = Lt, f = Jr, d = hi, h = e.f, p = e.deps;
  gr = Bi, xt = null, Zs = null, Br = null, je = (h & 96) === 0 ? e : null, Yr = null, Ua = e, Wi(e.ctx), Jr = !1, hi = ++Pv;
  var m = Xt;
  Xt = null, Dr && (h & 134217728) !== 0 && zv(e, h);
  try {
    e.f |= _u;
    var w = (0, e.fn)();
    if (e.f |= Kf, zu(e, h, w, !1), Br !== null && es() && !Jr && Bi > gr && (e.f & 6146) === 0)
      for (var g = yc(), k = 0; k < Br.length; k++) Od(Br[k], e, g);
    return Br !== null && a !== null && a === o && a !== e && (s === null ? s = Br : s.push(...Br)), w;
  } catch (S) {
    var A = S;
    try {
      if (ad && (h & 2) !== 0) throw S;
      A = mv(S);
    } finally {
      zu(e, h, A, A === S);
    }
    return A;
  } finally {
    var b = Xt?.signal;
    Dr && t !== null && b !== void 0 && b.addEventListener("abort", () => {
      if (Ce !== null) {
        const S = mr(t);
        S !== Ce && S.linked && !S.is_fork && (Ce.merge_requests ??= /* @__PURE__ */ new Set()).add(S);
      }
    }), xt !== null && Nu(xt, xt.length), p !== null && Nu(p, Nc()), e.f ^= _u, Bi = gr, gr = n, xt = r, Zs = i, Br = s, je = a, Ua = o, Yr = c, Wi(u), Jr = f, hi = d, Xt = m;
  }
}
function Nu(e, t) {
  if (gr === 1) for (let r = 0; r < t; r++) e[r].rv = 0;
  else for (let r = t - 1; r >= 0; r--) e[r].rv = Ed.pop();
}
function zu(e, t, r, n) {
  var i = e.deps, s = Bi - gr, a = e.dv;
  if ((e.f & 16384) !== 0) {
    $n(Xt);
    return;
  }
  if (Dr && Xt !== null && (e.f & 134217728) === 0 && ($n(Xt), Xt = null), (t & 2) !== 0 && Hr && !To) {
    $v(i, s, t, r, n);
    return;
  }
  if ((t & 2) !== 0 && Ge === null && jt !== null && jt.next !== null && zd(e, t), xt === null && Ge === null && a !== null && s === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var o = 0; o < s; o++) a[o] = i[o].wv;
    a.length !== s && (a.length = s), (t & 2) !== 0 && Nd(e, r, n), Dr && (e.ac || Xt) && Pd(e);
    return;
  }
  Lv(e, t, s, r, n);
}
function Nd(e, t, r) {
  if (ad && r) {
    e.dv = null, Ot(e, br);
    return;
  }
  var n = e.f & ~Rn;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Co(!0), n = r ? n | mn : n & ~mn), e.f = n, pa(e);
}
function Lv(e, t, r, n, i) {
  var s = Dv(t), a = e.deps, o = a, c = Nc();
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
    s || zd(h, t);
  }
  u.length !== r && (u.length = r);
  var m = s || Dd(e), w = wv() && (e.f & 512) !== 0, g = e.edges;
  if (s && g !== null) {
    if (xt !== null) {
      e.edges = g = g.slice();
      for (d of xt) Xi.call(g, d) || (g.push(d), w && (d.reactions ??= []).push(e));
    }
  } else if (!m && g === a) {
    if (g !== null) for (f = c; f < g.length; f++) ao(e, g[f]);
    if (w && xt !== null) for (d of xt) (d.reactions ??= []).push(e);
    e.edges = o;
  } else {
    var k = new Set(o);
    if (m) for (var A = jt; A !== null; A = A.next) for (d of A.records?.get(e)?.deps ?? []) k.add(d);
    var b = m ? Array.from(k) : o;
    for (d of g ?? []) k.delete(d) || ao(e, d);
    if (w) for (d of k) (d.reactions ??= []).push(e);
    e.edges = b;
  }
  if (s) {
    var S = It;
    (S.records ??= /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: u,
      v: n,
      e: i,
      wv: Rv(e, S, n, i),
      ac: Xt
    } : {
      deps: o,
      dv: u,
      ac: Xt
    });
  } else
    e.deps = o, e.dv = u, Dr && (e.ac || Xt) && Pd(e), (t & 2) !== 0 && (Nd(e, n, i), It?.records?.delete(e));
}
function zd(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = Dr ? e.ac : null, s = i !== null && Ce !== null && Ce.is_fork && !i.signal.aborted, a = jt; a !== null; a = a.next) a !== It && !a.records?.has(e) && (i === null || s || Dc(Ce, a)) && (n ??= {
      deps: e.deps,
      dv: r.slice(),
      v: e.v,
      wv: e.wv,
      e: (t & mn) !== 0
    }, (a.records ??= /* @__PURE__ */ new Map()).set(e, n));
    s && n !== void 0 && (n.ac = i, e.ac = null);
  }
}
function Rv(e, t, r, n) {
  return e.wv;
  if (!n) {
    var i;
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
}
function Cd(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | mn : r.f & ~mn) & ~Rn, pa(r);
  }
  Dr && $n(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function Dd(e) {
  for (var t = jt; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Fv(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || Dd(e))) {
    for (var n of t) (r === null || !Xi.call(r, n)) && ao(e, n);
    e.edges = r;
  }
}
function Ld(e, t) {
  var r = e.reactions ??= [];
  Xi.call(r, t) || r.push(t);
}
function ao(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Kp.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (xt === null || !Xi.call(xt, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, Mn?.delete(s)), s.v !== Ct && pa(s), Dr && Lc(s)) {
      zo(), Ot(s, br), s.dv = null;
      for (var a = jt; a !== null; a = a.next) a.records?.delete(s);
      Mn?.delete(s);
    }
    zm(s), Rc(s);
  }
}
function Rc(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) ao(e, t[r]);
}
function la(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    Ot(e, 0);
    var r = Le;
    Le = e;
    var n = null;
    if (0)
      var i, s;
    try {
      if ((t & 16777232) !== 0 ? xv(e) : Pc(e), wd(e), (e.f & 16384) !== 0) return;
      var a = Md(e);
      if (e.teardown = typeof a == "function" ? a : null, (t & 96) === 0 && (e.wv = aa), 0)
        for (var o of e.edges) ;
    } finally {
      Le = r;
    }
  }
}
async function Yt() {
  await Promise.resolve(), kc();
}
function l(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  Ev?.add(e);
  var i = null, s = !1;
  if (je !== null && !Jr && !(Le !== null && (Le.f & 16384) !== 0) && (Yr === null || !Yr.has(e))) {
    n = r && (e.f & 512) === 0 && (je.f & 512) !== 0;
    var a = je.deps;
    if ((je.f & 2097152) !== 0)
      e.rv < gr && (gr !== 1 && Ed.push(e.rv), e.rv = Bi++, xt !== null ? xt.push(e) : (a === null || a[e.rv - gr] !== e) && (xt = [e])), s = !0;
    else {
      i = je;
      var o = je.edges;
      (o === null || !Xi.call(o, e)) && (je.edges = o === null ? [e] : [...o, e]), Ld(e, je);
    }
  }
  if (0) {
    if (!Jr && It === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (je === null || (je.f & 2097152) === 0) && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var c;
    if (0 && !e.trace) {
      if (c)
        var u, f;
    }
  }
  if (Hr && !To) {
    var d = Fd(e);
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
      w && (Cn = 1, io = yc());
      try {
        Ge === null ? Xa(p) : h = Qa(p);
      } finally {
        w && Mv(), n && (id(p), Rd(p));
      }
    } else Ge === null ? Xa(p) : h = Qa(p);
    if (h !== void 0 && s) {
      var g = e.rv - gr, k = Zs ??= new Array(g + 1), A = k[g];
      A === void 0 ? k[g] = h.wv : A !== h.wv && (k[g] = -1);
    }
  } else Ge !== null && (h = Ge.get(e));
  if (i !== null && Hv(i, e, h === void 0 ? e.wv : h.wv), h !== void 0 && h !== e) {
    if (h.e) throw h.v;
    return h.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Hv(e, t, r) {
  var n = Td(e), i = n.deps;
  n.dv !== null && (i === null || !Xi.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function Rd(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Ld(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (id(t), Rd(t));
}
function $v(e, t, r, n, i) {
  for (var s = 0, a = Nc(), o = 0; o < t; o++) {
    var c = o < a ? e[o] : xt[o - a];
    s = Math.max(s, Hd(c));
  }
  xd = {
    v: n,
    wv: s,
    e: i,
    assigned: (r & Rn) !== 0
  };
}
function Fd(e) {
  var t = e.wv > No ? void 0 : Et?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (Et ?? eo()).derived_cache ??= /* @__PURE__ */ new Map(), i = n.get(r);
  if (i !== void 0) return i;
  var s = t ?? Ge?.get(r), a = s === void 0 ? (r.f & Rn) !== 0 : s.assigned, o = s === void 0 && !a ? r.dv : null, c = r.deps ?? [], u = a || o !== null, f = o?.length ?? c.length;
  s ??= {
    v: r.v,
    wv: r.wv,
    e: (r.f & mn) !== 0,
    assigned: (r.f & Rn) !== 0
  };
  for (var d = 0; u && d < f; d++) {
    var h = Hd(c[d]);
    u = o === null ? h <= s.wv : h === o[d];
  }
  return u ? i = s : (Io(r), i = xd, s.wv < i.wv && !s.e && !i.e && r.equals.call(s, i.v) && (i.wv = s.wv)), n.set(r, i), i;
}
function Hd(e) {
  return (Fd(e) ?? Ge?.get(e) ?? e).wv;
}
function Vn(e) {
  var t = Jr;
  try {
    return Jr = !0, e();
  } finally {
    Jr = t;
  }
}
var jv = [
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
], yA = [
  ...jv,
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
], Bv = ["touchstart", "touchmove"];
function Wv(e) {
  return Bv.includes(e);
}
var Uv = [
  "$state",
  "$state.raw",
  "$state.deep",
  "$derived",
  "$derived.deep",
  "$derived.by"
], kA = [
  ...Uv,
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
], Cs = /* @__PURE__ */ Symbol("events"), Za = /* @__PURE__ */ Symbol("propagation stopped at"), $d = /* @__PURE__ */ new Set(), Hl = /* @__PURE__ */ new Set();
function qs(e) {
  if (!Me) return;
  Ui(e, "onload"), Ui(e, "onerror");
  const t = e.__e;
  t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
    e.isConnected && uv(e, t);
  }));
}
function Zv(e, t, r, n = {}) {
  var i = oe != null;
  function s(...a) {
    if (i) return no(() => r?.apply(this, a));
    var o = a[0];
    if (n.capture || $l.call(t, o), n.capture || o[Za] !== t) return no(() => r?.call(this, o));
  }
  return vd(t, e, s, n), s;
}
function qt(e, t, r, n, i) {
  var s = {
    capture: n,
    passive: i
  }, a = Zv(e, t, r, s);
  oe == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Tc(() => {
    cv(t, e, a, s);
  });
}
function C(e, t, r) {
  (t[Cs] ??= {})[e] = r;
}
function Rt(e) {
  for (var t = 0; t < e.length; t++) $d.add(e[t]);
  for (var r of Hl) r(e);
}
var Na = /* @__PURE__ */ new Map();
function qv(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if (!t.has(s)) {
        t.add(s);
        var a = Wv(s);
        for (const u of [e, document]) {
          var o = Na.get(u);
          o === void 0 && (o = /* @__PURE__ */ new Map(), Na.set(u, o));
          var c = o.get(s);
          c === void 0 ? (u.addEventListener(s, $l, { passive: a }), o.set(s, 1)) : o.set(s, c + 1);
        }
      }
    }
  };
  return r(xo($d)), Hl.add(r), () => {
    for (var n of t) for (const a of [e, document]) {
      var i = Na.get(a), s = i.get(n);
      --s == 0 ? (a.removeEventListener(n, $l), i.delete(n), i.size === 0 && Na.delete(a)) : i.set(n, s);
    }
    Hl.delete(r);
  };
}
var rl = null, nl = !1;
function $l(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[Za] === t)) {
    r || delete e[Za];
    var n = t.ownerDocument, i = e.type, s = e.composedPath?.() || [], a = s[0] || e.target;
    rl = e, nl || (nl = !0, setTimeout(() => {
      nl = !1, rl = null;
    }));
    var o = 0, c = rl === e && e[Cs];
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
      fc(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || n;
        }
      });
      var d = je, h = Le;
      _r(null), Xr(null);
      try {
        for (var p, m = []; a !== null && a !== t; ) {
          try {
            var w = a[Cs]?.[i];
            w != null && (!a.disabled || e.target === a) && w.call(a, e);
          } catch (g) {
            p ? m.push(g) : p = g;
          }
          if (e.cancelBubble) {
            r || (e[Za] = t);
            break;
          }
          o++, a = o < s.length ? s[o] : null;
        }
        if (p) {
          for (let g of m) queueMicrotask(() => {
            throw g;
          });
          throw p;
        }
      } finally {
        a = null, e[Cs] = t, delete e.currentTarget, _r(d), Xr(h);
      }
    }
  }
}
var Gv = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Vv(e) {
  return Gv?.createHTML(e) ?? e;
}
function Kv(e) {
  var t = hd("template");
  return ov(t, Vv(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Ln(e, t) {
  var r = Le;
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
      return Ln(Be, null), Be;
    n === void 0 && (n = Kv(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ gn(n)));
    var s = lv(n, !0);
    return r ? Ln(/* @__PURE__ */ gn(s), pd(s)) : Ln(s, s), s;
  };
}
function Pr(e = "") {
  if (!Me) {
    var t = Qm(e + "");
    return Ln(t, t), t;
  }
  var r = Be;
  return Fr(r) !== 3 ? (Gn(r, r = sa()), Gt(r)) : Oo(r), Ln(r, r), r;
}
function zr() {
  if (Me)
    return Ln(Be, null), Be;
  var e = bi(), t = ev(""), r = wi();
  return Cr(e, t), Cr(e, r), Ln(t, r), e;
}
function D(e, t) {
  if (Me) {
    var r = Le;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = Be), ha();
    return;
  }
  e !== null && Gn(e, t);
}
var Jv = Ao | Qi, Cu = !1, Yv = class {
  parent;
  is_pending = !1;
  transform_error;
  #t;
  #r = Me ? Be : null;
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
    }, this.parent = Le.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), this.#i = ma(() => {
      if (Me) {
        const i = mc(this.#r);
        ha();
        const s = !1;
        if (i.startsWith("[?")) {
          const a = JSON.parse(i.slice(2));
          this.#d(a);
        } else s ? this.#b() : this.#w();
      } else this.#v();
    }, Jv), Me && (this.#t = Be);
  }
  #w() {
    var e = Me;
    try {
      this.#s = cr(() => this.#a(this.#t));
    } catch (t) {
      e && Kr(!0), this.error(t);
    }
  }
  #d(e) {
    const t = this.#e.failed, { reset: r, invoke_onerror: n } = this.#m(e);
    fn(n), t && (this.#o = cr(() => {
      t(this.#t, () => e, () => r);
    }));
  }
  #m(e) {
    var t = !1, r = !1;
    const n = () => {
      if (!this.#c()) {
        if (t) {
          lm();
          return;
        }
        t = !0, r && _m(), this.#o !== null && Zi(this.#o, () => {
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
            qr(s, this.#i && this.#i.parent);
          }
      }
    };
  }
  #c() {
    return (this.#i.f & (Vf | El)) !== 0;
  }
  #b() {
    const e = this.#e.pending;
  }
  #v() {
    try {
      this.local_pending_count = 0, this.#s = cr(() => {
        this.#a(this.#t);
      });
      const r = void 0;
      var e = pn.ensure();
      if (r && !this.is_ready(e)) {
        this.is_pending = !0;
        var t = this.#l = bi();
        Mc(this.#s, t), this.#n = cr(() => r(this.#t)), Dm.add(this);
      }
    } catch (r) {
      this.error(r);
    }
  }
  defer_effect(e) {
    this.#f.push(e);
  }
  #p(e) {
    var t = Le, r = je, n = Lt;
    Xr(this.#i), _r(this.#i), Wi(this.#i.ctx);
    var i = null;
    try {
      return pn.ensure().with_view(e);
    } finally {
      Xr(t), _r(r), Wi(n);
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
      Gn(this.#t, this.#l), this.#l = null;
    }
  }
  queue_effects(e) {
    for (const t of this.#f)
      Ot(t, br), e.push(t);
    this.#f.length = 0;
  }
  update_effect_pending(e) {
  }
  error(e) {
    if (e === Fn || !Cu || !this.#e.onerror && !this.#e.failed) throw e;
    this.#_(e);
  }
  #_(e) {
    if (!Cu) return;
    this.#s && (Vt(this.#s), this.#s = null), this.#n && (Vt(this.#n), this.#n = null), this.#o && (Vt(this.#o), this.#o = null), Me && (Gt(this.#r), vn(), Gt(Ya()));
    let t = this.#e.failed;
    const r = (n) => {
      if (this.#c()) return;
      const { reset: i, invoke_onerror: s } = this.#m(n);
      s(), t && !this.#c() && (this.#o = this.#p(() => {
        try {
          return cr(() => {
            var a = Le;
            a.b = this, a.f |= 128, t(this.#t, () => n, () => i);
          });
        } catch (a) {
          return qr(a, this.#i.parent), null;
        }
      }));
    };
    fn(() => {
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
}, Du = !0;
function F(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[Ol] ??= xi(e)) && (e[Ol] = r, iv(e, `${r}`));
}
function Fc(e, t) {
  return jd(e, t);
}
function Xv(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = Me, i = Be;
  try {
    for (var s = /* @__PURE__ */ gn(r); s && (Fr(s) !== 8 || xi(s) !== "["); ) s = /* @__PURE__ */ en(s);
    if (!s) throw Fn;
    Kr(!0), Gt(s);
    const a = jd(e, {
      ...t,
      anchor: s
    });
    return Kr(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== Fn && console.warn("Failed to hydrate: ", a), t.recover === !1 && mm(), Sc(r), Kr(!1), Fc(e, t);
  } finally {
    Kr(n), Gt(i);
  }
}
function jd(e, t) {
  var r = void 0, n = pc;
  Ja(!1);
  try {
    return Qv(e, t);
  } finally {
    Ja(n);
  }
}
function Qv(e, { target: t, anchor: r, props: n = {}, events: i, context: s, intro: a = !0, transformError: o, renderer: c }) {
  var u = void 0, f = yv(() => {
    var d = r ?? Cr(t, wi());
    new Yv(d, { pending: () => {
    } }, (p) => {
      ht({});
      var m = Lt;
      if (s && (m.c = s), i && (n.$$events = i), Me && Ln(p, null), Du = a, u = e(p, n) || wc(), Du = !0, Me && (Le.nodes.end = Be, Be === null || Fr(Be) !== 8 || xi(Be) !== "]"))
        throw Eo(), Fn;
      pt();
    }, o);
    var h = c ? null : qv(t);
    return () => {
      if (h?.(), d !== r) {
        var p = md(d);
        p && nv(p, d);
      }
    };
  });
  return jl.set(u, f), u;
}
var jl = /* @__PURE__ */ new WeakMap();
function Bd(e, t) {
  const r = jl.get(e);
  return r ? (jl.delete(e), r(t)) : Promise.resolve();
}
var Wd = class {
  anchor;
  #t = /* @__PURE__ */ new Map();
  #r = /* @__PURE__ */ new Map();
  #e = /* @__PURE__ */ new Map();
  #a = /* @__PURE__ */ new Set();
  #i = !0;
  #s = null;
  #n = null;
  constructor(e, t = !0) {
    this.anchor = e, this.#i = t, this.#s = oe;
  }
  #o(e, t) {
    if (this.#t.has(t)) {
      if (e && t.is_skipped(e)) {
        Ot(e, br), this.#l(t);
        return;
      }
      var r = null, n = this.#t.get(t), i = this.#r.get(n);
      if (i)
        zn(i), this.#a.delete(n);
      else {
        var s = this.#e.get(n);
        s && (this.#r.set(n, s.effect), this.#e.delete(n), Ec(pd(s.fragment)), Gn(this.anchor, s.fragment), i = s.effect, i.f &= ~hn, zn(i));
      }
      this.#l(t);
      for (const [a, o] of this.#r) {
        if (a === n || this.#a.has(a)) continue;
        const c = () => {
          if (Array.from(this.#t.values()).includes(a)) {
            var u = bi();
            Mc(o, u), o.f |= hn, zn(o), Cr(u, wi()), this.#e.set(a, {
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
    var r = Ce, n = dd();
    if (t && !this.#r.has(e) && !this.#e.has(e))
      if (n) {
        var i = bi(), s = wi();
        Cr(i, s);
        var a = cr(() => t(s));
        a.f |= hn, r.unskip_new_effect(a), this.#e.set(e, {
          effect: a,
          fragment: i
        });
      } else this.#r.set(e, cr(() => t(this.anchor)));
    if (this.#t.set(r, e), Me && (this.anchor = Be), n) {
      for (const [c, u] of this.#r) c === e ? r.unskip_effect(u) : r.skip_effect(u);
      for (const [c, u] of this.#e) c === e ? r.unskip_effect(u.effect) : r.skip_effect(u.effect);
      this.#n ??= this.#o.bind(this, Le), r.oncommit(this.#n), r.ondiscard(this.#l);
    } else if (this.#o(null, r), r !== null && r.has_skipped_branches) {
      var o = this.#r.get(e);
      o !== void 0 && r.unskip_effect(o);
    }
  }
};
function fe(e, t, r = !1) {
  var n;
  Me && (n = Be, ha());
  var i = new Wd(e);
  function s(a, o) {
    if (Me) {
      var c = mc(n);
      if (a !== parseInt(c.substring(1))) {
        var u = Ya();
        Gt(u), i.anchor = u, Kr(!1), i.ensure(a, o), Kr(!0);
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
  }, r ? Ao : 0);
}
var eg = /* @__PURE__ */ Symbol("NaN");
function tg(e, t, r) {
  Me && ha();
  var n = new Wd(e), i = !es();
  ma(() => {
    var s = t();
    s !== s && (s = eg), i && s !== null && typeof s == "object" && (s = {}), n.ensure(s, r);
  });
}
function Zt(e) {
  return typeof e == "object" ? rg(e) : e ?? "";
}
var oo = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function rg(e) {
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
      } else if (da(a)) for (var c = 0; c < a.length; c++) s(a[c]);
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
function ng(e, t) {
  for (var r = 0; (r = e.indexOf(t, r)) >= 0; ) {
    var n = r + t.length;
    if ((r === 0 || oo.test(e[r - 1])) && (n === e.length || oo.test(e[n]))) {
      if (n === e.length) return e.substring(0, r - 1);
      e = e.substring(0, r) + e.substring(n + 1);
    } else r = n;
  }
  return e;
}
function ig(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r)
    for (var i of Object.keys(r)) r[i] ? n = n ? n + " " + i : i : n.length && (n = ng(n, i));
  return n === "" ? null : n;
}
function Lu(e, t = !1) {
  var r = t ? " !important;" : ";", n = "";
  for (var i of Object.keys(e)) {
    var s = e[i];
    s != null && s !== "" && (n += " " + i + ": " + s + r);
  }
  return n;
}
function il(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function sg(e, t) {
  if (t) {
    var r = "", n, i;
    if (Array.isArray(t) ? (n = t[0], i = t[1]) : n = t, e) {
      e = String(e).trim();
      var s = !1, a = 0, o = [];
      n && o.push(...Object.keys(n).map(il)), i && o.push(...Object.keys(i).map(il));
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
        } else h === '"' || h === "'" ? s = h : h === "(" ? a++ : h === ")" ? a-- : a === 0 && (h === ":" && f === null ? f = il((u + e.slice(c, d)).trim()) : (h === ";" || d === m) && (f !== null && !o.includes(f) && (u += e.slice(c, d), r += " " + u.trim() + ";"), c = d + 1, u = "", f = null));
      }
    }
    return n && (r += Lu(n)), i && (r += Lu(i, !0)), r = r.trim(), r === "" ? null : r;
  }
  return e == null ? null : String(e);
}
function qi(e, t) {
  return t;
}
function ag(e, t, r) {
  for (var n = [], i = t.length, s, a = 0; a < i; a++) {
    let f = t[a];
    Zi(f, () => {
      if (s) {
        if (s.pending.delete(f), s.done.add(f), s.pending.size === 0) {
          var d = e.outrogroups;
          Bl(e, xo(s.done)), d.delete(s), d.size === 0 && (e.outrogroups = null);
        }
      } else n.push(f);
    }, !1);
  }
  if (n.length === i) {
    var o = r !== null && e.pending.size === 0;
    if (o) {
      var c = r, u = md(c);
      Sc(u), Cr(u, c), e.items.clear();
    }
    Bl(e, t, !o);
  } else {
    s = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const f of n) s.pending.delete(f);
    (e.outrogroups ??= /* @__PURE__ */ new Set()).add(s);
  }
}
function Ud(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values()) for (const n of r) t.add(e.items.get(n).e);
  return t;
}
function Bl(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? Ud(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (n?.has(s)) {
      s.f |= hn;
      const a = bi();
      Mc(s, a), zn(s), s !== e.effect.last && (Or(e, s.prev, s.next), Or(e, e.effect.last, s), Or(e, s, null));
    } else Vt(t[i], r);
  }
}
function og(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var Ru = /* @__PURE__ */ new WeakMap(), Fu = {};
function Hu() {
  var e = Ru.get(oe ?? Fu);
  if (e) return e;
  var t = wi();
  if (oe) {
    var r = bi();
    Cr(r, t);
  }
  return Ru.set(oe ?? Fu, t), t;
}
function qe(e, t, r, n, i, s = null) {
  var a = e, o = /* @__PURE__ */ new Map(), c = (t & 4) !== 0, u = oe;
  if (c) {
    var f = e;
    a = Me ? Gt(/* @__PURE__ */ gn(f)) : Cr(f, wi());
  }
  Me && ha();
  var d = null, h = /* @__PURE__ */ bc(() => {
    var b = r();
    return da(b) ? b : b == null ? [] : xo(b);
  }), p = /* @__PURE__ */ new Map(), m = 0;
  function w(b) {
    if ((A.effect.f & 16384) === 0) {
      var S = null;
      if (A.pending.delete(b), m !== 1) {
        var y = l(h);
        A.fallback = d, lg(A, y, a, t, n), d !== null && (y.length === 0 ? (d.f & 268435456) === 0 ? zn(d) : (d.f ^= hn, Ds(d, null, a)) : Zi(d, () => {
          d = null;
        })), k();
      }
    }
  }
  function g(b) {
    A.pending.delete(b), (A.effect.f & 16384) === 0 && k();
  }
  function k() {
    for (var b, S = A.effect.last; S !== null; ) {
      var y = S.prev;
      if ((S.f & 32) !== 0 && S !== d) {
        if ((S.f & 268435456) === 0) break;
        b ??= Ud(A), !b.has(S) && !og(A, S) && Vt(S);
      }
      S = y;
    }
  }
  var A = {
    effect: ma(() => {
      var b = ++m === 1, S = l(h), y = S.length;
      let O = !1;
      Me && mc(a) === "[!" != (y === 0) && (a = Ya(), Gt(a), Kr(!1), O = !0);
      for (var E = /* @__PURE__ */ new Set(), L = Ce, z = dd() || !1, $ = 0; $ < y; $ += 1) {
        Me && Fr(Be) === 8 && xi(Be) === "]" && (a = Be, O = !0, Kr(!1));
        var q = S[$], le = n(q, $);
        if (0)
          var ae;
        var B = b ? null : o.get(le);
        B ? (B.v && ia(B.v, q), B.i && ia(B.i, $), z && L.unskip_effect(B.e)) : (B = cg(o, b ? a : Hu(), q, le, $, i, t, r), b || (B.e.f |= hn), z && L.unskip_new_effect(B.e), o.set(le, B)), E.add(le);
      }
      if (y === 0 && s && !d && (b ? d = cr(() => s(a)) : (d = cr(() => s(Hu())), d.f |= hn, z && L.unskip_new_effect(d))), z && d !== null && (y === 0 ? L.unskip_effect(d) : L.skip_effect(d)), y > E.size && um({
        a: "",
        b: "",
        value: ""
      }), Me && y > 0 && Gt(Ya()), !b || z) {
        if (p.set(L, E), z) {
          if (o.size !== E.size)
            for (const [te, ge] of o) E.has(te) || L.skip_effect(ge.e);
          L.oncommit(w), L.ondiscard(g);
        } else if (w(L), L !== null && L.has_skipped_branches) {
          for (const te of E) {
            var ee = o.get(te);
            ee !== void 0 && L.unskip_effect(ee.e);
          }
          y === 0 && d !== null && L.unskip_effect(d);
        }
      }
      O && Kr(!0), l(h);
    }),
    flags: t,
    items: o,
    pending: p,
    outrogroups: null,
    fallback: d
  };
  Me && (a = Be);
}
function Ps(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function lg(e, t, r, n, i) {
  var s = (n & 8) !== 0, a = t.length, o = e.items, c = Ps(e.effect.first), u, f = null, d, h = [], p = [], m, w, g, k;
  if (s) for (k = 0; k < a; k += 1)
    m = t[k], w = i(m, k), g = o.get(w).e, (g.f & 268435456) === 0 && (g.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(g));
  for (k = 0; k < a; k += 1) {
    if (m = t[k], w = i(m, k), g = o.get(w).e, e.outrogroups !== null) for (const q of e.outrogroups)
      q.pending.delete(g), q.done.delete(g);
    if ((g.f & 8192) !== 0 && (zn(g), s && (g.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & 268435456) !== 0)
      if (g.f ^= hn, s && g.nodes?.a?.unfix(), g === c)
        Ds(g, null, r), zn(g);
      else {
        var A = f ? f.next : c;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), Or(e, f, g), Or(e, g, A), Ds(g, A, r), zn(g), f = g, h = [], p = [], c = Ps(f.next);
        continue;
      }
    if (g !== c) {
      if (u !== void 0 && u.has(g)) {
        if (h.length < p.length) {
          var b = p[0], S;
          f = b.prev;
          var y = h[0], O = h[h.length - 1];
          for (S = 0; S < h.length; S += 1) Ds(h[S], b, r);
          for (S = 0; S < p.length; S += 1) u.delete(p[S]);
          Or(e, y.prev, O.next), Or(e, f, y), Or(e, O, b), c = b, f = O, k -= 1, h = [], p = [];
        } else
          u.delete(g), Ds(g, c, r), Or(e, g.prev, g.next), Or(e, g, f === null ? e.effect.first : f.next), Or(e, f, g), f = g;
        continue;
      }
      for (h = [], p = []; c !== null && c !== g; )
        (u ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = Ps(c.next);
      if (c === null) continue;
    }
    (g.f & 268435456) === 0 && h.push(g), f = g, c = Ps(g.next);
  }
  if (e.outrogroups !== null) {
    for (const q of e.outrogroups) q.pending.size === 0 && (Bl(e, xo(q.done)), e.outrogroups?.delete(q));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var E = [];
    if (u !== void 0)
      for (g of u) (g.f & 8192) === 0 && E.push(g);
    for (; c !== null; )
      (c.f & 268443648) === 0 && c !== e.fallback && E.push(c), c = Ps(c.next);
    var L = E.length;
    if (L > 0) {
      var z = (n & 4) !== 0 && a === 0 ? r : null;
      if (s) {
        for (k = 0; k < L; k += 1) {
          var $ = E[k].nodes?.a;
          $?.measure(), $?.capture_size();
        }
        for (k = 0; k < L; k += 1) E[k].nodes?.a?.set_position();
        for (k = 0; k < L; k += 1) E[k].nodes?.a?.set_transform();
      }
      ag(e, E, z);
    }
  }
  s && fn(() => {
    if (d !== void 0)
      for (g of d) g.nodes?.a?.apply();
  });
}
function cg(e, t, r, n, i, s, a, o) {
  var c = (a & 1) !== 0 ? (a & 16) === 0 ? /* @__PURE__ */ ld(r, !1, !1) : na(r) : null, u = (a & 2) !== 0 ? na(i) : null;
  return {
    v: c,
    i: u,
    e: cr(() => (s(t, c ?? r, u ?? i, o), () => {
      e.delete(n);
    }))
  };
}
function Ds(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, s = t && (t.f & 268435456) === 0 ? t.nodes.start : r; n !== null; ) {
      var a = /* @__PURE__ */ en(n);
      if (Gn(s, n), n === i) return;
      n = a;
    }
}
function Or(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Ue(e, t, r, n, i, s) {
  var a = e[Il];
  if (Me || a !== r || a === void 0) {
    var o = ig(r, n, s);
    (!Me || o !== Po(e, "class")) && (o == null ? Ui(e, "class") : t ? e.className = o : xc(e, "class", o)), e[Il] = r;
  } else if (s && i !== s) for (var c in s) {
    var u = !!s[c];
    (i == null || u !== !!i[c]) && pv(e, c, u);
  }
  return s;
}
function sl(e, t = {}, r, n) {
  for (var i in r) {
    var s = r[i];
    t[i] !== s && (r[i] == null ? dv(e, i) : fv(e, i, s, n));
  }
}
function jn(e, t, r, n) {
  var i = e[Tl];
  if (Me || i !== t) {
    var s = sg(t, n);
    (!Me || s !== Po(e, "style")) && (s == null ? Ui(e, "style") : hv(e, s)), e[Tl] = t;
  } else n && (Array.isArray(n) ? (sl(e, r?.[0], n[0]), sl(e, r?.[1], n[1], "important")) : sl(e, r, n));
  return n;
}
function ug(e, t) {
  if (oe) {
    Ic(oe, e, "selected", t);
    return;
  }
  t ? Rl(e, "selected") || xc(e, "selected", "") : Ui(e, "selected");
}
function fg(e, t) {
  var r = e.__defaultValue, n = e.multiple, i = n ? r ?? [] : null;
  if (!(n && !da(i))) {
    var s = e.selectedIndex, a = t && n ? new Set(e.selectedOptions) : null;
    for (var o of e.options) {
      var c = Wl(o);
      ug(o, n ? Sd(i, c) : cd(c, r));
    }
    if (t)
      if (a !== null) for (o of e.options) {
        var u = a.has(o);
        o.selected !== u && (o.selected = u);
      }
      else e.selectedIndex !== s && (e.selectedIndex = s);
  }
}
function Fi(e, t, r = !1) {
  if (e.multiple) {
    if (t == null) return;
    if (!da(t)) return om();
    for (var n of e.options) n.selected = Sd(t, Wl(n));
    return;
  }
  for (n of e.options) {
    var i = Wl(n);
    if (cd(i, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Ms(e) {
  var t = new MutationObserver((r) => {
    r.every(dg) || ("__defaultValue" in e && fg(e, !1), "__value" in e && Fi(e, e.__value));
  });
  t.observe(e, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["value"]
  }), Tc(() => {
    t.disconnect();
  });
}
function Wl(e) {
  return "__value" in e ? e.__value : e.value;
}
function dg(e) {
  if (e.target.closest("selectedcontent") !== null) return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((r) => r.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
var hg = /* @__PURE__ */ Symbol("is custom element"), pg = /* @__PURE__ */ Symbol("is html"), mg = im ? "link" : "LINK";
function Je(e) {
  if (Me) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, Rl(e, "value")) {
          var n = e.value;
          X(e, "value", null), e.value = n;
        }
        if (Rl(e, "checked")) {
          var i = e.checked;
          X(e, "checked", null), e.checked = i;
        }
      }
    };
    e[$s] = r, fn(r), kd();
  }
}
function Ls(e, t) {
  var r = Hc(e);
  r.value === (r.value = t ?? void 0) || oe == null && typeof t == "string" && e.value === t || sv(e, t);
}
function ar(e, t) {
  var r = Hc(e);
  r.checked !== (r.checked = t ?? void 0) && av(e, t);
}
function X(e, t, r, n) {
  var i = Hc(e);
  if (Me && (i[t] = Po(e, t), t === "src" || t === "srcset" || t === "href" && Ac(e) === mg)) {
    n || void 0;
    return;
  }
  var s = i[t];
  s !== (i[t] = r) && (r == null ? Ui(e, t) : typeof r != "string" && gg(e).has(t) ? e[t] = r : Me && (typeof r == "number" || typeof r == "boolean") && s === String(r) || xc(e, t, r));
}
function Hc(e) {
  return e[Xf] ??= {
    [hg]: Ac(e).includes("-"),
    [pg]: oe == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var $u = /* @__PURE__ */ new Map(), vg = /* @__PURE__ */ new Set();
function gg(e) {
  if (oe) return vg;
  var t = Po(e, "is"), r = t || Ac(e), n = $u.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && $u.set(r, n);
  for (var i, s = e, a = Element.prototype; a !== s; ) {
    i = Jp(s);
    for (var o in i) i[o].set && o !== "innerHTML" && o !== "textContent" && o !== "innerText" && n.add(o);
    s = qf(s);
  }
  return n;
}
function Qt(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  Tv(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = al(e) ? ol(s) : s, r(s), Ce !== null && n.add(Ce), await Yt(), s !== (s = t())) {
      var a = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = s ?? "", o !== null) {
        var u = e.value.length;
        a === o && o === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = a, e.selectionEnd = Math.min(o, u));
      }
    }
  }), (Me && e.defaultValue !== e.value || Vn(t) == null && e.value) && (r(al(e) ? ol(e.value) : e.value), Ce !== null && n.add(Ce)), Oc(() => {
    var i = t();
    e === document.activeElement && n.has(It) || al(e) && i === ol(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function al(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function ol(e) {
  return e === "" ? null : +e;
}
function ll(e, t) {
  return e === t || e?.[di] === t;
}
function it(e = wc(), t, r, n) {
  var i = Lt.r, s = Le;
  return kv(() => {
    var a, o;
    return Oc(() => {
      a = o, o = n?.() || [], Vn(() => {
        ll(r(...o), e) || (t(e, ...o), a && ll(r(...a), e) && t(null, ...a));
      });
    }), () => {
      let c = s;
      for (; c !== i && c.parent !== null && c.parent.f & 33554432; ) c = c.parent;
      const u = () => {
        o && ll(r(...o), e) && t(null, ...o);
      }, f = c.teardown;
      c.teardown = () => {
        u(), f?.();
      };
    };
  }), e;
}
var za = !1;
function wg(e) {
  var t = za;
  try {
    return za = !1, [e(), za];
  } finally {
    za = t;
  }
}
function bn(e, t, r, n) {
  var i = !0, s = (r & 8) !== 0, a = (r & 16) !== 0, o = n, c = !0, u = void 0, f = () => a && i ? (u ??= /* @__PURE__ */ ra(n), l(u)) : (c && (c = !1, o = a ? Vn(n) : n), o);
  let d;
  if (s) {
    var h = di in e || Yf in e;
    d = Ur(e, t)?.set ?? (h && t in e ? (b) => e[t] = b : void 0);
  }
  var p, m = !1;
  s ? [p, m] = wg(() => e[t]) : p = e[t], p === void 0 && n !== void 0 && (p = f(), d && (i && vm({ key: t }), d(p)));
  var w;
  if (i ? w = () => {
    var b = e[t];
    return b === void 0 ? f() : (c = !0, b);
  } : w = () => {
    var b = e[t];
    return b !== void 0 && (o = void 0), b === void 0 ? o : b;
  }, i && (r & 4) === 0) return w;
  if (d) {
    var g = e.$$legacy;
    return (function(b, S) {
      return arguments.length > 0 ? ((!i || !S || g || m) && d(S ? w() : b), b) : w();
    });
  }
  var k = ((r & 1) !== 0 ? ra : bc)(w);
  s && l(k);
  var A = Le;
  return (function(b, S) {
    if (arguments.length > 0) {
      const y = S ? l(k) : i && s ? $e(b) : b;
      return _(k, y), o !== void 0 && (o = y), b;
    }
    return (A.f & 16384) !== 0 ? k.v : l(k);
  });
}
function bg(e) {
  return new _g(e);
}
var _g = class {
  #t;
  #r;
  constructor(e) {
    var t = /* @__PURE__ */ new Map(), r = (s, a) => {
      var o = /* @__PURE__ */ ld(a, !1, !1);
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
        return a === Yf ? !0 : (l(t.get(a) ?? r(a, Reflect.get(s, a))), Reflect.has(s, a));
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
    this.#r = e.hydrate ? Xv(e.component, i) : Fc(e.component, i), (!e?.props?.$$host || e.sync === !1) && kc(), this.#t = n.$$events;
    for (const s of Object.keys(this.#r))
      s === "$set" || s === "$destroy" || s === "$on" || fc(this, s, {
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
      Bd(this.#r);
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
}, yg;
typeof HTMLElement == "function" && (yg = class extends HTMLElement {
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
          const s = hd("slot");
          n !== "default" && (s.name = n), D(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = kg(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = cl(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = bg({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = _v(() => {
        Oc(() => {
          this.$$r = !0;
          for (const n of wu(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const i = cl(n, this.$$d[n], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = cl(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return wu(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function cl(e, t, r, n) {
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
function kg(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
function er(e) {
  Lt === null && vc({ name: "onMount" }), Bt(() => {
    const t = Vn(e);
    if (typeof t == "function") return t;
  });
}
function Ai(e) {
  Lt === null && vc({ name: "onDestroy" }), er(() => () => Vn(e));
}
Xm();
typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
var Sg = /* @__PURE__ */ Symbol("hummingos-desktop-controller");
function xg(e) {
  Am(Sg, e);
}
var ul = "accounts";
function Ag() {
  const e = globalThis.crypto;
  return e?.randomUUID ? "acc-" + e.randomUUID() : "acc-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}
function Rs(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 40);
}
function Zd(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 80) || void 0;
}
function Eg() {
  const e = /* @__PURE__ */ new Uint8Array(16);
  try {
    globalThis.crypto?.getRandomValues?.(e);
  } catch {
  }
  for (let t = 0; t < e.length; t += 1) e[t] || (e[t] = Math.floor(Math.random() * 256));
  return Array.from(e).map((t) => t.toString(16).padStart(2, "0")).join("");
}
function ju(e, t) {
  const r = t + ":" + e;
  let n = 3735928559 ^ r.length, i = 1103547991 ^ r.length;
  for (let s = 0; s < r.length; s += 1) {
    const a = r.charCodeAt(s);
    n = Math.imul(n ^ a, 2654435761), i = Math.imul(i ^ a, 1597334677);
  }
  return n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(i ^ i >>> 13, 3266489909), i = Math.imul(i ^ i >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909), (i >>> 0).toString(16).padStart(8, "0") + (n >>> 0).toString(16).padStart(8, "0");
}
function Ig(e) {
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
    passwordHint: Zd(t.passwordHint)
  };
}
var Tg = class {
  storage;
  accounts = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.accounts = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(ul);
      this.accounts = e.map(Ig).filter((t) => !!t);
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
    return !e?.passwordHash || !e.passwordSalt ? !1 : ju(String(t || ""), e.passwordSalt) === e.passwordHash;
  }
  async persist(e) {
    if (!this.storage?.storePut) throw new Error("Account storage is not available.");
    await this.storage.storePut(ul, e);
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
      id: Ag(),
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
    const i = Eg();
    return this.persist({
      ...n,
      passwordSalt: i,
      passwordHash: ju(String(t || ""), i),
      passwordHint: Zd(r),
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
    this.storage?.storeDelete && await this.storage.storeDelete(ul, e), this.accounts = this.accounts.filter((t) => t.id !== e);
  }
};
function Og(e) {
  return new Promise((t, r) => {
    const n = new FileReader();
    n.onload = () => t(String(n.result || "")), n.onerror = () => r(n.error || /* @__PURE__ */ new Error("Could not read the picture.")), n.readAsDataURL(e);
  });
}
async function Pg(e) {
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
function fl(e, t, r) {
  return new Promise((n) => e.toBlob((i) => n(i), t, r));
}
async function Mg(e, t = {}) {
  const r = Math.max(32, Math.min(512, Math.round(t.size || 256))), n = t.maxBytes || 12582912;
  if (!e || !e.size) throw new Error("Choose a picture file first.");
  if (e.type && !/^image\//i.test(e.type)) throw new Error("Choose an image file (PNG, JPEG, WebP, GIF or SVG).");
  if (e.size > n) throw new Error(`The picture is larger than ${Math.round(n / 1048576)} MB. Choose a smaller image.`);
  const i = await Pg(e);
  try {
    if (!i.width || !i.height) throw new Error("The picture has no visible size.");
    const s = document.createElement("canvas");
    s.width = r, s.height = r;
    const a = s.getContext("2d");
    if (!a) throw new Error("This browser cannot resize pictures.");
    const o = Math.min(i.width, i.height), c = Math.max(0, Math.floor((i.width - o) / 2)), u = Math.max(0, Math.floor((i.height - o) / 2));
    a.imageSmoothingEnabled = !0, a.imageSmoothingQuality = "high", a.drawImage(i.image, c, u, o, o, 0, 0, r, r);
    let f = await fl(s, "image/webp", 0.86), d = "image/webp";
    if (f || (a.globalCompositeOperation = "destination-over", a.fillStyle = "#ffffff", a.fillRect(0, 0, r, r), f = await fl(s, "image/jpeg", 0.86), d = "image/jpeg"), !f) throw new Error("The picture could not be saved.");
    if (f.size > 524288 && (f = await fl(s, d === "image/webp" ? "image/webp" : "image/jpeg", 0.65), !f))
      throw new Error("The picture could not be saved.");
    const h = await Og(f);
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
var ie = class extends Error {
  code;
  details;
  constructor(e, t, r) {
    super(t), this.name = "HmngError", this.code = e, this.details = r;
  }
};
function Ng(e) {
  return !!(e && typeof e == "object" && e.name === "HmngError");
}
function qd(e) {
  return e instanceof Error ? e.message : String(e);
}
function Ul(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, n]) => t.indexOf(+r) === -1).map(([r, n]) => n);
}
function Bu(e, t = "|") {
  return e.map((r) => Xd(r)).join(t);
}
function Zl(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
var zg = class {
  constructor(e) {
    this._getter = e, this._value = void 0;
  }
  get value() {
    const e = this._getter;
    return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
  }
};
function $c(e) {
  return new zg(e);
}
function Cg(e) {
  return e == null;
}
function jc(e) {
  const t = e.startsWith("^") ? 1 : 0, r = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, r);
}
function Dg(e, t) {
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
function Gd(e) {
  const t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function wn(e) {
  return Gd(e._zod.def) ?? e._zod.def.shape;
}
function Vd(e, t, r) {
  Object.defineProperty(e, t, {
    get() {
      const n = r();
      return Kn(this, t, n), n;
    },
    enumerable: !0,
    configurable: !0
  });
}
function Kd(e, t, r) {
  t in e ? Kn(e, t, r) : e[t] = r;
}
function _i(e, t, r, n) {
  const i = wn(t);
  for (const s of r) {
    const a = Object.getOwnPropertyDescriptor(i, s);
    a.enumerable && (a.get ? Vd(e, s, () => {
      const o = t._zod.def.shape[s];
      return n ? n(o, s) : o;
    }) : Kd(e, s, n ? n(a.value, s) : a.value));
  }
}
function Lg(e, t) {
  for (const r of Reflect.ownKeys(t)) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.enumerable && (n.get ? Vd(e, r, () => t[r]) : Kd(e, r, n.value));
  }
}
function ur(...e) {
  const t = {};
  for (const r of e) {
    const n = Object.getOwnPropertyDescriptors(r);
    Object.assign(t, n);
  }
  return Object.defineProperties({}, t);
}
function Rg(e) {
  return JSON.stringify(e);
}
function Fg(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var Jd = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function lo(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
var Hg = /* @__PURE__ */ $c(() => {
  if (Lr.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
  try {
    return new Function(""), !0;
  } catch {
    return !1;
  }
});
function Gi(e) {
  if (lo(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  const r = t.prototype;
  return !(lo(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
function Yd(e) {
  return Gi(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var $g = /* @__PURE__ */ new Set([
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
function Xd(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function jg(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var Qd = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, Bg = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function Wg(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const i = {};
  return _i(i, e, Lo(e, t)), Jn(e, ur(r, {
    shape: i,
    checks: []
  }));
}
function Lo(e, t) {
  const r = wn(e), n = [];
  for (const i of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(r, i)?.enumerable) throw new Error(`Unrecognized key: "${String(i)}"`);
    t[i] && n.push(i);
  }
  return n;
}
function Ug(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
  const i = new Set(Lo(e, t)), s = {};
  return _i(s, e, Reflect.ownKeys(wn(e)).filter((a) => !i.has(a))), Jn(e, ur(r, {
    shape: s,
    checks: []
  }));
}
function Zg(e, t) {
  if (!Gi(t)) throw new Error("Invalid input to extend: expected a plain object");
  const r = e._zod.def.checks;
  if (r && r.length > 0) {
    const n = wn(e);
    for (const i of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, i) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return Jn(e, ur(e._zod.def, { shape: eh(e, t) }));
}
function eh(e, t) {
  const r = {};
  return _i(r, e, Reflect.ownKeys(wn(e))), Lg(r, t), r;
}
function qg(e, t) {
  if (!Gi(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
  return Jn(e, ur(e._zod.def, { shape: eh(e, t) }));
}
function Gg(e, t) {
  if (!t?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const r = {};
  return _i(r, e, Reflect.ownKeys(wn(e))), _i(r, t, Reflect.ownKeys(wn(t))), Jn(e, ur(e._zod.def, {
    shape: r,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  }));
}
function Wu(e, t, r, n = "partial") {
  const i = t._zod.def.checks;
  if (i && i.length > 0) throw new Error(`.${n}() cannot be used on object schemas containing refinements`);
  const s = r ? new Set(Lo(t, r)) : void 0, a = {};
  return _i(a, t, Reflect.ownKeys(wn(t)), e && ((o, c) => s && !s.has(c) ? o : new e({
    type: "optional",
    innerType: o
  }))), Jn(t, ur(t._zod.def, {
    shape: a,
    checks: []
  }));
}
function Vg(e, t, r) {
  const n = r ? new Set(Lo(t, r)) : void 0, i = {};
  return _i(i, t, Reflect.ownKeys(wn(t)), (s, a) => n && !n.has(a) ? s : new e({
    type: "nonoptional",
    innerType: s
  })), Jn(t, ur(t._zod.def, { shape: i }));
}
function dn(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue !== !0) return !0;
  return !1;
}
function Kg(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue === !1) return !0;
  return !1;
}
function Hi(e, t) {
  return t.map((r) => {
    var n;
    return (n = r).path ?? (n.path = []), r.path.unshift(e), r;
  });
}
function Ns(e) {
  return typeof e == "string" ? e : e?.message;
}
function Uu(e) {
  const t = [];
  for (const r of e ?? []) {
    const n = r._zod.def;
    if (!/_(length|size)$|_equals$/.test(n.check)) break;
    const i = n.maximum ?? n.length ?? n.size;
    i >= 0 && t.push([i, r]);
  }
  return t;
}
function ql(e, t, r) {
  var n;
  for (let i = t; i < e.length; i++) (n = e[i]).schema ?? (n.schema = r);
}
function Bn(e, t, r) {
  var n;
  const i = e.inst?._zod?.traits;
  i?.has("$ZodType") && (i.has("$ZodCheck") ? (n = e).schema ?? (n.schema = e.inst) : e.schema = e.inst);
  const s = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, a = e.message ? e.message : Ns(e.inst?._zod.def?.error?.(e)) ?? Ns(s?.(e)) ?? Ns(t?.error?.(e)) ?? Ns(r.customError?.(e)) ?? Ns(r.localeError?.(e)) ?? "Invalid input", o = {};
  for (const c of Object.keys(e))
    c === "inst" || c === "schema" || c === "continue" || c === "input" || c === "__proto__" || (o[c] = e[c]);
  return o.path ?? (o.path = []), o.message = a, t?.reportInput && (o.input = e.input), o;
}
var Jg = /[\uD800-\uDBFF]/;
function Bc(e) {
  const t = e.length;
  if (!Jg.test(e)) return t;
  let r = t;
  for (let n = 0; n < t - 1; n++) (e.charCodeAt(n) & 64512) === 55296 && (e.charCodeAt(n + 1) & 64512) === 56320 && (r--, n++);
  return r;
}
function Wc(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Yg(e) {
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
function Xg(e, t) {
  for (const r in t) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.get ? Object.defineProperty(e, r, {
      ...n,
      enumerable: !1
    }) : Qg(e, r, n.value);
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
function th(e, t, r) {
  return Wn(e, t, r, !1);
}
// @__NO_SIDE_EFFECTS__
function rh(e, t) {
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
function Qg(e, t, r) {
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
function ew(e, t) {
  const r = Object.getPrototypeOf(e);
  return t in r ? void 0 : r;
}
var dl, Tn = !1, tw = {
  configurable: !0,
  get() {
    Tn = !0;
  }
};
function Qe(e, t, r) {
  const n = Object.getPrototypeOf(e._zod);
  if (t in n && dl !== e._zod) {
    dl = void 0;
    return;
  }
  dl = e._zod, Object.defineProperty(n, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, tw);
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
function rw(e, t, r, n) {
  const i = ew(e, t);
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
var nw = "~constantCatch";
function iw(e) {
  const t = () => e;
  return t[nw] = !0, t;
}
var Zu, hl = {
  value: void 0,
  enumerable: !1
}, qu = "captureStackTrace" in Error ? Error : null;
function sw(e) {
  const t = qu;
  if (t) {
    const r = t.stackTraceLimit;
    if (typeof r == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return qu = null, new e();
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
      hl.value = new i(h);
      try {
        Object.defineProperty(d, "_zod", hl);
      } finally {
        hl.value = void 0;
      }
    }
    if (d._zod.traits.add(e), t(d, h), a) {
      const m = Object.getPrototypeOf(d), w = d._zod.constr.prototype;
      let g = m;
      for (; g && g !== w; ) g = Object.getPrototypeOf(g);
      const k = g ?? m;
      a.has(k) || (a.add(k), Xg(k, s));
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
    const h = n?.Parent ? sw(u) : this;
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
var pi = class extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}, nh = class extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
  }
};
(Zu = globalThis).__zod_globalConfig ?? (Zu.__zod_globalConfig = {});
var Lr = globalThis.__zod_globalConfig;
function Qr(e) {
  return e && Object.assign(Lr, e), Lr;
}
function aw() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, Zl, 2)), e.message;
}
function ow(e) {
  this._zod.message = e;
}
var lw = {
  get: aw,
  set: ow,
  enumerable: !0,
  configurable: !0
}, pl = {
  value: void 0,
  enumerable: !1
}, Gu = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), cw = (e, t) => {
  e.name = "$ZodError", pl.value = t, Object.defineProperty(e, "issues", pl), pl.value = void 0, Object.defineProperty(e, "message", lw);
  const r = Object.getPrototypeOf(e);
  Gu.has(r) || (Gu.add(r), Object.defineProperty(r, "toString", {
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
}, uw = /* @__PURE__ */ G("$ZodError", cw);
function fw(e, t, r) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
    value: r(),
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[t] = r()), e[t];
}
function dw(e, t = (r) => r.message) {
  const r = {}, n = [];
  for (const i of e.issues) i.path.length > 0 ? fw(r, i.path[0], () => []).push(t(i)) : n.push(t(i));
  return {
    formErrors: n,
    fieldErrors: r
  };
}
function hw(e, t = (r) => r.message) {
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
var Uc = (e) => {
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
      const c = new (s?.Err ?? e)(o.issues.map((u) => Bn(u, a, Qr())));
      throw Jd(c, s?.callee ?? t), c;
    }
    return o.value;
  };
  return t;
}, Zc = (e) => {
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
      const c = new (s?.Err ?? e)(o.issues.map((u) => Bn(u, a, Qr())));
      throw Jd(c, s?.callee ?? t), c;
    }
    return o.value;
  };
  return t;
}, qc = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    async: !1
  } : { async: !1 }, s = t._zod.run({
    value: r,
    issues: []
  }, i);
  if (s instanceof Promise) throw new pi();
  return s.issues.length ? ih(e, s.issues, i) : {
    success: !0,
    data: s.value
  };
};
function ih(e, t, r) {
  let n;
  return {
    success: !1,
    get error() {
      return n || (n = new e(t.map((i) => Bn(i, r, Qr()))), t = void 0, r = void 0), n;
    },
    set error(i) {
      n = i, t = void 0, r = void 0;
    }
  };
}
var Gc = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    async: !0
  } : { async: !0 };
  let s = t._zod.run({
    value: r,
    issues: []
  }, i);
  return s instanceof Promise && (s = await s), s.issues.length ? ih(e, s.issues, i) : {
    success: !0,
    data: s.value
  };
}, pw = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), mw = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), vw = ((e, t, r) => {
  const n = e._zod.bag.validator;
  if (n !== void 0) {
    if (n(t) !== pw) return !0;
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
  let s;
  if (i ? (n[mw] = !0, s = i({
    value: t,
    issues: []
  }, n)) : s = e._zod.run({
    value: t,
    issues: []
  }, n), s instanceof Promise) throw new pi();
  return s.issues.length === 0;
}
var ww = async (e, t, r) => {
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
}, bw = (e) => {
  const t = Uc(e), r = (n, i, s, a) => {
    const o = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return t(n, i, o, Ro(r, a));
  };
  return r;
}, _w = (e) => {
  const t = Uc(e), r = (n, i, s, a) => t(n, i, s, Ro(r, a));
  return r;
}, yw = (e) => {
  const t = Zc(e), r = async (n, i, s, a) => {
    const o = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return await t(n, i, o, Ro(r, a));
  };
  return r;
}, kw = (e) => {
  const t = Zc(e), r = async (n, i, s, a) => await t(n, i, s, Ro(r, a));
  return r;
}, Sw = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return qc(e)(t, r, i);
}, xw = (e) => (t, r, n) => qc(e)(t, r, n), Aw = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Gc(e)(t, r, i);
}, Ew = (e) => async (t, r, n) => Gc(e)(t, r, n), Iw = /^[cC][0-9a-z]{6,}$/, Tw = /^[0-9a-z]+$/, Ow = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, Pw = /^[0-9a-vA-V]{20}$/, Mw = /^[A-Za-z0-9]{27}$/, Nw = /^[a-zA-Z0-9_-]{21}$/;
function zw(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var Cw = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Dw = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Vu = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Lw = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Rw = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function Fw() {
  return new RegExp(Rw, "u");
}
var Hw = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, $w = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, jw = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Bw = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Ww = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Uw = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, Zw = /^https?$/, qw = /^\+[1-9]\d{6,14}$/, sh = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function Gw(e) {
  return new RegExp(`^${e}$`);
}
var Vw = /* @__PURE__ */ Gw(sh);
function Gl(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Kw(e) {
  return new RegExp(`^${Gl(e)}$`);
}
function Jw(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${Gl({
    precision: e.precision,
    seconds: !0
  })}(?:${t.join("|")})`, n = e.local ? `${r}|${Gl({ precision: e.precision })}` : r;
  return new RegExp(`^${sh}T(?:${n})$`);
}
var Yw = /^[\s\S]{0,}$/, Xw = /^-?\d+$/, Vc = /^-?\d+(?:\.\d+)?$/, Qw = /^(?:true|false)$/i, eb = /^[^A-Z]*$/, tb = /^[^a-z]*$/, tr = /* @__PURE__ */ G("$ZodCheck", (e, t) => {
  var r;
  e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
}), Kc = (e) => {
  const t = e.value;
  return !Cg(t) && t.length !== void 0;
}, co = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, ah = /* @__PURE__ */ G("$ZodCheckLessThan", (e, t) => {
  tr.init(e, t);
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
}), oh = /* @__PURE__ */ G("$ZodCheckGreaterThan", (e, t) => {
  tr.init(e, t);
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
}), rb = /* @__PURE__ */ G("$ZodCheckMultipleOf", (e, t) => {
  tr.init(e, t), e._zod.check = (r) => {
    if (typeof r.value != typeof t.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof r.value == "bigint" ? t.value !== BigInt(0) && r.value % t.value === BigInt(0) : Dg(r.value, t.value) === 0) || r.issues.push({
      origin: typeof r.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), nb = /* @__PURE__ */ G("$ZodCheckNumberFormat", (e, t) => {
  tr.init(e, t), t.format = t.format || "float64";
  const r = t.format?.includes("int"), n = r ? "int" : "number", [i, s] = Qd[t.format];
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
}), ib = /* @__PURE__ */ G("$ZodCheckMaxLength", (e, t) => {
  var r;
  tr.init(e, t), (r = e._zod.def).when ?? (r.when = Kc), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s > t.maximum ? Bc(i) : s) <= t.maximum) return;
    const a = Wc(i);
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
}), sb = /* @__PURE__ */ G("$ZodCheckMinLength", (e, t) => {
  var r;
  tr.init(e, t), (r = e._zod.def).when ?? (r.when = Kc), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s >= t.minimum && s < t.minimum * 2 ? Bc(i) : s) >= t.minimum) return;
    const a = Wc(i);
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
}), ab = /* @__PURE__ */ G("$ZodCheckLengthEquals", (e, t) => {
  var r;
  tr.init(e, t), (r = e._zod.def).when ?? (r.when = Kc), e._zod.check = (n) => {
    const i = n.value, s = i.length, a = typeof i == "string" && s >= t.length && s <= t.length * 2 ? Bc(i) : s;
    if (a === t.length) return;
    const o = Wc(i), c = a > t.length;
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
}), ob = /* @__PURE__ */ G("$ZodCheckRegex", (e, t) => {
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
}), lb = /* @__PURE__ */ G("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = eb), Fo.init(e, t);
}), cb = /* @__PURE__ */ G("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = tb), Fo.init(e, t);
}), ub = /* @__PURE__ */ G("$ZodCheckIncludes", (e, t) => {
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
}), fb = /* @__PURE__ */ G("$ZodCheckStartsWith", (e, t) => {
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
}), db = /* @__PURE__ */ G("$ZodCheckEndsWith", (e, t) => {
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
}), hb = /* @__PURE__ */ G("$ZodCheckOverwrite", (e, t) => {
  tr.init(e, t), e._zod.check = (r) => {
    r.value = t.tx(r.value);
  };
}), pb = class {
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
}, mb = {
  major: 4,
  minor: 6,
  patch: 7
}, _t = /* @__PURE__ */ G("$ZodType", (e, t) => {
  var r;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = mb;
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
          if (Kg(o) || !h._zod.def.when(o)) continue;
        } else if (f) continue;
        const p = o.issues.length, m = h._zod.check(o);
        if (m instanceof Promise && u?.async === !1) throw new pi();
        if (d || m instanceof Promise) d = (d ?? Promise.resolve()).then(async () => {
          await m, o.issues.length !== p && (ql(o.issues, p, e), f || (f = dn(o, p)));
        });
        else {
          if (o.issues.length === p) continue;
          ql(o.issues, p, e), f || (f = dn(o, p));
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
    return th(this, "~standard", ch(this));
  },
  set "~standard"(e) {
    Wn(this, "~standard", e);
  }
}), lh = (e, t) => e.issues.length ? { issues: e.issues.map((r) => Bn(r, t, Qr())) } : { value: e.value };
async function vb(e, t) {
  const r = { async: !0 };
  return lh(await e._zod.run({
    value: t,
    issues: []
  }, r), r);
}
function ch(e) {
  return {
    validate: (t) => {
      const r = { async: !1 };
      try {
        const n = e._zod.run({
          value: t,
          issues: []
        }, r);
        if (!(n instanceof Promise)) return lh(n, r);
      } catch {
      }
      return vb(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
var Jc = /* @__PURE__ */ G("$ZodString", (e, t) => {
  _t.init(e, t), e._zod.pattern = t.pattern ?? Yw, e._zod.parse = (r, n) => {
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
}), gt = /* @__PURE__ */ G("$ZodStringFormat", (e, t) => {
  Fo.init(e, t), Jc.init(e, t);
}), gb = /* @__PURE__ */ G("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = Dw), gt.init(e, t);
}), wb = /* @__PURE__ */ G("$ZodUUID", (e, t) => {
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
    t.pattern ?? (t.pattern = Vu(r));
  } else t.pattern ?? (t.pattern = Vu());
  gt.init(e, t);
}), bb = /* @__PURE__ */ G("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = Lw), gt.init(e, t);
});
function uh(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function _b(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? uh(e) || 2 : yb(e, t);
}
function yb(e, t) {
  if (!t.normalize && t.protocol?.source === Zw.source && !/^https?:\/\//i.test(e)) return 1;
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
var kb = /[\t\n\r]/g;
function Ku(e) {
  return e.replace(kb, "");
}
function Sb(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function xb(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var Ab = /* @__PURE__ */ G("$ZodURL", (e, t) => {
  gt.init(e, t), e._zod.check = (r) => {
    try {
      const n = r.value.trim(), i = _b(n, t);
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
        r.value = Ku(n);
        return;
      }
      t.hostname && !Sb(i, t.hostname) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !xb(i, t.protocol) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), r.value = t.normalize ? i.href : Ku(n);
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
}), Eb = /* @__PURE__ */ G("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = Fw()), gt.init(e, t);
}), Ib = /* @__PURE__ */ G("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? Nw : zw(t.length)), gt.init(e, t);
}), Tb = /* @__PURE__ */ G("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = Iw), gt.init(e, t);
}), Ob = /* @__PURE__ */ G("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = Tw), gt.init(e, t);
}), Pb = /* @__PURE__ */ G("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = Ow), gt.init(e, t);
}), Mb = /* @__PURE__ */ G("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = Pw), gt.init(e, t);
}), Nb = /* @__PURE__ */ G("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = Mw), gt.init(e, t);
}), zb = /* @__PURE__ */ G("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Jw(t)), gt.init(e, t);
}), Cb = /* @__PURE__ */ G("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Vw), gt.init(e, t);
}), Db = /* @__PURE__ */ G("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = Kw(t)), gt.init(e, t);
}), Lb = /* @__PURE__ */ G("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = Cw), gt.init(e, t);
}), Rb = /* @__PURE__ */ G("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Hw), gt.init(e, t);
}), Fb = /^[0-9a-fA-F:.]+$/;
function fh(e) {
  return Fb.test(e) ? uh(`http://[${e}]`) : !1;
}
var Hb = /* @__PURE__ */ G("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = $w), gt.init(e, t), e._zod.check = (r) => {
    fh(r.value) || r.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), $b = /* @__PURE__ */ G("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = jw), gt.init(e, t);
});
function jb(e) {
  const t = e.split("/");
  if (t.length !== 2) return !1;
  const [r, n] = t;
  if (!n) return !1;
  const i = Number(n);
  return `${i}` !== n || i < 0 || i > 128 ? !1 : fh(r);
}
var Bb = /* @__PURE__ */ G("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = Bw), gt.init(e, t), e._zod.check = (r) => {
    jb(r.value) || r.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function dh(e) {
  if (e === "") return !0;
  if (/\s/.test(e) || e.length % 4 !== 0) return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
var hh = /^[0-9a-zA-Z+/]*={0,2}$/, Wb = /* @__PURE__ */ G("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = hh), gt.init(e, t), e._zod.check = (r) => {
    dh(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Yc = /^[A-Za-z0-9_-]*$/;
function Ub(e) {
  if (!Yc.test(e)) return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/");
  return dh(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var Zb = /* @__PURE__ */ G("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = Yc), gt.init(e, t), e._zod.check = (r) => {
    Ub(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), qb = /* @__PURE__ */ G("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = qw), gt.init(e, t);
});
function Gb(e, t = null) {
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
var Vb = /* @__PURE__ */ G("$ZodJWT", (e, t) => {
  gt.init(e, t), e._zod.check = (r) => {
    Gb(r.value, t.alg) || r.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), ph = /* @__PURE__ */ G("$ZodNumber", (e, t) => {
  _t.init(e, t), e._zod.pattern = Vc, e._zod.parse = (r, n) => {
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
}), Kb = /* @__PURE__ */ G("$ZodNumberFormat", (e, t) => {
  nb.init(e, t), ph.init(e, t);
}), Jb = /* @__PURE__ */ G("$ZodBoolean", (e, t) => {
  _t.init(e, t), e._zod.pattern = Qw, e._zod.parse = (r, n) => {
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
}), Yb = /* @__PURE__ */ G("$ZodUnknown", (e, t) => {
  _t.init(e, t), e._zod.parse = (r) => r;
}), Xb = /* @__PURE__ */ G("$ZodNever", (e, t) => {
  _t.init(e, t), e._zod.parse = (r, n) => (r.issues.push({
    expected: "never",
    code: "invalid_type",
    input: r.value,
    inst: e
  }), r);
});
function Qb(e, t) {
  const r = Uu(e._zod.def.checks);
  if (!r.length) return;
  const n = Math.min(...r.map((s) => s[0])), i = e._zod.parse;
  e._zod.parse = (s, a) => {
    const o = t(s.value);
    if (o > n && !a?.skipChecks && a?.direction !== "backward") {
      for (const [c, u] of Uu(e._zod.def.checks)) if (o > c && u._zod.def.when(s)) {
        const f = s.issues.length;
        return u._zod.check(s), s.issues[f].continue = !1, ql(s.issues, f, e), s;
      }
    }
    return i(s, a);
  };
}
var e_ = (e) => Array.isArray(e) ? e.length : -1;
function Ju(e, t, r) {
  e.issues.length && t.issues.push(...Hi(r, e.issues)), t.value[r] = e.value;
}
var t_ = /* @__PURE__ */ G("$ZodArray", (e, t) => {
  _t.init(e, t);
  const r = Lr.memoizer;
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
      if (f instanceof Promise) a.push(f.then((d) => Ju(d, n, c)));
      else if (Ju(f, n, c), o && f.issues.length !== 0 && dn(f)) break;
    }
    return a.length ? Promise.all(a).then(() => n) : n;
  }, Qb(e, e_);
});
function uo(e, t, r, n, i, s) {
  const a = r in n, o = s === "optional";
  if (!(!a && o && i === "optional")) {
    if (e.issues.length) {
      if (i !== void 0 && o && !a) return;
      t.issues.push(...Hi(r, e.issues));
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
var r_ = [];
function mh(e) {
  const t = Object.keys(e.shape), r = Object.getOwnPropertySymbols(e.shape), n = r.length ? r : r_, i = n.length ? [...t, ...n] : t;
  for (const a of i) if (!e.shape?.[a]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(a)}": expected a Zod schema`);
  const s = jg(e.shape);
  return {
    ...e,
    allKeys: i,
    symbolKeys: n,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(s)
  };
}
function vh(e, t, r, n, i, s, a) {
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
    w instanceof Promise ? e.push(w.then((g) => uo(g, r, m, t, d, h))) : uo(w, r, m, t, d, h);
  }
  return o.length && r.issues.push({
    code: "unrecognized_keys",
    keys: o,
    input: t,
    inst: s,
    continue: !0
  }), e.length ? Promise.all(e).then(() => r) : r;
}
var n_ = /* @__PURE__ */ G("$ZodObject", (e, t) => {
  _t.init(e, t);
  const r = Object.getOwnPropertyDescriptor(t, "shape"), n = r?.get ? r.get.raw : t.shape ?? {};
  if (n) {
    const u = () => {
      const f = { ...n };
      return Object.defineProperty(t, "shape", { value: f }), u.raw = f, f;
    };
    u.raw = n, Object.defineProperty(t, "shape", { get: u });
  }
  const i = $c(() => mh(t));
  Qe(e, "propValues", (u) => {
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
  const c = Lr.memoizer;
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
    for (const g of o.allKeys) {
      if (m && u.issues.length !== w) {
        if (dn(u, w)) break;
        w = u.issues.length;
      }
      if (g === "__proto__") continue;
      const k = p[g], A = k._zod.optin, b = k._zod.optout, S = k._zod.run({
        value: d[g],
        issues: []
      }, f);
      S instanceof Promise ? h.push(S.then((y) => uo(y, u, g, d, A, b))) : uo(S, u, g, d, A, b);
    }
    return a ? vh(h, d, u, f, i.value, e, m === !0) : h.length ? Promise.all(h).then(() => u) : u;
  };
}), i_ = /* @__PURE__ */ G("$ZodObjectJIT", (e, t) => {
  n_.init(e, t);
  const r = e._zod.parse, n = $c(() => mh(t)), i = Lr.memoizer, s = (p) => {
    const m = n.value, w = m.symbolKeys, g = new pb(["payload", "ctx"], {
      shape: p,
      inst: e,
      memo: i,
      syms: w
    }), k = (y) => `shape[${y}]._zod.run({ value: input[${y}], issues: [] }, ctx)`, A = (y, O) => `
          let ${y}_ab = false;
          for (let i = 0; i < ${y}.issues.length; i++) {
            const iss = ${y}.issues[i];
            iss.path = iss.path ? [${O}, ...iss.path] : [${O}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${y}_ab = true;
          }
          if (${y}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    g.write("const input = payload.value;");
    const b = /* @__PURE__ */ Object.create(null);
    let S = 0;
    for (const y of m.allKeys) b[y] = `key_${S++}`;
    g.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const y of m.allKeys) {
      if (y === "__proto__") continue;
      const O = b[y], E = typeof y == "symbol" ? `syms[${w.indexOf(y)}]` : Rg(y), L = `${E} in input`, z = p[y], $ = z?._zod?.optin, q = $ !== void 0, le = z?._zod?.optout === "optional";
      if (g.write(`const ${O} = ${k(E)};`), q && le) {
        const ae = $ === "optional" ? `${O}_present` : `${O}.value !== undefined || ${O}_present`;
        g.write(`
        const ${O}_present = ${L};
        if (!${O}.issues.length || ${O}_present) {
          if (${O}.issues.length) {${A(O, E)}
          }

          if (${ae}) {
            newResult[${E}] = ${O}.value;
          }
        }

      `);
      } else q ? (g.write(`
        if (${O}.issues.length) {${A(O, E)}
        }
      `), $ === "defaulted" ? g.write(`newResult[${E}] = ${O}.value;`) : g.write(`
        if (${O}.value !== undefined || ${L}) {
          newResult[${E}] = ${O}.value;
        }
      `)) : g.write(`
        const ${O}_present = ${L};
        if (${O}.issues.length) {${A(O, E)}
        }
        if (!${O}_present && !${O}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${E}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${O}_present) {
          newResult[${E}] = ${O}.value;
        }

      `);
    }
    return g.write("payload.value = newResult;"), g.write("return payload;"), g.compile();
  };
  let a;
  const o = lo, c = !Lr.jitless, f = c && Hg.value, d = t.catchall;
  let h;
  e._zod.parse = (p, m) => {
    h ?? (h = n.value);
    const w = p.value;
    return o(w) ? c && f && m?.async === !1 && m.jitless !== !0 ? (a || (a = s(t.shape)), p = a(p, m), d ? vh([], w, p, m, h, e, m?.abortEarly === !0) : p) : r(p, m) : (p.issues.push({
      expected: "object",
      code: "invalid_type",
      input: w,
      inst: e
    }), p);
  };
});
function Yu(e, t, r, n) {
  for (const s of e) if (s.issues.length === 0)
    return t.value = s.value, t;
  const i = e.filter((s) => !dn(s));
  return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: r,
    errors: e.map((s) => s.issues.map((a) => Bn(a, n, Qr())))
  }), t);
}
var s_ = /* @__PURE__ */ G("$ZodUnion", (e, t) => {
  _t.init(e, t), Qe(e, "optin", (n) => n.def.options.some((i) => i._zod.optin === "defaulted") ? "defaulted" : n.def.options.some((i) => i._zod.optin !== void 0) ? "optional" : void 0), Qe(e, "optout", (n) => n.def.options.some((i) => i._zod.optout === "optional") ? "optional" : void 0), Qe(e, "values", (n) => {
    if (n.def.options.every((i) => i._zod.values)) return new Set(n.def.options.flatMap((i) => Array.from(i._zod.values)));
  }), Qe(e, "pattern", (n) => {
    if (n.def.options.every((i) => i._zod.pattern)) {
      const i = n.def.options.map((s) => s._zod.pattern);
      return new RegExp(`^(${i.map((s) => jc(s.source)).join("|")})$`);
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
    return s ? Promise.all(a).then((o) => Yu(o, n, e, i)) : Yu(a, n, e, i);
  };
}), a_ = /* @__PURE__ */ G("$ZodIntersection", (e, t) => {
  _t.init(e, t), e._zod.parse = (r, n) => {
    const i = r.value, s = t.left._zod.run({
      value: i,
      issues: []
    }, n), a = t.right._zod.run({
      value: i,
      issues: []
    }, n);
    return s instanceof Promise || a instanceof Promise ? Promise.all([s, a]).then(([o, c]) => Xu(r, o, c)) : Xu(r, s, a);
  };
});
function Vl(e, t) {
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
      const a = Vl(e[s], t[s]);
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
      const i = Vl(e[n], t[n]);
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
function Xu(e, t, r) {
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
  const c = Vl(t.value, r.value);
  if (!c.valid) {
    if (dn(e)) return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
  }
  return e.value = c.data, e;
}
var o_ = /* @__PURE__ */ G("$ZodRecord", (e, t) => {
  _t.init(e, t);
  const r = Lr.memoizer;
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
            issues: d.issues.map((m) => Bn(m, i, Qr())),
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
          m.issues.length && n.issues.push(...Hi(f, m.issues)), n.value[h] = m.value;
        })) : (p.issues.length && n.issues.push(...Hi(f, p.issues)), n.value[h] = p.value);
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
        if (typeof u == "string" && Vc.test(u) && f.issues.length) {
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
            issues: f.issues.map((p) => Bn(p, i, Qr())),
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
          p.issues.length && n.issues.push(...Hi(u, p.issues)), n.value[d] = p.value;
        })) : (h.issues.length && n.issues.push(...Hi(u, h.issues)), n.value[d] = h.value);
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
}), l_ = /* @__PURE__ */ G("$ZodEnum", (e, t) => {
  _t.init(e, t);
  const r = Ul(t.entries), n = new Set(r);
  e._zod.values = n, Qe(e, "pattern", (i) => {
    const s = Ul(i.def.entries).filter((a) => $g.has(typeof a));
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
}), c_ = /* @__PURE__ */ G("$ZodLiteral", (e, t) => {
  _t.init(e, t);
  const r = new Set(t.values);
  e._zod.values = r, Qe(e, "pattern", (n) => {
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
}), u_ = /* @__PURE__ */ G("$ZodTransform", (e, t) => {
  _t.init(e, t), e._zod.optin = "optional", Lr.memoizer?.guard(e), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new nh(e.constructor.name);
    const i = t.transform(r.value, r);
    if (n.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((s) => (r.value = s, r));
    if (i instanceof Promise) throw new pi();
    return r.value = i, r;
  };
});
function Qu(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
var gh = /* @__PURE__ */ G("$ZodOptional", (e, t) => {
  _t.init(e, t), Qe(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", Qe(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? /* @__PURE__ */ new Set([...n, void 0]) : void 0;
  }), Qe(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${jc(n.source)})?$`) : void 0;
  }), e._zod.parse = (r, n) => {
    if (r.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted") return r;
      const i = t.innerType._zod.run({
        value: r.value,
        issues: []
      }, n);
      return i instanceof Promise ? i.then((s) => Qu(r, s)) : Qu(r, i);
    }
    return t.innerType._zod.run(r, n);
  };
}), f_ = /* @__PURE__ */ G("$ZodExactOptional", (e, t) => {
  gh.init(e, t), Qe(e, "values", (r) => r.def.innerType._zod.values), Qe(e, "pattern", (r) => r.def.innerType._zod.pattern), e._zod.parse = (r, n) => t.innerType._zod.run(r, n);
}), d_ = /* @__PURE__ */ G("$ZodNullable", (e, t) => {
  _t.init(e, t), Qe(e, "optin", (r) => r.def.innerType._zod.optin), Qe(e, "optout", (r) => r.def.innerType._zod.optout), Qe(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${jc(n.source)}|null)$`) : void 0;
  }), Qe(e, "values", (r) => r.def.innerType._zod.values ? /* @__PURE__ */ new Set([...r.def.innerType._zod.values, null]) : void 0), e._zod.parse = (r, n) => r.value === null ? r : t.innerType._zod.run(r, n);
}), h_ = /* @__PURE__ */ G("$ZodDefault", (e, t) => {
  _t.init(e, t), e._zod.optin = "defaulted", Qe(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    if (r.value === void 0)
      return r.value = t.defaultValue, r;
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => ef(s, t)) : ef(i, t);
  };
});
function ef(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
var p_ = /* @__PURE__ */ G("$ZodPrefault", (e, t) => {
  _t.init(e, t), e._zod.optin = "defaulted", Qe(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => (n.direction === "backward" || r.value === void 0 && (r.value = t.defaultValue), t.innerType._zod.run(r, n));
}), m_ = /* @__PURE__ */ G("$ZodNonOptional", (e, t) => {
  _t.init(e, t), Qe(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? new Set([...n].filter((i) => i !== void 0)) : void 0;
  }), e._zod.parse = (r, n) => {
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => tf(s, e)) : tf(i, e);
  };
});
function tf(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function rf(e, t, r, n) {
  return t.issues.length ? (e.value = r.catchValue({
    ...t,
    value: e.value,
    error: { issues: t.issues.map((i) => Bn(i, n, Qr())) },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var v_ = /* @__PURE__ */ G("$ZodCatch", (e, t) => {
  _t.init(e, t), Qe(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), Qe(e, "optout", (r) => r.def.innerType._zod.optout), Qe(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run({
      value: r.value,
      issues: []
    }, n);
    return i instanceof Promise ? i.then((s) => rf(r, s, t, n)) : rf(r, i, t, n);
  };
}), g_ = /* @__PURE__ */ G("$ZodPipe", (e, t) => {
  _t.init(e, t), Qe(e, "values", (r) => r.def.in._zod.values), Qe(e, "optin", (r) => r.def.in._zod.optin), Qe(e, "optout", (r) => r.def.out._zod.optout), Qe(e, "propValues", (r) => r.def.in._zod.propValues), e._zod.parse = (r, n) => {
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
var w_ = /* @__PURE__ */ G("$ZodReadonly", (e, t) => {
  _t.init(e, t), Qe(e, "propValues", (r) => r.def.innerType._zod.propValues), Qe(e, "values", (r) => r.def.innerType._zod.values), Qe(e, "optin", (r) => r.def.innerType?._zod?.optin), Qe(e, "optout", (r) => r.def.innerType?._zod?.optout), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then(nf) : nf(i);
  };
});
function nf(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
var b_ = /* @__PURE__ */ G("$ZodCustom", (e, t) => {
  tr.init(e, t), _t.init(e, t), e._zod.parse = (r, n) => r, e._zod.check = (r) => {
    const n = r.value, i = t.fn(n);
    if (i instanceof Promise) return i.then((s) => sf(s, r, n, e));
    sf(i, r, n, e);
  };
});
function sf(e, t, r, n) {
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
var __ = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, Kl = "~memo", af = [];
function wh(e) {
  return e !== null && typeof e == "object";
}
function ml(e) {
  return e.map((t) => t.path ? {
    ...t,
    path: t.path.slice()
  } : { ...t });
}
var bh = /* @__PURE__ */ new WeakMap(), Fs = 0, qa = 1, Vs = 2;
function Ga(e, t, r) {
  const n = bh.get(e);
  if (n !== void 0) return n ? Vs : Fs;
  if (t.has(e)) return Vs;
  t.add(e);
  let i = Fs;
  const s = (u) => {
    if (i !== Vs && u?._zod) {
      const f = Ga(u, t, r);
      f > i && (i = f);
    }
  }, a = (u, f) => {
    let d = Fs;
    for (const h of Reflect.ownKeys(u)) {
      const p = Object.getOwnPropertyDescriptor(u, h);
      if (f && !p.enumerable) continue;
      const m = p.get ? qa : p.value?._zod ? Ga(p.value, t, r) : Fs;
      m > d && (d = m);
    }
    return d;
  }, o = (u) => {
    u > i && (i = u);
  }, c = e._zod.def;
  switch (c.type) {
    case "object": {
      const u = Gd(c);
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
  return t.delete(e), y_(e, i);
}
function y_(e, t) {
  return t !== qa && bh.set(e, t === Vs), t;
}
function k_(e, t) {
  let r = e.buckets.get(t);
  return r || (r = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, r)), r;
}
var Da, La = [], S_ = {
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
        if (s.direction !== "backward" && A_(s, i.value)) throw new __();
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
          const k = Ga(e, /* @__PURE__ */ new Set(), !1);
          if (k === Fs)
            return e._zod.parse = a, e._zod.run === o && (e._zod.run = a), a(c, u);
          k === Vs || n ? r = !0 : n = !0;
        }
        const f = c.value;
        if (!wh(f)) return a(c, u);
        let d = u[Kl];
        d || (d = {
          buckets: /* @__PURE__ */ new WeakMap(),
          backEdges: void 0
        }, u[Kl] = d);
        let h;
        i === u ? h = s : (h = k_(d, e), i = u, s = h);
        const p = h.get(f);
        if (p)
          return c.value = p.value, p.issues ? p.issues.length && c.issues.push(...ml(p.issues)) : (c.memo = !0, d.backEdges ?? (d.backEdges = /* @__PURE__ */ new WeakSet()), d.backEdges.add(p.value)), c;
        Da = h;
        const m = La.length, w = a(c, u);
        Da = void 0;
        const g = La.length > m ? La.pop() : void 0;
        return w instanceof Promise ? w.then((k) => (g && (g.issues = k.issues.length ? ml(k.issues) : af), k)) : (g && (g.issues = w.issues.length ? ml(w.issues) : af), w);
      };
      e._zod.parse = o, e._zod.run === a && (e._zod.run = o);
    });
  }
};
function x_() {
  return S_;
}
function A_(e, t) {
  const r = e[Kl]?.backEdges;
  return r !== void 0 && wh(t) && r.has(t);
}
var E_ = () => {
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
        return `Invalid input: expected ${i(s.expected)}, received ${i(Yg(s.input), s.input)}`;
      case "invalid_value":
        return s.values.length === 1 ? `Invalid input: expected ${Xd(s.values[0])}` : `Invalid option: expected one of ${Bu(s.values, "|")}`;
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
        return `Unrecognized key${s.keys.length > 1 ? "s" : ""}: ${Bu(s.keys, ", ")}`;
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
function I_() {
  return { localeError: E_() };
}
var of, T_ = class {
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
function O_() {
  return new T_();
}
(of = globalThis).__zod_globalRegistry ?? (of.__zod_globalRegistry = O_());
var Hs = globalThis.__zod_globalRegistry;
function _h(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function P_(e, t) {
  return new e(_h({
    type: "string",
    ..._e(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function M_(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function N_(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function z_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function C_(e, t) {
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
function D_(e, t) {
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
function L_(e, t) {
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
function R_(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function F_(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function H_(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $_(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function j_(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function B_(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function W_(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function U_(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Z_(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function q_(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function G_(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function V_(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function K_(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function J_(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Y_(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function X_(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Q_(e, t) {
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
function ey(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ty(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ry(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ny(e, t) {
  return new e(_h({
    type: "number",
    checks: [],
    ..._e(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function iy(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function sy(e, t) {
  return new e({
    type: "boolean",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ay(e) {
  return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function oy(e, t) {
  return new e({
    type: "never",
    ..._e(t)
  });
}
// @__NO_SIDE_EFFECTS__
function lf(e, t) {
  return new ah({
    check: "less_than",
    ..._e(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function vl(e, t) {
  return new ah({
    check: "less_than",
    ..._e(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function cf(e, t) {
  return new oh({
    check: "greater_than",
    ..._e(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function gl(e, t) {
  return new oh({
    check: "greater_than",
    ..._e(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function uf(e, t) {
  return new rb({
    check: "multiple_of",
    ..._e(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function yh(e, t) {
  return new ib({
    check: "max_length",
    ..._e(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function fo(e, t) {
  return new sb({
    check: "min_length",
    ..._e(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function kh(e, t) {
  return new ab({
    check: "length_equals",
    ..._e(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function ly(e, t) {
  return new ob({
    check: "string_format",
    format: "regex",
    ..._e(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function cy(e) {
  return new lb({
    check: "string_format",
    format: "lowercase",
    ..._e(e)
  });
}
// @__NO_SIDE_EFFECTS__
function uy(e) {
  return new cb({
    check: "string_format",
    format: "uppercase",
    ..._e(e)
  });
}
// @__NO_SIDE_EFFECTS__
function fy(e, t) {
  return new ub({
    check: "string_format",
    format: "includes",
    ..._e(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function dy(e, t) {
  return new fb({
    check: "string_format",
    format: "starts_with",
    ..._e(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function hy(e, t) {
  return new db({
    check: "string_format",
    format: "ends_with",
    ..._e(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function ts(e) {
  return new hb({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function py(e) {
  return /* @__PURE__ */ ts((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function my() {
  return /* @__PURE__ */ ts((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function vy() {
  return /* @__PURE__ */ ts((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function gy() {
  return /* @__PURE__ */ ts((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function wy() {
  return /* @__PURE__ */ ts((e) => Fg(e));
}
// @__NO_SIDE_EFFECTS__
function by(e, t, r) {
  return new e({
    type: "array",
    element: t,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function _y(e, t, r) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function yy(e, t) {
  const r = /* @__PURE__ */ ky((n) => (n.addIssue = (i) => {
    if (typeof i == "string") n.issues.push(ca(i, n.value, r._zod.def));
    else {
      const s = i;
      s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = n.value), s.inst ?? (s.inst = r), s.continue ?? (s.continue = !r._zod.def.abort), n.issues.push(ca(s));
    }
  }, e(n.value, n)), t);
  return r;
}
// @__NO_SIDE_EFFECTS__
function ky(e, t) {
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
function Sh(e) {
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
function ff(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function xh(e, t) {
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
        ref: `${h("__shared")}#/${o}/${ff(p)}`
      };
    }
    const c = "#", u = `${c}/${o}/`;
    if (a[1] === r && !a[1].schema.id) return { ref: c };
    const f = a[1].schema.id ?? `__schema${e.counter++}`;
    return {
      defId: f,
      ref: u + ff(f)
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
function Ah(e) {
  const t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  const r = [];
  for (const n of t) {
    if (!n || typeof n != "object") return;
    Ah(n);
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
var Eh = /* @__PURE__ */ new Set([
  "type",
  "properties",
  "required",
  "additionalProperties"
]), df = ["oneOf", "anyOf"];
function hf(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function Jl(e) {
  const t = [];
  for (const s of e) {
    if (typeof s != "object" || s.type !== "object") return null;
    for (const a in s) if (!Eh.has(a)) return null;
    t.push(s);
  }
  const r = {}, n = /* @__PURE__ */ new Set();
  for (const s of t) {
    for (const a in s.properties) {
      if (Object.prototype.hasOwnProperty.call(r, a)) continue;
      const o = [];
      for (const u of t) {
        const f = u.properties?.[a] ?? hf(u);
        f != null && (o.some((d) => JSON.stringify(d) === JSON.stringify(f)) || o.push(f));
      }
      const c = o.length === 1 ? o[0] : Jl(o) ?? { allOf: o };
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
      const o = hf(a);
      o && !s.some((c) => JSON.stringify(c) === JSON.stringify(o)) && s.push(o);
    }
    s.length === 1 ? i.additionalProperties = s[0] : s.length > 1 && (i.additionalProperties = { allOf: s });
  }
  return i;
}
function Sy(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (const i of Eh) if (i in e) return;
  const r = t.filter((i) => df.some((s) => Array.isArray(i[s])));
  let n = null;
  if (!r.length) n = Jl(t);
  else {
    const i = r[0], s = df.find((c) => Array.isArray(i[c]));
    if (Object.keys(i).length !== 1) return;
    const a = t.filter((c) => c !== i), o = i[s].map((c) => Jl([...a, c]));
    if (o.some((c) => !c)) return;
    n = { [s]: o };
  }
  n && (delete e.allOf, Ks(e, n));
}
function Ih(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const n = (o) => {
    const c = e.seen.get(o);
    if (c.ref === null) return;
    const u = c.def ?? c.schema, f = { ...u }, d = c.ref;
    if (c.ref = null, d) {
      n(d);
      const p = e.seen.get(d), m = p.schema;
      if (m.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (u.allOf = u.allOf ?? [], u.allOf.push(m)) : Ks(u, m), Ks(u, f), o._zod.parent === d) for (const w in u)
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
    if (e.target !== "openapi-3.0") for (const o of e.seen.entries()) Ah(o[1].def ?? o[1].schema);
    for (const o of e.deferred) o();
    if (e.intersections.length) {
      const o = /* @__PURE__ */ new Map();
      for (const c of e.seen.values()) for (const u of [c.schema, c.def]) {
        const f = u?.allOf;
        if (!Array.isArray(f)) continue;
        const d = o.get(f);
        d ? d.push(u) : o.set(f, [u]);
      }
      for (const c of e.intersections) for (const u of o.get(c) ?? []) Sy(u);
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
var xy = (e, t = {}) => (r) => {
  const n = Sh({
    ...r,
    processors: t
  });
  return Mt(e, n), xh(n, e), Ih(n, e);
}, ho = (e, t, r = {}) => (n) => {
  const { libraryOptions: i, target: s } = n ?? {}, a = Sh({
    ...i ?? {},
    target: s,
    io: t,
    processors: r
  });
  return Mt(e, a), xh(a, e), Ih(a, e);
}, Ki = (e, t, r) => {
  (e[t] === void 0 || r > e[t]) && (e[t] = r);
}, Ji = (e, t, r) => {
  (e[t] === void 0 || r < e[t]) && (e[t] = r);
}, pf = (e, t) => {
  Ki(e, "minimum", t), Ji(e, "maximum", t);
}, Th = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, Oh = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, Ph = (e, t) => {
  e.mime = e.mime ? e.mime.filter((r) => t.includes(r)) : [...t];
}, Mh = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, mf = (e, t) => Ki(e, "minimum", t.minimum), vf = (e, t) => Ji(e, "maximum", t.maximum), gf = (e) => (t, r) => {
  Mh(t, r.format);
  const [n, i] = e[r.format];
  Ki(t, "minimum", n), Ji(t, "maximum", i);
}, Ay = {
  greater_than: (e, t) => Ki(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => Ji(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => Th(e, t.value),
  number_format: gf(Qd),
  bigint_format: gf(Bg),
  min_length: mf,
  max_length: vf,
  length_equals: (e, t) => pf(e, t.length),
  min_size: mf,
  max_size: vf,
  size_equals: (e, t) => pf(e, t.size),
  string_format: (e, t) => {
    Mh(e, t.format), t.pattern && Oh(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => Ph(e, t.mime)
};
function Nr(e) {
  const t = {}, r = e._zod.def, n = e._zod.traits.has("$ZodCheck") ? [e, ...r.checks ?? []] : r.checks ?? [];
  for (const s of n) Ay[s._zod.def.check]?.(t, s._zod.def);
  const i = e._zod.bag;
  i.minimum !== void 0 && Ki(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && Ki(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && Ji(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && Ji(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && Th(t, i.multipleOf), i.format !== void 0 && (t.format ?? (t.format = i.format), i.format.includes("int") && (t.isInt = !0)), i.mime && Ph(t, i.mime);
  for (const s of i.patterns ?? []) Oh(t, s);
  return t;
}
var Ey = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
}, Iy = /* @__PURE__ */ new Map([[hh, Ww], [Yc, Uw]]), Nh = (e) => Iy.get(e) ?? e, Ty = (e, t, r, n) => {
  const i = r;
  i.type = "string";
  const { minimum: s, maximum: a, format: o, patterns: c, contentEncoding: u, laxFormat: f } = Nr(e);
  if (typeof s == "number" && (i.minLength = s), typeof a == "number" && (i.maxLength = a), o && (i.format = Ey[o] ?? o, i.format === "" && delete i.format, (o === "time" || f) && delete i.format), u && (i.contentEncoding = u), c && c.size > 0) {
    const d = [...c].map(Nh);
    d.length === 1 ? i.pattern = d[0].source : d.length > 1 && (i.allOf = [...d.map((h) => ({
      ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
      pattern: h.source
    }))]);
  }
}, Oy = (e, t, r, n) => {
  const i = r, { minimum: s, maximum: a, multipleOf: o, exclusiveMaximum: c, exclusiveMinimum: u, isInt: f } = Nr(e);
  i.type = f ? "integer" : "number";
  const d = typeof u == "number" && u >= (s ?? Number.NEGATIVE_INFINITY), h = typeof c == "number" && c <= (a ?? Number.POSITIVE_INFINITY), p = t.target === "draft-04" || t.target === "openapi-3.0";
  if (d ? p ? (i.minimum = u, i.exclusiveMinimum = !0) : i.exclusiveMinimum = u : typeof s == "number" && (i.minimum = s), h ? p ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof a == "number" && (i.maximum = a), o) {
    const m = /* @__PURE__ */ new Set();
    for (const k of o) Number.isFinite(k) && k !== 0 ? m.add(Math.abs(k)) : Un(e, t, i, n, `A multipleOf divisor of ${k} cannot be represented in JSON Schema`);
    const [w, ...g] = m;
    w !== void 0 && (i.multipleOf = w), g.length && (i.allOf = [...i.allOf ?? [], ...g.map((k) => ({ multipleOf: k }))]);
  }
}, Py = (e, t, r, n) => {
  r.type = "boolean";
}, My = (e, t, r, n) => {
  r.not = {};
}, Ny = (e, t, r, n) => {
}, zy = (e, t, r, n) => {
  const i = e._zod.def, s = Ul(i.entries);
  if (s.length === 0) {
    r.not = {};
    return;
  }
  s.every((a) => typeof a == "number") && (r.type = "number"), s.every((a) => typeof a == "string") && (r.type = "string"), r.enum = s;
}, Cy = (e, t, r, n) => {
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
}, Dy = (e, t, r, n) => {
  Un(e, t, r, n, "Custom types cannot be represented in JSON Schema");
}, Ly = (e, t, r, n) => {
  Un(e, t, r, n, "Transforms cannot be represented in JSON Schema");
}, Ry = (e, t, r, n) => {
  const i = r, s = e._zod.def, { minimum: a, maximum: o } = Nr(e);
  typeof a == "number" && (i.minItems = a), typeof o == "number" && (i.maxItems = o), i.type = "array", i.items = Mt(s.element, t, {
    ...n,
    path: [...n.path, "items"]
  });
};
function po(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? po(t.out) : t.type === "catch" ? po(t.innerType) : e._zod.optin;
}
var Fy = (e, t, r, n) => {
  const i = r, s = e._zod.def, a = s.shape;
  if (Object.getOwnPropertySymbols(a).length && Un(e, t, i, n, "Symbol keys cannot be represented in JSON Schema")) return;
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
    (t.io === "input" ? po(u) === void 0 : u._zod.optout === void 0) && o.push(c);
  }
  o.length > 0 && (i.required = o), s.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : s.catchall ? s.catchall && (i.additionalProperties = Mt(s.catchall, t, {
    ...n,
    path: [...n.path, "additionalProperties"]
  })) : t.io === "output" && (i.additionalProperties = !1);
}, Hy = (e, t, r, n) => {
  const i = e._zod.def, s = i.inclusive === !1, a = i.options.map((o, c) => Mt(o, t, {
    ...n,
    path: [
      ...n.path,
      s ? "oneOf" : "anyOf",
      c
    ]
  }));
  s ? r.oneOf = a : r.anyOf = a;
}, $y = (e, t, r, n) => {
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
function Yl(e, t, r) {
  if (t.$ref) {
    if (r.has(t)) return t;
    r.add(t);
    const m = e.get(t)?.def;
    if (!m) return t;
    const w = Yl(e, m, r);
    return w === m ? t : w;
  }
  for (const m of ["anyOf", "oneOf"]) {
    const w = t[m];
    if (!Array.isArray(w)) continue;
    const g = w.map((k) => Yl(e, k, r));
    g.some((k, A) => k !== w[A]) && (t = {
      ...t,
      [m]: g
    });
  }
  const n = Array.isArray(t.type) ? t.type : [t.type], i = !n.includes("string") && n.some((m) => m === "number" || m === "integer"), s = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!i && !s?.some((m) => typeof m == "number")) return t;
  const { minimum: a, maximum: o, exclusiveMinimum: c, exclusiveMaximum: u, multipleOf: f, format: d, id: h, ...p } = t;
  return p.enum ? p.enum = p.enum.map((m) => typeof m == "number" ? String(m) : m) : typeof p.const == "number" && (p.const = String(p.const)), i && (p.type = "string", s || (p.pattern = (n.includes("number") ? Vc : Xw).source)), p;
}
var Xl = /* @__PURE__ */ new WeakMap();
function jy(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
  const r = /* @__PURE__ */ new Map();
  for (const n of Xl.get(e) ?? []) {
    const i = e.seen.get(n), s = (i?.def ?? i?.schema)?.propertyNames;
    if (!s || s === !0 || r.has(s)) continue;
    const a = Yl(t, s, /* @__PURE__ */ new Set());
    a !== s && r.set(s, a);
  }
  if (r.size)
    for (const n of e.seen.values()) for (const i of [n.schema, n.def]) {
      const s = i && r.get(i.propertyNames);
      s && (i.propertyNames = s);
    }
}
var By = (e, t, r, n) => {
  const i = r, s = e._zod.def;
  i.type = "object";
  const a = s.keyType, o = Nr(a).patterns;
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
    for (const d of o) Kn(i.patternProperties, Nh(d).source, f);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      i.propertyNames = Mt(s.keyType, t, {
        ...n,
        path: [...n.path, "propertyNames"]
      });
      let f = Xl.get(t);
      f || (f = [], Xl.set(t, f), t.deferred.push(() => jy(t))), f.push(e);
    }
    i.additionalProperties = Mt(s.valueType, t, {
      ...n,
      path: [...n.path, "additionalProperties"]
    });
  }
  const c = a._zod.values, u = t.io === "input" && po(s.valueType) !== void 0;
  if (c && !s.partial && !u) {
    const f = [...c].filter((d) => typeof d == "string" || typeof d == "number");
    f.length > 0 && (i.required = f.map(String));
  }
}, Wy = (e, t, r, n) => {
  const i = e._zod.def, s = Mt(i.innerType, t, n), a = t.seen.get(e);
  t.target === "openapi-3.0" ? (a.ref = i.innerType, r.nullable = !0) : r.anyOf = [s, { type: "null" }];
}, Uy = (e, t, r, n) => {
  const i = e._zod.def;
  Mt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, Xc = /* @__PURE__ */ Symbol();
function zh(e, t, r, n, i) {
  let s = !1;
  const a = JSON.stringify(e, (o, c) => typeof c != "bigint" ? c : (s = !0, null));
  return s ? (Un(t, r, n, i, "BigInt defaults cannot be represented in JSON Schema"), Xc) : JSON.parse(a);
}
var Zy = (e, t, r, n) => {
  const i = e._zod.def;
  Mt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  const a = zh(i.defaultValue, e, t, r, n);
  a !== Xc && (r.default = a);
}, qy = (e, t, r, n) => {
  const i = e._zod.def;
  Mt(i.innerType, t, n);
  const s = t.seen.get(e);
  if (s.ref = i.innerType, t.io !== "input") return;
  const a = zh(i.defaultValue, e, t, r, n);
  a !== Xc && (r._prefault = a);
}, Gy = (e, t, r, n) => {
  const i = e._zod.def;
  Mt(i.innerType, t, n);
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
}, Vy = (e, t, r, n) => {
  const i = e._zod.def, s = i.in._zod.traits.has("$ZodTransform"), a = t.io === "input" ? s ? i.out : i.in : i.out;
  Mt(a, t, n);
  const o = t.seen.get(e);
  o.ref = a;
}, Ky = (e, t, r, n) => {
  const i = e._zod.def;
  Mt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType, r.readOnly = !0;
}, Ch = (e, t, r, n) => {
  const i = e._zod.def;
  Mt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, wf = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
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
var Jy = (e, t) => {
  uw.init(e, t), e.name = "ZodError";
  const r = Object.getPrototypeOf(e);
  wf.has(r) || (wf.add(r), Ra(r, "format", (n) => (i) => hw(n, i)), Ra(r, "flatten", (n) => (i) => dw(n, i)), Ra(r, "addIssue", (n) => (i) => {
    n.issues.push(i), n.message = JSON.stringify(n.issues, Zl, 2);
  }), Ra(r, "addIssues", (n) => (i) => {
    n.issues.push(...i), n.message = JSON.stringify(n.issues, Zl, 2);
  }), Object.defineProperty(r, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, yr = /* @__PURE__ */ G("ZodError", Jy, void 0, { Parent: Error }), Yy = /* @__PURE__ */ Uc(yr), Xy = /* @__PURE__ */ Zc(yr), Qy = /* @__PURE__ */ qc(yr), ek = /* @__PURE__ */ Gc(yr), tk = /* @__PURE__ */ bw(yr), rk = /* @__PURE__ */ _w(yr), nk = /* @__PURE__ */ yw(yr), ik = /* @__PURE__ */ kw(yr), sk = /* @__PURE__ */ Sw(yr), ak = /* @__PURE__ */ xw(yr), ok = /* @__PURE__ */ Aw(yr), lk = /* @__PURE__ */ Ew(yr);
function ck() {
  Lr.localeError || Qr(I_());
}
function Ho() {
  Lr.memoizer || Qr({ memoizer: x_() });
}
var yt = /* @__PURE__ */ G("ZodType", (e, t) => (ck(), _t.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    const t = this.def;
    return this.clone(ur(t, { checks: [...t.checks ?? [], ...e.map((r) => typeof r == "function" ? { _zod: {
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
    return this.check(a0(e, t));
  },
  superRefine(e, t) {
    return this.check(o0(e, t));
  },
  overwrite(e) {
    return this.check(/* @__PURE__ */ ts(e));
  },
  optional() {
    return yf(this);
  },
  exactOptional() {
    return Gk(this);
  },
  nullable() {
    return kf(this);
  },
  nullish() {
    return yf(kf(this));
  },
  nonoptional(e) {
    return Qk(this, e);
  },
  array() {
    return vr(this);
  },
  or(e) {
    return jk([this, e]);
  },
  and(e) {
    return Wk(this, e);
  },
  transform(e) {
    return Sf(this, qk(e));
  },
  default(e) {
    return Jk(this, e);
  },
  prefault(e) {
    return Xk(this, e);
  },
  catch(e) {
    return t0(this, e);
  },
  pipe(e) {
    return Sf(this, e);
  },
  readonly() {
    return i0(this);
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
    return th(this, "~standard", {
      ...ch(this),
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
    return Yy(this, t, r, { callee: e });
  },
  parseAsync: async function e(t, r) {
    return await Xy(this, t, r, { callee: e });
  },
  safeParse(e, t) {
    return Qy(this, e, t);
  },
  async safeParseAsync(e, t) {
    return ek(this, e, t);
  },
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(e) {
    Wn(this, "spa", e);
  },
  validate(e, t) {
    return vw(this, e, t);
  },
  validateAsync(e, t) {
    return ww(this, e, t);
  },
  encode: function e(t, r) {
    return tk(this, t, r, { callee: e });
  },
  decode: function e(t, r) {
    return rk(this, t, r, { callee: e });
  },
  encodeAsync: async function e(t, r) {
    return await nk(this, t, r, { callee: e });
  },
  decodeAsync: async function e(t, r) {
    return await ik(this, t, r, { callee: e });
  },
  safeEncode(e, t) {
    return sk(this, e, t);
  },
  safeDecode(e, t) {
    return ak(this, e, t);
  },
  async safeEncodeAsync(e, t) {
    return ok(this, e, t);
  },
  async safeDecodeAsync(e, t) {
    return lk(this, e, t);
  },
  toJSONSchema(e) {
    return xy(this, {})(e);
  },
  get description() {
    return Hs.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
}), Dh = /* @__PURE__ */ G("_ZodString", (e, t) => {
  Jc.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ty(e, r, n, i);
}, /* @__PURE__ */ rh({
  format: (e) => Nr(e).format ?? null,
  minLength: (e) => Nr(e).minimum ?? null,
  maxLength: (e) => Nr(e).maximum ?? null
}, {
  regex(...e) {
    return this.check(/* @__PURE__ */ ly(...e));
  },
  includes(...e) {
    return this.check(/* @__PURE__ */ fy(...e));
  },
  startsWith(...e) {
    return this.check(/* @__PURE__ */ dy(...e));
  },
  endsWith(...e) {
    return this.check(/* @__PURE__ */ hy(...e));
  },
  min(...e) {
    return this.check(/* @__PURE__ */ fo(...e));
  },
  max(...e) {
    return this.check(/* @__PURE__ */ yh(...e));
  },
  length(...e) {
    return this.check(/* @__PURE__ */ kh(...e));
  },
  nonempty(...e) {
    return this.check(/* @__PURE__ */ fo(1, ...e));
  },
  lowercase(e) {
    return this.check(/* @__PURE__ */ cy(e));
  },
  uppercase(e) {
    return this.check(/* @__PURE__ */ uy(e));
  },
  trim() {
    return this.check(/* @__PURE__ */ my());
  },
  normalize(...e) {
    return this.check(/* @__PURE__ */ py(...e));
  },
  toLowerCase() {
    return this.check(/* @__PURE__ */ vy());
  },
  toUpperCase() {
    return this.check(/* @__PURE__ */ gy());
  },
  slugify() {
    return this.check(/* @__PURE__ */ wy());
  }
})), uk = /* @__PURE__ */ G("ZodString", (e, t) => {
  Jc.init(e, t), Dh.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ M_(mk, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ R_(gk, e));
  },
  jwt(e) {
    return this.check(/* @__PURE__ */ X_(Nk, e));
  },
  emoji(e) {
    return this.check(/* @__PURE__ */ F_(wk, e));
  },
  guid(e) {
    return this.check(/* @__PURE__ */ N_(vk, e));
  },
  uuid(e) {
    return this.check(/* @__PURE__ */ z_(Fa, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ C_(Fa, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ D_(Fa, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ L_(Fa, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ H_(bk, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ $_(_k, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ j_(yk, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ B_(kk, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ K_(Ok, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ J_(Pk, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ W_(Sk, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ U_(xk, e));
  },
  ipv4(e) {
    return this.check(/* @__PURE__ */ Z_(Ak, e));
  },
  ipv6(e) {
    return this.check(/* @__PURE__ */ q_(Ek, e));
  },
  cidrv4(e) {
    return this.check(/* @__PURE__ */ G_(Ik, e));
  },
  cidrv6(e) {
    return this.check(/* @__PURE__ */ V_(Tk, e));
  },
  e164(e) {
    return this.check(/* @__PURE__ */ Y_(Mk, e));
  },
  datetime(e) {
    return this.check(/* @__PURE__ */ Q_(fk, e));
  },
  date(e) {
    return this.check(/* @__PURE__ */ ey(dk, e));
  },
  time(e) {
    return this.check(/* @__PURE__ */ ty(hk, e));
  },
  duration(e) {
    return this.check(/* @__PURE__ */ ry(pk, e));
  }
});
function Fe(e) {
  return /* @__PURE__ */ P_(uk, e);
}
var kt = /* @__PURE__ */ G("ZodStringFormat", (e, t) => {
  gt.init(e, t), Dh.init(e, t);
}), fk = /* @__PURE__ */ G("ZodISODateTime", (e, t) => {
  zb.init(e, t), kt.init(e, t);
}), dk = /* @__PURE__ */ G("ZodISODate", (e, t) => {
  Cb.init(e, t), kt.init(e, t);
}), hk = /* @__PURE__ */ G("ZodISOTime", (e, t) => {
  Db.init(e, t), kt.init(e, t);
}), pk = /* @__PURE__ */ G("ZodISODuration", (e, t) => {
  Lb.init(e, t), kt.init(e, t);
}), mk = /* @__PURE__ */ G("ZodEmail", (e, t) => {
  bb.init(e, t), kt.init(e, t);
}), vk = /* @__PURE__ */ G("ZodGUID", (e, t) => {
  gb.init(e, t), kt.init(e, t);
}), Fa = /* @__PURE__ */ G("ZodUUID", (e, t) => {
  wb.init(e, t), kt.init(e, t);
}), gk = /* @__PURE__ */ G("ZodURL", (e, t) => {
  Ab.init(e, t), kt.init(e, t);
}), wk = /* @__PURE__ */ G("ZodEmoji", (e, t) => {
  Eb.init(e, t), kt.init(e, t);
}), bk = /* @__PURE__ */ G("ZodNanoID", (e, t) => {
  Ib.init(e, t), kt.init(e, t);
}), _k = /* @__PURE__ */ G("ZodCUID", (e, t) => {
  Tb.init(e, t), kt.init(e, t);
}), yk = /* @__PURE__ */ G("ZodCUID2", (e, t) => {
  Ob.init(e, t), kt.init(e, t);
}), kk = /* @__PURE__ */ G("ZodULID", (e, t) => {
  Pb.init(e, t), kt.init(e, t);
}), Sk = /* @__PURE__ */ G("ZodXID", (e, t) => {
  Mb.init(e, t), kt.init(e, t);
}), xk = /* @__PURE__ */ G("ZodKSUID", (e, t) => {
  Nb.init(e, t), kt.init(e, t);
}), Ak = /* @__PURE__ */ G("ZodIPv4", (e, t) => {
  Rb.init(e, t), kt.init(e, t);
}), Ek = /* @__PURE__ */ G("ZodIPv6", (e, t) => {
  Hb.init(e, t), kt.init(e, t);
}), Ik = /* @__PURE__ */ G("ZodCIDRv4", (e, t) => {
  $b.init(e, t), kt.init(e, t);
}), Tk = /* @__PURE__ */ G("ZodCIDRv6", (e, t) => {
  Bb.init(e, t), kt.init(e, t);
}), Ok = /* @__PURE__ */ G("ZodBase64", (e, t) => {
  Wb.init(e, t), kt.init(e, t);
}), Pk = /* @__PURE__ */ G("ZodBase64URL", (e, t) => {
  Zb.init(e, t), kt.init(e, t);
}), Mk = /* @__PURE__ */ G("ZodE164", (e, t) => {
  qb.init(e, t), kt.init(e, t);
}), Nk = /* @__PURE__ */ G("ZodJWT", (e, t) => {
  Vb.init(e, t), kt.init(e, t);
}), Lh = /* @__PURE__ */ G("ZodNumber", (e, t) => {
  ph.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Oy(e, r, n, i), e.isFinite = !0;
}, /* @__PURE__ */ rh({
  minValue: (e) => {
    const { minimum: t, exclusiveMinimum: r } = Nr(e);
    return Math.max(t ?? Number.NEGATIVE_INFINITY, r ?? Number.NEGATIVE_INFINITY);
  },
  maxValue: (e) => {
    const { maximum: t, exclusiveMaximum: r } = Nr(e);
    return Math.min(t ?? Number.POSITIVE_INFINITY, r ?? Number.POSITIVE_INFINITY);
  },
  isInt: (e) => {
    const { isInt: t, multipleOf: r } = Nr(e);
    return !!t || !!r?.some(Number.isSafeInteger);
  },
  format: (e) => Nr(e).format ?? null
}, {
  gt(e, t) {
    return this.check(/* @__PURE__ */ cf(e, t));
  },
  gte(e, t) {
    return this.check(/* @__PURE__ */ gl(e, t));
  },
  min(e, t) {
    return this.check(/* @__PURE__ */ gl(e, t));
  },
  lt(e, t) {
    return this.check(/* @__PURE__ */ lf(e, t));
  },
  lte(e, t) {
    return this.check(/* @__PURE__ */ vl(e, t));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ vl(e, t));
  },
  int(e) {
    return this.check(bf(e));
  },
  safe(e) {
    return this.check(bf(e));
  },
  positive(e) {
    return this.check(/* @__PURE__ */ cf(0, e));
  },
  nonnegative(e) {
    return this.check(/* @__PURE__ */ gl(0, e));
  },
  negative(e) {
    return this.check(/* @__PURE__ */ lf(0, e));
  },
  nonpositive(e) {
    return this.check(/* @__PURE__ */ vl(0, e));
  },
  multipleOf(e, t) {
    return this.check(/* @__PURE__ */ uf(e, t));
  },
  step(e, t) {
    return this.check(/* @__PURE__ */ uf(e, t));
  },
  finite() {
    return this;
  }
}));
function Pn(e) {
  return /* @__PURE__ */ ny(Lh, e);
}
var zk = /* @__PURE__ */ G("ZodNumberFormat", (e, t) => {
  Kb.init(e, t), Lh.init(e, t);
});
function bf(e) {
  return /* @__PURE__ */ iy(zk, e);
}
var Ck = /* @__PURE__ */ G("ZodBoolean", (e, t) => {
  Jb.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Py(e, r, n, i);
});
function Wr(e) {
  return /* @__PURE__ */ sy(Ck, e);
}
var Dk = /* @__PURE__ */ G("ZodUnknown", (e, t) => {
  Yb.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ny(e, r, n, i);
});
function mo() {
  return /* @__PURE__ */ ay(Dk);
}
var Lk = /* @__PURE__ */ G("ZodNever", (e, t) => {
  Xb.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => My(e, r, n, i);
});
function Rk(e) {
  return /* @__PURE__ */ oy(Lk, e);
}
var Fk = /* @__PURE__ */ G("ZodArray", (e, t) => {
  Ho(), t_.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ry(e, r, n, i), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ fo(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ fo(1, e));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ yh(e, t));
  },
  length(e, t) {
    return this.check(/* @__PURE__ */ kh(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function vr(e, t) {
  return /* @__PURE__ */ by(Fk, e, t);
}
var Hk = /* @__PURE__ */ G("ZodObject", (e, t) => {
  Ho(), i_.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Fy(e, r, n, i), rw(e, "shape", (r) => r._zod.def.shape, !1);
}, {
  keyof() {
    return vo(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(ur(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(ur(this._zod.def, { catchall: mo() }));
  },
  loose() {
    return this.clone(ur(this._zod.def, { catchall: mo() }));
  },
  strict() {
    return this.clone(ur(this._zod.def, { catchall: Rk() }));
  },
  strip() {
    return this.clone(ur(this._zod.def, { catchall: void 0 }));
  },
  extend(e) {
    return Zg(this, e);
  },
  safeExtend(e) {
    return qg(this, e);
  },
  merge(e) {
    return Gg(this, e);
  },
  pick(e) {
    return Wg(this, e);
  },
  omit(e) {
    return Ug(this, e);
  },
  partial(...e) {
    return Wu(Rh, this, e[0]);
  },
  exactPartial(...e) {
    return Wu(Fh, this, e[0], "exactPartial");
  },
  required(...e) {
    return Vg(Hh, this, e[0]);
  }
});
function Dt(e, t) {
  const r = {
    type: "object",
    shape: e ?? {},
    ..._e(t)
  };
  return new Hk(r);
}
var $k = /* @__PURE__ */ G("ZodUnion", (e, t) => {
  s_.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Hy(e, r, n, i), e.options = t.options;
});
function jk(e, t) {
  return new $k({
    type: "union",
    options: e,
    ..._e(t)
  });
}
var Bk = /* @__PURE__ */ G("ZodIntersection", (e, t) => {
  a_.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => $y(e, r, n, i);
});
function Wk(e, t) {
  return new Bk({
    type: "intersection",
    left: e,
    right: t
  });
}
var _f = /* @__PURE__ */ G("ZodRecord", (e, t) => {
  Ho(), o_.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => By(e, r, n, i), e.keyType = t.keyType, e.valueType = t.valueType;
});
function $o(e, t, r) {
  return !t || !t._zod ? new _f({
    type: "record",
    keyType: Fe(),
    valueType: e,
    ..._e(t)
  }) : new _f({
    type: "record",
    keyType: e,
    valueType: t,
    ..._e(r)
  });
}
var Ql = /* @__PURE__ */ G("ZodEnum", (e, t) => {
  l_.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (n, i, s) => zy(e, n, i, s), e.enum = t.entries, e.options = [...e._zod.values];
  const r = new Set(Object.keys(t.entries));
  e.extract = (n, i) => {
    const s = {};
    for (const a of n) if (r.has(a)) s[a] = t.entries[a];
    else throw new Error(`Key ${a} not found in enum`);
    return new Ql({
      ...t,
      checks: [],
      ..._e(i),
      entries: s
    });
  }, e.exclude = (n, i) => {
    const s = { ...t.entries };
    for (const a of n) if (r.has(a)) delete s[a];
    else throw new Error(`Key ${a} not found in enum`);
    return new Ql({
      ...t,
      checks: [],
      ..._e(i),
      entries: s
    });
  };
});
function vo(e, t) {
  const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
  return new Ql({
    type: "enum",
    entries: r,
    ..._e(t)
  });
}
var Uk = /* @__PURE__ */ G("ZodLiteral", (e, t) => {
  c_.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Cy(e, r, n, i), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
    if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
    return t.values[0];
  } });
});
function ec(e, t) {
  return new Uk({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ..._e(t)
  });
}
var Zk = /* @__PURE__ */ G("ZodTransform", (e, t) => {
  Ho(), u_.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ly(e, r, n, i), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new nh(e.constructor.name);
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
function qk(e) {
  return new Zk({
    type: "transform",
    transform: e
  });
}
var Rh = /* @__PURE__ */ G("ZodOptional", (e, t) => {
  gh.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ch(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function yf(e) {
  return new Rh({
    type: "optional",
    innerType: e
  });
}
var Fh = /* @__PURE__ */ G("ZodExactOptional", (e, t) => {
  f_.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ch(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Gk(e) {
  return new Fh({
    type: "optional",
    innerType: e
  });
}
var Vk = /* @__PURE__ */ G("ZodNullable", (e, t) => {
  d_.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Wy(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function kf(e) {
  return new Vk({
    type: "nullable",
    innerType: e
  });
}
var Kk = /* @__PURE__ */ G("ZodDefault", (e, t) => {
  h_.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Zy(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Jk(e, t) {
  return new Kk({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Yd(t);
    }
  });
}
var Yk = /* @__PURE__ */ G("ZodPrefault", (e, t) => {
  p_.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => qy(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Xk(e, t) {
  return new Yk({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Yd(t);
    }
  });
}
var Hh = /* @__PURE__ */ G("ZodNonOptional", (e, t) => {
  m_.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Uy(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Qk(e, t) {
  return new Hh({
    type: "nonoptional",
    innerType: e,
    ..._e(t)
  });
}
var e0 = /* @__PURE__ */ G("ZodCatch", (e, t) => {
  v_.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Gy(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function t0(e, t) {
  return new e0({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : iw(t)
  });
}
var r0 = /* @__PURE__ */ G("ZodPipe", (e, t) => {
  g_.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Vy(e, r, n, i), e.in = t.in, e.out = t.out;
});
function Sf(e, t) {
  return new r0({
    type: "pipe",
    in: e,
    out: t
  });
}
var n0 = /* @__PURE__ */ G("ZodReadonly", (e, t) => {
  w_.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ky(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function i0(e) {
  return new n0({
    type: "readonly",
    innerType: e
  });
}
var s0 = /* @__PURE__ */ G("ZodCustom", (e, t) => {
  b_.init(e, t), yt.init(e, t), e._zod.processJSONSchema = (r, n, i) => Dy(e, r, n, i);
});
function a0(e, t = {}) {
  return /* @__PURE__ */ _y(s0, e, t);
}
function o0(e, t) {
  return /* @__PURE__ */ yy(e, t);
}
var l0 = [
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
], c0 = [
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
], u0 = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
], f0 = [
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
function tc(e) {
  return c0.find((t) => t.id === e) || null;
}
function $h(e) {
  if (!e || e.length > 1024 || e.startsWith("/") || e.endsWith("/") || /[\u0000-\u001f\u007f\\]/.test(e) || /^[A-Za-z]:/.test(e)) return !1;
  for (const t of e.split("/"))
    if (!t || t === "." || t === ".." || new TextEncoder().encode(t).length > 255) return !1;
  return !0;
}
var un = Fe().refine((e) => $h(e), { message: "Path must be a safe relative package path." }).refine((e) => e.startsWith("app/"), { message: "Application paths must be under app/." }), jh = Dt({
  html: un.optional(),
  module: un.optional(),
  worker: un.optional(),
  variant: $o(Fe().min(1).max(64), Dt({
    html: un.optional(),
    module: un.optional()
  })).optional()
}).refine((e) => !!(e.html || e.module || e.worker || e.variant && Object.keys(e.variant).length), { message: "Entry must define html, module, worker or at least one variant." }), d0 = Dt({
  format: ec("hmng"),
  formatVersion: Pn().int().min(1),
  id: Fe().regex(/^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/, "Invalid application id.").min(3).max(128),
  name: Fe().min(1).max(60),
  version: Fe().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, "Invalid semantic version."),
  description: Fe().max(200).optional(),
  author: Fe().max(80).optional(),
  license: Fe().max(40).optional(),
  homepage: Fe().url().optional(),
  icon: un.optional(),
  category: vo(u0).optional(),
  createdAt: Fe().optional(),
  entry: jh,
  runtimes: vr(Fe().min(1).max(48)).min(1),
  requiredRuntimes: vr(Fe().min(1).max(48)).optional(),
  window: Dt({
    width: Pn().int().min(160).max(8192).optional(),
    height: Pn().int().min(160).max(8192).optional(),
    minWidth: Pn().int().min(120).max(8192).optional(),
    minHeight: Pn().int().min(120).max(8192).optional(),
    resizable: Wr().optional()
  }).optional(),
  permissions: vr(vo(l0)).default([]),
  network: Dt({ allowedHosts: vr(Fe().min(1).max(253)).max(64).optional() }).optional(),
  capabilities: Dt({ wasm: Dt({
    gc: Wr().optional(),
    simd: Wr().optional(),
    threads: Wr().optional(),
    exceptions: Wr().optional(),
    componentModel: Wr().optional()
  }).optional() }).optional(),
  compatibility: Dt({ minRuntime: Fe().optional() }).optional(),
  imports: $o(Fe().min(1).max(120), Fe().min(1).max(120)).optional(),
  dependencies: vr(Dt({
    name: Fe().min(1).max(120),
    version: Fe().max(60).optional(),
    shared: Wr().optional(),
    bundled: Wr().optional()
  })).optional(),
  source: Dt({
    languages: vr(Fe()).optional(),
    adapters: vr(Fe()).optional()
  }).optional(),
  build: Dt({
    compiler: Fe().optional(),
    compilerVersion: Fe().optional(),
    builtAt: Fe().optional()
  }).optional(),
  signature: Dt({ path: un.or(ec("META-INF/signature.json")).optional() }).optional(),
  update: Dt({
    feed: Fe().optional(),
    channel: Fe().optional()
  }).optional()
}).catchall(mo()), h0 = Dt({
  id: Fe().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/, "Invalid module id."),
  type: vo(f0),
  path: un,
  language: Fe().max(40).optional(),
  entry: Wr().optional(),
  dependencies: vr(Fe().min(1).max(120)).optional(),
  features: $o(Fe(), Wr()).optional(),
  integrity: Fe().regex(/^sha256-[0-9a-f]{64}$/).optional()
}).catchall(mo()), p0 = Dt({
  path: un,
  mediaType: Fe().min(1).max(120),
  size: Pn().int().min(0).optional()
}), m0 = Dt({
  format: Pn().int().min(1),
  entry: jh,
  modules: vr(h0).default([]),
  assets: vr(p0).default([]),
  packages: vr(Fe().min(1)).default([])
}), v0 = Dt({
  algorithm: ec("sha256"),
  files: $o(Fe(), Dt({
    size: Pn().int().min(0),
    sha256: Fe().regex(/^[0-9a-f]{64}$/)
  }))
});
function g0(e) {
  const t = d0.safeParse(e);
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
function w0(e) {
  const t = e.toLowerCase();
  if (/^(text\/|application\/(json|xml|javascript|x-javascript))/.test(t)) return !0;
  if (t.includes("/")) return t === "image/svg+xml";
  const r = jo(t);
  return /^(text\/|application\/(json|xml|javascript))/.test(r) || r === "image/svg+xml";
}
var b0 = new TextEncoder(), _0 = new TextDecoder("utf-8", { fatal: !1 });
function xf(e) {
  return b0.encode(e);
}
function Mr(e) {
  return _0.decode(e);
}
function y0(e) {
  let t = "";
  for (let r = 0; r < e.length; r++) t += e[r].toString(16).padStart(2, "0");
  return t;
}
function ua(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode.apply(null, Array.from(e.subarray(n, n + 32768)));
  return btoa(t);
}
function go(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++) r[n] = t.charCodeAt(n);
  return r;
}
var SA = (() => {
  const e = /* @__PURE__ */ new Uint32Array(256);
  for (let t = 0; t < 256; t++) {
    let r = t;
    for (let n = 0; n < 8; n++) r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
    e[t] = r >>> 0;
  }
  return e;
})();
async function Af(e) {
  const t = globalThis.crypto?.subtle;
  if (!t) throw new ie("HMNG_INTEGRITY", "SHA-256 is not available in this environment.");
  const r = new Uint8Array(e.byteLength);
  r.set(e);
  const n = await t.digest("SHA-256", r.buffer);
  return y0(new Uint8Array(n));
}
function k0(e, t = "path") {
  if (!$h(e)) throw new ie("HMNG_UNSAFE_PATH", `Unsafe ${t}: "${e}".`);
}
function Ef(e) {
  const t = [];
  for (const r of e.replace(/\\/g, "/").split("/"))
    if (!(!r || r === "."))
      if (r === "..") {
        if (!t.length) return "";
        t.pop();
      } else t.push(r);
  return t.join("/");
}
function Bh(e, t) {
  if (t.startsWith("/")) return Ef("app/" + t.replace(/^\/+/, ""));
  const r = e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "";
  return Ef(r ? `${r}/${t}` : t);
}
function If(e) {
  return String(e).replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
function S0(e, t) {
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
var fr = Uint8Array, $i = Uint16Array, x0 = Int32Array, Wh = new fr([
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
]), Uh = new fr([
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
]), A0 = new fr([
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
]), Zh = function(e, t) {
  for (var r = new $i(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
  for (var i = new x0(r[30]), n = 1; n < 30; ++n) for (var s = r[n]; s < r[n + 1]; ++s) i[s] = s - r[n] << 5 | n;
  return {
    b: r,
    r: i
  };
}, qh = Zh(Wh, 2), Gh = qh.b, E0 = qh.r;
Gh[28] = 258, E0[258] = 28;
var Vh = Zh(Uh, 0), I0 = Vh.b, xA = Vh.r, rc = new $i(32768);
for (var dt = 0; dt < 32768; ++dt) {
  var An = (dt & 43690) >> 1 | (dt & 21845) << 1;
  An = (An & 52428) >> 2 | (An & 13107) << 2, An = (An & 61680) >> 4 | (An & 3855) << 4, rc[dt] = ((An & 65280) >> 8 | (An & 255) << 8) >> 1;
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
      for (var u = i << 4 | e[i], f = t - e[i], d = a[e[i] - 1]++ << f, h = d | (1 << f) - 1; d <= h; ++d) o[rc[d] >> c] = u;
  } else
    for (o = new $i(n), i = 0; i < n; ++i) e[i] && (o[i] = rc[a[e[i] - 1]++] >> 15 - e[i]);
  return o;
}), va = new fr(288);
for (var dt = 0; dt < 144; ++dt) va[dt] = 8;
for (var dt = 144; dt < 256; ++dt) va[dt] = 9;
for (var dt = 256; dt < 280; ++dt) va[dt] = 7;
for (var dt = 280; dt < 288; ++dt) va[dt] = 8;
var Kh = new fr(32);
for (var dt = 0; dt < 32; ++dt) Kh[dt] = 5;
var T0 = /* @__PURE__ */ Js(va, 9, 1), O0 = /* @__PURE__ */ Js(Kh, 5, 1), wl = function(e) {
  for (var t = e[0], r = 1; r < e.length; ++r) e[r] > t && (t = e[r]);
  return t;
}, Tr = function(e, t, r) {
  var n = t / 8 | 0;
  return (e[n] | e[n + 1] << 8) >> (t & 7) & r;
}, bl = function(e, t) {
  var r = t / 8 | 0;
  return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (t & 7);
}, P0 = function(e) {
  return (e + 7) / 8 | 0;
}, Qc = function(e, t, r) {
  return (t == null || t < 0) && (t = 0), (r == null || r > e.length) && (r = e.length), new fr(e.subarray(t, r));
}, M0 = [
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
], lr = function(e, t, r) {
  var n = new Error(t || M0[e]);
  if (n.code = e, Error.captureStackTrace && Error.captureStackTrace(n, lr), !r) throw n;
  return n;
}, N0 = function(e, t, r, n) {
  var i = e.length, s = n ? n.length : 0, a = i * 8, o = !r, c = t.i, u = o || c != 2, f = t.f || 0, d = t.p || 0, h = t.b || 0, p = t.l, m = t.d, w = t.m, g = t.n;
  if (!i || f && !p) return o ? new fr(0) : r.subarray(0, t.b || 0);
  o && (r = new fr(i * 3));
  var k = function(mt) {
    var Pe = r.length;
    if (mt > Pe) {
      var Re = new fr(Math.max(Pe * 2, mt));
      Re.set(r), r = Re;
    }
  };
  do {
    if (!p) {
      f = Tr(e, d, 1);
      var A = Tr(e, d + 1, 3);
      if (d += 3, A)
        if (A == 1) p = T0, m = O0, w = 9, g = 5;
        else if (A == 2) {
          var O = Tr(e, d, 31) + 257, E = Tr(e, d + 10, 15) + 4, L = O + Tr(e, d + 5, 31) + 1;
          d += 14;
          for (var z = new fr(L), $ = new fr(19), q = 0; q < E; ++q) $[A0[q]] = Tr(e, d + q * 3, 7);
          d += E * 3;
          for (var le = wl($), ae = (1 << le) - 1, B = Js($, le, 1), q = 0; q < L; ) {
            var ee = B[Tr(e, d, ae)];
            d += ee & 15;
            var b = ee >> 4;
            if (b < 16) z[q++] = b;
            else {
              var te = 0, ge = 0;
              for (b == 16 ? (ge = 3 + Tr(e, d, 3), d += 2, te = z[q - 1]) : b == 17 ? (ge = 3 + Tr(e, d, 7), d += 3) : b == 18 && (ge = 11 + Tr(e, d, 127), d += 7); ge--; ) z[q++] = te;
            }
          }
          var Ee = z.subarray(0, O), Oe = z.subarray(O);
          w = wl(Ee), g = wl(Oe), p = Js(Ee, w, 1), m = Js(Oe, g, 1);
        } else lr(1);
      else {
        var b = P0(d) + 4, S = e[b - 4] | e[b - 3] << 8, y = b + S;
        if (y > i) {
          c && lr(0);
          break;
        }
        u && k(h + S), r.set(e.subarray(b, Math.min(y, b + r.length - h)), h), t.b = h += S, t.p = d = y * 8, t.f = f;
        continue;
      }
      if (d > a) {
        c && lr(0);
        break;
      }
    }
    u && k(h + 131072);
    for (var Z = (1 << w) - 1, K = (1 << g) - 1, se = d; ; se = d) {
      var te = p[bl(e, d) & Z], ue = te >> 4;
      if (d += te & 15, d > a) {
        c && lr(0);
        break;
      }
      if (te || lr(2), ue < 256) r[h++] = ue;
      else if (ue == 256) {
        se = d, p = null;
        break;
      } else {
        var Ie = ue - 254;
        if (ue > 264) {
          var q = ue - 257, ce = Wh[q];
          Ie = Tr(e, d, (1 << ce) - 1) + Gh[q], d += ce;
        }
        var xe = m[bl(e, d) & K], Te = xe >> 4;
        xe || lr(3), d += xe & 15;
        var Oe = I0[Te];
        if (Te > 3) {
          var ce = Uh[Te];
          Oe += bl(e, d) & (1 << ce) - 1, d += ce;
        }
        if (d > a) {
          c && lr(0);
          break;
        }
        u && k(h + 131072);
        var De = h + Ie;
        if (h < Oe) {
          var Ve = s - Oe, Ye = Math.min(Oe, De);
          for (Ve + h < 0 && lr(3); h < Ye; ++h) r[h] = n[Ve + h];
        }
        for (; h < De; ++h) r[h] = r[h - Oe];
      }
    }
    t.l = p, t.p = se, t.b = h, t.f = f, p && (f = 1, t.m = w, t.d = m, t.n = g);
  } while (!f && (u || h < r.length));
  return h != r.length && o ? Qc(r, 0, h) : r.subarray(0, h);
}, z0 = /* @__PURE__ */ new fr(0), Gr = function(e, t) {
  return e[t] | e[t + 1] << 8;
}, wr = function(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, Ys = function(e, t) {
  return wr(e, t) + wr(e, t + 4) * 4294967296;
};
function C0(e, t) {
  return N0(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var nc = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), D0 = 0;
try {
  nc.decode(z0, { stream: !0 }), D0 = 1;
} catch {
}
var L0 = function(e) {
  for (var t = "", r = 0; ; ) {
    var n = e[r++], i = (n > 127) + (n > 223) + (n > 239);
    if (r + i > e.length) return {
      s: t,
      r: Qc(e, r - 1)
    };
    i ? i == 3 ? (n = ((n & 15) << 18 | (e[r++] & 63) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) - 65536, t += String.fromCharCode(55296 | n >> 10, 56320 | n & 1023)) : i & 1 ? t += String.fromCharCode((n & 31) << 6 | e[r++] & 63) : t += String.fromCharCode((n & 15) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) : t += String.fromCharCode(n);
  }
};
function Tf(e, t) {
  if (t) {
    for (var r = "", n = 0; n < e.length; n += 16384) r += String.fromCharCode.apply(null, e.subarray(n, n + 16384));
    return r;
  } else {
    if (nc) return nc.decode(e);
    var i = L0(e), s = i.s, r = i.r;
    return r.length && lr(8), s;
  }
}
var R0 = function(e, t) {
  return t + 30 + Gr(e, t + 26) + Gr(e, t + 28);
}, F0 = function(e, t, r) {
  return t ? Tf(e) : r ? r(e) : Tf(e, !0);
}, H0 = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
}, $0 = function(e, t, r) {
  var n = Gr(e, t + 28), i = Gr(e, t + 30), s = F0(e.subarray(t + 46, t + 46 + n), Gr(e, t + 8) & 2048, r), a = t + 46 + n, o = j0(e, a, i, wr(e, t + 20), wr(e, t + 24), wr(e, t + 42)), c = o[0], u = o[1], f = o[2];
  return [
    Gr(e, t + 10),
    H0(wr(e, t + 12)),
    c,
    u,
    s,
    a + i + Gr(e, t + 32),
    wr(e, t + 38),
    f
  ];
}, j0 = function(e, t, r, n, i, s) {
  var a = n == 4294967295, o = i == 4294967295, c = s == 4294967295, u = t + r;
  if (a + o + c) {
    for (; t + 4 < u; t += 4 + Gr(e, t + 2)) if (Gr(e, t) == 1) return [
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
function B0(e, t) {
  for (var r = /* @__PURE__ */ Object.create(null), n = e.length, i = n - 22; wr(e, i) != 101010256; --i) (i < 0 || n - i > 65558) && lr(13);
  var s = Gr(e, i + 8), a = wr(e, i + 16);
  if (wr(e, i - 20) == 117853008) {
    var o = Ys(e, i - 12);
    wr(e, o) == 101075792 && (s = wr(e, o + 32), a = Ys(e, o + 48));
  }
  if (!s) return r;
  for (var c = t && t.filter, u = t && t.filenameDecoder, f = 0; f < s; ++f) {
    var d = $0(e, a, u), h = d[0], p = d[1], m = d[2], w = d[3], g = d[4], k = d[5], A = d[6], b = R0(e, d[7]);
    a = k, (a > n || b + m > n || h == 8 && w > m * 1032) && lr(13), (!c || c({
      name: g,
      compression: h,
      mtime: p,
      attrs: A,
      size: m,
      originalSize: w
    })) && (h ? h == 8 ? r[g] = C0(e.subarray(b, b + m), { out: new fr(w) }) : lr(14, "unknown compression type " + h) : r[g] = Qc(e, b, b + m));
  }
  return r;
}
var eu = {
  maxEntries: 4096,
  maxFileSize: 134217728,
  maxTotalSize: 402653184,
  maxRatio: 200,
  maxPackageSize: 536870912,
  maxManifestSize: 2097152
}, W0 = 101010256, U0 = 33639248, Z0 = 67324752;
function Jt(e, t) {
  return e.getUint16(t, !0);
}
function En(e, t) {
  return e.getUint32(t, !0);
}
function q0(e, t = eu) {
  if (!(e instanceof Uint8Array)) throw new ie("HMNG_BAD_ZIP", "The package is not a byte buffer.");
  if (e.length < 22) throw new ie("HMNG_BAD_ZIP", "The file is too small to be an HMNG package.");
  if (e.length > t.maxPackageSize) throw new ie("HMNG_TOO_LARGE", `The package is ${(e.length / 1048576).toFixed(1)} MB; the limit is ${Math.round(t.maxPackageSize / 1048576)} MB.`);
  const r = new DataView(e.buffer, e.byteOffset, e.byteLength), n = Math.max(0, e.length - 65557);
  let i = -1;
  for (let k = e.length - 22; k >= n; k--) if (r.getUint32(k, !0) === W0) {
    const A = Jt(r, k + 20);
    if (k + 22 + A === e.length) {
      i = k;
      break;
    }
  }
  if (i < 0) throw new ie("HMNG_BAD_ZIP", "The file is not a ZIP-compatible HMNG package.");
  const s = Jt(r, i + 4), a = Jt(r, i + 6), o = Jt(r, i + 8), c = Jt(r, i + 10), u = En(r, i + 12), f = En(r, i + 16);
  if (s !== 0 || a !== 0 || o !== c) throw new ie("HMNG_BAD_ZIP", "Multi-disk archives are not supported.");
  if (c === 65535 || f === 4294967295 || u === 4294967295) throw new ie("HMNG_BAD_ZIP", "ZIP64 archives are not supported. Rebuild the package without ZIP64.");
  if (c > t.maxEntries) throw new ie("HMNG_TOO_LARGE", `The package has ${c} entries; the limit is ${t.maxEntries}.`);
  if (f + u > i) throw new ie("HMNG_BAD_ZIP", "The ZIP central directory is outside the file.");
  const d = [], h = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let m = f, w = 0;
  const g = new TextDecoder("utf-8", { fatal: !0 });
  for (let k = 0; k < c; k++) {
    if (m + 46 > e.length || En(r, m) !== U0) throw new ie("HMNG_BAD_ZIP", "The ZIP central directory is damaged.");
    const A = Jt(r, m + 8), b = Jt(r, m + 10), S = En(r, m + 16), y = En(r, m + 20), O = En(r, m + 24), E = Jt(r, m + 28), L = Jt(r, m + 30), z = Jt(r, m + 32), $ = En(r, m + 42);
    if (m + 46 + E + L + z > e.length) throw new ie("HMNG_BAD_ZIP", "The ZIP central directory entry is truncated.");
    let q;
    try {
      q = g.decode(e.subarray(m + 46, m + 46 + E));
    } catch {
      throw new ie("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (A & 1) throw new ie("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${q}".`);
    if (b !== 0 && b !== 8) throw new ie("HMNG_UNSUPPORTED_METHOD", `Unsupported compression method ${b} for "${q}".`);
    if (y === 4294967295 || O === 4294967295 || $ === 4294967295) throw new ie("HMNG_BAD_ZIP", "ZIP64 entries are not supported.");
    if (k0(q, "archive entry path"), h.has(q)) throw new ie("HMNG_DUPLICATE_ENTRY", `Duplicate archive entry: "${q}".`);
    const le = q.toLowerCase();
    if (p.has(le)) throw new ie("HMNG_DUPLICATE_ENTRY", `Archive entries differ only by case: "${q}".`);
    if (h.add(q), p.add(le), O > t.maxFileSize) throw new ie("HMNG_TOO_LARGE", `Entry "${q}" is too large (${O} bytes).`);
    if (y > e.length) throw new ie("HMNG_BAD_ZIP", `Entry "${q}" has an invalid compressed size.`);
    if (b !== 0 && O > 0) {
      const Ee = O / Math.max(y, 1);
      if (Ee > t.maxRatio) throw new ie("HMNG_TOO_LARGE", `Entry "${q}" exceeds the maximum compression ratio (${Math.round(Ee)}:1).`);
    }
    if (w += O, w > t.maxTotalSize) throw new ie("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
    if ($ + 30 > e.length || En(r, $) !== Z0) throw new ie("HMNG_BAD_ZIP", `The local header for "${q}" is damaged.`);
    const ae = Jt(r, $ + 6), B = Jt(r, $ + 8), ee = Jt(r, $ + 26), te = Jt(r, $ + 28);
    if (ae & 1) throw new ie("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${q}".`);
    if (B !== b) throw new ie("HMNG_BAD_ZIP", `Compression method mismatch for "${q}".`);
    if ($ + 30 + ee + te > e.length) throw new ie("HMNG_BAD_ZIP", `The local header for "${q}" is truncated.`);
    let ge;
    try {
      ge = g.decode(e.subarray($ + 30, $ + 30 + ee));
    } catch {
      throw new ie("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (ge !== q) throw new ie("HMNG_BAD_ZIP", `Local and central entry names differ for "${q}".`);
    if ($ + 30 + ee + te + y > e.length) throw new ie("HMNG_BAD_ZIP", `Entry "${q}" data extends past the end of the file.`);
    d.push({
      name: q,
      flags: A,
      method: b,
      crc32: S,
      compressedSize: y,
      uncompressedSize: O,
      localHeaderOffset: $
    }), m += 46 + E + L + z;
  }
  return {
    entries: d,
    totalUncompressed: w
  };
}
function G0(e, t, r = eu) {
  let n;
  try {
    n = B0(e);
  } catch (s) {
    throw new ie("HMNG_BAD_ZIP", `The package could not be decompressed: ${s instanceof Error ? s.message : String(s)}`);
  }
  if (Object.keys(n).length !== t.entries.length) throw new ie("HMNG_BAD_ZIP", "The archive entry count changed while reading.");
  let i = 0;
  for (const s of t.entries) {
    const a = n[s.name];
    if (!(a instanceof Uint8Array)) throw new ie("HMNG_BAD_ZIP", `Entry "${s.name}" is missing after extraction.`);
    if (a.byteLength !== s.uncompressedSize) throw new ie("HMNG_BAD_ZIP", `Entry "${s.name}" has an unexpected size.`);
    if (i += a.byteLength, i > r.maxTotalSize) throw new ie("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
  }
  return n;
}
var V0 = /^(mimetype|hmng\.json|integrity\.json|index\/.*|META-INF\/.*|app\/.*)$/;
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
function K0(e, t) {
  return JSON.stringify(wo(e)) === JSON.stringify(wo(t));
}
async function mi(e, t = {}) {
  const r = {
    ...eu,
    ...t.limits || {}
  }, n = q0(e, r), i = n.entries.map((B) => B.name);
  if (i[0] !== "mimetype") throw new ie("HMNG_BAD_MIMETYPE", 'The first archive entry must be "mimetype".');
  if (n.entries[0].method !== 0) throw new ie("HMNG_BAD_MIMETYPE", 'The "mimetype" entry must be stored without compression.');
  for (const B of i) if (!V0.test(B)) throw new ie("HMNG_UNKNOWN_ENTRY", `Unknown top-level entry in package: "${B}".`);
  if (!i.includes("hmng.json")) throw new ie("HMNG_MISSING_ENTRY", 'The package is missing "hmng.json".');
  if (!i.includes("index/modules.json")) throw new ie("HMNG_MISSING_ENTRY", 'The package is missing "index/modules.json".');
  if (!i.includes("integrity.json")) throw new ie("HMNG_MISSING_ENTRY", 'The package is missing "integrity.json".');
  const s = G0(e, n, r), a = s.mimetype;
  if (Mr(a) !== "application/x-hummingos-package") throw new ie("HMNG_BAD_MIMETYPE", 'The "mimetype" entry does not match the HMNG media type.');
  const o = s["hmng.json"];
  if (o.byteLength > r.maxManifestSize) throw new ie("HMNG_TOO_LARGE", "The manifest is larger than the allowed limit.");
  let c;
  try {
    c = JSON.parse(Mr(o));
  } catch (B) {
    throw new ie("HMNG_MANIFEST_INVALID", `"hmng.json" is not valid JSON: ${B instanceof Error ? B.message : String(B)}`);
  }
  if (!c || typeof c != "object" || Array.isArray(c)) throw new ie("HMNG_MANIFEST_INVALID", "The manifest must be a JSON object.");
  const u = Number(c.formatVersion);
  if (Number.isFinite(u) && u > 1) throw new ie("HMNG_UNSUPPORTED_VERSION", `Unsupported HMNG format version ${u}. This runtime supports version 1.`);
  const f = g0(c);
  if (!f.ok || !f.manifest) throw new ie("HMNG_MANIFEST_INVALID", `The manifest is not valid: ${f.errors.join("; ")}`);
  const d = f.manifest;
  for (const B of Va(d.entry)) if (!s[B]) throw new ie("HMNG_MISSING_ENTRY", `The entry file is missing: "${B}".`);
  if (d.icon && !s[d.icon]) throw new ie("HMNG_MISSING_ENTRY", `The icon file is missing: "${d.icon}".`);
  const h = s["index/modules.json"];
  let p;
  try {
    p = JSON.parse(Mr(h));
  } catch (B) {
    throw new ie("HMNG_INDEX_INVALID", `"index/modules.json" is not valid JSON: ${B instanceof Error ? B.message : String(B)}`);
  }
  const m = m0.safeParse(p);
  if (!m.success) throw new ie("HMNG_INDEX_INVALID", `The module index is not valid: ${m.error.issues.map((B) => B.message).join("; ")}`);
  const w = m.data;
  if (!K0(w.entry, d.entry)) throw new ie("HMNG_INDEX_INVALID", "The module index entry does not match the manifest entry.");
  const g = /* @__PURE__ */ new Set();
  for (const B of w.modules) {
    if (g.has(B.id)) throw new ie("HMNG_INDEX_INVALID", `Duplicate module id in the index: "${B.id}".`);
    if (g.add(B.id), !s[B.path]) throw new ie("HMNG_INDEX_INVALID", `Index module file is missing: "${B.path}".`);
  }
  for (const B of w.assets) if (!s[B.path]) throw new ie("HMNG_INDEX_INVALID", `Index asset file is missing: "${B.path}".`);
  const k = new Set(Va(w.entry));
  for (const B of Va(d.entry)) if (!k.has(B)) throw new ie("HMNG_INDEX_INVALID", `The index does not list the entry file "${B}".`);
  const A = new Set(w.packages);
  for (const B of Object.keys(d.imports || {})) if (!A.has(B)) throw new ie("HMNG_INDEX_INVALID", `The index packages list must include "${B}".`);
  const b = s["integrity.json"];
  let S;
  try {
    S = JSON.parse(Mr(b));
  } catch (B) {
    throw new ie("HMNG_INTEGRITY", `"integrity.json" is not valid JSON: ${B instanceof Error ? B.message : String(B)}`);
  }
  const y = v0.safeParse(S);
  if (!y.success) throw new ie("HMNG_INTEGRITY", "The integrity record is not valid.");
  const O = y.data, E = i.filter((B) => B !== "mimetype" && B !== "integrity.json" && !B.startsWith("META-INF/"));
  for (const B of E) {
    const ee = O.files[B];
    if (!ee) throw new ie("HMNG_INTEGRITY", `No integrity record for "${B}".`);
    const te = s[B];
    if (ee.size !== te.byteLength) throw new ie("HMNG_INTEGRITY", `Size mismatch for "${B}".`);
    if (await Af(te) !== ee.sha256) throw new ie("HMNG_INTEGRITY", `Checksum mismatch for "${B}". The package is corrupted or was changed.`);
  }
  for (const B of Object.keys(O.files)) if (!E.includes(B)) throw new ie("HMNG_INTEGRITY", `The integrity record lists an unexpected file "${B}".`);
  const L = await Af(b), z = [];
  let $ = !1, q = null, le, ae;
  if (d.signature) {
    $ = !0;
    const B = d.signature.path || "META-INF/signature.json", ee = s[B];
    if (!ee) throw new ie("HMNG_SIGNATURE_INVALID", `The signature file "${B}" is missing.`);
    let te;
    try {
      te = JSON.parse(Mr(ee));
    } catch {
      throw new ie("HMNG_SIGNATURE_INVALID", "The signature file is not valid JSON.");
    }
    if (te.algorithm !== "Ed25519") throw new ie("HMNG_SIGNATURE_INVALID", `Unsupported signature algorithm "${String(te.algorithm)}".`);
    if (!te.publicKey || !te.signature) throw new ie("HMNG_SIGNATURE_INVALID", "The signature record is incomplete.");
    if (le = typeof te.publisher == "string" ? te.publisher : void 0, ae = typeof te.keyId == "string" ? te.keyId : void 0, t.verifySignature !== !1) {
      const ge = globalThis.crypto?.subtle;
      let Ee = null;
      try {
        if (!ge) throw new Error("WebCrypto is not available.");
        const Oe = go(te.publicKey), Z = go(te.signature), K = await ge.importKey("raw", Oe, { name: "Ed25519" }, !1, ["verify"]);
        Ee = await ge.verify("Ed25519", K, Z, b);
      } catch (Oe) {
        const Z = Oe instanceof Error ? Oe.message : String(Oe);
        if (/not supported|unsupported|NotSupported|unrecognized|invalid algorithm|unknown/i.test(Z) || !ge)
          Ee = null, z.push("Ed25519 signature verification is not supported by this browser. The package is signed but its publisher could not be verified here.");
        else throw new ie("HMNG_SIGNATURE_INVALID", `The package signature is not valid: ${Z}`);
      }
      if (Ee === !1) throw new ie("HMNG_SIGNATURE_INVALID", "The package signature is not valid.");
      q = Ee;
    }
  }
  return {
    manifest: d,
    files: s,
    moduleIndex: w,
    integrity: O,
    contentHash: L,
    signed: $,
    signatureValid: q,
    publisher: le,
    keyId: ae,
    warnings: z
  };
}
var tu = [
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
], Jh = new Set(tu.map((e) => e.id)), ru = [
  "browser",
  "files",
  "editor",
  "console"
], Yh = [
  "browser",
  "files",
  "console",
  "settings"
], J0 = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
];
function Xh(e) {
  return e.runtime === "builtin" && e.component ? e.id === "browser" ? "HummingWeb" : e.component.charAt(0).toUpperCase() + e.component.slice(1) : e.id.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app";
}
function bo(e, t = !1) {
  if (!e) return "";
  const r = e.icon || e.iconFallback || `./assets/apps/${Xh(e)}/img/icon.png`;
  return t && e.runtime === "builtin" && /\/icon\.png$/i.test(r) ? r.replace(/\/icon\.png$/i, "/icon-humming.png") : r;
}
function Qh(e) {
  if (!e) return "";
  const t = e.icon || e.iconFallback || `./assets/apps/${Xh(e)}/img/icon.png`;
  return e.runtime === "builtin" && /\/icon-humming\.png$/i.test(t) ? t.replace(/\/icon-humming\.png$/i, "/icon.png") : t;
}
var Y0 = "hummingos.custom-apps.v1", Of = "legacyCustomAppsMigratedV1", ep = 524288, X0 = 4194304, Q0 = 64;
function Pf(e) {
  return J0.includes(e) ? e : "Utilities";
}
function Mf(e, t) {
  const r = t[e];
  if (!r || r.byteLength > ep) return "";
  const n = jo(e);
  return /^image\//i.test(n) ? `data:${n};base64,${ua(r)}` : "";
}
function e1(e) {
  const t = {};
  let r = 0, n = 0;
  for (const [i, s] of Object.entries(e || {})) {
    if (typeof s != "string") continue;
    const a = String(i).replace(/\\/g, "/").replace(/^\.?\//, "");
    if (!(!a || a.includes("..") || a.startsWith("/") || /\0/.test(a)) && /\.(html?|css|js|mjs|json|txt|md|svg|png|jpe?g|webp|gif|ico|wasm)$/i.test(a)) {
      if (/\.(png|jpe?g|webp|gif|ico|wasm)$/i.test(a) && /^data:/i.test(s) ? r += Math.floor(s.length * 0.75) : r += s.length, ++n > Q0) throw new Error("The app has too many files (maximum 64).");
      if (r > X0) throw new Error("The app files are larger than 4 MB. Use an HMNG package for larger apps.");
      t[a] = s;
    }
  }
  return t;
}
var t1 = class {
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
    if (!(e instanceof Uint8Array)) throw new ie("HMNG_BAD_REQUEST", "The package data is missing.");
    if (!this.storage) throw new ie("HMNG_INSTALL_FAILED", "Application storage is not available.");
    const r = await mi(e), n = r.manifest;
    if (Jh.has(n.id)) throw new ie("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const i = this.registry.find(n.id) || null;
    if (i && i.source === "builtin") throw new ie("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const s = n.permissions, a = t.permissions ? s.filter((f) => t.permissions.includes(f)) : i?.grantedPermissions ? s.filter((f) => i.grantedPermissions.includes(f)) : s, o = n.icon ? Mf(n.icon, r.files) : "", c = this.recordFromManifest(n, o, e.byteLength, a, i, r.signed && r.signatureValid === !0, r.publisher), u = {
      ...c,
      status: "installing"
    };
    i || await this.registry.saveInstalled(u);
    try {
      await this.storage.appWritePackage(n.id, e);
    } catch (f) {
      throw i || await this.registry.removeInstalled(n.id), new ie("HMNG_INSTALL_FAILED", "The application package could not be saved: " + (f instanceof Error ? f.message : String(f)));
    }
    return await this.registry.saveInstalled(c), i && await this.storage.setSystemMetadata?.("appUpdated:" + n.id, Date.now()), c;
  }
  async installHtml(e, t = {}) {
    const r = String(e.name || "").trim().slice(0, 60);
    if (!r) throw new Error("Enter an app name first.");
    const n = e1(e.files || {});
    e.html && !n["index.html"] && (n["index.html"] = e.html);
    const i = e.entry && n[e.entry] ? e.entry : n["index.html"] ? "index.html" : Object.keys(n).find((h) => /\.html?$/i.test(h));
    if (!i || !n[i]) throw new Error("An HTML application needs an index.html file.");
    const s = e.id ? this.registry.find(e.id) : null, a = new Set(this.registry.getAll().map((h) => h.id)), o = e.id && /^(custom-[a-z0-9-]+|[a-z0-9][a-z0-9-]*(?:\.[a-z0-9][a-z0-9-]*)+)$/i.test(e.id) ? e.id : "custom-" + (r.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app");
    let c = o, u = 2;
    for (; !s && a.has(c); ) c = o + "-" + u++;
    const f = typeof e.icon == "string" && /^data:image\//i.test(e.icon) && e.icon.length < ep ? e.icon : s?.icon || "", d = {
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
    if (!this.storage?.storePut || await this.storage.getSystemMetadata?.(Of, !1) === !0) return 0;
    let e = 0;
    try {
      const t = localStorage.getItem(Y0), r = t ? JSON.parse(t) : [];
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
}, Ha = "apps";
function Nf(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.id == "string" && typeof t.name == "string" && (t.runtime === "html" || t.runtime === "hmng");
}
var r1 = class {
  storage;
  installed = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.installed = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(Ha);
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
    return [...tu, ...this.installed.filter((e) => !Jh.has(e.id))];
  }
  find(e) {
    return this.getAll().find((t) => t.id === e);
  }
  async saveInstalled(e) {
    if (!this.storage?.storePut) throw new Error("Application storage is not available.");
    await this.storage.storePut(Ha, e);
    const t = this.installed.findIndex((r) => r.id === e.id);
    t >= 0 ? this.installed[t] = e : this.installed.push(e), this.installed.sort((r, n) => r.name.localeCompare(n.name));
  }
  async removeInstalled(e) {
    this.storage?.storeDelete && await this.storage.storeDelete(Ha, e), this.installed = this.installed.filter((t) => t.id !== e);
  }
  async listIncomplete() {
    if (!this.storage?.storeGetAll) return [];
    try {
      return (await this.storage.storeGetAll(Ha)).filter(Nf).filter((e) => e.status === "installing");
    } catch {
      return [];
    }
  }
};
function n1(e) {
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
var i1 = `                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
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
                                                                      ..`, zf = "hummingos.terminal.fs.v1", Ht = "/home/hummingbird", Ka = Ht + "/Workspace", Zr = [
  "/",
  "/home",
  Ht,
  Ka,
  Ht + "/Downloads",
  Ht + "/Documents",
  Ht + "/Desktop",
  Ht + "/Pictures",
  Ht + "/Music",
  Ht + "/Videos",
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
function s1() {
  return Df += 1, Df;
}
function a1() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function Lf(e, t) {
  return {
    id: s1(),
    kind: e,
    text: t
  };
}
function o1(e) {
  return "[" + String(e?.time || "") + "] " + String(e?.level || "INFO").toUpperCase() + " " + String(e?.message || "") + (e?.detail ? "  " + String(e.detail) : "");
}
var l1 = class {
  api;
  home = Ht;
  workspace = Ka;
  baseDirs = Zr;
  commandNames = Cf;
  startedAt = Date.now();
  vfs;
  environment;
  cwdPath = Ht;
  previousCwd = Ht;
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
      HOME: Ht,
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
    t === "~" ? t = Ht : t.startsWith("~/") && (t = Ht + t.slice(1)), t = t.split("$HOME").join(Ht).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
      return (r.startsWith('"') && r.endsWith('"') || r.startsWith("'") && r.endsWith("'")) && (r = r.slice(1, -1)), r.split("$HOME").join(Ht).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
          id: a1(),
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
          const w = m === h.length - 1, g = p.endsWith("/");
          o.push(f + (w ? "└── " : "├── ") + p), g && c(this.resolvePath(u === "/" ? "/" + p.slice(0, -1) : u + "/" + p.slice(0, -1)), f + (w ? "    " : "│   "), d + 1);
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
        "Workspace: " + Ka,
        "Applications: " + this.api.apps.length + " available",
        "Session: " + m,
        "Mode: JavaScript userspace"
      ], g = i1.split(`
`);
      for (; g.length && !g[0].trim(); ) g.shift();
      for (let A = 0; A < g.length; A++) g[A] = g[A].replace(/\s+$/, "");
      const k = Math.max(...g.map((A) => A.length)) + 4;
      return Array.from({ length: Math.max(g.length, w.length) }, (A, b) => (g[b] || "").padEnd(k) + (w[b] || "")).join(`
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
    const e = /* @__PURE__ */ new Set([Ht, "/tmp"]);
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
function c1(e) {
  return new l1(e);
}
var tp = /* @__PURE__ */ new Set([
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
]), u1 = /* @__PURE__ */ new Set([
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
]), f1 = /* @__PURE__ */ new Set([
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
]), rp = /* @__PURE__ */ new Set([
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
]), d1 = /* @__PURE__ */ new Set([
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
]), h1 = /* @__PURE__ */ new Set([
  "mp4",
  "webm",
  "mkv",
  "mov",
  "avi",
  "m4v",
  "ogv",
  "mpg",
  "mpeg"
]), p1 = /* @__PURE__ */ new Set([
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
]), m1 = /* @__PURE__ */ new Set([
  "xls",
  "xlsx",
  "ods",
  "numbers"
]), v1 = /* @__PURE__ */ new Set([
  "ppt",
  "pptx",
  "odp",
  "key"
]), g1 = /* @__PURE__ */ new Set([
  "ttf",
  "otf",
  "woff",
  "woff2",
  "eot"
]), w1 = /* @__PURE__ */ new Set([
  "exe",
  "msi",
  "appimage",
  "deb",
  "rpm",
  "apk",
  "desktop"
]), b1 = /* @__PURE__ */ new Set([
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
]), _1 = {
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
function nu(e) {
  return String(e || "").replace(/\\/g, "/").split("/").filter(Boolean).pop() || "";
}
function ga(e) {
  const t = nu(e).toLowerCase();
  if (!t || t.startsWith(".") && t.indexOf(".", 1) === -1) return "";
  const r = t.lastIndexOf(".");
  return r > 0 ? t.slice(r + 1) : "";
}
function yi(e) {
  const t = nu(e).toLowerCase();
  return t ? t.startsWith(".") && [
    "env",
    "gitignore",
    "gitattributes",
    "dockerignore",
    "editorconfig",
    "profile",
    "bashrc",
    "zshrc"
  ].includes(t.slice(1)) || b1.has(t) || t.startsWith("readme.") || t.startsWith("license.") || t.startsWith("changelog.") ? !0 : tp.has(ga(t)) : !1;
}
function y1(e) {
  return rp.has(ga(e));
}
function iu(e, t = "file") {
  if (t === "dir") return "folder";
  const r = ga(e);
  if (w1.has(r)) return "app";
  if (rp.has(r)) return "image";
  if (d1.has(r)) return "audio";
  if (h1.has(r)) return "video";
  if (p1.has(r)) return r === "hmng" ? "app" : "archive";
  if (r === "pdf") return "pdf";
  if (m1.has(r)) return "sheet";
  if (v1.has(r)) return "presentation";
  if (f1.has(r)) return "config";
  if (u1.has(r)) return "code";
  if (g1.has(r)) return "font";
  if (tp.has(r)) return "text";
  const n = nu(e).toLowerCase();
  return n === "makefile" || n === "dockerfile" || n.endsWith(".txt") ? "text" : "file";
}
function ci(e, t = "file") {
  const r = iu(e, t);
  return "./assets/apps/Files/img/" + (_1[r] || "unknown.png");
}
function k1(e, t = "file") {
  if (t === "dir") return "Folder";
  const r = ga(e);
  switch (iu(e, t)) {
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
  }[ga(e)] || (yi(e) ? "text/plain" : "application/octet-stream");
}
function ic(e) {
  const t = Number(e) || 0;
  return t ? t < 1024 ? t + " B" : t < 1048576 ? (t / 1024).toFixed(1) + " KB" : t < 1073741824 ? (t / 1073741824 * 1024).toFixed(1) + " MB" : (t / 1073741824).toFixed(2) + " GB" : "";
}
var ct = "/home/hummingbird", _o = ct + "/Workspace", np = "hummingos.terminal.fs.v1", ip = "hummingos.files.trash.v1", sp = "hummingos.files.recent.v1", S1 = /* @__PURE__ */ new Set([
  ".keep",
  ".DS_Store",
  "Thumbs.db"
]), ap = new Set(Zr.map((e) => Xe(e))), _l = /* @__PURE__ */ new WeakMap();
function Xe(e) {
  const t = [];
  for (const r of String(e ?? "").replace(/\\/g, "/").split("/"))
    !r || r === "." || (r === ".." ? t.pop() : t.push(r));
  return "/" + t.join("/");
}
function yo(e, t) {
  return Xe(e + "/" + t);
}
function Zn(e) {
  const t = Xe(e);
  if (t === "/") return "/";
  const r = t.lastIndexOf("/");
  return r <= 0 ? "/" : t.slice(0, r);
}
function dr(e) {
  const t = Xe(e);
  return t === "/" ? "/" : t.slice(t.lastIndexOf("/") + 1);
}
function $r(e) {
  return e.storage;
}
function qn(e) {
  return !!(e && typeof e.vfsList == "function" && (typeof e.vfsWriteBlob == "function" || typeof e.vfsWriteText == "function"));
}
function Rr(e) {
  const t = e.readLocal(np, {
    directories: [],
    files: {},
    history: []
  }), r = [];
  if (Array.isArray(t?.directories)) for (const i of t.directories) {
    const s = Xe(i);
    r.includes(s) || r.push(s);
  }
  const n = {};
  if (t?.files && typeof t.files == "object")
    for (const [i, s] of Object.entries(t.files)) typeof s == "string" && (n[Xe(i)] = s);
  return {
    directories: r,
    files: n,
    history: Array.isArray(t?.history) ? t.history.map(String) : []
  };
}
function wa(e, t) {
  e.writeLocal(np, {
    directories: t.directories,
    files: t.files,
    history: t.history
  });
}
function x1(e) {
  return Array.from(/* @__PURE__ */ new Set([...Zr.map(Xe), ...e.directories.map(Xe)]));
}
function Xs(e) {
  if (e === "/home/Workspace" || e.startsWith("/home/Workspace/") || e === "/system" || e.startsWith("/system/")) return !0;
  const t = dr(e);
  return S1.has(t);
}
function su(e) {
  return Zn(e) === _o;
}
function au(e, t, r) {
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
function A1(e) {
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
async function E1(e) {
  const t = $r(e);
  if (!qn(t)) return;
  const r = Rr(e), n = Object.keys(r.files);
  if (!n.length && !r.directories.length) return;
  const i = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  if (typeof t.vfsMakeDir == "function") for (const c of r.directories) {
    if (ap.has(c) || c === "/" || c === "/home/hummingbird/Workspace") {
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
    if (su(c)) {
      const h = dr(c);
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
    const f = yi(c), d = u.startsWith("data:") ? A1(u) : null;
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
  const t = _l.get(e);
  if (t) return t;
  const r = Promise.resolve().then(() => E1(e)).catch((n) => {
    console.warn("[HummingOS] File storage migration failed", n), _l.delete(e);
  });
  return _l.set(e, r), r;
}
async function I1(e, t) {
  const r = $r(e);
  if (!r?.vfsList) return [];
  try {
    const n = t === "/" ? "" : t.slice(1);
    return (await r.vfsList(n) || []).map((i) => {
      const s = Xe(i.path || (t === "/" ? i.name : t + "/" + i.name));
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
async function op(e, t) {
  await Yn(e);
  const r = Xe(t), n = /* @__PURE__ */ new Map(), i = $r(e), s = qn(i), a = Rr(e), o = (f, d, h) => {
    const p = Xe(f);
    p === r || Zn(p) !== r || Xs(p) || n.has(p) || n.set(p, {
      key: d + ":dir:" + p,
      name: dr(p),
      kind: "dir",
      path: p,
      source: d,
      backend: h
    });
  }, c = (f) => {
    const d = Xe(f.path);
    Zn(d) !== r || Xs(d) || n.set(d, {
      ...f,
      path: d
    });
  }, u = s ? i.opfsAvailable ? "opfs" : "indexeddb" : "shared";
  for (const f of Zr.map(Xe)) o(f, "vfs", u);
  if (s) for (const f of await I1(e, r))
    Xs(f.path) || (f.kind === "dir" ? o(f.path, "vfs", f.backend || u) : c({
      key: "vfs:file:" + f.path,
      name: dr(f.path),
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
      name: dr(f),
      kind: "file",
      path: f,
      source: "terminal",
      backend: "terminal",
      size: new Blob([d]).size,
      updated: 0,
      mime: ot(f)
    });
  }
  if (r === "/home/hummingbird/Workspace") for (const f of e.files) c(au(yo(r, f.name), f, i));
  else if (s) {
    for (const [f, d] of Object.entries(a.files))
      n.has(f) || c({
        key: "terminal:file:" + f,
        name: dr(f),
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
    const s = Rr(e);
    if (Object.prototype.hasOwnProperty.call(s.files, t.path)) return s.files[t.path];
    throw i;
  }
  const n = Rr(e);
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
    const s = Rr(e);
    if (Object.prototype.hasOwnProperty.call(s.files, t.path)) return new Blob([s.files[t.path]], { type: t.mime || ot(t.name) });
    throw i;
  }
  const n = Rr(e);
  if (Object.prototype.hasOwnProperty.call(n.files, t.path)) return new Blob([n.files[t.path]], { type: t.mime || ot(t.name) });
  throw new Error("File not found: " + t.path);
}
function Bo(e, t, r = !1) {
  const n = Rr(e);
  let i = !1;
  if (Object.prototype.hasOwnProperty.call(n.files, t) && (delete n.files[t], i = !0), r) {
    for (const a of Object.keys(n.files)) a.startsWith(t + "/") && (delete n.files[a], i = !0);
    const s = n.directories.filter((a) => a !== t && !a.startsWith(t + "/"));
    s.length !== n.directories.length && (n.directories = s, i = !0);
  }
  i && wa(e, n);
}
async function ki(e, t, r) {
  await Yn(e);
  const n = Xe(t.path), i = $r(e);
  if (t.source === "workspace" || t.workspaceId || su(n)) {
    const a = t.workspaceId ? e.files.find((o) => o.id === t.workspaceId) : e.files.find((o) => o.name === dr(n));
    return a ? await e.saveWorkspaceFile({
      id: a.id,
      name: a.name || dr(n),
      content: r,
      mime: t.mime || a.mime || ot(n)
    }) : await e.createWorkspaceFile(dr(n), r), e.systemFilesChanged(), { backend: i?.opfsAvailable ? "opfs" : "indexeddb" };
  }
  if (qn(i)) {
    const a = t.mime || ot(n) || "text/plain";
    let o;
    return typeof i.vfsWriteBlob == "function" ? o = await i.vfsWriteBlob(n, new Blob([r], { type: a })) : typeof i.vfsWriteText == "function" && (o = await i.vfsWriteText(n, r)), Bo(e, n), e.systemFilesChanged(), { backend: String(o?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  const s = Rr(e);
  return s.files[n] = r, wa(e, s), e.systemFilesChanged(), { backend: "terminal" };
}
async function lp(e, t, r) {
  await Yn(e);
  const n = Xe(t), i = $r(e);
  if (qn(i) && typeof i.vfsWriteBlob == "function") {
    const s = await i.vfsWriteBlob(n, r);
    return Bo(e, n), e.systemFilesChanged(), { backend: String(s?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  if (qn(i) && typeof i.vfsWriteText == "function" && (r.type.startsWith("text/") || yi(n))) return ki(e, {
    path: n,
    mime: r.type || ot(n)
  }, await r.text());
  if (typeof i?.vfsWriteText == "function" && (r.type.startsWith("text/") || yi(n))) return ki(e, {
    path: n,
    mime: r.type || ot(n)
  }, await r.text());
  throw new Error("File storage is not available.");
}
async function cp(e, t, r = "") {
  await Yn(e);
  const n = Xe(t);
  if (Zn(n) === "/home/hummingbird/Workspace") {
    const s = await e.createWorkspaceFile(dr(n), r);
    return e.systemFilesChanged(), au(n, s, $r(e));
  }
  const i = await ki(e, { path: n }, r);
  return {
    key: (i.backend === "terminal" ? "terminal" : "vfs") + ":file:" + n,
    name: dr(n),
    kind: "file",
    path: n,
    source: i.backend === "terminal" ? "terminal" : "vfs",
    backend: i.backend,
    size: new Blob([r]).size,
    updated: Date.now(),
    mime: ot(n)
  };
}
async function T1(e, t) {
  await Yn(e);
  const r = Xe(t);
  if (r === "/" || r === "/home/hummingbird") throw new Error("A folder name is required.");
  const n = $r(e);
  if (qn(n) && typeof n.vfsMakeDir == "function") {
    await n.vfsMakeDir(r), Bo(e, r, !0), e.systemFilesChanged();
    return;
  }
  const i = Rr(e), s = x1(i), a = [];
  let o = r;
  for (; o !== "/" && !s.includes(o); )
    a.unshift(o), o = Zn(o);
  for (const c of a) i.directories.includes(c) || i.directories.push(c);
  wa(e, i), e.systemFilesChanged();
}
async function up(e, t) {
  await Yn(e);
  const r = Xe(t.path);
  if (t.source === "workspace" && t.workspaceId) {
    await e.deleteWorkspaceFile(t.workspaceId), e.systemFilesChanged();
    return;
  }
  if (t.kind === "dir" && ap.has(r)) throw new Error("System folders cannot be deleted.");
  const n = $r(e);
  if (qn(n) && typeof n.vfsDelete == "function") {
    await n.vfsDelete(r), Bo(e, r, t.kind === "dir"), e.systemFilesChanged();
    return;
  }
  const i = Rr(e);
  if (t.kind === "dir") {
    if (Zr.map(Xe).includes(r)) throw new Error("System folders cannot be deleted.");
    i.directories = i.directories.filter((s) => s !== r && !s.startsWith(r + "/"));
    for (const s of Object.keys(i.files)) s.startsWith(r + "/") && delete i.files[s];
  } else delete i.files[r];
  wa(e, i), e.systemFilesChanged();
}
function fa(e) {
  const t = e.readLocal(ip, []);
  return Array.isArray(t) ? t.filter((r) => !!(r && typeof r == "object" && typeof r.originalPath == "string" && typeof r.content == "string")) : [];
}
function ou(e, t) {
  e.writeLocal(ip, t);
}
function O1(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
function P1(e, t) {
  const r = atob(e), n = new Uint8Array(r.length);
  for (let i = 0; i < r.length; i += 1) n[i] = r.charCodeAt(i);
  return new Blob([n], { type: t || "application/octet-stream" });
}
async function M1(e, t) {
  if (t.kind !== "file") return !1;
  const r = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8), n = yi(t.name) || t.source === "workspace" || !!t.mime?.startsWith("text/");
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
      content: O1(new Uint8Array(await s.arrayBuffer())),
      deletedAt: Date.now()
    };
  }
  return ou(e, [i, ...fa(e)]), await up(e, t), !0;
}
async function N1(e, t) {
  if (t.encoding === "base64") await lp(e, t.originalPath, P1(t.content, t.mime || ot(t.name)));
  else if (su(Xe(t.originalPath))) {
    const r = e.files.find((n) => n.name === t.name);
    r ? await e.saveWorkspaceFile({
      id: r.id,
      name: r.name,
      content: t.content,
      mime: t.mime || ot(t.name)
    }) : await e.createWorkspaceFile(t.name, t.content), e.systemFilesChanged();
  } else await ki(e, { path: t.originalPath }, t.content);
  ou(e, fa(e).filter((r) => r.id !== t.id));
}
async function z1(e, t) {
  ou(e, fa(e).filter((r) => r.id !== t.id));
}
function sc(e) {
  const t = e.readLocal(sp, []);
  return Array.isArray(t) ? t.filter((r) => typeof r == "string").map(Xe) : [];
}
function C1(e, t) {
  const r = Xe(t), n = [r, ...sc(e).filter((i) => i !== r)].slice(0, 16);
  e.writeLocal(sp, n);
}
async function D1(e, t = 100) {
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
        const f = Xe(u.path || (a === "/" ? u.name : a + "/" + u.name));
        Xs(f) || (u.kind === "dir" ? await s(f, o + 1) : r.has(f) || r.set(f, {
          key: "vfs:file:" + f,
          name: dr(f),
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
    const a = yo(_o, s.name);
    r.set(a, au(a, s, n));
  }
  const i = Rr(e);
  for (const [s, a] of Object.entries(i.files))
    r.has(s) || Xs(s) || r.set(s, {
      key: "terminal:file:" + s,
      name: dr(s),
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
function L1(e) {
  return e.kind === "file" && (e.source === "workspace" || yi(e.name) || !!e.mime?.startsWith("text/"));
}
function jr(e) {
  return e.kind === "file" && y1(e.name);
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
], R1 = {
  "blue-hour": "blue-abstract",
  "mountain-dusk": "cloudy-lake-mountains",
  pine: "foggy-forest",
  plum: "sunset",
  slate: "ocean-horizon"
}, fp = [
  75,
  80,
  90,
  100,
  110,
  125,
  150
], dp = [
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
], F1 = [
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
], H1 = [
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
], $1 = {
  calculator: "Calculator",
  about: "About",
  console: "Console"
}, j1 = "hummingos.terminal.fs.v1", B1 = "/home/hummingbird/Desktop";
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
    monochromeIcons: !1,
    appCornerRadius: 3,
    desktopAppIds: ru.slice(),
    pinnedAppIds: Yh.slice(),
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
function Rf(e, t) {
  if (!Array.isArray(e)) return t.slice();
  const r = [];
  for (const n of e) typeof n == "string" && n && !r.includes(n) && r.push(n);
  return r;
}
function W1(e) {
  const t = ac();
  if (!e || typeof e != "object") return t;
  const r = [
    "light",
    "night",
    "graphite",
    "forest"
  ], n = Number(e.taskbarTransparency), i = Number(e.appCornerRadius), s = Number.isFinite(i) ? e.appCornerRevision !== 2 && Math.round(i) === 6 ? 3 : Math.max(0, Math.min(16, Math.round(i))) : 3;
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
    zoomLevel: fp.includes(Number(e.zoomLevel)) ? Number(e.zoomLevel) : 100,
    hummingbirdIcons: e.hummingbirdIcons === !0,
    monochromeIcons: e.monochromeIcons === !0,
    appCornerRadius: s,
    desktopAppIds: Rf(e.desktopAppIds, ru),
    pinnedAppIds: Rf(e.pinnedAppIds, Yh),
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
  return Qs.find((t) => t.id === e) || Qs.find((t) => t.id === R1[e]) || Qs[0];
}
function hp(e) {
  const t = Wo(e);
  return t.file ? `./assets/wallpapers/${t.file}` : "";
}
function U1(e) {
  const t = Wo(e);
  return t.file ? `url("${hp(t.id)}")` : "linear-gradient(160deg,#07101c,#020711 72%)";
}
function In(e) {
  return e && typeof e == "object" && "message" in e ? String(e.message || "Unknown error") : String(e);
}
function Ff(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
var Z1 = class {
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
    _(this.#t, e, !0);
  }
  #r = /* @__PURE__ */ U($e(ac()));
  get prefs() {
    return l(this.#r);
  }
  set prefs(e) {
    _(this.#r, e, !0);
  }
  #e = /* @__PURE__ */ U($e(tu.slice()));
  get apps() {
    return l(this.#e);
  }
  set apps(e) {
    _(this.#e, e, !0);
  }
  #a = /* @__PURE__ */ U($e([]));
  get accounts() {
    return l(this.#a);
  }
  set accounts(e) {
    _(this.#a, e, !0);
  }
  #i = /* @__PURE__ */ U(null);
  get activeAccountId() {
    return l(this.#i);
  }
  set activeAccountId(e) {
    _(this.#i, e, !0);
  }
  #s = /* @__PURE__ */ U(!1);
  get signedIn() {
    return l(this.#s);
  }
  set signedIn(e) {
    _(this.#s, e, !0);
  }
  #n = /* @__PURE__ */ U(!1);
  get startupLock() {
    return l(this.#n);
  }
  set startupLock(e) {
    _(this.#n, e, !0);
  }
  #o = /* @__PURE__ */ U(!1);
  get signInRequired() {
    return l(this.#o);
  }
  set signInRequired(e) {
    _(this.#o, e, !0);
  }
  #l = /* @__PURE__ */ U(!1);
  get signInPromptOpen() {
    return l(this.#l);
  }
  set signInPromptOpen(e) {
    _(this.#l, e, !0);
  }
  #h = /* @__PURE__ */ U($e([]));
  get windows() {
    return l(this.#h);
  }
  set windows(e) {
    _(this.#h, e, !0);
  }
  #f = /* @__PURE__ */ U(null);
  get focusedId() {
    return l(this.#f);
  }
  set focusedId(e) {
    _(this.#f, e, !0);
  }
  #w = /* @__PURE__ */ U($e([]));
  get files() {
    return l(this.#w);
  }
  set files(e) {
    _(this.#w, e, !0);
  }
  #d = /* @__PURE__ */ U($e({}));
  get iconPositions() {
    return l(this.#d);
  }
  set iconPositions(e) {
    _(this.#d, e, !0);
  }
  #m = /* @__PURE__ */ U($e([]));
  get desktopVfsItems() {
    return l(this.#m);
  }
  set desktopVfsItems(e) {
    _(this.#m, e, !0);
  }
  #c = /* @__PURE__ */ U(null);
  get desktopFileView() {
    return l(this.#c);
  }
  set desktopFileView(e) {
    _(this.#c, e, !0);
  }
  #b = /* @__PURE__ */ U(null);
  get editorRequest() {
    return l(this.#b);
  }
  set editorRequest(e) {
    _(this.#b, e, !0);
  }
  #v = /* @__PURE__ */ U(null);
  get filesOpenRequest() {
    return l(this.#v);
  }
  set filesOpenRequest(e) {
    _(this.#v, e, !0);
  }
  #p = /* @__PURE__ */ U(0);
  get systemFilesVersion() {
    return l(this.#p);
  }
  set systemFilesVersion(e) {
    _(this.#p, e, !0);
  }
  #_ = /* @__PURE__ */ U(!1);
  get launcherOpen() {
    return l(this.#_);
  }
  set launcherOpen(e) {
    _(this.#_, e, !0);
  }
  #S = /* @__PURE__ */ U("Favorites");
  get launcherCategory() {
    return l(this.#S);
  }
  set launcherCategory(e) {
    _(this.#S, e, !0);
  }
  #x = /* @__PURE__ */ U("");
  get launcherQuery() {
    return l(this.#x);
  }
  set launcherQuery(e) {
    _(this.#x, e, !0);
  }
  #y = /* @__PURE__ */ U(!1);
  get quickOpen() {
    return l(this.#y);
  }
  set quickOpen(e) {
    _(this.#y, e, !0);
  }
  #u = /* @__PURE__ */ U(!1);
  get dateOpen() {
    return l(this.#u);
  }
  set dateOpen(e) {
    _(this.#u, e, !0);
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
    _(this.#I, e, !0);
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
    _(this.#A, e, !0);
  }
  #k = /* @__PURE__ */ U(null);
  get installPrompt() {
    return l(this.#k);
  }
  set installPrompt(e) {
    _(this.#k, e, !0);
  }
  #E = /* @__PURE__ */ U(null);
  get confirmPrompt() {
    return l(this.#E);
  }
  set confirmPrompt(e) {
    _(this.#E, e, !0);
  }
  #T = /* @__PURE__ */ U($e([]));
  get notifications() {
    return l(this.#T);
  }
  set notifications(e) {
    _(this.#T, e, !0);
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
    _(this.#g, e, !0);
  }
  #O = /* @__PURE__ */ U($e({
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
    }), this.bootLog = Array.isArray(e.bootLog) ? e.bootLog : [], this.mode = String(e.mode || "javascript"), this.version = String(e.version || "2.0.0"), this.registry = new r1(this.storage), this.installer = new t1(this.registry, this.storage), this.accountService = new Tg(this.storage);
    const t = W1(e.initialState?.prefs);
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
    const e = ++this.desktopRefreshSerial, t = await op(this, B1);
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
          if (ru.includes(c.app.id) || n.has(c.app.id)) continue;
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
        const i = await ko(this, r);
        await this.promptInstallHmng(new Uint8Array(await i.arrayBuffer()), e.name);
      } catch (i) {
        this.showToast("Could not install " + e.name + ": " + In(i), "error");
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
      monochromeIcons: this.prefs.monochromeIcons,
      appCornerRadius: this.prefs.appCornerRadius,
      appCornerRevision: 2,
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
    const t = fp.includes(Number(e)) ? Number(e) : 100;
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
    const t = $1[e.component];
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
      this.lock.error = In(a);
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
    const r = await Mg(t);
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
      return this.showToast("Could not import HTML app: " + In(r), "error"), null;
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
      const n = In(r);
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
        const r = In(t);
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
      this.showToast(In(r), "error");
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
        this.showToast(In(r), "error");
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
        message: In(t)
      };
    }
  }
  createHostBridge(e, t, r) {
    return n1({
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
          if (a) return "data:text/javascript;charset=utf-8;base64," + Ff(new TextEncoder().encode(a));
        } catch {
        }
        const i = await fetch(`./assets/platform/react.js?v=${encodeURIComponent(this.version)}`, { cache: "force-cache" });
        if (!i.ok) throw new Error("HTTP " + i.status);
        const s = await i.text();
        return "data:text/javascript;charset=utf-8;base64," + Ff(new TextEncoder().encode(s));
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
      return localStorage.setItem(e, JSON.stringify(t)), e === j1 && this.refreshDesktopItems(), !0;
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
}, lu = /* @__PURE__ */ new Map();
function q1(e, t) {
  lu.set(e, t);
}
function G1(e) {
  lu.delete(e);
}
function yl(e) {
  return e ? lu.get(e) : void 0;
}
var V1 = /* @__PURE__ */ W('<header class="os-topbar"><div class="os-top-left"><div class="os-brand"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/><span>HummingOS</span></div> <button class="os-top-button">Activities</button> <span class="os-top-separator"></span> <span class="os-workspace-label">Desktop</span></div> <div class="os-top-right"><button class="os-top-button os-status"><span>◖◗</span> <span> </span></button> <button class="os-clock" aria-label="Quick settings and clock"><strong> </strong> <small> </small></button></div></header>');
function K1(e, t) {
  ht(t, !0);
  var r = V1(), n = I(r), i = v(I(n), 2);
  vn(4), x(n);
  var s = v(n, 2), a = I(s), o = v(I(a), 2), c = R(o, !0);
  x(a);
  var u = v(a, 2), f = I(u), d = R(f, !0), h = v(f, 2), p = R(h, !0);
  x(u), x(s), x(r), V(() => {
    F(c, t.controller.networkInfo.protocol), F(d, t.controller.clock.time), F(p, t.controller.clock.date);
  }), C("click", i, () => t.controller.toggleLauncher()), C("click", a, () => t.controller.requestSignIn()), C("click", u, () => t.controller.toggleQuick()), D(e, r), pt();
}
Rt(["click"]);
var J1 = /* @__PURE__ */ W('<img class="os-app-icon-img" alt="" draggable="false"/>'), Y1 = /* @__PURE__ */ W('<span class="os-app-icon-mark" aria-hidden="true"> </span>');
function Si(e, t) {
  ht(t, !0);
  let r = bn(t, "hummingbird", 3, !1), n = /* @__PURE__ */ U(!1), i = /* @__PURE__ */ U(!1);
  const s = /* @__PURE__ */ be(() => (r() && !l(n) ? bo(t.app, !0) : "") || bo(t.app, !1) || Qh(t.app));
  Bt(() => {
    t.app?.id, _(i, !1), r() || _(n, !1);
  });
  function a() {
    if (r() && !l(n)) {
      _(n, !0);
      return;
    }
    _(i, !0);
  }
  var o = zr(), c = Pt(o), u = (d) => {
    var h = J1();
    V(() => X(h, "src", l(s))), qt("error", h, a), qs(h), D(d, h);
  }, f = (d) => {
    var h = Y1(), p = R(h, !0);
    V((m) => F(p, m), [() => t.app.mark || t.app.name.charAt(0)]), D(d, h);
  };
  fe(c, (d) => {
    l(s) && !l(i) ? d(u) : t.app && d(f, 1);
  }), D(e, o), pt();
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
function vi(e, t, r = 72, n = 78) {
  const i = Uo(), s = 4, a = Math.max(s, i.width - r - s), o = Math.max(s, i.height - n - s);
  return {
    x: Math.round(Math.max(s, Math.min(a, e))),
    y: Math.round(Math.max(s, Math.min(o, t)))
  };
}
function pp(e, t) {
  const r = Uo(), n = 72, i = 78, s = Math.max(1, Math.floor((r.width - 32 + 10) / 82)), a = Math.max(1, Math.floor((r.height - 32 + 10) / 88)), o = {};
  return e.forEach((c, u) => {
    let f = 16, d = 16;
    t === "right" ? (f = r.width - 16 - n - Math.floor(u / a) * 82, d = 16 + u % a * 88) : t === "left" ? (f = 16 + Math.floor(u / a) * 82, d = 16 + u % a * 88) : (f = 16 + u % s * 82, d = 16 + Math.floor(u / s) * 88), o[c] = vi(f, d, n, i);
  }), o;
}
function X1(e, t) {
  const r = {}, n = [], i = [];
  for (const d of e) {
    const h = t?.[d];
    if (h && Number.isFinite(Number(h.x)) && Number.isFinite(Number(h.y))) {
      const p = vi(Number(h.x), Number(h.y));
      r[d] = p, n.push(p);
    } else i.push(d);
  }
  if (!Object.keys(r).length) return pp(e, "left");
  if (!i.length) return r;
  const s = Uo(), a = 82, o = 88, c = Math.max(1, Math.floor((s.width - 32 + 10) / a)), u = Math.max(1, Math.floor((s.height - 32 + 10) / o)), f = (d, h) => n.some((p) => Math.abs(p.x - d) < 72 * 0.7 && Math.abs(p.y - h) < 78 * 0.7);
  for (const d of i) {
    let h = null;
    for (let w = 0; w < 3 && !h; w++) for (let g = 0; g < c * u; g++) {
      let k = 0, A = 0;
      w === 0 ? (k = Math.floor(g / u), A = g % u) : w === 1 ? (A = Math.floor(g / c), k = g % c) : (k = (Math.floor(g / u) + 1) % c, A = g % u);
      const b = 16 + k * a, S = 16 + A * o;
      if (!(b + 72 > s.width || S + 78 > s.height) && !f(b, S)) {
        h = {
          x: b,
          y: S
        };
        break;
      }
    }
    const p = h || vi(16 + c * a, 16), m = vi(p.x, p.y);
    r[d] = m, n.push(m);
  }
  return r;
}
var Q1 = /* @__PURE__ */ W('<button><span class="os-app-icon"><!></span> <small> </small></button>'), eS = /* @__PURE__ */ W('<img class="os-desktop-file-image" alt="" draggable="false"/>'), tS = /* @__PURE__ */ W('<button><span class="os-app-icon os-desktop-vfs-icon"><!></span> <small> </small></button>'), rS = /* @__PURE__ */ W('<div class="os-desktop-icons"><!> <!></div>');
function nS(e, t) {
  ht(t, !0);
  const r = /* @__PURE__ */ be(() => t.controller.desktopIconIds);
  let n = /* @__PURE__ */ U(null), i = /* @__PURE__ */ U($e({})), s = /* @__PURE__ */ U(null), a = null, o = null, c;
  function u(b, S) {
    return l(r).every((y) => b[y] && S[y] && b[y].x === S[y].x && b[y].y === S[y].y);
  }
  Bt(() => {
    const b = X1(l(r), t.controller.iconPositions);
    u(b, Vn(() => l(i))) || _(i, b, !0);
  }), Bt(() => {
    t.controller.prefs.zoomLevel, requestAnimationFrame(() => {
      l(s) || w();
    });
  });
  function f(b) {
    _(i, b, !0), t.controller.saveIconPositions(b);
  }
  function d(b, S) {
    if (b.button !== 0) return;
    b.stopPropagation();
    const y = l(i)[S] || {
      x: 16,
      y: 16
    };
    _(s, {
      id: S,
      pointerId: b.pointerId,
      startX: b.clientX,
      startY: b.clientY,
      originX: y.x,
      originY: y.y,
      moved: !1
    }, !0), _(n, S, !0);
    try {
      b.currentTarget.setPointerCapture(b.pointerId);
    } catch {
    }
  }
  function h(b) {
    if (!l(s) || b.pointerId !== l(s).pointerId) return;
    const S = t.controller.uiScale || 1, y = (b.clientX - l(s).startX) / S, O = (b.clientY - l(s).startY) / S;
    if (!l(s).moved && Math.hypot(y, O) < 5) return;
    l(s).moved || _(s, {
      ...l(s),
      moved: !0
    }, !0), b.preventDefault();
    const E = vi(l(s).originX + y, l(s).originY + O, 72, 78);
    _(i, {
      ...l(i),
      [l(s).id]: E
    }, !0);
  }
  function p(b) {
    if (!l(s) || b.pointerId !== l(s).pointerId) return;
    const S = l(s);
    _(s, null), _(n, null);
    try {
      b.currentTarget.releasePointerCapture(b.pointerId);
    } catch {
    }
    S.moved && (f({ ...l(i) }), a = S.id, o && clearTimeout(o), o = setTimeout(() => {
      a = null;
    }, 450));
  }
  function m(b, S, y = !1) {
    if (a === S) {
      b.preventDefault(), b.stopPropagation(), a = null, o && (clearTimeout(o), o = null);
      return;
    }
    if (y) {
      const O = t.controller.desktopVfsItems.find((E) => E.id === S);
      O && t.controller.openDesktopItem(O);
      return;
    }
    t.controller.openApp(S);
  }
  function w() {
    const b = {};
    for (const S of l(r)) {
      const y = l(i)[S] || {
        x: 16,
        y: 16
      };
      b[S] = vi(y.x, y.y, 72, 78);
    }
    u(b, l(i)) || f(b);
  }
  er(() => {
    window.addEventListener("resize", w);
  }), Ai(() => {
    window.removeEventListener("resize", w), o && clearTimeout(o);
  });
  var g = rS(), k = I(g);
  qe(k, 17, () => t.controller.desktopApps, (b) => b.id, (b, S) => {
    const y = /* @__PURE__ */ be(() => l(i)[l(S).id] || {
      x: 16,
      y: 16
    });
    var O = Q1();
    let E;
    var L = I(O), z = I(L);
    Si(z, {
      get app() {
        return l(S);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), x(L);
    var $ = v(L, 2), q = R($, !0);
    x(O), V(() => {
      E = Ue(O, 1, "os-desktop-icon", null, E, { dragging: l(n) === l(S).id }), X(O, "data-desktop-app", l(S).id), jn(O, `left:${l(y).x}px;top:${l(y).y}px`), X(O, "aria-label", l(S).name), X(L, "data-app-icon", l(S).id), F(q, l(S).name);
    }), C("pointerdown", O, (le) => d(le, l(S).id)), C("pointermove", O, h), C("pointerup", O, p), qt("pointercancel", O, p), qt("dragstart", O, (le) => le.preventDefault()), C("click", O, (le) => m(le, l(S).id)), D(b, O);
  });
  var A = v(k, 2);
  qe(A, 17, () => t.controller.desktopVfsItems, (b) => b.id, (b, S) => {
    const y = /* @__PURE__ */ be(() => l(i)[l(S).id] || {
      x: 16,
      y: 16
    }), O = /* @__PURE__ */ be(() => l(S).kind === "app" ? t.controller.appFor(l(S).appId || "") : void 0);
    var E = tS();
    let L;
    var z = I(E), $ = I(z), q = (ee) => {
      Si(ee, {
        get app() {
          return l(O);
        },
        get hummingbird() {
          return t.controller.prefs.hummingbirdIcons;
        }
      });
    }, le = (ee) => {
      var te = eS();
      V((ge) => X(te, "src", ge), [() => ci(l(S).name)]), D(ee, te);
    };
    fe($, (ee) => {
      l(O) ? ee(q) : ee(le, -1);
    }), x(z);
    var ae = v(z, 2), B = R(ae, !0);
    x(E), V(() => {
      L = Ue(E, 1, "os-desktop-icon", null, L, { dragging: l(n) === l(S).id }), X(E, "data-desktop-file", l(S).path), X(E, "data-desktop-kind", l(S).kind), jn(E, `left:${l(y).x}px;top:${l(y).y}px`), X(E, "aria-label", l(S).name), X(z, "data-app-icon", l(S).kind === "app" ? l(S).appId : l(S).id), F(B, l(S).name);
    }), C("pointerdown", E, (ee) => d(ee, l(S).id)), C("pointermove", E, h), C("pointerup", E, p), qt("pointercancel", E, p), qt("dragstart", E, (ee) => ee.preventDefault()), C("click", E, (ee) => m(ee, l(S).id, !0)), D(b, E);
  }), x(g), it(g, (b) => c = b, () => c), D(e, g), pt();
}
Rt([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click"
]);
var iS = /* @__PURE__ */ W('<iframe class="hummingweb-app-frame" title="HummingWeb Browser" loading="eager" allow="fullscreen; autoplay; clipboard-read; clipboard-write"></iframe>');
function sS(e, t) {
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
    q1(t.win.id, s), window.addEventListener("message", o);
  }), Ai(() => {
    G1(t.win.id), window.removeEventListener("message", o);
    try {
      r && (r.src = "about:blank");
    } catch {
    }
  });
  var c = iS();
  X(c, "src", `./assets/apps/HummingWeb/index.html?v=${n}`), it(c, (u) => r = u, () => r), qt("load", c, a), qs(c), D(e, c), pt();
}
var aS = /* @__PURE__ */ W('<span class="files-crumb-sep">›</span>'), oS = /* @__PURE__ */ W('<!> <button type="button" class="files-crumb"> </button>', 1), lS = /* @__PURE__ */ W('<button type="button" class="files-nav" data-files-up="" title="Up one folder">↑</button> <div class="files-pathbar" aria-label="Current folder"></div>', 1), cS = /* @__PURE__ */ W('<strong class="files-view-title"> </strong>'), uS = /* @__PURE__ */ W('<input class="files-filter" type="search" placeholder="Find in folder" aria-label="Find in folder"/> <button type="button" data-files-new-file="">+ File</button> <button type="button" data-files-new-folder="">+ Folder</button> <button type="button" data-files-import="">Import</button> <input type="file" multiple="" hidden=""/>', 1), fS = /* @__PURE__ */ W('<div class="files-create-bar"><span> <b> </b></span> <input data-files-create-input="" type="text"/> <button type="button" class="editor-save" data-files-create-confirm="">Create</button> <button type="button">Cancel</button></div>'), $a = /* @__PURE__ */ W('<button type="button"><span class="files-nav-icon"><img alt="" draggable="false"/></span><span> </span></button>'), dS = /* @__PURE__ */ W('<div class="files-network" data-files-network=""><img class="files-network-icon" alt="" draggable="false"/> <h3> </h3> <dl><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Connection</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>Secure context</dt><dd> </dd></div></dl></div>'), hS = /* @__PURE__ */ W('<button type="button"><img class="files-recent-icon" alt="" draggable="false"/> <span><b> </b><small> </small></span></button>'), pS = /* @__PURE__ */ W('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>No recent locations yet</b></div>'), mS = /* @__PURE__ */ W('<div class="files-recent-locations"><!></div>'), vS = /* @__PURE__ */ W('<div class="files-empty"><span class="files-spinner"></span><b>Loading folders and files…</b></div>'), gS = /* @__PURE__ */ W('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>Could not list this folder.</b><small> </small></div>'), wS = /* @__PURE__ */ W('<button type="button"><span class="files-tile-icon"><img class="files-file-icon" alt="" draggable="false"/></span> <span class="files-tile-name"> </span></button>'), Hf = /* @__PURE__ */ W('<div class="files-grid"></div>'), bS = /* @__PURE__ */ W('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>Wastebin is empty</b></div>'), _S = /* @__PURE__ */ W('<img class="files-folder-icon" alt="" draggable="false"/>'), yS = /* @__PURE__ */ W('<img class="files-thumb" alt="" draggable="false"/>'), kS = /* @__PURE__ */ W('<img class="files-file-icon" alt="" draggable="false"/>'), SS = /* @__PURE__ */ W('<button type="button"><span class="files-tile-icon"><!></span> <span class="files-tile-name"> </span></button>'), xS = /* @__PURE__ */ W('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/> <b> </b></div>'), AS = /* @__PURE__ */ W('<img class="files-detail-folder" alt="" draggable="false"/>'), ES = /* @__PURE__ */ W('<img class="files-detail-image"/>'), IS = /* @__PURE__ */ W('<small class="files-detail-note">Image preview is not available.</small>'), TS = /* @__PURE__ */ W('<img class="files-detail-file" alt="" draggable="false"/> <!>', 1), OS = /* @__PURE__ */ W("<div><dt>Size</dt><dd> </dd></div>"), PS = /* @__PURE__ */ W("<div><dt>Modified</dt><dd> </dd></div>"), MS = /* @__PURE__ */ W('<button type="button" data-files-download="">Download</button>'), NS = /* @__PURE__ */ W('<div class="files-detail-preview"><!></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Type</dt><dd> </dd></div> <!> <div><dt>Storage</dt><dd> </dd></div> <!></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-files-open=""> </button> <!> <button type="button" class="danger" data-files-delete="">Delete</button></div>', 1), zS = /* @__PURE__ */ W('<div class="files-detail-preview"><img class="files-detail-file" alt="" draggable="false"/></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Deleted</dt><dd> </dd></div> <div><dt>Size</dt><dd> </dd></div></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-trash-restore="">Restore</button> <button type="button" class="danger" data-trash-delete="">Delete forever</button></div>', 1), CS = /* @__PURE__ */ W('<div class="files-details-placeholder"><b>Details</b></div>'), DS = /* @__PURE__ */ W('<div class="files-viewer-backdrop" role="presentation"><section class="files-viewer" role="dialog" aria-modal="true"><header><b> </b> <button type="button" data-files-viewer-close="">Close</button></header> <div class="files-viewer-body"><img/></div> <footer><small> </small> <button type="button" data-files-viewer-download="">Download</button></footer></section></div>'), LS = /* @__PURE__ */ W('<div class="files-app files-browser"><div class="files-toolbar"><div class="files-breadcrumb"><button type="button" class="files-nav" data-files-back="" title="Back">‹</button> <button type="button" class="files-nav" data-files-forward="" title="Forward">›</button> <!></div> <div class="files-toolbar-actions"><!> <button type="button" class="files-icon-button" data-files-refresh="" title="Refresh">⟳</button> <button type="button" class="files-icon-button" data-files-open-files-home="" title="Home">⌂</button></div></div> <!> <div class="files-content files-dolphin"><aside class="files-sidebar"><b>Places</b> <!> <button type="button" data-files-place="trash"><span class="files-nav-icon"><img alt="" draggable="false"/></span><span> </span></button> <b>Remote</b> <!> <b>Recent</b> <!> <b>Devices</b> <!> <div class="files-sidebar-foot"><small>Storage</small> <em> </em></div></aside> <section class="files-main"><div class="files-stage"><!></div> <div data-files-details=""><!></div></section></div> <div class="files-foot"><span><!></span> <span> </span></div> <!></div>');
function RS(e, t) {
  ht(t, !0);
  const r = "./assets/apps/Files/img/", n = {
    [ct]: "home.png",
    [ct + "/Desktop"]: "desktop.png",
    [ct + "/Documents"]: "documents.png",
    [ct + "/Downloads"]: "downloads.png",
    [ct + "/Music"]: "music.png",
    [ct + "/Pictures"]: "pictures.png",
    [ct + "/Videos"]: "videos.png"
  };
  function i(T) {
    return r + (n[Xe(T || "/home/hummingbird")] || "folder.png");
  }
  function s(T) {
    return r + T + ".png";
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
  let u = /* @__PURE__ */ U($e(ct)), f = /* @__PURE__ */ U(""), d = /* @__PURE__ */ U("home"), h = /* @__PURE__ */ U($e([])), p = /* @__PURE__ */ U($e([])), m = /* @__PURE__ */ U($e([])), w = /* @__PURE__ */ U(!1), g = /* @__PURE__ */ U(""), k = /* @__PURE__ */ U(""), A = /* @__PURE__ */ U(null), b = /* @__PURE__ */ U($e({})), S = /* @__PURE__ */ U($e({})), y = /* @__PURE__ */ U(null), O = /* @__PURE__ */ U(null), E = /* @__PURE__ */ U($e([ct])), L = /* @__PURE__ */ U(0), z = /* @__PURE__ */ U(""), $ = /* @__PURE__ */ U(""), q = /* @__PURE__ */ U(void 0), le = /* @__PURE__ */ U(void 0), ae = 0, B = 0, ee = [], te = 0, ge = 0, Ee = {
    key: "",
    time: 0
  }, Oe = !1;
  const Z = /* @__PURE__ */ be(() => l(h).find((T) => T.key === l(A)) || null), K = /* @__PURE__ */ be(() => l(p).find((T) => "trash:" + T.id === l(A)) || null), se = /* @__PURE__ */ be(() => l(k).trim() ? l(h).filter((T) => T.name.toLowerCase().includes(l(k).trim().toLowerCase())) : l(h)), ue = /* @__PURE__ */ be(() => l(L) > 0), Ie = /* @__PURE__ */ be(() => l(L) < l(E).length - 1), ce = /* @__PURE__ */ be(() => l(f) === ""), xe = /* @__PURE__ */ be(() => Ye(l(u), l(f))), Te = /* @__PURE__ */ be(() => t.controller.networkInfo), De = /* @__PURE__ */ be(() => [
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
    const T = Xe(l(u)).split("/").filter(Boolean), M = [{
      label: "/",
      path: "/"
    }];
    let j = "";
    for (const ne of T)
      j += "/" + ne, M.push({
        label: ne,
        path: j
      });
    return M;
  });
  function Ye(T, M) {
    if (M === "network") return "Network";
    if (M === "recent-files") return "Recent Files";
    if (M === "recent-locations") return "Recent Locations";
    if (M === "trash") return "Wastebin";
    const j = Xe(T);
    if (j === "/home/hummingbird") return "Home";
    const ne = a.find((pe) => pe.path === j);
    return ne ? ne.label : j === "/home/hummingbird/Workspace" ? "Workspace" : j === "/" ? "Root file system" : j;
  }
  function mt(T) {
    const M = Xe(T);
    return [...a, ...l(De)].find((j) => j.path === M)?.id || "";
  }
  function Pe() {
    for (const T of ee) try {
      URL.revokeObjectURL(T);
    } catch {
    }
    ee = [];
  }
  function Re() {
    B += 1, Pe(), _(b, {}, !0), _(S, {}, !0), _(y, null), _(O, null);
  }
  async function vt(T) {
    try {
      if (T.source === "terminal") {
        const pe = await Yi(t.controller, T);
        if (pe.startsWith("data:image/")) return pe;
        const ve = new Blob([pe], { type: ot(T.name) || "image/svg+xml" });
        if (ve.size > 8388608) return null;
        const me = URL.createObjectURL(ve);
        return ee.push(me), me;
      }
      const M = await ko(t.controller, T);
      if (M.size > 8388608) return null;
      const j = M.type ? M : new Blob([M], { type: ot(T.name) || "application/octet-stream" }), ne = URL.createObjectURL(j);
      return ee.push(ne), ne;
    } catch {
      return null;
    }
  }
  function wt(T) {
    if (_(S, {
      ...l(S),
      [T]: !0
    }, !0), l(b)[T]) {
      const M = { ...l(b) };
      try {
        URL.revokeObjectURL(M[T]);
      } catch {
      }
      delete M[T], _(b, M, !0);
    }
    l(Z)?.key === T && _(y, null), l(O)?.entry.key === T && (_(O, null), t.controller.showToast("Could not show that image.", "error"));
  }
  async function et(T) {
    if (T.kind !== "file" || !jr(T)) return null;
    if (l(b)[T.key] && !l(S)[T.key]) return l(b)[T.key];
    if (l(S)[T.key]) return null;
    if ((T.size || 0) > 8388608)
      return _(S, {
        ...l(S),
        [T.key]: !0
      }, !0), null;
    const M = await vt(T);
    return Oe ? null : M ? (_(b, {
      ...l(b),
      [T.key]: M
    }, !0), M) : (_(S, {
      ...l(S),
      [T.key]: !0
    }, !0), null);
  }
  async function de(T) {
    const M = l(h).filter((j) => j.kind === "file" && jr(j));
    for (const j of M) {
      if (T !== ae) return;
      await et(j);
    }
  }
  async function N(T) {
    const M = ++ae;
    Re(), _(w, !0), _(g, ""), T || _(A, null);
    try {
      if (l(f) === "trash")
        _(p, fa(t.controller), !0), _(h, [], !0);
      else if (l(f) === "recent-locations")
        _(m, sc(t.controller), !0), _(h, [], !0);
      else if (l(f) === "recent-files")
        _(h, await D1(t.controller), !0), _(p, [], !0);
      else if (l(f) === "network")
        _(h, [], !0), _(p, [], !0);
      else {
        const j = await op(t.controller, l(u));
        if (M !== ae) return;
        _(h, j, !0), _(p, [], !0);
      }
      _(p, fa(t.controller), !0), _(m, sc(t.controller), !0);
    } catch (j) {
      if (M !== ae) return;
      _(g, j instanceof Error ? j.message : String(j), !0), _(h, [], !0);
    } finally {
      M === ae && _(w, !1);
    }
    if (M === ae) {
      if (T) {
        const j = l(h).find((ne) => ne.name === T);
        if (j && (_(A, j.key, !0), jr(j))) {
          const ne = await et(j);
          l(A) === j.key && _(y, ne, !0);
        }
      } else if (l(A)) {
        const j = l(h).find((ne) => ne.key === l(A));
        j ? jr(j) && _(y, await et(j), !0) : _(A, null);
      }
      de(M);
    }
  }
  async function J(T, M = {}) {
    const j = Xe(T);
    _(f, ""), _(u, j, !0), _(k, ""), _(z, ""), _(A, null), _(d, M.activeId !== void 0 ? M.activeId : mt(j), !0), M.record !== !1 && (_(E, [...l(E).slice(0, l(L) + 1), j], !0), _(L, l(E).length - 1), C1(t.controller, j)), t.controller.setWindowTitle(t.win.id, "Files — " + Ye(j, "")), await N(M.selectName);
  }
  async function Ae(T) {
    const M = l(L) + T;
    M < 0 || M >= l(E).length || (_(L, M), await J(l(E)[M], {
      record: !1,
      activeId: mt(l(E)[M])
    }));
  }
  async function P() {
    l(u) !== "/" && await J(Zn(l(u)));
  }
  async function re(T) {
    if (_(d, T.id, !0), T.special) {
      _(f, T.special, !0), _(A, null), _(k, ""), _(z, ""), t.controller.setWindowTitle(t.win.id, "Files — " + Ye(l(u), T.special)), await N();
      return;
    }
    T.path && await J(T.path, { activeId: T.id });
  }
  async function we(T) {
    if (_(A, T.key, !0), _(g, ""), jr(T)) {
      const M = l(b)[T.key] || await et(T);
      l(A) === T.key && _(y, M || null, !0);
    } else _(y, null);
  }
  async function ke(T) {
    const M = Date.now(), j = Ee.key === T.key && M - Ee.time < 450;
    if (Ee = {
      key: j ? "" : T.key,
      time: M
    }, j) {
      await Nt(T);
      return;
    }
    await we(T);
  }
  async function We(T) {
    const M = "trash:" + T.id, j = Date.now(), ne = Ee.key === M && j - Ee.time < 450;
    if (Ee = {
      key: ne ? "" : M,
      time: j
    }, ne) {
      await rt(T);
      return;
    }
    _(A, M);
  }
  async function Nt(T) {
    if (T.kind === "dir") {
      await J(T.path);
      return;
    }
    if (await we(T), L1(T)) {
      t.controller.openTextEditor({
        name: T.name,
        path: T.path,
        source: T.source,
        workspaceId: T.workspaceId,
        mime: T.mime
      });
      return;
    }
    if (jr(T)) {
      const M = l(b)[T.key] || await et(T);
      M ? _(O, {
        entry: T,
        url: M
      }, !0) : t.controller.showToast("Could not show that image.", "error");
      return;
    }
    t.controller.openTextEditor({
      name: T.name,
      path: T.path,
      source: T.source,
      workspaceId: T.workspaceId,
      mime: T.mime || ot(T.name)
    });
  }
  function Wt(T) {
    l(ce) && (_(z, T, !0), _($, T === "file" ? "untitled.txt" : "New folder", !0), requestAnimationFrame(() => {
      try {
        l(q)?.focus(), l(q)?.select();
      } catch {
      }
    }));
  }
  async function rr() {
    const T = l($).trim();
    if (!T || T === "." || T === ".." || /[\\/]/.test(T)) {
      t.controller.showToast("Enter a valid name without slashes.", "error");
      return;
    }
    const M = yo(l(u), T), j = l(z);
    try {
      if (j === "folder")
        await T1(t.controller, M), _(z, ""), _($, ""), await N(T), t.controller.showToast("Created folder " + T);
      else {
        const ne = await cp(t.controller, M, "");
        _(z, ""), _($, ""), await N(T), t.controller.openTextEditor({
          name: ne.name,
          path: ne.path,
          source: ne.source,
          workspaceId: ne.workspaceId,
          mime: ne.mime
        });
      }
    } catch (ne) {
      t.controller.showToast("Could not create " + T + ": " + (ne instanceof Error ? ne.message : String(ne)), "error");
    }
  }
  function $t() {
    _(z, ""), _($, "");
  }
  async function Ke(T) {
    const M = T.currentTarget, j = Array.from(M.files || []);
    if (!j.length) return;
    if (!l(ce)) {
      t.controller.showToast("Open a folder before importing files.", "error"), M.value = "";
      return;
    }
    let ne = 0;
    for (const pe of j) try {
      const ve = yo(l(u), pe.name);
      l(u) === "/home/hummingbird/Workspace" ? await t.controller.importWorkspaceFile(pe) : pe.type.startsWith("text/") || yi(pe.name) ? await ki(t.controller, { path: ve }, await pe.text()) : await lp(t.controller, ve, pe), ne += 1;
    } catch (ve) {
      t.controller.showToast("Could not import " + pe.name + ": " + (ve instanceof Error ? ve.message : String(ve)), "error");
    }
    M.value = "", ne && (await N(), t.controller.showToast("Imported " + ne + " file" + (ne === 1 ? "" : "s")));
  }
  async function tt(T) {
    try {
      const M = await ko(t.controller, T);
      t.controller.downloadBlob(T.name, M);
    } catch (M) {
      t.controller.showToast("Could not download " + T.name + ": " + (M instanceof Error ? M.message : String(M)), "error");
    }
  }
  async function Q(T) {
    const M = T.kind === "dir";
    if (await t.controller.confirm({
      title: "Delete " + T.name + "?",
      message: M ? "This folder and everything inside it will be removed." : "The file will be moved to the Wastebin when possible.",
      confirmLabel: "Delete",
      danger: !0
    }))
      try {
        let j = !1;
        M || (j = await M1(t.controller, T)), j || await up(t.controller, T), l(A) === T.key && _(A, null), await N(), t.controller.showToast(j ? "Moved to Wastebin: " + T.name : "Deleted " + T.name);
      } catch (j) {
        t.controller.showToast("Could not delete " + T.name + ": " + (j instanceof Error ? j.message : String(j)), "error");
      }
  }
  async function Se() {
    if (l(Z)) {
      await Nt(l(Z));
      return;
    }
    l(K) && await rt(l(K));
  }
  async function rt(T) {
    try {
      await N1(t.controller, T), _(A, null), await N(), t.controller.showToast("Restored " + T.name);
    } catch (M) {
      t.controller.showToast("Could not restore " + T.name + ": " + (M instanceof Error ? M.message : String(M)), "error");
    }
  }
  async function zt(T) {
    await t.controller.confirm({
      title: "Delete " + T.name + " forever?",
      message: "This cannot be undone.",
      confirmLabel: "Delete forever",
      danger: !0
    }) && (await z1(t.controller, T), _(A, null), await N(), t.controller.showToast("Deleted " + T.name));
  }
  async function At(T) {
    const M = Xe(T.path || "/home/hummingbird");
    await J(M, {
      activeId: mt(M),
      selectName: T.selectName
    });
  }
  er(() => {
    te = t.controller.systemFilesVersion;
    const T = t.controller.filesOpenRequest;
    T ? (ge = T.id, At(T)) : (t.controller.setWindowTitle(t.win.id, "Files — Home"), N());
  }), Bt(() => {
    const T = t.controller.systemFilesVersion;
    T !== te && (te = T, N(l(Z)?.name));
  }), Bt(() => {
    const T = t.controller.filesOpenRequest;
    !T || T.id === ge || (ge = T.id, At(T));
  }), Ai(() => {
    Oe = !0, ae += 1, B += 1, Pe();
  });
  var Ze = LS(), nr = I(Ze), rn = I(nr), nn = I(rn), _n = v(nn, 2), yn = v(_n, 2), ns = (T) => {
    var M = lS(), j = Pt(M), ne = v(j, 2);
    qe(ne, 23, () => l(Ve), (pe) => pe.path, (pe, ve, me) => {
      var He = oS(), ze = Pt(He), Ne = (st) => {
        var bt = aS();
        D(st, bt);
      };
      fe(ze, (st) => {
        l(me) > 0 && st(Ne);
      });
      var nt = v(ze, 2), Tt = R(nt, !0);
      V(() => {
        X(nt, "data-files-crumb", l(ve).path), F(Tt, l(ve).label);
      }), C("click", nt, () => {
        J(l(ve).path);
      }), D(pe, He);
    }), x(ne), V(() => j.disabled = l(u) === "/"), C("click", j, () => {
      P();
    }), D(T, M);
  }, sn = (T) => {
    var M = cS(), j = R(M, !0);
    V(() => F(j, l(xe))), D(T, M);
  };
  fe(yn, (T) => {
    l(f) === "" ? T(ns) : T(sn, -1);
  }), x(rn);
  var Ei = v(rn, 2), Ii = I(Ei), is = (T) => {
    var M = uS(), j = Pt(M);
    Je(j);
    var ne = v(j, 2), pe = v(ne, 2), ve = v(pe, 2), me = v(ve, 2);
    it(me, (He) => _(le, He), () => l(le)), V(() => {
      ne.disabled = !l(ce), pe.disabled = !l(ce), ve.disabled = !l(ce);
    }), Qt(j, () => l(k), (He) => _(k, He)), C("click", ne, () => Wt("file")), C("click", pe, () => Wt("folder")), C("click", ve, () => l(le)?.click()), C("change", me, Ke), D(T, M);
  };
  fe(Ii, (T) => {
    l(f) === "" && T(is);
  });
  var Ti = v(Ii, 2), ss = v(Ti, 2);
  x(Ei), x(nr);
  var Oi = v(nr, 2), ba = (T) => {
    var M = fS(), j = I(M), ne = I(j), pe = v(ne), ve = R(pe, !0);
    x(j);
    var me = v(j, 2);
    Je(me), it(me, (Ne) => _(q, Ne), () => l(q));
    var He = v(me, 2), ze = v(He, 2);
    x(M), V(() => {
      F(ne, `${l(z) === "file" ? "New file in" : "New folder in"} `), F(ve, l(u)), X(me, "aria-label", l(z) === "file" ? "New file name" : "New folder name");
    }), C("keydown", me, (Ne) => {
      Ne.key === "Enter" && (Ne.preventDefault(), rr()), Ne.key === "Escape" && $t();
    }), Qt(me, () => l($), (Ne) => _($, Ne)), C("click", He, () => {
      rr();
    }), C("click", ze, $t), D(T, M);
  };
  fe(Oi, (T) => {
    l(z) && l(ce) && T(ba);
  });
  var kn = v(Oi, 2), Xn = I(kn), Pi = v(I(Xn), 2);
  qe(Pi, 17, () => a, (T) => T.id, (T, M) => {
    var j = $a(), ne = I(j), pe = R(ne), ve = v(ne), me = R(ve, !0);
    x(j), V(() => {
      Ue(j, 1, Zt(l(d) === l(M).id ? "active" : "")), X(j, "data-files-place", l(M).id), X(pe, "src", l(M).image), F(me, l(M).label);
    }), C("click", j, () => {
      re(l(M));
    }), D(T, j);
  });
  var an = v(Pi, 2), Mi = I(an), as = R(Mi), Qn = v(Mi), Zo = R(Qn);
  x(an);
  var _a = v(an, 4);
  qe(_a, 17, () => o, (T) => T.id, (T, M) => {
    var j = $a(), ne = I(j), pe = R(ne), ve = v(ne), me = R(ve, !0);
    x(j), V(() => {
      Ue(j, 1, Zt(l(d) === l(M).id ? "active" : "")), X(j, "data-files-place", l(M).id), X(pe, "src", l(M).image), F(me, l(M).label);
    }), C("click", j, () => {
      re(l(M));
    }), D(T, j);
  });
  var os = v(_a, 4);
  qe(os, 17, () => c, (T) => T.id, (T, M) => {
    var j = $a(), ne = I(j), pe = R(ne), ve = v(ne), me = R(ve, !0);
    x(j), V(() => {
      Ue(j, 1, Zt(l(d) === l(M).id ? "active" : "")), X(j, "data-files-place", l(M).id), X(pe, "src", l(M).image), F(me, l(M).label);
    }), C("click", j, () => {
      re(l(M));
    }), D(T, j);
  });
  var Ni = v(os, 4);
  qe(Ni, 17, () => l(De), (T) => T.id, (T, M) => {
    var j = $a(), ne = I(j), pe = R(ne), ve = v(ne), me = R(ve, !0);
    x(j), V(() => {
      Ue(j, 1, Zt(l(d) === l(M).id ? "active" : "")), X(j, "data-files-place", l(M).id), X(pe, "src", l(M).image), F(me, l(M).label);
    }), C("click", j, () => {
      re(l(M));
    }), D(T, j);
  });
  var zi = v(Ni, 2), ls = v(I(zi), 2), ya = R(ls, !0);
  x(zi), x(Xn);
  var cs = v(Xn, 2), us = I(cs), ka = I(us), fs = (T) => {
    var M = dS(), j = I(M), ne = v(j, 2), pe = R(ne, !0), ve = v(ne, 2), me = I(ve), He = v(I(me)), ze = R(He, !0);
    x(me);
    var Ne = v(me, 2), nt = v(I(Ne)), Tt = R(nt, !0);
    x(Ne);
    var st = v(Ne, 2), bt = v(I(st)), ut = R(bt, !0);
    x(st);
    var at = v(st, 2), Ft = v(I(at)), Sr = R(Ft, !0);
    x(at);
    var ir = v(at, 2), Sn = v(I(ir)), ni = R(Sn, !0);
    x(ir), x(ve), x(M), V((As) => {
      X(j, "src", As), F(pe, l(Te).online ? "Network is online" : "Network is offline"), F(ze, l(Te).protocol), F(Tt, l(Te).host || "Local device"), F(ut, l(Te).proxy), F(Sr, l(Te).webSocket), F(ni, l(Te).secure ? "Yes" : "No");
    }, [() => s("network")]), D(T, M);
  }, ds = (T) => {
    var M = mS(), j = I(M), ne = (ve) => {
      var me = zr(), He = Pt(me);
      qe(He, 16, () => l(m), (ze) => ze, (ze, Ne) => {
        var nt = hS(), Tt = I(nt), st = v(Tt, 2), bt = I(st), ut = R(bt, !0), at = v(bt), Ft = R(at, !0);
        x(st), x(nt), V((Sr, ir) => {
          X(nt, "data-files-recent-location", Ne), X(Tt, "src", Sr), F(ut, ir), F(Ft, Ne);
        }, [() => s("recent-locations"), () => Ye(Ne, "")]), C("click", nt, () => {
          J(Ne);
        }), D(ze, nt);
      }), D(ve, me);
    }, pe = (ve) => {
      var me = pS(), He = I(me);
      vn(), x(me), V((ze) => X(He, "src", ze), [() => s("recent-locations")]), D(ve, me);
    };
    fe(j, (ve) => {
      l(m).length ? ve(ne) : ve(pe, -1);
    }), x(M), D(T, M);
  }, hs = (T) => {
    var M = vS();
    D(T, M);
  }, Sa = (T) => {
    var M = gS(), j = I(M), ne = v(j, 2), pe = R(ne, !0);
    x(M), V((ve) => {
      X(j, "src", ve), F(pe, l(g));
    }, [() => ci("unknown.bin")]), D(T, M);
  }, ps = (T) => {
    var M = zr(), j = Pt(M), ne = (ve) => {
      var me = Hf();
      qe(me, 21, () => l(p), (He) => He.id, (He, ze) => {
        var Ne = wS();
        let nt;
        var Tt = I(Ne), st = R(Tt), bt = v(Tt, 2), ut = R(bt, !0);
        x(Ne), V((at) => {
          nt = Ue(Ne, 1, "files-tile", null, nt, { selected: l(A) === "trash:" + l(ze).id }), X(Ne, "data-trash-item", l(ze).id), X(Ne, "title", l(ze).originalPath), X(st, "src", at), F(ut, l(ze).name);
        }, [() => ci(l(ze).name)]), C("click", Ne, () => {
          We(l(ze));
        }), D(He, Ne);
      }), x(me), D(ve, me);
    }, pe = (ve) => {
      var me = bS(), He = I(me);
      vn(), x(me), V((ze) => X(He, "src", ze), [() => s("trash")]), D(ve, me);
    };
    fe(j, (ve) => {
      l(p).length ? ve(ne) : ve(pe, -1);
    }), D(T, M);
  }, ms = (T) => {
    var M = Hf();
    qe(M, 21, () => l(se), (j) => j.key, (j, ne) => {
      var pe = SS();
      let ve;
      var me = I(pe), He = I(me), ze = (ut) => {
        var at = _S();
        V((Ft) => X(at, "src", Ft), [() => i(l(ne).path)]), D(ut, at);
      }, Ne = (ut) => {
        var at = yS();
        V(() => X(at, "src", l(b)[l(ne).key])), qt("error", at, () => wt(l(ne).key)), qs(at), D(ut, at);
      }, nt = /* @__PURE__ */ be(() => jr(l(ne)) && l(b)[l(ne).key] && !l(S)[l(ne).key]), Tt = (ut) => {
        var at = kS();
        V((Ft) => X(at, "src", Ft), [() => ci(l(ne).name)]), D(ut, at);
      };
      fe(He, (ut) => {
        l(ne).kind === "dir" ? ut(ze) : l(nt) ? ut(Ne, 1) : ut(Tt, -1);
      }), x(me);
      var st = v(me, 2), bt = R(st, !0);
      x(pe), V((ut) => {
        ve = Ue(pe, 1, "files-tile", null, ve, { selected: l(ne).key === l(A) }), X(pe, "data-files-entry", l(ne).path), X(pe, "data-files-kind", l(ne).kind), X(pe, "data-files-type", ut), X(pe, "title", l(ne).path), F(bt, l(ne).name);
      }, [() => l(ne).kind === "dir" ? "folder" : iu(l(ne).name)]), C("click", pe, () => {
        ke(l(ne));
      }), D(j, pe);
    }), x(M), D(T, M);
  }, vs = (T) => {
    var M = xS(), j = I(M), ne = v(j, 2), pe = R(ne, !0);
    x(M), V((ve, me) => {
      X(j, "src", ve), F(pe, me);
    }, [() => i(l(u)), () => l(k).trim() ? "No files match this search" : "This folder is empty"]), D(T, M);
  };
  fe(ka, (T) => {
    l(f) === "network" ? T(fs) : l(f) === "recent-locations" ? T(ds, 1) : l(w) ? T(hs, 2) : l(g) ? T(Sa, 3) : l(f) === "trash" ? T(ps, 4) : l(se).length ? T(ms, 5) : T(vs, -1);
  }), x(us);
  var ei = v(us, 2);
  let Ci;
  var ti = I(ei), qo = (T) => {
    var M = NS(), j = Pt(M), ne = I(j), pe = (ft) => {
      var lt = AS();
      V((xr) => X(lt, "src", xr), [() => i(l(Z).path)]), D(ft, lt);
    }, ve = (ft) => {
      var lt = ES();
      V(() => {
        X(lt, "src", l(y)), X(lt, "alt", l(Z).name);
      }), qt("error", lt, () => wt(l(Z).key)), qs(lt), D(ft, lt);
    }, me = /* @__PURE__ */ be(() => jr(l(Z)) && l(y)), He = (ft) => {
      var lt = TS(), xr = Pt(lt), si = v(xr, 2), on = (ai) => {
        var Ko = IS();
        D(ai, Ko);
      }, Ia = /* @__PURE__ */ be(() => jr(l(Z)) && l(S)[l(Z).key]);
      fe(si, (ai) => {
        l(Ia) && ai(on);
      }), V((ai) => X(xr, "src", ai), [() => ci(l(Z).name)]), D(ft, lt);
    };
    fe(ne, (ft) => {
      l(Z).kind === "dir" ? ft(pe) : l(me) ? ft(ve, 1) : ft(He, -1);
    }), x(j);
    var ze = v(j, 2), Ne = R(ze, !0), nt = v(ze, 2), Tt = R(nt, !0), st = v(nt, 2), bt = I(st), ut = v(I(bt)), at = R(ut, !0);
    x(bt);
    var Ft = v(bt, 2), Sr = (ft) => {
      var lt = OS(), xr = v(I(lt)), si = R(xr, !0);
      x(lt), V((on) => F(si, on), [() => ic(l(Z).size) || "Empty"]), D(ft, lt);
    };
    fe(Ft, (ft) => {
      l(Z).kind === "file" && ft(Sr);
    });
    var ir = v(Ft, 2), Sn = v(I(ir)), ni = R(Sn, !0);
    x(ir);
    var As = v(ir, 2), Vo = (ft) => {
      var lt = PS(), xr = v(I(lt)), si = R(xr, !0);
      x(lt), V((on) => F(si, on), [() => new Date(l(Z).updated).toLocaleDateString()]), D(ft, lt);
    };
    fe(As, (ft) => {
      l(Z).updated && ft(Vo);
    }), x(st);
    var Ea = v(st, 2), ii = I(Ea), Es = R(ii, !0), Li = v(ii, 2), Is = (ft) => {
      var lt = MS();
      C("click", lt, () => {
        tt(l(Z));
      }), D(ft, lt);
    };
    fe(Li, (ft) => {
      l(Z).kind === "file" && ft(Is);
    });
    var Ri = v(Li, 2);
    x(Ea), V((ft, lt) => {
      F(Ne, l(Z).name), F(Tt, l(Z).path), F(at, ft), F(ni, l(Z).source === "workspace" ? "Workspace" : l(Z).backend === "opfs" ? "OPFS" : l(Z).backend === "indexeddb" ? "IndexedDB" : "Shared files"), F(Es, lt);
    }, [() => l(Z).kind === "dir" ? "Folder" : k1(l(Z).name, l(Z).kind), () => l(Z).kind === "dir" ? "Open folder" : jr(l(Z)) ? "View image" : "Open in Text Editor"]), C("click", ii, () => {
      Se();
    }), C("click", Ri, () => {
      Q(l(Z));
    }), D(T, M);
  }, Go = (T) => {
    var M = zS(), j = Pt(M), ne = R(j), pe = v(j, 2), ve = R(pe, !0), me = v(pe, 2), He = R(me, !0), ze = v(me, 2), Ne = I(ze), nt = v(I(Ne)), Tt = R(nt, !0);
    x(Ne);
    var st = v(Ne, 2), bt = v(I(st)), ut = R(bt, !0);
    x(st), x(ze);
    var at = v(ze, 2), Ft = I(at), Sr = v(Ft, 2);
    x(at), V((ir, Sn, ni) => {
      X(ne, "src", ir), F(ve, l(K).name), F(He, l(K).originalPath), F(Tt, Sn), F(ut, ni);
    }, [
      () => ci(l(K).name),
      () => new Date(l(K).deletedAt).toLocaleString(),
      () => ic(l(K).content.length) || "Empty"
    ]), C("click", Ft, () => {
      rt(l(K));
    }), C("click", Sr, () => {
      zt(l(K));
    }), D(T, M);
  }, gs = (T) => {
    var M = CS();
    D(T, M);
  };
  fe(ti, (T) => {
    l(Z) ? T(qo) : l(K) ? T(Go, 1) : T(gs, -1);
  }), x(ei), x(cs), x(kn);
  var kr = v(kn, 2), ri = I(kr), ws = I(ri), xa = (T) => {
    var M = Pr();
    V(() => F(M, `${l(p).length ?? ""} item${l(p).length === 1 ? "" : "s"} in Wastebin`)), D(T, M);
  }, Di = (T) => {
    var M = Pr("Network information");
    D(T, M);
  }, bs = (T) => {
    var M = Pr();
    V(() => F(M, `${l(h).length ?? ""} recent file${l(h).length === 1 ? "" : "s"}`)), D(T, M);
  }, _s = (T) => {
    var M = Pr();
    V(() => F(M, `${l(m).length ?? ""} recent location${l(m).length === 1 ? "" : "s"}`)), D(T, M);
  }, Aa = (T) => {
    var M = Pr();
    V(() => F(M, `${l(se).length ?? ""} item${l(se).length === 1 ? "" : "s"} in ${l(u) ?? ""}`)), D(T, M);
  };
  fe(ws, (T) => {
    l(f) === "trash" ? T(xa) : l(f) === "network" ? T(Di, 1) : l(f) === "recent-files" ? T(bs, 2) : l(f) === "recent-locations" ? T(_s, 3) : T(Aa, -1);
  }), x(ri);
  var ys = v(ri, 2), ks = R(ys, !0);
  x(kr);
  var Ss = v(kr, 2), xs = (T) => {
    var M = DS(), j = I(M), ne = I(j), pe = I(ne), ve = R(pe, !0), me = v(pe, 2);
    x(ne);
    var He = v(ne, 2), ze = R(He), Ne = v(He, 2), nt = I(Ne), Tt = R(nt, !0), st = v(nt, 2);
    x(Ne), x(j), x(M), V(() => {
      X(j, "aria-label", l(O).entry.name), F(ve, l(O).entry.name), X(ze, "src", l(O).url), X(ze, "alt", l(O).entry.name), F(Tt, l(O).entry.path);
    }), C("click", M, (bt) => {
      bt.target === bt.currentTarget && _(O, null);
    }), C("click", me, () => {
      _(O, null);
    }), qt("error", ze, () => wt(l(O).entry.key)), qs(ze), C("click", st, () => {
      l(O) && tt(l(O).entry);
    }), D(T, M);
  };
  fe(Ss, (T) => {
    l(O) && T(xs);
  }), x(Ze), V((T) => {
    nn.disabled = !l(ue), _n.disabled = !l(Ie), Ue(an, 1, Zt(l(d) === "trash" ? "active" : "")), X(as, "src", T), F(Zo, `Wastebin${l(p).length ? " (" + l(p).length + ")" : ""}`), F(ya, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), Ci = Ue(ei, 1, "files-details", null, Ci, { empty: !l(Z) && !l(K) }), F(ks, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB");
  }, [() => s("trash")]), C("click", nn, () => {
    Ae(-1);
  }), C("click", _n, () => {
    Ae(1);
  }), C("click", Ti, () => {
    N(l(Z)?.name);
  }), C("click", ss, () => {
    J(ct, { activeId: "home" });
  }), C("click", an, () => {
    re({
      id: "trash",
      label: "Wastebin",
      icon: "trash",
      image: s("trash"),
      special: "trash"
    });
  }), D(e, Ze), pt();
}
Rt([
  "click",
  "change",
  "keydown"
]);
var FS = /* @__PURE__ */ W("<em>•</em>"), HS = /* @__PURE__ */ W('<div class="editor-saveas"><span>Save as</span> <input type="text" data-editor-save-as-input="" aria-label="Save file path"/> <button type="button" class="editor-save" data-editor-save-as-confirm="">Save</button> <button type="button">Cancel</button></div>'), $S = /* @__PURE__ */ W('<div class="editor-error" role="alert"> </div>'), jS = /* @__PURE__ */ W('<div class="editor-loading">Loading file…</div>'), BS = /* @__PURE__ */ W('<textarea class="editor-textarea" data-editor-textarea="" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="Open a file from Files or start typing here."></textarea>'), WS = /* @__PURE__ */ W('<div class="editor-app"><div class="editor-toolbar"><div class="editor-file"><span class="editor-file-icon"><img alt="" draggable="false"/></span> <span class="editor-file-copy"><b> <!></b> <small> </small></span></div> <div class="editor-actions"><button type="button" data-editor-new="" title="New file">New</button> <button type="button" data-editor-open-files="" title="Open a file in Files">Open…</button> <button type="button" data-editor-reload="" title="Reload file">Reload</button> <button type="button" data-editor-download="" title="Download file">Download</button> <button type="button" class="editor-save" data-editor-save=""> </button></div></div> <!> <!> <div class="editor-body"><!></div> <div class="editor-status"><span> </span> <span> </span></div></div>');
function US(e, t) {
  ht(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ U("Untitled.txt"), i = /* @__PURE__ */ U(""), s = /* @__PURE__ */ U("terminal"), a = /* @__PURE__ */ U(void 0), o = /* @__PURE__ */ U(""), c = /* @__PURE__ */ U(""), u = /* @__PURE__ */ U(""), f = /* @__PURE__ */ U(!1), d = /* @__PURE__ */ U(!1), h = /* @__PURE__ */ U(""), p = /* @__PURE__ */ U(""), m = /* @__PURE__ */ U(!1), w = /* @__PURE__ */ U(""), g = /* @__PURE__ */ U(void 0), k = null, A = /* @__PURE__ */ U(1), b = /* @__PURE__ */ U(1);
  const S = /* @__PURE__ */ be(() => l(c) !== l(u)), y = /* @__PURE__ */ be(() => l(c) ? l(c).split(`
`).length : 1), O = /* @__PURE__ */ be(() => new TextEncoder().encode(l(c)).length);
  function E() {
    requestAnimationFrame(() => {
      try {
        l(g)?.focus();
      } catch {
      }
    });
  }
  function L() {
    _(n, "Untitled.txt"), _(i, ""), _(s, "terminal"), _(a, void 0), _(o, "text/plain"), _(c, ""), _(u, ""), _(h, ""), _(p, ""), _(m, !1), r().setWindowTitle(t.win.id, "Text Editor");
  }
  async function z(Q) {
    if (!Q) {
      k = null, L();
      return;
    }
    k = Q.id ?? null, _(f, !0), _(h, ""), _(p, ""), _(m, !1);
    try {
      const Se = typeof Q.content == "string" ? Q.content : await Yi(r(), {
        key: "",
        name: Q.name,
        kind: "file",
        path: Q.path,
        source: Q.source,
        backend: Q.source,
        workspaceId: Q.workspaceId,
        mime: Q.mime
      });
      _(n, Q.name, !0), _(i, Q.path, !0), _(s, Q.source, !0), _(a, Q.workspaceId, !0), _(o, Q.mime || ot(Q.name), !0), _(c, Se, !0), _(u, Se, !0), r().setWindowTitle(t.win.id, Q.name + " — Text Editor"), _(p, "Opened " + Q.path), E();
    } catch (Se) {
      _(n, Q.name, !0), _(i, Q.path, !0), _(s, Q.source, !0), _(a, Q.workspaceId, !0), _(o, Q.mime || ot(Q.name), !0), _(c, ""), _(u, ""), _(h, Se instanceof Error ? Se.message : String(Se), !0), r().setWindowTitle(t.win.id, Q.name + " — Text Editor");
    } finally {
      _(f, !1);
    }
  }
  function $() {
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
        le();
        return;
      }
      _(d, !0), _(h, "");
      try {
        const Q = await ki(r(), {
          path: l(i),
          source: l(s),
          workspaceId: l(a),
          mime: l(o)
        }, l(c));
        _(u, l(c), !0), _(p, "Saved · " + l(i) + " · " + Q.backend.toUpperCase()), $();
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
    const Q = Xe(l(w));
    if (!Q || Q === "/") {
      _(h, "Enter a full file path.");
      return;
    }
    _(d, !0), _(h, "");
    try {
      const Se = Q.slice(Q.lastIndexOf("/") + 1) || "Untitled.txt";
      let rt, zt;
      if (Zn(Q) === "/home/hummingbird/Workspace") {
        const At = r().files.find((Ze) => Ze.name === Se);
        if (At)
          await r().saveWorkspaceFile({
            id: At.id,
            name: Se,
            content: l(c),
            mime: ot(Se)
          }), rt = "workspace", zt = At.id;
        else {
          const Ze = await cp(r(), Q, l(c));
          rt = Ze.source, zt = Ze.workspaceId;
        }
      } else
        rt = (await ki(r(), { path: Q }, l(c))).backend === "terminal" ? "terminal" : "vfs", zt = void 0;
      _(n, Se, !0), _(i, Q, !0), _(s, rt, !0), _(a, zt, !0), _(o, ot(Se), !0), _(u, l(c), !0), _(m, !1), _(p, "Saved · " + Q), r().setWindowTitle(t.win.id, Se + " — Text Editor"), $();
    } catch (Se) {
      _(h, Se instanceof Error ? Se.message : String(Se), !0);
    } finally {
      _(d, !1);
    }
  }
  async function B() {
    l(S) && !await r().confirm({
      title: "Discard changes?",
      message: "Unsaved changes in " + l(n) + " will be lost.",
      confirmLabel: "Discard",
      danger: !0
    }) || (L(), E());
  }
  async function ee() {
    l(i) && (l(S) && !await r().confirm({
      title: "Reload file?",
      message: "Unsaved changes in " + l(n) + " will be lost.",
      confirmLabel: "Reload",
      danger: !0
    }) || await z({
      name: l(n),
      path: l(i),
      source: l(s),
      workspaceId: l(a),
      mime: l(o)
    }));
  }
  function te() {
    r().openFilesAt(l(i) ? Zn(l(i)) : ct, l(n));
  }
  function ge() {
    r().downloadBlob(l(n), new Blob([l(c)], { type: l(o) || ot(l(n)) }));
  }
  function Ee() {
    if (!l(g)) return;
    const Q = l(c).slice(0, l(g).selectionStart || 0).split(`
`);
    _(A, Q.length, !0), _(b, (Q[Q.length - 1]?.length || 0) + 1);
  }
  function Oe(Q) {
    if ((Q.ctrlKey || Q.metaKey) && !Q.altKey && (Q.key === "s" || Q.key === "S")) {
      Q.preventDefault(), q();
      return;
    }
    if (Q.key === "Tab" && !Q.shiftKey && !Q.ctrlKey && !Q.metaKey && !Q.altKey) {
      if (Q.preventDefault(), !l(g)) return;
      const Se = l(g).selectionStart ?? l(c).length, rt = l(g).selectionEnd ?? l(c).length;
      _(c, l(c).slice(0, Se) + "  " + l(c).slice(rt)), requestAnimationFrame(() => {
        l(g) && (l(g).selectionStart = l(g).selectionEnd = Se + 2, Ee());
      });
    }
  }
  er(() => {
    z(r().editorRequest);
  }), Bt(() => {
    const Q = r().editorRequest;
    Q && (Q.id ?? null) !== k && z(Q);
  });
  var Z = WS(), K = I(Z), se = I(K), ue = I(se), Ie = R(ue), ce = v(ue, 2), xe = I(ce), Te = I(xe, !0), De = v(Te), Ve = (Q) => {
    var Se = FS();
    D(Q, Se);
  };
  fe(De, (Q) => {
    l(S) && Q(Ve);
  }), x(xe);
  var Ye = v(xe, 2), mt = R(Ye, !0);
  x(ce), x(se);
  var Pe = v(se, 2), Re = I(Pe), vt = v(Re, 2), wt = v(vt, 2), et = v(wt, 2), de = v(et, 2), N = R(de, !0);
  x(Pe), x(K);
  var J = v(K, 2), Ae = (Q) => {
    var Se = HS(), rt = v(I(Se), 2);
    Je(rt);
    var zt = v(rt, 2), At = v(zt, 2);
    x(Se), V(() => zt.disabled = l(d)), C("keydown", rt, (Ze) => {
      Ze.key === "Enter" && (Ze.preventDefault(), ae()), Ze.key === "Escape" && _(m, !1);
    }), Qt(rt, () => l(w), (Ze) => _(w, Ze)), C("click", zt, () => {
      ae();
    }), C("click", At, () => {
      _(m, !1), _(h, "");
    }), D(Q, Se);
  };
  fe(J, (Q) => {
    l(m) && Q(Ae);
  });
  var P = v(J, 2), re = (Q) => {
    var Se = $S(), rt = R(Se, !0);
    V(() => F(rt, l(h))), D(Q, Se);
  };
  fe(P, (Q) => {
    l(h) && Q(re);
  });
  var we = v(P, 2), ke = I(we), We = (Q) => {
    var Se = jS();
    D(Q, Se);
  }, Nt = (Q) => {
    var Se = BS();
    Iv(Se), it(Se, (rt) => _(g, rt), () => l(g)), V(() => X(Se, "aria-label", "Editing " + l(n))), C("keydown", Se, Oe), C("keyup", Se, Ee), C("click", Se, Ee), C("input", Se, Ee), Qt(Se, () => l(c), (rt) => _(c, rt)), D(Q, Se);
  };
  fe(ke, (Q) => {
    l(f) ? Q(We) : Q(Nt, -1);
  }), x(we);
  var Wt = v(we, 2), rr = I(Wt), $t = R(rr, !0), Ke = v(rr, 2), tt = R(Ke);
  x(Wt), x(Z), V((Q, Se) => {
    X(Ie, "src", Q), F(Te, l(n)), F(mt, l(i) || "Not saved yet"), wt.disabled = !l(i) || l(f), de.disabled = l(d) || l(f), F(N, l(d) ? "Saving…" : "Save"), F($t, l(p) || (l(S) ? "Unsaved changes" : l(i) ? "Ready" : "Start typing or open a file")), F(tt, `${l(y) ?? ""} lines · Ln ${l(A) ?? ""}, Col ${l(b) ?? ""} · ${Se ?? ""}${l(o) ? " · " + l(o) : ""}`);
  }, [() => ci(l(n) || "Untitled.txt"), () => ic(l(O)) || "0 B"]), C("click", Re, () => {
    B();
  }), C("click", vt, te), C("click", wt, () => {
    ee();
  }), C("click", et, ge), C("click", de, () => {
    q();
  }), D(e, Z), pt();
}
Rt([
  "click",
  "keydown",
  "keyup",
  "input"
]);
var ZS = /* @__PURE__ */ W('<button type="button"> </button>'), qS = /* @__PURE__ */ W('<div class="calculator-app"><input class="calculator-display" id="calc-display" readonly=""/> <div class="calculator-keys"></div></div>');
function GS(e, t) {
  ht(t, !0);
  let r = /* @__PURE__ */ U("");
  const n = /* @__PURE__ */ be(() => l(r) || "0");
  function i(h) {
    if (!/^[\d\s()+\-*/%.]+$/.test(h)) throw new Error("Invalid input");
    const p = h.match(/(?:\d+\.?\d*|\.\d+)|[()+\-*/%]/g);
    if (!p || p.join("") !== h.replace(/\s+/g, "")) throw new Error("Invalid input");
    const m = [], w = [], g = {
      "+": 1,
      "-": 1,
      "*": 2,
      "/": 2,
      "%": 2,
      neg: 3
    };
    let k = "start";
    const A = () => {
      const b = w.pop();
      if (b === "neg") {
        m.push(-m.pop());
        return;
      }
      const S = m.pop(), y = m.pop();
      if (y === void 0 || S === void 0) throw new Error("Incomplete expression");
      m.push(b === "+" ? y + S : b === "-" ? y - S : b === "*" ? y * S : b === "/" ? y / S : y % S);
    };
    for (const b of p) if (/^\d/.test(b) || /^\.\d/.test(b))
      m.push(Number(b)), k = "value";
    else if (b === "(")
      w.push(b), k = "open";
    else if (b === ")") {
      for (; w.length && w.at(-1) !== "("; ) A();
      if (w.pop() !== "(") throw new Error("Mismatched parentheses");
      k = "value";
    } else {
      let S = b;
      if (S === "-" && [
        "start",
        "operator",
        "open"
      ].includes(k) && (S = "neg"), S !== "neg") for (; w.length && w.at(-1) !== "(" && (g[w.at(-1)] || 0) >= (g[S] || 0); ) A();
      w.push(S), k = "operator";
    }
    for (; w.length; ) {
      if (w.at(-1) === "(") throw new Error("Mismatched parentheses");
      A();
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
  let a = /* @__PURE__ */ U("");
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
  var u = qS(), f = I(u);
  Je(f);
  var d = v(f, 2);
  qe(d, 21, () => c, (h) => h[0], (h, p) => {
    var m = ZS(), w = R(m, !0);
    V(() => {
      Ue(m, 1, Zt(l(p)[1])), X(m, "data-calc", l(p)[0]), F(w, l(p)[0]);
    }), C("click", m, () => s(l(p)[0])), D(h, m);
  }), x(d), x(u), V(() => Ls(f, l(a) || l(n))), D(e, u), pt();
}
Rt(["click"]);
function ea(e) {
  return new URL(e, document.baseURI).href;
}
var ja = null, Ba = null;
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
function VS(e) {
  return new Promise((t) => {
    if (document.querySelector(`link[data-humming-asset="${e}"]`)) {
      t();
      return;
    }
    const r = document.createElement("link");
    r.rel = "stylesheet", r.href = e, r.dataset.hummingAsset = e, r.onload = () => t(), r.onerror = () => t(), document.head.append(r);
  });
}
function KS() {
  return ja || (ja = (async () => {
    const e = VS(ea("./assets/xterm/xterm.css"));
    if (await oc(ea("./assets/xterm/xterm.js")), await oc(ea("./assets/xterm/addon-fit.js")), await e, !window.Terminal) throw new Error("The terminal emulator did not load.");
  })().catch((e) => {
    throw ja = null, e;
  })), ja;
}
function mp() {
  return Ba || (Ba = oc(ea("./assets/nano/nano.js")).then(() => {
    if (!window.createNanoModule) throw new Error("The GNU nano module did not load.");
  }).catch((e) => {
    throw Ba = null, e;
  })), Ba;
}
var Vr = null;
async function JS() {
  return await mp(), window.createNanoModule({
    nanoHooks: {
      readByte: () => Vr ? Vr.readByte() : Promise.resolve(-1),
      readPending: () => Vr ? Vr.readPending() : -1,
      write: (e, t) => Vr?.write(e, t)
    },
    locateFile: (e) => ea("./assets/nano/" + e)
  });
}
async function YS(e) {
  const { shell: t, mount: r, onExit: n } = e;
  await Promise.all([KS(), mp()]);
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
  const f = await JS(), d = await t.nanoMirror(), h = t.nanoSyncRoots(), p = new Set(d.directories);
  try {
    f.FS.mkdirTree("/home/hummingbird");
  } catch {
  }
  for (const Z of d.directories) try {
    f.FS.mkdirTree(Z);
  } catch {
  }
  for (const [Z, K] of Object.entries(d.files)) try {
    f.FS.readFile(Z, { encoding: "utf8" }) !== K && f.FS.writeFile(Z, K);
  } catch {
    try {
      f.FS.writeFile(Z, K);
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
  const w = [], g = [];
  let k = !1, A = !1, b = !1, S = null, y = null;
  const O = new TextDecoder("utf-8"), E = new TextEncoder(), L = { dispose() {
  } }, z = { dispose() {
  } }, $ = typeof ResizeObserver < "u" ? new ResizeObserver(() => le()) : null;
  let q = 0;
  function le() {
    k || (q && cancelAnimationFrame(q), q = requestAnimationFrame(() => {
      q = 0, u();
    }));
  }
  function ae(Z) {
    if (!k)
      for (const K of E.encode(Z)) g.length ? g.shift()(K) : w.push(K);
  }
  function B() {
    g.length && g.shift()(-2);
  }
  const ee = {
    readByte() {
      return w.length ? Promise.resolve(w.shift()) : k ? Promise.resolve(-1) : new Promise((Z) => g.push(Z));
    },
    readPending() {
      return w.length ? w.shift() : -1;
    },
    write(Z, K) {
      const se = O.decode(K, { stream: !0 });
      se && (se.includes("\x1B[?1049h") && (b = !0), o.write(se), b && se.includes("\x1B[?1049l") && !S && !k && (S = setTimeout(() => {
        ge(0, "");
      }, 60)));
    }
  };
  Vr = ee, L.dispose = o.onData((Z) => ae(Z)).dispose, z.dispose = o.onResize(() => {
    if (!(!A || k)) {
      try {
        f._nano_send_winch?.();
      } catch {
      }
      B();
    }
  }).dispose, $ && $.observe(r);
  async function te() {
    const Z = [], K = [], se = /* @__PURE__ */ new Set(), ue = /* @__PURE__ */ new Map(), Ie = (ce) => {
      let xe = [];
      try {
        xe = f.FS.readdir(ce);
      } catch {
        return;
      }
      for (const Te of xe) {
        if (Te === "." || Te === "..") continue;
        const De = ce === "/" ? "/" + Te : ce + "/" + Te;
        let Ve;
        try {
          Ve = f.FS.stat(De);
        } catch {
          continue;
        }
        if (f.FS.isDir(Ve.mode))
          se.has(De) || (se.add(De), Ie(De));
        else try {
          const Ye = f.FS.readFile(De, { encoding: "utf8" });
          typeof Ye == "string" && ue.set(De, Ye);
        } catch {
        }
      }
    };
    for (const ce of h) try {
      f.FS.isDir(f.FS.stat(ce).mode) && Ie(ce);
    } catch {
    }
    for (const ce of se)
      p.has(ce) || ce === "/home/hummingbird" || ce === "/home/hummingbird/Workspace" || ce === "/tmp" || await t.nanoMakeDir(ce);
    for (const [ce, xe] of ue)
      if (!(ce.endsWith(".swp") || /\/\.[^/]+\.swp$/.test(ce)) && !(Object.prototype.hasOwnProperty.call(d.files, ce) && d.files[ce] === xe))
        try {
          await t.nanoWrite(ce, xe), Z.push(ce);
        } catch {
        }
    for (const ce of Object.keys(d.files))
      if (!ue.has(ce) && h.some((xe) => ce === xe || ce.startsWith(xe + "/")))
        try {
          await t.nanoDelete(ce), K.push(ce);
        } catch {
        }
    return {
      changed: Z,
      removed: K
    };
  }
  async function ge(Z, K) {
    if (k) return;
    k = !0, A = !1, S && clearTimeout(S), y && clearTimeout(y), q && cancelAnimationFrame(q), $?.disconnect();
    try {
      L.dispose();
    } catch {
    }
    try {
      z.dispose();
    } catch {
    }
    for (const ue of g.splice(0)) ue(-1);
    Vr === ee && (Vr = null);
    let se = [];
    try {
      const ue = await te();
      se = [...ue.changed, ...ue.removed];
    } catch {
    }
    try {
      o.write(`\r
`);
    } catch {
    }
    await new Promise((ue) => setTimeout(ue, 30));
    try {
      o.dispose();
    } catch {
    }
    n({
      exitCode: Z,
      message: K,
      changed: se
    });
  }
  try {
    o.focus();
  } catch {
  }
  const Ee = t.nanoResolveArgs(e.args);
  A = !0;
  try {
    f.callMain(Ee);
  } catch (Z) {
    return await ge(1, Z instanceof Error ? Z.message : String(Z)), {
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
  y = setTimeout(() => {
    k || Oe() || ge(1, b ? "" : "GNU nano exited before the interface opened.");
  }, 1200);
  function Oe() {
    return b ? !0 : g.length > 0 || w.length > 0;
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
        ae(Z);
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
      if (!k) {
        k = !0, A = !1;
        for (const Z of g.splice(0)) Z(-1);
        Vr === ee && (Vr = null), $?.disconnect(), te().catch(() => {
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
var XS = /* @__PURE__ */ W('<p class="terminal-banner">HummingOS terminal</p>'), QS = /* @__PURE__ */ W('<p class="console-boot"> </p>'), ex = /* @__PURE__ */ W('<div class="terminal-command-line"><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <span class="terminal-command-text"> </span></div>'), tx = /* @__PURE__ */ W("<pre> </pre>"), rx = /* @__PURE__ */ W('<div class="console-output" id="console-output" role="log" aria-label="Terminal scrollback"><!> <!> <!> <form><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <input id="console-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"/></form></div>'), nx = /* @__PURE__ */ W('<div class="console-nano-loading" role="status">Starting GNU nano…</div>'), ix = /* @__PURE__ */ W('<div class="console-nano-shell" data-console-nano="true"><!> <div class="console-nano-terminal"></div></div>'), sx = /* @__PURE__ */ W('<div class="console-app" role="application" aria-label="Console"><!> <div class="terminal-context-menu" id="terminal-context-menu" role="menu" tabindex="-1"><button type="button" data-terminal-action="copy" role="menuitem">Copy selected text</button> <button type="button" data-terminal-action="paste" role="menuitem">Paste</button> <button type="button" data-terminal-action="select-all" role="menuitem">Select all</button> <div class="terminal-context-divider"></div> <button type="button" data-terminal-action="clear" role="menuitem">Clear scrollback</button> <button type="button" data-terminal-action="reset" role="menuitem">Reset terminal</button></div> <span aria-hidden="true"></span></div>');
function ax(e, t) {
  ht(t, !0);
  const r = c1(t.api), n = Vn(() => Array.isArray(t.api.bootLog) ? t.api.bootLog : []);
  let i = /* @__PURE__ */ U($e([])), s = /* @__PURE__ */ U(!0), a = /* @__PURE__ */ U(!0), o = /* @__PURE__ */ U(!1), c = /* @__PURE__ */ U(""), u = /* @__PURE__ */ U($e(r.promptPath())), f = /* @__PURE__ */ U(!1), d = /* @__PURE__ */ U(0), h = /* @__PURE__ */ U(0), p = /* @__PURE__ */ U(!1), m = /* @__PURE__ */ U(null), w = /* @__PURE__ */ U(!1), g = /* @__PURE__ */ U(""), k = null, A, b, S, y, O, E, L = 0, z = !1;
  function $() {
    S && (S.scrollTop = S.scrollHeight);
  }
  function q() {
    _(f, !1);
  }
  function le(N, J) {
    !E || !b || (E.style.left = Math.max(0, Math.min(b.clientWidth - 9, N)) + "px", E.style.top = Math.max(0, Math.min(b.clientHeight - 18, J)) + "px", _(p, !0));
  }
  function ae() {
    const N = y;
    if (!N?.isConnected || !b) return;
    const J = document.createElement("canvas").getContext("2d");
    if (!J) return;
    J.font = getComputedStyle(N).font;
    const Ae = N.getBoundingClientRect(), P = b.getBoundingClientRect(), re = N.selectionStart ?? N.value.length, we = N.value.slice(0, re);
    le(Ae.left - P.left + J.measureText(we).width - N.scrollLeft, Ae.top - P.top + 1);
  }
  function B() {
    const N = y;
    if (!N || N.disabled) return;
    N.focus({ preventScroll: !0 });
    const J = N.value.length;
    try {
      N.setSelectionRange(J, J);
    } catch {
    }
    requestAnimationFrame(() => {
      z || ae();
    });
  }
  function ee(N) {
    N.length && _(i, [...l(i), ...N], !0);
  }
  async function te(N) {
    if (N.preventDefault(), l(o) || z) return;
    q();
    const J = l(c).trim();
    if (!J) {
      _(c, ""), await Yt(), $(), B();
      return;
    }
    const Ae = r.promptPath();
    _(o, !0);
    const P = await r.submit(J);
    if (!z) {
      if (P.run?.kind === "nano") {
        L += 1, ee([{
          id: -L,
          kind: "command",
          text: J,
          promptPath: Ae
        }]), _(u, r.promptPath(), !0), _(c, ""), _(o, !1), _(p, !1), q(), _(m, {
          args: P.run.args,
          cwd: P.run.cwd
        }, !0), _(w, !0), _(g, ""), await Yt(), $(), await ge();
        return;
      }
      P.clear ? (_(i, [], !0), _(s, !!P.showBanner, !0), _(a, !1)) : (L += 1, ee([{
        id: -L,
        kind: "command",
        text: J,
        promptPath: Ae
      }, ...P.entries])), _(u, r.promptPath(), !0), _(c, ""), _(o, !1), await Yt(), $(), B();
    }
  }
  async function ge() {
    const N = l(m);
    if (!(!N || !A))
      try {
        k && (k.kill(), k = null);
        const J = await YS({
          shell: r,
          args: N.args,
          cwd: N.cwd,
          mount: A,
          onExit: (Ae) => {
            Ee(Ae);
          }
        });
        if (z || !l(m) || N !== l(m)) {
          J.kill();
          return;
        }
        k = J, _(w, !1), J.focus();
      } catch (J) {
        _(w, !1), k = null, await Ee({
          exitCode: 1,
          message: J instanceof Error ? J.message : String(J),
          changed: []
        });
      }
  }
  async function Ee(N) {
    if (k = null, _(m, null), _(w, !1), z) return;
    const J = N.changed.length ? " · " + N.changed.length + " file" + (N.changed.length === 1 ? "" : "s") + " saved" : "", Ae = N.message ? N.message : "GNU nano closed" + J;
    ee([{
      id: -++L,
      kind: N.exitCode ? "error" : "muted",
      text: Ae
    }]), _(u, r.promptPath(), !0), await Yt(), $(), B();
  }
  async function Oe(N) {
    if (N.key === "ArrowUp") {
      const J = r.historyUp();
      if (J !== null) {
        N.preventDefault(), _(c, J, !0), await Yt();
        const Ae = l(c).length;
        try {
          y.setSelectionRange(Ae, Ae);
        } catch {
        }
        requestAnimationFrame(() => ae());
      }
    } else if (N.key === "ArrowDown") {
      const J = r.historyDown();
      if (J !== null) {
        N.preventDefault(), _(c, J, !0), await Yt();
        const Ae = l(c).length;
        try {
          y.setSelectionRange(Ae, Ae);
        } catch {
        }
        requestAnimationFrame(() => ae());
      }
    } else if (N.key === "Tab") {
      N.preventDefault();
      const J = y?.selectionStart ?? l(c).length, Ae = r.complete(l(c), J);
      Ae.printed && ee([{
        id: -++L,
        kind: "muted",
        text: Ae.printed
      }]), _(c, Ae.value, !0), await Yt();
      try {
        y.setSelectionRange(Ae.cursor, Ae.cursor);
      } catch {
      }
      $(), ae();
    } else (N.ctrlKey || N.metaKey) && N.key.toLowerCase() === "l" ? (N.preventDefault(), _(i, [], !0), _(s, !1), _(a, !1), await Yt(), $(), B()) : N.key === "Escape" && q();
  }
  function Z(N) {
    N.key === "Escape" && q();
  }
  async function K(N) {
    if (O?.contains(N.target)) return;
    if (l(m)) {
      if (N.target?.closest(".terminal-context-menu")) return;
      k?.focus();
      return;
    }
    const J = y;
    if (!(!J || J.disabled)) {
      if (N.target === J) {
        requestAnimationFrame(() => ae());
        return;
      }
      window.getSelection()?.toString() || B();
    }
  }
  function se(N) {
    l(f) && O && !O.contains(N.target) && q();
  }
  function ue() {
    ae();
  }
  function Ie(N) {
    N.target === y && ae();
  }
  function ce(N) {
    N.target === y && ae();
  }
  function xe(N) {
    if (N.preventDefault(), !b) return;
    const J = b.getBoundingClientRect();
    _(d, Math.max(4, Math.min(J.width - 196, N.clientX - J.left)), !0), _(h, Math.max(4, Math.min(J.height - 214, N.clientY - J.top)), !0), _(f, !0);
  }
  async function Te() {
    let N = (l(m) && k ? k.getSelection() : "") || window.getSelection()?.toString() || "";
    const J = y;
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
  async function De() {
    const N = y;
    if (!(!l(m) && !N))
      try {
        const J = await navigator.clipboard.readText();
        if (l(m) && k) {
          k.focus(), k.paste(J);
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
    if (!S) return;
    const N = document.createRange();
    N.selectNodeContents(S);
    const J = window.getSelection();
    J && (J.removeAllRanges(), J.addRange(N));
  }
  async function Ye(N) {
    q(), !(l(m) && (N === "clear" || N === "reset" || N === "select-all")) && (N === "copy" ? await Te() : N === "paste" ? await De() : N === "select-all" ? Ve() : N === "clear" ? (_(i, [], !0), _(s, !1), _(a, !1)) : N === "reset" && (_(i, [], !0), _(a, !1), _(s, !0), await Yt(), $(), B()), (N === "copy" || N === "paste" || N === "select-all") && (await Yt(), ae()));
  }
  function mt(N) {
    const J = N.target.closest("[data-terminal-action]");
    J?.dataset.terminalAction && Ye(J.dataset.terminalAction);
  }
  er(() => {
    const N = () => {
      y === document.activeElement && ae();
    };
    return window.addEventListener("resize", N), $(), B(), () => {
      z = !0, k && (k.kill(), k = null), window.removeEventListener("resize", N);
    };
  });
  var Pe = sx(), Re = I(Pe), vt = (N) => {
    var J = rx(), Ae = I(J), P = (Ke) => {
      var tt = XS();
      D(Ke, tt);
    };
    fe(Ae, (Ke) => {
      l(s) && Ke(P);
    });
    var re = v(Ae, 2), we = (Ke) => {
      var tt = zr(), Q = Pt(tt);
      qe(Q, 17, () => n, qi, (Se, rt) => {
        var zt = QS(), At = R(zt, !0);
        V((Ze) => F(At, Ze), [() => o1(l(rt))]), D(Se, zt);
      }), D(Ke, tt);
    };
    fe(re, (Ke) => {
      l(a) && Ke(we);
    });
    var ke = v(re, 2);
    qe(ke, 17, () => l(i), (Ke) => Ke.id, (Ke, tt) => {
      var Q = zr(), Se = Pt(Q), rt = (At) => {
        var Ze = ex(), nr = I(Ze), rn = v(I(nr), 2), nn = R(rn, !0);
        vn(), x(nr);
        var _n = v(nr, 2), yn = R(_n, !0);
        x(Ze), V(() => {
          F(nn, l(tt).promptPath), F(yn, l(tt).text);
        }), D(At, Ze);
      }, zt = (At) => {
        var Ze = tx(), nr = R(Ze, !0);
        V(() => {
          Ue(Ze, 1, "terminal-result" + (l(tt).kind === "error" ? " terminal-error" : l(tt).kind === "muted" ? " terminal-muted" : l(tt).kind === "hummingfetch" ? " hummingfetch-output" : "")), F(nr, l(tt).text);
        }), D(At, Ze);
      };
      fe(Se, (At) => {
        l(tt).kind === "command" ? At(rt) : At(zt, -1);
      }), D(Ke, Q);
    });
    var We = v(ke, 2), Nt = I(We), Wt = v(I(Nt), 2), rr = R(Wt, !0);
    vn(), x(Nt);
    var $t = v(Nt, 2);
    Je($t), it($t, (Ke) => y = Ke, () => y), x(We), x(J), it(J, (Ke) => S = Ke, () => S), V(() => {
      Ue(We, 1, Zt(l(o) ? "console-form terminal-submitted-line" : "console-form")), F(rr, l(u)), $t.disabled = l(o), Ue($t, 1, Zt(l(o) ? "terminal-submitted-input" : void 0));
    }), qt("submit", We, te), C("keydown", $t, Oe), Qt($t, () => l(c), (Ke) => _(c, Ke)), D(N, J);
  }, wt = (N) => {
    var J = ix(), Ae = I(J), P = (we) => {
      var ke = nx();
      D(we, ke);
    };
    fe(Ae, (we) => {
      l(w) && we(P);
    });
    var re = v(Ae, 2);
    it(re, (we) => A = we, () => A), x(J), D(N, J);
  };
  fe(Re, (N) => {
    l(m) ? N(wt, -1) : N(vt);
  });
  var et = v(Re, 2);
  it(et, (N) => O = N, () => O);
  var de = v(et, 2);
  it(de, (N) => E = N, () => E), x(Pe), it(Pe, (N) => b = N, () => b), V(() => {
    X(et, "hidden", !l(f)), jn(et, `left:${l(d) ?? ""}px;top:${l(h) ?? ""}px`), Ue(de, 1, Zt(l(p) ? "terminal-floating-cursor is-visible" : "terminal-floating-cursor"));
  }), C("contextmenu", Pe, xe), C("click", Pe, K), C("pointerdown", Pe, se), C("keydown", Pe, Z), C("input", Pe, ue), C("keyup", Pe, Ie), C("focusin", Pe, ce), C("click", et, mt), C("keydown", et, Z), D(e, Pe), pt();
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
var kl = /* @__PURE__ */ new Map(), ox = /* @__PURE__ */ W('<button type="button"> </button>'), lx = /* @__PURE__ */ W('<img alt=""/>'), cx = /* @__PURE__ */ W('<button type="button" class="settings-picture-button">Remove picture</button>'), ux = /* @__PURE__ */ W('<p class="settings-avatar-error" role="alert"> </p>'), fx = /* @__PURE__ */ W("<option> </option>"), dx = /* @__PURE__ */ W('<button type="button"><i></i> </button>'), hx = /* @__PURE__ */ W('<img class="wall-swatch" alt="" loading="lazy" decoding="async"/>'), px = /* @__PURE__ */ W('<span class="wall-swatch wall-swatch-flurry" aria-hidden="true"></span>'), mx = /* @__PURE__ */ W('<button type="button"><!> <b> </b></button>'), vx = /* @__PURE__ */ W('<div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small> <button type="button" class="settings-link">Refresh</button></div>'), gx = /* @__PURE__ */ W('<span class="settings-app-icon"><!></span>'), wx = /* @__PURE__ */ W('<label><input type="checkbox"/> <span> </span></label>'), bx = /* @__PURE__ */ W('<div class="settings-app-perms"></div>'), _x = /* @__PURE__ */ W('<p class="settings-app-noperms">No permissions requested.</p>'), yx = /* @__PURE__ */ W('<div class="settings-app-card"><div class="settings-app-head"><!> <div class="settings-app-title"><b> </b> <small> </small></div></div> <!> <div class="settings-app-actions"><button type="button">Open</button> <button type="button" class="settings-uninstall">Uninstall</button></div></div>'), kx = /* @__PURE__ */ W('<div class="settings-apps"></div>'), Sx = /* @__PURE__ */ W('<p class="settings-apps-empty">No installed applications yet.</p>'), xx = /* @__PURE__ */ W('<p class="settings-inline-note" id="disk-note"> </p>'), Ax = /* @__PURE__ */ W('<div class="settings-app"><aside class="settings-sidebar"><b>Settings</b> <!></aside> <div class="settings-page"><section class="settings-account" id="settings-account"><h2>Account</h2> <div class="settings-account-row"><span class="settings-account-avatar" aria-hidden="true"><!></span> <div class="settings-account-info"><b> </b></div> <button type="button" class="settings-signin" data-action="signin"> </button></div> <div class="settings-picture-actions"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden=""/> <button type="button" class="settings-picture-button"> </button> <!></div> <!> <label class="setting-check"><span><b>Login screen when HummingOS opens</b></span> <input id="lock-on-open" type="checkbox"/></label> <label class="setting-check settings-select-row"><span><b>Automatic locking</b></span> <select id="auto-lock-minutes"></select></label></section> <section id="settings-appearance"><h2>Appearance</h2> <div class="theme-grid"></div> <label class="setting-range"><span><b>Accent color</b></span> <input type="color" id="accent-color"/></label> <label class="setting-check settings-select-row"><span><b>Text size</b></span> <select id="font-scale"><option>Small (90%)</option><option>Normal (100%)</option><option>Large (110%)</option><option>Extra large (120%)</option></select></label> <label class="setting-check settings-select-row"><span><b>Desktop zoom</b></span> <select id="zoom-level"><option>75%</option><option>80%</option><option>90%</option><option>100%</option><option>110%</option><option>125%</option><option>150%</option></select></label> <label class="setting-check"><span><b>Hummingbird app icons</b></span> <input id="hummingbird-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Monochrome app icons</b></span> <input id="monochrome-icons" type="checkbox"/></label> <label class="setting-range"><span><b>App corner roundness</b></span> <input id="app-corner-radius" type="range" min="0" max="16" step="1"/> <output id="app-corner-radius-value"> </output></label> <label class="setting-check"><span><b>Animations</b></span> <input id="animations" type="checkbox"/></label></section> <section id="settings-background"><h2>Desktop background</h2> <div class="wall-grid"></div> <div class="wall-apply-row"><span> </span> <button type="button" data-wall-apply="">Apply</button></div></section> <section id="settings-taskbar"><h2>Home taskbar</h2> <div class="theme-grid taskbar-mode-grid"><button type="button" data-taskbar-mode="docked"><i class="swatch docked"></i>Docked</button> <button type="button" data-taskbar-mode="floating"><i class="swatch floating"></i>Floating island</button></div> <label class="setting-check"><span><b>Liquid glass</b></span> <input id="taskbar-liquid-glass" type="checkbox"/></label> <label class="setting-check"><span><b>Automatically hide Home taskbar</b></span> <input id="taskbar-autohide" type="checkbox"/></label> <label class="setting-range"><span><b>Taskbar transparency</b></span> <input id="taskbar-transparency" type="range" min="0" max="90" step="1"/> <output id="taskbar-transparency-value"> </output></label> <label class="setting-check settings-select-row"><span><b>Icon size</b></span> <select id="taskbar-icon-size"><option>Small</option><option>Normal</option><option>Large</option></select></label> <label class="setting-check"><span><b>Show seconds in clock</b></span> <input id="taskbar-show-seconds" type="checkbox"/></label> <label class="setting-check"><span><b>24-hour clock</b></span> <input id="clock-24h" type="checkbox"/></label></section> <section id="settings-desktop"><h2>Desktop</h2> <label class="setting-check"><span><b>Show desktop icons</b></span> <input id="show-desktop-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Reduce motion</b></span> <input id="reduce-motion" type="checkbox"/></label> <div class="settings-action-row"><button type="button" class="settings-startup">Reset desktop settings</button></div></section> <section id="settings-browser"><h2>Browser opening</h2> <label class="field"><b>Open Browser in</b> <select id="browser-open-mode"><option>Normal page</option><option>about:blank</option><option>blob:</option></select></label> <label class="setting-check"><span><b>Automatically use this opening mode</b></span> <input id="browser-auto-open" type="checkbox"/></label></section> <section id="settings-applications"><h2>Applications</h2> <div class="settings-app-actions"><input type="file" accept=".hmng,application/x-hummingos-package" hidden=""/> <input type="file" accept=".html,.htm,text/html" hidden=""/> <button type="button" class="settings-startup">Install .hmng package</button> <button type="button" class="settings-startup">Import HTML app</button></div> <!> <!></section> <section id="settings-files"><h2>Files &amp; disk</h2> <label class="setting-range"><span><b>Disk size</b></span> <input id="disk-size" type="number" min="1" max="1024" step="1"/> <output>GB</output></label> <div class="settings-action-row"><button type="button" class="settings-startup" id="disk-apply"> </button> <button type="button" class="settings-startup">Refresh storage</button></div> <!> <div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small></div> <div class="settings-action-row"><button type="button" class="settings-startup settings-logout">Clear browser data</button></div></section> <section id="settings-network"><h2>Network</h2> <dl class="settings-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Origin</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div></dl></section> <section id="settings-about"><h2>About this desktop</h2> <div class="settings-action-row"><button type="button" data-action="logout" class="settings-startup settings-logout" title="Lock HummingOS and return to the login screen">Log out / Lock screen</button> <button type="button" data-action="startup" class="settings-startup">Return to startup</button></div></section></div></div>');
function Ex(e, t) {
  ht(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ U(null);
  const i = /* @__PURE__ */ be(() => l(n) ?? r().prefs.wallpaper);
  let s = /* @__PURE__ */ U($e({})), a, o, c, u = /* @__PURE__ */ U(""), f = /* @__PURE__ */ U(!1), d = /* @__PURE__ */ U(null), h = /* @__PURE__ */ U(!1), p = /* @__PURE__ */ U(null), m = /* @__PURE__ */ U(10), w = /* @__PURE__ */ U(!1), g = /* @__PURE__ */ U(""), k = /* @__PURE__ */ U("#2f7fb8"), A, b = /* @__PURE__ */ U("account");
  const S = [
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
  function y(H) {
    _(b, H, !0);
    const Y = document.getElementById("settings-" + H);
    if (!Y || !A) return;
    const he = A.scrollTop + Y.getBoundingClientRect().top - A.getBoundingClientRect().top - 8;
    A.scrollTo({
      top: Math.max(0, he),
      behavior: r().prefs.reduceMotion || !r().prefs.animations ? "auto" : "smooth"
    });
  }
  function O() {
    if (!A) return;
    const H = A.getBoundingClientRect().top;
    let Y = S[0];
    for (const he of S) {
      const ye = document.getElementById("settings-" + he);
      ye && ye.getBoundingClientRect().top - H <= 30 && (Y = he);
    }
    Y !== l(b) && _(b, Y, !0);
  }
  const E = /* @__PURE__ */ be(() => r().activeAccount), L = /* @__PURE__ */ be(() => r().apps.filter((H) => H.source !== "builtin")), z = /* @__PURE__ */ be(() => !l(d)?.quota || !l(d)?.usage ? 0 : Math.min(100, Math.round(l(d).usage / l(d).quota * 1e3) / 10));
  function $(H) {
    const Y = Number(H) || 0;
    return Y < 1024 ? Y + " B" : Y < 1048576 ? (Y / 1024).toFixed(1) + " KB" : Y < 1073741824 ? (Y / 1048576).toFixed(1) + " MB" : (Y / 1073741824).toFixed(2) + " GB";
  }
  async function q(H, Y) {
    if (l(s)[H]) return;
    const he = kl.get(H);
    if (he) {
      _(s, {
        ...l(s),
        [H]: he
      }, !0);
      return;
    }
    const ye = hp(H);
    if (ye)
      try {
        if (typeof createImageBitmap == "function") {
          const St = await fetch(`./assets/wallpapers/${Y}`, { cache: "force-cache" });
          if (!St.ok) throw new Error("HTTP " + St.status);
          const Ar = await St.blob(), hr = await createImageBitmap(Ar, {
            resizeWidth: 360,
            resizeHeight: 204,
            resizeQuality: "low"
          }), sr = document.createElement("canvas");
          sr.width = hr.width, sr.height = hr.height;
          const Er = sr.getContext("2d", { alpha: !1 });
          if (Er) {
            Er.drawImage(hr, 0, 0, sr.width, sr.height), hr.close?.();
            let Kt = await new Promise((ln) => sr.toBlob(ln, "image/webp", 0.58));
            if (Kt || (Kt = await new Promise((ln) => sr.toBlob(ln, "image/jpeg", 0.58))), Kt) {
              const ln = URL.createObjectURL(Kt);
              kl.set(H, ln), _(s, {
                ...l(s),
                [H]: ln
              }, !0);
              return;
            }
          }
          hr.close?.();
        }
        kl.set(H, ye), _(s, {
          ...l(s),
          [H]: ye
        }, !0);
      } catch {
        _(s, {
          ...l(s),
          [H]: ye
        }, !0);
      }
  }
  async function le() {
    try {
      _(d, await r().storage?.storageEstimate?.() || null, !0);
    } catch {
      _(d, null);
    }
    try {
      _(p, await navigator.storage?.persisted?.() ?? null, !0);
    } catch {
    }
    if (!l(g)) {
      const H = Math.max(10, Math.round((l(d)?.quota || 0) / 1073741824 * 10) / 10);
      _(m, r().prefs.virtualDiskGb || H, !0);
    }
  }
  async function ae() {
    _(w, !0), _(g, "");
    const H = Math.max(1, Math.min(1024, Number(l(m)) || 10));
    _(m, H, !0);
    try {
      navigator.storage?.persist && await navigator.storage.persist(), _(p, await navigator.storage?.persisted?.() ?? l(p), !0);
      const Y = r().storage;
      Y?.setSystemMetadata && await Y.setSystemMetadata("virtualDiskGb", H), r().prefs.virtualDiskGb = H, r().savePrefs(), _(d, await r().storage?.storageEstimate?.() || l(d), !0);
      const he = (l(d)?.quota || 0) / 1073741824;
      _(g, `Disk size set to ${H} GB in HummingOS. This browser allows about ${he.toFixed(1)} GB of storage for this site, so the real limit is ${Math.min(H, he).toFixed(1)} GB.`);
    } catch (Y) {
      _(g, Y instanceof Error ? Y.message : String(Y), !0);
    } finally {
      _(w, !1);
    }
  }
  async function B() {
    if (await r().confirm({
      title: "Clear all HummingOS data?",
      message: "This removes files, apps, accounts and settings stored in this browser.",
      confirmLabel: "Clear data",
      danger: !0
    }))
      try {
        if (navigator.storage?.getDirectory) {
          const H = await navigator.storage.getDirectory();
          for await (const [Y] of H.entries()) try {
            await H.removeEntry(Y, { recursive: !0 });
          } catch {
          }
        }
        r().showToast("Browser data cleared. Reload to start fresh.");
      } catch (H) {
        r().showToast(H instanceof Error ? H.message : String(H), "error");
      }
  }
  er(() => {
    let H = !1;
    return (async () => {
      for (const Y of Qs) {
        if (H) return;
        Y.file && await q(Y.id, Y.file);
      }
    })(), le(), (async () => {
      try {
        const Y = r().storage, he = Number(await Y?.getSystemMetadata?.("virtualDiskGb", 0));
        he > 0 ? _(m, he, !0) : _(m, r().prefs.virtualDiskGb || l(m), !0), _(k, r().prefs.accentColor || "#2f7fb8", !0);
      } catch {
      }
    })(), () => {
      H = !0;
    };
  });
  function ee() {
    r().setWallpaper(l(i)), r().showToast("Desktop background applied");
  }
  async function te(H) {
    const Y = H.currentTarget, he = Y.files?.[0];
    if (Y.value = "", !(!he || !l(E))) {
      _(u, ""), _(f, !0);
      try {
        await r().updateAvatar(l(E).id, he);
      } catch (ye) {
        _(u, ye instanceof Error ? ye.message : String(ye), !0);
      } finally {
        _(f, !1);
      }
    }
  }
  async function ge() {
    if (l(E)) {
      _(u, "");
      try {
        await r().removeAvatar(l(E).id);
      } catch (H) {
        _(u, H instanceof Error ? H.message : String(H), !0);
      }
    }
  }
  async function Ee(H) {
    const Y = H.currentTarget, he = Y.files?.[0];
    if (Y.value = "", !!he) {
      _(h, !0);
      try {
        const ye = new Uint8Array(await he.arrayBuffer());
        await r().promptInstallHmng(ye, he.name);
      } catch (ye) {
        r().showToast(ye instanceof Error ? ye.message : String(ye), "error");
      } finally {
        _(h, !1);
      }
    }
  }
  async function Oe(H) {
    const Y = H.currentTarget, he = Y.files?.[0];
    if (Y.value = "", !!he)
      try {
        if (he.size > 4194304) throw new Error("HTML apps up to 4 MB can be imported here. Use an HMNG package for larger apps.");
        const ye = await he.text();
        await r().installHtmlText(ye, he.name);
      } catch (ye) {
        r().showToast(ye instanceof Error ? ye.message : String(ye), "error");
      }
  }
  function Z(H, Y) {
    const he = H.grantedPermissions || [], ye = he.includes(Y) ? he.filter((St) => St !== Y) : [...he, Y];
    r().setAppPermissions(H.id, ye);
  }
  function K(H) {
    return H.runtime === "hmng" ? "HMNG executable" : "HTML application";
  }
  function se(H) {
    r().prefs.taskbarTransparency = Math.max(0, Math.min(90, Number(H) || 0));
  }
  function ue(H) {
    r().prefs.appCornerRadius = Math.max(0, Math.min(16, Math.round(Number(H) || 0)));
  }
  var Ie = Ax(), ce = I(Ie), xe = v(I(ce), 2);
  qe(xe, 17, () => S, qi, (H, Y) => {
    var he = ox();
    let ye;
    var St = R(he, !0);
    V(() => {
      X(he, "data-settings-jump", l(Y)), ye = Ue(he, 1, "", null, ye, { active: l(b) === l(Y) }), F(St, l(Y) === "account" ? "Account" : l(Y) === "appearance" ? "Appearance" : l(Y) === "background" ? "Desktop background" : l(Y) === "taskbar" ? "Home taskbar" : l(Y) === "desktop" ? "Desktop" : l(Y) === "browser" ? "Browser opening" : l(Y) === "applications" ? "Applications" : l(Y) === "files" ? "Files & disk" : l(Y) === "network" ? "Network" : "About");
    }), C("click", he, () => y(l(Y))), D(H, he);
  }), x(ce);
  var Te = v(ce, 2), De = I(Te), Ve = v(I(De), 2), Ye = I(Ve), mt = I(Ye), Pe = (H) => {
    var Y = lx();
    V(() => X(Y, "src", r().avatar)), D(H, Y);
  }, Re = (H) => {
    var Y = Pr();
    V((he) => F(Y, he), [() => Gs(r().displayName)]), D(H, Y);
  };
  fe(mt, (H) => {
    r().avatar ? H(Pe) : H(Re, -1);
  }), x(Ye);
  var vt = v(Ye, 2), wt = I(vt), et = R(wt, !0);
  x(vt);
  var de = v(vt, 2), N = R(de, !0);
  x(Ve);
  var J = v(Ve, 2), Ae = I(J);
  it(Ae, (H) => a = H, () => a);
  var P = v(Ae, 2), re = R(P, !0), we = v(P, 2), ke = (H) => {
    var Y = cx();
    V(() => Y.disabled = l(f)), C("click", Y, ge), D(H, Y);
  };
  fe(we, (H) => {
    l(E)?.avatar && H(ke);
  }), x(J);
  var We = v(J, 2), Nt = (H) => {
    var Y = ux(), he = R(Y, !0);
    V(() => F(he, l(u))), D(H, Y);
  };
  fe(We, (H) => {
    l(u) && H(Nt);
  });
  var Wt = v(We, 2), rr = v(I(Wt), 2);
  Je(rr), x(Wt);
  var $t = v(Wt, 2), Ke = v(I($t), 2);
  qe(Ke, 21, () => H1, (H) => H.value, (H, Y) => {
    var he = fx(), ye = R(he, !0), St = {};
    V((Ar) => {
      F(ye, l(Y).label), St !== (St = Ar) && (he.value = (he.__value = St) ?? "");
    }, [() => String(l(Y).value)]), D(H, he);
  }), x(Ke);
  var tt;
  Ms(Ke), x($t), x(De);
  var Q = v(De, 2), Se = v(I(Q), 2);
  qe(Se, 21, () => dp, (H) => H.id, (H, Y) => {
    var he = dx(), ye = I(he), St = v(ye, 1, !0);
    x(he), V(() => {
      Ue(he, 1, Zt(r().prefs.theme === l(Y).id ? "selected" : "")), X(he, "data-theme-choice", l(Y).id), Ue(ye, 1, `swatch ${l(Y).id ?? ""}`), F(St, l(Y).label);
    }), C("click", he, () => r().setTheme(l(Y).id)), D(H, he);
  }), x(Se);
  var rt = v(Se, 2), zt = v(I(rt), 2);
  Je(zt), x(rt);
  var At = v(rt, 2), Ze = v(I(At), 2), nr = I(Ze);
  nr.value = nr.__value = "90";
  var rn = v(nr);
  rn.value = rn.__value = "100";
  var nn = v(rn);
  nn.value = nn.__value = "110";
  var _n = v(nn);
  _n.value = _n.__value = "120", x(Ze);
  var yn;
  Ms(Ze), x(At);
  var ns = v(At, 2), sn = v(I(ns), 2), Ei = I(sn);
  Ei.value = Ei.__value = "75";
  var Ii = v(Ei);
  Ii.value = Ii.__value = "80";
  var is = v(Ii);
  is.value = is.__value = "90";
  var Ti = v(is);
  Ti.value = Ti.__value = "100";
  var ss = v(Ti);
  ss.value = ss.__value = "110";
  var Oi = v(ss);
  Oi.value = Oi.__value = "125";
  var ba = v(Oi);
  ba.value = ba.__value = "150", x(sn);
  var kn;
  Ms(sn), x(ns);
  var Xn = v(ns, 2), Pi = v(I(Xn), 2);
  Je(Pi), x(Xn);
  var an = v(Xn, 2), Mi = v(I(an), 2);
  Je(Mi), x(an);
  var as = v(an, 2), Qn = v(I(as), 2);
  Je(Qn);
  var Zo = v(Qn, 2), _a = R(Zo);
  x(as);
  var os = v(as, 2), Ni = v(I(os), 2);
  Je(Ni), x(os), x(Q);
  var zi = v(Q, 2), ls = v(I(zi), 2);
  qe(ls, 21, () => Qs, (H) => H.id, (H, Y) => {
    var he = mx(), ye = I(he), St = (Er) => {
      var Kt = hx();
      V(() => {
        X(Kt, "src", l(s)[l(Y).id] || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="), X(Kt, "data-wallpaper-preview", l(Y).id);
      }), D(Er, Kt);
    }, Ar = (Er) => {
      var Kt = px();
      V(() => X(Kt, "data-wallpaper-preview", l(Y).id)), D(Er, Kt);
    };
    fe(ye, (Er) => {
      l(Y).file ? Er(St) : Er(Ar, -1);
    });
    var hr = v(ye, 2), sr = R(hr, !0);
    x(he), V(() => {
      Ue(he, 1, Zt(l(i) === l(Y).id ? "selected" : "")), X(he, "data-wall-choice", l(Y).id), F(sr, l(Y).label);
    }), C("click", he, () => {
      _(n, l(Y).id, !0);
    }), D(H, he);
  }), x(ls);
  var ya = v(ls, 2), cs = I(ya), us = R(cs, !0), ka = v(cs, 2);
  x(ya), x(zi);
  var fs = v(zi, 2), ds = v(I(fs), 2), hs = I(ds), Sa = v(hs, 2);
  x(ds);
  var ps = v(ds, 2), ms = v(I(ps), 2);
  Je(ms), x(ps);
  var vs = v(ps, 2), ei = v(I(vs), 2);
  Je(ei), x(vs);
  var Ci = v(vs, 2), ti = v(I(Ci), 2);
  Je(ti);
  var qo = v(ti, 2), Go = R(qo);
  x(Ci);
  var gs = v(Ci, 2), kr = v(I(gs), 2), ri = I(kr);
  ri.value = ri.__value = "small";
  var ws = v(ri);
  ws.value = ws.__value = "normal";
  var xa = v(ws);
  xa.value = xa.__value = "large", x(kr);
  var Di;
  Ms(kr), x(gs);
  var bs = v(gs, 2), _s = v(I(bs), 2);
  Je(_s), x(bs);
  var Aa = v(bs, 2), ys = v(I(Aa), 2);
  Je(ys), x(Aa), x(fs);
  var ks = v(fs, 2), Ss = v(I(ks), 2), xs = v(I(Ss), 2);
  Je(xs), x(Ss);
  var T = v(Ss, 2), M = v(I(T), 2);
  Je(M), x(T);
  var j = v(T, 2), ne = R(j);
  x(ks);
  var pe = v(ks, 2), ve = v(I(pe), 2), me = v(I(ve), 2), He = I(me);
  He.value = He.__value = "normal";
  var ze = v(He);
  ze.value = ze.__value = "about:blank";
  var Ne = v(ze);
  Ne.value = Ne.__value = "blob", x(me);
  var nt;
  Ms(me), x(ve);
  var Tt = v(ve, 2), st = v(I(Tt), 2);
  Je(st), x(Tt), x(pe);
  var bt = v(pe, 2), ut = v(I(bt), 2), at = I(ut);
  it(at, (H) => o = H, () => o);
  var Ft = v(at, 2);
  it(Ft, (H) => c = H, () => c);
  var Sr = v(Ft, 2), ir = v(Sr, 2);
  x(ut);
  var Sn = v(ut, 2), ni = (H) => {
    var Y = vx(), he = I(Y), ye = R(he), St = v(he, 2), Ar = R(St, !0), hr = v(St, 2);
    x(Y), V((sr) => {
      jn(ye, `width:${l(z)}%`), F(Ar, sr);
    }, [() => l(d)?.quota ? `${$(l(d).usage)} used of ${$(l(d).quota)}` : "Storage usage is not available."]), C("click", hr, () => {
      le();
    }), D(H, Y);
  };
  fe(Sn, (H) => {
    r().storage?.storageEstimate && H(ni);
  });
  var As = v(Sn, 2), Vo = (H) => {
    var Y = kx();
    qe(Y, 21, () => l(L), (he) => he.id, (he, ye) => {
      var St = yx(), Ar = I(St), hr = I(Ar), sr = (pr) => {
        var Ir = gx(), Ts = I(Ir);
        Si(Ts, {
          get app() {
            return l(ye);
          },
          get hummingbird() {
            return r().prefs.hummingbirdIcons;
          }
        }), x(Ir), D(pr, Ir);
      }, Er = /* @__PURE__ */ be(() => bo(l(ye)));
      fe(hr, (pr) => {
        l(Er) && pr(sr);
      });
      var Kt = v(hr, 2), ln = I(Kt), Fp = R(ln, !0), Hp = v(ln, 2), $p = R(Hp);
      x(Kt), x(Ar);
      var mu = v(Ar, 2), jp = (pr) => {
        var Ir = bx();
        qe(Ir, 20, () => l(ye).permissions, (Ts) => Ts, (Ts, Os) => {
          var Ta = wx(), Oa = I(Ta);
          Je(Oa);
          var Up = v(Oa, 2), Zp = R(Up, !0);
          x(Ta), V((qp, Gp, Vp) => {
            X(Ta, "title", qp), ar(Oa, Gp), F(Zp, Vp);
          }, [
            () => tc(Os)?.description || "",
            () => (l(ye).grantedPermissions || []).includes(Os),
            () => tc(Os)?.title || Os
          ]), C("change", Oa, () => Z(l(ye), Os)), D(Ts, Ta);
        }), x(Ir), D(pr, Ir);
      }, Bp = (pr) => {
        var Ir = _x();
        D(pr, Ir);
      };
      fe(mu, (pr) => {
        l(ye).permissions.length ? pr(jp) : pr(Bp, -1);
      });
      var vu = v(mu, 2), gu = I(vu), Wp = v(gu, 2);
      x(vu), x(St), V((pr, Ir) => {
        F(Fp, l(ye).name), F($p, `v${l(ye).version ?? ""} · ${pr ?? ""} · ${Ir ?? ""}${l(ye).signed ? " · signed" : ""}`);
      }, [() => K(l(ye)), () => l(ye).source === "custom" ? "HTML/custom app" : l(ye).packageSize ? $(l(ye).packageSize) : "installed"]), C("click", gu, () => r().openApp(l(ye).id)), C("click", Wp, () => {
        r().uninstallApp(l(ye).id);
      }), D(he, St);
    }), x(Y), D(H, Y);
  }, Ea = (H) => {
    var Y = Sx();
    D(H, Y);
  };
  fe(As, (H) => {
    l(L).length ? H(Vo) : H(Ea, -1);
  }), x(bt);
  var ii = v(bt, 2), Es = v(I(ii), 2), Li = v(I(Es), 2);
  Je(Li), vn(2), x(Es);
  var Is = v(Es, 2), Ri = I(Is), ft = R(Ri, !0), lt = v(Ri, 2);
  x(Is);
  var xr = v(Is, 2), si = (H) => {
    var Y = xx(), he = R(Y, !0);
    V(() => F(he, l(g))), D(H, Y);
  };
  fe(xr, (H) => {
    l(g) && H(si);
  });
  var on = v(xr, 2), Ia = I(on), ai = R(Ia), Ko = v(Ia, 2), xp = R(Ko);
  x(on);
  var Ap = v(on, 2), Ep = R(Ap);
  x(ii);
  var Jo = v(ii, 2), uu = v(I(Jo), 2), Yo = I(uu), Ip = v(I(Yo)), Tp = R(Ip, !0);
  x(Yo);
  var Xo = v(Yo, 2), Op = v(I(Xo)), Pp = R(Op, !0);
  x(Xo);
  var Qo = v(Xo, 2), Mp = v(I(Qo)), Np = R(Mp, !0);
  x(Qo);
  var el = v(Qo, 2), zp = v(I(el)), Cp = R(zp, !0);
  x(el);
  var fu = v(el, 2), Dp = v(I(fu)), Lp = R(Dp, !0);
  x(fu), x(uu), x(Jo);
  var du = v(Jo, 2), hu = v(I(du), 2), pu = I(hu), Rp = v(pu, 2);
  x(hu), x(du), x(Te), it(Te, (H) => A = H, () => A), x(Ie), V((H, Y, he, ye) => {
    F(et, r().displayName), F(N, l(E) ? "Switch account" : "Sign in"), P.disabled = !l(E) || l(f), F(re, l(f) ? "Saving picture…" : l(E)?.avatar ? "Change picture" : "Choose profile picture"), ar(rr, r().prefs.lockOnOpen), tt !== (tt = H) && (Ke.value = (Ke.__value = tt) ?? "", Fi(Ke, tt)), Ls(zt, l(k)), yn !== (yn = Y) && (Ze.value = (Ze.__value = yn) ?? "", Fi(Ze, yn)), kn !== (kn = he) && (sn.value = (sn.__value = kn) ?? "", Fi(sn, kn)), ar(Pi, r().prefs.hummingbirdIcons), ar(Mi, r().prefs.monochromeIcons), Ls(Qn, r().prefs.appCornerRadius), F(_a, `${r().prefs.appCornerRadius ?? ""}px`), ar(Ni, r().prefs.animations), F(us, l(i) === r().prefs.wallpaper ? "Current background" : "Background selected — not applied yet"), ka.disabled = l(i) === r().prefs.wallpaper, Ue(hs, 1, Zt(r().prefs.taskbarMode === "docked" ? "selected" : "")), Ue(Sa, 1, Zt(r().prefs.taskbarMode === "floating" ? "selected" : "")), ar(ms, r().prefs.taskbarLiquidGlass), ar(ei, r().prefs.taskbarAutoHide), Ls(ti, r().prefs.taskbarTransparency), F(Go, `${r().prefs.taskbarTransparency ?? ""}%`), Di !== (Di = r().prefs.taskbarIconSize) && (kr.value = (kr.__value = Di) ?? "", Fi(kr, Di)), ar(_s, r().prefs.taskbarShowSeconds), ar(ys, r().prefs.clock24Hour), ar(xs, r().prefs.showDesktopIcons), ar(M, r().prefs.reduceMotion), nt !== (nt = r().prefs.browserOpenMode) && (me.value = (me.__value = nt) ?? "", Fi(me, nt)), ar(st, r().prefs.browserAutoOpenMode), Sr.disabled = l(h), ir.disabled = l(h), Ls(Li, l(m)), Ri.disabled = l(w), F(ft, l(w) ? "Applying…" : "Set disk size"), jn(ai, `width:${l(z)}%`), F(xp, `${ye ?? ""} · ${r().storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"}${l(p) === null ? "" : l(p) ? " · persistent" : " · best effort"}`), F(Tp, r().networkInfo.protocol), F(Pp, r().networkInfo.host || "Local file"), F(Np, r().networkInfo.origin), F(Cp, r().networkInfo.proxy), F(Lp, r().networkInfo.webSocket);
  }, [
    () => String(r().prefs.autoLockMinutes),
    () => String(r().prefs.fontScale),
    () => String(r().prefs.zoomLevel),
    () => l(d)?.quota ? `${$(l(d).usage)} used of ${$(l(d).quota)} available (${l(z)}%)` : "Storage usage is not available in this browser."
  ]), qt("scroll", Te, O), C("click", de, () => r().openSignInPrompt()), C("change", Ae, te), C("click", P, () => a?.click()), C("change", rr, (H) => r().setLockOnOpen(H.currentTarget.checked)), C("change", Ke, (H) => r().setAutoLockMinutes(Number(H.currentTarget.value))), C("input", zt, (H) => {
    _(k, H.currentTarget.value, !0), r().setPref("accentColor", l(k));
  }), C("change", Ze, (H) => r().setPref("fontScale", Number(H.currentTarget.value))), C("change", sn, (H) => r().setZoomLevel(Number(H.currentTarget.value))), C("change", Pi, (H) => r().setPref("hummingbirdIcons", H.currentTarget.checked)), C("change", Mi, (H) => r().setPref("monochromeIcons", H.currentTarget.checked)), C("input", Qn, (H) => ue(Number(H.currentTarget.value))), C("change", Qn, () => r().savePrefs()), C("change", Ni, (H) => r().setPref("animations", H.currentTarget.checked)), C("click", ka, ee), C("click", hs, () => r().setPref("taskbarMode", "docked")), C("click", Sa, () => r().setPref("taskbarMode", "floating")), C("change", ms, (H) => r().setPref("taskbarLiquidGlass", H.currentTarget.checked)), C("change", ei, (H) => r().setPref("taskbarAutoHide", H.currentTarget.checked)), C("input", ti, (H) => se(Number(H.currentTarget.value))), C("change", ti, () => r().savePrefs()), C("change", kr, (H) => r().setPref("taskbarIconSize", H.currentTarget.value)), C("change", _s, (H) => r().setPref("taskbarShowSeconds", H.currentTarget.checked)), C("change", ys, (H) => r().setPref("clock24Hour", H.currentTarget.checked)), C("change", xs, (H) => r().setPref("showDesktopIcons", H.currentTarget.checked)), C("change", M, (H) => r().setReduceMotion(H.currentTarget.checked)), C("click", ne, () => {
    r().resetPrefs(), _(k, r().prefs.accentColor, !0), r().showToast("Desktop settings reset");
  }), C("change", me, (H) => {
    r().prefs.browserOpenMode = H.currentTarget.value, r().savePrefs();
  }), C("change", st, (H) => {
    r().prefs.browserAutoOpenMode = H.currentTarget.checked, r().savePrefs();
  }), C("change", at, Ee), C("change", Ft, Oe), C("click", Sr, () => o?.click()), C("click", ir, () => c?.click()), C("input", Li, (H) => {
    _(m, Number(H.currentTarget.value) || 10, !0);
  }), C("click", Ri, ae), C("click", lt, () => {
    le();
  }), C("click", Ep, () => {
    B();
  }), C("click", pu, () => r().logout()), C("click", Rp, () => r().returnToStartup()), D(e, Ie), pt();
}
Rt([
  "click",
  "change",
  "input"
]);
var Ix = /* @__PURE__ */ W('<div class="about-app"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/> <h2>HummingOS</h2> <dl><div><dt>Environment</dt><dd>JavaScript only</dd></div> <div><dt>Platform</dt><dd> </dd></div> <div><dt>Storage</dt><dd> </dd></div> <div><dt>Desktop</dt><dd>HummingOS shell (Svelte 5)</dd></div> <div><dt>Applications</dt><dd> </dd></div> <div><dt>Executables</dt><dd>HMNG packages · HTML apps</dd></div></dl> <p class="about-credit">Original code and materials by humming[bird]Tech. Used and modified under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p></div>');
function Tx(e, t) {
  ht(t, !0);
  var r = Ix(), n = v(I(r), 4), i = v(I(n), 2), s = v(I(i)), a = R(s);
  x(i);
  var o = v(i, 2), c = v(I(o)), u = R(c, !0);
  x(o);
  var f = v(o, 4), d = v(I(f)), h = R(d);
  x(f), vn(2), x(n), vn(2), x(r), V(() => {
    F(a, `HummingOS ${t.controller.version ?? ""}`), F(u, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), F(h, `${t.controller.apps.length ?? ""} registered`);
  }), D(e, r), pt();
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
], Ox = [...rs], Px = [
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
], Mx = [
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
], Nx = [
  ...rs,
  5,
  4,
  1,
  3,
  1,
  1
], zx = [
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
], Cx = [
  0,
  97,
  115,
  109,
  13,
  0,
  1,
  0
], Dx = [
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
var Sl = null;
function vp(e = !1) {
  if (Sl && !e) return Sl;
  const t = typeof WebAssembly < "u", r = typeof SharedArrayBuffer < "u", n = typeof globalThis < "u" && globalThis.crossOriginIsolated === !0, i = {
    core: t && li(Ox),
    gc: t && li(Mx),
    simd: t && li(Px),
    threads: t && r && n && li(Nx),
    exceptions: t && li(zx),
    componentModel: t && li(Cx),
    memory64: t && li(Dx),
    crossOriginIsolated: n
  };
  return Sl = i, i;
}
function Lx(e, t) {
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
    throw new ie("HMNG_CAPABILITY", "No entry variant matches the capabilities of this browser.");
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
  throw new ie("HMNG_MANIFEST_INVALID", "The manifest does not define an entry point.");
}
var xl = {
  wasm: "core",
  "wasm-gc": "gc",
  "wasm-simd": "simd",
  "wasm-threads": "threads",
  "wasm-exceptions": "exceptions",
  "wasm-component": "componentModel"
}, Rx = /* @__PURE__ */ new Set([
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
function Fx(e, t) {
  if (e.requiredRuntimes?.length) return e.requiredRuntimes;
  const r = /* @__PURE__ */ new Set();
  if (e.entry.html && r.add("html"), (e.entry.module || e.entry.worker) && r.add("esm"), e.entry.worker && r.add("worker"), e.entry.variant) for (const n of Object.values(e.entry.variant))
    n.html && r.add("html"), n.module && r.add("esm");
  for (const n of t?.modules || [])
    n.type.startsWith("wasm") && r.add("wasm"), (n.type === "wasm-gc" || n.type === "wasmgc") && r.add("wasm-gc"), n.type === "wasm-component" && r.add("wasm-component"), n.type === "webcomponent" && r.add("webcomponents");
  return Array.from(r);
}
function Hx(e, t, r) {
  const n = [], i = [], s = !!(e.entry.variant && (e.entry.variant.default || e.entry.variant["no-wasm-gc"]));
  e.compatibility?.minRuntime && S0("1.0.0", e.compatibility.minRuntime) < 0 && (n.push("runtime"), i.push(`This application needs HummingOS runtime ${e.compatibility.minRuntime} or newer.`));
  for (const o of Fx(e, r)) {
    if (o in xl) {
      if (!t[xl[o]]) {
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
    Rx.has(o) || (n.push(o), i.push(`This application needs the "${o}" runtime, which this version of HummingOS does not support.`));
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
      u && (t[xl[c]] || n.includes(c) || (s ? i.push(`${f} is not available in this browser; the fallback build will be used.`) : (n.push(c), i.push(`This application needs ${f}, which this browser does not support.`))));
  }
  return {
    ok: n.length === 0,
    missing: n,
    messages: i
  };
}
var $x = [
  "app/",
  "index/",
  "META-INF/"
], jx = /* @__PURE__ */ new Set([
  "mimetype",
  "hmng.json",
  "integrity.json"
]);
function $f(e) {
  let t = String(e || "").replace(/\\/g, "/");
  for (; t.startsWith("./"); ) t = t.slice(2);
  return t = t.replace(/^\/+/, ""), !t || jx.has(t) || $x.some((r) => t.startsWith(r)) ? t : "app/" + t;
}
var gp = `:root{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="light"]{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="dark"]{color-scheme:dark;--hummingos-bg:#1b2128;--hummingos-surface:#202730;--hummingos-surface-2:#252c35;--hummingos-text:#e7edf3;--hummingos-muted:#a9b5c0;--hummingos-border:#3a4652;--hummingos-accent:#5b9fd4;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#00000066}
html{background-color:var(--hummingos-bg);color:var(--hummingos-text)}`;
function gi(e) {
  const t = (typeof e == "string" ? e : e && typeof e == "object" && "theme" in e ? String(e.theme ?? "") : "").trim().toLowerCase();
  return t === "night" || t === "graphite" || t === "forest" || t === "dark" ? "dark" : "light";
}
function So(e) {
  return gi(e) === "dark" ? "#1b2128" : "#f4f7fb";
}
var Bx = `(function () {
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
function Wx(e, t) {
  const r = gi(t), n = `<style id="hummingos-theme">${gp}</style><script data-hummingos-theme-bootstrap>window.__HUMMINGOS_THEME__=${JSON.stringify(r)};${Bx}<\/script>`, i = String(e ?? ""), s = /<head\b[^>]*>/i.exec(i);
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
var Ux = 33554432;
function Zx(e, t) {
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
async function qx(e, t) {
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
function Gx(e) {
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
    if (!s.has(m)) throw new ie("HMNG_PERMISSION_DENIED", `Permission "${m}" is not granted to "${e.app.name}". Enable it in HummingOS application settings.`);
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
        const g = Math.max(160, Math.min(8192, Math.round(Number(w.width) || 0))), k = Math.max(160, Math.min(8192, Math.round(Number(w.height) || 0)));
        if (!Number.isFinite(g) || !Number.isFinite(k) || g <= 0 || k <= 0) throw new ie("HMNG_BAD_REQUEST", "Window size must be a positive number.");
        return t.window.resize(g, k), !0;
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
        const k = g instanceof Uint8Array ? g : new Uint8Array(g);
        return { data: ua(k) };
      }
      case "fs.writeFile": {
        f("storage");
        const g = String(w.path ?? ""), k = w.data === void 0 || w.data === null ? "" : String(w.data), A = w.encoding === "base64" ? go(k) : k;
        return await t.files.write(g, A), !0;
      }
      case "fs.list":
        return f("storage"), { entries: await t.files.list(w.prefix ? String(w.prefix) : void 0) };
      case "fs.remove":
        return f("storage"), await t.files.remove(String(w.path ?? "")), !0;
      case "downloads.save": {
        f("downloads");
        const g = w.data === void 0 || w.data === null ? "" : String(w.data), k = w.encoding === "base64" ? go(g) : new TextEncoder().encode(g), A = new Blob([k], { type: String(w.mime || "application/octet-stream") });
        return t.download(String(w.name || "download").replace(/[\\/:*?"<>|]/g, "_"), A), !0;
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
        return s.has(g) ? { granted: !0 } : {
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
          throw new ie("HMNG_BAD_REQUEST", "Network requests need an absolute http or https URL.");
        }
        if (g.protocol !== "http:" && g.protocol !== "https:") throw new ie("HMNG_PERMISSION_DENIED", `The "${g.protocol}" URL scheme is not allowed for network requests.`);
        if (r.allowedHosts && r.allowedHosts.length && !Zx(g.hostname, r.allowedHosts)) throw new ie("HMNG_PERMISSION_DENIED", `"${g.hostname}" is not in the allowed host list of this application.`);
        const k = {};
        if (w.headers && typeof w.headers == "object") for (const [y, O] of Object.entries(w.headers)) k[y] = String(O);
        const A = {
          method: String(w.method || "GET").toUpperCase(),
          headers: k,
          body: w.body === null || w.body === void 0 ? null : String(w.body)
        }, b = r.fetch ? await r.fetch(g.href, A) : await qx(g.href, A), S = r.maxFetchBytes || Ux;
        if (b.bytes.byteLength > S) throw new ie("HMNG_BAD_REQUEST", "The network response is too large for a sandboxed application.");
        return {
          ok: b.ok,
          status: b.status,
          statusText: b.statusText,
          url: b.url,
          headers: b.headers,
          body: ua(b.bytes)
        };
      }
      case "dialog.message": {
        const g = String(w.title ?? "").slice(0, 120), k = String(w.text ?? "").slice(0, 2e3);
        return r.dialogMessage ? await r.dialogMessage(g, k) : t.notify(g || e.app.name, k), { ok: !0 };
      }
      default:
        throw new ie("HMNG_BAD_REQUEST", `Unknown HummingOS SDK method: "${m}".`);
    }
  }, h = (m) => {
    if (a) return;
    const w = o();
    if (!w || m.source !== w) return;
    const g = m.data;
    if (!g || typeof g != "object" || g.__hummingos !== !0 || g.token !== i) return;
    const k = g.id, A = String(g.method || ""), b = g.params && typeof g.params == "object" ? g.params : {};
    Promise.resolve().then(() => d(A, b)).then((S) => c({
      __hummingosReply: !0,
      token: i,
      id: k,
      ok: !0,
      result: S === void 0 ? null : S
    }), (S) => c({
      __hummingosReply: !0,
      token: i,
      id: k,
      ok: !1,
      error: {
        message: qd(S),
        code: Ng(S) ? S.code : "HMNG_ERROR"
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
      const m = t.messages.subscribe((w, g) => u("app-message", {
        from: w,
        payload: g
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
function Vx(e) {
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
  return Kx.replace("__HUMMINGOS_CONFIG__", r);
}
var Kx = `(function () {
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
})();`, Jx = /(\b(?:import|export)\s+(?:[^'";]*?\s+from\s+)?)(['"])([^'"\n]+)\2/g, Yx = /(\bimport\s*\(\s*)(['"])([^'"\n]+)\2/g, Xx = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
function lc(e, t, r) {
  const n = (s) => {
    if (!s) return s;
    if (s.startsWith("hmng:/")) return "hmng:/" + (s.slice(6).startsWith("app/") ? s.slice(6) : "app/" + s.slice(6).replace(/^\/+/, ""));
    if (!s.startsWith("./") && !s.startsWith("../") && !s.startsWith("/")) return s;
    const a = s.split("#")[0].split("?")[0], o = Bh(t, a), c = [
      o,
      o + ".js",
      o + ".mjs",
      o + "/index.js"
    ];
    for (const u of c) if (u && r[u]) return "hmng:/" + u;
    return s;
  };
  let i = e.replace(Jx, (s, a, o, c) => {
    const u = n(c);
    return u === c ? s : `${a}${o}${u}${o}`;
  });
  return i = i.replace(Yx, (s, a, o, c) => {
    const u = n(c);
    return u === c ? s : `${a}${o}${u}${o}`;
  }), i;
}
function ta(e, t) {
  return `data:${jo(e)};base64,${ua(t[e])}`;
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
  return i.startsWith("app/") ? s = i : i.startsWith("/") ? s = "app/" + i.replace(/^\/+/, "") : s = Bh(t, i), s && r[s] ? s : null;
}
function cc(e, t, r) {
  return e.replace(Xx, (n, i, s) => {
    const a = ui(s, t, r);
    return a ? `url("${ta(a, r)}")` : n;
  });
}
function Qx(e, t, r) {
  return e.split(",").map((n) => {
    const i = n.trim();
    if (!i) return i;
    const s = i.split(/\s+/), a = ui(s[0], t, r);
    return a && (s[0] = ta(a, r)), s.join(" ");
  }).join(", ");
}
function e2(e, t) {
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
var t2 = `(function () {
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
function wp() {
  const e = globalThis.crypto;
  if (e?.getRandomValues) {
    const t = /* @__PURE__ */ new Uint8Array(16);
    return e.getRandomValues(t), Array.from(t, (r) => r.toString(16).padStart(2, "0")).join("");
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function r2(e, t, r) {
  const n = If(e.name), i = "hmng:/" + r;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${n}</title><style>html,body{margin:0;height:100%;font-family:system-ui,sans-serif}#hmng-root{height:100%}</style></head>
<body data-hmng-entry="${t}"><div id="hmng-root"></div>
<script type="module">import '${If(i)}';<\/script>
</body>
</html>`;
}
function n2(e, t) {
  const r = e.head, n = r.querySelector("meta[charset]");
  let i = n || null;
  const s = n ? n.nextSibling : r.firstChild;
  for (const a of t)
    i ? r.insertBefore(a, i.nextSibling) : r.insertBefore(a, s), i = a;
}
function i2(e, t, r, n) {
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
    const m = p.getAttribute("href") || "", w = ui(m, o, r);
    if (!w) {
      /^(https?:)?\/\//i.test(m) && p.remove();
      continue;
    }
    const g = s.createElement("style"), k = p.getAttribute("media");
    k && g.setAttribute("media", k), g.setAttribute("data-hmng-href", m), g.textContent = cc(Mr(r[w]), w, r), p.replaceWith(g);
  }
  for (const p of Array.from(s.querySelectorAll("style"))) p.textContent = cc(p.textContent || "", o, r);
  for (const p of Array.from(s.querySelectorAll("script"))) {
    const m = p.getAttribute("src");
    if (m) {
      const k = ui(m, o, r);
      if (!k) {
        /^(https?:)?\/\//i.test(m) && p.remove();
        continue;
      }
      const A = String(p.getAttribute("type") || "").toLowerCase(), b = s.createElement("script");
      A === "module" && b.setAttribute("type", "module");
      const S = Mr(r[k]);
      b.textContent = A === "module" || /^(text|application)\/(javascript|ecmascript)/.test(A) || !A ? lc(S, k, r) : S, p.replaceWith(b);
      continue;
    }
    const w = String(p.getAttribute("type") || "").toLowerCase(), g = p.textContent || "";
    (w === "module" || /\bimport\s*[({'"]/.test(g)) && (p.textContent = lc(g, o, r));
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
    const g = ui(w.getAttribute(m) || "", o, r);
    g && w.setAttribute(m, ta(g, r));
  }
  for (const p of Array.from(s.querySelectorAll("link[href]"))) {
    if (String(p.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const m = ui(p.getAttribute("href") || "", o, r);
    m && p.setAttribute("href", ta(m, r));
  }
  for (const p of Array.from(s.querySelectorAll("img[srcset], source[srcset]"))) {
    const m = p.getAttribute("srcset") || "";
    p.setAttribute("srcset", Qx(m, o, r));
  }
  for (const p of Array.from(s.querySelectorAll("use, image"))) for (const m of ["href", "xlink:href"]) {
    const w = p.getAttribute(m);
    if (!w) continue;
    const g = w.indexOf("#"), k = g >= 0 ? w.slice(0, g) : w, A = g >= 0 ? w.slice(g) : "", b = ui(k, o, r);
    b && p.setAttribute(m, ta(b, r) + A);
  }
  const c = s.createElement("meta");
  c.setAttribute("http-equiv", "Content-Security-Policy"), c.setAttribute("content", n.csp);
  const u = s.createElement("script");
  u.setAttribute("type", "application/json"), u.setAttribute("id", "hmng-vfs"), u.textContent = n.payloadJson;
  const f = s.createElement("style");
  f.setAttribute("data-hmng", "theme"), f.textContent = n.themeCss;
  const d = s.createElement("script");
  d.setAttribute("data-hmng", "bootstrap"), d.textContent = t2;
  const h = s.createElement("script");
  return h.setAttribute("data-hmng", "sdk"), h.textContent = n.sdkSource, n2(s, [
    c,
    u,
    f,
    d,
    h
  ]), `<!doctype html>
` + s.documentElement.outerHTML;
}
function s2(e, t, r, n) {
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
      data: cc(Mr(a), s, e),
      mime: o
    } : /\.m?js$/i.test(c) ? i.files[s] = {
      encoding: "text",
      data: lc(Mr(a), s, e),
      mime: "text/javascript"
    } : w0(s) && o !== "application/wasm" ? i.files[s] = {
      encoding: "text",
      data: Mr(a),
      mime: o
    } : i.files[s] = {
      encoding: "base64",
      data: ua(a),
      mime: o
    };
  }
  return i;
}
async function a2(e, t) {
  const r = {};
  for (const [n, i] of Object.entries(e.imports || {})) {
    let s = null;
    if (typeof t == "function" ? s = await t(i) : t && (s = t[i] ?? null), !s) throw new ie("HMNG_UNSUPPORTED_RUNTIME", `This application needs the shared runtime module "${i}" for "${n}", but it is not available.`);
    r[n] = s;
  }
  return r;
}
function cu(e, t) {
  if (!t) return e.slice();
  const r = new Set(e);
  return Array.from(new Set(t.filter((n) => r.has(n))));
}
function bp(e, t, r, n, i, s) {
  const { manifest: a, files: o, entry: c, features: u } = e, f = gi(jf(t.host)), d = s2(o, n, i, f), h = JSON.stringify(d).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  let p;
  c.kind === "html" ? p = Mr(o[c.path] || /* @__PURE__ */ new Uint8Array()) : p = r2(a, c.kind, c.path);
  const m = Vx({
    token: n,
    app: {
      id: a.id,
      name: a.name,
      version: a.version
    },
    permissions: s,
    theme: f,
    wasmFeatures: { ...u }
  }), w = i2(p, c.path, o, {
    manifest: a,
    csp: e2(a, s),
    payloadJson: h,
    sdkSource: m,
    themeCss: gp
  }), g = document.createElement("iframe");
  g.className = "hmng-app-frame", g.title = t.title || a.name || a.id, g.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups allow-downloads"), g.setAttribute("allow", "fullscreen; autoplay; clipboard-read; clipboard-write"), g.dataset.hmngApp = a.id, g.style.cssText = `display:block;width:100%;height:100%;border:0;background:${So(f)};color-scheme:${f}`, t.container.appendChild(g);
  const k = {
    ...t.host,
    app: {
      id: a.id,
      name: a.name,
      version: a.version
    },
    permissions: s,
    theme: () => gi(jf(t.host)),
    onThemeChange: (O) => {
      if (typeof t.host.onThemeChange != "function") return () => {
      };
      const E = t.host.onThemeChange((L) => {
        const z = gi(L);
        try {
          g.style.background = So(z), g.style.colorScheme = z;
        } catch {
        }
        O(z);
      });
      return typeof E == "function" ? E : () => {
      };
    }
  };
  let A;
  try {
    A = Gx({
      iframe: g,
      token: n,
      app: k.app,
      host: k,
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
    throw g.remove(), O;
  }
  const b = (O) => {
    try {
      if (O.source !== g.contentWindow) return;
    } catch {
      return;
    }
    const E = O.data;
    if (!(!E || E.__hummingosRuntime !== !0 || E.token !== n)) {
      if (E.type === "error") {
        const L = String(E.message || "Application error");
        console.error(`[HMNG] ${a.name}: ${L}`), t.onError?.(L);
      }
      if (E.type === "homekey") {
        const L = String(E.phase || "");
        try {
          window.dispatchEvent(new CustomEvent("hummingos-home-key", { detail: {
            phase: L,
            repeat: E.repeat === !0
          } }));
        } catch {
        }
      }
    }
  };
  window.addEventListener("message", b);
  let S = !1;
  const y = {
    iframe: g,
    manifest: a,
    features: u,
    launchTimeMs: Math.round((typeof performance < "u" ? performance.now() : Date.now()) - r),
    signed: e.signed,
    signatureValid: e.signatureValid,
    publisher: e.publisher,
    keyId: e.keyId,
    warnings: e.warnings.slice(),
    contentHash: e.contentHash,
    sendEvent(O, E) {
      A.sendEvent(O, E);
    },
    setPermissions(O) {
      const E = cu(a.permissions, O);
      k.permissions = E, A.setPermissions(E);
    },
    dispose() {
      if (!S) {
        S = !0, window.removeEventListener("message", b), A.dispose();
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
  } catch (O) {
    throw y.dispose(), new ie("HMNG_LAUNCH", `The application page could not be created: ${qd(O)}`);
  }
  return y;
}
function jf(e) {
  try {
    return e.theme ? e.theme() : "light";
  } catch {
    return "light";
  }
}
async function _p(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || !(e.packageBytes instanceof Uint8Array)) throw new ie("HMNG_BAD_REQUEST", "launchHmngApp needs package bytes.");
  if (!e.container) throw new ie("HMNG_BAD_REQUEST", "launchHmngApp needs a container element.");
  const r = await mi(e.packageBytes), n = vp(), i = Hx(r.manifest, n, r.moduleIndex);
  if (!i.ok) throw new ie("HMNG_CAPABILITY", i.messages.join(" ") || "This application cannot run in this browser.");
  const s = Lx(r.manifest.entry, n), a = await a2(r.manifest, e.sharedModules), o = {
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
  }, c = cu(r.manifest.permissions, e.permissions);
  return bp(o, e, t, wp(), a, c);
}
async function o2(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || typeof e.html != "string") throw new ie("HMNG_BAD_REQUEST", "launchHtmlApp needs HTML content.");
  if (!e.container) throw new ie("HMNG_BAD_REQUEST", "launchHtmlApp needs a container element.");
  const r = $f(e.htmlBasePath || "app/index.html");
  if (!r.startsWith("app/")) throw new ie("HMNG_UNSAFE_PATH", `HTML entry must be under app/: "${r}".`);
  const n = {};
  for (const [c, u] of Object.entries(e.files || {})) {
    const f = $f(c);
    f.startsWith("app/") && (n[f] = typeof u == "string" ? xf(u) : new Uint8Array(u));
  }
  n[r] = xf(e.html);
  const i = vp(), s = {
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
  }, o = cu(s.permissions, e.permissions);
  return bp(a, e, t, wp(), {}, o);
}
async function l2(e, t) {
  return import(
    /* @vite-ignore */
    new URL(`./assets/platform/${e}.js?v=${encodeURIComponent(t)}`, document.baseURI).href
  );
}
var c2 = /* @__PURE__ */ W('<div class="hmng-overlay" role="status">Loading App Studio…</div>'), u2 = /* @__PURE__ */ W('<div class="hmng-error" role="alert"><b>App Studio could not start</b> <p> </p> <button type="button">Close window</button></div>'), f2 = /* @__PURE__ */ W('<div class="studio-host-wrap"><div class="studio-host"></div> <!> <!></div>');
function d2(e, t) {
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
  function u(y) {
    return {
      id: y.id,
      name: y.name,
      description: y.description,
      category: y.category,
      icon: y.icon || y.iconFallback || "",
      version: y.version,
      source: y.source === "builtin" ? "builtin" : y.source,
      runtime: y.runtime,
      editable: y.runtime === "html"
    };
  }
  function f(y) {
    return /\.(png|jpe?g|webp|gif|ico|svg)$/i.test(y) ? "image" : /\.(wasm|woff2?|ttf|mp3|mp4|wav|ogg)$/i.test(y) ? "binary" : "text";
  }
  function d(y) {
    return new TextDecoder().decode(y);
  }
  function h(y, O) {
    const E = /* @__PURE__ */ new Map(), L = /* @__PURE__ */ new Map();
    return {
      app: {
        id: y,
        name: O,
        version: "preview"
      },
      permissions: [],
      storage: {
        get: (z) => E.has(z) ? E.get(z) : null,
        set: (z, $) => {
          E.set(z, $);
        },
        delete: (z) => {
          E.delete(z);
        },
        keys: () => Array.from(E.keys()),
        clear: () => {
          E.clear();
        }
      },
      files: {
        read: (z) => L.get(z) || null,
        write: (z, $) => {
          L.set(z, typeof $ == "string" ? new TextEncoder().encode($) : $);
        },
        list: (z) => Array.from(L.keys()).filter(($) => !z || $.startsWith(z)),
        remove: (z) => {
          L.delete(z);
        }
      },
      notify: (z, $) => t.controller.notify(z, $),
      download: (z, $) => t.controller.downloadBlob(z, $),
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
  function p(y) {
    let O = null, E = null, L = null, z = !1;
    const $ = () => {
      if (O && (O.remove(), O = null), L) {
        try {
          L();
        } catch {
        }
        L = null;
      }
      if (E) {
        try {
          E.dispose();
        } catch {
        }
        E = null;
      }
      y.replaceChildren();
    }, q = {
      showHtml(ae) {
        if (z) return;
        $();
        const B = gi(t.controller.prefs.theme);
        O = document.createElement("iframe"), O.className = "aw-preview-frame", O.title = "App preview", O.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups"), O.style.cssText = `display:block;width:100%;height:100%;border:0;background:${So(B)};color-scheme:${B}`;
        const ee = (te) => {
          const ge = gi(te);
          if (O) {
            O.style.background = So(ge), O.style.colorScheme = ge;
            try {
              O.contentWindow?.postMessage({
                __hummingosTheme: !0,
                theme: ge
              }, "*");
            } catch {
            }
          }
        };
        O.srcdoc = Wx(ae, B), O.addEventListener("load", () => ee(t.controller.prefs.theme)), L = t.controller.onThemeChange(ee), y.append(O);
      },
      async showHmng(ae) {
        if (!z) {
          $();
          try {
            const B = await mi(ae);
            if (z) return;
            const ee = h(B.manifest.id, B.manifest.name);
            ee.permissions = B.manifest.permissions.slice(), E = await _p({
              packageBytes: ae,
              container: y,
              appId: B.manifest.id,
              title: B.manifest.name,
              permissions: B.manifest.permissions.slice(),
              host: ee,
              sharedModules: t.controller.resolveSharedModule,
              dialogMessage: (te, ge) => t.controller.notify(te, ge),
              onError: (te) => console.error("[HummingOS App Studio preview] " + te)
            }), z && (E.dispose(), E = null);
          } catch (B) {
            throw B instanceof Error ? B : new Error(String(B));
          }
        }
      },
      dispose() {
        z = !0, $(), o.delete(le);
      }
    }, le = () => q.dispose();
    return o.add(le), q;
  }
  const m = {
    listApps: () => t.controller.apps.map(u),
    async readAppFiles(y) {
      const O = t.controller.appFor(y);
      if (!O) return null;
      const E = u(O);
      try {
        if (O.runtime === "html") {
          const z = [];
          for (const [$, q] of Object.entries(O.files || {})) typeof q == "string" && z.push({
            name: $,
            kind: f($),
            content: q
          });
          return !z.length && typeof O.html == "string" && z.push({
            name: "index.html",
            kind: "text",
            content: O.html
          }), {
            info: E,
            files: z
          };
        }
        if (O.runtime === "hmng" && t.controller.storage?.appReadPackage) {
          const z = await t.controller.storage.appReadPackage(O.id);
          if (z) {
            const $ = await mi(new Uint8Array(await z.arrayBuffer())), q = [];
            for (const [le, ae] of Object.entries($.files)) {
              const B = le.replace(/^app\//, ""), ee = f(B);
              q.push(ee === "text" ? {
                name: B,
                kind: ee,
                content: d(ae)
              } : {
                name: B,
                kind: ee
              });
            }
            return {
              info: E,
              files: q
            };
          }
        }
        const L = c[O.id];
        if (L) {
          const z = await fetch(`./assets/apps/${L}/index.html?v=${encodeURIComponent(t.controller.version)}`, { cache: "no-cache" });
          if (!z.ok) return {
            info: E,
            files: []
          };
          const $ = [{
            name: "index.html",
            kind: "text",
            content: await z.text()
          }], q = O.icon || O.iconFallback || "";
          if (q && !/^data:/i.test(q)) {
            const le = q.split("/").slice(-2).join("/");
            $.push({
              name: le,
              kind: "image",
              url: q
            });
          }
          return {
            info: E,
            files: $
          };
        }
        return {
          info: E,
          files: []
        };
      } catch (L) {
        return console.warn("[HummingOS App Studio] Could not read app files", y, L), {
          info: E,
          files: []
        };
      }
    },
    async saveWebApp(y) {
      const O = await t.controller.installer.installHtml({
        id: y.id,
        name: y.name,
        description: y.description,
        category: y.category,
        icon: y.icon,
        files: y.files
      }, { source: "custom" });
      return await t.controller.refreshApps(), u(t.controller.appFor(O.id) || O);
    },
    async deleteApp(y) {
      const O = t.controller.appFor(y);
      if (!O || O.source === "builtin") throw new Error("Built-in applications cannot be removed.");
      const E = t.controller.windows.find((L) => L.appId === y && L.id !== t.win.id);
      E && t.controller.closeWindow(E.id), await t.controller.installer.uninstall(y), await t.controller.refreshApps();
    },
    openApp(y) {
      t.controller.openApp(y);
    },
    async installHmng(y, O) {
      return t.controller.promptInstallHmng(y, O);
    },
    exportFile(y, O, E) {
      t.controller.downloadBytes(y, O, E);
    },
    createPreview: p,
    showToast(y) {
      t.controller.showToast(y);
    }
  };
  er(async () => {
    try {
      const y = await l2("studio", t.controller.version);
      if (a) return;
      if (typeof y.mountAppStudio != "function") throw new Error("The App Studio module did not load correctly.");
      s = y.mountAppStudio(r, m), _(n, !1);
    } catch (y) {
      if (a) return;
      _(n, !1), _(i, y instanceof Error ? y.message : String(y), !0), console.error("[HummingOS] App Studio could not load", y);
    }
  }), Ai(() => {
    a = !0;
    for (const y of Array.from(o)) try {
      y();
    } catch {
    }
    o.clear();
    try {
      s?.destroy();
    } catch {
    }
    s = null;
  });
  var w = f2(), g = I(w);
  it(g, (y) => r = y, () => r);
  var k = v(g, 2), A = (y) => {
    var O = c2();
    D(y, O);
  };
  fe(k, (y) => {
    l(n) && !l(i) && y(A);
  });
  var b = v(k, 2), S = (y) => {
    var O = u2(), E = v(I(O), 2), L = R(E, !0), z = v(E, 2);
    x(O), V(() => F(L, l(i))), C("click", z, () => t.controller.closeWindow(t.win.id)), D(y, O);
  };
  fe(b, (y) => {
    l(i) && y(S);
  }), x(w), D(e, w), pt();
}
Rt(["click"]);
var h2 = /* @__PURE__ */ W('<div class="hmng-overlay" role="status"> </div>'), p2 = /* @__PURE__ */ W('<div class="hmng-error" role="alert"><b> </b> <p> </p> <button type="button">Close window</button></div>'), m2 = /* @__PURE__ */ W('<div class="hmng-app-wrap"><div class="hmng-host"></div> <!> <!></div>');
function v2(e, t) {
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
      const m = t.controller.createHostBridge(t.app, l(o).slice(), t.win.id), w = (g) => {
        console.error("[HummingOS] " + t.app.name + " reported an error: " + g);
      };
      if (t.app.runtime === "hmng") {
        if (!t.controller.storage?.appReadPackage) throw new Error("Application storage is not available.");
        const g = await t.controller.storage.appReadPackage(t.app.id);
        if (!g) throw new Error("The application package is missing. Install the application again.");
        const k = new Uint8Array(await g.arrayBuffer());
        if (a) return;
        s = await _p({
          packageBytes: k,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          permissions: l(o).slice(),
          host: m,
          sharedModules: t.controller.resolveSharedModule,
          dialogMessage: (A, b) => t.controller.notify(A, b),
          onError: w
        });
      } else {
        const g = t.app.files && typeof t.app.files == "object" ? t.app.files : {}, k = String(t.app.entry || "app/index.html").replace(/^app\//, "") || "index.html", A = typeof g[k] == "string" ? g[k] : typeof t.app.html == "string" && t.app.html ? t.app.html : typeof g["index.html"] == "string" ? g["index.html"] : "";
        if (!A.trim()) throw new Error("This HTML application has no entry page.");
        const b = {};
        for (const [S, y] of Object.entries(g))
          typeof y == "string" && (b["app/" + S.replace(/^\.?\//, "")] = y);
        if (b["app/" + k] = A, a) return;
        s = await o2({
          html: A,
          files: b,
          htmlBasePath: "app/" + k,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          window: t.app.window,
          host: m,
          dialogMessage: (S, y) => t.controller.notify(S, y),
          onError: w
        });
      }
      a ? (s?.dispose(), s = null) : _(i, !1);
    } catch (m) {
      if (a) return;
      _(i, !1), _(n, m instanceof Error ? m.message : String(m), !0), console.error("[HummingOS] " + t.app.name + " could not start", m);
    }
  }), Ai(() => {
    a = !0;
    try {
      s?.dispose();
    } catch {
    }
    s = null;
  });
  var c = m2(), u = I(c);
  it(u, (m) => r = m, () => r);
  var f = v(u, 2), d = (m) => {
    var w = h2(), g = R(w);
    V(() => F(g, `Starting ${t.app.name ?? ""}…`)), D(m, w);
  };
  fe(f, (m) => {
    l(i) && !l(n) && m(d);
  });
  var h = v(f, 2), p = (m) => {
    var w = p2(), g = I(w), k = R(g), A = v(g, 2), b = R(A, !0), S = v(A, 2);
    x(w), V(() => {
      F(k, `${t.app.name ?? ""} could not start`), F(b, l(n));
    }), C("click", S, () => t.controller.closeWindow(t.win.id)), D(m, w);
  };
  fe(h, (m) => {
    l(n) && m(p);
  }), x(c), V(() => X(u, "data-hmng-host", t.app.id)), D(e, c), pt();
}
Rt(["click"]);
var g2 = /* @__PURE__ */ W('<div class="os-app-missing">This application is not available.</div>');
function w2(e, t) {
  ht(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ U(0);
  Bt(() => {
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
    return typeof w != "function" ? w : i.has(String(m)) ? async (...g) => {
      const k = await w.apply(p, g);
      return r().systemFilesChanged(), k;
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
  Bt(() => {
    const h = r().storage;
    h && typeof h.readFile == "function" && (a.storage = s(h));
  });
  var o = zr(), c = Pt(o), u = (h) => {
    var p = zr(), m = Pt(p), w = (E) => {
      sS(E, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, g = (E) => {
      RS(E, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, k = (E) => {
      US(E, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, A = (E) => {
      GS(E, {});
    }, b = (E) => {
      var L = zr(), z = Pt(L);
      tg(z, () => t.win.id, ($) => {
        ax($, { get api() {
          return a;
        } });
      }), D(E, L);
    }, S = (E) => {
      Ex(E, { get controller() {
        return r();
      } });
    }, y = (E) => {
      Tx(E, { get controller() {
        return r();
      } });
    }, O = (E) => {
      d2(E, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    };
    fe(m, (E) => {
      t.app.component === "browser" ? E(w) : t.app.component === "files" ? E(g, 1) : t.app.component === "editor" ? E(k, 2) : t.app.component === "calculator" ? E(A, 3) : t.app.component === "console" ? E(b, 4) : t.app.component === "settings" ? E(S, 5) : t.app.component === "about" ? E(y, 6) : t.app.component === "studio" && E(O, 7);
    }), D(h, p);
  }, f = (h) => {
    v2(h, {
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
    var p = g2();
    D(h, p);
  };
  fe(c, (h) => {
    t.app?.runtime === "builtin" ? h(u) : t.app ? h(f, 1) : h(d, -1);
  }), D(e, o), pt();
}
var b2 = /* @__PURE__ */ W('<span class="os-window-app-icon"><!></span>'), _2 = /* @__PURE__ */ W('<section role="dialog"><header class="os-window-titlebar"><div class="os-window-caption"><!> <strong> </strong></div> <div class="os-window-controls"><button type="button" data-window-action="minimize" title="Minimize" aria-label="Minimize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5h8" stroke="currentColor" stroke-width="1.4"></path></svg></button> <button type="button" data-window-action="maximize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.4"></rect></svg></button> <button type="button" data-window-action="close" class="close" title="Close" aria-label="Close"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.4"></path></svg></button></div></header> <div class="os-window-body"><!></div></section>');
function y2(e, t) {
  ht(t, !0);
  const r = /* @__PURE__ */ be(() => t.controller.appFor(t.win.appId));
  let n, i = /* @__PURE__ */ U(!1), s = null, a = {
    width: t.win.width,
    height: t.win.height
  };
  function o(E) {
    if (E.button !== 0 || t.win.maximized) return;
    const L = E.target;
    if (L.closest("button") || L.closest(".humming-browser-tab") || L.closest(".humming-browser-tabbar")) return;
    t.controller.focusWindow(t.win.id);
    const z = E.currentTarget, $ = {
      x: E.clientX,
      y: E.clientY,
      left: t.win.left,
      top: t.win.top
    };
    _(i, !0);
    try {
      z.setPointerCapture(E.pointerId);
    } catch {
    }
    const q = (ae) => {
      if (ae.pointerId !== E.pointerId) return;
      const B = t.controller.uiScale || 1;
      t.controller.moveWindow(t.win.id, $.left + (ae.clientX - $.x) / B, $.top + (ae.clientY - $.y) / B);
    }, le = (ae) => {
      ae.pointerId === E.pointerId && (_(i, !1), z.removeEventListener("pointermove", q), z.removeEventListener("pointerup", le), z.removeEventListener("pointercancel", le));
    };
    z.addEventListener("pointermove", q), z.addEventListener("pointerup", le), z.addEventListener("pointercancel", le);
  }
  function c() {
    typeof ResizeObserver > "u" || !n || (s = new ResizeObserver(() => {
      if (!n || t.win.maximized) return;
      const E = n.getBoundingClientRect(), L = t.controller.uiScale || 1, z = Math.round(E.width / L), $ = Math.round(E.height / L);
      Math.abs(z - t.win.width) < 2 && Math.abs($ - t.win.height) < 2 || z === a.width && $ === a.height || (a = {
        width: z,
        height: $
      }, t.controller.resizeWindow(t.win.id, z, $));
    }), s.observe(n));
  }
  Bt(() => {
    n && !s && c();
  }), Ai(() => {
    s?.disconnect(), s = null;
  });
  var u = _2();
  let f;
  var d = I(u), h = I(d), p = I(h), m = (E) => {
    var L = b2(), z = I(L);
    Si(z, {
      get app() {
        return l(r);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), x(L), V(() => X(L, "data-app-icon", t.win.appId)), D(E, L);
  };
  fe(p, (E) => {
    l(r) && E(m);
  });
  var w = v(p, 2), g = R(w, !0);
  x(h);
  var k = v(h, 2), A = I(k), b = v(A, 2), S = v(b, 2);
  x(k), x(d);
  var y = v(d, 2), O = I(y);
  w2(O, {
    get controller() {
      return t.controller;
    },
    get win() {
      return t.win;
    },
    get app() {
      return l(r);
    }
  }), x(y), x(u), it(u, (E) => n = E, () => n), V((E) => {
    f = Ue(u, 1, "os-window", null, f, {
      maximized: t.win.maximized,
      minimized: t.win.minimized,
      dragging: l(i)
    }), X(u, "data-app", t.win.appId), X(u, "data-window", t.win.id), X(u, "aria-label", t.win.title), jn(u, E), F(g, t.win.title), X(b, "title", t.win.maximized ? "Restore" : "Maximize"), X(b, "aria-label", t.win.maximized ? "Restore" : "Maximize"), X(y, "id", `body-${t.win.id}`);
  }, [() => `left:${t.win.left}px;top:${t.win.top}px;width:${t.win.width}px;height:${t.win.height}px;z-index:${t.win.z};min-width:${Math.min(t.win.width, Math.max(290, l(r)?.window.minWidth || 0))}px;min-height:${Math.min(t.win.height, Math.max(210, l(r)?.window.minHeight || 0))}px`]), C("pointerdown", u, () => t.controller.focusWindow(t.win.id)), C("pointerdown", d, o), C("dblclick", d, (E) => {
    E.target.closest("button,.humming-browser-tab,.humming-browser-tabbar") || t.controller.toggleMaximize(t.win.id);
  }), C("click", A, (E) => {
    E.stopPropagation(), t.controller.minimizeWindow(t.win.id);
  }), C("click", b, (E) => {
    E.stopPropagation(), t.controller.toggleMaximize(t.win.id);
  }), C("click", S, (E) => {
    E.stopPropagation(), t.controller.closeWindow(t.win.id);
  }), D(e, u), pt();
}
Rt([
  "pointerdown",
  "dblclick",
  "click"
]);
var uc = 0;
function yp() {
  return performance.now() - uc >= 400 ? !1 : (uc = 0, !0);
}
function Bf(e, t, r) {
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
function kp(e, t, r) {
  const n = document.querySelector("#os-workspace")?.getBoundingClientRect(), i = e.uiScale || 1, s = n ? n.left : 0, a = n ? n.top : 0;
  return vi((t - s) / i - 72 / 2, (r - a) / i - 78 / 2, 72, 78);
}
function Sp(e, t, r, n) {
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
      const g = bo(t, r.prefs.hummingbirdIcons) || Qh(t);
      o = document.createElement("div"), o.className = "os-app-drag-ghost";
      const k = document.createElement("img");
      k.src = g, k.alt = "", k.draggable = !1, o.append(k), document.body.append(o);
    }
    m.preventDefault(), o && (o.style.left = m.clientX + "px", o.style.top = m.clientY + "px");
    const w = Bf(m.clientX, m.clientY, n.source);
    u(w === "taskbar"), n.onMove?.(w, m.clientX, m.clientY);
  }
  function d(m, w) {
    m.pointerId === a && (window.removeEventListener("pointermove", f, !0), window.removeEventListener("pointerup", h, !0), window.removeEventListener("pointercancel", p, !0), c && (uc = performance.now(), u(!1), o?.remove(), o = null, w || n.onDrop?.(Bf(m.clientX, m.clientY, n.source), m.clientX, m.clientY)));
  }
  function h(m) {
    d(m, !1);
  }
  function p(m) {
    d(m, !0);
  }
  window.addEventListener("pointermove", f, !0), window.addEventListener("pointerup", h, !0), window.addEventListener("pointercancel", p, !0);
}
var k2 = /* @__PURE__ */ W('<img alt=""/>'), S2 = /* @__PURE__ */ W('<button type="button"><span> </span><b> </b></button>'), x2 = /* @__PURE__ */ W('<button class="os-launch-item" type="button"><span class="os-app-icon"><!></span> <b> </b></button>'), A2 = /* @__PURE__ */ W('<p class="os-no-results"> </p>'), E2 = /* @__PURE__ */ W('<button type="button" data-action="logout" class="os-logout-button" title="Lock the desktop">Lock</button>'), I2 = /* @__PURE__ */ W('<section class="os-launcher" id="os-launcher" role="dialog" aria-label="Applications"><div class="os-menu-header"><button class="os-launch-user" id="os-user-button" type="button"><span class="os-user-avatar" id="os-user-avatar"><!></span> <span id="os-user-name"> </span></button> <label class="os-launch-search"><input type="search" id="os-launch-search" placeholder="Search..." autocomplete="off" spellcheck="false"/></label> <button class="os-menu-close" type="button" aria-label="Close">×</button></div> <div class="os-menu-content"><aside class="os-launch-categories" id="os-launch-categories"></aside> <div class="os-launch-main"><div class="os-launch-section-heading" id="os-launch-section-heading"> </div> <div class="os-launch-grid" id="os-launch-grid"><!></div></div></div> <div class="os-launch-footer"><span>Applications</span> <div class="os-launch-footer-actions"><!> <button type="button" data-action="startup">Startup</button></div></div></section>');
function T2(e, t) {
  ht(t, !0);
  let r = bn(t, "controller", 7), n, i;
  const s = /* @__PURE__ */ be(() => {
    const K = r().launcherQuery.trim().toLowerCase();
    return r().apps.filter((se) => K ? `${se.name} ${se.description} ${se.category}`.toLowerCase().includes(K) : r().launcherCategory === "Favorites" ? se.favorite : r().launcherCategory === "All Applications" || se.category === r().launcherCategory);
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
  function u(K, se) {
    if (K.button === 0) {
      try {
        K.currentTarget.setPointerCapture(K.pointerId);
      } catch {
      }
      Sp(K, se, r(), {
        source: "launcher",
        onDrop: (ue, Ie, ce) => {
          ue === "taskbar" ? (r().pinApp(se.id), r().toggleLauncher(!1), r().showToast(se.name + " added to taskbar")) : ue === "desktop" && (r().addDesktopApp(se.id, kp(r(), Ie, ce)), r().toggleLauncher(!1), r().showToast(se.name + " added to desktop"));
        }
      });
    }
  }
  function f(K) {
    yp() || r().openApp(K.id);
  }
  Bt(() => {
    r().launcherOpen && o();
  });
  var d = I2(), h = I(d), p = I(h), m = I(p), w = I(m), g = (K) => {
    var se = k2();
    V(() => X(se, "src", r().avatar)), D(K, se);
  }, k = (K) => {
    var se = Pr();
    V((ue) => F(se, ue), [() => (r().activeAccount?.name || "S").charAt(0).toUpperCase()]), D(K, se);
  };
  fe(w, (K) => {
    r().avatar ? K(g) : K(k, -1);
  }), x(m);
  var A = v(m, 2), b = R(A, !0);
  x(p);
  var S = v(p, 2), y = I(S);
  Je(y), it(y, (K) => n = K, () => n), x(S);
  var O = v(S, 2);
  x(h);
  var E = v(h, 2), L = I(E);
  qe(L, 21, () => F1, (K) => K.id, (K, se) => {
    var ue = S2();
    let Ie;
    var ce = I(ue), xe = R(ce, !0), Te = v(ce), De = R(Te, !0);
    x(ue), V((Ve) => {
      X(ue, "data-launch-category", l(se).id), Ie = Ue(ue, 1, "", null, Ie, { active: Ve }), F(xe, l(se).icon), F(De, l(se).label);
    }, [() => !r().launcherQuery.trim() && r().launcherCategory === l(se).id]), C("click", ue, () => c(l(se).id)), D(K, ue);
  }), x(L);
  var z = v(L, 2), $ = I(z), q = R($, !0), le = v($, 2), ae = I(le), B = (K) => {
    var se = zr(), ue = Pt(se);
    qe(ue, 17, () => l(s), (Ie) => Ie.id, (Ie, ce) => {
      var xe = x2(), Te = I(xe), De = I(Te);
      Si(De, {
        get app() {
          return l(ce);
        },
        get hummingbird() {
          return r().prefs.hummingbirdIcons;
        }
      }), x(Te);
      var Ve = v(Te, 2), Ye = R(Ve, !0);
      x(xe), V(() => {
        X(xe, "data-launch-app", l(ce).id), X(Te, "data-app-icon", l(ce).id), F(Ye, l(ce).name);
      }), C("pointerdown", xe, (mt) => u(mt, l(ce))), C("click", xe, () => f(l(ce))), D(Ie, xe);
    }), D(K, se);
  }, ee = (K) => {
    var se = A2(), ue = R(se, !0);
    V((Ie) => F(ue, Ie), [() => r().launcherQuery.trim() ? "No applications match your search." : "No applications in this category yet."]), D(K, se);
  };
  fe(ae, (K) => {
    l(s).length ? K(B) : K(ee, -1);
  }), x(le), x(z), x(E);
  var te = v(E, 2), ge = v(I(te), 2), Ee = I(ge), Oe = (K) => {
    var se = E2();
    C("click", se, () => r().logout()), D(K, se);
  };
  fe(Ee, (K) => {
    r().activeAccount && K(Oe);
  });
  var Z = v(Ee, 2);
  x(ge), x(te), x(d), it(d, (K) => i = K, () => i), V(() => {
    X(p, "title", r().activeAccount ? "Signed in as " + r().activeAccount.name : "Sign in"), F(b, r().activeAccount?.name || "Sign in"), F(q, l(a));
  }), C("click", p, () => r().openSignInPrompt()), Qt(y, () => r().launcherQuery, (K) => r().launcherQuery = K), C("click", O, () => r().toggleLauncher(!1)), C("click", Z, () => r().returnToStartup()), D(e, d), pt();
}
Rt(["click", "pointerdown"]);
var Wf = /* @__PURE__ */ W("<span> </span>"), O2 = /* @__PURE__ */ W('<span class="blank"></span>'), P2 = /* @__PURE__ */ W('<section class="os-quick-panel" id="os-quick" role="dialog" aria-label="Quick settings"><div class="os-panel-heading"><strong>Quick settings</strong> <small> </small></div> <div class="os-quick-clock"><span class="os-quick-time"> </span> <span class="os-quick-date"> </span></div> <div class="os-quick-grid"><button type="button"><span>◐</span><b>Appearance</b></button> <button type="button"><span>▧</span><b>Settings</b></button> <button type="button"><span>▣</span><b>Browser</b></button> <button type="button"><span>&gt;_</span><b>Console</b></button></div> <div class="os-quick-section"><b>Calendar</b> <div class="os-quick-calendar"><div class="os-quick-calendar-head"><span> </span></div> <div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div> <div class="os-quick-section"><b>Network</b> <dl class="os-quick-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>State</dt><dd> </dd></div></dl></div></section>');
function M2(e, t) {
  ht(t, !0);
  let r = /* @__PURE__ */ U($e(/* @__PURE__ */ new Date())), n = null;
  er(() => (_(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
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
    const Pe = l(r).getFullYear(), Re = l(r).getMonth(), vt = (new Date(Pe, Re, 1).getDay() + 6) % 7, wt = new Date(Pe, Re + 1, 0).getDate(), et = [];
    for (let de = 0; de < vt; de++) et.push(null);
    for (let de = 1; de <= wt; de++) et.push(de);
    for (; et.length % 7; ) et.push(null);
    return et;
  }), o = /* @__PURE__ */ be(() => l(r).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long"
  })), c = /* @__PURE__ */ be(() => l(r).getDate()), u = /* @__PURE__ */ be(() => t.controller.clock.time || l(r).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit"
  }));
  var f = P2(), d = I(f), h = v(I(d), 2), p = R(h, !0);
  x(d);
  var m = v(d, 2), w = I(m), g = R(w, !0), k = v(w, 2), A = R(k, !0);
  x(m);
  var b = v(m, 2), S = I(b), y = v(S, 2), O = v(y, 2), E = v(O, 2);
  x(b);
  var L = v(b, 2), z = v(I(L), 2), $ = I(z), q = I($), le = R(q, !0);
  x($);
  var ae = v($, 2);
  qe(ae, 21, () => i, qi, (Pe, Re) => {
    var vt = Wf(), wt = R(vt, !0);
    V(() => F(wt, l(Re))), D(Pe, vt);
  }), x(ae);
  var B = v(ae, 2);
  qe(B, 21, () => l(a), qi, (Pe, Re) => {
    var vt = zr(), wt = Pt(vt), et = (N) => {
      var J = O2();
      D(N, J);
    }, de = (N) => {
      var J = Wf(), Ae = R(J, !0);
      V(() => {
        Ue(J, 1, Zt(l(Re) === l(c) ? "today" : "")), F(Ae, l(Re));
      }), D(N, J);
    };
    fe(wt, (N) => {
      l(Re) === null ? N(et) : N(de, -1);
    }), D(Pe, vt);
  }), x(B), x(z), x(L);
  var ee = v(L, 2), te = v(I(ee), 2), ge = I(te), Ee = v(I(ge)), Oe = R(Ee);
  x(ge);
  var Z = v(ge, 2), K = v(I(Z)), se = R(K, !0);
  x(Z);
  var ue = v(Z, 2), Ie = v(I(ue)), ce = R(Ie, !0);
  x(ue);
  var xe = v(ue, 2), Te = v(I(xe)), De = R(Te, !0);
  x(xe);
  var Ve = v(xe, 2), Ye = v(I(Ve)), mt = R(Ye, !0);
  x(Ve), x(te), x(ee), x(f), V(() => {
    F(p, t.controller.clock.date), F(g, l(u)), F(A, l(o)), F(le, l(s)), F(Oe, `${t.controller.networkInfo.protocol ?? ""}${t.controller.networkInfo.secure ? " (secure)" : ""}`), F(se, t.controller.networkInfo.host || "Local file"), F(ce, t.controller.networkInfo.proxy), F(De, t.controller.networkInfo.webSocket), F(mt, t.controller.networkInfo.online ? "Online" : "Offline");
  }), C("click", S, () => t.controller.toggleTheme()), C("click", y, () => t.controller.openApp("settings")), C("click", O, () => t.controller.openApp("browser")), C("click", E, () => t.controller.openApp("console")), D(e, f), pt();
}
Rt(["click"]);
var Uf = /* @__PURE__ */ W("<span> </span>"), N2 = /* @__PURE__ */ W('<span class="blank"></span>'), z2 = /* @__PURE__ */ W('<section class="os-quick-panel os-date-panel" id="os-date" role="dialog" aria-label="Date"><div class="os-panel-heading"><strong>Date</strong> <small> </small></div> <div class="os-date-full"> </div> <div class="os-quick-section"><b> </b> <div class="os-quick-calendar"><div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div></section>');
function C2(e, t) {
  ht(t, !0);
  let r = /* @__PURE__ */ U($e(/* @__PURE__ */ new Date())), n = null;
  er(() => (_(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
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
    const y = l(r).getFullYear(), O = l(r).getMonth(), E = (new Date(y, O, 1).getDay() + 6) % 7, L = new Date(y, O + 1, 0).getDate(), z = [];
    for (let $ = 0; $ < E; $++) z.push(null);
    for (let $ = 1; $ <= L; $++) z.push($);
    for (; z.length % 7; ) z.push(null);
    return z;
  });
  var u = z2(), f = I(u), d = v(I(f), 2), h = R(d, !0);
  x(f);
  var p = v(f, 2), m = R(p, !0), w = v(p, 2), g = I(w), k = R(g, !0), A = v(g, 2), b = I(A);
  qe(b, 21, () => i, qi, (y, O) => {
    var E = Uf(), L = R(E, !0);
    V(() => F(L, l(O))), D(y, E);
  }), x(b);
  var S = v(b, 2);
  qe(S, 21, () => l(c), qi, (y, O) => {
    var E = zr(), L = Pt(E), z = (q) => {
      var le = N2();
      D(q, le);
    }, $ = (q) => {
      var le = Uf(), ae = R(le, !0);
      V(() => {
        Ue(le, 1, Zt(l(O) === l(o) ? "today" : "")), F(ae, l(O));
      }), D(q, le);
    };
    fe(L, (q) => {
      l(O) === null ? q(z) : q($, -1);
    }), D(y, E);
  }), x(S), x(A), x(w), x(u), V(() => {
    F(h, t.controller.clock.time), F(m, l(a)), F(k, l(s));
  }), D(e, u), pt();
}
var D2 = /* @__PURE__ */ W('<div aria-hidden="true"><canvas></canvas></div>');
function L2(e, t) {
  ht(t, !0);
  let r = bn(t, "active", 3, !0), n = /* @__PURE__ */ U(void 0), i = null, s = null, a = /* @__PURE__ */ U("static"), o = 0, c = !1;
  const u = "hummingos-flurry-script", f = "./assets/wallpapers/flurry/flurry-background.js?v=20261222-flurry-2";
  function d() {
    const b = window.HBFlurryRenderer;
    return typeof b == "function" ? b : null;
  }
  function h() {
    return new Promise((b) => {
      const S = document.getElementById(u);
      if (S) {
        if (S.dataset.loaded === "true" || d()) {
          b();
          return;
        }
        S.addEventListener("load", () => b(), { once: !0 }), S.addEventListener("error", () => b(), { once: !0 });
        return;
      }
      const y = document.createElement("script");
      y.id = u, y.src = f, y.async = !0, y.addEventListener("load", () => {
        y.dataset.loaded = "true", b();
      }, { once: !0 }), y.addEventListener("error", () => b(), { once: !0 }), document.head.appendChild(y);
    });
  }
  function p(b) {
    let S = null;
    try {
      S = b.getContext("2d");
    } catch {
    }
    if (!S) return null;
    const y = S, O = [
      "#ff4d7d",
      "#ffb44d",
      "#4dc9ff",
      "#7dff5c",
      "#c07dff",
      "#ff6ad5"
    ], E = Array.from({ length: 34 }, (ae, B) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 6e-4,
      vy: (Math.random() - 0.5) * 6e-4,
      radius: 50 + Math.random() * 95,
      phase: Math.random() * Math.PI * 2,
      color: O[B % O.length]
    }));
    let L = 0, z = !1;
    function $() {
      const ae = Math.max(1, b.clientWidth || window.innerWidth), B = Math.max(1, b.clientHeight || window.innerHeight), ee = Math.min(window.devicePixelRatio || 1, 1.5), te = Math.max(1, Math.round(ae * ee)), ge = Math.max(1, Math.round(B * ee));
      b.width === te && b.height === ge || (b.width = te, b.height = ge, y.fillStyle = "#020711", y.fillRect(0, 0, b.width, b.height));
    }
    function q() {
      if (z) return;
      L = requestAnimationFrame(q), $();
      const ae = b.width, B = b.height;
      y.globalCompositeOperation = "source-over", y.fillStyle = "rgba(2,7,17,0.055)", y.fillRect(0, 0, ae, B), y.globalCompositeOperation = "lighter";
      for (const ee of E) {
        ee.phase += 8e-3, ee.x += ee.vx + Math.cos(ee.phase) * 55e-5, ee.y += ee.vy + Math.sin(ee.phase * 1.3) * 55e-5, ee.x < -0.2 && (ee.x = 1.2), ee.x > 1.2 && (ee.x = -0.2), ee.y < -0.2 && (ee.y = 1.2), ee.y > 1.2 && (ee.y = -0.2);
        const te = ee.x * ae, ge = ee.y * B, Ee = ee.radius * (ae / 1280 + 0.35) * (0.82 + 0.18 * Math.sin(ee.phase)), Oe = y.createRadialGradient(te, ge, 0, te, ge, Math.max(1, Ee));
        Oe.addColorStop(0, ee.color + "55"), Oe.addColorStop(0.45, ee.color + "22"), Oe.addColorStop(1, ee.color + "00"), y.fillStyle = Oe, y.beginPath(), y.arc(te, ge, Math.max(1, Ee), 0, Math.PI * 2), y.fill();
      }
    }
    $(), window.addEventListener("resize", $);
    const le = typeof ResizeObserver == "function" ? new ResizeObserver($) : null;
    try {
      le?.observe(b);
    } catch {
    }
    return L = requestAnimationFrame(q), () => {
      z = !0, cancelAnimationFrame(L), window.removeEventListener("resize", $);
      try {
        le?.disconnect();
      } catch {
      }
    };
  }
  function m() {
    o += 1;
    const b = i;
    if (i = null, b) try {
      b();
    } catch {
    }
    const S = s;
    if (s = null, S) try {
      S();
    } catch {
    }
  }
  async function w() {
    m();
    const b = o;
    if (_(a, "static"), await h(), b !== o || !r() || c || !l(n)) return;
    const S = l(n), y = d();
    if (y) {
      const E = (L) => {
        L.preventDefault(), b === o && (i = null, _(a, "static"));
      };
      S.addEventListener("webglcontextlost", E);
      try {
        const L = y(S);
        if (typeof L == "function") {
          i = () => {
            S.removeEventListener("webglcontextlost", E), L();
          }, _(a, "webgl");
          return;
        }
      } catch (L) {
        console.warn("[HummingOS] Flurry WebGL could not start; using the canvas fallback.", L);
      }
      S.removeEventListener("webglcontextlost", E);
    }
    const O = p(S);
    O && (s = O, _(a, "canvas"));
  }
  Bt(() => {
    if (!r()) {
      m(), _(a, "static");
      return;
    }
    return w(), () => {
      m();
    };
  }), Ai(() => {
    c = !0, m();
  });
  var g = D2();
  let k;
  var A = I(g);
  it(A, (b) => _(n, b), () => l(n)), x(g), V(() => {
    k = Ue(g, 1, "os-flurry", null, k, { "is-static": !r() || l(a) === "static" }), X(g, "data-flurry-mode", r() ? l(a) : "static");
  }), D(e, g), pt();
}
var R2 = /* @__PURE__ */ W('<section class="os-context-menu" id="os-context" role="menu"><button type="button" role="menuitem">Arrange icons to top</button> <button type="button" role="menuitem">Arrange icons to left</button> <button type="button" role="menuitem">Arrange icons to right</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Change wallpaper</button> <button type="button" role="menuitem">Refresh desktop</button></section>');
function F2(e, t) {
  ht(t, !0);
  let r, n = /* @__PURE__ */ U(0), i = /* @__PURE__ */ U(0);
  function s(h) {
    const p = t.controller.desktopIconIds;
    t.controller.saveIconPositions(pp(p, h)), t.controller.closePanels();
  }
  er(() => {
    const h = Uo(), p = r?.offsetWidth || 200, m = r?.offsetHeight || 190;
    _(n, Math.round(Math.max(6, Math.min(t.controller.contextMenu.x, h.width - p - 6))), !0), _(i, Math.round(Math.max(6, Math.min(t.controller.contextMenu.y, h.height - m - 6))), !0);
  });
  var a = R2(), o = I(a), c = v(o, 2), u = v(c, 2), f = v(u, 4), d = v(f, 2);
  x(a), it(a, (h) => r = h, () => r), V(() => jn(a, `left:${l(n)}px;top:${l(i)}px`)), C("click", o, () => s("top")), C("click", c, () => s("left")), C("click", u, () => s("right")), C("click", f, () => {
    t.controller.closePanels(), t.controller.openApp("settings");
  }), C("click", d, () => {
    t.controller.closePanels(), t.controller.refreshDesktopItems(), t.controller.showToast("Desktop refreshed");
  }), D(e, a), pt();
}
Rt(["click"]);
var H2 = /* @__PURE__ */ W('<button type="button"><span class="os-pinned-icon"><!></span></button>'), $2 = /* @__PURE__ */ W('<span class="os-task-icon"><!></span>'), j2 = /* @__PURE__ */ W('<button type="button"><!> <small> </small></button>'), B2 = /* @__PURE__ */ W('<nav class="os-taskbar" aria-label="Home taskbar"><button class="os-start-button" type="button" aria-label="Applications"><img src="./assets/humming.png" alt=""/></button> <span class="os-task-separator"></span> <div class="os-pinned-apps"></div> <span class="os-task-separator"></span> <div class="os-running-apps" id="os-running-apps"></div> <div class="os-tray"><button type="button" class="os-tray-theme" title="Switch theme" aria-label="Switch theme" data-theme-toggle=""> </button> <button type="button" class="os-tray-date" title="Show date" aria-label="Show date" data-date-toggle=""> </button> <button type="button" class="os-tray-clock" title="Quick settings and clock" aria-label="Quick settings and clock" data-quick-toggle=""><strong> </strong></button></div></nav>');
function W2(e, t) {
  ht(t, !0);
  const r = /* @__PURE__ */ be(() => dp.find((A) => A.id === t.controller.prefs.theme)?.label || t.controller.prefs.theme);
  function n(A, b) {
    const S = Array.from(document.querySelectorAll(".os-pinned-apps button[data-open-app]")).filter((L) => L.dataset.openApp !== A);
    let y = S.findIndex((L) => {
      const z = L.getBoundingClientRect();
      return b < z.left + z.width / 2;
    });
    y < 0 && (y = S.length);
    const O = t.controller.prefs.pinnedAppIds.filter((L) => L !== A), E = [
      ...O.slice(0, y),
      A,
      ...O.slice(y)
    ];
    t.controller.reorderPinnedApps(E, !1);
  }
  function i(A, b) {
    if (A.button === 0) {
      try {
        A.currentTarget.setPointerCapture(A.pointerId);
      } catch {
      }
      Sp(A, b, t.controller, {
        source: "taskbar",
        onMove: (S, y, O) => {
          const E = document.querySelector(".os-taskbar")?.getBoundingClientRect();
          E && O >= E.top - 16 && O <= E.bottom + 10 && n(b.id, y);
        },
        onDrop: (S, y, O) => {
          t.controller.reorderPinnedApps(t.controller.prefs.pinnedAppIds, !0), S === "desktop" && (t.controller.addDesktopApp(b.id, kp(t.controller, y, O)), t.controller.showToast(b.name + " added to desktop"));
        }
      });
    }
  }
  function s(A) {
    yp() || t.controller.openApp(A.id);
  }
  var a = B2(), o = I(a), c = v(o, 4);
  qe(c, 21, () => t.controller.pinnedApps, (A) => A.id, (A, b) => {
    var S = H2(), y = I(S), O = I(y);
    Si(O, {
      get app() {
        return l(b);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), x(y), x(S), V(() => {
      X(S, "data-open-app", l(b).id), X(S, "title", l(b).name), X(S, "aria-label", l(b).name), X(y, "data-app-icon", l(b).id);
    }), C("pointerdown", S, (E) => i(E, l(b))), C("click", S, () => s(l(b))), D(A, S);
  }), x(c);
  var u = v(c, 4);
  qe(u, 21, () => t.controller.windows, (A) => A.id, (A, b) => {
    const S = /* @__PURE__ */ be(() => t.controller.appFor(l(b).appId));
    var y = j2();
    let O;
    var E = I(y), L = (q) => {
      var le = $2(), ae = I(le);
      Si(ae, {
        get app() {
          return l(S);
        },
        get hummingbird() {
          return t.controller.prefs.hummingbirdIcons;
        }
      }), x(le), V(() => X(le, "data-app-icon", l(b).appId)), D(q, le);
    };
    fe(E, (q) => {
      l(S) && q(L);
    });
    var z = v(E, 2), $ = R(z, !0);
    x(y), V(() => {
      O = Ue(y, 1, "os-running-item", null, O, {
        active: l(b).id === t.controller.focusedId,
        minimized: l(b).minimized
      }), X(y, "data-task-window", l(b).id), X(y, "title", l(b).title), F($, l(b).title);
    }), C("click", y, () => t.controller.toggleTaskbarWindow(l(b).id)), D(A, y);
  }), x(u);
  var f = v(u, 2), d = I(f), h = R(d, !0), p = v(d, 2), m = R(p, !0), w = v(p, 2), g = I(w), k = R(g, !0);
  x(w), x(f), x(a), V((A) => {
    X(a, "data-mode", t.controller.prefs.taskbarMode), X(a, "data-liquid", A), F(h, l(r)), F(m, t.controller.clock.date), F(k, t.controller.clock.time);
  }, [() => String(t.controller.prefs.taskbarLiquidGlass)]), C("click", o, () => t.controller.toggleLauncher()), C("click", d, () => t.controller.toggleTheme()), C("click", p, () => t.controller.toggleDate()), C("click", w, () => t.controller.toggleQuick()), D(e, a), pt();
}
Rt(["click", "pointerdown"]);
var Zf = /* @__PURE__ */ W('<img alt=""/>'), U2 = /* @__PURE__ */ W('<button type="button"><span class="os-lock-account-avatar"><!></span> <b> </b></button>'), Z2 = /* @__PURE__ */ W('<div class="os-lock-accounts" aria-label="Saved accounts"><!> <button type="button" class="os-lock-account os-lock-account-other" title="Sign in with another name"><span class="os-lock-account-avatar">＋</span> <b>Other user</b></button></div>'), q2 = /* @__PURE__ */ W("<small> </small>"), G2 = /* @__PURE__ */ W('<label class="os-lock-field"><span>Confirm password</span> <input id="os-lock-password-confirm" type="password" maxlength="80" autocomplete="new-password"/></label> <label class="os-lock-field"><span>Password hint <small>optional</small></span> <input id="os-lock-password-hint" type="text" maxlength="80" autocomplete="off" spellcheck="false" placeholder="Shown after 3 wrong passwords"/></label>', 1), V2 = /* @__PURE__ */ W('<p class="os-lock-error" id="os-lock-error" role="alert"> </p>'), K2 = /* @__PURE__ */ W('<p class="os-lock-hint" id="os-lock-hint"> </p>'), J2 = /* @__PURE__ */ W('<button type="button" class="os-lock-skip">Continue without signing in</button>'), Y2 = /* @__PURE__ */ W('<section class="os-lock" id="os-lock" aria-label="Sign in"><div class="os-lock-brand"><img src="./assets/humminglogo.png" alt=""/><span>HummingOS</span></div> <div class="os-lock-clock"><strong> </strong><span> </span></div> <div class="os-lock-panel"><!> <div class="os-lock-avatar" id="os-lock-avatar" aria-hidden="true"><!></div> <h1 id="os-lock-title"> </h1> <form class="os-lock-form" id="os-lock-form" autocomplete="off"><label class="os-lock-field"><span>User name</span> <input id="os-lock-name" type="text" maxlength="40" placeholder="HummingOS user" autocomplete="off" spellcheck="false"/></label> <label class="os-lock-field"><span>Password</span> <input id="os-lock-password" type="password" maxlength="80"/> <!></label> <!> <!> <!> <div class="os-lock-actions"><!> <button type="submit" class="os-lock-submit"> </button></div></form></div></section>');
function X2(e, t) {
  ht(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ U($e(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ U(""), s = /* @__PURE__ */ U(""), a = /* @__PURE__ */ U(""), o, c;
  const u = /* @__PURE__ */ be(() => r().lock.reason), f = /* @__PURE__ */ be(() => r().activeAccount), d = /* @__PURE__ */ be(() => r().accounts.find((de) => de.name.toLowerCase() === l(n).trim().toLowerCase()) || null), h = /* @__PURE__ */ be(() => l(d) || (l(n).trim() ? null : l(f))), p = /* @__PURE__ */ be(() => !l(d) || !l(d).passwordHash), m = /* @__PURE__ */ be(() => l(u) === "startup" && l(f) || l(u) === "lock" && l(f) ? "Welcome back, " + l(f).name : "Sign in to HummingOS"), w = /* @__PURE__ */ be(() => l(u) === "startup" && !r().activeAccount);
  function g(de) {
    _(n, de.name, !0), _(i, ""), _(s, ""), _(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, Yt().then(() => c?.focus({ preventScroll: !0 }));
  }
  async function k(de) {
    if (de.preventDefault(), r().lock.busy) return;
    const N = l(n).replace(/\s+/g, " ").trim();
    if (!N) {
      r().lock.error = "Enter a user name to sign in.", o?.focus({ preventScroll: !0 });
      return;
    }
    await r().signIn(N, l(i), l(s), l(a)), r().lock.error ? requestAnimationFrame(() => c?.focus({ preventScroll: !0 })) : (_(i, ""), _(s, ""));
  }
  function A() {
    _(n, ""), _(i, ""), _(s, ""), _(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, Yt().then(() => o?.focus({ preventScroll: !0 }));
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
  var b = Y2(), S = v(I(b), 2), y = I(S), O = R(y, !0), E = v(y), L = R(E, !0);
  x(S);
  var z = v(S, 2), $ = I(z), q = (de) => {
    var N = Z2(), J = I(N);
    qe(J, 17, () => r().accounts, (P) => P.id, (P, re) => {
      var we = U2();
      let ke;
      var We = I(we), Nt = I(We), Wt = (tt) => {
        var Q = Zf();
        V(() => X(Q, "src", l(re).avatar)), D(tt, Q);
      }, rr = (tt) => {
        var Q = Pr();
        V((Se) => F(Q, Se), [() => Gs(l(re).name)]), D(tt, Q);
      };
      fe(Nt, (tt) => {
        l(re).avatar ? tt(Wt) : tt(rr, -1);
      }), x(We);
      var $t = v(We, 2), Ke = R($t, !0);
      x(we), V(() => {
        ke = Ue(we, 1, "os-lock-account", null, ke, { selected: l(d)?.id === l(re).id }), X(we, "title", "Sign in as " + l(re).name), F(Ke, l(re).name);
      }), C("click", we, () => g(l(re))), D(P, we);
    });
    var Ae = v(J, 2);
    x(N), C("click", Ae, A), D(de, N);
  };
  fe($, (de) => {
    r().accounts.length && de(q);
  });
  var le = v($, 2), ae = I(le), B = (de) => {
    var N = Zf();
    V(() => X(N, "src", l(h).avatar)), D(de, N);
  }, ee = (de) => {
    var N = Pr();
    V((J) => F(N, J), [() => Gs(l(h).name)]), D(de, N);
  }, te = (de) => {
    var N = Pr();
    V((J) => F(N, J), [() => Gs(l(n))]), D(de, N);
  };
  fe(ae, (de) => {
    l(h)?.avatar ? de(B) : l(h) ? de(ee, 1) : de(te, -1);
  }), x(le);
  var ge = v(le, 2), Ee = R(ge, !0), Oe = v(ge, 2), Z = I(Oe), K = v(I(Z), 2);
  Je(K), it(K, (de) => o = de, () => o), x(Z);
  var se = v(Z, 2), ue = v(I(se), 2);
  Je(ue), it(ue, (de) => c = de, () => c);
  var Ie = v(ue, 2), ce = (de) => {
    var N = q2(), J = R(N, !0);
    V(() => F(J, l(d) ? "Create a password for this account to sign in." : "New accounts need a password.")), D(de, N);
  };
  fe(Ie, (de) => {
    l(p) && de(ce);
  }), x(se);
  var xe = v(se, 2), Te = (de) => {
    var N = G2(), J = Pt(N), Ae = v(I(J), 2);
    Je(Ae), x(J);
    var P = v(J, 2), re = v(I(P), 2);
    Je(re), x(P), V(() => {
      Ae.disabled = r().lock.busy, re.disabled = r().lock.busy;
    }), Qt(Ae, () => l(s), (we) => _(s, we)), Qt(re, () => l(a), (we) => _(a, we)), D(de, N);
  };
  fe(xe, (de) => {
    l(p) && de(Te);
  });
  var De = v(xe, 2), Ve = (de) => {
    var N = V2(), J = R(N, !0);
    V(() => F(J, r().lock.error)), D(de, N);
  };
  fe(De, (de) => {
    r().lock.error && de(Ve);
  });
  var Ye = v(De, 2), mt = (de) => {
    var N = K2(), J = R(N);
    V(() => F(J, `Hint: ${r().lock.hint ?? ""}`)), D(de, N);
  };
  fe(Ye, (de) => {
    r().lock.hint && de(mt);
  });
  var Pe = v(Ye, 2), Re = I(Pe), vt = (de) => {
    var N = J2();
    C("click", N, () => r().continueWithoutSignIn()), D(de, N);
  };
  fe(Re, (de) => {
    l(w) && de(vt);
  });
  var wt = v(Re, 2), et = R(wt, !0);
  x(Pe), x(Oe), x(z), x(b), V(() => {
    F(O, r().clock.time), F(L, r().clock.date), F(Ee, l(m)), K.disabled = r().lock.busy, X(ue, "autocomplete", l(p) ? "new-password" : "off"), ue.disabled = r().lock.busy, wt.disabled = r().lock.busy, F(et, r().lock.busy ? "Signing in…" : "Sign in");
  }), qt("submit", Oe, k), Qt(K, () => l(n), (de) => _(n, de)), Qt(ue, () => l(i), (de) => _(i, de)), D(e, b), pt();
}
Rt(["click"]);
var Q2 = /* @__PURE__ */ W("<span> </span>"), eA = /* @__PURE__ */ W('<div role="status"><div class="os-notification-copy"><b> </b> <!></div> <button type="button" aria-label="Dismiss notification">×</button></div>'), tA = /* @__PURE__ */ W('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-desktop-file-dialog" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <pre class="os-desktop-file-content"> </pre> <div class="os-dialog-actions"><button type="button" class="os-dialog-primary">Close</button></div></section></div>'), rA = /* @__PURE__ */ W('<label class="os-permission-row"><input type="checkbox"/> <span><b> </b> <small> </small></span></label>'), nA = /* @__PURE__ */ W('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog" role="dialog" aria-modal="true" aria-label="Application permissions"><h2> </h2> <p class="os-dialog-sub"> </p> <dl class="os-dialog-meta"><div><dt>Version</dt><dd> </dd></div> <div><dt>Package size</dt><dd> </dd></div> <div><dt>Publisher</dt><dd> </dd></div> <div><dt>Signature</dt><dd> </dd></div></dl> <div class="os-permission-list"><strong>Permissions</strong> <!></div> <p class="os-dialog-note">Permissions you do not allow stay blocked. You can change them later in Settings → Applications. Applications run in a sandboxed frame and cannot read the desktop directly.</p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button" class="os-dialog-primary"> </button></div></section></div>'), iA = /* @__PURE__ */ W('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-dialog-small" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button"> </button></div></section></div>'), sA = /* @__PURE__ */ W('<div class="os-notifications" aria-live="polite"></div> <!> <!> <!>', 1);
function aA(e, t) {
  ht(t, !0);
  function r(d) {
    return !Number.isFinite(d) || d <= 0 ? "0 KB" : d < 1048576 ? Math.max(1, Math.round(d / 1024)) + " KB" : (d / 1048576).toFixed(2) + " MB";
  }
  var n = sA(), i = Pt(n);
  qe(i, 21, () => t.controller.notifications, (d) => d.id, (d, h) => {
    var p = eA();
    let m;
    var w = I(p), g = I(w), k = R(g, !0), A = v(g, 2), b = (y) => {
      var O = Q2(), E = R(O, !0);
      V(() => F(E, l(h).body)), D(y, O);
    };
    fe(A, (y) => {
      l(h).body && y(b);
    }), x(w);
    var S = v(w, 2);
    x(p), V(() => {
      m = Ue(p, 1, "os-notification", null, m, {
        success: l(h).tone === "success",
        error: l(h).tone === "error"
      }), F(k, l(h).title);
    }), C("click", S, () => t.controller.dismissNotification(l(h).id)), D(d, p);
  }), x(i);
  var s = v(i, 2), a = (d) => {
    const h = /* @__PURE__ */ be(() => t.controller.desktopFileView);
    var p = tA(), m = I(p), w = I(m), g = R(w, !0), k = v(w, 2), A = R(k, !0), b = v(k, 2), S = R(b, !0), y = v(b, 2), O = R(y);
    x(m), x(p), V((E) => {
      X(m, "aria-label", l(h).name), F(g, l(h).name), F(A, E), F(S, l(h).content || "This file is empty.");
    }, [() => l(h).source === "terminal" ? "~" + l(h).path.slice(17) : "/" + l(h).path]), C("click", p, (E) => {
      E.target === E.currentTarget && t.controller.closeDesktopFile();
    }), C("click", O, () => t.controller.closeDesktopFile()), D(d, p);
  };
  fe(s, (d) => {
    t.controller.desktopFileView && d(a);
  });
  var o = v(s, 2), c = (d) => {
    const h = /* @__PURE__ */ be(() => t.controller.installPrompt);
    var p = nA(), m = I(p), w = I(m), g = R(w), k = v(w, 2), A = R(k, !0), b = v(k, 2), S = I(b), y = v(I(S)), O = R(y);
    x(S);
    var E = v(S, 2), L = v(I(E)), z = R(L, !0);
    x(E);
    var $ = v(E, 2), q = v(I($)), le = R(q, !0);
    x($);
    var ae = v($, 2), B = v(I(ae)), ee = R(B, !0);
    x(ae), x(b);
    var te = v(b, 2), ge = v(I(te), 2);
    qe(ge, 16, () => l(h).requested, (se) => se, (se, ue) => {
      const Ie = /* @__PURE__ */ be(() => tc(ue)), ce = /* @__PURE__ */ be(() => l(h).updating && (l(h).inspection.existing?.grantedPermissions || []).includes(ue));
      var xe = rA(), Te = I(xe);
      Je(Te);
      var De = v(Te, 2), Ve = I(De), Ye = R(Ve, !0), mt = v(Ve, 2), Pe = R(mt);
      x(De), x(xe), V((Re) => {
        ar(Te, Re), Te.disabled = l(ce), F(Ye, l(Ie)?.title || ue), F(Pe, `${(l(Ie)?.description || "Access to this part of HummingOS.") ?? ""}${l(ce) ? " Already granted." : ""}`);
      }, [() => l(h).selected.includes(ue) || l(ce)]), C("change", Te, () => t.controller.toggleInstallPermission(ue)), D(se, xe);
    }), x(te);
    var Ee = v(te, 4), Oe = I(Ee), Z = v(Oe, 2), K = R(Z, !0);
    x(Ee), x(m), x(p), V((se) => {
      F(g, `${l(h).updating ? "Update " : "Install "}${l(h).manifest.name ?? ""}?`), F(A, l(h).manifest.description || "This application asks for permission before it can use part of HummingOS."), F(O, `${l(h).updating && l(h).inspection.existing ? l(h).inspection.existing.version + " → " : ""}${l(h).manifest.version ?? ""}`), F(z, se), F(le, l(h).manifest.author || l(h).inspection.publisher || "Not stated"), F(ee, l(h).inspection.signed && l(h).inspection.signatureValid ? "Signed and verified" : "Not signed"), F(K, l(h).updating ? "Update" : "Install");
    }, [() => r(l(h).bytes.byteLength)]), C("click", Oe, () => t.controller.cancelInstallPrompt()), C("click", Z, () => t.controller.confirmInstallPrompt()), D(d, p);
  };
  fe(o, (d) => {
    t.controller.installPrompt && d(c);
  });
  var u = v(o, 2), f = (d) => {
    const h = /* @__PURE__ */ be(() => t.controller.confirmPrompt);
    var p = iA(), m = I(p), w = I(m), g = R(w, !0), k = v(w, 2), A = R(k, !0), b = v(k, 2), S = I(b), y = v(S, 2);
    let O;
    var E = R(y, !0);
    x(b), x(m), x(p), V(() => {
      X(m, "aria-label", l(h).title), F(g, l(h).title), F(A, l(h).message), O = Ue(y, 1, "os-dialog-primary", null, O, { danger: l(h).danger }), F(E, l(h).confirmLabel);
    }), C("click", S, () => t.controller.resolveConfirm(!1)), C("click", y, () => t.controller.resolveConfirm(!0)), D(d, p);
  };
  fe(u, (d) => {
    t.controller.confirmPrompt && d(f);
  }), D(e, n), pt();
}
Rt(["click", "change"]);
var oA = /* @__PURE__ */ W('<img alt=""/>'), lA = /* @__PURE__ */ W('<button type="button"><span><!></span> <b> </b></button>'), cA = /* @__PURE__ */ W('<div class="os-signin-accounts"></div>'), uA = /* @__PURE__ */ W('<label><span>Confirm password</span> <input type="password" maxlength="80" autocomplete="new-password"/></label> <label><span>Password hint (optional)</span> <input type="text" maxlength="80" autocomplete="off" spellcheck="false" placeholder="Shown after 3 wrong passwords"/></label>', 1), fA = /* @__PURE__ */ W('<p class="os-lock-error" role="alert"> </p>'), dA = /* @__PURE__ */ W('<p class="os-lock-hint"> </p>'), hA = /* @__PURE__ */ W('<div class="os-signin-scrim" role="presentation"><section class="os-dialog os-signin-dialog" role="dialog" aria-modal="true" aria-label="Sign in"><h2> </h2> <!> <form class="os-signin-form" autocomplete="off"><label><span>User name</span> <input type="text" maxlength="40" placeholder="Your name" autocomplete="off" spellcheck="false"/></label> <label><span>Password</span> <input type="password" maxlength="80"/></label> <!> <!> <!> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel"> </button> <button type="submit" class="os-dialog-primary"> </button></div></form></section></div>');
function pA(e, t) {
  ht(t, !0);
  let r = bn(t, "controller", 7), n = /* @__PURE__ */ U($e(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ U(""), s = /* @__PURE__ */ U(""), a = /* @__PURE__ */ U(""), o = /* @__PURE__ */ U(!1), c, u;
  const f = /* @__PURE__ */ be(() => r().accounts.find((Z) => Z.name.toLowerCase() === l(n).trim().toLowerCase()) || null), d = /* @__PURE__ */ be(() => !l(f) || !l(f).passwordHash);
  async function h(Z) {
    if (Z.preventDefault(), l(o)) return;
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
  function p(Z) {
    l(o) || (_(n, Z.name, !0), _(i, ""), _(s, ""), _(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, requestAnimationFrame(() => u?.focus({ preventScroll: !0 })));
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
  var m = hA(), w = I(m), g = I(w), k = R(g, !0), A = v(g, 2), b = (Z) => {
    var K = cA();
    qe(K, 21, () => r().accounts, (se) => se.id, (se, ue) => {
      var Ie = lA();
      let ce;
      var xe = I(Ie), Te = I(xe), De = (Pe) => {
        var Re = oA();
        V(() => X(Re, "src", l(ue).avatar)), D(Pe, Re);
      }, Ve = (Pe) => {
        var Re = Pr();
        V((vt) => F(Re, vt), [() => Gs(l(ue).name)]), D(Pe, Re);
      };
      fe(Te, (Pe) => {
        l(ue).avatar ? Pe(De) : Pe(Ve, -1);
      }), x(xe);
      var Ye = v(xe, 2), mt = R(Ye, !0);
      x(Ie), V(() => {
        X(Ie, "title", "Sign in as " + l(ue).name), ce = Ue(Ie, 1, "", null, ce, { selected: l(f)?.id === l(ue).id }), F(mt, l(ue).name);
      }), C("click", Ie, () => p(l(ue))), D(se, Ie);
    }), x(K), D(Z, K);
  };
  fe(A, (Z) => {
    r().accounts.length && Z(b);
  });
  var S = v(A, 2), y = I(S), O = v(I(y), 2);
  Je(O), it(O, (Z) => c = Z, () => c), x(y);
  var E = v(y, 2), L = v(I(E), 2);
  Je(L), it(L, (Z) => u = Z, () => u), x(E);
  var z = v(E, 2), $ = (Z) => {
    var K = uA(), se = Pt(K), ue = v(I(se), 2);
    Je(ue), x(se);
    var Ie = v(se, 2), ce = v(I(Ie), 2);
    Je(ce), x(Ie), V(() => {
      ue.disabled = l(o), ce.disabled = l(o);
    }), Qt(ue, () => l(s), (xe) => _(s, xe)), Qt(ce, () => l(a), (xe) => _(a, xe)), D(Z, K);
  };
  fe(z, (Z) => {
    l(d) && Z($);
  });
  var q = v(z, 2), le = (Z) => {
    var K = fA(), se = R(K, !0);
    V(() => F(se, r().lock.error)), D(Z, K);
  };
  fe(q, (Z) => {
    r().lock.error && Z(le);
  });
  var ae = v(q, 2), B = (Z) => {
    var K = dA(), se = R(K);
    V(() => F(se, `Hint: ${r().lock.hint ?? ""}`)), D(Z, K);
  };
  fe(ae, (Z) => {
    r().lock.hint && Z(B);
  });
  var ee = v(ae, 2), te = I(ee), ge = R(te, !0), Ee = v(te, 2), Oe = R(Ee, !0);
  x(ee), x(S), x(w), x(m), V(() => {
    F(k, r().activeAccount ? r().activeAccount.name : "Sign in to HummingOS"), O.disabled = l(o), X(L, "autocomplete", l(d) ? "new-password" : "off"), L.disabled = l(o), F(ge, r().activeAccount ? "Close" : "Continue without signing in"), Ee.disabled = l(o), F(Oe, l(o) ? "Signing in…" : "Sign in");
  }), C("click", m, (Z) => {
    Z.target === Z.currentTarget && r().continueWithoutSignIn();
  }), qt("submit", S, h), Qt(O, () => l(n), (Z) => _(n, Z)), Qt(L, () => l(i), (Z) => _(i, Z)), C("click", te, () => r().continueWithoutSignIn()), D(e, m), pt();
}
Rt(["click"]);
var mA = /* @__PURE__ */ W('<section><div class="os-wallpaper"></div> <!> <!> <div class="os-workspace" id="os-workspace"><!> <div class="os-window-layer" id="os-window-layer"></div> <!> <!> <!> <!></div> <!> <!> <!> <!> <div id="os-toast" role="status"> </div></section>');
function vA(e, t) {
  ht(t, !0);
  let r = bn(t, "controller", 7);
  xg(r());
  let n, i, s = /* @__PURE__ */ U(!1), a = !1, o = null;
  const c = /* @__PURE__ */ be(() => Wo(r().prefs.wallpaper).id);
  function u(P) {
    const re = P.target;
    re && (r().launcherOpen && !re.closest("#os-launcher") && !re.closest(".os-start-button") && (r().launcherOpen = !1), r().quickOpen && !re.closest("#os-quick") && !re.closest(".os-tray") && !re.closest(".os-top-button") && (r().quickOpen = !1), r().dateOpen && !re.closest("#os-date") && !re.closest(".os-tray") && (r().dateOpen = !1), r().contextMenu.open && !re.closest("#os-context") && (r().contextMenu.open = !1));
  }
  function f(P) {
    const re = P.target;
    if (!re) return;
    if (re.closest(".os-context-menu")) {
      P.preventDefault();
      return;
    }
    if (re.closest(".os-window") || re.closest(".os-desktop-icon") || re.closest(".os-launcher") || re.closest(".os-quick-panel")) return;
    P.preventDefault(), r().closePanels();
    const we = i.getBoundingClientRect(), ke = r().uiScale;
    r().openContextMenu(Math.max(6, (P.clientX - we.left) / ke), Math.max(6, (P.clientY - we.top) / ke));
  }
  function d() {
    r().lock.visible || setTimeout(() => {
      const P = document.activeElement?.closest?.(".os-window")?.dataset.window;
      P && r().focusedId !== P && r().focusWindow(P);
    }, 0);
  }
  function h(P) {
    const re = n?.querySelector(".os-taskbar")?.getBoundingClientRect(), we = re?.height || 48, ke = 4;
    return P.clientY < window.innerHeight - we - ke ? !1 : r().prefs.taskbarMode === "floating" ? re ? P.clientX >= re.left - ke && P.clientX <= re.right + ke : !1 : !0;
  }
  function p(P) {
    if (!r().prefs.taskbarAutoHide) {
      l(s) && _(s, !1);
      return;
    }
    h(P) ? _(s, !0) : P.target?.closest(".os-taskbar") || _(s, !1);
  }
  function m(P) {
    const re = String(P.key || "").toLowerCase();
    return [
      "meta",
      "os",
      "super",
      "hyper"
    ].includes(re) || [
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
  function g() {
    r().lock.visible || r().openApp("console");
  }
  const k = /* @__PURE__ */ new WeakMap();
  let A = null;
  function b(P) {
    if (r().lock.visible) {
      P || (a = !0);
      return;
    }
    P || (a = !0, r().toggleLauncher());
  }
  function S() {
    if (r().lock.visible) {
      a = !1;
      return;
    }
    a || r().toggleLauncher(), a = !1;
  }
  function y(P) {
    if (m(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), b(P.repeat);
      return;
    }
    w(P) && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), g());
  }
  function O(P) {
    m(P) && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), S());
  }
  function E(P) {
    let re;
    try {
      re = P.document;
    } catch {
      return;
    }
    if (!(!re || k.get(P) === re)) {
      k.set(P, re);
      try {
        P.addEventListener("keydown", y, !0), P.addEventListener("keyup", O, !0);
      } catch {
      }
    }
  }
  function L(P, re = 0) {
    if (re > 6) return;
    let we;
    try {
      we = Array.from(P.querySelectorAll("iframe"));
    } catch {
      return;
    }
    for (const ke of we) {
      let We = null;
      try {
        We = ke.contentWindow;
      } catch {
      }
      if (We) {
        E(We);
        try {
          const Nt = We.document;
          Nt && L(Nt, re + 1);
        } catch {
        }
      }
    }
  }
  function z(P) {
    const re = P.detail;
    re && (re.phase === "down" ? b(!!re.repeat) : re.phase === "up" ? S() : re.phase === "terminal" && g());
  }
  function $(P, re) {
    const we = yl(P.id);
    if (!we) return;
    const ke = String(re.key || "").toLowerCase(), We = re.ctrlKey || re.metaKey;
    if (We && (ke === "t" || ke === "n")) {
      ke === "t" && re.shiftKey ? we.reopenTab() : we.newTab();
      return;
    }
    if (We && ke === "w") {
      we.closeTab();
      return;
    }
    if (We && ke === "l") {
      we.focusAddress();
      return;
    }
    if (We && ke === "d") {
      we.bookmark();
      return;
    }
    if (We && ke === "h") {
      we.history();
      return;
    }
    if (We && ke === "r") {
      we.reload();
      return;
    }
    if (We && ke === "tab") {
      we.cycle(re.shiftKey ? -1 : 1);
      return;
    }
    if (re.key === "F5") {
      we.reload();
      return;
    }
    if (re.altKey && re.key === "ArrowLeft") {
      we.back();
      return;
    }
    if (re.altKey && re.key === "ArrowRight") {
      we.forward();
      return;
    }
  }
  function q(P, re) {
    o && clearInterval(o);
    let we = 0;
    o = setInterval(() => {
      we += 1;
      const ke = yl(P);
      ke ? (o && clearInterval(o), o = null, re ? ke.reopenTab() : ke.newTab()) : we > 100 && (o && clearInterval(o), o = null);
    }, 100);
  }
  function le(P = !1) {
    const re = r().windows.find((ke) => ke.appId === "browser");
    if (re) {
      r().focusWindow(re.id);
      const ke = yl(re.id);
      if (ke) {
        P ? ke.reopenTab() : ke.newTab();
        return;
      }
      q(re.id, P);
      return;
    }
    r().openApp("browser");
    const we = r().windows.find((ke) => ke.appId === "browser");
    we && q(we.id, P);
  }
  function ae(P) {
    if (m(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), b(P.repeat);
      return;
    }
    if (r().lock.visible) return;
    const re = String(P.key || "").toLowerCase(), we = re === "t" || P.code === "KeyT";
    if (w(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), g();
      return;
    }
    if (P.target?.closest?.(".console-nano-shell")) return;
    if (P.key === "Escape") {
      r().closePanels();
      return;
    }
    const ke = r().focusedWindow, We = P.ctrlKey || P.metaKey;
    if (We && we && !P.altKey) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), le(P.shiftKey);
      return;
    }
    const Nt = /* @__PURE__ */ new Set([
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
    ].includes(re);
    if (We && (Nt.has(re) || Wt)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), ke?.appId === "browser" && $(ke, P);
      return;
    }
    if (P.key === "F5" || P.key === "F12") {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), ke?.appId === "browser" && $(ke, P);
      return;
    }
    if (P.altKey && (P.key === "ArrowLeft" || P.key === "ArrowRight")) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), ke?.appId === "browser" && $(ke, P);
      return;
    }
    P.altKey && P.key === "F4" && ke && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), r().closeWindow(ke.id));
  }
  function B(P) {
    m(P) && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), S());
  }
  function ee() {
    r().noteActivity();
  }
  er(() => {
    document.addEventListener("keydown", ae, !0), document.addEventListener("keyup", B, !0), window.addEventListener("pointerdown", ee, !0), window.addEventListener("blur", d), window.addEventListener("hummingos-home-key", z);
    const P = () => L(document);
    return document.addEventListener("load", P, !0), A = setInterval(() => L(document), 400), L(document), () => {
      document.removeEventListener("keydown", ae, !0), document.removeEventListener("keyup", B, !0), window.removeEventListener("pointerdown", ee, !0), window.removeEventListener("blur", d), window.removeEventListener("hummingos-home-key", z), document.removeEventListener("load", P, !0), A && clearInterval(A), A = null, o && clearInterval(o);
    };
  });
  var te = mA();
  let ge;
  var Ee = v(I(te), 2), Oe = (P) => {
    {
      let re = /* @__PURE__ */ be(() => !r().prefs.reduceMotion && r().prefs.animations);
      L2(P, { get active() {
        return l(re);
      } });
    }
  };
  fe(Ee, (P) => {
    l(c) === "flurry" && P(Oe);
  });
  var Z = v(Ee, 2);
  K1(Z, { get controller() {
    return r();
  } });
  var K = v(Z, 2), se = I(K);
  nS(se, { get controller() {
    return r();
  } });
  var ue = v(se, 2);
  qe(ue, 21, () => r().windows, (P) => P.id, (P, re) => {
    y2(P, {
      get controller() {
        return r();
      },
      get win() {
        return l(re);
      }
    });
  }), x(ue);
  var Ie = v(ue, 2), ce = (P) => {
    T2(P, { get controller() {
      return r();
    } });
  };
  fe(Ie, (P) => {
    r().launcherOpen && P(ce);
  });
  var xe = v(Ie, 2), Te = (P) => {
    M2(P, { get controller() {
      return r();
    } });
  };
  fe(xe, (P) => {
    r().quickOpen && P(Te);
  });
  var De = v(xe, 2), Ve = (P) => {
    C2(P, { get controller() {
      return r();
    } });
  };
  fe(De, (P) => {
    r().dateOpen && P(Ve);
  });
  var Ye = v(De, 2), mt = (P) => {
    F2(P, { get controller() {
      return r();
    } });
  };
  fe(Ye, (P) => {
    r().contextMenu.open && P(mt);
  }), x(K), it(K, (P) => i = P, () => i);
  var Pe = v(K, 2);
  W2(Pe, { get controller() {
    return r();
  } });
  var Re = v(Pe, 2), vt = (P) => {
    X2(P, { get controller() {
      return r();
    } });
  };
  fe(Re, (P) => {
    r().lock.visible && P(vt);
  });
  var wt = v(Re, 2), et = (P) => {
    pA(P, { get controller() {
      return r();
    } });
  };
  fe(wt, (P) => {
    r().signInPromptOpen && P(et);
  });
  var de = v(wt, 2);
  aA(de, { get controller() {
    return r();
  } });
  var N = v(de, 2);
  let J;
  var Ae = R(N, !0);
  x(te), it(te, (P) => n = P, () => n), V((P, re, we, ke, We, Nt) => {
    ge = Ue(te, 1, "os-root", null, ge, { "os-taskbar-revealed": l(s) }), X(te, "data-theme", r().prefs.theme), X(te, "data-wallpaper", l(c)), X(te, "data-reduce-motion", P), X(te, "data-taskbar-autohide", re), X(te, "data-taskbar-mode", r().prefs.taskbarMode), X(te, "data-taskbar-liquid", we), X(te, "data-taskbar-icons", r().prefs.taskbarIconSize), X(te, "data-desktop-icons", ke), X(te, "data-monochrome-icons", We), jn(te, Nt), J = Ue(N, 1, "os-toast", null, J, {
      visible: r().toast.visible,
      "os-toast-error": r().toast.tone === "error"
    }), F(Ae, r().toast.message);
  }, [
    () => String(r().prefs.reduceMotion || !r().prefs.animations),
    () => String(r().prefs.taskbarAutoHide),
    () => String(r().prefs.taskbarLiquidGlass),
    () => String(r().prefs.showDesktopIcons),
    () => String(r().prefs.monochromeIcons),
    () => `--taskbar-alpha:${Math.max(0.1, 1 - r().prefs.taskbarTransparency / 100)};--accent:${r().prefs.accentColor};--ui-scale:${r().uiScale};--font-scale:${r().prefs.fontScale / 100};--app-corner-radius:${Math.max(0, Math.min(16, Number(r().prefs.appCornerRadius) || 0))}px;--wallpaper-image:${U1(r().prefs.wallpaper)}`
  ]), qt("pointerdown", te, u, !0), C("pointermove", te, p), qt("pointerleave", te, () => {
    _(s, !1);
  }), C("keydown", te, ee), C("contextmenu", te, (P) => {
    r().lock.visible && P.preventDefault();
  }), C("contextmenu", K, f), D(e, te), pt();
}
Rt([
  "pointermove",
  "keydown",
  "contextmenu"
]);
function gA(e) {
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
function AA(e = {}) {
  const t = new Z1(e);
  t.startClock();
  const r = document.querySelector("#app") || document.body;
  document.documentElement.classList.add("os-desktop-active");
  let n = null;
  try {
    r.replaceChildren(), n = Fc(vA, {
      target: r,
      props: { controller: t }
    });
  } catch (i) {
    throw console.error("[HummingOS] The desktop could not be mounted", i), i;
  }
  return gA(t), {
    controller: t,
    destroy() {
      try {
        n && Bd(n);
      } catch {
      }
      t.destroy(), document.documentElement.classList.remove("os-desktop-active");
    }
  };
}
export {
  Z1 as DesktopController,
  AA as startDesktop
};
