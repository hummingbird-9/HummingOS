var to = Array.isArray, Ym = Array.prototype.indexOf, Ao = Array.prototype.includes, Ds = Array.from, qu = Object.keys, Mc = Object.defineProperty, vn = Object.getOwnPropertyDescriptor, Xm = Object.getOwnPropertyDescriptors, Zu = Object.prototype, Qm = Array.prototype, yd = Object.getPrototypeOf, Gl = Object.isExtensible, ev = Object.prototype.hasOwnProperty, tv = () => {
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
var pT = 1 << 24, Ur = 2048, Or = 4096, Nc = 8192, xd = 16384, Sd = 32768, Vl = 1 << 25, Ls = 65536, nv = 1 << 17, Io = 1 << 19, Wn = 1 << 28, mT = 1 << 20, Gu = 1 << 21, zc = 1 << 22, qn = 1 << 23, iv = 1 << 27, di = 1 << 26, qi = /* @__PURE__ */ Symbol("$state"), Ad = /* @__PURE__ */ Symbol("component"), Id = /* @__PURE__ */ Symbol("legacy props"), ov = /* @__PURE__ */ Symbol("proxy path"), Td = /* @__PURE__ */ Symbol("attributes"), Kl = /* @__PURE__ */ Symbol("class"), Jl = /* @__PURE__ */ Symbol("style"), Yl = /* @__PURE__ */ Symbol("text"), ea = /* @__PURE__ */ Symbol("form reset"), Xl = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), av = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var sv = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, hi = {}, Zt = /* @__PURE__ */ Symbol("uninitialized");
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
var He = !1;
function Wr(e) {
  He = e;
}
var Cc = !1;
function os(e) {
  Cc = e;
}
var tt;
function or(e) {
  if (e === null)
    throw Rs(), hi;
  return tt = e;
}
function Ia() {
  return or(/* @__PURE__ */ Zr(tt));
}
function k(e) {
  if (He) {
    if (/* @__PURE__ */ Zr(tt) !== null)
      throw Rs(), hi;
    tt = e;
  }
}
function Ir(e = 1) {
  if (He) {
    for (var t = e, r = tt; t--; ) r = /* @__PURE__ */ Zr(r);
    tt = r;
  }
}
function as(e = !0) {
  for (var t = 0, r = tt; ; ) {
    if (Kr(r) === 8) {
      var n = xi(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ Zr(r);
    e && Bs(r), r = i;
  }
}
function Dc(e) {
  if (!e || Kr(e) !== 8)
    throw Rs(), hi;
  return xi(e) ?? "";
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
var Ui = [];
function Md() {
  var e = Ui;
  Ui = [], rv(e);
}
function Bn(e) {
  if (Ui.length === 0 && !ta) {
    var t = Ui;
    queueMicrotask(() => {
      t === Ui && Md();
    });
  }
  Ui.push(e);
}
function xv() {
  for (; Ui.length > 0; ) Md();
}
var Sv = ~(Ur | Or);
function $t(e, t) {
  e.f = e.f & Sv | t;
}
function Ta(e) {
  (e.f & 512) !== 0 || e.edges === null ? $t(e, 0) : $t(e, Or);
}
function Av(e) {
  let t = e.p;
  for (; t !== null && t.c === null; ) t = t.p;
  return t?.c ?? null;
}
function Iv(e, t) {
  return e === null && Lc({ name: t }), e.c ??= new Map(Av(e) || void 0);
}
var er = null;
function vo(e) {
  er = e;
}
function Tv(e, t) {
  const r = Iv(er, "setContext");
  if (0)
    var n;
  return r.set(e, t), t;
}
function xt(e, t = !1, r) {
  er = {
    p: er,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: Ye,
    l: null
  };
}
function St(e) {
  var t = er, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) qd(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, er = t.p, Fc(e);
}
function Fc(e = {}) {
  return Mc(e, Ad, { value: !0 }), e;
}
function To() {
  return !0;
}
var de = null;
function Ev(e, t, r, n) {
  var i = Ye, o = t.map(To() ? ma : Hc);
  {
    n(o);
    return;
  }
  var a = e.filter((f) => !f.settled);
  if (a.length > 0) {
    var l = Ov(He || Cc), c = Nd();
    (a.length === 1 ? a[0].promise : Promise.all(a.map((f) => f.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        l(a[0].run.get_batch());
        try {
          u();
        } catch (f) {
          bn(f, i);
        } finally {
          Ql();
        }
      }
    }).finally(c);
  } else u();
  function u() {
    if (!e.some((p) => p.failed)) {
      if (r.length === 0) {
        n(o);
        return;
      }
      var f = r.map((p) => /* @__PURE__ */ Nv(p)), d = null;
      Eo(() => {
        for (var p of f) if (zv(p)) {
          s(p);
          return;
        }
        d !== null ? Ue.revalidate_branch(d) : d = Sr(() => {
          try {
            n([...o, ...f]);
          } catch (h) {
            bn(h, i);
          }
        });
      }, Ls);
    }
  }
}
function Ov(e = !1) {
  var t = Ye, r = nt, n = er, i = Ue, o = null;
  if (0) var a;
  return function(c = i) {
    An(t), Vr(r), vo(n), os(e), c !== null && (t.f & 16384) === 0 && Hr(c).activate();
  };
}
var Pv = !1;
function Ql(e = !0) {
  Pv = !1, os(!1), An(null), Vr(null), vo(null), e && Ue?.deactivate();
}
var Mv = null;
function Nd() {
  var e = Ye, t = e.b, r = Hr(Ue);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), Hr(r).decrement(e);
  };
}
function Hr(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function ma(e) {
  var t = 2 | Ur;
  return Ye !== null && (Ye.f |= Io), {
    ctx: er,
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
    v: Zt,
    wv: 0,
    parent: Ye,
    ac: null
  };
}
var Xn = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Nv(e, t, r, n) {
  var i = va(Zt);
  i.f |= zc;
  var o = /* @__PURE__ */ new Set(), a = Mv, l = a && Ue, c = a && [];
  function u(f = !1) {
    var d = c;
    if (d !== null) {
      c = f ? null : [], f && (l = null);
      for (const p of d) p();
    }
  }
  return Sg(() => {
    var f = Ye, d = kd();
    try {
      var p = e();
      if (p === Zt) return;
      var h = Promise.resolve(p), v = Ar?.signal;
      h.then((T) => {
        Ql(), v?.aborted || d.resolve(T);
      }, (T) => {
        Ql(), !(v?.aborted || T === Xl && a === null) && d.reject(T === Xl ? Xn : T);
      });
    } catch (T) {
      d.reject(T);
    }
    var b = Ue, g = Nd();
    b.async_deriveds?.get(f)?.reject(Xn), o.add(d), (b.async_deriveds ??= /* @__PURE__ */ new Map()).set(f, d);
    const x = (T, y = void 0) => {
      if (c !== null && y !== Xn && (l ??= b, Hr(b) !== Hr(l))) {
        c.push(() => {
          var _ = (f.f & 16384) !== 0 || (b.linked ? b.async_deriveds?.get(f) !== d : !Hr(b).linked);
          x(T, _ ? Xn : y);
        });
        return;
      }
      if (g(), o.delete(d), y) {
        if (c !== null && l !== null && (o.size > 0 || y === Xn) && Hr(l) === Hr(b) && Hr(b).async_deriveds?.get(f) === d) {
          l = null, u();
          return;
        } else if (y === Xn) return;
      }
      var S = i.equals(T) && !y && (i.f & 8388608) === 0;
      Hr(b).capture(i, y ?? T, S, !!y), a !== null && (a.switch(b), a.continued.push(() => u(!0)), a = null), n?.(y), n = void 0;
    };
    d.promise.then(x, (T) => x(null, T || "unknown"));
  }), Ws(() => {
    n?.(Xn), n = void 0;
    for (const f of o) f.reject(Xn);
    c !== null && queueMicrotask(() => u(!0));
  }), i;
}
function zv(e) {
  return (at?.get(e) ?? e).v === Zt;
}
// @__NO_SIDE_EFFECTS__
function ge(e) {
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
    for (var r = 0; r < t.length; r += 1) gr(t[r]);
  }
}
function Fs(e) {
  var t = Ye, r = e.parent;
  if (!ln && r !== null && e.v !== Zt && (r.f & 24576) !== 0)
    return lv(), Ta(e), e.v;
  An(r);
  var n = Vv;
  try {
    return Cv(e), lh(e);
  } finally {
    An(t);
  }
}
function ss(e) {
  var t = e;
  if (Vs(t)) {
    var r = Rt?.records, n = r?.get(t), i = n === void 0 ? null : Qc(t);
    if (n !== void 0 && _a(n.deps, n.dv, i)) {
      if (mi(i)) return;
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
var lr = null, Hi = null, Ue = null, Ha = null, jt = null;
function ec(e) {
  jt = e;
}
function cs(e) {
  var t = jt = {
    reverted_values: new Map(jt?.reverted_values),
    derived_cache: null,
    parent: jt
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function jc(e, t) {
  for (var r = jt; r !== null; r = r.parent) {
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
var at = null;
function Vo(e) {
  return (at?.get(e) ?? e).v;
}
var ai = null, Rt = null, tc = null, Lv = /* @__PURE__ */ new Set(), Rv = /* @__PURE__ */ new Set(), ta = !1, ra = null, na = null, Vu = 0, Xa = 0;
function Bc() {
  return ++Xa;
}
var Fv = 1, xl = null, Ku = 0, rc = [], us = [];
function Hv(e) {
  for (let t = us.length - 1; t >= 0; t--) e.wv >= us[t] && rc[t].push(e);
}
var Un = class nc {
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
    Hi === null ? lr = Hi = this : (Hi.next = this, this.prev = Hi), Hi = this;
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
      (n & 24576) === 0 && !this.#d(r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, Or), this.revalidate_branch(r));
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
    if (Ue = Ha = this, this.#e !== null && this.#a.length > 0) {
      for (const T of this.#a) {
        var t = this.#e.get(T) ?? 0;
        t <= 1 ? this.#e.delete(T) : this.#e.set(T, t - 1);
      }
      this.#a.length = 0;
    }
    if (jt?.derived_cache?.clear(), this.started = !0, xl = this.id, this.#o !== null) {
      for (const [T, y] of this.#o) this.#k(T, y);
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
        const y = this.#b();
        if (y)
          this.#u(n), this.#u(r), this.#u(this.#n), this.#u(i);
        else {
          for (const S of this.#n) $t(S, 0);
          for (const S of i) $t(S, 0);
        }
        this.#n = [];
        for (const S of l) Ld(S, 0);
        throw y || this.discard(), T;
      } finally {
        rc.pop(), us.pop();
      }
      if (this.#n.length > 0) {
        for (const T of n) this.#n.push(T);
        for (const T of r) this.#n.push(T);
        n.length = 0, r.length = 0;
      }
    }
    if (Ue = null, i.length > 0) {
      var u = nc.ensure();
      for (const T of i) (T.f & 6144) !== 0 && u.schedule(T, Or);
    }
    if (ra = null, na = null, this.merge_requests !== null && this.merge_requests.size > 0) {
      const T = Array.from(this.merge_requests, Hr).filter((y) => y !== this && y.linked && !y.is_fork).sort((y, S) => y.id - S.id);
      if (this.merge_requests.clear(), T.length > 0) {
        this.#u(n), this.#u(r);
        for (var f = this, d = T.length; d--; ) {
          var p = T[d];
          p !== f && (p.#S(f), f = p);
        }
        return f;
      }
    }
    const h = this.#_();
    if (h)
      return this.#u(n), this.#u(r), h.#S(this), h;
    this.#I(!0), this.#A(this.#t);
    var v = ja, b = fo;
    try {
      ja = !0;
      var g = Ju(n);
      Ju(r, g);
    } finally {
      ja = v, fo = b;
    }
    this.#i?.resolve();
    var x = Ue;
    if (!this.#e?.size && (this.#n.length === 0 || x !== null) && this.#g(), x !== null && jt !== null)
      for (const [T, y] of jt.reverted_values) x.previous.get(T)?.wv !== y.wv && jt.reverted_values.delete(T);
    return x;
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
            (o & 6144) === 0 && $t(c, Or), r.add(c);
            continue;
          }
          var a = c;
          n.has(a) || (n.add(a), (o & 155648) === 0 && !this.is_skipped(a) && this.schedule(a, Or));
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
      var n = t[r], i = n.f & (Ur | Or);
      i !== 0 && (this.#y(n, n.dv === null ? Or : i), $t(n, 0));
    }
  }
  capture(t, r, n, i = !1, o = null) {
    var a = this.previous.get(t), l = $v(this, t);
    a === void 0 && (a = l?.previous.get(t), a === void 0 && (t.v !== Zt || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & qn) !== 0,
      assigned: (t.f & di) !== 0
    }), a !== void 0 && this.previous.set(t, a)), ln ? jc(t) : a !== void 0 && (jt?.reverted_values.set(t, a), jt?.derived_cache?.clear());
    var c = {
      v: r,
      wv: n ? t.wv : Gs(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & zc) !== 0
    };
    this.current.set(t, c), ja && (fo ??= /* @__PURE__ */ new Set()).add(t), at?.set(t, c), n && Zs(), ai?.delete(t), !this.is_fork && l !== null && l.previous.set(t, c), !this.is_fork && !n && l === null && Wv(t, c), n || (Xa++, this.mark(t, Ur, o));
  }
  deactivate() {
    Ue = Ha = Rt = null;
  }
  flush() {
    var t = cs(this.previous);
    try {
      this.#c();
    } finally {
      Vu = 0, tc = null, ra = null, na = null, jt = t.parent, this.deactivate();
    }
  }
  discard() {
    this.#A(this.#r), this.#g(), this.#i?.resolve();
  }
  #T() {
    return;
    for (let o = lr; o !== null; o = o.next)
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
    (this.#t ??= /* @__PURE__ */ new Map()).set(t, si?.size ? si : null);
  }
  ondiscard(t) {
    (this.#r ??= /* @__PURE__ */ new Map()).set(t, si?.size ? si : null);
  }
  #A(t) {
    t === null || t.size === 0 || (Si(() => {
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
          jt = r.parent;
        }
      }
    }), t.clear());
  }
  settled() {
    return (this.#i ??= kd()).promise;
  }
  static ensure() {
    if (Ue === null) {
      const t = Ue = new nc();
      Ha === null && !ta && Bn(() => {
        t.started || t.flush();
      });
    }
    return Ue;
  }
  activate() {
    Ue = this, Rt = this, xl !== this.id && (xl = null);
  }
  with_view(t) {
    return Rt === this ? t() : Zv(() => (this.activate(), t()));
  }
  get_record(t) {
    var r = this.records?.get(t);
    return r;
    var n;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null)
      for (var o = To(), a = i.length, l = 0; l < a; l++) {
        var c = i[l], u = c.f;
        if (!(!o && c === Ye)) {
          var f = (u & Ur) === 0;
          if (yg && (u & 131072) !== 0) {
            if (!this.is_fork) {
              f && $t(c, r);
              var d = c;
              fs.size === 0 && Bn(Uv), fs.set(d, this);
            }
          } else if ((u & 2) !== 0) {
            f && $t(c, r);
            var p = c;
            ai?.delete(p), p.mv !== Xa && (p.mv = Xa, this.mark(p, Or, n));
          } else if (f) {
            var h = c;
            (u & 16) !== 0 && Hn !== null && ($t(h, r), Hn.add(h)), n !== null ? ($t(h, r), n.push(h)) : this.schedule(h, r);
          }
        }
      }
  }
  schedule(t, r) {
    if (tc = t, Ha === this || !this.started && !this.is_fork && t === nt) {
      this.#k(t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && Rt === null) {
      this.#k(t, r);
      return;
    }
    (t.f & 2097152) === 0 && (r = Or), this.#y(t, r);
  }
  #k(t, r) {
    (t.f & 2048) === 0 && $t(t, r), this.#n.push(t);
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
      t === null ? lr = r : t.next = r, r === null ? Hi = t : r.prev = t, this.linked = !1, this.#I();
    }
  }
};
function $c(e) {
  return Cd(e);
}
function Cd(e) {
  var t = ta, r = Rt !== Ue ? Rt : null;
  ta = !0;
  try {
    var n;
    for (e && (Cd(), n = e()); ; ) {
      if (xv(), Ue === null) return n;
      Ue.flush();
    }
  } finally {
    ta = t, Rt = r;
  }
}
function jv() {
  if (0) {
    var e;
    for (const r of Ue.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    vv();
  } catch (r) {
    bn(r, tc);
  }
}
var ja = !1, fo = null, Hn = null, si = null;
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
    if ((i.f & 24576) === 0 && !Ue?.is_skipped(i) && !Bv(i) && Vs(i)) {
      Hn = /* @__PURE__ */ new Set();
      var o = wa;
      if (ya(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Us(i), Hn?.size > 0) {
        var a = jt;
        t !== null && cs(t);
        var l = si;
        si = new Map(t);
        try {
          for (const u of Hn) {
            if ((u.f & 24576) !== 0 || Ue?.is_skipped(u)) continue;
            const f = [u];
            let d = u.parent;
            for (; d !== null; )
              Hn.has(d) && (Hn.delete(d), f.push(d)), d = d.parent;
            for (let p = f.length - 1; p >= 0; p--) {
              const h = f[p];
              (h.f & 24576) !== 0 || Ue?.is_skipped(h) || ya(h);
            }
          }
        } finally {
          si = l, Hn?.clear(), jt = a;
        }
      }
      if (wa !== o && Ue !== null && fo !== null) for (const u of fo) {
        var c = Ue.current.get(u);
        c !== void 0 && c.wv > o && (t ??= /* @__PURE__ */ new Map()).set(u, c);
      }
    }
    fo?.clear();
  }
  return Hn = null, t;
}
function $v(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function Wv(e, t) {
  Zs(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | qn : e.f & ~qn, (e.f & 2) !== 0 && (e.f |= di, Ta(e));
}
var fs = /* @__PURE__ */ new Map(), Dd = !1, Yu = null;
function Uv() {
  $c(() => {
    const t = fs;
    fs = /* @__PURE__ */ new Map();
    for (const [r, n] of t) {
      const i = qv.get(r);
      (r.f & 16384) === 0 && ((r.f & 10240) === 0 && ((r.f & 4096) === 0 && $t(r, Or), Vs(r) === !1) || Jv(i));
    }
  });
}
var qv = /* @__PURE__ */ new WeakMap(), Hs = !1;
function Zv(e) {
  var t = at, r = ai, n = Rt;
  Rt = null;
  try {
    return e();
  } finally {
    Rt = n;
  }
}
function Ld(e, t) {
  if (!(t !== 0 && (e.f & 32) !== 0 && e.wv < t)) {
    $t(e, 0);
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
function B(e, t) {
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
    ((t & 131072) !== 0 || !yn && (t & 4194322) !== 0) && To() && (kn === null || !kn.has(e)) && yv();
  }
}
function w(e, t, r = !1) {
  return ia(e), ni(e, t, r);
}
function ni(e, t, r = !1) {
  let n = r ? $e(t) : t;
  return ga(e, n, na);
}
function Kv(e, t) {
  return ia(e), ga(e, t, na);
}
function ga(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = at?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var o = Un.ensure();
    (e.f & 67110914) === 2050 && Fs(e), o.capture(e, t, n, !1, r), To() && Ye !== null && (Ye.f & 6240) === 0 && Og(e);
  } else ln && jc(e);
  return t;
}
function Jv(e) {
  Kv(e, e.v + 1);
}
function Qu(e) {
  ni(e, e.v + 1);
}
var Yv = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function ef(e) {
  return ((ln && !Hs && e.wv <= qs ? jt?.reverted_values.get(e) : void 0) ?? at?.get(e) ?? e).v;
}
function $e(e) {
  if (typeof e != "object" || e === null || qi in e || Ad in e) return e;
  const t = yd(e);
  if (t !== Zu && t !== Qm) return e;
  var r = /* @__PURE__ */ new Map(), n = to(e), i = /* @__PURE__ */ B(0), o = null, a = Zi, l = (h) => {
    if (Zi === a) return h();
    var v = nt, b = Zi;
    Vr(null), of(a);
    var g = h();
    return Vr(v), of(b), g;
  }, c = e;
  n && r.set("length", /* @__PURE__ */ B(e.length, o));
  var u = "";
  let f = !1;
  function d(h) {
    if (!f) {
      f = !0, u = h, Xu(i, `${u} version`);
      for (const [v, b] of r) Xu(b, Xv(u, v));
      f = !1;
    }
  }
  var p = (h, v) => l(() => {
    var b = v?.writable ? v.value : Zt, g = /* @__PURE__ */ B(b, o);
    try {
      g.v = $e(b);
    } catch {
    }
    return g;
  });
  return new Proxy(c, {
    defineProperty(h, v, b) {
      (!("value" in b) || b.configurable === !1 || b.enumerable === !1 || b.writable === !1) && wv(), ia(i);
      var g = r.get(v);
      return g === void 0 ? l(() => {
        var x = /* @__PURE__ */ B(b.value, o);
        return r.set(v, x), x;
      }) : ni(g, b.value, !0), !0;
    },
    deleteProperty(h, v) {
      ia(i);
      var b = r.get(v);
      if (b === void 0) {
        var g = vn(h, v);
        if (g === void 0) return !0;
        b = p(v, g), r.set(v, b);
      } else if (Vo(b) === Zt)
        return ln && jc(b, i), !0;
      return ni(b, Zt), Qu(i), !0;
    },
    get(h, v, b) {
      if (v === qi) return e;
      var g = r.get(v);
      if (g === void 0) {
        var x = v in h, T = x ? vn(h, v) : void 0;
        (!x || T?.writable || !T && nt !== null) && (g = l(() => {
          var S = T ? $e(h[v]) : Zt, _ = /* @__PURE__ */ B(S, o);
          return _;
        }), r.set(v, g));
      }
      if (g !== void 0) {
        var y = s(g);
        return y !== Zt ? y : Reflect.get(t, v, b);
      }
      return Reflect.get(h, v, b);
    },
    getOwnPropertyDescriptor(h, v) {
      this.has?.(h, v);
      var b = Reflect.getOwnPropertyDescriptor(h, v), g = r.get(v);
      if (g === void 0 && b === void 0 && nt !== null && (g = p(v, b), r.set(v, g)), g !== void 0) {
        var x = s(g);
        if (x === Zt) return;
        if (b && "value" in b) b.value = x;
        else return {
          enumerable: !0,
          configurable: !0,
          value: x,
          writable: !0
        };
      }
      return b;
    },
    has(h, v) {
      if (v === qi) return !0;
      var b = r.get(v), g = b === void 0 && Reflect.has(h, v);
      return b !== void 0 || (Ye !== null || nt !== null) && (!g || vn(h, v)?.writable) ? (b === void 0 && (b = l(() => {
        var x = g ? $e(h[v]) : Zt, T = /* @__PURE__ */ B(x, o);
        return T;
      }), r.set(v, b)), s(b) !== Zt || v in t) : g;
    },
    set(h, v, b, g) {
      ia(i);
      var x = r.get(v), T = vn(h, v), y = x === void 0 ? T !== void 0 : Vo(x) !== Zt;
      if (!y && T === void 0 && v in h && (!(vn(t, v) ?? vn(Zu, v))?.writable || !Gl(h)))
        return !0;
      if (n && v === "length") for (var S = b; S < Vo(x); S += 1) {
        var _ = r.get(S + "");
        _ === void 0 && S in h && (_ = p(S + "", vn(h, S)), r.set(S + "", _)), _ !== void 0 && ni(_, Zt);
      }
      if (x === void 0)
        (!y || T?.writable) && (x = p(v, T), ni(x, $e(b)), r.set(v, x));
      else {
        var I = l(() => $e(b));
        ni(x, I);
      }
      if (T?.set && T.set.call(g, b), !y) {
        if (n && typeof v == "string") {
          var E = r.get("length"), z = Number(v);
          Number.isInteger(z) && z >= Vo(E) && ni(E, z + 1);
        }
        Qu(i);
      }
      return !0;
    },
    ownKeys(h) {
      s(i);
      var v = Reflect.ownKeys(h).filter((x) => {
        var T = r.get(x);
        return T === void 0 || ef(T) !== Zt;
      });
      for (var [b, g] of r) ef(g) !== Zt && !ev.call(h, b) && v.push(b);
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
    if (e !== null && typeof e == "object" && qi in e) return e[qi];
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
    Hd = vn(t, "firstChild").get, jd = vn(t, "nextSibling").get, Gl(e) && (e[Kl] = void 0, e[Td] = null, e[Jl] = void 0, e.__e = void 0), Gl(r) && (r[Yl] = void 0);
  }
}
function tg(e) {
  return de ? de.createText(e) : document.createTextNode(e);
}
function ba() {
  return de ? de.createText("") : document.createTextNode("");
}
function pi() {
  return de ? de.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Sn(e) {
  return de ? de.getFirstChild(e) : Hd.call(e);
}
// @__NO_SIDE_EFFECTS__
function Zr(e) {
  return de ? de.getNextSibling(e) : jd.call(e);
}
function A(e, t) {
  if (!He) return /* @__PURE__ */ Sn(e);
  var r = /* @__PURE__ */ Sn(tt);
  if (r === null) r = Gr(tt, ba());
  else if (t && Kr(r) !== 3) {
    var n = ba();
    return ki(r, n), or(n), n;
  }
  return t && js(r), or(r), r;
}
function It(e, t = !1) {
  if (!He) {
    var r = /* @__PURE__ */ Sn(e);
    return ng(r) && xi(r) === "" ? /* @__PURE__ */ Zr(r) : r;
  }
  if (t) {
    if (Kr(tt) !== 3) {
      var n = ba();
      return tt && ki(tt, n), or(n), n;
    }
    js(tt);
  }
  return tt;
}
function D(e, t = !1) {
  if (!He) return /* @__PURE__ */ Sn(e);
  var r = A(e, t);
  return k(e), r;
}
function m(e, t = 1, r = !1) {
  let n = He ? tt : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ Zr(n);
  if (!He) return n;
  if (r) {
    if (Kr(n) !== 3) {
      var o = ba();
      return n === null ? i && ig(i, o) : ki(n, o), or(o), o;
    }
    js(n);
  }
  return or(n), n;
}
function Wc(e) {
  if (de) {
    for (var t = de.getFirstChild(e); t !== null; ) {
      var r = de.getNextSibling(t);
      de.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function Bd() {
  return si === null ? !1 : (Ye.f & Sd) !== 0;
}
function $d(e, t, r) {
  return de ? de.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function Yi() {
  return de ? de.createFragment() : document.createDocumentFragment();
}
function rg(e = "") {
  return de ? de.createComment(e) : document.createComment(e);
}
function Uc(e, t, r = "") {
  if (de) {
    de.setAttribute(e, t, r);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function js(e) {
  if (de || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Kr(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function ng(e) {
  return de ? !!e && Kr(e) === 8 : e instanceof Comment;
}
function Kr(e) {
  if (e != null) {
    if (de) {
      const t = de.getNodeType(e);
      return sv[t];
    }
    return e.nodeType;
  }
}
function qc(e) {
  return de ? "" : e.nodeName;
}
function Wd(e) {
  return de ? de.getLastChild(e) : e.lastChild;
}
function Zc(e) {
  return de ? de.getParent(e) : e.parentNode;
}
function Gr(e, t) {
  return de ? (de.insert(e, t, null), t) : e.appendChild(t);
}
function ki(e, t) {
  if (de) {
    var r = de.getParent(e);
    de.insert(r, t, e);
    return;
  }
  e.before(t);
}
function ig(e, t) {
  if (de) {
    var r = de.getParent(e), n = de.getNextSibling(e);
    de.insert(r, t, n);
    return;
  }
  e.after(t);
}
function Bs(e) {
  if (de) {
    de.remove(e);
    return;
  }
  e.remove();
}
function og(e, t) {
  return de ? (de.remove(t), t) : e.removeChild(t);
}
function ag(e, t) {
  if (de) {
    de.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function xi(e) {
  return de ? de.getText(e) : e.nodeValue;
}
function Gc(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function sg(e, t) {
  if (de) {
    Gc(de, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function lg(e, t) {
  if (de) {
    Gc(de, e, "checked", t);
    return;
  }
  e.checked = t;
}
function $s(e, t) {
  return de ? de.getAttribute(e, t) : e.getAttribute(t);
}
function go(e, t) {
  if (de) {
    de.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function ic(e, t) {
  return de ? de.hasAttribute(e, t) : e.hasAttribute(t);
}
function cg(e, t) {
  de && Rc({ operation: "innerHTML" }), e.innerHTML = t;
}
function ug(e, t) {
  return de && Rc({ operation: "importNode" }), document.importNode(e, t);
}
function Ud(e, t, r, n) {
  if (de) {
    de.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function fg(e, t, r, n) {
  if (de) {
    de.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function dg(e, t) {
  return de && Rc({ operation: "dispatchEvent" }), e.dispatchEvent(t);
}
function hg(e, t, r, n) {
  e.style.setProperty(t, r, n);
}
function pg(e, t) {
  e.style.removeProperty(t);
}
function mg(e, t) {
  if (de) {
    de.setAttribute(e, "style", t);
    return;
  }
  e.style.cssText = t;
}
function vg(e, t, r) {
  e.classList.toggle(t, r);
}
function gg(e) {
  var t = Ye;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  bn(e, t);
}
function bn(e, t) {
  if (e === hi) throw e;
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
  Ye === null && (nt === null && mv({ rune: e }), pv()), ln && hv({ rune: e });
}
function wg(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Tn(e, t) {
  var r = Ye;
  r !== null && (r.f & 8192) !== 0 && (e |= Nc);
  var n = {
    ctx: er,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | Ur | 512,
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
    r: de
  }, i = n;
  if ((e & 4) !== 0)
    ra !== null ? ra.push(n) : Un.ensure().schedule(n, Ur);
  else if (t !== null) {
    try {
      ya(n);
    } catch (a) {
      throw gr(n), a;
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
  return nt !== null && !yn;
}
function Ws(e) {
  const t = Tn(0, null);
  return $t(t, 0), t.teardown = e, t;
}
function Gt(e) {
  bg("$effect");
  var t = Ye.f;
  if (!nt && (t & 32) !== 0 && er !== null && !er.i) {
    var r = er;
    (r.e ??= []).push(e);
  } else return qd(e);
}
function qd(e) {
  return Tn(4, e);
}
var yg = !1;
function kg(e) {
  Un.ensure();
  const t = Tn(64 | Io, e);
  return () => {
    gr(t);
  };
}
function xg(e) {
  Un.ensure();
  const t = Tn(64 | Io, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? bo(t, () => {
      gr(t), n(void 0);
    }) : (gr(t), n(void 0));
  });
}
function Zd(e) {
  return Tn(4, e);
}
function Sg(e) {
  return Tn(zc | Io, e);
}
function Vc(e, t = 0) {
  return Tn(t, e);
}
function Z(e, t = [], r = [], n = []) {
  Ev(n, t, r, (i) => {
    Tn(0, () => {
      e(...i.map(s));
    });
  });
}
function Eo(e, t = 0) {
  var r = Tn(16 | t, e);
  return r;
}
function Sr(e) {
  return Tn(32 | Io, e);
}
function Gd(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = ln, n = qs, i = jt, o = nt;
    nf(!0), Vr(null);
    try {
      t.call(null);
    } catch (a) {
      bn(a, e.parent);
    } finally {
      nf(r, n), ec(i), Vr(o);
    }
  }
}
function Kc(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    tu(n);
    var i = n.next;
    (n.f & 64) !== 0 ? (r !== null && Us(n), Vd(n)) : gr(n, t), n = i;
  }
}
function Ag(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 64) !== 0 ? (Us(t), Vd(t)) : (t.f & 32) === 0 && gr(t), t = r;
  }
}
function Vd(e) {
  e.parent = e.prev = e.next = null, Hv(e);
}
function gr(e, t = !0) {
  var r = !1, n = null;
  t && e.nodes !== null && e.nodes.end !== null && (Kd(e.nodes.start, e.nodes.end), r = !0), e.f |= Vl, Kc(e, t && !r), ru(e);
  var i = e.nodes && e.nodes.t;
  if (i !== null) for (const a of i) a.stop();
  Gd(e), e.f ^= Vl, e.f |= xd;
  var o = e.parent;
  o !== null && o.first !== null && Us(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Kd(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Zr(e);
    Bs(e), e = r;
  }
}
function Us(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function bo(e, t, r = !0) {
  var n = [];
  e.f |= 256, Jd(e, n, !0);
  var i = () => {
    r && gr(e), t && t();
  }, o = n.length;
  if (o > 0) {
    var a = jt, l = () => {
      if (!--o) {
        var u = jt;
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
function li(e) {
  if ((e.f & 8448) !== 0) {
    var t = (e.f & Wn) === 0;
    t && (e.f &= -257), Yd(e, !0, t);
  }
}
function Yd(e, t, r) {
  e.f &= ~Nc;
  var n = !1;
  ((e.f & 6144) !== 0 || n) && Un.ensure().schedule(e, Or);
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
      var o = n === i ? null : /* @__PURE__ */ Zr(n);
      Gr(t, n), n = o;
    }
}
var Ig = null;
function Tg(e) {
  He && /* @__PURE__ */ Sn(e) !== null && Wc(e);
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
  var t = nt, r = Ye;
  Vr(null), An(null);
  try {
    return e();
  } finally {
    Vr(t), An(r);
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
  if (to(e) && t.some((a) => a !== null && typeof a == "object")) {
    var r = /* @__PURE__ */ new Map();
    for (var n of e) {
      var i = ds(n);
      i !== n && r.set(i, n);
    }
    for (var o = 0; o < t.length; o++) t[o] = r.get(t[o]) ?? t[o];
  }
  return $e(t);
}
var ln = !1, qs = 0;
function nf(e, t = wa) {
  ln = e, qs = t;
}
var th = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, nt = null, Qa = null, yn = !1;
function Vr(e) {
  nt = e;
}
var Ye = null;
function An(e) {
  Ye = e;
}
var kn = null;
function rh(e) {
  nt !== null && ((nt.f & 2097152) !== 0 || (nt.f & 2) !== 0) && (kn ??= /* @__PURE__ */ new Set()).add(e);
}
var Lt = null, oa = null, pn = null;
function Og(e) {
  Qa !== null && (pn ??= []).push(e);
}
var wa = 1, nh = [], Br = 1, ho = 1;
function Yc() {
  return ho - Br - (Lt === null ? 0 : Lt.length);
}
var Pg = 0, Zi = 0;
function of(e) {
  Zi = e;
}
var ci = 0, ui = null, ps = 0, oc = 0;
function Zs() {
  (ci !== 0 || at !== null) && (ui?.clear(), oc++, ps = Bc());
}
function Mg() {
  ci = 0, ui = null;
}
function Ng(e) {
  if (ui !== null) {
    var t = ui.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Gs(e = !1) {
  return e || Zs(), ++wa;
}
function ih(e) {
  return at === null ? (ss(e), e.wv) : (e.f & 2) !== 0 ? ls(e).wv : (at.get(e) ?? e).wv;
}
function _a(e, t, r = null) {
  if (e !== null) {
    ci !== 0 && at !== null && (ci += t.length, ci > 1e5 && (ui ??= /* @__PURE__ */ new Map()));
    for (var n = 0; n < t.length; n++) {
      var i = ih(e[n]);
      if (mi(r)) return !0;
      if (i !== t[n]) return !1;
    }
  }
  return !0;
}
function Xc(e, t, r = null, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    if (mi(r)) return !1;
    var o = e[i];
    if ((o.f & 2) === 0) {
      if (ih(o) > t) return !0;
      continue;
    }
    var a = o;
    if (at === null ? ss(o) : a = ls(o), mi(r)) return !1;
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
  return (e.f & 4194320) !== 0 && Rt?.get_record(e) || e;
}
function Qc(e) {
  var t = (e.f & 2) !== 0 ? e.parent : e;
  return mi(t) ? null : t;
}
function mi(e) {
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
    if (ci !== 0 && (t & 514) === 2 && at === null) {
      var a = e, l = ps;
      if (a.mv === l) return !1;
      if (!_a(i, o, r)) return !0;
      l === ps && !mi(r) && (a.mv = l);
    } else if (!_a(i, o, r)) return !0;
  }
  return mi(r) || (t & 512) !== 0 && $t(e, 0), !1;
}
function ah(e, t, r, n = Ur) {
  var i = e.reactions;
  if (i !== null && !(kn !== null && kn.has(e)))
    for (var o = 0; o < i.length; o++) {
      var a = i[o];
      if ((a.f & 2) !== 0) {
        var l = a;
        if (l.mv === r) continue;
        l.mv = r, ah(l, t, r, Or);
      } else t === a && Un.ensure().schedule(t, n);
    }
}
var Ar = null, on = !1;
function vi(e) {
  on && e && hs(() => e.abort(Xl));
}
function ms(e, t, r = !1) {
  if (!(!on || !t?.ac)) {
    for (var n = lr; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === Rt || eu(Ue, n)))) return;
    vi(t.ac), t.ac = null;
  }
}
function zg(e, t) {
  var r = Ue, n = (t & 2) !== 0;
  if (!(n && ln && !Hs)) {
    var i = r === null || !r.is_fork;
    ms(e, Rt?.records?.get(e), !0), (n ? at === null || i && Cg(e) : i) && vi(e.ac);
    for (var o = lr; o !== null; o = o.next) eu(r, o) && ms(e, o.records?.get(e), !0);
  }
}
function sh(e) {
  vi(e.ac), e.ac = Ar;
}
function Cg({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function eu(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (at === null || t.previous.size === 0 || e.folded.includes(t));
}
function tu(e) {
  if (!on || (e.f & 134217728) === 0) return !1;
  e.f ^= iv, vi(e.ac), e.ac = null;
  for (var t = lr; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (vi(r.ac), r.ac = null);
  }
  return !0;
}
function Dg(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : Rt !== null && Rt === Ue;
}
function lh(e) {
  const t = Ue;
  var r = Lt, n = Br, i = oa, o = pn, a = nt, l = Qa, c = kn, u = er, f = yn, d = Zi, p = e.f, h = e.deps;
  Br = ho, Lt = null, oa = null, pn = null, nt = (p & 96) === 0 ? e : null, kn = null, Qa = e, vo(e.ctx), yn = !1, Zi = ++Pg;
  var v = Ar;
  Ar = null, on && (p & 134217728) !== 0 && zg(e, p);
  try {
    e.f |= Gu;
    var b = (0, e.fn)();
    if (e.f |= Sd, sf(e, p, b, !1), pn !== null && To() && !yn && ho > Br && (e.f & 6146) === 0)
      for (var g = Bc(), x = 0; x < pn.length; x++) ah(pn[x], e, g);
    return pn !== null && a !== null && a === l && a !== e && (o === null ? o = pn : o.push(...pn)), b;
  } catch (S) {
    var T = S;
    try {
      if (Dd && (p & 2) !== 0) throw S;
      T = gg(S);
    } finally {
      sf(e, p, T, T === S);
    }
    return T;
  } finally {
    var y = Ar?.signal;
    on && t !== null && y !== void 0 && y.addEventListener("abort", () => {
      if (Ue !== null) {
        const S = Hr(t);
        S !== Ue && S.linked && !S.is_fork && (Ue.merge_requests ??= /* @__PURE__ */ new Set()).add(S);
      }
    }), Lt !== null && af(Lt, Lt.length), h !== null && af(h, Yc()), e.f ^= Gu, ho = Br, Br = n, Lt = r, oa = i, pn = o, nt = a, Qa = l, kn = c, vo(u), yn = f, Zi = d, Ar = v;
  }
}
function af(e, t) {
  if (Br === 1) for (let r = 0; r < t; r++) e[r].rv = 0;
  else for (let r = t - 1; r >= 0; r--) e[r].rv = nh.pop();
}
function sf(e, t, r, n) {
  var i = e.deps, o = ho - Br, a = e.dv;
  if ((e.f & 16384) !== 0) {
    vi(Ar);
    return;
  }
  if (on && Ar !== null && (e.f & 134217728) === 0 && (vi(Ar), Ar = null), (t & 2) !== 0 && ln && !Hs) {
    jg(i, o, t, r, n);
    return;
  }
  if ((t & 2) !== 0 && at === null && lr !== null && lr.next !== null && uh(e, t), Lt === null && at === null && a !== null && o === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var l = 0; l < o; l++) a[l] = i[l].wv;
    a.length !== o && (a.length = o), (t & 2) !== 0 && ch(e, r, n), on && (e.ac || Ar) && sh(e);
    return;
  }
  Lg(e, t, o, r, n);
}
function ch(e, t, r) {
  if (Dd && r) {
    e.dv = null, $t(e, Ur);
    return;
  }
  var n = e.f & ~di;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Gs(!0), n = r ? n | qn : n & ~qn), e.f = n, Ta(e);
}
function Lg(e, t, r, n, i) {
  var o = Dg(t), a = e.deps, l = a, c = Yc();
  (Lt !== null || c !== a?.length) && (l = c === 0 ? Lt : a.slice(0, c).concat(Lt ?? []));
  var u = (!o && at === null ? e.dv : oa) ?? [];
  if (at === null) for (var f = 0; f < r; f++) u[f] = l[f].wv;
  else for (f = 0; f < r; f++) {
    var d = l[f];
    (d.f & 2) === 0 ? u[f] = (at.get(d) ?? d).wv : u[f] ??= -1;
  }
  if (at !== null && (t & 2) !== 0) {
    var p = e, h = at.get(p);
    for (o = h !== void 0 && h.wv !== p.wv, f = 0; !o && f < r; f++)
      d = l[f], o = u[f] !== d.wv || (d.f & 6144) !== 0;
    o || uh(p, t);
  }
  u.length !== r && (u.length = r);
  var v = o || dh(e), b = _g() && (e.f & 512) !== 0, g = e.edges;
  if (o && g !== null) {
    if (Lt !== null) {
      e.edges = g = g.slice();
      for (d of Lt) Ao.call(g, d) || (g.push(d), b && (d.reactions ??= []).push(e));
    }
  } else if (!v && g === a) {
    if (g !== null) for (f = c; f < g.length; f++) vs(e, g[f]);
    if (b && Lt !== null) for (d of Lt) (d.reactions ??= []).push(e);
    e.edges = l;
  } else {
    var x = new Set(l);
    if (v) for (var T = lr; T !== null; T = T.next) for (d of T.records?.get(e)?.deps ?? []) x.add(d);
    var y = v ? Array.from(x) : l;
    for (d of g ?? []) x.delete(d) || vs(e, d);
    if (b) for (d of x) (d.reactions ??= []).push(e);
    e.edges = y;
  }
  if (o) {
    var S = Rt;
    (S.records ??= /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: l,
      dv: u,
      v: n,
      e: i,
      wv: Rg(e, S, n, i),
      ac: Ar
    } : {
      deps: l,
      dv: u,
      ac: Ar
    });
  } else
    e.deps = l, e.dv = u, on && (e.ac || Ar) && sh(e), (t & 2) !== 0 && (ch(e, n, i), Rt?.records?.delete(e));
}
function uh(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = on ? e.ac : null, o = i !== null && Ue !== null && Ue.is_fork && !i.signal.aborted, a = lr; a !== null; a = a.next) a !== Rt && !a.records?.has(e) && (i === null || o || eu(Ue, a)) && (n ??= {
      deps: e.deps,
      dv: r.slice(),
      v: e.v,
      wv: e.wv,
      e: (t & qn) !== 0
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
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | qn : r.f & ~qn) & ~di, Ta(r);
  }
  on && vi(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function dh(e) {
  for (var t = lr; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Fg(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || dh(e))) {
    for (var n of t) (r === null || !Ao.call(r, n)) && vs(e, n);
    e.edges = r;
  }
}
function hh(e, t) {
  var r = e.reactions ??= [];
  Ao.call(r, t) || r.push(t);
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
  if (r === null && (t.f & 2) !== 0 && (Lt === null || !Ao.call(Lt, t))) {
    var o = t;
    if ((o.f & 512) !== 0 && (o.f ^= 512, ai?.delete(o)), o.v !== Zt && Ta(o), on && tu(o)) {
      Zs(), $t(o, Ur), o.dv = null;
      for (var a = lr; a !== null; a = a.next) a.records?.delete(o);
      ai?.delete(o);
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
    $t(e, 0);
    var r = Ye;
    Ye = e;
    var n = null;
    if (0)
      var i, o;
    try {
      if ((t & 16777232) !== 0 ? Ag(e) : Kc(e), Gd(e), (e.f & 16384) !== 0) return;
      var a = lh(e);
      if (e.teardown = typeof a == "function" ? a : null, (t & 96) === 0 && (e.wv = wa), 0)
        for (var l of e.edges) ;
    } finally {
      Ye = r;
    }
  }
}
async function mr() {
  await Promise.resolve(), $c();
}
function s(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  Ig?.add(e);
  var i = null, o = !1;
  if (nt !== null && !yn && !(Ye !== null && (Ye.f & 16384) !== 0) && (kn === null || !kn.has(e))) {
    n = r && (e.f & 512) === 0 && (nt.f & 512) !== 0;
    var a = nt.deps;
    if ((nt.f & 2097152) !== 0)
      e.rv < Br && (Br !== 1 && nh.push(e.rv), e.rv = ho++, Lt !== null ? Lt.push(e) : (a === null || a[e.rv - Br] !== e) && (Lt = [e])), o = !0;
    else {
      i = nt;
      var l = nt.edges;
      (l === null || !Ao.call(l, e)) && (nt.edges = l === null ? [e] : [...l, e]), hh(e, nt);
    }
  }
  if (0) {
    if (!yn && Rt === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (nt === null || (nt.f & 2097152) === 0) && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var c;
    if (0 && !e.trace) {
      if (c)
        var u, f;
    }
  }
  if (ln && !Hs) {
    var d = mh(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var p;
  if (r) {
    var h = e, v = (t & 32768) === 0 && h.edges === null;
    if (n && (h.f |= 512), (t & 512) === 0 && !v) {
      var b = ci === 0;
      b && (ci = 1, ps = Bc());
      try {
        at === null ? ss(h) : p = ls(h);
      } finally {
        b && Mg(), n && (zd(h), ph(h));
      }
    } else at === null ? ss(h) : p = ls(h);
    if (p !== void 0 && o) {
      var g = e.rv - Br, x = oa ??= new Array(g + 1), T = x[g];
      T === void 0 ? x[g] = p.wv : T !== p.wv && (x[g] = -1);
    }
  } else at !== null && (p = at.get(e));
  if (i !== null && Hg(i, e, p === void 0 ? e.wv : p.wv), p !== void 0 && p !== e) {
    if (p.e) throw p.v;
    return p.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Hg(e, t, r) {
  var n = oh(e), i = n.deps;
  n.dv !== null && (i === null || !Ao.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function ph(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      hh(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (zd(t), ph(t));
}
function jg(e, t, r, n, i) {
  for (var o = 0, a = Yc(), l = 0; l < t; l++) {
    var c = l < a ? e[l] : Lt[l - a];
    o = Math.max(o, vh(c));
  }
  th = {
    v: n,
    wv: o,
    e: i,
    assigned: (r & di) !== 0
  };
}
function mh(e) {
  var t = e.wv > qs ? void 0 : jt?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (jt ?? cs()).derived_cache ??= /* @__PURE__ */ new Map(), i = n.get(r);
  if (i !== void 0) return i;
  var o = t ?? at?.get(r), a = o === void 0 ? (r.f & di) !== 0 : o.assigned, l = o === void 0 && !a ? r.dv : null, c = r.deps ?? [], u = a || l !== null, f = l?.length ?? c.length;
  o ??= {
    v: r.v,
    wv: r.wv,
    e: (r.f & qn) !== 0,
    assigned: (r.f & di) !== 0
  };
  for (var d = 0; u && d < f; d++) {
    var p = vh(c[d]);
    u = l === null ? p <= o.wv : p === l[d];
  }
  return u ? i = o : (Fs(r), i = th, o.wv < i.wv && !o.e && !i.e && r.equals.call(o, i.v) && (i.wv = o.wv)), n.set(r, i), i;
}
function vh(e) {
  return (mh(e) ?? at?.get(e) ?? e).wv;
}
function Si(e) {
  var t = yn;
  try {
    return yn = !0, e();
  } finally {
    yn = t;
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
], gT = [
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
], Ko = /* @__PURE__ */ Symbol("events"), es = /* @__PURE__ */ Symbol("propagation stopped at"), gh = /* @__PURE__ */ new Set(), ac = /* @__PURE__ */ new Set();
function po(e) {
  if (!He) return;
  go(e, "onload"), go(e, "onerror");
  const t = e.__e;
  t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
    e.isConnected && dg(e, t);
  }));
}
function qg(e, t, r, n = {}) {
  var i = de != null;
  function o(...a) {
    if (i) return hs(() => r?.apply(this, a));
    var l = a[0];
    if (n.capture || sc.call(t, l), n.capture || l[es] !== t) return hs(() => r?.call(this, l));
  }
  return Ud(t, e, o, n), o;
}
function Qt(e, t, r, n, i) {
  var o = {
    capture: n,
    passive: i
  }, a = qg(e, t, r, o);
  de == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Ws(() => {
    fg(t, e, a, o);
  });
}
function M(e, t, r) {
  (t[Ko] ??= {})[e] = r;
}
function Ut(e) {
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
var Sl = null, Al = !1;
function sc(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[es] === t)) {
    r || delete e[es];
    var n = t.ownerDocument, i = e.type, o = e.composedPath?.() || [], a = o[0] || e.target;
    Sl = e, Al || (Al = !0, setTimeout(() => {
      Al = !1, Sl = null;
    }));
    var l = 0, c = Sl === e && e[Ko];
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
      var d = nt, p = Ye;
      Vr(null), An(null);
      try {
        for (var h, v = []; a !== null && a !== t; ) {
          try {
            var b = a[Ko]?.[i];
            b != null && (!a.disabled || e.target === a) && b.call(a, e);
          } catch (g) {
            h ? v.push(g) : h = g;
          }
          if (e.cancelBubble) {
            r || (e[es] = t);
            break;
          }
          l++, a = l < o.length ? o[l] : null;
        }
        if (h) {
          for (let g of v) queueMicrotask(() => {
            throw g;
          });
          throw h;
        }
      } finally {
        a = null, e[Ko] = t, delete e.currentTarget, Vr(d), An(p);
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
function fi(e, t) {
  var r = Ye;
  r.nodes === null && (r.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function H(e, t) {
  var r = (t & 1) !== 0, n, i = !e.startsWith("<!>");
  return () => {
    if (He)
      return fi(tt, null), tt;
    n === void 0 && (n = Kg(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ Sn(n)));
    var o = ug(n, !0);
    return r ? fi(/* @__PURE__ */ Sn(o), Wd(o)) : fi(o, o), o;
  };
}
function tn(e = "") {
  if (!He) {
    var t = tg(e + "");
    return fi(t, t), t;
  }
  var r = tt;
  return Kr(r) !== 3 ? (ki(r, r = ba()), or(r)) : js(r), fi(r, r), r;
}
function qr() {
  if (He)
    return fi(tt, null), tt;
  var e = Yi(), t = rg(""), r = pi();
  return Gr(e, t), Gr(e, r), fi(t, r), e;
}
function N(e, t) {
  if (He) {
    var r = Ye;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = tt), Ia();
    return;
  }
  e !== null && ki(e, t);
}
var Jg = Ls | Io, lf = !1, Yg = class {
  parent;
  is_pending = !1;
  transform_error;
  #t;
  #r = He ? tt : null;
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
      var o = Ye;
      o.b = this, o.f |= 128, r(i);
    }, this.parent = Ye.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), this.#i = Eo(() => {
      if (He) {
        const i = Dc(this.#r);
        Ia();
        const o = !1;
        if (i.startsWith("[?")) {
          const a = JSON.parse(i.slice(2));
          this.#d(a);
        } else o ? this.#w() : this.#b();
      } else this.#v();
    }, Jg), He && (this.#t = tt);
  }
  #b() {
    var e = He;
    try {
      this.#o = Sr(() => this.#a(this.#t));
    } catch (t) {
      e && Wr(!0), this.error(t);
    }
  }
  #d(e) {
    const t = this.#e.failed, { reset: r, invoke_onerror: n } = this.#m(e);
    Bn(n), t && (this.#s = Sr(() => {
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
        t = !0, r && kv(), this.#s !== null && bo(this.#s, () => {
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
            bn(o, this.#i && this.#i.parent);
          }
      }
    };
  }
  #c() {
    return (this.#i.f & (xd | Vl)) !== 0;
  }
  #w() {
    const e = this.#e.pending;
  }
  #v() {
    try {
      this.local_pending_count = 0, this.#o = Sr(() => {
        this.#a(this.#t);
      });
      const r = void 0;
      var e = Un.ensure();
      if (r && !this.is_ready(e)) {
        this.is_pending = !0;
        var t = this.#l = Yi();
        Jc(this.#o, t), this.#n = Sr(() => r(this.#t)), Rv.add(this);
      }
    } catch (r) {
      this.error(r);
    }
  }
  defer_effect(e) {
    this.#f.push(e);
  }
  #p(e) {
    var t = Ye, r = nt, n = er;
    An(this.#i), Vr(this.#i), vo(this.#i.ctx);
    var i = null;
    try {
      return Un.ensure().with_view(e);
    } finally {
      An(t), Vr(r), vo(n);
    }
  }
  is_ready(e) {
    return e.is_boundary_ready(this.#o);
  }
  reveal() {
    if (this.is_pending = !1, this.#n && bo(this.#n, () => {
      this.#n = null;
    }), this.#l) {
      var e = null;
      ki(this.#t, this.#l), this.#l = null;
    }
  }
  queue_effects(e) {
    for (const t of this.#f)
      $t(t, Ur), e.push(t);
    this.#f.length = 0;
  }
  update_effect_pending(e) {
  }
  error(e) {
    if (e === hi || !lf || !this.#e.onerror && !this.#e.failed) throw e;
    this.#_(e);
  }
  #_(e) {
    if (!lf) return;
    this.#o && (gr(this.#o), this.#o = null), this.#n && (gr(this.#n), this.#n = null), this.#s && (gr(this.#s), this.#s = null), He && (or(this.#r), Ir(), or(as()));
    let t = this.#e.failed;
    const r = (n) => {
      if (this.#c()) return;
      const { reset: i, invoke_onerror: o } = this.#m(n);
      o(), t && !this.#c() && (this.#s = this.#p(() => {
        try {
          return Sr(() => {
            var a = Ye;
            a.b = this, a.f |= 128, t(this.#t, () => n, () => i);
          });
        } catch (a) {
          return bn(a, this.#i.parent), null;
        }
      }));
    };
    Bn(() => {
      if (!this.#c()) {
        var n;
        try {
          n = this.transform_error(e);
        } catch (i) {
          bn(i, this.#i && this.#i.parent);
          return;
        }
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(r, (i) => bn(i, this.#i && this.#i.parent)) : r(n);
      }
    });
  }
}, cf = !0;
function L(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[Yl] ??= xi(e)) && (e[Yl] = r, ag(e, `${r}`));
}
function nu(e, t) {
  return bh(e, t);
}
function Xg(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = He, i = tt;
  try {
    for (var o = /* @__PURE__ */ Sn(r); o && (Kr(o) !== 8 || xi(o) !== "["); ) o = /* @__PURE__ */ Zr(o);
    if (!o) throw hi;
    Wr(!0), or(o);
    const a = bh(e, {
      ...t,
      anchor: o
    });
    return Wr(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((l) => l.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== hi && console.warn("Failed to hydrate: ", a), t.recover === !1 && gv(), Wc(r), Wr(!1), nu(e, t);
  } finally {
    Wr(n), or(i);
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
  var u = void 0, f = xg(() => {
    var d = r ?? Gr(t, pi());
    new Yg(d, { pending: () => {
    } }, (h) => {
      xt({});
      var v = er;
      if (o && (v.c = o), i && (n.$$events = i), He && fi(h, null), cf = a, u = e(h, n) || Fc(), cf = !0, He && (Ye.nodes.end = tt, tt === null || Kr(tt) !== 8 || xi(tt) !== "]"))
        throw Rs(), hi;
      St();
    }, l);
    var p = c ? null : Zg(t);
    return () => {
      if (p?.(), d !== r) {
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
    this.anchor = e, this.#i = t, this.#o = de;
  }
  #s(e, t) {
    if (this.#t.has(t)) {
      if (e && t.is_skipped(e)) {
        $t(e, Ur), this.#l(t);
        return;
      }
      var r = null, n = this.#t.get(t), i = this.#r.get(n);
      if (i)
        li(i), this.#a.delete(n);
      else {
        var o = this.#e.get(n);
        o && (this.#r.set(n, o.effect), this.#e.delete(n), Bs(Wd(o.fragment)), ki(this.anchor, o.fragment), i = o.effect, i.f &= ~Wn, li(i));
      }
      this.#l(t);
      for (const [a, l] of this.#r) {
        if (a === n || this.#a.has(a)) continue;
        const c = () => {
          if (Array.from(this.#t.values()).includes(a)) {
            var u = Yi();
            Jc(l, u), l.f |= Wn, li(l), Gr(u, pi()), this.#e.set(a, {
              effect: l,
              fragment: u
            });
          } else gr(l);
          this.#a.delete(a), this.#r.delete(a);
        };
        this.#i || !i ? (this.#a.add(a), bo(l, c, !1)) : c();
      }
    }
  }
  #l = (e) => {
    for (const r of this.#t.keys()) (r === e || !r.linked) && this.#t.delete(r);
    const t = Array.from(this.#t.values());
    for (const [r, n] of this.#e) t.includes(r) || (gr(n.effect), this.#e.delete(r));
  };
  ensure(e, t) {
    var r = Ue, n = Bd();
    if (t && !this.#r.has(e) && !this.#e.has(e))
      if (n) {
        var i = Yi(), o = pi();
        Gr(i, o);
        var a = Sr(() => t(o));
        a.f |= Wn, r.unskip_new_effect(a), this.#e.set(e, {
          effect: a,
          fragment: i
        });
      } else this.#r.set(e, Sr(() => t(this.anchor)));
    if (this.#t.set(r, e), He && (this.anchor = tt), n) {
      for (const [c, u] of this.#r) c === e ? r.unskip_effect(u) : r.skip_effect(u);
      for (const [c, u] of this.#e) c === e ? r.unskip_effect(u.effect) : r.skip_effect(u.effect);
      this.#n ??= this.#s.bind(this, Ye), r.oncommit(this.#n), r.ondiscard(this.#l);
    } else if (this.#s(null, r), r !== null && r.has_skipped_branches) {
      var l = this.#r.get(e);
      l !== void 0 && r.unskip_effect(l);
    }
  }
};
function oe(e, t, r = !1) {
  var n;
  He && (n = tt, Ia());
  var i = new _h(e);
  function o(a, l) {
    if (He) {
      var c = Dc(n);
      if (a !== parseInt(c.substring(1))) {
        var u = as();
        or(u), i.anchor = u, Wr(!1), i.ensure(a, l), Wr(!0);
        return;
      }
    }
    i.ensure(a, l);
  }
  Eo(() => {
    var a = !1;
    t((l, c = 0) => {
      a = !0, o(c, l);
    }), a || o(-1, null);
  }, r ? Ls : 0);
}
var eb = /* @__PURE__ */ Symbol("NaN");
function yh(e, t, r) {
  He && Ia();
  var n = new _h(e), i = !To();
  Eo(() => {
    var o = t();
    o !== o && (o = eb), i && o !== null && typeof o == "object" && (o = {}), n.ensure(o, r);
  });
}
function vr(e) {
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
      } else if (to(a)) for (var c = 0; c < a.length; c++) o(a[c]);
      else if (typeof a == "object") for (var u in a) {
        var f = a[u];
        if (f && u) o(u);
        else if (f === !1) for (var d of u.split(gs)) {
          var p = r.get(d);
          if (p) {
            r.delete(d);
            for (var h of p) h < t.length - 2 ? t[h] = t[h + 1] = "" : (i(), i());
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
        var p = e[d];
        if (o)
          o === p && (o = !1);
        else if (p === "/" && e[d + 1] === "*") {
          var h = e.indexOf("*/", d + 2);
          if (h === -1) break;
          u += e.slice(c, d), d = h + 1, c = d + 1;
        } else p === '"' || p === "'" ? o = p : p === "(" ? a++ : p === ")" ? a-- : a === 0 && (p === ":" && f === null ? f = Il((u + e.slice(c, d)).trim()) : (p === ";" || d === v) && (f !== null && !l.includes(f) && (u += e.slice(c, d), r += " " + u.trim() + ";"), c = d + 1, u = "", f = null));
      }
    }
    return n && (r += uf(n)), i && (r += uf(i, !0)), r = r.trim(), r === "" ? null : r;
  }
  return e == null ? null : String(e);
}
function wo(e, t) {
  return t;
}
function ob(e, t, r) {
  for (var n = [], i = t.length, o, a = 0; a < i; a++) {
    let f = t[a];
    bo(f, () => {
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
      Wc(u), Gr(u, c), e.items.clear();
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
      o.f |= Wn;
      const a = Yi();
      Jc(o, a), li(o), o !== e.effect.last && (en(e, o.prev, o.next), en(e, e.effect.last, o), en(e, o, null));
    } else gr(t[i], r);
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
  var e = ff.get(de ?? df);
  if (e) return e;
  var t = pi();
  if (de) {
    var r = Yi();
    Gr(r, t);
  }
  return ff.set(de ?? df, t), t;
}
function it(e, t, r, n, i, o = null) {
  var a = e, l = /* @__PURE__ */ new Map(), c = (t & 4) !== 0, u = de;
  if (c) {
    var f = e;
    a = He ? or(/* @__PURE__ */ Sn(f)) : Gr(f, pi());
  }
  He && Ia();
  var d = null, p = /* @__PURE__ */ Hc(() => {
    var y = r();
    return to(y) ? y : y == null ? [] : Ds(y);
  }), h = /* @__PURE__ */ new Map(), v = 0;
  function b(y) {
    if ((T.effect.f & 16384) === 0) {
      var S = null;
      if (T.pending.delete(y), v !== 1) {
        var _ = s(p);
        T.fallback = d, sb(T, _, a, t, n), d !== null && (_.length === 0 ? (d.f & 268435456) === 0 ? li(d) : (d.f ^= Wn, Jo(d, null, a)) : bo(d, () => {
          d = null;
        })), x();
      }
    }
  }
  function g(y) {
    T.pending.delete(y), (T.effect.f & 16384) === 0 && x();
  }
  function x() {
    for (var y, S = T.effect.last; S !== null; ) {
      var _ = S.prev;
      if ((S.f & 32) !== 0 && S !== d) {
        if ((S.f & 268435456) === 0) break;
        y ??= kh(T), !y.has(S) && !ab(T, S) && gr(S);
      }
      S = _;
    }
  }
  var T = {
    effect: Eo(() => {
      var y = ++v === 1, S = s(p), _ = S.length;
      let I = !1;
      He && Dc(a) === "[!" != (_ === 0) && (a = as(), or(a), Wr(!1), I = !0);
      for (var E = /* @__PURE__ */ new Set(), z = Ue, C = Bd() || !1, W = 0; W < _; W += 1) {
        He && Kr(tt) === 8 && xi(tt) === "]" && (a = tt, I = !0, Wr(!1));
        var G = S[W], ie = n(G, W);
        if (0)
          var re;
        var U = y ? null : l.get(ie);
        U ? (U.v && ga(U.v, G), U.i && ga(U.i, W), C && z.unskip_effect(U.e)) : (U = lb(l, y ? a : hf(), G, ie, W, i, t, r), y || (U.e.f |= Wn), C && z.unskip_new_effect(U.e), l.set(ie, U)), E.add(ie);
      }
      if (_ === 0 && o && !d && (y ? d = Sr(() => o(a)) : (d = Sr(() => o(hf())), d.f |= Wn, C && z.unskip_new_effect(d))), C && d !== null && (_ === 0 ? z.unskip_effect(d) : z.skip_effect(d)), _ > E.size && dv({
        a: "",
        b: "",
        value: ""
      }), He && _ > 0 && or(as()), !y || C) {
        if (h.set(z, E), C) {
          if (l.size !== E.size)
            for (const [ue, Ee] of l) E.has(ue) || z.skip_effect(Ee.e);
          z.oncommit(b), z.ondiscard(g);
        } else if (b(z), z !== null && z.has_skipped_branches) {
          for (const ue of E) {
            var _e = l.get(ue);
            _e !== void 0 && z.unskip_effect(_e.e);
          }
          _ === 0 && d !== null && z.unskip_effect(d);
        }
      }
      I && Wr(!0), s(p);
    }),
    flags: t,
    items: l,
    pending: h,
    outrogroups: null,
    fallback: d
  };
  He && (a = tt);
}
function qo(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function sb(e, t, r, n, i) {
  var o = (n & 8) !== 0, a = t.length, l = e.items, c = qo(e.effect.first), u, f = null, d, p = [], h = [], v, b, g, x;
  if (o) for (x = 0; x < a; x += 1)
    v = t[x], b = i(v, x), g = l.get(b).e, (g.f & 268435456) === 0 && (g.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(g));
  for (x = 0; x < a; x += 1) {
    if (v = t[x], b = i(v, x), g = l.get(b).e, e.outrogroups !== null) for (const G of e.outrogroups)
      G.pending.delete(g), G.done.delete(g);
    if ((g.f & 8192) !== 0 && (li(g), o && (g.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & 268435456) !== 0)
      if (g.f ^= Wn, o && g.nodes?.a?.unfix(), g === c)
        Jo(g, null, r), li(g);
      else {
        var T = f ? f.next : c;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), en(e, f, g), en(e, g, T), Jo(g, T, r), li(g), f = g, p = [], h = [], c = qo(f.next);
        continue;
      }
    if (g !== c) {
      if (u !== void 0 && u.has(g)) {
        if (p.length < h.length) {
          var y = h[0], S;
          f = y.prev;
          var _ = p[0], I = p[p.length - 1];
          for (S = 0; S < p.length; S += 1) Jo(p[S], y, r);
          for (S = 0; S < h.length; S += 1) u.delete(h[S]);
          en(e, _.prev, I.next), en(e, f, _), en(e, I, y), c = y, f = I, x -= 1, p = [], h = [];
        } else
          u.delete(g), Jo(g, c, r), en(e, g.prev, g.next), en(e, g, f === null ? e.effect.first : f.next), en(e, f, g), f = g;
        continue;
      }
      for (p = [], h = []; c !== null && c !== g; )
        (u ??= /* @__PURE__ */ new Set()).add(c), h.push(c), c = qo(c.next);
      if (c === null) continue;
    }
    (g.f & 268435456) === 0 && p.push(g), f = g, c = qo(g.next);
  }
  if (e.outrogroups !== null) {
    for (const G of e.outrogroups) G.pending.size === 0 && (cc(e, Ds(G.done)), e.outrogroups?.delete(G));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var E = [];
    if (u !== void 0)
      for (g of u) (g.f & 8192) === 0 && E.push(g);
    for (; c !== null; )
      (c.f & 268443648) === 0 && c !== e.fallback && E.push(c), c = qo(c.next);
    var z = E.length;
    if (z > 0) {
      var C = (n & 4) !== 0 && a === 0 ? r : null;
      if (o) {
        for (x = 0; x < z; x += 1) {
          var W = E[x].nodes?.a;
          W?.measure(), W?.capture_size();
        }
        for (x = 0; x < z; x += 1) E[x].nodes?.a?.set_position();
        for (x = 0; x < z; x += 1) E[x].nodes?.a?.set_transform();
      }
      ob(e, E, C);
    }
  }
  o && Bn(() => {
    if (d !== void 0)
      for (g of d) g.nodes?.a?.apply();
  });
}
function lb(e, t, r, n, i, o, a, l) {
  var c = (a & 1) !== 0 ? (a & 16) === 0 ? /* @__PURE__ */ Rd(r, !1, !1) : va(r) : null, u = (a & 2) !== 0 ? va(i) : null;
  return {
    v: c,
    i: u,
    e: Sr(() => (o(t, c ?? r, u ?? i, l), () => {
      e.delete(n);
    }))
  };
}
function Jo(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, o = t && (t.f & 268435456) === 0 ? t.nodes.start : r; n !== null; ) {
      var a = /* @__PURE__ */ Zr(n);
      if (ki(o, n), n === i) return;
      n = a;
    }
}
function en(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function xh(e, t) {
  let r = null, n = He;
  var i;
  if (He) {
    r = tt;
    for (var o = /* @__PURE__ */ Sn(document.head); o !== null && (Kr(o) !== 8 || xi(o) !== e); ) o = /* @__PURE__ */ Zr(o);
    if (o === null) Wr(!1);
    else {
      var a = /* @__PURE__ */ Zr(o);
      Bs(o), or(a);
    }
  }
  He || (i = Gr(document.head, pi()));
  try {
    Eo(() => {
      var l = Sr(() => {
        Ws(() => {
          var c = l?.nodes;
          c?.end && Zc(c.start) && Kd(c.start, c.end);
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
    n && (Wr(!0), or(r));
  }
}
function Je(e, t, r, n, i, o) {
  var a = e[Kl];
  if (He || a !== r || a === void 0) {
    var l = nb(r, n, o);
    (!He || l !== $s(e, "class")) && (l == null ? go(e, "class") : t ? e.className = l : Uc(e, "class", l)), e[Kl] = r;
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
function Zn(e, t, r, n) {
  var i = e[Jl];
  if (He || i !== t) {
    var o = ib(t, n);
    (!He || o !== $s(e, "style")) && (o == null ? go(e, "style") : mg(e, o)), e[Jl] = t;
  } else n && (Array.isArray(n) ? (Tl(e, r?.[0], n[0]), Tl(e, r?.[1], n[1], "important")) : Tl(e, r, n));
  return n;
}
function cb(e, t) {
  if (de) {
    Gc(de, e, "selected", t);
    return;
  }
  t ? ic(e, "selected") || Uc(e, "selected", "") : go(e, "selected");
}
function ub(e, t) {
  var r = e.__defaultValue, n = e.multiple, i = n ? r ?? [] : null;
  if (!(n && !to(i))) {
    var o = e.selectedIndex, a = t && n ? new Set(e.selectedOptions) : null;
    for (var l of e.options) {
      var c = mo(l);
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
function ii(e, t, r = !1) {
  if (e.multiple) {
    if (t == null) return;
    if (!to(t)) return cv();
    for (var n of e.options) n.selected = eh(t, mo(n));
    return;
  }
  for (n of e.options) {
    var i = mo(n);
    if (Fd(i, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Bi(e) {
  var t = new MutationObserver((r) => {
    r.every(db) || ("__defaultValue" in e && ub(e, !1), "__value" in e && ii(e, e.__value));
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
    if (e.multiple) l = [].map.call(e.querySelectorAll(a), mo);
    else {
      var c = e.querySelector(a) ?? e.querySelector("option:not([disabled])");
      l = c && mo(c);
    }
    r(l), e.__value = l, Ue !== null && n.add(Ue);
  }), Zd(() => {
    var o = t();
    if (e === document.activeElement && n.has(Rt)) {
      if (e.multiple && to(o)) for (let l = 0; l < o.length; l++) o[l];
      return;
    }
    if (ii(e, o, i), i && o === void 0) {
      var a = e.querySelector(":checked");
      a !== null && (o = mo(a), r(o));
    }
    e.__value = o, i = !1;
  });
}
function mo(e) {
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
function Ge(e) {
  if (He) {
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
    e[ea] = r, Bn(r), Xd();
  }
}
function Fn(e, t) {
  var r = iu(e);
  r.value === (r.value = t ?? void 0) || de == null && typeof t == "string" && e.value === t || sg(e, t);
}
function hr(e, t) {
  var r = iu(e);
  r.checked !== (r.checked = t ?? void 0) && lg(e, t);
}
function J(e, t, r, n) {
  var i = iu(e);
  if (He && (i[t] = $s(e, t), t === "src" || t === "srcset" || t === "href" && qc(e) === mb)) {
    n || void 0;
    return;
  }
  var o = i[t];
  o !== (i[t] = r) && (r == null ? go(e, t) : typeof r != "string" && gb(e).has(t) ? e[t] = r : He && (typeof r == "number" || typeof r == "boolean") && o === String(r) || Uc(e, t, r));
}
function iu(e) {
  return e[Td] ??= {
    [hb]: qc(e).includes("-"),
    [pb]: de == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var pf = /* @__PURE__ */ new Map(), vb = /* @__PURE__ */ new Set();
function gb(e) {
  if (de) return vb;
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
function cr(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  Qd(e, "input", async (i) => {
    var o = i ? e.defaultValue : e.value;
    if (o = El(e) ? Ol(o) : o, r(o), Ue !== null && n.add(Ue), await mr(), o !== (o = t())) {
      var a = e.selectionStart, l = e.selectionEnd, c = e.value.length;
      if (e.value = o ?? "", l !== null) {
        var u = e.value.length;
        a === l && l === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = a, e.selectionEnd = Math.min(l, u));
      }
    }
  }), (He && e.defaultValue !== e.value || Si(t) == null && e.value) && (r(El(e) ? Ol(e.value) : e.value), Ue !== null && n.add(Ue)), Vc(() => {
    var i = t();
    e === document.activeElement && n.has(Rt) || El(e) && i === Ol(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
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
  return e === t || e?.[qi] === t;
}
function ut(e = Fc(), t, r, n) {
  var i = er.r, o = Ye;
  return Zd(() => {
    var a, l;
    return Vc(() => {
      a = l, l = n?.() || [], Si(() => {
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
function Vn(e, t, r, n) {
  var i = !0, o = (r & 8) !== 0, a = (r & 16) !== 0, l = n, c = !0, u = void 0, f = () => a && i ? (u ??= /* @__PURE__ */ ma(n), s(u)) : (c && (c = !1, l = a ? Si(n) : n), l);
  let d;
  if (o) {
    var p = qi in e || Id in e;
    d = vn(e, t)?.set ?? (p && t in e ? (y) => e[t] = y : void 0);
  }
  var h, v = !1;
  o ? [h, v] = bb(() => e[t]) : h = e[t], h === void 0 && n !== void 0 && (h = f(), d && (i && bv({ key: t }), d(h)));
  var b;
  if (i ? b = () => {
    var y = e[t];
    return y === void 0 ? f() : (c = !0, y);
  } : b = () => {
    var y = e[t];
    return y !== void 0 && (l = void 0), y === void 0 ? l : y;
  }, i && (r & 4) === 0) return b;
  if (d) {
    var g = e.$$legacy;
    return (function(y, S) {
      return arguments.length > 0 ? ((!i || !S || g || v) && d(S ? b() : y), y) : b();
    });
  }
  var x = ((r & 1) !== 0 ? ma : Hc)(b);
  o && s(x);
  var T = Ye;
  return (function(y, S) {
    if (arguments.length > 0) {
      const _ = S ? s(x) : i && o ? $e(y) : y;
      return w(x, _), l !== void 0 && (l = _), y;
    }
    return (T.f & 16384) !== 0 ? x.v : s(x);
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
function br(e) {
  er === null && Lc({ name: "onMount" }), Gt(() => {
    const t = Si(e);
    if (typeof t == "function") return t;
  });
}
function Ai(e) {
  er === null && Lc({ name: "onDestroy" }), br(() => () => Si(e));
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
function Yo(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 40);
}
function Sh(e) {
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
    passwordHint: Sh(t.passwordHint)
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
      passwordHint: Sh(r),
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
    const p = await Ob(f);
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
function aa(e) {
  return (String(e || "").replace(/\s+/g, " ").trim().charAt(0) || "H").toUpperCase();
}
var se = class extends Error {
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
function Ii(e, t, r) {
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
function Gn(e) {
  return Ih(e._zod.def) ?? e._zod.def.shape;
}
function Th(e, t, r) {
  Object.defineProperty(e, t, {
    get() {
      const n = r();
      return Ii(this, t, n), n;
    },
    enumerable: !0,
    configurable: !0
  });
}
function Eh(e, t, r) {
  t in e ? Ii(e, t, r) : e[t] = r;
}
function Xi(e, t, r, n) {
  const i = Gn(t);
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
function Mr(...e) {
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
  if (an.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
  try {
    return new Function(""), !0;
  } catch {
    return !1;
  }
});
function _o(e) {
  if (bs(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  const r = t.prototype;
  return !(bs(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
function Ph(e) {
  return _o(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var jb = /* @__PURE__ */ new Set([
  "string",
  "number",
  "symbol"
]);
function yo(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Ti(e, t, r) {
  const n = new e._zod.constr(t ?? e._zod.def);
  return (!t || r?.parent) && (n._zod.parent = e), n;
}
function Te(e) {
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
  return Xi(i, e, Ks(e, t)), Ti(e, Mr(r, {
    shape: i,
    checks: []
  }));
}
function Ks(e, t) {
  const r = Gn(e), n = [];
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
  return Xi(o, e, Reflect.ownKeys(Gn(e)).filter((a) => !i.has(a))), Ti(e, Mr(r, {
    shape: o,
    checks: []
  }));
}
function qb(e, t) {
  if (!_o(t)) throw new Error("Invalid input to extend: expected a plain object");
  const r = e._zod.def.checks;
  if (r && r.length > 0) {
    const n = Gn(e);
    for (const i of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, i) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return Ti(e, Mr(e._zod.def, { shape: zh(e, t) }));
}
function zh(e, t) {
  const r = {};
  return Xi(r, e, Reflect.ownKeys(Gn(e))), Lb(r, t), r;
}
function Zb(e, t) {
  if (!_o(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
  return Ti(e, Mr(e._zod.def, { shape: zh(e, t) }));
}
function Gb(e, t) {
  if (!t?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const r = {};
  return Xi(r, e, Reflect.ownKeys(Gn(e))), Xi(r, t, Reflect.ownKeys(Gn(t))), Ti(e, Mr(e._zod.def, {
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
  return Xi(a, t, Reflect.ownKeys(Gn(t)), e && ((l, c) => o && !o.has(c) ? l : new e({
    type: "optional",
    innerType: l
  }))), Ti(t, Mr(t._zod.def, {
    shape: a,
    checks: []
  }));
}
function Vb(e, t, r) {
  const n = r ? new Set(Ks(t, r)) : void 0, i = {};
  return Xi(i, t, Reflect.ownKeys(Gn(t)), (o, a) => n && !n.has(a) ? o : new e({
    type: "nonoptional",
    innerType: o
  })), Ti(t, Mr(t._zod.def, { shape: i }));
}
function $n(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue !== !0) return !0;
  return !1;
}
function Kb(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue === !1) return !0;
  return !1;
}
function co(e, t) {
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
function gi(e, t, r) {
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
function bi(e, t, r, n = !0) {
  return Object.defineProperty(e, t, {
    configurable: !0,
    writable: !0,
    enumerable: n,
    value: r
  }), r;
}
function Ch(e, t, r) {
  return bi(e, t, r, !1);
}
// @__NO_SIDE_EFFECTS__
function Dh(e, t) {
  for (const r in e) {
    const n = e[r];
    Object.defineProperty(t, r, {
      configurable: !0,
      enumerable: !0,
      get() {
        return bi(this, r, n(this));
      },
      set(i) {
        bi(this, r, i);
      }
    });
  }
  return t;
}
function Qb(e, t, r) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? r : bi(this, t, r.bind(this));
    },
    set(n) {
      bi(this, t, n);
    }
  });
}
function ew(e, t) {
  const r = Object.getPrototypeOf(e);
  return t in r ? void 0 : r;
}
var Cl, ri = !1, tw = {
  configurable: !0,
  get() {
    ri = !0;
  }
};
function dt(e, t, r) {
  const n = Object.getPrototypeOf(e._zod);
  if (t in n && Cl !== e._zod) {
    Cl = void 0;
    return;
  }
  Cl = e._zod, Object.defineProperty(n, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, tw);
      const i = ri;
      ri = !1;
      try {
        const o = r(this);
        return ri ? delete this[t] : Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          value: o
        }), ri = ri || i, o;
      } catch (o) {
        throw delete this[t], ri = ri || i, o;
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
  function l(d, p) {
    if (d._zod) {
      if (d._zod.traits.has(e)) return;
    } else {
      Dl.value = new i(p);
      try {
        Object.defineProperty(d, "_zod", Dl);
      } finally {
        Dl.value = void 0;
      }
    }
    if (d._zod.traits.add(e), t(d, p), a) {
      const v = Object.getPrototypeOf(d), b = d._zod.constr.prototype;
      let g = v;
      for (; g && g !== b; ) g = Object.getPrototypeOf(g);
      const x = g ?? v;
      a.has(x) || (a.add(x), Xb(x, o));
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
    const p = n?.Parent ? ow(u) : this;
    l(p, d);
    const h = p._zod.deferred;
    if (h) {
      for (const b of h) b();
      p._zod.deferred = void 0;
    }
    const v = globalThis.__zod_globalConfig?.postProcessor;
    return v && v(p), p;
  }
  return Object.defineProperty(f, "init", { value: l }), Object.defineProperty(f, Symbol.hasInstance, { value: (d) => n?.Parent && d instanceof n.Parent ? !0 : d?._zod?.traits?.has(e) }), Object.defineProperty(f, "name", { value: e }), f;
}
var Gi = class extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}, Lh = class extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
  }
};
(wf = globalThis).__zod_globalConfig ?? (wf.__zod_globalConfig = {});
var an = globalThis.__zod_globalConfig;
function In(e) {
  return e && Object.assign(an, e), an;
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
          const p = c[f];
          d && p._errors.push(t(a)), c = p, u++;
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
    if (l instanceof Promise) throw new Gi();
    if (l.issues.length) {
      const c = new (o?.Err ?? e)(l.issues.map((u) => gi(u, a, In())));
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
      const c = new (o?.Err ?? e)(l.issues.map((u) => gi(u, a, In())));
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
  if (o instanceof Promise) throw new Gi();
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
      return n || (n = new e(t.map((i) => gi(i, r, In()))), t = void 0, r = void 0), n;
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
  }, n), o instanceof Promise) throw new Gi();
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
}, xw = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return fu(e)(t, r, i);
}, Sw = (e) => (t, r, n) => fu(e)(t, r, n), Aw = (e) => async (t, r, n) => {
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
var Yw = /^[\s\S]{0,}$/, Xw = /^-?\d+$/, hu = /^-?\d+(?:\.\d+)?$/, Qw = /^(?:true|false)$/i, e_ = /^[^A-Z]*$/, t_ = /^[^a-z]*$/, Tr = /* @__PURE__ */ K("$ZodCheck", (e, t) => {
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
  Tr.init(e, t);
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
  Tr.init(e, t);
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
  Tr.init(e, t), e._zod.check = (r) => {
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
  Tr.init(e, t), t.format = t.format || "float64";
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
  Tr.init(e, t), (r = e._zod.def).when ?? (r.when = pu), e._zod.check = (n) => {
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
  Tr.init(e, t), (r = e._zod.def).when ?? (r.when = pu), e._zod.check = (n) => {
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
  Tr.init(e, t), (r = e._zod.def).when ?? (r.when = pu), e._zod.check = (n) => {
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
  Tr.init(e, t), t.pattern ? (r = e._zod).check ?? (r.check = (i) => {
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
  Tr.init(e, t);
  const r = yo(t.includes);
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
  Tr.init(e, t);
  const r = new RegExp(`^${yo(t.prefix)}.*`);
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
  Tr.init(e, t);
  const r = new RegExp(`.*${yo(t.suffix)}$`);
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
  Tr.init(e, t), e._zod.check = (r) => {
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
}, zt = /* @__PURE__ */ K("$ZodType", (e, t) => {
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
      let f = $n(l), d;
      for (const p of c) {
        if (p._zod.def.when) {
          if (Kb(l) || !p._zod.def.when(l)) continue;
        } else if (f) continue;
        const h = l.issues.length, v = p._zod.check(l);
        if (v instanceof Promise && u?.async === !1) throw new Gi();
        if (d || v instanceof Promise) d = (d ?? Promise.resolve()).then(async () => {
          await v, l.issues.length !== h && (dc(l.issues, h, e), f || (f = $n(l, h)));
        });
        else {
          if (l.issues.length === h) continue;
          dc(l.issues, h, e), f || (f = $n(l, h));
        }
      }
      return d ? d.then(() => l) : l;
    }, a = (l, c, u) => {
      if ($n(l))
        return l.aborted = !0, l;
      const f = o(c, i, u);
      if (f instanceof Promise) {
        if (u.async === !1) throw new Gi();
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
        if (c.async === !1) throw new Gi();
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
    bi(this, "~standard", e);
  }
}), Bh = (e, t) => e.issues.length ? { issues: e.issues.map((r) => gi(r, t, In())) } : { value: e.value };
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
  zt.init(e, t), e._zod.pattern = t.pattern ?? Yw, e._zod.parse = (r, n) => {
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
}), Pt = /* @__PURE__ */ K("$ZodStringFormat", (e, t) => {
  Ys.init(e, t), mu.init(e, t);
}), g_ = /* @__PURE__ */ K("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = Dw), Pt.init(e, t);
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
  Pt.init(e, t);
}), w_ = /* @__PURE__ */ K("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = Lw), Pt.init(e, t);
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
function xf(e) {
  return e.replace(k_, "");
}
function x_(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function S_(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var A_ = /* @__PURE__ */ K("$ZodURL", (e, t) => {
  Pt.init(e, t), e._zod.check = (r) => {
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
        r.value = xf(n);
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
      }), r.value = t.normalize ? i.href : xf(n);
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
  t.pattern ?? (t.pattern = Fw()), Pt.init(e, t);
}), T_ = /* @__PURE__ */ K("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? Nw : zw(t.length)), Pt.init(e, t);
}), E_ = /* @__PURE__ */ K("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = Tw), Pt.init(e, t);
}), O_ = /* @__PURE__ */ K("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = Ew), Pt.init(e, t);
}), P_ = /* @__PURE__ */ K("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = Ow), Pt.init(e, t);
}), M_ = /* @__PURE__ */ K("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = Pw), Pt.init(e, t);
}), N_ = /* @__PURE__ */ K("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = Mw), Pt.init(e, t);
}), z_ = /* @__PURE__ */ K("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Jw(t)), Pt.init(e, t);
}), C_ = /* @__PURE__ */ K("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Vw), Pt.init(e, t);
}), D_ = /* @__PURE__ */ K("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = Kw(t)), Pt.init(e, t);
}), L_ = /* @__PURE__ */ K("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = Cw), Pt.init(e, t);
}), R_ = /* @__PURE__ */ K("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Hw), Pt.init(e, t);
}), F_ = /^[0-9a-fA-F:.]+$/;
function Uh(e) {
  return F_.test(e) ? Wh(`http://[${e}]`) : !1;
}
var H_ = /* @__PURE__ */ K("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = jw), Pt.init(e, t), e._zod.check = (r) => {
    Uh(r.value) || r.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), j_ = /* @__PURE__ */ K("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = Bw), Pt.init(e, t);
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
  t.pattern ?? (t.pattern = $w), Pt.init(e, t), e._zod.check = (r) => {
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
  t.pattern ?? (t.pattern = Zh), Pt.init(e, t), e._zod.check = (r) => {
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
  t.pattern ?? (t.pattern = vu), Pt.init(e, t), e._zod.check = (r) => {
    U_(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Z_ = /* @__PURE__ */ K("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = Zw), Pt.init(e, t);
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
  Pt.init(e, t), e._zod.check = (r) => {
    G_(r.value, t.alg) || r.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Gh = /* @__PURE__ */ K("$ZodNumber", (e, t) => {
  zt.init(e, t), e._zod.pattern = hu, e._zod.parse = (r, n) => {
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
  zt.init(e, t), e._zod.pattern = Qw, e._zod.parse = (r, n) => {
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
  zt.init(e, t), e._zod.parse = (r) => r;
}), X_ = /* @__PURE__ */ K("$ZodNever", (e, t) => {
  zt.init(e, t), e._zod.parse = (r, n) => (r.issues.push({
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
function Sf(e, t, r) {
  e.issues.length && t.issues.push(...co(r, e.issues)), t.value[r] = e.value;
}
var ty = /* @__PURE__ */ K("$ZodArray", (e, t) => {
  zt.init(e, t);
  const r = an.memoizer;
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
      if (f instanceof Promise) a.push(f.then((d) => Sf(d, n, c)));
      else if (Sf(f, n, c), l && f.issues.length !== 0 && $n(f)) break;
    }
    return a.length ? Promise.all(a).then(() => n) : n;
  }, Q_(e, ey);
});
function _s(e, t, r, n, i, o) {
  const a = r in n, l = o === "optional";
  if (!(!a && l && i === "optional")) {
    if (e.issues.length) {
      if (i !== void 0 && l && !a) return;
      t.issues.push(...co(r, e.issues));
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
  const l = [], c = i.keySet, u = i.catchall._zod, f = u.def.type, d = u.optin, p = u.optout;
  let h = 0;
  for (const v in t) {
    if (a && r.issues.length !== h) {
      if ($n(r, h)) break;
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
    const b = u.run({
      value: t[v],
      issues: []
    }, n);
    b instanceof Promise ? e.push(b.then((g) => _s(g, r, v, t, d, p))) : _s(b, r, v, t, d, p);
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
  zt.init(e, t);
  const r = Object.getOwnPropertyDescriptor(t, "shape"), n = r?.get ? r.get.raw : t.shape ?? {};
  if (n) {
    const u = () => {
      const f = { ...n };
      return Object.defineProperty(t, "shape", { value: f }), u.raw = f, f;
    };
    u.raw = n, Object.defineProperty(t, "shape", { get: u });
  }
  const i = ou(() => Vh(t));
  dt(e, "propValues", (u) => {
    const f = u.def.shape, d = {};
    for (const p in f) {
      const h = f[p]._zod;
      if (h.values) {
        Object.prototype.hasOwnProperty.call(d, p) || Ii(d, p, /* @__PURE__ */ new Set());
        for (const v of h.values) d[p].add(v);
        h.optin !== void 0 && d[p].add(void 0);
      }
    }
    return d;
  });
  const o = bs, a = t.catchall;
  let l;
  const c = an.memoizer;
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
    const p = [], h = l.shape, v = f?.abortEarly;
    let b = u.issues.length;
    for (const g of l.allKeys) {
      if (v && u.issues.length !== b) {
        if ($n(u, b)) break;
        b = u.issues.length;
      }
      if (g === "__proto__") continue;
      const x = h[g], T = x._zod.optin, y = x._zod.optout, S = x._zod.run({
        value: d[g],
        issues: []
      }, f);
      S instanceof Promise ? p.push(S.then((_) => _s(_, u, g, d, T, y))) : _s(S, u, g, d, T, y);
    }
    return a ? Kh(p, d, u, f, i.value, e, v === !0) : p.length ? Promise.all(p).then(() => u) : u;
  };
}), iy = /* @__PURE__ */ K("$ZodObjectJIT", (e, t) => {
  ny.init(e, t);
  const r = e._zod.parse, n = ou(() => Vh(t)), i = an.memoizer, o = (h) => {
    const v = n.value, b = v.symbolKeys, g = new p_(["payload", "ctx"], {
      shape: h,
      inst: e,
      memo: i,
      syms: b
    }), x = (_) => `shape[${_}]._zod.run({ value: input[${_}], issues: [] }, ctx)`, T = (_, I) => `
          let ${_}_ab = false;
          for (let i = 0; i < ${_}.issues.length; i++) {
            const iss = ${_}.issues[i];
            iss.path = iss.path ? [${I}, ...iss.path] : [${I}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${_}_ab = true;
          }
          if (${_}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    g.write("const input = payload.value;");
    const y = /* @__PURE__ */ Object.create(null);
    let S = 0;
    for (const _ of v.allKeys) y[_] = `key_${S++}`;
    g.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const _ of v.allKeys) {
      if (_ === "__proto__") continue;
      const I = y[_], E = typeof _ == "symbol" ? `syms[${b.indexOf(_)}]` : Rb(_), z = `${E} in input`, C = h[_], W = C?._zod?.optin, G = W !== void 0, ie = C?._zod?.optout === "optional";
      if (g.write(`const ${I} = ${x(E)};`), G && ie) {
        const re = W === "optional" ? `${I}_present` : `${I}.value !== undefined || ${I}_present`;
        g.write(`
        const ${I}_present = ${z};
        if (!${I}.issues.length || ${I}_present) {
          if (${I}.issues.length) {${T(I, E)}
          }

          if (${re}) {
            newResult[${E}] = ${I}.value;
          }
        }

      `);
      } else G ? (g.write(`
        if (${I}.issues.length) {${T(I, E)}
        }
      `), W === "defaulted" ? g.write(`newResult[${E}] = ${I}.value;`) : g.write(`
        if (${I}.value !== undefined || ${z}) {
          newResult[${E}] = ${I}.value;
        }
      `)) : g.write(`
        const ${I}_present = ${z};
        if (${I}.issues.length) {${T(I, E)}
        }
        if (!${I}_present && !${I}.issues.length) {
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

        if (${I}_present) {
          newResult[${E}] = ${I}.value;
        }

      `);
    }
    return g.write("payload.value = newResult;"), g.write("return payload;"), g.compile();
  };
  let a;
  const l = bs, c = !an.jitless, f = c && Hb.value, d = t.catchall;
  let p;
  e._zod.parse = (h, v) => {
    p ?? (p = n.value);
    const b = h.value;
    return l(b) ? c && f && v?.async === !1 && v.jitless !== !0 ? (a || (a = o(t.shape)), h = a(h, v), d ? Kh([], b, h, v, p, e, v?.abortEarly === !0) : h) : r(h, v) : (h.issues.push({
      expected: "object",
      code: "invalid_type",
      input: b,
      inst: e
    }), h);
  };
});
function Af(e, t, r, n) {
  for (const o of e) if (o.issues.length === 0)
    return t.value = o.value, t;
  const i = e.filter((o) => !$n(o));
  return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: r,
    errors: e.map((o) => o.issues.map((a) => gi(a, n, In())))
  }), t);
}
var oy = /* @__PURE__ */ K("$ZodUnion", (e, t) => {
  zt.init(e, t), dt(e, "optin", (n) => n.def.options.some((i) => i._zod.optin === "defaulted") ? "defaulted" : n.def.options.some((i) => i._zod.optin !== void 0) ? "optional" : void 0), dt(e, "optout", (n) => n.def.options.some((i) => i._zod.optout === "optional") ? "optional" : void 0), dt(e, "values", (n) => {
    if (n.def.options.every((i) => i._zod.values)) return new Set(n.def.options.flatMap((i) => Array.from(i._zod.values)));
  }), dt(e, "pattern", (n) => {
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
  zt.init(e, t), e._zod.parse = (r, n) => {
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
  if (_o(e) && _o(t)) {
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
      const p = String(u.path[0]);
      o.has(p) || o.set(p, u), d = [p];
    } else return !1;
    for (const p of d)
      n.has(p) || n.set(p, {}), n.get(p)[f] = !0;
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
    if ($n(e)) return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
  }
  return e.value = c.data, e;
}
var sy = /* @__PURE__ */ K("$ZodRecord", (e, t) => {
  zt.init(e, t);
  const r = an.memoizer;
  r?.attach(e), e._zod.parse = (n, i) => {
    const o = n.value;
    if (!_o(o))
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
            issues: d.issues.map((v) => gi(v, i, In())),
            input: f,
            path: [f],
            inst: e
          });
          continue;
        }
        const p = d.value;
        if (p === "__proto__") continue;
        const h = t.valueType._zod.run({
          value: o[f],
          issues: []
        }, i);
        h instanceof Promise ? a.push(h.then((v) => {
          v.issues.length && n.issues.push(...co(f, v.issues)), n.value[p] = v.value;
        })) : (h.issues.length && n.issues.push(...co(f, h.issues)), n.value[p] = h.value);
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
            issues: f.issues.map((h) => gi(h, i, In())),
            input: u,
            path: [u],
            inst: e
          });
          continue;
        }
        const d = f.value;
        if (d === "__proto__") continue;
        const p = t.valueType._zod.run({
          value: o[u],
          issues: []
        }, i);
        p instanceof Promise ? a.push(p.then((h) => {
          h.issues.length && n.issues.push(...co(u, h.issues)), n.value[d] = h.value;
        })) : (p.issues.length && n.issues.push(...co(u, p.issues)), n.value[d] = p.value);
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
  zt.init(e, t);
  const r = uc(t.entries), n = new Set(r);
  e._zod.values = n, dt(e, "pattern", (i) => {
    const o = uc(i.def.entries).filter((a) => jb.has(typeof a));
    return new RegExp(o.length ? `^(${o.map((a) => yo(a.toString())).join("|")})$` : "^[^\\s\\S]$");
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
  zt.init(e, t);
  const r = new Set(t.values);
  e._zod.values = r, dt(e, "pattern", (n) => {
    const i = n.def.values;
    return new RegExp(i.length ? `^(${i.map((o) => typeof o == "string" ? yo(o) : o ? yo(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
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
  zt.init(e, t), e._zod.optin = "optional", an.memoizer?.guard(e), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new Lh(e.constructor.name);
    const i = t.transform(r.value, r);
    if (n.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((o) => (r.value = o, r));
    if (i instanceof Promise) throw new Gi();
    return r.value = i, r;
  };
});
function Tf(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
var Jh = /* @__PURE__ */ K("$ZodOptional", (e, t) => {
  zt.init(e, t), dt(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", dt(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? /* @__PURE__ */ new Set([...n, void 0]) : void 0;
  }), dt(e, "pattern", (r) => {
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
  Jh.init(e, t), dt(e, "values", (r) => r.def.innerType._zod.values), dt(e, "pattern", (r) => r.def.innerType._zod.pattern), e._zod.parse = (r, n) => t.innerType._zod.run(r, n);
}), dy = /* @__PURE__ */ K("$ZodNullable", (e, t) => {
  zt.init(e, t), dt(e, "optin", (r) => r.def.innerType._zod.optin), dt(e, "optout", (r) => r.def.innerType._zod.optout), dt(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${au(n.source)}|null)$`) : void 0;
  }), dt(e, "values", (r) => r.def.innerType._zod.values ? /* @__PURE__ */ new Set([...r.def.innerType._zod.values, null]) : void 0), e._zod.parse = (r, n) => r.value === null ? r : t.innerType._zod.run(r, n);
}), hy = /* @__PURE__ */ K("$ZodDefault", (e, t) => {
  zt.init(e, t), e._zod.optin = "defaulted", dt(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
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
  zt.init(e, t), e._zod.optin = "defaulted", dt(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => (n.direction === "backward" || r.value === void 0 && (r.value = t.defaultValue), t.innerType._zod.run(r, n));
}), my = /* @__PURE__ */ K("$ZodNonOptional", (e, t) => {
  zt.init(e, t), dt(e, "values", (r) => {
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
    error: { issues: t.issues.map((i) => gi(i, n, In())) },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var vy = /* @__PURE__ */ K("$ZodCatch", (e, t) => {
  zt.init(e, t), dt(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), dt(e, "optout", (r) => r.def.innerType._zod.optout), dt(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run({
      value: r.value,
      issues: []
    }, n);
    return i instanceof Promise ? i.then((o) => Pf(r, o, t, n)) : Pf(r, i, t, n);
  };
}), gy = /* @__PURE__ */ K("$ZodPipe", (e, t) => {
  zt.init(e, t), dt(e, "values", (r) => r.def.in._zod.values), dt(e, "optin", (r) => r.def.in._zod.optin), dt(e, "optout", (r) => r.def.out._zod.optout), dt(e, "propValues", (r) => r.def.in._zod.propValues), e._zod.parse = (r, n) => {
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
  zt.init(e, t), dt(e, "propValues", (r) => r.def.innerType._zod.propValues), dt(e, "values", (r) => r.def.innerType._zod.values), dt(e, "optin", (r) => r.def.innerType?._zod?.optin), dt(e, "optout", (r) => r.def.innerType?._zod?.optout), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then(Mf) : Mf(i);
  };
});
function Mf(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
var wy = /* @__PURE__ */ K("$ZodCustom", (e, t) => {
  Tr.init(e, t), zt.init(e, t), e._zod.parse = (r, n) => r, e._zod.check = (r) => {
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
    for (const p of Reflect.ownKeys(u)) {
      const h = Object.getOwnPropertyDescriptor(u, p);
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
          else if (Array.isArray(d)) for (const p of d) o(p);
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
var Ua, qa = [], xy = {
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
          const x = rs(e, /* @__PURE__ */ new Set(), !1);
          if (x === Xo)
            return e._zod.parse = a, e._zod.run === l && (e._zod.run = a), a(c, u);
          x === sa || n ? r = !0 : n = !0;
        }
        const f = c.value;
        if (!Yh(f)) return a(c, u);
        let d = u[mc];
        d || (d = {
          buckets: /* @__PURE__ */ new WeakMap(),
          backEdges: void 0
        }, u[mc] = d);
        let p;
        i === u ? p = o : (p = ky(d, e), i = u, o = p);
        const h = p.get(f);
        if (h)
          return c.value = h.value, h.issues ? h.issues.length && c.issues.push(...Rl(h.issues)) : (c.memo = !0, d.backEdges ?? (d.backEdges = /* @__PURE__ */ new WeakSet()), d.backEdges.add(h.value)), c;
        Ua = p;
        const v = qa.length, b = a(c, u);
        Ua = void 0;
        const g = qa.length > v ? qa.pop() : void 0;
        return b instanceof Promise ? b.then((x) => (g && (g.issues = x.issues.length ? Rl(x.issues) : zf), x)) : (g && (g.issues = b.issues.length ? Rl(b.issues) : zf), b);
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
    ...Te(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function My(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ny(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function zy(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...Te(t)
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
    ...Te(t)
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
    ...Te(t)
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
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ry(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Fy(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Hy(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function jy(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function By(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $y(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Wy(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Uy(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function qy(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Zy(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Gy(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Vy(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ky(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Jy(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Yy(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Xy(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...Te(t)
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
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ek(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function tk(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function rk(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function nk(e, t) {
  return new e(Qh({
    type: "number",
    checks: [],
    ...Te(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function ik(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ok(e, t) {
  return new e({
    type: "boolean",
    ...Te(t)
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
    ...Te(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Df(e, t) {
  return new Hh({
    check: "less_than",
    ...Te(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Fl(e, t) {
  return new Hh({
    check: "less_than",
    ...Te(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Lf(e, t) {
  return new jh({
    check: "greater_than",
    ...Te(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Hl(e, t) {
  return new jh({
    check: "greater_than",
    ...Te(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Rf(e, t) {
  return new r_({
    check: "multiple_of",
    ...Te(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function ep(e, t) {
  return new i_({
    check: "max_length",
    ...Te(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function ys(e, t) {
  return new o_({
    check: "min_length",
    ...Te(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function tp(e, t) {
  return new a_({
    check: "length_equals",
    ...Te(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function lk(e, t) {
  return new s_({
    check: "string_format",
    format: "regex",
    ...Te(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function ck(e) {
  return new l_({
    check: "string_format",
    format: "lowercase",
    ...Te(e)
  });
}
// @__NO_SIDE_EFFECTS__
function uk(e) {
  return new c_({
    check: "string_format",
    format: "uppercase",
    ...Te(e)
  });
}
// @__NO_SIDE_EFFECTS__
function fk(e, t) {
  return new u_({
    check: "string_format",
    format: "includes",
    ...Te(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function dk(e, t) {
  return new f_({
    check: "string_format",
    format: "starts_with",
    ...Te(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function hk(e, t) {
  return new d_({
    check: "string_format",
    format: "ends_with",
    ...Te(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function Oo(e) {
  return new h_({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function pk(e) {
  return /* @__PURE__ */ Oo((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function mk() {
  return /* @__PURE__ */ Oo((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function vk() {
  return /* @__PURE__ */ Oo((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function gk() {
  return /* @__PURE__ */ Oo((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function bk() {
  return /* @__PURE__ */ Oo((e) => Fb(e));
}
// @__NO_SIDE_EFFECTS__
function wk(e, t, r) {
  return new e({
    type: "array",
    element: t,
    ...Te(r)
  });
}
// @__NO_SIDE_EFFECTS__
function _k(e, t, r) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...Te(r)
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
  const r = new Tr({
    check: "custom",
    ...Te(t)
  });
  return r._zod.check = e, r;
}
function la(e, ...t) {
  for (const r of t) for (const n of Reflect.ownKeys(r)) Object.prototype.propertyIsEnumerable.call(r, n) && Ii(e, n, r[n]);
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
function wi(e, t, r, n, i) {
  const o = typeof t.unrepresentable == "function" ? t.unrepresentable({
    zodSchema: e,
    path: n.path,
    message: i
  }) : t.unrepresentable;
  if (o === "any") return !1;
  if (o === void 0 || o === "throw") throw new Error(i);
  return Object.assign(r, o), !0;
}
function Wt(e, t, r = {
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
      const d = a.schema, p = t.processors[i.type];
      if (!p) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
      p(e, t, d, u);
    }
    const f = e._zod.parent;
    f && (a.ref || (a.ref = f), Wt(f, t, u), t.seen.get(f).isParent = !0);
  }
  const c = t.metadataRegistry.get(e);
  return c && la(a.schema, c), t.io === "input" && pr(e) && (delete a.schema.examples, delete a.schema.default), t.io === "input" && "_prefault" in a.schema && ((n = a.schema).default ?? (n.default = a.schema._prefault)), delete a.schema._prefault, t.seen.get(e).schema;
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
      const d = e.external.registry.get(a[0])?.id, p = e.external.uri ?? ((v) => v);
      if (d) return { ref: p(d) };
      const h = a[1].defId ?? a[1].schema.id ?? `schema${e.counter++}`;
      return a[1].defId = h, {
        defId: h,
        ref: `${p("__shared")}#/${l}/${Ff(h)}`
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
      Ii(r, a, c);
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
function xk(e) {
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
      if (v.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (u.allOf = u.allOf ?? [], u.allOf.push(v)) : la(u, v), la(u, f), l._zod.parent === d) for (const b in u)
        b === "$ref" || b === "allOf" || b in f || delete u[b];
      if (v.$ref && h.def) for (const b in u)
        b === "$ref" || b === "allOf" || b in h.def && JSON.stringify(u[b]) === JSON.stringify(h.def[b]) && delete u[b];
    }
    const p = l._zod.parent;
    if (p && p !== d) {
      n(p);
      const h = e.seen.get(p);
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
      for (const c of e.intersections) for (const u of l.get(c) ?? []) xk(u);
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
    c.def && c.defId && (c.def.id === c.defId && delete c.def.id, Ii(a, c.defId, c.def));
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
function pr(e, t) {
  const r = t ?? { seen: /* @__PURE__ */ new Set() };
  if (r.seen.has(e)) return !1;
  r.seen.add(e);
  const n = e._zod.def;
  if (n.type === "transform") return !0;
  if (n.type === "array") return pr(n.element, r);
  if (n.type === "set") return pr(n.valueType, r);
  if (n.type === "lazy") return pr(n.getter(), r);
  if (n.type === "promise" || n.type === "optional" || n.type === "nonoptional" || n.type === "nullable" || n.type === "readonly" || n.type === "default" || n.type === "prefault" || n.type === "catch") return pr(n.innerType, r);
  if (n.type === "intersection") return pr(n.left, r) || pr(n.right, r);
  if (n.type === "record" || n.type === "map") return pr(n.keyType, r) || pr(n.valueType, r);
  if (n.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : pr(n.in, r) || pr(n.out, r);
  if (n.type === "object") {
    for (const i in n.shape) if (pr(n.shape[i], r)) return !0;
    return !1;
  }
  if (n.type === "union") {
    for (const i of n.options) if (pr(i, r)) return !0;
    return !1;
  }
  if (n.type === "tuple") {
    for (const i of n.items) if (pr(i, r)) return !0;
    return !!(n.rest && pr(n.rest, r));
  }
  return !1;
}
var Sk = (e, t = {}) => (r) => {
  const n = rp({
    ...r,
    processors: t
  });
  return Wt(e, n), np(n, e), ap(n, e);
}, ks = (e, t, r = {}) => (n) => {
  const { libraryOptions: i, target: o } = n ?? {}, a = rp({
    ...i ?? {},
    target: o,
    io: t,
    processors: r
  });
  return Wt(e, a), np(a, e), ap(a, e);
}, ko = (e, t, r) => {
  (e[t] === void 0 || r > e[t]) && (e[t] = r);
}, xo = (e, t, r) => {
  (e[t] === void 0 || r < e[t]) && (e[t] = r);
}, Bf = (e, t) => {
  ko(e, "minimum", t), xo(e, "maximum", t);
}, sp = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, lp = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, cp = (e, t) => {
  e.mime = e.mime ? e.mime.filter((r) => t.includes(r)) : [...t];
}, up = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, $f = (e, t) => ko(e, "minimum", t.minimum), Wf = (e, t) => xo(e, "maximum", t.maximum), Uf = (e) => (t, r) => {
  up(t, r.format);
  const [n, i] = e[r.format];
  ko(t, "minimum", n), xo(t, "maximum", i);
}, Ak = {
  greater_than: (e, t) => ko(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => xo(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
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
function nn(e) {
  const t = {}, r = e._zod.def, n = e._zod.traits.has("$ZodCheck") ? [e, ...r.checks ?? []] : r.checks ?? [];
  for (const o of n) Ak[o._zod.def.check]?.(t, o._zod.def);
  const i = e._zod.bag;
  i.minimum !== void 0 && ko(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && ko(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && xo(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && xo(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && sp(t, i.multipleOf), i.format !== void 0 && (t.format ?? (t.format = i.format), i.format.includes("int") && (t.isInt = !0)), i.mime && cp(t, i.mime);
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
  const { minimum: o, maximum: a, format: l, patterns: c, contentEncoding: u, laxFormat: f } = nn(e);
  if (typeof o == "number" && (i.minLength = o), typeof a == "number" && (i.maxLength = a), l && (i.format = Ik[l] ?? l, i.format === "" && delete i.format, (l === "time" || f) && delete i.format), u && (i.contentEncoding = u), c && c.size > 0) {
    const d = [...c].map(fp);
    d.length === 1 ? i.pattern = d[0].source : d.length > 1 && (i.allOf = [...d.map((p) => ({
      ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
      pattern: p.source
    }))]);
  }
}, Ok = (e, t, r, n) => {
  const i = r, { minimum: o, maximum: a, multipleOf: l, exclusiveMaximum: c, exclusiveMinimum: u, isInt: f } = nn(e);
  i.type = f ? "integer" : "number";
  const d = typeof u == "number" && u >= (o ?? Number.NEGATIVE_INFINITY), p = typeof c == "number" && c <= (a ?? Number.POSITIVE_INFINITY), h = t.target === "draft-04" || t.target === "openapi-3.0";
  if (d ? h ? (i.minimum = u, i.exclusiveMinimum = !0) : i.exclusiveMinimum = u : typeof o == "number" && (i.minimum = o), p ? h ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof a == "number" && (i.maximum = a), l) {
    const v = /* @__PURE__ */ new Set();
    for (const x of l) Number.isFinite(x) && x !== 0 ? v.add(Math.abs(x)) : wi(e, t, i, n, `A multipleOf divisor of ${x} cannot be represented in JSON Schema`);
    const [b, ...g] = v;
    b !== void 0 && (i.multipleOf = b), g.length && (i.allOf = [...i.allOf ?? [], ...g.map((x) => ({ multipleOf: x }))]);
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
    if (wi(e, t, r, n, "Literal `undefined` cannot be represented in JSON Schema")) return;
  } else if (typeof a == "bigint") {
    if (wi(e, t, r, n, "BigInt literals cannot be represented in JSON Schema")) return;
    o.push(Number(a));
  } else o.push(a);
  if (o.length !== 0)
    if (o.length === 1) {
      const a = o[0];
      r.type = a === null ? "null" : typeof a, t.target === "draft-04" || t.target === "openapi-3.0" ? r.enum = [a] : r.const = a;
    } else
      o.every((a) => typeof a == "number") && (r.type = "number"), o.every((a) => typeof a == "string") && (r.type = "string"), o.every((a) => typeof a == "boolean") && (r.type = "boolean"), o.every((a) => a === null) && (r.type = "null"), r.enum = o;
}, Dk = (e, t, r, n) => {
  wi(e, t, r, n, "Custom types cannot be represented in JSON Schema");
}, Lk = (e, t, r, n) => {
  wi(e, t, r, n, "Transforms cannot be represented in JSON Schema");
}, Rk = (e, t, r, n) => {
  const i = r, o = e._zod.def, { minimum: a, maximum: l } = nn(e);
  typeof a == "number" && (i.minItems = a), typeof l == "number" && (i.maxItems = l), i.type = "array", i.items = Wt(o.element, t, {
    ...n,
    path: [...n.path, "items"]
  });
};
function xs(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? xs(t.out) : t.type === "catch" ? xs(t.innerType) : e._zod.optin;
}
var Fk = (e, t, r, n) => {
  const i = r, o = e._zod.def, a = o.shape;
  if (Object.getOwnPropertySymbols(a).length && wi(e, t, i, n, "Symbol keys cannot be represented in JSON Schema")) return;
  i.type = "object", i.properties = {};
  for (const c in a) Ii(i.properties, c, Wt(a[c], t, {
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
    (t.io === "input" ? xs(u) === void 0 : u._zod.optout === void 0) && l.push(c);
  }
  l.length > 0 && (i.required = l), o.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : o.catchall ? o.catchall && (i.additionalProperties = Wt(o.catchall, t, {
    ...n,
    path: [...n.path, "additionalProperties"]
  })) : t.io === "output" && (i.additionalProperties = !1);
}, Hk = (e, t, r, n) => {
  const i = e._zod.def, o = i.inclusive === !1, a = i.options.map((l, c) => Wt(l, t, {
    ...n,
    path: [
      ...n.path,
      o ? "oneOf" : "anyOf",
      c
    ]
  }));
  o ? r.oneOf = a : r.anyOf = a;
}, jk = (e, t, r, n) => {
  const i = e._zod.def, o = Wt(i.left, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      0
    ]
  }), a = Wt(i.right, t, {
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
    const b = gc(e, v, r);
    return b === v ? t : b;
  }
  for (const v of ["anyOf", "oneOf"]) {
    const b = t[v];
    if (!Array.isArray(b)) continue;
    const g = b.map((x) => gc(e, x, r));
    g.some((x, T) => x !== b[T]) && (t = {
      ...t,
      [v]: g
    });
  }
  const n = Array.isArray(t.type) ? t.type : [t.type], i = !n.includes("string") && n.some((v) => v === "number" || v === "integer"), o = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!i && !o?.some((v) => typeof v == "number")) return t;
  const { minimum: a, maximum: l, exclusiveMinimum: c, exclusiveMaximum: u, multipleOf: f, format: d, id: p, ...h } = t;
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
  const a = o.keyType, l = nn(a).patterns;
  if (o.mode === "loose" && l && l.size > 0) {
    const f = Wt(o.valueType, t, {
      ...n,
      path: [
        ...n.path,
        "patternProperties",
        "*"
      ]
    });
    i.patternProperties = {};
    for (const d of l) Ii(i.patternProperties, fp(d).source, f);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      i.propertyNames = Wt(o.keyType, t, {
        ...n,
        path: [...n.path, "propertyNames"]
      });
      let f = bc.get(t);
      f || (f = [], bc.set(t, f), t.deferred.push(() => Bk(t))), f.push(e);
    }
    i.additionalProperties = Wt(o.valueType, t, {
      ...n,
      path: [...n.path, "additionalProperties"]
    });
  }
  const c = a._zod.values, u = t.io === "input" && xs(o.valueType) !== void 0;
  if (c && !o.partial && !u) {
    const f = [...c].filter((d) => typeof d == "string" || typeof d == "number");
    f.length > 0 && (i.required = f.map(String));
  }
}, Wk = (e, t, r, n) => {
  const i = e._zod.def, o = Wt(i.innerType, t, n), a = t.seen.get(e);
  t.target === "openapi-3.0" ? (a.ref = i.innerType, r.nullable = !0) : r.anyOf = [o, { type: "null" }];
}, Uk = (e, t, r, n) => {
  const i = e._zod.def;
  Wt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType;
}, gu = /* @__PURE__ */ Symbol();
function dp(e, t, r, n, i) {
  let o = !1;
  const a = JSON.stringify(e, (l, c) => typeof c != "bigint" ? c : (o = !0, null));
  return o ? (wi(t, r, n, i, "BigInt defaults cannot be represented in JSON Schema"), gu) : JSON.parse(a);
}
var qk = (e, t, r, n) => {
  const i = e._zod.def;
  Wt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType;
  const a = dp(i.defaultValue, e, t, r, n);
  a !== gu && (r.default = a);
}, Zk = (e, t, r, n) => {
  const i = e._zod.def;
  Wt(i.innerType, t, n);
  const o = t.seen.get(e);
  if (o.ref = i.innerType, t.io !== "input") return;
  const a = dp(i.defaultValue, e, t, r, n);
  a !== gu && (r._prefault = a);
}, Gk = (e, t, r, n) => {
  const i = e._zod.def;
  Wt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType;
  let a;
  try {
    a = i.catchValue(void 0);
  } catch {
    wi(e, t, r, n, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  r.default = a;
}, Vk = (e, t, r, n) => {
  const i = e._zod.def, o = i.in._zod.traits.has("$ZodTransform"), a = t.io === "input" ? o ? i.out : i.in : i.out;
  Wt(a, t, n);
  const l = t.seen.get(e);
  l.ref = a;
}, Kk = (e, t, r, n) => {
  const i = e._zod.def;
  Wt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType, r.readOnly = !0;
}, hp = (e, t, r, n) => {
  const i = e._zod.def;
  Wt(i.innerType, t, n);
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
}, Jr = /* @__PURE__ */ K("ZodError", Jk, void 0, { Parent: Error }), Yk = /* @__PURE__ */ cu(Jr), Xk = /* @__PURE__ */ uu(Jr), Qk = /* @__PURE__ */ fu(Jr), e0 = /* @__PURE__ */ du(Jr), t0 = /* @__PURE__ */ ww(Jr), r0 = /* @__PURE__ */ _w(Jr), n0 = /* @__PURE__ */ yw(Jr), i0 = /* @__PURE__ */ kw(Jr), o0 = /* @__PURE__ */ xw(Jr), a0 = /* @__PURE__ */ Sw(Jr), s0 = /* @__PURE__ */ Aw(Jr), l0 = /* @__PURE__ */ Iw(Jr);
function c0() {
  an.localeError || In(Ty());
}
function Xs() {
  an.memoizer || In({ memoizer: Sy() });
}
var Ct = /* @__PURE__ */ K("ZodType", (e, t) => (c0(), zt.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    const t = this.def;
    return this.clone(Mr(t, { checks: [...t.checks ?? [], ...e.map((r) => typeof r == "function" ? { _zod: {
      check: r,
      def: { check: "custom" },
      onattach: []
    } } : r)] }), { parent: !0 });
  },
  with(...e) {
    return this.check(...e);
  },
  clone(e, t) {
    return Ti(this, e, t);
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
    return this.check(/* @__PURE__ */ Oo(e));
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
    return jr(this);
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
    bi(this, "~standard", e);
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
    bi(this, "spa", e);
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
    return Qo.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
}), pp = /* @__PURE__ */ K("_ZodString", (e, t) => {
  mu.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ek(e, r, n, i);
}, /* @__PURE__ */ Dh({
  format: (e) => nn(e).format ?? null,
  minLength: (e) => nn(e).minimum ?? null,
  maxLength: (e) => nn(e).maximum ?? null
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
function et(e) {
  return /* @__PURE__ */ Py(u0, e);
}
var Dt = /* @__PURE__ */ K("ZodStringFormat", (e, t) => {
  Pt.init(e, t), pp.init(e, t);
}), f0 = /* @__PURE__ */ K("ZodISODateTime", (e, t) => {
  z_.init(e, t), Dt.init(e, t);
}), d0 = /* @__PURE__ */ K("ZodISODate", (e, t) => {
  C_.init(e, t), Dt.init(e, t);
}), h0 = /* @__PURE__ */ K("ZodISOTime", (e, t) => {
  D_.init(e, t), Dt.init(e, t);
}), p0 = /* @__PURE__ */ K("ZodISODuration", (e, t) => {
  L_.init(e, t), Dt.init(e, t);
}), m0 = /* @__PURE__ */ K("ZodEmail", (e, t) => {
  w_.init(e, t), Dt.init(e, t);
}), v0 = /* @__PURE__ */ K("ZodGUID", (e, t) => {
  g_.init(e, t), Dt.init(e, t);
}), Ga = /* @__PURE__ */ K("ZodUUID", (e, t) => {
  b_.init(e, t), Dt.init(e, t);
}), g0 = /* @__PURE__ */ K("ZodURL", (e, t) => {
  A_.init(e, t), Dt.init(e, t);
}), b0 = /* @__PURE__ */ K("ZodEmoji", (e, t) => {
  I_.init(e, t), Dt.init(e, t);
}), w0 = /* @__PURE__ */ K("ZodNanoID", (e, t) => {
  T_.init(e, t), Dt.init(e, t);
}), _0 = /* @__PURE__ */ K("ZodCUID", (e, t) => {
  E_.init(e, t), Dt.init(e, t);
}), y0 = /* @__PURE__ */ K("ZodCUID2", (e, t) => {
  O_.init(e, t), Dt.init(e, t);
}), k0 = /* @__PURE__ */ K("ZodULID", (e, t) => {
  P_.init(e, t), Dt.init(e, t);
}), x0 = /* @__PURE__ */ K("ZodXID", (e, t) => {
  M_.init(e, t), Dt.init(e, t);
}), S0 = /* @__PURE__ */ K("ZodKSUID", (e, t) => {
  N_.init(e, t), Dt.init(e, t);
}), A0 = /* @__PURE__ */ K("ZodIPv4", (e, t) => {
  R_.init(e, t), Dt.init(e, t);
}), I0 = /* @__PURE__ */ K("ZodIPv6", (e, t) => {
  H_.init(e, t), Dt.init(e, t);
}), T0 = /* @__PURE__ */ K("ZodCIDRv4", (e, t) => {
  j_.init(e, t), Dt.init(e, t);
}), E0 = /* @__PURE__ */ K("ZodCIDRv6", (e, t) => {
  $_.init(e, t), Dt.init(e, t);
}), O0 = /* @__PURE__ */ K("ZodBase64", (e, t) => {
  W_.init(e, t), Dt.init(e, t);
}), P0 = /* @__PURE__ */ K("ZodBase64URL", (e, t) => {
  q_.init(e, t), Dt.init(e, t);
}), M0 = /* @__PURE__ */ K("ZodE164", (e, t) => {
  Z_.init(e, t), Dt.init(e, t);
}), N0 = /* @__PURE__ */ K("ZodJWT", (e, t) => {
  V_.init(e, t), Dt.init(e, t);
}), mp = /* @__PURE__ */ K("ZodNumber", (e, t) => {
  Gh.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ok(e, r, n, i), e.isFinite = !0;
}, /* @__PURE__ */ Dh({
  minValue: (e) => {
    const { minimum: t, exclusiveMinimum: r } = nn(e);
    return Math.max(t ?? Number.NEGATIVE_INFINITY, r ?? Number.NEGATIVE_INFINITY);
  },
  maxValue: (e) => {
    const { maximum: t, exclusiveMaximum: r } = nn(e);
    return Math.min(t ?? Number.POSITIVE_INFINITY, r ?? Number.POSITIVE_INFINITY);
  },
  isInt: (e) => {
    const { isInt: t, multipleOf: r } = nn(e);
    return !!t || !!r?.some(Number.isSafeInteger);
  },
  format: (e) => nn(e).format ?? null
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
function oi(e) {
  return /* @__PURE__ */ nk(mp, e);
}
var z0 = /* @__PURE__ */ K("ZodNumberFormat", (e, t) => {
  K_.init(e, t), mp.init(e, t);
});
function Zf(e) {
  return /* @__PURE__ */ ik(z0, e);
}
var C0 = /* @__PURE__ */ K("ZodBoolean", (e, t) => {
  J_.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => Pk(e, r, n, i);
});
function mn(e) {
  return /* @__PURE__ */ ok(C0, e);
}
var D0 = /* @__PURE__ */ K("ZodUnknown", (e, t) => {
  Y_.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => Nk(e, r, n, i);
});
function Ss() {
  return /* @__PURE__ */ ak(D0);
}
var L0 = /* @__PURE__ */ K("ZodNever", (e, t) => {
  X_.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => Mk(e, r, n, i);
});
function R0(e) {
  return /* @__PURE__ */ sk(L0, e);
}
var F0 = /* @__PURE__ */ K("ZodArray", (e, t) => {
  Xs(), ty.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => Rk(e, r, n, i), e.element = t.element;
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
function jr(e, t) {
  return /* @__PURE__ */ wk(F0, e, t);
}
var H0 = /* @__PURE__ */ K("ZodObject", (e, t) => {
  Xs(), iy.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => Fk(e, r, n, i), rw(e, "shape", (r) => r._zod.def.shape, !1);
}, {
  keyof() {
    return As(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(Mr(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(Mr(this._zod.def, { catchall: Ss() }));
  },
  loose() {
    return this.clone(Mr(this._zod.def, { catchall: Ss() }));
  },
  strict() {
    return this.clone(Mr(this._zod.def, { catchall: R0() }));
  },
  strip() {
    return this.clone(Mr(this._zod.def, { catchall: void 0 }));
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
function Xt(e, t) {
  const r = {
    type: "object",
    shape: e ?? {},
    ...Te(t)
  };
  return new H0(r);
}
var j0 = /* @__PURE__ */ K("ZodUnion", (e, t) => {
  oy.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => Hk(e, r, n, i), e.options = t.options;
});
function B0(e, t) {
  return new j0({
    type: "union",
    options: e,
    ...Te(t)
  });
}
var $0 = /* @__PURE__ */ K("ZodIntersection", (e, t) => {
  ay.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => jk(e, r, n, i);
});
function W0(e, t) {
  return new $0({
    type: "intersection",
    left: e,
    right: t
  });
}
var Gf = /* @__PURE__ */ K("ZodRecord", (e, t) => {
  Xs(), sy.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => $k(e, r, n, i), e.keyType = t.keyType, e.valueType = t.valueType;
});
function Qs(e, t, r) {
  return !t || !t._zod ? new Gf({
    type: "record",
    keyType: et(),
    valueType: e,
    ...Te(t)
  }) : new Gf({
    type: "record",
    keyType: e,
    valueType: t,
    ...Te(r)
  });
}
var wc = /* @__PURE__ */ K("ZodEnum", (e, t) => {
  ly.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (n, i, o) => zk(e, n, i, o), e.enum = t.entries, e.options = [...e._zod.values];
  const r = new Set(Object.keys(t.entries));
  e.extract = (n, i) => {
    const o = {};
    for (const a of n) if (r.has(a)) o[a] = t.entries[a];
    else throw new Error(`Key ${a} not found in enum`);
    return new wc({
      ...t,
      checks: [],
      ...Te(i),
      entries: o
    });
  }, e.exclude = (n, i) => {
    const o = { ...t.entries };
    for (const a of n) if (r.has(a)) delete o[a];
    else throw new Error(`Key ${a} not found in enum`);
    return new wc({
      ...t,
      checks: [],
      ...Te(i),
      entries: o
    });
  };
});
function As(e, t) {
  const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
  return new wc({
    type: "enum",
    entries: r,
    ...Te(t)
  });
}
var U0 = /* @__PURE__ */ K("ZodLiteral", (e, t) => {
  cy.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ck(e, r, n, i), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
    if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
    return t.values[0];
  } });
});
function _c(e, t) {
  return new U0({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...Te(t)
  });
}
var q0 = /* @__PURE__ */ K("ZodTransform", (e, t) => {
  Xs(), uy.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => Lk(e, r, n, i), e._zod.parse = (r, n) => {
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
  Jh.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => hp(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Vf(e) {
  return new vp({
    type: "optional",
    innerType: e
  });
}
var gp = /* @__PURE__ */ K("ZodExactOptional", (e, t) => {
  fy.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => hp(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function G0(e) {
  return new gp({
    type: "optional",
    innerType: e
  });
}
var V0 = /* @__PURE__ */ K("ZodNullable", (e, t) => {
  dy.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => Wk(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Kf(e) {
  return new V0({
    type: "nullable",
    innerType: e
  });
}
var K0 = /* @__PURE__ */ K("ZodDefault", (e, t) => {
  hy.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => qk(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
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
  py.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => Zk(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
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
  my.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => Uk(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Q0(e, t) {
  return new bp({
    type: "nonoptional",
    innerType: e,
    ...Te(t)
  });
}
var e1 = /* @__PURE__ */ K("ZodCatch", (e, t) => {
  vy.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => Gk(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function t1(e, t) {
  return new e1({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : iw(t)
  });
}
var r1 = /* @__PURE__ */ K("ZodPipe", (e, t) => {
  gy.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => Vk(e, r, n, i), e.in = t.in, e.out = t.out;
});
function Jf(e, t) {
  return new r1({
    type: "pipe",
    in: e,
    out: t
  });
}
var n1 = /* @__PURE__ */ K("ZodReadonly", (e, t) => {
  by.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => Kk(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function i1(e) {
  return new n1({
    type: "readonly",
    innerType: e
  });
}
var o1 = /* @__PURE__ */ K("ZodCustom", (e, t) => {
  wy.init(e, t), Ct.init(e, t), e._zod.processJSONSchema = (r, n, i) => Dk(e, r, n, i);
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
var jn = et().refine((e) => wp(e), { message: "Path must be a safe relative package path." }).refine((e) => e.startsWith("app/"), { message: "Application paths must be under app/." }), _p = Xt({
  html: jn.optional(),
  module: jn.optional(),
  worker: jn.optional(),
  variant: Qs(et().min(1).max(64), Xt({
    html: jn.optional(),
    module: jn.optional()
  })).optional()
}).refine((e) => !!(e.html || e.module || e.worker || e.variant && Object.keys(e.variant).length), { message: "Entry must define html, module, worker or at least one variant." }), d1 = Xt({
  format: _c("hmng"),
  formatVersion: oi().int().min(1),
  id: et().regex(/^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/, "Invalid application id.").min(3).max(128),
  name: et().min(1).max(60),
  version: et().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, "Invalid semantic version."),
  description: et().max(200).optional(),
  author: et().max(80).optional(),
  license: et().max(40).optional(),
  homepage: et().url().optional(),
  icon: jn.optional(),
  category: As(u1).optional(),
  createdAt: et().optional(),
  entry: _p,
  runtimes: jr(et().min(1).max(48)).min(1),
  requiredRuntimes: jr(et().min(1).max(48)).optional(),
  window: Xt({
    width: oi().int().min(160).max(8192).optional(),
    height: oi().int().min(160).max(8192).optional(),
    minWidth: oi().int().min(120).max(8192).optional(),
    minHeight: oi().int().min(120).max(8192).optional(),
    resizable: mn().optional()
  }).optional(),
  permissions: jr(As(l1)).default([]),
  network: Xt({ allowedHosts: jr(et().min(1).max(253)).max(64).optional() }).optional(),
  capabilities: Xt({ wasm: Xt({
    gc: mn().optional(),
    simd: mn().optional(),
    threads: mn().optional(),
    exceptions: mn().optional(),
    componentModel: mn().optional()
  }).optional() }).optional(),
  compatibility: Xt({ minRuntime: et().optional() }).optional(),
  imports: Qs(et().min(1).max(120), et().min(1).max(120)).optional(),
  dependencies: jr(Xt({
    name: et().min(1).max(120),
    version: et().max(60).optional(),
    shared: mn().optional(),
    bundled: mn().optional()
  })).optional(),
  source: Xt({
    languages: jr(et()).optional(),
    adapters: jr(et()).optional()
  }).optional(),
  build: Xt({
    compiler: et().optional(),
    compilerVersion: et().optional(),
    builtAt: et().optional()
  }).optional(),
  signature: Xt({ path: jn.or(_c("META-INF/signature.json")).optional() }).optional(),
  update: Xt({
    feed: et().optional(),
    channel: et().optional()
  }).optional()
}).catchall(Ss()), h1 = Xt({
  id: et().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/, "Invalid module id."),
  type: As(f1),
  path: jn,
  language: et().max(40).optional(),
  entry: mn().optional(),
  dependencies: jr(et().min(1).max(120)).optional(),
  features: Qs(et(), mn()).optional(),
  integrity: et().regex(/^sha256-[0-9a-f]{64}$/).optional()
}).catchall(Ss()), p1 = Xt({
  path: jn,
  mediaType: et().min(1).max(120),
  size: oi().int().min(0).optional()
}), m1 = Xt({
  format: oi().int().min(1),
  entry: _p,
  modules: jr(h1).default([]),
  assets: jr(p1).default([]),
  packages: jr(et().min(1)).default([])
}), v1 = Xt({
  algorithm: _c("sha256"),
  files: Qs(et(), Xt({
    size: oi().int().min(0),
    sha256: et().regex(/^[0-9a-f]{64}$/)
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
function rn(e) {
  return _1.decode(e);
}
function y1(e) {
  let t = "";
  for (let r = 0; r < e.length; r++) t += e[r].toString(16).padStart(2, "0");
  return t;
}
function xa(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode.apply(null, Array.from(e.subarray(n, n + 32768)));
  return btoa(t);
}
function Is(e) {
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
async function Xf(e) {
  const t = globalThis.crypto?.subtle;
  if (!t) throw new se("HMNG_INTEGRITY", "SHA-256 is not available in this environment.");
  const r = new Uint8Array(e.byteLength);
  r.set(e);
  const n = await t.digest("SHA-256", r.buffer);
  return y1(new Uint8Array(n));
}
function k1(e, t = "path") {
  if (!wp(e)) throw new se("HMNG_UNSAFE_PATH", `Unsafe ${t}: "${e}".`);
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
var Nr = Uint8Array, uo = Uint16Array, S1 = Int32Array, kp = new Nr([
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
]), xp = new Nr([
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
]), A1 = new Nr([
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
]), Sp = function(e, t) {
  for (var r = new uo(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
  for (var i = new S1(r[30]), n = 1; n < 30; ++n) for (var o = r[n]; o < r[n + 1]; ++o) i[o] = o - r[n] << 5 | n;
  return {
    b: r,
    r: i
  };
}, Ap = Sp(kp, 2), Ip = Ap.b, I1 = Ap.r;
Ip[28] = 258, I1[258] = 28;
var Tp = Sp(xp, 0), T1 = Tp.b, _T = Tp.r, kc = new uo(32768);
for (var Ot = 0; Ot < 32768; ++Ot) {
  var Qn = (Ot & 43690) >> 1 | (Ot & 21845) << 1;
  Qn = (Qn & 52428) >> 2 | (Qn & 13107) << 2, Qn = (Qn & 61680) >> 4 | (Qn & 3855) << 4, kc[Ot] = ((Qn & 65280) >> 8 | (Qn & 255) << 8) >> 1;
}
var ca = (function(e, t, r) {
  for (var n = e.length, i = 0, o = new uo(t); i < n; ++i) e[i] && ++o[e[i] - 1];
  var a = new uo(t);
  for (i = 1; i < t; ++i) a[i] = a[i - 1] + o[i - 1] << 1;
  var l;
  if (r) {
    l = new uo(1 << t);
    var c = 15 - t;
    for (i = 0; i < n; ++i) if (e[i])
      for (var u = i << 4 | e[i], f = t - e[i], d = a[e[i] - 1]++ << f, p = d | (1 << f) - 1; d <= p; ++d) l[kc[d] >> c] = u;
  } else
    for (l = new uo(n), i = 0; i < n; ++i) e[i] && (l[i] = kc[a[e[i] - 1]++] >> 15 - e[i]);
  return l;
}), Ea = new Nr(288);
for (var Ot = 0; Ot < 144; ++Ot) Ea[Ot] = 8;
for (var Ot = 144; Ot < 256; ++Ot) Ea[Ot] = 9;
for (var Ot = 256; Ot < 280; ++Ot) Ea[Ot] = 7;
for (var Ot = 280; Ot < 288; ++Ot) Ea[Ot] = 8;
var Ep = new Nr(32);
for (var Ot = 0; Ot < 32; ++Ot) Ep[Ot] = 5;
var E1 = /* @__PURE__ */ ca(Ea, 9, 1), O1 = /* @__PURE__ */ ca(Ep, 5, 1), jl = function(e) {
  for (var t = e[0], r = 1; r < e.length; ++r) e[r] > t && (t = e[r]);
  return t;
}, Qr = function(e, t, r) {
  var n = t / 8 | 0;
  return (e[n] | e[n + 1] << 8) >> (t & 7) & r;
}, Bl = function(e, t) {
  var r = t / 8 | 0;
  return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (t & 7);
}, P1 = function(e) {
  return (e + 7) / 8 | 0;
}, bu = function(e, t, r) {
  return (t == null || t < 0) && (t = 0), (r == null || r > e.length) && (r = e.length), new Nr(e.subarray(t, r));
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
], Pr = function(e, t, r) {
  var n = new Error(t || M1[e]);
  if (n.code = e, Error.captureStackTrace && Error.captureStackTrace(n, Pr), !r) throw n;
  return n;
}, N1 = function(e, t, r, n) {
  var i = e.length, o = n ? n.length : 0, a = i * 8, l = !r, c = t.i, u = l || c != 2, f = t.f || 0, d = t.p || 0, p = t.b || 0, h = t.l, v = t.d, b = t.m, g = t.n;
  if (!i || f && !h) return l ? new Nr(0) : r.subarray(0, t.b || 0);
  l && (r = new Nr(i * 3));
  var x = function(We) {
    var Re = r.length;
    if (We > Re) {
      var ot = new Nr(Math.max(Re * 2, We));
      ot.set(r), r = ot;
    }
  };
  do {
    if (!h) {
      f = Qr(e, d, 1);
      var T = Qr(e, d + 1, 3);
      if (d += 3, T)
        if (T == 1) h = E1, v = O1, b = 9, g = 5;
        else if (T == 2) {
          var I = Qr(e, d, 31) + 257, E = Qr(e, d + 10, 15) + 4, z = I + Qr(e, d + 5, 31) + 1;
          d += 14;
          for (var C = new Nr(z), W = new Nr(19), G = 0; G < E; ++G) W[A1[G]] = Qr(e, d + G * 3, 7);
          d += E * 3;
          for (var ie = jl(W), re = (1 << ie) - 1, U = ca(W, ie, 1), G = 0; G < z; ) {
            var _e = U[Qr(e, d, re)];
            d += _e & 15;
            var y = _e >> 4;
            if (y < 16) C[G++] = y;
            else {
              var ue = 0, Ee = 0;
              for (y == 16 ? (Ee = 3 + Qr(e, d, 3), d += 2, ue = C[G - 1]) : y == 17 ? (Ee = 3 + Qr(e, d, 7), d += 3) : y == 18 && (Ee = 11 + Qr(e, d, 127), d += 7); Ee--; ) C[G++] = ue;
            }
          }
          var Ce = C.subarray(0, I), Fe = C.subarray(I);
          b = jl(Ce), g = jl(Fe), h = ca(Ce, b, 1), v = ca(Fe, g, 1);
        } else Pr(1);
      else {
        var y = P1(d) + 4, S = e[y - 4] | e[y - 3] << 8, _ = y + S;
        if (_ > i) {
          c && Pr(0);
          break;
        }
        u && x(p + S), r.set(e.subarray(y, Math.min(_, y + r.length - p)), p), t.b = p += S, t.p = d = _ * 8, t.f = f;
        continue;
      }
      if (d > a) {
        c && Pr(0);
        break;
      }
    }
    u && x(p + 131072);
    for (var $ = (1 << b) - 1, we = (1 << g) - 1, ee = d; ; ee = d) {
      var ue = h[Bl(e, d) & $], ae = ue >> 4;
      if (d += ue & 15, d > a) {
        c && Pr(0);
        break;
      }
      if (ue || Pr(2), ae < 256) r[p++] = ae;
      else if (ae == 256) {
        ee = d, h = null;
        break;
      } else {
        var Oe = ae - 254;
        if (ae > 264) {
          var G = ae - 257, he = kp[G];
          Oe = Qr(e, d, (1 << he) - 1) + Ip[G], d += he;
        }
        var Pe = v[Bl(e, d) & we], De = Pe >> 4;
        Pe || Pr(3), d += Pe & 15;
        var Fe = T1[De];
        if (De > 3) {
          var he = xp[De];
          Fe += Bl(e, d) & (1 << he) - 1, d += he;
        }
        if (d > a) {
          c && Pr(0);
          break;
        }
        u && x(p + 131072);
        var te = p + Oe;
        if (p < Fe) {
          var fe = o - Fe, Ae = Math.min(Fe, te);
          for (fe + p < 0 && Pr(3); p < Ae; ++p) r[p] = n[fe + p];
        }
        for (; p < te; ++p) r[p] = r[p - Fe];
      }
    }
    t.l = h, t.p = ee, t.b = p, t.f = f, h && (f = 1, t.m = b, t.d = v, t.n = g);
  } while (!f && (u || p < r.length));
  return p != r.length && l ? bu(r, 0, p) : r.subarray(0, p);
}, z1 = /* @__PURE__ */ new Nr(0), wn = function(e, t) {
  return e[t] | e[t + 1] << 8;
}, $r = function(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, ua = function(e, t) {
  return $r(e, t) + $r(e, t + 4) * 4294967296;
};
function C1(e, t) {
  return N1(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var xc = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), D1 = 0;
try {
  xc.decode(z1, { stream: !0 }), D1 = 1;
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
    if (xc) return xc.decode(e);
    var i = L1(e), o = i.s, r = i.r;
    return r.length && Pr(8), o;
  }
}
var R1 = function(e, t) {
  return t + 30 + wn(e, t + 26) + wn(e, t + 28);
}, F1 = function(e, t, r) {
  return t ? td(e) : r ? r(e) : td(e, !0);
}, H1 = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
}, j1 = function(e, t, r) {
  var n = wn(e, t + 28), i = wn(e, t + 30), o = F1(e.subarray(t + 46, t + 46 + n), wn(e, t + 8) & 2048, r), a = t + 46 + n, l = B1(e, a, i, $r(e, t + 20), $r(e, t + 24), $r(e, t + 42)), c = l[0], u = l[1], f = l[2];
  return [
    wn(e, t + 10),
    H1($r(e, t + 12)),
    c,
    u,
    o,
    a + i + wn(e, t + 32),
    $r(e, t + 38),
    f
  ];
}, B1 = function(e, t, r, n, i, o) {
  var a = n == 4294967295, l = i == 4294967295, c = o == 4294967295, u = t + r;
  if (a + l + c) {
    for (; t + 4 < u; t += 4 + wn(e, t + 2)) if (wn(e, t) == 1) return [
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
  for (var r = /* @__PURE__ */ Object.create(null), n = e.length, i = n - 22; $r(e, i) != 101010256; --i) (i < 0 || n - i > 65558) && Pr(13);
  var o = wn(e, i + 8), a = $r(e, i + 16);
  if ($r(e, i - 20) == 117853008) {
    var l = ua(e, i - 12);
    $r(e, l) == 101075792 && (o = $r(e, l + 32), a = ua(e, l + 48));
  }
  if (!o) return r;
  for (var c = t && t.filter, u = t && t.filenameDecoder, f = 0; f < o; ++f) {
    var d = j1(e, a, u), p = d[0], h = d[1], v = d[2], b = d[3], g = d[4], x = d[5], T = d[6], y = R1(e, d[7]);
    a = x, (a > n || y + v > n || p == 8 && b > v * 1032) && Pr(13), (!c || c({
      name: g,
      compression: p,
      mtime: h,
      attrs: T,
      size: v,
      originalSize: b
    })) && (p ? p == 8 ? r[g] = C1(e.subarray(y, y + v), { out: new Nr(b) }) : Pr(14, "unknown compression type " + p) : r[g] = bu(e, y, y + v));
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
function xr(e, t) {
  return e.getUint16(t, !0);
}
function ei(e, t) {
  return e.getUint32(t, !0);
}
function Z1(e, t = wu) {
  if (!(e instanceof Uint8Array)) throw new se("HMNG_BAD_ZIP", "The package is not a byte buffer.");
  if (e.length < 22) throw new se("HMNG_BAD_ZIP", "The file is too small to be an HMNG package.");
  if (e.length > t.maxPackageSize) throw new se("HMNG_TOO_LARGE", `The package is ${(e.length / 1048576).toFixed(1)} MB; the limit is ${Math.round(t.maxPackageSize / 1048576)} MB.`);
  const r = new DataView(e.buffer, e.byteOffset, e.byteLength), n = Math.max(0, e.length - 65557);
  let i = -1;
  for (let x = e.length - 22; x >= n; x--) if (r.getUint32(x, !0) === W1) {
    const T = xr(r, x + 20);
    if (x + 22 + T === e.length) {
      i = x;
      break;
    }
  }
  if (i < 0) throw new se("HMNG_BAD_ZIP", "The file is not a ZIP-compatible HMNG package.");
  const o = xr(r, i + 4), a = xr(r, i + 6), l = xr(r, i + 8), c = xr(r, i + 10), u = ei(r, i + 12), f = ei(r, i + 16);
  if (o !== 0 || a !== 0 || l !== c) throw new se("HMNG_BAD_ZIP", "Multi-disk archives are not supported.");
  if (c === 65535 || f === 4294967295 || u === 4294967295) throw new se("HMNG_BAD_ZIP", "ZIP64 archives are not supported. Rebuild the package without ZIP64.");
  if (c > t.maxEntries) throw new se("HMNG_TOO_LARGE", `The package has ${c} entries; the limit is ${t.maxEntries}.`);
  if (f + u > i) throw new se("HMNG_BAD_ZIP", "The ZIP central directory is outside the file.");
  const d = [], p = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set();
  let v = f, b = 0;
  const g = new TextDecoder("utf-8", { fatal: !0 });
  for (let x = 0; x < c; x++) {
    if (v + 46 > e.length || ei(r, v) !== U1) throw new se("HMNG_BAD_ZIP", "The ZIP central directory is damaged.");
    const T = xr(r, v + 8), y = xr(r, v + 10), S = ei(r, v + 16), _ = ei(r, v + 20), I = ei(r, v + 24), E = xr(r, v + 28), z = xr(r, v + 30), C = xr(r, v + 32), W = ei(r, v + 42);
    if (v + 46 + E + z + C > e.length) throw new se("HMNG_BAD_ZIP", "The ZIP central directory entry is truncated.");
    let G;
    try {
      G = g.decode(e.subarray(v + 46, v + 46 + E));
    } catch {
      throw new se("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (T & 1) throw new se("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${G}".`);
    if (y !== 0 && y !== 8) throw new se("HMNG_UNSUPPORTED_METHOD", `Unsupported compression method ${y} for "${G}".`);
    if (_ === 4294967295 || I === 4294967295 || W === 4294967295) throw new se("HMNG_BAD_ZIP", "ZIP64 entries are not supported.");
    if (k1(G, "archive entry path"), p.has(G)) throw new se("HMNG_DUPLICATE_ENTRY", `Duplicate archive entry: "${G}".`);
    const ie = G.toLowerCase();
    if (h.has(ie)) throw new se("HMNG_DUPLICATE_ENTRY", `Archive entries differ only by case: "${G}".`);
    if (p.add(G), h.add(ie), I > t.maxFileSize) throw new se("HMNG_TOO_LARGE", `Entry "${G}" is too large (${I} bytes).`);
    if (_ > e.length) throw new se("HMNG_BAD_ZIP", `Entry "${G}" has an invalid compressed size.`);
    if (y !== 0 && I > 0) {
      const Ce = I / Math.max(_, 1);
      if (Ce > t.maxRatio) throw new se("HMNG_TOO_LARGE", `Entry "${G}" exceeds the maximum compression ratio (${Math.round(Ce)}:1).`);
    }
    if (b += I, b > t.maxTotalSize) throw new se("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
    if (W + 30 > e.length || ei(r, W) !== q1) throw new se("HMNG_BAD_ZIP", `The local header for "${G}" is damaged.`);
    const re = xr(r, W + 6), U = xr(r, W + 8), _e = xr(r, W + 26), ue = xr(r, W + 28);
    if (re & 1) throw new se("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${G}".`);
    if (U !== y) throw new se("HMNG_BAD_ZIP", `Compression method mismatch for "${G}".`);
    if (W + 30 + _e + ue > e.length) throw new se("HMNG_BAD_ZIP", `The local header for "${G}" is truncated.`);
    let Ee;
    try {
      Ee = g.decode(e.subarray(W + 30, W + 30 + _e));
    } catch {
      throw new se("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (Ee !== G) throw new se("HMNG_BAD_ZIP", `Local and central entry names differ for "${G}".`);
    if (W + 30 + _e + ue + _ > e.length) throw new se("HMNG_BAD_ZIP", `Entry "${G}" data extends past the end of the file.`);
    d.push({
      name: G,
      flags: T,
      method: y,
      crc32: S,
      compressedSize: _,
      uncompressedSize: I,
      localHeaderOffset: W
    }), v += 46 + E + z + C;
  }
  return {
    entries: d,
    totalUncompressed: b
  };
}
function G1(e, t, r = wu) {
  let n;
  try {
    n = $1(e);
  } catch (o) {
    throw new se("HMNG_BAD_ZIP", `The package could not be decompressed: ${o instanceof Error ? o.message : String(o)}`);
  }
  if (Object.keys(n).length !== t.entries.length) throw new se("HMNG_BAD_ZIP", "The archive entry count changed while reading.");
  let i = 0;
  for (const o of t.entries) {
    const a = n[o.name];
    if (!(a instanceof Uint8Array)) throw new se("HMNG_BAD_ZIP", `Entry "${o.name}" is missing after extraction.`);
    if (a.byteLength !== o.uncompressedSize) throw new se("HMNG_BAD_ZIP", `Entry "${o.name}" has an unexpected size.`);
    if (i += a.byteLength, i > r.maxTotalSize) throw new se("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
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
async function Vi(e, t = {}) {
  const r = {
    ...wu,
    ...t.limits || {}
  }, n = Z1(e, r), i = n.entries.map((U) => U.name);
  if (i[0] !== "mimetype") throw new se("HMNG_BAD_MIMETYPE", 'The first archive entry must be "mimetype".');
  if (n.entries[0].method !== 0) throw new se("HMNG_BAD_MIMETYPE", 'The "mimetype" entry must be stored without compression.');
  for (const U of i) if (!V1.test(U)) throw new se("HMNG_UNKNOWN_ENTRY", `Unknown top-level entry in package: "${U}".`);
  if (!i.includes("hmng.json")) throw new se("HMNG_MISSING_ENTRY", 'The package is missing "hmng.json".');
  if (!i.includes("index/modules.json")) throw new se("HMNG_MISSING_ENTRY", 'The package is missing "index/modules.json".');
  if (!i.includes("integrity.json")) throw new se("HMNG_MISSING_ENTRY", 'The package is missing "integrity.json".');
  const o = G1(e, n, r), a = o.mimetype;
  if (rn(a) !== "application/x-hummingos-package") throw new se("HMNG_BAD_MIMETYPE", 'The "mimetype" entry does not match the HMNG media type.');
  const l = o["hmng.json"];
  if (l.byteLength > r.maxManifestSize) throw new se("HMNG_TOO_LARGE", "The manifest is larger than the allowed limit.");
  let c;
  try {
    c = JSON.parse(rn(l));
  } catch (U) {
    throw new se("HMNG_MANIFEST_INVALID", `"hmng.json" is not valid JSON: ${U instanceof Error ? U.message : String(U)}`);
  }
  if (!c || typeof c != "object" || Array.isArray(c)) throw new se("HMNG_MANIFEST_INVALID", "The manifest must be a JSON object.");
  const u = Number(c.formatVersion);
  if (Number.isFinite(u) && u > 1) throw new se("HMNG_UNSUPPORTED_VERSION", `Unsupported HMNG format version ${u}. This runtime supports version 1.`);
  const f = g1(c);
  if (!f.ok || !f.manifest) throw new se("HMNG_MANIFEST_INVALID", `The manifest is not valid: ${f.errors.join("; ")}`);
  const d = f.manifest;
  for (const U of ns(d.entry)) if (!o[U]) throw new se("HMNG_MISSING_ENTRY", `The entry file is missing: "${U}".`);
  if (d.icon && !o[d.icon]) throw new se("HMNG_MISSING_ENTRY", `The icon file is missing: "${d.icon}".`);
  const p = o["index/modules.json"];
  let h;
  try {
    h = JSON.parse(rn(p));
  } catch (U) {
    throw new se("HMNG_INDEX_INVALID", `"index/modules.json" is not valid JSON: ${U instanceof Error ? U.message : String(U)}`);
  }
  const v = m1.safeParse(h);
  if (!v.success) throw new se("HMNG_INDEX_INVALID", `The module index is not valid: ${v.error.issues.map((U) => U.message).join("; ")}`);
  const b = v.data;
  if (!K1(b.entry, d.entry)) throw new se("HMNG_INDEX_INVALID", "The module index entry does not match the manifest entry.");
  const g = /* @__PURE__ */ new Set();
  for (const U of b.modules) {
    if (g.has(U.id)) throw new se("HMNG_INDEX_INVALID", `Duplicate module id in the index: "${U.id}".`);
    if (g.add(U.id), !o[U.path]) throw new se("HMNG_INDEX_INVALID", `Index module file is missing: "${U.path}".`);
  }
  for (const U of b.assets) if (!o[U.path]) throw new se("HMNG_INDEX_INVALID", `Index asset file is missing: "${U.path}".`);
  const x = new Set(ns(b.entry));
  for (const U of ns(d.entry)) if (!x.has(U)) throw new se("HMNG_INDEX_INVALID", `The index does not list the entry file "${U}".`);
  const T = new Set(b.packages);
  for (const U of Object.keys(d.imports || {})) if (!T.has(U)) throw new se("HMNG_INDEX_INVALID", `The index packages list must include "${U}".`);
  const y = o["integrity.json"];
  let S;
  try {
    S = JSON.parse(rn(y));
  } catch (U) {
    throw new se("HMNG_INTEGRITY", `"integrity.json" is not valid JSON: ${U instanceof Error ? U.message : String(U)}`);
  }
  const _ = v1.safeParse(S);
  if (!_.success) throw new se("HMNG_INTEGRITY", "The integrity record is not valid.");
  const I = _.data, E = i.filter((U) => U !== "mimetype" && U !== "integrity.json" && !U.startsWith("META-INF/"));
  for (const U of E) {
    const _e = I.files[U];
    if (!_e) throw new se("HMNG_INTEGRITY", `No integrity record for "${U}".`);
    const ue = o[U];
    if (_e.size !== ue.byteLength) throw new se("HMNG_INTEGRITY", `Size mismatch for "${U}".`);
    if (await Xf(ue) !== _e.sha256) throw new se("HMNG_INTEGRITY", `Checksum mismatch for "${U}". The package is corrupted or was changed.`);
  }
  for (const U of Object.keys(I.files)) if (!E.includes(U)) throw new se("HMNG_INTEGRITY", `The integrity record lists an unexpected file "${U}".`);
  const z = await Xf(y), C = [];
  let W = !1, G = null, ie, re;
  if (d.signature) {
    W = !0;
    const U = d.signature.path || "META-INF/signature.json", _e = o[U];
    if (!_e) throw new se("HMNG_SIGNATURE_INVALID", `The signature file "${U}" is missing.`);
    let ue;
    try {
      ue = JSON.parse(rn(_e));
    } catch {
      throw new se("HMNG_SIGNATURE_INVALID", "The signature file is not valid JSON.");
    }
    if (ue.algorithm !== "Ed25519") throw new se("HMNG_SIGNATURE_INVALID", `Unsupported signature algorithm "${String(ue.algorithm)}".`);
    if (!ue.publicKey || !ue.signature) throw new se("HMNG_SIGNATURE_INVALID", "The signature record is incomplete.");
    if (ie = typeof ue.publisher == "string" ? ue.publisher : void 0, re = typeof ue.keyId == "string" ? ue.keyId : void 0, t.verifySignature !== !1) {
      const Ee = globalThis.crypto?.subtle;
      let Ce = null;
      try {
        if (!Ee) throw new Error("WebCrypto is not available.");
        const Fe = Is(ue.publicKey), $ = Is(ue.signature), we = await Ee.importKey("raw", Fe, { name: "Ed25519" }, !1, ["verify"]);
        Ce = await Ee.verify("Ed25519", we, $, y);
      } catch (Fe) {
        const $ = Fe instanceof Error ? Fe.message : String(Fe);
        if (/not supported|unsupported|NotSupported|unrecognized|invalid algorithm|unknown/i.test($) || !Ee)
          Ce = null, C.push("Ed25519 signature verification is not supported by this browser. The package is signed but its publisher could not be verified here.");
        else throw new se("HMNG_SIGNATURE_INVALID", `The package signature is not valid: ${$}`);
      }
      if (Ce === !1) throw new se("HMNG_SIGNATURE_INVALID", "The package signature is not valid.");
      G = Ce;
    }
  }
  return {
    manifest: d,
    files: o,
    moduleIndex: b,
    integrity: I,
    contentHash: z,
    signed: W,
    signatureValid: G,
    publisher: ie,
    keyId: re,
    warnings: C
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
  return /^image\//i.test(n) ? `data:${n};base64,${xa(r)}` : "";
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
    const t = await Vi(e), r = t.manifest, n = this.registry.find(r.id) || null, i = new Set(n?.source === "installed" ? n.grantedPermissions || [] : []), o = n ? r.permissions.filter((a) => !i.has(a)) : [];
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
    if (!(e instanceof Uint8Array)) throw new se("HMNG_BAD_REQUEST", "The package data is missing.");
    if (!this.storage) throw new se("HMNG_INSTALL_FAILED", "Application storage is not available.");
    const r = await Vi(e), n = r.manifest;
    if (Op.has(n.id)) throw new se("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const i = this.registry.find(n.id) || null;
    if (i && i.source === "builtin") throw new se("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const o = n.permissions, a = t.permissions ? o.filter((f) => t.permissions.includes(f)) : i?.grantedPermissions ? o.filter((f) => i.grantedPermissions.includes(f)) : o, l = n.icon ? id(n.icon, r.files) : "", c = this.recordFromManifest(n, l, e.byteLength, a, i, r.signed && r.signatureValid === !0, r.publisher), u = {
      ...c,
      status: "installing"
    };
    i || await this.registry.saveInstalled(u);
    try {
      await this.storage.appWritePackage(n.id, e);
    } catch (f) {
      throw i || await this.registry.removeInstalled(n.id), new se("HMNG_INSTALL_FAILED", "The application package could not be saved: " + (f instanceof Error ? f.message : String(f)));
    }
    return await this.registry.saveInstalled(c), i && await this.storage.setSystemMetadata?.("appUpdated:" + n.id, Date.now()), c;
  }
  async installHtml(e, t = {}) {
    const r = String(e.name || "").trim().slice(0, 60);
    if (!r) throw new Error("Enter an app name first.");
    const n = ex(e.files || {});
    e.html && !n["index.html"] && (n["index.html"] = e.html);
    const i = e.entry && n[e.entry] ? e.entry : n["index.html"] ? "index.html" : Object.keys(n).find((p) => /\.html?$/i.test(p));
    if (!i || !n[i]) throw new Error("An HTML application needs an index.html file.");
    const o = e.id ? this.registry.find(e.id) : null, a = new Set(this.registry.getAll().map((p) => p.id)), l = e.id && /^(custom-[a-z0-9-]+|[a-z0-9][a-z0-9-]*(?:\.[a-z0-9][a-z0-9-]*)+)$/i.test(e.id) ? e.id : "custom-" + (r.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app");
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
          const i = new Uint8Array(await n.arrayBuffer()), o = await Vi(i), a = (r.grantedPermissions || []).filter((c) => o.manifest.permissions.includes(c)), l = this.recordFromManifest(o.manifest, r.icon || "", i.byteLength, a, r, o.signed && o.signatureValid === !0, o.publisher);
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
var rx = class {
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
                                                                      ..`, ad = "hummingos.terminal.fs.v1", ir = "/home/hummingbird", is = ir + "/Workspace", gn = [
  "/",
  "/home",
  ir,
  is,
  ir + "/Downloads",
  ir + "/Documents",
  ir + "/Desktop",
  ir + "/Pictures",
  ir + "/Music",
  ir + "/Videos",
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
function ox() {
  return ld += 1, ld;
}
function ax() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function cd(e, t) {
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
  home = ir;
  workspace = is;
  baseDirs = gn;
  commandNames = sd;
  startedAt = Date.now();
  vfs;
  environment;
  cwdPath = ir;
  previousCwd = ir;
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
      HOME: ir,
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
    return gn.includes(e) ? !0 : this.useSharedStorage() ? this.storageIndex.get(e) === "dir" || this.storageSynced === !1 && this.vfs.directories.includes(e) : this.vfs.directories.includes(e);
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
    t === "~" ? t = ir : t.startsWith("~/") && (t = ir + t.slice(1)), t = t.split("$HOME").join(ir).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
      for (const n of gn) this.parentPath(n) === e && t.set(this.baseName(n) + "/", "directory");
      for (const [n, i] of this.storageIndex)
        this.parentPath(n) === e && t.set(this.baseName(n) + (i === "dir" ? "/" : ""), i === "dir" ? "directory" : "file");
    } else
      for (const n of [...gn, ...this.vfs.directories]) this.parentPath(n) === e && t.set(this.baseName(n) + "/", "directory");
    if (!r)
      for (const n of Object.keys(this.vfs.files)) this.parentPath(n) === e && t.set(this.baseName(n), "file");
    if (e === "/home/hummingbird/Workspace") for (const n of this.api.getFiles()) t.set(n.name, "file");
    return [...t].sort((n, i) => n[1] === i[1] ? n[0].localeCompare(i[0]) : n[1] === "directory" ? -1 : 1).map((n) => n[0]);
  }
  tokenize(e) {
    return (e.match(/"[^"]*"|'[^']*'|>>|>|[^\s]+/g) || []).map((t) => {
      let r = t;
      return (r.startsWith('"') && r.endsWith('"') || r.startsWith("'") && r.endsWith("'")) && (r = r.slice(1, -1)), r.split("$HOME").join(ir).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
    if (!gn.includes(e) && e !== "/") {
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
        const p = this.directoryEntries(u);
        p.forEach((h, v) => {
          const b = v === p.length - 1, g = h.endsWith("/");
          l.push(f + (b ? "└── " : "├── ") + h), g && c(this.resolvePath(u === "/" ? "/" + h.slice(0, -1) : u + "/" + h.slice(0, -1)), f + (b ? "    " : "│   "), d + 1);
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
        for (const p of this.directoryEntries(d)) {
          const h = p.endsWith("/"), v = p.replace(/\/$/, ""), b = this.resolvePath(d === "/" ? "/" + v : d + "/" + v);
          (c === "*" || v.includes(c.replace(/\*/g, ""))) && u.push(b), h && f(b);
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
      for (let p = 1; p <= f; p++)
        d += String(p).padStart(2, " ") + " ", (u + p) % 7 === 0 && (d += `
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
      const a = typeof navigator < "u" ? navigator : {}, l = String(a.userAgent || ""), c = /Edg\//.test(l) ? "Microsoft Edge" : /Firefox\//.test(l) ? "Firefox" : /Chrome\//.test(l) ? "Chromium" : /Safari\//.test(l) ? "Safari" : "Unknown browser", u = typeof screen < "u", f = ((u ? screen.width : void 0) || "unknown") + " × " + ((u ? screen.height : void 0) || "unknown") + " CSS px", d = a.hardwareConcurrency ? a.hardwareConcurrency + " logical threads" : "not exposed", p = a.deviceMemory ? a.deviceMemory + " GiB reported" : "not exposed", h = Math.max(0, Math.floor((Date.now() - this.startedAt) / 1e3)), v = h < 60 ? h + " seconds" : Math.floor(h / 60) + "m " + h % 60 + "s", b = [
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
        "Memory: " + p,
        "Desktop: HummingOS window manager",
        "Theme: " + this.api.getTheme(),
        "Storage: OPFS + IndexedDB",
        "Filesystem: Virtual shell + Workspace",
        "Workspace: " + is,
        "Applications: " + this.api.apps.length + " available",
        "Session: " + v,
        "Mode: JavaScript userspace"
      ], g = ix.split(`
`);
      for (; g.length && !g[0].trim(); ) g.shift();
      for (let T = 0; T < g.length; T++) g[T] = g[T].replace(/\s+$/, "");
      const x = Math.max(...g.map((T) => T.length)) + 4;
      return Array.from({ length: Math.max(g.length, b.length) }, (T, y) => (g[y] || "").padEnd(x) + (b[y] || "")).join(`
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
    const e = this.useSharedStorage(), t = new Set(gn);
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
    const e = /* @__PURE__ */ new Set([ir, "/tmp"]);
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
function cx(e) {
  return new lx(e);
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
]), fx = /* @__PURE__ */ new Set([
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
]), dx = /* @__PURE__ */ new Set([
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
]), hx = /* @__PURE__ */ new Set([
  "mp4",
  "webm",
  "mkv",
  "mov",
  "avi",
  "m4v",
  "ogv",
  "mpg",
  "mpeg"
]), px = /* @__PURE__ */ new Set([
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
function Oa(e) {
  const t = ku(e).toLowerCase();
  if (!t || t.startsWith(".") && t.indexOf(".", 1) === -1) return "";
  const r = t.lastIndexOf(".");
  return r > 0 ? t.slice(r + 1) : "";
}
function Qi(e) {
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
  ].includes(t.slice(1)) || wx.has(t) || t.startsWith("readme.") || t.startsWith("license.") || t.startsWith("changelog.") ? !0 : Cp.has(Oa(t)) : !1;
}
function yx(e) {
  return Dp.has(Oa(e));
}
function xu(e, t = "file") {
  if (t === "dir") return "folder";
  const r = Oa(e);
  if (bx.has(r)) return "app";
  if (Dp.has(r)) return "image";
  if (dx.has(r)) return "audio";
  if (hx.has(r)) return "video";
  if (px.has(r)) return r === "hmng" ? "app" : "archive";
  if (r === "pdf") return "pdf";
  if (mx.has(r)) return "sheet";
  if (vx.has(r)) return "presentation";
  if (fx.has(r)) return "config";
  if (ux.has(r)) return "code";
  if (gx.has(r)) return "font";
  if (Cp.has(r)) return "text";
  const n = ku(e).toLowerCase();
  return n === "makefile" || n === "dockerfile" || n.endsWith(".txt") ? "text" : "file";
}
function $i(e, t = "file") {
  const r = xu(e, t);
  return "./assets/apps/Files/img/" + (_x[r] || "unknown.png");
}
function kx(e, t = "file") {
  if (t === "dir") return "Folder";
  const r = Oa(e);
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
  }[Oa(e)] || (Qi(e) ? "text/plain" : "application/octet-stream");
}
function Sc(e) {
  const t = Number(e) || 0;
  return t ? t < 1024 ? t + " B" : t < 1048576 ? (t / 1024).toFixed(1) + " KB" : t < 1073741824 ? (t / 1073741824 * 1024).toFixed(1) + " MB" : (t / 1073741824).toFixed(2) + " GB" : "";
}
var At = "/home/hummingbird", Os = At + "/Workspace", Lp = "hummingos.terminal.fs.v1", Rp = "hummingos.files.trash.v1", Fp = "hummingos.files.recent.v1", xx = /* @__PURE__ */ new Set([
  ".keep",
  ".DS_Store",
  "Thumbs.db"
]), Hp = new Set(gn.map((e) => ft(e))), $l = /* @__PURE__ */ new WeakMap();
function ft(e) {
  const t = [];
  for (const r of String(e ?? "").replace(/\\/g, "/").split("/"))
    !r || r === "." || (r === ".." ? t.pop() : t.push(r));
  return "/" + t.join("/");
}
function Ps(e, t) {
  return ft(e + "/" + t);
}
function _i(e) {
  const t = ft(e);
  if (t === "/") return "/";
  const r = t.lastIndexOf("/");
  return r <= 0 ? "/" : t.slice(0, r);
}
function zr(e) {
  const t = ft(e);
  return t === "/" ? "/" : t.slice(t.lastIndexOf("/") + 1);
}
function cn(e) {
  return e.storage;
}
function yi(e) {
  return !!(e && typeof e.vfsList == "function" && (typeof e.vfsWriteBlob == "function" || typeof e.vfsWriteText == "function"));
}
function sn(e) {
  const t = e.readLocal(Lp, {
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
function Pa(e, t) {
  e.writeLocal(Lp, {
    directories: t.directories,
    files: t.files,
    history: t.history
  });
}
function Sx(e) {
  return Array.from(/* @__PURE__ */ new Set([...gn.map(ft), ...e.directories.map(ft)]));
}
function fa(e) {
  if (e === "/home/Workspace" || e.startsWith("/home/Workspace/") || e === "/system" || e.startsWith("/system/")) return !0;
  const t = zr(e);
  return xx.has(t);
}
function Su(e) {
  return _i(e) === Os;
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
  const t = cn(e);
  if (!yi(t)) return;
  const r = sn(e), n = Object.keys(r.files);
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
    if (Su(c)) {
      const p = zr(c);
      if (!p || p === "/") {
        o.add(c);
        continue;
      }
      if (e.files.find((h) => h.name === p)) {
        o.add(c);
        continue;
      }
      try {
        await e.createWorkspaceFile(p, u), o.add(c);
      } catch {
      }
      continue;
    }
    const f = Qi(c), d = u.startsWith("data:") ? Ax(u) : null;
    if (!f && !d && typeof t.vfsReadBlob == "function") try {
      const p = await t.vfsReadBlob(c);
      if (p && p.size > 0) {
        o.add(c);
        continue;
      }
    } catch {
    }
    try {
      const p = d?.type || kt(c) || (f ? "text/plain" : "application/octet-stream"), h = d || new Blob([u], { type: f ? "text/plain" : p });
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
function Ei(e) {
  const t = $l.get(e);
  if (t) return t;
  const r = Promise.resolve().then(() => Ix(e)).catch((n) => {
    console.warn("[HummingOS] File storage migration failed", n), $l.delete(e);
  });
  return $l.set(e, r), r;
}
async function Tx(e, t) {
  const r = cn(e);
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
async function jp(e, t) {
  await Ei(e);
  const r = ft(t), n = /* @__PURE__ */ new Map(), i = cn(e), o = yi(i), a = sn(e), l = (f, d, p) => {
    const h = ft(f);
    h === r || _i(h) !== r || fa(h) || n.has(h) || n.set(h, {
      key: d + ":dir:" + h,
      name: zr(h),
      kind: "dir",
      path: h,
      source: d,
      backend: p
    });
  }, c = (f) => {
    const d = ft(f.path);
    _i(d) !== r || fa(d) || n.set(d, {
      ...f,
      path: d
    });
  }, u = o ? i.opfsAvailable ? "opfs" : "indexeddb" : "shared";
  for (const f of gn.map(ft)) l(f, "vfs", u);
  if (o) for (const f of await Tx(e, r))
    fa(f.path) || (f.kind === "dir" ? l(f.path, "vfs", f.backend || u) : c({
      key: "vfs:file:" + f.path,
      name: zr(f.path),
      kind: "file",
      path: f.path,
      source: "vfs",
      backend: f.backend || u,
      size: f.size || 0,
      updated: f.updated || 0,
      mime: kt(f.path)
    }));
  else {
    for (const f of a.directories) l(f, "terminal", "terminal");
    for (const [f, d] of Object.entries(a.files)) c({
      key: "terminal:file:" + f,
      name: zr(f),
      kind: "file",
      path: f,
      source: "terminal",
      backend: "terminal",
      size: new Blob([d]).size,
      updated: 0,
      mime: kt(f)
    });
  }
  if (r === "/home/hummingbird/Workspace") for (const f of e.files) c(Au(Ps(r, f.name), f, i));
  else if (o) {
    for (const [f, d] of Object.entries(a.files))
      n.has(f) || c({
        key: "terminal:file:" + f,
        name: zr(f),
        kind: "file",
        path: f,
        source: "terminal",
        backend: "terminal",
        size: new Blob([d]).size,
        updated: 0,
        mime: kt(f)
      });
    for (const f of a.directories) l(f, "terminal", "terminal");
  }
  return [...n.values()].sort((f, d) => f.kind !== d.kind ? f.kind === "dir" ? -1 : 1 : f.name.localeCompare(d.name, void 0, { sensitivity: "base" }));
}
async function So(e, t) {
  const r = cn(e);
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
    const o = sn(e);
    if (Object.prototype.hasOwnProperty.call(o.files, t.path)) return o.files[t.path];
    throw i;
  }
  const n = sn(e);
  if (Object.prototype.hasOwnProperty.call(n.files, t.path)) return n.files[t.path];
  if (t.path === "/home/hummingbird/Workspace") return "";
  throw new Error("File not found: " + t.path);
}
async function Ms(e, t) {
  const r = cn(e);
  if (t.source === "workspace" && t.workspaceId) {
    const i = e.files.find((a) => a.id === t.workspaceId);
    if (r?.readFile) try {
      const a = await r.readFile(t.workspaceId);
      if (a instanceof Blob) return a;
      if (typeof a == "string") return new Blob([a], { type: t.mime || kt(t.name) });
    } catch {
    }
    if (typeof i?.content == "string") return new Blob([i.content], { type: t.mime || kt(t.name) });
    const o = await So(e, t);
    return new Blob([o], { type: t.mime || kt(t.name) });
  }
  if (r?.vfsReadBlob) try {
    return await r.vfsReadBlob(t.path);
  } catch (i) {
    const o = sn(e);
    if (Object.prototype.hasOwnProperty.call(o.files, t.path)) return new Blob([o.files[t.path]], { type: t.mime || kt(t.name) });
    throw i;
  }
  const n = sn(e);
  if (Object.prototype.hasOwnProperty.call(n.files, t.path)) return new Blob([n.files[t.path]], { type: t.mime || kt(t.name) });
  throw new Error("File not found: " + t.path);
}
function tl(e, t, r = !1) {
  const n = sn(e);
  let i = !1;
  if (Object.prototype.hasOwnProperty.call(n.files, t) && (delete n.files[t], i = !0), r) {
    for (const a of Object.keys(n.files)) a.startsWith(t + "/") && (delete n.files[a], i = !0);
    const o = n.directories.filter((a) => a !== t && !a.startsWith(t + "/"));
    o.length !== n.directories.length && (n.directories = o, i = !0);
  }
  i && Pa(e, n);
}
async function eo(e, t, r) {
  await Ei(e);
  const n = ft(t.path), i = cn(e);
  if (t.source === "workspace" || t.workspaceId || Su(n)) {
    const a = t.workspaceId ? e.files.find((l) => l.id === t.workspaceId) : e.files.find((l) => l.name === zr(n));
    return a ? await e.saveWorkspaceFile({
      id: a.id,
      name: a.name || zr(n),
      content: r,
      mime: t.mime || a.mime || kt(n)
    }) : await e.createWorkspaceFile(zr(n), r), e.systemFilesChanged(), { backend: i?.opfsAvailable ? "opfs" : "indexeddb" };
  }
  if (yi(i)) {
    const a = t.mime || kt(n) || "text/plain";
    let l;
    return typeof i.vfsWriteBlob == "function" ? l = await i.vfsWriteBlob(n, new Blob([r], { type: a })) : typeof i.vfsWriteText == "function" && (l = await i.vfsWriteText(n, r)), tl(e, n), e.systemFilesChanged(), { backend: String(l?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  const o = sn(e);
  return o.files[n] = r, Pa(e, o), e.systemFilesChanged(), { backend: "terminal" };
}
async function Bp(e, t, r) {
  await Ei(e);
  const n = ft(t), i = cn(e);
  if (yi(i) && typeof i.vfsWriteBlob == "function") {
    const o = await i.vfsWriteBlob(n, r);
    return tl(e, n), e.systemFilesChanged(), { backend: String(o?.backend || (i.opfsAvailable ? "opfs" : "indexeddb")) };
  }
  if (yi(i) && typeof i.vfsWriteText == "function" && (r.type.startsWith("text/") || Qi(n))) return eo(e, {
    path: n,
    mime: r.type || kt(n)
  }, await r.text());
  if (typeof i?.vfsWriteText == "function" && (r.type.startsWith("text/") || Qi(n))) return eo(e, {
    path: n,
    mime: r.type || kt(n)
  }, await r.text());
  throw new Error("File storage is not available.");
}
async function $p(e, t, r = "") {
  await Ei(e);
  const n = ft(t);
  if (_i(n) === "/home/hummingbird/Workspace") {
    const o = await e.createWorkspaceFile(zr(n), r);
    return e.systemFilesChanged(), Au(n, o, cn(e));
  }
  const i = await eo(e, { path: n }, r);
  return {
    key: (i.backend === "terminal" ? "terminal" : "vfs") + ":file:" + n,
    name: zr(n),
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
  await Ei(e);
  const r = ft(t);
  if (r === "/" || r === "/home/hummingbird") throw new Error("A folder name is required.");
  const n = cn(e);
  if (yi(n) && typeof n.vfsMakeDir == "function") {
    await n.vfsMakeDir(r), tl(e, r, !0), e.systemFilesChanged();
    return;
  }
  const i = sn(e), o = Sx(i), a = [];
  let l = r;
  for (; l !== "/" && !o.includes(l); )
    a.unshift(l), l = _i(l);
  for (const c of a) i.directories.includes(c) || i.directories.push(c);
  Pa(e, i), e.systemFilesChanged();
}
async function Wp(e, t) {
  await Ei(e);
  const r = ft(t.path);
  if (t.source === "workspace" && t.workspaceId) {
    await e.deleteWorkspaceFile(t.workspaceId), e.systemFilesChanged();
    return;
  }
  if (t.kind === "dir" && Hp.has(r)) throw new Error("System folders cannot be deleted.");
  const n = cn(e);
  if (yi(n) && typeof n.vfsDelete == "function") {
    await n.vfsDelete(r), tl(e, r, t.kind === "dir"), e.systemFilesChanged();
    return;
  }
  const i = sn(e);
  if (t.kind === "dir") {
    if (gn.map(ft).includes(r)) throw new Error("System folders cannot be deleted.");
    i.directories = i.directories.filter((o) => o !== r && !o.startsWith(r + "/"));
    for (const o of Object.keys(i.files)) o.startsWith(r + "/") && delete i.files[o];
  } else delete i.files[r];
  Pa(e, i), e.systemFilesChanged();
}
function Sa(e) {
  const t = e.readLocal(Rp, []);
  return Array.isArray(t) ? t.filter((r) => !!(r && typeof r == "object" && typeof r.originalPath == "string" && typeof r.content == "string")) : [];
}
function Iu(e, t) {
  e.writeLocal(Rp, t);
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
  const r = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8), n = Qi(t.name) || t.source === "workspace" || !!t.mime?.startsWith("text/");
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
      content: Ox(new Uint8Array(await o.arrayBuffer())),
      deletedAt: Date.now()
    };
  }
  return Iu(e, [i, ...Sa(e)]), await Wp(e, t), !0;
}
async function Nx(e, t) {
  if (t.encoding === "base64") await Bp(e, t.originalPath, Px(t.content, t.mime || kt(t.name)));
  else if (Su(ft(t.originalPath))) {
    const r = e.files.find((n) => n.name === t.name);
    r ? await e.saveWorkspaceFile({
      id: r.id,
      name: r.name,
      content: t.content,
      mime: t.mime || kt(t.name)
    }) : await e.createWorkspaceFile(t.name, t.content), e.systemFilesChanged();
  } else await eo(e, { path: t.originalPath }, t.content);
  Iu(e, Sa(e).filter((r) => r.id !== t.id));
}
async function zx(e, t) {
  Iu(e, Sa(e).filter((r) => r.id !== t.id));
}
function Ac(e) {
  const t = e.readLocal(Fp, []);
  return Array.isArray(t) ? t.filter((r) => typeof r == "string").map(ft) : [];
}
function Cx(e, t) {
  const r = ft(t), n = [r, ...Ac(e).filter((i) => i !== r)].slice(0, 16);
  e.writeLocal(Fp, n);
}
async function Dx(e, t = 100) {
  await Ei(e);
  const r = /* @__PURE__ */ new Map(), n = cn(e);
  if (yi(n) && n.vfsList) {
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
        const f = ft(u.path || (a === "/" ? u.name : a + "/" + u.name));
        fa(f) || (u.kind === "dir" ? await o(f, l + 1) : r.has(f) || r.set(f, {
          key: "vfs:file:" + f,
          name: zr(f),
          kind: "file",
          path: f,
          source: "vfs",
          backend: u.backend || "opfs",
          size: u.size || 0,
          updated: u.updated || 0,
          mime: kt(f)
        }));
      }
    };
    await o("/", 0);
  }
  for (const o of e.files) {
    const a = Ps(Os, o.name);
    r.set(a, Au(a, o, n));
  }
  const i = sn(e);
  for (const [o, a] of Object.entries(i.files))
    r.has(o) || fa(o) || r.set(o, {
      key: "terminal:file:" + o,
      name: zr(o),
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
function Lx(e) {
  return e.kind === "file" && (e.source === "workspace" || Qi(e.name) || !!e.mime?.startsWith("text/"));
}
function hn(e) {
  return e.kind === "file" && yx(e.name);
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
], Rx = {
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
}, Bx = "hummingos.terminal.fs.v1", $x = "/home/hummingbird/Desktop";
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
  ].includes(c)) ? t.appCornerRadius : Math.max(0, Math.min(24, c)) : t.appCornerRadius, f = Number(e.appIconRadius), d = Number.isFinite(f) ? e.appIconRevision !== 2 && Math.round(f) === 22 ? 12 : Math.max(0, Math.min(50, Math.round(f))) : t.appIconRadius, p = Number(e.appIconSize), h = Number.isFinite(p) ? Math.max(24, Math.min(64, Math.round(p))) : t.appIconSize;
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
  return da.find((t) => t.id === e) || da.find((t) => t.id === Rx[e]) || da[0];
}
function qp(e) {
  const t = rl(e);
  return t.file ? `./assets/wallpapers/${t.file}` : "";
}
function Ux(e) {
  const t = rl(e);
  return t.file ? `url("${qp(t.id)}")` : "linear-gradient(160deg,#07101c,#020711 72%)";
}
function ti(e) {
  return e && typeof e == "object" && "message" in e ? String(e.message || "Unknown error") : String(e);
}
function fd(e) {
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
  #r = /* @__PURE__ */ B($e(Ic()));
  get prefs() {
    return s(this.#r);
  }
  set prefs(e) {
    w(this.#r, e, !0);
  }
  #e = /* @__PURE__ */ B($e(_u.slice()));
  get apps() {
    return s(this.#e);
  }
  set apps(e) {
    w(this.#e, e, !0);
  }
  #a = /* @__PURE__ */ B($e([]));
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
  #h = /* @__PURE__ */ B($e([]));
  get windows() {
    return s(this.#h);
  }
  set windows(e) {
    w(this.#h, e, !0);
  }
  #f = /* @__PURE__ */ B(null);
  get focusedId() {
    return s(this.#f);
  }
  set focusedId(e) {
    w(this.#f, e, !0);
  }
  #b = /* @__PURE__ */ B($e([]));
  get files() {
    return s(this.#b);
  }
  set files(e) {
    w(this.#b, e, !0);
  }
  #d = /* @__PURE__ */ B($e({}));
  get iconPositions() {
    return s(this.#d);
  }
  set iconPositions(e) {
    w(this.#d, e, !0);
  }
  #m = /* @__PURE__ */ B($e([]));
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
  #p = /* @__PURE__ */ B(0);
  get systemFilesVersion() {
    return s(this.#p);
  }
  set systemFilesVersion(e) {
    w(this.#p, e, !0);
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
  #T = /* @__PURE__ */ B($e({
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
  #k = /* @__PURE__ */ B($e({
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
  #g = /* @__PURE__ */ B($e([]));
  get notifications() {
    return s(this.#g);
  }
  set notifications(e) {
    w(this.#g, e, !0);
  }
  #O = /* @__PURE__ */ B($e({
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
  #P = /* @__PURE__ */ B($e({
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
      }, this.startupLock = !1)), this.storage?.opfsAvailable === !1 && console.info("[HummingOS] OPFS is not available. Application packages use IndexedDB storage."), this.startAutoLock(), await Ei(this), await this.refreshDesktopItems(), this.ready = !0;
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
    const e = ++this.desktopRefreshSerial, t = await jp(this, $x);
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
        this.showToast("Could not install " + e.name + ": " + ti(i), "error");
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
      const f = [...this.prefs.desktopAppIds], d = f.indexOf(e), p = d + r;
      if (d < 0 || p < 0 || p >= f.length) return;
      [f[d], f[p]] = [f[p], f[d]], this.prefs.desktopAppIds = f;
      const h = this.iconPositions[f[d]], v = this.iconPositions[f[p]];
      h && v && (this.iconPositions = {
        ...this.iconPositions,
        [f[d]]: {
          x: v.x,
          y: v.y
        },
        [f[p]]: {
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
    const i = this.viewportWidth, o = this.viewportHeight, a = Math.max(300, i - 28), l = Math.max(220, o - 100), c = Math.min(n.window.width || 760, a), u = Math.min(n.window.height || 540, l), f = this.windows.length % 5 * 14, d = Math.max(44, Math.min(o - u - 65, (o - u - 44) / 2 + 34 + f)), p = {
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
      this.lock.error = ti(a);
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
      return this.showToast("Could not import HTML app: " + ti(r), "error"), null;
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
      const n = ti(r);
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
        const r = ti(t);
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
      this.showToast(ti(r), "error");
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
        this.showToast(ti(r), "error");
      }
  }
  async verifyPackage(e) {
    try {
      const t = await Vi(e);
      return {
        ok: !0,
        message: t.manifest.name + " " + t.manifest.version + " is a valid HMNG package."
      };
    } catch (t) {
      return {
        ok: !1,
        message: ti(t)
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
      return localStorage.setItem(e, JSON.stringify(t)), e === Bx && this.refreshDesktopItems(), !0;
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
function Go(e) {
  return e ? Eu.get(e) : void 0;
}
var Vx = /* @__PURE__ */ H('<header class="os-topbar"><div class="os-top-left"><div class="os-brand"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/><span>HummingOS</span></div> <button class="os-top-button">Activities</button> <span class="os-top-separator"></span> <span class="os-workspace-label">Desktop</span></div> <div class="os-top-right"><button class="os-top-button os-status"><span>◖◗</span> <span> </span></button> <button class="os-clock" aria-label="Quick settings and clock"><strong> </strong> <small> </small></button></div></header>');
function Kx(e, t) {
  xt(t, !0);
  var r = Vx(), n = A(r), i = m(A(n), 2);
  Ir(4), k(n);
  var o = m(n, 2), a = A(o), l = m(A(a), 2), c = D(l, !0);
  k(a);
  var u = m(a, 2), f = A(u), d = D(f, !0), p = m(f, 2), h = D(p, !0);
  k(u), k(o), k(r), Z(() => {
    L(c, t.controller.networkInfo.protocol), L(d, t.controller.clock.time), L(h, t.controller.clock.date);
  }), M("click", i, () => t.controller.toggleLauncher()), M("click", a, () => t.controller.requestSignIn()), M("click", u, () => t.controller.toggleQuick()), N(e, r), St();
}
Ut(["click"]);
var Jx = /* @__PURE__ */ H('<header class="os-island-topbar" role="toolbar" aria-label="Top bar"><button type="button" class="os-island-brand" aria-label="About HummingOS" title="About HummingOS" data-about-toggle=""><img src="./assets/humming.png" alt=""/> <span>HummingOS</span></button> <button type="button" class="os-island-search" aria-label="Search apps" title="Search apps" data-island-search=""><svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="7" r="4.4"></circle><path d="M10.4 10.4L14 14" stroke-linecap="round"></path></svg></button> <span class="os-task-separator"></span> <div class="os-island-spacer"></div> <button type="button" class="os-island-theme" title="Switch theme" aria-label="Switch theme" data-island-theme=""> </button> <button type="button" class="os-island-date" title="Show date" aria-label="Show date" data-island-date=""> </button> <button type="button" class="os-island-clock" title="Quick settings and clock" aria-label="Quick settings and clock" data-island-clock=""><strong> </strong></button></header>');
function Yx(e, t) {
  xt(t, !0);
  const r = /* @__PURE__ */ ge(() => Tu.find((h) => h.id === t.controller.prefs.theme)?.label || t.controller.prefs.theme);
  var n = Jx(), i = A(n), o = m(i, 2), a = m(o, 6), l = D(a, !0), c = m(a, 2), u = D(c, !0), f = m(c, 2), d = A(f), p = D(d, !0);
  k(f), k(n), Z(() => {
    L(l, s(r)), L(u, t.controller.clock.date), L(p, t.controller.clock.time);
  }), M("click", i, () => t.controller.openAbout()), M("click", o, () => t.controller.toggleLauncher(!0)), M("click", a, () => t.controller.toggleTheme()), M("click", c, () => t.controller.toggleDate()), M("click", f, () => t.controller.toggleQuick()), N(e, n), St();
}
Ut(["click"]);
var Xx = /* @__PURE__ */ H('<img class="os-app-icon-img" alt="" draggable="false"/>');
function xn(e, t) {
  xt(t, !0);
  let r = Vn(t, "hummingbird", 3, !1), n = /* @__PURE__ */ B(!1), i = /* @__PURE__ */ B(!1);
  const o = /* @__PURE__ */ ge(() => (r() && !s(n) ? Es(t.app, !0) : "") || Es(t.app, !1) || Np(t.app));
  Gt(() => {
    r() || w(n, !1);
  }), Gt(() => {
    s(o), w(i, !1);
  });
  function a() {
    if (r() && !s(n)) {
      w(n, !0);
      return;
    }
    w(i, !0);
  }
  var l = qr(), c = It(l), u = (f) => {
    var d = Xx();
    Z(() => J(d, "src", s(o))), Qt("error", d, a), po(d), N(f, d);
  };
  oe(c, (f) => {
    s(o) && !s(i) && f(u);
  }), N(e, l), St();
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
function Ki(e, t, r = 70, n = 76) {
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
    t === "right" ? (f = r.width - 14 - n - Math.floor(u / a) * 78, d = 14 + u % a * 84) : t === "left" ? (f = 14 + Math.floor(u / a) * 78, d = 14 + u % a * 84) : (f = 14 + u % o * 78, d = 14 + Math.floor(u / o) * 84), l[c] = Ki(f, d, n, i);
  }), l;
}
function Qx(e, t) {
  const r = {}, n = [], i = [];
  for (const d of e) {
    const p = t?.[d];
    if (p && Number.isFinite(Number(p.x)) && Number.isFinite(Number(p.y))) {
      const h = Ki(Number(p.x), Number(p.y));
      r[d] = h, n.push(h);
    } else i.push(d);
  }
  if (!Object.keys(r).length) return Zp(e, "left");
  if (!i.length) return r;
  const o = nl(), a = 78, l = 84, c = Math.max(1, Math.floor((o.width - 28 + 8) / a)), u = Math.max(1, Math.floor((o.height - 28 + 8) / l)), f = (d, p) => n.some((h) => Math.abs(h.x - d) < 70 * 0.7 && Math.abs(h.y - p) < 76 * 0.7);
  for (const d of i) {
    let p = null;
    for (let b = 0; b < 3 && !p; b++) for (let g = 0; g < c * u; g++) {
      let x = 0, T = 0;
      b === 0 ? (x = Math.floor(g / u), T = g % u) : b === 1 ? (T = Math.floor(g / c), x = g % c) : (x = (Math.floor(g / u) + 1) % c, T = g % u);
      const y = 14 + x * a, S = 14 + T * l;
      if (!(y + 70 > o.width || S + 76 > o.height) && !f(y, S)) {
        p = {
          x: y,
          y: S
        };
        break;
      }
    }
    const h = p || Ki(14 + c * a, 14), v = Ki(h.x, h.y);
    r[d] = v, n.push(v);
  }
  return r;
}
var eS = /* @__PURE__ */ H('<button><span class="os-app-icon"><!></span> <small> </small></button>'), tS = /* @__PURE__ */ H('<img class="os-desktop-file-image" alt="" draggable="false"/>'), rS = /* @__PURE__ */ H('<button><span class="os-app-icon os-desktop-vfs-icon"><!></span> <small> </small></button>'), nS = /* @__PURE__ */ H('<div class="os-desktop-icons"><!> <!></div>');
function iS(e, t) {
  xt(t, !0);
  const r = /* @__PURE__ */ ge(() => t.controller.desktopIconIds);
  let n = /* @__PURE__ */ B(null), i = /* @__PURE__ */ B($e({})), o = /* @__PURE__ */ B(null), a = null, l = null, c;
  function u(S, _) {
    return s(r).every((I) => S[I] && _[I] && S[I].x === _[I].x && S[I].y === _[I].y);
  }
  Gt(() => {
    const S = Qx(s(r), t.controller.iconPositions);
    u(S, Si(() => s(i))) || w(i, S, !0);
  }), Gt(() => {
    t.controller.prefs.zoomLevel, requestAnimationFrame(() => {
      s(o) || g();
    });
  });
  function f(S) {
    w(i, S, !0), t.controller.saveIconPositions(S);
  }
  function d(S, _) {
    if (S.button !== 0) return;
    S.stopPropagation();
    const I = s(i)[_] || {
      x: 16,
      y: 16
    };
    w(o, {
      id: _,
      pointerId: S.pointerId,
      startX: S.clientX,
      startY: S.clientY,
      originX: I.x,
      originY: I.y,
      moved: !1
    }, !0), w(n, _, !0);
    try {
      S.currentTarget.setPointerCapture(S.pointerId);
    } catch {
    }
  }
  function p(S) {
    if (!s(o) || S.pointerId !== s(o).pointerId) return;
    const _ = t.controller.uiScale || 1, I = (S.clientX - s(o).startX) / _, E = (S.clientY - s(o).startY) / _;
    if (!s(o).moved && Math.hypot(I, E) < 5) return;
    s(o).moved || w(o, {
      ...s(o),
      moved: !0
    }, !0), S.preventDefault();
    const z = Ki(s(o).originX + I, s(o).originY + E, 70, 76);
    w(i, {
      ...s(i),
      [s(o).id]: z
    }, !0);
  }
  function h(S) {
    if (!s(o) || S.pointerId !== s(o).pointerId) return;
    const _ = s(o);
    w(o, null), w(n, null);
    try {
      S.currentTarget.releasePointerCapture(S.pointerId);
    } catch {
    }
    _.moved && (f({ ...s(i) }), a = _.id, l && clearTimeout(l), l = setTimeout(() => {
      a = null;
    }, 450));
  }
  function v(S, _, I = !1) {
    if (a === _) {
      S.preventDefault(), S.stopPropagation(), a = null, l && (clearTimeout(l), l = null);
      return;
    }
    if (I) {
      const E = t.controller.desktopVfsItems.find((z) => z.id === _);
      E && t.controller.openDesktopItem(E);
      return;
    }
    t.controller.openApp(_);
  }
  function b(S, _) {
    S.preventDefault(), S.stopPropagation();
    const I = document.querySelector("#os-workspace")?.getBoundingClientRect(), E = t.controller.uiScale || 1;
    t.controller.openIconContextMenu(_, "desktop", I ? (S.clientX - I.left) / E : S.clientX, I ? (S.clientY - I.top) / E : S.clientY);
  }
  function g() {
    const S = {};
    for (const _ of s(r)) {
      const I = s(i)[_] || {
        x: 16,
        y: 16
      };
      S[_] = Ki(I.x, I.y, 70, 76);
    }
    u(S, s(i)) || f(S);
  }
  br(() => {
    window.addEventListener("resize", g);
  }), Ai(() => {
    window.removeEventListener("resize", g), l && clearTimeout(l);
  });
  var x = nS(), T = A(x);
  it(T, 17, () => t.controller.desktopApps, (S) => S.id, (S, _) => {
    const I = /* @__PURE__ */ ge(() => s(i)[s(_).id] || {
      x: 16,
      y: 16
    });
    var E = eS();
    let z;
    var C = A(E), W = A(C);
    xn(W, {
      get app() {
        return s(_);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), k(C);
    var G = m(C, 2), ie = D(G, !0);
    k(E), Z(() => {
      z = Je(E, 1, "os-desktop-icon", null, z, { dragging: s(n) === s(_).id }), J(E, "data-desktop-app", s(_).id), Zn(E, `left:${s(I).x}px;top:${s(I).y}px`), J(E, "aria-label", s(_).name), J(C, "data-app-icon", s(_).id), L(ie, s(_).name);
    }), M("pointerdown", E, (re) => d(re, s(_).id)), M("pointermove", E, p), M("pointerup", E, h), Qt("pointercancel", E, h), Qt("dragstart", E, (re) => re.preventDefault()), M("click", E, (re) => v(re, s(_).id)), M("contextmenu", E, (re) => b(re, s(_).id)), N(S, E);
  });
  var y = m(T, 2);
  it(y, 17, () => t.controller.desktopVfsItems, (S) => S.id, (S, _) => {
    const I = /* @__PURE__ */ ge(() => s(i)[s(_).id] || {
      x: 16,
      y: 16
    }), E = /* @__PURE__ */ ge(() => s(_).kind === "app" ? t.controller.appFor(s(_).appId || "") : void 0);
    var z = rS();
    let C;
    var W = A(z), G = A(W), ie = (ue) => {
      xn(ue, {
        get app() {
          return s(E);
        },
        get hummingbird() {
          return t.controller.prefs.hummingbirdIcons;
        }
      });
    }, re = (ue) => {
      var Ee = tS();
      Z((Ce) => J(Ee, "src", Ce), [() => $i(s(_).name)]), N(ue, Ee);
    };
    oe(G, (ue) => {
      s(E) ? ue(ie) : ue(re, -1);
    }), k(W);
    var U = m(W, 2), _e = D(U, !0);
    k(z), Z(() => {
      C = Je(z, 1, "os-desktop-icon", null, C, { dragging: s(n) === s(_).id }), J(z, "data-desktop-file", s(_).path), J(z, "data-desktop-kind", s(_).kind), Zn(z, `left:${s(I).x}px;top:${s(I).y}px`), J(z, "aria-label", s(_).name), J(W, "data-app-icon", s(_).kind === "app" ? s(_).appId : s(_).id), L(_e, s(_).name);
    }), M("pointerdown", z, (ue) => d(ue, s(_).id)), M("pointermove", z, p), M("pointerup", z, h), Qt("pointercancel", z, h), Qt("dragstart", z, (ue) => ue.preventDefault()), M("click", z, (ue) => v(ue, s(_).id, !0)), N(S, z);
  }), k(x), ut(x, (S) => c = S, () => c), N(e, x), St();
}
Ut([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "contextmenu"
]);
var oS = /* @__PURE__ */ H('<iframe class="hummingweb-app-frame" title="HummingWeb Browser" loading="eager" allow="fullscreen; autoplay; clipboard-read; clipboard-write"></iframe>');
function aS(e, t) {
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
  Gt(() => {
    t.controller.prefs.theme, a();
  }), br(() => {
    Zx(t.win.id, o), window.addEventListener("message", l);
  }), Ai(() => {
    Gx(t.win.id), window.removeEventListener("message", l);
    try {
      r && (r.src = "about:blank");
    } catch {
    }
  });
  var c = oS();
  J(c, "src", `./assets/apps/HummingWeb/index.html?v=${n}`), ut(c, (u) => r = u, () => r), Qt("load", c, a), po(c), N(e, c), St();
}
var sS = /* @__PURE__ */ H('<span class="files-crumb-sep">›</span>'), lS = /* @__PURE__ */ H('<!> <button type="button" class="files-crumb"> </button>', 1), cS = /* @__PURE__ */ H('<button type="button" class="files-nav" data-files-up="" title="Up one folder">↑</button> <div class="files-pathbar" aria-label="Current folder"></div>', 1), uS = /* @__PURE__ */ H('<strong class="files-view-title"> </strong>'), fS = /* @__PURE__ */ H('<input class="files-filter" type="search" placeholder="Find in folder" aria-label="Find in folder"/> <button type="button" data-files-new-file="">+ File</button> <button type="button" data-files-new-folder="">+ Folder</button> <button type="button" data-files-import="">Import</button> <input type="file" multiple="" hidden=""/>', 1), dS = /* @__PURE__ */ H('<div class="files-create-bar"><span> <b> </b></span> <input data-files-create-input="" type="text"/> <button type="button" class="editor-save" data-files-create-confirm="">Create</button> <button type="button">Cancel</button></div>'), Ka = /* @__PURE__ */ H('<button type="button"><span class="files-nav-icon"><img alt="" draggable="false"/></span><span> </span></button>'), hS = /* @__PURE__ */ H('<div class="files-network" data-files-network=""><img class="files-network-icon" alt="" draggable="false"/> <h3> </h3> <dl><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Connection</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>Secure context</dt><dd> </dd></div></dl></div>'), pS = /* @__PURE__ */ H('<button type="button"><img class="files-recent-icon" alt="" draggable="false"/> <span><b> </b><small> </small></span></button>'), mS = /* @__PURE__ */ H('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>No recent locations yet</b></div>'), vS = /* @__PURE__ */ H('<div class="files-recent-locations"><!></div>'), gS = /* @__PURE__ */ H('<div class="files-empty"><span class="files-spinner"></span><b>Loading folders and files…</b></div>'), bS = /* @__PURE__ */ H('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>Could not list this folder.</b><small> </small></div>'), wS = /* @__PURE__ */ H('<button type="button"><span class="files-tile-icon"><img class="files-file-icon" alt="" draggable="false"/></span> <span class="files-tile-name"> </span></button>'), dd = /* @__PURE__ */ H('<div class="files-grid"></div>'), _S = /* @__PURE__ */ H('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/><b>Wastebin is empty</b></div>'), yS = /* @__PURE__ */ H('<img class="files-folder-icon" alt="" draggable="false"/>'), kS = /* @__PURE__ */ H('<img class="files-thumb" alt="" draggable="false"/>'), xS = /* @__PURE__ */ H('<img class="files-file-icon" alt="" draggable="false"/>'), SS = /* @__PURE__ */ H('<button type="button"><span class="files-tile-icon"><!></span> <span class="files-tile-name"> </span></button>'), AS = /* @__PURE__ */ H('<div class="files-empty"><img class="files-empty-folder" alt="" draggable="false"/> <b> </b></div>'), IS = /* @__PURE__ */ H('<img class="files-detail-folder" alt="" draggable="false"/>'), TS = /* @__PURE__ */ H('<img class="files-detail-image"/>'), ES = /* @__PURE__ */ H('<small class="files-detail-note">Image preview is not available.</small>'), OS = /* @__PURE__ */ H('<img class="files-detail-file" alt="" draggable="false"/> <!>', 1), PS = /* @__PURE__ */ H("<div><dt>Size</dt><dd> </dd></div>"), MS = /* @__PURE__ */ H("<div><dt>Modified</dt><dd> </dd></div>"), NS = /* @__PURE__ */ H('<button type="button" data-files-download="">Download</button>'), zS = /* @__PURE__ */ H('<div class="files-detail-preview"><!></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Type</dt><dd> </dd></div> <!> <div><dt>Storage</dt><dd> </dd></div> <!></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-files-open=""> </button> <!> <button type="button" class="danger" data-files-delete="">Delete</button></div>', 1), CS = /* @__PURE__ */ H('<div class="files-detail-preview"><img class="files-detail-file" alt="" draggable="false"/></div> <b class="files-detail-name"> </b> <small class="files-detail-path"> </small> <dl class="files-detail-meta"><div><dt>Deleted</dt><dd> </dd></div> <div><dt>Size</dt><dd> </dd></div></dl> <div class="files-detail-actions"><button type="button" class="editor-save" data-trash-restore="">Restore</button> <button type="button" class="danger" data-trash-delete="">Delete forever</button></div>', 1), DS = /* @__PURE__ */ H('<div class="files-details-placeholder"><b>Details</b></div>'), LS = /* @__PURE__ */ H('<div class="files-viewer-backdrop" role="presentation"><section class="files-viewer" role="dialog" aria-modal="true"><header><b> </b> <button type="button" data-files-viewer-close="">Close</button></header> <div class="files-viewer-body"><img/></div> <footer><small> </small> <button type="button" data-files-viewer-download="">Download</button></footer></section></div>'), RS = /* @__PURE__ */ H('<div class="files-app files-browser"><div class="files-toolbar"><div class="files-breadcrumb"><button type="button" class="files-nav" data-files-back="" title="Back">‹</button> <button type="button" class="files-nav" data-files-forward="" title="Forward">›</button> <!></div> <div class="files-toolbar-actions"><!> <button type="button" class="files-icon-button" data-files-refresh="" title="Refresh">⟳</button> <button type="button" class="files-icon-button" data-files-open-files-home="" title="Home">⌂</button></div></div> <!> <div class="files-content files-dolphin"><aside class="files-sidebar"><b>Places</b> <!> <button type="button" data-files-place="trash"><span class="files-nav-icon"><img alt="" draggable="false"/></span><span> </span></button> <b>Remote</b> <!> <b>Recent</b> <!> <b>Devices</b> <!> <div class="files-sidebar-foot"><small>Storage</small> <em> </em></div></aside> <section class="files-main"><div class="files-stage"><!></div> <div data-files-details=""><!></div></section></div> <div class="files-foot"><span><!></span> <span> </span></div> <!></div>');
function FS(e, t) {
  xt(t, !0);
  const r = "./assets/apps/Files/img/", n = {
    [At]: "home.png",
    [At + "/Desktop"]: "desktop.png",
    [At + "/Documents"]: "documents.png",
    [At + "/Downloads"]: "downloads.png",
    [At + "/Music"]: "music.png",
    [At + "/Pictures"]: "pictures.png",
    [At + "/Videos"]: "videos.png"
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
      image: i(At),
      path: At
    },
    {
      id: "desktop",
      label: "Desktop",
      icon: "desktop",
      image: i(At + "/Desktop"),
      path: At + "/Desktop"
    },
    {
      id: "documents",
      label: "Documents",
      icon: "documents",
      image: i(At + "/Documents"),
      path: At + "/Documents"
    },
    {
      id: "downloads",
      label: "Downloads",
      icon: "downloads",
      image: i(At + "/Downloads"),
      path: At + "/Downloads"
    },
    {
      id: "music",
      label: "Music",
      icon: "music",
      image: i(At + "/Music"),
      path: At + "/Music"
    },
    {
      id: "pictures",
      label: "Pictures",
      icon: "pictures",
      image: i(At + "/Pictures"),
      path: At + "/Pictures"
    },
    {
      id: "videos",
      label: "Videos",
      icon: "videos",
      image: i(At + "/Videos"),
      path: At + "/Videos"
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
  let u = /* @__PURE__ */ B($e(At)), f = /* @__PURE__ */ B(""), d = /* @__PURE__ */ B("home"), p = /* @__PURE__ */ B($e([])), h = /* @__PURE__ */ B($e([])), v = /* @__PURE__ */ B($e([])), b = /* @__PURE__ */ B(!1), g = /* @__PURE__ */ B(""), x = /* @__PURE__ */ B(""), T = /* @__PURE__ */ B(null), y = /* @__PURE__ */ B($e({})), S = /* @__PURE__ */ B($e({})), _ = /* @__PURE__ */ B(null), I = /* @__PURE__ */ B(null), E = /* @__PURE__ */ B($e([At])), z = /* @__PURE__ */ B(0), C = /* @__PURE__ */ B(""), W = /* @__PURE__ */ B(""), G = /* @__PURE__ */ B(void 0), ie = /* @__PURE__ */ B(void 0), re = 0, U = 0, _e = [], ue = 0, Ee = 0, Ce = {
    key: "",
    time: 0
  }, Fe = !1;
  const $ = /* @__PURE__ */ ge(() => s(p).find((O) => O.key === s(T)) || null), we = /* @__PURE__ */ ge(() => s(h).find((O) => "trash:" + O.id === s(T)) || null), ee = /* @__PURE__ */ ge(() => s(x).trim() ? s(p).filter((O) => O.name.toLowerCase().includes(s(x).trim().toLowerCase())) : s(p)), ae = /* @__PURE__ */ ge(() => s(z) > 0), Oe = /* @__PURE__ */ ge(() => s(z) < s(E).length - 1), he = /* @__PURE__ */ ge(() => s(f) === ""), Pe = /* @__PURE__ */ ge(() => Ae(s(u), s(f))), De = /* @__PURE__ */ ge(() => t.controller.networkInfo), te = /* @__PURE__ */ ge(() => [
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
  ]), fe = /* @__PURE__ */ ge(() => {
    const O = ft(s(u)).split("/").filter(Boolean), F = [{
      label: "/",
      path: "/"
    }];
    let V = "";
    for (const ne of O)
      V += "/" + ne, F.push({
        label: ne,
        path: V
      });
    return F;
  });
  function Ae(O, F) {
    if (F === "network") return "Network";
    if (F === "recent-files") return "Recent Files";
    if (F === "recent-locations") return "Recent Locations";
    if (F === "trash") return "Wastebin";
    const V = ft(O);
    if (V === "/home/hummingbird") return "Home";
    const ne = a.find((ke) => ke.path === V);
    return ne ? ne.label : V === "/home/hummingbird/Workspace" ? "Workspace" : V === "/" ? "Root file system" : V;
  }
  function We(O) {
    const F = ft(O);
    return [...a, ...s(te)].find((V) => V.path === F)?.id || "";
  }
  function Re() {
    for (const O of _e) try {
      URL.revokeObjectURL(O);
    } catch {
    }
    _e = [];
  }
  function ot() {
    U += 1, Re(), w(y, {}, !0), w(S, {}, !0), w(_, null), w(I, null);
  }
  async function Tt(O) {
    try {
      if (O.source === "terminal") {
        const ke = await So(t.controller, O);
        if (ke.startsWith("data:image/")) return ke;
        const Ie = new Blob([ke], { type: kt(O.name) || "image/svg+xml" });
        if (Ie.size > 8388608) return null;
        const Me = URL.createObjectURL(Ie);
        return _e.push(Me), Me;
      }
      const F = await Ms(t.controller, O);
      if (F.size > 8388608) return null;
      const V = F.type ? F : new Blob([F], { type: kt(O.name) || "application/octet-stream" }), ne = URL.createObjectURL(V);
      return _e.push(ne), ne;
    } catch {
      return null;
    }
  }
  function gt(O) {
    if (w(S, {
      ...s(S),
      [O]: !0
    }, !0), s(y)[O]) {
      const F = { ...s(y) };
      try {
        URL.revokeObjectURL(F[O]);
      } catch {
      }
      delete F[O], w(y, F, !0);
    }
    s($)?.key === O && w(_, null), s(I)?.entry.key === O && (w(I, null), t.controller.showToast("Could not show that image.", "error"));
  }
  async function bt(O) {
    if (O.kind !== "file" || !hn(O)) return null;
    if (s(y)[O.key] && !s(S)[O.key]) return s(y)[O.key];
    if (s(S)[O.key]) return null;
    if ((O.size || 0) > 8388608)
      return w(S, {
        ...s(S),
        [O.key]: !0
      }, !0), null;
    const F = await Tt(O);
    return Fe ? null : F ? (w(y, {
      ...s(y),
      [O.key]: F
    }, !0), F) : (w(S, {
      ...s(S),
      [O.key]: !0
    }, !0), null);
  }
  async function ce(O) {
    const F = s(p).filter((V) => V.kind === "file" && hn(V));
    for (const V of F) {
      if (O !== re) return;
      await bt(V);
    }
  }
  async function be(O) {
    const F = ++re;
    ot(), w(b, !0), w(g, ""), O || w(T, null);
    try {
      if (s(f) === "trash")
        w(h, Sa(t.controller), !0), w(p, [], !0);
      else if (s(f) === "recent-locations")
        w(v, Ac(t.controller), !0), w(p, [], !0);
      else if (s(f) === "recent-files")
        w(p, await Dx(t.controller), !0), w(h, [], !0);
      else if (s(f) === "network")
        w(p, [], !0), w(h, [], !0);
      else {
        const V = await jp(t.controller, s(u));
        if (F !== re) return;
        w(p, V, !0), w(h, [], !0);
      }
      w(h, Sa(t.controller), !0), w(v, Ac(t.controller), !0);
    } catch (V) {
      if (F !== re) return;
      w(g, V instanceof Error ? V.message : String(V), !0), w(p, [], !0);
    } finally {
      F === re && w(b, !1);
    }
    if (F === re) {
      if (O) {
        const V = s(p).find((ne) => ne.name === O);
        if (V && (w(T, V.key, !0), hn(V))) {
          const ne = await bt(V);
          s(T) === V.key && w(_, ne, !0);
        }
      } else if (s(T)) {
        const V = s(p).find((ne) => ne.key === s(T));
        V ? hn(V) && w(_, await bt(V), !0) : w(T, null);
      }
      ce(F);
    }
  }
  async function Ne(O, F = {}) {
    const V = ft(O);
    w(f, ""), w(u, V, !0), w(x, ""), w(C, ""), w(T, null), w(d, F.activeId !== void 0 ? F.activeId : We(V), !0), F.record !== !1 && (w(E, [...s(E).slice(0, s(z) + 1), V], !0), w(z, s(E).length - 1), Cx(t.controller, V)), t.controller.setWindowTitle(t.win.id, "Files — " + Ae(V, "")), await be(F.selectName);
  }
  async function Xe(O) {
    const F = s(z) + O;
    F < 0 || F >= s(E).length || (w(z, F), await Ne(s(E)[F], {
      record: !1,
      activeId: We(s(E)[F])
    }));
  }
  async function Qe() {
    s(u) !== "/" && await Ne(_i(s(u)));
  }
  async function qe(O) {
    if (w(d, O.id, !0), O.special) {
      w(f, O.special, !0), w(T, null), w(x, ""), w(C, ""), t.controller.setWindowTitle(t.win.id, "Files — " + Ae(s(u), O.special)), await be();
      return;
    }
    O.path && await Ne(O.path, { activeId: O.id });
  }
  async function j(O) {
    if (w(T, O.key, !0), w(g, ""), hn(O)) {
      const F = s(y)[O.key] || await bt(O);
      s(T) === O.key && w(_, F || null, !0);
    } else w(_, null);
  }
  async function Q(O) {
    const F = Date.now(), V = Ce.key === O.key && F - Ce.time < 450;
    if (Ce = {
      key: V ? "" : O.key,
      time: F
    }, V) {
      await Ve(O);
      return;
    }
    await j(O);
  }
  async function xe(O) {
    const F = "trash:" + O.id, V = Date.now(), ne = Ce.key === F && V - Ce.time < 450;
    if (Ce = {
      key: ne ? "" : F,
      time: V
    }, ne) {
      await ze(O);
      return;
    }
    w(T, F);
  }
  async function Ve(O) {
    if (O.kind === "dir") {
      await Ne(O.path);
      return;
    }
    if (await j(O), Lx(O)) {
      t.controller.openTextEditor({
        name: O.name,
        path: O.path,
        source: O.source,
        workspaceId: O.workspaceId,
        mime: O.mime
      });
      return;
    }
    if (hn(O)) {
      const F = s(y)[O.key] || await bt(O);
      F ? w(I, {
        entry: O,
        url: F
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
  function P(O) {
    s(he) && (w(C, O, !0), w(W, O === "file" ? "untitled.txt" : "New folder", !0), requestAnimationFrame(() => {
      try {
        s(G)?.focus(), s(G)?.select();
      } catch {
      }
    }));
  }
  async function X() {
    const O = s(W).trim();
    if (!O || O === "." || O === ".." || /[\\/]/.test(O)) {
      t.controller.showToast("Enter a valid name without slashes.", "error");
      return;
    }
    const F = Ps(s(u), O), V = s(C);
    try {
      if (V === "folder")
        await Ex(t.controller, F), w(C, ""), w(W, ""), await be(O), t.controller.showToast("Created folder " + O);
      else {
        const ne = await $p(t.controller, F, "");
        w(C, ""), w(W, ""), await be(O), t.controller.openTextEditor({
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
  function ye() {
    w(C, ""), w(W, "");
  }
  async function le(O) {
    const F = O.currentTarget, V = Array.from(F.files || []);
    if (!V.length) return;
    if (!s(he)) {
      t.controller.showToast("Open a folder before importing files.", "error"), F.value = "";
      return;
    }
    let ne = 0;
    for (const ke of V) try {
      const Ie = Ps(s(u), ke.name);
      s(u) === "/home/hummingbird/Workspace" ? await t.controller.importWorkspaceFile(ke) : ke.type.startsWith("text/") || Qi(ke.name) ? await eo(t.controller, { path: Ie }, await ke.text()) : await Bp(t.controller, Ie, ke), ne += 1;
    } catch (Ie) {
      t.controller.showToast("Could not import " + ke.name + ": " + (Ie instanceof Error ? Ie.message : String(Ie)), "error");
    }
    F.value = "", ne && (await be(), t.controller.showToast("Imported " + ne + " file" + (ne === 1 ? "" : "s")));
  }
  async function ve(O) {
    try {
      const F = await Ms(t.controller, O);
      t.controller.downloadBlob(O.name, F);
    } catch (F) {
      t.controller.showToast("Could not download " + O.name + ": " + (F instanceof Error ? F.message : String(F)), "error");
    }
  }
  async function q(O) {
    const F = O.kind === "dir";
    if (await t.controller.confirm({
      title: "Delete " + O.name + "?",
      message: F ? "This folder and everything inside it will be removed." : "The file will be moved to the Wastebin when possible.",
      confirmLabel: "Delete",
      danger: !0
    }))
      try {
        let V = !1;
        F || (V = await Mx(t.controller, O)), V || await Wp(t.controller, O), s(T) === O.key && w(T, null), await be(), t.controller.showToast(V ? "Moved to Wastebin: " + O.name : "Deleted " + O.name);
      } catch (V) {
        t.controller.showToast("Could not delete " + O.name + ": " + (V instanceof Error ? V.message : String(V)), "error");
      }
  }
  async function me() {
    if (s($)) {
      await Ve(s($));
      return;
    }
    s(we) && await ze(s(we));
  }
  async function ze(O) {
    try {
      await Nx(t.controller, O), w(T, null), await be(), t.controller.showToast("Restored " + O.name);
    } catch (F) {
      t.controller.showToast("Could not restore " + O.name + ": " + (F instanceof Error ? F.message : String(F)), "error");
    }
  }
  async function Le(O) {
    await t.controller.confirm({
      title: "Delete " + O.name + " forever?",
      message: "This cannot be undone.",
      confirmLabel: "Delete forever",
      danger: !0
    }) && (await zx(t.controller, O), w(T, null), await be(), t.controller.showToast("Deleted " + O.name));
  }
  async function st(O) {
    const F = ft(O.path || "/home/hummingbird");
    await Ne(F, {
      activeId: We(F),
      selectName: O.selectName
    });
  }
  br(() => {
    ue = t.controller.systemFilesVersion;
    const O = t.controller.filesOpenRequest;
    O ? (Ee = O.id, st(O)) : (t.controller.setWindowTitle(t.win.id, "Files — Home"), be());
  }), Gt(() => {
    const O = t.controller.systemFilesVersion;
    O !== ue && (ue = O, be(s($)?.name));
  }), Gt(() => {
    const O = t.controller.filesOpenRequest;
    !O || O.id === Ee || (Ee = O.id, st(O));
  }), Ai(() => {
    Fe = !0, re += 1, U += 1, Re();
  });
  var ht = RS(), Vt = A(ht), Cr = A(Vt), Kt = A(Cr), qt = m(Kt, 2), tr = m(qt, 2), Er = (O) => {
    var F = cS(), V = It(F), ne = m(V, 2);
    it(ne, 23, () => s(fe), (ke) => ke.path, (ke, Ie, Me) => {
      var rt = lS(), Ze = It(rt), Be = (pt) => {
        var Ht = sS();
        N(pt, Ht);
      };
      oe(Ze, (pt) => {
        s(Me) > 0 && pt(Be);
      });
      var mt = m(Ze, 2), Ft = D(mt, !0);
      Z(() => {
        J(mt, "data-files-crumb", s(Ie).path), L(Ft, s(Ie).label);
      }), M("click", mt, () => {
        Ne(s(Ie).path);
      }), N(ke, rt);
    }), k(ne), Z(() => V.disabled = s(u) === "/"), M("click", V, () => {
      Qe();
    }), N(O, F);
  }, En = (O) => {
    var F = uS(), V = D(F, !0);
    Z(() => L(V, s(Pe))), N(O, F);
  };
  oe(tr, (O) => {
    s(f) === "" ? O(Er) : O(En, -1);
  }), k(Cr);
  var je = m(Cr, 2), lt = A(je), Mt = (O) => {
    var F = fS(), V = It(F);
    Ge(V);
    var ne = m(V, 2), ke = m(ne, 2), Ie = m(ke, 2), Me = m(Ie, 2);
    ut(Me, (rt) => w(ie, rt), () => s(ie)), Z(() => {
      ne.disabled = !s(he), ke.disabled = !s(he), Ie.disabled = !s(he);
    }), cr(V, () => s(x), (rt) => w(x, rt)), M("click", ne, () => P("file")), M("click", ke, () => P("folder")), M("click", Ie, () => s(ie)?.click()), M("change", Me, le), N(O, F);
  };
  oe(lt, (O) => {
    s(f) === "" && O(Mt);
  });
  var Dr = m(lt, 2), ur = m(Dr, 2);
  k(je), k(Vt);
  var Et = m(Vt, 2), Jt = (O) => {
    var F = dS(), V = A(F), ne = A(V), ke = m(ne), Ie = D(ke, !0);
    k(V);
    var Me = m(V, 2);
    Ge(Me), ut(Me, (Be) => w(G, Be), () => s(G));
    var rt = m(Me, 2), Ze = m(rt, 2);
    k(F), Z(() => {
      L(ne, `${s(C) === "file" ? "New file in" : "New folder in"} `), L(Ie, s(u)), J(Me, "aria-label", s(C) === "file" ? "New file name" : "New folder name");
    }), M("keydown", Me, (Be) => {
      Be.key === "Enter" && (Be.preventDefault(), X()), Be.key === "Escape" && ye();
    }), cr(Me, () => s(W), (Be) => w(W, Be)), M("click", rt, () => {
      X();
    }), M("click", Ze, ye), N(O, F);
  };
  oe(Et, (O) => {
    s(C) && s(he) && O(Jt);
  });
  var wr = m(Et, 2), un = A(wr), _r = m(A(un), 2);
  it(_r, 17, () => a, (O) => O.id, (O, F) => {
    var V = Ka(), ne = A(V), ke = D(ne), Ie = m(ne), Me = D(Ie, !0);
    k(V), Z(() => {
      Je(V, 1, vr(s(d) === s(F).id ? "active" : "")), J(V, "data-files-place", s(F).id), J(ke, "src", s(F).image), L(Me, s(F).label);
    }), M("click", V, () => {
      qe(s(F));
    }), N(O, V);
  });
  var ar = m(_r, 2), On = A(ar), Oi = D(On), Pi = m(On), Mi = D(Pi);
  k(ar);
  var Pn = m(ar, 4);
  it(Pn, 17, () => l, (O) => O.id, (O, F) => {
    var V = Ka(), ne = A(V), ke = D(ne), Ie = m(ne), Me = D(Ie, !0);
    k(V), Z(() => {
      Je(V, 1, vr(s(d) === s(F).id ? "active" : "")), J(V, "data-files-place", s(F).id), J(ke, "src", s(F).image), L(Me, s(F).label);
    }), M("click", V, () => {
      qe(s(F));
    }), N(O, V);
  });
  var fn = m(Pn, 4);
  it(fn, 17, () => c, (O) => O.id, (O, F) => {
    var V = Ka(), ne = A(V), ke = D(ne), Ie = m(ne), Me = D(Ie, !0);
    k(V), Z(() => {
      Je(V, 1, vr(s(d) === s(F).id ? "active" : "")), J(V, "data-files-place", s(F).id), J(ke, "src", s(F).image), L(Me, s(F).label);
    }), M("click", V, () => {
      qe(s(F));
    }), N(O, V);
  });
  var Mn = m(fn, 4);
  it(Mn, 17, () => s(te), (O) => O.id, (O, F) => {
    var V = Ka(), ne = A(V), ke = D(ne), Ie = m(ne), Me = D(Ie, !0);
    k(V), Z(() => {
      Je(V, 1, vr(s(d) === s(F).id ? "active" : "")), J(V, "data-files-place", s(F).id), J(ke, "src", s(F).image), L(Me, s(F).label);
    }), M("click", V, () => {
      qe(s(F));
    }), N(O, V);
  });
  var Nn = m(Mn, 2), Ni = m(A(Nn), 2), zi = D(Ni, !0);
  k(Nn), k(un);
  var Kn = m(un, 2), dn = A(Kn), Jn = A(dn), ro = (O) => {
    var F = hS(), V = A(F), ne = m(V, 2), ke = D(ne, !0), Ie = m(ne, 2), Me = A(Ie), rt = m(A(Me)), Ze = D(rt, !0);
    k(Me);
    var Be = m(Me, 2), mt = m(A(Be)), Ft = D(mt, !0);
    k(Be);
    var pt = m(Be, 2), Ht = m(A(pt)), Nt = D(Ht, !0);
    k(pt);
    var wt = m(pt, 2), rr = m(A(wt)), Yr = D(rr, !0);
    k(wt);
    var Yt = m(wt, 2), Dn = m(A(Yt)), Ln = D(Dn, !0);
    k(Yt), k(Ie), k(F), Z((oo) => {
      J(V, "src", oo), L(ke, s(De).online ? "Network is online" : "Network is offline"), L(Ze, s(De).protocol), L(Ft, s(De).host || "Local device"), L(Nt, s(De).proxy), L(Yr, s(De).webSocket), L(Ln, s(De).secure ? "Yes" : "No");
    }, [() => o("network")]), N(O, F);
  }, Mo = (O) => {
    var F = vS(), V = A(F), ne = (Ie) => {
      var Me = qr(), rt = It(Me);
      it(rt, 16, () => s(v), (Ze) => Ze, (Ze, Be) => {
        var mt = pS(), Ft = A(mt), pt = m(Ft, 2), Ht = A(pt), Nt = D(Ht, !0), wt = m(Ht), rr = D(wt, !0);
        k(pt), k(mt), Z((Yr, Yt) => {
          J(mt, "data-files-recent-location", Be), J(Ft, "src", Yr), L(Nt, Yt), L(rr, Be);
        }, [() => o("recent-locations"), () => Ae(Be, "")]), M("click", mt, () => {
          Ne(Be);
        }), N(Ze, mt);
      }), N(Ie, Me);
    }, ke = (Ie) => {
      var Me = mS(), rt = A(Me);
      Ir(), k(Me), Z((Ze) => J(rt, "src", Ze), [() => o("recent-locations")]), N(Ie, Me);
    };
    oe(V, (Ie) => {
      s(v).length ? Ie(ne) : Ie(ke, -1);
    }), k(F), N(O, F);
  }, Ci = (O) => {
    var F = gS();
    N(O, F);
  }, zn = (O) => {
    var F = bS(), V = A(F), ne = m(V, 2), ke = D(ne, !0);
    k(F), Z((Ie) => {
      J(V, "src", Ie), L(ke, s(g));
    }, [() => $i("unknown.bin")]), N(O, F);
  }, Ke = (O) => {
    var F = qr(), V = It(F), ne = (Ie) => {
      var Me = dd();
      it(Me, 21, () => s(h), (rt) => rt.id, (rt, Ze) => {
        var Be = wS();
        let mt;
        var Ft = A(Be), pt = D(Ft), Ht = m(Ft, 2), Nt = D(Ht, !0);
        k(Be), Z((wt) => {
          mt = Je(Be, 1, "files-tile", null, mt, { selected: s(T) === "trash:" + s(Ze).id }), J(Be, "data-trash-item", s(Ze).id), J(Be, "title", s(Ze).originalPath), J(pt, "src", wt), L(Nt, s(Ze).name);
        }, [() => $i(s(Ze).name)]), M("click", Be, () => {
          xe(s(Ze));
        }), N(rt, Be);
      }), k(Me), N(Ie, Me);
    }, ke = (Ie) => {
      var Me = _S(), rt = A(Me);
      Ir(), k(Me), Z((Ze) => J(rt, "src", Ze), [() => o("trash")]), N(Ie, Me);
    };
    oe(V, (Ie) => {
      s(h).length ? Ie(ne) : Ie(ke, -1);
    }), N(O, F);
  }, ct = (O) => {
    var F = dd();
    it(F, 21, () => s(ee), (V) => V.key, (V, ne) => {
      var ke = SS();
      let Ie;
      var Me = A(ke), rt = A(Me), Ze = (Nt) => {
        var wt = yS();
        Z((rr) => J(wt, "src", rr), [() => i(s(ne).path)]), N(Nt, wt);
      }, Be = (Nt) => {
        var wt = kS();
        Z(() => J(wt, "src", s(y)[s(ne).key])), Qt("error", wt, () => gt(s(ne).key)), po(wt), N(Nt, wt);
      }, mt = /* @__PURE__ */ ge(() => hn(s(ne)) && s(y)[s(ne).key] && !s(S)[s(ne).key]), Ft = (Nt) => {
        var wt = xS();
        Z((rr) => J(wt, "src", rr), [() => $i(s(ne).name)]), N(Nt, wt);
      };
      oe(rt, (Nt) => {
        s(ne).kind === "dir" ? Nt(Ze) : s(mt) ? Nt(Be, 1) : Nt(Ft, -1);
      }), k(Me);
      var pt = m(Me, 2), Ht = D(pt, !0);
      k(ke), Z((Nt) => {
        Ie = Je(ke, 1, "files-tile", null, Ie, { selected: s(ne).key === s(T) }), J(ke, "data-files-entry", s(ne).path), J(ke, "data-files-kind", s(ne).kind), J(ke, "data-files-type", Nt), J(ke, "title", s(ne).path), L(Ht, s(ne).name);
      }, [() => s(ne).kind === "dir" ? "folder" : xu(s(ne).name)]), M("click", ke, () => {
        Q(s(ne));
      }), N(V, ke);
    }), k(F), N(O, F);
  }, yr = (O) => {
    var F = AS(), V = A(F), ne = m(V, 2), ke = D(ne, !0);
    k(F), Z((Ie, Me) => {
      J(V, "src", Ie), L(ke, Me);
    }, [() => i(s(u)), () => s(x).trim() ? "No files match this search" : "This folder is empty"]), N(O, F);
  };
  oe(Jn, (O) => {
    s(f) === "network" ? O(ro) : s(f) === "recent-locations" ? O(Mo, 1) : s(b) ? O(Ci, 2) : s(g) ? O(zn, 3) : s(f) === "trash" ? O(Ke, 4) : s(ee).length ? O(ct, 5) : O(yr, -1);
  }), k(dn);
  var fr = m(dn, 2);
  let no;
  var No = A(fr), Di = (O) => {
    var F = zS(), V = It(F), ne = A(V), ke = (_t) => {
      var vt = IS();
      Z((Lr) => J(vt, "src", Lr), [() => i(s($).path)]), N(_t, vt);
    }, Ie = (_t) => {
      var vt = TS();
      Z(() => {
        J(vt, "src", s(_)), J(vt, "alt", s($).name);
      }), Qt("error", vt, () => gt(s($).key)), po(vt), N(_t, vt);
    }, Me = /* @__PURE__ */ ge(() => hn(s($)) && s(_)), rt = (_t) => {
      var vt = OS(), Lr = It(vt), Ri = m(Lr, 2), Fi = (Yn) => {
        var Rn = ES();
        N(Yn, Rn);
      }, $o = /* @__PURE__ */ ge(() => hn(s($)) && s(S)[s($).key]);
      oe(Ri, (Yn) => {
        s($o) && Yn(Fi);
      }), Z((Yn) => J(Lr, "src", Yn), [() => $i(s($).name)]), N(_t, vt);
    };
    oe(ne, (_t) => {
      s($).kind === "dir" ? _t(ke) : s(Me) ? _t(Ie, 1) : _t(rt, -1);
    }), k(V);
    var Ze = m(V, 2), Be = D(Ze, !0), mt = m(Ze, 2), Ft = D(mt, !0), pt = m(mt, 2), Ht = A(pt), Nt = m(A(Ht)), wt = D(Nt, !0);
    k(Ht);
    var rr = m(Ht, 2), Yr = (_t) => {
      var vt = PS(), Lr = m(A(vt)), Ri = D(Lr, !0);
      k(vt), Z((Fi) => L(Ri, Fi), [() => Sc(s($).size) || "Empty"]), N(_t, vt);
    };
    oe(rr, (_t) => {
      s($).kind === "file" && _t(Yr);
    });
    var Yt = m(rr, 2), Dn = m(A(Yt)), Ln = D(Dn, !0);
    k(Yt);
    var oo = m(Yt, 2), ao = (_t) => {
      var vt = MS(), Lr = m(A(vt)), Ri = D(Lr, !0);
      k(vt), Z((Fi) => L(Ri, Fi), [() => new Date(s($).updated).toLocaleDateString()]), N(_t, vt);
    };
    oe(oo, (_t) => {
      s($).updated && _t(ao);
    }), k(pt);
    var so = m(pt, 2), Li = A(so), Ca = D(Li, !0), lo = m(Li, 2), jo = (_t) => {
      var vt = NS();
      M("click", vt, () => {
        ve(s($));
      }), N(_t, vt);
    };
    oe(lo, (_t) => {
      s($).kind === "file" && _t(jo);
    });
    var Bo = m(lo, 2);
    k(so), Z((_t, vt) => {
      L(Be, s($).name), L(Ft, s($).path), L(wt, _t), L(Ln, s($).source === "workspace" ? "Workspace" : s($).backend === "opfs" ? "OPFS" : s($).backend === "indexeddb" ? "IndexedDB" : "Shared files"), L(Ca, vt);
    }, [() => s($).kind === "dir" ? "Folder" : kx(s($).name, s($).kind), () => s($).kind === "dir" ? "Open folder" : hn(s($)) ? "View image" : "Open in Text Editor"]), M("click", Li, () => {
      me();
    }), M("click", Bo, () => {
      q(s($));
    }), N(O, F);
  }, Cn = (O) => {
    var F = CS(), V = It(F), ne = D(V), ke = m(V, 2), Ie = D(ke, !0), Me = m(ke, 2), rt = D(Me, !0), Ze = m(Me, 2), Be = A(Ze), mt = m(A(Be)), Ft = D(mt, !0);
    k(Be);
    var pt = m(Be, 2), Ht = m(A(pt)), Nt = D(Ht, !0);
    k(pt), k(Ze);
    var wt = m(Ze, 2), rr = A(wt), Yr = m(rr, 2);
    k(wt), Z((Yt, Dn, Ln) => {
      J(ne, "src", Yt), L(Ie, s(we).name), L(rt, s(we).originalPath), L(Ft, Dn), L(Nt, Ln);
    }, [
      () => $i(s(we).name),
      () => new Date(s(we).deletedAt).toLocaleString(),
      () => Sc(s(we).content.length) || "Empty"
    ]), M("click", rr, () => {
      ze(s(we));
    }), M("click", Yr, () => {
      Le(s(we));
    }), N(O, F);
  }, il = (O) => {
    var F = DS();
    N(O, F);
  };
  oe(No, (O) => {
    s($) ? O(Di) : s(we) ? O(Cn, 1) : O(il, -1);
  }), k(fr), k(Kn), k(wr);
  var zo = m(wr, 2), io = A(zo), Co = A(io), Do = (O) => {
    var F = tn();
    Z(() => L(F, `${s(h).length ?? ""} item${s(h).length === 1 ? "" : "s"} in Wastebin`)), N(O, F);
  }, Lo = (O) => {
    var F = tn("Network information");
    N(O, F);
  }, Ma = (O) => {
    var F = tn();
    Z(() => L(F, `${s(p).length ?? ""} recent file${s(p).length === 1 ? "" : "s"}`)), N(O, F);
  }, Na = (O) => {
    var F = tn();
    Z(() => L(F, `${s(v).length ?? ""} recent location${s(v).length === 1 ? "" : "s"}`)), N(O, F);
  }, ol = (O) => {
    var F = tn();
    Z(() => L(F, `${s(ee).length ?? ""} item${s(ee).length === 1 ? "" : "s"} in ${s(u) ?? ""}`)), N(O, F);
  };
  oe(Co, (O) => {
    s(f) === "trash" ? O(Do) : s(f) === "network" ? O(Lo, 1) : s(f) === "recent-files" ? O(Ma, 2) : s(f) === "recent-locations" ? O(Na, 3) : O(ol, -1);
  }), k(io);
  var za = m(io, 2), Ro = D(za, !0);
  k(zo);
  var Fo = m(zo, 2), Ho = (O) => {
    var F = LS(), V = A(F), ne = A(V), ke = A(ne), Ie = D(ke, !0), Me = m(ke, 2);
    k(ne);
    var rt = m(ne, 2), Ze = D(rt), Be = m(rt, 2), mt = A(Be), Ft = D(mt, !0), pt = m(mt, 2);
    k(Be), k(V), k(F), Z(() => {
      J(V, "aria-label", s(I).entry.name), L(Ie, s(I).entry.name), J(Ze, "src", s(I).url), J(Ze, "alt", s(I).entry.name), L(Ft, s(I).entry.path);
    }), M("click", F, (Ht) => {
      Ht.target === Ht.currentTarget && w(I, null);
    }), M("click", Me, () => {
      w(I, null);
    }), Qt("error", Ze, () => gt(s(I).entry.key)), po(Ze), M("click", pt, () => {
      s(I) && ve(s(I).entry);
    }), N(O, F);
  };
  oe(Fo, (O) => {
    s(I) && O(Ho);
  }), k(ht), Z((O) => {
    Kt.disabled = !s(ae), qt.disabled = !s(Oe), Je(ar, 1, vr(s(d) === "trash" ? "active" : "")), J(Oi, "src", O), L(Mi, `Wastebin${s(h).length ? " (" + s(h).length + ")" : ""}`), L(zi, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), no = Je(fr, 1, "files-details", null, no, { empty: !s($) && !s(we) }), L(Ro, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB");
  }, [() => o("trash")]), M("click", Kt, () => {
    Xe(-1);
  }), M("click", qt, () => {
    Xe(1);
  }), M("click", Dr, () => {
    be(s($)?.name);
  }), M("click", ur, () => {
    Ne(At, { activeId: "home" });
  }), M("click", ar, () => {
    qe({
      id: "trash",
      label: "Wastebin",
      icon: "trash",
      image: o("trash"),
      special: "trash"
    });
  }), N(e, ht), St();
}
Ut([
  "click",
  "change",
  "keydown"
]);
var HS = /* @__PURE__ */ H("<em>•</em>"), jS = /* @__PURE__ */ H('<div class="editor-saveas"><span>Save as</span> <input type="text" data-editor-save-as-input="" aria-label="Save file path"/> <button type="button" class="editor-save" data-editor-save-as-confirm="">Save</button> <button type="button">Cancel</button></div>'), BS = /* @__PURE__ */ H('<div class="editor-error" role="alert"> </div>'), $S = /* @__PURE__ */ H('<div class="editor-loading">Loading file…</div>'), WS = /* @__PURE__ */ H('<textarea class="editor-textarea" data-editor-textarea="" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="Open a file from Files or start typing here."></textarea>'), US = /* @__PURE__ */ H('<div class="editor-app"><div class="editor-toolbar"><div class="editor-file"><span class="editor-file-icon"><img alt="" draggable="false"/></span> <span class="editor-file-copy"><b> <!></b> <small> </small></span></div> <div class="editor-actions"><button type="button" data-editor-new="" title="New file">New</button> <button type="button" data-editor-open-files="" title="Open a file in Files">Open…</button> <button type="button" data-editor-reload="" title="Reload file">Reload</button> <button type="button" data-editor-download="" title="Download file">Download</button> <button type="button" class="editor-save" data-editor-save=""> </button></div></div> <!> <!> <div class="editor-body"><!></div> <div class="editor-status"><span> </span> <span> </span></div></div>');
function qS(e, t) {
  xt(t, !0);
  let r = Vn(t, "controller", 7), n = /* @__PURE__ */ B("Untitled.txt"), i = /* @__PURE__ */ B(""), o = /* @__PURE__ */ B("terminal"), a = /* @__PURE__ */ B(void 0), l = /* @__PURE__ */ B(""), c = /* @__PURE__ */ B(""), u = /* @__PURE__ */ B(""), f = /* @__PURE__ */ B(!1), d = /* @__PURE__ */ B(!1), p = /* @__PURE__ */ B(""), h = /* @__PURE__ */ B(""), v = /* @__PURE__ */ B(!1), b = /* @__PURE__ */ B(""), g = /* @__PURE__ */ B(void 0), x = null, T = /* @__PURE__ */ B(1), y = /* @__PURE__ */ B(1);
  const S = /* @__PURE__ */ ge(() => s(c) !== s(u)), _ = /* @__PURE__ */ ge(() => s(c) ? s(c).split(`
`).length : 1), I = /* @__PURE__ */ ge(() => new TextEncoder().encode(s(c)).length);
  function E() {
    requestAnimationFrame(() => {
      try {
        s(g)?.focus();
      } catch {
      }
    });
  }
  function z() {
    w(n, "Untitled.txt"), w(i, ""), w(o, "terminal"), w(a, void 0), w(l, "text/plain"), w(c, ""), w(u, ""), w(p, ""), w(h, ""), w(v, !1), r().setWindowTitle(t.win.id, "Text Editor");
  }
  async function C(q) {
    if (!q) {
      x = null, z();
      return;
    }
    x = q.id ?? null, w(f, !0), w(p, ""), w(h, ""), w(v, !1);
    try {
      const me = typeof q.content == "string" ? q.content : await So(r(), {
        key: "",
        name: q.name,
        kind: "file",
        path: q.path,
        source: q.source,
        backend: q.source,
        workspaceId: q.workspaceId,
        mime: q.mime
      });
      w(n, q.name, !0), w(i, q.path, !0), w(o, q.source, !0), w(a, q.workspaceId, !0), w(l, q.mime || kt(q.name), !0), w(c, me, !0), w(u, me, !0), r().setWindowTitle(t.win.id, q.name + " — Text Editor"), w(h, "Opened " + q.path), E();
    } catch (me) {
      w(n, q.name, !0), w(i, q.path, !0), w(o, q.source, !0), w(a, q.workspaceId, !0), w(l, q.mime || kt(q.name), !0), w(c, ""), w(u, ""), w(p, me instanceof Error ? me.message : String(me), !0), r().setWindowTitle(t.win.id, q.name + " — Text Editor");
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
  async function G() {
    if (!s(d)) {
      if (!s(i)) {
        ie();
        return;
      }
      w(d, !0), w(p, "");
      try {
        const q = await eo(r(), {
          path: s(i),
          source: s(o),
          workspaceId: s(a),
          mime: s(l)
        }, s(c));
        w(u, s(c), !0), w(h, "Saved · " + s(i) + " · " + q.backend.toUpperCase()), W();
      } catch (q) {
        w(p, q instanceof Error ? q.message : String(q), !0);
      } finally {
        w(d, !1);
      }
    }
  }
  function ie() {
    w(b, s(i) || "/home/hummingbird/Workspace/" + (s(n) || "Untitled.txt"), !0), w(v, !0);
  }
  async function re() {
    const q = ft(s(b));
    if (!q || q === "/") {
      w(p, "Enter a full file path.");
      return;
    }
    w(d, !0), w(p, "");
    try {
      const me = q.slice(q.lastIndexOf("/") + 1) || "Untitled.txt";
      let ze, Le;
      if (_i(q) === "/home/hummingbird/Workspace") {
        const st = r().files.find((ht) => ht.name === me);
        if (st)
          await r().saveWorkspaceFile({
            id: st.id,
            name: me,
            content: s(c),
            mime: kt(me)
          }), ze = "workspace", Le = st.id;
        else {
          const ht = await $p(r(), q, s(c));
          ze = ht.source, Le = ht.workspaceId;
        }
      } else
        ze = (await eo(r(), { path: q }, s(c))).backend === "terminal" ? "terminal" : "vfs", Le = void 0;
      w(n, me, !0), w(i, q, !0), w(o, ze, !0), w(a, Le, !0), w(l, kt(me), !0), w(u, s(c), !0), w(v, !1), w(h, "Saved · " + q), r().setWindowTitle(t.win.id, me + " — Text Editor"), W();
    } catch (me) {
      w(p, me instanceof Error ? me.message : String(me), !0);
    } finally {
      w(d, !1);
    }
  }
  async function U() {
    s(S) && !await r().confirm({
      title: "Discard changes?",
      message: "Unsaved changes in " + s(n) + " will be lost.",
      confirmLabel: "Discard",
      danger: !0
    }) || (z(), E());
  }
  async function _e() {
    s(i) && (s(S) && !await r().confirm({
      title: "Reload file?",
      message: "Unsaved changes in " + s(n) + " will be lost.",
      confirmLabel: "Reload",
      danger: !0
    }) || await C({
      name: s(n),
      path: s(i),
      source: s(o),
      workspaceId: s(a),
      mime: s(l)
    }));
  }
  function ue() {
    r().openFilesAt(s(i) ? _i(s(i)) : At, s(n));
  }
  function Ee() {
    r().downloadBlob(s(n), new Blob([s(c)], { type: s(l) || kt(s(n)) }));
  }
  function Ce() {
    if (!s(g)) return;
    const q = s(c).slice(0, s(g).selectionStart || 0).split(`
`);
    w(T, q.length, !0), w(y, (q[q.length - 1]?.length || 0) + 1);
  }
  function Fe(q) {
    if ((q.ctrlKey || q.metaKey) && !q.altKey && (q.key === "s" || q.key === "S")) {
      q.preventDefault(), G();
      return;
    }
    if (q.key === "Tab" && !q.shiftKey && !q.ctrlKey && !q.metaKey && !q.altKey) {
      if (q.preventDefault(), !s(g)) return;
      const me = s(g).selectionStart ?? s(c).length, ze = s(g).selectionEnd ?? s(c).length;
      w(c, s(c).slice(0, me) + "  " + s(c).slice(ze)), requestAnimationFrame(() => {
        s(g) && (s(g).selectionStart = s(g).selectionEnd = me + 2, Ce());
      });
    }
  }
  br(() => {
    C(r().editorRequest);
  }), Gt(() => {
    const q = r().editorRequest;
    q && (q.id ?? null) !== x && C(q);
  });
  var $ = US(), we = A($), ee = A(we), ae = A(ee), Oe = D(ae), he = m(ae, 2), Pe = A(he), De = A(Pe, !0), te = m(De), fe = (q) => {
    var me = HS();
    N(q, me);
  };
  oe(te, (q) => {
    s(S) && q(fe);
  }), k(Pe);
  var Ae = m(Pe, 2), We = D(Ae, !0);
  k(he), k(ee);
  var Re = m(ee, 2), ot = A(Re), Tt = m(ot, 2), gt = m(Tt, 2), bt = m(gt, 2), ce = m(bt, 2), be = D(ce, !0);
  k(Re), k(we);
  var Ne = m(we, 2), Xe = (q) => {
    var me = jS(), ze = m(A(me), 2);
    Ge(ze);
    var Le = m(ze, 2), st = m(Le, 2);
    k(me), Z(() => Le.disabled = s(d)), M("keydown", ze, (ht) => {
      ht.key === "Enter" && (ht.preventDefault(), re()), ht.key === "Escape" && w(v, !1);
    }), cr(ze, () => s(b), (ht) => w(b, ht)), M("click", Le, () => {
      re();
    }), M("click", st, () => {
      w(v, !1), w(p, "");
    }), N(q, me);
  };
  oe(Ne, (q) => {
    s(v) && q(Xe);
  });
  var Qe = m(Ne, 2), qe = (q) => {
    var me = BS(), ze = D(me, !0);
    Z(() => L(ze, s(p))), N(q, me);
  };
  oe(Qe, (q) => {
    s(p) && q(qe);
  });
  var j = m(Qe, 2), Q = A(j), xe = (q) => {
    var me = $S();
    N(q, me);
  }, Ve = (q) => {
    var me = WS();
    Tg(me), ut(me, (ze) => w(g, ze), () => s(g)), Z(() => J(me, "aria-label", "Editing " + s(n))), M("keydown", me, Fe), M("keyup", me, Ce), M("click", me, Ce), M("input", me, Ce), cr(me, () => s(c), (ze) => w(c, ze)), N(q, me);
  };
  oe(Q, (q) => {
    s(f) ? q(xe) : q(Ve, -1);
  }), k(j);
  var P = m(j, 2), X = A(P), ye = D(X, !0), le = m(X, 2), ve = D(le);
  k(P), k($), Z((q, me) => {
    J(Oe, "src", q), L(De, s(n)), L(We, s(i) || "Not saved yet"), gt.disabled = !s(i) || s(f), ce.disabled = s(d) || s(f), L(be, s(d) ? "Saving…" : "Save"), L(ye, s(h) || (s(S) ? "Unsaved changes" : s(i) ? "Ready" : "Start typing or open a file")), L(ve, `${s(_) ?? ""} lines · Ln ${s(T) ?? ""}, Col ${s(y) ?? ""} · ${me ?? ""}${s(l) ? " · " + s(l) : ""}`);
  }, [() => $i(s(n) || "Untitled.txt"), () => Sc(s(I)) || "0 B"]), M("click", ot, () => {
    U();
  }), M("click", Tt, ue), M("click", gt, () => {
    _e();
  }), M("click", bt, Ee), M("click", ce, () => {
    G();
  }), N(e, $), St();
}
Ut([
  "click",
  "keydown",
  "keyup",
  "input"
]);
var ZS = /* @__PURE__ */ H('<button type="button"> </button>'), GS = /* @__PURE__ */ H('<div class="calculator-app"><input class="calculator-display" id="calc-display" readonly=""/> <div class="calculator-keys"></div></div>');
function VS(e, t) {
  xt(t, !0);
  let r = /* @__PURE__ */ B("");
  const n = /* @__PURE__ */ ge(() => s(r) || "0");
  function i(p) {
    if (!/^[\d\s()+\-*/%.]+$/.test(p)) throw new Error("Invalid input");
    const h = p.match(/(?:\d+\.?\d*|\.\d+)|[()+\-*/%]/g);
    if (!h || h.join("") !== p.replace(/\s+/g, "")) throw new Error("Invalid input");
    const v = [], b = [], g = {
      "+": 1,
      "-": 1,
      "*": 2,
      "/": 2,
      "%": 2,
      neg: 3
    };
    let x = "start";
    const T = () => {
      const y = b.pop();
      if (y === "neg") {
        v.push(-v.pop());
        return;
      }
      const S = v.pop(), _ = v.pop();
      if (_ === void 0 || S === void 0) throw new Error("Incomplete expression");
      v.push(y === "+" ? _ + S : y === "-" ? _ - S : y === "*" ? _ * S : y === "/" ? _ / S : _ % S);
    };
    for (const y of h) if (/^\d/.test(y) || /^\.\d/.test(y))
      v.push(Number(y)), x = "value";
    else if (y === "(")
      b.push(y), x = "open";
    else if (y === ")") {
      for (; b.length && b.at(-1) !== "("; ) T();
      if (b.pop() !== "(") throw new Error("Mismatched parentheses");
      x = "value";
    } else {
      let S = y;
      if (S === "-" && [
        "start",
        "operator",
        "open"
      ].includes(x) && (S = "neg"), S !== "neg") for (; b.length && b.at(-1) !== "(" && (g[b.at(-1)] || 0) >= (g[S] || 0); ) T();
      b.push(S), x = "operator";
    }
    for (; b.length; ) {
      if (b.at(-1) === "(") throw new Error("Mismatched parentheses");
      T();
    }
    if (v.length !== 1 || !Number.isFinite(v[0])) throw new Error("Cannot calculate");
    return Number(v[0].toPrecision(11)).toString();
  }
  function o(p) {
    if (p === "C") w(r, "");
    else if (p === "⌫") w(r, s(r).slice(0, -1), !0);
    else if (p === "=") try {
      w(r, i(s(r)), !0);
    } catch {
      l();
    }
    else p === "±" ? w(r, s(r).startsWith("-") ? s(r).slice(1) : "-" + s(r), !0) : w(r, s(r) + ({
      "÷": "/",
      "×": "*",
      "−": "-"
    }[p] || p));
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
  var u = GS(), f = A(u);
  Ge(f);
  var d = m(f, 2);
  it(d, 21, () => c, (p) => p[0], (p, h) => {
    var v = ZS(), b = D(v, !0);
    Z(() => {
      Je(v, 1, vr(s(h)[1])), J(v, "data-calc", s(h)[0]), L(b, s(h)[0]);
    }), M("click", v, () => o(s(h)[0])), N(p, v);
  }), k(d), k(u), Z(() => Fn(f, s(a) || s(n))), N(e, u), St();
}
Ut(["click"]);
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
function KS(e) {
  return new Promise((t) => {
    if (document.querySelector(`link[data-humming-asset="${e}"]`)) {
      t();
      return;
    }
    const r = document.createElement("link");
    r.rel = "stylesheet", r.href = e, r.dataset.hummingAsset = e, r.onload = () => t(), r.onerror = () => t(), document.head.append(r);
  });
}
function JS() {
  return Ja || (Ja = (async () => {
    const e = KS(ha("./assets/xterm/xterm.css"));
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
var _n = null;
async function YS() {
  return await Gp(), window.createNanoModule({
    nanoHooks: {
      readByte: () => _n ? _n.readByte() : Promise.resolve(-1),
      readPending: () => _n ? _n.readPending() : -1,
      write: (e, t) => _n?.write(e, t)
    },
    locateFile: (e) => ha("./assets/nano/" + e)
  });
}
async function XS(e) {
  const { shell: t, mount: r, onExit: n } = e;
  await Promise.all([JS(), Gp()]);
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
  const f = await YS(), d = await t.nanoMirror(), p = t.nanoSyncRoots(), h = new Set(d.directories);
  try {
    f.FS.mkdirTree("/home/hummingbird");
  } catch {
  }
  for (const $ of d.directories) try {
    f.FS.mkdirTree($);
  } catch {
  }
  for (const [$, we] of Object.entries(d.files)) try {
    f.FS.readFile($, { encoding: "utf8" }) !== we && f.FS.writeFile($, we);
  } catch {
    try {
      f.FS.writeFile($, we);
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
  const b = [], g = [];
  let x = !1, T = !1, y = !1, S = null, _ = null;
  const I = new TextDecoder("utf-8"), E = new TextEncoder(), z = { dispose() {
  } }, C = { dispose() {
  } }, W = typeof ResizeObserver < "u" ? new ResizeObserver(() => ie()) : null;
  let G = 0;
  function ie() {
    x || (G && cancelAnimationFrame(G), G = requestAnimationFrame(() => {
      G = 0, u();
    }));
  }
  function re($) {
    if (!x)
      for (const we of E.encode($)) g.length ? g.shift()(we) : b.push(we);
  }
  function U() {
    g.length && g.shift()(-2);
  }
  const _e = {
    readByte() {
      return b.length ? Promise.resolve(b.shift()) : x ? Promise.resolve(-1) : new Promise(($) => g.push($));
    },
    readPending() {
      return b.length ? b.shift() : -1;
    },
    write($, we) {
      const ee = I.decode(we, { stream: !0 });
      ee && (ee.includes("\x1B[?1049h") && (y = !0), l.write(ee), y && ee.includes("\x1B[?1049l") && !S && !x && (S = setTimeout(() => {
        Ee(0, "");
      }, 60)));
    }
  };
  _n = _e, z.dispose = l.onData(($) => re($)).dispose, C.dispose = l.onResize(() => {
    if (!(!T || x)) {
      try {
        f._nano_send_winch?.();
      } catch {
      }
      U();
    }
  }).dispose, W && W.observe(r);
  async function ue() {
    const $ = [], we = [], ee = /* @__PURE__ */ new Set(), ae = /* @__PURE__ */ new Map(), Oe = (he) => {
      let Pe = [];
      try {
        Pe = f.FS.readdir(he);
      } catch {
        return;
      }
      for (const De of Pe) {
        if (De === "." || De === "..") continue;
        const te = he === "/" ? "/" + De : he + "/" + De;
        let fe;
        try {
          fe = f.FS.stat(te);
        } catch {
          continue;
        }
        if (f.FS.isDir(fe.mode))
          ee.has(te) || (ee.add(te), Oe(te));
        else try {
          const Ae = f.FS.readFile(te, { encoding: "utf8" });
          typeof Ae == "string" && ae.set(te, Ae);
        } catch {
        }
      }
    };
    for (const he of p) try {
      f.FS.isDir(f.FS.stat(he).mode) && Oe(he);
    } catch {
    }
    for (const he of ee)
      h.has(he) || he === "/home/hummingbird" || he === "/home/hummingbird/Workspace" || he === "/tmp" || await t.nanoMakeDir(he);
    for (const [he, Pe] of ae)
      if (!(he.endsWith(".swp") || /\/\.[^/]+\.swp$/.test(he)) && !(Object.prototype.hasOwnProperty.call(d.files, he) && d.files[he] === Pe))
        try {
          await t.nanoWrite(he, Pe), $.push(he);
        } catch {
        }
    for (const he of Object.keys(d.files))
      if (!ae.has(he) && p.some((Pe) => he === Pe || he.startsWith(Pe + "/")))
        try {
          await t.nanoDelete(he), we.push(he);
        } catch {
        }
    return {
      changed: $,
      removed: we
    };
  }
  async function Ee($, we) {
    if (x) return;
    x = !0, T = !1, S && clearTimeout(S), _ && clearTimeout(_), G && cancelAnimationFrame(G), W?.disconnect();
    try {
      z.dispose();
    } catch {
    }
    try {
      C.dispose();
    } catch {
    }
    for (const ae of g.splice(0)) ae(-1);
    _n === _e && (_n = null);
    let ee = [];
    try {
      const ae = await ue();
      ee = [...ae.changed, ...ae.removed];
    } catch {
    }
    try {
      l.write(`\r
`);
    } catch {
    }
    await new Promise((ae) => setTimeout(ae, 30));
    try {
      l.dispose();
    } catch {
    }
    n({
      exitCode: $,
      message: we,
      changed: ee
    });
  }
  try {
    l.focus();
  } catch {
  }
  const Ce = t.nanoResolveArgs(e.args);
  T = !0;
  try {
    f.callMain(Ce);
  } catch ($) {
    return await Ee(1, $ instanceof Error ? $.message : String($)), {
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
    x || Fe() || Ee(1, y ? "" : "GNU nano exited before the interface opened.");
  }, 1200);
  function Fe() {
    return y ? !0 : g.length > 0 || b.length > 0;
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
      if (!x) {
        x = !0, T = !1;
        for (const $ of g.splice(0)) $(-1);
        _n === _e && (_n = null), W?.disconnect(), ue().catch(() => {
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
var QS = /* @__PURE__ */ H(`<style>.os-root .os-window .console-app .terminal-floating-cursor {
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
    }</style>`), e2 = /* @__PURE__ */ H('<p class="terminal-banner">HummingOS terminal</p>'), t2 = /* @__PURE__ */ H('<p class="console-boot"> </p>'), r2 = /* @__PURE__ */ H('<div class="terminal-command-line"><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <span class="terminal-command-text"> </span></div>'), n2 = /* @__PURE__ */ H("<pre> </pre>"), i2 = /* @__PURE__ */ H('<div class="console-output" id="console-output" role="log" aria-label="Terminal scrollback"><!> <!> <!> <form><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <input id="console-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"/></form></div>'), o2 = /* @__PURE__ */ H('<div class="console-nano-loading" role="status">Starting GNU nano…</div>'), a2 = /* @__PURE__ */ H('<div class="console-nano-shell" data-console-nano="true"><!> <div class="console-nano-terminal"></div></div>'), s2 = /* @__PURE__ */ H('<div class="console-app" role="application" aria-label="Console"><!> <div class="terminal-context-menu" id="terminal-context-menu" role="menu" tabindex="-1"><button type="button" data-terminal-action="copy" role="menuitem">Copy selected text</button> <button type="button" data-terminal-action="paste" role="menuitem">Paste</button> <button type="button" data-terminal-action="select-all" role="menuitem">Select all</button> <div class="terminal-context-divider"></div> <button type="button" data-terminal-action="clear" role="menuitem">Clear scrollback</button> <button type="button" data-terminal-action="reset" role="menuitem">Reset terminal</button></div> <span aria-hidden="true"></span></div>');
function l2(e, t) {
  xt(t, !0);
  const r = cx(t.api), n = Si(() => Array.isArray(t.api.bootLog) ? t.api.bootLog : []);
  let i = /* @__PURE__ */ B($e([])), o = /* @__PURE__ */ B(!0), a = /* @__PURE__ */ B(!0), l = /* @__PURE__ */ B(!1), c = /* @__PURE__ */ B(""), u = /* @__PURE__ */ B($e(r.promptPath())), f = /* @__PURE__ */ B(!1), d = /* @__PURE__ */ B(0), p = /* @__PURE__ */ B(0), h = /* @__PURE__ */ B(!1), v = /* @__PURE__ */ B(null), b = /* @__PURE__ */ B(!1), g = /* @__PURE__ */ B(""), x = null, T, y, S, _, I, E, z = 0, C = !1;
  function W() {
    S && (S.scrollTop = S.scrollHeight);
  }
  function G() {
    w(f, !1);
  }
  function ie(j, Q) {
    if (!E || !y) return;
    const xe = 7, Ve = 2;
    E.style.left = Math.max(0, Math.min(Math.max(0, y.clientWidth - xe - 1), j)) + "px", E.style.top = Math.max(0, Math.min(Math.max(0, y.clientHeight - Ve), Q)) + "px", w(h, !0);
  }
  function re() {
    const j = _;
    if (!j?.isConnected || !y) {
      w(h, !1);
      return;
    }
    if (document.activeElement !== j) {
      w(h, !1);
      return;
    }
    const Q = document.createElement("canvas").getContext("2d");
    if (!Q) return;
    const xe = getComputedStyle(j);
    Q.font = `${xe.fontStyle} ${xe.fontWeight} ${xe.fontSize} ${xe.fontFamily}`;
    const Ve = j.getBoundingClientRect(), P = y.getBoundingClientRect(), X = j.selectionStart ?? j.value.length, ye = j.value.slice(0, X), le = parseFloat(xe.paddingLeft) || 0, ve = parseFloat(xe.fontSize) || 13;
    ie(Ve.left - P.left + le + Q.measureText(ye).width - j.scrollLeft, Ve.top - P.top + Ve.height - Math.max(3, Math.round(ve * 0.28)));
  }
  function U() {
    const j = _;
    if (!j || j.disabled || s(v)) return;
    j.focus({ preventScroll: !0 });
    const Q = j.value.length;
    try {
      j.setSelectionRange(Q, Q);
    } catch {
    }
    requestAnimationFrame(() => {
      C || re();
    });
  }
  function _e(j) {
    j.length && w(i, [...s(i), ...j], !0);
  }
  async function ue(j) {
    if (j.preventDefault(), s(l) || C) return;
    G();
    const Q = s(c).trim();
    if (!Q) {
      w(c, ""), await mr(), W(), U();
      return;
    }
    const xe = r.promptPath();
    w(l, !0);
    let Ve;
    try {
      Ve = await r.submit(Q);
    } catch (P) {
      if (C) return;
      w(l, !1), z += 1, _e([{
        id: -z,
        kind: "error",
        text: P instanceof Error ? P.message : String(P)
      }]), w(u, r.promptPath(), !0), w(c, ""), await mr(), W(), U();
      return;
    }
    if (!C) {
      if (Ve.run?.kind === "nano") {
        z += 1, _e([{
          id: -z,
          kind: "command",
          text: Q,
          promptPath: xe
        }]), w(u, r.promptPath(), !0), w(c, ""), w(l, !1), w(h, !1), G(), w(v, {
          args: Ve.run.args,
          cwd: Ve.run.cwd
        }, !0), w(b, !0), w(g, ""), await mr(), W(), await Ee();
        return;
      }
      Ve.clear ? (w(i, [], !0), w(o, !!Ve.showBanner, !0), w(a, !1)) : (z += 1, _e([{
        id: -z,
        kind: "command",
        text: Q,
        promptPath: xe
      }, ...Ve.entries])), w(u, r.promptPath(), !0), w(c, ""), w(l, !1), await mr(), W(), U();
    }
  }
  async function Ee() {
    const j = s(v);
    if (!(!j || !T))
      try {
        x && (x.kill(), x = null);
        const Q = await XS({
          shell: r,
          args: j.args,
          cwd: j.cwd,
          mount: T,
          onExit: (xe) => {
            Ce(xe);
          }
        });
        if (C || !s(v) || j !== s(v)) {
          Q.kill();
          return;
        }
        x = Q, w(b, !1), Q.focus();
      } catch (Q) {
        w(b, !1), x = null, await Ce({
          exitCode: 1,
          message: Q instanceof Error ? Q.message : String(Q),
          changed: []
        });
      }
  }
  async function Ce(j) {
    if (x = null, w(v, null), w(b, !1), C) return;
    const Q = j.changed.length ? " · " + j.changed.length + " file" + (j.changed.length === 1 ? "" : "s") + " saved" : "", xe = j.message ? j.message : "GNU nano closed" + Q;
    _e([{
      id: -++z,
      kind: j.exitCode ? "error" : "muted",
      text: xe
    }]), w(u, r.promptPath(), !0), await mr(), W(), U();
  }
  async function Fe(j) {
    if (requestAnimationFrame(() => {
      C || re();
    }), j.key === "ArrowUp") {
      const Q = r.historyUp();
      if (Q !== null) {
        j.preventDefault(), w(c, Q, !0), await mr();
        const xe = s(c).length;
        try {
          _.setSelectionRange(xe, xe);
        } catch {
        }
        requestAnimationFrame(() => re());
      }
    } else if (j.key === "ArrowDown") {
      const Q = r.historyDown();
      if (Q !== null) {
        j.preventDefault(), w(c, Q, !0), await mr();
        const xe = s(c).length;
        try {
          _.setSelectionRange(xe, xe);
        } catch {
        }
        requestAnimationFrame(() => re());
      }
    } else if (j.key === "Tab") {
      j.preventDefault();
      const Q = _?.selectionStart ?? s(c).length, xe = r.complete(s(c), Q);
      xe.printed && _e([{
        id: -++z,
        kind: "muted",
        text: xe.printed
      }]), w(c, xe.value, !0), await mr();
      try {
        _.setSelectionRange(xe.cursor, xe.cursor);
      } catch {
      }
      W(), re();
    } else (j.ctrlKey || j.metaKey) && j.key.toLowerCase() === "l" ? (j.preventDefault(), w(i, [], !0), w(o, !1), w(a, !1), await mr(), W(), U()) : j.key === "Escape" && G();
  }
  function $(j) {
    j.key === "Escape" && G();
  }
  async function we(j) {
    if (I?.contains(j.target)) return;
    if (s(v)) {
      if (j.target?.closest(".terminal-context-menu")) return;
      x?.focus();
      return;
    }
    const Q = _;
    if (!(!Q || Q.disabled)) {
      if (j.target === Q) {
        Q.focus({ preventScroll: !0 }), requestAnimationFrame(() => re());
        return;
      }
      window.getSelection()?.toString() || U();
    }
  }
  function ee(j) {
    if (s(f) && I && !I.contains(j.target) && G(), j.button !== 0 || s(v)) return;
    const Q = j.target;
    !Q || I?.contains(Q) || Q === _ && requestAnimationFrame(() => {
      C || re();
    });
  }
  function ae() {
    re();
  }
  function Oe(j) {
    j.target === _ && re();
  }
  function he(j) {
    j.target === _ && re();
  }
  function Pe(j) {
    const Q = j.relatedTarget;
    Q && y?.contains(Q) || w(h, !1);
  }
  function De() {
    document.activeElement === _ && requestAnimationFrame(() => {
      C || re();
    });
  }
  function te() {
    document.activeElement === _ && requestAnimationFrame(() => {
      C || re();
    });
  }
  function fe() {
    if (C || s(v)) return;
    const j = _;
    !j || j.disabled || (document.activeElement === j || document.activeElement === document.body ? U() : requestAnimationFrame(() => {
      C || re();
    }));
  }
  function Ae() {
    w(h, !1);
  }
  function We(j) {
    if (j.preventDefault(), !y) return;
    const Q = y.getBoundingClientRect();
    w(d, Math.max(4, Math.min(Q.width - 196, j.clientX - Q.left)), !0), w(p, Math.max(4, Math.min(Q.height - 214, j.clientY - Q.top)), !0), w(f, !0);
  }
  async function Re() {
    let j = (s(v) && x ? x.getSelection() : "") || window.getSelection()?.toString() || "";
    const Q = _;
    if (!j && Q && Q.selectionStart !== Q.selectionEnd && (j = Q.value.slice(Q.selectionStart ?? 0, Q.selectionEnd ?? 0)), !j) {
      t.api.showToast("Select terminal text to copy.");
      return;
    }
    try {
      await navigator.clipboard.writeText(j), t.api.showToast("Copied selected text.");
    } catch {
      const xe = document.createElement("textarea");
      xe.value = j, document.body.append(xe), xe.select();
      try {
        document.execCommand("copy"), t.api.showToast("Copied selected text.");
      } catch {
        t.api.showToast("Clipboard access was blocked.");
      }
      xe.remove();
    }
  }
  async function ot() {
    const j = _;
    if (!(!s(v) && !j))
      try {
        const Q = await navigator.clipboard.readText();
        if (s(v) && x) {
          x.focus(), x.paste(Q);
          return;
        }
        if (!j) return;
        j.focus();
        const xe = j.selectionStart ?? j.value.length, Ve = j.selectionEnd ?? j.value.length;
        j.setRangeText(Q, xe, Ve, "end"), w(c, j.value, !0), requestAnimationFrame(() => re());
      } catch {
        t.api.showToast("Clipboard access was blocked. Use Ctrl+V in the prompt.");
      }
  }
  function Tt() {
    if (!S) return;
    const j = document.createRange();
    j.selectNodeContents(S);
    const Q = window.getSelection();
    Q && (Q.removeAllRanges(), Q.addRange(j));
  }
  async function gt(j) {
    G(), !(s(v) && (j === "clear" || j === "reset" || j === "select-all")) && (j === "copy" ? await Re() : j === "paste" ? await ot() : j === "select-all" ? Tt() : j === "clear" ? (w(i, [], !0), w(o, !1), w(a, !1)) : j === "reset" && (w(i, [], !0), w(a, !1), w(o, !0), await mr(), W(), U()), (j === "copy" || j === "paste" || j === "select-all") && (await mr(), re()));
  }
  function bt(j) {
    const Q = j.target.closest("[data-terminal-action]");
    Q?.dataset.terminalAction && gt(Q.dataset.terminalAction);
  }
  br(() => {
    const j = () => {
      _ === document.activeElement && re();
    }, Q = () => {
      _ === document.activeElement && re();
    };
    return window.addEventListener("resize", j), window.addEventListener("focus", fe), window.addEventListener("blur", Ae), document.addEventListener("selectionchange", De), _?.addEventListener("scroll", Q, { passive: !0 }), W(), U(), () => {
      C = !0, x && (x.kill(), x = null), window.removeEventListener("resize", j), window.removeEventListener("focus", fe), window.removeEventListener("blur", Ae), document.removeEventListener("selectionchange", De), _?.removeEventListener("scroll", Q);
    };
  });
  var ce = s2();
  xh("sg1c37", (j) => {
    var Q = QS();
    N(j, Q);
  });
  var be = A(ce), Ne = (j) => {
    var Q = i2(), xe = A(Q), Ve = (Le) => {
      var st = e2();
      N(Le, st);
    };
    oe(xe, (Le) => {
      s(o) && Le(Ve);
    });
    var P = m(xe, 2), X = (Le) => {
      var st = qr(), ht = It(st);
      it(ht, 17, () => n, wo, (Vt, Cr) => {
        var Kt = t2(), qt = D(Kt, !0);
        Z((tr) => L(qt, tr), [() => sx(s(Cr))]), N(Vt, Kt);
      }), N(Le, st);
    };
    oe(P, (Le) => {
      s(a) && Le(X);
    });
    var ye = m(P, 2);
    it(ye, 17, () => s(i), (Le) => Le.id, (Le, st) => {
      var ht = qr(), Vt = It(ht), Cr = (qt) => {
        var tr = r2(), Er = A(tr), En = m(A(Er), 2), je = D(En, !0);
        Ir(), k(Er);
        var lt = m(Er, 2), Mt = D(lt, !0);
        k(tr), Z(() => {
          L(je, s(st).promptPath), L(Mt, s(st).text);
        }), N(qt, tr);
      }, Kt = (qt) => {
        var tr = n2(), Er = D(tr, !0);
        Z(() => {
          Je(tr, 1, "terminal-result" + (s(st).kind === "error" ? " terminal-error" : s(st).kind === "muted" ? " terminal-muted" : s(st).kind === "hummingfetch" ? " hummingfetch-output" : "")), L(Er, s(st).text);
        }), N(qt, tr);
      };
      oe(Vt, (qt) => {
        s(st).kind === "command" ? qt(Cr) : qt(Kt, -1);
      }), N(Le, ht);
    });
    var le = m(ye, 2), ve = A(le), q = m(A(ve), 2), me = D(q, !0);
    Ir(), k(ve);
    var ze = m(ve, 2);
    Ge(ze), ut(ze, (Le) => _ = Le, () => _), k(le), k(Q), ut(Q, (Le) => S = Le, () => S), Z(() => {
      Je(le, 1, vr(s(l) ? "console-form terminal-submitted-line" : "console-form")), L(me, s(u)), ze.disabled = s(l), Je(ze, 1, vr(s(l) ? "terminal-submitted-input" : void 0));
    }), Qt("scroll", Q, te), Qt("submit", le, ue), M("keydown", ze, Fe), Qt("select", ze, ae), cr(ze, () => s(c), (Le) => w(c, Le)), N(j, Q);
  }, Xe = (j) => {
    var Q = a2(), xe = A(Q), Ve = (X) => {
      var ye = o2();
      N(X, ye);
    };
    oe(xe, (X) => {
      s(b) && X(Ve);
    });
    var P = m(xe, 2);
    ut(P, (X) => T = X, () => T), k(Q), N(j, Q);
  };
  oe(be, (j) => {
    s(v) ? j(Xe, -1) : j(Ne);
  });
  var Qe = m(be, 2);
  ut(Qe, (j) => I = j, () => I);
  var qe = m(Qe, 2);
  ut(qe, (j) => E = j, () => E), k(ce), ut(ce, (j) => y = j, () => y), Z(() => {
    J(Qe, "hidden", !s(f)), Zn(Qe, `left:${s(d) ?? ""}px;top:${s(p) ?? ""}px`), Je(qe, 1, vr(s(h) ? "terminal-floating-cursor is-visible" : "terminal-floating-cursor"));
  }), M("contextmenu", ce, We), M("click", ce, we), M("pointerdown", ce, ee), M("keydown", ce, $), M("input", ce, ae), M("keyup", ce, Oe), M("focusin", ce, he), M("focusout", ce, Pe), M("click", Qe, bt), M("keydown", Qe, $), N(e, ce), St();
}
Ut([
  "contextmenu",
  "click",
  "pointerdown",
  "keydown",
  "input",
  "keyup",
  "focusin",
  "focusout"
]);
var Wl = /* @__PURE__ */ new Map(), c2 = /* @__PURE__ */ H('<button type="button"> </button>'), u2 = /* @__PURE__ */ H('<img alt=""/>'), f2 = /* @__PURE__ */ H('<button type="button" class="settings-picture-button">Remove picture</button>'), d2 = /* @__PURE__ */ H('<p class="settings-avatar-error" role="alert"> </p>'), h2 = /* @__PURE__ */ H("<option> </option>"), p2 = /* @__PURE__ */ H('<button type="button"><i></i> </button>'), m2 = /* @__PURE__ */ H('<label class="setting-range"><span><b>Monochrome icon color</b></span> <input id="monochrome-icon-color" type="color"/> <output> </output></label>'), v2 = /* @__PURE__ */ H('<img class="wall-swatch" alt="" loading="lazy" decoding="async"/>'), g2 = /* @__PURE__ */ H('<span class="wall-swatch wall-swatch-flurry" aria-hidden="true"></span>'), b2 = /* @__PURE__ */ H('<button type="button"><!> <b> </b></button>'), w2 = /* @__PURE__ */ H('<div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small> <button type="button" class="settings-link">Refresh</button></div>'), _2 = /* @__PURE__ */ H('<span class="settings-app-icon"><!></span>'), y2 = /* @__PURE__ */ H('<label><input type="checkbox"/> <span> </span></label>'), k2 = /* @__PURE__ */ H('<div class="settings-app-perms"></div>'), x2 = /* @__PURE__ */ H('<p class="settings-app-noperms">No permissions requested.</p>'), S2 = /* @__PURE__ */ H('<div class="settings-app-card"><div class="settings-app-head"><!> <div class="settings-app-title"><b> </b> <small> </small></div></div> <!> <div class="settings-app-actions"><button type="button">Open</button> <button type="button" class="settings-uninstall">Uninstall</button></div></div>'), A2 = /* @__PURE__ */ H('<div class="settings-apps"></div>'), I2 = /* @__PURE__ */ H('<p class="settings-apps-empty">No installed applications yet.</p>'), T2 = /* @__PURE__ */ H('<p class="settings-inline-note" id="disk-note"> </p>'), E2 = /* @__PURE__ */ H('<div class="settings-app"><aside class="settings-sidebar"><b>Settings</b> <label class="settings-search"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.6" fill="none" stroke="currentColor" stroke-width="1.5"></circle><path d="M10.5 10.5L14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg> <input id="settings-search" type="search" placeholder="Search settings" aria-label="Search settings" autocomplete="off" spellcheck="false"/></label> <!></aside> <div class="settings-page"><p class="settings-search-empty" id="settings-search-empty">No settings match your search.</p> <section class="settings-account" id="settings-account"><h2>Account</h2> <div class="settings-account-row"><span class="settings-account-avatar" aria-hidden="true"><!></span> <div class="settings-account-info"><b> </b></div> <button type="button" class="settings-signin" data-action="signin"> </button></div> <div class="settings-picture-actions"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden=""/> <button type="button" class="settings-picture-button"> </button> <!></div> <!> <label class="setting-check"><span><b>Login screen when HummingOS opens</b></span> <input id="lock-on-open" type="checkbox"/></label> <label class="setting-check settings-select-row"><span><b>Automatic locking</b></span> <select id="auto-lock-minutes"></select></label></section> <section id="settings-appearance"><h2>Appearance</h2> <div class="theme-grid"></div> <label class="setting-range"><span><b>Accent color</b></span> <input type="color" id="accent-color"/></label> <label class="setting-check settings-select-row"><span><b>Text size</b></span> <select id="font-scale"><option>Small (90%)</option><option>Normal (100%)</option><option>Large (110%)</option><option>Extra large (120%)</option></select></label> <label class="setting-check settings-select-row"><span><b>Desktop zoom</b></span> <select id="zoom-level"><option>75%</option><option>80%</option><option>90%</option><option>100%</option><option>110%</option><option>125%</option><option>150%</option></select></label> <label class="setting-check"><span><b>Hummingbird app icons</b></span> <input id="hummingbird-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Monochrome app icons</b></span> <input id="monochrome-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Colorize monochrome icons</b></span> <input id="monochrome-icon-tint" type="checkbox"/></label> <!> <label class="setting-range"><span><b>App icon size</b></span> <input id="app-icon-size" type="range" min="24" max="64" step="1"/> <output id="app-icon-size-value"> </output></label> <label class="setting-range"><span><b>App corner roundness</b></span> <input id="app-corner-radius" type="range" min="0" max="24" step="1"/> <output id="app-corner-radius-value"> </output></label> <label class="setting-range"><span><b>App icon roundness</b></span> <input id="app-icon-radius" type="range" min="0" max="50" step="1"/> <output id="app-icon-radius-value"> </output></label> <label class="setting-check"><span><b>Animations</b></span> <input id="animations" type="checkbox"/></label></section> <section id="settings-background"><h2>Desktop background</h2> <div class="wall-grid"></div> <div class="wall-apply-row"><span> </span> <button type="button" data-wall-apply="">Apply</button></div></section> <section id="settings-taskbar"><h2>Home taskbar</h2> <div class="theme-grid taskbar-mode-grid"><button type="button" data-taskbar-mode="docked"><i class="swatch docked"></i>Docked</button> <button type="button" data-taskbar-mode="floating"><i class="swatch floating"></i>Floating island</button></div> <label class="setting-check"><span><b>Island top bar</b><small>Show the clock, search and About bird in a full-width macOS-style bar at the top when the taskbar is a floating island.</small></span> <input id="island-top-bar" type="checkbox"/></label> <label class="setting-range"><span><b>Top bar transparency</b><small>Used by the full-width top bar.</small></span> <input id="top-bar-transparency" type="range" min="0" max="90" step="1"/> <output id="top-bar-transparency-value"> </output></label> <label class="setting-check"><span><b>Liquid glass</b><small>Applies to the Home taskbar and the top bar.</small></span> <input id="taskbar-liquid-glass" type="checkbox"/></label> <label class="setting-check"><span><b>Automatically hide Home taskbar</b></span> <input id="taskbar-autohide" type="checkbox"/></label> <label class="setting-range"><span><b>Taskbar transparency</b><small>Light theme starts solid white. Floating island and dark themes start at 45%.</small></span> <input id="taskbar-transparency" type="range" min="0" max="90" step="1"/> <output id="taskbar-transparency-value"> </output></label> <label class="setting-check"><span><b>Transparent app while dragging</b><small>The dragged app icon or window becomes transparent. The taskbar stays normal.</small></span> <input id="taskbar-drag-transparent" type="checkbox"/></label> <label class="setting-check settings-select-row"><span><b>Icon size</b></span> <select id="taskbar-icon-size"><option>Small</option><option>Normal</option><option>Large</option></select></label> <label class="setting-check"><span><b>Show seconds in clock</b></span> <input id="taskbar-show-seconds" type="checkbox"/></label> <label class="setting-check"><span><b>24-hour clock</b></span> <input id="clock-24h" type="checkbox"/></label></section> <section id="settings-desktop"><h2>Desktop</h2> <label class="setting-check"><span><b>Show desktop icons</b></span> <input id="show-desktop-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Reduce motion</b></span> <input id="reduce-motion" type="checkbox"/></label> <div class="settings-action-row"><button type="button" class="settings-startup">Reset desktop settings</button></div></section> <section id="settings-browser"><h2>Launch tab</h2> <label class="field"><b>Open HummingOS in</b> <select id="hummingos-launch-mode"><option>Normal page</option><option>about:blank</option><option>blob:</option></select></label> <p>When you revisit the HummingOS page, it shows a launch button for this mode. The button opens HummingOS in a new browser tab with a blob or about:blank address. Each launch gets a new blob address.</p></section> <section id="settings-applications"><h2>Applications</h2> <div class="settings-app-actions"><input type="file" accept=".hmng,application/x-hummingos-package" hidden=""/> <input type="file" accept=".html,.htm,text/html" hidden=""/> <button type="button" class="settings-startup">Install .hmng package</button> <button type="button" class="settings-startup">Import HTML app</button></div> <!> <!></section> <section id="settings-files"><h2>Files &amp; disk</h2> <label class="setting-range"><span><b>Disk size</b></span> <input id="disk-size" type="number" min="1" max="1024" step="1"/> <output>GB</output></label> <div class="settings-action-row"><button type="button" class="settings-startup" id="disk-apply"> </button> <button type="button" class="settings-startup">Refresh storage</button></div> <!> <div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small></div> <div class="settings-action-row"><button type="button" class="settings-startup settings-logout">Clear browser data</button></div></section> <section id="settings-network"><h2>Network</h2> <dl class="settings-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Origin</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div></dl> <p>Lightweight mode is in HummingWeb → Customize HummingProxy → Browsing mode. It loads sites directly with your internet connection and no proxy.</p></section> <section id="settings-about"><h2>About this desktop</h2> <div class="settings-action-row"><button type="button" data-action="logout" class="settings-startup settings-logout" title="Lock HummingOS and return to the login screen">Log out / Lock screen</button> <button type="button" data-action="startup" class="settings-startup">Return to startup</button></div></section></div></div>');
function O2(e, t) {
  xt(t, !0);
  let r = Vn(t, "controller", 7), n = /* @__PURE__ */ B(null);
  const i = /* @__PURE__ */ ge(() => s(n) ?? r().prefs.wallpaper);
  let o = /* @__PURE__ */ B($e({})), a, l, c, u = /* @__PURE__ */ B(""), f = /* @__PURE__ */ B(!1), d = /* @__PURE__ */ B(null), p = /* @__PURE__ */ B(!1), h = /* @__PURE__ */ B(null), v = /* @__PURE__ */ B(10), b = /* @__PURE__ */ B(!1), g = /* @__PURE__ */ B(""), x = /* @__PURE__ */ B("#2f7fb8"), T, y = /* @__PURE__ */ B("account"), S = /* @__PURE__ */ B(""), _ = /* @__PURE__ */ B(!1);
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
  ], E = {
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
  function z(R) {
    if (!T) return;
    const Y = R.trim().toLowerCase();
    let pe = !1;
    for (const Se of Array.from(T.querySelectorAll(":scope > section"))) {
      const yt = Se.querySelector("h2"), sr = !!(Y && (yt?.textContent || "").toLowerCase().includes(Y));
      let nr = !Y || sr;
      for (const Bt of Array.from(Se.children)) {
        if (Bt === yt) {
          Bt.hidden = !1;
          continue;
        }
        if (!(Bt instanceof HTMLElement)) continue;
        const Rr = !Y || sr || (Bt.textContent || "").toLowerCase().includes(Y);
        Bt.hidden = !Rr, Rr && (nr = !0);
      }
      Se.hidden = !nr, nr && (pe = !0);
      const dr = Se.id.replace(/^settings-/, ""), kr = document.querySelector(`[data-settings-jump="${dr}"]`);
      kr && (kr.hidden = !!Y && !nr);
    }
    w(_, !!Y && !pe, !0);
  }
  Gt(() => {
    z(s(S));
  });
  function C(R) {
    w(y, R, !0);
    const Y = document.getElementById("settings-" + R);
    if (!Y || !T) return;
    const pe = T.scrollTop + Y.getBoundingClientRect().top - T.getBoundingClientRect().top - 8;
    T.scrollTo({
      top: Math.max(0, pe),
      behavior: r().prefs.reduceMotion || !r().prefs.animations ? "auto" : "smooth"
    });
  }
  function W() {
    if (!T) return;
    const R = T.getBoundingClientRect().top;
    let Y = I[0];
    for (const pe of I) {
      const Se = document.getElementById("settings-" + pe);
      Se && Se.getBoundingClientRect().top - R <= 30 && (Y = pe);
    }
    Y !== s(y) && w(y, Y, !0);
  }
  const G = /* @__PURE__ */ ge(() => r().activeAccount), ie = /* @__PURE__ */ ge(() => r().apps.filter((R) => R.source !== "builtin")), re = /* @__PURE__ */ ge(() => !s(d)?.quota || !s(d)?.usage ? 0 : Math.min(100, Math.round(s(d).usage / s(d).quota * 1e3) / 10));
  function U(R) {
    const Y = Number(R) || 0;
    return Y < 1024 ? Y + " B" : Y < 1048576 ? (Y / 1024).toFixed(1) + " KB" : Y < 1073741824 ? (Y / 1048576).toFixed(1) + " MB" : (Y / 1073741824).toFixed(2) + " GB";
  }
  async function _e(R, Y) {
    if (s(o)[R]) return;
    const pe = Wl.get(R);
    if (pe) {
      w(o, {
        ...s(o),
        [R]: pe
      }, !0);
      return;
    }
    const Se = qp(R);
    if (Se)
      try {
        if (typeof createImageBitmap == "function") {
          const yt = await fetch(`./assets/wallpapers/${Y}`, { cache: "force-cache" });
          if (!yt.ok) throw new Error("HTTP " + yt.status);
          const sr = await yt.blob(), nr = await createImageBitmap(sr, {
            resizeWidth: 360,
            resizeHeight: 204,
            resizeQuality: "low"
          }), dr = document.createElement("canvas");
          dr.width = nr.width, dr.height = nr.height;
          const kr = dr.getContext("2d", { alpha: !1 });
          if (kr) {
            kr.drawImage(nr, 0, 0, dr.width, dr.height), nr.close?.();
            let Bt = await new Promise((Rr) => dr.toBlob(Rr, "image/webp", 0.58));
            if (Bt || (Bt = await new Promise((Rr) => dr.toBlob(Rr, "image/jpeg", 0.58))), Bt) {
              const Rr = URL.createObjectURL(Bt);
              Wl.set(R, Rr), w(o, {
                ...s(o),
                [R]: Rr
              }, !0);
              return;
            }
          }
          nr.close?.();
        }
        Wl.set(R, Se), w(o, {
          ...s(o),
          [R]: Se
        }, !0);
      } catch {
        w(o, {
          ...s(o),
          [R]: Se
        }, !0);
      }
  }
  async function ue() {
    try {
      w(d, await r().storage?.storageEstimate?.() || null, !0);
    } catch {
      w(d, null);
    }
    try {
      w(h, await navigator.storage?.persisted?.() ?? null, !0);
    } catch {
    }
    if (!s(g)) {
      const R = Math.max(10, Math.round((s(d)?.quota || 0) / 1073741824 * 10) / 10);
      w(v, r().prefs.virtualDiskGb || R, !0);
    }
  }
  async function Ee() {
    w(b, !0), w(g, "");
    const R = Math.max(1, Math.min(1024, Number(s(v)) || 10));
    w(v, R, !0);
    try {
      navigator.storage?.persist && await navigator.storage.persist(), w(h, await navigator.storage?.persisted?.() ?? s(h), !0);
      const Y = r().storage;
      Y?.setSystemMetadata && await Y.setSystemMetadata("virtualDiskGb", R), r().prefs.virtualDiskGb = R, r().savePrefs(), w(d, await r().storage?.storageEstimate?.() || s(d), !0);
      const pe = (s(d)?.quota || 0) / 1073741824;
      w(g, `Disk size set to ${R} GB in HummingOS. This browser allows about ${pe.toFixed(1)} GB of storage for this site, so the real limit is ${Math.min(R, pe).toFixed(1)} GB.`);
    } catch (Y) {
      w(g, Y instanceof Error ? Y.message : String(Y), !0);
    } finally {
      w(b, !1);
    }
  }
  async function Ce() {
    if (await r().confirm({
      title: "Clear all HummingOS data?",
      message: "This removes files, apps, accounts and settings stored in this browser.",
      confirmLabel: "Clear data",
      danger: !0
    }))
      try {
        if (navigator.storage?.getDirectory) {
          const R = await navigator.storage.getDirectory();
          for await (const [Y] of R.entries()) try {
            await R.removeEntry(Y, { recursive: !0 });
          } catch {
          }
        }
        r().showToast("Browser data cleared. Reload to start fresh.");
      } catch (R) {
        r().showToast(R instanceof Error ? R.message : String(R), "error");
      }
  }
  br(() => {
    let R = !1;
    return (async () => {
      for (const Y of da) {
        if (R) return;
        Y.file && await _e(Y.id, Y.file);
      }
    })(), ue(), (async () => {
      try {
        const Y = r().storage, pe = Number(await Y?.getSystemMetadata?.("virtualDiskGb", 0));
        pe > 0 ? w(v, pe, !0) : w(v, r().prefs.virtualDiskGb || s(v), !0), w(x, r().prefs.accentColor || "#2f7fb8", !0);
      } catch {
      }
    })(), () => {
      R = !0;
    };
  });
  function Fe() {
    r().setWallpaper(s(i)), r().showToast("Desktop background applied");
  }
  async function $(R) {
    const Y = R.currentTarget, pe = Y.files?.[0];
    if (Y.value = "", !(!pe || !s(G))) {
      w(u, ""), w(f, !0);
      try {
        await r().updateAvatar(s(G).id, pe);
      } catch (Se) {
        w(u, Se instanceof Error ? Se.message : String(Se), !0);
      } finally {
        w(f, !1);
      }
    }
  }
  async function we() {
    if (s(G)) {
      w(u, "");
      try {
        await r().removeAvatar(s(G).id);
      } catch (R) {
        w(u, R instanceof Error ? R.message : String(R), !0);
      }
    }
  }
  async function ee(R) {
    const Y = R.currentTarget, pe = Y.files?.[0];
    if (Y.value = "", !!pe) {
      w(p, !0);
      try {
        const Se = new Uint8Array(await pe.arrayBuffer());
        await r().promptInstallHmng(Se, pe.name);
      } catch (Se) {
        r().showToast(Se instanceof Error ? Se.message : String(Se), "error");
      } finally {
        w(p, !1);
      }
    }
  }
  async function ae(R) {
    const Y = R.currentTarget, pe = Y.files?.[0];
    if (Y.value = "", !!pe)
      try {
        if (pe.size > 4194304) throw new Error("HTML apps up to 4 MB can be imported here. Use an HMNG package for larger apps.");
        const Se = await pe.text();
        await r().installHtmlText(Se, pe.name);
      } catch (Se) {
        r().showToast(Se instanceof Error ? Se.message : String(Se), "error");
      }
  }
  function Oe(R, Y) {
    const pe = R.grantedPermissions || [], Se = pe.includes(Y) ? pe.filter((yt) => yt !== Y) : [...pe, Y];
    r().setAppPermissions(R.id, Se);
  }
  function he(R) {
    return R.runtime === "hmng" ? "HMNG executable" : "HTML application";
  }
  function Pe(R) {
    r().prefs.taskbarTransparencyCustom = !0, r().prefs.taskbarTransparency = Math.max(0, Math.min(90, Number(R) || 0));
  }
  function De(R) {
    r().prefs.topBarTransparency = Math.max(0, Math.min(90, Number(R) || 0));
  }
  function te(R) {
    r().prefs.appCornerRadius = Math.max(0, Math.min(24, Math.round(Number(R) || 0)));
  }
  function fe(R) {
    r().prefs.appIconRadius = Math.max(0, Math.min(50, Math.round(Number(R) || 0)));
  }
  function Ae(R) {
    r().prefs.appIconSize = Math.max(24, Math.min(64, Math.round(Number(R) || 0)));
  }
  var We = E2(), Re = A(We), ot = m(A(Re), 2), Tt = m(A(ot), 2);
  Ge(Tt), k(ot);
  var gt = m(ot, 2);
  it(gt, 17, () => I, wo, (R, Y) => {
    var pe = c2();
    let Se;
    var yt = D(pe, !0);
    Z(() => {
      J(pe, "data-settings-jump", s(Y)), Se = Je(pe, 1, "", null, Se, { active: s(y) === s(Y) }), L(yt, E[s(Y)] || s(Y));
    }), M("click", pe, () => C(s(Y))), N(R, pe);
  }), k(Re);
  var bt = m(Re, 2), ce = A(bt), be = m(ce, 2), Ne = m(A(be), 2), Xe = A(Ne), Qe = A(Xe), qe = (R) => {
    var Y = u2();
    Z(() => J(Y, "src", r().avatar)), N(R, Y);
  }, j = (R) => {
    var Y = tn();
    Z((pe) => L(Y, pe), [() => aa(r().displayName)]), N(R, Y);
  };
  oe(Qe, (R) => {
    r().avatar ? R(qe) : R(j, -1);
  }), k(Xe);
  var Q = m(Xe, 2), xe = A(Q), Ve = D(xe, !0);
  k(Q);
  var P = m(Q, 2), X = D(P, !0);
  k(Ne);
  var ye = m(Ne, 2), le = A(ye);
  ut(le, (R) => a = R, () => a);
  var ve = m(le, 2), q = D(ve, !0), me = m(ve, 2), ze = (R) => {
    var Y = f2();
    Z(() => Y.disabled = s(f)), M("click", Y, we), N(R, Y);
  };
  oe(me, (R) => {
    s(G)?.avatar && R(ze);
  }), k(ye);
  var Le = m(ye, 2), st = (R) => {
    var Y = d2(), pe = D(Y, !0);
    Z(() => L(pe, s(u))), N(R, Y);
  };
  oe(Le, (R) => {
    s(u) && R(st);
  });
  var ht = m(Le, 2), Vt = m(A(ht), 2);
  Ge(Vt), k(ht);
  var Cr = m(ht, 2), Kt = m(A(Cr), 2);
  it(Kt, 21, () => Hx, (R) => R.value, (R, Y) => {
    var pe = h2(), Se = D(pe, !0), yt = {};
    Z((sr) => {
      L(Se, s(Y).label), yt !== (yt = sr) && (pe.value = (pe.__value = yt) ?? "");
    }, [() => String(s(Y).value)]), N(R, pe);
  }), k(Kt);
  var qt;
  Bi(Kt), k(Cr), k(be);
  var tr = m(be, 2), Er = m(A(tr), 2);
  it(Er, 21, () => Tu, (R) => R.id, (R, Y) => {
    var pe = p2(), Se = A(pe), yt = m(Se, 1, !0);
    k(pe), Z(() => {
      Je(pe, 1, vr(r().prefs.theme === s(Y).id ? "selected" : "")), J(pe, "data-theme-choice", s(Y).id), Je(Se, 1, `swatch ${s(Y).id ?? ""}`), L(yt, s(Y).label);
    }), M("click", pe, () => r().setTheme(s(Y).id)), N(R, pe);
  }), k(Er);
  var En = m(Er, 2), je = m(A(En), 2);
  Ge(je), k(En);
  var lt = m(En, 2), Mt = m(A(lt), 2), Dr = A(Mt);
  Dr.value = Dr.__value = "90";
  var ur = m(Dr);
  ur.value = ur.__value = "100";
  var Et = m(ur);
  Et.value = Et.__value = "110";
  var Jt = m(Et);
  Jt.value = Jt.__value = "120", k(Mt);
  var wr;
  Bi(Mt), k(lt);
  var un = m(lt, 2), _r = m(A(un), 2), ar = A(_r);
  ar.value = ar.__value = "75";
  var On = m(ar);
  On.value = On.__value = "80";
  var Oi = m(On);
  Oi.value = Oi.__value = "90";
  var Pi = m(Oi);
  Pi.value = Pi.__value = "100";
  var Mi = m(Pi);
  Mi.value = Mi.__value = "110";
  var Pn = m(Mi);
  Pn.value = Pn.__value = "125";
  var fn = m(Pn);
  fn.value = fn.__value = "150", k(_r);
  var Mn;
  Bi(_r), k(un);
  var Nn = m(un, 2), Ni = m(A(Nn), 2);
  Ge(Ni), k(Nn);
  var zi = m(Nn, 2), Kn = m(A(zi), 2);
  Ge(Kn), k(zi);
  var dn = m(zi, 2), Jn = m(A(dn), 2);
  Ge(Jn), k(dn);
  var ro = m(dn, 2), Mo = (R) => {
    var Y = m2(), pe = m(A(Y), 2);
    Ge(pe);
    var Se = m(pe, 2), yt = D(Se, !0);
    k(Y), Z(() => {
      Fn(pe, r().prefs.monochromeIconColor), L(yt, r().prefs.monochromeIconColor);
    }), M("input", pe, (sr) => r().setPref("monochromeIconColor", sr.currentTarget.value)), N(R, Y);
  };
  oe(ro, (R) => {
    r().prefs.monochromeIconTint && R(Mo);
  });
  var Ci = m(ro, 2), zn = m(A(Ci), 2);
  Ge(zn);
  var Ke = m(zn, 2), ct = D(Ke);
  k(Ci);
  var yr = m(Ci, 2), fr = m(A(yr), 2);
  Ge(fr);
  var no = m(fr, 2), No = D(no);
  k(yr);
  var Di = m(yr, 2), Cn = m(A(Di), 2);
  Ge(Cn);
  var il = m(Cn, 2), zo = D(il);
  k(Di);
  var io = m(Di, 2), Co = m(A(io), 2);
  Ge(Co), k(io), k(tr);
  var Do = m(tr, 2), Lo = m(A(Do), 2);
  it(Lo, 21, () => da, (R) => R.id, (R, Y) => {
    var pe = b2(), Se = A(pe), yt = (kr) => {
      var Bt = v2();
      Z(() => {
        J(Bt, "src", s(o)[s(Y).id] || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="), J(Bt, "data-wallpaper-preview", s(Y).id);
      }), N(kr, Bt);
    }, sr = (kr) => {
      var Bt = g2();
      Z(() => J(Bt, "data-wallpaper-preview", s(Y).id)), N(kr, Bt);
    };
    oe(Se, (kr) => {
      s(Y).file ? kr(yt) : kr(sr, -1);
    });
    var nr = m(Se, 2), dr = D(nr, !0);
    k(pe), Z(() => {
      Je(pe, 1, vr(s(i) === s(Y).id ? "selected" : "")), J(pe, "data-wall-choice", s(Y).id), L(dr, s(Y).label);
    }), M("click", pe, () => {
      w(n, s(Y).id, !0);
    }), N(R, pe);
  }), k(Lo);
  var Ma = m(Lo, 2), Na = A(Ma), ol = D(Na, !0), za = m(Na, 2);
  k(Ma), k(Do);
  var Ro = m(Do, 2), Fo = m(A(Ro), 2), Ho = A(Fo), O = m(Ho, 2);
  k(Fo);
  var F = m(Fo, 2), V = m(A(F), 2);
  Ge(V), k(F);
  var ne = m(F, 2), ke = m(A(ne), 2);
  Ge(ke);
  var Ie = m(ke, 2), Me = D(Ie);
  k(ne);
  var rt = m(ne, 2), Ze = m(A(rt), 2);
  Ge(Ze), k(rt);
  var Be = m(rt, 2), mt = m(A(Be), 2);
  Ge(mt), k(Be);
  var Ft = m(Be, 2), pt = m(A(Ft), 2);
  Ge(pt);
  var Ht = m(pt, 2), Nt = D(Ht);
  k(Ft);
  var wt = m(Ft, 2), rr = m(A(wt), 2);
  Ge(rr), k(wt);
  var Yr = m(wt, 2), Yt = m(A(Yr), 2), Dn = A(Yt);
  Dn.value = Dn.__value = "small";
  var Ln = m(Dn);
  Ln.value = Ln.__value = "normal";
  var oo = m(Ln);
  oo.value = oo.__value = "large", k(Yt);
  var ao;
  Bi(Yt), k(Yr);
  var so = m(Yr, 2), Li = m(A(so), 2);
  Ge(Li), k(so);
  var Ca = m(so, 2), lo = m(A(Ca), 2);
  Ge(lo), k(Ca), k(Ro);
  var jo = m(Ro, 2), Bo = m(A(jo), 2), _t = m(A(Bo), 2);
  Ge(_t), k(Bo);
  var vt = m(Bo, 2), Lr = m(A(vt), 2);
  Ge(Lr), k(vt);
  var Ri = m(vt, 2), Fi = D(Ri);
  k(jo);
  var $o = m(jo, 2), Yn = m(A($o), 2), Rn = m(A(Yn), 2), al = A(Rn);
  al.value = al.__value = "normal";
  var sl = m(al);
  sl.value = sl.__value = "about:blank";
  var Nu = m(sl);
  Nu.value = Nu.__value = "blob", k(Rn);
  var Da;
  Bi(Rn), k(Yn), Ir(2), k($o);
  var ll = m($o, 2), cl = m(A(ll), 2), ul = A(cl);
  ut(ul, (R) => l = R, () => l);
  var fl = m(ul, 2);
  ut(fl, (R) => c = R, () => c);
  var dl = m(fl, 2), zu = m(dl, 2);
  k(cl);
  var Cu = m(cl, 2), gm = (R) => {
    var Y = w2(), pe = A(Y), Se = D(pe), yt = m(pe, 2), sr = D(yt, !0), nr = m(yt, 2);
    k(Y), Z((dr) => {
      Zn(Se, `width:${s(re)}%`), L(sr, dr);
    }, [() => s(d)?.quota ? `${U(s(d).usage)} used of ${U(s(d).quota)}` : "Storage usage is not available."]), M("click", nr, () => {
      ue();
    }), N(R, Y);
  };
  oe(Cu, (R) => {
    r().storage?.storageEstimate && R(gm);
  });
  var bm = m(Cu, 2), wm = (R) => {
    var Y = A2();
    it(Y, 21, () => s(ie), (pe) => pe.id, (pe, Se) => {
      var yt = S2(), sr = A(yt), nr = A(sr), dr = (Fr) => {
        var Xr = _2(), Wo = A(Xr);
        xn(Wo, {
          get app() {
            return s(Se);
          },
          get hummingbird() {
            return r().prefs.hummingbirdIcons;
          }
        }), k(Xr), N(Fr, Xr);
      }, kr = /* @__PURE__ */ ge(() => Es(s(Se)));
      oe(nr, (Fr) => {
        s(kr) && Fr(dr);
      });
      var Bt = m(nr, 2), Rr = A(Bt), jm = D(Rr, !0), Bm = m(Rr, 2), $m = D(Bm);
      k(Bt), k(sr);
      var $u = m(sr, 2), Wm = (Fr) => {
        var Xr = k2();
        it(Xr, 20, () => s(Se).permissions, (Wo) => Wo, (Wo, Uo) => {
          var Ra = y2(), Fa = A(Ra);
          Ge(Fa);
          var Zm = m(Fa, 2), Gm = D(Zm, !0);
          k(Ra), Z((Vm, Km, Jm) => {
            J(Ra, "title", Vm), hr(Fa, Km), L(Gm, Jm);
          }, [
            () => yc(Uo)?.description || "",
            () => (s(Se).grantedPermissions || []).includes(Uo),
            () => yc(Uo)?.title || Uo
          ]), M("change", Fa, () => Oe(s(Se), Uo)), N(Wo, Ra);
        }), k(Xr), N(Fr, Xr);
      }, Um = (Fr) => {
        var Xr = x2();
        N(Fr, Xr);
      };
      oe($u, (Fr) => {
        s(Se).permissions.length ? Fr(Wm) : Fr(Um, -1);
      });
      var Wu = m($u, 2), Uu = A(Wu), qm = m(Uu, 2);
      k(Wu), k(yt), Z((Fr, Xr) => {
        L(jm, s(Se).name), L($m, `v${s(Se).version ?? ""} · ${Fr ?? ""} · ${Xr ?? ""}${s(Se).signed ? " · signed" : ""}`);
      }, [() => he(s(Se)), () => s(Se).source === "custom" ? "HTML/custom app" : s(Se).packageSize ? U(s(Se).packageSize) : "installed"]), M("click", Uu, () => r().openApp(s(Se).id)), M("click", qm, () => {
        r().uninstallApp(s(Se).id);
      }), N(pe, yt);
    }), k(Y), N(R, Y);
  }, _m = (R) => {
    var Y = I2();
    N(R, Y);
  };
  oe(bm, (R) => {
    s(ie).length ? R(wm) : R(_m, -1);
  }), k(ll);
  var hl = m(ll, 2), pl = m(A(hl), 2), ml = m(A(pl), 2);
  Ge(ml), Ir(2), k(pl);
  var vl = m(pl, 2), La = A(vl), ym = D(La, !0), km = m(La, 2);
  k(vl);
  var Du = m(vl, 2), xm = (R) => {
    var Y = T2(), pe = D(Y, !0);
    Z(() => L(pe, s(g))), N(R, Y);
  };
  oe(Du, (R) => {
    s(g) && R(xm);
  });
  var gl = m(Du, 2), Lu = A(gl), Sm = D(Lu), Am = m(Lu, 2), Im = D(Am);
  k(gl);
  var Tm = m(gl, 2), Em = D(Tm);
  k(hl);
  var bl = m(hl, 2), Ru = m(A(bl), 2), wl = A(Ru), Om = m(A(wl)), Pm = D(Om, !0);
  k(wl);
  var _l = m(wl, 2), Mm = m(A(_l)), Nm = D(Mm, !0);
  k(_l);
  var yl = m(_l, 2), zm = m(A(yl)), Cm = D(zm, !0);
  k(yl);
  var kl = m(yl, 2), Dm = m(A(kl)), Lm = D(Dm, !0);
  k(kl);
  var Fu = m(kl, 2), Rm = m(A(Fu)), Fm = D(Rm, !0);
  k(Fu), k(Ru), Ir(2), k(bl);
  var Hu = m(bl, 2), ju = m(A(Hu), 2), Bu = A(ju), Hm = m(Bu, 2);
  k(ju), k(Hu), k(bt), ut(bt, (R) => T = R, () => T), k(We), Z((R, Y, pe, Se) => {
    J(ce, "hidden", !s(_)), L(Ve, r().displayName), L(X, s(G) ? "Switch account" : "Sign in"), ve.disabled = !s(G) || s(f), L(q, s(f) ? "Saving picture…" : s(G)?.avatar ? "Change picture" : "Choose profile picture"), hr(Vt, r().prefs.lockOnOpen), qt !== (qt = R) && (Kt.value = (Kt.__value = qt) ?? "", ii(Kt, qt)), Fn(je, s(x)), wr !== (wr = Y) && (Mt.value = (Mt.__value = wr) ?? "", ii(Mt, wr)), Mn !== (Mn = pe) && (_r.value = (_r.__value = Mn) ?? "", ii(_r, Mn)), hr(Ni, r().prefs.hummingbirdIcons), hr(Kn, r().prefs.monochromeIcons), hr(Jn, r().prefs.monochromeIconTint), Fn(zn, r().prefs.appIconSize), L(ct, `${r().prefs.appIconSize ?? ""}px`), Fn(fr, r().prefs.appCornerRadius), L(No, `${r().prefs.appCornerRadius ?? ""}px`), Fn(Cn, r().prefs.appIconRadius), L(zo, `${r().prefs.appIconRadius ?? ""}%`), hr(Co, r().prefs.animations), L(ol, s(i) === r().prefs.wallpaper ? "Current background" : "Background selected — not applied yet"), za.disabled = s(i) === r().prefs.wallpaper, Je(Ho, 1, vr(r().prefs.taskbarMode === "docked" ? "selected" : "")), Je(O, 1, vr(r().prefs.taskbarMode === "floating" ? "selected" : "")), hr(V, r().prefs.islandTopBar), Fn(ke, r().prefs.topBarTransparency), L(Me, `${r().prefs.topBarTransparency ?? ""}%`), hr(Ze, r().prefs.taskbarLiquidGlass), hr(mt, r().prefs.taskbarAutoHide), Fn(pt, r().taskbarTransparencyEffective), L(Nt, `${r().taskbarTransparencyEffective ?? ""}%`), hr(rr, r().prefs.taskbarDragTransparent), ao !== (ao = r().prefs.taskbarIconSize) && (Yt.value = (Yt.__value = ao) ?? "", ii(Yt, ao)), hr(Li, r().prefs.taskbarShowSeconds), hr(lo, r().prefs.clock24Hour), hr(_t, r().prefs.showDesktopIcons), hr(Lr, r().prefs.reduceMotion), Da !== (Da = r().prefs.browserOpenMode) && (Rn.value = (Rn.__value = Da) ?? "", ii(Rn, Da)), dl.disabled = s(p), zu.disabled = s(p), Fn(ml, s(v)), La.disabled = s(b), L(ym, s(b) ? "Applying…" : "Set disk size"), Zn(Sm, `width:${s(re)}%`), L(Im, `${Se ?? ""} · ${r().storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"}${s(h) === null ? "" : s(h) ? " · persistent" : " · best effort"}`), L(Pm, r().networkInfo.protocol), L(Nm, r().networkInfo.host || "Local file"), L(Cm, r().networkInfo.origin), L(Lm, r().networkInfo.proxy), L(Fm, r().networkInfo.webSocket);
  }, [
    () => String(r().prefs.autoLockMinutes),
    () => String(r().prefs.fontScale),
    () => String(r().prefs.zoomLevel),
    () => s(d)?.quota ? `${U(s(d).usage)} used of ${U(s(d).quota)} available (${s(re)}%)` : "Storage usage is not available in this browser."
  ]), cr(Tt, () => s(S), (R) => w(S, R)), Qt("scroll", bt, W), M("click", P, () => r().openSignInPrompt()), M("change", le, $), M("click", ve, () => a?.click()), M("change", Vt, (R) => r().setLockOnOpen(R.currentTarget.checked)), M("change", Kt, (R) => r().setAutoLockMinutes(Number(R.currentTarget.value))), M("input", je, (R) => {
    w(x, R.currentTarget.value, !0), r().setPref("accentColor", s(x));
  }), M("change", Mt, (R) => r().setPref("fontScale", Number(R.currentTarget.value))), M("change", _r, (R) => r().setZoomLevel(Number(R.currentTarget.value))), M("change", Ni, (R) => r().setPref("hummingbirdIcons", R.currentTarget.checked)), M("change", Kn, (R) => r().setPref("monochromeIcons", R.currentTarget.checked)), M("change", Jn, (R) => r().setPref("monochromeIconTint", R.currentTarget.checked)), M("input", zn, (R) => Ae(Number(R.currentTarget.value))), M("change", zn, () => r().savePrefs()), M("input", fr, (R) => te(Number(R.currentTarget.value))), M("change", fr, () => r().savePrefs()), M("input", Cn, (R) => fe(Number(R.currentTarget.value))), M("change", Cn, () => r().savePrefs()), M("change", Co, (R) => r().setPref("animations", R.currentTarget.checked)), M("click", za, Fe), M("click", Ho, () => r().setPref("taskbarMode", "docked")), M("click", O, () => r().setPref("taskbarMode", "floating")), M("change", V, (R) => r().setPref("islandTopBar", R.currentTarget.checked)), M("input", ke, (R) => De(Number(R.currentTarget.value))), M("change", ke, () => r().savePrefs()), M("change", Ze, (R) => r().setPref("taskbarLiquidGlass", R.currentTarget.checked)), M("change", mt, (R) => r().setPref("taskbarAutoHide", R.currentTarget.checked)), M("input", pt, (R) => Pe(Number(R.currentTarget.value))), M("change", pt, () => r().savePrefs()), M("change", rr, (R) => r().setPref("taskbarDragTransparent", R.currentTarget.checked)), M("change", Yt, (R) => r().setPref("taskbarIconSize", R.currentTarget.value)), M("change", Li, (R) => r().setPref("taskbarShowSeconds", R.currentTarget.checked)), M("change", lo, (R) => r().setPref("clock24Hour", R.currentTarget.checked)), M("change", _t, (R) => r().setPref("showDesktopIcons", R.currentTarget.checked)), M("change", Lr, (R) => r().setReduceMotion(R.currentTarget.checked)), M("click", Fi, () => {
    r().resetPrefs(), w(x, r().prefs.accentColor, !0), r().showToast("Desktop settings reset");
  }), M("change", Rn, (R) => {
    r().prefs.browserOpenMode = R.currentTarget.value, r().savePrefs();
  }), M("change", ul, ee), M("change", fl, ae), M("click", dl, () => l?.click()), M("click", zu, () => c?.click()), M("input", ml, (R) => {
    w(v, Number(R.currentTarget.value) || 10, !0);
  }), M("click", La, Ee), M("click", km, () => {
    ue();
  }), M("click", Em, () => {
    Ce();
  }), M("click", Bu, () => r().logout()), M("click", Hm, () => r().returnToStartup()), N(e, We), St();
}
Ut([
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
      const p = l++;
      if (p >= r.length) return;
      const h = r[p], v = zs(e.folder, h.path);
      try {
        const b = await fetch(Qp(e, h.path), { cache: "no-store" });
        if (!b.ok) throw new Error("HTTP " + b.status);
        const g = b.clone();
        await n.put(v, g), i.push(v), a += Number(h.size) || Number(b.headers.get("content-length")) || 0;
      } catch (b) {
        c = c || `${h.path}: ${b instanceof Error ? b.message : String(b)}`;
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
    const p = em(e);
    if (p && !r.some((h) => h.path === (e.coverPath || "cover.png"))) try {
      const h = await fetch(p, { cache: "no-store" });
      h.ok && await n.put(om(e), h.clone());
    } catch {
    }
  } catch (p) {
    throw await Promise.all(i.map((h) => n.delete(h).catch(() => !1))), p;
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
var U2 = /* @__PURE__ */ H(`<style>.games-app{display:flex;flex-direction:column;height:100%;min-height:0;background:var(--desk-panel, #f6f8fa);color:var(--desk-text, #1d2731);font:12px/1.4 system-ui, -apple-system, "Segoe UI", Arial, sans-serif}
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
    @media (prefers-reduced-motion: reduce){.games-card{transition:none}.games-card:hover{transform:none}}</style>`), q2 = /* @__PURE__ */ H("<option> </option>"), Z2 = /* @__PURE__ */ H('<select aria-label="Game HTML file"></select>'), G2 = /* @__PURE__ */ H('<button type="button" class="games-btn" disabled=""> </button>'), V2 = /* @__PURE__ */ H('<button type="button" class="games-btn danger">Remove download</button>'), K2 = /* @__PURE__ */ H('<button type="button" class="games-btn primary">Download offline</button>'), J2 = /* @__PURE__ */ H('<div class="games-error" style="padding:6px 12px"> </div>'), Y2 = /* @__PURE__ */ H('<iframe allow="fullscreen; autoplay; gamepad; clipboard-read; clipboard-write; pointer-lock" allowfullscreen=""></iframe>'), X2 = /* @__PURE__ */ H('<div class="games-empty"><b> </b> <span>Turn on internet and download this game to play it offline.</span> <button type="button" class="games-btn">Back to games</button></div>'), Q2 = /* @__PURE__ */ H('<div class="games-viewer"><div class="games-viewer-bar"><button type="button" class="games-btn">← Back</button> <div class="games-viewer-title"><b> </b> <small> </small></div> <!> <button type="button" class="games-btn">Reload</button> <button type="button" class="games-btn">Run through proxy</button> <!></div> <!> <div class="games-viewer-frame"><!></div></div>'), eA = /* @__PURE__ */ H("<span>· saved list</span>"), tA = /* @__PURE__ */ H("<span> </span>"), rA = /* @__PURE__ */ H("<span>· offline player starting…</span>"), nA = /* @__PURE__ */ H('<div class="games-offline-note"><b>Offline play:</b> <span>Press Download on any game. It stays in this browser and works without internet.</span></div>'), iA = /* @__PURE__ */ H('<div class="games-loading">Loading games…</div>'), oA = /* @__PURE__ */ H('<div class="games-empty"><b>Could not load games</b> <span> </span> <button type="button" class="games-btn">Try again</button></div>'), aA = /* @__PURE__ */ H('<div class="games-empty"><b> </b> <span> </span></div>'), sA = /* @__PURE__ */ H('<img alt="" loading="lazy" decoding="async"/>'), lA = /* @__PURE__ */ H('<span class="games-offline-badge">Offline</span>'), cA = /* @__PURE__ */ H('<div class="games-progress" aria-label="Download progress"><i></i></div> <small> </small>', 1), uA = /* @__PURE__ */ H('<div class="games-error"> </div>'), fA = /* @__PURE__ */ H("<small> </small>"), dA = /* @__PURE__ */ H('<button type="button" disabled=""> </button>'), hA = /* @__PURE__ */ H('<button type="button" title="Remove offline download">Remove</button>'), pA = /* @__PURE__ */ H('<button type="button">Download</button>'), mA = /* @__PURE__ */ H('<article class="games-card"><div class="games-cover" role="button" tabindex="0"><!> <!></div> <div class="games-card-info"><div class="games-card-title" role="button" tabindex="0"> </div> <!> <div class="games-card-actions"><button type="button" class="play">Play</button> <!></div></div></article>'), vA = /* @__PURE__ */ H('<div class="games-grid"></div> <div class="games-sentinel" aria-hidden="true"></div>', 1), gA = /* @__PURE__ */ H('<div class="games-header"><div class="games-title"><b>Games</b> <small> </small></div> <div class="games-controls"><label class="games-search"><span aria-hidden="true">⌕</span> <input type="search" placeholder="Search games" aria-label="Search games" autocomplete="off" spellcheck="false"/></label> <select aria-label="Sort games"><option>A to Z</option><option>Z to A</option></select> <div class="games-filter" role="group" aria-label="Filter games"><button type="button">All</button> <button type="button"> </button></div> <button type="button" class="games-btn" title="Refresh game list">Refresh</button></div></div> <div><span> </span> <!> <!> <!></div> <div class="games-body"><!> <!></div>', 1), bA = /* @__PURE__ */ H('<div class="games-app" role="application" aria-label="Games"><!></div>');
function wA(e, t) {
  xt(t, !0);
  let r = /* @__PURE__ */ B($e([])), n = /* @__PURE__ */ B(!0), i = /* @__PURE__ */ B(""), o = /* @__PURE__ */ B(!1), a = /* @__PURE__ */ B(""), l = /* @__PURE__ */ B("az"), c = /* @__PURE__ */ B("all"), u = /* @__PURE__ */ B(60), f = /* @__PURE__ */ B($e(typeof navigator > "u" ? !0 : navigator.onLine)), d = /* @__PURE__ */ B($e({})), p = /* @__PURE__ */ B($e({})), h = /* @__PURE__ */ B($e({})), v = /* @__PURE__ */ B(!1), b = /* @__PURE__ */ B(""), g = /* @__PURE__ */ B("index.html"), x = /* @__PURE__ */ B(0), T = /* @__PURE__ */ B($e({})), y = /* @__PURE__ */ B("grid"), S = /* @__PURE__ */ B(void 0), _ = /* @__PURE__ */ B(void 0);
  const I = /* @__PURE__ */ ge(() => s(r).find((te) => te.folder === s(b)) || null), E = /* @__PURE__ */ ge(() => s(b) ? s(d)[s(b)] : void 0), z = /* @__PURE__ */ ge(() => Object.keys(s(d)).length), C = /* @__PURE__ */ ge(() => {
    const te = s(a).trim().toLowerCase(), fe = s(r).filter((Ae) => s(c) === "offline" && !s(d)[Ae.folder] ? !1 : te ? `${Ae.title} ${Ae.folder} ${Ae.searchText || ""}`.toLowerCase().includes(te) : !0);
    return s(l) === "az" ? fe : [...fe].sort((Ae, We) => We.title.localeCompare(Ae.title, void 0, {
      sensitivity: "base",
      numeric: !0
    }));
  }), W = /* @__PURE__ */ ge(() => s(C).slice(0, s(u)));
  function G() {
    s(u) < s(C).length && w(u, Math.min(s(C).length, s(u) + 60), !0);
  }
  Gt(() => {
    const te = s(S), fe = s(_);
    if (!te || !fe || typeof IntersectionObserver > "u") return;
    const Ae = new IntersectionObserver((We) => {
      We.some((Re) => Re.isIntersecting) && G();
    }, {
      root: te,
      rootMargin: "0px 0px 220px 0px",
      threshold: 0.01
    });
    return Ae.observe(fe), () => Ae.disconnect();
  });
  function ie(te, fe = "info") {
    t.controller.showToast(te, fe);
  }
  async function re(te = !1) {
    w(n, !0), w(i, "");
    try {
      const fe = await C2();
      w(r, fe.games, !0), w(o, fe.fromCache, !0), w(u, 60), te && ie(fe.fromCache ? "Loaded the saved game list" : `Loaded ${fe.games.length} games`);
    } catch (fe) {
      w(i, fe instanceof Error ? fe.message : String(fe), !0), te && ie("Could not refresh games: " + s(i), "error");
    } finally {
      w(n, !1);
    }
  }
  function U(te, fe) {
    w(b, te.folder, !0);
    const Ae = fe || Ns(te);
    w(g, te.htmlFiles.includes(Ae) ? Ae : Ns(te), !0), w(y, "viewer"), w(x, s(x) + 1);
  }
  function _e() {
    w(y, "grid"), w(b, "");
  }
  function ue(te, fe) {
    return s(d)[te.folder] && s(v) || s(d)[te.folder] && !s(f) ? zs(te.folder, fe) : s(f) ? pd(te, fe) : "";
  }
  const Ee = /* @__PURE__ */ ge(() => s(I) ? ue(s(I), s(g)) : "");
  async function Ce(te) {
    if (!s(p)[te.folder]) {
      w(h, {
        ...s(h),
        [te.folder]: ""
      }, !0), w(p, {
        ...s(p),
        [te.folder]: {
          folder: te.folder,
          completed: 0,
          total: 0,
          current: "",
          bytes: 0
        }
      }, !0);
      try {
        const fe = await $2(te, (Ae) => {
          w(p, {
            ...s(p),
            [te.folder]: Ae
          }, !0);
        });
        w(d, {
          ...s(d),
          [te.folder]: fe
        }, !0), ie(`${te.title} is ready offline (${fe.fileCount} files)`);
      } catch (fe) {
        const Ae = fe instanceof Error ? fe.message : String(fe);
        w(h, {
          ...s(h),
          [te.folder]: Ae
        }, !0), ie(`Could not download ${te.title}: ${Ae}`, "error");
      } finally {
        const fe = { ...s(p) };
        delete fe[te.folder], w(p, fe, !0);
      }
    }
  }
  async function Fe(te) {
    s(p)[te.folder] || (w(d, await B2(te.folder), !0), ie(`${te.title} removed from offline games`));
  }
  function $(te) {
    return s(d)[te.folder] ? om(te) : em(te);
  }
  function we() {
    if (!s(I)) return;
    if (!s(f)) {
      ie("Connect to the internet to run games through the proxy.", "error");
      return;
    }
    const te = pd(s(I), s(g));
    if (!te) return;
    t.controller.openApp("browser");
    let fe = 0;
    const Ae = setInterval(() => {
      const We = document.querySelector(".hummingweb-app-frame");
      let Re = null;
      try {
        Re = We?.contentWindow;
      } catch {
      }
      Re && typeof Re.HummingWebOpenThroughProxy == "function" ? (clearInterval(Ae), Re.HummingWebOpenThroughProxy(te), ie(`${s(I).title} opened in HummingWeb through the proxy`)) : ++fe > 80 && (clearInterval(Ae), ie("HummingWeb did not become ready. Try again.", "error"));
    }, 150);
  }
  let ee = () => {
    w(f, !0);
  }, ae = () => {
    w(f, !1);
  };
  br(() => {
    w(d, Pu(), !0), window.addEventListener("online", ee), window.addEventListener("offline", ae), re(), lm().then((te) => {
      w(v, te, !0), te && w(x, s(x) + 1);
    });
  }), Ai(() => {
    window.removeEventListener("online", ee), window.removeEventListener("offline", ae);
  });
  var Oe = bA();
  xh("l21uzv", (te) => {
    var fe = U2();
    N(te, fe);
  });
  var he = A(Oe), Pe = (te) => {
    var fe = Q2(), Ae = A(fe), We = A(Ae), Re = m(We, 2), ot = A(Re), Tt = D(ot, !0), gt = m(ot, 2), bt = D(gt, !0);
    k(Re);
    var ce = m(Re, 2), be = (ve) => {
      var q = Z2();
      it(q, 20, () => s(I).htmlFiles, (ze) => ze, (ze, Le) => {
        var st = q2(), ht = D(st, !0), Vt = {};
        Z(() => {
          L(ht, Le), Vt !== (Vt = Le) && (st.value = (st.__value = Vt) ?? "");
        }), N(ze, st);
      }), k(q);
      var me;
      Bi(q), Z(() => {
        me !== (me = s(g)) && (q.value = (q.__value = me) ?? "", ii(q, me));
      }), M("change", q, (ze) => {
        w(g, ze.currentTarget.value, !0), w(x, s(x) + 1);
      }), N(ve, q);
    };
    oe(ce, (ve) => {
      s(I).htmlFiles.length > 1 && ve(be);
    });
    var Ne = m(ce, 2), Xe = m(Ne, 2), Qe = m(Xe, 2), qe = (ve) => {
      var q = G2(), me = D(q, !0);
      Z((ze) => L(me, ze), [() => s(p)[s(I).folder].total ? Math.round(s(p)[s(I).folder].completed / s(p)[s(I).folder].total * 100) + "%" : "Starting…"]), N(ve, q);
    }, j = (ve) => {
      var q = V2();
      M("click", q, () => {
        Fe(s(I));
      }), N(ve, q);
    }, Q = (ve) => {
      var q = K2();
      Z((me) => q.disabled = me, [() => !s(f) || !!s(h)[s(I).folder]]), M("click", q, () => {
        Ce(s(I));
      }), N(ve, q);
    };
    oe(Qe, (ve) => {
      s(p)[s(I).folder] ? ve(qe) : s(E) ? ve(j, 1) : ve(Q, -1);
    }), k(Ae);
    var xe = m(Ae, 2), Ve = (ve) => {
      var q = J2(), me = D(q, !0);
      Z(() => L(me, s(h)[s(I).folder])), N(ve, q);
    };
    oe(xe, (ve) => {
      s(h)[s(I).folder] && ve(Ve);
    });
    var P = m(xe, 2), X = A(P), ye = (ve) => {
      var q = qr(), me = It(q);
      yh(me, () => `${s(I).folder}:${s(g)}:${s(E)?.downloadedAt || 0}:${s(x)}`, (ze) => {
        var Le = Y2();
        Z(() => {
          J(Le, "title", s(I).title), J(Le, "src", s(Ee));
        }), N(ze, Le);
      }), N(ve, q);
    }, le = (ve) => {
      var q = X2(), me = A(q), ze = D(me), Le = m(me, 4);
      k(q), Z(() => L(ze, `${s(I).title ?? ""} is not downloaded.`)), M("click", Le, _e), N(ve, q);
    };
    oe(X, (ve) => {
      s(Ee) ? ve(ye) : ve(le, -1);
    }), k(P), k(fe), Z(() => {
      L(Tt, s(I).title), L(bt, s(E) ? "Playing downloaded copy" : s(f) ? "Playing from the game CDN" : "Not downloaded"), Xe.disabled = !s(f), J(Xe, "title", s(f) ? "Open this game in HummingWeb through the proxy" : "Connect to the internet to run games through the proxy");
    }), M("click", We, _e), M("click", Ne, () => {
      w(x, s(x) + 1);
    }), M("click", Xe, we), N(te, fe);
  }, De = (te) => {
    var fe = gA(), Ae = It(fe), We = A(Ae), Re = m(A(We), 2), ot = D(Re, !0);
    k(We);
    var Tt = m(We, 2), gt = A(Tt), bt = m(A(gt), 2);
    Ge(bt), k(gt);
    var ce = m(gt, 2), be = A(ce);
    be.value = be.__value = "az";
    var Ne = m(be);
    Ne.value = Ne.__value = "za", k(ce), Bi(ce);
    var Xe = m(ce, 2), Qe = A(Xe);
    let qe;
    var j = m(Qe, 2);
    let Q;
    var xe = D(j);
    k(Xe);
    var Ve = m(Xe, 2);
    k(Tt), k(Ae);
    var P = m(Ae, 2);
    let X;
    var ye = A(P), le = D(ye, !0), ve = m(ye, 2), q = (je) => {
      var lt = eA();
      N(je, lt);
    };
    oe(ve, (je) => {
      s(o) && je(q);
    });
    var me = m(ve, 2), ze = (je) => {
      var lt = tA(), Mt = D(lt);
      Z(() => L(Mt, `· ${s(z) ?? ""} offline`)), N(je, lt);
    };
    oe(me, (je) => {
      s(z) && je(ze);
    });
    var Le = m(me, 2), st = (je) => {
      var lt = rA();
      N(je, lt);
    };
    oe(Le, (je) => {
      !s(v) && s(z) && je(st);
    }), k(P);
    var ht = m(P, 2), Vt = A(ht), Cr = (je) => {
      var lt = nA();
      N(je, lt);
    };
    oe(Vt, (je) => {
      s(z) === 0 && s(f) && je(Cr);
    });
    var Kt = m(Vt, 2), qt = (je) => {
      var lt = iA();
      N(je, lt);
    }, tr = (je) => {
      var lt = oA(), Mt = m(A(lt), 2), Dr = D(Mt, !0), ur = m(Mt, 2);
      k(lt), Z(() => L(Dr, s(i))), M("click", ur, () => {
        re(!0);
      }), N(je, lt);
    }, Er = (je) => {
      var lt = aA(), Mt = A(lt), Dr = D(Mt, !0), ur = m(Mt, 2), Et = D(ur, !0);
      k(lt), Z(() => {
        L(Dr, s(c) === "offline" ? "No offline games yet" : "No games match your search"), L(Et, s(c) === "offline" ? "Download a game while online so it appears here." : "Try another name.");
      }), N(je, lt);
    }, En = (je) => {
      var lt = vA(), Mt = It(lt);
      it(Mt, 21, () => s(W), (ur) => ur.folder, (ur, Et) => {
        const Jt = /* @__PURE__ */ ge(() => s(p)[s(Et).folder]), wr = /* @__PURE__ */ ge(() => s(d)[s(Et).folder]), un = /* @__PURE__ */ ge(() => $(s(Et)));
        var _r = mA(), ar = A(_r), On = A(ar), Oi = (Ke) => {
          var ct = sA();
          Z(() => J(ct, "src", s(un))), Qt("error", ct, () => {
            w(T, {
              ...s(T),
              [s(Et).folder]: !0
            }, !0);
          }), po(ct), N(Ke, ct);
        };
        oe(On, (Ke) => {
          s(un) && !s(T)[s(Et).folder] && Ke(Oi);
        });
        var Pi = m(On, 2), Mi = (Ke) => {
          var ct = lA();
          N(Ke, ct);
        };
        oe(Pi, (Ke) => {
          s(wr) && Ke(Mi);
        }), k(ar);
        var Pn = m(ar, 2), fn = A(Pn), Mn = D(fn, !0), Nn = m(fn, 2), Ni = (Ke) => {
          var ct = cA(), yr = It(ct), fr = D(yr), no = m(yr, 2), No = D(no);
          Z((Di, Cn) => {
            Zn(fr, Di), L(No, `${s(Jt).total ? `Files ${s(Jt).completed}/${s(Jt).total}` : "Preparing…"}${Cn ?? ""}`);
          }, [() => `width:${s(Jt).total ? Math.round(s(Jt).completed / s(Jt).total * 100) : 0}%`, () => s(Jt).current ? ` · ${s(Jt).current.split("/").pop()}` : ""]), N(Ke, ct);
        }, zi = (Ke) => {
          var ct = uA(), yr = D(ct, !0);
          Z(() => L(yr, s(h)[s(Et).folder])), N(Ke, ct);
        }, Kn = (Ke) => {
          var ct = fA(), yr = D(ct);
          Z((fr) => L(yr, `${s(wr).fileCount ?? ""} files · ${fr ?? ""} saved`), [() => W2(s(wr).bytes)]), N(Ke, ct);
        };
        oe(Nn, (Ke) => {
          s(Jt) ? Ke(Ni) : s(h)[s(Et).folder] ? Ke(zi, 1) : s(wr) && Ke(Kn, 2);
        });
        var dn = m(Nn, 2), Jn = A(dn), ro = m(Jn, 2), Mo = (Ke) => {
          var ct = dA(), yr = D(ct, !0);
          Z((fr) => L(yr, fr), [() => s(Jt).total ? Math.round(s(Jt).completed / s(Jt).total * 100) + "%" : "…"]), N(Ke, ct);
        }, Ci = (Ke) => {
          var ct = hA();
          M("click", ct, () => {
            Fe(s(Et));
          }), N(Ke, ct);
        }, zn = (Ke) => {
          var ct = pA();
          Z(() => {
            J(ct, "title", s(f) ? "Download this game for offline play" : "Connect to the internet to download"), ct.disabled = !s(f);
          }), M("click", ct, () => {
            Ce(s(Et));
          }), N(Ke, ct);
        };
        oe(ro, (Ke) => {
          s(Jt) ? Ke(Mo) : s(wr) ? Ke(Ci, 1) : Ke(zn, -1);
        }), k(dn), k(Pn), k(_r), Z(() => {
          J(ar, "aria-label", `Play ${s(Et).title}`), L(Mn, s(Et).title);
        }), M("click", ar, () => U(s(Et))), M("keydown", ar, (Ke) => {
          (Ke.key === "Enter" || Ke.key === " ") && (Ke.preventDefault(), U(s(Et)));
        }), M("click", fn, () => U(s(Et))), M("keydown", fn, (Ke) => {
          Ke.key === "Enter" && U(s(Et));
        }), M("click", Jn, () => U(s(Et))), N(ur, _r);
      }), k(Mt);
      var Dr = m(Mt, 2);
      ut(Dr, (ur) => w(_, ur), () => s(_)), N(je, lt);
    };
    oe(Kt, (je) => {
      s(n) && !s(r).length ? je(qt) : s(i) && !s(r).length ? je(tr, 1) : s(C).length ? je(En, -1) : je(Er, 2);
    }), k(ht), ut(ht, (je) => w(S, je), () => s(S)), Z(() => {
      L(ot, s(r).length ? `${s(r).length} games found` : "Loading games…"), qe = Je(Qe, 1, "", null, qe, { active: s(c) === "all" }), Q = Je(j, 1, "", null, Q, { active: s(c) === "offline" }), L(xe, `Offline${s(z) ? ` (${s(z)})` : ""}`), Ve.disabled = s(n), X = Je(P, 1, "games-banner", null, X, { offline: !s(f) }), L(le, s(f) ? "Download a game to play it without internet." : "You are offline. Downloaded games still work.");
    }), M("input", bt, () => {
      w(u, 60);
    }), cr(bt, () => s(a), (je) => w(a, je)), M("change", ce, () => {
      w(u, 60);
    }), fb(ce, () => s(l), (je) => w(l, ce.multiple ? Eg(s(l), je) : je)), M("click", Qe, () => {
      w(c, "all"), w(u, 60);
    }), M("click", j, () => {
      w(c, "offline"), w(u, 60);
    }), M("click", Ve, () => {
      re(!0);
    }), N(te, fe);
  };
  oe(he, (te) => {
    s(y) === "viewer" && s(I) ? te(Pe) : te(De, -1);
  }), k(Oe), N(e, Oe), St();
}
Ut([
  "click",
  "change",
  "input",
  "keydown"
]);
var Po = [
  0,
  97,
  115,
  109,
  1,
  0,
  0,
  0
], _A = [...Po], yA = [
  ...Po,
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
  ...Po,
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
  ...Po,
  5,
  4,
  1,
  3,
  1,
  1
], SA = [
  ...Po,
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
  ...Po,
  5,
  3,
  1,
  4,
  1
];
function ji(e) {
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
    core: t && ji(_A),
    gc: t && ji(kA),
    simd: t && ji(yA),
    threads: t && r && n && ji(xA),
    exceptions: t && ji(SA),
    componentModel: t && ji(AA),
    memory64: t && ji(IA),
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
    throw new se("HMNG_CAPABILITY", "No entry variant matches the capabilities of this browser.");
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
  throw new se("HMNG_MANIFEST_INVALID", "The manifest does not define an entry point.");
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
    for (const [c, u, f] of l)
      u && (t[Zl[c]] || n.includes(c) || (o ? i.push(`${f} is not available in this browser; the fallback build will be used.`) : (n.push(c), i.push(`This application needs ${f}, which this browser does not support.`))));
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
function md(e) {
  let t = String(e || "").replace(/\\/g, "/");
  for (; t.startsWith("./"); ) t = t.slice(2);
  return t = t.replace(/^\/+/, ""), !t || NA.has(t) || MA.some((r) => t.startsWith(r)) ? t : "app/" + t;
}
var um = `:root{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="light"]{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="dark"]{color-scheme:dark;--hummingos-bg:#1b2128;--hummingos-surface:#202730;--hummingos-surface-2:#252c35;--hummingos-text:#e7edf3;--hummingos-muted:#a9b5c0;--hummingos-border:#3a4652;--hummingos-accent:#5b9fd4;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#00000066}
html{background-color:var(--hummingos-bg);color:var(--hummingos-text)}`;
function Ji(e) {
  const t = (typeof e == "string" ? e : e && typeof e == "object" && "theme" in e ? String(e.theme ?? "") : "").trim().toLowerCase();
  return t === "night" || t === "graphite" || t === "forest" || t === "dark" ? "dark" : "light";
}
function Cs(e) {
  return Ji(e) === "dark" ? "#1b2128" : "#f4f7fb";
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
  const r = Ji(t), n = `<style id="hummingos-theme">${um}</style><script data-hummingos-theme-bootstrap>window.__HUMMINGOS_THEME__=${JSON.stringify(r)};${zA}<\/script>`, i = String(e ?? ""), o = /<head\b[^>]*>/i.exec(i);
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
function LA(e, t) {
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
async function RA(e, t) {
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
  }, c = (v) => {
    if (a) return;
    const b = l();
    if (b)
      try {
        b.postMessage(v, "*");
      } catch {
      }
  }, u = (v, b) => {
    c({
      __hummingosEvent: !0,
      token: i,
      name: v,
      detail: b === void 0 ? null : b
    });
  }, f = (v) => {
    if (!o.has(v)) throw new se("HMNG_PERMISSION_DENIED", `Permission "${v}" is not granted to "${e.app.name}". Enable it in HummingOS application settings.`);
  }, d = async (v, b) => {
    switch (v) {
      case "window.setTitle":
        return t.window.setTitle(String(b.title ?? "").slice(0, 120)), !0;
      case "window.minimize":
        return t.window.minimize(), !0;
      case "window.maximize":
        return t.window.maximize(), !0;
      case "window.restore":
        return t.window.restore(), !0;
      case "window.close":
        return t.window.close(), !0;
      case "window.resize": {
        const g = Math.max(160, Math.min(8192, Math.round(Number(b.width) || 0))), x = Math.max(160, Math.min(8192, Math.round(Number(b.height) || 0)));
        if (!Number.isFinite(g) || !Number.isFinite(x) || g <= 0 || x <= 0) throw new se("HMNG_BAD_REQUEST", "Window size must be a positive number.");
        return t.window.resize(g, x), !0;
      }
      case "notify":
        return f("notifications"), t.notify(String(b.title ?? "").slice(0, 120), b.body === void 0 || b.body === null ? void 0 : String(b.body).slice(0, 400)), !0;
      case "storage.get": {
        f("storage");
        const g = await t.storage.get(String(b.key ?? ""));
        return { value: g === void 0 ? null : g };
      }
      case "storage.set":
        return f("storage"), await t.storage.set(String(b.key ?? ""), b.value === void 0 ? null : b.value), !0;
      case "storage.delete":
        return f("storage"), await t.storage.delete(String(b.key ?? "")), !0;
      case "storage.keys":
        return f("storage"), { keys: await t.storage.keys() };
      case "storage.clear":
        return f("storage"), await t.storage.clear(), !0;
      case "fs.readFile": {
        f("storage");
        const g = await t.files.read(String(b.path ?? ""));
        if (g == null) return { data: null };
        const x = g instanceof Uint8Array ? g : new Uint8Array(g);
        return { data: xa(x) };
      }
      case "fs.writeFile": {
        f("storage");
        const g = String(b.path ?? ""), x = b.data === void 0 || b.data === null ? "" : String(b.data), T = b.encoding === "base64" ? Is(x) : x;
        return await t.files.write(g, T), !0;
      }
      case "fs.list":
        return f("storage"), { entries: await t.files.list(b.prefix ? String(b.prefix) : void 0) };
      case "fs.remove":
        return f("storage"), await t.files.remove(String(b.path ?? "")), !0;
      case "downloads.save": {
        f("downloads");
        const g = b.data === void 0 || b.data === null ? "" : String(b.data), x = b.encoding === "base64" ? Is(g) : new TextEncoder().encode(g), T = new Blob([x], { type: String(b.mime || "application/octet-stream") });
        return t.download(String(b.name || "download").replace(/[\\/:*?"<>|]/g, "_"), T), !0;
      }
      case "clipboard.readText":
        return f("clipboard.read"), { text: await t.clipboard.readText() };
      case "clipboard.writeText":
        return f("clipboard.write"), await t.clipboard.writeText(String(b.text ?? "")), !0;
      case "apps.open":
        return f("apps"), t.openApp(String(b.appId ?? "")), !0;
      case "apps.send":
        return f("apps"), t.messages.send(String(b.targetAppId ?? ""), b.payload === void 0 ? null : b.payload), !0;
      case "account.get":
        return f("account"), { account: await t.account() };
      case "theme.get":
        return { theme: t.theme() };
      case "permissions.request": {
        const g = String(b.permission || "");
        return o.has(g) ? { granted: !0 } : {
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
          g = new URL(String(b.url ?? ""));
        } catch {
          throw new se("HMNG_BAD_REQUEST", "Network requests need an absolute http or https URL.");
        }
        if (g.protocol !== "http:" && g.protocol !== "https:") throw new se("HMNG_PERMISSION_DENIED", `The "${g.protocol}" URL scheme is not allowed for network requests.`);
        if (r.allowedHosts && r.allowedHosts.length && !LA(g.hostname, r.allowedHosts)) throw new se("HMNG_PERMISSION_DENIED", `"${g.hostname}" is not in the allowed host list of this application.`);
        const x = {};
        if (b.headers && typeof b.headers == "object") for (const [_, I] of Object.entries(b.headers)) x[_] = String(I);
        const T = {
          method: String(b.method || "GET").toUpperCase(),
          headers: x,
          body: b.body === null || b.body === void 0 ? null : String(b.body)
        }, y = r.fetch ? await r.fetch(g.href, T) : await RA(g.href, T), S = r.maxFetchBytes || DA;
        if (y.bytes.byteLength > S) throw new se("HMNG_BAD_REQUEST", "The network response is too large for a sandboxed application.");
        return {
          ok: y.ok,
          status: y.status,
          statusText: y.statusText,
          url: y.url,
          headers: y.headers,
          body: xa(y.bytes)
        };
      }
      case "dialog.message": {
        const g = String(b.title ?? "").slice(0, 120), x = String(b.text ?? "").slice(0, 2e3);
        return r.dialogMessage ? await r.dialogMessage(g, x) : t.notify(g || e.app.name, x), { ok: !0 };
      }
      default:
        throw new se("HMNG_BAD_REQUEST", `Unknown HummingOS SDK method: "${v}".`);
    }
  }, p = (v) => {
    if (a) return;
    const b = l();
    if (!b || v.source !== b) return;
    const g = v.data;
    if (!g || typeof g != "object" || g.__hummingos !== !0 || g.token !== i) return;
    const x = g.id, T = String(g.method || ""), y = g.params && typeof g.params == "object" ? g.params : {};
    Promise.resolve().then(() => d(T, y)).then((S) => c({
      __hummingosReply: !0,
      token: i,
      id: x,
      ok: !0,
      result: S === void 0 ? null : S
    }), (S) => c({
      __hummingosReply: !0,
      token: i,
      id: x,
      ok: !1,
      error: {
        message: Ah(S),
        code: Nb(S) ? S.code : "HMNG_ERROR"
      }
    }));
  };
  window.addEventListener("message", p);
  const h = [];
  try {
    if (typeof t.onThemeChange == "function") {
      const v = t.onThemeChange((b) => u("theme", { theme: b }));
      typeof v == "function" && h.push(v);
    }
  } catch {
  }
  try {
    if (t.messages && typeof t.messages.subscribe == "function") {
      const v = t.messages.subscribe((b, g) => u("app-message", {
        from: b,
        payload: g
      }));
      typeof v == "function" && h.push(v);
    }
  } catch {
  }
  return {
    attach(v, b) {
      n = v, i = b;
    },
    setPermissions(v) {
      o = new Set(v || []), u("permissions", { permissions: Array.from(o) });
    },
    sendEvent: u,
    dispose() {
      if (!a) {
        a = !0, window.removeEventListener("message", p);
        for (const v of h.splice(0)) try {
          v();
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
})();`, BA = /(\b(?:import|export)\s+(?:[^'";]*?\s+from\s+)?)(['"])([^'"\n]+)\2/g, $A = /(\bimport\s*\(\s*)(['"])([^'"\n]+)\2/g, WA = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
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
  let i = e.replace(BA, (o, a, l, c) => {
    const u = n(c);
    return u === c ? o : `${a}${l}${u}${l}`;
  });
  return i = i.replace($A, (o, a, l, c) => {
    const u = n(c);
    return u === c ? o : `${a}${l}${u}${l}`;
  }), i;
}
function pa(e, t) {
  return `data:${el(e)};base64,${xa(t[e])}`;
}
function Wi(e, t, r) {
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
  return e.replace(WA, (n, i, o) => {
    const a = Wi(o, t, r);
    return a ? `url("${pa(a, r)}")` : n;
  });
}
function UA(e, t, r) {
  return e.split(",").map((n) => {
    const i = n.trim();
    if (!i) return i;
    const o = i.split(/\s+/), a = Wi(o[0], t, r);
    return a && (o[0] = pa(a, r)), o.join(" ");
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
  const p = [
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
    `frame-src ${p.join(" ")}`,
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
function fm() {
  const e = globalThis.crypto;
  if (e?.getRandomValues) {
    const t = /* @__PURE__ */ new Uint8Array(16);
    return e.getRandomValues(t), Array.from(t, (r) => r.toString(16).padStart(2, "0")).join("");
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function GA(e, t, r) {
  const n = ed(e.name), i = "hmng:/" + r;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${n}</title><style>html,body{margin:0;height:100%;font-family:system-ui,sans-serif}#hmng-root{height:100%}</style></head>
<body data-hmng-entry="${t}"><div id="hmng-root"></div>
<script type="module">import '${ed(i)}';<\/script>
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
    const v = h.getAttribute("href") || "", b = Wi(v, l, r);
    if (!b) {
      /^(https?:)?\/\//i.test(v) && h.remove();
      continue;
    }
    const g = o.createElement("style"), x = h.getAttribute("media");
    x && g.setAttribute("media", x), g.setAttribute("data-hmng-href", v), g.textContent = Oc(rn(r[b]), b, r), h.replaceWith(g);
  }
  for (const h of Array.from(o.querySelectorAll("style"))) h.textContent = Oc(h.textContent || "", l, r);
  for (const h of Array.from(o.querySelectorAll("script"))) {
    const v = h.getAttribute("src");
    if (v) {
      const x = Wi(v, l, r);
      if (!x) {
        /^(https?:)?\/\//i.test(v) && h.remove();
        continue;
      }
      const T = String(h.getAttribute("type") || "").toLowerCase(), y = o.createElement("script");
      T === "module" && y.setAttribute("type", "module");
      const S = rn(r[x]);
      y.textContent = T === "module" || /^(text|application)\/(javascript|ecmascript)/.test(T) || !T ? Ec(S, x, r) : S, h.replaceWith(y);
      continue;
    }
    const b = String(h.getAttribute("type") || "").toLowerCase(), g = h.textContent || "";
    (b === "module" || /\bimport\s*[({'"]/.test(g)) && (h.textContent = Ec(g, l, r));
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
  ]) for (const b of Array.from(o.querySelectorAll(`${h}[${v}]`))) {
    const g = Wi(b.getAttribute(v) || "", l, r);
    g && b.setAttribute(v, pa(g, r));
  }
  for (const h of Array.from(o.querySelectorAll("link[href]"))) {
    if (String(h.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const v = Wi(h.getAttribute("href") || "", l, r);
    v && h.setAttribute("href", pa(v, r));
  }
  for (const h of Array.from(o.querySelectorAll("img[srcset], source[srcset]"))) {
    const v = h.getAttribute("srcset") || "";
    h.setAttribute("srcset", UA(v, l, r));
  }
  for (const h of Array.from(o.querySelectorAll("use, image"))) for (const v of ["href", "xlink:href"]) {
    const b = h.getAttribute(v);
    if (!b) continue;
    const g = b.indexOf("#"), x = g >= 0 ? b.slice(0, g) : b, T = g >= 0 ? b.slice(g) : "", y = Wi(x, l, r);
    y && h.setAttribute(v, pa(y, r) + T);
  }
  const c = o.createElement("meta");
  c.setAttribute("http-equiv", "Content-Security-Policy"), c.setAttribute("content", n.csp);
  const u = o.createElement("script");
  u.setAttribute("type", "application/json"), u.setAttribute("id", "hmng-vfs"), u.textContent = n.payloadJson;
  const f = o.createElement("style");
  f.setAttribute("data-hmng", "theme"), f.textContent = n.themeCss;
  const d = o.createElement("script");
  d.setAttribute("data-hmng", "bootstrap"), d.textContent = ZA;
  const p = o.createElement("script");
  return p.setAttribute("data-hmng", "sdk"), p.textContent = n.sdkSource, VA(o, [
    c,
    u,
    f,
    d,
    p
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
    const a = e[o], l = el(o), c = o.toLowerCase();
    c.endsWith(".css") ? i.files[o] = {
      encoding: "text",
      data: Oc(rn(a), o, e),
      mime: l
    } : /\.m?js$/i.test(c) ? i.files[o] = {
      encoding: "text",
      data: Ec(rn(a), o, e),
      mime: "text/javascript"
    } : b1(o) && l !== "application/wasm" ? i.files[o] = {
      encoding: "text",
      data: rn(a),
      mime: l
    } : i.files[o] = {
      encoding: "base64",
      data: xa(a),
      mime: l
    };
  }
  return i;
}
async function YA(e, t) {
  const r = {};
  for (const [n, i] of Object.entries(e.imports || {})) {
    let o = null;
    if (typeof t == "function" ? o = await t(i) : t && (o = t[i] ?? null), !o) throw new se("HMNG_UNSUPPORTED_RUNTIME", `This application needs the shared runtime module "${i}" for "${n}", but it is not available.`);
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
  const { manifest: a, files: l, entry: c, features: u } = e, f = Ji(vd(t.host)), d = JA(l, n, i, f), p = JSON.stringify(d).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  let h;
  c.kind === "html" ? h = rn(l[c.path] || /* @__PURE__ */ new Uint8Array()) : h = GA(a, c.kind, c.path);
  const v = HA({
    token: n,
    app: {
      id: a.id,
      name: a.name,
      version: a.version
    },
    permissions: o,
    theme: f,
    wasmFeatures: { ...u }
  }), b = KA(h, c.path, l, {
    manifest: a,
    csp: qA(a, o),
    payloadJson: p,
    sdkSource: v,
    themeCss: um
  }), g = document.createElement("iframe");
  g.className = "hmng-app-frame", g.title = t.title || a.name || a.id, g.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups allow-downloads"), g.setAttribute("allow", "fullscreen; autoplay; clipboard-read; clipboard-write"), g.dataset.hmngApp = a.id, g.style.cssText = `display:block;width:100%;height:100%;border:0;background:${Cs(f)};color-scheme:${f}`, t.container.appendChild(g);
  const x = {
    ...t.host,
    app: {
      id: a.id,
      name: a.name,
      version: a.version
    },
    permissions: o,
    theme: () => Ji(vd(t.host)),
    onThemeChange: (I) => {
      if (typeof t.host.onThemeChange != "function") return () => {
      };
      const E = t.host.onThemeChange((z) => {
        const C = Ji(z);
        try {
          g.style.background = Cs(C), g.style.colorScheme = C;
        } catch {
        }
        I(C);
      });
      return typeof E == "function" ? E : () => {
      };
    }
  };
  let T;
  try {
    T = FA({
      iframe: g,
      token: n,
      app: x.app,
      host: x,
      permissions: o,
      extras: {
        wasmFeatures: () => ({ ...u }),
        fetch: t.fetch,
        dialogMessage: t.dialogMessage,
        allowedHosts: a.network?.allowedHosts,
        maxFetchBytes: t.maxFetchBytes
      }
    });
  } catch (I) {
    throw g.remove(), I;
  }
  const y = (I) => {
    try {
      if (I.source !== g.contentWindow) return;
    } catch {
      return;
    }
    const E = I.data;
    if (!(!E || E.__hummingosRuntime !== !0 || E.token !== n)) {
      if (E.type === "error") {
        const z = String(E.message || "Application error");
        console.error(`[HMNG] ${a.name}: ${z}`), t.onError?.(z);
      }
      if (E.type === "homekey") {
        const z = String(E.phase || "");
        try {
          window.dispatchEvent(new CustomEvent("hummingos-home-key", { detail: {
            phase: z,
            repeat: E.repeat === !0
          } }));
        } catch {
        }
      }
    }
  };
  window.addEventListener("message", y);
  let S = !1;
  const _ = {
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
    sendEvent(I, E) {
      T.sendEvent(I, E);
    },
    setPermissions(I) {
      const E = Mu(a.permissions, I);
      x.permissions = E, T.setPermissions(E);
    },
    dispose() {
      if (!S) {
        S = !0, window.removeEventListener("message", y), T.dispose();
        try {
          g.src = "about:blank";
        } catch {
        }
        g.remove(), t.onDispose?.();
      }
    }
  };
  try {
    g.srcdoc = b;
  } catch (I) {
    throw _.dispose(), new se("HMNG_LAUNCH", `The application page could not be created: ${Ah(I)}`);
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
  if (!e || !(e.packageBytes instanceof Uint8Array)) throw new se("HMNG_BAD_REQUEST", "launchHmngApp needs package bytes.");
  if (!e.container) throw new se("HMNG_BAD_REQUEST", "launchHmngApp needs a container element.");
  const r = await Vi(e.packageBytes), n = cm(), i = PA(r.manifest, n, r.moduleIndex);
  if (!i.ok) throw new se("HMNG_CAPABILITY", i.messages.join(" ") || "This application cannot run in this browser.");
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
  return dm(l, e, t, fm(), a, c);
}
async function XA(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || typeof e.html != "string") throw new se("HMNG_BAD_REQUEST", "launchHtmlApp needs HTML content.");
  if (!e.container) throw new se("HMNG_BAD_REQUEST", "launchHtmlApp needs a container element.");
  const r = md(e.htmlBasePath || "app/index.html");
  if (!r.startsWith("app/")) throw new se("HMNG_UNSAFE_PATH", `HTML entry must be under app/: "${r}".`);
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
async function QA(e, t) {
  return import(
    /* @vite-ignore */
    new URL(`./assets/platform/${e}.js?v=${encodeURIComponent(t)}`, document.baseURI).href
  );
}
var eI = /* @__PURE__ */ H('<div class="hmng-overlay" role="status">Loading App Studio…</div>'), tI = /* @__PURE__ */ H('<div class="hmng-error" role="alert"><b>App Studio could not start</b> <p> </p> <button type="button">Close window</button></div>'), rI = /* @__PURE__ */ H('<div class="studio-host-wrap"><div class="studio-host"></div> <!> <!></div>');
function nI(e, t) {
  xt(t, !0);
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
  function f(_) {
    return /\.(png|jpe?g|webp|gif|ico|svg)$/i.test(_) ? "image" : /\.(wasm|woff2?|ttf|mp3|mp4|wav|ogg)$/i.test(_) ? "binary" : "text";
  }
  function d(_) {
    return new TextDecoder().decode(_);
  }
  function p(_, I) {
    const E = /* @__PURE__ */ new Map(), z = /* @__PURE__ */ new Map();
    return {
      app: {
        id: _,
        name: I,
        version: "preview"
      },
      permissions: [],
      storage: {
        get: (C) => E.has(C) ? E.get(C) : null,
        set: (C, W) => {
          E.set(C, W);
        },
        delete: (C) => {
          E.delete(C);
        },
        keys: () => Array.from(E.keys()),
        clear: () => {
          E.clear();
        }
      },
      files: {
        read: (C) => z.get(C) || null,
        write: (C, W) => {
          z.set(C, typeof W == "string" ? new TextEncoder().encode(W) : W);
        },
        list: (C) => Array.from(z.keys()).filter((W) => !C || W.startsWith(C)),
        remove: (C) => {
          z.delete(C);
        }
      },
      notify: (C, W) => t.controller.notify(C, W),
      download: (C, W) => t.controller.downloadBlob(C, W),
      clipboard: {
        readText: async () => navigator.clipboard?.readText ? navigator.clipboard.readText() : "",
        writeText: async (C) => {
          navigator.clipboard?.writeText && await navigator.clipboard.writeText(String(C));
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
      openApp: (C) => t.controller.openApp(C),
      theme: () => t.controller.prefs.theme,
      onThemeChange: (C) => t.controller.onThemeChange(C),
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
    let I = null, E = null, z = null, C = !1;
    const W = () => {
      if (I && (I.remove(), I = null), z) {
        try {
          z();
        } catch {
        }
        z = null;
      }
      if (E) {
        try {
          E.dispose();
        } catch {
        }
        E = null;
      }
      _.replaceChildren();
    }, G = {
      showHtml(re) {
        if (C) return;
        W();
        const U = Ji(t.controller.prefs.theme);
        I = document.createElement("iframe"), I.className = "aw-preview-frame", I.title = "App preview", I.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups"), I.style.cssText = `display:block;width:100%;height:100%;border:0;background:${Cs(U)};color-scheme:${U}`;
        const _e = (ue) => {
          const Ee = Ji(ue);
          if (I) {
            I.style.background = Cs(Ee), I.style.colorScheme = Ee;
            try {
              I.contentWindow?.postMessage({
                __hummingosTheme: !0,
                theme: Ee
              }, "*");
            } catch {
            }
          }
        };
        I.srcdoc = CA(re, U), I.addEventListener("load", () => _e(t.controller.prefs.theme)), z = t.controller.onThemeChange(_e), _.append(I);
      },
      async showHmng(re) {
        if (!C) {
          W();
          try {
            const U = await Vi(re);
            if (C) return;
            const _e = p(U.manifest.id, U.manifest.name);
            _e.permissions = U.manifest.permissions.slice(), E = await hm({
              packageBytes: re,
              container: _,
              appId: U.manifest.id,
              title: U.manifest.name,
              permissions: U.manifest.permissions.slice(),
              host: _e,
              sharedModules: t.controller.resolveSharedModule,
              dialogMessage: (ue, Ee) => t.controller.notify(ue, Ee),
              onError: (ue) => console.error("[HummingOS App Studio preview] " + ue)
            }), C && (E.dispose(), E = null);
          } catch (U) {
            throw U instanceof Error ? U : new Error(String(U));
          }
        }
      },
      dispose() {
        C = !0, W(), l.delete(ie);
      }
    }, ie = () => G.dispose();
    return l.add(ie), G;
  }
  const v = {
    listApps: () => t.controller.apps.map(u),
    async readAppFiles(_) {
      const I = t.controller.appFor(_);
      if (!I) return null;
      const E = u(I);
      try {
        if (I.runtime === "html") {
          const C = [];
          for (const [W, G] of Object.entries(I.files || {})) typeof G == "string" && C.push({
            name: W,
            kind: f(W),
            content: G
          });
          return !C.length && typeof I.html == "string" && C.push({
            name: "index.html",
            kind: "text",
            content: I.html
          }), {
            info: E,
            files: C
          };
        }
        if (I.runtime === "hmng" && t.controller.storage?.appReadPackage) {
          const C = await t.controller.storage.appReadPackage(I.id);
          if (C) {
            const W = await Vi(new Uint8Array(await C.arrayBuffer())), G = [];
            for (const [ie, re] of Object.entries(W.files)) {
              const U = ie.replace(/^app\//, ""), _e = f(U);
              G.push(_e === "text" ? {
                name: U,
                kind: _e,
                content: d(re)
              } : {
                name: U,
                kind: _e
              });
            }
            return {
              info: E,
              files: G
            };
          }
        }
        const z = c[I.id];
        if (z) {
          const C = await fetch(`./assets/apps/${z}/index.html?v=${encodeURIComponent(t.controller.version)}`, { cache: "no-cache" });
          if (!C.ok) return {
            info: E,
            files: []
          };
          const W = [{
            name: "index.html",
            kind: "text",
            content: await C.text()
          }], G = I.icon || I.iconFallback || "";
          if (G && !/^data:/i.test(G)) {
            const ie = G.split("/").slice(-2).join("/");
            W.push({
              name: ie,
              kind: "image",
              url: G
            });
          }
          return {
            info: E,
            files: W
          };
        }
        return {
          info: E,
          files: []
        };
      } catch (z) {
        return console.warn("[HummingOS App Studio] Could not read app files", _, z), {
          info: E,
          files: []
        };
      }
    },
    async saveWebApp(_) {
      const I = await t.controller.installer.installHtml({
        id: _.id,
        name: _.name,
        description: _.description,
        category: _.category,
        icon: _.icon,
        files: _.files
      }, { source: "custom" });
      return await t.controller.refreshApps(), u(t.controller.appFor(I.id) || I);
    },
    async deleteApp(_) {
      const I = t.controller.appFor(_);
      if (!I || I.source === "builtin") throw new Error("Built-in applications cannot be removed.");
      const E = t.controller.windows.find((z) => z.appId === _ && z.id !== t.win.id);
      E && t.controller.closeWindow(E.id), await t.controller.installer.uninstall(_), await t.controller.refreshApps();
    },
    openApp(_) {
      t.controller.openApp(_);
    },
    async installHmng(_, I) {
      return t.controller.promptInstallHmng(_, I);
    },
    exportFile(_, I, E) {
      t.controller.downloadBytes(_, I, E);
    },
    createPreview: h,
    showToast(_) {
      t.controller.showToast(_);
    }
  };
  br(async () => {
    try {
      const _ = await QA("studio", t.controller.version);
      if (a) return;
      if (typeof _.mountAppStudio != "function") throw new Error("The App Studio module did not load correctly.");
      o = _.mountAppStudio(r, v), w(n, !1);
    } catch (_) {
      if (a) return;
      w(n, !1), w(i, _ instanceof Error ? _.message : String(_), !0), console.error("[HummingOS] App Studio could not load", _);
    }
  }), Ai(() => {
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
  var b = rI(), g = A(b);
  ut(g, (_) => r = _, () => r);
  var x = m(g, 2), T = (_) => {
    var I = eI();
    N(_, I);
  };
  oe(x, (_) => {
    s(n) && !s(i) && _(T);
  });
  var y = m(x, 2), S = (_) => {
    var I = tI(), E = m(A(I), 2), z = D(E, !0), C = m(E, 2);
    k(I), Z(() => L(z, s(i))), M("click", C, () => t.controller.closeWindow(t.win.id)), N(_, I);
  };
  oe(y, (_) => {
    s(i) && _(S);
  }), k(b), N(e, b), St();
}
Ut(["click"]);
var iI = /* @__PURE__ */ H('<div class="hmng-overlay" role="status"> </div>'), oI = /* @__PURE__ */ H('<div class="hmng-error" role="alert"><b> </b> <p> </p> <button type="button">Close window</button></div>'), aI = /* @__PURE__ */ H('<div class="hmng-app-wrap"><div class="hmng-host"></div> <!> <!></div>');
function sI(e, t) {
  xt(t, !0);
  let r, n = /* @__PURE__ */ B(""), i = /* @__PURE__ */ B(!0), o = null, a = !1;
  const l = /* @__PURE__ */ ge(() => t.app.grantedPermissions || []);
  Gt(() => {
    const v = s(l);
    try {
      o?.setPermissions(v.slice());
    } catch {
    }
  }), br(async () => {
    try {
      const v = t.controller.createHostBridge(t.app, s(l).slice(), t.win.id), b = (g) => {
        console.error("[HummingOS] " + t.app.name + " reported an error: " + g);
      };
      if (t.app.runtime === "hmng") {
        if (!t.controller.storage?.appReadPackage) throw new Error("Application storage is not available.");
        const g = await t.controller.storage.appReadPackage(t.app.id);
        if (!g) throw new Error("The application package is missing. Install the application again.");
        const x = new Uint8Array(await g.arrayBuffer());
        if (a) return;
        o = await hm({
          packageBytes: x,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          permissions: s(l).slice(),
          host: v,
          sharedModules: t.controller.resolveSharedModule,
          dialogMessage: (T, y) => t.controller.notify(T, y),
          onError: b
        });
      } else {
        const g = t.app.files && typeof t.app.files == "object" ? t.app.files : {}, x = String(t.app.entry || "app/index.html").replace(/^app\//, "") || "index.html", T = typeof g[x] == "string" ? g[x] : typeof t.app.html == "string" && t.app.html ? t.app.html : typeof g["index.html"] == "string" ? g["index.html"] : "";
        if (!T.trim()) throw new Error("This HTML application has no entry page.");
        const y = {};
        for (const [S, _] of Object.entries(g))
          typeof _ == "string" && (y["app/" + S.replace(/^\.?\//, "")] = _);
        if (y["app/" + x] = T, a) return;
        o = await XA({
          html: T,
          files: y,
          htmlBasePath: "app/" + x,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          window: t.app.window,
          host: v,
          dialogMessage: (S, _) => t.controller.notify(S, _),
          onError: b
        });
      }
      a ? (o?.dispose(), o = null) : w(i, !1);
    } catch (v) {
      if (a) return;
      w(i, !1), w(n, v instanceof Error ? v.message : String(v), !0), console.error("[HummingOS] " + t.app.name + " could not start", v);
    }
  }), Ai(() => {
    a = !0;
    try {
      o?.dispose();
    } catch {
    }
    o = null;
  });
  var c = aI(), u = A(c);
  ut(u, (v) => r = v, () => r);
  var f = m(u, 2), d = (v) => {
    var b = iI(), g = D(b);
    Z(() => L(g, `Starting ${t.app.name ?? ""}…`)), N(v, b);
  };
  oe(f, (v) => {
    s(i) && !s(n) && v(d);
  });
  var p = m(f, 2), h = (v) => {
    var b = oI(), g = A(b), x = D(g), T = m(g, 2), y = D(T, !0), S = m(T, 2);
    k(b), Z(() => {
      L(x, `${t.app.name ?? ""} could not start`), L(y, s(n));
    }), M("click", S, () => t.controller.closeWindow(t.win.id)), N(v, b);
  };
  oe(p, (v) => {
    s(n) && v(h);
  }), k(c), Z(() => J(u, "data-hmng-host", t.app.id)), N(e, c), St();
}
Ut(["click"]);
var lI = /* @__PURE__ */ H('<div class="os-app-missing">This application is not available.</div>');
function cI(e, t) {
  xt(t, !0);
  let r = Vn(t, "controller", 7), n = /* @__PURE__ */ B(0);
  Gt(() => {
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
  ]), o = (p) => new Proxy(p, { get(h, v) {
    const b = h[v];
    return typeof b != "function" ? b : i.has(String(v)) ? async (...g) => {
      const x = await b.apply(h, g);
      return r().systemFilesChanged(), x;
    } : b.bind(h);
  } }), a = {
    storage: null,
    getFiles: () => r().files.map((p) => ({
      id: p.id,
      name: p.name,
      mime: p.mime,
      size: p.size,
      updated: p.updated,
      content: p.content
    })),
    setFiles: (p) => {
      r().files = p.map((h) => ({ ...h })), r().systemFilesChanged();
    },
    get apps() {
      return r().apps.map((p) => ({
        id: p.id,
        name: p.name
      }));
    },
    bootLog: r().bootLog,
    mode: r().mode,
    openApp: (p) => r().openApp(p),
    minimizeSelf: () => r().minimizeWindow(t.win.id),
    showToast: (p) => r().showToast(p),
    getTheme: () => r().prefs.theme,
    read: (p, h) => r().readLocal(p, h),
    write: (p, h) => r().writeLocal(p, h),
    download: (p, h) => r().downloadBlob(p, new Blob([h], { type: "text/plain;charset=utf-8" }))
  };
  Gt(() => {
    const p = r().storage;
    p && typeof p.readFile == "function" && (a.storage = o(p));
  });
  var l = qr(), c = It(l), u = (p) => {
    var h = qr(), v = It(h), b = (E) => {
      aS(E, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, g = (E) => {
      FS(E, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, x = (E) => {
      qS(E, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, T = (E) => {
      VS(E, {});
    }, y = (E) => {
      var z = qr(), C = It(z);
      yh(C, () => t.win.id, (W) => {
        l2(W, { get api() {
          return a;
        } });
      }), N(E, z);
    }, S = (E) => {
      O2(E, { get controller() {
        return r();
      } });
    }, _ = (E) => {
      wA(E, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, I = (E) => {
      nI(E, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    };
    oe(v, (E) => {
      t.app.component === "browser" ? E(b) : t.app.component === "files" ? E(g, 1) : t.app.component === "editor" ? E(x, 2) : t.app.component === "calculator" ? E(T, 3) : t.app.component === "console" ? E(y, 4) : t.app.component === "settings" ? E(S, 5) : t.app.component === "games" ? E(_, 6) : t.app.component === "studio" && E(I, 7);
    }), N(p, h);
  }, f = (p) => {
    sI(p, {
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
  }, d = (p) => {
    var h = lI();
    N(p, h);
  };
  oe(c, (p) => {
    t.app?.runtime === "builtin" ? p(u) : t.app ? p(f, 1) : p(d, -1);
  }), N(e, l), St();
}
var uI = /* @__PURE__ */ H('<span class="os-window-app-icon"><!></span>'), fI = /* @__PURE__ */ H('<section role="dialog"><header class="os-window-titlebar"><div class="os-window-caption"><!> <strong> </strong></div> <div class="os-window-controls"><button type="button" data-window-action="minimize" title="Minimize" aria-label="Minimize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5h8" stroke="currentColor" stroke-width="1.4"></path></svg></button> <button type="button" data-window-action="maximize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.4"></rect></svg></button> <button type="button" data-window-action="close" class="close" title="Close" aria-label="Close"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.4"></path></svg></button></div></header> <div class="os-window-body"><!></div></section>');
function dI(e, t) {
  xt(t, !0);
  const r = /* @__PURE__ */ ge(() => t.controller.appFor(t.win.appId));
  let n, i = /* @__PURE__ */ B(!1), o = null, a = {
    width: t.win.width,
    height: t.win.height
  };
  function l(E) {
    if (E.button !== 0 || t.win.maximized) return;
    const z = E.target;
    if (z.closest("button") || z.closest(".humming-browser-tab") || z.closest(".humming-browser-tabbar")) return;
    t.controller.focusWindow(t.win.id);
    const C = E.currentTarget, W = {
      x: E.clientX,
      y: E.clientY,
      left: t.win.left,
      top: t.win.top
    };
    w(i, !0);
    try {
      C.setPointerCapture(E.pointerId);
    } catch {
    }
    const G = (re) => {
      if (re.pointerId !== E.pointerId) return;
      const U = t.controller.uiScale || 1;
      t.controller.moveWindow(t.win.id, W.left + (re.clientX - W.x) / U, W.top + (re.clientY - W.y) / U);
    }, ie = (re) => {
      re.pointerId === E.pointerId && (w(i, !1), C.removeEventListener("pointermove", G), C.removeEventListener("pointerup", ie), C.removeEventListener("pointercancel", ie));
    };
    C.addEventListener("pointermove", G), C.addEventListener("pointerup", ie), C.addEventListener("pointercancel", ie);
  }
  function c() {
    typeof ResizeObserver > "u" || !n || (o = new ResizeObserver(() => {
      if (!n || t.win.maximized) return;
      const E = n.getBoundingClientRect(), z = t.controller.uiScale || 1, C = Math.round(E.width / z), W = Math.round(E.height / z);
      Math.abs(C - t.win.width) < 2 && Math.abs(W - t.win.height) < 2 || C === a.width && W === a.height || (a = {
        width: C,
        height: W
      }, t.controller.resizeWindow(t.win.id, C, W));
    }), o.observe(n));
  }
  Gt(() => {
    n && !o && c();
  }), Ai(() => {
    o?.disconnect(), o = null;
  });
  var u = fI();
  let f;
  var d = A(u), p = A(d), h = A(p), v = (E) => {
    var z = uI(), C = A(z);
    xn(C, {
      get app() {
        return s(r);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), k(z), Z(() => J(z, "data-app-icon", t.win.appId)), N(E, z);
  };
  oe(h, (E) => {
    s(r) && E(v);
  });
  var b = m(h, 2), g = D(b, !0);
  k(p);
  var x = m(p, 2), T = A(x), y = m(T, 2), S = m(y, 2);
  k(x), k(d);
  var _ = m(d, 2), I = A(_);
  cI(I, {
    get controller() {
      return t.controller;
    },
    get win() {
      return t.win;
    },
    get app() {
      return s(r);
    }
  }), k(_), k(u), ut(u, (E) => n = E, () => n), Z((E) => {
    f = Je(u, 1, "os-window", null, f, {
      maximized: t.win.maximized,
      minimized: t.win.minimized,
      dragging: s(i)
    }), J(u, "data-app", t.win.appId), J(u, "data-window", t.win.id), J(u, "aria-label", t.win.title), Zn(u, E), L(g, t.win.title), J(y, "title", t.win.maximized ? "Restore" : "Maximize"), J(y, "aria-label", t.win.maximized ? "Restore" : "Maximize"), J(_, "id", `body-${t.win.id}`);
  }, [() => `left:${t.win.left}px;top:${t.win.top}px;width:${t.win.width}px;height:${t.win.height}px;z-index:${t.win.z};min-width:${Math.min(t.win.width, Math.max(290, s(r)?.window.minWidth || 0))}px;min-height:${Math.min(t.win.height, Math.max(210, s(r)?.window.minHeight || 0))}px`]), M("pointerdown", u, () => t.controller.focusWindow(t.win.id)), M("pointerdown", d, l), M("dblclick", d, (E) => {
    E.target.closest("button,.humming-browser-tab,.humming-browser-tabbar") || t.controller.toggleMaximize(t.win.id);
  }), M("click", T, (E) => {
    E.stopPropagation(), t.controller.minimizeWindow(t.win.id);
  }), M("click", y, (E) => {
    E.stopPropagation(), t.controller.toggleMaximize(t.win.id);
  }), M("click", S, (E) => {
    E.stopPropagation(), t.controller.closeWindow(t.win.id);
  }), N(e, u), St();
}
Ut([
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
  return Ki((t - o) / i - 70 / 2, (r - a) / i - 76 / 2, 70, 76);
}
function vm(e, t, r, n) {
  if (e.button !== 0) return;
  const i = e.clientX, o = e.clientY, a = e.pointerId;
  let l = null, c = !1;
  function u(b) {
    document.querySelector(".os-root")?.classList.toggle("os-app-dragging", b);
  }
  function f(b) {
    document.querySelector(".os-taskbar")?.classList.toggle("os-app-drop-target", b && n.source === "launcher");
  }
  function d(b) {
    if (b.pointerId !== a || !c && Math.hypot(b.clientX - i, b.clientY - o) < 6) return;
    if (!c) {
      c = !0, u(!0);
      const x = Es(t, r.prefs.hummingbirdIcons) || Np(t);
      l = document.createElement("div"), l.className = "os-app-drag-ghost" + (r.prefs.taskbarDragTransparent ? " is-transparent" : "");
      const T = document.createElement("img");
      T.src = x, T.alt = "", T.draggable = !1, l.append(T), document.body.append(l);
    }
    b.preventDefault(), l && (l.style.left = b.clientX + "px", l.style.top = b.clientY + "px");
    const g = gd(b.clientX, b.clientY, n.source);
    f(g === "taskbar"), n.onMove?.(g, b.clientX, b.clientY);
  }
  function p(b, g) {
    b.pointerId === a && (window.removeEventListener("pointermove", d, !0), window.removeEventListener("pointerup", h, !0), window.removeEventListener("pointercancel", v, !0), u(!1), c && (Pc = performance.now(), f(!1), l?.remove(), l = null, g || n.onDrop?.(gd(b.clientX, b.clientY, n.source), b.clientX, b.clientY)));
  }
  function h(b) {
    p(b, !1);
  }
  function v(b) {
    p(b, !0);
  }
  window.addEventListener("pointermove", d, !0), window.addEventListener("pointerup", h, !0), window.addEventListener("pointercancel", v, !0);
}
var hI = /* @__PURE__ */ H('<img alt=""/>'), pI = /* @__PURE__ */ H('<button type="button"><span> </span><b> </b></button>'), mI = /* @__PURE__ */ H('<button class="os-launch-item" type="button"><span class="os-app-icon"><!></span> <b> </b></button>'), vI = /* @__PURE__ */ H('<p class="os-no-results"> </p>'), gI = /* @__PURE__ */ H('<button type="button" data-action="logout" class="os-logout-button" title="Lock the desktop">Lock</button>'), bI = /* @__PURE__ */ H('<section class="os-launcher" id="os-launcher" role="dialog" aria-label="Applications"><div class="os-menu-header"><button class="os-launch-user" id="os-user-button" type="button"><span class="os-user-avatar" id="os-user-avatar"><!></span> <span id="os-user-name"> </span></button> <label class="os-launch-search"><input type="search" id="os-launch-search" placeholder="Search..." autocomplete="off" spellcheck="false"/></label> <button class="os-menu-close" type="button" aria-label="Close">×</button></div> <div class="os-menu-content"><aside class="os-launch-categories" id="os-launch-categories"></aside> <div class="os-launch-main"><div class="os-launch-section-heading" id="os-launch-section-heading"> </div> <div class="os-launch-grid" id="os-launch-grid"><!></div></div></div> <div class="os-launch-footer"><button type="button" class="os-launch-brand" aria-label="About HummingOS" title="About HummingOS"><img src="./assets/humming.png" alt=""/></button> <div class="os-launch-footer-actions"><!> <button type="button" data-action="startup">Startup</button></div></div></section>');
function wI(e, t) {
  xt(t, !0);
  let r = Vn(t, "controller", 7), n, i;
  const o = /* @__PURE__ */ ge(() => {
    const ee = r().launcherQuery.trim().toLowerCase();
    return r().apps.filter((ae) => ee ? `${ae.name} ${ae.description} ${ae.category}`.toLowerCase().includes(ee) : r().launcherCategory === "Favorites" ? ae.favorite : r().launcherCategory === "All Applications" || ae.category === r().launcherCategory);
  }), a = /* @__PURE__ */ ge(() => r().launcherQuery.trim() ? "Search Results" : r().launcherCategory);
  function l() {
    requestAnimationFrame(() => {
      if (!r().launcherOpen || !n) return;
      n.focus({ preventScroll: !0 });
      const ee = n.value.length;
      try {
        n.setSelectionRange(ee, ee);
      } catch {
      }
    });
  }
  function c(ee) {
    r().launcherCategory = ee, r().launcherQuery = "", l();
  }
  function u(ee, ae) {
    if (ee.button === 0) {
      try {
        ee.currentTarget.setPointerCapture(ee.pointerId);
      } catch {
      }
      vm(ee, ae, r(), {
        source: "launcher",
        onDrop: (Oe, he, Pe) => {
          Oe === "taskbar" ? (r().pinApp(ae.id), r().toggleLauncher(!1), r().showToast(ae.name + " added to taskbar")) : Oe === "desktop" && (r().addDesktopApp(ae.id, mm(r(), he, Pe)), r().toggleLauncher(!1), r().showToast(ae.name + " added to desktop"));
        }
      });
    }
  }
  function f(ee) {
    pm() || r().openApp(ee.id);
  }
  Gt(() => {
    r().launcherOpen && l();
  });
  var d = bI(), p = A(d), h = A(p), v = A(h), b = A(v), g = (ee) => {
    var ae = hI();
    Z(() => J(ae, "src", r().avatar)), N(ee, ae);
  }, x = (ee) => {
    var ae = tn();
    Z((Oe) => L(ae, Oe), [() => (r().activeAccount?.name || "S").charAt(0).toUpperCase()]), N(ee, ae);
  };
  oe(b, (ee) => {
    r().avatar ? ee(g) : ee(x, -1);
  }), k(v);
  var T = m(v, 2), y = D(T, !0);
  k(h);
  var S = m(h, 2), _ = A(S);
  Ge(_), ut(_, (ee) => n = ee, () => n), k(S);
  var I = m(S, 2);
  k(p);
  var E = m(p, 2), z = A(E);
  it(z, 21, () => Fx, (ee) => ee.id, (ee, ae) => {
    var Oe = pI();
    let he;
    var Pe = A(Oe), De = D(Pe, !0), te = m(Pe), fe = D(te, !0);
    k(Oe), Z((Ae) => {
      J(Oe, "data-launch-category", s(ae).id), he = Je(Oe, 1, "", null, he, { active: Ae }), L(De, s(ae).icon), L(fe, s(ae).label);
    }, [() => !r().launcherQuery.trim() && r().launcherCategory === s(ae).id]), M("click", Oe, () => c(s(ae).id)), N(ee, Oe);
  }), k(z);
  var C = m(z, 2), W = A(C), G = D(W, !0), ie = m(W, 2), re = A(ie), U = (ee) => {
    var ae = qr(), Oe = It(ae);
    it(Oe, 17, () => s(o), (he) => he.id, (he, Pe) => {
      var De = mI(), te = A(De), fe = A(te);
      xn(fe, {
        get app() {
          return s(Pe);
        },
        get hummingbird() {
          return r().prefs.hummingbirdIcons;
        }
      }), k(te);
      var Ae = m(te, 2), We = D(Ae, !0);
      k(De), Z(() => {
        J(De, "data-launch-app", s(Pe).id), J(te, "data-app-icon", s(Pe).id), L(We, s(Pe).name);
      }), M("pointerdown", De, (Re) => u(Re, s(Pe))), M("click", De, () => f(s(Pe))), N(he, De);
    }), N(ee, ae);
  }, _e = (ee) => {
    var ae = vI(), Oe = D(ae, !0);
    Z((he) => L(Oe, he), [() => r().launcherQuery.trim() ? "No applications match your search." : "No applications in this category yet."]), N(ee, ae);
  };
  oe(re, (ee) => {
    s(o).length ? ee(U) : ee(_e, -1);
  }), k(ie), k(C), k(E);
  var ue = m(E, 2), Ee = A(ue), Ce = m(Ee, 2), Fe = A(Ce), $ = (ee) => {
    var ae = gI();
    M("click", ae, () => r().logout()), N(ee, ae);
  };
  oe(Fe, (ee) => {
    r().activeAccount && ee($);
  });
  var we = m(Fe, 2);
  k(Ce), k(ue), k(d), ut(d, (ee) => i = ee, () => i), Z(() => {
    J(h, "title", r().activeAccount ? "Signed in as " + r().activeAccount.name : "Sign in"), L(y, r().activeAccount?.name || "Sign in"), L(G, s(a));
  }), M("click", h, () => r().openSignInPrompt()), cr(_, () => r().launcherQuery, (ee) => r().launcherQuery = ee), M("click", I, () => r().toggleLauncher(!1)), M("click", Ee, () => {
    r().toggleLauncher(!1), r().openAbout();
  }), M("click", we, () => r().returnToStartup()), N(e, d), St();
}
Ut(["click", "pointerdown"]);
var bd = /* @__PURE__ */ H("<span> </span>"), _I = /* @__PURE__ */ H('<span class="blank"></span>'), yI = /* @__PURE__ */ H('<section class="os-quick-panel" id="os-quick" role="dialog" aria-label="Quick settings"><div class="os-panel-heading"><strong>Quick settings</strong> <small> </small></div> <div class="os-quick-clock"><span class="os-quick-time"> </span> <span class="os-quick-date"> </span></div> <div class="os-quick-grid"><button type="button"><span class="os-quick-icon os-quick-theme-glyph" aria-hidden="true"></span><b>Appearance</b></button> <button type="button"><span class="os-quick-icon" aria-hidden="true"><!></span><b>Games</b></button> <button type="button"><span class="os-quick-icon" aria-hidden="true"><!></span><b>Browser</b></button> <button type="button"><span class="os-quick-icon" aria-hidden="true"><!></span><b>Settings</b></button></div> <div class="os-quick-section"><b>Calendar</b> <div class="os-quick-calendar"><div class="os-quick-calendar-head"><span> </span></div> <div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div> <div class="os-quick-section"><b>Network</b> <dl class="os-quick-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>State</dt><dd> </dd></div></dl></div></section>');
function kI(e, t) {
  xt(t, !0);
  let r = /* @__PURE__ */ B($e(/* @__PURE__ */ new Date())), n = null;
  br(() => (w(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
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
  ], o = /* @__PURE__ */ ge(() => s(r).toLocaleDateString(void 0, {
    month: "long",
    year: "numeric"
  })), a = /* @__PURE__ */ ge(() => {
    const be = s(r).getFullYear(), Ne = s(r).getMonth(), Xe = (new Date(be, Ne, 1).getDay() + 6) % 7, Qe = new Date(be, Ne + 1, 0).getDate(), qe = [];
    for (let j = 0; j < Xe; j++) qe.push(null);
    for (let j = 1; j <= Qe; j++) qe.push(j);
    for (; qe.length % 7; ) qe.push(null);
    return qe;
  }), l = /* @__PURE__ */ ge(() => s(r).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long"
  })), c = /* @__PURE__ */ ge(() => s(r).getDate()), u = /* @__PURE__ */ ge(() => t.controller.clock.time || s(r).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit"
  }));
  var f = yI(), d = A(f), p = m(A(d), 2), h = D(p, !0);
  k(d);
  var v = m(d, 2), b = A(v), g = D(b, !0), x = m(b, 2), T = D(x, !0);
  k(v);
  var y = m(v, 2), S = A(y), _ = m(S, 2), I = A(_), E = A(I);
  {
    let be = /* @__PURE__ */ ge(() => t.controller.appFor("games"));
    xn(E, {
      get app() {
        return s(be);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    });
  }
  k(I), Ir(), k(_);
  var z = m(_, 2), C = A(z), W = A(C);
  {
    let be = /* @__PURE__ */ ge(() => t.controller.appFor("browser"));
    xn(W, {
      get app() {
        return s(be);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    });
  }
  k(C), Ir(), k(z);
  var G = m(z, 2), ie = A(G), re = A(ie);
  {
    let be = /* @__PURE__ */ ge(() => t.controller.appFor("settings"));
    xn(re, {
      get app() {
        return s(be);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    });
  }
  k(ie), Ir(), k(G), k(y);
  var U = m(y, 2), _e = m(A(U), 2), ue = A(_e), Ee = A(ue), Ce = D(Ee, !0);
  k(ue);
  var Fe = m(ue, 2);
  it(Fe, 21, () => i, wo, (be, Ne) => {
    var Xe = bd(), Qe = D(Xe, !0);
    Z(() => L(Qe, s(Ne))), N(be, Xe);
  }), k(Fe);
  var $ = m(Fe, 2);
  it($, 21, () => s(a), wo, (be, Ne) => {
    var Xe = qr(), Qe = It(Xe), qe = (Q) => {
      var xe = _I();
      N(Q, xe);
    }, j = (Q) => {
      var xe = bd(), Ve = D(xe, !0);
      Z(() => {
        Je(xe, 1, vr(s(Ne) === s(c) ? "today" : "")), L(Ve, s(Ne));
      }), N(Q, xe);
    };
    oe(Qe, (Q) => {
      s(Ne) === null ? Q(qe) : Q(j, -1);
    }), N(be, Xe);
  }), k($), k(_e), k(U);
  var we = m(U, 2), ee = m(A(we), 2), ae = A(ee), Oe = m(A(ae)), he = D(Oe);
  k(ae);
  var Pe = m(ae, 2), De = m(A(Pe)), te = D(De, !0);
  k(Pe);
  var fe = m(Pe, 2), Ae = m(A(fe)), We = D(Ae, !0);
  k(fe);
  var Re = m(fe, 2), ot = m(A(Re)), Tt = D(ot, !0);
  k(Re);
  var gt = m(Re, 2), bt = m(A(gt)), ce = D(bt, !0);
  k(gt), k(ee), k(we), k(f), Z(() => {
    L(h, t.controller.clock.date), L(g, s(u)), L(T, s(l)), L(Ce, s(o)), L(he, `${t.controller.networkInfo.protocol ?? ""}${t.controller.networkInfo.secure ? " (secure)" : ""}`), L(te, t.controller.networkInfo.host || "Local file"), L(We, t.controller.networkInfo.proxy), L(Tt, t.controller.networkInfo.webSocket), L(ce, t.controller.networkInfo.online ? "Online" : "Offline");
  }), M("click", S, () => t.controller.toggleTheme()), M("click", _, () => t.controller.openApp("games")), M("click", z, () => t.controller.openApp("browser")), M("click", G, () => t.controller.openApp("settings")), N(e, f), St();
}
Ut(["click"]);
var wd = /* @__PURE__ */ H("<span> </span>"), xI = /* @__PURE__ */ H('<span class="blank"></span>'), SI = /* @__PURE__ */ H('<section class="os-quick-panel os-date-panel" id="os-date" role="dialog" aria-label="Date"><div class="os-panel-heading"><strong>Date</strong> <small> </small></div> <div class="os-date-full"> </div> <div class="os-quick-section"><b> </b> <div class="os-quick-calendar"><div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div></section>');
function AI(e, t) {
  xt(t, !0);
  let r = /* @__PURE__ */ B($e(/* @__PURE__ */ new Date())), n = null;
  br(() => (w(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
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
  ], o = /* @__PURE__ */ ge(() => s(r).toLocaleDateString(void 0, {
    month: "long",
    year: "numeric"
  })), a = /* @__PURE__ */ ge(() => s(r).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  })), l = /* @__PURE__ */ ge(() => s(r).getDate()), c = /* @__PURE__ */ ge(() => {
    const _ = s(r).getFullYear(), I = s(r).getMonth(), E = (new Date(_, I, 1).getDay() + 6) % 7, z = new Date(_, I + 1, 0).getDate(), C = [];
    for (let W = 0; W < E; W++) C.push(null);
    for (let W = 1; W <= z; W++) C.push(W);
    for (; C.length % 7; ) C.push(null);
    return C;
  });
  var u = SI(), f = A(u), d = m(A(f), 2), p = D(d, !0);
  k(f);
  var h = m(f, 2), v = D(h, !0), b = m(h, 2), g = A(b), x = D(g, !0), T = m(g, 2), y = A(T);
  it(y, 21, () => i, wo, (_, I) => {
    var E = wd(), z = D(E, !0);
    Z(() => L(z, s(I))), N(_, E);
  }), k(y);
  var S = m(y, 2);
  it(S, 21, () => s(c), wo, (_, I) => {
    var E = qr(), z = It(E), C = (G) => {
      var ie = xI();
      N(G, ie);
    }, W = (G) => {
      var ie = wd(), re = D(ie, !0);
      Z(() => {
        Je(ie, 1, vr(s(I) === s(l) ? "today" : "")), L(re, s(I));
      }), N(G, ie);
    };
    oe(z, (G) => {
      s(I) === null ? G(C) : G(W, -1);
    }), N(_, E);
  }), k(S), k(T), k(b), k(u), Z(() => {
    L(p, t.controller.clock.time), L(v, s(a)), L(x, s(o));
  }), N(e, u), St();
}
var II = /* @__PURE__ */ H('<div aria-hidden="true"><canvas></canvas></div>');
function TI(e, t) {
  xt(t, !0);
  let r = Vn(t, "active", 3, !0), n = /* @__PURE__ */ B(void 0), i = null, o = 0, a = !1;
  const l = "hummingos-flurry-script", c = "./assets/wallpapers/flurry/flurry-background.js?v=20261222-flurry-2";
  function u() {
    const g = window.HBFlurryRenderer;
    return typeof g == "function" ? g : null;
  }
  function f() {
    return new Promise((g) => {
      const x = document.getElementById(l);
      if (x) {
        if (x.dataset.loaded === "true" || u()) {
          g();
          return;
        }
        x.addEventListener("load", () => g(), { once: !0 }), x.addEventListener("error", () => g(), { once: !0 });
        return;
      }
      const T = document.createElement("script");
      T.id = l, T.src = c, T.async = !0, T.addEventListener("load", () => {
        T.dataset.loaded = "true", g();
      }, { once: !0 }), T.addEventListener("error", () => g(), { once: !0 }), document.head.appendChild(T);
    });
  }
  function d() {
    o += 1;
    const g = i;
    if (i = null, g) try {
      g();
    } catch {
    }
  }
  async function p() {
    d();
    const g = o;
    if (await f(), g !== o || !r() || a || !s(n)) return;
    const x = s(n), T = u();
    if (!T) return;
    const y = (S) => {
      S.preventDefault(), g === o && (i = null);
    };
    x.addEventListener("webglcontextlost", y);
    try {
      const S = T(x);
      typeof S == "function" ? i = () => {
        x.removeEventListener("webglcontextlost", y), S();
      } : x.removeEventListener("webglcontextlost", y);
    } catch (S) {
      console.warn("[HummingOS] Flurry WebGL could not start.", S), x.removeEventListener("webglcontextlost", y);
    }
  }
  Gt(() => {
    if (!r()) {
      d();
      return;
    }
    return p(), () => {
      d();
    };
  }), Ai(() => {
    a = !0, d();
  });
  var h = II();
  let v;
  var b = A(h);
  ut(b, (g) => w(n, g), () => s(n)), k(h), Z(() => v = Je(h, 1, "os-flurry", null, v, { "is-static": !r() })), N(e, h), St();
}
var EI = /* @__PURE__ */ H('<div class="os-context-title"> </div> <button type="button" role="menuitem">Open app</button> <button type="button" role="menuitem">Open app in fullscreen</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Move left</button> <button type="button" role="menuitem">Move right</button> <button type="button" role="menuitem">Refresh</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Remove from taskbar</button> <button type="button" role="menuitem" class="os-context-danger">Move to trash</button>', 1), OI = /* @__PURE__ */ H('<button type="button" role="menuitem">Arrange icons to top</button> <button type="button" role="menuitem">Arrange icons to left</button> <button type="button" role="menuitem">Arrange icons to right</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Change wallpaper</button> <button type="button" role="menuitem">Refresh desktop</button>', 1), PI = /* @__PURE__ */ H('<section class="os-context-menu" id="os-context" role="menu"><!></section>');
function MI(e, t) {
  xt(t, !0);
  let r, n = /* @__PURE__ */ B(0), i = /* @__PURE__ */ B(0);
  const o = /* @__PURE__ */ ge(() => t.controller.contextMenu), a = /* @__PURE__ */ ge(() => s(o).appId ? t.controller.appFor(s(o).appId) : void 0), l = /* @__PURE__ */ ge(() => !!(s(o).appId && t.controller.prefs.pinnedAppIds.includes(s(o).appId)));
  function c(y) {
    const S = t.controller.desktopIconIds;
    t.controller.saveIconPositions(Zp(S, y)), t.controller.closePanels();
  }
  function u(y) {
    const S = s(o).appId;
    if (!S) return !1;
    if (s(o).source === "desktop") {
      const E = t.controller.prefs.desktopAppIds.indexOf(S), z = E + y;
      return E >= 0 && z >= 0 && z < t.controller.prefs.desktopAppIds.length;
    }
    if (s(l)) {
      const E = t.controller.prefs.pinnedAppIds.indexOf(S), z = E + y;
      return E >= 0 && z >= 0 && z < t.controller.prefs.pinnedAppIds.length;
    }
    const _ = t.controller.windows.findIndex((E) => E.id === s(o).windowId || E.appId === S), I = _ + y;
    return _ >= 0 && I >= 0 && I < t.controller.windows.length;
  }
  function f(y) {
    const S = s(o).appId;
    S && t.controller.moveAppIcon(S, s(o).source || "desktop", y, s(o).windowId || "");
  }
  function d() {
    const y = s(o).appId;
    y && (t.controller.unpinApp(y), t.controller.closePanels(), t.controller.showToast((s(a)?.name || "App") + " removed from taskbar"));
  }
  function p() {
    t.controller.closePanels(), t.controller.refreshDesktopItems(), t.controller.showToast("Refreshed");
  }
  function h() {
    s(o).appId && t.controller.openApp(s(o).appId);
  }
  function v() {
    s(o).appId && t.controller.openAppFullscreen(s(o).appId);
  }
  br(() => {
    const y = nl(), S = r?.offsetWidth || 210, _ = r?.offsetHeight || 260;
    w(n, Math.round(Math.max(6, Math.min(s(o).x, y.width - S - 6))), !0), w(i, Math.round(Math.max(6, Math.min(s(o).y, y.height - _ - 6))), !0);
  });
  var b = PI(), g = A(b), x = (y) => {
    var S = EI(), _ = It(S), I = D(_, !0), E = m(_, 2), z = m(E, 2), C = m(z, 4), W = m(C, 2), G = m(W, 2), ie = m(G, 4), re = m(ie, 2);
    Z((U, _e) => {
      L(I, s(a).name), C.disabled = U, W.disabled = _e, ie.disabled = !s(l);
    }, [() => !u(-1), () => !u(1)]), M("click", E, h), M("click", z, v), M("click", C, () => f(-1)), M("click", W, () => f(1)), M("click", G, p), M("click", ie, d), M("click", re, () => t.controller.moveAppToTrash(s(o).appId)), N(y, S);
  }, T = (y) => {
    var S = OI(), _ = It(S), I = m(_, 2), E = m(I, 2), z = m(E, 4), C = m(z, 2);
    M("click", _, () => c("top")), M("click", I, () => c("left")), M("click", E, () => c("right")), M("click", z, () => {
      t.controller.closePanels(), t.controller.openApp("settings");
    }), M("click", C, p), N(y, S);
  };
  oe(g, (y) => {
    s(o).appId && s(a) ? y(x) : y(T, -1);
  }), k(b), ut(b, (y) => r = y, () => r), Z(() => Zn(b, `left:${s(n)}px;top:${s(i)}px`)), N(e, b), St();
}
Ut(["click"]);
var NI = /* @__PURE__ */ H('<button type="button"><span class="os-pinned-icon"><!></span></button>'), zI = /* @__PURE__ */ H('<span class="os-task-icon"><!></span>'), CI = /* @__PURE__ */ H('<button type="button"><!> <small> </small></button>'), DI = /* @__PURE__ */ H('<nav class="os-taskbar" aria-label="Home taskbar"><button class="os-start-button" type="button" aria-label="Applications"><img src="./assets/humming.png" alt=""/></button> <span class="os-task-separator"></span> <div class="os-pinned-apps"></div> <span class="os-task-separator"></span> <div class="os-running-apps" id="os-running-apps"></div> <div class="os-tray"><button type="button" class="os-tray-theme" title="Switch theme" aria-label="Switch theme" data-theme-toggle=""> </button> <button type="button" class="os-tray-date" title="Show date" aria-label="Show date" data-date-toggle=""> </button> <button type="button" class="os-tray-clock" title="Quick settings and clock" aria-label="Quick settings and clock" data-quick-toggle=""><strong> </strong></button></div></nav>');
function LI(e, t) {
  xt(t, !0);
  const r = /* @__PURE__ */ ge(() => Tu.find((y) => y.id === t.controller.prefs.theme)?.label || t.controller.prefs.theme);
  function n(y, S) {
    const _ = Array.from(document.querySelectorAll(".os-pinned-apps button[data-open-app]")).filter((C) => C.dataset.openApp !== y);
    let I = _.findIndex((C) => {
      const W = C.getBoundingClientRect();
      return S < W.left + W.width / 2;
    });
    I < 0 && (I = _.length);
    const E = t.controller.prefs.pinnedAppIds.filter((C) => C !== y), z = [
      ...E.slice(0, I),
      y,
      ...E.slice(I)
    ];
    t.controller.reorderPinnedApps(z, !1);
  }
  function i(y, S) {
    if (y.button === 0) {
      try {
        y.currentTarget.setPointerCapture(y.pointerId);
      } catch {
      }
      vm(y, S, t.controller, {
        source: "taskbar",
        onMove: (_, I, E) => {
          const z = document.querySelector(".os-taskbar")?.getBoundingClientRect();
          z && E >= z.top - 16 && E <= z.bottom + 10 && n(S.id, I);
        },
        onDrop: (_, I, E) => {
          t.controller.reorderPinnedApps(t.controller.prefs.pinnedAppIds, !0), _ === "desktop" && (t.controller.addDesktopApp(S.id, mm(t.controller, I, E)), t.controller.showToast(S.name + " added to desktop"));
        }
      });
    }
  }
  function o(y) {
    pm() || t.controller.openApp(y.id);
  }
  function a(y, S, _ = "") {
    y.preventDefault(), y.stopPropagation();
    const I = document.querySelector("#os-workspace")?.getBoundingClientRect(), E = t.controller.uiScale || 1;
    t.controller.openIconContextMenu(S, "taskbar", I ? (y.clientX - I.left) / E : y.clientX, I ? (y.clientY - I.top) / E : y.clientY, _);
  }
  var l = DI(), c = A(l), u = m(c, 4);
  it(u, 21, () => t.controller.pinnedApps, (y) => y.id, (y, S) => {
    var _ = NI(), I = A(_), E = A(I);
    xn(E, {
      get app() {
        return s(S);
      },
      get hummingbird() {
        return t.controller.prefs.hummingbirdIcons;
      }
    }), k(I), k(_), Z(() => {
      J(_, "data-open-app", s(S).id), J(_, "title", s(S).name), J(_, "aria-label", s(S).name), J(I, "data-app-icon", s(S).id);
    }), M("pointerdown", _, (z) => i(z, s(S))), M("click", _, () => o(s(S))), M("contextmenu", _, (z) => a(z, s(S).id)), N(y, _);
  }), k(u);
  var f = m(u, 4);
  it(f, 21, () => t.controller.windows, (y) => y.id, (y, S) => {
    const _ = /* @__PURE__ */ ge(() => t.controller.appFor(s(S).appId));
    var I = CI();
    let E;
    var z = A(I), C = (ie) => {
      var re = zI(), U = A(re);
      xn(U, {
        get app() {
          return s(_);
        },
        get hummingbird() {
          return t.controller.prefs.hummingbirdIcons;
        }
      }), k(re), Z(() => J(re, "data-app-icon", s(S).appId)), N(ie, re);
    };
    oe(z, (ie) => {
      s(_) && ie(C);
    });
    var W = m(z, 2), G = D(W, !0);
    k(I), Z(() => {
      E = Je(I, 1, "os-running-item", null, E, {
        active: s(S).id === t.controller.focusedId,
        minimized: s(S).minimized
      }), J(I, "data-task-window", s(S).id), J(I, "title", s(S).title), L(G, s(S).title);
    }), M("click", I, () => t.controller.toggleTaskbarWindow(s(S).id)), M("contextmenu", I, (ie) => a(ie, s(S).appId, s(S).id)), N(y, I);
  }), k(f);
  var d = m(f, 2), p = A(d), h = D(p, !0), v = m(p, 2), b = D(v, !0), g = m(v, 2), x = A(g), T = D(x, !0);
  k(g), k(d), k(l), Z((y) => {
    J(l, "data-mode", t.controller.prefs.taskbarMode), J(l, "data-liquid", y), L(h, s(r)), L(b, t.controller.clock.date), L(T, t.controller.clock.time);
  }, [() => String(t.controller.prefs.taskbarLiquidGlass)]), M("click", c, () => t.controller.toggleLauncher()), M("click", p, () => t.controller.toggleTheme()), M("click", v, () => t.controller.toggleDate()), M("click", g, () => t.controller.toggleQuick()), N(e, l), St();
}
Ut([
  "click",
  "pointerdown",
  "contextmenu"
]);
var _d = /* @__PURE__ */ H('<img alt=""/>'), RI = /* @__PURE__ */ H('<button type="button"><span class="os-lock-account-avatar"><!></span> <b> </b></button>'), FI = /* @__PURE__ */ H('<div class="os-lock-accounts" aria-label="Saved accounts"><!> <button type="button" class="os-lock-account os-lock-account-other" title="Sign in with another name"><span class="os-lock-account-avatar">＋</span> <b>Other user</b></button></div>'), HI = /* @__PURE__ */ H("<small> </small>"), jI = /* @__PURE__ */ H('<label class="os-lock-field"><span>Confirm password</span> <input id="os-lock-password-confirm" type="password" maxlength="80" autocomplete="new-password"/></label> <label class="os-lock-field"><span>Password hint <small>optional</small></span> <input id="os-lock-password-hint" type="text" maxlength="80" autocomplete="off" spellcheck="false" placeholder="Shown after 3 wrong passwords"/></label>', 1), BI = /* @__PURE__ */ H('<p class="os-lock-error" id="os-lock-error" role="alert"> </p>'), $I = /* @__PURE__ */ H('<p class="os-lock-hint" id="os-lock-hint"> </p>'), WI = /* @__PURE__ */ H('<button type="button" class="os-lock-skip">Continue without signing in</button>'), UI = /* @__PURE__ */ H('<section class="os-lock" id="os-lock" aria-label="Sign in"><div class="os-lock-brand"><img src="./assets/humminglogo.png" alt=""/><span>HummingOS</span></div> <div class="os-lock-clock"><strong> </strong><span> </span></div> <div class="os-lock-panel"><!> <div class="os-lock-avatar" id="os-lock-avatar" aria-hidden="true"><!></div> <h1 id="os-lock-title"> </h1> <form class="os-lock-form" id="os-lock-form" autocomplete="off"><label class="os-lock-field"><span>User name</span> <input id="os-lock-name" type="text" maxlength="40" placeholder="HummingOS user" autocomplete="off" spellcheck="false"/></label> <label class="os-lock-field"><span>Password</span> <input id="os-lock-password" type="password" maxlength="80"/> <!></label> <!> <!> <!> <div class="os-lock-actions"><!> <button type="submit" class="os-lock-submit"> </button></div></form></div></section>');
function qI(e, t) {
  xt(t, !0);
  let r = Vn(t, "controller", 7), n = /* @__PURE__ */ B($e(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ B(""), o = /* @__PURE__ */ B(""), a = /* @__PURE__ */ B(""), l, c;
  const u = /* @__PURE__ */ ge(() => r().lock.reason), f = /* @__PURE__ */ ge(() => r().activeAccount), d = /* @__PURE__ */ ge(() => r().accounts.find((ce) => ce.name.toLowerCase() === s(n).trim().toLowerCase()) || null), p = /* @__PURE__ */ ge(() => s(d) || (s(n).trim() ? null : s(f))), h = /* @__PURE__ */ ge(() => !s(d) || !s(d).passwordHash), v = /* @__PURE__ */ ge(() => s(u) === "startup" && s(f) || s(u) === "lock" && s(f) ? "Welcome back, " + s(f).name : "Sign in to HummingOS"), b = /* @__PURE__ */ ge(() => s(u) === "startup" && !r().activeAccount);
  function g(ce) {
    w(n, ce.name, !0), w(i, ""), w(o, ""), w(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, mr().then(() => c?.focus({ preventScroll: !0 }));
  }
  async function x(ce) {
    if (ce.preventDefault(), r().lock.busy) return;
    const be = s(n).replace(/\s+/g, " ").trim();
    if (!be) {
      r().lock.error = "Enter a user name to sign in.", l?.focus({ preventScroll: !0 });
      return;
    }
    await r().signIn(be, s(i), s(o), s(a)), r().lock.error ? requestAnimationFrame(() => c?.focus({ preventScroll: !0 })) : (w(i, ""), w(o, ""));
  }
  function T() {
    w(n, ""), w(i, ""), w(o, ""), w(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, mr().then(() => l?.focus({ preventScroll: !0 }));
  }
  Gt(() => {
    !r().lock.visible || r().lock.ask || requestAnimationFrame(() => {
      if (r().lock.visible) {
        if (s(d) && !s(h)) {
          c?.focus({ preventScroll: !0 });
          return;
        }
        l && (l.focus({ preventScroll: !0 }), l.value && l.select());
      }
    });
  }), br(() => {
    r().accounts.length === 0 && mr().then(() => l?.focus({ preventScroll: !0 }));
  });
  var y = UI(), S = m(A(y), 2), _ = A(S), I = D(_, !0), E = m(_), z = D(E, !0);
  k(S);
  var C = m(S, 2), W = A(C), G = (ce) => {
    var be = FI(), Ne = A(be);
    it(Ne, 17, () => r().accounts, (Qe) => Qe.id, (Qe, qe) => {
      var j = RI();
      let Q;
      var xe = A(j), Ve = A(xe), P = (ve) => {
        var q = _d();
        Z(() => J(q, "src", s(qe).avatar)), N(ve, q);
      }, X = (ve) => {
        var q = tn();
        Z((me) => L(q, me), [() => aa(s(qe).name)]), N(ve, q);
      };
      oe(Ve, (ve) => {
        s(qe).avatar ? ve(P) : ve(X, -1);
      }), k(xe);
      var ye = m(xe, 2), le = D(ye, !0);
      k(j), Z(() => {
        Q = Je(j, 1, "os-lock-account", null, Q, { selected: s(d)?.id === s(qe).id }), J(j, "title", "Sign in as " + s(qe).name), L(le, s(qe).name);
      }), M("click", j, () => g(s(qe))), N(Qe, j);
    });
    var Xe = m(Ne, 2);
    k(be), M("click", Xe, T), N(ce, be);
  };
  oe(W, (ce) => {
    r().accounts.length && ce(G);
  });
  var ie = m(W, 2), re = A(ie), U = (ce) => {
    var be = _d();
    Z(() => J(be, "src", s(p).avatar)), N(ce, be);
  }, _e = (ce) => {
    var be = tn();
    Z((Ne) => L(be, Ne), [() => aa(s(p).name)]), N(ce, be);
  }, ue = (ce) => {
    var be = tn();
    Z((Ne) => L(be, Ne), [() => aa(s(n))]), N(ce, be);
  };
  oe(re, (ce) => {
    s(p)?.avatar ? ce(U) : s(p) ? ce(_e, 1) : ce(ue, -1);
  }), k(ie);
  var Ee = m(ie, 2), Ce = D(Ee, !0), Fe = m(Ee, 2), $ = A(Fe), we = m(A($), 2);
  Ge(we), ut(we, (ce) => l = ce, () => l), k($);
  var ee = m($, 2), ae = m(A(ee), 2);
  Ge(ae), ut(ae, (ce) => c = ce, () => c);
  var Oe = m(ae, 2), he = (ce) => {
    var be = HI(), Ne = D(be, !0);
    Z(() => L(Ne, s(d) ? "Create a password for this account to sign in." : "New accounts need a password.")), N(ce, be);
  };
  oe(Oe, (ce) => {
    s(h) && ce(he);
  }), k(ee);
  var Pe = m(ee, 2), De = (ce) => {
    var be = jI(), Ne = It(be), Xe = m(A(Ne), 2);
    Ge(Xe), k(Ne);
    var Qe = m(Ne, 2), qe = m(A(Qe), 2);
    Ge(qe), k(Qe), Z(() => {
      Xe.disabled = r().lock.busy, qe.disabled = r().lock.busy;
    }), cr(Xe, () => s(o), (j) => w(o, j)), cr(qe, () => s(a), (j) => w(a, j)), N(ce, be);
  };
  oe(Pe, (ce) => {
    s(h) && ce(De);
  });
  var te = m(Pe, 2), fe = (ce) => {
    var be = BI(), Ne = D(be, !0);
    Z(() => L(Ne, r().lock.error)), N(ce, be);
  };
  oe(te, (ce) => {
    r().lock.error && ce(fe);
  });
  var Ae = m(te, 2), We = (ce) => {
    var be = $I(), Ne = D(be);
    Z(() => L(Ne, `Hint: ${r().lock.hint ?? ""}`)), N(ce, be);
  };
  oe(Ae, (ce) => {
    r().lock.hint && ce(We);
  });
  var Re = m(Ae, 2), ot = A(Re), Tt = (ce) => {
    var be = WI();
    M("click", be, () => r().continueWithoutSignIn()), N(ce, be);
  };
  oe(ot, (ce) => {
    s(b) && ce(Tt);
  });
  var gt = m(ot, 2), bt = D(gt, !0);
  k(Re), k(Fe), k(C), k(y), Z(() => {
    L(I, r().clock.time), L(z, r().clock.date), L(Ce, s(v)), we.disabled = r().lock.busy, J(ae, "autocomplete", s(h) ? "new-password" : "off"), ae.disabled = r().lock.busy, gt.disabled = r().lock.busy, L(bt, r().lock.busy ? "Signing in…" : "Sign in");
  }), Qt("submit", Fe, x), cr(we, () => s(n), (ce) => w(n, ce)), cr(ae, () => s(i), (ce) => w(i, ce)), N(e, y), St();
}
Ut(["click"]);
var ZI = /* @__PURE__ */ H('<div class="about-app"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/> <h2>HummingOS</h2> <dl><div><dt>Environment</dt><dd>JavaScript only</dd></div> <div><dt>Platform</dt><dd> </dd></div> <div><dt>Storage</dt><dd> </dd></div> <div><dt>Desktop</dt><dd>HummingOS shell (Svelte 5)</dd></div> <div><dt>Applications</dt><dd> </dd></div> <div><dt>Executables</dt><dd>HMNG packages · HTML apps</dd></div></dl> <p class="about-credit">Original code and materials by humming[bird]Tech. Used and modified under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p></div>');
function GI(e, t) {
  xt(t, !0);
  var r = ZI(), n = m(A(r), 4), i = m(A(n), 2), o = m(A(i)), a = D(o);
  k(i);
  var l = m(i, 2), c = m(A(l)), u = D(c, !0);
  k(l);
  var f = m(l, 4), d = m(A(f)), p = D(d);
  k(f), Ir(2), k(n), Ir(2), k(r), Z(() => {
    L(a, `HummingOS ${t.controller.version ?? ""}`), L(u, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), L(p, `${t.controller.apps.length ?? ""} registered`);
  }), N(e, r), St();
}
var VI = /* @__PURE__ */ H("<span> </span>"), KI = /* @__PURE__ */ H('<div role="status"><div class="os-notification-copy"><b> </b> <!></div> <button type="button" aria-label="Dismiss notification">×</button></div>'), JI = /* @__PURE__ */ H('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-desktop-file-dialog" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <pre class="os-desktop-file-content"> </pre> <div class="os-dialog-actions"><button type="button" class="os-dialog-primary">Close</button></div></section></div>'), YI = /* @__PURE__ */ H('<label class="os-permission-row"><input type="checkbox"/> <span><b> </b> <small> </small></span></label>'), XI = /* @__PURE__ */ H('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog" role="dialog" aria-modal="true" aria-label="Application permissions"><h2> </h2> <p class="os-dialog-sub"> </p> <dl class="os-dialog-meta"><div><dt>Version</dt><dd> </dd></div> <div><dt>Package size</dt><dd> </dd></div> <div><dt>Publisher</dt><dd> </dd></div> <div><dt>Signature</dt><dd> </dd></div></dl> <div class="os-permission-list"><strong>Permissions</strong> <!></div> <p class="os-dialog-note">Permissions you do not allow stay blocked. You can change them later in Settings → Applications. Applications run in a sandboxed frame and cannot read the desktop directly.</p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button" class="os-dialog-primary"> </button></div></section></div>'), QI = /* @__PURE__ */ H('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-about-dialog" role="dialog" aria-modal="true" aria-label="About HummingOS"><!> <div class="os-dialog-actions"><button type="button" class="os-dialog-primary">Close</button></div></section></div>'), eT = /* @__PURE__ */ H('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-dialog-small" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button"> </button></div></section></div>'), tT = /* @__PURE__ */ H('<div class="os-notifications" aria-live="polite"></div> <!> <!> <!> <!>', 1);
function rT(e, t) {
  xt(t, !0);
  function r(h) {
    return !Number.isFinite(h) || h <= 0 ? "0 KB" : h < 1048576 ? Math.max(1, Math.round(h / 1024)) + " KB" : (h / 1048576).toFixed(2) + " MB";
  }
  var n = tT(), i = It(n);
  it(i, 21, () => t.controller.notifications, (h) => h.id, (h, v) => {
    var b = KI();
    let g;
    var x = A(b), T = A(x), y = D(T, !0), S = m(T, 2), _ = (E) => {
      var z = VI(), C = D(z, !0);
      Z(() => L(C, s(v).body)), N(E, z);
    };
    oe(S, (E) => {
      s(v).body && E(_);
    }), k(x);
    var I = m(x, 2);
    k(b), Z(() => {
      g = Je(b, 1, "os-notification", null, g, {
        success: s(v).tone === "success",
        error: s(v).tone === "error"
      }), L(y, s(v).title);
    }), M("click", I, () => t.controller.dismissNotification(s(v).id)), N(h, b);
  }), k(i);
  var o = m(i, 2), a = (h) => {
    const v = /* @__PURE__ */ ge(() => t.controller.desktopFileView);
    var b = JI(), g = A(b), x = A(g), T = D(x, !0), y = m(x, 2), S = D(y, !0), _ = m(y, 2), I = D(_, !0), E = m(_, 2), z = D(E);
    k(g), k(b), Z((C) => {
      J(g, "aria-label", s(v).name), L(T, s(v).name), L(S, C), L(I, s(v).content || "This file is empty.");
    }, [() => s(v).source === "terminal" ? "~" + s(v).path.slice(17) : "/" + s(v).path]), M("click", b, (C) => {
      C.target === C.currentTarget && t.controller.closeDesktopFile();
    }), M("click", z, () => t.controller.closeDesktopFile()), N(h, b);
  };
  oe(o, (h) => {
    t.controller.desktopFileView && h(a);
  });
  var l = m(o, 2), c = (h) => {
    const v = /* @__PURE__ */ ge(() => t.controller.installPrompt);
    var b = XI(), g = A(b), x = A(g), T = D(x), y = m(x, 2), S = D(y, !0), _ = m(y, 2), I = A(_), E = m(A(I)), z = D(E);
    k(I);
    var C = m(I, 2), W = m(A(C)), G = D(W, !0);
    k(C);
    var ie = m(C, 2), re = m(A(ie)), U = D(re, !0);
    k(ie);
    var _e = m(ie, 2), ue = m(A(_e)), Ee = D(ue, !0);
    k(_e), k(_);
    var Ce = m(_, 2), Fe = m(A(Ce), 2);
    it(Fe, 16, () => s(v).requested, (Oe) => Oe, (Oe, he) => {
      const Pe = /* @__PURE__ */ ge(() => yc(he)), De = /* @__PURE__ */ ge(() => s(v).updating && (s(v).inspection.existing?.grantedPermissions || []).includes(he));
      var te = YI(), fe = A(te);
      Ge(fe);
      var Ae = m(fe, 2), We = A(Ae), Re = D(We, !0), ot = m(We, 2), Tt = D(ot);
      k(Ae), k(te), Z((gt) => {
        hr(fe, gt), fe.disabled = s(De), L(Re, s(Pe)?.title || he), L(Tt, `${(s(Pe)?.description || "Access to this part of HummingOS.") ?? ""}${s(De) ? " Already granted." : ""}`);
      }, [() => s(v).selected.includes(he) || s(De)]), M("change", fe, () => t.controller.toggleInstallPermission(he)), N(Oe, te);
    }), k(Ce);
    var $ = m(Ce, 4), we = A($), ee = m(we, 2), ae = D(ee, !0);
    k($), k(g), k(b), Z((Oe) => {
      L(T, `${s(v).updating ? "Update " : "Install "}${s(v).manifest.name ?? ""}?`), L(S, s(v).manifest.description || "This application asks for permission before it can use part of HummingOS."), L(z, `${s(v).updating && s(v).inspection.existing ? s(v).inspection.existing.version + " → " : ""}${s(v).manifest.version ?? ""}`), L(G, Oe), L(U, s(v).manifest.author || s(v).inspection.publisher || "Not stated"), L(Ee, s(v).inspection.signed && s(v).inspection.signatureValid ? "Signed and verified" : "Not signed"), L(ae, s(v).updating ? "Update" : "Install");
    }, [() => r(s(v).bytes.byteLength)]), M("click", we, () => t.controller.cancelInstallPrompt()), M("click", ee, () => t.controller.confirmInstallPrompt()), N(h, b);
  };
  oe(l, (h) => {
    t.controller.installPrompt && h(c);
  });
  var u = m(l, 2), f = (h) => {
    var v = QI(), b = A(v), g = A(b);
    GI(g, { get controller() {
      return t.controller;
    } });
    var x = m(g, 2), T = D(x);
    k(b), k(v), M("click", v, (y) => {
      y.target === y.currentTarget && t.controller.closeAbout();
    }), M("click", T, () => t.controller.closeAbout()), N(h, v);
  };
  oe(u, (h) => {
    t.controller.aboutOpen && h(f);
  });
  var d = m(u, 2), p = (h) => {
    const v = /* @__PURE__ */ ge(() => t.controller.confirmPrompt);
    var b = eT(), g = A(b), x = A(g), T = D(x, !0), y = m(x, 2), S = D(y, !0), _ = m(y, 2), I = A(_), E = m(I, 2);
    let z;
    var C = D(E, !0);
    k(_), k(g), k(b), Z(() => {
      J(g, "aria-label", s(v).title), L(T, s(v).title), L(S, s(v).message), z = Je(E, 1, "os-dialog-primary", null, z, { danger: s(v).danger }), L(C, s(v).confirmLabel);
    }), M("click", I, () => t.controller.resolveConfirm(!1)), M("click", E, () => t.controller.resolveConfirm(!0)), N(h, b);
  };
  oe(d, (h) => {
    t.controller.confirmPrompt && h(p);
  }), N(e, n), St();
}
Ut(["click", "change"]);
var nT = /* @__PURE__ */ H('<img alt=""/>'), iT = /* @__PURE__ */ H('<button type="button"><span><!></span> <b> </b></button>'), oT = /* @__PURE__ */ H('<div class="os-signin-accounts"></div>'), aT = /* @__PURE__ */ H('<label><span>Confirm password</span> <input type="password" maxlength="80" autocomplete="new-password"/></label> <label><span>Password hint (optional)</span> <input type="text" maxlength="80" autocomplete="off" spellcheck="false" placeholder="Shown after 3 wrong passwords"/></label>', 1), sT = /* @__PURE__ */ H('<p class="os-lock-error" role="alert"> </p>'), lT = /* @__PURE__ */ H('<p class="os-lock-hint"> </p>'), cT = /* @__PURE__ */ H('<div class="os-signin-scrim" role="presentation"><section class="os-dialog os-signin-dialog" role="dialog" aria-modal="true" aria-label="Sign in"><h2> </h2> <!> <form class="os-signin-form" autocomplete="off"><label><span>User name</span> <input type="text" maxlength="40" placeholder="Your name" autocomplete="off" spellcheck="false"/></label> <label><span>Password</span> <input type="password" maxlength="80"/></label> <!> <!> <!> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel"> </button> <button type="submit" class="os-dialog-primary"> </button></div></form></section></div>');
function uT(e, t) {
  xt(t, !0);
  let r = Vn(t, "controller", 7), n = /* @__PURE__ */ B($e(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ B(""), o = /* @__PURE__ */ B(""), a = /* @__PURE__ */ B(""), l = /* @__PURE__ */ B(!1), c, u;
  const f = /* @__PURE__ */ ge(() => r().accounts.find(($) => $.name.toLowerCase() === s(n).trim().toLowerCase()) || null), d = /* @__PURE__ */ ge(() => !s(f) || !s(f).passwordHash);
  async function p($) {
    if ($.preventDefault(), s(l)) return;
    const we = s(n).replace(/\s+/g, " ").trim();
    if (!we) {
      r().lock.error = "Enter a user name to sign in.", c?.focus({ preventScroll: !0 });
      return;
    }
    w(l, !0);
    try {
      await r().signIn(we, s(i), s(o), s(a)), r().lock.error ? u?.focus({ preventScroll: !0 }) : (w(i, ""), w(o, ""));
    } finally {
      w(l, !1);
    }
  }
  function h($) {
    s(l) || (w(n, $.name, !0), w(i, ""), w(o, ""), w(a, ""), r().lock.error = "", r().lock.hint = "", r().lock.attempts = 0, requestAnimationFrame(() => u?.focus({ preventScroll: !0 })));
  }
  Gt(() => {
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
  var v = cT(), b = A(v), g = A(b), x = D(g, !0), T = m(g, 2), y = ($) => {
    var we = oT();
    it(we, 21, () => r().accounts, (ee) => ee.id, (ee, ae) => {
      var Oe = iT();
      let he;
      var Pe = A(Oe), De = A(Pe), te = (Re) => {
        var ot = nT();
        Z(() => J(ot, "src", s(ae).avatar)), N(Re, ot);
      }, fe = (Re) => {
        var ot = tn();
        Z((Tt) => L(ot, Tt), [() => aa(s(ae).name)]), N(Re, ot);
      };
      oe(De, (Re) => {
        s(ae).avatar ? Re(te) : Re(fe, -1);
      }), k(Pe);
      var Ae = m(Pe, 2), We = D(Ae, !0);
      k(Oe), Z(() => {
        J(Oe, "title", "Sign in as " + s(ae).name), he = Je(Oe, 1, "", null, he, { selected: s(f)?.id === s(ae).id }), L(We, s(ae).name);
      }), M("click", Oe, () => h(s(ae))), N(ee, Oe);
    }), k(we), N($, we);
  };
  oe(T, ($) => {
    r().accounts.length && $(y);
  });
  var S = m(T, 2), _ = A(S), I = m(A(_), 2);
  Ge(I), ut(I, ($) => c = $, () => c), k(_);
  var E = m(_, 2), z = m(A(E), 2);
  Ge(z), ut(z, ($) => u = $, () => u), k(E);
  var C = m(E, 2), W = ($) => {
    var we = aT(), ee = It(we), ae = m(A(ee), 2);
    Ge(ae), k(ee);
    var Oe = m(ee, 2), he = m(A(Oe), 2);
    Ge(he), k(Oe), Z(() => {
      ae.disabled = s(l), he.disabled = s(l);
    }), cr(ae, () => s(o), (Pe) => w(o, Pe)), cr(he, () => s(a), (Pe) => w(a, Pe)), N($, we);
  };
  oe(C, ($) => {
    s(d) && $(W);
  });
  var G = m(C, 2), ie = ($) => {
    var we = sT(), ee = D(we, !0);
    Z(() => L(ee, r().lock.error)), N($, we);
  };
  oe(G, ($) => {
    r().lock.error && $(ie);
  });
  var re = m(G, 2), U = ($) => {
    var we = lT(), ee = D(we);
    Z(() => L(ee, `Hint: ${r().lock.hint ?? ""}`)), N($, we);
  };
  oe(re, ($) => {
    r().lock.hint && $(U);
  });
  var _e = m(re, 2), ue = A(_e), Ee = D(ue, !0), Ce = m(ue, 2), Fe = D(Ce, !0);
  k(_e), k(S), k(b), k(v), Z(() => {
    L(x, r().activeAccount ? r().activeAccount.name : "Sign in to HummingOS"), I.disabled = s(l), J(z, "autocomplete", s(d) ? "new-password" : "off"), z.disabled = s(l), L(Ee, r().activeAccount ? "Close" : "Continue without signing in"), Ce.disabled = s(l), L(Fe, s(l) ? "Signing in…" : "Sign in");
  }), M("click", v, ($) => {
    $.target === $.currentTarget && r().continueWithoutSignIn();
  }), Qt("submit", S, p), cr(I, () => s(n), ($) => w(n, $)), cr(z, () => s(i), ($) => w(i, $)), M("click", ue, () => r().continueWithoutSignIn()), N(e, v), St();
}
Ut(["click"]);
var fT = /* @__PURE__ */ H('<section><div class="os-wallpaper"></div> <!> <!> <!> <div class="os-workspace" id="os-workspace"><!> <div class="os-window-layer" id="os-window-layer"></div> <!> <!> <!> <!></div> <!> <!> <!> <!> <div id="os-toast" role="status"> </div></section>');
function dT(e, t) {
  xt(t, !0);
  let r = Vn(t, "controller", 7);
  Sb(r());
  let n, i, o = /* @__PURE__ */ B(!1), a = !1, l = null;
  const c = /* @__PURE__ */ ge(() => rl(r().prefs.wallpaper).id);
  function u(P) {
    const X = P.target;
    X && (r().launcherOpen && !X.closest("#os-launcher") && !X.closest(".os-start-button") && (r().launcherOpen = !1), r().quickOpen && !X.closest("#os-quick") && !X.closest(".os-tray") && !X.closest(".os-island-topbar") && !X.closest(".os-top-button") && (r().quickOpen = !1), r().dateOpen && !X.closest("#os-date") && !X.closest(".os-tray") && !X.closest(".os-island-topbar") && (r().dateOpen = !1), r().contextMenu.open && !X.closest("#os-context") && (r().contextMenu.open = !1));
  }
  function f(P) {
    const X = P.target;
    if (!X) return;
    if (X.closest(".os-context-menu")) {
      P.preventDefault();
      return;
    }
    if (X.closest(".os-window") || X.closest(".os-desktop-icon") || X.closest(".os-launcher") || X.closest(".os-quick-panel")) return;
    P.preventDefault(), r().closePanels();
    const ye = i.getBoundingClientRect(), le = r().uiScale;
    r().openContextMenu(Math.max(6, (P.clientX - ye.left) / le), Math.max(6, (P.clientY - ye.top) / le));
  }
  function d() {
    r().lock.visible || setTimeout(() => {
      const P = document.activeElement?.closest?.(".os-window")?.dataset.window;
      P && r().focusedId !== P && r().focusWindow(P);
    }, 0);
  }
  function p(P) {
    const X = n?.querySelector(".os-taskbar")?.getBoundingClientRect(), ye = X?.height || 48, le = 4;
    return P.clientY < window.innerHeight - ye - le ? !1 : r().prefs.taskbarMode === "floating" ? X ? P.clientX >= X.left - le && P.clientX <= X.right + le : !1 : !0;
  }
  function h(P) {
    if (!r().prefs.taskbarAutoHide) {
      s(o) && w(o, !1);
      return;
    }
    p(P) ? w(o, !0) : P.target?.closest(".os-taskbar") || w(o, !1);
  }
  function v(P) {
    const X = /^#([0-9a-f]{6})$/i.exec(String(P || ""));
    if (!X) return 140;
    const ye = parseInt(X[1], 16), le = (ye >> 16 & 255) / 255, ve = (ye >> 8 & 255) / 255, q = (ye & 255) / 255, me = Math.max(le, ve, q), ze = me - Math.min(le, ve, q);
    if (!ze) return 140;
    let Le = 0;
    return me === le ? Le = (ve - q) / ze % 6 : me === ve ? Le = (q - le) / ze + 2 : Le = (le - ve) / ze + 4, Math.round((Le * 60 + 360) % 360);
  }
  function b(P) {
    const X = String(P.key || "").toLowerCase(), ye = P.ctrlKey || P.metaKey;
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
    ].includes(X) || ye && /^[1-9]$/.test(X) || ye && P.shiftKey && [
      "i",
      "j",
      "c"
    ].includes(X) || P.key === "F5" || P.key === "F12" || P.altKey && [
      "ArrowLeft",
      "ArrowRight",
      "F4"
    ].includes(P.key));
  }
  function g(P) {
    const X = String(P.key || "").toLowerCase();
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
    ].includes(P.code);
  }
  function x(P) {
    return !P.ctrlKey || !P.altKey || P.metaKey ? !1 : String(P.key || "").toLowerCase() === "t" || P.code === "KeyT";
  }
  function T() {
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
  function E(P) {
    if (g(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), _(P.repeat);
      return;
    }
    if (x(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), T();
      return;
    }
    b(P) && (P.preventDefault(), P.stopImmediatePropagation(), Ee(P));
  }
  function z(P) {
    g(P) && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), I());
  }
  function C(P) {
    let X;
    try {
      X = P.document;
    } catch {
      return;
    }
    if (!(!X || y.get(P) === X)) {
      y.set(P, X);
      try {
        P.addEventListener("keydown", E, !0), P.addEventListener("keyup", z, !0);
      } catch {
      }
    }
  }
  function W(P, X = 0) {
    if (X > 6) return;
    let ye;
    try {
      ye = Array.from(P.querySelectorAll("iframe"));
    } catch {
      return;
    }
    for (const le of ye) {
      let ve = null;
      try {
        ve = le.contentWindow;
      } catch {
      }
      if (ve) {
        C(ve);
        try {
          const q = ve.document;
          q && W(q, X + 1);
        } catch {
        }
      }
    }
  }
  function G(P) {
    const X = P.detail;
    X && (X.phase === "down" ? _(!!X.repeat) : X.phase === "up" ? I() : X.phase === "terminal" && T());
  }
  function ie(P, X) {
    const ye = Go(P.id);
    if (!ye) return;
    const le = String(X.key || "").toLowerCase(), ve = X.ctrlKey || X.metaKey;
    if (ve && (le === "t" || le === "n")) {
      le === "t" && X.shiftKey ? ye.reopenTab() : ye.newTab();
      return;
    }
    if (ve && le === "w") {
      ye.closeTab();
      return;
    }
    if (ve && le === "l") {
      ye.focusAddress();
      return;
    }
    if (ve && le === "d") {
      ye.bookmark();
      return;
    }
    if (ve && le === "h") {
      ye.history();
      return;
    }
    if (ve && le === "r") {
      ye.reload();
      return;
    }
    if (ve && le === "tab") {
      ye.cycle(X.shiftKey ? -1 : 1);
      return;
    }
    if (X.key === "F5") {
      ye.reload();
      return;
    }
    if (X.altKey && X.key === "ArrowLeft") {
      ye.back();
      return;
    }
    if (X.altKey && X.key === "ArrowRight") {
      ye.forward();
      return;
    }
  }
  function re(P, X) {
    l && clearInterval(l);
    let ye = 0;
    l = setInterval(() => {
      ye += 1;
      const le = Go(P);
      le ? (l && clearInterval(l), l = null, X ? le.reopenTab() : le.newTab()) : ye > 100 && (l && clearInterval(l), l = null);
    }, 100);
  }
  function U(P = !1) {
    const X = r().windows.find((le) => le.appId === "browser");
    if (X) {
      r().focusWindow(X.id);
      const le = Go(X.id);
      if (le) {
        P ? le.reopenTab() : le.newTab();
        return;
      }
      re(X.id, P);
      return;
    }
    r().openApp("browser");
    const ye = r().windows.find((le) => le.appId === "browser");
    ye && re(ye.id, P);
  }
  function _e() {
    const P = r().windows.find((le) => le.appId === "browser");
    if (P) {
      r().focusWindow(P.id);
      const le = Go(P.id);
      if (le) {
        le.focusAddress();
        return;
      }
    }
    r().openApp("browser");
    const X = r().windows.find((le) => le.appId === "browser");
    if (!X) return;
    let ye = 0;
    l && clearInterval(l), l = setInterval(() => {
      ye += 1;
      const le = Go(X.id);
      le ? (l && clearInterval(l), l = null, le.focusAddress()) : ye > 100 && (l && clearInterval(l), l = null);
    }, 100);
  }
  function ue() {
    r().refreshDesktopItems(), r().showToast("Desktop refreshed");
  }
  function Ee(P) {
    if (g(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), _(P.repeat);
      return;
    }
    if (r().lock.visible) return;
    const X = String(P.key || "").toLowerCase(), ye = X === "t" || P.code === "KeyT";
    if (x(P)) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), T();
      return;
    }
    if (P.target?.closest?.(".console-nano-shell")) return;
    if (P.key === "Escape") {
      r().aboutOpen && r().closeAbout(), r().closePanels();
      return;
    }
    const le = r().focusedWindow, ve = P.ctrlKey || P.metaKey;
    if (ve && ye && !P.altKey) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), U(P.shiftKey);
      return;
    }
    if (ve && !P.altKey && X === "n") {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), le?.appId === "browser" ? ie(le, P) : U(!1);
      return;
    }
    const q = P.shiftKey && [
      "i",
      "j",
      "c"
    ].includes(X);
    if (ve && (b(P) || q)) {
      if (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), X === "w") {
        le?.appId === "browser" ? ie(le, P) : le && r().closeWindow(le.id);
        return;
      }
      if (X === "l") {
        le?.appId === "browser" ? ie(le, P) : _e();
        return;
      }
      if (X === "r") {
        le?.appId === "browser" ? ie(le, P) : ue();
        return;
      }
      if (q) return;
      le?.appId === "browser" && ie(le, P);
      return;
    }
    if (P.key === "F5") {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), le?.appId === "browser" ? ie(le, P) : ue();
      return;
    }
    if (P.key === "F12") {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation();
      return;
    }
    if (P.altKey && (P.key === "ArrowLeft" || P.key === "ArrowRight")) {
      P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), le?.appId === "browser" && ie(le, P);
      return;
    }
    P.altKey && P.key === "F4" && le && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), r().closeWindow(le.id));
  }
  function Ce(P) {
    g(P) && (P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation(), I());
  }
  function Fe() {
    r().noteActivity();
  }
  br(() => {
    try {
      if ("serviceWorker" in navigator) {
        const X = new URL("./sw.js", document.baseURI).href, ye = new URL("./", document.baseURI).href;
        navigator.serviceWorker.register(X, { scope: ye }).catch(() => {
        });
      }
    } catch {
    }
    document.addEventListener("keydown", Ee, !0), document.addEventListener("keyup", Ce, !0), window.addEventListener("pointerdown", Fe, !0), window.addEventListener("blur", d), window.addEventListener("hummingos-home-key", G);
    const P = () => W(document);
    return document.addEventListener("load", P, !0), S = setInterval(() => W(document), 400), W(document), () => {
      document.removeEventListener("keydown", Ee, !0), document.removeEventListener("keyup", Ce, !0), window.removeEventListener("pointerdown", Fe, !0), window.removeEventListener("blur", d), window.removeEventListener("hummingos-home-key", G), document.removeEventListener("load", P, !0), S && clearInterval(S), S = null, l && clearInterval(l);
    };
  });
  var $ = fT();
  let we;
  var ee = m(A($), 2), ae = (P) => {
    {
      let X = /* @__PURE__ */ ge(() => !r().prefs.reduceMotion && r().prefs.animations);
      TI(P, { get active() {
        return s(X);
      } });
    }
  };
  oe(ee, (P) => {
    s(c) === "flurry" && P(ae);
  });
  var Oe = m(ee, 2);
  Kx(Oe, { get controller() {
    return r();
  } });
  var he = m(Oe, 2), Pe = (P) => {
    Yx(P, { get controller() {
      return r();
    } });
  };
  oe(he, (P) => {
    r().prefs.taskbarMode === "floating" && r().prefs.islandTopBar && P(Pe);
  });
  var De = m(he, 2), te = A(De);
  iS(te, { get controller() {
    return r();
  } });
  var fe = m(te, 2);
  it(fe, 21, () => r().windows, (P) => P.id, (P, X) => {
    dI(P, {
      get controller() {
        return r();
      },
      get win() {
        return s(X);
      }
    });
  }), k(fe);
  var Ae = m(fe, 2), We = (P) => {
    wI(P, { get controller() {
      return r();
    } });
  };
  oe(Ae, (P) => {
    r().launcherOpen && P(We);
  });
  var Re = m(Ae, 2), ot = (P) => {
    kI(P, { get controller() {
      return r();
    } });
  };
  oe(Re, (P) => {
    r().quickOpen && P(ot);
  });
  var Tt = m(Re, 2), gt = (P) => {
    AI(P, { get controller() {
      return r();
    } });
  };
  oe(Tt, (P) => {
    r().dateOpen && P(gt);
  });
  var bt = m(Tt, 2), ce = (P) => {
    MI(P, { get controller() {
      return r();
    } });
  };
  oe(bt, (P) => {
    r().contextMenu.open && P(ce);
  }), k(De), ut(De, (P) => i = P, () => i);
  var be = m(De, 2);
  LI(be, { get controller() {
    return r();
  } });
  var Ne = m(be, 2), Xe = (P) => {
    qI(P, { get controller() {
      return r();
    } });
  };
  oe(Ne, (P) => {
    r().lock.visible && P(Xe);
  });
  var Qe = m(Ne, 2), qe = (P) => {
    uT(P, { get controller() {
      return r();
    } });
  };
  oe(Qe, (P) => {
    r().signInPromptOpen && P(qe);
  });
  var j = m(Qe, 2);
  rT(j, { get controller() {
    return r();
  } });
  var Q = m(j, 2);
  let xe;
  var Ve = D(Q, !0);
  k($), ut($, (P) => n = P, () => n), Z((P, X, ye, le, ve, q, me, ze, Le) => {
    we = Je($, 1, "os-root", null, we, { "os-taskbar-revealed": s(o) }), J($, "data-theme", r().prefs.theme), J($, "data-wallpaper", s(c)), J($, "data-reduce-motion", P), J($, "data-taskbar-autohide", X), J($, "data-taskbar-mode", r().prefs.taskbarMode), J($, "data-taskbar-liquid", ye), J($, "data-taskbar-icons", r().prefs.taskbarIconSize), J($, "data-taskbar-drag-transparent", le), J($, "data-island-topbar", ve), J($, "data-desktop-icons", q), J($, "data-monochrome-icons", me), J($, "data-monochrome-tint", ze), Zn($, Le), xe = Je(Q, 1, "os-toast", null, xe, {
      visible: r().toast.visible,
      "os-toast-error": r().toast.tone === "error"
    }), L(Ve, r().toast.message);
  }, [
    () => String(r().prefs.reduceMotion || !r().prefs.animations),
    () => String(r().prefs.taskbarAutoHide),
    () => String(r().prefs.taskbarLiquidGlass),
    () => String(r().prefs.taskbarDragTransparent),
    () => String(r().prefs.taskbarMode === "floating" && r().prefs.islandTopBar),
    () => String(r().prefs.showDesktopIcons),
    () => String(r().prefs.monochromeIcons),
    () => String(r().prefs.monochromeIcons && r().prefs.monochromeIconTint),
    () => `--taskbar-alpha:${Math.max(0.1, 1 - r().taskbarTransparencyEffective / 100)};--topbar-alpha:${Math.max(0.1, 1 - r().prefs.topBarTransparency / 100)};--accent:${r().prefs.accentColor};--ui-scale:${r().uiScale};--font-scale:${r().prefs.fontScale / 100};--app-corner-radius:${Math.max(0, Math.min(24, Number(r().prefs.appCornerRadius) || 0))}px;--app-icon-radius:${Math.max(0, Math.min(50, Math.round(Number(r().prefs.appIconRadius) || 0)))}%;--app-icon-size:${Math.max(24, Math.min(64, Math.round(Number(r().prefs.appIconSize) || 38)))}px;--mono-icon-hue:${v(r().prefs.monochromeIconColor)}deg;--wallpaper-image:${Ux(r().prefs.wallpaper)}`
  ]), Qt("pointerdown", $, u, !0), M("pointermove", $, h), Qt("pointerleave", $, () => {
    w(o, !1);
  }), M("keydown", $, Fe), M("contextmenu", $, (P) => {
    r().lock.visible && P.preventDefault();
  }), M("contextmenu", De, f), N(e, $), St();
}
Ut([
  "pointermove",
  "keydown",
  "contextmenu"
]);
function hT(e) {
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
    r.replaceChildren(), n = nu(dT, {
      target: r,
      props: { controller: t }
    });
  } catch (i) {
    throw console.error("[HummingOS] The desktop could not be mounted", i), i;
  }
  return hT(t), {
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
  qx as DesktopController,
  yT as startDesktop
};
