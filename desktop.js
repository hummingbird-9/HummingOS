var eo = Array.isArray, Ym = Array.prototype.indexOf, xo = Array.prototype.includes, Ds = Array.from, qu = Object.keys, Mc = Object.defineProperty, xn = Object.getOwnPropertyDescriptor, Xm = Object.getOwnPropertyDescriptors, Zu = Object.prototype, Qm = Array.prototype, yd = Object.getPrototypeOf, Gl = Object.isExtensible, ev = Object.prototype.hasOwnProperty, tv = () => {
};
function rv(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function kd() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
var vT = 1 << 24, Jr = 2048, Lr = 4096, Nc = 8192, Sd = 16384, xd = 32768, Vl = 1 << 25, Ls = 65536, nv = 1 << 17, Ao = 1 << 19, Gn = 1 << 28, gT = 1 << 20, Gu = 1 << 21, zc = 1 << 22, Kn = 1 << 23, iv = 1 << 27, mi = 1 << 26, Ui = /* @__PURE__ */ Symbol("$state"), Ad = /* @__PURE__ */ Symbol("component"), Id = /* @__PURE__ */ Symbol("legacy props"), ov = /* @__PURE__ */ Symbol("proxy path"), Td = /* @__PURE__ */ Symbol("attributes"), Kl = /* @__PURE__ */ Symbol("class"), Jl = /* @__PURE__ */ Symbol("style"), Yl = /* @__PURE__ */ Symbol("text"), ea = /* @__PURE__ */ Symbol("form reset"), Xl = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), av = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var sv = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, vi = {}, Xt = /* @__PURE__ */ Symbol("uninitialized");
function lv(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Rs(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function cv(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function uv(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var De = !1;
function Kr(e) {
  De = e;
}
var Cc = !1;
function os(e) {
  Cc = e;
}
var Xe;
function dr(e) {
  if (e === null)
    throw Rs(), vi;
  return Xe = e;
}
function Ia() {
  return dr(/* @__PURE__ */ Xr(Xe));
}
function k(e) {
  if (De) {
    if (/* @__PURE__ */ Xr(Xe) !== null)
      throw Rs(), vi;
    Xe = e;
  }
}
function zr(e = 1) {
  if (De) {
    for (var t = e, r = Xe; t--; ) r = /* @__PURE__ */ Xr(r);
    Xe = r;
  }
}
function as(e = !0) {
  for (var t = 0, r = Xe; ; ) {
    if (tn(r) === 8) {
      var n = Ii(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ Xr(r);
    e && Bs(r), r = i;
  }
}
function Dc(e) {
  if (!e || tn(e) !== 8)
    throw Rs(), vi;
  return Ii(e) ?? "";
}
function Ed(e) {
  return e === this.v;
}
function fv(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Od(e) {
  return !fv(e, this.v);
}
function Lc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Rc(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function dv(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function hv(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function pv(e) {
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
function Pd(e) {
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
var Wi = [];
function Md() {
  var e = Wi;
  Wi = [], rv(e);
}
function qn(e) {
  if (Wi.length === 0 && !ta) {
    var t = Wi;
    queueMicrotask(() => {
      t === Wi && Md();
    });
  }
  Wi.push(e);
}
function Sv() {
  for (; Wi.length > 0; ) Md();
}
var xv = ~(Jr | Lr);
function Kt(e, t) {
  e.f = e.f & xv | t;
}
function Ta(e) {
  (e.f & 512) !== 0 || e.edges === null ? Kt(e, 0) : Kt(e, Lr);
}
function Av(e) {
  let t = e.p;
  for (; t !== null && t.c === null; ) t = t.p;
  return t?.c ?? null;
}
function Iv(e, t) {
  return e === null && Lc({ name: t }), e.c ??= new Map(Av(e) || void 0);
}
var nr = null;
function mo(e) {
  nr = e;
}
function Tv(e, t) {
  const r = Iv(nr, "setContext");
  if (0)
    var n;
  return r.set(e, t), t;
}
function xt(e, t = !1, r) {
  nr = {
    p: nr,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: Je,
    l: null
  };
}
function At(e) {
  var t = nr, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) qd(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, nr = t.p, Fc(e);
}
function Fc(e = {}) {
  return Mc(e, Ad, { value: !0 }), e;
}
function Io() {
  return !0;
}
var ue = null;
function Ev(e, t, r, n) {
  var i = Je, o = t.map(Io() ? ma : Hc);
  {
    n(o);
    return;
  }
  var a = e.filter((f) => !f.settled);
  if (a.length > 0) {
    var l = Ov(De || Cc), c = Nd();
    (a.length === 1 ? a[0].promise : Promise.all(a.map((f) => f.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        l(a[0].run.get_batch());
        try {
          u();
        } catch (f) {
          In(f, i);
        } finally {
          Ql();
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
      var f = r.map((m) => /* @__PURE__ */ Nv(m)), d = null;
      To(() => {
        for (var m of f) if (zv(m)) {
          s(m);
          return;
        }
        d !== null ? je.revalidate_branch(d) : d = Mr(() => {
          try {
            n([...o, ...f]);
          } catch (h) {
            In(h, i);
          }
        });
      }, Ls);
    }
  }
}
function Ov(e = !1) {
  var t = Je, r = nt, n = nr, i = je, o = null;
  if (0) var a;
  return function(c = i) {
    zn(t), en(r), mo(n), os(e), c !== null && (t.f & 16384) === 0 && qr(c).activate();
  };
}
var Pv = !1;
function Ql(e = !0) {
  Pv = !1, os(!1), zn(null), en(null), mo(null), e && je?.deactivate();
}
var Mv = null;
function Nd() {
  var e = Je, t = e.b, r = qr(je);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), qr(r).decrement(e);
  };
}
function qr(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function ma(e) {
  var t = 2 | Jr;
  return Je !== null && (Je.f |= Ao), {
    ctx: nr,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Ed,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: Xt,
    wv: 0,
    parent: Je,
    ac: null
  };
}
var ti = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Nv(e, t, r, n) {
  var i = va(Xt);
  i.f |= zc;
  var o = /* @__PURE__ */ new Set(), a = Mv, l = a && je, c = a && [];
  function u(f = !1) {
    var d = c;
    if (d !== null) {
      c = f ? null : [], f && (l = null);
      for (const m of d) m();
    }
  }
  return xg(() => {
    var f = Je, d = kd();
    try {
      var m = e();
      if (m === Xt) return;
      var h = Promise.resolve(m), v = Nr?.signal;
      h.then((T) => {
        Ql(), v?.aborted || d.resolve(T);
      }, (T) => {
        Ql(), !(v?.aborted || T === Xl && a === null) && d.reject(T === Xl ? ti : T);
      });
    } catch (T) {
      d.reject(T);
    }
    var g = je, b = Nd();
    g.async_deriveds?.get(f)?.reject(ti), o.add(d), (g.async_deriveds ??= /* @__PURE__ */ new Map()).set(f, d);
    const S = (T, A = void 0) => {
      if (c !== null && A !== ti && (l ??= g, qr(g) !== qr(l))) {
        c.push(() => {
          var _ = (f.f & 16384) !== 0 || (g.linked ? g.async_deriveds?.get(f) !== d : !qr(g).linked);
          S(T, _ ? ti : A);
        });
        return;
      }
      if (b(), o.delete(d), A) {
        if (c !== null && l !== null && (o.size > 0 || A === ti) && qr(l) === qr(g) && qr(g).async_deriveds?.get(f) === d) {
          l = null, u();
          return;
        } else if (A === ti) return;
      }
      var y = i.equals(T) && !A && (i.f & 8388608) === 0;
      qr(g).capture(i, A ?? T, y, !!A), a !== null && (a.switch(g), a.continued.push(() => u(!0)), a = null), n?.(A), n = void 0;
    };
    d.promise.then(S, (T) => S(null, T || "unknown"));
  }), Ws(() => {
    n?.(ti), n = void 0;
    for (const f of o) f.reject(ti);
    c !== null && queueMicrotask(() => u(!0));
  }), i;
}
function zv(e) {
  return (ut?.get(e) ?? e).v === Xt;
}
// @__NO_SIDE_EFFECTS__
function pe(e) {
  const t = /* @__PURE__ */ ma(e);
  return rh(t), t;
}
// @__NO_SIDE_EFFECTS__
function Hc(e) {
  const t = /* @__PURE__ */ ma(e);
  return t.equals = Od, t;
}
function Cv(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) xr(t[r]);
  }
}
function Fs(e) {
  var t = Je, r = e.parent;
  if (!vn && r !== null && e.v !== Xt && (r.f & 24576) !== 0)
    return lv(), Ta(e), e.v;
  zn(r);
  var n = Vv;
  try {
    return Cv(e), lh(e);
  } finally {
    zn(t);
  }
}
function ss(e) {
  var t = e;
  if (Vs(t)) {
    var r = $t?.records, n = r?.get(t), i = n === void 0 ? null : Qc(t);
    if (n !== void 0 && _a(n.deps, n.dv, i)) {
      if (bi(i)) return;
      r.delete(t), fh(t, n);
    } else Fs(t);
  }
}
function ls(e) {
  return e;
  var t, r, n, i, o, a, l, c, u;
}
function Dv(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), tu(t), t.fn !== null && (t.teardown = tv), ru(t), Kc(t));
}
function zd(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && ya(t);
}
var pr = null, Fi = null, je = null, Ha = null, qt = null;
function ec(e) {
  qt = e;
}
function cs(e) {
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
      if (i === void 0 || i.v === Vo(e)) continue;
      n.set(t, {
        v: t.v,
        wv: Gs(),
        e: !1,
        assigned: !1
      });
    }
    n.delete(e), r.derived_cache?.clear();
  }
}
var ut = null;
function Vo(e) {
  return (ut?.get(e) ?? e).v;
}
var ci = null, $t = null, tc = null, Lv = /* @__PURE__ */ new Set(), Rv = /* @__PURE__ */ new Set(), ta = !1, ra = null, na = null, Vu = 0, Xa = 0;
function Bc() {
  return ++Xa;
}
var Fv = 1, Sl = null, Ku = 0, rc = [], us = [];
function Hv(e) {
  for (let t = us.length - 1; t >= 0; t--) e.wv >= us[t] && rc[t].push(e);
}
var Vn = class nc {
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
  #h = !1;
  #f = !1;
  constructor() {
    Fi === null ? pr = Fi = this : (Fi.next = this, this.prev = Fi), Fi = this;
  }
  #b() {
    return !1;
  }
  #d(t) {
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
      (n & 24576) === 0 && !this.#d(r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, Lr), this.revalidate_branch(r));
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
    if (je = Ha = this, this.#e !== null && this.#a.length > 0) {
      for (const T of this.#a) {
        var t = this.#e.get(T) ?? 0;
        t <= 1 ? this.#e.delete(T) : this.#e.set(T, t - 1);
      }
      this.#a.length = 0;
    }
    if (qt?.derived_cache?.clear(), this.started = !0, Sl = this.id, this.#o !== null) {
      for (const [T, A] of this.#o) this.#k(T, A);
      this.#o.clear();
    }
    this.activate();
    for (var r = ra = [], n = [], i = na = [], o = Ku + 1; this.#n.length > 0; ) {
      Vu++ > 1e3 && (this.#g(), jv());
      var a = ++Ku, l = this.#m(a);
      rc.push(l), us.push(a);
      try {
        for (let T = 0; T < l.length; T++) {
          var c = l[T];
          (c.f & 16384) === 0 && this.#p(c, r, n, a);
        }
      } catch (T) {
        const A = this.#b();
        if (A)
          this.#u(n), this.#u(r), this.#u(this.#n), this.#u(i);
        else {
          for (const y of this.#n) Kt(y, 0);
          for (const y of i) Kt(y, 0);
        }
        this.#n = [];
        for (const y of l) Ld(y, 0);
        throw A || this.discard(), T;
      } finally {
        rc.pop(), us.pop();
      }
      if (this.#n.length > 0) {
        for (const T of n) this.#n.push(T);
        for (const T of r) this.#n.push(T);
        n.length = 0, r.length = 0;
      }
    }
    if (je = null, i.length > 0) {
      var u = nc.ensure();
      for (const T of i) (T.f & 6144) !== 0 && u.schedule(T, Lr);
    }
    if (ra = null, na = null, this.merge_requests !== null && this.merge_requests.size > 0) {
      const T = Array.from(this.merge_requests, qr).filter((A) => A !== this && A.linked && !A.is_fork).sort((A, y) => A.id - y.id);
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
    var v = ja, g = uo;
    try {
      ja = !0;
      var b = Ju(n);
      Ju(r, b);
    } finally {
      ja = v, uo = g;
    }
    this.#i?.resolve();
    var S = je;
    if (!this.#e?.size && (this.#n.length === 0 || S !== null) && this.#g(), S !== null && qt !== null)
      for (const [T, A] of qt.reverted_values) S.previous.get(T)?.wv !== A.wv && qt.reverted_values.delete(T);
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
            (o & 6144) === 0 && Kt(c, Lr), r.add(c);
            continue;
          }
          var a = c;
          n.has(a) || (n.add(a), (o & 155648) === 0 && !this.is_skipped(a) && this.schedule(a, Lr));
        }
    }
  }
  #p(t, r, n, i) {
    t.wv = i - 1;
    for (var o = t.first; o !== null; ) {
      var a = o.f, l = (a & 96) !== 0;
      if (!(l && o.wv < i || (a & 139264) !== 0 || this.#d(o)) && o.fn !== null) {
        l ? (a & 64) !== 0 && (o.wv = i - 1) : (a & 4) !== 0 ? r.push(o) : (a & 1048576) !== 0 ? n.push(o) : Vs(o) && ya(o);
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
        const a = t.previous.get(i);
        a && this.previous.set(i, a);
      }
      this.current.set(i, o);
    }
    for (const [i, o] of t.records ?? []) if ((i.f & 16) === 0) {
      var r = this.records?.get(i);
      (this.records ??= /* @__PURE__ */ new Map()).set(i, o), t.records?.delete(i), ms(i, r);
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
      var n = t[r], i = n.f & (Jr | Lr);
      i !== 0 && (this.#y(n, n.dv === null ? Lr : i), Kt(n, 0));
    }
  }
  capture(t, r, n, i = !1, o = null) {
    var a = this.previous.get(t), l = $v(this, t);
    a === void 0 && (a = l?.previous.get(t), a === void 0 && (t.v !== Xt || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Kn) !== 0,
      assigned: (t.f & mi) !== 0
    }), a !== void 0 && this.previous.set(t, a)), vn ? jc(t) : a !== void 0 && (qt?.reverted_values.set(t, a), qt?.derived_cache?.clear());
    var c = {
      v: r,
      wv: n ? t.wv : Gs(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & zc) !== 0
    };
    this.current.set(t, c), ja && (uo ??= /* @__PURE__ */ new Set()).add(t), ut?.set(t, c), n && Zs(), ci?.delete(t), !this.is_fork && l !== null && l.previous.set(t, c), !this.is_fork && !n && l === null && Wv(t, c), n || (Xa++, this.mark(t, Jr, o));
  }
  deactivate() {
    je = Ha = $t = null;
  }
  flush() {
    var t = cs(this.previous);
    try {
      this.#c();
    } finally {
      Vu = 0, tc = null, ra = null, na = null, qt = t.parent, this.deactivate();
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
          i && t ? o.discard() : r.length > 0 && (o.#v(r), Lv.add(o));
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
    (this.#t ??= /* @__PURE__ */ new Map()).set(t, ui?.size ? ui : null);
  }
  ondiscard(t) {
    (this.#r ??= /* @__PURE__ */ new Map()).set(t, ui?.size ? ui : null);
  }
  #A(t) {
    t === null || t.size === 0 || (Ti(() => {
      for (const [n, i] of t) {
        if (i === null) {
          n(this);
          continue;
        }
        var r = cs();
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
    return (this.#i ??= kd()).promise;
  }
  static ensure() {
    if (je === null) {
      const t = je = new nc();
      Ha === null && !ta && qn(() => {
        t.started || t.flush();
      });
    }
    return je;
  }
  activate() {
    je = this, $t = this, Sl !== this.id && (Sl = null);
  }
  with_view(t) {
    return $t === this ? t() : Zv(() => (this.activate(), t()));
  }
  get_record(t) {
    var r = this.records?.get(t);
    return r;
    var n;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null)
      for (var o = Io(), a = i.length, l = 0; l < a; l++) {
        var c = i[l], u = c.f;
        if (!(!o && c === Je)) {
          var f = (u & Jr) === 0;
          if (yg && (u & 131072) !== 0) {
            if (!this.is_fork) {
              f && Kt(c, r);
              var d = c;
              fs.size === 0 && qn(Uv), fs.set(d, this);
            }
          } else if ((u & 2) !== 0) {
            f && Kt(c, r);
            var m = c;
            ci?.delete(m), m.mv !== Xa && (m.mv = Xa, this.mark(m, Lr, n));
          } else if (f) {
            var h = c;
            (u & 16) !== 0 && Wn !== null && (Kt(h, r), Wn.add(h)), n !== null ? (Kt(h, r), n.push(h)) : this.schedule(h, r);
          }
        }
      }
  }
  schedule(t, r) {
    if (tc = t, Ha === this || !this.started && !this.is_fork && t === nt) {
      this.#k(t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && $t === null) {
      this.#k(t, r);
      return;
    }
    (t.f & 2097152) === 0 && (r = Lr), this.#y(t, r);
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
          t && !n && fh(i, o), Fg(i);
        }
        ms(i, o);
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
      t === null ? pr = r : t.next = r, r === null ? Fi = t : r.prev = t, this.linked = !1, this.#I();
    }
  }
};
function $c(e) {
  return Cd(e);
}
function Cd(e) {
  var t = ta, r = $t !== je ? $t : null;
  ta = !0;
  try {
    var n;
    for (e && (Cd(), n = e()); ; ) {
      if (Sv(), je === null) return n;
      je.flush();
    }
  } finally {
    ta = t, $t = r;
  }
}
function jv() {
  if (0) {
    var e;
    for (const r of je.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    vv();
  } catch (r) {
    In(r, tc);
  }
}
var ja = !1, uo = null, Wn = null, ui = null;
function Bv(e) {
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
    if ((i.f & 24576) === 0 && !je?.is_skipped(i) && !Bv(i) && Vs(i)) {
      Wn = /* @__PURE__ */ new Set();
      var o = wa;
      if (ya(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Us(i), Wn?.size > 0) {
        var a = qt;
        t !== null && cs(t);
        var l = ui;
        ui = new Map(t);
        try {
          for (const u of Wn) {
            if ((u.f & 24576) !== 0 || je?.is_skipped(u)) continue;
            const f = [u];
            let d = u.parent;
            for (; d !== null; )
              Wn.has(d) && (Wn.delete(d), f.push(d)), d = d.parent;
            for (let m = f.length - 1; m >= 0; m--) {
              const h = f[m];
              (h.f & 24576) !== 0 || je?.is_skipped(h) || ya(h);
            }
          }
        } finally {
          ui = l, Wn?.clear(), qt = a;
        }
      }
      if (wa !== o && je !== null && uo !== null) for (const u of uo) {
        var c = je.current.get(u);
        c !== void 0 && c.wv > o && (t ??= /* @__PURE__ */ new Map()).set(u, c);
      }
    }
    uo?.clear();
  }
  return Wn = null, t;
}
function $v(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function Wv(e, t) {
  Zs(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Kn : e.f & ~Kn, (e.f & 2) !== 0 && (e.f |= mi, Ta(e));
}
var fs = /* @__PURE__ */ new Map(), Dd = !1, Yu = null;
function Uv() {
  $c(() => {
    const t = fs;
    fs = /* @__PURE__ */ new Map();
    for (const [r, n] of t) {
      const i = qv.get(r);
      (r.f & 16384) === 0 && ((r.f & 10240) === 0 && ((r.f & 4096) === 0 && Kt(r, Lr), Vs(r) === !1) || Jv(i));
    }
  });
}
var qv = /* @__PURE__ */ new WeakMap(), Hs = !1;
function Zv(e) {
  var t = ut, r = ci, n = $t;
  $t = null;
  try {
    return e();
  } finally {
    $t = n;
  }
}
function Ld(e, t) {
  if (!(t !== 0 && (e.f & 32) !== 0 && e.wv < t)) {
    Kt(e, 0);
    for (var r = e.first; r !== null; )
      Ld(r, t), r = r.next;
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
function va(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: Ed,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function U(e, t) {
  const r = va(e, t);
  return rh(r), r;
}
// @__NO_SIDE_EFFECTS__
function Rd(e, t = !1, r = !0) {
  const n = va(e);
  return t || (n.equals = Od), n;
}
function ia(e) {
  if (nt !== null) {
    var t = Yu && nt === Yu ? nv : nt.f;
    ((t & 131072) !== 0 || !On && (t & 4194322) !== 0) && Io() && (Pn === null || !Pn.has(e)) && yv();
  }
}
function w(e, t, r = !1) {
  return ia(e), ai(e, t, r);
}
function ai(e, t, r = !1) {
  let n = r ? He(t) : t;
  return ga(e, n, na);
}
function Kv(e, t) {
  return ia(e), ga(e, t, na);
}
function ga(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = ut?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var o = Vn.ensure();
    (e.f & 67110914) === 2050 && Fs(e), o.capture(e, t, n, !1, r), Io() && Je !== null && (Je.f & 6240) === 0 && Og(e);
  } else vn && jc(e);
  return t;
}
function Jv(e) {
  Kv(e, e.v + 1);
}
function Qu(e) {
  ai(e, e.v + 1);
}
var Yv = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function ef(e) {
  return ((vn && !Hs && e.wv <= qs ? qt?.reverted_values.get(e) : void 0) ?? ut?.get(e) ?? e).v;
}
function He(e) {
  if (typeof e != "object" || e === null || Ui in e || Ad in e) return e;
  const t = yd(e);
  if (t !== Zu && t !== Qm) return e;
  var r = /* @__PURE__ */ new Map(), n = eo(e), i = /* @__PURE__ */ U(0), o = null, a = qi, l = (h) => {
    if (qi === a) return h();
    var v = nt, g = qi;
    en(null), of(a);
    var b = h();
    return en(v), of(g), b;
  }, c = e;
  n && r.set("length", /* @__PURE__ */ U(e.length, o));
  var u = "";
  let f = !1;
  function d(h) {
    if (!f) {
      f = !0, u = h, Xu(i, `${u} version`);
      for (const [v, g] of r) Xu(g, Xv(u, v));
      f = !1;
    }
  }
  var m = (h, v) => l(() => {
    var g = v?.writable ? v.value : Xt, b = /* @__PURE__ */ U(g, o);
    try {
      b.v = He(g);
    } catch {
    }
    return b;
  });
  return new Proxy(c, {
    defineProperty(h, v, g) {
      (!("value" in g) || g.configurable === !1 || g.enumerable === !1 || g.writable === !1) && wv(), ia(i);
      var b = r.get(v);
      return b === void 0 ? l(() => {
        var S = /* @__PURE__ */ U(g.value, o);
        return r.set(v, S), S;
      }) : ai(b, g.value, !0), !0;
    },
    deleteProperty(h, v) {
      ia(i);
      var g = r.get(v);
      if (g === void 0) {
        var b = xn(h, v);
        if (b === void 0) return !0;
        g = m(v, b), r.set(v, g);
      } else if (Vo(g) === Xt)
        return vn && jc(g, i), !0;
      return ai(g, Xt), Qu(i), !0;
    },
    get(h, v, g) {
      if (v === Ui) return e;
      var b = r.get(v);
      if (b === void 0) {
        var S = v in h, T = S ? xn(h, v) : void 0;
        (!S || T?.writable || !T && nt !== null) && (b = l(() => {
          var y = T ? He(h[v]) : Xt, _ = /* @__PURE__ */ U(y, o);
          return _;
        }), r.set(v, b));
      }
      if (b !== void 0) {
        var A = s(b);
        return A !== Xt ? A : Reflect.get(t, v, g);
      }
      return Reflect.get(h, v, g);
    },
    getOwnPropertyDescriptor(h, v) {
      this.has?.(h, v);
      var g = Reflect.getOwnPropertyDescriptor(h, v), b = r.get(v);
      if (b === void 0 && g === void 0 && nt !== null && (b = m(v, g), r.set(v, b)), b !== void 0) {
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
    has(h, v) {
      if (v === Ui) return !0;
      var g = r.get(v), b = g === void 0 && Reflect.has(h, v);
      return g !== void 0 || (Je !== null || nt !== null) && (!b || xn(h, v)?.writable) ? (g === void 0 && (g = l(() => {
        var S = b ? He(h[v]) : Xt, T = /* @__PURE__ */ U(S, o);
        return T;
      }), r.set(v, g)), s(g) !== Xt || v in t) : b;
    },
    set(h, v, g, b) {
      ia(i);
      var S = r.get(v), T = xn(h, v), A = S === void 0 ? T !== void 0 : Vo(S) !== Xt;
      if (!A && T === void 0 && v in h && (!(xn(t, v) ?? xn(Zu, v))?.writable || !Gl(h)))
        return !0;
      if (n && v === "length") for (var y = g; y < Vo(S); y += 1) {
        var _ = r.get(y + "");
        _ === void 0 && y in h && (_ = m(y + "", xn(h, y)), r.set(y + "", _)), _ !== void 0 && ai(_, Xt);
      }
      if (S === void 0)
        (!A || T?.writable) && (S = m(v, T), ai(S, He(g)), r.set(v, S));
      else {
        var E = l(() => He(g));
        ai(S, E);
      }
      if (T?.set && T.set.call(b, g), !A) {
        if (n && typeof v == "string") {
          var I = r.get("length"), C = Number(v);
          Number.isInteger(C) && C >= Vo(I) && ai(I, C + 1);
        }
        Qu(i);
      }
      return !0;
    },
    ownKeys(h) {
      s(i);
      var v = Reflect.ownKeys(h).filter((S) => {
        var T = r.get(S);
        return T === void 0 || ef(T) !== Xt;
      });
      for (var [g, b] of r) ef(b) !== Xt && !ev.call(h, g) && v.push(g);
      return v;
    },
    setPrototypeOf() {
      _v();
    }
  });
}
function Xv(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : Yv.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
function ds(e) {
  try {
    if (e !== null && typeof e == "object" && Ui in e) return e[Ui];
  } catch {
  }
  return e;
}
function Fd(e, t) {
  return Object.is(ds(e), ds(t));
}
var tf, Qv, Hd = Pd, jd = Pd;
function eg() {
  if (tf === void 0) {
    tf = window, Qv = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Hd = xn(t, "firstChild").get, jd = xn(t, "nextSibling").get, Gl(e) && (e[Kl] = void 0, e[Td] = null, e[Jl] = void 0, e.__e = void 0), Gl(r) && (r[Yl] = void 0);
  }
}
function tg(e) {
  return ue ? ue.createText(e) : document.createTextNode(e);
}
function ba() {
  return ue ? ue.createText("") : document.createTextNode("");
}
function gi() {
  return ue ? ue.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Nn(e) {
  return ue ? ue.getFirstChild(e) : Hd.call(e);
}
// @__NO_SIDE_EFFECTS__
function Xr(e) {
  return ue ? ue.getNextSibling(e) : jd.call(e);
}
function x(e, t) {
  if (!De) return /* @__PURE__ */ Nn(e);
  var r = /* @__PURE__ */ Nn(Xe);
  if (r === null) r = Qr(Xe, ba());
  else if (t && tn(r) !== 3) {
    var n = ba();
    return Ai(r, n), dr(n), n;
  }
  return t && js(r), dr(r), r;
}
function Ot(e, t = !1) {
  if (!De) {
    var r = /* @__PURE__ */ Nn(e);
    return ng(r) && Ii(r) === "" ? /* @__PURE__ */ Xr(r) : r;
  }
  if (t) {
    if (tn(Xe) !== 3) {
      var n = ba();
      return Xe && Ai(Xe, n), dr(n), n;
    }
    js(Xe);
  }
  return Xe;
}
function D(e, t = !1) {
  if (!De) return /* @__PURE__ */ Nn(e);
  var r = x(e, t);
  return k(e), r;
}
function p(e, t = 1, r = !1) {
  let n = De ? Xe : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ Xr(n);
  if (!De) return n;
  if (r) {
    if (tn(n) !== 3) {
      var o = ba();
      return n === null ? i && ig(i, o) : Ai(n, o), dr(o), o;
    }
    js(n);
  }
  return dr(n), n;
}
function Wc(e) {
  if (ue) {
    for (var t = ue.getFirstChild(e); t !== null; ) {
      var r = ue.getNextSibling(t);
      ue.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function Bd() {
  return ui === null ? !1 : (Je.f & xd) !== 0;
}
function $d(e, t, r) {
  return ue ? ue.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function Ji() {
  return ue ? ue.createFragment() : document.createDocumentFragment();
}
function rg(e = "") {
  return ue ? ue.createComment(e) : document.createComment(e);
}
function Uc(e, t, r = "") {
  if (ue) {
    ue.setAttribute(e, t, r);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function js(e) {
  if (ue || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && tn(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function ng(e) {
  return ue ? !!e && tn(e) === 8 : e instanceof Comment;
}
function tn(e) {
  if (e != null) {
    if (ue) {
      const t = ue.getNodeType(e);
      return sv[t];
    }
    return e.nodeType;
  }
}
function qc(e) {
  return ue ? "" : e.nodeName;
}
function Wd(e) {
  return ue ? ue.getLastChild(e) : e.lastChild;
}
function Zc(e) {
  return ue ? ue.getParent(e) : e.parentNode;
}
function Qr(e, t) {
  return ue ? (ue.insert(e, t, null), t) : e.appendChild(t);
}
function Ai(e, t) {
  if (ue) {
    var r = ue.getParent(e);
    ue.insert(r, t, e);
    return;
  }
  e.before(t);
}
function ig(e, t) {
  if (ue) {
    var r = ue.getParent(e), n = ue.getNextSibling(e);
    ue.insert(r, t, n);
    return;
  }
  e.after(t);
}
function Bs(e) {
  if (ue) {
    ue.remove(e);
    return;
  }
  e.remove();
}
function og(e, t) {
  return ue ? (ue.remove(t), t) : e.removeChild(t);
}
function ag(e, t) {
  if (ue) {
    ue.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Ii(e) {
  return ue ? ue.getText(e) : e.nodeValue;
}
function Gc(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function sg(e, t) {
  if (ue) {
    Gc(ue, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function lg(e, t) {
  if (ue) {
    Gc(ue, e, "checked", t);
    return;
  }
  e.checked = t;
}
function $s(e, t) {
  return ue ? ue.getAttribute(e, t) : e.getAttribute(t);
}
function vo(e, t) {
  if (ue) {
    ue.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function ic(e, t) {
  return ue ? ue.hasAttribute(e, t) : e.hasAttribute(t);
}
function cg(e, t) {
  ue && Rc({ operation: "innerHTML" }), e.innerHTML = t;
}
function ug(e, t) {
  return ue && Rc({ operation: "importNode" }), document.importNode(e, t);
}
function Ud(e, t, r, n) {
  if (ue) {
    ue.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function fg(e, t, r, n) {
  if (ue) {
    ue.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function dg(e, t) {
  return ue && Rc({ operation: "dispatchEvent" }), e.dispatchEvent(t);
}
function hg(e, t, r, n) {
  e.style.setProperty(t, r, n);
}
function pg(e, t) {
  e.style.removeProperty(t);
}
function mg(e, t) {
  if (ue) {
    ue.setAttribute(e, "style", t);
    return;
  }
  e.style.cssText = t;
}
function vg(e, t, r) {
  e.classList.toggle(t, r);
}
function gg(e) {
  var t = Je;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  In(e, t);
}
function In(e, t) {
  if (e === vi) throw e;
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
  Je === null && (nt === null && mv({ rune: e }), pv()), vn && hv({ rune: e });
}
function wg(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Dn(e, t) {
  var r = Je;
  r !== null && (r.f & 8192) !== 0 && (e |= Nc);
  var n = {
    ctx: nr,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | Jr | 512,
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
    r: ue
  }, i = n;
  if ((e & 4) !== 0)
    ra !== null ? ra.push(n) : Vn.ensure().schedule(n, Jr);
  else if (t !== null) {
    try {
      ya(n);
    } catch (a) {
      throw xr(n), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= Ls));
  }
  if (i !== null && (i.parent = r, r !== null && wg(i, r), nt !== null && (nt.f & 2) !== 0 && (e & 64) === 0)) {
    var o = nt;
    (o.effects ??= []).push(i);
  }
  return n;
}
function _g() {
  return nt !== null && !On;
}
function Ws(e) {
  const t = Dn(0, null);
  return Kt(t, 0), t.teardown = e, t;
}
function ir(e) {
  bg("$effect");
  var t = Je.f;
  if (!nt && (t & 32) !== 0 && nr !== null && !nr.i) {
    var r = nr;
    (r.e ??= []).push(e);
  } else return qd(e);
}
function qd(e) {
  return Dn(4, e);
}
var yg = !1;
function kg(e) {
  Vn.ensure();
  const t = Dn(64 | Ao, e);
  return () => {
    xr(t);
  };
}
function Sg(e) {
  Vn.ensure();
  const t = Dn(64 | Ao, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? go(t, () => {
      xr(t), n(void 0);
    }) : (xr(t), n(void 0));
  });
}
function Zd(e) {
  return Dn(4, e);
}
function xg(e) {
  return Dn(zc | Ao, e);
}
function Vc(e, t = 0) {
  return Dn(t, e);
}
function G(e, t = [], r = [], n = []) {
  Ev(n, t, r, (i) => {
    Dn(0, () => {
      e(...i.map(s));
    });
  });
}
function To(e, t = 0) {
  var r = Dn(16 | t, e);
  return r;
}
function Mr(e) {
  return Dn(32 | Ao, e);
}
function Gd(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = vn, n = qs, i = qt, o = nt;
    nf(!0), en(null);
    try {
      t.call(null);
    } catch (a) {
      In(a, e.parent);
    } finally {
      nf(r, n), ec(i), en(o);
    }
  }
}
function Kc(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    tu(n);
    var i = n.next;
    (n.f & 64) !== 0 ? (r !== null && Us(n), Vd(n)) : xr(n, t), n = i;
  }
}
function Ag(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 64) !== 0 ? (Us(t), Vd(t)) : (t.f & 32) === 0 && xr(t), t = r;
  }
}
function Vd(e) {
  e.parent = e.prev = e.next = null, Hv(e);
}
function xr(e, t = !0) {
  var r = !1, n = null;
  t && e.nodes !== null && e.nodes.end !== null && (Kd(e.nodes.start, e.nodes.end), r = !0), e.f |= Vl, Kc(e, t && !r), ru(e);
  var i = e.nodes && e.nodes.t;
  if (i !== null) for (const a of i) a.stop();
  Gd(e), e.f ^= Vl, e.f |= Sd;
  var o = e.parent;
  o !== null && o.first !== null && Us(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Kd(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Xr(e);
    Bs(e), e = r;
  }
}
function Us(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function go(e, t, r = !0) {
  var n = [];
  e.f |= 256, Jd(e, n, !0);
  var i = () => {
    r && xr(e), t && t();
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
function Jd(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= Nc;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const l of n) (l.is_global || r) && t.push(l);
    for (var i = e.first; i !== null; ) {
      var o = i.next;
      if ((i.f & 268435520) === 0) {
        var a = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        Jd(i, t, a ? r : !1);
      }
      i = o;
    }
  }
}
function fi(e) {
  if ((e.f & 8448) !== 0) {
    var t = (e.f & Gn) === 0;
    t && (e.f &= -257), Yd(e, !0, t);
  }
}
function Yd(e, t, r) {
  e.f &= ~Nc;
  var n = !1;
  ((e.f & 6144) !== 0 || n) && Vn.ensure().schedule(e, Lr);
  for (var i = e.first; i !== null; ) {
    var o = i.next, a = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
    (i.f & 268435776) === 0 && Yd(i, a ? t : !1, r), i = o;
  }
  var l = e.nodes && e.nodes.t;
  if (r && l !== null)
    for (const c of l) (c.is_global || t) && c.in();
}
function Jc(e, t) {
  if (e.nodes)
    for (var r = null, n = e.nodes.start, i = e.nodes.end; n !== null; ) {
      var o = n === i ? null : /* @__PURE__ */ Xr(n);
      Qr(t, n), n = o;
    }
}
var Ig = null;
function Tg(e) {
  De && /* @__PURE__ */ Nn(e) !== null && Wc(e);
}
var rf = !1;
function Xd() {
  rf || (rf = !0, Ud(document, "reset", (e) => {
    if (!(e.target instanceof HTMLFormElement)) return;
    const t = e.target;
    Promise.resolve().then(function r() {
      if (e.eventPhase !== Event.NONE) {
        setTimeout(r);
        return;
      }
      if (!e.defaultPrevented) {
        var n = Reflect.get(HTMLFormElement.prototype, "elements", t);
        for (const i of n) i[ea]?.();
      }
    });
  }, { capture: !0 }));
}
function hs(e) {
  var t = nt, r = Je;
  en(null), zn(null);
  try {
    return e();
  } finally {
    en(t), zn(r);
  }
}
function Qd(e, t, r, n = r) {
  e.addEventListener(t, () => hs(r));
  const i = e[ea];
  i ? e[ea] = () => {
    i(), n(!0);
  } : e[ea] = () => n(!0), Xd();
}
function eh(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || ds(r) === t) : e.includes(t);
}
function Eg(e, t) {
  if (eo(e) && t.some((a) => a !== null && typeof a == "object")) {
    var r = /* @__PURE__ */ new Map();
    for (var n of e) {
      var i = ds(n);
      i !== n && r.set(i, n);
    }
    for (var o = 0; o < t.length; o++) t[o] = r.get(t[o]) ?? t[o];
  }
  return He(t);
}
var vn = !1, qs = 0;
function nf(e, t = wa) {
  vn = e, qs = t;
}
var th = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, nt = null, Qa = null, On = !1;
function en(e) {
  nt = e;
}
var Je = null;
function zn(e) {
  Je = e;
}
var Pn = null;
function rh(e) {
  nt !== null && ((nt.f & 2097152) !== 0 || (nt.f & 2) !== 0) && (Pn ??= /* @__PURE__ */ new Set()).add(e);
}
var Bt = null, oa = null, kn = null;
function Og(e) {
  Qa !== null && (kn ??= []).push(e);
}
var wa = 1, nh = [], Gr = 1, fo = 1;
function Yc() {
  return fo - Gr - (Bt === null ? 0 : Bt.length);
}
var Pg = 0, qi = 0;
function of(e) {
  qi = e;
}
var di = 0, hi = null, ps = 0, oc = 0;
function Zs() {
  (di !== 0 || ut !== null) && (hi?.clear(), oc++, ps = Bc());
}
function Mg() {
  di = 0, hi = null;
}
function Ng(e) {
  if (hi !== null) {
    var t = hi.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Gs(e = !1) {
  return e || Zs(), ++wa;
}
function ih(e) {
  return ut === null ? (ss(e), e.wv) : (e.f & 2) !== 0 ? ls(e).wv : (ut.get(e) ?? e).wv;
}
function _a(e, t, r = null) {
  if (e !== null) {
    di !== 0 && ut !== null && (di += t.length, di > 1e5 && (hi ??= /* @__PURE__ */ new Map()));
    for (var n = 0; n < t.length; n++) {
      var i = ih(e[n]);
      if (bi(r)) return !0;
      if (i !== t[n]) return !1;
    }
  }
  return !0;
}
function Xc(e, t, r = null, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    if (bi(r)) return !1;
    var o = e[i];
    if ((o.f & 2) === 0) {
      if (ih(o) > t) return !0;
      continue;
    }
    var a = o;
    if (ut === null ? ss(o) : a = ls(o), bi(r)) return !1;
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
function oh(e) {
  return (e.f & 4194320) !== 0 && $t?.get_record(e) || e;
}
function Qc(e) {
  var t = (e.f & 2) !== 0 ? e.parent : e;
  return bi(t) ? null : t;
}
function bi(e) {
  return e !== null && (e.f & 16384) !== 0;
}
function Vs(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67110912) === 2048) return !0;
  var r = Qc(e);
  if ((t & 67108864) !== 0) {
    if (Xc(e.deps, e.wv, r)) return !0;
  } else {
    var n = oh(e), i = n.deps, o = n.dv;
    if (o === null) return !0;
    if (di !== 0 && (t & 514) === 2 && ut === null) {
      var a = e, l = ps;
      if (a.mv === l) return !1;
      if (!_a(i, o, r)) return !0;
      l === ps && !bi(r) && (a.mv = l);
    } else if (!_a(i, o, r)) return !0;
  }
  return bi(r) || (t & 512) !== 0 && Kt(e, 0), !1;
}
function ah(e, t, r, n = Jr) {
  var i = e.reactions;
  if (i !== null && !(Pn !== null && Pn.has(e)))
    for (var o = 0; o < i.length; o++) {
      var a = i[o];
      if ((a.f & 2) !== 0) {
        var l = a;
        if (l.mv === r) continue;
        l.mv = r, ah(l, t, r, Lr);
      } else t === a && Vn.ensure().schedule(t, n);
    }
}
var Nr = null, hn = !1;
function wi(e) {
  hn && e && hs(() => e.abort(Xl));
}
function ms(e, t, r = !1) {
  if (!(!hn || !t?.ac)) {
    for (var n = pr; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === $t || eu(je, n)))) return;
    wi(t.ac), t.ac = null;
  }
}
function zg(e, t) {
  var r = je, n = (t & 2) !== 0;
  if (!(n && vn && !Hs)) {
    var i = r === null || !r.is_fork;
    ms(e, $t?.records?.get(e), !0), (n ? ut === null || i && Cg(e) : i) && wi(e.ac);
    for (var o = pr; o !== null; o = o.next) eu(r, o) && ms(e, o.records?.get(e), !0);
  }
}
function sh(e) {
  wi(e.ac), e.ac = Nr;
}
function Cg({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function eu(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (ut === null || t.previous.size === 0 || e.folded.includes(t));
}
function tu(e) {
  if (!hn || (e.f & 134217728) === 0) return !1;
  e.f ^= iv, wi(e.ac), e.ac = null;
  for (var t = pr; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (wi(r.ac), r.ac = null);
  }
  return !0;
}
function Dg(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : $t !== null && $t === je;
}
function lh(e) {
  const t = je;
  var r = Bt, n = Gr, i = oa, o = kn, a = nt, l = Qa, c = Pn, u = nr, f = On, d = qi, m = e.f, h = e.deps;
  Gr = fo, Bt = null, oa = null, kn = null, nt = (m & 96) === 0 ? e : null, Pn = null, Qa = e, mo(e.ctx), On = !1, qi = ++Pg;
  var v = Nr;
  Nr = null, hn && (m & 134217728) !== 0 && zg(e, m);
  try {
    e.f |= Gu;
    var g = (0, e.fn)();
    if (e.f |= xd, sf(e, m, g, !1), kn !== null && Io() && !On && fo > Gr && (e.f & 6146) === 0)
      for (var b = Bc(), S = 0; S < kn.length; S++) ah(kn[S], e, b);
    return kn !== null && a !== null && a === l && a !== e && (o === null ? o = kn : o.push(...kn)), g;
  } catch (y) {
    var T = y;
    try {
      if (Dd && (m & 2) !== 0) throw y;
      T = gg(y);
    } finally {
      sf(e, m, T, T === y);
    }
    return T;
  } finally {
    var A = Nr?.signal;
    hn && t !== null && A !== void 0 && A.addEventListener("abort", () => {
      if (je !== null) {
        const y = qr(t);
        y !== je && y.linked && !y.is_fork && (je.merge_requests ??= /* @__PURE__ */ new Set()).add(y);
      }
    }), Bt !== null && af(Bt, Bt.length), h !== null && af(h, Yc()), e.f ^= Gu, fo = Gr, Gr = n, Bt = r, oa = i, kn = o, nt = a, Qa = l, Pn = c, mo(u), On = f, qi = d, Nr = v;
  }
}
function af(e, t) {
  if (Gr === 1) for (let r = 0; r < t; r++) e[r].rv = 0;
  else for (let r = t - 1; r >= 0; r--) e[r].rv = nh.pop();
}
function sf(e, t, r, n) {
  var i = e.deps, o = fo - Gr, a = e.dv;
  if ((e.f & 16384) !== 0) {
    wi(Nr);
    return;
  }
  if (hn && Nr !== null && (e.f & 134217728) === 0 && (wi(Nr), Nr = null), (t & 2) !== 0 && vn && !Hs) {
    jg(i, o, t, r, n);
    return;
  }
  if ((t & 2) !== 0 && ut === null && pr !== null && pr.next !== null && uh(e, t), Bt === null && ut === null && a !== null && o === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var l = 0; l < o; l++) a[l] = i[l].wv;
    a.length !== o && (a.length = o), (t & 2) !== 0 && ch(e, r, n), hn && (e.ac || Nr) && sh(e);
    return;
  }
  Lg(e, t, o, r, n);
}
function ch(e, t, r) {
  if (Dd && r) {
    e.dv = null, Kt(e, Jr);
    return;
  }
  var n = e.f & ~mi;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Gs(!0), n = r ? n | Kn : n & ~Kn), e.f = n, Ta(e);
}
function Lg(e, t, r, n, i) {
  var o = Dg(t), a = e.deps, l = a, c = Yc();
  (Bt !== null || c !== a?.length) && (l = c === 0 ? Bt : a.slice(0, c).concat(Bt ?? []));
  var u = (!o && ut === null ? e.dv : oa) ?? [];
  if (ut === null) for (var f = 0; f < r; f++) u[f] = l[f].wv;
  else for (f = 0; f < r; f++) {
    var d = l[f];
    (d.f & 2) === 0 ? u[f] = (ut.get(d) ?? d).wv : u[f] ??= -1;
  }
  if (ut !== null && (t & 2) !== 0) {
    var m = e, h = ut.get(m);
    for (o = h !== void 0 && h.wv !== m.wv, f = 0; !o && f < r; f++)
      d = l[f], o = u[f] !== d.wv || (d.f & 6144) !== 0;
    o || uh(m, t);
  }
  u.length !== r && (u.length = r);
  var v = o || dh(e), g = _g() && (e.f & 512) !== 0, b = e.edges;
  if (o && b !== null) {
    if (Bt !== null) {
      e.edges = b = b.slice();
      for (d of Bt) xo.call(b, d) || (b.push(d), g && (d.reactions ??= []).push(e));
    }
  } else if (!v && b === a) {
    if (b !== null) for (f = c; f < b.length; f++) vs(e, b[f]);
    if (g && Bt !== null) for (d of Bt) (d.reactions ??= []).push(e);
    e.edges = l;
  } else {
    var S = new Set(l);
    if (v) for (var T = pr; T !== null; T = T.next) for (d of T.records?.get(e)?.deps ?? []) S.add(d);
    var A = v ? Array.from(S) : l;
    for (d of b ?? []) S.delete(d) || vs(e, d);
    if (g) for (d of S) (d.reactions ??= []).push(e);
    e.edges = A;
  }
  if (o) {
    var y = $t;
    (y.records ??= /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: l,
      dv: u,
      v: n,
      e: i,
      wv: Rg(e, y, n, i),
      ac: Nr
    } : {
      deps: l,
      dv: u,
      ac: Nr
    });
  } else
    e.deps = l, e.dv = u, hn && (e.ac || Nr) && sh(e), (t & 2) !== 0 && (ch(e, n, i), $t?.records?.delete(e));
}
function uh(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = hn ? e.ac : null, o = i !== null && je !== null && je.is_fork && !i.signal.aborted, a = pr; a !== null; a = a.next) a !== $t && !a.records?.has(e) && (i === null || o || eu(je, a)) && (n ??= {
      deps: e.deps,
      dv: r.slice(),
      v: e.v,
      wv: e.wv,
      e: (t & Kn) !== 0
    }, (a.records ??= /* @__PURE__ */ new Map()).set(e, n));
    o && n !== void 0 && (n.ac = i, e.ac = null);
  }
}
function Rg(e, t, r, n) {
  return e.wv;
  if (!n) {
    var i;
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
}
function fh(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | Kn : r.f & ~Kn) & ~mi, Ta(r);
  }
  hn && wi(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function dh(e) {
  for (var t = pr; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Fg(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || dh(e))) {
    for (var n of t) (r === null || !xo.call(r, n)) && vs(e, n);
    e.edges = r;
  }
}
function hh(e, t) {
  var r = e.reactions ??= [];
  xo.call(r, t) || r.push(t);
}
function vs(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Ym.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (Bt === null || !xo.call(Bt, t))) {
    var o = t;
    if ((o.f & 512) !== 0 && (o.f ^= 512, ci?.delete(o)), o.v !== Xt && Ta(o), hn && tu(o)) {
      Zs(), Kt(o, Jr), o.dv = null;
      for (var a = pr; a !== null; a = a.next) a.records?.delete(o);
      ci?.delete(o);
    }
    Dv(o), ru(o);
  }
}
function ru(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) vs(e, t[r]);
}
function ya(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    Kt(e, 0);
    var r = Je;
    Je = e;
    var n = null;
    if (0)
      var i, o;
    try {
      if ((t & 16777232) !== 0 ? Ag(e) : Kc(e), Gd(e), (e.f & 16384) !== 0) return;
      var a = lh(e);
      if (e.teardown = typeof a == "function" ? a : null, (t & 96) === 0 && (e.wv = wa), 0)
        for (var l of e.edges) ;
    } finally {
      Je = r;
    }
  }
}
async function kr() {
  await Promise.resolve(), $c();
}
function s(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  Ig?.add(e);
  var i = null, o = !1;
  if (nt !== null && !On && !(Je !== null && (Je.f & 16384) !== 0) && (Pn === null || !Pn.has(e))) {
    n = r && (e.f & 512) === 0 && (nt.f & 512) !== 0;
    var a = nt.deps;
    if ((nt.f & 2097152) !== 0)
      e.rv < Gr && (Gr !== 1 && nh.push(e.rv), e.rv = fo++, Bt !== null ? Bt.push(e) : (a === null || a[e.rv - Gr] !== e) && (Bt = [e])), o = !0;
    else {
      i = nt;
      var l = nt.edges;
      (l === null || !xo.call(l, e)) && (nt.edges = l === null ? [e] : [...l, e]), hh(e, nt);
    }
  }
  if (0) {
    if (!On && $t === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (nt === null || (nt.f & 2097152) === 0) && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var c;
    if (0 && !e.trace) {
      if (c)
        var u, f;
    }
  }
  if (vn && !Hs) {
    var d = mh(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var m;
  if (r) {
    var h = e, v = (t & 32768) === 0 && h.edges === null;
    if (n && (h.f |= 512), (t & 512) === 0 && !v) {
      var g = di === 0;
      g && (di = 1, ps = Bc());
      try {
        ut === null ? ss(h) : m = ls(h);
      } finally {
        g && Mg(), n && (zd(h), ph(h));
      }
    } else ut === null ? ss(h) : m = ls(h);
    if (m !== void 0 && o) {
      var b = e.rv - Gr, S = oa ??= new Array(b + 1), T = S[b];
      T === void 0 ? S[b] = m.wv : T !== m.wv && (S[b] = -1);
    }
  } else ut !== null && (m = ut.get(e));
  if (i !== null && Hg(i, e, m === void 0 ? e.wv : m.wv), m !== void 0 && m !== e) {
    if (m.e) throw m.v;
    return m.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Hg(e, t, r) {
  var n = oh(e), i = n.deps;
  n.dv !== null && (i === null || !xo.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function ph(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      hh(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (zd(t), ph(t));
}
function jg(e, t, r, n, i) {
  for (var o = 0, a = Yc(), l = 0; l < t; l++) {
    var c = l < a ? e[l] : Bt[l - a];
    o = Math.max(o, vh(c));
  }
  th = {
    v: n,
    wv: o,
    e: i,
    assigned: (r & mi) !== 0
  };
}
function mh(e) {
  var t = e.wv > qs ? void 0 : qt?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (qt ?? cs()).derived_cache ??= /* @__PURE__ */ new Map(), i = n.get(r);
  if (i !== void 0) return i;
  var o = t ?? ut?.get(r), a = o === void 0 ? (r.f & mi) !== 0 : o.assigned, l = o === void 0 && !a ? r.dv : null, c = r.deps ?? [], u = a || l !== null, f = l?.length ?? c.length;
  o ??= {
    v: r.v,
    wv: r.wv,
    e: (r.f & Kn) !== 0,
    assigned: (r.f & mi) !== 0
  };
  for (var d = 0; u && d < f; d++) {
    var m = vh(c[d]);
    u = l === null ? m <= o.wv : m === l[d];
  }
  return u ? i = o : (Fs(r), i = th, o.wv < i.wv && !o.e && !i.e && r.equals.call(o, i.v) && (i.wv = o.wv)), n.set(r, i), i;
}
function vh(e) {
  return (mh(e) ?? ut?.get(e) ?? e).wv;
}
function Ti(e) {
  var t = On;
  try {
    return On = !0, e();
  } finally {
    On = t;
  }
}
var Bg = [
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
], wT = [
  ...Bg,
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
], $g = ["touchstart", "touchmove"];
function Wg(e) {
  return $g.includes(e);
}
var Ug = [
  "$state",
  "$state.raw",
  "$state.deep",
  "$derived",
  "$derived.deep",
  "$derived.by"
], _T = [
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
], Ko = /* @__PURE__ */ Symbol("events"), es = /* @__PURE__ */ Symbol("propagation stopped at"), gh = /* @__PURE__ */ new Set(), ac = /* @__PURE__ */ new Set();
function ho(e) {
  if (!De) return;
  vo(e, "onload"), vo(e, "onerror");
  const t = e.__e;
  t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
    e.isConnected && dg(e, t);
  }));
}
function qg(e, t, r, n = {}) {
  var i = ue != null;
  function o(...a) {
    if (i) return hs(() => r?.apply(this, a));
    var l = a[0];
    if (n.capture || sc.call(t, l), n.capture || l[es] !== t) return hs(() => r?.call(this, l));
  }
  return Ud(t, e, o, n), o;
}
function rr(e, t, r, n, i) {
  var o = {
    capture: n,
    passive: i
  }, a = qg(e, t, r, o);
  ue == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Ws(() => {
    fg(t, e, a, o);
  });
}
function M(e, t, r) {
  (t[Ko] ??= {})[e] = r;
}
function Yt(e) {
  for (var t = 0; t < e.length; t++) gh.add(e[t]);
  for (var r of ac) r(e);
}
var Ba = /* @__PURE__ */ new Map();
function Zg(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var o = n[i];
      if (!t.has(o)) {
        t.add(o);
        var a = Wg(o);
        for (const u of [e, document]) {
          var l = Ba.get(u);
          l === void 0 && (l = /* @__PURE__ */ new Map(), Ba.set(u, l));
          var c = l.get(o);
          c === void 0 ? (u.addEventListener(o, sc, { passive: a }), l.set(o, 1)) : l.set(o, c + 1);
        }
      }
    }
  };
  return r(Ds(gh)), ac.add(r), () => {
    for (var n of t) for (const a of [e, document]) {
      var i = Ba.get(a), o = i.get(n);
      --o == 0 ? (a.removeEventListener(n, sc), i.delete(n), i.size === 0 && Ba.delete(a)) : i.set(n, o);
    }
    ac.delete(r);
  };
}
var xl = null, Al = !1;
function sc(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[es] === t)) {
    r || delete e[es];
    var n = t.ownerDocument, i = e.type, o = e.composedPath?.() || [], a = o[0] || e.target;
    xl = e, Al || (Al = !0, setTimeout(() => {
      Al = !1, xl = null;
    }));
    var l = 0, c = xl === e && e[Ko];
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
    if (a = o[l] || e.target, a !== t) {
      Mc(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || n;
        }
      });
      var d = nt, m = Je;
      en(null), zn(null);
      try {
        for (var h, v = []; a !== null && a !== t; ) {
          try {
            var g = a[Ko]?.[i];
            g != null && (!a.disabled || e.target === a) && g.call(a, e);
          } catch (b) {
            h ? v.push(b) : h = b;
          }
          if (e.cancelBubble) {
            r || (e[es] = t);
            break;
          }
          l++, a = l < o.length ? o[l] : null;
        }
        if (h) {
          for (let b of v) queueMicrotask(() => {
            throw b;
          });
          throw h;
        }
      } finally {
        a = null, e[Ko] = t, delete e.currentTarget, en(d), zn(m);
      }
    }
  }
}
var Gg = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Vg(e) {
  return Gg?.createHTML(e) ?? e;
}
function Kg(e) {
  var t = $d("template");
  return cg(t, Vg(e.replaceAll("<!>", "<!---->"))), t.content;
}
function pi(e, t) {
  var r = Je;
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
    if (De)
      return pi(Xe, null), Xe;
    n === void 0 && (n = Kg(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ Nn(n)));
    var o = ug(n, !0);
    return r ? pi(/* @__PURE__ */ Nn(o), Wd(o)) : pi(o, o), o;
  };
}
function un(e = "") {
  if (!De) {
    var t = tg(e + "");
    return pi(t, t), t;
  }
  var r = Xe;
  return tn(r) !== 3 ? (Ai(r, r = ba()), dr(r)) : js(r), pi(r, r), r;
}
function Yr() {
  if (De)
    return pi(Xe, null), Xe;
  var e = Ji(), t = rg(""), r = gi();
  return Qr(e, t), Qr(e, r), pi(t, r), e;
}
function N(e, t) {
  if (De) {
    var r = Je;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = Xe), Ia();
    return;
  }
  e !== null && Ai(e, t);
}
var Jg = Ls | Ao, lf = !1, Yg = class {
  parent;
  is_pending = !1;
  transform_error;
  #t;
  #r = De ? Xe : null;
  #e;
  #a;
  #i;
  #o = null;
  #n = null;
  #s = null;
  #l = null;
  local_pending_count = 0;
  #h = !1;
  #f = [];
  effect_pending = null;
  effect_pending_subscriber = null;
  constructor(e, t, r, n) {
    this.#t = e, this.#e = t, this.#a = (i) => {
      var o = Je;
      o.b = this, o.f |= 128, r(i);
    }, this.parent = Je.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), this.#i = To(() => {
      if (De) {
        const i = Dc(this.#r);
        Ia();
        const o = !1;
        if (i.startsWith("[?")) {
          const a = JSON.parse(i.slice(2));
          this.#d(a);
        } else o ? this.#w() : this.#b();
      } else this.#v();
    }, Jg), De && (this.#t = Xe);
  }
  #b() {
    var e = De;
    try {
      this.#o = Mr(() => this.#a(this.#t));
    } catch (t) {
      e && Kr(!0), this.error(t);
    }
  }
  #d(e) {
    const t = this.#e.failed, { reset: r, invoke_onerror: n } = this.#m(e);
    qn(n), t && (this.#s = Mr(() => {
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
        t = !0, r && kv(), this.#s !== null && go(this.#s, () => {
          this.#s = null;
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
            In(o, this.#i && this.#i.parent);
          }
      }
    };
  }
  #c() {
    return (this.#i.f & (Sd | Vl)) !== 0;
  }
  #w() {
    const e = this.#e.pending;
  }
  #v() {
    try {
      this.local_pending_count = 0, this.#o = Mr(() => {
        this.#a(this.#t);
      });
      const r = void 0;
      var e = Vn.ensure();
      if (r && !this.is_ready(e)) {
        this.is_pending = !0;
        var t = this.#l = Ji();
        Jc(this.#o, t), this.#n = Mr(() => r(this.#t)), Rv.add(this);
      }
    } catch (r) {
      this.error(r);
    }
  }
  defer_effect(e) {
    this.#f.push(e);
  }
  #p(e) {
    var t = Je, r = nt, n = nr;
    zn(this.#i), en(this.#i), mo(this.#i.ctx);
    var i = null;
    try {
      return Vn.ensure().with_view(e);
    } finally {
      zn(t), en(r), mo(n);
    }
  }
  is_ready(e) {
    return e.is_boundary_ready(this.#o);
  }
  reveal() {
    if (this.is_pending = !1, this.#n && go(this.#n, () => {
      this.#n = null;
    }), this.#l) {
      var e = null;
      Ai(this.#t, this.#l), this.#l = null;
    }
  }
  queue_effects(e) {
    for (const t of this.#f)
      Kt(t, Jr), e.push(t);
    this.#f.length = 0;
  }
  update_effect_pending(e) {
  }
  error(e) {
    if (e === vi || !lf || !this.#e.onerror && !this.#e.failed) throw e;
    this.#_(e);
  }
  #_(e) {
    if (!lf) return;
    this.#o && (xr(this.#o), this.#o = null), this.#n && (xr(this.#n), this.#n = null), this.#s && (xr(this.#s), this.#s = null), De && (dr(this.#r), zr(), dr(as()));
    let t = this.#e.failed;
    const r = (n) => {
      if (this.#c()) return;
      const { reset: i, invoke_onerror: o } = this.#m(n);
      o(), t && !this.#c() && (this.#s = this.#p(() => {
        try {
          return Mr(() => {
            var a = Je;
            a.b = this, a.f |= 128, t(this.#t, () => n, () => i);
          });
        } catch (a) {
          return In(a, this.#i.parent), null;
        }
      }));
    };
    qn(() => {
      if (!this.#c()) {
        var n;
        try {
          n = this.transform_error(e);
        } catch (i) {
          In(i, this.#i && this.#i.parent);
          return;
        }
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(r, (i) => In(i, this.#i && this.#i.parent)) : r(n);
      }
    });
  }
}, cf = !0;
function R(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[Yl] ??= Ii(e)) && (e[Yl] = r, ag(e, `${r}`));
}
function nu(e, t) {
  return bh(e, t);
}
function Xg(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = De, i = Xe;
  try {
    for (var o = /* @__PURE__ */ Nn(r); o && (tn(o) !== 8 || Ii(o) !== "["); ) o = /* @__PURE__ */ Xr(o);
    if (!o) throw vi;
    Kr(!0), dr(o);
    const a = bh(e, {
      ...t,
      anchor: o
    });
    return Kr(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((l) => l.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== vi && console.warn("Failed to hydrate: ", a), t.recover === !1 && gv(), Wc(r), Kr(!1), nu(e, t);
  } finally {
    Kr(n), dr(i);
  }
}
function bh(e, t) {
  var r = void 0, n = Cc;
  os(!1);
  try {
    return Qg(e, t);
  } finally {
    os(n);
  }
}
function Qg(e, { target: t, anchor: r, props: n = {}, events: i, context: o, intro: a = !0, transformError: l, renderer: c }) {
  var u = void 0, f = Sg(() => {
    var d = r ?? Qr(t, gi());
    new Yg(d, { pending: () => {
    } }, (h) => {
      xt({});
      var v = nr;
      if (o && (v.c = o), i && (n.$$events = i), De && pi(h, null), cf = a, u = e(h, n) || Fc(), cf = !0, De && (Je.nodes.end = Xe, Xe === null || tn(Xe) !== 8 || Ii(Xe) !== "]"))
        throw Rs(), vi;
      At();
    }, l);
    var m = c ? null : Zg(t);
    return () => {
      if (m?.(), d !== r) {
        var h = Zc(d);
        h && og(h, d);
      }
    };
  });
  return lc.set(u, f), u;
}
var lc = /* @__PURE__ */ new WeakMap();
function wh(e, t) {
  const r = lc.get(e);
  return r ? (lc.delete(e), r(t)) : Promise.resolve();
}
var _h = class {
  anchor;
  #t = /* @__PURE__ */ new Map();
  #r = /* @__PURE__ */ new Map();
  #e = /* @__PURE__ */ new Map();
  #a = /* @__PURE__ */ new Set();
  #i = !0;
  #o = null;
  #n = null;
  constructor(e, t = !0) {
    this.anchor = e, this.#i = t, this.#o = ue;
  }
  #s(e, t) {
    if (this.#t.has(t)) {
      if (e && t.is_skipped(e)) {
        Kt(e, Jr), this.#l(t);
        return;
      }
      var r = null, n = this.#t.get(t), i = this.#r.get(n);
      if (i)
        fi(i), this.#a.delete(n);
      else {
        var o = this.#e.get(n);
        o && (this.#r.set(n, o.effect), this.#e.delete(n), Bs(Wd(o.fragment)), Ai(this.anchor, o.fragment), i = o.effect, i.f &= ~Gn, fi(i));
      }
      this.#l(t);
      for (const [a, l] of this.#r) {
        if (a === n || this.#a.has(a)) continue;
        const c = () => {
          if (Array.from(this.#t.values()).includes(a)) {
            var u = Ji();
            Jc(l, u), l.f |= Gn, fi(l), Qr(u, gi()), this.#e.set(a, {
              effect: l,
              fragment: u
            });
          } else xr(l);
          this.#a.delete(a), this.#r.delete(a);
        };
        this.#i || !i ? (this.#a.add(a), go(l, c, !1)) : c();
      }
    }
  }
  #l = (e) => {
    for (const r of this.#t.keys()) (r === e || !r.linked) && this.#t.delete(r);
    const t = Array.from(this.#t.values());
    for (const [r, n] of this.#e) t.includes(r) || (xr(n.effect), this.#e.delete(r));
  };
  ensure(e, t) {
    var r = je, n = Bd();
    if (t && !this.#r.has(e) && !this.#e.has(e))
      if (n) {
        var i = Ji(), o = gi();
        Qr(i, o);
        var a = Mr(() => t(o));
        a.f |= Gn, r.unskip_new_effect(a), this.#e.set(e, {
          effect: a,
          fragment: i
        });
      } else this.#r.set(e, Mr(() => t(this.anchor)));
    if (this.#t.set(r, e), De && (this.anchor = Xe), n) {
      for (const [c, u] of this.#r) c === e ? r.unskip_effect(u) : r.skip_effect(u);
      for (const [c, u] of this.#e) c === e ? r.unskip_effect(u.effect) : r.skip_effect(u.effect);
      this.#n ??= this.#s.bind(this, Je), r.oncommit(this.#n), r.ondiscard(this.#l);
    } else if (this.#s(null, r), r !== null && r.has_skipped_branches) {
      var l = this.#r.get(e);
      l !== void 0 && r.unskip_effect(l);
    }
  }
};
function ie(e, t, r = !1) {
  var n;
  De && (n = Xe, Ia());
  var i = new _h(e);
  function o(a, l) {
    if (De) {
      var c = Dc(n);
      if (a !== parseInt(c.substring(1))) {
        var u = as();
        dr(u), i.anchor = u, Kr(!1), i.ensure(a, l), Kr(!0);
        return;
      }
    }
    i.ensure(a, l);
  }
  To(() => {
    var a = !1;
    t((l, c = 0) => {
      a = !0, o(c, l);
    }), a || o(-1, null);
  }, r ? Ls : 0);
}
var eb = /* @__PURE__ */ Symbol("NaN");
function yh(e, t, r) {
  De && Ia();
  var n = new _h(e), i = !Io();
  To(() => {
    var o = t();
    o !== o && (o = eb), i && o !== null && typeof o == "object" && (o = {}), n.ensure(o, r);
  });
}
function Sr(e) {
  return typeof e == "object" ? tb(e) : e ?? "";
}
var gs = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function tb(e) {
  var t = [], r = /* @__PURE__ */ new Map();
  function n(a) {
    var l = t.length;
    if (t.push(a), !gs.test(a)) {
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
      } else if (eo(a)) for (var c = 0; c < a.length; c++) o(a[c]);
      else if (typeof a == "object") for (var u in a) {
        var f = a[u];
        if (f && u) o(u);
        else if (f === !1) for (var d of u.split(gs)) {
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
function rb(e, t) {
  for (var r = 0; (r = e.indexOf(t, r)) >= 0; ) {
    var n = r + t.length;
    if ((r === 0 || gs.test(e[r - 1])) && (n === e.length || gs.test(e[n]))) {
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
function uf(e, t = !1) {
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
      var c = 0, u = "", f = null;
      const v = e.length;
      for (var d = 0; d <= v; d++) {
        var m = e[d];
        if (o)
          o === m && (o = !1);
        else if (m === "/" && e[d + 1] === "*") {
          var h = e.indexOf("*/", d + 2);
          if (h === -1) break;
          u += e.slice(c, d), d = h + 1, c = d + 1;
        } else m === '"' || m === "'" ? o = m : m === "(" ? a++ : m === ")" ? a-- : a === 0 && (m === ":" && f === null ? f = Il((u + e.slice(c, d)).trim()) : (m === ";" || d === v) && (f !== null && !l.includes(f) && (u += e.slice(c, d), r += " " + u.trim() + ";"), c = d + 1, u = "", f = null));
      }
    }
    return n && (r += uf(n)), i && (r += uf(i, !0)), r = r.trim(), r === "" ? null : r;
  }
  return e == null ? null : String(e);
}
function bo(e, t) {
  return t;
}
function ob(e, t, r) {
  for (var n = [], i = t.length, o, a = 0; a < i; a++) {
    let f = t[a];
    go(f, () => {
      if (o) {
        if (o.pending.delete(f), o.done.add(f), o.pending.size === 0) {
          var d = e.outrogroups;
          cc(e, Ds(o.done)), d.delete(o), d.size === 0 && (e.outrogroups = null);
        }
      } else n.push(f);
    }, !1);
  }
  if (n.length === i) {
    var l = r !== null && e.pending.size === 0;
    if (l) {
      var c = r, u = Zc(c);
      Wc(u), Qr(u, c), e.items.clear();
    }
    cc(e, t, !l);
  } else {
    o = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const f of n) o.pending.delete(f);
    (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
  }
}
function kh(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values()) for (const n of r) t.add(e.items.get(n).e);
  return t;
}
function cc(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? kh(e) : void 0, i = 0; i < t.length; i++) {
    var o = t[i];
    if (n?.has(o)) {
      o.f |= Gn;
      const a = Ji();
      Jc(o, a), fi(o), o !== e.effect.last && (cn(e, o.prev, o.next), cn(e, e.effect.last, o), cn(e, o, null));
    } else xr(t[i], r);
  }
}
function ab(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var ff = /* @__PURE__ */ new WeakMap(), df = {};
function hf() {
  var e = ff.get(ue ?? df);
  if (e) return e;
  var t = gi();
  if (ue) {
    var r = Ji();
    Qr(r, t);
  }
  return ff.set(ue ?? df, t), t;
}
function it(e, t, r, n, i, o = null) {
  var a = e, l = /* @__PURE__ */ new Map(), c = (t & 4) !== 0, u = ue;
  if (c) {
    var f = e;
    a = De ? dr(/* @__PURE__ */ Nn(f)) : Qr(f, gi());
  }
  De && Ia();
  var d = null, m = /* @__PURE__ */ Hc(() => {
    var A = r();
    return eo(A) ? A : A == null ? [] : Ds(A);
  }), h = /* @__PURE__ */ new Map(), v = 0;
  function g(A) {
    if ((T.effect.f & 16384) === 0) {
      var y = null;
      if (T.pending.delete(A), v !== 1) {
        var _ = s(m);
        T.fallback = d, sb(T, _, a, t, n), d !== null && (_.length === 0 ? (d.f & 268435456) === 0 ? fi(d) : (d.f ^= Gn, Jo(d, null, a)) : go(d, () => {
          d = null;
        })), S();
      }
    }
  }
  function b(A) {
    T.pending.delete(A), (T.effect.f & 16384) === 0 && S();
  }
  function S() {
    for (var A, y = T.effect.last; y !== null; ) {
      var _ = y.prev;
      if ((y.f & 32) !== 0 && y !== d) {
        if ((y.f & 268435456) === 0) break;
        A ??= kh(T), !A.has(y) && !ab(T, y) && xr(y);
      }
      y = _;
    }
  }
  var T = {
    effect: To(() => {
      var A = ++v === 1, y = s(m), _ = y.length;
      let E = !1;
      De && Dc(a) === "[!" != (_ === 0) && (a = as(), dr(a), Kr(!1), E = !0);
      for (var I = /* @__PURE__ */ new Set(), C = je, z = Bd() || !1, W = 0; W < _; W += 1) {
        De && tn(Xe) === 8 && Ii(Xe) === "]" && (a = Xe, E = !0, Kr(!1));
        var q = y[W], le = n(q, W);
        if (0)
          var re;
        var Z = A ? null : l.get(le);
        Z ? (Z.v && ga(Z.v, q), Z.i && ga(Z.i, W), z && C.unskip_effect(Z.e)) : (Z = lb(l, A ? a : hf(), q, le, W, i, t, r), A || (Z.e.f |= Gn), z && C.unskip_new_effect(Z.e), l.set(le, Z)), I.add(le);
      }
      if (_ === 0 && o && !d && (A ? d = Mr(() => o(a)) : (d = Mr(() => o(hf())), d.f |= Gn, z && C.unskip_new_effect(d))), z && d !== null && (_ === 0 ? C.unskip_effect(d) : C.skip_effect(d)), _ > I.size && dv({
        a: "",
        b: "",
        value: ""
      }), De && _ > 0 && dr(as()), !A || z) {
        if (h.set(C, I), z) {
          if (l.size !== I.size)
            for (const [ce, Te] of l) I.has(ce) || C.skip_effect(Te.e);
          C.oncommit(g), C.ondiscard(b);
        } else if (g(C), C !== null && C.has_skipped_branches) {
          for (const ce of I) {
            var ge = l.get(ce);
            ge !== void 0 && C.unskip_effect(ge.e);
          }
          _ === 0 && d !== null && C.unskip_effect(d);
        }
      }
      E && Kr(!0), s(m);
    }),
    flags: t,
    items: l,
    pending: h,
    outrogroups: null,
    fallback: d
  };
  De && (a = Xe);
}
function qo(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function sb(e, t, r, n, i) {
  var o = (n & 8) !== 0, a = t.length, l = e.items, c = qo(e.effect.first), u, f = null, d, m = [], h = [], v, g, b, S;
  if (o) for (S = 0; S < a; S += 1)
    v = t[S], g = i(v, S), b = l.get(g).e, (b.f & 268435456) === 0 && (b.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(b));
  for (S = 0; S < a; S += 1) {
    if (v = t[S], g = i(v, S), b = l.get(g).e, e.outrogroups !== null) for (const q of e.outrogroups)
      q.pending.delete(b), q.done.delete(b);
    if ((b.f & 8192) !== 0 && (fi(b), o && (b.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(b))), (b.f & 268435456) !== 0)
      if (b.f ^= Gn, o && b.nodes?.a?.unfix(), b === c)
        Jo(b, null, r), fi(b);
      else {
        var T = f ? f.next : c;
        b === e.effect.last && (e.effect.last = b.prev), b.prev && (b.prev.next = b.next), b.next && (b.next.prev = b.prev), cn(e, f, b), cn(e, b, T), Jo(b, T, r), fi(b), f = b, m = [], h = [], c = qo(f.next);
        continue;
      }
    if (b !== c) {
      if (u !== void 0 && u.has(b)) {
        if (m.length < h.length) {
          var A = h[0], y;
          f = A.prev;
          var _ = m[0], E = m[m.length - 1];
          for (y = 0; y < m.length; y += 1) Jo(m[y], A, r);
          for (y = 0; y < h.length; y += 1) u.delete(h[y]);
          cn(e, _.prev, E.next), cn(e, f, _), cn(e, E, A), c = A, f = E, S -= 1, m = [], h = [];
        } else
          u.delete(b), Jo(b, c, r), cn(e, b.prev, b.next), cn(e, b, f === null ? e.effect.first : f.next), cn(e, f, b), f = b;
        continue;
      }
      for (m = [], h = []; c !== null && c !== b; )
        (u ??= /* @__PURE__ */ new Set()).add(c), h.push(c), c = qo(c.next);
      if (c === null) continue;
    }
    (b.f & 268435456) === 0 && m.push(b), f = b, c = qo(b.next);
  }
  if (e.outrogroups !== null) {
    for (const q of e.outrogroups) q.pending.size === 0 && (cc(e, Ds(q.done)), e.outrogroups?.delete(q));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var I = [];
    if (u !== void 0)
      for (b of u) (b.f & 8192) === 0 && I.push(b);
    for (; c !== null; )
      (c.f & 268443648) === 0 && c !== e.fallback && I.push(c), c = qo(c.next);
    var C = I.length;
    if (C > 0) {
      var z = (n & 4) !== 0 && a === 0 ? r : null;
      if (o) {
        for (S = 0; S < C; S += 1) {
          var W = I[S].nodes?.a;
          W?.measure(), W?.capture_size();
        }
        for (S = 0; S < C; S += 1) I[S].nodes?.a?.set_position();
        for (S = 0; S < C; S += 1) I[S].nodes?.a?.set_transform();
      }
      ob(e, I, z);
    }
  }
  o && qn(() => {
    if (d !== void 0)
      for (b of d) b.nodes?.a?.apply();
  });
}
function lb(e, t, r, n, i, o, a, l) {
  var c = (a & 1) !== 0 ? (a & 16) === 0 ? /* @__PURE__ */ Rd(r, !1, !1) : va(r) : null, u = (a & 2) !== 0 ? va(i) : null;
  return {
    v: c,
    i: u,
    e: Mr(() => (o(t, c ?? r, u ?? i, l), () => {
      e.delete(n);
    }))
  };
}
function Jo(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, o = t && (t.f & 268435456) === 0 ? t.nodes.start : r; n !== null; ) {
      var a = /* @__PURE__ */ Xr(n);
      if (Ai(o, n), n === i) return;
      n = a;
    }
}
function cn(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Sh(e, t) {
  let r = null, n = De;
  var i;
  if (De) {
    r = Xe;
    for (var o = /* @__PURE__ */ Nn(document.head); o !== null && (tn(o) !== 8 || Ii(o) !== e); ) o = /* @__PURE__ */ Xr(o);
    if (o === null) Kr(!1);
    else {
      var a = /* @__PURE__ */ Xr(o);
      Bs(o), dr(a);
    }
  }
  De || (i = Qr(document.head, gi()));
  try {
    To(() => {
      var l = Mr(() => {
        Ws(() => {
          var c = l?.nodes;
          c?.end && Zc(c.start) && Kd(c.start, c.end);
        }), t(i);
      });
      De || (l.nodes === null ? l.nodes = {
        start: i,
        end: i,
        a: null,
        t: null
      } : l.nodes.end = i);
    });
  } finally {
    n && (Kr(!0), dr(r));
  }
}
function Ke(e, t, r, n, i, o) {
  var a = e[Kl];
  if (De || a !== r || a === void 0) {
    var l = nb(r, n, o);
    (!De || l !== $s(e, "class")) && (l == null ? vo(e, "class") : t ? e.className = l : Uc(e, "class", l)), e[Kl] = r;
  } else if (o && i !== o) for (var c in o) {
    var u = !!o[c];
    (i == null || u !== !!i[c]) && vg(e, c, u);
  }
  return o;
}
function Tl(e, t = {}, r, n) {
  for (var i in r) {
    var o = r[i];
    t[i] !== o && (r[i] == null ? pg(e, i) : hg(e, i, o, n));
  }
}
function Jn(e, t, r, n) {
  var i = e[Jl];
  if (De || i !== t) {
    var o = ib(t, n);
    (!De || o !== $s(e, "style")) && (o == null ? vo(e, "style") : mg(e, o)), e[Jl] = t;
  } else n && (Array.isArray(n) ? (Tl(e, r?.[0], n[0]), Tl(e, r?.[1], n[1], "important")) : Tl(e, r, n));
  return n;
}
function cb(e, t) {
  if (ue) {
    Gc(ue, e, "selected", t);
    return;
  }
  t ? ic(e, "selected") || Uc(e, "selected", "") : vo(e, "selected");
}
function ub(e, t) {
  var r = e.__defaultValue, n = e.multiple, i = n ? r ?? [] : null;
  if (!(n && !eo(i))) {
    var o = e.selectedIndex, a = t && n ? new Set(e.selectedOptions) : null;
    for (var l of e.options) {
      var c = po(l);
      cb(l, n ? eh(i, c) : Fd(c, r));
    }
    if (t)
      if (a !== null) for (l of e.options) {
        var u = a.has(l);
        l.selected !== u && (l.selected = u);
      }
      else e.selectedIndex !== o && (e.selectedIndex = o);
  }
}
function si(e, t, r = !1) {
  if (e.multiple) {
    if (t == null) return;
    if (!eo(t)) return cv();
    for (var n of e.options) n.selected = eh(t, po(n));
    return;
  }
  for (n of e.options) {
    var i = po(n);
    if (Fd(i, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function ji(e) {
  var t = new MutationObserver((r) => {
    r.every(db) || ("__defaultValue" in e && ub(e, !1), "__value" in e && si(e, e.__value));
  });
  t.observe(e, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["value"]
  }), Ws(() => {
    t.disconnect();
  });
}
function fb(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet(), i = !0;
  Qd(e, "change", (o) => {
    var a = o ? "[selected]" : ":checked", l;
    if (e.multiple) l = [].map.call(e.querySelectorAll(a), po);
    else {
      var c = e.querySelector(a) ?? e.querySelector("option:not([disabled])");
      l = c && po(c);
    }
    r(l), e.__value = l, je !== null && n.add(je);
  }), Zd(() => {
    var o = t();
    if (e === document.activeElement && n.has($t)) {
      if (e.multiple && eo(o)) for (let l = 0; l < o.length; l++) o[l];
      return;
    }
    if (si(e, o, i), i && o === void 0) {
      var a = e.querySelector(":checked");
      a !== null && (o = po(a), r(o));
    }
    e.__value = o, i = !1;
  });
}
function po(e) {
  return "__value" in e ? e.__value : e.value;
}
function db(e) {
  if (e.target.closest("selectedcontent") !== null) return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((r) => r.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
var hb = /* @__PURE__ */ Symbol("is custom element"), pb = /* @__PURE__ */ Symbol("is html"), mb = av ? "link" : "LINK";
function Ue(e) {
  if (De) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, ic(e, "value")) {
          var n = e.value;
          J(e, "value", null), e.value = n;
        }
        if (ic(e, "checked")) {
          var i = e.checked;
          J(e, "checked", null), e.checked = i;
        }
      }
    };
    e[ea] = r, qn(r), Xd();
  }
}
function $n(e, t) {
  var r = iu(e);
  r.value === (r.value = t ?? void 0) || ue == null && typeof t == "string" && e.value === t || sg(e, t);
}
function _r(e, t) {
  var r = iu(e);
  r.checked !== (r.checked = t ?? void 0) && lg(e, t);
}
function J(e, t, r, n) {
  var i = iu(e);
  if (De && (i[t] = $s(e, t), t === "src" || t === "srcset" || t === "href" && qc(e) === mb)) {
    n || void 0;
    return;
  }
  var o = i[t];
  o !== (i[t] = r) && (r == null ? vo(e, t) : typeof r != "string" && gb(e).has(t) ? e[t] = r : De && (typeof r == "number" || typeof r == "boolean") && o === String(r) || Uc(e, t, r));
}
function iu(e) {
  return e[Td] ??= {
    [hb]: qc(e).includes("-"),
    [pb]: ue == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var pf = /* @__PURE__ */ new Map(), vb = /* @__PURE__ */ new Set();
function gb(e) {
  if (ue) return vb;
  var t = $s(e, "is"), r = t || qc(e), n = pf.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && pf.set(r, n);
  for (var i, o = e, a = Element.prototype; a !== o; ) {
    i = Xm(o);
    for (var l in i) i[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && n.add(l);
    o = yd(o);
  }
  return n;
}
function mr(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  Qd(e, "input", async (i) => {
    var o = i ? e.defaultValue : e.value;
    if (o = El(e) ? Ol(o) : o, r(o), je !== null && n.add(je), await kr(), o !== (o = t())) {
      var a = e.selectionStart, l = e.selectionEnd, c = e.value.length;
      if (e.value = o ?? "", l !== null) {
        var u = e.value.length;
        a === l && l === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = a, e.selectionEnd = Math.min(l, u));
      }
    }
  }), (De && e.defaultValue !== e.value || Ti(t) == null && e.value) && (r(El(e) ? Ol(e.value) : e.value), je !== null && n.add(je)), Vc(() => {
    var i = t();
    e === document.activeElement && n.has($t) || El(e) && i === Ol(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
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
  return e === t || e?.[Ui] === t;
}
function wt(e = Fc(), t, r, n) {
  var i = nr.r, o = Je;
  return Zd(() => {
    var a, l;
    return Vc(() => {
      a = l, l = n?.() || [], Ti(() => {
        Pl(r(...l), e) || (t(e, ...l), a && Pl(r(...a), e) && t(null, ...a));
      });
    }), () => {
      let c = o;
      for (; c !== i && c.parent !== null && c.parent.f & 33554432; ) c = c.parent;
      const u = () => {
        l && Pl(r(...l), e) && t(null, ...l);
      }, f = c.teardown;
      c.teardown = () => {
        u(), f?.();
      };
    };
  }), e;
}
var $a = !1;
function bb(e) {
  var t = $a;
  try {
    return $a = !1, [e(), $a];
  } finally {
    $a = t;
  }
}
function Xn(e, t, r, n) {
  var i = !0, o = (r & 8) !== 0, a = (r & 16) !== 0, l = n, c = !0, u = void 0, f = () => a && i ? (u ??= /* @__PURE__ */ ma(n), s(u)) : (c && (c = !1, l = a ? Ti(n) : n), l);
  let d;
  if (o) {
    var m = Ui in e || Id in e;
    d = xn(e, t)?.set ?? (m && t in e ? (A) => e[t] = A : void 0);
  }
  var h, v = !1;
  o ? [h, v] = bb(() => e[t]) : h = e[t], h === void 0 && n !== void 0 && (h = f(), d && (i && bv({ key: t }), d(h)));
  var g;
  if (i ? g = () => {
    var A = e[t];
    return A === void 0 ? f() : (c = !0, A);
  } : g = () => {
    var A = e[t];
    return A !== void 0 && (l = void 0), A === void 0 ? l : A;
  }, i && (r & 4) === 0) return g;
  if (d) {
    var b = e.$$legacy;
    return (function(A, y) {
      return arguments.length > 0 ? ((!i || !y || b || v) && d(y ? g() : A), A) : g();
    });
  }
  var S = ((r & 1) !== 0 ? ma : Hc)(g);
  o && s(S);
  var T = Je;
  return (function(A, y) {
    if (arguments.length > 0) {
      const _ = y ? s(S) : i && o ? He(A) : A;
      return w(S, _), l !== void 0 && (l = _), A;
    }
    return (T.f & 16384) !== 0 ? S.v : s(S);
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
      var l = /* @__PURE__ */ Rd(a, !1, !1);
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
        return a === Id ? !0 : (s(t.get(a) ?? r(a, Reflect.get(o, a))), Reflect.has(o, a));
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
    this.#r = e.hydrate ? Xg(e.component, i) : nu(e.component, i), (!e?.props?.$$host || e.sync === !1) && $c(), this.#t = n.$$events;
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
      wh(this.#r);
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
          const o = $d("slot");
          n !== "default" && (o.name = n), N(i, o);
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
function Ar(e) {
  nr === null && Lc({ name: "onMount" }), ir(() => {
    const t = Ti(e);
    if (typeof t == "function") return t;
  });
}
function Ei(e) {
  nr === null && Lc({ name: "onDestroy" }), Ar(() => () => Ti(e));
}
eg();
typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
var Sb = /* @__PURE__ */ Symbol("hummingos-desktop-controller");
function xb(e) {
  Tv(Sb, e);
}
var Nl = "accounts";
function Ab() {
  const e = globalThis.crypto;
  return e?.randomUUID ? "acc-" + e.randomUUID() : "acc-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}
function Yo(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 40);
}
function xh(e) {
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
function mf(e, t) {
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
    passwordHint: xh(t.passwordHint)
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
    const t = Yo(e).toLowerCase();
    return t && this.accounts.find((r) => r.name.toLowerCase() === t) || null;
  }
  hasPassword(e) {
    return !!(e?.passwordHash && e?.passwordSalt);
  }
  verifyPassword(e, t) {
    return !e?.passwordHash || !e.passwordSalt ? !1 : mf(String(t || ""), e.passwordSalt) === e.passwordHash;
  }
  async persist(e) {
    if (!this.storage?.storePut) throw new Error("Account storage is not available.");
    await this.storage.storePut(Nl, e);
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
      id: Ab(),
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
    const i = Ib();
    return this.persist({
      ...n,
      passwordSalt: i,
      passwordHash: mf(String(t || ""), i),
      passwordHint: xh(r),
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
    let f = await zl(o, "image/webp", 0.86), d = "image/webp";
    if (f || (a.globalCompositeOperation = "destination-over", a.fillStyle = "#ffffff", a.fillRect(0, 0, r, r), f = await zl(o, "image/jpeg", 0.86), d = "image/jpeg"), !f) throw new Error("The picture could not be saved.");
    if (f.size > 524288 && (f = await zl(o, d === "image/webp" ? "image/webp" : "image/jpeg", 0.65), !f))
      throw new Error("The picture could not be saved.");
    const m = await Ob(f);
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
function aa(e) {
  return (String(e || "").replace(/\s+/g, " ").trim().charAt(0) || "H").toUpperCase();
}
var ae = class extends Error {
  code;
  details;
  constructor(e, t, r) {
    super(t), this.name = "HmngError", this.code = e, this.details = r;
  }
};
function Nb(e) {
  return !!(e && typeof e == "object" && e.name === "HmngError");
}
function Ah(e) {
  return e instanceof Error ? e.message : String(e);
}
function uc(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, n]) => t.indexOf(+r) === -1).map(([r, n]) => n);
}
function vf(e, t = "|") {
  return e.map((r) => Mh(r)).join(t);
}
function fc(e, t) {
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
function Oi(e, t, r) {
  Object.defineProperty(e, t, {
    value: r,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function Ih(e) {
  const t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function Yn(e) {
  return Ih(e._zod.def) ?? e._zod.def.shape;
}
function Th(e, t, r) {
  Object.defineProperty(e, t, {
    get() {
      const n = r();
      return Oi(this, t, n), n;
    },
    enumerable: !0,
    configurable: !0
  });
}
function Eh(e, t, r) {
  t in e ? Oi(e, t, r) : e[t] = r;
}
function Yi(e, t, r, n) {
  const i = Yn(t);
  for (const o of r) {
    const a = Object.getOwnPropertyDescriptor(i, o);
    a.enumerable && (a.get ? Th(e, o, () => {
      const l = t._zod.def.shape[o];
      return n ? n(l, o) : l;
    }) : Eh(e, o, n ? n(a.value, o) : a.value));
  }
}
function Lb(e, t) {
  for (const r of Reflect.ownKeys(t)) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.enumerable && (n.get ? Th(e, r, () => t[r]) : Eh(e, r, n.value));
  }
}
function Fr(...e) {
  const t = {};
  for (const r of e) {
    const n = Object.getOwnPropertyDescriptors(r);
    Object.assign(t, n);
  }
  return Object.defineProperties({}, t);
}
function Rb(e) {
  return JSON.stringify(e);
}
function Fb(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var Oh = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function bs(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
var Hb = /* @__PURE__ */ ou(() => {
  if (pn.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
  try {
    return new Function(""), !0;
  } catch {
    return !1;
  }
});
function wo(e) {
  if (bs(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  const r = t.prototype;
  return !(bs(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
function Ph(e) {
  return wo(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var jb = /* @__PURE__ */ new Set([
  "string",
  "number",
  "symbol"
]);
function _o(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Pi(e, t, r) {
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
function Mh(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function Bb(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var Nh = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, $b = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function Wb(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const i = {};
  return Yi(i, e, Ks(e, t)), Pi(e, Fr(r, {
    shape: i,
    checks: []
  }));
}
function Ks(e, t) {
  const r = Yn(e), n = [];
  for (const i of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(r, i)?.enumerable) throw new Error(`Unrecognized key: "${String(i)}"`);
    t[i] && n.push(i);
  }
  return n;
}
function Ub(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
  const i = new Set(Ks(e, t)), o = {};
  return Yi(o, e, Reflect.ownKeys(Yn(e)).filter((a) => !i.has(a))), Pi(e, Fr(r, {
    shape: o,
    checks: []
  }));
}
function qb(e, t) {
  if (!wo(t)) throw new Error("Invalid input to extend: expected a plain object");
  const r = e._zod.def.checks;
  if (r && r.length > 0) {
    const n = Yn(e);
    for (const i of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, i) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return Pi(e, Fr(e._zod.def, { shape: zh(e, t) }));
}
function zh(e, t) {
  const r = {};
  return Yi(r, e, Reflect.ownKeys(Yn(e))), Lb(r, t), r;
}
function Zb(e, t) {
  if (!wo(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
  return Pi(e, Fr(e._zod.def, { shape: zh(e, t) }));
}
function Gb(e, t) {
  if (!t?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const r = {};
  return Yi(r, e, Reflect.ownKeys(Yn(e))), Yi(r, t, Reflect.ownKeys(Yn(t))), Pi(e, Fr(e._zod.def, {
    shape: r,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  }));
}
function gf(e, t, r, n = "partial") {
  const i = t._zod.def.checks;
  if (i && i.length > 0) throw new Error(`.${n}() cannot be used on object schemas containing refinements`);
  const o = r ? new Set(Ks(t, r)) : void 0, a = {};
  return Yi(a, t, Reflect.ownKeys(Yn(t)), e && ((l, c) => o && !o.has(c) ? l : new e({
    type: "optional",
    innerType: l
  }))), Pi(t, Fr(t._zod.def, {
    shape: a,
    checks: []
  }));
}
function Vb(e, t, r) {
  const n = r ? new Set(Ks(t, r)) : void 0, i = {};
  return Yi(i, t, Reflect.ownKeys(Yn(t)), (o, a) => n && !n.has(a) ? o : new e({
    type: "nonoptional",
    innerType: o
  })), Pi(t, Fr(t._zod.def, { shape: i }));
}
function Zn(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue !== !0) return !0;
  return !1;
}
function Kb(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue === !1) return !0;
  return !1;
}
function lo(e, t) {
  return t.map((r) => {
    var n;
    return (n = r).path ?? (n.path = []), r.path.unshift(e), r;
  });
}
function Zo(e) {
  return typeof e == "string" ? e : e?.message;
}
function bf(e) {
  const t = [];
  for (const r of e ?? []) {
    const n = r._zod.def;
    if (!/_(length|size)$|_equals$/.test(n.check)) break;
    const i = n.maximum ?? n.length ?? n.size;
    i >= 0 && t.push([i, r]);
  }
  return t;
}
function dc(e, t, r) {
  var n;
  for (let i = t; i < e.length; i++) (n = e[i]).schema ?? (n.schema = r);
}
function _i(e, t, r) {
  var n;
  const i = e.inst?._zod?.traits;
  i?.has("$ZodType") && (i.has("$ZodCheck") ? (n = e).schema ?? (n.schema = e.inst) : e.schema = e.inst);
  const o = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, a = e.message ? e.message : Zo(e.inst?._zod.def?.error?.(e)) ?? Zo(o?.(e)) ?? Zo(t?.error?.(e)) ?? Zo(r.customError?.(e)) ?? Zo(r.localeError?.(e)) ?? "Invalid input", l = {};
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
function ka(...e) {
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
function yi(e, t, r, n = !0) {
  return Object.defineProperty(e, t, {
    configurable: !0,
    writable: !0,
    enumerable: n,
    value: r
  }), r;
}
function Ch(e, t, r) {
  return yi(e, t, r, !1);
}
// @__NO_SIDE_EFFECTS__
function Dh(e, t) {
  for (const r in e) {
    const n = e[r];
    Object.defineProperty(t, r, {
      configurable: !0,
      enumerable: !0,
      get() {
        return yi(this, r, n(this));
      },
      set(i) {
        yi(this, r, i);
      }
    });
  }
  return t;
}
function Qb(e, t, r) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? r : yi(this, t, r.bind(this));
    },
    set(n) {
      yi(this, t, n);
    }
  });
}
function ew(e, t) {
  const r = Object.getPrototypeOf(e);
  return t in r ? void 0 : r;
}
var Cl, oi = !1, tw = {
  configurable: !0,
  get() {
    oi = !0;
  }
};
function ht(e, t, r) {
  const n = Object.getPrototypeOf(e._zod);
  if (t in n && Cl !== e._zod) {
    Cl = void 0;
    return;
  }
  Cl = e._zod, Object.defineProperty(n, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, tw);
      const i = oi;
      oi = !1;
      try {
        const o = r(this);
        return oi ? delete this[t] : Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          value: o
        }), oi = oi || i, o;
      } catch (o) {
        throw delete this[t], oi = oi || i, o;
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
var wf, Dl = {
  value: void 0,
  enumerable: !1
}, _f = "captureStackTrace" in Error ? Error : null;
function ow(e) {
  const t = _f;
  if (t) {
    const r = t.stackTraceLimit;
    if (typeof r == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return _f = null, new e();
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
  const o = r, a = o && /* @__PURE__ */ new WeakSet();
  function l(d, m) {
    if (d._zod) {
      if (d._zod.traits.has(e)) return;
    } else {
      Dl.value = new i(m);
      try {
        Object.defineProperty(d, "_zod", Dl);
      } finally {
        Dl.value = void 0;
      }
    }
    if (d._zod.traits.add(e), t(d, m), a) {
      const v = Object.getPrototypeOf(d), g = d._zod.constr.prototype;
      let b = v;
      for (; b && b !== g; ) b = Object.getPrototypeOf(b);
      const S = b ?? v;
      a.has(S) || (a.add(S), Xb(S, o));
    }
    const h = f.prototype;
    for (const v in h)
      Object.prototype.hasOwnProperty.call(h, v) && (v in d || (d[v] = h[v].bind(d)));
  }
  const c = n?.Parent ?? Object;
  class u extends c {
  }
  Object.defineProperty(u, "name", { value: e });
  function f(d) {
    const m = n?.Parent ? ow(u) : this;
    l(m, d);
    const h = m._zod.deferred;
    if (h) {
      for (const g of h) g();
      m._zod.deferred = void 0;
    }
    const v = globalThis.__zod_globalConfig?.postProcessor;
    return v && v(m), m;
  }
  return Object.defineProperty(f, "init", { value: l }), Object.defineProperty(f, Symbol.hasInstance, { value: (d) => n?.Parent && d instanceof n.Parent ? !0 : d?._zod?.traits?.has(e) }), Object.defineProperty(f, "name", { value: e }), f;
}
var Zi = class extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}, Lh = class extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
  }
};
(wf = globalThis).__zod_globalConfig ?? (wf.__zod_globalConfig = {});
var pn = globalThis.__zod_globalConfig;
function Cn(e) {
  return e && Object.assign(pn, e), pn;
}
function aw() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, fc, 2)), e.message;
}
function sw(e) {
  this._zod.message = e;
}
var lw = {
  get: aw,
  set: sw,
  enumerable: !0,
  configurable: !0
}, Ll = {
  value: void 0,
  enumerable: !1
}, yf = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), cw = (e, t) => {
  e.name = "$ZodError", Ll.value = t, Object.defineProperty(e, "issues", Ll), Ll.value = void 0, Object.defineProperty(e, "message", lw);
  const r = Object.getPrototypeOf(e);
  yf.has(r) || (yf.add(r), Object.defineProperty(r, "toString", {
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
}, uw = /* @__PURE__ */ K("$ZodError", cw);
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
          const f = l[u], d = u === l.length - 1;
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
          const m = c[f];
          d && m._errors.push(t(a)), c = m, u++;
        }
      }
    }
  };
  return n(e), r;
}
function Js(e, t) {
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
    if (l instanceof Promise) throw new Zi();
    if (l.issues.length) {
      const c = new (o?.Err ?? e)(l.issues.map((u) => _i(u, a, Cn())));
      throw Oh(c, o?.callee ?? t), c;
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
      const c = new (o?.Err ?? e)(l.issues.map((u) => _i(u, a, Cn())));
      throw Oh(c, o?.callee ?? t), c;
    }
    return l.value;
  };
  return t;
}, fu = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    async: !1
  } : { async: !1 }, o = t._zod.run({
    value: r,
    issues: []
  }, i);
  if (o instanceof Promise) throw new Zi();
  return o.issues.length ? Rh(e, o.issues, i) : {
    success: !0,
    data: o.value
  };
};
function Rh(e, t, r) {
  let n;
  return {
    success: !1,
    get error() {
      return n || (n = new e(t.map((i) => _i(i, r, Cn()))), t = void 0, r = void 0), n;
    },
    set error(i) {
      n = i, t = void 0, r = void 0;
    }
  };
}
var du = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    async: !0
  } : { async: !0 };
  let o = t._zod.run({
    value: r,
    issues: []
  }, i);
  return o instanceof Promise && (o = await o), o.issues.length ? Rh(e, o.issues, i) : {
    success: !0,
    data: o.value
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
  let o;
  if (i ? (n[mw] = !0, o = i({
    value: t,
    issues: []
  }, n)) : o = e._zod.run({
    value: t,
    issues: []
  }, n), o instanceof Promise) throw new Zi();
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
    return t(n, i, l, Js(r, a));
  };
  return r;
}, _w = (e) => {
  const t = cu(e), r = (n, i, o, a) => t(n, i, o, Js(r, a));
  return r;
}, yw = (e) => {
  const t = uu(e), r = async (n, i, o, a) => {
    const l = o ? {
      ...o,
      direction: "backward"
    } : { direction: "backward" };
    return await t(n, i, l, Js(r, a));
  };
  return r;
}, kw = (e) => {
  const t = uu(e), r = async (n, i, o, a) => await t(n, i, o, Js(r, a));
  return r;
}, Sw = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return fu(e)(t, r, i);
}, xw = (e) => (t, r, n) => fu(e)(t, r, n), Aw = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return du(e)(t, r, i);
}, Iw = (e) => async (t, r, n) => du(e)(t, r, n), Tw = /^[cC][0-9a-z]{6,}$/, Ew = /^[0-9a-z]+$/, Ow = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, Pw = /^[0-9a-vA-V]{20}$/, Mw = /^[A-Za-z0-9]{27}$/, Nw = /^[a-zA-Z0-9_-]{21}$/;
function zw(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var Cw = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Dw = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, kf = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Lw = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Rw = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function Fw() {
  return new RegExp(Rw, "u");
}
var Hw = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, jw = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Bw = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, $w = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Ww = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Uw = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, qw = /^https?$/, Zw = /^\+[1-9]\d{6,14}$/, Fh = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function Gw(e) {
  return new RegExp(`^${e}$`);
}
var Vw = /* @__PURE__ */ Gw(Fh);
function hc(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Kw(e) {
  return new RegExp(`^${hc(e)}$`);
}
function Jw(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${hc({
    precision: e.precision,
    seconds: !0
  })}(?:${t.join("|")})`, n = e.local ? `${r}|${hc({ precision: e.precision })}` : r;
  return new RegExp(`^${Fh}T(?:${n})$`);
}
var Yw = /^[\s\S]{0,}$/, Xw = /^-?\d+$/, hu = /^-?\d+(?:\.\d+)?$/, Qw = /^(?:true|false)$/i, e_ = /^[^A-Z]*$/, t_ = /^[^a-z]*$/, Cr = /* @__PURE__ */ K("$ZodCheck", (e, t) => {
  var r;
  e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
}), pu = (e) => {
  const t = e.value;
  return !Cb(t) && t.length !== void 0;
}, ws = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, Hh = /* @__PURE__ */ K("$ZodCheckLessThan", (e, t) => {
  Cr.init(e, t);
  const r = ws[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value <= t.value : n.value < t.value) || n.issues.push({
      origin: ws[typeof n.value] ?? r,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), jh = /* @__PURE__ */ K("$ZodCheckGreaterThan", (e, t) => {
  Cr.init(e, t);
  const r = ws[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value >= t.value : n.value > t.value) || n.issues.push({
      origin: ws[typeof n.value] ?? r,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), r_ = /* @__PURE__ */ K("$ZodCheckMultipleOf", (e, t) => {
  Cr.init(e, t), e._zod.check = (r) => {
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
}), n_ = /* @__PURE__ */ K("$ZodCheckNumberFormat", (e, t) => {
  Cr.init(e, t), t.format = t.format || "float64";
  const r = t.format?.includes("int"), n = r ? "int" : "number", [i, o] = Nh[t.format];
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
}), i_ = /* @__PURE__ */ K("$ZodCheckMaxLength", (e, t) => {
  var r;
  Cr.init(e, t), (r = e._zod.def).when ?? (r.when = pu), e._zod.check = (n) => {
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
}), o_ = /* @__PURE__ */ K("$ZodCheckMinLength", (e, t) => {
  var r;
  Cr.init(e, t), (r = e._zod.def).when ?? (r.when = pu), e._zod.check = (n) => {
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
}), a_ = /* @__PURE__ */ K("$ZodCheckLengthEquals", (e, t) => {
  var r;
  Cr.init(e, t), (r = e._zod.def).when ?? (r.when = pu), e._zod.check = (n) => {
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
}), Ys = /* @__PURE__ */ K("$ZodCheckStringFormat", (e, t) => {
  var r, n;
  Cr.init(e, t), t.pattern ? (r = e._zod).check ?? (r.check = (i) => {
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
}), s_ = /* @__PURE__ */ K("$ZodCheckRegex", (e, t) => {
  Ys.init(e, t), e._zod.check = (r) => {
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
}), l_ = /* @__PURE__ */ K("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = e_), Ys.init(e, t);
}), c_ = /* @__PURE__ */ K("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = t_), Ys.init(e, t);
}), u_ = /* @__PURE__ */ K("$ZodCheckIncludes", (e, t) => {
  Cr.init(e, t);
  const r = _o(t.includes);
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
}), f_ = /* @__PURE__ */ K("$ZodCheckStartsWith", (e, t) => {
  Cr.init(e, t);
  const r = new RegExp(`^${_o(t.prefix)}.*`);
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
}), d_ = /* @__PURE__ */ K("$ZodCheckEndsWith", (e, t) => {
  Cr.init(e, t);
  const r = new RegExp(`.*${_o(t.suffix)}$`);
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
}), h_ = /* @__PURE__ */ K("$ZodCheckOverwrite", (e, t) => {
  Cr.init(e, t), e._zod.check = (r) => {
    r.value = t.tx(r.value);
  };
}), p_ = class {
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
}, Ft = /* @__PURE__ */ K("$ZodType", (e, t) => {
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
      let f = Zn(l), d;
      for (const m of c) {
        if (m._zod.def.when) {
          if (Kb(l) || !m._zod.def.when(l)) continue;
        } else if (f) continue;
        const h = l.issues.length, v = m._zod.check(l);
        if (v instanceof Promise && u?.async === !1) throw new Zi();
        if (d || v instanceof Promise) d = (d ?? Promise.resolve()).then(async () => {
          await v, l.issues.length !== h && (dc(l.issues, h, e), f || (f = Zn(l, h)));
        });
        else {
          if (l.issues.length === h) continue;
          dc(l.issues, h, e), f || (f = Zn(l, h));
        }
      }
      return d ? d.then(() => l) : l;
    }, a = (l, c, u) => {
      if (Zn(l))
        return l.aborted = !0, l;
      const f = o(c, i, u);
      if (f instanceof Promise) {
        if (u.async === !1) throw new Zi();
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
        return f instanceof Promise ? f.then((d) => a(d, l, c)) : a(f, l, c);
      }
      const u = e._zod.parse(l, c);
      if (u instanceof Promise) {
        if (c.async === !1) throw new Zi();
        return u.then((f) => o(f, i, c));
      }
      return o(u, i, c);
    };
  }
}, {
  get "~standard"() {
    return Ch(this, "~standard", $h(this));
  },
  set "~standard"(e) {
    yi(this, "~standard", e);
  }
}), Bh = (e, t) => e.issues.length ? { issues: e.issues.map((r) => _i(r, t, Cn())) } : { value: e.value };
async function v_(e, t) {
  const r = { async: !0 };
  return Bh(await e._zod.run({
    value: t,
    issues: []
  }, r), r);
}
function $h(e) {
  return {
    validate: (t) => {
      const r = { async: !1 };
      try {
        const n = e._zod.run({
          value: t,
          issues: []
        }, r);
        if (!(n instanceof Promise)) return Bh(n, r);
      } catch {
      }
      return v_(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
var mu = /* @__PURE__ */ K("$ZodString", (e, t) => {
  Ft.init(e, t), e._zod.pattern = t.pattern ?? Yw, e._zod.parse = (r, n) => {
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
}), Dt = /* @__PURE__ */ K("$ZodStringFormat", (e, t) => {
  Ys.init(e, t), mu.init(e, t);
}), g_ = /* @__PURE__ */ K("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = Dw), Dt.init(e, t);
}), b_ = /* @__PURE__ */ K("$ZodUUID", (e, t) => {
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
    t.pattern ?? (t.pattern = kf(r));
  } else t.pattern ?? (t.pattern = kf());
  Dt.init(e, t);
}), w_ = /* @__PURE__ */ K("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = Lw), Dt.init(e, t);
});
function Wh(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function __(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? Wh(e) || 2 : y_(e, t);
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
function Sf(e) {
  return e.replace(k_, "");
}
function S_(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function x_(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var A_ = /* @__PURE__ */ K("$ZodURL", (e, t) => {
  Dt.init(e, t), e._zod.check = (r) => {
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
        r.value = Sf(n);
        return;
      }
      t.hostname && !S_(i, t.hostname) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !x_(i, t.protocol) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), r.value = t.normalize ? i.href : Sf(n);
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
}), I_ = /* @__PURE__ */ K("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = Fw()), Dt.init(e, t);
}), T_ = /* @__PURE__ */ K("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? Nw : zw(t.length)), Dt.init(e, t);
}), E_ = /* @__PURE__ */ K("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = Tw), Dt.init(e, t);
}), O_ = /* @__PURE__ */ K("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = Ew), Dt.init(e, t);
}), P_ = /* @__PURE__ */ K("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = Ow), Dt.init(e, t);
}), M_ = /* @__PURE__ */ K("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = Pw), Dt.init(e, t);
}), N_ = /* @__PURE__ */ K("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = Mw), Dt.init(e, t);
}), z_ = /* @__PURE__ */ K("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Jw(t)), Dt.init(e, t);
}), C_ = /* @__PURE__ */ K("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Vw), Dt.init(e, t);
}), D_ = /* @__PURE__ */ K("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = Kw(t)), Dt.init(e, t);
}), L_ = /* @__PURE__ */ K("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = Cw), Dt.init(e, t);
}), R_ = /* @__PURE__ */ K("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Hw), Dt.init(e, t);
}), F_ = /^[0-9a-fA-F:.]+$/;
function Uh(e) {
  return F_.test(e) ? Wh(`http://[${e}]`) : !1;
}
var H_ = /* @__PURE__ */ K("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = jw), Dt.init(e, t), e._zod.check = (r) => {
    Uh(r.value) || r.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), j_ = /* @__PURE__ */ K("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = Bw), Dt.init(e, t);
});
function B_(e) {
  const t = e.split("/");
  if (t.length !== 2) return !1;
  const [r, n] = t;
  if (!n) return !1;
  const i = Number(n);
  return `${i}` !== n || i < 0 || i > 128 ? !1 : Uh(r);
}
var $_ = /* @__PURE__ */ K("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = $w), Dt.init(e, t), e._zod.check = (r) => {
    B_(r.value) || r.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function qh(e) {
  if (e === "") return !0;
  if (/\s/.test(e) || e.length % 4 !== 0) return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
var Zh = /^[0-9a-zA-Z+/]*={0,2}$/, W_ = /* @__PURE__ */ K("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = Zh), Dt.init(e, t), e._zod.check = (r) => {
    qh(r.value) || r.issues.push({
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
  return qh(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var q_ = /* @__PURE__ */ K("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = vu), Dt.init(e, t), e._zod.check = (r) => {
    U_(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Z_ = /* @__PURE__ */ K("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = Zw), Dt.init(e, t);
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
var V_ = /* @__PURE__ */ K("$ZodJWT", (e, t) => {
  Dt.init(e, t), e._zod.check = (r) => {
    G_(r.value, t.alg) || r.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Gh = /* @__PURE__ */ K("$ZodNumber", (e, t) => {
  Ft.init(e, t), e._zod.pattern = hu, e._zod.parse = (r, n) => {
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
}), K_ = /* @__PURE__ */ K("$ZodNumberFormat", (e, t) => {
  n_.init(e, t), Gh.init(e, t);
}), J_ = /* @__PURE__ */ K("$ZodBoolean", (e, t) => {
  Ft.init(e, t), e._zod.pattern = Qw, e._zod.parse = (r, n) => {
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
}), Y_ = /* @__PURE__ */ K("$ZodUnknown", (e, t) => {
  Ft.init(e, t), e._zod.parse = (r) => r;
}), X_ = /* @__PURE__ */ K("$ZodNever", (e, t) => {
  Ft.init(e, t), e._zod.parse = (r, n) => (r.issues.push({
    expected: "never",
    code: "invalid_type",
    input: r.value,
    inst: e
  }), r);
});
function Q_(e, t) {
  const r = bf(e._zod.def.checks);
  if (!r.length) return;
  const n = Math.min(...r.map((o) => o[0])), i = e._zod.parse;
  e._zod.parse = (o, a) => {
    const l = t(o.value);
    if (l > n && !a?.skipChecks && a?.direction !== "backward") {
      for (const [c, u] of bf(e._zod.def.checks)) if (l > c && u._zod.def.when(o)) {
        const f = o.issues.length;
        return u._zod.check(o), o.issues[f].continue = !1, dc(o.issues, f, e), o;
      }
    }
    return i(o, a);
  };
}
var ey = (e) => Array.isArray(e) ? e.length : -1;
function xf(e, t, r) {
  e.issues.length && t.issues.push(...lo(r, e.issues)), t.value[r] = e.value;
}
var ty = /* @__PURE__ */ K("$ZodArray", (e, t) => {
  Ft.init(e, t);
  const r = pn.memoizer;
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
      const u = o[c], f = t.element._zod.run({
        value: u,
        issues: []
      }, i);
      if (f instanceof Promise) a.push(f.then((d) => xf(d, n, c)));
      else if (xf(f, n, c), l && f.issues.length !== 0 && Zn(f)) break;
    }
    return a.length ? Promise.all(a).then(() => n) : n;
  }, Q_(e, ey);
});
function _s(e, t, r, n, i, o) {
  const a = r in n, l = o === "optional";
  if (!(!a && l && i === "optional")) {
    if (e.issues.length) {
      if (i !== void 0 && l && !a) return;
      t.issues.push(...lo(r, e.issues));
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
function Vh(e) {
  const t = Object.keys(e.shape), r = Object.getOwnPropertySymbols(e.shape), n = r.length ? r : ry, i = n.length ? [...t, ...n] : t;
  for (const a of i) if (!e.shape?.[a]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(a)}": expected a Zod schema`);
  const o = Bb(e.shape);
  return {
    ...e,
    allKeys: i,
    symbolKeys: n,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(o)
  };
}
function Kh(e, t, r, n, i, o, a) {
  const l = [], c = i.keySet, u = i.catchall._zod, f = u.def.type, d = u.optin, m = u.optout;
  let h = 0;
  for (const v in t) {
    if (a && r.issues.length !== h) {
      if (Zn(r, h)) break;
      h = r.issues.length;
    }
    if (c.has(v)) continue;
    if (v === "__proto__") {
      f === "never" && l.push(v);
      continue;
    }
    if (f === "never") {
      l.push(v);
      continue;
    }
    const g = u.run({
      value: t[v],
      issues: []
    }, n);
    g instanceof Promise ? e.push(g.then((b) => _s(b, r, v, t, d, m))) : _s(g, r, v, t, d, m);
  }
  return l.length && r.issues.push({
    code: "unrecognized_keys",
    keys: l,
    input: t,
    inst: o,
    continue: !0
  }), e.length ? Promise.all(e).then(() => r) : r;
}
var ny = /* @__PURE__ */ K("$ZodObject", (e, t) => {
  Ft.init(e, t);
  const r = Object.getOwnPropertyDescriptor(t, "shape"), n = r?.get ? r.get.raw : t.shape ?? {};
  if (n) {
    const u = () => {
      const f = { ...n };
      return Object.defineProperty(t, "shape", { value: f }), u.raw = f, f;
    };
    u.raw = n, Object.defineProperty(t, "shape", { get: u });
  }
  const i = ou(() => Vh(t));
  ht(e, "propValues", (u) => {
    const f = u.def.shape, d = {};
    for (const m in f) {
      const h = f[m]._zod;
      if (h.values) {
        Object.prototype.hasOwnProperty.call(d, m) || Oi(d, m, /* @__PURE__ */ new Set());
        for (const v of h.values) d[m].add(v);
        h.optin !== void 0 && d[m].add(void 0);
      }
    }
    return d;
  });
  const o = bs, a = t.catchall;
  let l;
  const c = pn.memoizer;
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
    const m = [], h = l.shape, v = f?.abortEarly;
    let g = u.issues.length;
    for (const b of l.allKeys) {
      if (v && u.issues.length !== g) {
        if (Zn(u, g)) break;
        g = u.issues.length;
      }
      if (b === "__proto__") continue;
      const S = h[b], T = S._zod.optin, A = S._zod.optout, y = S._zod.run({
        value: d[b],
        issues: []
      }, f);
      y instanceof Promise ? m.push(y.then((_) => _s(_, u, b, d, T, A))) : _s(y, u, b, d, T, A);
    }
    return a ? Kh(m, d, u, f, i.value, e, v === !0) : m.length ? Promise.all(m).then(() => u) : u;
  };
}), iy = /* @__PURE__ */ K("$ZodObjectJIT", (e, t) => {
  ny.init(e, t);
  const r = e._zod.parse, n = ou(() => Vh(t)), i = pn.memoizer, o = (h) => {
    const v = n.value, g = v.symbolKeys, b = new p_(["payload", "ctx"], {
      shape: h,
      inst: e,
      memo: i,
      syms: g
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
    b.write("const input = payload.value;");
    const A = /* @__PURE__ */ Object.create(null);
    let y = 0;
    for (const _ of v.allKeys) A[_] = `key_${y++}`;
    b.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const _ of v.allKeys) {
      if (_ === "__proto__") continue;
      const E = A[_], I = typeof _ == "symbol" ? `syms[${g.indexOf(_)}]` : Rb(_), C = `${I} in input`, z = h[_], W = z?._zod?.optin, q = W !== void 0, le = z?._zod?.optout === "optional";
      if (b.write(`const ${E} = ${S(I)};`), q && le) {
        const re = W === "optional" ? `${E}_present` : `${E}.value !== undefined || ${E}_present`;
        b.write(`
        const ${E}_present = ${C};
        if (!${E}.issues.length || ${E}_present) {
          if (${E}.issues.length) {${T(E, I)}
          }

          if (${re}) {
            newResult[${I}] = ${E}.value;
          }
        }

      `);
      } else q ? (b.write(`
        if (${E}.issues.length) {${T(E, I)}
        }
      `), W === "defaulted" ? b.write(`newResult[${I}] = ${E}.value;`) : b.write(`
        if (${E}.value !== undefined || ${C}) {
          newResult[${I}] = ${E}.value;
        }
      `)) : b.write(`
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
    return b.write("payload.value = newResult;"), b.write("return payload;"), b.compile();
  };
  let a;
  const l = bs, c = !pn.jitless, f = c && Hb.value, d = t.catchall;
  let m;
  e._zod.parse = (h, v) => {
    m ?? (m = n.value);
    const g = h.value;
    return l(g) ? c && f && v?.async === !1 && v.jitless !== !0 ? (a || (a = o(t.shape)), h = a(h, v), d ? Kh([], g, h, v, m, e, v?.abortEarly === !0) : h) : r(h, v) : (h.issues.push({
      expected: "object",
      code: "invalid_type",
      input: g,
      inst: e
    }), h);
  };
});
function Af(e, t, r, n) {
  for (const o of e) if (o.issues.length === 0)
    return t.value = o.value, t;
  const i = e.filter((o) => !Zn(o));
  return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: r,
    errors: e.map((o) => o.issues.map((a) => _i(a, n, Cn())))
  }), t);
}
var oy = /* @__PURE__ */ K("$ZodUnion", (e, t) => {
  Ft.init(e, t), ht(e, "optin", (n) => n.def.options.some((i) => i._zod.optin === "defaulted") ? "defaulted" : n.def.options.some((i) => i._zod.optin !== void 0) ? "optional" : void 0), ht(e, "optout", (n) => n.def.options.some((i) => i._zod.optout === "optional") ? "optional" : void 0), ht(e, "values", (n) => {
    if (n.def.options.every((i) => i._zod.values)) return new Set(n.def.options.flatMap((i) => Array.from(i._zod.values)));
  }), ht(e, "pattern", (n) => {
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
    return o ? Promise.all(a).then((l) => Af(l, n, e, i)) : Af(a, n, e, i);
  };
}), ay = /* @__PURE__ */ K("$ZodIntersection", (e, t) => {
  Ft.init(e, t), e._zod.parse = (r, n) => {
    const i = r.value, o = t.left._zod.run({
      value: i,
      issues: []
    }, n), a = t.right._zod.run({
      value: i,
      issues: []
    }, n);
    return o instanceof Promise || a instanceof Promise ? Promise.all([o, a]).then(([l, c]) => If(r, l, c)) : If(r, o, a);
  };
});
function pc(e, t) {
  if (e === t) return {
    valid: !0,
    data: e
  };
  if (e instanceof Date && t instanceof Date && +e == +t) return {
    valid: !0,
    data: e
  };
  if (wo(e) && wo(t)) {
    const r = Object.keys(t), n = Object.keys(e).filter((o) => r.indexOf(o) !== -1), i = {
      ...e,
      ...t
    };
    Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
    for (const o of n) {
      if (o === "__proto__") continue;
      const a = pc(e[o], t[o]);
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
      const i = pc(e[n], t[n]);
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
function If(e, t, r) {
  const n = /* @__PURE__ */ new Map();
  let i;
  const o = /* @__PURE__ */ new Map(), a = (u, f) => {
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
  for (const u of t.issues) a(u, "l") || e.issues.push(u);
  for (const u of r.issues) a(u, "r") || e.issues.push(u);
  const l = [...n].filter(([, u]) => u.l && u.r).map(([u]) => u);
  if (l.length) {
    const u = i ? l.filter((f) => i.keys.includes(f)) : [];
    u.length && e.issues.push({
      ...i,
      keys: u
    });
    for (const f of l) !u.includes(f) && o.has(f) && e.issues.push(o.get(f));
  }
  const c = pc(t.value, r.value);
  if (!c.valid) {
    if (Zn(e)) return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
  }
  return e.value = c.data, e;
}
var sy = /* @__PURE__ */ K("$ZodRecord", (e, t) => {
  Ft.init(e, t);
  const r = pn.memoizer;
  r?.attach(e), e._zod.parse = (n, i) => {
    const o = n.value;
    if (!wo(o))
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
            issues: d.issues.map((v) => _i(v, i, Cn())),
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
        h instanceof Promise ? a.push(h.then((v) => {
          v.issues.length && n.issues.push(...lo(f, v.issues)), n.value[m] = v.value;
        })) : (h.issues.length && n.issues.push(...lo(f, h.issues)), n.value[m] = h.value);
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
        if (typeof u == "string" && hu.test(u) && f.issues.length) {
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
            issues: f.issues.map((h) => _i(h, i, Cn())),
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
        m instanceof Promise ? a.push(m.then((h) => {
          h.issues.length && n.issues.push(...lo(u, h.issues)), n.value[d] = h.value;
        })) : (m.issues.length && n.issues.push(...lo(u, m.issues)), n.value[d] = m.value);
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
}), ly = /* @__PURE__ */ K("$ZodEnum", (e, t) => {
  Ft.init(e, t);
  const r = uc(t.entries), n = new Set(r);
  e._zod.values = n, ht(e, "pattern", (i) => {
    const o = uc(i.def.entries).filter((a) => jb.has(typeof a));
    return new RegExp(o.length ? `^(${o.map((a) => _o(a.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (i, o) => {
    const a = i.value;
    return n.has(a) || i.issues.push({
      code: "invalid_value",
      values: r,
      input: a,
      inst: e
    }), i;
  };
}), cy = /* @__PURE__ */ K("$ZodLiteral", (e, t) => {
  Ft.init(e, t);
  const r = new Set(t.values);
  e._zod.values = r, ht(e, "pattern", (n) => {
    const i = n.def.values;
    return new RegExp(i.length ? `^(${i.map((o) => typeof o == "string" ? _o(o) : o ? _o(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (n, i) => {
    const o = n.value;
    return r.has(o) || n.issues.push({
      code: "invalid_value",
      values: t.values,
      input: o,
      inst: e
    }), n;
  };
}), uy = /* @__PURE__ */ K("$ZodTransform", (e, t) => {
  Ft.init(e, t), e._zod.optin = "optional", pn.memoizer?.guard(e), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new Lh(e.constructor.name);
    const i = t.transform(r.value, r);
    if (n.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((o) => (r.value = o, r));
    if (i instanceof Promise) throw new Zi();
    return r.value = i, r;
  };
});
function Tf(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
var Jh = /* @__PURE__ */ K("$ZodOptional", (e, t) => {
  Ft.init(e, t), ht(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", ht(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? /* @__PURE__ */ new Set([...n, void 0]) : void 0;
  }), ht(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${au(n.source)})?$`) : void 0;
  }), e._zod.parse = (r, n) => {
    if (r.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted") return r;
      const i = t.innerType._zod.run({
        value: r.value,
        issues: []
      }, n);
      return i instanceof Promise ? i.then((o) => Tf(r, o)) : Tf(r, i);
    }
    return t.innerType._zod.run(r, n);
  };
}), fy = /* @__PURE__ */ K("$ZodExactOptional", (e, t) => {
  Jh.init(e, t), ht(e, "values", (r) => r.def.innerType._zod.values), ht(e, "pattern", (r) => r.def.innerType._zod.pattern), e._zod.parse = (r, n) => t.innerType._zod.run(r, n);
}), dy = /* @__PURE__ */ K("$ZodNullable", (e, t) => {
  Ft.init(e, t), ht(e, "optin", (r) => r.def.innerType._zod.optin), ht(e, "optout", (r) => r.def.innerType._zod.optout), ht(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${au(n.source)}|null)$`) : void 0;
  }), ht(e, "values", (r) => r.def.innerType._zod.values ? /* @__PURE__ */ new Set([...r.def.innerType._zod.values, null]) : void 0), e._zod.parse = (r, n) => r.value === null ? r : t.innerType._zod.run(r, n);
}), hy = /* @__PURE__ */ K("$ZodDefault", (e, t) => {
  Ft.init(e, t), e._zod.optin = "defaulted", ht(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    if (r.value === void 0)
      return r.value = t.defaultValue, r;
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((o) => Ef(o, t)) : Ef(i, t);
  };
});
function Ef(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
var py = /* @__PURE__ */ K("$ZodPrefault", (e, t) => {
  Ft.init(e, t), e._zod.optin = "defaulted", ht(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => (n.direction === "backward" || r.value === void 0 && (r.value = t.defaultValue), t.innerType._zod.run(r, n));
}), my = /* @__PURE__ */ K("$ZodNonOptional", (e, t) => {
  Ft.init(e, t), ht(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? new Set([...n].filter((i) => i !== void 0)) : void 0;
  }), e._zod.parse = (r, n) => {
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((o) => Of(o, e)) : Of(i, e);
  };
});
function Of(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function Pf(e, t, r, n) {
  return t.issues.length ? (e.value = r.catchValue({
    ...t,
    value: e.value,
    error: { issues: t.issues.map((i) => _i(i, n, Cn())) },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var vy = /* @__PURE__ */ K("$ZodCatch", (e, t) => {
  Ft.init(e, t), ht(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), ht(e, "optout", (r) => r.def.innerType._zod.optout), ht(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run({
      value: r.value,
      issues: []
    }, n);
    return i instanceof Promise ? i.then((o) => Pf(r, o, t, n)) : Pf(r, i, t, n);
  };
}), gy = /* @__PURE__ */ K("$ZodPipe", (e, t) => {
  Ft.init(e, t), ht(e, "values", (r) => r.def.in._zod.values), ht(e, "optin", (r) => r.def.in._zod.optin), ht(e, "optout", (r) => r.def.out._zod.optout), ht(e, "propValues", (r) => r.def.in._zod.propValues), e._zod.parse = (r, n) => {
    if (n.direction === "backward") {
      const o = t.out._zod.run(r, n);
      return o instanceof Promise ? o.then((a) => Wa(a, t.in, n)) : Wa(o, t.in, n);
    }
    const i = t.in._zod.run(r, n);
    return i instanceof Promise ? i.then((o) => Wa(o, t.out, n)) : Wa(i, t.out, n);
  };
});
function Wa(e, t, r) {
  return e.issues.some((n) => n.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
    value: e.value,
    issues: e.issues
  }, r);
}
var by = /* @__PURE__ */ K("$ZodReadonly", (e, t) => {
  Ft.init(e, t), ht(e, "propValues", (r) => r.def.innerType._zod.propValues), ht(e, "values", (r) => r.def.innerType._zod.values), ht(e, "optin", (r) => r.def.innerType?._zod?.optin), ht(e, "optout", (r) => r.def.innerType?._zod?.optout), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then(Mf) : Mf(i);
  };
});
function Mf(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
var wy = /* @__PURE__ */ K("$ZodCustom", (e, t) => {
  Cr.init(e, t), Ft.init(e, t), e._zod.parse = (r, n) => r, e._zod.check = (r) => {
    const n = r.value, i = t.fn(n);
    if (i instanceof Promise) return i.then((o) => Nf(o, r, n, e));
    Nf(i, r, n, e);
  };
});
function Nf(e, t, r, n) {
  if (!e) {
    const i = {
      code: "custom",
      input: r,
      inst: n,
      path: [...n._zod.def.path ?? []],
      continue: !n._zod.def.abort
    };
    n._zod.def.params && (i.params = n._zod.def.params), t.issues.push(ka(i));
  }
}
var _y = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, mc = "~memo", zf = [];
function Yh(e) {
  return e !== null && typeof e == "object";
}
function Rl(e) {
  return e.map((t) => t.path ? {
    ...t,
    path: t.path.slice()
  } : { ...t });
}
var Xh = /* @__PURE__ */ new WeakMap(), Xo = 0, ts = 1, sa = 2;
function rs(e, t, r) {
  const n = Xh.get(e);
  if (n !== void 0) return n ? sa : Xo;
  if (t.has(e)) return sa;
  t.add(e);
  let i = Xo;
  const o = (u) => {
    if (i !== sa && u?._zod) {
      const f = rs(u, t, r);
      f > i && (i = f);
    }
  }, a = (u, f) => {
    let d = Xo;
    for (const m of Reflect.ownKeys(u)) {
      const h = Object.getOwnPropertyDescriptor(u, m);
      if (f && !h.enumerable) continue;
      const v = h.get ? ts : h.value?._zod ? rs(h.value, t, r) : Xo;
      v > d && (d = v);
    }
    return d;
  }, l = (u) => {
    u > i && (i = u);
  }, c = e._zod.def;
  switch (c.type) {
    case "object": {
      const u = Ih(c);
      l(u ? a(u, !0) : ts), o(c.catchall);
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
      l(u ? rs(u, t, !1) : ts);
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
  return t.delete(e), yy(e, i);
}
function yy(e, t) {
  return t !== ts && Xh.set(e, t === sa), t;
}
function ky(e, t) {
  let r = e.buckets.get(t);
  return r || (r = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, r)), r;
}
var Ua, qa = [], Sy = {
  alloc(e, t, r) {
    const n = Ua;
    if (!n) return r;
    Ua = void 0;
    const i = {
      value: r,
      issues: null
    };
    return n.set(t.value, i), qa.push(i), r;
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
          const S = rs(e, /* @__PURE__ */ new Set(), !1);
          if (S === Xo)
            return e._zod.parse = a, e._zod.run === l && (e._zod.run = a), a(c, u);
          S === sa || n ? r = !0 : n = !0;
        }
        const f = c.value;
        if (!Yh(f)) return a(c, u);
        let d = u[mc];
        d || (d = {
          buckets: /* @__PURE__ */ new WeakMap(),
          backEdges: void 0
        }, u[mc] = d);
        let m;
        i === u ? m = o : (m = ky(d, e), i = u, o = m);
        const h = m.get(f);
        if (h)
          return c.value = h.value, h.issues ? h.issues.length && c.issues.push(...Rl(h.issues)) : (c.memo = !0, d.backEdges ?? (d.backEdges = /* @__PURE__ */ new WeakSet()), d.backEdges.add(h.value)), c;
        Ua = m;
        const v = qa.length, g = a(c, u);
        Ua = void 0;
        const b = qa.length > v ? qa.pop() : void 0;
        return g instanceof Promise ? g.then((S) => (b && (b.issues = S.issues.length ? Rl(S.issues) : zf), S)) : (b && (b.issues = g.issues.length ? Rl(g.issues) : zf), g);
      };
      e._zod.parse = l, e._zod.run === a && (e._zod.run = l);
    });
  }
};
function xy() {
  return Sy;
}
function Ay(e, t) {
  const r = e[mc]?.backEdges;
  return r !== void 0 && Yh(t) && r.has(t);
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
        return o.values.length === 1 ? `Invalid input: expected ${Mh(o.values[0])}` : `Invalid option: expected one of ${vf(o.values, "|")}`;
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
        return `Unrecognized key${o.keys.length > 1 ? "s" : ""}: ${vf(o.keys, ", ")}`;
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
var Cf, Ey = class {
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
(Cf = globalThis).__zod_globalRegistry ?? (Cf.__zod_globalRegistry = Oy());
var Qo = globalThis.__zod_globalRegistry;
function Qh(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function Py(e, t) {
  return new e(Qh({
    type: "string",
    ...Ae(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function My(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ny(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function zy(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...Ae(t)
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
    ...Ae(t)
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
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ly(e, t) {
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
function Ry(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Fy(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Hy(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function jy(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function By(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $y(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Wy(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Uy(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function qy(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Zy(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Gy(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Vy(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ky(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Jy(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Yy(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Xy(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...Ae(t)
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
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ek(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function tk(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function rk(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function nk(e, t) {
  return new e(Qh({
    type: "number",
    checks: [],
    ...Ae(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function ik(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ok(e, t) {
  return new e({
    type: "boolean",
    ...Ae(t)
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
    ...Ae(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Df(e, t) {
  return new Hh({
    check: "less_than",
    ...Ae(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Fl(e, t) {
  return new Hh({
    check: "less_than",
    ...Ae(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Lf(e, t) {
  return new jh({
    check: "greater_than",
    ...Ae(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Hl(e, t) {
  return new jh({
    check: "greater_than",
    ...Ae(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Rf(e, t) {
  return new r_({
    check: "multiple_of",
    ...Ae(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function ep(e, t) {
  return new i_({
    check: "max_length",
    ...Ae(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function ys(e, t) {
  return new o_({
    check: "min_length",
    ...Ae(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function tp(e, t) {
  return new a_({
    check: "length_equals",
    ...Ae(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function lk(e, t) {
  return new s_({
    check: "string_format",
    format: "regex",
    ...Ae(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function ck(e) {
  return new l_({
    check: "string_format",
    format: "lowercase",
    ...Ae(e)
  });
}
// @__NO_SIDE_EFFECTS__
function uk(e) {
  return new c_({
    check: "string_format",
    format: "uppercase",
    ...Ae(e)
  });
}
// @__NO_SIDE_EFFECTS__
function fk(e, t) {
  return new u_({
    check: "string_format",
    format: "includes",
    ...Ae(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function dk(e, t) {
  return new f_({
    check: "string_format",
    format: "starts_with",
    ...Ae(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function hk(e, t) {
  return new d_({
    check: "string_format",
    format: "ends_with",
    ...Ae(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function Eo(e) {
  return new h_({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function pk(e) {
  return /* @__PURE__ */ Eo((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function mk() {
  return /* @__PURE__ */ Eo((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function vk() {
  return /* @__PURE__ */ Eo((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function gk() {
  return /* @__PURE__ */ Eo((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function bk() {
  return /* @__PURE__ */ Eo((e) => Fb(e));
}
// @__NO_SIDE_EFFECTS__
function wk(e, t, r) {
  return new e({
    type: "array",
    element: t,
    ...Ae(r)
  });
}
// @__NO_SIDE_EFFECTS__
function _k(e, t, r) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...Ae(r)
  });
}
// @__NO_SIDE_EFFECTS__
function yk(e, t) {
  const r = /* @__PURE__ */ kk((n) => (n.addIssue = (i) => {
    if (typeof i == "string") n.issues.push(ka(i, n.value, r._zod.def));
    else {
      const o = i;
      o.fatal && (o.continue = !1), o.code ?? (o.code = "custom"), "input" in o || (o.input = n.value), o.inst ?? (o.inst = r), o.continue ?? (o.continue = !r._zod.def.abort), n.issues.push(ka(o));
    }
  }, e(n.value, n)), t);
  return r;
}
// @__NO_SIDE_EFFECTS__
function kk(e, t) {
  const r = new Cr({
    check: "custom",
    ...Ae(t)
  });
  return r._zod.check = e, r;
}
function la(e, ...t) {
  for (const r of t) for (const n of Reflect.ownKeys(r)) Object.prototype.propertyIsEnumerable.call(r, n) && Oi(e, n, r[n]);
  return e;
}
function rp(e) {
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
function ki(e, t, r, n, i) {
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
      const d = a.schema, m = t.processors[i.type];
      if (!m) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
      m(e, t, d, u);
    }
    const f = e._zod.parent;
    f && (a.ref || (a.ref = f), Jt(f, t, u), t.seen.get(f).isParent = !0);
  }
  const c = t.metadataRegistry.get(e);
  return c && la(a.schema, c), t.io === "input" && yr(e) && (delete a.schema.examples, delete a.schema.default), t.io === "input" && "_prefault" in a.schema && ((n = a.schema).default ?? (n.default = a.schema._prefault)), delete a.schema._prefault, t.seen.get(e).schema;
}
function Ff(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function np(e, t) {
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
      const d = e.external.registry.get(a[0])?.id, m = e.external.uri ?? ((v) => v);
      if (d) return { ref: m(d) };
      const h = a[1].defId ?? a[1].schema.id ?? `schema${e.counter++}`;
      return a[1].defId = h, {
        defId: h,
        ref: `${m("__shared")}#/${l}/${Ff(h)}`
      };
    }
    const c = "#", u = `${c}/${l}/`;
    if (a[1] === r && !a[1].schema.id) return { ref: c };
    const f = a[1].schema.id ?? `__schema${e.counter++}`;
    return {
      defId: f,
      ref: u + Ff(f)
    };
  }, o = (a) => {
    if (a[1].schema.$ref) return;
    const l = a[1], { ref: c, defId: u } = i(a);
    l.def = { ...l.schema }, u && (l.defId = u);
    const f = l.schema;
    for (const d in f) delete f[d];
    f.$ref = c;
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
function ip(e) {
  const t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  const r = [];
  for (const n of t) {
    if (!n || typeof n != "object") return;
    ip(n);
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
var op = /* @__PURE__ */ new Set([
  "type",
  "properties",
  "required",
  "additionalProperties"
]), Hf = ["oneOf", "anyOf"];
function jf(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function vc(e) {
  const t = [];
  for (const o of e) {
    if (typeof o != "object" || o.type !== "object") return null;
    for (const a in o) if (!op.has(a)) return null;
    t.push(o);
  }
  const r = {}, n = /* @__PURE__ */ new Set();
  for (const o of t) {
    for (const a in o.properties) {
      if (Object.prototype.hasOwnProperty.call(r, a)) continue;
      const l = [];
      for (const u of t) {
        const f = u.properties?.[a] ?? jf(u);
        f != null && (l.some((d) => JSON.stringify(d) === JSON.stringify(f)) || l.push(f));
      }
      const c = l.length === 1 ? l[0] : vc(l) ?? { allOf: l };
      Oi(r, a, c);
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
      const l = jf(a);
      l && !o.some((c) => JSON.stringify(c) === JSON.stringify(l)) && o.push(l);
    }
    o.length === 1 ? i.additionalProperties = o[0] : o.length > 1 && (i.additionalProperties = { allOf: o });
  }
  return i;
}
function Sk(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (const i of op) if (i in e) return;
  const r = t.filter((i) => Hf.some((o) => Array.isArray(i[o])));
  let n = null;
  if (!r.length) n = vc(t);
  else {
    const i = r[0], o = Hf.find((c) => Array.isArray(i[c]));
    if (Object.keys(i).length !== 1) return;
    const a = t.filter((c) => c !== i), l = i[o].map((c) => vc([...a, c]));
    if (l.some((c) => !c)) return;
    n = { [o]: l };
  }
  n && (delete e.allOf, la(e, n));
}
function ap(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const n = (l) => {
    const c = e.seen.get(l);
    if (c.ref === null) return;
    const u = c.def ?? c.schema, f = { ...u }, d = c.ref;
    if (c.ref = null, d) {
      n(d);
      const h = e.seen.get(d), v = h.schema;
      if (v.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (u.allOf = u.allOf ?? [], u.allOf.push(v)) : la(u, v), la(u, f), l._zod.parent === d) for (const g in u)
        g === "$ref" || g === "allOf" || g in f || delete u[g];
      if (v.$ref && h.def) for (const g in u)
        g === "$ref" || g === "allOf" || g in h.def && JSON.stringify(u[g]) === JSON.stringify(h.def[g]) && delete u[g];
    }
    const m = l._zod.parent;
    if (m && m !== d) {
      n(m);
      const h = e.seen.get(m);
      if (h?.schema.$ref && (u.$ref = h.schema.$ref, h.def))
        for (const v in u)
          v === "$ref" || v === "allOf" || v in h.def && JSON.stringify(u[v]) === JSON.stringify(h.def[v]) && delete u[v];
    }
    e.override({
      zodSchema: l,
      jsonSchema: u,
      path: c.path ?? []
    });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (const l of [...e.seen.entries()].reverse()) n(l[0]);
    if (e.target !== "openapi-3.0") for (const l of e.seen.entries()) ip(l[1].def ?? l[1].schema);
    for (const l of e.deferred) l();
    if (e.intersections.length) {
      const l = /* @__PURE__ */ new Map();
      for (const c of e.seen.values()) for (const u of [c.schema, c.def]) {
        const f = u?.allOf;
        if (!Array.isArray(f)) continue;
        const d = l.get(f);
        d ? d.push(u) : l.set(f, [u]);
      }
      for (const c of e.intersections) for (const u of l.get(c) ?? []) Sk(u);
    }
  }
  const i = {};
  if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const l = e.external.registry.get(t)?.id;
    if (!l) throw new Error("Schema is missing an `id` property");
    i.$id = e.external.uri(l);
  }
  la(i, r.defId ? r.schema : r.def ?? r.schema);
  const o = e.metadataRegistry.get(t)?.id;
  o !== void 0 && i.id === o && delete i.id;
  const a = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external) for (const l of e.seen.entries()) {
    const c = l[1];
    c.def && c.defId && (c.def.id === c.defId && delete c.def.id, Oi(a, c.defId, c.def));
  }
  e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(a).length > 0 && (e.target === "draft-2020-12" ? i.$defs = a : i.definitions = a);
  try {
    const l = JSON.parse(JSON.stringify(i));
    return Object.defineProperty(l, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: ks(t, "input", e.processors),
          output: ks(t, "output", e.processors)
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
var xk = (e, t = {}) => (r) => {
  const n = rp({
    ...r,
    processors: t
  });
  return Jt(e, n), np(n, e), ap(n, e);
}, ks = (e, t, r = {}) => (n) => {
  const { libraryOptions: i, target: o } = n ?? {}, a = rp({
    ...i ?? {},
    target: o,
    io: t,
    processors: r
  });
  return Jt(e, a), np(a, e), ap(a, e);
}, yo = (e, t, r) => {
  (e[t] === void 0 || r > e[t]) && (e[t] = r);
}, ko = (e, t, r) => {
  (e[t] === void 0 || r < e[t]) && (e[t] = r);
}, Bf = (e, t) => {
  yo(e, "minimum", t), ko(e, "maximum", t);
}, sp = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, lp = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, cp = (e, t) => {
  e.mime = e.mime ? e.mime.filter((r) => t.includes(r)) : [...t];
}, up = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, $f = (e, t) => yo(e, "minimum", t.minimum), Wf = (e, t) => ko(e, "maximum", t.maximum), Uf = (e) => (t, r) => {
  up(t, r.format);
  const [n, i] = e[r.format];
  yo(t, "minimum", n), ko(t, "maximum", i);
}, Ak = {
  greater_than: (e, t) => yo(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => ko(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => sp(e, t.value),
  number_format: Uf(Nh),
  bigint_format: Uf($b),
  min_length: $f,
  max_length: Wf,
  length_equals: (e, t) => Bf(e, t.length),
  min_size: $f,
  max_size: Wf,
  size_equals: (e, t) => Bf(e, t.size),
  string_format: (e, t) => {
    up(e, t.format), t.pattern && lp(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => cp(e, t.mime)
};
function dn(e) {
  const t = {}, r = e._zod.def, n = e._zod.traits.has("$ZodCheck") ? [e, ...r.checks ?? []] : r.checks ?? [];
  for (const o of n) Ak[o._zod.def.check]?.(t, o._zod.def);
  const i = e._zod.bag;
  i.minimum !== void 0 && yo(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && yo(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && ko(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && ko(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && sp(t, i.multipleOf), i.format !== void 0 && (t.format ?? (t.format = i.format), i.format.includes("int") && (t.isInt = !0)), i.mime && cp(t, i.mime);
  for (const o of i.patterns ?? []) lp(t, o);
  return t;
}
var Ik = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
}, Tk = /* @__PURE__ */ new Map([[Zh, Ww], [vu, Uw]]), fp = (e) => Tk.get(e) ?? e, Ek = (e, t, r, n) => {
  const i = r;
  i.type = "string";
  const { minimum: o, maximum: a, format: l, patterns: c, contentEncoding: u, laxFormat: f } = dn(e);
  if (typeof o == "number" && (i.minLength = o), typeof a == "number" && (i.maxLength = a), l && (i.format = Ik[l] ?? l, i.format === "" && delete i.format, (l === "time" || f) && delete i.format), u && (i.contentEncoding = u), c && c.size > 0) {
    const d = [...c].map(fp);
    d.length === 1 ? i.pattern = d[0].source : d.length > 1 && (i.allOf = [...d.map((m) => ({
      ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
      pattern: m.source
    }))]);
  }
}, Ok = (e, t, r, n) => {
  const i = r, { minimum: o, maximum: a, multipleOf: l, exclusiveMaximum: c, exclusiveMinimum: u, isInt: f } = dn(e);
  i.type = f ? "integer" : "number";
  const d = typeof u == "number" && u >= (o ?? Number.NEGATIVE_INFINITY), m = typeof c == "number" && c <= (a ?? Number.POSITIVE_INFINITY), h = t.target === "draft-04" || t.target === "openapi-3.0";
  if (d ? h ? (i.minimum = u, i.exclusiveMinimum = !0) : i.exclusiveMinimum = u : typeof o == "number" && (i.minimum = o), m ? h ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof a == "number" && (i.maximum = a), l) {
    const v = /* @__PURE__ */ new Set();
    for (const S of l) Number.isFinite(S) && S !== 0 ? v.add(Math.abs(S)) : ki(e, t, i, n, `A multipleOf divisor of ${S} cannot be represented in JSON Schema`);
    const [g, ...b] = v;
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
    if (ki(e, t, r, n, "Literal `undefined` cannot be represented in JSON Schema")) return;
  } else if (typeof a == "bigint") {
    if (ki(e, t, r, n, "BigInt literals cannot be represented in JSON Schema")) return;
    o.push(Number(a));
  } else o.push(a);
  if (o.length !== 0)
    if (o.length === 1) {
      const a = o[0];
      r.type = a === null ? "null" : typeof a, t.target === "draft-04" || t.target === "openapi-3.0" ? r.enum = [a] : r.const = a;
    } else
      o.every((a) => typeof a == "number") && (r.type = "number"), o.every((a) => typeof a == "string") && (r.type = "string"), o.every((a) => typeof a == "boolean") && (r.type = "boolean"), o.every((a) => a === null) && (r.type = "null"), r.enum = o;
}, Dk = (e, t, r, n) => {
  ki(e, t, r, n, "Custom types cannot be represented in JSON Schema");
}, Lk = (e, t, r, n) => {
  ki(e, t, r, n, "Transforms cannot be represented in JSON Schema");
}, Rk = (e, t, r, n) => {
  const i = r, o = e._zod.def, { minimum: a, maximum: l } = dn(e);
  typeof a == "number" && (i.minItems = a), typeof l == "number" && (i.maxItems = l), i.type = "array", i.items = Jt(o.element, t, {
    ...n,
    path: [...n.path, "items"]
  });
};
function Ss(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? Ss(t.out) : t.type === "catch" ? Ss(t.innerType) : e._zod.optin;
}
var Fk = (e, t, r, n) => {
  const i = r, o = e._zod.def, a = o.shape;
  if (Object.getOwnPropertySymbols(a).length && ki(e, t, i, n, "Symbol keys cannot be represented in JSON Schema")) return;
  i.type = "object", i.properties = {};
  for (const c in a) Oi(i.properties, c, Jt(a[c], t, {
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
    (t.io === "input" ? Ss(u) === void 0 : u._zod.optout === void 0) && l.push(c);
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
    const v = e.get(t)?.def;
    if (!v) return t;
    const g = gc(e, v, r);
    return g === v ? t : g;
  }
  for (const v of ["anyOf", "oneOf"]) {
    const g = t[v];
    if (!Array.isArray(g)) continue;
    const b = g.map((S) => gc(e, S, r));
    b.some((S, T) => S !== g[T]) && (t = {
      ...t,
      [v]: b
    });
  }
  const n = Array.isArray(t.type) ? t.type : [t.type], i = !n.includes("string") && n.some((v) => v === "number" || v === "integer"), o = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!i && !o?.some((v) => typeof v == "number")) return t;
  const { minimum: a, maximum: l, exclusiveMinimum: c, exclusiveMaximum: u, multipleOf: f, format: d, id: m, ...h } = t;
  return h.enum ? h.enum = h.enum.map((v) => typeof v == "number" ? String(v) : v) : typeof h.const == "number" && (h.const = String(h.const)), i && (h.type = "string", o || (h.pattern = (n.includes("number") ? hu : Xw).source)), h;
}
var bc = /* @__PURE__ */ new WeakMap();
function Bk(e) {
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
var $k = (e, t, r, n) => {
  const i = r, o = e._zod.def;
  i.type = "object";
  const a = o.keyType, l = dn(a).patterns;
  if (o.mode === "loose" && l && l.size > 0) {
    const f = Jt(o.valueType, t, {
      ...n,
      path: [
        ...n.path,
        "patternProperties",
        "*"
      ]
    });
    i.patternProperties = {};
    for (const d of l) Oi(i.patternProperties, fp(d).source, f);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      i.propertyNames = Jt(o.keyType, t, {
        ...n,
        path: [...n.path, "propertyNames"]
      });
      let f = bc.get(t);
      f || (f = [], bc.set(t, f), t.deferred.push(() => Bk(t))), f.push(e);
    }
    i.additionalProperties = Jt(o.valueType, t, {
      ...n,
      path: [...n.path, "additionalProperties"]
    });
  }
  const c = a._zod.values, u = t.io === "input" && Ss(o.valueType) !== void 0;
  if (c && !o.partial && !u) {
    const f = [...c].filter((d) => typeof d == "string" || typeof d == "number");
    f.length > 0 && (i.required = f.map(String));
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
function dp(e, t, r, n, i) {
  let o = !1;
  const a = JSON.stringify(e, (l, c) => typeof c != "bigint" ? c : (o = !0, null));
  return o ? (ki(t, r, n, i, "BigInt defaults cannot be represented in JSON Schema"), gu) : JSON.parse(a);
}
var qk = (e, t, r, n) => {
  const i = e._zod.def;
  Jt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType;
  const a = dp(i.defaultValue, e, t, r, n);
  a !== gu && (r.default = a);
}, Zk = (e, t, r, n) => {
  const i = e._zod.def;
  Jt(i.innerType, t, n);
  const o = t.seen.get(e);
  if (o.ref = i.innerType, t.io !== "input") return;
  const a = dp(i.defaultValue, e, t, r, n);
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
    ki(e, t, r, n, "Dynamic catch values are not supported in JSON Schema");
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
}, hp = (e, t, r, n) => {
  const i = e._zod.def;
  Jt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType;
}, qf = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function Za(e, t, r) {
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
  qf.has(r) || (qf.add(r), Za(r, "format", (n) => (i) => hw(n, i)), Za(r, "flatten", (n) => (i) => dw(n, i)), Za(r, "addIssue", (n) => (i) => {
    n.issues.push(i), n.message = JSON.stringify(n.issues, fc, 2);
  }), Za(r, "addIssues", (n) => (i) => {
    n.issues.push(...i), n.message = JSON.stringify(n.issues, fc, 2);
  }), Object.defineProperty(r, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, rn = /* @__PURE__ */ K("ZodError", Jk, void 0, { Parent: Error }), Yk = /* @__PURE__ */ cu(rn), Xk = /* @__PURE__ */ uu(rn), Qk = /* @__PURE__ */ fu(rn), e0 = /* @__PURE__ */ du(rn), t0 = /* @__PURE__ */ ww(rn), r0 = /* @__PURE__ */ _w(rn), n0 = /* @__PURE__ */ yw(rn), i0 = /* @__PURE__ */ kw(rn), o0 = /* @__PURE__ */ Sw(rn), a0 = /* @__PURE__ */ xw(rn), s0 = /* @__PURE__ */ Aw(rn), l0 = /* @__PURE__ */ Iw(rn);
function c0() {
  pn.localeError || Cn(Ty());
}
function Xs() {
  pn.memoizer || Cn({ memoizer: xy() });
}
var Ht = /* @__PURE__ */ K("ZodType", (e, t) => (c0(), Ft.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    const t = this.def;
    return this.clone(Fr(t, { checks: [...t.checks ?? [], ...e.map((r) => typeof r == "function" ? { _zod: {
      check: r,
      def: { check: "custom" },
      onattach: []
    } } : r)] }), { parent: !0 });
  },
  with(...e) {
    return this.check(...e);
  },
  clone(e, t) {
    return Pi(this, e, t);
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
    return this.check(/* @__PURE__ */ Eo(e));
  },
  optional() {
    return Vf(this);
  },
  exactOptional() {
    return G0(this);
  },
  nullable() {
    return Kf(this);
  },
  nullish() {
    return Vf(Kf(this));
  },
  nonoptional(e) {
    return Q0(this, e);
  },
  array() {
    return Zr(this);
  },
  or(e) {
    return B0([this, e]);
  },
  and(e) {
    return W0(this, e);
  },
  transform(e) {
    return Jf(this, Z0(e));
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
    return Jf(this, e);
  },
  readonly() {
    return i1(this);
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
    return Ch(this, "~standard", {
      ...$h(this),
      jsonSchema: {
        input: ks(this, "input"),
        output: ks(this, "output")
      }
    });
  },
  set "~standard"(e) {
    yi(this, "~standard", e);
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
    yi(this, "spa", e);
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
    return xk(this, {})(e);
  },
  get description() {
    return Qo.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
}), pp = /* @__PURE__ */ K("_ZodString", (e, t) => {
  mu.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ek(e, r, n, i);
}, /* @__PURE__ */ Dh({
  format: (e) => dn(e).format ?? null,
  minLength: (e) => dn(e).minimum ?? null,
  maxLength: (e) => dn(e).maximum ?? null
}, {
  regex(...e) {
    return this.check(/* @__PURE__ */ lk(...e));
  },
  includes(...e) {
    return this.check(/* @__PURE__ */ fk(...e));
  },
  startsWith(...e) {
    return this.check(/* @__PURE__ */ dk(...e));
  },
  endsWith(...e) {
    return this.check(/* @__PURE__ */ hk(...e));
  },
  min(...e) {
    return this.check(/* @__PURE__ */ ys(...e));
  },
  max(...e) {
    return this.check(/* @__PURE__ */ ep(...e));
  },
  length(...e) {
    return this.check(/* @__PURE__ */ tp(...e));
  },
  nonempty(...e) {
    return this.check(/* @__PURE__ */ ys(1, ...e));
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
    return this.check(/* @__PURE__ */ pk(...e));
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
})), u0 = /* @__PURE__ */ K("ZodString", (e, t) => {
  mu.init(e, t), pp.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ My(m0, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ Ry(g0, e));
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
    return this.check(/* @__PURE__ */ zy(Ga, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ Cy(Ga, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ Dy(Ga, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ Ly(Ga, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ Hy(w0, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ jy(_0, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ By(y0, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ $y(k0, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ Ky(O0, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ Jy(P0, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ Wy(S0, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ Uy(x0, e));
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
    return this.check(/* @__PURE__ */ Qy(f0, e));
  },
  date(e) {
    return this.check(/* @__PURE__ */ ek(d0, e));
  },
  time(e) {
    return this.check(/* @__PURE__ */ tk(h0, e));
  },
  duration(e) {
    return this.check(/* @__PURE__ */ rk(p0, e));
  }
});
function Ye(e) {
  return /* @__PURE__ */ Py(u0, e);
}
var jt = /* @__PURE__ */ K("ZodStringFormat", (e, t) => {
  Dt.init(e, t), pp.init(e, t);
}), f0 = /* @__PURE__ */ K("ZodISODateTime", (e, t) => {
  z_.init(e, t), jt.init(e, t);
}), d0 = /* @__PURE__ */ K("ZodISODate", (e, t) => {
  C_.init(e, t), jt.init(e, t);
}), h0 = /* @__PURE__ */ K("ZodISOTime", (e, t) => {
  D_.init(e, t), jt.init(e, t);
}), p0 = /* @__PURE__ */ K("ZodISODuration", (e, t) => {
  L_.init(e, t), jt.init(e, t);
}), m0 = /* @__PURE__ */ K("ZodEmail", (e, t) => {
  w_.init(e, t), jt.init(e, t);
}), v0 = /* @__PURE__ */ K("ZodGUID", (e, t) => {
  g_.init(e, t), jt.init(e, t);
}), Ga = /* @__PURE__ */ K("ZodUUID", (e, t) => {
  b_.init(e, t), jt.init(e, t);
}), g0 = /* @__PURE__ */ K("ZodURL", (e, t) => {
  A_.init(e, t), jt.init(e, t);
}), b0 = /* @__PURE__ */ K("ZodEmoji", (e, t) => {
  I_.init(e, t), jt.init(e, t);
}), w0 = /* @__PURE__ */ K("ZodNanoID", (e, t) => {
  T_.init(e, t), jt.init(e, t);
}), _0 = /* @__PURE__ */ K("ZodCUID", (e, t) => {
  E_.init(e, t), jt.init(e, t);
}), y0 = /* @__PURE__ */ K("ZodCUID2", (e, t) => {
  O_.init(e, t), jt.init(e, t);
}), k0 = /* @__PURE__ */ K("ZodULID", (e, t) => {
  P_.init(e, t), jt.init(e, t);
}), S0 = /* @__PURE__ */ K("ZodXID", (e, t) => {
  M_.init(e, t), jt.init(e, t);
}), x0 = /* @__PURE__ */ K("ZodKSUID", (e, t) => {
  N_.init(e, t), jt.init(e, t);
}), A0 = /* @__PURE__ */ K("ZodIPv4", (e, t) => {
  R_.init(e, t), jt.init(e, t);
}), I0 = /* @__PURE__ */ K("ZodIPv6", (e, t) => {
  H_.init(e, t), jt.init(e, t);
}), T0 = /* @__PURE__ */ K("ZodCIDRv4", (e, t) => {
  j_.init(e, t), jt.init(e, t);
}), E0 = /* @__PURE__ */ K("ZodCIDRv6", (e, t) => {
  $_.init(e, t), jt.init(e, t);
}), O0 = /* @__PURE__ */ K("ZodBase64", (e, t) => {
  W_.init(e, t), jt.init(e, t);
}), P0 = /* @__PURE__ */ K("ZodBase64URL", (e, t) => {
  q_.init(e, t), jt.init(e, t);
}), M0 = /* @__PURE__ */ K("ZodE164", (e, t) => {
  Z_.init(e, t), jt.init(e, t);
}), N0 = /* @__PURE__ */ K("ZodJWT", (e, t) => {
  V_.init(e, t), jt.init(e, t);
}), mp = /* @__PURE__ */ K("ZodNumber", (e, t) => {
  Gh.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ok(e, r, n, i), e.isFinite = !0;
}, /* @__PURE__ */ Dh({
  minValue: (e) => {
    const { minimum: t, exclusiveMinimum: r } = dn(e);
    return Math.max(t ?? Number.NEGATIVE_INFINITY, r ?? Number.NEGATIVE_INFINITY);
  },
  maxValue: (e) => {
    const { maximum: t, exclusiveMaximum: r } = dn(e);
    return Math.min(t ?? Number.POSITIVE_INFINITY, r ?? Number.POSITIVE_INFINITY);
  },
  isInt: (e) => {
    const { isInt: t, multipleOf: r } = dn(e);
    return !!t || !!r?.some(Number.isSafeInteger);
  },
  format: (e) => dn(e).format ?? null
}, {
  gt(e, t) {
    return this.check(/* @__PURE__ */ Lf(e, t));
  },
  gte(e, t) {
    return this.check(/* @__PURE__ */ Hl(e, t));
  },
  min(e, t) {
    return this.check(/* @__PURE__ */ Hl(e, t));
  },
  lt(e, t) {
    return this.check(/* @__PURE__ */ Df(e, t));
  },
  lte(e, t) {
    return this.check(/* @__PURE__ */ Fl(e, t));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ Fl(e, t));
  },
  int(e) {
    return this.check(Zf(e));
  },
  safe(e) {
    return this.check(Zf(e));
  },
  positive(e) {
    return this.check(/* @__PURE__ */ Lf(0, e));
  },
  nonnegative(e) {
    return this.check(/* @__PURE__ */ Hl(0, e));
  },
  negative(e) {
    return this.check(/* @__PURE__ */ Df(0, e));
  },
  nonpositive(e) {
    return this.check(/* @__PURE__ */ Fl(0, e));
  },
  multipleOf(e, t) {
    return this.check(/* @__PURE__ */ Rf(e, t));
  },
  step(e, t) {
    return this.check(/* @__PURE__ */ Rf(e, t));
  },
  finite() {
    return this;
  }
}));
function li(e) {
  return /* @__PURE__ */ nk(mp, e);
}
var z0 = /* @__PURE__ */ K("ZodNumberFormat", (e, t) => {
  K_.init(e, t), mp.init(e, t);
});
function Zf(e) {
  return /* @__PURE__ */ ik(z0, e);
}
var C0 = /* @__PURE__ */ K("ZodBoolean", (e, t) => {
  J_.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => Pk(e, r, n, i);
});
function Sn(e) {
  return /* @__PURE__ */ ok(C0, e);
}
var D0 = /* @__PURE__ */ K("ZodUnknown", (e, t) => {
  Y_.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => Nk(e, r, n, i);
});
function xs() {
  return /* @__PURE__ */ ak(D0);
}
var L0 = /* @__PURE__ */ K("ZodNever", (e, t) => {
  X_.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => Mk(e, r, n, i);
});
function R0(e) {
  return /* @__PURE__ */ sk(L0, e);
}
var F0 = /* @__PURE__ */ K("ZodArray", (e, t) => {
  Xs(), ty.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => Rk(e, r, n, i), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ ys(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ ys(1, e));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ ep(e, t));
  },
  length(e, t) {
    return this.check(/* @__PURE__ */ tp(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function Zr(e, t) {
  return /* @__PURE__ */ wk(F0, e, t);
}
var H0 = /* @__PURE__ */ K("ZodObject", (e, t) => {
  Xs(), iy.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => Fk(e, r, n, i), rw(e, "shape", (r) => r._zod.def.shape, !1);
}, {
  keyof() {
    return As(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(Fr(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(Fr(this._zod.def, { catchall: xs() }));
  },
  loose() {
    return this.clone(Fr(this._zod.def, { catchall: xs() }));
  },
  strict() {
    return this.clone(Fr(this._zod.def, { catchall: R0() }));
  },
  strip() {
    return this.clone(Fr(this._zod.def, { catchall: void 0 }));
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
    return gf(vp, this, e[0]);
  },
  exactPartial(...e) {
    return gf(gp, this, e[0], "exactPartial");
  },
  required(...e) {
    return Vb(bp, this, e[0]);
  }
});
function tr(e, t) {
  const r = {
    type: "object",
    shape: e ?? {},
    ...Ae(t)
  };
  return new H0(r);
}
var j0 = /* @__PURE__ */ K("ZodUnion", (e, t) => {
  oy.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => Hk(e, r, n, i), e.options = t.options;
});
function B0(e, t) {
  return new j0({
    type: "union",
    options: e,
    ...Ae(t)
  });
}
var $0 = /* @__PURE__ */ K("ZodIntersection", (e, t) => {
  ay.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => jk(e, r, n, i);
});
function W0(e, t) {
  return new $0({
    type: "intersection",
    left: e,
    right: t
  });
}
var Gf = /* @__PURE__ */ K("ZodRecord", (e, t) => {
  Xs(), sy.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => $k(e, r, n, i), e.keyType = t.keyType, e.valueType = t.valueType;
});
function Qs(e, t, r) {
  return !t || !t._zod ? new Gf({
    type: "record",
    keyType: Ye(),
    valueType: e,
    ...Ae(t)
  }) : new Gf({
    type: "record",
    keyType: e,
    valueType: t,
    ...Ae(r)
  });
}
var wc = /* @__PURE__ */ K("ZodEnum", (e, t) => {
  ly.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (n, i, o) => zk(e, n, i, o), e.enum = t.entries, e.options = [...e._zod.values];
  const r = new Set(Object.keys(t.entries));
  e.extract = (n, i) => {
    const o = {};
    for (const a of n) if (r.has(a)) o[a] = t.entries[a];
    else throw new Error(`Key ${a} not found in enum`);
    return new wc({
      ...t,
      checks: [],
      ...Ae(i),
      entries: o
    });
  }, e.exclude = (n, i) => {
    const o = { ...t.entries };
    for (const a of n) if (r.has(a)) delete o[a];
    else throw new Error(`Key ${a} not found in enum`);
    return new wc({
      ...t,
      checks: [],
      ...Ae(i),
      entries: o
    });
  };
});
function As(e, t) {
  const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
  return new wc({
    type: "enum",
    entries: r,
    ...Ae(t)
  });
}
var U0 = /* @__PURE__ */ K("ZodLiteral", (e, t) => {
  cy.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ck(e, r, n, i), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
    if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
    return t.values[0];
  } });
});
function _c(e, t) {
  return new U0({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...Ae(t)
  });
}
var q0 = /* @__PURE__ */ K("ZodTransform", (e, t) => {
  Xs(), uy.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => Lk(e, r, n, i), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new Lh(e.constructor.name);
    r.addIssue = (o) => {
      if (typeof o == "string") r.issues.push(ka(o, r.value, t));
      else {
        const a = o;
        a.fatal && (a.continue = !1), a.code ?? (a.code = "custom"), "input" in a || (a.input = r.value), a.inst ?? (a.inst = e), r.issues.push(ka(a));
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
var vp = /* @__PURE__ */ K("ZodOptional", (e, t) => {
  Jh.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => hp(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Vf(e) {
  return new vp({
    type: "optional",
    innerType: e
  });
}
var gp = /* @__PURE__ */ K("ZodExactOptional", (e, t) => {
  fy.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => hp(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function G0(e) {
  return new gp({
    type: "optional",
    innerType: e
  });
}
var V0 = /* @__PURE__ */ K("ZodNullable", (e, t) => {
  dy.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => Wk(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Kf(e) {
  return new V0({
    type: "nullable",
    innerType: e
  });
}
var K0 = /* @__PURE__ */ K("ZodDefault", (e, t) => {
  hy.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => qk(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function J0(e, t) {
  return new K0({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Ph(t);
    }
  });
}
var Y0 = /* @__PURE__ */ K("ZodPrefault", (e, t) => {
  py.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => Zk(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function X0(e, t) {
  return new Y0({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Ph(t);
    }
  });
}
var bp = /* @__PURE__ */ K("ZodNonOptional", (e, t) => {
  my.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => Uk(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Q0(e, t) {
  return new bp({
    type: "nonoptional",
    innerType: e,
    ...Ae(t)
  });
}
var e1 = /* @__PURE__ */ K("ZodCatch", (e, t) => {
  vy.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => Gk(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function t1(e, t) {
  return new e1({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : iw(t)
  });
}
var r1 = /* @__PURE__ */ K("ZodPipe", (e, t) => {
  gy.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => Vk(e, r, n, i), e.in = t.in, e.out = t.out;
});
function Jf(e, t) {
  return new r1({
    type: "pipe",
    in: e,
    out: t
  });
}
var n1 = /* @__PURE__ */ K("ZodReadonly", (e, t) => {
  by.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => Kk(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function i1(e) {
  return new n1({
    type: "readonly",
    innerType: e
  });
}
var o1 = /* @__PURE__ */ K("ZodCustom", (e, t) => {
  wy.init(e, t), Ht.init(e, t), e._zod.processJSONSchema = (r, n, i) => Dk(e, r, n, i);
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
], f1 = [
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
function wp(e) {
  if (!e || e.length > 1024 || e.startsWith("/") || e.endsWith("/") || /[\u0000-\u001f\u007f\\]/.test(e) || /^[A-Za-z]:/.test(e)) return !1;
  for (const t of e.split("/"))
    if (!t || t === "." || t === ".." || new TextEncoder().encode(t).length > 255) return !1;
  return !0;
}
var Un = Ye().refine((e) => wp(e), { message: "Path must be a safe relative package path." }).refine((e) => e.startsWith("app/"), { message: "Application paths must be under app/." }), _p = tr({
  html: Un.optional(),
  module: Un.optional(),
  worker: Un.optional(),
  variant: Qs(Ye().min(1).max(64), tr({
    html: Un.optional(),
    module: Un.optional()
  })).optional()
}).refine((e) => !!(e.html || e.module || e.worker || e.variant && Object.keys(e.variant).length), { message: "Entry must define html, module, worker or at least one variant." }), d1 = tr({
  format: _c("hmng"),
  formatVersion: li().int().min(1),
  id: Ye().regex(/^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/, "Invalid application id.").min(3).max(128),
  name: Ye().min(1).max(60),
  version: Ye().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, "Invalid semantic version."),
  description: Ye().max(200).optional(),
  author: Ye().max(80).optional(),
  license: Ye().max(40).optional(),
  homepage: Ye().url().optional(),
  icon: Un.optional(),
  category: As(u1).optional(),
  createdAt: Ye().optional(),
  entry: _p,
  runtimes: Zr(Ye().min(1).max(48)).min(1),
  requiredRuntimes: Zr(Ye().min(1).max(48)).optional(),
  window: tr({
    width: li().int().min(160).max(8192).optional(),
    height: li().int().min(160).max(8192).optional(),
    minWidth: li().int().min(120).max(8192).optional(),
    minHeight: li().int().min(120).max(8192).optional(),
    resizable: Sn().optional()
  }).optional(),
  permissions: Zr(As(l1)).default([]),
  network: tr({ allowedHosts: Zr(Ye().min(1).max(253)).max(64).optional() }).optional(),
  capabilities: tr({ wasm: tr({
    gc: Sn().optional(),
    simd: Sn().optional(),
    threads: Sn().optional(),
    exceptions: Sn().optional(),
    componentModel: Sn().optional()
  }).optional() }).optional(),
  compatibility: tr({ minRuntime: Ye().optional() }).optional(),
  imports: Qs(Ye().min(1).max(120), Ye().min(1).max(120)).optional(),
  dependencies: Zr(tr({
    name: Ye().min(1).max(120),
    version: Ye().max(60).optional(),
    shared: Sn().optional(),
    bundled: Sn().optional()
  })).optional(),
  source: tr({
    languages: Zr(Ye()).optional(),
    adapters: Zr(Ye()).optional()
  }).optional(),
  build: tr({
    compiler: Ye().optional(),
    compilerVersion: Ye().optional(),
    builtAt: Ye().optional()
  }).optional(),
  signature: tr({ path: Un.or(_c("META-INF/signature.json")).optional() }).optional(),
  update: tr({
    feed: Ye().optional(),
    channel: Ye().optional()
  }).optional()
}).catchall(xs()), h1 = tr({
  id: Ye().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/, "Invalid module id."),
  type: As(f1),
  path: Un,
  language: Ye().max(40).optional(),
  entry: Sn().optional(),
  dependencies: Zr(Ye().min(1).max(120)).optional(),
  features: Qs(Ye(), Sn()).optional(),
  integrity: Ye().regex(/^sha256-[0-9a-f]{64}$/).optional()
}).catchall(xs()), p1 = tr({
  path: Un,
  mediaType: Ye().min(1).max(120),
  size: li().int().min(0).optional()
}), m1 = tr({
  format: li().int().min(1),
  entry: _p,
  modules: Zr(h1).default([]),
  assets: Zr(p1).default([]),
  packages: Zr(Ye().min(1)).default([])
}), v1 = tr({
  algorithm: _c("sha256"),
  files: Qs(Ye(), tr({
    size: li().int().min(0),
    sha256: Ye().regex(/^[0-9a-f]{64}$/)
  }))
});
function g1(e) {
  const t = d1.safeParse(e);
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
  return ns(r.entry).length || n.push("entry: no entry path found."), r.icon && !r.icon.startsWith("app/") && n.push("icon: must be under app/."), r.signature?.path && !r.signature.path.startsWith("META-INF/") && n.push("signature.path: must be under META-INF/."), {
    ok: n.length === 0,
    manifest: n.length ? void 0 : r,
    errors: n
  };
}
function ns(e) {
  const t = [];
  if (e.html && t.push(e.html), e.module && t.push(e.module), e.worker && t.push(e.worker), e.variant) for (const r of Object.values(e.variant))
    r.html && t.push(r.html), r.module && t.push(r.module);
  return Array.from(new Set(t));
}
function el(e) {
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
  const r = el(t);
  return /^(text\/|application\/(json|xml|javascript))/.test(r) || r === "image/svg+xml";
}
var w1 = new TextEncoder(), _1 = new TextDecoder("utf-8", { fatal: !1 });
function Yf(e) {
  return w1.encode(e);
}
function fn(e) {
  return _1.decode(e);
}
function y1(e) {
  let t = "";
  for (let r = 0; r < e.length; r++) t += e[r].toString(16).padStart(2, "0");
  return t;
}
function Sa(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode.apply(null, Array.from(e.subarray(n, n + 32768)));
  return btoa(t);
}
function Is(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++) r[n] = t.charCodeAt(n);
  return r;
}
var yT = (() => {
  const e = /* @__PURE__ */ new Uint32Array(256);
  for (let t = 0; t < 256; t++) {
    let r = t;
    for (let n = 0; n < 8; n++) r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
    e[t] = r >>> 0;
  }
  return e;
})();
async function Xf(e) {
  const t = globalThis.crypto?.subtle;
  if (!t) throw new ae("HMNG_INTEGRITY", "SHA-256 is not available in this environment.");
  const r = new Uint8Array(e.byteLength);
  r.set(e);
  const n = await t.digest("SHA-256", r.buffer);
  return y1(new Uint8Array(n));
}
function k1(e, t = "path") {
  if (!wp(e)) throw new ae("HMNG_UNSAFE_PATH", `Unsafe ${t}: "${e}".`);
}
function Qf(e) {
  const t = [];
  for (const r of e.replace(/\\/g, "/").split("/"))
    if (!(!r || r === "."))
      if (r === "..") {
        if (!t.length) return "";
        t.pop();
      } else t.push(r);
  return t.join("/");
}
function yp(e, t) {
  if (t.startsWith("/")) return Qf("app/" + t.replace(/^\/+/, ""));
  const r = e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "";
  return Qf(r ? `${r}/${t}` : t);
}
function ed(e) {
  return String(e).replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
function S1(e, t) {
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
var Hr = Uint8Array, co = Uint16Array, x1 = Int32Array, kp = new Hr([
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
]), Sp = new Hr([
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
]), A1 = new Hr([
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
]), xp = function(e, t) {
  for (var r = new co(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
  for (var i = new x1(r[30]), n = 1; n < 30; ++n) for (var o = r[n]; o < r[n + 1]; ++o) i[o] = o - r[n] << 5 | n;
  return {
    b: r,
    r: i
  };
}, Ap = xp(kp, 2), Ip = Ap.b, I1 = Ap.r;
Ip[28] = 258, I1[258] = 28;
var Tp = xp(Sp, 0), T1 = Tp.b, kT = Tp.r, kc = new co(32768);
for (var Mt = 0; Mt < 32768; ++Mt) {
  var ri = (Mt & 43690) >> 1 | (Mt & 21845) << 1;
  ri = (ri & 52428) >> 2 | (ri & 13107) << 2, ri = (ri & 61680) >> 4 | (ri & 3855) << 4, kc[Mt] = ((ri & 65280) >> 8 | (ri & 255) << 8) >> 1;
}
var ca = (function(e, t, r) {
  for (var n = e.length, i = 0, o = new co(t); i < n; ++i) e[i] && ++o[e[i] - 1];
  var a = new co(t);
  for (i = 1; i < t; ++i) a[i] = a[i - 1] + o[i - 1] << 1;
  var l;
  if (r) {
    l = new co(1 << t);
    var c = 15 - t;
    for (i = 0; i < n; ++i) if (e[i])
      for (var u = i << 4 | e[i], f = t - e[i], d = a[e[i] - 1]++ << f, m = d | (1 << f) - 1; d <= m; ++d) l[kc[d] >> c] = u;
  } else
    for (l = new co(n), i = 0; i < n; ++i) e[i] && (l[i] = kc[a[e[i] - 1]++] >> 15 - e[i]);
  return l;
}), Ea = new Hr(288);
for (var Mt = 0; Mt < 144; ++Mt) Ea[Mt] = 8;
for (var Mt = 144; Mt < 256; ++Mt) Ea[Mt] = 9;
for (var Mt = 256; Mt < 280; ++Mt) Ea[Mt] = 7;
for (var Mt = 280; Mt < 288; ++Mt) Ea[Mt] = 8;
var Ep = new Hr(32);
for (var Mt = 0; Mt < 32; ++Mt) Ep[Mt] = 5;
var E1 = /* @__PURE__ */ ca(Ea, 9, 1), O1 = /* @__PURE__ */ ca(Ep, 5, 1), jl = function(e) {
  for (var t = e[0], r = 1; r < e.length; ++r) e[r] > t && (t = e[r]);
  return t;
}, ln = function(e, t, r) {
  var n = t / 8 | 0;
  return (e[n] | e[n + 1] << 8) >> (t & 7) & r;
}, Bl = function(e, t) {
  var r = t / 8 | 0;
  return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (t & 7);
}, P1 = function(e) {
  return (e + 7) / 8 | 0;
}, bu = function(e, t, r) {
  return (t == null || t < 0) && (t = 0), (r == null || r > e.length) && (r = e.length), new Hr(e.subarray(t, r));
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
], Rr = function(e, t, r) {
  var n = new Error(t || M1[e]);
  if (n.code = e, Error.captureStackTrace && Error.captureStackTrace(n, Rr), !r) throw n;
  return n;
}, N1 = function(e, t, r, n) {
  var i = e.length, o = n ? n.length : 0, a = i * 8, l = !r, c = t.i, u = l || c != 2, f = t.f || 0, d = t.p || 0, m = t.b || 0, h = t.l, v = t.d, g = t.m, b = t.n;
  if (!i || f && !h) return l ? new Hr(0) : r.subarray(0, t.b || 0);
  l && (r = new Hr(i * 3));
  var S = function(ft) {
    var Be = r.length;
    if (ft > Be) {
      var st = new Hr(Math.max(Be * 2, ft));
      st.set(r), r = st;
    }
  };
  do {
    if (!h) {
      f = ln(e, d, 1);
      var T = ln(e, d + 1, 3);
      if (d += 3, T)
        if (T == 1) h = E1, v = O1, g = 9, b = 5;
        else if (T == 2) {
          var E = ln(e, d, 31) + 257, I = ln(e, d + 10, 15) + 4, C = E + ln(e, d + 5, 31) + 1;
          d += 14;
          for (var z = new Hr(C), W = new Hr(19), q = 0; q < I; ++q) W[A1[q]] = ln(e, d + q * 3, 7);
          d += I * 3;
          for (var le = jl(W), re = (1 << le) - 1, Z = ca(W, le, 1), q = 0; q < C; ) {
            var ge = Z[ln(e, d, re)];
            d += ge & 15;
            var A = ge >> 4;
            if (A < 16) z[q++] = A;
            else {
              var ce = 0, Te = 0;
              for (A == 16 ? (Te = 3 + ln(e, d, 3), d += 2, ce = z[q - 1]) : A == 17 ? (Te = 3 + ln(e, d, 7), d += 3) : A == 18 && (Te = 11 + ln(e, d, 127), d += 7); Te--; ) z[q++] = ce;
            }
          }
          var Me = z.subarray(0, E), ze = z.subarray(E);
          g = jl(Me), b = jl(ze), h = ca(Me, g, 1), v = ca(ze, b, 1);
        } else Rr(1);
      else {
        var A = P1(d) + 4, y = e[A - 4] | e[A - 3] << 8, _ = A + y;
        if (_ > i) {
          c && Rr(0);
          break;
        }
        u && S(m + y), r.set(e.subarray(A, Math.min(_, A + r.length - m)), m), t.b = m += y, t.p = d = _ * 8, t.f = f;
        continue;
      }
      if (d > a) {
        c && Rr(0);
        break;
      }
    }
    u && S(m + 131072);
    for (var $ = (1 << g) - 1, me = (1 << b) - 1, te = d; ; te = d) {
      var ce = h[Bl(e, d) & $], oe = ce >> 4;
      if (d += ce & 15, d > a) {
        c && Rr(0);
        break;
      }
      if (ce || Rr(2), oe < 256) r[m++] = oe;
      else if (oe == 256) {
        te = d, h = null;
        break;
      } else {
        var Ee = oe - 254;
        if (oe > 264) {
          var q = oe - 257, fe = kp[q];
          Ee = ln(e, d, (1 << fe) - 1) + Ip[q], d += fe;
        }
        var xe = v[Bl(e, d) & me], Oe = xe >> 4;
        xe || Rr(3), d += xe & 15;
        var ze = T1[Oe];
        if (Oe > 3) {
          var fe = Sp[Oe];
          ze += Bl(e, d) & (1 << fe) - 1, d += fe;
        }
        if (d > a) {
          c && Rr(0);
          break;
        }
        u && S(m + 131072);
        var Re = m + Ee;
        if (m < ze) {
          var Le = o - ze, qe = Math.min(ze, Re);
          for (Le + m < 0 && Rr(3); m < qe; ++m) r[m] = n[Le + m];
        }
        for (; m < Re; ++m) r[m] = r[m - ze];
      }
    }
    t.l = h, t.p = te, t.b = m, t.f = f, h && (f = 1, t.m = g, t.d = v, t.n = b);
  } while (!f && (u || m < r.length));
  return m != r.length && l ? bu(r, 0, m) : r.subarray(0, m);
}, z1 = /* @__PURE__ */ new Hr(0), Tn = function(e, t) {
  return e[t] | e[t + 1] << 8;
}, Vr = function(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, ua = function(e, t) {
  return Vr(e, t) + Vr(e, t + 4) * 4294967296;
};
function C1(e, t) {
  return N1(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var Sc = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), D1 = 0;
try {
  Sc.decode(z1, { stream: !0 }), D1 = 1;
} catch {
}
var L1 = function(e) {
  for (var t = "", r = 0; ; ) {
    var n = e[r++], i = (n > 127) + (n > 223) + (n > 239);
    if (r + i > e.length) return {
      s: t,
      r: bu(e, r - 1)
    };
    i ? i == 3 ? (n = ((n & 15) << 18 | (e[r++] & 63) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) - 65536, t += String.fromCharCode(55296 | n >> 10, 56320 | n & 1023)) : i & 1 ? t += String.fromCharCode((n & 31) << 6 | e[r++] & 63) : t += String.fromCharCode((n & 15) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) : t += String.fromCharCode(n);
  }
};
function td(e, t) {
  if (t) {
    for (var r = "", n = 0; n < e.length; n += 16384) r += String.fromCharCode.apply(null, e.subarray(n, n + 16384));
    return r;
  } else {
    if (Sc) return Sc.decode(e);
    var i = L1(e), o = i.s, r = i.r;
    return r.length && Rr(8), o;
  }
}
var R1 = function(e, t) {
  return t + 30 + Tn(e, t + 26) + Tn(e, t + 28);
}, F1 = function(e, t, r) {
  return t ? td(e) : r ? r(e) : td(e, !0);
}, H1 = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
}, j1 = function(e, t, r) {
  var n = Tn(e, t + 28), i = Tn(e, t + 30), o = F1(e.subarray(t + 46, t + 46 + n), Tn(e, t + 8) & 2048, r), a = t + 46 + n, l = B1(e, a, i, Vr(e, t + 20), Vr(e, t + 24), Vr(e, t + 42)), c = l[0], u = l[1], f = l[2];
  return [
    Tn(e, t + 10),
    H1(Vr(e, t + 12)),
    c,
    u,
    o,
    a + i + Tn(e, t + 32),
    Vr(e, t + 38),
    f
  ];
}, B1 = function(e, t, r, n, i, o) {
  var a = n == 4294967295, l = i == 4294967295, c = o == 4294967295, u = t + r;
  if (a + l + c) {
    for (; t + 4 < u; t += 4 + Tn(e, t + 2)) if (Tn(e, t) == 1) return [
      a ? ua(e, t + 4 + 8 * l) : n,
      l ? ua(e, t + 4) : i,
      c ? ua(e, t + 4 + 8 * (l + a)) : o,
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
function $1(e, t) {
  for (var r = /* @__PURE__ */ Object.create(null), n = e.length, i = n - 22; Vr(e, i) != 101010256; --i) (i < 0 || n - i > 65558) && Rr(13);
  var o = Tn(e, i + 8), a = Vr(e, i + 16);
  if (Vr(e, i - 20) == 117853008) {
    var l = ua(e, i - 12);
    Vr(e, l) == 101075792 && (o = Vr(e, l + 32), a = ua(e, l + 48));
  }
  if (!o) return r;
  for (var c = t && t.filter, u = t && t.filenameDecoder, f = 0; f < o; ++f) {
    var d = j1(e, a, u), m = d[0], h = d[1], v = d[2], g = d[3], b = d[4], S = d[5], T = d[6], A = R1(e, d[7]);
    a = S, (a > n || A + v > n || m == 8 && g > v * 1032) && Rr(13), (!c || c({
      name: b,
      compression: m,
      mtime: h,
      attrs: T,
      size: v,
      originalSize: g
    })) && (m ? m == 8 ? r[b] = C1(e.subarray(A, A + v), { out: new Hr(g) }) : Rr(14, "unknown compression type " + m) : r[b] = bu(e, A, A + v));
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
function Pr(e, t) {
  return e.getUint16(t, !0);
}
function ni(e, t) {
  return e.getUint32(t, !0);
}
function Z1(e, t = wu) {
  if (!(e instanceof Uint8Array)) throw new ae("HMNG_BAD_ZIP", "The package is not a byte buffer.");
  if (e.length < 22) throw new ae("HMNG_BAD_ZIP", "The file is too small to be an HMNG package.");
  if (e.length > t.maxPackageSize) throw new ae("HMNG_TOO_LARGE", `The package is ${(e.length / 1048576).toFixed(1)} MB; the limit is ${Math.round(t.maxPackageSize / 1048576)} MB.`);
  const r = new DataView(e.buffer, e.byteOffset, e.byteLength), n = Math.max(0, e.length - 65557);
  let i = -1;
  for (let S = e.length - 22; S >= n; S--) if (r.getUint32(S, !0) === W1) {
    const T = Pr(r, S + 20);
    if (S + 22 + T === e.length) {
      i = S;
      break;
    }
  }
  if (i < 0) throw new ae("HMNG_BAD_ZIP", "The file is not a ZIP-compatible HMNG package.");
  const o = Pr(r, i + 4), a = Pr(r, i + 6), l = Pr(r, i + 8), c = Pr(r, i + 10), u = ni(r, i + 12), f = ni(r, i + 16);
  if (o !== 0 || a !== 0 || l !== c) throw new ae("HMNG_BAD_ZIP", "Multi-disk archives are not supported.");
  if (c === 65535 || f === 4294967295 || u === 4294967295) throw new ae("HMNG_BAD_ZIP", "ZIP64 archives are not supported. Rebuild the package without ZIP64.");
  if (c > t.maxEntries) throw new ae("HMNG_TOO_LARGE", `The package has ${c} entries; the limit is ${t.maxEntries}.`);
  if (f + u > i) throw new ae("HMNG_BAD_ZIP", "The ZIP central directory is outside the file.");
  const d = [], m = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set();
  let v = f, g = 0;
  const b = new TextDecoder("utf-8", { fatal: !0 });
  for (let S = 0; S < c; S++) {
    if (v + 46 > e.length || ni(r, v) !== U1) throw new ae("HMNG_BAD_ZIP", "The ZIP central directory is damaged.");
    const T = Pr(r, v + 8), A = Pr(r, v + 10), y = ni(r, v + 16), _ = ni(r, v + 20), E = ni(r, v + 24), I = Pr(r, v + 28), C = Pr(r, v + 30), z = Pr(r, v + 32), W = ni(r, v + 42);
    if (v + 46 + I + C + z > e.length) throw new ae("HMNG_BAD_ZIP", "The ZIP central directory entry is truncated.");
    let q;
    try {
      q = b.decode(e.subarray(v + 46, v + 46 + I));
    } catch {
      throw new ae("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (T & 1) throw new ae("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${q}".`);
    if (A !== 0 && A !== 8) throw new ae("HMNG_UNSUPPORTED_METHOD", `Unsupported compression method ${A} for "${q}".`);
    if (_ === 4294967295 || E === 4294967295 || W === 4294967295) throw new ae("HMNG_BAD_ZIP", "ZIP64 entries are not supported.");
    if (k1(q, "archive entry path"), m.has(q)) throw new ae("HMNG_DUPLICATE_ENTRY", `Duplicate archive entry: "${q}".`);
    const le = q.toLowerCase();
    if (h.has(le)) throw new ae("HMNG_DUPLICATE_ENTRY", `Archive entries differ only by case: "${q}".`);
    if (m.add(q), h.add(le), E > t.maxFileSize) throw new ae("HMNG_TOO_LARGE", `Entry "${q}" is too large (${E} bytes).`);
    if (_ > e.length) throw new ae("HMNG_BAD_ZIP", `Entry "${q}" has an invalid compressed size.`);
    if (A !== 0 && E > 0) {
      const Me = E / Math.max(_, 1);
      if (Me > t.maxRatio) throw new ae("HMNG_TOO_LARGE", `Entry "${q}" exceeds the maximum compression ratio (${Math.round(Me)}:1).`);
    }
    if (g += E, g > t.maxTotalSize) throw new ae("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
    if (W + 30 > e.length || ni(r, W) !== q1) throw new ae("HMNG_BAD_ZIP", `The local header for "${q}" is damaged.`);
    const re = Pr(r, W + 6), Z = Pr(r, W + 8), ge = Pr(r, W + 26), ce = Pr(r, W + 28);
    if (re & 1) throw new ae("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${q}".`);
    if (Z !== A) throw new ae("HMNG_BAD_ZIP", `Compression method mismatch for "${q}".`);
    if (W + 30 + ge + ce > e.length) throw new ae("HMNG_BAD_ZIP", `The local header for "${q}" is truncated.`);
    let Te;
    try {
      Te = b.decode(e.subarray(W + 30, W + 30 + ge));
    } catch {
      throw new ae("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (Te !== q) throw new ae("HMNG_BAD_ZIP", `Local and central entry names differ for "${q}".`);
    if (W + 30 + ge + ce + _ > e.length) throw new ae("HMNG_BAD_ZIP", `Entry "${q}" data extends past the end of the file.`);
    d.push({
      name: q,
      flags: T,
      method: A,
      crc32: y,
      compressedSize: _,
      uncompressedSize: E,
      localHeaderOffset: W
    }), v += 46 + I + C + z;
  }
  return {
    entries: d,
    totalUncompressed: g
  };
}
function G1(e, t, r = wu) {
  let n;
  try {
    n = $1(e);
  } catch (o) {
    throw new ae("HMNG_BAD_ZIP", `The package could not be decompressed: ${o instanceof Error ? o.message : String(o)}`);
  }
  if (Object.keys(n).length !== t.entries.length) throw new ae("HMNG_BAD_ZIP", "The archive entry count changed while reading.");
  let i = 0;
  for (const o of t.entries) {
    const a = n[o.name];
    if (!(a instanceof Uint8Array)) throw new ae("HMNG_BAD_ZIP", `Entry "${o.name}" is missing after extraction.`);
    if (a.byteLength !== o.uncompressedSize) throw new ae("HMNG_BAD_ZIP", `Entry "${o.name}" has an unexpected size.`);
    if (i += a.byteLength, i > r.maxTotalSize) throw new ae("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
  }
  return n;
}
var V1 = /^(mimetype|hmng\.json|integrity\.json|index\/.*|META-INF\/.*|app\/.*)$/;
function Ts(e) {
  if (Array.isArray(e)) return e.map(Ts);
  if (e && typeof e == "object") {
    const t = {};
    for (const r of Object.keys(e).sort()) {
      const n = e[r];
      n !== void 0 && (t[r] = Ts(n));
    }
    return t;
  }
  return e;
}
function K1(e, t) {
  return JSON.stringify(Ts(e)) === JSON.stringify(Ts(t));
}
async function Gi(e, t = {}) {
  const r = {
    ...wu,
    ...t.limits || {}
  }, n = Z1(e, r), i = n.entries.map((Z) => Z.name);
  if (i[0] !== "mimetype") throw new ae("HMNG_BAD_MIMETYPE", 'The first archive entry must be "mimetype".');
  if (n.entries[0].method !== 0) throw new ae("HMNG_BAD_MIMETYPE", 'The "mimetype" entry must be stored without compression.');
  for (const Z of i) if (!V1.test(Z)) throw new ae("HMNG_UNKNOWN_ENTRY", `Unknown top-level entry in package: "${Z}".`);
  if (!i.includes("hmng.json")) throw new ae("HMNG_MISSING_ENTRY", 'The package is missing "hmng.json".');
  if (!i.includes("index/modules.json")) throw new ae("HMNG_MISSING_ENTRY", 'The package is missing "index/modules.json".');
  if (!i.includes("integrity.json")) throw new ae("HMNG_MISSING_ENTRY", 'The package is missing "integrity.json".');
  const o = G1(e, n, r), a = o.mimetype;
  if (fn(a) !== "application/x-hummingos-package") throw new ae("HMNG_BAD_MIMETYPE", 'The "mimetype" entry does not match the HMNG media type.');
  const l = o["hmng.json"];
  if (l.byteLength > r.maxManifestSize) throw new ae("HMNG_TOO_LARGE", "The manifest is larger than the allowed limit.");
  let c;
  try {
    c = JSON.parse(fn(l));
  } catch (Z) {
    throw new ae("HMNG_MANIFEST_INVALID", `"hmng.json" is not valid JSON: ${Z instanceof Error ? Z.message : String(Z)}`);
  }
  if (!c || typeof c != "object" || Array.isArray(c)) throw new ae("HMNG_MANIFEST_INVALID", "The manifest must be a JSON object.");
  const u = Number(c.formatVersion);
  if (Number.isFinite(u) && u > 1) throw new ae("HMNG_UNSUPPORTED_VERSION", `Unsupported HMNG format version ${u}. This runtime supports version 1.`);
  const f = g1(c);
  if (!f.ok || !f.manifest) throw new ae("HMNG_MANIFEST_INVALID", `The manifest is not valid: ${f.errors.join("; ")}`);
  const d = f.manifest;
  for (const Z of ns(d.entry)) if (!o[Z]) throw new ae("HMNG_MISSING_ENTRY", `The entry file is missing: "${Z}".`);
  if (d.icon && !o[d.icon]) throw new ae("HMNG_MISSING_ENTRY", `The icon file is missing: "${d.icon}".`);
  const m = o["index/modules.json"];
  let h;
  try {
    h = JSON.parse(fn(m));
  } catch (Z) {
    throw new ae("HMNG_INDEX_INVALID", `"index/modules.json" is not valid JSON: ${Z instanceof Error ? Z.message : String(Z)}`);
  }
  const v = m1.safeParse(h);
  if (!v.success) throw new ae("HMNG_INDEX_INVALID", `The module index is not valid: ${v.error.issues.map((Z) => Z.message).join("; ")}`);
  const g = v.data;
  if (!K1(g.entry, d.entry)) throw new ae("HMNG_INDEX_INVALID", "The module index entry does not match the manifest entry.");
  const b = /* @__PURE__ */ new Set();
  for (const Z of g.modules) {
    if (b.has(Z.id)) throw new ae("HMNG_INDEX_INVALID", `Duplicate module id in the index: "${Z.id}".`);
    if (b.add(Z.id), !o[Z.path]) throw new ae("HMNG_INDEX_INVALID", `Index module file is missing: "${Z.path}".`);
  }
  for (const Z of g.assets) if (!o[Z.path]) throw new ae("HMNG_INDEX_INVALID", `Index asset file is missing: "${Z.path}".`);
  const S = new Set(ns(g.entry));
  for (const Z of ns(d.entry)) if (!S.has(Z)) throw new ae("HMNG_INDEX_INVALID", `The index does not list the entry file "${Z}".`);
  const T = new Set(g.packages);
  for (const Z of Object.keys(d.imports || {})) if (!T.has(Z)) throw new ae("HMNG_INDEX_INVALID", `The index packages list must include "${Z}".`);
  const A = o["integrity.json"];
  let y;
  try {
    y = JSON.parse(fn(A));
  } catch (Z) {
    throw new ae("HMNG_INTEGRITY", `"integrity.json" is not valid JSON: ${Z instanceof Error ? Z.message : String(Z)}`);
  }
  const _ = v1.safeParse(y);
  if (!_.success) throw new ae("HMNG_INTEGRITY", "The integrity record is not valid.");
  const E = _.data, I = i.filter((Z) => Z !== "mimetype" && Z !== "integrity.json" && !Z.startsWith("META-INF/"));
  for (const Z of I) {
    const ge = E.files[Z];
    if (!ge) throw new ae("HMNG_INTEGRITY", `No integrity record for "${Z}".`);
    const ce = o[Z];
    if (ge.size !== ce.byteLength) throw new ae("HMNG_INTEGRITY", `Size mismatch for "${Z}".`);
    if (await Xf(ce) !== ge.sha256) throw new ae("HMNG_INTEGRITY", `Checksum mismatch for "${Z}". The package is corrupted or was changed.`);
  }
  for (const Z of Object.keys(E.files)) if (!I.includes(Z)) throw new ae("HMNG_INTEGRITY", `The integrity record lists an unexpected file "${Z}".`);
  const C = await Xf(A), z = [];
  let W = !1, q = null, le, re;
  if (d.signature) {
    W = !0;
    const Z = d.signature.path || "META-INF/signature.json", ge = o[Z];
    if (!ge) throw new ae("HMNG_SIGNATURE_INVALID", `The signature file "${Z}" is missing.`);
    let ce;
    try {
      ce = JSON.parse(fn(ge));
    } catch {
      throw new ae("HMNG_SIGNATURE_INVALID", "The signature file is not valid JSON.");
    }
    if (ce.algorithm !== "Ed25519") throw new ae("HMNG_SIGNATURE_INVALID", `Unsupported signature algorithm "${String(ce.algorithm)}".`);
    if (!ce.publicKey || !ce.signature) throw new ae("HMNG_SIGNATURE_INVALID", "The signature record is incomplete.");
    if (le = typeof ce.publisher == "string" ? ce.publisher : void 0, re = typeof ce.keyId == "string" ? ce.keyId : void 0, t.verifySignature !== !1) {
      const Te = globalThis.crypto?.subtle;
      let Me = null;
      try {
        if (!Te) throw new Error("WebCrypto is not available.");
        const ze = Is(ce.publicKey), $ = Is(ce.signature), me = await Te.importKey("raw", ze, { name: "Ed25519" }, !1, ["verify"]);
        Me = await Te.verify("Ed25519", me, $, A);
      } catch (ze) {
        const $ = ze instanceof Error ? ze.message : String(ze);
        if (/not supported|unsupported|NotSupported|unrecognized|invalid algorithm|unknown/i.test($) || !Te)
          Me = null, z.push("Ed25519 signature verification is not supported by this browser. The package is signed but its publisher could not be verified here.");
        else throw new ae("HMNG_SIGNATURE_INVALID", `The package signature is not valid: ${$}`);
      }
      if (Me === !1) throw new ae("HMNG_SIGNATURE_INVALID", "The package signature is not valid.");
      q = Me;
    }
  }
  return {
    manifest: d,
    files: o,
    moduleIndex: g,
    integrity: E,
    contentHash: C,
    signed: W,
    signatureValid: q,
    publisher: le,
    keyId: re,
    warnings: z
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
], Op = new Set(_u.map((e) => e.id)), yu = [
  "browser",
  "files",
  "editor",
  "console"
], Pp = [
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
function Mp(e) {
  return e.runtime === "builtin" && e.component ? e.id === "browser" ? "HummingWeb" : e.component.charAt(0).toUpperCase() + e.component.slice(1) : e.id.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app";
}
function Es(e, t = !1) {
  if (!e) return "";
  const r = e.icon || e.iconFallback || `./assets/apps/${Mp(e)}/img/icon.png`;
  return t && e.runtime === "builtin" && /\/icon\.png$/i.test(r) ? r.replace(/\/icon\.png$/i, "/icon-humming.png") : r;
}
function Np(e) {
  if (!e) return "";
  const t = e.icon || e.iconFallback || `./assets/apps/${Mp(e)}/img/icon.png`;
  return e.runtime === "builtin" && /\/icon-humming\.png$/i.test(t) ? t.replace(/\/icon-humming\.png$/i, "/icon.png") : t;
}
var Y1 = "hummingos.custom-apps.v1", rd = "legacyCustomAppsMigratedV1", zp = 524288, X1 = 4194304, Q1 = 64;
function nd(e) {
  return J1.includes(e) ? e : "Utilities";
}
function id(e, t) {
  const r = t[e];
  if (!r || r.byteLength > zp) return "";
  const n = el(e);
  return /^image\//i.test(n) ? `data:${n};base64,${Sa(r)}` : "";
}
function eS(e) {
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
var tS = class {
  registry;
  storage;
  constructor(e, t) {
    this.registry = e, this.storage = t;
  }
  async inspectHmng(e) {
    const t = await Gi(e), r = t.manifest, n = this.registry.find(r.id) || null, i = new Set(n?.source === "installed" ? n.grantedPermissions || [] : []), o = n ? r.permissions.filter((a) => !i.has(a)) : [];
    return {
      manifest: r,
      declaredPermissions: r.permissions,
      icon: r.icon ? id(r.icon, t.files) : "",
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
      category: nd(e.category),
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
    if (!(e instanceof Uint8Array)) throw new ae("HMNG_BAD_REQUEST", "The package data is missing.");
    if (!this.storage) throw new ae("HMNG_INSTALL_FAILED", "Application storage is not available.");
    const r = await Gi(e), n = r.manifest;
    if (Op.has(n.id)) throw new ae("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const i = this.registry.find(n.id) || null;
    if (i && i.source === "builtin") throw new ae("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const o = n.permissions, a = t.permissions ? o.filter((f) => t.permissions.includes(f)) : i?.grantedPermissions ? o.filter((f) => i.grantedPermissions.includes(f)) : o, l = n.icon ? id(n.icon, r.files) : "", c = this.recordFromManifest(n, l, e.byteLength, a, i, r.signed && r.signatureValid === !0, r.publisher), u = {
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
    const n = eS(e.files || {});
    e.html && !n["index.html"] && (n["index.html"] = e.html);
    const i = e.entry && n[e.entry] ? e.entry : n["index.html"] ? "index.html" : Object.keys(n).find((m) => /\.html?$/i.test(m));
    if (!i || !n[i]) throw new Error("An HTML application needs an index.html file.");
    const o = e.id ? this.registry.find(e.id) : null, a = new Set(this.registry.getAll().map((m) => m.id)), l = e.id && /^(custom-[a-z0-9-]+|[a-z0-9][a-z0-9-]*(?:\.[a-z0-9][a-z0-9-]*)+)$/i.test(e.id) ? e.id : "custom-" + (r.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app");
    let c = l, u = 2;
    for (; !o && a.has(c); ) c = l + "-" + u++;
    const f = typeof e.icon == "string" && /^data:image\//i.test(e.icon) && e.icon.length < zp ? e.icon : o?.icon || "", d = {
      id: c,
      name: r,
      description: String(e.description || "").trim().slice(0, 160) || "HTML application",
      icon: f,
      mark: r.charAt(0).toUpperCase() || "A",
      category: nd(e.category),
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
          const i = new Uint8Array(await n.arrayBuffer()), o = await Gi(i), a = (r.grantedPermissions || []).filter((c) => o.manifest.permissions.includes(c)), l = this.recordFromManifest(o.manifest, r.icon || "", i.byteLength, a, r, o.signed && o.signatureValid === !0, o.publisher);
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
    if (!this.storage?.storePut || await this.storage.getSystemMetadata?.(rd, !1) === !0) return 0;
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
    return await this.storage.setSystemMetadata?.(rd, !0), e;
  }
}, Va = "apps";
function od(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.id == "string" && typeof t.name == "string" && (t.runtime === "html" || t.runtime === "hmng");
}
var rS = class {
  storage;
  installed = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.installed = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(Va);
      this.installed = e.filter(od).filter((t) => t.status !== "installing").sort((t, r) => t.name.localeCompare(r.name));
    } catch (e) {
      console.warn("[HummingOS] Installed application registry could not be read", e);
    }
    return this.installed;
  }
  getInstalled() {
    return this.installed.slice();
  }
  getAll() {
    return [..._u, ...this.installed.filter((e) => !Op.has(e.id))];
  }
  find(e) {
    return this.getAll().find((t) => t.id === e);
  }
  async saveInstalled(e) {
    if (!this.storage?.storePut) throw new Error("Application storage is not available.");
    await this.storage.storePut(Va, e);
    const t = this.installed.findIndex((r) => r.id === e.id);
    t >= 0 ? this.installed[t] = e : this.installed.push(e), this.installed.sort((r, n) => r.name.localeCompare(n.name));
  }
  async removeInstalled(e) {
    this.storage?.storeDelete && await this.storage.storeDelete(Va, e), this.installed = this.installed.filter((t) => t.id !== e);
  }
  async listIncomplete() {
    if (!this.storage?.storeGetAll) return [];
    try {
      return (await this.storage.storeGetAll(Va)).filter(od).filter((e) => e.status === "installing");
    } catch {
      return [];
    }
  }
};
function nS(e) {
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
var iS = `                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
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
                                                                      ..`, ad = "hummingos.terminal.fs.v1", fr = "/home/hummingbird", is = fr + "/Workspace", An = [
  "/",
  "/home",
  fr,
  is,
  fr + "/Downloads",
  fr + "/Documents",
  fr + "/Desktop",
  fr + "/Pictures",
  fr + "/Music",
  fr + "/Videos",
  "/tmp",
  "/etc",
  "/usr",
  "/usr/bin",
  "/var",
  "/apps"
], sd = [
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
], ld = 0;
function oS() {
  return ld += 1, ld;
}
function aS() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function cd(e, t) {
  return {
    id: oS(),
    kind: e,
    text: t
  };
}
function sS(e) {
  return "[" + String(e?.time || "") + "] " + String(e?.level || "INFO").toUpperCase() + " " + String(e?.message || "") + (e?.detail ? "  " + String(e.detail) : "");
}
var lS = class {
  api;
  home = fr;
  workspace = is;
  baseDirs = An;
  commandNames = sd;
  startedAt = Date.now();
  vfs;
  environment;
  cwdPath = fr;
  previousCwd = fr;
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
      HOME: fr,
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
    return An.includes(e) ? !0 : this.useSharedStorage() ? this.storageIndex.get(e) === "dir" || this.storageSynced === !1 && this.vfs.directories.includes(e) : this.vfs.directories.includes(e);
  }
  saveVfs() {
    if (this.vfs.history = this.vfs.history.slice(-300), this.useSharedStorage()) {
      const e = this.api.read("hummingos.terminal.fs.v1", {
        directories: [],
        files: {}
      }) || {}, t = Array.isArray(e.directories) ? e.directories : [], r = e.files && typeof e.files == "object" ? e.files : {};
      this.api.write(ad, {
        directories: t,
        files: r,
        history: this.vfs.history
      });
      return;
    }
    this.api.write(ad, {
      directories: this.vfs.directories,
      files: this.vfs.files,
      history: this.vfs.history
    });
  }
  resolvePath(e) {
    let t = String(e ?? "").trim() || this.cwdPath;
    t === "~" ? t = fr : t.startsWith("~/") && (t = fr + t.slice(1)), t = t.split("$HOME").join(fr).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
      for (const n of An) this.parentPath(n) === e && t.set(this.baseName(n) + "/", "directory");
      for (const [n, i] of this.storageIndex)
        this.parentPath(n) === e && t.set(this.baseName(n) + (i === "dir" ? "/" : ""), i === "dir" ? "directory" : "file");
    } else
      for (const n of [...An, ...this.vfs.directories]) this.parentPath(n) === e && t.set(this.baseName(n) + "/", "directory");
    if (!r)
      for (const n of Object.keys(this.vfs.files)) this.parentPath(n) === e && t.set(this.baseName(n), "file");
    if (e === "/home/hummingbird/Workspace") for (const n of this.api.getFiles()) t.set(n.name, "file");
    return [...t].sort((n, i) => n[1] === i[1] ? n[0].localeCompare(i[0]) : n[1] === "directory" ? -1 : 1).map((n) => n[0]);
  }
  tokenize(e) {
    return (e.match(/"[^"]*"|'[^']*'|>>|>|[^\s]+/g) || []).map((t) => {
      let r = t;
      return (r.startsWith('"') && r.endsWith('"') || r.startsWith("'") && r.endsWith("'")) && (r = r.slice(1, -1)), r.split("$HOME").join(fr).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
          id: aS(),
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
    if (!An.includes(e) && e !== "/") {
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
      const a = this.resolvePath(o || this.cwdPath), l = [a], c = (u, f, d) => {
        if (d > 5) return;
        const m = this.directoryEntries(u);
        m.forEach((h, v) => {
          const g = v === m.length - 1, b = h.endsWith("/");
          l.push(f + (g ? "└── " : "├── ") + h), b && c(this.resolvePath(u === "/" ? "/" + h.slice(0, -1) : u + "/" + h.slice(0, -1)), f + (g ? "    " : "│   "), d + 1);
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
      const a = this.resolvePath(i[0] || this.cwdPath), l = t.indexOf("-name"), c = l >= 0 && t[l + 1] || "*", u = [], f = (d) => {
        for (const m of this.directoryEntries(d)) {
          const h = m.endsWith("/"), v = m.replace(/\/$/, ""), g = this.resolvePath(d === "/" ? "/" + v : d + "/" + v);
          (c === "*" || v.includes(c.replace(/\*/g, ""))) && u.push(g), h && f(g);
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
              const f = this.resolvePath(l === "/" ? "/" + u.replace(/\/$/, "") : l + "/" + u.replace(/\/$/, ""));
              if (this.isDirectory(f)) {
                if (this.directoryEntries(f).length) throw new Error("rm: nested directory removal is not supported by this virtual shell");
                this.vfs.directories = this.vfs.directories.filter((d) => d !== f);
              } else await this.removeVirtualFile(f);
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
      const a = /* @__PURE__ */ new Date(), l = a.getFullYear(), c = a.getMonth(), u = new Date(l, c, 1).getDay(), f = new Date(l, c + 1, 0).getDate();
      let d = `Su Mo Tu We Th Fr Sa
` + "   ".repeat(u);
      for (let m = 1; m <= f; m++)
        d += String(m).padStart(2, " ") + " ", (u + m) % 7 === 0 && (d += `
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
    if (r === "which" || r === "whereis") return i.map((a) => sd.includes(a) ? "/usr/bin/" + a : a + ": not found").join(`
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
      const a = typeof navigator < "u" ? navigator : {}, l = String(a.userAgent || ""), c = /Edg\//.test(l) ? "Microsoft Edge" : /Firefox\//.test(l) ? "Firefox" : /Chrome\//.test(l) ? "Chromium" : /Safari\//.test(l) ? "Safari" : "Unknown browser", u = typeof screen < "u", f = ((u ? screen.width : void 0) || "unknown") + " × " + ((u ? screen.height : void 0) || "unknown") + " CSS px", d = a.hardwareConcurrency ? a.hardwareConcurrency + " logical threads" : "not exposed", m = a.deviceMemory ? a.deviceMemory + " GiB reported" : "not exposed", h = Math.max(0, Math.floor((Date.now() - this.startedAt) / 1e3)), v = h < 60 ? h + " seconds" : Math.floor(h / 60) + "m " + h % 60 + "s", g = [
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
        "Memory: " + m,
        "Desktop: HummingOS window manager",
        "Theme: " + this.api.getTheme(),
        "Storage: OPFS + IndexedDB",
        "Filesystem: Virtual shell + Workspace",
        "Workspace: " + is,
        "Applications: " + this.api.apps.length + " available",
        "Session: " + v,
        "Mode: JavaScript userspace"
      ], b = iS.split(`
`);
      for (; b.length && !b[0].trim(); ) b.shift();
      for (let T = 0; T < b.length; T++) b[T] = b[T].replace(/\s+$/, "");
      const S = Math.max(...b.map((T) => T.length)) + 4;
      return Array.from({ length: Math.max(b.length, g.length) }, (T, A) => (b[A] || "").padEnd(S) + (g[A] || "")).join(`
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
    const e = this.useSharedStorage(), t = new Set(An);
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
      const i = is + "/" + n.name;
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
    const e = /* @__PURE__ */ new Set([fr, "/tmp"]);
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
      u && c.push(cd(a === "hummingfetch" || a === "neofetch" ? "hummingfetch" : "result", u));
    } catch (u) {
      return c.push(cd("error", u instanceof Error ? u.message : String(u))), {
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
function cS(e) {
  return new lS(e);
}
var Cp = /* @__PURE__ */ new Set([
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
]), uS = /* @__PURE__ */ new Set([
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
]), fS = /* @__PURE__ */ new Set([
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
]), Dp = /* @__PURE__ */ new Set([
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
]), dS = /* @__PURE__ */ new Set([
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
]), hS = /* @__PURE__ */ new Set([
  "mp4",
  "webm",
  "mkv",
  "mov",
  "avi",
  "m4v",
  "ogv",
  "mpg",
  "mpeg"
]), pS = /* @__PURE__ */ new Set([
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
]), mS = /* @__PURE__ */ new Set([
  "xls",
  "xlsx",
  "ods",
  "numbers"
]), vS = /* @__PURE__ */ new Set([
  "ppt",
  "pptx",
  "odp",
  "key"
]), gS = /* @__PURE__ */ new Set([
  "ttf",
  "otf",
  "woff",
  "woff2",
  "eot"
]), bS = /* @__PURE__ */ new Set([
  "exe",
  "msi",
  "appimage",
  "deb",
  "rpm",
  "apk",
  "desktop"
]), wS = /* @__PURE__ */ new Set([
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
]), _S = {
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
function Oa(e) {
  const t = ku(e).toLowerCase();
  if (!t || t.startsWith(".") && t.indexOf(".", 1) === -1) return "";
  const r = t.lastIndexOf(".");
  return r > 0 ? t.slice(r + 1) : "";
}
function Xi(e) {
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
  ].includes(t.slice(1)) || wS.has(t) || t.startsWith("readme.") || t.startsWith("license.") || t.startsWith("changelog.") ? !0 : Cp.has(Oa(t)) : !1;
}
function yS(e) {
  return Dp.has(Oa(e));
}
function Su(e, t = "file") {
  if (t === "dir") return "folder";
  const r = Oa(e);
  if (bS.has(r)) return "app";
  if (Dp.has(r)) return "image";
  if (dS.has(r)) return "audio";
  if (hS.has(r)) return "video";
  if (pS.has(r)) return r === "hmng" ? "app" : "archive";
  if (r === "pdf") return "pdf";
  if (mS.has(r)) return "sheet";
  if (vS.has(r)) return "presentation";
  if (fS.has(r)) return "config";
  if (uS.has(r)) return "code";
  if (gS.has(r)) return "font";
  if (Cp.has(r)) return "text";
  const n = ku(e).toLowerCase();
  return n === "makefile" || n === "dockerfile" || n.endsWith(".txt") ? "text" : "file";
}
function Bi(e, t = "file") {
  const r = Su(e, t);
  return "./assets/apps/Files/img/" + (_S[r] || "unknown.png");
}
function kS(e, t = "file") {
  if (t === "dir") return "Folder";
  const r = Oa(e);
  switch (Su(e, t)) {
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
  }[Oa(e)] || (Xi(e) ? "text/plain" : "application/octet-stream");
}
function xc(e) {
  const t = Number(e) || 0;
  return t ? t < 1024 ? t + " B" : t < 1048576 ? (t / 1024).toFixed(1) + " KB" : t < 1073741824 ? (t / 1073741824 * 1024).toFixed(1) + " MB" : (t / 1073741824).toFixed(2) + " GB" : "";
}
var Et = "/home/hummingbird", Os = Et + "/Workspace", Lp = "hummingos.terminal.fs.v1", Rp = "hummingos.files.trash.v1", Fp = "hummingos.files.recent.v1", SS = /* @__PURE__ */ new Set([
  ".keep",
  ".DS_Store",
  "Thumbs.db"
]), Hp = new Set(An.map((e) => dt(e))), $l = /* @__PURE__ */ new WeakMap();
function dt(e) {
  const t = [];
  for (const r of String(e ?? "").replace(/\\/g, "/").split("/"))
    !r || r === "." || (r === ".." ? t.pop() : t.push(r));
  return "/" + t.join("/");
}
function Ps(e, t) {
  return dt(e + "/" + t);
}
function Si(e) {
  const t = dt(e);
  if (t === "/") return "/";
  const r = t.lastIndexOf("/");
  return r <= 0 ? "/" : t.slice(0, r);
}
function jr(e) {
  const t = dt(e);
  return t === "/" ? "/" : t.slice(t.lastIndexOf("/") + 1);
}
function gn(e) {
  return e.storage;
}
function xi(e) {
  return !!(e && typeof e.vfsList == "function" && (typeof e.vfsWriteBlob == "function" || typeof e.vfsWriteText == "function"));
}
function mn(e) {
  const t = e.readLocal(Lp, {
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
function Pa(e, t) {
  e.writeLocal(Lp, {
    directories: t.directories,
    files: t.files,
    history: t.history
  });
}
function xS(e) {
  return Array.from(/* @__PURE__ */ new Set([...An.map(dt), ...e.directories.map(dt)]));
}
function fa(e) {
  if (e === "/home/Workspace" || e.startsWith("/home/Workspace/") || e === "/system" || e.startsWith("/system/")) return !0;
  const t = jr(e);
  return SS.has(t);
}
function xu(e) {
  return Si(e) === Os;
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
function AS(e) {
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
async function IS(e) {
  const t = gn(e);
  if (!xi(t)) return;
  const r = mn(e), n = Object.keys(r.files);
  if (!n.length && !r.directories.length) return;
  const i = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  if (typeof t.vfsMakeDir == "function") for (const c of r.directories) {
    if (Hp.has(c) || c === "/" || c === "/home/hummingbird/Workspace") {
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
    if (xu(c)) {
      const m = jr(c);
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
    const f = Xi(c), d = u.startsWith("data:") ? AS(u) : null;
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
  const a = {};
  for (const [c, u] of Object.entries(r.files)) o.has(c) || (a[c] = u);
  const l = r.directories.filter((c) => !i.has(c));
  (Object.keys(a).length !== n.length || l.length !== r.directories.length) && Pa(e, {
    directories: l,
    files: a,
    history: r.history
  });
}
function Mi(e) {
  const t = $l.get(e);
  if (t) return t;
  const r = Promise.resolve().then(() => IS(e)).catch((n) => {
    console.warn("[HummingOS] File storage migration failed", n), $l.delete(e);
  });
  return $l.set(e, r), r;
}
async function TS(e, t) {
  const r = gn(e);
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
async function jp(e, t) {
  await Mi(e);
  const r = dt(t), n = /* @__PURE__ */ new Map(), i = gn(e), o = xi(i), a = mn(e), l = (f, d, m) => {
    const h = dt(f);
    h === r || Si(h) !== r || fa(h) || n.has(h) || n.set(h, {
      key: d + ":dir:" + h,
      name: jr(h),
      kind: "dir",
      path: h,
      source: d,
      backend: m
    });
  }, c = (f) => {
    const d = dt(f.path);
    Si(d) !== r || fa(d) || n.set(d, {
      ...f,
      path: d
    });
  }, u = o ? i.opfsAvailable ? "opfs" : "indexeddb" : "shared";
  for (const f of An.map(dt)) l(f, "vfs", u);
  if (o) for (const f of await TS(e, r))
    fa(f.path) || (f.kind === "dir" ? l(f.path, "vfs", f.backend || u) : c({
      key: "vfs:file:" + f.path,
      name: jr(f.path),
      kind: "file",
      path: f.path,
      source: "vfs",
      backend: f.backend || u,
      size: f.size || 0,
      updated: f.updated || 0,
      mime: St(f.path)
    }));
  else {
    for (const f of a.directories) l(f, "terminal", "terminal");
    for (const [f, d] of Object.entries(a.files)) c({
      key: "terminal:file:" + f,
      name: jr(f),
      kind: "file",
      path: f,
      source: "terminal",
      backend: "terminal",
      size: new Blob([d]).size,
      updated: 0,
      mime: St(f)
    });
  }
  if (r === "/home/hummingbird/Workspace") for (const f of e.files) c(Au(Ps(r, f.name), f, i));
  else if (o) {
    for (const [f, d] of Object.entries(a.files))
      n.has(f) || c({
        key: "terminal:file:" + f,
        name: jr(f),
        kind: "file",
        path: f,
        source: "terminal",
        backend: "terminal",
        size: new Blob([d]).size,
        updated: 0,
        mime: St(f)
      });
    for (const f of a.directories) l(f, "terminal", "terminal");
  }
  return [...n.values()].sort((f, d) => f.kind !== d.kind ? f.kind === "dir" ? -1 : 1 : f.name.localeCompare(d.name, void 0, { sensitivity: "base" }));
}
async function So(e, t) {
  const r = gn(e);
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
    const o = mn(e);
    if (Object.prototype.hasOwnProperty.call(o.files, t.path)) return o.files[t.path];
    throw i;
  }
  const n = mn(e);
  if (Object.prototype.hasOwnProperty.call(n.files, t.path)) return n.files[t.path];
  if (t.path === "/home/hummingbird/Workspace") return "";
  throw new Error("File not found: " + t.path);
}
async function Ms(e, t) {
  const r = gn(e);
  if (t.source === "workspace" && t.workspaceId) {
    const i = e.files.find((a) => a.id === t.workspaceId);
    if (r?.readFile) try {
      const a = await r.readFile(t.workspaceId);
      if (a instanceof Blob) return a;
      if (typeof a == "string") return new Blob([a], { type: t.mime || St(t.name) });
    } catch {
    }
    if (typeof i?.content == "string") return new Blob([i.content], { type: t.mime || St(t.name) });
    const o = await So(e, t);
    return new Blob([o], { type: t.mime || St(t.name) });
  }
  if (r?.vfsReadBlob) try {
    return await r.vfsReadBlob(t.path);
  } catch (i) {
    const o = mn(e);
    if (Object.prototype.hasOwnProperty.call(o.files, t.path)) return new Blob([o.files[t.path]], { type: t.mime || St(t.name) });
    throw i;
  }
  const n = mn(e);
  if (Object.prototype.hasOwnProperty.call(n.files, t.path)) return new Blob([n.files[t.path]], { type: t.mime || St(t.name) });
  throw new Error("File not found: " + t.path);
}
function tl(e, t, r = !1) {
  const n = mn(e);
  let i = !1;
  if (Object.prototype.hasOwnProperty.call(n.files, t) && (delete n.files[t], i = !0), r) {
    for (const a of Object.keys(n.files)) a.startsWith(t + "/") && (delete n.files[a], i = !0);
    const o = n.directories.filter((a) => a !== t && !a.startsWith(t + "/"));
    o.length !== n.directories.length && (n.directories = o, i = !0);
  }
  i && Pa(e, n);
}
async function Qi(e, t, r) {
  await Mi(e);
  const n = dt(t.path), i = gn(e);
  if (t.source === "workspace" || t.workspaceId || xu(n)) {
    const a = t.workspaceId ? e.files.find((l) => l.id === t.workspaceId) : e.files.find((l) => l.name === jr(n));
    return a ? await e.saveWorkspaceFile({
      id: a.id,
      name: a.name || jr(n),
      content: r,
      mime: t.mime || a.mime || St(n)
    }) : await e.createWorkspaceFile(jr(n), r), e.systemFilesChanged(), { backend: i?.opfsAvailable ? "opfs" : "indexeddb" };
  }
  if (xi(i)) {
    const a = t.mime || St(n) || "text/plain";
    let l;
    return typeof i.vfsWriteBlob == "function" ? l = await i.vfsWriteBlob(n, new Blob([r], { type: a })) : typeof i.vfsWriteText == "function" && (l = await i.vfsWriteText(n, r)), tl(e, n), e.systemFilesChanged(), { backend: String(l?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  const o = mn(e);
  return o.files[n] = r, Pa(e, o), e.systemFilesChanged(), { backend: "terminal" };
}
async function Bp(e, t, r) {
  await Mi(e);
  const n = dt(t), i = gn(e);
  if (xi(i) && typeof i.vfsWriteBlob == "function") {
    const o = await i.vfsWriteBlob(n, r);
    return tl(e, n), e.systemFilesChanged(), { backend: String(o?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  if (xi(i) && typeof i.vfsWriteText == "function" && (r.type.startsWith("text/") || Xi(n))) return Qi(e, {
    path: n,
    mime: r.type || St(n)
  }, await r.text());
  if (typeof i?.vfsWriteText == "function" && (r.type.startsWith("text/") || Xi(n))) return Qi(e, {
    path: n,
    mime: r.type || St(n)
  }, await r.text());
  throw new Error("File storage is not available.");
}
async function $p(e, t, r = "") {
  await Mi(e);
  const n = dt(t);
  if (Si(n) === "/home/hummingbird/Workspace") {
    const o = await e.createWorkspaceFile(jr(n), r);
    return e.systemFilesChanged(), Au(n, o, gn(e));
  }
  const i = await Qi(e, { path: n }, r);
  return {
    key: (i.backend === "terminal" ? "terminal" : "vfs") + ":file:" + n,
    name: jr(n),
    kind: "file",
    path: n,
    source: i.backend === "terminal" ? "terminal" : "vfs",
    backend: i.backend,
    size: new Blob([r]).size,
    updated: Date.now(),
    mime: St(n)
  };
}
async function ES(e, t) {
  await Mi(e);
  const r = dt(t);
  if (r === "/" || r === "/home/hummingbird") throw new Error("A folder name is required.");
  const n = gn(e);
  if (xi(n) && typeof n.vfsMakeDir == "function") {
    await n.vfsMakeDir(r), tl(e, r, !0), e.systemFilesChanged();
    return;
  }
  const i = mn(e), o = xS(i), a = [];
  let l = r;
  for (; l !== "/" && !o.includes(l); )
    a.unshift(l), l = Si(l);
  for (const c of a) i.directories.includes(c) || i.directories.push(c);
  Pa(e, i), e.systemFilesChanged();
}
async function Wp(e, t) {
  await Mi(e);
  const r = dt(t.path);
  if (t.source === "workspace" && t.workspaceId) {
    await e.deleteWorkspaceFile(t.workspaceId), e.systemFilesChanged();
    return;
  }
  if (t.kind === "dir" && Hp.has(r)) throw new Error("System folders cannot be deleted.");
  const n = gn(e);
  if (xi(n) && typeof n.vfsDelete == "function") {
    await n.vfsDelete(r), tl(e, r, t.kind === "dir"), e.systemFilesChanged();
    return;
  }
  const i = mn(e);
  if (t.kind === "dir") {
    if (An.map(dt).includes(r)) throw new Error("System folders cannot be deleted.");
    i.directories = i.directories.filter((o) => o !== r && !o.startsWith(r + "/"));
    for (const o of Object.keys(i.files)) o.startsWith(r + "/") && delete i.files[o];
  } else delete i.files[r];
  Pa(e, i), e.systemFilesChanged();
}
function xa(e) {
  const t = e.readLocal(Rp, []);
  return Array.isArray(t) ? t.filter((r) => !!(r && typeof r == "object" && typeof r.originalPath == "string" && typeof r.content == "string")) : [];
}
function Iu(e, t) {
  e.writeLocal(Rp, t);
}
function OS(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
function PS(e, t) {
  const r = atob(e), n = new Uint8Array(r.length);
  for (let i = 0; i < r.length; i += 1) n[i] = r.charCodeAt(i);
  return new Blob([n], { type: t || "application/octet-stream" });
}
async function MS(e, t) {
  if (t.kind !== "file") return !1;
  const r = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8), n = Xi(t.name) || t.source === "workspace" || !!t.mime?.startsWith("text/");
  let i;
  if (n) i = {
    id: r,
    name: t.name,
    originalPath: t.path,
    source: t.source,
    workspaceId: t.workspaceId,
    mime: t.mime,
    encoding: "text",
    content: await So(e, t),
    deletedAt: Date.now()
  };
  else {
    const o = await Ms(e, t);
    if (o.size > 2097152) return !1;
    i = {
      id: r,
      name: t.name,
      originalPath: t.path,
      source: t.source,
      workspaceId: t.workspaceId,
      mime: t.mime || o.type,
      encoding: "base64",
      content: OS(new Uint8Array(await o.arrayBuffer())),
      deletedAt: Date.now()
    };
  }
  return Iu(e, [i, ...xa(e)]), await Wp(e, t), !0;
}
async function NS(e, t) {
  if (t.encoding === "base64") await Bp(e, t.originalPath, PS(t.content, t.mime || St(t.name)));
  else if (xu(dt(t.originalPath))) {
    const r = e.files.find((n) => n.name === t.name);
    r ? await e.saveWorkspaceFile({
      id: r.id,
      name: r.name,
      content: t.content,
      mime: t.mime || St(t.name)
    }) : await e.createWorkspaceFile(t.name, t.content), e.systemFilesChanged();
  } else await Qi(e, { path: t.originalPath }, t.content);
  Iu(e, xa(e).filter((r) => r.id !== t.id));
}
async function zS(e, t) {
  Iu(e, xa(e).filter((r) => r.id !== t.id));
}
function Ac(e) {
  const t = e.readLocal(Fp, []);
  return Array.isArray(t) ? t.filter((r) => typeof r == "string").map(dt) : [];
}
function CS(e, t) {
  const r = dt(t), n = [r, ...Ac(e).filter((i) => i !== r)].slice(0, 16);
  e.writeLocal(Fp, n);
}
async function DS(e, t = 100) {
  await Mi(e);
  const r = /* @__PURE__ */ new Map(), n = gn(e);
  if (xi(n) && n.vfsList) {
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
        const f = dt(u.path || (a === "/" ? u.name : a + "/" + u.name));
        fa(f) || (u.kind === "dir" ? await o(f, l + 1) : r.has(f) || r.set(f, {
          key: "vfs:file:" + f,
          name: jr(f),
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
    const a = Ps(Os, o.name);
    r.set(a, Au(a, o, n));
  }
  const i = mn(e);
  for (const [o, a] of Object.entries(i.files))
    r.has(o) || fa(o) || r.set(o, {
      key: "terminal:file:" + o,
      name: jr(o),
      kind: "file",
      path: o,
      source: "terminal",
      backend: "terminal",
      size: new Blob([a]).size,
      updated: 0,
      mime: St(o)
    });
  return [...r.values()].sort((o, a) => (Number(a.updated) || 0) - (Number(o.updated) || 0) || o.name.localeCompare(a.name)).slice(0, t);
}
function LS(e) {
  return e.kind === "file" && (e.source === "workspace" || Xi(e.name) || !!e.mime?.startsWith("text/"));
}
function yn(e) {
  return e.kind === "file" && yS(e.name);
}
var da = [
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
], RS = {
  "blue-hour": "blue-abstract",
  "mountain-dusk": "cloudy-lake-mountains",
  pine: "foggy-forest",
  plum: "sunset",
  slate: "ocean-horizon"
}, Up = [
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
], FS = [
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
], HS = [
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
], jS = {
  calculator: "Calculator",
  about: "About",
  console: "Console"
}, BS = "hummingos.terminal.fs.v1", $S = "/home/hummingbird/Desktop";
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
    pinnedAppIds: Pp.slice(),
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
function ud(e, t) {
  if (!Array.isArray(e)) return t.slice();
  const r = [];
  for (const n of e) typeof n == "string" && n && !r.includes(n) && r.push(n);
  return r;
}
function WS(e) {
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
  ].includes(c)) ? t.appCornerRadius : Math.max(0, Math.min(24, c)) : t.appCornerRadius, f = Number(e.appIconRadius), d = Number.isFinite(f) ? e.appIconRevision !== 2 && Math.round(f) === 22 ? 12 : Math.max(0, Math.min(50, Math.round(f))) : t.appIconRadius, m = Number(e.appIconSize), h = Number.isFinite(m) ? Math.max(24, Math.min(64, Math.round(m))) : t.appIconSize;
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
    zoomLevel: Up.includes(Number(e.zoomLevel)) ? Number(e.zoomLevel) : 100,
    hummingbirdIcons: e.hummingbirdIcons === !0,
    monochromeIcons: e.monochromeIcons === !0,
    monochromeIconTint: e.monochromeIconTint === !0,
    monochromeIconColor: typeof e.monochromeIconColor == "string" && /^#[0-9a-fA-F]{6}$/.test(e.monochromeIconColor) ? e.monochromeIconColor : t.monochromeIconColor,
    appCornerRadius: u,
    appIconRadius: d,
    appIconSize: h,
    desktopAppIds: ud(e.desktopAppIds, yu),
    pinnedAppIds: ud(e.pinnedAppIds, Pp),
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
function rl(e) {
  return da.find((t) => t.id === e) || da.find((t) => t.id === RS[e]) || da[0];
}
function qp(e) {
  const t = rl(e);
  return t.file ? `./assets/wallpapers/${t.file}` : "";
}
function US(e) {
  const t = rl(e);
  return t.file ? `url("${qp(t.id)}")` : "linear-gradient(160deg,#07101c,#020711 72%)";
}
function ii(e) {
  return e && typeof e == "object" && "message" in e ? String(e.message || "Unknown error") : String(e);
}
function fd(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
var qS = class {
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
    return s(this.#t);
  }
  set ready(e) {
    w(this.#t, e, !0);
  }
  #r = /* @__PURE__ */ U(He(Ic()));
  get prefs() {
    return s(this.#r);
  }
  set prefs(e) {
    w(this.#r, e, !0);
  }
  #e = /* @__PURE__ */ U(He(_u.slice()));
  get apps() {
    return s(this.#e);
  }
  set apps(e) {
    w(this.#e, e, !0);
  }
  #a = /* @__PURE__ */ U(He([]));
  get accounts() {
    return s(this.#a);
  }
  set accounts(e) {
    w(this.#a, e, !0);
  }
  #i = /* @__PURE__ */ U(null);
  get activeAccountId() {
    return s(this.#i);
  }
  set activeAccountId(e) {
    w(this.#i, e, !0);
  }
  #o = /* @__PURE__ */ U(!1);
  get signedIn() {
    return s(this.#o);
  }
  set signedIn(e) {
    w(this.#o, e, !0);
  }
  #n = /* @__PURE__ */ U(!1);
  get startupLock() {
    return s(this.#n);
  }
  set startupLock(e) {
    w(this.#n, e, !0);
  }
  #s = /* @__PURE__ */ U(!1);
  get signInRequired() {
    return s(this.#s);
  }
  set signInRequired(e) {
    w(this.#s, e, !0);
  }
  #l = /* @__PURE__ */ U(!1);
  get signInPromptOpen() {
    return s(this.#l);
  }
  set signInPromptOpen(e) {
    w(this.#l, e, !0);
  }
  #h = /* @__PURE__ */ U(He([]));
  get windows() {
    return s(this.#h);
  }
  set windows(e) {
    w(this.#h, e, !0);
  }
  #f = /* @__PURE__ */ U(null);
  get focusedId() {
    return s(this.#f);
  }
  set focusedId(e) {
    w(this.#f, e, !0);
  }
  #b = /* @__PURE__ */ U(He([]));
  get files() {
    return s(this.#b);
  }
  set files(e) {
    w(this.#b, e, !0);
  }
  #d = /* @__PURE__ */ U(He({}));
  get iconPositions() {
    return s(this.#d);
  }
  set iconPositions(e) {
    w(this.#d, e, !0);
  }
  #m = /* @__PURE__ */ U(He([]));
  get desktopVfsItems() {
    return s(this.#m);
  }
  set desktopVfsItems(e) {
    w(this.#m, e, !0);
  }
  #c = /* @__PURE__ */ U(null);
  get desktopFileView() {
    return s(this.#c);
  }
  set desktopFileView(e) {
    w(this.#c, e, !0);
  }
  #w = /* @__PURE__ */ U(null);
  get editorRequest() {
    return s(this.#w);
  }
  set editorRequest(e) {
    w(this.#w, e, !0);
  }
  #v = /* @__PURE__ */ U(null);
  get filesOpenRequest() {
    return s(this.#v);
  }
  set filesOpenRequest(e) {
    w(this.#v, e, !0);
  }
  #p = /* @__PURE__ */ U(0);
  get systemFilesVersion() {
    return s(this.#p);
  }
  set systemFilesVersion(e) {
    w(this.#p, e, !0);
  }
  #_ = /* @__PURE__ */ U(!1);
  get launcherOpen() {
    return s(this.#_);
  }
  set launcherOpen(e) {
    w(this.#_, e, !0);
  }
  #S = /* @__PURE__ */ U("Favorites");
  get launcherCategory() {
    return s(this.#S);
  }
  set launcherCategory(e) {
    w(this.#S, e, !0);
  }
  #x = /* @__PURE__ */ U("");
  get launcherQuery() {
    return s(this.#x);
  }
  set launcherQuery(e) {
    w(this.#x, e, !0);
  }
  #y = /* @__PURE__ */ U(!1);
  get quickOpen() {
    return s(this.#y);
  }
  set quickOpen(e) {
    w(this.#y, e, !0);
  }
  #u = /* @__PURE__ */ U(!1);
  get dateOpen() {
    return s(this.#u);
  }
  set dateOpen(e) {
    w(this.#u, e, !0);
  }
  #T = /* @__PURE__ */ U(He({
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
  #A = /* @__PURE__ */ U(!1);
  get aboutOpen() {
    return s(this.#A);
  }
  set aboutOpen(e) {
    w(this.#A, e, !0);
  }
  #k = /* @__PURE__ */ U(He({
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
  #I = /* @__PURE__ */ U(null);
  get installPrompt() {
    return s(this.#I);
  }
  set installPrompt(e) {
    w(this.#I, e, !0);
  }
  #E = /* @__PURE__ */ U(null);
  get confirmPrompt() {
    return s(this.#E);
  }
  set confirmPrompt(e) {
    w(this.#E, e, !0);
  }
  #g = /* @__PURE__ */ U(He([]));
  get notifications() {
    return s(this.#g);
  }
  set notifications(e) {
    w(this.#g, e, !0);
  }
  #O = /* @__PURE__ */ U(He({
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
  #P = /* @__PURE__ */ U(He({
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
    }), this.bootLog = Array.isArray(e.bootLog) ? e.bootLog : [], this.mode = String(e.mode || "javascript"), this.version = String(e.version || "2.0.0"), this.registry = new rS(this.storage), this.installer = new tS(this.registry, this.storage), this.accountService = new Eb(this.storage);
    const t = WS(e.initialState?.prefs);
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
      }, this.startupLock = !1)), this.storage?.opfsAvailable === !1 && console.info("[HummingOS] OPFS is not available. Application packages use IndexedDB storage."), this.startAutoLock(), await Mi(this), await this.refreshDesktopItems(), this.ready = !0;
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
    const e = ++this.desktopRefreshSerial, t = await jp(this, $S);
    if (e !== this.desktopRefreshSerial) return;
    const r = [], n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
    for (const o of t) {
      if (o.kind !== "file" || !o.name || o.name.startsWith(".") || i.has(o.path)) continue;
      i.add(o.path);
      const a = o.source === "terminal" ? "terminal" : "vfs";
      if (/\.desktop$/i.test(o.name)) {
        let l;
        try {
          l = await So(this, o);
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
      return await So(this, {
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
        const i = await Ms(this, r);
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
    const t = Up.includes(Number(e)) ? Number(e) : 100;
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
    this.prefs.wallpaper = rl(e).id, this.savePrefs();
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
      const h = this.iconPositions[f[d]], v = this.iconPositions[f[m]];
      h && v && (this.iconPositions = {
        ...this.iconPositions,
        [f[d]]: {
          x: v.x,
          y: v.y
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
    const a = this.windows.find((f) => f.id === n) || this.windows.find((f) => f.appId === e);
    if (!a) return;
    const l = [...this.windows], c = l.findIndex((f) => f.id === a.id), u = c + r;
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
    const i = this.viewportWidth, o = this.viewportHeight, a = Math.max(300, i - 28), l = Math.max(220, o - 100), c = Math.min(n.window.width || 760, a), u = Math.min(n.window.height || 540, l), f = this.windows.length % 5 * 14, d = Math.max(44, Math.min(o - u - 65, (o - u - 44) / 2 + 34 + f)), m = {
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
    const t = jS[e.component];
    if (!t) return Promise.resolve();
    const r = "hummingos-app-style-" + e.component;
    if (document.getElementById(r)) return Promise.resolve();
    const n = this.stylePromises.get(r);
    if (n) return n;
    const i = (async () => {
      try {
        const o = await fetch(`./assets/apps/${t}/index.html?v=${encodeURIComponent(this.version)}`, { cache: "no-cache" });
        if (!o.ok) return;
        const a = await o.text(), l = new DOMParser().parseFromString(a, "text/html"), c = Array.from(l.querySelectorAll("style")).map((f) => f.textContent || "").join(`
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
      this.lock.error = ii(a);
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
      return this.showToast("Could not import HTML app: " + ii(r), "error"), null;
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
      const t = await Gi(e);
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
    return nS({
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
          if (a) return "data:text/javascript;charset=utf-8;base64," + fd(new TextEncoder().encode(a));
        } catch {
        }
        const i = await fetch(`./assets/platform/react.js?v=${encodeURIComponent(this.version)}`, { cache: "force-cache" });
        if (!i.ok) throw new Error("HTTP " + i.status);
        const o = await i.text();
        return "data:text/javascript;charset=utf-8;base64," + fd(new TextEncoder().encode(o));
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
      return localStorage.setItem(e, JSON.stringify(t)), e === BS && this.refreshDesktopItems(), !0;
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
function ZS(e, t) {
  Eu.set(e, t);
}
function GS(e) {
  Eu.delete(e);
}
function Go(e) {
  return e ? Eu.get(e) : void 0;
}
var VS = /* @__PURE__ */ j('<header class="os-topbar"><div class="os-top-left"><div class="os-brand"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/><span>HummingOS</span></div> <button class="os-top-button">Activities</button> <span class="os-top-separator"></span> <span class="os-workspace-label">Desktop</span></div> <div class="os-top-right"><button class="os-top-button os-status"><span>◖◗</span> <span> </span></button> <button class="os-clock" aria-label="Quick settings and clock"><strong> </strong> <small> </small></button></div></header>');
function KS(e, t) {
  xt(t, !0);
  var r = VS(), n = x(r), i = p(x(n), 2);
  zr(4), k(n);
  var o = p(n, 2), a = x(o), l = p(x(a), 2), c = D(l, !0);
  k(a);
  var u = p(a, 2), f = x(u), d = D(f, !0), m = p(f, 2), h = D(m, !0);
  k(u), k(o), k(r), G(() => {
    R(c, t.controller.networkInfo.protocol), R(d, t.controller.clock.time), R(h, t.controller.clock.date);
  }), M("click", i, () => t.controller.toggleLauncher()), M("click", a, () => t.controller.requestSignIn()), M("click", u, () => t.controller.toggleQuick()), N(e, r), At();
}
Yt(["click"]);
var JS = /* @__PURE__ */ j('<header class="os-island-topbar" role="toolbar" aria-label="Top bar"><button type="button" class="os-island-brand" aria-label="About HummingOS" title="About HummingOS" data-about-toggle=""><img src="./assets/humming.png" alt=""/> <span>HummingOS</span></button> <button type="button" class="os-island-search" aria-label="Search apps" title="Search apps" data-island-search=""><svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="7" r="4.4"></circle><path d="M10.4 10.4L14 14" stroke-linecap="round"></path></svg></button> <span class="os-task-separator"></span> <div class="os-island-spacer"></div> <button type="button" class="os-island-theme" title="Switch theme" aria-label="Switch theme" data-island-theme=""> </button> <button type="button" class="os-island-date" title="Show date" aria-label="Show date" data-island-date=""> </button> <button type="button" class="os-island-clock" title="Quick settings and clock" aria-label="Quick settings and clock" data-island-clock=""><strong> </strong></button></header>');
function YS(e, t) {
  xt(t, !0);
  const r = /* @__PURE__ */ pe(() => Tu.find((h) => h.id === t.controller.prefs.theme)?.label || t.controller.prefs.theme);
  var n = JS(), i = x(n), o = p(i, 2), a = p(o, 6), l = D(a, !0), c = p(a, 2), u = D(c, !0), f = p(c, 2), d = x(f), m = D(d, !0);
  k(f), k(n), G(() => {
    R(l, s(r)), R(u, t.controller.clock.date), R(m, t.controller.clock.time);
  }), M("click", i, () => t.controller.openAbout()), M("click", o, () => t.controller.toggleLauncher(!0)), M("click", a, () => t.controller.toggleTheme()), M("click", c, () => t.controller.toggleDate()), M("click", f, () => t.controller.toggleQuick()), N(e, n), At();
}
Yt(["click"]);
var XS = /* @__PURE__ */ j('<img class="os-app-icon-img" alt="" draggable="false"/>');
function Mn(e, t) {
  xt(t, !0);
  let r = Xn(t, "hummingbird", 3, !1), n = /* @__PURE__ */ U(!1), i = /* @__PURE__ */ U(!1);
  const o = /* @__PURE__ */ pe(() => (r() && !s(n) ? Es(t.app, !0) : "") || Es(t.app, !1) || Np(t.app));
  ir(() => {
    r() || w(n, !1);
  }), ir(() => {
    s(o), w(i, !1);
  });
  function a() {
    if (r() && !s(n)) {
      w(n, !0);
      return;
    }
    w(i, !0);
  }
  var l = Yr(), c = Ot(l), u = (f) => {
    var d = XS();
    G(() => J(d, "src", s(o))), rr("error", d, a), ho(d), N(f, d);
  };
  ie(c, (f) => {
    s(o) && !s(i) && f(u);
  }), N(e, l), At();
}
function nl() {
  const e = document.querySelector("#os-workspace");
  return e ? {
    width: e.clientWidth,
    height: e.clientHeight
  } : {
    width: window.innerWidth,
    height: Math.max(200, window.innerHeight - 44)
  };
}
function Vi(e, t, r = 70, n = 76) {
  const i = nl(), o = 4, a = Math.max(o, i.width - r - o), l = Math.max(o, i.height - n - o);
  return {
    x: Math.round(Math.max(o, Math.min(a, e))),
    y: Math.round(Math.max(o, Math.min(l, t)))
  };
}
function Zp(e, t) {
  const r = nl(), n = 70, i = 76, o = Math.max(1, Math.floor((r.width - 28 + 8) / 78)), a = Math.max(1, Math.floor((r.height - 28 + 8) / 84)), l = {};
  return e.forEach((c, u) => {
    let f = 14, d = 14;
    t === "right" ? (f = r.width - 14 - n - Math.floor(u / a) * 78, d = 14 + u % a * 84) : t === "left" ? (f = 14 + Math.floor(u / a) * 78, d = 14 + u % a * 84) : (f = 14 + u % o * 78, d = 14 + Math.floor(u / o) * 84), l[c] = Vi(f, d, n, i);
  }), l;
}
function QS(e, t) {
  const r = {}, n = [], i = [];
  for (const d of e) {
    const m = t?.[d];
    if (m && Number.isFinite(Number(m.x)) && Number.isFinite(Number(m.y))) {
      const h = Vi(Number(m.x), Number(m.y));
      r[d] = h, n.push(h);
    } else i.push(d);
  }
  if (!Object.keys(r).length) return Zp(e, "left");
  if (!i.length) return r;
  const o = nl(), a = 78, l = 84, c = Math.max(1, Math.floor((o.width - 28 + 8) / a)), u = Math.max(1, Math.floor((o.height - 28 + 8) / l)), f = (d, m) => n.some((h) => Math.abs(h.x - d) < 70 * 0.7 && Math.abs(h.y - m) < 76 * 0.7);
  for (const d of i) {
    let m = null;
    for (let g = 0; g < 3 && !m; g++) for (let b = 0; b < c * u; b++) {
      let S = 0, T = 0;
      g === 0 ? (S = Math.floor(b / u), T = b % u) : g === 1 ? (T = Math.floor(b / c), S = b % c) : (S = (Math.floor(b / u) + 1) % c, T = b % u);
      const A = 14 + S * a, y = 14 + T * l;
      if (!(A + 70 > o.width || y + 76 > o.height) && !f(A, y)) {
        m = {
          x: A,
          y
        };
        break;
      }
    }
    const h = m || Vi(14 + c * a, 14), v = Vi(h.x, h.y);
    r[d] = v, n.push(v);
  }
  return r;
}
var ex = /* @__PURE__ */ j('<button><span class="os-app-icon"><!></span> <small> </small></button>'), tx = /* @__PURE__ */ j('<img class="os-desktop-file-image" alt="" draggable="false"/>'), rx = /* @__PURE__ */ j('<button><span class="os-app-icon os-desktop-vfs-icon"><!></span> <small> </small></button>'), nx = /* @__PURE__ */ j('<div class="os-desktop-icons"><!> <!></div>');
function ix(e, t) {
  xt(t, !0);
  const r = /* @__PURE__ */ pe(() => t.controller.desktopIconIds);
  let n = /* @__PURE__ */ U(null), i = /* @__PURE__ */ U(He({})), o = /* @__PURE__ */ U(null), a = null, l = null, c;
  function u(y, _) {
    return s(r).every((E) => y[E] && _[E] && y[E].x === _[E].x && y[E].y === _[E].y);
  }
  ir(() => {
    const y = QS(s(r), t.controller.iconPositions);
    u(y, Ti(() => s(i))) || w(i, y, !0);
  }), ir(() => {
    t.controller.prefs.zoomLevel, requestAnimationFrame(() => {
      s(o) || b();
    });
  });
  function f(y) {
    w(i, y, !0), t.controller.saveIconPositions(y);
  }
  function d(y, _) {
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
  function m(y) {
    if (!s(o) || y.pointerId !== s(o).pointerId) return;
    const _ = t.controller.uiScale || 1, E = (y.clientX - s(o).startX) / _, I = (y.clientY - s(o).startY) / _;
    if (!s(o).moved && Math.hypot(E, I) < 5) return;
    s(o).moved || w(o, {
      ...s(o),
      moved: !0
    }, !0), y.preventDefault();
    const C = Vi(s(o).originX + E, s(o).originY + I, 70, 76);
    w(i, {
      ...s(i),
      [s(o).id]: C
    }, !0);
  }
  function h(y) {
    if (!s(o) || y.pointerId !== s(o).pointerId) return;
    const _ = s(o);
    w(o, null), w(n, null);
    try {
      y.currentTarget.releasePointerCapture(y.pointerId);
    } catch {
    }
    _.moved && (f({ ...s(i) }), a = _.id, l && clearTimeout(l), l = setTimeout(() => {
      a = null;
    }, 450));
  }
  function v(y, _, E = !1) {
    if (a === _) {
      y.preventDefault(), y.stopPropagation(), a = null, l && (clearTimeout(l), l = null);
      return;
    }
    if (E) {
      const I = t.controller.desktopVfsItems.find((C) => C.id === _);
      I && t.controller.openDesktopItem(I);
      return;
    }
    t.controller.openApp(_);
  }
  function g(y, _) {
    y.preventDefault(), y.stopPropagation();
    const E = document.querySelector("#os-workspace")?.getBoundingClientRect(), I = t.controller.uiScale || 1;
    t.controller.openIconContextMenu(_, "desktop", E ? (y.clientX - E.left) / I : y.clientX, E ? (y.clientY - E.top) / I : y.clientY);
  }
  function b() {
    const y = {};
    for (const _ of s(r)) {
      const E = s(i)[_] || {
        x: 16,
        y: 16
      };
      y[_] = Vi(E.x, E.y, 70, 76);
    }
    u(y, s(i)) || f(y);
  }
  Ar(() => {
    window.addEventListener("resize", b);
  }), Ei(() => {
    window.removeEventListener("resize", b), l && clearTimeout(l);
  });
  var S = nx(), T = x(S);
  it(T, 17, () => t.controller.desktopApps, (y) => y.id, (y, _) => {
    const E = /* @__PURE__ */ pe(() => s(i)[s(_).id] || {
      x: 16,
      y: 16
    });
    var I = ex();
    let C;
    var z = x(I), W = x(z);
    Mn(W, {
      get app() {
        return s(_);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), k(z);
    var q = p(z, 2), le = D(q, !0);
    k(I), G(() => {
      C = Ke(I, 1, "os-desktop-icon", null, C, { dragging: s(n) === s(_).id }), J(I, "data-desktop-app", s(_).id), Jn(I, `left:${s(E).x}px;top:${s(E).y}px`), J(I, "aria-label", s(_).name), J(z, "data-app-icon", s(_).id), R(le, s(_).name);
    }), M("pointerdown", I, (re) => d(re, s(_).id)), M("pointermove", I, m), M("pointerup", I, h), rr("pointercancel", I, h), rr("dragstart", I, (re) => re.preventDefault()), M("click", I, (re) => v(re, s(_).id)), M("contextmenu", I, (re) => g(re, s(_).id)), N(y, I);
  });
  var A = p(T, 2);
  it(A, 17, () => t.controller.desktopVfsItems, (y) => y.id, (y, _) => {
    const E = /* @__PURE__ */ pe(() => s(i)[s(_).id] || {
      x: 16,
      y: 16
    }), I = /* @__PURE__ */ pe(() => s(_).kind === "app" ? t.controller.appFor(s(_).appId || "") : void 0);
    var C = rx();
    let z;
    var W = x(C), q = x(W), le = (ce) => {
      Mn(ce, {
        get app() {
          return s(I);
        },
        get hummingbird() {
          return t.controller.prefs.hummingbirdIcons;
        }
      });
    }, re = (ce) => {
      var Te = tx();
      G((Me) => J(Te, "src", Me), [() => Bi(s(_).name)]), N(ce, Te);
    };
    ie(q, (ce) => {
      s(I) ? ce(le) : ce(re, -1);
    }), k(W);
    var Z = p(W, 2), ge = D(Z, !0);
    k(C), G(() => {
      z = Ke(C, 1, "os-desktop-icon", null, z, { dragging: s(n) === s(_).id }), J(C, "data-desktop-file", s(_).path), J(C, "data-desktop-kind", s(_).kind), Jn(C, `left:${s(E).x}px;top:${s(E).y}px`), J(C, "aria-label", s(_).name), J(W, "data-app-icon", s(_).kind === "app" ? s(_).appId : s(_).id), R(ge, s(_).name);
    }), M("pointerdown", C, (ce) => d(ce, s(_).id)), M("pointermove", C, m), M("pointerup", C, h), rr("pointercancel", C, h), rr("dragstart", C, (ce) => ce.preventDefault()), M("click", C, (ce) => v(ce, s(_).id, !0)), N(y, C);
  }), k(S), wt(S, (y) => c = y, () => c), N(e, S), At();
}
Yt([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "contextmenu"
]);
var ox = /* @__PURE__ */ j('<iframe class="hummingweb-app-frame" title="HummingWeb Browser" loading="eager" allow="fullscreen; autoplay; clipboard-read; clipboard-write"></iframe>');
function ax(e, t) {
  xt(t, !0);
  let r;
  const n = "hummingweb-20261223-4";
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
    const f = u.data;
    !f || typeof f != "object" || (f.type === "humming-extension-log" && console.debug("[HummingWeb extension]", f), f.type === "hummingos-theme-request" && a(), f.type === "hummingos-browser-focus" && t.controller.focusWindow(t.win.id), f.type === "hummingos-browser-close-window" && t.controller.closeWindow(t.win.id));
  }
  ir(() => {
    t.controller.prefs.theme, a();
  }), Ar(() => {
    ZS(t.win.id, o), window.addEventListener("message", l);
  }), Ei(() => {
    GS(t.win.id), window.removeEventListener("message", l);
    try {
      r && (r.src = "about:blank");
    } catch {
    }
  });
  var c = ox();
  J(c, "src", `./assets/apps/HummingWeb/index.html?v=${n}`), wt(c, (u) => r = u, () => r), rr("load", c, a), ho(c), N(e, c), At();
}
var sx = /* @__PURE__ */ j('<span class="files-crumb-sep">›</span>'), lx = /* @__PURE__ */ j('<!> <button type="button" class="files-crumb"> </button>', 1), cx = /* @__PURE__ */ j('<button type="button" class="files-nav" data-files-up="" title="Up one folder">↑</button> <div class="files-pathbar" aria-label="Current folder"></div>', 1), ux = /* @__PURE__ */ j('<strong class="files-view-title"> </strong>'), fx = /* @__PURE__ */ j('<input class="files-filter" type="search" placeholder="Find in folder" aria-label="Find in folder"/> <button type="button" data-files-new-file="">+ File</button> <button type="button" data-files-new-folder="">+ Folder</button> <button type="button" data-files-import="">Import</button> <input type="file" multiple="" hidden=""/>', 1), dx = /* @__PURE__ */ j('<div class="files-create-bar"><span> <b> </b></span> <input data-files-create-input="" type="text"/> <button type="button" class="editor-save" data-files-create-confirm="">Create</button> <button type="button">Cancel</button></div>'), Ka = /* @__PURE__ */ j('<button type="button"><span class="files-nav-icon"><img alt="" draggable="false"/></span><span> </span></button>'), hx = /* @__PURE__ */ j('<div class="files-network" data-files-network=""><img class="files-network-icon" alt="" draggable="false"/> <h3> </h3> <dl><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Connection</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>Secure context</dt><dd> </dd></div></dl></div>'), px = /* @__PURE__ */ j('<button type="button"><img class="files-recent-icon" alt="" draggable="false"/> <span><b> </b><small> </small></span></button>'), mx = /* @__PURE__ */ j('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>No recent locations yet</b></div>'), vx = /* @__PURE__ */ j('<div class="files-recent-locations"><!></div>'), gx = /* @__PURE__ */ j('<div class="files-empty"><span class="files-spinner"></span><b>Loading folders and files…</b></div>'), bx = /* @__PURE__ */ j('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>Could not list this folder.</b><small> </small></div>'), wx = /* @__PURE__ */ j('<button type="button"><span class="files-tile-icon"><img class="files-file-icon" alt="" draggable="false"/></span> <span class="files-tile-name"> </span></button>'), dd = /* @__PURE__ */ j('<div class="files-grid"></div>'), _x = /* @__PURE__ */ j('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>Wastebin is empty</b></div>'), yx = /* @__PURE__ */ j('<img class="files-folder-icon" alt="" draggable="false"/>'), kx = /* @__PURE__ */ j('<img class="files-thumb" alt="" draggable="false"/>'), Sx = /* @__PURE__ */ j('<img class="files-file-icon" alt="" draggable="false"/>'), xx = /* @__PURE__ */ j('<button type="button"><span class="files-tile-icon"><!></span> <span class="files-tile-name"> </span></button>'), Ax = /* @__PURE__ */ j('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/> <b> </b></div>'), Ix = /* @__PURE__ */ j('<img class="files-detail-folder" alt="" draggable="false"/>'), Tx = /* @__PURE__ */ j('<img class="files-detail-image"/>'), Ex = /* @__PURE__ */ j('<small class="files-detail-note">Image preview is not available.</small>'), Ox = /* @__PURE__ */ j('<img class="files-detail-file" alt="" draggable="false"/> <!>', 1), Px = /* @__PURE__ */ j("<div><dt>Size</dt><dd> </dd></div>"), Mx = /* @__PURE__ */ j("<div><dt>Modified</dt><dd> </dd></div>"), Nx = /* @__PURE__ */ j('<button type="button" data-files-download="">Download</button>'), zx = /* @__PURE__ */ j('<div class="files-detail-preview"><!></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Type</dt><dd> </dd></div> <!> <div><dt>Storage</dt><dd> </dd></div> <!></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-files-open=""> </button> <!> <button type="button" class="danger" data-files-delete="">Delete</button></div>', 1), Cx = /* @__PURE__ */ j('<div class="files-detail-preview"><img class="files-detail-file" alt="" draggable="false"/></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Deleted</dt><dd> </dd></div> <div><dt>Size</dt><dd> </dd></div></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-trash-restore="">Restore</button> <button type="button" class="danger" data-trash-delete="">Delete forever</button></div>', 1), Dx = /* @__PURE__ */ j('<div class="files-details-placeholder"><b>Details</b></div>'), Lx = /* @__PURE__ */ j('<div class="files-viewer-backdrop" role="presentation"><section class="files-viewer" role="dialog" aria-modal="true"><header><b> </b> <button type="button" data-files-viewer-close="">Close</button></header> <div class="files-viewer-body"><img/></div> <footer><small> </small> <button type="button" data-files-viewer-download="">Download</button></footer></section></div>'), Rx = /* @__PURE__ */ j('<div class="files-app files-browser"><div class="files-toolbar"><div class="files-breadcrumb"><button type="button" class="files-nav" data-files-back="" title="Back">‹</button> <button type="button" class="files-nav" data-files-forward="" title="Forward">›</button> <!></div> <div class="files-toolbar-actions"><!> <button type="button" class="files-icon-button" data-files-refresh="" title="Refresh">⟳</button> <button type="button" class="files-icon-button" data-files-open-files-home="" title="Home">⌂</button></div></div> <!> <div class="files-content files-dolphin"><aside class="files-sidebar"><b>Places</b> <!> <button type="button" data-files-place="trash"><span class="files-nav-icon"><img alt="" draggable="false"/></span><span> </span></button> <b>Remote</b> <!> <b>Recent</b> <!> <b>Devices</b> <!> <div class="files-sidebar-foot"><small>Storage</small> <em> </em></div></aside> <section class="files-main"><div class="files-stage"><!></div> <div data-files-details=""><!></div></section></div> <div class="files-foot"><span><!></span> <span> </span></div> <!></div>');
function Fx(e, t) {
  xt(t, !0);
  const r = "./assets/apps/Files/img/", n = {
    [Et]: "home.png",
    [Et + "/Desktop"]: "desktop.png",
    [Et + "/Documents"]: "documents.png",
    [Et + "/Downloads"]: "downloads.png",
    [Et + "/Music"]: "music.png",
    [Et + "/Pictures"]: "pictures.png",
    [Et + "/Videos"]: "videos.png"
  };
  function i(O) {
    return r + (n[dt(O || "/home/hummingbird")] || "folder.png");
  }
  function o(O) {
    return r + O + ".png";
  }
  const a = [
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
  let u = /* @__PURE__ */ U(He(Et)), f = /* @__PURE__ */ U(""), d = /* @__PURE__ */ U("home"), m = /* @__PURE__ */ U(He([])), h = /* @__PURE__ */ U(He([])), v = /* @__PURE__ */ U(He([])), g = /* @__PURE__ */ U(!1), b = /* @__PURE__ */ U(""), S = /* @__PURE__ */ U(""), T = /* @__PURE__ */ U(null), A = /* @__PURE__ */ U(He({})), y = /* @__PURE__ */ U(He({})), _ = /* @__PURE__ */ U(null), E = /* @__PURE__ */ U(null), I = /* @__PURE__ */ U(He([Et])), C = /* @__PURE__ */ U(0), z = /* @__PURE__ */ U(""), W = /* @__PURE__ */ U(""), q = /* @__PURE__ */ U(void 0), le = /* @__PURE__ */ U(void 0), re = 0, Z = 0, ge = [], ce = 0, Te = 0, Me = {
    key: "",
    time: 0
  }, ze = !1;
  const $ = /* @__PURE__ */ pe(() => s(m).find((O) => O.key === s(T)) || null), me = /* @__PURE__ */ pe(() => s(h).find((O) => "trash:" + O.id === s(T)) || null), te = /* @__PURE__ */ pe(() => s(S).trim() ? s(m).filter((O) => O.name.toLowerCase().includes(s(S).trim().toLowerCase())) : s(m)), oe = /* @__PURE__ */ pe(() => s(C) > 0), Ee = /* @__PURE__ */ pe(() => s(C) < s(I).length - 1), fe = /* @__PURE__ */ pe(() => s(f) === ""), xe = /* @__PURE__ */ pe(() => qe(s(u), s(f))), Oe = /* @__PURE__ */ pe(() => t.controller.networkInfo), Re = /* @__PURE__ */ pe(() => [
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
      image: i(Os),
      path: Os
    },
    {
      id: "root",
      label: "Root file system",
      icon: "root",
      image: o("root"),
      path: "/"
    }
  ]), Le = /* @__PURE__ */ pe(() => {
    const O = dt(s(u)).split("/").filter(Boolean), H = [{
      label: "/",
      path: "/"
    }];
    let V = "";
    for (const ne of O)
      V += "/" + ne, H.push({
        label: ne,
        path: V
      });
    return H;
  });
  function qe(O, H) {
    if (H === "network") return "Network";
    if (H === "recent-files") return "Recent Files";
    if (H === "recent-locations") return "Recent Locations";
    if (H === "trash") return "Wastebin";
    const V = dt(O);
    if (V === "/home/hummingbird") return "Home";
    const ne = a.find((we) => we.path === V);
    return ne ? ne.label : V === "/home/hummingbird/Workspace" ? "Workspace" : V === "/" ? "Root file system" : V;
  }
  function ft(O) {
    const H = dt(O);
    return [...a, ...s(Re)].find((V) => V.path === H)?.id || "";
  }
  function Be() {
    for (const O of ge) try {
      URL.revokeObjectURL(O);
    } catch {
    }
    ge = [];
  }
  function st() {
    Z += 1, Be(), w(A, {}, !0), w(y, {}, !0), w(_, null), w(E, null);
  }
  async function Lt(O) {
    try {
      if (O.source === "terminal") {
        const we = await So(t.controller, O);
        if (we.startsWith("data:image/")) return we;
        const Se = new Blob([we], { type: St(O.name) || "image/svg+xml" });
        if (Se.size > 8388608) return null;
        const Ie = URL.createObjectURL(Se);
        return ge.push(Ie), Ie;
      }
      const H = await Ms(t.controller, O);
      if (H.size > 8388608) return null;
      const V = H.type ? H : new Blob([H], { type: St(O.name) || "application/octet-stream" }), ne = URL.createObjectURL(V);
      return ge.push(ne), ne;
    } catch {
      return null;
    }
  }
  function Pt(O) {
    if (w(y, {
      ...s(y),
      [O]: !0
    }, !0), s(A)[O]) {
      const H = { ...s(A) };
      try {
        URL.revokeObjectURL(H[O]);
      } catch {
      }
      delete H[O], w(A, H, !0);
    }
    s($)?.key === O && w(_, null), s(E)?.entry.key === O && (w(E, null), t.controller.showToast("Could not show that image.", "error"));
  }
  async function Nt(O) {
    if (O.kind !== "file" || !yn(O)) return null;
    if (s(A)[O.key] && !s(y)[O.key]) return s(A)[O.key];
    if (s(y)[O.key]) return null;
    if ((O.size || 0) > 8388608)
      return w(y, {
        ...s(y),
        [O.key]: !0
      }, !0), null;
    const H = await Lt(O);
    return ze ? null : H ? (w(A, {
      ...s(A),
      [O.key]: H
    }, !0), H) : (w(y, {
      ...s(y),
      [O.key]: !0
    }, !0), null);
  }
  async function he(O) {
    const H = s(m).filter((V) => V.kind === "file" && yn(V));
    for (const V of H) {
      if (O !== re) return;
      await Nt(V);
    }
  }
  async function ve(O) {
    const H = ++re;
    st(), w(g, !0), w(b, ""), O || w(T, null);
    try {
      if (s(f) === "trash")
        w(h, xa(t.controller), !0), w(m, [], !0);
      else if (s(f) === "recent-locations")
        w(v, Ac(t.controller), !0), w(m, [], !0);
      else if (s(f) === "recent-files")
        w(m, await DS(t.controller), !0), w(h, [], !0);
      else if (s(f) === "network")
        w(m, [], !0), w(h, [], !0);
      else {
        const V = await jp(t.controller, s(u));
        if (H !== re) return;
        w(m, V, !0), w(h, [], !0);
      }
      w(h, xa(t.controller), !0), w(v, Ac(t.controller), !0);
    } catch (V) {
      if (H !== re) return;
      w(b, V instanceof Error ? V.message : String(V), !0), w(m, [], !0);
    } finally {
      H === re && w(g, !1);
    }
    if (H === re) {
      if (O) {
        const V = s(m).find((ne) => ne.name === O);
        if (V && (w(T, V.key, !0), yn(V))) {
          const ne = await Nt(V);
          s(T) === V.key && w(_, ne, !0);
        }
      } else if (s(T)) {
        const V = s(m).find((ne) => ne.key === s(T));
        V ? yn(V) && w(_, await Nt(V), !0) : w(T, null);
      }
      he(H);
    }
  }
  async function Pe(O, H = {}) {
    const V = dt(O);
    w(f, ""), w(u, V, !0), w(S, ""), w(z, ""), w(T, null), w(d, H.activeId !== void 0 ? H.activeId : ft(V), !0), H.record !== !1 && (w(I, [...s(I).slice(0, s(C) + 1), V], !0), w(C, s(I).length - 1), CS(t.controller, V)), t.controller.setWindowTitle(t.win.id, "Files — " + qe(V, "")), await ve(H.selectName);
  }
  async function pt(O) {
    const H = s(C) + O;
    H < 0 || H >= s(I).length || (w(C, H), await Pe(s(I)[H], {
      record: !1,
      activeId: ft(s(I)[H])
    }));
  }
  async function lt() {
    s(u) !== "/" && await Pe(Si(s(u)));
  }
  async function Ve(O) {
    if (w(d, O.id, !0), O.special) {
      w(f, O.special, !0), w(T, null), w(S, ""), w(z, ""), t.controller.setWindowTitle(t.win.id, "Files — " + qe(s(u), O.special)), await ve();
      return;
    }
    O.path && await Pe(O.path, { activeId: O.id });
  }
  async function B(O) {
    if (w(T, O.key, !0), w(b, ""), yn(O)) {
      const H = s(A)[O.key] || await Nt(O);
      s(T) === O.key && w(_, H || null, !0);
    } else w(_, null);
  }
  async function ee(O) {
    const H = Date.now(), V = Me.key === O.key && H - Me.time < 450;
    if (Me = {
      key: V ? "" : O.key,
      time: H
    }, V) {
      await Qe(O);
      return;
    }
    await B(O);
  }
  async function ke(O) {
    const H = "trash:" + O.id, V = Date.now(), ne = Me.key === H && V - Me.time < 450;
    if (Me = {
      key: ne ? "" : H,
      time: V
    }, ne) {
      await be(O);
      return;
    }
    w(T, H);
  }
  async function Qe(O) {
    if (O.kind === "dir") {
      await Pe(O.path);
      return;
    }
    if (await B(O), LS(O)) {
      t.controller.openTextEditor({
        name: O.name,
        path: O.path,
        source: O.source,
        workspaceId: O.workspaceId,
        mime: O.mime
      });
      return;
    }
    if (yn(O)) {
      const H = s(A)[O.key] || await Nt(O);
      H ? w(E, {
        entry: O,
        url: H
      }, !0) : t.controller.showToast("Could not show that image.", "error");
      return;
    }
    t.controller.openTextEditor({
      name: O.name,
      path: O.path,
      source: O.source,
      workspaceId: O.workspaceId,
      mime: O.mime || St(O.name)
    });
  }
  function P(O) {
    s(fe) && (w(z, O, !0), w(W, O === "file" ? "untitled.txt" : "New folder", !0), requestAnimationFrame(() => {
      try {
        s(q)?.focus(), s(q)?.select();
      } catch {
      }
    }));
  }
  async function Q() {
    const O = s(W).trim();
    if (!O || O === "." || O === ".." || /[\\/]/.test(O)) {
      t.controller.showToast("Enter a valid name without slashes.", "error");
      return;
    }
    const H = Ps(s(u), O), V = s(z);
    try {
      if (V === "folder")
        await ES(t.controller, H), w(z, ""), w(W, ""), await ve(O), t.controller.showToast("Created folder " + O);
      else {
        const ne = await $p(t.controller, H, "");
        w(z, ""), w(W, ""), await ve(O), t.controller.openTextEditor({
          name: ne.name,
          path: ne.path,
          source: ne.source,
          workspaceId: ne.workspaceId,
          mime: ne.mime
        });
      }
    } catch (ne) {
      t.controller.showToast("Could not create " + O + ": " + (ne instanceof Error ? ne.message : String(ne)), "error");
    }
  }
  function _e() {
    w(z, ""), w(W, "");
  }
  async function se(O) {
    const H = O.currentTarget, V = Array.from(H.files || []);
    if (!V.length) return;
    if (!s(fe)) {
      t.controller.showToast("Open a folder before importing files.", "error"), H.value = "";
      return;
    }
    let ne = 0;
    for (const we of V) try {
      const Se = Ps(s(u), we.name);
      s(u) === "/home/hummingbird/Workspace" ? await t.controller.importWorkspaceFile(we) : we.type.startsWith("text/") || Xi(we.name) ? await Qi(t.controller, { path: Se }, await we.text()) : await Bp(t.controller, Se, we), ne += 1;
    } catch (Se) {
      t.controller.showToast("Could not import " + we.name + ": " + (Se instanceof Error ? Se.message : String(Se)), "error");
    }
    H.value = "", ne && (await ve(), t.controller.showToast("Imported " + ne + " file" + (ne === 1 ? "" : "s")));
  }
  async function Ne(O) {
    try {
      const H = await Ms(t.controller, O);
      t.controller.downloadBlob(O.name, H);
    } catch (H) {
      t.controller.showToast("Could not download " + O.name + ": " + (H instanceof Error ? H.message : String(H)), "error");
    }
  }
  async function L(O) {
    const H = O.kind === "dir";
    if (await t.controller.confirm({
      title: "Delete " + O.name + "?",
      message: H ? "This folder and everything inside it will be removed." : "The file will be moved to the Wastebin when possible.",
      confirmLabel: "Delete",
      danger: !0
    }))
      try {
        let V = !1;
        H || (V = await MS(t.controller, O)), V || await Wp(t.controller, O), s(T) === O.key && w(T, null), await ve(), t.controller.showToast(V ? "Moved to Wastebin: " + O.name : "Deleted " + O.name);
      } catch (V) {
        t.controller.showToast("Could not delete " + O.name + ": " + (V instanceof Error ? V.message : String(V)), "error");
      }
  }
  async function X() {
    if (s($)) {
      await Qe(s($));
      return;
    }
    s(me) && await be(s(me));
  }
  async function be(O) {
    try {
      await NS(t.controller, O), w(T, null), await ve(), t.controller.showToast("Restored " + O.name);
    } catch (H) {
      t.controller.showToast("Could not restore " + O.name + ": " + (H instanceof Error ? H.message : String(H)), "error");
    }
  }
  async function Ce(O) {
    await t.controller.confirm({
      title: "Delete " + O.name + " forever?",
      message: "This cannot be undone.",
      confirmLabel: "Delete forever",
      danger: !0
    }) && (await zS(t.controller, O), w(T, null), await ve(), t.controller.showToast("Deleted " + O.name));
  }
  async function ot(O) {
    const H = dt(O.path || "/home/hummingbird");
    await Pe(H, {
      activeId: ft(H),
      selectName: O.selectName
    });
  }
  Ar(() => {
    ce = t.controller.systemFilesVersion;
    const O = t.controller.filesOpenRequest;
    O ? (Te = O.id, ot(O)) : (t.controller.setWindowTitle(t.win.id, "Files — Home"), ve());
  }), ir(() => {
    const O = t.controller.systemFilesVersion;
    O !== ce && (ce = O, ve(s($)?.name));
  }), ir(() => {
    const O = t.controller.filesOpenRequest;
    !O || O.id === Te || (Te = O.id, ot(O));
  }), Ei(() => {
    ze = !0, re += 1, Z += 1, Be();
  });
  var vt = Rx(), vr = x(vt), Ir = x(vr), Zt = x(Ir), Ze = p(Zt, 2), et = p(Ze, 2), zt = (O) => {
    var H = cx(), V = Ot(H), ne = p(V, 2);
    it(ne, 23, () => s(Le), (we) => we.path, (we, Se, Ie) => {
      var rt = lx(), We = Ot(rt), Fe = (mt) => {
        var Ut = sx();
        N(mt, Ut);
      };
      ie(We, (mt) => {
        s(Ie) > 0 && mt(Fe);
      });
      var gt = p(We, 2), Wt = D(gt, !0);
      G(() => {
        J(gt, "data-files-crumb", s(Se).path), R(Wt, s(Se).label);
      }), M("click", gt, () => {
        Pe(s(Se).path);
      }), N(we, rt);
    }), k(ne), G(() => V.disabled = s(u) === "/"), M("click", V, () => {
      lt();
    }), N(O, H);
  }, gr = (O) => {
    var H = ux(), V = D(H, !0);
    G(() => R(V, s(xe))), N(O, H);
  };
  ie(et, (O) => {
    s(f) === "" ? O(zt) : O(gr, -1);
  }), k(Ir);
  var or = p(Ir, 2), ar = x(or), Ct = (O) => {
    var H = fx(), V = Ot(H);
    Ue(V);
    var ne = p(V, 2), we = p(ne, 2), Se = p(we, 2), Ie = p(Se, 2);
    wt(Ie, (rt) => w(le, rt), () => s(le)), G(() => {
      ne.disabled = !s(fe), we.disabled = !s(fe), Se.disabled = !s(fe);
    }), mr(V, () => s(S), (rt) => w(S, rt)), M("click", ne, () => P("file")), M("click", we, () => P("folder")), M("click", Se, () => s(le)?.click()), M("change", Ie, se), N(O, H);
  };
  ie(ar, (O) => {
    s(f) === "" && O(Ct);
  });
  var at = p(ar, 2), It = p(at, 2);
  k(or), k(vr);
  var Qt = p(vr, 2), bn = (O) => {
    var H = dx(), V = x(H), ne = x(V), we = p(ne), Se = D(we, !0);
    k(V);
    var Ie = p(V, 2);
    Ue(Ie), wt(Ie, (Fe) => w(q, Fe), () => s(q));
    var rt = p(Ie, 2), We = p(rt, 2);
    k(H), G(() => {
      R(ne, `${s(z) === "file" ? "New file in" : "New folder in"} `), R(Se, s(u)), J(Ie, "aria-label", s(z) === "file" ? "New file name" : "New folder name");
    }), M("keydown", Ie, (Fe) => {
      Fe.key === "Enter" && (Fe.preventDefault(), Q()), Fe.key === "Escape" && _e();
    }), mr(Ie, () => s(W), (Fe) => w(W, Fe)), M("click", rt, () => {
      Q();
    }), M("click", We, _e), N(O, H);
  };
  ie(Qt, (O) => {
    s(z) && s(fe) && O(bn);
  });
  var Tr = p(Qt, 2), sr = x(Tr), br = p(x(sr), 2);
  it(br, 17, () => a, (O) => O.id, (O, H) => {
    var V = Ka(), ne = x(V), we = D(ne), Se = p(ne), Ie = D(Se, !0);
    k(V), G(() => {
      Ke(V, 1, Sr(s(d) === s(H).id ? "active" : "")), J(V, "data-files-place", s(H).id), J(we, "src", s(H).image), R(Ie, s(H).label);
    }), M("click", V, () => {
      Ve(s(H));
    }), N(O, V);
  });
  var Dr = p(br, 2), wn = x(Dr), ct = D(wn), Ge = p(wn), Tt = D(Ge);
  k(Dr);
  var Gt = p(Dr, 4);
  it(Gt, 17, () => l, (O) => O.id, (O, H) => {
    var V = Ka(), ne = x(V), we = D(ne), Se = p(ne), Ie = D(Se, !0);
    k(V), G(() => {
      Ke(V, 1, Sr(s(d) === s(H).id ? "active" : "")), J(V, "data-files-place", s(H).id), J(we, "src", s(H).image), R(Ie, s(H).label);
    }), M("click", V, () => {
      Ve(s(H));
    }), N(O, V);
  });
  var lr = p(Gt, 4);
  it(lr, 17, () => c, (O) => O.id, (O, H) => {
    var V = Ka(), ne = x(V), we = D(ne), Se = p(ne), Ie = D(Se, !0);
    k(V), G(() => {
      Ke(V, 1, Sr(s(d) === s(H).id ? "active" : "")), J(V, "data-files-place", s(H).id), J(we, "src", s(H).image), R(Ie, s(H).label);
    }), M("click", V, () => {
      Ve(s(H));
    }), N(O, V);
  });
  var Er = p(lr, 4);
  it(Er, 17, () => s(Re), (O) => O.id, (O, H) => {
    var V = Ka(), ne = x(V), we = D(ne), Se = p(ne), Ie = D(Se, !0);
    k(V), G(() => {
      Ke(V, 1, Sr(s(d) === s(H).id ? "active" : "")), J(V, "data-files-place", s(H).id), J(we, "src", s(H).image), R(Ie, s(H).label);
    }), M("click", V, () => {
      Ve(s(H));
    }), N(O, V);
  });
  var _n = p(Er, 2), nn = p(x(_n), 2), Qn = D(nn, !0);
  k(_n), k(sr);
  var Ln = p(sr, 2), Rn = x(Ln), Ni = x(Rn), to = (O) => {
    var H = hx(), V = x(H), ne = p(V, 2), we = D(ne, !0), Se = p(ne, 2), Ie = x(Se), rt = p(x(Ie)), We = D(rt, !0);
    k(Ie);
    var Fe = p(Ie, 2), gt = p(x(Fe)), Wt = D(gt, !0);
    k(Fe);
    var mt = p(Fe, 2), Ut = p(x(mt)), Rt = D(Ut, !0);
    k(mt);
    var _t = p(mt, 2), cr = p(x(_t)), an = D(cr, !0);
    k(_t);
    var er = p(_t, 2), Hn = p(x(er)), jn = D(Hn, !0);
    k(er), k(Se), k(H), G((io) => {
      J(V, "src", io), R(we, s(Oe).online ? "Network is online" : "Network is offline"), R(We, s(Oe).protocol), R(Wt, s(Oe).host || "Local device"), R(Rt, s(Oe).proxy), R(an, s(Oe).webSocket), R(jn, s(Oe).secure ? "Yes" : "No");
    }, [() => o("network")]), N(O, H);
  }, Po = (O) => {
    var H = vx(), V = x(H), ne = (Se) => {
      var Ie = Yr(), rt = Ot(Ie);
      it(rt, 16, () => s(v), (We) => We, (We, Fe) => {
        var gt = px(), Wt = x(gt), mt = p(Wt, 2), Ut = x(mt), Rt = D(Ut, !0), _t = p(Ut), cr = D(_t, !0);
        k(mt), k(gt), G((an, er) => {
          J(gt, "data-files-recent-location", Fe), J(Wt, "src", an), R(Rt, er), R(cr, Fe);
        }, [() => o("recent-locations"), () => qe(Fe, "")]), M("click", gt, () => {
          Pe(Fe);
        }), N(We, gt);
      }), N(Se, Ie);
    }, we = (Se) => {
      var Ie = mx(), rt = x(Ie);
      zr(), k(Ie), G((We) => J(rt, "src", We), [() => o("recent-locations")]), N(Se, Ie);
    };
    ie(V, (Se) => {
      s(v).length ? Se(ne) : Se(we, -1);
    }), k(H), N(O, H);
  }, $e = (O) => {
    var H = gx();
    N(O, H);
  }, tt = (O) => {
    var H = bx(), V = x(H), ne = p(V, 2), we = D(ne, !0);
    k(H), G((Se) => {
      J(V, "src", Se), R(we, s(b));
    }, [() => Bi("unknown.bin")]), N(O, H);
  }, Br = (O) => {
    var H = Yr(), V = Ot(H), ne = (Se) => {
      var Ie = dd();
      it(Ie, 21, () => s(h), (rt) => rt.id, (rt, We) => {
        var Fe = wx();
        let gt;
        var Wt = x(Fe), mt = D(Wt), Ut = p(Wt, 2), Rt = D(Ut, !0);
        k(Fe), G((_t) => {
          gt = Ke(Fe, 1, "files-tile", null, gt, { selected: s(T) === "trash:" + s(We).id }), J(Fe, "data-trash-item", s(We).id), J(Fe, "title", s(We).originalPath), J(mt, "src", _t), R(Rt, s(We).name);
        }, [() => Bi(s(We).name)]), M("click", Fe, () => {
          ke(s(We));
        }), N(rt, Fe);
      }), k(Ie), N(Se, Ie);
    }, we = (Se) => {
      var Ie = _x(), rt = x(Ie);
      zr(), k(Ie), G((We) => J(rt, "src", We), [() => o("trash")]), N(Se, Ie);
    };
    ie(V, (Se) => {
      s(h).length ? Se(ne) : Se(we, -1);
    }), N(O, H);
  }, Fn = (O) => {
    var H = dd();
    it(H, 21, () => s(te), (V) => V.key, (V, ne) => {
      var we = xx();
      let Se;
      var Ie = x(we), rt = x(Ie), We = (Rt) => {
        var _t = yx();
        G((cr) => J(_t, "src", cr), [() => i(s(ne).path)]), N(Rt, _t);
      }, Fe = (Rt) => {
        var _t = kx();
        G(() => J(_t, "src", s(A)[s(ne).key])), rr("error", _t, () => Pt(s(ne).key)), ho(_t), N(Rt, _t);
      }, gt = /* @__PURE__ */ pe(() => yn(s(ne)) && s(A)[s(ne).key] && !s(y)[s(ne).key]), Wt = (Rt) => {
        var _t = Sx();
        G((cr) => J(_t, "src", cr), [() => Bi(s(ne).name)]), N(Rt, _t);
      };
      ie(rt, (Rt) => {
        s(ne).kind === "dir" ? Rt(We) : s(gt) ? Rt(Fe, 1) : Rt(Wt, -1);
      }), k(Ie);
      var mt = p(Ie, 2), Ut = D(mt, !0);
      k(we), G((Rt) => {
        Se = Ke(we, 1, "files-tile", null, Se, { selected: s(ne).key === s(T) }), J(we, "data-files-entry", s(ne).path), J(we, "data-files-kind", s(ne).kind), J(we, "data-files-type", Rt), J(we, "title", s(ne).path), R(Ut, s(ne).name);
      }, [() => s(ne).kind === "dir" ? "folder" : Su(s(ne).name)]), M("click", we, () => {
        ee(s(ne));
      }), N(V, we);
    }), k(H), N(O, H);
  }, zi = (O) => {
    var H = Ax(), V = x(H), ne = p(V, 2), we = D(ne, !0);
    k(H), G((Se, Ie) => {
      J(V, "src", Se), R(we, Ie);
    }, [() => i(s(u)), () => s(S).trim() ? "No files match this search" : "This folder is empty"]), N(O, H);
  };
  ie(Ni, (O) => {
    s(f) === "network" ? O(to) : s(f) === "recent-locations" ? O(Po, 1) : s(g) ? O($e, 2) : s(b) ? O(tt, 3) : s(f) === "trash" ? O(Br, 4) : s(te).length ? O(Fn, 5) : O(zi, -1);
  }), k(Rn);
  var on = p(Rn, 2);
  let ro;
  var Mo = x(on), No = (O) => {
    var H = zx(), V = Ot(H), ne = x(V), we = (yt) => {
      var bt = Ix();
      G(($r) => J(bt, "src", $r), [() => i(s($).path)]), N(yt, bt);
    }, Se = (yt) => {
      var bt = Tx();
      G(() => {
        J(bt, "src", s(_)), J(bt, "alt", s($).name);
      }), rr("error", bt, () => Pt(s($).key)), ho(bt), N(yt, bt);
    }, Ie = /* @__PURE__ */ pe(() => yn(s($)) && s(_)), rt = (yt) => {
      var bt = Ox(), $r = Ot(bt), Li = p($r, 2), Ri = (ei) => {
        var Bn = Ex();
        N(ei, Bn);
      }, $o = /* @__PURE__ */ pe(() => yn(s($)) && s(y)[s($).key]);
      ie(Li, (ei) => {
        s($o) && ei(Ri);
      }), G((ei) => J($r, "src", ei), [() => Bi(s($).name)]), N(yt, bt);
    };
    ie(ne, (yt) => {
      s($).kind === "dir" ? yt(we) : s(Ie) ? yt(Se, 1) : yt(rt, -1);
    }), k(V);
    var We = p(V, 2), Fe = D(We, !0), gt = p(We, 2), Wt = D(gt, !0), mt = p(gt, 2), Ut = x(mt), Rt = p(x(Ut)), _t = D(Rt, !0);
    k(Ut);
    var cr = p(Ut, 2), an = (yt) => {
      var bt = Px(), $r = p(x(bt)), Li = D($r, !0);
      k(bt), G((Ri) => R(Li, Ri), [() => xc(s($).size) || "Empty"]), N(yt, bt);
    };
    ie(cr, (yt) => {
      s($).kind === "file" && yt(an);
    });
    var er = p(cr, 2), Hn = p(x(er)), jn = D(Hn, !0);
    k(er);
    var io = p(er, 2), oo = (yt) => {
      var bt = Mx(), $r = p(x(bt)), Li = D($r, !0);
      k(bt), G((Ri) => R(Li, Ri), [() => new Date(s($).updated).toLocaleDateString()]), N(yt, bt);
    };
    ie(io, (yt) => {
      s($).updated && yt(oo);
    }), k(mt);
    var ao = p(mt, 2), Di = x(ao), Ca = D(Di, !0), so = p(Di, 2), jo = (yt) => {
      var bt = Nx();
      M("click", bt, () => {
        Ne(s($));
      }), N(yt, bt);
    };
    ie(so, (yt) => {
      s($).kind === "file" && yt(jo);
    });
    var Bo = p(so, 2);
    k(ao), G((yt, bt) => {
      R(Fe, s($).name), R(Wt, s($).path), R(_t, yt), R(jn, s($).source === "workspace" ? "Workspace" : s($).backend === "opfs" ? "OPFS" : s($).backend === "indexeddb" ? "IndexedDB" : "Shared files"), R(Ca, bt);
    }, [() => s($).kind === "dir" ? "Folder" : kS(s($).name, s($).kind), () => s($).kind === "dir" ? "Open folder" : yn(s($)) ? "View image" : "Open in Text Editor"]), M("click", Di, () => {
      X();
    }), M("click", Bo, () => {
      L(s($));
    }), N(O, H);
  }, Ci = (O) => {
    var H = Cx(), V = Ot(H), ne = D(V), we = p(V, 2), Se = D(we, !0), Ie = p(we, 2), rt = D(Ie, !0), We = p(Ie, 2), Fe = x(We), gt = p(x(Fe)), Wt = D(gt, !0);
    k(Fe);
    var mt = p(Fe, 2), Ut = p(x(mt)), Rt = D(Ut, !0);
    k(mt), k(We);
    var _t = p(We, 2), cr = x(_t), an = p(cr, 2);
    k(_t), G((er, Hn, jn) => {
      J(ne, "src", er), R(Se, s(me).name), R(rt, s(me).originalPath), R(Wt, Hn), R(Rt, jn);
    }, [
      () => Bi(s(me).name),
      () => new Date(s(me).deletedAt).toLocaleString(),
      () => xc(s(me).content.length) || "Empty"
    ]), M("click", cr, () => {
      be(s(me));
    }), M("click", an, () => {
      Ce(s(me));
    }), N(O, H);
  }, il = (O) => {
    var H = Dx();
    N(O, H);
  };
  ie(Mo, (O) => {
    s($) ? O(No) : s(me) ? O(Ci, 1) : O(il, -1);
  }), k(on), k(Ln), k(Tr);
  var zo = p(Tr, 2), no = x(zo), Co = x(no), Do = (O) => {
    var H = un();
    G(() => R(H, `${s(h).length ?? ""} item${s(h).length === 1 ? "" : "s"} in Wastebin`)), N(O, H);
  }, Lo = (O) => {
    var H = un("Network information");
    N(O, H);
  }, Ma = (O) => {
    var H = un();
    G(() => R(H, `${s(m).length ?? ""} recent file${s(m).length === 1 ? "" : "s"}`)), N(O, H);
  }, Na = (O) => {
    var H = un();
    G(() => R(H, `${s(v).length ?? ""} recent location${s(v).length === 1 ? "" : "s"}`)), N(O, H);
  }, ol = (O) => {
    var H = un();
    G(() => R(H, `${s(te).length ?? ""} item${s(te).length === 1 ? "" : "s"} in ${s(u) ?? ""}`)), N(O, H);
  };
  ie(Co, (O) => {
    s(f) === "trash" ? O(Do) : s(f) === "network" ? O(Lo, 1) : s(f) === "recent-files" ? O(Ma, 2) : s(f) === "recent-locations" ? O(Na, 3) : O(ol, -1);
  }), k(no);
  var za = p(no, 2), Ro = D(za, !0);
  k(zo);
  var Fo = p(zo, 2), Ho = (O) => {
    var H = Lx(), V = x(H), ne = x(V), we = x(ne), Se = D(we, !0), Ie = p(we, 2);
    k(ne);
    var rt = p(ne, 2), We = D(rt), Fe = p(rt, 2), gt = x(Fe), Wt = D(gt, !0), mt = p(gt, 2);
    k(Fe), k(V), k(H), G(() => {
      J(V, "aria-label", s(E).entry.name), R(Se, s(E).entry.name), J(We, "src", s(E).url), J(We, "alt", s(E).entry.name), R(Wt, s(E).entry.path);
    }), M("click", H, (Ut) => {
      Ut.target === Ut.currentTarget && w(E, null);
    }), M("click", Ie, () => {
      w(E, null);
    }), rr("error", We, () => Pt(s(E).entry.key)), ho(We), M("click", mt, () => {
      s(E) && Ne(s(E).entry);
    }), N(O, H);
  };
  ie(Fo, (O) => {
    s(E) && O(Ho);
  }), k(vt), G((O) => {
    Zt.disabled = !s(oe), Ze.disabled = !s(Ee), Ke(Dr, 1, Sr(s(d) === "trash" ? "active" : "")), J(ct, "src", O), R(Tt, `Wastebin${s(h).length ? " (" + s(h).length + ")" : ""}`), R(Qn, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), ro = Ke(on, 1, "files-details", null, ro, { empty: !s($) && !s(me) }), R(Ro, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB");
  }, [() => o("trash")]), M("click", Zt, () => {
    pt(-1);
  }), M("click", Ze, () => {
    pt(1);
  }), M("click", at, () => {
    ve(s($)?.name);
  }), M("click", It, () => {
    Pe(Et, { activeId: "home" });
  }), M("click", Dr, () => {
    Ve({
      id: "trash",
      label: "Wastebin",
      icon: "trash",
      image: o("trash"),
      special: "trash"
    });
  }), N(e, vt), At();
}
Yt([
  "click",
  "change",
  "keydown"
]);
var Hx = /* @__PURE__ */ j("<em>•</em>"), jx = /* @__PURE__ */ j('<div class="editor-saveas"><span>Save as</span> <input type="text" data-editor-save-as-input="" aria-label="Save file path"/> <button type="button" class="editor-save" data-editor-save-as-confirm="">Save</button> <button type="button">Cancel</button></div>'), Bx = /* @__PURE__ */ j('<div class="editor-error" role="alert"> </div>'), $x = /* @__PURE__ */ j('<div class="editor-loading">Loading file…</div>'), Wx = /* @__PURE__ */ j('<textarea class="editor-textarea" data-editor-textarea="" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="Open a file from Files or start typing here."></textarea>'), Ux = /* @__PURE__ */ j('<div class="editor-app"><div class="editor-toolbar"><div class="editor-file"><span class="editor-file-icon"><img alt="" draggable="false"/></span> <span class="editor-file-copy"><b> <!></b> <small> </small></span></div> <div class="editor-actions"><button type="button" data-editor-new="" title="New file">New</button> <button type="button" data-editor-open-files="" title="Open a file in Files">Open…</button> <button type="button" data-editor-reload="" title="Reload file">Reload</button> <button type="button" data-editor-download="" title="Download file">Download</button> <button type="button" class="editor-save" data-editor-save=""> </button></div></div> <!> <!> <div class="editor-body"><!></div> <div class="editor-status"><span> </span> <span> </span></div></div>');
function qx(e, t) {
  xt(t, !0);
  let r = Xn(t, "controller", 7), n = /* @__PURE__ */ U("Untitled.txt"), i = /* @__PURE__ */ U(""), o = /* @__PURE__ */ U("terminal"), a = /* @__PURE__ */ U(void 0), l = /* @__PURE__ */ U(""), c = /* @__PURE__ */ U(""), u = /* @__PURE__ */ U(""), f = /* @__PURE__ */ U(!1), d = /* @__PURE__ */ U(!1), m = /* @__PURE__ */ U(""), h = /* @__PURE__ */ U(""), v = /* @__PURE__ */ U(!1), g = /* @__PURE__ */ U(""), b = /* @__PURE__ */ U(void 0), S = null, T = /* @__PURE__ */ U(1), A = /* @__PURE__ */ U(1);
  const y = /* @__PURE__ */ pe(() => s(c) !== s(u)), _ = /* @__PURE__ */ pe(() => s(c) ? s(c).split(`
`).length : 1), E = /* @__PURE__ */ pe(() => new TextEncoder().encode(s(c)).length);
  function I() {
    requestAnimationFrame(() => {
      try {
        s(b)?.focus();
      } catch {
      }
    });
  }
  function C() {
    w(n, "Untitled.txt"), w(i, ""), w(o, "terminal"), w(a, void 0), w(l, "text/plain"), w(c, ""), w(u, ""), w(m, ""), w(h, ""), w(v, !1), r().setWindowTitle(t.win.id, "Text Editor");
  }
  async function z(L) {
    if (!L) {
      S = null, C();
      return;
    }
    S = L.id ?? null, w(f, !0), w(m, ""), w(h, ""), w(v, !1);
    try {
      const X = typeof L.content == "string" ? L.content : await So(r(), {
        key: "",
        name: L.name,
        kind: "file",
        path: L.path,
        source: L.source,
        backend: L.source,
        workspaceId: L.workspaceId,
        mime: L.mime
      });
      w(n, L.name, !0), w(i, L.path, !0), w(o, L.source, !0), w(a, L.workspaceId, !0), w(l, L.mime || St(L.name), !0), w(c, X, !0), w(u, X, !0), r().setWindowTitle(t.win.id, L.name + " — Text Editor"), w(h, "Opened " + L.path), I();
    } catch (X) {
      w(n, L.name, !0), w(i, L.path, !0), w(o, L.source, !0), w(a, L.workspaceId, !0), w(l, L.mime || St(L.name), !0), w(c, ""), w(u, ""), w(m, X instanceof Error ? X.message : String(X), !0), r().setWindowTitle(t.win.id, L.name + " — Text Editor");
    } finally {
      w(f, !1);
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
  async function q() {
    if (!s(d)) {
      if (!s(i)) {
        le();
        return;
      }
      w(d, !0), w(m, "");
      try {
        const L = await Qi(r(), {
          path: s(i),
          source: s(o),
          workspaceId: s(a),
          mime: s(l)
        }, s(c));
        w(u, s(c), !0), w(h, "Saved · " + s(i) + " · " + L.backend.toUpperCase()), W();
      } catch (L) {
        w(m, L instanceof Error ? L.message : String(L), !0);
      } finally {
        w(d, !1);
      }
    }
  }
  function le() {
    w(g, s(i) || "/home/hummingbird/Workspace/" + (s(n) || "Untitled.txt"), !0), w(v, !0);
  }
  async function re() {
    const L = dt(s(g));
    if (!L || L === "/") {
      w(m, "Enter a full file path.");
      return;
    }
    w(d, !0), w(m, "");
    try {
      const X = L.slice(L.lastIndexOf("/") + 1) || "Untitled.txt";
      let be, Ce;
      if (Si(L) === "/home/hummingbird/Workspace") {
        const ot = r().files.find((vt) => vt.name === X);
        if (ot)
          await r().saveWorkspaceFile({
            id: ot.id,
            name: X,
            content: s(c),
            mime: St(X)
          }), be = "workspace", Ce = ot.id;
        else {
          const vt = await $p(r(), L, s(c));
          be = vt.source, Ce = vt.workspaceId;
        }
      } else
        be = (await Qi(r(), { path: L }, s(c))).backend === "terminal" ? "terminal" : "vfs", Ce = void 0;
      w(n, X, !0), w(i, L, !0), w(o, be, !0), w(a, Ce, !0), w(l, St(X), !0), w(u, s(c), !0), w(v, !1), w(h, "Saved · " + L), r().setWindowTitle(t.win.id, X + " — Text Editor"), W();
    } catch (X) {
      w(m, X instanceof Error ? X.message : String(X), !0);
    } finally {
      w(d, !1);
    }
  }
  async function Z() {
    s(y) && !await r().confirm({
      title: "Discard changes?",
      message: "Unsaved changes in " + s(n) + " will be lost.",
      confirmLabel: "Discard",
      danger: !0
    }) || (C(), I());
  }
  async function ge() {
    s(i) && (s(y) && !await r().confirm({
      title: "Reload file?",
      message: "Unsaved changes in " + s(n) + " will be lost.",
      confirmLabel: "Reload",
      danger: !0
    }) || await z({
      name: s(n),
      path: s(i),
      source: s(o),
      workspaceId: s(a),
      mime: s(l)
    }));
  }
  function ce() {
    r().openFilesAt(s(i) ? Si(s(i)) : Et, s(n));
  }
  function Te() {
    r().downloadBlob(s(n), new Blob([s(c)], { type: s(l) || St(s(n)) }));
  }
  function Me() {
    if (!s(b)) return;
    const L = s(c).slice(0, s(b).selectionStart || 0).split(`
`);
    w(T, L.length, !0), w(A, (L[L.length - 1]?.length || 0) + 1);
  }
  function ze(L) {
    if ((L.ctrlKey || L.metaKey) && !L.altKey && (L.key === "s" || L.key === "S")) {
      L.preventDefault(), q();
      return;
    }
    if (L.key === "Tab" && !L.shiftKey && !L.ctrlKey && !L.metaKey && !L.altKey) {
      if (L.preventDefault(), !s(b)) return;
      const X = s(b).selectionStart ?? s(c).length, be = s(b).selectionEnd ?? s(c).length;
      w(c, s(c).slice(0, X) + "  " + s(c).slice(be)), requestAnimationFrame(() => {
        s(b) && (s(b).selectionStart = s(b).selectionEnd = X + 2, Me());
      });
    }
  }
  Ar(() => {
    z(r().editorRequest);
  }), ir(() => {
    const L = r().editorRequest;
    L && (L.id ?? null) !== S && z(L);
  });
  var $ = Ux(), me = x($), te = x(me), oe = x(te), Ee = D(oe), fe = p(oe, 2), xe = x(fe), Oe = x(xe, !0), Re = p(Oe), Le = (L) => {
    var X = Hx();
    N(L, X);
  };
  ie(Re, (L) => {
    s(y) && L(Le);
  }), k(xe);
  var qe = p(xe, 2), ft = D(qe, !0);
  k(fe), k(te);
  var Be = p(te, 2), st = x(Be), Lt = p(st, 2), Pt = p(Lt, 2), Nt = p(Pt, 2), he = p(Nt, 2), ve = D(he, !0);
  k(Be), k(me);
  var Pe = p(me, 2), pt = (L) => {
    var X = jx(), be = p(x(X), 2);
    Ue(be);
    var Ce = p(be, 2), ot = p(Ce, 2);
    k(X), G(() => Ce.disabled = s(d)), M("keydown", be, (vt) => {
      vt.key === "Enter" && (vt.preventDefault(), re()), vt.key === "Escape" && w(v, !1);
    }), mr(be, () => s(g), (vt) => w(g, vt)), M("click", Ce, () => {
      re();
    }), M("click", ot, () => {
      w(v, !1), w(m, "");
    }), N(L, X);
  };
  ie(Pe, (L) => {
    s(v) && L(pt);
  });
  var lt = p(Pe, 2), Ve = (L) => {
    var X = Bx(), be = D(X, !0);
    G(() => R(be, s(m))), N(L, X);
  };
  ie(lt, (L) => {
    s(m) && L(Ve);
  });
  var B = p(lt, 2), ee = x(B), ke = (L) => {
    var X = $x();
    N(L, X);
  }, Qe = (L) => {
    var X = Wx();
    Tg(X), wt(X, (be) => w(b, be), () => s(b)), G(() => J(X, "aria-label", "Editing " + s(n))), M("keydown", X, ze), M("keyup", X, Me), M("click", X, Me), M("input", X, Me), mr(X, () => s(c), (be) => w(c, be)), N(L, X);
  };
  ie(ee, (L) => {
    s(f) ? L(ke) : L(Qe, -1);
  }), k(B);
  var P = p(B, 2), Q = x(P), _e = D(Q, !0), se = p(Q, 2), Ne = D(se);
  k(P), k($), G((L, X) => {
    J(Ee, "src", L), R(Oe, s(n)), R(ft, s(i) || "Not saved yet"), Pt.disabled = !s(i) || s(f), he.disabled = s(d) || s(f), R(ve, s(d) ? "Saving…" : "Save"), R(_e, s(h) || (s(y) ? "Unsaved changes" : s(i) ? "Ready" : "Start typing or open a file")), R(Ne, `${s(_) ?? ""} lines · Ln ${s(T) ?? ""}, Col ${s(A) ?? ""} · ${X ?? ""}${s(l) ? " · " + s(l) : ""}`);
  }, [() => Bi(s(n) || "Untitled.txt"), () => xc(s(E)) || "0 B"]), M("click", st, () => {
    Z();
  }), M("click", Lt, ce), M("click", Pt, () => {
    ge();
  }), M("click", Nt, Te), M("click", he, () => {
    q();
  }), N(e, $), At();
}
Yt([
  "click",
  "keydown",
  "keyup",
  "input"
]);
var Zx = /* @__PURE__ */ j('<button type="button"> </button>'), Gx = /* @__PURE__ */ j('<div class="calculator-app"><input class="calculator-display" id="calc-display" readonly=""/> <div class="calculator-keys"></div></div>');
function Vx(e, t) {
  xt(t, !0);
  let r = /* @__PURE__ */ U("");
  const n = /* @__PURE__ */ pe(() => s(r) || "0");
  function i(m) {
    if (!/^[\d\s()+\-*/%.]+$/.test(m)) throw new Error("Invalid input");
    const h = m.match(/(?:\d+\.?\d*|\.\d+)|[()+\-*/%]/g);
    if (!h || h.join("") !== m.replace(/\s+/g, "")) throw new Error("Invalid input");
    const v = [], g = [], b = {
      "+": 1,
      "-": 1,
      "*": 2,
      "/": 2,
      "%": 2,
      neg: 3
    };
    let S = "start";
    const T = () => {
      const A = g.pop();
      if (A === "neg") {
        v.push(-v.pop());
        return;
      }
      const y = v.pop(), _ = v.pop();
      if (_ === void 0 || y === void 0) throw new Error("Incomplete expression");
      v.push(A === "+" ? _ + y : A === "-" ? _ - y : A === "*" ? _ * y : A === "/" ? _ / y : _ % y);
    };
    for (const A of h) if (/^\d/.test(A) || /^\.\d/.test(A))
      v.push(Number(A)), S = "value";
    else if (A === "(")
      g.push(A), S = "open";
    else if (A === ")") {
      for (; g.length && g.at(-1) !== "("; ) T();
      if (g.pop() !== "(") throw new Error("Mismatched parentheses");
      S = "value";
    } else {
      let y = A;
      if (y === "-" && [
        "start",
        "operator",
        "open"
      ].includes(S) && (y = "neg"), y !== "neg") for (; g.length && g.at(-1) !== "(" && (b[g.at(-1)] || 0) >= (b[y] || 0); ) T();
      g.push(y), S = "operator";
    }
    for (; g.length; ) {
      if (g.at(-1) === "(") throw new Error("Mismatched parentheses");
      T();
    }
    if (v.length !== 1 || !Number.isFinite(v[0])) throw new Error("Cannot calculate");
    return Number(v[0].toPrecision(11)).toString();
  }
  function o(m) {
    if (m === "C") w(r, "");
    else if (m === "⌫") w(r, s(r).slice(0, -1), !0);
    else if (m === "=") try {
      w(r, i(s(r)), !0);
    } catch {
      l();
    }
    else m === "±" ? w(r, s(r).startsWith("-") ? s(r).slice(1) : "-" + s(r), !0) : w(r, s(r) + ({
      "÷": "/",
      "×": "*",
      "−": "-"
    }[m] || m));
  }
  let a = /* @__PURE__ */ U("");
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
  var u = Gx(), f = x(u);
  Ue(f);
  var d = p(f, 2);
  it(d, 21, () => c, (m) => m[0], (m, h) => {
    var v = Zx(), g = D(v, !0);
    G(() => {
      Ke(v, 1, Sr(s(h)[1])), J(v, "data-calc", s(h)[0]), R(g, s(h)[0]);
    }), M("click", v, () => o(s(h)[0])), N(m, v);
  }), k(d), k(u), G(() => $n(f, s(a) || s(n))), N(e, u), At();
}
Yt(["click"]);
function ha(e) {
  return new URL(e, document.baseURI).href;
}
var Ja = null, Ya = null;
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
function Kx(e) {
  return new Promise((t) => {
    if (document.querySelector(`link[data-humming-asset="${e}"]`)) {
      t();
      return;
    }
    const r = document.createElement("link");
    r.rel = "stylesheet", r.href = e, r.dataset.hummingAsset = e, r.onload = () => t(), r.onerror = () => t(), document.head.append(r);
  });
}
function Jx() {
  return Ja || (Ja = (async () => {
    const e = Kx(ha("./assets/xterm/xterm.css"));
    if (await Tc(ha("./assets/xterm/xterm.js")), await Tc(ha("./assets/xterm/addon-fit.js")), await e, !window.Terminal) throw new Error("The terminal emulator did not load.");
  })().catch((e) => {
    throw Ja = null, e;
  })), Ja;
}
function Gp() {
  return Ya || (Ya = Tc(ha("./assets/nano/nano.js")).then(() => {
    if (!window.createNanoModule) throw new Error("The GNU nano module did not load.");
  }).catch((e) => {
    throw Ya = null, e;
  })), Ya;
}
var En = null;
async function Yx() {
  return await Gp(), window.createNanoModule({
    nanoHooks: {
      readByte: () => En ? En.readByte() : Promise.resolve(-1),
      readPending: () => En ? En.readPending() : -1,
      write: (e, t) => En?.write(e, t)
    },
    locateFile: (e) => ha("./assets/nano/" + e)
  });
}
async function Xx(e) {
  const { shell: t, mount: r, onExit: n } = e;
  await Promise.all([Jx(), Gp()]);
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
  const f = await Yx(), d = await t.nanoMirror(), m = t.nanoSyncRoots(), h = new Set(d.directories);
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
  let v = e.cwd || "/home/hummingbird";
  try {
    f.FS.chdir(v);
  } catch {
    v = "/home/hummingbird";
    try {
      f.FS.chdir(v);
    } catch {
    }
  }
  f.TTY?.default_tty_ops && (f.TTY.default_tty_ops.ioctl_tiocgwinsz = () => [l.rows, l.cols]);
  const g = [], b = [];
  let S = !1, T = !1, A = !1, y = null, _ = null;
  const E = new TextDecoder("utf-8"), I = new TextEncoder(), C = { dispose() {
  } }, z = { dispose() {
  } }, W = typeof ResizeObserver < "u" ? new ResizeObserver(() => le()) : null;
  let q = 0;
  function le() {
    S || (q && cancelAnimationFrame(q), q = requestAnimationFrame(() => {
      q = 0, u();
    }));
  }
  function re($) {
    if (!S)
      for (const me of I.encode($)) b.length ? b.shift()(me) : g.push(me);
  }
  function Z() {
    b.length && b.shift()(-2);
  }
  const ge = {
    readByte() {
      return g.length ? Promise.resolve(g.shift()) : S ? Promise.resolve(-1) : new Promise(($) => b.push($));
    },
    readPending() {
      return g.length ? g.shift() : -1;
    },
    write($, me) {
      const te = E.decode(me, { stream: !0 });
      te && (te.includes("\x1B[?1049h") && (A = !0), l.write(te), A && te.includes("\x1B[?1049l") && !y && !S && (y = setTimeout(() => {
        Te(0, "");
      }, 60)));
    }
  };
  En = ge, C.dispose = l.onData(($) => re($)).dispose, z.dispose = l.onResize(() => {
    if (!(!T || S)) {
      try {
        f._nano_send_winch?.();
      } catch {
      }
      Z();
    }
  }).dispose, W && W.observe(r);
  async function ce() {
    const $ = [], me = [], te = /* @__PURE__ */ new Set(), oe = /* @__PURE__ */ new Map(), Ee = (fe) => {
      let xe = [];
      try {
        xe = f.FS.readdir(fe);
      } catch {
        return;
      }
      for (const Oe of xe) {
        if (Oe === "." || Oe === "..") continue;
        const Re = fe === "/" ? "/" + Oe : fe + "/" + Oe;
        let Le;
        try {
          Le = f.FS.stat(Re);
        } catch {
          continue;
        }
        if (f.FS.isDir(Le.mode))
          te.has(Re) || (te.add(Re), Ee(Re));
        else try {
          const qe = f.FS.readFile(Re, { encoding: "utf8" });
          typeof qe == "string" && oe.set(Re, qe);
        } catch {
        }
      }
    };
    for (const fe of m) try {
      f.FS.isDir(f.FS.stat(fe).mode) && Ee(fe);
    } catch {
    }
    for (const fe of te)
      h.has(fe) || fe === "/home/hummingbird" || fe === "/home/hummingbird/Workspace" || fe === "/tmp" || await t.nanoMakeDir(fe);
    for (const [fe, xe] of oe)
      if (!(fe.endsWith(".swp") || /\/\.[^/]+\.swp$/.test(fe)) && !(Object.prototype.hasOwnProperty.call(d.files, fe) && d.files[fe] === xe))
        try {
          await t.nanoWrite(fe, xe), $.push(fe);
        } catch {
        }
    for (const fe of Object.keys(d.files))
      if (!oe.has(fe) && m.some((xe) => fe === xe || fe.startsWith(xe + "/")))
        try {
          await t.nanoDelete(fe), me.push(fe);
        } catch {
        }
    return {
      changed: $,
      removed: me
    };
  }
  async function Te($, me) {
    if (S) return;
    S = !0, T = !1, y && clearTimeout(y), _ && clearTimeout(_), q && cancelAnimationFrame(q), W?.disconnect();
    try {
      C.dispose();
    } catch {
    }
    try {
      z.dispose();
    } catch {
    }
    for (const oe of b.splice(0)) oe(-1);
    En === ge && (En = null);
    let te = [];
    try {
      const oe = await ce();
      te = [...oe.changed, ...oe.removed];
    } catch {
    }
    try {
      l.write(`\r
`);
    } catch {
    }
    await new Promise((oe) => setTimeout(oe, 30));
    try {
      l.dispose();
    } catch {
    }
    n({
      exitCode: $,
      message: me,
      changed: te
    });
  }
  try {
    l.focus();
  } catch {
  }
  const Me = t.nanoResolveArgs(e.args);
  T = !0;
  try {
    f.callMain(Me);
  } catch ($) {
    return await Te(1, $ instanceof Error ? $.message : String($)), {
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
    S || ze() || Te(1, A ? "" : "GNU nano exited before the interface opened.");
  }, 1200);
  function ze() {
    return A ? !0 : b.length > 0 || g.length > 0;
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
        re($);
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
        for (const $ of b.splice(0)) $(-1);
        En === ge && (En = null), W?.disconnect(), ce().catch(() => {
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
var Qx = /* @__PURE__ */ j(`<style>.os-root .os-window .console-app .terminal-floating-cursor {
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
    }</style>`), e2 = /* @__PURE__ */ j('<p class="terminal-banner">HummingOS terminal</p>'), t2 = /* @__PURE__ */ j('<p class="console-boot"> </p>'), r2 = /* @__PURE__ */ j('<div class="terminal-command-line"><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <span class="terminal-command-text"> </span></div>'), n2 = /* @__PURE__ */ j("<pre> </pre>"), i2 = /* @__PURE__ */ j('<div class="console-output" id="console-output" role="log" aria-label="Terminal scrollback"><!> <!> <!> <form><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <input id="console-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"/></form></div>'), o2 = /* @__PURE__ */ j('<div class="console-nano-loading" role="status">Starting GNU nano…</div>'), a2 = /* @__PURE__ */ j('<div class="console-nano-shell" data-console-nano="true"><!> <div class="console-nano-terminal"></div></div>'), s2 = /* @__PURE__ */ j('<div class="console-app" role="application" aria-label="Console"><!> <div class="terminal-context-menu" id="terminal-context-menu" role="menu" tabindex="-1"><button type="button" data-terminal-action="copy" role="menuitem">Copy selected text</button> <button type="button" data-terminal-action="paste" role="menuitem">Paste</button> <button type="button" data-terminal-action="select-all" role="menuitem">Select all</button> <div class="terminal-context-divider"></div> <button type="button" data-terminal-action="clear" role="menuitem">Clear scrollback</button> <button type="button" data-terminal-action="reset" role="menuitem">Reset terminal</button></div> <span aria-hidden="true"></span></div>');
function l2(e, t) {
  xt(t, !0);
  const r = cS(t.api), n = Ti(() => Array.isArray(t.api.bootLog) ? t.api.bootLog : []);
  let i = /* @__PURE__ */ U(He([])), o = /* @__PURE__ */ U(!0), a = /* @__PURE__ */ U(!0), l = /* @__PURE__ */ U(!1), c = /* @__PURE__ */ U(""), u = /* @__PURE__ */ U(He(r.promptPath())), f = /* @__PURE__ */ U(!1), d = /* @__PURE__ */ U(0), m = /* @__PURE__ */ U(0), h = /* @__PURE__ */ U(!1), v = /* @__PURE__ */ U(null), g = /* @__PURE__ */ U(!1), b = /* @__PURE__ */ U(""), S = null, T, A, y, _, E, I, C = 0, z = !1;
  function W() {
    y && (y.scrollTop = y.scrollHeight);
  }
  function q() {
    w(f, !1);
  }
  function le(B, ee) {
    if (!I || !A) return;
    const ke = 7, Qe = 2;
    I.style.left = Math.max(0, Math.min(Math.max(0, A.clientWidth - ke - 1), B)) + "px", I.style.top = Math.max(0, Math.min(Math.max(0, A.clientHeight - Qe), ee)) + "px", w(h, !0);
  }
  function re() {
    const B = _;
    if (!B?.isConnected || !A) {
      w(h, !1);
      return;
    }
    if (document.activeElement !== B) {
      w(h, !1);
      return;
    }
    const ee = document.createElement("canvas").getContext("2d");
    if (!ee) return;
    const ke = getComputedStyle(B);
    ee.font = `${ke.fontStyle} ${ke.fontWeight} ${ke.fontSize} ${ke.fontFamily}`;
    const Qe = B.getBoundingClientRect(), P = A.getBoundingClientRect(), Q = B.selectionStart ?? B.value.length, _e = B.value.slice(0, Q), se = parseFloat(ke.paddingLeft) || 0, Ne = parseFloat(ke.fontSize) || 13;
    le(Qe.left - P.left + se + ee.measureText(_e).width - B.scrollLeft, Qe.top - P.top + Qe.height - Math.max(3, Math.round(Ne * 0.28)));
  }
  function Z() {
    const B = _;
    if (!B || B.disabled || s(v)) return;
    B.focus({ preventScroll: !0 });
    const ee = B.value.length;
    try {
      B.setSelectionRange(ee, ee);
    } catch {
    }
    requestAnimationFrame(() => {
      z || re();
    });
  }
  function ge(B) {
    B.length && w(i, [...s(i), ...B], !0);
  }
  async function ce(B) {
    if (B.preventDefault(), s(l) || z) return;
    q();
    const ee = s(c).trim();
    if (!ee) {
      w(c, ""), await kr(), W(), Z();
      return;
    }
    const ke = r.promptPath();
    w(l, !0);
    let Qe;
    try {
      Qe = await r.submit(ee);
    } catch (P) {
      if (z) return;
      w(l, !1), C += 1, ge([{
        id: -C,
        kind: "error",
        text: P instanceof Error ? P.message : String(P)
      }]), w(u, r.promptPath(), !0), w(c, ""), await kr(), W(), Z();
      return;
    }
    if (!z) {
      if (Qe.run?.kind === "nano") {
        C += 1, ge([{
          id: -C,
          kind: "command",
          text: ee,
          promptPath: ke
        }]), w(u, r.promptPath(), !0), w(c, ""), w(l, !1), w(h, !1), q(), w(v, {
          args: Qe.run.args,
          cwd: Qe.run.cwd
        }, !0), w(g, !0), w(b, ""), await kr(), W(), await Te();
        return;
      }
      Qe.clear ? (w(i, [], !0), w(o, !!Qe.showBanner, !0), w(a, !1)) : (C += 1, ge([{
        id: -C,
        kind: "command",
        text: ee,
        promptPath: ke
      }, ...Qe.entries])), w(u, r.promptPath(), !0), w(c, ""), w(l, !1), await kr(), W(), Z();
    }
  }
  async function Te() {
    const B = s(v);
    if (!(!B || !T))
      try {
        S && (S.kill(), S = null);
        const ee = await Xx({
          shell: r,
          args: B.args,
          cwd: B.cwd,
          mount: T,
          onExit: (ke) => {
            Me(ke);
          }
        });
        if (z || !s(v) || B !== s(v)) {
          ee.kill();
          return;
        }
        S = ee, w(g, !1), ee.focus();
      } catch (ee) {
        w(g, !1), S = null, await Me({
          exitCode: 1,
          message: ee instanceof Error ? ee.message : String(ee),
          changed: []
        });
      }
  }
  async function Me(B) {
    if (S = null, w(v, null), w(g, !1), z) return;
    const ee = B.changed.length ? " · " + B.changed.length + " file" + (B.changed.length === 1 ? "" : "s") + " saved" : "", ke = B.message ? B.message : "GNU nano closed" + ee;
    ge([{
      id: -++C,
      kind: B.exitCode ? "error" : "muted",
      text: ke
    }]), w(u, r.promptPath(), !0), await kr(), W(), Z();
  }
  async function ze(B) {
    if (requestAnimationFrame(() => {
      z || re();
    }), B.key === "ArrowUp") {
      const ee = r.historyUp();
      if (ee !== null) {
        B.preventDefault(), w(c, ee, !0), await kr();
        const ke = s(c).length;
        try {
          _.setSelectionRange(ke, ke);
        } catch {
        }
        requestAnimationFrame(() => re());
      }
    } else if (B.key === "ArrowDown") {
      const ee = r.historyDown();
      if (ee !== null) {
        B.preventDefault(), w(c, ee, !0), await kr();
        const ke = s(c).length;
        try {
          _.setSelectionRange(ke, ke);
        } catch {
        }
        requestAnimationFrame(() => re());
      }
    } else if (B.key === "Tab") {
      B.preventDefault();
      const ee = _?.selectionStart ?? s(c).length, ke = r.complete(s(c), ee);
      ke.printed && ge([{
        id: -++C,
        kind: "muted",
        text: ke.printed
      }]), w(c, ke.value, !0), await kr();
      try {
        _.setSelectionRange(ke.cursor, ke.cursor);
      } catch {
      }
      W(), re();
    } else (B.ctrlKey || B.metaKey) && B.key.toLowerCase() === "l" ? (B.preventDefault(), w(i, [], !0), w(o, !1), w(a, !1), await kr(), W(), Z()) : B.key === "Escape" && q();
  }
  function $(B) {
    B.key === "Escape" && q();
  }
  async function me(B) {
    if (E?.contains(B.target)) return;
    if (s(v)) {
      if (B.target?.closest(".terminal-context-menu")) return;
      S?.focus();
      return;
    }
    const ee = _;
    if (!(!ee || ee.disabled)) {
      if (B.target === ee) {
        ee.focus({ preventScroll: !0 }), requestAnimationFrame(() => re());
        return;
      }
      window.getSelection()?.toString() || Z();
    }
  }
  function te(B) {
    if (s(f) && E && !E.contains(B.target) && q(), B.button !== 0 || s(v)) return;
    const ee = B.target;
    !ee || E?.contains(ee) || ee === _ && requestAnimationFrame(() => {
      z || re();
    });
  }
  function oe() {
    re();
  }
  function Ee(B) {
    B.target === _ && re();
  }
  function fe(B) {
    B.target === _ && re();
  }
  function xe(B) {
    const ee = B.relatedTarget;
    ee && A?.contains(ee) || w(h, !1);
  }
  function Oe() {
    document.activeElement === _ && requestAnimationFrame(() => {
      z || re();
    });
  }
  function Re() {
    document.activeElement === _ && requestAnimationFrame(() => {
      z || re();
    });
  }
  function Le() {
    if (z || s(v)) return;
    const B = _;
    !B || B.disabled || (document.activeElement === B || document.activeElement === document.body ? Z() : requestAnimationFrame(() => {
      z || re();
    }));
  }
  function qe() {
    w(h, !1);
  }
  function ft(B) {
    if (B.preventDefault(), !A) return;
    const ee = A.getBoundingClientRect();
    w(d, Math.max(4, Math.min(ee.width - 196, B.clientX - ee.left)), !0), w(m, Math.max(4, Math.min(ee.height - 214, B.clientY - ee.top)), !0), w(f, !0);
  }
  async function Be() {
    let B = (s(v) && S ? S.getSelection() : "") || window.getSelection()?.toString() || "";
    const ee = _;
    if (!B && ee && ee.selectionStart !== ee.selectionEnd && (B = ee.value.slice(ee.selectionStart ?? 0, ee.selectionEnd ?? 0)), !B) {
      t.api.showToast("Select terminal text to copy.");
      return;
    }
    try {
      await navigator.clipboard.writeText(B), t.api.showToast("Copied selected text.");
    } catch {
      const ke = document.createElement("textarea");
      ke.value = B, document.body.append(ke), ke.select();
      try {
        document.execCommand("copy"), t.api.showToast("Copied selected text.");
      } catch {
        t.api.showToast("Clipboard access was blocked.");
      }
      ke.remove();
    }
  }
  async function st() {
    const B = _;
    if (!(!s(v) && !B))
      try {
        const ee = await navigator.clipboard.readText();
        if (s(v) && S) {
          S.focus(), S.paste(ee);
          return;
        }
        if (!B) return;
        B.focus();
        const ke = B.selectionStart ?? B.value.length, Qe = B.selectionEnd ?? B.value.length;
        B.setRangeText(ee, ke, Qe, "end"), w(c, B.value, !0), requestAnimationFrame(() => re());
      } catch {
        t.api.showToast("Clipboard access was blocked. Use Ctrl+V in the prompt.");
      }
  }
  function Lt() {
    if (!y) return;
    const B = document.createRange();
    B.selectNodeContents(y);
    const ee = window.getSelection();
    ee && (ee.removeAllRanges(), ee.addRange(B));
  }
  async function Pt(B) {
    q(), !(s(v) && (B === "clear" || B === "reset" || B === "select-all")) && (B === "copy" ? await Be() : B === "paste" ? await st() : B === "select-all" ? Lt() : B === "clear" ? (w(i, [], !0), w(o, !1), w(a, !1)) : B === "reset" && (w(i, [], !0), w(a, !1), w(o, !0), await kr(), W(), Z()), (B === "copy" || B === "paste" || B === "select-all") && (await kr(), re()));
  }
  function Nt(B) {
    const ee = B.target.closest("[data-terminal-action]");
    ee?.dataset.terminalAction && Pt(ee.dataset.terminalAction);
  }
  Ar(() => {
    const B = () => {
      _ === document.activeElement && re();
    }, ee = () => {
      _ === document.activeElement && re();
    };
    return window.addEventListener("resize", B), window.addEventListener("focus", Le), window.addEventListener("blur", qe), document.addEventListener("selectionchange", Oe), _?.addEventListener("scroll", ee, { passive: !0 }), W(), Z(), () => {
      z = !0, S && (S.kill(), S = null), window.removeEventListener("resize", B), window.removeEventListener("focus", Le), window.removeEventListener("blur", qe), document.removeEventListener("selectionchange", Oe), _?.removeEventListener("scroll", ee);
    };
  });
  var he = s2();
  Sh("sg1c37", (B) => {
    var ee = Qx();
    N(B, ee);
  });
  var ve = x(he), Pe = (B) => {
    var ee = i2(), ke = x(ee), Qe = (Ce) => {
      var ot = e2();
      N(Ce, ot);
    };
    ie(ke, (Ce) => {
      s(o) && Ce(Qe);
    });
    var P = p(ke, 2), Q = (Ce) => {
      var ot = Yr(), vt = Ot(ot);
      it(vt, 17, () => n, bo, (vr, Ir) => {
        var Zt = t2(), Ze = D(Zt, !0);
        G((et) => R(Ze, et), [() => sS(s(Ir))]), N(vr, Zt);
      }), N(Ce, ot);
    };
    ie(P, (Ce) => {
      s(a) && Ce(Q);
    });
    var _e = p(P, 2);
    it(_e, 17, () => s(i), (Ce) => Ce.id, (Ce, ot) => {
      var vt = Yr(), vr = Ot(vt), Ir = (Ze) => {
        var et = r2(), zt = x(et), gr = p(x(zt), 2), or = D(gr, !0);
        zr(), k(zt);
        var ar = p(zt, 2), Ct = D(ar, !0);
        k(et), G(() => {
          R(or, s(ot).promptPath), R(Ct, s(ot).text);
        }), N(Ze, et);
      }, Zt = (Ze) => {
        var et = n2(), zt = D(et, !0);
        G(() => {
          Ke(et, 1, "terminal-result" + (s(ot).kind === "error" ? " terminal-error" : s(ot).kind === "muted" ? " terminal-muted" : s(ot).kind === "hummingfetch" ? " hummingfetch-output" : "")), R(zt, s(ot).text);
        }), N(Ze, et);
      };
      ie(vr, (Ze) => {
        s(ot).kind === "command" ? Ze(Ir) : Ze(Zt, -1);
      }), N(Ce, vt);
    });
    var se = p(_e, 2), Ne = x(se), L = p(x(Ne), 2), X = D(L, !0);
    zr(), k(Ne);
    var be = p(Ne, 2);
    Ue(be), wt(be, (Ce) => _ = Ce, () => _), k(se), k(ee), wt(ee, (Ce) => y = Ce, () => y), G(() => {
      Ke(se, 1, Sr(s(l) ? "console-form terminal-submitted-line" : "console-form")), R(X, s(u)), be.disabled = s(l), Ke(be, 1, Sr(s(l) ? "terminal-submitted-input" : void 0));
    }), rr("scroll", ee, Re), rr("submit", se, ce), M("keydown", be, ze), rr("select", be, oe), mr(be, () => s(c), (Ce) => w(c, Ce)), N(B, ee);
  }, pt = (B) => {
    var ee = a2(), ke = x(ee), Qe = (Q) => {
      var _e = o2();
      N(Q, _e);
    };
    ie(ke, (Q) => {
      s(g) && Q(Qe);
    });
    var P = p(ke, 2);
    wt(P, (Q) => T = Q, () => T), k(ee), N(B, ee);
  };
  ie(ve, (B) => {
    s(v) ? B(pt, -1) : B(Pe);
  });
  var lt = p(ve, 2);
  wt(lt, (B) => E = B, () => E);
  var Ve = p(lt, 2);
  wt(Ve, (B) => I = B, () => I), k(he), wt(he, (B) => A = B, () => A), G(() => {
    J(lt, "hidden", !s(f)), Jn(lt, `left:${s(d) ?? ""}px;top:${s(m) ?? ""}px`), Ke(Ve, 1, Sr(s(h) ? "terminal-floating-cursor is-visible" : "terminal-floating-cursor"));
  }), M("contextmenu", he, ft), M("click", he, me), M("pointerdown", he, te), M("keydown", he, $), M("input", he, oe), M("keyup", he, Ee), M("focusin", he, fe), M("focusout", he, xe), M("click", lt, Nt), M("keydown", lt, $), N(e, he), At();
}
Yt([
  "contextmenu",
  "click",
  "pointerdown",
  "keydown",
  "input",
  "keyup",
  "focusin",
  "focusout"
]);
var Wl = /* @__PURE__ */ new Map(), c2 = /* @__PURE__ */ j('<button type="button"> </button>'), u2 = /* @__PURE__ */ j('<img alt=""/>'), f2 = /* @__PURE__ */ j('<button type="button" class="settings-picture-button">Remove picture</button>'), d2 = /* @__PURE__ */ j('<p class="settings-avatar-error" role="alert"> </p>'), h2 = /* @__PURE__ */ j("<option> </option>"), p2 = /* @__PURE__ */ j('<button type="button"><i></i> </button>'), m2 = /* @__PURE__ */ j('<label class="setting-range"><span><b>Monochrome icon color</b></span> <input id="monochrome-icon-color" type="color"/> <output> </output></label>'), v2 = /* @__PURE__ */ j('<img class="wall-swatch" alt="" loading="lazy" decoding="async"/>'), g2 = /* @__PURE__ */ j('<span class="wall-swatch wall-swatch-flurry" aria-hidden="true"></span>'), b2 = /* @__PURE__ */ j('<button type="button"><!> <b> </b></button>'), w2 = /* @__PURE__ */ j('<div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small> <button type="button" class="settings-link">Refresh</button></div>'), _2 = /* @__PURE__ */ j('<span class="settings-app-icon"><!></span>'), y2 = /* @__PURE__ */ j('<label><input type="checkbox"/> <span> </span></label>'), k2 = /* @__PURE__ */ j('<div class="settings-app-perms"></div>'), S2 = /* @__PURE__ */ j('<p class="settings-app-noperms">No permissions requested.</p>'), x2 = /* @__PURE__ */ j('<div class="settings-app-card"><div class="settings-app-head"><!> <div class="settings-app-title"><b> </b> <small> </small></div></div> <!> <div class="settings-app-actions"><button type="button">Open</button> <button type="button" class="settings-uninstall">Uninstall</button></div></div>'), A2 = /* @__PURE__ */ j('<div class="settings-apps"></div>'), I2 = /* @__PURE__ */ j('<p class="settings-apps-empty">No installed applications yet.</p>'), T2 = /* @__PURE__ */ j('<p class="settings-inline-note" id="disk-note"> </p>'), E2 = /* @__PURE__ */ j('<div class="settings-app"><aside class="settings-sidebar"><b>Settings</b> <label class="settings-search"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.6" fill="none" stroke="currentColor" stroke-width="1.5"></circle><path d="M10.5 10.5L14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg> <input id="settings-search" type="search" placeholder="Search settings" aria-label="Search settings" autocomplete="off" spellcheck="false"/></label> <!></aside> <div class="settings-page"><p class="settings-search-empty" id="settings-search-empty">No settings match your search.</p> <section class="settings-account" id="settings-account"><h2>Account</h2> <div class="settings-account-row"><span class="settings-account-avatar" aria-hidden="true"><!></span> <div class="settings-account-info"><b> </b></div> <button type="button" class="settings-signin" data-action="signin"> </button></div> <div class="settings-picture-actions"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden=""/> <button type="button" class="settings-picture-button"> </button> <!></div> <!> <label class="setting-check"><span><b>Login screen when HummingOS opens</b></span> <input id="lock-on-open" type="checkbox"/></label> <label class="setting-check settings-select-row"><span><b>Automatic locking</b></span> <select id="auto-lock-minutes"></select></label></section> <section id="settings-appearance"><h2>Appearance</h2> <div class="theme-grid"></div> <label class="setting-range"><span><b>Accent color</b></span> <input type="color" id="accent-color"/></label> <label class="setting-check settings-select-row"><span><b>Text size</b></span> <select id="font-scale"><option>Small (90%)</option><option>Normal (100%)</option><option>Large (110%)</option><option>Extra large (120%)</option></select></label> <label class="setting-check settings-select-row"><span><b>Desktop zoom</b></span> <select id="zoom-level"><option>75%</option><option>80%</option><option>90%</option><option>100%</option><option>110%</option><option>125%</option><option>150%</option></select></label> <label class="setting-check"><span><b>Hummingbird app icons</b></span> <input id="hummingbird-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Monochrome app icons</b></span> <input id="monochrome-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Colorize monochrome icons</b></span> <input id="monochrome-icon-tint" type="checkbox"/></label> <!> <label class="setting-range"><span><b>App icon size</b></span> <input id="app-icon-size" type="range" min="24" max="64" step="1"/> <output id="app-icon-size-value"> </output></label> <label class="setting-range"><span><b>App corner roundness</b></span> <input id="app-corner-radius" type="range" min="0" max="24" step="1"/> <output id="app-corner-radius-value"> </output></label> <label class="setting-range"><span><b>App icon roundness</b></span> <input id="app-icon-radius" type="range" min="0" max="50" step="1"/> <output id="app-icon-radius-value"> </output></label> <label class="setting-check"><span><b>Animations</b></span> <input id="animations" type="checkbox"/></label></section> <section id="settings-background"><h2>Desktop background</h2> <div class="wall-grid"></div> <div class="wall-apply-row"><span> </span> <button type="button" data-wall-apply="">Apply</button></div></section> <section id="settings-taskbar"><h2>Home taskbar</h2> <div class="theme-grid taskbar-mode-grid"><button type="button" data-taskbar-mode="docked"><i class="swatch docked"></i>Docked</button> <button type="button" data-taskbar-mode="floating"><i class="swatch floating"></i>Floating island</button></div> <label class="setting-check"><span><b>Island top bar</b><small>Show the clock, search and About bird in a full-width macOS-style bar at the top when the taskbar is a floating island.</small></span> <input id="island-top-bar" type="checkbox"/></label> <label class="setting-range"><span><b>Top bar transparency</b><small>Used by the full-width top bar.</small></span> <input id="top-bar-transparency" type="range" min="0" max="90" step="1"/> <output id="top-bar-transparency-value"> </output></label> <label class="setting-check"><span><b>Liquid glass</b></span> <input id="taskbar-liquid-glass" type="checkbox"/></label> <label class="setting-check"><span><b>Automatically hide Home taskbar</b></span> <input id="taskbar-autohide" type="checkbox"/></label> <label class="setting-range"><span><b>Taskbar transparency</b><small>Light theme starts solid white. Floating island and dark themes start at 45%.</small></span> <input id="taskbar-transparency" type="range" min="0" max="90" step="1"/> <output id="taskbar-transparency-value"> </output></label> <label class="setting-check"><span><b>Transparent taskbar while dragging an app</b></span> <input id="taskbar-drag-transparent" type="checkbox"/></label> <label class="setting-check settings-select-row"><span><b>Icon size</b></span> <select id="taskbar-icon-size"><option>Small</option><option>Normal</option><option>Large</option></select></label> <label class="setting-check"><span><b>Show seconds in clock</b></span> <input id="taskbar-show-seconds" type="checkbox"/></label> <label class="setting-check"><span><b>24-hour clock</b></span> <input id="clock-24h" type="checkbox"/></label></section> <section id="settings-desktop"><h2>Desktop</h2> <label class="setting-check"><span><b>Show desktop icons</b></span> <input id="show-desktop-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Reduce motion</b></span> <input id="reduce-motion" type="checkbox"/></label> <div class="settings-action-row"><button type="button" class="settings-startup">Reset desktop settings</button></div></section> <section id="settings-browser"><h2>Launch tab</h2> <label class="field"><b>Open HummingOS in</b> <select id="hummingos-launch-mode"><option>Normal page</option><option>about:blank</option><option>blob:</option></select></label> <p>When you revisit the HummingOS page, it shows a launch button for this mode. The button opens HummingOS in a new browser tab with a blob or about:blank address. Each launch gets a new blob address.</p></section> <section id="settings-applications"><h2>Applications</h2> <div class="settings-app-actions"><input type="file" accept=".hmng,application/x-hummingos-package" hidden=""/> <input type="file" accept=".html,.htm,text/html" hidden=""/> <button type="button" class="settings-startup">Install .hmng package</button> <button type="button" class="settings-startup">Import HTML app</button></div> <!> <!></section> <section id="settings-files"><h2>Files &amp; disk</h2> <label class="setting-range"><span><b>Disk size</b></span> <input id="disk-size" type="number" min="1" max="1024" step="1"/> <output>GB</output></label> <div class="settings-action-row"><button type="button" class="settings-startup" id="disk-apply"> </button> <button type="button" class="settings-startup">Refresh storage</button></div> <!> <div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small></div> <div class="settings-action-row"><button type="button" class="settings-startup settings-logout">Clear browser data</button></div></section> <section id="settings-network"><h2>Network</h2> <dl class="settings-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Origin</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div></dl> <p>Lightweight mode is in HummingWeb → Customize HummingProxy → Browsing mode. It loads sites directly with your internet connection and no proxy.</p></section> <section id="settings-about"><h2>About this desktop</h2> <div class="settings-action-row"><button type="button" data-action="logout" class="settings-startup settings-logout" title="Lock HummingOS and return to the login screen">Log out / Lock screen</button> <button type="button" data-action="startup" class="settings-startup">Return to startup</button></div></section></div></div>');
function O2(e, t) {
  xt(t, !0);
  let r = Xn(t, "controller", 7), n = /* @__PURE__ */ U(null);
  const i = /* @__PURE__ */ pe(() => s(n) ?? r().prefs.wallpaper);
  let o = /* @__PURE__ */ U(He({})), a, l, c, u = /* @__PURE__ */ U(""), f = /* @__PURE__ */ U(!1), d = /* @__PURE__ */ U(null), m = /* @__PURE__ */ U(!1), h = /* @__PURE__ */ U(null), v = /* @__PURE__ */ U(10), g = /* @__PURE__ */ U(!1), b = /* @__PURE__ */ U(""), S = /* @__PURE__ */ U("#2f7fb8"), T, A = /* @__PURE__ */ U("account"), y = /* @__PURE__ */ U(""), _ = /* @__PURE__ */ U(!1);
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
    let de = !1;
    for (const ye of Array.from(T.querySelectorAll(":scope > section"))) {
      const kt = ye.querySelector("h2"), hr = !!(Y && (kt?.textContent || "").toLowerCase().includes(Y));
      let ur = !Y || hr;
      for (const Vt of Array.from(ye.children)) {
        if (Vt === kt) {
          Vt.hidden = !1;
          continue;
        }
        if (!(Vt instanceof HTMLElement)) continue;
        const Wr = !Y || hr || (Vt.textContent || "").toLowerCase().includes(Y);
        Vt.hidden = !Wr, Wr && (ur = !0);
      }
      ye.hidden = !ur, ur && (de = !0);
      const wr = ye.id.replace(/^settings-/, ""), Or = document.querySelector(`[data-settings-jump="${wr}"]`);
      Or && (Or.hidden = !!Y && !ur);
    }
    w(_, !!Y && !de, !0);
  }
  ir(() => {
    C(s(y));
  });
  function z(F) {
    w(A, F, !0);
    const Y = document.getElementById("settings-" + F);
    if (!Y || !T) return;
    const de = T.scrollTop + Y.getBoundingClientRect().top - T.getBoundingClientRect().top - 8;
    T.scrollTo({
      top: Math.max(0, de),
      behavior: r().prefs.reduceMotion || !r().prefs.animations ? "auto" : "smooth"
    });
  }
  function W() {
    if (!T) return;
    const F = T.getBoundingClientRect().top;
    let Y = E[0];
    for (const de of E) {
      const ye = document.getElementById("settings-" + de);
      ye && ye.getBoundingClientRect().top - F <= 30 && (Y = de);
    }
    Y !== s(A) && w(A, Y, !0);
  }
  const q = /* @__PURE__ */ pe(() => r().activeAccount), le = /* @__PURE__ */ pe(() => r().apps.filter((F) => F.source !== "builtin")), re = /* @__PURE__ */ pe(() => !s(d)?.quota || !s(d)?.usage ? 0 : Math.min(100, Math.round(s(d).usage / s(d).quota * 1e3) / 10));
  function Z(F) {
    const Y = Number(F) || 0;
    return Y < 1024 ? Y + " B" : Y < 1048576 ? (Y / 1024).toFixed(1) + " KB" : Y < 1073741824 ? (Y / 1048576).toFixed(1) + " MB" : (Y / 1073741824).toFixed(2) + " GB";
  }
  async function ge(F, Y) {
    if (s(o)[F]) return;
    const de = Wl.get(F);
    if (de) {
      w(o, {
        ...s(o),
        [F]: de
      }, !0);
      return;
    }
    const ye = qp(F);
    if (ye)
      try {
        if (typeof createImageBitmap == "function") {
          const kt = await fetch(`./assets/wallpapers/${Y}`, { cache: "force-cache" });
          if (!kt.ok) throw new Error("HTTP " + kt.status);
          const hr = await kt.blob(), ur = await createImageBitmap(hr, {
            resizeWidth: 360,
            resizeHeight: 204,
            resizeQuality: "low"
          }), wr = document.createElement("canvas");
          wr.width = ur.width, wr.height = ur.height;
          const Or = wr.getContext("2d", { alpha: !1 });
          if (Or) {
            Or.drawImage(ur, 0, 0, wr.width, wr.height), ur.close?.();
            let Vt = await new Promise((Wr) => wr.toBlob(Wr, "image/webp", 0.58));
            if (Vt || (Vt = await new Promise((Wr) => wr.toBlob(Wr, "image/jpeg", 0.58))), Vt) {
              const Wr = URL.createObjectURL(Vt);
              Wl.set(F, Wr), w(o, {
                ...s(o),
                [F]: Wr
              }, !0);
              return;
            }
          }
          ur.close?.();
        }
        Wl.set(F, ye), w(o, {
          ...s(o),
          [F]: ye
        }, !0);
      } catch {
        w(o, {
          ...s(o),
          [F]: ye
        }, !0);
      }
  }
  async function ce() {
    try {
      w(d, await r().storage?.storageEstimate?.() || null, !0);
    } catch {
      w(d, null);
    }
    try {
      w(h, await navigator.storage?.persisted?.() ?? null, !0);
    } catch {
    }
    if (!s(b)) {
      const F = Math.max(10, Math.round((s(d)?.quota || 0) / 1073741824 * 10) / 10);
      w(v, r().prefs.virtualDiskGb || F, !0);
    }
  }
  async function Te() {
    w(g, !0), w(b, "");
    const F = Math.max(1, Math.min(1024, Number(s(v)) || 10));
    w(v, F, !0);
    try {
      navigator.storage?.persist && await navigator.storage.persist(), w(h, await navigator.storage?.persisted?.() ?? s(h), !0);
      const Y = r().storage;
      Y?.setSystemMetadata && await Y.setSystemMetadata("virtualDiskGb", F), r().prefs.virtualDiskGb = F, r().savePrefs(), w(d, await r().storage?.storageEstimate?.() || s(d), !0);
      const de = (s(d)?.quota || 0) / 1073741824;
      w(b, `Disk size set to ${F} GB in HummingOS. This browser allows about ${de.toFixed(1)} GB of storage for this site, so the real limit is ${Math.min(F, de).toFixed(1)} GB.`);
    } catch (Y) {
      w(b, Y instanceof Error ? Y.message : String(Y), !0);
    } finally {
      w(g, !1);
    }
  }
  async function Me() {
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
      for (const Y of da) {
        if (F) return;
        Y.file && await ge(Y.id, Y.file);
      }
    })(), ce(), (async () => {
      try {
        const Y = r().storage, de = Number(await Y?.getSystemMetadata?.("virtualDiskGb", 0));
        de > 0 ? w(v, de, !0) : w(v, r().prefs.virtualDiskGb || s(v), !0), w(S, r().prefs.accentColor || "#2f7fb8", !0);
      } catch {
      }
    })(), () => {
      F = !0;
    };
  });
  function ze() {
    r().setWallpaper(s(i)), r().showToast("Desktop background applied");
  }
  async function $(F) {
    const Y = F.currentTarget, de = Y.files?.[0];
    if (Y.value = "", !(!de || !s(q))) {
      w(u, ""), w(f, !0);
      try {
        await r().updateAvatar(s(q).id, de);
      } catch (ye) {
        w(u, ye instanceof Error ? ye.message : String(ye), !0);
      } finally {
        w(f, !1);
      }
    }
  }
  async function me() {
    if (s(q)) {
      w(u, "");
      try {
        await r().removeAvatar(s(q).id);
      } catch (F) {
        w(u, F instanceof Error ? F.message : String(F), !0);
      }
    }
  }
  async function te(F) {
    const Y = F.currentTarget, de = Y.files?.[0];
    if (Y.value = "", !!de) {
      w(m, !0);
      try {
        const ye = new Uint8Array(await de.arrayBuffer());
        await r().promptInstallHmng(ye, de.name);
      } catch (ye) {
        r().showToast(ye instanceof Error ? ye.message : String(ye), "error");
      } finally {
        w(m, !1);
      }
    }
  }
  async function oe(F) {
    const Y = F.currentTarget, de = Y.files?.[0];
    if (Y.value = "", !!de)
      try {
        if (de.size > 4194304) throw new Error("HTML apps up to 4 MB can be imported here. Use an HMNG package for larger apps.");
        const ye = await de.text();
        await r().installHtmlText(ye, de.name);
      } catch (ye) {
        r().showToast(ye instanceof Error ? ye.message : String(ye), "error");
      }
  }
  function Ee(F, Y) {
    const de = F.grantedPermissions || [], ye = de.includes(Y) ? de.filter((kt) => kt !== Y) : [...de, Y];
    r().setAppPermissions(F.id, ye);
  }
  function fe(F) {
    return F.runtime === "hmng" ? "HMNG executable" : "HTML application";
  }
  function xe(F) {
    r().prefs.taskbarTransparencyCustom = !0, r().prefs.taskbarTransparency = Math.max(0, Math.min(90, Number(F) || 0));
  }
  function Oe(F) {
    r().prefs.topBarTransparency = Math.max(0, Math.min(90, Number(F) || 0));
  }
  function Re(F) {
    r().prefs.appCornerRadius = Math.max(0, Math.min(24, Math.round(Number(F) || 0)));
  }
  function Le(F) {
    r().prefs.appIconRadius = Math.max(0, Math.min(50, Math.round(Number(F) || 0)));
  }
  function qe(F) {
    r().prefs.appIconSize = Math.max(24, Math.min(64, Math.round(Number(F) || 0)));
  }
  var ft = E2(), Be = x(ft), st = p(x(Be), 2), Lt = p(x(st), 2);
  Ue(Lt), k(st);
  var Pt = p(st, 2);
  it(Pt, 17, () => E, bo, (F, Y) => {
    var de = c2();
    let ye;
    var kt = D(de, !0);
    G(() => {
      J(de, "data-settings-jump", s(Y)), ye = Ke(de, 1, "", null, ye, { active: s(A) === s(Y) }), R(kt, I[s(Y)] || s(Y));
    }), M("click", de, () => z(s(Y))), N(F, de);
  }), k(Be);
  var Nt = p(Be, 2), he = x(Nt), ve = p(he, 2), Pe = p(x(ve), 2), pt = x(Pe), lt = x(pt), Ve = (F) => {
    var Y = u2();
    G(() => J(Y, "src", r().avatar)), N(F, Y);
  }, B = (F) => {
    var Y = un();
    G((de) => R(Y, de), [() => aa(r().displayName)]), N(F, Y);
  };
  ie(lt, (F) => {
    r().avatar ? F(Ve) : F(B, -1);
  }), k(pt);
  var ee = p(pt, 2), ke = x(ee), Qe = D(ke, !0);
  k(ee);
  var P = p(ee, 2), Q = D(P, !0);
  k(Pe);
  var _e = p(Pe, 2), se = x(_e);
  wt(se, (F) => a = F, () => a);
  var Ne = p(se, 2), L = D(Ne, !0), X = p(Ne, 2), be = (F) => {
    var Y = f2();
    G(() => Y.disabled = s(f)), M("click", Y, me), N(F, Y);
  };
  ie(X, (F) => {
    s(q)?.avatar && F(be);
  }), k(_e);
  var Ce = p(_e, 2), ot = (F) => {
    var Y = d2(), de = D(Y, !0);
    G(() => R(de, s(u))), N(F, Y);
  };
  ie(Ce, (F) => {
    s(u) && F(ot);
  });
  var vt = p(Ce, 2), vr = p(x(vt), 2);
  Ue(vr), k(vt);
  var Ir = p(vt, 2), Zt = p(x(Ir), 2);
  it(Zt, 21, () => HS, (F) => F.value, (F, Y) => {
    var de = h2(), ye = D(de, !0), kt = {};
    G((hr) => {
      R(ye, s(Y).label), kt !== (kt = hr) && (de.value = (de.__value = kt) ?? "");
    }, [() => String(s(Y).value)]), N(F, de);
  }), k(Zt);
  var Ze;
  ji(Zt), k(Ir), k(ve);
  var et = p(ve, 2), zt = p(x(et), 2);
  it(zt, 21, () => Tu, (F) => F.id, (F, Y) => {
    var de = p2(), ye = x(de), kt = p(ye, 1, !0);
    k(de), G(() => {
      Ke(de, 1, Sr(r().prefs.theme === s(Y).id ? "selected" : "")), J(de, "data-theme-choice", s(Y).id), Ke(ye, 1, `swatch ${s(Y).id ?? ""}`), R(kt, s(Y).label);
    }), M("click", de, () => r().setTheme(s(Y).id)), N(F, de);
  }), k(zt);
  var gr = p(zt, 2), or = p(x(gr), 2);
  Ue(or), k(gr);
  var ar = p(gr, 2), Ct = p(x(ar), 2), at = x(Ct);
  at.value = at.__value = "90";
  var It = p(at);
  It.value = It.__value = "100";
  var Qt = p(It);
  Qt.value = Qt.__value = "110";
  var bn = p(Qt);
  bn.value = bn.__value = "120", k(Ct);
  var Tr;
  ji(Ct), k(ar);
  var sr = p(ar, 2), br = p(x(sr), 2), Dr = x(br);
  Dr.value = Dr.__value = "75";
  var wn = p(Dr);
  wn.value = wn.__value = "80";
  var ct = p(wn);
  ct.value = ct.__value = "90";
  var Ge = p(ct);
  Ge.value = Ge.__value = "100";
  var Tt = p(Ge);
  Tt.value = Tt.__value = "110";
  var Gt = p(Tt);
  Gt.value = Gt.__value = "125";
  var lr = p(Gt);
  lr.value = lr.__value = "150", k(br);
  var Er;
  ji(br), k(sr);
  var _n = p(sr, 2), nn = p(x(_n), 2);
  Ue(nn), k(_n);
  var Qn = p(_n, 2), Ln = p(x(Qn), 2);
  Ue(Ln), k(Qn);
  var Rn = p(Qn, 2), Ni = p(x(Rn), 2);
  Ue(Ni), k(Rn);
  var to = p(Rn, 2), Po = (F) => {
    var Y = m2(), de = p(x(Y), 2);
    Ue(de);
    var ye = p(de, 2), kt = D(ye, !0);
    k(Y), G(() => {
      $n(de, r().prefs.monochromeIconColor), R(kt, r().prefs.monochromeIconColor);
    }), M("input", de, (hr) => r().setPref("monochromeIconColor", hr.currentTarget.value)), N(F, Y);
  };
  ie(to, (F) => {
    r().prefs.monochromeIconTint && F(Po);
  });
  var $e = p(to, 2), tt = p(x($e), 2);
  Ue(tt);
  var Br = p(tt, 2), Fn = D(Br);
  k($e);
  var zi = p($e, 2), on = p(x(zi), 2);
  Ue(on);
  var ro = p(on, 2), Mo = D(ro);
  k(zi);
  var No = p(zi, 2), Ci = p(x(No), 2);
  Ue(Ci);
  var il = p(Ci, 2), zo = D(il);
  k(No);
  var no = p(No, 2), Co = p(x(no), 2);
  Ue(Co), k(no), k(et);
  var Do = p(et, 2), Lo = p(x(Do), 2);
  it(Lo, 21, () => da, (F) => F.id, (F, Y) => {
    var de = b2(), ye = x(de), kt = (Or) => {
      var Vt = v2();
      G(() => {
        J(Vt, "src", s(o)[s(Y).id] || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="), J(Vt, "data-wallpaper-preview", s(Y).id);
      }), N(Or, Vt);
    }, hr = (Or) => {
      var Vt = g2();
      G(() => J(Vt, "data-wallpaper-preview", s(Y).id)), N(Or, Vt);
    };
    ie(ye, (Or) => {
      s(Y).file ? Or(kt) : Or(hr, -1);
    });
    var ur = p(ye, 2), wr = D(ur, !0);
    k(de), G(() => {
      Ke(de, 1, Sr(s(i) === s(Y).id ? "selected" : "")), J(de, "data-wall-choice", s(Y).id), R(wr, s(Y).label);
    }), M("click", de, () => {
      w(n, s(Y).id, !0);
    }), N(F, de);
  }), k(Lo);
  var Ma = p(Lo, 2), Na = x(Ma), ol = D(Na, !0), za = p(Na, 2);
  k(Ma), k(Do);
  var Ro = p(Do, 2), Fo = p(x(Ro), 2), Ho = x(Fo), O = p(Ho, 2);
  k(Fo);
  var H = p(Fo, 2), V = p(x(H), 2);
  Ue(V), k(H);
  var ne = p(H, 2), we = p(x(ne), 2);
  Ue(we);
  var Se = p(we, 2), Ie = D(Se);
  k(ne);
  var rt = p(ne, 2), We = p(x(rt), 2);
  Ue(We), k(rt);
  var Fe = p(rt, 2), gt = p(x(Fe), 2);
  Ue(gt), k(Fe);
  var Wt = p(Fe, 2), mt = p(x(Wt), 2);
  Ue(mt);
  var Ut = p(mt, 2), Rt = D(Ut);
  k(Wt);
  var _t = p(Wt, 2), cr = p(x(_t), 2);
  Ue(cr), k(_t);
  var an = p(_t, 2), er = p(x(an), 2), Hn = x(er);
  Hn.value = Hn.__value = "small";
  var jn = p(Hn);
  jn.value = jn.__value = "normal";
  var io = p(jn);
  io.value = io.__value = "large", k(er);
  var oo;
  ji(er), k(an);
  var ao = p(an, 2), Di = p(x(ao), 2);
  Ue(Di), k(ao);
  var Ca = p(ao, 2), so = p(x(Ca), 2);
  Ue(so), k(Ca), k(Ro);
  var jo = p(Ro, 2), Bo = p(x(jo), 2), yt = p(x(Bo), 2);
  Ue(yt), k(Bo);
  var bt = p(Bo, 2), $r = p(x(bt), 2);
  Ue($r), k(bt);
  var Li = p(bt, 2), Ri = D(Li);
  k(jo);
  var $o = p(jo, 2), ei = p(x($o), 2), Bn = p(x(ei), 2), al = x(Bn);
  al.value = al.__value = "normal";
  var sl = p(al);
  sl.value = sl.__value = "about:blank";
  var Nu = p(sl);
  Nu.value = Nu.__value = "blob", k(Bn);
  var Da;
  ji(Bn), k(ei), zr(2), k($o);
  var ll = p($o, 2), cl = p(x(ll), 2), ul = x(cl);
  wt(ul, (F) => l = F, () => l);
  var fl = p(ul, 2);
  wt(fl, (F) => c = F, () => c);
  var dl = p(fl, 2), zu = p(dl, 2);
  k(cl);
  var Cu = p(cl, 2), gm = (F) => {
    var Y = w2(), de = x(Y), ye = D(de), kt = p(de, 2), hr = D(kt, !0), ur = p(kt, 2);
    k(Y), G((wr) => {
      Jn(ye, `width:${s(re)}%`), R(hr, wr);
    }, [() => s(d)?.quota ? `${Z(s(d).usage)} used of ${Z(s(d).quota)}` : "Storage usage is not available."]), M("click", ur, () => {
      ce();
    }), N(F, Y);
  };
  ie(Cu, (F) => {
    r().storage?.storageEstimate && F(gm);
  });
  var bm = p(Cu, 2), wm = (F) => {
    var Y = A2();
    it(Y, 21, () => s(le), (de) => de.id, (de, ye) => {
      var kt = x2(), hr = x(kt), ur = x(hr), wr = (Ur) => {
        var sn = _2(), Wo = x(sn);
        Mn(Wo, {
          get app() {
            return s(ye);
          },
          get hummingbird() {
            return r().prefs.hummingbirdIcons;
          }
        }), k(sn), N(Ur, sn);
      }, Or = /* @__PURE__ */ pe(() => Es(s(ye)));
      ie(ur, (Ur) => {
        s(Or) && Ur(wr);
      });
      var Vt = p(ur, 2), Wr = x(Vt), jm = D(Wr, !0), Bm = p(Wr, 2), $m = D(Bm);
      k(Vt), k(hr);
      var $u = p(hr, 2), Wm = (Ur) => {
        var sn = k2();
        it(sn, 20, () => s(ye).permissions, (Wo) => Wo, (Wo, Uo) => {
          var Ra = y2(), Fa = x(Ra);
          Ue(Fa);
          var Zm = p(Fa, 2), Gm = D(Zm, !0);
          k(Ra), G((Vm, Km, Jm) => {
            J(Ra, "title", Vm), _r(Fa, Km), R(Gm, Jm);
          }, [
            () => yc(Uo)?.description || "",
            () => (s(ye).grantedPermissions || []).includes(Uo),
            () => yc(Uo)?.title || Uo
          ]), M("change", Fa, () => Ee(s(ye), Uo)), N(Wo, Ra);
        }), k(sn), N(Ur, sn);
      }, Um = (Ur) => {
        var sn = S2();
        N(Ur, sn);
      };
      ie($u, (Ur) => {
        s(ye).permissions.length ? Ur(Wm) : Ur(Um, -1);
      });
      var Wu = p($u, 2), Uu = x(Wu), qm = p(Uu, 2);
      k(Wu), k(kt), G((Ur, sn) => {
        R(jm, s(ye).name), R($m, `v${s(ye).version ?? ""} · ${Ur ?? ""} · ${sn ?? ""}${s(ye).signed ? " · signed" : ""}`);
      }, [() => fe(s(ye)), () => s(ye).source === "custom" ? "HTML/custom app" : s(ye).packageSize ? Z(s(ye).packageSize) : "installed"]), M("click", Uu, () => r().openApp(s(ye).id)), M("click", qm, () => {
        r().uninstallApp(s(ye).id);
      }), N(de, kt);
    }), k(Y), N(F, Y);
  }, _m = (F) => {
    var Y = I2();
    N(F, Y);
  };
  ie(bm, (F) => {
    s(le).length ? F(wm) : F(_m, -1);
  }), k(ll);
  var hl = p(ll, 2), pl = p(x(hl), 2), ml = p(x(pl), 2);
  Ue(ml), zr(2), k(pl);
  var vl = p(pl, 2), La = x(vl), ym = D(La, !0), km = p(La, 2);
  k(vl);
  var Du = p(vl, 2), Sm = (F) => {
    var Y = T2(), de = D(Y, !0);
    G(() => R(de, s(b))), N(F, Y);
  };
  ie(Du, (F) => {
    s(b) && F(Sm);
  });
  var gl = p(Du, 2), Lu = x(gl), xm = D(Lu), Am = p(Lu, 2), Im = D(Am);
  k(gl);
  var Tm = p(gl, 2), Em = D(Tm);
  k(hl);
  var bl = p(hl, 2), Ru = p(x(bl), 2), wl = x(Ru), Om = p(x(wl)), Pm = D(Om, !0);
  k(wl);
  var _l = p(wl, 2), Mm = p(x(_l)), Nm = D(Mm, !0);
  k(_l);
  var yl = p(_l, 2), zm = p(x(yl)), Cm = D(zm, !0);
  k(yl);
  var kl = p(yl, 2), Dm = p(x(kl)), Lm = D(Dm, !0);
  k(kl);
  var Fu = p(kl, 2), Rm = p(x(Fu)), Fm = D(Rm, !0);
  k(Fu), k(Ru), zr(2), k(bl);
  var Hu = p(bl, 2), ju = p(x(Hu), 2), Bu = x(ju), Hm = p(Bu, 2);
  k(ju), k(Hu), k(Nt), wt(Nt, (F) => T = F, () => T), k(ft), G((F, Y, de, ye) => {
    J(he, "hidden", !s(_)), R(Qe, r().displayName), R(Q, s(q) ? "Switch account" : "Sign in"), Ne.disabled = !s(q) || s(f), R(L, s(f) ? "Saving picture…" : s(q)?.avatar ? "Change picture" : "Choose profile picture"), _r(vr, r().prefs.lockOnOpen), Ze !== (Ze = F) && (Zt.value = (Zt.__value = Ze) ?? "", si(Zt, Ze)), $n(or, s(S)), Tr !== (Tr = Y) && (Ct.value = (Ct.__value = Tr) ?? "", si(Ct, Tr)), Er !== (Er = de) && (br.value = (br.__value = Er) ?? "", si(br, Er)), _r(nn, r().prefs.hummingbirdIcons), _r(Ln, r().prefs.monochromeIcons), _r(Ni, r().prefs.monochromeIconTint), $n(tt, r().prefs.appIconSize), R(Fn, `${r().prefs.appIconSize ?? ""}px`), $n(on, r().prefs.appCornerRadius), R(Mo, `${r().prefs.appCornerRadius ?? ""}px`), $n(Ci, r().prefs.appIconRadius), R(zo, `${r().prefs.appIconRadius ?? ""}%`), _r(Co, r().prefs.animations), R(ol, s(i) === r().prefs.wallpaper ? "Current background" : "Background selected — not applied yet"), za.disabled = s(i) === r().prefs.wallpaper, Ke(Ho, 1, Sr(r().prefs.taskbarMode === "docked" ? "selected" : "")), Ke(O, 1, Sr(r().prefs.taskbarMode === "floating" ? "selected" : "")), _r(V, r().prefs.islandTopBar), $n(we, r().prefs.topBarTransparency), R(Ie, `${r().prefs.topBarTransparency ?? ""}%`), _r(We, r().prefs.taskbarLiquidGlass), _r(gt, r().prefs.taskbarAutoHide), $n(mt, r().taskbarTransparencyEffective), R(Rt, `${r().taskbarTransparencyEffective ?? ""}%`), _r(cr, r().prefs.taskbarDragTransparent), oo !== (oo = r().prefs.taskbarIconSize) && (er.value = (er.__value = oo) ?? "", si(er, oo)), _r(Di, r().prefs.taskbarShowSeconds), _r(so, r().prefs.clock24Hour), _r(yt, r().prefs.showDesktopIcons), _r($r, r().prefs.reduceMotion), Da !== (Da = r().prefs.browserOpenMode) && (Bn.value = (Bn.__value = Da) ?? "", si(Bn, Da)), dl.disabled = s(m), zu.disabled = s(m), $n(ml, s(v)), La.disabled = s(g), R(ym, s(g) ? "Applying…" : "Set disk size"), Jn(xm, `width:${s(re)}%`), R(Im, `${ye ?? ""} · ${r().storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"}${s(h) === null ? "" : s(h) ? " · persistent" : " · best effort"}`), R(Pm, r().networkInfo.protocol), R(Nm, r().networkInfo.host || "Local file"), R(Cm, r().networkInfo.origin), R(Lm, r().networkInfo.proxy), R(Fm, r().networkInfo.webSocket);
  }, [
    () => String(r().prefs.autoLockMinutes),
    () => String(r().prefs.fontScale),
    () => String(r().prefs.zoomLevel),
    () => s(d)?.quota ? `${Z(s(d).usage)} used of ${Z(s(d).quota)} available (${s(re)}%)` : "Storage usage is not available in this browser."
  ]), mr(Lt, () => s(y), (F) => w(y, F)), rr("scroll", Nt, W), M("click", P, () => r().openSignInPrompt()), M("change", se, $), M("click", Ne, () => a?.click()), M("change", vr, (F) => r().setLockOnOpen(F.currentTarget.checked)), M("change", Zt, (F) => r().setAutoLockMinutes(Number(F.currentTarget.value))), M("input", or, (F) => {
    w(S, F.currentTarget.value, !0), r().setPref("accentColor", s(S));
  }), M("change", Ct, (F) => r().setPref("fontScale", Number(F.currentTarget.value))), M("change", br, (F) => r().setZoomLevel(Number(F.currentTarget.value))), M("change", nn, (F) => r().setPref("hummingbirdIcons", F.currentTarget.checked)), M("change", Ln, (F) => r().setPref("monochromeIcons", F.currentTarget.checked)), M("change", Ni, (F) => r().setPref("monochromeIconTint", F.currentTarget.checked)), M("input", tt, (F) => qe(Number(F.currentTarget.value))), M("change", tt, () => r().savePrefs()), M("input", on, (F) => Re(Number(F.currentTarget.value))), M("change", on, () => r().savePrefs()), M("input", Ci, (F) => Le(Number(F.currentTarget.value))), M("change", Ci, () => r().savePrefs()), M("change", Co, (F) => r().setPref("animations", F.currentTarget.checked)), M("click", za, ze), M("click", Ho, () => r().setPref("taskbarMode", "docked")), M("click", O, () => r().setPref("taskbarMode", "floating")), M("change", V, (F) => r().setPref("islandTopBar", F.currentTarget.checked)), M("input", we, (F) => Oe(Number(F.currentTarget.value))), M("change", we, () => r().savePrefs()), M("change", We, (F) => r().setPref("taskbarLiquidGlass", F.currentTarget.checked)), M("change", gt, (F) => r().setPref("taskbarAutoHide", F.currentTarget.checked)), M("input", mt, (F) => xe(Number(F.currentTarget.value))), M("change", mt, () => r().savePrefs()), M("change", cr, (F) => r().setPref("taskbarDragTransparent", F.currentTarget.checked)), M("change", er, (F) => r().setPref("taskbarIconSize", F.currentTarget.value)), M("change", Di, (F) => r().setPref("taskbarShowSeconds", F.currentTarget.checked)), M("change", so, (F) => r().setPref("clock24Hour", F.currentTarget.checked)), M("change", yt, (F) => r().setPref("showDesktopIcons", F.currentTarget.checked)), M("change", $r, (F) => r().setReduceMotion(F.currentTarget.checked)), M("click", Ri, () => {
    r().resetPrefs(), w(S, r().prefs.accentColor, !0), r().showToast("Desktop settings reset");
  }), M("change", Bn, (F) => {
    r().prefs.browserOpenMode = F.currentTarget.value, r().savePrefs();
  }), M("change", ul, te), M("change", fl, oe), M("click", dl, () => l?.click()), M("click", zu, () => c?.click()), M("input", ml, (F) => {
    w(v, Number(F.currentTarget.value) || 10, !0);
  }), M("click", La, Te), M("click", km, () => {
    ce();
  }), M("click", Em, () => {
    Me();
  }), M("click", Bu, () => r().logout()), M("click", Hm, () => r().returnToStartup()), N(e, ft), At();
}
Yt([
  "click",
  "change",
  "input"
]);
var P2 = "https://cdn.humming6ird-9.workers.dev/.cdn/catalog.json", Vp = "https://cdn.humming6ird-9.workers.dev/", Ou = Array.from({ length: 12 }, (e, t) => `https://cdn-pt${t + 1}.humming6ird-9.workers.dev/`), hd = { krillion: "https://proxy-games.humming6ird-9.workers.dev/" }, Kp = "hummingos.games.catalog.v1", M2 = /* @__PURE__ */ new Set(["cloudflare", "PolyTrack  0.6.3 Ranked"]);
function Aa(e) {
  return String(e || "").split("/").map((t) => encodeURIComponent(t)).join("/");
}
function Jp(e) {
  const t = Number(String(e ?? "").replace(/^pt/i, ""));
  return Number.isInteger(t) && t >= 1 && t <= Ou.length ? t : null;
}
function Yp(e) {
  const t = e.cdnPart, r = Jp(t);
  return (e.cdnPartReady === !0 || e.cdnPartReady == null && t != null) && r ? Ou[r - 1] : Vp;
}
function Xp(e) {
  return e.proxyWorker && hd[e.proxyWorker] ? hd[e.proxyWorker] : "";
}
function Qp(e, t) {
  const r = String(t || "").split("/").filter(Boolean).join("/"), n = Xp(e);
  return n ? n + Aa(r) : Yp(e) + Aa(e.folder + "/" + r);
}
function Ns(e) {
  const t = Array.isArray(e.htmlFiles) ? e.htmlFiles : [];
  return t.includes("index.html") ? "index.html" : t[0] || "index.html";
}
function pd(e, t) {
  const r = t || Ns(e), n = Xp(e);
  return n ? n + (r === "index.html" ? "" : Aa(r)) : Qp(e, r);
}
function em(e) {
  const t = e.coverPath || "cover.png", r = Jp(e.coverPart);
  return (e.coverPartReady === !0 && r ? Ou[r - 1] : Vp) + Aa(e.folder + "/" + t);
}
function tm(e) {
  if (!Array.isArray(e)) return [];
  const t = [], r = /* @__PURE__ */ new Set();
  for (const n of e) {
    if (!n || typeof n != "object") continue;
    const i = n, o = typeof i.folder == "string" ? i.folder : "";
    if (!o || M2.has(o) || r.has(o)) continue;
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
function N2() {
  try {
    const e = localStorage.getItem(Kp);
    if (!e) return [];
    const t = JSON.parse(e);
    return tm(Array.isArray(t) ? t : t?.games);
  } catch {
    return [];
  }
}
function z2(e) {
  try {
    localStorage.setItem(Kp, JSON.stringify({
      savedAt: Date.now(),
      games: e
    }));
  } catch {
  }
}
async function C2() {
  const e = N2();
  try {
    const t = await fetch(P2, {
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
    if (!t.ok) throw new Error("HTTP " + t.status);
    const r = await t.json(), n = tm(Array.isArray(r) ? r : r?.games);
    if (!n.length) throw new Error("The game catalog is empty.");
    return z2(n), {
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
var D2 = "./assets/apps/Games/file-index.json", Ul = null;
function L2() {
  return Ul || (Ul = fetch(D2, { cache: "force-cache" }).then((e) => e.ok ? e.json() : null).catch(() => null)), Ul;
}
async function R2(e) {
  const t = await L2(), r = t && Array.isArray(t[e]) ? t[e] : [], n = [];
  for (const i of r)
    !Array.isArray(i) || typeof i[0] != "string" || !i[0].trim() || n.push({
      path: i[0].trim(),
      size: typeof i[1] == "number" ? i[1] : void 0
    });
  return n;
}
async function F2(e) {
  const t = await R2(e.folder);
  if (t.length) return t;
  const r = Yp(e) + ".cdn/file-list/" + encodeURIComponent(e.folder);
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
var rm = "hummingos-games-v1", nm = "hummingos.games.downloads.v1", H2 = "__hummingos_games__";
function im() {
  return new URL(`./${H2}/`, document.baseURI || window.location.href).href;
}
function zs(e, t) {
  return im() + encodeURIComponent(e) + "/" + Aa(t);
}
function om(e) {
  return zs(e.folder, e.coverPath || "cover.png");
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
function j2(e) {
  return im() + encodeURIComponent(e) + "/";
}
async function B2(e) {
  const t = Pu();
  if (sm()) try {
    const r = await caches.open(rm), n = j2(e), i = await r.keys();
    await Promise.all(i.filter((o) => o.url.startsWith(n)).map((o) => r.delete(o)));
  } catch {
  }
  return delete t[e], am(t), t;
}
async function $2(e, t) {
  if (!sm()) throw new Error("Offline storage is not available in this browser.");
  const r = await F2(e);
  if (!r.length) throw new Error("No files were found in this game folder.");
  if (!await lm()) throw new Error("Offline service worker could not start.");
  const n = await caches.open(rm), i = [];
  let o = 0, a = 0, l = 0, c = null;
  const u = async () => {
    for (; !c; ) {
      const m = l++;
      if (m >= r.length) return;
      const h = r[m], v = zs(e.folder, h.path);
      try {
        const g = await fetch(Qp(e, h.path), { cache: "no-store" });
        if (!g.ok) throw new Error("HTTP " + g.status);
        const b = g.clone();
        await n.put(v, b), i.push(v), a += Number(h.size) || Number(g.headers.get("content-length")) || 0;
      } catch (g) {
        c = c || `${h.path}: ${g instanceof Error ? g.message : String(g)}`;
        return;
      }
      o += 1, t?.({
        folder: e.folder,
        completed: o,
        total: r.length,
        current: h.path,
        bytes: a
      });
    }
  };
  try {
    if (await Promise.all(Array.from({ length: Math.min(4, r.length) }, () => u())), c) throw new Error(c);
    const m = em(e);
    if (m && !r.some((h) => h.path === (e.coverPath || "cover.png"))) try {
      const h = await fetch(m, { cache: "no-store" });
      h.ok && await n.put(om(e), h.clone());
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
    bytes: a
  });
  const f = {
    folder: e.folder,
    title: e.title,
    downloadedAt: Date.now(),
    fileCount: r.length,
    bytes: a,
    htmlFiles: e.htmlFiles.length ? e.htmlFiles : [Ns(e)]
  }, d = Pu();
  return d[e.folder] = f, am(d), f;
}
function W2(e) {
  const t = Number(e) || 0;
  return t < 1024 ? t + " B" : t < 1048576 ? (t / 1024).toFixed(1) + " KB" : t < 1073741824 ? (t / 1048576).toFixed(1) + " MB" : (t / 1073741824).toFixed(2) + " GB";
}
var U2 = /* @__PURE__ */ j(`<style>.games-app{display:flex;flex-direction:column;height:100%;min-height:0;background:var(--desk-panel, #f6f8fa);color:var(--desk-text, #1d2731);font:12px/1.4 system-ui, -apple-system, "Segoe UI", Arial, sans-serif}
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
    @media (prefers-reduced-motion: reduce){.games-card{transition:none}.games-card:hover{transform:none}}</style>`), q2 = /* @__PURE__ */ j("<span>· saved list</span>"), Z2 = /* @__PURE__ */ j("<span> </span>"), G2 = /* @__PURE__ */ j("<span>· offline player starting…</span>"), V2 = /* @__PURE__ */ j("<option> </option>"), K2 = /* @__PURE__ */ j('<select aria-label="Game HTML file"></select>'), J2 = /* @__PURE__ */ j('<button type="button" class="games-btn" disabled=""> </button>'), Y2 = /* @__PURE__ */ j('<button type="button" class="games-btn danger">Remove download</button>'), X2 = /* @__PURE__ */ j('<button type="button" class="games-btn primary">Download offline</button>'), Q2 = /* @__PURE__ */ j('<div class="games-error" style="padding:6px 12px"> </div>'), eA = /* @__PURE__ */ j('<iframe allow="fullscreen; autoplay; gamepad; clipboard-read; clipboard-write; pointer-lock" allowfullscreen=""></iframe>'), tA = /* @__PURE__ */ j('<div class="games-empty"><b> </b> <span>Turn on internet and download this game to play it offline.</span> <button type="button" class="games-btn">Back to games</button></div>'), rA = /* @__PURE__ */ j('<div class="games-header"><button type="button" class="games-btn">← Back</button> <div class="games-title" style="min-width:0;margin-right:auto"><b> </b> <small> </small></div></div> <div class="games-viewer" style="flex:1 1 auto;min-height:0;display:flex;flex-direction:column"><div class="games-viewer-bar"><!> <button type="button" class="games-btn">Reload</button> <button type="button" class="games-btn">Run through proxy</button> <!></div> <!> <div class="games-viewer-frame"><!></div></div>', 1), nA = /* @__PURE__ */ j('<div class="games-offline-note"><b>Offline play:</b> <span>Press Download on any game. It stays in this browser and works without internet.</span></div>'), iA = /* @__PURE__ */ j('<div class="games-loading">Loading games…</div>'), oA = /* @__PURE__ */ j('<div class="games-empty"><b>Could not load games</b> <span> </span> <button type="button" class="games-btn">Try again</button></div>'), aA = /* @__PURE__ */ j('<div class="games-empty"><b> </b> <span> </span></div>'), sA = /* @__PURE__ */ j('<img alt="" loading="lazy" decoding="async"/>'), lA = /* @__PURE__ */ j('<span class="games-offline-badge">Offline</span>'), cA = /* @__PURE__ */ j('<div class="games-progress" aria-label="Download progress"><i></i></div> <small> </small>', 1), uA = /* @__PURE__ */ j('<div class="games-error"> </div>'), fA = /* @__PURE__ */ j("<small> </small>"), dA = /* @__PURE__ */ j('<button type="button" disabled=""> </button>'), hA = /* @__PURE__ */ j('<button type="button" title="Remove offline download">Remove</button>'), pA = /* @__PURE__ */ j('<button type="button">Download</button>'), mA = /* @__PURE__ */ j('<article class="games-card"><div class="games-cover" role="button" tabindex="0"><!> <!></div> <div class="games-card-info"><div class="games-card-title" role="button" tabindex="0"> </div> <!> <div class="games-card-actions"><button type="button" class="play">Play</button> <!></div></div></article>'), vA = /* @__PURE__ */ j('<div class="games-more"><button type="button" class="games-btn"> </button></div>'), gA = /* @__PURE__ */ j('<div class="games-more"><small> </small></div>'), bA = /* @__PURE__ */ j('<div class="games-grid"></div> <!>', 1), wA = /* @__PURE__ */ j('<div class="games-body"><!> <!></div>'), _A = /* @__PURE__ */ j('<div class="games-app" role="application" aria-label="Games"><div class="games-header"><div class="games-title"><b>Games</b> <small> </small></div> <div class="games-controls"><label class="games-search"><span aria-hidden="true">⌕</span> <input type="search" placeholder="Search games" aria-label="Search games" autocomplete="off" spellcheck="false"/></label> <select aria-label="Sort games"><option>A to Z</option><option>Z to A</option></select> <div class="games-filter" role="group" aria-label="Filter games"><button type="button">All</button> <button type="button"> </button></div> <button type="button" class="games-btn" title="Refresh game list">Refresh</button></div></div> <div><span> </span> <!> <!> <!></div> <!></div>');
function yA(e, t) {
  xt(t, !0);
  let r = /* @__PURE__ */ U(He([])), n = /* @__PURE__ */ U(!0), i = /* @__PURE__ */ U(""), o = /* @__PURE__ */ U(!1), a = /* @__PURE__ */ U(""), l = /* @__PURE__ */ U("az"), c = /* @__PURE__ */ U("all"), u = /* @__PURE__ */ U(60), f = /* @__PURE__ */ U(He(typeof navigator > "u" ? !0 : navigator.onLine)), d = /* @__PURE__ */ U(He({})), m = /* @__PURE__ */ U(He({})), h = /* @__PURE__ */ U(He({})), v = /* @__PURE__ */ U(!1), g = /* @__PURE__ */ U(""), b = /* @__PURE__ */ U("index.html"), S = /* @__PURE__ */ U(0), T = /* @__PURE__ */ U(He({})), A = /* @__PURE__ */ U("grid");
  const y = /* @__PURE__ */ pe(() => s(r).find((L) => L.folder === s(g)) || null), _ = /* @__PURE__ */ pe(() => s(g) ? s(d)[s(g)] : void 0), E = /* @__PURE__ */ pe(() => Object.keys(s(d)).length), I = /* @__PURE__ */ pe(() => {
    const L = s(a).trim().toLowerCase(), X = s(r).filter((be) => s(c) === "offline" && !s(d)[be.folder] ? !1 : L ? `${be.title} ${be.folder} ${be.searchText || ""}`.toLowerCase().includes(L) : !0);
    return s(l) === "az" ? X : [...X].sort((be, Ce) => Ce.title.localeCompare(be.title, void 0, {
      sensitivity: "base",
      numeric: !0
    }));
  }), C = /* @__PURE__ */ pe(() => s(I).slice(0, s(u)));
  function z(L, X = "info") {
    t.controller.showToast(L, X);
  }
  async function W(L = !1) {
    w(n, !0), w(i, "");
    try {
      const X = await C2();
      w(r, X.games, !0), w(o, X.fromCache, !0), w(u, 60), L && z(X.fromCache ? "Loaded the saved game list" : `Loaded ${X.games.length} games`);
    } catch (X) {
      w(i, X instanceof Error ? X.message : String(X), !0), L && z("Could not refresh games: " + s(i), "error");
    } finally {
      w(n, !1);
    }
  }
  function q(L, X) {
    w(g, L.folder, !0);
    const be = X || Ns(L);
    w(b, L.htmlFiles.includes(be) ? be : Ns(L), !0), w(A, "viewer"), w(S, s(S) + 1);
  }
  function le() {
    w(A, "grid"), w(g, "");
  }
  function re(L, X) {
    return s(d)[L.folder] && s(v) || s(d)[L.folder] && !s(f) ? zs(L.folder, X) : s(f) ? pd(L, X) : "";
  }
  const Z = /* @__PURE__ */ pe(() => s(y) ? re(s(y), s(b)) : "");
  async function ge(L) {
    if (!s(m)[L.folder]) {
      w(h, {
        ...s(h),
        [L.folder]: ""
      }, !0), w(m, {
        ...s(m),
        [L.folder]: {
          folder: L.folder,
          completed: 0,
          total: 0,
          current: "",
          bytes: 0
        }
      }, !0);
      try {
        const X = await $2(L, (be) => {
          w(m, {
            ...s(m),
            [L.folder]: be
          }, !0);
        });
        w(d, {
          ...s(d),
          [L.folder]: X
        }, !0), z(`${L.title} is ready offline (${X.fileCount} files)`);
      } catch (X) {
        const be = X instanceof Error ? X.message : String(X);
        w(h, {
          ...s(h),
          [L.folder]: be
        }, !0), z(`Could not download ${L.title}: ${be}`, "error");
      } finally {
        const X = { ...s(m) };
        delete X[L.folder], w(m, X, !0);
      }
    }
  }
  async function ce(L) {
    s(m)[L.folder] || (w(d, await B2(L.folder), !0), z(`${L.title} removed from offline games`));
  }
  function Te(L) {
    return s(d)[L.folder] ? om(L) : em(L);
  }
  function Me() {
    if (!s(y)) return;
    if (!s(f)) {
      z("Connect to the internet to run games through the proxy.", "error");
      return;
    }
    const L = pd(s(y), s(b));
    if (!L) return;
    t.controller.openApp("browser");
    let X = 0;
    const be = setInterval(() => {
      const Ce = document.querySelector(".hummingweb-app-frame");
      let ot = null;
      try {
        ot = Ce?.contentWindow;
      } catch {
      }
      ot && typeof ot.HummingWebOpenThroughProxy == "function" ? (clearInterval(be), ot.HummingWebOpenThroughProxy(L), z(`${s(y).title} opened in HummingWeb through the proxy`)) : ++X > 80 && (clearInterval(be), z("HummingWeb did not become ready. Try again.", "error"));
    }, 150);
  }
  let ze = () => {
    w(f, !0);
  }, $ = () => {
    w(f, !1);
  };
  Ar(() => {
    w(d, Pu(), !0), window.addEventListener("online", ze), window.addEventListener("offline", $), W(), lm().then((L) => {
      w(v, L, !0), L && w(S, s(S) + 1);
    });
  }), Ei(() => {
    window.removeEventListener("online", ze), window.removeEventListener("offline", $);
  });
  var me = _A();
  Sh("l21uzv", (L) => {
    var X = U2();
    N(L, X);
  });
  var te = x(me), oe = x(te), Ee = p(x(oe), 2), fe = D(Ee, !0);
  k(oe);
  var xe = p(oe, 2), Oe = x(xe), Re = p(x(Oe), 2);
  Ue(Re), k(Oe);
  var Le = p(Oe, 2), qe = x(Le);
  qe.value = qe.__value = "az";
  var ft = p(qe);
  ft.value = ft.__value = "za", k(Le), ji(Le);
  var Be = p(Le, 2), st = x(Be);
  let Lt;
  var Pt = p(st, 2);
  let Nt;
  var he = D(Pt);
  k(Be);
  var ve = p(Be, 2);
  k(xe), k(te);
  var Pe = p(te, 2);
  let pt;
  var lt = x(Pe), Ve = D(lt, !0), B = p(lt, 2), ee = (L) => {
    var X = q2();
    N(L, X);
  };
  ie(B, (L) => {
    s(o) && L(ee);
  });
  var ke = p(B, 2), Qe = (L) => {
    var X = Z2(), be = D(X);
    G(() => R(be, `· ${s(E) ?? ""} offline`)), N(L, X);
  };
  ie(ke, (L) => {
    s(E) && L(Qe);
  });
  var P = p(ke, 2), Q = (L) => {
    var X = G2();
    N(L, X);
  };
  ie(P, (L) => {
    !s(v) && s(E) && L(Q);
  }), k(Pe);
  var _e = p(Pe, 2), se = (L) => {
    var X = rA(), be = Ot(X), Ce = x(be), ot = p(Ce, 2), vt = x(ot), vr = D(vt, !0), Ir = p(vt, 2), Zt = D(Ir, !0);
    k(ot), k(be);
    var Ze = p(be, 2), et = x(Ze), zt = x(et), gr = (ct) => {
      var Ge = K2();
      it(Ge, 20, () => s(y).htmlFiles, (Gt) => Gt, (Gt, lr) => {
        var Er = V2(), _n = D(Er, !0), nn = {};
        G(() => {
          R(_n, lr), nn !== (nn = lr) && (Er.value = (Er.__value = nn) ?? "");
        }), N(Gt, Er);
      }), k(Ge);
      var Tt;
      ji(Ge), G(() => {
        Tt !== (Tt = s(b)) && (Ge.value = (Ge.__value = Tt) ?? "", si(Ge, Tt));
      }), M("change", Ge, (Gt) => {
        w(b, Gt.currentTarget.value, !0), w(S, s(S) + 1);
      }), N(ct, Ge);
    };
    ie(zt, (ct) => {
      s(y).htmlFiles.length > 1 && ct(gr);
    });
    var or = p(zt, 2), ar = p(or, 2), Ct = p(ar, 2), at = (ct) => {
      var Ge = J2(), Tt = D(Ge, !0);
      G((Gt) => R(Tt, Gt), [() => s(m)[s(y).folder].total ? Math.round(s(m)[s(y).folder].completed / s(m)[s(y).folder].total * 100) + "%" : "Starting…"]), N(ct, Ge);
    }, It = (ct) => {
      var Ge = Y2();
      M("click", Ge, () => {
        ce(s(y));
      }), N(ct, Ge);
    }, Qt = (ct) => {
      var Ge = X2();
      G((Tt) => Ge.disabled = Tt, [() => !s(f) || !!s(h)[s(y).folder]]), M("click", Ge, () => {
        ge(s(y));
      }), N(ct, Ge);
    };
    ie(Ct, (ct) => {
      s(m)[s(y).folder] ? ct(at) : s(_) ? ct(It, 1) : ct(Qt, -1);
    }), k(et);
    var bn = p(et, 2), Tr = (ct) => {
      var Ge = Q2(), Tt = D(Ge, !0);
      G(() => R(Tt, s(h)[s(y).folder])), N(ct, Ge);
    };
    ie(bn, (ct) => {
      s(h)[s(y).folder] && ct(Tr);
    });
    var sr = p(bn, 2), br = x(sr), Dr = (ct) => {
      var Ge = Yr(), Tt = Ot(Ge);
      yh(Tt, () => `${s(y).folder}:${s(b)}:${s(_)?.downloadedAt || 0}:${s(S)}`, (Gt) => {
        var lr = eA();
        G(() => {
          J(lr, "title", s(y).title), J(lr, "src", s(Z));
        }), N(Gt, lr);
      }), N(ct, Ge);
    }, wn = (ct) => {
      var Ge = tA(), Tt = x(Ge), Gt = D(Tt), lr = p(Tt, 4);
      k(Ge), G(() => R(Gt, `${s(y).title ?? ""} is not downloaded.`)), M("click", lr, le), N(ct, Ge);
    };
    ie(br, (ct) => {
      s(Z) ? ct(Dr) : ct(wn, -1);
    }), k(sr), k(Ze), G(() => {
      R(vr, s(y).title), R(Zt, s(_) ? "Playing downloaded copy" : s(f) ? "Playing from the game CDN" : "Not downloaded"), ar.disabled = !s(f), J(ar, "title", s(f) ? "Open this game in HummingWeb through the proxy" : "Connect to the internet to run games through the proxy");
    }), M("click", Ce, le), M("click", or, () => {
      w(S, s(S) + 1);
    }), M("click", ar, Me), N(L, X);
  }, Ne = (L) => {
    var X = wA(), be = x(X), Ce = (Ze) => {
      var et = nA();
      N(Ze, et);
    };
    ie(be, (Ze) => {
      s(E) === 0 && s(f) && Ze(Ce);
    });
    var ot = p(be, 2), vt = (Ze) => {
      var et = iA();
      N(Ze, et);
    }, vr = (Ze) => {
      var et = oA(), zt = p(x(et), 2), gr = D(zt, !0), or = p(zt, 2);
      k(et), G(() => R(gr, s(i))), M("click", or, () => {
        W(!0);
      }), N(Ze, et);
    }, Ir = (Ze) => {
      var et = aA(), zt = x(et), gr = D(zt, !0), or = p(zt, 2), ar = D(or, !0);
      k(et), G(() => {
        R(gr, s(c) === "offline" ? "No offline games yet" : "No games match your search"), R(ar, s(c) === "offline" ? "Download a game while online so it appears here." : "Try another name.");
      }), N(Ze, et);
    }, Zt = (Ze) => {
      var et = bA(), zt = Ot(et);
      it(zt, 21, () => s(C), (Ct) => Ct.folder, (Ct, at) => {
        const It = /* @__PURE__ */ pe(() => s(m)[s(at).folder]), Qt = /* @__PURE__ */ pe(() => s(d)[s(at).folder]), bn = /* @__PURE__ */ pe(() => Te(s(at)));
        var Tr = mA(), sr = x(Tr), br = x(sr), Dr = ($e) => {
          var tt = sA();
          G(() => J(tt, "src", s(bn))), rr("error", tt, () => {
            w(T, {
              ...s(T),
              [s(at).folder]: !0
            }, !0);
          }), ho(tt), N($e, tt);
        };
        ie(br, ($e) => {
          s(bn) && !s(T)[s(at).folder] && $e(Dr);
        });
        var wn = p(br, 2), ct = ($e) => {
          var tt = lA();
          N($e, tt);
        };
        ie(wn, ($e) => {
          s(Qt) && $e(ct);
        }), k(sr);
        var Ge = p(sr, 2), Tt = x(Ge), Gt = D(Tt, !0), lr = p(Tt, 2), Er = ($e) => {
          var tt = cA(), Br = Ot(tt), Fn = D(Br), zi = p(Br, 2), on = D(zi);
          G((ro, Mo) => {
            Jn(Fn, ro), R(on, `${s(It).total ? `Files ${s(It).completed}/${s(It).total}` : "Preparing…"}${Mo ?? ""}`);
          }, [() => `width:${s(It).total ? Math.round(s(It).completed / s(It).total * 100) : 0}%`, () => s(It).current ? ` · ${s(It).current.split("/").pop()}` : ""]), N($e, tt);
        }, _n = ($e) => {
          var tt = uA(), Br = D(tt, !0);
          G(() => R(Br, s(h)[s(at).folder])), N($e, tt);
        }, nn = ($e) => {
          var tt = fA(), Br = D(tt);
          G((Fn) => R(Br, `${s(Qt).fileCount ?? ""} files · ${Fn ?? ""} saved`), [() => W2(s(Qt).bytes)]), N($e, tt);
        };
        ie(lr, ($e) => {
          s(It) ? $e(Er) : s(h)[s(at).folder] ? $e(_n, 1) : s(Qt) && $e(nn, 2);
        });
        var Qn = p(lr, 2), Ln = x(Qn), Rn = p(Ln, 2), Ni = ($e) => {
          var tt = dA(), Br = D(tt, !0);
          G((Fn) => R(Br, Fn), [() => s(It).total ? Math.round(s(It).completed / s(It).total * 100) + "%" : "…"]), N($e, tt);
        }, to = ($e) => {
          var tt = hA();
          M("click", tt, () => {
            ce(s(at));
          }), N($e, tt);
        }, Po = ($e) => {
          var tt = pA();
          G(() => {
            J(tt, "title", s(f) ? "Download this game for offline play" : "Connect to the internet to download"), tt.disabled = !s(f);
          }), M("click", tt, () => {
            ge(s(at));
          }), N($e, tt);
        };
        ie(Rn, ($e) => {
          s(It) ? $e(Ni) : s(Qt) ? $e(to, 1) : $e(Po, -1);
        }), k(Qn), k(Ge), k(Tr), G(() => {
          J(sr, "aria-label", `Play ${s(at).title}`), R(Gt, s(at).title);
        }), M("click", sr, () => q(s(at))), M("keydown", sr, ($e) => {
          ($e.key === "Enter" || $e.key === " ") && ($e.preventDefault(), q(s(at)));
        }), M("click", Tt, () => q(s(at))), M("keydown", Tt, ($e) => {
          $e.key === "Enter" && q(s(at));
        }), M("click", Ln, () => q(s(at))), N(Ct, Tr);
      }), k(zt);
      var gr = p(zt, 2), or = (Ct) => {
        var at = vA(), It = x(at), Qt = D(It);
        k(at), G(() => R(Qt, `Show more (${s(I).length - s(C).length} left)`)), M("click", It, () => {
          w(u, s(u) + 60);
        }), N(Ct, at);
      }, ar = (Ct) => {
        var at = gA(), It = x(at), Qt = D(It);
        k(at), G(() => R(Qt, `Showing all ${s(I).length ?? ""} games`)), N(Ct, at);
      };
      ie(gr, (Ct) => {
        s(I).length > s(C).length ? Ct(or) : s(I).length > 60 && Ct(ar, 1);
      }), N(Ze, et);
    };
    ie(ot, (Ze) => {
      s(n) && !s(r).length ? Ze(vt) : s(i) && !s(r).length ? Ze(vr, 1) : s(I).length ? Ze(Zt, -1) : Ze(Ir, 2);
    }), k(X), N(L, X);
  };
  ie(_e, (L) => {
    s(A) === "viewer" && s(y) ? L(se) : L(Ne, -1);
  }), k(me), G(() => {
    R(fe, s(r).length ? `${s(r).length} games from the Cloudflare game CDN` : "Cloudflare game CDN"), Lt = Ke(st, 1, "", null, Lt, { active: s(c) === "all" }), Nt = Ke(Pt, 1, "", null, Nt, { active: s(c) === "offline" }), R(he, `Offline${s(E) ? ` (${s(E)})` : ""}`), ve.disabled = s(n), pt = Ke(Pe, 1, "games-banner", null, pt, { offline: !s(f) }), R(Ve, s(f) ? "Download a game to play it without internet." : "You are offline. Downloaded games still work.");
  }), M("input", Re, () => {
    w(u, 60);
  }), mr(Re, () => s(a), (L) => w(a, L)), M("change", Le, () => {
    w(u, 60);
  }), fb(Le, () => s(l), (L) => w(l, Le.multiple ? Eg(s(l), L) : L)), M("click", st, () => {
    w(c, "all"), w(u, 60);
  }), M("click", Pt, () => {
    w(c, "offline"), w(u, 60);
  }), M("click", ve, () => {
    W(!0);
  }), N(e, me), At();
}
Yt([
  "input",
  "change",
  "click",
  "keydown"
]);
var Oo = [
  0,
  97,
  115,
  109,
  1,
  0,
  0,
  0
], kA = [...Oo], SA = [
  ...Oo,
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
], xA = [
  ...Oo,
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
], AA = [
  ...Oo,
  5,
  4,
  1,
  3,
  1,
  1
], IA = [
  ...Oo,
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
], TA = [
  0,
  97,
  115,
  109,
  13,
  0,
  1,
  0
], EA = [
  ...Oo,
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
var ql = null;
function cm(e = !1) {
  if (ql && !e) return ql;
  const t = typeof WebAssembly < "u", r = typeof SharedArrayBuffer < "u", n = typeof globalThis < "u" && globalThis.crossOriginIsolated === !0, i = {
    core: t && Hi(kA),
    gc: t && Hi(xA),
    simd: t && Hi(SA),
    threads: t && r && n && Hi(AA),
    exceptions: t && Hi(IA),
    componentModel: t && Hi(TA),
    memory64: t && Hi(EA),
    crossOriginIsolated: n
  };
  return ql = i, i;
}
function OA(e, t) {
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
var Zl = {
  wasm: "core",
  "wasm-gc": "gc",
  "wasm-simd": "simd",
  "wasm-threads": "threads",
  "wasm-exceptions": "exceptions",
  "wasm-component": "componentModel"
}, PA = /* @__PURE__ */ new Set([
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
function MA(e, t) {
  if (e.requiredRuntimes?.length) return e.requiredRuntimes;
  const r = /* @__PURE__ */ new Set();
  if (e.entry.html && r.add("html"), (e.entry.module || e.entry.worker) && r.add("esm"), e.entry.worker && r.add("worker"), e.entry.variant) for (const n of Object.values(e.entry.variant))
    n.html && r.add("html"), n.module && r.add("esm");
  for (const n of t?.modules || [])
    n.type.startsWith("wasm") && r.add("wasm"), (n.type === "wasm-gc" || n.type === "wasmgc") && r.add("wasm-gc"), n.type === "wasm-component" && r.add("wasm-component"), n.type === "webcomponent" && r.add("webcomponents");
  return Array.from(r);
}
function NA(e, t, r) {
  const n = [], i = [], o = !!(e.entry.variant && (e.entry.variant.default || e.entry.variant["no-wasm-gc"]));
  e.compatibility?.minRuntime && S1("1.0.0", e.compatibility.minRuntime) < 0 && (n.push("runtime"), i.push(`This application needs HummingOS runtime ${e.compatibility.minRuntime} or newer.`));
  for (const l of MA(e, r)) {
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
    PA.has(l) || (n.push(l), i.push(`This application needs the "${l}" runtime, which this version of HummingOS does not support.`));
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
    for (const [c, u, f] of l)
      u && (t[Zl[c]] || n.includes(c) || (o ? i.push(`${f} is not available in this browser; the fallback build will be used.`) : (n.push(c), i.push(`This application needs ${f}, which this browser does not support.`))));
  }
  return {
    ok: n.length === 0,
    missing: n,
    messages: i
  };
}
var zA = [
  "app/",
  "index/",
  "META-INF/"
], CA = /* @__PURE__ */ new Set([
  "mimetype",
  "hmng.json",
  "integrity.json"
]);
function md(e) {
  let t = String(e || "").replace(/\\/g, "/");
  for (; t.startsWith("./"); ) t = t.slice(2);
  return t = t.replace(/^\/+/, ""), !t || CA.has(t) || zA.some((r) => t.startsWith(r)) ? t : "app/" + t;
}
var um = `:root{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="light"]{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="dark"]{color-scheme:dark;--hummingos-bg:#1b2128;--hummingos-surface:#202730;--hummingos-surface-2:#252c35;--hummingos-text:#e7edf3;--hummingos-muted:#a9b5c0;--hummingos-border:#3a4652;--hummingos-accent:#5b9fd4;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#00000066}
html{background-color:var(--hummingos-bg);color:var(--hummingos-text)}`;
function Ki(e) {
  const t = (typeof e == "string" ? e : e && typeof e == "object" && "theme" in e ? String(e.theme ?? "") : "").trim().toLowerCase();
  return t === "night" || t === "graphite" || t === "forest" || t === "dark" ? "dark" : "light";
}
function Cs(e) {
  return Ki(e) === "dark" ? "#1b2128" : "#f4f7fb";
}
var DA = `(function () {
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
function LA(e, t) {
  const r = Ki(t), n = `<style id="hummingos-theme">${um}</style><script data-hummingos-theme-bootstrap>window.__HUMMINGOS_THEME__=${JSON.stringify(r)};${DA}<\/script>`, i = String(e ?? ""), o = /<head\b[^>]*>/i.exec(i);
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
var RA = 33554432;
function FA(e, t) {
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
async function HA(e, t) {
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
function jA(e) {
  const { host: t } = e, r = e.extras || {};
  let n = e.iframe, i = e.token, o = new Set(e.permissions || []), a = !1;
  const l = () => {
    try {
      return n.contentWindow;
    } catch {
      return null;
    }
  }, c = (v) => {
    if (a) return;
    const g = l();
    if (g)
      try {
        g.postMessage(v, "*");
      } catch {
      }
  }, u = (v, g) => {
    c({
      __hummingosEvent: !0,
      token: i,
      name: v,
      detail: g === void 0 ? null : g
    });
  }, f = (v) => {
    if (!o.has(v)) throw new ae("HMNG_PERMISSION_DENIED", `Permission "${v}" is not granted to "${e.app.name}". Enable it in HummingOS application settings.`);
  }, d = async (v, g) => {
    switch (v) {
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
        if (!Number.isFinite(b) || !Number.isFinite(S) || b <= 0 || S <= 0) throw new ae("HMNG_BAD_REQUEST", "Window size must be a positive number.");
        return t.window.resize(b, S), !0;
      }
      case "notify":
        return f("notifications"), t.notify(String(g.title ?? "").slice(0, 120), g.body === void 0 || g.body === null ? void 0 : String(g.body).slice(0, 400)), !0;
      case "storage.get": {
        f("storage");
        const b = await t.storage.get(String(g.key ?? ""));
        return { value: b === void 0 ? null : b };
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
        const b = await t.files.read(String(g.path ?? ""));
        if (b == null) return { data: null };
        const S = b instanceof Uint8Array ? b : new Uint8Array(b);
        return { data: Sa(S) };
      }
      case "fs.writeFile": {
        f("storage");
        const b = String(g.path ?? ""), S = g.data === void 0 || g.data === null ? "" : String(g.data), T = g.encoding === "base64" ? Is(S) : S;
        return await t.files.write(b, T), !0;
      }
      case "fs.list":
        return f("storage"), { entries: await t.files.list(g.prefix ? String(g.prefix) : void 0) };
      case "fs.remove":
        return f("storage"), await t.files.remove(String(g.path ?? "")), !0;
      case "downloads.save": {
        f("downloads");
        const b = g.data === void 0 || g.data === null ? "" : String(g.data), S = g.encoding === "base64" ? Is(b) : new TextEncoder().encode(b), T = new Blob([S], { type: String(g.mime || "application/octet-stream") });
        return t.download(String(g.name || "download").replace(/[\\/:*?"<>|]/g, "_"), T), !0;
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
        const b = String(g.permission || "");
        return o.has(b) ? { granted: !0 } : {
          granted: !1,
          reason: "Permissions are granted by the user when the application is installed. Enable this permission in HummingOS application settings."
        };
      }
      case "wasm.features":
        return { features: r.wasmFeatures ? await r.wasmFeatures() : { core: typeof WebAssembly < "u" } };
      case "network.fetch": {
        f("network");
        let b;
        try {
          b = new URL(String(g.url ?? ""));
        } catch {
          throw new ae("HMNG_BAD_REQUEST", "Network requests need an absolute http or https URL.");
        }
        if (b.protocol !== "http:" && b.protocol !== "https:") throw new ae("HMNG_PERMISSION_DENIED", `The "${b.protocol}" URL scheme is not allowed for network requests.`);
        if (r.allowedHosts && r.allowedHosts.length && !FA(b.hostname, r.allowedHosts)) throw new ae("HMNG_PERMISSION_DENIED", `"${b.hostname}" is not in the allowed host list of this application.`);
        const S = {};
        if (g.headers && typeof g.headers == "object") for (const [_, E] of Object.entries(g.headers)) S[_] = String(E);
        const T = {
          method: String(g.method || "GET").toUpperCase(),
          headers: S,
          body: g.body === null || g.body === void 0 ? null : String(g.body)
        }, A = r.fetch ? await r.fetch(b.href, T) : await HA(b.href, T), y = r.maxFetchBytes || RA;
        if (A.bytes.byteLength > y) throw new ae("HMNG_BAD_REQUEST", "The network response is too large for a sandboxed application.");
        return {
          ok: A.ok,
          status: A.status,
          statusText: A.statusText,
          url: A.url,
          headers: A.headers,
          body: Sa(A.bytes)
        };
      }
      case "dialog.message": {
        const b = String(g.title ?? "").slice(0, 120), S = String(g.text ?? "").slice(0, 2e3);
        return r.dialogMessage ? await r.dialogMessage(b, S) : t.notify(b || e.app.name, S), { ok: !0 };
      }
      default:
        throw new ae("HMNG_BAD_REQUEST", `Unknown HummingOS SDK method: "${v}".`);
    }
  }, m = (v) => {
    if (a) return;
    const g = l();
    if (!g || v.source !== g) return;
    const b = v.data;
    if (!b || typeof b != "object" || b.__hummingos !== !0 || b.token !== i) return;
    const S = b.id, T = String(b.method || ""), A = b.params && typeof b.params == "object" ? b.params : {};
    Promise.resolve().then(() => d(T, A)).then((y) => c({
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
        message: Ah(y),
        code: Nb(y) ? y.code : "HMNG_ERROR"
      }
    }));
  };
  window.addEventListener("message", m);
  const h = [];
  try {
    if (typeof t.onThemeChange == "function") {
      const v = t.onThemeChange((g) => u("theme", { theme: g }));
      typeof v == "function" && h.push(v);
    }
  } catch {
  }
  try {
    if (t.messages && typeof t.messages.subscribe == "function") {
      const v = t.messages.subscribe((g, b) => u("app-message", {
        from: g,
        payload: b
      }));
      typeof v == "function" && h.push(v);
    }
  } catch {
  }
  return {
    attach(v, g) {
      n = v, i = g;
    },
    setPermissions(v) {
      o = new Set(v || []), u("permissions", { permissions: Array.from(o) });
    },
    sendEvent: u,
    dispose() {
      if (!a) {
        a = !0, window.removeEventListener("message", m);
        for (const v of h.splice(0)) try {
          v();
        } catch {
        }
      }
    }
  };
}
function BA(e) {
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
  return $A.replace("__HUMMINGOS_CONFIG__", r);
}
var $A = `(function () {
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
})();`, WA = /(\b(?:import|export)\s+(?:[^'";]*?\s+from\s+)?)(['"])([^'"\n]+)\2/g, UA = /(\bimport\s*\(\s*)(['"])([^'"\n]+)\2/g, qA = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
function Ec(e, t, r) {
  const n = (o) => {
    if (!o) return o;
    if (o.startsWith("hmng:/")) return "hmng:/" + (o.slice(6).startsWith("app/") ? o.slice(6) : "app/" + o.slice(6).replace(/^\/+/, ""));
    if (!o.startsWith("./") && !o.startsWith("../") && !o.startsWith("/")) return o;
    const a = o.split("#")[0].split("?")[0], l = yp(t, a), c = [
      l,
      l + ".js",
      l + ".mjs",
      l + "/index.js"
    ];
    for (const u of c) if (u && r[u]) return "hmng:/" + u;
    return o;
  };
  let i = e.replace(WA, (o, a, l, c) => {
    const u = n(c);
    return u === c ? o : `${a}${l}${u}${l}`;
  });
  return i = i.replace(UA, (o, a, l, c) => {
    const u = n(c);
    return u === c ? o : `${a}${l}${u}${l}`;
  }), i;
}
function pa(e, t) {
  return `data:${el(e)};base64,${Sa(t[e])}`;
}
function $i(e, t, r) {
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
  return i.startsWith("app/") ? o = i : i.startsWith("/") ? o = "app/" + i.replace(/^\/+/, "") : o = yp(t, i), o && r[o] ? o : null;
}
function Oc(e, t, r) {
  return e.replace(qA, (n, i, o) => {
    const a = $i(o, t, r);
    return a ? `url("${pa(a, r)}")` : n;
  });
}
function ZA(e, t, r) {
  return e.split(",").map((n) => {
    const i = n.trim();
    if (!i) return i;
    const o = i.split(/\s+/), a = $i(o[0], t, r);
    return a && (o[0] = pa(a, r)), o.join(" ");
  }).join(", ");
}
function GA(e, t) {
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
    `style-src ${a.join(" ")}`,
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
var VA = `(function () {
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
function fm() {
  const e = globalThis.crypto;
  if (e?.getRandomValues) {
    const t = /* @__PURE__ */ new Uint8Array(16);
    return e.getRandomValues(t), Array.from(t, (r) => r.toString(16).padStart(2, "0")).join("");
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function KA(e, t, r) {
  const n = ed(e.name), i = "hmng:/" + r;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${n}</title><style>html,body{margin:0;height:100%;font-family:system-ui,sans-serif}#hmng-root{height:100%}</style></head>
<body data-hmng-entry="${t}"><div id="hmng-root"></div>
<script type="module">import '${ed(i)}';<\/script>
</body>
</html>`;
}
function JA(e, t) {
  const r = e.head, n = r.querySelector("meta[charset]");
  let i = n || null;
  const o = n ? n.nextSibling : r.firstChild;
  for (const a of t)
    i ? r.insertBefore(a, i.nextSibling) : r.insertBefore(a, o), i = a;
}
function YA(e, t, r, n) {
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
  const a = o.head;
  if (a.querySelectorAll("meta[http-equiv]").forEach((h) => {
    String(h.getAttribute("http-equiv")).toLowerCase() === "content-security-policy" && h.remove();
  }), o.querySelectorAll("base").forEach((h) => h.remove()), !a.querySelector("meta[charset]")) {
    const h = o.createElement("meta");
    h.setAttribute("charset", "utf-8"), a.insertBefore(h, a.firstChild);
  }
  if (!o.querySelector("title")) {
    const h = o.createElement("title");
    h.textContent = n.manifest.name || n.manifest.id, a.appendChild(h);
  }
  const l = t;
  for (const h of Array.from(o.querySelectorAll("link[href]"))) {
    if (!String(h.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const v = h.getAttribute("href") || "", g = $i(v, l, r);
    if (!g) {
      /^(https?:)?\/\//i.test(v) && h.remove();
      continue;
    }
    const b = o.createElement("style"), S = h.getAttribute("media");
    S && b.setAttribute("media", S), b.setAttribute("data-hmng-href", v), b.textContent = Oc(fn(r[g]), g, r), h.replaceWith(b);
  }
  for (const h of Array.from(o.querySelectorAll("style"))) h.textContent = Oc(h.textContent || "", l, r);
  for (const h of Array.from(o.querySelectorAll("script"))) {
    const v = h.getAttribute("src");
    if (v) {
      const S = $i(v, l, r);
      if (!S) {
        /^(https?:)?\/\//i.test(v) && h.remove();
        continue;
      }
      const T = String(h.getAttribute("type") || "").toLowerCase(), A = o.createElement("script");
      T === "module" && A.setAttribute("type", "module");
      const y = fn(r[S]);
      A.textContent = T === "module" || /^(text|application)\/(javascript|ecmascript)/.test(T) || !T ? Ec(y, S, r) : y, h.replaceWith(A);
      continue;
    }
    const g = String(h.getAttribute("type") || "").toLowerCase(), b = h.textContent || "";
    (g === "module" || /\bimport\s*[({'"]/.test(b)) && (h.textContent = Ec(b, l, r));
  }
  for (const [h, v] of [
    ["img", "src"],
    ["source", "src"],
    ["audio", "src"],
    ["video", "src"],
    ["video", "poster"],
    ["track", "src"],
    ["input", "src"],
    ["embed", "src"],
    ["object", "data"]
  ]) for (const g of Array.from(o.querySelectorAll(`${h}[${v}]`))) {
    const b = $i(g.getAttribute(v) || "", l, r);
    b && g.setAttribute(v, pa(b, r));
  }
  for (const h of Array.from(o.querySelectorAll("link[href]"))) {
    if (String(h.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const v = $i(h.getAttribute("href") || "", l, r);
    v && h.setAttribute("href", pa(v, r));
  }
  for (const h of Array.from(o.querySelectorAll("img[srcset], source[srcset]"))) {
    const v = h.getAttribute("srcset") || "";
    h.setAttribute("srcset", ZA(v, l, r));
  }
  for (const h of Array.from(o.querySelectorAll("use, image"))) for (const v of ["href", "xlink:href"]) {
    const g = h.getAttribute(v);
    if (!g) continue;
    const b = g.indexOf("#"), S = b >= 0 ? g.slice(0, b) : g, T = b >= 0 ? g.slice(b) : "", A = $i(S, l, r);
    A && h.setAttribute(v, pa(A, r) + T);
  }
  const c = o.createElement("meta");
  c.setAttribute("http-equiv", "Content-Security-Policy"), c.setAttribute("content", n.csp);
  const u = o.createElement("script");
  u.setAttribute("type", "application/json"), u.setAttribute("id", "hmng-vfs"), u.textContent = n.payloadJson;
  const f = o.createElement("style");
  f.setAttribute("data-hmng", "theme"), f.textContent = n.themeCss;
  const d = o.createElement("script");
  d.setAttribute("data-hmng", "bootstrap"), d.textContent = VA;
  const m = o.createElement("script");
  return m.setAttribute("data-hmng", "sdk"), m.textContent = n.sdkSource, JA(o, [
    c,
    u,
    f,
    d,
    m
  ]), `<!doctype html>
` + o.documentElement.outerHTML;
}
function XA(e, t, r, n) {
  const i = {
    token: t,
    theme: n,
    files: {},
    imports: r
  };
  for (const o of Object.keys(e).filter((a) => a.startsWith("app/")).sort()) {
    const a = e[o], l = el(o), c = o.toLowerCase();
    c.endsWith(".css") ? i.files[o] = {
      encoding: "text",
      data: Oc(fn(a), o, e),
      mime: l
    } : /\.m?js$/i.test(c) ? i.files[o] = {
      encoding: "text",
      data: Ec(fn(a), o, e),
      mime: "text/javascript"
    } : b1(o) && l !== "application/wasm" ? i.files[o] = {
      encoding: "text",
      data: fn(a),
      mime: l
    } : i.files[o] = {
      encoding: "base64",
      data: Sa(a),
      mime: l
    };
  }
  return i;
}
async function QA(e, t) {
  const r = {};
  for (const [n, i] of Object.entries(e.imports || {})) {
    let o = null;
    if (typeof t == "function" ? o = await t(i) : t && (o = t[i] ?? null), !o) throw new ae("HMNG_UNSUPPORTED_RUNTIME", `This application needs the shared runtime module "${i}" for "${n}", but it is not available.`);
    r[n] = o;
  }
  return r;
}
function Mu(e, t) {
  if (!t) return e.slice();
  const r = new Set(e);
  return Array.from(new Set(t.filter((n) => r.has(n))));
}
function dm(e, t, r, n, i, o) {
  const { manifest: a, files: l, entry: c, features: u } = e, f = Ki(vd(t.host)), d = XA(l, n, i, f), m = JSON.stringify(d).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  let h;
  c.kind === "html" ? h = fn(l[c.path] || /* @__PURE__ */ new Uint8Array()) : h = KA(a, c.kind, c.path);
  const v = BA({
    token: n,
    app: {
      id: a.id,
      name: a.name,
      version: a.version
    },
    permissions: o,
    theme: f,
    wasmFeatures: { ...u }
  }), g = YA(h, c.path, l, {
    manifest: a,
    csp: GA(a, o),
    payloadJson: m,
    sdkSource: v,
    themeCss: um
  }), b = document.createElement("iframe");
  b.className = "hmng-app-frame", b.title = t.title || a.name || a.id, b.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups allow-downloads"), b.setAttribute("allow", "fullscreen; autoplay; clipboard-read; clipboard-write"), b.dataset.hmngApp = a.id, b.style.cssText = `display:block;width:100%;height:100%;border:0;background:${Cs(f)};color-scheme:${f}`, t.container.appendChild(b);
  const S = {
    ...t.host,
    app: {
      id: a.id,
      name: a.name,
      version: a.version
    },
    permissions: o,
    theme: () => Ki(vd(t.host)),
    onThemeChange: (E) => {
      if (typeof t.host.onThemeChange != "function") return () => {
      };
      const I = t.host.onThemeChange((C) => {
        const z = Ki(C);
        try {
          b.style.background = Cs(z), b.style.colorScheme = z;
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
    T = jA({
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
  const A = (E) => {
    try {
      if (E.source !== b.contentWindow) return;
    } catch {
      return;
    }
    const I = E.data;
    if (!(!I || I.__hummingosRuntime !== !0 || I.token !== n)) {
      if (I.type === "error") {
        const C = String(I.message || "Application error");
        console.error(`[HMNG] ${a.name}: ${C}`), t.onError?.(C);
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
  window.addEventListener("message", A);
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
    sendEvent(E, I) {
      T.sendEvent(E, I);
    },
    setPermissions(E) {
      const I = Mu(a.permissions, E);
      S.permissions = I, T.setPermissions(I);
    },
    dispose() {
      if (!y) {
        y = !0, window.removeEventListener("message", A), T.dispose();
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
    throw _.dispose(), new ae("HMNG_LAUNCH", `The application page could not be created: ${Ah(E)}`);
  }
  return _;
}
function vd(e) {
  try {
    return e.theme ? e.theme() : "light";
  } catch {
    return "light";
  }
}
async function hm(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || !(e.packageBytes instanceof Uint8Array)) throw new ae("HMNG_BAD_REQUEST", "launchHmngApp needs package bytes.");
  if (!e.container) throw new ae("HMNG_BAD_REQUEST", "launchHmngApp needs a container element.");
  const r = await Gi(e.packageBytes), n = cm(), i = NA(r.manifest, n, r.moduleIndex);
  if (!i.ok) throw new ae("HMNG_CAPABILITY", i.messages.join(" ") || "This application cannot run in this browser.");
  const o = OA(r.manifest.entry, n), a = await QA(r.manifest, e.sharedModules), l = {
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
  return dm(l, e, t, fm(), a, c);
}
async function eI(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || typeof e.html != "string") throw new ae("HMNG_BAD_REQUEST", "launchHtmlApp needs HTML content.");
  if (!e.container) throw new ae("HMNG_BAD_REQUEST", "launchHtmlApp needs a container element.");
  const r = md(e.htmlBasePath || "app/index.html");
  if (!r.startsWith("app/")) throw new ae("HMNG_UNSAFE_PATH", `HTML entry must be under app/: "${r}".`);
  const n = {};
  for (const [c, u] of Object.entries(e.files || {})) {
    const f = md(c);
    f.startsWith("app/") && (n[f] = typeof u == "string" ? Yf(u) : new Uint8Array(u));
  }
  n[r] = Yf(e.html);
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
  return dm(a, e, t, fm(), {}, l);
}
async function tI(e, t) {
  return import(
    /* @vite-ignore */
    new URL(`./assets/platform/${e}.js?v=${encodeURIComponent(t)}`, document.baseURI).href
  );
}
var rI = /* @__PURE__ */ j('<div class="hmng-overlay" role="status">Loading App Studio…</div>'), nI = /* @__PURE__ */ j('<div class="hmng-error" role="alert"><b>App Studio could not start</b> <p> </p> <button type="button">Close window</button></div>'), iI = /* @__PURE__ */ j('<div class="studio-host-wrap"><div class="studio-host"></div> <!> <!></div>');
function oI(e, t) {
  xt(t, !0);
  let r, n = /* @__PURE__ */ U(!0), i = /* @__PURE__ */ U(""), o = null, a = !1;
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
        set: (z, W) => {
          I.set(z, W);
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
        write: (z, W) => {
          C.set(z, typeof W == "string" ? new TextEncoder().encode(W) : W);
        },
        list: (z) => Array.from(C.keys()).filter((W) => !z || W.startsWith(z)),
        remove: (z) => {
          C.delete(z);
        }
      },
      notify: (z, W) => t.controller.notify(z, W),
      download: (z, W) => t.controller.downloadBlob(z, W),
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
    const W = () => {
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
    }, q = {
      showHtml(re) {
        if (z) return;
        W();
        const Z = Ki(t.controller.prefs.theme);
        E = document.createElement("iframe"), E.className = "aw-preview-frame", E.title = "App preview", E.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups"), E.style.cssText = `display:block;width:100%;height:100%;border:0;background:${Cs(Z)};color-scheme:${Z}`;
        const ge = (ce) => {
          const Te = Ki(ce);
          if (E) {
            E.style.background = Cs(Te), E.style.colorScheme = Te;
            try {
              E.contentWindow?.postMessage({
                __hummingosTheme: !0,
                theme: Te
              }, "*");
            } catch {
            }
          }
        };
        E.srcdoc = LA(re, Z), E.addEventListener("load", () => ge(t.controller.prefs.theme)), C = t.controller.onThemeChange(ge), _.append(E);
      },
      async showHmng(re) {
        if (!z) {
          W();
          try {
            const Z = await Gi(re);
            if (z) return;
            const ge = m(Z.manifest.id, Z.manifest.name);
            ge.permissions = Z.manifest.permissions.slice(), I = await hm({
              packageBytes: re,
              container: _,
              appId: Z.manifest.id,
              title: Z.manifest.name,
              permissions: Z.manifest.permissions.slice(),
              host: ge,
              sharedModules: t.controller.resolveSharedModule,
              dialogMessage: (ce, Te) => t.controller.notify(ce, Te),
              onError: (ce) => console.error("[HummingOS App Studio preview] " + ce)
            }), z && (I.dispose(), I = null);
          } catch (Z) {
            throw Z instanceof Error ? Z : new Error(String(Z));
          }
        }
      },
      dispose() {
        z = !0, W(), l.delete(le);
      }
    }, le = () => q.dispose();
    return l.add(le), q;
  }
  const v = {
    listApps: () => t.controller.apps.map(u),
    async readAppFiles(_) {
      const E = t.controller.appFor(_);
      if (!E) return null;
      const I = u(E);
      try {
        if (E.runtime === "html") {
          const z = [];
          for (const [W, q] of Object.entries(E.files || {})) typeof q == "string" && z.push({
            name: W,
            kind: f(W),
            content: q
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
            const W = await Gi(new Uint8Array(await z.arrayBuffer())), q = [];
            for (const [le, re] of Object.entries(W.files)) {
              const Z = le.replace(/^app\//, ""), ge = f(Z);
              q.push(ge === "text" ? {
                name: Z,
                kind: ge,
                content: d(re)
              } : {
                name: Z,
                kind: ge
              });
            }
            return {
              info: I,
              files: q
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
          const W = [{
            name: "index.html",
            kind: "text",
            content: await z.text()
          }], q = E.icon || E.iconFallback || "";
          if (q && !/^data:/i.test(q)) {
            const le = q.split("/").slice(-2).join("/");
            W.push({
              name: le,
              kind: "image",
              url: q
            });
          }
          return {
            info: I,
            files: W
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
      const _ = await tI("studio", t.controller.version);
      if (a) return;
      if (typeof _.mountAppStudio != "function") throw new Error("The App Studio module did not load correctly.");
      o = _.mountAppStudio(r, v), w(n, !1);
    } catch (_) {
      if (a) return;
      w(n, !1), w(i, _ instanceof Error ? _.message : String(_), !0), console.error("[HummingOS] App Studio could not load", _);
    }
  }), Ei(() => {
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
  var g = iI(), b = x(g);
  wt(b, (_) => r = _, () => r);
  var S = p(b, 2), T = (_) => {
    var E = rI();
    N(_, E);
  };
  ie(S, (_) => {
    s(n) && !s(i) && _(T);
  });
  var A = p(S, 2), y = (_) => {
    var E = nI(), I = p(x(E), 2), C = D(I, !0), z = p(I, 2);
    k(E), G(() => R(C, s(i))), M("click", z, () => t.controller.closeWindow(t.win.id)), N(_, E);
  };
  ie(A, (_) => {
    s(i) && _(y);
  }), k(g), N(e, g), At();
}
Yt(["click"]);
var aI = /* @__PURE__ */ j('<div class="hmng-overlay" role="status"> </div>'), sI = /* @__PURE__ */ j('<div class="hmng-error" role="alert"><b> </b> <p> </p> <button type="button">Close window</button></div>'), lI = /* @__PURE__ */ j('<div class="hmng-app-wrap"><div class="hmng-host"></div> <!> <!></div>');
function cI(e, t) {
  xt(t, !0);
  let r, n = /* @__PURE__ */ U(""), i = /* @__PURE__ */ U(!0), o = null, a = !1;
  const l = /* @__PURE__ */ pe(() => t.app.grantedPermissions || []);
  ir(() => {
    const v = s(l);
    try {
      o?.setPermissions(v.slice());
    } catch {
    }
  }), Ar(async () => {
    try {
      const v = t.controller.createHostBridge(t.app, s(l).slice(), t.win.id), g = (b) => {
        console.error("[HummingOS] " + t.app.name + " reported an error: " + b);
      };
      if (t.app.runtime === "hmng") {
        if (!t.controller.storage?.appReadPackage) throw new Error("Application storage is not available.");
        const b = await t.controller.storage.appReadPackage(t.app.id);
        if (!b) throw new Error("The application package is missing. Install the application again.");
        const S = new Uint8Array(await b.arrayBuffer());
        if (a) return;
        o = await hm({
          packageBytes: S,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          permissions: s(l).slice(),
          host: v,
          sharedModules: t.controller.resolveSharedModule,
          dialogMessage: (T, A) => t.controller.notify(T, A),
          onError: g
        });
      } else {
        const b = t.app.files && typeof t.app.files == "object" ? t.app.files : {}, S = String(t.app.entry || "app/index.html").replace(/^app\//, "") || "index.html", T = typeof b[S] == "string" ? b[S] : typeof t.app.html == "string" && t.app.html ? t.app.html : typeof b["index.html"] == "string" ? b["index.html"] : "";
        if (!T.trim()) throw new Error("This HTML application has no entry page.");
        const A = {};
        for (const [y, _] of Object.entries(b))
          typeof _ == "string" && (A["app/" + y.replace(/^\.?\//, "")] = _);
        if (A["app/" + S] = T, a) return;
        o = await eI({
          html: T,
          files: A,
          htmlBasePath: "app/" + S,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          window: t.app.window,
          host: v,
          dialogMessage: (y, _) => t.controller.notify(y, _),
          onError: g
        });
      }
      a ? (o?.dispose(), o = null) : w(i, !1);
    } catch (v) {
      if (a) return;
      w(i, !1), w(n, v instanceof Error ? v.message : String(v), !0), console.error("[HummingOS] " + t.app.name + " could not start", v);
    }
  }), Ei(() => {
    a = !0;
    try {
      o?.dispose();
    } catch {
    }
    o = null;
  });
  var c = lI(), u = x(c);
  wt(u, (v) => r = v, () => r);
  var f = p(u, 2), d = (v) => {
    var g = aI(), b = D(g);
    G(() => R(b, `Starting ${t.app.name ?? ""}…`)), N(v, g);
  };
  ie(f, (v) => {
    s(i) && !s(n) && v(d);
  });
  var m = p(f, 2), h = (v) => {
    var g = sI(), b = x(g), S = D(b), T = p(b, 2), A = D(T, !0), y = p(T, 2);
    k(g), G(() => {
      R(S, `${t.app.name ?? ""} could not start`), R(A, s(n));
    }), M("click", y, () => t.controller.closeWindow(t.win.id)), N(v, g);
  };
  ie(m, (v) => {
    s(n) && v(h);
  }), k(c), G(() => J(u, "data-hmng-host", t.app.id)), N(e, c), At();
}
Yt(["click"]);
var uI = /* @__PURE__ */ j('<div class="os-app-missing">This application is not available.</div>');
function fI(e, t) {
  xt(t, !0);
  let r = Xn(t, "controller", 7), n = /* @__PURE__ */ U(0);
  ir(() => {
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
  ]), o = (m) => new Proxy(m, { get(h, v) {
    const g = h[v];
    return typeof g != "function" ? g : i.has(String(v)) ? async (...b) => {
      const S = await g.apply(h, b);
      return r().systemFilesChanged(), S;
    } : g.bind(h);
  } }), a = {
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
  ir(() => {
    const m = r().storage;
    m && typeof m.readFile == "function" && (a.storage = o(m));
  });
  var l = Yr(), c = Ot(l), u = (m) => {
    var h = Yr(), v = Ot(h), g = (I) => {
      ax(I, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, b = (I) => {
      Fx(I, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, S = (I) => {
      qx(I, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, T = (I) => {
      Vx(I, {});
    }, A = (I) => {
      var C = Yr(), z = Ot(C);
      yh(z, () => t.win.id, (W) => {
        l2(W, { get api() {
          return a;
        } });
      }), N(I, C);
    }, y = (I) => {
      O2(I, { get controller() {
        return r();
      } });
    }, _ = (I) => {
      yA(I, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, E = (I) => {
      oI(I, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    };
    ie(v, (I) => {
      t.app.component === "browser" ? I(g) : t.app.component === "files" ? I(b, 1) : t.app.component === "editor" ? I(S, 2) : t.app.component === "calculator" ? I(T, 3) : t.app.component === "console" ? I(A, 4) : t.app.component === "settings" ? I(y, 5) : t.app.component === "games" ? I(_, 6) : t.app.component === "studio" && I(E, 7);
    }), N(m, h);
  }, f = (m) => {
    cI(m, {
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
    var h = uI();
    N(m, h);
  };
  ie(c, (m) => {
    t.app?.runtime === "builtin" ? m(u) : t.app ? m(f, 1) : m(d, -1);
  }), N(e, l), At();
}
var dI = /* @__PURE__ */ j('<span class="os-window-app-icon"><!></span>'), hI = /* @__PURE__ */ j('<section role="dialog"><header class="os-window-titlebar"><div class="os-window-caption"><!> <strong> </strong></div> <div class="os-window-controls"><button type="button" data-window-action="minimize" title="Minimize" aria-label="Minimize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5h8" stroke="currentColor" stroke-width="1.4"></path></svg></button> <button type="button" data-window-action="maximize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.4"></rect></svg></button> <button type="button" data-window-action="close" class="close" title="Close" aria-label="Close"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.4"></path></svg></button></div></header> <div class="os-window-body"><!></div></section>');
function pI(e, t) {
  xt(t, !0);
  const r = /* @__PURE__ */ pe(() => t.controller.appFor(t.win.appId));
  let n, i = /* @__PURE__ */ U(!1), o = null, a = {
    width: t.win.width,
    height: t.win.height
  };
  function l(I) {
    if (I.button !== 0 || t.win.maximized) return;
    const C = I.target;
    if (C.closest("button") || C.closest(".humming-browser-tab") || C.closest(".humming-browser-tabbar")) return;
    t.controller.focusWindow(t.win.id);
    const z = I.currentTarget, W = {
      x: I.clientX,
      y: I.clientY,
      left: t.win.left,
      top: t.win.top
    };
    w(i, !0);
    try {
      z.setPointerCapture(I.pointerId);
    } catch {
    }
    const q = (re) => {
      if (re.pointerId !== I.pointerId) return;
      const Z = t.controller.uiScale || 1;
      t.controller.moveWindow(t.win.id, W.left + (re.clientX - W.x) / Z, W.top + (re.clientY - W.y) / Z);
    }, le = (re) => {
      re.pointerId === I.pointerId && (w(i, !1), z.removeEventListener("pointermove", q), z.removeEventListener("pointerup", le), z.removeEventListener("pointercancel", le));
    };
    z.addEventListener("pointermove", q), z.addEventListener("pointerup", le), z.addEventListener("pointercancel", le);
  }
  function c() {
    typeof ResizeObserver > "u" || !n || (o = new ResizeObserver(() => {
      if (!n || t.win.maximized) return;
      const I = n.getBoundingClientRect(), C = t.controller.uiScale || 1, z = Math.round(I.width / C), W = Math.round(I.height / C);
      Math.abs(z - t.win.width) < 2 && Math.abs(W - t.win.height) < 2 || z === a.width && W === a.height || (a = {
        width: z,
        height: W
      }, t.controller.resizeWindow(t.win.id, z, W));
    }), o.observe(n));
  }
  ir(() => {
    n && !o && c();
  }), Ei(() => {
    o?.disconnect(), o = null;
  });
  var u = hI();
  let f;
  var d = x(u), m = x(d), h = x(m), v = (I) => {
    var C = dI(), z = x(C);
    Mn(z, {
      get app() {
        return s(r);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), k(C), G(() => J(C, "data-app-icon", t.win.appId)), N(I, C);
  };
  ie(h, (I) => {
    s(r) && I(v);
  });
  var g = p(h, 2), b = D(g, !0);
  k(m);
  var S = p(m, 2), T = x(S), A = p(T, 2), y = p(A, 2);
  k(S), k(d);
  var _ = p(d, 2), E = x(_);
  fI(E, {
    get controller() {
      return t.controller;
    },
    get win() {
      return t.win;
    },
    get app() {
      return s(r);
    }
  }), k(_), k(u), wt(u, (I) => n = I, () => n), G((I) => {
    f = Ke(u, 1, "os-window", null, f, {
      maximized: t.win.maximized,
      minimized: t.win.minimized,
      dragging: s(i)
    }), J(u, "data-app", t.win.appId), J(u, "data-window", t.win.id), J(u, "aria-label", t.win.title), Jn(u, I), R(b, t.win.title), J(A, "title", t.win.maximized ? "Restore" : "Maximize"), J(A, "aria-label", t.win.maximized ? "Restore" : "Maximize"), J(_, "id", `body-${t.win.id}`);
  }, [() => `left:${t.win.left}px;top:${t.win.top}px;width:${t.win.width}px;height:${t.win.height}px;z-index:${t.win.z};min-width:${Math.min(t.win.width, Math.max(290, s(r)?.window.minWidth || 0))}px;min-height:${Math.min(t.win.height, Math.max(210, s(r)?.window.minHeight || 0))}px`]), M("pointerdown", u, () => t.controller.focusWindow(t.win.id)), M("pointerdown", d, l), M("dblclick", d, (I) => {
    I.target.closest("button,.humming-browser-tab,.humming-browser-tabbar") || t.controller.toggleMaximize(t.win.id);
  }), M("click", T, (I) => {
    I.stopPropagation(), t.controller.minimizeWindow(t.win.id);
  }), M("click", A, (I) => {
    I.stopPropagation(), t.controller.toggleMaximize(t.win.id);
  }), M("click", y, (I) => {
    I.stopPropagation(), t.controller.closeWindow(t.win.id);
  }), N(e, u), At();
}
Yt([
  "pointerdown",
  "dblclick",
  "click"
]);
var Pc = 0;
function pm() {
  return performance.now() - Pc >= 400 ? !1 : (Pc = 0, !0);
}
function gd(e, t, r) {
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
  return Vi((t - o) / i - 70 / 2, (r - a) / i - 76 / 2, 70, 76);
}
function vm(e, t, r, n) {
  if (e.button !== 0) return;
  const i = e.clientX, o = e.clientY, a = e.pointerId;
  let l = null, c = !1;
  function u(g) {
    document.querySelector(".os-root")?.classList.toggle("os-app-dragging", g);
  }
  function f(g) {
    document.querySelector(".os-taskbar")?.classList.toggle("os-app-drop-target", g && n.source === "launcher");
  }
  function d(g) {
    if (g.pointerId !== a || !c && Math.hypot(g.clientX - i, g.clientY - o) < 6) return;
    if (!c) {
      c = !0, u(!0);
      const S = Es(t, r.prefs.hummingbirdIcons) || Np(t);
      l = document.createElement("div"), l.className = "os-app-drag-ghost";
      const T = document.createElement("img");
      T.src = S, T.alt = "", T.draggable = !1, l.append(T), document.body.append(l);
    }
    g.preventDefault(), l && (l.style.left = g.clientX + "px", l.style.top = g.clientY + "px");
    const b = gd(g.clientX, g.clientY, n.source);
    f(b === "taskbar"), n.onMove?.(b, g.clientX, g.clientY);
  }
  function m(g, b) {
    g.pointerId === a && (window.removeEventListener("pointermove", d, !0), window.removeEventListener("pointerup", h, !0), window.removeEventListener("pointercancel", v, !0), u(!1), c && (Pc = performance.now(), f(!1), l?.remove(), l = null, b || n.onDrop?.(gd(g.clientX, g.clientY, n.source), g.clientX, g.clientY)));
  }
  function h(g) {
    m(g, !1);
  }
  function v(g) {
    m(g, !0);
  }
  window.addEventListener("pointermove", d, !0), window.addEventListener("pointerup", h, !0), window.addEventListener("pointercancel", v, !0);
}
var mI = /* @__PURE__ */ j('<img alt=""/>'), vI = /* @__PURE__ */ j('<button type="button"><span> </span><b> </b></button>'), gI = /* @__PURE__ */ j('<button class="os-launch-item" type="button"><span class="os-app-icon"><!></span> <b> </b></button>'), bI = /* @__PURE__ */ j('<p class="os-no-results"> </p>'), wI = /* @__PURE__ */ j('<button type="button" data-action="logout" class="os-logout-button" title="Lock the desktop">Lock</button>'), _I = /* @__PURE__ */ j('<section class="os-launcher" id="os-launcher" role="dialog" aria-label="Applications"><div class="os-menu-header"><button class="os-launch-user" id="os-user-button" type="button"><span class="os-user-avatar" id="os-user-avatar"><!></span> <span id="os-user-name"> </span></button> <label class="os-launch-search"><input type="search" id="os-launch-search" placeholder="Search..." autocomplete="off" spellcheck="false"/></label> <button class="os-menu-close" type="button" aria-label="Close">×</button></div> <div class="os-menu-content"><aside class="os-launch-categories" id="os-launch-categories"></aside> <div class="os-launch-main"><div class="os-launch-section-heading" id="os-launch-section-heading"> </div> <div class="os-launch-grid" id="os-launch-grid"><!></div></div></div> <div class="os-launch-footer"><button type="button" class="os-launch-brand" aria-label="About HummingOS" title="About HummingOS"><img src="./assets/humming.png" alt=""/></button> <div class="os-launch-footer-actions"><!> <button type="button" data-action="startup">Startup</button></div></div></section>');
function yI(e, t) {
  xt(t, !0);
  let r = Xn(t, "controller", 7), n, i;
  const o = /* @__PURE__ */ pe(() => {
    const te = r().launcherQuery.trim().toLowerCase();
    return r().apps.filter((oe) => te ? `${oe.name} ${oe.description} ${oe.category}`.toLowerCase().includes(te) : r().launcherCategory === "Favorites" ? oe.favorite : r().launcherCategory === "All Applications" || oe.category === r().launcherCategory);
  }), a = /* @__PURE__ */ pe(() => r().launcherQuery.trim() ? "Search Results" : r().launcherCategory);
  function l() {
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
  function c(te) {
    r().launcherCategory = te, r().launcherQuery = "", l();
  }
  function u(te, oe) {
    if (te.button === 0) {
      try {
        te.currentTarget.setPointerCapture(te.pointerId);
      } catch {
      }
      vm(te, oe, r(), {
        source: "launcher",
        onDrop: (Ee, fe, xe) => {
          Ee === "taskbar" ? (r().pinApp(oe.id), r().toggleLauncher(!1), r().showToast(oe.name + " added to taskbar")) : Ee === "desktop" && (r().addDesktopApp(oe.id, mm(r(), fe, xe)), r().toggleLauncher(!1), r().showToast(oe.name + " added to desktop"));
        }
      });
    }
  }
  function f(te) {
    pm() || r().openApp(te.id);
  }
  ir(() => {
    r().launcherOpen && l();
  });
  var d = _I(), m = x(d), h = x(m), v = x(h), g = x(v), b = (te) => {
    var oe = mI();
    G(() => J(oe, "src", r().avatar)), N(te, oe);
  }, S = (te) => {
    var oe = un();
    G((Ee) => R(oe, Ee), [() => (r().activeAccount?.name || "S").charAt(0).toUpperCase()]), N(te, oe);
  };
  ie(g, (te) => {
    r().avatar ? te(b) : te(S, -1);
  }), k(v);
  var T = p(v, 2), A = D(T, !0);
  k(h);
  var y = p(h, 2), _ = x(y);
  Ue(_), wt(_, (te) => n = te, () => n), k(y);
  var E = p(y, 2);
  k(m);
  var I = p(m, 2), C = x(I);
  it(C, 21, () => FS, (te) => te.id, (te, oe) => {
    var Ee = vI();
    let fe;
    var xe = x(Ee), Oe = D(xe, !0), Re = p(xe), Le = D(Re, !0);
    k(Ee), G((qe) => {
      J(Ee, "data-launch-category", s(oe).id), fe = Ke(Ee, 1, "", null, fe, { active: qe }), R(Oe, s(oe).icon), R(Le, s(oe).label);
    }, [() => !r().launcherQuery.trim() && r().launcherCategory === s(oe).id]), M("click", Ee, () => c(s(oe).id)), N(te, Ee);
  }), k(C);
  var z = p(C, 2), W = x(z), q = D(W, !0), le = p(W, 2), re = x(le), Z = (te) => {
    var oe = Yr(), Ee = Ot(oe);
    it(Ee, 17, () => s(o), (fe) => fe.id, (fe, xe) => {
      var Oe = gI(), Re = x(Oe), Le = x(Re);
      Mn(Le, {
        get app() {
          return s(xe);
        },
        get hummingbird() {
          return r().prefs.hummingbirdIcons;
        }
      }), k(Re);
      var qe = p(Re, 2), ft = D(qe, !0);
      k(Oe), G(() => {
        J(Oe, "data-launch-app", s(xe).id), J(Re, "data-app-icon", s(xe).id), R(ft, s(xe).name);
      }), M("pointerdown", Oe, (Be) => u(Be, s(xe))), M("click", Oe, () => f(s(xe))), N(fe, Oe);
    }), N(te, oe);
  }, ge = (te) => {
    var oe = bI(), Ee = D(oe, !0);
    G((fe) => R(Ee, fe), [() => r().launcherQuery.trim() ? "No applications match your search." : "No applications in this category yet."]), N(te, oe);
  };
  ie(re, (te) => {
    s(o).length ? te(Z) : te(ge, -1);
  }), k(le), k(z), k(I);
  var ce = p(I, 2), Te = x(ce), Me = p(Te, 2), ze = x(Me), $ = (te) => {
    var oe = wI();
    M("click", oe, () => r().logout()), N(te, oe);
  };
  ie(ze, (te) => {
    r().activeAccount && te($);
  });
  var me = p(ze, 2);
  k(Me), k(ce), k(d), wt(d, (te) => i = te, () => i), G(() => {
    J(h, "title", r().activeAccount ? "Signed in as " + r().activeAccount.name : "Sign in"), R(A, r().activeAccount?.name || "Sign in"), R(q, s(a));
  }), M("click", h, () => r().openSignInPrompt()), mr(_, () => r().launcherQuery, (te) => r().launcherQuery = te), M("click", E, () => r().toggleLauncher(!1)), M("click", Te, () => {
    r().toggleLauncher(!1), r().openAbout();
  }), M("click", me, () => r().returnToStartup()), N(e, d), At();
}
Yt(["click", "pointerdown"]);
var bd = /* @__PURE__ */ j("<span> </span>"), kI = /* @__PURE__ */ j('<span class="blank"></span>'), SI = /* @__PURE__ */ j('<section class="os-quick-panel" id="os-quick" role="dialog" aria-label="Quick settings"><div class="os-panel-heading"><strong>Quick settings</strong> <small> </small></div> <div class="os-quick-clock"><span class="os-quick-time"> </span> <span class="os-quick-date"> </span></div> <div class="os-quick-grid"><button type="button"><span class="os-quick-icon os-quick-theme-glyph" aria-hidden="true"></span><b>Appearance</b></button> <button type="button"><span class="os-quick-icon" aria-hidden="true"><!></span><b>Games</b></button> <button type="button"><span class="os-quick-icon" aria-hidden="true"><!></span><b>Browser</b></button> <button type="button"><span class="os-quick-icon" aria-hidden="true"><!></span><b>Settings</b></button></div> <div class="os-quick-section"><b>Calendar</b> <div class="os-quick-calendar"><div class="os-quick-calendar-head"><span> </span></div> <div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div> <div class="os-quick-section"><b>Network</b> <dl class="os-quick-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>State</dt><dd> </dd></div></dl></div></section>');
function xI(e, t) {
  xt(t, !0);
  let r = /* @__PURE__ */ U(He(/* @__PURE__ */ new Date())), n = null;
  Ar(() => (w(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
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
  ], o = /* @__PURE__ */ pe(() => s(r).toLocaleDateString(void 0, {
    month: "long",
    year: "numeric"
  })), a = /* @__PURE__ */ pe(() => {
    const ve = s(r).getFullYear(), Pe = s(r).getMonth(), pt = (new Date(ve, Pe, 1).getDay() + 6) % 7, lt = new Date(ve, Pe + 1, 0).getDate(), Ve = [];
    for (let B = 0; B < pt; B++) Ve.push(null);
    for (let B = 1; B <= lt; B++) Ve.push(B);
    for (; Ve.length % 7; ) Ve.push(null);
    return Ve;
  }), l = /* @__PURE__ */ pe(() => s(r).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long"
  })), c = /* @__PURE__ */ pe(() => s(r).getDate()), u = /* @__PURE__ */ pe(() => t.controller.clock.time || s(r).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit"
  }));
  var f = SI(), d = x(f), m = p(x(d), 2), h = D(m, !0);
  k(d);
  var v = p(d, 2), g = x(v), b = D(g, !0), S = p(g, 2), T = D(S, !0);
  k(v);
  var A = p(v, 2), y = x(A), _ = p(y, 2), E = x(_), I = x(E);
  {
    let ve = /* @__PURE__ */ pe(() => t.controller.appFor("games"));
    Mn(I, {
      get app() {
        return s(ve);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    });
  }
  k(E), zr(), k(_);
  var C = p(_, 2), z = x(C), W = x(z);
  {
    let ve = /* @__PURE__ */ pe(() => t.controller.appFor("browser"));
    Mn(W, {
      get app() {
        return s(ve);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    });
  }
  k(z), zr(), k(C);
  var q = p(C, 2), le = x(q), re = x(le);
  {
    let ve = /* @__PURE__ */ pe(() => t.controller.appFor("settings"));
    Mn(re, {
      get app() {
        return s(ve);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    });
  }
  k(le), zr(), k(q), k(A);
  var Z = p(A, 2), ge = p(x(Z), 2), ce = x(ge), Te = x(ce), Me = D(Te, !0);
  k(ce);
  var ze = p(ce, 2);
  it(ze, 21, () => i, bo, (ve, Pe) => {
    var pt = bd(), lt = D(pt, !0);
    G(() => R(lt, s(Pe))), N(ve, pt);
  }), k(ze);
  var $ = p(ze, 2);
  it($, 21, () => s(a), bo, (ve, Pe) => {
    var pt = Yr(), lt = Ot(pt), Ve = (ee) => {
      var ke = kI();
      N(ee, ke);
    }, B = (ee) => {
      var ke = bd(), Qe = D(ke, !0);
      G(() => {
        Ke(ke, 1, Sr(s(Pe) === s(c) ? "today" : "")), R(Qe, s(Pe));
      }), N(ee, ke);
    };
    ie(lt, (ee) => {
      s(Pe) === null ? ee(Ve) : ee(B, -1);
    }), N(ve, pt);
  }), k($), k(ge), k(Z);
  var me = p(Z, 2), te = p(x(me), 2), oe = x(te), Ee = p(x(oe)), fe = D(Ee);
  k(oe);
  var xe = p(oe, 2), Oe = p(x(xe)), Re = D(Oe, !0);
  k(xe);
  var Le = p(xe, 2), qe = p(x(Le)), ft = D(qe, !0);
  k(Le);
  var Be = p(Le, 2), st = p(x(Be)), Lt = D(st, !0);
  k(Be);
  var Pt = p(Be, 2), Nt = p(x(Pt)), he = D(Nt, !0);
  k(Pt), k(te), k(me), k(f), G(() => {
    R(h, t.controller.clock.date), R(b, s(u)), R(T, s(l)), R(Me, s(o)), R(fe, `${t.controller.networkInfo.protocol ?? ""}${t.controller.networkInfo.secure ? " (secure)" : ""}`), R(Re, t.controller.networkInfo.host || "Local file"), R(ft, t.controller.networkInfo.proxy), R(Lt, t.controller.networkInfo.webSocket), R(he, t.controller.networkInfo.online ? "Online" : "Offline");
  }), M("click", y, () => t.controller.toggleTheme()), M("click", _, () => t.controller.openApp("games")), M("click", C, () => t.controller.openApp("browser")), M("click", q, () => t.controller.openApp("settings")), N(e, f), At();
}
Yt(["click"]);
var wd = /* @__PURE__ */ j("<span> </span>"), AI = /* @__PURE__ */ j('<span class="blank"></span>'), II = /* @__PURE__ */ j('<section class="os-quick-panel os-date-panel" id="os-date" role="dialog" aria-label="Date"><div class="os-panel-heading"><strong>Date</strong> <small> </small></div> <div class="os-date-full"> </div> <div class="os-quick-section"><b> </b> <div class="os-quick-calendar"><div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div></section>');
function TI(e, t) {
  xt(t, !0);
  let r = /* @__PURE__ */ U(He(/* @__PURE__ */ new Date())), n = null;
  Ar(() => (w(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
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
  ], o = /* @__PURE__ */ pe(() => s(r).toLocaleDateString(void 0, {
    month: "long",
    year: "numeric"
  })), a = /* @__PURE__ */ pe(() => s(r).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  })), l = /* @__PURE__ */ pe(() => s(r).getDate()), c = /* @__PURE__ */ pe(() => {
    const _ = s(r).getFullYear(), E = s(r).getMonth(), I = (new Date(_, E, 1).getDay() + 6) % 7, C = new Date(_, E + 1, 0).getDate(), z = [];
    for (let W = 0; W < I; W++) z.push(null);
    for (let W = 1; W <= C; W++) z.push(W);
    for (; z.length % 7; ) z.push(null);
    return z;
  });
  var u = II(), f = x(u), d = p(x(f), 2), m = D(d, !0);
  k(f);
  var h = p(f, 2), v = D(h, !0), g = p(h, 2), b = x(g), S = D(b, !0), T = p(b, 2), A = x(T);
  it(A, 21, () => i, bo, (_, E) => {
    var I = wd(), C = D(I, !0);
    G(() => R(C, s(E))), N(_, I);
  }), k(A);
  var y = p(A, 2);
  it(y, 21, () => s(c), bo, (_, E) => {
    var I = Yr(), C = Ot(I), z = (q) => {
      var le = AI();
      N(q, le);
    }, W = (q) => {
      var le = wd(), re = D(le, !0);
      G(() => {
        Ke(le, 1, Sr(s(E) === s(l) ? "today" : "")), R(re, s(E));
      }), N(q, le);
    };
    ie(C, (q) => {
      s(E) === null ? q(z) : q(W, -1);
    }), N(_, I);
  }), k(y), k(T), k(g), k(u), G(() => {
    R(m, t.controller.clock.time), R(v, s(a)), R(S, s(o));
  }), N(e, u), At();
}
var EI = /* @__PURE__ */ j('<div aria-hidden="true"><canvas></canvas></div>');
function OI(e, t) {
  xt(t, !0);
  let r = Xn(t, "active", 3, !0), n = /* @__PURE__ */ U(void 0), i = null, o = 0, a = !1;
  const l = "hummingos-flurry-script", c = "./assets/wallpapers/flurry/flurry-background.js?v=20261222-flurry-2";
  function u() {
    const b = window.HBFlurryRenderer;
    return typeof b == "function" ? b : null;
  }
  function f() {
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
      const T = document.createElement("script");
      T.id = l, T.src = c, T.async = !0, T.addEventListener("load", () => {
        T.dataset.loaded = "true", b();
      }, { once: !0 }), T.addEventListener("error", () => b(), { once: !0 }), document.head.appendChild(T);
    });
  }
  function d() {
    o += 1;
    const b = i;
    if (i = null, b) try {
      b();
    } catch {
    }
  }
  async function m() {
    d();
    const b = o;
    if (await f(), b !== o || !r() || a || !s(n)) return;
    const S = s(n), T = u();
    if (!T) return;
    const A = (y) => {
      y.preventDefault(), b === o && (i = null);
    };
    S.addEventListener("webglcontextlost", A);
    try {
      const y = T(S);
      typeof y == "function" ? i = () => {
        S.removeEventListener("webglcontextlost", A), y();
      } : S.removeEventListener("webglcontextlost", A);
    } catch (y) {
      console.warn("[HummingOS] Flurry WebGL could not start.", y), S.removeEventListener("webglcontextlost", A);
    }
  }
  ir(() => {
    if (!r()) {
      d();
      return;
    }
    return m(), () => {
      d();
    };
  }), Ei(() => {
    a = !0, d();
  });
  var h = EI();
  let v;
  var g = x(h);
  wt(g, (b) => w(n, b), () => s(n)), k(h), G(() => v = Ke(h, 1, "os-flurry", null, v, { "is-static": !r() })), N(e, h), At();
}
var PI = /* @__PURE__ */ j('<div class="os-context-title"> </div> <button type="button" role="menuitem">Open app</button> <button type="button" role="menuitem">Open app in fullscreen</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Move left</button> <button type="button" role="menuitem">Move right</button> <button type="button" role="menuitem">Refresh</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Remove from taskbar</button> <button type="button" role="menuitem" class="os-context-danger">Move to trash</button>', 1), MI = /* @__PURE__ */ j('<button type="button" role="menuitem">Arrange icons to top</button> <button type="button" role="menuitem">Arrange icons to left</button> <button type="button" role="menuitem">Arrange icons to right</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Change wallpaper</button> <button type="button" role="menuitem">Refresh desktop</button>', 1), NI = /* @__PURE__ */ j('<section class="os-context-menu" id="os-context" role="menu"><!></section>');
function zI(e, t) {
  xt(t, !0);
  let r, n = /* @__PURE__ */ U(0), i = /* @__PURE__ */ U(0);
  const o = /* @__PURE__ */ pe(() => t.controller.contextMenu), a = /* @__PURE__ */ pe(() => s(o).appId ? t.controller.appFor(s(o).appId) : void 0), l = /* @__PURE__ */ pe(() => !!(s(o).appId && t.controller.prefs.pinnedAppIds.includes(s(o).appId)));
  function c(A) {
    const y = t.controller.desktopIconIds;
    t.controller.saveIconPositions(Zp(y, A)), t.controller.closePanels();
  }
  function u(A) {
    const y = s(o).appId;
    if (!y) return !1;
    if (s(o).source === "desktop") {
      const I = t.controller.prefs.desktopAppIds.indexOf(y), C = I + A;
      return I >= 0 && C >= 0 && C < t.controller.prefs.desktopAppIds.length;
    }
    if (s(l)) {
      const I = t.controller.prefs.pinnedAppIds.indexOf(y), C = I + A;
      return I >= 0 && C >= 0 && C < t.controller.prefs.pinnedAppIds.length;
    }
    const _ = t.controller.windows.findIndex((I) => I.id === s(o).windowId || I.appId === y), E = _ + A;
    return _ >= 0 && E >= 0 && E < t.controller.windows.length;
  }
  function f(A) {
    const y = s(o).appId;
    y && t.controller.moveAppIcon(y, s(o).source || "desktop", A, s(o).windowId || "");
  }
  function d() {
    const A = s(o).appId;
    A && (t.controller.unpinApp(A), t.controller.closePanels(), t.controller.showToast((s(a)?.name || "App") + " removed from taskbar"));
  }
  function m() {
    t.controller.closePanels(), t.controller.refreshDesktopItems(), t.controller.showToast("Refreshed");
  }
  function h() {
    s(o).appId && t.controller.openApp(s(o).appId);
  }
  function v() {
    s(o).appId && t.controller.openAppFullscreen(s(o).appId);
  }
  Ar(() => {
    const A = nl(), y = r?.offsetWidth || 210, _ = r?.offsetHeight || 260;
    w(n, Math.round(Math.max(6, Math.min(s(o).x, A.width - y - 6))), !0), w(i, Math.round(Math.max(6, Math.min(s(o).y, A.height - _ - 6))), !0);
  });
  var g = NI(), b = x(g), S = (A) => {
    var y = PI(), _ = Ot(y), E = D(_, !0), I = p(_, 2), C = p(I, 2), z = p(C, 4), W = p(z, 2), q = p(W, 2), le = p(q, 4), re = p(le, 2);
    G((Z, ge) => {
      R(E, s(a).name), z.disabled = Z, W.disabled = ge, le.disabled = !s(l);
    }, [() => !u(-1), () => !u(1)]), M("click", I, h), M("click", C, v), M("click", z, () => f(-1)), M("click", W, () => f(1)), M("click", q, m), M("click", le, d), M("click", re, () => t.controller.moveAppToTrash(s(o).appId)), N(A, y);
  }, T = (A) => {
    var y = MI(), _ = Ot(y), E = p(_, 2), I = p(E, 2), C = p(I, 4), z = p(C, 2);
    M("click", _, () => c("top")), M("click", E, () => c("left")), M("click", I, () => c("right")), M("click", C, () => {
      t.controller.closePanels(), t.controller.openApp("settings");
    }), M("click", z, m), N(A, y);
  };
  ie(b, (A) => {
    s(o).appId && s(a) ? A(S) : A(T, -1);
  }), k(g), wt(g, (A) => r = A, () => r), G(() => Jn(g, `left:${s(n)}px;top:${s(i)}px`)), N(e, g), At();
}
Yt(["click"]);
var CI = /* @__PURE__ */ j('<button type="button"><span class="os-pinned-icon"><!></span></button>'), DI = /* @__PURE__ */ j('<span class="os-task-icon"><!></span>'), LI = /* @__PURE__ */ j('<button type="button"><!> <small> </small></button>'), RI = /* @__PURE__ */ j('<nav class="os-taskbar" aria-label="Home taskbar"><button class="os-start-button" type="button" aria-label="Applications"><img src="./assets/humming.png" alt=""/></button> <span class="os-task-separator"></span> <div class="os-pinned-apps"></div> <span class="os-task-separator"></span> <div class="os-running-apps" id="os-running-apps"></div> <div class="os-tray"><button type="button" class="os-tray-search" title="Search apps" aria-label="Search apps" data-search-toggle=""><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="7" r="4.4"></circle><path d="M10.4 10.4L14 14" stroke-linecap="round"></path></svg></button> <button type="button" class="os-tray-theme" title="Switch theme" aria-label="Switch theme" data-theme-toggle=""> </button> <button type="button" class="os-tray-date" title="Show date" aria-label="Show date" data-date-toggle=""> </button> <button type="button" class="os-tray-clock" title="Quick settings and clock" aria-label="Quick settings and clock" data-quick-toggle=""><strong> </strong></button></div></nav>');
function FI(e, t) {
  xt(t, !0);
  const r = /* @__PURE__ */ pe(() => Tu.find((y) => y.id === t.controller.prefs.theme)?.label || t.controller.prefs.theme);
  function n(y, _) {
    const E = Array.from(document.querySelectorAll(".os-pinned-apps button[data-open-app]")).filter((W) => W.dataset.openApp !== y);
    let I = E.findIndex((W) => {
      const q = W.getBoundingClientRect();
      return _ < q.left + q.width / 2;
    });
    I < 0 && (I = E.length);
    const C = t.controller.prefs.pinnedAppIds.filter((W) => W !== y), z = [
      ...C.slice(0, I),
      y,
      ...C.slice(I)
    ];
    t.controller.reorderPinnedApps(z, !1);
  }
  function i(y, _) {
    if (y.button === 0) {
      try {
        y.currentTarget.setPointerCapture(y.pointerId);
      } catch {
      }
      vm(y, _, t.controller, {
        source: "taskbar",
        onMove: (E, I, C) => {
          const z = document.querySelector(".os-taskbar")?.getBoundingClientRect();
          z && C >= z.top - 16 && C <= z.bottom + 10 && n(_.id, I);
        },
        onDrop: (E, I, C) => {
          t.controller.reorderPinnedApps(t.controller.prefs.pinnedAppIds, !0), E === "desktop" && (t.controller.addDesktopApp(_.id, mm(t.controller, I, C)), t.controller.showToast(_.name + " added to desktop"));
        }
      });
    }
  }
  function o(y) {
    pm() || t.controller.openApp(y.id);
  }
  function a(y, _, E = "") {
    y.preventDefault(), y.stopPropagation();
    const I = document.querySelector("#os-workspace")?.getBoundingClientRect(), C = t.controller.uiScale || 1;
    t.controller.openIconContextMenu(_, "taskbar", I ? (y.clientX - I.left) / C : y.clientX, I ? (y.clientY - I.top) / C : y.clientY, E);
  }
  var l = RI(), c = x(l), u = p(c, 4);
  it(u, 21, () => t.controller.pinnedApps, (y) => y.id, (y, _) => {
    var E = CI(), I = x(E), C = x(I);
    Mn(C, {
      get app() {
        return s(_);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), k(I), k(E), G(() => {
      J(E, "data-open-app", s(_).id), J(E, "title", s(_).name), J(E, "aria-label", s(_).name), J(I, "data-app-icon", s(_).id);
    }), M("pointerdown", E, (z) => i(z, s(_))), M("click", E, () => o(s(_))), M("contextmenu", E, (z) => a(z, s(_).id)), N(y, E);
  }), k(u);
  var f = p(u, 4);
  it(f, 21, () => t.controller.windows, (y) => y.id, (y, _) => {
    const E = /* @__PURE__ */ pe(() => t.controller.appFor(s(_).appId));
    var I = LI();
    let C;
    var z = x(I), W = (re) => {
      var Z = DI(), ge = x(Z);
      Mn(ge, {
        get app() {
          return s(E);
        },
        get hummingbird() {
          return t.controller.prefs.hummingbirdIcons;
        }
      }), k(Z), G(() => J(Z, "data-app-icon", s(_).appId)), N(re, Z);
    };
    ie(z, (re) => {
      s(E) && re(W);
    });
    var q = p(z, 2), le = D(q, !0);
    k(I), G(() => {
      C = Ke(I, 1, "os-running-item", null, C, {
        active: s(_).id === t.controller.focusedId,
        minimized: s(_).minimized
      }), J(I, "data-task-window", s(_).id), J(I, "title", s(_).title), R(le, s(_).title);
    }), M("click", I, () => t.controller.toggleTaskbarWindow(s(_).id)), M("contextmenu", I, (re) => a(re, s(_).appId, s(_).id)), N(y, I);
  }), k(f);
  var d = p(f, 2), m = x(d), h = p(m, 2), v = D(h, !0), g = p(h, 2), b = D(g, !0), S = p(g, 2), T = x(S), A = D(T, !0);
  k(S), k(d), k(l), G((y) => {
    J(l, "data-mode", t.controller.prefs.taskbarMode), J(l, "data-liquid", y), R(v, s(r)), R(b, t.controller.clock.date), R(A, t.controller.clock.time);
  }, [() => String(t.controller.prefs.taskbarLiquidGlass)]), M("click", c, () => t.controller.toggleLauncher()), M("click", m, () => t.controller.toggleLauncher(!0)), M("click", h, () => t.controller.toggleTheme()), M("click", g, () => t.controller.toggleDate()), M("click", S, () => t.controller.toggleQuick()), N(e, l), At();
}
Yt([
  "click",
  "pointerdown",
  "contextmenu"
]);
var _d = /* @__PURE__ */ j('<img alt=""/>'), HI = /* @__PURE__ */ j('<button type="button"><span class="os-lock-account-avatar"><!></span> <b> </b></button>'), jI = /* @__PURE__ */ j('<div class="os-lock-accounts" aria-label="Saved accounts"><!> <button type="button" class="os-lock-account os-lock-account-other" title="Sign in with another name"><span class="os-lock-account-avatar">＋</span> <b>Other user</b></button></div>'), BI = /* @__PURE__ */ j("<small> </small>"), $I = /* @__PURE__ */ j('<label class="os-lock-field"><span>Confirm password</span> <input id="os-lock-password-confirm" type="password" maxlength="80" autocomplete="new-password"/></label> <label class="os-lock-field"><span>Password hint <small>optional</small></span> <input id="os-lock-password-hint" type="text" maxlength="80" autocomplete="off" spellcheck="false" placeholder="Shown after 3 wrong passwords"/></label>', 1), WI = /* @__PURE__ */ j('<p class="os-lock-error" id="os-lock-error" role="alert"> </p>'), UI = /* @__PURE__ */ j('<p class="os-lock-hint" id="os-lock-hint"> </p>'), qI = /* @__PURE__ */ j('<button type="button" class="os-lock-skip">Continue without signing in</button>'), ZI = /* @__PURE__ */ j('<section class="os-lock" id="os-lock" aria-label="Sign in"><div class="os-lock-brand"><img src="./assets/humminglogo.png" alt=""/><span>HummingOS</span></div> <div class="os-lock-clock"><strong> </strong><span> </span></div> <div class="os-lock-panel"><!> <div class="os-lock-avatar" id="os-lock-avatar" aria-hidden="true"><!></div> <h1 id="os-lock-title"> </h1> <form class="os-lock-form" id="os-lock-form" autocomplete="off"><label class="os-lock-field"><span>User name</span> <input id="os-lock-name" type="text" maxlength="40" placeholder="HummingOS user" autocomplete="off" spellcheck="false"/></label> <label class="os-lock-field"><span>Password</span> <input id="os-lock-password" type="password" maxlength="80"/> <!></label> <!> <!> <!> <div class="os-lock-actions"><!> <button type="submit" class="os-lock-submit"> </button></div></form></div></section>');
function GI(e, t) {
  xt(t, !0);
  let r = Xn(t, "controller", 7), n = /* @__PURE__ */ U(He(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ U(""), o = /* @__PURE__ */ U(""), a = /* @__PURE__ */ U(""), l, c;
  const u = /* @__PURE__ */ pe(() => r().lock.reason), f = /* @__PURE__ */ pe(() => r().activeAccount), d = /* @__PURE__ */ pe(() => r().accounts.find((he) => he.name.toLowerCase() === s(n).trim().toLowerCase()) || null), m = /* @__PURE__ */ pe(() => s(d) || (s(n).trim() ? null : s(f))), h = /* @__PURE__ */ pe(() => !s(d) || !s(d).passwordHash), v = /* @__PURE__ */ pe(() => s(u) === "startup" && s(f) || s(u) === "lock" && s(f) ? "Welcome back, " + s(f).name : "Sign in to HummingOS"), g = /* @__PURE__ */ pe(() => s(u) === "startup" && !r().activeAccount);
  function b(he) {
    w(n, he.name, !0), w(i, ""), w(o, ""), w(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, kr().then(() => c?.focus({ preventScroll: !0 }));
  }
  async function S(he) {
    if (he.preventDefault(), r().lock.busy) return;
    const ve = s(n).replace(/\s+/g, " ").trim();
    if (!ve) {
      r().lock.error = "Enter a user name to sign in.", l?.focus({ preventScroll: !0 });
      return;
    }
    await r().signIn(ve, s(i), s(o), s(a)), r().lock.error ? requestAnimationFrame(() => c?.focus({ preventScroll: !0 })) : (w(i, ""), w(o, ""));
  }
  function T() {
    w(n, ""), w(i, ""), w(o, ""), w(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, kr().then(() => l?.focus({ preventScroll: !0 }));
  }
  ir(() => {
    !r().lock.visible || r().lock.ask || requestAnimationFrame(() => {
      if (r().lock.visible) {
        if (s(d) && !s(h)) {
          c?.focus({ preventScroll: !0 });
          return;
        }
        l && (l.focus({ preventScroll: !0 }), l.value && l.select());
      }
    });
  }), Ar(() => {
    r().accounts.length === 0 && kr().then(() => l?.focus({ preventScroll: !0 }));
  });
  var A = ZI(), y = p(x(A), 2), _ = x(y), E = D(_, !0), I = p(_), C = D(I, !0);
  k(y);
  var z = p(y, 2), W = x(z), q = (he) => {
    var ve = jI(), Pe = x(ve);
    it(Pe, 17, () => r().accounts, (lt) => lt.id, (lt, Ve) => {
      var B = HI();
      let ee;
      var ke = x(B), Qe = x(ke), P = (Ne) => {
        var L = _d();
        G(() => J(L, "src", s(Ve).avatar)), N(Ne, L);
      }, Q = (Ne) => {
        var L = un();
        G((X) => R(L, X), [() => aa(s(Ve).name)]), N(Ne, L);
      };
      ie(Qe, (Ne) => {
        s(Ve).avatar ? Ne(P) : Ne(Q, -1);
      }), k(ke);
      var _e = p(ke, 2), se = D(_e, !0);
      k(B), G(() => {
        ee = Ke(B, 1, "os-lock-account", null, ee, { selected: s(d)?.id === s(Ve).id }), J(B, "title", "Sign in as " + s(Ve).name), R(se, s(Ve).name);
      }), M("click", B, () => b(s(Ve))), N(lt, B);
    });
    var pt = p(Pe, 2);
    k(ve), M("click", pt, T), N(he, ve);
  };
  ie(W, (he) => {
    r().accounts.length && he(q);
  });
  var le = p(W, 2), re = x(le), Z = (he) => {
    var ve = _d();
    G(() => J(ve, "src", s(m).avatar)), N(he, ve);
  }, ge = (he) => {
    var ve = un();
    G((Pe) => R(ve, Pe), [() => aa(s(m).name)]), N(he, ve);
  }, ce = (he) => {
    var ve = un();
    G((Pe) => R(ve, Pe), [() => aa(s(n))]), N(he, ve);
  };
  ie(re, (he) => {
    s(m)?.avatar ? he(Z) : s(m) ? he(ge, 1) : he(ce, -1);
  }), k(le);
  var Te = p(le, 2), Me = D(Te, !0), ze = p(Te, 2), $ = x(ze), me = p(x($), 2);
  Ue(me), wt(me, (he) => l = he, () => l), k($);
  var te = p($, 2), oe = p(x(te), 2);
  Ue(oe), wt(oe, (he) => c = he, () => c);
  var Ee = p(oe, 2), fe = (he) => {
    var ve = BI(), Pe = D(ve, !0);
    G(() => R(Pe, s(d) ? "Create a password for this account to sign in." : "New accounts need a password.")), N(he, ve);
  };
  ie(Ee, (he) => {
    s(h) && he(fe);
  }), k(te);
  var xe = p(te, 2), Oe = (he) => {
    var ve = $I(), Pe = Ot(ve), pt = p(x(Pe), 2);
    Ue(pt), k(Pe);
    var lt = p(Pe, 2), Ve = p(x(lt), 2);
    Ue(Ve), k(lt), G(() => {
      pt.disabled = r().lock.busy, Ve.disabled = r().lock.busy;
    }), mr(pt, () => s(o), (B) => w(o, B)), mr(Ve, () => s(a), (B) => w(a, B)), N(he, ve);
  };
  ie(xe, (he) => {
    s(h) && he(Oe);
  });
  var Re = p(xe, 2), Le = (he) => {
    var ve = WI(), Pe = D(ve, !0);
    G(() => R(Pe, r().lock.error)), N(he, ve);
  };
  ie(Re, (he) => {
    r().lock.error && he(Le);
  });
  var qe = p(Re, 2), ft = (he) => {
    var ve = UI(), Pe = D(ve);
    G(() => R(Pe, `Hint: ${r().lock.hint ?? ""}`)), N(he, ve);
  };
  ie(qe, (he) => {
    r().lock.hint && he(ft);
  });
  var Be = p(qe, 2), st = x(Be), Lt = (he) => {
    var ve = qI();
    M("click", ve, () => r().continueWithoutSignIn()), N(he, ve);
  };
  ie(st, (he) => {
    s(g) && he(Lt);
  });
  var Pt = p(st, 2), Nt = D(Pt, !0);
  k(Be), k(ze), k(z), k(A), G(() => {
    R(E, r().clock.time), R(C, r().clock.date), R(Me, s(v)), me.disabled = r().lock.busy, J(oe, "autocomplete", s(h) ? "new-password" : "off"), oe.disabled = r().lock.busy, Pt.disabled = r().lock.busy, R(Nt, r().lock.busy ? "Signing in…" : "Sign in");
  }), rr("submit", ze, S), mr(me, () => s(n), (he) => w(n, he)), mr(oe, () => s(i), (he) => w(i, he)), N(e, A), At();
}
Yt(["click"]);
var VI = /* @__PURE__ */ j('<div class="about-app"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/> <h2>HummingOS</h2> <dl><div><dt>Environment</dt><dd>JavaScript only</dd></div> <div><dt>Platform</dt><dd> </dd></div> <div><dt>Storage</dt><dd> </dd></div> <div><dt>Desktop</dt><dd>HummingOS shell (Svelte 5)</dd></div> <div><dt>Applications</dt><dd> </dd></div> <div><dt>Executables</dt><dd>HMNG packages · HTML apps</dd></div></dl> <p class="about-credit">Original code and materials by humming[bird]Tech. Used and modified under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p></div>');
function KI(e, t) {
  xt(t, !0);
  var r = VI(), n = p(x(r), 4), i = p(x(n), 2), o = p(x(i)), a = D(o);
  k(i);
  var l = p(i, 2), c = p(x(l)), u = D(c, !0);
  k(l);
  var f = p(l, 4), d = p(x(f)), m = D(d);
  k(f), zr(2), k(n), zr(2), k(r), G(() => {
    R(a, `HummingOS ${t.controller.version ?? ""}`), R(u, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), R(m, `${t.controller.apps.length ?? ""} registered`);
  }), N(e, r), At();
}
var JI = /* @__PURE__ */ j("<span> </span>"), YI = /* @__PURE__ */ j('<div role="status"><div class="os-notification-copy"><b> </b> <!></div> <button type="button" aria-label="Dismiss notification">×</button></div>'), XI = /* @__PURE__ */ j('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-desktop-file-dialog" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <pre class="os-desktop-file-content"> </pre> <div class="os-dialog-actions"><button type="button" class="os-dialog-primary">Close</button></div></section></div>'), QI = /* @__PURE__ */ j('<label class="os-permission-row"><input type="checkbox"/> <span><b> </b> <small> </small></span></label>'), eT = /* @__PURE__ */ j('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog" role="dialog" aria-modal="true" aria-label="Application permissions"><h2> </h2> <p class="os-dialog-sub"> </p> <dl class="os-dialog-meta"><div><dt>Version</dt><dd> </dd></div> <div><dt>Package size</dt><dd> </dd></div> <div><dt>Publisher</dt><dd> </dd></div> <div><dt>Signature</dt><dd> </dd></div></dl> <div class="os-permission-list"><strong>Permissions</strong> <!></div> <p class="os-dialog-note">Permissions you do not allow stay blocked. You can change them later in Settings → Applications. Applications run in a sandboxed frame and cannot read the desktop directly.</p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button" class="os-dialog-primary"> </button></div></section></div>'), tT = /* @__PURE__ */ j('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-about-dialog" role="dialog" aria-modal="true" aria-label="About HummingOS"><!> <div class="os-dialog-actions"><button type="button" class="os-dialog-primary">Close</button></div></section></div>'), rT = /* @__PURE__ */ j('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-dialog-small" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button"> </button></div></section></div>'), nT = /* @__PURE__ */ j('<div class="os-notifications" aria-live="polite"></div> <!> <!> <!> <!>', 1);
function iT(e, t) {
  xt(t, !0);
  function r(h) {
    return !Number.isFinite(h) || h <= 0 ? "0 KB" : h < 1048576 ? Math.max(1, Math.round(h / 1024)) + " KB" : (h / 1048576).toFixed(2) + " MB";
  }
  var n = nT(), i = Ot(n);
  it(i, 21, () => t.controller.notifications, (h) => h.id, (h, v) => {
    var g = YI();
    let b;
    var S = x(g), T = x(S), A = D(T, !0), y = p(T, 2), _ = (I) => {
      var C = JI(), z = D(C, !0);
      G(() => R(z, s(v).body)), N(I, C);
    };
    ie(y, (I) => {
      s(v).body && I(_);
    }), k(S);
    var E = p(S, 2);
    k(g), G(() => {
      b = Ke(g, 1, "os-notification", null, b, {
        success: s(v).tone === "success",
        error: s(v).tone === "error"
      }), R(A, s(v).title);
    }), M("click", E, () => t.controller.dismissNotification(s(v).id)), N(h, g);
  }), k(i);
  var o = p(i, 2), a = (h) => {
    const v = /* @__PURE__ */ pe(() => t.controller.desktopFileView);
    var g = XI(), b = x(g), S = x(b), T = D(S, !0), A = p(S, 2), y = D(A, !0), _ = p(A, 2), E = D(_, !0), I = p(_, 2), C = D(I);
    k(b), k(g), G((z) => {
      J(b, "aria-label", s(v).name), R(T, s(v).name), R(y, z), R(E, s(v).content || "This file is empty.");
    }, [() => s(v).source === "terminal" ? "~" + s(v).path.slice(17) : "/" + s(v).path]), M("click", g, (z) => {
      z.target === z.currentTarget && t.controller.closeDesktopFile();
    }), M("click", C, () => t.controller.closeDesktopFile()), N(h, g);
  };
  ie(o, (h) => {
    t.controller.desktopFileView && h(a);
  });
  var l = p(o, 2), c = (h) => {
    const v = /* @__PURE__ */ pe(() => t.controller.installPrompt);
    var g = eT(), b = x(g), S = x(b), T = D(S), A = p(S, 2), y = D(A, !0), _ = p(A, 2), E = x(_), I = p(x(E)), C = D(I);
    k(E);
    var z = p(E, 2), W = p(x(z)), q = D(W, !0);
    k(z);
    var le = p(z, 2), re = p(x(le)), Z = D(re, !0);
    k(le);
    var ge = p(le, 2), ce = p(x(ge)), Te = D(ce, !0);
    k(ge), k(_);
    var Me = p(_, 2), ze = p(x(Me), 2);
    it(ze, 16, () => s(v).requested, (Ee) => Ee, (Ee, fe) => {
      const xe = /* @__PURE__ */ pe(() => yc(fe)), Oe = /* @__PURE__ */ pe(() => s(v).updating && (s(v).inspection.existing?.grantedPermissions || []).includes(fe));
      var Re = QI(), Le = x(Re);
      Ue(Le);
      var qe = p(Le, 2), ft = x(qe), Be = D(ft, !0), st = p(ft, 2), Lt = D(st);
      k(qe), k(Re), G((Pt) => {
        _r(Le, Pt), Le.disabled = s(Oe), R(Be, s(xe)?.title || fe), R(Lt, `${(s(xe)?.description || "Access to this part of HummingOS.") ?? ""}${s(Oe) ? " Already granted." : ""}`);
      }, [() => s(v).selected.includes(fe) || s(Oe)]), M("change", Le, () => t.controller.toggleInstallPermission(fe)), N(Ee, Re);
    }), k(Me);
    var $ = p(Me, 4), me = x($), te = p(me, 2), oe = D(te, !0);
    k($), k(b), k(g), G((Ee) => {
      R(T, `${s(v).updating ? "Update " : "Install "}${s(v).manifest.name ?? ""}?`), R(y, s(v).manifest.description || "This application asks for permission before it can use part of HummingOS."), R(C, `${s(v).updating && s(v).inspection.existing ? s(v).inspection.existing.version + " → " : ""}${s(v).manifest.version ?? ""}`), R(q, Ee), R(Z, s(v).manifest.author || s(v).inspection.publisher || "Not stated"), R(Te, s(v).inspection.signed && s(v).inspection.signatureValid ? "Signed and verified" : "Not signed"), R(oe, s(v).updating ? "Update" : "Install");
    }, [() => r(s(v).bytes.byteLength)]), M("click", me, () => t.controller.cancelInstallPrompt()), M("click", te, () => t.controller.confirmInstallPrompt()), N(h, g);
  };
  ie(l, (h) => {
    t.controller.installPrompt && h(c);
  });
  var u = p(l, 2), f = (h) => {
    var v = tT(), g = x(v), b = x(g);
    KI(b, { get controller() {
      return t.controller;
    } });
    var S = p(b, 2), T = D(S);
    k(g), k(v), M("click", v, (A) => {
      A.target === A.currentTarget && t.controller.closeAbout();
    }), M("click", T, () => t.controller.closeAbout()), N(h, v);
  };
  ie(u, (h) => {
    t.controller.aboutOpen && h(f);
  });
  var d = p(u, 2), m = (h) => {
    const v = /* @__PURE__ */ pe(() => t.controller.confirmPrompt);
    var g = rT(), b = x(g), S = x(b), T = D(S, !0), A = p(S, 2), y = D(A, !0), _ = p(A, 2), E = x(_), I = p(E, 2);
    let C;
    var z = D(I, !0);
    k(_), k(b), k(g), G(() => {
      J(b, "aria-label", s(v).title), R(T, s(v).title), R(y, s(v).message), C = Ke(I, 1, "os-dialog-primary", null, C, { danger: s(v).danger }), R(z, s(v).confirmLabel);
    }), M("click", E, () => t.controller.resolveConfirm(!1)), M("click", I, () => t.controller.resolveConfirm(!0)), N(h, g);
  };
  ie(d, (h) => {
    t.controller.confirmPrompt && h(m);
  }), N(e, n), At();
}
Yt(["click", "change"]);
var oT = /* @__PURE__ */ j('<img alt=""/>'), aT = /* @__PURE__ */ j('<button type="button"><span><!></span> <b> </b></button>'), sT = /* @__PURE__ */ j('<div class="os-signin-accounts"></div>'), lT = /* @__PURE__ */ j('<label><span>Confirm password</span> <input type="password" maxlength="80" autocomplete="new-password"/></label> <label><span>Password hint (optional)</span> <input type="text" maxlength="80" autocomplete="off" spellcheck="false" placeholder="Shown after 3 wrong passwords"/></label>', 1), cT = /* @__PURE__ */ j('<p class="os-lock-error" role="alert"> </p>'), uT = /* @__PURE__ */ j('<p class="os-lock-hint"> </p>'), fT = /* @__PURE__ */ j('<div class="os-signin-scrim" role="presentation"><section class="os-dialog os-signin-dialog" role="dialog" aria-modal="true" aria-label="Sign in"><h2> </h2> <!> <form class="os-signin-form" autocomplete="off"><label><span>User name</span> <input type="text" maxlength="40" placeholder="Your name" autocomplete="off" spellcheck="false"/></label> <label><span>Password</span> <input type="password" maxlength="80"/></label> <!> <!> <!> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel"> </button> <button type="submit" class="os-dialog-primary"> </button></div></form></section></div>');
function dT(e, t) {
  xt(t, !0);
  let r = Xn(t, "controller", 7), n = /* @__PURE__ */ U(He(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ U(""), o = /* @__PURE__ */ U(""), a = /* @__PURE__ */ U(""), l = /* @__PURE__ */ U(!1), c, u;
  const f = /* @__PURE__ */ pe(() => r().accounts.find(($) => $.name.toLowerCase() === s(n).trim().toLowerCase()) || null), d = /* @__PURE__ */ pe(() => !s(f) || !s(f).passwordHash);
  async function m($) {
    if ($.preventDefault(), s(l)) return;
    const me = s(n).replace(/\s+/g, " ").trim();
    if (!me) {
      r().lock.error = "Enter a user name to sign in.", c?.focus({ preventScroll: !0 });
      return;
    }
    w(l, !0);
    try {
      await r().signIn(me, s(i), s(o), s(a)), r().lock.error ? u?.focus({ preventScroll: !0 }) : (w(i, ""), w(o, ""));
    } finally {
      w(l, !1);
    }
  }
  function h($) {
    s(l) || (w(n, $.name, !0), w(i, ""), w(o, ""), w(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, requestAnimationFrame(() => u?.focus({ preventScroll: !0 })));
  }
  ir(() => {
    r().signInPromptOpen && requestAnimationFrame(() => {
      if (r().signInPromptOpen) {
        if (s(f) && !s(d)) {
          u?.focus({ preventScroll: !0 });
          return;
        }
        c && (c.focus({ preventScroll: !0 }), c.value && c.select());
      }
    });
  });
  var v = fT(), g = x(v), b = x(g), S = D(b, !0), T = p(b, 2), A = ($) => {
    var me = sT();
    it(me, 21, () => r().accounts, (te) => te.id, (te, oe) => {
      var Ee = aT();
      let fe;
      var xe = x(Ee), Oe = x(xe), Re = (Be) => {
        var st = oT();
        G(() => J(st, "src", s(oe).avatar)), N(Be, st);
      }, Le = (Be) => {
        var st = un();
        G((Lt) => R(st, Lt), [() => aa(s(oe).name)]), N(Be, st);
      };
      ie(Oe, (Be) => {
        s(oe).avatar ? Be(Re) : Be(Le, -1);
      }), k(xe);
      var qe = p(xe, 2), ft = D(qe, !0);
      k(Ee), G(() => {
        J(Ee, "title", "Sign in as " + s(oe).name), fe = Ke(Ee, 1, "", null, fe, { selected: s(f)?.id === s(oe).id }), R(ft, s(oe).name);
      }), M("click", Ee, () => h(s(oe))), N(te, Ee);
    }), k(me), N($, me);
  };
  ie(T, ($) => {
    r().accounts.length && $(A);
  });
  var y = p(T, 2), _ = x(y), E = p(x(_), 2);
  Ue(E), wt(E, ($) => c = $, () => c), k(_);
  var I = p(_, 2), C = p(x(I), 2);
  Ue(C), wt(C, ($) => u = $, () => u), k(I);
  var z = p(I, 2), W = ($) => {
    var me = lT(), te = Ot(me), oe = p(x(te), 2);
    Ue(oe), k(te);
    var Ee = p(te, 2), fe = p(x(Ee), 2);
    Ue(fe), k(Ee), G(() => {
      oe.disabled = s(l), fe.disabled = s(l);
    }), mr(oe, () => s(o), (xe) => w(o, xe)), mr(fe, () => s(a), (xe) => w(a, xe)), N($, me);
  };
  ie(z, ($) => {
    s(d) && $(W);
  });
  var q = p(z, 2), le = ($) => {
    var me = cT(), te = D(me, !0);
    G(() => R(te, r().lock.error)), N($, me);
  };
  ie(q, ($) => {
    r().lock.error && $(le);
  });
  var re = p(q, 2), Z = ($) => {
    var me = uT(), te = D(me);
    G(() => R(te, `Hint: ${r().lock.hint ?? ""}`)), N($, me);
  };
  ie(re, ($) => {
    r().lock.hint && $(Z);
  });
  var ge = p(re, 2), ce = x(ge), Te = D(ce, !0), Me = p(ce, 2), ze = D(Me, !0);
  k(ge), k(y), k(g), k(v), G(() => {
    R(S, r().activeAccount ? r().activeAccount.name : "Sign in to HummingOS"), E.disabled = s(l), J(C, "autocomplete", s(d) ? "new-password" : "off"), C.disabled = s(l), R(Te, r().activeAccount ? "Close" : "Continue without signing in"), Me.disabled = s(l), R(ze, s(l) ? "Signing in…" : "Sign in");
  }), M("click", v, ($) => {
    $.target === $.currentTarget && r().continueWithoutSignIn();
  }), rr("submit", y, m), mr(E, () => s(n), ($) => w(n, $)), mr(C, () => s(i), ($) => w(i, $)), M("click", ce, () => r().continueWithoutSignIn()), N(e, v), At();
}
Yt(["click"]);
var hT = /* @__PURE__ */ j('<section><div class="os-wallpaper"></div> <!> <!> <!> <div class="os-workspace" id="os-workspace"><!> <div class="os-window-layer" id="os-window-layer"></div> <!> <!> <!> <!></div> <!> <!> <!> <!> <div id="os-toast" role="status"> </div></section>');
function pT(e, t) {
  xt(t, !0);
  let r = Xn(t, "controller", 7);
  xb(r());
  let n, i, o = /* @__PURE__ */ U(!1), a = !1, l = null;
  const c = /* @__PURE__ */ pe(() => rl(r().prefs.wallpaper).id);
  function u(P) {
    const Q = P.target;
    Q && (r().launcherOpen && !Q.closest("#os-launcher") && !Q.closest(".os-start-button") && (r().launcherOpen = !1), r().quickOpen && !Q.closest("#os-quick") && !Q.closest(".os-tray") && !Q.closest(".os-island-topbar") && !Q.closest(".os-top-button") && (r().quickOpen = !1), r().dateOpen && !Q.closest("#os-date") && !Q.closest(".os-tray") && !Q.closest(".os-island-topbar") && (r().dateOpen = !1), r().contextMenu.open && !Q.closest("#os-context") && (r().contextMenu.open = !1));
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
    const _e = i.getBoundingClientRect(), se = r().uiScale;
    r().openContextMenu(Math.max(6, (P.clientX - _e.left) / se), Math.max(6, (P.clientY - _e.top) / se));
  }
  function d() {
    r().lock.visible || setTimeout(() => {
      const P = document.activeElement?.closest?.(".os-window")?.dataset.window;
      P && r().focusedId !== P && r().focusWindow(P);
    }, 0);
  }
  function m(P) {
    const Q = n?.querySelector(".os-taskbar")?.getBoundingClientRect(), _e = Q?.height || 48, se = 4;
    return P.clientY < window.innerHeight - _e - se ? !1 : r().prefs.taskbarMode === "floating" ? Q ? P.clientX >= Q.left - se && P.clientX <= Q.right + se : !1 : !0;
  }
  function h(P) {
    if (!r().prefs.taskbarAutoHide) {
      s(o) && w(o, !1);
      return;
    }
    m(P) ? w(o, !0) : P.target?.closest(".os-taskbar") || w(o, !1);
  }
  function v(P) {
    const Q = /^#([0-9a-f]{6})$/i.exec(String(P || ""));
    if (!Q) return 140;
    const _e = parseInt(Q[1], 16), se = (_e >> 16 & 255) / 255, Ne = (_e >> 8 & 255) / 255, L = (_e & 255) / 255, X = Math.max(se, Ne, L), be = X - Math.min(se, Ne, L);
    if (!be) return 140;
    let Ce = 0;
    return X === se ? Ce = (Ne - L) / be % 6 : X === Ne ? Ce = (L - se) / be + 2 : Ce = (se - Ne) / be + 4, Math.round((Ce * 60 + 360) % 360);
  }
  function g(P) {
    const Q = String(P.key || "").toLowerCase(), _e = P.ctrlKey || P.metaKey;
    return !!(_e && [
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
    ].includes(Q) || _e && /^[1-9]$/.test(Q) || _e && P.shiftKey && [
      "i",
      "j",
      "c"
    ].includes(Q) || P.key === "F5" || P.key === "F12" || P.altKey && [
      "ArrowLeft",
      "ArrowRight",
      "F4"
    ].includes(P.key));
  }
  function b(P) {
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
  function S(P) {
    return !P.ctrlKey || !P.altKey || P.metaKey ? !1 : String(P.key || "").toLowerCase() === "t" || P.code === "KeyT";
  }
  function T() {
    r().lock.visible || r().openApp("console");
  }
  const A = /* @__PURE__ */ new WeakMap();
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
  function I(P) {
    if (b(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), _(P.repeat);
      return;
    }
    if (S(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), T();
      return;
    }
    g(P) && (P.preventDefault(), P.stopImmediatePropagation(), Te(P));
  }
  function C(P) {
    b(P) && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), E());
  }
  function z(P) {
    let Q;
    try {
      Q = P.document;
    } catch {
      return;
    }
    if (!(!Q || A.get(P) === Q)) {
      A.set(P, Q);
      try {
        P.addEventListener("keydown", I, !0), P.addEventListener("keyup", C, !0);
      } catch {
      }
    }
  }
  function W(P, Q = 0) {
    if (Q > 6) return;
    let _e;
    try {
      _e = Array.from(P.querySelectorAll("iframe"));
    } catch {
      return;
    }
    for (const se of _e) {
      let Ne = null;
      try {
        Ne = se.contentWindow;
      } catch {
      }
      if (Ne) {
        z(Ne);
        try {
          const L = Ne.document;
          L && W(L, Q + 1);
        } catch {
        }
      }
    }
  }
  function q(P) {
    const Q = P.detail;
    Q && (Q.phase === "down" ? _(!!Q.repeat) : Q.phase === "up" ? E() : Q.phase === "terminal" && T());
  }
  function le(P, Q) {
    const _e = Go(P.id);
    if (!_e) return;
    const se = String(Q.key || "").toLowerCase(), Ne = Q.ctrlKey || Q.metaKey;
    if (Ne && (se === "t" || se === "n")) {
      se === "t" && Q.shiftKey ? _e.reopenTab() : _e.newTab();
      return;
    }
    if (Ne && se === "w") {
      _e.closeTab();
      return;
    }
    if (Ne && se === "l") {
      _e.focusAddress();
      return;
    }
    if (Ne && se === "d") {
      _e.bookmark();
      return;
    }
    if (Ne && se === "h") {
      _e.history();
      return;
    }
    if (Ne && se === "r") {
      _e.reload();
      return;
    }
    if (Ne && se === "tab") {
      _e.cycle(Q.shiftKey ? -1 : 1);
      return;
    }
    if (Q.key === "F5") {
      _e.reload();
      return;
    }
    if (Q.altKey && Q.key === "ArrowLeft") {
      _e.back();
      return;
    }
    if (Q.altKey && Q.key === "ArrowRight") {
      _e.forward();
      return;
    }
  }
  function re(P, Q) {
    l && clearInterval(l);
    let _e = 0;
    l = setInterval(() => {
      _e += 1;
      const se = Go(P);
      se ? (l && clearInterval(l), l = null, Q ? se.reopenTab() : se.newTab()) : _e > 100 && (l && clearInterval(l), l = null);
    }, 100);
  }
  function Z(P = !1) {
    const Q = r().windows.find((se) => se.appId === "browser");
    if (Q) {
      r().focusWindow(Q.id);
      const se = Go(Q.id);
      if (se) {
        P ? se.reopenTab() : se.newTab();
        return;
      }
      re(Q.id, P);
      return;
    }
    r().openApp("browser");
    const _e = r().windows.find((se) => se.appId === "browser");
    _e && re(_e.id, P);
  }
  function ge() {
    const P = r().windows.find((se) => se.appId === "browser");
    if (P) {
      r().focusWindow(P.id);
      const se = Go(P.id);
      if (se) {
        se.focusAddress();
        return;
      }
    }
    r().openApp("browser");
    const Q = r().windows.find((se) => se.appId === "browser");
    if (!Q) return;
    let _e = 0;
    l && clearInterval(l), l = setInterval(() => {
      _e += 1;
      const se = Go(Q.id);
      se ? (l && clearInterval(l), l = null, se.focusAddress()) : _e > 100 && (l && clearInterval(l), l = null);
    }, 100);
  }
  function ce() {
    r().refreshDesktopItems(), r().showToast("Desktop refreshed");
  }
  function Te(P) {
    if (b(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), _(P.repeat);
      return;
    }
    if (r().lock.visible) return;
    const Q = String(P.key || "").toLowerCase(), _e = Q === "t" || P.code === "KeyT";
    if (S(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), T();
      return;
    }
    if (P.target?.closest?.(".console-nano-shell")) return;
    if (P.key === "Escape") {
      r().aboutOpen && r().closeAbout(), r().closePanels();
      return;
    }
    const se = r().focusedWindow, Ne = P.ctrlKey || P.metaKey;
    if (Ne && _e && !P.altKey) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), Z(P.shiftKey);
      return;
    }
    if (Ne && !P.altKey && Q === "n") {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), se?.appId === "browser" ? le(se, P) : Z(!1);
      return;
    }
    const L = P.shiftKey && [
      "i",
      "j",
      "c"
    ].includes(Q);
    if (Ne && (g(P) || L)) {
      if (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), Q === "w") {
        se?.appId === "browser" ? le(se, P) : se && r().closeWindow(se.id);
        return;
      }
      if (Q === "l") {
        se?.appId === "browser" ? le(se, P) : ge();
        return;
      }
      if (Q === "r") {
        se?.appId === "browser" ? le(se, P) : ce();
        return;
      }
      if (L) return;
      se?.appId === "browser" && le(se, P);
      return;
    }
    if (P.key === "F5") {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), se?.appId === "browser" ? le(se, P) : ce();
      return;
    }
    if (P.key === "F12") {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation();
      return;
    }
    if (P.altKey && (P.key === "ArrowLeft" || P.key === "ArrowRight")) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), se?.appId === "browser" && le(se, P);
      return;
    }
    P.altKey && P.key === "F4" && se && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), r().closeWindow(se.id));
  }
  function Me(P) {
    b(P) && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), E());
  }
  function ze() {
    r().noteActivity();
  }
  Ar(() => {
    try {
      if ("serviceWorker" in navigator) {
        const Q = new URL("./sw.js", document.baseURI).href, _e = new URL("./", document.baseURI).href;
        navigator.serviceWorker.register(Q, { scope: _e }).catch(() => {
        });
      }
    } catch {
    }
    document.addEventListener("keydown", Te, !0), document.addEventListener("keyup", Me, !0), window.addEventListener("pointerdown", ze, !0), window.addEventListener("blur", d), window.addEventListener("hummingos-home-key", q);
    const P = () => W(document);
    return document.addEventListener("load", P, !0), y = setInterval(() => W(document), 400), W(document), () => {
      document.removeEventListener("keydown", Te, !0), document.removeEventListener("keyup", Me, !0), window.removeEventListener("pointerdown", ze, !0), window.removeEventListener("blur", d), window.removeEventListener("hummingos-home-key", q), document.removeEventListener("load", P, !0), y && clearInterval(y), y = null, l && clearInterval(l);
    };
  });
  var $ = hT();
  let me;
  var te = p(x($), 2), oe = (P) => {
    {
      let Q = /* @__PURE__ */ pe(() => !r().prefs.reduceMotion && r().prefs.animations);
      OI(P, { get active() {
        return s(Q);
      } });
    }
  };
  ie(te, (P) => {
    s(c) === "flurry" && P(oe);
  });
  var Ee = p(te, 2);
  KS(Ee, { get controller() {
    return r();
  } });
  var fe = p(Ee, 2), xe = (P) => {
    YS(P, { get controller() {
      return r();
    } });
  };
  ie(fe, (P) => {
    r().prefs.taskbarMode === "floating" && r().prefs.islandTopBar && P(xe);
  });
  var Oe = p(fe, 2), Re = x(Oe);
  ix(Re, { get controller() {
    return r();
  } });
  var Le = p(Re, 2);
  it(Le, 21, () => r().windows, (P) => P.id, (P, Q) => {
    pI(P, {
      get controller() {
        return r();
      },
      get win() {
        return s(Q);
      }
    });
  }), k(Le);
  var qe = p(Le, 2), ft = (P) => {
    yI(P, { get controller() {
      return r();
    } });
  };
  ie(qe, (P) => {
    r().launcherOpen && P(ft);
  });
  var Be = p(qe, 2), st = (P) => {
    xI(P, { get controller() {
      return r();
    } });
  };
  ie(Be, (P) => {
    r().quickOpen && P(st);
  });
  var Lt = p(Be, 2), Pt = (P) => {
    TI(P, { get controller() {
      return r();
    } });
  };
  ie(Lt, (P) => {
    r().dateOpen && P(Pt);
  });
  var Nt = p(Lt, 2), he = (P) => {
    zI(P, { get controller() {
      return r();
    } });
  };
  ie(Nt, (P) => {
    r().contextMenu.open && P(he);
  }), k(Oe), wt(Oe, (P) => i = P, () => i);
  var ve = p(Oe, 2);
  FI(ve, { get controller() {
    return r();
  } });
  var Pe = p(ve, 2), pt = (P) => {
    GI(P, { get controller() {
      return r();
    } });
  };
  ie(Pe, (P) => {
    r().lock.visible && P(pt);
  });
  var lt = p(Pe, 2), Ve = (P) => {
    dT(P, { get controller() {
      return r();
    } });
  };
  ie(lt, (P) => {
    r().signInPromptOpen && P(Ve);
  });
  var B = p(lt, 2);
  iT(B, { get controller() {
    return r();
  } });
  var ee = p(B, 2);
  let ke;
  var Qe = D(ee, !0);
  k($), wt($, (P) => n = P, () => n), G((P, Q, _e, se, Ne, L, X, be, Ce) => {
    me = Ke($, 1, "os-root", null, me, { "os-taskbar-revealed": s(o) }), J($, "data-theme", r().prefs.theme), J($, "data-wallpaper", s(c)), J($, "data-reduce-motion", P), J($, "data-taskbar-autohide", Q), J($, "data-taskbar-mode", r().prefs.taskbarMode), J($, "data-taskbar-liquid", _e), J($, "data-taskbar-icons", r().prefs.taskbarIconSize), J($, "data-taskbar-drag-transparent", se), J($, "data-island-topbar", Ne), J($, "data-desktop-icons", L), J($, "data-monochrome-icons", X), J($, "data-monochrome-tint", be), Jn($, Ce), ke = Ke(ee, 1, "os-toast", null, ke, {
      visible: r().toast.visible,
      "os-toast-error": r().toast.tone === "error"
    }), R(Qe, r().toast.message);
  }, [
    () => String(r().prefs.reduceMotion || !r().prefs.animations),
    () => String(r().prefs.taskbarAutoHide),
    () => String(r().prefs.taskbarLiquidGlass),
    () => String(r().prefs.taskbarDragTransparent),
    () => String(r().prefs.taskbarMode === "floating" && r().prefs.islandTopBar),
    () => String(r().prefs.showDesktopIcons),
    () => String(r().prefs.monochromeIcons),
    () => String(r().prefs.monochromeIcons && r().prefs.monochromeIconTint),
    () => `--taskbar-alpha:${Math.max(0.1, 1 - r().taskbarTransparencyEffective / 100)};--topbar-alpha:${Math.max(0.1, 1 - r().prefs.topBarTransparency / 100)};--accent:${r().prefs.accentColor};--ui-scale:${r().uiScale};--font-scale:${r().prefs.fontScale / 100};--app-corner-radius:${Math.max(0, Math.min(24, Number(r().prefs.appCornerRadius) || 0))}px;--app-icon-radius:${Math.max(0, Math.min(50, Math.round(Number(r().prefs.appIconRadius) || 0)))}%;--app-icon-size:${Math.max(24, Math.min(64, Math.round(Number(r().prefs.appIconSize) || 38)))}px;--mono-icon-hue:${v(r().prefs.monochromeIconColor)}deg;--wallpaper-image:${US(r().prefs.wallpaper)}`
  ]), rr("pointerdown", $, u, !0), M("pointermove", $, h), rr("pointerleave", $, () => {
    w(o, !1);
  }), M("keydown", $, ze), M("contextmenu", $, (P) => {
    r().lock.visible && P.preventDefault();
  }), M("contextmenu", Oe, f), N(e, $), At();
}
Yt([
  "pointermove",
  "keydown",
  "contextmenu"
]);
function mT(e) {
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
function ST(e = {}) {
  const t = new qS(e);
  t.startClock();
  const r = document.querySelector("#app") || document.body;
  document.documentElement.classList.add("os-desktop-active");
  let n = null;
  try {
    r.replaceChildren(), n = nu(pT, {
      target: r,
      props: { controller: t }
    });
  } catch (i) {
    throw console.error("[HummingOS] The desktop could not be mounted", i), i;
  }
  return mT(t), {
    controller: t,
    destroy() {
      try {
        n && wh(n);
      } catch {
      }
      t.destroy(), document.documentElement.classList.remove("os-desktop-active");
    }
  };
}
export {
  qS as DesktopController,
  ST as startDesktop
};
