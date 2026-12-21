var so = Array.isArray, Kh = Array.prototype.indexOf, gi = Array.prototype.includes, us = Array.from, xc = Object.keys, dl = Object.defineProperty, Pr = Object.getOwnPropertyDescriptor, Yh = Object.getOwnPropertyDescriptors, Ac = Object.prototype, Xh = Array.prototype, Ju = Object.getPrototypeOf, Oa = Object.isExtensible, Qh = Object.prototype.hasOwnProperty, ep = () => {
};
function tp(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Ku() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
var g2 = 1 << 24, er = 2048, jt = 4096, hl = 8192, Yu = 16384, Xu = 32768, Ma = 1 << 25, fs = 65536, rp = 1 << 17, wi = 1 << 19, Kr = 1 << 28, w2 = 1 << 20, Ec = 1 << 21, pl = 1 << 22, Xr = 1 << 23, np = 1 << 27, wn = 1 << 26, Wn = /* @__PURE__ */ Symbol("$state"), Qu = /* @__PURE__ */ Symbol("component"), ef = /* @__PURE__ */ Symbol("legacy props"), ip = /* @__PURE__ */ Symbol("proxy path"), tf = /* @__PURE__ */ Symbol("attributes"), Pa = /* @__PURE__ */ Symbol("class"), Na = /* @__PURE__ */ Symbol("style"), za = /* @__PURE__ */ Symbol("text"), Li = /* @__PURE__ */ Symbol("form reset"), Ca = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), op = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var sp = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, _n = {}, mt = /* @__PURE__ */ Symbol("uninitialized");
function ap(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function ds(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function lp(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function cp(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var be = !1;
function Dr(e) {
  be = e;
}
var vl = !1;
function Ho(e) {
  vl = e;
}
var Ee;
function Mt(e) {
  if (e === null)
    throw ds(), _n;
  return Ee = e;
}
function ao() {
  return Mt(/* @__PURE__ */ Hr(Ee));
}
function x(e) {
  if (be) {
    if (/* @__PURE__ */ Hr(Ee) !== null)
      throw ds(), _n;
    Ee = e;
  }
}
function Qt(e = 1) {
  if (be) {
    for (var t = e, r = Ee; t--; ) r = /* @__PURE__ */ Hr(r);
    Ee = r;
  }
}
function jo(e = !0) {
  for (var t = 0, r = Ee; ; ) {
    if (yr(r) === 8) {
      var n = Qn(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ Hr(r);
    e && Il(r), r = i;
  }
}
function ml(e) {
  if (!e || yr(e) !== 8)
    throw ds(), _n;
  return Qn(e) ?? "";
}
function rf(e) {
  return e === this.v;
}
function up(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function nf(e) {
  return !up(e, this.v);
}
function gl(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function wl(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function fp(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function dp(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function hp(e) {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function pp(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function vp(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function mp(e) {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function of(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function gp(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function wp(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function _p(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function bp(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function yp(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var Zn = [];
function sf() {
  var e = Zn;
  Zn = [], tp(e);
}
function qr(e) {
  if (Zn.length === 0 && !Ri) {
    var t = Zn;
    queueMicrotask(() => {
      t === Zn && sf();
    });
  }
  Zn.push(e);
}
function kp() {
  for (; Zn.length > 0; ) sf();
}
var Sp = ~(er | jt);
function ht(e, t) {
  e.f = e.f & Sp | t;
}
function lo(e) {
  (e.f & 512) !== 0 || e.edges === null ? ht(e, 0) : ht(e, jt);
}
function xp(e) {
  let t = e.p;
  for (; t !== null && t.c === null; ) t = t.p;
  return t?.c ?? null;
}
function Ap(e, t) {
  return e === null && gl({ name: t }), e.c ??= new Map(xp(e) || void 0);
}
var yt = null;
function ui(e) {
  yt = e;
}
function Ep(e, t) {
  const r = Ap(yt, "setContext");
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
    r: Te,
    l: null
  };
}
function st(e) {
  var t = yt, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) yf(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, yt = t.p, _l(e);
}
function _l(e = {}) {
  return dl(e, Qu, { value: !0 }), e;
}
function _i() {
  return !0;
}
var Y = null;
function Tp(e, t, r, n) {
  var i = Te, o = t.map(_i() ? Yi : bl);
  {
    n(o);
    return;
  }
  var s = e.filter((f) => !f.settled);
  if (s.length > 0) {
    var a = Ip(be || vl), l = af();
    (s.length === 1 ? s[0].promise : Promise.all(s.map((f) => f.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        a(s[0].run.get_batch());
        try {
          c();
        } catch (f) {
          Nr(f, i);
        } finally {
          Da();
        }
      }
    }).finally(l);
  } else c();
  function c() {
    if (!e.some((p) => p.failed)) {
      if (r.length === 0) {
        n(o);
        return;
      }
      var f = r.map((p) => /* @__PURE__ */ Pp(p)), d = null;
      co(() => {
        for (var p of f) if (Np(p)) {
          u(p);
          return;
        }
        d !== null ? xe.revalidate_branch(d) : d = Ut(() => {
          try {
            n([...o, ...f]);
          } catch (h) {
            Nr(h, i);
          }
        });
      }, fs);
    }
  }
}
function Ip(e = !1) {
  var t = Te, r = Oe, n = yt, i = xe, o = null;
  if (0) var s;
  return function(l = i) {
    Rr(t), rr(r), ui(n), Ho(e), l !== null && (t.f & 16384) === 0 && Jt(l).activate();
  };
}
var Op = !1;
function Da(e = !0) {
  Op = !1, Ho(!1), Rr(null), rr(null), ui(null), e && xe?.deactivate();
}
var Mp = null;
function af() {
  var e = Te, t = e.b, r = Jt(xe);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), Jt(r).decrement(e);
  };
}
function Jt(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function Yi(e) {
  var t = 2 | er;
  return Te !== null && (Te.f |= wi), {
    ctx: yt,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: rf,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: mt,
    wv: 0,
    parent: Te,
    ac: null
  };
}
var on = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Pp(e, t, r, n) {
  var i = Xi(mt);
  i.f |= pl;
  var o = /* @__PURE__ */ new Set(), s = Mp, a = s && xe, l = s && [];
  function c(f = !1) {
    var d = l;
    if (d !== null) {
      l = f ? null : [], f && (a = null);
      for (const p of d) p();
    }
  }
  return Sv(() => {
    var f = Te, d = Ku();
    try {
      var p = e();
      if (p === mt) return;
      var h = Promise.resolve(p), m = Dt?.signal;
      h.then((S) => {
        Da(), m?.aborted || d.resolve(S);
      }, (S) => {
        Da(), !(m?.aborted || S === Ca && s === null) && d.reject(S === Ca ? on : S);
      });
    } catch (S) {
      d.reject(S);
    }
    var g = xe, v = af();
    g.async_deriveds?.get(f)?.reject(on), o.add(d), (g.async_deriveds ??= /* @__PURE__ */ new Map()).set(f, d);
    const _ = (S, b = void 0) => {
      if (l !== null && b !== on && (a ??= g, Jt(g) !== Jt(a))) {
        l.push(() => {
          var y = (f.f & 16384) !== 0 || (g.linked ? g.async_deriveds?.get(f) !== d : !Jt(g).linked);
          _(S, y ? on : b);
        });
        return;
      }
      if (v(), o.delete(d), b) {
        if (l !== null && a !== null && (o.size > 0 || b === on) && Jt(a) === Jt(g) && Jt(g).async_deriveds?.get(f) === d) {
          a = null, c();
          return;
        } else if (b === on) return;
      }
      var k = i.equals(S) && !b && (i.f & 8388608) === 0;
      Jt(g).capture(i, b ?? S, k, !!b), s !== null && (s.switch(g), s.continued.push(() => c(!0)), s = null), n?.(b), n = void 0;
    };
    d.promise.then(_, (S) => _(null, S || "unknown"));
  }), Ml(() => {
    n?.(on), n = void 0;
    for (const f of o) f.reject(on);
    l !== null && queueMicrotask(() => c(!0));
  }), i;
}
function Np(e) {
  return (Ce?.get(e) ?? e).v === mt;
}
// @__NO_SIDE_EFFECTS__
function ye(e) {
  const t = /* @__PURE__ */ Yi(e);
  return Of(t), t;
}
// @__NO_SIDE_EFFECTS__
function bl(e) {
  const t = /* @__PURE__ */ Yi(e);
  return t.equals = nf, t;
}
function zp(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) Pt(t[r]);
  }
}
function hs(e) {
  var t = Te, r = e.parent;
  if (!kr && r !== null && e.v !== mt && (r.f & 24576) !== 0)
    return ap(), lo(e), e.v;
  Rr(r);
  var n = qp;
  try {
    return zp(e), Df(e);
  } finally {
    Rr(t);
  }
}
function Bo(e) {
  var t = e;
  if (ys(t)) {
    var r = ct?.records, n = r?.get(t), i = n === void 0 ? null : $l(t);
    if (n !== void 0 && ro(n.deps, n.dv, i)) {
      if (yn(i)) return;
      r.delete(t), Rf(t, n);
    } else hs(t);
  }
}
function Uo(e) {
  return e;
  var t, r, n, i, o, s, a, l, c;
}
function Cp(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), Rl(t), t.fn !== null && (t.teardown = ep), Fl(t), Nl(t));
}
function lf(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && no(t);
}
var At = null, jn = null, xe = null, _o = null, lt = null;
function $a(e) {
  lt = e;
}
function Zo(e) {
  var t = lt = {
    reverted_values: new Map(lt?.reverted_values),
    derived_cache: null,
    parent: lt
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function yl(e, t) {
  for (var r = lt; r !== null; r = r.parent) {
    var n = r.reverted_values;
    if (t !== void 0) {
      var i = n.get(e);
      if (i === void 0 || i.v === Pi(e)) continue;
      n.set(t, {
        v: t.v,
        wv: bs(),
        e: !1,
        assigned: !1
      });
    }
    n.delete(e), r.derived_cache?.clear();
  }
}
var Ce = null;
function Pi(e) {
  return (Ce?.get(e) ?? e).v;
}
var dn = null, ct = null, La = null, Dp = /* @__PURE__ */ new Set(), $p = /* @__PURE__ */ new Set(), Ri = !1, Fi = null, Hi = null, Tc = 0, No = 0;
function kl() {
  return ++No;
}
var Lp = 1, oa = null, Ic = 0, Ra = [], Wo = [];
function Rp(e) {
  for (let t = Wo.length - 1; t >= 0; t--) e.wv >= Wo[t] && Ra[t].push(e);
}
var Yr = class Fa {
  id = Lp++;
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
  #s = [];
  #i = null;
  #o = null;
  #n = [];
  #a = null;
  #l = null;
  is_fork = !1;
  merged = null;
  merge_requests = null;
  #h = !1;
  #f = !1;
  constructor() {
    jn === null ? At = jn = this : (jn.next = this, this.prev = jn), jn = this;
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
      (n & 24576) === 0 && !this.#d(r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, jt), this.revalidate_branch(r));
    }
  }
  #v(t) {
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
    if (xe = _o = this, this.#e !== null && this.#s.length > 0) {
      for (const S of this.#s) {
        var t = this.#e.get(S) ?? 0;
        t <= 1 ? this.#e.delete(S) : this.#e.set(S, t - 1);
      }
      this.#s.length = 0;
    }
    if (lt?.derived_cache?.clear(), this.started = !0, oa = this.id, this.#o !== null) {
      for (const [S, b] of this.#o) this.#y(S, b);
      this.#o.clear();
    }
    this.activate();
    for (var r = Fi = [], n = [], i = Hi = [], o = Ic + 1; this.#n.length > 0; ) {
      Tc++ > 1e3 && (this.#E(), Fp());
      var s = ++Ic, a = this.#v(s);
      Ra.push(a), Wo.push(s);
      try {
        for (let S = 0; S < a.length; S++) {
          var l = a[S];
          (l.f & 16384) === 0 && this.#p(l, r, n, s);
        }
      } catch (S) {
        const b = this.#g();
        if (b)
          this.#u(n), this.#u(r), this.#u(this.#n), this.#u(i);
        else {
          for (const k of this.#n) ht(k, 0);
          for (const k of i) ht(k, 0);
        }
        this.#n = [];
        for (const k of a) ff(k, 0);
        throw b || this.discard(), S;
      } finally {
        Ra.pop(), Wo.pop();
      }
      if (this.#n.length > 0) {
        for (const S of n) this.#n.push(S);
        for (const S of r) this.#n.push(S);
        n.length = 0, r.length = 0;
      }
    }
    if (xe = null, i.length > 0) {
      var c = Fa.ensure();
      for (const S of i) (S.f & 6144) !== 0 && c.schedule(S, jt);
    }
    if (Fi = null, Hi = null, this.merge_requests !== null && this.merge_requests.size > 0) {
      const S = Array.from(this.merge_requests, Jt).filter((b) => b !== this && b.linked && !b.is_fork).sort((b, k) => b.id - k.id);
      if (this.merge_requests.clear(), S.length > 0) {
        this.#u(n), this.#u(r);
        for (var f = this, d = S.length; d--; ) {
          var p = S[d];
          p !== f && (p.#S(f), f = p);
        }
        return f;
      }
    }
    const h = this.#_();
    if (h)
      return this.#u(n), this.#u(r), h.#S(this), h;
    this.#T(!0), this.#x(this.#t);
    var m = bo, g = si;
    try {
      bo = !0;
      var v = Oc(n);
      Oc(r, v);
    } finally {
      bo = m, si = g;
    }
    this.#i?.resolve();
    var _ = xe;
    if (!this.#e?.size && (this.#n.length === 0 || _ !== null) && this.#E(), _ !== null && lt !== null)
      for (const [S, b] of lt.reverted_values) _.previous.get(S)?.wv !== b.wv && lt.reverted_values.delete(S);
    return _;
  }
  #m(t) {
    return;
    var r, n;
    for (const a of r) {
      var i;
      if (i !== null)
        for (const l of i) {
          var o = l.f;
          if ((o & 2) !== 0) {
            (o & 6144) === 0 && ht(l, jt), r.add(l);
            continue;
          }
          var s = l;
          n.has(s) || (n.add(s), (o & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, jt));
        }
    }
  }
  #p(t, r, n, i) {
    t.wv = i - 1;
    for (var o = t.first; o !== null; ) {
      var s = o.f, a = (s & 96) !== 0;
      if (!(a && o.wv < i || (s & 139264) !== 0 || this.#d(o)) && o.fn !== null) {
        a ? (s & 64) !== 0 && (o.wv = i - 1) : (s & 4) !== 0 ? r.push(o) : (s & 1048576) !== 0 ? n.push(o) : ys(o) && no(o);
        var l = o.first;
        if (l !== null) {
          o = l;
          continue;
        }
      }
      for (; o !== null; ) {
        var c = o.next;
        if (c !== null) {
          o = c;
          break;
        }
        o = o.parent;
      }
    }
  }
  #_() {
    for (var t = this.prev; t !== null; t = t.prev) if (!t.is_fork && this.#k(t)) return t;
    return null;
  }
  #k(t) {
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
        const s = t.previous.get(i);
        s && this.previous.set(i, s);
      }
      this.current.set(i, o);
    }
    for (const [i, o] of t.records ?? []) if ((i.f & 16) === 0) {
      var r = this.records?.get(i);
      (this.records ??= /* @__PURE__ */ new Map()).set(i, o), t.records?.delete(i), Jo(i, r);
    }
    if (t.#s.length > 0) {
      for (const i of t.#s) this.#s.push(i);
      t.#s.length = 0;
    }
    if (t.#o !== null) {
      for (const [i, o] of t.#o) this.#b(i, o);
      t.#o.clear();
    }
    const n = () => t.discard();
    this.oncommit(n), this.ondiscard(n), t.merged = this, t.#E();
  }
  #b(t, r) {
    (r === 2048 || this.#o?.get(t) !== 2048) && (this.#o ??= /* @__PURE__ */ new Map()).set(t, r);
  }
  #u(t) {
    for (var r = 0; r < t.length; r += 1) {
      var n = t[r], i = n.f & (er | jt);
      i !== 0 && (this.#b(n, n.dv === null ? jt : i), ht(n, 0));
    }
  }
  capture(t, r, n, i = !1, o = null) {
    var s = this.previous.get(t), a = jp(this, t);
    s === void 0 && (s = a?.previous.get(t), s === void 0 && (t.v !== mt || (t.f & 4194306) === 0) && (s = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Xr) !== 0,
      assigned: (t.f & wn) !== 0
    }), s !== void 0 && this.previous.set(t, s)), kr ? yl(t) : s !== void 0 && (lt?.reverted_values.set(t, s), lt?.derived_cache?.clear());
    var l = {
      v: r,
      wv: n ? t.wv : bs(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & pl) !== 0
    };
    this.current.set(t, l), bo && (si ??= /* @__PURE__ */ new Set()).add(t), Ce?.set(t, l), n && _s(), dn?.delete(t), !this.is_fork && a !== null && a.previous.set(t, l), !this.is_fork && !n && a === null && Bp(t, l), n || (No++, this.mark(t, er, o));
  }
  deactivate() {
    xe = _o = ct = null;
  }
  flush() {
    var t = Zo(this.previous);
    try {
      this.#c();
    } finally {
      Tc = 0, La = null, Fi = null, Hi = null, lt = t.parent, this.deactivate();
    }
  }
  discard() {
    this.#x(this.#r), this.#E(), this.#i?.resolve();
  }
  #A() {
    return;
    for (let o = At; o !== null; o = o.next)
      if (o !== this) {
        var t, r;
        for (const [s, a] of this.current) {
          var n = o.current.get(s);
          if (n !== void 0)
            if (t && a.v !== n.v && !n.async) o.current.set(s, a);
            else continue;
          r.push(s);
        }
        if (!(!o.started || o.current.size === 0)) {
          var i = !0;
          for (const s of o.current.keys()) if (!this.current.has(s)) {
            i = !1;
            break;
          }
          i && t ? o.discard() : r.length > 0 && (o.#m(r), Dp.add(o));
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
    (this.#t ??= /* @__PURE__ */ new Map()).set(t, hn?.size ? hn : null);
  }
  ondiscard(t) {
    (this.#r ??= /* @__PURE__ */ new Map()).set(t, hn?.size ? hn : null);
  }
  #x(t) {
    t === null || t.size === 0 || (ei(() => {
      for (const [n, i] of t) {
        if (i === null) {
          n(this);
          continue;
        }
        var r = Zo();
        for (const [o, s] of i) r.reverted_values.has(o) && r.reverted_values.set(o, s);
        try {
          n(this);
        } finally {
          lt = r.parent;
        }
      }
    }), t.clear());
  }
  settled() {
    return (this.#i ??= Ku()).promise;
  }
  static ensure() {
    if (xe === null) {
      const t = xe = new Fa();
      _o === null && !Ri && qr(() => {
        t.started || t.flush();
      });
    }
    return xe;
  }
  activate() {
    xe = this, ct = this, oa !== this.id && (oa = null);
  }
  with_view(t) {
    return ct === this ? t() : Wp(() => (this.activate(), t()));
  }
  get_record(t) {
    var r = this.records?.get(t);
    return r;
    var n;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null)
      for (var o = _i(), s = i.length, a = 0; a < s; a++) {
        var l = i[a], c = l.f;
        if (!(!o && l === Te)) {
          var f = (c & er) === 0;
          if (_v && (c & 131072) !== 0) {
            if (!this.is_fork) {
              f && ht(l, r);
              var d = l;
              Go.size === 0 && qr(Up), Go.set(d, this);
            }
          } else if ((c & 2) !== 0) {
            f && ht(l, r);
            var p = l;
            dn?.delete(p), p.mv !== No && (p.mv = No, this.mark(p, jt, n));
          } else if (f) {
            var h = l;
            (c & 16) !== 0 && Wr !== null && (ht(h, r), Wr.add(h)), n !== null ? (ht(h, r), n.push(h)) : this.schedule(h, r);
          }
        }
      }
  }
  schedule(t, r) {
    if (La = t, _o === this || !this.started && !this.is_fork && t === Oe) {
      this.#y(t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && ct === null) {
      this.#y(t, r);
      return;
    }
    (t.f & 2097152) === 0 && (r = jt), this.#b(t, r);
  }
  #y(t, r) {
    (t.f & 2048) === 0 && ht(t, r), this.#n.push(t);
  }
  #T(t = !1) {
    var r = this.records;
    if (r !== null) {
      this.records = null;
      for (const [i, o] of r) {
        if ((i.f & 16386) === 0) {
          var n = !1;
          t && !n && Rf(i, o), Lv(i);
        }
        Jo(i, o);
      }
    }
  }
  #I() {
    return;
    var t, r;
  }
  #E() {
    if (this.linked) {
      var t = this.prev, r = this.next;
      t === null ? At = r : t.next = r, r === null ? jn = t : r.prev = t, this.linked = !1, this.#T();
    }
  }
};
function Sl(e) {
  return cf(e);
}
function cf(e) {
  var t = Ri, r = ct !== xe ? ct : null;
  Ri = !0;
  try {
    var n;
    for (e && (cf(), n = e()); ; ) {
      if (kp(), xe === null) return n;
      xe.flush();
    }
  } finally {
    Ri = t, ct = r;
  }
}
function Fp() {
  if (0) {
    var e;
    for (const r of xe.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    vp();
  } catch (r) {
    Nr(r, La);
  }
}
var bo = !1, si = null, Wr = null, hn = null;
function Hp(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function Oc(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && !xe?.is_skipped(i) && !Hp(i) && ys(i)) {
      Wr = /* @__PURE__ */ new Set();
      var o = to;
      if (no(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && gs(i), Wr?.size > 0) {
        var s = lt;
        t !== null && Zo(t);
        var a = hn;
        hn = new Map(t);
        try {
          for (const c of Wr) {
            if ((c.f & 24576) !== 0 || xe?.is_skipped(c)) continue;
            const f = [c];
            let d = c.parent;
            for (; d !== null; )
              Wr.has(d) && (Wr.delete(d), f.push(d)), d = d.parent;
            for (let p = f.length - 1; p >= 0; p--) {
              const h = f[p];
              (h.f & 24576) !== 0 || xe?.is_skipped(h) || no(h);
            }
          }
        } finally {
          hn = a, Wr?.clear(), lt = s;
        }
      }
      if (to !== o && xe !== null && si !== null) for (const c of si) {
        var l = xe.current.get(c);
        l !== void 0 && l.wv > o && (t ??= /* @__PURE__ */ new Map()).set(c, l);
      }
    }
    si?.clear();
  }
  return Wr = null, t;
}
function jp(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function Bp(e, t) {
  _s(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Xr : e.f & ~Xr, (e.f & 2) !== 0 && (e.f |= wn, lo(e));
}
var Go = /* @__PURE__ */ new Map(), uf = !1, Mc = null;
function Up() {
  Sl(() => {
    const t = Go;
    Go = /* @__PURE__ */ new Map();
    for (const [r, n] of t) {
      const i = Zp.get(r);
      (r.f & 16384) === 0 && ((r.f & 10240) === 0 && ((r.f & 4096) === 0 && ht(r, jt), ys(r) === !1) || Jp(i));
    }
  });
}
var Zp = /* @__PURE__ */ new WeakMap(), ps = !1;
function Wp(e) {
  var t = Ce, r = dn, n = ct;
  ct = null;
  try {
    return e();
  } finally {
    ct = n;
  }
}
function ff(e, t) {
  if (!(t !== 0 && (e.f & 32) !== 0 && e.wv < t)) {
    ht(e, 0);
    for (var r = e.first; r !== null; )
      ff(r, t), r = r.next;
  }
}
function Pc(e, t) {
  return e.label = t, Gp(e.v, t), e;
}
function Gp(e, t) {
  var r;
  try {
    r = e?.[ip];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var qp = /* @__PURE__ */ new Set();
function Xi(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: rf,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function G(e, t) {
  const r = Xi(e, t);
  return Of(r), r;
}
// @__NO_SIDE_EFFECTS__
function df(e, t = !1, r = !0) {
  const n = Xi(e);
  return t || (n.equals = nf), n;
}
function ji(e) {
  if (Oe !== null) {
    var t = Mc && Oe === Mc ? rp : Oe.f;
    ((t & 131072) !== 0 || !$r && (t & 4194322) !== 0) && _i() && (Lr === null || !Lr.has(e)) && bp();
  }
}
function A(e, t, r = !1) {
  return ji(e), un(e, t, r);
}
function un(e, t, r = !1) {
  let n = r ? He(t) : t;
  return Qi(e, n, Hi);
}
function Vp(e, t) {
  return ji(e), Qi(e, t, Hi);
}
function Qi(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = Ce?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var o = Yr.ensure();
    (e.f & 67110914) === 2050 && hs(e), o.capture(e, t, n, !1, r), _i() && Te !== null && (Te.f & 6240) === 0 && Iv(e);
  } else kr && yl(e);
  return t;
}
function Jp(e) {
  Vp(e, e.v + 1);
}
function Nc(e) {
  un(e, e.v + 1);
}
var Kp = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function zc(e) {
  return ((kr && !ps && e.wv <= ws ? lt?.reverted_values.get(e) : void 0) ?? Ce?.get(e) ?? e).v;
}
function He(e) {
  if (typeof e != "object" || e === null || Wn in e || Qu in e) return e;
  const t = Ju(e);
  if (t !== Ac && t !== Xh) return e;
  var r = /* @__PURE__ */ new Map(), n = so(e), i = /* @__PURE__ */ G(0), o = null, s = Gn, a = (h) => {
    if (Gn === s) return h();
    var m = Oe, g = Gn;
    rr(null), Rc(s);
    var v = h();
    return rr(m), Rc(g), v;
  }, l = e;
  n && r.set("length", /* @__PURE__ */ G(e.length, o));
  var c = "";
  let f = !1;
  function d(h) {
    if (!f) {
      f = !0, c = h, Pc(i, `${c} version`);
      for (const [m, g] of r) Pc(g, Yp(c, m));
      f = !1;
    }
  }
  var p = (h, m) => a(() => {
    var g = m?.writable ? m.value : mt, v = /* @__PURE__ */ G(g, o);
    try {
      v.v = He(g);
    } catch {
    }
    return v;
  });
  return new Proxy(l, {
    defineProperty(h, m, g) {
      (!("value" in g) || g.configurable === !1 || g.enumerable === !1 || g.writable === !1) && wp(), ji(i);
      var v = r.get(m);
      return v === void 0 ? a(() => {
        var _ = /* @__PURE__ */ G(g.value, o);
        return r.set(m, _), _;
      }) : un(v, g.value, !0), !0;
    },
    deleteProperty(h, m) {
      ji(i);
      var g = r.get(m);
      if (g === void 0) {
        var v = Pr(h, m);
        if (v === void 0) return !0;
        g = p(m, v), r.set(m, g);
      } else if (Pi(g) === mt)
        return kr && yl(g, i), !0;
      return un(g, mt), Nc(i), !0;
    },
    get(h, m, g) {
      if (m === Wn) return e;
      var v = r.get(m);
      if (v === void 0) {
        var _ = m in h, S = _ ? Pr(h, m) : void 0;
        (!_ || S?.writable || !S && Oe !== null) && (v = a(() => {
          var k = S ? He(h[m]) : mt, y = /* @__PURE__ */ G(k, o);
          return y;
        }), r.set(m, v));
      }
      if (v !== void 0) {
        var b = u(v);
        return b !== mt ? b : Reflect.get(t, m, g);
      }
      return Reflect.get(h, m, g);
    },
    getOwnPropertyDescriptor(h, m) {
      this.has?.(h, m);
      var g = Reflect.getOwnPropertyDescriptor(h, m), v = r.get(m);
      if (v === void 0 && g === void 0 && Oe !== null && (v = p(m, g), r.set(m, v)), v !== void 0) {
        var _ = u(v);
        if (_ === mt) return;
        if (g && "value" in g) g.value = _;
        else return {
          enumerable: !0,
          configurable: !0,
          value: _,
          writable: !0
        };
      }
      return g;
    },
    has(h, m) {
      if (m === Wn) return !0;
      var g = r.get(m), v = g === void 0 && Reflect.has(h, m);
      return g !== void 0 || (Te !== null || Oe !== null) && (!v || Pr(h, m)?.writable) ? (g === void 0 && (g = a(() => {
        var _ = v ? He(h[m]) : mt, S = /* @__PURE__ */ G(_, o);
        return S;
      }), r.set(m, g)), u(g) !== mt || m in t) : v;
    },
    set(h, m, g, v) {
      ji(i);
      var _ = r.get(m), S = Pr(h, m), b = _ === void 0 ? S !== void 0 : Pi(_) !== mt;
      if (!b && S === void 0 && m in h && (!(Pr(t, m) ?? Pr(Ac, m))?.writable || !Oa(h)))
        return !0;
      if (n && m === "length") for (var k = g; k < Pi(_); k += 1) {
        var y = r.get(k + "");
        y === void 0 && k in h && (y = p(k + "", Pr(h, k)), r.set(k + "", y)), y !== void 0 && un(y, mt);
      }
      if (_ === void 0)
        (!b || S?.writable) && (_ = p(m, S), un(_, He(g)), r.set(m, _));
      else {
        var I = a(() => He(g));
        un(_, I);
      }
      if (S?.set && S.set.call(v, g), !b) {
        if (n && typeof m == "string") {
          var T = r.get("length"), D = Number(m);
          Number.isInteger(D) && D >= Pi(T) && un(T, D + 1);
        }
        Nc(i);
      }
      return !0;
    },
    ownKeys(h) {
      u(i);
      var m = Reflect.ownKeys(h).filter((_) => {
        var S = r.get(_);
        return S === void 0 || zc(S) !== mt;
      });
      for (var [g, v] of r) zc(v) !== mt && !Qh.call(h, g) && m.push(g);
      return m;
    },
    setPrototypeOf() {
      _p();
    }
  });
}
function Yp(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : Kp.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
function Ha(e) {
  try {
    if (e !== null && typeof e == "object" && Wn in e) return e[Wn];
  } catch {
  }
  return e;
}
function hf(e, t) {
  return Object.is(Ha(e), Ha(t));
}
var Cc, Xp, pf = of, vf = of;
function Qp() {
  if (Cc === void 0) {
    Cc = window, Xp = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    pf = Pr(t, "firstChild").get, vf = Pr(t, "nextSibling").get, Oa(e) && (e[Pa] = void 0, e[tf] = null, e[Na] = void 0, e.__e = void 0), Oa(r) && (r[za] = void 0);
  }
}
function ev(e) {
  return Y ? Y.createText(e) : document.createTextNode(e);
}
function eo() {
  return Y ? Y.createText("") : document.createTextNode("");
}
function Kn() {
  return Y ? Y.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Ct(e) {
  return Y ? Y.getFirstChild(e) : pf.call(e);
}
// @__NO_SIDE_EFFECTS__
function Hr(e) {
  return Y ? Y.getNextSibling(e) : vf.call(e);
}
function E(e, t) {
  if (!be) return /* @__PURE__ */ Ct(e);
  var r = /* @__PURE__ */ Ct(Ee);
  if (r === null) r = tr(Ee, eo());
  else if (t && yr(r) !== 3) {
    var n = eo();
    return Tn(r, n), Mt(n), n;
  }
  return t && vs(r), Mt(r), r;
}
function dt(e, t = !1) {
  if (!be) {
    var r = /* @__PURE__ */ Ct(e);
    return rv(r) && Qn(r) === "" ? /* @__PURE__ */ Hr(r) : r;
  }
  if (t) {
    if (yr(Ee) !== 3) {
      var n = eo();
      return Ee && Tn(Ee, n), Mt(n), n;
    }
    vs(Ee);
  }
  return Ee;
}
function L(e, t = !1) {
  if (!be) return /* @__PURE__ */ Ct(e);
  var r = E(e, t);
  return x(e), r;
}
function w(e, t = 1, r = !1) {
  let n = be ? Ee : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ Hr(n);
  if (!be) return n;
  if (r) {
    if (yr(n) !== 3) {
      var o = eo();
      return n === null ? i && nv(i, o) : Tn(n, o), Mt(o), o;
    }
    vs(n);
  }
  return Mt(n), n;
}
function xl(e) {
  if (Y) {
    for (var t = Y.getFirstChild(e); t !== null; ) {
      var r = Y.getNextSibling(t);
      Y.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function mf() {
  return hn === null ? !1 : (Te.f & Xu) !== 0;
}
function gf(e, t, r) {
  return Y ? Y.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function bn() {
  return Y ? Y.createFragment() : document.createDocumentFragment();
}
function tv(e = "") {
  return Y ? Y.createComment(e) : document.createComment(e);
}
function Al(e, t, r = "") {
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
function vs(e) {
  if (Y || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && yr(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function rv(e) {
  return Y ? !!e && yr(e) === 8 : e instanceof Comment;
}
function yr(e) {
  if (e != null) {
    if (Y) {
      const t = Y.getNodeType(e);
      return sp[t];
    }
    return e.nodeType;
  }
}
function El(e) {
  return Y ? "" : e.nodeName;
}
function Tl(e) {
  return Y ? Y.getLastChild(e) : e.lastChild;
}
function wf(e) {
  return Y ? Y.getParent(e) : e.parentNode;
}
function tr(e, t) {
  return Y ? (Y.insert(e, t, null), t) : e.appendChild(t);
}
function Tn(e, t) {
  if (Y) {
    var r = Y.getParent(e);
    Y.insert(r, t, e);
    return;
  }
  e.before(t);
}
function nv(e, t) {
  if (Y) {
    var r = Y.getParent(e), n = Y.getNextSibling(e);
    Y.insert(r, t, n);
    return;
  }
  e.after(t);
}
function Il(e) {
  if (Y) {
    Y.remove(e);
    return;
  }
  e.remove();
}
function iv(e, t) {
  return Y ? (Y.remove(t), t) : e.removeChild(t);
}
function ov(e, t) {
  if (Y) {
    Y.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Qn(e) {
  return Y ? Y.getText(e) : e.nodeValue;
}
function Ol(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function sv(e, t) {
  if (Y) {
    Ol(Y, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function av(e, t) {
  if (Y) {
    Ol(Y, e, "checked", t);
    return;
  }
  e.checked = t;
}
function ms(e, t) {
  return Y ? Y.getAttribute(e, t) : e.getAttribute(t);
}
function fi(e, t) {
  if (Y) {
    Y.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function ja(e, t) {
  return Y ? Y.hasAttribute(e, t) : e.hasAttribute(t);
}
function lv(e, t) {
  Y && wl({ operation: "innerHTML" }), e.innerHTML = t;
}
function _f(e, t) {
  return Y && wl({ operation: "importNode" }), document.importNode(e, t);
}
function bf(e, t, r, n) {
  if (Y) {
    Y.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function cv(e, t, r, n) {
  if (Y) {
    Y.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function uv(e, t) {
  return Y && wl({ operation: "dispatchEvent" }), e.dispatchEvent(t);
}
function fv(e, t, r, n) {
  e.style.setProperty(t, r, n);
}
function dv(e, t) {
  e.style.removeProperty(t);
}
function hv(e, t) {
  if (Y) {
    Y.setAttribute(e, "style", t);
    return;
  }
  e.style.cssText = t;
}
function pv(e, t, r) {
  e.classList.toggle(t, r);
}
function vv(e) {
  var t = Te;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Nr(e, t);
}
function Nr(e, t) {
  if (e === _n) throw e;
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
function mv(e) {
  Te === null && (Oe === null && pp({ rune: e }), hp()), kr && dp({ rune: e });
}
function gv(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function jr(e, t) {
  var r = Te;
  r !== null && (r.f & 8192) !== 0 && (e |= hl);
  var n = {
    ctx: yt,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | er | 512,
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
    Fi !== null ? Fi.push(n) : Yr.ensure().schedule(n, er);
  else if (t !== null) {
    try {
      no(n);
    } catch (s) {
      throw Pt(n), s;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= fs));
  }
  if (i !== null && (i.parent = r, r !== null && gv(i, r), Oe !== null && (Oe.f & 2) !== 0 && (e & 64) === 0)) {
    var o = Oe;
    (o.effects ??= []).push(i);
  }
  return n;
}
function wv() {
  return Oe !== null && !$r;
}
function Ml(e) {
  const t = jr(0, null);
  return ht(t, 0), t.teardown = e, t;
}
function wr(e) {
  mv("$effect");
  var t = Te.f;
  if (!Oe && (t & 32) !== 0 && yt !== null && !yt.i) {
    var r = yt;
    (r.e ??= []).push(e);
  } else return yf(e);
}
function yf(e) {
  return jr(4, e);
}
var _v = !1;
function bv(e) {
  Yr.ensure();
  const t = jr(64 | wi, e);
  return () => {
    Pt(t);
  };
}
function yv(e) {
  Yr.ensure();
  const t = jr(64 | wi, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? di(t, () => {
      Pt(t), n(void 0);
    }) : (Pt(t), n(void 0));
  });
}
function kv(e) {
  return jr(4, e);
}
function Sv(e) {
  return jr(pl | wi, e);
}
function Pl(e, t = 0) {
  return jr(t, e);
}
function Q(e, t = [], r = [], n = []) {
  Tp(n, t, r, (i) => {
    jr(0, () => {
      e(...i.map(u));
    });
  });
}
function co(e, t = 0) {
  var r = jr(16 | t, e);
  return r;
}
function Ut(e) {
  return jr(32 | wi, e);
}
function kf(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = kr, n = ws, i = lt, o = Oe;
    Lc(!0), rr(null);
    try {
      t.call(null);
    } catch (s) {
      Nr(s, e.parent);
    } finally {
      Lc(r, n), $a(i), rr(o);
    }
  }
}
function Nl(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    Rl(n);
    var i = n.next;
    (n.f & 64) !== 0 ? (r !== null && gs(n), Sf(n)) : Pt(n, t), n = i;
  }
}
function xv(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 64) !== 0 ? (gs(t), Sf(t)) : (t.f & 32) === 0 && Pt(t), t = r;
  }
}
function Sf(e) {
  e.parent = e.prev = e.next = null, Rp(e);
}
function Pt(e, t = !0) {
  var r = !1, n = null;
  t && e.nodes !== null && e.nodes.end !== null && (Av(e.nodes.start, e.nodes.end), r = !0), e.f |= Ma, Nl(e, t && !r), Fl(e);
  var i = e.nodes && e.nodes.t;
  if (i !== null) for (const s of i) s.stop();
  kf(e), e.f ^= Ma, e.f |= Yu;
  var o = e.parent;
  o !== null && o.first !== null && gs(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Av(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Hr(e);
    Il(e), e = r;
  }
}
function gs(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function di(e, t, r = !0) {
  var n = [];
  e.f |= 256, xf(e, n, !0);
  var i = () => {
    r && Pt(e), t && t();
  }, o = n.length;
  if (o > 0) {
    var s = lt, a = () => {
      if (!--o) {
        var c = lt;
        try {
          s && (s.derived_cache?.clear(), $a(s)), i();
        } finally {
          s && $a(c);
        }
      }
    };
    for (var l of n) l.out(a);
  } else i();
}
function xf(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= hl;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const a of n) (a.is_global || r) && t.push(a);
    for (var i = e.first; i !== null; ) {
      var o = i.next;
      if ((i.f & 268435520) === 0) {
        var s = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        xf(i, t, s ? r : !1);
      }
      i = o;
    }
  }
}
function pn(e) {
  if ((e.f & 8448) !== 0) {
    var t = (e.f & Kr) === 0;
    t && (e.f &= -257), Af(e, !0, t);
  }
}
function Af(e, t, r) {
  e.f &= ~hl;
  var n = !1;
  ((e.f & 6144) !== 0 || n) && Yr.ensure().schedule(e, jt);
  for (var i = e.first; i !== null; ) {
    var o = i.next, s = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
    (i.f & 268435776) === 0 && Af(i, s ? t : !1, r), i = o;
  }
  var a = e.nodes && e.nodes.t;
  if (r && a !== null)
    for (const l of a) (l.is_global || t) && l.in();
}
function zl(e, t) {
  if (e.nodes)
    for (var r = null, n = e.nodes.start, i = e.nodes.end; n !== null; ) {
      var o = n === i ? null : /* @__PURE__ */ Hr(n);
      tr(t, n), n = o;
    }
}
var Ev = null;
function Dc(e) {
  be && /* @__PURE__ */ Ct(e) !== null && xl(e);
}
var $c = !1;
function Ef() {
  $c || ($c = !0, bf(document, "reset", (e) => {
    if (!(e.target instanceof HTMLFormElement)) return;
    const t = e.target;
    Promise.resolve().then(function r() {
      if (e.eventPhase !== Event.NONE) {
        setTimeout(r);
        return;
      }
      if (!e.defaultPrevented) {
        var n = Reflect.get(HTMLFormElement.prototype, "elements", t);
        for (const i of n) i[Li]?.();
      }
    });
  }, { capture: !0 }));
}
function qo(e) {
  var t = Oe, r = Te;
  rr(null), Rr(null);
  try {
    return e();
  } finally {
    rr(t), Rr(r);
  }
}
function Tv(e, t, r, n = r) {
  e.addEventListener(t, () => qo(r));
  const i = e[Li];
  i ? e[Li] = () => {
    i(), n(!0);
  } : e[Li] = () => n(!0), Ef();
}
function Tf(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || Ha(r) === t) : e.includes(t);
}
var kr = !1, ws = 0;
function Lc(e, t = to) {
  kr = e, ws = t;
}
var If = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, Oe = null, zo = null, $r = !1;
function rr(e) {
  Oe = e;
}
var Te = null;
function Rr(e) {
  Te = e;
}
var Lr = null;
function Of(e) {
  Oe !== null && ((Oe.f & 2097152) !== 0 || (Oe.f & 2) !== 0) && (Lr ??= /* @__PURE__ */ new Set()).add(e);
}
var it = null, Bi = null, Or = null;
function Iv(e) {
  zo !== null && (Or ??= []).push(e);
}
var to = 1, Mf = [], Yt = 1, ai = 1;
function Cl() {
  return ai - Yt - (it === null ? 0 : it.length);
}
var Ov = 0, Gn = 0;
function Rc(e) {
  Gn = e;
}
var vn = 0, mn = null, Vo = 0, Ba = 0;
function _s() {
  (vn !== 0 || Ce !== null) && (mn?.clear(), Ba++, Vo = kl());
}
function Mv() {
  vn = 0, mn = null;
}
function Pv(e) {
  if (mn !== null) {
    var t = mn.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function bs(e = !1) {
  return e || _s(), ++to;
}
function Pf(e) {
  return Ce === null ? (Bo(e), e.wv) : (e.f & 2) !== 0 ? Uo(e).wv : (Ce.get(e) ?? e).wv;
}
function ro(e, t, r = null) {
  if (e !== null) {
    vn !== 0 && Ce !== null && (vn += t.length, vn > 1e5 && (mn ??= /* @__PURE__ */ new Map()));
    for (var n = 0; n < t.length; n++) {
      var i = Pf(e[n]);
      if (yn(r)) return !0;
      if (i !== t[n]) return !1;
    }
  }
  return !0;
}
function Dl(e, t, r = null, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    if (yn(r)) return !1;
    var o = e[i];
    if ((o.f & 2) === 0) {
      if (Pf(o) > t) return !0;
      continue;
    }
    var s = o;
    if (Ce === null ? Bo(o) : s = Uo(o), yn(r)) return !1;
    if (s.wv > t) {
      if (s === o ? (o.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(s)) continue;
      if (Dl(s.deps, t, r, n)) return !0;
      n.add(s);
    }
  }
  return !1;
}
function Nf(e) {
  return (e.f & 4194320) !== 0 && ct?.get_record(e) || e;
}
function $l(e) {
  var t = (e.f & 2) !== 0 ? e.parent : e;
  return yn(t) ? null : t;
}
function yn(e) {
  return e !== null && (e.f & 16384) !== 0;
}
function ys(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67110912) === 2048) return !0;
  var r = $l(e);
  if ((t & 67108864) !== 0) {
    if (Dl(e.deps, e.wv, r)) return !0;
  } else {
    var n = Nf(e), i = n.deps, o = n.dv;
    if (o === null) return !0;
    if (vn !== 0 && (t & 514) === 2 && Ce === null) {
      var s = e, a = Vo;
      if (s.mv === a) return !1;
      if (!ro(i, o, r)) return !0;
      a === Vo && !yn(r) && (s.mv = a);
    } else if (!ro(i, o, r)) return !0;
  }
  return yn(r) || (t & 512) !== 0 && ht(e, 0), !1;
}
function zf(e, t, r, n = er) {
  var i = e.reactions;
  if (i !== null && !(Lr !== null && Lr.has(e)))
    for (var o = 0; o < i.length; o++) {
      var s = i[o];
      if ((s.f & 2) !== 0) {
        var a = s;
        if (a.mv === r) continue;
        a.mv = r, zf(a, t, r, jt);
      } else t === s && Yr.ensure().schedule(t, n);
    }
}
var Dt = null, _r = !1;
function kn(e) {
  _r && e && qo(() => e.abort(Ca));
}
function Jo(e, t, r = !1) {
  if (!(!_r || !t?.ac)) {
    for (var n = At; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === ct || Ll(xe, n)))) return;
    kn(t.ac), t.ac = null;
  }
}
function Nv(e, t) {
  var r = xe, n = (t & 2) !== 0;
  if (!(n && kr && !ps)) {
    var i = r === null || !r.is_fork;
    Jo(e, ct?.records?.get(e), !0), (n ? Ce === null || i && zv(e) : i) && kn(e.ac);
    for (var o = At; o !== null; o = o.next) Ll(r, o) && Jo(e, o.records?.get(e), !0);
  }
}
function Cf(e) {
  kn(e.ac), e.ac = Dt;
}
function zv({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function Ll(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (Ce === null || t.previous.size === 0 || e.folded.includes(t));
}
function Rl(e) {
  if (!_r || (e.f & 134217728) === 0) return !1;
  e.f ^= np, kn(e.ac), e.ac = null;
  for (var t = At; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (kn(r.ac), r.ac = null);
  }
  return !0;
}
function Cv(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : ct !== null && ct === xe;
}
function Df(e) {
  const t = xe;
  var r = it, n = Yt, i = Bi, o = Or, s = Oe, a = zo, l = Lr, c = yt, f = $r, d = Gn, p = e.f, h = e.deps;
  Yt = ai, it = null, Bi = null, Or = null, Oe = (p & 96) === 0 ? e : null, Lr = null, zo = e, ui(e.ctx), $r = !1, Gn = ++Ov;
  var m = Dt;
  Dt = null, _r && (p & 134217728) !== 0 && Nv(e, p);
  try {
    e.f |= Ec;
    var g = (0, e.fn)();
    if (e.f |= Xu, Hc(e, p, g, !1), Or !== null && _i() && !$r && ai > Yt && (e.f & 6146) === 0)
      for (var v = kl(), _ = 0; _ < Or.length; _++) zf(Or[_], e, v);
    return Or !== null && s !== null && s === a && s !== e && (o === null ? o = Or : o.push(...Or)), g;
  } catch (k) {
    var S = k;
    try {
      if (uf && (p & 2) !== 0) throw k;
      S = vv(k);
    } finally {
      Hc(e, p, S, S === k);
    }
    return S;
  } finally {
    var b = Dt?.signal;
    _r && t !== null && b !== void 0 && b.addEventListener("abort", () => {
      if (xe !== null) {
        const k = Jt(t);
        k !== xe && k.linked && !k.is_fork && (xe.merge_requests ??= /* @__PURE__ */ new Set()).add(k);
      }
    }), it !== null && Fc(it, it.length), h !== null && Fc(h, Cl()), e.f ^= Ec, ai = Yt, Yt = n, it = r, Bi = i, Or = o, Oe = s, zo = a, Lr = l, ui(c), $r = f, Gn = d, Dt = m;
  }
}
function Fc(e, t) {
  if (Yt === 1) for (let r = 0; r < t; r++) e[r].rv = 0;
  else for (let r = t - 1; r >= 0; r--) e[r].rv = Mf.pop();
}
function Hc(e, t, r, n) {
  var i = e.deps, o = ai - Yt, s = e.dv;
  if ((e.f & 16384) !== 0) {
    kn(Dt);
    return;
  }
  if (_r && Dt !== null && (e.f & 134217728) === 0 && (kn(Dt), Dt = null), (t & 2) !== 0 && kr && !ps) {
    Fv(i, o, t, r, n);
    return;
  }
  if ((t & 2) !== 0 && Ce === null && At !== null && At.next !== null && Lf(e, t), it === null && Ce === null && s !== null && o === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var a = 0; a < o; a++) s[a] = i[a].wv;
    s.length !== o && (s.length = o), (t & 2) !== 0 && $f(e, r, n), _r && (e.ac || Dt) && Cf(e);
    return;
  }
  Dv(e, t, o, r, n);
}
function $f(e, t, r) {
  if (uf && r) {
    e.dv = null, ht(e, er);
    return;
  }
  var n = e.f & ~wn;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = bs(!0), n = r ? n | Xr : n & ~Xr), e.f = n, lo(e);
}
function Dv(e, t, r, n, i) {
  var o = Cv(t), s = e.deps, a = s, l = Cl();
  (it !== null || l !== s?.length) && (a = l === 0 ? it : s.slice(0, l).concat(it ?? []));
  var c = (!o && Ce === null ? e.dv : Bi) ?? [];
  if (Ce === null) for (var f = 0; f < r; f++) c[f] = a[f].wv;
  else for (f = 0; f < r; f++) {
    var d = a[f];
    (d.f & 2) === 0 ? c[f] = (Ce.get(d) ?? d).wv : c[f] ??= -1;
  }
  if (Ce !== null && (t & 2) !== 0) {
    var p = e, h = Ce.get(p);
    for (o = h !== void 0 && h.wv !== p.wv, f = 0; !o && f < r; f++)
      d = a[f], o = c[f] !== d.wv || (d.f & 6144) !== 0;
    o || Lf(p, t);
  }
  c.length !== r && (c.length = r);
  var m = o || Ff(e), g = wv() && (e.f & 512) !== 0, v = e.edges;
  if (o && v !== null) {
    if (it !== null) {
      e.edges = v = v.slice();
      for (d of it) gi.call(v, d) || (v.push(d), g && (d.reactions ??= []).push(e));
    }
  } else if (!m && v === s) {
    if (v !== null) for (f = l; f < v.length; f++) Ko(e, v[f]);
    if (g && it !== null) for (d of it) (d.reactions ??= []).push(e);
    e.edges = a;
  } else {
    var _ = new Set(a);
    if (m) for (var S = At; S !== null; S = S.next) for (d of S.records?.get(e)?.deps ?? []) _.add(d);
    var b = m ? Array.from(_) : a;
    for (d of v ?? []) _.delete(d) || Ko(e, d);
    if (g) for (d of _) (d.reactions ??= []).push(e);
    e.edges = b;
  }
  if (o) {
    var k = ct;
    (k.records ??= /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: a,
      dv: c,
      v: n,
      e: i,
      wv: $v(e, k, n, i),
      ac: Dt
    } : {
      deps: a,
      dv: c,
      ac: Dt
    });
  } else
    e.deps = a, e.dv = c, _r && (e.ac || Dt) && Cf(e), (t & 2) !== 0 && ($f(e, n, i), ct?.records?.delete(e));
}
function Lf(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = _r ? e.ac : null, o = i !== null && xe !== null && xe.is_fork && !i.signal.aborted, s = At; s !== null; s = s.next) s !== ct && !s.records?.has(e) && (i === null || o || Ll(xe, s)) && (n ??= {
      deps: e.deps,
      dv: r.slice(),
      v: e.v,
      wv: e.wv,
      e: (t & Xr) !== 0
    }, (s.records ??= /* @__PURE__ */ new Map()).set(e, n));
    o && n !== void 0 && (n.ac = i, e.ac = null);
  }
}
function $v(e, t, r, n) {
  return e.wv;
  if (!n) {
    var i;
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
}
function Rf(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | Xr : r.f & ~Xr) & ~wn, lo(r);
  }
  _r && kn(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function Ff(e) {
  for (var t = At; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Lv(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || Ff(e))) {
    for (var n of t) (r === null || !gi.call(r, n)) && Ko(e, n);
    e.edges = r;
  }
}
function Hf(e, t) {
  var r = e.reactions ??= [];
  gi.call(r, t) || r.push(t);
}
function Ko(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Kh.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (it === null || !gi.call(it, t))) {
    var o = t;
    if ((o.f & 512) !== 0 && (o.f ^= 512, dn?.delete(o)), o.v !== mt && lo(o), _r && Rl(o)) {
      _s(), ht(o, er), o.dv = null;
      for (var s = At; s !== null; s = s.next) s.records?.delete(o);
      dn?.delete(o);
    }
    Cp(o), Fl(o);
  }
}
function Fl(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) Ko(e, t[r]);
}
function no(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    ht(e, 0);
    var r = Te;
    Te = e;
    var n = null;
    if (0)
      var i, o;
    try {
      if ((t & 16777232) !== 0 ? xv(e) : Nl(e), kf(e), (e.f & 16384) !== 0) return;
      var s = Df(e);
      if (e.teardown = typeof s == "function" ? s : null, (t & 96) === 0 && (e.wv = to), 0)
        for (var a of e.edges) ;
    } finally {
      Te = r;
    }
  }
}
async function Ht() {
  await Promise.resolve(), Sl();
}
function u(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  Ev?.add(e);
  var i = null, o = !1;
  if (Oe !== null && !$r && !(Te !== null && (Te.f & 16384) !== 0) && (Lr === null || !Lr.has(e))) {
    n = r && (e.f & 512) === 0 && (Oe.f & 512) !== 0;
    var s = Oe.deps;
    if ((Oe.f & 2097152) !== 0)
      e.rv < Yt && (Yt !== 1 && Mf.push(e.rv), e.rv = ai++, it !== null ? it.push(e) : (s === null || s[e.rv - Yt] !== e) && (it = [e])), o = !0;
    else {
      i = Oe;
      var a = Oe.edges;
      (a === null || !gi.call(a, e)) && (Oe.edges = a === null ? [e] : [...a, e]), Hf(e, Oe);
    }
  }
  if (0) {
    if (!$r && ct === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (Oe === null || (Oe.f & 2097152) === 0) && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (0 && !e.trace) {
      if (l)
        var c, f;
    }
  }
  if (kr && !ps) {
    var d = Bf(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var p;
  if (r) {
    var h = e, m = (t & 32768) === 0 && h.edges === null;
    if (n && (h.f |= 512), (t & 512) === 0 && !m) {
      var g = vn === 0;
      g && (vn = 1, Vo = kl());
      try {
        Ce === null ? Bo(h) : p = Uo(h);
      } finally {
        g && Mv(), n && (lf(h), jf(h));
      }
    } else Ce === null ? Bo(h) : p = Uo(h);
    if (p !== void 0 && o) {
      var v = e.rv - Yt, _ = Bi ??= new Array(v + 1), S = _[v];
      S === void 0 ? _[v] = p.wv : S !== p.wv && (_[v] = -1);
    }
  } else Ce !== null && (p = Ce.get(e));
  if (i !== null && Rv(i, e, p === void 0 ? e.wv : p.wv), p !== void 0 && p !== e) {
    if (p.e) throw p.v;
    return p.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Rv(e, t, r) {
  var n = Nf(e), i = n.deps;
  n.dv !== null && (i === null || !gi.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function jf(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Hf(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (lf(t), jf(t));
}
function Fv(e, t, r, n, i) {
  for (var o = 0, s = Cl(), a = 0; a < t; a++) {
    var l = a < s ? e[a] : it[a - s];
    o = Math.max(o, Uf(l));
  }
  If = {
    v: n,
    wv: o,
    e: i,
    assigned: (r & wn) !== 0
  };
}
function Bf(e) {
  var t = e.wv > ws ? void 0 : lt?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (lt ?? Zo()).derived_cache ??= /* @__PURE__ */ new Map(), i = n.get(r);
  if (i !== void 0) return i;
  var o = t ?? Ce?.get(r), s = o === void 0 ? (r.f & wn) !== 0 : o.assigned, a = o === void 0 && !s ? r.dv : null, l = r.deps ?? [], c = s || a !== null, f = a?.length ?? l.length;
  o ??= {
    v: r.v,
    wv: r.wv,
    e: (r.f & Xr) !== 0,
    assigned: (r.f & wn) !== 0
  };
  for (var d = 0; c && d < f; d++) {
    var p = Uf(l[d]);
    c = a === null ? p <= o.wv : p === a[d];
  }
  return c ? i = o : (hs(r), i = If, o.wv < i.wv && !o.e && !i.e && r.equals.call(o, i.v) && (i.wv = o.wv)), n.set(r, i), i;
}
function Uf(e) {
  return (Bf(e) ?? Ce?.get(e) ?? e).wv;
}
function ei(e) {
  var t = $r;
  try {
    return $r = !0, e();
  } finally {
    $r = t;
  }
}
var Hv = [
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
], b2 = [
  ...Hv,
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
], jv = ["touchstart", "touchmove"];
function Bv(e) {
  return jv.includes(e);
}
var Uv = [
  "$state",
  "$state.raw",
  "$state.deep",
  "$derived",
  "$derived.deep",
  "$derived.by"
], y2 = [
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
], Ni = /* @__PURE__ */ Symbol("events"), Co = /* @__PURE__ */ Symbol("propagation stopped at"), Zf = /* @__PURE__ */ new Set(), Ua = /* @__PURE__ */ new Set();
function Zv(e) {
  if (!be) return;
  fi(e, "onload"), fi(e, "onerror");
  const t = e.__e;
  t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
    e.isConnected && uv(e, t);
  }));
}
function Wv(e, t, r, n = {}) {
  var i = Y != null;
  function o(...s) {
    if (i) return qo(() => r?.apply(this, s));
    var a = s[0];
    if (n.capture || Za.call(t, a), n.capture || a[Co] !== t) return qo(() => r?.call(this, a));
  }
  return bf(t, e, o, n), o;
}
function vr(e, t, r, n, i) {
  var o = {
    capture: n,
    passive: i
  }, s = Wv(e, t, r, o);
  Y == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Ml(() => {
    cv(t, e, s, o);
  });
}
function C(e, t, r) {
  (t[Ni] ??= {})[e] = r;
}
function xt(e) {
  for (var t = 0; t < e.length; t++) Zf.add(e[t]);
  for (var r of Ua) r(e);
}
var yo = /* @__PURE__ */ new Map();
function Gv(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var o = n[i];
      if (!t.has(o)) {
        t.add(o);
        var s = Bv(o);
        for (const c of [e, document]) {
          var a = yo.get(c);
          a === void 0 && (a = /* @__PURE__ */ new Map(), yo.set(c, a));
          var l = a.get(o);
          l === void 0 ? (c.addEventListener(o, Za, { passive: s }), a.set(o, 1)) : a.set(o, l + 1);
        }
      }
    }
  };
  return r(us(Zf)), Ua.add(r), () => {
    for (var n of t) for (const s of [e, document]) {
      var i = yo.get(s), o = i.get(n);
      --o == 0 ? (s.removeEventListener(n, Za), i.delete(n), i.size === 0 && yo.delete(s)) : i.set(n, o);
    }
    Ua.delete(r);
  };
}
var sa = null, aa = !1;
function Za(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[Co] === t)) {
    r || delete e[Co];
    var n = t.ownerDocument, i = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
    sa = e, aa || (aa = !0, setTimeout(() => {
      aa = !1, sa = null;
    }));
    var a = 0, l = sa === e && e[Ni];
    if (l) {
      var c = o.indexOf(l);
      if (c !== -1 && (t === document || t === window)) {
        e[Ni] = t;
        return;
      }
      var f = o.indexOf(t);
      if (f === -1) return;
      c <= f && (a = c);
    }
    if (s = o[a] || e.target, s !== t) {
      dl(e, "currentTarget", {
        configurable: !0,
        get() {
          return s || n;
        }
      });
      var d = Oe, p = Te;
      rr(null), Rr(null);
      try {
        for (var h, m = []; s !== null && s !== t; ) {
          try {
            var g = s[Ni]?.[i];
            g != null && (!s.disabled || e.target === s) && g.call(s, e);
          } catch (v) {
            h ? m.push(v) : h = v;
          }
          if (e.cancelBubble) {
            r || (e[Co] = t);
            break;
          }
          a++, s = a < o.length ? o[a] : null;
        }
        if (h) {
          for (let v of m) queueMicrotask(() => {
            throw v;
          });
          throw h;
        }
      } finally {
        s = null, e[Ni] = t, delete e.currentTarget, rr(d), Rr(p);
      }
    }
  }
}
var qv = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Vv(e) {
  return qv?.createHTML(e) ?? e;
}
function Wf(e) {
  var t = gf("template");
  return lv(t, Vv(e.replaceAll("<!>", "<!---->"))), t.content;
}
function gr(e, t) {
  var r = Te;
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
    if (be)
      return gr(Ee, null), Ee;
    n === void 0 && (n = Wf(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ Ct(n)));
    var o = _f(n, !0);
    return r ? gr(/* @__PURE__ */ Ct(o), Tl(o)) : gr(o, o), o;
  };
}
// @__NO_SIDE_EFFECTS__
function Jv(e, t, r = "svg") {
  var n = !e.startsWith("<!>"), i = (t & 1) !== 0, o = `<${r}>${n ? e : "<!>" + e}</${r}>`, s;
  return () => {
    if (be)
      return gr(Ee, null), Ee;
    if (!s) {
      var a = Wf(o), l = /* @__PURE__ */ Ct(a);
      if (i)
        for (s = bn(); /* @__PURE__ */ Ct(l); ) tr(s, /* @__PURE__ */ Ct(l));
      else s = /* @__PURE__ */ Ct(l);
    }
    var c = _f(s, !0);
    return i ? gr(/* @__PURE__ */ Ct(c), Tl(c)) : gr(c, c), c;
  };
}
// @__NO_SIDE_EFFECTS__
function Kv(e, t) {
  return /* @__PURE__ */ Jv(e, t, "svg");
}
function li(e = "") {
  if (!be) {
    var t = ev(e + "");
    return gr(t, t), t;
  }
  var r = Ee;
  return yr(r) !== 3 ? (Tn(r, r = eo()), Mt(r)) : vs(r), gr(r, r), r;
}
function gn() {
  if (be)
    return gr(Ee, null), Ee;
  var e = bn(), t = tv(""), r = Kn();
  return tr(e, t), tr(e, r), gr(t, r), e;
}
function F(e, t) {
  if (be) {
    var r = Te;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = Ee), ao();
    return;
  }
  e !== null && Tn(e, t);
}
var Yv = fs | wi, jc = !1, Xv = class {
  parent;
  is_pending = !1;
  transform_error;
  #t;
  #r = be ? Ee : null;
  #e;
  #s;
  #i;
  #o = null;
  #n = null;
  #a = null;
  #l = null;
  local_pending_count = 0;
  #h = !1;
  #f = [];
  effect_pending = null;
  effect_pending_subscriber = null;
  constructor(e, t, r, n) {
    this.#t = e, this.#e = t, this.#s = (i) => {
      var o = Te;
      o.b = this, o.f |= 128, r(i);
    }, this.parent = Te.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), this.#i = co(() => {
      if (be) {
        const i = ml(this.#r);
        ao();
        const o = !1;
        if (i.startsWith("[?")) {
          const s = JSON.parse(i.slice(2));
          this.#d(s);
        } else o ? this.#w() : this.#g();
      } else this.#m();
    }, Yv), be && (this.#t = Ee);
  }
  #g() {
    var e = be;
    try {
      this.#o = Ut(() => this.#s(this.#t));
    } catch (t) {
      e && Dr(!0), this.error(t);
    }
  }
  #d(e) {
    const t = this.#e.failed, { reset: r, invoke_onerror: n } = this.#v(e);
    qr(n), t && (this.#a = Ut(() => {
      t(this.#t, () => e, () => r);
    }));
  }
  #v(e) {
    var t = !1, r = !1;
    const n = () => {
      if (!this.#c()) {
        if (t) {
          cp();
          return;
        }
        t = !0, r && yp(), this.#a !== null && di(this.#a, () => {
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
          } catch (o) {
            Nr(o, this.#i && this.#i.parent);
          }
      }
    };
  }
  #c() {
    return (this.#i.f & (Yu | Ma)) !== 0;
  }
  #w() {
    const e = this.#e.pending;
  }
  #m() {
    try {
      this.local_pending_count = 0, this.#o = Ut(() => {
        this.#s(this.#t);
      });
      const r = void 0;
      var e = Yr.ensure();
      if (r && !this.is_ready(e)) {
        this.is_pending = !0;
        var t = this.#l = bn();
        zl(this.#o, t), this.#n = Ut(() => r(this.#t)), $p.add(this);
      }
    } catch (r) {
      this.error(r);
    }
  }
  defer_effect(e) {
    this.#f.push(e);
  }
  #p(e) {
    var t = Te, r = Oe, n = yt;
    Rr(this.#i), rr(this.#i), ui(this.#i.ctx);
    var i = null;
    try {
      return Yr.ensure().with_view(e);
    } finally {
      Rr(t), rr(r), ui(n);
    }
  }
  is_ready(e) {
    return e.is_boundary_ready(this.#o);
  }
  reveal() {
    if (this.is_pending = !1, this.#n && di(this.#n, () => {
      this.#n = null;
    }), this.#l) {
      var e = null;
      Tn(this.#t, this.#l), this.#l = null;
    }
  }
  queue_effects(e) {
    for (const t of this.#f)
      ht(t, er), e.push(t);
    this.#f.length = 0;
  }
  update_effect_pending(e) {
  }
  error(e) {
    if (e === _n || !jc || !this.#e.onerror && !this.#e.failed) throw e;
    this.#_(e);
  }
  #_(e) {
    if (!jc) return;
    this.#o && (Pt(this.#o), this.#o = null), this.#n && (Pt(this.#n), this.#n = null), this.#a && (Pt(this.#a), this.#a = null), be && (Mt(this.#r), Qt(), Mt(jo()));
    let t = this.#e.failed;
    const r = (n) => {
      if (this.#c()) return;
      const { reset: i, invoke_onerror: o } = this.#v(n);
      o(), t && !this.#c() && (this.#a = this.#p(() => {
        try {
          return Ut(() => {
            var s = Te;
            s.b = this, s.f |= 128, t(this.#t, () => n, () => i);
          });
        } catch (s) {
          return Nr(s, this.#i.parent), null;
        }
      }));
    };
    qr(() => {
      if (!this.#c()) {
        var n;
        try {
          n = this.transform_error(e);
        } catch (i) {
          Nr(i, this.#i && this.#i.parent);
          return;
        }
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(r, (i) => Nr(i, this.#i && this.#i.parent)) : r(n);
      }
    });
  }
}, Bc = !0;
function $(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[za] ??= Qn(e)) && (e[za] = r, ov(e, `${r}`));
}
function Hl(e, t) {
  return Gf(e, t);
}
function Qv(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = be, i = Ee;
  try {
    for (var o = /* @__PURE__ */ Ct(r); o && (yr(o) !== 8 || Qn(o) !== "["); ) o = /* @__PURE__ */ Hr(o);
    if (!o) throw _n;
    Dr(!0), Mt(o);
    const s = Gf(e, {
      ...t,
      anchor: o
    });
    return Dr(!1), s;
  } catch (s) {
    if (s instanceof Error && s.message.split(`
`).some((a) => a.startsWith("https://svelte.dev/e/"))) throw s;
    return s !== _n && console.warn("Failed to hydrate: ", s), t.recover === !1 && mp(), xl(r), Dr(!1), Hl(e, t);
  } finally {
    Dr(n), Mt(i);
  }
}
function Gf(e, t) {
  var r = void 0, n = vl;
  Ho(!1);
  try {
    return em(e, t);
  } finally {
    Ho(n);
  }
}
function em(e, { target: t, anchor: r, props: n = {}, events: i, context: o, intro: s = !0, transformError: a, renderer: l }) {
  var c = void 0, f = yv(() => {
    var d = r ?? tr(t, Kn());
    new Xv(d, { pending: () => {
    } }, (h) => {
      ot({});
      var m = yt;
      if (o && (m.c = o), i && (n.$$events = i), be && gr(h, null), Bc = s, c = e(h, n) || _l(), Bc = !0, be && (Te.nodes.end = Ee, Ee === null || yr(Ee) !== 8 || Qn(Ee) !== "]"))
        throw ds(), _n;
      st();
    }, a);
    var p = l ? null : Gv(t);
    return () => {
      if (p?.(), d !== r) {
        var h = wf(d);
        h && iv(h, d);
      }
    };
  });
  return Wa.set(c, f), c;
}
var Wa = /* @__PURE__ */ new WeakMap();
function qf(e, t) {
  const r = Wa.get(e);
  return r ? (Wa.delete(e), r(t)) : Promise.resolve();
}
var Vf = class {
  anchor;
  #t = /* @__PURE__ */ new Map();
  #r = /* @__PURE__ */ new Map();
  #e = /* @__PURE__ */ new Map();
  #s = /* @__PURE__ */ new Set();
  #i = !0;
  #o = null;
  #n = null;
  constructor(e, t = !0) {
    this.anchor = e, this.#i = t, this.#o = Y;
  }
  #a(e, t) {
    if (this.#t.has(t)) {
      if (e && t.is_skipped(e)) {
        ht(e, er), this.#l(t);
        return;
      }
      var r = null, n = this.#t.get(t), i = this.#r.get(n);
      if (i)
        pn(i), this.#s.delete(n);
      else {
        var o = this.#e.get(n);
        o && (this.#r.set(n, o.effect), this.#e.delete(n), Il(Tl(o.fragment)), Tn(this.anchor, o.fragment), i = o.effect, i.f &= ~Kr, pn(i));
      }
      this.#l(t);
      for (const [s, a] of this.#r) {
        if (s === n || this.#s.has(s)) continue;
        const l = () => {
          if (Array.from(this.#t.values()).includes(s)) {
            var c = bn();
            zl(a, c), a.f |= Kr, pn(a), tr(c, Kn()), this.#e.set(s, {
              effect: a,
              fragment: c
            });
          } else Pt(a);
          this.#s.delete(s), this.#r.delete(s);
        };
        this.#i || !i ? (this.#s.add(s), di(a, l, !1)) : l();
      }
    }
  }
  #l = (e) => {
    for (const r of this.#t.keys()) (r === e || !r.linked) && this.#t.delete(r);
    const t = Array.from(this.#t.values());
    for (const [r, n] of this.#e) t.includes(r) || (Pt(n.effect), this.#e.delete(r));
  };
  ensure(e, t) {
    var r = xe, n = mf();
    if (t && !this.#r.has(e) && !this.#e.has(e))
      if (n) {
        var i = bn(), o = Kn();
        tr(i, o);
        var s = Ut(() => t(o));
        s.f |= Kr, r.unskip_new_effect(s), this.#e.set(e, {
          effect: s,
          fragment: i
        });
      } else this.#r.set(e, Ut(() => t(this.anchor)));
    if (this.#t.set(r, e), be && (this.anchor = Ee), n) {
      for (const [l, c] of this.#r) l === e ? r.unskip_effect(c) : r.skip_effect(c);
      for (const [l, c] of this.#e) l === e ? r.unskip_effect(c.effect) : r.skip_effect(c.effect);
      this.#n ??= this.#a.bind(this, Te), r.oncommit(this.#n), r.ondiscard(this.#l);
    } else if (this.#a(null, r), r !== null && r.has_skipped_branches) {
      var a = this.#r.get(e);
      a !== void 0 && r.unskip_effect(a);
    }
  }
};
function de(e, t, r = !1) {
  var n;
  be && (n = Ee, ao());
  var i = new Vf(e);
  function o(s, a) {
    if (be) {
      var l = ml(n);
      if (s !== parseInt(l.substring(1))) {
        var c = jo();
        Mt(c), i.anchor = c, Dr(!1), i.ensure(s, a), Dr(!0);
        return;
      }
    }
    i.ensure(s, a);
  }
  co(() => {
    var s = !1;
    t((a, l = 0) => {
      s = !0, o(l, a);
    }), s || o(-1, null);
  }, r ? fs : 0);
}
var tm = /* @__PURE__ */ Symbol("NaN");
function rm(e, t, r) {
  be && ao();
  var n = new Vf(e), i = !_i();
  co(() => {
    var o = t();
    o !== o && (o = tm), i && o !== null && typeof o == "object" && (o = {}), n.ensure(o, r);
  });
}
function Vr(e) {
  return typeof e == "object" ? nm(e) : e ?? "";
}
var Yo = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function nm(e) {
  var t = [], r = /* @__PURE__ */ new Map();
  function n(s) {
    var a = t.length;
    if (t.push(s), !Yo.test(s)) {
      var l = r.get(s);
      l ? l.push(a) : r.set(s, [a]);
    }
  }
  function i() {
    for (t.pop(); t[t.length - 1] === ""; ) t.pop();
  }
  function o(s) {
    if (s) {
      if (typeof s == "string" || typeof s == "number") {
        t.length && n(" ");
        for (var a of ("" + s).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g) || []) n(a);
      } else if (so(s)) for (var l = 0; l < s.length; l++) o(s[l]);
      else if (typeof s == "object") for (var c in s) {
        var f = s[c];
        if (f && c) o(c);
        else if (f === !1) for (var d of c.split(Yo)) {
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
function im(e, t) {
  for (var r = 0; (r = e.indexOf(t, r)) >= 0; ) {
    var n = r + t.length;
    if ((r === 0 || Yo.test(e[r - 1])) && (n === e.length || Yo.test(e[n]))) {
      if (n === e.length) return e.substring(0, r - 1);
      e = e.substring(0, r) + e.substring(n + 1);
    } else r = n;
  }
  return e;
}
function om(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r)
    for (var i of Object.keys(r)) r[i] ? n = n ? n + " " + i : i : n.length && (n = im(n, i));
  return n === "" ? null : n;
}
function Uc(e, t = !1) {
  var r = t ? " !important;" : ";", n = "";
  for (var i of Object.keys(e)) {
    var o = e[i];
    o != null && o !== "" && (n += " " + i + ": " + o + r);
  }
  return n;
}
function la(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function sm(e, t) {
  if (t) {
    var r = "", n, i;
    if (Array.isArray(t) ? (n = t[0], i = t[1]) : n = t, e) {
      e = String(e).trim();
      var o = !1, s = 0, a = [];
      n && a.push(...Object.keys(n).map(la)), i && a.push(...Object.keys(i).map(la));
      var l = 0, c = "", f = null;
      const m = e.length;
      for (var d = 0; d <= m; d++) {
        var p = e[d];
        if (o)
          o === p && (o = !1);
        else if (p === "/" && e[d + 1] === "*") {
          var h = e.indexOf("*/", d + 2);
          if (h === -1) break;
          c += e.slice(l, d), d = h + 1, l = d + 1;
        } else p === '"' || p === "'" ? o = p : p === "(" ? s++ : p === ")" ? s-- : s === 0 && (p === ":" && f === null ? f = la((c + e.slice(l, d)).trim()) : (p === ";" || d === m) && (f !== null && !a.includes(f) && (c += e.slice(l, d), r += " " + c.trim() + ";"), l = d + 1, c = "", f = null));
      }
    }
    return n && (r += Uc(n)), i && (r += Uc(i, !0)), r = r.trim(), r === "" ? null : r;
  }
  return e == null ? null : String(e);
}
function Xo(e, t) {
  return t;
}
function am(e, t, r) {
  for (var n = [], i = t.length, o, s = 0; s < i; s++) {
    let f = t[s];
    di(f, () => {
      if (o) {
        if (o.pending.delete(f), o.done.add(f), o.pending.size === 0) {
          var d = e.outrogroups;
          Ga(e, us(o.done)), d.delete(o), d.size === 0 && (e.outrogroups = null);
        }
      } else n.push(f);
    }, !1);
  }
  if (n.length === i) {
    var a = r !== null && e.pending.size === 0;
    if (a) {
      var l = r, c = wf(l);
      xl(c), tr(c, l), e.items.clear();
    }
    Ga(e, t, !a);
  } else {
    o = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const f of n) o.pending.delete(f);
    (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
  }
}
function Jf(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values()) for (const n of r) t.add(e.items.get(n).e);
  return t;
}
function Ga(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? Jf(e) : void 0, i = 0; i < t.length; i++) {
    var o = t[i];
    if (n?.has(o)) {
      o.f |= Kr;
      const s = bn();
      zl(o, s), pn(o), o !== e.effect.last && (dr(e, o.prev, o.next), dr(e, e.effect.last, o), dr(e, o, null));
    } else Pt(t[i], r);
  }
}
function lm(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var Zc = /* @__PURE__ */ new WeakMap(), Wc = {};
function Gc() {
  var e = Zc.get(Y ?? Wc);
  if (e) return e;
  var t = Kn();
  if (Y) {
    var r = bn();
    tr(r, t);
  }
  return Zc.set(Y ?? Wc, t), t;
}
function Je(e, t, r, n, i, o = null) {
  var s = e, a = /* @__PURE__ */ new Map(), l = (t & 4) !== 0, c = Y;
  if (l) {
    var f = e;
    s = be ? Mt(/* @__PURE__ */ Ct(f)) : tr(f, Kn());
  }
  be && ao();
  var d = null, p = /* @__PURE__ */ bl(() => {
    var b = r();
    return so(b) ? b : b == null ? [] : us(b);
  }), h = /* @__PURE__ */ new Map(), m = 0;
  function g(b) {
    if ((S.effect.f & 16384) === 0) {
      var k = null;
      if (S.pending.delete(b), m !== 1) {
        var y = u(p);
        S.fallback = d, cm(S, y, s, t, n), d !== null && (y.length === 0 ? (d.f & 268435456) === 0 ? pn(d) : (d.f ^= Kr, zi(d, null, s)) : di(d, () => {
          d = null;
        })), _();
      }
    }
  }
  function v(b) {
    S.pending.delete(b), (S.effect.f & 16384) === 0 && _();
  }
  function _() {
    for (var b, k = S.effect.last; k !== null; ) {
      var y = k.prev;
      if ((k.f & 32) !== 0 && k !== d) {
        if ((k.f & 268435456) === 0) break;
        b ??= Jf(S), !b.has(k) && !lm(S, k) && Pt(k);
      }
      k = y;
    }
  }
  var S = {
    effect: co(() => {
      var b = ++m === 1, k = u(p), y = k.length;
      let I = !1;
      be && ml(s) === "[!" != (y === 0) && (s = jo(), Mt(s), Dr(!1), I = !0);
      for (var T = /* @__PURE__ */ new Set(), D = xe, z = mf() || !1, R = 0; R < y; R += 1) {
        be && yr(Ee) === 8 && Qn(Ee) === "]" && (s = Ee, I = !0, Dr(!1));
        var B = k[R], ie = n(B, R);
        if (0)
          var K;
        var P = b ? null : a.get(ie);
        P ? (P.v && Qi(P.v, B), P.i && Qi(P.i, R), z && D.unskip_effect(P.e)) : (P = um(a, b ? s : Gc(), B, ie, R, i, t, r), b || (P.e.f |= Kr), z && D.unskip_new_effect(P.e), a.set(ie, P)), T.add(ie);
      }
      if (y === 0 && o && !d && (b ? d = Ut(() => o(s)) : (d = Ut(() => o(Gc())), d.f |= Kr, z && D.unskip_new_effect(d))), z && d !== null && (y === 0 ? D.unskip_effect(d) : D.skip_effect(d)), y > T.size && fp({
        a: "",
        b: "",
        value: ""
      }), be && y > 0 && Mt(jo()), !b || z) {
        if (h.set(D, T), z) {
          if (a.size !== T.size)
            for (const [re, ue] of a) T.has(re) || D.skip_effect(ue.e);
          D.oncommit(g), D.ondiscard(v);
        } else if (g(D), D !== null && D.has_skipped_branches) {
          for (const re of T) {
            var ee = a.get(re);
            ee !== void 0 && D.unskip_effect(ee.e);
          }
          y === 0 && d !== null && D.unskip_effect(d);
        }
      }
      I && Dr(!0), u(p);
    }),
    flags: t,
    items: a,
    pending: h,
    outrogroups: null,
    fallback: d
  };
  be && (s = Ee);
}
function Ii(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function cm(e, t, r, n, i) {
  var o = (n & 8) !== 0, s = t.length, a = e.items, l = Ii(e.effect.first), c, f = null, d, p = [], h = [], m, g, v, _;
  if (o) for (_ = 0; _ < s; _ += 1)
    m = t[_], g = i(m, _), v = a.get(g).e, (v.f & 268435456) === 0 && (v.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(v));
  for (_ = 0; _ < s; _ += 1) {
    if (m = t[_], g = i(m, _), v = a.get(g).e, e.outrogroups !== null) for (const B of e.outrogroups)
      B.pending.delete(v), B.done.delete(v);
    if ((v.f & 8192) !== 0 && (pn(v), o && (v.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(v))), (v.f & 268435456) !== 0)
      if (v.f ^= Kr, o && v.nodes?.a?.unfix(), v === l)
        zi(v, null, r), pn(v);
      else {
        var S = f ? f.next : l;
        v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), dr(e, f, v), dr(e, v, S), zi(v, S, r), pn(v), f = v, p = [], h = [], l = Ii(f.next);
        continue;
      }
    if (v !== l) {
      if (c !== void 0 && c.has(v)) {
        if (p.length < h.length) {
          var b = h[0], k;
          f = b.prev;
          var y = p[0], I = p[p.length - 1];
          for (k = 0; k < p.length; k += 1) zi(p[k], b, r);
          for (k = 0; k < h.length; k += 1) c.delete(h[k]);
          dr(e, y.prev, I.next), dr(e, f, y), dr(e, I, b), l = b, f = I, _ -= 1, p = [], h = [];
        } else
          c.delete(v), zi(v, l, r), dr(e, v.prev, v.next), dr(e, v, f === null ? e.effect.first : f.next), dr(e, f, v), f = v;
        continue;
      }
      for (p = [], h = []; l !== null && l !== v; )
        (c ??= /* @__PURE__ */ new Set()).add(l), h.push(l), l = Ii(l.next);
      if (l === null) continue;
    }
    (v.f & 268435456) === 0 && p.push(v), f = v, l = Ii(v.next);
  }
  if (e.outrogroups !== null) {
    for (const B of e.outrogroups) B.pending.size === 0 && (Ga(e, us(B.done)), e.outrogroups?.delete(B));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (l !== null || c !== void 0) {
    var T = [];
    if (c !== void 0)
      for (v of c) (v.f & 8192) === 0 && T.push(v);
    for (; l !== null; )
      (l.f & 268443648) === 0 && l !== e.fallback && T.push(l), l = Ii(l.next);
    var D = T.length;
    if (D > 0) {
      var z = (n & 4) !== 0 && s === 0 ? r : null;
      if (o) {
        for (_ = 0; _ < D; _ += 1) {
          var R = T[_].nodes?.a;
          R?.measure(), R?.capture_size();
        }
        for (_ = 0; _ < D; _ += 1) T[_].nodes?.a?.set_position();
        for (_ = 0; _ < D; _ += 1) T[_].nodes?.a?.set_transform();
      }
      am(e, T, z);
    }
  }
  o && qr(() => {
    if (d !== void 0)
      for (v of d) v.nodes?.a?.apply();
  });
}
function um(e, t, r, n, i, o, s, a) {
  var l = (s & 1) !== 0 ? (s & 16) === 0 ? /* @__PURE__ */ df(r, !1, !1) : Xi(r) : null, c = (s & 2) !== 0 ? Xi(i) : null;
  return {
    v: l,
    i: c,
    e: Ut(() => (o(t, l ?? r, c ?? i, a), () => {
      e.delete(n);
    }))
  };
}
function zi(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, o = t && (t.f & 268435456) === 0 ? t.nodes.start : r; n !== null; ) {
      var s = /* @__PURE__ */ Hr(n);
      if (Tn(o, n), n === i) return;
      n = s;
    }
}
function dr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Re(e, t, r, n, i, o) {
  var s = e[Pa];
  if (be || s !== r || s === void 0) {
    var a = om(r, n, o);
    (!be || a !== ms(e, "class")) && (a == null ? fi(e, "class") : t ? e.className = a : Al(e, "class", a)), e[Pa] = r;
  } else if (o && i !== o) for (var l in o) {
    var c = !!o[l];
    (i == null || c !== !!i[l]) && pv(e, l, c);
  }
  return o;
}
function ca(e, t = {}, r, n) {
  for (var i in r) {
    var o = r[i];
    t[i] !== o && (r[i] == null ? dv(e, i) : fv(e, i, o, n));
  }
}
function Sn(e, t, r, n) {
  var i = e[Na];
  if (be || i !== t) {
    var o = sm(t, n);
    (!be || o !== ms(e, "style")) && (o == null ? fi(e, "style") : hv(e, o)), e[Na] = t;
  } else n && (Array.isArray(n) ? (ca(e, r?.[0], n[0]), ca(e, r?.[1], n[1], "important")) : ca(e, r, n));
  return n;
}
function fm(e, t) {
  if (Y) {
    Ol(Y, e, "selected", t);
    return;
  }
  t ? ja(e, "selected") || Al(e, "selected", "") : fi(e, "selected");
}
function dm(e, t) {
  var r = e.__defaultValue, n = e.multiple, i = n ? r ?? [] : null;
  if (!(n && !so(i))) {
    var o = e.selectedIndex, s = t && n ? new Set(e.selectedOptions) : null;
    for (var a of e.options) {
      var l = qa(a);
      fm(a, n ? Tf(i, l) : hf(l, r));
    }
    if (t)
      if (s !== null) for (a of e.options) {
        var c = s.has(a);
        a.selected !== c && (a.selected = c);
      }
      else e.selectedIndex !== o && (e.selectedIndex = o);
  }
}
function ni(e, t, r = !1) {
  if (e.multiple) {
    if (t == null) return;
    if (!so(t)) return lp();
    for (var n of e.options) n.selected = Tf(t, qa(n));
    return;
  }
  for (n of e.options) {
    var i = qa(n);
    if (hf(i, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Oi(e) {
  var t = new MutationObserver((r) => {
    r.every(hm) || ("__defaultValue" in e && dm(e, !1), "__value" in e && ni(e, e.__value));
  });
  t.observe(e, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["value"]
  }), Ml(() => {
    t.disconnect();
  });
}
function qa(e) {
  return "__value" in e ? e.__value : e.value;
}
function hm(e) {
  if (e.target.closest("selectedcontent") !== null) return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((r) => r.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
var pm = /* @__PURE__ */ Symbol("is custom element"), vm = /* @__PURE__ */ Symbol("is html"), mm = op ? "link" : "LINK";
function Ve(e) {
  if (be) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, ja(e, "value")) {
          var n = e.value;
          se(e, "value", null), e.value = n;
        }
        if (ja(e, "checked")) {
          var i = e.checked;
          se(e, "checked", null), e.checked = i;
        }
      }
    };
    e[Li] = r, qr(r), Ef();
  }
}
function Do(e, t) {
  var r = jl(e);
  r.value === (r.value = t ?? void 0) || Y == null && typeof t == "string" && e.value === t || sv(e, t);
}
function fr(e, t) {
  var r = jl(e);
  r.checked !== (r.checked = t ?? void 0) && av(e, t);
}
function se(e, t, r, n) {
  var i = jl(e);
  if (be && (i[t] = ms(e, t), t === "src" || t === "srcset" || t === "href" && El(e) === mm)) {
    n || void 0;
    return;
  }
  var o = i[t];
  o !== (i[t] = r) && (r == null ? fi(e, t) : typeof r != "string" && wm(e).has(t) ? e[t] = r : be && (typeof r == "number" || typeof r == "boolean") && o === String(r) || Al(e, t, r));
}
function jl(e) {
  return e[tf] ??= {
    [pm]: El(e).includes("-"),
    [vm]: Y == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var qc = /* @__PURE__ */ new Map(), gm = /* @__PURE__ */ new Set();
function wm(e) {
  if (Y) return gm;
  var t = ms(e, "is"), r = t || El(e), n = qc.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && qc.set(r, n);
  for (var i, o = e, s = Element.prototype; s !== o; ) {
    i = Yh(o);
    for (var a in i) i[a].set && a !== "innerHTML" && a !== "textContent" && a !== "innerText" && n.add(a);
    o = Ju(o);
  }
  return n;
}
function hr(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  Tv(e, "input", async (i) => {
    var o = i ? e.defaultValue : e.value;
    if (o = ua(e) ? fa(o) : o, r(o), xe !== null && n.add(xe), await Ht(), o !== (o = t())) {
      var s = e.selectionStart, a = e.selectionEnd, l = e.value.length;
      if (e.value = o ?? "", a !== null) {
        var c = e.value.length;
        s === a && a === l && c > l ? (e.selectionStart = c, e.selectionEnd = c) : (e.selectionStart = s, e.selectionEnd = Math.min(a, c));
      }
    }
  }), (be && e.defaultValue !== e.value || ei(t) == null && e.value) && (r(ua(e) ? fa(e.value) : e.value), xe !== null && n.add(xe)), Pl(() => {
    var i = t();
    e === document.activeElement && n.has(ct) || ua(e) && i === fa(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function ua(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function fa(e) {
  return e === "" ? null : +e;
}
function da(e, t) {
  return e === t || e?.[Wn] === t;
}
function Xe(e = _l(), t, r, n) {
  var i = yt.r, o = Te;
  return kv(() => {
    var s, a;
    return Pl(() => {
      s = a, a = n?.() || [], ei(() => {
        da(r(...a), e) || (t(e, ...a), s && da(r(...s), e) && t(null, ...s));
      });
    }), () => {
      let l = o;
      for (; l !== i && l.parent !== null && l.parent.f & 33554432; ) l = l.parent;
      const c = () => {
        a && da(r(...a), e) && t(null, ...a);
      }, f = l.teardown;
      l.teardown = () => {
        c(), f?.();
      };
    };
  }), e;
}
var ko = !1;
function _m(e) {
  var t = ko;
  try {
    return ko = !1, [e(), ko];
  } finally {
    ko = t;
  }
}
function bi(e, t, r, n) {
  var i = !0, o = (r & 8) !== 0, s = (r & 16) !== 0, a = n, l = !0, c = void 0, f = () => s && i ? (c ??= /* @__PURE__ */ Yi(n), u(c)) : (l && (l = !1, a = s ? ei(n) : n), a);
  let d;
  if (o) {
    var p = Wn in e || ef in e;
    d = Pr(e, t)?.set ?? (p && t in e ? (b) => e[t] = b : void 0);
  }
  var h, m = !1;
  o ? [h, m] = _m(() => e[t]) : h = e[t], h === void 0 && n !== void 0 && (h = f(), d && (i && gp({ key: t }), d(h)));
  var g;
  if (i ? g = () => {
    var b = e[t];
    return b === void 0 ? f() : (l = !0, b);
  } : g = () => {
    var b = e[t];
    return b !== void 0 && (a = void 0), b === void 0 ? a : b;
  }, i && (r & 4) === 0) return g;
  if (d) {
    var v = e.$$legacy;
    return (function(b, k) {
      return arguments.length > 0 ? ((!i || !k || v || m) && d(k ? g() : b), b) : g();
    });
  }
  var _ = ((r & 1) !== 0 ? Yi : bl)(g);
  o && u(_);
  var S = Te;
  return (function(b, k) {
    if (arguments.length > 0) {
      const y = k ? u(_) : i && o ? He(b) : b;
      return A(_, y), a !== void 0 && (a = y), b;
    }
    return (S.f & 16384) !== 0 ? _.v : u(_);
  });
}
function bm(e) {
  return new ym(e);
}
var ym = class {
  #t;
  #r;
  constructor(e) {
    var t = /* @__PURE__ */ new Map(), r = (o, s) => {
      var a = /* @__PURE__ */ df(s, !1, !1);
      return t.set(o, a), a;
    };
    const n = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(o, s) {
        return u(t.get(s) ?? r(s, Reflect.get(o, s)));
      },
      has(o, s) {
        return s === ef ? !0 : (u(t.get(s) ?? r(s, Reflect.get(o, s))), Reflect.has(o, s));
      },
      set(o, s, a) {
        return A(t.get(s) ?? r(s, a), a), Reflect.set(o, s, a);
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
    this.#r = e.hydrate ? Qv(e.component, i) : Hl(e.component, i), (!e?.props?.$$host || e.sync === !1) && Sl(), this.#t = n.$$events;
    for (const o of Object.keys(this.#r))
      o === "$set" || o === "$destroy" || o === "$on" || dl(this, o, {
        get() {
          return this.#r[o];
        },
        set(s) {
          this.#r[o] = s;
        },
        enumerable: !0
      });
    this.#r.$set = (o) => {
      Object.assign(n, o);
    }, this.#r.$destroy = () => {
      qf(this.#r);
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
}, km;
typeof HTMLElement == "function" && (km = class extends HTMLElement {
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
          const o = gf("slot");
          n !== "default" && (o.name = n), F(i, o);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = Sm(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = ha(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = bm({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = bv(() => {
        Pl(() => {
          this.$$r = !0;
          for (const n of xc(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const i = ha(n, this.$$d[n], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = ha(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return xc(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function ha(e, t, r, n) {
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
function Sm(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
function Sr(e) {
  yt === null && gl({ name: "onMount" }), wr(() => {
    const t = ei(e);
    if (typeof t == "function") return t;
  });
}
function yi(e) {
  yt === null && gl({ name: "onDestroy" }), Sr(() => () => ei(e));
}
Qp();
typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
var xm = /* @__PURE__ */ Symbol("hummingos-desktop-controller");
function Am(e) {
  Ep(xm, e);
}
var pa = "accounts";
function Em() {
  const e = globalThis.crypto;
  return e?.randomUUID ? "acc-" + e.randomUUID() : "acc-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}
function Ci(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 40);
}
function Tm(e) {
  if (!e || typeof e != "object") return null;
  const t = e, r = Ci(String(t.name || ""));
  return !r || typeof t.id != "string" || !t.id ? null : {
    id: t.id,
    name: r,
    createdAt: Number(t.createdAt) || Date.now(),
    updatedAt: Number(t.updatedAt) || Number(t.createdAt) || Date.now(),
    avatar: typeof t.avatar == "string" && /^data:image\//i.test(t.avatar) ? t.avatar : void 0
  };
}
var Im = class {
  storage;
  accounts = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.accounts = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(pa);
      this.accounts = e.map(Tm).filter((t) => !!t);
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
    const t = Ci(e).toLowerCase();
    return t && this.accounts.find((r) => r.name.toLowerCase() === t) || null;
  }
  async persist(e) {
    if (!this.storage?.storePut) throw new Error("Account storage is not available.");
    await this.storage.storePut(pa, e);
    const t = this.accounts.findIndex((r) => r.id === e.id);
    return t >= 0 ? this.accounts[t] = e : this.accounts.push(e), e;
  }
  async create(e) {
    const t = Ci(e);
    if (!t) throw new Error("Enter a user name first.");
    const r = this.findByName(t);
    if (r) return r;
    const n = Date.now();
    return this.persist({
      id: Em(),
      name: t,
      createdAt: n,
      updatedAt: n
    });
  }
  async ensure(e) {
    const t = Ci(e);
    if (!t) throw new Error("Enter a user name first.");
    return this.findByName(t) || this.create(t);
  }
  async rename(e, t) {
    const r = this.get(e), n = Ci(t);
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
    this.storage?.storeDelete && await this.storage.storeDelete(pa, e), this.accounts = this.accounts.filter((t) => t.id !== e);
  }
};
function Om(e) {
  return new Promise((t, r) => {
    const n = new FileReader();
    n.onload = () => t(String(n.result || "")), n.onerror = () => r(n.error || /* @__PURE__ */ new Error("Could not read the picture.")), n.readAsDataURL(e);
  });
}
async function Mm(e) {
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
function va(e, t, r) {
  return new Promise((n) => e.toBlob((i) => n(i), t, r));
}
async function Pm(e, t = {}) {
  const r = Math.max(32, Math.min(512, Math.round(t.size || 256))), n = t.maxBytes || 12582912;
  if (!e || !e.size) throw new Error("Choose a picture file first.");
  if (e.type && !/^image\//i.test(e.type)) throw new Error("Choose an image file (PNG, JPEG, WebP, GIF or SVG).");
  if (e.size > n) throw new Error(`The picture is larger than ${Math.round(n / 1048576)} MB. Choose a smaller image.`);
  const i = await Mm(e);
  try {
    if (!i.width || !i.height) throw new Error("The picture has no visible size.");
    const o = document.createElement("canvas");
    o.width = r, o.height = r;
    const s = o.getContext("2d");
    if (!s) throw new Error("This browser cannot resize pictures.");
    const a = Math.min(i.width, i.height), l = Math.max(0, Math.floor((i.width - a) / 2)), c = Math.max(0, Math.floor((i.height - a) / 2));
    s.imageSmoothingEnabled = !0, s.imageSmoothingQuality = "high", s.drawImage(i.image, l, c, a, a, 0, 0, r, r);
    let f = await va(o, "image/webp", 0.86), d = "image/webp";
    if (f || (s.globalCompositeOperation = "destination-over", s.fillStyle = "#ffffff", s.fillRect(0, 0, r, r), f = await va(o, "image/jpeg", 0.86), d = "image/jpeg"), !f) throw new Error("The picture could not be saved.");
    if (f.size > 524288 && (f = await va(o, d === "image/webp" ? "image/webp" : "image/jpeg", 0.65), !f))
      throw new Error("The picture could not be saved.");
    const p = await Om(f);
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
function Ui(e) {
  return (String(e || "").replace(/\s+/g, " ").trim().charAt(0) || "H").toUpperCase();
}
var q = class extends Error {
  code;
  details;
  constructor(e, t, r) {
    super(t), this.name = "HmngError", this.code = e, this.details = r;
  }
};
function Nm(e) {
  return !!(e && typeof e == "object" && e.name === "HmngError");
}
function Kf(e) {
  return e instanceof Error ? e.message : String(e);
}
function Va(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, n]) => t.indexOf(+r) === -1).map(([r, n]) => n);
}
function Vc(e, t = "|") {
  return e.map((r) => rd(r)).join(t);
}
function Ja(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
var zm = class {
  constructor(e) {
    this._getter = e, this._value = void 0;
  }
  get value() {
    const e = this._getter;
    return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
  }
};
function Bl(e) {
  return new zm(e);
}
function Cm(e) {
  return e == null;
}
function Ul(e) {
  const t = e.startsWith("^") ? 1 : 0, r = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, r);
}
function Dm(e, t) {
  const r = e / t, n = Math.round(r), i = 4 * Number.EPSILON * Math.max(Math.abs(r), 1);
  return Math.abs(r - n) < i ? 0 : r - n;
}
function In(e, t, r) {
  Object.defineProperty(e, t, {
    value: r,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function Yf(e) {
  const t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function Qr(e) {
  return Yf(e._zod.def) ?? e._zod.def.shape;
}
function Xf(e, t, r) {
  Object.defineProperty(e, t, {
    get() {
      const n = r();
      return In(this, t, n), n;
    },
    enumerable: !0,
    configurable: !0
  });
}
function Qf(e, t, r) {
  t in e ? In(e, t, r) : e[t] = r;
}
function Yn(e, t, r, n) {
  const i = Qr(t);
  for (const o of r) {
    const s = Object.getOwnPropertyDescriptor(i, o);
    s.enumerable && (s.get ? Xf(e, o, () => {
      const a = t._zod.def.shape[o];
      return n ? n(a, o) : a;
    }) : Qf(e, o, n ? n(s.value, o) : s.value));
  }
}
function $m(e, t) {
  for (const r of Reflect.ownKeys(t)) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.enumerable && (n.get ? Xf(e, r, () => t[r]) : Qf(e, r, n.value));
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
function Lm(e) {
  return JSON.stringify(e);
}
function Rm(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var ed = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function Qo(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
var Fm = /* @__PURE__ */ Bl(() => {
  if (br.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
  try {
    return new Function(""), !0;
  } catch {
    return !1;
  }
});
function hi(e) {
  if (Qo(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  const r = t.prototype;
  return !(Qo(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
function td(e) {
  return hi(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var Hm = /* @__PURE__ */ new Set([
  "string",
  "number",
  "symbol"
]);
function pi(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function On(e, t, r) {
  const n = new e._zod.constr(t ?? e._zod.def);
  return (!t || r?.parent) && (n._zod.parent = e), n;
}
function ce(e) {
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
function rd(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function jm(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var nd = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, Bm = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function Um(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const i = {};
  return Yn(i, e, ks(e, t)), On(e, Zt(r, {
    shape: i,
    checks: []
  }));
}
function ks(e, t) {
  const r = Qr(e), n = [];
  for (const i of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(r, i)?.enumerable) throw new Error(`Unrecognized key: "${String(i)}"`);
    t[i] && n.push(i);
  }
  return n;
}
function Zm(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
  const i = new Set(ks(e, t)), o = {};
  return Yn(o, e, Reflect.ownKeys(Qr(e)).filter((s) => !i.has(s))), On(e, Zt(r, {
    shape: o,
    checks: []
  }));
}
function Wm(e, t) {
  if (!hi(t)) throw new Error("Invalid input to extend: expected a plain object");
  const r = e._zod.def.checks;
  if (r && r.length > 0) {
    const n = Qr(e);
    for (const i of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, i) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return On(e, Zt(e._zod.def, { shape: id(e, t) }));
}
function id(e, t) {
  const r = {};
  return Yn(r, e, Reflect.ownKeys(Qr(e))), $m(r, t), r;
}
function Gm(e, t) {
  if (!hi(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
  return On(e, Zt(e._zod.def, { shape: id(e, t) }));
}
function qm(e, t) {
  if (!t?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const r = {};
  return Yn(r, e, Reflect.ownKeys(Qr(e))), Yn(r, t, Reflect.ownKeys(Qr(t))), On(e, Zt(e._zod.def, {
    shape: r,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  }));
}
function Jc(e, t, r, n = "partial") {
  const i = t._zod.def.checks;
  if (i && i.length > 0) throw new Error(`.${n}() cannot be used on object schemas containing refinements`);
  const o = r ? new Set(ks(t, r)) : void 0, s = {};
  return Yn(s, t, Reflect.ownKeys(Qr(t)), e && ((a, l) => o && !o.has(l) ? a : new e({
    type: "optional",
    innerType: a
  }))), On(t, Zt(t._zod.def, {
    shape: s,
    checks: []
  }));
}
function Vm(e, t, r) {
  const n = r ? new Set(ks(t, r)) : void 0, i = {};
  return Yn(i, t, Reflect.ownKeys(Qr(t)), (o, s) => n && !n.has(s) ? o : new e({
    type: "nonoptional",
    innerType: o
  })), On(t, Zt(t._zod.def, { shape: i }));
}
function Jr(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue !== !0) return !0;
  return !1;
}
function Jm(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue === !1) return !0;
  return !1;
}
function ii(e, t) {
  return t.map((r) => {
    var n;
    return (n = r).path ?? (n.path = []), r.path.unshift(e), r;
  });
}
function Mi(e) {
  return typeof e == "string" ? e : e?.message;
}
function Kc(e) {
  const t = [];
  for (const r of e ?? []) {
    const n = r._zod.def;
    if (!/_(length|size)$|_equals$/.test(n.check)) break;
    const i = n.maximum ?? n.length ?? n.size;
    i >= 0 && t.push([i, r]);
  }
  return t;
}
function Ka(e, t, r) {
  var n;
  for (let i = t; i < e.length; i++) (n = e[i]).schema ?? (n.schema = r);
}
function xn(e, t, r) {
  var n;
  const i = e.inst?._zod?.traits;
  i?.has("$ZodType") && (i.has("$ZodCheck") ? (n = e).schema ?? (n.schema = e.inst) : e.schema = e.inst);
  const o = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, s = e.message ? e.message : Mi(e.inst?._zod.def?.error?.(e)) ?? Mi(o?.(e)) ?? Mi(t?.error?.(e)) ?? Mi(r.customError?.(e)) ?? Mi(r.localeError?.(e)) ?? "Invalid input", a = {};
  for (const l of Object.keys(e))
    l === "inst" || l === "schema" || l === "continue" || l === "input" || l === "__proto__" || (a[l] = e[l]);
  return a.path ?? (a.path = []), a.message = s, t?.reportInput && (a.input = e.input), a;
}
var Km = /[\uD800-\uDBFF]/;
function Zl(e) {
  const t = e.length;
  if (!Km.test(e)) return t;
  let r = t;
  for (let n = 0; n < t - 1; n++) (e.charCodeAt(n) & 64512) === 55296 && (e.charCodeAt(n + 1) & 64512) === 56320 && (r--, n++);
  return r;
}
function Wl(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Ym(e) {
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
function io(...e) {
  const [t, r, n] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: r,
    inst: n
  } : { ...t };
}
function Xm(e, t) {
  for (const r in t) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.get ? Object.defineProperty(e, r, {
      ...n,
      enumerable: !1
    }) : Qm(e, r, n.value);
  }
}
function An(e, t, r, n = !0) {
  return Object.defineProperty(e, t, {
    configurable: !0,
    writable: !0,
    enumerable: n,
    value: r
  }), r;
}
function od(e, t, r) {
  return An(e, t, r, !1);
}
// @__NO_SIDE_EFFECTS__
function sd(e, t) {
  for (const r in e) {
    const n = e[r];
    Object.defineProperty(t, r, {
      configurable: !0,
      enumerable: !0,
      get() {
        return An(this, r, n(this));
      },
      set(i) {
        An(this, r, i);
      }
    });
  }
  return t;
}
function Qm(e, t, r) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? r : An(this, t, r.bind(this));
    },
    set(n) {
      An(this, t, n);
    }
  });
}
function eg(e, t) {
  const r = Object.getPrototypeOf(e);
  return t in r ? void 0 : r;
}
var ma, cn = !1, tg = {
  configurable: !0,
  get() {
    cn = !0;
  }
};
function $e(e, t, r) {
  const n = Object.getPrototypeOf(e._zod);
  if (t in n && ma !== e._zod) {
    ma = void 0;
    return;
  }
  ma = e._zod, Object.defineProperty(n, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, tg);
      const i = cn;
      cn = !1;
      try {
        const o = r(this);
        return cn ? delete this[t] : Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          value: o
        }), cn = cn || i, o;
      } catch (o) {
        throw delete this[t], cn = cn || i, o;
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
function rg(e, t, r, n) {
  const i = eg(e, t);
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
var ng = "~constantCatch";
function ig(e) {
  const t = () => e;
  return t[ng] = !0, t;
}
var Yc, ga = {
  value: void 0,
  enumerable: !1
}, Xc = "captureStackTrace" in Error ? Error : null;
function og(e) {
  const t = Xc;
  if (t) {
    const r = t.stackTraceLimit;
    if (typeof r == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return Xc = null, new e();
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
function H(e, t, r, n) {
  function i(d) {
    this.def = d, this.constr = f, this.traits = /* @__PURE__ */ new Set();
  }
  i.prototype = {};
  const o = r, s = o && /* @__PURE__ */ new WeakSet();
  function a(d, p) {
    if (d._zod) {
      if (d._zod.traits.has(e)) return;
    } else {
      ga.value = new i(p);
      try {
        Object.defineProperty(d, "_zod", ga);
      } finally {
        ga.value = void 0;
      }
    }
    if (d._zod.traits.add(e), t(d, p), s) {
      const m = Object.getPrototypeOf(d), g = d._zod.constr.prototype;
      let v = m;
      for (; v && v !== g; ) v = Object.getPrototypeOf(v);
      const _ = v ?? m;
      s.has(_) || (s.add(_), Xm(_, o));
    }
    const h = f.prototype;
    for (const m in h)
      Object.prototype.hasOwnProperty.call(h, m) && (m in d || (d[m] = h[m].bind(d)));
  }
  const l = n?.Parent ?? Object;
  class c extends l {
  }
  Object.defineProperty(c, "name", { value: e });
  function f(d) {
    const p = n?.Parent ? og(c) : this;
    a(p, d);
    const h = p._zod.deferred;
    if (h) {
      for (const g of h) g();
      p._zod.deferred = void 0;
    }
    const m = globalThis.__zod_globalConfig?.postProcessor;
    return m && m(p), p;
  }
  return Object.defineProperty(f, "init", { value: a }), Object.defineProperty(f, Symbol.hasInstance, { value: (d) => n?.Parent && d instanceof n.Parent ? !0 : d?._zod?.traits?.has(e) }), Object.defineProperty(f, "name", { value: e }), f;
}
var qn = class extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}, ad = class extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
  }
};
(Yc = globalThis).__zod_globalConfig ?? (Yc.__zod_globalConfig = {});
var br = globalThis.__zod_globalConfig;
function Fr(e) {
  return e && Object.assign(br, e), br;
}
function sg() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, Ja, 2)), e.message;
}
function ag(e) {
  this._zod.message = e;
}
var lg = {
  get: sg,
  set: ag,
  enumerable: !0,
  configurable: !0
}, wa = {
  value: void 0,
  enumerable: !1
}, Qc = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), cg = (e, t) => {
  e.name = "$ZodError", wa.value = t, Object.defineProperty(e, "issues", wa), wa.value = void 0, Object.defineProperty(e, "message", lg);
  const r = Object.getPrototypeOf(e);
  Qc.has(r) || (Qc.add(r), Object.defineProperty(r, "toString", {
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
}, ug = /* @__PURE__ */ H("$ZodError", cg);
function fg(e, t, r) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
    value: r(),
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[t] = r()), e[t];
}
function dg(e, t = (r) => r.message) {
  const r = {}, n = [];
  for (const i of e.issues) i.path.length > 0 ? fg(r, i.path[0], () => []).push(t(i)) : n.push(t(i));
  return {
    formErrors: n,
    fieldErrors: r
  };
}
function hg(e, t = (r) => r.message) {
  const r = { _errors: [] }, n = (i, o = []) => {
    for (const s of i.issues) if (s.code === "invalid_union" && s.errors.length) s.errors.map((a) => n({ issues: a }, [...o, ...s.path]));
    else if (s.code === "invalid_key") n({ issues: s.issues }, [...o, ...s.path]);
    else if (s.code === "invalid_element") n({ issues: s.issues }, [...o, ...s.path]);
    else {
      const a = [...o, ...s.path];
      if (a.length === 0) r._errors.push(t(s));
      else {
        let l = r, c = 0;
        for (; c < a.length; ) {
          const f = a[c], d = c === a.length - 1;
          if (f === "_errors") {
            d && l._errors.push(t(s)), c++;
            continue;
          }
          Object.prototype.hasOwnProperty.call(l, f) || Object.defineProperty(l, f, {
            value: { _errors: [] },
            enumerable: !0,
            writable: !0,
            configurable: !0
          });
          const p = l[f];
          d && p._errors.push(t(s)), l = p, c++;
        }
      }
    }
  };
  return n(e), r;
}
function Ss(e, t) {
  return {
    callee: t?.callee ?? e,
    Err: t?.Err
  };
}
var Gl = (e) => {
  const t = (r, n, i, o) => {
    const s = i ? {
      ...i,
      async: !1
    } : { async: !1 }, a = r._zod.run({
      value: n,
      issues: []
    }, s);
    if (a instanceof Promise) throw new qn();
    if (a.issues.length) {
      const l = new (o?.Err ?? e)(a.issues.map((c) => xn(c, s, Fr())));
      throw ed(l, o?.callee ?? t), l;
    }
    return a.value;
  };
  return t;
}, ql = (e) => {
  const t = async (r, n, i, o) => {
    const s = i ? {
      ...i,
      async: !0
    } : { async: !0 };
    let a = r._zod.run({
      value: n,
      issues: []
    }, s);
    if (a instanceof Promise && (a = await a), a.issues.length) {
      const l = new (o?.Err ?? e)(a.issues.map((c) => xn(c, s, Fr())));
      throw ed(l, o?.callee ?? t), l;
    }
    return a.value;
  };
  return t;
}, Vl = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    async: !1
  } : { async: !1 }, o = t._zod.run({
    value: r,
    issues: []
  }, i);
  if (o instanceof Promise) throw new qn();
  return o.issues.length ? ld(e, o.issues, i) : {
    success: !0,
    data: o.value
  };
};
function ld(e, t, r) {
  let n;
  return {
    success: !1,
    get error() {
      return n || (n = new e(t.map((i) => xn(i, r, Fr()))), t = void 0, r = void 0), n;
    },
    set error(i) {
      n = i, t = void 0, r = void 0;
    }
  };
}
var Jl = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    async: !0
  } : { async: !0 };
  let o = t._zod.run({
    value: r,
    issues: []
  }, i);
  return o instanceof Promise && (o = await o), o.issues.length ? ld(e, o.issues, i) : {
    success: !0,
    data: o.value
  };
}, pg = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), vg = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), mg = ((e, t, r) => {
  const n = e._zod.bag.validator;
  if (n !== void 0) {
    if (n(t) !== pg) return !0;
    if (n.definite === !0 && r === void 0) return !1;
  }
  return gg(e, t, r);
});
function gg(e, t, r) {
  const n = r ? {
    ...r,
    async: !1,
    abortEarly: !0
  } : {
    async: !1,
    abortEarly: !0
  }, i = e._zod.bag.fallbackRun;
  let o;
  if (i ? (n[vg] = !0, o = i({
    value: t,
    issues: []
  }, n)) : o = e._zod.run({
    value: t,
    issues: []
  }, n), o instanceof Promise) throw new qn();
  return o.issues.length === 0;
}
var wg = async (e, t, r) => {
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
}, _g = (e) => {
  const t = Gl(e), r = (n, i, o, s) => {
    const a = o ? {
      ...o,
      direction: "backward"
    } : { direction: "backward" };
    return t(n, i, a, Ss(r, s));
  };
  return r;
}, bg = (e) => {
  const t = Gl(e), r = (n, i, o, s) => t(n, i, o, Ss(r, s));
  return r;
}, yg = (e) => {
  const t = ql(e), r = async (n, i, o, s) => {
    const a = o ? {
      ...o,
      direction: "backward"
    } : { direction: "backward" };
    return await t(n, i, a, Ss(r, s));
  };
  return r;
}, kg = (e) => {
  const t = ql(e), r = async (n, i, o, s) => await t(n, i, o, Ss(r, s));
  return r;
}, Sg = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Vl(e)(t, r, i);
}, xg = (e) => (t, r, n) => Vl(e)(t, r, n), Ag = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Jl(e)(t, r, i);
}, Eg = (e) => async (t, r, n) => Jl(e)(t, r, n), Tg = /^[cC][0-9a-z]{6,}$/, Ig = /^[0-9a-z]+$/, Og = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, Mg = /^[0-9a-vA-V]{20}$/, Pg = /^[A-Za-z0-9]{27}$/, Ng = /^[a-zA-Z0-9_-]{21}$/;
function zg(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var Cg = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Dg = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, eu = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, $g = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Lg = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function Rg() {
  return new RegExp(Lg, "u");
}
var Fg = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Hg = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, jg = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Bg = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Ug = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Zg = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, Wg = /^https?$/, Gg = /^\+[1-9]\d{6,14}$/, cd = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function qg(e) {
  return new RegExp(`^${e}$`);
}
var Vg = /* @__PURE__ */ qg(cd);
function Ya(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Jg(e) {
  return new RegExp(`^${Ya(e)}$`);
}
function Kg(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${Ya({
    precision: e.precision,
    seconds: !0
  })}(?:${t.join("|")})`, n = e.local ? `${r}|${Ya({ precision: e.precision })}` : r;
  return new RegExp(`^${cd}T(?:${n})$`);
}
var Yg = /^[\s\S]{0,}$/, Xg = /^-?\d+$/, Kl = /^-?\d+(?:\.\d+)?$/, Qg = /^(?:true|false)$/i, ew = /^[^A-Z]*$/, tw = /^[^a-z]*$/, $t = /* @__PURE__ */ H("$ZodCheck", (e, t) => {
  var r;
  e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
}), Yl = (e) => {
  const t = e.value;
  return !Cm(t) && t.length !== void 0;
}, es = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, ud = /* @__PURE__ */ H("$ZodCheckLessThan", (e, t) => {
  $t.init(e, t);
  const r = es[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value <= t.value : n.value < t.value) || n.issues.push({
      origin: es[typeof n.value] ?? r,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), fd = /* @__PURE__ */ H("$ZodCheckGreaterThan", (e, t) => {
  $t.init(e, t);
  const r = es[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value >= t.value : n.value > t.value) || n.issues.push({
      origin: es[typeof n.value] ?? r,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), rw = /* @__PURE__ */ H("$ZodCheckMultipleOf", (e, t) => {
  $t.init(e, t), e._zod.check = (r) => {
    if (typeof r.value != typeof t.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof r.value == "bigint" ? t.value !== BigInt(0) && r.value % t.value === BigInt(0) : Dm(r.value, t.value) === 0) || r.issues.push({
      origin: typeof r.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), nw = /* @__PURE__ */ H("$ZodCheckNumberFormat", (e, t) => {
  $t.init(e, t), t.format = t.format || "float64";
  const r = t.format?.includes("int"), n = r ? "int" : "number", [i, o] = nd[t.format];
  e._zod.check = (s) => {
    const a = s.value;
    if (r) {
      if (!Number.isInteger(a)) {
        s.issues.push({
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
        a > 0 ? s.issues.push({
          input: a,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: n,
          inclusive: !0,
          continue: !t.abort
        }) : s.issues.push({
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
    a < i && s.issues.push({
      origin: "number",
      input: a,
      code: "too_small",
      minimum: i,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    }), a > o && s.issues.push({
      origin: "number",
      input: a,
      code: "too_big",
      maximum: o,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    });
  };
}), iw = /* @__PURE__ */ H("$ZodCheckMaxLength", (e, t) => {
  var r;
  $t.init(e, t), (r = e._zod.def).when ?? (r.when = Yl), e._zod.check = (n) => {
    const i = n.value, o = i.length;
    if ((typeof i == "string" && o > t.maximum ? Zl(i) : o) <= t.maximum) return;
    const s = Wl(i);
    n.issues.push({
      origin: s,
      code: "too_big",
      maximum: t.maximum,
      inclusive: !0,
      input: i,
      inst: e,
      continue: !t.abort
    });
  };
}), ow = /* @__PURE__ */ H("$ZodCheckMinLength", (e, t) => {
  var r;
  $t.init(e, t), (r = e._zod.def).when ?? (r.when = Yl), e._zod.check = (n) => {
    const i = n.value, o = i.length;
    if ((typeof i == "string" && o >= t.minimum && o < t.minimum * 2 ? Zl(i) : o) >= t.minimum) return;
    const s = Wl(i);
    n.issues.push({
      origin: s,
      code: "too_small",
      minimum: t.minimum,
      inclusive: !0,
      input: i,
      inst: e,
      continue: !t.abort
    });
  };
}), sw = /* @__PURE__ */ H("$ZodCheckLengthEquals", (e, t) => {
  var r;
  $t.init(e, t), (r = e._zod.def).when ?? (r.when = Yl), e._zod.check = (n) => {
    const i = n.value, o = i.length, s = typeof i == "string" && o >= t.length && o <= t.length * 2 ? Zl(i) : o;
    if (s === t.length) return;
    const a = Wl(i), l = s > t.length;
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
}), xs = /* @__PURE__ */ H("$ZodCheckStringFormat", (e, t) => {
  var r, n;
  $t.init(e, t), t.pattern ? (r = e._zod).check ?? (r.check = (i) => {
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
}), aw = /* @__PURE__ */ H("$ZodCheckRegex", (e, t) => {
  xs.init(e, t), e._zod.check = (r) => {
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
}), lw = /* @__PURE__ */ H("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = ew), xs.init(e, t);
}), cw = /* @__PURE__ */ H("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = tw), xs.init(e, t);
}), uw = /* @__PURE__ */ H("$ZodCheckIncludes", (e, t) => {
  $t.init(e, t);
  const r = pi(t.includes);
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
}), fw = /* @__PURE__ */ H("$ZodCheckStartsWith", (e, t) => {
  $t.init(e, t);
  const r = new RegExp(`^${pi(t.prefix)}.*`);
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
}), dw = /* @__PURE__ */ H("$ZodCheckEndsWith", (e, t) => {
  $t.init(e, t);
  const r = new RegExp(`.*${pi(t.suffix)}$`);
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
}), hw = /* @__PURE__ */ H("$ZodCheckOverwrite", (e, t) => {
  $t.init(e, t), e._zod.check = (r) => {
    r.value = t.tx(r.value);
  };
}), pw = class {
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
}, vw = {
  major: 4,
  minor: 6,
  patch: 7
}, Qe = /* @__PURE__ */ H("$ZodType", (e, t) => {
  var r;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = vw;
  const n = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...n ?? []] : n?.length ? [...n] : [];
  for (const o of i) for (const s of o._zod.onattach) s(e);
  if (i.length === 0)
    (r = e._zod).deferred ?? (r.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const o = (a, l, c) => {
      if (a.memo) return a;
      let f = Jr(a), d;
      for (const p of l) {
        if (p._zod.def.when) {
          if (Jm(a) || !p._zod.def.when(a)) continue;
        } else if (f) continue;
        const h = a.issues.length, m = p._zod.check(a);
        if (m instanceof Promise && c?.async === !1) throw new qn();
        if (d || m instanceof Promise) d = (d ?? Promise.resolve()).then(async () => {
          await m, a.issues.length !== h && (Ka(a.issues, h, e), f || (f = Jr(a, h)));
        });
        else {
          if (a.issues.length === h) continue;
          Ka(a.issues, h, e), f || (f = Jr(a, h));
        }
      }
      return d ? d.then(() => a) : a;
    }, s = (a, l, c) => {
      if (Jr(a))
        return a.aborted = !0, a;
      const f = o(l, i, c);
      if (f instanceof Promise) {
        if (c.async === !1) throw new qn();
        return f.then((d) => e._zod.parse(d, c));
      }
      return e._zod.parse(f, c);
    };
    e._zod.run = (a, l) => {
      if (l.skipChecks) return e._zod.parse(a, l);
      if (l.direction === "backward") {
        const f = e._zod.parse({
          value: a.value,
          issues: []
        }, {
          ...l,
          skipChecks: !0
        });
        return f instanceof Promise ? f.then((d) => s(d, a, l)) : s(f, a, l);
      }
      const c = e._zod.parse(a, l);
      if (c instanceof Promise) {
        if (l.async === !1) throw new qn();
        return c.then((f) => o(f, i, l));
      }
      return o(c, i, l);
    };
  }
}, {
  get "~standard"() {
    return od(this, "~standard", hd(this));
  },
  set "~standard"(e) {
    An(this, "~standard", e);
  }
}), dd = (e, t) => e.issues.length ? { issues: e.issues.map((r) => xn(r, t, Fr())) } : { value: e.value };
async function mw(e, t) {
  const r = { async: !0 };
  return dd(await e._zod.run({
    value: t,
    issues: []
  }, r), r);
}
function hd(e) {
  return {
    validate: (t) => {
      const r = { async: !1 };
      try {
        const n = e._zod.run({
          value: t,
          issues: []
        }, r);
        if (!(n instanceof Promise)) return dd(n, r);
      } catch {
      }
      return mw(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
var Xl = /* @__PURE__ */ H("$ZodString", (e, t) => {
  Qe.init(e, t), e._zod.pattern = t.pattern ?? Yg, e._zod.parse = (r, n) => {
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
}), Ke = /* @__PURE__ */ H("$ZodStringFormat", (e, t) => {
  xs.init(e, t), Xl.init(e, t);
}), gw = /* @__PURE__ */ H("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = Dg), Ke.init(e, t);
}), ww = /* @__PURE__ */ H("$ZodUUID", (e, t) => {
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
    t.pattern ?? (t.pattern = eu(r));
  } else t.pattern ?? (t.pattern = eu());
  Ke.init(e, t);
}), _w = /* @__PURE__ */ H("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = $g), Ke.init(e, t);
});
function pd(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function bw(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? pd(e) || 2 : yw(e, t);
}
function yw(e, t) {
  if (!t.normalize && t.protocol?.source === Wg.source && !/^https?:\/\//i.test(e)) return 1;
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
var kw = /[\t\n\r]/g;
function tu(e) {
  return e.replace(kw, "");
}
function Sw(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function xw(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var Aw = /* @__PURE__ */ H("$ZodURL", (e, t) => {
  Ke.init(e, t), e._zod.check = (r) => {
    try {
      const n = r.value.trim(), i = bw(n, t);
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
        r.value = tu(n);
        return;
      }
      t.hostname && !Sw(i, t.hostname) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !xw(i, t.protocol) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), r.value = t.normalize ? i.href : tu(n);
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
}), Ew = /* @__PURE__ */ H("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = Rg()), Ke.init(e, t);
}), Tw = /* @__PURE__ */ H("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? Ng : zg(t.length)), Ke.init(e, t);
}), Iw = /* @__PURE__ */ H("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = Tg), Ke.init(e, t);
}), Ow = /* @__PURE__ */ H("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = Ig), Ke.init(e, t);
}), Mw = /* @__PURE__ */ H("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = Og), Ke.init(e, t);
}), Pw = /* @__PURE__ */ H("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = Mg), Ke.init(e, t);
}), Nw = /* @__PURE__ */ H("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = Pg), Ke.init(e, t);
}), zw = /* @__PURE__ */ H("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Kg(t)), Ke.init(e, t);
}), Cw = /* @__PURE__ */ H("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Vg), Ke.init(e, t);
}), Dw = /* @__PURE__ */ H("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = Jg(t)), Ke.init(e, t);
}), $w = /* @__PURE__ */ H("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = Cg), Ke.init(e, t);
}), Lw = /* @__PURE__ */ H("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Fg), Ke.init(e, t);
}), Rw = /^[0-9a-fA-F:.]+$/;
function vd(e) {
  return Rw.test(e) ? pd(`http://[${e}]`) : !1;
}
var Fw = /* @__PURE__ */ H("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = Hg), Ke.init(e, t), e._zod.check = (r) => {
    vd(r.value) || r.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Hw = /* @__PURE__ */ H("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = jg), Ke.init(e, t);
});
function jw(e) {
  const t = e.split("/");
  if (t.length !== 2) return !1;
  const [r, n] = t;
  if (!n) return !1;
  const i = Number(n);
  return `${i}` !== n || i < 0 || i > 128 ? !1 : vd(r);
}
var Bw = /* @__PURE__ */ H("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = Bg), Ke.init(e, t), e._zod.check = (r) => {
    jw(r.value) || r.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function md(e) {
  if (e === "") return !0;
  if (/\s/.test(e) || e.length % 4 !== 0) return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
var gd = /^[0-9a-zA-Z+/]*={0,2}$/, Uw = /* @__PURE__ */ H("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = gd), Ke.init(e, t), e._zod.check = (r) => {
    md(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Ql = /^[A-Za-z0-9_-]*$/;
function Zw(e) {
  if (!Ql.test(e)) return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/");
  return md(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var Ww = /* @__PURE__ */ H("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = Ql), Ke.init(e, t), e._zod.check = (r) => {
    Zw(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Gw = /* @__PURE__ */ H("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = Gg), Ke.init(e, t);
});
function qw(e, t = null) {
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
var Vw = /* @__PURE__ */ H("$ZodJWT", (e, t) => {
  Ke.init(e, t), e._zod.check = (r) => {
    qw(r.value, t.alg) || r.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), wd = /* @__PURE__ */ H("$ZodNumber", (e, t) => {
  Qe.init(e, t), e._zod.pattern = Kl, e._zod.parse = (r, n) => {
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
}), Jw = /* @__PURE__ */ H("$ZodNumberFormat", (e, t) => {
  nw.init(e, t), wd.init(e, t);
}), Kw = /* @__PURE__ */ H("$ZodBoolean", (e, t) => {
  Qe.init(e, t), e._zod.pattern = Qg, e._zod.parse = (r, n) => {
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
}), Yw = /* @__PURE__ */ H("$ZodUnknown", (e, t) => {
  Qe.init(e, t), e._zod.parse = (r) => r;
}), Xw = /* @__PURE__ */ H("$ZodNever", (e, t) => {
  Qe.init(e, t), e._zod.parse = (r, n) => (r.issues.push({
    expected: "never",
    code: "invalid_type",
    input: r.value,
    inst: e
  }), r);
});
function Qw(e, t) {
  const r = Kc(e._zod.def.checks);
  if (!r.length) return;
  const n = Math.min(...r.map((o) => o[0])), i = e._zod.parse;
  e._zod.parse = (o, s) => {
    const a = t(o.value);
    if (a > n && !s?.skipChecks && s?.direction !== "backward") {
      for (const [l, c] of Kc(e._zod.def.checks)) if (a > l && c._zod.def.when(o)) {
        const f = o.issues.length;
        return c._zod.check(o), o.issues[f].continue = !1, Ka(o.issues, f, e), o;
      }
    }
    return i(o, s);
  };
}
var e_ = (e) => Array.isArray(e) ? e.length : -1;
function ru(e, t, r) {
  e.issues.length && t.issues.push(...ii(r, e.issues)), t.value[r] = e.value;
}
var t_ = /* @__PURE__ */ H("$ZodArray", (e, t) => {
  Qe.init(e, t);
  const r = br.memoizer;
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
    const s = [], a = i?.abortEarly;
    for (let l = 0; l < o.length; l++) {
      const c = o[l], f = t.element._zod.run({
        value: c,
        issues: []
      }, i);
      if (f instanceof Promise) s.push(f.then((d) => ru(d, n, l)));
      else if (ru(f, n, l), a && f.issues.length !== 0 && Jr(f)) break;
    }
    return s.length ? Promise.all(s).then(() => n) : n;
  }, Qw(e, e_);
});
function ts(e, t, r, n, i, o) {
  const s = r in n, a = o === "optional";
  if (!(!s && a && i === "optional")) {
    if (e.issues.length) {
      if (i !== void 0 && a && !s) return;
      t.issues.push(...ii(r, e.issues));
    }
    if (!s && i === void 0) {
      e.issues.length || t.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [r]
      });
      return;
    }
    e.value === void 0 ? (s || i === "defaulted" && !a) && (t.value[r] = void 0) : t.value[r] = e.value;
  }
}
var r_ = [];
function _d(e) {
  const t = Object.keys(e.shape), r = Object.getOwnPropertySymbols(e.shape), n = r.length ? r : r_, i = n.length ? [...t, ...n] : t;
  for (const s of i) if (!e.shape?.[s]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(s)}": expected a Zod schema`);
  const o = jm(e.shape);
  return {
    ...e,
    allKeys: i,
    symbolKeys: n,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(o)
  };
}
function bd(e, t, r, n, i, o, s) {
  const a = [], l = i.keySet, c = i.catchall._zod, f = c.def.type, d = c.optin, p = c.optout;
  let h = 0;
  for (const m in t) {
    if (s && r.issues.length !== h) {
      if (Jr(r, h)) break;
      h = r.issues.length;
    }
    if (l.has(m)) continue;
    if (m === "__proto__") {
      f === "never" && a.push(m);
      continue;
    }
    if (f === "never") {
      a.push(m);
      continue;
    }
    const g = c.run({
      value: t[m],
      issues: []
    }, n);
    g instanceof Promise ? e.push(g.then((v) => ts(v, r, m, t, d, p))) : ts(g, r, m, t, d, p);
  }
  return a.length && r.issues.push({
    code: "unrecognized_keys",
    keys: a,
    input: t,
    inst: o,
    continue: !0
  }), e.length ? Promise.all(e).then(() => r) : r;
}
var n_ = /* @__PURE__ */ H("$ZodObject", (e, t) => {
  Qe.init(e, t);
  const r = Object.getOwnPropertyDescriptor(t, "shape"), n = r?.get ? r.get.raw : t.shape ?? {};
  if (n) {
    const c = () => {
      const f = { ...n };
      return Object.defineProperty(t, "shape", { value: f }), c.raw = f, f;
    };
    c.raw = n, Object.defineProperty(t, "shape", { get: c });
  }
  const i = Bl(() => _d(t));
  $e(e, "propValues", (c) => {
    const f = c.def.shape, d = {};
    for (const p in f) {
      const h = f[p]._zod;
      if (h.values) {
        Object.prototype.hasOwnProperty.call(d, p) || In(d, p, /* @__PURE__ */ new Set());
        for (const m of h.values) d[p].add(m);
        h.optin !== void 0 && d[p].add(void 0);
      }
    }
    return d;
  });
  const o = Qo, s = t.catchall;
  let a;
  const l = br.memoizer;
  l?.attach(e), e._zod.parse = (c, f) => {
    a ?? (a = i.value);
    const d = c.value;
    if (!o(d))
      return c.issues.push({
        expected: "object",
        code: "invalid_type",
        input: d,
        inst: e
      }), c;
    c.value = l ? l.alloc(e, c, {}, f) : {};
    const p = [], h = a.shape, m = f?.abortEarly;
    let g = c.issues.length;
    for (const v of a.allKeys) {
      if (m && c.issues.length !== g) {
        if (Jr(c, g)) break;
        g = c.issues.length;
      }
      if (v === "__proto__") continue;
      const _ = h[v], S = _._zod.optin, b = _._zod.optout, k = _._zod.run({
        value: d[v],
        issues: []
      }, f);
      k instanceof Promise ? p.push(k.then((y) => ts(y, c, v, d, S, b))) : ts(k, c, v, d, S, b);
    }
    return s ? bd(p, d, c, f, i.value, e, m === !0) : p.length ? Promise.all(p).then(() => c) : c;
  };
}), i_ = /* @__PURE__ */ H("$ZodObjectJIT", (e, t) => {
  n_.init(e, t);
  const r = e._zod.parse, n = Bl(() => _d(t)), i = br.memoizer, o = (h) => {
    const m = n.value, g = m.symbolKeys, v = new pw(["payload", "ctx"], {
      shape: h,
      inst: e,
      memo: i,
      syms: g
    }), _ = (y) => `shape[${y}]._zod.run({ value: input[${y}], issues: [] }, ctx)`, S = (y, I) => `
          let ${y}_ab = false;
          for (let i = 0; i < ${y}.issues.length; i++) {
            const iss = ${y}.issues[i];
            iss.path = iss.path ? [${I}, ...iss.path] : [${I}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${y}_ab = true;
          }
          if (${y}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    v.write("const input = payload.value;");
    const b = /* @__PURE__ */ Object.create(null);
    let k = 0;
    for (const y of m.allKeys) b[y] = `key_${k++}`;
    v.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const y of m.allKeys) {
      if (y === "__proto__") continue;
      const I = b[y], T = typeof y == "symbol" ? `syms[${g.indexOf(y)}]` : Lm(y), D = `${T} in input`, z = h[y], R = z?._zod?.optin, B = R !== void 0, ie = z?._zod?.optout === "optional";
      if (v.write(`const ${I} = ${_(T)};`), B && ie) {
        const K = R === "optional" ? `${I}_present` : `${I}.value !== undefined || ${I}_present`;
        v.write(`
        const ${I}_present = ${D};
        if (!${I}.issues.length || ${I}_present) {
          if (${I}.issues.length) {${S(I, T)}
          }

          if (${K}) {
            newResult[${T}] = ${I}.value;
          }
        }

      `);
      } else B ? (v.write(`
        if (${I}.issues.length) {${S(I, T)}
        }
      `), R === "defaulted" ? v.write(`newResult[${T}] = ${I}.value;`) : v.write(`
        if (${I}.value !== undefined || ${D}) {
          newResult[${T}] = ${I}.value;
        }
      `)) : v.write(`
        const ${I}_present = ${D};
        if (${I}.issues.length) {${S(I, T)}
        }
        if (!${I}_present && !${I}.issues.length) {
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

        if (${I}_present) {
          newResult[${T}] = ${I}.value;
        }

      `);
    }
    return v.write("payload.value = newResult;"), v.write("return payload;"), v.compile();
  };
  let s;
  const a = Qo, l = !br.jitless, f = l && Fm.value, d = t.catchall;
  let p;
  e._zod.parse = (h, m) => {
    p ?? (p = n.value);
    const g = h.value;
    return a(g) ? l && f && m?.async === !1 && m.jitless !== !0 ? (s || (s = o(t.shape)), h = s(h, m), d ? bd([], g, h, m, p, e, m?.abortEarly === !0) : h) : r(h, m) : (h.issues.push({
      expected: "object",
      code: "invalid_type",
      input: g,
      inst: e
    }), h);
  };
});
function nu(e, t, r, n) {
  for (const o of e) if (o.issues.length === 0)
    return t.value = o.value, t;
  const i = e.filter((o) => !Jr(o));
  return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: r,
    errors: e.map((o) => o.issues.map((s) => xn(s, n, Fr())))
  }), t);
}
var o_ = /* @__PURE__ */ H("$ZodUnion", (e, t) => {
  Qe.init(e, t), $e(e, "optin", (n) => n.def.options.some((i) => i._zod.optin === "defaulted") ? "defaulted" : n.def.options.some((i) => i._zod.optin !== void 0) ? "optional" : void 0), $e(e, "optout", (n) => n.def.options.some((i) => i._zod.optout === "optional") ? "optional" : void 0), $e(e, "values", (n) => {
    if (n.def.options.every((i) => i._zod.values)) return new Set(n.def.options.flatMap((i) => Array.from(i._zod.values)));
  }), $e(e, "pattern", (n) => {
    if (n.def.options.every((i) => i._zod.pattern)) {
      const i = n.def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${i.map((o) => Ul(o.source)).join("|")})$`);
    }
  });
  const r = t.options.length === 1 ? t.options[0]._zod.run : null;
  e._zod.parse = (n, i) => {
    if (r) return r(n, i);
    let o = !1;
    const s = [];
    for (const a of t.options) {
      const l = a._zod.run({
        value: n.value,
        issues: []
      }, i);
      if (l instanceof Promise)
        s.push(l), o = !0;
      else {
        if (l.issues.length === 0) return l;
        s.push(l);
      }
    }
    return o ? Promise.all(s).then((a) => nu(a, n, e, i)) : nu(s, n, e, i);
  };
}), s_ = /* @__PURE__ */ H("$ZodIntersection", (e, t) => {
  Qe.init(e, t), e._zod.parse = (r, n) => {
    const i = r.value, o = t.left._zod.run({
      value: i,
      issues: []
    }, n), s = t.right._zod.run({
      value: i,
      issues: []
    }, n);
    return o instanceof Promise || s instanceof Promise ? Promise.all([o, s]).then(([a, l]) => iu(r, a, l)) : iu(r, o, s);
  };
});
function Xa(e, t) {
  if (e === t) return {
    valid: !0,
    data: e
  };
  if (e instanceof Date && t instanceof Date && +e == +t) return {
    valid: !0,
    data: e
  };
  if (hi(e) && hi(t)) {
    const r = Object.keys(t), n = Object.keys(e).filter((o) => r.indexOf(o) !== -1), i = {
      ...e,
      ...t
    };
    Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
    for (const o of n) {
      if (o === "__proto__") continue;
      const s = Xa(e[o], t[o]);
      if (!s.valid) return {
        valid: !1,
        mergeErrorPath: [o, ...s.mergeErrorPath]
      };
      i[o] = s.data;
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
      const i = Xa(e[n], t[n]);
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
function iu(e, t, r) {
  const n = /* @__PURE__ */ new Map();
  let i;
  const o = /* @__PURE__ */ new Map(), s = (c, f) => {
    let d;
    if (c.code === "unrecognized_keys" && !c.path?.length)
      i ?? (i = c), d = c.keys;
    else if (c.code === "invalid_key" && c.origin === "record" && c.path?.length === 1) {
      const p = String(c.path[0]);
      o.has(p) || o.set(p, c), d = [p];
    } else return !1;
    for (const p of d)
      n.has(p) || n.set(p, {}), n.get(p)[f] = !0;
    return !0;
  };
  for (const c of t.issues) s(c, "l") || e.issues.push(c);
  for (const c of r.issues) s(c, "r") || e.issues.push(c);
  const a = [...n].filter(([, c]) => c.l && c.r).map(([c]) => c);
  if (a.length) {
    const c = i ? a.filter((f) => i.keys.includes(f)) : [];
    c.length && e.issues.push({
      ...i,
      keys: c
    });
    for (const f of a) !c.includes(f) && o.has(f) && e.issues.push(o.get(f));
  }
  const l = Xa(t.value, r.value);
  if (!l.valid) {
    if (Jr(e)) return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(l.mergeErrorPath)}`);
  }
  return e.value = l.data, e;
}
var a_ = /* @__PURE__ */ H("$ZodRecord", (e, t) => {
  Qe.init(e, t);
  const r = br.memoizer;
  r?.attach(e), e._zod.parse = (n, i) => {
    const o = n.value;
    if (!hi(o))
      return n.issues.push({
        expected: "record",
        code: "invalid_type",
        input: o,
        inst: e
      }), n;
    const s = [], a = t.keyType._zod.values;
    if (a && !t.partial) {
      n.value = r ? r.alloc(e, n, {}, i) : {};
      const l = /* @__PURE__ */ new Set();
      for (const f of a) if (typeof f == "string" || typeof f == "number" || typeof f == "symbol") {
        if (l.add(typeof f == "number" ? f.toString() : f), f === "__proto__") continue;
        const d = t.keyType._zod.run({
          value: f,
          issues: []
        }, i);
        if (d instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
        if (d.issues.length) {
          n.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: d.issues.map((m) => xn(m, i, Fr())),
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
        h instanceof Promise ? s.push(h.then((m) => {
          m.issues.length && n.issues.push(...ii(f, m.issues)), n.value[p] = m.value;
        })) : (h.issues.length && n.issues.push(...ii(f, h.issues)), n.value[p] = h.value);
      }
      let c;
      for (const f in o) if (!l.has(f))
        if (t.mode === "loose") {
          if (f === "__proto__") continue;
          n.value[f] = o[f];
        } else
          c = c ?? [], c.push(f);
      c && c.length > 0 && n.issues.push({
        code: "unrecognized_keys",
        input: o,
        inst: e,
        keys: c,
        continue: !0
      });
    } else {
      n.value = r ? r.alloc(e, n, {}, i) : {};
      let l;
      for (const c of Reflect.ownKeys(o)) {
        if (c === "__proto__" || !Object.prototype.propertyIsEnumerable.call(o, c)) continue;
        let f = t.keyType._zod.run({
          value: c,
          issues: []
        }, i);
        if (f instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
        if (typeof c == "string" && Kl.test(c) && f.issues.length) {
          const h = t.keyType._zod.run({
            value: Number(c),
            issues: []
          }, i);
          if (h instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
          h.issues.length === 0 && (f = h);
        }
        if (f.issues.length) {
          t.mode === "loose" ? n.value[c] = o[c] : a ? (l = l ?? [], l.push(c)) : n.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: f.issues.map((h) => xn(h, i, Fr())),
            input: c,
            path: [c],
            inst: e
          });
          continue;
        }
        const d = f.value;
        if (d === "__proto__") continue;
        const p = t.valueType._zod.run({
          value: o[c],
          issues: []
        }, i);
        p instanceof Promise ? s.push(p.then((h) => {
          h.issues.length && n.issues.push(...ii(c, h.issues)), n.value[d] = h.value;
        })) : (p.issues.length && n.issues.push(...ii(c, p.issues)), n.value[d] = p.value);
      }
      l && l.length > 0 && n.issues.push({
        code: "unrecognized_keys",
        input: o,
        inst: e,
        keys: l,
        continue: !0
      });
    }
    return s.length ? Promise.all(s).then(() => n) : n;
  };
}), l_ = /* @__PURE__ */ H("$ZodEnum", (e, t) => {
  Qe.init(e, t);
  const r = Va(t.entries), n = new Set(r);
  e._zod.values = n, $e(e, "pattern", (i) => {
    const o = Va(i.def.entries).filter((s) => Hm.has(typeof s));
    return new RegExp(o.length ? `^(${o.map((s) => pi(s.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (i, o) => {
    const s = i.value;
    return n.has(s) || i.issues.push({
      code: "invalid_value",
      values: r,
      input: s,
      inst: e
    }), i;
  };
}), c_ = /* @__PURE__ */ H("$ZodLiteral", (e, t) => {
  Qe.init(e, t);
  const r = new Set(t.values);
  e._zod.values = r, $e(e, "pattern", (n) => {
    const i = n.def.values;
    return new RegExp(i.length ? `^(${i.map((o) => typeof o == "string" ? pi(o) : o ? pi(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (n, i) => {
    const o = n.value;
    return r.has(o) || n.issues.push({
      code: "invalid_value",
      values: t.values,
      input: o,
      inst: e
    }), n;
  };
}), u_ = /* @__PURE__ */ H("$ZodTransform", (e, t) => {
  Qe.init(e, t), e._zod.optin = "optional", br.memoizer?.guard(e), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new ad(e.constructor.name);
    const i = t.transform(r.value, r);
    if (n.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((o) => (r.value = o, r));
    if (i instanceof Promise) throw new qn();
    return r.value = i, r;
  };
});
function ou(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
var yd = /* @__PURE__ */ H("$ZodOptional", (e, t) => {
  Qe.init(e, t), $e(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", $e(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? /* @__PURE__ */ new Set([...n, void 0]) : void 0;
  }), $e(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Ul(n.source)})?$`) : void 0;
  }), e._zod.parse = (r, n) => {
    if (r.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted") return r;
      const i = t.innerType._zod.run({
        value: r.value,
        issues: []
      }, n);
      return i instanceof Promise ? i.then((o) => ou(r, o)) : ou(r, i);
    }
    return t.innerType._zod.run(r, n);
  };
}), f_ = /* @__PURE__ */ H("$ZodExactOptional", (e, t) => {
  yd.init(e, t), $e(e, "values", (r) => r.def.innerType._zod.values), $e(e, "pattern", (r) => r.def.innerType._zod.pattern), e._zod.parse = (r, n) => t.innerType._zod.run(r, n);
}), d_ = /* @__PURE__ */ H("$ZodNullable", (e, t) => {
  Qe.init(e, t), $e(e, "optin", (r) => r.def.innerType._zod.optin), $e(e, "optout", (r) => r.def.innerType._zod.optout), $e(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Ul(n.source)}|null)$`) : void 0;
  }), $e(e, "values", (r) => r.def.innerType._zod.values ? /* @__PURE__ */ new Set([...r.def.innerType._zod.values, null]) : void 0), e._zod.parse = (r, n) => r.value === null ? r : t.innerType._zod.run(r, n);
}), h_ = /* @__PURE__ */ H("$ZodDefault", (e, t) => {
  Qe.init(e, t), e._zod.optin = "defaulted", $e(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    if (r.value === void 0)
      return r.value = t.defaultValue, r;
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((o) => su(o, t)) : su(i, t);
  };
});
function su(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
var p_ = /* @__PURE__ */ H("$ZodPrefault", (e, t) => {
  Qe.init(e, t), e._zod.optin = "defaulted", $e(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => (n.direction === "backward" || r.value === void 0 && (r.value = t.defaultValue), t.innerType._zod.run(r, n));
}), v_ = /* @__PURE__ */ H("$ZodNonOptional", (e, t) => {
  Qe.init(e, t), $e(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? new Set([...n].filter((i) => i !== void 0)) : void 0;
  }), e._zod.parse = (r, n) => {
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((o) => au(o, e)) : au(i, e);
  };
});
function au(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function lu(e, t, r, n) {
  return t.issues.length ? (e.value = r.catchValue({
    ...t,
    value: e.value,
    error: { issues: t.issues.map((i) => xn(i, n, Fr())) },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var m_ = /* @__PURE__ */ H("$ZodCatch", (e, t) => {
  Qe.init(e, t), $e(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), $e(e, "optout", (r) => r.def.innerType._zod.optout), $e(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run({
      value: r.value,
      issues: []
    }, n);
    return i instanceof Promise ? i.then((o) => lu(r, o, t, n)) : lu(r, i, t, n);
  };
}), g_ = /* @__PURE__ */ H("$ZodPipe", (e, t) => {
  Qe.init(e, t), $e(e, "values", (r) => r.def.in._zod.values), $e(e, "optin", (r) => r.def.in._zod.optin), $e(e, "optout", (r) => r.def.out._zod.optout), $e(e, "propValues", (r) => r.def.in._zod.propValues), e._zod.parse = (r, n) => {
    if (n.direction === "backward") {
      const o = t.out._zod.run(r, n);
      return o instanceof Promise ? o.then((s) => So(s, t.in, n)) : So(o, t.in, n);
    }
    const i = t.in._zod.run(r, n);
    return i instanceof Promise ? i.then((o) => So(o, t.out, n)) : So(i, t.out, n);
  };
});
function So(e, t, r) {
  return e.issues.some((n) => n.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
    value: e.value,
    issues: e.issues
  }, r);
}
var w_ = /* @__PURE__ */ H("$ZodReadonly", (e, t) => {
  Qe.init(e, t), $e(e, "propValues", (r) => r.def.innerType._zod.propValues), $e(e, "values", (r) => r.def.innerType._zod.values), $e(e, "optin", (r) => r.def.innerType?._zod?.optin), $e(e, "optout", (r) => r.def.innerType?._zod?.optout), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then(cu) : cu(i);
  };
});
function cu(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
var __ = /* @__PURE__ */ H("$ZodCustom", (e, t) => {
  $t.init(e, t), Qe.init(e, t), e._zod.parse = (r, n) => r, e._zod.check = (r) => {
    const n = r.value, i = t.fn(n);
    if (i instanceof Promise) return i.then((o) => uu(o, r, n, e));
    uu(i, r, n, e);
  };
});
function uu(e, t, r, n) {
  if (!e) {
    const i = {
      code: "custom",
      input: r,
      inst: n,
      path: [...n._zod.def.path ?? []],
      continue: !n._zod.def.abort
    };
    n._zod.def.params && (i.params = n._zod.def.params), t.issues.push(io(i));
  }
}
var b_ = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, Qa = "~memo", fu = [];
function kd(e) {
  return e !== null && typeof e == "object";
}
function _a(e) {
  return e.map((t) => t.path ? {
    ...t,
    path: t.path.slice()
  } : { ...t });
}
var Sd = /* @__PURE__ */ new WeakMap(), Di = 0, $o = 1, Zi = 2;
function Lo(e, t, r) {
  const n = Sd.get(e);
  if (n !== void 0) return n ? Zi : Di;
  if (t.has(e)) return Zi;
  t.add(e);
  let i = Di;
  const o = (c) => {
    if (i !== Zi && c?._zod) {
      const f = Lo(c, t, r);
      f > i && (i = f);
    }
  }, s = (c, f) => {
    let d = Di;
    for (const p of Reflect.ownKeys(c)) {
      const h = Object.getOwnPropertyDescriptor(c, p);
      if (f && !h.enumerable) continue;
      const m = h.get ? $o : h.value?._zod ? Lo(h.value, t, r) : Di;
      m > d && (d = m);
    }
    return d;
  }, a = (c) => {
    c > i && (i = c);
  }, l = e._zod.def;
  switch (l.type) {
    case "object": {
      const c = Yf(l);
      a(c ? s(c, !0) : $o), o(l.catchall);
      break;
    }
    case "array":
      o(l.element);
      break;
    case "tuple":
      for (const c of l.items) o(c);
      o(l.rest);
      break;
    case "record":
    case "map":
      o(l.keyType), o(l.valueType);
      break;
    case "set":
      o(l.valueType);
      break;
    case "union":
      for (const c of l.options) o(c);
      break;
    case "intersection":
      o(l.left), o(l.right);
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
      o(l.innerType);
      break;
    case "pipe":
      o(l.in), o(l.out);
      break;
    case "function":
      o(l.input), o(l.output);
      break;
    case "lazy": {
      const c = l._cachedInner ?? (r ? e._zod.innerType : void 0);
      a(c ? Lo(c, t, !1) : $o);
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
        const f = Object.getOwnPropertyDescriptor(l, c);
        if (!f || f.get) continue;
        const d = f.value;
        if (!(!d || typeof d != "object")) {
          if (d._zod) o(d);
          else if (Array.isArray(d)) for (const p of d) o(p);
        }
      }
  }
  return t.delete(e), y_(e, i);
}
function y_(e, t) {
  return t !== $o && Sd.set(e, t === Zi), t;
}
function k_(e, t) {
  let r = e.buckets.get(t);
  return r || (r = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, r)), r;
}
var xo, Ao = [], S_ = {
  alloc(e, t, r) {
    const n = xo;
    if (!n) return r;
    xo = void 0;
    const i = {
      value: r,
      issues: null
    };
    return n.set(t.value, i), Ao.push(i), r;
  },
  guard(e) {
    var t;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const r = e._zod.parse, n = (i, o) => {
        if (o.direction !== "backward" && A_(o, i.value)) throw new b_();
        return r(i, o);
      };
      e._zod.parse = n, e._zod.run === r && (e._zod.run = n);
    });
  },
  attach(e) {
    var t;
    let r, n = !1, i, o;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const s = e._zod.parse, a = (l, c) => {
        if (r === void 0) {
          const _ = Lo(e, /* @__PURE__ */ new Set(), !1);
          if (_ === Di)
            return e._zod.parse = s, e._zod.run === a && (e._zod.run = s), s(l, c);
          _ === Zi || n ? r = !0 : n = !0;
        }
        const f = l.value;
        if (!kd(f)) return s(l, c);
        let d = c[Qa];
        d || (d = {
          buckets: /* @__PURE__ */ new WeakMap(),
          backEdges: void 0
        }, c[Qa] = d);
        let p;
        i === c ? p = o : (p = k_(d, e), i = c, o = p);
        const h = p.get(f);
        if (h)
          return l.value = h.value, h.issues ? h.issues.length && l.issues.push(..._a(h.issues)) : (l.memo = !0, d.backEdges ?? (d.backEdges = /* @__PURE__ */ new WeakSet()), d.backEdges.add(h.value)), l;
        xo = p;
        const m = Ao.length, g = s(l, c);
        xo = void 0;
        const v = Ao.length > m ? Ao.pop() : void 0;
        return g instanceof Promise ? g.then((_) => (v && (v.issues = _.issues.length ? _a(_.issues) : fu), _)) : (v && (v.issues = g.issues.length ? _a(g.issues) : fu), g);
      };
      e._zod.parse = a, e._zod.run === s && (e._zod.run = a);
    });
  }
};
function x_() {
  return S_;
}
function A_(e, t) {
  const r = e[Qa]?.backEdges;
  return r !== void 0 && kd(t) && r.has(t);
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
  function i(o, s) {
    return o === "number" && typeof s == "number" && !Number.isFinite(s) ? String(s) : n[o] ?? o;
  }
  return (o) => {
    switch (o.code) {
      case "invalid_type":
        return `Invalid input: expected ${i(o.expected)}, received ${i(Ym(o.input), o.input)}`;
      case "invalid_value":
        return o.values.length === 1 ? `Invalid input: expected ${rd(o.values[0])}` : `Invalid option: expected one of ${Vc(o.values, "|")}`;
      case "too_big": {
        const s = o.exact ? "exactly " : o.inclusive ? "<=" : "<", a = t(o.origin);
        return a ? `Too big: expected ${o.origin ?? "value"} to have ${s}${o.maximum.toString()} ${a.unit ?? "elements"}` : `Too big: expected ${o.origin ?? "value"} to be ${s}${o.maximum.toString()}`;
      }
      case "too_small": {
        const s = o.exact ? "exactly " : o.inclusive ? ">=" : ">", a = t(o.origin);
        return a ? `Too small: expected ${o.origin} to have ${s}${o.minimum.toString()} ${a.unit}` : `Too small: expected ${o.origin} to be ${s}${o.minimum.toString()}`;
      }
      case "invalid_format": {
        const s = o;
        return s.format === "starts_with" ? `Invalid string: must start with "${s.prefix}"` : s.format === "ends_with" ? `Invalid string: must end with "${s.suffix}"` : s.format === "includes" ? `Invalid string: must include "${s.includes}"` : s.format === "regex" ? `Invalid string: must match pattern ${s.pattern}` : `Invalid ${r[s.format] ?? o.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${o.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${o.keys.length > 1 ? "s" : ""}: ${Vc(o.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${o.origin}`;
      case "invalid_union":
        return o.options && Array.isArray(o.options) && o.options.length > 0 ? `Invalid discriminator value. Expected ${o.options.map((s) => `'${s}'`).join(" | ")}` : o.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
      case "invalid_element":
        return `Invalid value in ${o.origin}`;
      default:
        return "Invalid input";
    }
  };
};
function T_() {
  return { localeError: E_() };
}
var du, I_ = class {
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
  return new I_();
}
(du = globalThis).__zod_globalRegistry ?? (du.__zod_globalRegistry = O_());
var $i = globalThis.__zod_globalRegistry;
function xd(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function M_(e, t) {
  return new e(xd({
    type: "string",
    ...ce(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function P_(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function N_(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function z_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...ce(t)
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
    ...ce(t)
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
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function L_(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function R_(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function F_(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function H_(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function j_(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function B_(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function U_(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Z_(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function W_(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function G_(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function q_(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function V_(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function J_(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function K_(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Y_(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function X_(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...ce(t)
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
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function eb(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function tb(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function rb(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function nb(e, t) {
  return new e(xd({
    type: "number",
    checks: [],
    ...ce(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function ib(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ob(e, t) {
  return new e({
    type: "boolean",
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function sb(e) {
  return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function ab(e, t) {
  return new e({
    type: "never",
    ...ce(t)
  });
}
// @__NO_SIDE_EFFECTS__
function hu(e, t) {
  return new ud({
    check: "less_than",
    ...ce(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function ba(e, t) {
  return new ud({
    check: "less_than",
    ...ce(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function pu(e, t) {
  return new fd({
    check: "greater_than",
    ...ce(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function ya(e, t) {
  return new fd({
    check: "greater_than",
    ...ce(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function vu(e, t) {
  return new rw({
    check: "multiple_of",
    ...ce(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function Ad(e, t) {
  return new iw({
    check: "max_length",
    ...ce(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function rs(e, t) {
  return new ow({
    check: "min_length",
    ...ce(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function Ed(e, t) {
  return new sw({
    check: "length_equals",
    ...ce(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function lb(e, t) {
  return new aw({
    check: "string_format",
    format: "regex",
    ...ce(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function cb(e) {
  return new lw({
    check: "string_format",
    format: "lowercase",
    ...ce(e)
  });
}
// @__NO_SIDE_EFFECTS__
function ub(e) {
  return new cw({
    check: "string_format",
    format: "uppercase",
    ...ce(e)
  });
}
// @__NO_SIDE_EFFECTS__
function fb(e, t) {
  return new uw({
    check: "string_format",
    format: "includes",
    ...ce(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function db(e, t) {
  return new fw({
    check: "string_format",
    format: "starts_with",
    ...ce(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function hb(e, t) {
  return new dw({
    check: "string_format",
    format: "ends_with",
    ...ce(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function ki(e) {
  return new hw({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function pb(e) {
  return /* @__PURE__ */ ki((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function vb() {
  return /* @__PURE__ */ ki((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function mb() {
  return /* @__PURE__ */ ki((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function gb() {
  return /* @__PURE__ */ ki((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function wb() {
  return /* @__PURE__ */ ki((e) => Rm(e));
}
// @__NO_SIDE_EFFECTS__
function _b(e, t, r) {
  return new e({
    type: "array",
    element: t,
    ...ce(r)
  });
}
// @__NO_SIDE_EFFECTS__
function bb(e, t, r) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...ce(r)
  });
}
// @__NO_SIDE_EFFECTS__
function yb(e, t) {
  const r = /* @__PURE__ */ kb((n) => (n.addIssue = (i) => {
    if (typeof i == "string") n.issues.push(io(i, n.value, r._zod.def));
    else {
      const o = i;
      o.fatal && (o.continue = !1), o.code ?? (o.code = "custom"), "input" in o || (o.input = n.value), o.inst ?? (o.inst = r), o.continue ?? (o.continue = !r._zod.def.abort), n.issues.push(io(o));
    }
  }, e(n.value, n)), t);
  return r;
}
// @__NO_SIDE_EFFECTS__
function kb(e, t) {
  const r = new $t({
    check: "custom",
    ...ce(t)
  });
  return r._zod.check = e, r;
}
function Wi(e, ...t) {
  for (const r of t) for (const n of Reflect.ownKeys(r)) Object.prototype.propertyIsEnumerable.call(r, n) && In(e, n, r[n]);
  return e;
}
function Td(e) {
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
function En(e, t, r, n, i) {
  const o = typeof t.unrepresentable == "function" ? t.unrepresentable({
    zodSchema: e,
    path: n.path,
    message: i
  }) : t.unrepresentable;
  if (o === "any") return !1;
  if (o === void 0 || o === "throw") throw new Error(i);
  return Object.assign(r, o), !0;
}
function pt(e, t, r = {
  path: [],
  schemaPath: []
}) {
  var n;
  const i = e._zod.def, o = t.seen.get(e);
  if (o)
    return o.count++, r.schemaPath.includes(e) && (o.cycle = r.path), o.schema;
  const s = {
    schema: {},
    count: 1,
    cycle: void 0,
    path: r.path
  };
  t.seen.set(e, s), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
  const a = e._zod.toJSONSchema?.();
  if (a) s.schema = a;
  else {
    const c = {
      ...r,
      schemaPath: [...r.schemaPath, e],
      path: r.path
    };
    if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, s.schema, c);
    else {
      const d = s.schema, p = t.processors[i.type];
      if (!p) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
      p(e, t, d, c);
    }
    const f = e._zod.parent;
    f && (s.ref || (s.ref = f), pt(f, t, c), t.seen.get(f).isParent = !0);
  }
  const l = t.metadataRegistry.get(e);
  return l && Wi(s.schema, l), t.io === "input" && Ot(e) && (delete s.schema.examples, delete s.schema.default), t.io === "input" && "_prefault" in s.schema && ((n = s.schema).default ?? (n.default = s.schema._prefault)), delete s.schema._prefault, t.seen.get(e).schema;
}
function mu(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function Id(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (e.external && e.sharedDefsExtractedFor === e.external) return;
  const n = /* @__PURE__ */ new Map();
  for (const s of e.seen.entries()) {
    const a = e.metadataRegistry.get(s[0])?.id;
    if (a) {
      const l = n.get(a);
      if (l && l !== s[0]) throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      n.set(a, s[0]);
    }
  }
  const i = (s) => {
    const a = e.target === "draft-2020-12" ? "$defs" : "definitions";
    if (e.external) {
      const d = e.external.registry.get(s[0])?.id, p = e.external.uri ?? ((m) => m);
      if (d) return { ref: p(d) };
      const h = s[1].defId ?? s[1].schema.id ?? `schema${e.counter++}`;
      return s[1].defId = h, {
        defId: h,
        ref: `${p("__shared")}#/${a}/${mu(h)}`
      };
    }
    const l = "#", c = `${l}/${a}/`;
    if (s[1] === r && !s[1].schema.id) return { ref: l };
    const f = s[1].schema.id ?? `__schema${e.counter++}`;
    return {
      defId: f,
      ref: c + mu(f)
    };
  }, o = (s) => {
    if (s[1].schema.$ref) return;
    const a = s[1], { ref: l, defId: c } = i(s);
    a.def = { ...a.schema }, c && (a.defId = c);
    const f = a.schema;
    for (const d in f) delete f[d];
    f.$ref = l;
  };
  if (e.cycles === "throw") for (const s of e.seen.entries()) {
    const a = s[1];
    if (a.cycle) throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
  }
  for (const s of e.seen.entries()) {
    const a = s[1];
    if (t === s[0]) {
      o(s);
      continue;
    }
    if (e.external) {
      const l = e.external.registry.get(s[0])?.id;
      if (t !== s[0] && l) {
        o(s);
        continue;
      }
    }
    if (e.metadataRegistry.get(s[0])?.id) {
      o(s);
      continue;
    }
    if (a.cycle) {
      o(s);
      continue;
    }
    a.count > 1 && e.reused === "ref" && o(s);
  }
  e.external && (e.sharedDefsExtractedFor = e.external);
}
function Od(e) {
  const t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  const r = [];
  for (const n of t) {
    if (!n || typeof n != "object") return;
    Od(n);
    const i = Object.keys(n);
    if (i.length !== 1 || i[0] !== "type") return;
    const o = n.type;
    for (const s of Array.isArray(o) ? o : [o]) {
      if (typeof s != "string") return;
      r.includes(s) || r.push(s);
    }
  }
  delete e.anyOf, e.type = r.length === 1 ? r[0] : r;
}
var Md = /* @__PURE__ */ new Set([
  "type",
  "properties",
  "required",
  "additionalProperties"
]), gu = ["oneOf", "anyOf"];
function wu(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function el(e) {
  const t = [];
  for (const o of e) {
    if (typeof o != "object" || o.type !== "object") return null;
    for (const s in o) if (!Md.has(s)) return null;
    t.push(o);
  }
  const r = {}, n = /* @__PURE__ */ new Set();
  for (const o of t) {
    for (const s in o.properties) {
      if (Object.prototype.hasOwnProperty.call(r, s)) continue;
      const a = [];
      for (const c of t) {
        const f = c.properties?.[s] ?? wu(c);
        f != null && (a.some((d) => JSON.stringify(d) === JSON.stringify(f)) || a.push(f));
      }
      const l = a.length === 1 ? a[0] : el(a) ?? { allOf: a };
      In(r, s, l);
    }
    for (const s of o.required ?? []) n.add(s);
  }
  const i = {
    type: "object",
    properties: r
  };
  if (n.size && (i.required = [...n]), t.every((o) => o.additionalProperties === !1)) i.additionalProperties = !1;
  else {
    const o = [];
    for (const s of t) {
      const a = wu(s);
      a && !o.some((l) => JSON.stringify(l) === JSON.stringify(a)) && o.push(a);
    }
    o.length === 1 ? i.additionalProperties = o[0] : o.length > 1 && (i.additionalProperties = { allOf: o });
  }
  return i;
}
function Sb(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (const i of Md) if (i in e) return;
  const r = t.filter((i) => gu.some((o) => Array.isArray(i[o])));
  let n = null;
  if (!r.length) n = el(t);
  else {
    const i = r[0], o = gu.find((l) => Array.isArray(i[l]));
    if (Object.keys(i).length !== 1) return;
    const s = t.filter((l) => l !== i), a = i[o].map((l) => el([...s, l]));
    if (a.some((l) => !l)) return;
    n = { [o]: a };
  }
  n && (delete e.allOf, Wi(e, n));
}
function Pd(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const n = (a) => {
    const l = e.seen.get(a);
    if (l.ref === null) return;
    const c = l.def ?? l.schema, f = { ...c }, d = l.ref;
    if (l.ref = null, d) {
      n(d);
      const h = e.seen.get(d), m = h.schema;
      if (m.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (c.allOf = c.allOf ?? [], c.allOf.push(m)) : Wi(c, m), Wi(c, f), a._zod.parent === d) for (const g in c)
        g === "$ref" || g === "allOf" || g in f || delete c[g];
      if (m.$ref && h.def) for (const g in c)
        g === "$ref" || g === "allOf" || g in h.def && JSON.stringify(c[g]) === JSON.stringify(h.def[g]) && delete c[g];
    }
    const p = a._zod.parent;
    if (p && p !== d) {
      n(p);
      const h = e.seen.get(p);
      if (h?.schema.$ref && (c.$ref = h.schema.$ref, h.def))
        for (const m in c)
          m === "$ref" || m === "allOf" || m in h.def && JSON.stringify(c[m]) === JSON.stringify(h.def[m]) && delete c[m];
    }
    e.override({
      zodSchema: a,
      jsonSchema: c,
      path: l.path ?? []
    });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (const a of [...e.seen.entries()].reverse()) n(a[0]);
    if (e.target !== "openapi-3.0") for (const a of e.seen.entries()) Od(a[1].def ?? a[1].schema);
    for (const a of e.deferred) a();
    if (e.intersections.length) {
      const a = /* @__PURE__ */ new Map();
      for (const l of e.seen.values()) for (const c of [l.schema, l.def]) {
        const f = c?.allOf;
        if (!Array.isArray(f)) continue;
        const d = a.get(f);
        d ? d.push(c) : a.set(f, [c]);
      }
      for (const l of e.intersections) for (const c of a.get(l) ?? []) Sb(c);
    }
  }
  const i = {};
  if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const a = e.external.registry.get(t)?.id;
    if (!a) throw new Error("Schema is missing an `id` property");
    i.$id = e.external.uri(a);
  }
  Wi(i, r.defId ? r.schema : r.def ?? r.schema);
  const o = e.metadataRegistry.get(t)?.id;
  o !== void 0 && i.id === o && delete i.id;
  const s = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external) for (const a of e.seen.entries()) {
    const l = a[1];
    l.def && l.defId && (l.def.id === l.defId && delete l.def.id, In(s, l.defId, l.def));
  }
  e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(s).length > 0 && (e.target === "draft-2020-12" ? i.$defs = s : i.definitions = s);
  try {
    const a = JSON.parse(JSON.stringify(i));
    return Object.defineProperty(a, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: ns(t, "input", e.processors),
          output: ns(t, "output", e.processors)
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
var xb = (e, t = {}) => (r) => {
  const n = Td({
    ...r,
    processors: t
  });
  return pt(e, n), Id(n, e), Pd(n, e);
}, ns = (e, t, r = {}) => (n) => {
  const { libraryOptions: i, target: o } = n ?? {}, s = Td({
    ...i ?? {},
    target: o,
    io: t,
    processors: r
  });
  return pt(e, s), Id(s, e), Pd(s, e);
}, vi = (e, t, r) => {
  (e[t] === void 0 || r > e[t]) && (e[t] = r);
}, mi = (e, t, r) => {
  (e[t] === void 0 || r < e[t]) && (e[t] = r);
}, _u = (e, t) => {
  vi(e, "minimum", t), mi(e, "maximum", t);
}, Nd = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, zd = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, Cd = (e, t) => {
  e.mime = e.mime ? e.mime.filter((r) => t.includes(r)) : [...t];
}, Dd = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, bu = (e, t) => vi(e, "minimum", t.minimum), yu = (e, t) => mi(e, "maximum", t.maximum), ku = (e) => (t, r) => {
  Dd(t, r.format);
  const [n, i] = e[r.format];
  vi(t, "minimum", n), mi(t, "maximum", i);
}, Ab = {
  greater_than: (e, t) => vi(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => mi(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => Nd(e, t.value),
  number_format: ku(nd),
  bigint_format: ku(Bm),
  min_length: bu,
  max_length: yu,
  length_equals: (e, t) => _u(e, t.length),
  min_size: bu,
  max_size: yu,
  size_equals: (e, t) => _u(e, t.size),
  string_format: (e, t) => {
    Dd(e, t.format), t.pattern && zd(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => Cd(e, t.mime)
};
function mr(e) {
  const t = {}, r = e._zod.def, n = e._zod.traits.has("$ZodCheck") ? [e, ...r.checks ?? []] : r.checks ?? [];
  for (const o of n) Ab[o._zod.def.check]?.(t, o._zod.def);
  const i = e._zod.bag;
  i.minimum !== void 0 && vi(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && vi(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && mi(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && mi(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && Nd(t, i.multipleOf), i.format !== void 0 && (t.format ?? (t.format = i.format), i.format.includes("int") && (t.isInt = !0)), i.mime && Cd(t, i.mime);
  for (const o of i.patterns ?? []) zd(t, o);
  return t;
}
var Eb = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
}, Tb = /* @__PURE__ */ new Map([[gd, Ug], [Ql, Zg]]), $d = (e) => Tb.get(e) ?? e, Ib = (e, t, r, n) => {
  const i = r;
  i.type = "string";
  const { minimum: o, maximum: s, format: a, patterns: l, contentEncoding: c, laxFormat: f } = mr(e);
  if (typeof o == "number" && (i.minLength = o), typeof s == "number" && (i.maxLength = s), a && (i.format = Eb[a] ?? a, i.format === "" && delete i.format, (a === "time" || f) && delete i.format), c && (i.contentEncoding = c), l && l.size > 0) {
    const d = [...l].map($d);
    d.length === 1 ? i.pattern = d[0].source : d.length > 1 && (i.allOf = [...d.map((p) => ({
      ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
      pattern: p.source
    }))]);
  }
}, Ob = (e, t, r, n) => {
  const i = r, { minimum: o, maximum: s, multipleOf: a, exclusiveMaximum: l, exclusiveMinimum: c, isInt: f } = mr(e);
  i.type = f ? "integer" : "number";
  const d = typeof c == "number" && c >= (o ?? Number.NEGATIVE_INFINITY), p = typeof l == "number" && l <= (s ?? Number.POSITIVE_INFINITY), h = t.target === "draft-04" || t.target === "openapi-3.0";
  if (d ? h ? (i.minimum = c, i.exclusiveMinimum = !0) : i.exclusiveMinimum = c : typeof o == "number" && (i.minimum = o), p ? h ? (i.maximum = l, i.exclusiveMaximum = !0) : i.exclusiveMaximum = l : typeof s == "number" && (i.maximum = s), a) {
    const m = /* @__PURE__ */ new Set();
    for (const _ of a) Number.isFinite(_) && _ !== 0 ? m.add(Math.abs(_)) : En(e, t, i, n, `A multipleOf divisor of ${_} cannot be represented in JSON Schema`);
    const [g, ...v] = m;
    g !== void 0 && (i.multipleOf = g), v.length && (i.allOf = [...i.allOf ?? [], ...v.map((_) => ({ multipleOf: _ }))]);
  }
}, Mb = (e, t, r, n) => {
  r.type = "boolean";
}, Pb = (e, t, r, n) => {
  r.not = {};
}, Nb = (e, t, r, n) => {
}, zb = (e, t, r, n) => {
  const i = e._zod.def, o = Va(i.entries);
  if (o.length === 0) {
    r.not = {};
    return;
  }
  o.every((s) => typeof s == "number") && (r.type = "number"), o.every((s) => typeof s == "string") && (r.type = "string"), r.enum = o;
}, Cb = (e, t, r, n) => {
  const i = e._zod.def;
  if (i.values.length === 0) {
    r.not = {};
    return;
  }
  const o = [];
  for (const s of i.values) if (s === void 0) {
    if (En(e, t, r, n, "Literal `undefined` cannot be represented in JSON Schema")) return;
  } else if (typeof s == "bigint") {
    if (En(e, t, r, n, "BigInt literals cannot be represented in JSON Schema")) return;
    o.push(Number(s));
  } else o.push(s);
  if (o.length !== 0)
    if (o.length === 1) {
      const s = o[0];
      r.type = s === null ? "null" : typeof s, t.target === "draft-04" || t.target === "openapi-3.0" ? r.enum = [s] : r.const = s;
    } else
      o.every((s) => typeof s == "number") && (r.type = "number"), o.every((s) => typeof s == "string") && (r.type = "string"), o.every((s) => typeof s == "boolean") && (r.type = "boolean"), o.every((s) => s === null) && (r.type = "null"), r.enum = o;
}, Db = (e, t, r, n) => {
  En(e, t, r, n, "Custom types cannot be represented in JSON Schema");
}, $b = (e, t, r, n) => {
  En(e, t, r, n, "Transforms cannot be represented in JSON Schema");
}, Lb = (e, t, r, n) => {
  const i = r, o = e._zod.def, { minimum: s, maximum: a } = mr(e);
  typeof s == "number" && (i.minItems = s), typeof a == "number" && (i.maxItems = a), i.type = "array", i.items = pt(o.element, t, {
    ...n,
    path: [...n.path, "items"]
  });
};
function is(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? is(t.out) : t.type === "catch" ? is(t.innerType) : e._zod.optin;
}
var Rb = (e, t, r, n) => {
  const i = r, o = e._zod.def, s = o.shape;
  if (Object.getOwnPropertySymbols(s).length && En(e, t, i, n, "Symbol keys cannot be represented in JSON Schema")) return;
  i.type = "object", i.properties = {};
  for (const l in s) In(i.properties, l, pt(s[l], t, {
    ...n,
    path: [
      ...n.path,
      "properties",
      l
    ]
  }));
  const a = [];
  for (const l of Object.keys(s)) {
    const c = o.shape[l];
    (t.io === "input" ? is(c) === void 0 : c._zod.optout === void 0) && a.push(l);
  }
  a.length > 0 && (i.required = a), o.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : o.catchall ? o.catchall && (i.additionalProperties = pt(o.catchall, t, {
    ...n,
    path: [...n.path, "additionalProperties"]
  })) : t.io === "output" && (i.additionalProperties = !1);
}, Fb = (e, t, r, n) => {
  const i = e._zod.def, o = i.inclusive === !1, s = i.options.map((a, l) => pt(a, t, {
    ...n,
    path: [
      ...n.path,
      o ? "oneOf" : "anyOf",
      l
    ]
  }));
  o ? r.oneOf = s : r.anyOf = s;
}, Hb = (e, t, r, n) => {
  const i = e._zod.def, o = pt(i.left, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      0
    ]
  }), s = pt(i.right, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      1
    ]
  }), a = (c) => "allOf" in c && Object.keys(c).length === 1, l = [...a(o) ? o.allOf : [o], ...a(s) ? s.allOf : [s]];
  r.allOf = l, t.intersections.push(l);
};
function tl(e, t, r) {
  if (t.$ref) {
    if (r.has(t)) return t;
    r.add(t);
    const m = e.get(t)?.def;
    if (!m) return t;
    const g = tl(e, m, r);
    return g === m ? t : g;
  }
  for (const m of ["anyOf", "oneOf"]) {
    const g = t[m];
    if (!Array.isArray(g)) continue;
    const v = g.map((_) => tl(e, _, r));
    v.some((_, S) => _ !== g[S]) && (t = {
      ...t,
      [m]: v
    });
  }
  const n = Array.isArray(t.type) ? t.type : [t.type], i = !n.includes("string") && n.some((m) => m === "number" || m === "integer"), o = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!i && !o?.some((m) => typeof m == "number")) return t;
  const { minimum: s, maximum: a, exclusiveMinimum: l, exclusiveMaximum: c, multipleOf: f, format: d, id: p, ...h } = t;
  return h.enum ? h.enum = h.enum.map((m) => typeof m == "number" ? String(m) : m) : typeof h.const == "number" && (h.const = String(h.const)), i && (h.type = "string", o || (h.pattern = (n.includes("number") ? Kl : Xg).source)), h;
}
var rl = /* @__PURE__ */ new WeakMap();
function jb(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
  const r = /* @__PURE__ */ new Map();
  for (const n of rl.get(e) ?? []) {
    const i = e.seen.get(n), o = (i?.def ?? i?.schema)?.propertyNames;
    if (!o || o === !0 || r.has(o)) continue;
    const s = tl(t, o, /* @__PURE__ */ new Set());
    s !== o && r.set(o, s);
  }
  if (r.size)
    for (const n of e.seen.values()) for (const i of [n.schema, n.def]) {
      const o = i && r.get(i.propertyNames);
      o && (i.propertyNames = o);
    }
}
var Bb = (e, t, r, n) => {
  const i = r, o = e._zod.def;
  i.type = "object";
  const s = o.keyType, a = mr(s).patterns;
  if (o.mode === "loose" && a && a.size > 0) {
    const f = pt(o.valueType, t, {
      ...n,
      path: [
        ...n.path,
        "patternProperties",
        "*"
      ]
    });
    i.patternProperties = {};
    for (const d of a) In(i.patternProperties, $d(d).source, f);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      i.propertyNames = pt(o.keyType, t, {
        ...n,
        path: [...n.path, "propertyNames"]
      });
      let f = rl.get(t);
      f || (f = [], rl.set(t, f), t.deferred.push(() => jb(t))), f.push(e);
    }
    i.additionalProperties = pt(o.valueType, t, {
      ...n,
      path: [...n.path, "additionalProperties"]
    });
  }
  const l = s._zod.values, c = t.io === "input" && is(o.valueType) !== void 0;
  if (l && !o.partial && !c) {
    const f = [...l].filter((d) => typeof d == "string" || typeof d == "number");
    f.length > 0 && (i.required = f.map(String));
  }
}, Ub = (e, t, r, n) => {
  const i = e._zod.def, o = pt(i.innerType, t, n), s = t.seen.get(e);
  t.target === "openapi-3.0" ? (s.ref = i.innerType, r.nullable = !0) : r.anyOf = [o, { type: "null" }];
}, Zb = (e, t, r, n) => {
  const i = e._zod.def;
  pt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType;
}, ec = /* @__PURE__ */ Symbol();
function Ld(e, t, r, n, i) {
  let o = !1;
  const s = JSON.stringify(e, (a, l) => typeof l != "bigint" ? l : (o = !0, null));
  return o ? (En(t, r, n, i, "BigInt defaults cannot be represented in JSON Schema"), ec) : JSON.parse(s);
}
var Wb = (e, t, r, n) => {
  const i = e._zod.def;
  pt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType;
  const s = Ld(i.defaultValue, e, t, r, n);
  s !== ec && (r.default = s);
}, Gb = (e, t, r, n) => {
  const i = e._zod.def;
  pt(i.innerType, t, n);
  const o = t.seen.get(e);
  if (o.ref = i.innerType, t.io !== "input") return;
  const s = Ld(i.defaultValue, e, t, r, n);
  s !== ec && (r._prefault = s);
}, qb = (e, t, r, n) => {
  const i = e._zod.def;
  pt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType;
  let s;
  try {
    s = i.catchValue(void 0);
  } catch {
    En(e, t, r, n, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  r.default = s;
}, Vb = (e, t, r, n) => {
  const i = e._zod.def, o = i.in._zod.traits.has("$ZodTransform"), s = t.io === "input" ? o ? i.out : i.in : i.out;
  pt(s, t, n);
  const a = t.seen.get(e);
  a.ref = s;
}, Jb = (e, t, r, n) => {
  const i = e._zod.def;
  pt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType, r.readOnly = !0;
}, Rd = (e, t, r, n) => {
  const i = e._zod.def;
  pt(i.innerType, t, n);
  const o = t.seen.get(e);
  o.ref = i.innerType;
}, Su = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function Eo(e, t, r) {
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
var Kb = (e, t) => {
  ug.init(e, t), e.name = "ZodError";
  const r = Object.getPrototypeOf(e);
  Su.has(r) || (Su.add(r), Eo(r, "format", (n) => (i) => hg(n, i)), Eo(r, "flatten", (n) => (i) => dg(n, i)), Eo(r, "addIssue", (n) => (i) => {
    n.issues.push(i), n.message = JSON.stringify(n.issues, Ja, 2);
  }), Eo(r, "addIssues", (n) => (i) => {
    n.issues.push(...i), n.message = JSON.stringify(n.issues, Ja, 2);
  }), Object.defineProperty(r, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, nr = /* @__PURE__ */ H("ZodError", Kb, void 0, { Parent: Error }), Yb = /* @__PURE__ */ Gl(nr), Xb = /* @__PURE__ */ ql(nr), Qb = /* @__PURE__ */ Vl(nr), ey = /* @__PURE__ */ Jl(nr), ty = /* @__PURE__ */ _g(nr), ry = /* @__PURE__ */ bg(nr), ny = /* @__PURE__ */ yg(nr), iy = /* @__PURE__ */ kg(nr), oy = /* @__PURE__ */ Sg(nr), sy = /* @__PURE__ */ xg(nr), ay = /* @__PURE__ */ Ag(nr), ly = /* @__PURE__ */ Eg(nr);
function cy() {
  br.localeError || Fr(T_());
}
function As() {
  br.memoizer || Fr({ memoizer: x_() });
}
var et = /* @__PURE__ */ H("ZodType", (e, t) => (cy(), Qe.init(e, t), e.def = t, e.type = t.type, e), {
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
    return On(this, e, t);
  },
  brand() {
    return this;
  },
  register(e, t) {
    return e.add(this, t), this;
  },
  refine(e, t) {
    return this.check(s0(e, t));
  },
  superRefine(e, t) {
    return this.check(a0(e, t));
  },
  overwrite(e) {
    return this.check(/* @__PURE__ */ ki(e));
  },
  optional() {
    return Eu(this);
  },
  exactOptional() {
    return qy(this);
  },
  nullable() {
    return Tu(this);
  },
  nullish() {
    return Eu(Tu(this));
  },
  nonoptional(e) {
    return Qy(this, e);
  },
  array() {
    return Kt(this);
  },
  or(e) {
    return jy([this, e]);
  },
  and(e) {
    return Uy(this, e);
  },
  transform(e) {
    return Iu(this, Gy(e));
  },
  default(e) {
    return Ky(this, e);
  },
  prefault(e) {
    return Xy(this, e);
  },
  catch(e) {
    return t0(this, e);
  },
  pipe(e) {
    return Iu(this, e);
  },
  readonly() {
    return i0(this);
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
    return od(this, "~standard", {
      ...hd(this),
      jsonSchema: {
        input: ns(this, "input"),
        output: ns(this, "output")
      }
    });
  },
  set "~standard"(e) {
    An(this, "~standard", e);
  },
  parse: function e(t, r) {
    return Yb(this, t, r, { callee: e });
  },
  parseAsync: async function e(t, r) {
    return await Xb(this, t, r, { callee: e });
  },
  safeParse(e, t) {
    return Qb(this, e, t);
  },
  async safeParseAsync(e, t) {
    return ey(this, e, t);
  },
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(e) {
    An(this, "spa", e);
  },
  validate(e, t) {
    return mg(this, e, t);
  },
  validateAsync(e, t) {
    return wg(this, e, t);
  },
  encode: function e(t, r) {
    return ty(this, t, r, { callee: e });
  },
  decode: function e(t, r) {
    return ry(this, t, r, { callee: e });
  },
  encodeAsync: async function e(t, r) {
    return await ny(this, t, r, { callee: e });
  },
  decodeAsync: async function e(t, r) {
    return await iy(this, t, r, { callee: e });
  },
  safeEncode(e, t) {
    return oy(this, e, t);
  },
  safeDecode(e, t) {
    return sy(this, e, t);
  },
  async safeEncodeAsync(e, t) {
    return ay(this, e, t);
  },
  async safeDecodeAsync(e, t) {
    return ly(this, e, t);
  },
  toJSONSchema(e) {
    return xb(this, {})(e);
  },
  get description() {
    return $i.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
}), Fd = /* @__PURE__ */ H("_ZodString", (e, t) => {
  Xl.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ib(e, r, n, i);
}, /* @__PURE__ */ sd({
  format: (e) => mr(e).format ?? null,
  minLength: (e) => mr(e).minimum ?? null,
  maxLength: (e) => mr(e).maximum ?? null
}, {
  regex(...e) {
    return this.check(/* @__PURE__ */ lb(...e));
  },
  includes(...e) {
    return this.check(/* @__PURE__ */ fb(...e));
  },
  startsWith(...e) {
    return this.check(/* @__PURE__ */ db(...e));
  },
  endsWith(...e) {
    return this.check(/* @__PURE__ */ hb(...e));
  },
  min(...e) {
    return this.check(/* @__PURE__ */ rs(...e));
  },
  max(...e) {
    return this.check(/* @__PURE__ */ Ad(...e));
  },
  length(...e) {
    return this.check(/* @__PURE__ */ Ed(...e));
  },
  nonempty(...e) {
    return this.check(/* @__PURE__ */ rs(1, ...e));
  },
  lowercase(e) {
    return this.check(/* @__PURE__ */ cb(e));
  },
  uppercase(e) {
    return this.check(/* @__PURE__ */ ub(e));
  },
  trim() {
    return this.check(/* @__PURE__ */ vb());
  },
  normalize(...e) {
    return this.check(/* @__PURE__ */ pb(...e));
  },
  toLowerCase() {
    return this.check(/* @__PURE__ */ mb());
  },
  toUpperCase() {
    return this.check(/* @__PURE__ */ gb());
  },
  slugify() {
    return this.check(/* @__PURE__ */ wb());
  }
})), uy = /* @__PURE__ */ H("ZodString", (e, t) => {
  Xl.init(e, t), Fd.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ P_(vy, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ L_(gy, e));
  },
  jwt(e) {
    return this.check(/* @__PURE__ */ X_(Ny, e));
  },
  emoji(e) {
    return this.check(/* @__PURE__ */ R_(wy, e));
  },
  guid(e) {
    return this.check(/* @__PURE__ */ N_(my, e));
  },
  uuid(e) {
    return this.check(/* @__PURE__ */ z_(To, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ C_(To, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ D_(To, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ $_(To, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ F_(_y, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ H_(by, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ j_(yy, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ B_(ky, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ J_(Oy, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ K_(My, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ U_(Sy, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ Z_(xy, e));
  },
  ipv4(e) {
    return this.check(/* @__PURE__ */ W_(Ay, e));
  },
  ipv6(e) {
    return this.check(/* @__PURE__ */ G_(Ey, e));
  },
  cidrv4(e) {
    return this.check(/* @__PURE__ */ q_(Ty, e));
  },
  cidrv6(e) {
    return this.check(/* @__PURE__ */ V_(Iy, e));
  },
  e164(e) {
    return this.check(/* @__PURE__ */ Y_(Py, e));
  },
  datetime(e) {
    return this.check(/* @__PURE__ */ Q_(fy, e));
  },
  date(e) {
    return this.check(/* @__PURE__ */ eb(dy, e));
  },
  time(e) {
    return this.check(/* @__PURE__ */ tb(hy, e));
  },
  duration(e) {
    return this.check(/* @__PURE__ */ rb(py, e));
  }
});
function Ie(e) {
  return /* @__PURE__ */ M_(uy, e);
}
var tt = /* @__PURE__ */ H("ZodStringFormat", (e, t) => {
  Ke.init(e, t), Fd.init(e, t);
}), fy = /* @__PURE__ */ H("ZodISODateTime", (e, t) => {
  zw.init(e, t), tt.init(e, t);
}), dy = /* @__PURE__ */ H("ZodISODate", (e, t) => {
  Cw.init(e, t), tt.init(e, t);
}), hy = /* @__PURE__ */ H("ZodISOTime", (e, t) => {
  Dw.init(e, t), tt.init(e, t);
}), py = /* @__PURE__ */ H("ZodISODuration", (e, t) => {
  $w.init(e, t), tt.init(e, t);
}), vy = /* @__PURE__ */ H("ZodEmail", (e, t) => {
  _w.init(e, t), tt.init(e, t);
}), my = /* @__PURE__ */ H("ZodGUID", (e, t) => {
  gw.init(e, t), tt.init(e, t);
}), To = /* @__PURE__ */ H("ZodUUID", (e, t) => {
  ww.init(e, t), tt.init(e, t);
}), gy = /* @__PURE__ */ H("ZodURL", (e, t) => {
  Aw.init(e, t), tt.init(e, t);
}), wy = /* @__PURE__ */ H("ZodEmoji", (e, t) => {
  Ew.init(e, t), tt.init(e, t);
}), _y = /* @__PURE__ */ H("ZodNanoID", (e, t) => {
  Tw.init(e, t), tt.init(e, t);
}), by = /* @__PURE__ */ H("ZodCUID", (e, t) => {
  Iw.init(e, t), tt.init(e, t);
}), yy = /* @__PURE__ */ H("ZodCUID2", (e, t) => {
  Ow.init(e, t), tt.init(e, t);
}), ky = /* @__PURE__ */ H("ZodULID", (e, t) => {
  Mw.init(e, t), tt.init(e, t);
}), Sy = /* @__PURE__ */ H("ZodXID", (e, t) => {
  Pw.init(e, t), tt.init(e, t);
}), xy = /* @__PURE__ */ H("ZodKSUID", (e, t) => {
  Nw.init(e, t), tt.init(e, t);
}), Ay = /* @__PURE__ */ H("ZodIPv4", (e, t) => {
  Lw.init(e, t), tt.init(e, t);
}), Ey = /* @__PURE__ */ H("ZodIPv6", (e, t) => {
  Fw.init(e, t), tt.init(e, t);
}), Ty = /* @__PURE__ */ H("ZodCIDRv4", (e, t) => {
  Hw.init(e, t), tt.init(e, t);
}), Iy = /* @__PURE__ */ H("ZodCIDRv6", (e, t) => {
  Bw.init(e, t), tt.init(e, t);
}), Oy = /* @__PURE__ */ H("ZodBase64", (e, t) => {
  Uw.init(e, t), tt.init(e, t);
}), My = /* @__PURE__ */ H("ZodBase64URL", (e, t) => {
  Ww.init(e, t), tt.init(e, t);
}), Py = /* @__PURE__ */ H("ZodE164", (e, t) => {
  Gw.init(e, t), tt.init(e, t);
}), Ny = /* @__PURE__ */ H("ZodJWT", (e, t) => {
  Vw.init(e, t), tt.init(e, t);
}), Hd = /* @__PURE__ */ H("ZodNumber", (e, t) => {
  wd.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ob(e, r, n, i), e.isFinite = !0;
}, /* @__PURE__ */ sd({
  minValue: (e) => {
    const { minimum: t, exclusiveMinimum: r } = mr(e);
    return Math.max(t ?? Number.NEGATIVE_INFINITY, r ?? Number.NEGATIVE_INFINITY);
  },
  maxValue: (e) => {
    const { maximum: t, exclusiveMaximum: r } = mr(e);
    return Math.min(t ?? Number.POSITIVE_INFINITY, r ?? Number.POSITIVE_INFINITY);
  },
  isInt: (e) => {
    const { isInt: t, multipleOf: r } = mr(e);
    return !!t || !!r?.some(Number.isSafeInteger);
  },
  format: (e) => mr(e).format ?? null
}, {
  gt(e, t) {
    return this.check(/* @__PURE__ */ pu(e, t));
  },
  gte(e, t) {
    return this.check(/* @__PURE__ */ ya(e, t));
  },
  min(e, t) {
    return this.check(/* @__PURE__ */ ya(e, t));
  },
  lt(e, t) {
    return this.check(/* @__PURE__ */ hu(e, t));
  },
  lte(e, t) {
    return this.check(/* @__PURE__ */ ba(e, t));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ ba(e, t));
  },
  int(e) {
    return this.check(xu(e));
  },
  safe(e) {
    return this.check(xu(e));
  },
  positive(e) {
    return this.check(/* @__PURE__ */ pu(0, e));
  },
  nonnegative(e) {
    return this.check(/* @__PURE__ */ ya(0, e));
  },
  negative(e) {
    return this.check(/* @__PURE__ */ hu(0, e));
  },
  nonpositive(e) {
    return this.check(/* @__PURE__ */ ba(0, e));
  },
  multipleOf(e, t) {
    return this.check(/* @__PURE__ */ vu(e, t));
  },
  step(e, t) {
    return this.check(/* @__PURE__ */ vu(e, t));
  },
  finite() {
    return this;
  }
}));
function fn(e) {
  return /* @__PURE__ */ nb(Hd, e);
}
var zy = /* @__PURE__ */ H("ZodNumberFormat", (e, t) => {
  Jw.init(e, t), Hd.init(e, t);
});
function xu(e) {
  return /* @__PURE__ */ ib(zy, e);
}
var Cy = /* @__PURE__ */ H("ZodBoolean", (e, t) => {
  Kw.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Mb(e, r, n, i);
});
function Mr(e) {
  return /* @__PURE__ */ ob(Cy, e);
}
var Dy = /* @__PURE__ */ H("ZodUnknown", (e, t) => {
  Yw.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Nb(e, r, n, i);
});
function os() {
  return /* @__PURE__ */ sb(Dy);
}
var $y = /* @__PURE__ */ H("ZodNever", (e, t) => {
  Xw.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Pb(e, r, n, i);
});
function Ly(e) {
  return /* @__PURE__ */ ab($y, e);
}
var Ry = /* @__PURE__ */ H("ZodArray", (e, t) => {
  As(), t_.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Lb(e, r, n, i), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ rs(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ rs(1, e));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ Ad(e, t));
  },
  length(e, t) {
    return this.check(/* @__PURE__ */ Ed(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function Kt(e, t) {
  return /* @__PURE__ */ _b(Ry, e, t);
}
var Fy = /* @__PURE__ */ H("ZodObject", (e, t) => {
  As(), i_.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Rb(e, r, n, i), rg(e, "shape", (r) => r._zod.def.shape, !1);
}, {
  keyof() {
    return ss(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(Zt(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(Zt(this._zod.def, { catchall: os() }));
  },
  loose() {
    return this.clone(Zt(this._zod.def, { catchall: os() }));
  },
  strict() {
    return this.clone(Zt(this._zod.def, { catchall: Ly() }));
  },
  strip() {
    return this.clone(Zt(this._zod.def, { catchall: void 0 }));
  },
  extend(e) {
    return Wm(this, e);
  },
  safeExtend(e) {
    return Gm(this, e);
  },
  merge(e) {
    return qm(this, e);
  },
  pick(e) {
    return Um(this, e);
  },
  omit(e) {
    return Zm(this, e);
  },
  partial(...e) {
    return Jc(jd, this, e[0]);
  },
  exactPartial(...e) {
    return Jc(Bd, this, e[0], "exactPartial");
  },
  required(...e) {
    return Vm(Ud, this, e[0]);
  }
});
function bt(e, t) {
  const r = {
    type: "object",
    shape: e ?? {},
    ...ce(t)
  };
  return new Fy(r);
}
var Hy = /* @__PURE__ */ H("ZodUnion", (e, t) => {
  o_.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Fb(e, r, n, i), e.options = t.options;
});
function jy(e, t) {
  return new Hy({
    type: "union",
    options: e,
    ...ce(t)
  });
}
var By = /* @__PURE__ */ H("ZodIntersection", (e, t) => {
  s_.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Hb(e, r, n, i);
});
function Uy(e, t) {
  return new By({
    type: "intersection",
    left: e,
    right: t
  });
}
var Au = /* @__PURE__ */ H("ZodRecord", (e, t) => {
  As(), a_.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Bb(e, r, n, i), e.keyType = t.keyType, e.valueType = t.valueType;
});
function Es(e, t, r) {
  return !t || !t._zod ? new Au({
    type: "record",
    keyType: Ie(),
    valueType: e,
    ...ce(t)
  }) : new Au({
    type: "record",
    keyType: e,
    valueType: t,
    ...ce(r)
  });
}
var nl = /* @__PURE__ */ H("ZodEnum", (e, t) => {
  l_.init(e, t), et.init(e, t), e._zod.processJSONSchema = (n, i, o) => zb(e, n, i, o), e.enum = t.entries, e.options = [...e._zod.values];
  const r = new Set(Object.keys(t.entries));
  e.extract = (n, i) => {
    const o = {};
    for (const s of n) if (r.has(s)) o[s] = t.entries[s];
    else throw new Error(`Key ${s} not found in enum`);
    return new nl({
      ...t,
      checks: [],
      ...ce(i),
      entries: o
    });
  }, e.exclude = (n, i) => {
    const o = { ...t.entries };
    for (const s of n) if (r.has(s)) delete o[s];
    else throw new Error(`Key ${s} not found in enum`);
    return new nl({
      ...t,
      checks: [],
      ...ce(i),
      entries: o
    });
  };
});
function ss(e, t) {
  const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
  return new nl({
    type: "enum",
    entries: r,
    ...ce(t)
  });
}
var Zy = /* @__PURE__ */ H("ZodLiteral", (e, t) => {
  c_.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Cb(e, r, n, i), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
    if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
    return t.values[0];
  } });
});
function il(e, t) {
  return new Zy({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...ce(t)
  });
}
var Wy = /* @__PURE__ */ H("ZodTransform", (e, t) => {
  As(), u_.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => $b(e, r, n, i), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new ad(e.constructor.name);
    r.addIssue = (o) => {
      if (typeof o == "string") r.issues.push(io(o, r.value, t));
      else {
        const s = o;
        s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = r.value), s.inst ?? (s.inst = e), r.issues.push(io(s));
      }
    };
    const i = t.transform(r.value, r);
    return i instanceof Promise ? i.then((o) => (r.value = o, r)) : (r.value = i, r);
  };
});
function Gy(e) {
  return new Wy({
    type: "transform",
    transform: e
  });
}
var jd = /* @__PURE__ */ H("ZodOptional", (e, t) => {
  yd.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Rd(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Eu(e) {
  return new jd({
    type: "optional",
    innerType: e
  });
}
var Bd = /* @__PURE__ */ H("ZodExactOptional", (e, t) => {
  f_.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Rd(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function qy(e) {
  return new Bd({
    type: "optional",
    innerType: e
  });
}
var Vy = /* @__PURE__ */ H("ZodNullable", (e, t) => {
  d_.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ub(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Tu(e) {
  return new Vy({
    type: "nullable",
    innerType: e
  });
}
var Jy = /* @__PURE__ */ H("ZodDefault", (e, t) => {
  h_.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Wb(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Ky(e, t) {
  return new Jy({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : td(t);
    }
  });
}
var Yy = /* @__PURE__ */ H("ZodPrefault", (e, t) => {
  p_.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Gb(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Xy(e, t) {
  return new Yy({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : td(t);
    }
  });
}
var Ud = /* @__PURE__ */ H("ZodNonOptional", (e, t) => {
  v_.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Zb(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Qy(e, t) {
  return new Ud({
    type: "nonoptional",
    innerType: e,
    ...ce(t)
  });
}
var e0 = /* @__PURE__ */ H("ZodCatch", (e, t) => {
  m_.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => qb(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function t0(e, t) {
  return new e0({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : ig(t)
  });
}
var r0 = /* @__PURE__ */ H("ZodPipe", (e, t) => {
  g_.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Vb(e, r, n, i), e.in = t.in, e.out = t.out;
});
function Iu(e, t) {
  return new r0({
    type: "pipe",
    in: e,
    out: t
  });
}
var n0 = /* @__PURE__ */ H("ZodReadonly", (e, t) => {
  w_.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Jb(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function i0(e) {
  return new n0({
    type: "readonly",
    innerType: e
  });
}
var o0 = /* @__PURE__ */ H("ZodCustom", (e, t) => {
  __.init(e, t), et.init(e, t), e._zod.processJSONSchema = (r, n, i) => Db(e, r, n, i);
});
function s0(e, t = {}) {
  return /* @__PURE__ */ bb(o0, e, t);
}
function a0(e, t) {
  return /* @__PURE__ */ yb(e, t);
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
function ol(e) {
  return c0.find((t) => t.id === e) || null;
}
function Zd(e) {
  if (!e || e.length > 1024 || e.startsWith("/") || e.endsWith("/") || /[\u0000-\u001f\u007f\\]/.test(e) || /^[A-Za-z]:/.test(e)) return !1;
  for (const t of e.split("/"))
    if (!t || t === "." || t === ".." || new TextEncoder().encode(t).length > 255) return !1;
  return !0;
}
var Gr = Ie().refine((e) => Zd(e), { message: "Path must be a safe relative package path." }).refine((e) => e.startsWith("app/"), { message: "Application paths must be under app/." }), Wd = bt({
  html: Gr.optional(),
  module: Gr.optional(),
  worker: Gr.optional(),
  variant: Es(Ie().min(1).max(64), bt({
    html: Gr.optional(),
    module: Gr.optional()
  })).optional()
}).refine((e) => !!(e.html || e.module || e.worker || e.variant && Object.keys(e.variant).length), { message: "Entry must define html, module, worker or at least one variant." }), d0 = bt({
  format: il("hmng"),
  formatVersion: fn().int().min(1),
  id: Ie().regex(/^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/, "Invalid application id.").min(3).max(128),
  name: Ie().min(1).max(60),
  version: Ie().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, "Invalid semantic version."),
  description: Ie().max(200).optional(),
  author: Ie().max(80).optional(),
  license: Ie().max(40).optional(),
  homepage: Ie().url().optional(),
  icon: Gr.optional(),
  category: ss(u0).optional(),
  createdAt: Ie().optional(),
  entry: Wd,
  runtimes: Kt(Ie().min(1).max(48)).min(1),
  requiredRuntimes: Kt(Ie().min(1).max(48)).optional(),
  window: bt({
    width: fn().int().min(160).max(8192).optional(),
    height: fn().int().min(160).max(8192).optional(),
    minWidth: fn().int().min(120).max(8192).optional(),
    minHeight: fn().int().min(120).max(8192).optional(),
    resizable: Mr().optional()
  }).optional(),
  permissions: Kt(ss(l0)).default([]),
  network: bt({ allowedHosts: Kt(Ie().min(1).max(253)).max(64).optional() }).optional(),
  capabilities: bt({ wasm: bt({
    gc: Mr().optional(),
    simd: Mr().optional(),
    threads: Mr().optional(),
    exceptions: Mr().optional(),
    componentModel: Mr().optional()
  }).optional() }).optional(),
  compatibility: bt({ minRuntime: Ie().optional() }).optional(),
  imports: Es(Ie().min(1).max(120), Ie().min(1).max(120)).optional(),
  dependencies: Kt(bt({
    name: Ie().min(1).max(120),
    version: Ie().max(60).optional(),
    shared: Mr().optional(),
    bundled: Mr().optional()
  })).optional(),
  source: bt({
    languages: Kt(Ie()).optional(),
    adapters: Kt(Ie()).optional()
  }).optional(),
  build: bt({
    compiler: Ie().optional(),
    compilerVersion: Ie().optional(),
    builtAt: Ie().optional()
  }).optional(),
  signature: bt({ path: Gr.or(il("META-INF/signature.json")).optional() }).optional(),
  update: bt({
    feed: Ie().optional(),
    channel: Ie().optional()
  }).optional()
}).catchall(os()), h0 = bt({
  id: Ie().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/, "Invalid module id."),
  type: ss(f0),
  path: Gr,
  language: Ie().max(40).optional(),
  entry: Mr().optional(),
  dependencies: Kt(Ie().min(1).max(120)).optional(),
  features: Es(Ie(), Mr()).optional(),
  integrity: Ie().regex(/^sha256-[0-9a-f]{64}$/).optional()
}).catchall(os()), p0 = bt({
  path: Gr,
  mediaType: Ie().min(1).max(120),
  size: fn().int().min(0).optional()
}), v0 = bt({
  format: fn().int().min(1),
  entry: Wd,
  modules: Kt(h0).default([]),
  assets: Kt(p0).default([]),
  packages: Kt(Ie().min(1)).default([])
}), m0 = bt({
  algorithm: il("sha256"),
  files: Es(Ie(), bt({
    size: fn().int().min(0),
    sha256: Ie().regex(/^[0-9a-f]{64}$/)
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
  return Ro(r.entry).length || n.push("entry: no entry path found."), r.icon && !r.icon.startsWith("app/") && n.push("icon: must be under app/."), r.signature?.path && !r.signature.path.startsWith("META-INF/") && n.push("signature.path: must be under META-INF/."), {
    ok: n.length === 0,
    manifest: n.length ? void 0 : r,
    errors: n
  };
}
function Ro(e) {
  const t = [];
  if (e.html && t.push(e.html), e.module && t.push(e.module), e.worker && t.push(e.worker), e.variant) for (const r of Object.values(e.variant))
    r.html && t.push(r.html), r.module && t.push(r.module);
  return Array.from(new Set(t));
}
function Ts(e) {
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
  const r = Ts(t);
  return /^(text\/|application\/(json|xml|javascript))/.test(r) || r === "image/svg+xml";
}
var _0 = new TextEncoder(), b0 = new TextDecoder("utf-8", { fatal: !1 });
function Ou(e) {
  return _0.encode(e);
}
function pr(e) {
  return b0.decode(e);
}
function y0(e) {
  let t = "";
  for (let r = 0; r < e.length; r++) t += e[r].toString(16).padStart(2, "0");
  return t;
}
function oo(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode.apply(null, Array.from(e.subarray(n, n + 32768)));
  return btoa(t);
}
function as(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++) r[n] = t.charCodeAt(n);
  return r;
}
var k2 = (() => {
  const e = /* @__PURE__ */ new Uint32Array(256);
  for (let t = 0; t < 256; t++) {
    let r = t;
    for (let n = 0; n < 8; n++) r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
    e[t] = r >>> 0;
  }
  return e;
})();
async function Mu(e) {
  const t = globalThis.crypto?.subtle;
  if (!t) throw new q("HMNG_INTEGRITY", "SHA-256 is not available in this environment.");
  const r = new Uint8Array(e.byteLength);
  r.set(e);
  const n = await t.digest("SHA-256", r.buffer);
  return y0(new Uint8Array(n));
}
function k0(e, t = "path") {
  if (!Zd(e)) throw new q("HMNG_UNSAFE_PATH", `Unsafe ${t}: "${e}".`);
}
function Pu(e) {
  const t = [];
  for (const r of e.replace(/\\/g, "/").split("/"))
    if (!(!r || r === "."))
      if (r === "..") {
        if (!t.length) return "";
        t.pop();
      } else t.push(r);
  return t.join("/");
}
function Gd(e, t) {
  if (t.startsWith("/")) return Pu("app/" + t.replace(/^\/+/, ""));
  const r = e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "";
  return Pu(r ? `${r}/${t}` : t);
}
function Nu(e) {
  return String(e).replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
function S0(e, t) {
  const r = (o) => {
    const [s] = String(o).split(/[+-]/);
    return s.split(".").map((a) => Number.parseInt(a, 10) || 0);
  }, n = r(e), i = r(t);
  for (let o = 0; o < 3; o++) {
    const s = (n[o] || 0) - (i[o] || 0);
    if (s !== 0) return s > 0 ? 1 : -1;
  }
  return 0;
}
var Wt = Uint8Array, oi = Uint16Array, x0 = Int32Array, qd = new Wt([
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
]), Vd = new Wt([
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
]), A0 = new Wt([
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
]), Jd = function(e, t) {
  for (var r = new oi(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
  for (var i = new x0(r[30]), n = 1; n < 30; ++n) for (var o = r[n]; o < r[n + 1]; ++o) i[o] = o - r[n] << 5 | n;
  return {
    b: r,
    r: i
  };
}, Kd = Jd(qd, 2), Yd = Kd.b, E0 = Kd.r;
Yd[28] = 258, E0[258] = 28;
var Xd = Jd(Vd, 0), T0 = Xd.b, S2 = Xd.r, sl = new oi(32768);
for (var Ue = 0; Ue < 32768; ++Ue) {
  var sn = (Ue & 43690) >> 1 | (Ue & 21845) << 1;
  sn = (sn & 52428) >> 2 | (sn & 13107) << 2, sn = (sn & 61680) >> 4 | (sn & 3855) << 4, sl[Ue] = ((sn & 65280) >> 8 | (sn & 255) << 8) >> 1;
}
var Gi = (function(e, t, r) {
  for (var n = e.length, i = 0, o = new oi(t); i < n; ++i) e[i] && ++o[e[i] - 1];
  var s = new oi(t);
  for (i = 1; i < t; ++i) s[i] = s[i - 1] + o[i - 1] << 1;
  var a;
  if (r) {
    a = new oi(1 << t);
    var l = 15 - t;
    for (i = 0; i < n; ++i) if (e[i])
      for (var c = i << 4 | e[i], f = t - e[i], d = s[e[i] - 1]++ << f, p = d | (1 << f) - 1; d <= p; ++d) a[sl[d] >> l] = c;
  } else
    for (a = new oi(n), i = 0; i < n; ++i) e[i] && (a[i] = sl[s[e[i] - 1]++] >> 15 - e[i]);
  return a;
}), uo = new Wt(288);
for (var Ue = 0; Ue < 144; ++Ue) uo[Ue] = 8;
for (var Ue = 144; Ue < 256; ++Ue) uo[Ue] = 9;
for (var Ue = 256; Ue < 280; ++Ue) uo[Ue] = 7;
for (var Ue = 280; Ue < 288; ++Ue) uo[Ue] = 8;
var Qd = new Wt(32);
for (var Ue = 0; Ue < 32; ++Ue) Qd[Ue] = 5;
var I0 = /* @__PURE__ */ Gi(uo, 9, 1), O0 = /* @__PURE__ */ Gi(Qd, 5, 1), ka = function(e) {
  for (var t = e[0], r = 1; r < e.length; ++r) e[r] > t && (t = e[r]);
  return t;
}, ur = function(e, t, r) {
  var n = t / 8 | 0;
  return (e[n] | e[n + 1] << 8) >> (t & 7) & r;
}, Sa = function(e, t) {
  var r = t / 8 | 0;
  return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (t & 7);
}, M0 = function(e) {
  return (e + 7) / 8 | 0;
}, tc = function(e, t, r) {
  return (t == null || t < 0) && (t = 0), (r == null || r > e.length) && (r = e.length), new Wt(e.subarray(t, r));
}, P0 = [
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
], Bt = function(e, t, r) {
  var n = new Error(t || P0[e]);
  if (n.code = e, Error.captureStackTrace && Error.captureStackTrace(n, Bt), !r) throw n;
  return n;
}, N0 = function(e, t, r, n) {
  var i = e.length, o = n ? n.length : 0, s = i * 8, a = !r, l = t.i, c = a || l != 2, f = t.f || 0, d = t.p || 0, p = t.b || 0, h = t.l, m = t.d, g = t.m, v = t.n;
  if (!i || f && !h) return a ? new Wt(0) : r.subarray(0, t.b || 0);
  a && (r = new Wt(i * 3));
  var _ = function(Le) {
    var Ne = r.length;
    if (Le > Ne) {
      var Ze = new Wt(Math.max(Ne * 2, Le));
      Ze.set(r), r = Ze;
    }
  };
  do {
    if (!h) {
      f = ur(e, d, 1);
      var S = ur(e, d + 1, 3);
      if (d += 3, S)
        if (S == 1) h = I0, m = O0, g = 9, v = 5;
        else if (S == 2) {
          var I = ur(e, d, 31) + 257, T = ur(e, d + 10, 15) + 4, D = I + ur(e, d + 5, 31) + 1;
          d += 14;
          for (var z = new Wt(D), R = new Wt(19), B = 0; B < T; ++B) R[A0[B]] = ur(e, d + B * 3, 7);
          d += T * 3;
          for (var ie = ka(R), K = (1 << ie) - 1, P = Gi(R, ie, 1), B = 0; B < D; ) {
            var ee = P[ur(e, d, K)];
            d += ee & 15;
            var b = ee >> 4;
            if (b < 16) z[B++] = b;
            else {
              var re = 0, ue = 0;
              for (b == 16 ? (ue = 3 + ur(e, d, 3), d += 2, re = z[B - 1]) : b == 17 ? (ue = 3 + ur(e, d, 7), d += 3) : b == 18 && (ue = 11 + ur(e, d, 127), d += 7); ue--; ) z[B++] = re;
            }
          }
          var Se = z.subarray(0, I), X = z.subarray(I);
          g = ka(Se), v = ka(X), h = Gi(Se, g, 1), m = Gi(X, v, 1);
        } else Bt(1);
      else {
        var b = M0(d) + 4, k = e[b - 4] | e[b - 3] << 8, y = b + k;
        if (y > i) {
          l && Bt(0);
          break;
        }
        c && _(p + k), r.set(e.subarray(b, Math.min(y, b + r.length - p)), p), t.b = p += k, t.p = d = y * 8, t.f = f;
        continue;
      }
      if (d > s) {
        l && Bt(0);
        break;
      }
    }
    c && _(p + 131072);
    for (var J = (1 << g) - 1, pe = (1 << v) - 1, ve = d; ; ve = d) {
      var re = h[Sa(e, d) & J], he = re >> 4;
      if (d += re & 15, d > s) {
        l && Bt(0);
        break;
      }
      if (re || Bt(2), he < 256) r[p++] = he;
      else if (he == 256) {
        ve = d, h = null;
        break;
      } else {
        var Me = he - 254;
        if (he > 264) {
          var B = he - 257, oe = qd[B];
          Me = ur(e, d, (1 << oe) - 1) + Yd[B], d += oe;
        }
        var me = m[Sa(e, d) & pe], Ae = me >> 4;
        me || Bt(3), d += me & 15;
        var X = T0[Ae];
        if (Ae > 3) {
          var oe = Vd[Ae];
          X += Sa(e, d) & (1 << oe) - 1, d += oe;
        }
        if (d > s) {
          l && Bt(0);
          break;
        }
        c && _(p + 131072);
        var Fe = p + Me;
        if (p < X) {
          var ae = o - X, ge = Math.min(X, Fe);
          for (ae + p < 0 && Bt(3); p < ge; ++p) r[p] = n[ae + p];
        }
        for (; p < Fe; ++p) r[p] = r[p - X];
      }
    }
    t.l = h, t.p = ve, t.b = p, t.f = f, h && (f = 1, t.m = g, t.d = m, t.n = v);
  } while (!f && (c || p < r.length));
  return p != r.length && a ? tc(r, 0, p) : r.subarray(0, p);
}, z0 = /* @__PURE__ */ new Wt(0), zr = function(e, t) {
  return e[t] | e[t + 1] << 8;
}, Xt = function(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, qi = function(e, t) {
  return Xt(e, t) + Xt(e, t + 4) * 4294967296;
};
function C0(e, t) {
  return N0(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var al = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), D0 = 0;
try {
  al.decode(z0, { stream: !0 }), D0 = 1;
} catch {
}
var $0 = function(e) {
  for (var t = "", r = 0; ; ) {
    var n = e[r++], i = (n > 127) + (n > 223) + (n > 239);
    if (r + i > e.length) return {
      s: t,
      r: tc(e, r - 1)
    };
    i ? i == 3 ? (n = ((n & 15) << 18 | (e[r++] & 63) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) - 65536, t += String.fromCharCode(55296 | n >> 10, 56320 | n & 1023)) : i & 1 ? t += String.fromCharCode((n & 31) << 6 | e[r++] & 63) : t += String.fromCharCode((n & 15) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) : t += String.fromCharCode(n);
  }
};
function zu(e, t) {
  if (t) {
    for (var r = "", n = 0; n < e.length; n += 16384) r += String.fromCharCode.apply(null, e.subarray(n, n + 16384));
    return r;
  } else {
    if (al) return al.decode(e);
    var i = $0(e), o = i.s, r = i.r;
    return r.length && Bt(8), o;
  }
}
var L0 = function(e, t) {
  return t + 30 + zr(e, t + 26) + zr(e, t + 28);
}, R0 = function(e, t, r) {
  return t ? zu(e) : r ? r(e) : zu(e, !0);
}, F0 = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
}, H0 = function(e, t, r) {
  var n = zr(e, t + 28), i = zr(e, t + 30), o = R0(e.subarray(t + 46, t + 46 + n), zr(e, t + 8) & 2048, r), s = t + 46 + n, a = j0(e, s, i, Xt(e, t + 20), Xt(e, t + 24), Xt(e, t + 42)), l = a[0], c = a[1], f = a[2];
  return [
    zr(e, t + 10),
    F0(Xt(e, t + 12)),
    l,
    c,
    o,
    s + i + zr(e, t + 32),
    Xt(e, t + 38),
    f
  ];
}, j0 = function(e, t, r, n, i, o) {
  var s = n == 4294967295, a = i == 4294967295, l = o == 4294967295, c = t + r;
  if (s + a + l) {
    for (; t + 4 < c; t += 4 + zr(e, t + 2)) if (zr(e, t) == 1) return [
      s ? qi(e, t + 4 + 8 * a) : n,
      a ? qi(e, t + 4) : i,
      l ? qi(e, t + 4 + 8 * (a + s)) : o,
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
function B0(e, t) {
  for (var r = /* @__PURE__ */ Object.create(null), n = e.length, i = n - 22; Xt(e, i) != 101010256; --i) (i < 0 || n - i > 65558) && Bt(13);
  var o = zr(e, i + 8), s = Xt(e, i + 16);
  if (Xt(e, i - 20) == 117853008) {
    var a = qi(e, i - 12);
    Xt(e, a) == 101075792 && (o = Xt(e, a + 32), s = qi(e, a + 48));
  }
  if (!o) return r;
  for (var l = t && t.filter, c = t && t.filenameDecoder, f = 0; f < o; ++f) {
    var d = H0(e, s, c), p = d[0], h = d[1], m = d[2], g = d[3], v = d[4], _ = d[5], S = d[6], b = L0(e, d[7]);
    s = _, (s > n || b + m > n || p == 8 && g > m * 1032) && Bt(13), (!l || l({
      name: v,
      compression: p,
      mtime: h,
      attrs: S,
      size: m,
      originalSize: g
    })) && (p ? p == 8 ? r[v] = C0(e.subarray(b, b + m), { out: new Wt(g) }) : Bt(14, "unknown compression type " + p) : r[v] = tc(e, b, b + m));
  }
  return r;
}
var rc = {
  maxEntries: 4096,
  maxFileSize: 134217728,
  maxTotalSize: 402653184,
  maxRatio: 200,
  maxPackageSize: 536870912,
  maxManifestSize: 2097152
}, U0 = 101010256, Z0 = 33639248, W0 = 67324752;
function zt(e, t) {
  return e.getUint16(t, !0);
}
function an(e, t) {
  return e.getUint32(t, !0);
}
function G0(e, t = rc) {
  if (!(e instanceof Uint8Array)) throw new q("HMNG_BAD_ZIP", "The package is not a byte buffer.");
  if (e.length < 22) throw new q("HMNG_BAD_ZIP", "The file is too small to be an HMNG package.");
  if (e.length > t.maxPackageSize) throw new q("HMNG_TOO_LARGE", `The package is ${(e.length / 1048576).toFixed(1)} MB; the limit is ${Math.round(t.maxPackageSize / 1048576)} MB.`);
  const r = new DataView(e.buffer, e.byteOffset, e.byteLength), n = Math.max(0, e.length - 65557);
  let i = -1;
  for (let _ = e.length - 22; _ >= n; _--) if (r.getUint32(_, !0) === U0) {
    const S = zt(r, _ + 20);
    if (_ + 22 + S === e.length) {
      i = _;
      break;
    }
  }
  if (i < 0) throw new q("HMNG_BAD_ZIP", "The file is not a ZIP-compatible HMNG package.");
  const o = zt(r, i + 4), s = zt(r, i + 6), a = zt(r, i + 8), l = zt(r, i + 10), c = an(r, i + 12), f = an(r, i + 16);
  if (o !== 0 || s !== 0 || a !== l) throw new q("HMNG_BAD_ZIP", "Multi-disk archives are not supported.");
  if (l === 65535 || f === 4294967295 || c === 4294967295) throw new q("HMNG_BAD_ZIP", "ZIP64 archives are not supported. Rebuild the package without ZIP64.");
  if (l > t.maxEntries) throw new q("HMNG_TOO_LARGE", `The package has ${l} entries; the limit is ${t.maxEntries}.`);
  if (f + c > i) throw new q("HMNG_BAD_ZIP", "The ZIP central directory is outside the file.");
  const d = [], p = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set();
  let m = f, g = 0;
  const v = new TextDecoder("utf-8", { fatal: !0 });
  for (let _ = 0; _ < l; _++) {
    if (m + 46 > e.length || an(r, m) !== Z0) throw new q("HMNG_BAD_ZIP", "The ZIP central directory is damaged.");
    const S = zt(r, m + 8), b = zt(r, m + 10), k = an(r, m + 16), y = an(r, m + 20), I = an(r, m + 24), T = zt(r, m + 28), D = zt(r, m + 30), z = zt(r, m + 32), R = an(r, m + 42);
    if (m + 46 + T + D + z > e.length) throw new q("HMNG_BAD_ZIP", "The ZIP central directory entry is truncated.");
    let B;
    try {
      B = v.decode(e.subarray(m + 46, m + 46 + T));
    } catch {
      throw new q("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (S & 1) throw new q("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${B}".`);
    if (b !== 0 && b !== 8) throw new q("HMNG_UNSUPPORTED_METHOD", `Unsupported compression method ${b} for "${B}".`);
    if (y === 4294967295 || I === 4294967295 || R === 4294967295) throw new q("HMNG_BAD_ZIP", "ZIP64 entries are not supported.");
    if (k0(B, "archive entry path"), p.has(B)) throw new q("HMNG_DUPLICATE_ENTRY", `Duplicate archive entry: "${B}".`);
    const ie = B.toLowerCase();
    if (h.has(ie)) throw new q("HMNG_DUPLICATE_ENTRY", `Archive entries differ only by case: "${B}".`);
    if (p.add(B), h.add(ie), I > t.maxFileSize) throw new q("HMNG_TOO_LARGE", `Entry "${B}" is too large (${I} bytes).`);
    if (y > e.length) throw new q("HMNG_BAD_ZIP", `Entry "${B}" has an invalid compressed size.`);
    if (b !== 0 && I > 0) {
      const Se = I / Math.max(y, 1);
      if (Se > t.maxRatio) throw new q("HMNG_TOO_LARGE", `Entry "${B}" exceeds the maximum compression ratio (${Math.round(Se)}:1).`);
    }
    if (g += I, g > t.maxTotalSize) throw new q("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
    if (R + 30 > e.length || an(r, R) !== W0) throw new q("HMNG_BAD_ZIP", `The local header for "${B}" is damaged.`);
    const K = zt(r, R + 6), P = zt(r, R + 8), ee = zt(r, R + 26), re = zt(r, R + 28);
    if (K & 1) throw new q("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${B}".`);
    if (P !== b) throw new q("HMNG_BAD_ZIP", `Compression method mismatch for "${B}".`);
    if (R + 30 + ee + re > e.length) throw new q("HMNG_BAD_ZIP", `The local header for "${B}" is truncated.`);
    let ue;
    try {
      ue = v.decode(e.subarray(R + 30, R + 30 + ee));
    } catch {
      throw new q("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (ue !== B) throw new q("HMNG_BAD_ZIP", `Local and central entry names differ for "${B}".`);
    if (R + 30 + ee + re + y > e.length) throw new q("HMNG_BAD_ZIP", `Entry "${B}" data extends past the end of the file.`);
    d.push({
      name: B,
      flags: S,
      method: b,
      crc32: k,
      compressedSize: y,
      uncompressedSize: I,
      localHeaderOffset: R
    }), m += 46 + T + D + z;
  }
  return {
    entries: d,
    totalUncompressed: g
  };
}
function q0(e, t, r = rc) {
  let n;
  try {
    n = B0(e);
  } catch (o) {
    throw new q("HMNG_BAD_ZIP", `The package could not be decompressed: ${o instanceof Error ? o.message : String(o)}`);
  }
  if (Object.keys(n).length !== t.entries.length) throw new q("HMNG_BAD_ZIP", "The archive entry count changed while reading.");
  let i = 0;
  for (const o of t.entries) {
    const s = n[o.name];
    if (!(s instanceof Uint8Array)) throw new q("HMNG_BAD_ZIP", `Entry "${o.name}" is missing after extraction.`);
    if (s.byteLength !== o.uncompressedSize) throw new q("HMNG_BAD_ZIP", `Entry "${o.name}" has an unexpected size.`);
    if (i += s.byteLength, i > r.maxTotalSize) throw new q("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
  }
  return n;
}
var V0 = /^(mimetype|hmng\.json|integrity\.json|index\/.*|META-INF\/.*|app\/.*)$/;
function ls(e) {
  if (Array.isArray(e)) return e.map(ls);
  if (e && typeof e == "object") {
    const t = {};
    for (const r of Object.keys(e).sort()) {
      const n = e[r];
      n !== void 0 && (t[r] = ls(n));
    }
    return t;
  }
  return e;
}
function J0(e, t) {
  return JSON.stringify(ls(e)) === JSON.stringify(ls(t));
}
async function Vn(e, t = {}) {
  const r = {
    ...rc,
    ...t.limits || {}
  }, n = G0(e, r), i = n.entries.map((P) => P.name);
  if (i[0] !== "mimetype") throw new q("HMNG_BAD_MIMETYPE", 'The first archive entry must be "mimetype".');
  if (n.entries[0].method !== 0) throw new q("HMNG_BAD_MIMETYPE", 'The "mimetype" entry must be stored without compression.');
  for (const P of i) if (!V0.test(P)) throw new q("HMNG_UNKNOWN_ENTRY", `Unknown top-level entry in package: "${P}".`);
  if (!i.includes("hmng.json")) throw new q("HMNG_MISSING_ENTRY", 'The package is missing "hmng.json".');
  if (!i.includes("index/modules.json")) throw new q("HMNG_MISSING_ENTRY", 'The package is missing "index/modules.json".');
  if (!i.includes("integrity.json")) throw new q("HMNG_MISSING_ENTRY", 'The package is missing "integrity.json".');
  const o = q0(e, n, r), s = o.mimetype;
  if (pr(s) !== "application/x-hummingos-package") throw new q("HMNG_BAD_MIMETYPE", 'The "mimetype" entry does not match the HMNG media type.');
  const a = o["hmng.json"];
  if (a.byteLength > r.maxManifestSize) throw new q("HMNG_TOO_LARGE", "The manifest is larger than the allowed limit.");
  let l;
  try {
    l = JSON.parse(pr(a));
  } catch (P) {
    throw new q("HMNG_MANIFEST_INVALID", `"hmng.json" is not valid JSON: ${P instanceof Error ? P.message : String(P)}`);
  }
  if (!l || typeof l != "object" || Array.isArray(l)) throw new q("HMNG_MANIFEST_INVALID", "The manifest must be a JSON object.");
  const c = Number(l.formatVersion);
  if (Number.isFinite(c) && c > 1) throw new q("HMNG_UNSUPPORTED_VERSION", `Unsupported HMNG format version ${c}. This runtime supports version 1.`);
  const f = g0(l);
  if (!f.ok || !f.manifest) throw new q("HMNG_MANIFEST_INVALID", `The manifest is not valid: ${f.errors.join("; ")}`);
  const d = f.manifest;
  for (const P of Ro(d.entry)) if (!o[P]) throw new q("HMNG_MISSING_ENTRY", `The entry file is missing: "${P}".`);
  if (d.icon && !o[d.icon]) throw new q("HMNG_MISSING_ENTRY", `The icon file is missing: "${d.icon}".`);
  const p = o["index/modules.json"];
  let h;
  try {
    h = JSON.parse(pr(p));
  } catch (P) {
    throw new q("HMNG_INDEX_INVALID", `"index/modules.json" is not valid JSON: ${P instanceof Error ? P.message : String(P)}`);
  }
  const m = v0.safeParse(h);
  if (!m.success) throw new q("HMNG_INDEX_INVALID", `The module index is not valid: ${m.error.issues.map((P) => P.message).join("; ")}`);
  const g = m.data;
  if (!J0(g.entry, d.entry)) throw new q("HMNG_INDEX_INVALID", "The module index entry does not match the manifest entry.");
  const v = /* @__PURE__ */ new Set();
  for (const P of g.modules) {
    if (v.has(P.id)) throw new q("HMNG_INDEX_INVALID", `Duplicate module id in the index: "${P.id}".`);
    if (v.add(P.id), !o[P.path]) throw new q("HMNG_INDEX_INVALID", `Index module file is missing: "${P.path}".`);
  }
  for (const P of g.assets) if (!o[P.path]) throw new q("HMNG_INDEX_INVALID", `Index asset file is missing: "${P.path}".`);
  const _ = new Set(Ro(g.entry));
  for (const P of Ro(d.entry)) if (!_.has(P)) throw new q("HMNG_INDEX_INVALID", `The index does not list the entry file "${P}".`);
  const S = new Set(g.packages);
  for (const P of Object.keys(d.imports || {})) if (!S.has(P)) throw new q("HMNG_INDEX_INVALID", `The index packages list must include "${P}".`);
  const b = o["integrity.json"];
  let k;
  try {
    k = JSON.parse(pr(b));
  } catch (P) {
    throw new q("HMNG_INTEGRITY", `"integrity.json" is not valid JSON: ${P instanceof Error ? P.message : String(P)}`);
  }
  const y = m0.safeParse(k);
  if (!y.success) throw new q("HMNG_INTEGRITY", "The integrity record is not valid.");
  const I = y.data, T = i.filter((P) => P !== "mimetype" && P !== "integrity.json" && !P.startsWith("META-INF/"));
  for (const P of T) {
    const ee = I.files[P];
    if (!ee) throw new q("HMNG_INTEGRITY", `No integrity record for "${P}".`);
    const re = o[P];
    if (ee.size !== re.byteLength) throw new q("HMNG_INTEGRITY", `Size mismatch for "${P}".`);
    if (await Mu(re) !== ee.sha256) throw new q("HMNG_INTEGRITY", `Checksum mismatch for "${P}". The package is corrupted or was changed.`);
  }
  for (const P of Object.keys(I.files)) if (!T.includes(P)) throw new q("HMNG_INTEGRITY", `The integrity record lists an unexpected file "${P}".`);
  const D = await Mu(b), z = [];
  let R = !1, B = null, ie, K;
  if (d.signature) {
    R = !0;
    const P = d.signature.path || "META-INF/signature.json", ee = o[P];
    if (!ee) throw new q("HMNG_SIGNATURE_INVALID", `The signature file "${P}" is missing.`);
    let re;
    try {
      re = JSON.parse(pr(ee));
    } catch {
      throw new q("HMNG_SIGNATURE_INVALID", "The signature file is not valid JSON.");
    }
    if (re.algorithm !== "Ed25519") throw new q("HMNG_SIGNATURE_INVALID", `Unsupported signature algorithm "${String(re.algorithm)}".`);
    if (!re.publicKey || !re.signature) throw new q("HMNG_SIGNATURE_INVALID", "The signature record is incomplete.");
    if (ie = typeof re.publisher == "string" ? re.publisher : void 0, K = typeof re.keyId == "string" ? re.keyId : void 0, t.verifySignature !== !1) {
      const ue = globalThis.crypto?.subtle;
      let Se = null;
      try {
        if (!ue) throw new Error("WebCrypto is not available.");
        const X = as(re.publicKey), J = as(re.signature), pe = await ue.importKey("raw", X, { name: "Ed25519" }, !1, ["verify"]);
        Se = await ue.verify("Ed25519", pe, J, b);
      } catch (X) {
        const J = X instanceof Error ? X.message : String(X);
        if (/not supported|unsupported|NotSupported|unrecognized|invalid algorithm|unknown/i.test(J) || !ue)
          Se = null, z.push("Ed25519 signature verification is not supported by this browser. The package is signed but its publisher could not be verified here.");
        else throw new q("HMNG_SIGNATURE_INVALID", `The package signature is not valid: ${J}`);
      }
      if (Se === !1) throw new q("HMNG_SIGNATURE_INVALID", "The package signature is not valid.");
      B = Se;
    }
  }
  return {
    manifest: d,
    files: o,
    moduleIndex: g,
    integrity: I,
    contentHash: D,
    signed: R,
    signatureValid: B,
    publisher: ie,
    keyId: K,
    warnings: z
  };
}
var nc = [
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
], eh = new Set(nc.map((e) => e.id)), Cu = [
  "browser",
  "files",
  "console"
], K0 = [
  "browser",
  "files",
  "console",
  "settings"
], Y0 = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
];
function X0(e) {
  return e.runtime === "builtin" && e.component ? e.id === "browser" ? "HummingWeb" : e.component.charAt(0).toUpperCase() + e.component.slice(1) : e.id.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app";
}
function th(e) {
  return e ? e.icon || e.iconFallback || `./assets/apps/${X0(e)}/img/icon.png` : "";
}
var Q0 = "hummingos.custom-apps.v1", Du = "legacyCustomAppsMigratedV1", rh = 524288, ek = 4194304, tk = 64;
function $u(e) {
  return Y0.includes(e) ? e : "Utilities";
}
function Lu(e, t) {
  const r = t[e];
  if (!r || r.byteLength > rh) return "";
  const n = Ts(e);
  return /^image\//i.test(n) ? `data:${n};base64,${oo(r)}` : "";
}
function rk(e) {
  const t = {};
  let r = 0, n = 0;
  for (const [i, o] of Object.entries(e || {})) {
    if (typeof o != "string") continue;
    const s = String(i).replace(/\\/g, "/").replace(/^\.?\//, "");
    if (!(!s || s.includes("..") || s.startsWith("/") || /\0/.test(s)) && /\.(html?|css|js|mjs|json|txt|md|svg|png|jpe?g|webp|gif|ico|wasm)$/i.test(s)) {
      if (/\.(png|jpe?g|webp|gif|ico|wasm)$/i.test(s) && /^data:/i.test(o) ? r += Math.floor(o.length * 0.75) : r += o.length, ++n > tk) throw new Error("The app has too many files (maximum 64).");
      if (r > ek) throw new Error("The app files are larger than 4 MB. Use an HMNG package for larger apps.");
      t[s] = o;
    }
  }
  return t;
}
var nk = class {
  registry;
  storage;
  constructor(e, t) {
    this.registry = e, this.storage = t;
  }
  async inspectHmng(e) {
    const t = await Vn(e), r = t.manifest, n = this.registry.find(r.id) || null, i = new Set(n?.source === "installed" ? n.grantedPermissions || [] : []), o = n ? r.permissions.filter((s) => !i.has(s)) : [];
    return {
      manifest: r,
      declaredPermissions: r.permissions,
      icon: r.icon ? Lu(r.icon, t.files) : "",
      size: e.byteLength,
      signed: t.signed,
      signatureValid: t.signatureValid,
      publisher: t.publisher,
      warnings: t.warnings,
      existing: n,
      updateAddsPermissions: o
    };
  }
  recordFromManifest(e, t, r, n, i, o, s) {
    return {
      id: e.id,
      name: e.name,
      description: e.description || "Installed HMNG application",
      icon: t || "",
      mark: (e.name.trim().charAt(0) || "A").toUpperCase(),
      category: $u(e.category),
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
      publisher: s,
      signed: o,
      manifest: e,
      status: "installed"
    };
  }
  async installHmng(e, t = {}) {
    if (!(e instanceof Uint8Array)) throw new q("HMNG_BAD_REQUEST", "The package data is missing.");
    if (!this.storage) throw new q("HMNG_INSTALL_FAILED", "Application storage is not available.");
    const r = await Vn(e), n = r.manifest;
    if (eh.has(n.id)) throw new q("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const i = this.registry.find(n.id) || null;
    if (i && i.source === "builtin") throw new q("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const o = n.permissions, s = t.permissions ? o.filter((f) => t.permissions.includes(f)) : i?.grantedPermissions ? o.filter((f) => i.grantedPermissions.includes(f)) : o, a = n.icon ? Lu(n.icon, r.files) : "", l = this.recordFromManifest(n, a, e.byteLength, s, i, r.signed && r.signatureValid === !0, r.publisher), c = {
      ...l,
      status: "installing"
    };
    i || await this.registry.saveInstalled(c);
    try {
      await this.storage.appWritePackage(n.id, e);
    } catch (f) {
      throw i || await this.registry.removeInstalled(n.id), new q("HMNG_INSTALL_FAILED", "The application package could not be saved: " + (f instanceof Error ? f.message : String(f)));
    }
    return await this.registry.saveInstalled(l), i && await this.storage.setSystemMetadata?.("appUpdated:" + n.id, Date.now()), l;
  }
  async installHtml(e, t = {}) {
    const r = String(e.name || "").trim().slice(0, 60);
    if (!r) throw new Error("Enter an app name first.");
    const n = rk(e.files || {});
    e.html && !n["index.html"] && (n["index.html"] = e.html);
    const i = e.entry && n[e.entry] ? e.entry : n["index.html"] ? "index.html" : Object.keys(n).find((p) => /\.html?$/i.test(p));
    if (!i || !n[i]) throw new Error("An HTML application needs an index.html file.");
    const o = e.id ? this.registry.find(e.id) : null, s = new Set(this.registry.getAll().map((p) => p.id)), a = e.id && /^(custom-[a-z0-9-]+|[a-z0-9][a-z0-9-]*(?:\.[a-z0-9][a-z0-9-]*)+)$/i.test(e.id) ? e.id : "custom-" + (r.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app");
    let l = a, c = 2;
    for (; !o && s.has(l); ) l = a + "-" + c++;
    const f = typeof e.icon == "string" && /^data:image\//i.test(e.icon) && e.icon.length < rh ? e.icon : o?.icon || "", d = {
      id: l,
      name: r,
      description: String(e.description || "").trim().slice(0, 160) || "HTML application",
      icon: f,
      mark: r.charAt(0).toUpperCase() || "A",
      category: $u(e.category),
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
          const i = new Uint8Array(await n.arrayBuffer()), o = await Vn(i), s = (r.grantedPermissions || []).filter((l) => o.manifest.permissions.includes(l)), a = this.recordFromManifest(o.manifest, r.icon || "", i.byteLength, s, r, o.signed && o.signatureValid === !0, o.publisher);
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
    if (!this.storage?.storePut || await this.storage.getSystemMetadata?.(Du, !1) === !0) return 0;
    let e = 0;
    try {
      const t = localStorage.getItem(Q0), r = t ? JSON.parse(t) : [];
      if (Array.isArray(r)) for (const n of r) {
        if (!n || typeof n.id != "string" || !/^custom-[a-z0-9-]+$/i.test(n.id) || typeof n.name != "string" || this.registry.find(n.id)) continue;
        const i = {};
        for (const [o, s] of Object.entries(n.files || {})) typeof s == "string" && (i[String(o).replace(/\\/g, "/").replace(/^\.?\//, "")] = s);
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
    return await this.storage.setSystemMetadata?.(Du, !0), e;
  }
}, Io = "apps";
function Ru(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.id == "string" && typeof t.name == "string" && (t.runtime === "html" || t.runtime === "hmng");
}
var ik = class {
  storage;
  installed = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.installed = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(Io);
      this.installed = e.filter(Ru).filter((t) => t.status !== "installing").sort((t, r) => t.name.localeCompare(r.name));
    } catch (e) {
      console.warn("[HummingOS] Installed application registry could not be read", e);
    }
    return this.installed;
  }
  getInstalled() {
    return this.installed.slice();
  }
  getAll() {
    return [...nc, ...this.installed.filter((e) => !eh.has(e.id))];
  }
  find(e) {
    return this.getAll().find((t) => t.id === e);
  }
  async saveInstalled(e) {
    if (!this.storage?.storePut) throw new Error("Application storage is not available.");
    await this.storage.storePut(Io, e);
    const t = this.installed.findIndex((r) => r.id === e.id);
    t >= 0 ? this.installed[t] = e : this.installed.push(e), this.installed.sort((r, n) => r.name.localeCompare(n.name));
  }
  async removeInstalled(e) {
    this.storage?.storeDelete && await this.storage.storeDelete(Io, e), this.installed = this.installed.filter((t) => t.id !== e);
  }
  async listIncomplete() {
    if (!this.storage?.storeGetAll) return [];
    try {
      return (await this.storage.storeGetAll(Io)).filter(Ru).filter((e) => e.status === "installing");
    } catch {
      return [];
    }
  }
};
function ok(e) {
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
        return o ? i.filter((s) => s.startsWith(o)) : i;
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
var Vi = [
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
], sk = {
  "blue-hour": "blue-abstract",
  "mountain-dusk": "cloudy-lake-mountains",
  pine: "foggy-forest",
  plum: "sunset",
  slate: "ocean-horizon"
}, nh = [
  75,
  80,
  90,
  100,
  110,
  125,
  150
], ih = [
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
], ak = [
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
], lk = [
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
], ck = {
  settings: "Settings",
  files: "Files",
  calculator: "Calculator",
  about: "About",
  console: "Console"
}, xa = "hummingos.terminal.fs.v1", Fu = /\.(txt|md|json|css|js|mjs|csv|xml|svg|log|ya?ml|toml|ini|conf|sh|desktop)$/i;
function ll() {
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
function uk(e) {
  const t = ll();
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
    zoomLevel: nh.includes(Number(e.zoomLevel)) ? Number(e.zoomLevel) : 100,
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
function ic(e) {
  return Vi.find((t) => t.id === e) || Vi.find((t) => t.id === sk[e]) || Vi[0];
}
function oh(e) {
  return `./assets/wallpapers/${ic(e).file}`;
}
function ln(e) {
  return e && typeof e == "object" && "message" in e ? String(e.message || "Unknown error") : String(e);
}
function Hu(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
var fk = class {
  storage;
  onExit;
  bootLog;
  mode;
  version;
  registry;
  installer;
  accountService;
  #t = /* @__PURE__ */ G(!1);
  get ready() {
    return u(this.#t);
  }
  set ready(e) {
    A(this.#t, e, !0);
  }
  #r = /* @__PURE__ */ G(He(ll()));
  get prefs() {
    return u(this.#r);
  }
  set prefs(e) {
    A(this.#r, e, !0);
  }
  #e = /* @__PURE__ */ G(He(nc.slice()));
  get apps() {
    return u(this.#e);
  }
  set apps(e) {
    A(this.#e, e, !0);
  }
  #s = /* @__PURE__ */ G(He([]));
  get accounts() {
    return u(this.#s);
  }
  set accounts(e) {
    A(this.#s, e, !0);
  }
  #i = /* @__PURE__ */ G(null);
  get activeAccountId() {
    return u(this.#i);
  }
  set activeAccountId(e) {
    A(this.#i, e, !0);
  }
  #o = /* @__PURE__ */ G(!1);
  get signedIn() {
    return u(this.#o);
  }
  set signedIn(e) {
    A(this.#o, e, !0);
  }
  #n = /* @__PURE__ */ G(!1);
  get startupLock() {
    return u(this.#n);
  }
  set startupLock(e) {
    A(this.#n, e, !0);
  }
  #a = /* @__PURE__ */ G(!1);
  get signInRequired() {
    return u(this.#a);
  }
  set signInRequired(e) {
    A(this.#a, e, !0);
  }
  #l = /* @__PURE__ */ G(!1);
  get signInPromptOpen() {
    return u(this.#l);
  }
  set signInPromptOpen(e) {
    A(this.#l, e, !0);
  }
  #h = /* @__PURE__ */ G(He([]));
  get windows() {
    return u(this.#h);
  }
  set windows(e) {
    A(this.#h, e, !0);
  }
  #f = /* @__PURE__ */ G(null);
  get focusedId() {
    return u(this.#f);
  }
  set focusedId(e) {
    A(this.#f, e, !0);
  }
  #g = /* @__PURE__ */ G(He([]));
  get files() {
    return u(this.#g);
  }
  set files(e) {
    A(this.#g, e, !0);
  }
  #d = /* @__PURE__ */ G(He({}));
  get iconPositions() {
    return u(this.#d);
  }
  set iconPositions(e) {
    A(this.#d, e, !0);
  }
  #v = /* @__PURE__ */ G(He([]));
  get desktopVfsItems() {
    return u(this.#v);
  }
  set desktopVfsItems(e) {
    A(this.#v, e, !0);
  }
  #c = /* @__PURE__ */ G(null);
  get desktopFileView() {
    return u(this.#c);
  }
  set desktopFileView(e) {
    A(this.#c, e, !0);
  }
  #w = /* @__PURE__ */ G(!1);
  get launcherOpen() {
    return u(this.#w);
  }
  set launcherOpen(e) {
    A(this.#w, e, !0);
  }
  #m = /* @__PURE__ */ G("Favorites");
  get launcherCategory() {
    return u(this.#m);
  }
  set launcherCategory(e) {
    A(this.#m, e, !0);
  }
  #p = /* @__PURE__ */ G("");
  get launcherQuery() {
    return u(this.#p);
  }
  set launcherQuery(e) {
    A(this.#p, e, !0);
  }
  #_ = /* @__PURE__ */ G(!1);
  get quickOpen() {
    return u(this.#_);
  }
  set quickOpen(e) {
    A(this.#_, e, !0);
  }
  #k = /* @__PURE__ */ G(He({
    open: !1,
    x: 0,
    y: 0
  }));
  get contextMenu() {
    return u(this.#k);
  }
  set contextMenu(e) {
    A(this.#k, e, !0);
  }
  #S = /* @__PURE__ */ G(He({
    visible: !1,
    reason: "signin",
    ask: !1,
    error: "",
    busy: !1
  }));
  get lock() {
    return u(this.#S);
  }
  set lock(e) {
    A(this.#S, e, !0);
  }
  #b = /* @__PURE__ */ G(null);
  get installPrompt() {
    return u(this.#b);
  }
  set installPrompt(e) {
    A(this.#b, e, !0);
  }
  #u = /* @__PURE__ */ G(null);
  get confirmPrompt() {
    return u(this.#u);
  }
  set confirmPrompt(e) {
    A(this.#u, e, !0);
  }
  #A = /* @__PURE__ */ G(He([]));
  get notifications() {
    return u(this.#A);
  }
  set notifications(e) {
    A(this.#A, e, !0);
  }
  #x = /* @__PURE__ */ G(He({
    message: "",
    visible: !1,
    tone: "info"
  }));
  get toast() {
    return u(this.#x);
  }
  set toast(e) {
    A(this.#x, e, !0);
  }
  #y = /* @__PURE__ */ G(He({
    time: "",
    date: ""
  }));
  get clock() {
    return u(this.#y);
  }
  set clock(e) {
    A(this.#y, e, !0);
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
  constructor(e = {}) {
    this.storage = e.storage || null, this.onExit = e.onExit || (() => {
    }), this.bootLog = Array.isArray(e.bootLog) ? e.bootLog : [], this.mode = String(e.mode || "javascript"), this.version = String(e.version || "2.0.0"), this.registry = new ik(this.storage), this.installer = new nk(this.registry, this.storage), this.accountService = new Im(this.storage);
    const t = uk(e.initialState?.prefs);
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
    return K0.map((e) => this.apps.find((t) => t.id === e)).filter((e) => !!e);
  }
  get desktopApps() {
    return Cu.map((e) => this.apps.find((t) => t.id === e)).filter((e) => !!e);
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
    for (const s of String(t || "").split(/\r?\n/)) {
      const a = /^\s*(?:Exec|App|Application|Id|Target)\s*=\s*(.+?)\s*$/i.exec(s);
      a && a[1] && !r && (r = a[1]);
      const l = /^\s*Name\s*=\s*(.+?)\s*$/i.exec(s);
      l && l[1] && !n && (n = l[1]);
    }
    !r && t && (r = String(t).trim().split(/\r?\n/)[0] || "");
    const i = e.replace(/\.desktop$/i, ""), o = this.resolveDesktopShortcutApp(r) || this.resolveDesktopShortcutApp(i);
    return o ? {
      app: o,
      label: n ? n.slice(0, 48) : o.name
    } : null;
  }
  async refreshDesktopItems() {
    const e = ++this.desktopRefreshSerial, t = [], r = this.readLocal(xa, { files: {} }), n = r && typeof r == "object" && r.files && typeof r.files == "object" ? r.files : {};
    for (const [a, l] of Object.entries(n)) {
      if (typeof l != "string" || !a.startsWith("/home/hummingbird/Desktop/")) continue;
      const c = a.slice(26);
      !c || c.includes("/") || t.push({
        source: "terminal",
        path: a,
        name: c,
        content: l
      });
    }
    const i = this.storage;
    if (i?.directory) try {
      const a = await i.directory([
        "home",
        "hummingbird",
        "Desktop"
      ], !1);
      if (a && typeof a.entries == "function") for await (const l of a.entries()) {
        const c = String(l?.[0] || ""), f = l?.[1];
        if (!c || f?.kind === "directory") continue;
        const d = "/home/hummingbird/Desktop/" + c;
        let p;
        try {
          p = Number((await f?.getFile?.())?.size) || void 0;
        } catch {
        }
        let h;
        if ((/\.(desktop|html?)$/i.test(c) || Fu.test(c)) && i.vfsReadText)
          try {
            h = await i.vfsReadText(d);
          } catch {
          }
        t.push({
          source: "vfs",
          path: d,
          name: c,
          content: h,
          size: p
        });
      }
    } catch {
    }
    if (e !== this.desktopRefreshSerial) return;
    const o = [], s = /* @__PURE__ */ new Set();
    for (const a of t)
      if (!(!a.name || a.name.startsWith("."))) {
        if (/\.desktop$/i.test(a.name)) {
          const l = this.resolveDesktopShortcut(a.name, a.content);
          if (l) {
            if (Cu.includes(l.app.id) || s.has(l.app.id)) continue;
            s.add(l.app.id), o.push({
              id: "desk:app:" + a.source + ":" + a.path,
              kind: "app",
              name: l.label,
              path: a.path,
              source: a.source,
              appId: l.app.id
            });
            continue;
          }
        }
        o.push({
          id: "desk:file:" + a.source + ":" + a.path,
          kind: "file",
          name: a.name,
          path: a.path,
          source: a.source,
          ...a.size ? { size: a.size } : {}
        });
      }
    o.sort((a, l) => a.name.localeCompare(l.name)), this.desktopVfsItems = o;
  }
  closeDesktopFile() {
    this.desktopFileView = null;
  }
  async readDesktopText(e) {
    if (e.source === "terminal") {
      const r = this.readLocal(xa, { files: {} }), n = r && typeof r == "object" && r.files && typeof r.files == "object" ? r.files : {};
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
      const r = this.storage;
      if (e.source === "vfs" && r?.vfsReadBlob) try {
        const n = await r.vfsReadBlob(e.path);
        await this.promptInstallHmng(new Uint8Array(await n.arrayBuffer()), e.name);
      } catch (n) {
        this.showToast("Could not install " + e.name + ": " + ln(n), "error");
      }
      else this.showToast("Could not install " + e.name + " from this folder.", "error");
      return;
    }
    if (/\.html?$/i.test(t)) {
      const r = await this.readDesktopText(e);
      if (r === null) {
        this.showToast("Could not open " + e.name, "error");
        return;
      }
      const n = {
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
        files: { "index.html": r },
        status: "installed"
      };
      this.virtualApps.set(n.id, n), this.openApp(n.id);
      return;
    }
    if (e.source === "terminal" || Fu.test(t)) {
      const r = await this.readDesktopText(e);
      if (r === null) {
        this.showToast("Could not open " + e.name, "error");
        return;
      }
      this.desktopFileView = {
        name: e.name,
        path: e.path,
        source: e.source,
        content: r
      };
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
    const t = nh.includes(Number(e)) ? Number(e) : 100;
    if (t === this.prefs.zoomLevel) return;
    const r = this.viewportWidth, n = this.viewportHeight;
    this.prefs.zoomLevel = t, this.fitWindows({
      oldWidth: r,
      oldHeight: n
    }), this.savePrefs();
  }
  fitWindows(e) {
    const t = this.viewportWidth, r = this.viewportHeight, n = e ? t / e.oldWidth : 1, i = e ? r / e.oldHeight : 1, o = Math.max(260, t - 8), s = Math.max(200, r - 50), a = (l) => {
      l.width = Math.max(260, Math.min(o, l.width)), l.height = Math.max(200, Math.min(s, l.height)), l.left = Math.max(4, Math.min(Math.max(4, t - l.width - 4), l.left)), l.top = Math.max(30, Math.min(Math.max(30, r - 48 - l.height), l.top));
    };
    for (const l of this.windows)
      l.maximized || (e && (l.left *= n, l.top *= i, l.width *= n, l.height *= i), a(l), l.restore && (e && (l.restore.left *= n, l.restore.top *= i, l.restore.width *= n, l.restore.height *= i), a(l.restore)));
  }
  resetPrefs() {
    const e = this.prefs.userName, t = this.activeAccountId, r = this.viewportWidth, n = this.viewportHeight;
    this.prefs = {
      ...ll(),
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
    this.prefs.wallpaper = ic(e).id, this.savePrefs();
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
    const i = this.viewportWidth, o = this.viewportHeight, s = Math.max(300, i - 28), a = Math.max(220, o - 100), l = Math.min(n.window.width || 760, s), c = Math.min(n.window.height || 540, a), f = this.windows.length % 5 * 14, d = Math.max(44, Math.min(o - c - 65, (o - c - 44) / 2 + 34 + f)), p = {
      id: "w" + ++this.serial,
      appId: n.id,
      title: n.name,
      left: Math.max(10, (i - l) / 2 + f),
      top: d,
      width: l,
      height: c,
      minimized: !1,
      maximized: !1,
      z: ++this.topZ
    };
    this.windows = [...this.windows, p], this.focusedId = p.id, this.ensureBuiltinStyles(n);
  }
  ensureBuiltinStyles(e) {
    if (e.runtime !== "builtin" || !e.component) return Promise.resolve();
    const t = ck[e.component];
    if (!t) return Promise.resolve();
    const r = "hummingos-app-style-" + e.component;
    if (document.getElementById(r)) return Promise.resolve();
    const n = this.stylePromises.get(r);
    if (n) return n;
    const i = (async () => {
      try {
        const o = await fetch(`./assets/apps/${t}/index.html?v=${encodeURIComponent(this.version)}`, { cache: "no-cache" });
        if (!o.ok) return;
        const s = await o.text(), a = new DOMParser().parseFromString(s, "text/html"), l = Array.from(a.querySelectorAll("style")).map((f) => f.textContent || "").join(`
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
      this.lock.error = ln(r);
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
    const r = await Pm(t);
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
      return this.showToast("Could not import HTML app: " + ln(r), "error"), null;
    }
  }
  async promptInstallHmng(e, t = "application.hmng") {
    try {
      const r = await this.installer.inspectHmng(e), n = r.manifest, i = !!r.existing, o = i ? r.updateAddsPermissions : n.permissions;
      if (!o.length) {
        const s = i ? r.existing?.grantedPermissions || [] : n.permissions, a = await this.installer.installHmng(e, {
          permissions: s,
          fileName: t
        });
        return await this.refreshApps(), this.showToast((i ? "Updated " : "Installed ") + a.name), {
          installed: !0,
          id: a.id,
          name: a.name
        };
      }
      return await new Promise((s) => {
        this.installPrompt = {
          manifest: n,
          inspection: r,
          bytes: e,
          fileName: t,
          requested: n.permissions,
          selected: o.slice(),
          updating: i,
          resolve: s
        };
      });
    } catch (r) {
      const n = ln(r);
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
        const r = ln(t);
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
      this.showToast(ln(r), "error");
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
        this.showToast(ln(r), "error");
      }
  }
  async verifyPackage(e) {
    try {
      const t = await Vn(e);
      return {
        ok: !0,
        message: t.manifest.name + " " + t.manifest.version + " is a valid HMNG package."
      };
    } catch (t) {
      return {
        ok: !1,
        message: ln(t)
      };
    }
  }
  createHostBridge(e, t, r) {
    return ok({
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
          const s = await (await n.getCachedAsset("assets/platform/react.js", this.version)).text();
          if (s) return "data:text/javascript;charset=utf-8;base64," + Hu(new TextEncoder().encode(s));
        } catch {
        }
        const i = await fetch(`./assets/platform/react.js?v=${encodeURIComponent(this.version)}`, { cache: "force-cache" });
        if (!i.ok) throw new Error("HTTP " + i.status);
        const o = await i.text();
        return "data:text/javascript;charset=utf-8;base64," + Hu(new TextEncoder().encode(o));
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
      return localStorage.setItem(e, JSON.stringify(t)), e === xa && this.refreshDesktopItems(), !0;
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
}, oc = /* @__PURE__ */ new Map();
function dk(e, t) {
  oc.set(e, t);
}
function hk(e) {
  oc.delete(e);
}
function Aa(e) {
  return e ? oc.get(e) : void 0;
}
var pk = /* @__PURE__ */ Z('<header class="os-topbar"><div class="os-top-left"><div class="os-brand"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/><span>HummingOS</span></div> <button class="os-top-button">Activities</button> <span class="os-top-separator"></span> <span class="os-workspace-label">Desktop</span></div> <div class="os-top-right"><button class="os-top-button os-status"><span>◖◗</span> <span> </span></button> <button class="os-clock" aria-label="Quick settings and clock"><strong> </strong> <small> </small></button></div></header>');
function vk(e, t) {
  ot(t, !0);
  var r = pk(), n = E(r), i = w(E(n), 2);
  Qt(4), x(n);
  var o = w(n, 2), s = E(o), a = w(E(s), 2), l = L(a, !0);
  x(s);
  var c = w(s, 2), f = E(c), d = L(f, !0), p = w(f, 2), h = L(p, !0);
  x(c), x(o), x(r), Q(() => {
    $(l, t.controller.networkInfo.protocol), $(d, t.controller.clock.time), $(h, t.controller.clock.date);
  }), C("click", i, () => t.controller.toggleLauncher()), C("click", s, () => t.controller.requestSignIn()), C("click", c, () => t.controller.toggleQuick()), F(e, r), st();
}
xt(["click"]);
var mk = /* @__PURE__ */ Z('<img alt="" draggable="false"/>');
function Xn(e, t) {
  ot(t, !0);
  const r = /* @__PURE__ */ ye(() => th(t.app));
  var n = gn(), i = dt(n), o = (s) => {
    var a = mk();
    Q(() => se(a, "src", u(r))), F(s, a);
  };
  de(i, (s) => {
    u(r) && s(o);
  }), F(e, n), st();
}
function Is() {
  const e = document.querySelector("#os-workspace");
  return e ? {
    width: e.clientWidth,
    height: e.clientHeight
  } : {
    width: window.innerWidth,
    height: Math.max(200, window.innerHeight - 44)
  };
}
function ci(e, t, r = 82, n = 88) {
  const i = Is(), o = 4, s = Math.max(o, i.width - r - o), a = Math.max(o, i.height - n - o);
  return {
    x: Math.round(Math.max(o, Math.min(s, e))),
    y: Math.round(Math.max(o, Math.min(a, t)))
  };
}
function sh(e, t) {
  const r = Is(), n = 82, i = 88, o = Math.max(1, Math.floor((r.width - 36 + 12) / 94)), s = Math.max(1, Math.floor((r.height - 36 + 12) / 100)), a = {};
  return e.forEach((l, c) => {
    let f = 18, d = 18;
    t === "right" ? (f = r.width - 18 - n - Math.floor(c / s) * 94, d = 18 + c % s * 100) : t === "left" ? (f = 18 + Math.floor(c / s) * 94, d = 18 + c % s * 100) : (f = 18 + c % o * 94, d = 18 + Math.floor(c / o) * 100), a[l] = ci(f, d, n, i);
  }), a;
}
function gk(e, t) {
  const r = {}, n = [], i = [];
  for (const d of e) {
    const p = t?.[d];
    if (p && Number.isFinite(Number(p.x)) && Number.isFinite(Number(p.y))) {
      const h = ci(Number(p.x), Number(p.y));
      r[d] = h, n.push(h);
    } else i.push(d);
  }
  if (!Object.keys(r).length) return sh(e, "left");
  if (!i.length) return r;
  const o = Is(), s = 94, a = 100, l = Math.max(1, Math.floor((o.width - 36 + 12) / s)), c = Math.max(1, Math.floor((o.height - 36 + 12) / a)), f = (d, p) => n.some((h) => Math.abs(h.x - d) < 82 * 0.7 && Math.abs(h.y - p) < 88 * 0.7);
  for (const d of i) {
    let p = null;
    for (let g = 0; g < 3 && !p; g++) for (let v = 0; v < l * c; v++) {
      let _ = 0, S = 0;
      g === 0 ? (_ = Math.floor(v / c), S = v % c) : g === 1 ? (S = Math.floor(v / l), _ = v % l) : (_ = (Math.floor(v / c) + 1) % l, S = v % c);
      const b = 18 + _ * s, k = 18 + S * a;
      if (!(b + 82 > o.width || k + 88 > o.height) && !f(b, k)) {
        p = {
          x: b,
          y: k
        };
        break;
      }
    }
    const h = p || ci(18 + l * s, 18), m = ci(h.x, h.y);
    r[d] = m, n.push(m);
  }
  return r;
}
var wk = /* @__PURE__ */ Z('<button><span class="os-app-icon"><!></span> <small> </small></button>'), _k = /* @__PURE__ */ Kv('<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 3h10l6 6v19a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"></path><path d="M18 3v6h6"></path></svg>'), bk = /* @__PURE__ */ Z('<button><span class="os-app-icon os-desktop-vfs-icon"><!></span> <small> </small></button>'), yk = /* @__PURE__ */ Z('<div class="os-desktop-icons"><!> <!></div>');
function kk(e, t) {
  ot(t, !0);
  const r = /* @__PURE__ */ ye(() => t.controller.desktopIconIds);
  let n = /* @__PURE__ */ G(null), i = /* @__PURE__ */ G(He({})), o = /* @__PURE__ */ G(null), s = null, a = null, l;
  function c(b, k) {
    return u(r).every((y) => b[y] && k[y] && b[y].x === k[y].x && b[y].y === k[y].y);
  }
  wr(() => {
    const b = gk(u(r), t.controller.iconPositions);
    c(b, u(i)) || A(i, b, !0);
  }), wr(() => {
    t.controller.prefs.zoomLevel, requestAnimationFrame(() => {
      u(o) || g();
    });
  });
  function f(b) {
    A(i, b, !0), t.controller.saveIconPositions(b);
  }
  function d(b, k) {
    if (b.button !== 0) return;
    b.stopPropagation();
    const y = u(i)[k] || {
      x: 18,
      y: 18
    };
    A(o, {
      id: k,
      pointerId: b.pointerId,
      startX: b.clientX,
      startY: b.clientY,
      originX: y.x,
      originY: y.y,
      moved: !1
    }, !0), A(n, k, !0);
    try {
      b.currentTarget.setPointerCapture(b.pointerId);
    } catch {
    }
  }
  function p(b) {
    if (!u(o) || b.pointerId !== u(o).pointerId) return;
    const k = t.controller.uiScale || 1, y = (b.clientX - u(o).startX) / k, I = (b.clientY - u(o).startY) / k;
    if (!u(o).moved && Math.hypot(y, I) < 5) return;
    u(o).moved || (A(o, {
      ...u(o),
      moved: !0
    }, !0), s = u(o).id), b.preventDefault();
    const T = ci(u(o).originX + y, u(o).originY + I, 82, 88);
    A(i, {
      ...u(i),
      [u(o).id]: T
    }, !0);
  }
  function h(b) {
    if (!u(o) || b.pointerId !== u(o).pointerId) return;
    const k = u(o);
    A(o, null), A(n, null);
    try {
      b.currentTarget.releasePointerCapture(b.pointerId);
    } catch {
    }
    k.moved && (f({ ...u(i) }), a = setTimeout(() => {
      s = null;
    }, 500));
  }
  function m(b) {
    if (s === b) {
      s = null;
      return;
    }
    t.controller.openApp(b);
  }
  function g() {
    const b = {};
    for (const k of u(r)) {
      const y = u(i)[k] || {
        x: 18,
        y: 18
      };
      b[k] = ci(y.x, y.y, 82, 88);
    }
    c(b, u(i)) || f(b);
  }
  Sr(() => {
    window.addEventListener("resize", g);
  }), yi(() => {
    window.removeEventListener("resize", g), a && clearTimeout(a);
  });
  var v = yk(), _ = E(v);
  Je(_, 17, () => t.controller.desktopApps, (b) => b.id, (b, k) => {
    const y = /* @__PURE__ */ ye(() => u(i)[u(k).id] || {
      x: 18,
      y: 18
    });
    var I = wk();
    let T;
    var D = E(I), z = E(D);
    Xn(z, { get app() {
      return u(k);
    } }), x(D);
    var R = w(D, 2), B = L(R, !0);
    x(I), Q(() => {
      T = Re(I, 1, "os-desktop-icon", null, T, { dragging: u(n) === u(k).id }), se(I, "data-desktop-app", u(k).id), Sn(I, `left:${u(y).x}px;top:${u(y).y}px`), se(I, "aria-label", u(k).name), se(D, "data-app-icon", u(k).id), $(B, u(k).name);
    }), C("pointerdown", I, (ie) => d(ie, u(k).id)), C("pointermove", I, p), C("pointerup", I, h), vr("pointercancel", I, h), vr("dragstart", I, (ie) => ie.preventDefault()), C("dblclick", I, () => m(u(k).id)), F(b, I);
  });
  var S = w(_, 2);
  Je(S, 17, () => t.controller.desktopVfsItems, (b) => b.id, (b, k) => {
    const y = /* @__PURE__ */ ye(() => u(i)[u(k).id] || {
      x: 18,
      y: 18
    }), I = /* @__PURE__ */ ye(() => u(k).kind === "app" ? t.controller.appFor(u(k).appId || "") : void 0);
    var T = bk();
    let D;
    var z = E(T), R = E(z), B = (ee) => {
      Xn(ee, { get app() {
        return u(I);
      } });
    }, ie = (ee) => {
      var re = _k();
      F(ee, re);
    };
    de(R, (ee) => {
      u(I) ? ee(B) : ee(ie, -1);
    }), x(z);
    var K = w(z, 2), P = L(K, !0);
    x(T), Q(() => {
      D = Re(T, 1, "os-desktop-icon", null, D, { dragging: u(n) === u(k).id }), se(T, "data-desktop-file", u(k).path), se(T, "data-desktop-kind", u(k).kind), Sn(T, `left:${u(y).x}px;top:${u(y).y}px`), se(T, "aria-label", u(k).name), se(z, "data-app-icon", u(k).kind === "app" ? u(k).appId : u(k).id), $(P, u(k).name);
    }), C("pointerdown", T, (ee) => d(ee, u(k).id)), C("pointermove", T, p), C("pointerup", T, h), vr("pointercancel", T, h), vr("dragstart", T, (ee) => ee.preventDefault()), C("dblclick", T, () => {
      t.controller.openDesktopItem(u(k));
    }), F(b, T);
  }), x(v), Xe(v, (b) => l = b, () => l), F(e, v), st();
}
xt([
  "pointerdown",
  "pointermove",
  "pointerup",
  "dblclick"
]);
var Sk = /* @__PURE__ */ Z('<iframe class="hummingweb-app-frame" title="HummingWeb Browser" loading="eager" allow="fullscreen; autoplay; clipboard-read; clipboard-write"></iframe>');
function xk(e, t) {
  ot(t, !0);
  let r;
  const n = "hummingweb-theme-20261221-42";
  function i(c, ...f) {
    try {
      const d = r?.contentWindow;
      if (d && typeof d[c] == "function")
        return d[c](...f), !0;
    } catch {
    }
    try {
      r?.contentWindow?.postMessage({
        type: "hummingos-browser-command",
        action: c,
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
    cycle: (c) => i("HummingWebCycleTab", c)
  };
  function s() {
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
    const f = c.data;
    !f || typeof f != "object" || (f.type === "humming-extension-log" && console.debug("[HummingWeb extension]", f), f.type === "hummingos-theme-request" && s());
  }
  wr(() => {
    t.controller.prefs.theme, s();
  }), Sr(() => {
    dk(t.win.id, o), window.addEventListener("message", a);
  }), yi(() => {
    hk(t.win.id), window.removeEventListener("message", a);
    try {
      r && (r.src = "about:blank");
    } catch {
    }
  });
  var l = Sk();
  se(l, "src", `./assets/apps/HummingWeb/index.html?v=${n}`), Xe(l, (c) => r = c, () => r), vr("load", l, s), Zv(l), F(e, l), st();
}
var Ak = /* @__PURE__ */ Z("<span>⌂　Home</span>"), Ek = /* @__PURE__ */ Z('<button type="button" class="files-up" title="Up one folder">↑</button> <span class="files-path"> </span> <button type="button" class="files-refresh" title="Refresh">⟳</button>', 1), Tk = /* @__PURE__ */ Z('<input class="files-search" type="search" placeholder="Search workspace" aria-label="Search workspace"/> <button type="button" data-file-new="">New file</button>', 1), Ik = /* @__PURE__ */ Z('<input class="files-new-name" type="text" placeholder="Name" aria-label="New file name"/> <button type="button" data-root-new-file="">New file</button> <input class="files-new-name" type="text" placeholder="Folder" aria-label="New folder name"/> <button type="button" data-root-new-folder="">New folder</button>', 1), ju = /* @__PURE__ */ Z('<button type="button"><span> </span> <small> </small></button>'), Ok = /* @__PURE__ */ Z('<div class="file-row-head"><span>Name</span><span>Modified</span></div> <!>', 1), Mk = /* @__PURE__ */ Z('<div class="files-empty"><span>▱</span><b>No files yet</b><small>Create a text file or import one from your device.</small></div>'), Pk = /* @__PURE__ */ Z("<span>▤</span> <p>Select a file to preview it.</p>", 1), Nk = /* @__PURE__ */ Z("<span>◌</span> <p>Loading file from virtual storage…</p>", 1), zk = /* @__PURE__ */ Z("<span>⚠</span> <p>Could not read this file.</p> <small> </small>", 1), Ck = /* @__PURE__ */ Z('<div class="file-detail-top"><b> </b> <span><button type="button" data-file-download="">↓ Download</button> <button type="button" data-file-delete="">Delete</button></span></div> <textarea id="file-text" spellcheck="false"></textarea> <div class="file-detail-bottom"><small id="file-status"> </small> <button type="button" data-file-save="">Save</button></div>', 1), Dk = /* @__PURE__ */ Z('<section class="files-list" id="files-list"><!></section> <section id="file-detail"><!></section>', 1), $k = /* @__PURE__ */ Z('<div class="files-empty"><span>◌</span><b>Loading file system…</b></div>'), Lk = /* @__PURE__ */ Z('<div class="files-empty"><span>⚠</span><b>Could not list this folder.</b><small> </small></div>'), Rk = /* @__PURE__ */ Z('<div class="file-row-head"><span>Name</span><span>Size / Type</span></div> <!>', 1), Fk = /* @__PURE__ */ Z('<div class="files-empty"><span>▱</span><b>This folder is empty</b></div>'), Hk = /* @__PURE__ */ Z("<span>▤</span> <p>Select a file to view or edit it. Open files include the HummingOS desktop files and application files.</p>", 1), jk = /* @__PURE__ */ Z("<span>◌</span> <p>Loading file…</p>", 1), Bk = /* @__PURE__ */ Z('<div class="file-detail-top"><b> </b> <span><button type="button" data-root-download="">↓ Download</button> <button type="button" data-root-delete="">Delete</button></span></div> <p class="files-binary-note"> </p>', 1), Uk = /* @__PURE__ */ Z('<p class="files-root-error" role="alert"> </p>'), Zk = /* @__PURE__ */ Z('<div class="file-detail-top"><b> </b> <span><button type="button" data-root-download="">↓ Download</button> <button type="button" data-root-delete="">Delete</button></span></div> <!> <textarea id="root-file-text" spellcheck="false"></textarea> <div class="file-detail-bottom"><small id="root-file-status"> </small> <button type="button" data-root-save=""> </button></div>', 1), Wk = /* @__PURE__ */ Z('<section class="files-list files-root-list" id="files-root-list"><!></section> <section><!></section>', 1), Gk = /* @__PURE__ */ Z('<div class="files-app"><div class="files-toolbar"><div class="files-breadcrumb"><!></div> <div class="files-toolbar-actions"><!> <button type="button" data-file-import="">Import</button> <input id="file-import" type="file" multiple="" hidden=""/></div></div> <div class="files-content"><aside><b>Places</b> <button type="button" data-files-view="workspace">Home</button> <button type="button" data-files-view="root">Root file system</button> <small>Storage</small> <em> </em> <small> </small> <em> </em></aside> <!></div> <div class="files-foot"><span> </span><span> </span></div></div>');
function qk(e, t) {
  ot(t, !0);
  let r = /* @__PURE__ */ G(null), n = /* @__PURE__ */ G(null), i = /* @__PURE__ */ G(""), o = /* @__PURE__ */ G(!1), s = /* @__PURE__ */ G(""), a = /* @__PURE__ */ G(""), l = /* @__PURE__ */ G(""), c, f = null, d = /* @__PURE__ */ G("workspace"), p = /* @__PURE__ */ G(He([])), h = /* @__PURE__ */ G(""), m = /* @__PURE__ */ G(!1), g = /* @__PURE__ */ G(""), v = /* @__PURE__ */ G(null), _ = /* @__PURE__ */ G(""), S = /* @__PURE__ */ G(!1), b = /* @__PURE__ */ G(""), k = /* @__PURE__ */ G(!1), y = /* @__PURE__ */ G(""), I = /* @__PURE__ */ G("");
  const T = /* @__PURE__ */ ye(() => u(n) ?? t.controller.files), D = /* @__PURE__ */ ye(() => t.controller.files.find((j) => j.id === u(r)) || null), z = /* @__PURE__ */ ye(() => t.controller.storage?.opfsAvailable ? "OPFS file contents" : "IndexedDB file contents"), R = /* @__PURE__ */ ye(() => u(p).find((j) => j.key === u(v)) || null);
  function B(j) {
    const V = String(j || "").replace(/\.cache$/i, "");
    return /\.(txt|md|json|html?|css|js|mjs|cjs|ts|tsx|jsx|csv|xml|svg|log|yaml|yml|toml|ini|conf|cfg|sh|map|webmanifest)$/i.test(V);
  }
  function ie() {
    return t.controller.storage;
  }
  function K(j, V) {
    return (j ? j.replace(/\/+$/, "") + "/" : "") + V;
  }
  async function P(j = u(h)) {
    const V = ie();
    if (A(h, j, !0), A(v, null), A(_, ""), A(g, ""), A(S, !1), !V?.vfsList) {
      A(g, "The file system is not ready yet."), A(p, [], !0);
      return;
    }
    A(m, !0);
    try {
      A(p, await V.vfsList(j), !0);
    } catch (_e) {
      A(g, _e instanceof Error ? _e.message : String(_e), !0), A(p, [], !0);
    } finally {
      A(m, !1);
    }
  }
  async function ee(j) {
    if (j.kind === "dir") {
      await P(j.path);
      return;
    }
    if (A(v, j.key, !0), A(_, ""), A(g, ""), A(b, ""), A(S, !B(j.name)), !u(S)) {
      A(o, !0);
      try {
        const V = await ie().vfsReadText(j.path);
        u(v) === j.key && A(_, V, !0);
      } catch (V) {
        u(v) === j.key && A(g, V instanceof Error ? V.message : String(V), !0);
      } finally {
        u(v) === j.key && A(o, !1);
      }
    }
  }
  async function re() {
    const j = u(R);
    if (!(!j || j.kind !== "file")) {
      A(k, !0);
      try {
        const V = await ie().vfsWriteText(j.path, u(_));
        j.indexedId && await t.controller.saveWorkspaceFile({
          id: j.indexedId,
          name: j.name,
          content: u(_),
          mime: "text/plain"
        }), A(b, "Saved · " + String(V?.backend || j.backend).toUpperCase()), await P(u(h)), A(v, j.key, !0), t.controller.refreshDesktopItems();
      } catch (V) {
        A(g, V instanceof Error ? V.message : String(V), !0), A(b, "");
      } finally {
        A(k, !1);
      }
    }
  }
  async function ue() {
    const j = u(R);
    if (j && await t.controller.confirm({
      title: "Delete " + j.name + "?",
      message: "This removes the item from the virtual file system.",
      confirmLabel: "Delete",
      danger: !0
    }))
      try {
        await ie().vfsDelete(j.path), await P(u(h)), t.controller.refreshDesktopItems();
      } catch (V) {
        A(g, V instanceof Error ? V.message : String(V), !0);
      }
  }
  async function Se() {
    const j = u(y).trim();
    if (j)
      try {
        await ie().vfsWriteText(K(u(h), j), ""), A(y, ""), await P(u(h)), t.controller.refreshDesktopItems();
      } catch (V) {
        A(g, V instanceof Error ? V.message : String(V), !0);
      }
  }
  async function X() {
    const j = u(I).trim();
    if (j)
      try {
        await ie().vfsMakeDir(K(u(h), j)), A(I, ""), await P(u(h)), t.controller.refreshDesktopItems();
      } catch (V) {
        A(g, V instanceof Error ? V.message : String(V), !0);
      }
  }
  async function J() {
    const j = u(R);
    if (j)
      try {
        const V = await ie().vfsReadBlob(j.path);
        t.controller.downloadBlob(j.name, V);
      } catch (V) {
        A(g, V instanceof Error ? V.message : String(V), !0);
      }
  }
  function pe() {
    if (!u(h)) return;
    const j = u(h).split("/").filter(Boolean);
    j.pop(), P(j.join("/"));
  }
  async function ve(j) {
    A(r, j, !0), A(i, ""), A(s, "");
    const V = t.controller.files.find((_e) => _e.id === j);
    if (V) {
      if (typeof V.content == "string") {
        A(i, V.content, !0);
        return;
      }
      A(o, !0);
      try {
        const _e = await t.controller.readWorkspaceContent(j);
        u(r) === j && A(i, _e, !0);
      } catch (_e) {
        u(r) === j && A(s, _e instanceof Error ? _e.message : String(_e), !0);
      } finally {
        u(r) === j && A(o, !1);
      }
    }
  }
  async function he() {
    try {
      const j = await t.controller.createWorkspaceFile("Untitled " + (t.controller.files.length + 1) + ".txt", "");
      A(n, null), A(l, ""), await ve(j.id);
    } catch (j) {
      t.controller.showToast("Could not create the file: " + (j instanceof Error ? j.message : String(j)), "error");
    }
  }
  async function Me(j) {
    const V = j.currentTarget, _e = Array.from(V.files || []);
    if (_e.length) {
      for (const kt of _e) try {
        const Be = await t.controller.importWorkspaceFile(kt);
        A(n, null), await ve(Be.id);
      } catch (Be) {
        t.controller.showToast(Be instanceof Error ? Be.message : String(Be), "error");
      }
      V.value = "";
    }
  }
  function oe() {
    f && clearTimeout(f);
    const j = u(l);
    f = setTimeout(async () => {
      if (u(l) === j)
        try {
          const V = await t.controller.searchWorkspace(j);
          A(n, j.trim() ? V : null, !0);
        } catch {
          A(n, t.controller.files.filter((V) => V.name.toLowerCase().includes(j.toLowerCase())), !0);
        }
    }, 110);
  }
  async function me() {
    const j = u(D);
    if (j)
      try {
        await t.controller.saveWorkspaceFile({
          id: j.id,
          name: j.name,
          content: u(i),
          mime: j.mime || "text/plain"
        }), A(a, "Saved · " + (t.controller.storage?.opfsAvailable ? "OPFS" : "IndexedDB"));
      } catch (V) {
        t.controller.showToast("Could not save the file: " + (V instanceof Error ? V.message : String(V)), "error");
      }
  }
  async function Ae() {
    const j = u(D);
    if (j)
      try {
        await t.controller.deleteWorkspaceFile(j.id), A(r, null), A(n, null), A(a, "");
      } catch (V) {
        t.controller.showToast("Could not delete the file: " + (V instanceof Error ? V.message : String(V)), "error");
      }
  }
  async function Fe() {
    const j = u(D);
    if (j)
      try {
        const V = typeof j.content == "string" ? j.content : u(i) || await t.controller.readWorkspaceContent(j.id), _e = j.mime || "text/plain";
        t.controller.downloadBlob(j.name, new Blob([V], { type: _e }));
      } catch (V) {
        t.controller.showToast("Could not download the file: " + (V instanceof Error ? V.message : String(V)), "error");
      }
  }
  function ae(j) {
    const V = Number(j) || 0;
    return V ? V < 1024 ? V + " B" : V < 1048576 ? (V / 1024).toFixed(1) + " KB" : (V / 1048576).toFixed(1) + " MB" : "";
  }
  function ge(j) {
    A(d, j, !0), j === "root" && P();
  }
  yi(() => {
    f && clearTimeout(f);
  });
  var Le = Gk(), Ne = E(Le), Ze = E(Ne), gt = E(Ze), M = (j) => {
    var V = Ak();
    F(j, V);
  }, te = (j) => {
    var V = Ek(), _e = dt(V), kt = w(_e, 2), Be = L(kt), sr = w(kt, 2);
    Q(() => {
      _e.disabled = !u(h), $(Be, `/${u(h) ?? ""}`);
    }), C("click", _e, pe), C("click", sr, () => P(u(h))), F(j, V);
  };
  de(gt, (j) => {
    u(d) === "workspace" ? j(M) : j(te, -1);
  }), x(Ze);
  var we = w(Ze, 2), O = E(we), W = (j) => {
    var V = Tk(), _e = dt(V);
    Ve(_e);
    var kt = w(_e, 2);
    C("input", _e, oe), hr(_e, () => u(l), (Be) => A(l, Be)), C("click", kt, he), F(j, V);
  }, fe = (j) => {
    var V = Ik(), _e = dt(V);
    Ve(_e);
    var kt = w(_e, 2), Be = w(kt, 2);
    Ve(Be);
    var sr = w(Be, 2);
    hr(_e, () => u(y), (Rt) => A(y, Rt)), C("click", kt, Se), hr(Be, () => u(I), (Rt) => A(I, Rt)), C("click", sr, X), F(j, V);
  };
  de(O, (j) => {
    u(d) === "workspace" ? j(W) : j(fe, -1);
  });
  var ze = w(O, 2), We = w(ze, 2);
  Xe(We, (j) => c = j, () => c), x(we), x(Ne);
  var De = w(Ne, 2), Ge = E(De), wt = w(E(Ge), 2);
  let xr;
  var Mn = w(wt, 2);
  let Pn;
  var ir = w(Mn, 4), Ye = L(ir, !0), vt = w(ir, 2), Br = L(vt, !0), Lt = w(vt, 2), Ar = L(Lt);
  x(Ge);
  var Er = w(Ge, 2), Nt = (j) => {
    var V = Dk(), _e = dt(V), kt = E(_e), Be = (je) => {
      var ut = Ok(), ke = w(dt(ut), 2);
      Je(ke, 17, () => u(T), (Pe) => Pe.id, (Pe, rt) => {
        var qe = ju();
        let at;
        var ft = E(qe), _t = L(ft), Tt = w(ft, 2), It = L(Tt, !0);
        x(qe), Q((qt) => {
          at = Re(qe, 1, "file-row", null, at, { selected: u(rt).id === u(r) }), se(qe, "data-file-select", u(rt).id), $(_t, `▤　${u(rt).name ?? ""}`), $(It, qt);
        }, [() => new Date(u(rt).updated || Date.now()).toLocaleDateString()]), C("click", qe, () => ve(u(rt).id)), F(Pe, qe);
      }), F(je, ut);
    }, sr = (je) => {
      var ut = Mk();
      F(je, ut);
    };
    de(kt, (je) => {
      u(T).length ? je(Be) : je(sr, -1);
    }), x(_e);
    var Rt = w(_e, 2);
    let tn;
    var Ur = E(Rt), rn = (je) => {
      var ut = Pk();
      Qt(2), F(je, ut);
    }, Cn = (je) => {
      var ut = Nk();
      Qt(2), F(je, ut);
    }, ti = (je) => {
      var ut = zk(), ke = w(dt(ut), 4), Pe = L(ke, !0);
      Q(() => $(Pe, u(s))), F(je, ut);
    }, nn = (je) => {
      var ut = Ck(), ke = dt(ut), Pe = E(ke), rt = L(Pe, !0), qe = w(Pe, 2), at = E(qe), ft = w(at, 2);
      x(qe), x(ke);
      var _t = w(ke, 2);
      Dc(_t);
      var Tt = w(_t, 2), It = E(Tt), qt = L(It, !0), Ft = w(It, 2);
      x(Tt), Q(() => {
        $(rt, u(D).name), $(qt, u(a) || "Saved in " + (t.controller.storage?.opfsAvailable ? "OPFS" : "IndexedDB"));
      }), C("click", at, Fe), C("click", ft, Ae), hr(_t, () => u(i), (Tr) => A(i, Tr)), C("click", Ft, me), F(je, ut);
    };
    de(Ur, (je) => {
      u(D) ? u(o) ? je(Cn, 1) : u(s) ? je(ti, 2) : je(nn, -1) : je(rn);
    }), x(Rt), Q((je) => tn = Re(Rt, 1, "file-detail", null, tn, { "has-file": je }), [() => !!u(D)]), F(j, V);
  }, Et = (j) => {
    var V = Wk(), _e = dt(V), kt = E(_e), Be = (ke) => {
      var Pe = $k();
      F(ke, Pe);
    }, sr = (ke) => {
      var Pe = Lk(), rt = w(E(Pe), 2), qe = L(rt, !0);
      x(Pe), Q(() => $(qe, u(g))), F(ke, Pe);
    }, Rt = (ke) => {
      var Pe = Rk(), rt = w(dt(Pe), 2);
      Je(rt, 17, () => u(p), (qe) => qe.key, (qe, at) => {
        var ft = ju();
        let _t;
        var Tt = E(ft), It = L(Tt, !0), qt = w(Tt, 2), Ft = L(qt, !0);
        x(ft), Q((Tr) => {
          _t = Re(ft, 1, "file-row", null, _t, { selected: u(at).key === u(v) }), se(ft, "data-root-entry", u(at).path), $(It, u(at).kind === "dir" ? "▸　" + u(at).name + "/" : "▤　" + u(at).name), $(Ft, Tr);
        }, [() => u(at).kind === "dir" ? "Folder" : ae(u(at).size) || u(at).backend || ""]), C("click", ft, () => ee(u(at))), F(qe, ft);
      }), F(ke, Pe);
    }, tn = (ke) => {
      var Pe = Fk();
      F(ke, Pe);
    };
    de(kt, (ke) => {
      u(m) ? ke(Be) : u(g) ? ke(sr, 1) : u(p).length ? ke(Rt, 2) : ke(tn, -1);
    }), x(_e);
    var Ur = w(_e, 2);
    let rn;
    var Cn = E(Ur), ti = (ke) => {
      var Pe = Hk();
      Qt(2), F(ke, Pe);
    }, nn = (ke) => {
      var Pe = jk();
      Qt(2), F(ke, Pe);
    }, je = (ke) => {
      var Pe = Bk(), rt = dt(Pe), qe = E(rt), at = L(qe, !0), ft = w(qe, 2), _t = E(ft), Tt = w(_t, 2);
      x(ft), x(rt);
      var It = w(rt, 2), qt = L(It);
      Q((Ft) => {
        $(at, u(R).name), $(qt, `This is a binary file and cannot be edited as text. Size: ${Ft ?? ""}.`);
      }, [() => ae(u(R).size)]), C("click", _t, J), C("click", Tt, ue), F(ke, Pe);
    }, ut = (ke) => {
      var Pe = Zk(), rt = dt(Pe), qe = E(rt), at = L(qe, !0), ft = w(qe, 2), _t = E(ft), Tt = w(_t, 2);
      x(ft), x(rt);
      var It = w(rt, 2), qt = (Ln) => {
        var fo = Uk(), Ai = L(fo, !0);
        Q(() => $(Ai, u(g))), F(Ln, fo);
      };
      de(It, (Ln) => {
        u(g) && Ln(qt);
      });
      var Ft = w(It, 2);
      Dc(Ft);
      var Tr = w(Ft, 2), ri = E(Tr), xi = L(ri, !0), Dn = w(ri, 2), $n = L(Dn, !0);
      x(Tr), Q(() => {
        $(at, u(R).name), $(xi, u(b) || "Path: /" + u(R).path), Dn.disabled = u(k), $($n, u(k) ? "Saving…" : "Save");
      }), C("click", _t, J), C("click", Tt, ue), hr(Ft, () => u(_), (Ln) => A(_, Ln)), C("click", Dn, re), F(ke, Pe);
    };
    de(Cn, (ke) => {
      !u(R) || u(R).kind !== "file" ? ke(ti) : u(o) ? ke(nn, 1) : u(S) ? ke(je, 2) : ke(ut, -1);
    }), x(Ur), Q((ke) => rn = Re(Ur, 1, "file-detail", null, rn, { "has-file": ke }), [() => !!(u(R) && u(R).kind === "file")]), F(j, V);
  };
  de(Er, (j) => {
    u(d) === "workspace" ? j(Nt) : j(Et, -1);
  }), x(De);
  var Gt = w(De, 2), en = E(Gt), or = L(en, !0), Nn = w(en), zn = L(Nn, !0);
  x(Gt), x(Le), Q(() => {
    xr = Re(wt, 1, "", null, xr, { active: u(d) === "workspace" }), Pn = Re(Mn, 1, "", null, Pn, { active: u(d) === "root" }), $(Ye, u(z)), $(Br, t.controller.storage?.opfsAvailable ? "OPFS root: /" : "IndexedDB VFS: /"), $(Ar, `${t.controller.files.length ?? ""} workspace files`), $(or, u(d) === "workspace" ? t.controller.files.length + " workspace files" : u(p).length + " items in /" + u(h)), $(zn, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB");
  }), C("click", ze, () => c?.click()), C("change", We, Me), C("click", wt, () => ge("workspace")), C("click", Mn, () => ge("root")), F(e, Le), st();
}
xt([
  "click",
  "input",
  "change"
]);
var Vk = /* @__PURE__ */ Z('<button type="button"> </button>'), Jk = /* @__PURE__ */ Z('<div class="calculator-app"><input class="calculator-display" id="calc-display" readonly=""/> <div class="calculator-keys"></div></div>');
function Kk(e, t) {
  ot(t, !0);
  let r = /* @__PURE__ */ G("");
  const n = /* @__PURE__ */ ye(() => u(r) || "0");
  function i(p) {
    if (!/^[\d\s()+\-*/%.]+$/.test(p)) throw new Error("Invalid input");
    const h = p.match(/(?:\d+\.?\d*|\.\d+)|[()+\-*/%]/g);
    if (!h || h.join("") !== p.replace(/\s+/g, "")) throw new Error("Invalid input");
    const m = [], g = [], v = {
      "+": 1,
      "-": 1,
      "*": 2,
      "/": 2,
      "%": 2,
      neg: 3
    };
    let _ = "start";
    const S = () => {
      const b = g.pop();
      if (b === "neg") {
        m.push(-m.pop());
        return;
      }
      const k = m.pop(), y = m.pop();
      if (y === void 0 || k === void 0) throw new Error("Incomplete expression");
      m.push(b === "+" ? y + k : b === "-" ? y - k : b === "*" ? y * k : b === "/" ? y / k : y % k);
    };
    for (const b of h) if (/^\d/.test(b) || /^\.\d/.test(b))
      m.push(Number(b)), _ = "value";
    else if (b === "(")
      g.push(b), _ = "open";
    else if (b === ")") {
      for (; g.length && g.at(-1) !== "("; ) S();
      if (g.pop() !== "(") throw new Error("Mismatched parentheses");
      _ = "value";
    } else {
      let k = b;
      if (k === "-" && [
        "start",
        "operator",
        "open"
      ].includes(_) && (k = "neg"), k !== "neg") for (; g.length && g.at(-1) !== "(" && (v[g.at(-1)] || 0) >= (v[k] || 0); ) S();
      g.push(k), _ = "operator";
    }
    for (; g.length; ) {
      if (g.at(-1) === "(") throw new Error("Mismatched parentheses");
      S();
    }
    if (m.length !== 1 || !Number.isFinite(m[0])) throw new Error("Cannot calculate");
    return Number(m[0].toPrecision(11)).toString();
  }
  function o(p) {
    if (p === "C") A(r, "");
    else if (p === "⌫") A(r, u(r).slice(0, -1), !0);
    else if (p === "=") try {
      A(r, i(u(r)), !0);
    } catch {
      a();
    }
    else p === "±" ? A(r, u(r).startsWith("-") ? u(r).slice(1) : "-" + u(r), !0) : A(r, u(r) + ({
      "÷": "/",
      "×": "*",
      "−": "-"
    }[p] || p));
  }
  let s = /* @__PURE__ */ G("");
  function a() {
    A(s, "Error"), A(r, ""), setTimeout(() => {
      A(s, "");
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
  var c = Jk(), f = E(c);
  Ve(f);
  var d = w(f, 2);
  Je(d, 21, () => l, (p) => p[0], (p, h) => {
    var m = Vk(), g = L(m, !0);
    Q(() => {
      Re(m, 1, Vr(u(h)[1])), se(m, "data-calc", u(h)[0]), $(g, u(h)[0]);
    }), C("click", m, () => o(u(h)[0])), F(p, m);
  }), x(d), x(c), Q(() => Do(f, u(s) || u(n))), F(e, c), st();
}
xt(["click"]);
var Yk = `                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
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
                                                                      ..`, Xk = "hummingos.terminal.fs.v1", St = "/home/hummingbird", Fo = St + "/Workspace", Oo = [
  "/",
  "/home",
  St,
  Fo,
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
], Bu = [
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
], Uu = 0;
function Qk() {
  return Uu += 1, Uu;
}
function e1() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function Zu(e, t) {
  return {
    id: Qk(),
    kind: e,
    text: t
  };
}
function t1(e) {
  return "[" + String(e?.time || "") + "] " + String(e?.level || "INFO").toUpperCase() + " " + String(e?.message || "") + (e?.detail ? "  " + String(e.detail) : "");
}
var r1 = class {
  api;
  home = St;
  workspace = Fo;
  baseDirs = Oo;
  commandNames = Bu;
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
    return Oo.includes(e) || this.vfs.directories.includes(e);
  }
  saveVfs() {
    this.vfs.history = this.vfs.history.slice(-300), this.api.write(Xk, {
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
    for (const r of [...Oo, ...this.vfs.directories]) this.parentPath(r) === e && t.set(this.baseName(r) + "/", "directory");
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
      const i = this.api.getFiles(), o = this.workspaceMetadata(e), s = this.api.storage;
      if (o && s) {
        const a = await s.writeFile({
          id: o.id,
          name: o.name,
          content: n,
          mime: o.mime || "text/plain",
          updated: Date.now()
        });
        Object.assign(o, a, { content: n });
      } else if (o)
        o.content = n, o.updated = Date.now(), this.api.write("hummingos.desktop.files.v1", i);
      else {
        const a = s ? await s.createFile(this.baseName(e), n) : {
          id: e1(),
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
      const o = this.parentPath(r);
      if (!o || !this.isDirectory(o)) throw new Error("mkdir: cannot create directory '" + e + "': No such file or directory");
      this.vfs.directories.push(r);
    }
    this.saveVfs();
  }
  async executeCommand(e) {
    const t = [...e];
    if (!t.length) return "";
    const r = t.shift(), n = t.filter((s) => s.startsWith("-")).join(""), i = t.filter((s) => !s.startsWith("-")), o = i[0];
    if (r === "help" || r === "man") return `Navigation: cd [dir], pwd, ls [-la] [path], tree [path]
Files: cat, head, tail, wc, grep, find, touch, mkdir [-p], rm [-r], rmdir, cp, mv
Editor: nano [options] [file...] (GNU nano 9.4, WebAssembly)
Shell: echo, printf, history, clear, redirection (>, >>)
System: date, cal, whoami, hostname, uname, env, export, uptime, df, free, hummingfetch
Apps: apps, open [app], files, version, exit
Workspace files are stored in ~/Workspace. This browser terminal does not execute host binaries.`;
    if (r === "pwd") return this.cwdPath;
    if (r === "cd") {
      const s = t[0], a = s === "-" ? this.previousCwd : this.resolvePath(s || "/home/hummingbird");
      return this.isDirectory(a) ? (this.previousCwd = this.cwdPath, this.cwdPath = a, "") : "cd: " + (s || "/home/hummingbird") + ": No such file or directory";
    }
    if (r === "ls") {
      const s = i.length ? i.map((a) => this.resolvePath(a)) : [this.cwdPath];
      return s.map((a) => {
        const l = this.directoryEntries(a);
        return n.includes("a") && l.unshift("../", "./"), s.length > 1 ? a + `:
` + l.join("  ") : l.join("  ");
      }).join(`
`);
    }
    if (r === "tree") {
      const s = this.resolvePath(o || this.cwdPath), a = [s], l = (c, f, d) => {
        if (d > 5) return;
        const p = this.directoryEntries(c);
        p.forEach((h, m) => {
          const g = m === p.length - 1, v = h.endsWith("/");
          a.push(f + (g ? "└── " : "├── ") + h), v && l(this.resolvePath(c === "/" ? "/" + h.slice(0, -1) : c + "/" + h.slice(0, -1)), f + (g ? "    " : "│   "), d + 1);
        });
      };
      return l(s, "", 0), a.join(`
`);
    }
    if (r === "cat" || r === "less") {
      if (!i.length) return r + ": missing file operand";
      const s = [];
      for (const a of i) s.push(await this.readVirtualFile(this.resolvePath(a)));
      return s.join(`
`);
    }
    if (r === "head" || r === "tail" || r === "wc") {
      if (!o) return r + ": missing file operand";
      const s = await this.readVirtualFile(this.resolvePath(o)), a = s.split(`
`);
      return r === "head" ? a.slice(0, 10).join(`
`) : r === "tail" ? a.slice(-10).join(`
`) : a.length + " lines  " + s.split(/\s+/).filter(Boolean).length + " words  " + s.length + " bytes  " + o;
    }
    if (r === "grep")
      return i.length < 2 ? "grep: usage: grep [pattern] [file]" : (await this.readVirtualFile(this.resolvePath(i[1]))).split(`
`).filter((s) => s.includes(i[0])).join(`
`);
    if (r === "find") {
      const s = this.resolvePath(i[0] || this.cwdPath), a = t.indexOf("-name"), l = a >= 0 && t[a + 1] || "*", c = [], f = (d) => {
        for (const p of this.directoryEntries(d)) {
          const h = p.endsWith("/"), m = p.replace(/\/$/, ""), g = this.resolvePath(d === "/" ? "/" + m : d + "/" + m);
          (l === "*" || m.includes(l.replace(/\*/g, ""))) && c.push(g), h && f(g);
        }
      };
      return f(s), c.join(`
`);
    }
    if (r === "mkdir") {
      if (!i.length) return "mkdir: missing operand";
      for (const s of i) this.makeDirectory(this.resolvePath(s), n.includes("p"));
      return "";
    }
    if (r === "touch") {
      if (!i.length) return "touch: missing file operand";
      for (const s of i) {
        const a = this.resolvePath(s);
        this.exists(a) || await this.writeVirtualFile(a, "", !1);
      }
      return "";
    }
    if (r === "rm" || r === "rmdir") {
      if (!i.length) return r + ": missing operand";
      for (const s of i) {
        const a = this.resolvePath(s);
        if (a === "/" || a === "/home" || a === "/home/hummingbird") throw new Error("refusing to remove protected directory " + a);
        if (this.isDirectory(a)) {
          const l = this.directoryEntries(a);
          if (l.length && !n.includes("r")) throw new Error("rm: cannot remove '" + s + "': Is a directory (use -r)");
          if (r === "rmdir" && l.length) throw new Error("rmdir: failed to remove '" + s + "': Directory not empty");
          for (const c of l) {
            const f = this.resolvePath(a === "/" ? "/" + c.replace(/\/$/, "") : a + "/" + c.replace(/\/$/, ""));
            if (this.isDirectory(f)) {
              if (this.directoryEntries(f).length) throw new Error("rm: nested directory removal is not supported by this virtual shell");
              this.vfs.directories = this.vfs.directories.filter((d) => d !== f);
            } else await this.removeVirtualFile(f);
          }
          this.vfs.directories = this.vfs.directories.filter((c) => c !== a);
        } else if (this.exists(a)) await this.removeVirtualFile(a);
        else if (!n.includes("f")) throw new Error("rm: cannot remove '" + s + "': No such file or directory");
      }
      return this.saveVfs(), "";
    }
    if (r === "cp" || r === "mv") {
      if (i.length < 2) return r + ": missing file operand";
      const s = this.resolvePath(i[0]), a = this.resolvePath(i[1]), l = this.isDirectory(a) ? this.resolvePath(a + "/" + this.baseName(s)) : a;
      return await this.writeVirtualFile(l, await this.readVirtualFile(s), !1), r === "mv" && await this.removeVirtualFile(s), "";
    }
    if (r === "echo") return t.join(" ");
    if (r === "printf") return t.join(" ").split("\\n").join(`
`).split("\\t").join("	");
    if (r === "clear" || r === "reset") return "__CLEAR__";
    if (r === "date") return (/* @__PURE__ */ new Date()).toString();
    if (r === "cal") {
      const s = /* @__PURE__ */ new Date(), a = s.getFullYear(), l = s.getMonth(), c = new Date(a, l, 1).getDay(), f = new Date(a, l + 1, 0).getDate();
      let d = `Su Mo Tu We Th Fr Sa
` + "   ".repeat(c);
      for (let p = 1; p <= f; p++)
        d += String(p).padStart(2, " ") + " ", (c + p) % 7 === 0 && (d += `
`);
      return s.toLocaleString(void 0, {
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
    }).map(([s, a]) => s + "=" + a).join(`
`);
    if (r === "export") {
      for (const s of t) {
        const a = s.indexOf("=");
        a > 0 && (this.environment[s.slice(0, a)] = s.slice(a + 1));
      }
      return "";
    }
    if (r === "history") return this.vfs.history.map((s, a) => String(a + 1).padStart(4, " ") + "  " + s).join(`
`);
    if (r === "which" || r === "whereis") return i.map((s) => Bu.includes(s) ? "/usr/bin/" + s : s + ": not found").join(`
`);
    if (r === "apps") return this.api.apps.map((s) => s.id + "  " + s.name).join(`
`);
    if (r === "files") return this.api.getFiles().map((s) => s.name).join(`
`) || "No workspace files.";
    if (r === "open")
      return o ? this.api.apps.some((s) => s.id === o) ? (this.api.openApp(o), "Opening " + o) : "open: application not found: " + o : "open: missing application name";
    if (r === "version") return "HummingOS JavaScript desktop";
    if (r === "uptime") {
      const s = Math.floor((Date.now() - this.startedAt) / 1e3);
      return "up " + Math.floor(s / 3600) + " hours, " + Math.floor(s % 3600 / 60) + " minutes";
    }
    if (r === "hummingfetch" || r === "neofetch") {
      const s = typeof navigator < "u" ? navigator : {}, a = String(s.userAgent || ""), l = /Edg\//.test(a) ? "Microsoft Edge" : /Firefox\//.test(a) ? "Firefox" : /Chrome\//.test(a) ? "Chromium" : /Safari\//.test(a) ? "Safari" : "Unknown browser", c = typeof screen < "u", f = ((c ? screen.width : void 0) || "unknown") + " × " + ((c ? screen.height : void 0) || "unknown") + " CSS px", d = s.hardwareConcurrency ? s.hardwareConcurrency + " logical threads" : "not exposed", p = s.deviceMemory ? s.deviceMemory + " GiB reported" : "not exposed", h = Math.max(0, Math.floor((Date.now() - this.startedAt) / 1e3)), m = h < 60 ? h + " seconds" : Math.floor(h / 60) + "m " + h % 60 + "s", g = [
        "hummingbird@hummingos",
        "----------------------",
        "OS: HummingOS JavaScript Desktop",
        "Release: Browser-hosted desktop",
        "Host: " + (s.userAgentData?.platform || s.platform || "Browser device"),
        "Kernel: Browser JavaScript runtime",
        "Shell: HummingOS virtual shell",
        "Terminal: HummingOS Console",
        "Display: " + f,
        "Browser: " + l,
        "CPU: " + d,
        "Memory: " + p,
        "Desktop: HummingOS window manager",
        "Theme: " + this.api.getTheme(),
        "Storage: OPFS + IndexedDB",
        "Filesystem: Virtual shell + Workspace",
        "Workspace: " + Fo,
        "Applications: " + this.api.apps.length + " available",
        "Session: " + m,
        "Mode: JavaScript userspace"
      ], v = Yk.split(`
`);
      for (; v.length && !v[0].trim(); ) v.shift();
      for (let S = 0; S < v.length; S++) v[S] = v[S].replace(/\s+$/, "");
      const _ = Math.max(...v.map((S) => S.length)) + 4;
      return Array.from({ length: Math.max(v.length, g.length) }, (S, b) => (v[b] || "").padEnd(_) + (g[b] || "")).join(`
`);
    }
    if (r === "df" || r === "du" || r === "free") {
      let s = null;
      try {
        s = await (typeof navigator < "u" ? navigator : null)?.storage?.estimate?.() || null;
      } catch {
        s = null;
      }
      if (!s) return "Browser storage estimate is unavailable.";
      const a = (l) => (Number(l || 0) / 1048576).toFixed(1) + " MiB";
      return "Origin storage used: " + a(s.usage) + " / " + a(s.quota);
    }
    return r === "file" ? i.map((s) => {
      const a = this.resolvePath(s);
      return this.exists(a) ? (this.isDirectory(a) ? "directory: " : "regular file: ") + a : "cannot open '" + s + "': No such file";
    }).join(`
`) : r === "stat" ? i.map((s) => {
      const a = this.resolvePath(s), l = this.workspaceMetadata(a);
      return this.exists(a) ? "  File: " + a + `
  Type: ` + (this.isDirectory(a) ? "directory" : "regular file") + `
  Size: ` + (l?.size ?? (this.vfs.files[a] || "").length) + " bytes" : "stat: cannot stat '" + s + "': No such file or directory";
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
    const e = Array.from(/* @__PURE__ */ new Set([...Oo, ...this.vfs.directories])), t = {};
    for (const [r, n] of Object.entries(this.vfs.files)) t[r] = String(n);
    for (const r of this.api.getFiles()) {
      if (!(typeof r.content == "string" || /^text\//i.test(r.mime || "") || /\.(txt|md|json|html?|css|js|mjs|ts|csv|xml|svg|log|yaml|yml|toml|ini|conf|sh|py|c|h|cpp|rs|go|nanorc)$/i.test(r.name || ""))) continue;
      const n = Fo + "/" + r.name;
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
    let i = "", o = !1;
    n >= 0 && (o = r[n] === ">>", i = r[n + 1] || "", r.splice(n));
    const s = r[0];
    if (s === "nano") return {
      entries: [],
      clear: !1,
      run: {
        kind: "nano",
        args: r.slice(1),
        cwd: this.cwdPath
      }
    };
    const a = s === "clear" || s === "reset", l = [];
    try {
      let c = await this.executeCommand(r);
      if (n >= 0) {
        if (!i) throw new Error("syntax error: missing file name after redirection");
        await this.writeVirtualFile(this.resolvePath(i), c, o), c = "";
      }
      if (c === "__CLEAR__") return {
        entries: [],
        clear: !0
      };
      c && l.push(Zu(s === "hummingfetch" || s === "neofetch" ? "hummingfetch" : "result", c));
    } catch (c) {
      return l.push(Zu("error", c instanceof Error ? c.message : String(c))), {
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
function n1(e) {
  return new r1(e);
}
function Ji(e) {
  return new URL(e, document.baseURI).href;
}
var Mo = null, Po = null;
function cl(e) {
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
function i1(e) {
  return new Promise((t) => {
    if (document.querySelector(`link[data-humming-asset="${e}"]`)) {
      t();
      return;
    }
    const r = document.createElement("link");
    r.rel = "stylesheet", r.href = e, r.dataset.hummingAsset = e, r.onload = () => t(), r.onerror = () => t(), document.head.append(r);
  });
}
function o1() {
  return Mo || (Mo = (async () => {
    const e = i1(Ji("./assets/xterm/xterm.css"));
    if (await cl(Ji("./assets/xterm/xterm.js")), await cl(Ji("./assets/xterm/addon-fit.js")), await e, !window.Terminal) throw new Error("The terminal emulator did not load.");
  })().catch((e) => {
    throw Mo = null, e;
  })), Mo;
}
function ah() {
  return Po || (Po = cl(Ji("./assets/nano/nano.js")).then(() => {
    if (!window.createNanoModule) throw new Error("The GNU nano module did not load.");
  }).catch((e) => {
    throw Po = null, e;
  })), Po;
}
var Cr = null;
async function s1() {
  return await ah(), window.createNanoModule({
    nanoHooks: {
      readByte: () => Cr ? Cr.readByte() : Promise.resolve(-1),
      readPending: () => Cr ? Cr.readPending() : -1,
      write: (e, t) => Cr?.write(e, t)
    },
    locateFile: (e) => Ji("./assets/nano/" + e)
  });
}
async function a1(e) {
  const { shell: t, mount: r, onExit: n } = e;
  await Promise.all([o1(), ah()]);
  const i = window.Terminal;
  if (!i) throw new Error("The terminal emulator did not load.");
  const o = window.FitAddon, s = typeof o == "function" ? o : o?.FitAddon;
  if (!s) throw new Error("The terminal fit add-on did not load.");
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
  }), l = new s();
  a.loadAddon(l), a.open(r);
  const c = () => {
    try {
      l.fit();
    } catch {
    }
  };
  c(), requestAnimationFrame(c);
  const f = await s1(), d = await t.nanoMirror(), p = t.nanoSyncRoots(), h = new Set(d.directories);
  try {
    f.FS.mkdirTree("/home/hummingbird");
  } catch {
  }
  for (const J of d.directories) try {
    f.FS.mkdirTree(J);
  } catch {
  }
  for (const [J, pe] of Object.entries(d.files)) try {
    f.FS.readFile(J, { encoding: "utf8" }) !== pe && f.FS.writeFile(J, pe);
  } catch {
    try {
      f.FS.writeFile(J, pe);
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
  f.TTY?.default_tty_ops && (f.TTY.default_tty_ops.ioctl_tiocgwinsz = () => [a.rows, a.cols]);
  const g = [], v = [];
  let _ = !1, S = !1, b = !1, k = null, y = null;
  const I = new TextDecoder("utf-8"), T = new TextEncoder(), D = { dispose() {
  } }, z = { dispose() {
  } }, R = typeof ResizeObserver < "u" ? new ResizeObserver(() => ie()) : null;
  let B = 0;
  function ie() {
    _ || (B && cancelAnimationFrame(B), B = requestAnimationFrame(() => {
      B = 0, c();
    }));
  }
  function K(J) {
    if (!_)
      for (const pe of T.encode(J)) v.length ? v.shift()(pe) : g.push(pe);
  }
  function P() {
    v.length && v.shift()(-2);
  }
  const ee = {
    readByte() {
      return g.length ? Promise.resolve(g.shift()) : _ ? Promise.resolve(-1) : new Promise((J) => v.push(J));
    },
    readPending() {
      return g.length ? g.shift() : -1;
    },
    write(J, pe) {
      const ve = I.decode(pe, { stream: !0 });
      ve && (ve.includes("\x1B[?1049h") && (b = !0), a.write(ve), b && ve.includes("\x1B[?1049l") && !k && !_ && (k = setTimeout(() => {
        ue(0, "");
      }, 60)));
    }
  };
  Cr = ee, D.dispose = a.onData((J) => K(J)).dispose, z.dispose = a.onResize(() => {
    if (!(!S || _)) {
      try {
        f._nano_send_winch?.();
      } catch {
      }
      P();
    }
  }).dispose, R && R.observe(r);
  async function re() {
    const J = [], pe = [], ve = /* @__PURE__ */ new Set(), he = /* @__PURE__ */ new Map(), Me = (oe) => {
      let me = [];
      try {
        me = f.FS.readdir(oe);
      } catch {
        return;
      }
      for (const Ae of me) {
        if (Ae === "." || Ae === "..") continue;
        const Fe = oe === "/" ? "/" + Ae : oe + "/" + Ae;
        let ae;
        try {
          ae = f.FS.stat(Fe);
        } catch {
          continue;
        }
        if (f.FS.isDir(ae.mode))
          ve.has(Fe) || (ve.add(Fe), Me(Fe));
        else try {
          const ge = f.FS.readFile(Fe, { encoding: "utf8" });
          typeof ge == "string" && he.set(Fe, ge);
        } catch {
        }
      }
    };
    for (const oe of p) try {
      f.FS.isDir(f.FS.stat(oe).mode) && Me(oe);
    } catch {
    }
    for (const oe of ve)
      h.has(oe) || oe === "/home/hummingbird" || oe === "/home/hummingbird/Workspace" || oe === "/tmp" || t.nanoMakeDir(oe);
    for (const [oe, me] of he)
      if (!(oe.endsWith(".swp") || /\/\.[^/]+\.swp$/.test(oe)) && !(Object.prototype.hasOwnProperty.call(d.files, oe) && d.files[oe] === me))
        try {
          await t.nanoWrite(oe, me), J.push(oe);
        } catch {
        }
    for (const oe of Object.keys(d.files))
      if (!he.has(oe) && p.some((me) => oe === me || oe.startsWith(me + "/")))
        try {
          await t.nanoDelete(oe), pe.push(oe);
        } catch {
        }
    return {
      changed: J,
      removed: pe
    };
  }
  async function ue(J, pe) {
    if (_) return;
    _ = !0, S = !1, k && clearTimeout(k), y && clearTimeout(y), B && cancelAnimationFrame(B), R?.disconnect();
    try {
      D.dispose();
    } catch {
    }
    try {
      z.dispose();
    } catch {
    }
    for (const he of v.splice(0)) he(-1);
    Cr === ee && (Cr = null);
    let ve = [];
    try {
      const he = await re();
      ve = [...he.changed, ...he.removed];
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
      exitCode: J,
      message: pe,
      changed: ve
    });
  }
  try {
    a.focus();
  } catch {
  }
  const Se = t.nanoResolveArgs(e.args);
  S = !0;
  try {
    f.callMain(Se);
  } catch (J) {
    return await ue(1, J instanceof Error ? J.message : String(J)), {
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
    _ || X() || ue(1, b ? "" : "GNU nano exited before the interface opened.");
  }, 1200);
  function X() {
    return b ? !0 : v.length > 0 || g.length > 0;
  }
  return {
    focus() {
      try {
        a.focus();
      } catch {
      }
    },
    paste(J) {
      try {
        a.paste(J);
      } catch {
        K(J);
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
      if (!_) {
        _ = !0, S = !1;
        for (const J of v.splice(0)) J(-1);
        Cr === ee && (Cr = null), R?.disconnect(), re().catch(() => {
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
var l1 = /* @__PURE__ */ Z('<p class="terminal-banner">HummingOS terminal</p>'), c1 = /* @__PURE__ */ Z('<p class="console-boot"> </p>'), u1 = /* @__PURE__ */ Z('<div class="terminal-command-line"><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <span class="terminal-command-text"> </span></div>'), f1 = /* @__PURE__ */ Z("<pre> </pre>"), d1 = /* @__PURE__ */ Z('<div class="console-output" id="console-output" role="log" aria-label="Terminal scrollback"><!> <!> <!> <form><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <input id="console-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"/></form></div>'), h1 = /* @__PURE__ */ Z('<div class="console-nano-loading" role="status">Starting GNU nano…</div>'), p1 = /* @__PURE__ */ Z('<div class="console-nano-shell" data-console-nano="true"><!> <div class="console-nano-terminal"></div></div>'), v1 = /* @__PURE__ */ Z('<div class="console-app" role="application" aria-label="Console"><!> <div class="terminal-context-menu" id="terminal-context-menu" role="menu" tabindex="-1"><button type="button" data-terminal-action="copy" role="menuitem">Copy selected text</button> <button type="button" data-terminal-action="paste" role="menuitem">Paste</button> <button type="button" data-terminal-action="select-all" role="menuitem">Select all</button> <div class="terminal-context-divider"></div> <button type="button" data-terminal-action="clear" role="menuitem">Clear scrollback</button> <button type="button" data-terminal-action="reset" role="menuitem">Reset terminal</button></div> <span aria-hidden="true"></span></div>');
function m1(e, t) {
  ot(t, !0);
  const r = n1(t.api), n = ei(() => Array.isArray(t.api.bootLog) ? t.api.bootLog : []);
  let i = /* @__PURE__ */ G(He([])), o = /* @__PURE__ */ G(!0), s = /* @__PURE__ */ G(!0), a = /* @__PURE__ */ G(!1), l = /* @__PURE__ */ G(""), c = /* @__PURE__ */ G(He(r.promptPath())), f = /* @__PURE__ */ G(!1), d = /* @__PURE__ */ G(0), p = /* @__PURE__ */ G(0), h = /* @__PURE__ */ G(!1), m = /* @__PURE__ */ G(null), g = /* @__PURE__ */ G(!1), v = /* @__PURE__ */ G(""), _ = null, S, b, k, y, I, T, D = 0, z = !1;
  function R() {
    k && (k.scrollTop = k.scrollHeight);
  }
  function B() {
    A(f, !1);
  }
  function ie(O, W) {
    !T || !b || (T.style.left = Math.max(0, Math.min(b.clientWidth - 9, O)) + "px", T.style.top = Math.max(0, Math.min(b.clientHeight - 18, W)) + "px", A(h, !0));
  }
  function K() {
    const O = y;
    if (!O?.isConnected || !b) return;
    const W = document.createElement("canvas").getContext("2d");
    if (!W) return;
    W.font = getComputedStyle(O).font;
    const fe = O.getBoundingClientRect(), ze = b.getBoundingClientRect(), We = O.selectionStart ?? O.value.length, De = O.value.slice(0, We);
    ie(fe.left - ze.left + W.measureText(De).width - O.scrollLeft, fe.top - ze.top + 1);
  }
  function P() {
    const O = y;
    if (!O || O.disabled) return;
    O.focus({ preventScroll: !0 });
    const W = O.value.length;
    try {
      O.setSelectionRange(W, W);
    } catch {
    }
    requestAnimationFrame(() => {
      z || K();
    });
  }
  function ee(O) {
    O.length && A(i, [...u(i), ...O], !0);
  }
  async function re(O) {
    if (O.preventDefault(), u(a) || z) return;
    B();
    const W = u(l).trim();
    if (!W) {
      A(l, ""), await Ht(), R(), P();
      return;
    }
    const fe = r.promptPath();
    A(a, !0);
    const ze = await r.submit(W);
    if (!z) {
      if (ze.run?.kind === "nano") {
        D += 1, ee([{
          id: -D,
          kind: "command",
          text: W,
          promptPath: fe
        }]), A(c, r.promptPath(), !0), A(l, ""), A(a, !1), A(h, !1), B(), A(m, {
          args: ze.run.args,
          cwd: ze.run.cwd
        }, !0), A(g, !0), A(v, ""), await Ht(), R(), await ue();
        return;
      }
      ze.clear ? (A(i, [], !0), A(o, !!ze.showBanner, !0), A(s, !1)) : (D += 1, ee([{
        id: -D,
        kind: "command",
        text: W,
        promptPath: fe
      }, ...ze.entries])), A(c, r.promptPath(), !0), A(l, ""), A(a, !1), await Ht(), R(), P();
    }
  }
  async function ue() {
    const O = u(m);
    if (!(!O || !S))
      try {
        _ && (_.kill(), _ = null);
        const W = await a1({
          shell: r,
          args: O.args,
          cwd: O.cwd,
          mount: S,
          onExit: (fe) => {
            Se(fe);
          }
        });
        if (z || !u(m) || O !== u(m)) {
          W.kill();
          return;
        }
        _ = W, A(g, !1), W.focus();
      } catch (W) {
        A(g, !1), _ = null, await Se({
          exitCode: 1,
          message: W instanceof Error ? W.message : String(W),
          changed: []
        });
      }
  }
  async function Se(O) {
    if (_ = null, A(m, null), A(g, !1), z) return;
    const W = O.changed.length ? " · " + O.changed.length + " file" + (O.changed.length === 1 ? "" : "s") + " saved" : "", fe = O.message ? O.message : "GNU nano closed" + W;
    ee([{
      id: -++D,
      kind: O.exitCode ? "error" : "muted",
      text: fe
    }]), A(c, r.promptPath(), !0), await Ht(), R(), P();
  }
  async function X(O) {
    if (O.key === "ArrowUp") {
      const W = r.historyUp();
      if (W !== null) {
        O.preventDefault(), A(l, W, !0), await Ht();
        const fe = u(l).length;
        try {
          y.setSelectionRange(fe, fe);
        } catch {
        }
        requestAnimationFrame(() => K());
      }
    } else if (O.key === "ArrowDown") {
      const W = r.historyDown();
      if (W !== null) {
        O.preventDefault(), A(l, W, !0), await Ht();
        const fe = u(l).length;
        try {
          y.setSelectionRange(fe, fe);
        } catch {
        }
        requestAnimationFrame(() => K());
      }
    } else if (O.key === "Tab") {
      O.preventDefault();
      const W = y?.selectionStart ?? u(l).length, fe = r.complete(u(l), W);
      fe.printed && ee([{
        id: -++D,
        kind: "muted",
        text: fe.printed
      }]), A(l, fe.value, !0), await Ht();
      try {
        y.setSelectionRange(fe.cursor, fe.cursor);
      } catch {
      }
      R(), K();
    } else (O.ctrlKey || O.metaKey) && O.key.toLowerCase() === "l" ? (O.preventDefault(), A(i, [], !0), A(o, !1), A(s, !1), await Ht(), R(), P()) : O.key === "Escape" && B();
  }
  function J(O) {
    O.key === "Escape" && B();
  }
  async function pe(O) {
    if (I?.contains(O.target)) return;
    if (u(m)) {
      if (O.target?.closest(".terminal-context-menu")) return;
      _?.focus();
      return;
    }
    const W = y;
    if (!(!W || W.disabled)) {
      if (O.target === W) {
        requestAnimationFrame(() => K());
        return;
      }
      window.getSelection()?.toString() || P();
    }
  }
  function ve(O) {
    u(f) && I && !I.contains(O.target) && B();
  }
  function he() {
    K();
  }
  function Me(O) {
    O.target === y && K();
  }
  function oe(O) {
    O.target === y && K();
  }
  function me(O) {
    if (O.preventDefault(), !b) return;
    const W = b.getBoundingClientRect();
    A(d, Math.max(4, Math.min(W.width - 196, O.clientX - W.left)), !0), A(p, Math.max(4, Math.min(W.height - 214, O.clientY - W.top)), !0), A(f, !0);
  }
  async function Ae() {
    let O = (u(m) && _ ? _.getSelection() : "") || window.getSelection()?.toString() || "";
    const W = y;
    if (!O && W && W.selectionStart !== W.selectionEnd && (O = W.value.slice(W.selectionStart ?? 0, W.selectionEnd ?? 0)), !O) {
      t.api.showToast("Select terminal text to copy.");
      return;
    }
    try {
      await navigator.clipboard.writeText(O), t.api.showToast("Copied selected text.");
    } catch {
      const fe = document.createElement("textarea");
      fe.value = O, document.body.append(fe), fe.select();
      try {
        document.execCommand("copy"), t.api.showToast("Copied selected text.");
      } catch {
        t.api.showToast("Clipboard access was blocked.");
      }
      fe.remove();
    }
  }
  async function Fe() {
    const O = y;
    if (!(!u(m) && !O))
      try {
        const W = await navigator.clipboard.readText();
        if (u(m) && _) {
          _.focus(), _.paste(W);
          return;
        }
        if (!O) return;
        O.focus();
        const fe = O.selectionStart ?? O.value.length, ze = O.selectionEnd ?? O.value.length;
        O.setRangeText(W, fe, ze, "end"), A(l, O.value, !0), requestAnimationFrame(() => K());
      } catch {
        t.api.showToast("Clipboard access was blocked. Use Ctrl+V in the prompt.");
      }
  }
  function ae() {
    if (!k) return;
    const O = document.createRange();
    O.selectNodeContents(k);
    const W = window.getSelection();
    W && (W.removeAllRanges(), W.addRange(O));
  }
  async function ge(O) {
    B(), !(u(m) && (O === "clear" || O === "reset" || O === "select-all")) && (O === "copy" ? await Ae() : O === "paste" ? await Fe() : O === "select-all" ? ae() : O === "clear" ? (A(i, [], !0), A(o, !1), A(s, !1)) : O === "reset" && (A(i, [], !0), A(s, !1), A(o, !0), await Ht(), R(), P()), (O === "copy" || O === "paste" || O === "select-all") && (await Ht(), K()));
  }
  function Le(O) {
    const W = O.target.closest("[data-terminal-action]");
    W?.dataset.terminalAction && ge(W.dataset.terminalAction);
  }
  Sr(() => {
    const O = () => {
      y === document.activeElement && K();
    };
    return window.addEventListener("resize", O), R(), P(), () => {
      z = !0, _ && (_.kill(), _ = null), window.removeEventListener("resize", O);
    };
  });
  var Ne = v1(), Ze = E(Ne), gt = (O) => {
    var W = d1(), fe = E(W), ze = (Ye) => {
      var vt = l1();
      F(Ye, vt);
    };
    de(fe, (Ye) => {
      u(o) && Ye(ze);
    });
    var We = w(fe, 2), De = (Ye) => {
      var vt = gn(), Br = dt(vt);
      Je(Br, 17, () => n, Xo, (Lt, Ar) => {
        var Er = c1(), Nt = L(Er, !0);
        Q((Et) => $(Nt, Et), [() => t1(u(Ar))]), F(Lt, Er);
      }), F(Ye, vt);
    };
    de(We, (Ye) => {
      u(s) && Ye(De);
    });
    var Ge = w(We, 2);
    Je(Ge, 17, () => u(i), (Ye) => Ye.id, (Ye, vt) => {
      var Br = gn(), Lt = dt(Br), Ar = (Nt) => {
        var Et = u1(), Gt = E(Et), en = w(E(Gt), 2), or = L(en, !0);
        Qt(), x(Gt);
        var Nn = w(Gt, 2), zn = L(Nn, !0);
        x(Et), Q(() => {
          $(or, u(vt).promptPath), $(zn, u(vt).text);
        }), F(Nt, Et);
      }, Er = (Nt) => {
        var Et = f1(), Gt = L(Et, !0);
        Q(() => {
          Re(Et, 1, "terminal-result" + (u(vt).kind === "error" ? " terminal-error" : u(vt).kind === "muted" ? " terminal-muted" : u(vt).kind === "hummingfetch" ? " hummingfetch-output" : "")), $(Gt, u(vt).text);
        }), F(Nt, Et);
      };
      de(Lt, (Nt) => {
        u(vt).kind === "command" ? Nt(Ar) : Nt(Er, -1);
      }), F(Ye, Br);
    });
    var wt = w(Ge, 2), xr = E(wt), Mn = w(E(xr), 2), Pn = L(Mn, !0);
    Qt(), x(xr);
    var ir = w(xr, 2);
    Ve(ir), Xe(ir, (Ye) => y = Ye, () => y), x(wt), x(W), Xe(W, (Ye) => k = Ye, () => k), Q(() => {
      Re(wt, 1, Vr(u(a) ? "console-form terminal-submitted-line" : "console-form")), $(Pn, u(c)), ir.disabled = u(a), Re(ir, 1, Vr(u(a) ? "terminal-submitted-input" : void 0));
    }), vr("submit", wt, re), C("keydown", ir, X), hr(ir, () => u(l), (Ye) => A(l, Ye)), F(O, W);
  }, M = (O) => {
    var W = p1(), fe = E(W), ze = (De) => {
      var Ge = h1();
      F(De, Ge);
    };
    de(fe, (De) => {
      u(g) && De(ze);
    });
    var We = w(fe, 2);
    Xe(We, (De) => S = De, () => S), x(W), F(O, W);
  };
  de(Ze, (O) => {
    u(m) ? O(M, -1) : O(gt);
  });
  var te = w(Ze, 2);
  Xe(te, (O) => I = O, () => I);
  var we = w(te, 2);
  Xe(we, (O) => T = O, () => T), x(Ne), Xe(Ne, (O) => b = O, () => b), Q(() => {
    se(te, "hidden", !u(f)), Sn(te, `left:${u(d) ?? ""}px;top:${u(p) ?? ""}px`), Re(we, 1, Vr(u(h) ? "terminal-floating-cursor is-visible" : "terminal-floating-cursor"));
  }), C("contextmenu", Ne, me), C("click", Ne, pe), C("pointerdown", Ne, ve), C("keydown", Ne, J), C("input", Ne, he), C("keyup", Ne, Me), C("focusin", Ne, oe), C("click", te, Le), C("keydown", te, J), F(e, Ne), st();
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
var Ea = /* @__PURE__ */ new Map(), g1 = /* @__PURE__ */ Z('<button type="button"> </button>'), w1 = /* @__PURE__ */ Z('<img alt=""/>'), _1 = /* @__PURE__ */ Z('<button type="button" class="settings-picture-button">Remove picture</button>'), b1 = /* @__PURE__ */ Z('<small class="settings-inline-note">Sign in first to save a profile picture.</small>'), y1 = /* @__PURE__ */ Z('<p class="settings-avatar-error" role="alert"> </p>'), k1 = /* @__PURE__ */ Z("<option> </option>"), S1 = /* @__PURE__ */ Z('<button type="button"><i></i> </button>'), x1 = /* @__PURE__ */ Z('<button type="button"><img class="wall-swatch" alt="" loading="lazy" decoding="async"/> <b> </b></button>'), A1 = /* @__PURE__ */ Z('<div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small> <button type="button" class="settings-link">Refresh</button></div>'), E1 = /* @__PURE__ */ Z('<span class="settings-app-icon"><!></span>'), T1 = /* @__PURE__ */ Z('<label><input type="checkbox"/> <span> </span></label>'), I1 = /* @__PURE__ */ Z('<div class="settings-app-perms"></div>'), O1 = /* @__PURE__ */ Z('<p class="settings-app-noperms">No permissions requested.</p>'), M1 = /* @__PURE__ */ Z('<div class="settings-app-card"><div class="settings-app-head"><!> <div class="settings-app-title"><b> </b> <small> </small></div></div> <p> </p> <!> <div class="settings-app-actions"><button type="button">Open</button> <button type="button" class="settings-uninstall">Uninstall</button></div></div>'), P1 = /* @__PURE__ */ Z('<div class="settings-apps"></div>'), N1 = /* @__PURE__ */ Z('<p class="settings-apps-empty">No installed applications yet.</p>'), z1 = /* @__PURE__ */ Z('<p class="settings-inline-note" id="disk-note"> </p>'), C1 = /* @__PURE__ */ Z('<div class="settings-app"><aside class="settings-sidebar"><b>Settings</b> <!></aside> <div class="settings-page"><section class="settings-account" id="settings-account"><h2>Account</h2> <div class="settings-account-row"><span class="settings-account-avatar" aria-hidden="true"><!></span> <div class="settings-account-info"><b> </b> <small> </small></div> <button type="button" class="settings-signin" data-action="signin"> </button></div> <div class="settings-picture-actions"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden=""/> <button type="button" class="settings-picture-button"> </button> <!> <!></div> <!> <label class="setting-check"><span><b>Login screen when HummingOS opens</b><small>Show the login screen at startup. You can still continue without an account.</small></span> <input id="lock-on-open" type="checkbox"/></label> <p>Signing in is optional. Use the sign-in button above, or press the Windows key and choose Sign in. Logging out locks the desktop.</p> <label class="setting-check settings-select-row"><span><b>Automatic locking</b><small>Lock the desktop to the login screen after this time without activity. Choose Off to disable automatic locking.</small></span> <select id="auto-lock-minutes"></select></label></section> <section id="settings-appearance"><h2>Appearance</h2> <p>Choose a theme.</p> <div class="theme-grid"></div> <label class="setting-range"><span><b>Accent color</b><small>Highlight color for buttons, links and selected items.</small></span> <input type="color" id="accent-color"/></label> <label class="setting-check settings-select-row"><span><b>Text size</b><small>Scale text in the desktop and apps.</small></span> <select id="font-scale"><option>Small (90%)</option><option>Normal (100%)</option><option>Large (110%)</option><option>Extra large (120%)</option></select></label> <label class="setting-check settings-select-row"><span><b>Desktop zoom</b><small>Scale the whole desktop.</small></span> <select id="zoom-level"><option>75%</option><option>80%</option><option>90%</option><option>100%</option><option>110%</option><option>125%</option><option>150%</option></select></label> <label class="setting-check"><span><b>Animations</b><small>Animate windows, menus and panels.</small></span> <input id="animations" type="checkbox"/></label></section> <section id="settings-background"><h2>Desktop background</h2> <p>Choose a desktop background.</p> <div class="wall-grid"></div> <div class="wall-apply-row"><span> </span> <button type="button" data-wall-apply="">Apply</button></div></section> <section id="settings-taskbar"><h2>Home taskbar</h2> <div class="theme-grid taskbar-mode-grid"><button type="button" data-taskbar-mode="docked"><i class="swatch docked"></i>Docked</button> <button type="button" data-taskbar-mode="floating"><i class="swatch floating"></i>Floating island</button></div> <label class="setting-check"><span><b>Liquid glass</b><small>Use a clear, blurred glass panel with a bright top edge.</small></span> <input id="taskbar-liquid-glass" type="checkbox"/></label> <label class="setting-check"><span><b>Automatically hide Home taskbar</b><small>Move the pointer to the bottom edge to reveal it.</small></span> <input id="taskbar-autohide" type="checkbox"/></label> <label class="setting-range"><span><b>Taskbar transparency</b><small>Drag right to make the taskbar panel more transparent. It works with docked, floating island and liquid glass modes.</small></span> <input id="taskbar-transparency" type="range" min="0" max="90" step="1"/> <output id="taskbar-transparency-value"> </output></label> <label class="setting-check settings-select-row"><span><b>Icon size</b><small>Change the size of taskbar icons.</small></span> <select id="taskbar-icon-size"><option>Small</option><option>Normal</option><option>Large</option></select></label> <label class="setting-check"><span><b>Show seconds in clock</b><small>Show seconds in the taskbar and lock screen clock.</small></span> <input id="taskbar-show-seconds" type="checkbox"/></label> <label class="setting-check"><span><b>24-hour clock</b><small>Use a 24-hour time format.</small></span> <input id="clock-24h" type="checkbox"/></label></section> <section id="settings-desktop"><h2>Desktop</h2> <label class="setting-check"><span><b>Show desktop icons</b><small>Show application icons on the desktop.</small></span> <input id="show-desktop-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Reduce motion</b><small>Shorten transitions and animations.</small></span> <input id="reduce-motion" type="checkbox"/></label> <div class="settings-action-row"><button type="button" class="settings-startup">Reset desktop settings</button></div></section> <section id="settings-browser"><h2>Browser opening</h2> <label class="field"><b>Open Browser in</b> <select id="browser-open-mode"><option>Normal page</option><option>about:blank</option><option>blob:</option></select></label> <label class="setting-check"><span><b>Automatically use this opening mode</b><small>Apply the selected wrapper every time Browser opens.</small></span> <input id="browser-auto-open" type="checkbox"/></label> <p>Changes apply the next time Browser opens.</p></section> <section id="settings-applications"><h2>Applications</h2> <p>Install <b>.hmng</b> executables or HTML apps. They appear in the launcher.</p> <div class="settings-app-actions"><input type="file" accept=".hmng,application/x-hummingos-package" hidden=""/> <input type="file" accept=".html,.htm,text/html" hidden=""/> <button type="button" class="settings-startup">Install .hmng package</button> <button type="button" class="settings-startup">Import HTML app</button></div> <!> <!></section> <section id="settings-files"><h2>Files &amp; disk</h2> <p>Open <b>Root file system</b> in Files to browse and edit desktop, app and cache files.</p> <label class="setting-range"><span><b>Disk size</b><small>Set the virtual disk size. The browser sets the real storage limit for this site.</small></span> <input id="disk-size" type="number" min="1" max="1024" step="1"/> <output>GB</output></label> <div class="settings-action-row"><button type="button" class="settings-startup" id="disk-apply"> </button> <button type="button" class="settings-startup">Refresh storage</button></div> <!> <div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small></div> <div class="settings-action-row"><button type="button" class="settings-startup settings-logout">Clear browser data</button></div></section> <section id="settings-network"><h2>Network</h2> <p>Connection details come from the browser.</p> <dl class="settings-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Origin</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div></dl></section> <section id="settings-about"><h2>About this desktop</h2> <p>HummingOS stores desktop files, apps, accounts, settings and caches in this browser. The browser provides the network connection and the application engine.</p> <div class="settings-action-row"><button type="button" data-action="logout" class="settings-startup settings-logout" title="Lock HummingOS and return to the login screen">Log out / Lock screen</button> <button type="button" data-action="startup" class="settings-startup">Return to startup</button></div></section></div></div>');
function D1(e, t) {
  ot(t, !0);
  let r = bi(t, "controller", 7), n = /* @__PURE__ */ G(null);
  const i = /* @__PURE__ */ ye(() => u(n) ?? r().prefs.wallpaper);
  let o = /* @__PURE__ */ G(He({})), s, a, l, c = /* @__PURE__ */ G(""), f = /* @__PURE__ */ G(!1), d = /* @__PURE__ */ G(null), p = /* @__PURE__ */ G(!1), h = /* @__PURE__ */ G(null), m = /* @__PURE__ */ G(10), g = /* @__PURE__ */ G(!1), v = /* @__PURE__ */ G(""), _ = /* @__PURE__ */ G("#2f7fb8"), S, b = /* @__PURE__ */ G("account");
  const k = [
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
  function y(N) {
    A(b, N, !0);
    const U = document.getElementById("settings-" + N);
    if (!U || !S) return;
    const ne = S.scrollTop + U.getBoundingClientRect().top - S.getBoundingClientRect().top - 8;
    S.scrollTo({
      top: Math.max(0, ne),
      behavior: r().prefs.reduceMotion || !r().prefs.animations ? "auto" : "smooth"
    });
  }
  function I() {
    if (!S) return;
    const N = S.getBoundingClientRect().top;
    let U = k[0];
    for (const ne of k) {
      const le = document.getElementById("settings-" + ne);
      le && le.getBoundingClientRect().top - N <= 30 && (U = ne);
    }
    U !== u(b) && A(b, U, !0);
  }
  const T = /* @__PURE__ */ ye(() => r().activeAccount), D = /* @__PURE__ */ ye(() => r().apps.filter((N) => N.source !== "builtin")), z = /* @__PURE__ */ ye(() => !u(d)?.quota || !u(d)?.usage ? 0 : Math.min(100, Math.round(u(d).usage / u(d).quota * 1e3) / 10));
  function R(N) {
    const U = Number(N) || 0;
    return U < 1024 ? U + " B" : U < 1048576 ? (U / 1024).toFixed(1) + " KB" : U < 1073741824 ? (U / 1048576).toFixed(1) + " MB" : (U / 1073741824).toFixed(2) + " GB";
  }
  async function B(N, U) {
    if (u(o)[N]) return;
    const ne = Ea.get(N);
    if (ne) {
      A(o, {
        ...u(o),
        [N]: ne
      }, !0);
      return;
    }
    const le = oh(N);
    try {
      if (typeof createImageBitmap == "function") {
        const nt = await fetch(`./assets/wallpapers/${U}`, { cache: "force-cache" });
        if (!nt.ok) throw new Error("HTTP " + nt.status);
        const ar = await nt.blob(), Ir = await createImageBitmap(ar, {
          resizeWidth: 360,
          resizeHeight: 204,
          resizeQuality: "low"
        }), lr = document.createElement("canvas");
        lr.width = Ir.width, lr.height = Ir.height;
        const mo = lr.getContext("2d", { alpha: !1 });
        if (mo) {
          mo.drawImage(Ir, 0, 0, lr.width, lr.height), Ir.close?.();
          let Hn = await new Promise((Zr) => lr.toBlob(Zr, "image/webp", 0.58));
          if (Hn || (Hn = await new Promise((Zr) => lr.toBlob(Zr, "image/jpeg", 0.58))), Hn) {
            const Zr = URL.createObjectURL(Hn);
            Ea.set(N, Zr), A(o, {
              ...u(o),
              [N]: Zr
            }, !0);
            return;
          }
        }
        Ir.close?.();
      }
      Ea.set(N, le), A(o, {
        ...u(o),
        [N]: le
      }, !0);
    } catch {
      A(o, {
        ...u(o),
        [N]: le
      }, !0);
    }
  }
  async function ie() {
    try {
      A(d, await r().storage?.storageEstimate?.() || null, !0);
    } catch {
      A(d, null);
    }
    try {
      A(h, await navigator.storage?.persisted?.() ?? null, !0);
    } catch {
    }
    if (!u(v)) {
      const N = Math.max(10, Math.round((u(d)?.quota || 0) / 1073741824 * 10) / 10);
      A(m, r().prefs.virtualDiskGb || N, !0);
    }
  }
  async function K() {
    A(g, !0), A(v, "");
    const N = Math.max(1, Math.min(1024, Number(u(m)) || 10));
    A(m, N, !0);
    try {
      navigator.storage?.persist && await navigator.storage.persist(), A(h, await navigator.storage?.persisted?.() ?? u(h), !0);
      const U = r().storage;
      U?.setSystemMetadata && await U.setSystemMetadata("virtualDiskGb", N), r().prefs.virtualDiskGb = N, r().savePrefs(), A(d, await r().storage?.storageEstimate?.() || u(d), !0);
      const ne = (u(d)?.quota || 0) / 1073741824;
      A(v, `Disk size set to ${N} GB in HummingOS. This browser allows about ${ne.toFixed(1)} GB of storage for this site, so the real limit is ${Math.min(N, ne).toFixed(1)} GB.`);
    } catch (U) {
      A(v, U instanceof Error ? U.message : String(U), !0);
    } finally {
      A(g, !1);
    }
  }
  async function P() {
    if (await r().confirm({
      title: "Clear all HummingOS data?",
      message: "This removes files, apps, accounts and settings stored in this browser.",
      confirmLabel: "Clear data",
      danger: !0
    }))
      try {
        if (navigator.storage?.getDirectory) {
          const N = await navigator.storage.getDirectory();
          for await (const [U] of N.entries()) try {
            await N.removeEntry(U, { recursive: !0 });
          } catch {
          }
        }
        r().showToast("Browser data cleared. Reload to start fresh.");
      } catch (N) {
        r().showToast(N instanceof Error ? N.message : String(N), "error");
      }
  }
  Sr(() => {
    let N = !1;
    return (async () => {
      for (const U of Vi) {
        if (N) return;
        await B(U.id, U.file);
      }
    })(), ie(), (async () => {
      try {
        const U = r().storage, ne = Number(await U?.getSystemMetadata?.("virtualDiskGb", 0));
        ne > 0 ? A(m, ne, !0) : A(m, r().prefs.virtualDiskGb || u(m), !0), A(_, r().prefs.accentColor || "#2f7fb8", !0);
      } catch {
      }
    })(), () => {
      N = !0;
    };
  });
  function ee() {
    r().setWallpaper(u(i)), r().showToast("Desktop background applied");
  }
  async function re(N) {
    const U = N.currentTarget, ne = U.files?.[0];
    if (U.value = "", !(!ne || !u(T))) {
      A(c, ""), A(f, !0);
      try {
        await r().updateAvatar(u(T).id, ne);
      } catch (le) {
        A(c, le instanceof Error ? le.message : String(le), !0);
      } finally {
        A(f, !1);
      }
    }
  }
  async function ue() {
    if (u(T)) {
      A(c, "");
      try {
        await r().removeAvatar(u(T).id);
      } catch (N) {
        A(c, N instanceof Error ? N.message : String(N), !0);
      }
    }
  }
  async function Se(N) {
    const U = N.currentTarget, ne = U.files?.[0];
    if (U.value = "", !!ne) {
      A(p, !0);
      try {
        const le = new Uint8Array(await ne.arrayBuffer());
        await r().promptInstallHmng(le, ne.name);
      } catch (le) {
        r().showToast(le instanceof Error ? le.message : String(le), "error");
      } finally {
        A(p, !1);
      }
    }
  }
  async function X(N) {
    const U = N.currentTarget, ne = U.files?.[0];
    if (U.value = "", !!ne)
      try {
        if (ne.size > 4194304) throw new Error("HTML apps up to 4 MB can be imported here. Use an HMNG package for larger apps.");
        const le = await ne.text();
        await r().installHtmlText(le, ne.name);
      } catch (le) {
        r().showToast(le instanceof Error ? le.message : String(le), "error");
      }
  }
  function J(N, U) {
    const ne = N.grantedPermissions || [], le = ne.includes(U) ? ne.filter((nt) => nt !== U) : [...ne, U];
    r().setAppPermissions(N.id, le);
  }
  function pe(N) {
    return N.runtime === "hmng" ? "HMNG executable" : "HTML application";
  }
  function ve(N) {
    r().prefs.taskbarTransparency = Math.max(0, Math.min(90, Number(N) || 0));
  }
  var he = C1(), Me = E(he), oe = w(E(Me), 2);
  Je(oe, 17, () => k, Xo, (N, U) => {
    var ne = g1();
    let le;
    var nt = L(ne, !0);
    Q(() => {
      se(ne, "data-settings-jump", u(U)), le = Re(ne, 1, "", null, le, { active: u(b) === u(U) }), $(nt, u(U) === "account" ? "Account" : u(U) === "appearance" ? "Appearance" : u(U) === "background" ? "Desktop background" : u(U) === "taskbar" ? "Home taskbar" : u(U) === "desktop" ? "Desktop" : u(U) === "browser" ? "Browser opening" : u(U) === "applications" ? "Applications" : u(U) === "files" ? "Files & disk" : u(U) === "network" ? "Network" : "About");
    }), C("click", ne, () => y(u(U))), F(N, ne);
  }), x(Me);
  var me = w(Me, 2), Ae = E(me), Fe = w(E(Ae), 2), ae = E(Fe), ge = E(ae), Le = (N) => {
    var U = w1();
    Q(() => se(U, "src", r().avatar)), F(N, U);
  }, Ne = (N) => {
    var U = li();
    Q((ne) => $(U, ne), [() => Ui(r().displayName)]), F(N, U);
  };
  de(ge, (N) => {
    r().avatar ? N(Le) : N(Ne, -1);
  }), x(ae);
  var Ze = w(ae, 2), gt = E(Ze), M = L(gt, !0), te = w(gt, 2), we = L(te, !0);
  x(Ze);
  var O = w(Ze, 2), W = L(O, !0);
  x(Fe);
  var fe = w(Fe, 2), ze = E(fe);
  Xe(ze, (N) => s = N, () => s);
  var We = w(ze, 2), De = L(We, !0), Ge = w(We, 2), wt = (N) => {
    var U = _1();
    Q(() => U.disabled = u(f)), C("click", U, ue), F(N, U);
  };
  de(Ge, (N) => {
    u(T)?.avatar && N(wt);
  });
  var xr = w(Ge, 2), Mn = (N) => {
    var U = b1();
    F(N, U);
  };
  de(xr, (N) => {
    u(T) || N(Mn);
  }), x(fe);
  var Pn = w(fe, 2), ir = (N) => {
    var U = y1(), ne = L(U, !0);
    Q(() => $(ne, u(c))), F(N, U);
  };
  de(Pn, (N) => {
    u(c) && N(ir);
  });
  var Ye = w(Pn, 2), vt = w(E(Ye), 2);
  Ve(vt), x(Ye);
  var Br = w(Ye, 4), Lt = w(E(Br), 2);
  Je(Lt, 21, () => lk, (N) => N.value, (N, U) => {
    var ne = k1(), le = L(ne, !0), nt = {};
    Q((ar) => {
      $(le, u(U).label), nt !== (nt = ar) && (ne.value = (ne.__value = nt) ?? "");
    }, [() => String(u(U).value)]), F(N, ne);
  }), x(Lt);
  var Ar;
  Oi(Lt), x(Br), x(Ae);
  var Er = w(Ae, 2), Nt = w(E(Er), 4);
  Je(Nt, 21, () => ih, (N) => N.id, (N, U) => {
    var ne = S1(), le = E(ne), nt = w(le, 1, !0);
    x(ne), Q(() => {
      Re(ne, 1, Vr(r().prefs.theme === u(U).id ? "selected" : "")), se(ne, "data-theme-choice", u(U).id), Re(le, 1, `swatch ${u(U).id ?? ""}`), $(nt, u(U).label);
    }), C("click", ne, () => r().setTheme(u(U).id)), F(N, ne);
  }), x(Nt);
  var Et = w(Nt, 2), Gt = w(E(Et), 2);
  Ve(Gt), x(Et);
  var en = w(Et, 2), or = w(E(en), 2), Nn = E(or);
  Nn.value = Nn.__value = "90";
  var zn = w(Nn);
  zn.value = zn.__value = "100";
  var j = w(zn);
  j.value = j.__value = "110";
  var V = w(j);
  V.value = V.__value = "120", x(or);
  var _e;
  Oi(or), x(en);
  var kt = w(en, 2), Be = w(E(kt), 2), sr = E(Be);
  sr.value = sr.__value = "75";
  var Rt = w(sr);
  Rt.value = Rt.__value = "80";
  var tn = w(Rt);
  tn.value = tn.__value = "90";
  var Ur = w(tn);
  Ur.value = Ur.__value = "100";
  var rn = w(Ur);
  rn.value = rn.__value = "110";
  var Cn = w(rn);
  Cn.value = Cn.__value = "125";
  var ti = w(Cn);
  ti.value = ti.__value = "150", x(Be);
  var nn;
  Oi(Be), x(kt);
  var je = w(kt, 2), ut = w(E(je), 2);
  Ve(ut), x(je), x(Er);
  var ke = w(Er, 2), Pe = w(E(ke), 4);
  Je(Pe, 21, () => Vi, (N) => N.id, (N, U) => {
    var ne = x1(), le = E(ne), nt = w(le, 2), ar = L(nt, !0);
    x(ne), Q(() => {
      Re(ne, 1, Vr(u(i) === u(U).id ? "selected" : "")), se(ne, "data-wall-choice", u(U).id), se(le, "src", u(o)[u(U).id] || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="), se(le, "data-wallpaper-preview", u(U).id), $(ar, u(U).label);
    }), C("click", ne, () => {
      A(n, u(U).id, !0);
    }), F(N, ne);
  }), x(Pe);
  var rt = w(Pe, 2), qe = E(rt), at = L(qe, !0), ft = w(qe, 2);
  x(rt), x(ke);
  var _t = w(ke, 2), Tt = w(E(_t), 2), It = E(Tt), qt = w(It, 2);
  x(Tt);
  var Ft = w(Tt, 2), Tr = w(E(Ft), 2);
  Ve(Tr), x(Ft);
  var ri = w(Ft, 2), xi = w(E(ri), 2);
  Ve(xi), x(ri);
  var Dn = w(ri, 2), $n = w(E(Dn), 2);
  Ve($n);
  var Ln = w($n, 2), fo = L(Ln);
  x(Dn);
  var Ai = w(Dn, 2), Rn = w(E(Ai), 2), Os = E(Rn);
  Os.value = Os.__value = "small";
  var Ms = w(Os);
  Ms.value = Ms.__value = "normal";
  var ac = w(Ms);
  ac.value = ac.__value = "large", x(Rn);
  var ho;
  Oi(Rn), x(Ai);
  var Ps = w(Ai, 2), Ns = w(E(Ps), 2);
  Ve(Ns), x(Ps);
  var lc = w(Ps, 2), zs = w(E(lc), 2);
  Ve(zs), x(lc), x(_t);
  var Cs = w(_t, 2), Ds = w(E(Cs), 2), $s = w(E(Ds), 2);
  Ve($s), x(Ds);
  var Ls = w(Ds, 2), Rs = w(E(Ls), 2);
  Ve(Rs), x(Ls);
  var hh = w(Ls, 2), ph = L(hh);
  x(Cs);
  var Fs = w(Cs, 2), Hs = w(E(Fs), 2), Fn = w(E(Hs), 2), js = E(Fn);
  js.value = js.__value = "normal";
  var Bs = w(js);
  Bs.value = Bs.__value = "about:blank";
  var cc = w(Bs);
  cc.value = cc.__value = "blob", x(Fn);
  var po;
  Oi(Fn), x(Hs);
  var uc = w(Hs, 2), Us = w(E(uc), 2);
  Ve(Us), x(uc), Qt(2), x(Fs);
  var Zs = w(Fs, 2), Ws = w(E(Zs), 4), Gs = E(Ws);
  Xe(Gs, (N) => a = N, () => a);
  var qs = w(Gs, 2);
  Xe(qs, (N) => l = N, () => l);
  var Vs = w(qs, 2), fc = w(Vs, 2);
  x(Ws);
  var dc = w(Ws, 2), vh = (N) => {
    var U = A1(), ne = E(U), le = L(ne), nt = w(ne, 2), ar = L(nt, !0), Ir = w(nt, 2);
    x(U), Q((lr) => {
      Sn(le, `width:${u(z)}%`), $(ar, lr);
    }, [() => u(d)?.quota ? `${R(u(d).usage)} used of ${R(u(d).quota)}` : "Storage usage is not available."]), C("click", Ir, () => {
      ie();
    }), F(N, U);
  };
  de(dc, (N) => {
    r().storage?.storageEstimate && N(vh);
  });
  var mh = w(dc, 2), gh = (N) => {
    var U = P1();
    Je(U, 21, () => u(D), (ne) => ne.id, (ne, le) => {
      var nt = M1(), ar = E(nt), Ir = E(ar), lr = (Vt) => {
        var cr = E1(), Ei = E(cr);
        Xn(Ei, { get app() {
          return u(le);
        } }), x(cr), F(Vt, cr);
      }, mo = /* @__PURE__ */ ye(() => th(u(le)));
      de(Ir, (Vt) => {
        u(mo) && Vt(lr);
      });
      var Hn = w(Ir, 2), Zr = E(Hn), Rh = L(Zr, !0), Fh = w(Zr, 2), Hh = L(Fh);
      x(Hn), x(ar);
      var bc = w(ar, 2), jh = L(bc, !0), yc = w(bc, 2), Bh = (Vt) => {
        var cr = I1();
        Je(cr, 20, () => u(le).permissions, (Ei) => Ei, (Ei, Ti) => {
          var go = T1(), wo = E(go);
          Ve(wo);
          var Wh = w(wo, 2), Gh = L(Wh, !0);
          x(go), Q((qh, Vh, Jh) => {
            se(go, "title", qh), fr(wo, Vh), $(Gh, Jh);
          }, [
            () => ol(Ti)?.description || "",
            () => (u(le).grantedPermissions || []).includes(Ti),
            () => ol(Ti)?.title || Ti
          ]), C("change", wo, () => J(u(le), Ti)), F(Ei, go);
        }), x(cr), F(Vt, cr);
      }, Uh = (Vt) => {
        var cr = O1();
        F(Vt, cr);
      };
      de(yc, (Vt) => {
        u(le).permissions.length ? Vt(Bh) : Vt(Uh, -1);
      });
      var kc = w(yc, 2), Sc = E(kc), Zh = w(Sc, 2);
      x(kc), x(nt), Q((Vt, cr) => {
        $(Rh, u(le).name), $(Hh, `v${u(le).version ?? ""} · ${Vt ?? ""} · ${cr ?? ""}${u(le).signed ? " · signed" : ""}`), $(jh, u(le).description);
      }, [() => pe(u(le)), () => u(le).source === "custom" ? "HTML/custom app" : u(le).packageSize ? R(u(le).packageSize) : "installed"]), C("click", Sc, () => r().openApp(u(le).id)), C("click", Zh, () => {
        r().uninstallApp(u(le).id);
      }), F(ne, nt);
    }), x(U), F(N, U);
  }, wh = (N) => {
    var U = N1();
    F(N, U);
  };
  de(mh, (N) => {
    u(D).length ? N(gh) : N(wh, -1);
  }), x(Zs);
  var Js = w(Zs, 2), Ks = w(E(Js), 4), Ys = w(E(Ks), 2);
  Ve(Ys), Qt(2), x(Ks);
  var Xs = w(Ks, 2), vo = E(Xs), _h = L(vo, !0), bh = w(vo, 2);
  x(Xs);
  var hc = w(Xs, 2), yh = (N) => {
    var U = z1(), ne = L(U, !0);
    Q(() => $(ne, u(v))), F(N, U);
  };
  de(hc, (N) => {
    u(v) && N(yh);
  });
  var Qs = w(hc, 2), pc = E(Qs), kh = L(pc), Sh = w(pc, 2), xh = L(Sh);
  x(Qs);
  var Ah = w(Qs, 2), Eh = L(Ah);
  x(Js);
  var ea = w(Js, 2), vc = w(E(ea), 4), ta = E(vc), Th = w(E(ta)), Ih = L(Th, !0);
  x(ta);
  var ra = w(ta, 2), Oh = w(E(ra)), Mh = L(Oh, !0);
  x(ra);
  var na = w(ra, 2), Ph = w(E(na)), Nh = L(Ph, !0);
  x(na);
  var ia = w(na, 2), zh = w(E(ia)), Ch = L(zh, !0);
  x(ia);
  var mc = w(ia, 2), Dh = w(E(mc)), $h = L(Dh, !0);
  x(mc), x(vc), x(ea);
  var gc = w(ea, 2), wc = w(E(gc), 4), _c = E(wc), Lh = w(_c, 2);
  x(wc), x(gc), x(me), Xe(me, (N) => S = N, () => S), x(he), Q((N, U, ne, le) => {
    $(M, r().displayName), $(we, u(T) ? "Signed in on this browser" : "Not signed in"), $(W, u(T) ? "Switch account" : "Sign in"), We.disabled = !u(T) || u(f), $(De, u(f) ? "Saving picture…" : u(T)?.avatar ? "Change picture" : "Choose profile picture"), fr(vt, r().prefs.lockOnOpen), Ar !== (Ar = N) && (Lt.value = (Lt.__value = Ar) ?? "", ni(Lt, Ar)), Do(Gt, u(_)), _e !== (_e = U) && (or.value = (or.__value = _e) ?? "", ni(or, _e)), nn !== (nn = ne) && (Be.value = (Be.__value = nn) ?? "", ni(Be, nn)), fr(ut, r().prefs.animations), $(at, u(i) === r().prefs.wallpaper ? "Current background" : "Background selected — not applied yet"), ft.disabled = u(i) === r().prefs.wallpaper, Re(It, 1, Vr(r().prefs.taskbarMode === "docked" ? "selected" : "")), Re(qt, 1, Vr(r().prefs.taskbarMode === "floating" ? "selected" : "")), fr(Tr, r().prefs.taskbarLiquidGlass), fr(xi, r().prefs.taskbarAutoHide), Do($n, r().prefs.taskbarTransparency), $(fo, `${r().prefs.taskbarTransparency ?? ""}%`), ho !== (ho = r().prefs.taskbarIconSize) && (Rn.value = (Rn.__value = ho) ?? "", ni(Rn, ho)), fr(Ns, r().prefs.taskbarShowSeconds), fr(zs, r().prefs.clock24Hour), fr($s, r().prefs.showDesktopIcons), fr(Rs, r().prefs.reduceMotion), po !== (po = r().prefs.browserOpenMode) && (Fn.value = (Fn.__value = po) ?? "", ni(Fn, po)), fr(Us, r().prefs.browserAutoOpenMode), Vs.disabled = u(p), fc.disabled = u(p), Do(Ys, u(m)), vo.disabled = u(g), $(_h, u(g) ? "Applying…" : "Set disk size"), Sn(kh, `width:${u(z)}%`), $(xh, `${le ?? ""} · ${r().storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"}${u(h) === null ? "" : u(h) ? " · persistent" : " · best effort"}`), $(Ih, r().networkInfo.protocol), $(Mh, r().networkInfo.host || "Local file"), $(Nh, r().networkInfo.origin), $(Ch, r().networkInfo.proxy), $($h, r().networkInfo.webSocket);
  }, [
    () => String(r().prefs.autoLockMinutes),
    () => String(r().prefs.fontScale),
    () => String(r().prefs.zoomLevel),
    () => u(d)?.quota ? `${R(u(d).usage)} used of ${R(u(d).quota)} available (${u(z)}%)` : "Storage usage is not available in this browser."
  ]), vr("scroll", me, I), C("click", O, () => r().openSignInPrompt()), C("change", ze, re), C("click", We, () => s?.click()), C("change", vt, (N) => r().setLockOnOpen(N.currentTarget.checked)), C("change", Lt, (N) => r().setAutoLockMinutes(Number(N.currentTarget.value))), C("input", Gt, (N) => {
    A(_, N.currentTarget.value, !0), r().setPref("accentColor", u(_));
  }), C("change", or, (N) => r().setPref("fontScale", Number(N.currentTarget.value))), C("change", Be, (N) => r().setZoomLevel(Number(N.currentTarget.value))), C("change", ut, (N) => r().setPref("animations", N.currentTarget.checked)), C("click", ft, ee), C("click", It, () => r().setPref("taskbarMode", "docked")), C("click", qt, () => r().setPref("taskbarMode", "floating")), C("change", Tr, (N) => r().setPref("taskbarLiquidGlass", N.currentTarget.checked)), C("change", xi, (N) => r().setPref("taskbarAutoHide", N.currentTarget.checked)), C("input", $n, (N) => ve(Number(N.currentTarget.value))), C("change", $n, () => r().savePrefs()), C("change", Rn, (N) => r().setPref("taskbarIconSize", N.currentTarget.value)), C("change", Ns, (N) => r().setPref("taskbarShowSeconds", N.currentTarget.checked)), C("change", zs, (N) => r().setPref("clock24Hour", N.currentTarget.checked)), C("change", $s, (N) => r().setPref("showDesktopIcons", N.currentTarget.checked)), C("change", Rs, (N) => r().setReduceMotion(N.currentTarget.checked)), C("click", ph, () => {
    r().resetPrefs(), A(_, r().prefs.accentColor, !0), r().showToast("Desktop settings reset");
  }), C("change", Fn, (N) => {
    r().prefs.browserOpenMode = N.currentTarget.value, r().savePrefs();
  }), C("change", Us, (N) => {
    r().prefs.browserAutoOpenMode = N.currentTarget.checked, r().savePrefs();
  }), C("change", Gs, Se), C("change", qs, X), C("click", Vs, () => a?.click()), C("click", fc, () => l?.click()), C("input", Ys, (N) => {
    A(m, Number(N.currentTarget.value) || 10, !0);
  }), C("click", vo, K), C("click", bh, () => {
    ie();
  }), C("click", Eh, () => {
    P();
  }), C("click", _c, () => r().logout()), C("click", Lh, () => r().returnToStartup()), F(e, he), st();
}
xt([
  "click",
  "change",
  "input"
]);
var $1 = /* @__PURE__ */ Z('<div class="about-app"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/> <h2>HummingOS</h2> <p>Browser desktop · JavaScript mode</p> <dl><div><dt>Environment</dt><dd>JavaScript only</dd></div> <div><dt>Platform</dt><dd> </dd></div> <div><dt>Storage</dt><dd> </dd></div> <div><dt>Desktop</dt><dd>HummingOS shell (Svelte 5)</dd></div> <div><dt>Applications</dt><dd> </dd></div> <div><dt>Executables</dt><dd>HMNG packages · HTML apps</dd></div></dl> <p class="about-credit">Original code and materials by humming[bird]Tech. Used and modified under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p></div>');
function L1(e, t) {
  ot(t, !0);
  var r = $1(), n = w(E(r), 6), i = w(E(n), 2), o = w(E(i)), s = L(o);
  x(i);
  var a = w(i, 2), l = w(E(a)), c = L(l, !0);
  x(a);
  var f = w(a, 4), d = w(E(f)), p = L(d);
  x(f), Qt(2), x(n), Qt(2), x(r), Q(() => {
    $(s, `HummingOS ${t.controller.version ?? ""}`), $(c, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), $(p, `${t.controller.apps.length ?? ""} registered`);
  }), F(e, r), st();
}
var Si = [
  0,
  97,
  115,
  109,
  1,
  0,
  0,
  0
], R1 = [...Si], F1 = [
  ...Si,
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
], H1 = [
  ...Si,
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
], j1 = [
  ...Si,
  5,
  4,
  1,
  3,
  1,
  1
], B1 = [
  ...Si,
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
], U1 = [
  0,
  97,
  115,
  109,
  13,
  0,
  1,
  0
], Z1 = [
  ...Si,
  5,
  3,
  1,
  4,
  1
];
function Bn(e) {
  try {
    return typeof WebAssembly > "u" || typeof WebAssembly.validate != "function" ? !1 : WebAssembly.validate(new Uint8Array(e));
  } catch {
    return !1;
  }
}
var Ta = null;
function lh(e = !1) {
  if (Ta && !e) return Ta;
  const t = typeof WebAssembly < "u", r = typeof SharedArrayBuffer < "u", n = typeof globalThis < "u" && globalThis.crossOriginIsolated === !0, i = {
    core: t && Bn(R1),
    gc: t && Bn(H1),
    simd: t && Bn(F1),
    threads: t && r && n && Bn(j1),
    exceptions: t && Bn(B1),
    componentModel: t && Bn(U1),
    memory64: t && Bn(Z1),
    crossOriginIsolated: n
  };
  return Ta = i, i;
}
function W1(e, t) {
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
    throw new q("HMNG_CAPABILITY", "No entry variant matches the capabilities of this browser.");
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
  throw new q("HMNG_MANIFEST_INVALID", "The manifest does not define an entry point.");
}
var Ia = {
  wasm: "core",
  "wasm-gc": "gc",
  "wasm-simd": "simd",
  "wasm-threads": "threads",
  "wasm-exceptions": "exceptions",
  "wasm-component": "componentModel"
}, G1 = /* @__PURE__ */ new Set([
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
function q1(e, t) {
  if (e.requiredRuntimes?.length) return e.requiredRuntimes;
  const r = /* @__PURE__ */ new Set();
  if (e.entry.html && r.add("html"), (e.entry.module || e.entry.worker) && r.add("esm"), e.entry.worker && r.add("worker"), e.entry.variant) for (const n of Object.values(e.entry.variant))
    n.html && r.add("html"), n.module && r.add("esm");
  for (const n of t?.modules || [])
    n.type.startsWith("wasm") && r.add("wasm"), (n.type === "wasm-gc" || n.type === "wasmgc") && r.add("wasm-gc"), n.type === "wasm-component" && r.add("wasm-component"), n.type === "webcomponent" && r.add("webcomponents");
  return Array.from(r);
}
function V1(e, t, r) {
  const n = [], i = [], o = !!(e.entry.variant && (e.entry.variant.default || e.entry.variant["no-wasm-gc"]));
  e.compatibility?.minRuntime && S0("1.0.0", e.compatibility.minRuntime) < 0 && (n.push("runtime"), i.push(`This application needs HummingOS runtime ${e.compatibility.minRuntime} or newer.`));
  for (const a of q1(e, r)) {
    if (a in Ia) {
      if (!t[Ia[a]]) {
        const l = a === "wasm" ? "WebAssembly" : a.replace("wasm-", "WebAssembly ").toUpperCase();
        if (o && a !== "wasm") {
          i.push(`${l} is not available in this browser; the fallback build will be used.`);
          continue;
        }
        n.push(a);
        const c = a === "wasm-threads" && !t.crossOriginIsolated ? "it needs a cross-origin isolated page for shared memory" : "this browser does not support it";
        i.push(`This application needs ${l}, but ${c}.`);
      }
      continue;
    }
    G1.has(a) || (n.push(a), i.push(`This application needs the "${a}" runtime, which this version of HummingOS does not support.`));
  }
  const s = e.capabilities?.wasm;
  if (s) {
    const a = [
      [
        "wasm-gc",
        s.gc,
        "WebAssembly GC"
      ],
      [
        "wasm-simd",
        s.simd,
        "WebAssembly SIMD"
      ],
      [
        "wasm-threads",
        s.threads,
        "WebAssembly threads"
      ],
      [
        "wasm-exceptions",
        s.exceptions,
        "WebAssembly exception handling"
      ],
      [
        "wasm-component",
        s.componentModel,
        "WebAssembly component model"
      ]
    ];
    for (const [l, c, f] of a)
      c && (t[Ia[l]] || n.includes(l) || (o ? i.push(`${f} is not available in this browser; the fallback build will be used.`) : (n.push(l), i.push(`This application needs ${f}, which this browser does not support.`))));
  }
  return {
    ok: n.length === 0,
    missing: n,
    messages: i
  };
}
var J1 = [
  "app/",
  "index/",
  "META-INF/"
], K1 = /* @__PURE__ */ new Set([
  "mimetype",
  "hmng.json",
  "integrity.json"
]);
function Wu(e) {
  let t = String(e || "").replace(/\\/g, "/");
  for (; t.startsWith("./"); ) t = t.slice(2);
  return t = t.replace(/^\/+/, ""), !t || K1.has(t) || J1.some((r) => t.startsWith(r)) ? t : "app/" + t;
}
var ch = `:root{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="light"]{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="dark"]{color-scheme:dark;--hummingos-bg:#1b2128;--hummingos-surface:#202730;--hummingos-surface-2:#252c35;--hummingos-text:#e7edf3;--hummingos-muted:#a9b5c0;--hummingos-border:#3a4652;--hummingos-accent:#5b9fd4;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#00000066}
html{background-color:var(--hummingos-bg);color:var(--hummingos-text)}`;
function Jn(e) {
  const t = (typeof e == "string" ? e : e && typeof e == "object" && "theme" in e ? String(e.theme ?? "") : "").trim().toLowerCase();
  return t === "night" || t === "graphite" || t === "forest" || t === "dark" ? "dark" : "light";
}
function cs(e) {
  return Jn(e) === "dark" ? "#1b2128" : "#f4f7fb";
}
var Y1 = `(function () {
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
function X1(e, t) {
  const r = Jn(t), n = `<style id="hummingos-theme">${ch}</style><script data-hummingos-theme-bootstrap>window.__HUMMINGOS_THEME__=${JSON.stringify(r)};${Y1}<\/script>`, i = String(e ?? ""), o = /<head\b[^>]*>/i.exec(i);
  if (o) {
    const a = o.index + o[0].length;
    return i.slice(0, a) + n + i.slice(a);
  }
  const s = /<html\b[^>]*>/i.exec(i);
  if (s) {
    const a = s.index + s[0].length;
    return i.slice(0, a) + n + i.slice(a);
  }
  return n + i;
}
var Q1 = 33554432;
function eS(e, t) {
  const r = String(e || "").toLowerCase();
  return t.some((n) => {
    const i = String(n || "").toLowerCase().trim();
    if (!i) return !1;
    if (i.startsWith("*.")) {
      const o = i.slice(1), s = i.slice(2);
      return r.endsWith(o) || r === s;
    }
    return r === i;
  });
}
async function tS(e, t) {
  const r = (t.method || "GET").toUpperCase(), n = await fetch(e, {
    method: r,
    headers: t.headers,
    body: r === "GET" || r === "HEAD" ? void 0 : t.body ?? void 0
  }), i = new Uint8Array(await n.arrayBuffer()), o = [];
  return n.headers.forEach((s, a) => o.push([a, s])), {
    ok: n.ok,
    status: n.status,
    statusText: n.statusText,
    url: n.url || e,
    headers: o,
    bytes: i
  };
}
function rS(e) {
  const { host: t } = e, r = e.extras || {};
  let n = e.iframe, i = e.token, o = new Set(e.permissions || []), s = !1;
  const a = () => {
    try {
      return n.contentWindow;
    } catch {
      return null;
    }
  }, l = (m) => {
    if (s) return;
    const g = a();
    if (g)
      try {
        g.postMessage(m, "*");
      } catch {
      }
  }, c = (m, g) => {
    l({
      __hummingosEvent: !0,
      token: i,
      name: m,
      detail: g === void 0 ? null : g
    });
  }, f = (m) => {
    if (!o.has(m)) throw new q("HMNG_PERMISSION_DENIED", `Permission "${m}" is not granted to "${e.app.name}". Enable it in HummingOS application settings.`);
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
        const v = Math.max(160, Math.min(8192, Math.round(Number(g.width) || 0))), _ = Math.max(160, Math.min(8192, Math.round(Number(g.height) || 0)));
        if (!Number.isFinite(v) || !Number.isFinite(_) || v <= 0 || _ <= 0) throw new q("HMNG_BAD_REQUEST", "Window size must be a positive number.");
        return t.window.resize(v, _), !0;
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
        const _ = v instanceof Uint8Array ? v : new Uint8Array(v);
        return { data: oo(_) };
      }
      case "fs.writeFile": {
        f("storage");
        const v = String(g.path ?? ""), _ = g.data === void 0 || g.data === null ? "" : String(g.data), S = g.encoding === "base64" ? as(_) : _;
        return await t.files.write(v, S), !0;
      }
      case "fs.list":
        return f("storage"), { entries: await t.files.list(g.prefix ? String(g.prefix) : void 0) };
      case "fs.remove":
        return f("storage"), await t.files.remove(String(g.path ?? "")), !0;
      case "downloads.save": {
        f("downloads");
        const v = g.data === void 0 || g.data === null ? "" : String(g.data), _ = g.encoding === "base64" ? as(v) : new TextEncoder().encode(v), S = new Blob([_], { type: String(g.mime || "application/octet-stream") });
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
        return o.has(v) ? { granted: !0 } : {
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
          throw new q("HMNG_BAD_REQUEST", "Network requests need an absolute http or https URL.");
        }
        if (v.protocol !== "http:" && v.protocol !== "https:") throw new q("HMNG_PERMISSION_DENIED", `The "${v.protocol}" URL scheme is not allowed for network requests.`);
        if (r.allowedHosts && r.allowedHosts.length && !eS(v.hostname, r.allowedHosts)) throw new q("HMNG_PERMISSION_DENIED", `"${v.hostname}" is not in the allowed host list of this application.`);
        const _ = {};
        if (g.headers && typeof g.headers == "object") for (const [y, I] of Object.entries(g.headers)) _[y] = String(I);
        const S = {
          method: String(g.method || "GET").toUpperCase(),
          headers: _,
          body: g.body === null || g.body === void 0 ? null : String(g.body)
        }, b = r.fetch ? await r.fetch(v.href, S) : await tS(v.href, S), k = r.maxFetchBytes || Q1;
        if (b.bytes.byteLength > k) throw new q("HMNG_BAD_REQUEST", "The network response is too large for a sandboxed application.");
        return {
          ok: b.ok,
          status: b.status,
          statusText: b.statusText,
          url: b.url,
          headers: b.headers,
          body: oo(b.bytes)
        };
      }
      case "dialog.message": {
        const v = String(g.title ?? "").slice(0, 120), _ = String(g.text ?? "").slice(0, 2e3);
        return r.dialogMessage ? await r.dialogMessage(v, _) : t.notify(v || e.app.name, _), { ok: !0 };
      }
      default:
        throw new q("HMNG_BAD_REQUEST", `Unknown HummingOS SDK method: "${m}".`);
    }
  }, p = (m) => {
    if (s) return;
    const g = a();
    if (!g || m.source !== g) return;
    const v = m.data;
    if (!v || typeof v != "object" || v.__hummingos !== !0 || v.token !== i) return;
    const _ = v.id, S = String(v.method || ""), b = v.params && typeof v.params == "object" ? v.params : {};
    Promise.resolve().then(() => d(S, b)).then((k) => l({
      __hummingosReply: !0,
      token: i,
      id: _,
      ok: !0,
      result: k === void 0 ? null : k
    }), (k) => l({
      __hummingosReply: !0,
      token: i,
      id: _,
      ok: !1,
      error: {
        message: Kf(k),
        code: Nm(k) ? k.code : "HMNG_ERROR"
      }
    }));
  };
  window.addEventListener("message", p);
  const h = [];
  try {
    if (typeof t.onThemeChange == "function") {
      const m = t.onThemeChange((g) => c("theme", { theme: g }));
      typeof m == "function" && h.push(m);
    }
  } catch {
  }
  try {
    if (t.messages && typeof t.messages.subscribe == "function") {
      const m = t.messages.subscribe((g, v) => c("app-message", {
        from: g,
        payload: v
      }));
      typeof m == "function" && h.push(m);
    }
  } catch {
  }
  return {
    attach(m, g) {
      n = m, i = g;
    },
    setPermissions(m) {
      o = new Set(m || []), c("permissions", { permissions: Array.from(o) });
    },
    sendEvent: c,
    dispose() {
      if (!s) {
        s = !0, window.removeEventListener("message", p);
        for (const m of h.splice(0)) try {
          m();
        } catch {
        }
      }
    }
  };
}
function nS(e) {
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
  return iS.replace("__HUMMINGOS_CONFIG__", r);
}
var iS = `(function () {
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
})();`, oS = /(\b(?:import|export)\s+(?:[^'";]*?\s+from\s+)?)(['"])([^'"\n]+)\2/g, sS = /(\bimport\s*\(\s*)(['"])([^'"\n]+)\2/g, aS = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
function ul(e, t, r) {
  const n = (o) => {
    if (!o) return o;
    if (o.startsWith("hmng:/")) return "hmng:/" + (o.slice(6).startsWith("app/") ? o.slice(6) : "app/" + o.slice(6).replace(/^\/+/, ""));
    if (!o.startsWith("./") && !o.startsWith("../") && !o.startsWith("/")) return o;
    const s = o.split("#")[0].split("?")[0], a = Gd(t, s), l = [
      a,
      a + ".js",
      a + ".mjs",
      a + "/index.js"
    ];
    for (const c of l) if (c && r[c]) return "hmng:/" + c;
    return o;
  };
  let i = e.replace(oS, (o, s, a, l) => {
    const c = n(l);
    return c === l ? o : `${s}${a}${c}${a}`;
  });
  return i = i.replace(sS, (o, s, a, l) => {
    const c = n(l);
    return c === l ? o : `${s}${a}${c}${a}`;
  }), i;
}
function Ki(e, t) {
  return `data:${Ts(e)};base64,${oo(t[e])}`;
}
function Un(e, t, r) {
  if (!e) return null;
  const n = e.trim();
  if (!n || /^(data:|blob:|https?:|mailto:|javascript:|about:|#|\/\/)/i.test(n)) return null;
  if (n.startsWith("hmng:/")) {
    const s = n.slice(6).replace(/^\/+/, ""), a = s.startsWith("app/") ? s : "app/" + s;
    return r[a] ? a : null;
  }
  const i = n.split("#")[0].split("?")[0];
  if (!i) return null;
  let o;
  return i.startsWith("app/") ? o = i : i.startsWith("/") ? o = "app/" + i.replace(/^\/+/, "") : o = Gd(t, i), o && r[o] ? o : null;
}
function fl(e, t, r) {
  return e.replace(aS, (n, i, o) => {
    const s = Un(o, t, r);
    return s ? `url("${Ki(s, r)}")` : n;
  });
}
function lS(e, t, r) {
  return e.split(",").map((n) => {
    const i = n.trim();
    if (!i) return i;
    const o = i.split(/\s+/), s = Un(o[0], t, r);
    return s && (o[0] = Ki(s, r)), o.join(" ");
  }).join(", ");
}
function cS(e, t) {
  const r = t.includes("network"), n = e.network?.allowedHosts || [], i = r ? ["https:"] : [], o = [
    "'unsafe-inline'",
    "'unsafe-eval'",
    "'wasm-unsafe-eval'",
    "blob:",
    "data:"
  ], s = [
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
    `style-src ${s.join(" ")}`,
    `img-src ${a.join(" ")}`,
    `media-src ${l.join(" ")}`,
    `font-src ${c.join(" ")}`,
    `connect-src ${d.join(" ")}`,
    `worker-src ${f.join(" ")}`,
    `child-src ${f.join(" ")}`,
    `frame-src ${p.join(" ")}`,
    "object-src 'none'"
  ].join("; ");
}
var uS = `(function () {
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
function uh() {
  const e = globalThis.crypto;
  if (e?.getRandomValues) {
    const t = /* @__PURE__ */ new Uint8Array(16);
    return e.getRandomValues(t), Array.from(t, (r) => r.toString(16).padStart(2, "0")).join("");
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function fS(e, t, r) {
  const n = Nu(e.name), i = "hmng:/" + r;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${n}</title><style>html,body{margin:0;height:100%;font-family:system-ui,sans-serif}#hmng-root{height:100%}</style></head>
<body data-hmng-entry="${t}"><div id="hmng-root"></div>
<script type="module">import '${Nu(i)}';<\/script>
</body>
</html>`;
}
function dS(e, t) {
  const r = e.head, n = r.querySelector("meta[charset]");
  let i = n || null;
  const o = n ? n.nextSibling : r.firstChild;
  for (const s of t)
    i ? r.insertBefore(s, i.nextSibling) : r.insertBefore(s, o), i = s;
}
function hS(e, t, r, n) {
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
  const s = o.head;
  if (s.querySelectorAll("meta[http-equiv]").forEach((h) => {
    String(h.getAttribute("http-equiv")).toLowerCase() === "content-security-policy" && h.remove();
  }), o.querySelectorAll("base").forEach((h) => h.remove()), !s.querySelector("meta[charset]")) {
    const h = o.createElement("meta");
    h.setAttribute("charset", "utf-8"), s.insertBefore(h, s.firstChild);
  }
  if (!o.querySelector("title")) {
    const h = o.createElement("title");
    h.textContent = n.manifest.name || n.manifest.id, s.appendChild(h);
  }
  const a = t;
  for (const h of Array.from(o.querySelectorAll("link[href]"))) {
    if (!String(h.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const m = h.getAttribute("href") || "", g = Un(m, a, r);
    if (!g) {
      /^(https?:)?\/\//i.test(m) && h.remove();
      continue;
    }
    const v = o.createElement("style"), _ = h.getAttribute("media");
    _ && v.setAttribute("media", _), v.setAttribute("data-hmng-href", m), v.textContent = fl(pr(r[g]), g, r), h.replaceWith(v);
  }
  for (const h of Array.from(o.querySelectorAll("style"))) h.textContent = fl(h.textContent || "", a, r);
  for (const h of Array.from(o.querySelectorAll("script"))) {
    const m = h.getAttribute("src");
    if (m) {
      const _ = Un(m, a, r);
      if (!_) {
        /^(https?:)?\/\//i.test(m) && h.remove();
        continue;
      }
      const S = String(h.getAttribute("type") || "").toLowerCase(), b = o.createElement("script");
      S === "module" && b.setAttribute("type", "module");
      const k = pr(r[_]);
      b.textContent = S === "module" || /^(text|application)\/(javascript|ecmascript)/.test(S) || !S ? ul(k, _, r) : k, h.replaceWith(b);
      continue;
    }
    const g = String(h.getAttribute("type") || "").toLowerCase(), v = h.textContent || "";
    (g === "module" || /\bimport\s*[({'"]/.test(v)) && (h.textContent = ul(v, a, r));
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
  ]) for (const g of Array.from(o.querySelectorAll(`${h}[${m}]`))) {
    const v = Un(g.getAttribute(m) || "", a, r);
    v && g.setAttribute(m, Ki(v, r));
  }
  for (const h of Array.from(o.querySelectorAll("link[href]"))) {
    if (String(h.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const m = Un(h.getAttribute("href") || "", a, r);
    m && h.setAttribute("href", Ki(m, r));
  }
  for (const h of Array.from(o.querySelectorAll("img[srcset], source[srcset]"))) {
    const m = h.getAttribute("srcset") || "";
    h.setAttribute("srcset", lS(m, a, r));
  }
  for (const h of Array.from(o.querySelectorAll("use, image"))) for (const m of ["href", "xlink:href"]) {
    const g = h.getAttribute(m);
    if (!g) continue;
    const v = g.indexOf("#"), _ = v >= 0 ? g.slice(0, v) : g, S = v >= 0 ? g.slice(v) : "", b = Un(_, a, r);
    b && h.setAttribute(m, Ki(b, r) + S);
  }
  const l = o.createElement("meta");
  l.setAttribute("http-equiv", "Content-Security-Policy"), l.setAttribute("content", n.csp);
  const c = o.createElement("script");
  c.setAttribute("type", "application/json"), c.setAttribute("id", "hmng-vfs"), c.textContent = n.payloadJson;
  const f = o.createElement("style");
  f.setAttribute("data-hmng", "theme"), f.textContent = n.themeCss;
  const d = o.createElement("script");
  d.setAttribute("data-hmng", "bootstrap"), d.textContent = uS;
  const p = o.createElement("script");
  return p.setAttribute("data-hmng", "sdk"), p.textContent = n.sdkSource, dS(o, [
    l,
    c,
    f,
    d,
    p
  ]), `<!doctype html>
` + o.documentElement.outerHTML;
}
function pS(e, t, r, n) {
  const i = {
    token: t,
    theme: n,
    files: {},
    imports: r
  };
  for (const o of Object.keys(e).filter((s) => s.startsWith("app/")).sort()) {
    const s = e[o], a = Ts(o), l = o.toLowerCase();
    l.endsWith(".css") ? i.files[o] = {
      encoding: "text",
      data: fl(pr(s), o, e),
      mime: a
    } : /\.m?js$/i.test(l) ? i.files[o] = {
      encoding: "text",
      data: ul(pr(s), o, e),
      mime: "text/javascript"
    } : w0(o) && a !== "application/wasm" ? i.files[o] = {
      encoding: "text",
      data: pr(s),
      mime: a
    } : i.files[o] = {
      encoding: "base64",
      data: oo(s),
      mime: a
    };
  }
  return i;
}
async function vS(e, t) {
  const r = {};
  for (const [n, i] of Object.entries(e.imports || {})) {
    let o = null;
    if (typeof t == "function" ? o = await t(i) : t && (o = t[i] ?? null), !o) throw new q("HMNG_UNSUPPORTED_RUNTIME", `This application needs the shared runtime module "${i}" for "${n}", but it is not available.`);
    r[n] = o;
  }
  return r;
}
function sc(e, t) {
  if (!t) return e.slice();
  const r = new Set(e);
  return Array.from(new Set(t.filter((n) => r.has(n))));
}
function fh(e, t, r, n, i, o) {
  const { manifest: s, files: a, entry: l, features: c } = e, f = Jn(Gu(t.host)), d = pS(a, n, i, f), p = JSON.stringify(d).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  let h;
  l.kind === "html" ? h = pr(a[l.path] || /* @__PURE__ */ new Uint8Array()) : h = fS(s, l.kind, l.path);
  const m = nS({
    token: n,
    app: {
      id: s.id,
      name: s.name,
      version: s.version
    },
    permissions: o,
    theme: f,
    wasmFeatures: { ...c }
  }), g = hS(h, l.path, a, {
    manifest: s,
    csp: cS(s, o),
    payloadJson: p,
    sdkSource: m,
    themeCss: ch
  }), v = document.createElement("iframe");
  v.className = "hmng-app-frame", v.title = t.title || s.name || s.id, v.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups allow-downloads"), v.setAttribute("allow", "fullscreen; autoplay; clipboard-read; clipboard-write"), v.dataset.hmngApp = s.id, v.style.cssText = `display:block;width:100%;height:100%;border:0;background:${cs(f)};color-scheme:${f}`, t.container.appendChild(v);
  const _ = {
    ...t.host,
    app: {
      id: s.id,
      name: s.name,
      version: s.version
    },
    permissions: o,
    theme: () => Jn(Gu(t.host)),
    onThemeChange: (I) => {
      if (typeof t.host.onThemeChange != "function") return () => {
      };
      const T = t.host.onThemeChange((D) => {
        const z = Jn(D);
        try {
          v.style.background = cs(z), v.style.colorScheme = z;
        } catch {
        }
        I(z);
      });
      return typeof T == "function" ? T : () => {
      };
    }
  };
  let S;
  try {
    S = rS({
      iframe: v,
      token: n,
      app: _.app,
      host: _,
      permissions: o,
      extras: {
        wasmFeatures: () => ({ ...c }),
        fetch: t.fetch,
        dialogMessage: t.dialogMessage,
        allowedHosts: s.network?.allowedHosts,
        maxFetchBytes: t.maxFetchBytes
      }
    });
  } catch (I) {
    throw v.remove(), I;
  }
  const b = (I) => {
    try {
      if (I.source !== v.contentWindow) return;
    } catch {
      return;
    }
    const T = I.data;
    if (!(!T || T.__hummingosRuntime !== !0 || T.token !== n)) {
      if (T.type === "error") {
        const D = String(T.message || "Application error");
        console.error(`[HMNG] ${s.name}: ${D}`), t.onError?.(D);
      }
      if (T.type === "homekey") {
        const D = String(T.phase || "");
        try {
          window.dispatchEvent(new CustomEvent("hummingos-home-key", { detail: {
            phase: D,
            repeat: T.repeat === !0
          } }));
        } catch {
        }
      }
    }
  };
  window.addEventListener("message", b);
  let k = !1;
  const y = {
    iframe: v,
    manifest: s,
    features: c,
    launchTimeMs: Math.round((typeof performance < "u" ? performance.now() : Date.now()) - r),
    signed: e.signed,
    signatureValid: e.signatureValid,
    publisher: e.publisher,
    keyId: e.keyId,
    warnings: e.warnings.slice(),
    contentHash: e.contentHash,
    sendEvent(I, T) {
      S.sendEvent(I, T);
    },
    setPermissions(I) {
      const T = sc(s.permissions, I);
      _.permissions = T, S.setPermissions(T);
    },
    dispose() {
      if (!k) {
        k = !0, window.removeEventListener("message", b), S.dispose();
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
  } catch (I) {
    throw y.dispose(), new q("HMNG_LAUNCH", `The application page could not be created: ${Kf(I)}`);
  }
  return y;
}
function Gu(e) {
  try {
    return e.theme ? e.theme() : "light";
  } catch {
    return "light";
  }
}
async function dh(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || !(e.packageBytes instanceof Uint8Array)) throw new q("HMNG_BAD_REQUEST", "launchHmngApp needs package bytes.");
  if (!e.container) throw new q("HMNG_BAD_REQUEST", "launchHmngApp needs a container element.");
  const r = await Vn(e.packageBytes), n = lh(), i = V1(r.manifest, n, r.moduleIndex);
  if (!i.ok) throw new q("HMNG_CAPABILITY", i.messages.join(" ") || "This application cannot run in this browser.");
  const o = W1(r.manifest.entry, n), s = await vS(r.manifest, e.sharedModules), a = {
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
  }, l = sc(r.manifest.permissions, e.permissions);
  return fh(a, e, t, uh(), s, l);
}
async function mS(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || typeof e.html != "string") throw new q("HMNG_BAD_REQUEST", "launchHtmlApp needs HTML content.");
  if (!e.container) throw new q("HMNG_BAD_REQUEST", "launchHtmlApp needs a container element.");
  const r = Wu(e.htmlBasePath || "app/index.html");
  if (!r.startsWith("app/")) throw new q("HMNG_UNSAFE_PATH", `HTML entry must be under app/: "${r}".`);
  const n = {};
  for (const [l, c] of Object.entries(e.files || {})) {
    const f = Wu(l);
    f.startsWith("app/") && (n[f] = typeof c == "string" ? Ou(c) : new Uint8Array(c));
  }
  n[r] = Ou(e.html);
  const i = lh(), o = {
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
  }, s = {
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
  }, a = sc(o.permissions, e.permissions);
  return fh(s, e, t, uh(), {}, a);
}
async function gS(e, t) {
  return import(
    /* @vite-ignore */
    new URL(`./assets/platform/${e}.js?v=${encodeURIComponent(t)}`, document.baseURI).href
  );
}
var wS = /* @__PURE__ */ Z('<div class="hmng-overlay" role="status">Loading App Studio…</div>'), _S = /* @__PURE__ */ Z('<div class="hmng-error" role="alert"><b>App Studio could not start</b> <p> </p> <button type="button">Close window</button></div>'), bS = /* @__PURE__ */ Z('<div class="studio-host-wrap"><div class="studio-host"></div> <!> <!></div>');
function yS(e, t) {
  ot(t, !0);
  let r, n = /* @__PURE__ */ G(!0), i = /* @__PURE__ */ G(""), o = null, s = !1;
  const a = /* @__PURE__ */ new Set(), l = {
    browser: "HummingWeb",
    files: "Files",
    calculator: "Calculator",
    console: "Console",
    settings: "Settings",
    about: "About",
    appstudio: "Studio"
  };
  function c(y) {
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
  function p(y, I) {
    const T = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new Map();
    return {
      app: {
        id: y,
        name: I,
        version: "preview"
      },
      permissions: [],
      storage: {
        get: (z) => T.has(z) ? T.get(z) : null,
        set: (z, R) => {
          T.set(z, R);
        },
        delete: (z) => {
          T.delete(z);
        },
        keys: () => Array.from(T.keys()),
        clear: () => {
          T.clear();
        }
      },
      files: {
        read: (z) => D.get(z) || null,
        write: (z, R) => {
          D.set(z, typeof R == "string" ? new TextEncoder().encode(R) : R);
        },
        list: (z) => Array.from(D.keys()).filter((R) => !z || R.startsWith(z)),
        remove: (z) => {
          D.delete(z);
        }
      },
      notify: (z, R) => t.controller.notify(z, R),
      download: (z, R) => t.controller.downloadBlob(z, R),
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
  function h(y) {
    let I = null, T = null, D = null, z = !1;
    const R = () => {
      if (I && (I.remove(), I = null), D) {
        try {
          D();
        } catch {
        }
        D = null;
      }
      if (T) {
        try {
          T.dispose();
        } catch {
        }
        T = null;
      }
      y.replaceChildren();
    }, B = {
      showHtml(K) {
        if (z) return;
        R();
        const P = Jn(t.controller.prefs.theme);
        I = document.createElement("iframe"), I.className = "aw-preview-frame", I.title = "App preview", I.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups"), I.style.cssText = `display:block;width:100%;height:100%;border:0;background:${cs(P)};color-scheme:${P}`;
        const ee = (re) => {
          const ue = Jn(re);
          if (I) {
            I.style.background = cs(ue), I.style.colorScheme = ue;
            try {
              I.contentWindow?.postMessage({
                __hummingosTheme: !0,
                theme: ue
              }, "*");
            } catch {
            }
          }
        };
        I.srcdoc = X1(K, P), I.addEventListener("load", () => ee(t.controller.prefs.theme)), D = t.controller.onThemeChange(ee), y.append(I);
      },
      async showHmng(K) {
        if (!z) {
          R();
          try {
            const P = await Vn(K);
            if (z) return;
            const ee = p(P.manifest.id, P.manifest.name);
            ee.permissions = P.manifest.permissions.slice(), T = await dh({
              packageBytes: K,
              container: y,
              appId: P.manifest.id,
              title: P.manifest.name,
              permissions: P.manifest.permissions.slice(),
              host: ee,
              sharedModules: t.controller.resolveSharedModule,
              dialogMessage: (re, ue) => t.controller.notify(re, ue),
              onError: (re) => console.error("[HummingOS App Studio preview] " + re)
            }), z && (T.dispose(), T = null);
          } catch (P) {
            throw P instanceof Error ? P : new Error(String(P));
          }
        }
      },
      dispose() {
        z = !0, R(), a.delete(ie);
      }
    }, ie = () => B.dispose();
    return a.add(ie), B;
  }
  const m = {
    listApps: () => t.controller.apps.map(c),
    async readAppFiles(y) {
      const I = t.controller.appFor(y);
      if (!I) return null;
      const T = c(I);
      try {
        if (I.runtime === "html") {
          const z = [];
          for (const [R, B] of Object.entries(I.files || {})) typeof B == "string" && z.push({
            name: R,
            kind: f(R),
            content: B
          });
          return !z.length && typeof I.html == "string" && z.push({
            name: "index.html",
            kind: "text",
            content: I.html
          }), {
            info: T,
            files: z
          };
        }
        if (I.runtime === "hmng" && t.controller.storage?.appReadPackage) {
          const z = await t.controller.storage.appReadPackage(I.id);
          if (z) {
            const R = await Vn(new Uint8Array(await z.arrayBuffer())), B = [];
            for (const [ie, K] of Object.entries(R.files)) {
              const P = ie.replace(/^app\//, ""), ee = f(P);
              B.push(ee === "text" ? {
                name: P,
                kind: ee,
                content: d(K)
              } : {
                name: P,
                kind: ee
              });
            }
            return {
              info: T,
              files: B
            };
          }
        }
        const D = l[I.id];
        if (D) {
          const z = await fetch(`./assets/apps/${D}/index.html?v=${encodeURIComponent(t.controller.version)}`, { cache: "no-cache" });
          if (!z.ok) return {
            info: T,
            files: []
          };
          const R = [{
            name: "index.html",
            kind: "text",
            content: await z.text()
          }], B = I.icon || I.iconFallback || "";
          if (B && !/^data:/i.test(B)) {
            const ie = B.split("/").slice(-2).join("/");
            R.push({
              name: ie,
              kind: "image",
              url: B
            });
          }
          return {
            info: T,
            files: R
          };
        }
        return {
          info: T,
          files: []
        };
      } catch (D) {
        return console.warn("[HummingOS App Studio] Could not read app files", y, D), {
          info: T,
          files: []
        };
      }
    },
    async saveWebApp(y) {
      const I = await t.controller.installer.installHtml({
        id: y.id,
        name: y.name,
        description: y.description,
        category: y.category,
        icon: y.icon,
        files: y.files
      }, { source: "custom" });
      return await t.controller.refreshApps(), c(t.controller.appFor(I.id) || I);
    },
    async deleteApp(y) {
      const I = t.controller.appFor(y);
      if (!I || I.source === "builtin") throw new Error("Built-in applications cannot be removed.");
      const T = t.controller.windows.find((D) => D.appId === y && D.id !== t.win.id);
      T && t.controller.closeWindow(T.id), await t.controller.installer.uninstall(y), await t.controller.refreshApps();
    },
    openApp(y) {
      t.controller.openApp(y);
    },
    async installHmng(y, I) {
      return t.controller.promptInstallHmng(y, I);
    },
    exportFile(y, I, T) {
      t.controller.downloadBytes(y, I, T);
    },
    createPreview: h,
    showToast(y) {
      t.controller.showToast(y);
    }
  };
  Sr(async () => {
    try {
      const y = await gS("studio", t.controller.version);
      if (s) return;
      if (typeof y.mountAppStudio != "function") throw new Error("The App Studio module did not load correctly.");
      o = y.mountAppStudio(r, m), A(n, !1);
    } catch (y) {
      if (s) return;
      A(n, !1), A(i, y instanceof Error ? y.message : String(y), !0), console.error("[HummingOS] App Studio could not load", y);
    }
  }), yi(() => {
    s = !0;
    for (const y of Array.from(a)) try {
      y();
    } catch {
    }
    a.clear();
    try {
      o?.destroy();
    } catch {
    }
    o = null;
  });
  var g = bS(), v = E(g);
  Xe(v, (y) => r = y, () => r);
  var _ = w(v, 2), S = (y) => {
    var I = wS();
    F(y, I);
  };
  de(_, (y) => {
    u(n) && !u(i) && y(S);
  });
  var b = w(_, 2), k = (y) => {
    var I = _S(), T = w(E(I), 2), D = L(T, !0), z = w(T, 2);
    x(I), Q(() => $(D, u(i))), C("click", z, () => t.controller.closeWindow(t.win.id)), F(y, I);
  };
  de(b, (y) => {
    u(i) && y(k);
  }), x(g), F(e, g), st();
}
xt(["click"]);
var kS = /* @__PURE__ */ Z('<div class="hmng-overlay" role="status"> </div>'), SS = /* @__PURE__ */ Z('<div class="hmng-error" role="alert"><b> </b> <p> </p> <button type="button">Close window</button></div>'), xS = /* @__PURE__ */ Z('<div class="hmng-app-wrap"><div class="hmng-host"></div> <!> <!></div>');
function AS(e, t) {
  ot(t, !0);
  let r, n = /* @__PURE__ */ G(""), i = /* @__PURE__ */ G(!0), o = null, s = !1;
  const a = /* @__PURE__ */ ye(() => t.app.grantedPermissions || []);
  wr(() => {
    const m = u(a);
    try {
      o?.setPermissions(m.slice());
    } catch {
    }
  }), Sr(async () => {
    try {
      const m = t.controller.createHostBridge(t.app, u(a).slice(), t.win.id), g = (v) => {
        console.error("[HummingOS] " + t.app.name + " reported an error: " + v);
      };
      if (t.app.runtime === "hmng") {
        if (!t.controller.storage?.appReadPackage) throw new Error("Application storage is not available.");
        const v = await t.controller.storage.appReadPackage(t.app.id);
        if (!v) throw new Error("The application package is missing. Install the application again.");
        const _ = new Uint8Array(await v.arrayBuffer());
        if (s) return;
        o = await dh({
          packageBytes: _,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          permissions: u(a).slice(),
          host: m,
          sharedModules: t.controller.resolveSharedModule,
          dialogMessage: (S, b) => t.controller.notify(S, b),
          onError: g
        });
      } else {
        const v = t.app.files && typeof t.app.files == "object" ? t.app.files : {}, _ = String(t.app.entry || "app/index.html").replace(/^app\//, "") || "index.html", S = typeof v[_] == "string" ? v[_] : typeof t.app.html == "string" && t.app.html ? t.app.html : typeof v["index.html"] == "string" ? v["index.html"] : "";
        if (!S.trim()) throw new Error("This HTML application has no entry page.");
        const b = {};
        for (const [k, y] of Object.entries(v))
          typeof y == "string" && (b["app/" + k.replace(/^\.?\//, "")] = y);
        if (b["app/" + _] = S, s) return;
        o = await mS({
          html: S,
          files: b,
          htmlBasePath: "app/" + _,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          window: t.app.window,
          host: m,
          dialogMessage: (k, y) => t.controller.notify(k, y),
          onError: g
        });
      }
      s ? (o?.dispose(), o = null) : A(i, !1);
    } catch (m) {
      if (s) return;
      A(i, !1), A(n, m instanceof Error ? m.message : String(m), !0), console.error("[HummingOS] " + t.app.name + " could not start", m);
    }
  }), yi(() => {
    s = !0;
    try {
      o?.dispose();
    } catch {
    }
    o = null;
  });
  var l = xS(), c = E(l);
  Xe(c, (m) => r = m, () => r);
  var f = w(c, 2), d = (m) => {
    var g = kS(), v = L(g);
    Q(() => $(v, `Starting ${t.app.name ?? ""}…`)), F(m, g);
  };
  de(f, (m) => {
    u(i) && !u(n) && m(d);
  });
  var p = w(f, 2), h = (m) => {
    var g = SS(), v = E(g), _ = L(v), S = w(v, 2), b = L(S, !0), k = w(S, 2);
    x(g), Q(() => {
      $(_, `${t.app.name ?? ""} could not start`), $(b, u(n));
    }), C("click", k, () => t.controller.closeWindow(t.win.id)), F(m, g);
  };
  de(p, (m) => {
    u(n) && m(h);
  }), x(l), Q(() => se(c, "data-hmng-host", t.app.id)), F(e, l), st();
}
xt(["click"]);
var ES = /* @__PURE__ */ Z('<div class="os-app-missing">This application is not available.</div>');
function TS(e, t) {
  ot(t, !0);
  let r = bi(t, "controller", 7), n = /* @__PURE__ */ G(0);
  wr(() => {
    r().files.length, A(n, u(n) + 1);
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
  wr(() => {
    const f = r().storage;
    f && typeof f.readFile == "function" && (i.storage = f);
  });
  var o = gn(), s = dt(o), a = (f) => {
    var d = gn(), p = dt(d), h = (k) => {
      xk(k, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, m = (k) => {
      qk(k, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, g = (k) => {
      Kk(k, {});
    }, v = (k) => {
      var y = gn(), I = dt(y);
      rm(I, () => t.win.id, (T) => {
        m1(T, { get api() {
          return i;
        } });
      }), F(k, y);
    }, _ = (k) => {
      D1(k, { get controller() {
        return r();
      } });
    }, S = (k) => {
      L1(k, { get controller() {
        return r();
      } });
    }, b = (k) => {
      yS(k, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    };
    de(p, (k) => {
      t.app.component === "browser" ? k(h) : t.app.component === "files" ? k(m, 1) : t.app.component === "calculator" ? k(g, 2) : t.app.component === "console" ? k(v, 3) : t.app.component === "settings" ? k(_, 4) : t.app.component === "about" ? k(S, 5) : t.app.component === "studio" && k(b, 6);
    }), F(f, d);
  }, l = (f) => {
    AS(f, {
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
  }, c = (f) => {
    var d = ES();
    F(f, d);
  };
  de(s, (f) => {
    t.app?.runtime === "builtin" ? f(a) : t.app ? f(l, 1) : f(c, -1);
  }), F(e, o), st();
}
var IS = /* @__PURE__ */ Z('<span class="os-window-app-icon"><!></span>'), OS = /* @__PURE__ */ Z('<section role="dialog"><header class="os-window-titlebar"><div class="os-window-caption"><!> <strong> </strong></div> <div class="os-window-controls"><button type="button" data-window-action="minimize" title="Minimize" aria-label="Minimize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5h8" stroke="currentColor" stroke-width="1.4"></path></svg></button> <button type="button" data-window-action="maximize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.4"></rect></svg></button> <button type="button" data-window-action="close" class="close" title="Close" aria-label="Close"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.4"></path></svg></button></div></header> <div class="os-window-body"><!></div></section>');
function MS(e, t) {
  ot(t, !0);
  const r = /* @__PURE__ */ ye(() => t.controller.appFor(t.win.appId));
  let n, i = /* @__PURE__ */ G(!1), o = null, s = {
    width: t.win.width,
    height: t.win.height
  };
  function a(T) {
    if (T.button !== 0 || t.win.maximized) return;
    const D = T.target;
    if (D.closest("button") || D.closest(".humming-browser-tab") || D.closest(".humming-browser-tabbar")) return;
    t.controller.focusWindow(t.win.id);
    const z = T.currentTarget, R = {
      x: T.clientX,
      y: T.clientY,
      left: t.win.left,
      top: t.win.top
    };
    A(i, !0);
    try {
      z.setPointerCapture(T.pointerId);
    } catch {
    }
    const B = (K) => {
      if (K.pointerId !== T.pointerId) return;
      const P = t.controller.uiScale || 1;
      t.controller.moveWindow(t.win.id, R.left + (K.clientX - R.x) / P, R.top + (K.clientY - R.y) / P);
    }, ie = (K) => {
      K.pointerId === T.pointerId && (A(i, !1), z.removeEventListener("pointermove", B), z.removeEventListener("pointerup", ie), z.removeEventListener("pointercancel", ie));
    };
    z.addEventListener("pointermove", B), z.addEventListener("pointerup", ie), z.addEventListener("pointercancel", ie);
  }
  function l() {
    typeof ResizeObserver > "u" || !n || (o = new ResizeObserver(() => {
      if (!n || t.win.maximized) return;
      const T = n.getBoundingClientRect(), D = t.controller.uiScale || 1, z = Math.round(T.width / D), R = Math.round(T.height / D);
      Math.abs(z - t.win.width) < 2 && Math.abs(R - t.win.height) < 2 || z === s.width && R === s.height || (s = {
        width: z,
        height: R
      }, t.controller.resizeWindow(t.win.id, z, R));
    }), o.observe(n));
  }
  wr(() => {
    n && !o && l();
  }), yi(() => {
    o?.disconnect(), o = null;
  });
  var c = OS();
  let f;
  var d = E(c), p = E(d), h = E(p), m = (T) => {
    var D = IS(), z = E(D);
    Xn(z, { get app() {
      return u(r);
    } }), x(D), Q(() => se(D, "data-app-icon", t.win.appId)), F(T, D);
  };
  de(h, (T) => {
    u(r) && T(m);
  });
  var g = w(h, 2), v = L(g, !0);
  x(p);
  var _ = w(p, 2), S = E(_), b = w(S, 2), k = w(b, 2);
  x(_), x(d);
  var y = w(d, 2), I = E(y);
  TS(I, {
    get controller() {
      return t.controller;
    },
    get win() {
      return t.win;
    },
    get app() {
      return u(r);
    }
  }), x(y), x(c), Xe(c, (T) => n = T, () => n), Q((T) => {
    f = Re(c, 1, "os-window", null, f, {
      maximized: t.win.maximized,
      minimized: t.win.minimized,
      dragging: u(i)
    }), se(c, "data-app", t.win.appId), se(c, "data-window", t.win.id), se(c, "aria-label", t.win.title), Sn(c, T), $(v, t.win.title), se(b, "title", t.win.maximized ? "Restore" : "Maximize"), se(b, "aria-label", t.win.maximized ? "Restore" : "Maximize"), se(y, "id", `body-${t.win.id}`);
  }, [() => `left:${t.win.left}px;top:${t.win.top}px;width:${t.win.width}px;height:${t.win.height}px;z-index:${t.win.z};min-width:${Math.min(t.win.width, Math.max(290, u(r)?.window.minWidth || 0))}px;min-height:${Math.min(t.win.height, Math.max(210, u(r)?.window.minHeight || 0))}px`]), C("pointerdown", c, () => t.controller.focusWindow(t.win.id)), C("pointerdown", d, a), C("dblclick", d, (T) => {
    T.target.closest("button,.humming-browser-tab,.humming-browser-tabbar") || t.controller.toggleMaximize(t.win.id);
  }), C("click", S, (T) => {
    T.stopPropagation(), t.controller.minimizeWindow(t.win.id);
  }), C("click", b, (T) => {
    T.stopPropagation(), t.controller.toggleMaximize(t.win.id);
  }), C("click", k, (T) => {
    T.stopPropagation(), t.controller.closeWindow(t.win.id);
  }), F(e, c), st();
}
xt([
  "pointerdown",
  "dblclick",
  "click"
]);
var PS = /* @__PURE__ */ Z('<img alt=""/>'), NS = /* @__PURE__ */ Z('<button type="button"><span> </span><b> </b></button>'), zS = /* @__PURE__ */ Z('<button class="os-launch-item" type="button"><span class="os-app-icon"><!></span> <b> </b> <small> </small></button>'), CS = /* @__PURE__ */ Z('<p class="os-no-results"> </p>'), DS = /* @__PURE__ */ Z('<button type="button" data-action="logout" class="os-logout-button" title="Lock the desktop">Lock</button>'), $S = /* @__PURE__ */ Z('<section class="os-launcher" id="os-launcher" role="dialog" aria-label="Applications"><div class="os-menu-header"><button class="os-launch-user" id="os-user-button" type="button"><span class="os-user-avatar" id="os-user-avatar"><!></span> <span id="os-user-name"> </span></button> <label class="os-launch-search"><input type="search" id="os-launch-search" placeholder="Search..." autocomplete="off" spellcheck="false"/></label> <button class="os-menu-close" type="button" aria-label="Close">×</button></div> <div class="os-menu-content"><aside class="os-launch-categories" id="os-launch-categories"></aside> <div class="os-launch-main"><div class="os-launch-section-heading" id="os-launch-section-heading"> </div> <div class="os-launch-grid" id="os-launch-grid"><!></div></div></div> <div class="os-launch-footer"><span>Applications</span> <div class="os-launch-footer-actions"><!> <button type="button" data-action="startup">Startup</button></div></div></section>');
function LS(e, t) {
  ot(t, !0);
  let r = bi(t, "controller", 7), n, i;
  const o = /* @__PURE__ */ ye(() => {
    const X = r().launcherQuery.trim().toLowerCase();
    return r().apps.filter((J) => X ? `${J.name} ${J.description} ${J.category}`.toLowerCase().includes(X) : r().launcherCategory === "Favorites" ? J.favorite : r().launcherCategory === "All Applications" || J.category === r().launcherCategory);
  }), s = /* @__PURE__ */ ye(() => r().launcherQuery.trim() ? "Search Results" : r().launcherCategory);
  function a() {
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
  function l(X) {
    r().launcherCategory = X, r().launcherQuery = "", a();
  }
  wr(() => {
    r().launcherOpen && a();
  });
  var c = $S(), f = E(c), d = E(f), p = E(d), h = E(p), m = (X) => {
    var J = PS();
    Q(() => se(J, "src", r().avatar)), F(X, J);
  }, g = (X) => {
    var J = li();
    Q((pe) => $(J, pe), [() => (r().activeAccount?.name || "S").charAt(0).toUpperCase()]), F(X, J);
  };
  de(h, (X) => {
    r().avatar ? X(m) : X(g, -1);
  }), x(p);
  var v = w(p, 2), _ = L(v, !0);
  x(d);
  var S = w(d, 2), b = E(S);
  Ve(b), Xe(b, (X) => n = X, () => n), x(S);
  var k = w(S, 2);
  x(f);
  var y = w(f, 2), I = E(y);
  Je(I, 21, () => ak, (X) => X.id, (X, J) => {
    var pe = NS();
    let ve;
    var he = E(pe), Me = L(he, !0), oe = w(he), me = L(oe, !0);
    x(pe), Q((Ae) => {
      se(pe, "data-launch-category", u(J).id), ve = Re(pe, 1, "", null, ve, { active: Ae }), $(Me, u(J).icon), $(me, u(J).label);
    }, [() => !r().launcherQuery.trim() && r().launcherCategory === u(J).id]), C("click", pe, () => l(u(J).id)), F(X, pe);
  }), x(I);
  var T = w(I, 2), D = E(T), z = L(D, !0), R = w(D, 2), B = E(R), ie = (X) => {
    var J = gn(), pe = dt(J);
    Je(pe, 17, () => u(o), (ve) => ve.id, (ve, he) => {
      var Me = zS(), oe = E(Me), me = E(oe);
      Xn(me, { get app() {
        return u(he);
      } }), x(oe);
      var Ae = w(oe, 2), Fe = L(Ae, !0), ae = w(Ae, 2), ge = L(ae, !0);
      x(Me), Q(() => {
        se(Me, "data-launch-app", u(he).id), se(oe, "data-app-icon", u(he).id), $(Fe, u(he).name), $(ge, u(he).description);
      }), C("click", Me, () => r().openApp(u(he).id)), F(ve, Me);
    }), F(X, J);
  }, K = (X) => {
    var J = CS(), pe = L(J, !0);
    Q((ve) => $(pe, ve), [() => r().launcherQuery.trim() ? "No applications match your search." : "No applications in this category yet."]), F(X, J);
  };
  de(B, (X) => {
    u(o).length ? X(ie) : X(K, -1);
  }), x(R), x(T), x(y);
  var P = w(y, 2), ee = w(E(P), 2), re = E(ee), ue = (X) => {
    var J = DS();
    C("click", J, () => r().logout()), F(X, J);
  };
  de(re, (X) => {
    r().activeAccount && X(ue);
  });
  var Se = w(re, 2);
  x(ee), x(P), x(c), Xe(c, (X) => i = X, () => i), Q(() => {
    se(d, "title", r().activeAccount ? "Signed in as " + r().activeAccount.name : "Sign in"), $(_, r().activeAccount?.name || "Sign in"), $(z, u(s));
  }), C("click", d, () => r().openSignInPrompt()), hr(b, () => r().launcherQuery, (X) => r().launcherQuery = X), C("click", k, () => r().toggleLauncher(!1)), C("click", Se, () => r().returnToStartup()), F(e, c), st();
}
xt(["click"]);
var qu = /* @__PURE__ */ Z("<span> </span>"), RS = /* @__PURE__ */ Z('<span class="blank"></span>'), FS = /* @__PURE__ */ Z('<section class="os-quick-panel" id="os-quick" role="dialog" aria-label="Quick settings"><div class="os-panel-heading"><strong>Quick settings</strong> <small> </small></div> <div class="os-quick-clock"><span class="os-quick-time"> </span> <span class="os-quick-date"> </span></div> <div class="os-quick-grid"><button type="button"><span>◐</span><b>Appearance</b><small> </small></button> <button type="button"><span>▧</span><b>Settings</b><small>Desktop settings</small></button> <button type="button"><span>▣</span><b>Browser</b><small>Open a window</small></button> <button type="button"><span>&gt;_</span><b>Console</b><small>Run nano and commands</small></button></div> <div class="os-quick-section"><b>Calendar</b> <div class="os-quick-calendar"><div class="os-quick-calendar-head"><span> </span></div> <div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div> <div class="os-quick-section"><b>Network</b> <dl class="os-quick-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>State</dt><dd> </dd></div></dl></div> <div class="os-panel-foot"><span>JavaScript desktop</span><span> </span></div></section>');
function HS(e, t) {
  ot(t, !0);
  let r = /* @__PURE__ */ G(He(/* @__PURE__ */ new Date())), n = null;
  Sr(() => (A(r, /* @__PURE__ */ new Date(), !0), n = setInterval(() => {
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
  ], o = /* @__PURE__ */ ye(() => u(r).toLocaleDateString(void 0, {
    month: "long",
    year: "numeric"
  })), s = /* @__PURE__ */ ye(() => {
    const O = u(r).getFullYear(), W = u(r).getMonth(), fe = (new Date(O, W, 1).getDay() + 6) % 7, ze = new Date(O, W + 1, 0).getDate(), We = [];
    for (let De = 0; De < fe; De++) We.push(null);
    for (let De = 1; De <= ze; De++) We.push(De);
    for (; We.length % 7; ) We.push(null);
    return We;
  }), a = /* @__PURE__ */ ye(() => u(r).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long"
  })), l = /* @__PURE__ */ ye(() => u(r).getDate()), c = /* @__PURE__ */ ye(() => t.controller.clock.time || u(r).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit"
  })), f = /* @__PURE__ */ ye(() => t.controller.prefs.theme === "light" ? "Light theme" : t.controller.prefs.theme === "night" ? "Dark theme" : t.controller.prefs.theme === "graphite" ? "Graphite theme" : "Forest theme");
  var d = FS(), p = E(d), h = w(E(p), 2), m = L(h, !0);
  x(p);
  var g = w(p, 2), v = E(g), _ = L(v, !0), S = w(v, 2), b = L(S, !0);
  x(g);
  var k = w(g, 2), y = E(k), I = w(E(y), 2), T = L(I);
  x(y);
  var D = w(y, 2), z = w(D, 2), R = w(z, 2);
  x(k);
  var B = w(k, 2), ie = w(E(B), 2), K = E(ie), P = E(K), ee = L(P, !0);
  x(K);
  var re = w(K, 2);
  Je(re, 21, () => i, Xo, (O, W) => {
    var fe = qu(), ze = L(fe, !0);
    Q(() => $(ze, u(W))), F(O, fe);
  }), x(re);
  var ue = w(re, 2);
  Je(ue, 21, () => u(s), Xo, (O, W) => {
    var fe = gn(), ze = dt(fe), We = (Ge) => {
      var wt = RS();
      F(Ge, wt);
    }, De = (Ge) => {
      var wt = qu(), xr = L(wt, !0);
      Q(() => {
        Re(wt, 1, Vr(u(W) === u(l) ? "today" : "")), $(xr, u(W));
      }), F(Ge, wt);
    };
    de(ze, (Ge) => {
      u(W) === null ? Ge(We) : Ge(De, -1);
    }), F(O, fe);
  }), x(ue), x(ie), x(B);
  var Se = w(B, 2), X = w(E(Se), 2), J = E(X), pe = w(E(J)), ve = L(pe);
  x(J);
  var he = w(J, 2), Me = w(E(he)), oe = L(Me, !0);
  x(he);
  var me = w(he, 2), Ae = w(E(me)), Fe = L(Ae, !0);
  x(me);
  var ae = w(me, 2), ge = w(E(ae)), Le = L(ge, !0);
  x(ae);
  var Ne = w(ae, 2), Ze = w(E(Ne)), gt = L(Ze, !0);
  x(Ne), x(X), x(Se);
  var M = w(Se, 2), te = w(E(M)), we = L(te, !0);
  x(M), x(d), Q(() => {
    $(m, t.controller.clock.date), $(_, u(c)), $(b, u(a)), $(T, `${u(f) ?? ""} · click to switch`), $(ee, u(o)), $(ve, `${t.controller.networkInfo.protocol ?? ""}${t.controller.networkInfo.secure ? " (secure)" : ""}`), $(oe, t.controller.networkInfo.host || "Local file"), $(Fe, t.controller.networkInfo.proxy), $(Le, t.controller.networkInfo.webSocket), $(gt, t.controller.networkInfo.online ? "Online" : "Offline"), $(we, t.controller.networkInfo.origin);
  }), C("click", y, () => t.controller.toggleTheme()), C("click", D, () => t.controller.openApp("settings")), C("click", z, () => t.controller.openApp("browser")), C("click", R, () => t.controller.openApp("console")), F(e, d), st();
}
xt(["click"]);
var jS = /* @__PURE__ */ Z('<section class="os-context-menu" id="os-context" role="menu"><button type="button" role="menuitem">Arrange icons to top</button> <button type="button" role="menuitem">Arrange icons to left</button> <button type="button" role="menuitem">Arrange icons to right</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Change wallpaper</button> <button type="button" role="menuitem">Refresh desktop</button></section>');
function BS(e, t) {
  ot(t, !0);
  let r, n = /* @__PURE__ */ G(0), i = /* @__PURE__ */ G(0);
  function o(p) {
    const h = t.controller.desktopIconIds;
    t.controller.saveIconPositions(sh(h, p)), t.controller.closePanels();
  }
  Sr(() => {
    const p = Is(), h = r?.offsetWidth || 200, m = r?.offsetHeight || 190;
    A(n, Math.round(Math.max(6, Math.min(t.controller.contextMenu.x, p.width - h - 6))), !0), A(i, Math.round(Math.max(6, Math.min(t.controller.contextMenu.y, p.height - m - 6))), !0);
  });
  var s = jS(), a = E(s), l = w(a, 2), c = w(l, 2), f = w(c, 4), d = w(f, 2);
  x(s), Xe(s, (p) => r = p, () => r), Q(() => Sn(s, `left:${u(n)}px;top:${u(i)}px`)), C("click", a, () => o("top")), C("click", l, () => o("left")), C("click", c, () => o("right")), C("click", f, () => {
    t.controller.closePanels(), t.controller.openApp("settings");
  }), C("click", d, () => {
    t.controller.closePanels(), t.controller.refreshDesktopItems(), t.controller.showToast("Desktop refreshed");
  }), F(e, s), st();
}
xt(["click"]);
var US = /* @__PURE__ */ Z('<button type="button"><span class="os-pinned-icon"><!></span></button>'), ZS = /* @__PURE__ */ Z('<span class="os-task-icon"><!></span>'), WS = /* @__PURE__ */ Z('<button type="button"><!> <small> </small></button>'), GS = /* @__PURE__ */ Z('<nav class="os-taskbar" aria-label="Home taskbar"><button class="os-start-button" type="button" aria-label="Applications"><img src="./assets/humming.png" alt=""/></button> <span class="os-task-separator"></span> <div class="os-pinned-apps"></div> <span class="os-task-separator"></span> <div class="os-running-apps" id="os-running-apps"></div> <div class="os-tray"><button type="button" class="os-tray-clock" title="Quick settings and clock" aria-label="Quick settings and clock" data-quick-toggle=""><strong> </strong> <small><span class="os-tray-theme"> </span> </small></button></div></nav>');
function qS(e, t) {
  ot(t, !0);
  const r = /* @__PURE__ */ ye(() => ih.find((g) => g.id === t.controller.prefs.theme)?.label || t.controller.prefs.theme);
  var n = GS(), i = E(n), o = w(i, 4);
  Je(o, 21, () => t.controller.pinnedApps, (g) => g.id, (g, v) => {
    var _ = US(), S = E(_), b = E(S);
    Xn(b, { get app() {
      return u(v);
    } }), x(S), x(_), Q(() => {
      se(_, "data-open-app", u(v).id), se(_, "title", u(v).name), se(_, "aria-label", u(v).name), se(S, "data-app-icon", u(v).id);
    }), C("click", _, () => t.controller.openApp(u(v).id)), F(g, _);
  }), x(o);
  var s = w(o, 4);
  Je(s, 21, () => t.controller.windows, (g) => g.id, (g, v) => {
    const _ = /* @__PURE__ */ ye(() => t.controller.appFor(u(v).appId));
    var S = WS();
    let b;
    var k = E(S), y = (D) => {
      var z = ZS(), R = E(z);
      Xn(R, { get app() {
        return u(_);
      } }), x(z), Q(() => se(z, "data-app-icon", u(v).appId)), F(D, z);
    };
    de(k, (D) => {
      u(_) && D(y);
    });
    var I = w(k, 2), T = L(I, !0);
    x(S), Q(() => {
      b = Re(S, 1, "os-running-item", null, b, {
        active: u(v).id === t.controller.focusedId,
        minimized: u(v).minimized
      }), se(S, "data-task-window", u(v).id), se(S, "title", u(v).title), $(T, u(v).title);
    }), C("click", S, () => t.controller.toggleTaskbarWindow(u(v).id)), F(g, S);
  }), x(s);
  var a = w(s, 2), l = E(a), c = E(l), f = L(c, !0), d = w(c, 2), p = E(d), h = L(p, !0), m = w(p);
  x(d), x(l), x(a), x(n), Q((g) => {
    se(n, "data-mode", t.controller.prefs.taskbarMode), se(n, "data-liquid", g), $(f, t.controller.clock.time), $(h, u(r)), $(m, ` · ${t.controller.clock.date ?? ""}`);
  }, [() => String(t.controller.prefs.taskbarLiquidGlass)]), C("click", i, () => t.controller.toggleLauncher()), C("click", l, () => t.controller.toggleQuick()), F(e, n), st();
}
xt(["click"]);
var Vu = /* @__PURE__ */ Z('<img alt=""/>'), VS = /* @__PURE__ */ Z('<button type="button"><span class="os-lock-account-avatar"><!></span> <b> </b></button>'), JS = /* @__PURE__ */ Z('<div class="os-lock-accounts" aria-label="Saved accounts"><!> <button type="button" class="os-lock-account os-lock-account-other" title="Sign in with another name"><span class="os-lock-account-avatar">＋</span> <b>Other user</b></button></div>'), KS = /* @__PURE__ */ Z('<p class="os-lock-error" id="os-lock-error" role="alert"> </p>'), YS = /* @__PURE__ */ Z('<button type="button" class="os-lock-skip">Continue without signing in</button>'), XS = /* @__PURE__ */ Z('<section class="os-lock" id="os-lock" aria-label="Sign in"><div class="os-lock-brand"><img src="./assets/humminglogo.png" alt=""/><span>HummingOS</span></div> <div class="os-lock-clock"><strong> </strong><span> </span></div> <div class="os-lock-panel"><!> <div class="os-lock-avatar" id="os-lock-avatar" aria-hidden="true"><!></div> <h1 id="os-lock-title"> </h1> <p class="os-lock-subtitle" id="os-lock-subtitle"> </p> <form class="os-lock-form" id="os-lock-form" autocomplete="off"><label class="os-lock-field"><span>User name</span> <input id="os-lock-name" type="text" maxlength="40" placeholder="HummingOS user" autocomplete="off" spellcheck="false"/></label> <label class="os-lock-field"><span>Password</span> <input id="os-lock-password" type="password" maxlength="80" autocomplete="off"/></label> <!> <div class="os-lock-actions"><!> <button type="submit" class="os-lock-submit"> </button></div></form></div></section>');
function QS(e, t) {
  ot(t, !0);
  let r = bi(t, "controller", 7), n = /* @__PURE__ */ G(He(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ G(""), o;
  const s = /* @__PURE__ */ ye(() => r().lock.reason), a = /* @__PURE__ */ ye(() => r().activeAccount), l = /* @__PURE__ */ ye(() => r().accounts.find((ae) => ae.name.toLowerCase() === u(n).trim().toLowerCase()) || null), c = /* @__PURE__ */ ye(() => u(l) || (u(n).trim() ? null : u(a))), f = /* @__PURE__ */ ye(() => u(s) === "startup" && u(a) || u(s) === "lock" && u(a) ? "Welcome back, " + u(a).name : "Sign in to HummingOS"), d = /* @__PURE__ */ ye(() => u(s) === "startup" ? "Sign in, or continue without an account." : u(s) === "lock" ? "The desktop is locked. Sign in to continue." : "Sign in with your local profile."), p = /* @__PURE__ */ ye(() => u(s) === "startup" || !r().activeAccount);
  async function h(ae) {
    if (ae.preventDefault(), r().lock.busy) return;
    const ge = u(n).replace(/\s+/g, " ").trim();
    if (!ge) {
      r().lock.error = "Enter a user name to sign in.", o?.focus({ preventScroll: !0 });
      return;
    }
    const Le = r().accounts.find((Ne) => Ne.name.toLowerCase() === ge.toLowerCase());
    Le ? await r().signInAccount(Le.id) : await r().signIn(ge), A(i, "");
  }
  function m() {
    A(n, ""), r().lock.error = "", Ht().then(() => o?.focus({ preventScroll: !0 }));
  }
  wr(() => {
    !r().lock.visible || r().lock.ask || requestAnimationFrame(() => {
      !r().lock.visible || !o || (o.focus({ preventScroll: !0 }), o.value && o.select());
    });
  }), Sr(() => {
    r().accounts.length === 0 && Ht().then(() => o?.focus({ preventScroll: !0 }));
  });
  var g = XS(), v = w(E(g), 2), _ = E(v), S = L(_, !0), b = w(_), k = L(b, !0);
  x(v);
  var y = w(v, 2), I = E(y), T = (ae) => {
    var ge = JS(), Le = E(ge);
    Je(Le, 17, () => r().accounts, (Ze) => Ze.id, (Ze, gt) => {
      var M = VS();
      let te;
      var we = E(M), O = E(we), W = (De) => {
        var Ge = Vu();
        Q(() => se(Ge, "src", u(gt).avatar)), F(De, Ge);
      }, fe = (De) => {
        var Ge = li();
        Q((wt) => $(Ge, wt), [() => Ui(u(gt).name)]), F(De, Ge);
      };
      de(O, (De) => {
        u(gt).avatar ? De(W) : De(fe, -1);
      }), x(we);
      var ze = w(we, 2), We = L(ze, !0);
      x(M), Q(() => {
        te = Re(M, 1, "os-lock-account", null, te, { selected: u(gt).id === r().activeAccountId }), se(M, "title", "Sign in as " + u(gt).name), $(We, u(gt).name);
      }), C("click", M, () => r().signInAccount(u(gt).id)), F(Ze, M);
    });
    var Ne = w(Le, 2);
    x(ge), C("click", Ne, m), F(ae, ge);
  };
  de(I, (ae) => {
    r().accounts.length && ae(T);
  });
  var D = w(I, 2), z = E(D), R = (ae) => {
    var ge = Vu();
    Q(() => se(ge, "src", u(c).avatar)), F(ae, ge);
  }, B = (ae) => {
    var ge = li();
    Q((Le) => $(ge, Le), [() => Ui(u(c).name)]), F(ae, ge);
  }, ie = (ae) => {
    var ge = li();
    Q((Le) => $(ge, Le), [() => Ui(u(n))]), F(ae, ge);
  };
  de(z, (ae) => {
    u(c)?.avatar ? ae(R) : u(c) ? ae(B, 1) : ae(ie, -1);
  }), x(D);
  var K = w(D, 2), P = L(K, !0), ee = w(K, 2), re = L(ee, !0), ue = w(ee, 2), Se = E(ue), X = w(E(Se), 2);
  Ve(X), Xe(X, (ae) => o = ae, () => o), x(Se);
  var J = w(Se, 2), pe = w(E(J), 2);
  Ve(pe), x(J);
  var ve = w(J, 2), he = (ae) => {
    var ge = KS(), Le = L(ge, !0);
    Q(() => $(Le, r().lock.error)), F(ae, ge);
  };
  de(ve, (ae) => {
    r().lock.error && ae(he);
  });
  var Me = w(ve, 2), oe = E(Me), me = (ae) => {
    var ge = YS();
    C("click", ge, () => r().continueWithoutSignIn()), F(ae, ge);
  };
  de(oe, (ae) => {
    u(p) && ae(me);
  });
  var Ae = w(oe, 2), Fe = L(Ae, !0);
  x(Me), x(ue), x(y), x(g), Q(() => {
    $(S, r().clock.time), $(k, r().clock.date), $(P, u(f)), $(re, u(d)), X.disabled = r().lock.busy, pe.disabled = r().lock.busy, Ae.disabled = r().lock.busy, $(Fe, r().lock.busy ? "Signing in…" : "Sign in");
  }), vr("submit", ue, h), hr(X, () => u(n), (ae) => A(n, ae)), hr(pe, () => u(i), (ae) => A(i, ae)), F(e, g), st();
}
xt(["click"]);
var e2 = /* @__PURE__ */ Z("<span> </span>"), t2 = /* @__PURE__ */ Z('<div role="status"><div class="os-notification-copy"><b> </b> <!></div> <button type="button" aria-label="Dismiss notification">×</button></div>'), r2 = /* @__PURE__ */ Z('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-desktop-file-dialog" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <pre class="os-desktop-file-content"> </pre> <div class="os-dialog-actions"><button type="button" class="os-dialog-primary">Close</button></div></section></div>'), n2 = /* @__PURE__ */ Z('<label class="os-permission-row"><input type="checkbox"/> <span><b> </b> <small> </small></span></label>'), i2 = /* @__PURE__ */ Z('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog" role="dialog" aria-modal="true" aria-label="Application permissions"><h2> </h2> <p class="os-dialog-sub"> </p> <dl class="os-dialog-meta"><div><dt>Version</dt><dd> </dd></div> <div><dt>Package size</dt><dd> </dd></div> <div><dt>Publisher</dt><dd> </dd></div> <div><dt>Signature</dt><dd> </dd></div></dl> <div class="os-permission-list"><strong>Permissions</strong> <!></div> <p class="os-dialog-note">Permissions you do not allow stay blocked. You can change them later in Settings → Applications. Applications run in a sandboxed frame and cannot read the desktop directly.</p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button" class="os-dialog-primary"> </button></div></section></div>'), o2 = /* @__PURE__ */ Z('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-dialog-small" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button"> </button></div></section></div>'), s2 = /* @__PURE__ */ Z('<div class="os-notifications" aria-live="polite"></div> <!> <!> <!>', 1);
function a2(e, t) {
  ot(t, !0);
  function r(d) {
    return !Number.isFinite(d) || d <= 0 ? "0 KB" : d < 1048576 ? Math.max(1, Math.round(d / 1024)) + " KB" : (d / 1048576).toFixed(2) + " MB";
  }
  var n = s2(), i = dt(n);
  Je(i, 21, () => t.controller.notifications, (d) => d.id, (d, p) => {
    var h = t2();
    let m;
    var g = E(h), v = E(g), _ = L(v, !0), S = w(v, 2), b = (y) => {
      var I = e2(), T = L(I, !0);
      Q(() => $(T, u(p).body)), F(y, I);
    };
    de(S, (y) => {
      u(p).body && y(b);
    }), x(g);
    var k = w(g, 2);
    x(h), Q(() => {
      m = Re(h, 1, "os-notification", null, m, {
        success: u(p).tone === "success",
        error: u(p).tone === "error"
      }), $(_, u(p).title);
    }), C("click", k, () => t.controller.dismissNotification(u(p).id)), F(d, h);
  }), x(i);
  var o = w(i, 2), s = (d) => {
    const p = /* @__PURE__ */ ye(() => t.controller.desktopFileView);
    var h = r2(), m = E(h), g = E(m), v = L(g, !0), _ = w(g, 2), S = L(_, !0), b = w(_, 2), k = L(b, !0), y = w(b, 2), I = L(y);
    x(m), x(h), Q((T) => {
      se(m, "aria-label", u(p).name), $(v, u(p).name), $(S, T), $(k, u(p).content || "This file is empty.");
    }, [() => u(p).source === "terminal" ? "~" + u(p).path.slice(17) : "/" + u(p).path]), C("click", h, (T) => {
      T.target === T.currentTarget && t.controller.closeDesktopFile();
    }), C("click", I, () => t.controller.closeDesktopFile()), F(d, h);
  };
  de(o, (d) => {
    t.controller.desktopFileView && d(s);
  });
  var a = w(o, 2), l = (d) => {
    const p = /* @__PURE__ */ ye(() => t.controller.installPrompt);
    var h = i2(), m = E(h), g = E(m), v = L(g), _ = w(g, 2), S = L(_, !0), b = w(_, 2), k = E(b), y = w(E(k)), I = L(y);
    x(k);
    var T = w(k, 2), D = w(E(T)), z = L(D, !0);
    x(T);
    var R = w(T, 2), B = w(E(R)), ie = L(B, !0);
    x(R);
    var K = w(R, 2), P = w(E(K)), ee = L(P, !0);
    x(K), x(b);
    var re = w(b, 2), ue = w(E(re), 2);
    Je(ue, 16, () => u(p).requested, (ve) => ve, (ve, he) => {
      const Me = /* @__PURE__ */ ye(() => ol(he)), oe = /* @__PURE__ */ ye(() => u(p).updating && (u(p).inspection.existing?.grantedPermissions || []).includes(he));
      var me = n2(), Ae = E(me);
      Ve(Ae);
      var Fe = w(Ae, 2), ae = E(Fe), ge = L(ae, !0), Le = w(ae, 2), Ne = L(Le);
      x(Fe), x(me), Q((Ze) => {
        fr(Ae, Ze), Ae.disabled = u(oe), $(ge, u(Me)?.title || he), $(Ne, `${(u(Me)?.description || "Access to this part of HummingOS.") ?? ""}${u(oe) ? " Already granted." : ""}`);
      }, [() => u(p).selected.includes(he) || u(oe)]), C("change", Ae, () => t.controller.toggleInstallPermission(he)), F(ve, me);
    }), x(re);
    var Se = w(re, 4), X = E(Se), J = w(X, 2), pe = L(J, !0);
    x(Se), x(m), x(h), Q((ve) => {
      $(v, `${u(p).updating ? "Update " : "Install "}${u(p).manifest.name ?? ""}?`), $(S, u(p).manifest.description || "This application asks for permission before it can use part of HummingOS."), $(I, `${u(p).updating && u(p).inspection.existing ? u(p).inspection.existing.version + " → " : ""}${u(p).manifest.version ?? ""}`), $(z, ve), $(ie, u(p).manifest.author || u(p).inspection.publisher || "Not stated"), $(ee, u(p).inspection.signed && u(p).inspection.signatureValid ? "Signed and verified" : "Not signed"), $(pe, u(p).updating ? "Update" : "Install");
    }, [() => r(u(p).bytes.byteLength)]), C("click", X, () => t.controller.cancelInstallPrompt()), C("click", J, () => t.controller.confirmInstallPrompt()), F(d, h);
  };
  de(a, (d) => {
    t.controller.installPrompt && d(l);
  });
  var c = w(a, 2), f = (d) => {
    const p = /* @__PURE__ */ ye(() => t.controller.confirmPrompt);
    var h = o2(), m = E(h), g = E(m), v = L(g, !0), _ = w(g, 2), S = L(_, !0), b = w(_, 2), k = E(b), y = w(k, 2);
    let I;
    var T = L(y, !0);
    x(b), x(m), x(h), Q(() => {
      se(m, "aria-label", u(p).title), $(v, u(p).title), $(S, u(p).message), I = Re(y, 1, "os-dialog-primary", null, I, { danger: u(p).danger }), $(T, u(p).confirmLabel);
    }), C("click", k, () => t.controller.resolveConfirm(!1)), C("click", y, () => t.controller.resolveConfirm(!0)), F(d, h);
  };
  de(c, (d) => {
    t.controller.confirmPrompt && d(f);
  }), F(e, n), st();
}
xt(["click", "change"]);
var l2 = /* @__PURE__ */ Z('<img alt=""/>'), c2 = /* @__PURE__ */ Z('<button type="button"><span><!></span> <b> </b></button>'), u2 = /* @__PURE__ */ Z('<div class="os-signin-accounts"></div>'), f2 = /* @__PURE__ */ Z('<p class="os-lock-error" role="alert"> </p>'), d2 = /* @__PURE__ */ Z('<div class="os-signin-scrim" role="presentation"><section class="os-dialog os-signin-dialog" role="dialog" aria-modal="true" aria-label="Sign in"><h2> </h2> <p class="os-dialog-sub"> </p> <!> <form class="os-signin-form" autocomplete="off"><label><span>User name</span> <input type="text" maxlength="40" placeholder="Your name" autocomplete="off" spellcheck="false"/></label> <label><span>Password</span> <input type="password" maxlength="80" autocomplete="off"/></label> <!> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel"> </button> <button type="submit" class="os-dialog-primary"> </button></div></form></section></div>');
function h2(e, t) {
  ot(t, !0);
  let r = bi(t, "controller", 7), n = /* @__PURE__ */ G(He(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ G(""), o = /* @__PURE__ */ G(!1), s;
  async function a(K) {
    if (K.preventDefault(), u(o)) return;
    const P = u(n).replace(/\s+/g, " ").trim();
    if (!P) {
      r().lock.error = "Enter a user name to sign in.", s?.focus({ preventScroll: !0 });
      return;
    }
    A(o, !0);
    try {
      const ee = r().accounts.find((re) => re.name.toLowerCase() === P.toLowerCase());
      ee ? await r().signInAccount(ee.id) : await r().signIn(P), A(i, "");
    } finally {
      A(o, !1);
    }
  }
  async function l(K) {
    if (!u(o)) {
      A(o, !0);
      try {
        await r().signInAccount(K);
      } finally {
        A(o, !1);
      }
    }
  }
  wr(() => {
    r().signInPromptOpen && requestAnimationFrame(() => {
      s && (s.focus({ preventScroll: !0 }), s.value && s.select());
    });
  });
  var c = d2(), f = E(c), d = E(f), p = L(d, !0), h = w(d, 2), m = L(h, !0), g = w(h, 2), v = (K) => {
    var P = u2();
    Je(P, 21, () => r().accounts, (ee) => ee.id, (ee, re) => {
      var ue = c2();
      let Se;
      var X = E(ue), J = E(X), pe = (oe) => {
        var me = l2();
        Q(() => se(me, "src", u(re).avatar)), F(oe, me);
      }, ve = (oe) => {
        var me = li();
        Q((Ae) => $(me, Ae), [() => Ui(u(re).name)]), F(oe, me);
      };
      de(J, (oe) => {
        u(re).avatar ? oe(pe) : oe(ve, -1);
      }), x(X);
      var he = w(X, 2), Me = L(he, !0);
      x(ue), Q(() => {
        se(ue, "title", "Sign in as " + u(re).name), Se = Re(ue, 1, "", null, Se, { selected: u(re).id === r().activeAccountId }), $(Me, u(re).name);
      }), C("click", ue, () => l(u(re).id)), F(ee, ue);
    }), x(P), F(K, P);
  };
  de(g, (K) => {
    r().accounts.length && K(v);
  });
  var _ = w(g, 2), S = E(_), b = w(E(S), 2);
  Ve(b), Xe(b, (K) => s = K, () => s), x(S);
  var k = w(S, 2), y = w(E(k), 2);
  Ve(y), x(k);
  var I = w(k, 2), T = (K) => {
    var P = f2(), ee = L(P, !0);
    Q(() => $(ee, r().lock.error)), F(K, P);
  };
  de(I, (K) => {
    r().lock.error && K(T);
  });
  var D = w(I, 2), z = E(D), R = L(z, !0), B = w(z, 2), ie = L(B, !0);
  x(D), x(_), x(f), x(c), Q(() => {
    $(p, r().activeAccount ? r().activeAccount.name : "Sign in to HummingOS"), $(m, r().activeAccount ? "Choose another profile below or sign in with a new name." : "Signing in is optional. A local profile keeps your own name, picture and settings."), b.disabled = u(o), y.disabled = u(o), $(R, r().activeAccount ? "Close" : "Continue without signing in"), B.disabled = u(o), $(ie, u(o) ? "Signing in…" : "Sign in");
  }), C("click", c, (K) => {
    K.target === K.currentTarget && r().continueWithoutSignIn();
  }), vr("submit", _, a), hr(b, () => u(n), (K) => A(n, K)), hr(y, () => u(i), (K) => A(i, K)), C("click", z, () => r().continueWithoutSignIn()), F(e, c), st();
}
xt(["click"]);
var p2 = /* @__PURE__ */ Z('<section><div class="os-wallpaper"></div> <!> <div class="os-workspace" id="os-workspace"><!> <div class="os-window-layer" id="os-window-layer"></div> <!> <!> <!></div> <!> <!> <!> <!> <div id="os-toast" role="status"> </div></section>');
function v2(e, t) {
  ot(t, !0);
  let r = bi(t, "controller", 7);
  Am(r());
  let n, i, o = /* @__PURE__ */ G(!1), s = !1, a = null;
  const l = /* @__PURE__ */ ye(() => ic(r().prefs.wallpaper).id);
  function c(M) {
    const te = M.target;
    te && (r().launcherOpen && !te.closest("#os-launcher") && !te.closest(".os-start-button") && (r().launcherOpen = !1), r().quickOpen && !te.closest("#os-quick") && !te.closest(".os-tray") && !te.closest(".os-top-button") && (r().quickOpen = !1), r().contextMenu.open && !te.closest("#os-context") && (r().contextMenu.open = !1));
  }
  function f(M) {
    const te = M.target;
    if (!te) return;
    if (te.closest(".os-context-menu")) {
      M.preventDefault();
      return;
    }
    if (te.closest(".os-window") || te.closest(".os-desktop-icon") || te.closest(".os-launcher") || te.closest(".os-quick-panel")) return;
    M.preventDefault(), r().closePanels();
    const we = i.getBoundingClientRect(), O = r().uiScale;
    r().openContextMenu(Math.max(6, (M.clientX - we.left) / O), Math.max(6, (M.clientY - we.top) / O));
  }
  function d(M) {
    if (!r().prefs.taskbarAutoHide || r().prefs.taskbarMode === "floating") {
      u(o) && A(o, !1);
      return;
    }
    M.clientY >= window.innerHeight - 9 ? A(o, !0) : M.target?.closest(".os-taskbar") || A(o, !1);
  }
  function p(M) {
    const te = String(M.key || "").toLowerCase();
    return [
      "meta",
      "os",
      "super",
      "hyper"
    ].includes(te) || [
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
  function h(M) {
    return !M.ctrlKey || !M.altKey || M.metaKey ? !1 : String(M.key || "").toLowerCase() === "t" || M.code === "KeyT";
  }
  function m() {
    r().lock.visible || r().openApp("console");
  }
  const g = /* @__PURE__ */ new WeakMap();
  let v = null;
  function _(M) {
    if (r().lock.visible) {
      M || (s = !0);
      return;
    }
    M || (s = !0, r().toggleLauncher());
  }
  function S() {
    if (r().lock.visible) {
      s = !1;
      return;
    }
    s || r().toggleLauncher(), s = !1;
  }
  function b(M) {
    if (p(M)) {
      M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), _(M.repeat);
      return;
    }
    h(M) && (M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), m());
  }
  function k(M) {
    p(M) && (M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), S());
  }
  function y(M) {
    let te;
    try {
      te = M.document;
    } catch {
      return;
    }
    if (!(!te || g.get(M) === te)) {
      g.set(M, te);
      try {
        M.addEventListener("keydown", b, !0), M.addEventListener("keyup", k, !0);
      } catch {
      }
    }
  }
  function I(M, te = 0) {
    if (te > 6) return;
    let we;
    try {
      we = Array.from(M.querySelectorAll("iframe"));
    } catch {
      return;
    }
    for (const O of we) {
      let W = null;
      try {
        W = O.contentWindow;
      } catch {
      }
      if (W) {
        y(W);
        try {
          const fe = W.document;
          fe && I(fe, te + 1);
        } catch {
        }
      }
    }
  }
  function T(M) {
    const te = M.detail;
    te && (te.phase === "down" ? _(!!te.repeat) : te.phase === "up" ? S() : te.phase === "terminal" && m());
  }
  function D(M, te) {
    const we = Aa(M.id);
    if (!we) return;
    const O = String(te.key || "").toLowerCase(), W = te.ctrlKey || te.metaKey;
    if (W && (O === "t" || O === "n")) {
      O === "t" && te.shiftKey ? we.reopenTab() : we.newTab();
      return;
    }
    if (W && O === "w") {
      we.closeTab();
      return;
    }
    if (W && O === "l") {
      we.focusAddress();
      return;
    }
    if (W && O === "d") {
      we.bookmark();
      return;
    }
    if (W && O === "h") {
      we.history();
      return;
    }
    if (W && O === "r") {
      we.reload();
      return;
    }
    if (W && O === "tab") {
      we.cycle(te.shiftKey ? -1 : 1);
      return;
    }
    if (te.key === "F5") {
      we.reload();
      return;
    }
    if (te.altKey && te.key === "ArrowLeft") {
      we.back();
      return;
    }
    if (te.altKey && te.key === "ArrowRight") {
      we.forward();
      return;
    }
  }
  function z(M, te) {
    a && clearInterval(a);
    let we = 0;
    a = setInterval(() => {
      we += 1;
      const O = Aa(M);
      O ? (a && clearInterval(a), a = null, te ? O.reopenTab() : O.newTab()) : we > 100 && (a && clearInterval(a), a = null);
    }, 100);
  }
  function R(M = !1) {
    const te = r().windows.find((O) => O.appId === "browser");
    if (te) {
      r().focusWindow(te.id);
      const O = Aa(te.id);
      if (O) {
        M ? O.reopenTab() : O.newTab();
        return;
      }
      z(te.id, M);
      return;
    }
    r().openApp("browser");
    const we = r().windows.find((O) => O.appId === "browser");
    we && z(we.id, M);
  }
  function B(M) {
    if (p(M)) {
      M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), _(M.repeat);
      return;
    }
    if (r().lock.visible) return;
    const te = String(M.key || "").toLowerCase(), we = te === "t" || M.code === "KeyT";
    if (h(M)) {
      M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), m();
      return;
    }
    if (M.target?.closest?.(".console-nano-shell")) return;
    if (M.key === "Escape") {
      r().closePanels();
      return;
    }
    const O = r().focusedWindow, W = M.ctrlKey || M.metaKey;
    if (W && we && !M.altKey) {
      M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), R(M.shiftKey);
      return;
    }
    const fe = /* @__PURE__ */ new Set([
      "n",
      "w",
      "l",
      "r",
      "tab",
      "d",
      "h"
    ]), ze = M.shiftKey && [
      "i",
      "j",
      "c"
    ].includes(te);
    if (W && (fe.has(te) || ze)) {
      M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), O?.appId === "browser" && D(O, M);
      return;
    }
    if (M.key === "F5" || M.key === "F12") {
      M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), O?.appId === "browser" && D(O, M);
      return;
    }
    if (M.altKey && (M.key === "ArrowLeft" || M.key === "ArrowRight")) {
      M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), O?.appId === "browser" && D(O, M);
      return;
    }
    M.altKey && M.key === "F4" && O && (M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), r().closeWindow(O.id));
  }
  function ie(M) {
    p(M) && (M.preventDefault(), M.stopPropagation(), M.stopImmediatePropagation(), S());
  }
  function K() {
    r().noteActivity();
  }
  Sr(() => {
    document.addEventListener("keydown", B, !0), document.addEventListener("keyup", ie, !0), window.addEventListener("pointerdown", K, !0), window.addEventListener("hummingos-home-key", T);
    const M = () => I(document);
    return document.addEventListener("load", M, !0), v = setInterval(() => I(document), 400), I(document), () => {
      document.removeEventListener("keydown", B, !0), document.removeEventListener("keyup", ie, !0), window.removeEventListener("pointerdown", K, !0), window.removeEventListener("hummingos-home-key", T), document.removeEventListener("load", M, !0), v && clearInterval(v), v = null, a && clearInterval(a);
    };
  });
  var P = p2();
  let ee;
  var re = w(E(P), 2);
  vk(re, { get controller() {
    return r();
  } });
  var ue = w(re, 2), Se = E(ue);
  kk(Se, { get controller() {
    return r();
  } });
  var X = w(Se, 2);
  Je(X, 21, () => r().windows, (M) => M.id, (M, te) => {
    MS(M, {
      get controller() {
        return r();
      },
      get win() {
        return u(te);
      }
    });
  }), x(X);
  var J = w(X, 2), pe = (M) => {
    LS(M, { get controller() {
      return r();
    } });
  };
  de(J, (M) => {
    r().launcherOpen && M(pe);
  });
  var ve = w(J, 2), he = (M) => {
    HS(M, { get controller() {
      return r();
    } });
  };
  de(ve, (M) => {
    r().quickOpen && M(he);
  });
  var Me = w(ve, 2), oe = (M) => {
    BS(M, { get controller() {
      return r();
    } });
  };
  de(Me, (M) => {
    r().contextMenu.open && M(oe);
  }), x(ue), Xe(ue, (M) => i = M, () => i);
  var me = w(ue, 2);
  qS(me, { get controller() {
    return r();
  } });
  var Ae = w(me, 2), Fe = (M) => {
    QS(M, { get controller() {
      return r();
    } });
  };
  de(Ae, (M) => {
    r().lock.visible && M(Fe);
  });
  var ae = w(Ae, 2), ge = (M) => {
    h2(M, { get controller() {
      return r();
    } });
  };
  de(ae, (M) => {
    r().signInPromptOpen && M(ge);
  });
  var Le = w(ae, 2);
  a2(Le, { get controller() {
    return r();
  } });
  var Ne = w(Le, 2);
  let Ze;
  var gt = L(Ne, !0);
  x(P), Xe(P, (M) => n = M, () => n), Q((M, te, we, O, W) => {
    ee = Re(P, 1, "os-root", null, ee, { "os-taskbar-revealed": u(o) }), se(P, "data-theme", r().prefs.theme), se(P, "data-wallpaper", u(l)), se(P, "data-reduce-motion", M), se(P, "data-taskbar-autohide", te), se(P, "data-taskbar-mode", r().prefs.taskbarMode), se(P, "data-taskbar-liquid", we), se(P, "data-taskbar-icons", r().prefs.taskbarIconSize), se(P, "data-desktop-icons", O), Sn(P, W), Ze = Re(Ne, 1, "os-toast", null, Ze, {
      visible: r().toast.visible,
      "os-toast-error": r().toast.tone === "error"
    }), $(gt, r().toast.message);
  }, [
    () => String(r().prefs.reduceMotion || !r().prefs.animations),
    () => String(r().prefs.taskbarAutoHide),
    () => String(r().prefs.taskbarLiquidGlass),
    () => String(r().prefs.showDesktopIcons),
    () => `--taskbar-alpha:${Math.max(0.1, 1 - r().prefs.taskbarTransparency / 100)};--accent:${r().prefs.accentColor};--ui-scale:${r().uiScale};--font-scale:${r().prefs.fontScale / 100};--wallpaper-image:url("${oh(r().prefs.wallpaper)}")`
  ]), vr("pointerdown", P, c, !0), C("pointermove", P, d), vr("pointerleave", P, () => {
    A(o, !1);
  }), C("keydown", P, K), C("contextmenu", P, (M) => {
    r().lock.visible && M.preventDefault();
  }), C("contextmenu", ue, f), F(e, P), st();
}
xt([
  "pointermove",
  "keydown",
  "contextmenu"
]);
function m2(e) {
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
function x2(e = {}) {
  const t = new fk(e);
  t.startClock();
  const r = document.querySelector("#app") || document.body;
  document.documentElement.classList.add("os-desktop-active");
  let n = null;
  try {
    r.replaceChildren(), n = Hl(v2, {
      target: r,
      props: { controller: t }
    });
  } catch (i) {
    throw console.error("[HummingOS] The desktop could not be mounted", i), i;
  }
  return m2(t), {
    controller: t,
    destroy() {
      try {
        n && qf(n);
      } catch {
      }
      t.destroy(), document.documentElement.classList.remove("os-desktop-active");
    }
  };
}
export {
  fk as DesktopController,
  x2 as startDesktop
};
