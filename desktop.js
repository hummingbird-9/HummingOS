var Xi = Array.isArray, Oh = Array.prototype.indexOf, ii = Array.prototype.includes, Ks = Array.from, uc = Object.keys, el = Object.defineProperty, wr = Object.getOwnPropertyDescriptor, Ph = Object.getOwnPropertyDescriptors, fc = Object.prototype, Mh = Array.prototype, Nu = Object.getPrototypeOf, ma = Object.isExtensible, Nh = Object.prototype.hasOwnProperty, zh = () => {
};
function $h(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function zu() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
var NS = 1 << 24, Jt = 2048, Dt = 4096, tl = 8192, $u = 16384, Cu = 32768, ga = 1 << 25, Xs = 65536, Ch = 1 << 17, si = 1 << 19, Lr = 1 << 28, zS = 1 << 20, dc = 1 << 21, rl = 1 << 22, Hr = 1 << 23, Dh = 1 << 27, sn = 1 << 26, zn = /* @__PURE__ */ Symbol("$state"), Du = /* @__PURE__ */ Symbol("component"), Lu = /* @__PURE__ */ Symbol("legacy props"), Lh = /* @__PURE__ */ Symbol("proxy path"), Ru = /* @__PURE__ */ Symbol("attributes"), wa = /* @__PURE__ */ Symbol("class"), _a = /* @__PURE__ */ Symbol("style"), ba = /* @__PURE__ */ Symbol("text"), Pi = /* @__PURE__ */ Symbol("form reset"), ya = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Rh = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var Hh = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, on = {}, dt = /* @__PURE__ */ Symbol("uninitialized");
function Fh(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Qs(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function jh(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Zh(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var ve = !1;
function yr(e) {
  ve = e;
}
var nl = !1;
function Is(e) {
  nl = e;
}
var Se;
function At(e) {
  if (e === null)
    throw Qs(), on;
  return Se = e;
}
function Qi() {
  return At(/* @__PURE__ */ Er(Se));
}
function S(e) {
  if (ve) {
    if (/* @__PURE__ */ Er(Se) !== null)
      throw Qs(), on;
    Se = e;
  }
}
function Vt(e = 1) {
  if (ve) {
    for (var t = e, r = Se; t--; ) r = /* @__PURE__ */ Er(r);
    Se = r;
  }
}
function Os(e = !0) {
  for (var t = 0, r = Se; ; ) {
    if (dr(r) === 8) {
      var n = jn(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ Er(r);
    e && pl(r), r = i;
  }
}
function il(e) {
  if (!e || dr(e) !== 8)
    throw Qs(), on;
  return jn(e) ?? "";
}
function Hu(e) {
  return e === this.v;
}
function Bh(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Fu(e) {
  return !Bh(e, this.v);
}
function sl(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function ju(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function Uh(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Wh(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Gh(e) {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function qh(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Vh(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Jh(e) {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Zu(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function Yh(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Kh(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Xh(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Qh(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function ep(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var Nn = [];
function Bu() {
  var e = Nn;
  Nn = [], $h(e);
}
function $r(e) {
  if (Nn.length === 0 && !Mi) {
    var t = Nn;
    queueMicrotask(() => {
      t === Nn && Bu();
    });
  }
  Nn.push(e);
}
function tp() {
  for (; Nn.length > 0; ) Bu();
}
var rp = ~(Jt | Dt);
function ot(e, t) {
  e.f = e.f & rp | t;
}
function es(e) {
  (e.f & 512) !== 0 || e.edges === null ? ot(e, 0) : ot(e, Dt);
}
function np(e) {
  let t = e.p;
  for (; t !== null && t.c === null; ) t = t.p;
  return t?.c ?? null;
}
function ip(e, t) {
  return e === null && sl({ name: t }), e.c ??= new Map(np(e) || void 0);
}
var vt = null;
function Yn(e) {
  vt = e;
}
function sp(e, t) {
  const r = ip(vt, "setContext");
  if (0)
    var n;
  return r.set(e, t), t;
}
function tt(e, t = !1, r) {
  vt = {
    p: vt,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: we,
    l: null
  };
}
function rt(e) {
  var t = vt, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) sf(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, vt = t.p, ol(e);
}
function ol(e = {}) {
  return el(e, Du, { value: !0 }), e;
}
function oi() {
  return !0;
}
var Y = null;
function op(e, t, r, n) {
  var i = we, s = t.map(oi() ? Bi : al);
  {
    n(s);
    return;
  }
  var o = e.filter((u) => !u.settled);
  if (o.length > 0) {
    var a = ap(ve || nl), l = Uu();
    (o.length === 1 ? o[0].promise : Promise.all(o.map((u) => u.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        a(o[0].run.get_batch());
        try {
          c();
        } catch (u) {
          _r(u, i);
        } finally {
          ka();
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
      var u = r.map((h) => /* @__PURE__ */ up(h)), f = null;
      ts(() => {
        for (var h of u) if (fp(h)) {
          d(h);
          return;
        }
        f !== null ? ge.revalidate_branch(f) : f = Rt(() => {
          try {
            n([...s, ...u]);
          } catch (m) {
            _r(m, i);
          }
        });
      }, Xs);
    }
  }
}
function ap(e = !1) {
  var t = we, r = ke, n = vt, i = ge, s = null;
  if (0) var o;
  return function(l = i) {
    xr(t), Yt(r), Yn(n), Is(e), l !== null && (t.f & 16384) === 0 && Ut(l).activate();
  };
}
var lp = !1;
function ka(e = !0) {
  lp = !1, Is(!1), xr(null), Yt(null), Yn(null), e && ge?.deactivate();
}
var cp = null;
function Uu() {
  var e = we, t = e.b, r = Ut(ge);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), Ut(r).decrement(e);
  };
}
function Ut(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function Bi(e) {
  var t = 2 | Jt;
  return we !== null && (we.f |= si), {
    ctx: vt,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Hu,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: dt,
    wv: 0,
    parent: we,
    ac: null
  };
}
var Wr = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function up(e, t, r, n) {
  var i = Ui(dt);
  i.f |= rl;
  var s = /* @__PURE__ */ new Set(), o = cp, a = o && ge, l = o && [];
  function c(u = !1) {
    var f = l;
    if (f !== null) {
      l = u ? null : [], u && (a = null);
      for (const h of f) h();
    }
  }
  return rv(() => {
    var u = we, f = zu();
    try {
      var h = e();
      if (h === dt) return;
      var m = Promise.resolve(h), p = Pt?.signal;
      m.then((y) => {
        ka(), p?.aborted || f.resolve(y);
      }, (y) => {
        ka(), !(p?.aborted || y === ya && o === null) && f.reject(y === ya ? Wr : y);
      });
    } catch (y) {
      f.reject(y);
    }
    var v = ge, g = Uu();
    v.async_deriveds?.get(u)?.reject(Wr), s.add(f), (v.async_deriveds ??= /* @__PURE__ */ new Map()).set(u, f);
    const _ = (y, b = void 0) => {
      if (l !== null && b !== Wr && (a ??= v, Ut(v) !== Ut(a))) {
        l.push(() => {
          var k = (u.f & 16384) !== 0 || (v.linked ? v.async_deriveds?.get(u) !== f : !Ut(v).linked);
          _(y, k ? Wr : b);
        });
        return;
      }
      if (g(), s.delete(f), b) {
        if (l !== null && a !== null && (s.size > 0 || b === Wr) && Ut(a) === Ut(v) && Ut(v).async_deriveds?.get(u) === f) {
          a = null, c();
          return;
        } else if (b === Wr) return;
      }
      var x = i.equals(y) && !b && (i.f & 8388608) === 0;
      Ut(v).capture(i, b ?? y, x, !!b), o !== null && (o.switch(v), o.continued.push(() => c(!0)), o = null), n?.(b), n = void 0;
    };
    f.promise.then(_, (y) => _(null, y || "unknown"));
  }), ml(() => {
    n?.(Wr), n = void 0;
    for (const u of s) u.reject(Wr);
    l !== null && queueMicrotask(() => c(!0));
  }), i;
}
function fp(e) {
  return (Te?.get(e) ?? e).v === dt;
}
// @__NO_SIDE_EFFECTS__
function Ie(e) {
  const t = /* @__PURE__ */ Bi(e);
  return hf(t), t;
}
// @__NO_SIDE_EFFECTS__
function al(e) {
  const t = /* @__PURE__ */ Bi(e);
  return t.equals = Fu, t;
}
function dp(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) Et(t[r]);
  }
}
function eo(e) {
  var t = we, r = e.parent;
  if (!hr && r !== null && e.v !== dt && (r.f & 24576) !== 0)
    return Fh(), es(e), e.v;
  xr(r);
  var n = Ep;
  try {
    return dp(e), _f(e);
  } finally {
    xr(t);
  }
}
function Ps(e) {
  var t = e;
  if (co(t)) {
    var r = et?.records, n = r?.get(t), i = n === void 0 ? null : kl(t);
    if (n !== void 0 && Vi(n.deps, n.dv, i)) {
      if (ln(i)) return;
      r.delete(t), kf(t, n);
    } else eo(t);
  }
}
function Ms(e) {
  return e;
  var t, r, n, i, s, o, a, l, c;
}
function hp(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), xl(t), t.fn !== null && (t.teardown = zh), Al(t), wl(t));
}
function Wu(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && Ji(t);
}
var bt = null, Tn = null, ge = null, us = null, Xe = null;
function Sa(e) {
  Xe = e;
}
function Ns(e) {
  var t = Xe = {
    reverted_values: new Map(Xe?.reverted_values),
    derived_cache: null,
    parent: Xe
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function ll(e, t) {
  for (var r = Xe; r !== null; r = r.parent) {
    var n = r.reverted_values;
    if (t !== void 0) {
      var i = n.get(e);
      if (i === void 0 || i.v === xi(e)) continue;
      n.set(t, {
        v: t.v,
        wv: lo(),
        e: !1,
        assigned: !1
      });
    }
    n.delete(e), r.derived_cache?.clear();
  }
}
var Te = null;
function xi(e) {
  return (Te?.get(e) ?? e).v;
}
var Kr = null, et = null, xa = null, pp = /* @__PURE__ */ new Set(), vp = /* @__PURE__ */ new Set(), Mi = !1, Ni = null, zi = null, hc = 0, bs = 0;
function cl() {
  return ++bs;
}
var mp = 1, Go = null, pc = 0, Aa = [], zs = [];
function gp(e) {
  for (let t = zs.length - 1; t >= 0; t--) e.wv >= zs[t] && Aa[t].push(e);
}
var Rr = class Ea {
  id = mp++;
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
    Tn === null ? bt = Tn = this : (Tn.next = this, this.prev = Tn), Tn = this;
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
      (n & 24576) === 0 && !this.#d(r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, Dt), this.revalidate_branch(r));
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
    if (ge = us = this, this.#e !== null && this.#o.length > 0) {
      for (const y of this.#o) {
        var t = this.#e.get(y) ?? 0;
        t <= 1 ? this.#e.delete(y) : this.#e.set(y, t - 1);
      }
      this.#o.length = 0;
    }
    if (Xe?.derived_cache?.clear(), this.started = !0, Go = this.id, this.#s !== null) {
      for (const [y, b] of this.#s) this.#A(y, b);
      this.#s.clear();
    }
    this.activate();
    for (var r = Ni = [], n = [], i = zi = [], s = pc + 1; this.#n.length > 0; ) {
      hc++ > 1e3 && (this.#x(), wp());
      var o = ++pc, a = this.#v(o);
      Aa.push(a), zs.push(o);
      try {
        for (let y = 0; y < a.length; y++) {
          var l = a[y];
          (l.f & 16384) === 0 && this.#p(l, r, n, o);
        }
      } catch (y) {
        const b = this.#g();
        if (b)
          this.#u(n), this.#u(r), this.#u(this.#n), this.#u(i);
        else {
          for (const x of this.#n) ot(x, 0);
          for (const x of i) ot(x, 0);
        }
        this.#n = [];
        for (const x of a) Vu(x, 0);
        throw b || this.discard(), y;
      } finally {
        Aa.pop(), zs.pop();
      }
      if (this.#n.length > 0) {
        for (const y of n) this.#n.push(y);
        for (const y of r) this.#n.push(y);
        n.length = 0, r.length = 0;
      }
    }
    if (ge = null, i.length > 0) {
      var c = Ea.ensure();
      for (const y of i) (y.f & 6144) !== 0 && c.schedule(y, Dt);
    }
    if (Ni = null, zi = null, this.merge_requests !== null && this.merge_requests.size > 0) {
      const y = Array.from(this.merge_requests, Ut).filter((b) => b !== this && b.linked && !b.is_fork).sort((b, x) => b.id - x.id);
      if (this.merge_requests.clear(), y.length > 0) {
        this.#u(n), this.#u(r);
        for (var u = this, f = y.length; f--; ) {
          var h = y[f];
          h !== u && (h.#k(u), u = h);
        }
        return u;
      }
    }
    const m = this.#_();
    if (m)
      return this.#u(n), this.#u(r), m.#k(this), m;
    this.#T(!0), this.#E(this.#t);
    var p = fs, v = Vn;
    try {
      fs = !0;
      var g = vc(n);
      vc(r, g);
    } finally {
      fs = p, Vn = v;
    }
    this.#i?.resolve();
    var _ = ge;
    if (!this.#e?.size && (this.#n.length === 0 || _ !== null) && this.#x(), _ !== null && Xe !== null)
      for (const [y, b] of Xe.reverted_values) _.previous.get(y)?.wv !== b.wv && Xe.reverted_values.delete(y);
    return _;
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
            (s & 6144) === 0 && ot(l, Dt), r.add(l);
            continue;
          }
          var o = l;
          n.has(o) || (n.add(o), (s & 155648) === 0 && !this.is_skipped(o) && this.schedule(o, Dt));
        }
    }
  }
  #p(t, r, n, i) {
    t.wv = i - 1;
    for (var s = t.first; s !== null; ) {
      var o = s.f, a = (o & 96) !== 0;
      if (!(a && s.wv < i || (o & 139264) !== 0 || this.#d(s)) && s.fn !== null) {
        a ? (o & 64) !== 0 && (s.wv = i - 1) : (o & 4) !== 0 ? r.push(s) : (o & 1048576) !== 0 ? n.push(s) : co(s) && Ji(s);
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
      (this.records ??= /* @__PURE__ */ new Map()).set(i, s), t.records?.delete(i), Ls(i, r);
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
      var n = t[r], i = n.f & (Jt | Dt);
      i !== 0 && (this.#b(n, n.dv === null ? Dt : i), ot(n, 0));
    }
  }
  capture(t, r, n, i = !1, s = null) {
    var o = this.previous.get(t), a = bp(this, t);
    o === void 0 && (o = a?.previous.get(t), o === void 0 && (t.v !== dt || (t.f & 4194306) === 0) && (o = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Hr) !== 0,
      assigned: (t.f & sn) !== 0
    }), o !== void 0 && this.previous.set(t, o)), hr ? ll(t) : o !== void 0 && (Xe?.reverted_values.set(t, o), Xe?.derived_cache?.clear());
    var l = {
      v: r,
      wv: n ? t.wv : lo(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & rl) !== 0
    };
    this.current.set(t, l), fs && (Vn ??= /* @__PURE__ */ new Set()).add(t), Te?.set(t, l), n && ao(), Kr?.delete(t), !this.is_fork && a !== null && a.previous.set(t, l), !this.is_fork && !n && a === null && yp(t, l), n || (bs++, this.mark(t, Jt, s));
  }
  deactivate() {
    ge = us = et = null;
  }
  flush() {
    var t = Ns(this.previous);
    try {
      this.#c();
    } finally {
      hc = 0, xa = null, Ni = null, zi = null, Xe = t.parent, this.deactivate();
    }
  }
  discard() {
    this.#E(this.#r), this.#x(), this.#i?.resolve();
  }
  #S() {
    return;
    for (let s = bt; s !== null; s = s.next)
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
          i && t ? s.discard() : r.length > 0 && (s.#m(r), pp.add(s));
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
    (this.#t ??= /* @__PURE__ */ new Map()).set(t, Xr?.size ? Xr : null);
  }
  ondiscard(t) {
    (this.#r ??= /* @__PURE__ */ new Map()).set(t, Xr?.size ? Xr : null);
  }
  #E(t) {
    t === null || t.size === 0 || (Zn(() => {
      for (const [n, i] of t) {
        if (i === null) {
          n(this);
          continue;
        }
        var r = Ns();
        for (const [s, o] of i) r.reverted_values.has(s) && r.reverted_values.set(s, o);
        try {
          n(this);
        } finally {
          Xe = r.parent;
        }
      }
    }), t.clear());
  }
  settled() {
    return (this.#i ??= zu()).promise;
  }
  static ensure() {
    if (ge === null) {
      const t = ge = new Ea();
      us === null && !Mi && $r(() => {
        t.started || t.flush();
      });
    }
    return ge;
  }
  activate() {
    ge = this, et = this, Go !== this.id && (Go = null);
  }
  with_view(t) {
    return et === this ? t() : xp(() => (this.activate(), t()));
  }
  get_record(t) {
    var r = this.records?.get(t);
    return r;
    var n;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null)
      for (var s = oi(), o = i.length, a = 0; a < o; a++) {
        var l = i[a], c = l.f;
        if (!(!s && l === we)) {
          var u = (c & Jt) === 0;
          if (Xp && (c & 131072) !== 0) {
            if (!this.is_fork) {
              u && ot(l, r);
              var f = l;
              $s.size === 0 && $r(kp), $s.set(f, this);
            }
          } else if ((c & 2) !== 0) {
            u && ot(l, r);
            var h = l;
            Kr?.delete(h), h.mv !== bs && (h.mv = bs, this.mark(h, Dt, n));
          } else if (u) {
            var m = l;
            (c & 16) !== 0 && Mr !== null && (ot(m, r), Mr.add(m)), n !== null ? (ot(m, r), n.push(m)) : this.schedule(m, r);
          }
        }
      }
  }
  schedule(t, r) {
    if (xa = t, us === this || !this.started && !this.is_fork && t === ke) {
      this.#A(t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && et === null) {
      this.#A(t, r);
      return;
    }
    (t.f & 2097152) === 0 && (r = Dt), this.#b(t, r);
  }
  #A(t, r) {
    (t.f & 2048) === 0 && ot(t, r), this.#n.push(t);
  }
  #T(t = !1) {
    var r = this.records;
    if (r !== null) {
      this.records = null;
      for (const [i, s] of r) {
        if ((i.f & 16386) === 0) {
          var n = !1;
          t && !n && kf(i, s), mv(i);
        }
        Ls(i, s);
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
      t === null ? bt = r : t.next = r, r === null ? Tn = t : r.prev = t, this.linked = !1, this.#T();
    }
  }
};
function ul(e) {
  return Gu(e);
}
function Gu(e) {
  var t = Mi, r = et !== ge ? et : null;
  Mi = !0;
  try {
    var n;
    for (e && (Gu(), n = e()); ; ) {
      if (tp(), ge === null) return n;
      ge.flush();
    }
  } finally {
    Mi = t, et = r;
  }
}
function wp() {
  if (0) {
    var e;
    for (const r of ge.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    Vh();
  } catch (r) {
    _r(r, xa);
  }
}
var fs = !1, Vn = null, Mr = null, Xr = null;
function _p(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function vc(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && !ge?.is_skipped(i) && !_p(i) && co(i)) {
      Mr = /* @__PURE__ */ new Set();
      var s = qi;
      if (Ji(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && so(i), Mr?.size > 0) {
        var o = Xe;
        t !== null && Ns(t);
        var a = Xr;
        Xr = new Map(t);
        try {
          for (const c of Mr) {
            if ((c.f & 24576) !== 0 || ge?.is_skipped(c)) continue;
            const u = [c];
            let f = c.parent;
            for (; f !== null; )
              Mr.has(f) && (Mr.delete(f), u.push(f)), f = f.parent;
            for (let h = u.length - 1; h >= 0; h--) {
              const m = u[h];
              (m.f & 24576) !== 0 || ge?.is_skipped(m) || Ji(m);
            }
          }
        } finally {
          Xr = a, Mr?.clear(), Xe = o;
        }
      }
      if (qi !== s && ge !== null && Vn !== null) for (const c of Vn) {
        var l = ge.current.get(c);
        l !== void 0 && l.wv > s && (t ??= /* @__PURE__ */ new Map()).set(c, l);
      }
    }
    Vn?.clear();
  }
  return Mr = null, t;
}
function bp(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function yp(e, t) {
  ao(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Hr : e.f & ~Hr, (e.f & 2) !== 0 && (e.f |= sn, es(e));
}
var $s = /* @__PURE__ */ new Map(), qu = !1, mc = null;
function kp() {
  ul(() => {
    const t = $s;
    $s = /* @__PURE__ */ new Map();
    for (const [r, n] of t) {
      const i = Sp.get(r);
      (r.f & 16384) === 0 && ((r.f & 10240) === 0 && ((r.f & 4096) === 0 && ot(r, Dt), co(r) === !1) || Ip(i));
    }
  });
}
var Sp = /* @__PURE__ */ new WeakMap(), to = !1;
function xp(e) {
  var t = Te, r = Kr, n = et;
  et = null;
  try {
    return e();
  } finally {
    et = n;
  }
}
function Vu(e, t) {
  if (!(t !== 0 && (e.f & 32) !== 0 && e.wv < t)) {
    ot(e, 0);
    for (var r = e.first; r !== null; )
      Vu(r, t), r = r.next;
  }
}
function gc(e, t) {
  return e.label = t, Ap(e.v, t), e;
}
function Ap(e, t) {
  var r;
  try {
    r = e?.[Lh];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var Ep = /* @__PURE__ */ new Set();
function Ui(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: Hu,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function q(e, t) {
  const r = Ui(e, t);
  return hf(r), r;
}
// @__NO_SIDE_EFFECTS__
function Ju(e, t = !1, r = !0) {
  const n = Ui(e);
  return t || (n.equals = Fu), n;
}
function $i(e) {
  if (ke !== null) {
    var t = mc && ke === mc ? Ch : ke.f;
    ((t & 131072) !== 0 || !kr && (t & 4194322) !== 0) && oi() && (Sr === null || !Sr.has(e)) && Qh();
  }
}
function E(e, t, r = !1) {
  return $i(e), Jr(e, t, r);
}
function Jr(e, t, r = !1) {
  let n = r ? He(t) : t;
  return Wi(e, n, zi);
}
function Tp(e, t) {
  return $i(e), Wi(e, t, zi);
}
function Wi(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = Te?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = Rr.ensure();
    (e.f & 67110914) === 2050 && eo(e), s.capture(e, t, n, !1, r), oi() && we !== null && (we.f & 6240) === 0 && av(e);
  } else hr && ll(e);
  return t;
}
function Ip(e) {
  Tp(e, e.v + 1);
}
function wc(e) {
  Jr(e, e.v + 1);
}
var Op = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function _c(e) {
  return ((hr && !to && e.wv <= oo ? Xe?.reverted_values.get(e) : void 0) ?? Te?.get(e) ?? e).v;
}
function He(e) {
  if (typeof e != "object" || e === null || zn in e || Du in e) return e;
  const t = Nu(e);
  if (t !== fc && t !== Mh) return e;
  var r = /* @__PURE__ */ new Map(), n = Xi(e), i = /* @__PURE__ */ q(0), s = null, o = $n, a = (m) => {
    if ($n === o) return m();
    var p = ke, v = $n;
    Yt(null), xc(o);
    var g = m();
    return Yt(p), xc(v), g;
  }, l = e;
  n && r.set("length", /* @__PURE__ */ q(e.length, s));
  var c = "";
  let u = !1;
  function f(m) {
    if (!u) {
      u = !0, c = m, gc(i, `${c} version`);
      for (const [p, v] of r) gc(v, Pp(c, p));
      u = !1;
    }
  }
  var h = (m, p) => a(() => {
    var v = p?.writable ? p.value : dt, g = /* @__PURE__ */ q(v, s);
    try {
      g.v = He(v);
    } catch {
    }
    return g;
  });
  return new Proxy(l, {
    defineProperty(m, p, v) {
      (!("value" in v) || v.configurable === !1 || v.enumerable === !1 || v.writable === !1) && Kh(), $i(i);
      var g = r.get(p);
      return g === void 0 ? a(() => {
        var _ = /* @__PURE__ */ q(v.value, s);
        return r.set(p, _), _;
      }) : Jr(g, v.value, !0), !0;
    },
    deleteProperty(m, p) {
      $i(i);
      var v = r.get(p);
      if (v === void 0) {
        var g = wr(m, p);
        if (g === void 0) return !0;
        v = h(p, g), r.set(p, v);
      } else if (xi(v) === dt)
        return hr && ll(v, i), !0;
      return Jr(v, dt), wc(i), !0;
    },
    get(m, p, v) {
      if (p === zn) return e;
      var g = r.get(p);
      if (g === void 0) {
        var _ = p in m, y = _ ? wr(m, p) : void 0;
        (!_ || y?.writable || !y && ke !== null) && (g = a(() => {
          var x = y ? He(m[p]) : dt, k = /* @__PURE__ */ q(x, s);
          return k;
        }), r.set(p, g));
      }
      if (g !== void 0) {
        var b = d(g);
        return b !== dt ? b : Reflect.get(t, p, v);
      }
      return Reflect.get(m, p, v);
    },
    getOwnPropertyDescriptor(m, p) {
      this.has?.(m, p);
      var v = Reflect.getOwnPropertyDescriptor(m, p), g = r.get(p);
      if (g === void 0 && v === void 0 && ke !== null && (g = h(p, v), r.set(p, g)), g !== void 0) {
        var _ = d(g);
        if (_ === dt) return;
        if (v && "value" in v) v.value = _;
        else return {
          enumerable: !0,
          configurable: !0,
          value: _,
          writable: !0
        };
      }
      return v;
    },
    has(m, p) {
      if (p === zn) return !0;
      var v = r.get(p), g = v === void 0 && Reflect.has(m, p);
      return v !== void 0 || (we !== null || ke !== null) && (!g || wr(m, p)?.writable) ? (v === void 0 && (v = a(() => {
        var _ = g ? He(m[p]) : dt, y = /* @__PURE__ */ q(_, s);
        return y;
      }), r.set(p, v)), d(v) !== dt || p in t) : g;
    },
    set(m, p, v, g) {
      $i(i);
      var _ = r.get(p), y = wr(m, p), b = _ === void 0 ? y !== void 0 : xi(_) !== dt;
      if (!b && y === void 0 && p in m && (!(wr(t, p) ?? wr(fc, p))?.writable || !ma(m)))
        return !0;
      if (n && p === "length") for (var x = v; x < xi(_); x += 1) {
        var k = r.get(x + "");
        k === void 0 && x in m && (k = h(x + "", wr(m, x)), r.set(x + "", k)), k !== void 0 && Jr(k, dt);
      }
      if (_ === void 0)
        (!b || y?.writable) && (_ = h(p, y), Jr(_, He(v)), r.set(p, _));
      else {
        var T = a(() => He(v));
        Jr(_, T);
      }
      if (y?.set && y.set.call(g, v), !b) {
        if (n && typeof p == "string") {
          var P = r.get("length"), L = Number(p);
          Number.isInteger(L) && L >= xi(P) && Jr(P, L + 1);
        }
        wc(i);
      }
      return !0;
    },
    ownKeys(m) {
      d(i);
      var p = Reflect.ownKeys(m).filter((_) => {
        var y = r.get(_);
        return y === void 0 || _c(y) !== dt;
      });
      for (var [v, g] of r) _c(g) !== dt && !Nh.call(m, v) && p.push(v);
      return p;
    },
    setPrototypeOf() {
      Xh();
    }
  });
}
function Pp(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : Op.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
function Ta(e) {
  try {
    if (e !== null && typeof e == "object" && zn in e) return e[zn];
  } catch {
  }
  return e;
}
function Yu(e, t) {
  return Object.is(Ta(e), Ta(t));
}
var bc, Mp, Ku = Zu, Xu = Zu;
function Np() {
  if (bc === void 0) {
    bc = window, Mp = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Ku = wr(t, "firstChild").get, Xu = wr(t, "nextSibling").get, ma(e) && (e[wa] = void 0, e[Ru] = null, e[_a] = void 0, e.__e = void 0), ma(r) && (r[ba] = void 0);
  }
}
function zp(e) {
  return Y ? Y.createText(e) : document.createTextNode(e);
}
function Gi() {
  return Y ? Y.createText("") : document.createTextNode("");
}
function Ln() {
  return Y ? Y.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Fr(e) {
  return Y ? Y.getFirstChild(e) : Ku.call(e);
}
// @__NO_SIDE_EFFECTS__
function Er(e) {
  return Y ? Y.getNextSibling(e) : Xu.call(e);
}
function A(e, t) {
  if (!ve) return /* @__PURE__ */ Fr(e);
  var r = /* @__PURE__ */ Fr(Se);
  if (r === null) r = cr(Se, Gi());
  else if (t && dr(r) !== 3) {
    var n = Gi();
    return hn(r, n), At(n), n;
  }
  return t && ro(r), At(r), r;
}
function st(e, t = !1) {
  if (!ve) {
    var r = /* @__PURE__ */ Fr(e);
    return Cp(r) && jn(r) === "" ? /* @__PURE__ */ Er(r) : r;
  }
  if (t) {
    if (dr(Se) !== 3) {
      var n = Gi();
      return Se && hn(Se, n), At(n), n;
    }
    ro(Se);
  }
  return Se;
}
function D(e, t = !1) {
  if (!ve) return /* @__PURE__ */ Fr(e);
  var r = A(e, t);
  return S(e), r;
}
function w(e, t = 1, r = !1) {
  let n = ve ? Se : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ Er(n);
  if (!ve) return n;
  if (r) {
    if (dr(n) !== 3) {
      var s = Gi();
      return n === null ? i && Dp(i, s) : hn(n, s), At(s), s;
    }
    ro(n);
  }
  return At(n), n;
}
function fl(e) {
  if (Y) {
    for (var t = Y.getFirstChild(e); t !== null; ) {
      var r = Y.getNextSibling(t);
      Y.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function Qu() {
  return Xr === null ? !1 : (we.f & Cu) !== 0;
}
function ef(e, t, r) {
  return Y ? Y.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function Rn() {
  return Y ? Y.createFragment() : document.createDocumentFragment();
}
function $p(e = "") {
  return Y ? Y.createComment(e) : document.createComment(e);
}
function dl(e, t, r = "") {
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
function ro(e) {
  if (Y || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && dr(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Cp(e) {
  return Y ? !!e && dr(e) === 8 : e instanceof Comment;
}
function dr(e) {
  if (e != null) {
    if (Y) {
      const t = Y.getNodeType(e);
      return Hh[t];
    }
    return e.nodeType;
  }
}
function hl(e) {
  return Y ? "" : e.nodeName;
}
function tf(e) {
  return Y ? Y.getLastChild(e) : e.lastChild;
}
function rf(e) {
  return Y ? Y.getParent(e) : e.parentNode;
}
function cr(e, t) {
  return Y ? (Y.insert(e, t, null), t) : e.appendChild(t);
}
function hn(e, t) {
  if (Y) {
    var r = Y.getParent(e);
    Y.insert(r, t, e);
    return;
  }
  e.before(t);
}
function Dp(e, t) {
  if (Y) {
    var r = Y.getParent(e), n = Y.getNextSibling(e);
    Y.insert(r, t, n);
    return;
  }
  e.after(t);
}
function pl(e) {
  if (Y) {
    Y.remove(e);
    return;
  }
  e.remove();
}
function Lp(e, t) {
  return Y ? (Y.remove(t), t) : e.removeChild(t);
}
function Rp(e, t) {
  if (Y) {
    Y.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function jn(e) {
  return Y ? Y.getText(e) : e.nodeValue;
}
function vl(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function Hp(e, t) {
  if (Y) {
    vl(Y, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function Fp(e, t) {
  if (Y) {
    vl(Y, e, "checked", t);
    return;
  }
  e.checked = t;
}
function no(e, t) {
  return Y ? Y.getAttribute(e, t) : e.getAttribute(t);
}
function io(e, t) {
  if (Y) {
    Y.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function Ia(e, t) {
  return Y ? Y.hasAttribute(e, t) : e.hasAttribute(t);
}
function jp(e, t) {
  Y && ju({ operation: "innerHTML" }), e.innerHTML = t;
}
function Zp(e, t) {
  return Y && ju({ operation: "importNode" }), document.importNode(e, t);
}
function nf(e, t, r, n) {
  if (Y) {
    Y.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function Bp(e, t, r, n) {
  if (Y) {
    Y.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function Up(e, t, r, n) {
  e.style.setProperty(t, r, n);
}
function Wp(e, t) {
  e.style.removeProperty(t);
}
function Gp(e, t) {
  if (Y) {
    Y.setAttribute(e, "style", t);
    return;
  }
  e.style.cssText = t;
}
function qp(e, t, r) {
  e.classList.toggle(t, r);
}
function Vp(e) {
  var t = we;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  _r(e, t);
}
function _r(e, t) {
  if (e === on) throw e;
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
function Jp(e) {
  we === null && (ke === null && qh({ rune: e }), Gh()), hr && Wh({ rune: e });
}
function Yp(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Tr(e, t) {
  var r = we;
  r !== null && (r.f & 8192) !== 0 && (e |= tl);
  var n = {
    ctx: vt,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | Jt | 512,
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
    Ni !== null ? Ni.push(n) : Rr.ensure().schedule(n, Jt);
  else if (t !== null) {
    try {
      Ji(n);
    } catch (o) {
      throw Et(n), o;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= Xs));
  }
  if (i !== null && (i.parent = r, r !== null && Yp(i, r), ke !== null && (ke.f & 2) !== 0 && (e & 64) === 0)) {
    var s = ke;
    (s.effects ??= []).push(i);
  }
  return n;
}
function Kp() {
  return ke !== null && !kr;
}
function ml(e) {
  const t = Tr(0, null);
  return ot(t, 0), t.teardown = e, t;
}
function an(e) {
  Jp("$effect");
  var t = we.f;
  if (!ke && (t & 32) !== 0 && vt !== null && !vt.i) {
    var r = vt;
    (r.e ??= []).push(e);
  } else return sf(e);
}
function sf(e) {
  return Tr(4, e);
}
var Xp = !1;
function Qp(e) {
  Rr.ensure();
  const t = Tr(64 | si, e);
  return () => {
    Et(t);
  };
}
function ev(e) {
  Rr.ensure();
  const t = Tr(64 | si, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? Kn(t, () => {
      Et(t), n(void 0);
    }) : (Et(t), n(void 0));
  });
}
function tv(e) {
  return Tr(4, e);
}
function rv(e) {
  return Tr(rl | si, e);
}
function gl(e, t = 0) {
  return Tr(t, e);
}
function X(e, t = [], r = [], n = []) {
  op(n, t, r, (i) => {
    Tr(0, () => {
      e(...i.map(d));
    });
  });
}
function ts(e, t = 0) {
  var r = Tr(16 | t, e);
  return r;
}
function Rt(e) {
  return Tr(32 | si, e);
}
function of(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = hr, n = oo, i = Xe, s = ke;
    Sc(!0), Yt(null);
    try {
      t.call(null);
    } catch (o) {
      _r(o, e.parent);
    } finally {
      Sc(r, n), Sa(i), Yt(s);
    }
  }
}
function wl(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    xl(n);
    var i = n.next;
    (n.f & 64) !== 0 ? (r !== null && so(n), af(n)) : Et(n, t), n = i;
  }
}
function nv(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 64) !== 0 ? (so(t), af(t)) : (t.f & 32) === 0 && Et(t), t = r;
  }
}
function af(e) {
  e.parent = e.prev = e.next = null, gp(e);
}
function Et(e, t = !0) {
  var r = !1, n = null;
  t && e.nodes !== null && e.nodes.end !== null && (iv(e.nodes.start, e.nodes.end), r = !0), e.f |= ga, wl(e, t && !r), Al(e);
  var i = e.nodes && e.nodes.t;
  if (i !== null) for (const o of i) o.stop();
  of(e), e.f ^= ga, e.f |= $u;
  var s = e.parent;
  s !== null && s.first !== null && so(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function iv(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Er(e);
    pl(e), e = r;
  }
}
function so(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function Kn(e, t, r = !0) {
  var n = [];
  e.f |= 256, lf(e, n, !0);
  var i = () => {
    r && Et(e), t && t();
  }, s = n.length;
  if (s > 0) {
    var o = Xe, a = () => {
      if (!--s) {
        var c = Xe;
        try {
          o && (o.derived_cache?.clear(), Sa(o)), i();
        } finally {
          o && Sa(c);
        }
      }
    };
    for (var l of n) l.out(a);
  } else i();
}
function lf(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= tl;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const a of n) (a.is_global || r) && t.push(a);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 268435520) === 0) {
        var o = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        lf(i, t, o ? r : !1);
      }
      i = s;
    }
  }
}
function Qr(e) {
  if ((e.f & 8448) !== 0) {
    var t = (e.f & Lr) === 0;
    t && (e.f &= -257), cf(e, !0, t);
  }
}
function cf(e, t, r) {
  e.f &= ~tl;
  var n = !1;
  ((e.f & 6144) !== 0 || n) && Rr.ensure().schedule(e, Dt);
  for (var i = e.first; i !== null; ) {
    var s = i.next, o = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
    (i.f & 268435776) === 0 && cf(i, o ? t : !1, r), i = s;
  }
  var a = e.nodes && e.nodes.t;
  if (r && a !== null)
    for (const l of a) (l.is_global || t) && l.in();
}
function _l(e, t) {
  if (e.nodes)
    for (var r = null, n = e.nodes.start, i = e.nodes.end; n !== null; ) {
      var s = n === i ? null : /* @__PURE__ */ Er(n);
      cr(t, n), n = s;
    }
}
var sv = null;
function yc(e) {
  ve && /* @__PURE__ */ Fr(e) !== null && fl(e);
}
var kc = !1;
function uf() {
  kc || (kc = !0, nf(document, "reset", (e) => {
    if (!(e.target instanceof HTMLFormElement)) return;
    const t = e.target;
    Promise.resolve().then(function r() {
      if (e.eventPhase !== Event.NONE) {
        setTimeout(r);
        return;
      }
      if (!e.defaultPrevented) {
        var n = Reflect.get(HTMLFormElement.prototype, "elements", t);
        for (const i of n) i[Pi]?.();
      }
    });
  }, { capture: !0 }));
}
function Cs(e) {
  var t = ke, r = we;
  Yt(null), xr(null);
  try {
    return e();
  } finally {
    Yt(t), xr(r);
  }
}
function ov(e, t, r, n = r) {
  e.addEventListener(t, () => Cs(r));
  const i = e[Pi];
  i ? e[Pi] = () => {
    i(), n(!0);
  } : e[Pi] = () => n(!0), uf();
}
function ff(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || Ta(r) === t) : e.includes(t);
}
var hr = !1, oo = 0;
function Sc(e, t = qi) {
  hr = e, oo = t;
}
var df = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, ke = null, ys = null, kr = !1;
function Yt(e) {
  ke = e;
}
var we = null;
function xr(e) {
  we = e;
}
var Sr = null;
function hf(e) {
  ke !== null && ((ke.f & 2097152) !== 0 || (ke.f & 2) !== 0) && (Sr ??= /* @__PURE__ */ new Set()).add(e);
}
var Ve = null, Ci = null, mr = null;
function av(e) {
  ys !== null && (mr ??= []).push(e);
}
var qi = 1, pf = [], Gt = 1, Jn = 1;
function bl() {
  return Jn - Gt - (Ve === null ? 0 : Ve.length);
}
var lv = 0, $n = 0;
function xc(e) {
  $n = e;
}
var en = 0, tn = null, Ds = 0, Oa = 0;
function ao() {
  (en !== 0 || Te !== null) && (tn?.clear(), Oa++, Ds = cl());
}
function cv() {
  en = 0, tn = null;
}
function uv(e) {
  if (tn !== null) {
    var t = tn.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function lo(e = !1) {
  return e || ao(), ++qi;
}
function vf(e) {
  return Te === null ? (Ps(e), e.wv) : (e.f & 2) !== 0 ? Ms(e).wv : (Te.get(e) ?? e).wv;
}
function Vi(e, t, r = null) {
  if (e !== null) {
    en !== 0 && Te !== null && (en += t.length, en > 1e5 && (tn ??= /* @__PURE__ */ new Map()));
    for (var n = 0; n < t.length; n++) {
      var i = vf(e[n]);
      if (ln(r)) return !0;
      if (i !== t[n]) return !1;
    }
  }
  return !0;
}
function yl(e, t, r = null, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    if (ln(r)) return !1;
    var s = e[i];
    if ((s.f & 2) === 0) {
      if (vf(s) > t) return !0;
      continue;
    }
    var o = s;
    if (Te === null ? Ps(s) : o = Ms(s), ln(r)) return !1;
    if (o.wv > t) {
      if (o === s ? (s.f & 67108864) !== 0 : !("dv" in o)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(o)) continue;
      if (yl(o.deps, t, r, n)) return !0;
      n.add(o);
    }
  }
  return !1;
}
function mf(e) {
  return (e.f & 4194320) !== 0 && et?.get_record(e) || e;
}
function kl(e) {
  var t = (e.f & 2) !== 0 ? e.parent : e;
  return ln(t) ? null : t;
}
function ln(e) {
  return e !== null && (e.f & 16384) !== 0;
}
function co(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67110912) === 2048) return !0;
  var r = kl(e);
  if ((t & 67108864) !== 0) {
    if (yl(e.deps, e.wv, r)) return !0;
  } else {
    var n = mf(e), i = n.deps, s = n.dv;
    if (s === null) return !0;
    if (en !== 0 && (t & 514) === 2 && Te === null) {
      var o = e, a = Ds;
      if (o.mv === a) return !1;
      if (!Vi(i, s, r)) return !0;
      a === Ds && !ln(r) && (o.mv = a);
    } else if (!Vi(i, s, r)) return !0;
  }
  return ln(r) || (t & 512) !== 0 && ot(e, 0), !1;
}
function gf(e, t, r, n = Jt) {
  var i = e.reactions;
  if (i !== null && !(Sr !== null && Sr.has(e)))
    for (var s = 0; s < i.length; s++) {
      var o = i[s];
      if ((o.f & 2) !== 0) {
        var a = o;
        if (a.mv === r) continue;
        a.mv = r, gf(a, t, r, Dt);
      } else t === o && Rr.ensure().schedule(t, n);
    }
}
var Pt = null, ur = !1;
function cn(e) {
  ur && e && Cs(() => e.abort(ya));
}
function Ls(e, t, r = !1) {
  if (!(!ur || !t?.ac)) {
    for (var n = bt; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === et || Sl(ge, n)))) return;
    cn(t.ac), t.ac = null;
  }
}
function fv(e, t) {
  var r = ge, n = (t & 2) !== 0;
  if (!(n && hr && !to)) {
    var i = r === null || !r.is_fork;
    Ls(e, et?.records?.get(e), !0), (n ? Te === null || i && dv(e) : i) && cn(e.ac);
    for (var s = bt; s !== null; s = s.next) Sl(r, s) && Ls(e, s.records?.get(e), !0);
  }
}
function wf(e) {
  cn(e.ac), e.ac = Pt;
}
function dv({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function Sl(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (Te === null || t.previous.size === 0 || e.folded.includes(t));
}
function xl(e) {
  if (!ur || (e.f & 134217728) === 0) return !1;
  e.f ^= Dh, cn(e.ac), e.ac = null;
  for (var t = bt; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (cn(r.ac), r.ac = null);
  }
  return !0;
}
function hv(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : et !== null && et === ge;
}
function _f(e) {
  const t = ge;
  var r = Ve, n = Gt, i = Ci, s = mr, o = ke, a = ys, l = Sr, c = vt, u = kr, f = $n, h = e.f, m = e.deps;
  Gt = Jn, Ve = null, Ci = null, mr = null, ke = (h & 96) === 0 ? e : null, Sr = null, ys = e, Yn(e.ctx), kr = !1, $n = ++lv;
  var p = Pt;
  Pt = null, ur && (h & 134217728) !== 0 && fv(e, h);
  try {
    e.f |= dc;
    var v = (0, e.fn)();
    if (e.f |= Cu, Ec(e, h, v, !1), mr !== null && oi() && !kr && Jn > Gt && (e.f & 6146) === 0)
      for (var g = cl(), _ = 0; _ < mr.length; _++) gf(mr[_], e, g);
    return mr !== null && o !== null && o === a && o !== e && (s === null ? s = mr : s.push(...mr)), v;
  } catch (x) {
    var y = x;
    try {
      if (qu && (h & 2) !== 0) throw x;
      y = Vp(x);
    } finally {
      Ec(e, h, y, y === x);
    }
    return y;
  } finally {
    var b = Pt?.signal;
    ur && t !== null && b !== void 0 && b.addEventListener("abort", () => {
      if (ge !== null) {
        const x = Ut(t);
        x !== ge && x.linked && !x.is_fork && (ge.merge_requests ??= /* @__PURE__ */ new Set()).add(x);
      }
    }), Ve !== null && Ac(Ve, Ve.length), m !== null && Ac(m, bl()), e.f ^= dc, Jn = Gt, Gt = n, Ve = r, Ci = i, mr = s, ke = o, ys = a, Sr = l, Yn(c), kr = u, $n = f, Pt = p;
  }
}
function Ac(e, t) {
  if (Gt === 1) for (let r = 0; r < t; r++) e[r].rv = 0;
  else for (let r = t - 1; r >= 0; r--) e[r].rv = pf.pop();
}
function Ec(e, t, r, n) {
  var i = e.deps, s = Jn - Gt, o = e.dv;
  if ((e.f & 16384) !== 0) {
    cn(Pt);
    return;
  }
  if (ur && Pt !== null && (e.f & 134217728) === 0 && (cn(Pt), Pt = null), (t & 2) !== 0 && hr && !to) {
    wv(i, s, t, r, n);
    return;
  }
  if ((t & 2) !== 0 && Te === null && bt !== null && bt.next !== null && yf(e, t), Ve === null && Te === null && o !== null && s === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var a = 0; a < s; a++) o[a] = i[a].wv;
    o.length !== s && (o.length = s), (t & 2) !== 0 && bf(e, r, n), ur && (e.ac || Pt) && wf(e);
    return;
  }
  pv(e, t, s, r, n);
}
function bf(e, t, r) {
  if (qu && r) {
    e.dv = null, ot(e, Jt);
    return;
  }
  var n = e.f & ~sn;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = lo(!0), n = r ? n | Hr : n & ~Hr), e.f = n, es(e);
}
function pv(e, t, r, n, i) {
  var s = hv(t), o = e.deps, a = o, l = bl();
  (Ve !== null || l !== o?.length) && (a = l === 0 ? Ve : o.slice(0, l).concat(Ve ?? []));
  var c = (!s && Te === null ? e.dv : Ci) ?? [];
  if (Te === null) for (var u = 0; u < r; u++) c[u] = a[u].wv;
  else for (u = 0; u < r; u++) {
    var f = a[u];
    (f.f & 2) === 0 ? c[u] = (Te.get(f) ?? f).wv : c[u] ??= -1;
  }
  if (Te !== null && (t & 2) !== 0) {
    var h = e, m = Te.get(h);
    for (s = m !== void 0 && m.wv !== h.wv, u = 0; !s && u < r; u++)
      f = a[u], s = c[u] !== f.wv || (f.f & 6144) !== 0;
    s || yf(h, t);
  }
  c.length !== r && (c.length = r);
  var p = s || Sf(e), v = Kp() && (e.f & 512) !== 0, g = e.edges;
  if (s && g !== null) {
    if (Ve !== null) {
      e.edges = g = g.slice();
      for (f of Ve) ii.call(g, f) || (g.push(f), v && (f.reactions ??= []).push(e));
    }
  } else if (!p && g === o) {
    if (g !== null) for (u = l; u < g.length; u++) Rs(e, g[u]);
    if (v && Ve !== null) for (f of Ve) (f.reactions ??= []).push(e);
    e.edges = a;
  } else {
    var _ = new Set(a);
    if (p) for (var y = bt; y !== null; y = y.next) for (f of y.records?.get(e)?.deps ?? []) _.add(f);
    var b = p ? Array.from(_) : a;
    for (f of g ?? []) _.delete(f) || Rs(e, f);
    if (v) for (f of _) (f.reactions ??= []).push(e);
    e.edges = b;
  }
  if (s) {
    var x = et;
    (x.records ??= /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: a,
      dv: c,
      v: n,
      e: i,
      wv: vv(e, x, n, i),
      ac: Pt
    } : {
      deps: a,
      dv: c,
      ac: Pt
    });
  } else
    e.deps = a, e.dv = c, ur && (e.ac || Pt) && wf(e), (t & 2) !== 0 && (bf(e, n, i), et?.records?.delete(e));
}
function yf(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = ur ? e.ac : null, s = i !== null && ge !== null && ge.is_fork && !i.signal.aborted, o = bt; o !== null; o = o.next) o !== et && !o.records?.has(e) && (i === null || s || Sl(ge, o)) && (n ??= {
      deps: e.deps,
      dv: r.slice(),
      v: e.v,
      wv: e.wv,
      e: (t & Hr) !== 0
    }, (o.records ??= /* @__PURE__ */ new Map()).set(e, n));
    s && n !== void 0 && (n.ac = i, e.ac = null);
  }
}
function vv(e, t, r, n) {
  return e.wv;
  if (!n) {
    var i;
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
}
function kf(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | Hr : r.f & ~Hr) & ~sn, es(r);
  }
  ur && cn(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function Sf(e) {
  for (var t = bt; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function mv(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || Sf(e))) {
    for (var n of t) (r === null || !ii.call(r, n)) && Rs(e, n);
    e.edges = r;
  }
}
function xf(e, t) {
  var r = e.reactions ??= [];
  ii.call(r, t) || r.push(t);
}
function Rs(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Oh.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (Ve === null || !ii.call(Ve, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, Kr?.delete(s)), s.v !== dt && es(s), ur && xl(s)) {
      ao(), ot(s, Jt), s.dv = null;
      for (var o = bt; o !== null; o = o.next) o.records?.delete(s);
      Kr?.delete(s);
    }
    hp(s), Al(s);
  }
}
function Al(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) Rs(e, t[r]);
}
function Ji(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    ot(e, 0);
    var r = we;
    we = e;
    var n = null;
    if (0)
      var i, s;
    try {
      if ((t & 16777232) !== 0 ? nv(e) : wl(e), of(e), (e.f & 16384) !== 0) return;
      var o = _f(e);
      if (e.teardown = typeof o == "function" ? o : null, (t & 96) === 0 && (e.wv = qi), 0)
        for (var a of e.edges) ;
    } finally {
      we = r;
    }
  }
}
async function sr() {
  await Promise.resolve(), ul();
}
function d(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  sv?.add(e);
  var i = null, s = !1;
  if (ke !== null && !kr && !(we !== null && (we.f & 16384) !== 0) && (Sr === null || !Sr.has(e))) {
    n = r && (e.f & 512) === 0 && (ke.f & 512) !== 0;
    var o = ke.deps;
    if ((ke.f & 2097152) !== 0)
      e.rv < Gt && (Gt !== 1 && pf.push(e.rv), e.rv = Jn++, Ve !== null ? Ve.push(e) : (o === null || o[e.rv - Gt] !== e) && (Ve = [e])), s = !0;
    else {
      i = ke;
      var a = ke.edges;
      (a === null || !ii.call(a, e)) && (ke.edges = a === null ? [e] : [...a, e]), xf(e, ke);
    }
  }
  if (0) {
    if (!kr && et === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (ke === null || (ke.f & 2097152) === 0) && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (0 && !e.trace) {
      if (l)
        var c, u;
    }
  }
  if (hr && !to) {
    var f = Ef(e);
    if (f !== void 0) {
      if (f.e) throw f.v;
      return f.v;
    }
  }
  var h;
  if (r) {
    var m = e, p = (t & 32768) === 0 && m.edges === null;
    if (n && (m.f |= 512), (t & 512) === 0 && !p) {
      var v = en === 0;
      v && (en = 1, Ds = cl());
      try {
        Te === null ? Ps(m) : h = Ms(m);
      } finally {
        v && cv(), n && (Wu(m), Af(m));
      }
    } else Te === null ? Ps(m) : h = Ms(m);
    if (h !== void 0 && s) {
      var g = e.rv - Gt, _ = Ci ??= new Array(g + 1), y = _[g];
      y === void 0 ? _[g] = h.wv : y !== h.wv && (_[g] = -1);
    }
  } else Te !== null && (h = Te.get(e));
  if (i !== null && gv(i, e, h === void 0 ? e.wv : h.wv), h !== void 0 && h !== e) {
    if (h.e) throw h.v;
    return h.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function gv(e, t, r) {
  var n = mf(e), i = n.deps;
  n.dv !== null && (i === null || !ii.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function Af(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      xf(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Wu(t), Af(t));
}
function wv(e, t, r, n, i) {
  for (var s = 0, o = bl(), a = 0; a < t; a++) {
    var l = a < o ? e[a] : Ve[a - o];
    s = Math.max(s, Tf(l));
  }
  df = {
    v: n,
    wv: s,
    e: i,
    assigned: (r & sn) !== 0
  };
}
function Ef(e) {
  var t = e.wv > oo ? void 0 : Xe?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (Xe ?? Ns()).derived_cache ??= /* @__PURE__ */ new Map(), i = n.get(r);
  if (i !== void 0) return i;
  var s = t ?? Te?.get(r), o = s === void 0 ? (r.f & sn) !== 0 : s.assigned, a = s === void 0 && !o ? r.dv : null, l = r.deps ?? [], c = o || a !== null, u = a?.length ?? l.length;
  s ??= {
    v: r.v,
    wv: r.wv,
    e: (r.f & Hr) !== 0,
    assigned: (r.f & sn) !== 0
  };
  for (var f = 0; c && f < u; f++) {
    var h = Tf(l[f]);
    c = a === null ? h <= s.wv : h === a[f];
  }
  return c ? i = s : (eo(r), i = df, s.wv < i.wv && !s.e && !i.e && r.equals.call(s, i.v) && (i.wv = s.wv)), n.set(r, i), i;
}
function Tf(e) {
  return (Ef(e) ?? Te?.get(e) ?? e).wv;
}
function Zn(e) {
  var t = kr;
  try {
    return kr = !0, e();
  } finally {
    kr = t;
  }
}
var _v = [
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
], CS = [
  ..._v,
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
], bv = ["touchstart", "touchmove"];
function yv(e) {
  return bv.includes(e);
}
var kv = [
  "$state",
  "$state.raw",
  "$state.deep",
  "$derived",
  "$derived.deep",
  "$derived.by"
], DS = [
  ...kv,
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
], Ai = /* @__PURE__ */ Symbol("events"), ks = /* @__PURE__ */ Symbol("propagation stopped at"), If = /* @__PURE__ */ new Set(), Pa = /* @__PURE__ */ new Set();
function Sv(e, t, r, n = {}) {
  var i = Y != null;
  function s(...o) {
    if (i) return Cs(() => r?.apply(this, o));
    var a = o[0];
    if (n.capture || Ma.call(t, a), n.capture || a[ks] !== t) return Cs(() => r?.call(this, a));
  }
  return nf(t, e, s, n), s;
}
function Xn(e, t, r, n, i) {
  var s = {
    capture: n,
    passive: i
  }, o = Sv(e, t, r, s);
  Y == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && ml(() => {
    Bp(t, e, o, s);
  });
}
function M(e, t, r) {
  (t[Ai] ??= {})[e] = r;
}
function yt(e) {
  for (var t = 0; t < e.length; t++) If.add(e[t]);
  for (var r of Pa) r(e);
}
var ds = /* @__PURE__ */ new Map();
function xv(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if (!t.has(s)) {
        t.add(s);
        var o = yv(s);
        for (const c of [e, document]) {
          var a = ds.get(c);
          a === void 0 && (a = /* @__PURE__ */ new Map(), ds.set(c, a));
          var l = a.get(s);
          l === void 0 ? (c.addEventListener(s, Ma, { passive: o }), a.set(s, 1)) : a.set(s, l + 1);
        }
      }
    }
  };
  return r(Ks(If)), Pa.add(r), () => {
    for (var n of t) for (const o of [e, document]) {
      var i = ds.get(o), s = i.get(n);
      --s == 0 ? (o.removeEventListener(n, Ma), i.delete(n), i.size === 0 && ds.delete(o)) : i.set(n, s);
    }
    Pa.delete(r);
  };
}
var qo = null, Vo = !1;
function Ma(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[ks] === t)) {
    r || delete e[ks];
    var n = t.ownerDocument, i = e.type, s = e.composedPath?.() || [], o = s[0] || e.target;
    qo = e, Vo || (Vo = !0, setTimeout(() => {
      Vo = !1, qo = null;
    }));
    var a = 0, l = qo === e && e[Ai];
    if (l) {
      var c = s.indexOf(l);
      if (c !== -1 && (t === document || t === window)) {
        e[Ai] = t;
        return;
      }
      var u = s.indexOf(t);
      if (u === -1) return;
      c <= u && (a = c);
    }
    if (o = s[a] || e.target, o !== t) {
      el(e, "currentTarget", {
        configurable: !0,
        get() {
          return o || n;
        }
      });
      var f = ke, h = we;
      Yt(null), xr(null);
      try {
        for (var m, p = []; o !== null && o !== t; ) {
          try {
            var v = o[Ai]?.[i];
            v != null && (!o.disabled || e.target === o) && v.call(o, e);
          } catch (g) {
            m ? p.push(g) : m = g;
          }
          if (e.cancelBubble) {
            r || (e[ks] = t);
            break;
          }
          a++, o = a < s.length ? s[a] : null;
        }
        if (m) {
          for (let g of p) queueMicrotask(() => {
            throw g;
          });
          throw m;
        }
      } finally {
        o = null, e[Ai] = t, delete e.currentTarget, Yt(f), xr(h);
      }
    }
  }
}
var Av = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Ev(e) {
  return Av?.createHTML(e) ?? e;
}
function Tv(e) {
  var t = ef("template");
  return jp(t, Ev(e.replaceAll("<!>", "<!---->"))), t.content;
}
function rn(e, t) {
  var r = we;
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
    if (ve)
      return rn(Se, null), Se;
    n === void 0 && (n = Tv(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ Fr(n)));
    var s = Zp(n, !0);
    return r ? rn(/* @__PURE__ */ Fr(s), tf(s)) : rn(s, s), s;
  };
}
function Di(e = "") {
  if (!ve) {
    var t = zp(e + "");
    return rn(t, t), t;
  }
  var r = Se;
  return dr(r) !== 3 ? (hn(r, r = Gi()), At(r)) : ro(r), rn(r, r), r;
}
function nn() {
  if (ve)
    return rn(Se, null), Se;
  var e = Rn(), t = $p(""), r = Ln();
  return cr(e, t), cr(e, r), rn(t, r), e;
}
function H(e, t) {
  if (ve) {
    var r = we;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = Se), Qi();
    return;
  }
  e !== null && hn(e, t);
}
var Iv = Xs | si, Tc = !1, Ov = class {
  parent;
  is_pending = !1;
  transform_error;
  #t;
  #r = ve ? Se : null;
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
      var s = we;
      s.b = this, s.f |= 128, r(i);
    }, this.parent = we.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), this.#i = ts(() => {
      if (ve) {
        const i = il(this.#r);
        Qi();
        const s = !1;
        if (i.startsWith("[?")) {
          const o = JSON.parse(i.slice(2));
          this.#d(o);
        } else s ? this.#w() : this.#g();
      } else this.#m();
    }, Iv), ve && (this.#t = Se);
  }
  #g() {
    var e = ve;
    try {
      this.#s = Rt(() => this.#o(this.#t));
    } catch (t) {
      e && yr(!0), this.error(t);
    }
  }
  #d(e) {
    const t = this.#e.failed, { reset: r, invoke_onerror: n } = this.#v(e);
    $r(n), t && (this.#a = Rt(() => {
      t(this.#t, () => e, () => r);
    }));
  }
  #v(e) {
    var t = !1, r = !1;
    const n = () => {
      if (!this.#c()) {
        if (t) {
          Zh();
          return;
        }
        t = !0, r && ep(), this.#a !== null && Kn(this.#a, () => {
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
            _r(s, this.#i && this.#i.parent);
          }
      }
    };
  }
  #c() {
    return (this.#i.f & ($u | ga)) !== 0;
  }
  #w() {
    const e = this.#e.pending;
  }
  #m() {
    try {
      this.local_pending_count = 0, this.#s = Rt(() => {
        this.#o(this.#t);
      });
      const r = void 0;
      var e = Rr.ensure();
      if (r && !this.is_ready(e)) {
        this.is_pending = !0;
        var t = this.#l = Rn();
        _l(this.#s, t), this.#n = Rt(() => r(this.#t)), vp.add(this);
      }
    } catch (r) {
      this.error(r);
    }
  }
  defer_effect(e) {
    this.#f.push(e);
  }
  #p(e) {
    var t = we, r = ke, n = vt;
    xr(this.#i), Yt(this.#i), Yn(this.#i.ctx);
    var i = null;
    try {
      return Rr.ensure().with_view(e);
    } finally {
      xr(t), Yt(r), Yn(n);
    }
  }
  is_ready(e) {
    return e.is_boundary_ready(this.#s);
  }
  reveal() {
    if (this.is_pending = !1, this.#n && Kn(this.#n, () => {
      this.#n = null;
    }), this.#l) {
      var e = null;
      hn(this.#t, this.#l), this.#l = null;
    }
  }
  queue_effects(e) {
    for (const t of this.#f)
      ot(t, Jt), e.push(t);
    this.#f.length = 0;
  }
  update_effect_pending(e) {
  }
  error(e) {
    if (e === on || !Tc || !this.#e.onerror && !this.#e.failed) throw e;
    this.#_(e);
  }
  #_(e) {
    if (!Tc) return;
    this.#s && (Et(this.#s), this.#s = null), this.#n && (Et(this.#n), this.#n = null), this.#a && (Et(this.#a), this.#a = null), ve && (At(this.#r), Vt(), At(Os()));
    let t = this.#e.failed;
    const r = (n) => {
      if (this.#c()) return;
      const { reset: i, invoke_onerror: s } = this.#v(n);
      s(), t && !this.#c() && (this.#a = this.#p(() => {
        try {
          return Rt(() => {
            var o = we;
            o.b = this, o.f |= 128, t(this.#t, () => n, () => i);
          });
        } catch (o) {
          return _r(o, this.#i.parent), null;
        }
      }));
    };
    $r(() => {
      if (!this.#c()) {
        var n;
        try {
          n = this.transform_error(e);
        } catch (i) {
          _r(i, this.#i && this.#i.parent);
          return;
        }
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(r, (i) => _r(i, this.#i && this.#i.parent)) : r(n);
      }
    });
  }
}, Ic = !0;
function C(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[ba] ??= jn(e)) && (e[ba] = r, Rp(e, `${r}`));
}
function El(e, t) {
  return Of(e, t);
}
function Pv(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = ve, i = Se;
  try {
    for (var s = /* @__PURE__ */ Fr(r); s && (dr(s) !== 8 || jn(s) !== "["); ) s = /* @__PURE__ */ Er(s);
    if (!s) throw on;
    yr(!0), At(s);
    const o = Of(e, {
      ...t,
      anchor: s
    });
    return yr(!1), o;
  } catch (o) {
    if (o instanceof Error && o.message.split(`
`).some((a) => a.startsWith("https://svelte.dev/e/"))) throw o;
    return o !== on && console.warn("Failed to hydrate: ", o), t.recover === !1 && Jh(), fl(r), yr(!1), El(e, t);
  } finally {
    yr(n), At(i);
  }
}
function Of(e, t) {
  var r = void 0, n = nl;
  Is(!1);
  try {
    return Mv(e, t);
  } finally {
    Is(n);
  }
}
function Mv(e, { target: t, anchor: r, props: n = {}, events: i, context: s, intro: o = !0, transformError: a, renderer: l }) {
  var c = void 0, u = ev(() => {
    var f = r ?? cr(t, Ln());
    new Ov(f, { pending: () => {
    } }, (m) => {
      tt({});
      var p = vt;
      if (s && (p.c = s), i && (n.$$events = i), ve && rn(m, null), Ic = o, c = e(m, n) || ol(), Ic = !0, ve && (we.nodes.end = Se, Se === null || dr(Se) !== 8 || jn(Se) !== "]"))
        throw Qs(), on;
      rt();
    }, a);
    var h = l ? null : xv(t);
    return () => {
      if (h?.(), f !== r) {
        var m = rf(f);
        m && Lp(m, f);
      }
    };
  });
  return Na.set(c, u), c;
}
var Na = /* @__PURE__ */ new WeakMap();
function Pf(e, t) {
  const r = Na.get(e);
  return r ? (Na.delete(e), r(t)) : Promise.resolve();
}
var Mf = class {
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
        ot(e, Jt), this.#l(t);
        return;
      }
      var r = null, n = this.#t.get(t), i = this.#r.get(n);
      if (i)
        Qr(i), this.#o.delete(n);
      else {
        var s = this.#e.get(n);
        s && (this.#r.set(n, s.effect), this.#e.delete(n), pl(tf(s.fragment)), hn(this.anchor, s.fragment), i = s.effect, i.f &= ~Lr, Qr(i));
      }
      this.#l(t);
      for (const [o, a] of this.#r) {
        if (o === n || this.#o.has(o)) continue;
        const l = () => {
          if (Array.from(this.#t.values()).includes(o)) {
            var c = Rn();
            _l(a, c), a.f |= Lr, Qr(a), cr(c, Ln()), this.#e.set(o, {
              effect: a,
              fragment: c
            });
          } else Et(a);
          this.#o.delete(o), this.#r.delete(o);
        };
        this.#i || !i ? (this.#o.add(o), Kn(a, l, !1)) : l();
      }
    }
  }
  #l = (e) => {
    for (const r of this.#t.keys()) (r === e || !r.linked) && this.#t.delete(r);
    const t = Array.from(this.#t.values());
    for (const [r, n] of this.#e) t.includes(r) || (Et(n.effect), this.#e.delete(r));
  };
  ensure(e, t) {
    var r = ge, n = Qu();
    if (t && !this.#r.has(e) && !this.#e.has(e))
      if (n) {
        var i = Rn(), s = Ln();
        cr(i, s);
        var o = Rt(() => t(s));
        o.f |= Lr, r.unskip_new_effect(o), this.#e.set(e, {
          effect: o,
          fragment: i
        });
      } else this.#r.set(e, Rt(() => t(this.anchor)));
    if (this.#t.set(r, e), ve && (this.anchor = Se), n) {
      for (const [l, c] of this.#r) l === e ? r.unskip_effect(c) : r.skip_effect(c);
      for (const [l, c] of this.#e) l === e ? r.unskip_effect(c.effect) : r.skip_effect(c.effect);
      this.#n ??= this.#a.bind(this, we), r.oncommit(this.#n), r.ondiscard(this.#l);
    } else if (this.#a(null, r), r !== null && r.has_skipped_branches) {
      var a = this.#r.get(e);
      a !== void 0 && r.unskip_effect(a);
    }
  }
};
function ue(e, t, r = !1) {
  var n;
  ve && (n = Se, Qi());
  var i = new Mf(e);
  function s(o, a) {
    if (ve) {
      var l = il(n);
      if (o !== parseInt(l.substring(1))) {
        var c = Os();
        At(c), i.anchor = c, yr(!1), i.ensure(o, a), yr(!0);
        return;
      }
    }
    i.ensure(o, a);
  }
  ts(() => {
    var o = !1;
    t((a, l = 0) => {
      o = !0, s(l, a);
    }), o || s(-1, null);
  }, r ? Xs : 0);
}
var Nv = /* @__PURE__ */ Symbol("NaN");
function zv(e, t, r) {
  ve && Qi();
  var n = new Mf(e), i = !oi();
  ts(() => {
    var s = t();
    s !== s && (s = Nv), i && s !== null && typeof s == "object" && (s = {}), n.ensure(s, r);
  });
}
function Cr(e) {
  return typeof e == "object" ? $v(e) : e ?? "";
}
var Hs = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function $v(e) {
  var t = [], r = /* @__PURE__ */ new Map();
  function n(o) {
    var a = t.length;
    if (t.push(o), !Hs.test(o)) {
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
      } else if (Xi(o)) for (var l = 0; l < o.length; l++) s(o[l]);
      else if (typeof o == "object") for (var c in o) {
        var u = o[c];
        if (u && c) s(c);
        else if (u === !1) for (var f of c.split(Hs)) {
          var h = r.get(f);
          if (h) {
            r.delete(f);
            for (var m of h) m < t.length - 2 ? t[m] = t[m + 1] = "" : (i(), i());
          }
        }
      }
    }
  }
  return s(e), t.join("");
}
function Cv(e, t) {
  for (var r = 0; (r = e.indexOf(t, r)) >= 0; ) {
    var n = r + t.length;
    if ((r === 0 || Hs.test(e[r - 1])) && (n === e.length || Hs.test(e[n]))) {
      if (n === e.length) return e.substring(0, r - 1);
      e = e.substring(0, r) + e.substring(n + 1);
    } else r = n;
  }
  return e;
}
function Dv(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r)
    for (var i of Object.keys(r)) r[i] ? n = n ? n + " " + i : i : n.length && (n = Cv(n, i));
  return n === "" ? null : n;
}
function Oc(e, t = !1) {
  var r = t ? " !important;" : ";", n = "";
  for (var i of Object.keys(e)) {
    var s = e[i];
    s != null && s !== "" && (n += " " + i + ": " + s + r);
  }
  return n;
}
function Jo(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Lv(e, t) {
  if (t) {
    var r = "", n, i;
    if (Array.isArray(t) ? (n = t[0], i = t[1]) : n = t, e) {
      e = String(e).trim();
      var s = !1, o = 0, a = [];
      n && a.push(...Object.keys(n).map(Jo)), i && a.push(...Object.keys(i).map(Jo));
      var l = 0, c = "", u = null;
      const p = e.length;
      for (var f = 0; f <= p; f++) {
        var h = e[f];
        if (s)
          s === h && (s = !1);
        else if (h === "/" && e[f + 1] === "*") {
          var m = e.indexOf("*/", f + 2);
          if (m === -1) break;
          c += e.slice(l, f), f = m + 1, l = f + 1;
        } else h === '"' || h === "'" ? s = h : h === "(" ? o++ : h === ")" ? o-- : o === 0 && (h === ":" && u === null ? u = Jo((c + e.slice(l, f)).trim()) : (h === ";" || f === p) && (u !== null && !a.includes(u) && (c += e.slice(l, f), r += " " + c.trim() + ";"), l = f + 1, c = "", u = null));
      }
    }
    return n && (r += Oc(n)), i && (r += Oc(i, !0)), r = r.trim(), r === "" ? null : r;
  }
  return e == null ? null : String(e);
}
function za(e, t) {
  return t;
}
function Rv(e, t, r) {
  for (var n = [], i = t.length, s, o = 0; o < i; o++) {
    let u = t[o];
    Kn(u, () => {
      if (s) {
        if (s.pending.delete(u), s.done.add(u), s.pending.size === 0) {
          var f = e.outrogroups;
          $a(e, Ks(s.done)), f.delete(s), f.size === 0 && (e.outrogroups = null);
        }
      } else n.push(u);
    }, !1);
  }
  if (n.length === i) {
    var a = r !== null && e.pending.size === 0;
    if (a) {
      var l = r, c = rf(l);
      fl(c), cr(c, l), e.items.clear();
    }
    $a(e, t, !a);
  } else {
    s = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const u of n) s.pending.delete(u);
    (e.outrogroups ??= /* @__PURE__ */ new Set()).add(s);
  }
}
function Nf(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values()) for (const n of r) t.add(e.items.get(n).e);
  return t;
}
function $a(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? Nf(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (n?.has(s)) {
      s.f |= Lr;
      const o = Rn();
      _l(s, o), Qr(s), s !== e.effect.last && (or(e, s.prev, s.next), or(e, e.effect.last, s), or(e, s, null));
    } else Et(t[i], r);
  }
}
function Hv(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var Pc = /* @__PURE__ */ new WeakMap(), Mc = {};
function Nc() {
  var e = Pc.get(Y ?? Mc);
  if (e) return e;
  var t = Ln();
  if (Y) {
    var r = Rn();
    cr(r, t);
  }
  return Pc.set(Y ?? Mc, t), t;
}
function Qe(e, t, r, n, i, s = null) {
  var o = e, a = /* @__PURE__ */ new Map(), l = (t & 4) !== 0, c = Y;
  if (l) {
    var u = e;
    o = ve ? At(/* @__PURE__ */ Fr(u)) : cr(u, Ln());
  }
  ve && Qi();
  var f = null, h = /* @__PURE__ */ al(() => {
    var b = r();
    return Xi(b) ? b : b == null ? [] : Ks(b);
  }), m = /* @__PURE__ */ new Map(), p = 0;
  function v(b) {
    if ((y.effect.f & 16384) === 0) {
      var x = null;
      if (y.pending.delete(b), p !== 1) {
        var k = d(h);
        y.fallback = f, Fv(y, k, o, t, n), f !== null && (k.length === 0 ? (f.f & 268435456) === 0 ? Qr(f) : (f.f ^= Lr, Ei(f, null, o)) : Kn(f, () => {
          f = null;
        })), _();
      }
    }
  }
  function g(b) {
    y.pending.delete(b), (y.effect.f & 16384) === 0 && _();
  }
  function _() {
    for (var b, x = y.effect.last; x !== null; ) {
      var k = x.prev;
      if ((x.f & 32) !== 0 && x !== f) {
        if ((x.f & 268435456) === 0) break;
        b ??= Nf(y), !b.has(x) && !Hv(y, x) && Et(x);
      }
      x = k;
    }
  }
  var y = {
    effect: ts(() => {
      var b = ++p === 1, x = d(h), k = x.length;
      let T = !1;
      ve && il(o) === "[!" != (k === 0) && (o = Os(), At(o), yr(!1), T = !0);
      for (var P = /* @__PURE__ */ new Set(), L = ge, R = Qu() || !1, j = 0; j < k; j += 1) {
        ve && dr(Se) === 8 && jn(Se) === "]" && (o = Se, T = !0, yr(!1));
        var W = x[j], ie = n(W, j);
        if (0)
          var le;
        var F = b ? null : a.get(ie);
        F ? (F.v && Wi(F.v, W), F.i && Wi(F.i, j), R && L.unskip_effect(F.e)) : (F = jv(a, b ? o : Nc(), W, ie, j, i, t, r), b || (F.e.f |= Lr), R && L.unskip_new_effect(F.e), a.set(ie, F)), P.add(ie);
      }
      if (k === 0 && s && !f && (b ? f = Rt(() => s(o)) : (f = Rt(() => s(Nc())), f.f |= Lr, R && L.unskip_new_effect(f))), R && f !== null && (k === 0 ? L.unskip_effect(f) : L.skip_effect(f)), k > P.size && Uh({
        a: "",
        b: "",
        value: ""
      }), ve && k > 0 && At(Os()), !b || R) {
        if (m.set(L, P), R) {
          if (a.size !== P.size)
            for (const [se, _e] of a) P.has(se) || L.skip_effect(_e.e);
          L.oncommit(v), L.ondiscard(g);
        } else if (v(L), L !== null && L.has_skipped_branches) {
          for (const se of P) {
            var de = a.get(se);
            de !== void 0 && L.unskip_effect(de.e);
          }
          k === 0 && f !== null && L.unskip_effect(f);
        }
      }
      T && yr(!0), d(h);
    }),
    flags: t,
    items: a,
    pending: m,
    outrogroups: null,
    fallback: f
  };
  ve && (o = Se);
}
function ki(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function Fv(e, t, r, n, i) {
  var s = (n & 8) !== 0, o = t.length, a = e.items, l = ki(e.effect.first), c, u = null, f, h = [], m = [], p, v, g, _;
  if (s) for (_ = 0; _ < o; _ += 1)
    p = t[_], v = i(p, _), g = a.get(v).e, (g.f & 268435456) === 0 && (g.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(g));
  for (_ = 0; _ < o; _ += 1) {
    if (p = t[_], v = i(p, _), g = a.get(v).e, e.outrogroups !== null) for (const W of e.outrogroups)
      W.pending.delete(g), W.done.delete(g);
    if ((g.f & 8192) !== 0 && (Qr(g), s && (g.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & 268435456) !== 0)
      if (g.f ^= Lr, s && g.nodes?.a?.unfix(), g === l)
        Ei(g, null, r), Qr(g);
      else {
        var y = u ? u.next : l;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), or(e, u, g), or(e, g, y), Ei(g, y, r), Qr(g), u = g, h = [], m = [], l = ki(u.next);
        continue;
      }
    if (g !== l) {
      if (c !== void 0 && c.has(g)) {
        if (h.length < m.length) {
          var b = m[0], x;
          u = b.prev;
          var k = h[0], T = h[h.length - 1];
          for (x = 0; x < h.length; x += 1) Ei(h[x], b, r);
          for (x = 0; x < m.length; x += 1) c.delete(m[x]);
          or(e, k.prev, T.next), or(e, u, k), or(e, T, b), l = b, u = T, _ -= 1, h = [], m = [];
        } else
          c.delete(g), Ei(g, l, r), or(e, g.prev, g.next), or(e, g, u === null ? e.effect.first : u.next), or(e, u, g), u = g;
        continue;
      }
      for (h = [], m = []; l !== null && l !== g; )
        (c ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = ki(l.next);
      if (l === null) continue;
    }
    (g.f & 268435456) === 0 && h.push(g), u = g, l = ki(g.next);
  }
  if (e.outrogroups !== null) {
    for (const W of e.outrogroups) W.pending.size === 0 && ($a(e, Ks(W.done)), e.outrogroups?.delete(W));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (l !== null || c !== void 0) {
    var P = [];
    if (c !== void 0)
      for (g of c) (g.f & 8192) === 0 && P.push(g);
    for (; l !== null; )
      (l.f & 268443648) === 0 && l !== e.fallback && P.push(l), l = ki(l.next);
    var L = P.length;
    if (L > 0) {
      var R = (n & 4) !== 0 && o === 0 ? r : null;
      if (s) {
        for (_ = 0; _ < L; _ += 1) {
          var j = P[_].nodes?.a;
          j?.measure(), j?.capture_size();
        }
        for (_ = 0; _ < L; _ += 1) P[_].nodes?.a?.set_position();
        for (_ = 0; _ < L; _ += 1) P[_].nodes?.a?.set_transform();
      }
      Rv(e, P, R);
    }
  }
  s && $r(() => {
    if (f !== void 0)
      for (g of f) g.nodes?.a?.apply();
  });
}
function jv(e, t, r, n, i, s, o, a) {
  var l = (o & 1) !== 0 ? (o & 16) === 0 ? /* @__PURE__ */ Ju(r, !1, !1) : Ui(r) : null, c = (o & 2) !== 0 ? Ui(i) : null;
  return {
    v: l,
    i: c,
    e: Rt(() => (s(t, l ?? r, c ?? i, a), () => {
      e.delete(n);
    }))
  };
}
function Ei(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, s = t && (t.f & 268435456) === 0 ? t.nodes.start : r; n !== null; ) {
      var o = /* @__PURE__ */ Er(n);
      if (hn(s, n), n === i) return;
      n = o;
    }
}
function or(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function ze(e, t, r, n, i, s) {
  var o = e[wa];
  if (ve || o !== r || o === void 0) {
    var a = Dv(r, n, s);
    (!ve || a !== no(e, "class")) && (a == null ? io(e, "class") : t ? e.className = a : dl(e, "class", a)), e[wa] = r;
  } else if (s && i !== s) for (var l in s) {
    var c = !!s[l];
    (i == null || c !== !!i[l]) && qp(e, l, c);
  }
  return s;
}
function Yo(e, t = {}, r, n) {
  for (var i in r) {
    var s = r[i];
    t[i] !== s && (r[i] == null ? Wp(e, i) : Up(e, i, s, n));
  }
}
function Hn(e, t, r, n) {
  var i = e[_a];
  if (ve || i !== t) {
    var s = Lv(t, n);
    (!ve || s !== no(e, "style")) && (s == null ? io(e, "style") : Gp(e, s)), e[_a] = t;
  } else n && (Array.isArray(n) ? (Yo(e, r?.[0], n[0]), Yo(e, r?.[1], n[1], "important")) : Yo(e, r, n));
  return n;
}
function Zv(e, t) {
  if (Y) {
    vl(Y, e, "selected", t);
    return;
  }
  t ? Ia(e, "selected") || dl(e, "selected", "") : io(e, "selected");
}
function Bv(e, t) {
  var r = e.__defaultValue, n = e.multiple, i = n ? r ?? [] : null;
  if (!(n && !Xi(i))) {
    var s = e.selectedIndex, o = t && n ? new Set(e.selectedOptions) : null;
    for (var a of e.options) {
      var l = Ca(a);
      Zv(a, n ? ff(i, l) : Yu(l, r));
    }
    if (t)
      if (o !== null) for (a of e.options) {
        var c = o.has(a);
        a.selected !== c && (a.selected = c);
      }
      else e.selectedIndex !== s && (e.selectedIndex = s);
  }
}
function Pn(e, t, r = !1) {
  if (e.multiple) {
    if (t == null) return;
    if (!Xi(t)) return jh();
    for (var n of e.options) n.selected = ff(t, Ca(n));
    return;
  }
  for (n of e.options) {
    var i = Ca(n);
    if (Yu(i, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Wn(e) {
  var t = new MutationObserver((r) => {
    r.every(Uv) || ("__defaultValue" in e && Bv(e, !1), "__value" in e && Pn(e, e.__value));
  });
  t.observe(e, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["value"]
  }), ml(() => {
    t.disconnect();
  });
}
function Ca(e) {
  return "__value" in e ? e.__value : e.value;
}
function Uv(e) {
  if (e.target.closest("selectedcontent") !== null) return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((r) => r.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
var Wv = /* @__PURE__ */ Symbol("is custom element"), Gv = /* @__PURE__ */ Symbol("is html"), qv = Rh ? "link" : "LINK";
function qe(e) {
  if (ve) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, Ia(e, "value")) {
          var n = e.value;
          oe(e, "value", null), e.value = n;
        }
        if (Ia(e, "checked")) {
          var i = e.checked;
          oe(e, "checked", null), e.checked = i;
        }
      }
    };
    e[Pi] = r, $r(r), uf();
  }
}
function Ss(e, t) {
  var r = Tl(e);
  r.value === (r.value = t ?? void 0) || Y == null && typeof t == "string" && e.value === t || Hp(e, t);
}
function ir(e, t) {
  var r = Tl(e);
  r.checked !== (r.checked = t ?? void 0) && Fp(e, t);
}
function oe(e, t, r, n) {
  var i = Tl(e);
  if (ve && (i[t] = no(e, t), t === "src" || t === "srcset" || t === "href" && hl(e) === qv)) {
    n || void 0;
    return;
  }
  var s = i[t];
  s !== (i[t] = r) && (r == null ? io(e, t) : typeof r != "string" && Jv(e).has(t) ? e[t] = r : ve && (typeof r == "number" || typeof r == "boolean") && s === String(r) || dl(e, t, r));
}
function Tl(e) {
  return e[Ru] ??= {
    [Wv]: hl(e).includes("-"),
    [Gv]: Y == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var zc = /* @__PURE__ */ new Map(), Vv = /* @__PURE__ */ new Set();
function Jv(e) {
  if (Y) return Vv;
  var t = no(e, "is"), r = t || hl(e), n = zc.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && zc.set(r, n);
  for (var i, s = e, o = Element.prototype; o !== s; ) {
    i = Ph(s);
    for (var a in i) i[a].set && a !== "innerHTML" && a !== "textContent" && a !== "innerText" && n.add(a);
    s = Nu(s);
  }
  return n;
}
function Nr(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  ov(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = Ko(e) ? Xo(s) : s, r(s), ge !== null && n.add(ge), await sr(), s !== (s = t())) {
      var o = e.selectionStart, a = e.selectionEnd, l = e.value.length;
      if (e.value = s ?? "", a !== null) {
        var c = e.value.length;
        o === a && a === l && c > l ? (e.selectionStart = c, e.selectionEnd = c) : (e.selectionStart = o, e.selectionEnd = Math.min(a, c));
      }
    }
  }), (ve && e.defaultValue !== e.value || Zn(t) == null && e.value) && (r(Ko(e) ? Xo(e.value) : e.value), ge !== null && n.add(ge)), gl(() => {
    var i = t();
    e === document.activeElement && n.has(et) || Ko(e) && i === Xo(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function Ko(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Xo(e) {
  return e === "" ? null : +e;
}
function Qo(e, t) {
  return e === t || e?.[zn] === t;
}
function at(e = ol(), t, r, n) {
  var i = vt.r, s = we;
  return tv(() => {
    var o, a;
    return gl(() => {
      o = a, a = n?.() || [], Zn(() => {
        Qo(r(...a), e) || (t(e, ...a), o && Qo(r(...o), e) && t(null, ...o));
      });
    }), () => {
      let l = s;
      for (; l !== i && l.parent !== null && l.parent.f & 33554432; ) l = l.parent;
      const c = () => {
        a && Qo(r(...a), e) && t(null, ...a);
      }, u = l.teardown;
      l.teardown = () => {
        c(), u?.();
      };
    };
  }), e;
}
var hs = !1;
function Yv(e) {
  var t = hs;
  try {
    return hs = !1, [e(), hs];
  } finally {
    hs = t;
  }
}
function rs(e, t, r, n) {
  var i = !0, s = (r & 8) !== 0, o = (r & 16) !== 0, a = n, l = !0, c = void 0, u = () => o && i ? (c ??= /* @__PURE__ */ Bi(n), d(c)) : (l && (l = !1, a = o ? Zn(n) : n), a);
  let f;
  if (s) {
    var h = zn in e || Lu in e;
    f = wr(e, t)?.set ?? (h && t in e ? (b) => e[t] = b : void 0);
  }
  var m, p = !1;
  s ? [m, p] = Yv(() => e[t]) : m = e[t], m === void 0 && n !== void 0 && (m = u(), f && (i && Yh({ key: t }), f(m)));
  var v;
  if (i ? v = () => {
    var b = e[t];
    return b === void 0 ? u() : (l = !0, b);
  } : v = () => {
    var b = e[t];
    return b !== void 0 && (a = void 0), b === void 0 ? a : b;
  }, i && (r & 4) === 0) return v;
  if (f) {
    var g = e.$$legacy;
    return (function(b, x) {
      return arguments.length > 0 ? ((!i || !x || g || p) && f(x ? v() : b), b) : v();
    });
  }
  var _ = ((r & 1) !== 0 ? Bi : al)(v);
  s && d(_);
  var y = we;
  return (function(b, x) {
    if (arguments.length > 0) {
      const k = x ? d(_) : i && s ? He(b) : b;
      return E(_, k), a !== void 0 && (a = k), b;
    }
    return (y.f & 16384) !== 0 ? _.v : d(_);
  });
}
function Kv(e) {
  return new Xv(e);
}
var Xv = class {
  #t;
  #r;
  constructor(e) {
    var t = /* @__PURE__ */ new Map(), r = (s, o) => {
      var a = /* @__PURE__ */ Ju(o, !1, !1);
      return t.set(s, a), a;
    };
    const n = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(s, o) {
        return d(t.get(o) ?? r(o, Reflect.get(s, o)));
      },
      has(s, o) {
        return o === Lu ? !0 : (d(t.get(o) ?? r(o, Reflect.get(s, o))), Reflect.has(s, o));
      },
      set(s, o, a) {
        return E(t.get(o) ?? r(o, a), a), Reflect.set(s, o, a);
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
    this.#r = e.hydrate ? Pv(e.component, i) : El(e.component, i), (!e?.props?.$$host || e.sync === !1) && ul(), this.#t = n.$$events;
    for (const s of Object.keys(this.#r))
      s === "$set" || s === "$destroy" || s === "$on" || el(this, s, {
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
      Pf(this.#r);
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
}, Qv;
typeof HTMLElement == "function" && (Qv = class extends HTMLElement {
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
          const s = ef("slot");
          n !== "default" && (s.name = n), H(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = em(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = ea(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = Kv({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = Qp(() => {
        gl(() => {
          this.$$r = !0;
          for (const n of uc(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const i = ea(n, this.$$d[n], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = ea(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return uc(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function ea(e, t, r, n) {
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
function em(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
function Ir(e) {
  vt === null && sl({ name: "onMount" }), an(() => {
    const t = Zn(e);
    if (typeof t == "function") return t;
  });
}
function ai(e) {
  vt === null && sl({ name: "onDestroy" }), Ir(() => () => Zn(e));
}
Np();
typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
var tm = /* @__PURE__ */ Symbol("hummingos-desktop-controller");
function rm(e) {
  sp(tm, e);
}
var ta = "accounts";
function nm() {
  const e = globalThis.crypto;
  return e?.randomUUID ? "acc-" + e.randomUUID() : "acc-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}
function Ti(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 40);
}
function im(e) {
  if (!e || typeof e != "object") return null;
  const t = e, r = Ti(String(t.name || ""));
  return !r || typeof t.id != "string" || !t.id ? null : {
    id: t.id,
    name: r,
    createdAt: Number(t.createdAt) || Date.now(),
    updatedAt: Number(t.updatedAt) || Number(t.createdAt) || Date.now(),
    avatar: typeof t.avatar == "string" && /^data:image\//i.test(t.avatar) ? t.avatar : void 0
  };
}
var sm = class {
  storage;
  accounts = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.accounts = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(ta);
      this.accounts = e.map(im).filter((t) => !!t);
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
    const t = Ti(e).toLowerCase();
    return t && this.accounts.find((r) => r.name.toLowerCase() === t) || null;
  }
  async persist(e) {
    if (!this.storage?.storePut) throw new Error("Account storage is not available.");
    await this.storage.storePut(ta, e);
    const t = this.accounts.findIndex((r) => r.id === e.id);
    return t >= 0 ? this.accounts[t] = e : this.accounts.push(e), e;
  }
  async create(e) {
    const t = Ti(e);
    if (!t) throw new Error("Enter a user name first.");
    const r = this.findByName(t);
    if (r) return r;
    const n = Date.now();
    return this.persist({
      id: nm(),
      name: t,
      createdAt: n,
      updatedAt: n
    });
  }
  async ensure(e) {
    const t = Ti(e);
    if (!t) throw new Error("Enter a user name first.");
    return this.findByName(t) || this.create(t);
  }
  async rename(e, t) {
    const r = this.get(e), n = Ti(t);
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
    this.storage?.storeDelete && await this.storage.storeDelete(ta, e), this.accounts = this.accounts.filter((t) => t.id !== e);
  }
};
function om(e) {
  return new Promise((t, r) => {
    const n = new FileReader();
    n.onload = () => t(String(n.result || "")), n.onerror = () => r(n.error || /* @__PURE__ */ new Error("Could not read the picture.")), n.readAsDataURL(e);
  });
}
async function am(e) {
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
function ra(e, t, r) {
  return new Promise((n) => e.toBlob((i) => n(i), t, r));
}
async function lm(e, t = {}) {
  const r = Math.max(32, Math.min(512, Math.round(t.size || 256))), n = t.maxBytes || 12582912;
  if (!e || !e.size) throw new Error("Choose a picture file first.");
  if (e.type && !/^image\//i.test(e.type)) throw new Error("Choose an image file (PNG, JPEG, WebP, GIF or SVG).");
  if (e.size > n) throw new Error(`The picture is larger than ${Math.round(n / 1048576)} MB. Choose a smaller image.`);
  const i = await am(e);
  try {
    if (!i.width || !i.height) throw new Error("The picture has no visible size.");
    const s = document.createElement("canvas");
    s.width = r, s.height = r;
    const o = s.getContext("2d");
    if (!o) throw new Error("This browser cannot resize pictures.");
    const a = Math.min(i.width, i.height), l = Math.max(0, Math.floor((i.width - a) / 2)), c = Math.max(0, Math.floor((i.height - a) / 2));
    o.imageSmoothingEnabled = !0, o.imageSmoothingQuality = "high", o.drawImage(i.image, l, c, a, a, 0, 0, r, r);
    let u = await ra(s, "image/webp", 0.86), f = "image/webp";
    if (u || (o.globalCompositeOperation = "destination-over", o.fillStyle = "#ffffff", o.fillRect(0, 0, r, r), u = await ra(s, "image/jpeg", 0.86), f = "image/jpeg"), !u) throw new Error("The picture could not be saved.");
    if (u.size > 524288 && (u = await ra(s, f === "image/webp" ? "image/webp" : "image/jpeg", 0.65), !u))
      throw new Error("The picture could not be saved.");
    const h = await om(u);
    return {
      blob: u,
      dataUrl: h,
      width: r,
      height: r,
      bytes: u.size,
      mime: u.type || f
    };
  } finally {
    i.close();
  }
}
function xs(e) {
  return (String(e || "").replace(/\s+/g, " ").trim().charAt(0) || "H").toUpperCase();
}
var B = class extends Error {
  code;
  details;
  constructor(e, t, r) {
    super(t), this.name = "HmngError", this.code = e, this.details = r;
  }
};
function cm(e) {
  return !!(e && typeof e == "object" && e.name === "HmngError");
}
function zf(e) {
  return e instanceof Error ? e.message : String(e);
}
function Da(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, n]) => t.indexOf(+r) === -1).map(([r, n]) => n);
}
function $c(e, t = "|") {
  return e.map((r) => Hf(r)).join(t);
}
function La(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
var um = class {
  constructor(e) {
    this._getter = e, this._value = void 0;
  }
  get value() {
    const e = this._getter;
    return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
  }
};
function Il(e) {
  return new um(e);
}
function fm(e) {
  return e == null;
}
function Ol(e) {
  const t = e.startsWith("^") ? 1 : 0, r = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, r);
}
function dm(e, t) {
  const r = e / t, n = Math.round(r), i = 4 * Number.EPSILON * Math.max(Math.abs(r), 1);
  return Math.abs(r - n) < i ? 0 : r - n;
}
function pn(e, t, r) {
  Object.defineProperty(e, t, {
    value: r,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function $f(e) {
  const t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function jr(e) {
  return $f(e._zod.def) ?? e._zod.def.shape;
}
function Cf(e, t, r) {
  Object.defineProperty(e, t, {
    get() {
      const n = r();
      return pn(this, t, n), n;
    },
    enumerable: !0,
    configurable: !0
  });
}
function Df(e, t, r) {
  t in e ? pn(e, t, r) : e[t] = r;
}
function Fn(e, t, r, n) {
  const i = jr(t);
  for (const s of r) {
    const o = Object.getOwnPropertyDescriptor(i, s);
    o.enumerable && (o.get ? Cf(e, s, () => {
      const a = t._zod.def.shape[s];
      return n ? n(a, s) : a;
    }) : Df(e, s, n ? n(o.value, s) : o.value));
  }
}
function hm(e, t) {
  for (const r of Reflect.ownKeys(t)) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.enumerable && (n.get ? Cf(e, r, () => t[r]) : Df(e, r, n.value));
  }
}
function Ht(...e) {
  const t = {};
  for (const r of e) {
    const n = Object.getOwnPropertyDescriptors(r);
    Object.assign(t, n);
  }
  return Object.defineProperties({}, t);
}
function pm(e) {
  return JSON.stringify(e);
}
function vm(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var Lf = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function Fs(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
var mm = /* @__PURE__ */ Il(() => {
  if (fr.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
  try {
    return new Function(""), !0;
  } catch {
    return !1;
  }
});
function Qn(e) {
  if (Fs(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  const r = t.prototype;
  return !(Fs(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
function Rf(e) {
  return Qn(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var gm = /* @__PURE__ */ new Set([
  "string",
  "number",
  "symbol"
]);
function ei(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function vn(e, t, r) {
  const n = new e._zod.constr(t ?? e._zod.def);
  return (!t || r?.parent) && (n._zod.parent = e), n;
}
function re(e) {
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
function Hf(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function wm(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var Ff = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, _m = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function bm(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const i = {};
  return Fn(i, e, uo(e, t)), vn(e, Ht(r, {
    shape: i,
    checks: []
  }));
}
function uo(e, t) {
  const r = jr(e), n = [];
  for (const i of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(r, i)?.enumerable) throw new Error(`Unrecognized key: "${String(i)}"`);
    t[i] && n.push(i);
  }
  return n;
}
function ym(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
  const i = new Set(uo(e, t)), s = {};
  return Fn(s, e, Reflect.ownKeys(jr(e)).filter((o) => !i.has(o))), vn(e, Ht(r, {
    shape: s,
    checks: []
  }));
}
function km(e, t) {
  if (!Qn(t)) throw new Error("Invalid input to extend: expected a plain object");
  const r = e._zod.def.checks;
  if (r && r.length > 0) {
    const n = jr(e);
    for (const i of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, i) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return vn(e, Ht(e._zod.def, { shape: jf(e, t) }));
}
function jf(e, t) {
  const r = {};
  return Fn(r, e, Reflect.ownKeys(jr(e))), hm(r, t), r;
}
function Sm(e, t) {
  if (!Qn(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
  return vn(e, Ht(e._zod.def, { shape: jf(e, t) }));
}
function xm(e, t) {
  if (!t?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const r = {};
  return Fn(r, e, Reflect.ownKeys(jr(e))), Fn(r, t, Reflect.ownKeys(jr(t))), vn(e, Ht(e._zod.def, {
    shape: r,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  }));
}
function Cc(e, t, r, n = "partial") {
  const i = t._zod.def.checks;
  if (i && i.length > 0) throw new Error(`.${n}() cannot be used on object schemas containing refinements`);
  const s = r ? new Set(uo(t, r)) : void 0, o = {};
  return Fn(o, t, Reflect.ownKeys(jr(t)), e && ((a, l) => s && !s.has(l) ? a : new e({
    type: "optional",
    innerType: a
  }))), vn(t, Ht(t._zod.def, {
    shape: o,
    checks: []
  }));
}
function Am(e, t, r) {
  const n = r ? new Set(uo(t, r)) : void 0, i = {};
  return Fn(i, t, Reflect.ownKeys(jr(t)), (s, o) => n && !n.has(o) ? s : new e({
    type: "nonoptional",
    innerType: s
  })), vn(t, Ht(t._zod.def, { shape: i }));
}
function Dr(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue !== !0) return !0;
  return !1;
}
function Em(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue === !1) return !0;
  return !1;
}
function Gn(e, t) {
  return t.map((r) => {
    var n;
    return (n = r).path ?? (n.path = []), r.path.unshift(e), r;
  });
}
function Si(e) {
  return typeof e == "string" ? e : e?.message;
}
function Dc(e) {
  const t = [];
  for (const r of e ?? []) {
    const n = r._zod.def;
    if (!/_(length|size)$|_equals$/.test(n.check)) break;
    const i = n.maximum ?? n.length ?? n.size;
    i >= 0 && t.push([i, r]);
  }
  return t;
}
function Ra(e, t, r) {
  var n;
  for (let i = t; i < e.length; i++) (n = e[i]).schema ?? (n.schema = r);
}
function un(e, t, r) {
  var n;
  const i = e.inst?._zod?.traits;
  i?.has("$ZodType") && (i.has("$ZodCheck") ? (n = e).schema ?? (n.schema = e.inst) : e.schema = e.inst);
  const s = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, o = e.message ? e.message : Si(e.inst?._zod.def?.error?.(e)) ?? Si(s?.(e)) ?? Si(t?.error?.(e)) ?? Si(r.customError?.(e)) ?? Si(r.localeError?.(e)) ?? "Invalid input", a = {};
  for (const l of Object.keys(e))
    l === "inst" || l === "schema" || l === "continue" || l === "input" || l === "__proto__" || (a[l] = e[l]);
  return a.path ?? (a.path = []), a.message = o, t?.reportInput && (a.input = e.input), a;
}
var Tm = /[\uD800-\uDBFF]/;
function Pl(e) {
  const t = e.length;
  if (!Tm.test(e)) return t;
  let r = t;
  for (let n = 0; n < t - 1; n++) (e.charCodeAt(n) & 64512) === 55296 && (e.charCodeAt(n + 1) & 64512) === 56320 && (r--, n++);
  return r;
}
function Ml(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Im(e) {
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
function Yi(...e) {
  const [t, r, n] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: r,
    inst: n
  } : { ...t };
}
function Om(e, t) {
  for (const r in t) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.get ? Object.defineProperty(e, r, {
      ...n,
      enumerable: !1
    }) : Pm(e, r, n.value);
  }
}
function fn(e, t, r, n = !0) {
  return Object.defineProperty(e, t, {
    configurable: !0,
    writable: !0,
    enumerable: n,
    value: r
  }), r;
}
function Zf(e, t, r) {
  return fn(e, t, r, !1);
}
// @__NO_SIDE_EFFECTS__
function Bf(e, t) {
  for (const r in e) {
    const n = e[r];
    Object.defineProperty(t, r, {
      configurable: !0,
      enumerable: !0,
      get() {
        return fn(this, r, n(this));
      },
      set(i) {
        fn(this, r, i);
      }
    });
  }
  return t;
}
function Pm(e, t, r) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? r : fn(this, t, r.bind(this));
    },
    set(n) {
      fn(this, t, n);
    }
  });
}
function Mm(e, t) {
  const r = Object.getPrototypeOf(e);
  return t in r ? void 0 : r;
}
var na, Vr = !1, Nm = {
  configurable: !0,
  get() {
    Vr = !0;
  }
};
function Oe(e, t, r) {
  const n = Object.getPrototypeOf(e._zod);
  if (t in n && na !== e._zod) {
    na = void 0;
    return;
  }
  na = e._zod, Object.defineProperty(n, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, Nm);
      const i = Vr;
      Vr = !1;
      try {
        const s = r(this);
        return Vr ? delete this[t] : Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          value: s
        }), Vr = Vr || i, s;
      } catch (s) {
        throw delete this[t], Vr = Vr || i, s;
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
function zm(e, t, r, n) {
  const i = Mm(e, t);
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
var $m = "~constantCatch";
function Cm(e) {
  const t = () => e;
  return t[$m] = !0, t;
}
var Lc, ia = {
  value: void 0,
  enumerable: !1
}, Rc = "captureStackTrace" in Error ? Error : null;
function Dm(e) {
  const t = Rc;
  if (t) {
    const r = t.stackTraceLimit;
    if (typeof r == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return Rc = null, new e();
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
function N(e, t, r, n) {
  function i(f) {
    this.def = f, this.constr = u, this.traits = /* @__PURE__ */ new Set();
  }
  i.prototype = {};
  const s = r, o = s && /* @__PURE__ */ new WeakSet();
  function a(f, h) {
    if (f._zod) {
      if (f._zod.traits.has(e)) return;
    } else {
      ia.value = new i(h);
      try {
        Object.defineProperty(f, "_zod", ia);
      } finally {
        ia.value = void 0;
      }
    }
    if (f._zod.traits.add(e), t(f, h), o) {
      const p = Object.getPrototypeOf(f), v = f._zod.constr.prototype;
      let g = p;
      for (; g && g !== v; ) g = Object.getPrototypeOf(g);
      const _ = g ?? p;
      o.has(_) || (o.add(_), Om(_, s));
    }
    const m = u.prototype;
    for (const p in m)
      Object.prototype.hasOwnProperty.call(m, p) && (p in f || (f[p] = m[p].bind(f)));
  }
  const l = n?.Parent ?? Object;
  class c extends l {
  }
  Object.defineProperty(c, "name", { value: e });
  function u(f) {
    const h = n?.Parent ? Dm(c) : this;
    a(h, f);
    const m = h._zod.deferred;
    if (m) {
      for (const v of m) v();
      h._zod.deferred = void 0;
    }
    const p = globalThis.__zod_globalConfig?.postProcessor;
    return p && p(h), h;
  }
  return Object.defineProperty(u, "init", { value: a }), Object.defineProperty(u, Symbol.hasInstance, { value: (f) => n?.Parent && f instanceof n.Parent ? !0 : f?._zod?.traits?.has(e) }), Object.defineProperty(u, "name", { value: e }), u;
}
var Cn = class extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}, Uf = class extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
  }
};
(Lc = globalThis).__zod_globalConfig ?? (Lc.__zod_globalConfig = {});
var fr = globalThis.__zod_globalConfig;
function Ar(e) {
  return e && Object.assign(fr, e), fr;
}
function Lm() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, La, 2)), e.message;
}
function Rm(e) {
  this._zod.message = e;
}
var Hm = {
  get: Lm,
  set: Rm,
  enumerable: !0,
  configurable: !0
}, sa = {
  value: void 0,
  enumerable: !1
}, Hc = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), Fm = (e, t) => {
  e.name = "$ZodError", sa.value = t, Object.defineProperty(e, "issues", sa), sa.value = void 0, Object.defineProperty(e, "message", Hm);
  const r = Object.getPrototypeOf(e);
  Hc.has(r) || (Hc.add(r), Object.defineProperty(r, "toString", {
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
}, jm = /* @__PURE__ */ N("$ZodError", Fm);
function Zm(e, t, r) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
    value: r(),
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[t] = r()), e[t];
}
function Bm(e, t = (r) => r.message) {
  const r = {}, n = [];
  for (const i of e.issues) i.path.length > 0 ? Zm(r, i.path[0], () => []).push(t(i)) : n.push(t(i));
  return {
    formErrors: n,
    fieldErrors: r
  };
}
function Um(e, t = (r) => r.message) {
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
          const u = a[c], f = c === a.length - 1;
          if (u === "_errors") {
            f && l._errors.push(t(o)), c++;
            continue;
          }
          Object.prototype.hasOwnProperty.call(l, u) || Object.defineProperty(l, u, {
            value: { _errors: [] },
            enumerable: !0,
            writable: !0,
            configurable: !0
          });
          const h = l[u];
          f && h._errors.push(t(o)), l = h, c++;
        }
      }
    }
  };
  return n(e), r;
}
function fo(e, t) {
  return {
    callee: t?.callee ?? e,
    Err: t?.Err
  };
}
var Nl = (e) => {
  const t = (r, n, i, s) => {
    const o = i ? {
      ...i,
      async: !1
    } : { async: !1 }, a = r._zod.run({
      value: n,
      issues: []
    }, o);
    if (a instanceof Promise) throw new Cn();
    if (a.issues.length) {
      const l = new (s?.Err ?? e)(a.issues.map((c) => un(c, o, Ar())));
      throw Lf(l, s?.callee ?? t), l;
    }
    return a.value;
  };
  return t;
}, zl = (e) => {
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
      const l = new (s?.Err ?? e)(a.issues.map((c) => un(c, o, Ar())));
      throw Lf(l, s?.callee ?? t), l;
    }
    return a.value;
  };
  return t;
}, $l = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    async: !1
  } : { async: !1 }, s = t._zod.run({
    value: r,
    issues: []
  }, i);
  if (s instanceof Promise) throw new Cn();
  return s.issues.length ? Wf(e, s.issues, i) : {
    success: !0,
    data: s.value
  };
};
function Wf(e, t, r) {
  let n;
  return {
    success: !1,
    get error() {
      return n || (n = new e(t.map((i) => un(i, r, Ar()))), t = void 0, r = void 0), n;
    },
    set error(i) {
      n = i, t = void 0, r = void 0;
    }
  };
}
var Cl = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    async: !0
  } : { async: !0 };
  let s = t._zod.run({
    value: r,
    issues: []
  }, i);
  return s instanceof Promise && (s = await s), s.issues.length ? Wf(e, s.issues, i) : {
    success: !0,
    data: s.value
  };
}, Wm = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), Gm = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), qm = ((e, t, r) => {
  const n = e._zod.bag.validator;
  if (n !== void 0) {
    if (n(t) !== Wm) return !0;
    if (n.definite === !0 && r === void 0) return !1;
  }
  return Vm(e, t, r);
});
function Vm(e, t, r) {
  const n = r ? {
    ...r,
    async: !1,
    abortEarly: !0
  } : {
    async: !1,
    abortEarly: !0
  }, i = e._zod.bag.fallbackRun;
  let s;
  if (i ? (n[Gm] = !0, s = i({
    value: t,
    issues: []
  }, n)) : s = e._zod.run({
    value: t,
    issues: []
  }, n), s instanceof Promise) throw new Cn();
  return s.issues.length === 0;
}
var Jm = async (e, t, r) => {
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
}, Ym = (e) => {
  const t = Nl(e), r = (n, i, s, o) => {
    const a = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return t(n, i, a, fo(r, o));
  };
  return r;
}, Km = (e) => {
  const t = Nl(e), r = (n, i, s, o) => t(n, i, s, fo(r, o));
  return r;
}, Xm = (e) => {
  const t = zl(e), r = async (n, i, s, o) => {
    const a = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return await t(n, i, a, fo(r, o));
  };
  return r;
}, Qm = (e) => {
  const t = zl(e), r = async (n, i, s, o) => await t(n, i, s, fo(r, o));
  return r;
}, eg = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return $l(e)(t, r, i);
}, tg = (e) => (t, r, n) => $l(e)(t, r, n), rg = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Cl(e)(t, r, i);
}, ng = (e) => async (t, r, n) => Cl(e)(t, r, n), ig = /^[cC][0-9a-z]{6,}$/, sg = /^[0-9a-z]+$/, og = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, ag = /^[0-9a-vA-V]{20}$/, lg = /^[A-Za-z0-9]{27}$/, cg = /^[a-zA-Z0-9_-]{21}$/;
function ug(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var fg = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, dg = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Fc = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, hg = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, pg = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function vg() {
  return new RegExp(pg, "u");
}
var mg = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, gg = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, wg = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, _g = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, bg = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, yg = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, kg = /^https?$/, Sg = /^\+[1-9]\d{6,14}$/, Gf = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function xg(e) {
  return new RegExp(`^${e}$`);
}
var Ag = /* @__PURE__ */ xg(Gf);
function Ha(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Eg(e) {
  return new RegExp(`^${Ha(e)}$`);
}
function Tg(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${Ha({
    precision: e.precision,
    seconds: !0
  })}(?:${t.join("|")})`, n = e.local ? `${r}|${Ha({ precision: e.precision })}` : r;
  return new RegExp(`^${Gf}T(?:${n})$`);
}
var Ig = /^[\s\S]{0,}$/, Og = /^-?\d+$/, Dl = /^-?\d+(?:\.\d+)?$/, Pg = /^(?:true|false)$/i, Mg = /^[^A-Z]*$/, Ng = /^[^a-z]*$/, Mt = /* @__PURE__ */ N("$ZodCheck", (e, t) => {
  var r;
  e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
}), Ll = (e) => {
  const t = e.value;
  return !fm(t) && t.length !== void 0;
}, js = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, qf = /* @__PURE__ */ N("$ZodCheckLessThan", (e, t) => {
  Mt.init(e, t);
  const r = js[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value <= t.value : n.value < t.value) || n.issues.push({
      origin: js[typeof n.value] ?? r,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), Vf = /* @__PURE__ */ N("$ZodCheckGreaterThan", (e, t) => {
  Mt.init(e, t);
  const r = js[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value >= t.value : n.value > t.value) || n.issues.push({
      origin: js[typeof n.value] ?? r,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), zg = /* @__PURE__ */ N("$ZodCheckMultipleOf", (e, t) => {
  Mt.init(e, t), e._zod.check = (r) => {
    if (typeof r.value != typeof t.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof r.value == "bigint" ? t.value !== BigInt(0) && r.value % t.value === BigInt(0) : dm(r.value, t.value) === 0) || r.issues.push({
      origin: typeof r.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), $g = /* @__PURE__ */ N("$ZodCheckNumberFormat", (e, t) => {
  Mt.init(e, t), t.format = t.format || "float64";
  const r = t.format?.includes("int"), n = r ? "int" : "number", [i, s] = Ff[t.format];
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
}), Cg = /* @__PURE__ */ N("$ZodCheckMaxLength", (e, t) => {
  var r;
  Mt.init(e, t), (r = e._zod.def).when ?? (r.when = Ll), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s > t.maximum ? Pl(i) : s) <= t.maximum) return;
    const o = Ml(i);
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
}), Dg = /* @__PURE__ */ N("$ZodCheckMinLength", (e, t) => {
  var r;
  Mt.init(e, t), (r = e._zod.def).when ?? (r.when = Ll), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s >= t.minimum && s < t.minimum * 2 ? Pl(i) : s) >= t.minimum) return;
    const o = Ml(i);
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
}), Lg = /* @__PURE__ */ N("$ZodCheckLengthEquals", (e, t) => {
  var r;
  Mt.init(e, t), (r = e._zod.def).when ?? (r.when = Ll), e._zod.check = (n) => {
    const i = n.value, s = i.length, o = typeof i == "string" && s >= t.length && s <= t.length * 2 ? Pl(i) : s;
    if (o === t.length) return;
    const a = Ml(i), l = o > t.length;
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
}), ho = /* @__PURE__ */ N("$ZodCheckStringFormat", (e, t) => {
  var r, n;
  Mt.init(e, t), t.pattern ? (r = e._zod).check ?? (r.check = (i) => {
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
}), Rg = /* @__PURE__ */ N("$ZodCheckRegex", (e, t) => {
  ho.init(e, t), e._zod.check = (r) => {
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
}), Hg = /* @__PURE__ */ N("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = Mg), ho.init(e, t);
}), Fg = /* @__PURE__ */ N("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = Ng), ho.init(e, t);
}), jg = /* @__PURE__ */ N("$ZodCheckIncludes", (e, t) => {
  Mt.init(e, t);
  const r = ei(t.includes);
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
}), Zg = /* @__PURE__ */ N("$ZodCheckStartsWith", (e, t) => {
  Mt.init(e, t);
  const r = new RegExp(`^${ei(t.prefix)}.*`);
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
}), Bg = /* @__PURE__ */ N("$ZodCheckEndsWith", (e, t) => {
  Mt.init(e, t);
  const r = new RegExp(`.*${ei(t.suffix)}$`);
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
}), Ug = /* @__PURE__ */ N("$ZodCheckOverwrite", (e, t) => {
  Mt.init(e, t), e._zod.check = (r) => {
    r.value = t.tx(r.value);
  };
}), Wg = class {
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
}, Gg = {
  major: 4,
  minor: 6,
  patch: 7
}, Ue = /* @__PURE__ */ N("$ZodType", (e, t) => {
  var r;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = Gg;
  const n = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...n ?? []] : n?.length ? [...n] : [];
  for (const s of i) for (const o of s._zod.onattach) o(e);
  if (i.length === 0)
    (r = e._zod).deferred ?? (r.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const s = (a, l, c) => {
      if (a.memo) return a;
      let u = Dr(a), f;
      for (const h of l) {
        if (h._zod.def.when) {
          if (Em(a) || !h._zod.def.when(a)) continue;
        } else if (u) continue;
        const m = a.issues.length, p = h._zod.check(a);
        if (p instanceof Promise && c?.async === !1) throw new Cn();
        if (f || p instanceof Promise) f = (f ?? Promise.resolve()).then(async () => {
          await p, a.issues.length !== m && (Ra(a.issues, m, e), u || (u = Dr(a, m)));
        });
        else {
          if (a.issues.length === m) continue;
          Ra(a.issues, m, e), u || (u = Dr(a, m));
        }
      }
      return f ? f.then(() => a) : a;
    }, o = (a, l, c) => {
      if (Dr(a))
        return a.aborted = !0, a;
      const u = s(l, i, c);
      if (u instanceof Promise) {
        if (c.async === !1) throw new Cn();
        return u.then((f) => e._zod.parse(f, c));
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
        return u instanceof Promise ? u.then((f) => o(f, a, l)) : o(u, a, l);
      }
      const c = e._zod.parse(a, l);
      if (c instanceof Promise) {
        if (l.async === !1) throw new Cn();
        return c.then((u) => s(u, i, l));
      }
      return s(c, i, l);
    };
  }
}, {
  get "~standard"() {
    return Zf(this, "~standard", Yf(this));
  },
  set "~standard"(e) {
    fn(this, "~standard", e);
  }
}), Jf = (e, t) => e.issues.length ? { issues: e.issues.map((r) => un(r, t, Ar())) } : { value: e.value };
async function qg(e, t) {
  const r = { async: !0 };
  return Jf(await e._zod.run({
    value: t,
    issues: []
  }, r), r);
}
function Yf(e) {
  return {
    validate: (t) => {
      const r = { async: !1 };
      try {
        const n = e._zod.run({
          value: t,
          issues: []
        }, r);
        if (!(n instanceof Promise)) return Jf(n, r);
      } catch {
      }
      return qg(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
var Rl = /* @__PURE__ */ N("$ZodString", (e, t) => {
  Ue.init(e, t), e._zod.pattern = t.pattern ?? Ig, e._zod.parse = (r, n) => {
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
}), Fe = /* @__PURE__ */ N("$ZodStringFormat", (e, t) => {
  ho.init(e, t), Rl.init(e, t);
}), Vg = /* @__PURE__ */ N("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = dg), Fe.init(e, t);
}), Jg = /* @__PURE__ */ N("$ZodUUID", (e, t) => {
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
    t.pattern ?? (t.pattern = Fc(r));
  } else t.pattern ?? (t.pattern = Fc());
  Fe.init(e, t);
}), Yg = /* @__PURE__ */ N("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = hg), Fe.init(e, t);
});
function Kf(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function Kg(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? Kf(e) || 2 : Xg(e, t);
}
function Xg(e, t) {
  if (!t.normalize && t.protocol?.source === kg.source && !/^https?:\/\//i.test(e)) return 1;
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
var Qg = /[\t\n\r]/g;
function jc(e) {
  return e.replace(Qg, "");
}
function ew(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function tw(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var rw = /* @__PURE__ */ N("$ZodURL", (e, t) => {
  Fe.init(e, t), e._zod.check = (r) => {
    try {
      const n = r.value.trim(), i = Kg(n, t);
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
        r.value = jc(n);
        return;
      }
      t.hostname && !ew(i, t.hostname) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !tw(i, t.protocol) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), r.value = t.normalize ? i.href : jc(n);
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
}), nw = /* @__PURE__ */ N("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = vg()), Fe.init(e, t);
}), iw = /* @__PURE__ */ N("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? cg : ug(t.length)), Fe.init(e, t);
}), sw = /* @__PURE__ */ N("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = ig), Fe.init(e, t);
}), ow = /* @__PURE__ */ N("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = sg), Fe.init(e, t);
}), aw = /* @__PURE__ */ N("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = og), Fe.init(e, t);
}), lw = /* @__PURE__ */ N("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = ag), Fe.init(e, t);
}), cw = /* @__PURE__ */ N("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = lg), Fe.init(e, t);
}), uw = /* @__PURE__ */ N("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Tg(t)), Fe.init(e, t);
}), fw = /* @__PURE__ */ N("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Ag), Fe.init(e, t);
}), dw = /* @__PURE__ */ N("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = Eg(t)), Fe.init(e, t);
}), hw = /* @__PURE__ */ N("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = fg), Fe.init(e, t);
}), pw = /* @__PURE__ */ N("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = mg), Fe.init(e, t);
}), vw = /^[0-9a-fA-F:.]+$/;
function Xf(e) {
  return vw.test(e) ? Kf(`http://[${e}]`) : !1;
}
var mw = /* @__PURE__ */ N("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = gg), Fe.init(e, t), e._zod.check = (r) => {
    Xf(r.value) || r.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), gw = /* @__PURE__ */ N("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = wg), Fe.init(e, t);
});
function ww(e) {
  const t = e.split("/");
  if (t.length !== 2) return !1;
  const [r, n] = t;
  if (!n) return !1;
  const i = Number(n);
  return `${i}` !== n || i < 0 || i > 128 ? !1 : Xf(r);
}
var _w = /* @__PURE__ */ N("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = _g), Fe.init(e, t), e._zod.check = (r) => {
    ww(r.value) || r.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function Qf(e) {
  if (e === "") return !0;
  if (/\s/.test(e) || e.length % 4 !== 0) return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
var ed = /^[0-9a-zA-Z+/]*={0,2}$/, bw = /* @__PURE__ */ N("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = ed), Fe.init(e, t), e._zod.check = (r) => {
    Qf(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Hl = /^[A-Za-z0-9_-]*$/;
function yw(e) {
  if (!Hl.test(e)) return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/");
  return Qf(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var kw = /* @__PURE__ */ N("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = Hl), Fe.init(e, t), e._zod.check = (r) => {
    yw(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Sw = /* @__PURE__ */ N("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = Sg), Fe.init(e, t);
});
function xw(e, t = null) {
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
var Aw = /* @__PURE__ */ N("$ZodJWT", (e, t) => {
  Fe.init(e, t), e._zod.check = (r) => {
    xw(r.value, t.alg) || r.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), td = /* @__PURE__ */ N("$ZodNumber", (e, t) => {
  Ue.init(e, t), e._zod.pattern = Dl, e._zod.parse = (r, n) => {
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
}), Ew = /* @__PURE__ */ N("$ZodNumberFormat", (e, t) => {
  $g.init(e, t), td.init(e, t);
}), Tw = /* @__PURE__ */ N("$ZodBoolean", (e, t) => {
  Ue.init(e, t), e._zod.pattern = Pg, e._zod.parse = (r, n) => {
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
}), Iw = /* @__PURE__ */ N("$ZodUnknown", (e, t) => {
  Ue.init(e, t), e._zod.parse = (r) => r;
}), Ow = /* @__PURE__ */ N("$ZodNever", (e, t) => {
  Ue.init(e, t), e._zod.parse = (r, n) => (r.issues.push({
    expected: "never",
    code: "invalid_type",
    input: r.value,
    inst: e
  }), r);
});
function Pw(e, t) {
  const r = Dc(e._zod.def.checks);
  if (!r.length) return;
  const n = Math.min(...r.map((s) => s[0])), i = e._zod.parse;
  e._zod.parse = (s, o) => {
    const a = t(s.value);
    if (a > n && !o?.skipChecks && o?.direction !== "backward") {
      for (const [l, c] of Dc(e._zod.def.checks)) if (a > l && c._zod.def.when(s)) {
        const u = s.issues.length;
        return c._zod.check(s), s.issues[u].continue = !1, Ra(s.issues, u, e), s;
      }
    }
    return i(s, o);
  };
}
var Mw = (e) => Array.isArray(e) ? e.length : -1;
function Zc(e, t, r) {
  e.issues.length && t.issues.push(...Gn(r, e.issues)), t.value[r] = e.value;
}
var Nw = /* @__PURE__ */ N("$ZodArray", (e, t) => {
  Ue.init(e, t);
  const r = fr.memoizer;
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
      if (u instanceof Promise) o.push(u.then((f) => Zc(f, n, l)));
      else if (Zc(u, n, l), a && u.issues.length !== 0 && Dr(u)) break;
    }
    return o.length ? Promise.all(o).then(() => n) : n;
  }, Pw(e, Mw);
});
function Zs(e, t, r, n, i, s) {
  const o = r in n, a = s === "optional";
  if (!(!o && a && i === "optional")) {
    if (e.issues.length) {
      if (i !== void 0 && a && !o) return;
      t.issues.push(...Gn(r, e.issues));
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
var zw = [];
function rd(e) {
  const t = Object.keys(e.shape), r = Object.getOwnPropertySymbols(e.shape), n = r.length ? r : zw, i = n.length ? [...t, ...n] : t;
  for (const o of i) if (!e.shape?.[o]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(o)}": expected a Zod schema`);
  const s = wm(e.shape);
  return {
    ...e,
    allKeys: i,
    symbolKeys: n,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(s)
  };
}
function nd(e, t, r, n, i, s, o) {
  const a = [], l = i.keySet, c = i.catchall._zod, u = c.def.type, f = c.optin, h = c.optout;
  let m = 0;
  for (const p in t) {
    if (o && r.issues.length !== m) {
      if (Dr(r, m)) break;
      m = r.issues.length;
    }
    if (l.has(p)) continue;
    if (p === "__proto__") {
      u === "never" && a.push(p);
      continue;
    }
    if (u === "never") {
      a.push(p);
      continue;
    }
    const v = c.run({
      value: t[p],
      issues: []
    }, n);
    v instanceof Promise ? e.push(v.then((g) => Zs(g, r, p, t, f, h))) : Zs(v, r, p, t, f, h);
  }
  return a.length && r.issues.push({
    code: "unrecognized_keys",
    keys: a,
    input: t,
    inst: s,
    continue: !0
  }), e.length ? Promise.all(e).then(() => r) : r;
}
var $w = /* @__PURE__ */ N("$ZodObject", (e, t) => {
  Ue.init(e, t);
  const r = Object.getOwnPropertyDescriptor(t, "shape"), n = r?.get ? r.get.raw : t.shape ?? {};
  if (n) {
    const c = () => {
      const u = { ...n };
      return Object.defineProperty(t, "shape", { value: u }), c.raw = u, u;
    };
    c.raw = n, Object.defineProperty(t, "shape", { get: c });
  }
  const i = Il(() => rd(t));
  Oe(e, "propValues", (c) => {
    const u = c.def.shape, f = {};
    for (const h in u) {
      const m = u[h]._zod;
      if (m.values) {
        Object.prototype.hasOwnProperty.call(f, h) || pn(f, h, /* @__PURE__ */ new Set());
        for (const p of m.values) f[h].add(p);
        m.optin !== void 0 && f[h].add(void 0);
      }
    }
    return f;
  });
  const s = Fs, o = t.catchall;
  let a;
  const l = fr.memoizer;
  l?.attach(e), e._zod.parse = (c, u) => {
    a ?? (a = i.value);
    const f = c.value;
    if (!s(f))
      return c.issues.push({
        expected: "object",
        code: "invalid_type",
        input: f,
        inst: e
      }), c;
    c.value = l ? l.alloc(e, c, {}, u) : {};
    const h = [], m = a.shape, p = u?.abortEarly;
    let v = c.issues.length;
    for (const g of a.allKeys) {
      if (p && c.issues.length !== v) {
        if (Dr(c, v)) break;
        v = c.issues.length;
      }
      if (g === "__proto__") continue;
      const _ = m[g], y = _._zod.optin, b = _._zod.optout, x = _._zod.run({
        value: f[g],
        issues: []
      }, u);
      x instanceof Promise ? h.push(x.then((k) => Zs(k, c, g, f, y, b))) : Zs(x, c, g, f, y, b);
    }
    return o ? nd(h, f, c, u, i.value, e, p === !0) : h.length ? Promise.all(h).then(() => c) : c;
  };
}), Cw = /* @__PURE__ */ N("$ZodObjectJIT", (e, t) => {
  $w.init(e, t);
  const r = e._zod.parse, n = Il(() => rd(t)), i = fr.memoizer, s = (m) => {
    const p = n.value, v = p.symbolKeys, g = new Wg(["payload", "ctx"], {
      shape: m,
      inst: e,
      memo: i,
      syms: v
    }), _ = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`, y = (k, T) => `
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
    const b = /* @__PURE__ */ Object.create(null);
    let x = 0;
    for (const k of p.allKeys) b[k] = `key_${x++}`;
    g.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const k of p.allKeys) {
      if (k === "__proto__") continue;
      const T = b[k], P = typeof k == "symbol" ? `syms[${v.indexOf(k)}]` : pm(k), L = `${P} in input`, R = m[k], j = R?._zod?.optin, W = j !== void 0, ie = R?._zod?.optout === "optional";
      if (g.write(`const ${T} = ${_(P)};`), W && ie) {
        const le = j === "optional" ? `${T}_present` : `${T}.value !== undefined || ${T}_present`;
        g.write(`
        const ${T}_present = ${L};
        if (!${T}.issues.length || ${T}_present) {
          if (${T}.issues.length) {${y(T, P)}
          }

          if (${le}) {
            newResult[${P}] = ${T}.value;
          }
        }

      `);
      } else W ? (g.write(`
        if (${T}.issues.length) {${y(T, P)}
        }
      `), j === "defaulted" ? g.write(`newResult[${P}] = ${T}.value;`) : g.write(`
        if (${T}.value !== undefined || ${L}) {
          newResult[${P}] = ${T}.value;
        }
      `)) : g.write(`
        const ${T}_present = ${L};
        if (${T}.issues.length) {${y(T, P)}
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
  const a = Fs, l = !fr.jitless, u = l && mm.value, f = t.catchall;
  let h;
  e._zod.parse = (m, p) => {
    h ?? (h = n.value);
    const v = m.value;
    return a(v) ? l && u && p?.async === !1 && p.jitless !== !0 ? (o || (o = s(t.shape)), m = o(m, p), f ? nd([], v, m, p, h, e, p?.abortEarly === !0) : m) : r(m, p) : (m.issues.push({
      expected: "object",
      code: "invalid_type",
      input: v,
      inst: e
    }), m);
  };
});
function Bc(e, t, r, n) {
  for (const s of e) if (s.issues.length === 0)
    return t.value = s.value, t;
  const i = e.filter((s) => !Dr(s));
  return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: r,
    errors: e.map((s) => s.issues.map((o) => un(o, n, Ar())))
  }), t);
}
var Dw = /* @__PURE__ */ N("$ZodUnion", (e, t) => {
  Ue.init(e, t), Oe(e, "optin", (n) => n.def.options.some((i) => i._zod.optin === "defaulted") ? "defaulted" : n.def.options.some((i) => i._zod.optin !== void 0) ? "optional" : void 0), Oe(e, "optout", (n) => n.def.options.some((i) => i._zod.optout === "optional") ? "optional" : void 0), Oe(e, "values", (n) => {
    if (n.def.options.every((i) => i._zod.values)) return new Set(n.def.options.flatMap((i) => Array.from(i._zod.values)));
  }), Oe(e, "pattern", (n) => {
    if (n.def.options.every((i) => i._zod.pattern)) {
      const i = n.def.options.map((s) => s._zod.pattern);
      return new RegExp(`^(${i.map((s) => Ol(s.source)).join("|")})$`);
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
    return s ? Promise.all(o).then((a) => Bc(a, n, e, i)) : Bc(o, n, e, i);
  };
}), Lw = /* @__PURE__ */ N("$ZodIntersection", (e, t) => {
  Ue.init(e, t), e._zod.parse = (r, n) => {
    const i = r.value, s = t.left._zod.run({
      value: i,
      issues: []
    }, n), o = t.right._zod.run({
      value: i,
      issues: []
    }, n);
    return s instanceof Promise || o instanceof Promise ? Promise.all([s, o]).then(([a, l]) => Uc(r, a, l)) : Uc(r, s, o);
  };
});
function Fa(e, t) {
  if (e === t) return {
    valid: !0,
    data: e
  };
  if (e instanceof Date && t instanceof Date && +e == +t) return {
    valid: !0,
    data: e
  };
  if (Qn(e) && Qn(t)) {
    const r = Object.keys(t), n = Object.keys(e).filter((s) => r.indexOf(s) !== -1), i = {
      ...e,
      ...t
    };
    Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
    for (const s of n) {
      if (s === "__proto__") continue;
      const o = Fa(e[s], t[s]);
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
      const i = Fa(e[n], t[n]);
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
function Uc(e, t, r) {
  const n = /* @__PURE__ */ new Map();
  let i;
  const s = /* @__PURE__ */ new Map(), o = (c, u) => {
    let f;
    if (c.code === "unrecognized_keys" && !c.path?.length)
      i ?? (i = c), f = c.keys;
    else if (c.code === "invalid_key" && c.origin === "record" && c.path?.length === 1) {
      const h = String(c.path[0]);
      s.has(h) || s.set(h, c), f = [h];
    } else return !1;
    for (const h of f)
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
  const l = Fa(t.value, r.value);
  if (!l.valid) {
    if (Dr(e)) return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(l.mergeErrorPath)}`);
  }
  return e.value = l.data, e;
}
var Rw = /* @__PURE__ */ N("$ZodRecord", (e, t) => {
  Ue.init(e, t);
  const r = fr.memoizer;
  r?.attach(e), e._zod.parse = (n, i) => {
    const s = n.value;
    if (!Qn(s))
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
        const f = t.keyType._zod.run({
          value: u,
          issues: []
        }, i);
        if (f instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
        if (f.issues.length) {
          n.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: f.issues.map((p) => un(p, i, Ar())),
            input: u,
            path: [u],
            inst: e
          });
          continue;
        }
        const h = f.value;
        if (h === "__proto__") continue;
        const m = t.valueType._zod.run({
          value: s[u],
          issues: []
        }, i);
        m instanceof Promise ? o.push(m.then((p) => {
          p.issues.length && n.issues.push(...Gn(u, p.issues)), n.value[h] = p.value;
        })) : (m.issues.length && n.issues.push(...Gn(u, m.issues)), n.value[h] = m.value);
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
        if (typeof c == "string" && Dl.test(c) && u.issues.length) {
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
            issues: u.issues.map((m) => un(m, i, Ar())),
            input: c,
            path: [c],
            inst: e
          });
          continue;
        }
        const f = u.value;
        if (f === "__proto__") continue;
        const h = t.valueType._zod.run({
          value: s[c],
          issues: []
        }, i);
        h instanceof Promise ? o.push(h.then((m) => {
          m.issues.length && n.issues.push(...Gn(c, m.issues)), n.value[f] = m.value;
        })) : (h.issues.length && n.issues.push(...Gn(c, h.issues)), n.value[f] = h.value);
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
}), Hw = /* @__PURE__ */ N("$ZodEnum", (e, t) => {
  Ue.init(e, t);
  const r = Da(t.entries), n = new Set(r);
  e._zod.values = n, Oe(e, "pattern", (i) => {
    const s = Da(i.def.entries).filter((o) => gm.has(typeof o));
    return new RegExp(s.length ? `^(${s.map((o) => ei(o.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (i, s) => {
    const o = i.value;
    return n.has(o) || i.issues.push({
      code: "invalid_value",
      values: r,
      input: o,
      inst: e
    }), i;
  };
}), Fw = /* @__PURE__ */ N("$ZodLiteral", (e, t) => {
  Ue.init(e, t);
  const r = new Set(t.values);
  e._zod.values = r, Oe(e, "pattern", (n) => {
    const i = n.def.values;
    return new RegExp(i.length ? `^(${i.map((s) => typeof s == "string" ? ei(s) : s ? ei(s.toString()) : String(s)).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (n, i) => {
    const s = n.value;
    return r.has(s) || n.issues.push({
      code: "invalid_value",
      values: t.values,
      input: s,
      inst: e
    }), n;
  };
}), jw = /* @__PURE__ */ N("$ZodTransform", (e, t) => {
  Ue.init(e, t), e._zod.optin = "optional", fr.memoizer?.guard(e), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new Uf(e.constructor.name);
    const i = t.transform(r.value, r);
    if (n.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((s) => (r.value = s, r));
    if (i instanceof Promise) throw new Cn();
    return r.value = i, r;
  };
});
function Wc(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
var id = /* @__PURE__ */ N("$ZodOptional", (e, t) => {
  Ue.init(e, t), Oe(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", Oe(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? /* @__PURE__ */ new Set([...n, void 0]) : void 0;
  }), Oe(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Ol(n.source)})?$`) : void 0;
  }), e._zod.parse = (r, n) => {
    if (r.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted") return r;
      const i = t.innerType._zod.run({
        value: r.value,
        issues: []
      }, n);
      return i instanceof Promise ? i.then((s) => Wc(r, s)) : Wc(r, i);
    }
    return t.innerType._zod.run(r, n);
  };
}), Zw = /* @__PURE__ */ N("$ZodExactOptional", (e, t) => {
  id.init(e, t), Oe(e, "values", (r) => r.def.innerType._zod.values), Oe(e, "pattern", (r) => r.def.innerType._zod.pattern), e._zod.parse = (r, n) => t.innerType._zod.run(r, n);
}), Bw = /* @__PURE__ */ N("$ZodNullable", (e, t) => {
  Ue.init(e, t), Oe(e, "optin", (r) => r.def.innerType._zod.optin), Oe(e, "optout", (r) => r.def.innerType._zod.optout), Oe(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Ol(n.source)}|null)$`) : void 0;
  }), Oe(e, "values", (r) => r.def.innerType._zod.values ? /* @__PURE__ */ new Set([...r.def.innerType._zod.values, null]) : void 0), e._zod.parse = (r, n) => r.value === null ? r : t.innerType._zod.run(r, n);
}), Uw = /* @__PURE__ */ N("$ZodDefault", (e, t) => {
  Ue.init(e, t), e._zod.optin = "defaulted", Oe(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    if (r.value === void 0)
      return r.value = t.defaultValue, r;
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => Gc(s, t)) : Gc(i, t);
  };
});
function Gc(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
var Ww = /* @__PURE__ */ N("$ZodPrefault", (e, t) => {
  Ue.init(e, t), e._zod.optin = "defaulted", Oe(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => (n.direction === "backward" || r.value === void 0 && (r.value = t.defaultValue), t.innerType._zod.run(r, n));
}), Gw = /* @__PURE__ */ N("$ZodNonOptional", (e, t) => {
  Ue.init(e, t), Oe(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? new Set([...n].filter((i) => i !== void 0)) : void 0;
  }), e._zod.parse = (r, n) => {
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => qc(s, e)) : qc(i, e);
  };
});
function qc(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function Vc(e, t, r, n) {
  return t.issues.length ? (e.value = r.catchValue({
    ...t,
    value: e.value,
    error: { issues: t.issues.map((i) => un(i, n, Ar())) },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var qw = /* @__PURE__ */ N("$ZodCatch", (e, t) => {
  Ue.init(e, t), Oe(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), Oe(e, "optout", (r) => r.def.innerType._zod.optout), Oe(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run({
      value: r.value,
      issues: []
    }, n);
    return i instanceof Promise ? i.then((s) => Vc(r, s, t, n)) : Vc(r, i, t, n);
  };
}), Vw = /* @__PURE__ */ N("$ZodPipe", (e, t) => {
  Ue.init(e, t), Oe(e, "values", (r) => r.def.in._zod.values), Oe(e, "optin", (r) => r.def.in._zod.optin), Oe(e, "optout", (r) => r.def.out._zod.optout), Oe(e, "propValues", (r) => r.def.in._zod.propValues), e._zod.parse = (r, n) => {
    if (n.direction === "backward") {
      const s = t.out._zod.run(r, n);
      return s instanceof Promise ? s.then((o) => ps(o, t.in, n)) : ps(s, t.in, n);
    }
    const i = t.in._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => ps(s, t.out, n)) : ps(i, t.out, n);
  };
});
function ps(e, t, r) {
  return e.issues.some((n) => n.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
    value: e.value,
    issues: e.issues
  }, r);
}
var Jw = /* @__PURE__ */ N("$ZodReadonly", (e, t) => {
  Ue.init(e, t), Oe(e, "propValues", (r) => r.def.innerType._zod.propValues), Oe(e, "values", (r) => r.def.innerType._zod.values), Oe(e, "optin", (r) => r.def.innerType?._zod?.optin), Oe(e, "optout", (r) => r.def.innerType?._zod?.optout), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then(Jc) : Jc(i);
  };
});
function Jc(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
var Yw = /* @__PURE__ */ N("$ZodCustom", (e, t) => {
  Mt.init(e, t), Ue.init(e, t), e._zod.parse = (r, n) => r, e._zod.check = (r) => {
    const n = r.value, i = t.fn(n);
    if (i instanceof Promise) return i.then((s) => Yc(s, r, n, e));
    Yc(i, r, n, e);
  };
});
function Yc(e, t, r, n) {
  if (!e) {
    const i = {
      code: "custom",
      input: r,
      inst: n,
      path: [...n._zod.def.path ?? []],
      continue: !n._zod.def.abort
    };
    n._zod.def.params && (i.params = n._zod.def.params), t.issues.push(Yi(i));
  }
}
var Kw = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, ja = "~memo", Kc = [];
function sd(e) {
  return e !== null && typeof e == "object";
}
function oa(e) {
  return e.map((t) => t.path ? {
    ...t,
    path: t.path.slice()
  } : { ...t });
}
var od = /* @__PURE__ */ new WeakMap(), Ii = 0, As = 1, Li = 2;
function Es(e, t, r) {
  const n = od.get(e);
  if (n !== void 0) return n ? Li : Ii;
  if (t.has(e)) return Li;
  t.add(e);
  let i = Ii;
  const s = (c) => {
    if (i !== Li && c?._zod) {
      const u = Es(c, t, r);
      u > i && (i = u);
    }
  }, o = (c, u) => {
    let f = Ii;
    for (const h of Reflect.ownKeys(c)) {
      const m = Object.getOwnPropertyDescriptor(c, h);
      if (u && !m.enumerable) continue;
      const p = m.get ? As : m.value?._zod ? Es(m.value, t, r) : Ii;
      p > f && (f = p);
    }
    return f;
  }, a = (c) => {
    c > i && (i = c);
  }, l = e._zod.def;
  switch (l.type) {
    case "object": {
      const c = $f(l);
      a(c ? o(c, !0) : As), s(l.catchall);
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
      a(c ? Es(c, t, !1) : As);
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
        const f = u.value;
        if (!(!f || typeof f != "object")) {
          if (f._zod) s(f);
          else if (Array.isArray(f)) for (const h of f) s(h);
        }
      }
  }
  return t.delete(e), Xw(e, i);
}
function Xw(e, t) {
  return t !== As && od.set(e, t === Li), t;
}
function Qw(e, t) {
  let r = e.buckets.get(t);
  return r || (r = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, r)), r;
}
var vs, ms = [], e_ = {
  alloc(e, t, r) {
    const n = vs;
    if (!n) return r;
    vs = void 0;
    const i = {
      value: r,
      issues: null
    };
    return n.set(t.value, i), ms.push(i), r;
  },
  guard(e) {
    var t;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const r = e._zod.parse, n = (i, s) => {
        if (s.direction !== "backward" && r_(s, i.value)) throw new Kw();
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
          const _ = Es(e, /* @__PURE__ */ new Set(), !1);
          if (_ === Ii)
            return e._zod.parse = o, e._zod.run === a && (e._zod.run = o), o(l, c);
          _ === Li || n ? r = !0 : n = !0;
        }
        const u = l.value;
        if (!sd(u)) return o(l, c);
        let f = c[ja];
        f || (f = {
          buckets: /* @__PURE__ */ new WeakMap(),
          backEdges: void 0
        }, c[ja] = f);
        let h;
        i === c ? h = s : (h = Qw(f, e), i = c, s = h);
        const m = h.get(u);
        if (m)
          return l.value = m.value, m.issues ? m.issues.length && l.issues.push(...oa(m.issues)) : (l.memo = !0, f.backEdges ?? (f.backEdges = /* @__PURE__ */ new WeakSet()), f.backEdges.add(m.value)), l;
        vs = h;
        const p = ms.length, v = o(l, c);
        vs = void 0;
        const g = ms.length > p ? ms.pop() : void 0;
        return v instanceof Promise ? v.then((_) => (g && (g.issues = _.issues.length ? oa(_.issues) : Kc), _)) : (g && (g.issues = v.issues.length ? oa(v.issues) : Kc), v);
      };
      e._zod.parse = a, e._zod.run === o && (e._zod.run = a);
    });
  }
};
function t_() {
  return e_;
}
function r_(e, t) {
  const r = e[ja]?.backEdges;
  return r !== void 0 && sd(t) && r.has(t);
}
var n_ = () => {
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
        return `Invalid input: expected ${i(s.expected)}, received ${i(Im(s.input), s.input)}`;
      case "invalid_value":
        return s.values.length === 1 ? `Invalid input: expected ${Hf(s.values[0])}` : `Invalid option: expected one of ${$c(s.values, "|")}`;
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
        return `Unrecognized key${s.keys.length > 1 ? "s" : ""}: ${$c(s.keys, ", ")}`;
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
function i_() {
  return { localeError: n_() };
}
var Xc, s_ = class {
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
function o_() {
  return new s_();
}
(Xc = globalThis).__zod_globalRegistry ?? (Xc.__zod_globalRegistry = o_());
var Oi = globalThis.__zod_globalRegistry;
function ad(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function a_(e, t) {
  return new e(ad({
    type: "string",
    ...re(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function l_(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function c_(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function u_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function f_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function d_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function h_(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function p_(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function v_(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function m_(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function g_(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function w_(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function __(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function b_(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function y_(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function k_(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function S_(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function x_(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function A_(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function E_(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function T_(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function I_(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function O_(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function P_(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function M_(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function N_(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function z_(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $_(e, t) {
  return new e(ad({
    type: "number",
    checks: [],
    ...re(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function C_(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function D_(e, t) {
  return new e({
    type: "boolean",
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function L_(e) {
  return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function R_(e, t) {
  return new e({
    type: "never",
    ...re(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Qc(e, t) {
  return new qf({
    check: "less_than",
    ...re(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function aa(e, t) {
  return new qf({
    check: "less_than",
    ...re(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function eu(e, t) {
  return new Vf({
    check: "greater_than",
    ...re(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function la(e, t) {
  return new Vf({
    check: "greater_than",
    ...re(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function tu(e, t) {
  return new zg({
    check: "multiple_of",
    ...re(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function ld(e, t) {
  return new Cg({
    check: "max_length",
    ...re(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function Bs(e, t) {
  return new Dg({
    check: "min_length",
    ...re(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function cd(e, t) {
  return new Lg({
    check: "length_equals",
    ...re(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function H_(e, t) {
  return new Rg({
    check: "string_format",
    format: "regex",
    ...re(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function F_(e) {
  return new Hg({
    check: "string_format",
    format: "lowercase",
    ...re(e)
  });
}
// @__NO_SIDE_EFFECTS__
function j_(e) {
  return new Fg({
    check: "string_format",
    format: "uppercase",
    ...re(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Z_(e, t) {
  return new jg({
    check: "string_format",
    format: "includes",
    ...re(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function B_(e, t) {
  return new Zg({
    check: "string_format",
    format: "starts_with",
    ...re(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function U_(e, t) {
  return new Bg({
    check: "string_format",
    format: "ends_with",
    ...re(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function li(e) {
  return new Ug({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function W_(e) {
  return /* @__PURE__ */ li((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function G_() {
  return /* @__PURE__ */ li((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function q_() {
  return /* @__PURE__ */ li((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function V_() {
  return /* @__PURE__ */ li((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function J_() {
  return /* @__PURE__ */ li((e) => vm(e));
}
// @__NO_SIDE_EFFECTS__
function Y_(e, t, r) {
  return new e({
    type: "array",
    element: t,
    ...re(r)
  });
}
// @__NO_SIDE_EFFECTS__
function K_(e, t, r) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...re(r)
  });
}
// @__NO_SIDE_EFFECTS__
function X_(e, t) {
  const r = /* @__PURE__ */ Q_((n) => (n.addIssue = (i) => {
    if (typeof i == "string") n.issues.push(Yi(i, n.value, r._zod.def));
    else {
      const s = i;
      s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = n.value), s.inst ?? (s.inst = r), s.continue ?? (s.continue = !r._zod.def.abort), n.issues.push(Yi(s));
    }
  }, e(n.value, n)), t);
  return r;
}
// @__NO_SIDE_EFFECTS__
function Q_(e, t) {
  const r = new Mt({
    check: "custom",
    ...re(t)
  });
  return r._zod.check = e, r;
}
function Ri(e, ...t) {
  for (const r of t) for (const n of Reflect.ownKeys(r)) Object.prototype.propertyIsEnumerable.call(r, n) && pn(e, n, r[n]);
  return e;
}
function ud(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? Oi,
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
function dn(e, t, r, n, i) {
  const s = typeof t.unrepresentable == "function" ? t.unrepresentable({
    zodSchema: e,
    path: n.path,
    message: i
  }) : t.unrepresentable;
  if (s === "any") return !1;
  if (s === void 0 || s === "throw") throw new Error(i);
  return Object.assign(r, s), !0;
}
function lt(e, t, r = {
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
      const f = o.schema, h = t.processors[i.type];
      if (!h) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
      h(e, t, f, c);
    }
    const u = e._zod.parent;
    u && (o.ref || (o.ref = u), lt(u, t, c), t.seen.get(u).isParent = !0);
  }
  const l = t.metadataRegistry.get(e);
  return l && Ri(o.schema, l), t.io === "input" && xt(e) && (delete o.schema.examples, delete o.schema.default), t.io === "input" && "_prefault" in o.schema && ((n = o.schema).default ?? (n.default = o.schema._prefault)), delete o.schema._prefault, t.seen.get(e).schema;
}
function ru(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function fd(e, t) {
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
      const f = e.external.registry.get(o[0])?.id, h = e.external.uri ?? ((p) => p);
      if (f) return { ref: h(f) };
      const m = o[1].defId ?? o[1].schema.id ?? `schema${e.counter++}`;
      return o[1].defId = m, {
        defId: m,
        ref: `${h("__shared")}#/${a}/${ru(m)}`
      };
    }
    const l = "#", c = `${l}/${a}/`;
    if (o[1] === r && !o[1].schema.id) return { ref: l };
    const u = o[1].schema.id ?? `__schema${e.counter++}`;
    return {
      defId: u,
      ref: c + ru(u)
    };
  }, s = (o) => {
    if (o[1].schema.$ref) return;
    const a = o[1], { ref: l, defId: c } = i(o);
    a.def = { ...a.schema }, c && (a.defId = c);
    const u = a.schema;
    for (const f in u) delete u[f];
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
function dd(e) {
  const t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  const r = [];
  for (const n of t) {
    if (!n || typeof n != "object") return;
    dd(n);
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
var hd = /* @__PURE__ */ new Set([
  "type",
  "properties",
  "required",
  "additionalProperties"
]), nu = ["oneOf", "anyOf"];
function iu(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function Za(e) {
  const t = [];
  for (const s of e) {
    if (typeof s != "object" || s.type !== "object") return null;
    for (const o in s) if (!hd.has(o)) return null;
    t.push(s);
  }
  const r = {}, n = /* @__PURE__ */ new Set();
  for (const s of t) {
    for (const o in s.properties) {
      if (Object.prototype.hasOwnProperty.call(r, o)) continue;
      const a = [];
      for (const c of t) {
        const u = c.properties?.[o] ?? iu(c);
        u != null && (a.some((f) => JSON.stringify(f) === JSON.stringify(u)) || a.push(u));
      }
      const l = a.length === 1 ? a[0] : Za(a) ?? { allOf: a };
      pn(r, o, l);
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
      const a = iu(o);
      a && !s.some((l) => JSON.stringify(l) === JSON.stringify(a)) && s.push(a);
    }
    s.length === 1 ? i.additionalProperties = s[0] : s.length > 1 && (i.additionalProperties = { allOf: s });
  }
  return i;
}
function eb(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (const i of hd) if (i in e) return;
  const r = t.filter((i) => nu.some((s) => Array.isArray(i[s])));
  let n = null;
  if (!r.length) n = Za(t);
  else {
    const i = r[0], s = nu.find((l) => Array.isArray(i[l]));
    if (Object.keys(i).length !== 1) return;
    const o = t.filter((l) => l !== i), a = i[s].map((l) => Za([...o, l]));
    if (a.some((l) => !l)) return;
    n = { [s]: a };
  }
  n && (delete e.allOf, Ri(e, n));
}
function pd(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const n = (a) => {
    const l = e.seen.get(a);
    if (l.ref === null) return;
    const c = l.def ?? l.schema, u = { ...c }, f = l.ref;
    if (l.ref = null, f) {
      n(f);
      const m = e.seen.get(f), p = m.schema;
      if (p.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (c.allOf = c.allOf ?? [], c.allOf.push(p)) : Ri(c, p), Ri(c, u), a._zod.parent === f) for (const v in c)
        v === "$ref" || v === "allOf" || v in u || delete c[v];
      if (p.$ref && m.def) for (const v in c)
        v === "$ref" || v === "allOf" || v in m.def && JSON.stringify(c[v]) === JSON.stringify(m.def[v]) && delete c[v];
    }
    const h = a._zod.parent;
    if (h && h !== f) {
      n(h);
      const m = e.seen.get(h);
      if (m?.schema.$ref && (c.$ref = m.schema.$ref, m.def))
        for (const p in c)
          p === "$ref" || p === "allOf" || p in m.def && JSON.stringify(c[p]) === JSON.stringify(m.def[p]) && delete c[p];
    }
    e.override({
      zodSchema: a,
      jsonSchema: c,
      path: l.path ?? []
    });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (const a of [...e.seen.entries()].reverse()) n(a[0]);
    if (e.target !== "openapi-3.0") for (const a of e.seen.entries()) dd(a[1].def ?? a[1].schema);
    for (const a of e.deferred) a();
    if (e.intersections.length) {
      const a = /* @__PURE__ */ new Map();
      for (const l of e.seen.values()) for (const c of [l.schema, l.def]) {
        const u = c?.allOf;
        if (!Array.isArray(u)) continue;
        const f = a.get(u);
        f ? f.push(c) : a.set(u, [c]);
      }
      for (const l of e.intersections) for (const c of a.get(l) ?? []) eb(c);
    }
  }
  const i = {};
  if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const a = e.external.registry.get(t)?.id;
    if (!a) throw new Error("Schema is missing an `id` property");
    i.$id = e.external.uri(a);
  }
  Ri(i, r.defId ? r.schema : r.def ?? r.schema);
  const s = e.metadataRegistry.get(t)?.id;
  s !== void 0 && i.id === s && delete i.id;
  const o = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external) for (const a of e.seen.entries()) {
    const l = a[1];
    l.def && l.defId && (l.def.id === l.defId && delete l.def.id, pn(o, l.defId, l.def));
  }
  e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(o).length > 0 && (e.target === "draft-2020-12" ? i.$defs = o : i.definitions = o);
  try {
    const a = JSON.parse(JSON.stringify(i));
    return Object.defineProperty(a, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: Us(t, "input", e.processors),
          output: Us(t, "output", e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), a;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function xt(e, t) {
  const r = t ?? { seen: /* @__PURE__ */ new Set() };
  if (r.seen.has(e)) return !1;
  r.seen.add(e);
  const n = e._zod.def;
  if (n.type === "transform") return !0;
  if (n.type === "array") return xt(n.element, r);
  if (n.type === "set") return xt(n.valueType, r);
  if (n.type === "lazy") return xt(n.getter(), r);
  if (n.type === "promise" || n.type === "optional" || n.type === "nonoptional" || n.type === "nullable" || n.type === "readonly" || n.type === "default" || n.type === "prefault" || n.type === "catch") return xt(n.innerType, r);
  if (n.type === "intersection") return xt(n.left, r) || xt(n.right, r);
  if (n.type === "record" || n.type === "map") return xt(n.keyType, r) || xt(n.valueType, r);
  if (n.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : xt(n.in, r) || xt(n.out, r);
  if (n.type === "object") {
    for (const i in n.shape) if (xt(n.shape[i], r)) return !0;
    return !1;
  }
  if (n.type === "union") {
    for (const i of n.options) if (xt(i, r)) return !0;
    return !1;
  }
  if (n.type === "tuple") {
    for (const i of n.items) if (xt(i, r)) return !0;
    return !!(n.rest && xt(n.rest, r));
  }
  return !1;
}
var tb = (e, t = {}) => (r) => {
  const n = ud({
    ...r,
    processors: t
  });
  return lt(e, n), fd(n, e), pd(n, e);
}, Us = (e, t, r = {}) => (n) => {
  const { libraryOptions: i, target: s } = n ?? {}, o = ud({
    ...i ?? {},
    target: s,
    io: t,
    processors: r
  });
  return lt(e, o), fd(o, e), pd(o, e);
}, ti = (e, t, r) => {
  (e[t] === void 0 || r > e[t]) && (e[t] = r);
}, ri = (e, t, r) => {
  (e[t] === void 0 || r < e[t]) && (e[t] = r);
}, su = (e, t) => {
  ti(e, "minimum", t), ri(e, "maximum", t);
}, vd = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, md = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, gd = (e, t) => {
  e.mime = e.mime ? e.mime.filter((r) => t.includes(r)) : [...t];
}, wd = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, ou = (e, t) => ti(e, "minimum", t.minimum), au = (e, t) => ri(e, "maximum", t.maximum), lu = (e) => (t, r) => {
  wd(t, r.format);
  const [n, i] = e[r.format];
  ti(t, "minimum", n), ri(t, "maximum", i);
}, rb = {
  greater_than: (e, t) => ti(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => ri(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => vd(e, t.value),
  number_format: lu(Ff),
  bigint_format: lu(_m),
  min_length: ou,
  max_length: au,
  length_equals: (e, t) => su(e, t.length),
  min_size: ou,
  max_size: au,
  size_equals: (e, t) => su(e, t.size),
  string_format: (e, t) => {
    wd(e, t.format), t.pattern && md(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => gd(e, t.mime)
};
function lr(e) {
  const t = {}, r = e._zod.def, n = e._zod.traits.has("$ZodCheck") ? [e, ...r.checks ?? []] : r.checks ?? [];
  for (const s of n) rb[s._zod.def.check]?.(t, s._zod.def);
  const i = e._zod.bag;
  i.minimum !== void 0 && ti(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && ti(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && ri(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && ri(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && vd(t, i.multipleOf), i.format !== void 0 && (t.format ?? (t.format = i.format), i.format.includes("int") && (t.isInt = !0)), i.mime && gd(t, i.mime);
  for (const s of i.patterns ?? []) md(t, s);
  return t;
}
var nb = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
}, ib = /* @__PURE__ */ new Map([[ed, bg], [Hl, yg]]), _d = (e) => ib.get(e) ?? e, sb = (e, t, r, n) => {
  const i = r;
  i.type = "string";
  const { minimum: s, maximum: o, format: a, patterns: l, contentEncoding: c, laxFormat: u } = lr(e);
  if (typeof s == "number" && (i.minLength = s), typeof o == "number" && (i.maxLength = o), a && (i.format = nb[a] ?? a, i.format === "" && delete i.format, (a === "time" || u) && delete i.format), c && (i.contentEncoding = c), l && l.size > 0) {
    const f = [...l].map(_d);
    f.length === 1 ? i.pattern = f[0].source : f.length > 1 && (i.allOf = [...f.map((h) => ({
      ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
      pattern: h.source
    }))]);
  }
}, ob = (e, t, r, n) => {
  const i = r, { minimum: s, maximum: o, multipleOf: a, exclusiveMaximum: l, exclusiveMinimum: c, isInt: u } = lr(e);
  i.type = u ? "integer" : "number";
  const f = typeof c == "number" && c >= (s ?? Number.NEGATIVE_INFINITY), h = typeof l == "number" && l <= (o ?? Number.POSITIVE_INFINITY), m = t.target === "draft-04" || t.target === "openapi-3.0";
  if (f ? m ? (i.minimum = c, i.exclusiveMinimum = !0) : i.exclusiveMinimum = c : typeof s == "number" && (i.minimum = s), h ? m ? (i.maximum = l, i.exclusiveMaximum = !0) : i.exclusiveMaximum = l : typeof o == "number" && (i.maximum = o), a) {
    const p = /* @__PURE__ */ new Set();
    for (const _ of a) Number.isFinite(_) && _ !== 0 ? p.add(Math.abs(_)) : dn(e, t, i, n, `A multipleOf divisor of ${_} cannot be represented in JSON Schema`);
    const [v, ...g] = p;
    v !== void 0 && (i.multipleOf = v), g.length && (i.allOf = [...i.allOf ?? [], ...g.map((_) => ({ multipleOf: _ }))]);
  }
}, ab = (e, t, r, n) => {
  r.type = "boolean";
}, lb = (e, t, r, n) => {
  r.not = {};
}, cb = (e, t, r, n) => {
}, ub = (e, t, r, n) => {
  const i = e._zod.def, s = Da(i.entries);
  if (s.length === 0) {
    r.not = {};
    return;
  }
  s.every((o) => typeof o == "number") && (r.type = "number"), s.every((o) => typeof o == "string") && (r.type = "string"), r.enum = s;
}, fb = (e, t, r, n) => {
  const i = e._zod.def;
  if (i.values.length === 0) {
    r.not = {};
    return;
  }
  const s = [];
  for (const o of i.values) if (o === void 0) {
    if (dn(e, t, r, n, "Literal `undefined` cannot be represented in JSON Schema")) return;
  } else if (typeof o == "bigint") {
    if (dn(e, t, r, n, "BigInt literals cannot be represented in JSON Schema")) return;
    s.push(Number(o));
  } else s.push(o);
  if (s.length !== 0)
    if (s.length === 1) {
      const o = s[0];
      r.type = o === null ? "null" : typeof o, t.target === "draft-04" || t.target === "openapi-3.0" ? r.enum = [o] : r.const = o;
    } else
      s.every((o) => typeof o == "number") && (r.type = "number"), s.every((o) => typeof o == "string") && (r.type = "string"), s.every((o) => typeof o == "boolean") && (r.type = "boolean"), s.every((o) => o === null) && (r.type = "null"), r.enum = s;
}, db = (e, t, r, n) => {
  dn(e, t, r, n, "Custom types cannot be represented in JSON Schema");
}, hb = (e, t, r, n) => {
  dn(e, t, r, n, "Transforms cannot be represented in JSON Schema");
}, pb = (e, t, r, n) => {
  const i = r, s = e._zod.def, { minimum: o, maximum: a } = lr(e);
  typeof o == "number" && (i.minItems = o), typeof a == "number" && (i.maxItems = a), i.type = "array", i.items = lt(s.element, t, {
    ...n,
    path: [...n.path, "items"]
  });
};
function Ws(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? Ws(t.out) : t.type === "catch" ? Ws(t.innerType) : e._zod.optin;
}
var vb = (e, t, r, n) => {
  const i = r, s = e._zod.def, o = s.shape;
  if (Object.getOwnPropertySymbols(o).length && dn(e, t, i, n, "Symbol keys cannot be represented in JSON Schema")) return;
  i.type = "object", i.properties = {};
  for (const l in o) pn(i.properties, l, lt(o[l], t, {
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
    (t.io === "input" ? Ws(c) === void 0 : c._zod.optout === void 0) && a.push(l);
  }
  a.length > 0 && (i.required = a), s.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : s.catchall ? s.catchall && (i.additionalProperties = lt(s.catchall, t, {
    ...n,
    path: [...n.path, "additionalProperties"]
  })) : t.io === "output" && (i.additionalProperties = !1);
}, mb = (e, t, r, n) => {
  const i = e._zod.def, s = i.inclusive === !1, o = i.options.map((a, l) => lt(a, t, {
    ...n,
    path: [
      ...n.path,
      s ? "oneOf" : "anyOf",
      l
    ]
  }));
  s ? r.oneOf = o : r.anyOf = o;
}, gb = (e, t, r, n) => {
  const i = e._zod.def, s = lt(i.left, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      0
    ]
  }), o = lt(i.right, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      1
    ]
  }), a = (c) => "allOf" in c && Object.keys(c).length === 1, l = [...a(s) ? s.allOf : [s], ...a(o) ? o.allOf : [o]];
  r.allOf = l, t.intersections.push(l);
};
function Ba(e, t, r) {
  if (t.$ref) {
    if (r.has(t)) return t;
    r.add(t);
    const p = e.get(t)?.def;
    if (!p) return t;
    const v = Ba(e, p, r);
    return v === p ? t : v;
  }
  for (const p of ["anyOf", "oneOf"]) {
    const v = t[p];
    if (!Array.isArray(v)) continue;
    const g = v.map((_) => Ba(e, _, r));
    g.some((_, y) => _ !== v[y]) && (t = {
      ...t,
      [p]: g
    });
  }
  const n = Array.isArray(t.type) ? t.type : [t.type], i = !n.includes("string") && n.some((p) => p === "number" || p === "integer"), s = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!i && !s?.some((p) => typeof p == "number")) return t;
  const { minimum: o, maximum: a, exclusiveMinimum: l, exclusiveMaximum: c, multipleOf: u, format: f, id: h, ...m } = t;
  return m.enum ? m.enum = m.enum.map((p) => typeof p == "number" ? String(p) : p) : typeof m.const == "number" && (m.const = String(m.const)), i && (m.type = "string", s || (m.pattern = (n.includes("number") ? Dl : Og).source)), m;
}
var Ua = /* @__PURE__ */ new WeakMap();
function wb(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
  const r = /* @__PURE__ */ new Map();
  for (const n of Ua.get(e) ?? []) {
    const i = e.seen.get(n), s = (i?.def ?? i?.schema)?.propertyNames;
    if (!s || s === !0 || r.has(s)) continue;
    const o = Ba(t, s, /* @__PURE__ */ new Set());
    o !== s && r.set(s, o);
  }
  if (r.size)
    for (const n of e.seen.values()) for (const i of [n.schema, n.def]) {
      const s = i && r.get(i.propertyNames);
      s && (i.propertyNames = s);
    }
}
var _b = (e, t, r, n) => {
  const i = r, s = e._zod.def;
  i.type = "object";
  const o = s.keyType, a = lr(o).patterns;
  if (s.mode === "loose" && a && a.size > 0) {
    const u = lt(s.valueType, t, {
      ...n,
      path: [
        ...n.path,
        "patternProperties",
        "*"
      ]
    });
    i.patternProperties = {};
    for (const f of a) pn(i.patternProperties, _d(f).source, u);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      i.propertyNames = lt(s.keyType, t, {
        ...n,
        path: [...n.path, "propertyNames"]
      });
      let u = Ua.get(t);
      u || (u = [], Ua.set(t, u), t.deferred.push(() => wb(t))), u.push(e);
    }
    i.additionalProperties = lt(s.valueType, t, {
      ...n,
      path: [...n.path, "additionalProperties"]
    });
  }
  const l = o._zod.values, c = t.io === "input" && Ws(s.valueType) !== void 0;
  if (l && !s.partial && !c) {
    const u = [...l].filter((f) => typeof f == "string" || typeof f == "number");
    u.length > 0 && (i.required = u.map(String));
  }
}, bb = (e, t, r, n) => {
  const i = e._zod.def, s = lt(i.innerType, t, n), o = t.seen.get(e);
  t.target === "openapi-3.0" ? (o.ref = i.innerType, r.nullable = !0) : r.anyOf = [s, { type: "null" }];
}, yb = (e, t, r, n) => {
  const i = e._zod.def;
  lt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, Fl = /* @__PURE__ */ Symbol();
function bd(e, t, r, n, i) {
  let s = !1;
  const o = JSON.stringify(e, (a, l) => typeof l != "bigint" ? l : (s = !0, null));
  return s ? (dn(t, r, n, i, "BigInt defaults cannot be represented in JSON Schema"), Fl) : JSON.parse(o);
}
var kb = (e, t, r, n) => {
  const i = e._zod.def;
  lt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  const o = bd(i.defaultValue, e, t, r, n);
  o !== Fl && (r.default = o);
}, Sb = (e, t, r, n) => {
  const i = e._zod.def;
  lt(i.innerType, t, n);
  const s = t.seen.get(e);
  if (s.ref = i.innerType, t.io !== "input") return;
  const o = bd(i.defaultValue, e, t, r, n);
  o !== Fl && (r._prefault = o);
}, xb = (e, t, r, n) => {
  const i = e._zod.def;
  lt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  let o;
  try {
    o = i.catchValue(void 0);
  } catch {
    dn(e, t, r, n, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  r.default = o;
}, Ab = (e, t, r, n) => {
  const i = e._zod.def, s = i.in._zod.traits.has("$ZodTransform"), o = t.io === "input" ? s ? i.out : i.in : i.out;
  lt(o, t, n);
  const a = t.seen.get(e);
  a.ref = o;
}, Eb = (e, t, r, n) => {
  const i = e._zod.def;
  lt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType, r.readOnly = !0;
}, yd = (e, t, r, n) => {
  const i = e._zod.def;
  lt(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, cu = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function gs(e, t, r) {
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
var Tb = (e, t) => {
  jm.init(e, t), e.name = "ZodError";
  const r = Object.getPrototypeOf(e);
  cu.has(r) || (cu.add(r), gs(r, "format", (n) => (i) => Um(n, i)), gs(r, "flatten", (n) => (i) => Bm(n, i)), gs(r, "addIssue", (n) => (i) => {
    n.issues.push(i), n.message = JSON.stringify(n.issues, La, 2);
  }), gs(r, "addIssues", (n) => (i) => {
    n.issues.push(...i), n.message = JSON.stringify(n.issues, La, 2);
  }), Object.defineProperty(r, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, Kt = /* @__PURE__ */ N("ZodError", Tb, void 0, { Parent: Error }), Ib = /* @__PURE__ */ Nl(Kt), Ob = /* @__PURE__ */ zl(Kt), Pb = /* @__PURE__ */ $l(Kt), Mb = /* @__PURE__ */ Cl(Kt), Nb = /* @__PURE__ */ Ym(Kt), zb = /* @__PURE__ */ Km(Kt), $b = /* @__PURE__ */ Xm(Kt), Cb = /* @__PURE__ */ Qm(Kt), Db = /* @__PURE__ */ eg(Kt), Lb = /* @__PURE__ */ tg(Kt), Rb = /* @__PURE__ */ rg(Kt), Hb = /* @__PURE__ */ ng(Kt);
function Fb() {
  fr.localeError || Ar(i_());
}
function po() {
  fr.memoizer || Ar({ memoizer: t_() });
}
var We = /* @__PURE__ */ N("ZodType", (e, t) => (Fb(), Ue.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    const t = this.def;
    return this.clone(Ht(t, { checks: [...t.checks ?? [], ...e.map((r) => typeof r == "function" ? { _zod: {
      check: r,
      def: { check: "custom" },
      onattach: []
    } } : r)] }), { parent: !0 });
  },
  with(...e) {
    return this.check(...e);
  },
  clone(e, t) {
    return vn(this, e, t);
  },
  brand() {
    return this;
  },
  register(e, t) {
    return e.add(this, t), this;
  },
  refine(e, t) {
    return this.check(Ly(e, t));
  },
  superRefine(e, t) {
    return this.check(Ry(e, t));
  },
  overwrite(e) {
    return this.check(/* @__PURE__ */ li(e));
  },
  optional() {
    return du(this);
  },
  exactOptional() {
    return xy(this);
  },
  nullable() {
    return hu(this);
  },
  nullish() {
    return du(hu(this));
  },
  nonoptional(e) {
    return Py(this, e);
  },
  array() {
    return Wt(this);
  },
  or(e) {
    return wy([this, e]);
  },
  and(e) {
    return by(this, e);
  },
  transform(e) {
    return pu(this, Sy(e));
  },
  default(e) {
    return Ty(this, e);
  },
  prefault(e) {
    return Oy(this, e);
  },
  catch(e) {
    return Ny(this, e);
  },
  pipe(e) {
    return pu(this, e);
  },
  readonly() {
    return Cy(this);
  },
  describe(e) {
    const t = this.clone();
    return Oi.add(t, { description: e }), t;
  },
  meta(...e) {
    if (e.length === 0) return Oi.get(this);
    const t = this.clone();
    return Oi.add(t, e[0]), t;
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
    return Zf(this, "~standard", {
      ...Yf(this),
      jsonSchema: {
        input: Us(this, "input"),
        output: Us(this, "output")
      }
    });
  },
  set "~standard"(e) {
    fn(this, "~standard", e);
  },
  parse: function e(t, r) {
    return Ib(this, t, r, { callee: e });
  },
  parseAsync: async function e(t, r) {
    return await Ob(this, t, r, { callee: e });
  },
  safeParse(e, t) {
    return Pb(this, e, t);
  },
  async safeParseAsync(e, t) {
    return Mb(this, e, t);
  },
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(e) {
    fn(this, "spa", e);
  },
  validate(e, t) {
    return qm(this, e, t);
  },
  validateAsync(e, t) {
    return Jm(this, e, t);
  },
  encode: function e(t, r) {
    return Nb(this, t, r, { callee: e });
  },
  decode: function e(t, r) {
    return zb(this, t, r, { callee: e });
  },
  encodeAsync: async function e(t, r) {
    return await $b(this, t, r, { callee: e });
  },
  decodeAsync: async function e(t, r) {
    return await Cb(this, t, r, { callee: e });
  },
  safeEncode(e, t) {
    return Db(this, e, t);
  },
  safeDecode(e, t) {
    return Lb(this, e, t);
  },
  async safeEncodeAsync(e, t) {
    return Rb(this, e, t);
  },
  async safeDecodeAsync(e, t) {
    return Hb(this, e, t);
  },
  toJSONSchema(e) {
    return tb(this, {})(e);
  },
  get description() {
    return Oi.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
}), kd = /* @__PURE__ */ N("_ZodString", (e, t) => {
  Rl.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => sb(e, r, n, i);
}, /* @__PURE__ */ Bf({
  format: (e) => lr(e).format ?? null,
  minLength: (e) => lr(e).minimum ?? null,
  maxLength: (e) => lr(e).maximum ?? null
}, {
  regex(...e) {
    return this.check(/* @__PURE__ */ H_(...e));
  },
  includes(...e) {
    return this.check(/* @__PURE__ */ Z_(...e));
  },
  startsWith(...e) {
    return this.check(/* @__PURE__ */ B_(...e));
  },
  endsWith(...e) {
    return this.check(/* @__PURE__ */ U_(...e));
  },
  min(...e) {
    return this.check(/* @__PURE__ */ Bs(...e));
  },
  max(...e) {
    return this.check(/* @__PURE__ */ ld(...e));
  },
  length(...e) {
    return this.check(/* @__PURE__ */ cd(...e));
  },
  nonempty(...e) {
    return this.check(/* @__PURE__ */ Bs(1, ...e));
  },
  lowercase(e) {
    return this.check(/* @__PURE__ */ F_(e));
  },
  uppercase(e) {
    return this.check(/* @__PURE__ */ j_(e));
  },
  trim() {
    return this.check(/* @__PURE__ */ G_());
  },
  normalize(...e) {
    return this.check(/* @__PURE__ */ W_(...e));
  },
  toLowerCase() {
    return this.check(/* @__PURE__ */ q_());
  },
  toUpperCase() {
    return this.check(/* @__PURE__ */ V_());
  },
  slugify() {
    return this.check(/* @__PURE__ */ J_());
  }
})), jb = /* @__PURE__ */ N("ZodString", (e, t) => {
  Rl.init(e, t), kd.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ l_(Gb, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ p_(Vb, e));
  },
  jwt(e) {
    return this.check(/* @__PURE__ */ O_(cy, e));
  },
  emoji(e) {
    return this.check(/* @__PURE__ */ v_(Jb, e));
  },
  guid(e) {
    return this.check(/* @__PURE__ */ c_(qb, e));
  },
  uuid(e) {
    return this.check(/* @__PURE__ */ u_(ws, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ f_(ws, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ d_(ws, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ h_(ws, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ m_(Yb, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ g_(Kb, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ w_(Xb, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ __(Qb, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ E_(oy, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ T_(ay, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ b_(ey, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ y_(ty, e));
  },
  ipv4(e) {
    return this.check(/* @__PURE__ */ k_(ry, e));
  },
  ipv6(e) {
    return this.check(/* @__PURE__ */ S_(ny, e));
  },
  cidrv4(e) {
    return this.check(/* @__PURE__ */ x_(iy, e));
  },
  cidrv6(e) {
    return this.check(/* @__PURE__ */ A_(sy, e));
  },
  e164(e) {
    return this.check(/* @__PURE__ */ I_(ly, e));
  },
  datetime(e) {
    return this.check(/* @__PURE__ */ P_(Zb, e));
  },
  date(e) {
    return this.check(/* @__PURE__ */ M_(Bb, e));
  },
  time(e) {
    return this.check(/* @__PURE__ */ N_(Ub, e));
  },
  duration(e) {
    return this.check(/* @__PURE__ */ z_(Wb, e));
  }
});
function be(e) {
  return /* @__PURE__ */ a_(jb, e);
}
var Ge = /* @__PURE__ */ N("ZodStringFormat", (e, t) => {
  Fe.init(e, t), kd.init(e, t);
}), Zb = /* @__PURE__ */ N("ZodISODateTime", (e, t) => {
  uw.init(e, t), Ge.init(e, t);
}), Bb = /* @__PURE__ */ N("ZodISODate", (e, t) => {
  fw.init(e, t), Ge.init(e, t);
}), Ub = /* @__PURE__ */ N("ZodISOTime", (e, t) => {
  dw.init(e, t), Ge.init(e, t);
}), Wb = /* @__PURE__ */ N("ZodISODuration", (e, t) => {
  hw.init(e, t), Ge.init(e, t);
}), Gb = /* @__PURE__ */ N("ZodEmail", (e, t) => {
  Yg.init(e, t), Ge.init(e, t);
}), qb = /* @__PURE__ */ N("ZodGUID", (e, t) => {
  Vg.init(e, t), Ge.init(e, t);
}), ws = /* @__PURE__ */ N("ZodUUID", (e, t) => {
  Jg.init(e, t), Ge.init(e, t);
}), Vb = /* @__PURE__ */ N("ZodURL", (e, t) => {
  rw.init(e, t), Ge.init(e, t);
}), Jb = /* @__PURE__ */ N("ZodEmoji", (e, t) => {
  nw.init(e, t), Ge.init(e, t);
}), Yb = /* @__PURE__ */ N("ZodNanoID", (e, t) => {
  iw.init(e, t), Ge.init(e, t);
}), Kb = /* @__PURE__ */ N("ZodCUID", (e, t) => {
  sw.init(e, t), Ge.init(e, t);
}), Xb = /* @__PURE__ */ N("ZodCUID2", (e, t) => {
  ow.init(e, t), Ge.init(e, t);
}), Qb = /* @__PURE__ */ N("ZodULID", (e, t) => {
  aw.init(e, t), Ge.init(e, t);
}), ey = /* @__PURE__ */ N("ZodXID", (e, t) => {
  lw.init(e, t), Ge.init(e, t);
}), ty = /* @__PURE__ */ N("ZodKSUID", (e, t) => {
  cw.init(e, t), Ge.init(e, t);
}), ry = /* @__PURE__ */ N("ZodIPv4", (e, t) => {
  pw.init(e, t), Ge.init(e, t);
}), ny = /* @__PURE__ */ N("ZodIPv6", (e, t) => {
  mw.init(e, t), Ge.init(e, t);
}), iy = /* @__PURE__ */ N("ZodCIDRv4", (e, t) => {
  gw.init(e, t), Ge.init(e, t);
}), sy = /* @__PURE__ */ N("ZodCIDRv6", (e, t) => {
  _w.init(e, t), Ge.init(e, t);
}), oy = /* @__PURE__ */ N("ZodBase64", (e, t) => {
  bw.init(e, t), Ge.init(e, t);
}), ay = /* @__PURE__ */ N("ZodBase64URL", (e, t) => {
  kw.init(e, t), Ge.init(e, t);
}), ly = /* @__PURE__ */ N("ZodE164", (e, t) => {
  Sw.init(e, t), Ge.init(e, t);
}), cy = /* @__PURE__ */ N("ZodJWT", (e, t) => {
  Aw.init(e, t), Ge.init(e, t);
}), Sd = /* @__PURE__ */ N("ZodNumber", (e, t) => {
  td.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => ob(e, r, n, i), e.isFinite = !0;
}, /* @__PURE__ */ Bf({
  minValue: (e) => {
    const { minimum: t, exclusiveMinimum: r } = lr(e);
    return Math.max(t ?? Number.NEGATIVE_INFINITY, r ?? Number.NEGATIVE_INFINITY);
  },
  maxValue: (e) => {
    const { maximum: t, exclusiveMaximum: r } = lr(e);
    return Math.min(t ?? Number.POSITIVE_INFINITY, r ?? Number.POSITIVE_INFINITY);
  },
  isInt: (e) => {
    const { isInt: t, multipleOf: r } = lr(e);
    return !!t || !!r?.some(Number.isSafeInteger);
  },
  format: (e) => lr(e).format ?? null
}, {
  gt(e, t) {
    return this.check(/* @__PURE__ */ eu(e, t));
  },
  gte(e, t) {
    return this.check(/* @__PURE__ */ la(e, t));
  },
  min(e, t) {
    return this.check(/* @__PURE__ */ la(e, t));
  },
  lt(e, t) {
    return this.check(/* @__PURE__ */ Qc(e, t));
  },
  lte(e, t) {
    return this.check(/* @__PURE__ */ aa(e, t));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ aa(e, t));
  },
  int(e) {
    return this.check(uu(e));
  },
  safe(e) {
    return this.check(uu(e));
  },
  positive(e) {
    return this.check(/* @__PURE__ */ eu(0, e));
  },
  nonnegative(e) {
    return this.check(/* @__PURE__ */ la(0, e));
  },
  negative(e) {
    return this.check(/* @__PURE__ */ Qc(0, e));
  },
  nonpositive(e) {
    return this.check(/* @__PURE__ */ aa(0, e));
  },
  multipleOf(e, t) {
    return this.check(/* @__PURE__ */ tu(e, t));
  },
  step(e, t) {
    return this.check(/* @__PURE__ */ tu(e, t));
  },
  finite() {
    return this;
  }
}));
function Yr(e) {
  return /* @__PURE__ */ $_(Sd, e);
}
var uy = /* @__PURE__ */ N("ZodNumberFormat", (e, t) => {
  Ew.init(e, t), Sd.init(e, t);
});
function uu(e) {
  return /* @__PURE__ */ C_(uy, e);
}
var fy = /* @__PURE__ */ N("ZodBoolean", (e, t) => {
  Tw.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => ab(e, r, n, i);
});
function gr(e) {
  return /* @__PURE__ */ D_(fy, e);
}
var dy = /* @__PURE__ */ N("ZodUnknown", (e, t) => {
  Iw.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => cb(e, r, n, i);
});
function Gs() {
  return /* @__PURE__ */ L_(dy);
}
var hy = /* @__PURE__ */ N("ZodNever", (e, t) => {
  Ow.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => lb(e, r, n, i);
});
function py(e) {
  return /* @__PURE__ */ R_(hy, e);
}
var vy = /* @__PURE__ */ N("ZodArray", (e, t) => {
  po(), Nw.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => pb(e, r, n, i), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ Bs(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ Bs(1, e));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ ld(e, t));
  },
  length(e, t) {
    return this.check(/* @__PURE__ */ cd(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function Wt(e, t) {
  return /* @__PURE__ */ Y_(vy, e, t);
}
var my = /* @__PURE__ */ N("ZodObject", (e, t) => {
  po(), Cw.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => vb(e, r, n, i), zm(e, "shape", (r) => r._zod.def.shape, !1);
}, {
  keyof() {
    return qs(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(Ht(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(Ht(this._zod.def, { catchall: Gs() }));
  },
  loose() {
    return this.clone(Ht(this._zod.def, { catchall: Gs() }));
  },
  strict() {
    return this.clone(Ht(this._zod.def, { catchall: py() }));
  },
  strip() {
    return this.clone(Ht(this._zod.def, { catchall: void 0 }));
  },
  extend(e) {
    return km(this, e);
  },
  safeExtend(e) {
    return Sm(this, e);
  },
  merge(e) {
    return xm(this, e);
  },
  pick(e) {
    return bm(this, e);
  },
  omit(e) {
    return ym(this, e);
  },
  partial(...e) {
    return Cc(xd, this, e[0]);
  },
  exactPartial(...e) {
    return Cc(Ad, this, e[0], "exactPartial");
  },
  required(...e) {
    return Am(Ed, this, e[0]);
  }
});
function pt(e, t) {
  const r = {
    type: "object",
    shape: e ?? {},
    ...re(t)
  };
  return new my(r);
}
var gy = /* @__PURE__ */ N("ZodUnion", (e, t) => {
  Dw.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => mb(e, r, n, i), e.options = t.options;
});
function wy(e, t) {
  return new gy({
    type: "union",
    options: e,
    ...re(t)
  });
}
var _y = /* @__PURE__ */ N("ZodIntersection", (e, t) => {
  Lw.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => gb(e, r, n, i);
});
function by(e, t) {
  return new _y({
    type: "intersection",
    left: e,
    right: t
  });
}
var fu = /* @__PURE__ */ N("ZodRecord", (e, t) => {
  po(), Rw.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => _b(e, r, n, i), e.keyType = t.keyType, e.valueType = t.valueType;
});
function vo(e, t, r) {
  return !t || !t._zod ? new fu({
    type: "record",
    keyType: be(),
    valueType: e,
    ...re(t)
  }) : new fu({
    type: "record",
    keyType: e,
    valueType: t,
    ...re(r)
  });
}
var Wa = /* @__PURE__ */ N("ZodEnum", (e, t) => {
  Hw.init(e, t), We.init(e, t), e._zod.processJSONSchema = (n, i, s) => ub(e, n, i, s), e.enum = t.entries, e.options = [...e._zod.values];
  const r = new Set(Object.keys(t.entries));
  e.extract = (n, i) => {
    const s = {};
    for (const o of n) if (r.has(o)) s[o] = t.entries[o];
    else throw new Error(`Key ${o} not found in enum`);
    return new Wa({
      ...t,
      checks: [],
      ...re(i),
      entries: s
    });
  }, e.exclude = (n, i) => {
    const s = { ...t.entries };
    for (const o of n) if (r.has(o)) delete s[o];
    else throw new Error(`Key ${o} not found in enum`);
    return new Wa({
      ...t,
      checks: [],
      ...re(i),
      entries: s
    });
  };
});
function qs(e, t) {
  const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
  return new Wa({
    type: "enum",
    entries: r,
    ...re(t)
  });
}
var yy = /* @__PURE__ */ N("ZodLiteral", (e, t) => {
  Fw.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => fb(e, r, n, i), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
    if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
    return t.values[0];
  } });
});
function Ga(e, t) {
  return new yy({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...re(t)
  });
}
var ky = /* @__PURE__ */ N("ZodTransform", (e, t) => {
  po(), jw.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => hb(e, r, n, i), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new Uf(e.constructor.name);
    r.addIssue = (s) => {
      if (typeof s == "string") r.issues.push(Yi(s, r.value, t));
      else {
        const o = s;
        o.fatal && (o.continue = !1), o.code ?? (o.code = "custom"), "input" in o || (o.input = r.value), o.inst ?? (o.inst = e), r.issues.push(Yi(o));
      }
    };
    const i = t.transform(r.value, r);
    return i instanceof Promise ? i.then((s) => (r.value = s, r)) : (r.value = i, r);
  };
});
function Sy(e) {
  return new ky({
    type: "transform",
    transform: e
  });
}
var xd = /* @__PURE__ */ N("ZodOptional", (e, t) => {
  id.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => yd(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function du(e) {
  return new xd({
    type: "optional",
    innerType: e
  });
}
var Ad = /* @__PURE__ */ N("ZodExactOptional", (e, t) => {
  Zw.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => yd(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function xy(e) {
  return new Ad({
    type: "optional",
    innerType: e
  });
}
var Ay = /* @__PURE__ */ N("ZodNullable", (e, t) => {
  Bw.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => bb(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function hu(e) {
  return new Ay({
    type: "nullable",
    innerType: e
  });
}
var Ey = /* @__PURE__ */ N("ZodDefault", (e, t) => {
  Uw.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => kb(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Ty(e, t) {
  return new Ey({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Rf(t);
    }
  });
}
var Iy = /* @__PURE__ */ N("ZodPrefault", (e, t) => {
  Ww.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => Sb(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Oy(e, t) {
  return new Iy({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Rf(t);
    }
  });
}
var Ed = /* @__PURE__ */ N("ZodNonOptional", (e, t) => {
  Gw.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => yb(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Py(e, t) {
  return new Ed({
    type: "nonoptional",
    innerType: e,
    ...re(t)
  });
}
var My = /* @__PURE__ */ N("ZodCatch", (e, t) => {
  qw.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => xb(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function Ny(e, t) {
  return new My({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : Cm(t)
  });
}
var zy = /* @__PURE__ */ N("ZodPipe", (e, t) => {
  Vw.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ab(e, r, n, i), e.in = t.in, e.out = t.out;
});
function pu(e, t) {
  return new zy({
    type: "pipe",
    in: e,
    out: t
  });
}
var $y = /* @__PURE__ */ N("ZodReadonly", (e, t) => {
  Jw.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => Eb(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Cy(e) {
  return new $y({
    type: "readonly",
    innerType: e
  });
}
var Dy = /* @__PURE__ */ N("ZodCustom", (e, t) => {
  Yw.init(e, t), We.init(e, t), e._zod.processJSONSchema = (r, n, i) => db(e, r, n, i);
});
function Ly(e, t = {}) {
  return /* @__PURE__ */ K_(Dy, e, t);
}
function Ry(e, t) {
  return /* @__PURE__ */ X_(e, t);
}
var Hy = [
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
], Fy = [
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
], jy = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
], Zy = [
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
function qa(e) {
  return Fy.find((t) => t.id === e) || null;
}
function Td(e) {
  if (!e || e.length > 1024 || e.startsWith("/") || e.endsWith("/") || /[\u0000-\u001f\u007f\\]/.test(e) || /^[A-Za-z]:/.test(e)) return !1;
  for (const t of e.split("/"))
    if (!t || t === "." || t === ".." || new TextEncoder().encode(t).length > 255) return !1;
  return !0;
}
var zr = be().refine((e) => Td(e), { message: "Path must be a safe relative package path." }).refine((e) => e.startsWith("app/"), { message: "Application paths must be under app/." }), Id = pt({
  html: zr.optional(),
  module: zr.optional(),
  worker: zr.optional(),
  variant: vo(be().min(1).max(64), pt({
    html: zr.optional(),
    module: zr.optional()
  })).optional()
}).refine((e) => !!(e.html || e.module || e.worker || e.variant && Object.keys(e.variant).length), { message: "Entry must define html, module, worker or at least one variant." }), By = pt({
  format: Ga("hmng"),
  formatVersion: Yr().int().min(1),
  id: be().regex(/^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/, "Invalid application id.").min(3).max(128),
  name: be().min(1).max(60),
  version: be().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, "Invalid semantic version."),
  description: be().max(200).optional(),
  author: be().max(80).optional(),
  license: be().max(40).optional(),
  homepage: be().url().optional(),
  icon: zr.optional(),
  category: qs(jy).optional(),
  createdAt: be().optional(),
  entry: Id,
  runtimes: Wt(be().min(1).max(48)).min(1),
  requiredRuntimes: Wt(be().min(1).max(48)).optional(),
  window: pt({
    width: Yr().int().min(160).max(8192).optional(),
    height: Yr().int().min(160).max(8192).optional(),
    minWidth: Yr().int().min(120).max(8192).optional(),
    minHeight: Yr().int().min(120).max(8192).optional(),
    resizable: gr().optional()
  }).optional(),
  permissions: Wt(qs(Hy)).default([]),
  network: pt({ allowedHosts: Wt(be().min(1).max(253)).max(64).optional() }).optional(),
  capabilities: pt({ wasm: pt({
    gc: gr().optional(),
    simd: gr().optional(),
    threads: gr().optional(),
    exceptions: gr().optional(),
    componentModel: gr().optional()
  }).optional() }).optional(),
  compatibility: pt({ minRuntime: be().optional() }).optional(),
  imports: vo(be().min(1).max(120), be().min(1).max(120)).optional(),
  dependencies: Wt(pt({
    name: be().min(1).max(120),
    version: be().max(60).optional(),
    shared: gr().optional(),
    bundled: gr().optional()
  })).optional(),
  source: pt({
    languages: Wt(be()).optional(),
    adapters: Wt(be()).optional()
  }).optional(),
  build: pt({
    compiler: be().optional(),
    compilerVersion: be().optional(),
    builtAt: be().optional()
  }).optional(),
  signature: pt({ path: zr.or(Ga("META-INF/signature.json")).optional() }).optional(),
  update: pt({
    feed: be().optional(),
    channel: be().optional()
  }).optional()
}).catchall(Gs()), Uy = pt({
  id: be().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/, "Invalid module id."),
  type: qs(Zy),
  path: zr,
  language: be().max(40).optional(),
  entry: gr().optional(),
  dependencies: Wt(be().min(1).max(120)).optional(),
  features: vo(be(), gr()).optional(),
  integrity: be().regex(/^sha256-[0-9a-f]{64}$/).optional()
}).catchall(Gs()), Wy = pt({
  path: zr,
  mediaType: be().min(1).max(120),
  size: Yr().int().min(0).optional()
}), Gy = pt({
  format: Yr().int().min(1),
  entry: Id,
  modules: Wt(Uy).default([]),
  assets: Wt(Wy).default([]),
  packages: Wt(be().min(1)).default([])
}), qy = pt({
  algorithm: Ga("sha256"),
  files: vo(be(), pt({
    size: Yr().int().min(0),
    sha256: be().regex(/^[0-9a-f]{64}$/)
  }))
});
function Vy(e) {
  const t = By.safeParse(e);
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
  return Ts(r.entry).length || n.push("entry: no entry path found."), r.icon && !r.icon.startsWith("app/") && n.push("icon: must be under app/."), r.signature?.path && !r.signature.path.startsWith("META-INF/") && n.push("signature.path: must be under META-INF/."), {
    ok: n.length === 0,
    manifest: n.length ? void 0 : r,
    errors: n
  };
}
function Ts(e) {
  const t = [];
  if (e.html && t.push(e.html), e.module && t.push(e.module), e.worker && t.push(e.worker), e.variant) for (const r of Object.values(e.variant))
    r.html && t.push(r.html), r.module && t.push(r.module);
  return Array.from(new Set(t));
}
function mo(e) {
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
function Jy(e) {
  const t = e.toLowerCase();
  if (/^(text\/|application\/(json|xml|javascript|x-javascript))/.test(t)) return !0;
  if (t.includes("/")) return t === "image/svg+xml";
  const r = mo(t);
  return /^(text\/|application\/(json|xml|javascript))/.test(r) || r === "image/svg+xml";
}
var Yy = new TextEncoder(), Ky = new TextDecoder("utf-8", { fatal: !1 });
function vu(e) {
  return Yy.encode(e);
}
function ar(e) {
  return Ky.decode(e);
}
function Xy(e) {
  let t = "";
  for (let r = 0; r < e.length; r++) t += e[r].toString(16).padStart(2, "0");
  return t;
}
function Ki(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode.apply(null, Array.from(e.subarray(n, n + 32768)));
  return btoa(t);
}
function Vs(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++) r[n] = t.charCodeAt(n);
  return r;
}
var LS = (() => {
  const e = /* @__PURE__ */ new Uint32Array(256);
  for (let t = 0; t < 256; t++) {
    let r = t;
    for (let n = 0; n < 8; n++) r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
    e[t] = r >>> 0;
  }
  return e;
})();
async function mu(e) {
  const t = globalThis.crypto?.subtle;
  if (!t) throw new B("HMNG_INTEGRITY", "SHA-256 is not available in this environment.");
  const r = new Uint8Array(e.byteLength);
  r.set(e);
  const n = await t.digest("SHA-256", r.buffer);
  return Xy(new Uint8Array(n));
}
function Qy(e, t = "path") {
  if (!Td(e)) throw new B("HMNG_UNSAFE_PATH", `Unsafe ${t}: "${e}".`);
}
function gu(e) {
  const t = [];
  for (const r of e.replace(/\\/g, "/").split("/"))
    if (!(!r || r === "."))
      if (r === "..") {
        if (!t.length) return "";
        t.pop();
      } else t.push(r);
  return t.join("/");
}
function Od(e, t) {
  if (t.startsWith("/")) return gu("app/" + t.replace(/^\/+/, ""));
  const r = e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "";
  return gu(r ? `${r}/${t}` : t);
}
function wu(e) {
  return String(e).replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
function e0(e, t) {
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
var Ft = Uint8Array, qn = Uint16Array, t0 = Int32Array, Pd = new Ft([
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
]), Md = new Ft([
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
]), r0 = new Ft([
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
]), Nd = function(e, t) {
  for (var r = new qn(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
  for (var i = new t0(r[30]), n = 1; n < 30; ++n) for (var s = r[n]; s < r[n + 1]; ++s) i[s] = s - r[n] << 5 | n;
  return {
    b: r,
    r: i
  };
}, zd = Nd(Pd, 2), $d = zd.b, n0 = zd.r;
$d[28] = 258, n0[258] = 28;
var Cd = Nd(Md, 0), i0 = Cd.b, RS = Cd.r, Va = new qn(32768);
for (var Le = 0; Le < 32768; ++Le) {
  var Gr = (Le & 43690) >> 1 | (Le & 21845) << 1;
  Gr = (Gr & 52428) >> 2 | (Gr & 13107) << 2, Gr = (Gr & 61680) >> 4 | (Gr & 3855) << 4, Va[Le] = ((Gr & 65280) >> 8 | (Gr & 255) << 8) >> 1;
}
var Hi = (function(e, t, r) {
  for (var n = e.length, i = 0, s = new qn(t); i < n; ++i) e[i] && ++s[e[i] - 1];
  var o = new qn(t);
  for (i = 1; i < t; ++i) o[i] = o[i - 1] + s[i - 1] << 1;
  var a;
  if (r) {
    a = new qn(1 << t);
    var l = 15 - t;
    for (i = 0; i < n; ++i) if (e[i])
      for (var c = i << 4 | e[i], u = t - e[i], f = o[e[i] - 1]++ << u, h = f | (1 << u) - 1; f <= h; ++f) a[Va[f] >> l] = c;
  } else
    for (a = new qn(n), i = 0; i < n; ++i) e[i] && (a[i] = Va[o[e[i] - 1]++] >> 15 - e[i]);
  return a;
}), ns = new Ft(288);
for (var Le = 0; Le < 144; ++Le) ns[Le] = 8;
for (var Le = 144; Le < 256; ++Le) ns[Le] = 9;
for (var Le = 256; Le < 280; ++Le) ns[Le] = 7;
for (var Le = 280; Le < 288; ++Le) ns[Le] = 8;
var Dd = new Ft(32);
for (var Le = 0; Le < 32; ++Le) Dd[Le] = 5;
var s0 = /* @__PURE__ */ Hi(ns, 9, 1), o0 = /* @__PURE__ */ Hi(Dd, 5, 1), ca = function(e) {
  for (var t = e[0], r = 1; r < e.length; ++r) e[r] > t && (t = e[r]);
  return t;
}, nr = function(e, t, r) {
  var n = t / 8 | 0;
  return (e[n] | e[n + 1] << 8) >> (t & 7) & r;
}, ua = function(e, t) {
  var r = t / 8 | 0;
  return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (t & 7);
}, a0 = function(e) {
  return (e + 7) / 8 | 0;
}, jl = function(e, t, r) {
  return (t == null || t < 0) && (t = 0), (r == null || r > e.length) && (r = e.length), new Ft(e.subarray(t, r));
}, l0 = [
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
], Lt = function(e, t, r) {
  var n = new Error(t || l0[e]);
  if (n.code = e, Error.captureStackTrace && Error.captureStackTrace(n, Lt), !r) throw n;
  return n;
}, c0 = function(e, t, r, n) {
  var i = e.length, s = n ? n.length : 0, o = i * 8, a = !r, l = t.i, c = a || l != 2, u = t.f || 0, f = t.p || 0, h = t.b || 0, m = t.l, p = t.d, v = t.m, g = t.n;
  if (!i || u && !m) return a ? new Ft(0) : r.subarray(0, t.b || 0);
  a && (r = new Ft(i * 3));
  var _ = function(Me) {
    var je = r.length;
    if (Me > je) {
      var ct = new Ft(Math.max(je * 2, Me));
      ct.set(r), r = ct;
    }
  };
  do {
    if (!m) {
      u = nr(e, f, 1);
      var y = nr(e, f + 1, 3);
      if (f += 3, y)
        if (y == 1) m = s0, p = o0, v = 9, g = 5;
        else if (y == 2) {
          var T = nr(e, f, 31) + 257, P = nr(e, f + 10, 15) + 4, L = T + nr(e, f + 5, 31) + 1;
          f += 14;
          for (var R = new Ft(L), j = new Ft(19), W = 0; W < P; ++W) j[r0[W]] = nr(e, f + W * 3, 7);
          f += P * 3;
          for (var ie = ca(j), le = (1 << ie) - 1, F = Hi(j, ie, 1), W = 0; W < L; ) {
            var de = F[nr(e, f, le)];
            f += de & 15;
            var b = de >> 4;
            if (b < 16) R[W++] = b;
            else {
              var se = 0, _e = 0;
              for (b == 16 ? (_e = 3 + nr(e, f, 3), f += 2, se = R[W - 1]) : b == 17 ? (_e = 3 + nr(e, f, 7), f += 3) : b == 18 && (_e = 11 + nr(e, f, 127), f += 7); _e--; ) R[W++] = se;
            }
          }
          var ee = R.subarray(0, T), ne = R.subarray(T);
          v = ca(ee), g = ca(ne), m = Hi(ee, v, 1), p = Hi(ne, g, 1);
        } else Lt(1);
      else {
        var b = a0(f) + 4, x = e[b - 4] | e[b - 3] << 8, k = b + x;
        if (k > i) {
          l && Lt(0);
          break;
        }
        c && _(h + x), r.set(e.subarray(b, Math.min(k, b + r.length - h)), h), t.b = h += x, t.p = f = k * 8, t.f = u;
        continue;
      }
      if (f > o) {
        l && Lt(0);
        break;
      }
    }
    c && _(h + 131072);
    for (var ce = (1 << v) - 1, ye = (1 << g) - 1, xe = f; ; xe = f) {
      var se = m[ua(e, f) & ce], Ae = se >> 4;
      if (f += se & 15, f > o) {
        l && Lt(0);
        break;
      }
      if (se || Lt(2), Ae < 256) r[h++] = Ae;
      else if (Ae == 256) {
        xe = f, m = null;
        break;
      } else {
        var O = Ae - 254;
        if (Ae > 264) {
          var W = Ae - 257, G = Pd[W];
          O = nr(e, f, (1 << G) - 1) + $d[W], f += G;
        }
        var V = p[ua(e, f) & ye], Q = V >> 4;
        V || Lt(3), f += V & 15;
        var ne = i0[Q];
        if (Q > 3) {
          var G = Md[Q];
          ne += ua(e, f) & (1 << G) - 1, f += G;
        }
        if (f > o) {
          l && Lt(0);
          break;
        }
        c && _(h + 131072);
        var he = h + O;
        if (h < ne) {
          var Pe = s - ne, Je = Math.min(ne, he);
          for (Pe + h < 0 && Lt(3); h < Je; ++h) r[h] = n[Pe + h];
        }
        for (; h < he; ++h) r[h] = r[h - ne];
      }
    }
    t.l = m, t.p = xe, t.b = h, t.f = u, m && (u = 1, t.m = v, t.d = p, t.n = g);
  } while (!u && (c || h < r.length));
  return h != r.length && a ? jl(r, 0, h) : r.subarray(0, h);
}, u0 = /* @__PURE__ */ new Ft(0), br = function(e, t) {
  return e[t] | e[t + 1] << 8;
}, qt = function(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, Fi = function(e, t) {
  return qt(e, t) + qt(e, t + 4) * 4294967296;
};
function f0(e, t) {
  return c0(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var Ja = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), d0 = 0;
try {
  Ja.decode(u0, { stream: !0 }), d0 = 1;
} catch {
}
var h0 = function(e) {
  for (var t = "", r = 0; ; ) {
    var n = e[r++], i = (n > 127) + (n > 223) + (n > 239);
    if (r + i > e.length) return {
      s: t,
      r: jl(e, r - 1)
    };
    i ? i == 3 ? (n = ((n & 15) << 18 | (e[r++] & 63) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) - 65536, t += String.fromCharCode(55296 | n >> 10, 56320 | n & 1023)) : i & 1 ? t += String.fromCharCode((n & 31) << 6 | e[r++] & 63) : t += String.fromCharCode((n & 15) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) : t += String.fromCharCode(n);
  }
};
function _u(e, t) {
  if (t) {
    for (var r = "", n = 0; n < e.length; n += 16384) r += String.fromCharCode.apply(null, e.subarray(n, n + 16384));
    return r;
  } else {
    if (Ja) return Ja.decode(e);
    var i = h0(e), s = i.s, r = i.r;
    return r.length && Lt(8), s;
  }
}
var p0 = function(e, t) {
  return t + 30 + br(e, t + 26) + br(e, t + 28);
}, v0 = function(e, t, r) {
  return t ? _u(e) : r ? r(e) : _u(e, !0);
}, m0 = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
}, g0 = function(e, t, r) {
  var n = br(e, t + 28), i = br(e, t + 30), s = v0(e.subarray(t + 46, t + 46 + n), br(e, t + 8) & 2048, r), o = t + 46 + n, a = w0(e, o, i, qt(e, t + 20), qt(e, t + 24), qt(e, t + 42)), l = a[0], c = a[1], u = a[2];
  return [
    br(e, t + 10),
    m0(qt(e, t + 12)),
    l,
    c,
    s,
    o + i + br(e, t + 32),
    qt(e, t + 38),
    u
  ];
}, w0 = function(e, t, r, n, i, s) {
  var o = n == 4294967295, a = i == 4294967295, l = s == 4294967295, c = t + r;
  if (o + a + l) {
    for (; t + 4 < c; t += 4 + br(e, t + 2)) if (br(e, t) == 1) return [
      o ? Fi(e, t + 4 + 8 * a) : n,
      a ? Fi(e, t + 4) : i,
      l ? Fi(e, t + 4 + 8 * (a + o)) : s,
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
function _0(e, t) {
  for (var r = /* @__PURE__ */ Object.create(null), n = e.length, i = n - 22; qt(e, i) != 101010256; --i) (i < 0 || n - i > 65558) && Lt(13);
  var s = br(e, i + 8), o = qt(e, i + 16);
  if (qt(e, i - 20) == 117853008) {
    var a = Fi(e, i - 12);
    qt(e, a) == 101075792 && (s = qt(e, a + 32), o = Fi(e, a + 48));
  }
  if (!s) return r;
  for (var l = t && t.filter, c = t && t.filenameDecoder, u = 0; u < s; ++u) {
    var f = g0(e, o, c), h = f[0], m = f[1], p = f[2], v = f[3], g = f[4], _ = f[5], y = f[6], b = p0(e, f[7]);
    o = _, (o > n || b + p > n || h == 8 && v > p * 1032) && Lt(13), (!l || l({
      name: g,
      compression: h,
      mtime: m,
      attrs: y,
      size: p,
      originalSize: v
    })) && (h ? h == 8 ? r[g] = f0(e.subarray(b, b + p), { out: new Ft(v) }) : Lt(14, "unknown compression type " + h) : r[g] = jl(e, b, b + p));
  }
  return r;
}
var Zl = {
  maxEntries: 4096,
  maxFileSize: 134217728,
  maxTotalSize: 402653184,
  maxRatio: 200,
  maxPackageSize: 536870912,
  maxManifestSize: 2097152
}, b0 = 101010256, y0 = 33639248, k0 = 67324752;
function Ot(e, t) {
  return e.getUint16(t, !0);
}
function qr(e, t) {
  return e.getUint32(t, !0);
}
function S0(e, t = Zl) {
  if (!(e instanceof Uint8Array)) throw new B("HMNG_BAD_ZIP", "The package is not a byte buffer.");
  if (e.length < 22) throw new B("HMNG_BAD_ZIP", "The file is too small to be an HMNG package.");
  if (e.length > t.maxPackageSize) throw new B("HMNG_TOO_LARGE", `The package is ${(e.length / 1048576).toFixed(1)} MB; the limit is ${Math.round(t.maxPackageSize / 1048576)} MB.`);
  const r = new DataView(e.buffer, e.byteOffset, e.byteLength), n = Math.max(0, e.length - 65557);
  let i = -1;
  for (let _ = e.length - 22; _ >= n; _--) if (r.getUint32(_, !0) === b0) {
    const y = Ot(r, _ + 20);
    if (_ + 22 + y === e.length) {
      i = _;
      break;
    }
  }
  if (i < 0) throw new B("HMNG_BAD_ZIP", "The file is not a ZIP-compatible HMNG package.");
  const s = Ot(r, i + 4), o = Ot(r, i + 6), a = Ot(r, i + 8), l = Ot(r, i + 10), c = qr(r, i + 12), u = qr(r, i + 16);
  if (s !== 0 || o !== 0 || a !== l) throw new B("HMNG_BAD_ZIP", "Multi-disk archives are not supported.");
  if (l === 65535 || u === 4294967295 || c === 4294967295) throw new B("HMNG_BAD_ZIP", "ZIP64 archives are not supported. Rebuild the package without ZIP64.");
  if (l > t.maxEntries) throw new B("HMNG_TOO_LARGE", `The package has ${l} entries; the limit is ${t.maxEntries}.`);
  if (u + c > i) throw new B("HMNG_BAD_ZIP", "The ZIP central directory is outside the file.");
  const f = [], h = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set();
  let p = u, v = 0;
  const g = new TextDecoder("utf-8", { fatal: !0 });
  for (let _ = 0; _ < l; _++) {
    if (p + 46 > e.length || qr(r, p) !== y0) throw new B("HMNG_BAD_ZIP", "The ZIP central directory is damaged.");
    const y = Ot(r, p + 8), b = Ot(r, p + 10), x = qr(r, p + 16), k = qr(r, p + 20), T = qr(r, p + 24), P = Ot(r, p + 28), L = Ot(r, p + 30), R = Ot(r, p + 32), j = qr(r, p + 42);
    if (p + 46 + P + L + R > e.length) throw new B("HMNG_BAD_ZIP", "The ZIP central directory entry is truncated.");
    let W;
    try {
      W = g.decode(e.subarray(p + 46, p + 46 + P));
    } catch {
      throw new B("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (y & 1) throw new B("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${W}".`);
    if (b !== 0 && b !== 8) throw new B("HMNG_UNSUPPORTED_METHOD", `Unsupported compression method ${b} for "${W}".`);
    if (k === 4294967295 || T === 4294967295 || j === 4294967295) throw new B("HMNG_BAD_ZIP", "ZIP64 entries are not supported.");
    if (Qy(W, "archive entry path"), h.has(W)) throw new B("HMNG_DUPLICATE_ENTRY", `Duplicate archive entry: "${W}".`);
    const ie = W.toLowerCase();
    if (m.has(ie)) throw new B("HMNG_DUPLICATE_ENTRY", `Archive entries differ only by case: "${W}".`);
    if (h.add(W), m.add(ie), T > t.maxFileSize) throw new B("HMNG_TOO_LARGE", `Entry "${W}" is too large (${T} bytes).`);
    if (k > e.length) throw new B("HMNG_BAD_ZIP", `Entry "${W}" has an invalid compressed size.`);
    if (b !== 0 && T > 0) {
      const ee = T / Math.max(k, 1);
      if (ee > t.maxRatio) throw new B("HMNG_TOO_LARGE", `Entry "${W}" exceeds the maximum compression ratio (${Math.round(ee)}:1).`);
    }
    if (v += T, v > t.maxTotalSize) throw new B("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
    if (j + 30 > e.length || qr(r, j) !== k0) throw new B("HMNG_BAD_ZIP", `The local header for "${W}" is damaged.`);
    const le = Ot(r, j + 6), F = Ot(r, j + 8), de = Ot(r, j + 26), se = Ot(r, j + 28);
    if (le & 1) throw new B("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${W}".`);
    if (F !== b) throw new B("HMNG_BAD_ZIP", `Compression method mismatch for "${W}".`);
    if (j + 30 + de + se > e.length) throw new B("HMNG_BAD_ZIP", `The local header for "${W}" is truncated.`);
    let _e;
    try {
      _e = g.decode(e.subarray(j + 30, j + 30 + de));
    } catch {
      throw new B("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (_e !== W) throw new B("HMNG_BAD_ZIP", `Local and central entry names differ for "${W}".`);
    if (j + 30 + de + se + k > e.length) throw new B("HMNG_BAD_ZIP", `Entry "${W}" data extends past the end of the file.`);
    f.push({
      name: W,
      flags: y,
      method: b,
      crc32: x,
      compressedSize: k,
      uncompressedSize: T,
      localHeaderOffset: j
    }), p += 46 + P + L + R;
  }
  return {
    entries: f,
    totalUncompressed: v
  };
}
function x0(e, t, r = Zl) {
  let n;
  try {
    n = _0(e);
  } catch (s) {
    throw new B("HMNG_BAD_ZIP", `The package could not be decompressed: ${s instanceof Error ? s.message : String(s)}`);
  }
  if (Object.keys(n).length !== t.entries.length) throw new B("HMNG_BAD_ZIP", "The archive entry count changed while reading.");
  let i = 0;
  for (const s of t.entries) {
    const o = n[s.name];
    if (!(o instanceof Uint8Array)) throw new B("HMNG_BAD_ZIP", `Entry "${s.name}" is missing after extraction.`);
    if (o.byteLength !== s.uncompressedSize) throw new B("HMNG_BAD_ZIP", `Entry "${s.name}" has an unexpected size.`);
    if (i += o.byteLength, i > r.maxTotalSize) throw new B("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
  }
  return n;
}
var A0 = /^(mimetype|hmng\.json|integrity\.json|index\/.*|META-INF\/.*|app\/.*)$/;
function Js(e) {
  if (Array.isArray(e)) return e.map(Js);
  if (e && typeof e == "object") {
    const t = {};
    for (const r of Object.keys(e).sort()) {
      const n = e[r];
      n !== void 0 && (t[r] = Js(n));
    }
    return t;
  }
  return e;
}
function E0(e, t) {
  return JSON.stringify(Js(e)) === JSON.stringify(Js(t));
}
async function Dn(e, t = {}) {
  const r = {
    ...Zl,
    ...t.limits || {}
  }, n = S0(e, r), i = n.entries.map((F) => F.name);
  if (i[0] !== "mimetype") throw new B("HMNG_BAD_MIMETYPE", 'The first archive entry must be "mimetype".');
  if (n.entries[0].method !== 0) throw new B("HMNG_BAD_MIMETYPE", 'The "mimetype" entry must be stored without compression.');
  for (const F of i) if (!A0.test(F)) throw new B("HMNG_UNKNOWN_ENTRY", `Unknown top-level entry in package: "${F}".`);
  if (!i.includes("hmng.json")) throw new B("HMNG_MISSING_ENTRY", 'The package is missing "hmng.json".');
  if (!i.includes("index/modules.json")) throw new B("HMNG_MISSING_ENTRY", 'The package is missing "index/modules.json".');
  if (!i.includes("integrity.json")) throw new B("HMNG_MISSING_ENTRY", 'The package is missing "integrity.json".');
  const s = x0(e, n, r), o = s.mimetype;
  if (ar(o) !== "application/x-hummingos-package") throw new B("HMNG_BAD_MIMETYPE", 'The "mimetype" entry does not match the HMNG media type.');
  const a = s["hmng.json"];
  if (a.byteLength > r.maxManifestSize) throw new B("HMNG_TOO_LARGE", "The manifest is larger than the allowed limit.");
  let l;
  try {
    l = JSON.parse(ar(a));
  } catch (F) {
    throw new B("HMNG_MANIFEST_INVALID", `"hmng.json" is not valid JSON: ${F instanceof Error ? F.message : String(F)}`);
  }
  if (!l || typeof l != "object" || Array.isArray(l)) throw new B("HMNG_MANIFEST_INVALID", "The manifest must be a JSON object.");
  const c = Number(l.formatVersion);
  if (Number.isFinite(c) && c > 1) throw new B("HMNG_UNSUPPORTED_VERSION", `Unsupported HMNG format version ${c}. This runtime supports version 1.`);
  const u = Vy(l);
  if (!u.ok || !u.manifest) throw new B("HMNG_MANIFEST_INVALID", `The manifest is not valid: ${u.errors.join("; ")}`);
  const f = u.manifest;
  for (const F of Ts(f.entry)) if (!s[F]) throw new B("HMNG_MISSING_ENTRY", `The entry file is missing: "${F}".`);
  if (f.icon && !s[f.icon]) throw new B("HMNG_MISSING_ENTRY", `The icon file is missing: "${f.icon}".`);
  const h = s["index/modules.json"];
  let m;
  try {
    m = JSON.parse(ar(h));
  } catch (F) {
    throw new B("HMNG_INDEX_INVALID", `"index/modules.json" is not valid JSON: ${F instanceof Error ? F.message : String(F)}`);
  }
  const p = Gy.safeParse(m);
  if (!p.success) throw new B("HMNG_INDEX_INVALID", `The module index is not valid: ${p.error.issues.map((F) => F.message).join("; ")}`);
  const v = p.data;
  if (!E0(v.entry, f.entry)) throw new B("HMNG_INDEX_INVALID", "The module index entry does not match the manifest entry.");
  const g = /* @__PURE__ */ new Set();
  for (const F of v.modules) {
    if (g.has(F.id)) throw new B("HMNG_INDEX_INVALID", `Duplicate module id in the index: "${F.id}".`);
    if (g.add(F.id), !s[F.path]) throw new B("HMNG_INDEX_INVALID", `Index module file is missing: "${F.path}".`);
  }
  for (const F of v.assets) if (!s[F.path]) throw new B("HMNG_INDEX_INVALID", `Index asset file is missing: "${F.path}".`);
  const _ = new Set(Ts(v.entry));
  for (const F of Ts(f.entry)) if (!_.has(F)) throw new B("HMNG_INDEX_INVALID", `The index does not list the entry file "${F}".`);
  const y = new Set(v.packages);
  for (const F of Object.keys(f.imports || {})) if (!y.has(F)) throw new B("HMNG_INDEX_INVALID", `The index packages list must include "${F}".`);
  const b = s["integrity.json"];
  let x;
  try {
    x = JSON.parse(ar(b));
  } catch (F) {
    throw new B("HMNG_INTEGRITY", `"integrity.json" is not valid JSON: ${F instanceof Error ? F.message : String(F)}`);
  }
  const k = qy.safeParse(x);
  if (!k.success) throw new B("HMNG_INTEGRITY", "The integrity record is not valid.");
  const T = k.data, P = i.filter((F) => F !== "mimetype" && F !== "integrity.json" && !F.startsWith("META-INF/"));
  for (const F of P) {
    const de = T.files[F];
    if (!de) throw new B("HMNG_INTEGRITY", `No integrity record for "${F}".`);
    const se = s[F];
    if (de.size !== se.byteLength) throw new B("HMNG_INTEGRITY", `Size mismatch for "${F}".`);
    if (await mu(se) !== de.sha256) throw new B("HMNG_INTEGRITY", `Checksum mismatch for "${F}". The package is corrupted or was changed.`);
  }
  for (const F of Object.keys(T.files)) if (!P.includes(F)) throw new B("HMNG_INTEGRITY", `The integrity record lists an unexpected file "${F}".`);
  const L = await mu(b), R = [];
  let j = !1, W = null, ie, le;
  if (f.signature) {
    j = !0;
    const F = f.signature.path || "META-INF/signature.json", de = s[F];
    if (!de) throw new B("HMNG_SIGNATURE_INVALID", `The signature file "${F}" is missing.`);
    let se;
    try {
      se = JSON.parse(ar(de));
    } catch {
      throw new B("HMNG_SIGNATURE_INVALID", "The signature file is not valid JSON.");
    }
    if (se.algorithm !== "Ed25519") throw new B("HMNG_SIGNATURE_INVALID", `Unsupported signature algorithm "${String(se.algorithm)}".`);
    if (!se.publicKey || !se.signature) throw new B("HMNG_SIGNATURE_INVALID", "The signature record is incomplete.");
    if (ie = typeof se.publisher == "string" ? se.publisher : void 0, le = typeof se.keyId == "string" ? se.keyId : void 0, t.verifySignature !== !1) {
      const _e = globalThis.crypto?.subtle;
      let ee = null;
      try {
        if (!_e) throw new Error("WebCrypto is not available.");
        const ne = Vs(se.publicKey), ce = Vs(se.signature), ye = await _e.importKey("raw", ne, { name: "Ed25519" }, !1, ["verify"]);
        ee = await _e.verify("Ed25519", ye, ce, b);
      } catch (ne) {
        const ce = ne instanceof Error ? ne.message : String(ne);
        if (/not supported|unsupported|NotSupported|unrecognized|invalid algorithm|unknown/i.test(ce) || !_e)
          ee = null, R.push("Ed25519 signature verification is not supported by this browser. The package is signed but its publisher could not be verified here.");
        else throw new B("HMNG_SIGNATURE_INVALID", `The package signature is not valid: ${ce}`);
      }
      if (ee === !1) throw new B("HMNG_SIGNATURE_INVALID", "The package signature is not valid.");
      W = ee;
    }
  }
  return {
    manifest: f,
    files: s,
    moduleIndex: v,
    integrity: T,
    contentHash: L,
    signed: j,
    signatureValid: W,
    publisher: ie,
    keyId: le,
    warnings: R
  };
}
var Bl = [
  {
    id: "browser",
    name: "Browser",
    description: "Browse websites",
    icon: "./assets/apps/HummingWeb/img/icon.png",
    iconFallback: "./assets/apps/HummingWeb/img/baked-icon.png",
    mark: "◎",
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
], Ld = new Set(Bl.map((e) => e.id)), T0 = [
  "browser",
  "files",
  "console"
], I0 = [
  "browser",
  "files",
  "console",
  "settings"
], O0 = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
];
function P0(e) {
  return e.runtime === "builtin" && e.component ? e.id === "browser" ? "HummingWeb" : e.component.charAt(0).toUpperCase() + e.component.slice(1) : e.id.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app";
}
function Rd(e) {
  return e ? e.icon || e.iconFallback || `./assets/apps/${P0(e)}/img/icon.png` : "";
}
var M0 = "hummingos.custom-apps.v1", bu = "legacyCustomAppsMigratedV1", Hd = 524288, N0 = 4194304, z0 = 64;
function yu(e) {
  return O0.includes(e) ? e : "Utilities";
}
function ku(e, t) {
  const r = t[e];
  if (!r || r.byteLength > Hd) return "";
  const n = mo(e);
  return /^image\//i.test(n) ? `data:${n};base64,${Ki(r)}` : "";
}
function $0(e) {
  const t = {};
  let r = 0, n = 0;
  for (const [i, s] of Object.entries(e || {})) {
    if (typeof s != "string") continue;
    const o = String(i).replace(/\\/g, "/").replace(/^\.?\//, "");
    if (!(!o || o.includes("..") || o.startsWith("/") || /\0/.test(o)) && /\.(html?|css|js|mjs|json|txt|md|svg|png|jpe?g|webp|gif|ico|wasm)$/i.test(o)) {
      if (/\.(png|jpe?g|webp|gif|ico|wasm)$/i.test(o) && /^data:/i.test(s) ? r += Math.floor(s.length * 0.75) : r += s.length, ++n > z0) throw new Error("The app has too many files (maximum 64).");
      if (r > N0) throw new Error("The app files are larger than 4 MB. Use an HMNG package for larger apps.");
      t[o] = s;
    }
  }
  return t;
}
var C0 = class {
  registry;
  storage;
  constructor(e, t) {
    this.registry = e, this.storage = t;
  }
  async inspectHmng(e) {
    const t = await Dn(e), r = t.manifest, n = this.registry.find(r.id) || null, i = new Set(n?.source === "installed" ? n.grantedPermissions || [] : []), s = n ? r.permissions.filter((o) => !i.has(o)) : [];
    return {
      manifest: r,
      declaredPermissions: r.permissions,
      icon: r.icon ? ku(r.icon, t.files) : "",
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
      category: yu(e.category),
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
    if (!(e instanceof Uint8Array)) throw new B("HMNG_BAD_REQUEST", "The package data is missing.");
    if (!this.storage) throw new B("HMNG_INSTALL_FAILED", "Application storage is not available.");
    const r = await Dn(e), n = r.manifest;
    if (Ld.has(n.id)) throw new B("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const i = this.registry.find(n.id) || null;
    if (i && i.source === "builtin") throw new B("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const s = n.permissions, o = t.permissions ? s.filter((u) => t.permissions.includes(u)) : i?.grantedPermissions ? s.filter((u) => i.grantedPermissions.includes(u)) : s, a = n.icon ? ku(n.icon, r.files) : "", l = this.recordFromManifest(n, a, e.byteLength, o, i, r.signed && r.signatureValid === !0, r.publisher), c = {
      ...l,
      status: "installing"
    };
    i || await this.registry.saveInstalled(c);
    try {
      await this.storage.appWritePackage(n.id, e);
    } catch (u) {
      throw i || await this.registry.removeInstalled(n.id), new B("HMNG_INSTALL_FAILED", "The application package could not be saved: " + (u instanceof Error ? u.message : String(u)));
    }
    return await this.registry.saveInstalled(l), i && await this.storage.setSystemMetadata?.("appUpdated:" + n.id, Date.now()), l;
  }
  async installHtml(e, t = {}) {
    const r = String(e.name || "").trim().slice(0, 60);
    if (!r) throw new Error("Enter an app name first.");
    const n = $0(e.files || {});
    e.html && !n["index.html"] && (n["index.html"] = e.html);
    const i = e.entry && n[e.entry] ? e.entry : n["index.html"] ? "index.html" : Object.keys(n).find((h) => /\.html?$/i.test(h));
    if (!i || !n[i]) throw new Error("An HTML application needs an index.html file.");
    const s = e.id ? this.registry.find(e.id) : null, o = new Set(this.registry.getAll().map((h) => h.id)), a = e.id && /^(custom-[a-z0-9-]+|[a-z0-9][a-z0-9-]*(?:\.[a-z0-9][a-z0-9-]*)+)$/i.test(e.id) ? e.id : "custom-" + (r.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app");
    let l = a, c = 2;
    for (; !s && o.has(l); ) l = a + "-" + c++;
    const u = typeof e.icon == "string" && /^data:image\//i.test(e.icon) && e.icon.length < Hd ? e.icon : s?.icon || "", f = {
      id: l,
      name: r,
      description: String(e.description || "").trim().slice(0, 160) || "HTML application",
      icon: u,
      mark: r.charAt(0).toUpperCase() || "A",
      category: yu(e.category),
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
    return await this.registry.saveInstalled(f), f;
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
          const i = new Uint8Array(await n.arrayBuffer()), s = await Dn(i), o = (r.grantedPermissions || []).filter((l) => s.manifest.permissions.includes(l)), a = this.recordFromManifest(s.manifest, r.icon || "", i.byteLength, o, r, s.signed && s.signatureValid === !0, s.publisher);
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
    if (!this.storage?.storePut || await this.storage.getSystemMetadata?.(bu, !1) === !0) return 0;
    let e = 0;
    try {
      const t = localStorage.getItem(M0), r = t ? JSON.parse(t) : [];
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
    return await this.storage.setSystemMetadata?.(bu, !0), e;
  }
}, _s = "apps";
function Su(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.id == "string" && typeof t.name == "string" && (t.runtime === "html" || t.runtime === "hmng");
}
var D0 = class {
  storage;
  installed = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.installed = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(_s);
      this.installed = e.filter(Su).filter((t) => t.status !== "installing").sort((t, r) => t.name.localeCompare(r.name));
    } catch (e) {
      console.warn("[HummingOS] Installed application registry could not be read", e);
    }
    return this.installed;
  }
  getInstalled() {
    return this.installed.slice();
  }
  getAll() {
    return [...Bl, ...this.installed.filter((e) => !Ld.has(e.id))];
  }
  find(e) {
    return this.getAll().find((t) => t.id === e);
  }
  async saveInstalled(e) {
    if (!this.storage?.storePut) throw new Error("Application storage is not available.");
    await this.storage.storePut(_s, e);
    const t = this.installed.findIndex((r) => r.id === e.id);
    t >= 0 ? this.installed[t] = e : this.installed.push(e), this.installed.sort((r, n) => r.name.localeCompare(n.name));
  }
  async removeInstalled(e) {
    this.storage?.storeDelete && await this.storage.storeDelete(_s, e), this.installed = this.installed.filter((t) => t.id !== e);
  }
  async listIncomplete() {
    if (!this.storage?.storeGetAll) return [];
    try {
      return (await this.storage.storeGetAll(_s)).filter(Su).filter((e) => e.status === "installing");
    } catch {
      return [];
    }
  }
};
function L0(e) {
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
var ji = [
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
], R0 = {
  "blue-hour": "blue-abstract",
  "mountain-dusk": "cloudy-lake-mountains",
  pine: "foggy-forest",
  plum: "sunset",
  slate: "ocean-horizon"
}, H0 = [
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
], F0 = [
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
    icon: "◎"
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
], j0 = [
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
], Z0 = {
  settings: "Settings",
  files: "Files",
  calculator: "Calculator",
  about: "About",
  console: "Console"
};
function Ya() {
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
    taskbarShowClock: !0,
    taskbarShowSeconds: !1,
    taskbarIconSize: "normal",
    launcherShape: "square",
    accentColor: "#2f7fb8",
    fontScale: 100,
    zoomLevel: 100,
    clock24Hour: !1,
    showDesktopIcons: !0,
    animations: !0,
    virtualDiskGb: 10,
    userName: "",
    lockOnOpen: !0,
    autoLockMinutes: 0,
    activeAccountId: null,
    desktopIcons: null
  };
}
function B0(e) {
  const t = Ya();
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
    taskbarTransparency: Number.isFinite(n) ? Math.max(0, Math.min(80, n)) : t.taskbarTransparency,
    taskbarMode: e.taskbarMode === "floating" ? "floating" : "docked",
    taskbarLiquidGlass: e.taskbarLiquidGlass === !0,
    taskbarShowClock: e.taskbarShowClock !== !1,
    taskbarShowSeconds: e.taskbarShowSeconds === !0,
    taskbarIconSize: [
      "small",
      "normal",
      "large"
    ].includes(e.taskbarIconSize) ? e.taskbarIconSize : "normal",
    launcherShape: e.launcherShape === "rounded" ? "rounded" : "square",
    accentColor: typeof e.accentColor == "string" && /^#[0-9a-fA-F]{6}$/.test(e.accentColor) ? e.accentColor : t.accentColor,
    fontScale: [
      90,
      100,
      110,
      120
    ].includes(Number(e.fontScale)) ? Number(e.fontScale) : 100,
    zoomLevel: [
      80,
      90,
      100,
      110,
      125
    ].includes(Number(e.zoomLevel)) ? Number(e.zoomLevel) : 100,
    clock24Hour: e.clock24Hour === !0,
    showDesktopIcons: e.showDesktopIcons !== !1,
    animations: e.animations !== !1,
    virtualDiskGb: Number.isFinite(Number(e.virtualDiskGb)) && Number(e.virtualDiskGb) > 0 ? Math.min(1024, Math.round(Number(e.virtualDiskGb))) : 10,
    userName: typeof e.userName == "string" ? e.userName.trim().slice(0, 40) : "",
    lockOnOpen: e.lockOnOpen !== !1,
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
function Ul(e) {
  return ji.find((t) => t.id === e) || ji.find((t) => t.id === R0[e]) || ji[0];
}
function Fd(e) {
  return `./assets/wallpapers/${Ul(e).file}`;
}
function In(e) {
  return e && typeof e == "object" && "message" in e ? String(e.message || "Unknown error") : String(e);
}
function xu(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
var U0 = class {
  storage;
  onExit;
  bootLog;
  mode;
  version;
  registry;
  installer;
  accountService;
  #t = /* @__PURE__ */ q(!1);
  get ready() {
    return d(this.#t);
  }
  set ready(e) {
    E(this.#t, e, !0);
  }
  #r = /* @__PURE__ */ q(He(Ya()));
  get prefs() {
    return d(this.#r);
  }
  set prefs(e) {
    E(this.#r, e, !0);
  }
  #e = /* @__PURE__ */ q(He(Bl.slice()));
  get apps() {
    return d(this.#e);
  }
  set apps(e) {
    E(this.#e, e, !0);
  }
  #o = /* @__PURE__ */ q(He([]));
  get accounts() {
    return d(this.#o);
  }
  set accounts(e) {
    E(this.#o, e, !0);
  }
  #i = /* @__PURE__ */ q(null);
  get activeAccountId() {
    return d(this.#i);
  }
  set activeAccountId(e) {
    E(this.#i, e, !0);
  }
  #s = /* @__PURE__ */ q(!1);
  get signedIn() {
    return d(this.#s);
  }
  set signedIn(e) {
    E(this.#s, e, !0);
  }
  #n = /* @__PURE__ */ q(!1);
  get startupLock() {
    return d(this.#n);
  }
  set startupLock(e) {
    E(this.#n, e, !0);
  }
  #a = /* @__PURE__ */ q(!1);
  get signInRequired() {
    return d(this.#a);
  }
  set signInRequired(e) {
    E(this.#a, e, !0);
  }
  #l = /* @__PURE__ */ q(!1);
  get signInPromptOpen() {
    return d(this.#l);
  }
  set signInPromptOpen(e) {
    E(this.#l, e, !0);
  }
  #h = /* @__PURE__ */ q(He([]));
  get windows() {
    return d(this.#h);
  }
  set windows(e) {
    E(this.#h, e, !0);
  }
  #f = /* @__PURE__ */ q(null);
  get focusedId() {
    return d(this.#f);
  }
  set focusedId(e) {
    E(this.#f, e, !0);
  }
  #g = /* @__PURE__ */ q(He([]));
  get files() {
    return d(this.#g);
  }
  set files(e) {
    E(this.#g, e, !0);
  }
  #d = /* @__PURE__ */ q(He({}));
  get iconPositions() {
    return d(this.#d);
  }
  set iconPositions(e) {
    E(this.#d, e, !0);
  }
  #v = /* @__PURE__ */ q(!1);
  get launcherOpen() {
    return d(this.#v);
  }
  set launcherOpen(e) {
    E(this.#v, e, !0);
  }
  #c = /* @__PURE__ */ q("Favorites");
  get launcherCategory() {
    return d(this.#c);
  }
  set launcherCategory(e) {
    E(this.#c, e, !0);
  }
  #w = /* @__PURE__ */ q("");
  get launcherQuery() {
    return d(this.#w);
  }
  set launcherQuery(e) {
    E(this.#w, e, !0);
  }
  #m = /* @__PURE__ */ q(!1);
  get quickOpen() {
    return d(this.#m);
  }
  set quickOpen(e) {
    E(this.#m, e, !0);
  }
  #p = /* @__PURE__ */ q(He({
    open: !1,
    x: 0,
    y: 0
  }));
  get contextMenu() {
    return d(this.#p);
  }
  set contextMenu(e) {
    E(this.#p, e, !0);
  }
  #_ = /* @__PURE__ */ q(He({
    visible: !1,
    reason: "signin",
    ask: !1,
    error: "",
    busy: !1
  }));
  get lock() {
    return d(this.#_);
  }
  set lock(e) {
    E(this.#_, e, !0);
  }
  #y = /* @__PURE__ */ q(null);
  get installPrompt() {
    return d(this.#y);
  }
  set installPrompt(e) {
    E(this.#y, e, !0);
  }
  #k = /* @__PURE__ */ q(null);
  get confirmPrompt() {
    return d(this.#k);
  }
  set confirmPrompt(e) {
    E(this.#k, e, !0);
  }
  #b = /* @__PURE__ */ q(He([]));
  get notifications() {
    return d(this.#b);
  }
  set notifications(e) {
    E(this.#b, e, !0);
  }
  #u = /* @__PURE__ */ q(He({
    message: "",
    visible: !1,
    tone: "info"
  }));
  get toast() {
    return d(this.#u);
  }
  set toast(e) {
    E(this.#u, e, !0);
  }
  #S = /* @__PURE__ */ q(He({
    time: "",
    date: ""
  }));
  get clock() {
    return d(this.#S);
  }
  set clock(e) {
    E(this.#S, e, !0);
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
    }), this.bootLog = Array.isArray(e.bootLog) ? e.bootLog : [], this.mode = String(e.mode || "javascript"), this.version = String(e.version || "2.0.0"), this.registry = new D0(this.storage), this.installer = new C0(this.registry, this.storage), this.accountService = new sm(this.storage);
    const t = B0(e.initialState?.prefs);
    this.prefs = t, this.activeAccountId = t.activeAccountId, this.iconPositions = t.desktopIcons ? { ...t.desktopIcons } : {}, this.files = Array.isArray(e.initialFiles) ? e.initialFiles.map((n) => ({ ...n })) : [];
    const r = !!(t.activeAccountId && t.userName);
    (!r || t.lockOnOpen) && (this.lock = {
      visible: !0,
      reason: "startup",
      ask: !1,
      error: "",
      busy: !1
    }, this.startupLock = !0, this.signInRequired = !r), this.updateClock(), this.initPromise = this.load();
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
    return I0.map((e) => this.apps.find((t) => t.id === e)).filter((e) => !!e);
  }
  get desktopApps() {
    return T0.map((e) => this.apps.find((t) => t.id === e)).filter((e) => !!e);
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
    return this.signInRequired && !this.activeAccount;
  }
  dismissSignIn() {
    this.signInRequired = !1, this.signInPromptOpen = !1, this.startupLock = !1;
  }
  openSignInPrompt() {
    this.signInPromptOpen = !0;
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
      taskbarShowClock: this.prefs.taskbarShowClock,
      taskbarShowSeconds: this.prefs.taskbarShowSeconds,
      taskbarIconSize: this.prefs.taskbarIconSize,
      launcherShape: this.prefs.launcherShape,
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
    this.prefs[e] = t, this.savePrefs();
  }
  resetPrefs() {
    const e = this.prefs.userName, t = this.activeAccountId;
    this.prefs = {
      ...Ya(),
      userName: e,
      activeAccountId: t
    }, this.savePrefs();
    for (const r of this.themeListeners) try {
      r(this.prefs.theme);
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
    this.prefs.wallpaper = Ul(e).id, this.savePrefs();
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
    const i = window.innerWidth, s = window.innerHeight, o = Math.max(300, i - 28), a = Math.max(220, s - 100), l = Math.min(n.window.width || 760, o), c = Math.min(n.window.height || 540, a), u = this.windows.length % 5 * 14, f = Math.max(44, Math.min(s - c - 65, (s - c - 44) / 2 + 34 + u)), h = {
      id: "w" + ++this.serial,
      appId: n.id,
      title: n.name,
      left: Math.max(10, (i - l) / 2 + u),
      top: f,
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
    const t = Z0[e.component];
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
    !n || n.maximized || (n.left = Math.max(0, Math.min(window.innerWidth - 130, t)), n.top = Math.max(34, Math.min(window.innerHeight - 100, r)));
  }
  resizeWindow(e, t, r) {
    const n = this.windows.find((i) => i.id === e);
    !n || n.maximized || (n.width = Math.max(300, Math.min(window.innerWidth - 20, t)), n.height = Math.max(220, Math.min(window.innerHeight - 60, r)));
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
      this.lock.error = In(r);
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
    const r = await lm(t);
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
      const t = await Dn(e);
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
    return L0({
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
          if (o) return "data:text/javascript;charset=utf-8;base64," + xu(new TextEncoder().encode(o));
        } catch {
        }
        const i = await fetch(`./assets/platform/react.js?v=${encodeURIComponent(this.version)}`, { cache: "force-cache" });
        if (!i.ok) throw new Error("HTTP " + i.status);
        const s = await i.text();
        return "data:text/javascript;charset=utf-8;base64," + xu(new TextEncoder().encode(s));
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
}, Wl = /* @__PURE__ */ new Map();
function W0(e, t) {
  Wl.set(e, t);
}
function G0(e) {
  Wl.delete(e);
}
function fa(e) {
  return e ? Wl.get(e) : void 0;
}
var q0 = /* @__PURE__ */ U('<header class="os-topbar"><div class="os-top-left"><div class="os-brand"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/><span>HummingOS</span></div> <button class="os-top-button">Activities</button> <span class="os-top-separator"></span> <span class="os-workspace-label">Desktop</span></div> <div class="os-top-right"><button class="os-top-button os-status"><span>◖◗</span> <span> </span></button> <button class="os-clock" aria-label="Quick settings and clock"><strong> </strong> <small> </small></button></div></header>');
function V0(e, t) {
  tt(t, !0);
  var r = q0(), n = A(r), i = w(A(n), 2);
  Vt(4), S(n);
  var s = w(n, 2), o = A(s), a = w(A(o), 2), l = D(a, !0);
  S(o);
  var c = w(o, 2), u = A(c), f = D(u, !0), h = w(u, 2), m = D(h, !0);
  S(c), S(s), S(r), X(() => {
    C(l, t.controller.networkInfo.protocol), C(f, t.controller.clock.time), C(m, t.controller.clock.date);
  }), M("click", i, () => t.controller.toggleLauncher()), M("click", o, () => t.controller.requestSignIn()), M("click", c, () => t.controller.toggleQuick()), H(e, r), rt();
}
yt(["click"]);
var J0 = /* @__PURE__ */ U('<img alt="" draggable="false"/>');
function ni(e, t) {
  tt(t, !0);
  const r = /* @__PURE__ */ Ie(() => Rd(t.app));
  var n = nn(), i = st(n), s = (o) => {
    var a = J0();
    X(() => oe(a, "src", d(r))), H(o, a);
  };
  ue(i, (o) => {
    d(r) && o(s);
  }), H(e, n), rt();
}
function Gl() {
  const e = document.querySelector("#os-workspace");
  return e ? {
    width: e.clientWidth,
    height: e.clientHeight
  } : {
    width: window.innerWidth,
    height: Math.max(200, window.innerHeight - 44)
  };
}
function Ys(e, t, r = 82, n = 88) {
  const i = Gl(), s = 4, o = Math.max(s, i.width - r - s), a = Math.max(s, i.height - n - s);
  return {
    x: Math.round(Math.max(s, Math.min(o, e))),
    y: Math.round(Math.max(s, Math.min(a, t)))
  };
}
function jd(e, t) {
  const r = Gl(), n = 82, i = 88, s = Math.max(1, Math.floor((r.width - 36 + 12) / 94)), o = Math.max(1, Math.floor((r.height - 36 + 12) / 100)), a = {};
  return e.forEach((l, c) => {
    let u = 18, f = 18;
    t === "right" ? (u = r.width - 18 - n - Math.floor(c / o) * 94, f = 18 + c % o * 100) : t === "left" ? (u = 18 + Math.floor(c / o) * 94, f = 18 + c % o * 100) : (u = 18 + c % s * 94, f = 18 + Math.floor(c / s) * 100), a[l] = Ys(u, f, n, i);
  }), a;
}
function Y0(e, t) {
  if (!(t && e.every((n) => t[n] && Number.isFinite(Number(t[n].x)) && Number.isFinite(Number(t[n].y))))) return jd(e, "left");
  const r = {};
  for (const n of e) r[n] = Ys(Number(t[n].x), Number(t[n].y));
  return r;
}
var K0 = /* @__PURE__ */ U('<button><span class="os-app-icon"><!></span> <small> </small></button>'), X0 = /* @__PURE__ */ U('<div class="os-desktop-icons"></div>');
function Q0(e, t) {
  tt(t, !0);
  const r = /* @__PURE__ */ Ie(() => t.controller.desktopApps.map((_) => _.id));
  let n = /* @__PURE__ */ q(null), i = /* @__PURE__ */ q(He({})), s = /* @__PURE__ */ q(null), o = null, a = null, l;
  function c(_, y) {
    return d(r).every((b) => _[b] && y[b] && _[b].x === y[b].x && _[b].y === y[b].y);
  }
  an(() => {
    const _ = Y0(d(r), t.controller.iconPositions);
    c(_, d(i)) || E(i, _, !0);
  });
  function u(_) {
    E(i, _, !0), t.controller.saveIconPositions(_);
  }
  function f(_, y) {
    if (_.button !== 0) return;
    _.stopPropagation();
    const b = d(i)[y] || {
      x: 18,
      y: 18
    };
    E(s, {
      id: y,
      pointerId: _.pointerId,
      startX: _.clientX,
      startY: _.clientY,
      originX: b.x,
      originY: b.y,
      moved: !1
    }, !0), E(n, y, !0);
    try {
      _.currentTarget.setPointerCapture(_.pointerId);
    } catch {
    }
  }
  function h(_) {
    if (!d(s) || _.pointerId !== d(s).pointerId) return;
    const y = _.clientX - d(s).startX, b = _.clientY - d(s).startY;
    if (!d(s).moved && Math.hypot(y, b) < 5) return;
    d(s).moved || (E(s, {
      ...d(s),
      moved: !0
    }, !0), o = d(s).id), _.preventDefault();
    const x = Ys(d(s).originX + y, d(s).originY + b, 82, 88);
    E(i, {
      ...d(i),
      [d(s).id]: x
    }, !0);
  }
  function m(_) {
    if (!d(s) || _.pointerId !== d(s).pointerId) return;
    const y = d(s);
    E(s, null), E(n, null);
    try {
      _.currentTarget.releasePointerCapture(_.pointerId);
    } catch {
    }
    y.moved && (u({ ...d(i) }), a = setTimeout(() => {
      o = null;
    }, 500));
  }
  function p(_) {
    if (o === _) {
      o = null;
      return;
    }
    t.controller.openApp(_);
  }
  function v() {
    const _ = {};
    for (const y of d(r)) {
      const b = d(i)[y] || {
        x: 18,
        y: 18
      };
      _[y] = Ys(b.x, b.y, 82, 88);
    }
    c(_, d(i)) || u(_);
  }
  Ir(() => {
    window.addEventListener("resize", v);
  }), ai(() => {
    window.removeEventListener("resize", v), a && clearTimeout(a);
  });
  var g = X0();
  Qe(g, 21, () => t.controller.desktopApps, (_) => _.id, (_, y) => {
    const b = /* @__PURE__ */ Ie(() => d(i)[d(y).id] || {
      x: 18,
      y: 18
    });
    var x = K0();
    let k;
    var T = A(x), P = A(T);
    ni(P, { get app() {
      return d(y);
    } }), S(T);
    var L = w(T, 2), R = D(L, !0);
    S(x), X(() => {
      k = ze(x, 1, "os-desktop-icon", null, k, { dragging: d(n) === d(y).id }), oe(x, "data-desktop-app", d(y).id), Hn(x, `left:${d(b).x}px;top:${d(b).y}px`), oe(x, "aria-label", d(y).name), oe(T, "data-app-icon", d(y).id), C(R, d(y).name);
    }), M("pointerdown", x, (j) => f(j, d(y).id)), M("pointermove", x, h), M("pointerup", x, m), Xn("pointercancel", x, m), Xn("dragstart", x, (j) => j.preventDefault()), M("dblclick", x, () => p(d(y).id)), H(_, x);
  }), S(g), at(g, (_) => l = _, () => l), H(e, g), rt();
}
yt([
  "pointerdown",
  "pointermove",
  "pointerup",
  "dblclick"
]);
var ek = /* @__PURE__ */ U('<iframe class="hummingweb-app-frame" title="HummingWeb Browser" loading="eager" allow="fullscreen; autoplay; clipboard-read; clipboard-write"></iframe>');
function tk(e, t) {
  tt(t, !0);
  let r;
  const n = "hummingweb-fixes-20261221-39";
  function i(l, ...c) {
    try {
      const u = r?.contentWindow;
      if (u && typeof u[l] == "function")
        return u[l](...c), !0;
    } catch {
    }
    try {
      r?.contentWindow?.postMessage({
        type: "hummingos-browser-command",
        action: l,
        detail: c[0]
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
    cycle: (l) => i("HummingWebCycleTab", l)
  };
  function o(l) {
    if (l.source !== r?.contentWindow) return;
    const c = l.data;
    !c || typeof c != "object" || c.type === "humming-extension-log" && console.debug("[HummingWeb extension]", c);
  }
  Ir(() => {
    W0(t.win.id, s), window.addEventListener("message", o);
  }), ai(() => {
    G0(t.win.id), window.removeEventListener("message", o);
    try {
      r && (r.src = "about:blank");
    } catch {
    }
  });
  var a = ek();
  oe(a, "src", `./assets/apps/HummingWeb/index.html?v=${n}`), at(a, (l) => r = l, () => r), H(e, a), rt();
}
var rk = /* @__PURE__ */ U("<span>⌂　Home</span>"), nk = /* @__PURE__ */ U('<button type="button" class="files-up" title="Up one folder">↑</button> <span class="files-path"> </span> <button type="button" class="files-refresh" title="Refresh">⟳</button>', 1), ik = /* @__PURE__ */ U('<input class="files-search" type="search" placeholder="Search workspace" aria-label="Search workspace"/> <button type="button" data-file-new="">New file</button>', 1), sk = /* @__PURE__ */ U('<input class="files-new-name" type="text" placeholder="Name" aria-label="New file name"/> <button type="button" data-root-new-file="">New file</button> <input class="files-new-name" type="text" placeholder="Folder" aria-label="New folder name"/> <button type="button" data-root-new-folder="">New folder</button>', 1), Au = /* @__PURE__ */ U('<button type="button"><span> </span> <small> </small></button>'), ok = /* @__PURE__ */ U('<div class="file-row-head"><span>Name</span><span>Modified</span></div> <!>', 1), ak = /* @__PURE__ */ U('<div class="files-empty"><span>▱</span><b>No files yet</b><small>Create a text file or import one from your device.</small></div>'), lk = /* @__PURE__ */ U("<span>▤</span> <p>Select a file to preview it.</p>", 1), ck = /* @__PURE__ */ U("<span>◌</span> <p>Loading file from virtual storage…</p>", 1), uk = /* @__PURE__ */ U("<span>⚠</span> <p>Could not read this file.</p> <small> </small>", 1), fk = /* @__PURE__ */ U('<div class="file-detail-top"><b> </b> <span><button type="button" data-file-download="">↓ Download</button> <button type="button" data-file-delete="">Delete</button></span></div> <textarea id="file-text" spellcheck="false"></textarea> <div class="file-detail-bottom"><small id="file-status"> </small> <button type="button" data-file-save="">Save</button></div>', 1), dk = /* @__PURE__ */ U('<section class="files-list" id="files-list"><!></section> <section id="file-detail"><!></section>', 1), hk = /* @__PURE__ */ U('<div class="files-empty"><span>◌</span><b>Loading file system…</b></div>'), pk = /* @__PURE__ */ U('<div class="files-empty"><span>⚠</span><b>Could not list this folder.</b><small> </small></div>'), vk = /* @__PURE__ */ U('<div class="file-row-head"><span>Name</span><span>Size / Type</span></div> <!>', 1), mk = /* @__PURE__ */ U('<div class="files-empty"><span>▱</span><b>This folder is empty</b></div>'), gk = /* @__PURE__ */ U("<span>▤</span> <p>Select a file to view or edit it. Open files include the HummingOS desktop files and application files.</p>", 1), wk = /* @__PURE__ */ U("<span>◌</span> <p>Loading file…</p>", 1), _k = /* @__PURE__ */ U('<div class="file-detail-top"><b> </b> <span><button type="button" data-root-download="">↓ Download</button> <button type="button" data-root-delete="">Delete</button></span></div> <p class="files-binary-note"> </p>', 1), bk = /* @__PURE__ */ U('<p class="files-root-error" role="alert"> </p>'), yk = /* @__PURE__ */ U('<div class="file-detail-top"><b> </b> <span><button type="button" data-root-download="">↓ Download</button> <button type="button" data-root-delete="">Delete</button></span></div> <!> <textarea id="root-file-text" spellcheck="false"></textarea> <div class="file-detail-bottom"><small id="root-file-status"> </small> <button type="button" data-root-save=""> </button></div>', 1), kk = /* @__PURE__ */ U('<section class="files-list files-root-list" id="files-root-list"><!></section> <section><!></section>', 1), Sk = /* @__PURE__ */ U('<div class="files-app"><div class="files-toolbar"><div class="files-breadcrumb"><!></div> <div class="files-toolbar-actions"><!> <button type="button" data-file-import="">Import</button> <input id="file-import" type="file" multiple="" hidden=""/></div></div> <div class="files-content"><aside><b>Places</b> <button type="button" data-files-view="workspace">Home</button> <button type="button" data-files-view="root">Root file system</button> <small>Storage</small> <em> </em> <small> </small> <em> </em></aside> <!></div> <div class="files-foot"><span> </span><span> </span></div></div>');
function xk(e, t) {
  tt(t, !0);
  let r = /* @__PURE__ */ q(null), n = /* @__PURE__ */ q(null), i = /* @__PURE__ */ q(""), s = /* @__PURE__ */ q(!1), o = /* @__PURE__ */ q(""), a = /* @__PURE__ */ q(""), l = /* @__PURE__ */ q(""), c, u = null, f = /* @__PURE__ */ q("workspace"), h = /* @__PURE__ */ q(He([])), m = /* @__PURE__ */ q(""), p = /* @__PURE__ */ q(!1), v = /* @__PURE__ */ q(""), g = /* @__PURE__ */ q(null), _ = /* @__PURE__ */ q(""), y = /* @__PURE__ */ q(!1), b = /* @__PURE__ */ q(""), x = /* @__PURE__ */ q(!1), k = /* @__PURE__ */ q(""), T = /* @__PURE__ */ q("");
  const P = /* @__PURE__ */ Ie(() => d(n) ?? t.controller.files), L = /* @__PURE__ */ Ie(() => t.controller.files.find(($) => $.id === d(r)) || null), R = /* @__PURE__ */ Ie(() => t.controller.storage?.opfsAvailable ? "OPFS file contents" : "IndexedDB file contents"), j = /* @__PURE__ */ Ie(() => d(h).find(($) => $.key === d(g)) || null);
  function W($) {
    const Z = String($ || "").replace(/\.cache$/i, "");
    return /\.(txt|md|json|html?|css|js|mjs|cjs|ts|tsx|jsx|csv|xml|svg|log|yaml|yml|toml|ini|conf|cfg|sh|map|webmanifest)$/i.test(Z);
  }
  function ie() {
    return t.controller.storage;
  }
  function le($, Z) {
    return ($ ? $.replace(/\/+$/, "") + "/" : "") + Z;
  }
  async function F($ = d(m)) {
    const Z = ie();
    if (E(m, $, !0), E(g, null), E(_, ""), E(v, ""), E(y, !1), !Z?.vfsList) {
      E(v, "The file system is not ready yet."), E(h, [], !0);
      return;
    }
    E(p, !0);
    try {
      E(h, await Z.vfsList($), !0);
    } catch (pe) {
      E(v, pe instanceof Error ? pe.message : String(pe), !0), E(h, [], !0);
    } finally {
      E(p, !1);
    }
  }
  async function de($) {
    if ($.kind === "dir") {
      await F($.path);
      return;
    }
    if (E(g, $.key, !0), E(_, ""), E(v, ""), E(b, ""), E(y, !W($.name)), !d(y)) {
      E(s, !0);
      try {
        const Z = await ie().vfsReadText($.path);
        d(g) === $.key && E(_, Z, !0);
      } catch (Z) {
        d(g) === $.key && E(v, Z instanceof Error ? Z.message : String(Z), !0);
      } finally {
        d(g) === $.key && E(s, !1);
      }
    }
  }
  async function se() {
    const $ = d(j);
    if (!(!$ || $.kind !== "file")) {
      E(x, !0);
      try {
        const Z = await ie().vfsWriteText($.path, d(_));
        $.indexedId && await t.controller.saveWorkspaceFile({
          id: $.indexedId,
          name: $.name,
          content: d(_),
          mime: "text/plain"
        }), E(b, "Saved · " + String(Z?.backend || $.backend).toUpperCase()), await F(d(m)), E(g, $.key, !0);
      } catch (Z) {
        E(v, Z instanceof Error ? Z.message : String(Z), !0), E(b, "");
      } finally {
        E(x, !1);
      }
    }
  }
  async function _e() {
    const $ = d(j);
    if ($ && await t.controller.confirm({
      title: "Delete " + $.name + "?",
      message: "This removes the item from the virtual file system.",
      confirmLabel: "Delete",
      danger: !0
    }))
      try {
        await ie().vfsDelete($.path), await F(d(m));
      } catch (Z) {
        E(v, Z instanceof Error ? Z.message : String(Z), !0);
      }
  }
  async function ee() {
    const $ = d(k).trim();
    if ($)
      try {
        await ie().vfsWriteText(le(d(m), $), ""), E(k, ""), await F(d(m));
      } catch (Z) {
        E(v, Z instanceof Error ? Z.message : String(Z), !0);
      }
  }
  async function ne() {
    const $ = d(T).trim();
    if ($)
      try {
        await ie().vfsMakeDir(le(d(m), $)), E(T, ""), await F(d(m));
      } catch (Z) {
        E(v, Z instanceof Error ? Z.message : String(Z), !0);
      }
  }
  async function ce() {
    const $ = d(j);
    if ($)
      try {
        const Z = await ie().vfsReadBlob($.path);
        t.controller.downloadBlob($.name, Z);
      } catch (Z) {
        E(v, Z instanceof Error ? Z.message : String(Z), !0);
      }
  }
  function ye() {
    if (!d(m)) return;
    const $ = d(m).split("/").filter(Boolean);
    $.pop(), F($.join("/"));
  }
  async function xe($) {
    E(r, $, !0), E(i, ""), E(o, "");
    const Z = t.controller.files.find((pe) => pe.id === $);
    if (Z) {
      if (typeof Z.content == "string") {
        E(i, Z.content, !0);
        return;
      }
      E(s, !0);
      try {
        const pe = await t.controller.readWorkspaceContent($);
        d(r) === $ && E(i, pe, !0);
      } catch (pe) {
        d(r) === $ && E(o, pe instanceof Error ? pe.message : String(pe), !0);
      } finally {
        d(r) === $ && E(s, !1);
      }
    }
  }
  async function Ae() {
    try {
      const $ = await t.controller.createWorkspaceFile("Untitled " + (t.controller.files.length + 1) + ".txt", "");
      E(n, null), E(l, ""), await xe($.id);
    } catch ($) {
      t.controller.showToast("Could not create the file: " + ($ instanceof Error ? $.message : String($)), "error");
    }
  }
  async function O($) {
    const Z = $.currentTarget, pe = Array.from(Z.files || []);
    if (pe.length) {
      for (const mt of pe) try {
        const Ke = await t.controller.importWorkspaceFile(mt);
        E(n, null), await xe(Ke.id);
      } catch (Ke) {
        t.controller.showToast(Ke instanceof Error ? Ke.message : String(Ke), "error");
      }
      Z.value = "";
    }
  }
  function G() {
    u && clearTimeout(u);
    const $ = d(l);
    u = setTimeout(async () => {
      if (d(l) === $)
        try {
          const Z = await t.controller.searchWorkspace($);
          E(n, $.trim() ? Z : null, !0);
        } catch {
          E(n, t.controller.files.filter((Z) => Z.name.toLowerCase().includes($.toLowerCase())), !0);
        }
    }, 110);
  }
  async function V() {
    const $ = d(L);
    if ($)
      try {
        await t.controller.saveWorkspaceFile({
          id: $.id,
          name: $.name,
          content: d(i),
          mime: $.mime || "text/plain"
        }), E(a, "Saved · " + (t.controller.storage?.opfsAvailable ? "OPFS" : "IndexedDB"));
      } catch (Z) {
        t.controller.showToast("Could not save the file: " + (Z instanceof Error ? Z.message : String(Z)), "error");
      }
  }
  async function Q() {
    const $ = d(L);
    if ($)
      try {
        await t.controller.deleteWorkspaceFile($.id), E(r, null), E(n, null), E(a, "");
      } catch (Z) {
        t.controller.showToast("Could not delete the file: " + (Z instanceof Error ? Z.message : String(Z)), "error");
      }
  }
  async function he() {
    const $ = d(L);
    if ($)
      try {
        const Z = typeof $.content == "string" ? $.content : d(i) || await t.controller.readWorkspaceContent($.id), pe = $.mime || "text/plain";
        t.controller.downloadBlob($.name, new Blob([Z], { type: pe }));
      } catch (Z) {
        t.controller.showToast("Could not download the file: " + (Z instanceof Error ? Z.message : String(Z)), "error");
      }
  }
  function Pe($) {
    const Z = Number($) || 0;
    return Z ? Z < 1024 ? Z + " B" : Z < 1048576 ? (Z / 1024).toFixed(1) + " KB" : (Z / 1048576).toFixed(1) + " MB" : "";
  }
  function Je($) {
    E(f, $, !0), $ === "root" && F();
  }
  ai(() => {
    u && clearTimeout(u);
  });
  var Me = Sk(), je = A(Me), ct = A(je), Nt = A(ct), zt = ($) => {
    var Z = rk();
    H($, Z);
  }, Tt = ($) => {
    var Z = nk(), pe = st(Z), mt = w(pe, 2), Ke = D(mt), Xt = w(mt, 2);
    X(() => {
      pe.disabled = !d(m), C(Ke, `/${d(m) ?? ""}`);
    }), M("click", pe, ye), M("click", Xt, () => F(d(m))), H($, Z);
  };
  ue(Nt, ($) => {
    d(f) === "workspace" ? $(zt) : $(Tt, -1);
  }), S(ct);
  var gt = w(ct, 2), Re = A(gt), z = ($) => {
    var Z = ik(), pe = st(Z);
    qe(pe);
    var mt = w(pe, 2);
    M("input", pe, G), Nr(pe, () => d(l), (Ke) => E(l, Ke)), M("click", mt, Ae), H($, Z);
  }, K = ($) => {
    var Z = sk(), pe = st(Z);
    qe(pe);
    var mt = w(pe, 2), Ke = w(mt, 2);
    qe(Ke);
    var Xt = w(Ke, 2);
    Nr(pe, () => d(k), (Zt) => E(k, Zt)), M("click", mt, ee), Nr(Ke, () => d(T), (Zt) => E(T, Zt)), M("click", Xt, ne), H($, Z);
  };
  ue(Re, ($) => {
    d(f) === "workspace" ? $(z) : $(K, -1);
  });
  var fe = w(Re, 2), Ye = w(fe, 2);
  at(Ye, ($) => c = $, () => c), S(gt), S(je);
  var It = w(je, 2), $e = A(It), Ze = w(A($e), 2);
  let ht;
  var kt = w(Ze, 2);
  let Zr;
  var Br = w(kt, 4), mn = D(Br, !0), jt = w(Br, 2), ui = D(jt, !0), fi = w(jt, 2), di = D(fi);
  S($e);
  var is = w($e, 2), Bn = ($) => {
    var Z = dk(), pe = st(Z), mt = A(pe), Ke = (Ne) => {
      var nt = ok(), me = w(st(nt), 2);
      Qe(me, 17, () => d(P), (Ee) => Ee.id, (Ee, Be) => {
        var Ce = Au();
        let De;
        var ut = A(Ce), wt = D(ut), St = w(ut, 2), ft = D(St, !0);
        S(Ce), X(($t) => {
          De = ze(Ce, 1, "file-row", null, De, { selected: d(Be).id === d(r) }), oe(Ce, "data-file-select", d(Be).id), C(wt, `▤　${d(Be).name ?? ""}`), C(ft, $t);
        }, [() => new Date(d(Be).updated || Date.now()).toLocaleDateString()]), M("click", Ce, () => xe(d(Be).id)), H(Ee, Ce);
      }), H(Ne, nt);
    }, Xt = (Ne) => {
      var nt = ak();
      H(Ne, nt);
    };
    ue(mt, (Ne) => {
      d(P).length ? Ne(Ke) : Ne(Xt, -1);
    }), S(pe);
    var Zt = w(pe, 2);
    let gn;
    var wn = A(Zt), _n = (Ne) => {
      var nt = lk();
      Vt(2), H(Ne, nt);
    }, bn = (Ne) => {
      var nt = ck();
      Vt(2), H(Ne, nt);
    }, yn = (Ne) => {
      var nt = uk(), me = w(st(nt), 4), Ee = D(me, !0);
      X(() => C(Ee, d(o))), H(Ne, nt);
    }, kn = (Ne) => {
      var nt = fk(), me = st(nt), Ee = A(me), Be = D(Ee, !0), Ce = w(Ee, 2), De = A(Ce), ut = w(De, 2);
      S(Ce), S(me);
      var wt = w(me, 2);
      yc(wt);
      var St = w(wt, 2), ft = A(St), $t = D(ft, !0), Ct = w(ft, 2);
      S(St), X(() => {
        C(Be, d(L).name), C($t, d(a) || "Saved in " + (t.controller.storage?.opfsAvailable ? "OPFS" : "IndexedDB"));
      }), M("click", De, he), M("click", ut, Q), Nr(wt, () => d(i), (Or) => E(i, Or)), M("click", Ct, V), H(Ne, nt);
    };
    ue(wn, (Ne) => {
      d(L) ? d(s) ? Ne(bn, 1) : d(o) ? Ne(yn, 2) : Ne(kn, -1) : Ne(_n);
    }), S(Zt), X((Ne) => gn = ze(Zt, 1, "file-detail", null, gn, { "has-file": Ne }), [() => !!d(L)]), H($, Z);
  }, hi = ($) => {
    var Z = kk(), pe = st(Z), mt = A(pe), Ke = (me) => {
      var Ee = hk();
      H(me, Ee);
    }, Xt = (me) => {
      var Ee = pk(), Be = w(A(Ee), 2), Ce = D(Be, !0);
      S(Ee), X(() => C(Ce, d(v))), H(me, Ee);
    }, Zt = (me) => {
      var Ee = vk(), Be = w(st(Ee), 2);
      Qe(Be, 17, () => d(h), (Ce) => Ce.key, (Ce, De) => {
        var ut = Au();
        let wt;
        var St = A(ut), ft = D(St, !0), $t = w(St, 2), Ct = D($t, !0);
        S(ut), X((Or) => {
          wt = ze(ut, 1, "file-row", null, wt, { selected: d(De).key === d(g) }), oe(ut, "data-root-entry", d(De).path), C(ft, d(De).kind === "dir" ? "▸　" + d(De).name + "/" : "▤　" + d(De).name), C(Ct, Or);
        }, [() => d(De).kind === "dir" ? "Folder" : Pe(d(De).size) || d(De).backend || ""]), M("click", ut, () => de(d(De))), H(Ce, ut);
      }), H(me, Ee);
    }, gn = (me) => {
      var Ee = mk();
      H(me, Ee);
    };
    ue(mt, (me) => {
      d(p) ? me(Ke) : d(v) ? me(Xt, 1) : d(h).length ? me(Zt, 2) : me(gn, -1);
    }), S(pe);
    var wn = w(pe, 2);
    let _n;
    var bn = A(wn), yn = (me) => {
      var Ee = gk();
      Vt(2), H(me, Ee);
    }, kn = (me) => {
      var Ee = wk();
      Vt(2), H(me, Ee);
    }, Ne = (me) => {
      var Ee = _k(), Be = st(Ee), Ce = A(Be), De = D(Ce, !0), ut = w(Ce, 2), wt = A(ut), St = w(wt, 2);
      S(ut), S(Be);
      var ft = w(Be, 2), $t = D(ft);
      X((Ct) => {
        C(De, d(j).name), C($t, `This is a binary file and cannot be edited as text. Size: ${Ct ?? ""}.`);
      }, [() => Pe(d(j).size)]), M("click", wt, ce), M("click", St, _e), H(me, Ee);
    }, nt = (me) => {
      var Ee = yk(), Be = st(Ee), Ce = A(Be), De = D(Ce, !0), ut = w(Ce, 2), wt = A(ut), St = w(wt, 2);
      S(ut), S(Be);
      var ft = w(Be, 2), $t = (Ur) => {
        var xn = bk(), _i = D(xn, !0);
        X(() => C(_i, d(v))), H(Ur, xn);
      };
      ue(ft, (Ur) => {
        d(v) && Ur($t);
      });
      var Ct = w(ft, 2);
      yc(Ct);
      var Or = w(Ct, 2), Sn = A(Or), gi = D(Sn, !0), Qt = w(Sn, 2), wi = D(Qt, !0);
      S(Or), X(() => {
        C(De, d(j).name), C(gi, d(b) || "Path: /" + d(j).path), Qt.disabled = d(x), C(wi, d(x) ? "Saving…" : "Save");
      }), M("click", wt, ce), M("click", St, _e), Nr(Ct, () => d(_), (Ur) => E(_, Ur)), M("click", Qt, se), H(me, Ee);
    };
    ue(bn, (me) => {
      !d(j) || d(j).kind !== "file" ? me(yn) : d(s) ? me(kn, 1) : d(y) ? me(Ne, 2) : me(nt, -1);
    }), S(wn), X((me) => _n = ze(wn, 1, "file-detail", null, _n, { "has-file": me }), [() => !!(d(j) && d(j).kind === "file")]), H($, Z);
  };
  ue(is, ($) => {
    d(f) === "workspace" ? $(Bn) : $(hi, -1);
  }), S(It);
  var pr = w(It, 2), Un = A(pr), pi = D(Un, !0), vi = w(Un), mi = D(vi, !0);
  S(pr), S(Me), X(() => {
    ht = ze(Ze, 1, "", null, ht, { active: d(f) === "workspace" }), Zr = ze(kt, 1, "", null, Zr, { active: d(f) === "root" }), C(mn, d(R)), C(ui, t.controller.storage?.opfsAvailable ? "OPFS root: /" : "IndexedDB VFS: /"), C(di, `${t.controller.files.length ?? ""} workspace files`), C(pi, d(f) === "workspace" ? t.controller.files.length + " workspace files" : d(h).length + " items in /" + d(m)), C(mi, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB");
  }), M("click", fe, () => c?.click()), M("change", Ye, O), M("click", Ze, () => Je("workspace")), M("click", kt, () => Je("root")), H(e, Me), rt();
}
yt([
  "click",
  "input",
  "change"
]);
var Ak = /* @__PURE__ */ U('<button type="button"> </button>'), Ek = /* @__PURE__ */ U('<div class="calculator-app"><input class="calculator-display" id="calc-display" readonly=""/> <div class="calculator-keys"></div></div>');
function Tk(e, t) {
  tt(t, !0);
  let r = /* @__PURE__ */ q("");
  const n = /* @__PURE__ */ Ie(() => d(r) || "0");
  function i(h) {
    if (!/^[\d\s()+\-*/%.]+$/.test(h)) throw new Error("Invalid input");
    const m = h.match(/(?:\d+\.?\d*|\.\d+)|[()+\-*/%]/g);
    if (!m || m.join("") !== h.replace(/\s+/g, "")) throw new Error("Invalid input");
    const p = [], v = [], g = {
      "+": 1,
      "-": 1,
      "*": 2,
      "/": 2,
      "%": 2,
      neg: 3
    };
    let _ = "start";
    const y = () => {
      const b = v.pop();
      if (b === "neg") {
        p.push(-p.pop());
        return;
      }
      const x = p.pop(), k = p.pop();
      if (k === void 0 || x === void 0) throw new Error("Incomplete expression");
      p.push(b === "+" ? k + x : b === "-" ? k - x : b === "*" ? k * x : b === "/" ? k / x : k % x);
    };
    for (const b of m) if (/^\d/.test(b) || /^\.\d/.test(b))
      p.push(Number(b)), _ = "value";
    else if (b === "(")
      v.push(b), _ = "open";
    else if (b === ")") {
      for (; v.length && v.at(-1) !== "("; ) y();
      if (v.pop() !== "(") throw new Error("Mismatched parentheses");
      _ = "value";
    } else {
      let x = b;
      if (x === "-" && [
        "start",
        "operator",
        "open"
      ].includes(_) && (x = "neg"), x !== "neg") for (; v.length && v.at(-1) !== "(" && (g[v.at(-1)] || 0) >= (g[x] || 0); ) y();
      v.push(x), _ = "operator";
    }
    for (; v.length; ) {
      if (v.at(-1) === "(") throw new Error("Mismatched parentheses");
      y();
    }
    if (p.length !== 1 || !Number.isFinite(p[0])) throw new Error("Cannot calculate");
    return Number(p[0].toPrecision(11)).toString();
  }
  function s(h) {
    if (h === "C") E(r, "");
    else if (h === "⌫") E(r, d(r).slice(0, -1), !0);
    else if (h === "=") try {
      E(r, i(d(r)), !0);
    } catch {
      a();
    }
    else h === "±" ? E(r, d(r).startsWith("-") ? d(r).slice(1) : "-" + d(r), !0) : E(r, d(r) + ({
      "÷": "/",
      "×": "*",
      "−": "-"
    }[h] || h));
  }
  let o = /* @__PURE__ */ q("");
  function a() {
    E(o, "Error"), E(r, ""), setTimeout(() => {
      E(o, "");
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
  var c = Ek(), u = A(c);
  qe(u);
  var f = w(u, 2);
  Qe(f, 21, () => l, (h) => h[0], (h, m) => {
    var p = Ak(), v = D(p, !0);
    X(() => {
      ze(p, 1, Cr(d(m)[1])), oe(p, "data-calc", d(m)[0]), C(v, d(m)[0]);
    }), M("click", p, () => s(d(m)[0])), H(h, p);
  }), S(f), S(c), X(() => Ss(u, d(o) || d(n))), H(e, c), rt();
}
yt(["click"]);
var Ik = `                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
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
                                                                      ..`, Ok = "hummingos.terminal.fs.v1", _t = "/home/hummingbird", Ka = _t + "/Workspace", da = [
  "/",
  "/home",
  _t,
  Ka,
  _t + "/Downloads",
  _t + "/Documents",
  _t + "/Desktop",
  _t + "/Pictures",
  _t + "/Music",
  _t + "/Videos",
  "/tmp",
  "/etc",
  "/usr",
  "/usr/bin",
  "/var",
  "/apps"
], Eu = [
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
  "exit"
], Tu = 0;
function Pk() {
  return Tu += 1, Tu;
}
function Mk() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function Iu(e, t) {
  return {
    id: Pk(),
    kind: e,
    text: t
  };
}
function Nk(e) {
  return "[" + String(e?.time || "") + "] " + String(e?.level || "INFO").toUpperCase() + " " + String(e?.message || "") + (e?.detail ? "  " + String(e.detail) : "");
}
var zk = class {
  api;
  home = _t;
  workspace = Ka;
  baseDirs = da;
  commandNames = Eu;
  startedAt = Date.now();
  vfs;
  environment;
  cwdPath = _t;
  previousCwd = _t;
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
      HOME: _t,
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
    return da.includes(e) || this.vfs.directories.includes(e);
  }
  saveVfs() {
    this.vfs.history = this.vfs.history.slice(-300), this.api.write(Ok, {
      directories: this.vfs.directories,
      files: this.vfs.files,
      history: this.vfs.history
    });
  }
  resolvePath(e) {
    let t = String(e ?? "").trim() || this.cwdPath;
    t === "~" ? t = _t : t.startsWith("~/") && (t = _t + t.slice(1)), t = t.split("$HOME").join(_t).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
    for (const r of [...da, ...this.vfs.directories]) this.parentPath(r) === e && t.set(this.baseName(r) + "/", "directory");
    for (const r of Object.keys(this.vfs.files)) this.parentPath(r) === e && t.set(this.baseName(r), "file");
    if (e === "/home/hummingbird/Workspace") for (const r of this.api.getFiles()) t.set(r.name, "file");
    return [...t].sort((r, n) => r[1] === n[1] ? r[0].localeCompare(n[0]) : r[1] === "directory" ? -1 : 1).map((r) => r[0]);
  }
  tokenize(e) {
    return (e.match(/"[^"]*"|'[^']*'|>>|>|[^\s]+/g) || []).map((t) => {
      let r = t;
      return (r.startsWith('"') && r.endsWith('"') || r.startsWith("'") && r.endsWith("'")) && (r = r.slice(1, -1)), r.split("$HOME").join(_t).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
          id: Mk(),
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
      const o = this.resolvePath(s || this.cwdPath), a = [o], l = (c, u, f) => {
        if (f > 5) return;
        const h = this.directoryEntries(c);
        h.forEach((m, p) => {
          const v = p === h.length - 1, g = m.endsWith("/");
          a.push(u + (v ? "└── " : "├── ") + m), g && l(this.resolvePath(c === "/" ? "/" + m.slice(0, -1) : c + "/" + m.slice(0, -1)), u + (v ? "    " : "│   "), f + 1);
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
      const o = this.resolvePath(i[0] || this.cwdPath), a = t.indexOf("-name"), l = a >= 0 && t[a + 1] || "*", c = [], u = (f) => {
        for (const h of this.directoryEntries(f)) {
          const m = h.endsWith("/"), p = h.replace(/\/$/, ""), v = this.resolvePath(f === "/" ? "/" + p : f + "/" + p);
          (l === "*" || p.includes(l.replace(/\*/g, ""))) && c.push(v), m && u(v);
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
              this.vfs.directories = this.vfs.directories.filter((f) => f !== u);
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
      let f = `Su Mo Tu We Th Fr Sa
` + "   ".repeat(c);
      for (let h = 1; h <= u; h++)
        f += String(h).padStart(2, " ") + " ", (c + h) % 7 === 0 && (f += `
`);
      return o.toLocaleString(void 0, {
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
    if (r === "which" || r === "whereis") return i.map((o) => Eu.includes(o) ? "/usr/bin/" + o : o + ": not found").join(`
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
      const o = typeof navigator < "u" ? navigator : {}, a = String(o.userAgent || ""), l = /Edg\//.test(a) ? "Microsoft Edge" : /Firefox\//.test(a) ? "Firefox" : /Chrome\//.test(a) ? "Chromium" : /Safari\//.test(a) ? "Safari" : "Unknown browser", c = typeof screen < "u", u = ((c ? screen.width : void 0) || "unknown") + " × " + ((c ? screen.height : void 0) || "unknown") + " CSS px", f = o.hardwareConcurrency ? o.hardwareConcurrency + " logical threads" : "not exposed", h = o.deviceMemory ? o.deviceMemory + " GiB reported" : "not exposed", m = Math.max(0, Math.floor((Date.now() - this.startedAt) / 1e3)), p = m < 60 ? m + " seconds" : Math.floor(m / 60) + "m " + m % 60 + "s", v = [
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
        "CPU: " + f,
        "Memory: " + h,
        "Desktop: HummingOS window manager",
        "Theme: " + this.api.getTheme(),
        "Storage: OPFS + IndexedDB",
        "Filesystem: Virtual shell + Workspace",
        "Workspace: " + Ka,
        "Applications: " + this.api.apps.length + " available",
        "Session: " + p,
        "Mode: JavaScript userspace"
      ], g = Ik.split(`
`);
      for (; g.length && !g[0].trim(); ) g.shift();
      for (let y = 0; y < g.length; y++) g[y] = g[y].replace(/\s+$/, "");
      const _ = Math.max(...g.map((y) => y.length)) + 4;
      return Array.from({ length: Math.max(g.length, v.length) }, (y, b) => (g[b] || "").padEnd(_) + (v[b] || "")).join(`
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
    const o = r[0], a = o === "clear" || o === "reset", l = [];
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
      c && l.push(Iu(o === "hummingfetch" || o === "neofetch" ? "hummingfetch" : "result", c));
    } catch (c) {
      return l.push(Iu("error", c instanceof Error ? c.message : String(c))), {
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
function $k(e) {
  return new zk(e);
}
var Ck = /* @__PURE__ */ U('<p class="terminal-banner">HummingOS terminal</p>'), Dk = /* @__PURE__ */ U('<p class="console-boot"> </p>'), Lk = /* @__PURE__ */ U('<div class="terminal-command-line"><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <span class="terminal-command-text"> </span></div>'), Rk = /* @__PURE__ */ U("<pre> </pre>"), Hk = /* @__PURE__ */ U('<div class="console-app" role="application" aria-label="Console"><div class="console-output" id="console-output" role="log" aria-label="Terminal scrollback"><!> <!> <!> <form><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <input id="console-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"/></form></div> <div class="terminal-context-menu" id="terminal-context-menu" role="menu" tabindex="-1"><button type="button" data-terminal-action="copy" role="menuitem">Copy selected text</button> <button type="button" data-terminal-action="paste" role="menuitem">Paste</button> <button type="button" data-terminal-action="select-all" role="menuitem">Select all</button> <div class="terminal-context-divider"></div> <button type="button" data-terminal-action="clear" role="menuitem">Clear scrollback</button> <button type="button" data-terminal-action="reset" role="menuitem">Reset terminal</button></div> <span aria-hidden="true"></span></div>');
function Fk(e, t) {
  tt(t, !0);
  const r = $k(t.api), n = Zn(() => Array.isArray(t.api.bootLog) ? t.api.bootLog : []);
  let i = /* @__PURE__ */ q(He([])), s = /* @__PURE__ */ q(!0), o = /* @__PURE__ */ q(!0), a = /* @__PURE__ */ q(!1), l = /* @__PURE__ */ q(""), c = /* @__PURE__ */ q(He(r.promptPath())), u = /* @__PURE__ */ q(!1), f = /* @__PURE__ */ q(0), h = /* @__PURE__ */ q(0), m = /* @__PURE__ */ q(!1), p, v, g, _, y, b = 0, x = !1;
  function k() {
    v && (v.scrollTop = v.scrollHeight);
  }
  function T() {
    E(u, !1);
  }
  function P(z, K) {
    !y || !p || (y.style.left = Math.max(0, Math.min(p.clientWidth - 9, z)) + "px", y.style.top = Math.max(0, Math.min(p.clientHeight - 18, K)) + "px", E(m, !0));
  }
  function L() {
    const z = g;
    if (!z?.isConnected || !p) return;
    const K = document.createElement("canvas").getContext("2d");
    if (!K) return;
    K.font = getComputedStyle(z).font;
    const fe = z.getBoundingClientRect(), Ye = p.getBoundingClientRect(), It = z.selectionStart ?? z.value.length, $e = z.value.slice(0, It);
    P(fe.left - Ye.left + K.measureText($e).width - z.scrollLeft, fe.top - Ye.top + 1);
  }
  function R() {
    const z = g;
    if (!z || z.disabled) return;
    z.focus({ preventScroll: !0 });
    const K = z.value.length;
    try {
      z.setSelectionRange(K, K);
    } catch {
    }
    requestAnimationFrame(() => {
      x || L();
    });
  }
  function j(z) {
    z.length && E(i, [...d(i), ...z], !0);
  }
  async function W(z) {
    if (z.preventDefault(), d(a) || x) return;
    T();
    const K = d(l).trim();
    if (!K) {
      E(l, ""), await sr(), k(), R();
      return;
    }
    const fe = r.promptPath();
    E(a, !0);
    const Ye = await r.submit(K);
    x || (Ye.clear ? (E(i, [], !0), E(s, !!Ye.showBanner, !0), E(o, !1)) : (b += 1, j([{
      id: -b,
      kind: "command",
      text: K,
      promptPath: fe
    }, ...Ye.entries])), E(c, r.promptPath(), !0), E(l, ""), E(a, !1), await sr(), k(), R());
  }
  async function ie(z) {
    if (z.key === "ArrowUp") {
      const K = r.historyUp();
      if (K !== null) {
        z.preventDefault(), E(l, K, !0), await sr();
        const fe = d(l).length;
        try {
          g.setSelectionRange(fe, fe);
        } catch {
        }
        requestAnimationFrame(() => L());
      }
    } else if (z.key === "ArrowDown") {
      const K = r.historyDown();
      if (K !== null) {
        z.preventDefault(), E(l, K, !0), await sr();
        const fe = d(l).length;
        try {
          g.setSelectionRange(fe, fe);
        } catch {
        }
        requestAnimationFrame(() => L());
      }
    } else if (z.key === "Tab") {
      z.preventDefault();
      const K = g?.selectionStart ?? d(l).length, fe = r.complete(d(l), K);
      fe.printed && j([{
        id: -++b,
        kind: "muted",
        text: fe.printed
      }]), E(l, fe.value, !0), await sr();
      try {
        g.setSelectionRange(fe.cursor, fe.cursor);
      } catch {
      }
      k(), L();
    } else (z.ctrlKey || z.metaKey) && z.key.toLowerCase() === "l" ? (z.preventDefault(), E(i, [], !0), E(s, !1), E(o, !1), await sr(), k(), R()) : z.key === "Escape" && T();
  }
  function le(z) {
    z.key === "Escape" && T();
  }
  async function F(z) {
    if (_?.contains(z.target)) return;
    const K = g;
    if (!(!K || K.disabled)) {
      if (z.target === K) {
        requestAnimationFrame(() => L());
        return;
      }
      window.getSelection()?.toString() || R();
    }
  }
  function de(z) {
    d(u) && _ && !_.contains(z.target) && T();
  }
  function se() {
    L();
  }
  function _e(z) {
    z.target === g && L();
  }
  function ee(z) {
    z.target === g && L();
  }
  function ne(z) {
    if (z.preventDefault(), !p) return;
    const K = p.getBoundingClientRect();
    E(f, Math.max(4, Math.min(K.width - 196, z.clientX - K.left)), !0), E(h, Math.max(4, Math.min(K.height - 214, z.clientY - K.top)), !0), E(u, !0);
  }
  async function ce() {
    let z = window.getSelection()?.toString() || "";
    const K = g;
    if (!z && K && K.selectionStart !== K.selectionEnd && (z = K.value.slice(K.selectionStart ?? 0, K.selectionEnd ?? 0)), !z) {
      t.api.showToast("Select terminal text to copy.");
      return;
    }
    try {
      await navigator.clipboard.writeText(z), t.api.showToast("Copied selected text.");
    } catch {
      const fe = document.createElement("textarea");
      fe.value = z, document.body.append(fe), fe.select();
      try {
        document.execCommand("copy"), t.api.showToast("Copied selected text.");
      } catch {
        t.api.showToast("Clipboard access was blocked.");
      }
      fe.remove();
    }
  }
  async function ye() {
    const z = g;
    if (z)
      try {
        const K = await navigator.clipboard.readText();
        z.focus();
        const fe = z.selectionStart ?? z.value.length, Ye = z.selectionEnd ?? z.value.length;
        z.setRangeText(K, fe, Ye, "end"), E(l, z.value, !0), requestAnimationFrame(() => L());
      } catch {
        t.api.showToast("Clipboard access was blocked. Use Ctrl+V in the prompt.");
      }
  }
  function xe() {
    if (!v) return;
    const z = document.createRange();
    z.selectNodeContents(v);
    const K = window.getSelection();
    K && (K.removeAllRanges(), K.addRange(z));
  }
  async function Ae(z) {
    T(), z === "copy" ? await ce() : z === "paste" ? await ye() : z === "select-all" ? xe() : z === "clear" ? (E(i, [], !0), E(s, !1), E(o, !1)) : z === "reset" && (E(i, [], !0), E(o, !1), E(s, !0), await sr(), k(), R()), (z === "copy" || z === "paste" || z === "select-all") && (await sr(), L());
  }
  function O(z) {
    const K = z.target.closest("[data-terminal-action]");
    K?.dataset.terminalAction && Ae(K.dataset.terminalAction);
  }
  Ir(() => {
    const z = () => {
      g === document.activeElement && L();
    };
    return window.addEventListener("resize", z), k(), R(), () => {
      x = !0, window.removeEventListener("resize", z);
    };
  });
  var G = Hk(), V = A(G), Q = A(V), he = (z) => {
    var K = Ck();
    H(z, K);
  };
  ue(Q, (z) => {
    d(s) && z(he);
  });
  var Pe = w(Q, 2), Je = (z) => {
    var K = nn(), fe = st(K);
    Qe(fe, 17, () => n, za, (Ye, It) => {
      var $e = Dk(), Ze = D($e, !0);
      X((ht) => C(Ze, ht), [() => Nk(d(It))]), H(Ye, $e);
    }), H(z, K);
  };
  ue(Pe, (z) => {
    d(o) && z(Je);
  });
  var Me = w(Pe, 2);
  Qe(Me, 17, () => d(i), (z) => z.id, (z, K) => {
    var fe = nn(), Ye = st(fe), It = (Ze) => {
      var ht = Lk(), kt = A(ht), Zr = w(A(kt), 2), Br = D(Zr, !0);
      Vt(), S(kt);
      var mn = w(kt, 2), jt = D(mn, !0);
      S(ht), X(() => {
        C(Br, d(K).promptPath), C(jt, d(K).text);
      }), H(Ze, ht);
    }, $e = (Ze) => {
      var ht = Rk(), kt = D(ht, !0);
      X(() => {
        ze(ht, 1, "terminal-result" + (d(K).kind === "error" ? " terminal-error" : d(K).kind === "muted" ? " terminal-muted" : d(K).kind === "hummingfetch" ? " hummingfetch-output" : "")), C(kt, d(K).text);
      }), H(Ze, ht);
    };
    ue(Ye, (Ze) => {
      d(K).kind === "command" ? Ze(It) : Ze($e, -1);
    }), H(z, fe);
  });
  var je = w(Me, 2), ct = A(je), Nt = w(A(ct), 2), zt = D(Nt, !0);
  Vt(), S(ct);
  var Tt = w(ct, 2);
  qe(Tt), at(Tt, (z) => g = z, () => g), S(je), S(V), at(V, (z) => v = z, () => v);
  var gt = w(V, 2);
  at(gt, (z) => _ = z, () => _);
  var Re = w(gt, 2);
  at(Re, (z) => y = z, () => y), S(G), at(G, (z) => p = z, () => p), X(() => {
    ze(je, 1, Cr(d(a) ? "console-form terminal-submitted-line" : "console-form")), C(zt, d(c)), Tt.disabled = d(a), ze(Tt, 1, Cr(d(a) ? "terminal-submitted-input" : void 0)), oe(gt, "hidden", !d(u)), Hn(gt, `left:${d(f) ?? ""}px;top:${d(h) ?? ""}px`), ze(Re, 1, Cr(d(m) ? "terminal-floating-cursor is-visible" : "terminal-floating-cursor"));
  }), M("contextmenu", G, ne), M("click", G, F), M("pointerdown", G, de), M("keydown", G, le), M("input", G, se), M("keyup", G, _e), M("focusin", G, ee), Xn("submit", je, W), M("keydown", Tt, ie), Nr(Tt, () => d(l), (z) => E(l, z)), M("click", gt, O), M("keydown", gt, le), H(e, G), rt();
}
yt([
  "contextmenu",
  "click",
  "pointerdown",
  "keydown",
  "input",
  "keyup",
  "focusin"
]);
var ha = /* @__PURE__ */ new Map(), jk = /* @__PURE__ */ U('<img alt=""/>'), Zk = /* @__PURE__ */ U('<button type="button" class="settings-picture-button">Remove picture</button>'), Bk = /* @__PURE__ */ U('<small class="settings-inline-note">Sign in first to save a profile picture.</small>'), Uk = /* @__PURE__ */ U('<p class="settings-avatar-error" role="alert"> </p>'), Wk = /* @__PURE__ */ U("<option> </option>"), Gk = /* @__PURE__ */ U('<button type="button"><i></i> </button>'), qk = /* @__PURE__ */ U('<button type="button"><img class="wall-swatch" alt="" loading="lazy" decoding="async"/> <b> </b></button>'), Vk = /* @__PURE__ */ U('<div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small> <button type="button" class="settings-link">Refresh</button></div>'), Jk = /* @__PURE__ */ U('<span class="settings-app-icon"><!></span>'), Yk = /* @__PURE__ */ U('<label><input type="checkbox"/> <span> </span></label>'), Kk = /* @__PURE__ */ U('<div class="settings-app-perms"></div>'), Xk = /* @__PURE__ */ U('<p class="settings-app-noperms">No permissions requested.</p>'), Qk = /* @__PURE__ */ U('<div class="settings-app-card"><div class="settings-app-head"><!> <div class="settings-app-title"><b> </b> <small> </small></div></div> <p> </p> <!> <div class="settings-app-actions"><button type="button">Open</button> <button type="button" class="settings-uninstall">Uninstall</button></div></div>'), e1 = /* @__PURE__ */ U('<div class="settings-apps"></div>'), t1 = /* @__PURE__ */ U('<p class="settings-apps-empty">No installed applications yet.</p>'), r1 = /* @__PURE__ */ U('<p class="settings-inline-note" id="disk-note"> </p>'), n1 = /* @__PURE__ */ U('<div class="settings-app"><aside class="settings-sidebar"><b>Settings</b><span class="active">Appearance</span><span>Home taskbar</span><span>Files &amp; disk</span><span>Account</span><span>Applications</span><span>Network</span></aside> <div class="settings-page"><section class="settings-account"><h2>Account</h2> <div class="settings-account-row"><span class="settings-account-avatar" aria-hidden="true"><!></span> <div class="settings-account-info"><b> </b> <small> </small></div> <button type="button" class="settings-signin" data-action="signin"> </button></div> <div class="settings-picture-actions"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden=""/> <button type="button" class="settings-picture-button"> </button> <!> <!></div> <!> <div class="setting-check settings-fixed-row"><span><b>Login screen when HummingOS opens</b><small>Signing in is always required.</small></span> <span class="settings-fixed-badge">Always on</span></div> <p>Signing in is required. Logging out locks the desktop.</p> <label class="setting-check settings-select-row"><span><b>Automatic locking</b><small>Lock the desktop to the login screen after this time without activity. Choose Off to disable automatic locking.</small></span> <select id="auto-lock-minutes"></select></label></section> <section><h2>Appearance</h2> <p>Choose a theme.</p> <div class="theme-grid"></div> <label class="setting-range"><span><b>Accent color</b><small>Highlight color for buttons, links and selected items.</small></span> <input type="color" id="accent-color"/></label> <label class="setting-check settings-select-row"><span><b>Text size</b><small>Scale text in the desktop and apps.</small></span> <select id="font-scale"><option>Small (90%)</option><option>Normal (100%)</option><option>Large (110%)</option><option>Extra large (120%)</option></select></label> <label class="setting-check settings-select-row"><span><b>Desktop zoom</b><small>Scale the whole desktop.</small></span> <select id="zoom-level"><option>80%</option><option>90%</option><option>100%</option><option>110%</option><option>125%</option></select></label> <label class="setting-check"><span><b>Animations</b><small>Animate windows, menus and panels.</small></span> <input id="animations" type="checkbox"/></label></section> <section><h2>Desktop background</h2> <p>Choose a desktop background.</p> <div class="wall-grid"></div> <div class="wall-apply-row"><span> </span> <button type="button" data-wall-apply="">Apply</button></div></section> <section><h2>Home taskbar</h2> <div class="theme-grid taskbar-mode-grid"><button type="button" data-taskbar-mode="docked"><i class="swatch docked"></i>Docked</button> <button type="button" data-taskbar-mode="floating"><i class="swatch floating"></i>Floating island</button></div> <label class="setting-check"><span><b>Liquid glass</b><small>Use a clear, blurred glass panel with a bright top edge.</small></span> <input id="taskbar-liquid-glass" type="checkbox"/></label> <label class="setting-check"><span><b>Automatically hide Home taskbar</b><small>Move the pointer to the bottom edge to reveal it.</small></span> <input id="taskbar-autohide" type="checkbox"/></label> <label class="setting-range"><span><b>Taskbar transparency</b><small>Increase the percentage to make the panel more transparent.</small></span> <input id="taskbar-transparency" type="range" min="0" max="80" step="1"/> <output id="taskbar-transparency-value"> </output></label> <label class="setting-check settings-select-row"><span><b>Icon size</b><small>Change the size of taskbar and launcher icons.</small></span> <select id="taskbar-icon-size"><option>Small</option><option>Normal</option><option>Large</option></select></label> <label class="setting-check settings-select-row"><span><b>Menu corner style</b><small>Choose corners for the application launcher and panels.</small></span> <select id="launcher-shape"><option>Square</option><option>Rounded</option></select></label> <label class="setting-check"><span><b>Show clock</b><small>Show the time and date on the taskbar.</small></span> <input id="taskbar-show-clock" type="checkbox"/></label> <label class="setting-check"><span><b>Show seconds in clock</b><small>Show seconds in the taskbar and lock screen clock.</small></span> <input id="taskbar-show-seconds" type="checkbox"/></label> <label class="setting-check"><span><b>24-hour clock</b><small>Use a 24-hour time format.</small></span> <input id="clock-24h" type="checkbox"/></label></section> <section><h2>Desktop</h2> <label class="setting-check"><span><b>Show desktop icons</b><small>Show application icons on the desktop.</small></span> <input id="show-desktop-icons" type="checkbox"/></label> <label class="setting-check"><span><b>Reduce motion</b><small>Shorten transitions and animations.</small></span> <input id="reduce-motion" type="checkbox"/></label> <div class="settings-action-row"><button type="button" class="settings-startup">Reset desktop settings</button></div></section> <section><h2>Browser opening</h2> <label class="field"><b>Open Browser in</b> <select id="browser-open-mode"><option>Normal page</option><option>about:blank</option><option>blob:</option></select></label> <label class="setting-check"><span><b>Automatically use this opening mode</b><small>Apply the selected wrapper every time Browser opens.</small></span> <input id="browser-auto-open" type="checkbox"/></label> <p>Changes apply the next time Browser opens.</p></section> <section><h2>Applications</h2> <p>Install <b>.hmng</b> executables or HTML apps. They appear in the launcher.</p> <div class="settings-app-actions"><input type="file" accept=".hmng,application/x-hummingos-package" hidden=""/> <input type="file" accept=".html,.htm,text/html" hidden=""/> <button type="button" class="settings-startup">Install .hmng package</button> <button type="button" class="settings-startup">Import HTML app</button></div> <!> <!></section> <section><h2>Files &amp; disk</h2> <p>Open <b>Root file system</b> in Files to browse and edit desktop, app and cache files.</p> <label class="setting-range"><span><b>Disk size</b><small>Set the virtual disk size. The browser sets the real storage limit for this site.</small></span> <input id="disk-size" type="number" min="1" max="1024" step="1"/> <output>GB</output></label> <div class="settings-action-row"><button type="button" class="settings-startup" id="disk-apply"> </button> <button type="button" class="settings-startup">Refresh storage</button></div> <!> <div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small></div> <div class="settings-action-row"><button type="button" class="settings-startup settings-logout">Clear browser data</button></div></section> <section><h2>Network</h2> <p>Connection details come from the browser.</p> <dl class="settings-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Origin</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div></dl></section> <section><h2>About this desktop</h2> <p>HummingOS stores desktop files, apps, accounts, settings and caches in this browser. The browser provides the network connection and the application engine.</p> <div class="settings-action-row"><button type="button" data-action="logout" class="settings-startup settings-logout" title="Lock HummingOS and return to the login screen">Log out / Lock screen</button> <button type="button" data-action="startup" class="settings-startup">Return to startup</button></div></section></div></div>');
function i1(e, t) {
  tt(t, !0);
  let r = rs(t, "controller", 7), n = /* @__PURE__ */ q(null);
  const i = /* @__PURE__ */ Ie(() => d(n) ?? r().prefs.wallpaper);
  let s = /* @__PURE__ */ q(He({})), o, a, l, c = /* @__PURE__ */ q(""), u = /* @__PURE__ */ q(!1), f = /* @__PURE__ */ q(null), h = /* @__PURE__ */ q(!1), m = /* @__PURE__ */ q(null), p = /* @__PURE__ */ q(10), v = /* @__PURE__ */ q(!1), g = /* @__PURE__ */ q(""), _ = /* @__PURE__ */ q("#2f7fb8");
  const y = /* @__PURE__ */ Ie(() => r().activeAccount), b = /* @__PURE__ */ Ie(() => r().apps.filter((I) => I.source !== "builtin")), x = /* @__PURE__ */ Ie(() => !d(f)?.quota || !d(f)?.usage ? 0 : Math.min(100, Math.round(d(f).usage / d(f).quota * 1e3) / 10));
  function k(I) {
    const J = Number(I) || 0;
    return J < 1024 ? J + " B" : J < 1048576 ? (J / 1024).toFixed(1) + " KB" : J < 1073741824 ? (J / 1048576).toFixed(1) + " MB" : (J / 1073741824).toFixed(2) + " GB";
  }
  async function T(I, J) {
    if (d(s)[I]) return;
    const te = ha.get(I);
    if (te) {
      E(s, {
        ...d(s),
        [I]: te
      }, !0);
      return;
    }
    const ae = Fd(I);
    try {
      if (typeof createImageBitmap == "function") {
        const it = await fetch(`./assets/wallpapers/${J}`, { cache: "force-cache" });
        if (!it.ok) throw new Error("HTTP " + it.status);
        const er = await it.blob(), vr = await createImageBitmap(er, {
          resizeWidth: 360,
          resizeHeight: 204,
          resizeQuality: "low"
        }), tr = document.createElement("canvas");
        tr.width = vr.width, tr.height = vr.height;
        const as = tr.getContext("2d", { alpha: !1 });
        if (as) {
          as.drawImage(vr, 0, 0, tr.width, tr.height), vr.close?.();
          let En = await new Promise((Pr) => tr.toBlob(Pr, "image/webp", 0.58));
          if (En || (En = await new Promise((Pr) => tr.toBlob(Pr, "image/jpeg", 0.58))), En) {
            const Pr = URL.createObjectURL(En);
            ha.set(I, Pr), E(s, {
              ...d(s),
              [I]: Pr
            }, !0);
            return;
          }
        }
        vr.close?.();
      }
      ha.set(I, ae), E(s, {
        ...d(s),
        [I]: ae
      }, !0);
    } catch {
      E(s, {
        ...d(s),
        [I]: ae
      }, !0);
    }
  }
  async function P() {
    try {
      E(f, await r().storage?.storageEstimate?.() || null, !0);
    } catch {
      E(f, null);
    }
    try {
      E(m, await navigator.storage?.persisted?.() ?? null, !0);
    } catch {
    }
    if (!d(g)) {
      const I = Math.max(10, Math.round((d(f)?.quota || 0) / 1073741824 * 10) / 10);
      E(p, r().prefs.virtualDiskGb || I, !0);
    }
  }
  async function L() {
    E(v, !0), E(g, "");
    const I = Math.max(1, Math.min(1024, Number(d(p)) || 10));
    E(p, I, !0);
    try {
      navigator.storage?.persist && await navigator.storage.persist(), E(m, await navigator.storage?.persisted?.() ?? d(m), !0);
      const J = r().storage;
      J?.setSystemMetadata && await J.setSystemMetadata("virtualDiskGb", I), r().prefs.virtualDiskGb = I, r().savePrefs(), E(f, await r().storage?.storageEstimate?.() || d(f), !0);
      const te = (d(f)?.quota || 0) / 1073741824;
      E(g, `Disk size set to ${I} GB in HummingOS. This browser allows about ${te.toFixed(1)} GB of storage for this site, so the real limit is ${Math.min(I, te).toFixed(1)} GB.`);
    } catch (J) {
      E(g, J instanceof Error ? J.message : String(J), !0);
    } finally {
      E(v, !1);
    }
  }
  async function R() {
    if (await r().confirm({
      title: "Clear all HummingOS data?",
      message: "This removes files, apps, accounts and settings stored in this browser.",
      confirmLabel: "Clear data",
      danger: !0
    }))
      try {
        if (navigator.storage?.getDirectory) {
          const I = await navigator.storage.getDirectory();
          for await (const [J] of I.entries()) try {
            await I.removeEntry(J, { recursive: !0 });
          } catch {
          }
        }
        r().showToast("Browser data cleared. Reload to start fresh.");
      } catch (I) {
        r().showToast(I instanceof Error ? I.message : String(I), "error");
      }
  }
  Ir(() => {
    let I = !1;
    return (async () => {
      for (const J of ji) {
        if (I) return;
        await T(J.id, J.file);
      }
    })(), P(), (async () => {
      try {
        const J = r().storage, te = Number(await J?.getSystemMetadata?.("virtualDiskGb", 0));
        te > 0 ? E(p, te, !0) : E(p, r().prefs.virtualDiskGb || d(p), !0), E(_, r().prefs.accentColor || "#2f7fb8", !0);
      } catch {
      }
    })(), () => {
      I = !0;
    };
  });
  function j() {
    r().setWallpaper(d(i)), r().showToast("Desktop background applied");
  }
  async function W(I) {
    const J = I.currentTarget, te = J.files?.[0];
    if (J.value = "", !(!te || !d(y))) {
      E(c, ""), E(u, !0);
      try {
        await r().updateAvatar(d(y).id, te);
      } catch (ae) {
        E(c, ae instanceof Error ? ae.message : String(ae), !0);
      } finally {
        E(u, !1);
      }
    }
  }
  async function ie() {
    if (d(y)) {
      E(c, "");
      try {
        await r().removeAvatar(d(y).id);
      } catch (I) {
        E(c, I instanceof Error ? I.message : String(I), !0);
      }
    }
  }
  async function le(I) {
    const J = I.currentTarget, te = J.files?.[0];
    if (J.value = "", !!te) {
      E(h, !0);
      try {
        const ae = new Uint8Array(await te.arrayBuffer());
        await r().promptInstallHmng(ae, te.name);
      } catch (ae) {
        r().showToast(ae instanceof Error ? ae.message : String(ae), "error");
      } finally {
        E(h, !1);
      }
    }
  }
  async function F(I) {
    const J = I.currentTarget, te = J.files?.[0];
    if (J.value = "", !!te)
      try {
        if (te.size > 4194304) throw new Error("HTML apps up to 4 MB can be imported here. Use an HMNG package for larger apps.");
        const ae = await te.text();
        await r().installHtmlText(ae, te.name);
      } catch (ae) {
        r().showToast(ae instanceof Error ? ae.message : String(ae), "error");
      }
  }
  function de(I, J) {
    const te = I.grantedPermissions || [], ae = te.includes(J) ? te.filter((it) => it !== J) : [...te, J];
    r().setAppPermissions(I.id, ae);
  }
  function se(I) {
    return I.runtime === "hmng" ? "HMNG executable" : "HTML application";
  }
  function _e(I) {
    r().prefs.taskbarTransparency = Math.max(0, Math.min(80, Number(I) || 0));
  }
  var ee = n1(), ne = w(A(ee), 2), ce = A(ne), ye = w(A(ce), 2), xe = A(ye), Ae = A(xe), O = (I) => {
    var J = jk();
    X(() => oe(J, "src", r().avatar)), H(I, J);
  }, G = (I) => {
    var J = Di();
    X((te) => C(J, te), [() => xs(r().displayName)]), H(I, J);
  };
  ue(Ae, (I) => {
    r().avatar ? I(O) : I(G, -1);
  }), S(xe);
  var V = w(xe, 2), Q = A(V), he = D(Q, !0), Pe = w(Q, 2), Je = D(Pe, !0);
  S(V);
  var Me = w(V, 2), je = D(Me, !0);
  S(ye);
  var ct = w(ye, 2), Nt = A(ct);
  at(Nt, (I) => o = I, () => o);
  var zt = w(Nt, 2), Tt = D(zt, !0), gt = w(zt, 2), Re = (I) => {
    var J = Zk();
    X(() => J.disabled = d(u)), M("click", J, ie), H(I, J);
  };
  ue(gt, (I) => {
    d(y)?.avatar && I(Re);
  });
  var z = w(gt, 2), K = (I) => {
    var J = Bk();
    H(I, J);
  };
  ue(z, (I) => {
    d(y) || I(K);
  }), S(ct);
  var fe = w(ct, 2), Ye = (I) => {
    var J = Uk(), te = D(J, !0);
    X(() => C(te, d(c))), H(I, J);
  };
  ue(fe, (I) => {
    d(c) && I(Ye);
  });
  var It = w(fe, 6), $e = w(A(It), 2);
  Qe($e, 21, () => j0, (I) => I.value, (I, J) => {
    var te = Wk(), ae = D(te, !0), it = {};
    X((er) => {
      C(ae, d(J).label), it !== (it = er) && (te.value = (te.__value = it) ?? "");
    }, [() => String(d(J).value)]), H(I, te);
  }), S($e);
  var Ze;
  Wn($e), S(It), S(ce);
  var ht = w(ce, 2), kt = w(A(ht), 4);
  Qe(kt, 21, () => H0, (I) => I.id, (I, J) => {
    var te = Gk(), ae = A(te), it = w(ae, 1, !0);
    S(te), X(() => {
      ze(te, 1, Cr(r().prefs.theme === d(J).id ? "selected" : "")), oe(te, "data-theme-choice", d(J).id), ze(ae, 1, `swatch ${d(J).id ?? ""}`), C(it, d(J).label);
    }), M("click", te, () => r().setTheme(d(J).id)), H(I, te);
  }), S(kt);
  var Zr = w(kt, 2), Br = w(A(Zr), 2);
  qe(Br), S(Zr);
  var mn = w(Zr, 2), jt = w(A(mn), 2), ui = A(jt);
  ui.value = ui.__value = "90";
  var fi = w(ui);
  fi.value = fi.__value = "100";
  var di = w(fi);
  di.value = di.__value = "110";
  var is = w(di);
  is.value = is.__value = "120", S(jt);
  var Bn;
  Wn(jt), S(mn);
  var hi = w(mn, 2), pr = w(A(hi), 2), Un = A(pr);
  Un.value = Un.__value = "80";
  var pi = w(Un);
  pi.value = pi.__value = "90";
  var vi = w(pi);
  vi.value = vi.__value = "100";
  var mi = w(vi);
  mi.value = mi.__value = "110";
  var $ = w(mi);
  $.value = $.__value = "125", S(pr);
  var Z;
  Wn(pr), S(hi);
  var pe = w(hi, 2), mt = w(A(pe), 2);
  qe(mt), S(pe), S(ht);
  var Ke = w(ht, 2), Xt = w(A(Ke), 4);
  Qe(Xt, 21, () => ji, (I) => I.id, (I, J) => {
    var te = qk(), ae = A(te), it = w(ae, 2), er = D(it, !0);
    S(te), X(() => {
      ze(te, 1, Cr(d(i) === d(J).id ? "selected" : "")), oe(te, "data-wall-choice", d(J).id), oe(ae, "src", d(s)[d(J).id] || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="), oe(ae, "data-wallpaper-preview", d(J).id), C(er, d(J).label);
    }), M("click", te, () => {
      E(n, d(J).id, !0);
    }), H(I, te);
  }), S(Xt);
  var Zt = w(Xt, 2), gn = A(Zt), wn = D(gn, !0), _n = w(gn, 2);
  S(Zt), S(Ke);
  var bn = w(Ke, 2), yn = w(A(bn), 2), kn = A(yn), Ne = w(kn, 2);
  S(yn);
  var nt = w(yn, 2), me = w(A(nt), 2);
  qe(me), S(nt);
  var Ee = w(nt, 2), Be = w(A(Ee), 2);
  qe(Be), S(Ee);
  var Ce = w(Ee, 2), De = w(A(Ce), 2);
  qe(De);
  var ut = w(De, 2), wt = D(ut);
  S(Ce);
  var St = w(Ce, 2), ft = w(A(St), 2), $t = A(ft);
  $t.value = $t.__value = "small";
  var Ct = w($t);
  Ct.value = Ct.__value = "normal";
  var Or = w(Ct);
  Or.value = Or.__value = "large", S(ft);
  var Sn;
  Wn(ft), S(St);
  var gi = w(St, 2), Qt = w(A(gi), 2), wi = A(Qt);
  wi.value = wi.__value = "square";
  var Ur = w(wi);
  Ur.value = Ur.__value = "rounded", S(Qt);
  var xn;
  Wn(Qt), S(gi);
  var _i = w(gi, 2), go = w(A(_i), 2);
  qe(go), S(_i);
  var wo = w(_i, 2), _o = w(A(wo), 2);
  qe(_o), S(wo);
  var Vl = w(wo, 2), bo = w(A(Vl), 2);
  qe(bo), S(Vl), S(bn);
  var yo = w(bn, 2), ko = w(A(yo), 2), So = w(A(ko), 2);
  qe(So), S(ko);
  var xo = w(ko, 2), Ao = w(A(xo), 2);
  qe(Ao), S(xo);
  var Gd = w(xo, 2), qd = D(Gd);
  S(yo);
  var Eo = w(yo, 2), To = w(A(Eo), 2), An = w(A(To), 2), Io = A(An);
  Io.value = Io.__value = "normal";
  var Oo = w(Io);
  Oo.value = Oo.__value = "about:blank";
  var Jl = w(Oo);
  Jl.value = Jl.__value = "blob", S(An);
  var ss;
  Wn(An), S(To);
  var Yl = w(To, 2), Po = w(A(Yl), 2);
  qe(Po), S(Yl), Vt(2), S(Eo);
  var Mo = w(Eo, 2), No = w(A(Mo), 4), zo = A(No);
  at(zo, (I) => a = I, () => a);
  var $o = w(zo, 2);
  at($o, (I) => l = I, () => l);
  var Co = w($o, 2), Kl = w(Co, 2);
  S(No);
  var Xl = w(No, 2), Vd = (I) => {
    var J = Vk(), te = A(J), ae = D(te), it = w(te, 2), er = D(it, !0), vr = w(it, 2);
    S(J), X((tr) => {
      Hn(ae, `width:${d(x)}%`), C(er, tr);
    }, [() => d(f)?.quota ? `${k(d(f).usage)} used of ${k(d(f).quota)}` : "Storage usage is not available."]), M("click", vr, () => {
      P();
    }), H(I, J);
  };
  ue(Xl, (I) => {
    r().storage?.storageEstimate && I(Vd);
  });
  var Jd = w(Xl, 2), Yd = (I) => {
    var J = e1();
    Qe(J, 21, () => d(b), (te) => te.id, (te, ae) => {
      var it = Qk(), er = A(it), vr = A(er), tr = (Bt) => {
        var rr = Jk(), bi = A(rr);
        ni(bi, { get app() {
          return d(ae);
        } }), S(rr), H(Bt, rr);
      }, as = /* @__PURE__ */ Ie(() => Rd(d(ae)));
      ue(vr, (Bt) => {
        d(as) && Bt(tr);
      });
      var En = w(vr, 2), Pr = A(En), gh = D(Pr, !0), wh = w(Pr, 2), _h = D(wh);
      S(En), S(er);
      var oc = w(er, 2), bh = D(oc, !0), ac = w(oc, 2), yh = (Bt) => {
        var rr = Kk();
        Qe(rr, 20, () => d(ae).permissions, (bi) => bi, (bi, yi) => {
          var ls = Yk(), cs = A(ls);
          qe(cs);
          var xh = w(cs, 2), Ah = D(xh, !0);
          S(ls), X((Eh, Th, Ih) => {
            oe(ls, "title", Eh), ir(cs, Th), C(Ah, Ih);
          }, [
            () => qa(yi)?.description || "",
            () => (d(ae).grantedPermissions || []).includes(yi),
            () => qa(yi)?.title || yi
          ]), M("change", cs, () => de(d(ae), yi)), H(bi, ls);
        }), S(rr), H(Bt, rr);
      }, kh = (Bt) => {
        var rr = Xk();
        H(Bt, rr);
      };
      ue(ac, (Bt) => {
        d(ae).permissions.length ? Bt(yh) : Bt(kh, -1);
      });
      var lc = w(ac, 2), cc = A(lc), Sh = w(cc, 2);
      S(lc), S(it), X((Bt, rr) => {
        C(gh, d(ae).name), C(_h, `v${d(ae).version ?? ""} · ${Bt ?? ""} · ${rr ?? ""}${d(ae).signed ? " · signed" : ""}`), C(bh, d(ae).description);
      }, [() => se(d(ae)), () => d(ae).source === "custom" ? "HTML/custom app" : d(ae).packageSize ? k(d(ae).packageSize) : "installed"]), M("click", cc, () => r().openApp(d(ae).id)), M("click", Sh, () => {
        r().uninstallApp(d(ae).id);
      }), H(te, it);
    }), S(J), H(I, J);
  }, Kd = (I) => {
    var J = t1();
    H(I, J);
  };
  ue(Jd, (I) => {
    d(b).length ? I(Yd) : I(Kd, -1);
  }), S(Mo);
  var Do = w(Mo, 2), Lo = w(A(Do), 4), Ro = w(A(Lo), 2);
  qe(Ro), Vt(2), S(Lo);
  var Ho = w(Lo, 2), os = A(Ho), Xd = D(os, !0), Qd = w(os, 2);
  S(Ho);
  var Ql = w(Ho, 2), eh = (I) => {
    var J = r1(), te = D(J, !0);
    X(() => C(te, d(g))), H(I, J);
  };
  ue(Ql, (I) => {
    d(g) && I(eh);
  });
  var Fo = w(Ql, 2), ec = A(Fo), th = D(ec), rh = w(ec, 2), nh = D(rh);
  S(Fo);
  var ih = w(Fo, 2), sh = D(ih);
  S(Do);
  var jo = w(Do, 2), tc = w(A(jo), 4), Zo = A(tc), oh = w(A(Zo)), ah = D(oh, !0);
  S(Zo);
  var Bo = w(Zo, 2), lh = w(A(Bo)), ch = D(lh, !0);
  S(Bo);
  var Uo = w(Bo, 2), uh = w(A(Uo)), fh = D(uh, !0);
  S(Uo);
  var Wo = w(Uo, 2), dh = w(A(Wo)), hh = D(dh, !0);
  S(Wo);
  var rc = w(Wo, 2), ph = w(A(rc)), vh = D(ph, !0);
  S(rc), S(tc), S(jo);
  var nc = w(jo, 2), ic = w(A(nc), 4), sc = A(ic), mh = w(sc, 2);
  S(ic), S(nc), S(ne), S(ee), X((I, J, te, ae) => {
    C(he, r().displayName), C(Je, d(y) ? "Signed in on this browser" : "Not signed in"), C(je, d(y) ? "Switch account" : "Sign in"), zt.disabled = !d(y) || d(u), C(Tt, d(u) ? "Saving picture…" : d(y)?.avatar ? "Change picture" : "Choose profile picture"), Ze !== (Ze = I) && ($e.value = ($e.__value = Ze) ?? "", Pn($e, Ze)), Ss(Br, d(_)), Bn !== (Bn = J) && (jt.value = (jt.__value = Bn) ?? "", Pn(jt, Bn)), Z !== (Z = te) && (pr.value = (pr.__value = Z) ?? "", Pn(pr, Z)), ir(mt, r().prefs.animations), C(wn, d(i) === r().prefs.wallpaper ? "Current background" : "Background selected — not applied yet"), _n.disabled = d(i) === r().prefs.wallpaper, ze(kn, 1, Cr(r().prefs.taskbarMode === "docked" ? "selected" : "")), ze(Ne, 1, Cr(r().prefs.taskbarMode === "floating" ? "selected" : "")), ir(me, r().prefs.taskbarLiquidGlass), ir(Be, r().prefs.taskbarAutoHide), Ss(De, r().prefs.taskbarTransparency), C(wt, `${r().prefs.taskbarTransparency ?? ""}%`), Sn !== (Sn = r().prefs.taskbarIconSize) && (ft.value = (ft.__value = Sn) ?? "", Pn(ft, Sn)), xn !== (xn = r().prefs.launcherShape) && (Qt.value = (Qt.__value = xn) ?? "", Pn(Qt, xn)), ir(go, r().prefs.taskbarShowClock), ir(_o, r().prefs.taskbarShowSeconds), ir(bo, r().prefs.clock24Hour), ir(So, r().prefs.showDesktopIcons), ir(Ao, r().prefs.reduceMotion), ss !== (ss = r().prefs.browserOpenMode) && (An.value = (An.__value = ss) ?? "", Pn(An, ss)), ir(Po, r().prefs.browserAutoOpenMode), Co.disabled = d(h), Kl.disabled = d(h), Ss(Ro, d(p)), os.disabled = d(v), C(Xd, d(v) ? "Applying…" : "Set disk size"), Hn(th, `width:${d(x)}%`), C(nh, `${ae ?? ""} · ${r().storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"}${d(m) === null ? "" : d(m) ? " · persistent" : " · best effort"}`), C(ah, r().networkInfo.protocol), C(ch, r().networkInfo.host || "Local file"), C(fh, r().networkInfo.origin), C(hh, r().networkInfo.proxy), C(vh, r().networkInfo.webSocket);
  }, [
    () => String(r().prefs.autoLockMinutes),
    () => String(r().prefs.fontScale),
    () => String(r().prefs.zoomLevel),
    () => d(f)?.quota ? `${k(d(f).usage)} used of ${k(d(f).quota)} available (${d(x)}%)` : "Storage usage is not available in this browser."
  ]), M("click", Me, () => r().switchAccount()), M("change", Nt, W), M("click", zt, () => o?.click()), M("change", $e, (I) => r().setAutoLockMinutes(Number(I.currentTarget.value))), M("input", Br, (I) => {
    E(_, I.currentTarget.value, !0), r().setPref("accentColor", d(_));
  }), M("change", jt, (I) => r().setPref("fontScale", Number(I.currentTarget.value))), M("change", pr, (I) => r().setPref("zoomLevel", Number(I.currentTarget.value))), M("change", mt, (I) => r().setPref("animations", I.currentTarget.checked)), M("click", _n, j), M("click", kn, () => r().setPref("taskbarMode", "docked")), M("click", Ne, () => r().setPref("taskbarMode", "floating")), M("change", me, (I) => r().setPref("taskbarLiquidGlass", I.currentTarget.checked)), M("change", Be, (I) => r().setPref("taskbarAutoHide", I.currentTarget.checked)), M("input", De, (I) => _e(Number(I.currentTarget.value))), M("change", De, () => r().savePrefs()), M("change", ft, (I) => r().setPref("taskbarIconSize", I.currentTarget.value)), M("change", Qt, (I) => r().setPref("launcherShape", I.currentTarget.value)), M("change", go, (I) => r().setPref("taskbarShowClock", I.currentTarget.checked)), M("change", _o, (I) => r().setPref("taskbarShowSeconds", I.currentTarget.checked)), M("change", bo, (I) => r().setPref("clock24Hour", I.currentTarget.checked)), M("change", So, (I) => r().setPref("showDesktopIcons", I.currentTarget.checked)), M("change", Ao, (I) => r().setReduceMotion(I.currentTarget.checked)), M("click", qd, () => {
    r().resetPrefs(), E(_, r().prefs.accentColor, !0), r().showToast("Desktop settings reset");
  }), M("change", An, (I) => {
    r().prefs.browserOpenMode = I.currentTarget.value, r().savePrefs();
  }), M("change", Po, (I) => {
    r().prefs.browserAutoOpenMode = I.currentTarget.checked, r().savePrefs();
  }), M("change", zo, le), M("change", $o, F), M("click", Co, () => a?.click()), M("click", Kl, () => l?.click()), M("input", Ro, (I) => {
    E(p, Number(I.currentTarget.value) || 10, !0);
  }), M("click", os, L), M("click", Qd, () => {
    P();
  }), M("click", sh, () => {
    R();
  }), M("click", sc, () => r().logout()), M("click", mh, () => r().returnToStartup()), H(e, ee), rt();
}
yt([
  "click",
  "change",
  "input"
]);
var s1 = /* @__PURE__ */ U('<div class="about-app"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/> <h2>HummingOS</h2> <p>Browser desktop · JavaScript mode</p> <dl><div><dt>Environment</dt><dd>JavaScript only</dd></div> <div><dt>Platform</dt><dd> </dd></div> <div><dt>Storage</dt><dd> </dd></div> <div><dt>Desktop</dt><dd>HummingOS shell (Svelte 5)</dd></div> <div><dt>Applications</dt><dd> </dd></div> <div><dt>Executables</dt><dd>HMNG packages · HTML apps</dd></div></dl> <p class="about-credit">Original code and materials by humming[bird]Tech. Used and modified under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p></div>');
function o1(e, t) {
  tt(t, !0);
  var r = s1(), n = w(A(r), 6), i = w(A(n), 2), s = w(A(i)), o = D(s);
  S(i);
  var a = w(i, 2), l = w(A(a)), c = D(l, !0);
  S(a);
  var u = w(a, 4), f = w(A(u)), h = D(f);
  S(u), Vt(2), S(n), Vt(2), S(r), X(() => {
    C(o, `HummingOS ${t.controller.version ?? ""}`), C(c, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), C(h, `${t.controller.apps.length ?? ""} registered`);
  }), H(e, r), rt();
}
var ci = [
  0,
  97,
  115,
  109,
  1,
  0,
  0,
  0
], a1 = [...ci], l1 = [
  ...ci,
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
], c1 = [
  ...ci,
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
], u1 = [
  ...ci,
  5,
  4,
  1,
  3,
  1,
  1
], f1 = [
  ...ci,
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
], d1 = [
  0,
  97,
  115,
  109,
  13,
  0,
  1,
  0
], h1 = [
  ...ci,
  5,
  3,
  1,
  4,
  1
];
function On(e) {
  try {
    return typeof WebAssembly > "u" || typeof WebAssembly.validate != "function" ? !1 : WebAssembly.validate(new Uint8Array(e));
  } catch {
    return !1;
  }
}
var pa = null;
function Zd(e = !1) {
  if (pa && !e) return pa;
  const t = typeof WebAssembly < "u", r = typeof SharedArrayBuffer < "u", n = typeof globalThis < "u" && globalThis.crossOriginIsolated === !0, i = {
    core: t && On(a1),
    gc: t && On(c1),
    simd: t && On(l1),
    threads: t && r && n && On(u1),
    exceptions: t && On(f1),
    componentModel: t && On(d1),
    memory64: t && On(h1),
    crossOriginIsolated: n
  };
  return pa = i, i;
}
function p1(e, t) {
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
    throw new B("HMNG_CAPABILITY", "No entry variant matches the capabilities of this browser.");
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
  throw new B("HMNG_MANIFEST_INVALID", "The manifest does not define an entry point.");
}
var va = {
  wasm: "core",
  "wasm-gc": "gc",
  "wasm-simd": "simd",
  "wasm-threads": "threads",
  "wasm-exceptions": "exceptions",
  "wasm-component": "componentModel"
}, v1 = /* @__PURE__ */ new Set([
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
function m1(e, t) {
  if (e.requiredRuntimes?.length) return e.requiredRuntimes;
  const r = /* @__PURE__ */ new Set();
  if (e.entry.html && r.add("html"), (e.entry.module || e.entry.worker) && r.add("esm"), e.entry.worker && r.add("worker"), e.entry.variant) for (const n of Object.values(e.entry.variant))
    n.html && r.add("html"), n.module && r.add("esm");
  for (const n of t?.modules || [])
    n.type.startsWith("wasm") && r.add("wasm"), (n.type === "wasm-gc" || n.type === "wasmgc") && r.add("wasm-gc"), n.type === "wasm-component" && r.add("wasm-component"), n.type === "webcomponent" && r.add("webcomponents");
  return Array.from(r);
}
function g1(e, t, r) {
  const n = [], i = [], s = !!(e.entry.variant && (e.entry.variant.default || e.entry.variant["no-wasm-gc"]));
  e.compatibility?.minRuntime && e0("1.0.0", e.compatibility.minRuntime) < 0 && (n.push("runtime"), i.push(`This application needs HummingOS runtime ${e.compatibility.minRuntime} or newer.`));
  for (const a of m1(e, r)) {
    if (a in va) {
      if (!t[va[a]]) {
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
    v1.has(a) || (n.push(a), i.push(`This application needs the "${a}" runtime, which this version of HummingOS does not support.`));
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
      c && (t[va[l]] || n.includes(l) || (s ? i.push(`${u} is not available in this browser; the fallback build will be used.`) : (n.push(l), i.push(`This application needs ${u}, which this browser does not support.`))));
  }
  return {
    ok: n.length === 0,
    missing: n,
    messages: i
  };
}
var w1 = [
  "app/",
  "index/",
  "META-INF/"
], _1 = /* @__PURE__ */ new Set([
  "mimetype",
  "hmng.json",
  "integrity.json"
]);
function Ou(e) {
  let t = String(e || "").replace(/\\/g, "/");
  for (; t.startsWith("./"); ) t = t.slice(2);
  return t = t.replace(/^\/+/, ""), !t || _1.has(t) || w1.some((r) => t.startsWith(r)) ? t : "app/" + t;
}
var b1 = 33554432;
function y1(e, t) {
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
async function k1(e, t) {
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
function S1(e) {
  const { host: t } = e, r = e.extras || {};
  let n = e.iframe, i = e.token, s = new Set(e.permissions || []), o = !1;
  const a = () => {
    try {
      return n.contentWindow;
    } catch {
      return null;
    }
  }, l = (p) => {
    if (o) return;
    const v = a();
    if (v)
      try {
        v.postMessage(p, "*");
      } catch {
      }
  }, c = (p, v) => {
    l({
      __hummingosEvent: !0,
      token: i,
      name: p,
      detail: v === void 0 ? null : v
    });
  }, u = (p) => {
    if (!s.has(p)) throw new B("HMNG_PERMISSION_DENIED", `Permission "${p}" is not granted to "${e.app.name}". Enable it in HummingOS application settings.`);
  }, f = async (p, v) => {
    switch (p) {
      case "window.setTitle":
        return t.window.setTitle(String(v.title ?? "").slice(0, 120)), !0;
      case "window.minimize":
        return t.window.minimize(), !0;
      case "window.maximize":
        return t.window.maximize(), !0;
      case "window.restore":
        return t.window.restore(), !0;
      case "window.close":
        return t.window.close(), !0;
      case "window.resize": {
        const g = Math.max(160, Math.min(8192, Math.round(Number(v.width) || 0))), _ = Math.max(160, Math.min(8192, Math.round(Number(v.height) || 0)));
        if (!Number.isFinite(g) || !Number.isFinite(_) || g <= 0 || _ <= 0) throw new B("HMNG_BAD_REQUEST", "Window size must be a positive number.");
        return t.window.resize(g, _), !0;
      }
      case "notify":
        return u("notifications"), t.notify(String(v.title ?? "").slice(0, 120), v.body === void 0 || v.body === null ? void 0 : String(v.body).slice(0, 400)), !0;
      case "storage.get": {
        u("storage");
        const g = await t.storage.get(String(v.key ?? ""));
        return { value: g === void 0 ? null : g };
      }
      case "storage.set":
        return u("storage"), await t.storage.set(String(v.key ?? ""), v.value === void 0 ? null : v.value), !0;
      case "storage.delete":
        return u("storage"), await t.storage.delete(String(v.key ?? "")), !0;
      case "storage.keys":
        return u("storage"), { keys: await t.storage.keys() };
      case "storage.clear":
        return u("storage"), await t.storage.clear(), !0;
      case "fs.readFile": {
        u("storage");
        const g = await t.files.read(String(v.path ?? ""));
        if (g == null) return { data: null };
        const _ = g instanceof Uint8Array ? g : new Uint8Array(g);
        return { data: Ki(_) };
      }
      case "fs.writeFile": {
        u("storage");
        const g = String(v.path ?? ""), _ = v.data === void 0 || v.data === null ? "" : String(v.data), y = v.encoding === "base64" ? Vs(_) : _;
        return await t.files.write(g, y), !0;
      }
      case "fs.list":
        return u("storage"), { entries: await t.files.list(v.prefix ? String(v.prefix) : void 0) };
      case "fs.remove":
        return u("storage"), await t.files.remove(String(v.path ?? "")), !0;
      case "downloads.save": {
        u("downloads");
        const g = v.data === void 0 || v.data === null ? "" : String(v.data), _ = v.encoding === "base64" ? Vs(g) : new TextEncoder().encode(g), y = new Blob([_], { type: String(v.mime || "application/octet-stream") });
        return t.download(String(v.name || "download").replace(/[\\/:*?"<>|]/g, "_"), y), !0;
      }
      case "clipboard.readText":
        return u("clipboard.read"), { text: await t.clipboard.readText() };
      case "clipboard.writeText":
        return u("clipboard.write"), await t.clipboard.writeText(String(v.text ?? "")), !0;
      case "apps.open":
        return u("apps"), t.openApp(String(v.appId ?? "")), !0;
      case "apps.send":
        return u("apps"), t.messages.send(String(v.targetAppId ?? ""), v.payload === void 0 ? null : v.payload), !0;
      case "account.get":
        return u("account"), { account: await t.account() };
      case "theme.get":
        return { theme: t.theme() };
      case "permissions.request": {
        const g = String(v.permission || "");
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
          g = new URL(String(v.url ?? ""));
        } catch {
          throw new B("HMNG_BAD_REQUEST", "Network requests need an absolute http or https URL.");
        }
        if (g.protocol !== "http:" && g.protocol !== "https:") throw new B("HMNG_PERMISSION_DENIED", `The "${g.protocol}" URL scheme is not allowed for network requests.`);
        if (r.allowedHosts && r.allowedHosts.length && !y1(g.hostname, r.allowedHosts)) throw new B("HMNG_PERMISSION_DENIED", `"${g.hostname}" is not in the allowed host list of this application.`);
        const _ = {};
        if (v.headers && typeof v.headers == "object") for (const [k, T] of Object.entries(v.headers)) _[k] = String(T);
        const y = {
          method: String(v.method || "GET").toUpperCase(),
          headers: _,
          body: v.body === null || v.body === void 0 ? null : String(v.body)
        }, b = r.fetch ? await r.fetch(g.href, y) : await k1(g.href, y), x = r.maxFetchBytes || b1;
        if (b.bytes.byteLength > x) throw new B("HMNG_BAD_REQUEST", "The network response is too large for a sandboxed application.");
        return {
          ok: b.ok,
          status: b.status,
          statusText: b.statusText,
          url: b.url,
          headers: b.headers,
          body: Ki(b.bytes)
        };
      }
      case "dialog.message": {
        const g = String(v.title ?? "").slice(0, 120), _ = String(v.text ?? "").slice(0, 2e3);
        return r.dialogMessage ? await r.dialogMessage(g, _) : t.notify(g || e.app.name, _), { ok: !0 };
      }
      default:
        throw new B("HMNG_BAD_REQUEST", `Unknown HummingOS SDK method: "${p}".`);
    }
  }, h = (p) => {
    if (o) return;
    const v = a();
    if (!v || p.source !== v) return;
    const g = p.data;
    if (!g || typeof g != "object" || g.__hummingos !== !0 || g.token !== i) return;
    const _ = g.id, y = String(g.method || ""), b = g.params && typeof g.params == "object" ? g.params : {};
    Promise.resolve().then(() => f(y, b)).then((x) => l({
      __hummingosReply: !0,
      token: i,
      id: _,
      ok: !0,
      result: x === void 0 ? null : x
    }), (x) => l({
      __hummingosReply: !0,
      token: i,
      id: _,
      ok: !1,
      error: {
        message: zf(x),
        code: cm(x) ? x.code : "HMNG_ERROR"
      }
    }));
  };
  window.addEventListener("message", h);
  const m = [];
  try {
    if (typeof t.onThemeChange == "function") {
      const p = t.onThemeChange((v) => c("theme", { theme: v }));
      typeof p == "function" && m.push(p);
    }
  } catch {
  }
  try {
    if (t.messages && typeof t.messages.subscribe == "function") {
      const p = t.messages.subscribe((v, g) => c("app-message", {
        from: v,
        payload: g
      }));
      typeof p == "function" && m.push(p);
    }
  } catch {
  }
  return {
    attach(p, v) {
      n = p, i = v;
    },
    setPermissions(p) {
      s = new Set(p || []), c("permissions", { permissions: Array.from(s) });
    },
    sendEvent: c,
    dispose() {
      if (!o) {
        o = !0, window.removeEventListener("message", h);
        for (const p of m.splice(0)) try {
          p();
        } catch {
        }
      }
    }
  };
}
function x1(e) {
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
  return A1.replace("__HUMMINGOS_CONFIG__", r);
}
var A1 = `(function () {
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
})();`, E1 = /(\b(?:import|export)\s+(?:[^'";]*?\s+from\s+)?)(['"])([^'"\n]+)\2/g, T1 = /(\bimport\s*\(\s*)(['"])([^'"\n]+)\2/g, I1 = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
function Xa(e, t, r) {
  const n = (s) => {
    if (!s) return s;
    if (s.startsWith("hmng:/")) return "hmng:/" + (s.slice(6).startsWith("app/") ? s.slice(6) : "app/" + s.slice(6).replace(/^\/+/, ""));
    if (!s.startsWith("./") && !s.startsWith("../") && !s.startsWith("/")) return s;
    const o = s.split("#")[0].split("?")[0], a = Od(t, o), l = [
      a,
      a + ".js",
      a + ".mjs",
      a + "/index.js"
    ];
    for (const c of l) if (c && r[c]) return "hmng:/" + c;
    return s;
  };
  let i = e.replace(E1, (s, o, a, l) => {
    const c = n(l);
    return c === l ? s : `${o}${a}${c}${a}`;
  });
  return i = i.replace(T1, (s, o, a, l) => {
    const c = n(l);
    return c === l ? s : `${o}${a}${c}${a}`;
  }), i;
}
function Zi(e, t) {
  return `data:${mo(e)};base64,${Ki(t[e])}`;
}
function Mn(e, t, r) {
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
  return i.startsWith("app/") ? s = i : i.startsWith("/") ? s = "app/" + i.replace(/^\/+/, "") : s = Od(t, i), s && r[s] ? s : null;
}
function Qa(e, t, r) {
  return e.replace(I1, (n, i, s) => {
    const o = Mn(s, t, r);
    return o ? `url("${Zi(o, r)}")` : n;
  });
}
function O1(e, t, r) {
  return e.split(",").map((n) => {
    const i = n.trim();
    if (!i) return i;
    const s = i.split(/\s+/), o = Mn(s[0], t, r);
    return o && (s[0] = Zi(o, r)), s.join(" ");
  }).join(", ");
}
function P1(e, t) {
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
  let f;
  if (r && n.length) {
    f = ["blob:", "data:"];
    for (const m of n) f.push(`https://${m}`, `http://${m}`);
  } else r ? f = [
    "blob:",
    "data:",
    "https:",
    "http:"
  ] : f = ["blob:", "data:"];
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
    `connect-src ${f.join(" ")}`,
    `worker-src ${u.join(" ")}`,
    `child-src ${u.join(" ")}`,
    `frame-src ${h.join(" ")}`,
    "object-src 'none'"
  ].join("; ");
}
var M1 = `(function () {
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
})();`;
function Bd() {
  const e = globalThis.crypto;
  if (e?.getRandomValues) {
    const t = /* @__PURE__ */ new Uint8Array(16);
    return e.getRandomValues(t), Array.from(t, (r) => r.toString(16).padStart(2, "0")).join("");
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function N1(e, t, r) {
  const n = wu(e.name), i = "hmng:/" + r;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${n}</title><style>html,body{margin:0;height:100%;font-family:system-ui,sans-serif}#hmng-root{height:100%}</style></head>
<body data-hmng-entry="${t}"><div id="hmng-root"></div>
<script type="module">import '${wu(i)}';<\/script>
</body>
</html>`;
}
function z1(e, t) {
  const r = e.head, n = r.querySelector("meta[charset]");
  let i = n || null;
  const s = n ? n.nextSibling : r.firstChild;
  for (const o of t)
    i ? r.insertBefore(o, i.nextSibling) : r.insertBefore(o, s), i = o;
}
function $1(e, t, r, n) {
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
    const m = h.getAttribute("href") || "", p = Mn(m, a, r);
    if (!p) {
      /^(https?:)?\/\//i.test(m) && h.remove();
      continue;
    }
    const v = s.createElement("style"), g = h.getAttribute("media");
    g && v.setAttribute("media", g), v.setAttribute("data-hmng-href", m), v.textContent = Qa(ar(r[p]), p, r), h.replaceWith(v);
  }
  for (const h of Array.from(s.querySelectorAll("style"))) h.textContent = Qa(h.textContent || "", a, r);
  for (const h of Array.from(s.querySelectorAll("script"))) {
    const m = h.getAttribute("src");
    if (m) {
      const g = Mn(m, a, r);
      if (!g) {
        /^(https?:)?\/\//i.test(m) && h.remove();
        continue;
      }
      const _ = String(h.getAttribute("type") || "").toLowerCase(), y = s.createElement("script");
      _ === "module" && y.setAttribute("type", "module");
      const b = ar(r[g]);
      y.textContent = _ === "module" || /^(text|application)\/(javascript|ecmascript)/.test(_) || !_ ? Xa(b, g, r) : b, h.replaceWith(y);
      continue;
    }
    const p = String(h.getAttribute("type") || "").toLowerCase(), v = h.textContent || "";
    (p === "module" || /\bimport\s*[({'"]/.test(v)) && (h.textContent = Xa(v, a, r));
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
  ]) for (const p of Array.from(s.querySelectorAll(`${h}[${m}]`))) {
    const v = Mn(p.getAttribute(m) || "", a, r);
    v && p.setAttribute(m, Zi(v, r));
  }
  for (const h of Array.from(s.querySelectorAll("link[href]"))) {
    if (String(h.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const m = Mn(h.getAttribute("href") || "", a, r);
    m && h.setAttribute("href", Zi(m, r));
  }
  for (const h of Array.from(s.querySelectorAll("img[srcset], source[srcset]"))) {
    const m = h.getAttribute("srcset") || "";
    h.setAttribute("srcset", O1(m, a, r));
  }
  for (const h of Array.from(s.querySelectorAll("use, image"))) for (const m of ["href", "xlink:href"]) {
    const p = h.getAttribute(m);
    if (!p) continue;
    const v = p.indexOf("#"), g = v >= 0 ? p.slice(0, v) : p, _ = v >= 0 ? p.slice(v) : "", y = Mn(g, a, r);
    y && h.setAttribute(m, Zi(y, r) + _);
  }
  const l = s.createElement("meta");
  l.setAttribute("http-equiv", "Content-Security-Policy"), l.setAttribute("content", n.csp);
  const c = s.createElement("script");
  c.setAttribute("type", "application/json"), c.setAttribute("id", "hmng-vfs"), c.textContent = n.payloadJson;
  const u = s.createElement("script");
  u.setAttribute("data-hmng", "bootstrap"), u.textContent = M1;
  const f = s.createElement("script");
  return f.setAttribute("data-hmng", "sdk"), f.textContent = n.sdkSource, z1(s, [
    l,
    c,
    u,
    f
  ]), `<!doctype html>
` + s.documentElement.outerHTML;
}
function C1(e, t, r) {
  const n = {
    token: t,
    files: {},
    imports: r
  };
  for (const i of Object.keys(e).filter((s) => s.startsWith("app/")).sort()) {
    const s = e[i], o = mo(i), a = i.toLowerCase();
    a.endsWith(".css") ? n.files[i] = {
      encoding: "text",
      data: Qa(ar(s), i, e),
      mime: o
    } : /\.m?js$/i.test(a) ? n.files[i] = {
      encoding: "text",
      data: Xa(ar(s), i, e),
      mime: "text/javascript"
    } : Jy(i) && o !== "application/wasm" ? n.files[i] = {
      encoding: "text",
      data: ar(s),
      mime: o
    } : n.files[i] = {
      encoding: "base64",
      data: Ki(s),
      mime: o
    };
  }
  return n;
}
async function D1(e, t) {
  const r = {};
  for (const [n, i] of Object.entries(e.imports || {})) {
    let s = null;
    if (typeof t == "function" ? s = await t(i) : t && (s = t[i] ?? null), !s) throw new B("HMNG_UNSUPPORTED_RUNTIME", `This application needs the shared runtime module "${i}" for "${n}", but it is not available.`);
    r[n] = s;
  }
  return r;
}
function ql(e, t) {
  if (!t) return e.slice();
  const r = new Set(e);
  return Array.from(new Set(t.filter((n) => r.has(n))));
}
function Ud(e, t, r, n, i, s) {
  const { manifest: o, files: a, entry: l, features: c } = e, u = C1(a, n, i), f = JSON.stringify(u).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  let h;
  l.kind === "html" ? h = ar(a[l.path] || /* @__PURE__ */ new Uint8Array()) : h = N1(o, l.kind, l.path);
  const m = x1({
    token: n,
    app: {
      id: o.id,
      name: o.name,
      version: o.version
    },
    permissions: s,
    theme: L1(t.host),
    wasmFeatures: { ...c }
  }), p = $1(h, l.path, a, {
    manifest: o,
    csp: P1(o, s),
    payloadJson: f,
    sdkSource: m
  }), v = document.createElement("iframe");
  v.className = "hmng-app-frame", v.title = t.title || o.name || o.id, v.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups allow-downloads"), v.setAttribute("allow", "fullscreen; autoplay; clipboard-read; clipboard-write"), v.dataset.hmngApp = o.id, v.style.cssText = "display:block;width:100%;height:100%;border:0;background:#fff;color-scheme:normal", t.container.appendChild(v);
  const g = {
    ...t.host,
    app: {
      id: o.id,
      name: o.name,
      version: o.version
    },
    permissions: s
  };
  let _;
  try {
    _ = S1({
      iframe: v,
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
    throw v.remove(), k;
  }
  const y = (k) => {
    try {
      if (k.source !== v.contentWindow) return;
    } catch {
      return;
    }
    const T = k.data;
    if (!(!T || T.__hummingosRuntime !== !0 || T.token !== n) && T.type === "error") {
      const P = String(T.message || "Application error");
      console.error(`[HMNG] ${o.name}: ${P}`), t.onError?.(P);
    }
  };
  window.addEventListener("message", y);
  let b = !1;
  const x = {
    iframe: v,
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
      _.sendEvent(k, T);
    },
    setPermissions(k) {
      const T = ql(o.permissions, k);
      g.permissions = T, _.setPermissions(T);
    },
    dispose() {
      if (!b) {
        b = !0, window.removeEventListener("message", y), _.dispose();
        try {
          v.src = "about:blank";
        } catch {
        }
        v.remove(), t.onDispose?.();
      }
    }
  };
  try {
    v.srcdoc = p;
  } catch (k) {
    throw x.dispose(), new B("HMNG_LAUNCH", `The application page could not be created: ${zf(k)}`);
  }
  return x;
}
function L1(e) {
  try {
    return e.theme ? e.theme() : "light";
  } catch {
    return "light";
  }
}
async function Wd(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || !(e.packageBytes instanceof Uint8Array)) throw new B("HMNG_BAD_REQUEST", "launchHmngApp needs package bytes.");
  if (!e.container) throw new B("HMNG_BAD_REQUEST", "launchHmngApp needs a container element.");
  const r = await Dn(e.packageBytes), n = Zd(), i = g1(r.manifest, n, r.moduleIndex);
  if (!i.ok) throw new B("HMNG_CAPABILITY", i.messages.join(" ") || "This application cannot run in this browser.");
  const s = p1(r.manifest.entry, n), o = await D1(r.manifest, e.sharedModules), a = {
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
  }, l = ql(r.manifest.permissions, e.permissions);
  return Ud(a, e, t, Bd(), o, l);
}
async function R1(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || typeof e.html != "string") throw new B("HMNG_BAD_REQUEST", "launchHtmlApp needs HTML content.");
  if (!e.container) throw new B("HMNG_BAD_REQUEST", "launchHtmlApp needs a container element.");
  const r = Ou(e.htmlBasePath || "app/index.html");
  if (!r.startsWith("app/")) throw new B("HMNG_UNSAFE_PATH", `HTML entry must be under app/: "${r}".`);
  const n = {};
  for (const [l, c] of Object.entries(e.files || {})) {
    const u = Ou(l);
    u.startsWith("app/") && (n[u] = typeof c == "string" ? vu(c) : new Uint8Array(c));
  }
  n[r] = vu(e.html);
  const i = Zd(), s = {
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
  }, a = ql(s.permissions, e.permissions);
  return Ud(o, e, t, Bd(), {}, a);
}
async function H1(e, t) {
  return import(
    /* @vite-ignore */
    new URL(`./assets/platform/${e}.js?v=${encodeURIComponent(t)}`, document.baseURI).href
  );
}
var F1 = /* @__PURE__ */ U('<div class="hmng-overlay" role="status">Loading App Studio…</div>'), j1 = /* @__PURE__ */ U('<div class="hmng-error" role="alert"><b>App Studio could not start</b> <p> </p> <button type="button">Close window</button></div>'), Z1 = /* @__PURE__ */ U('<div class="studio-host-wrap"><div class="studio-host"></div> <!> <!></div>');
function B1(e, t) {
  tt(t, !0);
  let r, n = /* @__PURE__ */ q(!0), i = /* @__PURE__ */ q(""), s = null, o = !1;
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
  function f(k) {
    return new TextDecoder().decode(k);
  }
  function h(k, T) {
    const P = /* @__PURE__ */ new Map(), L = /* @__PURE__ */ new Map();
    return {
      app: {
        id: k,
        name: T,
        version: "preview"
      },
      permissions: [],
      storage: {
        get: (R) => P.has(R) ? P.get(R) : null,
        set: (R, j) => {
          P.set(R, j);
        },
        delete: (R) => {
          P.delete(R);
        },
        keys: () => Array.from(P.keys()),
        clear: () => {
          P.clear();
        }
      },
      files: {
        read: (R) => L.get(R) || null,
        write: (R, j) => {
          L.set(R, typeof j == "string" ? new TextEncoder().encode(j) : j);
        },
        list: (R) => Array.from(L.keys()).filter((j) => !R || j.startsWith(R)),
        remove: (R) => {
          L.delete(R);
        }
      },
      notify: (R, j) => t.controller.notify(R, j),
      download: (R, j) => t.controller.downloadBlob(R, j),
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
  function m(k) {
    let T = null, P = null, L = !1;
    const R = () => {
      if (T && (T.remove(), T = null), P) {
        try {
          P.dispose();
        } catch {
        }
        P = null;
      }
      k.replaceChildren();
    }, j = {
      showHtml(ie) {
        L || (R(), T = document.createElement("iframe"), T.className = "aw-preview-frame", T.title = "App preview", T.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups"), T.style.cssText = "display:block;width:100%;height:100%;border:0;background:#fff", T.srcdoc = ie, k.append(T));
      },
      async showHmng(ie) {
        if (!L) {
          R();
          try {
            const le = await Dn(ie);
            if (L) return;
            const F = h(le.manifest.id, le.manifest.name);
            F.permissions = le.manifest.permissions.slice(), P = await Wd({
              packageBytes: ie,
              container: k,
              appId: le.manifest.id,
              title: le.manifest.name,
              permissions: le.manifest.permissions.slice(),
              host: F,
              sharedModules: t.controller.resolveSharedModule,
              dialogMessage: (de, se) => t.controller.notify(de, se),
              onError: (de) => console.error("[HummingOS App Studio preview] " + de)
            }), L && (P.dispose(), P = null);
          } catch (le) {
            throw le instanceof Error ? le : new Error(String(le));
          }
        }
      },
      dispose() {
        L = !0, R(), a.delete(W);
      }
    }, W = () => j.dispose();
    return a.add(W), j;
  }
  const p = {
    listApps: () => t.controller.apps.map(c),
    async readAppFiles(k) {
      const T = t.controller.appFor(k);
      if (!T) return null;
      const P = c(T);
      try {
        if (T.runtime === "html") {
          const R = [];
          for (const [j, W] of Object.entries(T.files || {})) typeof W == "string" && R.push({
            name: j,
            kind: u(j),
            content: W
          });
          return !R.length && typeof T.html == "string" && R.push({
            name: "index.html",
            kind: "text",
            content: T.html
          }), {
            info: P,
            files: R
          };
        }
        if (T.runtime === "hmng" && t.controller.storage?.appReadPackage) {
          const R = await t.controller.storage.appReadPackage(T.id);
          if (R) {
            const j = await Dn(new Uint8Array(await R.arrayBuffer())), W = [];
            for (const [ie, le] of Object.entries(j.files)) {
              const F = ie.replace(/^app\//, ""), de = u(F);
              W.push(de === "text" ? {
                name: F,
                kind: de,
                content: f(le)
              } : {
                name: F,
                kind: de
              });
            }
            return {
              info: P,
              files: W
            };
          }
        }
        const L = l[T.id];
        if (L) {
          const R = await fetch(`./assets/apps/${L}/index.html?v=${encodeURIComponent(t.controller.version)}`, { cache: "no-cache" });
          if (!R.ok) return {
            info: P,
            files: []
          };
          const j = [{
            name: "index.html",
            kind: "text",
            content: await R.text()
          }], W = T.icon || T.iconFallback || "";
          if (W && !/^data:/i.test(W)) {
            const ie = W.split("/").slice(-2).join("/");
            j.push({
              name: ie,
              kind: "image",
              url: W
            });
          }
          return {
            info: P,
            files: j
          };
        }
        return {
          info: P,
          files: []
        };
      } catch (L) {
        return console.warn("[HummingOS App Studio] Could not read app files", k, L), {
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
      const P = t.controller.windows.find((L) => L.appId === k && L.id !== t.win.id);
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
  Ir(async () => {
    try {
      const k = await H1("studio", t.controller.version);
      if (o) return;
      if (typeof k.mountAppStudio != "function") throw new Error("The App Studio module did not load correctly.");
      s = k.mountAppStudio(r, p), E(n, !1);
    } catch (k) {
      if (o) return;
      E(n, !1), E(i, k instanceof Error ? k.message : String(k), !0), console.error("[HummingOS] App Studio could not load", k);
    }
  }), ai(() => {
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
  var v = Z1(), g = A(v);
  at(g, (k) => r = k, () => r);
  var _ = w(g, 2), y = (k) => {
    var T = F1();
    H(k, T);
  };
  ue(_, (k) => {
    d(n) && !d(i) && k(y);
  });
  var b = w(_, 2), x = (k) => {
    var T = j1(), P = w(A(T), 2), L = D(P, !0), R = w(P, 2);
    S(T), X(() => C(L, d(i))), M("click", R, () => t.controller.closeWindow(t.win.id)), H(k, T);
  };
  ue(b, (k) => {
    d(i) && k(x);
  }), S(v), H(e, v), rt();
}
yt(["click"]);
var U1 = /* @__PURE__ */ U('<div class="hmng-overlay" role="status"> </div>'), W1 = /* @__PURE__ */ U('<div class="hmng-error" role="alert"><b> </b> <p> </p> <button type="button">Close window</button></div>'), G1 = /* @__PURE__ */ U('<div class="hmng-app-wrap"><div class="hmng-host"></div> <!> <!></div>');
function q1(e, t) {
  tt(t, !0);
  let r, n = /* @__PURE__ */ q(""), i = /* @__PURE__ */ q(!0), s = null, o = !1;
  const a = /* @__PURE__ */ Ie(() => t.app.grantedPermissions || []);
  an(() => {
    const p = d(a);
    try {
      s?.setPermissions(p.slice());
    } catch {
    }
  }), Ir(async () => {
    try {
      const p = t.controller.createHostBridge(t.app, d(a).slice(), t.win.id), v = (g) => {
        console.error("[HummingOS] " + t.app.name + " reported an error: " + g);
      };
      if (t.app.runtime === "hmng") {
        if (!t.controller.storage?.appReadPackage) throw new Error("Application storage is not available.");
        const g = await t.controller.storage.appReadPackage(t.app.id);
        if (!g) throw new Error("The application package is missing. Install the application again.");
        const _ = new Uint8Array(await g.arrayBuffer());
        if (o) return;
        s = await Wd({
          packageBytes: _,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          permissions: d(a).slice(),
          host: p,
          sharedModules: t.controller.resolveSharedModule,
          dialogMessage: (y, b) => t.controller.notify(y, b),
          onError: v
        });
      } else {
        const g = t.app.files && typeof t.app.files == "object" ? t.app.files : {}, _ = String(t.app.entry || "app/index.html").replace(/^app\//, "") || "index.html", y = typeof g[_] == "string" ? g[_] : typeof t.app.html == "string" && t.app.html ? t.app.html : typeof g["index.html"] == "string" ? g["index.html"] : "";
        if (!y.trim()) throw new Error("This HTML application has no entry page.");
        const b = {};
        for (const [x, k] of Object.entries(g))
          typeof k == "string" && (b["app/" + x.replace(/^\.?\//, "")] = k);
        if (b["app/" + _] = y, o) return;
        s = await R1({
          html: y,
          files: b,
          htmlBasePath: "app/" + _,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          window: t.app.window,
          host: p,
          dialogMessage: (x, k) => t.controller.notify(x, k),
          onError: v
        });
      }
      o ? (s?.dispose(), s = null) : E(i, !1);
    } catch (p) {
      if (o) return;
      E(i, !1), E(n, p instanceof Error ? p.message : String(p), !0), console.error("[HummingOS] " + t.app.name + " could not start", p);
    }
  }), ai(() => {
    o = !0;
    try {
      s?.dispose();
    } catch {
    }
    s = null;
  });
  var l = G1(), c = A(l);
  at(c, (p) => r = p, () => r);
  var u = w(c, 2), f = (p) => {
    var v = U1(), g = D(v);
    X(() => C(g, `Starting ${t.app.name ?? ""}…`)), H(p, v);
  };
  ue(u, (p) => {
    d(i) && !d(n) && p(f);
  });
  var h = w(u, 2), m = (p) => {
    var v = W1(), g = A(v), _ = D(g), y = w(g, 2), b = D(y, !0), x = w(y, 2);
    S(v), X(() => {
      C(_, `${t.app.name ?? ""} could not start`), C(b, d(n));
    }), M("click", x, () => t.controller.closeWindow(t.win.id)), H(p, v);
  };
  ue(h, (p) => {
    d(n) && p(m);
  }), S(l), X(() => oe(c, "data-hmng-host", t.app.id)), H(e, l), rt();
}
yt(["click"]);
var V1 = /* @__PURE__ */ U('<div class="os-app-missing">This application is not available.</div>');
function J1(e, t) {
  tt(t, !0);
  let r = rs(t, "controller", 7), n = /* @__PURE__ */ q(0);
  an(() => {
    r().files.length, E(n, d(n) + 1);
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
      r().files = u.map((f) => ({ ...f }));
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
    read: (u, f) => r().readLocal(u, f),
    write: (u, f) => r().writeLocal(u, f),
    download: (u, f) => r().downloadBlob(u, new Blob([f], { type: "text/plain;charset=utf-8" }))
  };
  an(() => {
    const u = r().storage;
    u && typeof u.readFile == "function" && (i.storage = u);
  });
  var s = nn(), o = st(s), a = (u) => {
    var f = nn(), h = st(f), m = (x) => {
      tk(x, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, p = (x) => {
      xk(x, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, v = (x) => {
      Tk(x, {});
    }, g = (x) => {
      var k = nn(), T = st(k);
      zv(T, () => t.win.id, (P) => {
        Fk(P, { get api() {
          return i;
        } });
      }), H(x, k);
    }, _ = (x) => {
      i1(x, { get controller() {
        return r();
      } });
    }, y = (x) => {
      o1(x, { get controller() {
        return r();
      } });
    }, b = (x) => {
      B1(x, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    };
    ue(h, (x) => {
      t.app.component === "browser" ? x(m) : t.app.component === "files" ? x(p, 1) : t.app.component === "calculator" ? x(v, 2) : t.app.component === "console" ? x(g, 3) : t.app.component === "settings" ? x(_, 4) : t.app.component === "about" ? x(y, 5) : t.app.component === "studio" && x(b, 6);
    }), H(u, f);
  }, l = (u) => {
    q1(u, {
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
    var f = V1();
    H(u, f);
  };
  ue(o, (u) => {
    t.app?.runtime === "builtin" ? u(a) : t.app ? u(l, 1) : u(c, -1);
  }), H(e, s), rt();
}
var Y1 = /* @__PURE__ */ U('<span class="os-window-app-icon"><!></span>'), K1 = /* @__PURE__ */ U('<section role="dialog"><header class="os-window-titlebar"><div class="os-window-caption"><!> <strong> </strong></div> <div class="os-window-controls"><button type="button" data-window-action="minimize" title="Minimize" aria-label="Minimize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5h8" stroke="currentColor" stroke-width="1.4"></path></svg></button> <button type="button" data-window-action="maximize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.4"></rect></svg></button> <button type="button" data-window-action="close" class="close" title="Close" aria-label="Close"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.4"></path></svg></button></div></header> <div class="os-window-body"><!></div></section>');
function X1(e, t) {
  tt(t, !0);
  const r = /* @__PURE__ */ Ie(() => t.controller.appFor(t.win.appId));
  let n, i = /* @__PURE__ */ q(!1), s = null, o = {
    width: t.win.width,
    height: t.win.height
  };
  function a(P) {
    if (P.button !== 0 || t.win.maximized) return;
    const L = P.target;
    if (L.closest("button") || L.closest(".humming-browser-tab") || L.closest(".humming-browser-tabbar")) return;
    t.controller.focusWindow(t.win.id);
    const R = P.currentTarget, j = {
      x: P.clientX,
      y: P.clientY,
      left: t.win.left,
      top: t.win.top
    };
    E(i, !0);
    try {
      R.setPointerCapture(P.pointerId);
    } catch {
    }
    const W = (le) => {
      le.pointerId === P.pointerId && t.controller.moveWindow(t.win.id, j.left + le.clientX - j.x, j.top + le.clientY - j.y);
    }, ie = (le) => {
      le.pointerId === P.pointerId && (E(i, !1), R.removeEventListener("pointermove", W), R.removeEventListener("pointerup", ie), R.removeEventListener("pointercancel", ie));
    };
    R.addEventListener("pointermove", W), R.addEventListener("pointerup", ie), R.addEventListener("pointercancel", ie);
  }
  function l() {
    typeof ResizeObserver > "u" || !n || (s = new ResizeObserver(() => {
      if (!n || t.win.maximized) return;
      const P = n.getBoundingClientRect(), L = Math.round(P.width), R = Math.round(P.height);
      Math.abs(L - t.win.width) < 2 && Math.abs(R - t.win.height) < 2 || L === o.width && R === o.height || (o = {
        width: L,
        height: R
      }, t.controller.resizeWindow(t.win.id, L, R));
    }), s.observe(n));
  }
  an(() => {
    n && !s && l();
  }), ai(() => {
    s?.disconnect(), s = null;
  });
  var c = K1();
  let u;
  var f = A(c), h = A(f), m = A(h), p = (P) => {
    var L = Y1(), R = A(L);
    ni(R, { get app() {
      return d(r);
    } }), S(L), X(() => oe(L, "data-app-icon", t.win.appId)), H(P, L);
  };
  ue(m, (P) => {
    d(r) && P(p);
  });
  var v = w(m, 2), g = D(v, !0);
  S(h);
  var _ = w(h, 2), y = A(_), b = w(y, 2), x = w(b, 2);
  S(_), S(f);
  var k = w(f, 2), T = A(k);
  J1(T, {
    get controller() {
      return t.controller;
    },
    get win() {
      return t.win;
    },
    get app() {
      return d(r);
    }
  }), S(k), S(c), at(c, (P) => n = P, () => n), X((P) => {
    u = ze(c, 1, "os-window", null, u, {
      maximized: t.win.maximized,
      minimized: t.win.minimized,
      dragging: d(i)
    }), oe(c, "data-app", t.win.appId), oe(c, "data-window", t.win.id), oe(c, "aria-label", t.win.title), Hn(c, P), C(g, t.win.title), oe(b, "title", t.win.maximized ? "Restore" : "Maximize"), oe(b, "aria-label", t.win.maximized ? "Restore" : "Maximize"), oe(k, "id", `body-${t.win.id}`);
  }, [() => `left:${t.win.left}px;top:${t.win.top}px;width:${t.win.width}px;height:${t.win.height}px;z-index:${t.win.z};min-width:${Math.max(290, d(r)?.window.minWidth || 0)}px;min-height:${Math.max(210, d(r)?.window.minHeight || 0)}px`]), M("pointerdown", c, () => t.controller.focusWindow(t.win.id)), M("pointerdown", f, a), M("dblclick", f, (P) => {
    P.target.closest("button,.humming-browser-tab,.humming-browser-tabbar") || t.controller.toggleMaximize(t.win.id);
  }), M("click", y, (P) => {
    P.stopPropagation(), t.controller.minimizeWindow(t.win.id);
  }), M("click", b, (P) => {
    P.stopPropagation(), t.controller.toggleMaximize(t.win.id);
  }), M("click", x, (P) => {
    P.stopPropagation(), t.controller.closeWindow(t.win.id);
  }), H(e, c), rt();
}
yt([
  "pointerdown",
  "dblclick",
  "click"
]);
var Q1 = /* @__PURE__ */ U('<img alt=""/>'), eS = /* @__PURE__ */ U('<button type="button"><span> </span><b> </b></button>'), tS = /* @__PURE__ */ U('<button class="os-launch-item" type="button"><span class="os-app-icon"><!></span> <b> </b> <small> </small></button>'), rS = /* @__PURE__ */ U('<p class="os-no-results"> </p>'), nS = /* @__PURE__ */ U('<section class="os-launcher" id="os-launcher" role="dialog" aria-label="Applications"><div class="os-menu-header"><button class="os-launch-user" id="os-user-button" type="button"><span class="os-user-avatar" id="os-user-avatar"><!></span> <span id="os-user-name"> </span></button> <label class="os-launch-search"><span>⌕</span> <input type="search" id="os-launch-search" placeholder="Search..." autocomplete="off" spellcheck="false"/></label> <button class="os-menu-close" type="button" aria-label="Close">×</button></div> <div class="os-menu-content"><aside class="os-launch-categories" id="os-launch-categories"></aside> <div class="os-launch-main"><div class="os-launch-section-heading" id="os-launch-section-heading"> </div> <div class="os-launch-grid" id="os-launch-grid"><!></div></div></div> <div class="os-launch-footer"><span>Applications</span> <div class="os-launch-footer-actions"><button type="button" data-action="logout" class="os-logout-button" title="Lock the desktop">Lock</button> <button type="button" data-action="startup">Startup</button></div></div></section>');
function iS(e, t) {
  tt(t, !0);
  let r = rs(t, "controller", 7), n, i;
  const s = /* @__PURE__ */ Ie(() => {
    const ee = r().launcherQuery.trim().toLowerCase();
    return r().apps.filter((ne) => ee ? `${ne.name} ${ne.description} ${ne.category}`.toLowerCase().includes(ee) : r().launcherCategory === "Favorites" ? ne.favorite : r().launcherCategory === "All Applications" || ne.category === r().launcherCategory);
  }), o = /* @__PURE__ */ Ie(() => r().launcherQuery.trim() ? "Search Results" : r().launcherCategory);
  function a() {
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
  function l(ee) {
    r().launcherCategory = ee, r().launcherQuery = "", a();
  }
  an(() => {
    r().launcherOpen && a();
  });
  var c = nS(), u = A(c), f = A(u), h = A(f), m = A(h), p = (ee) => {
    var ne = Q1();
    X(() => oe(ne, "src", r().avatar)), H(ee, ne);
  }, v = (ee) => {
    var ne = Di();
    X((ce) => C(ne, ce), [() => (r().displayName || "H").charAt(0).toUpperCase()]), H(ee, ne);
  };
  ue(m, (ee) => {
    r().avatar ? ee(p) : ee(v, -1);
  }), S(h);
  var g = w(h, 2), _ = D(g, !0);
  S(f);
  var y = w(f, 2), b = w(A(y), 2);
  qe(b), at(b, (ee) => n = ee, () => n), S(y);
  var x = w(y, 2);
  S(u);
  var k = w(u, 2), T = A(k);
  Qe(T, 21, () => F0, (ee) => ee.id, (ee, ne) => {
    var ce = eS();
    let ye;
    var xe = A(ce), Ae = D(xe, !0), O = w(xe), G = D(O, !0);
    S(ce), X((V) => {
      oe(ce, "data-launch-category", d(ne).id), ye = ze(ce, 1, "", null, ye, { active: V }), C(Ae, d(ne).icon), C(G, d(ne).label);
    }, [() => !r().launcherQuery.trim() && r().launcherCategory === d(ne).id]), M("click", ce, () => l(d(ne).id)), H(ee, ce);
  }), S(T);
  var P = w(T, 2), L = A(P), R = D(L, !0), j = w(L, 2), W = A(j), ie = (ee) => {
    var ne = nn(), ce = st(ne);
    Qe(ce, 17, () => d(s), (ye) => ye.id, (ye, xe) => {
      var Ae = tS(), O = A(Ae), G = A(O);
      ni(G, { get app() {
        return d(xe);
      } }), S(O);
      var V = w(O, 2), Q = D(V, !0), he = w(V, 2), Pe = D(he, !0);
      S(Ae), X(() => {
        oe(Ae, "data-launch-app", d(xe).id), oe(O, "data-app-icon", d(xe).id), C(Q, d(xe).name), C(Pe, d(xe).description);
      }), M("click", Ae, () => r().openApp(d(xe).id)), H(ye, Ae);
    }), H(ee, ne);
  }, le = (ee) => {
    var ne = rS(), ce = D(ne, !0);
    X((ye) => C(ce, ye), [() => r().launcherQuery.trim() ? "No applications match your search." : "No applications in this category yet."]), H(ee, ne);
  };
  ue(W, (ee) => {
    d(s).length ? ee(ie) : ee(le, -1);
  }), S(j), S(P), S(k);
  var F = w(k, 2), de = w(A(F), 2), se = A(de), _e = w(se, 2);
  S(de), S(F), S(c), at(c, (ee) => i = ee, () => i), X(() => {
    oe(f, "title", r().activeAccount ? "Signed in as " + r().activeAccount.name : "Sign in"), C(_, r().displayName), C(R, d(o));
  }), M("click", f, () => r().switchAccount()), Nr(b, () => r().launcherQuery, (ee) => r().launcherQuery = ee), M("click", x, () => r().toggleLauncher(!1)), M("click", se, () => r().logout()), M("click", _e, () => r().returnToStartup()), H(e, c), rt();
}
yt(["click"]);
var Pu = /* @__PURE__ */ U("<span> </span>"), sS = /* @__PURE__ */ U('<span class="blank"></span>'), oS = /* @__PURE__ */ U('<section class="os-quick-panel" id="os-quick" role="dialog" aria-label="Quick settings"><div class="os-panel-heading"><strong>Quick settings</strong> <small> </small></div> <div class="os-quick-clock"><span class="os-quick-time"> </span> <span class="os-quick-date"> </span></div> <div class="os-quick-grid"><button type="button"><span>◐</span><b>Appearance</b><small> </small></button> <button type="button"><span>▧</span><b>Settings</b><small>Desktop settings</small></button> <button type="button"><span>◎</span><b>Browser</b><small>Open a window</small></button> <button type="button"><span>▤</span><b>Files</b><small>Workspace files</small></button></div> <div class="os-quick-section"><b>Calendar</b> <div class="os-quick-calendar"><div class="os-quick-calendar-head"><span> </span></div> <div class="os-quick-calendar-week"></div> <div class="os-quick-calendar-days"></div></div></div> <div class="os-quick-section"><b>Network</b> <dl class="os-quick-network"><div><dt>Protocol</dt><dd> </dd></div> <div><dt>Host</dt><dd> </dd></div> <div><dt>Proxy</dt><dd> </dd></div> <div><dt>WebSocket</dt><dd> </dd></div> <div><dt>State</dt><dd> </dd></div></dl></div> <div class="os-panel-foot"><span>JavaScript desktop</span><span> </span></div></section>');
function aS(e, t) {
  tt(t, !0);
  const r = /* @__PURE__ */ new Date(), n = r.getFullYear(), i = r.getMonth(), s = r.toLocaleDateString(void 0, {
    month: "long",
    year: "numeric"
  }), o = [
    "Mo",
    "Tu",
    "We",
    "Th",
    "Fr",
    "Sa",
    "Su"
  ], a = (new Date(n, i, 1).getDay() + 6) % 7, l = new Date(n, i + 1, 0).getDate(), c = [];
  for (let Re = 0; Re < a; Re++) c.push(null);
  for (let Re = 1; Re <= l; Re++) c.push(Re);
  for (; c.length % 7; ) c.push(null);
  function u(Re) {
    return String(Re).padStart(2, "0");
  }
  var f = oS(), h = A(f), m = w(A(h), 2), p = D(m, !0);
  S(h);
  var v = w(h, 2), g = A(v), _ = D(g), y = w(g, 2), b = D(y, !0);
  S(v);
  var x = w(v, 2), k = A(x), T = w(A(k), 2), P = D(T, !0);
  S(k);
  var L = w(k, 2), R = w(L, 2), j = w(R, 2);
  S(x);
  var W = w(x, 2), ie = w(A(W), 2), le = A(ie), F = A(le), de = D(F, !0);
  S(le);
  var se = w(le, 2);
  Qe(se, 21, () => o, za, (Re, z) => {
    var K = Pu(), fe = D(K, !0);
    X(() => C(fe, d(z))), H(Re, K);
  }), S(se);
  var _e = w(se, 2);
  Qe(_e, 21, () => c, za, (Re, z) => {
    var K = nn(), fe = st(K), Ye = ($e) => {
      var Ze = sS();
      H($e, Ze);
    }, It = ($e) => {
      var Ze = Pu(), ht = D(Ze, !0);
      X((kt) => {
        ze(Ze, 1, kt), C(ht, d(z));
      }, [() => Cr(d(z) === r.getDate() ? "today" : "")]), H($e, Ze);
    };
    ue(fe, ($e) => {
      d(z) === null ? $e(Ye) : $e(It, -1);
    }), H(Re, K);
  }), S(_e), S(ie), S(W);
  var ee = w(W, 2), ne = w(A(ee), 2), ce = A(ne), ye = w(A(ce)), xe = D(ye);
  S(ce);
  var Ae = w(ce, 2), O = w(A(Ae)), G = D(O, !0);
  S(Ae);
  var V = w(Ae, 2), Q = w(A(V)), he = D(Q, !0);
  S(V);
  var Pe = w(V, 2), Je = w(A(Pe)), Me = D(Je, !0);
  S(Pe);
  var je = w(Pe, 2), ct = w(A(je)), Nt = D(ct, !0);
  S(je), S(ne), S(ee);
  var zt = w(ee, 2), Tt = w(A(zt)), gt = D(Tt, !0);
  S(zt), S(f), X((Re, z, K) => {
    C(p, t.controller.clock.date), C(_, `${Re ?? ""}:${z ?? ""}`), C(b, K), C(P, t.controller.prefs.theme === "light" ? "Light theme" : "Dark theme"), C(de, s), C(xe, `${t.controller.networkInfo.protocol ?? ""}${t.controller.networkInfo.secure ? " (secure)" : ""}`), C(G, t.controller.networkInfo.host || "Local file"), C(he, t.controller.networkInfo.proxy), C(Me, t.controller.networkInfo.webSocket), C(Nt, t.controller.networkInfo.online ? "Online" : "Offline"), C(gt, t.controller.networkInfo.origin);
  }, [
    () => u(r.getHours()),
    () => u(r.getMinutes()),
    () => r.toLocaleDateString(void 0, {
      weekday: "long",
      day: "numeric",
      month: "long"
    })
  ]), M("click", k, () => t.controller.setTheme(t.controller.prefs.theme === "light" ? "night" : "light")), M("click", L, () => t.controller.openApp("settings")), M("click", R, () => t.controller.openApp("browser")), M("click", j, () => t.controller.openApp("files")), H(e, f), rt();
}
yt(["click"]);
var lS = /* @__PURE__ */ U('<section class="os-context-menu" id="os-context" role="menu"><button type="button" role="menuitem">Arrange icons to top</button> <button type="button" role="menuitem">Arrange icons to left</button> <button type="button" role="menuitem">Arrange icons to right</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Change wallpaper</button> <button type="button" role="menuitem">Refresh desktop</button></section>');
function cS(e, t) {
  tt(t, !0);
  let r, n = /* @__PURE__ */ q(0), i = /* @__PURE__ */ q(0);
  function s(h) {
    const m = t.controller.desktopApps.map((p) => p.id);
    t.controller.saveIconPositions(jd(m, h)), t.controller.closePanels();
  }
  Ir(() => {
    const h = Gl(), m = r?.offsetWidth || 200, p = r?.offsetHeight || 190;
    E(n, Math.round(Math.max(6, Math.min(t.controller.contextMenu.x, h.width - m - 6))), !0), E(i, Math.round(Math.max(6, Math.min(t.controller.contextMenu.y, h.height - p - 6))), !0);
  });
  var o = lS(), a = A(o), l = w(a, 2), c = w(l, 2), u = w(c, 4), f = w(u, 2);
  S(o), at(o, (h) => r = h, () => r), X(() => Hn(o, `left:${d(n)}px;top:${d(i)}px`)), M("click", a, () => s("top")), M("click", l, () => s("left")), M("click", c, () => s("right")), M("click", u, () => {
    t.controller.closePanels(), t.controller.openApp("settings");
  }), M("click", f, () => {
    t.controller.closePanels(), t.controller.showToast("Desktop refreshed");
  }), H(e, o), rt();
}
yt(["click"]);
var uS = /* @__PURE__ */ U('<button type="button"><span class="os-pinned-icon"><!></span></button>'), fS = /* @__PURE__ */ U('<span class="os-task-icon"><!></span>'), dS = /* @__PURE__ */ U('<button type="button"><!> <small> </small></button>'), hS = /* @__PURE__ */ U('<button type="button" class="os-tray-clock" title="Quick settings" aria-label="Quick settings and clock" data-quick-toggle=""><strong> </strong> <small> </small></button>'), pS = /* @__PURE__ */ U('<nav class="os-taskbar" aria-label="Home taskbar"><button class="os-start-button" type="button" aria-label="Applications"><img src="./assets/humming.png" alt=""/></button> <span class="os-task-separator"></span> <div class="os-pinned-apps"></div> <span class="os-task-separator"></span> <div class="os-running-apps" id="os-running-apps"></div> <div class="os-tray"><button type="button" class="os-tray-quick" title="Quick settings" aria-label="Quick settings" data-quick-toggle=""><span aria-hidden="true">◫</span></button> <!></div></nav>');
function vS(e, t) {
  tt(t, !0);
  var r = pS(), n = A(r), i = w(n, 4);
  Qe(i, 21, () => t.controller.pinnedApps, (u) => u.id, (u, f) => {
    var h = uS(), m = A(h), p = A(m);
    ni(p, { get app() {
      return d(f);
    } }), S(m), S(h), X(() => {
      oe(h, "data-open-app", d(f).id), oe(h, "title", d(f).name), oe(h, "aria-label", d(f).name), oe(m, "data-app-icon", d(f).id);
    }), M("click", h, () => t.controller.openApp(d(f).id)), H(u, h);
  }), S(i);
  var s = w(i, 4);
  Qe(s, 21, () => t.controller.windows, (u) => u.id, (u, f) => {
    const h = /* @__PURE__ */ Ie(() => t.controller.appFor(d(f).appId));
    var m = dS();
    let p;
    var v = A(m), g = (b) => {
      var x = fS(), k = A(x);
      ni(k, { get app() {
        return d(h);
      } }), S(x), X(() => oe(x, "data-app-icon", d(f).appId)), H(b, x);
    };
    ue(v, (b) => {
      d(h) && b(g);
    });
    var _ = w(v, 2), y = D(_, !0);
    S(m), X(() => {
      p = ze(m, 1, "os-running-item", null, p, {
        active: d(f).id === t.controller.focusedId,
        minimized: d(f).minimized
      }), oe(m, "data-task-window", d(f).id), oe(m, "title", d(f).title), C(y, d(f).title);
    }), M("click", m, () => t.controller.toggleTaskbarWindow(d(f).id)), H(u, m);
  }), S(s);
  var o = w(s, 2), a = A(o), l = w(a, 2), c = (u) => {
    var f = hS(), h = A(f), m = D(h, !0), p = w(h, 2), v = D(p, !0);
    S(f), X(() => {
      C(m, t.controller.clock.time), C(v, t.controller.clock.date);
    }), M("click", f, () => t.controller.toggleQuick()), H(u, f);
  };
  ue(l, (u) => {
    t.controller.prefs.taskbarShowClock && u(c);
  }), S(o), S(r), X((u) => {
    oe(r, "data-mode", t.controller.prefs.taskbarMode), oe(r, "data-liquid", u);
  }, [() => String(t.controller.prefs.taskbarLiquidGlass)]), M("click", n, () => t.controller.toggleLauncher()), M("click", a, () => t.controller.toggleQuick()), H(e, r), rt();
}
yt(["click"]);
var Mu = /* @__PURE__ */ U('<img alt=""/>'), mS = /* @__PURE__ */ U('<button type="button"><span class="os-lock-account-avatar"><!></span> <b> </b></button>'), gS = /* @__PURE__ */ U('<div class="os-lock-accounts" aria-label="Saved accounts"><!> <button type="button" class="os-lock-account os-lock-account-other" title="Sign in with another name"><span class="os-lock-account-avatar">＋</span> <b>Other user</b></button></div>'), wS = /* @__PURE__ */ U('<p class="os-lock-error" id="os-lock-error" role="alert"> </p>'), _S = /* @__PURE__ */ U('<section class="os-lock" id="os-lock" aria-label="Sign in"><div class="os-lock-brand"><img src="./assets/humminglogo.png" alt=""/><span>HummingOS</span></div> <div class="os-lock-clock"><strong> </strong><span> </span></div> <div class="os-lock-panel"><!> <div class="os-lock-avatar" id="os-lock-avatar" aria-hidden="true"><!></div> <h1 id="os-lock-title"> </h1> <p class="os-lock-subtitle" id="os-lock-subtitle"> </p> <form class="os-lock-form" id="os-lock-form" autocomplete="off"><label class="os-lock-field"><span>User name</span> <input id="os-lock-name" type="text" maxlength="40" placeholder="HummingOS user" autocomplete="off" spellcheck="false"/></label> <label class="os-lock-field"><span>Password</span> <input id="os-lock-password" type="password" maxlength="80" autocomplete="off"/></label> <!> <div class="os-lock-actions"><button type="submit" class="os-lock-submit"> </button></div></form></div></section>');
function bS(e, t) {
  tt(t, !0);
  let r = rs(t, "controller", 7), n = /* @__PURE__ */ q(He(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ q(""), s;
  const o = /* @__PURE__ */ Ie(() => r().lock.reason), a = /* @__PURE__ */ Ie(() => r().activeAccount), l = /* @__PURE__ */ Ie(() => r().accounts.find((V) => V.name.toLowerCase() === d(n).trim().toLowerCase()) || null), c = /* @__PURE__ */ Ie(() => d(l) || (d(n).trim() ? null : d(a))), u = /* @__PURE__ */ Ie(() => d(o) === "startup" && d(a) || d(o) === "lock" && d(a) ? "Welcome back, " + d(a).name : "Sign in to HummingOS"), f = /* @__PURE__ */ Ie(() => d(o) === "startup" ? "Sign in to open the desktop." : d(o) === "lock" ? "The desktop is locked. Sign in to continue." : "Sign in with your local profile.");
  async function h(V) {
    if (V.preventDefault(), r().lock.busy) return;
    const Q = d(n).replace(/\s+/g, " ").trim();
    if (!Q) {
      r().lock.error = "Enter a user name to sign in.", s?.focus({ preventScroll: !0 });
      return;
    }
    const he = r().accounts.find((Pe) => Pe.name.toLowerCase() === Q.toLowerCase());
    he ? await r().signInAccount(he.id) : await r().signIn(Q), E(i, "");
  }
  function m() {
    E(n, ""), r().lock.error = "", sr().then(() => s?.focus({ preventScroll: !0 }));
  }
  an(() => {
    !r().lock.visible || r().lock.ask || requestAnimationFrame(() => {
      !r().lock.visible || !s || (s.focus({ preventScroll: !0 }), s.value && s.select());
    });
  }), Ir(() => {
    r().accounts.length === 0 && sr().then(() => s?.focus({ preventScroll: !0 }));
  });
  var p = _S(), v = w(A(p), 2), g = A(v), _ = D(g, !0), y = w(g), b = D(y, !0);
  S(v);
  var x = w(v, 2), k = A(x), T = (V) => {
    var Q = gS(), he = A(Q);
    Qe(he, 17, () => r().accounts, (Je) => Je.id, (Je, Me) => {
      var je = mS();
      let ct;
      var Nt = A(je), zt = A(Nt), Tt = (K) => {
        var fe = Mu();
        X(() => oe(fe, "src", d(Me).avatar)), H(K, fe);
      }, gt = (K) => {
        var fe = Di();
        X((Ye) => C(fe, Ye), [() => xs(d(Me).name)]), H(K, fe);
      };
      ue(zt, (K) => {
        d(Me).avatar ? K(Tt) : K(gt, -1);
      }), S(Nt);
      var Re = w(Nt, 2), z = D(Re, !0);
      S(je), X(() => {
        ct = ze(je, 1, "os-lock-account", null, ct, { selected: d(Me).id === r().activeAccountId }), oe(je, "title", "Sign in as " + d(Me).name), C(z, d(Me).name);
      }), M("click", je, () => r().signInAccount(d(Me).id)), H(Je, je);
    });
    var Pe = w(he, 2);
    S(Q), M("click", Pe, m), H(V, Q);
  };
  ue(k, (V) => {
    r().accounts.length && V(T);
  });
  var P = w(k, 2), L = A(P), R = (V) => {
    var Q = Mu();
    X(() => oe(Q, "src", d(c).avatar)), H(V, Q);
  }, j = (V) => {
    var Q = Di();
    X((he) => C(Q, he), [() => xs(d(c).name)]), H(V, Q);
  }, W = (V) => {
    var Q = Di();
    X((he) => C(Q, he), [() => xs(d(n))]), H(V, Q);
  };
  ue(L, (V) => {
    d(c)?.avatar ? V(R) : d(c) ? V(j, 1) : V(W, -1);
  }), S(P);
  var ie = w(P, 2), le = D(ie, !0), F = w(ie, 2), de = D(F, !0), se = w(F, 2), _e = A(se), ee = w(A(_e), 2);
  qe(ee), at(ee, (V) => s = V, () => s), S(_e);
  var ne = w(_e, 2), ce = w(A(ne), 2);
  qe(ce), S(ne);
  var ye = w(ne, 2), xe = (V) => {
    var Q = wS(), he = D(Q, !0);
    X(() => C(he, r().lock.error)), H(V, Q);
  };
  ue(ye, (V) => {
    r().lock.error && V(xe);
  });
  var Ae = w(ye, 2), O = A(Ae), G = D(O, !0);
  S(Ae), S(se), S(x), S(p), X(() => {
    C(_, r().clock.time), C(b, r().clock.date), C(le, d(u)), C(de, d(f)), ee.disabled = r().lock.busy, ce.disabled = r().lock.busy, O.disabled = r().lock.busy, C(G, r().lock.busy ? "Signing in…" : "Sign in");
  }), Xn("submit", se, h), Nr(ee, () => d(n), (V) => E(n, V)), Nr(ce, () => d(i), (V) => E(i, V)), H(e, p), rt();
}
yt(["click"]);
var yS = /* @__PURE__ */ U("<span> </span>"), kS = /* @__PURE__ */ U('<div role="status"><div class="os-notification-copy"><b> </b> <!></div> <button type="button" aria-label="Dismiss notification">×</button></div>'), SS = /* @__PURE__ */ U('<label class="os-permission-row"><input type="checkbox"/> <span><b> </b> <small> </small></span></label>'), xS = /* @__PURE__ */ U('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog" role="dialog" aria-modal="true" aria-label="Application permissions"><h2> </h2> <p class="os-dialog-sub"> </p> <dl class="os-dialog-meta"><div><dt>Version</dt><dd> </dd></div> <div><dt>Package size</dt><dd> </dd></div> <div><dt>Publisher</dt><dd> </dd></div> <div><dt>Signature</dt><dd> </dd></div></dl> <div class="os-permission-list"><strong>Permissions</strong> <!></div> <p class="os-dialog-note">Permissions you do not allow stay blocked. You can change them later in Settings → Applications. Applications run in a sandboxed frame and cannot read the desktop directly.</p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button" class="os-dialog-primary"> </button></div></section></div>'), AS = /* @__PURE__ */ U('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-dialog-small" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button"> </button></div></section></div>'), ES = /* @__PURE__ */ U('<div class="os-notifications" aria-live="polite"></div> <!> <!>', 1);
function TS(e, t) {
  tt(t, !0);
  function r(c) {
    return !Number.isFinite(c) || c <= 0 ? "0 KB" : c < 1048576 ? Math.max(1, Math.round(c / 1024)) + " KB" : (c / 1048576).toFixed(2) + " MB";
  }
  var n = ES(), i = st(n);
  Qe(i, 21, () => t.controller.notifications, (c) => c.id, (c, u) => {
    var f = kS();
    let h;
    var m = A(f), p = A(m), v = D(p, !0), g = w(p, 2), _ = (b) => {
      var x = yS(), k = D(x, !0);
      X(() => C(k, d(u).body)), H(b, x);
    };
    ue(g, (b) => {
      d(u).body && b(_);
    }), S(m);
    var y = w(m, 2);
    S(f), X(() => {
      h = ze(f, 1, "os-notification", null, h, {
        success: d(u).tone === "success",
        error: d(u).tone === "error"
      }), C(v, d(u).title);
    }), M("click", y, () => t.controller.dismissNotification(d(u).id)), H(c, f);
  }), S(i);
  var s = w(i, 2), o = (c) => {
    const u = /* @__PURE__ */ Ie(() => t.controller.installPrompt);
    var f = xS(), h = A(f), m = A(h), p = D(m), v = w(m, 2), g = D(v, !0), _ = w(v, 2), y = A(_), b = w(A(y)), x = D(b);
    S(y);
    var k = w(y, 2), T = w(A(k)), P = D(T, !0);
    S(k);
    var L = w(k, 2), R = w(A(L)), j = D(R, !0);
    S(L);
    var W = w(L, 2), ie = w(A(W)), le = D(ie, !0);
    S(W), S(_);
    var F = w(_, 2), de = w(A(F), 2);
    Qe(de, 16, () => d(u).requested, (ce) => ce, (ce, ye) => {
      const xe = /* @__PURE__ */ Ie(() => qa(ye)), Ae = /* @__PURE__ */ Ie(() => d(u).updating && (d(u).inspection.existing?.grantedPermissions || []).includes(ye));
      var O = SS(), G = A(O);
      qe(G);
      var V = w(G, 2), Q = A(V), he = D(Q, !0), Pe = w(Q, 2), Je = D(Pe);
      S(V), S(O), X((Me) => {
        ir(G, Me), G.disabled = d(Ae), C(he, d(xe)?.title || ye), C(Je, `${(d(xe)?.description || "Access to this part of HummingOS.") ?? ""}${d(Ae) ? " Already granted." : ""}`);
      }, [() => d(u).selected.includes(ye) || d(Ae)]), M("change", G, () => t.controller.toggleInstallPermission(ye)), H(ce, O);
    }), S(F);
    var se = w(F, 4), _e = A(se), ee = w(_e, 2), ne = D(ee, !0);
    S(se), S(h), S(f), X((ce) => {
      C(p, `${d(u).updating ? "Update " : "Install "}${d(u).manifest.name ?? ""}?`), C(g, d(u).manifest.description || "This application asks for permission before it can use part of HummingOS."), C(x, `${d(u).updating && d(u).inspection.existing ? d(u).inspection.existing.version + " → " : ""}${d(u).manifest.version ?? ""}`), C(P, ce), C(j, d(u).manifest.author || d(u).inspection.publisher || "Not stated"), C(le, d(u).inspection.signed && d(u).inspection.signatureValid ? "Signed and verified" : "Not signed"), C(ne, d(u).updating ? "Update" : "Install");
    }, [() => r(d(u).bytes.byteLength)]), M("click", _e, () => t.controller.cancelInstallPrompt()), M("click", ee, () => t.controller.confirmInstallPrompt()), H(c, f);
  };
  ue(s, (c) => {
    t.controller.installPrompt && c(o);
  });
  var a = w(s, 2), l = (c) => {
    const u = /* @__PURE__ */ Ie(() => t.controller.confirmPrompt);
    var f = AS(), h = A(f), m = A(h), p = D(m, !0), v = w(m, 2), g = D(v, !0), _ = w(v, 2), y = A(_), b = w(y, 2);
    let x;
    var k = D(b, !0);
    S(_), S(h), S(f), X(() => {
      oe(h, "aria-label", d(u).title), C(p, d(u).title), C(g, d(u).message), x = ze(b, 1, "os-dialog-primary", null, x, { danger: d(u).danger }), C(k, d(u).confirmLabel);
    }), M("click", y, () => t.controller.resolveConfirm(!1)), M("click", b, () => t.controller.resolveConfirm(!0)), H(c, f);
  };
  ue(a, (c) => {
    t.controller.confirmPrompt && c(l);
  }), H(e, n), rt();
}
yt(["click", "change"]);
var IS = /* @__PURE__ */ U('<div class="os-signin-scrim" role="presentation"><section class="os-dialog os-signin-dialog" role="dialog" aria-modal="true" aria-label="Sign in required"><h2>Sign in to continue</h2> <p class="os-dialog-sub"> </p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button" class="os-dialog-primary">Sign in</button></div></section></div>'), OS = /* @__PURE__ */ U('<section><div class="os-wallpaper"></div> <!> <div class="os-workspace" id="os-workspace"><!> <div class="os-window-layer" id="os-window-layer"></div> <!> <!> <!></div> <!> <!> <!> <!> <div id="os-toast" role="status"> </div></section>');
function PS(e, t) {
  tt(t, !0);
  let r = rs(t, "controller", 7);
  rm(r());
  let n, i, s = /* @__PURE__ */ q(!1), o = !1, a = null;
  const l = /* @__PURE__ */ Ie(() => Ul(r().prefs.wallpaper).id);
  function c(O) {
    const G = O.target;
    G && (r().launcherOpen && !G.closest("#os-launcher") && !G.closest(".os-start-button") && (r().launcherOpen = !1), r().quickOpen && !G.closest("#os-quick") && !G.closest(".os-tray") && !G.closest(".os-top-button") && (r().quickOpen = !1), r().contextMenu.open && !G.closest("#os-context") && (r().contextMenu.open = !1));
  }
  function u(O) {
    const G = O.target;
    if (!G) return;
    if (G.closest(".os-context-menu")) {
      O.preventDefault();
      return;
    }
    if (G.closest(".os-window") || G.closest(".os-desktop-icon") || G.closest(".os-launcher") || G.closest(".os-quick-panel")) return;
    O.preventDefault(), r().closePanels();
    const V = i.getBoundingClientRect();
    r().openContextMenu(Math.max(6, O.clientX - V.left), Math.max(6, O.clientY - V.top));
  }
  function f(O) {
    if (!r().prefs.taskbarAutoHide || r().prefs.taskbarMode === "floating") {
      d(s) && E(s, !1);
      return;
    }
    O.clientY >= window.innerHeight - 9 ? E(s, !0) : O.target?.closest(".os-taskbar") || E(s, !1);
  }
  function h(O) {
    const G = String(O.key || "").toLowerCase();
    return [
      "meta",
      "os",
      "super",
      "hyper"
    ].includes(G) || [
      "MetaLeft",
      "MetaRight",
      "OSLeft",
      "OSRight",
      "Super_L",
      "Super_R",
      "Hyper_L",
      "Hyper_R"
    ].includes(O.code);
  }
  function m(O, G) {
    const V = fa(O.id);
    if (!V) return;
    const Q = String(G.key || "").toLowerCase(), he = G.ctrlKey || G.metaKey;
    if (he && (Q === "t" || Q === "n")) {
      Q === "t" && G.shiftKey ? V.reopenTab() : V.newTab();
      return;
    }
    if (he && Q === "w") {
      V.closeTab();
      return;
    }
    if (he && Q === "l") {
      V.focusAddress();
      return;
    }
    if (he && Q === "d") {
      V.bookmark();
      return;
    }
    if (he && Q === "h") {
      V.history();
      return;
    }
    if (he && Q === "r") {
      V.reload();
      return;
    }
    if (he && Q === "tab") {
      V.cycle(G.shiftKey ? -1 : 1);
      return;
    }
    if (G.key === "F5") {
      V.reload();
      return;
    }
    if (G.altKey && G.key === "ArrowLeft") {
      V.back();
      return;
    }
    if (G.altKey && G.key === "ArrowRight") {
      V.forward();
      return;
    }
  }
  function p(O, G) {
    a && clearInterval(a);
    let V = 0;
    a = setInterval(() => {
      V += 1;
      const Q = fa(O);
      Q ? (a && clearInterval(a), a = null, G ? Q.reopenTab() : Q.newTab()) : V > 100 && (a && clearInterval(a), a = null);
    }, 100);
  }
  function v(O = !1) {
    const G = r().windows.find((Q) => Q.appId === "browser");
    if (G) {
      r().focusWindow(G.id);
      const Q = fa(G.id);
      if (Q) {
        O ? Q.reopenTab() : Q.newTab();
        return;
      }
      p(G.id, O);
      return;
    }
    r().openApp("browser");
    const V = r().windows.find((Q) => Q.appId === "browser");
    V && p(V.id, O);
  }
  function g(O) {
    if (r().lock.visible) {
      h(O) && (O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), O.repeat || (o = !0));
      return;
    }
    if (h(O)) {
      O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), O.repeat || (o = !0, r().toggleLauncher());
      return;
    }
    if (O.key === "Escape") {
      r().closePanels();
      return;
    }
    const G = r().focusedWindow, V = O.ctrlKey || O.metaKey, Q = String(O.key || "").toLowerCase(), he = Q === "t" || O.code === "KeyT";
    if (O.ctrlKey && O.altKey && he && !O.metaKey) {
      O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), r().openApp("console");
      return;
    }
    if (V && he && !O.altKey) {
      O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), v(O.shiftKey);
      return;
    }
    const Pe = /* @__PURE__ */ new Set([
      "n",
      "w",
      "l",
      "r",
      "tab",
      "d",
      "h"
    ]), Je = O.shiftKey && [
      "i",
      "j",
      "c"
    ].includes(Q);
    if (V && (Pe.has(Q) || Je)) {
      O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), G?.appId === "browser" && m(G, O);
      return;
    }
    if (O.key === "F5" || O.key === "F12") {
      O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), G?.appId === "browser" && m(G, O);
      return;
    }
    if (O.altKey && (O.key === "ArrowLeft" || O.key === "ArrowRight")) {
      O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), G?.appId === "browser" && m(G, O);
      return;
    }
    O.altKey && O.key === "F4" && G && (O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), r().closeWindow(G.id));
  }
  function _(O) {
    if (h(O)) {
      if (O.preventDefault(), O.stopPropagation(), O.stopImmediatePropagation(), r().lock.visible) {
        o = !1;
        return;
      }
      o || r().toggleLauncher(), o = !1;
    }
  }
  function y() {
    r().noteActivity();
  }
  Ir(() => (document.addEventListener("keydown", g, !0), document.addEventListener("keyup", _, !0), window.addEventListener("pointerdown", y, !0), () => {
    document.removeEventListener("keydown", g, !0), document.removeEventListener("keyup", _, !0), window.removeEventListener("pointerdown", y, !0), a && clearInterval(a);
  }));
  var b = OS();
  let x;
  var k = w(A(b), 2);
  V0(k, { get controller() {
    return r();
  } });
  var T = w(k, 2), P = A(T);
  Q0(P, { get controller() {
    return r();
  } });
  var L = w(P, 2);
  Qe(L, 21, () => r().windows, (O) => O.id, (O, G) => {
    X1(O, {
      get controller() {
        return r();
      },
      get win() {
        return d(G);
      }
    });
  }), S(L);
  var R = w(L, 2), j = (O) => {
    iS(O, { get controller() {
      return r();
    } });
  };
  ue(R, (O) => {
    r().launcherOpen && O(j);
  });
  var W = w(R, 2), ie = (O) => {
    aS(O, { get controller() {
      return r();
    } });
  };
  ue(W, (O) => {
    r().quickOpen && O(ie);
  });
  var le = w(W, 2), F = (O) => {
    cS(O, { get controller() {
      return r();
    } });
  };
  ue(le, (O) => {
    r().contextMenu.open && O(F);
  }), S(T), at(T, (O) => i = O, () => i);
  var de = w(T, 2);
  vS(de, { get controller() {
    return r();
  } });
  var se = w(de, 2), _e = (O) => {
    bS(O, { get controller() {
      return r();
    } });
  };
  ue(se, (O) => {
    r().lock.visible && O(_e);
  });
  var ee = w(se, 2), ne = (O) => {
    var G = IS(), V = A(G), Q = w(A(V), 2), he = D(Q, !0), Pe = w(Q, 2), Je = A(Pe), Me = w(Je, 2);
    S(Pe), S(V), S(G), X(() => C(he, r().startupSignInRequired ? "Sign in to use HummingOS. Create a local account to continue." : "Sign in with a local account to open this area.")), M("click", Je, () => r().closeSignInPrompt()), M("click", Me, () => {
      r().closeSignInPrompt(), r().switchAccount();
    }), H(O, G);
  };
  ue(ee, (O) => {
    r().signInPromptOpen && O(ne);
  });
  var ce = w(ee, 2);
  TS(ce, { get controller() {
    return r();
  } });
  var ye = w(ce, 2);
  let xe;
  var Ae = D(ye, !0);
  S(b), at(b, (O) => n = O, () => n), X((O, G, V, Q, he) => {
    x = ze(b, 1, "os-root", null, x, { "os-taskbar-revealed": d(s) }), oe(b, "data-theme", r().prefs.theme), oe(b, "data-wallpaper", d(l)), oe(b, "data-reduce-motion", O), oe(b, "data-taskbar-autohide", G), oe(b, "data-taskbar-mode", r().prefs.taskbarMode), oe(b, "data-taskbar-liquid", V), oe(b, "data-taskbar-icons", r().prefs.taskbarIconSize), oe(b, "data-launcher-shape", r().prefs.launcherShape), oe(b, "data-desktop-icons", Q), Hn(b, he), xe = ze(ye, 1, "os-toast", null, xe, {
      visible: r().toast.visible,
      "os-toast-error": r().toast.tone === "error"
    }), C(Ae, r().toast.message);
  }, [
    () => String(r().prefs.reduceMotion || !r().prefs.animations),
    () => String(r().prefs.taskbarAutoHide),
    () => String(r().prefs.taskbarLiquidGlass),
    () => String(r().prefs.showDesktopIcons),
    () => `--taskbar-alpha:${1 - r().prefs.taskbarTransparency / 100};--accent:${r().prefs.accentColor};--ui-scale:${r().prefs.zoomLevel / 100};--font-scale:${r().prefs.fontScale / 100};--wallpaper-image:url("${Fd(r().prefs.wallpaper)}")`
  ]), Xn("pointerdown", b, c, !0), M("pointermove", b, f), Xn("pointerleave", b, () => {
    E(s, !1);
  }), M("keydown", b, y), M("contextmenu", b, (O) => {
    r().lock.visible && O.preventDefault();
  }), M("contextmenu", T, u), H(e, b), rt();
}
yt([
  "pointermove",
  "keydown",
  "contextmenu",
  "click"
]);
function MS(e) {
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
function HS(e = {}) {
  const t = new U0(e);
  t.startClock();
  const r = document.querySelector("#app") || document.body;
  document.documentElement.classList.add("os-desktop-active");
  let n = null;
  try {
    r.replaceChildren(), n = El(PS, {
      target: r,
      props: { controller: t }
    });
  } catch (i) {
    throw console.error("[HummingOS] The desktop could not be mounted", i), i;
  }
  return MS(t), {
    controller: t,
    destroy() {
      try {
        n && Pf(n);
      } catch {
      }
      t.destroy(), document.documentElement.classList.remove("os-desktop-active");
    }
  };
}
export {
  U0 as DesktopController,
  HS as startDesktop
};
