var ui = Array.isArray, Yf = Array.prototype.indexOf, yn = Array.prototype.includes, ss = Array.from, Xa = Object.keys, Bo = Object.defineProperty, Vt = Object.getOwnPropertyDescriptor, Kf = Object.getOwnPropertyDescriptors, Qa = Object.prototype, Xf = Array.prototype, gc = Object.getPrototypeOf, oo = Object.isExtensible, Qf = Object.prototype.hasOwnProperty, ed = () => {
};
function td(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function wc() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
var Uk = 1 << 24, Ot = 2048, vt = 4096, Wo = 8192, _c = 16384, bc = 32768, ao = 1 << 25, os = 65536, rd = 1 << 17, kn = 1 << 19, ur = 1 << 28, Bk = 1 << 20, el = 1 << 21, Go = 1 << 22, dr = 1 << 23, nd = 1 << 27, Tr = 1 << 26, Wr = /* @__PURE__ */ Symbol("$state"), yc = /* @__PURE__ */ Symbol("component"), kc = /* @__PURE__ */ Symbol("legacy props"), id = /* @__PURE__ */ Symbol("proxy path"), Sc = /* @__PURE__ */ Symbol("attributes"), lo = /* @__PURE__ */ Symbol("class"), co = /* @__PURE__ */ Symbol("style"), uo = /* @__PURE__ */ Symbol("text"), Un = /* @__PURE__ */ Symbol("form reset"), fo = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), sd = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var od = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Or = {}, Je = /* @__PURE__ */ Symbol("uninitialized");
function ad(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function as(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function ld(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function cd(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var fe = !1;
function Kt(e) {
  fe = e;
}
var qo = !1;
function Di(e) {
  qo = e;
}
var ke;
function at(e) {
  if (e === null)
    throw as(), Or;
  return ke = e;
}
function fi() {
  return at(/* @__PURE__ */ rr(ke));
}
function A(e) {
  if (fe) {
    if (/* @__PURE__ */ rr(ke) !== null)
      throw as(), Or;
    ke = e;
  }
}
function yt(e = 1) {
  if (fe) {
    for (var t = e, r = ke; t--; ) r = /* @__PURE__ */ rr(r);
    ke = r;
  }
}
function Li(e = !0) {
  for (var t = 0, r = ke; ; ) {
    if (Ut(r) === 8) {
      var n = tn(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ rr(r);
    e && sa(r), r = i;
  }
}
function Vo(e) {
  if (!e || Ut(e) !== 8)
    throw as(), Or;
  return tn(e) ?? "";
}
function Ac(e) {
  return e === this.v;
}
function ud(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function xc(e) {
  return !ud(e, this.v);
}
function Jo(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Yo(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function fd(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function dd(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function hd(e) {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function pd(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function vd(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function md(e) {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Ec(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function gd(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function wd(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function _d(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function bd(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function yd(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var Br = [];
function Tc() {
  var e = Br;
  Br = [], td(e);
}
function lr(e) {
  if (Br.length === 0 && !Bn) {
    var t = Br;
    queueMicrotask(() => {
      t === Br && Tc();
    });
  }
  Br.push(e);
}
function kd() {
  for (; Br.length > 0; ) Tc();
}
var Sd = ~(Ot | vt);
function Be(e, t) {
  e.f = e.f & Sd | t;
}
function di(e) {
  (e.f & 512) !== 0 || e.edges === null ? Be(e, 0) : Be(e, vt);
}
function Ad(e) {
  let t = e.p;
  for (; t !== null && t.c === null; ) t = t.p;
  return t?.c ?? null;
}
function xd(e, t) {
  return e === null && Jo({ name: t }), e.c ??= new Map(Ad(e) || void 0);
}
var et = null;
function dn(e) {
  et = e;
}
function Ed(e, t) {
  const r = xd(et, "setContext");
  if (0)
    var n;
  return r.set(e, t), t;
}
function je(e, t = !1, r) {
  et = {
    p: et,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: we,
    l: null
  };
}
function Fe(e) {
  var t = et, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) Zc(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, et = t.p, Ko(e);
}
function Ko(e = {}) {
  return Bo(e, yc, { value: !0 }), e;
}
function Sn() {
  return !0;
}
var F = null;
function Td(e, t, r, n) {
  var i = we, s = t.map(Sn() ? ti : Xo);
  {
    n(s);
    return;
  }
  var o = e.filter((u) => !u.settled);
  if (o.length > 0) {
    var a = Od(fe || qo), l = Oc();
    (o.length === 1 ? o[0].promise : Promise.all(o.map((u) => u.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        a(o[0].run.get_batch());
        try {
          c();
        } catch (u) {
          Jt(u, i);
        } finally {
          ho();
        }
      }
    }).finally(l);
  } else c();
  function c() {
    if (!e.some((d) => d.failed)) {
      if (r.length === 0) {
        n(s);
        return;
      }
      var u = r.map((d) => /* @__PURE__ */ Md(d)), f = null;
      hi(() => {
        for (var d of u) if (Nd(d)) {
          p(d);
          return;
        }
        f !== null ? me.revalidate_branch(f) : f = gt(() => {
          try {
            n([...s, ...u]);
          } catch (m) {
            Jt(m, i);
          }
        });
      }, os);
    }
  }
}
function Od(e = !1) {
  var t = we, r = ye, n = et, i = me, s = null;
  if (0) var o;
  return function(l = i) {
    er(t), Pt(r), dn(n), Di(e), l !== null && (t.f & 16384) === 0 && At(l).activate();
  };
}
var Id = !1;
function ho(e = !0) {
  Id = !1, Di(!1), er(null), Pt(null), dn(null), e && me?.deactivate();
}
var Pd = null;
function Oc() {
  var e = we, t = e.b, r = At(me);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), At(r).decrement(e);
  };
}
function At(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function ti(e) {
  var t = 2 | Ot;
  return we !== null && (we.f |= kn), {
    ctx: et,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Ac,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: Je,
    wv: 0,
    parent: we,
    ac: null
  };
}
var vr = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Md(e, t, r, n) {
  var i = ri(Je);
  i.f |= Go;
  var s = /* @__PURE__ */ new Set(), o = Pd, a = o && me, l = o && [];
  function c(u = !1) {
    var f = l;
    if (f !== null) {
      l = u ? null : [], u && (a = null);
      for (const d of f) d();
    }
  }
  return Ah(() => {
    var u = we, f = wc();
    try {
      var d = e();
      if (d === Je) return;
      var m = Promise.resolve(d), h = ut?.signal;
      m.then((b) => {
        ho(), h?.aborted || f.resolve(b);
      }, (b) => {
        ho(), !(h?.aborted || b === fo && o === null) && f.reject(b === fo ? vr : b);
      });
    } catch (b) {
      f.reject(b);
    }
    var v = me, g = Oc();
    v.async_deriveds?.get(u)?.reject(vr), s.add(f), (v.async_deriveds ??= /* @__PURE__ */ new Map()).set(u, f);
    const w = (b, _ = void 0) => {
      if (l !== null && _ !== vr && (a ??= v, At(v) !== At(a))) {
        l.push(() => {
          var y = (u.f & 16384) !== 0 || (v.linked ? v.async_deriveds?.get(u) !== f : !At(v).linked);
          w(b, y ? vr : _);
        });
        return;
      }
      if (g(), s.delete(f), _) {
        if (l !== null && a !== null && (s.size > 0 || _ === vr) && At(a) === At(v) && At(v).async_deriveds?.get(u) === f) {
          a = null, c();
          return;
        } else if (_ === vr) return;
      }
      var S = i.equals(b) && !_ && (i.f & 8388608) === 0;
      At(v).capture(i, _ ?? b, S, !!_), o !== null && (o.switch(v), o.continued.push(() => c(!0)), o = null), n?.(_), n = void 0;
    };
    f.promise.then(w, (b) => w(null, b || "unknown"));
  }), aa(() => {
    n?.(vr), n = void 0;
    for (const u of s) u.reject(vr);
    l !== null && queueMicrotask(() => c(!0));
  }), i;
}
function Nd(e) {
  return (Ee?.get(e) ?? e).v === Je;
}
// @__NO_SIDE_EFFECTS__
function Ae(e) {
  const t = /* @__PURE__ */ ti(e);
  return Yc(t), t;
}
// @__NO_SIDE_EFFECTS__
function Xo(e) {
  const t = /* @__PURE__ */ ti(e);
  return t.equals = xc, t;
}
function zd(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) lt(t[r]);
  }
}
function ls(e) {
  var t = we, r = e.parent;
  if (!Bt && r !== null && e.v !== Je && (r.f & 24576) !== 0)
    return ad(), di(e), e.v;
  er(r);
  var n = qd;
  try {
    return zd(e), ru(e);
  } finally {
    er(t);
  }
}
function Ri(e) {
  var t = e;
  if (ms(t)) {
    var r = He?.records, n = r?.get(t), i = n === void 0 ? null : ha(t);
    if (n !== void 0 && oi(n.deps, n.dv, i)) {
      if (Pr(i)) return;
      r.delete(t), su(t, n);
    } else ls(t);
  }
}
function Hi(e) {
  return e;
  var t, r, n, i, s, o, a, l, c;
}
function $d(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), va(t), t.fn !== null && (t.teardown = ed), ma(t), ca(t));
}
function Ic(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && ai(t);
}
var it = null, jr = null, me = null, bi = null, Re = null;
function po(e) {
  Re = e;
}
function ji(e) {
  var t = Re = {
    reverted_values: new Map(Re?.reverted_values),
    derived_cache: null,
    parent: Re
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function Qo(e, t) {
  for (var r = Re; r !== null; r = r.parent) {
    var n = r.reverted_values;
    if (t !== void 0) {
      var i = n.get(e);
      if (i === void 0 || i.v === Dn(e)) continue;
      n.set(t, {
        v: t.v,
        wv: vs(),
        e: !1,
        assigned: !1
      });
    }
    n.delete(e), r.derived_cache?.clear();
  }
}
var Ee = null;
function Dn(e) {
  return (Ee?.get(e) ?? e).v;
}
var yr = null, He = null, vo = null, Cd = /* @__PURE__ */ new Set(), Dd = /* @__PURE__ */ new Set(), Bn = !1, Wn = null, Gn = null, tl = 0, Pi = 0;
function ea() {
  return ++Pi;
}
var Ld = 1, Cs = null, rl = 0, mo = [], Fi = [];
function Rd(e) {
  for (let t = Fi.length - 1; t >= 0; t--) e.wv >= Fi[t] && mo[t].push(e);
}
var fr = class go {
  id = Ld++;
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
  #d = !1;
  #u = !1;
  constructor() {
    jr === null ? it = jr = this : (jr.next = this, this.prev = jr), jr = this;
  }
  #g() {
    return !1;
  }
  #f(t) {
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
      if (!(n !== this && !n.#d || n.#e === null)) {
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
      (n & 24576) === 0 && !this.#f(r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, vt), this.revalidate_branch(r));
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
    if (me = bi = this, this.#e !== null && this.#o.length > 0) {
      for (const b of this.#o) {
        var t = this.#e.get(b) ?? 0;
        t <= 1 ? this.#e.delete(b) : this.#e.set(b, t - 1);
      }
      this.#o.length = 0;
    }
    if (Re?.derived_cache?.clear(), this.started = !0, Cs = this.id, this.#s !== null) {
      for (const [b, _] of this.#s) this.#S(b, _);
      this.#s.clear();
    }
    this.activate();
    for (var r = Wn = [], n = [], i = Gn = [], s = rl + 1; this.#n.length > 0; ) {
      tl++ > 1e3 && (this.#y(), Hd());
      var o = ++rl, a = this.#v(o);
      mo.push(a), Fi.push(o);
      try {
        for (let b = 0; b < a.length; b++) {
          var l = a[b];
          (l.f & 16384) === 0 && this.#h(l, r, n, o);
        }
      } catch (b) {
        const _ = this.#g();
        if (_)
          this.#p(n), this.#p(r), this.#p(this.#n), this.#p(i);
        else {
          for (const S of this.#n) Be(S, 0);
          for (const S of i) Be(S, 0);
        }
        this.#n = [];
        for (const S of a) Nc(S, 0);
        throw _ || this.discard(), b;
      } finally {
        mo.pop(), Fi.pop();
      }
      if (this.#n.length > 0) {
        for (const b of n) this.#n.push(b);
        for (const b of r) this.#n.push(b);
        n.length = 0, r.length = 0;
      }
    }
    if (me = null, i.length > 0) {
      var c = go.ensure();
      for (const b of i) (b.f & 6144) !== 0 && c.schedule(b, vt);
    }
    if (Wn = null, Gn = null, this.merge_requests !== null && this.merge_requests.size > 0) {
      const b = Array.from(this.merge_requests, At).filter((_) => _ !== this && _.linked && !_.is_fork).sort((_, S) => _.id - S.id);
      if (this.merge_requests.clear(), b.length > 0) {
        this.#p(n), this.#p(r);
        for (var u = this, f = b.length; f--; ) {
          var d = b[f];
          d !== u && (d.#A(u), u = d);
        }
        return u;
      }
    }
    const m = this.#_();
    if (m)
      return this.#p(n), this.#p(r), m.#A(this), m;
    this.#E(!0), this.#x(this.#t);
    var h = yi, v = cn;
    try {
      yi = !0;
      var g = nl(n);
      nl(r, g);
    } finally {
      yi = h, cn = v;
    }
    this.#i?.resolve();
    var w = me;
    if (!this.#e?.size && (this.#n.length === 0 || w !== null) && this.#y(), w !== null && Re !== null)
      for (const [b, _] of Re.reverted_values) w.previous.get(b)?.wv !== _.wv && Re.reverted_values.delete(b);
    return w;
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
            (s & 6144) === 0 && Be(l, vt), r.add(l);
            continue;
          }
          var o = l;
          n.has(o) || (n.add(o), (s & 155648) === 0 && !this.is_skipped(o) && this.schedule(o, vt));
        }
    }
  }
  #h(t, r, n, i) {
    t.wv = i - 1;
    for (var s = t.first; s !== null; ) {
      var o = s.f, a = (o & 96) !== 0;
      if (!(a && s.wv < i || (o & 139264) !== 0 || this.#f(s)) && s.fn !== null) {
        a ? (o & 64) !== 0 && (s.wv = i - 1) : (o & 4) !== 0 ? r.push(s) : (o & 1048576) !== 0 ? n.push(s) : ms(s) && ai(s);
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
    for (var t = this.prev; t !== null; t = t.prev) if (!t.is_fork && this.#b(t)) return t;
    return null;
  }
  #b(t) {
    for (const r of this.current.keys()) if (t.current.has(r)) return !0;
    return !1;
  }
  #A(t) {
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
      (this.records ??= /* @__PURE__ */ new Map()).set(i, s), t.records?.delete(i), Wi(i, r);
    }
    if (t.#o.length > 0) {
      for (const i of t.#o) this.#o.push(i);
      t.#o.length = 0;
    }
    if (t.#s !== null) {
      for (const [i, s] of t.#s) this.#k(i, s);
      t.#s.clear();
    }
    const n = () => t.discard();
    this.oncommit(n), this.ondiscard(n), t.merged = this, t.#y();
  }
  #k(t, r) {
    (r === 2048 || this.#s?.get(t) !== 2048) && (this.#s ??= /* @__PURE__ */ new Map()).set(t, r);
  }
  #p(t) {
    for (var r = 0; r < t.length; r += 1) {
      var n = t[r], i = n.f & (Ot | vt);
      i !== 0 && (this.#k(n, n.dv === null ? vt : i), Be(n, 0));
    }
  }
  capture(t, r, n, i = !1, s = null) {
    var o = this.previous.get(t), a = Fd(this, t);
    o === void 0 && (o = a?.previous.get(t), o === void 0 && (t.v !== Je || (t.f & 4194306) === 0) && (o = {
      v: t.v,
      wv: t.wv,
      e: (t.f & dr) !== 0,
      assigned: (t.f & Tr) !== 0
    }), o !== void 0 && this.previous.set(t, o)), Bt ? Qo(t) : o !== void 0 && (Re?.reverted_values.set(t, o), Re?.derived_cache?.clear());
    var l = {
      v: r,
      wv: n ? t.wv : vs(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & Go) !== 0
    };
    this.current.set(t, l), yi && (cn ??= /* @__PURE__ */ new Set()).add(t), Ee?.set(t, l), n && ps(), yr?.delete(t), !this.is_fork && a !== null && a.previous.set(t, l), !this.is_fork && !n && a === null && Zd(t, l), n || (Pi++, this.mark(t, Ot, s));
  }
  deactivate() {
    me = bi = He = null;
  }
  flush() {
    var t = ji(this.previous);
    try {
      this.#c();
    } finally {
      tl = 0, vo = null, Wn = null, Gn = null, Re = t.parent, this.deactivate();
    }
  }
  discard() {
    this.#x(this.#r), this.#y(), this.#i?.resolve();
  }
  #T() {
    return;
    for (let s = it; s !== null; s = s.next)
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
          i && t ? s.discard() : r.length > 0 && (s.#m(r), Cd.add(s));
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
    (this.#t ??= /* @__PURE__ */ new Map()).set(t, kr?.size ? kr : null);
  }
  ondiscard(t) {
    (this.#r ??= /* @__PURE__ */ new Map()).set(t, kr?.size ? kr : null);
  }
  #x(t) {
    t === null || t.size === 0 || (rn(() => {
      for (const [n, i] of t) {
        if (i === null) {
          n(this);
          continue;
        }
        var r = ji();
        for (const [s, o] of i) r.reverted_values.has(s) && r.reverted_values.set(s, o);
        try {
          n(this);
        } finally {
          Re = r.parent;
        }
      }
    }), t.clear());
  }
  settled() {
    return (this.#i ??= wc()).promise;
  }
  static ensure() {
    if (me === null) {
      const t = me = new go();
      bi === null && !Bn && lr(() => {
        t.started || t.flush();
      });
    }
    return me;
  }
  activate() {
    me = this, He = this, Cs !== this.id && (Cs = null);
  }
  with_view(t) {
    return He === this ? t() : Wd(() => (this.activate(), t()));
  }
  get_record(t) {
    var r = this.records?.get(t);
    return r;
    var n;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null)
      for (var s = Sn(), o = i.length, a = 0; a < o; a++) {
        var l = i[a], c = l.f;
        if (!(!s && l === we)) {
          var u = (c & Ot) === 0;
          if (bh && (c & 131072) !== 0) {
            if (!this.is_fork) {
              u && Be(l, r);
              var f = l;
              Zi.size === 0 && lr(Ud), Zi.set(f, this);
            }
          } else if ((c & 2) !== 0) {
            u && Be(l, r);
            var d = l;
            yr?.delete(d), d.mv !== Pi && (d.mv = Pi, this.mark(d, vt, n));
          } else if (u) {
            var m = l;
            (c & 16) !== 0 && or !== null && (Be(m, r), or.add(m)), n !== null ? (Be(m, r), n.push(m)) : this.schedule(m, r);
          }
        }
      }
  }
  schedule(t, r) {
    if (vo = t, bi === this || !this.started && !this.is_fork && t === ye) {
      this.#S(t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && He === null) {
      this.#S(t, r);
      return;
    }
    (t.f & 2097152) === 0 && (r = vt), this.#k(t, r);
  }
  #S(t, r) {
    (t.f & 2048) === 0 && Be(t, r), this.#n.push(t);
  }
  #E(t = !1) {
    var r = this.records;
    if (r !== null) {
      this.records = null;
      for (const [i, s] of r) {
        if ((i.f & 16386) === 0) {
          var n = !1;
          t && !n && su(i, s), Hh(i);
        }
        Wi(i, s);
      }
    }
  }
  #O() {
    return;
    var t, r;
  }
  #y() {
    if (this.linked) {
      var t = this.prev, r = this.next;
      t === null ? it = r : t.next = r, r === null ? jr = t : r.prev = t, this.linked = !1, this.#E();
    }
  }
};
function ta(e) {
  return Pc(e);
}
function Pc(e) {
  var t = Bn, r = He !== me ? He : null;
  Bn = !0;
  try {
    var n;
    for (e && (Pc(), n = e()); ; ) {
      if (kd(), me === null) return n;
      me.flush();
    }
  } finally {
    Bn = t, He = r;
  }
}
function Hd() {
  if (0) {
    var e;
    for (const r of me.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    vd();
  } catch (r) {
    Jt(r, vo);
  }
}
var yi = !1, cn = null, or = null, kr = null;
function jd(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function nl(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && !me?.is_skipped(i) && !jd(i) && ms(i)) {
      or = /* @__PURE__ */ new Set();
      var s = si;
      if (ai(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && ds(i), or?.size > 0) {
        var o = Re;
        t !== null && ji(t);
        var a = kr;
        kr = new Map(t);
        try {
          for (const c of or) {
            if ((c.f & 24576) !== 0 || me?.is_skipped(c)) continue;
            const u = [c];
            let f = c.parent;
            for (; f !== null; )
              or.has(f) && (or.delete(f), u.push(f)), f = f.parent;
            for (let d = u.length - 1; d >= 0; d--) {
              const m = u[d];
              (m.f & 24576) !== 0 || me?.is_skipped(m) || ai(m);
            }
          }
        } finally {
          kr = a, or?.clear(), Re = o;
        }
      }
      if (si !== s && me !== null && cn !== null) for (const c of cn) {
        var l = me.current.get(c);
        l !== void 0 && l.wv > s && (t ??= /* @__PURE__ */ new Map()).set(c, l);
      }
    }
    cn?.clear();
  }
  return or = null, t;
}
function Fd(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function Zd(e, t) {
  ps(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | dr : e.f & ~dr, (e.f & 2) !== 0 && (e.f |= Tr, di(e));
}
var Zi = /* @__PURE__ */ new Map(), Mc = !1, il = null;
function Ud() {
  ta(() => {
    const t = Zi;
    Zi = /* @__PURE__ */ new Map();
    for (const [r, n] of t) {
      const i = Bd.get(r);
      (r.f & 16384) === 0 && ((r.f & 10240) === 0 && ((r.f & 4096) === 0 && Be(r, vt), ms(r) === !1) || Jd(i));
    }
  });
}
var Bd = /* @__PURE__ */ new WeakMap(), cs = !1;
function Wd(e) {
  var t = Ee, r = yr, n = He;
  He = null;
  try {
    return e();
  } finally {
    He = n;
  }
}
function Nc(e, t) {
  if (!(t !== 0 && (e.f & 32) !== 0 && e.wv < t)) {
    Be(e, 0);
    for (var r = e.first; r !== null; )
      Nc(r, t), r = r.next;
  }
}
function sl(e, t) {
  return e.label = t, Gd(e.v, t), e;
}
function Gd(e, t) {
  var r;
  try {
    r = e?.[id];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var qd = /* @__PURE__ */ new Set();
function ri(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: Ac,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function Y(e, t) {
  const r = ri(e, t);
  return Yc(r), r;
}
// @__NO_SIDE_EFFECTS__
function zc(e, t = !1, r = !0) {
  const n = ri(e);
  return t || (n.equals = xc), n;
}
function qn(e) {
  if (ye !== null) {
    var t = il && ye === il ? rd : ye.f;
    ((t & 131072) !== 0 || !Xt && (t & 4194322) !== 0) && Sn() && (Qt === null || !Qt.has(e)) && bd();
  }
}
function P(e, t, r = !1) {
  return qn(e), _r(e, t, r);
}
function _r(e, t, r = !1) {
  let n = r ? Ne(t) : t;
  return ni(e, n, Gn);
}
function Vd(e, t) {
  return qn(e), ni(e, t, Gn);
}
function ni(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = Ee?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = fr.ensure();
    (e.f & 67110914) === 2050 && ls(e), s.capture(e, t, n, !1, r), Sn() && we !== null && (we.f & 6240) === 0 && Ph(e);
  } else Bt && Qo(e);
  return t;
}
function Jd(e) {
  Vd(e, e.v + 1);
}
function ol(e) {
  _r(e, e.v + 1);
}
var Yd = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function al(e) {
  return ((Bt && !cs && e.wv <= hs ? Re?.reverted_values.get(e) : void 0) ?? Ee?.get(e) ?? e).v;
}
function Ne(e) {
  if (typeof e != "object" || e === null || Wr in e || yc in e) return e;
  const t = gc(e);
  if (t !== Qa && t !== Xf) return e;
  var r = /* @__PURE__ */ new Map(), n = ui(e), i = /* @__PURE__ */ Y(0), s = null, o = Gr, a = (m) => {
    if (Gr === o) return m();
    var h = ye, v = Gr;
    Pt(null), fl(o);
    var g = m();
    return Pt(h), fl(v), g;
  }, l = e;
  n && r.set("length", /* @__PURE__ */ Y(e.length, s));
  var c = "";
  let u = !1;
  function f(m) {
    if (!u) {
      u = !0, c = m, sl(i, `${c} version`);
      for (const [h, v] of r) sl(v, Kd(c, h));
      u = !1;
    }
  }
  var d = (m, h) => a(() => {
    var v = h?.writable ? h.value : Je, g = /* @__PURE__ */ Y(v, s);
    try {
      g.v = Ne(v);
    } catch {
    }
    return g;
  });
  return new Proxy(l, {
    defineProperty(m, h, v) {
      (!("value" in v) || v.configurable === !1 || v.enumerable === !1 || v.writable === !1) && wd(), qn(i);
      var g = r.get(h);
      return g === void 0 ? a(() => {
        var w = /* @__PURE__ */ Y(v.value, s);
        return r.set(h, w), w;
      }) : _r(g, v.value, !0), !0;
    },
    deleteProperty(m, h) {
      qn(i);
      var v = r.get(h);
      if (v === void 0) {
        var g = Vt(m, h);
        if (g === void 0) return !0;
        v = d(h, g), r.set(h, v);
      } else if (Dn(v) === Je)
        return Bt && Qo(v, i), !0;
      return _r(v, Je), ol(i), !0;
    },
    get(m, h, v) {
      if (h === Wr) return e;
      var g = r.get(h);
      if (g === void 0) {
        var w = h in m, b = w ? Vt(m, h) : void 0;
        (!w || b?.writable || !b && ye !== null) && (g = a(() => {
          var S = b ? Ne(m[h]) : Je, y = /* @__PURE__ */ Y(S, s);
          return y;
        }), r.set(h, g));
      }
      if (g !== void 0) {
        var _ = p(g);
        return _ !== Je ? _ : Reflect.get(t, h, v);
      }
      return Reflect.get(m, h, v);
    },
    getOwnPropertyDescriptor(m, h) {
      this.has?.(m, h);
      var v = Reflect.getOwnPropertyDescriptor(m, h), g = r.get(h);
      if (g === void 0 && v === void 0 && ye !== null && (g = d(h, v), r.set(h, g)), g !== void 0) {
        var w = p(g);
        if (w === Je) return;
        if (v && "value" in v) v.value = w;
        else return {
          enumerable: !0,
          configurable: !0,
          value: w,
          writable: !0
        };
      }
      return v;
    },
    has(m, h) {
      if (h === Wr) return !0;
      var v = r.get(h), g = v === void 0 && Reflect.has(m, h);
      return v !== void 0 || (we !== null || ye !== null) && (!g || Vt(m, h)?.writable) ? (v === void 0 && (v = a(() => {
        var w = g ? Ne(m[h]) : Je, b = /* @__PURE__ */ Y(w, s);
        return b;
      }), r.set(h, v)), p(v) !== Je || h in t) : g;
    },
    set(m, h, v, g) {
      qn(i);
      var w = r.get(h), b = Vt(m, h), _ = w === void 0 ? b !== void 0 : Dn(w) !== Je;
      if (!_ && b === void 0 && h in m && (!(Vt(t, h) ?? Vt(Qa, h))?.writable || !oo(m)))
        return !0;
      if (n && h === "length") for (var S = v; S < Dn(w); S += 1) {
        var y = r.get(S + "");
        y === void 0 && S in m && (y = d(S + "", Vt(m, S)), r.set(S + "", y)), y !== void 0 && _r(y, Je);
      }
      if (w === void 0)
        (!_ || b?.writable) && (w = d(h, b), _r(w, Ne(v)), r.set(h, w));
      else {
        var x = a(() => Ne(v));
        _r(w, x);
      }
      if (b?.set && b.set.call(g, v), !_) {
        if (n && typeof h == "string") {
          var C = r.get("length"), T = Number(h);
          Number.isInteger(T) && T >= Dn(C) && _r(C, T + 1);
        }
        ol(i);
      }
      return !0;
    },
    ownKeys(m) {
      p(i);
      var h = Reflect.ownKeys(m).filter((w) => {
        var b = r.get(w);
        return b === void 0 || al(b) !== Je;
      });
      for (var [v, g] of r) al(g) !== Je && !Qf.call(m, v) && h.push(v);
      return h;
    },
    setPrototypeOf() {
      _d();
    }
  });
}
function Kd(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : Yd.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
function wo(e) {
  try {
    if (e !== null && typeof e == "object" && Wr in e) return e[Wr];
  } catch {
  }
  return e;
}
function $c(e, t) {
  return Object.is(wo(e), wo(t));
}
var ll, Xd, Cc = Ec, Dc = Ec;
function Qd() {
  if (ll === void 0) {
    ll = window, Xd = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Cc = Vt(t, "firstChild").get, Dc = Vt(t, "nextSibling").get, oo(e) && (e[lo] = void 0, e[Sc] = null, e[co] = void 0, e.__e = void 0), oo(r) && (r[uo] = void 0);
  }
}
function eh(e) {
  return F ? F.createText(e) : document.createTextNode(e);
}
function ii() {
  return F ? F.createText("") : document.createTextNode("");
}
function Yr() {
  return F ? F.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function hr(e) {
  return F ? F.getFirstChild(e) : Cc.call(e);
}
// @__NO_SIDE_EFFECTS__
function rr(e) {
  return F ? F.getNextSibling(e) : Dc.call(e);
}
function O(e, t) {
  if (!fe) return /* @__PURE__ */ hr(e);
  var r = /* @__PURE__ */ hr(ke);
  if (r === null) r = jt(ke, ii());
  else if (t && Ut(r) !== 3) {
    var n = ii();
    return Cr(r, n), at(n), n;
  }
  return t && us(r), at(r), r;
}
function It(e, t = !1) {
  if (!fe) {
    var r = /* @__PURE__ */ hr(e);
    return rh(r) && tn(r) === "" ? /* @__PURE__ */ rr(r) : r;
  }
  if (t) {
    if (Ut(ke) !== 3) {
      var n = ii();
      return ke && Cr(ke, n), at(n), n;
    }
    us(ke);
  }
  return ke;
}
function G(e, t = !1) {
  if (!fe) return /* @__PURE__ */ hr(e);
  var r = O(e, t);
  return A(e), r;
}
function k(e, t = 1, r = !1) {
  let n = fe ? ke : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ rr(n);
  if (!fe) return n;
  if (r) {
    if (Ut(n) !== 3) {
      var s = ii();
      return n === null ? i && nh(i, s) : Cr(n, s), at(s), s;
    }
    us(n);
  }
  return at(n), n;
}
function ra(e) {
  if (F) {
    for (var t = F.getFirstChild(e); t !== null; ) {
      var r = F.getNextSibling(t);
      F.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function Lc() {
  return kr === null ? !1 : (we.f & bc) !== 0;
}
function Rc(e, t, r) {
  return F ? F.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function Kr() {
  return F ? F.createFragment() : document.createDocumentFragment();
}
function th(e = "") {
  return F ? F.createComment(e) : document.createComment(e);
}
function na(e, t, r = "") {
  if (F) {
    F.setAttribute(e, t, r);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function us(e) {
  if (F || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Ut(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function rh(e) {
  return F ? !!e && Ut(e) === 8 : e instanceof Comment;
}
function Ut(e) {
  if (e != null) {
    if (F) {
      const t = F.getNodeType(e);
      return od[t];
    }
    return e.nodeType;
  }
}
function ia(e) {
  return F ? "" : e.nodeName;
}
function Hc(e) {
  return F ? F.getLastChild(e) : e.lastChild;
}
function jc(e) {
  return F ? F.getParent(e) : e.parentNode;
}
function jt(e, t) {
  return F ? (F.insert(e, t, null), t) : e.appendChild(t);
}
function Cr(e, t) {
  if (F) {
    var r = F.getParent(e);
    F.insert(r, t, e);
    return;
  }
  e.before(t);
}
function nh(e, t) {
  if (F) {
    var r = F.getParent(e), n = F.getNextSibling(e);
    F.insert(r, t, n);
    return;
  }
  e.after(t);
}
function sa(e) {
  if (F) {
    F.remove(e);
    return;
  }
  e.remove();
}
function ih(e, t) {
  return F ? (F.remove(t), t) : e.removeChild(t);
}
function sh(e, t) {
  if (F) {
    F.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function tn(e) {
  return F ? F.getText(e) : e.nodeValue;
}
function oa(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function oh(e, t) {
  if (F) {
    oa(F, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function ah(e, t) {
  if (F) {
    oa(F, e, "checked", t);
    return;
  }
  e.checked = t;
}
function fs(e, t) {
  return F ? F.getAttribute(e, t) : e.getAttribute(t);
}
function hn(e, t) {
  if (F) {
    F.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function _o(e, t) {
  return F ? F.hasAttribute(e, t) : e.hasAttribute(t);
}
function lh(e, t) {
  F && Yo({ operation: "innerHTML" }), e.innerHTML = t;
}
function ch(e, t) {
  return F && Yo({ operation: "importNode" }), document.importNode(e, t);
}
function Fc(e, t, r, n) {
  if (F) {
    F.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function uh(e, t, r, n) {
  if (F) {
    F.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function fh(e, t) {
  return F && Yo({ operation: "dispatchEvent" }), e.dispatchEvent(t);
}
function dh(e, t, r, n) {
  e.style.setProperty(t, r, n);
}
function hh(e, t) {
  e.style.removeProperty(t);
}
function ph(e, t) {
  if (F) {
    F.setAttribute(e, "style", t);
    return;
  }
  e.style.cssText = t;
}
function vh(e, t, r) {
  e.classList.toggle(t, r);
}
function mh(e) {
  var t = we;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Jt(e, t);
}
function Jt(e, t) {
  if (e === Or) throw e;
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
function gh(e) {
  we === null && (ye === null && pd({ rune: e }), hd()), Bt && dd({ rune: e });
}
function wh(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function nr(e, t) {
  var r = we;
  r !== null && (r.f & 8192) !== 0 && (e |= Wo);
  var n = {
    ctx: et,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | Ot | 512,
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
    r: F
  }, i = n;
  if ((e & 4) !== 0)
    Wn !== null ? Wn.push(n) : fr.ensure().schedule(n, Ot);
  else if (t !== null) {
    try {
      ai(n);
    } catch (o) {
      throw lt(n), o;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= os));
  }
  if (i !== null && (i.parent = r, r !== null && wh(i, r), ye !== null && (ye.f & 2) !== 0 && (e & 64) === 0)) {
    var s = ye;
    (s.effects ??= []).push(i);
  }
  return n;
}
function _h() {
  return ye !== null && !Xt;
}
function aa(e) {
  const t = nr(0, null);
  return Be(t, 0), t.teardown = e, t;
}
function Ir(e) {
  gh("$effect");
  var t = we.f;
  if (!ye && (t & 32) !== 0 && et !== null && !et.i) {
    var r = et;
    (r.e ??= []).push(e);
  } else return Zc(e);
}
function Zc(e) {
  return nr(4, e);
}
var bh = !1;
function yh(e) {
  fr.ensure();
  const t = nr(64 | kn, e);
  return () => {
    lt(t);
  };
}
function kh(e) {
  fr.ensure();
  const t = nr(64 | kn, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? pn(t, () => {
      lt(t), n(void 0);
    }) : (lt(t), n(void 0));
  });
}
function Sh(e) {
  return nr(4, e);
}
function Ah(e) {
  return nr(Go | kn, e);
}
function la(e, t = 0) {
  return nr(t, e);
}
function K(e, t = [], r = [], n = []) {
  Td(n, t, r, (i) => {
    nr(0, () => {
      e(...i.map(p));
    });
  });
}
function hi(e, t = 0) {
  var r = nr(16 | t, e);
  return r;
}
function gt(e) {
  return nr(32 | kn, e);
}
function Uc(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = Bt, n = hs, i = Re, s = ye;
    ul(!0), Pt(null);
    try {
      t.call(null);
    } catch (o) {
      Jt(o, e.parent);
    } finally {
      ul(r, n), po(i), Pt(s);
    }
  }
}
function ca(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    va(n);
    var i = n.next;
    (n.f & 64) !== 0 ? (r !== null && ds(n), Bc(n)) : lt(n, t), n = i;
  }
}
function xh(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 64) !== 0 ? (ds(t), Bc(t)) : (t.f & 32) === 0 && lt(t), t = r;
  }
}
function Bc(e) {
  e.parent = e.prev = e.next = null, Rd(e);
}
function lt(e, t = !0) {
  var r = !1, n = null;
  t && e.nodes !== null && e.nodes.end !== null && (Eh(e.nodes.start, e.nodes.end), r = !0), e.f |= ao, ca(e, t && !r), ma(e);
  var i = e.nodes && e.nodes.t;
  if (i !== null) for (const o of i) o.stop();
  Uc(e), e.f ^= ao, e.f |= _c;
  var s = e.parent;
  s !== null && s.first !== null && ds(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Eh(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ rr(e);
    sa(e), e = r;
  }
}
function ds(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function pn(e, t, r = !0) {
  var n = [];
  e.f |= 256, Wc(e, n, !0);
  var i = () => {
    r && lt(e), t && t();
  }, s = n.length;
  if (s > 0) {
    var o = Re, a = () => {
      if (!--s) {
        var c = Re;
        try {
          o && (o.derived_cache?.clear(), po(o)), i();
        } finally {
          o && po(c);
        }
      }
    };
    for (var l of n) l.out(a);
  } else i();
}
function Wc(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= Wo;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const a of n) (a.is_global || r) && t.push(a);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 268435520) === 0) {
        var o = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        Wc(i, t, o ? r : !1);
      }
      i = s;
    }
  }
}
function Sr(e) {
  if ((e.f & 8448) !== 0) {
    var t = (e.f & ur) === 0;
    t && (e.f &= -257), Gc(e, !0, t);
  }
}
function Gc(e, t, r) {
  e.f &= ~Wo;
  var n = !1;
  ((e.f & 6144) !== 0 || n) && fr.ensure().schedule(e, vt);
  for (var i = e.first; i !== null; ) {
    var s = i.next, o = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
    (i.f & 268435776) === 0 && Gc(i, o ? t : !1, r), i = s;
  }
  var a = e.nodes && e.nodes.t;
  if (r && a !== null)
    for (const l of a) (l.is_global || t) && l.in();
}
function ua(e, t) {
  if (e.nodes)
    for (var r = null, n = e.nodes.start, i = e.nodes.end; n !== null; ) {
      var s = n === i ? null : /* @__PURE__ */ rr(n);
      jt(t, n), n = s;
    }
}
var Th = null;
function Oh(e) {
  fe && /* @__PURE__ */ hr(e) !== null && ra(e);
}
var cl = !1;
function qc() {
  cl || (cl = !0, Fc(document, "reset", (e) => {
    if (!(e.target instanceof HTMLFormElement)) return;
    const t = e.target;
    Promise.resolve().then(function r() {
      if (e.eventPhase !== Event.NONE) {
        setTimeout(r);
        return;
      }
      if (!e.defaultPrevented) {
        var n = Reflect.get(HTMLFormElement.prototype, "elements", t);
        for (const i of n) i[Un]?.();
      }
    });
  }, { capture: !0 }));
}
function Ui(e) {
  var t = ye, r = we;
  Pt(null), er(null);
  try {
    return e();
  } finally {
    Pt(t), er(r);
  }
}
function Ih(e, t, r, n = r) {
  e.addEventListener(t, () => Ui(r));
  const i = e[Un];
  i ? e[Un] = () => {
    i(), n(!0);
  } : e[Un] = () => n(!0), qc();
}
function Vc(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || wo(r) === t) : e.includes(t);
}
var Bt = !1, hs = 0;
function ul(e, t = si) {
  Bt = e, hs = t;
}
var Jc = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, ye = null, Mi = null, Xt = !1;
function Pt(e) {
  ye = e;
}
var we = null;
function er(e) {
  we = e;
}
var Qt = null;
function Yc(e) {
  ye !== null && ((ye.f & 2097152) !== 0 || (ye.f & 2) !== 0) && (Qt ??= /* @__PURE__ */ new Set()).add(e);
}
var Le = null, Vn = null, Gt = null;
function Ph(e) {
  Mi !== null && (Gt ??= []).push(e);
}
var si = 1, Kc = [], Et = 1, un = 1;
function fa() {
  return un - Et - (Le === null ? 0 : Le.length);
}
var Mh = 0, Gr = 0;
function fl(e) {
  Gr = e;
}
var Ar = 0, xr = null, Bi = 0, bo = 0;
function ps() {
  (Ar !== 0 || Ee !== null) && (xr?.clear(), bo++, Bi = ea());
}
function Nh() {
  Ar = 0, xr = null;
}
function zh(e) {
  if (xr !== null) {
    var t = xr.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function vs(e = !1) {
  return e || ps(), ++si;
}
function Xc(e) {
  return Ee === null ? (Ri(e), e.wv) : (e.f & 2) !== 0 ? Hi(e).wv : (Ee.get(e) ?? e).wv;
}
function oi(e, t, r = null) {
  if (e !== null) {
    Ar !== 0 && Ee !== null && (Ar += t.length, Ar > 1e5 && (xr ??= /* @__PURE__ */ new Map()));
    for (var n = 0; n < t.length; n++) {
      var i = Xc(e[n]);
      if (Pr(r)) return !0;
      if (i !== t[n]) return !1;
    }
  }
  return !0;
}
function da(e, t, r = null, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    if (Pr(r)) return !1;
    var s = e[i];
    if ((s.f & 2) === 0) {
      if (Xc(s) > t) return !0;
      continue;
    }
    var o = s;
    if (Ee === null ? Ri(s) : o = Hi(s), Pr(r)) return !1;
    if (o.wv > t) {
      if (o === s ? (s.f & 67108864) !== 0 : !("dv" in o)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(o)) continue;
      if (da(o.deps, t, r, n)) return !0;
      n.add(o);
    }
  }
  return !1;
}
function Qc(e) {
  return (e.f & 4194320) !== 0 && He?.get_record(e) || e;
}
function ha(e) {
  var t = (e.f & 2) !== 0 ? e.parent : e;
  return Pr(t) ? null : t;
}
function Pr(e) {
  return e !== null && (e.f & 16384) !== 0;
}
function ms(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67110912) === 2048) return !0;
  var r = ha(e);
  if ((t & 67108864) !== 0) {
    if (da(e.deps, e.wv, r)) return !0;
  } else {
    var n = Qc(e), i = n.deps, s = n.dv;
    if (s === null) return !0;
    if (Ar !== 0 && (t & 514) === 2 && Ee === null) {
      var o = e, a = Bi;
      if (o.mv === a) return !1;
      if (!oi(i, s, r)) return !0;
      a === Bi && !Pr(r) && (o.mv = a);
    } else if (!oi(i, s, r)) return !0;
  }
  return Pr(r) || (t & 512) !== 0 && Be(e, 0), !1;
}
function eu(e, t, r, n = Ot) {
  var i = e.reactions;
  if (i !== null && !(Qt !== null && Qt.has(e)))
    for (var s = 0; s < i.length; s++) {
      var o = i[s];
      if ((o.f & 2) !== 0) {
        var a = o;
        if (a.mv === r) continue;
        a.mv = r, eu(a, t, r, vt);
      } else t === o && fr.ensure().schedule(t, n);
    }
}
var ut = null, Ft = !1;
function Mr(e) {
  Ft && e && Ui(() => e.abort(fo));
}
function Wi(e, t, r = !1) {
  if (!(!Ft || !t?.ac)) {
    for (var n = it; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === He || pa(me, n)))) return;
    Mr(t.ac), t.ac = null;
  }
}
function $h(e, t) {
  var r = me, n = (t & 2) !== 0;
  if (!(n && Bt && !cs)) {
    var i = r === null || !r.is_fork;
    Wi(e, He?.records?.get(e), !0), (n ? Ee === null || i && Ch(e) : i) && Mr(e.ac);
    for (var s = it; s !== null; s = s.next) pa(r, s) && Wi(e, s.records?.get(e), !0);
  }
}
function tu(e) {
  Mr(e.ac), e.ac = ut;
}
function Ch({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function pa(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (Ee === null || t.previous.size === 0 || e.folded.includes(t));
}
function va(e) {
  if (!Ft || (e.f & 134217728) === 0) return !1;
  e.f ^= nd, Mr(e.ac), e.ac = null;
  for (var t = it; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (Mr(r.ac), r.ac = null);
  }
  return !0;
}
function Dh(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : He !== null && He === me;
}
function ru(e) {
  const t = me;
  var r = Le, n = Et, i = Vn, s = Gt, o = ye, a = Mi, l = Qt, c = et, u = Xt, f = Gr, d = e.f, m = e.deps;
  Et = un, Le = null, Vn = null, Gt = null, ye = (d & 96) === 0 ? e : null, Qt = null, Mi = e, dn(e.ctx), Xt = !1, Gr = ++Mh;
  var h = ut;
  ut = null, Ft && (d & 134217728) !== 0 && $h(e, d);
  try {
    e.f |= el;
    var v = (0, e.fn)();
    if (e.f |= bc, hl(e, d, v, !1), Gt !== null && Sn() && !Xt && un > Et && (e.f & 6146) === 0)
      for (var g = ea(), w = 0; w < Gt.length; w++) eu(Gt[w], e, g);
    return Gt !== null && o !== null && o === a && o !== e && (s === null ? s = Gt : s.push(...Gt)), v;
  } catch (S) {
    var b = S;
    try {
      if (Mc && (d & 2) !== 0) throw S;
      b = mh(S);
    } finally {
      hl(e, d, b, b === S);
    }
    return b;
  } finally {
    var _ = ut?.signal;
    Ft && t !== null && _ !== void 0 && _.addEventListener("abort", () => {
      if (me !== null) {
        const S = At(t);
        S !== me && S.linked && !S.is_fork && (me.merge_requests ??= /* @__PURE__ */ new Set()).add(S);
      }
    }), Le !== null && dl(Le, Le.length), m !== null && dl(m, fa()), e.f ^= el, un = Et, Et = n, Le = r, Vn = i, Gt = s, ye = o, Mi = a, Qt = l, dn(c), Xt = u, Gr = f, ut = h;
  }
}
function dl(e, t) {
  if (Et === 1) for (let r = 0; r < t; r++) e[r].rv = 0;
  else for (let r = t - 1; r >= 0; r--) e[r].rv = Kc.pop();
}
function hl(e, t, r, n) {
  var i = e.deps, s = un - Et, o = e.dv;
  if ((e.f & 16384) !== 0) {
    Mr(ut);
    return;
  }
  if (Ft && ut !== null && (e.f & 134217728) === 0 && (Mr(ut), ut = null), (t & 2) !== 0 && Bt && !cs) {
    Fh(i, s, t, r, n);
    return;
  }
  if ((t & 2) !== 0 && Ee === null && it !== null && it.next !== null && iu(e, t), Le === null && Ee === null && o !== null && s === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var a = 0; a < s; a++) o[a] = i[a].wv;
    o.length !== s && (o.length = s), (t & 2) !== 0 && nu(e, r, n), Ft && (e.ac || ut) && tu(e);
    return;
  }
  Lh(e, t, s, r, n);
}
function nu(e, t, r) {
  if (Mc && r) {
    e.dv = null, Be(e, Ot);
    return;
  }
  var n = e.f & ~Tr;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = vs(!0), n = r ? n | dr : n & ~dr), e.f = n, di(e);
}
function Lh(e, t, r, n, i) {
  var s = Dh(t), o = e.deps, a = o, l = fa();
  (Le !== null || l !== o?.length) && (a = l === 0 ? Le : o.slice(0, l).concat(Le ?? []));
  var c = (!s && Ee === null ? e.dv : Vn) ?? [];
  if (Ee === null) for (var u = 0; u < r; u++) c[u] = a[u].wv;
  else for (u = 0; u < r; u++) {
    var f = a[u];
    (f.f & 2) === 0 ? c[u] = (Ee.get(f) ?? f).wv : c[u] ??= -1;
  }
  if (Ee !== null && (t & 2) !== 0) {
    var d = e, m = Ee.get(d);
    for (s = m !== void 0 && m.wv !== d.wv, u = 0; !s && u < r; u++)
      f = a[u], s = c[u] !== f.wv || (f.f & 6144) !== 0;
    s || iu(d, t);
  }
  c.length !== r && (c.length = r);
  var h = s || ou(e), v = _h() && (e.f & 512) !== 0, g = e.edges;
  if (s && g !== null) {
    if (Le !== null) {
      e.edges = g = g.slice();
      for (f of Le) yn.call(g, f) || (g.push(f), v && (f.reactions ??= []).push(e));
    }
  } else if (!h && g === o) {
    if (g !== null) for (u = l; u < g.length; u++) Gi(e, g[u]);
    if (v && Le !== null) for (f of Le) (f.reactions ??= []).push(e);
    e.edges = a;
  } else {
    var w = new Set(a);
    if (h) for (var b = it; b !== null; b = b.next) for (f of b.records?.get(e)?.deps ?? []) w.add(f);
    var _ = h ? Array.from(w) : a;
    for (f of g ?? []) w.delete(f) || Gi(e, f);
    if (v) for (f of w) (f.reactions ??= []).push(e);
    e.edges = _;
  }
  if (s) {
    var S = He;
    (S.records ??= /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: a,
      dv: c,
      v: n,
      e: i,
      wv: Rh(e, S, n, i),
      ac: ut
    } : {
      deps: a,
      dv: c,
      ac: ut
    });
  } else
    e.deps = a, e.dv = c, Ft && (e.ac || ut) && tu(e), (t & 2) !== 0 && (nu(e, n, i), He?.records?.delete(e));
}
function iu(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = Ft ? e.ac : null, s = i !== null && me !== null && me.is_fork && !i.signal.aborted, o = it; o !== null; o = o.next) o !== He && !o.records?.has(e) && (i === null || s || pa(me, o)) && (n ??= {
      deps: e.deps,
      dv: r.slice(),
      v: e.v,
      wv: e.wv,
      e: (t & dr) !== 0
    }, (o.records ??= /* @__PURE__ */ new Map()).set(e, n));
    s && n !== void 0 && (n.ac = i, e.ac = null);
  }
}
function Rh(e, t, r, n) {
  return e.wv;
  if (!n) {
    var i;
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
}
function su(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | dr : r.f & ~dr) & ~Tr, di(r);
  }
  Ft && Mr(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function ou(e) {
  for (var t = it; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Hh(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || ou(e))) {
    for (var n of t) (r === null || !yn.call(r, n)) && Gi(e, n);
    e.edges = r;
  }
}
function au(e, t) {
  var r = e.reactions ??= [];
  yn.call(r, t) || r.push(t);
}
function Gi(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Yf.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (Le === null || !yn.call(Le, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, yr?.delete(s)), s.v !== Je && di(s), Ft && va(s)) {
      ps(), Be(s, Ot), s.dv = null;
      for (var o = it; o !== null; o = o.next) o.records?.delete(s);
      yr?.delete(s);
    }
    $d(s), ma(s);
  }
}
function ma(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) Gi(e, t[r]);
}
function ai(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    Be(e, 0);
    var r = we;
    we = e;
    var n = null;
    if (0)
      var i, s;
    try {
      if ((t & 16777232) !== 0 ? xh(e) : ca(e), Uc(e), (e.f & 16384) !== 0) return;
      var o = ru(e);
      if (e.teardown = typeof o == "function" ? o : null, (t & 96) === 0 && (e.wv = si), 0)
        for (var a of e.edges) ;
    } finally {
      we = r;
    }
  }
}
async function Dt() {
  await Promise.resolve(), ta();
}
function p(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  Th?.add(e);
  var i = null, s = !1;
  if (ye !== null && !Xt && !(we !== null && (we.f & 16384) !== 0) && (Qt === null || !Qt.has(e))) {
    n = r && (e.f & 512) === 0 && (ye.f & 512) !== 0;
    var o = ye.deps;
    if ((ye.f & 2097152) !== 0)
      e.rv < Et && (Et !== 1 && Kc.push(e.rv), e.rv = un++, Le !== null ? Le.push(e) : (o === null || o[e.rv - Et] !== e) && (Le = [e])), s = !0;
    else {
      i = ye;
      var a = ye.edges;
      (a === null || !yn.call(a, e)) && (ye.edges = a === null ? [e] : [...a, e]), au(e, ye);
    }
  }
  if (0) {
    if (!Xt && He === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (ye === null || (ye.f & 2097152) === 0) && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (0 && !e.trace) {
      if (l)
        var c, u;
    }
  }
  if (Bt && !cs) {
    var f = cu(e);
    if (f !== void 0) {
      if (f.e) throw f.v;
      return f.v;
    }
  }
  var d;
  if (r) {
    var m = e, h = (t & 32768) === 0 && m.edges === null;
    if (n && (m.f |= 512), (t & 512) === 0 && !h) {
      var v = Ar === 0;
      v && (Ar = 1, Bi = ea());
      try {
        Ee === null ? Ri(m) : d = Hi(m);
      } finally {
        v && Nh(), n && (Ic(m), lu(m));
      }
    } else Ee === null ? Ri(m) : d = Hi(m);
    if (d !== void 0 && s) {
      var g = e.rv - Et, w = Vn ??= new Array(g + 1), b = w[g];
      b === void 0 ? w[g] = d.wv : b !== d.wv && (w[g] = -1);
    }
  } else Ee !== null && (d = Ee.get(e));
  if (i !== null && jh(i, e, d === void 0 ? e.wv : d.wv), d !== void 0 && d !== e) {
    if (d.e) throw d.v;
    return d.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function jh(e, t, r) {
  var n = Qc(e), i = n.deps;
  n.dv !== null && (i === null || !yn.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function lu(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      au(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Ic(t), lu(t));
}
function Fh(e, t, r, n, i) {
  for (var s = 0, o = fa(), a = 0; a < t; a++) {
    var l = a < o ? e[a] : Le[a - o];
    s = Math.max(s, uu(l));
  }
  Jc = {
    v: n,
    wv: s,
    e: i,
    assigned: (r & Tr) !== 0
  };
}
function cu(e) {
  var t = e.wv > hs ? void 0 : Re?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (Re ?? ji()).derived_cache ??= /* @__PURE__ */ new Map(), i = n.get(r);
  if (i !== void 0) return i;
  var s = t ?? Ee?.get(r), o = s === void 0 ? (r.f & Tr) !== 0 : s.assigned, a = s === void 0 && !o ? r.dv : null, l = r.deps ?? [], c = o || a !== null, u = a?.length ?? l.length;
  s ??= {
    v: r.v,
    wv: r.wv,
    e: (r.f & dr) !== 0,
    assigned: (r.f & Tr) !== 0
  };
  for (var f = 0; c && f < u; f++) {
    var d = uu(l[f]);
    c = a === null ? d <= s.wv : d === a[f];
  }
  return c ? i = s : (ls(r), i = Jc, s.wv < i.wv && !s.e && !i.e && r.equals.call(s, i.v) && (i.wv = s.wv)), n.set(r, i), i;
}
function uu(e) {
  return (cu(e) ?? Ee?.get(e) ?? e).wv;
}
function rn(e) {
  var t = Xt;
  try {
    return Xt = !0, e();
  } finally {
    Xt = t;
  }
}
var Zh = [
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
], Gk = [
  ...Zh,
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
], Uh = ["touchstart", "touchmove"];
function Bh(e) {
  return Uh.includes(e);
}
var Wh = [
  "$state",
  "$state.raw",
  "$state.deep",
  "$derived",
  "$derived.deep",
  "$derived.by"
], qk = [
  ...Wh,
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
], Ln = /* @__PURE__ */ Symbol("events"), Ni = /* @__PURE__ */ Symbol("propagation stopped at"), fu = /* @__PURE__ */ new Set(), yo = /* @__PURE__ */ new Set();
function Gh(e) {
  if (!fe) return;
  hn(e, "onload"), hn(e, "onerror");
  const t = e.__e;
  t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
    e.isConnected && fh(e, t);
  }));
}
function qh(e, t, r, n = {}) {
  var i = F != null;
  function s(...o) {
    if (i) return Ui(() => r?.apply(this, o));
    var a = o[0];
    if (n.capture || ko.call(t, a), n.capture || a[Ni] !== t) return Ui(() => r?.call(this, a));
  }
  return Fc(t, e, s, n), s;
}
function Xr(e, t, r, n, i) {
  var s = {
    capture: n,
    passive: i
  }, o = qh(e, t, r, s);
  F == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && aa(() => {
    uh(t, e, o, s);
  });
}
function R(e, t, r) {
  (t[Ln] ??= {})[e] = r;
}
function st(e) {
  for (var t = 0; t < e.length; t++) fu.add(e[t]);
  for (var r of yo) r(e);
}
var ki = /* @__PURE__ */ new Map();
function Vh(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if (!t.has(s)) {
        t.add(s);
        var o = Bh(s);
        for (const c of [e, document]) {
          var a = ki.get(c);
          a === void 0 && (a = /* @__PURE__ */ new Map(), ki.set(c, a));
          var l = a.get(s);
          l === void 0 ? (c.addEventListener(s, ko, { passive: o }), a.set(s, 1)) : a.set(s, l + 1);
        }
      }
    }
  };
  return r(ss(fu)), yo.add(r), () => {
    for (var n of t) for (const o of [e, document]) {
      var i = ki.get(o), s = i.get(n);
      --s == 0 ? (o.removeEventListener(n, ko), i.delete(n), i.size === 0 && ki.delete(o)) : i.set(n, s);
    }
    yo.delete(r);
  };
}
var Ds = null, Ls = !1;
function ko(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[Ni] === t)) {
    r || delete e[Ni];
    var n = t.ownerDocument, i = e.type, s = e.composedPath?.() || [], o = s[0] || e.target;
    Ds = e, Ls || (Ls = !0, setTimeout(() => {
      Ls = !1, Ds = null;
    }));
    var a = 0, l = Ds === e && e[Ln];
    if (l) {
      var c = s.indexOf(l);
      if (c !== -1 && (t === document || t === window)) {
        e[Ln] = t;
        return;
      }
      var u = s.indexOf(t);
      if (u === -1) return;
      c <= u && (a = c);
    }
    if (o = s[a] || e.target, o !== t) {
      Bo(e, "currentTarget", {
        configurable: !0,
        get() {
          return o || n;
        }
      });
      var f = ye, d = we;
      Pt(null), er(null);
      try {
        for (var m, h = []; o !== null && o !== t; ) {
          try {
            var v = o[Ln]?.[i];
            v != null && (!o.disabled || e.target === o) && v.call(o, e);
          } catch (g) {
            m ? h.push(g) : m = g;
          }
          if (e.cancelBubble) {
            r || (e[Ni] = t);
            break;
          }
          a++, o = a < s.length ? s[a] : null;
        }
        if (m) {
          for (let g of h) queueMicrotask(() => {
            throw g;
          });
          throw m;
        }
      } finally {
        o = null, e[Ln] = t, delete e.currentTarget, Pt(f), er(d);
      }
    }
  }
}
var Jh = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Yh(e) {
  return Jh?.createHTML(e) ?? e;
}
function Kh(e) {
  var t = Rc("template");
  return lh(t, Yh(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Er(e, t) {
  var r = we;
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
    if (fe)
      return Er(ke, null), ke;
    n === void 0 && (n = Kh(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ hr(n)));
    var s = ch(n, !0);
    return r ? Er(/* @__PURE__ */ hr(s), Hc(s)) : Er(s, s), s;
  };
}
function on(e = "") {
  if (!fe) {
    var t = eh(e + "");
    return Er(t, t), t;
  }
  var r = ke;
  return Ut(r) !== 3 ? (Cr(r, r = ii()), at(r)) : us(r), Er(r, r), r;
}
function qr() {
  if (fe)
    return Er(ke, null), ke;
  var e = Kr(), t = th(""), r = Yr();
  return jt(e, t), jt(e, r), Er(t, r), e;
}
function j(e, t) {
  if (fe) {
    var r = we;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = ke), fi();
    return;
  }
  e !== null && Cr(e, t);
}
var Xh = os | kn, pl = !1, Qh = class {
  parent;
  is_pending = !1;
  transform_error;
  #t;
  #r = fe ? ke : null;
  #e;
  #o;
  #i;
  #s = null;
  #n = null;
  #a = null;
  #l = null;
  local_pending_count = 0;
  #d = !1;
  #u = [];
  effect_pending = null;
  effect_pending_subscriber = null;
  constructor(e, t, r, n) {
    this.#t = e, this.#e = t, this.#o = (i) => {
      var s = we;
      s.b = this, s.f |= 128, r(i);
    }, this.parent = we.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), this.#i = hi(() => {
      if (fe) {
        const i = Vo(this.#r);
        fi();
        const s = !1;
        if (i.startsWith("[?")) {
          const o = JSON.parse(i.slice(2));
          this.#f(o);
        } else s ? this.#w() : this.#g();
      } else this.#m();
    }, Xh), fe && (this.#t = ke);
  }
  #g() {
    var e = fe;
    try {
      this.#s = gt(() => this.#o(this.#t));
    } catch (t) {
      e && Kt(!0), this.error(t);
    }
  }
  #f(e) {
    const t = this.#e.failed, { reset: r, invoke_onerror: n } = this.#v(e);
    lr(n), t && (this.#a = gt(() => {
      t(this.#t, () => e, () => r);
    }));
  }
  #v(e) {
    var t = !1, r = !1;
    const n = () => {
      if (!this.#c()) {
        if (t) {
          cd();
          return;
        }
        t = !0, r && yd(), this.#a !== null && pn(this.#a, () => {
          this.#a = null;
        }), this.#h(() => {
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
            Jt(s, this.#i && this.#i.parent);
          }
      }
    };
  }
  #c() {
    return (this.#i.f & (_c | ao)) !== 0;
  }
  #w() {
    const e = this.#e.pending;
  }
  #m() {
    try {
      this.local_pending_count = 0, this.#s = gt(() => {
        this.#o(this.#t);
      });
      const r = void 0;
      var e = fr.ensure();
      if (r && !this.is_ready(e)) {
        this.is_pending = !0;
        var t = this.#l = Kr();
        ua(this.#s, t), this.#n = gt(() => r(this.#t)), Dd.add(this);
      }
    } catch (r) {
      this.error(r);
    }
  }
  defer_effect(e) {
    this.#u.push(e);
  }
  #h(e) {
    var t = we, r = ye, n = et;
    er(this.#i), Pt(this.#i), dn(this.#i.ctx);
    var i = null;
    try {
      return fr.ensure().with_view(e);
    } finally {
      er(t), Pt(r), dn(n);
    }
  }
  is_ready(e) {
    return e.is_boundary_ready(this.#s);
  }
  reveal() {
    if (this.is_pending = !1, this.#n && pn(this.#n, () => {
      this.#n = null;
    }), this.#l) {
      var e = null;
      Cr(this.#t, this.#l), this.#l = null;
    }
  }
  queue_effects(e) {
    for (const t of this.#u)
      Be(t, Ot), e.push(t);
    this.#u.length = 0;
  }
  update_effect_pending(e) {
  }
  error(e) {
    if (e === Or || !pl || !this.#e.onerror && !this.#e.failed) throw e;
    this.#_(e);
  }
  #_(e) {
    if (!pl) return;
    this.#s && (lt(this.#s), this.#s = null), this.#n && (lt(this.#n), this.#n = null), this.#a && (lt(this.#a), this.#a = null), fe && (at(this.#r), yt(), at(Li()));
    let t = this.#e.failed;
    const r = (n) => {
      if (this.#c()) return;
      const { reset: i, invoke_onerror: s } = this.#v(n);
      s(), t && !this.#c() && (this.#a = this.#h(() => {
        try {
          return gt(() => {
            var o = we;
            o.b = this, o.f |= 128, t(this.#t, () => n, () => i);
          });
        } catch (o) {
          return Jt(o, this.#i.parent), null;
        }
      }));
    };
    lr(() => {
      if (!this.#c()) {
        var n;
        try {
          n = this.transform_error(e);
        } catch (i) {
          Jt(i, this.#i && this.#i.parent);
          return;
        }
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(r, (i) => Jt(i, this.#i && this.#i.parent)) : r(n);
      }
    });
  }
}, vl = !0;
function Z(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[uo] ??= tn(e)) && (e[uo] = r, sh(e, `${r}`));
}
function ga(e, t) {
  return du(e, t);
}
function ep(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = fe, i = ke;
  try {
    for (var s = /* @__PURE__ */ hr(r); s && (Ut(s) !== 8 || tn(s) !== "["); ) s = /* @__PURE__ */ rr(s);
    if (!s) throw Or;
    Kt(!0), at(s);
    const o = du(e, {
      ...t,
      anchor: s
    });
    return Kt(!1), o;
  } catch (o) {
    if (o instanceof Error && o.message.split(`
`).some((a) => a.startsWith("https://svelte.dev/e/"))) throw o;
    return o !== Or && console.warn("Failed to hydrate: ", o), t.recover === !1 && md(), ra(r), Kt(!1), ga(e, t);
  } finally {
    Kt(n), at(i);
  }
}
function du(e, t) {
  var r = void 0, n = qo;
  Di(!1);
  try {
    return tp(e, t);
  } finally {
    Di(n);
  }
}
function tp(e, { target: t, anchor: r, props: n = {}, events: i, context: s, intro: o = !0, transformError: a, renderer: l }) {
  var c = void 0, u = kh(() => {
    var f = r ?? jt(t, Yr());
    new Qh(f, { pending: () => {
    } }, (m) => {
      je({});
      var h = et;
      if (s && (h.c = s), i && (n.$$events = i), fe && Er(m, null), vl = o, c = e(m, n) || Ko(), vl = !0, fe && (we.nodes.end = ke, ke === null || Ut(ke) !== 8 || tn(ke) !== "]"))
        throw as(), Or;
      Fe();
    }, a);
    var d = l ? null : Vh(t);
    return () => {
      if (d?.(), f !== r) {
        var m = jc(f);
        m && ih(m, f);
      }
    };
  });
  return So.set(c, u), c;
}
var So = /* @__PURE__ */ new WeakMap();
function hu(e, t) {
  const r = So.get(e);
  return r ? (So.delete(e), r(t)) : Promise.resolve();
}
var pu = class {
  anchor;
  #t = /* @__PURE__ */ new Map();
  #r = /* @__PURE__ */ new Map();
  #e = /* @__PURE__ */ new Map();
  #o = /* @__PURE__ */ new Set();
  #i = !0;
  #s = null;
  #n = null;
  constructor(e, t = !0) {
    this.anchor = e, this.#i = t, this.#s = F;
  }
  #a(e, t) {
    if (this.#t.has(t)) {
      if (e && t.is_skipped(e)) {
        Be(e, Ot), this.#l(t);
        return;
      }
      var r = null, n = this.#t.get(t), i = this.#r.get(n);
      if (i)
        Sr(i), this.#o.delete(n);
      else {
        var s = this.#e.get(n);
        s && (this.#r.set(n, s.effect), this.#e.delete(n), sa(Hc(s.fragment)), Cr(this.anchor, s.fragment), i = s.effect, i.f &= ~ur, Sr(i));
      }
      this.#l(t);
      for (const [o, a] of this.#r) {
        if (o === n || this.#o.has(o)) continue;
        const l = () => {
          if (Array.from(this.#t.values()).includes(o)) {
            var c = Kr();
            ua(a, c), a.f |= ur, Sr(a), jt(c, Yr()), this.#e.set(o, {
              effect: a,
              fragment: c
            });
          } else lt(a);
          this.#o.delete(o), this.#r.delete(o);
        };
        this.#i || !i ? (this.#o.add(o), pn(a, l, !1)) : l();
      }
    }
  }
  #l = (e) => {
    for (const r of this.#t.keys()) (r === e || !r.linked) && this.#t.delete(r);
    const t = Array.from(this.#t.values());
    for (const [r, n] of this.#e) t.includes(r) || (lt(n.effect), this.#e.delete(r));
  };
  ensure(e, t) {
    var r = me, n = Lc();
    if (t && !this.#r.has(e) && !this.#e.has(e))
      if (n) {
        var i = Kr(), s = Yr();
        jt(i, s);
        var o = gt(() => t(s));
        o.f |= ur, r.unskip_new_effect(o), this.#e.set(e, {
          effect: o,
          fragment: i
        });
      } else this.#r.set(e, gt(() => t(this.anchor)));
    if (this.#t.set(r, e), fe && (this.anchor = ke), n) {
      for (const [l, c] of this.#r) l === e ? r.unskip_effect(c) : r.skip_effect(c);
      for (const [l, c] of this.#e) l === e ? r.unskip_effect(c.effect) : r.skip_effect(c.effect);
      this.#n ??= this.#a.bind(this, we), r.oncommit(this.#n), r.ondiscard(this.#l);
    } else if (this.#a(null, r), r !== null && r.has_skipped_branches) {
      var a = this.#r.get(e);
      a !== void 0 && r.unskip_effect(a);
    }
  }
};
function de(e, t, r = !1) {
  var n;
  fe && (n = ke, fi());
  var i = new pu(e);
  function s(o, a) {
    if (fe) {
      var l = Vo(n);
      if (o !== parseInt(l.substring(1))) {
        var c = Li();
        at(c), i.anchor = c, Kt(!1), i.ensure(o, a), Kt(!0);
        return;
      }
    }
    i.ensure(o, a);
  }
  hi(() => {
    var o = !1;
    t((a, l = 0) => {
      o = !0, s(l, a);
    }), o || s(-1, null);
  }, r ? os : 0);
}
var rp = /* @__PURE__ */ Symbol("NaN");
function np(e, t, r) {
  fe && fi();
  var n = new pu(e), i = !Sn();
  hi(() => {
    var s = t();
    s !== s && (s = rp), i && s !== null && typeof s == "object" && (s = {}), n.ensure(s, r);
  });
}
function fn(e) {
  return typeof e == "object" ? ip(e) : e ?? "";
}
var qi = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function ip(e) {
  var t = [], r = /* @__PURE__ */ new Map();
  function n(o) {
    var a = t.length;
    if (t.push(o), !qi.test(o)) {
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
      } else if (ui(o)) for (var l = 0; l < o.length; l++) s(o[l]);
      else if (typeof o == "object") for (var c in o) {
        var u = o[c];
        if (u && c) s(c);
        else if (u === !1) for (var f of c.split(qi)) {
          var d = r.get(f);
          if (d) {
            r.delete(f);
            for (var m of d) m < t.length - 2 ? t[m] = t[m + 1] = "" : (i(), i());
          }
        }
      }
    }
  }
  return s(e), t.join("");
}
function sp(e, t) {
  for (var r = 0; (r = e.indexOf(t, r)) >= 0; ) {
    var n = r + t.length;
    if ((r === 0 || qi.test(e[r - 1])) && (n === e.length || qi.test(e[n]))) {
      if (n === e.length) return e.substring(0, r - 1);
      e = e.substring(0, r) + e.substring(n + 1);
    } else r = n;
  }
  return e;
}
function op(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r)
    for (var i of Object.keys(r)) r[i] ? n = n ? n + " " + i : i : n.length && (n = sp(n, i));
  return n === "" ? null : n;
}
function ml(e, t = !1) {
  var r = t ? " !important;" : ";", n = "";
  for (var i of Object.keys(e)) {
    var s = e[i];
    s != null && s !== "" && (n += " " + i + ": " + s + r);
  }
  return n;
}
function Rs(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function ap(e, t) {
  if (t) {
    var r = "", n, i;
    if (Array.isArray(t) ? (n = t[0], i = t[1]) : n = t, e) {
      e = String(e).trim();
      var s = !1, o = 0, a = [];
      n && a.push(...Object.keys(n).map(Rs)), i && a.push(...Object.keys(i).map(Rs));
      var l = 0, c = "", u = null;
      const h = e.length;
      for (var f = 0; f <= h; f++) {
        var d = e[f];
        if (s)
          s === d && (s = !1);
        else if (d === "/" && e[f + 1] === "*") {
          var m = e.indexOf("*/", f + 2);
          if (m === -1) break;
          c += e.slice(l, f), f = m + 1, l = f + 1;
        } else d === '"' || d === "'" ? s = d : d === "(" ? o++ : d === ")" ? o-- : o === 0 && (d === ":" && u === null ? u = Rs((c + e.slice(l, f)).trim()) : (d === ";" || f === h) && (u !== null && !a.includes(u) && (c += e.slice(l, f), r += " " + c.trim() + ";"), l = f + 1, c = "", u = null));
      }
    }
    return n && (r += ml(n)), i && (r += ml(i, !0)), r = r.trim(), r === "" ? null : r;
  }
  return e == null ? null : String(e);
}
function lp(e, t) {
  return t;
}
function cp(e, t, r) {
  for (var n = [], i = t.length, s, o = 0; o < i; o++) {
    let u = t[o];
    pn(u, () => {
      if (s) {
        if (s.pending.delete(u), s.done.add(u), s.pending.size === 0) {
          var f = e.outrogroups;
          Ao(e, ss(s.done)), f.delete(s), f.size === 0 && (e.outrogroups = null);
        }
      } else n.push(u);
    }, !1);
  }
  if (n.length === i) {
    var a = r !== null && e.pending.size === 0;
    if (a) {
      var l = r, c = jc(l);
      ra(c), jt(c, l), e.items.clear();
    }
    Ao(e, t, !a);
  } else {
    s = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const u of n) s.pending.delete(u);
    (e.outrogroups ??= /* @__PURE__ */ new Set()).add(s);
  }
}
function vu(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values()) for (const n of r) t.add(e.items.get(n).e);
  return t;
}
function Ao(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? vu(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (n?.has(s)) {
      s.f |= ur;
      const o = Kr();
      ua(s, o), Sr(s), s !== e.effect.last && (Lt(e, s.prev, s.next), Lt(e, e.effect.last, s), Lt(e, s, null));
    } else lt(t[i], r);
  }
}
function up(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var gl = /* @__PURE__ */ new WeakMap(), wl = {};
function _l() {
  var e = gl.get(F ?? wl);
  if (e) return e;
  var t = Yr();
  if (F) {
    var r = Kr();
    jt(r, t);
  }
  return gl.set(F ?? wl, t), t;
}
function Qe(e, t, r, n, i, s = null) {
  var o = e, a = /* @__PURE__ */ new Map(), l = (t & 4) !== 0, c = F;
  if (l) {
    var u = e;
    o = fe ? at(/* @__PURE__ */ hr(u)) : jt(u, Yr());
  }
  fe && fi();
  var f = null, d = /* @__PURE__ */ Xo(() => {
    var _ = r();
    return ui(_) ? _ : _ == null ? [] : ss(_);
  }), m = /* @__PURE__ */ new Map(), h = 0;
  function v(_) {
    if ((b.effect.f & 16384) === 0) {
      var S = null;
      if (b.pending.delete(_), h !== 1) {
        var y = p(d);
        b.fallback = f, fp(b, y, o, t, n), f !== null && (y.length === 0 ? (f.f & 268435456) === 0 ? Sr(f) : (f.f ^= ur, Rn(f, null, o)) : pn(f, () => {
          f = null;
        })), w();
      }
    }
  }
  function g(_) {
    b.pending.delete(_), (b.effect.f & 16384) === 0 && w();
  }
  function w() {
    for (var _, S = b.effect.last; S !== null; ) {
      var y = S.prev;
      if ((S.f & 32) !== 0 && S !== f) {
        if ((S.f & 268435456) === 0) break;
        _ ??= vu(b), !_.has(S) && !up(b, S) && lt(S);
      }
      S = y;
    }
  }
  var b = {
    effect: hi(() => {
      var _ = ++h === 1, S = p(d), y = S.length;
      let x = !1;
      fe && Vo(o) === "[!" != (y === 0) && (o = Li(), at(o), Kt(!1), x = !0);
      for (var C = /* @__PURE__ */ new Set(), T = me, N = Lc() || !1, D = 0; D < y; D += 1) {
        fe && Ut(ke) === 8 && tn(ke) === "]" && (o = ke, x = !0, Kt(!1));
        var $ = S[D], re = n($, D);
        if (0)
          var se;
        var z = _ ? null : a.get(re);
        z ? (z.v && ni(z.v, $), z.i && ni(z.i, D), N && T.unskip_effect(z.e)) : (z = dp(a, _ ? o : _l(), $, re, D, i, t, r), _ || (z.e.f |= ur), N && T.unskip_new_effect(z.e), a.set(re, z)), C.add(re);
      }
      if (y === 0 && s && !f && (_ ? f = gt(() => s(o)) : (f = gt(() => s(_l())), f.f |= ur, N && T.unskip_new_effect(f))), N && f !== null && (y === 0 ? T.unskip_effect(f) : T.skip_effect(f)), y > C.size && fd({
        a: "",
        b: "",
        value: ""
      }), fe && y > 0 && at(Li()), !_ || N) {
        if (m.set(T, C), N) {
          if (a.size !== C.size)
            for (const [ie, pe] of a) C.has(ie) || T.skip_effect(pe.e);
          T.oncommit(v), T.ondiscard(g);
        } else if (v(T), T !== null && T.has_skipped_branches) {
          for (const ie of C) {
            var ce = a.get(ie);
            ce !== void 0 && T.unskip_effect(ce.e);
          }
          y === 0 && f !== null && T.unskip_effect(f);
        }
      }
      x && Kt(!0), p(d);
    }),
    flags: t,
    items: a,
    pending: m,
    outrogroups: null,
    fallback: f
  };
  fe && (o = ke);
}
function $n(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function fp(e, t, r, n, i) {
  var s = (n & 8) !== 0, o = t.length, a = e.items, l = $n(e.effect.first), c, u = null, f, d = [], m = [], h, v, g, w;
  if (s) for (w = 0; w < o; w += 1)
    h = t[w], v = i(h, w), g = a.get(v).e, (g.f & 268435456) === 0 && (g.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(g));
  for (w = 0; w < o; w += 1) {
    if (h = t[w], v = i(h, w), g = a.get(v).e, e.outrogroups !== null) for (const $ of e.outrogroups)
      $.pending.delete(g), $.done.delete(g);
    if ((g.f & 8192) !== 0 && (Sr(g), s && (g.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & 268435456) !== 0)
      if (g.f ^= ur, s && g.nodes?.a?.unfix(), g === l)
        Rn(g, null, r), Sr(g);
      else {
        var b = u ? u.next : l;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), Lt(e, u, g), Lt(e, g, b), Rn(g, b, r), Sr(g), u = g, d = [], m = [], l = $n(u.next);
        continue;
      }
    if (g !== l) {
      if (c !== void 0 && c.has(g)) {
        if (d.length < m.length) {
          var _ = m[0], S;
          u = _.prev;
          var y = d[0], x = d[d.length - 1];
          for (S = 0; S < d.length; S += 1) Rn(d[S], _, r);
          for (S = 0; S < m.length; S += 1) c.delete(m[S]);
          Lt(e, y.prev, x.next), Lt(e, u, y), Lt(e, x, _), l = _, u = x, w -= 1, d = [], m = [];
        } else
          c.delete(g), Rn(g, l, r), Lt(e, g.prev, g.next), Lt(e, g, u === null ? e.effect.first : u.next), Lt(e, u, g), u = g;
        continue;
      }
      for (d = [], m = []; l !== null && l !== g; )
        (c ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = $n(l.next);
      if (l === null) continue;
    }
    (g.f & 268435456) === 0 && d.push(g), u = g, l = $n(g.next);
  }
  if (e.outrogroups !== null) {
    for (const $ of e.outrogroups) $.pending.size === 0 && (Ao(e, ss($.done)), e.outrogroups?.delete($));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (l !== null || c !== void 0) {
    var C = [];
    if (c !== void 0)
      for (g of c) (g.f & 8192) === 0 && C.push(g);
    for (; l !== null; )
      (l.f & 268443648) === 0 && l !== e.fallback && C.push(l), l = $n(l.next);
    var T = C.length;
    if (T > 0) {
      var N = (n & 4) !== 0 && o === 0 ? r : null;
      if (s) {
        for (w = 0; w < T; w += 1) {
          var D = C[w].nodes?.a;
          D?.measure(), D?.capture_size();
        }
        for (w = 0; w < T; w += 1) C[w].nodes?.a?.set_position();
        for (w = 0; w < T; w += 1) C[w].nodes?.a?.set_transform();
      }
      cp(e, C, N);
    }
  }
  s && lr(() => {
    if (f !== void 0)
      for (g of f) g.nodes?.a?.apply();
  });
}
function dp(e, t, r, n, i, s, o, a) {
  var l = (o & 1) !== 0 ? (o & 16) === 0 ? /* @__PURE__ */ zc(r, !1, !1) : ri(r) : null, c = (o & 2) !== 0 ? ri(i) : null;
  return {
    v: l,
    i: c,
    e: gt(() => (s(t, l ?? r, c ?? i, a), () => {
      e.delete(n);
    }))
  };
}
function Rn(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, s = t && (t.f & 268435456) === 0 ? t.nodes.start : r; n !== null; ) {
      var o = /* @__PURE__ */ rr(n);
      if (Cr(s, n), n === i) return;
      n = o;
    }
}
function Lt(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Ye(e, t, r, n, i, s) {
  var o = e[lo];
  if (fe || o !== r || o === void 0) {
    var a = op(r, n, s);
    (!fe || a !== fs(e, "class")) && (a == null ? hn(e, "class") : t ? e.className = a : na(e, "class", a)), e[lo] = r;
  } else if (s && i !== s) for (var l in s) {
    var c = !!s[l];
    (i == null || c !== !!i[l]) && vh(e, l, c);
  }
  return s;
}
function Hs(e, t = {}, r, n) {
  for (var i in r) {
    var s = r[i];
    t[i] !== s && (r[i] == null ? hh(e, i) : dh(e, i, s, n));
  }
}
function An(e, t, r, n) {
  var i = e[co];
  if (fe || i !== t) {
    var s = ap(t, n);
    (!fe || s !== fs(e, "style")) && (s == null ? hn(e, "style") : ph(e, s)), e[co] = t;
  } else n && (Array.isArray(n) ? (Hs(e, r?.[0], n[0]), Hs(e, r?.[1], n[1], "important")) : Hs(e, r, n));
  return n;
}
function hp(e, t) {
  if (F) {
    oa(F, e, "selected", t);
    return;
  }
  t ? _o(e, "selected") || na(e, "selected", "") : hn(e, "selected");
}
function pp(e, t) {
  var r = e.__defaultValue, n = e.multiple, i = n ? r ?? [] : null;
  if (!(n && !ui(i))) {
    var s = e.selectedIndex, o = t && n ? new Set(e.selectedOptions) : null;
    for (var a of e.options) {
      var l = Eo(a);
      hp(a, n ? Vc(i, l) : $c(l, r));
    }
    if (t)
      if (o !== null) for (a of e.options) {
        var c = o.has(a);
        a.selected !== c && (a.selected = c);
      }
      else e.selectedIndex !== s && (e.selectedIndex = s);
  }
}
function xo(e, t, r = !1) {
  if (e.multiple) {
    if (t == null) return;
    if (!ui(t)) return ld();
    for (var n of e.options) n.selected = Vc(t, Eo(n));
    return;
  }
  for (n of e.options) {
    var i = Eo(n);
    if ($c(i, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function bl(e) {
  var t = new MutationObserver((r) => {
    r.every(vp) || ("__defaultValue" in e && pp(e, !1), "__value" in e && xo(e, e.__value));
  });
  t.observe(e, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["value"]
  }), aa(() => {
    t.disconnect();
  });
}
function Eo(e) {
  return "__value" in e ? e.__value : e.value;
}
function vp(e) {
  if (e.target.closest("selectedcontent") !== null) return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((r) => r.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
var mp = /* @__PURE__ */ Symbol("is custom element"), gp = /* @__PURE__ */ Symbol("is html"), wp = sd ? "link" : "LINK";
function wt(e) {
  if (fe) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, _o(e, "value")) {
          var n = e.value;
          ue(e, "value", null), e.value = n;
        }
        if (_o(e, "checked")) {
          var i = e.checked;
          ue(e, "checked", null), e.checked = i;
        }
      }
    };
    e[Un] = r, lr(r), qc();
  }
}
function mu(e, t) {
  var r = wa(e);
  r.value === (r.value = t ?? void 0) || F == null && typeof t == "string" && e.value === t || oh(e, t);
}
function sn(e, t) {
  var r = wa(e);
  r.checked !== (r.checked = t ?? void 0) && ah(e, t);
}
function ue(e, t, r, n) {
  var i = wa(e);
  if (fe && (i[t] = fs(e, t), t === "src" || t === "srcset" || t === "href" && ia(e) === wp)) {
    n || void 0;
    return;
  }
  var s = i[t];
  s !== (i[t] = r) && (r == null ? hn(e, t) : typeof r != "string" && bp(e).has(t) ? e[t] = r : fe && (typeof r == "number" || typeof r == "boolean") && s === String(r) || na(e, t, r));
}
function wa(e) {
  return e[Sc] ??= {
    [mp]: ia(e).includes("-"),
    [gp]: F == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var yl = /* @__PURE__ */ new Map(), _p = /* @__PURE__ */ new Set();
function bp(e) {
  if (F) return _p;
  var t = fs(e, "is"), r = t || ia(e), n = yl.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && yl.set(r, n);
  for (var i, s = e, o = Element.prototype; o !== s; ) {
    i = Kf(s);
    for (var a in i) i[a].set && a !== "innerHTML" && a !== "textContent" && a !== "innerText" && n.add(a);
    s = gc(s);
  }
  return n;
}
function vn(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  Ih(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = js(e) ? Fs(s) : s, r(s), me !== null && n.add(me), await Dt(), s !== (s = t())) {
      var o = e.selectionStart, a = e.selectionEnd, l = e.value.length;
      if (e.value = s ?? "", a !== null) {
        var c = e.value.length;
        o === a && a === l && c > l ? (e.selectionStart = c, e.selectionEnd = c) : (e.selectionStart = o, e.selectionEnd = Math.min(a, c));
      }
    }
  }), (fe && e.defaultValue !== e.value || rn(t) == null && e.value) && (r(js(e) ? Fs(e.value) : e.value), me !== null && n.add(me)), la(() => {
    var i = t();
    e === document.activeElement && n.has(He) || js(e) && i === Fs(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function js(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Fs(e) {
  return e === "" ? null : +e;
}
function Zs(e, t) {
  return e === t || e?.[Wr] === t;
}
function We(e = Ko(), t, r, n) {
  var i = et.r, s = we;
  return Sh(() => {
    var o, a;
    return la(() => {
      o = a, a = n?.() || [], rn(() => {
        Zs(r(...a), e) || (t(e, ...a), o && Zs(r(...o), e) && t(null, ...o));
      });
    }), () => {
      let l = s;
      for (; l !== i && l.parent !== null && l.parent.f & 33554432; ) l = l.parent;
      const c = () => {
        a && Zs(r(...a), e) && t(null, ...a);
      }, u = l.teardown;
      l.teardown = () => {
        c(), u?.();
      };
    };
  }), e;
}
var Si = !1;
function yp(e) {
  var t = Si;
  try {
    return Si = !1, [e(), Si];
  } finally {
    Si = t;
  }
}
function pi(e, t, r, n) {
  var i = !0, s = (r & 8) !== 0, o = (r & 16) !== 0, a = n, l = !0, c = void 0, u = () => o && i ? (c ??= /* @__PURE__ */ ti(n), p(c)) : (l && (l = !1, a = o ? rn(n) : n), a);
  let f;
  if (s) {
    var d = Wr in e || kc in e;
    f = Vt(e, t)?.set ?? (d && t in e ? (_) => e[t] = _ : void 0);
  }
  var m, h = !1;
  s ? [m, h] = yp(() => e[t]) : m = e[t], m === void 0 && n !== void 0 && (m = u(), f && (i && gd({ key: t }), f(m)));
  var v;
  if (i ? v = () => {
    var _ = e[t];
    return _ === void 0 ? u() : (l = !0, _);
  } : v = () => {
    var _ = e[t];
    return _ !== void 0 && (a = void 0), _ === void 0 ? a : _;
  }, i && (r & 4) === 0) return v;
  if (f) {
    var g = e.$$legacy;
    return (function(_, S) {
      return arguments.length > 0 ? ((!i || !S || g || h) && f(S ? v() : _), _) : v();
    });
  }
  var w = ((r & 1) !== 0 ? ti : Xo)(v);
  s && p(w);
  var b = we;
  return (function(_, S) {
    if (arguments.length > 0) {
      const y = S ? p(w) : i && s ? Ne(_) : _;
      return P(w, y), a !== void 0 && (a = y), _;
    }
    return (b.f & 16384) !== 0 ? w.v : p(w);
  });
}
function kp(e) {
  return new Sp(e);
}
var Sp = class {
  #t;
  #r;
  constructor(e) {
    var t = /* @__PURE__ */ new Map(), r = (s, o) => {
      var a = /* @__PURE__ */ zc(o, !1, !1);
      return t.set(s, a), a;
    };
    const n = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(s, o) {
        return p(t.get(o) ?? r(o, Reflect.get(s, o)));
      },
      has(s, o) {
        return o === kc ? !0 : (p(t.get(o) ?? r(o, Reflect.get(s, o))), Reflect.has(s, o));
      },
      set(s, o, a) {
        return P(t.get(o) ?? r(o, a), a), Reflect.set(s, o, a);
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
    this.#r = e.hydrate ? ep(e.component, i) : ga(e.component, i), (!e?.props?.$$host || e.sync === !1) && ta(), this.#t = n.$$events;
    for (const s of Object.keys(this.#r))
      s === "$set" || s === "$destroy" || s === "$on" || Bo(this, s, {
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
      hu(this.#r);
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
}, Ap;
typeof HTMLElement == "function" && (Ap = class extends HTMLElement {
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
          const s = Rc("slot");
          n !== "default" && (s.name = n), j(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = xp(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = Us(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = kp({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = yh(() => {
        la(() => {
          this.$$r = !0;
          for (const n of Xa(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const i = Us(n, this.$$d[n], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Us(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return Xa(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Us(e, t, r, n) {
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
function xp(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
function ir(e) {
  et === null && Jo({ name: "onMount" }), Ir(() => {
    const t = rn(e);
    if (typeof t == "function") return t;
  });
}
function xn(e) {
  et === null && Jo({ name: "onDestroy" }), ir(() => () => rn(e));
}
Qd();
typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
var Ep = /* @__PURE__ */ Symbol("hummingos-desktop-controller");
function Tp(e) {
  Ed(Ep, e);
}
var Bs = "accounts";
function Op() {
  const e = globalThis.crypto;
  return e?.randomUUID ? "acc-" + e.randomUUID() : "acc-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}
function Hn(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 40);
}
function Ip(e) {
  if (!e || typeof e != "object") return null;
  const t = e, r = Hn(String(t.name || ""));
  return !r || typeof t.id != "string" || !t.id ? null : {
    id: t.id,
    name: r,
    createdAt: Number(t.createdAt) || Date.now(),
    updatedAt: Number(t.updatedAt) || Number(t.createdAt) || Date.now(),
    avatar: typeof t.avatar == "string" && /^data:image\//i.test(t.avatar) ? t.avatar : void 0
  };
}
var Pp = class {
  storage;
  accounts = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.accounts = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(Bs);
      this.accounts = e.map(Ip).filter((t) => !!t);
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
    const t = Hn(e).toLowerCase();
    return t && this.accounts.find((r) => r.name.toLowerCase() === t) || null;
  }
  async persist(e) {
    if (!this.storage?.storePut) throw new Error("Account storage is not available.");
    await this.storage.storePut(Bs, e);
    const t = this.accounts.findIndex((r) => r.id === e.id);
    return t >= 0 ? this.accounts[t] = e : this.accounts.push(e), e;
  }
  async create(e) {
    const t = Hn(e);
    if (!t) throw new Error("Enter a user name first.");
    const r = this.findByName(t);
    if (r) return r;
    const n = Date.now();
    return this.persist({
      id: Op(),
      name: t,
      createdAt: n,
      updatedAt: n
    });
  }
  async ensure(e) {
    const t = Hn(e);
    if (!t) throw new Error("Enter a user name first.");
    return this.findByName(t) || this.create(t);
  }
  async rename(e, t) {
    const r = this.get(e), n = Hn(t);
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
    this.storage?.storeDelete && await this.storage.storeDelete(Bs, e), this.accounts = this.accounts.filter((t) => t.id !== e);
  }
};
function Mp(e) {
  return new Promise((t, r) => {
    const n = new FileReader();
    n.onload = () => t(String(n.result || "")), n.onerror = () => r(n.error || /* @__PURE__ */ new Error("Could not read the picture.")), n.readAsDataURL(e);
  });
}
async function Np(e) {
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
function Ws(e, t, r) {
  return new Promise((n) => e.toBlob((i) => n(i), t, r));
}
async function zp(e, t = {}) {
  const r = Math.max(32, Math.min(512, Math.round(t.size || 256))), n = t.maxBytes || 12582912;
  if (!e || !e.size) throw new Error("Choose a picture file first.");
  if (e.type && !/^image\//i.test(e.type)) throw new Error("Choose an image file (PNG, JPEG, WebP, GIF or SVG).");
  if (e.size > n) throw new Error(`The picture is larger than ${Math.round(n / 1048576)} MB. Choose a smaller image.`);
  const i = await Np(e);
  try {
    if (!i.width || !i.height) throw new Error("The picture has no visible size.");
    const s = document.createElement("canvas");
    s.width = r, s.height = r;
    const o = s.getContext("2d");
    if (!o) throw new Error("This browser cannot resize pictures.");
    const a = Math.min(i.width, i.height), l = Math.max(0, Math.floor((i.width - a) / 2)), c = Math.max(0, Math.floor((i.height - a) / 2));
    o.imageSmoothingEnabled = !0, o.imageSmoothingQuality = "high", o.drawImage(i.image, l, c, a, a, 0, 0, r, r);
    let u = await Ws(s, "image/webp", 0.86), f = "image/webp";
    if (u || (o.globalCompositeOperation = "destination-over", o.fillStyle = "#ffffff", o.fillRect(0, 0, r, r), u = await Ws(s, "image/jpeg", 0.86), f = "image/jpeg"), !u) throw new Error("The picture could not be saved.");
    if (u.size > 524288 && (u = await Ws(s, f === "image/webp" ? "image/webp" : "image/jpeg", 0.65), !u))
      throw new Error("The picture could not be saved.");
    const d = await Mp(u);
    return {
      blob: u,
      dataUrl: d,
      width: r,
      height: r,
      bytes: u.size,
      mime: u.type || f
    };
  } finally {
    i.close();
  }
}
function jn(e) {
  return (String(e || "").replace(/\s+/g, " ").trim().charAt(0) || "H").toUpperCase();
}
var H = class extends Error {
  code;
  details;
  constructor(e, t, r) {
    super(t), this.name = "HmngError", this.code = e, this.details = r;
  }
};
function $p(e) {
  return !!(e && typeof e == "object" && e.name === "HmngError");
}
function gu(e) {
  return e instanceof Error ? e.message : String(e);
}
function To(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, n]) => t.indexOf(+r) === -1).map(([r, n]) => n);
}
function kl(e, t = "|") {
  return e.map((r) => Su(r)).join(t);
}
function Oo(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
var Cp = class {
  constructor(e) {
    this._getter = e, this._value = void 0;
  }
  get value() {
    const e = this._getter;
    return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
  }
};
function _a(e) {
  return new Cp(e);
}
function Dp(e) {
  return e == null;
}
function ba(e) {
  const t = e.startsWith("^") ? 1 : 0, r = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, r);
}
function Lp(e, t) {
  const r = e / t, n = Math.round(r), i = 4 * Number.EPSILON * Math.max(Math.abs(r), 1);
  return Math.abs(r - n) < i ? 0 : r - n;
}
function Dr(e, t, r) {
  Object.defineProperty(e, t, {
    value: r,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function wu(e) {
  const t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function pr(e) {
  return wu(e._zod.def) ?? e._zod.def.shape;
}
function _u(e, t, r) {
  Object.defineProperty(e, t, {
    get() {
      const n = r();
      return Dr(this, t, n), n;
    },
    enumerable: !0,
    configurable: !0
  });
}
function bu(e, t, r) {
  t in e ? Dr(e, t, r) : e[t] = r;
}
function Qr(e, t, r, n) {
  const i = pr(t);
  for (const s of r) {
    const o = Object.getOwnPropertyDescriptor(i, s);
    o.enumerable && (o.get ? _u(e, s, () => {
      const a = t._zod.def.shape[s];
      return n ? n(a, s) : a;
    }) : bu(e, s, n ? n(o.value, s) : o.value));
  }
}
function Rp(e, t) {
  for (const r of Reflect.ownKeys(t)) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.enumerable && (n.get ? _u(e, r, () => t[r]) : bu(e, r, n.value));
  }
}
function _t(...e) {
  const t = {};
  for (const r of e) {
    const n = Object.getOwnPropertyDescriptors(r);
    Object.assign(t, n);
  }
  return Object.defineProperties({}, t);
}
function Hp(e) {
  return JSON.stringify(e);
}
function jp(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var yu = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function Vi(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
var Fp = /* @__PURE__ */ _a(() => {
  if (Zt.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
  try {
    return new Function(""), !0;
  } catch {
    return !1;
  }
});
function mn(e) {
  if (Vi(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  const r = t.prototype;
  return !(Vi(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
function ku(e) {
  return mn(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var Zp = /* @__PURE__ */ new Set([
  "string",
  "number",
  "symbol"
]);
function gn(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Lr(e, t, r) {
  const n = new e._zod.constr(t ?? e._zod.def);
  return (!t || r?.parent) && (n._zod.parent = e), n;
}
function Q(e) {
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
function Su(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function Up(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var Au = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, Bp = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function Wp(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const i = {};
  return Qr(i, e, gs(e, t)), Lr(e, _t(r, {
    shape: i,
    checks: []
  }));
}
function gs(e, t) {
  const r = pr(e), n = [];
  for (const i of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(r, i)?.enumerable) throw new Error(`Unrecognized key: "${String(i)}"`);
    t[i] && n.push(i);
  }
  return n;
}
function Gp(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
  const i = new Set(gs(e, t)), s = {};
  return Qr(s, e, Reflect.ownKeys(pr(e)).filter((o) => !i.has(o))), Lr(e, _t(r, {
    shape: s,
    checks: []
  }));
}
function qp(e, t) {
  if (!mn(t)) throw new Error("Invalid input to extend: expected a plain object");
  const r = e._zod.def.checks;
  if (r && r.length > 0) {
    const n = pr(e);
    for (const i of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, i) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return Lr(e, _t(e._zod.def, { shape: xu(e, t) }));
}
function xu(e, t) {
  const r = {};
  return Qr(r, e, Reflect.ownKeys(pr(e))), Rp(r, t), r;
}
function Vp(e, t) {
  if (!mn(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
  return Lr(e, _t(e._zod.def, { shape: xu(e, t) }));
}
function Jp(e, t) {
  if (!t?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const r = {};
  return Qr(r, e, Reflect.ownKeys(pr(e))), Qr(r, t, Reflect.ownKeys(pr(t))), Lr(e, _t(e._zod.def, {
    shape: r,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  }));
}
function Sl(e, t, r, n = "partial") {
  const i = t._zod.def.checks;
  if (i && i.length > 0) throw new Error(`.${n}() cannot be used on object schemas containing refinements`);
  const s = r ? new Set(gs(t, r)) : void 0, o = {};
  return Qr(o, t, Reflect.ownKeys(pr(t)), e && ((a, l) => s && !s.has(l) ? a : new e({
    type: "optional",
    innerType: a
  }))), Lr(t, _t(t._zod.def, {
    shape: o,
    checks: []
  }));
}
function Yp(e, t, r) {
  const n = r ? new Set(gs(t, r)) : void 0, i = {};
  return Qr(i, t, Reflect.ownKeys(pr(t)), (s, o) => n && !n.has(o) ? s : new e({
    type: "nonoptional",
    innerType: s
  })), Lr(t, _t(t._zod.def, { shape: i }));
}
function cr(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue !== !0) return !0;
  return !1;
}
function Kp(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue === !1) return !0;
  return !1;
}
function an(e, t) {
  return t.map((r) => {
    var n;
    return (n = r).path ?? (n.path = []), r.path.unshift(e), r;
  });
}
function Cn(e) {
  return typeof e == "string" ? e : e?.message;
}
function Al(e) {
  const t = [];
  for (const r of e ?? []) {
    const n = r._zod.def;
    if (!/_(length|size)$|_equals$/.test(n.check)) break;
    const i = n.maximum ?? n.length ?? n.size;
    i >= 0 && t.push([i, r]);
  }
  return t;
}
function Io(e, t, r) {
  var n;
  for (let i = t; i < e.length; i++) (n = e[i]).schema ?? (n.schema = r);
}
function Nr(e, t, r) {
  var n;
  const i = e.inst?._zod?.traits;
  i?.has("$ZodType") && (i.has("$ZodCheck") ? (n = e).schema ?? (n.schema = e.inst) : e.schema = e.inst);
  const s = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, o = e.message ? e.message : Cn(e.inst?._zod.def?.error?.(e)) ?? Cn(s?.(e)) ?? Cn(t?.error?.(e)) ?? Cn(r.customError?.(e)) ?? Cn(r.localeError?.(e)) ?? "Invalid input", a = {};
  for (const l of Object.keys(e))
    l === "inst" || l === "schema" || l === "continue" || l === "input" || l === "__proto__" || (a[l] = e[l]);
  return a.path ?? (a.path = []), a.message = o, t?.reportInput && (a.input = e.input), a;
}
var Xp = /[\uD800-\uDBFF]/;
function ya(e) {
  const t = e.length;
  if (!Xp.test(e)) return t;
  let r = t;
  for (let n = 0; n < t - 1; n++) (e.charCodeAt(n) & 64512) === 55296 && (e.charCodeAt(n + 1) & 64512) === 56320 && (r--, n++);
  return r;
}
function ka(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Qp(e) {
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
function li(...e) {
  const [t, r, n] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: r,
    inst: n
  } : { ...t };
}
function ev(e, t) {
  for (const r in t) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.get ? Object.defineProperty(e, r, {
      ...n,
      enumerable: !1
    }) : tv(e, r, n.value);
  }
}
function zr(e, t, r, n = !0) {
  return Object.defineProperty(e, t, {
    configurable: !0,
    writable: !0,
    enumerable: n,
    value: r
  }), r;
}
function Eu(e, t, r) {
  return zr(e, t, r, !1);
}
// @__NO_SIDE_EFFECTS__
function Tu(e, t) {
  for (const r in e) {
    const n = e[r];
    Object.defineProperty(t, r, {
      configurable: !0,
      enumerable: !0,
      get() {
        return zr(this, r, n(this));
      },
      set(i) {
        zr(this, r, i);
      }
    });
  }
  return t;
}
function tv(e, t, r) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? r : zr(this, t, r.bind(this));
    },
    set(n) {
      zr(this, t, n);
    }
  });
}
function rv(e, t) {
  const r = Object.getPrototypeOf(e);
  return t in r ? void 0 : r;
}
var Gs, wr = !1, nv = {
  configurable: !0,
  get() {
    wr = !0;
  }
};
function Te(e, t, r) {
  const n = Object.getPrototypeOf(e._zod);
  if (t in n && Gs !== e._zod) {
    Gs = void 0;
    return;
  }
  Gs = e._zod, Object.defineProperty(n, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, nv);
      const i = wr;
      wr = !1;
      try {
        const s = r(this);
        return wr ? delete this[t] : Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          value: s
        }), wr = wr || i, s;
      } catch (s) {
        throw delete this[t], wr = wr || i, s;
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
function iv(e, t, r, n) {
  const i = rv(e, t);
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
var sv = "~constantCatch";
function ov(e) {
  const t = () => e;
  return t[sv] = !0, t;
}
var xl, qs = {
  value: void 0,
  enumerable: !1
}, El = "captureStackTrace" in Error ? Error : null;
function av(e) {
  const t = El;
  if (t) {
    const r = t.stackTraceLimit;
    if (typeof r == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return El = null, new e();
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
function M(e, t, r, n) {
  function i(f) {
    this.def = f, this.constr = u, this.traits = /* @__PURE__ */ new Set();
  }
  i.prototype = {};
  const s = r, o = s && /* @__PURE__ */ new WeakSet();
  function a(f, d) {
    if (f._zod) {
      if (f._zod.traits.has(e)) return;
    } else {
      qs.value = new i(d);
      try {
        Object.defineProperty(f, "_zod", qs);
      } finally {
        qs.value = void 0;
      }
    }
    if (f._zod.traits.add(e), t(f, d), o) {
      const h = Object.getPrototypeOf(f), v = f._zod.constr.prototype;
      let g = h;
      for (; g && g !== v; ) g = Object.getPrototypeOf(g);
      const w = g ?? h;
      o.has(w) || (o.add(w), ev(w, s));
    }
    const m = u.prototype;
    for (const h in m)
      Object.prototype.hasOwnProperty.call(m, h) && (h in f || (f[h] = m[h].bind(f)));
  }
  const l = n?.Parent ?? Object;
  class c extends l {
  }
  Object.defineProperty(c, "name", { value: e });
  function u(f) {
    const d = n?.Parent ? av(c) : this;
    a(d, f);
    const m = d._zod.deferred;
    if (m) {
      for (const v of m) v();
      d._zod.deferred = void 0;
    }
    const h = globalThis.__zod_globalConfig?.postProcessor;
    return h && h(d), d;
  }
  return Object.defineProperty(u, "init", { value: a }), Object.defineProperty(u, Symbol.hasInstance, { value: (f) => n?.Parent && f instanceof n.Parent ? !0 : f?._zod?.traits?.has(e) }), Object.defineProperty(u, "name", { value: e }), u;
}
var Vr = class extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}, Ou = class extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
  }
};
(xl = globalThis).__zod_globalConfig ?? (xl.__zod_globalConfig = {});
var Zt = globalThis.__zod_globalConfig;
function tr(e) {
  return e && Object.assign(Zt, e), Zt;
}
function lv() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, Oo, 2)), e.message;
}
function cv(e) {
  this._zod.message = e;
}
var uv = {
  get: lv,
  set: cv,
  enumerable: !0,
  configurable: !0
}, Vs = {
  value: void 0,
  enumerable: !1
}, Tl = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), fv = (e, t) => {
  e.name = "$ZodError", Vs.value = t, Object.defineProperty(e, "issues", Vs), Vs.value = void 0, Object.defineProperty(e, "message", uv);
  const r = Object.getPrototypeOf(e);
  Tl.has(r) || (Tl.add(r), Object.defineProperty(r, "toString", {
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
}, dv = /* @__PURE__ */ M("$ZodError", fv);
function hv(e, t, r) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
    value: r(),
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[t] = r()), e[t];
}
function pv(e, t = (r) => r.message) {
  const r = {}, n = [];
  for (const i of e.issues) i.path.length > 0 ? hv(r, i.path[0], () => []).push(t(i)) : n.push(t(i));
  return {
    formErrors: n,
    fieldErrors: r
  };
}
function vv(e, t = (r) => r.message) {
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
          const d = l[u];
          f && d._errors.push(t(o)), l = d, c++;
        }
      }
    }
  };
  return n(e), r;
}
function ws(e, t) {
  return {
    callee: t?.callee ?? e,
    Err: t?.Err
  };
}
var Sa = (e) => {
  const t = (r, n, i, s) => {
    const o = i ? {
      ...i,
      async: !1
    } : { async: !1 }, a = r._zod.run({
      value: n,
      issues: []
    }, o);
    if (a instanceof Promise) throw new Vr();
    if (a.issues.length) {
      const l = new (s?.Err ?? e)(a.issues.map((c) => Nr(c, o, tr())));
      throw yu(l, s?.callee ?? t), l;
    }
    return a.value;
  };
  return t;
}, Aa = (e) => {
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
      const l = new (s?.Err ?? e)(a.issues.map((c) => Nr(c, o, tr())));
      throw yu(l, s?.callee ?? t), l;
    }
    return a.value;
  };
  return t;
}, xa = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    async: !1
  } : { async: !1 }, s = t._zod.run({
    value: r,
    issues: []
  }, i);
  if (s instanceof Promise) throw new Vr();
  return s.issues.length ? Iu(e, s.issues, i) : {
    success: !0,
    data: s.value
  };
};
function Iu(e, t, r) {
  let n;
  return {
    success: !1,
    get error() {
      return n || (n = new e(t.map((i) => Nr(i, r, tr()))), t = void 0, r = void 0), n;
    },
    set error(i) {
      n = i, t = void 0, r = void 0;
    }
  };
}
var Ea = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    async: !0
  } : { async: !0 };
  let s = t._zod.run({
    value: r,
    issues: []
  }, i);
  return s instanceof Promise && (s = await s), s.issues.length ? Iu(e, s.issues, i) : {
    success: !0,
    data: s.value
  };
}, mv = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), gv = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), wv = ((e, t, r) => {
  const n = e._zod.bag.validator;
  if (n !== void 0) {
    if (n(t) !== mv) return !0;
    if (n.definite === !0 && r === void 0) return !1;
  }
  return _v(e, t, r);
});
function _v(e, t, r) {
  const n = r ? {
    ...r,
    async: !1,
    abortEarly: !0
  } : {
    async: !1,
    abortEarly: !0
  }, i = e._zod.bag.fallbackRun;
  let s;
  if (i ? (n[gv] = !0, s = i({
    value: t,
    issues: []
  }, n)) : s = e._zod.run({
    value: t,
    issues: []
  }, n), s instanceof Promise) throw new Vr();
  return s.issues.length === 0;
}
var bv = async (e, t, r) => {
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
}, yv = (e) => {
  const t = Sa(e), r = (n, i, s, o) => {
    const a = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return t(n, i, a, ws(r, o));
  };
  return r;
}, kv = (e) => {
  const t = Sa(e), r = (n, i, s, o) => t(n, i, s, ws(r, o));
  return r;
}, Sv = (e) => {
  const t = Aa(e), r = async (n, i, s, o) => {
    const a = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return await t(n, i, a, ws(r, o));
  };
  return r;
}, Av = (e) => {
  const t = Aa(e), r = async (n, i, s, o) => await t(n, i, s, ws(r, o));
  return r;
}, xv = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return xa(e)(t, r, i);
}, Ev = (e) => (t, r, n) => xa(e)(t, r, n), Tv = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Ea(e)(t, r, i);
}, Ov = (e) => async (t, r, n) => Ea(e)(t, r, n), Iv = /^[cC][0-9a-z]{6,}$/, Pv = /^[0-9a-z]+$/, Mv = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, Nv = /^[0-9a-vA-V]{20}$/, zv = /^[A-Za-z0-9]{27}$/, $v = /^[a-zA-Z0-9_-]{21}$/;
function Cv(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var Dv = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Lv = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Ol = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Rv = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Hv = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function jv() {
  return new RegExp(Hv, "u");
}
var Fv = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Zv = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Uv = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Bv = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Wv = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Gv = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, qv = /^https?$/, Vv = /^\+[1-9]\d{6,14}$/, Pu = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function Jv(e) {
  return new RegExp(`^${e}$`);
}
var Yv = /* @__PURE__ */ Jv(Pu);
function Po(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Kv(e) {
  return new RegExp(`^${Po(e)}$`);
}
function Xv(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${Po({
    precision: e.precision,
    seconds: !0
  })}(?:${t.join("|")})`, n = e.local ? `${r}|${Po({ precision: e.precision })}` : r;
  return new RegExp(`^${Pu}T(?:${n})$`);
}
var Qv = /^[\s\S]{0,}$/, em = /^-?\d+$/, Ta = /^-?\d+(?:\.\d+)?$/, tm = /^(?:true|false)$/i, rm = /^[^A-Z]*$/, nm = /^[^a-z]*$/, ft = /* @__PURE__ */ M("$ZodCheck", (e, t) => {
  var r;
  e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
}), Oa = (e) => {
  const t = e.value;
  return !Dp(t) && t.length !== void 0;
}, Ji = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, Mu = /* @__PURE__ */ M("$ZodCheckLessThan", (e, t) => {
  ft.init(e, t);
  const r = Ji[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value <= t.value : n.value < t.value) || n.issues.push({
      origin: Ji[typeof n.value] ?? r,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), Nu = /* @__PURE__ */ M("$ZodCheckGreaterThan", (e, t) => {
  ft.init(e, t);
  const r = Ji[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value >= t.value : n.value > t.value) || n.issues.push({
      origin: Ji[typeof n.value] ?? r,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), im = /* @__PURE__ */ M("$ZodCheckMultipleOf", (e, t) => {
  ft.init(e, t), e._zod.check = (r) => {
    if (typeof r.value != typeof t.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof r.value == "bigint" ? t.value !== BigInt(0) && r.value % t.value === BigInt(0) : Lp(r.value, t.value) === 0) || r.issues.push({
      origin: typeof r.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), sm = /* @__PURE__ */ M("$ZodCheckNumberFormat", (e, t) => {
  ft.init(e, t), t.format = t.format || "float64";
  const r = t.format?.includes("int"), n = r ? "int" : "number", [i, s] = Au[t.format];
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
}), om = /* @__PURE__ */ M("$ZodCheckMaxLength", (e, t) => {
  var r;
  ft.init(e, t), (r = e._zod.def).when ?? (r.when = Oa), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s > t.maximum ? ya(i) : s) <= t.maximum) return;
    const o = ka(i);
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
}), am = /* @__PURE__ */ M("$ZodCheckMinLength", (e, t) => {
  var r;
  ft.init(e, t), (r = e._zod.def).when ?? (r.when = Oa), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s >= t.minimum && s < t.minimum * 2 ? ya(i) : s) >= t.minimum) return;
    const o = ka(i);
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
}), lm = /* @__PURE__ */ M("$ZodCheckLengthEquals", (e, t) => {
  var r;
  ft.init(e, t), (r = e._zod.def).when ?? (r.when = Oa), e._zod.check = (n) => {
    const i = n.value, s = i.length, o = typeof i == "string" && s >= t.length && s <= t.length * 2 ? ya(i) : s;
    if (o === t.length) return;
    const a = ka(i), l = o > t.length;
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
}), _s = /* @__PURE__ */ M("$ZodCheckStringFormat", (e, t) => {
  var r, n;
  ft.init(e, t), t.pattern ? (r = e._zod).check ?? (r.check = (i) => {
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
}), cm = /* @__PURE__ */ M("$ZodCheckRegex", (e, t) => {
  _s.init(e, t), e._zod.check = (r) => {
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
}), um = /* @__PURE__ */ M("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = rm), _s.init(e, t);
}), fm = /* @__PURE__ */ M("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = nm), _s.init(e, t);
}), dm = /* @__PURE__ */ M("$ZodCheckIncludes", (e, t) => {
  ft.init(e, t);
  const r = gn(t.includes);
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
}), hm = /* @__PURE__ */ M("$ZodCheckStartsWith", (e, t) => {
  ft.init(e, t);
  const r = new RegExp(`^${gn(t.prefix)}.*`);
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
}), pm = /* @__PURE__ */ M("$ZodCheckEndsWith", (e, t) => {
  ft.init(e, t);
  const r = new RegExp(`.*${gn(t.suffix)}$`);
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
}), vm = /* @__PURE__ */ M("$ZodCheckOverwrite", (e, t) => {
  ft.init(e, t), e._zod.check = (r) => {
    r.value = t.tx(r.value);
  };
}), mm = class {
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
}, gm = {
  major: 4,
  minor: 6,
  patch: 7
}, ze = /* @__PURE__ */ M("$ZodType", (e, t) => {
  var r;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = gm;
  const n = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...n ?? []] : n?.length ? [...n] : [];
  for (const s of i) for (const o of s._zod.onattach) o(e);
  if (i.length === 0)
    (r = e._zod).deferred ?? (r.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const s = (a, l, c) => {
      if (a.memo) return a;
      let u = cr(a), f;
      for (const d of l) {
        if (d._zod.def.when) {
          if (Kp(a) || !d._zod.def.when(a)) continue;
        } else if (u) continue;
        const m = a.issues.length, h = d._zod.check(a);
        if (h instanceof Promise && c?.async === !1) throw new Vr();
        if (f || h instanceof Promise) f = (f ?? Promise.resolve()).then(async () => {
          await h, a.issues.length !== m && (Io(a.issues, m, e), u || (u = cr(a, m)));
        });
        else {
          if (a.issues.length === m) continue;
          Io(a.issues, m, e), u || (u = cr(a, m));
        }
      }
      return f ? f.then(() => a) : a;
    }, o = (a, l, c) => {
      if (cr(a))
        return a.aborted = !0, a;
      const u = s(l, i, c);
      if (u instanceof Promise) {
        if (c.async === !1) throw new Vr();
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
        if (l.async === !1) throw new Vr();
        return c.then((u) => s(u, i, l));
      }
      return s(c, i, l);
    };
  }
}, {
  get "~standard"() {
    return Eu(this, "~standard", $u(this));
  },
  set "~standard"(e) {
    zr(this, "~standard", e);
  }
}), zu = (e, t) => e.issues.length ? { issues: e.issues.map((r) => Nr(r, t, tr())) } : { value: e.value };
async function wm(e, t) {
  const r = { async: !0 };
  return zu(await e._zod.run({
    value: t,
    issues: []
  }, r), r);
}
function $u(e) {
  return {
    validate: (t) => {
      const r = { async: !1 };
      try {
        const n = e._zod.run({
          value: t,
          issues: []
        }, r);
        if (!(n instanceof Promise)) return zu(n, r);
      } catch {
      }
      return wm(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
var Ia = /* @__PURE__ */ M("$ZodString", (e, t) => {
  ze.init(e, t), e._zod.pattern = t.pattern ?? Qv, e._zod.parse = (r, n) => {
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
}), Pe = /* @__PURE__ */ M("$ZodStringFormat", (e, t) => {
  _s.init(e, t), Ia.init(e, t);
}), _m = /* @__PURE__ */ M("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = Lv), Pe.init(e, t);
}), bm = /* @__PURE__ */ M("$ZodUUID", (e, t) => {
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
    t.pattern ?? (t.pattern = Ol(r));
  } else t.pattern ?? (t.pattern = Ol());
  Pe.init(e, t);
}), ym = /* @__PURE__ */ M("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = Rv), Pe.init(e, t);
});
function Cu(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function km(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? Cu(e) || 2 : Sm(e, t);
}
function Sm(e, t) {
  if (!t.normalize && t.protocol?.source === qv.source && !/^https?:\/\//i.test(e)) return 1;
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
var Am = /[\t\n\r]/g;
function Il(e) {
  return e.replace(Am, "");
}
function xm(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function Em(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var Tm = /* @__PURE__ */ M("$ZodURL", (e, t) => {
  Pe.init(e, t), e._zod.check = (r) => {
    try {
      const n = r.value.trim(), i = km(n, t);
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
        r.value = Il(n);
        return;
      }
      t.hostname && !xm(i, t.hostname) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !Em(i, t.protocol) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), r.value = t.normalize ? i.href : Il(n);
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
}), Om = /* @__PURE__ */ M("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = jv()), Pe.init(e, t);
}), Im = /* @__PURE__ */ M("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? $v : Cv(t.length)), Pe.init(e, t);
}), Pm = /* @__PURE__ */ M("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = Iv), Pe.init(e, t);
}), Mm = /* @__PURE__ */ M("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = Pv), Pe.init(e, t);
}), Nm = /* @__PURE__ */ M("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = Mv), Pe.init(e, t);
}), zm = /* @__PURE__ */ M("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = Nv), Pe.init(e, t);
}), $m = /* @__PURE__ */ M("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = zv), Pe.init(e, t);
}), Cm = /* @__PURE__ */ M("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Xv(t)), Pe.init(e, t);
}), Dm = /* @__PURE__ */ M("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Yv), Pe.init(e, t);
}), Lm = /* @__PURE__ */ M("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = Kv(t)), Pe.init(e, t);
}), Rm = /* @__PURE__ */ M("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = Dv), Pe.init(e, t);
}), Hm = /* @__PURE__ */ M("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Fv), Pe.init(e, t);
}), jm = /^[0-9a-fA-F:.]+$/;
function Du(e) {
  return jm.test(e) ? Cu(`http://[${e}]`) : !1;
}
var Fm = /* @__PURE__ */ M("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = Zv), Pe.init(e, t), e._zod.check = (r) => {
    Du(r.value) || r.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Zm = /* @__PURE__ */ M("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = Uv), Pe.init(e, t);
});
function Um(e) {
  const t = e.split("/");
  if (t.length !== 2) return !1;
  const [r, n] = t;
  if (!n) return !1;
  const i = Number(n);
  return `${i}` !== n || i < 0 || i > 128 ? !1 : Du(r);
}
var Bm = /* @__PURE__ */ M("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = Bv), Pe.init(e, t), e._zod.check = (r) => {
    Um(r.value) || r.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function Lu(e) {
  if (e === "") return !0;
  if (/\s/.test(e) || e.length % 4 !== 0) return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
var Ru = /^[0-9a-zA-Z+/]*={0,2}$/, Wm = /* @__PURE__ */ M("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = Ru), Pe.init(e, t), e._zod.check = (r) => {
    Lu(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Pa = /^[A-Za-z0-9_-]*$/;
function Gm(e) {
  if (!Pa.test(e)) return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/");
  return Lu(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var qm = /* @__PURE__ */ M("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = Pa), Pe.init(e, t), e._zod.check = (r) => {
    Gm(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Vm = /* @__PURE__ */ M("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = Vv), Pe.init(e, t);
});
function Jm(e, t = null) {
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
var Ym = /* @__PURE__ */ M("$ZodJWT", (e, t) => {
  Pe.init(e, t), e._zod.check = (r) => {
    Jm(r.value, t.alg) || r.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Hu = /* @__PURE__ */ M("$ZodNumber", (e, t) => {
  ze.init(e, t), e._zod.pattern = Ta, e._zod.parse = (r, n) => {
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
}), Km = /* @__PURE__ */ M("$ZodNumberFormat", (e, t) => {
  sm.init(e, t), Hu.init(e, t);
}), Xm = /* @__PURE__ */ M("$ZodBoolean", (e, t) => {
  ze.init(e, t), e._zod.pattern = tm, e._zod.parse = (r, n) => {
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
}), Qm = /* @__PURE__ */ M("$ZodUnknown", (e, t) => {
  ze.init(e, t), e._zod.parse = (r) => r;
}), eg = /* @__PURE__ */ M("$ZodNever", (e, t) => {
  ze.init(e, t), e._zod.parse = (r, n) => (r.issues.push({
    expected: "never",
    code: "invalid_type",
    input: r.value,
    inst: e
  }), r);
});
function tg(e, t) {
  const r = Al(e._zod.def.checks);
  if (!r.length) return;
  const n = Math.min(...r.map((s) => s[0])), i = e._zod.parse;
  e._zod.parse = (s, o) => {
    const a = t(s.value);
    if (a > n && !o?.skipChecks && o?.direction !== "backward") {
      for (const [l, c] of Al(e._zod.def.checks)) if (a > l && c._zod.def.when(s)) {
        const u = s.issues.length;
        return c._zod.check(s), s.issues[u].continue = !1, Io(s.issues, u, e), s;
      }
    }
    return i(s, o);
  };
}
var rg = (e) => Array.isArray(e) ? e.length : -1;
function Pl(e, t, r) {
  e.issues.length && t.issues.push(...an(r, e.issues)), t.value[r] = e.value;
}
var ng = /* @__PURE__ */ M("$ZodArray", (e, t) => {
  ze.init(e, t);
  const r = Zt.memoizer;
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
      if (u instanceof Promise) o.push(u.then((f) => Pl(f, n, l)));
      else if (Pl(u, n, l), a && u.issues.length !== 0 && cr(u)) break;
    }
    return o.length ? Promise.all(o).then(() => n) : n;
  }, tg(e, rg);
});
function Yi(e, t, r, n, i, s) {
  const o = r in n, a = s === "optional";
  if (!(!o && a && i === "optional")) {
    if (e.issues.length) {
      if (i !== void 0 && a && !o) return;
      t.issues.push(...an(r, e.issues));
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
var ig = [];
function ju(e) {
  const t = Object.keys(e.shape), r = Object.getOwnPropertySymbols(e.shape), n = r.length ? r : ig, i = n.length ? [...t, ...n] : t;
  for (const o of i) if (!e.shape?.[o]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(o)}": expected a Zod schema`);
  const s = Up(e.shape);
  return {
    ...e,
    allKeys: i,
    symbolKeys: n,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(s)
  };
}
function Fu(e, t, r, n, i, s, o) {
  const a = [], l = i.keySet, c = i.catchall._zod, u = c.def.type, f = c.optin, d = c.optout;
  let m = 0;
  for (const h in t) {
    if (o && r.issues.length !== m) {
      if (cr(r, m)) break;
      m = r.issues.length;
    }
    if (l.has(h)) continue;
    if (h === "__proto__") {
      u === "never" && a.push(h);
      continue;
    }
    if (u === "never") {
      a.push(h);
      continue;
    }
    const v = c.run({
      value: t[h],
      issues: []
    }, n);
    v instanceof Promise ? e.push(v.then((g) => Yi(g, r, h, t, f, d))) : Yi(v, r, h, t, f, d);
  }
  return a.length && r.issues.push({
    code: "unrecognized_keys",
    keys: a,
    input: t,
    inst: s,
    continue: !0
  }), e.length ? Promise.all(e).then(() => r) : r;
}
var sg = /* @__PURE__ */ M("$ZodObject", (e, t) => {
  ze.init(e, t);
  const r = Object.getOwnPropertyDescriptor(t, "shape"), n = r?.get ? r.get.raw : t.shape ?? {};
  if (n) {
    const c = () => {
      const u = { ...n };
      return Object.defineProperty(t, "shape", { value: u }), c.raw = u, u;
    };
    c.raw = n, Object.defineProperty(t, "shape", { get: c });
  }
  const i = _a(() => ju(t));
  Te(e, "propValues", (c) => {
    const u = c.def.shape, f = {};
    for (const d in u) {
      const m = u[d]._zod;
      if (m.values) {
        Object.prototype.hasOwnProperty.call(f, d) || Dr(f, d, /* @__PURE__ */ new Set());
        for (const h of m.values) f[d].add(h);
        m.optin !== void 0 && f[d].add(void 0);
      }
    }
    return f;
  });
  const s = Vi, o = t.catchall;
  let a;
  const l = Zt.memoizer;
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
    const d = [], m = a.shape, h = u?.abortEarly;
    let v = c.issues.length;
    for (const g of a.allKeys) {
      if (h && c.issues.length !== v) {
        if (cr(c, v)) break;
        v = c.issues.length;
      }
      if (g === "__proto__") continue;
      const w = m[g], b = w._zod.optin, _ = w._zod.optout, S = w._zod.run({
        value: f[g],
        issues: []
      }, u);
      S instanceof Promise ? d.push(S.then((y) => Yi(y, c, g, f, b, _))) : Yi(S, c, g, f, b, _);
    }
    return o ? Fu(d, f, c, u, i.value, e, h === !0) : d.length ? Promise.all(d).then(() => c) : c;
  };
}), og = /* @__PURE__ */ M("$ZodObjectJIT", (e, t) => {
  sg.init(e, t);
  const r = e._zod.parse, n = _a(() => ju(t)), i = Zt.memoizer, s = (m) => {
    const h = n.value, v = h.symbolKeys, g = new mm(["payload", "ctx"], {
      shape: m,
      inst: e,
      memo: i,
      syms: v
    }), w = (y) => `shape[${y}]._zod.run({ value: input[${y}], issues: [] }, ctx)`, b = (y, x) => `
          let ${y}_ab = false;
          for (let i = 0; i < ${y}.issues.length; i++) {
            const iss = ${y}.issues[i];
            iss.path = iss.path ? [${x}, ...iss.path] : [${x}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${y}_ab = true;
          }
          if (${y}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    g.write("const input = payload.value;");
    const _ = /* @__PURE__ */ Object.create(null);
    let S = 0;
    for (const y of h.allKeys) _[y] = `key_${S++}`;
    g.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const y of h.allKeys) {
      if (y === "__proto__") continue;
      const x = _[y], C = typeof y == "symbol" ? `syms[${v.indexOf(y)}]` : Hp(y), T = `${C} in input`, N = m[y], D = N?._zod?.optin, $ = D !== void 0, re = N?._zod?.optout === "optional";
      if (g.write(`const ${x} = ${w(C)};`), $ && re) {
        const se = D === "optional" ? `${x}_present` : `${x}.value !== undefined || ${x}_present`;
        g.write(`
        const ${x}_present = ${T};
        if (!${x}.issues.length || ${x}_present) {
          if (${x}.issues.length) {${b(x, C)}
          }

          if (${se}) {
            newResult[${C}] = ${x}.value;
          }
        }

      `);
      } else $ ? (g.write(`
        if (${x}.issues.length) {${b(x, C)}
        }
      `), D === "defaulted" ? g.write(`newResult[${C}] = ${x}.value;`) : g.write(`
        if (${x}.value !== undefined || ${T}) {
          newResult[${C}] = ${x}.value;
        }
      `)) : g.write(`
        const ${x}_present = ${T};
        if (${x}.issues.length) {${b(x, C)}
        }
        if (!${x}_present && !${x}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${C}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${x}_present) {
          newResult[${C}] = ${x}.value;
        }

      `);
    }
    return g.write("payload.value = newResult;"), g.write("return payload;"), g.compile();
  };
  let o;
  const a = Vi, l = !Zt.jitless, u = l && Fp.value, f = t.catchall;
  let d;
  e._zod.parse = (m, h) => {
    d ?? (d = n.value);
    const v = m.value;
    return a(v) ? l && u && h?.async === !1 && h.jitless !== !0 ? (o || (o = s(t.shape)), m = o(m, h), f ? Fu([], v, m, h, d, e, h?.abortEarly === !0) : m) : r(m, h) : (m.issues.push({
      expected: "object",
      code: "invalid_type",
      input: v,
      inst: e
    }), m);
  };
});
function Ml(e, t, r, n) {
  for (const s of e) if (s.issues.length === 0)
    return t.value = s.value, t;
  const i = e.filter((s) => !cr(s));
  return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: r,
    errors: e.map((s) => s.issues.map((o) => Nr(o, n, tr())))
  }), t);
}
var ag = /* @__PURE__ */ M("$ZodUnion", (e, t) => {
  ze.init(e, t), Te(e, "optin", (n) => n.def.options.some((i) => i._zod.optin === "defaulted") ? "defaulted" : n.def.options.some((i) => i._zod.optin !== void 0) ? "optional" : void 0), Te(e, "optout", (n) => n.def.options.some((i) => i._zod.optout === "optional") ? "optional" : void 0), Te(e, "values", (n) => {
    if (n.def.options.every((i) => i._zod.values)) return new Set(n.def.options.flatMap((i) => Array.from(i._zod.values)));
  }), Te(e, "pattern", (n) => {
    if (n.def.options.every((i) => i._zod.pattern)) {
      const i = n.def.options.map((s) => s._zod.pattern);
      return new RegExp(`^(${i.map((s) => ba(s.source)).join("|")})$`);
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
    return s ? Promise.all(o).then((a) => Ml(a, n, e, i)) : Ml(o, n, e, i);
  };
}), lg = /* @__PURE__ */ M("$ZodIntersection", (e, t) => {
  ze.init(e, t), e._zod.parse = (r, n) => {
    const i = r.value, s = t.left._zod.run({
      value: i,
      issues: []
    }, n), o = t.right._zod.run({
      value: i,
      issues: []
    }, n);
    return s instanceof Promise || o instanceof Promise ? Promise.all([s, o]).then(([a, l]) => Nl(r, a, l)) : Nl(r, s, o);
  };
});
function Mo(e, t) {
  if (e === t) return {
    valid: !0,
    data: e
  };
  if (e instanceof Date && t instanceof Date && +e == +t) return {
    valid: !0,
    data: e
  };
  if (mn(e) && mn(t)) {
    const r = Object.keys(t), n = Object.keys(e).filter((s) => r.indexOf(s) !== -1), i = {
      ...e,
      ...t
    };
    Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
    for (const s of n) {
      if (s === "__proto__") continue;
      const o = Mo(e[s], t[s]);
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
      const i = Mo(e[n], t[n]);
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
function Nl(e, t, r) {
  const n = /* @__PURE__ */ new Map();
  let i;
  const s = /* @__PURE__ */ new Map(), o = (c, u) => {
    let f;
    if (c.code === "unrecognized_keys" && !c.path?.length)
      i ?? (i = c), f = c.keys;
    else if (c.code === "invalid_key" && c.origin === "record" && c.path?.length === 1) {
      const d = String(c.path[0]);
      s.has(d) || s.set(d, c), f = [d];
    } else return !1;
    for (const d of f)
      n.has(d) || n.set(d, {}), n.get(d)[u] = !0;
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
  const l = Mo(t.value, r.value);
  if (!l.valid) {
    if (cr(e)) return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(l.mergeErrorPath)}`);
  }
  return e.value = l.data, e;
}
var cg = /* @__PURE__ */ M("$ZodRecord", (e, t) => {
  ze.init(e, t);
  const r = Zt.memoizer;
  r?.attach(e), e._zod.parse = (n, i) => {
    const s = n.value;
    if (!mn(s))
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
            issues: f.issues.map((h) => Nr(h, i, tr())),
            input: u,
            path: [u],
            inst: e
          });
          continue;
        }
        const d = f.value;
        if (d === "__proto__") continue;
        const m = t.valueType._zod.run({
          value: s[u],
          issues: []
        }, i);
        m instanceof Promise ? o.push(m.then((h) => {
          h.issues.length && n.issues.push(...an(u, h.issues)), n.value[d] = h.value;
        })) : (m.issues.length && n.issues.push(...an(u, m.issues)), n.value[d] = m.value);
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
        if (typeof c == "string" && Ta.test(c) && u.issues.length) {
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
            issues: u.issues.map((m) => Nr(m, i, tr())),
            input: c,
            path: [c],
            inst: e
          });
          continue;
        }
        const f = u.value;
        if (f === "__proto__") continue;
        const d = t.valueType._zod.run({
          value: s[c],
          issues: []
        }, i);
        d instanceof Promise ? o.push(d.then((m) => {
          m.issues.length && n.issues.push(...an(c, m.issues)), n.value[f] = m.value;
        })) : (d.issues.length && n.issues.push(...an(c, d.issues)), n.value[f] = d.value);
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
}), ug = /* @__PURE__ */ M("$ZodEnum", (e, t) => {
  ze.init(e, t);
  const r = To(t.entries), n = new Set(r);
  e._zod.values = n, Te(e, "pattern", (i) => {
    const s = To(i.def.entries).filter((o) => Zp.has(typeof o));
    return new RegExp(s.length ? `^(${s.map((o) => gn(o.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (i, s) => {
    const o = i.value;
    return n.has(o) || i.issues.push({
      code: "invalid_value",
      values: r,
      input: o,
      inst: e
    }), i;
  };
}), fg = /* @__PURE__ */ M("$ZodLiteral", (e, t) => {
  ze.init(e, t);
  const r = new Set(t.values);
  e._zod.values = r, Te(e, "pattern", (n) => {
    const i = n.def.values;
    return new RegExp(i.length ? `^(${i.map((s) => typeof s == "string" ? gn(s) : s ? gn(s.toString()) : String(s)).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (n, i) => {
    const s = n.value;
    return r.has(s) || n.issues.push({
      code: "invalid_value",
      values: t.values,
      input: s,
      inst: e
    }), n;
  };
}), dg = /* @__PURE__ */ M("$ZodTransform", (e, t) => {
  ze.init(e, t), e._zod.optin = "optional", Zt.memoizer?.guard(e), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new Ou(e.constructor.name);
    const i = t.transform(r.value, r);
    if (n.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((s) => (r.value = s, r));
    if (i instanceof Promise) throw new Vr();
    return r.value = i, r;
  };
});
function zl(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
var Zu = /* @__PURE__ */ M("$ZodOptional", (e, t) => {
  ze.init(e, t), Te(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", Te(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? /* @__PURE__ */ new Set([...n, void 0]) : void 0;
  }), Te(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${ba(n.source)})?$`) : void 0;
  }), e._zod.parse = (r, n) => {
    if (r.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted") return r;
      const i = t.innerType._zod.run({
        value: r.value,
        issues: []
      }, n);
      return i instanceof Promise ? i.then((s) => zl(r, s)) : zl(r, i);
    }
    return t.innerType._zod.run(r, n);
  };
}), hg = /* @__PURE__ */ M("$ZodExactOptional", (e, t) => {
  Zu.init(e, t), Te(e, "values", (r) => r.def.innerType._zod.values), Te(e, "pattern", (r) => r.def.innerType._zod.pattern), e._zod.parse = (r, n) => t.innerType._zod.run(r, n);
}), pg = /* @__PURE__ */ M("$ZodNullable", (e, t) => {
  ze.init(e, t), Te(e, "optin", (r) => r.def.innerType._zod.optin), Te(e, "optout", (r) => r.def.innerType._zod.optout), Te(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${ba(n.source)}|null)$`) : void 0;
  }), Te(e, "values", (r) => r.def.innerType._zod.values ? /* @__PURE__ */ new Set([...r.def.innerType._zod.values, null]) : void 0), e._zod.parse = (r, n) => r.value === null ? r : t.innerType._zod.run(r, n);
}), vg = /* @__PURE__ */ M("$ZodDefault", (e, t) => {
  ze.init(e, t), e._zod.optin = "defaulted", Te(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    if (r.value === void 0)
      return r.value = t.defaultValue, r;
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => $l(s, t)) : $l(i, t);
  };
});
function $l(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
var mg = /* @__PURE__ */ M("$ZodPrefault", (e, t) => {
  ze.init(e, t), e._zod.optin = "defaulted", Te(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => (n.direction === "backward" || r.value === void 0 && (r.value = t.defaultValue), t.innerType._zod.run(r, n));
}), gg = /* @__PURE__ */ M("$ZodNonOptional", (e, t) => {
  ze.init(e, t), Te(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? new Set([...n].filter((i) => i !== void 0)) : void 0;
  }), e._zod.parse = (r, n) => {
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => Cl(s, e)) : Cl(i, e);
  };
});
function Cl(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function Dl(e, t, r, n) {
  return t.issues.length ? (e.value = r.catchValue({
    ...t,
    value: e.value,
    error: { issues: t.issues.map((i) => Nr(i, n, tr())) },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var wg = /* @__PURE__ */ M("$ZodCatch", (e, t) => {
  ze.init(e, t), Te(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), Te(e, "optout", (r) => r.def.innerType._zod.optout), Te(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run({
      value: r.value,
      issues: []
    }, n);
    return i instanceof Promise ? i.then((s) => Dl(r, s, t, n)) : Dl(r, i, t, n);
  };
}), _g = /* @__PURE__ */ M("$ZodPipe", (e, t) => {
  ze.init(e, t), Te(e, "values", (r) => r.def.in._zod.values), Te(e, "optin", (r) => r.def.in._zod.optin), Te(e, "optout", (r) => r.def.out._zod.optout), Te(e, "propValues", (r) => r.def.in._zod.propValues), e._zod.parse = (r, n) => {
    if (n.direction === "backward") {
      const s = t.out._zod.run(r, n);
      return s instanceof Promise ? s.then((o) => Ai(o, t.in, n)) : Ai(s, t.in, n);
    }
    const i = t.in._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => Ai(s, t.out, n)) : Ai(i, t.out, n);
  };
});
function Ai(e, t, r) {
  return e.issues.some((n) => n.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
    value: e.value,
    issues: e.issues
  }, r);
}
var bg = /* @__PURE__ */ M("$ZodReadonly", (e, t) => {
  ze.init(e, t), Te(e, "propValues", (r) => r.def.innerType._zod.propValues), Te(e, "values", (r) => r.def.innerType._zod.values), Te(e, "optin", (r) => r.def.innerType?._zod?.optin), Te(e, "optout", (r) => r.def.innerType?._zod?.optout), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then(Ll) : Ll(i);
  };
});
function Ll(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
var yg = /* @__PURE__ */ M("$ZodCustom", (e, t) => {
  ft.init(e, t), ze.init(e, t), e._zod.parse = (r, n) => r, e._zod.check = (r) => {
    const n = r.value, i = t.fn(n);
    if (i instanceof Promise) return i.then((s) => Rl(s, r, n, e));
    Rl(i, r, n, e);
  };
});
function Rl(e, t, r, n) {
  if (!e) {
    const i = {
      code: "custom",
      input: r,
      inst: n,
      path: [...n._zod.def.path ?? []],
      continue: !n._zod.def.abort
    };
    n._zod.def.params && (i.params = n._zod.def.params), t.issues.push(li(i));
  }
}
var kg = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, No = "~memo", Hl = [];
function Uu(e) {
  return e !== null && typeof e == "object";
}
function Js(e) {
  return e.map((t) => t.path ? {
    ...t,
    path: t.path.slice()
  } : { ...t });
}
var Bu = /* @__PURE__ */ new WeakMap(), Fn = 0, zi = 1, Jn = 2;
function $i(e, t, r) {
  const n = Bu.get(e);
  if (n !== void 0) return n ? Jn : Fn;
  if (t.has(e)) return Jn;
  t.add(e);
  let i = Fn;
  const s = (c) => {
    if (i !== Jn && c?._zod) {
      const u = $i(c, t, r);
      u > i && (i = u);
    }
  }, o = (c, u) => {
    let f = Fn;
    for (const d of Reflect.ownKeys(c)) {
      const m = Object.getOwnPropertyDescriptor(c, d);
      if (u && !m.enumerable) continue;
      const h = m.get ? zi : m.value?._zod ? $i(m.value, t, r) : Fn;
      h > f && (f = h);
    }
    return f;
  }, a = (c) => {
    c > i && (i = c);
  }, l = e._zod.def;
  switch (l.type) {
    case "object": {
      const c = wu(l);
      a(c ? o(c, !0) : zi), s(l.catchall);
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
      a(c ? $i(c, t, !1) : zi);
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
          else if (Array.isArray(f)) for (const d of f) s(d);
        }
      }
  }
  return t.delete(e), Sg(e, i);
}
function Sg(e, t) {
  return t !== zi && Bu.set(e, t === Jn), t;
}
function Ag(e, t) {
  let r = e.buckets.get(t);
  return r || (r = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, r)), r;
}
var xi, Ei = [], xg = {
  alloc(e, t, r) {
    const n = xi;
    if (!n) return r;
    xi = void 0;
    const i = {
      value: r,
      issues: null
    };
    return n.set(t.value, i), Ei.push(i), r;
  },
  guard(e) {
    var t;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const r = e._zod.parse, n = (i, s) => {
        if (s.direction !== "backward" && Tg(s, i.value)) throw new kg();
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
          const w = $i(e, /* @__PURE__ */ new Set(), !1);
          if (w === Fn)
            return e._zod.parse = o, e._zod.run === a && (e._zod.run = o), o(l, c);
          w === Jn || n ? r = !0 : n = !0;
        }
        const u = l.value;
        if (!Uu(u)) return o(l, c);
        let f = c[No];
        f || (f = {
          buckets: /* @__PURE__ */ new WeakMap(),
          backEdges: void 0
        }, c[No] = f);
        let d;
        i === c ? d = s : (d = Ag(f, e), i = c, s = d);
        const m = d.get(u);
        if (m)
          return l.value = m.value, m.issues ? m.issues.length && l.issues.push(...Js(m.issues)) : (l.memo = !0, f.backEdges ?? (f.backEdges = /* @__PURE__ */ new WeakSet()), f.backEdges.add(m.value)), l;
        xi = d;
        const h = Ei.length, v = o(l, c);
        xi = void 0;
        const g = Ei.length > h ? Ei.pop() : void 0;
        return v instanceof Promise ? v.then((w) => (g && (g.issues = w.issues.length ? Js(w.issues) : Hl), w)) : (g && (g.issues = v.issues.length ? Js(v.issues) : Hl), v);
      };
      e._zod.parse = a, e._zod.run === o && (e._zod.run = a);
    });
  }
};
function Eg() {
  return xg;
}
function Tg(e, t) {
  const r = e[No]?.backEdges;
  return r !== void 0 && Uu(t) && r.has(t);
}
var Og = () => {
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
        return `Invalid input: expected ${i(s.expected)}, received ${i(Qp(s.input), s.input)}`;
      case "invalid_value":
        return s.values.length === 1 ? `Invalid input: expected ${Su(s.values[0])}` : `Invalid option: expected one of ${kl(s.values, "|")}`;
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
        return `Unrecognized key${s.keys.length > 1 ? "s" : ""}: ${kl(s.keys, ", ")}`;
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
function Ig() {
  return { localeError: Og() };
}
var jl, Pg = class {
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
function Mg() {
  return new Pg();
}
(jl = globalThis).__zod_globalRegistry ?? (jl.__zod_globalRegistry = Mg());
var Zn = globalThis.__zod_globalRegistry;
function Wu(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function Ng(e, t) {
  return new e(Wu({
    type: "string",
    ...Q(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function zg(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $g(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Cg(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Dg(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Lg(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Rg(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Hg(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function jg(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Fg(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Zg(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ug(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Bg(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Wg(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Gg(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function qg(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Vg(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Jg(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Yg(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Kg(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Xg(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Qg(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ew(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function tw(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function rw(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function nw(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function iw(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function sw(e, t) {
  return new e(Wu({
    type: "number",
    checks: [],
    ...Q(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function ow(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function aw(e, t) {
  return new e({
    type: "boolean",
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function lw(e) {
  return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function cw(e, t) {
  return new e({
    type: "never",
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Fl(e, t) {
  return new Mu({
    check: "less_than",
    ...Q(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Ys(e, t) {
  return new Mu({
    check: "less_than",
    ...Q(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Zl(e, t) {
  return new Nu({
    check: "greater_than",
    ...Q(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Ks(e, t) {
  return new Nu({
    check: "greater_than",
    ...Q(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Ul(e, t) {
  return new im({
    check: "multiple_of",
    ...Q(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function Gu(e, t) {
  return new om({
    check: "max_length",
    ...Q(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function Ki(e, t) {
  return new am({
    check: "min_length",
    ...Q(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function qu(e, t) {
  return new lm({
    check: "length_equals",
    ...Q(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function uw(e, t) {
  return new cm({
    check: "string_format",
    format: "regex",
    ...Q(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function fw(e) {
  return new um({
    check: "string_format",
    format: "lowercase",
    ...Q(e)
  });
}
// @__NO_SIDE_EFFECTS__
function dw(e) {
  return new fm({
    check: "string_format",
    format: "uppercase",
    ...Q(e)
  });
}
// @__NO_SIDE_EFFECTS__
function hw(e, t) {
  return new dm({
    check: "string_format",
    format: "includes",
    ...Q(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function pw(e, t) {
  return new hm({
    check: "string_format",
    format: "starts_with",
    ...Q(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function vw(e, t) {
  return new pm({
    check: "string_format",
    format: "ends_with",
    ...Q(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function En(e) {
  return new vm({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function mw(e) {
  return /* @__PURE__ */ En((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function gw() {
  return /* @__PURE__ */ En((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function ww() {
  return /* @__PURE__ */ En((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function _w() {
  return /* @__PURE__ */ En((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function bw() {
  return /* @__PURE__ */ En((e) => jp(e));
}
// @__NO_SIDE_EFFECTS__
function yw(e, t, r) {
  return new e({
    type: "array",
    element: t,
    ...Q(r)
  });
}
// @__NO_SIDE_EFFECTS__
function kw(e, t, r) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...Q(r)
  });
}
// @__NO_SIDE_EFFECTS__
function Sw(e, t) {
  const r = /* @__PURE__ */ Aw((n) => (n.addIssue = (i) => {
    if (typeof i == "string") n.issues.push(li(i, n.value, r._zod.def));
    else {
      const s = i;
      s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = n.value), s.inst ?? (s.inst = r), s.continue ?? (s.continue = !r._zod.def.abort), n.issues.push(li(s));
    }
  }, e(n.value, n)), t);
  return r;
}
// @__NO_SIDE_EFFECTS__
function Aw(e, t) {
  const r = new ft({
    check: "custom",
    ...Q(t)
  });
  return r._zod.check = e, r;
}
function Yn(e, ...t) {
  for (const r of t) for (const n of Reflect.ownKeys(r)) Object.prototype.propertyIsEnumerable.call(r, n) && Dr(e, n, r[n]);
  return e;
}
function Vu(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? Zn,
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
function $r(e, t, r, n, i) {
  const s = typeof t.unrepresentable == "function" ? t.unrepresentable({
    zodSchema: e,
    path: n.path,
    message: i
  }) : t.unrepresentable;
  if (s === "any") return !1;
  if (s === void 0 || s === "throw") throw new Error(i);
  return Object.assign(r, s), !0;
}
function Ge(e, t, r = {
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
      const f = o.schema, d = t.processors[i.type];
      if (!d) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
      d(e, t, f, c);
    }
    const u = e._zod.parent;
    u && (o.ref || (o.ref = u), Ge(u, t, c), t.seen.get(u).isParent = !0);
  }
  const l = t.metadataRegistry.get(e);
  return l && Yn(o.schema, l), t.io === "input" && ot(e) && (delete o.schema.examples, delete o.schema.default), t.io === "input" && "_prefault" in o.schema && ((n = o.schema).default ?? (n.default = o.schema._prefault)), delete o.schema._prefault, t.seen.get(e).schema;
}
function Bl(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function Ju(e, t) {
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
      const f = e.external.registry.get(o[0])?.id, d = e.external.uri ?? ((h) => h);
      if (f) return { ref: d(f) };
      const m = o[1].defId ?? o[1].schema.id ?? `schema${e.counter++}`;
      return o[1].defId = m, {
        defId: m,
        ref: `${d("__shared")}#/${a}/${Bl(m)}`
      };
    }
    const l = "#", c = `${l}/${a}/`;
    if (o[1] === r && !o[1].schema.id) return { ref: l };
    const u = o[1].schema.id ?? `__schema${e.counter++}`;
    return {
      defId: u,
      ref: c + Bl(u)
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
function Yu(e) {
  const t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  const r = [];
  for (const n of t) {
    if (!n || typeof n != "object") return;
    Yu(n);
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
var Ku = /* @__PURE__ */ new Set([
  "type",
  "properties",
  "required",
  "additionalProperties"
]), Wl = ["oneOf", "anyOf"];
function Gl(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function zo(e) {
  const t = [];
  for (const s of e) {
    if (typeof s != "object" || s.type !== "object") return null;
    for (const o in s) if (!Ku.has(o)) return null;
    t.push(s);
  }
  const r = {}, n = /* @__PURE__ */ new Set();
  for (const s of t) {
    for (const o in s.properties) {
      if (Object.prototype.hasOwnProperty.call(r, o)) continue;
      const a = [];
      for (const c of t) {
        const u = c.properties?.[o] ?? Gl(c);
        u != null && (a.some((f) => JSON.stringify(f) === JSON.stringify(u)) || a.push(u));
      }
      const l = a.length === 1 ? a[0] : zo(a) ?? { allOf: a };
      Dr(r, o, l);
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
      const a = Gl(o);
      a && !s.some((l) => JSON.stringify(l) === JSON.stringify(a)) && s.push(a);
    }
    s.length === 1 ? i.additionalProperties = s[0] : s.length > 1 && (i.additionalProperties = { allOf: s });
  }
  return i;
}
function xw(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (const i of Ku) if (i in e) return;
  const r = t.filter((i) => Wl.some((s) => Array.isArray(i[s])));
  let n = null;
  if (!r.length) n = zo(t);
  else {
    const i = r[0], s = Wl.find((l) => Array.isArray(i[l]));
    if (Object.keys(i).length !== 1) return;
    const o = t.filter((l) => l !== i), a = i[s].map((l) => zo([...o, l]));
    if (a.some((l) => !l)) return;
    n = { [s]: a };
  }
  n && (delete e.allOf, Yn(e, n));
}
function Xu(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const n = (a) => {
    const l = e.seen.get(a);
    if (l.ref === null) return;
    const c = l.def ?? l.schema, u = { ...c }, f = l.ref;
    if (l.ref = null, f) {
      n(f);
      const m = e.seen.get(f), h = m.schema;
      if (h.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (c.allOf = c.allOf ?? [], c.allOf.push(h)) : Yn(c, h), Yn(c, u), a._zod.parent === f) for (const v in c)
        v === "$ref" || v === "allOf" || v in u || delete c[v];
      if (h.$ref && m.def) for (const v in c)
        v === "$ref" || v === "allOf" || v in m.def && JSON.stringify(c[v]) === JSON.stringify(m.def[v]) && delete c[v];
    }
    const d = a._zod.parent;
    if (d && d !== f) {
      n(d);
      const m = e.seen.get(d);
      if (m?.schema.$ref && (c.$ref = m.schema.$ref, m.def))
        for (const h in c)
          h === "$ref" || h === "allOf" || h in m.def && JSON.stringify(c[h]) === JSON.stringify(m.def[h]) && delete c[h];
    }
    e.override({
      zodSchema: a,
      jsonSchema: c,
      path: l.path ?? []
    });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (const a of [...e.seen.entries()].reverse()) n(a[0]);
    if (e.target !== "openapi-3.0") for (const a of e.seen.entries()) Yu(a[1].def ?? a[1].schema);
    for (const a of e.deferred) a();
    if (e.intersections.length) {
      const a = /* @__PURE__ */ new Map();
      for (const l of e.seen.values()) for (const c of [l.schema, l.def]) {
        const u = c?.allOf;
        if (!Array.isArray(u)) continue;
        const f = a.get(u);
        f ? f.push(c) : a.set(u, [c]);
      }
      for (const l of e.intersections) for (const c of a.get(l) ?? []) xw(c);
    }
  }
  const i = {};
  if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const a = e.external.registry.get(t)?.id;
    if (!a) throw new Error("Schema is missing an `id` property");
    i.$id = e.external.uri(a);
  }
  Yn(i, r.defId ? r.schema : r.def ?? r.schema);
  const s = e.metadataRegistry.get(t)?.id;
  s !== void 0 && i.id === s && delete i.id;
  const o = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external) for (const a of e.seen.entries()) {
    const l = a[1];
    l.def && l.defId && (l.def.id === l.defId && delete l.def.id, Dr(o, l.defId, l.def));
  }
  e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(o).length > 0 && (e.target === "draft-2020-12" ? i.$defs = o : i.definitions = o);
  try {
    const a = JSON.parse(JSON.stringify(i));
    return Object.defineProperty(a, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: Xi(t, "input", e.processors),
          output: Xi(t, "output", e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), a;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function ot(e, t) {
  const r = t ?? { seen: /* @__PURE__ */ new Set() };
  if (r.seen.has(e)) return !1;
  r.seen.add(e);
  const n = e._zod.def;
  if (n.type === "transform") return !0;
  if (n.type === "array") return ot(n.element, r);
  if (n.type === "set") return ot(n.valueType, r);
  if (n.type === "lazy") return ot(n.getter(), r);
  if (n.type === "promise" || n.type === "optional" || n.type === "nonoptional" || n.type === "nullable" || n.type === "readonly" || n.type === "default" || n.type === "prefault" || n.type === "catch") return ot(n.innerType, r);
  if (n.type === "intersection") return ot(n.left, r) || ot(n.right, r);
  if (n.type === "record" || n.type === "map") return ot(n.keyType, r) || ot(n.valueType, r);
  if (n.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : ot(n.in, r) || ot(n.out, r);
  if (n.type === "object") {
    for (const i in n.shape) if (ot(n.shape[i], r)) return !0;
    return !1;
  }
  if (n.type === "union") {
    for (const i of n.options) if (ot(i, r)) return !0;
    return !1;
  }
  if (n.type === "tuple") {
    for (const i of n.items) if (ot(i, r)) return !0;
    return !!(n.rest && ot(n.rest, r));
  }
  return !1;
}
var Ew = (e, t = {}) => (r) => {
  const n = Vu({
    ...r,
    processors: t
  });
  return Ge(e, n), Ju(n, e), Xu(n, e);
}, Xi = (e, t, r = {}) => (n) => {
  const { libraryOptions: i, target: s } = n ?? {}, o = Vu({
    ...i ?? {},
    target: s,
    io: t,
    processors: r
  });
  return Ge(e, o), Ju(o, e), Xu(o, e);
}, wn = (e, t, r) => {
  (e[t] === void 0 || r > e[t]) && (e[t] = r);
}, _n = (e, t, r) => {
  (e[t] === void 0 || r < e[t]) && (e[t] = r);
}, ql = (e, t) => {
  wn(e, "minimum", t), _n(e, "maximum", t);
}, Qu = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, ef = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, tf = (e, t) => {
  e.mime = e.mime ? e.mime.filter((r) => t.includes(r)) : [...t];
}, rf = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, Vl = (e, t) => wn(e, "minimum", t.minimum), Jl = (e, t) => _n(e, "maximum", t.maximum), Yl = (e) => (t, r) => {
  rf(t, r.format);
  const [n, i] = e[r.format];
  wn(t, "minimum", n), _n(t, "maximum", i);
}, Tw = {
  greater_than: (e, t) => wn(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => _n(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => Qu(e, t.value),
  number_format: Yl(Au),
  bigint_format: Yl(Bp),
  min_length: Vl,
  max_length: Jl,
  length_equals: (e, t) => ql(e, t.length),
  min_size: Vl,
  max_size: Jl,
  size_equals: (e, t) => ql(e, t.size),
  string_format: (e, t) => {
    rf(e, t.format), t.pattern && ef(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => tf(e, t.mime)
};
function Ht(e) {
  const t = {}, r = e._zod.def, n = e._zod.traits.has("$ZodCheck") ? [e, ...r.checks ?? []] : r.checks ?? [];
  for (const s of n) Tw[s._zod.def.check]?.(t, s._zod.def);
  const i = e._zod.bag;
  i.minimum !== void 0 && wn(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && wn(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && _n(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && _n(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && Qu(t, i.multipleOf), i.format !== void 0 && (t.format ?? (t.format = i.format), i.format.includes("int") && (t.isInt = !0)), i.mime && tf(t, i.mime);
  for (const s of i.patterns ?? []) ef(t, s);
  return t;
}
var Ow = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
}, Iw = /* @__PURE__ */ new Map([[Ru, Wv], [Pa, Gv]]), nf = (e) => Iw.get(e) ?? e, Pw = (e, t, r, n) => {
  const i = r;
  i.type = "string";
  const { minimum: s, maximum: o, format: a, patterns: l, contentEncoding: c, laxFormat: u } = Ht(e);
  if (typeof s == "number" && (i.minLength = s), typeof o == "number" && (i.maxLength = o), a && (i.format = Ow[a] ?? a, i.format === "" && delete i.format, (a === "time" || u) && delete i.format), c && (i.contentEncoding = c), l && l.size > 0) {
    const f = [...l].map(nf);
    f.length === 1 ? i.pattern = f[0].source : f.length > 1 && (i.allOf = [...f.map((d) => ({
      ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
      pattern: d.source
    }))]);
  }
}, Mw = (e, t, r, n) => {
  const i = r, { minimum: s, maximum: o, multipleOf: a, exclusiveMaximum: l, exclusiveMinimum: c, isInt: u } = Ht(e);
  i.type = u ? "integer" : "number";
  const f = typeof c == "number" && c >= (s ?? Number.NEGATIVE_INFINITY), d = typeof l == "number" && l <= (o ?? Number.POSITIVE_INFINITY), m = t.target === "draft-04" || t.target === "openapi-3.0";
  if (f ? m ? (i.minimum = c, i.exclusiveMinimum = !0) : i.exclusiveMinimum = c : typeof s == "number" && (i.minimum = s), d ? m ? (i.maximum = l, i.exclusiveMaximum = !0) : i.exclusiveMaximum = l : typeof o == "number" && (i.maximum = o), a) {
    const h = /* @__PURE__ */ new Set();
    for (const w of a) Number.isFinite(w) && w !== 0 ? h.add(Math.abs(w)) : $r(e, t, i, n, `A multipleOf divisor of ${w} cannot be represented in JSON Schema`);
    const [v, ...g] = h;
    v !== void 0 && (i.multipleOf = v), g.length && (i.allOf = [...i.allOf ?? [], ...g.map((w) => ({ multipleOf: w }))]);
  }
}, Nw = (e, t, r, n) => {
  r.type = "boolean";
}, zw = (e, t, r, n) => {
  r.not = {};
}, $w = (e, t, r, n) => {
}, Cw = (e, t, r, n) => {
  const i = e._zod.def, s = To(i.entries);
  if (s.length === 0) {
    r.not = {};
    return;
  }
  s.every((o) => typeof o == "number") && (r.type = "number"), s.every((o) => typeof o == "string") && (r.type = "string"), r.enum = s;
}, Dw = (e, t, r, n) => {
  const i = e._zod.def;
  if (i.values.length === 0) {
    r.not = {};
    return;
  }
  const s = [];
  for (const o of i.values) if (o === void 0) {
    if ($r(e, t, r, n, "Literal `undefined` cannot be represented in JSON Schema")) return;
  } else if (typeof o == "bigint") {
    if ($r(e, t, r, n, "BigInt literals cannot be represented in JSON Schema")) return;
    s.push(Number(o));
  } else s.push(o);
  if (s.length !== 0)
    if (s.length === 1) {
      const o = s[0];
      r.type = o === null ? "null" : typeof o, t.target === "draft-04" || t.target === "openapi-3.0" ? r.enum = [o] : r.const = o;
    } else
      s.every((o) => typeof o == "number") && (r.type = "number"), s.every((o) => typeof o == "string") && (r.type = "string"), s.every((o) => typeof o == "boolean") && (r.type = "boolean"), s.every((o) => o === null) && (r.type = "null"), r.enum = s;
}, Lw = (e, t, r, n) => {
  $r(e, t, r, n, "Custom types cannot be represented in JSON Schema");
}, Rw = (e, t, r, n) => {
  $r(e, t, r, n, "Transforms cannot be represented in JSON Schema");
}, Hw = (e, t, r, n) => {
  const i = r, s = e._zod.def, { minimum: o, maximum: a } = Ht(e);
  typeof o == "number" && (i.minItems = o), typeof a == "number" && (i.maxItems = a), i.type = "array", i.items = Ge(s.element, t, {
    ...n,
    path: [...n.path, "items"]
  });
};
function Qi(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? Qi(t.out) : t.type === "catch" ? Qi(t.innerType) : e._zod.optin;
}
var jw = (e, t, r, n) => {
  const i = r, s = e._zod.def, o = s.shape;
  if (Object.getOwnPropertySymbols(o).length && $r(e, t, i, n, "Symbol keys cannot be represented in JSON Schema")) return;
  i.type = "object", i.properties = {};
  for (const l in o) Dr(i.properties, l, Ge(o[l], t, {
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
    (t.io === "input" ? Qi(c) === void 0 : c._zod.optout === void 0) && a.push(l);
  }
  a.length > 0 && (i.required = a), s.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : s.catchall ? s.catchall && (i.additionalProperties = Ge(s.catchall, t, {
    ...n,
    path: [...n.path, "additionalProperties"]
  })) : t.io === "output" && (i.additionalProperties = !1);
}, Fw = (e, t, r, n) => {
  const i = e._zod.def, s = i.inclusive === !1, o = i.options.map((a, l) => Ge(a, t, {
    ...n,
    path: [
      ...n.path,
      s ? "oneOf" : "anyOf",
      l
    ]
  }));
  s ? r.oneOf = o : r.anyOf = o;
}, Zw = (e, t, r, n) => {
  const i = e._zod.def, s = Ge(i.left, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      0
    ]
  }), o = Ge(i.right, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      1
    ]
  }), a = (c) => "allOf" in c && Object.keys(c).length === 1, l = [...a(s) ? s.allOf : [s], ...a(o) ? o.allOf : [o]];
  r.allOf = l, t.intersections.push(l);
};
function $o(e, t, r) {
  if (t.$ref) {
    if (r.has(t)) return t;
    r.add(t);
    const h = e.get(t)?.def;
    if (!h) return t;
    const v = $o(e, h, r);
    return v === h ? t : v;
  }
  for (const h of ["anyOf", "oneOf"]) {
    const v = t[h];
    if (!Array.isArray(v)) continue;
    const g = v.map((w) => $o(e, w, r));
    g.some((w, b) => w !== v[b]) && (t = {
      ...t,
      [h]: g
    });
  }
  const n = Array.isArray(t.type) ? t.type : [t.type], i = !n.includes("string") && n.some((h) => h === "number" || h === "integer"), s = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!i && !s?.some((h) => typeof h == "number")) return t;
  const { minimum: o, maximum: a, exclusiveMinimum: l, exclusiveMaximum: c, multipleOf: u, format: f, id: d, ...m } = t;
  return m.enum ? m.enum = m.enum.map((h) => typeof h == "number" ? String(h) : h) : typeof m.const == "number" && (m.const = String(m.const)), i && (m.type = "string", s || (m.pattern = (n.includes("number") ? Ta : em).source)), m;
}
var Co = /* @__PURE__ */ new WeakMap();
function Uw(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
  const r = /* @__PURE__ */ new Map();
  for (const n of Co.get(e) ?? []) {
    const i = e.seen.get(n), s = (i?.def ?? i?.schema)?.propertyNames;
    if (!s || s === !0 || r.has(s)) continue;
    const o = $o(t, s, /* @__PURE__ */ new Set());
    o !== s && r.set(s, o);
  }
  if (r.size)
    for (const n of e.seen.values()) for (const i of [n.schema, n.def]) {
      const s = i && r.get(i.propertyNames);
      s && (i.propertyNames = s);
    }
}
var Bw = (e, t, r, n) => {
  const i = r, s = e._zod.def;
  i.type = "object";
  const o = s.keyType, a = Ht(o).patterns;
  if (s.mode === "loose" && a && a.size > 0) {
    const u = Ge(s.valueType, t, {
      ...n,
      path: [
        ...n.path,
        "patternProperties",
        "*"
      ]
    });
    i.patternProperties = {};
    for (const f of a) Dr(i.patternProperties, nf(f).source, u);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      i.propertyNames = Ge(s.keyType, t, {
        ...n,
        path: [...n.path, "propertyNames"]
      });
      let u = Co.get(t);
      u || (u = [], Co.set(t, u), t.deferred.push(() => Uw(t))), u.push(e);
    }
    i.additionalProperties = Ge(s.valueType, t, {
      ...n,
      path: [...n.path, "additionalProperties"]
    });
  }
  const l = o._zod.values, c = t.io === "input" && Qi(s.valueType) !== void 0;
  if (l && !s.partial && !c) {
    const u = [...l].filter((f) => typeof f == "string" || typeof f == "number");
    u.length > 0 && (i.required = u.map(String));
  }
}, Ww = (e, t, r, n) => {
  const i = e._zod.def, s = Ge(i.innerType, t, n), o = t.seen.get(e);
  t.target === "openapi-3.0" ? (o.ref = i.innerType, r.nullable = !0) : r.anyOf = [s, { type: "null" }];
}, Gw = (e, t, r, n) => {
  const i = e._zod.def;
  Ge(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, Ma = /* @__PURE__ */ Symbol();
function sf(e, t, r, n, i) {
  let s = !1;
  const o = JSON.stringify(e, (a, l) => typeof l != "bigint" ? l : (s = !0, null));
  return s ? ($r(t, r, n, i, "BigInt defaults cannot be represented in JSON Schema"), Ma) : JSON.parse(o);
}
var qw = (e, t, r, n) => {
  const i = e._zod.def;
  Ge(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  const o = sf(i.defaultValue, e, t, r, n);
  o !== Ma && (r.default = o);
}, Vw = (e, t, r, n) => {
  const i = e._zod.def;
  Ge(i.innerType, t, n);
  const s = t.seen.get(e);
  if (s.ref = i.innerType, t.io !== "input") return;
  const o = sf(i.defaultValue, e, t, r, n);
  o !== Ma && (r._prefault = o);
}, Jw = (e, t, r, n) => {
  const i = e._zod.def;
  Ge(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  let o;
  try {
    o = i.catchValue(void 0);
  } catch {
    $r(e, t, r, n, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  r.default = o;
}, Yw = (e, t, r, n) => {
  const i = e._zod.def, s = i.in._zod.traits.has("$ZodTransform"), o = t.io === "input" ? s ? i.out : i.in : i.out;
  Ge(o, t, n);
  const a = t.seen.get(e);
  a.ref = o;
}, Kw = (e, t, r, n) => {
  const i = e._zod.def;
  Ge(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType, r.readOnly = !0;
}, of = (e, t, r, n) => {
  const i = e._zod.def;
  Ge(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, Kl = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function Ti(e, t, r) {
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
var Xw = (e, t) => {
  dv.init(e, t), e.name = "ZodError";
  const r = Object.getPrototypeOf(e);
  Kl.has(r) || (Kl.add(r), Ti(r, "format", (n) => (i) => vv(n, i)), Ti(r, "flatten", (n) => (i) => pv(n, i)), Ti(r, "addIssue", (n) => (i) => {
    n.issues.push(i), n.message = JSON.stringify(n.issues, Oo, 2);
  }), Ti(r, "addIssues", (n) => (i) => {
    n.issues.push(...i), n.message = JSON.stringify(n.issues, Oo, 2);
  }), Object.defineProperty(r, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, Mt = /* @__PURE__ */ M("ZodError", Xw, void 0, { Parent: Error }), Qw = /* @__PURE__ */ Sa(Mt), e_ = /* @__PURE__ */ Aa(Mt), t_ = /* @__PURE__ */ xa(Mt), r_ = /* @__PURE__ */ Ea(Mt), n_ = /* @__PURE__ */ yv(Mt), i_ = /* @__PURE__ */ kv(Mt), s_ = /* @__PURE__ */ Sv(Mt), o_ = /* @__PURE__ */ Av(Mt), a_ = /* @__PURE__ */ xv(Mt), l_ = /* @__PURE__ */ Ev(Mt), c_ = /* @__PURE__ */ Tv(Mt), u_ = /* @__PURE__ */ Ov(Mt);
function f_() {
  Zt.localeError || tr(Ig());
}
function bs() {
  Zt.memoizer || tr({ memoizer: Eg() });
}
var $e = /* @__PURE__ */ M("ZodType", (e, t) => (f_(), ze.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    const t = this.def;
    return this.clone(_t(t, { checks: [...t.checks ?? [], ...e.map((r) => typeof r == "function" ? { _zod: {
      check: r,
      def: { check: "custom" },
      onattach: []
    } } : r)] }), { parent: !0 });
  },
  with(...e) {
    return this.check(...e);
  },
  clone(e, t) {
    return Lr(this, e, t);
  },
  brand() {
    return this;
  },
  register(e, t) {
    return e.add(this, t), this;
  },
  refine(e, t) {
    return this.check(lb(e, t));
  },
  superRefine(e, t) {
    return this.check(cb(e, t));
  },
  overwrite(e) {
    return this.check(/* @__PURE__ */ En(e));
  },
  optional() {
    return ec(this);
  },
  exactOptional() {
    return J_(this);
  },
  nullable() {
    return tc(this);
  },
  nullish() {
    return ec(tc(this));
  },
  nonoptional(e) {
    return tb(this, e);
  },
  array() {
    return xt(this);
  },
  or(e) {
    return U_([this, e]);
  },
  and(e) {
    return W_(this, e);
  },
  transform(e) {
    return rc(this, V_(e));
  },
  default(e) {
    return X_(this, e);
  },
  prefault(e) {
    return eb(this, e);
  },
  catch(e) {
    return nb(this, e);
  },
  pipe(e) {
    return rc(this, e);
  },
  readonly() {
    return ob(this);
  },
  describe(e) {
    const t = this.clone();
    return Zn.add(t, { description: e }), t;
  },
  meta(...e) {
    if (e.length === 0) return Zn.get(this);
    const t = this.clone();
    return Zn.add(t, e[0]), t;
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
    return Eu(this, "~standard", {
      ...$u(this),
      jsonSchema: {
        input: Xi(this, "input"),
        output: Xi(this, "output")
      }
    });
  },
  set "~standard"(e) {
    zr(this, "~standard", e);
  },
  parse: function e(t, r) {
    return Qw(this, t, r, { callee: e });
  },
  parseAsync: async function e(t, r) {
    return await e_(this, t, r, { callee: e });
  },
  safeParse(e, t) {
    return t_(this, e, t);
  },
  async safeParseAsync(e, t) {
    return r_(this, e, t);
  },
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(e) {
    zr(this, "spa", e);
  },
  validate(e, t) {
    return wv(this, e, t);
  },
  validateAsync(e, t) {
    return bv(this, e, t);
  },
  encode: function e(t, r) {
    return n_(this, t, r, { callee: e });
  },
  decode: function e(t, r) {
    return i_(this, t, r, { callee: e });
  },
  encodeAsync: async function e(t, r) {
    return await s_(this, t, r, { callee: e });
  },
  decodeAsync: async function e(t, r) {
    return await o_(this, t, r, { callee: e });
  },
  safeEncode(e, t) {
    return a_(this, e, t);
  },
  safeDecode(e, t) {
    return l_(this, e, t);
  },
  async safeEncodeAsync(e, t) {
    return c_(this, e, t);
  },
  async safeDecodeAsync(e, t) {
    return u_(this, e, t);
  },
  toJSONSchema(e) {
    return Ew(this, {})(e);
  },
  get description() {
    return Zn.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
}), af = /* @__PURE__ */ M("_ZodString", (e, t) => {
  Ia.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => Pw(e, r, n, i);
}, /* @__PURE__ */ Tu({
  format: (e) => Ht(e).format ?? null,
  minLength: (e) => Ht(e).minimum ?? null,
  maxLength: (e) => Ht(e).maximum ?? null
}, {
  regex(...e) {
    return this.check(/* @__PURE__ */ uw(...e));
  },
  includes(...e) {
    return this.check(/* @__PURE__ */ hw(...e));
  },
  startsWith(...e) {
    return this.check(/* @__PURE__ */ pw(...e));
  },
  endsWith(...e) {
    return this.check(/* @__PURE__ */ vw(...e));
  },
  min(...e) {
    return this.check(/* @__PURE__ */ Ki(...e));
  },
  max(...e) {
    return this.check(/* @__PURE__ */ Gu(...e));
  },
  length(...e) {
    return this.check(/* @__PURE__ */ qu(...e));
  },
  nonempty(...e) {
    return this.check(/* @__PURE__ */ Ki(1, ...e));
  },
  lowercase(e) {
    return this.check(/* @__PURE__ */ fw(e));
  },
  uppercase(e) {
    return this.check(/* @__PURE__ */ dw(e));
  },
  trim() {
    return this.check(/* @__PURE__ */ gw());
  },
  normalize(...e) {
    return this.check(/* @__PURE__ */ mw(...e));
  },
  toLowerCase() {
    return this.check(/* @__PURE__ */ ww());
  },
  toUpperCase() {
    return this.check(/* @__PURE__ */ _w());
  },
  slugify() {
    return this.check(/* @__PURE__ */ bw());
  }
})), d_ = /* @__PURE__ */ M("ZodString", (e, t) => {
  Ia.init(e, t), af.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ zg(g_, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ Hg(__, e));
  },
  jwt(e) {
    return this.check(/* @__PURE__ */ ew($_, e));
  },
  emoji(e) {
    return this.check(/* @__PURE__ */ jg(b_, e));
  },
  guid(e) {
    return this.check(/* @__PURE__ */ $g(w_, e));
  },
  uuid(e) {
    return this.check(/* @__PURE__ */ Cg(Oi, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ Dg(Oi, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ Lg(Oi, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ Rg(Oi, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ Fg(y_, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ Zg(k_, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ Ug(S_, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ Bg(A_, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ Kg(M_, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ Xg(N_, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ Wg(x_, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ Gg(E_, e));
  },
  ipv4(e) {
    return this.check(/* @__PURE__ */ qg(T_, e));
  },
  ipv6(e) {
    return this.check(/* @__PURE__ */ Vg(O_, e));
  },
  cidrv4(e) {
    return this.check(/* @__PURE__ */ Jg(I_, e));
  },
  cidrv6(e) {
    return this.check(/* @__PURE__ */ Yg(P_, e));
  },
  e164(e) {
    return this.check(/* @__PURE__ */ Qg(z_, e));
  },
  datetime(e) {
    return this.check(/* @__PURE__ */ tw(h_, e));
  },
  date(e) {
    return this.check(/* @__PURE__ */ rw(p_, e));
  },
  time(e) {
    return this.check(/* @__PURE__ */ nw(v_, e));
  },
  duration(e) {
    return this.check(/* @__PURE__ */ iw(m_, e));
  }
});
function _e(e) {
  return /* @__PURE__ */ Ng(d_, e);
}
var Ce = /* @__PURE__ */ M("ZodStringFormat", (e, t) => {
  Pe.init(e, t), af.init(e, t);
}), h_ = /* @__PURE__ */ M("ZodISODateTime", (e, t) => {
  Cm.init(e, t), Ce.init(e, t);
}), p_ = /* @__PURE__ */ M("ZodISODate", (e, t) => {
  Dm.init(e, t), Ce.init(e, t);
}), v_ = /* @__PURE__ */ M("ZodISOTime", (e, t) => {
  Lm.init(e, t), Ce.init(e, t);
}), m_ = /* @__PURE__ */ M("ZodISODuration", (e, t) => {
  Rm.init(e, t), Ce.init(e, t);
}), g_ = /* @__PURE__ */ M("ZodEmail", (e, t) => {
  ym.init(e, t), Ce.init(e, t);
}), w_ = /* @__PURE__ */ M("ZodGUID", (e, t) => {
  _m.init(e, t), Ce.init(e, t);
}), Oi = /* @__PURE__ */ M("ZodUUID", (e, t) => {
  bm.init(e, t), Ce.init(e, t);
}), __ = /* @__PURE__ */ M("ZodURL", (e, t) => {
  Tm.init(e, t), Ce.init(e, t);
}), b_ = /* @__PURE__ */ M("ZodEmoji", (e, t) => {
  Om.init(e, t), Ce.init(e, t);
}), y_ = /* @__PURE__ */ M("ZodNanoID", (e, t) => {
  Im.init(e, t), Ce.init(e, t);
}), k_ = /* @__PURE__ */ M("ZodCUID", (e, t) => {
  Pm.init(e, t), Ce.init(e, t);
}), S_ = /* @__PURE__ */ M("ZodCUID2", (e, t) => {
  Mm.init(e, t), Ce.init(e, t);
}), A_ = /* @__PURE__ */ M("ZodULID", (e, t) => {
  Nm.init(e, t), Ce.init(e, t);
}), x_ = /* @__PURE__ */ M("ZodXID", (e, t) => {
  zm.init(e, t), Ce.init(e, t);
}), E_ = /* @__PURE__ */ M("ZodKSUID", (e, t) => {
  $m.init(e, t), Ce.init(e, t);
}), T_ = /* @__PURE__ */ M("ZodIPv4", (e, t) => {
  Hm.init(e, t), Ce.init(e, t);
}), O_ = /* @__PURE__ */ M("ZodIPv6", (e, t) => {
  Fm.init(e, t), Ce.init(e, t);
}), I_ = /* @__PURE__ */ M("ZodCIDRv4", (e, t) => {
  Zm.init(e, t), Ce.init(e, t);
}), P_ = /* @__PURE__ */ M("ZodCIDRv6", (e, t) => {
  Bm.init(e, t), Ce.init(e, t);
}), M_ = /* @__PURE__ */ M("ZodBase64", (e, t) => {
  Wm.init(e, t), Ce.init(e, t);
}), N_ = /* @__PURE__ */ M("ZodBase64URL", (e, t) => {
  qm.init(e, t), Ce.init(e, t);
}), z_ = /* @__PURE__ */ M("ZodE164", (e, t) => {
  Vm.init(e, t), Ce.init(e, t);
}), $_ = /* @__PURE__ */ M("ZodJWT", (e, t) => {
  Ym.init(e, t), Ce.init(e, t);
}), lf = /* @__PURE__ */ M("ZodNumber", (e, t) => {
  Hu.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => Mw(e, r, n, i), e.isFinite = !0;
}, /* @__PURE__ */ Tu({
  minValue: (e) => {
    const { minimum: t, exclusiveMinimum: r } = Ht(e);
    return Math.max(t ?? Number.NEGATIVE_INFINITY, r ?? Number.NEGATIVE_INFINITY);
  },
  maxValue: (e) => {
    const { maximum: t, exclusiveMaximum: r } = Ht(e);
    return Math.min(t ?? Number.POSITIVE_INFINITY, r ?? Number.POSITIVE_INFINITY);
  },
  isInt: (e) => {
    const { isInt: t, multipleOf: r } = Ht(e);
    return !!t || !!r?.some(Number.isSafeInteger);
  },
  format: (e) => Ht(e).format ?? null
}, {
  gt(e, t) {
    return this.check(/* @__PURE__ */ Zl(e, t));
  },
  gte(e, t) {
    return this.check(/* @__PURE__ */ Ks(e, t));
  },
  min(e, t) {
    return this.check(/* @__PURE__ */ Ks(e, t));
  },
  lt(e, t) {
    return this.check(/* @__PURE__ */ Fl(e, t));
  },
  lte(e, t) {
    return this.check(/* @__PURE__ */ Ys(e, t));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ Ys(e, t));
  },
  int(e) {
    return this.check(Xl(e));
  },
  safe(e) {
    return this.check(Xl(e));
  },
  positive(e) {
    return this.check(/* @__PURE__ */ Zl(0, e));
  },
  nonnegative(e) {
    return this.check(/* @__PURE__ */ Ks(0, e));
  },
  negative(e) {
    return this.check(/* @__PURE__ */ Fl(0, e));
  },
  nonpositive(e) {
    return this.check(/* @__PURE__ */ Ys(0, e));
  },
  multipleOf(e, t) {
    return this.check(/* @__PURE__ */ Ul(e, t));
  },
  step(e, t) {
    return this.check(/* @__PURE__ */ Ul(e, t));
  },
  finite() {
    return this;
  }
}));
function br(e) {
  return /* @__PURE__ */ sw(lf, e);
}
var C_ = /* @__PURE__ */ M("ZodNumberFormat", (e, t) => {
  Km.init(e, t), lf.init(e, t);
});
function Xl(e) {
  return /* @__PURE__ */ ow(C_, e);
}
var D_ = /* @__PURE__ */ M("ZodBoolean", (e, t) => {
  Xm.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => Nw(e, r, n, i);
});
function qt(e) {
  return /* @__PURE__ */ aw(D_, e);
}
var L_ = /* @__PURE__ */ M("ZodUnknown", (e, t) => {
  Qm.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => $w(e, r, n, i);
});
function es() {
  return /* @__PURE__ */ lw(L_);
}
var R_ = /* @__PURE__ */ M("ZodNever", (e, t) => {
  eg.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => zw(e, r, n, i);
});
function H_(e) {
  return /* @__PURE__ */ cw(R_, e);
}
var j_ = /* @__PURE__ */ M("ZodArray", (e, t) => {
  bs(), ng.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => Hw(e, r, n, i), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ Ki(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ Ki(1, e));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ Gu(e, t));
  },
  length(e, t) {
    return this.check(/* @__PURE__ */ qu(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function xt(e, t) {
  return /* @__PURE__ */ yw(j_, e, t);
}
var F_ = /* @__PURE__ */ M("ZodObject", (e, t) => {
  bs(), og.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => jw(e, r, n, i), iv(e, "shape", (r) => r._zod.def.shape, !1);
}, {
  keyof() {
    return ts(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(_t(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(_t(this._zod.def, { catchall: es() }));
  },
  loose() {
    return this.clone(_t(this._zod.def, { catchall: es() }));
  },
  strict() {
    return this.clone(_t(this._zod.def, { catchall: H_() }));
  },
  strip() {
    return this.clone(_t(this._zod.def, { catchall: void 0 }));
  },
  extend(e) {
    return qp(this, e);
  },
  safeExtend(e) {
    return Vp(this, e);
  },
  merge(e) {
    return Jp(this, e);
  },
  pick(e) {
    return Wp(this, e);
  },
  omit(e) {
    return Gp(this, e);
  },
  partial(...e) {
    return Sl(cf, this, e[0]);
  },
  exactPartial(...e) {
    return Sl(uf, this, e[0], "exactPartial");
  },
  required(...e) {
    return Yp(ff, this, e[0]);
  }
});
function Xe(e, t) {
  const r = {
    type: "object",
    shape: e ?? {},
    ...Q(t)
  };
  return new F_(r);
}
var Z_ = /* @__PURE__ */ M("ZodUnion", (e, t) => {
  ag.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => Fw(e, r, n, i), e.options = t.options;
});
function U_(e, t) {
  return new Z_({
    type: "union",
    options: e,
    ...Q(t)
  });
}
var B_ = /* @__PURE__ */ M("ZodIntersection", (e, t) => {
  lg.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => Zw(e, r, n, i);
});
function W_(e, t) {
  return new B_({
    type: "intersection",
    left: e,
    right: t
  });
}
var Ql = /* @__PURE__ */ M("ZodRecord", (e, t) => {
  bs(), cg.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => Bw(e, r, n, i), e.keyType = t.keyType, e.valueType = t.valueType;
});
function ys(e, t, r) {
  return !t || !t._zod ? new Ql({
    type: "record",
    keyType: _e(),
    valueType: e,
    ...Q(t)
  }) : new Ql({
    type: "record",
    keyType: e,
    valueType: t,
    ...Q(r)
  });
}
var Do = /* @__PURE__ */ M("ZodEnum", (e, t) => {
  ug.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (n, i, s) => Cw(e, n, i, s), e.enum = t.entries, e.options = [...e._zod.values];
  const r = new Set(Object.keys(t.entries));
  e.extract = (n, i) => {
    const s = {};
    for (const o of n) if (r.has(o)) s[o] = t.entries[o];
    else throw new Error(`Key ${o} not found in enum`);
    return new Do({
      ...t,
      checks: [],
      ...Q(i),
      entries: s
    });
  }, e.exclude = (n, i) => {
    const s = { ...t.entries };
    for (const o of n) if (r.has(o)) delete s[o];
    else throw new Error(`Key ${o} not found in enum`);
    return new Do({
      ...t,
      checks: [],
      ...Q(i),
      entries: s
    });
  };
});
function ts(e, t) {
  const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
  return new Do({
    type: "enum",
    entries: r,
    ...Q(t)
  });
}
var G_ = /* @__PURE__ */ M("ZodLiteral", (e, t) => {
  fg.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => Dw(e, r, n, i), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
    if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
    return t.values[0];
  } });
});
function Lo(e, t) {
  return new G_({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...Q(t)
  });
}
var q_ = /* @__PURE__ */ M("ZodTransform", (e, t) => {
  bs(), dg.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => Rw(e, r, n, i), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new Ou(e.constructor.name);
    r.addIssue = (s) => {
      if (typeof s == "string") r.issues.push(li(s, r.value, t));
      else {
        const o = s;
        o.fatal && (o.continue = !1), o.code ?? (o.code = "custom"), "input" in o || (o.input = r.value), o.inst ?? (o.inst = e), r.issues.push(li(o));
      }
    };
    const i = t.transform(r.value, r);
    return i instanceof Promise ? i.then((s) => (r.value = s, r)) : (r.value = i, r);
  };
});
function V_(e) {
  return new q_({
    type: "transform",
    transform: e
  });
}
var cf = /* @__PURE__ */ M("ZodOptional", (e, t) => {
  Zu.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => of(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function ec(e) {
  return new cf({
    type: "optional",
    innerType: e
  });
}
var uf = /* @__PURE__ */ M("ZodExactOptional", (e, t) => {
  hg.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => of(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function J_(e) {
  return new uf({
    type: "optional",
    innerType: e
  });
}
var Y_ = /* @__PURE__ */ M("ZodNullable", (e, t) => {
  pg.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ww(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function tc(e) {
  return new Y_({
    type: "nullable",
    innerType: e
  });
}
var K_ = /* @__PURE__ */ M("ZodDefault", (e, t) => {
  vg.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => qw(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function X_(e, t) {
  return new K_({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : ku(t);
    }
  });
}
var Q_ = /* @__PURE__ */ M("ZodPrefault", (e, t) => {
  mg.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => Vw(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function eb(e, t) {
  return new Q_({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : ku(t);
    }
  });
}
var ff = /* @__PURE__ */ M("ZodNonOptional", (e, t) => {
  gg.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => Gw(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function tb(e, t) {
  return new ff({
    type: "nonoptional",
    innerType: e,
    ...Q(t)
  });
}
var rb = /* @__PURE__ */ M("ZodCatch", (e, t) => {
  wg.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => Jw(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function nb(e, t) {
  return new rb({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : ov(t)
  });
}
var ib = /* @__PURE__ */ M("ZodPipe", (e, t) => {
  _g.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => Yw(e, r, n, i), e.in = t.in, e.out = t.out;
});
function rc(e, t) {
  return new ib({
    type: "pipe",
    in: e,
    out: t
  });
}
var sb = /* @__PURE__ */ M("ZodReadonly", (e, t) => {
  bg.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => Kw(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function ob(e) {
  return new sb({
    type: "readonly",
    innerType: e
  });
}
var ab = /* @__PURE__ */ M("ZodCustom", (e, t) => {
  yg.init(e, t), $e.init(e, t), e._zod.processJSONSchema = (r, n, i) => Lw(e, r, n, i);
});
function lb(e, t = {}) {
  return /* @__PURE__ */ kw(ab, e, t);
}
function cb(e, t) {
  return /* @__PURE__ */ Sw(e, t);
}
var ub = [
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
], fb = [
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
], db = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
], hb = [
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
function Ro(e) {
  return fb.find((t) => t.id === e) || null;
}
function df(e) {
  if (!e || e.length > 1024 || e.startsWith("/") || e.endsWith("/") || /[\u0000-\u001f\u007f\\]/.test(e) || /^[A-Za-z]:/.test(e)) return !1;
  for (const t of e.split("/"))
    if (!t || t === "." || t === ".." || new TextEncoder().encode(t).length > 255) return !1;
  return !0;
}
var ar = _e().refine((e) => df(e), { message: "Path must be a safe relative package path." }).refine((e) => e.startsWith("app/"), { message: "Application paths must be under app/." }), hf = Xe({
  html: ar.optional(),
  module: ar.optional(),
  worker: ar.optional(),
  variant: ys(_e().min(1).max(64), Xe({
    html: ar.optional(),
    module: ar.optional()
  })).optional()
}).refine((e) => !!(e.html || e.module || e.worker || e.variant && Object.keys(e.variant).length), { message: "Entry must define html, module, worker or at least one variant." }), pb = Xe({
  format: Lo("hmng"),
  formatVersion: br().int().min(1),
  id: _e().regex(/^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/, "Invalid application id.").min(3).max(128),
  name: _e().min(1).max(60),
  version: _e().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, "Invalid semantic version."),
  description: _e().max(200).optional(),
  author: _e().max(80).optional(),
  license: _e().max(40).optional(),
  homepage: _e().url().optional(),
  icon: ar.optional(),
  category: ts(db).optional(),
  createdAt: _e().optional(),
  entry: hf,
  runtimes: xt(_e().min(1).max(48)).min(1),
  requiredRuntimes: xt(_e().min(1).max(48)).optional(),
  window: Xe({
    width: br().int().min(160).max(8192).optional(),
    height: br().int().min(160).max(8192).optional(),
    minWidth: br().int().min(120).max(8192).optional(),
    minHeight: br().int().min(120).max(8192).optional(),
    resizable: qt().optional()
  }).optional(),
  permissions: xt(ts(ub)).default([]),
  network: Xe({ allowedHosts: xt(_e().min(1).max(253)).max(64).optional() }).optional(),
  capabilities: Xe({ wasm: Xe({
    gc: qt().optional(),
    simd: qt().optional(),
    threads: qt().optional(),
    exceptions: qt().optional(),
    componentModel: qt().optional()
  }).optional() }).optional(),
  compatibility: Xe({ minRuntime: _e().optional() }).optional(),
  imports: ys(_e().min(1).max(120), _e().min(1).max(120)).optional(),
  dependencies: xt(Xe({
    name: _e().min(1).max(120),
    version: _e().max(60).optional(),
    shared: qt().optional(),
    bundled: qt().optional()
  })).optional(),
  source: Xe({
    languages: xt(_e()).optional(),
    adapters: xt(_e()).optional()
  }).optional(),
  build: Xe({
    compiler: _e().optional(),
    compilerVersion: _e().optional(),
    builtAt: _e().optional()
  }).optional(),
  signature: Xe({ path: ar.or(Lo("META-INF/signature.json")).optional() }).optional(),
  update: Xe({
    feed: _e().optional(),
    channel: _e().optional()
  }).optional()
}).catchall(es()), vb = Xe({
  id: _e().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/, "Invalid module id."),
  type: ts(hb),
  path: ar,
  language: _e().max(40).optional(),
  entry: qt().optional(),
  dependencies: xt(_e().min(1).max(120)).optional(),
  features: ys(_e(), qt()).optional(),
  integrity: _e().regex(/^sha256-[0-9a-f]{64}$/).optional()
}).catchall(es()), mb = Xe({
  path: ar,
  mediaType: _e().min(1).max(120),
  size: br().int().min(0).optional()
}), gb = Xe({
  format: br().int().min(1),
  entry: hf,
  modules: xt(vb).default([]),
  assets: xt(mb).default([]),
  packages: xt(_e().min(1)).default([])
}), wb = Xe({
  algorithm: Lo("sha256"),
  files: ys(_e(), Xe({
    size: br().int().min(0),
    sha256: _e().regex(/^[0-9a-f]{64}$/)
  }))
});
function _b(e) {
  const t = pb.safeParse(e);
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
  return Ci(r.entry).length || n.push("entry: no entry path found."), r.icon && !r.icon.startsWith("app/") && n.push("icon: must be under app/."), r.signature?.path && !r.signature.path.startsWith("META-INF/") && n.push("signature.path: must be under META-INF/."), {
    ok: n.length === 0,
    manifest: n.length ? void 0 : r,
    errors: n
  };
}
function Ci(e) {
  const t = [];
  if (e.html && t.push(e.html), e.module && t.push(e.module), e.worker && t.push(e.worker), e.variant) for (const r of Object.values(e.variant))
    r.html && t.push(r.html), r.module && t.push(r.module);
  return Array.from(new Set(t));
}
function ks(e) {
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
function bb(e) {
  const t = e.toLowerCase();
  if (/^(text\/|application\/(json|xml|javascript|x-javascript))/.test(t)) return !0;
  if (t.includes("/")) return t === "image/svg+xml";
  const r = ks(t);
  return /^(text\/|application\/(json|xml|javascript))/.test(r) || r === "image/svg+xml";
}
var yb = new TextEncoder(), kb = new TextDecoder("utf-8", { fatal: !1 });
function nc(e) {
  return yb.encode(e);
}
function Rt(e) {
  return kb.decode(e);
}
function Sb(e) {
  let t = "";
  for (let r = 0; r < e.length; r++) t += e[r].toString(16).padStart(2, "0");
  return t;
}
function ci(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode.apply(null, Array.from(e.subarray(n, n + 32768)));
  return btoa(t);
}
function rs(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++) r[n] = t.charCodeAt(n);
  return r;
}
var Vk = (() => {
  const e = /* @__PURE__ */ new Uint32Array(256);
  for (let t = 0; t < 256; t++) {
    let r = t;
    for (let n = 0; n < 8; n++) r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
    e[t] = r >>> 0;
  }
  return e;
})();
async function ic(e) {
  const t = globalThis.crypto?.subtle;
  if (!t) throw new H("HMNG_INTEGRITY", "SHA-256 is not available in this environment.");
  const r = new Uint8Array(e.byteLength);
  r.set(e);
  const n = await t.digest("SHA-256", r.buffer);
  return Sb(new Uint8Array(n));
}
function Ab(e, t = "path") {
  if (!df(e)) throw new H("HMNG_UNSAFE_PATH", `Unsafe ${t}: "${e}".`);
}
function sc(e) {
  const t = [];
  for (const r of e.replace(/\\/g, "/").split("/"))
    if (!(!r || r === "."))
      if (r === "..") {
        if (!t.length) return "";
        t.pop();
      } else t.push(r);
  return t.join("/");
}
function pf(e, t) {
  if (t.startsWith("/")) return sc("app/" + t.replace(/^\/+/, ""));
  const r = e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "";
  return sc(r ? `${r}/${t}` : t);
}
function oc(e) {
  return String(e).replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
function xb(e, t) {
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
var bt = Uint8Array, ln = Uint16Array, Eb = Int32Array, vf = new bt([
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
]), mf = new bt([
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
]), Tb = new bt([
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
]), gf = function(e, t) {
  for (var r = new ln(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
  for (var i = new Eb(r[30]), n = 1; n < 30; ++n) for (var s = r[n]; s < r[n + 1]; ++s) i[s] = s - r[n] << 5 | n;
  return {
    b: r,
    r: i
  };
}, wf = gf(vf, 2), _f = wf.b, Ob = wf.r;
_f[28] = 258, Ob[258] = 28;
var bf = gf(mf, 0), Ib = bf.b, Jk = bf.r, Ho = new ln(32768);
for (var Oe = 0; Oe < 32768; ++Oe) {
  var mr = (Oe & 43690) >> 1 | (Oe & 21845) << 1;
  mr = (mr & 52428) >> 2 | (mr & 13107) << 2, mr = (mr & 61680) >> 4 | (mr & 3855) << 4, Ho[Oe] = ((mr & 65280) >> 8 | (mr & 255) << 8) >> 1;
}
var Kn = (function(e, t, r) {
  for (var n = e.length, i = 0, s = new ln(t); i < n; ++i) e[i] && ++s[e[i] - 1];
  var o = new ln(t);
  for (i = 1; i < t; ++i) o[i] = o[i - 1] + s[i - 1] << 1;
  var a;
  if (r) {
    a = new ln(1 << t);
    var l = 15 - t;
    for (i = 0; i < n; ++i) if (e[i])
      for (var c = i << 4 | e[i], u = t - e[i], f = o[e[i] - 1]++ << u, d = f | (1 << u) - 1; f <= d; ++f) a[Ho[f] >> l] = c;
  } else
    for (a = new ln(n), i = 0; i < n; ++i) e[i] && (a[i] = Ho[o[e[i] - 1]++] >> 15 - e[i]);
  return a;
}), vi = new bt(288);
for (var Oe = 0; Oe < 144; ++Oe) vi[Oe] = 8;
for (var Oe = 144; Oe < 256; ++Oe) vi[Oe] = 9;
for (var Oe = 256; Oe < 280; ++Oe) vi[Oe] = 7;
for (var Oe = 280; Oe < 288; ++Oe) vi[Oe] = 8;
var yf = new bt(32);
for (var Oe = 0; Oe < 32; ++Oe) yf[Oe] = 5;
var Pb = /* @__PURE__ */ Kn(vi, 9, 1), Mb = /* @__PURE__ */ Kn(yf, 5, 1), Xs = function(e) {
  for (var t = e[0], r = 1; r < e.length; ++r) e[r] > t && (t = e[r]);
  return t;
}, Ct = function(e, t, r) {
  var n = t / 8 | 0;
  return (e[n] | e[n + 1] << 8) >> (t & 7) & r;
}, Qs = function(e, t) {
  var r = t / 8 | 0;
  return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (t & 7);
}, Nb = function(e) {
  return (e + 7) / 8 | 0;
}, Na = function(e, t, r) {
  return (t == null || t < 0) && (t = 0), (r == null || r > e.length) && (r = e.length), new bt(e.subarray(t, r));
}, zb = [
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
], mt = function(e, t, r) {
  var n = new Error(t || zb[e]);
  if (n.code = e, Error.captureStackTrace && Error.captureStackTrace(n, mt), !r) throw n;
  return n;
}, $b = function(e, t, r, n) {
  var i = e.length, s = n ? n.length : 0, o = i * 8, a = !r, l = t.i, c = a || l != 2, u = t.f || 0, f = t.p || 0, d = t.b || 0, m = t.l, h = t.d, v = t.m, g = t.n;
  if (!i || u && !m) return a ? new bt(0) : r.subarray(0, t.b || 0);
  a && (r = new bt(i * 3));
  var w = function(ne) {
    var ee = r.length;
    if (ne > ee) {
      var he = new bt(Math.max(ee * 2, ne));
      he.set(r), r = he;
    }
  };
  do {
    if (!m) {
      u = Ct(e, f, 1);
      var b = Ct(e, f + 1, 3);
      if (f += 3, b)
        if (b == 1) m = Pb, h = Mb, v = 9, g = 5;
        else if (b == 2) {
          var x = Ct(e, f, 31) + 257, C = Ct(e, f + 10, 15) + 4, T = x + Ct(e, f + 5, 31) + 1;
          f += 14;
          for (var N = new bt(T), D = new bt(19), $ = 0; $ < C; ++$) D[Tb[$]] = Ct(e, f + $ * 3, 7);
          f += C * 3;
          for (var re = Xs(D), se = (1 << re) - 1, z = Kn(D, re, 1), $ = 0; $ < T; ) {
            var ce = z[Ct(e, f, se)];
            f += ce & 15;
            var _ = ce >> 4;
            if (_ < 16) N[$++] = _;
            else {
              var ie = 0, pe = 0;
              for (_ == 16 ? (pe = 3 + Ct(e, f, 3), f += 2, ie = N[$ - 1]) : _ == 17 ? (pe = 3 + Ct(e, f, 7), f += 3) : _ == 18 && (pe = 11 + Ct(e, f, 127), f += 7); pe--; ) N[$++] = ie;
            }
          }
          var Se = N.subarray(0, x), be = N.subarray(x);
          v = Xs(Se), g = Xs(be), m = Kn(Se, v, 1), h = Kn(be, g, 1);
        } else mt(1);
      else {
        var _ = Nb(f) + 4, S = e[_ - 4] | e[_ - 3] << 8, y = _ + S;
        if (y > i) {
          l && mt(0);
          break;
        }
        c && w(d + S), r.set(e.subarray(_, Math.min(y, _ + r.length - d)), d), t.b = d += S, t.p = f = y * 8, t.f = u;
        continue;
      }
      if (f > o) {
        l && mt(0);
        break;
      }
    }
    c && w(d + 131072);
    for (var X = (1 << v) - 1, le = (1 << g) - 1, E = f; ; E = f) {
      var ie = m[Qs(e, f) & X], U = ie >> 4;
      if (f += ie & 15, f > o) {
        l && mt(0);
        break;
      }
      if (ie || mt(2), U < 256) r[d++] = U;
      else if (U == 256) {
        E = f, m = null;
        break;
      } else {
        var te = U - 254;
        if (U > 264) {
          var $ = U - 257, J = vf[$];
          te = Ct(e, f, (1 << J) - 1) + _f[$], f += J;
        }
        var ge = h[Qs(e, f) & le], Ie = ge >> 4;
        ge || mt(3), f += ge & 15;
        var be = Ib[Ie];
        if (Ie > 3) {
          var J = mf[Ie];
          be += Qs(e, f) & (1 << J) - 1, f += J;
        }
        if (f > o) {
          l && mt(0);
          break;
        }
        c && w(d + 131072);
        var De = d + te;
        if (d < be) {
          var tt = s - be, B = Math.min(be, De);
          for (tt + d < 0 && mt(3); d < B; ++d) r[d] = n[tt + d];
        }
        for (; d < De; ++d) r[d] = r[d - be];
      }
    }
    t.l = m, t.p = E, t.b = d, t.f = u, m && (u = 1, t.m = v, t.d = h, t.n = g);
  } while (!u && (c || d < r.length));
  return d != r.length && a ? Na(r, 0, d) : r.subarray(0, d);
}, Cb = /* @__PURE__ */ new bt(0), Yt = function(e, t) {
  return e[t] | e[t + 1] << 8;
}, Tt = function(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, Xn = function(e, t) {
  return Tt(e, t) + Tt(e, t + 4) * 4294967296;
};
function Db(e, t) {
  return $b(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var jo = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), Lb = 0;
try {
  jo.decode(Cb, { stream: !0 }), Lb = 1;
} catch {
}
var Rb = function(e) {
  for (var t = "", r = 0; ; ) {
    var n = e[r++], i = (n > 127) + (n > 223) + (n > 239);
    if (r + i > e.length) return {
      s: t,
      r: Na(e, r - 1)
    };
    i ? i == 3 ? (n = ((n & 15) << 18 | (e[r++] & 63) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) - 65536, t += String.fromCharCode(55296 | n >> 10, 56320 | n & 1023)) : i & 1 ? t += String.fromCharCode((n & 31) << 6 | e[r++] & 63) : t += String.fromCharCode((n & 15) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) : t += String.fromCharCode(n);
  }
};
function ac(e, t) {
  if (t) {
    for (var r = "", n = 0; n < e.length; n += 16384) r += String.fromCharCode.apply(null, e.subarray(n, n + 16384));
    return r;
  } else {
    if (jo) return jo.decode(e);
    var i = Rb(e), s = i.s, r = i.r;
    return r.length && mt(8), s;
  }
}
var Hb = function(e, t) {
  return t + 30 + Yt(e, t + 26) + Yt(e, t + 28);
}, jb = function(e, t, r) {
  return t ? ac(e) : r ? r(e) : ac(e, !0);
}, Fb = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
}, Zb = function(e, t, r) {
  var n = Yt(e, t + 28), i = Yt(e, t + 30), s = jb(e.subarray(t + 46, t + 46 + n), Yt(e, t + 8) & 2048, r), o = t + 46 + n, a = Ub(e, o, i, Tt(e, t + 20), Tt(e, t + 24), Tt(e, t + 42)), l = a[0], c = a[1], u = a[2];
  return [
    Yt(e, t + 10),
    Fb(Tt(e, t + 12)),
    l,
    c,
    s,
    o + i + Yt(e, t + 32),
    Tt(e, t + 38),
    u
  ];
}, Ub = function(e, t, r, n, i, s) {
  var o = n == 4294967295, a = i == 4294967295, l = s == 4294967295, c = t + r;
  if (o + a + l) {
    for (; t + 4 < c; t += 4 + Yt(e, t + 2)) if (Yt(e, t) == 1) return [
      o ? Xn(e, t + 4 + 8 * a) : n,
      a ? Xn(e, t + 4) : i,
      l ? Xn(e, t + 4 + 8 * (a + o)) : s,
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
function Bb(e, t) {
  for (var r = /* @__PURE__ */ Object.create(null), n = e.length, i = n - 22; Tt(e, i) != 101010256; --i) (i < 0 || n - i > 65558) && mt(13);
  var s = Yt(e, i + 8), o = Tt(e, i + 16);
  if (Tt(e, i - 20) == 117853008) {
    var a = Xn(e, i - 12);
    Tt(e, a) == 101075792 && (s = Tt(e, a + 32), o = Xn(e, a + 48));
  }
  if (!s) return r;
  for (var l = t && t.filter, c = t && t.filenameDecoder, u = 0; u < s; ++u) {
    var f = Zb(e, o, c), d = f[0], m = f[1], h = f[2], v = f[3], g = f[4], w = f[5], b = f[6], _ = Hb(e, f[7]);
    o = w, (o > n || _ + h > n || d == 8 && v > h * 1032) && mt(13), (!l || l({
      name: g,
      compression: d,
      mtime: m,
      attrs: b,
      size: h,
      originalSize: v
    })) && (d ? d == 8 ? r[g] = Db(e.subarray(_, _ + h), { out: new bt(v) }) : mt(14, "unknown compression type " + d) : r[g] = Na(e, _, _ + h));
  }
  return r;
}
var za = {
  maxEntries: 4096,
  maxFileSize: 134217728,
  maxTotalSize: 402653184,
  maxRatio: 200,
  maxPackageSize: 536870912,
  maxManifestSize: 2097152
}, Wb = 101010256, Gb = 33639248, qb = 67324752;
function ct(e, t) {
  return e.getUint16(t, !0);
}
function gr(e, t) {
  return e.getUint32(t, !0);
}
function Vb(e, t = za) {
  if (!(e instanceof Uint8Array)) throw new H("HMNG_BAD_ZIP", "The package is not a byte buffer.");
  if (e.length < 22) throw new H("HMNG_BAD_ZIP", "The file is too small to be an HMNG package.");
  if (e.length > t.maxPackageSize) throw new H("HMNG_TOO_LARGE", `The package is ${(e.length / 1048576).toFixed(1)} MB; the limit is ${Math.round(t.maxPackageSize / 1048576)} MB.`);
  const r = new DataView(e.buffer, e.byteOffset, e.byteLength), n = Math.max(0, e.length - 65557);
  let i = -1;
  for (let w = e.length - 22; w >= n; w--) if (r.getUint32(w, !0) === Wb) {
    const b = ct(r, w + 20);
    if (w + 22 + b === e.length) {
      i = w;
      break;
    }
  }
  if (i < 0) throw new H("HMNG_BAD_ZIP", "The file is not a ZIP-compatible HMNG package.");
  const s = ct(r, i + 4), o = ct(r, i + 6), a = ct(r, i + 8), l = ct(r, i + 10), c = gr(r, i + 12), u = gr(r, i + 16);
  if (s !== 0 || o !== 0 || a !== l) throw new H("HMNG_BAD_ZIP", "Multi-disk archives are not supported.");
  if (l === 65535 || u === 4294967295 || c === 4294967295) throw new H("HMNG_BAD_ZIP", "ZIP64 archives are not supported. Rebuild the package without ZIP64.");
  if (l > t.maxEntries) throw new H("HMNG_TOO_LARGE", `The package has ${l} entries; the limit is ${t.maxEntries}.`);
  if (u + c > i) throw new H("HMNG_BAD_ZIP", "The ZIP central directory is outside the file.");
  const f = [], d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set();
  let h = u, v = 0;
  const g = new TextDecoder("utf-8", { fatal: !0 });
  for (let w = 0; w < l; w++) {
    if (h + 46 > e.length || gr(r, h) !== Gb) throw new H("HMNG_BAD_ZIP", "The ZIP central directory is damaged.");
    const b = ct(r, h + 8), _ = ct(r, h + 10), S = gr(r, h + 16), y = gr(r, h + 20), x = gr(r, h + 24), C = ct(r, h + 28), T = ct(r, h + 30), N = ct(r, h + 32), D = gr(r, h + 42);
    if (h + 46 + C + T + N > e.length) throw new H("HMNG_BAD_ZIP", "The ZIP central directory entry is truncated.");
    let $;
    try {
      $ = g.decode(e.subarray(h + 46, h + 46 + C));
    } catch {
      throw new H("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (b & 1) throw new H("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${$}".`);
    if (_ !== 0 && _ !== 8) throw new H("HMNG_UNSUPPORTED_METHOD", `Unsupported compression method ${_} for "${$}".`);
    if (y === 4294967295 || x === 4294967295 || D === 4294967295) throw new H("HMNG_BAD_ZIP", "ZIP64 entries are not supported.");
    if (Ab($, "archive entry path"), d.has($)) throw new H("HMNG_DUPLICATE_ENTRY", `Duplicate archive entry: "${$}".`);
    const re = $.toLowerCase();
    if (m.has(re)) throw new H("HMNG_DUPLICATE_ENTRY", `Archive entries differ only by case: "${$}".`);
    if (d.add($), m.add(re), x > t.maxFileSize) throw new H("HMNG_TOO_LARGE", `Entry "${$}" is too large (${x} bytes).`);
    if (y > e.length) throw new H("HMNG_BAD_ZIP", `Entry "${$}" has an invalid compressed size.`);
    if (_ !== 0 && x > 0) {
      const Se = x / Math.max(y, 1);
      if (Se > t.maxRatio) throw new H("HMNG_TOO_LARGE", `Entry "${$}" exceeds the maximum compression ratio (${Math.round(Se)}:1).`);
    }
    if (v += x, v > t.maxTotalSize) throw new H("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
    if (D + 30 > e.length || gr(r, D) !== qb) throw new H("HMNG_BAD_ZIP", `The local header for "${$}" is damaged.`);
    const se = ct(r, D + 6), z = ct(r, D + 8), ce = ct(r, D + 26), ie = ct(r, D + 28);
    if (se & 1) throw new H("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${$}".`);
    if (z !== _) throw new H("HMNG_BAD_ZIP", `Compression method mismatch for "${$}".`);
    if (D + 30 + ce + ie > e.length) throw new H("HMNG_BAD_ZIP", `The local header for "${$}" is truncated.`);
    let pe;
    try {
      pe = g.decode(e.subarray(D + 30, D + 30 + ce));
    } catch {
      throw new H("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (pe !== $) throw new H("HMNG_BAD_ZIP", `Local and central entry names differ for "${$}".`);
    if (D + 30 + ce + ie + y > e.length) throw new H("HMNG_BAD_ZIP", `Entry "${$}" data extends past the end of the file.`);
    f.push({
      name: $,
      flags: b,
      method: _,
      crc32: S,
      compressedSize: y,
      uncompressedSize: x,
      localHeaderOffset: D
    }), h += 46 + C + T + N;
  }
  return {
    entries: f,
    totalUncompressed: v
  };
}
function Jb(e, t, r = za) {
  let n;
  try {
    n = Bb(e);
  } catch (s) {
    throw new H("HMNG_BAD_ZIP", `The package could not be decompressed: ${s instanceof Error ? s.message : String(s)}`);
  }
  if (Object.keys(n).length !== t.entries.length) throw new H("HMNG_BAD_ZIP", "The archive entry count changed while reading.");
  let i = 0;
  for (const s of t.entries) {
    const o = n[s.name];
    if (!(o instanceof Uint8Array)) throw new H("HMNG_BAD_ZIP", `Entry "${s.name}" is missing after extraction.`);
    if (o.byteLength !== s.uncompressedSize) throw new H("HMNG_BAD_ZIP", `Entry "${s.name}" has an unexpected size.`);
    if (i += o.byteLength, i > r.maxTotalSize) throw new H("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
  }
  return n;
}
var Yb = /^(mimetype|hmng\.json|integrity\.json|index\/.*|META-INF\/.*|app\/.*)$/;
function ns(e) {
  if (Array.isArray(e)) return e.map(ns);
  if (e && typeof e == "object") {
    const t = {};
    for (const r of Object.keys(e).sort()) {
      const n = e[r];
      n !== void 0 && (t[r] = ns(n));
    }
    return t;
  }
  return e;
}
function Kb(e, t) {
  return JSON.stringify(ns(e)) === JSON.stringify(ns(t));
}
async function Jr(e, t = {}) {
  const r = {
    ...za,
    ...t.limits || {}
  }, n = Vb(e, r), i = n.entries.map((z) => z.name);
  if (i[0] !== "mimetype") throw new H("HMNG_BAD_MIMETYPE", 'The first archive entry must be "mimetype".');
  if (n.entries[0].method !== 0) throw new H("HMNG_BAD_MIMETYPE", 'The "mimetype" entry must be stored without compression.');
  for (const z of i) if (!Yb.test(z)) throw new H("HMNG_UNKNOWN_ENTRY", `Unknown top-level entry in package: "${z}".`);
  if (!i.includes("hmng.json")) throw new H("HMNG_MISSING_ENTRY", 'The package is missing "hmng.json".');
  if (!i.includes("index/modules.json")) throw new H("HMNG_MISSING_ENTRY", 'The package is missing "index/modules.json".');
  if (!i.includes("integrity.json")) throw new H("HMNG_MISSING_ENTRY", 'The package is missing "integrity.json".');
  const s = Jb(e, n, r), o = s.mimetype;
  if (Rt(o) !== "application/x-hummingos-package") throw new H("HMNG_BAD_MIMETYPE", 'The "mimetype" entry does not match the HMNG media type.');
  const a = s["hmng.json"];
  if (a.byteLength > r.maxManifestSize) throw new H("HMNG_TOO_LARGE", "The manifest is larger than the allowed limit.");
  let l;
  try {
    l = JSON.parse(Rt(a));
  } catch (z) {
    throw new H("HMNG_MANIFEST_INVALID", `"hmng.json" is not valid JSON: ${z instanceof Error ? z.message : String(z)}`);
  }
  if (!l || typeof l != "object" || Array.isArray(l)) throw new H("HMNG_MANIFEST_INVALID", "The manifest must be a JSON object.");
  const c = Number(l.formatVersion);
  if (Number.isFinite(c) && c > 1) throw new H("HMNG_UNSUPPORTED_VERSION", `Unsupported HMNG format version ${c}. This runtime supports version 1.`);
  const u = _b(l);
  if (!u.ok || !u.manifest) throw new H("HMNG_MANIFEST_INVALID", `The manifest is not valid: ${u.errors.join("; ")}`);
  const f = u.manifest;
  for (const z of Ci(f.entry)) if (!s[z]) throw new H("HMNG_MISSING_ENTRY", `The entry file is missing: "${z}".`);
  if (f.icon && !s[f.icon]) throw new H("HMNG_MISSING_ENTRY", `The icon file is missing: "${f.icon}".`);
  const d = s["index/modules.json"];
  let m;
  try {
    m = JSON.parse(Rt(d));
  } catch (z) {
    throw new H("HMNG_INDEX_INVALID", `"index/modules.json" is not valid JSON: ${z instanceof Error ? z.message : String(z)}`);
  }
  const h = gb.safeParse(m);
  if (!h.success) throw new H("HMNG_INDEX_INVALID", `The module index is not valid: ${h.error.issues.map((z) => z.message).join("; ")}`);
  const v = h.data;
  if (!Kb(v.entry, f.entry)) throw new H("HMNG_INDEX_INVALID", "The module index entry does not match the manifest entry.");
  const g = /* @__PURE__ */ new Set();
  for (const z of v.modules) {
    if (g.has(z.id)) throw new H("HMNG_INDEX_INVALID", `Duplicate module id in the index: "${z.id}".`);
    if (g.add(z.id), !s[z.path]) throw new H("HMNG_INDEX_INVALID", `Index module file is missing: "${z.path}".`);
  }
  for (const z of v.assets) if (!s[z.path]) throw new H("HMNG_INDEX_INVALID", `Index asset file is missing: "${z.path}".`);
  const w = new Set(Ci(v.entry));
  for (const z of Ci(f.entry)) if (!w.has(z)) throw new H("HMNG_INDEX_INVALID", `The index does not list the entry file "${z}".`);
  const b = new Set(v.packages);
  for (const z of Object.keys(f.imports || {})) if (!b.has(z)) throw new H("HMNG_INDEX_INVALID", `The index packages list must include "${z}".`);
  const _ = s["integrity.json"];
  let S;
  try {
    S = JSON.parse(Rt(_));
  } catch (z) {
    throw new H("HMNG_INTEGRITY", `"integrity.json" is not valid JSON: ${z instanceof Error ? z.message : String(z)}`);
  }
  const y = wb.safeParse(S);
  if (!y.success) throw new H("HMNG_INTEGRITY", "The integrity record is not valid.");
  const x = y.data, C = i.filter((z) => z !== "mimetype" && z !== "integrity.json" && !z.startsWith("META-INF/"));
  for (const z of C) {
    const ce = x.files[z];
    if (!ce) throw new H("HMNG_INTEGRITY", `No integrity record for "${z}".`);
    const ie = s[z];
    if (ce.size !== ie.byteLength) throw new H("HMNG_INTEGRITY", `Size mismatch for "${z}".`);
    if (await ic(ie) !== ce.sha256) throw new H("HMNG_INTEGRITY", `Checksum mismatch for "${z}". The package is corrupted or was changed.`);
  }
  for (const z of Object.keys(x.files)) if (!C.includes(z)) throw new H("HMNG_INTEGRITY", `The integrity record lists an unexpected file "${z}".`);
  const T = await ic(_), N = [];
  let D = !1, $ = null, re, se;
  if (f.signature) {
    D = !0;
    const z = f.signature.path || "META-INF/signature.json", ce = s[z];
    if (!ce) throw new H("HMNG_SIGNATURE_INVALID", `The signature file "${z}" is missing.`);
    let ie;
    try {
      ie = JSON.parse(Rt(ce));
    } catch {
      throw new H("HMNG_SIGNATURE_INVALID", "The signature file is not valid JSON.");
    }
    if (ie.algorithm !== "Ed25519") throw new H("HMNG_SIGNATURE_INVALID", `Unsupported signature algorithm "${String(ie.algorithm)}".`);
    if (!ie.publicKey || !ie.signature) throw new H("HMNG_SIGNATURE_INVALID", "The signature record is incomplete.");
    if (re = typeof ie.publisher == "string" ? ie.publisher : void 0, se = typeof ie.keyId == "string" ? ie.keyId : void 0, t.verifySignature !== !1) {
      const pe = globalThis.crypto?.subtle;
      let Se = null;
      try {
        if (!pe) throw new Error("WebCrypto is not available.");
        const be = rs(ie.publicKey), X = rs(ie.signature), le = await pe.importKey("raw", be, { name: "Ed25519" }, !1, ["verify"]);
        Se = await pe.verify("Ed25519", le, X, _);
      } catch (be) {
        const X = be instanceof Error ? be.message : String(be);
        if (/not supported|unsupported|NotSupported|unrecognized|invalid algorithm|unknown/i.test(X) || !pe)
          Se = null, N.push("Ed25519 signature verification is not supported by this browser. The package is signed but its publisher could not be verified here.");
        else throw new H("HMNG_SIGNATURE_INVALID", `The package signature is not valid: ${X}`);
      }
      if (Se === !1) throw new H("HMNG_SIGNATURE_INVALID", "The package signature is not valid.");
      $ = Se;
    }
  }
  return {
    manifest: f,
    files: s,
    moduleIndex: v,
    integrity: x,
    contentHash: T,
    signed: D,
    signatureValid: $,
    publisher: re,
    keyId: se,
    warnings: N
  };
}
var $a = [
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
    icon: "",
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
    icon: "",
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
    icon: "",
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
], kf = new Set($a.map((e) => e.id)), Xb = [
  "browser",
  "files",
  "console"
], Qb = [
  "browser",
  "files",
  "console",
  "settings"
], ey = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
];
function en(e) {
  return e && (e.icon || e.iconFallback) || "";
}
var ty = "hummingos.custom-apps.v1", lc = "legacyCustomAppsMigratedV1", Sf = 524288, ry = 4194304, ny = 64;
function cc(e) {
  return ey.includes(e) ? e : "Utilities";
}
function uc(e, t) {
  const r = t[e];
  if (!r || r.byteLength > Sf) return "";
  const n = ks(e);
  return /^image\//i.test(n) ? `data:${n};base64,${ci(r)}` : "";
}
function iy(e) {
  const t = {};
  let r = 0, n = 0;
  for (const [i, s] of Object.entries(e || {})) {
    if (typeof s != "string") continue;
    const o = String(i).replace(/\\/g, "/").replace(/^\.?\//, "");
    if (!(!o || o.includes("..") || o.startsWith("/") || /\0/.test(o)) && /\.(html?|css|js|mjs|json|txt|md|svg|png|jpe?g|webp|gif|ico|wasm)$/i.test(o)) {
      if (/\.(png|jpe?g|webp|gif|ico|wasm)$/i.test(o) && /^data:/i.test(s) ? r += Math.floor(s.length * 0.75) : r += s.length, ++n > ny) throw new Error("The app has too many files (maximum 64).");
      if (r > ry) throw new Error("The app files are larger than 4 MB. Use an HMNG package for larger apps.");
      t[o] = s;
    }
  }
  return t;
}
var sy = class {
  registry;
  storage;
  constructor(e, t) {
    this.registry = e, this.storage = t;
  }
  async inspectHmng(e) {
    const t = await Jr(e), r = t.manifest, n = this.registry.find(r.id) || null, i = new Set(n?.source === "installed" ? n.grantedPermissions || [] : []), s = n ? r.permissions.filter((o) => !i.has(o)) : [];
    return {
      manifest: r,
      declaredPermissions: r.permissions,
      icon: r.icon ? uc(r.icon, t.files) : "",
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
      category: cc(e.category),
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
    if (!(e instanceof Uint8Array)) throw new H("HMNG_BAD_REQUEST", "The package data is missing.");
    if (!this.storage) throw new H("HMNG_INSTALL_FAILED", "Application storage is not available.");
    const r = await Jr(e), n = r.manifest;
    if (kf.has(n.id)) throw new H("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const i = this.registry.find(n.id) || null;
    if (i && i.source === "builtin") throw new H("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const s = n.permissions, o = t.permissions ? s.filter((u) => t.permissions.includes(u)) : i?.grantedPermissions ? s.filter((u) => i.grantedPermissions.includes(u)) : s, a = n.icon ? uc(n.icon, r.files) : "", l = this.recordFromManifest(n, a, e.byteLength, o, i, r.signed && r.signatureValid === !0, r.publisher), c = {
      ...l,
      status: "installing"
    };
    i || await this.registry.saveInstalled(c);
    try {
      await this.storage.appWritePackage(n.id, e);
    } catch (u) {
      throw i || await this.registry.removeInstalled(n.id), new H("HMNG_INSTALL_FAILED", "The application package could not be saved: " + (u instanceof Error ? u.message : String(u)));
    }
    return await this.registry.saveInstalled(l), i && await this.storage.setSystemMetadata?.("appUpdated:" + n.id, Date.now()), l;
  }
  async installHtml(e, t = {}) {
    const r = String(e.name || "").trim().slice(0, 60);
    if (!r) throw new Error("Enter an app name first.");
    const n = iy(e.files || {});
    e.html && !n["index.html"] && (n["index.html"] = e.html);
    const i = e.entry && n[e.entry] ? e.entry : n["index.html"] ? "index.html" : Object.keys(n).find((d) => /\.html?$/i.test(d));
    if (!i || !n[i]) throw new Error("An HTML application needs an index.html file.");
    const s = e.id ? this.registry.find(e.id) : null, o = new Set(this.registry.getAll().map((d) => d.id)), a = e.id && /^(custom-[a-z0-9-]+|[a-z0-9][a-z0-9-]*(?:\.[a-z0-9][a-z0-9-]*)+)$/i.test(e.id) ? e.id : "custom-" + (r.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app");
    let l = a, c = 2;
    for (; !s && o.has(l); ) l = a + "-" + c++;
    const u = typeof e.icon == "string" && /^data:image\//i.test(e.icon) && e.icon.length < Sf ? e.icon : s?.icon || "", f = {
      id: l,
      name: r,
      description: String(e.description || "").trim().slice(0, 160) || "HTML application",
      icon: u,
      mark: r.charAt(0).toUpperCase() || "A",
      category: cc(e.category),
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
          const i = new Uint8Array(await n.arrayBuffer()), s = await Jr(i), o = (r.grantedPermissions || []).filter((l) => s.manifest.permissions.includes(l)), a = this.recordFromManifest(s.manifest, r.icon || "", i.byteLength, o, r, s.signed && s.signatureValid === !0, s.publisher);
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
    if (!this.storage?.storePut || await this.storage.getSystemMetadata?.(lc, !1) === !0) return 0;
    let e = 0;
    try {
      const t = localStorage.getItem(ty), r = t ? JSON.parse(t) : [];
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
    return await this.storage.setSystemMetadata?.(lc, !0), e;
  }
}, Ii = "apps";
function fc(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.id == "string" && typeof t.name == "string" && (t.runtime === "html" || t.runtime === "hmng");
}
var oy = class {
  storage;
  installed = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.installed = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(Ii);
      this.installed = e.filter(fc).filter((t) => t.status !== "installing").sort((t, r) => t.name.localeCompare(r.name));
    } catch (e) {
      console.warn("[HummingOS] Installed application registry could not be read", e);
    }
    return this.installed;
  }
  getInstalled() {
    return this.installed.slice();
  }
  getAll() {
    return [...$a, ...this.installed.filter((e) => !kf.has(e.id))];
  }
  find(e) {
    return this.getAll().find((t) => t.id === e);
  }
  async saveInstalled(e) {
    if (!this.storage?.storePut) throw new Error("Application storage is not available.");
    await this.storage.storePut(Ii, e);
    const t = this.installed.findIndex((r) => r.id === e.id);
    t >= 0 ? this.installed[t] = e : this.installed.push(e), this.installed.sort((r, n) => r.name.localeCompare(n.name));
  }
  async removeInstalled(e) {
    this.storage?.storeDelete && await this.storage.storeDelete(Ii, e), this.installed = this.installed.filter((t) => t.id !== e);
  }
  async listIncomplete() {
    if (!this.storage?.storeGetAll) return [];
    try {
      return (await this.storage.storeGetAll(Ii)).filter(fc).filter((e) => e.status === "installing");
    } catch {
      return [];
    }
  }
};
function ay(e) {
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
var Qn = [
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
], ly = {
  "blue-hour": "blue-abstract",
  "mountain-dusk": "cloudy-lake-mountains",
  pine: "foggy-forest",
  plum: "sunset",
  slate: "ocean-horizon"
}, cy = [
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
], uy = [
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
], fy = [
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
], dy = {
  settings: "Settings",
  files: "Files",
  calculator: "Calculator",
  about: "About",
  console: "Console"
};
function Af() {
  return {
    theme: "light",
    wallpaper: "hummingbird",
    reduceMotion: !1,
    browserOpenMode: "normal",
    browserAutoOpenMode: !1,
    taskbarAutoHide: !1,
    taskbarTransparency: 12,
    userName: "",
    lockOnOpen: !1,
    autoLockMinutes: 0,
    activeAccountId: null,
    desktopIcons: null
  };
}
function hy(e) {
  const t = Af();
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
function Ca(e) {
  return Qn.find((t) => t.id === e) || Qn.find((t) => t.id === ly[e]) || Qn[0];
}
function xf(e) {
  return `./assets/wallpapers/${Ca(e).file}`;
}
function Fr(e) {
  return e && typeof e == "object" && "message" in e ? String(e.message || "Unknown error") : String(e);
}
function dc(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
var py = class {
  storage;
  onExit;
  bootLog;
  mode;
  version;
  registry;
  installer;
  accountService;
  #t = /* @__PURE__ */ Y(!1);
  get ready() {
    return p(this.#t);
  }
  set ready(e) {
    P(this.#t, e, !0);
  }
  #r = /* @__PURE__ */ Y(Ne(Af()));
  get prefs() {
    return p(this.#r);
  }
  set prefs(e) {
    P(this.#r, e, !0);
  }
  #e = /* @__PURE__ */ Y(Ne($a.slice()));
  get apps() {
    return p(this.#e);
  }
  set apps(e) {
    P(this.#e, e, !0);
  }
  #o = /* @__PURE__ */ Y(Ne([]));
  get accounts() {
    return p(this.#o);
  }
  set accounts(e) {
    P(this.#o, e, !0);
  }
  #i = /* @__PURE__ */ Y(null);
  get activeAccountId() {
    return p(this.#i);
  }
  set activeAccountId(e) {
    P(this.#i, e, !0);
  }
  #s = /* @__PURE__ */ Y(Ne([]));
  get windows() {
    return p(this.#s);
  }
  set windows(e) {
    P(this.#s, e, !0);
  }
  #n = /* @__PURE__ */ Y(null);
  get focusedId() {
    return p(this.#n);
  }
  set focusedId(e) {
    P(this.#n, e, !0);
  }
  #a = /* @__PURE__ */ Y(Ne([]));
  get files() {
    return p(this.#a);
  }
  set files(e) {
    P(this.#a, e, !0);
  }
  #l = /* @__PURE__ */ Y(Ne({}));
  get iconPositions() {
    return p(this.#l);
  }
  set iconPositions(e) {
    P(this.#l, e, !0);
  }
  #d = /* @__PURE__ */ Y(!1);
  get launcherOpen() {
    return p(this.#d);
  }
  set launcherOpen(e) {
    P(this.#d, e, !0);
  }
  #u = /* @__PURE__ */ Y("Favorites");
  get launcherCategory() {
    return p(this.#u);
  }
  set launcherCategory(e) {
    P(this.#u, e, !0);
  }
  #g = /* @__PURE__ */ Y("");
  get launcherQuery() {
    return p(this.#g);
  }
  set launcherQuery(e) {
    P(this.#g, e, !0);
  }
  #f = /* @__PURE__ */ Y(!1);
  get quickOpen() {
    return p(this.#f);
  }
  set quickOpen(e) {
    P(this.#f, e, !0);
  }
  #v = /* @__PURE__ */ Y(Ne({
    open: !1,
    x: 0,
    y: 0
  }));
  get contextMenu() {
    return p(this.#v);
  }
  set contextMenu(e) {
    P(this.#v, e, !0);
  }
  #c = /* @__PURE__ */ Y(Ne({
    visible: !1,
    reason: "signin",
    ask: !1,
    error: "",
    busy: !1
  }));
  get lock() {
    return p(this.#c);
  }
  set lock(e) {
    P(this.#c, e, !0);
  }
  #w = /* @__PURE__ */ Y(null);
  get installPrompt() {
    return p(this.#w);
  }
  set installPrompt(e) {
    P(this.#w, e, !0);
  }
  #m = /* @__PURE__ */ Y(null);
  get confirmPrompt() {
    return p(this.#m);
  }
  set confirmPrompt(e) {
    P(this.#m, e, !0);
  }
  #h = /* @__PURE__ */ Y(Ne([]));
  get notifications() {
    return p(this.#h);
  }
  set notifications(e) {
    P(this.#h, e, !0);
  }
  #_ = /* @__PURE__ */ Y(Ne({
    message: "",
    visible: !1,
    tone: "info"
  }));
  get toast() {
    return p(this.#_);
  }
  set toast(e) {
    P(this.#_, e, !0);
  }
  #b = /* @__PURE__ */ Y(Ne({
    time: "",
    date: ""
  }));
  get clock() {
    return p(this.#b);
  }
  set clock(e) {
    P(this.#b, e, !0);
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
    }), this.bootLog = Array.isArray(e.bootLog) ? e.bootLog : [], this.mode = String(e.mode || "javascript"), this.version = String(e.version || "2.0.0"), this.registry = new oy(this.storage), this.installer = new sy(this.registry, this.storage), this.accountService = new Pp(this.storage);
    const t = hy(e.initialState?.prefs);
    this.prefs = t, this.activeAccountId = t.activeAccountId, this.iconPositions = t.desktopIcons ? { ...t.desktopIcons } : {}, this.files = Array.isArray(e.initialFiles) ? e.initialFiles.map((r) => ({ ...r })) : [], t.lockOnOpen && (this.lock = {
      visible: !0,
      reason: "startup",
      ask: !1,
      error: "",
      busy: !1
    }), this.updateClock(), this.initPromise = this.load();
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
      this.storage?.opfsAvailable === !1 && console.info("[HummingOS] OPFS is not available. Application packages use IndexedDB storage."), this.startAutoLock(), this.ready = !0;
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
    return Qb.map((e) => this.apps.find((t) => t.id === e)).filter((e) => !!e);
  }
  get desktopApps() {
    return Xb.map((e) => this.apps.find((t) => t.id === e)).filter((e) => !!e);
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
    this.persistPrefs();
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
    this.prefs.wallpaper = Ca(e).id, this.savePrefs();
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
  dismissNotification(e) {
    this.notifications = this.notifications.filter((t) => t.id !== e);
  }
  closePanels() {
    this.launcherOpen = !1, this.quickOpen = !1, this.contextMenu.open = !1;
  }
  toggleLauncher(e) {
    if (this.lock.visible) return;
    const t = typeof e == "boolean" ? e : !this.launcherOpen;
    t && !this.launcherOpen && (this.launcherCategory = "Favorites", this.launcherQuery = ""), this.launcherOpen = t, this.quickOpen = !1, this.contextMenu.open = !1;
  }
  toggleQuick(e) {
    this.lock.visible || (this.quickOpen = typeof e == "boolean" ? e : !this.quickOpen, this.launcherOpen = !1, this.contextMenu.open = !1);
  }
  openContextMenu(e, t) {
    this.closePanels(), this.contextMenu = {
      open: !0,
      x: e,
      y: t
    };
  }
  openApp(e) {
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
    const i = window.innerWidth, s = window.innerHeight, o = Math.max(300, i - 28), a = Math.max(220, s - 100), l = Math.min(n.window.width || 760, o), c = Math.min(n.window.height || 540, a), u = this.windows.length % 5 * 14, f = Math.max(44, Math.min(s - c - 65, (s - c - 44) / 2 + 34 + u)), d = {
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
    this.windows = [...this.windows, d], this.focusedId = d.id, this.ensureBuiltinStyles(n);
  }
  ensureBuiltinStyles(e) {
    if (e.runtime !== "builtin" || !e.component) return Promise.resolve();
    const t = dy[e.component];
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
    }, this.prefs.activeAccountId = this.activeAccountId, setTimeout(() => this.pushAppEvent("lock", { reason: e }), 0));
  }
  unlockDesktop() {
    this.lock = {
      visible: !1,
      reason: this.lock.reason,
      ask: !1,
      error: "",
      busy: !1
    }, this.lastActivity = Date.now(), setTimeout(() => this.pushAppEvent("unlock", {}), 0);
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
      this.lock.error = "Enter a user name, or choose Skip.";
      return;
    }
    this.lock.busy = !0;
    try {
      const r = await this.accountService.ensure(t);
      this.accounts = this.accountService.list(), this.activeAccountId = r.id, this.prefs.userName = r.name, this.prefs.activeAccountId = r.id, this.savePrefs(), this.finishSignIn(r);
    } catch (r) {
      this.lock.error = Fr(r);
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
    if (this.lock.error = "", t === "startup" || t === "lock") {
      this.unlockDesktop(), this.showToast(t === "lock" ? "Welcome back, " + e.name : "Signed in as " + e.name);
      return;
    }
    this.lock.ask = !0;
  }
  skipLock() {
    this.unlockDesktop();
  }
  finishSignInAsk(e) {
    this.prefs.lockOnOpen = !!e, this.savePrefs(), this.unlockDesktop(), this.showToast(this.prefs.lockOnOpen ? "Login screen will show when HummingOS opens" : "Login screen off when HummingOS opens");
  }
  async updateAvatar(e, t) {
    if (!this.accountService.get(e)) throw new Error("Sign in or create the account first.");
    const r = await zp(t);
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
    this.prefs.lockOnOpen = !!e, this.savePrefs(), this.showToast(this.prefs.lockOnOpen ? "Login screen will show when HummingOS opens" : "Login screen off when HummingOS opens");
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
    const e = /* @__PURE__ */ new Date();
    this.clock = {
      time: new Intl.DateTimeFormat(void 0, {
        hour: "numeric",
        minute: "2-digit"
      }).format(e),
      date: new Intl.DateTimeFormat(void 0, {
        weekday: "short",
        month: "short",
        day: "numeric"
      }).format(e)
    };
  }
  startClock() {
    this.updateClock(), !this.clockTimer && (this.clockTimer = setInterval(() => this.updateClock(), 15e3));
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
      return this.showToast("Could not import HTML app: " + Fr(r), "error"), null;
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
      const n = Fr(r);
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
        const r = Fr(t);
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
      this.showToast(Fr(r), "error");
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
        this.showToast(Fr(r), "error");
      }
  }
  async verifyPackage(e) {
    try {
      const t = await Jr(e);
      return {
        ok: !0,
        message: t.manifest.name + " " + t.manifest.version + " is a valid HMNG package."
      };
    } catch (t) {
      return {
        ok: !1,
        message: Fr(t)
      };
    }
  }
  createHostBridge(e, t, r) {
    return ay({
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
          if (o) return "data:text/javascript;charset=utf-8;base64," + dc(new TextEncoder().encode(o));
        } catch {
        }
        const i = await fetch(`./assets/platform/react.js?v=${encodeURIComponent(this.version)}`, { cache: "force-cache" });
        if (!i.ok) throw new Error("HTTP " + i.status);
        const s = await i.text();
        return "data:text/javascript;charset=utf-8;base64," + dc(new TextEncoder().encode(s));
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
}, Da = /* @__PURE__ */ new Map();
function vy(e, t) {
  Da.set(e, t);
}
function my(e) {
  Da.delete(e);
}
function eo(e) {
  return e ? Da.get(e) : void 0;
}
var gy = /* @__PURE__ */ W('<header class="os-topbar"><div class="os-top-left"><div class="os-brand"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/><span>HummingOS</span></div> <button class="os-top-button">Activities</button> <span class="os-top-separator"></span> <span class="os-workspace-label">Desktop</span></div> <div class="os-top-right"><button class="os-top-button os-status"><span>◖◗</span> <span>Browser mode</span></button> <button class="os-clock" aria-label="Quick settings and clock"><strong> </strong> <small> </small></button></div></header>');
function wy(e, t) {
  je(t, !0);
  var r = gy(), n = O(r), i = k(O(n), 2);
  yt(4), A(n);
  var s = k(n, 2), o = O(s), a = k(o, 2), l = O(a), c = G(l, !0), u = k(l, 2), f = G(u, !0);
  A(a), A(s), A(r), K(() => {
    Z(c, t.controller.clock.time), Z(f, t.controller.clock.date);
  }), R("click", i, () => t.controller.toggleLauncher()), R("click", o, () => t.controller.toggleQuick()), R("click", a, () => t.controller.toggleQuick()), j(e, r), Fe();
}
st(["click"]);
var _y = /* @__PURE__ */ W('<img alt="" draggable="false"/>');
function bn(e, t) {
  je(t, !0);
  const r = /* @__PURE__ */ Ae(() => en(t.app));
  var n = qr(), i = It(n), s = (o) => {
    var a = _y();
    K(() => ue(a, "src", p(r))), Xr("error", a, (l) => {
      l.currentTarget.hidden = !0;
    }), Gh(a), j(o, a);
  };
  de(i, (o) => {
    p(r) && o(s);
  }), j(e, n), Fe();
}
function La() {
  const e = document.querySelector("#os-workspace");
  return e ? {
    width: e.clientWidth,
    height: e.clientHeight
  } : {
    width: window.innerWidth,
    height: Math.max(200, window.innerHeight - 44)
  };
}
function is(e, t, r = 82, n = 88) {
  const i = La(), s = 4, o = Math.max(s, i.width - r - s), a = Math.max(s, i.height - n - s);
  return {
    x: Math.round(Math.max(s, Math.min(o, e))),
    y: Math.round(Math.max(s, Math.min(a, t)))
  };
}
function Ef(e, t) {
  const r = La(), n = 82, i = 88, s = Math.max(1, Math.floor((r.width - 36 + 12) / 94)), o = Math.max(1, Math.floor((r.height - 36 + 12) / 100)), a = {};
  return e.forEach((l, c) => {
    let u = 18, f = 18;
    t === "right" ? (u = r.width - 18 - n - Math.floor(c / o) * 94, f = 18 + c % o * 100) : t === "left" ? (u = 18 + Math.floor(c / o) * 94, f = 18 + c % o * 100) : (u = 18 + c % s * 94, f = 18 + Math.floor(c / s) * 100), a[l] = is(u, f, n, i);
  }), a;
}
function by(e, t) {
  if (!(t && e.every((n) => t[n] && Number.isFinite(Number(t[n].x)) && Number.isFinite(Number(t[n].y))))) return Ef(e, "left");
  const r = {};
  for (const n of e) r[n] = is(Number(t[n].x), Number(t[n].y));
  return r;
}
var yy = /* @__PURE__ */ W('<span class="os-app-icon"><!></span>'), ky = /* @__PURE__ */ W("<button><!> <small> </small></button>"), Sy = /* @__PURE__ */ W('<div class="os-desktop-icons"></div>');
function Ay(e, t) {
  je(t, !0);
  const r = /* @__PURE__ */ Ae(() => t.controller.desktopApps.map((w) => w.id));
  let n = /* @__PURE__ */ Y(null), i = /* @__PURE__ */ Y(Ne({})), s = /* @__PURE__ */ Y(null), o = null, a = null, l;
  function c(w, b) {
    return p(r).every((_) => w[_] && b[_] && w[_].x === b[_].x && w[_].y === b[_].y);
  }
  Ir(() => {
    const w = by(p(r), t.controller.iconPositions);
    c(w, p(i)) || P(i, w, !0);
  });
  function u(w) {
    P(i, w, !0), t.controller.saveIconPositions(w);
  }
  function f(w, b) {
    if (w.button !== 0) return;
    w.stopPropagation();
    const _ = p(i)[b] || {
      x: 18,
      y: 18
    };
    P(s, {
      id: b,
      pointerId: w.pointerId,
      startX: w.clientX,
      startY: w.clientY,
      originX: _.x,
      originY: _.y,
      moved: !1
    }, !0), P(n, b, !0);
    try {
      w.currentTarget.setPointerCapture(w.pointerId);
    } catch {
    }
  }
  function d(w) {
    if (!p(s) || w.pointerId !== p(s).pointerId) return;
    const b = w.clientX - p(s).startX, _ = w.clientY - p(s).startY;
    if (!p(s).moved && Math.hypot(b, _) < 5) return;
    p(s).moved || (P(s, {
      ...p(s),
      moved: !0
    }, !0), o = p(s).id), w.preventDefault();
    const S = is(p(s).originX + b, p(s).originY + _, 82, 88);
    P(i, {
      ...p(i),
      [p(s).id]: S
    }, !0);
  }
  function m(w) {
    if (!p(s) || w.pointerId !== p(s).pointerId) return;
    const b = p(s);
    P(s, null), P(n, null);
    try {
      w.currentTarget.releasePointerCapture(w.pointerId);
    } catch {
    }
    b.moved && (u({ ...p(i) }), a = setTimeout(() => {
      o = null;
    }, 500));
  }
  function h(w) {
    if (o === w) {
      o = null;
      return;
    }
    t.controller.openApp(w);
  }
  function v() {
    const w = {};
    for (const b of p(r)) {
      const _ = p(i)[b] || {
        x: 18,
        y: 18
      };
      w[b] = is(_.x, _.y, 82, 88);
    }
    c(w, p(i)) || u(w);
  }
  ir(() => {
    window.addEventListener("resize", v);
  }), xn(() => {
    window.removeEventListener("resize", v), a && clearTimeout(a);
  });
  var g = Sy();
  Qe(g, 21, () => t.controller.desktopApps, (w) => w.id, (w, b) => {
    const _ = /* @__PURE__ */ Ae(() => p(i)[p(b).id] || {
      x: 18,
      y: 18
    });
    var S = ky();
    let y;
    var x = O(S), C = ($) => {
      var re = yy(), se = O(re);
      bn(se, { get app() {
        return p(b);
      } }), A(re), K(() => ue(re, "data-app-icon", p(b).id)), j($, re);
    }, T = /* @__PURE__ */ Ae(() => en(p(b)));
    de(x, ($) => {
      p(T) && $(C);
    });
    var N = k(x, 2), D = G(N, !0);
    A(S), K(() => {
      y = Ye(S, 1, "os-desktop-icon", null, y, { dragging: p(n) === p(b).id }), ue(S, "data-desktop-app", p(b).id), An(S, `left:${p(_).x}px;top:${p(_).y}px`), ue(S, "aria-label", p(b).name), Z(D, p(b).name);
    }), R("pointerdown", S, ($) => f($, p(b).id)), R("pointermove", S, d), R("pointerup", S, m), Xr("pointercancel", S, m), Xr("dragstart", S, ($) => $.preventDefault()), R("dblclick", S, () => h(p(b).id)), j(w, S);
  }), A(g), We(g, (w) => l = w, () => l), j(e, g), Fe();
}
st([
  "pointerdown",
  "pointermove",
  "pointerup",
  "dblclick"
]);
var xy = /* @__PURE__ */ W('<iframe class="hummingweb-app-frame" title="HummingWeb Browser" loading="eager" allow="fullscreen; autoplay; clipboard-read; clipboard-write"></iframe>');
function Ey(e, t) {
  je(t, !0);
  let r;
  const n = "hummingweb-fixes-20261221-38";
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
  ir(() => {
    vy(t.win.id, s), window.addEventListener("message", o);
  }), xn(() => {
    my(t.win.id), window.removeEventListener("message", o);
    try {
      r && (r.src = "about:blank");
    } catch {
    }
  });
  var a = xy();
  ue(a, "src", `./assets/apps/HummingWeb/index.html?v=${n}`), We(a, (l) => r = l, () => r), j(e, a), Fe();
}
var Ty = /* @__PURE__ */ W('<button type="button"><span> </span> <small> </small></button>'), Oy = /* @__PURE__ */ W('<div class="file-row-head"><span>Name</span><span>Modified</span></div> <!>', 1), Iy = /* @__PURE__ */ W('<div class="files-empty"><span>▱</span><b>No files yet</b><small>Create a text file or import one from your device.</small></div>'), Py = /* @__PURE__ */ W("<span>▤</span> <p>Select a file to preview it.</p>", 1), My = /* @__PURE__ */ W("<span>◌</span> <p>Loading file from virtual storage…</p>", 1), Ny = /* @__PURE__ */ W("<span>⚠</span> <p>Could not read this file.</p> <small> </small>", 1), zy = /* @__PURE__ */ W('<div class="file-detail-top"><b> </b> <span><button type="button" data-file-download="">↓ Download</button> <button type="button" data-file-delete="">Delete</button></span></div> <textarea id="file-text" spellcheck="false"></textarea> <div class="file-detail-bottom"><small id="file-status"> </small> <button type="button" data-file-save="">Save</button></div>', 1), $y = /* @__PURE__ */ W('<div class="files-app"><div class="files-toolbar"><span>⌂　Home</span> <div class="files-toolbar-actions"><input class="files-search" type="search" placeholder="Search workspace" aria-label="Search workspace"/> <button type="button" data-file-new="">＋ New file</button> <button type="button" data-file-import="">Import</button> <input id="file-import" type="file" multiple="" accept=".txt,.md,.json,.html,.css,.js,.csv,.xml" hidden=""/></div></div> <div class="files-content"><aside><b>Places</b> <span>⌂　Home</span> <span>▤　Workspace</span> <small>Storage</small> <em> </em> <em>IndexedDB metadata + search</em></aside> <section class="files-list" id="files-list"><!></section> <section id="file-detail"><!></section></div> <div class="files-foot"><span> </span><span>OPFS · IndexedDB</span></div></div>');
function Cy(e, t) {
  je(t, !0);
  let r = /* @__PURE__ */ Y(null), n = /* @__PURE__ */ Y(null), i = /* @__PURE__ */ Y(""), s = /* @__PURE__ */ Y(!1), o = /* @__PURE__ */ Y(""), a = /* @__PURE__ */ Y(""), l = /* @__PURE__ */ Y(""), c, u = null;
  const f = /* @__PURE__ */ Ae(() => p(n) ?? t.controller.files), d = /* @__PURE__ */ Ae(() => t.controller.files.find((B) => B.id === p(r)) || null), m = /* @__PURE__ */ Ae(() => t.controller.storage?.opfsAvailable ? "OPFS file contents" : "IndexedDB file contents");
  async function h(B) {
    P(r, B, !0), P(i, ""), P(o, "");
    const ne = t.controller.files.find((ee) => ee.id === B);
    if (ne) {
      if (typeof ne.content == "string") {
        P(i, ne.content, !0);
        return;
      }
      P(s, !0);
      try {
        const ee = await t.controller.readWorkspaceContent(B);
        p(r) === B && P(i, ee, !0);
      } catch (ee) {
        p(r) === B && P(o, ee instanceof Error ? ee.message : String(ee), !0);
      } finally {
        p(r) === B && P(s, !1);
      }
    }
  }
  async function v() {
    try {
      const B = await t.controller.createWorkspaceFile("Untitled " + (t.controller.files.length + 1) + ".txt", "");
      P(n, null), P(l, ""), await h(B.id);
    } catch (B) {
      t.controller.showToast("Could not create the file: " + (B instanceof Error ? B.message : String(B)), "error");
    }
  }
  async function g(B) {
    const ne = B.currentTarget, ee = Array.from(ne.files || []);
    if (ee.length) {
      for (const he of ee) try {
        const xe = await t.controller.importWorkspaceFile(he);
        P(n, null), await h(xe.id);
      } catch (xe) {
        t.controller.showToast(xe instanceof Error ? xe.message : String(xe), "error");
      }
      ne.value = "";
    }
  }
  function w() {
    u && clearTimeout(u);
    const B = p(l);
    u = setTimeout(async () => {
      if (p(l) === B)
        try {
          const ne = await t.controller.searchWorkspace(B);
          P(n, B.trim() ? ne : null, !0);
        } catch {
          P(n, t.controller.files.filter((ne) => ne.name.toLowerCase().includes(B.toLowerCase())), !0);
        }
    }, 110);
  }
  async function b() {
    const B = p(d);
    if (B)
      try {
        await t.controller.saveWorkspaceFile({
          id: B.id,
          name: B.name,
          content: p(i),
          mime: B.mime || "text/plain"
        }), P(a, "Saved · " + (t.controller.storage?.opfsAvailable ? "OPFS" : "IndexedDB"));
      } catch (ne) {
        t.controller.showToast("Could not save the file: " + (ne instanceof Error ? ne.message : String(ne)), "error");
      }
  }
  async function _() {
    const B = p(d);
    if (B)
      try {
        await t.controller.deleteWorkspaceFile(B.id), P(r, null), P(n, null), P(a, "");
      } catch (ne) {
        t.controller.showToast("Could not delete the file: " + (ne instanceof Error ? ne.message : String(ne)), "error");
      }
  }
  async function S() {
    const B = p(d);
    if (B)
      try {
        const ne = typeof B.content == "string" ? B.content : p(i) || await t.controller.readWorkspaceContent(B.id), ee = B.mime || "text/plain";
        t.controller.downloadBlob(B.name, new Blob([ne], { type: ee }));
      } catch (ne) {
        t.controller.showToast("Could not download the file: " + (ne instanceof Error ? ne.message : String(ne)), "error");
      }
  }
  xn(() => {
    u && clearTimeout(u);
  });
  var y = $y(), x = O(y), C = k(O(x), 2), T = O(C);
  wt(T);
  var N = k(T, 2), D = k(N, 2), $ = k(D, 2);
  We($, (B) => c = B, () => c), A(C), A(x);
  var re = k(x, 2), se = O(re), z = k(O(se), 8), ce = G(z, !0);
  yt(2), A(se);
  var ie = k(se, 2), pe = O(ie), Se = (B) => {
    var ne = Oy(), ee = k(It(ne), 2);
    Qe(ee, 17, () => p(f), (he) => he.id, (he, xe) => {
      var rt = Ty();
      let Ze;
      var Me = O(rt), Ke = G(Me), I = k(Me, 2), q = G(I, !0);
      A(rt), K((ve) => {
        Ze = Ye(rt, 1, "file-row", null, Ze, { selected: p(xe).id === p(r) }), ue(rt, "data-file-select", p(xe).id), Z(Ke, `▤　${p(xe).name ?? ""}`), Z(q, ve);
      }, [() => new Date(p(xe).updated || Date.now()).toLocaleDateString()]), R("click", rt, () => h(p(xe).id)), j(he, rt);
    }), j(B, ne);
  }, be = (B) => {
    var ne = Iy();
    j(B, ne);
  };
  de(pe, (B) => {
    p(f).length ? B(Se) : B(be, -1);
  }), A(ie);
  var X = k(ie, 2);
  let le;
  var E = O(X), U = (B) => {
    var ne = Py();
    yt(2), j(B, ne);
  }, te = (B) => {
    var ne = My();
    yt(2), j(B, ne);
  }, J = (B) => {
    var ne = Ny(), ee = k(It(ne), 4), he = G(ee, !0);
    K(() => Z(he, p(o))), j(B, ne);
  }, ge = (B) => {
    var ne = zy(), ee = It(ne), he = O(ee), xe = G(he, !0), rt = k(he, 2), Ze = O(rt), Me = k(Ze, 2);
    A(rt), A(ee);
    var Ke = k(ee, 2);
    Oh(Ke);
    var I = k(Ke, 2), q = O(I), ve = G(q, !0), qe = k(q, 2);
    A(I), K(() => {
      Z(xe, p(d).name), Z(ve, p(a) || "Saved in " + (t.controller.storage?.opfsAvailable ? "OPFS" : "IndexedDB"));
    }), R("click", Ze, S), R("click", Me, _), vn(Ke, () => p(i), (dt) => P(i, dt)), R("click", qe, b), j(B, ne);
  };
  de(E, (B) => {
    p(d) ? p(s) ? B(te, 1) : p(o) ? B(J, 2) : B(ge, -1) : B(U);
  }), A(X), A(re);
  var Ie = k(re, 2), De = O(Ie), tt = G(De);
  yt(), A(Ie), A(y), K((B) => {
    Z(ce, p(m)), le = Ye(X, 1, "file-detail", null, le, { "has-file": B }), Z(tt, `${t.controller.files.length ?? ""} files`);
  }, [() => !!p(d)]), R("input", T, w), vn(T, () => p(l), (B) => P(l, B)), R("click", N, v), R("click", D, () => c?.click()), R("change", $, g), j(e, y), Fe();
}
st([
  "input",
  "click",
  "change"
]);
var Dy = /* @__PURE__ */ W('<button type="button"> </button>'), Ly = /* @__PURE__ */ W('<div class="calculator-app"><input class="calculator-display" id="calc-display" readonly=""/> <div class="calculator-keys"></div></div>');
function Ry(e, t) {
  je(t, !0);
  let r = /* @__PURE__ */ Y("");
  const n = /* @__PURE__ */ Ae(() => p(r) || "0");
  function i(d) {
    if (!/^[\d\s()+\-*/%.]+$/.test(d)) throw new Error("Invalid input");
    const m = d.match(/(?:\d+\.?\d*|\.\d+)|[()+\-*/%]/g);
    if (!m || m.join("") !== d.replace(/\s+/g, "")) throw new Error("Invalid input");
    const h = [], v = [], g = {
      "+": 1,
      "-": 1,
      "*": 2,
      "/": 2,
      "%": 2,
      neg: 3
    };
    let w = "start";
    const b = () => {
      const _ = v.pop();
      if (_ === "neg") {
        h.push(-h.pop());
        return;
      }
      const S = h.pop(), y = h.pop();
      if (y === void 0 || S === void 0) throw new Error("Incomplete expression");
      h.push(_ === "+" ? y + S : _ === "-" ? y - S : _ === "*" ? y * S : _ === "/" ? y / S : y % S);
    };
    for (const _ of m) if (/^\d/.test(_) || /^\.\d/.test(_))
      h.push(Number(_)), w = "value";
    else if (_ === "(")
      v.push(_), w = "open";
    else if (_ === ")") {
      for (; v.length && v.at(-1) !== "("; ) b();
      if (v.pop() !== "(") throw new Error("Mismatched parentheses");
      w = "value";
    } else {
      let S = _;
      if (S === "-" && [
        "start",
        "operator",
        "open"
      ].includes(w) && (S = "neg"), S !== "neg") for (; v.length && v.at(-1) !== "(" && (g[v.at(-1)] || 0) >= (g[S] || 0); ) b();
      v.push(S), w = "operator";
    }
    for (; v.length; ) {
      if (v.at(-1) === "(") throw new Error("Mismatched parentheses");
      b();
    }
    if (h.length !== 1 || !Number.isFinite(h[0])) throw new Error("Cannot calculate");
    return Number(h[0].toPrecision(11)).toString();
  }
  function s(d) {
    if (d === "C") P(r, "");
    else if (d === "⌫") P(r, p(r).slice(0, -1), !0);
    else if (d === "=") try {
      P(r, i(p(r)), !0);
    } catch {
      a();
    }
    else d === "±" ? P(r, p(r).startsWith("-") ? p(r).slice(1) : "-" + p(r), !0) : P(r, p(r) + ({
      "÷": "/",
      "×": "*",
      "−": "-"
    }[d] || d));
  }
  let o = /* @__PURE__ */ Y("");
  function a() {
    P(o, "Error"), P(r, ""), setTimeout(() => {
      P(o, "");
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
  var c = Ly(), u = O(c);
  wt(u);
  var f = k(u, 2);
  Qe(f, 21, () => l, (d) => d[0], (d, m) => {
    var h = Dy(), v = G(h, !0);
    K(() => {
      Ye(h, 1, fn(p(m)[1])), ue(h, "data-calc", p(m)[0]), Z(v, p(m)[0]);
    }), R("click", h, () => s(p(m)[0])), j(d, h);
  }), A(f), A(c), K(() => mu(u, p(o) || p(n))), j(e, c), Fe();
}
st(["click"]);
var Hy = `                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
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
                                                                      ..`, jy = "hummingos.terminal.fs.v1", nt = "/home/hummingbird", Fo = nt + "/Workspace", to = [
  "/",
  "/home",
  nt,
  Fo,
  nt + "/Downloads",
  nt + "/Documents",
  nt + "/Desktop",
  nt + "/Pictures",
  nt + "/Music",
  nt + "/Videos",
  "/tmp",
  "/etc",
  "/usr",
  "/usr/bin",
  "/var",
  "/apps"
], hc = [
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
], pc = 0;
function Fy() {
  return pc += 1, pc;
}
function Zy() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function vc(e, t) {
  return {
    id: Fy(),
    kind: e,
    text: t
  };
}
function Uy(e) {
  return "[" + String(e?.time || "") + "] " + String(e?.level || "INFO").toUpperCase() + " " + String(e?.message || "") + (e?.detail ? "  " + String(e.detail) : "");
}
var By = class {
  api;
  home = nt;
  workspace = Fo;
  baseDirs = to;
  commandNames = hc;
  startedAt = Date.now();
  vfs;
  environment;
  cwdPath = nt;
  previousCwd = nt;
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
      HOME: nt,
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
    return to.includes(e) || this.vfs.directories.includes(e);
  }
  saveVfs() {
    this.vfs.history = this.vfs.history.slice(-300), this.api.write(jy, {
      directories: this.vfs.directories,
      files: this.vfs.files,
      history: this.vfs.history
    });
  }
  resolvePath(e) {
    let t = String(e ?? "").trim() || this.cwdPath;
    t === "~" ? t = nt : t.startsWith("~/") && (t = nt + t.slice(1)), t = t.split("$HOME").join(nt).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
    for (const r of [...to, ...this.vfs.directories]) this.parentPath(r) === e && t.set(this.baseName(r) + "/", "directory");
    for (const r of Object.keys(this.vfs.files)) this.parentPath(r) === e && t.set(this.baseName(r), "file");
    if (e === "/home/hummingbird/Workspace") for (const r of this.api.getFiles()) t.set(r.name, "file");
    return [...t].sort((r, n) => r[1] === n[1] ? r[0].localeCompare(n[0]) : r[1] === "directory" ? -1 : 1).map((r) => r[0]);
  }
  tokenize(e) {
    return (e.match(/"[^"]*"|'[^']*'|>>|>|[^\s]+/g) || []).map((t) => {
      let r = t;
      return (r.startsWith('"') && r.endsWith('"') || r.startsWith("'") && r.endsWith("'")) && (r = r.slice(1, -1)), r.split("$HOME").join(nt).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
          id: Zy(),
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
        const d = this.directoryEntries(c);
        d.forEach((m, h) => {
          const v = h === d.length - 1, g = m.endsWith("/");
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
        for (const d of this.directoryEntries(f)) {
          const m = d.endsWith("/"), h = d.replace(/\/$/, ""), v = this.resolvePath(f === "/" ? "/" + h : f + "/" + h);
          (l === "*" || h.includes(l.replace(/\*/g, ""))) && c.push(v), m && u(v);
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
      for (let d = 1; d <= u; d++)
        f += String(d).padStart(2, " ") + " ", (c + d) % 7 === 0 && (f += `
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
    if (r === "which" || r === "whereis") return i.map((o) => hc.includes(o) ? "/usr/bin/" + o : o + ": not found").join(`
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
      const o = typeof navigator < "u" ? navigator : {}, a = String(o.userAgent || ""), l = /Edg\//.test(a) ? "Microsoft Edge" : /Firefox\//.test(a) ? "Firefox" : /Chrome\//.test(a) ? "Chromium" : /Safari\//.test(a) ? "Safari" : "Unknown browser", c = typeof screen < "u", u = ((c ? screen.width : void 0) || "unknown") + " × " + ((c ? screen.height : void 0) || "unknown") + " CSS px", f = o.hardwareConcurrency ? o.hardwareConcurrency + " logical threads" : "not exposed", d = o.deviceMemory ? o.deviceMemory + " GiB reported" : "not exposed", m = Math.max(0, Math.floor((Date.now() - this.startedAt) / 1e3)), h = m < 60 ? m + " seconds" : Math.floor(m / 60) + "m " + m % 60 + "s", v = [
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
        "Memory: " + d,
        "Desktop: HummingOS window manager",
        "Theme: " + this.api.getTheme(),
        "Storage: OPFS + IndexedDB",
        "Filesystem: Virtual shell + Workspace",
        "Workspace: " + Fo,
        "Applications: " + this.api.apps.length + " available",
        "Session: " + h,
        "Mode: JavaScript userspace"
      ], g = Hy.split(`
`);
      for (; g.length && !g[0].trim(); ) g.shift();
      for (let b = 0; b < g.length; b++) g[b] = g[b].replace(/\s+$/, "");
      const w = Math.max(...g.map((b) => b.length)) + 4;
      return Array.from({ length: Math.max(g.length, v.length) }, (b, _) => (g[_] || "").padEnd(w) + (v[_] || "")).join(`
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
      c && l.push(vc(o === "hummingfetch" || o === "neofetch" ? "hummingfetch" : "result", c));
    } catch (c) {
      return l.push(vc("error", c instanceof Error ? c.message : String(c))), {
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
function Wy(e) {
  return new By(e);
}
var Gy = /* @__PURE__ */ W('<p class="terminal-banner">HummingOS terminal</p>'), qy = /* @__PURE__ */ W('<p class="console-boot"> </p>'), Vy = /* @__PURE__ */ W('<div class="terminal-command-line"><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <span class="terminal-command-text"> </span></div>'), Jy = /* @__PURE__ */ W("<pre> </pre>"), Yy = /* @__PURE__ */ W('<div class="console-app" role="application" aria-label="Console"><div class="console-output" id="console-output" role="log" aria-label="Terminal scrollback"><!> <!> <!> <form><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <input id="console-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"/></form></div> <div class="terminal-context-menu" id="terminal-context-menu" role="menu" tabindex="-1"><button type="button" data-terminal-action="copy" role="menuitem">Copy selected text</button> <button type="button" data-terminal-action="paste" role="menuitem">Paste</button> <button type="button" data-terminal-action="select-all" role="menuitem">Select all</button> <div class="terminal-context-divider"></div> <button type="button" data-terminal-action="clear" role="menuitem">Clear scrollback</button> <button type="button" data-terminal-action="reset" role="menuitem">Reset terminal</button></div> <span aria-hidden="true"></span></div>');
function Ky(e, t) {
  je(t, !0);
  const r = Wy(t.api), n = rn(() => Array.isArray(t.api.bootLog) ? t.api.bootLog : []);
  let i = /* @__PURE__ */ Y(Ne([])), s = /* @__PURE__ */ Y(!0), o = /* @__PURE__ */ Y(!0), a = /* @__PURE__ */ Y(!1), l = /* @__PURE__ */ Y(""), c = /* @__PURE__ */ Y(Ne(r.promptPath())), u = /* @__PURE__ */ Y(!1), f = /* @__PURE__ */ Y(0), d = /* @__PURE__ */ Y(0), m = /* @__PURE__ */ Y(!1), h, v, g, w, b, _ = 0, S = !1;
  function y() {
    v && (v.scrollTop = v.scrollHeight);
  }
  function x() {
    P(u, !1);
  }
  function C(I, q) {
    !b || !h || (b.style.left = Math.max(0, Math.min(h.clientWidth - 9, I)) + "px", b.style.top = Math.max(0, Math.min(h.clientHeight - 18, q)) + "px", P(m, !0));
  }
  function T() {
    const I = g;
    if (!I?.isConnected || !h) return;
    const q = document.createElement("canvas").getContext("2d");
    if (!q) return;
    q.font = getComputedStyle(I).font;
    const ve = I.getBoundingClientRect(), qe = h.getBoundingClientRect(), dt = I.selectionStart ?? I.value.length, kt = I.value.slice(0, dt);
    C(ve.left - qe.left + q.measureText(kt).width - I.scrollLeft, ve.top - qe.top + 1);
  }
  function N() {
    const I = g;
    if (!I || I.disabled) return;
    I.focus({ preventScroll: !0 });
    const q = I.value.length;
    try {
      I.setSelectionRange(q, q);
    } catch {
    }
    requestAnimationFrame(() => {
      S || T();
    });
  }
  function D(I) {
    I.length && P(i, [...p(i), ...I], !0);
  }
  async function $(I) {
    if (I.preventDefault(), p(a) || S) return;
    x();
    const q = p(l).trim();
    if (!q) {
      P(l, ""), await Dt(), y(), N();
      return;
    }
    const ve = r.promptPath();
    P(a, !0);
    const qe = await r.submit(q);
    S || (qe.clear ? (P(i, [], !0), P(s, !!qe.showBanner, !0), P(o, !1)) : (_ += 1, D([{
      id: -_,
      kind: "command",
      text: q,
      promptPath: ve
    }, ...qe.entries])), P(c, r.promptPath(), !0), P(l, ""), P(a, !1), await Dt(), y(), N());
  }
  async function re(I) {
    if (I.key === "ArrowUp") {
      const q = r.historyUp();
      if (q !== null) {
        I.preventDefault(), P(l, q, !0), await Dt();
        const ve = p(l).length;
        try {
          g.setSelectionRange(ve, ve);
        } catch {
        }
        requestAnimationFrame(() => T());
      }
    } else if (I.key === "ArrowDown") {
      const q = r.historyDown();
      if (q !== null) {
        I.preventDefault(), P(l, q, !0), await Dt();
        const ve = p(l).length;
        try {
          g.setSelectionRange(ve, ve);
        } catch {
        }
        requestAnimationFrame(() => T());
      }
    } else if (I.key === "Tab") {
      I.preventDefault();
      const q = g?.selectionStart ?? p(l).length, ve = r.complete(p(l), q);
      ve.printed && D([{
        id: -++_,
        kind: "muted",
        text: ve.printed
      }]), P(l, ve.value, !0), await Dt();
      try {
        g.setSelectionRange(ve.cursor, ve.cursor);
      } catch {
      }
      y(), T();
    } else (I.ctrlKey || I.metaKey) && I.key.toLowerCase() === "l" ? (I.preventDefault(), P(i, [], !0), P(s, !1), P(o, !1), await Dt(), y(), N()) : I.key === "Escape" && x();
  }
  function se(I) {
    I.key === "Escape" && x();
  }
  async function z(I) {
    if (w?.contains(I.target)) return;
    const q = g;
    if (!(!q || q.disabled)) {
      if (I.target === q) {
        requestAnimationFrame(() => T());
        return;
      }
      window.getSelection()?.toString() || N();
    }
  }
  function ce(I) {
    p(u) && w && !w.contains(I.target) && x();
  }
  function ie() {
    T();
  }
  function pe(I) {
    I.target === g && T();
  }
  function Se(I) {
    I.target === g && T();
  }
  function be(I) {
    if (I.preventDefault(), !h) return;
    const q = h.getBoundingClientRect();
    P(f, Math.max(4, Math.min(q.width - 196, I.clientX - q.left)), !0), P(d, Math.max(4, Math.min(q.height - 214, I.clientY - q.top)), !0), P(u, !0);
  }
  async function X() {
    let I = window.getSelection()?.toString() || "";
    const q = g;
    if (!I && q && q.selectionStart !== q.selectionEnd && (I = q.value.slice(q.selectionStart ?? 0, q.selectionEnd ?? 0)), !I) {
      t.api.showToast("Select terminal text to copy.");
      return;
    }
    try {
      await navigator.clipboard.writeText(I), t.api.showToast("Copied selected text.");
    } catch {
      const ve = document.createElement("textarea");
      ve.value = I, document.body.append(ve), ve.select();
      try {
        document.execCommand("copy"), t.api.showToast("Copied selected text.");
      } catch {
        t.api.showToast("Clipboard access was blocked.");
      }
      ve.remove();
    }
  }
  async function le() {
    const I = g;
    if (I)
      try {
        const q = await navigator.clipboard.readText();
        I.focus();
        const ve = I.selectionStart ?? I.value.length, qe = I.selectionEnd ?? I.value.length;
        I.setRangeText(q, ve, qe, "end"), P(l, I.value, !0), requestAnimationFrame(() => T());
      } catch {
        t.api.showToast("Clipboard access was blocked. Use Ctrl+V in the prompt.");
      }
  }
  function E() {
    if (!v) return;
    const I = document.createRange();
    I.selectNodeContents(v);
    const q = window.getSelection();
    q && (q.removeAllRanges(), q.addRange(I));
  }
  async function U(I) {
    x(), I === "copy" ? await X() : I === "paste" ? await le() : I === "select-all" ? E() : I === "clear" ? (P(i, [], !0), P(s, !1), P(o, !1)) : I === "reset" && (P(i, [], !0), P(o, !1), P(s, !0), await Dt(), y(), N()), (I === "copy" || I === "paste" || I === "select-all") && (await Dt(), T());
  }
  function te(I) {
    const q = I.target.closest("[data-terminal-action]");
    q?.dataset.terminalAction && U(q.dataset.terminalAction);
  }
  ir(() => {
    const I = () => {
      g === document.activeElement && T();
    };
    return window.addEventListener("resize", I), y(), N(), () => {
      S = !0, window.removeEventListener("resize", I);
    };
  });
  var J = Yy(), ge = O(J), Ie = O(ge), De = (I) => {
    var q = Gy();
    j(I, q);
  };
  de(Ie, (I) => {
    p(s) && I(De);
  });
  var tt = k(Ie, 2), B = (I) => {
    var q = qr(), ve = It(q);
    Qe(ve, 17, () => n, lp, (qe, dt) => {
      var kt = qy(), ht = G(kt, !0);
      K((Ve) => Z(ht, Ve), [() => Uy(p(dt))]), j(qe, kt);
    }), j(I, q);
  };
  de(tt, (I) => {
    p(o) && I(B);
  });
  var ne = k(tt, 2);
  Qe(ne, 17, () => p(i), (I) => I.id, (I, q) => {
    var ve = qr(), qe = It(ve), dt = (ht) => {
      var Ve = Vy(), pt = O(Ve), nn = k(O(pt), 2), On = G(nn, !0);
      yt(), A(pt);
      var In = k(pt, 2), Pn = G(In, !0);
      A(Ve), K(() => {
        Z(On, p(q).promptPath), Z(Pn, p(q).text);
      }), j(ht, Ve);
    }, kt = (ht) => {
      var Ve = Jy(), pt = G(Ve, !0);
      K(() => {
        Ye(Ve, 1, "terminal-result" + (p(q).kind === "error" ? " terminal-error" : p(q).kind === "muted" ? " terminal-muted" : p(q).kind === "hummingfetch" ? " hummingfetch-output" : "")), Z(pt, p(q).text);
      }), j(ht, Ve);
    };
    de(qe, (ht) => {
      p(q).kind === "command" ? ht(dt) : ht(kt, -1);
    }), j(I, ve);
  });
  var ee = k(ne, 2), he = O(ee), xe = k(O(he), 2), rt = G(xe, !0);
  yt(), A(he);
  var Ze = k(he, 2);
  wt(Ze), We(Ze, (I) => g = I, () => g), A(ee), A(ge), We(ge, (I) => v = I, () => v);
  var Me = k(ge, 2);
  We(Me, (I) => w = I, () => w);
  var Ke = k(Me, 2);
  We(Ke, (I) => b = I, () => b), A(J), We(J, (I) => h = I, () => h), K(() => {
    Ye(ee, 1, fn(p(a) ? "console-form terminal-submitted-line" : "console-form")), Z(rt, p(c)), Ze.disabled = p(a), Ye(Ze, 1, fn(p(a) ? "terminal-submitted-input" : void 0)), ue(Me, "hidden", !p(u)), An(Me, `left:${p(f) ?? ""}px;top:${p(d) ?? ""}px`), Ye(Ke, 1, fn(p(m) ? "terminal-floating-cursor is-visible" : "terminal-floating-cursor"));
  }), R("contextmenu", J, be), R("click", J, z), R("pointerdown", J, ce), R("keydown", J, se), R("input", J, ie), R("keyup", J, pe), R("focusin", J, Se), Xr("submit", ee, $), R("keydown", Ze, re), vn(Ze, () => p(l), (I) => P(l, I)), R("click", Me, te), R("keydown", Me, se), j(e, J), Fe();
}
st([
  "contextmenu",
  "click",
  "pointerdown",
  "keydown",
  "input",
  "keyup",
  "focusin"
]);
var ro = /* @__PURE__ */ new Map(), Xy = /* @__PURE__ */ W('<img alt=""/>'), Qy = /* @__PURE__ */ W('<button type="button" class="settings-picture-button">Remove picture</button>'), e0 = /* @__PURE__ */ W('<small class="settings-inline-note">Sign in first to save a profile picture for this account.</small>'), t0 = /* @__PURE__ */ W('<p class="settings-avatar-error" role="alert"> </p>'), r0 = /* @__PURE__ */ W("<option> </option>"), n0 = /* @__PURE__ */ W('<button type="button"><i></i> </button>'), i0 = /* @__PURE__ */ W('<button type="button"><img class="wall-swatch" alt="" loading="lazy" decoding="async"/> <b> </b></button>'), s0 = /* @__PURE__ */ W('<div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small> <button type="button" class="settings-link">Refresh</button></div>'), o0 = /* @__PURE__ */ W('<span class="settings-app-icon"><!></span>'), a0 = /* @__PURE__ */ W('<label><input type="checkbox"/> <span> </span></label>'), l0 = /* @__PURE__ */ W('<div class="settings-app-perms"></div>'), c0 = /* @__PURE__ */ W('<p class="settings-app-noperms">No special permissions requested.</p>'), u0 = /* @__PURE__ */ W('<div class="settings-app-card"><div class="settings-app-head"><!> <div class="settings-app-title"><b> </b> <small> </small></div></div> <p> </p> <!> <div class="settings-app-actions"><button type="button">Open</button> <button type="button" class="settings-uninstall">Uninstall</button></div></div>'), f0 = /* @__PURE__ */ W('<div class="settings-apps"></div>'), d0 = /* @__PURE__ */ W('<p class="settings-apps-empty">No user-installed applications yet. Install a .hmng file or build one in App Studio.</p>'), h0 = /* @__PURE__ */ W('<div class="settings-app"><aside class="settings-sidebar"><b>Settings</b><span class="active">▧　Appearance</span><span>▦　Desktop</span><span>ⓘ　About</span></aside> <div class="settings-page"><section class="settings-account"><h2>Account</h2> <div class="settings-account-row"><span class="settings-account-avatar" aria-hidden="true"><!></span> <div class="settings-account-info"><b> </b> <small> </small></div> <button type="button" class="settings-signin" data-action="signin"> </button></div> <div class="settings-picture-actions"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden=""/> <button type="button" class="settings-picture-button"> </button> <!> <!></div> <!> <label class="setting-check"><span><b>Login screen when HummingOS opens</b><small>Show the sign-in screen each time you open the HummingOS website.</small></span> <input id="lock-on-open" type="checkbox"/></label> <label class="setting-check settings-select-row"><span><b>Automatic locking</b><small>Lock the desktop to the login screen after this time without activity. Choose Off to disable automatic locking.</small></span> <select id="auto-lock-minutes"></select></label> <p>Signing in is optional. This account stays in this browser. HummingOS does not check the password. Logging out locks the desktop to the login screen and keeps your account, settings and files.</p></section> <section><h2>Appearance</h2> <p>Choose the interface palette.</p> <div class="theme-grid"></div></section> <section><h2>Desktop background</h2> <p>Choose a wallpaper, then apply it to the desktop.</p> <div class="wall-grid"></div> <div class="wall-apply-row"><span> </span> <button type="button" data-wall-apply="">Apply</button></div></section> <section><h2>Home taskbar</h2> <label class="setting-check"><span><b>Automatically hide Home taskbar</b><small>Move the pointer to the bottom edge to reveal it.</small></span> <input id="taskbar-autohide" type="checkbox"/></label> <label class="setting-range"><span><b>Taskbar transparency</b><small>Increase the percentage to make the panel more transparent.</small></span> <input id="taskbar-transparency" type="range" min="0" max="80" step="1"/> <output id="taskbar-transparency-value"> </output></label></section> <section><h2>Browser opening</h2> <label class="field"><b>Open Browser in</b> <select id="browser-open-mode"><option>Normal page</option><option>about:blank</option><option>blob:</option></select></label> <label class="setting-check"><span><b>Automatically use this opening mode</b><small>Apply the selected wrapper every time Browser opens.</small></span> <input id="browser-auto-open" type="checkbox"/></label> <p>about:blank and blob: use a wrapper page for the browser engine. This may keep the wrapper URL out of a normal address-bar history entry, but it does not hide network requests or records kept by websites or network services. Changes apply the next time Browser opens.</p></section> <section><h2>Applications</h2> <p>Install self-contained <b>.hmng</b> executables or standalone HTML apps. Installed apps appear in the launcher and keep their own storage and permissions.</p> <div class="settings-app-actions"><input type="file" accept=".hmng,application/x-hummingos-package" hidden=""/> <input type="file" accept=".html,.htm,text/html" hidden=""/> <button type="button" class="settings-startup">Install .hmng package</button> <button type="button" class="settings-startup">Import HTML app</button></div> <!> <!></section> <section><h2>Accessibility</h2> <label class="setting-check"><span><b>Reduce motion</b><small>Shorten transitions and animations.</small></span> <input id="reduce-motion" type="checkbox"/></label></section> <section><h2>About this desktop</h2> <p>JavaScript mode uses OPFS for workspace files and downloaded HummingOS assets. IndexedDB stores system metadata, search indexes, app state, installed applications, accounts and cache entries. The configured website proxy provides the browser engine.</p> <div class="settings-action-row"><button type="button" data-action="logout" class="settings-startup settings-logout" title="Lock HummingOS and return to the login screen">Log out / Lock screen</button> <button type="button" data-action="startup" class="settings-startup">Return to startup</button></div></section></div></div>');
function p0(e, t) {
  je(t, !0);
  let r = pi(t, "controller", 7), n = /* @__PURE__ */ Y(null);
  const i = /* @__PURE__ */ Ae(() => p(n) ?? r().prefs.wallpaper);
  let s = /* @__PURE__ */ Y(Ne({})), o, a, l, c = /* @__PURE__ */ Y(""), u = /* @__PURE__ */ Y(!1), f = /* @__PURE__ */ Y(null), d = /* @__PURE__ */ Y(!1);
  const m = /* @__PURE__ */ Ae(() => r().activeAccount), h = /* @__PURE__ */ Ae(() => r().apps.filter((L) => L.source !== "builtin")), v = /* @__PURE__ */ Ae(() => !p(f)?.quota || !p(f)?.usage ? 0 : Math.min(100, Math.round(p(f).usage / p(f).quota * 1e3) / 10));
  function g(L) {
    const V = Number(L) || 0;
    return V < 1024 ? V + " B" : V < 1048576 ? (V / 1024).toFixed(1) + " KB" : V < 1073741824 ? (V / 1048576).toFixed(1) + " MB" : (V / 1073741824).toFixed(2) + " GB";
  }
  async function w(L, V) {
    if (p(s)[L]) return;
    const ae = ro.get(L);
    if (ae) {
      P(s, {
        ...p(s),
        [L]: ae
      }, !0);
      return;
    }
    const oe = xf(L);
    try {
      if (typeof createImageBitmap == "function") {
        const Ue = await fetch(`./assets/wallpapers/${V}`, { cache: "force-cache" });
        if (!Ue.ok) throw new Error("HTTP " + Ue.status);
        const Nt = await Ue.blob(), Wt = await createImageBitmap(Nt, {
          resizeWidth: 360,
          resizeHeight: 204,
          resizeQuality: "low"
        }), zt = document.createElement("canvas");
        zt.width = Wt.width, zt.height = Wt.height;
        const gi = zt.getContext("2d", { alpha: !1 });
        if (gi) {
          gi.drawImage(Wt, 0, 0, zt.width, zt.height), Wt.close?.();
          let Hr = await new Promise((sr) => zt.toBlob(sr, "image/webp", 0.58));
          if (Hr || (Hr = await new Promise((sr) => zt.toBlob(sr, "image/jpeg", 0.58))), Hr) {
            const sr = URL.createObjectURL(Hr);
            ro.set(L, sr), P(s, {
              ...p(s),
              [L]: sr
            }, !0);
            return;
          }
        }
        Wt.close?.();
      }
      ro.set(L, oe), P(s, {
        ...p(s),
        [L]: oe
      }, !0);
    } catch {
      P(s, {
        ...p(s),
        [L]: oe
      }, !0);
    }
  }
  async function b() {
    try {
      P(f, await r().storage?.storageEstimate?.() || null, !0);
    } catch {
      P(f, null);
    }
  }
  ir(() => {
    let L = !1;
    return (async () => {
      for (const V of Qn) {
        if (L) return;
        await w(V.id, V.file);
      }
    })(), b(), () => {
      L = !0;
    };
  });
  function _() {
    r().setWallpaper(p(i)), r().showToast("Desktop background applied");
  }
  async function S(L) {
    const V = L.currentTarget, ae = V.files?.[0];
    if (V.value = "", !(!ae || !p(m))) {
      P(c, ""), P(u, !0);
      try {
        await r().updateAvatar(p(m).id, ae);
      } catch (oe) {
        P(c, oe instanceof Error ? oe.message : String(oe), !0);
      } finally {
        P(u, !1);
      }
    }
  }
  async function y() {
    if (p(m)) {
      P(c, "");
      try {
        await r().removeAvatar(p(m).id);
      } catch (L) {
        P(c, L instanceof Error ? L.message : String(L), !0);
      }
    }
  }
  async function x(L) {
    const V = L.currentTarget, ae = V.files?.[0];
    if (V.value = "", !!ae) {
      P(d, !0);
      try {
        const oe = new Uint8Array(await ae.arrayBuffer());
        await r().promptInstallHmng(oe, ae.name);
      } catch (oe) {
        r().showToast(oe instanceof Error ? oe.message : String(oe), "error");
      } finally {
        P(d, !1);
      }
    }
  }
  async function C(L) {
    const V = L.currentTarget, ae = V.files?.[0];
    if (V.value = "", !!ae)
      try {
        if (ae.size > 4194304) throw new Error("HTML apps up to 4 MB can be imported here. Use an HMNG package for larger apps.");
        const oe = await ae.text();
        await r().installHtmlText(oe, ae.name);
      } catch (oe) {
        r().showToast(oe instanceof Error ? oe.message : String(oe), "error");
      }
  }
  function T(L, V) {
    const ae = L.grantedPermissions || [], oe = ae.includes(V) ? ae.filter((Ue) => Ue !== V) : [...ae, V];
    r().setAppPermissions(L.id, oe);
  }
  function N(L) {
    return L.runtime === "hmng" ? "HMNG executable" : "HTML application";
  }
  function D(L) {
    r().prefs.taskbarTransparency = Math.max(0, Math.min(80, Number(L) || 0));
  }
  var $ = h0(), re = k(O($), 2), se = O(re), z = k(O(se), 2), ce = O(z), ie = O(ce), pe = (L) => {
    var V = Xy();
    K(() => ue(V, "src", r().avatar)), j(L, V);
  }, Se = (L) => {
    var V = on();
    K((ae) => Z(V, ae), [() => jn(r().displayName)]), j(L, V);
  };
  de(ie, (L) => {
    r().avatar ? L(pe) : L(Se, -1);
  }), A(ce);
  var be = k(ce, 2), X = O(be), le = G(X, !0), E = k(X, 2), U = G(E, !0);
  A(be);
  var te = k(be, 2), J = G(te, !0);
  A(z);
  var ge = k(z, 2), Ie = O(ge);
  We(Ie, (L) => o = L, () => o);
  var De = k(Ie, 2), tt = G(De, !0), B = k(De, 2), ne = (L) => {
    var V = Qy();
    K(() => V.disabled = p(u)), R("click", V, y), j(L, V);
  };
  de(B, (L) => {
    p(m)?.avatar && L(ne);
  });
  var ee = k(B, 2), he = (L) => {
    var V = e0();
    j(L, V);
  };
  de(ee, (L) => {
    p(m) || L(he);
  }), A(ge);
  var xe = k(ge, 2), rt = (L) => {
    var V = t0(), ae = G(V, !0);
    K(() => Z(ae, p(c))), j(L, V);
  };
  de(xe, (L) => {
    p(c) && L(rt);
  });
  var Ze = k(xe, 2), Me = k(O(Ze), 2);
  wt(Me), A(Ze);
  var Ke = k(Ze, 2), I = k(O(Ke), 2);
  Qe(I, 21, () => fy, (L) => L.value, (L, V) => {
    var ae = r0(), oe = G(ae, !0), Ue = {};
    K((Nt) => {
      Z(oe, p(V).label), Ue !== (Ue = Nt) && (ae.value = (ae.__value = Ue) ?? "");
    }, [() => String(p(V).value)]), j(L, ae);
  }), A(I);
  var q;
  bl(I), A(Ke), yt(2), A(se);
  var ve = k(se, 2), qe = k(O(ve), 4);
  Qe(qe, 21, () => cy, (L) => L.id, (L, V) => {
    var ae = n0(), oe = O(ae), Ue = k(oe, 1, !0);
    A(ae), K(() => {
      Ye(ae, 1, fn(r().prefs.theme === p(V).id ? "selected" : "")), ue(ae, "data-theme-choice", p(V).id), Ye(oe, 1, `swatch ${p(V).id ?? ""}`), Z(Ue, p(V).label);
    }), R("click", ae, () => r().setTheme(p(V).id)), j(L, ae);
  }), A(qe), A(ve);
  var dt = k(ve, 2), kt = k(O(dt), 4);
  Qe(kt, 21, () => Qn, (L) => L.id, (L, V) => {
    var ae = i0(), oe = O(ae), Ue = k(oe, 2), Nt = G(Ue, !0);
    A(ae), K(() => {
      Ye(ae, 1, fn(p(i) === p(V).id ? "selected" : "")), ue(ae, "data-wall-choice", p(V).id), ue(oe, "src", p(s)[p(V).id] || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="), ue(oe, "data-wallpaper-preview", p(V).id), Z(Nt, p(V).label);
    }), R("click", ae, () => {
      P(n, p(V).id, !0);
    }), j(L, ae);
  }), A(kt);
  var ht = k(kt, 2), Ve = O(ht), pt = G(Ve, !0), nn = k(Ve, 2);
  A(ht), A(dt);
  var On = k(dt, 2), In = k(O(On), 2), Pn = k(O(In), 2);
  wt(Pn), A(In);
  var Ha = k(In, 2), Mn = k(O(Ha), 2);
  wt(Mn);
  var Mf = k(Mn, 2), Nf = G(Mf);
  A(Ha), A(On);
  var Ss = k(On, 2), As = k(O(Ss), 2), Rr = k(O(As), 2), xs = O(Rr);
  xs.value = xs.__value = "normal";
  var Es = k(xs);
  Es.value = Es.__value = "about:blank";
  var ja = k(Es);
  ja.value = ja.__value = "blob", A(Rr);
  var mi;
  bl(Rr), A(As);
  var Fa = k(As, 2), Ts = k(O(Fa), 2);
  wt(Ts), A(Fa), yt(2), A(Ss);
  var Os = k(Ss, 2), Is = k(O(Os), 4), Ps = O(Is);
  We(Ps, (L) => a = L, () => a);
  var Ms = k(Ps, 2);
  We(Ms, (L) => l = L, () => l);
  var Ns = k(Ms, 2), Za = k(Ns, 2);
  A(Is);
  var Ua = k(Is, 2), zf = (L) => {
    var V = s0(), ae = O(V), oe = G(ae), Ue = k(ae, 2), Nt = G(Ue), Wt = k(Ue, 2);
    A(V), K((zt) => {
      An(oe, `width:${p(v)}%`), Z(Nt, `${zt ?? ""} · ${r().storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"}`);
    }, [() => p(f)?.quota ? `${g(p(f).usage)} used of ${g(p(f).quota)} available (${p(v)}%)` : "Storage usage is not available in this browser."]), R("click", Wt, () => {
      b();
    }), j(L, V);
  };
  de(Ua, (L) => {
    r().storage?.storageEstimate && L(zf);
  });
  var $f = k(Ua, 2), Cf = (L) => {
    var V = f0();
    Qe(V, 21, () => p(h), (ae) => ae.id, (ae, oe) => {
      var Ue = u0(), Nt = O(Ue), Wt = O(Nt), zt = (St) => {
        var $t = o0(), Nn = O($t);
        bn(Nn, { get app() {
          return p(oe);
        } }), A($t), j(St, $t);
      }, gi = /* @__PURE__ */ Ae(() => en(p(oe)));
      de(Wt, (St) => {
        p(gi) && St(zt);
      });
      var Hr = k(Wt, 2), sr = O(Hr), Rf = G(sr, !0), Hf = k(sr, 2), jf = G(Hf);
      A(Hr), A(Nt);
      var Va = k(Nt, 2), Ff = G(Va, !0), Ja = k(Va, 2), Zf = (St) => {
        var $t = l0();
        Qe($t, 20, () => p(oe).permissions, (Nn) => Nn, (Nn, zn) => {
          var wi = a0(), _i = O(wi);
          wt(_i);
          var Wf = k(_i, 2), Gf = G(Wf, !0);
          A(wi), K((qf, Vf, Jf) => {
            ue(wi, "title", qf), sn(_i, Vf), Z(Gf, Jf);
          }, [
            () => Ro(zn)?.description || "",
            () => (p(oe).grantedPermissions || []).includes(zn),
            () => Ro(zn)?.title || zn
          ]), R("change", _i, () => T(p(oe), zn)), j(Nn, wi);
        }), A($t), j(St, $t);
      }, Uf = (St) => {
        var $t = c0();
        j(St, $t);
      };
      de(Ja, (St) => {
        p(oe).permissions.length ? St(Zf) : St(Uf, -1);
      });
      var Ya = k(Ja, 2), Ka = O(Ya), Bf = k(Ka, 2);
      A(Ya), A(Ue), K((St, $t) => {
        Z(Rf, p(oe).name), Z(jf, `v${p(oe).version ?? ""} · ${St ?? ""} · ${$t ?? ""}${p(oe).signed ? " · signed" : ""}`), Z(Ff, p(oe).description);
      }, [() => N(p(oe)), () => p(oe).source === "custom" ? "HTML/custom app" : p(oe).packageSize ? g(p(oe).packageSize) : "installed"]), R("click", Ka, () => r().openApp(p(oe).id)), R("click", Bf, () => {
        r().uninstallApp(p(oe).id);
      }), j(ae, Ue);
    }), A(V), j(L, V);
  }, Df = (L) => {
    var V = d0();
    j(L, V);
  };
  de($f, (L) => {
    p(h).length ? L(Cf) : L(Df, -1);
  }), A(Os);
  var zs = k(Os, 2), Ba = k(O(zs), 2), $s = k(O(Ba), 2);
  wt($s), A(Ba), A(zs);
  var Wa = k(zs, 2), Ga = k(O(Wa), 4), qa = O(Ga), Lf = k(qa, 2);
  A(Ga), A(Wa), A(re), A($), K((L) => {
    Z(le, r().displayName), Z(U, p(m) ? "Signed in on this browser" : "Not signed in — using HummingOS as a guest"), Z(J, p(m) ? "Switch account" : "Sign in"), De.disabled = !p(m) || p(u), Z(tt, p(u) ? "Saving picture…" : p(m)?.avatar ? "Change picture" : "Choose profile picture"), sn(Me, r().prefs.lockOnOpen), q !== (q = L) && (I.value = (I.__value = q) ?? "", xo(I, q)), Z(pt, p(i) === r().prefs.wallpaper ? "Current background" : "Background selected — not applied yet"), nn.disabled = p(i) === r().prefs.wallpaper, sn(Pn, r().prefs.taskbarAutoHide), mu(Mn, r().prefs.taskbarTransparency), Z(Nf, `${r().prefs.taskbarTransparency ?? ""}%`), mi !== (mi = r().prefs.browserOpenMode) && (Rr.value = (Rr.__value = mi) ?? "", xo(Rr, mi)), sn(Ts, r().prefs.browserAutoOpenMode), Ns.disabled = p(d), Za.disabled = p(d), sn($s, r().prefs.reduceMotion);
  }, [() => String(r().prefs.autoLockMinutes)]), R("click", te, () => r().switchAccount()), R("change", Ie, S), R("click", De, () => o?.click()), R("change", Me, (L) => r().setLockOnOpen(L.currentTarget.checked)), R("change", I, (L) => r().setAutoLockMinutes(Number(L.currentTarget.value))), R("click", nn, _), R("change", Pn, (L) => {
    r().prefs.taskbarAutoHide = L.currentTarget.checked, r().savePrefs();
  }), R("input", Mn, (L) => D(Number(L.currentTarget.value))), R("change", Mn, () => r().savePrefs()), R("change", Rr, (L) => {
    r().prefs.browserOpenMode = L.currentTarget.value, r().savePrefs();
  }), R("change", Ts, (L) => {
    r().prefs.browserAutoOpenMode = L.currentTarget.checked, r().savePrefs();
  }), R("change", Ps, x), R("change", Ms, C), R("click", Ns, () => a?.click()), R("click", Za, () => l?.click()), R("change", $s, (L) => r().setReduceMotion(L.currentTarget.checked)), R("click", qa, () => r().logout()), R("click", Lf, () => r().returnToStartup()), j(e, $), Fe();
}
st([
  "click",
  "change",
  "input"
]);
var v0 = /* @__PURE__ */ W('<div class="about-app"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/> <h2>HummingOS</h2> <p>Browser desktop · JavaScript mode</p> <dl><div><dt>Environment</dt><dd>JavaScript only</dd></div> <div><dt>Platform</dt><dd> </dd></div> <div><dt>Storage</dt><dd> </dd></div> <div><dt>Desktop</dt><dd>HummingOS shell (Svelte 5)</dd></div> <div><dt>Applications</dt><dd> </dd></div> <div><dt>Executables</dt><dd>HMNG packages · HTML apps</dd></div></dl> <p class="about-credit">Original code and materials by humming[bird]Tech. Used and modified under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p></div>');
function m0(e, t) {
  je(t, !0);
  var r = v0(), n = k(O(r), 6), i = k(O(n), 2), s = k(O(i)), o = G(s);
  A(i);
  var a = k(i, 2), l = k(O(a)), c = G(l, !0);
  A(a);
  var u = k(a, 4), f = k(O(u)), d = G(f);
  A(u), yt(2), A(n), yt(2), A(r), K(() => {
    Z(o, `HummingOS ${t.controller.version ?? ""}`), Z(c, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), Z(d, `${t.controller.apps.length ?? ""} registered`);
  }), j(e, r), Fe();
}
var Tn = [
  0,
  97,
  115,
  109,
  1,
  0,
  0,
  0
], g0 = [...Tn], w0 = [
  ...Tn,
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
], _0 = [
  ...Tn,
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
], b0 = [
  ...Tn,
  5,
  4,
  1,
  3,
  1,
  1
], y0 = [
  ...Tn,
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
], k0 = [
  0,
  97,
  115,
  109,
  13,
  0,
  1,
  0
], S0 = [
  ...Tn,
  5,
  3,
  1,
  4,
  1
];
function Zr(e) {
  try {
    return typeof WebAssembly > "u" || typeof WebAssembly.validate != "function" ? !1 : WebAssembly.validate(new Uint8Array(e));
  } catch {
    return !1;
  }
}
var no = null;
function Tf(e = !1) {
  if (no && !e) return no;
  const t = typeof WebAssembly < "u", r = typeof SharedArrayBuffer < "u", n = typeof globalThis < "u" && globalThis.crossOriginIsolated === !0, i = {
    core: t && Zr(g0),
    gc: t && Zr(_0),
    simd: t && Zr(w0),
    threads: t && r && n && Zr(b0),
    exceptions: t && Zr(y0),
    componentModel: t && Zr(k0),
    memory64: t && Zr(S0),
    crossOriginIsolated: n
  };
  return no = i, i;
}
function A0(e, t) {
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
    throw new H("HMNG_CAPABILITY", "No entry variant matches the capabilities of this browser.");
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
  throw new H("HMNG_MANIFEST_INVALID", "The manifest does not define an entry point.");
}
var io = {
  wasm: "core",
  "wasm-gc": "gc",
  "wasm-simd": "simd",
  "wasm-threads": "threads",
  "wasm-exceptions": "exceptions",
  "wasm-component": "componentModel"
}, x0 = /* @__PURE__ */ new Set([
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
function E0(e, t) {
  if (e.requiredRuntimes?.length) return e.requiredRuntimes;
  const r = /* @__PURE__ */ new Set();
  if (e.entry.html && r.add("html"), (e.entry.module || e.entry.worker) && r.add("esm"), e.entry.worker && r.add("worker"), e.entry.variant) for (const n of Object.values(e.entry.variant))
    n.html && r.add("html"), n.module && r.add("esm");
  for (const n of t?.modules || [])
    n.type.startsWith("wasm") && r.add("wasm"), (n.type === "wasm-gc" || n.type === "wasmgc") && r.add("wasm-gc"), n.type === "wasm-component" && r.add("wasm-component"), n.type === "webcomponent" && r.add("webcomponents");
  return Array.from(r);
}
function T0(e, t, r) {
  const n = [], i = [], s = !!(e.entry.variant && (e.entry.variant.default || e.entry.variant["no-wasm-gc"]));
  e.compatibility?.minRuntime && xb("1.0.0", e.compatibility.minRuntime) < 0 && (n.push("runtime"), i.push(`This application needs HummingOS runtime ${e.compatibility.minRuntime} or newer.`));
  for (const a of E0(e, r)) {
    if (a in io) {
      if (!t[io[a]]) {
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
    x0.has(a) || (n.push(a), i.push(`This application needs the "${a}" runtime, which this version of HummingOS does not support.`));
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
      c && (t[io[l]] || n.includes(l) || (s ? i.push(`${u} is not available in this browser; the fallback build will be used.`) : (n.push(l), i.push(`This application needs ${u}, which this browser does not support.`))));
  }
  return {
    ok: n.length === 0,
    missing: n,
    messages: i
  };
}
var O0 = [
  "app/",
  "index/",
  "META-INF/"
], I0 = /* @__PURE__ */ new Set([
  "mimetype",
  "hmng.json",
  "integrity.json"
]);
function mc(e) {
  let t = String(e || "").replace(/\\/g, "/");
  for (; t.startsWith("./"); ) t = t.slice(2);
  return t = t.replace(/^\/+/, ""), !t || I0.has(t) || O0.some((r) => t.startsWith(r)) ? t : "app/" + t;
}
var P0 = 33554432;
function M0(e, t) {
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
async function N0(e, t) {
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
function z0(e) {
  const { host: t } = e, r = e.extras || {};
  let n = e.iframe, i = e.token, s = new Set(e.permissions || []), o = !1;
  const a = () => {
    try {
      return n.contentWindow;
    } catch {
      return null;
    }
  }, l = (h) => {
    if (o) return;
    const v = a();
    if (v)
      try {
        v.postMessage(h, "*");
      } catch {
      }
  }, c = (h, v) => {
    l({
      __hummingosEvent: !0,
      token: i,
      name: h,
      detail: v === void 0 ? null : v
    });
  }, u = (h) => {
    if (!s.has(h)) throw new H("HMNG_PERMISSION_DENIED", `Permission "${h}" is not granted to "${e.app.name}". Enable it in HummingOS application settings.`);
  }, f = async (h, v) => {
    switch (h) {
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
        const g = Math.max(160, Math.min(8192, Math.round(Number(v.width) || 0))), w = Math.max(160, Math.min(8192, Math.round(Number(v.height) || 0)));
        if (!Number.isFinite(g) || !Number.isFinite(w) || g <= 0 || w <= 0) throw new H("HMNG_BAD_REQUEST", "Window size must be a positive number.");
        return t.window.resize(g, w), !0;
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
        const w = g instanceof Uint8Array ? g : new Uint8Array(g);
        return { data: ci(w) };
      }
      case "fs.writeFile": {
        u("storage");
        const g = String(v.path ?? ""), w = v.data === void 0 || v.data === null ? "" : String(v.data), b = v.encoding === "base64" ? rs(w) : w;
        return await t.files.write(g, b), !0;
      }
      case "fs.list":
        return u("storage"), { entries: await t.files.list(v.prefix ? String(v.prefix) : void 0) };
      case "fs.remove":
        return u("storage"), await t.files.remove(String(v.path ?? "")), !0;
      case "downloads.save": {
        u("downloads");
        const g = v.data === void 0 || v.data === null ? "" : String(v.data), w = v.encoding === "base64" ? rs(g) : new TextEncoder().encode(g), b = new Blob([w], { type: String(v.mime || "application/octet-stream") });
        return t.download(String(v.name || "download").replace(/[\\/:*?"<>|]/g, "_"), b), !0;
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
          throw new H("HMNG_BAD_REQUEST", "Network requests need an absolute http or https URL.");
        }
        if (g.protocol !== "http:" && g.protocol !== "https:") throw new H("HMNG_PERMISSION_DENIED", `The "${g.protocol}" URL scheme is not allowed for network requests.`);
        if (r.allowedHosts && r.allowedHosts.length && !M0(g.hostname, r.allowedHosts)) throw new H("HMNG_PERMISSION_DENIED", `"${g.hostname}" is not in the allowed host list of this application.`);
        const w = {};
        if (v.headers && typeof v.headers == "object") for (const [y, x] of Object.entries(v.headers)) w[y] = String(x);
        const b = {
          method: String(v.method || "GET").toUpperCase(),
          headers: w,
          body: v.body === null || v.body === void 0 ? null : String(v.body)
        }, _ = r.fetch ? await r.fetch(g.href, b) : await N0(g.href, b), S = r.maxFetchBytes || P0;
        if (_.bytes.byteLength > S) throw new H("HMNG_BAD_REQUEST", "The network response is too large for a sandboxed application.");
        return {
          ok: _.ok,
          status: _.status,
          statusText: _.statusText,
          url: _.url,
          headers: _.headers,
          body: ci(_.bytes)
        };
      }
      case "dialog.message": {
        const g = String(v.title ?? "").slice(0, 120), w = String(v.text ?? "").slice(0, 2e3);
        return r.dialogMessage ? await r.dialogMessage(g, w) : t.notify(g || e.app.name, w), { ok: !0 };
      }
      default:
        throw new H("HMNG_BAD_REQUEST", `Unknown HummingOS SDK method: "${h}".`);
    }
  }, d = (h) => {
    if (o) return;
    const v = a();
    if (!v || h.source !== v) return;
    const g = h.data;
    if (!g || typeof g != "object" || g.__hummingos !== !0 || g.token !== i) return;
    const w = g.id, b = String(g.method || ""), _ = g.params && typeof g.params == "object" ? g.params : {};
    Promise.resolve().then(() => f(b, _)).then((S) => l({
      __hummingosReply: !0,
      token: i,
      id: w,
      ok: !0,
      result: S === void 0 ? null : S
    }), (S) => l({
      __hummingosReply: !0,
      token: i,
      id: w,
      ok: !1,
      error: {
        message: gu(S),
        code: $p(S) ? S.code : "HMNG_ERROR"
      }
    }));
  };
  window.addEventListener("message", d);
  const m = [];
  try {
    if (typeof t.onThemeChange == "function") {
      const h = t.onThemeChange((v) => c("theme", { theme: v }));
      typeof h == "function" && m.push(h);
    }
  } catch {
  }
  try {
    if (t.messages && typeof t.messages.subscribe == "function") {
      const h = t.messages.subscribe((v, g) => c("app-message", {
        from: v,
        payload: g
      }));
      typeof h == "function" && m.push(h);
    }
  } catch {
  }
  return {
    attach(h, v) {
      n = h, i = v;
    },
    setPermissions(h) {
      s = new Set(h || []), c("permissions", { permissions: Array.from(s) });
    },
    sendEvent: c,
    dispose() {
      if (!o) {
        o = !0, window.removeEventListener("message", d);
        for (const h of m.splice(0)) try {
          h();
        } catch {
        }
      }
    }
  };
}
function $0(e) {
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
  return C0.replace("__HUMMINGOS_CONFIG__", r);
}
var C0 = `(function () {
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
})();`, D0 = /(\b(?:import|export)\s+(?:[^'";]*?\s+from\s+)?)(['"])([^'"\n]+)\2/g, L0 = /(\bimport\s*\(\s*)(['"])([^'"\n]+)\2/g, R0 = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
function Zo(e, t, r) {
  const n = (s) => {
    if (!s) return s;
    if (s.startsWith("hmng:/")) return "hmng:/" + (s.slice(6).startsWith("app/") ? s.slice(6) : "app/" + s.slice(6).replace(/^\/+/, ""));
    if (!s.startsWith("./") && !s.startsWith("../") && !s.startsWith("/")) return s;
    const o = s.split("#")[0].split("?")[0], a = pf(t, o), l = [
      a,
      a + ".js",
      a + ".mjs",
      a + "/index.js"
    ];
    for (const c of l) if (c && r[c]) return "hmng:/" + c;
    return s;
  };
  let i = e.replace(D0, (s, o, a, l) => {
    const c = n(l);
    return c === l ? s : `${o}${a}${c}${a}`;
  });
  return i = i.replace(L0, (s, o, a, l) => {
    const c = n(l);
    return c === l ? s : `${o}${a}${c}${a}`;
  }), i;
}
function ei(e, t) {
  return `data:${ks(e)};base64,${ci(t[e])}`;
}
function Ur(e, t, r) {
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
  return i.startsWith("app/") ? s = i : i.startsWith("/") ? s = "app/" + i.replace(/^\/+/, "") : s = pf(t, i), s && r[s] ? s : null;
}
function Uo(e, t, r) {
  return e.replace(R0, (n, i, s) => {
    const o = Ur(s, t, r);
    return o ? `url("${ei(o, r)}")` : n;
  });
}
function H0(e, t, r) {
  return e.split(",").map((n) => {
    const i = n.trim();
    if (!i) return i;
    const s = i.split(/\s+/), o = Ur(s[0], t, r);
    return o && (s[0] = ei(o, r)), s.join(" ");
  }).join(", ");
}
function j0(e, t) {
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
  const d = [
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
    `frame-src ${d.join(" ")}`,
    "object-src 'none'"
  ].join("; ");
}
var F0 = `(function () {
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
function Of() {
  const e = globalThis.crypto;
  if (e?.getRandomValues) {
    const t = /* @__PURE__ */ new Uint8Array(16);
    return e.getRandomValues(t), Array.from(t, (r) => r.toString(16).padStart(2, "0")).join("");
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function Z0(e, t, r) {
  const n = oc(e.name), i = "hmng:/" + r;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${n}</title><style>html,body{margin:0;height:100%;font-family:system-ui,sans-serif}#hmng-root{height:100%}</style></head>
<body data-hmng-entry="${t}"><div id="hmng-root"></div>
<script type="module">import '${oc(i)}';<\/script>
</body>
</html>`;
}
function U0(e, t) {
  const r = e.head, n = r.querySelector("meta[charset]");
  let i = n || null;
  const s = n ? n.nextSibling : r.firstChild;
  for (const o of t)
    i ? r.insertBefore(o, i.nextSibling) : r.insertBefore(o, s), i = o;
}
function B0(e, t, r, n) {
  const i = new DOMParser();
  let s;
  try {
    s = i.parseFromString(e || "<!doctype html><html><head></head><body></body></html>", "text/html");
  } catch {
    s = i.parseFromString("<!doctype html><html><head></head><body></body></html>", "text/html");
  }
  if (s.head || s.documentElement, !s.head) {
    const d = s.createElement("head");
    s.documentElement.insertBefore(d, s.documentElement.firstChild);
  }
  const o = s.head;
  if (o.querySelectorAll("meta[http-equiv]").forEach((d) => {
    String(d.getAttribute("http-equiv")).toLowerCase() === "content-security-policy" && d.remove();
  }), s.querySelectorAll("base").forEach((d) => d.remove()), !o.querySelector("meta[charset]")) {
    const d = s.createElement("meta");
    d.setAttribute("charset", "utf-8"), o.insertBefore(d, o.firstChild);
  }
  if (!s.querySelector("title")) {
    const d = s.createElement("title");
    d.textContent = n.manifest.name || n.manifest.id, o.appendChild(d);
  }
  const a = t;
  for (const d of Array.from(s.querySelectorAll("link[href]"))) {
    if (!String(d.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const m = d.getAttribute("href") || "", h = Ur(m, a, r);
    if (!h) {
      /^(https?:)?\/\//i.test(m) && d.remove();
      continue;
    }
    const v = s.createElement("style"), g = d.getAttribute("media");
    g && v.setAttribute("media", g), v.setAttribute("data-hmng-href", m), v.textContent = Uo(Rt(r[h]), h, r), d.replaceWith(v);
  }
  for (const d of Array.from(s.querySelectorAll("style"))) d.textContent = Uo(d.textContent || "", a, r);
  for (const d of Array.from(s.querySelectorAll("script"))) {
    const m = d.getAttribute("src");
    if (m) {
      const g = Ur(m, a, r);
      if (!g) {
        /^(https?:)?\/\//i.test(m) && d.remove();
        continue;
      }
      const w = String(d.getAttribute("type") || "").toLowerCase(), b = s.createElement("script");
      w === "module" && b.setAttribute("type", "module");
      const _ = Rt(r[g]);
      b.textContent = w === "module" || /^(text|application)\/(javascript|ecmascript)/.test(w) || !w ? Zo(_, g, r) : _, d.replaceWith(b);
      continue;
    }
    const h = String(d.getAttribute("type") || "").toLowerCase(), v = d.textContent || "";
    (h === "module" || /\bimport\s*[({'"]/.test(v)) && (d.textContent = Zo(v, a, r));
  }
  for (const [d, m] of [
    ["img", "src"],
    ["source", "src"],
    ["audio", "src"],
    ["video", "src"],
    ["video", "poster"],
    ["track", "src"],
    ["input", "src"],
    ["embed", "src"],
    ["object", "data"]
  ]) for (const h of Array.from(s.querySelectorAll(`${d}[${m}]`))) {
    const v = Ur(h.getAttribute(m) || "", a, r);
    v && h.setAttribute(m, ei(v, r));
  }
  for (const d of Array.from(s.querySelectorAll("link[href]"))) {
    if (String(d.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const m = Ur(d.getAttribute("href") || "", a, r);
    m && d.setAttribute("href", ei(m, r));
  }
  for (const d of Array.from(s.querySelectorAll("img[srcset], source[srcset]"))) {
    const m = d.getAttribute("srcset") || "";
    d.setAttribute("srcset", H0(m, a, r));
  }
  for (const d of Array.from(s.querySelectorAll("use, image"))) for (const m of ["href", "xlink:href"]) {
    const h = d.getAttribute(m);
    if (!h) continue;
    const v = h.indexOf("#"), g = v >= 0 ? h.slice(0, v) : h, w = v >= 0 ? h.slice(v) : "", b = Ur(g, a, r);
    b && d.setAttribute(m, ei(b, r) + w);
  }
  const l = s.createElement("meta");
  l.setAttribute("http-equiv", "Content-Security-Policy"), l.setAttribute("content", n.csp);
  const c = s.createElement("script");
  c.setAttribute("type", "application/json"), c.setAttribute("id", "hmng-vfs"), c.textContent = n.payloadJson;
  const u = s.createElement("script");
  u.setAttribute("data-hmng", "bootstrap"), u.textContent = F0;
  const f = s.createElement("script");
  return f.setAttribute("data-hmng", "sdk"), f.textContent = n.sdkSource, U0(s, [
    l,
    c,
    u,
    f
  ]), `<!doctype html>
` + s.documentElement.outerHTML;
}
function W0(e, t, r) {
  const n = {
    token: t,
    files: {},
    imports: r
  };
  for (const i of Object.keys(e).filter((s) => s.startsWith("app/")).sort()) {
    const s = e[i], o = ks(i), a = i.toLowerCase();
    a.endsWith(".css") ? n.files[i] = {
      encoding: "text",
      data: Uo(Rt(s), i, e),
      mime: o
    } : /\.m?js$/i.test(a) ? n.files[i] = {
      encoding: "text",
      data: Zo(Rt(s), i, e),
      mime: "text/javascript"
    } : bb(i) && o !== "application/wasm" ? n.files[i] = {
      encoding: "text",
      data: Rt(s),
      mime: o
    } : n.files[i] = {
      encoding: "base64",
      data: ci(s),
      mime: o
    };
  }
  return n;
}
async function G0(e, t) {
  const r = {};
  for (const [n, i] of Object.entries(e.imports || {})) {
    let s = null;
    if (typeof t == "function" ? s = await t(i) : t && (s = t[i] ?? null), !s) throw new H("HMNG_UNSUPPORTED_RUNTIME", `This application needs the shared runtime module "${i}" for "${n}", but it is not available.`);
    r[n] = s;
  }
  return r;
}
function Ra(e, t) {
  if (!t) return e.slice();
  const r = new Set(e);
  return Array.from(new Set(t.filter((n) => r.has(n))));
}
function If(e, t, r, n, i, s) {
  const { manifest: o, files: a, entry: l, features: c } = e, u = W0(a, n, i), f = JSON.stringify(u).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  let d;
  l.kind === "html" ? d = Rt(a[l.path] || /* @__PURE__ */ new Uint8Array()) : d = Z0(o, l.kind, l.path);
  const m = $0({
    token: n,
    app: {
      id: o.id,
      name: o.name,
      version: o.version
    },
    permissions: s,
    theme: q0(t.host),
    wasmFeatures: { ...c }
  }), h = B0(d, l.path, a, {
    manifest: o,
    csp: j0(o, s),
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
  let w;
  try {
    w = z0({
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
  } catch (y) {
    throw v.remove(), y;
  }
  const b = (y) => {
    try {
      if (y.source !== v.contentWindow) return;
    } catch {
      return;
    }
    const x = y.data;
    if (!(!x || x.__hummingosRuntime !== !0 || x.token !== n) && x.type === "error") {
      const C = String(x.message || "Application error");
      console.error(`[HMNG] ${o.name}: ${C}`), t.onError?.(C);
    }
  };
  window.addEventListener("message", b);
  let _ = !1;
  const S = {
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
    sendEvent(y, x) {
      w.sendEvent(y, x);
    },
    setPermissions(y) {
      const x = Ra(o.permissions, y);
      g.permissions = x, w.setPermissions(x);
    },
    dispose() {
      if (!_) {
        _ = !0, window.removeEventListener("message", b), w.dispose();
        try {
          v.src = "about:blank";
        } catch {
        }
        v.remove(), t.onDispose?.();
      }
    }
  };
  try {
    v.srcdoc = h;
  } catch (y) {
    throw S.dispose(), new H("HMNG_LAUNCH", `The application page could not be created: ${gu(y)}`);
  }
  return S;
}
function q0(e) {
  try {
    return e.theme ? e.theme() : "light";
  } catch {
    return "light";
  }
}
async function Pf(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || !(e.packageBytes instanceof Uint8Array)) throw new H("HMNG_BAD_REQUEST", "launchHmngApp needs package bytes.");
  if (!e.container) throw new H("HMNG_BAD_REQUEST", "launchHmngApp needs a container element.");
  const r = await Jr(e.packageBytes), n = Tf(), i = T0(r.manifest, n, r.moduleIndex);
  if (!i.ok) throw new H("HMNG_CAPABILITY", i.messages.join(" ") || "This application cannot run in this browser.");
  const s = A0(r.manifest.entry, n), o = await G0(r.manifest, e.sharedModules), a = {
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
  }, l = Ra(r.manifest.permissions, e.permissions);
  return If(a, e, t, Of(), o, l);
}
async function V0(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || typeof e.html != "string") throw new H("HMNG_BAD_REQUEST", "launchHtmlApp needs HTML content.");
  if (!e.container) throw new H("HMNG_BAD_REQUEST", "launchHtmlApp needs a container element.");
  const r = mc(e.htmlBasePath || "app/index.html");
  if (!r.startsWith("app/")) throw new H("HMNG_UNSAFE_PATH", `HTML entry must be under app/: "${r}".`);
  const n = {};
  for (const [l, c] of Object.entries(e.files || {})) {
    const u = mc(l);
    u.startsWith("app/") && (n[u] = typeof c == "string" ? nc(c) : new Uint8Array(c));
  }
  n[r] = nc(e.html);
  const i = Tf(), s = {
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
  }, a = Ra(s.permissions, e.permissions);
  return If(o, e, t, Of(), {}, a);
}
async function J0(e, t) {
  return import(
    /* @vite-ignore */
    new URL(`./assets/platform/${e}.js?v=${encodeURIComponent(t)}`, document.baseURI).href
  );
}
var Y0 = /* @__PURE__ */ W('<div class="hmng-overlay" role="status">Loading App Studio…</div>'), K0 = /* @__PURE__ */ W('<div class="hmng-error" role="alert"><b>App Studio could not start</b> <p> </p> <button type="button">Close window</button></div>'), X0 = /* @__PURE__ */ W('<div class="studio-host-wrap"><div class="studio-host"></div> <!> <!></div>');
function Q0(e, t) {
  je(t, !0);
  let r, n = /* @__PURE__ */ Y(!0), i = /* @__PURE__ */ Y(""), s = null, o = !1;
  const a = /* @__PURE__ */ new Set(), l = {
    browser: "HummingWeb",
    files: "Files",
    calculator: "Calculator",
    console: "Console",
    settings: "Settings",
    about: "About"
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
  function u(y) {
    return /\.(png|jpe?g|webp|gif|ico|svg)$/i.test(y) ? "image" : /\.(wasm|woff2?|ttf|mp3|mp4|wav|ogg)$/i.test(y) ? "binary" : "text";
  }
  function f(y) {
    return new TextDecoder().decode(y);
  }
  function d(y, x) {
    const C = /* @__PURE__ */ new Map(), T = /* @__PURE__ */ new Map();
    return {
      app: {
        id: y,
        name: x,
        version: "preview"
      },
      permissions: [],
      storage: {
        get: (N) => C.has(N) ? C.get(N) : null,
        set: (N, D) => {
          C.set(N, D);
        },
        delete: (N) => {
          C.delete(N);
        },
        keys: () => Array.from(C.keys()),
        clear: () => {
          C.clear();
        }
      },
      files: {
        read: (N) => T.get(N) || null,
        write: (N, D) => {
          T.set(N, typeof D == "string" ? new TextEncoder().encode(D) : D);
        },
        list: (N) => Array.from(T.keys()).filter((D) => !N || D.startsWith(N)),
        remove: (N) => {
          T.delete(N);
        }
      },
      notify: (N, D) => t.controller.notify(N, D),
      download: (N, D) => t.controller.downloadBlob(N, D),
      clipboard: {
        readText: async () => navigator.clipboard?.readText ? navigator.clipboard.readText() : "",
        writeText: async (N) => {
          navigator.clipboard?.writeText && await navigator.clipboard.writeText(String(N));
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
      openApp: (N) => t.controller.openApp(N),
      theme: () => t.controller.prefs.theme,
      onThemeChange: (N) => t.controller.onThemeChange(N),
      account: async () => null,
      messages: {
        send: () => {
        },
        subscribe: () => () => {
        }
      }
    };
  }
  function m(y) {
    let x = null, C = null, T = !1;
    const N = () => {
      if (x && (x.remove(), x = null), C) {
        try {
          C.dispose();
        } catch {
        }
        C = null;
      }
      y.replaceChildren();
    }, D = {
      showHtml(re) {
        T || (N(), x = document.createElement("iframe"), x.className = "aw-preview-frame", x.title = "App preview", x.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups"), x.style.cssText = "display:block;width:100%;height:100%;border:0;background:#fff", x.srcdoc = re, y.append(x));
      },
      async showHmng(re) {
        if (!T) {
          N();
          try {
            const se = await Jr(re);
            if (T) return;
            const z = d(se.manifest.id, se.manifest.name);
            z.permissions = se.manifest.permissions.slice(), C = await Pf({
              packageBytes: re,
              container: y,
              appId: se.manifest.id,
              title: se.manifest.name,
              permissions: se.manifest.permissions.slice(),
              host: z,
              sharedModules: t.controller.resolveSharedModule,
              dialogMessage: (ce, ie) => t.controller.notify(ce, ie),
              onError: (ce) => console.error("[HummingOS App Studio preview] " + ce)
            }), T && (C.dispose(), C = null);
          } catch (se) {
            throw se instanceof Error ? se : new Error(String(se));
          }
        }
      },
      dispose() {
        T = !0, N(), a.delete($);
      }
    }, $ = () => D.dispose();
    return a.add($), D;
  }
  const h = {
    listApps: () => t.controller.apps.map(c),
    async readAppFiles(y) {
      const x = t.controller.appFor(y);
      if (!x) return null;
      const C = c(x);
      try {
        if (x.runtime === "html") {
          const N = [];
          for (const [D, $] of Object.entries(x.files || {})) typeof $ == "string" && N.push({
            name: D,
            kind: u(D),
            content: $
          });
          return !N.length && typeof x.html == "string" && N.push({
            name: "index.html",
            kind: "text",
            content: x.html
          }), {
            info: C,
            files: N
          };
        }
        if (x.runtime === "hmng" && t.controller.storage?.appReadPackage) {
          const N = await t.controller.storage.appReadPackage(x.id);
          if (N) {
            const D = await Jr(new Uint8Array(await N.arrayBuffer())), $ = [];
            for (const [re, se] of Object.entries(D.files)) {
              const z = re.replace(/^app\//, ""), ce = u(z);
              $.push(ce === "text" ? {
                name: z,
                kind: ce,
                content: f(se)
              } : {
                name: z,
                kind: ce
              });
            }
            return {
              info: C,
              files: $
            };
          }
        }
        const T = l[x.id];
        if (T) {
          const N = await fetch(`./assets/apps/${T}/index.html?v=${encodeURIComponent(t.controller.version)}`, { cache: "no-cache" });
          if (!N.ok) return {
            info: C,
            files: []
          };
          const D = [{
            name: "index.html",
            kind: "text",
            content: await N.text()
          }], $ = x.icon || x.iconFallback || "";
          if ($ && !/^data:/i.test($)) {
            const re = $.split("/").slice(-2).join("/");
            D.push({
              name: re,
              kind: "image",
              url: $
            });
          }
          return {
            info: C,
            files: D
          };
        }
        return {
          info: C,
          files: []
        };
      } catch (T) {
        return console.warn("[HummingOS App Studio] Could not read app files", y, T), {
          info: C,
          files: []
        };
      }
    },
    async saveWebApp(y) {
      const x = await t.controller.installer.installHtml({
        id: y.id,
        name: y.name,
        description: y.description,
        category: y.category,
        icon: y.icon,
        files: y.files
      }, { source: "custom" });
      return await t.controller.refreshApps(), c(t.controller.appFor(x.id) || x);
    },
    async deleteApp(y) {
      const x = t.controller.appFor(y);
      if (!x || x.source === "builtin") throw new Error("Built-in applications cannot be removed.");
      const C = t.controller.windows.find((T) => T.appId === y && T.id !== t.win.id);
      C && t.controller.closeWindow(C.id), await t.controller.installer.uninstall(y), await t.controller.refreshApps();
    },
    openApp(y) {
      t.controller.openApp(y);
    },
    async installHmng(y, x) {
      return t.controller.promptInstallHmng(y, x);
    },
    exportFile(y, x, C) {
      t.controller.downloadBytes(y, x, C);
    },
    createPreview: m,
    showToast(y) {
      t.controller.showToast(y);
    }
  };
  ir(async () => {
    try {
      const y = await J0("studio", t.controller.version);
      if (o) return;
      if (typeof y.mountAppStudio != "function") throw new Error("The App Studio module did not load correctly.");
      s = y.mountAppStudio(r, h), P(n, !1);
    } catch (y) {
      if (o) return;
      P(n, !1), P(i, y instanceof Error ? y.message : String(y), !0), console.error("[HummingOS] App Studio could not load", y);
    }
  }), xn(() => {
    o = !0;
    for (const y of Array.from(a)) try {
      y();
    } catch {
    }
    a.clear();
    try {
      s?.destroy();
    } catch {
    }
    s = null;
  });
  var v = X0(), g = O(v);
  We(g, (y) => r = y, () => r);
  var w = k(g, 2), b = (y) => {
    var x = Y0();
    j(y, x);
  };
  de(w, (y) => {
    p(n) && !p(i) && y(b);
  });
  var _ = k(w, 2), S = (y) => {
    var x = K0(), C = k(O(x), 2), T = G(C, !0), N = k(C, 2);
    A(x), K(() => Z(T, p(i))), R("click", N, () => t.controller.closeWindow(t.win.id)), j(y, x);
  };
  de(_, (y) => {
    p(i) && y(S);
  }), A(v), j(e, v), Fe();
}
st(["click"]);
var ek = /* @__PURE__ */ W('<div class="hmng-overlay" role="status"> </div>'), tk = /* @__PURE__ */ W('<div class="hmng-error" role="alert"><b> </b> <p> </p> <button type="button">Close window</button></div>'), rk = /* @__PURE__ */ W('<div class="hmng-app-wrap"><div class="hmng-host"></div> <!> <!></div>');
function nk(e, t) {
  je(t, !0);
  let r, n = /* @__PURE__ */ Y(""), i = /* @__PURE__ */ Y(!0), s = null, o = !1;
  const a = /* @__PURE__ */ Ae(() => t.app.grantedPermissions || []);
  Ir(() => {
    const h = p(a);
    try {
      s?.setPermissions(h.slice());
    } catch {
    }
  }), ir(async () => {
    try {
      const h = t.controller.createHostBridge(t.app, p(a).slice(), t.win.id), v = (g) => {
        console.error("[HummingOS] " + t.app.name + " reported an error: " + g);
      };
      if (t.app.runtime === "hmng") {
        if (!t.controller.storage?.appReadPackage) throw new Error("Application storage is not available.");
        const g = await t.controller.storage.appReadPackage(t.app.id);
        if (!g) throw new Error("The application package is missing. Install the application again.");
        const w = new Uint8Array(await g.arrayBuffer());
        if (o) return;
        s = await Pf({
          packageBytes: w,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          permissions: p(a).slice(),
          host: h,
          sharedModules: t.controller.resolveSharedModule,
          dialogMessage: (b, _) => t.controller.notify(b, _),
          onError: v
        });
      } else {
        const g = t.app.files && typeof t.app.files == "object" ? t.app.files : {}, w = String(t.app.entry || "app/index.html").replace(/^app\//, "") || "index.html", b = typeof g[w] == "string" ? g[w] : typeof t.app.html == "string" && t.app.html ? t.app.html : typeof g["index.html"] == "string" ? g["index.html"] : "";
        if (!b.trim()) throw new Error("This HTML application has no entry page.");
        const _ = {};
        for (const [S, y] of Object.entries(g))
          typeof y == "string" && (_["app/" + S.replace(/^\.?\//, "")] = y);
        if (_["app/" + w] = b, o) return;
        s = await V0({
          html: b,
          files: _,
          htmlBasePath: "app/" + w,
          container: r,
          appId: t.app.id,
          title: t.app.name,
          window: t.app.window,
          host: h,
          dialogMessage: (S, y) => t.controller.notify(S, y),
          onError: v
        });
      }
      o ? (s?.dispose(), s = null) : P(i, !1);
    } catch (h) {
      if (o) return;
      P(i, !1), P(n, h instanceof Error ? h.message : String(h), !0), console.error("[HummingOS] " + t.app.name + " could not start", h);
    }
  }), xn(() => {
    o = !0;
    try {
      s?.dispose();
    } catch {
    }
    s = null;
  });
  var l = rk(), c = O(l);
  We(c, (h) => r = h, () => r);
  var u = k(c, 2), f = (h) => {
    var v = ek(), g = G(v);
    K(() => Z(g, `Starting ${t.app.name ?? ""}…`)), j(h, v);
  };
  de(u, (h) => {
    p(i) && !p(n) && h(f);
  });
  var d = k(u, 2), m = (h) => {
    var v = tk(), g = O(v), w = G(g), b = k(g, 2), _ = G(b, !0), S = k(b, 2);
    A(v), K(() => {
      Z(w, `${t.app.name ?? ""} could not start`), Z(_, p(n));
    }), R("click", S, () => t.controller.closeWindow(t.win.id)), j(h, v);
  };
  de(d, (h) => {
    p(n) && h(m);
  }), A(l), K(() => ue(c, "data-hmng-host", t.app.id)), j(e, l), Fe();
}
st(["click"]);
var ik = /* @__PURE__ */ W('<div class="os-app-missing">This application is not available.</div>');
function sk(e, t) {
  je(t, !0);
  let r = pi(t, "controller", 7), n = /* @__PURE__ */ Y(0);
  Ir(() => {
    r().files.length, P(n, p(n) + 1);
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
  Ir(() => {
    const u = r().storage;
    u && typeof u.readFile == "function" && (i.storage = u);
  });
  var s = qr(), o = It(s), a = (u) => {
    var f = qr(), d = It(f), m = (S) => {
      Ey(S, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, h = (S) => {
      Cy(S, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, v = (S) => {
      Ry(S, {});
    }, g = (S) => {
      var y = qr(), x = It(y);
      np(x, () => t.win.id, (C) => {
        Ky(C, { get api() {
          return i;
        } });
      }), j(S, y);
    }, w = (S) => {
      p0(S, { get controller() {
        return r();
      } });
    }, b = (S) => {
      m0(S, { get controller() {
        return r();
      } });
    }, _ = (S) => {
      Q0(S, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    };
    de(d, (S) => {
      t.app.component === "browser" ? S(m) : t.app.component === "files" ? S(h, 1) : t.app.component === "calculator" ? S(v, 2) : t.app.component === "console" ? S(g, 3) : t.app.component === "settings" ? S(w, 4) : t.app.component === "about" ? S(b, 5) : t.app.component === "studio" && S(_, 6);
    }), j(u, f);
  }, l = (u) => {
    nk(u, {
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
    var f = ik();
    j(u, f);
  };
  de(o, (u) => {
    t.app?.runtime === "builtin" ? u(a) : t.app ? u(l, 1) : u(c, -1);
  }), j(e, s), Fe();
}
var ok = /* @__PURE__ */ W('<span class="os-window-app-icon"><!></span>'), ak = /* @__PURE__ */ W('<section role="dialog"><header class="os-window-titlebar"><div class="os-window-caption"><!> <strong> </strong></div> <div class="os-window-controls"><button type="button" data-window-action="minimize" title="Minimize">−</button> <button type="button" data-window-action="maximize">□</button> <button type="button" data-window-action="close" class="close" title="Close">×</button></div></header> <div class="os-window-body"><!></div></section>');
function lk(e, t) {
  je(t, !0);
  const r = /* @__PURE__ */ Ae(() => t.controller.appFor(t.win.appId));
  let n, i = /* @__PURE__ */ Y(!1), s = null, o = {
    width: t.win.width,
    height: t.win.height
  };
  function a(T) {
    if (T.button !== 0 || t.win.maximized) return;
    const N = T.target;
    if (N.closest("button") || N.closest(".humming-browser-tab") || N.closest(".humming-browser-tabbar")) return;
    t.controller.focusWindow(t.win.id);
    const D = T.currentTarget, $ = {
      x: T.clientX,
      y: T.clientY,
      left: t.win.left,
      top: t.win.top
    };
    P(i, !0);
    try {
      D.setPointerCapture(T.pointerId);
    } catch {
    }
    const re = (z) => {
      z.pointerId === T.pointerId && t.controller.moveWindow(t.win.id, $.left + z.clientX - $.x, $.top + z.clientY - $.y);
    }, se = (z) => {
      z.pointerId === T.pointerId && (P(i, !1), D.removeEventListener("pointermove", re), D.removeEventListener("pointerup", se), D.removeEventListener("pointercancel", se));
    };
    D.addEventListener("pointermove", re), D.addEventListener("pointerup", se), D.addEventListener("pointercancel", se);
  }
  function l() {
    typeof ResizeObserver > "u" || !n || (s = new ResizeObserver(() => {
      if (!n || t.win.maximized) return;
      const T = n.getBoundingClientRect(), N = Math.round(T.width), D = Math.round(T.height);
      Math.abs(N - t.win.width) < 2 && Math.abs(D - t.win.height) < 2 || N === o.width && D === o.height || (o = {
        width: N,
        height: D
      }, t.controller.resizeWindow(t.win.id, N, D));
    }), s.observe(n));
  }
  Ir(() => {
    n && !s && l();
  }), xn(() => {
    s?.disconnect(), s = null;
  });
  var c = ak();
  let u;
  var f = O(c), d = O(f), m = O(d), h = (T) => {
    var N = ok(), D = O(N);
    bn(D, { get app() {
      return p(r);
    } }), A(N), K(() => ue(N, "data-app-icon", t.win.appId)), j(T, N);
  }, v = /* @__PURE__ */ Ae(() => p(r) && en(p(r)));
  de(m, (T) => {
    p(v) && T(h);
  });
  var g = k(m, 2), w = G(g, !0);
  A(d);
  var b = k(d, 2), _ = O(b), S = k(_, 2), y = k(S, 2);
  A(b), A(f);
  var x = k(f, 2), C = O(x);
  sk(C, {
    get controller() {
      return t.controller;
    },
    get win() {
      return t.win;
    },
    get app() {
      return p(r);
    }
  }), A(x), A(c), We(c, (T) => n = T, () => n), K((T) => {
    u = Ye(c, 1, "os-window", null, u, {
      maximized: t.win.maximized,
      minimized: t.win.minimized,
      dragging: p(i)
    }), ue(c, "data-app", t.win.appId), ue(c, "data-window", t.win.id), ue(c, "aria-label", t.win.title), An(c, T), Z(w, t.win.title), ue(S, "title", t.win.maximized ? "Restore" : "Maximize"), ue(x, "id", `body-${t.win.id}`);
  }, [() => `left:${t.win.left}px;top:${t.win.top}px;width:${t.win.width}px;height:${t.win.height}px;z-index:${t.win.z};min-width:${Math.max(290, p(r)?.window.minWidth || 0)}px;min-height:${Math.max(210, p(r)?.window.minHeight || 0)}px`]), R("pointerdown", c, () => t.controller.focusWindow(t.win.id)), R("pointerdown", f, a), R("dblclick", f, (T) => {
    T.target.closest("button,.humming-browser-tab,.humming-browser-tabbar") || t.controller.toggleMaximize(t.win.id);
  }), R("click", _, (T) => {
    T.stopPropagation(), t.controller.minimizeWindow(t.win.id);
  }), R("click", S, (T) => {
    T.stopPropagation(), t.controller.toggleMaximize(t.win.id);
  }), R("click", y, (T) => {
    T.stopPropagation(), t.controller.closeWindow(t.win.id);
  }), j(e, c), Fe();
}
st([
  "pointerdown",
  "dblclick",
  "click"
]);
var ck = /* @__PURE__ */ W('<img alt=""/>'), uk = /* @__PURE__ */ W('<button type="button"><span> </span><b> </b></button>'), fk = /* @__PURE__ */ W('<span class="os-app-icon"><!></span>'), dk = /* @__PURE__ */ W('<button class="os-launch-item" type="button"><!> <b> </b> <small> </small></button>'), hk = /* @__PURE__ */ W('<p class="os-no-results"> </p>'), pk = /* @__PURE__ */ W('<section class="os-launcher" id="os-launcher" role="dialog" aria-label="Applications"><div class="os-menu-header"><button class="os-launch-user" id="os-user-button" type="button"><span class="os-user-avatar" id="os-user-avatar"><!></span> <span id="os-user-name"> </span> <small class="os-user-action" id="os-user-action"> </small></button> <label class="os-launch-search"><span>⌕</span> <input type="search" id="os-launch-search" placeholder="Search..." autocomplete="off" spellcheck="false"/></label> <button class="os-menu-close" type="button" aria-label="Close">×</button></div> <div class="os-menu-content"><aside class="os-launch-categories" id="os-launch-categories"></aside> <div class="os-launch-main"><div class="os-launch-section-heading" id="os-launch-section-heading"> </div> <div class="os-launch-grid" id="os-launch-grid"><!></div></div></div> <div class="os-launch-footer"><span>Applications</span> <div class="os-launch-footer-actions"><button type="button" data-action="logout" class="os-logout-button" title="Lock HummingOS and return to the login screen">Log out / Lock screen</button> <button type="button" data-action="startup">Return to startup</button></div></div></section>');
function vk(e, t) {
  je(t, !0);
  let r = pi(t, "controller", 7), n, i;
  const s = /* @__PURE__ */ Ae(() => {
    const X = r().launcherQuery.trim().toLowerCase();
    return r().apps.filter((le) => X ? `${le.name} ${le.description} ${le.category}`.toLowerCase().includes(X) : r().launcherCategory === "Favorites" ? le.favorite : r().launcherCategory === "All Applications" || le.category === r().launcherCategory);
  }), o = /* @__PURE__ */ Ae(() => r().launcherQuery.trim() ? "Search Results" : r().launcherCategory);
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
  Ir(() => {
    r().launcherOpen && a();
  });
  var c = pk(), u = O(c), f = O(u), d = O(f), m = O(d), h = (X) => {
    var le = ck();
    K(() => ue(le, "src", r().avatar)), j(X, le);
  }, v = (X) => {
    var le = on();
    K((E) => Z(le, E), [() => (r().displayName || "H").charAt(0).toUpperCase()]), j(X, le);
  };
  de(m, (X) => {
    r().avatar ? X(h) : X(v, -1);
  }), A(d);
  var g = k(d, 2), w = G(g, !0), b = k(g, 2), _ = G(b, !0);
  A(f);
  var S = k(f, 2), y = k(O(S), 2);
  wt(y), We(y, (X) => n = X, () => n), A(S);
  var x = k(S, 2);
  A(u);
  var C = k(u, 2), T = O(C);
  Qe(T, 21, () => uy, (X) => X.id, (X, le) => {
    var E = uk();
    let U;
    var te = O(E), J = G(te, !0), ge = k(te), Ie = G(ge, !0);
    A(E), K((De) => {
      ue(E, "data-launch-category", p(le).id), U = Ye(E, 1, "", null, U, { active: De }), Z(J, p(le).icon), Z(Ie, p(le).label);
    }, [() => !r().launcherQuery.trim() && r().launcherCategory === p(le).id]), R("click", E, () => l(p(le).id)), j(X, E);
  }), A(T);
  var N = k(T, 2), D = O(N), $ = G(D, !0), re = k(D, 2), se = O(re), z = (X) => {
    var le = qr(), E = It(le);
    Qe(E, 17, () => p(s), (U) => U.id, (U, te) => {
      var J = dk(), ge = O(J), Ie = (he) => {
        var xe = fk(), rt = O(xe);
        bn(rt, { get app() {
          return p(te);
        } }), A(xe), K(() => ue(xe, "data-app-icon", p(te).id)), j(he, xe);
      }, De = /* @__PURE__ */ Ae(() => en(p(te)));
      de(ge, (he) => {
        p(De) && he(Ie);
      });
      var tt = k(ge, 2), B = G(tt, !0), ne = k(tt, 2), ee = G(ne, !0);
      A(J), K(() => {
        ue(J, "data-launch-app", p(te).id), Z(B, p(te).name), Z(ee, p(te).description);
      }), R("click", J, () => r().openApp(p(te).id)), j(U, J);
    }), j(X, le);
  }, ce = (X) => {
    var le = hk(), E = G(le, !0);
    K((U) => Z(E, U), [() => r().launcherQuery.trim() ? "No applications match your search." : "No applications in this category yet."]), j(X, le);
  };
  de(se, (X) => {
    p(s).length ? X(z) : X(ce, -1);
  }), A(re), A(N), A(C);
  var ie = k(C, 2), pe = k(O(ie), 2), Se = O(pe), be = k(Se, 2);
  A(pe), A(ie), A(c), We(c, (X) => i = X, () => i), K(() => {
    ue(f, "title", r().activeAccount ? "Signed in as " + r().activeAccount.name + ". Click to open the sign-in screen." : "Open the sign-in screen to sign in."), Z(w, r().displayName), Z(_, r().activeAccount ? "Switch" : "Sign in"), Z($, p(o));
  }), R("click", f, () => r().switchAccount()), vn(y, () => r().launcherQuery, (X) => r().launcherQuery = X), R("click", x, () => r().toggleLauncher(!1)), R("click", Se, () => r().logout()), R("click", be, () => r().returnToStartup()), j(e, c), Fe();
}
st(["click"]);
var mk = /* @__PURE__ */ W('<section class="os-quick-panel" id="os-quick" role="dialog" aria-label="Quick settings"><div class="os-panel-heading"><strong>Quick settings</strong> <small> </small></div> <div class="os-quick-grid"><button type="button"><span>◐</span><b>Appearance</b><small>Change theme</small></button> <button type="button"><span>▧</span><b>Wallpaper</b><small>Desktop background</small></button> <button type="button"><span>◎</span><b>Browser</b><small>Open a window</small></button> <button type="button"><span>⚙</span><b>Settings</b><small>Desktop settings</small></button></div> <div class="os-panel-foot"><span>JavaScript desktop</span><span>Browser environment</span></div></section>');
function gk(e, t) {
  je(t, !0);
  var r = mk(), n = O(r), i = k(O(n), 2), s = G(i, !0);
  A(n);
  var o = k(n, 2), a = O(o), l = k(a, 2), c = k(l, 2), u = k(c, 2);
  A(o), yt(2), A(r), K(() => Z(s, t.controller.clock.date)), R("click", a, () => t.controller.toggleTheme()), R("click", l, () => t.controller.openApp("settings")), R("click", c, () => t.controller.openApp("browser")), R("click", u, () => t.controller.openApp("settings")), j(e, r), Fe();
}
st(["click"]);
var wk = /* @__PURE__ */ W('<section class="os-context-menu" id="os-context" role="menu"><button type="button" role="menuitem">Arrange icons to top</button> <button type="button" role="menuitem">Arrange icons to left</button> <button type="button" role="menuitem">Arrange icons to right</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Change wallpaper</button> <button type="button" role="menuitem">Refresh desktop</button></section>');
function _k(e, t) {
  je(t, !0);
  let r, n = /* @__PURE__ */ Y(0), i = /* @__PURE__ */ Y(0);
  function s(d) {
    const m = t.controller.desktopApps.map((h) => h.id);
    t.controller.saveIconPositions(Ef(m, d)), t.controller.closePanels();
  }
  ir(() => {
    const d = La(), m = r?.offsetWidth || 200, h = r?.offsetHeight || 190;
    P(n, Math.round(Math.max(6, Math.min(t.controller.contextMenu.x, d.width - m - 6))), !0), P(i, Math.round(Math.max(6, Math.min(t.controller.contextMenu.y, d.height - h - 6))), !0);
  });
  var o = wk(), a = O(o), l = k(a, 2), c = k(l, 2), u = k(c, 4), f = k(u, 2);
  A(o), We(o, (d) => r = d, () => r), K(() => An(o, `left:${p(n)}px;top:${p(i)}px`)), R("click", a, () => s("top")), R("click", l, () => s("left")), R("click", c, () => s("right")), R("click", u, () => {
    t.controller.closePanels(), t.controller.openApp("settings");
  }), R("click", f, () => {
    t.controller.closePanels(), t.controller.showToast("Desktop refreshed");
  }), j(e, o), Fe();
}
st(["click"]);
var bk = /* @__PURE__ */ W('<span class="os-pinned-icon"><!></span>'), yk = /* @__PURE__ */ W('<button type="button"><!></button>'), kk = /* @__PURE__ */ W('<span class="os-task-icon"><!></span>'), Sk = /* @__PURE__ */ W('<button type="button"><!> <small> </small></button>'), Ak = /* @__PURE__ */ W('<nav class="os-taskbar" aria-label="Home taskbar"><button class="os-start-button" type="button" aria-label="Applications"><img src="./assets/humming.png" alt=""/></button> <span class="os-task-separator"></span> <div class="os-pinned-apps"></div> <span class="os-task-separator"></span> <div class="os-running-apps" id="os-running-apps"></div> <div class="os-tray"><button type="button" title="Quick settings">⌃</button> <button type="button" class="os-tray-clock"><strong> </strong> <small> </small></button></div></nav>');
function xk(e, t) {
  je(t, !0);
  var r = Ak(), n = O(r), i = k(n, 4);
  Qe(i, 21, () => t.controller.pinnedApps, (m) => m.id, (m, h) => {
    var v = yk(), g = O(v), w = (_) => {
      var S = bk(), y = O(S);
      bn(y, { get app() {
        return p(h);
      } }), A(S), K(() => ue(S, "data-app-icon", p(h).id)), j(_, S);
    }, b = /* @__PURE__ */ Ae(() => en(p(h)));
    de(g, (_) => {
      p(b) && _(w);
    }), A(v), K(() => {
      ue(v, "data-open-app", p(h).id), ue(v, "title", p(h).name), ue(v, "aria-label", p(h).name);
    }), R("click", v, () => t.controller.openApp(p(h).id)), j(m, v);
  }), A(i);
  var s = k(i, 4);
  Qe(s, 21, () => t.controller.windows, (m) => m.id, (m, h) => {
    const v = /* @__PURE__ */ Ae(() => t.controller.appFor(p(h).appId));
    var g = Sk();
    let w;
    var b = O(g), _ = (C) => {
      var T = kk(), N = O(T);
      bn(N, { get app() {
        return p(v);
      } }), A(T), K(() => ue(T, "data-app-icon", p(h).appId)), j(C, T);
    }, S = /* @__PURE__ */ Ae(() => p(v) && en(p(v)));
    de(b, (C) => {
      p(S) && C(_);
    });
    var y = k(b, 2), x = G(y, !0);
    A(g), K(() => {
      w = Ye(g, 1, "os-running-item", null, w, {
        active: p(h).id === t.controller.focusedId,
        minimized: p(h).minimized
      }), ue(g, "data-task-window", p(h).id), ue(g, "title", p(h).title), Z(x, p(h).title);
    }), R("click", g, () => t.controller.toggleTaskbarWindow(p(h).id)), j(m, g);
  }), A(s);
  var o = k(s, 2), a = O(o), l = k(a, 2), c = O(l), u = G(c, !0), f = k(c, 2), d = G(f, !0);
  A(l), A(o), A(r), K(() => {
    Z(u, t.controller.clock.time), Z(d, t.controller.clock.date);
  }), R("click", n, () => t.controller.toggleLauncher()), R("click", a, () => t.controller.toggleQuick()), R("click", l, () => t.controller.toggleQuick()), j(e, r), Fe();
}
st(["click"]);
var so = /* @__PURE__ */ W('<img alt=""/>'), Ek = /* @__PURE__ */ W('<button type="button"><span class="os-lock-account-avatar"><!></span> <b> </b></button>'), Tk = /* @__PURE__ */ W('<div class="os-lock-accounts" aria-label="Saved accounts"><!> <button type="button" class="os-lock-account os-lock-account-other" title="Sign in with another name"><span class="os-lock-account-avatar">＋</span> <b>Other user</b></button></div>'), Ok = /* @__PURE__ */ W('<p class="os-lock-error" id="os-lock-error" role="alert"> </p>'), Ik = /* @__PURE__ */ W('<!> <div class="os-lock-avatar" id="os-lock-avatar" aria-hidden="true"><!></div> <h1 id="os-lock-title"> </h1> <p class="os-lock-subtitle" id="os-lock-subtitle"> </p> <form class="os-lock-form" id="os-lock-form" autocomplete="off"><label class="os-lock-field"><span>User name</span> <input id="os-lock-name" type="text" maxlength="40" placeholder="HummingOS user" autocomplete="off" spellcheck="false"/></label> <label class="os-lock-field"><span>Password <small>optional</small></span> <input id="os-lock-password" type="password" maxlength="80" autocomplete="off"/></label> <!> <p class="os-lock-note">This profile stays in this browser. HummingOS does not check the password.</p> <div class="os-lock-actions"><button type="button" class="os-lock-skip" data-lock-action="skip">Skip</button> <button type="submit" class="os-lock-submit"> </button></div></form>', 1), Pk = /* @__PURE__ */ W('<div class="os-lock-ask" id="os-lock-ask"><div class="os-lock-avatar" id="os-lock-ask-avatar" aria-hidden="true"><!></div> <h2>Add a login screen when HummingOS opens?</h2> <p>Show this sign-in screen each time you open the HummingOS website. You can change this later in Settings.</p> <div class="os-lock-actions"><button type="button" class="os-lock-skip" data-lock-action="no-login">Not now</button> <button type="button" class="os-lock-submit" data-lock-action="use-login">Use login screen</button></div></div>'), Mk = /* @__PURE__ */ W('<section class="os-lock" id="os-lock" aria-label="Sign in"><div class="os-lock-brand"><img src="./assets/humminglogo.png" alt=""/><span>HummingOS</span></div> <div class="os-lock-clock"><strong> </strong><span> </span></div> <div class="os-lock-panel"><!></div></section>');
function Nk(e, t) {
  je(t, !0);
  let r = pi(t, "controller", 7), n = /* @__PURE__ */ Y(Ne(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ Y(""), s;
  const o = /* @__PURE__ */ Ae(() => r().lock.reason), a = /* @__PURE__ */ Ae(() => r().activeAccount), l = /* @__PURE__ */ Ae(() => r().accounts.find((T) => T.name.toLowerCase() === p(n).trim().toLowerCase()) || null), c = /* @__PURE__ */ Ae(() => p(l) || (p(n).trim() ? null : p(a))), u = /* @__PURE__ */ Ae(() => p(o) === "startup" && p(a) || p(o) === "lock" && p(a) ? "Welcome back, " + p(a).name : "Sign in to HummingOS"), f = /* @__PURE__ */ Ae(() => p(o) === "startup" ? "Sign in to open the desktop. You can also choose Skip." : p(o) === "lock" ? "The desktop is locked. Sign in, or choose Skip to continue." : "Sign in with a local profile. Signing in is optional.");
  async function d(T) {
    if (T.preventDefault(), r().lock.busy) return;
    const N = p(n).replace(/\s+/g, " ").trim();
    if (!N) {
      r().lock.error = "Enter a user name, or choose Skip.", s?.focus({ preventScroll: !0 });
      return;
    }
    const D = r().accounts.find(($) => $.name.toLowerCase() === N.toLowerCase());
    D ? await r().signInAccount(D.id) : await r().signIn(N), P(i, "");
  }
  function m() {
    P(n, ""), r().lock.error = "", Dt().then(() => s?.focus({ preventScroll: !0 }));
  }
  Ir(() => {
    !r().lock.visible || r().lock.ask || requestAnimationFrame(() => {
      !r().lock.visible || !s || (s.focus({ preventScroll: !0 }), s.value && s.select());
    });
  }), ir(() => {
    r().accounts.length === 0 && Dt().then(() => s?.focus({ preventScroll: !0 }));
  });
  var h = Mk(), v = k(O(h), 2), g = O(v), w = G(g, !0), b = k(g), _ = G(b, !0);
  A(v);
  var S = k(v, 2), y = O(S), x = (T) => {
    var N = Ik(), D = It(N), $ = (ee) => {
      var he = Tk(), xe = O(he);
      Qe(xe, 17, () => r().accounts, (Ze) => Ze.id, (Ze, Me) => {
        var Ke = Ek();
        let I;
        var q = O(Ke), ve = O(q), qe = (Ve) => {
          var pt = so();
          K(() => ue(pt, "src", p(Me).avatar)), j(Ve, pt);
        }, dt = (Ve) => {
          var pt = on();
          K((nn) => Z(pt, nn), [() => jn(p(Me).name)]), j(Ve, pt);
        };
        de(ve, (Ve) => {
          p(Me).avatar ? Ve(qe) : Ve(dt, -1);
        }), A(q);
        var kt = k(q, 2), ht = G(kt, !0);
        A(Ke), K(() => {
          I = Ye(Ke, 1, "os-lock-account", null, I, { selected: p(Me).id === r().activeAccountId }), ue(Ke, "title", "Sign in as " + p(Me).name), Z(ht, p(Me).name);
        }), R("click", Ke, () => r().signInAccount(p(Me).id)), j(Ze, Ke);
      });
      var rt = k(xe, 2);
      A(he), R("click", rt, m), j(ee, he);
    };
    de(D, (ee) => {
      r().accounts.length && ee($);
    });
    var re = k(D, 2), se = O(re), z = (ee) => {
      var he = so();
      K(() => ue(he, "src", p(c).avatar)), j(ee, he);
    }, ce = (ee) => {
      var he = on();
      K((xe) => Z(he, xe), [() => jn(p(c).name)]), j(ee, he);
    }, ie = (ee) => {
      var he = on();
      K((xe) => Z(he, xe), [() => jn(p(n))]), j(ee, he);
    };
    de(se, (ee) => {
      p(c)?.avatar ? ee(z) : p(c) ? ee(ce, 1) : ee(ie, -1);
    }), A(re);
    var pe = k(re, 2), Se = G(pe, !0), be = k(pe, 2), X = G(be, !0), le = k(be, 2), E = O(le), U = k(O(E), 2);
    wt(U), We(U, (ee) => s = ee, () => s), A(E);
    var te = k(E, 2), J = k(O(te), 2);
    wt(J), A(te);
    var ge = k(te, 2), Ie = (ee) => {
      var he = Ok(), xe = G(he, !0);
      K(() => Z(xe, r().lock.error)), j(ee, he);
    };
    de(ge, (ee) => {
      r().lock.error && ee(Ie);
    });
    var De = k(ge, 4), tt = O(De), B = k(tt, 2), ne = G(B, !0);
    A(De), A(le), K(() => {
      Z(Se, p(u)), Z(X, p(f)), U.disabled = r().lock.busy, J.disabled = r().lock.busy, B.disabled = r().lock.busy, Z(ne, r().lock.busy ? "Signing in…" : "Sign in");
    }), Xr("submit", le, d), vn(U, () => p(n), (ee) => P(n, ee)), vn(J, () => p(i), (ee) => P(i, ee)), R("click", tt, () => r().skipLock()), j(T, N);
  }, C = (T) => {
    var N = Pk(), D = O(N), $ = O(D), re = (pe) => {
      var Se = so();
      K(() => ue(Se, "src", p(a).avatar)), j(pe, Se);
    }, se = (pe) => {
      var Se = on();
      K((be) => Z(Se, be), [() => jn(p(a)?.name || p(n))]), j(pe, Se);
    };
    de($, (pe) => {
      p(a)?.avatar ? pe(re) : pe(se, -1);
    }), A(D);
    var z = k(D, 6), ce = O(z), ie = k(ce, 2);
    A(z), A(N), R("click", ce, () => r().finishSignInAsk(!1)), R("click", ie, () => r().finishSignInAsk(!0)), j(T, N);
  };
  de(y, (T) => {
    r().lock.ask ? T(C, -1) : T(x);
  }), A(S), A(h), K(() => {
    Z(w, r().clock.time), Z(_, r().clock.date);
  }), j(e, h), Fe();
}
st(["click"]);
var zk = /* @__PURE__ */ W("<span> </span>"), $k = /* @__PURE__ */ W('<div role="status"><div class="os-notification-copy"><b> </b> <!></div> <button type="button" aria-label="Dismiss notification">×</button></div>'), Ck = /* @__PURE__ */ W('<label class="os-permission-row"><input type="checkbox"/> <span><b> </b> <small> </small></span></label>'), Dk = /* @__PURE__ */ W('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog" role="dialog" aria-modal="true" aria-label="Application permissions"><h2> </h2> <p class="os-dialog-sub"> </p> <dl class="os-dialog-meta"><div><dt>Version</dt><dd> </dd></div> <div><dt>Package size</dt><dd> </dd></div> <div><dt>Publisher</dt><dd> </dd></div> <div><dt>Signature</dt><dd> </dd></div></dl> <div class="os-permission-list"><strong>Permissions</strong> <!></div> <p class="os-dialog-note">Permissions you do not allow stay blocked. You can change them later in Settings → Applications. Applications run in a sandboxed frame and cannot read the desktop directly.</p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button" class="os-dialog-primary"> </button></div></section></div>'), Lk = /* @__PURE__ */ W('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-dialog-small" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button"> </button></div></section></div>'), Rk = /* @__PURE__ */ W('<div class="os-notifications" aria-live="polite"></div> <!> <!>', 1);
function Hk(e, t) {
  je(t, !0);
  function r(c) {
    return !Number.isFinite(c) || c <= 0 ? "0 KB" : c < 1048576 ? Math.max(1, Math.round(c / 1024)) + " KB" : (c / 1048576).toFixed(2) + " MB";
  }
  var n = Rk(), i = It(n);
  Qe(i, 21, () => t.controller.notifications, (c) => c.id, (c, u) => {
    var f = $k();
    let d;
    var m = O(f), h = O(m), v = G(h, !0), g = k(h, 2), w = (_) => {
      var S = zk(), y = G(S, !0);
      K(() => Z(y, p(u).body)), j(_, S);
    };
    de(g, (_) => {
      p(u).body && _(w);
    }), A(m);
    var b = k(m, 2);
    A(f), K(() => {
      d = Ye(f, 1, "os-notification", null, d, {
        success: p(u).tone === "success",
        error: p(u).tone === "error"
      }), Z(v, p(u).title);
    }), R("click", b, () => t.controller.dismissNotification(p(u).id)), j(c, f);
  }), A(i);
  var s = k(i, 2), o = (c) => {
    const u = /* @__PURE__ */ Ae(() => t.controller.installPrompt);
    var f = Dk(), d = O(f), m = O(d), h = G(m), v = k(m, 2), g = G(v, !0), w = k(v, 2), b = O(w), _ = k(O(b)), S = G(_);
    A(b);
    var y = k(b, 2), x = k(O(y)), C = G(x, !0);
    A(y);
    var T = k(y, 2), N = k(O(T)), D = G(N, !0);
    A(T);
    var $ = k(T, 2), re = k(O($)), se = G(re, !0);
    A($), A(w);
    var z = k(w, 2), ce = k(O(z), 2);
    Qe(ce, 16, () => p(u).requested, (X) => X, (X, le) => {
      const E = /* @__PURE__ */ Ae(() => Ro(le)), U = /* @__PURE__ */ Ae(() => p(u).updating && (p(u).inspection.existing?.grantedPermissions || []).includes(le));
      var te = Ck(), J = O(te);
      wt(J);
      var ge = k(J, 2), Ie = O(ge), De = G(Ie, !0), tt = k(Ie, 2), B = G(tt);
      A(ge), A(te), K((ne) => {
        sn(J, ne), J.disabled = p(U), Z(De, p(E)?.title || le), Z(B, `${(p(E)?.description || "Access to this part of HummingOS.") ?? ""}${p(U) ? " Already granted." : ""}`);
      }, [() => p(u).selected.includes(le) || p(U)]), R("change", J, () => t.controller.toggleInstallPermission(le)), j(X, te);
    }), A(z);
    var ie = k(z, 4), pe = O(ie), Se = k(pe, 2), be = G(Se, !0);
    A(ie), A(d), A(f), K((X) => {
      Z(h, `${p(u).updating ? "Update " : "Install "}${p(u).manifest.name ?? ""}?`), Z(g, p(u).manifest.description || "This application asks for permission before it can use part of HummingOS."), Z(S, `${p(u).updating && p(u).inspection.existing ? p(u).inspection.existing.version + " → " : ""}${p(u).manifest.version ?? ""}`), Z(C, X), Z(D, p(u).manifest.author || p(u).inspection.publisher || "Not stated"), Z(se, p(u).inspection.signed && p(u).inspection.signatureValid ? "Signed and verified" : "Not signed"), Z(be, p(u).updating ? "Update" : "Install");
    }, [() => r(p(u).bytes.byteLength)]), R("click", pe, () => t.controller.cancelInstallPrompt()), R("click", Se, () => t.controller.confirmInstallPrompt()), j(c, f);
  };
  de(s, (c) => {
    t.controller.installPrompt && c(o);
  });
  var a = k(s, 2), l = (c) => {
    const u = /* @__PURE__ */ Ae(() => t.controller.confirmPrompt);
    var f = Lk(), d = O(f), m = O(d), h = G(m, !0), v = k(m, 2), g = G(v, !0), w = k(v, 2), b = O(w), _ = k(b, 2);
    let S;
    var y = G(_, !0);
    A(w), A(d), A(f), K(() => {
      ue(d, "aria-label", p(u).title), Z(h, p(u).title), Z(g, p(u).message), S = Ye(_, 1, "os-dialog-primary", null, S, { danger: p(u).danger }), Z(y, p(u).confirmLabel);
    }), R("click", b, () => t.controller.resolveConfirm(!1)), R("click", _, () => t.controller.resolveConfirm(!0)), j(c, f);
  };
  de(a, (c) => {
    t.controller.confirmPrompt && c(l);
  }), j(e, n), Fe();
}
st(["click", "change"]);
var jk = /* @__PURE__ */ W('<section><div class="os-wallpaper"></div> <!> <div class="os-workspace" id="os-workspace"><!> <div class="os-window-layer" id="os-window-layer"></div> <!> <!> <!></div> <!> <!> <!> <div id="os-toast" role="status"> </div></section>');
function Fk(e, t) {
  je(t, !0);
  let r = pi(t, "controller", 7);
  Tp(r());
  let n, i, s = /* @__PURE__ */ Y(!1), o = !1, a = null;
  const l = /* @__PURE__ */ Ae(() => Ca(r().prefs.wallpaper).id);
  function c(E) {
    const U = E.target;
    U && (r().launcherOpen && !U.closest("#os-launcher") && !U.closest(".os-start-button") && (r().launcherOpen = !1), r().quickOpen && !U.closest("#os-quick") && !U.closest(".os-tray") && !U.closest(".os-top-button") && (r().quickOpen = !1), r().contextMenu.open && !U.closest("#os-context") && (r().contextMenu.open = !1));
  }
  function u(E) {
    const U = E.target;
    if (!U) return;
    if (U.closest(".os-context-menu")) {
      E.preventDefault();
      return;
    }
    if (U.closest(".os-window") || U.closest(".os-desktop-icon") || U.closest(".os-launcher") || U.closest(".os-quick-panel")) return;
    E.preventDefault(), r().closePanels();
    const te = i.getBoundingClientRect();
    r().openContextMenu(Math.max(6, E.clientX - te.left), Math.max(6, E.clientY - te.top));
  }
  function f(E) {
    if (!r().prefs.taskbarAutoHide) {
      p(s) && P(s, !1);
      return;
    }
    E.clientY >= window.innerHeight - 9 ? P(s, !0) : E.target?.closest(".os-taskbar") || P(s, !1);
  }
  function d(E) {
    const U = String(E.key || "").toLowerCase();
    return [
      "meta",
      "os",
      "super",
      "hyper"
    ].includes(U) || [
      "MetaLeft",
      "MetaRight",
      "OSLeft",
      "OSRight",
      "Super_L",
      "Super_R",
      "Hyper_L",
      "Hyper_R"
    ].includes(E.code);
  }
  function m(E, U) {
    const te = eo(E.id);
    if (!te) return;
    const J = String(U.key || "").toLowerCase(), ge = U.ctrlKey || U.metaKey;
    if (ge && (J === "t" || J === "n")) {
      J === "t" && U.shiftKey ? te.reopenTab() : te.newTab();
      return;
    }
    if (ge && J === "w") {
      te.closeTab();
      return;
    }
    if (ge && J === "l") {
      te.focusAddress();
      return;
    }
    if (ge && J === "d") {
      te.bookmark();
      return;
    }
    if (ge && J === "h") {
      te.history();
      return;
    }
    if (ge && J === "r") {
      te.reload();
      return;
    }
    if (ge && J === "tab") {
      te.cycle(U.shiftKey ? -1 : 1);
      return;
    }
    if (U.key === "F5") {
      te.reload();
      return;
    }
    if (U.altKey && U.key === "ArrowLeft") {
      te.back();
      return;
    }
    if (U.altKey && U.key === "ArrowRight") {
      te.forward();
      return;
    }
  }
  function h(E, U) {
    a && clearInterval(a);
    let te = 0;
    a = setInterval(() => {
      te += 1;
      const J = eo(E);
      J ? (a && clearInterval(a), a = null, U ? J.reopenTab() : J.newTab()) : te > 100 && (a && clearInterval(a), a = null);
    }, 100);
  }
  function v(E = !1) {
    const U = r().windows.find((J) => J.appId === "browser");
    if (U) {
      r().focusWindow(U.id);
      const J = eo(U.id);
      if (J) {
        E ? J.reopenTab() : J.newTab();
        return;
      }
      h(U.id, E);
      return;
    }
    r().openApp("browser");
    const te = r().windows.find((J) => J.appId === "browser");
    te && h(te.id, E);
  }
  function g(E) {
    if (r().lock.visible) {
      d(E) && (E.preventDefault(), E.stopPropagation(), E.stopImmediatePropagation(), E.repeat || (o = !0));
      return;
    }
    if (d(E)) {
      E.preventDefault(), E.stopPropagation(), E.stopImmediatePropagation(), E.repeat || (o = !0, r().toggleLauncher());
      return;
    }
    if (E.key === "Escape") {
      r().closePanels();
      return;
    }
    const U = r().focusedWindow, te = E.ctrlKey || E.metaKey, J = String(E.key || "").toLowerCase(), ge = J === "t" || E.code === "KeyT";
    if (E.ctrlKey && E.altKey && ge && !E.metaKey) {
      E.preventDefault(), E.stopPropagation(), E.stopImmediatePropagation(), r().openApp("console");
      return;
    }
    if (te && ge && !E.altKey) {
      E.preventDefault(), E.stopPropagation(), E.stopImmediatePropagation(), v(E.shiftKey);
      return;
    }
    const Ie = /* @__PURE__ */ new Set([
      "n",
      "w",
      "l",
      "r",
      "tab",
      "d",
      "h"
    ]), De = E.shiftKey && [
      "i",
      "j",
      "c"
    ].includes(J);
    if (te && (Ie.has(J) || De)) {
      E.preventDefault(), E.stopPropagation(), E.stopImmediatePropagation(), U?.appId === "browser" && m(U, E);
      return;
    }
    if (E.key === "F5" || E.key === "F12") {
      E.preventDefault(), E.stopPropagation(), E.stopImmediatePropagation(), U?.appId === "browser" && m(U, E);
      return;
    }
    if (E.altKey && (E.key === "ArrowLeft" || E.key === "ArrowRight")) {
      E.preventDefault(), E.stopPropagation(), E.stopImmediatePropagation(), U?.appId === "browser" && m(U, E);
      return;
    }
    E.altKey && E.key === "F4" && U && (E.preventDefault(), E.stopPropagation(), E.stopImmediatePropagation(), r().closeWindow(U.id));
  }
  function w(E) {
    if (d(E)) {
      if (E.preventDefault(), E.stopPropagation(), E.stopImmediatePropagation(), r().lock.visible) {
        o = !1;
        return;
      }
      o || r().toggleLauncher(), o = !1;
    }
  }
  function b() {
    r().noteActivity();
  }
  ir(() => (document.addEventListener("keydown", g, !0), document.addEventListener("keyup", w, !0), window.addEventListener("pointerdown", b, !0), () => {
    document.removeEventListener("keydown", g, !0), document.removeEventListener("keyup", w, !0), window.removeEventListener("pointerdown", b, !0), a && clearInterval(a);
  }));
  var _ = jk();
  let S;
  var y = k(O(_), 2);
  wy(y, { get controller() {
    return r();
  } });
  var x = k(y, 2), C = O(x);
  Ay(C, { get controller() {
    return r();
  } });
  var T = k(C, 2);
  Qe(T, 21, () => r().windows, (E) => E.id, (E, U) => {
    lk(E, {
      get controller() {
        return r();
      },
      get win() {
        return p(U);
      }
    });
  }), A(T);
  var N = k(T, 2), D = (E) => {
    vk(E, { get controller() {
      return r();
    } });
  };
  de(N, (E) => {
    r().launcherOpen && E(D);
  });
  var $ = k(N, 2), re = (E) => {
    gk(E, { get controller() {
      return r();
    } });
  };
  de($, (E) => {
    r().quickOpen && E(re);
  });
  var se = k($, 2), z = (E) => {
    _k(E, { get controller() {
      return r();
    } });
  };
  de(se, (E) => {
    r().contextMenu.open && E(z);
  }), A(x), We(x, (E) => i = E, () => i);
  var ce = k(x, 2);
  xk(ce, { get controller() {
    return r();
  } });
  var ie = k(ce, 2), pe = (E) => {
    Nk(E, { get controller() {
      return r();
    } });
  };
  de(ie, (E) => {
    r().lock.visible && E(pe);
  });
  var Se = k(ie, 2);
  Hk(Se, { get controller() {
    return r();
  } });
  var be = k(Se, 2);
  let X;
  var le = G(be, !0);
  A(_), We(_, (E) => n = E, () => n), K((E, U, te) => {
    S = Ye(_, 1, "os-root", null, S, { "os-taskbar-revealed": p(s) }), ue(_, "data-theme", r().prefs.theme), ue(_, "data-wallpaper", p(l)), ue(_, "data-reduce-motion", E), ue(_, "data-taskbar-autohide", U), An(_, te), X = Ye(be, 1, "os-toast", null, X, {
      visible: r().toast.visible,
      "os-toast-error": r().toast.tone === "error"
    }), Z(le, r().toast.message);
  }, [
    () => String(r().prefs.reduceMotion),
    () => String(r().prefs.taskbarAutoHide),
    () => `--taskbar-alpha:${1 - r().prefs.taskbarTransparency / 100};--wallpaper-image:url("${xf(r().prefs.wallpaper)}")`
  ]), Xr("pointerdown", _, c, !0), R("pointermove", _, f), Xr("pointerleave", _, () => {
    P(s, !1);
  }), R("keydown", _, b), R("contextmenu", _, (E) => {
    r().lock.visible && E.preventDefault();
  }), R("contextmenu", x, u), j(e, _), Fe();
}
st([
  "pointermove",
  "keydown",
  "contextmenu"
]);
function Zk(e) {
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
function Yk(e = {}) {
  const t = new py(e);
  t.startClock();
  const r = document.querySelector("#app") || document.body;
  document.documentElement.classList.add("os-desktop-active");
  let n = null;
  try {
    r.replaceChildren(), n = ga(Fk, {
      target: r,
      props: { controller: t }
    });
  } catch (i) {
    throw console.error("[HummingOS] The desktop could not be mounted", i), i;
  }
  return Zk(t), {
    controller: t,
    destroy() {
      try {
        n && hu(n);
      } catch {
      }
      t.destroy(), document.documentElement.classList.remove("os-desktop-active");
    }
  };
}
export {
  py as DesktopController,
  Yk as startDesktop
};
